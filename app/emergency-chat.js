/* Foamia Chat 非常制限モード
 * 通常Workerの障害時・管理者による全体切替時にFirebase RTDBへ移行する。
 * 既存のプロフィールとルームを引き継ぎ、直近履歴は元の投稿者を偽装せず端末内の閲覧専用表示にする。
 */
(function () {
  'use strict';
  if (window.__fmEmergency) return;
  var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG || {};
  var DB_URL = String(cfg.databaseURL || 'https://foamia-chat-default-rtdb.asia-southeast1.firebasedatabase.app').replace(/\/$/, '');
  var WORKER = window.FOAMIA_CHAT_WORKER_BASE || 'https://foamia-ai.stpr.workers.dev';
  var forced = /[?&]emergency=1/.test(location.search);
  var failStreak = 0, lastFailAt = 0, active = false, globalMode = false, modeSource = '', uid = '', idToken = '', refreshToken = '', streamAbort = null, modeTimer = 0, streamRetryTimer = 0;
  /* 復旧確認は60秒おき。自動移行直後にmaintenanceが正常でも即exitして
     再読み込み→再移行を繰り返さないよう、最低滞在＋連続した正常確認を要求する。 */
  var RECOVERY_POLL_MS = 60000, MIN_STAY_MS = 60000, HEALTHY_STREAK_NEEDED = 2, FAIL_WINDOW_MS = 60000;
  var enteredAt = 0, healthyStreak = 0;
  var currentRoom = 'default', roomMessages = new Map(), ui = null, replyTarget = null, handoff = null, signInPromise = null, authRetryAt = 0;
  var HANDOFF_KEY = 'f-emergency-handoff-v1';
  var REACTIONS = { like: '👍', heart: '❤️', laugh: '😂', fire: '🔥' };
  /* 荒らし対策: 1分間に20回を超える投稿で5分ミュート（通常モードと同じ）。
     投稿時刻とミュート期限はlocalStorageに残し、再読み込み・名前変更で回避できない。
     ミュート期限はRTDBの emergency/rate/<uid> にも書き、Rules側でも投稿を拒否する。 */
  var FLOOD_KEY = 'f-emergency-flood-v1', FLOOD_LIMIT = 20, FLOOD_WINDOW_MS = 60000, FLOOD_MUTE_MS = 5 * 60000, muteTimer = 0;
  function floodState() {
    var st = { times: [], mutedUntil: 0 };
    try { var raw = JSON.parse(lsGet(FLOOD_KEY, 'null')); if (raw && Array.isArray(raw.times)) st.times = raw.times.filter(function (t) { return Number(t) > 0; }); if (raw) st.mutedUntil = Number(raw.mutedUntil) || 0; } catch (_) {}
    var now = Date.now();
    st.times = st.times.filter(function (t) { return now - t < FLOOD_WINDOW_MS; });
    if (st.mutedUntil <= now) st.mutedUntil = 0;
    return st;
  }
  function saveFloodState(st) { lsSet(FLOOD_KEY, JSON.stringify(st)); }
  function syncMuteToRtdb(until) {
    if (!uid || !idToken) return;
    origFetch(DB_URL + '/emergency/rate/' + encodeURIComponent(uid) + '.json?auth=' + encodeURIComponent(idToken), {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mutedUntil: until, updatedAt: Date.now() })
    }).catch(function () {});
  }
  function updateMuteUi() {
    if (!ui) return;
    var st = floodState();
    var muted = st.mutedUntil > Date.now();
    ui.input.disabled = muted; ui.sendBtn.disabled = muted;
    if (muted) {
      var mins = Math.max(1, Math.ceil((st.mutedUntil - Date.now()) / 60000));
      ui.input.placeholder = '短時間に投稿しすぎたため、あと約' + mins + '分投稿できません';
      /* 9.1.9.142: 非常制限モードのミュートも制限画面へ（期限で自動再読み込み） */
      if (window.__fmStatusScreen && updateMuteUi._shownFor !== st.mutedUntil) {
        updateMuteUi._shownFor = st.mutedUntil;
        window.__fmStatusScreen.show('restriction', { reason: '連投', durationText: mins + '分間' });
        clearTimeout(muteTimer); muteTimer = setTimeout(function () { try { location.reload(); } catch (_) {} }, st.mutedUntil - Date.now() + 800);
        return;
      }
      showNote('1分間に20回を超えて投稿したため、5分間ミュートされています（あと約' + mins + '分）。');
      clearTimeout(muteTimer); muteTimer = setTimeout(updateMuteUi, Math.min(60000, st.mutedUntil - Date.now() + 500));
    } else {
      ui.input.placeholder = 'メッセージ（500文字まで）';
    }
  }

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (_) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
  function safeRoom(value) { var s = String(value || 'default').trim(); return /^[A-Za-z0-9_-]{1,64}$/.test(s) ? s : 'default'; }
  function safeName(value) { return String(value || 'ゲスト').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 30) || 'ゲスト'; }
  function safeAvatar(value) {
    var s = String(value || '');
    if (s.length > 30000) return '';
    if (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
    /* 攻撃対策 9.1.9.36: 任意のhttps画像は閲覧者のIP収集（トラッキング画像）に使えるため、
       Workerと同じ許可ホストだけを表示・送信する。 */
    if (/^https:\/\/(?:drive\.google\.com\/uc\?export=view&id=|lh3\.googleusercontent\.com\/d\/)[a-zA-Z0-9_-]+$/.test(s)) return s;
    return '';
  }
  function roomFromUrl() { try { return safeRoom(new URLSearchParams(location.search).get('room') || 'default'); } catch (_) { return 'default'; } }
  function getSnapshot() {
    try { if (typeof window.__fmGetEmergencySnapshot === 'function') { var s = window.__fmGetEmergencySnapshot(); if (s && typeof s === 'object') return s; } } catch (_) {}
    return null;
  }
  function captureHandoff() {
    var snap = getSnapshot();
    if (snap) {
      var saved = {
        name: safeName(snap.name || lsGet('foamia-chat-nickname', lsGet('foamia-nick', 'ゲスト'))),
        avatar: safeAvatar(snap.avatar || lsGet('foamia-avatar', '')),
        roomId: safeRoom(snap.roomId || currentRoom || roomFromUrl()),
        roomName: String(snap.roomName || '').slice(0, 60),
        roomIds: Array.isArray(snap.roomIds) ? snap.roomIds.map(safeRoom).slice(0, 20) : [],
        messages: Array.isArray(snap.messages) ? snap.messages.slice(-30).map(function (m) {
          return { id: String(m.id || '').slice(0, 100), uid: String(m.uid || '').slice(0, 100), name: safeName(m.name), avatar: safeAvatar(m.avatar), text: String(m.text || '').slice(0, 500), ts: Number(m.ts) || Date.now(), replyToId: String(m.replyToId || '').slice(0, 80) };
        }) : [],
        savedAt: Date.now()
      };
      handoff = saved;
      try { lsSet(HANDOFF_KEY, JSON.stringify(saved)); } catch (_) {}
      if (ui && ui.nameInput && !ui.nameInput.dataset.userEdited) ui.nameInput.value = saved.name;
      if (ui && ui.avatarPreview && saved.avatar) ui.avatarPreview.src = saved.avatar;
      renderHandoff();
      return saved;
    }
    try {
      var cached = JSON.parse(lsGet(HANDOFF_KEY, 'null'));
      if (cached && Date.now() - Number(cached.savedAt || 0) < 24 * 60 * 60 * 1000) handoff = cached;
    } catch (_) {}
    return handoff;
  }
  function persistProfile() {
    if (!ui) return;
    var name = safeName(ui.nameInput.value);
    var avatar = safeAvatar(lsGet('foamia-avatar', lsGet('f-emergency-avatar', '')));
    lsSet('foamia-chat-nickname', name); lsSet('foamia-nick', name); lsSet('f-emergency-name', name);
    if (avatar) { lsSet('foamia-avatar', avatar); lsSet('f-emergency-avatar', avatar); }
  }

  /* Worker通信のエラーを監視。global modeの503は障害ではなく、即座に管理者切替として処理する。 */
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = '';
    try { url = typeof input === 'string' ? input : (input && input.url) || ''; } catch (_) {}
    var p = origFetch(input, init);
    if (url.indexOf(WORKER) === 0 && !active) {
      p.then(function (res) {
        if (res.ok) { failStreak = 0; return; }
        if (res.status === 503) {
          res.clone().json().then(function (d) { if (d && d.emergencyMode) { globalMode = true; enter('admin'); } else noteFailure(); }).catch(function () { noteFailure(); });
          return;
        }
        /* 429/5xx以外はWorkerへ到達している。連続失敗として数え続けずリセットする */
        if (res.status !== 429 && res.status < 500) { failStreak = 0; return; }
        res.clone().text().then(function (t) {
          var appError = false;
          try { var j = JSON.parse(t); appError = !!(j && (j.code || j.error)); } catch (_) {}
          if (appError) failStreak = 0; else noteFailure();
        }, function (e) { if (e && e.name !== 'AbortError' && navigator.onLine !== false) noteFailure(); });
      }, function (e) { if (e && e.name !== 'AbortError' && navigator.onLine !== false) noteFailure(); });
    }
    return p;
  };
  function fmLockedNow() { try { return Boolean(window.__fmLocked === true || localStorage.getItem('f-locked-state') || (localStorage.getItem('f-pin') && window.__fmLocked !== false)); } catch (_) { return Boolean(window.__fmLocked); } }
  function noteFailure() {
    if (fmLockedNow() || active) return;
    var now = Date.now();
    /* 時間の離れた失敗を積み上げない。直近の窓の中での連続失敗だけを数える */
    if (now - lastFailAt > FAIL_WINDOW_MS) failStreak = 0;
    lastFailAt = now;
    if (++failStreak >= 4) enter('automatic');
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function buildUi() {
    var style = el('style');
    style.textContent =
      '#fmEmergency{position:fixed;inset:0;z-index:100001;background:var(--bg,#fff);color:var(--text,#171717);display:flex;flex-direction:column;font-family:inherit}' +
      '#fmEmergency *{box-sizing:border-box}#fmEmergency .em-banner{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#b3261e;color:#fff;padding:11px 14px;font-weight:800}' +
      '#fmEmergency .em-note{padding:7px 14px;font-size:.82em;opacity:.78;text-align:center;border-bottom:1px solid #8883}' +
      '#fmEmergency .em-roombar{display:flex;gap:8px;align-items:center;padding:9px 12px;border-bottom:1px solid #8883;flex-wrap:wrap}' +
      '#fmEmergency .em-roombar input{min-width:90px;max-width:180px;flex:1;padding:8px;border:1px solid #8886;border-radius:9px;background:transparent;color:inherit}' +
      '#fmEmergency .em-roomchips{display:flex;gap:6px;overflow:auto;max-width:100%;padding:2px 0}' +
      '#fmEmergency .em-roomchip{padding:6px 9px;border:1px solid #8886;background:transparent;color:inherit;border-radius:999px;white-space:nowrap;font-size:.78em}' +
      '#fmEmergency .em-roomchip[aria-current=true]{background:#0f9d91;color:#fff;border-color:#0f9d91}' +
      '#fmEmergency .em-profile{display:flex;gap:8px;padding:8px 12px;border-bottom:1px solid #8883;align-items:center;flex-wrap:wrap}' +
      '#fmEmergency input[type=text]{padding:9px;border-radius:9px;border:1px solid #8886;background:transparent;color:inherit}' +
      '#fmEmergency .em-profile input[type=text]{flex:0 1 180px;min-width:110px}' +
      '#fmEmergency .em-avatar-preview{width:30px;height:30px;border-radius:50%;object-fit:cover;background:#8883}' +
      '#fmEmergency .em-history{max-height:122px;overflow:auto;border-bottom:1px solid #8883;padding:7px 12px;font-size:.8em;background:#8881}' +
      '#fmEmergency .em-history-title{font-weight:800;margin-bottom:4px}#fmEmergency .em-history-line{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8;padding:2px 0}' +
      '#fmEmergency .em-list{flex:1;min-height:0;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:11px;overscroll-behavior:contain}' +
      '#fmEmergency .em-msg{display:flex;gap:8px;align-items:flex-start;max-width:100%}#fmEmergency .em-ava{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;background:#8883}' +
      '#fmEmergency .em-body{min-width:0;max-width:min(760px,calc(100% - 42px))}#fmEmergency .em-name{font-size:.78em;opacity:.76;display:flex;align-items:center;gap:4px;margin-bottom:2px}' +
      '#fmEmergency .em-text{white-space:pre-wrap;word-break:break-word;line-height:1.5}#fmEmergency .em-reply-quote{border-left:3px solid #0f9d91;padding:3px 7px;margin:2px 0 5px;background:#8881;border-radius:3px;font-size:.82em;opacity:.8}' +
      '#fmEmergency .em-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-top:4px}#fmEmergency .em-actions button{font-size:.75em;padding:4px 7px;background:#8882;color:inherit;border:1px solid #8884}' +
      '#fmEmergency .em-reactions{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px}#fmEmergency .em-reactions button{padding:3px 7px;border-radius:999px;background:#8882;color:inherit;border:1px solid #8884;font-size:.8em}' +
      '#fmEmergency .em-reactions button.mine{border-color:#0f9d91;background:#0f9d9120}' +
      '#fmEmergency .em-compose{display:flex;gap:8px;padding:10px;border-top:1px solid #8884;align-items:center}' +
      '#fmEmergency .em-compose input{flex:1;min-width:0}#fmEmergency button{cursor:pointer;font:inherit}#fmEmergency .em-send,#fmEmergency .em-room-go{padding:9px 13px;border-radius:10px;border:0;background:#0f9d91;color:#fff;font-weight:800}' +
      '#fmEmergency .em-replybar{padding:6px 12px;background:#0f9d9118;font-size:.82em;display:flex;justify-content:space-between;gap:8px;align-items:center}' +
      '#fmEmergency .em-replybar[hidden],#fmEmergency .em-history[hidden]{display:none}#fmEmergency .em-small{font-size:.75em;opacity:.65}#fmEmergency .em-empty{padding:20px;text-align:center;opacity:.65}' +
      '@media(max-width:560px){#fmEmergency .em-roombar{align-items:stretch}#fmEmergency .em-roombar input{max-width:none}#fmEmergency .em-profile input[type=file]{max-width:155px}#fmEmergency .em-compose{padding:8px}#fmEmergency .em-history{max-height:96px}}';
    document.head.appendChild(style);
    var root = el('div'); root.id = 'fmEmergency';
    var banner = el('div', 'em-banner'); banner.appendChild(el('span', '', 'Foamia Chat・非常制限モード')); banner.appendChild(el('span', 'em-small', 'Firebase RTDB')); root.appendChild(banner);
    root.appendChild(el('div', 'em-note', '通常チャットの代替モードです。名前・アイコン・ルームを引き継ぎ、ルーム移動、返信、リアクションを利用できます。1分間に20回を超えて投稿すると5分間ミュートされます。'));

    var roombar = el('div', 'em-roombar');
    var roomInput = el('input'); roomInput.type = 'text'; roomInput.maxLength = 64; roomInput.value = currentRoom; roomInput.placeholder = 'ルームID';
    var roomGo = el('button', 'em-room-go', '移動');
    var roomchips = el('div', 'em-roomchips');
    roombar.append(roomInput, roomGo, roomchips); root.appendChild(roombar);

    var profile = el('div', 'em-profile');
    var avatarPreview = el('img', 'em-avatar-preview'); avatarPreview.alt = 'アイコン';
    var nameInput = el('input'); nameInput.type = 'text'; nameInput.maxLength = 30; nameInput.placeholder = '名前';
    nameInput.value = safeName(lsGet('foamia-chat-nickname', lsGet('foamia-nick', lsGet('f-emergency-name', handoff && handoff.name || 'ゲスト'))));
    var avaInput = el('input'); avaInput.type = 'file'; avaInput.accept = 'image/png,image/jpeg,image/webp'; avaInput.title = 'アイコン';
    profile.append(avatarPreview, nameInput, avaInput); root.appendChild(profile);

    var history = el('div', 'em-history');
    root.appendChild(history);
    var list = el('div', 'em-list'); root.appendChild(list);
    var replybar = el('div', 'em-replybar'); replybar.hidden = true;
    var replyText = el('span'); var replyClear = el('button', '', '解除'); replybar.append(replyText, replyClear); root.appendChild(replybar);
    var compose = el('div', 'em-compose');
    var input = el('input'); input.type = 'text'; input.maxLength = 500; input.placeholder = 'メッセージ（500文字まで）';
    var send = el('button', 'em-send', '送信'); compose.append(input, send); root.appendChild(compose);
    document.body.appendChild(root);
    ui = { root: root, sendBtn: send, list: list, nameInput: nameInput, avatarPreview: avatarPreview, avatarInput: avaInput, input: input, roomInput: roomInput, roomchips: roomchips, history: history, replybar: replybar, replyText: replyText };

    nameInput.addEventListener('input', function () { nameInput.dataset.userEdited = '1'; persistProfile(); });
    nameInput.addEventListener('change', persistProfile);
    avaInput.addEventListener('change', function () {
      var file = avaInput.files && avaInput.files[0]; if (!file || !/^image\/(?:jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) return;
      var image = new Image(); var objectUrl = URL.createObjectURL(file);
      image.onload = function () {
        try { var c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').drawImage(image, 0, 0, 64, 64); var value = c.toDataURL('image/jpeg', .8); lsSet('foamia-avatar', value); lsSet('f-emergency-avatar', value); avatarPreview.src = value; } catch (_) {}
        URL.revokeObjectURL(objectUrl);
      };
      image.onerror = function () { URL.revokeObjectURL(objectUrl); };
      image.src = objectUrl;
    });
    function doRoom() { switchRoom(roomInput.value); }
    roomGo.addEventListener('click', doRoom);
    roomInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') doRoom(); });
    function doSend() { var text = input.value.trim(); if (!text) return; input.value = ''; postMessage(text).catch(function (e) { input.value = text; showNote(e && e.code === 'flood_muted' ? e.message : '送信できませんでした。接続を確認してください。'); updateMuteUi(); }); }
    send.addEventListener('click', doSend);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) doSend(); });
    replyClear.addEventListener('click', clearReply);
    var initialAvatar = safeAvatar(lsGet('foamia-avatar', lsGet('f-emergency-avatar', handoff && handoff.avatar || '')));
    if (initialAvatar) avatarPreview.src = initialAvatar;
    renderRoomChips(); renderHandoff(); renderList(); updateMuteUi();
  }

  function showNote(text) {
    if (!ui) return;
    var note = ui.root.querySelector('.em-live-note');
    if (!note) { note = el('div', 'em-note em-live-note'); ui.root.insertBefore(note, ui.root.querySelector('.em-list')); }
    note.textContent = text;
  }
  function renderHandoff() {
    if (!ui || !ui.history) return;
    ui.history.replaceChildren();
    if (!handoff || safeRoom(handoff.roomId) !== currentRoom || !Array.isArray(handoff.messages) || !handoff.messages.length) { ui.history.hidden = true; return; }
    ui.history.hidden = false;
    ui.history.appendChild(el('div', 'em-history-title', '切替前の履歴（この端末に残っている閲覧専用データ）'));
    handoff.messages.slice(-5).forEach(function (m) {
      var time = new Date(Number(m.ts) || Date.now()).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
      ui.history.appendChild(el('div', 'em-history-line', time + ' ' + safeName(m.name) + '：' + String(m.text || '').slice(0, 150)));
    });
    ui.history.appendChild(el('div', 'em-small', '元の投稿者の本人性を保つため、この履歴はRTDBへ再投稿していません。'));
  }
  function renderRoomChips() {
    if (!ui) return;
    var ids = [];
    (handoff && Array.isArray(handoff.roomIds) ? handoff.roomIds : []).forEach(function (r) { var id = safeRoom(r); if (ids.indexOf(id) < 0) ids.push(id); });
    try { JSON.parse(lsGet('f-recent-rooms', '[]')).concat(JSON.parse(lsGet('f-fav-rooms', '[]'))).forEach(function (r) { var id = safeRoom(r); if (ids.indexOf(id) < 0) ids.push(id); }); } catch (_) {}
    if (ids.indexOf(currentRoom) < 0) ids.unshift(currentRoom);
    ui.roomchips.replaceChildren();
    ids.slice(0, 12).forEach(function (id) {
      var b = el('button', 'em-roomchip', id); b.type = 'button'; b.setAttribute('aria-current', id === currentRoom ? 'true' : 'false');
      b.addEventListener('click', function () { switchRoom(id); }); ui.roomchips.appendChild(b);
    });
  }
  function switchRoom(value) {
    var next = safeRoom(value);
    if (next === currentRoom) { if (ui) ui.roomInput.value = next; return; }
    currentRoom = next; roomMessages = new Map(); replyTarget = null;
    if (ui) { ui.roomInput.value = next; clearReply(); }
    var recents = [];
    try { recents = JSON.parse(lsGet('f-recent-rooms', '[]')); if (!Array.isArray(recents)) recents = []; } catch (_) {}
    recents = [next].concat(recents.map(safeRoom).filter(function (x) { return x !== next; })).slice(0, 20);
    lsSet('f-recent-rooms', JSON.stringify(recents));
    try { var u = new URL(location.href); u.searchParams.set('room', next); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (_) {}
    renderRoomChips(); renderHandoff(); renderList();
    if (active && uid && idToken) startStream();
  }
  function clearReply() { replyTarget = null; if (ui) { ui.replybar.hidden = true; ui.replyText.textContent = ''; } }
  function setReply(m) {
    if (!m) return;
    replyTarget = String(m._key || m.id || '');
    if (ui) { ui.replybar.hidden = false; ui.replyText.textContent = '返信先: ' + safeName(m.name) + ' — ' + String(m.text || '').slice(0, 70); ui.input.focus(); }
  }

  function renderMessage(m) {
    if (!ui || !m || typeof m.text !== 'string' || !m._key) return null;
    var row = el('div', 'em-msg');
    var ava = el('img', 'em-ava'); var av = safeAvatar(m.avatar); if (av) ava.src = av; ava.alt = '';
    var body = el('div', 'em-body');
    var nameLine = el('div', 'em-name', safeName(m.name));
    body.appendChild(nameLine);
    if (m.replyToId) {
      var target = roomMessages.get(String(m.replyToId));
      body.appendChild(el('div', 'em-reply-quote', target ? '返信先: ' + safeName(target.name) + ' — ' + String(target.text || '').slice(0, 80) : '返信先の投稿（履歴範囲外）'));
    }
    body.appendChild(el('div', 'em-text', String(m.text).slice(0, 500)));
    var actions = el('div', 'em-actions'); var reply = el('button', '', '返信');
    reply.addEventListener('click', function () { setReply(m); }); actions.appendChild(reply); body.appendChild(actions);
    var reactions = el('div', 'em-reactions');
    Object.keys(REACTIONS).forEach(function (key) {
      var users = m.reactions && m.reactions[key] && typeof m.reactions[key] === 'object' ? m.reactions[key] : {};
      var ids = Object.keys(users).filter(function (id) { return users[id] === true; });
      var b = el('button', ids.indexOf(uid) >= 0 ? 'mine' : '', REACTIONS[key] + (ids.length ? ' ' + ids.length : ''));
      b.type = 'button'; b.addEventListener('click', function () { toggleReaction(m, key).catch(function () { showNote('リアクションを保存できませんでした。'); }); });
      reactions.appendChild(b);
    });
    body.appendChild(reactions); row.append(ava, body); return row;
  }
  function renderList() {
    if (!ui) return;
    var atBottom = ui.list.scrollHeight - ui.list.scrollTop - ui.list.clientHeight < 70;
    var fragment = document.createDocumentFragment();
    var values = Array.from(roomMessages.values()).sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); }).slice(-100);
    if (!values.length) fragment.appendChild(el('div', 'em-empty', 'このルームにはまだ投稿がありません。'));
    values.forEach(function (m) { var row = renderMessage(m); if (row) fragment.appendChild(row); });
    ui.list.replaceChildren(fragment);
    if (atBottom) ui.list.scrollTop = ui.list.scrollHeight;
  }
  function upsertMessage(key, data) {
    if (!key || !data || typeof data !== 'object' || typeof data.text !== 'string') return;
    var old = roomMessages.get(key) || {};
    roomMessages.set(key, Object.assign({}, old, data, { _key: key }));
  }
  function applyStreamBlock(eventName, payload) {
    if (!payload || typeof payload !== 'object') return;
    var path = String(payload.path || '/'); var data = payload.data;
    if (path === '/') {
      if (eventName === 'put') roomMessages.clear();
      if (data && typeof data === 'object') Object.keys(data).forEach(function (key) { if (data[key] == null) roomMessages.delete(key); else upsertMessage(key, data[key]); });
      renderList(); return;
    }
    var parts = path.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (_) { return x; } });
    var id = parts.shift(); if (!id || id === '__proto__' || id === 'constructor' || id === 'prototype') return;
    if (!parts.length) {
      if (data == null) roomMessages.delete(id); else upsertMessage(id, data);
      renderList(); return;
    }
    var message = roomMessages.get(id); if (!message) return;
    var target = message;
    for (var i = 0; i < parts.length - 1; i++) { var seg = parts[i]; if (seg === '__proto__' || seg === 'constructor' || seg === 'prototype') return; if (!Object.prototype.hasOwnProperty.call(target, seg) || !target[seg] || typeof target[seg] !== 'object') target[seg] = {}; target = target[seg]; }
    var last = parts[parts.length - 1]; if (last === '__proto__' || last === 'constructor' || last === 'prototype') return; if (data == null) delete target[last]; else target[last] = data;
    renderList();
  }

  function signIn() {
    if (signInPromise) return signInPromise;
    signInPromise = (async function () {
      try {
        var st = JSON.parse(lsGet('f-emergency-auth', 'null'));
        if (st && st.idToken && st.localId && Date.now() - Number(st.at || 0) < 45 * 60 * 1000) {
          uid = st.localId; idToken = st.idToken; refreshToken = st.refreshToken || ''; return;
        }
        if (st && st.refreshToken && cfg.apiKey) {
          try {
            var form = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: st.refreshToken });
            var rr = await origFetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(cfg.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form.toString() });
            var rd = await rr.json();
            if (rr.ok && rd.id_token && rd.user_id) {
              uid = rd.user_id; idToken = rd.id_token; refreshToken = rd.refresh_token || st.refreshToken;
              lsSet('f-emergency-auth', JSON.stringify({ idToken: idToken, localId: uid, refreshToken: refreshToken, at: Date.now() })); return;
            }
          } catch (_) {}
        }
      } catch (_) {}
      if (!cfg.apiKey) throw new Error('Firebase API key missing');
      var r = await origFetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(cfg.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) });
      var d = await r.json();
      if (!r.ok || !d.idToken || !d.localId) throw new Error('Firebase anonymous sign-in failed');
      uid = d.localId; idToken = d.idToken; refreshToken = d.refreshToken || '';
      lsSet('f-emergency-auth', JSON.stringify({ idToken: idToken, localId: uid, refreshToken: refreshToken, at: Date.now() }));
    })().finally(function () { signInPromise = null; });
    return signInPromise;
  }
  function streamUrl() { return DB_URL + '/emergency/' + encodeURIComponent(currentRoom) + '/messages.json?auth=' + encodeURIComponent(idToken) + '&orderBy=%22ts%22&limitToLast=100'; }
  function startStream() {
    if (!active || !uid || !idToken) return;
    if (streamAbort) { try { streamAbort.abort(); } catch (_) {} }
    clearTimeout(streamRetryTimer);
    var controller = new AbortController(); streamAbort = controller;
    origFetch(streamUrl(), { headers: { Accept: 'text/event-stream' }, signal: controller.signal, cache: 'no-store' }).then(function (res) {
      if (!res.ok || !res.body) throw new Error('RTDB stream HTTP ' + res.status);
      var reader = res.body.getReader(), decoder = new TextDecoder(), buffer = '';
      function pump() {
        return reader.read().then(function (part) {
          if (part.done) { if (active && streamAbort === controller) scheduleStreamRetry(); return; }
          buffer += decoder.decode(part.value, { stream: true });
          var blocks = buffer.split('\n\n'); buffer = blocks.pop();
          blocks.forEach(function (block) {
            var ev = /event: ([^\r\n]+)/.exec(block), data = /data: ([\s\S]+)/.exec(block);
            if (!ev || !data) return;
            try { applyStreamBlock(ev[1].trim(), JSON.parse(data[1])); } catch (_) {}
          });
          return pump();
        });
      }
      return pump();
    }).catch(function (err) {
      if (!active || controller.signal.aborted) return;
      if (/HTTP 40[13]/.test(String(err && err.message))) {
        if (Date.now() - authRetryAt < 30000) { showNote('非常用チャットの権限を確認できません。Realtime Databaseのルール公開状態を確認してください。'); scheduleStreamRetry(30000); return; }
        authRetryAt = Date.now();
        try { var savedAuth = JSON.parse(lsGet('f-emergency-auth', 'null')); if (savedAuth) { savedAuth.at = 0; lsSet('f-emergency-auth', JSON.stringify(savedAuth)); } } catch (_) {}
        signIn().then(startStream).catch(function () { showNote('非常用サーバーの認証に失敗しました。'); });
      } else scheduleStreamRetry();
    });
  }
  function scheduleStreamRetry(delay) { clearTimeout(streamRetryTimer); streamRetryTimer = setTimeout(function () { if (active) startStream(); }, Math.max(1000, Number(delay) || 3500)); }
  var lastPostAt = 0;
  function postMessage(text) {
    if (!uid || !idToken) return signIn().then(function () { return postMessage(text); });
    var flood = floodState(), floodNow = Date.now();
    if (flood.mutedUntil > floodNow) {
      updateMuteUi();
      return Promise.reject(Object.assign(new Error('短時間に投稿しすぎたため、しばらく投稿できません。'), { code: 'flood_muted' }));
    }
    if (flood.times.length >= FLOOD_LIMIT) {
      flood.mutedUntil = floodNow + FLOOD_MUTE_MS; saveFloodState(flood); syncMuteToRtdb(flood.mutedUntil); updateMuteUi();
      return Promise.reject(Object.assign(new Error('1分間に20回を超えて投稿したため、5分間ミュートされました。'), { code: 'flood_muted' }));
    }
    flood.times.push(floodNow); saveFloodState(flood);
    var msg = { uid: uid, name: safeName(ui && ui.nameInput.value), avatar: safeAvatar(lsGet('foamia-avatar', lsGet('f-emergency-avatar', ''))), text: String(text).slice(0, 500), ts: Date.now() };
    if (replyTarget) msg.replyToId = replyTarget;
    /* 攻撃対策 9.1.9.36: 投稿間隔をRealtime Databaseのルールで強制する。投稿本体と
       emergency/postRate/<uid>（サーバー時刻）を1回の複数パス更新で書き、ルールは「前回から1秒以上」
       かつ「postRate がこの書き込みのサーバー時刻と一致」したときだけ投稿を受け付ける。
       端末側の1分20回制限を迂回してRESTで直接連投しても、サーバーで止まる。 */
    var wait = Math.max(0, lastPostAt + 1100 - Date.now());
    var msgId = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    var update = {}; update['postRate/' + uid] = { '.sv': 'timestamp' }; update[currentRoom + '/messages/' + msgId] = msg;
    return new Promise(function (resolve) { setTimeout(resolve, wait); }).then(function () {
      lastPostAt = Date.now();
      return origFetch(DB_URL + '/emergency.json?auth=' + encodeURIComponent(idToken), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(update) });
    }).then(function (r) {
      if (!r.ok) { var st2 = floodState(); st2.times = st2.times.filter(function (t) { return t !== floodNow; }); saveFloodState(st2); throw new Error('message save failed'); }
      upsertMessage(msgId, msg); clearReply(); renderList(); persistProfile();
    });
  }
  function toggleReaction(message, key) {
    if (!uid || !idToken) return signIn().then(function () { return toggleReaction(message, key); });
    if (!Object.prototype.hasOwnProperty.call(REACTIONS, key)) return Promise.reject(new Error('invalid reaction'));
    var users = message.reactions && message.reactions[key] || {};
    var own = users[uid] === true;
    var url = DB_URL + '/emergency/' + encodeURIComponent(currentRoom) + '/messages/' + encodeURIComponent(message._key) + '/reactions/' + key + '/' + encodeURIComponent(uid) + '.json?auth=' + encodeURIComponent(idToken);
    return origFetch(url, own ? { method: 'DELETE' } : { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: 'true' }).then(function (r) { if (!r.ok) throw new Error('reaction save failed'); if (!message.reactions) message.reactions = {}; if (!message.reactions[key]) message.reactions[key] = {}; if (own) delete message.reactions[key][uid]; else message.reactions[key][uid] = true; renderList(); });
  }

  async function pollMode() {
    try {
      var r = await origFetch(WORKER + '/__chat/maintenance', { cache: 'no-store', credentials: 'omit' });
      if (!r.ok) { healthyStreak = 0; return; }
      var d = await r.json(); if (!d || d.ok !== true) { healthyStreak = 0; return; }
      globalMode = d.emergencyMode === true;
      if (globalMode && !active) { enter('admin'); return; }
      if (!active || forced) return;
      if (globalMode || d.maintenance === true) { healthyStreak = 0; return; }
      /* 正常確認。管理者切替の解除は管理者の判断を尊重して1回で戻るが、
         自動移行は最低滞在を過ぎて連続で正常を確認できたときだけ戻る。 */
      healthyStreak++;
      var stayed = Date.now() - enteredAt;
      if (modeSource === 'admin') { if (stayed >= MIN_STAY_MS) exit(); return; }
      if (stayed >= MIN_STAY_MS && healthyStreak >= HEALTHY_STREAK_NEEDED) exit();
    } catch (_) { healthyStreak = 0; }
  }
  function enter(source) { if (fmLockedNow()) return;
    if (active || !DB_URL) return;
    active = true; modeSource = source || 'automatic'; enteredAt = Date.now(); healthyStreak = 0; var carried = captureHandoff(); currentRoom = safeRoom((carried && carried.roomId) || roomFromUrl());
    var recent = [];
    try { recent = JSON.parse(lsGet('f-recent-rooms', '[]')); if (!Array.isArray(recent)) recent = []; } catch (_) {}
    if (!carried && currentRoom === 'default' && recent.length && !new URLSearchParams(location.search).has('room')) currentRoom = safeRoom(recent[0]);
    captureHandoff(); buildUi();
    signIn().then(startStream).catch(function () { showNote('非常用サーバーに接続できませんでした。ネットワークを確認してください。'); });
    var captureCount = 0; var handoffTimer = setInterval(function () { captureHandoff(); if (++captureCount >= 8 || !active) clearInterval(handoffTimer); }, 1500);
    /* 非常モード中は60秒おきの復旧確認へ切り替える（通常監視の12秒間隔のままにしない） */
    clearInterval(modeTimer); modeTimer = setInterval(pollMode, RECOVERY_POLL_MS);
  }
  function exit() {
    if (!active) return;
    active = false; failStreak = 0; lastFailAt = 0; healthyStreak = 0; enteredAt = 0;
    clearInterval(modeTimer); modeTimer = 0; clearTimeout(streamRetryTimer);
    if (streamAbort) { try { streamAbort.abort(); } catch (_) {} streamAbort = null; }
    if (ui) { ui.root.remove(); ui = null; }
    /* 再読み込みが効かない環境でも通常監視を再開し、再入場できるようにする。
       modeTimerを0に戻さないと enter/startModeMonitor がpollを再開できなかった。 */
    startModeMonitor();
    location.reload();
  }
  function startModeMonitor() { pollMode(); if (!modeTimer) modeTimer = setInterval(pollMode, 12000); }
  window.__fmEmergency = { enter: function () { enter('manual-test'); }, exit: exit, isActive: function () { return active; }, switchRoom: switchRoom,
    _pollMode: pollMode, _noteFailure: noteFailure,
    _state: function () { return { active: active, modeSource: modeSource, failStreak: failStreak, healthyStreak: healthyStreak, enteredAt: enteredAt, polling: Boolean(modeTimer) }; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { if (forced) enter('forced'); else startModeMonitor(); });
  else { if (forced) enter('forced'); else startModeMonitor(); }
})();
