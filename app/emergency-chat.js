/* Foamia 非常制限モード (2026-12-13)
 * Worker が制限超過 (1027) 等で使えないとき、Firebase Realtime Database 経由の
 * シンプルチャット (名前・アイコン・テキストのみ) に切り替える。
 * ルーム変更やその他機能は使えない。Worker 復旧を検知したら通常モードへ戻る。
 * 手動確認用: ?emergency=1 で強制発動。 */
(function () {
  'use strict';
  if (window.__fmEmergency) return;
  var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG || {};
  var DB_URL = cfg.databaseURL || 'https://foamia-chat-default-rtdb.asia-southeast1.firebasedatabase.app';
  var WORKER = window.FOAMIA_CHAT_WORKER_BASE || 'https://foamia-ai.stpr.workers.dev';
  var forced = /[?&]emergency=1/.test(location.search);
  var failStreak = 0, active = false, uid = '', idToken = '', streamAbort = null, recoveryTimer = 0;

  function roomId() {
    try {
      var r = new URLSearchParams(location.search).get('room') || 'default';
      return /^[A-Za-z0-9_-]{1,64}$/.test(r) ? r : 'default';
    } catch (_) { return 'default'; }
  }
  function lsGet(k, d) { try { return localStorage.getItem(k) || d; } catch (_) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

  /* Worker 宛て fetch の失敗を数える。通常通信には一切干渉しない。 */
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = '';
    try { url = typeof input === 'string' ? input : (input && input.url) || ''; } catch (_) {}
    var p = origFetch(input, init);
    if (url.indexOf('workers.dev') !== -1 && !active) {
      p.then(function (res) {
        if (res.status === 429 || res.status >= 500) noteFailure();
        else if (res.ok) failStreak = 0;
      }, function () { noteFailure(); });
    }
    return p;
  };
  function noteFailure() {
    if (active) return;
    if (++failStreak >= 3) enter();
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var ui = null;
  function buildUi() {
    var style = el('style');
    style.textContent =
      '#fmEmergency{position:fixed;inset:0;z-index:99999;background:var(--bg,#fff);color:var(--text,#111);display:flex;flex-direction:column;font-family:inherit}' +
      '#fmEmergency .em-banner{background:#b3261e;color:#fff;padding:10px 14px;font-weight:700;text-align:center}' +
      '#fmEmergency .em-note{padding:8px 14px;font-size:.85em;opacity:.8;text-align:center}' +
      '#fmEmergency .em-list{flex:1;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px}' +
      '#fmEmergency .em-msg{display:flex;gap:8px;align-items:flex-start}' +
      '#fmEmergency .em-ava{width:32px;height:32px;border-radius:50%;object-fit:cover;flex:none;background:#8883}' +
      '#fmEmergency .em-name{font-size:.8em;opacity:.75}' +
      '#fmEmergency .em-text{white-space:pre-wrap;word-break:break-word}' +
      '#fmEmergency .em-bar{display:flex;gap:8px;padding:10px;border-top:1px solid #8884;align-items:center}' +
      '#fmEmergency input[type=text]{flex:1;padding:10px;border-radius:10px;border:1px solid #8886;background:transparent;color:inherit}' +
      '#fmEmergency button{padding:10px 16px;border-radius:10px;border:0;background:#0f9d91;color:#fff;font-weight:700;cursor:pointer}' +
      '#fmEmergency .em-profile{display:flex;gap:8px;padding:8px 10px;border-top:1px solid #8884;align-items:center}' +
      '#fmEmergency .em-profile input[type=text]{flex:0 1 180px}';
    document.head.appendChild(style);
    var root = el('div'); root.id = 'fmEmergency';
    root.appendChild(el('div', 'em-banner', '非常制限モード'));
    root.appendChild(el('div', 'em-note', 'サーバーが制限に達したため、シンプルチャットのみ利用できます。ルーム変更やその他の機能は使えません。復旧すると自動で戻ります。'));
    var list = el('div', 'em-list');
    root.appendChild(list);
    var profile = el('div', 'em-profile');
    var nameInput = el('input'); nameInput.type = 'text'; nameInput.maxLength = 30;
    nameInput.placeholder = '名前'; nameInput.value = lsGet('f-emergency-name', '');
    nameInput.addEventListener('change', function () { lsSet('f-emergency-name', nameInput.value.trim()); });
    var avaInput = el('input'); avaInput.type = 'file'; avaInput.accept = 'image/*';
    avaInput.title = 'アイコン';
    avaInput.addEventListener('change', function () {
      var f = avaInput.files && avaInput.files[0];
      if (!f) return;
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'); c.width = c.height = 64;
        c.getContext('2d').drawImage(img, 0, 0, 64, 64);
        lsSet('f-emergency-avatar', c.toDataURL('image/jpeg', 0.8));
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(f);
    });
    profile.appendChild(nameInput); profile.appendChild(avaInput);
    root.appendChild(profile);
    var bar = el('div', 'em-bar');
    var input = el('input'); input.type = 'text'; input.maxLength = 500;
    input.placeholder = 'メッセージ（非常制限モード）';
    var send = el('button', '', '送信');
    function doSend() {
      var text = input.value.trim();
      if (!text) return;
      input.value = '';
      postMessage(text).catch(function () { input.value = text; });
    }
    send.addEventListener('click', doSend);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) doSend(); });
    bar.appendChild(input); bar.appendChild(send);
    root.appendChild(bar);
    document.body.appendChild(root);
    ui = { root: root, list: list, nameInput: nameInput };
  }

  var lastRendered = '';
  function renderMessage(m) {
    if (!ui || !m || typeof m.text !== 'string') return;
    var sig = m.uid + '|' + m.ts + '|' + m.text;
    if (sig === lastRendered) return;
    lastRendered = sig;
    var row = el('div', 'em-msg');
    var ava = el('img', 'em-ava');
    if (typeof m.avatar === 'string' && /^data:image\/(jpeg|png);base64,/.test(m.avatar) && m.avatar.length < 30000) ava.src = m.avatar;
    ava.alt = '';
    var body = el('div');
    body.appendChild(el('div', 'em-name', String(m.name || 'ゲスト').slice(0, 30)));
    body.appendChild(el('div', 'em-text', m.text.slice(0, 500)));
    row.appendChild(ava); row.appendChild(body);
    ui.list.appendChild(row);
    while (ui.list.children.length > 200) ui.list.firstChild.remove();
    ui.list.scrollTop = ui.list.scrollHeight;
  }

  function signIn() {
    return origFetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(cfg.apiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ returnSecureToken: true })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.idToken) throw new Error('auth failed');
      uid = d.localId; idToken = d.idToken;
    });
  }

  function stream() {
    streamAbort = new AbortController();
    var url = DB_URL + '/emergency/' + roomId() + '/messages.json?auth=' + encodeURIComponent(idToken) + '&orderBy=%22ts%22&limitToLast=100';
    return origFetch(url, { headers: { Accept: 'text/event-stream' }, signal: streamAbort.signal }).then(function (res) {
      var reader = res.body.getReader(), dec = new TextDecoder(), buf = '';
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return;
          buf += dec.decode(r.value, { stream: true });
          var parts = buf.split('\n\n'); buf = parts.pop();
          parts.forEach(function (block) {
            var ev = /event: (.+)/.exec(block), data = /data: (.+)/s.exec(block);
            if (!ev || !data) return;
            try {
              var payload = JSON.parse(data[1]);
              if (ev[1] === 'put' && payload.path === '/' && payload.data) {
                ui.list.replaceChildren();
                Object.keys(payload.data).sort().forEach(function (k) { renderMessage(payload.data[k]); });
              } else if ((ev[1] === 'put' || ev[1] === 'patch') && payload.data && payload.path !== '/') {
                renderMessage(payload.data);
              }
            } catch (_) {}
          });
          return pump();
        });
      }
      return pump();
    }).catch(function () {
      if (active) setTimeout(function () { if (active) stream(); }, 5000);
    });
  }

  function postMessage(text) {
    var msg = {
      uid: uid,
      name: (ui.nameInput.value.trim() || 'ゲスト').slice(0, 30),
      avatar: lsGet('f-emergency-avatar', '').slice(0, 30000),
      text: text.slice(0, 500),
      ts: Date.now()
    };
    return origFetch(DB_URL + '/emergency/' + roomId() + '/messages.json?auth=' + encodeURIComponent(idToken), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg)
    }).then(function (r) { if (!r.ok) throw new Error('post failed'); renderMessage(msg); });
  }

  function checkRecovery() {
    origFetch(WORKER + '/__chat/maintenance', { cache: 'no-store' }).then(function (r) {
      if (r.ok) exit();
    }).catch(function () {});
  }

  function enter() {
    if (active || !DB_URL) return;
    active = true;
    buildUi();
    signIn().then(stream).catch(function () {
      if (ui) ui.list.appendChild(el('div', 'em-note', '非常用サーバーに接続できませんでした。'));
    });
    recoveryTimer = setInterval(checkRecovery, 60000);
  }
  function exit() {
    if (!active) return;
    active = false; failStreak = 0;
    clearInterval(recoveryTimer);
    if (streamAbort) streamAbort.abort();
    if (ui) { ui.root.remove(); ui = null; }
    location.reload();
  }

  window.__fmEmergency = { enter: enter, exit: exit, isActive: function () { return active; } };
  if (forced) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enter);
    else enter();
  }
})();
