/* Foamia Chat 9.1.9.204 — Worker直結がフィルタリング等で失敗したときだけGAS経由で中継する。
 * 通常時は一切介入しない(直接fetchの結果をそのまま返す)。
 * - GAS版(script.google.com配信): google.script.run.foamiaWorkerRelay(Batch) でCode.gs→UrlFetchApp→Worker。
 * - Firebase版: config.js の FOAMIA_GAS_RELAY_URL(GASウェブアプリexec URL)が設定されている場合のみ中継する。
 *   GASウェブアプリはCORSヘッダーを返せないため、fetch(POST)では応答を読めず全件失敗する。
 *   そのためJSONP(doGet+callback)で送り、URLに収まらない大きな本文だけiframeフォーム送信+
 *   postMessageで受け取る。未設定なら従来どおり失敗をそのまま返す。
 * WebSocket・バイナリ(音声プロキシ等)は中継対象外。HTTP応答が返った場合(4xx/5xx含む)は中継しない。
 * 9.1.9.98 安定化: ポーリング系は300ms束ねて1回のGAS実行で送る(実行回数・同時実行の節約)、
 * 同一GETの同時実行は1本化、maintenance/badges/ngwordsは短時間キャッシュ、
 * 中継失敗はrejectせず502応答として返す(接続エラー・非常制限の誤カウント防止)、
 * 直結再試行は5分間隔、AbortSignalと中継タイムアウトに対応。
 * 9.1.9.100: Firebase版中継をCORSで読めないfetch(POST)からJSONP/iframeフォームへ変更
 * (従来は中継応答を一切読めず接続エラーだらけになっていた)。直結不可の状態を
 * localStorageに保持して再読み込み直後から中継し、直結復旧は裏側のプローブで確認する
 * (5分ごとの直結失敗で接続エラー表示に戻らない)。束ね送りが無い旧GASでは単独送信へ
 * 自動で落とし、ポーリング系は呼び出し側タイムアウト(12秒)で打ち切らず中継応答を
 * 待って返し、中継の一時失敗は1回だけ再試行する。
 * 9.1.9.101: gas_relay_failed対策。中継の同時実行を4件までに絞る
 * (google.script.runの同時呼び出し上限・GAS同時実行クォータで失敗ハンドラに
 * 落ちるのを防ぐ。操作系を優先)。形式が不正なトークン(captcha等の別トークンを
 * 拾った場合)はGAS側の作者ID導出で例外になり全件失敗するため送らない。
 * 束ね送りが理由不明で2回連続失敗したら単独送信へ落とし、単独のGET・送信も
 * 一時失敗なら1回だけ再試行する。失敗理由はdetailとコンソールに残す。
 * 9.1.9.114: Firebase版はfoamia-backend.jsがgoogle.script.run互換シム
 * (__foamiaStaticShim)を公開するため、存在だけではGAS版と判定しない。
 * シムを本物のGASと誤認すると中継RPCが「未対応」で全件gas_relay_failedに
 * なり、直結不可の保持で全通信が壊れた中継へ流れ続ける。シムは除外し、
 * Firebase版はFOAMIA_GAS_RELAY_URL(JSONP)がある場合だけ中継する。
 * 万一「未対応」エラーが返ったらRPC中継をその場で無効化して繰り返さない。
 * 9.1.9.138: 直結が使える環境で中継に落ちないよう切替条件を絞る。
 * - AbortError(呼び出し側の中断・タイムアウト)では経過時間に関係なく中継しない。
 * - 通信エラー1回で即中継にせず、裏側の短い確認(maintenance)が届かない場合だけ直結不可にする。
 *   直近15秒以内に直結の応答があった場合・オフライン・非表示中の失敗は直結不可にしない。
 * - 復旧プローブにタイムアウトを付け、無応答で確認中のまま固まらないようにする。
 * - 中継タイムアウト後も実際の輸送が終わるまで同時実行枠を返さない(上限超えでGAS側が詰まるため)。
 * - 中継タイムアウト(504)は束ね直さない(GAS実行が残っている所へ重ねて送らない)。
 * - 束ね送りを恒久的に無効化するのは旧GASのunsupported_operationだけにする。
 */
(function (g) {
  'use strict';
  if (g.__foamiaGasRelayInstalled) return;
  g.__foamiaGasRelayInstalled = true;
  var nativeFetch = g.fetch.bind(g);
  var DIRECT_DOWN_MS = 300000;
  var BATCH_WINDOW_MS = 150;
  var BATCH_MAX = 8;
  var RELAY_TIMEOUT_MS = 25000;
  var RELAY_TIMEOUT_LONG_MS = 90000;
  var DIRECT_DOWN_KEY = 'foamia-gas-relay-direct-down-until';
  var directDownUntil = 0;
  try {
    var storedDown = Number(g.localStorage && g.localStorage.getItem(DIRECT_DOWN_KEY)) || 0;
    /* 直近に直結不可だった場合だけ保持する(古い記録・遠未来の記録で中継に張り付かない) */
    if (storedDown > Date.now() - 600000 && storedDown <= Date.now() + DIRECT_DOWN_MS) directDownUntil = storedDown;
  } catch (e) {}
  var directProbing = false;
  var DIRECT_CONFIRM_MS = 4000;
  var DIRECT_PROBE_MS = 8000;
  var SLOT_HOLD_MAX_MS = 60000;
  var lastDirectOkAt = 0;
  var confirmPromise = null;
  var batchUnsupported = false;
  var rpcUnsupported = false;
  var batchFailStreak = 0;
  var batchFailAt = 0;
  /* 中継輸送の同時実行上限。google.script.runは同時呼び出しに上限があり、
   * GAS側も同時実行クォータがあるため、起動直後の集中で失敗させない。 */
  var RELAY_MAX_CONCURRENT = 4;
  var relayInFlight = 0;
  var relayWaiters = [];
  var jsonpSeq = 0;
  var RELAY_PATH = /^\/(?:__chat|__ctl|__sai|__account|__community|__public|__point|__forms)\//;
  var RELAY_DENY = /^\/(?:__chat\/ws|__public\/audio)(?:[/?]|$)/;
  /* 束ね送りの対象(ポーリング系)。送信・編集などの操作系は即時に単独で送る */
  var BATCHABLE = /^\/(?:__chat\/(?:sync|signal|signal-ack|maintenance|friends\/|public-id)|__ctl\/(?:badges|ngwords|auth\/status)|__sai\/status)(?:[/?]|$)/;
  /* 中継時のみ短時間キャッシュしてよい読み取り系 */
  var CACHE_TTL = [
    [/^\/__chat\/maintenance(?:[/?]|$)/, 30000],
    [/^\/__ctl\/badges(?:[/?]|$)/, 20000],
    [/^\/__ctl\/ngwords(?:[/?]|$)/, 60000]
  ];
  var inflightGet = Object.create(null);
  var responseCache = Object.create(null);
  var batchQueue = [];
  var batchTimer = null;

  function workerOrigin() {
    var base = String(g.FOAMIA_CHAT_WORKER_BASE || 'https://foamia-ai.stpr.workers.dev');
    try { return new URL(base).origin; } catch (e) { return 'https://foamia-ai.stpr.workers.dev'; }
  }
  function relayAvailable() {
    /* Firebase版の互換シム(__foamiaStaticShim)は中継RPCを持たないため除外する */
    if (!rpcUnsupported && g.google && g.google.script && g.google.script.run && !g.google.script.__foamiaStaticShim) return 'gas-rpc';
    if (typeof g.FOAMIA_GAS_RELAY_URL === 'string' && /^https:\/\/script\.google\.com\//.test(g.FOAMIA_GAS_RELAY_URL)) return 'gas-post';
    return '';
  }
  function persistDirectDown() {
    try { if (g.localStorage && g.localStorage.setItem) g.localStorage.setItem(DIRECT_DOWN_KEY, String(directDownUntil)); } catch (e) {}
  }
  function markDirectDown() {
    directDownUntil = Date.now() + DIRECT_DOWN_MS;
    persistDirectDown();
  }
  /* 直結復旧の確認は利用者の通信を止めずに裏側で行う。
   * 期限切れのたびに実通信で直結を試すと、その1件が失敗して接続エラー表示に戻るため。 */
  function probeDirect() {
    if (directDownUntil > Date.now() + DIRECT_DOWN_MS + 60000) { directDownUntil = 0; persistDirectDown(); }
    if (directProbing || Date.now() < directDownUntil) return;
    directProbing = true;
    var done = function (ok) {
      directProbing = false;
      if (ok) { directDownUntil = 0; persistDirectDown(); }
      else markDirectDown();
    };
    probeReachable(DIRECT_PROBE_MS).then(done);
  }
  /* Workerへ短い確認リクエストを送り、HTTP応答(状態コード不問)が返れば到達可能とみなす。
   * 自分で付けたタイムアウトで打ち切った場合は到達不可として扱う。 */
  function probeReachable(ms) {
    return new Promise(function (resolve) {
      var settled = false;
      var ctrl = typeof g.AbortController === 'function' ? new g.AbortController() : null;
      var timer = null;
      var fin = function (ok) {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        if (ok) lastDirectOkAt = Date.now();
        resolve(ok);
      };
      timer = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} fin(false); }, ms);
      try {
        var o = { method: 'GET', cache: 'no-store' };
        if (ctrl) o.signal = ctrl.signal;
        nativeFetch(workerOrigin() + '/__chat/maintenance', o)
          .then(function () { fin(true); }, function () { fin(false); });
      } catch (e) { fin(false); }
    });
  }
  /* 直結の通信エラー(AbortError以外)を受けたとき、本当に直結不可かを確かめる。
   * 同時に失敗した複数リクエストは1回の確認を共有する。 */
  function confirmDirectDown() {
    if (Date.now() - lastDirectOkAt < 15000) return Promise.resolve(false);
    if (!confirmPromise) {
      confirmPromise = probeReachable(DIRECT_CONFIRM_MS).then(function (ok) { confirmPromise = null; return !ok; });
    }
    return confirmPromise;
  }
  function transientEnv() {
    try { if (g.navigator && g.navigator.onLine === false) return true; } catch (e) {}
    try { if (g.document && g.document.hidden === true) return true; } catch (e) {}
    return false;
  }
  function bodyTextOf(opts) {
    if (!opts || opts.body == null) return '';
    return typeof opts.body === 'string' ? opts.body : null; /* FormData/Blob等は中継しない */
  }
  /* GAS側の作者ID導出は16〜128文字の[A-Za-z0-9_-]以外で例外になる。
   * 本文のtoken欄にcaptcha・ガード等の別トークンが入っていると、それを拾って
   * 中継が全件gas_relay_failedになるため、形式が合うものだけを送る。 */
  function validRelayToken(t) {
    t = String(t || '');
    return /^[A-Za-z0-9_-]{16,128}$/.test(t) ? t : '';
  }
  function storedToken() {
    try { return validRelayToken(g.localStorage && g.localStorage.getItem('foamia-secret-token')); } catch (e) { return ''; }
  }
  function clientTokenOf(body, url) {
    try {
      var o = JSON.parse(body || '{}');
      var cands = [o.clientToken, o.token, o.presence && o.presence.token];
      for (var i = 0; i < cands.length; i++) { var t = validRelayToken(cands[i]); if (t) return t; }
    } catch (e) {}
    try {
      var q = url && url.searchParams;
      var qt = validRelayToken(q && (q.get('clientToken') || q.get('token')));
      if (qt) return qt;
    } catch (e) {}
    return storedToken();
  }
  function headersOf(opts, input) {
    var out = {};
    /* Originはブラウザが自動付与しJSから読めないため、中継ではページの
     * オリジンを明示して渡す。これが無いとWorkerのアカウントAPIが
     * 「登録元サイトを確認できません。」で全て弾く(9.1.9.117)。GAS側で
     * 許可リスト照合してから転送する。 */
    try { if (g.location && g.location.origin) out.origin = String(g.location.origin); } catch (e) {}
    var src = (opts && opts.headers) || (input && input.headers) || null;
    if (!src) return out;
    var pick = ['authorization', 'x-foamia-client-version', 'content-type', 'x-foamia-device']; /* 9.1.9.145: 端末バインド判定を中継でも落とさない */
    try {
      if (typeof src.get === 'function') {
        pick.forEach(function (k) { var v = src.get(k); if (v) out[k] = String(v); });
      } else if (Array.isArray(src)) {
        src.forEach(function (p) { if (p && pick.indexOf(String(p[0]).toLowerCase()) >= 0) out[String(p[0]).toLowerCase()] = String(p[1]); });
      } else {
        Object.keys(src).forEach(function (k) { if (pick.indexOf(k.toLowerCase()) >= 0) out[k.toLowerCase()] = String(src[k]); });
      }
    } catch (e) {}
    return out;
  }
  function toResponse(r) {
    var st = Math.min(599, Math.max(200, Number(r && r.status) || 502));
    var nullBody = (st === 204 || st === 205 || st === 304);
    return new g.Response(nullBody ? null : String(r && r.body != null ? r.body : ''), {
      status: st,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Foamia-Via': 'gas-relay' }
    });
  }
  function relayErrorResponse(status, code, detail) {
    var body = { ok: false, error: code };
    if (detail) body.detail = String(detail).slice(0, 200);
    return toResponse({ status: status, body: JSON.stringify(body) });
  }
  function acquireRelaySlot(priority) {
    return new Promise(function (resolve) {
      if (relayInFlight < RELAY_MAX_CONCURRENT) { relayInFlight++; resolve(); }
      else relayWaiters.push({ resolve: resolve, priority: priority ? 1 : 0 });
    });
  }
  function releaseRelaySlot() {
    var idx = -1;
    for (var i = 0; i < relayWaiters.length; i++) if (relayWaiters[i].priority) { idx = i; break; }
    if (idx < 0 && relayWaiters.length) idx = 0;
    if (idx >= 0) relayWaiters.splice(idx, 1)[0].resolve(); /* 枠はそのまま引き継ぐ */
    else relayInFlight = Math.max(0, relayInFlight - 1);
  }
  function timeoutOf(path) {
    return /^\/__sai\/(?:chat|sarashina|music-pref|music-action)/.test(path) || /^\/__chat\/sarashina/.test(path) ? RELAY_TIMEOUT_LONG_MS : RELAY_TIMEOUT_MS;
  }
  /* Firebase版→GASウェブアプリの中継輸送。fetch(POST)はCORSで応答を読めないため使わない。 */
  function relayViaJsonp(payloadObj, waitMs) {
    return new Promise(function (resolve, reject) {
      var doc = g.document;
      if (!doc || !doc.createElement) { reject(new Error('gas_relay_no_document')); return; }
      var cb = '__foamiaRelayCb' + (++jsonpSeq) + '_' + Math.floor(Math.random() * 1e9);
      var url = g.FOAMIA_GAS_RELAY_URL + (g.FOAMIA_GAS_RELAY_URL.indexOf('?') >= 0 ? '&' : '?')
        + 'operation=' + encodeURIComponent(payloadObj.operation)
        + '&callback=' + cb
        + '&payload=' + encodeURIComponent(JSON.stringify(payloadObj));
      if (url.length > 7500) { relayViaIframeForm(payloadObj).then(resolve, reject); return; }
      var script = doc.createElement('script');
      /* 応答がJSでない(旧GASのHTML等)とcallbackもonerrorも来ず固まるため打ち切る */
      var timer = setTimeout(function () { cleanup(true); reject(new Error('gas_relay_jsonp_timeout')); },
        waitMs || RELAY_TIMEOUT_LONG_MS);
      /* 9.1.9.139: 打ち切り後に遅れて届いた応答スクリプトが消したcallbackを呼び、
       * ReferenceErrorになっていた。打ち切り時は応答を読み捨てる関数に差し替えておき、
       * 遅れて呼ばれた時点で後片付けする。 */
      var cleanup = function (late) {
        clearTimeout(timer);
        if (late) {
          g[cb] = function () { try { delete g[cb]; } catch (e) { g[cb] = undefined; } };
        } else {
          try { delete g[cb]; } catch (e) { g[cb] = undefined; }
        }
        if (script.parentNode) script.parentNode.removeChild(script);
      };
      g[cb] = function (result) { cleanup(); resolve(result); };
      script.async = true;
      script.onerror = function () { cleanup(); reject(new Error('gas_relay_jsonp_failed')); };
      script.src = url;
      (doc.head || doc.documentElement || doc.body).appendChild(script);
    });
  }
  /* URLに収まらない大きな本文(画像付き投稿等)用。フォーム送信の応答ページがpostMessageで返す。 */
  function relayViaIframeForm(payloadObj) {
    return new Promise(function (resolve, reject) {
      var doc = g.document;
      if (!doc || !doc.createElement || !doc.body || typeof g.addEventListener !== 'function') {
        reject(new Error('gas_relay_no_document')); return;
      }
      var nonce = 'fmrelay_' + (++jsonpSeq) + '_' + Math.floor(Math.random() * 1e12);
      var iframe = doc.createElement('iframe');
      iframe.name = nonce;
      iframe.style.display = 'none';
      var form = doc.createElement('form');
      form.method = 'POST';
      form.action = g.FOAMIA_GAS_RELAY_URL;
      form.target = nonce;
      form.style.display = 'none';
      var payloadWithOrigin = Object.assign({}, payloadObj);
      try { if (g.location && g.location.origin) payloadWithOrigin.parentOrigin = String(g.location.origin); } catch (e) {}
      [['transport', 'iframe'], ['nonce', nonce], ['payload', JSON.stringify(payloadWithOrigin)]].forEach(function (pair) {
        var input = doc.createElement('input');
        input.type = 'hidden'; input.name = pair[0]; input.value = pair[1];
        form.appendChild(input);
      });
      var timer = setTimeout(function () { cleanup(); reject(new Error('gas_relay_iframe_timeout')); }, RELAY_TIMEOUT_LONG_MS);
      var onMessage = function (ev) {
        if (!ev || !ev.data || ev.data.__foamiaRelayNonce !== nonce) return;
        if (!iframe.contentWindow || ev.source !== iframe.contentWindow) return;
        /* HtmlServiceの応答は *-script.googleusercontent.com（サブドメイン付き）から届く。9.1.9.121 */
        if (!/^https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+-)?script\.googleusercontent\.com)$/i.test(String(ev.origin || ''))) return;
        cleanup();
        resolve(ev.data.result);
      };
      var cleanup = function () {
        clearTimeout(timer);
        if (typeof g.removeEventListener === 'function') g.removeEventListener('message', onMessage);
        if (form.parentNode) form.parentNode.removeChild(form);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      };
      g.addEventListener('message', onMessage);
      doc.body.appendChild(iframe);
      doc.body.appendChild(form);
      form.submit();
    });
  }
  /* 中継1回分。失敗してもrejectせずHTTP応答(502/504)として返す。
   * 同時実行はRELAY_MAX_CONCURRENT件まで(操作系を優先して割り込ませる)。 */
  function relayRaw(reqs) {
    var mode = relayAvailable();
    if (!mode) {
      return Promise.resolve(reqs.map(function () { return relayErrorResponse(502, 'gas_relay_unavailable'); }));
    }
    var token = ''; for (var ti = 0; ti < reqs.length; ti++) { if (reqs[ti] && reqs[ti].token) { token = reqs[ti].token; break; } }
    var isBatch = reqs.length > 1 || (reqs[0] && reqs[0].batchable);
    var payload = reqs.map(function (r) { return { path: r.path, method: r.method, body: r.body, headers: r.headers }; });
    var waitMs = Math.max.apply(null, reqs.map(function (r) { return timeoutOf(r.path); }));
    return acquireRelaySlot(!isBatch).then(function () {
      var released = false;
      var releaseOnce = function () { if (!released) { released = true; releaseRelaySlot(); } };
      var call;
      try {
        if (mode === 'gas-rpc') {
          call = new Promise(function (resolve, reject) {
            var runner = g.google.script.run
              .withSuccessHandler(resolve)
              .withFailureHandler(function (e) { reject(e instanceof Error ? e : new Error(String(e && e.message || e))); });
            if (isBatch && !batchUnsupported) {
              /* google.script.runは未定義関数でも呼び出し可能なプロキシを返すため、
               * typeofでは旧GAS判定ができない。失敗時のエラー内容で判定して単独送信へ落とす。 */
              runner.foamiaWorkerRelayBatch(token, payload);
            } else {
              runner.foamiaWorkerRelay(token, payload[0]);
            }
          });
        } else {
          call = relayViaJsonp(isBatch && !batchUnsupported
            ? { operation: 'foamia-worker-relay-batch', clientToken: token, requests: payload }
            : { operation: 'foamia-worker-relay', clientToken: token, request: payload[0] },
            /* 9.1.9.139: 輸送(JSONP)の打ち切りを呼び出し側の504(waitMs)と同時にすると、
             * GAS側で処理が続いているのに同時実行枠が25秒で空いていた(9.1.9.138の枠保持が
             * JSONP経路で効いていなかった)。輸送は長い上限まで待ち、504はrelayTimerで返す。 */
            Math.max(waitMs, RELAY_TIMEOUT_LONG_MS));
        }
      } catch (e) { call = Promise.reject(e); }
      call.then(releaseOnce, releaseOnce);
      /* 9.1.9.138: タイムアウトしてもGAS実行・JSONPは裏で続いているため、枠は輸送が終わるまで
       * 保持する。google.script.runが応答しない異常時だけ上限時間で解放して固まりを防ぐ。 */
      var holdTimer = setTimeout(releaseOnce, Math.max(waitMs, RELAY_TIMEOUT_LONG_MS) + SLOT_HOLD_MAX_MS);
      call.then(function () { clearTimeout(holdTimer); }, function () { clearTimeout(holdTimer); });
      var relayTimer = null;
      var timed = Promise.race([
        call.then(function (v) { if (relayTimer) { clearTimeout(relayTimer); relayTimer = null; } return v; }, function (e) { if (relayTimer) { clearTimeout(relayTimer); relayTimer = null; } throw e; }),
        new Promise(function (resolve) {
          relayTimer = setTimeout(function () { relayTimer = null; resolve({ __relayTimeout: true }); }, waitMs);
        })
      ]);
      return timed.then(function (r) {
        if (r && r.__relayTimeout) return reqs.map(function () { return relayErrorResponse(504, 'gas_relay_timeout'); });
        if (isBatch && !batchUnsupported) {
          var list = r && Array.isArray(r.results) ? r.results : null;
          if (!list) {
            /* 旧GASのdoPostは unsupported_operation を返す。束ね送りを諦めて1件ずつ送り直す。
             * 9.1.9.138: それ以外の{ok:false}(一時エラー)で束ね送りを恒久停止しない */
            if (r && r.ok === false && r.error === 'unsupported_operation') return relayIndividually(reqs);
            if (r && r.ok === false) return reqs.map(function () { return relayErrorResponse(502, 'gas_relay_failed', String(r.error || '')); });
            return reqs.map(function () { return relayErrorResponse(502, 'gas_relay_bad_response'); });
          }
          batchFailStreak = 0;
          return reqs.map(function (_, i) { return toResponse(list[i]); });
        }
        return [toResponse(r)];
      }).catch(function (err) {
        var msg = String(err && err.message || err || '');
        if (g.console && g.console.warn) g.console.warn('[foamia] GAS中継に失敗', msg);
        if (mode === 'gas-rpc' && /未対応|Firebase ?版では/.test(msg)) {
          /* 互換シム等、中継RPCが無い環境。繰り返さず、JSONP中継があればそちらへ、
           * 無ければ以後は直結の結果をそのまま返す(relayAvailableが空になる)。 */
          rpcUnsupported = true;
          reqs.forEach(function (r) { r.__noRetry = true; });
          directDownUntil = 0; persistDirectDown();
          if (relayAvailable() === 'gas-post') return relayRaw(reqs);
          return reqs.map(function () { return relayErrorResponse(502, 'gas_relay_failed', msg); });
        }
        if (isBatch && !batchUnsupported) {
          if (/not found|cannot find function|見つかり|存在しません|is not a function|is not defined|ReferenceError|unsupported|未対応/i.test(msg)) {
            return relayIndividually(reqs);
          }
          /* 理由不明の束ね失敗が続く場合は、束ね送り自体が使えない旧GASの
           * 可能性が高い。2回連続で単独送信へ落として全件失敗を止める
           * (1回だけの一時失敗はflushBatch側の束ね再試行に任せる)。 */
          var now = Date.now();
          batchFailStreak = (now - batchFailAt < 60000) ? batchFailStreak + 1 : 1;
          batchFailAt = now;
          if (batchFailStreak >= 2) return relayIndividually(reqs);
        }
        return reqs.map(function () { return relayErrorResponse(502, 'gas_relay_failed', msg); });
      });
    });
  }
  function relayIndividually(reqs) {
    batchUnsupported = true;
    batchFailStreak = 0;
    return Promise.all(reqs.map(function (r) {
      return relayRaw([Object.assign({}, r, { batchable: false })]).then(function (a) { return a[0]; });
    }));
  }
  function relayOne(req, signal) {
    var attempt = function () { return relayRaw([req]).then(function (a) { return a[0]; }); };
    /* GETと投稿送信(clientMsgIdで冪等)は一時失敗なら1回だけ再試行する。
     * それ以外のPOSTは二重実行を避けて再試行しない。 */
    var retryable = req.method === 'GET' || /^\/__chat\/send(?:[/?]|$)/.test(req.path);
    var p = attempt().then(function (res) {
      if (!retryable || res.status !== 502) return res;
      return res.clone().json().catch(function () { return {}; }).then(function (j) {
        if (!j || (j.error !== 'gas_relay_failed' && j.error !== 'gas_relay_bad_response')) return res;
        return new Promise(function (resolve) { setTimeout(resolve, 900); }).then(attempt);
      });
    });
    return withAbort(p, signal);
  }
  function withAbort(p, signal) {
    if (!signal || typeof signal.addEventListener !== 'function') return p;
    if (signal.aborted) {
      var e0 = new Error('aborted'); e0.name = 'AbortError';
      return Promise.reject(e0);
    }
    var onAbort = null;
    var cleanup = function () { if (onAbort && typeof signal.removeEventListener === 'function') signal.removeEventListener('abort', onAbort); };
    return Promise.race([p, new Promise(function (_, reject) {
      onAbort = function () { var e = new Error('aborted'); e.name = 'AbortError'; reject(e); };
      signal.addEventListener('abort', onAbort, { once: true });
    })]).then(function (v) { cleanup(); return v; }, function (e) { cleanup(); throw e; });
  }
  function flushBatch() {
    batchTimer = null;
    var items = batchQueue.splice(0, BATCH_MAX);
    if (batchQueue.length) batchTimer = setTimeout(flushBatch, 0);
    if (!items.length) return;
    var reqs = items.map(function (it) { return it.req; });
    relayRaw(reqs).then(function (responses) {
      /* GASの同時実行・一時的な上流失敗で全件502/504になった場合は1回だけ束ね直す。
       * そのまま返すと同期が失敗して接続エラー表示になり、次回まで間隔も開いてしまう。 */
      /* 9.1.9.138: 504(中継タイムアウト)はGAS実行が残っている可能性が高いので重ねて送らない */
      var allRelayError = responses.length && responses.every(function (res) { return res.status === 502; });
      if (allRelayError && !reqs[0].__retried && !reqs[0].__noRetry) {
        return new Promise(function (resolve) { setTimeout(resolve, 900); }).then(function () {
          return relayRaw(reqs.map(function (r) { return Object.assign({}, r, { __retried: true }); }));
        });
      }
      return responses;
    }).then(function (responses) {
      items.forEach(function (it, i) { it.resolve(responses[i]); });
    });
  }
  function relayBatched(req, signal) {
    var p = new Promise(function (resolve) {
      batchQueue.push({ req: req, resolve: resolve });
      if (batchQueue.length >= BATCH_MAX) {
        if (batchTimer) { clearTimeout(batchTimer); batchTimer = null; }
        flushBatch();
      } else if (!batchTimer) {
        batchTimer = setTimeout(flushBatch, BATCH_WINDOW_MS);
      }
    });
    return withAbort(p, signal);
  }
  function cacheTtlOf(path) {
    for (var i = 0; i < CACHE_TTL.length; i++) if (CACHE_TTL[i][0].test(path)) return CACHE_TTL[i][1];
    return 0;
  }
  /* 同一GETの一本化・短時間キャッシュは認証情報が違う応答を混ぜないようキーを分ける */
  function getKeyOf(req) {
    var h = req.headers || {};
    return req.path + '\n' + (h.authorization || '') + '\n' + (h['x-foamia-device'] || '') + '\n' + (req.token || '');
  }
  function relay(req, signal) {
    var ttl = req.method === 'GET' ? cacheTtlOf(req.path) : 0;
    var cacheKey = ttl ? getKeyOf(req) : '';
    if (ttl) {
      var hit = responseCache[cacheKey];
      if (hit && Date.now() - hit.at < ttl) return Promise.resolve(toResponse(hit.result));
    }
    /* ポーリング系は呼び出し側の12秒タイムアウトで打ち切らない。GAS中継は
     * コールドスタート等で12秒を超えることがあり、打ち切ると接続エラーになるうえ
     * GAS実行だけが裏で残る。応答が返れば呼び出し側は遅れてでも受け取れる。 */
    var send = req.batchable ? relayBatched(req, null) : relayOne(req, signal);
    if (!ttl) return send;
    return send.then(function (res) {
      if (res.status === 200) {
        return res.clone().text().then(function (text) {
          responseCache[cacheKey] = { at: Date.now(), result: { status: 200, body: text } };
          return res;
        }).catch(function () { return res; });
      }
      return res;
    });
  }

  g.fetch = function (input, opts) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = String((opts && opts.method) || (input && input.method) || 'GET').toUpperCase();
    var u = null;
    try { u = new URL(url, g.location && g.location.href); } catch (e) {}
    if (!u || u.origin !== workerOrigin() || !RELAY_PATH.test(u.pathname) || RELAY_DENY.test(u.pathname) || !relayAvailable()) {
      return nativeFetch(input, opts);
    }
    var body = bodyTextOf(opts);
    if (body === null && method !== 'GET') return nativeFetch(input, opts);
    /* fetch(new Request(url, {method:'POST', body})) 形式では本文がRequest側にあり
       opts.bodyが無い。そのまま中継すると空本文になるため、cloneから本文を読む。
       読めない場合(FormData等)は直結へ落とす。 */
    if ((body === '' || body == null) && method !== 'GET' && !(opts && opts.body != null)
        && input && typeof input === 'object' && typeof input.clone === 'function' && typeof input.text === 'function') {
      var cloned;
      try { cloned = input.clone(); } catch (e) { return nativeFetch(input, opts); }
      return cloned.text().then(function (text) {
        return dispatchRelay(input, opts, u, method, text);
      }, function () { return nativeFetch(input, opts); });
    }
    return dispatchRelay(input, opts, u, method, body);
  };
  function dispatchRelay(input, opts, u, method, body) {
    var signal = (opts && opts.signal) || (input && input.signal) || null;
    var req = {
      path: u.pathname + u.search, method: method, body: body || '',
      headers: headersOf(opts, input), token: clientTokenOf(body, u),
      batchable: BATCHABLE.test(u.pathname)
    };
    var goRelay = function (ignoreSignal) {
      if (method === 'GET') {
        var key = getKeyOf(req);
        if (inflightGet[key]) return inflightGet[key].then(function (r) { return r.clone(); });
        var p = relay(req, ignoreSignal ? null : signal);
        inflightGet[key] = p;
        var clear = function () { if (inflightGet[key] === p) delete inflightGet[key]; };
        p.then(clear, clear);
        return p.then(function (r) { return r.clone(); });
      }
      return relay(req, ignoreSignal ? null : signal);
    };
    if (directDownUntil > Date.now() + DIRECT_DOWN_MS + 60000) { directDownUntil = 0; persistDirectDown(); }
    if (Date.now() < directDownUntil) return goRelay();
    if (directDownUntil > 0) {
      /* 直結不可の期限が切れた直後: 実通信で試さず中継し、復旧確認は裏側プローブに任せる */
      probeDirect();
      return goRelay();
    }
    return nativeFetch(input, opts).then(function (res) {
      lastDirectOkAt = Date.now();
      return res;
    }, function (err) {
      /* 9.1.9.138: AbortError(呼び出し側の中断・タイムアウト)は中継しない。直結不可とも断定しない。 */
      if (err && err.name === 'AbortError') throw err;
      /* オフライン・非表示中(iOSのバックグラウンド等)の失敗は一時的なもの。中継してもGASに届かない。 */
      if (transientEnv()) throw err;
      return confirmDirectDown().then(function (down) {
        /* 直結は届く(この1件だけの失敗)。中継に落とさず元のエラーを返し、呼び出し側の再試行に任せる */
        if (!down) throw err;
        if (signal && signal.aborted) throw err;
        markDirectDown();
        if (g.console && g.console.warn) g.console.warn('[foamia] Worker直結に失敗したためGAS経由に切り替えます', u.pathname);
        return goRelay();
      });
    });
  };
  g.__foamiaGasRelay = {
    relayAvailable: relayAvailable,
    directDownUntil: function () { return directDownUntil; },
    isRelayMode: function () { return Date.now() < directDownUntil; },
    relayInFlight: function () { return relayInFlight; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
