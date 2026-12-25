/* Foamia Account 引き継ぎ (9.1.9.189)
 * foamia.web.app 以外（消しゴムchat・Pages・f5・Vercel・GitHub Pages・GAS など）でも、
 * ちゃんと「ログインしたまま」になるようにする。
 * - アカウント画面（ポップアップ）へ PKCE の challenge だけを渡し、1回きり・120秒・この Origin 専用の
 *   引き継ぎコードを受け取る。verifier はこのページから外へ出さない。
 * - Firebase が使える場所: コードをカスタムトークンに交換し、この Origin の Firebase Auth に
 *   ログインする（以後は再読み込みしても、3時間たってもログインしたまま）。
 * - GAS など Firebase が使えない場所: チャット証明と更新トークンを受け取り、証明の期限前に
 *   自動で更新する。更新トークンは毎回入れ替わり、端末内では取り出し不可の AES-GCM 鍵で暗号化して保存する。
 * - OAuth（LINE・Discord・GitHub）を別ドメイン版から始めたときは、戻り先に #foamia_handoff=コード が付く。 */
(function () {
  'use strict';
  if (window.__foamiaHandoff) return;
  var WORKER = 'https://foamia-ai.stpr.workers.dev';
  var MAIN = 'https://foamia.web.app';
  var STORE = 'foamia-bridge-refresh-v1', OAUTH = 'foamia-oauth-handoff-v1', DB = 'foamia-account-vault', OS = 'keys';
  var prepared = null, preparing = null, keyPromise = null, refreshing = null, memRefresh = null;

  function b64(buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(v) { v = String(v).replace(/-/g, '+').replace(/_/g, '/'); while (v.length % 4) v += '='; var bin = atob(v), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
  function okDevice(t) { t = String(t || ''); return /^tk_[a-f0-9]{48}$/.test(t) ? t : ''; }
  function isGas() { return /(^|\.)script\.googleusercontent\.com$/i.test(location.hostname) || window.__foamiaAccountBridgeOwner === 'gas'; }
  function mode() { return isGas() || !window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG ? 'bridge' : 'firebase'; }
  function canCrypto() { return !!(window.crypto && crypto.subtle && crypto.getRandomValues); }

  function makePair() {
    var raw = new Uint8Array(32); crypto.getRandomValues(raw);
    var verifier = b64(raw);
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)).then(function (d) { return { verifier: verifier, challenge: b64(d), at: Date.now() }; });
  }
  /* ボタンを押した瞬間に同期で渡せるよう、先に作っておく */
  function prepare() {
    if (!canCrypto()) return Promise.resolve(null);
    if (prepared && Date.now() - prepared.at < 9 * 60 * 1000) return Promise.resolve(prepared);
    if (!preparing) preparing = makePair().then(function (p) { prepared = p; preparing = null; return p; }, function () { preparing = null; return null; });
    return preparing;
  }
  function challenge() {
    if (prepared && Date.now() - prepared.at < 9 * 60 * 1000) return { challenge: prepared.challenge, mode: mode() };
    prepare();
    return null;
  }

  function post(path, body) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 15000) : 0;
    return fetch(WORKER + '/__account/' + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok || !d.ok) { var e = new Error(d.error || '通信に失敗しました。'); e.code = String(d.code || ''); e.status = r.status; throw e; }
        return d;
      });
    }, function (e) { if (timer) clearTimeout(timer); throw e; });
  }

  /* ---------- 端末内の暗号化保存（鍵は取り出し不可・この Origin の IndexedDB にだけ置く） ---------- */
  function idb() {
    return new Promise(function (resolve, reject) {
      try {
        var req = indexedDB.open(DB, 1);
        req.onupgradeneeded = function () { req.result.createObjectStore(OS); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = req.onblocked = function () { reject(req.error || new Error('idb')); };
      } catch (e) { reject(e); }
    });
  }
  function isValidKey(k) {
    return !!(k && k.type === 'secret' && k.extractable === false && k.algorithm && k.algorithm.name === 'AES-GCM' && Number(k.algorithm.length) === 256 && k.usages && k.usages.indexOf('encrypt') >= 0 && k.usages.indexOf('decrypt') >= 0);
  }
  function vaultAad(version, device) {
    if (version === 2) return new TextEncoder().encode('foamia-handoff:v2\u0000' + location.origin + '\u0000' + String(device || ''));
    return new TextEncoder().encode(location.origin);
  }
  function vaultKey() {
    if (keyPromise) return keyPromise;
    keyPromise = idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var get = db.transaction(OS, 'readonly').objectStore(OS).get('bridge');
        get.onsuccess = function () {
          if (isValidKey(get.result)) { resolve(get.result); return; }
          crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']).then(function (k) {
            var put = db.transaction(OS, 'readwrite').objectStore(OS).put(k, 'bridge');
            put.onsuccess = function () { resolve(k); };
            put.onerror = function () { reject(put.error); };
          }, reject);
        };
        get.onerror = function () { reject(get.error); };
      });
    });
    keyPromise.catch(function () { keyPromise = null; });
    return keyPromise;
  }
  function seal(obj) {
    return vaultKey().then(function (k) {
      var iv = new Uint8Array(12); crypto.getRandomValues(iv);
      return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: vaultAad(2, obj.device), tagLength: 128 }, k, new TextEncoder().encode(JSON.stringify(obj)))
        .then(function (ct) { return { v: 2, iv: b64(iv), ct: b64(ct), device: obj.device, exp: obj.expiresAt }; });
    });
  }
  function unseal(box) {
    return vaultKey().then(function (k) {
      var ver = box.v === 2 ? 2 : 1;
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(box.iv), additionalData: vaultAad(ver, box.device), tagLength: 128 }, k, unb64(box.ct));
    }).then(function (pt) { return JSON.parse(new TextDecoder().decode(pt)); });
  }
  function readBox() { try { var b = JSON.parse(localStorage.getItem(STORE) || 'null'); return b && (b.v === 1 || b.v === 2) && b.iv && b.ct ? b : null; } catch (_) { return null; } }
  function saveRefresh(device, token, expiresAt) {
    var rec = { device: device, token: token, expiresAt: Number(expiresAt) || Date.now() + 30 * 864e5 };
    memRefresh = rec;
    return seal(rec).then(function (box) { try { localStorage.setItem(STORE, JSON.stringify(box)); } catch (_) {} }, function () {});
  }
  function loadRefresh(device) {
    var box = readBox();
    if (!box) return Promise.resolve(memRefresh && memRefresh.device === device ? memRefresh : null);
    if (box.device !== device || !(box.exp > Date.now())) return Promise.resolve(null);
    return unseal(box).then(function (rec) {
      if (!rec || rec.device !== device || !/^fbr_[a-f0-9]{64}$/.test(rec.token)) return null;
      if (box.v === 1) { seal(rec).then(function (v2) { try { localStorage.setItem(STORE, JSON.stringify(v2)); } catch (_) {} }, function () {}); }
      return rec;
    }, function () { return null; });
  }
  function forget() { memRefresh = null; prepared = null; try { localStorage.removeItem(STORE); localStorage.removeItem(OAUTH); } catch (_) {} try { sessionStorage.removeItem(OAUTH); } catch (_) {} }
  function hasRefresh(device) {
    device = okDevice(device);
    if (!device) return false;
    if (memRefresh && memRefresh.device === device && memRefresh.expiresAt > Date.now()) return true;
    var box = readBox();
    return !!(box && box.device === device && box.exp > Date.now());
  }

  /* ---------- 交換 ---------- */
  /* @firebase-begin (GAS版の生成時はこの区間を取り除く) */
  function firebaseSignIn(customToken) {
    return Promise.all([
      import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')
    ]).then(function (mods) {
      var appMod = mods[0], authMod = mods[1];
      var app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG);
      return authMod.signInWithCustomToken(authMod.getAuth(app), customToken);
    });
  }
  /* @firebase-end */
  function redeem(code, deviceToken, verifierOverride) {
    var pair = verifierOverride ? { verifier: verifierOverride } : prepared;
    if (!/^[a-f0-9]{64}$/.test(String(code || '')) || !pair) return Promise.reject(new Error('引き継ぎ情報がありません。'));
    if (!verifierOverride) { prepared = null; prepare(); }
    var device = okDevice(deviceToken);
    return post('handoff/redeem', { code: String(code), verifier: pair.verifier, clientToken: device || undefined }).then(function (d) {
      if (d.mode === 'bridge') {
        if (d.refreshToken && device) saveRefresh(device, d.refreshToken, d.refreshExpiresAt);
        var cs = d.chatSession || {};
        return { mode: 'bridge', proof: String(cs.token || ''), authorId: String(cs.authorId || ''), expiresAt: Number(cs.expiresAt) || 0 };
      }
      if (!d.customToken) throw new Error('認証トークンを受け取れませんでした。');
      return firebaseSignIn(d.customToken).then(function () { return { mode: 'firebase' }; });
    });
  }
  /* 証明を更新する。別タブが同時に更新したとき（409）は保存し直された新しいトークンで1回だけやり直す。 */
  function refresh(deviceToken) {
    var device = okDevice(deviceToken);
    if (!device) return Promise.resolve(null);
    if (refreshing) return refreshing;
    var attempt = function (retry) {
      return loadRefresh(device).then(function (rec) {
        if (!rec) return null;
        return post('bridge/refresh', { refreshToken: rec.token, clientToken: device }).then(function (d) {
          return saveRefresh(device, d.refreshToken, d.refreshExpiresAt).then(function () {
            var cs = d.chatSession || {};
            var out = { proof: String(cs.token || ''), authorId: String(cs.authorId || ''), expiresAt: Number(cs.expiresAt) || 0 };
            try { window.dispatchEvent(new CustomEvent('foamia:bridge-session', { detail: { device: device, proof: out.proof, authorId: out.authorId, expiresAt: out.expiresAt } })); } catch (_) {}
            return out;
          });
        }, function (e) {
          if (e && e.code === 'bridge_race' && retry) { memRefresh = null; return new Promise(function (r) { setTimeout(r, 1200); }).then(function () { return attempt(false); }); }
          if (e && e.status && e.status >= 400 && e.status < 500 && e.code !== 'bridge_race' && e.code !== 'rate_limited') forget();
          return null;
        });
      });
    };
    refreshing = attempt(true).then(function (v) { refreshing = null; return v; }, function () { refreshing = null; return null; });
    return refreshing;
  }
  function revoke() {
    var box = readBox(), device = box && box.device;
    var p = device ? loadRefresh(device).then(function (rec) { if (rec) return post('bridge/revoke', { refreshToken: rec.token }).catch(function () {}); }) : Promise.resolve();
    return p.then(forget, forget);
  }

  /* ---------- OAuth を別ドメイン版から始めたときの戻り ---------- */
  function oauthFields() {
    if (location.origin === MAIN || isGas() || !prepared) return null;
    var rec = { device: 'oauth', verifier: prepared.verifier, at: Date.now(), expiresAt: Date.now() + 10 * 60 * 1000 };
    try { localStorage.setItem(OAUTH, JSON.stringify(rec)); } catch (_) { return null; }
    /* 非同期ですぐ AES-GCM-256 (v2 AAD) 暗号化へ置き換え、平文 verifier を残さない */
    if (canCrypto() && typeof indexedDB !== 'undefined') {
      seal(rec).then(function (box) {
        try {
          var cur = JSON.parse(localStorage.getItem(OAUTH) || 'null');
          if (cur && cur.verifier === rec.verifier) localStorage.setItem(OAUTH, JSON.stringify(box));
        } catch (_) {}
      }, function () {});
    }
    var out = { returnOrigin: location.origin, returnPath: location.pathname, handoffChallenge: prepared.challenge };
    prepared = null; prepare();
    return out;
  }
  function loadOauthVerifier(raw) {
    if (!raw || typeof raw !== 'object') return Promise.resolve(null);
    if (raw.v === 2 && raw.iv && raw.ct) {
      if (!(raw.exp > Date.now())) return Promise.resolve(null);
      return unseal(raw).then(function (rec) {
        return rec && rec.verifier && Date.now() - Number(rec.at) <= 10 * 60 * 1000 ? rec.verifier : null;
      }, function () { return null; });
    }
    return Promise.resolve(raw.verifier && Date.now() - Number(raw.at) <= 10 * 60 * 1000 ? raw.verifier : null);
  }
  function consumeHash() {
    var m = /(?:^#|&)foamia_handoff=([a-f0-9]{64})(?:&|$)/.exec(location.hash || '');
    if (!m) return;
    /* コードはすぐ URL から消す（履歴・リファラーに残さない） */
    try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(OAUTH) || 'null'); localStorage.removeItem(OAUTH); } catch (_) {}
    try { sessionStorage.removeItem(OAUTH); } catch (_) {}
    loadOauthVerifier(raw).then(function (verifier) {
      if (!verifier) return;
      return redeem(m[1], '', verifier).then(function () {
        try { if (typeof window.__fmToast === 'function') window.__fmToast('ログインしました。'); } catch (_) {}
      }, function (e) {
        try { if (typeof window.__fmToast === 'function') window.__fmToast(String(e && e.message || 'ログインを引き継げませんでした。')); } catch (_) {}
      });
    });
  }

  window.__foamiaHandoff = {
    version: 1,
    mode: mode, prepare: prepare, challenge: challenge,
    redeem: redeem, refresh: refresh, hasRefresh: hasRefresh, revoke: revoke, forget: forget,
    oauthFields: oauthFields
  };
  prepare();
  if (canCrypto()) consumeHash();
})();
