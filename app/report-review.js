// 通報についての確認質問カード。チャットのWebSocket URLから部屋と端末トークンを得る。
(function () {
  var Native = window.WebSocket, base, room, token, shown = {};
  if (!Native) return;
  window.WebSocket = new Proxy(Native, { construct: function (T, a) {
    try { var u = new URL(a[0]); if (u.pathname.indexOf('/__chat/ws') === 0) { base = 'https://' + u.host; room = u.searchParams.get('room'); token = u.searchParams.get('token'); } } catch (e) {}
    return Reflect.construct(T, a);
  } });
  function post(path, body) {
    return fetch(base + '/__chat/review/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ token: token, roomId: room }, body)) }).then(function (r) { return r.json(); });
  }
  function el(tag, text, css) { var n = document.createElement(tag); n.textContent = text || ''; n.style.cssText = css || ''; return n; }
  function show(q, at) {
    var card = el('div', '', 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom,0px));width:min(92vw,420px);z-index:9999;background:Canvas;color:CanvasText;border:1px solid GrayText;border-radius:16px;padding:14px;font-size:14px;box-shadow:0 8px 24px #0004');
    card.appendChild(el('div', q.name + ' さんに通報がありました。' + q.question, 'margin-bottom:10px'));
    var input = el('textarea', '', 'width:100%;box-sizing:border-box;margin-bottom:8px;padding:8px;font-size:16px;display:' + (q.type === 'text' ? 'block' : 'none'));
    input.maxLength = 100; input.rows = 2; input.placeholder = '状況を入力してください';
    card.appendChild(input);
    function close() { card.remove(); shown[q.id] = 'closed'; }
    var row = el('div', '', 'display:flex;flex-wrap:wrap;gap:8px' + (q.type === 'choice' ? ';flex-direction:column' : ''));
    card.appendChild(row);
    function button(label, run) {
      var b = el('button', label, 'padding:10px 14px;border-radius:12px;cursor:pointer;font:inherit;color:inherit;background:transparent;border:1px solid ' + (label === '閉じる' ? 'transparent;opacity:.7' : '#8886'));
      b.type = 'button'; b.onclick = run; row.appendChild(b);
    }
    function send(choice) {
      post('answer', { id: q.id, choice: choice, text: input.value }).then(close, function () {});
    }
    function other() {
      if (input.style.display === 'none' || !input.value.trim()) { input.style.display = 'block'; input.focus(); return; }
      send('other');
    }
    (q.options || []).forEach(function (label, i) { button(label, function () { send(String(i)); }); });
    button(q.type === 'text' ? '送信' : 'その他', other);
    button('わからない', function () { send('unknown'); });
    button('閉じる', close);
    var openCount = 0; Object.keys(shown).forEach(function (k) { if (shown[k] && shown[k].card) openCount++; });
    if (openCount >= 3) { return; }
    shown[q.id] = { card: card, room: at };
    document.body.appendChild(card);
  }
  setInterval(function () {
    Object.keys(shown).forEach(function (k) { if (shown[k].room && shown[k].room !== room) { shown[k].card.remove(); delete shown[k]; } });
    if (!token || document.hidden) return;
    var at = room;
    post('pending', {}).then(function (d) { (d.questions || []).forEach(function (q) { var open = Object.keys(shown).some(function (k) { return shown[k].card; }); if (!open && !shown[q.id] && at === room) show(q, at); }); }, function () {});
  }, 20000);
})();
