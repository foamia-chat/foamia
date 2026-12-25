/* Foamia ログイン ポップアップ (2026-12-14) アカウント作成・ログイン完結型 */
(function () {
  'use strict';
  if (window.__fmLoginPopup) return; window.__fmLoginPopup = true;
  var WORKER = (function () { try { var u = new URL(window.FOAMIA_CHAT_WORKER_BASE); return u.origin === 'https://foamia-ai.stpr.workers.dev' ? u.origin : 'https://foamia-ai.stpr.workers.dev'; } catch (_) { return 'https://foamia-ai.stpr.workers.dev'; } })();
  var mode = 'login';
  function nonce() {
    var a = new Uint8Array(32); crypto.getRandomValues(a);
    var hex = Array.from(a, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    try { sessionStorage.setItem('foamia-oauth-browser-proof', hex); sessionStorage.setItem('foamia-discord-browser-proof', hex); } catch (_) {}
    return hex;
  }
  function startOAuth(provider) {
    var form = document.createElement('form');
    form.method = 'POST'; form.target = '_blank'; form.action = WORKER + '/__account/' + provider + '/start';
    var fields = [['mode', 'login'], ['browserNonce', nonce()]];
    /* 9.1.9.189: 別ドメイン版から始めたときは、ログイン後にこの画面へ引き継ぎコード付きで戻す */
    var hand = window.__foamiaHandoff && typeof window.__foamiaHandoff.oauthFields === 'function' ? window.__foamiaHandoff.oauthFields() : null;
    if (hand) fields.push(['returnOrigin', hand.returnOrigin], ['returnPath', hand.returnPath], ['handoffChallenge', hand.handoffChallenge]);
    fields.forEach(function (kv) {
      var i = document.createElement('input'); i.type = 'hidden'; i.name = kv[0]; i.value = kv[1]; form.appendChild(i);
    });
    document.body.appendChild(form); form.submit(); setTimeout(function () { if (form.parentNode) form.parentNode.removeChild(form); }, 1000);
  }
  /* 各プロバイダ公式ブランドカラー・ロゴ形状 */
  var icons = {
    line: '<img src="/assets/logo-line.svg" width="28" height="28" alt="LINE">',
    discord: '<img src="/assets/logo-discord.svg" width="28" height="28" alt="Discord">',
    github: '<img src="/assets/logo-github.svg" width="28" height="28" alt="GitHub">',
    for314: '<img src="/assets/logo-for314.png" width="28" height="28" alt="For314Chat" style="border-radius:7px">'
  };
  function api(path, body) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 12000) : 0;
    return fetch(WORKER + '/__account/' + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body), cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
      signal: ctrl ? ctrl.signal : undefined
    }).finally(function () { if (timer) clearTimeout(timer); }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok || !d.ok) throw new Error(d.error || d.message || '通信に失敗しました。もう一度お試しください。');
        return d;
      });
    });
  }
  function applyToken(customToken) {
    return Promise.all([
      import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')
    ]).then(function (mods) {
      var appMod = mods[0], authMod = mods[1];
      var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG;
      var app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(cfg);
      return authMod.signInWithCustomToken(authMod.getAuth(app), customToken);
    });
  }
  var escHandler = null;
  function close() { if (escHandler) { document.removeEventListener('keydown', escHandler); escHandler = null; } var e = document.getElementById('fmLoginPopup'); if (e) e.remove(); }
  function open(notice) {
    close(); mode = 'login';
    var ov = document.createElement('div'); ov.id = 'fmLoginPopup';
    ov.style.cssText = 'position:fixed;inset:0;z-index:100003;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto';
    ov.innerHTML =
      '<div style="background:var(--surface,#fff);color:var(--text,#111);border-radius:24px;max-width:380px;width:100%;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center;font-family:inherit;margin:auto">' +
      '<h2 id="fmLpTitle" style="margin:0 0 10px;font-size:28px">ログイン</h2>' +
      (notice ? '<p id="fmLpNotice" role="status" style="margin:0 0 16px;font-size:13px;line-height:1.6;background:rgba(18,181,165,.12);border-radius:10px;padding:10px 12px;text-align:left"></p>' : '') +
      '<p style="margin:0 0 22px;font-size:14px"><span id="fmLpSwitchText">登録していませんか？</span> <button type="button" id="fmLpSwitch" style="color:#0f9d91;font-weight:700;background:none;border:0;cursor:pointer;font-size:14px;padding:0">新規登録</button></p>' +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:22px">' +
      ['line', 'discord', 'github', 'for314'].map(function (p) {
        return '<button type="button" data-provider="' + p + '" aria-label="' + p + 'でログイン" style="width:56px;height:56px;border-radius:16px;border:1px solid var(--border,#ddd);background:var(--surface,#fff);color:var(--text,#111);cursor:pointer;display:flex;align-items:center;justify-content:center">' + icons[p] + '</button>';
      }).join('') + '</div>' +
      '<div style="display:flex;align-items:center;gap:12px;color:var(--muted,#888);font-size:13px;margin-bottom:18px"><span style="flex:1;border-top:1px solid var(--border,#ddd)"></span>OR<span style="flex:1;border-top:1px solid var(--border,#ddd)"></span></div>' +
      '<div id="fmLpError" role="alert" style="display:none;background:#fdecea;color:#b3261e;border-radius:10px;padding:10px;font-size:13px;margin-bottom:12px;text-align:left"></div>' +
      '<label style="display:block;text-align:left;font-size:13px;margin-bottom:10px">ID<input id="fmLpId" autocomplete="username" style="width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid var(--border,#ccc);border-radius:12px;font-size:16px;background:var(--surface,#fff);color:var(--text,#111);margin-top:5px"></label>' +
      '<label id="fmLpPwWrap" style="display:none;text-align:left;font-size:13px">パスワード<input id="fmLpPw" type="password" autocomplete="current-password" style="width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid var(--border,#ccc);border-radius:12px;font-size:16px;background:var(--surface,#fff);color:var(--text,#111);margin-top:5px"></label>' +
      '<label id="fmLpTermsWrap" style="display:none;text-align:left;font-size:13px;margin-top:12px;gap:8px;align-items:flex-start"><input type="checkbox" id="fmLpTerms" style="margin-top:2px"><span><a href="/terms" target="_blank" rel="noopener noreferrer">利用規約</a>・<a href="/privacy" target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>に同意します</span></label>' +
      '<button type="button" id="fmLpSubmit" style="width:100%;padding:15px;margin-top:16px;border:0;border-radius:14px;background:#12b5a5;color:#fff;font-size:17px;font-weight:700;cursor:pointer">次へ</button>' +
      '<button type="button" id="fmLpPasskey" style="width:100%;padding:14px;margin-top:12px;border:1.5px solid #12b5a5;border-radius:14px;background:transparent;color:var(--text,#111);font-size:16px;cursor:pointer">パスキーで続行</button>' +
      '<div id="fmLpRecovery" style="display:none;text-align:left;margin-top:16px;font-size:13px"></div>' +
      '<button type="button" id="fmLpGuest" style="width:100%;padding:12px;margin-top:14px;border:0;border-radius:14px;background:none;color:var(--muted,#888);font-size:14px;cursor:pointer">閉じてゲストとして続ける</button>' +
      '</div>';
    if (notice) ov.querySelector('#fmLpNotice').textContent = String(notice);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#fmLpGuest').addEventListener('click', close);
    ov.querySelectorAll('[data-provider]').forEach(function (b) {
      b.addEventListener('click', function () { startOAuth(b.getAttribute('data-provider')); });
    });
    var err = ov.querySelector('#fmLpError');
    function showErr(m) { err.textContent = m; err.style.display = 'block'; }
    ov.querySelector('#fmLpSwitch').addEventListener('click', function () {
      mode = mode === 'login' ? 'register' : 'login';
      ov.querySelector('#fmLpTitle').textContent = mode === 'login' ? 'ログイン' : '新規登録';
      ov.querySelector('#fmLpSwitchText').textContent = mode === 'login' ? '登録していませんか？' : 'すでに登録していますか？';
      this.textContent = mode === 'login' ? '新規登録' : 'ログイン';
      step = 1; ov.querySelector('#fmLpPwWrap').style.display = mode === 'register' ? 'block' : 'none'; ov.querySelector('#fmLpSubmit').textContent = mode === 'login' ? '次へ' : 'アカウントを作成';
      ov.querySelector('#fmLpTermsWrap').style.display = mode === 'register' ? 'flex' : 'none';
      ov.querySelector('#fmLpPw').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
      err.style.display = 'none';
    });
    ov.querySelector('#fmLpPasskey').addEventListener('click', function () { var id = ov.querySelector('#fmLpId').value.trim(); if (!id) { showErr('先にIDを入力してください。'); return; } tryPasskey(id, true).then(function (done) { if (!done) showErr('この端末で使えるパスキーがありません。'); }, function (err) { showErr(String((err && err.message) || 'パスキーを利用できませんでした。')); }); });
    var step = 1;
    function b64ToBuf(v){v=String(v).replace(/-/g,'+').replace(/_/g,'/');while(v.length%4)v+='=';var bin=atob(v),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a.buffer;}
    function bufToB64(buf){var a=new Uint8Array(buf),s='';a.forEach(function(b){s+=String.fromCharCode(b)});return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
    /* 9.1.9.121: 明示ボタンでは、キャンセル・通信エラーを「パスキーがありません」と誤表示しない */
    function tryPasskey(id, explicit) {
      if (!window.PublicKeyCredential || !navigator.credentials) return Promise.resolve(false);
      return api('passkey/login/options', { accountId: id, origin: location.origin }).then(function (opts) {
        if (!opts.publicKey.allowCredentials || !opts.publicKey.allowCredentials.length) return false;
        var pk = { challenge: b64ToBuf(opts.publicKey.challenge), rpId: opts.publicKey.rpId, timeout: 60000, userVerification: 'required',
          allowCredentials: opts.publicKey.allowCredentials.map(function (c) { return { type: 'public-key', id: b64ToBuf(c.id), transports: c.transports }; }) };
        var getCred = function () {
          return navigator.credentials.get({ publicKey: pk }).catch(function (e) {
            /* 9.1.9.189: 関連オリジン（/.well-known/webauthn）に未対応のブラウザでは、このサイト自身の RP ID で再試行する */
            if (e && e.name === 'SecurityError' && opts.rpIdFallback && opts.rpIdFallback !== pk.rpId) { pk.rpId = opts.rpIdFallback; return navigator.credentials.get({ publicKey: pk }); }
            throw e;
          });
        };
        return getCred().then(function (assertion) {
          return api('passkey/login/verify', { challengeId: opts.challengeId, credentialId: assertion.id,
            clientDataJSON: bufToB64(assertion.response.clientDataJSON), authenticatorData: bufToB64(assertion.response.authenticatorData),
            signature: bufToB64(assertion.response.signature), origin: location.origin }).then(function (data) {
            return applyToken(data.customToken).then(function () { location.reload(); return true; });
          });
        });
      }).catch(function (e) {
        if (explicit && e) {
          if (e.name === 'NotAllowedError' || e.name === 'AbortError') throw new Error('パスキーの確認がキャンセルされました。');
          if (e.message) throw e;
        }
        return false;
      });
    }
    ov.querySelector('#fmLpSubmit').addEventListener('click', function () {
      var btn = this, id = ov.querySelector('#fmLpId').value.trim(), pw = ov.querySelector('#fmLpPw').value;
      if (!id) { showErr('IDを入力してください。'); return; }
      if (step === 1 && mode === 'login') {
        btn.disabled = true;
        tryPasskey(id).then(function (done) {
          if (done) return;
          btn.disabled = false; step = 2;
          ov.querySelector('#fmLpPwWrap').style.display = 'block';
          btn.textContent = 'ログイン';
          ov.querySelector('#fmLpPw').focus();
        });
        return;
      }
      if (!pw) { showErr('パスワードを入力してください。'); return; }
      btn.disabled = true; err.style.display = 'none';
      var req;
      if (mode === 'register') {
        if (!ov.querySelector('#fmLpTerms').checked) { btn.disabled = false; showErr('利用規約・プライバシーポリシーへの同意が必要です。'); return; }
        if (pw.length < 12) { btn.disabled = false; showErr('新規登録のパスワードは12文字以上にしてください（より安全にするため英大文字・小文字・数字・記号の組み合わせを推奨）。'); return; }
        var __pid = new Uint32Array(1); crypto.getRandomValues(__pid);
        var publicId = String(100000000000 + (__pid[0] % 900000000000));
        req = api('register', { accountId: id, publicId: publicId, password: pw, termsAccepted: true });
      } else {
        req = api('login', { accountId: id, password: pw });
      }
      req.then(function (data) {
        /* 9.1.9.189: 二段階認証を有効にしたアカウントは、ここで確認コードを入力する（以前は「トークンを受け取れません」で止まっていた） */
        if (data && data.mfaRequired && data.mfaToken) return askMfa(data.mfaToken);
        return data;
      }).then(function (data) {
        if (!data.customToken) throw new Error('認証トークンを受け取れませんでした。');
        return applyToken(data.customToken).then(function () { return data; });
      }).then(function (data) {
        if (data.recoveryPhrase) {
          var box = ov.querySelector('#fmLpRecovery');
          box.style.display = 'block';
          box.replaceChildren();
          var __t = document.createElement('div'); var __b = document.createElement('b'); __b.textContent = '復元フレーズ（今だけ表示）'; __t.appendChild(__b);
          var __c = document.createElement('code'); __c.style.cssText = 'word-break:break-all;display:block;margin:6px 0'; __c.textContent = String(data.recoveryPhrase);
          var __n = document.createElement('div'); __n.textContent = '必ず保存してください。保存したら画面を閉じて再読み込みします。';
          var __d = document.createElement('button'); __d.type = 'button'; __d.id = 'fmLpDone'; __d.style.cssText = 'width:100%;padding:12px;margin-top:10px;border:0;border-radius:12px;background:#12b5a5;color:#fff;font-weight:700;cursor:pointer'; __d.textContent = '保存しました';
          box.appendChild(__t); box.appendChild(__c); box.appendChild(__n); box.appendChild(__d);
          __d.addEventListener('click', function () { location.reload(); });
        } else {
          location.reload();
        }
      }).catch(function (e) { btn.disabled = false; showErr(e.message || '失敗しました。'); });
    });
    function askMfa(mfaToken) {
      return new Promise(function (resolve, reject) {
        var pwWrap = ov.querySelector('#fmLpPwWrap'), submit = ov.querySelector('#fmLpSubmit');
        var box = document.createElement('div');
        box.style.cssText = 'text-align:left;font-size:13px';
        var label = document.createElement('label'); label.textContent = '確認コード（認証アプリの6桁、またはバックアップコード）';
        var input = document.createElement('input');
        input.id = 'fmLpMfa'; input.type = 'text'; input.inputMode = 'numeric'; input.autocomplete = 'one-time-code'; input.maxLength = 32;
        input.style.cssText = 'width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid var(--border,#ccc);border-radius:12px;font-size:20px;letter-spacing:.2em;text-align:center;background:var(--surface,#fff);color:var(--text,#111);margin-top:5px';
        var go = document.createElement('button');
        go.type = 'button'; go.textContent = '確認してログイン';
        go.style.cssText = 'width:100%;padding:13px;margin-top:12px;border:0;border-radius:12px;background:#12b5a5;color:#fff;font-weight:700;font-size:16px;cursor:pointer';
        label.appendChild(input); box.appendChild(label); box.appendChild(go);
        pwWrap.style.display = 'none'; submit.style.display = 'none';
        pwWrap.parentNode.insertBefore(box, pwWrap.nextSibling);
        err.style.display = 'none';
        input.focus();
        function send() {
          var code = input.value.replace(/\s+/g, '');
          if (!code) { showErr('確認コードを入力してください。'); return; }
          go.disabled = true; err.style.display = 'none';
          api('login/mfa', { mfaToken: mfaToken, code: code }).then(function (d) { box.remove(); submit.style.display = ''; resolve(d); }, function (e) {
            go.disabled = false;
            if (/期限|もう一度ログイン/.test(String(e && e.message || ''))) { box.remove(); submit.style.display = ''; pwWrap.style.display = 'block'; reject(e); return; }
            showErr(e.message || '確認コードが正しくありません。'); input.select();
          });
        }
        go.addEventListener('click', send);
        input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); send(); } });
        input.addEventListener('input', function () { if (/^\d{6}$/.test(input.value.trim())) send(); });
      });
    }
    escHandler = function (ev) { if (ev.key === 'Escape') close(); };
    document.addEventListener('keydown', escHandler);
    ['#fmLpId', '#fmLpPw'].forEach(function (sel) { ov.querySelector(sel).addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); ov.querySelector('#fmLpSubmit').click(); } }); });
    document.body.appendChild(ov);
    ov.querySelector('#fmLpId').focus();
  }
  window.__fmOpenLoginPopup = open;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.accounts-trigger,a[href="/accounts/"],a[href="/accounts"],a[href="https://foamia.web.app/accounts/"],[data-foamia-login]');
    if (a && !a.closest('#fmLoginPopup')) {
      /* 9.1.9.147: GAS版は専用ブリッジが処理する（二重に開かない） */
      if (window.__foamiaAccountBridgeOwner === 'gas') return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      /* 9.1.9.194: web.app以外ではアカウントへの直接遷移を禁止する。
         先に opener 付きのアカウント接続ブリッジを試し、端末トークン未生成・
         ポップアップ拒否などで開けない場合は、このページ内のログインUIへ戻す。
         ここから /accounts/ へ遷移すると Hosting のリダイレクトで web.app に移り、
         認証結果が元のチャット Origin に戻らないため。 */
      /* 9.1.9.198: ミラー・埋め込みでも別ウィンドウのアカウント画面へ送らず、
         この画面の共通ログインポップアップで完結させる。ログイン済みの場合だけ
         アカウント設定を開く。 */
      if (location.origin !== 'https://foamia.web.app') {
        var mirrorSess = window.__foamiaAccountSession;
        if (mirrorSess && typeof mirrorSess.isAuthenticated === 'function' && mirrorSess.isAuthenticated() && !a.hasAttribute('data-foamia-login')) {
          location.href = 'https://foamia.web.app/accounts/';
          return;
        }
        open();
        return;
      }
      /* 9.1.9.145: 既に確定しているログイン状態を先に見る。復元が遅いだけで
         ログイン済みユーザーにログインポップアップを出さない。 */
      var sess = window.__foamiaAccountSession;
      if (sess && typeof sess.isAuthenticated === 'function' && sess.isAuthenticated()) { location.href = '/accounts/'; return; }
      Promise.resolve(window.__foamiaAccountSessionReady).then(function () {
        if (sess && typeof sess.isAuthenticated === 'function' && sess.isAuthenticated()) { location.href = '/accounts/'; return; }
        if (sess && typeof sess.isAuthKnown === 'function' && sess.isAuthKnown()) { open(); return; }
      Promise.all([import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'), import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')]).then(function (mods) {
        var app = mods[0].getApps().length ? mods[0].getApps()[0] : mods[0].initializeApp(window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG);
        var auth = mods[1].getAuth(app);
        var done = false;
        var authTimer = 0;
        var unsub = mods[1].onAuthStateChanged(auth, function (user) {
          if (done) return; done = true; if (authTimer) clearTimeout(authTimer); unsub();
          if (user) location.href = '/accounts/'; else open();
        });
        authTimer = setTimeout(function () { if (!done) { done = true; unsub(); open(); } }, 8000);
      }).catch(function () { open(); });
      });
    }
  }, true);
})();
