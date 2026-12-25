/* Foamia Account connection callback page (9.1.9.192). */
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
  if (!opener || opener.closed) { show('元のチャット画面が見つかりません。チャット画面から接続をやり直してください。', true); return; }
  var finished = false;
  function onMessage(event) {
    if (event.source !== opener || event.origin !== location.origin || !event.data || typeof event.data !== 'object') return;
    var data = event.data;
    if (data.state !== state) return;
    if (data.type === 'foamia-connect:complete') {
      finished = true;
      window.removeEventListener('message', onMessage);
      show('ログインが完了しました。このウィンドウを閉じています…');
      setTimeout(function () { try { window.close(); } catch (_) {} }, 120);
    } else if (data.type === 'foamia-connect:error') {
      show(String(data.message || 'チャットへの接続に失敗しました。チャット画面からもう一度お試しください。'), true);
    }
  }
  window.addEventListener('message', onMessage);
  try {
    opener.postMessage({ type: 'foamia-connect:callback', code: code, state: state }, location.origin);
  } catch (_) {
    window.removeEventListener('message', onMessage);
    show('元のチャット画面へ接続できませんでした。ポップアップ設定を確認して、もう一度お試しください。', true);
    return;
  }
  setTimeout(function () {
    if (!finished && status && !status.classList.contains('error')) show('接続の確認に時間がかかっています。元のチャット画面をご確認ください。', true);
  }, 25000);
})();
