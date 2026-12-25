/* Foamia Account セッションモジュール (community.html 用)。
 * index.html 内蔵モジュールと同じ契約 (window.__foamiaAccountSession) を提供する:
 *   isAuthenticated() / getChatSession(clientToken) → {token, authorId}
 * Firebase Auth (accounts-firebase-config.js) を使う。使えない環境では
 * /accounts/?gas_connect=1 ポップアップ経由の接続証明 (150秒) にフォールバック。
 * チャット本体 (index.html) と Firebase Auth のログイン状態は同一オリジンで共有される。 */
(function () {
  'use strict';
  var embedded = (function () { try { return window.self !== window.top; } catch (_) { return true; } })();
  var currentUser = null, cachedSession = null, sessionInflight = null, bridgePopup = null, bridgeSession = null, redirectingToLogin = false, expiryHandled = false, bridgeExpiredAtBoot = false;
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
  function applySavedBridge(saved, token) {
    if (saved && saved.device && saved.device === token && typeof saved.proof === 'string' && saved.proof && saved.proof.length <= 4096) {
      if (saved.expiresAt > Date.now() && saved.expiresAt <= Date.now() + 11100000) {
        bridgeSession = { device: saved.device, proof: saved.proof, authorId: String(saved.authorId || ''), expiresAt: saved.expiresAt };
        bridgeExpiredAtBoot = false;
        bridgeWatchExpiry();
        return true;
      }
      bridgeExpiredAtBoot = true;
      try { localStorage.removeItem('foamia-bridge-session'); } catch (_) {}
    }
    return false;
  }
  function saveBridgeToStorage(rec) {
    try {
      if (window.FoamiaHistoryVault && typeof window.FoamiaHistoryVault.write === 'function') {
        window.FoamiaHistoryVault.write('foamia-bridge-session', rec, 'local').catch(function () {});
        return;
      }
    } catch (_) {}
    try { localStorage.setItem('foamia-bridge-session', JSON.stringify(rec)); } catch (_) {}
  }
  function removeBridgeFromStorage() {
    try {
      if (window.FoamiaHistoryVault && typeof window.FoamiaHistoryVault.remove === 'function') {
        window.FoamiaHistoryVault.remove('foamia-bridge-session', 'local');
        return;
      }
    } catch (_) {}
    try { localStorage.removeItem('foamia-bridge-session'); } catch (_) {}
  }
  var bridgeVaultRestoreStarted = false;
  function restoreBridgeFromVaultAsync() {
    if (bridgeVaultRestoreStarted || bridgeSession) return;
    if (!(window.FoamiaHistoryVault && typeof window.FoamiaHistoryVault.read === 'function')) return;
    var token = deviceToken();
    if (!token) return;
    bridgeVaultRestoreStarted = true;
    window.FoamiaHistoryVault.read('foamia-bridge-session', 'local').then(function (res) {
      if (bridgeSession || !res || !res.exists) return;
      if (applySavedBridge(res.value, token)) {
        window.__foamiaAuthKnown = true;
        bridgePublish();
      }
    }).catch(function () {});
  }
  function restoreBridgeFromStorage() {
    if (bridgeSession) return true;
    try {
      var token = deviceToken();
      if (!token) return false;
      var raw = localStorage.getItem('foamia-bridge-session');
      if (!raw) return false;
      if (String(raw).indexOf('foamia-aesgcm:') === 0) {
        restoreBridgeFromVaultAsync();
        return false;
      }
      var saved = JSON.parse(raw);
      if (applySavedBridge(saved, token)) {
        saveBridgeToStorage(bridgeSession);
        return true;
      }
    } catch (_) {}
    return false;
  }
  function bridgeActive() { restoreBridgeFromStorage(); return Boolean(bridgeSession && bridgeSession.expiresAt > Date.now()); }
  function bridgePublish() {
    try { window.dispatchEvent(new CustomEvent('foamia:account-auth-changed', { detail: { authenticated: Boolean(currentUser || bridgeActive()) } })); } catch (_) {}
  }
  function bridgeWatchExpiry() {
    try {
      clearTimeout(window.__fmBridgeExpiryTimer);
      var ms = bridgeSession ? bridgeSession.expiresAt - Date.now() : 0;
      if (ms > 0 && ms < 2147483000) window.__fmBridgeExpiryTimer = setTimeout(function () {
        if (bridgeSession && !bridgeActive()) { if (currentUser) bridgePublish(); else redirectToAccountLogin('bridge_expired', true); }
      }, ms + 50);
    } catch (_) {}
  }
  /* ミラーで受け取った接続証明は再読み込み後も復元する（期限内・端末一致・上限内のみ）。
     期限切れ・上限超過の保存証明は破棄し、復元結果が未ログインなら期限切れ通知する。 */
  restoreBridgeFromStorage();
  if (bridgeSession) { bridgePublish(); bridgeWatchExpiry(); }
  window.addEventListener('message', function (ev) {
    if (ev.origin !== 'https://foamia.web.app') return;
    if (!bridgePopup || ev.source !== bridgePopup || bridgePopup.closed) return;
    var data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'foamia-account-bridge-ready') {
      var token = deviceToken();
      if (token && bridgePopup && !bridgePopup.closed) {
        try { bridgePopup.postMessage({ type: 'foamia-gas-device', deviceToken: token }, 'https://foamia.web.app'); } catch (_) {}
      }
      return;
    }
    var device = deviceToken();
    if (data.type === 'foamia-gas-account-session' && device && data.deviceToken === device && typeof data.proof === 'string' && data.proof.length > 0 && data.proof.length <= 4096) {
      bridgeSession = { device: device, proof: data.proof, authorId: String(data.authorId || ''), expiresAt: Math.min(Number(data.expiresAt) || Date.now() + 150000, Date.now() + 11100000) };
      saveBridgeToStorage(bridgeSession);
      window.__foamiaAuthKnown = true;
      bridgePublish();
      expiryHandled = false;
      window.__fmAuthExpiredPending = false;
      bridgeWatchExpiry();
    }
  });
  window.__foamiaOpenAccountBridge = function () {
    if (!deviceToken()) return false;
    try {
      bridgePopup = window.open('https://foamia.web.app/accounts/?gas_connect=1&return_origin=' + encodeURIComponent(location.origin), 'foamiaAccountConnection', 'popup=yes,width=520,height=780');
    } catch (_) { bridgePopup = null; }
    if (!bridgePopup) return false;
    try { bridgePopup.postMessage({ type: 'foamia-gas-device', deviceToken: deviceToken() }, 'https://foamia.web.app'); } catch (_) {}
    return true;
  };

  function accountBase() {
    try { var u = new URL(window.FOAMIA_CHAT_WORKER_BASE); return u.origin === 'https://foamia-ai.stpr.workers.dev' ? u.origin : 'https://foamia-ai.stpr.workers.dev'; } catch (_) { return 'https://foamia-ai.stpr.workers.dev'; }
  }
  function isFirebaseSessionExpired(error) {
    return /auth\/(user-token-expired|id-token-revoked|invalid-user-token|user-disabled|user-not-found|invalid-credential)/.test(String(error && error.code || ''));
  }
  function redirectToAccountLogin(reason, confirmedInvalid) {
    if (redirectingToLogin || expiryHandled) return;
    if (!confirmedInvalid && !currentUser && !bridgeSession) return;
    expiryHandled = true;
    redirectingToLogin = true;
    cachedSession = null;
    bridgeSession = null;
    try { clearTimeout(window.__fmBridgeExpiryTimer); removeBridgeFromStorage(); } catch (_) {}
    window.__fmAuthExpiredPending = true;
    window.dispatchEvent(new CustomEvent('foamia:account-auth-changed', { detail: { authenticated: false, expired: true } }));
    var url = 'https://foamia.web.app/accounts/?session_expired=1';
    if (embedded || !window.__foamiaAuthSignOut || location.origin !== 'https://foamia.web.app') {
      redirectingToLogin = false;
      if (!window.__foamiaOpenAccountBridge()) { try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (_) {} }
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
    isAuthKnown: function () { return Boolean(window.__foamiaAuthKnown); },
    clearCachedChatSession: function () { cachedSession = null; },
    getChatSession: function (clientToken) {
      var k = String(clientToken || '');
      if (sessionInflight && sessionInflight.key === k) return sessionInflight.promise;
      var p = getChatSessionImpl(clientToken);
      sessionInflight = { key: k, promise: p };
      p.then(function () { if (sessionInflight && sessionInflight.promise === p) sessionInflight = null; }, function () { if (sessionInflight && sessionInflight.promise === p) sessionInflight = null; });
      return p;
    }
  };
  async function getChatSessionImpl(clientToken) {
      /* 9.1.9.47: Firebase読み込みが止まっても無期限に待たない（再送可能なエラーで返す）。 */
      var readyTimer = 0; try { await Promise.race([ready, new Promise(function (_, reject) { readyTimer = setTimeout(function () { reject(Object.assign(new Error('Foamia Accountの確認に時間がかかっています。通信を確認して、もう一度お試しください。'), { code: 'account_network' })); }, 8000); })]); } finally { if (readyTimer) clearTimeout(readyTimer); }
      var device = String(clientToken || '');
      if (!/^tk_[a-f0-9]{48}$/.test(device)) {
        throw Object.assign(new Error('チャット端末の識別情報を確認できません。チャットに一度アクセスしてからお試しください。'), { code: 'account_session' });
      }
      if (!currentUser) {
        if (bridgeActive() && bridgeSession.device === device) return { token: bridgeSession.proof, authorId: bridgeSession.authorId || '', bridge: true };
        return null;
      }
      if (cachedSession && cachedSession.device === device && cachedSession.user === currentUser && cachedSession.expiresAt > Date.now() + 90000) return cachedSession;
      var owner = currentUser;
      var requestChatSession = function (idToken) {
        return fetch(accountBase() + '/__account/chat-session', {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken }, (function () { try { var t = localStorage.getItem('foamia-account-device'); return /^[a-f0-9]{64}$/.test(t || '') ? { 'X-Foamia-Device': t } : {}; } catch (_) { return {}; } })()),
          body: JSON.stringify({ clientToken: device }), cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer'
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
        if (isFirebaseSessionExpired(requestError) && (owner === currentUser || !currentUser)) await redirectToAccountLogin(requestError, true);
        throw Object.assign(new Error('Foamia Accountの認証サーバーに接続できません。通信を確認して再試行してください。'), { code: 'account_network', httpStatus: 0, cause: requestError });
      }
      var data = await response.json().catch(function () { return null; });
      if (response.status === 401 && owner === currentUser) {
        var authCode = String((data && (data.code || data.error)) || 'session_expired');
        await redirectToAccountLogin(authCode);
        throw Object.assign(new Error('ログインの有効期限が切れました。ログイン画面へ移動します。'), { code: 'account_session_expired', httpStatus: 401 });
      }
      if (!response.ok || !data || !data.ok || !data.chatSession || !data.chatSession.token || !data.chatSession.authorId) {
        throw Object.assign(new Error(data && data.error || 'Foamia Accountのチャット認証を更新できませんでした。ログイン状態を確認してください。'), { code: 'account_session', httpStatus: response.status || 0 });
      }
      if (owner !== currentUser) throw Object.assign(new Error('ログイン状態が変わりました。もう一度操作してください。'), { code: 'account_session', httpStatus: 401 });
      cachedSession = { device: device, user: owner, token: String(data.chatSession.token), authorId: String(data.chatSession.authorId), expiresAt: Number(data.chatSession.expiresAt) || 0 };
      return cachedSession;
  }

  var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG || {};
  if (!(cfg.apiKey && cfg.projectId && cfg.appId)) { resolveInitial(null); return; }
  Promise.all([
    import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')
  ]).then(function (mods) {
    var appMod = mods[0], authMod = mods[1];
    var app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
    /* getAuth より前に保存済みログインがあったかを読む。あったのに復元が null なら
       SDK が無効セッションを破棄した期限切れとして1回だけ通知する。 */
    var fmLockBoot = false;
    try { fmLockBoot = Boolean(localStorage.getItem('f-pin')); } catch (_) {}
    var persistedAtBoot = (function () {
      var key = 'firebase:authUser:' + cfg.apiKey + ':' + app.name;
      try { if (localStorage.getItem(key) || sessionStorage.getItem(key)) return Promise.resolve(true); } catch (_) {}
      return new Promise(function (resolve) {
        try {
          var req = indexedDB.open('firebaseLocalStorageDb');
          req.onupgradeneeded = function () { try { req.transaction.abort(); } catch (_) {} };
          req.onerror = req.onblocked = function () { resolve(false); };
          req.onsuccess = function () {
            var db = req.result;
            try {
              var get = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').get(key);
              get.onsuccess = function () { resolve(Boolean(get.result)); db.close(); };
              get.onerror = function () { resolve(false); db.close(); };
            } catch (_) { db.close(); resolve(false); }
          };
        } catch (_) { resolve(false); }
      });
    })();
    var auth = authMod.getAuth(app);
    window.__foamiaAuthSignOut = function () { return authMod.signOut(auth); };
    authMod.onAuthStateChanged(auth, function (user) {
      var isRestore = Boolean(resolveInitial);
      currentUser = user || null;
      window.__foamiaAuthKnown = true;
      cachedSession = null;
      if (currentUser) { expiryHandled = false; window.__fmAuthExpiredPending = false; }
      if (resolveInitial) { resolveInitial(currentUser); resolveInitial = null; }
      bridgePublish();
      if (!user && isRestore && !fmLockBoot && bridgeExpiredAtBoot && !bridgeActive()) redirectToAccountLogin('bridge_expired', true);
      else if (!user && isRestore && !fmLockBoot) persistedAtBoot.then(function (had) {
        if (!had || currentUser || auth.currentUser || bridgeActive()) return;
        var waitReady = typeof auth.authStateReady === 'function' ? auth.authStateReady().catch(function () {}) : Promise.resolve();
        waitReady.then(function () {
          setTimeout(function () {
            if (!currentUser && !auth.currentUser && !bridgeActive()) redirectToAccountLogin('session_invalid_on_restore', true);
          }, 1500);
        });
      }).catch(function () {});
    }, function (error) {
      window.__foamiaAuthKnown = true;
      if (resolveInitial) { resolveInitial(null); resolveInitial = null; }
      if (auth.currentUser && isFirebaseSessionExpired(error)) redirectToAccountLogin(error);
      else bridgePublish();
    });
  }).catch(function () {
    window.__foamiaAuthKnown = true;
    if (resolveInitial) { resolveInitial(null); resolveInitial = null; }
    bridgePublish();
    if (bridgeExpiredAtBoot && !bridgeActive()) redirectToAccountLogin('bridge_expired', true);
  });
})();
