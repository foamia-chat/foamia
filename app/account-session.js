/* Foamia Account セッションモジュール (community.html 用)。
 * index.html 内蔵モジュールと同じ契約 (window.__foamiaAccountSession) を提供する:
 *   isAuthenticated() / getChatSession(clientToken) → {token, authorId}
 * Firebase Auth (accounts-firebase-config.js) を使う。使えない環境では
 * /accounts/?gas_connect=1 ポップアップ経由の接続証明 (150秒) にフォールバック。
 * チャット本体 (index.html) と Firebase Auth のログイン状態は同一オリジンで共有される。 */
(function () {
  'use strict';
  var embedded = (function () { try { return window.self !== window.top; } catch (_) { return true; } })();
  var currentUser = null, cachedSession = null, bridgePopup = null, bridgeSession = null, redirectingToLogin = false;
  var resolveInitial = null;
  var ready = new Promise(function (resolve) { resolveInitial = resolve; });
  window.__foamiaAccountSessionReady = ready;
  window.__foamiaAccountSessionResolveReady = resolveInitial;

  function deviceToken() {
    try {
      var token = String(localStorage.getItem('foamia-secret-token') || '');
      return /^tk_[a-f0-9]{48}$/.test(token) ? token : '';
    } catch (_) { return ''; }
  }
  function bridgeActive() { return Boolean(bridgeSession && bridgeSession.expiresAt > Date.now()); }
  function bridgePublish() {
    try { window.dispatchEvent(new CustomEvent('foamia:account-auth-changed', { detail: { authenticated: Boolean(currentUser || bridgeActive()) } })); } catch (_) {}
  }
  window.addEventListener('message', function (ev) {
    if (ev.origin && ev.origin !== 'https://foamia.web.app') return;
    if (!bridgePopup || ev.source !== bridgePopup || bridgePopup.closed) return;
    var data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'foamia-account-bridge-ready') {
      var token = deviceToken();
      if (token && bridgePopup && !bridgePopup.closed) {
        try { bridgePopup.postMessage({ type: 'foamia-gas-device', deviceToken: token }, location.origin); } catch (_) {}
      }
      return;
    }
    var device = deviceToken();
    if (data.type === 'foamia-gas-account-session' && device && data.deviceToken === device && typeof data.proof === 'string' && data.proof) {
      bridgeSession = { device: device, proof: data.proof, expiresAt: Number(data.expiresAt) || Date.now() + 150000 };
      bridgePublish();
    }
  });
  window.__foamiaOpenAccountBridge = function () {
    if (!deviceToken()) return false;
    try {
      bridgePopup = window.open('https://foamia.web.app/accounts/?gas_connect=1&return_origin=' + encodeURIComponent(location.origin), 'foamiaAccountConnection', 'popup=yes,width=520,height=780');
    } catch (_) { bridgePopup = null; }
    if (!bridgePopup) return false;
    try { bridgePopup.postMessage({ type: 'foamia-gas-device', deviceToken: deviceToken() }, location.origin); } catch (_) {}
    return true;
  };

  function accountBase() {
    return (typeof window.FOAMIA_CHAT_WORKER_BASE === 'string' && window.FOAMIA_CHAT_WORKER_BASE) ? window.FOAMIA_CHAT_WORKER_BASE : 'https://foamia-ai.stpr.workers.dev';
  }
  function isFirebaseSessionExpired(error) {
    return /auth\/(user-token-expired|id-token-revoked|invalid-user-token|user-disabled|user-not-found|invalid-credential)/.test(String(error && error.code || ''));
  }
  function redirectToAccountLogin(reason) {
    if (redirectingToLogin) return;
    redirectingToLogin = true;
    cachedSession = null;
    window.dispatchEvent(new CustomEvent('foamia:account-auth-changed', { detail: { authenticated: false, expired: true } }));
    var url = 'https://foamia.web.app/accounts/?session_expired=1';
    if (embedded || !window.__foamiaAuthSignOut) {
      redirectingToLogin = false;
      if (!window.__foamiaOpenAccountBridge()) { try { window.open(url, '_blank', 'noopener'); } catch (_) {} }
      return;
    }
    window.__foamiaAuthSignOut().catch(function () {}).then(function () {
      currentUser = null;
      redirectingToLogin = false;
      try { window.location.replace(url); } catch (_) { window.location.href = url; }
    });
  }
  window.__foamiaHandleAccountAuthExpired = redirectToAccountLogin;

  window.__foamiaAccountSession = {
    isAuthenticated: function () { return Boolean(currentUser || bridgeActive()); },
    getChatSession: async function (clientToken) {
      await ready;
      var device = String(clientToken || '');
      if (!/^tk_[a-f0-9]{48}$/.test(device)) {
        throw Object.assign(new Error('チャット端末の識別情報を確認できません。チャットに一度アクセスしてからお試しください。'), { code: 'account_session' });
      }
      if (!currentUser) {
        if (bridgeActive() && bridgeSession.device === device) return { token: bridgeSession.proof, authorId: '', bridge: true };
        return null;
      }
      if (cachedSession && cachedSession.device === device && cachedSession.user === currentUser && cachedSession.expiresAt > Date.now() + 90000) return cachedSession;
      var owner = currentUser;
      var requestChatSession = function (idToken) {
        return fetch(accountBase() + '/__account/chat-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
          body: JSON.stringify({ clientToken: device }), cache: 'no-store', credentials: 'omit'
        });
      };
      var response;
      try {
        var idToken = await owner.getIdToken();
        response = await requestChatSession(idToken);
        if (response.status === 401 && owner === currentUser) {
          idToken = await owner.getIdToken(true);
          response = await requestChatSession(idToken);
        }
      } catch (requestError) {
        if (isFirebaseSessionExpired(requestError) && owner === currentUser) await redirectToAccountLogin(requestError);
        throw Object.assign(new Error('Foamia Accountの認証サーバーに接続できません。通信を確認して再試行してください。'), { code: 'account_network', httpStatus: 0, cause: requestError });
      }
      var data = await response.json().catch(function () { return null; });
      if (response.status === 401 && owner === currentUser) {
        await redirectToAccountLogin(data && data.error || 'session_expired');
        throw Object.assign(new Error('ログインの有効期限が切れました。ログイン画面へ移動します。'), { code: 'account_session_expired', httpStatus: 401 });
      }
      if (!response.ok || !data || !data.ok || !data.chatSession || !data.chatSession.token || !data.chatSession.authorId) {
        throw Object.assign(new Error(data && data.error || 'Foamia Accountのチャット認証を更新できませんでした。ログイン状態を確認してください。'), { code: 'account_session', httpStatus: response.status || 0 });
      }
      if (owner !== currentUser) throw Object.assign(new Error('ログイン状態が変わりました。もう一度操作してください。'), { code: 'account_session', httpStatus: 401 });
      cachedSession = { device: device, user: owner, token: String(data.chatSession.token), authorId: String(data.chatSession.authorId), expiresAt: Number(data.chatSession.expiresAt) || 0 };
      return cachedSession;
    }
  };

  var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG || {};
  if (!(cfg.apiKey && cfg.projectId && cfg.appId)) { resolveInitial(null); return; }
  Promise.all([
    import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')
  ]).then(function (mods) {
    var appMod = mods[0], authMod = mods[1];
    var app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
    var auth = authMod.getAuth(app);
    window.__foamiaAuthSignOut = function () { return authMod.signOut(auth); };
    authMod.onAuthStateChanged(auth, function (user) {
      currentUser = user || null;
      cachedSession = null;
      if (resolveInitial) { resolveInitial(currentUser); resolveInitial = null; }
      bridgePublish();
    });
  }).catch(function () {
    if (resolveInitial) { resolveInitial(null); resolveInitial = null; }
  });
})();
