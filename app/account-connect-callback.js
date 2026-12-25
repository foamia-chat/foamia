/* Foamia Account connection callback page (9.1.9.195).
 * The callback runs on the same origin as the chat window, so the one-time
 * code is handed over via BroadcastChannel/localStorage as well as
 * window.opener. OAuth provider pages (COOP) can sever window.opener during
 * the round trip, so opener alone is not reliable. The code is one-time and
 * useless without the PKCE verifier, which never leaves the chat window. */
(function () {
  'use strict';
  var status = document.getElementById('connectStatus');
  function show(message, error) {
    if (!status) return;
    status.textContent = message;
    if (error) status.classList.add('error');
  }
  var fragment;
  try { fragment = new URLSearchParams(location.hash.replace(/^#/, '')); }
  catch (_) { show('接続情報を読み取れませんでした。最初からやり直してください。', true); return; }
  var code = fragment.get('code') || '';
  var state = fragment.get('state') || '';
  var valid = fragment.get('foamia_connect') === '1' && /^[a-f0-9]{64}$/.test(code) && /^[a-f0-9]{64}$/.test(state);
  /* Remove the one-time code from the address bar and browser history immediately. */
  try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
  if (!valid) { show('接続情報が正しくないか、有効期限が切れています。チャット画面からもう一度お試しください。', true); return; }
  var opener;
  try { opener = window.opener; } catch (_) { opener = null; }
  var finished = false;
  var bc = null;
  try { bc = typeof BroadcastChannel === 'function' ? new BroadcastChannel('foamia-account-connect') : null; } catch (_) { bc = null; }
  var resendTimer = 0;
  function cleanup() {
    if (resendTimer) { clearInterval(resendTimer); resendTimer = 0; }
    window.removeEventListener('message', onMessage);
    window.removeEventListener('storage', onStorage);
    try { localStorage.removeItem('foamia-connect-callback'); } catch (_) {}
    try { localStorage.removeItem('foamia-connect-ack'); } catch (_) {}
    if (bc) { try { bc.close(); } catch (_) {} bc = null; }
  }
  function onAck(data) {
    if (finished || !data || typeof data !== 'object' || data.state !== state) return;
    if (data.type === 'foamia-connect:complete') {
      finished = true;
      cleanup();
      show('ログインが完了しました。このウィンドウを閉じています…');
      setTimeout(function () { try { window.close(); } catch (_) {} }, 120);
    } else if (data.type === 'foamia-connect:error') {
      finished = true;
      cleanup();
      show(String(data.message || 'チャットへの接続に失敗しました。チャット画面からもう一度お試しください。'), true);
    }
  }
  function onMessage(event) {
    if (event.source !== opener || event.origin !== location.origin || !event.data || typeof event.data !== 'object') return;
    var data = event.data;
    if (data.state !== state) return;
    onAck(data);
  }
  function onStorage(event) {
    if (event.key !== 'foamia-connect-ack' || !event.newValue) return;
    try { onAck(JSON.parse(event.newValue)); } catch (_) {}
  }
  window.addEventListener('message', onMessage);
  window.addEventListener('storage', onStorage);
  if (bc) bc.onmessage = function (event) { onAck(event.data); };
  var payload = { type: 'foamia-connect:callback', code: code, state: state, ts: Date.now() };
  /* Same-origin handover that survives a severed window.opener. Resend until
     acknowledged: a single BroadcastChannel/storage event can be missed. */
  var sendPayload = function () {
    try { localStorage.setItem('foamia-connect-callback', JSON.stringify(payload)); } catch (_) {}
    if (bc) { try { bc.postMessage(payload); } catch (_) {} }
    if (opener && !opener.closed) {
      try { opener.postMessage(payload, location.origin); } catch (_) {}
    }
  };
  sendPayload();
  resendTimer = setInterval(function () { if (!finished) sendPayload(); }, 2000);
  setTimeout(function () {
    if (!finished && status && !status.classList.contains('error')) show('接続の確認に時間がかかっています。元のチャット画面が開いているかご確認ください。', true);
  }, 25000);
})();
