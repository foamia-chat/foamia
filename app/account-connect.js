/* Foamia Account cross-origin popup connection (9.1.9.197)
 * Opens the official account surface, then receives a one-time authorization code
 * on this origin's callback page. The PKCE verifier never leaves this window.
 */
(function () {
  'use strict';
  if (window.__foamiaAccountConnectV2) return;
  window.__foamiaConnectV2Active = true;

  var MAIN = 'https://foamia.web.app';
  var WORKER = 'https://foamia-ai.stpr.workers.dev';
  var active = null;
  var POPUP_FEATURES = 'popup=yes,width=520,height=780,resizable=yes,scrollbars=yes';

  function deviceToken() {
    try {
      var value = window.__foamiaChatIdentity && typeof window.__foamiaChatIdentity.getToken === 'function'
        ? window.__foamiaChatIdentity.getToken() : '';
      if (!/^tk_[a-f0-9]{48}$/.test(String(value || ''))) value = localStorage.getItem('foamia-secret-token') || '';
      return /^tk_[a-f0-9]{48}$/.test(String(value || '')) ? String(value) : '';
    } catch (_) { return ''; }
  }

  function request(path, body) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { try { controller.abort(); } catch (_) {} }, 15000) : 0;
    return fetch(WORKER + '/__account/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller ? controller.signal : undefined
    }).then(function (response) {
      if (timer) clearTimeout(timer);
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok || !data.ok) {
          var error = new Error(data.error || 'Foamia Accountへ接続できませんでした。');
          error.code = String(data.code || 'connect_error');
          error.status = response.status;
          throw error;
        }
        return data;
      });
    }, function (error) {
      if (timer) clearTimeout(timer);
      throw error;
    });
  }

  function notify(message, isError) {
    try {
      if (typeof window.__fmToast === 'function') {
        window.__fmToast(message, isError ? 'error' : 'success');
        return;
      }
    } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('foamia:account-login-error', { detail: { message: message } })); } catch (_) {}
  }

  function completeSession(session, code) {
    var handoff = window.__foamiaHandoff;
    if (!handoff || typeof handoff.redeem !== 'function') return Promise.reject(new Error('認証モジュールを読み込めませんでした。'));
    return handoff.redeem(code, session.deviceToken, session.verifier).then(function (result) {
      if (result && result.mode === 'bridge' && result.proof) {
        try {
          window.dispatchEvent(new CustomEvent('foamia:bridge-session', {
            detail: { device: session.deviceToken, proof: result.proof, authorId: result.authorId, expiresAt: result.expiresAt }
          }));
        } catch (_) {}
      }
      try { window.dispatchEvent(new CustomEvent('foamia:account-auth-changed', { detail: { authenticated: true, connected: true } })); } catch (_) {}
      return result;
    });
  }

  function start() {
    if (active) {
      /* 9.1.9.197: 前回のポップアップが閉じられているのにセッションだけ残ると
         再クリックが無反応になる（最大10分）。閉じていれば破棄して開始し直す。 */
      if (active.popup && active.popup.closed && typeof active.cleanup === 'function') { active.cleanup(); active = null; }
      else { try { active.popup.focus(); } catch (_) {} return Promise.resolve(false); }
    }
    var popup;
    try { popup = window.open('about:blank', 'foamiaAccountConnect', POPUP_FEATURES); } catch (_) { popup = null; }
    if (!popup) {
      notify('ポップアップがブロックされました。Foamiaのポップアップを許可してから、もう一度お試しください。', true);
      return Promise.resolve(false);
    }

    var handoff = window.__foamiaHandoff;
    if (!handoff || typeof handoff.prepare !== 'function' || typeof handoff.mode !== 'function') {
      try { popup.close(); } catch (_) {}
      notify('アカウント接続機能を読み込めませんでした。ページを再読み込みしてください。', true);
      return Promise.resolve(false);
    }

    var session = { popup: popup, verifier: '', id: '', deviceToken: deviceToken(), timer: 0, onMessage: null, onStorage: null, onFocus: null, bc: null, settled: false };
    active = session;
    var settleTimer = function () { if (session.timer) clearTimeout(session.timer); session.timer = 0; };
    var removeListener = function () {
      if (session.onMessage) window.removeEventListener('message', session.onMessage); session.onMessage = null;
      if (session.onStorage) window.removeEventListener('storage', session.onStorage); session.onStorage = null;
      if (session.onFocus) window.removeEventListener('focus', session.onFocus); session.onFocus = null;
      if (session.bc) { try { session.bc.close(); } catch (_) {} session.bc = null; }
      if (session.pollTimer) { clearInterval(session.pollTimer); session.pollTimer = 0; }
    };
    session.cleanup = function () { settleTimer(); removeListener(); };
    var fail = function (error, keepPopup) {
      settleTimer(); removeListener();
      if (!keepPopup) { try { if (!popup.closed) popup.close(); } catch (_) {} }
      if (active === session) active = null;
      notify(String(error && error.message || 'アカウント接続に失敗しました。'), true);
      return false;
    };

    /* The callback page is same-origin with this chat window. OAuth provider
       pages can sever window.opener during the round trip, so also accept the
       one-time code via BroadcastChannel/localStorage (state must match this
       session; the PKCE verifier never leaves this window). */
    var ack = function (data) {
      try { popup.postMessage(data, location.origin); } catch (_) {}
      try { var ch = new BroadcastChannel('foamia-account-connect'); ch.postMessage(data); ch.close(); } catch (_) {}
      try { localStorage.setItem('foamia-connect-ack', JSON.stringify(data)); } catch (_) {}
    };
    var handleCallback = function (data) {
      if (session.settled || !data || typeof data !== 'object') return;
      if (data.type !== 'foamia-connect:callback' || data.state !== session.id || !/^[a-f0-9]{64}$/.test(String(data.code || ''))) return;
      session.settled = true;
      removeListener();
      try { localStorage.removeItem('foamia-connect-callback'); } catch (_) {}
      completeSession(session, String(data.code)).then(function () {
        ack({ type: 'foamia-connect:complete', state: session.id });
        /* The callback page closes itself after receiving the acknowledgement; keep a fallback. */
        setTimeout(function () { try { if (!popup.closed) popup.close(); } catch (_) {} }, 1500);
        settleTimer();
        if (active === session) active = null;
        notify('Foamia Accountにログインしました。', false);
      }).catch(function (error) {
        ack({ type: 'foamia-connect:error', state: session.id, message: String(error && error.message || '') });
        fail(error, true);
      });
    };
    session.onMessage = function (event) {
      if (event.origin !== location.origin || event.source !== popup || !event.data || typeof event.data !== 'object') return;
      handleCallback(event.data);
    };
    session.onStorage = function (event) {
      if (event.key !== 'foamia-connect-callback' || !event.newValue) return;
      try { handleCallback(JSON.parse(event.newValue)); } catch (_) {}
    };
    session.onFocus = function () {
      try { var raw = localStorage.getItem('foamia-connect-callback'); if (raw) handleCallback(JSON.parse(raw)); } catch (_) {}
    };
    window.addEventListener('message', session.onMessage);
    window.addEventListener('storage', session.onStorage);
    window.addEventListener('focus', session.onFocus);
    try {
      session.bc = typeof BroadcastChannel === 'function' ? new BroadcastChannel('foamia-account-connect') : null;
      if (session.bc) session.bc.onmessage = function (event) { handleCallback(event.data); };
    } catch (_) { session.bc = null; }
    session.timer = setTimeout(function () { fail(new Error('接続の有効期限が切れました。もう一度お試しください。')); }, 10 * 60 * 1000);
    /* storage/BroadcastChannel イベントを取りこぼしても拾えるよう定期確認する */
    session.pollTimer = setInterval(function () { session.onFocus(); }, 1000);

    try {
      popup.document.open();
      popup.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Foamia Account</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;font:15px system-ui,sans-serif;color:#263330;background:#f5faf8"><p>Foamia Accountを準備しています…</p></body>');
      popup.document.close();
    } catch (_) {}

    return Promise.resolve(handoff.prepare()).then(function (pair) {
      if (!pair || !pair.verifier || !pair.challenge) throw new Error('安全な接続を準備できませんでした。');
      session.verifier = pair.verifier;
      var mode = handoff.mode();
      if (mode === 'bridge' && !session.deviceToken) throw new Error('この端末のチャット情報を確認できません。ページを再読み込みしてください。');
      return request('connect/create', { challenge: pair.challenge, mode: mode, clientToken: mode === 'bridge' ? session.deviceToken : undefined });
    }).then(function (created) {
      if (!/^[a-f0-9]{64}$/.test(String(created.id || ''))) throw new Error('接続セッションを作成できませんでした。');
      session.id = String(created.id);
      popup.location.replace(MAIN + '/connect/account/' + encodeURIComponent(session.id));
      return true;
    }).catch(function (error) { return fail(error); });
  }

  document.addEventListener('click', function (event) {
    if (location.origin === MAIN) return;
    var target = event.target;
    var link = target && target.closest ? target.closest('a.accounts-trigger,a[href="/accounts/"],a[href="/accounts"],a[href="https://foamia.web.app/accounts/"]') : null;
    if (!link) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    start();
  }, true);

  window.__foamiaAccountConnectV2 = { start: start };
})();
