'use strict';
/* Worker URL は /app/config.js の FOAMIA_CHAT_WORKER_BASE で上書きできる (未指定時は既定の Worker)。 */
var API = (typeof window.FOAMIA_CHAT_WORKER_BASE === 'string' && window.FOAMIA_CHAT_WORKER_BASE) ? window.FOAMIA_CHAT_WORKER_BASE : 'https://foamia-ai.stpr.workers.dev';
var S = { status: 'open', words: [], rooms: [], lastMessages: [], lastLog: [], restrictions: [] };
function $(id) { return document.getElementById(id); }
function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').replace(/'/g, '&#39;'); }
function fmtT(ts) { return ts ? new Date(ts).toLocaleString('ja-JP') : '-'; }
function rel(ts) { if (!ts) return '-'; var d = Date.now() - ts; if (d < 60000) return 'たった今'; if (d < 3600000) return Math.floor(d / 60000) + '分前'; if (d < 86400000) return Math.floor(d / 3600000) + '時間前'; return Math.floor(d / 86400000) + '日前'; }
function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2600); }
/* ログイン直後の URL フラグメント (#s=) からセッションを受け取り、sessionStorage に保持する (Cookie が cross-site で届かないブラウザ向け) */
(function () {
  var m = /[#&]s=([A-Za-z0-9_-]{40,512}\.[a-f0-9]{64})/.exec(location.hash || ''); /* bridge と同一の厳格形式 */
  if (m) { try { sessionStorage.setItem('fc-admin-session', m[1]); localStorage.removeItem('fc-admin-session'); } catch (e) {} try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} } else { try { localStorage.removeItem('fc-admin-session'); } catch (e) {} }
})();
function adminToken() { try { return sessionStorage.getItem('fc-admin-session') || ''; } catch (e) { return ''; } }
var API_TIMEOUT_MS = 15000; /* 9.1.9.164: 確認APIが返らないとき画面が固まらないよう上限を付ける */
function api(path, opt) {
  var o = Object.assign({ credentials: 'include' }, opt || {});
  var timeoutMs = Number(o.timeoutMs) > 0 ? Number(o.timeoutMs) : API_TIMEOUT_MS;
  delete o.timeoutMs;
  var tk = adminToken();
  if (tk) { o.headers = Object.assign({}, o.headers || {}, { Authorization: 'Bearer ' + tk }); }
  var ctrl = null, timer = 0, timedOut = false;
  if (typeof AbortController !== 'undefined' && !o.signal) {
    ctrl = new AbortController();
    o.signal = ctrl.signal;
    timer = setTimeout(function () { timedOut = true; try { ctrl.abort(); } catch (e) {} }, timeoutMs);
  }
  function done() { if (timer) { clearTimeout(timer); timer = 0; } }
  return fetch(API + path, o).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (d) {
      done();
      if (r.status === 401) { try { sessionStorage.removeItem('fc-admin-session'); } catch (e) {} var err = new Error('ログインが必要です'); err.status = 401; throw err; }
      if (!r.ok || d.ok === false) { var e2 = new Error(d.error || ('HTTP ' + r.status)); e2.status = r.status; throw e2; }
      return d;
    });
  }).catch(function (e) {
    done();
    if (timedOut || (e && e.name === 'AbortError')) { var te = new Error('確認がタイムアウトしました。通信状態を確認して再試行してください。'); te.timeout = true; throw te; }
    throw e;
  });
}
function post(path, obj) { return api(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj || {}) }); }
function download(name, text, type) {
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' }));
  a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
}
function csvCell(v) {
  /* 深掘り監査 2026-12-11: CSV 数式注入対策 (gas/admin.html の downloadAdminCsv_ と同一基準)。
   * 先頭が = + - @ タブ/改行 のセルは数式として解釈されるため ' を前置して無害化する。 */
  var s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
function gotoTab(name) {
  document.querySelectorAll('[data-tab]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-tab') === name); });
  document.querySelectorAll('.panel').forEach(function (p) { p.classList.remove('on'); });
  var panel = $('tab-' + name); if (panel) panel.classList.add('on');
  if (name === 'verification') loadVerificationRequests();
  if (name === 'forms') loadForms();
  if (name === 'moderators') loadModerators();
}
document.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { gotoTab(b.getAttribute('data-tab')); }); });
document.querySelectorAll('[data-goto]').forEach(function (b) { b.addEventListener('click', function () { gotoTab(b.getAttribute('data-goto')); }); });
var lo = document.querySelector('.who a[href*="auth/logout"]');
if (lo) lo.addEventListener('click', function () { try { sessionStorage.removeItem('fc-admin-session'); localStorage.removeItem('fc-admin-session'); } catch (e) {} });
if (window.parent !== window) { ['https://foamia.web.app', 'https://foamia-chat.web.app'].forEach(function (o) { try { window.parent.postMessage({ type: 'foamia-admin-ready' }, o); } catch (e) {} }); }

/* ===== ホーム ===== */
var gatePassed = false;
var gateWatchdog = 0;
function showGateError(msg) {
  if (gatePassed) return;
  var g = $('gate'); if (!g) return;
  g.classList.remove('hide');
  var m = $('gateMsg'); if (m) m.textContent = msg || 'ログインを確認できませんでした。';
  var a = $('gateActions'); if (a) a.hidden = false;
}
function armGateWatchdog() {
  clearTimeout(gateWatchdog);
  gateWatchdog = setTimeout(function () {
    if (!gatePassed) showGateError('ログインの確認に時間がかかっています。再試行するか、ログイン画面から入り直してください。');
  }, API_TIMEOUT_MS + 3000);
}
function loadOverview() {
  if (!gatePassed) armGateWatchdog();
  return api('/__ctl/admin/overview').then(function (d) {
    gatePassed = true; clearTimeout(gateWatchdog); var g = $('gate'); if (g) g.classList.add('hide'); var mn = $('moderatorsNav'); if (mn) mn.hidden = false; /* モデレーター権限はadminログイン時のみ表示 */
    if (d.adminName) $('whoName').textContent = d.adminName + ' さん';
    $('statPosts').textContent = d.totalMessages;
    $('statOnline').textContent = d.totalOnline;
    $('statReports').textContent = d.openReports;
    $('statRestr').textContent = d.activeRestrictions;
    $('repBadge').textContent = d.openReports;
    $('repBadge').style.display = d.openReports ? 'inline-block' : 'none';
    $('workerVer').textContent = d.workerVersion || '-';
    $('sysVer').textContent = d.workerVersion || '-';
    var mx = 1; d.hours.forEach(function (h) { if (h.count > mx) mx = h.count; });
    /* 深掘り監査 2026-12-11: サーバー値も esc() に統一 */
    $('hourly').innerHTML = d.hours.map(function (h) { return '<div class="hbar"><span class="hl">' + esc(h.label) + '</span><span class="hb" style="width:' + Math.round(h.count / mx * 100) + '%"></span><span class="hc">' + h.count + '</span></div>'; }).join('');
    var healthHtml = d.health.map(function (h) { return '<span class="chip ' + (h.ok ? 'ok' : 'ng') + '">' + (h.ok ? '●' : '○') + ' ' + esc(h.label) + '</span>'; }).join(' ');
    $('health').innerHTML = healthHtml; $('sysHealth').innerHTML = healthHtml;
    S.rooms = d.rooms; renderRooms(); renderRank();
  }).catch(function (e) {
    if (!gatePassed) {
      /* 401はログイン画面へ。それ以外（タイムアウト・5xx・通信断）は固まらせず再試行できる画面にする */
      if (e && e.status === 401) { location.replace('/admin'); return; }
      showGateError('ログインを確認できませんでした（' + e.message + '）。再試行するか、ログイン画面から入り直してください。');
      return;
    }
    toast('概要の読み込みに失敗: ' + e.message);
  });
}
function renderRank() {
  var rs = S.rooms.slice().sort(function (a, b) { return b.messages - a.messages; }).slice(0, 8);
  $('roomRank').innerHTML = rs.map(function (r) { return '<div class="rankrow"><span>' + esc(r.name || r.id) + ' <span class="dim">' + esc(r.id) + '</span></span><b>' + r.messages + ' 件</b></div>'; }).join('') || '<p class="dim">データがありません。</p>';
}
function loadMini() {
  api('/__ctl/admin/reports?status=open').then(function (d) {
    $('miniReports').innerHTML = d.reports.length ? d.reports.slice(0, 5).map(function (r) { return '<div class="rankrow"><span><b>' + esc(r.reason) + '</b> <span class="dim">' + esc(r.room_id) + '</span></span><span class="dim">' + rel(r.created_at) + '</span></div>'; }).join('') : '<p class="dim">未対応の通報はありません。</p>';
  }).catch(function () {});
  api('/__ctl/admin/log').then(function (d) {
    S.lastLog = d.log; renderLog();
    $('miniLog').innerHTML = d.log.length ? d.log.slice(0, 5).map(function (l) { return '<div class="rankrow"><span>' + esc(l.action) + ' <span class="dim">' + esc(l.detail) + '</span></span><span class="dim">' + rel(l.ts) + '</span></div>'; }).join('') : '<p class="dim">まだ記録がありません。</p>';
  }).catch(function () {});
}

/* ===== 通報 ===== */
function loadReports() {
  var el = $('reports');
  api('/__ctl/admin/reports?status=' + S.status).then(function (d) {
    if (!d.reports.length) { el.innerHTML = '<p class="dim">通報はありません。</p>'; return; }
    el.innerHTML = d.reports.map(function (r) {
      return '<div class="card"><div><span class="badge open">通報 #' + r.id + '</span> <b>' + esc(r.reason) + '</b> <span class="dim">' + esc(r.room_id) + ' / ' + fmtT(r.created_at) + '</span></div><div class="pre">' + esc(r.details || '') + '</div><div class="dim">message: ' + esc(r.message_id || '') + ' / reporter: ' + esc(r.reporter_id || '') + '</div><div class="acts"><button data-res="' + r.id + '|resolved">対応済みにする</button> <button data-res="' + r.id + '|dismissed">却下する</button> <button data-res="' + r.id + '|open">未対応に戻す</button> <button data-show="' + esc(r.room_id) + '|' + esc(r.message_id) + '">投稿を表示</button> <button data-copy="' + r.id + '">詳細をコピー</button></div><div class="prev"></div></div>';
    }).join('');
    el.querySelectorAll('[data-res]').forEach(function (b) { b.addEventListener('click', function () { var pp = b.getAttribute('data-res').split('|'); resolveR(Number(pp[0]), pp[1]); }); });
    el.querySelectorAll('[data-show]').forEach(function (b) { b.addEventListener('click', function () { var pp = b.getAttribute('data-show').split('|'); showMsg(pp[0], pp[1], b.parentElement.parentElement.querySelector('.prev')); }); });
    el.querySelectorAll('[data-copy]').forEach(function (b) { b.addEventListener('click', function () {
      var r = d.reports.find(function (x) { return String(x.id) === b.getAttribute('data-copy'); });
      if (r) navigator.clipboard.writeText('通報 #' + r.id + ' / ' + r.reason + ' / room: ' + r.room_id + ' / message: ' + r.message_id + ' / ' + (r.details || '')).then(function () { toast('コピーしました'); });
    }); });
  }).catch(function (e) { el.innerHTML = '<p>読み込みに失敗しました: ' + esc(e.message) + '</p>'; });
}
function resolveR(id, st) {
  post('/__ctl/admin/reports/resolve', { id: id, status: st }).then(function () { toast('通報 #' + id + ' を更新しました'); loadReports(); loadOverview(); loadMini(); }).catch(function (e) { alert(e.message); });
}
function resolveAll(st) {
  if (!confirm('未対応の通報を全て「' + (st === 'resolved' ? '対応済み' : '却下') + '」にしますか？')) return;
  post('/__ctl/admin/reports/resolve-all', { status: st }).then(function (d) { toast(d.updated + ' 件更新しました'); loadReports(); loadOverview(); loadMini(); }).catch(function (e) { alert(e.message); });
}
function showMsg(room, id, span) {
  if (!span) return;
  span.innerHTML = '<span class="dim">読み込み中…</span>';
  api('/__ctl/admin/messages?room=' + encodeURIComponent(room) + '&id=' + encodeURIComponent(id)).then(function (d) {
    if (!d.messages.length) { span.innerHTML = '<span class="dim">（投稿が見つかりません。削除済みか保存期間外です）</span>'; return; }
    var m = d.messages[0];
    var h = '<div class="prevbox"><div><b>' + esc(m.name || '') + '</b> <span class="dim">公開ID ' + esc(m.publicId) + ' / ' + fmtT(m.ts) + '</span></div><div class="pre">' + (m.deleted ? '（削除済み）' : esc(m.text || '（本文なし）')) + '</div>';
    if (!m.deleted) h += '<div class="acts"><button data-a="del">この投稿を削除</button> <button data-a="mute">作者をミュート(60分)</button> <button data-a="block">作者をブロック</button> <button data-a="posts">作者の投稿を見る</button> <button data-a="pin">ピン留めする</button></div>';
    h += '</div>';
    span.innerHTML = h;
    span.querySelectorAll('[data-a]').forEach(function (b) { b.addEventListener('click', function () {
      var a = b.getAttribute('data-a');
      if (a === 'del') delMessage(room, id);
      else if (a === 'mute') post('/__ctl/admin/restrictions/set', { authorId: m.authorId, kind: 'mute', minutes: 60 }).then(function () { toast('ミュートしました'); loadRestrictions(); });
      else if (a === 'block') { if (confirm('この作者をブロック（無期限）しますか？')) post('/__ctl/admin/restrictions/set', { authorId: m.authorId, kind: 'block' }).then(function () { toast('ブロックしました'); loadRestrictions(); }); }
      else if (a === 'posts') { $('msgAuthor').value = m.authorId; gotoTab('messages'); searchMessages(); }
      else if (a === 'pin') post('/__ctl/admin/rooms/pin', { roomId: room, messageId: id }).then(function () { toast('ピン留めしました'); }).catch(function (e) { alert(e.message); });
    }); });
  }).catch(function (e) { span.innerHTML = '表示に失敗しました: ' + esc(e.message); });
}

/* ===== 投稿 ===== */
function searchMessages() {
  var room = $('msgRoom').value.trim(), author = $('msgAuthor').value.trim(), q = $('msgQ').value.trim(), mid = $('msgId').value.trim();
  var qs = [];
  if (room) qs.push('room=' + encodeURIComponent(room));
  if (author) qs.push('author=' + encodeURIComponent(author));
  if (q) qs.push('q=' + encodeURIComponent(q));
  if (mid) qs.push('id=' + encodeURIComponent(mid));
  var el = $('msgResults'); el.innerHTML = '<p class="dim">検索中…</p>';
  api('/__ctl/admin/messages' + (qs.length ? '?' + qs.join('&') : '')).then(function (d) {
    S.lastMessages = d.messages; renderMessages();
  }).catch(function (e) { el.innerHTML = '<p>検索に失敗しました: ' + esc(e.message) + '</p>'; });
}
function renderMessages() {
  var el = $('msgResults');
  var list = S.lastMessages.slice();
  if ($('msgMediaOnly').checked) list = list.filter(function (m) { return m.hasMedia; });
  if ($('msgHideDeleted').checked) list = list.filter(function (m) { return !m.deleted; });
  if ($('msgSort').value === 'asc') list.reverse();
  if (!list.length) { el.innerHTML = '<p class="dim">見つかりませんでした。</p>'; return; }
  el.innerHTML = '<p class="dim">' + list.length + ' 件</p>' + list.map(function (m) {
    return '<div class="card"><div>' + (m.deleted ? '' : '<input type="checkbox" class="msgchk" data-chk="' + esc(m.room) + '|' + esc(m.id) + '">') + '<b>' + esc(m.name || '') + '</b> <span class="dim">' + esc(m.room) + ' / ' + fmtT(m.ts) + ' / 公開ID ' + esc(m.publicId) + '</span></div><div class="pre">' + (m.deleted ? '（削除済み）' : esc(m.text)) + (m.hasMedia ? ' [メディア付き]' : '') + '</div><div class="dim">id: ' + esc(m.id) + ' / author: ' + esc(m.authorId) + '</div>' + (m.deleted ? '' : '<div class="acts"><button data-del="' + esc(m.room) + '|' + esc(m.id) + '">この投稿を削除</button> <button data-pin="' + esc(m.room) + '|' + esc(m.id) + '">ピン留め</button> <button data-mute="' + esc(m.authorId) + '">作者をミュート</button> <button data-user="' + esc(m.authorId) + '">作者を調べる</button> <button data-cp="' + esc(m.id) + '">IDをコピー</button></div>') + '<details class="json"><summary class="dim">JSON</summary><pre>' + esc(JSON.stringify(m, null, 2)) + '</pre></details></div>';
  }).join('');
  el.querySelectorAll('[data-del]').forEach(function (b) { b.addEventListener('click', function () { var pp = b.getAttribute('data-del').split('|'); delMessage(pp[0], pp[1]); }); });
  el.querySelectorAll('[data-pin]').forEach(function (b) { b.addEventListener('click', function () { var pp = b.getAttribute('data-pin').split('|'); post('/__ctl/admin/rooms/pin', { roomId: pp[0], messageId: pp[1] }).then(function () { toast('ピン留めしました'); }).catch(function (e) { alert(e.message); }); }); });
  el.querySelectorAll('[data-mute]').forEach(function (b) { b.addEventListener('click', function () { post('/__ctl/admin/restrictions/set', { authorId: b.getAttribute('data-mute'), kind: 'mute', minutes: 60 }).then(function () { toast('ミュートしました'); loadRestrictions(); }); }); });
  el.querySelectorAll('[data-user]').forEach(function (b) { b.addEventListener('click', function () { $('uAuthor').value = b.getAttribute('data-user'); gotoTab('users'); lookupUser(); }); });
  el.querySelectorAll('[data-cp]').forEach(function (b) { b.addEventListener('click', function () { navigator.clipboard.writeText(b.getAttribute('data-cp')).then(function () { toast('コピーしました'); }); }); });
}
function delMessage(room, id) {
  if (!confirm('この投稿を削除しますか？')) return;
  post('/__ctl/admin/messages/delete', { roomId: room, messageId: id }).then(function () { toast('投稿を削除しました'); S.lastMessages.forEach(function (m) { if (m.id === id && m.room === room) m.deleted = true; }); renderMessages(); }).catch(function (e) { alert(e.message); });
}
function delByAuthor() {
  var author = $('msgAuthor').value.trim(), room = $('msgRoom').value.trim();
  if (!author) { alert('作者IDを入力してください'); return; }
  if (!confirm('作者 ' + author + ' の投稿を' + (room ? 'ルーム ' + room + ' で' : '全ルームで') + '一括削除しますか？')) return;
  post('/__ctl/admin/messages/delete-by-author', { authorId: author, roomId: room }).then(function (d) { toast(d.deleted + ' 件削除しました'); searchMessages(); }).catch(function (e) { alert(e.message); });
}

/* ===== ユーザー ===== */
function calcPublicId(authorId) {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode('foamia-public-id:' + authorId)).then(function (buf) {
    var hex = Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return String(BigInt('0x' + hex.slice(0, 15)) % 1000000000000n).padStart(12, '0');
  });
}
function lookupUser() {
  var author = $('uAuthor').value.trim(), el = $('uResult');
  if (!/^u_[a-f0-9]{20}$/.test(author)) { el.innerHTML = '<p class="dim">作者IDの形式は u_ + 16進20桁です。</p>'; return; }
  el.innerHTML = '<p class="dim">読み込み中…</p>';
  Promise.all([
    api('/__ctl/admin/users/presence?author=' + encodeURIComponent(author)).catch(function () { return { places: [], publicId: '' }; }),
    api('/__ctl/admin/messages?author=' + encodeURIComponent(author)).catch(function () { return { messages: [] }; }),
    api('/__ctl/admin/restrictions').catch(function () { return { restrictions: [] }; })
  ]).then(function (rs) {
    var pid = rs[0].publicId || '—', places = rs[0].places || [], msgs = rs[1].messages || [], restr = (rs[2].restrictions || []).filter(function (r) { return r.authorId === author && r.active; });
    var h = '<p>公開ID: <b>' + pid + '</b> <button data-u="copy">作者IDをコピー</button></p><div id="uReports"><p class="dim">通報履歴を確認中…</p></div>';
    api('/__ctl/admin/users/reports?author=' + encodeURIComponent(author)).then(function (rd) {
      var box = $('uReports'); if (!box) return;
      box.innerHTML = '<p>通報された回数（保存期間内の投稿分）: <b>' + rd.reports.length + ' 件</b></p>' + rd.reports.slice(0, 5).map(function (r) { return '<div class="rankrow"><span>' + esc(r.reason) + ' <span class="dim">' + esc(r.room_id) + '</span></span><span class="dim">' + esc(r.status) + ' / ' + rel(r.created_at) + '</span></div>'; }).join('');
    }).catch(function () { var box = $('uReports'); if (box) box.innerHTML = ''; });
    h += '<p>オンライン: ' + (places.length ? places.map(function (p) { return esc(p.room) + '（' + rel(p.lastSeen) + '）'; }).join('、') : 'オフライン') + '</p>';
    h += '<p>有効な制限: ' + (restr.length ? restr.map(function (r) { return (r.type === 'mute' ? 'ミュート' : 'ブロック') + '（' + (r.until === 0 ? '無期限' : '〜' + fmtT(r.until)) + '）'; }).join('、') : 'なし') + '</p>';
    h += '<p class="acts"><button data-u="mute">ミュート(60分)</button> <button data-u="block">ブロック</button> <button data-u="clear">制限を解除</button> <button data-u="posts">投稿タブで見る</button> <button data-u="delall">投稿を全て削除</button></p>';
    h += '<h4>最近の投稿（' + msgs.length + '件）</h4>' + (msgs.length ? msgs.slice(0, 10).map(function (m) { return '<div class="rankrow"><span>' + (m.deleted ? '（削除済み）' : esc(m.text.slice(0, 60))) + '</span><span class="dim">' + esc(m.room) + ' / ' + rel(m.ts) + '</span></div>'; }).join('') : '<p class="dim">保存期間内の投稿はありません。</p>');
    el.innerHTML = h;
    el.querySelectorAll('[data-u]').forEach(function (b) { b.addEventListener('click', function () {
      var a = b.getAttribute('data-u');
      if (a === 'copy') navigator.clipboard.writeText(author).then(function () { toast('コピーしました'); });
      else if (a === 'mute') post('/__ctl/admin/restrictions/set', { authorId: author, kind: 'mute', minutes: 60 }).then(function () { toast('ミュートしました'); lookupUser(); });
      else if (a === 'block') { if (confirm('ブロック（無期限）しますか？')) post('/__ctl/admin/restrictions/set', { authorId: author, kind: 'block' }).then(function () { toast('ブロックしました'); lookupUser(); }); }
      else if (a === 'clear') post('/__ctl/admin/restrictions/set', { authorId: author, kind: 'clear' }).then(function () { toast('解除しました'); lookupUser(); });
      else if (a === 'posts') { $('msgAuthor').value = author; gotoTab('messages'); searchMessages(); }
      else if (a === 'delall') { if (confirm('この作者の投稿を全て削除しますか？')) post('/__ctl/admin/messages/delete-by-author', { authorId: author, roomId: '' }).then(function (d) { toast(d.deleted + ' 件削除しました'); lookupUser(); }); }
    }); });
  });
}
function lookupByPid() {
  var pid = $('uPid').value.trim(), el = $('uPidResult');
  if (!/^\d{12}$/.test(pid)) { el.innerHTML = '<p class="dim">公開IDは12桁の数字です。</p>'; return; }
  el.innerHTML = '<p class="dim">検索中…（最近オンラインだった人の中から探します）</p>';
  api('/__ctl/admin/users/by-public-id?pid=' + encodeURIComponent(pid)).then(function (d) {
    if (!d.found.length) { el.innerHTML = '<p class="dim">見つかりませんでした（最近のオンライン履歴にいない可能性があります）。</p>'; return; }
    el.innerHTML = d.found.map(function (f) { return '<p>' + esc(f.name || '') + ' <span class="dim">' + esc(f.authorId) + '</span> <button data-pid="' + esc(f.authorId) + '">この人を調べる</button></p>'; }).join('');
    el.querySelectorAll('[data-pid]').forEach(function (b) { b.addEventListener('click', function () { $('uAuthor').value = b.getAttribute('data-pid'); lookupUser(); }); });
  }).catch(function (e) { el.innerHTML = '<p>検索に失敗しました: ' + esc(e.message) + '</p>'; });
}

/* ===== 利用制限 ===== */
function loadRestrictions() {
  var el = $('restrList');
  api('/__ctl/admin/restrictions').then(function (d) {
    S.restrictions = d.restrictions;
    var showExp = $('rsShowExpired').checked;
    var list = d.restrictions.filter(function (r) { return showExp || r.active; });
    if (!list.length) { el.innerHTML = '<p class="dim">表示する制限はありません。</p>'; return; }
    el.innerHTML = list.map(function (r) {
      return '<div class="card"><div><span class="badge ' + r.type + '">' + (r.type === 'mute' ? 'ミュート' : 'ブロック') + '</span> <span class="dim">公開ID ' + esc(r.publicId) + ' / ' + (r.until === 0 ? '無期限' : '〜' + fmtT(r.until) + '（残り ' + rel(r.until).replace('前', '後') + '）') + (r.active ? '' : ' / 失効') + '</span></div><div class="dim">author: ' + esc(r.authorId) + '</div>' + (r.active ? '<div class="acts"><button data-clear="' + esc(r.authorId) + '">解除する</button> <button data-u2="' + esc(r.authorId) + '">ユーザーを調べる</button></div>' : '') + '</div>';
    }).join('');
    el.querySelectorAll('[data-clear]').forEach(function (b) { b.addEventListener('click', function () { setRestriction(b.getAttribute('data-clear'), 'clear', 0); }); });
    el.querySelectorAll('[data-u2]').forEach(function (b) { b.addEventListener('click', function () { $('uAuthor').value = b.getAttribute('data-u2'); gotoTab('users'); lookupUser(); }); });
  }).catch(function (e) { el.innerHTML = '<p>読み込みに失敗しました: ' + esc(e.message) + '</p>'; });
}
function setRestriction(author, kind, minutes) {
  post('/__ctl/admin/restrictions/set', { authorId: author, kind: kind, minutes: minutes }).then(function () { toast('利用制限を更新しました'); loadRestrictions(); loadOverview(); }).catch(function (e) { alert(e.message); });
}

/* ===== ルーム ===== */
function renderRooms() {
  var el = $('roomsBody'); if (!el) return;
  var key = $('roomSort').value;
  var rs = S.rooms.slice();
  if (key === 'posts') rs.sort(function (a, b) { return b.messages - a.messages; });
  else if (key === 'online') rs.sort(function (a, b) { return b.online - a.online; });
  else if (key === 'name') rs.sort(function (a, b) { return String(a.name || a.id).localeCompare(String(b.name || b.id)); });
  else rs.sort(function (a, b) { return (b.last || 0) - (a.last || 0); });
  el.innerHTML = rs.map(function (r) {
    return '<tr><td><b>' + esc(r.name || r.id) + '</b><br><span class="dim">' + esc(r.id) + ' / ' + (r.custom ? 'カスタム' : '標準') + '</span></td><td>' + r.messages + '</td><td>' + r.online + '</td><td>' + rel(r.last) + '<br><span class="dim">' + fmtT(r.last) + '</span></td><td class="acts"><button data-ract="detail" data-id="' + esc(r.id) + '">詳細</button> <button data-ract="search" data-id="' + esc(r.id) + '">投稿を見る</button> <button data-ract="purge" data-id="' + esc(r.id) + '">投稿全削除</button>' + (r.custom ? ' <button data-ract="dup" data-id="' + esc(r.id) + '">複製</button> <button data-ract="del" data-id="' + esc(r.id) + '">ルーム削除</button>' : '') + '</td></tr>';
  }).join('') || '<tr><td colspan="5">ルームがありません。</td></tr>';
  el.querySelectorAll('[data-ract]').forEach(function (b) { b.addEventListener('click', function () { roomAction(b.getAttribute('data-ract'), b.getAttribute('data-id')); }); });
}
function roomAction(act, id) {
  if (act === 'detail') loadRoomDetail(id);
  else if (act === 'search') { $('msgRoom').value = id; gotoTab('messages'); searchMessages(); }
  else if (act === 'purge') purgeRoom(id);
  else if (act === 'del') { if (confirm('カスタムルーム ' + id + ' を削除しますか？')) post('/__ctl/admin/rooms/delete', { roomId: id }).then(function () { toast('削除しました'); loadOverview(); }); }
  else if (act === 'dup') { var room = null; S.rooms.forEach(function (r) { if (r.id === id) room = r; }); if (room) post('/__ctl/admin/rooms/create', { name: (room.name || id) + '（コピー）', topic: room.topic || '' }).then(function () { toast('複製しました'); loadOverview(); }).catch(function (e) { alert(e.message); }); }
}
function loadRoomDetail(id) {
  var el = $('roomDetail');
  el.innerHTML = '<div class="card"><h3>' + esc(id) + ' の詳細</h3><p class="dim">読み込み中…</p></div>';
  Promise.all([api('/__ctl/admin/presence?room=' + encodeURIComponent(id)), api('/__ctl/admin/rooms/pin?room=' + encodeURIComponent(id))]).then(function (rs) {
    var pr = rs[0], pn = rs[1], room = null;
    S.rooms.forEach(function (r) { if (r.id === id) room = r; });
    var h = '<div class="card"><h3>' + esc((room && room.name) || id) + ' <span class="dim">' + esc(id) + '</span></h3>';
    if (room && room.custom) {
      h += '<p class="frm"><input id="edName" value="' + esc(room.name || '') + '" placeholder="ルーム名" style="width:170px"> <input id="edTopic" value="' + esc(room.topic || '') + '" placeholder="トピック" style="width:230px"></p>';
      h += '<p class="frm">スローモード: <input id="edSlow" type="number" value="' + (room.slowModeSec || 0) + '" style="width:80px"> 秒 / 自動削除: <input id="edAuto" type="number" value="' + (room.autoDeleteSeconds || 0) + '" style="width:110px"> 秒（0=無効） <button id="edSave" class="btn-p">保存</button></p>';
    }
    h += '<h4>オンライン (' + pr.members.length + '人)</h4>';
    h += pr.members.length ? pr.members.map(function (m) { return '<div class="rankrow"><span>' + esc(m.name || '') + ' <span class="dim">公開ID ' + esc(m.publicId) + '</span></span><span class="dim">' + rel(m.lastSeen) + '</span></div>'; }).join('') : '<p class="dim">いません。</p>';
    h += '<h4>ピン留め</h4>';
    if (pn.pinned) h += '<div class="pre">' + esc(pn.pinned.text || '（本文なし）') + '</div><p><button id="unpinBtn">ピンを外す</button></p>';
    else h += '<p class="dim">ピン留めはありません。</p>';
    h += '</div>';
    el.innerHTML = h;
    var ub = $('unpinBtn'); if (ub) ub.addEventListener('click', function () { post('/__ctl/admin/rooms/unpin', { roomId: id }).then(function () { toast('ピンを外しました'); loadRoomDetail(id); }); });
    var es = $('edSave'); if (es) es.addEventListener('click', function () {
      post('/__ctl/admin/rooms/update', { id: id, name: $('edName').value, topic: $('edTopic').value, slowModeSec: Number($('edSlow').value) || 0, autoDeleteSeconds: Number($('edAuto').value) || 0 }).then(function () { toast('保存しました'); loadOverview(); }).catch(function (e) { alert(e.message); });
    });
  }).catch(function (e) { el.innerHTML = '<div class="card"><p>読み込みに失敗しました: ' + esc(e.message) + '</p></div>'; });
}
function purgeRoom(id) {
  if (!confirm('ルーム ' + id + ' の投稿を全て削除しますか？（元に戻せません）')) return;
  post('/__ctl/admin/rooms/purge', { roomId: id }).then(function (d) { toast(d.deleted + ' 件削除しました'); loadOverview(); }).catch(function (e) { alert(e.message); });
}

/* ===== NGワード ===== */
function renderWords() {
  var f = $('wordFilter').value.trim();
  var list = S.words.map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return !f || x.w.indexOf(f) >= 0; });
  $('wordCount').textContent = S.words.length + ' 件' + (f ? '（' + list.length + ' 件表示）' : '');
  $('wordChips').innerHTML = list.map(function (x) { return '<span class="wchip">' + esc(x.w) + ' <button data-wx="' + x.i + '" title="削除">×</button></span>'; }).join('') || '<span class="dim">登録なし</span>';
  $('wordChips').querySelectorAll('[data-wx]').forEach(function (b) { b.addEventListener('click', function () { var nw = S.words.slice(); nw.splice(Number(b.getAttribute('data-wx')), 1); saveWords(nw); }); });
}
function loadWords() { api('/__ctl/ngwords').then(function (d) { S.words = d.words; renderWords(); }).catch(function () { toast('NGワードの読み込みに失敗しました'); }); }
function saveWords(words) {
  post('/__ctl/admin/ngwords', { words: words }).then(function (d) { S.words = words; renderWords(); toast('NGワードを ' + d.count + ' 件で保存しました'); }).catch(function (e) { alert(e.message); });
}

/* ===== 操作ログ ===== */
function renderLog() {
  var f = $('logFilter').value.trim();
  var list = S.lastLog.filter(function (l) { return !f || (l.action + l.actor + l.detail).indexOf(f) >= 0; });
  $('logBody').innerHTML = list.map(function (l) { return '<tr><td>' + fmtT(l.ts) + '</td><td>' + esc(l.actor) + '</td><td>' + esc(l.action) + '</td><td>' + esc(l.detail) + '</td></tr>'; }).join('') || '<tr><td colspan="4">表示する記録がありません。</td></tr>';
}

/* ===== 全ユーザー共通の非常制限モード ===== */
function loadEmergencyMode() {
  var status = $('emergencyModeStatus'), toggle = $('emergencyModeToggle'), updated = $('emergencyModeUpdated');
  if (!status || !toggle) return;
  toggle.disabled = true; status.textContent = '状態を確認しています…';
  api('/__ctl/admin/emergency-mode').then(function (d) {
    if (d.available === false) {
      status.textContent = 'WorkerのD1に接続できないため、全体設定を確認できません。';
      toggle.textContent = '利用できません'; toggle.disabled = true; updated.textContent = '';
      return;
    }
    var enabled = d.enabled === true;
    status.textContent = enabled ? '有効：全ユーザーが非常用チャットへ切り替わっています。' : '無効：通常のFoamia Chatを利用できます。';
    status.style.color = enabled ? '#b3261e' : '';
    updated.textContent = d.updatedAt ? '最終変更: ' + fmtT(d.updatedAt) + (d.updatedBy ? ' / ' + d.updatedBy : '') : '手動変更履歴はありません。';
    toggle.textContent = enabled ? '非常制限モードを無効化' : '非常制限モードを有効化';
    toggle.disabled = false;
    toggle.onclick = function () {
      var next = !enabled;
      var question = next
        ? '全ユーザーを非常制限モードへ切り替えます。通常チャットAPIは停止されます。実行しますか？'
        : '非常制限モードを解除し、通常チャットへ戻します。実行しますか？';
      if (!confirm(question)) return;
      toggle.disabled = true; toggle.textContent = '更新中…';
      post('/__ctl/admin/emergency-mode', { enabled: next }).then(function () {
        toast(next ? '全ユーザーの非常制限モードを有効にしました' : '非常制限モードを解除しました');
        loadEmergencyMode();
      }).catch(function (e) { alert(e.message); loadEmergencyMode(); });
    };
  }).catch(function (e) {
    status.textContent = '状態を取得できません: ' + e.message;
    toggle.textContent = '状態を取得できません'; toggle.disabled = true;
    updated.textContent = '';
  });
}
var emergencyRefresh = $('emergencyModeRefresh');
if (emergencyRefresh) emergencyRefresh.addEventListener('click', loadEmergencyMode);

/* ===== システム ===== */
function loadSystem() {
  loadEmergencyMode();
  loadRenewalMode();
  api('/__ctl/admin/system').then(function (d) {
    $('sysCounts').innerHTML = '<div class="rankrow"><span>投稿（保存期間内）</span><b>' + d.messages + ' 件</b></div>'
      + '<div class="rankrow"><span>最古の投稿</span><b>' + fmtT(d.oldestMessage) + '</b></div>'
      + '<div class="rankrow"><span>最新の投稿</span><b>' + fmtT(d.newestMessage) + '</b></div>'
      + '<div class="rankrow"><span>オンライン (presence)</span><b>' + d.presenceRows + ' 人</b></div>'
      + '<div class="rankrow"><span>通報（未対応 / 総数）</span><b>' + d.reportsOpen + ' / ' + d.reportsTotal + ' 件</b></div>'
      + '<div class="rankrow"><span>NGワード</span><b>' + d.ngwords + ' 件</b></div>'
      + '<div class="rankrow"><span>操作ログ</span><b>' + d.adminLog + ' 件</b></div>';
  }).catch(function (e) { $('sysCounts').innerHTML = '<p class="dim">読み込みに失敗しました: ' + esc(e.message) + '</p>'; });
  api('/__ctl/admin/badge').then(function (d) {
    var el = $('badgeList');
    if (!d.badges.length) { el.innerHTML = '<p class="dim">まだバッジは付いていません。チャットで管理者としてログインすると自動で付きます。</p>'; return; }
    el.innerHTML = d.badges.map(function (b) {
      return '<div class="rankrow"><span>' + esc(b.authorId) + ' <span class="dim">公開ID ' + esc(b.publicId) + '</span></span><span>' + (b.show ? '<span class="badge mute">表示中</span>' : '<span class="badge open">非表示</span>') + ' <button data-badge="' + esc(b.authorId) + '|' + (b.show ? '0' : '1') + '">' + (b.show ? 'オフにする' : 'オンにする') + '</button></span></div>';
    }).join('');
    el.querySelectorAll('[data-badge]').forEach(function (btn) { btn.addEventListener('click', function () {
      var pp = btn.getAttribute('data-badge').split('|');
      post('/__ctl/admin/badge/link', { authorId: pp[0], show: pp[1] === '1' }).then(function () { toast('バッジを更新しました'); loadSystem(); }).catch(function (e) { alert(e.message); });
    }); });
  }).catch(function () {});
  api('/__ctl/admin/marks').then(function (d) {
    var el = $('markList');
    var names = { blue: '青（通常）', red: '赤（危険）', gray: '灰色（管理者）' };
    var dots = { blue: '#1a73e8', red: '#d93025', gray: '#80868b' };
    if (!d.marks.length) { el.innerHTML = '<p class="dim">まだ認証マークは付いていません。</p>'; }
    else {
      el.innerHTML = d.marks.map(function (m) {
        return '<div class="rankrow"><span>' + esc(m.authorId) + ' <span class="dim">公開ID ' + esc(m.publicId) + '</span></span><span><span style="color:' + dots[m.color] + '">●</span> ' + names[m.color] + ' <button data-mark-del="' + esc(m.authorId) + '">外す</button></span></div>';
      }).join('');
      el.querySelectorAll('[data-mark-del]').forEach(function (btn) { btn.addEventListener('click', function () {
        if (!confirm('このユーザーの認証マークを外しますか？')) return;
        post('/__ctl/admin/marks/set', { authorId: btn.getAttribute('data-mark-del'), color: '' }).then(function () { toast('認証マークを外しました'); loadSystem(); }).catch(function (e) { alert(e.message); });
      }); });
    }
    var sb = $('markSetBtn');
    if (sb) sb.onclick = function () {
      var a = $('markAuthor').value.trim();
      if (!/^u_[a-f0-9]{20}$/.test(a)) { alert('作者IDの形式が正しくありません'); return; }
      post('/__ctl/admin/marks/set', { authorId: a, color: $('markColor').value }).then(function () { toast('認証マークを付けました'); $('markAuthor').value = ''; loadSystem(); }).catch(function (e) { alert(e.message); });
    };
  }).catch(function () {});
}

/* ===== ツール ===== */
function initTools() {
  $('toolPidBtn').addEventListener('click', function () {
    var a = $('toolAuthor').value.trim();
    if (!/^u_[a-f0-9]{20}$/.test(a)) { $('toolPidOut').textContent = '形式が不正です'; return; }
    calcPublicId(a).then(function (pid) { $('toolPidOut').textContent = pid; });
  });
  $('toolPidCopy').addEventListener('click', function () { navigator.clipboard.writeText($('toolPidOut').textContent).then(function () { toast('コピーしました'); }); });
  $('toolTsBtn').addEventListener('click', function () {
    var v = $('toolTs').value; if (!v) return;
    var t = new Date(v).getTime();
    $('toolTsOut').textContent = '通常: ' + fmtT(t + 6 * 3600000) + ' に削除 / ルームが無人なら: ' + fmtT(t + 3600000) + ' に削除';
  });
  $('toolEpochBtn').addEventListener('click', function () {
    var n = Number($('toolEpoch').value.trim());
    $('toolEpochOut').textContent = isFinite(n) && n > 0 ? fmtT(n) + '（' + rel(n) + '）' : '数字を入力してください';
  });
  setInterval(function () { $('toolNow').textContent = new Date().toLocaleString('ja-JP') + ' / ' + Date.now(); }, 1000);
  $('toolJsonBtn').addEventListener('click', function () {
    try { var o = JSON.parse($('toolJson').value); $('toolJson').value = JSON.stringify(o, null, 2); $('toolJsonOut').textContent = '整形しました'; }
    catch (e) { $('toolJsonOut').textContent = 'エラー: ' + e.message; }
  });
  $('toolRoomBtn').addEventListener('click', function () {
    var id = $('toolRoom').value.trim(); if (!id) return;
    var url = location.origin + '/?room=' + encodeURIComponent(id);
    $('toolRoomOut').innerHTML = '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(url) + '</a>';
  });
  $('toolChkBtn').addEventListener('click', function () {
    var a = $('toolChk').value.trim();
    $('toolChkOut').textContent = /^u_[a-f0-9]{20}$/.test(a) ? '正しい形式です（u_ + 16進20桁）' : '不正な形式です。正しくは u_ の後に16進数20桁です。';
  });
}

/* ===== 初期化 ===== */
function refreshAll() { loadOverview(); loadReports(); loadRestrictions(); loadWords(); loadMini(); loadSystem(); }
$('stSel').addEventListener('change', function (e) { S.status = e.target.value; loadReports(); });
$('resolveAllBtn').addEventListener('click', function () { resolveAll('resolved'); });
$('dismissAllBtn').addEventListener('click', function () { resolveAll('dismissed'); });
$('msgSearchBtn').addEventListener('click', searchMessages);
$('msgDelAuthorBtn').addEventListener('click', delByAuthor);
$('msgMediaOnly').addEventListener('change', renderMessages);
$('msgHideDeleted').addEventListener('change', renderMessages);
$('msgSort').addEventListener('change', renderMessages);
$('msgBulkDelBtn').addEventListener('click', function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.msgchk:checked'));
  if (!boxes.length) { toast('投稿が選択されていません'); return; }
  if (!confirm(boxes.length + ' 件の投稿を削除しますか？')) return;
  var chain = Promise.resolve(), done = 0;
  boxes.forEach(function (b) {
    var pp = b.getAttribute('data-chk').split('|');
    chain = chain.then(function () { return post('/__ctl/admin/messages/delete', { roomId: pp[0], messageId: pp[1] }).then(function () { done++; S.lastMessages.forEach(function (m) { if (m.id === pp[1] && m.room === pp[0]) m.deleted = true; }); }); });
  });
  chain.then(function () { toast(done + ' 件削除しました'); renderMessages(); }).catch(function (e) { alert('途中で失敗しました: ' + e.message); renderMessages(); });
});
$('msgCsvBtn').addEventListener('click', function () {
  var rows = [['room', 'id', 'ts', 'authorId', 'publicId', 'name', 'text', 'deleted'].join(',')].concat(S.lastMessages.map(function (m) { return [m.room, m.id, m.ts, m.authorId, m.publicId, m.name, m.text, m.deleted].map(csvCell).join(','); }));
  download('foamia-messages.csv', '﻿' + rows.join('\n'), 'text/csv;charset=utf-8');
});
$('uLookupBtn').addEventListener('click', lookupUser);
$('uPidBtn').addEventListener('click', lookupByPid);
$('rsShowExpired').addEventListener('change', loadRestrictions);
$('rsPreset').addEventListener('change', function (e) { if (e.target.value !== 'custom') $('rsMinutes').value = e.target.value; });
$('rsSetBtn').addEventListener('click', function () {
  var a = $('rsAuthor').value.trim(); if (!a) { alert('作者IDを入力してください'); return; }
  setRestriction(a, $('rsKind').value, Number($('rsMinutes').value) || 60);
});
$('roomSort').addEventListener('change', renderRooms);
$('roomsCsvBtn').addEventListener('click', function () {
  var rows = [['id', 'name', 'topic', 'custom', 'messages', 'online', 'last'].join(',')].concat(S.rooms.map(function (r) { return [r.id, r.name, r.topic, r.custom, r.messages, r.online, r.last].map(csvCell).join(','); }));
  download('foamia-rooms.csv', '﻿' + rows.join('\n'), 'text/csv;charset=utf-8');
});
$('roomCreateBtn').addEventListener('click', function () {
  var n = $('newRoomName').value.trim(); if (!n) { alert('ルーム名を入力してください'); return; }
  post('/__ctl/admin/rooms/create', { name: n, topic: $('newRoomTopic').value.trim() }).then(function () { toast('ルームを作成しました'); $('newRoomName').value = ''; $('newRoomTopic').value = ''; loadOverview(); }).catch(function (e) { alert(e.message); });
});
$('wordFilter').addEventListener('input', renderWords);
$('wordAddBtn').addEventListener('click', function () {
  var v = $('wordAdd').value.trim(); if (!v) return;
  if (S.words.indexOf(v) >= 0) { toast('既に登録されています'); return; }
  var nw = S.words.slice(); nw.push(v); $('wordAdd').value = ''; saveWords(nw);
});
$('wordBulkBtn').addEventListener('click', function () {
  var add = $('wordBulk').value.split(/\n/).map(function (w) { return w.trim(); }).filter(function (w) { return w && S.words.indexOf(w) < 0; });
  if (!add.length) { toast('追加する言葉がありません'); return; }
  saveWords(S.words.concat(add)); $('wordBulk').value = '';
});
$('wordFile').addEventListener('change', function (e) {
  var f = e.target.files[0]; if (!f) return;
  f.text().then(function (t) { $('wordBulk').value = t; toast('読み込みました。「まとめて追加」で登録します'); });
});
$('wordExportBtn').addEventListener('click', function () { download('foamia-ngwords.txt', S.words.join('\n')); });
$('wordClearBtn').addEventListener('click', function () { if (confirm('NGワードを全て削除しますか？')) saveWords([]); });

/* ===== 追加機能: お知らせ送信 / 投稿数ランキング / アカウント一覧 / 検索ページング (Worker 7.23.0 対応) ===== */
var extraLoaded = {};
document.querySelectorAll('[data-tab]').forEach(function (b) {
  b.addEventListener('click', function () {
    var t = b.getAttribute('data-tab');
    if (extraLoaded[t]) return;
    if (t === 'announce') { extraLoaded[t] = true; fillAnnounceRooms(); }
    if (t === 'accounts') { extraLoaded[t] = true; loadAccounts(); }
  });
});
/* --- お知らせ送信 (POST admin/announce) --- */
function fillAnnounceRooms() {
  var sel = $('anRoom'); if (!sel) return;
  sel.innerHTML = '';
  (S.rooms || []).forEach(function (r) { var o = document.createElement('option'); o.value = r.id; o.textContent = (r.name || r.id) + ' (' + r.id + ')'; sel.appendChild(o); });
}
$('anTarget').addEventListener('change', function () { $('anRoomWrap').style.display = $('anTarget').value === 'room' ? '' : 'none'; });
$('anSendBtn').addEventListener('click', function () {
  var target = $('anTarget').value, text = $('anText').value.trim();
  if (!text) { toast('本文を入力してください'); return; }
  if (target === 'all' && !confirm('全ての公式ルームに一斉送信します。よろしいですか？')) return;
  var p = { target: target, text: text, name: $('anName').value.trim() };
  if (target === 'room') p.roomId = $('anRoom').value;
  $('anSendBtn').disabled = true;
  post('/__ctl/admin/announce', p).then(function (d) { toast((d.sent || 0) + ' ルームに送信しました'); $('anText').value = ''; $('anSendBtn').disabled = false; }).catch(function (e) { alert('送信に失敗しました: ' + e.message); $('anSendBtn').disabled = false; });
});
/* --- 投稿数ランキング (GET admin/users/top) --- */
function loadTop() {
  api('/__ctl/admin/users/top').then(function (d) {
    S.top = d.top || [];
    var el = $('topBody'); el.innerHTML = '';
    if (!S.top.length) { el.innerHTML = '<tr><td colspan="7">保存期間内の投稿がまだありません</td></tr>'; return; }
    S.top.forEach(function (u, i) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + (i + 1) + '</td><td>' + esc(u.publicId) + '</td><td>' + esc(u.name) + '</td><td>' + u.total + '</td><td>' + u.week + '</td><td>' + fmtT(u.last) + '</td>' +
        '<td><button data-top-author="' + esc(u.authorId) + '">照会</button></td>';
      el.appendChild(tr);
    });
    el.querySelectorAll('[data-top-author]').forEach(function (btn) {
      btn.addEventListener('click', function () { $('uAuthor').value = btn.getAttribute('data-top-author'); gotoTab('users'); lookupUser(); });
    });
  }).catch(function (e) { $('topBody').innerHTML = '<tr><td colspan="7">' + esc(e.message) + '</td></tr>'; });
}
$('topLoadBtn').addEventListener('click', loadTop);
$('topCsvBtn').addEventListener('click', function () {
  var rows = [['rank', 'publicId', 'authorId', 'name', 'total', 'week', 'last'].join(',')].concat((S.top || []).map(function (u, i) { return [i + 1, u.publicId, u.authorId, u.name, u.total, u.week, u.last].map(csvCell).join(','); }));
  download('foamia-top-authors.csv', '\ufeff' + rows.join('\n'), 'text/csv;charset=utf-8');
});
/* --- 認証申請の審査 (GET/POST admin/verification-requests) --- */
/* ===== 報告・要望 (問題の報告 / 機能リクエスト / 協力者募集) ===== */
var FORM_KIND_NAMES = { defect: '問題の報告', 'function-request': '機能リクエスト', collaborator: '協力者募集' };
function loadForms() {
  var el = $('forms'); if (!el) return;
  var kind = $('formKind').value, st = $('formStatus').value;
  api('/__ctl/admin/forms?status=' + encodeURIComponent(st) + (kind ? '&kind=' + encodeURIComponent(kind) : '')).then(function (d) {
    var open = (d.counts.defect || 0) + (d.counts['function-request'] || 0) + (d.counts.collaborator || 0);
    var badge = $('formBadge'); if (badge) { badge.textContent = String(open); badge.style.display = open ? 'inline-block' : 'none'; }
    var list = d.forms || [];
    if (!list.length) { el.innerHTML = '<div class="card"><p class="dim">該当する項目はありません。</p></div>'; return; }
    el.innerHTML = list.map(function (f) {
      var x = f.extra || {}, rows = '';
      if (f.kind === 'defect') {
        if (f.ref) rows += '<p><span class="dim">対象チャットID</span> <code>' + esc(f.ref) + '</code></p>';
        if (x.where) rows += '<p><span class="dim">場所</span> ' + esc(x.where) + '</p>';
        if (x.steps) rows += '<p class="dim">再現手順</p><div class="pre">' + esc(x.steps) + '</div>';
      } else if (f.kind === 'function-request') {
        if (x.value) rows += '<p class="dim">解決したいこと</p><div class="pre">' + esc(x.value) + '</div>';
      } else {
        if (x.roles && x.roles.length) rows += '<p><span class="dim">協力できること</span> ' + esc(x.roles.join('、')) + '</p>';
        if (x.availability) rows += '<p><span class="dim">参加頻度</span> ' + esc(x.availability) + '</p>';
      }
      var acts = f.status === 'open'
        ? '<button class="btn-p" data-fres="' + f.id + '|resolved">対応済みにする</button> <button data-fres="' + f.id + '|dismissed">見送り</button>'
        : '<button data-fres="' + f.id + '|open">未対応に戻す</button>';
      return '<article class="card"><div><span class="badge open">' + esc(FORM_KIND_NAMES[f.kind] || f.kind) + ' #' + f.id + '</span> <b>' + esc(f.title) + '</b> <span class="dim">' + fmtT(f.createdAt) + '</span></div>'
        + '<div class="pre">' + esc(f.body) + '</div>' + rows
        + '<p><span class="dim">連絡先</span> ' + (f.contact ? esc(f.contact) : '<span class="dim">なし</span>') + '</p>'
        + (f.ua ? '<p class="dim" style="font-size:12px">' + esc(f.ua) + '</p>' : '')
        + '<div class="acts">' + acts + '</div></article>';
    }).join('');
    el.querySelectorAll('[data-fres]').forEach(function (b) { b.addEventListener('click', function () {
      var pp = b.getAttribute('data-fres').split('|'); b.disabled = true;
      post('/__ctl/admin/forms/resolve', { id: Number(pp[0]), status: pp[1] }).then(function () { toast('#' + pp[0] + ' を更新しました'); loadForms(); }).catch(function (e) { b.disabled = false; alert(e.message); });
    }); });
  }).catch(function (e) { el.innerHTML = '<div class="card"><p>読み込めませんでした: ' + esc(e.message) + '</p></div>'; });
}
$('formKind').addEventListener('change', loadForms);
$('formStatus').addEventListener('change', loadForms);
$('formRefreshBtn').addEventListener('click', loadForms);
function loadVerificationRequests() {
  var el = $('verificationRequests'); if (!el) return;
  el.innerHTML = '<p class="dim">申請を読み込んでいます…</p>';
  api('/__ctl/admin/verification-requests').then(function (d) {
    var list = d.requests || [];
    var badge = $('vfyBadge'); if (badge) { badge.textContent = String(list.length); badge.style.display = list.length ? 'inline-block' : 'none'; }
    if (!list.length) { el.innerHTML = '<div class="card"><p>現在、審査待ちの申請はありません。</p></div>'; return; }
    var categoryNames = { creator: 'クリエイター', developer: '開発者', community: 'コミュニティ運営', other: 'その他' };
    el.innerHTML = list.map(function (r) {
      return '<article class="card verification-request"><div class="bar"><h3>公開ID ' + esc(r.publicId || '—') + '</h3><span class="dim">申請 ' + fmtT(r.createdAt) + '</span></div>'
        + '<p><b>' + esc(r.name || '名前未設定') + '</b> <span class="dim">Foamia Account: ' + esc(r.accountId) + '</span></p>'
        + '<p>カテゴリ: ' + esc(categoryNames[r.category] || r.category || 'その他') + '</p>'
        + '<div class="verification-statement">' + esc(r.statement || '') + '</div>'
        + '<div class="acts"><button class="btn-p" data-vfy-approve="' + esc(r.accountId) + '">承認して認証マークを付ける</button> <button data-vfy-reject="' + esc(r.accountId) + '">却下する</button></div></article>';
    }).join('');
    el.querySelectorAll('[data-vfy-approve]').forEach(function (b) { b.addEventListener('click', function () {
      var accountId = b.getAttribute('data-vfy-approve');
      if (!confirm('公開ID ' + (list.find(function (x) { return x.accountId === accountId; }) || {}).publicId + ' の申請を承認し、認証マークを付けますか？')) return;
      b.disabled = true;
      post('/__ctl/admin/verification-requests/decide', { accountId: accountId, decision: 'approve', note: '' }).then(function () { toast('承認しました。チャットの認証マークに反映されます'); loadVerificationRequests(); loadSystem(); }).catch(function (e) { b.disabled = false; alert('承認に失敗しました: ' + e.message); });
    }); });
    el.querySelectorAll('[data-vfy-reject]').forEach(function (b) { b.addEventListener('click', function () {
      var accountId = b.getAttribute('data-vfy-reject');
      var note = prompt('却下理由（申請者に表示するメモ・任意）を入力してください。', '');
      if (note === null) return;
      b.disabled = true;
      post('/__ctl/admin/verification-requests/decide', { accountId: accountId, decision: 'reject', note: note }).then(function () { toast('申請を却下しました'); loadVerificationRequests(); }).catch(function (e) { b.disabled = false; alert('却下に失敗しました: ' + e.message); });
    }); });
  }).catch(function (e) { var badge = $('vfyBadge'); if (badge) badge.style.display = 'none'; el.innerHTML = '<div class="card"><p>認証申請を読み込めませんでした: ' + esc(e.message) + '</p><button id="vfyRetryBtn">再試行</button></div>'; var retry = $('vfyRetryBtn'); if (retry) retry.addEventListener('click', loadVerificationRequests); });
}
$('vfyRefreshBtn').addEventListener('click', loadVerificationRequests);

/* --- アカウント一覧 (GET admin/accounts) --- */
function loadAccounts() {
  var q = $('acQ').value.trim();
  api('/__ctl/admin/accounts' + (q ? '?q=' + encodeURIComponent(q) : '')).then(function (d) {
    S.accounts = d.accounts || [];
    var el = $('acBody'); el.innerHTML = '';
    if (!S.accounts.length) { el.innerHTML = '<tr><td colspan="7">該当するアカウントがありません' + (d.note ? '（' + esc(d.note) + '）' : '') + '</td></tr>'; return; }
    S.accounts.forEach(function (a) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + esc(a.accountId) + '</td><td>' + esc(a.publicId || '—') + '</td><td>' + esc(a.name) + (a.hasAvatar ? '（画像あり）' : '') + '</td><td>' + (a.discordLinked ? '連携済み' : '—') + '</td><td>' + a.passkeys + '</td><td>' + fmtT(a.createdAt) + '</td><td>' + fmtT(a.updatedAt) + '</td>';
      el.appendChild(tr);
    });
  }).catch(function (e) { $('acBody').innerHTML = '<tr><td colspan="7">' + esc(e.message) + '</td></tr>'; });
}
$('acLoadBtn').addEventListener('click', loadAccounts);
$('acQ').addEventListener('keydown', function (e) { if (e.key === 'Enter') loadAccounts(); });
$('acCsvBtn').addEventListener('click', function () {
  var rows = [['accountId', 'publicId', 'name', 'discordLinked', 'passkeys', 'createdAt', 'updatedAt'].join(',')].concat((S.accounts || []).map(function (a) { return [a.accountId, a.publicId, a.name, a.discordLinked ? 'yes' : 'no', a.passkeys, a.createdAt, a.updatedAt].map(csvCell).join(','); }));
  download('foamia-accounts.csv', '\ufeff' + rows.join('\n'), 'text/csv;charset=utf-8');
});
/* --- 投稿検索の「さらに過去へ」 (GET admin/messages の before/limit) --- */
$('msgMoreBtn').addEventListener('click', function () {
  if (!S.lastMessages.length) { toast('先に検索してください'); return; }
  var before = Math.min.apply(null, S.lastMessages.map(function (m) { return m.ts || 0; }));
  if (!before) { toast('これ以上の投稿はありません'); return; }
  var qs = [];
  if ($('msgRoom').value.trim()) qs.push('room=' + encodeURIComponent($('msgRoom').value.trim()));
  if ($('msgAuthor').value.trim()) qs.push('author=' + encodeURIComponent($('msgAuthor').value.trim()));
  if ($('msgQ').value.trim()) qs.push('q=' + encodeURIComponent($('msgQ').value.trim()));
  if ($('msgId').value.trim()) qs.push('id=' + encodeURIComponent($('msgId').value.trim()));
  qs.push('before=' + before); qs.push('limit=200');
  api('/__ctl/admin/messages?' + qs.join('&')).then(function (d) {
    var add = d.messages || [];
    if (!add.length) { toast('これより過去の投稿はありません'); return; }
    S.lastMessages = S.lastMessages.concat(add);
    toast(add.length + ' 件追加しました (計 ' + S.lastMessages.length + ' 件)');
    renderMessages();
  }).catch(function (e) { toast(e.message); });
});
$('logFilter').addEventListener('input', renderLog);
$('logCsvBtn').addEventListener('click', function () {
  var rows = [['ts', 'actor', 'action', 'detail'].join(',')].concat(S.lastLog.map(function (l) { return [l.ts, l.actor, l.action, l.detail].map(csvCell).join(','); }));
  download('foamia-admin-log.csv', '﻿' + rows.join('\n'), 'text/csv;charset=utf-8');
});
$('refreshBtn').addEventListener('click', function () { refreshAll(); toast('更新しました'); });
$('darkBtn').addEventListener('click', function () {
  var on = document.documentElement.getAttribute('data-dark') === '1';
  document.documentElement.setAttribute('data-dark', on ? '0' : '1');
  try { localStorage.setItem('fc-admin-dark', on ? '0' : '1'); } catch (e) { /* 保存がブロックされる環境でも表示切替は生かす */ }
});
try { if (localStorage.getItem('fc-admin-dark') === '1') document.documentElement.setAttribute('data-dark', '1'); } catch (e) { /* 保存領域が使えない環境では既定表示 */ }
$('autoRefresh').addEventListener('change', function (e) {
  if (e.target.checked) { S.timer = setInterval(refreshAll, 30000); toast('自動更新オン'); }
  else { clearInterval(S.timer); }
});
$('topSearch').addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  var v = e.target.value.trim(); if (!v) return;
  if (/^u_[a-f0-9]+$/.test(v)) { $('uAuthor').value = v; gotoTab('users'); lookupUser(); }
  else if (/^\d{12}$/.test(v)) { $('uPid').value = v; gotoTab('users'); lookupByPid(); }
  else { $('msgQ').value = v; gotoTab('messages'); searchMessages(); }
});
document.addEventListener('keydown', function (e) {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('topSearch').focus(); }
});
initTools();
refreshAll();
loadVerificationRequests();
loadForms();

/* ===== リニューアル中画面（全ユーザー） ===== */
function loadRenewalMode() {
  var status = $('renewalModeStatus'), toggle = $('renewalModeToggle'), updated = $('renewalModeUpdated');
  if (!status || !toggle) return;
  toggle.disabled = true; status.textContent = '状態を確認しています…';
  api('/__ctl/admin/renewal-mode').then(function (d) {
    if (d.available === false) {
      status.textContent = 'WorkerのD1に接続できないため、全体設定を確認できません。';
      toggle.textContent = '利用できません'; toggle.disabled = true; updated.textContent = '';
      return;
    }
    var enabled = d.enabled === true;
    status.textContent = enabled ? '有効：全ユーザーにリニューアル中画面が表示されています。' : '無効：通常のFoamia Chatを利用できます。';
    status.style.color = enabled ? '#b3261e' : '';
    updated.textContent = d.updatedAt ? '最終変更: ' + fmtT(d.updatedAt) + (d.updatedBy ? ' / ' + d.updatedBy : '') : '手動変更履歴はありません。';
    toggle.textContent = enabled ? 'リニューアル中画面を無効化' : 'リニューアル中画面を有効化';
    toggle.disabled = false;
    toggle.onclick = function () {
      var next = !enabled;
      if (!confirm(next ? '全ユーザーにリニューアル中画面を表示し、通常チャットを停止します。実行しますか？' : 'リニューアル中画面を解除し、通常チャットへ戻します。実行しますか？')) return;
      toggle.disabled = true; toggle.textContent = '更新中…';
      post('/__ctl/admin/renewal-mode', { enabled: next }).then(function () {
        toast(next ? 'リニューアル中画面を有効にしました' : 'リニューアル中画面を解除しました');
        loadRenewalMode();
      }).catch(function (e) { alert(e.message); loadRenewalMode(); });
    };
  }).catch(function (e) {
    status.textContent = '状態を取得できません: ' + e.message;
    toggle.textContent = '状態を取得できません'; toggle.disabled = true;
    updated.textContent = '';
  });
}
var renewalRefresh = $('renewalModeRefresh');
if (renewalRefresh) renewalRefresh.addEventListener('click', loadRenewalMode);

/* ===== モデレーター権限（Tier付与・剥奪） =====
   付与・剥奪はadmin管理コンソールからだけ行う。/dash では変更できない。
   一般ユーザーには通報内容を表示しない。Tier 810 はDiscord/Slack参加による
   管理者で、ここでは付与しない。変更はD1へ保存される。 */
var MODERATORS = [];
function modTierBadge(tier) {
  return '<span class="badge tier' + tier + '">Tier ' + tier + '</span>';
}
function loadModerators() {
  return api('/__ctl/admin/moderators').then(function (d) {
    MODERATORS = d.moderators || [];
    renderModerators();
  }).catch(function (e) {
    var body = $('modBody');
    if (body) body.innerHTML = '<tr><td colspan="5">読み込みに失敗しました: ' + esc(e.message) + '</td></tr>';
  });
}
function renderModerators() {
  var body = $('modBody'); if (!body) return;
  var q = (($('modFilter') || {}).value || '').trim().toLowerCase();
  var list = MODERATORS.filter(function (m) {
    return !q || m.accountId.toLowerCase().indexOf(q) >= 0 || String(m.name || '').indexOf(q) >= 0;
  });
  body.innerHTML = list.length ? list.map(function (m) {
    var opts = [1, 2, 3].map(function (n) {
      return '<option value="' + n + '"' + (m.tier === n ? ' selected' : '') + '>Tier ' + n + '</option>';
    }).join('');
    return '<tr><td>' + esc(m.accountId) + '</td><td>' + esc(m.name) + '</td><td>' + modTierBadge(m.tier) + '</td><td>' + esc(fmtT(m.grantedAt)) + '</td>'
      + '<td><select data-mod-tier="' + esc(m.accountId) + '" aria-label="' + esc(m.name) + 'のTier">' + opts + '</select> '
      + '<button data-mod-revoke="' + esc(m.accountId) + '">剥奪</button></td></tr>';
  }).join('') : '<tr><td colspan="5">モデレーターはいません。</td></tr>';
  body.querySelectorAll('[data-mod-tier]').forEach(function (sel) {
    sel.addEventListener('change', function () {
      var id = sel.getAttribute('data-mod-tier');
      var tier = Number(sel.value);
      sel.disabled = true;
      post('/__ctl/admin/moderators/set', { accountId: id, tier: tier }).then(function () {
        toast(id + ' を Tier ' + tier + ' にしました');
        loadModerators();
      }).catch(function (e) { sel.disabled = false; alert(e.message); loadModerators(); });
    });
  });
  body.querySelectorAll('[data-mod-revoke]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-mod-revoke');
      var m = MODERATORS.find(function (x) { return x.accountId === id; });
      if (!m || !confirm(m.name + ' のTier ' + m.tier + ' を剥奪しますか？')) return;
      btn.disabled = true;
      post('/__ctl/admin/moderators/set', { accountId: id, tier: 0 }).then(function () {
        toast(m.name + ' の権限を剥奪しました');
        loadModerators();
      }).catch(function (e) { btn.disabled = false; alert(e.message); });
    });
  });
}
(function () {
  /* 付与は表示名・公開IDで検索して候補から選ぶ。アカウントIDの直接入力はさせない。 */
  var input = $('modSearch');
  var cand = $('modCandidates');
  var err = $('modError');
  var timer = 0;
  function showCandidates(list) {
    if (!cand) return;
    cand.innerHTML = list.length ? list.map(function (a) {
      return '<p class="frm"><b>' + esc(a.name || '(表示名なし)') + '</b> <span class="dim">公開ID ' + esc(a.publicId || '-') + '</span> '
        + '<select data-mod-cand-tier="' + esc(a.accountId) + '"><option value="1">Tier 1</option><option value="2">Tier 2</option><option value="3">Tier 3</option></select> '
        + '<button class="btn-p" data-mod-grant="' + esc(a.accountId) + '" data-mod-name="' + esc(a.name || '') + '">付ける</button></p>';
    }).join('') : '<p class="dim">候補がありません。その人はFoamiaアカウントを作成済みですか？表示名か公開ID（12桁）で検索してください。</p>';
    cand.querySelectorAll('[data-mod-grant]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-mod-grant');
        var sel = cand.querySelector('[data-mod-cand-tier="' + id + '"]');
        var tier = Number(sel ? sel.value : 1);
        if (err) err.textContent = '';
        btn.disabled = true;
        post('/__ctl/admin/moderators/set', { accountId: id, tier: tier }).then(function (d) {
          toast((d.name || btn.getAttribute('data-mod-name') || id) + ' に Tier ' + tier + ' を付けました');
          loadModerators();
        }).catch(function (e) { if (err) err.textContent = e.message; btn.disabled = false; });
      });
    });
  }
  if (input) input.addEventListener('input', function () {
    clearTimeout(timer);
    var q = input.value.trim();
    if (q.length < 2) { if (cand) cand.innerHTML = '<p class="dim">検索すると候補が出ます。候補の横でTierを選んで「付ける」を押してください。</p>'; return; }
    timer = setTimeout(function () {
      api('/__ctl/admin/accounts?q=' + encodeURIComponent(q)).then(function (d) { showCandidates(d.accounts || []); })
        .catch(function (e) { if (err) err.textContent = e.message; });
    }, 300);
  });
  var filter = $('modFilter');
  if (filter) filter.addEventListener('input', renderModerators);
})();
