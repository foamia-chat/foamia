/* Foamia モデレーター (/dash) — 実データ連携
   サーバーAPI: Worker の /__ctl/mod/* (POST JSON)。
   認証: Foamiaアカウントのログイン証明を body に同梱し (本家は Firebase ログインから取得、
   ミラーは localStorage の bridge-session 証明)、
   adminセッションは Cookie (credentials:'include') と、コンソールと同じ
   sessionStorage の Bearer トークンで送る。
   - Tier 810 は /admin ログイン時 (me.admin) のみ表示する。通常表示では一切出さない。
   - 一般ユーザー (Tier 0) には通報内容を表示しない (サーバー側でも送られない)。
   - Tierの付与・剥奪は admin管理コンソールからだけ。/dash は読み取りと対応操作のみ。 */
"use strict";
var BASE = "/dash";
/* Worker URL は /app/config.js の FOAMIA_CHAT_WORKER_BASE で上書きできる (admin/console と同じ方式) */
var API = (typeof window.FOAMIA_CHAT_WORKER_BASE === "string" && window.FOAMIA_CHAT_WORKER_BASE)
  ? window.FOAMIA_CHAT_WORKER_BASE : "https://foamia-ai.stpr.workers.dev";

/* adminログイン直後の URL フラグメント (#s=) からセッションを受け取り sessionStorage に保持する
   (Cookie が cross-site で届かないブラウザ向け。admin/console/console.js と同じ処理) */
(function () {
  var m = /[#&]s=([A-Za-z0-9_-]{40,512}\.[a-f0-9]{64})/.exec(location.hash || "");
  if (m) {
    try { sessionStorage.setItem("fc-admin-session", m[1]); localStorage.removeItem("fc-admin-session"); } catch (e) {}
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  } else {
    try { localStorage.removeItem("fc-admin-session"); } catch (e) {}
  }
})();
function adminToken() { try { return sessionStorage.getItem("fc-admin-session") || ""; } catch (e) { return ""; } }
/* ログイン証明の取得 (9.1.9.166)。
   本家 (foamia.web.app) のチャットログインは Firebase Auth で、証明はチャット画面の
   メモリ内にしか無い。localStorage の foamia-bridge-session はミラーでポップアップ
   経由で受け取った証明の保存先なので、本家では空のままになり、Tierを付けても
   /dash に入れなかった。/dash 自身が Firebase のログイン状態から証明を取得する。
   ミラーでは bridge-session の証明をそのまま使う。 */
function clientToken() {
  var t = "";
  try { t = localStorage.getItem("foamia-secret-token") || ""; } catch (e) {}
  if (/^tk_[a-f0-9]{48}$/.test(t)) return t;
  try {
    var bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);
    t = "tk_" + Array.prototype.map.call(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    localStorage.setItem("foamia-secret-token", t);
  } catch (e) { t = ""; }
  return t;
}
function bridgeProof(token) {
  try {
    var s = JSON.parse(localStorage.getItem("foamia-bridge-session") || "null");
    if (s && s.device === token && typeof s.proof === "string" && s.proof && s.proof.length <= 4096
      && Number(s.expiresAt) > Date.now() + 30000) return { proof: s.proof, expiresAt: Number(s.expiresAt) };
  } catch (e) {}
  return null;
}
var authCache = null;      /* {proof, expiresAt} */
var authInflight = null;
var authState = "";        /* "" | "not_logged_in" | "auth_error" */
function firebaseProof(token) {
  var cfg = window.FOAMIA_ACCOUNTS_FIREBASE_CONFIG || {};
  if (!(cfg.apiKey && cfg.projectId && cfg.appId)) return Promise.resolve(null);
  return Promise.all([
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")
  ]).then(function (mods) {
    var app = mods[0].getApps().length ? mods[0].getApp() : mods[0].initializeApp(cfg);
    var auth = mods[1].getAuth(app);
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; resolve(auth.currentUser || null); } }, 8000);
      var unsub = mods[1].onAuthStateChanged(auth, function (user) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { unsub(); } catch (e) {}
        resolve(user || null);
      }, function () {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(null);
      });
    });
  }).then(function (user) {
    if (!user) { authState = "not_logged_in"; return null; }
    return user.getIdToken().then(function (idToken) {
      var headers = { "Content-Type": "application/json", "Authorization": "Bearer " + idToken };
      try {
        var dev = localStorage.getItem("foamia-account-device");
        if (/^[a-f0-9]{64}$/.test(dev || "")) headers["X-Foamia-Device"] = dev;
      } catch (e) {}
      return fetch(API + "/__account/chat-session", {
        method: "POST", headers: headers, body: JSON.stringify({ clientToken: token }),
        cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer"
      });
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (d) {
        if (!r.ok || !d || !d.ok || !d.chatSession || !d.chatSession.token) {
          authState = "auth_error";
          return null;
        }
        authState = "";
        return { proof: String(d.chatSession.token), expiresAt: Number(d.chatSession.expiresAt) || (Date.now() + 3600000) };
      });
    });
  }).catch(function () { authState = "auth_error"; return null; });
}
function ensureAuth(force) {
  var token = clientToken();
  if (!force && authCache && authCache.expiresAt > Date.now() + 60000) {
    return Promise.resolve({ proof: authCache.proof, clientToken: token });
  }
  if (authInflight) return authInflight;
  var bridge = bridgeProof(token);
  if (bridge && !force) {
    authCache = bridge;
    return Promise.resolve({ proof: bridge.proof, clientToken: token });
  }
  authInflight = firebaseProof(token).then(function (got) {
    authInflight = null;
    if (got) { authCache = got; return { proof: got.proof, clientToken: token }; }
    if (bridge) { authCache = bridge; return { proof: bridge.proof, clientToken: token }; }
    return { proof: "", clientToken: token };
  }, function () {
    authInflight = null;
    return { proof: bridge ? bridge.proof : "", clientToken: token };
  });
  return authInflight;
}
function api(path, obj, retried) {
  return ensureAuth(false).then(function (auth) {
    var body = Object.assign({}, obj || {}, auth);
    var headers = { "Content-Type": "application/json" };
    var tk = adminToken();
    if (tk) headers.Authorization = "Bearer " + tk;
    return fetch(API + path, {
      method: "POST", credentials: "include", headers: headers, body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        /* 保存証明が古くて弾かれた場合は、証明を取り直して1回だけ再試行する */
        if (!retried && auth.proof && (d.invalidProof || d.code === "moderator_required")) {
          authCache = null;
          return ensureAuth(true).then(function (fresh) {
            if (fresh.proof && fresh.proof !== auth.proof) return api(path, obj, true);
            if (!r.ok || d.ok === false) {
              var err0 = new Error(d.error || ("HTTP " + r.status));
              err0.status = r.status; err0.code = d.code || "";
              throw err0;
            }
            return d;
          });
        }
        if (!r.ok || d.ok === false) {
          var err = new Error(d.error || ("HTTP " + r.status));
          err.status = r.status; err.code = d.code || "";
          throw err;
        }
        return d;
      });
    }, function () {
      var err = new Error("サーバーに接続できませんでした。通信環境を確認してください。");
      err.network = true;
      throw err;
    });
  });
}

/* ---------- アイコン ---------- */
var SHIELD = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>';
var CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
var LOCK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 2-2 2 2 0 0 1-2 2zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/></svg>';
function icon(path, size) { return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + path + '"/></svg>'; }
var IC = {
  menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
  search: "M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  apps: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm6 6h4v-4h-4v4z",
  bell: "M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6v-5c0-3.07-1.63-5.64-4.5-6.32V4a2.5 2.5 0 0 0-5 0v.68C6.64 5.36 5 7.92 5 11v5l-2 2v1h18v-1l-2-2z",
  help: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 17h-2v-2h2zm2.07-7.75-.9.92A3.99 3.99 0 0 0 13 15h-2v-.5a3.5 3.5 0 0 1 1.17-2.83l1.24-1.26A1.996 1.996 0 1 0 10 9H8a4 4 0 1 1 8 0 3.21 3.21 0 0 1-.93 2.25z",
  dash: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  flag: "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z",
  people: "M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a4 4 0 1 0-1.34-7.76A6 6 0 0 1 8 7a6 6 0 0 1-1.34 3.76A4 4 0 0 0 8 11zm8 2c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z",
  shield: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
  history: "M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v3l5-4-5-4v3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
  settings: "M19.14 12.94a7.07 7.07 0 0 0 0-1.88l2.03-1.58-1.93-3.34-2.4.96a7.03 7.03 0 0 0-1.62-.94L14.85 3h-3.7l-.37 2.6a7.03 7.03 0 0 0-1.62.94l-2.4-.96-1.93 3.34 2.03 1.58a7.07 7.07 0 0 0 0 1.88l-2.03 1.58 1.93 3.34 2.4-.96c.49.38 1.03.7 1.62.94l.37 2.6h3.7l.37-2.6c.59-.24 1.13-.56 1.62-.94l2.4.96 1.93-3.34-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6z",
  done: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  block: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5 13.59L7.41 6 6 7.41 15.59 17 17 15.59zM12 20a8 8 0 1 1 8-8 8 8 0 0 1-8 8z",
  clock: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z",
  esc: "M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z",
  dark: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
  light: "M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z",
  chevR: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z",
  chevL: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  chat: "M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",
  warn: "M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v5h2v-5z",
  admin: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18 7 3.11V11c0 4.52-2.98 8.78-7 9.93C7.98 19.78 5 15.52 5 11V6.29l7-3.11zM11 7h2v6h-2V7zm0 8h2v2h-2v-2z",
  refresh: "M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  gift: "M20 6h-2.18A3 3 0 0 0 12 3a3 3 0 0 0-5.82 3H4a2 2 0 0 0-2 2v2h20V8a2 2 0 0 0-2-2zm-8-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM2 12v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8H2zm9 8H5v-6h6v6zm8 0h-6v-6h6v6z",
  blocks: "M20 2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-9 4h2v2h-2V6zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2zm-4-8h2v2H7V6zm0 4h2v2H7v-2zm0 4h2v2H7v-2zm8-8h2v2h-2V6zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2z",
  spark: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zm7 11 .9 3.1L23 17l-3.1.9L19 21l-.9-3.1L15 17l3.1-.9L19 13zM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15z"
};
var NAV = [
  { id: "overview", label: "概要", href: BASE, icon: IC.dash },
  { id: "reports", label: "通報", href: BASE + "/reports", icon: IC.flag, count: true },
  { id: "members", label: "メンバー", href: BASE + "/members", icon: IC.people },
  { id: "permissions", label: "権限", href: BASE + "/permissions", icon: IC.shield },
  { id: "logs", label: "操作ログ", href: BASE + "/logs", icon: IC.history },
  { id: "settings", label: "設定", href: BASE + "/settings", icon: IC.settings }
];
var TIERS = [
  { id: 0, label: "一般", name: "一般ユーザー", cls: "none", desc: "モデレーター権限はありません。通報の内容は表示されません。" },
  { id: 1, label: "Tier 1", name: "Tier 1 モデレーター", cls: "t1", desc: "通報の確認と一次対応。優先度・放置表示を見て、対応済み・エスカレーション・担当・メモ・引き継ぎコメントができます。却下や他者の対応を覆す操作はTier 2以上で、投稿者の内部IDは表示されません。" },
  { id: 2, label: "Tier 2", name: "Tier 2 モデレーター", cls: "t2", desc: "Tier 1の操作に加えて、却下・未対応に戻す（単体・一括）、投稿の削除、1時間以内のミュート、ユーザー詳細・再発ユーザー一覧・監視ヒット投稿の確認ができます。" },
  { id: 3, label: "Tier 3", name: "Tier 3 モデレーター", cls: "t3", desc: "Tier 2の操作に加えて、長期ミュート・ブロック・制限解除/期限調整（アドミンが掛けた制限を除く）、一括削除・投稿検索・NGワードの追加/削除・非常制限モードをオンにする・1ルームへのお知らせなど日常運用の重い操作ができます。" },
  { id: 810, label: "Tier 810", name: "アドミン（Tier 810）", cls: "t810", desc: "全権限。Tierの付与・剥奪と管理設定はadmin管理コンソールから行います。/adminからログインしたときだけ表示されます。" }
];
var PERM_GROUPS = [
  { group: "通報対応", perms: [
    { op: "通報の確認", sub: "通報キュー・対象投稿・前後の文脈・投稿者の履歴の閲覧", min: 1 },
    { op: "対応済みにする", sub: "一次対応の記録", min: 1 },
    { op: "却下／未対応に戻す", sub: "他者の対応を覆す操作", min: 2 },
    { op: "エスカレーション", sub: "上位Tierへの引き継ぎ", min: 1 },
    { op: "担当の割り当て", sub: "自分が担当する／担当を外す", min: 1 },
    { op: "自分の担当・担当なしの絞り込み", sub: "通報キューを担当状況で絞り込む", min: 1 },
    { op: "一括担当・エスカレーション", sub: "選択した通報をまとめて担当／エスカレーション／対応済み", min: 1 },
    { op: "対応メモ・引き継ぎコメント", sub: "通報ごとの内部メモと時系列の引き継ぎ（一般には表示されません）", min: 1 },
    { op: "優先度・放置アラートの確認", sub: "エスカレーション・通報数・放置時間から付けた対応順の目安", min: 1 },
    { op: "一括却下／未対応に戻す", sub: "選択した通報をまとめて却下／再オープン", min: 2 } ] },
  { group: "投稿・ユーザーへの措置", perms: [
    { op: "投稿の削除", sub: "システム削除として表示されます", min: 2 },
    { op: "ミュート（1時間まで）", sub: "5分・1時間の投稿制限", min: 2 },
    { op: "ミュート（1時間を超える）", sub: "1日・7日の投稿制限", min: 3 },
    { op: "ブロック", sub: "無期限の利用制限", min: 3 },
    { op: "制限の解除・期限調整", sub: "ミュート・ブロックの取り消しと期限の延長/短縮（アドミンが掛けた制限は除く）", min: 3 },
    { op: "アドミンが掛けた制限の解除", sub: "Tier 810が掛けたミュート・ブロックの変更", min: 810 },
    { op: "同一作者の投稿を一括削除", sub: "荒らし投稿をまとめてシステム削除", min: 3 },
    { op: "投稿検索・ユーザー検索", sub: "キーワード/作者/公開IDで調査、所在確認", min: 3 },
    { op: "ユーザー詳細の閲覧", sub: "対象ユーザーの投稿・通報・措置の履歴と所在（公開ID検索も）", min: 2 },
    { op: "利用制限の一覧", sub: "ミュート・ブロック中のユーザーと掛けたTier・期限を確認（解除はTier 3）", min: 2 },
    { op: "再発ユーザー一覧", sub: "通報が多い・措置を繰り返したユーザーの確認", min: 2 },
    { op: "監視ワードのヒット投稿", sub: "キーワードに当たった投稿の中身の確認", min: 2 },
    { op: "投稿者の内部ID（authorId）の確認", sub: "Tier 1には公開IDだけを表示します", min: 2 } ] },
  { group: "運営", perms: [
    { op: "メンバー一覧・操作ログの閲覧", sub: "モデレーター一覧と対応の記録（Tier 3は最新1000件）", min: 1 },
    { op: "対応の統計・ルームの状況", sub: "概要ページの平均対応時間・理由別集計とルーム別の未対応数", min: 1 },
    { op: "定型文の利用・キーワード監視の確認", sub: "定型文をメモへ挿入／コピー、監視ワードの24時間ヒット数", min: 1 },
    { op: "定型文・キーワード監視の編集", sub: "定型文と監視ワードの追加・編集・削除", min: 3 },
    { op: "通報の全件寄り閲覧・一括対応", sub: "最新300件の閲覧と未対応の一括対応済み/却下", min: 3 },
    { op: "NGワードの追加・削除", sub: "禁止ワードを1語ずつ追加・削除", min: 3 },
    { op: "NGワードの全置換", sub: "一覧全体の入れ替え（誤操作で全消しできるため）", min: 810 },
    { op: "ピン留めの設定・解除", sub: "ルームの固定表示", min: 3 },
    { op: "ルーム設定", sub: "名前・トピック・スローモード・自動削除", min: 3 },
    { op: "非常制限モードをオンにする", sub: "荒らし発生時の緊急対応", min: 3 },
    { op: "非常制限の解除・リニューアル表示", sub: "全体に影響する解除側の切替", min: 810 },
    { op: "お知らせ投稿（1ルーム）", sub: "Foamia 運営として指定ルームへ投稿", min: 3 },
    { op: "お知らせ投稿（全ルーム）", sub: "Foamia 運営として全ルームへ投稿", min: 810 },
    { op: "Tierの付与・剥奪", sub: "admin管理コンソールからだけ行えます", min: 810 },
    { op: "管理設定・すべてのログ", sub: "メンテナンスや監査を含む管理操作", min: 810 } ] }
];
var STATUS = {
  open: { label: "未対応", cls: "st-open" },
  check: { label: "確認中", cls: "st-check" },
  esc: { label: "エスカレーション中", cls: "st-esc" },
  done: { label: "対応済み", cls: "st-done" }
};
var ACTION_LABELS = {
  "report.resolve": "通報を対応済みにしました",
  "report.dismiss": "通報を却下しました",
  "report.reopen": "通報を未対応に戻しました",
  "report.escalate": "通報をエスカレーションしました",
  "report.deescalate": "エスカレーションを解除しました",
  "report.assign": "通報の担当になりました",
  "report.unassign": "通報の担当を外れました",
  "report.note": "対応メモを更新しました",
  "report.bulk.assign": "通報を一括で担当に割り当てました",
  "report.bulk.unassign": "通報の担当を一括で外しました",
  "report.bulk.escalate": "通報を一括でエスカレーションしました",
  "report.bulk.resolve": "通報を一括で対応済みにしました",
  "report.bulk.dismiss": "通報を一括で却下しました",
  "report.bulk.reopen": "通報を一括で未対応に戻しました",
  "report.comment": "引き継ぎコメントを追加しました",
  "report.commentDelete": "引き継ぎコメントを削除しました",
  "template.set": "定型文を保存しました",
  "template.create": "定型文を追加しました",
  "template.update": "定型文を更新しました",
  "template.delete": "定型文を削除しました",
  "watch.add": "キーワード監視を追加しました",
  "watch.set": "キーワード監視を更新しました",
  "watch.create": "キーワード監視を追加しました",
  "watch.update": "キーワード監視を更新しました",
  "watch.delete": "キーワード監視を削除しました",
  "message.delete": "投稿を削除しました",
  "restriction.mute": "ユーザーをミュートしました",
  "restriction.block": "ユーザーをブロックしました",
  "restriction.clear": "ユーザーの制限を解除しました",
  "restriction.adjust": "ミュートの期限を調整しました",
  "message.deleteByAuthor": "同一作者の投稿を一括削除しました",
  "ngwords.update": "NGワードを全置換しました",
  "ngwords.add": "NGワードを追加しました",
  "ngwords.remove": "NGワードを削除しました",
  "room.pin": "投稿をピン留めしました",
  "room.unpin": "ピン留めを解除しました",
  "room.update": "ルーム設定を変更しました",
  "report.resolveAll": "未対応の通報を一括対応しました",
  "emergency.mode": "非常制限モードを切り替えました",
  "renewal.mode": "リニューアル表示を切り替えました",
  "announce": "お知らせを投稿しました",
  "tier.grant": "Tierを付与しました",
  "tier.revoke": "Tierを剥奪しました"
};
function logLabel(action) {
  if (ACTION_LABELS[action]) return ACTION_LABELS[action];
  if (action.indexOf("admin.") === 0) return "管理コンソール操作（" + action.slice(6) + "）";
  return action;
}
function logKind(action) {
  if (action.indexOf("report.") === 0) return "通報対応";
  if (action.indexOf("message.") === 0) return "投稿削除";
  if (action.indexOf("restriction.") === 0) return "制限";
  if (action.indexOf("tier.") === 0) return "Tier変更";
  if (/^(ngwords|room|emergency|renewal|announce|template|watch)\./.test(action) || action === "announce") return "運営";
  return "その他";
}

/* ---------- 状態 ---------- */
var me = null; /* {tier, admin, accountId, name, publicId} */
var openBadgeCount = 0;
function isAdmin() { return !!(me && me.admin); }
function myTier() { return me ? Number(me.tier) || 0 : 0; }
function isGeneral() { return myTier() < 1; }
function can(min) { return myTier() >= min && (min !== 810 || isAdmin()); }
function tierOf(id) { for (var i = 0; i < TIERS.length; i++) if (TIERS[i].id === id) return TIERS[i]; return TIERS[0]; }
function visibleTiers() { return TIERS.filter(function (t) { return t.id !== 810 || isAdmin(); }); }
/* Tier 810 のバッジは adminログイン時のみ。それ以外では何も出さない */
function badge(id, big) {
  if (id === 810 && !isAdmin()) return "";
  var t = tierOf(id);
  if (id === 0) return '<span class="badge none' + (big ? " big" : "") + '">一般</span>';
  return '<span class="badge ' + t.cls + (big ? " big" : "") + '">' + SHIELD + t.label + "</span>";
}
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function fmtDateTime(ts) {
  if (!ts) return "—";
  var d = new Date(ts);
  return d.getFullYear() + "/" + pad2(d.getMonth() + 1) + "/" + pad2(d.getDate()) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
}
function fmtTime(ts) { if (!ts) return ""; var d = new Date(ts); return pad2(d.getHours()) + ":" + pad2(d.getMinutes()); }
function relTime(ts) {
  if (!ts) return "";
  var diff = Date.now() - ts;
  if (diff < 60000) return "たった今";
  if (diff < 3600000) return Math.floor(diff / 60000) + "分前";
  if (diff < 86400000) return Math.floor(diff / 3600000) + "時間前";
  if (diff < 7 * 86400000) return Math.floor(diff / 86400000) + "日前";
  var d = new Date(ts);
  return (d.getMonth() + 1) + "/" + d.getDate();
}
var AVA_COLORS = ["#0b57d0", "#9334e6", "#188038", "#b3261e", "#e8710a", "#007b83", "#c2185b", "#5f6368"];
function avaColor(seed) {
  var s = String(seed || "?"), h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AVA_COLORS[h % AVA_COLORS.length];
}
function initial(name) { var s = String(name || "").trim(); return s ? s.charAt(0) : "?"; }
function fmtPublicId(pid) {
  var s = String(pid || "");
  return /^\d{12}$/.test(s) ? s.slice(0, 4) + " " + s.slice(4, 8) + " " + s.slice(8) : s;
}

/* ---------- 読み込み線（画面上部の青い線） ----------
   Googleの実物に寄せる: 細い単色の線が最初は速く進み、進むほど減速して
   完了直前で粘る。完了したら一気に右端まで伸びてから消える。 */
var loadbarState = { value: 0, timer: null, doneTimer: null };
function loadbarEl() { return document.getElementById("loadbar"); }
function loadbarPaint() {
  var el = loadbarEl(); if (!el) return;
  var bar = el.querySelector("i");
  if (bar) bar.style.transform = "scaleX(" + loadbarState.value + ")";
}
function loadbarStart() {
  var el = loadbarEl(); if (!el) return;
  clearTimeout(loadbarState.doneTimer);
  el.classList.remove("done");
  el.classList.add("show");
  if (loadbarState.timer) return;
  if (loadbarState.value >= 1) loadbarState.value = 0;
  if (loadbarState.value < 0.08) loadbarState.value = 0.08;
  loadbarPaint();
  var tick = function () {
    var v = loadbarState.value;
    var step = (0.92 - v) * 0.055 + 0.0012;
    loadbarState.value = Math.min(0.92, v + step);
    loadbarPaint();
    loadbarState.timer = setTimeout(tick, 90);
  };
  loadbarState.timer = setTimeout(tick, 90);
}
function loadbarDone() {
  var el = loadbarEl(); if (!el) return;
  clearTimeout(loadbarState.timer); loadbarState.timer = null;
  loadbarState.value = 1; loadbarPaint();
  el.classList.add("done");
  loadbarState.doneTimer = setTimeout(function () {
    el.classList.remove("show", "done");
    loadbarState.value = 0; loadbarPaint();
  }, 420);
}
function loadbar(show) { if (show) loadbarStart(); else loadbarDone(); }
function navigate(href) {
  loadbar(true);
  setTimeout(function () { location.href = href; }, 260);
}

/* ---------- スナックバー / ダイアログ ---------- */
var snackTimer = null, undoFn = null, dialogFn = null;
function snack(msg, undo) {
  var el = document.getElementById("snackbar");
  if (!el) return;
  document.getElementById("snackText").textContent = msg;
  undoFn = undo || null;
  document.getElementById("snackUndo").hidden = !undo;
  el.classList.add("show");
  clearTimeout(snackTimer);
  snackTimer = setTimeout(function () { el.classList.remove("show"); undoFn = null; }, 6000);
}
function confirmDialog(title, text, fn, okLabel) {
  document.getElementById("dialogTitle").textContent = title;
  document.getElementById("dialogText").textContent = text;
  document.getElementById("dialogOk").textContent = okLabel || "実行する";
  dialogFn = fn;
  document.getElementById("scrim").classList.add("show");
  document.getElementById("dialog").classList.add("show");
  document.getElementById("dialogOk").focus();
}
function closeDialog() {
  dialogFn = null;
  var d = document.getElementById("dialog"); if (d) d.classList.remove("show");
  var s = document.getElementById("scrim"); if (s) s.classList.remove("show");
}

/* ---------- テーマ（この端末だけの設定） ---------- */
var THEME_KEY = "foamia-dash-theme";
function themeMode() {
  try { var m = localStorage.getItem(THEME_KEY); if (m === "light" || m === "dark" || m === "system") return m; } catch (e) {}
  return "system";
}
function applyTheme() {
  var mode = themeMode();
  var dark = mode === "dark" || (mode === "system" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", dark ? "#131314" : "#f0f4f9");
  var btn = document.getElementById("themeBtn");
  if (btn) btn.innerHTML = icon(dark ? IC.light : IC.dark);
  return dark;
}
function setThemeMode(mode) {
  try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
  applyTheme();
}

/* ---------- 共通クローム（トップバー・レール・下部ナビ） ---------- */
function visibleNav() {
  if (!me || isGeneral()) return NAV.filter(function (n) { return n.id === "overview" || n.id === "permissions"; });
  return NAV;
}
function myDisplayName() {
  if (!me) return "…";
  if (me.name) return me.name;
  if (me.accountId) return me.accountId;
  return isAdmin() ? "アドミン" : "未ログイン";
}
function chromeHtml(page) {
  var open = openBadgeCount;
  var apps = [
    ["チャット", "/c", IC.chat, "var(--secondary-container)", "var(--on-secondary-container)"],
    ["FoamSpark", "/ai", IC.spark, "var(--tertiary-container)", "var(--on-tertiary-container)"],
    ["ヘルプAI", "/help", IC.help, "var(--green-container)", "var(--on-green-container)"],
    ["Rewards", "/rewards", IC.gift, "var(--amber-container)", "var(--on-amber-container)"],
    ["Blocks", "/blocks", IC.blocks, "var(--primary-container)", "var(--on-primary-container)"],
    ["権限", BASE + "/permissions", IC.shield, "var(--surface-low)", "var(--on-variant)"]
  ].map(function (a) {
    return '<a href="' + a[1] + '"><span class="app-ic" style="background:' + a[3] + ';color:' + a[4] + '">' + icon(a[2], 24) + "</span>" + a[0] + "</a>";
  }).join("");
  var name = myDisplayName();
  var sub = "";
  if (me && me.accountId) sub = me.accountId;
  else if (isAdmin()) sub = "/adminログイン中";
  else if (me && me.publicId) sub = "公開ID " + fmtPublicId(me.publicId);
  else sub = "チャットでログインしていません";
  var acActions = '<a class="btn outline small" href="/c">' + icon(IC.chat, 16) + "チャットを開く</a>";
  if (me && !isGeneral()) acActions += '<a class="btn outline small" href="' + BASE + '/settings">' + icon(IC.settings, 16) + "設定</a>";
  else acActions += '<a class="btn outline small" href="' + BASE + '/permissions">' + icon(IC.shield, 16) + "権限を見る</a>";
  if (isAdmin()) acActions += '<a class="btn outline small" href="/admin/console">' + icon(IC.admin, 16) + "管理コンソール</a>";
  return ""
    + '<div class="loadbar" id="loadbar" aria-hidden="true"><i></i></div>'
    + '<header class="topbar">'
    + '<button class="icon-btn only-mobile" type="button" id="menuBtn" aria-label="メニューを開く">' + icon(IC.menu) + "</button>"
    + '<a class="logo" href="' + BASE + '"><span class="logo-mark">' + icon(IC.shield) + "</span>"
    + '<span class="wordmark">Foamia <span>モデレーター</span></span></a>'
    + (!me || isGeneral()
      ? '<div class="searchbar" aria-hidden="true"></div>'
      : '<div class="searchbar" id="searchbar"><label class="field">' + icon(IC.search, 20)
        + '<input type="search" id="globalSearch" placeholder="通報を検索（理由・詳細・ルーム・番号）" aria-label="通報を検索" autocomplete="off">'
        + '<kbd aria-hidden="true">/</kbd>'
        + '<button class="clear-btn" type="button" id="searchClear" aria-label="検索をクリア">' + icon(IC.close, 18) + "</button>"
        + '</label><div class="suggest" id="suggest" role="listbox"></div></div>')
    + '<div class="top-actions">'
    + '<button class="icon-btn" type="button" id="themeBtn" aria-label="テーマを切り替え"></button>'
    + (me && !isGeneral()
      ? '<a class="icon-btn" href="' + BASE + '/reports" aria-label="未対応の通報を見る" title="未対応の通報">' + icon(IC.bell) + (open ? '<span class="dot"></span>' : "") + "</a>"
      : "")
    + '<div class="menu-wrap"><button class="icon-btn" type="button" id="appsBtn" aria-label="Foamiaアプリ" aria-haspopup="true" aria-expanded="false">' + icon(IC.apps) + "</button>"
    + '<div class="menu" id="appsMenu" role="menu"><div class="apps-grid">' + apps + "</div></div></div>"
    + '<div class="menu-wrap"><button class="avatar-btn" type="button" id="accountBtn" aria-label="アカウント" aria-haspopup="true" aria-expanded="false">'
    + '<span class="avatar" style="background:' + avaColor(me && (me.accountId || me.name)) + '">' + esc(initial(name)) + "</span></button>"
    + '<div class="menu account-card" id="accountMenu" role="menu">'
    + '<div class="big-ava" style="background:' + avaColor(me && (me.accountId || me.name)) + '">' + esc(initial(name)) + "</div>"
    + '<div class="ac-name">' + esc(name) + "</div>"
    + '<div class="ac-mail">' + esc(sub) + "</div>"
    + '<div class="ac-tier">' + (me ? badge(myTier(), true) : "") + (isAdmin() ? ' <span class="admin-pill">/adminログイン中</span>' : "") + "</div>"
    + '<div class="ac-actions">' + acActions + "</div>"
    + "</div></div>"
    + "</div></header>"
    + '<div class="scrim" id="drawerScrim"></div>';
}
function railItem(href, iconPath, label, active, count, title) {
  return '<a href="' + href + '"' + (active ? ' class="active" aria-current="page"' : "")
    + (title ? ' title="' + esc(title) + '"' : "") + ">"
    + '<span class="pill">' + icon(iconPath)
    + (count ? '<span class="count">' + count + "</span>" : "") + "</span>"
    + '<span class="rail-label">' + esc(label) + "</span></a>";
}
function drawerHtml(page) {
  var links = visibleNav().map(function (n) {
    return railItem(n.href, n.icon, n.label, n.id === page, n.count ? openBadgeCount : 0);
  }).join("");
  return '<nav class="drawer rail" id="drawer" aria-label="モデレーター">' + links
    + (isAdmin()
      ? '<div class="rail-divider" aria-hidden="true"></div>'
        + railItem("/admin/console", IC.admin, "コンソール", false, 0, "admin管理コンソール")
      : "")
    + "</nav>";
}
function bottomHtml(page) {
  return '<nav class="bottomnav" aria-label="モデレーター">'
    + visibleNav().slice(0, 5).map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === page ? ' class="active" aria-current="page"' : "") + ">"
        + '<span class="pill">' + icon(n.icon) + (n.count && openBadgeCount ? '<span class="count">' + openBadgeCount + "</span>" : "") + "</span>" + n.label + "</a>";
    }).join("") + "</nav>";
}
function overlaysHtml() {
  return '<div class="scrim" id="scrim"></div>'
    + '<div class="dialog" id="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialogTitle" aria-describedby="dialogText">'
    + '<div class="box"><div class="dlg-ic">' + icon(IC.warn, 26) + "</div>"
    + '<h3 id="dialogTitle"></h3><p id="dialogText"></p>'
    + '<div class="row"><button type="button" class="btn text" id="dialogCancel">キャンセル</button>'
    + '<button type="button" class="btn filled" id="dialogOk">実行する</button></div></div></div>'
    + '<div class="snackbar" id="snackbar" role="status" aria-live="polite"><span id="snackText"></span>'
    + '<button type="button" id="snackUndo" hidden>元に戻す</button></div>';
}
function renderChrome(page) {
  var top = document.getElementById("chromeTop");
  if (top) top.innerHTML = chromeHtml(page);
  var drawer = document.getElementById("drawer") || document.getElementById("chromeDrawer");
  if (drawer) drawer.outerHTML = drawerHtml(page);
  var bottom = document.querySelector(".bottomnav") || document.getElementById("chromeBottom");
  if (bottom) bottom.outerHTML = bottomHtml(page);
  var over = document.getElementById("chromeOverlays");
  if (over && !over.innerHTML) over.innerHTML = overlaysHtml();
  applyTheme();
  bindChrome();
}
function bindChrome() {
  function bindMenu(btnId, menuId) {
    var btn = document.getElementById(btnId), menu = document.getElementById(menuId);
    if (!btn || !menu) return;
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var show = !menu.classList.contains("show");
      document.querySelectorAll(".menu.show").forEach(function (m) { m.classList.remove("show"); });
      menu.classList.toggle("show", show);
      btn.setAttribute("aria-expanded", String(show));
    });
    menu.addEventListener("click", function (ev) { ev.stopPropagation(); });
  }
  bindMenu("appsBtn", "appsMenu");
  bindMenu("accountBtn", "accountMenu");
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") !== "dark";
    setThemeMode(dark ? "dark" : "light");
    if (PAGE === "settings" && me && !isGeneral()) renderSettings();
    snack(dark ? "ダークモードにしました" : "ライトモードにしました");
  });
  var menuBtn = document.getElementById("menuBtn");
  var drawerEl = document.getElementById("drawer");
  var drawerScrim = document.getElementById("drawerScrim");
  if (menuBtn && drawerEl) menuBtn.addEventListener("click", function () {
    drawerEl.classList.add("open");
    if (drawerScrim) drawerScrim.classList.add("show");
  });
  if (drawerScrim) drawerScrim.addEventListener("click", function () {
    if (drawerEl) drawerEl.classList.remove("open");
    drawerScrim.classList.remove("show");
  });
  var search = document.getElementById("globalSearch");
  var searchbar = document.getElementById("searchbar");
  if (search) {
    search.addEventListener("input", function () {
      searchbar.classList.toggle("has-value", !!search.value);
      suggestDebounced(search.value.trim());
    });
    search.addEventListener("focus", function () { if (search.value.trim()) suggestDebounced(search.value.trim()); });
    search.addEventListener("click", function (ev) { ev.stopPropagation(); });
    search.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        var q = search.value.trim();
        navigate(BASE + "/reports" + (q ? "?q=" + encodeURIComponent(q) : ""));
      }
    });
  }
  var clear = document.getElementById("searchClear");
  if (clear) clear.addEventListener("click", function () {
    search.value = ""; searchbar.classList.remove("has-value");
    var sug = document.getElementById("suggest");
    if (sug) { sug.classList.remove("show"); sug.innerHTML = ""; }
    search.focus();
  });
}

/* ---------- 検索サジェスト（通報API） ---------- */
var suggestTimer = null, suggestSeq = 0;
function suggestDebounced(q) {
  clearTimeout(suggestTimer);
  var box = document.getElementById("suggest");
  if (!box) return;
  if (!q) { box.classList.remove("show"); box.innerHTML = ""; return; }
  suggestTimer = setTimeout(function () {
    var seq = ++suggestSeq;
    api("/__ctl/mod/reports", { status: "all", q: q }).then(function (d) {
      if (seq !== suggestSeq) return;
      var reps = (d.reports || []).slice(0, 5);
      box.innerHTML = reps.length
        ? "<h5>通報</h5>" + reps.map(function (r) {
            var who = r.message && r.message.name ? r.message.name : "（投稿なし）";
            return '<a href="' + BASE + "/reports/detail?id=" + r.id + '"><span class="ic">' + icon(IC.flag, 18) + "</span>"
              + "<span>" + esc(who) + "（#" + r.id + "）<small>" + esc(r.reason || "") + " ・ " + esc((STATUS[r.status] || {}).label || r.status) + "</small></span></a>";
          }).join("")
        : '<div class="none">「' + esc(q) + "」に合う通報はありません</div>";
      box.classList.add("show");
    }).catch(function () {
      if (seq !== suggestSeq) return;
      box.innerHTML = '<div class="none">検索できませんでした</div>';
      box.classList.add("show");
    });
  }, 300);
}

/* ---------- 共通パーツ ---------- */
function chipRow(elId, items, active, attr, counts) {
  var el = document.getElementById(elId); if (!el) return;
  el.innerHTML = items.map(function (it) {
    var n = counts ? counts(it) : null;
    return '<button type="button" class="fchip" data-' + attr + '="' + esc(it) + '" aria-pressed="' + (active === it) + '">'
      + '<span class="check">' + CHECK.replace('width="18" height="18"', 'width="15" height="15"') + "</span>"
      + esc(it) + (n === null ? "" : '<span class="n">' + n + "</span>") + "</button>";
  }).join("");
}
function assigneeHtml(r) {
  if (!r.assignee) return '<span class="assignee">担当なし</span>';
  return '<span class="assignee"><span class="mini" style="background:' + avaColor(r.assigneeAccountId || r.assignee) + '">'
    + esc(initial(r.assignee)) + "</span>" + esc(r.assignee) + " が担当</span>";
}
function reportCard(r, pick, picked) {
  var msg = r.message;
  var who = msg && msg.name ? msg.name : "（投稿なし）";
  var body = r.details || (msg && !msg.deleted ? msg.text : "");
  var targetLine = "";
  if (!msg) targetLine = "対象投稿は見つかりません（削除されたか、保存期間を過ぎています）";
  else if (msg.deleted) targetLine = "対象投稿は削除済みです";
  else if (r.details) targetLine = "対象投稿：「" + (msg.text || (msg.hasMedia ? "（添付ファイル）" : "")) + "」";
  return '<a class="report" href="' + BASE + "/reports/detail?id=" + r.id + '" aria-label="通報 #' + r.id + ' の詳細を開く">'
    + (pick ? '<span class="pick"><button type="button" class="checkbox" role="checkbox" aria-checked="' + !!picked + '" data-pick="' + r.id + '" aria-label="#' + r.id + 'を選択">' + CHECK + "</button></span>" : "")
    + '<span class="head"><span class="ava" style="background:' + avaColor(msg ? msg.authorId : r.id) + '">' + esc(initial(who)) + "</span>"
    + '<span><span class="name">' + esc(who) + "</span>"
    + '<span class="meta" style="display:block">' + esc(r.roomId || "") + " ・ " + esc(relTime(r.createdAt)) + " ・ #" + r.id + "</span></span></span>"
    + '<span class="chips">'
    + (r.reason ? '<span class="chip warn">' + esc(r.reason) + "</span>" : "")
    + '<span class="chip ' + ((STATUS[r.status] || {}).cls || "") + '">' + esc((STATUS[r.status] || {}).label || r.status) + "</span>"
    + (r.reportCount > 1 ? '<span class="chip">同じ投稿への通報 ' + r.reportCount + "件</span>" : "")
    + (r.stale ? '<span class="chip danger">24時間以上放置</span>' : "")
    + (Number(r.priority) >= 50 ? '<span class="chip danger">優先度 高</span>' : Number(r.priority) >= 25 ? '<span class="chip warn">優先度 中</span>' : "")
    + (msg && msg.hasMedia ? '<span class="chip">添付あり</span>' : "")
    + (msg && msg.deleted ? '<span class="chip">削除済み</span>' : "")
    + "</span>"
    + (body ? '<span class="body">' + esc(body) + "</span>" : '<span class="body empty">詳細の記入はありません</span>')
    + (targetLine ? '<span class="reason">' + esc(targetLine) + "</span>" : "")
    + '<span class="foot">' + assigneeHtml(r) + '<span class="spacer"></span>'
    + '<span class="chip">詳細を開く</span></span></a>';
}
function actionBtn(label, min, cls, act, opts) {
  opts = opts || {};
  var ok = can(min) && !opts.disabled;
  var title = "";
  if (!can(min)) title = tierOf(min).label + "以上で使えます";
  else if (opts.disabled && opts.disabledReason) title = opts.disabledReason;
  return '<button type="button" class="btn ' + cls + '" data-act="' + esc(act) + '"'
    + (ok ? "" : " disabled") + ' aria-disabled="' + (!ok) + '"'
    + (title ? ' title="' + esc(title) + '"' : "") + ">" + esc(label) + "</button>";
}
function skeletonHtml(rows) {
  var out = '<div class="skel-card" aria-hidden="true">';
  for (var i = 0; i < (rows || 4); i++) {
    out += '<div class="skel-row"><div class="skel skel-circle"></div>'
      + '<div style="flex:1;display:flex;flex-direction:column;gap:9px">'
      + '<div class="skel" style="height:15px;width:' + (62 - i * 7) + '%"></div>'
      + '<div class="skel" style="height:13px;width:' + (88 - i * 9) + '%"></div></div></div>';
  }
  return out + '</div><div class="loading-box"><svg class="spinner" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="20"></circle></svg><span>読み込んでいます…</span></div>';
}
function emptyHtml(text) {
  return '<div class="empty"><span class="ic">' + icon(IC.search, 28) + "</span>" + text + "</div>";
}
function logRowsHtml(list) {
  var dotCls = { "通報対応": "blue", "制限": "red", "Tier変更": "purple", "投稿削除": "green" };
  return list.map(function (l) {
    var kind = logKind(String(l.action || ""));
    var label = logLabel(String(l.action || ""));
    var target = String(l.target || "");
    var targetDisp = /^u_[a-f0-9]{20}$/.test(target) ? target.slice(0, 10) + "…" : target;
    var detail = String(l.detail || "");
    return '<div class="log-row"><div class="dot ' + (dotCls[kind] || "") + '">'
      + SHIELD.replace("<svg", '<svg width="18" height="18"') + "</div>"
      + '<div style="flex:1;min-width:0"><div class="what"><b>' + esc(l.actor || "—") + "</b> "
      + (Number(l.actor_tier) ? badge(Number(l.actor_tier)) : "") + " " + esc(label)
      + (target ? ' <span class="log-target" title="' + esc(target) + '">' + esc(targetDisp) + "</span>" : "")
      + (detail ? "（" + esc(detail) + "）" : "") + "</div>"
      + '<div class="when">' + esc(fmtDateTime(l.ts)) + "（" + esc(relTime(l.ts)) + "）</div></div>"
      + '<span class="chip tag">' + esc(kind) + "</span></div>";
  }).join("");
}
function visibleLogs(list) {
  /* Tier 810 の操作は adminログイン時のみ（サーバー側でも絞られるが二重に守る） */
  return (list || []).filter(function (l) { return isAdmin() || Number(l.actor_tier) < 810; });
}

/* ---------- ロック画面 / エラー画面 ---------- */
function lockedHtml() {
  var reason = (me && me.reason) || "";
  var detail = "";
  if (reason === "no_tier") {
    detail = '<p class="lead" style="margin-top:14px">ログイン中：<b>' + esc(me.name || "（表示名未設定）") + "</b>"
      + (me.publicId ? "（公開ID " + esc(me.publicId) + "）" : "")
      + "<br>このアカウントにはまだTierが付いていません。運営に付与を依頼してください。</p>";
  } else if (reason === "restricted") {
    detail = '<p class="lead" style="margin-top:14px">ログイン中：<b>' + esc(me.name || "（表示名未設定）") + "</b>"
      + "<br>利用制限（ミュート・ブロック）中はモデレーター権限を使えません。制限が終わってから開いてください。</p>";
  } else if (reason === "invalid_proof" || reason === "no_account") {
    detail = '<p class="lead" style="margin-top:14px">ログイン状態を確認できませんでした。チャットでログインし直してから、この画面を再読み込みしてください。</p>';
  } else if (authState === "not_logged_in" || reason === "no_proof") {
    detail = '<p class="lead" style="margin-top:14px">このブラウザではFoamiaアカウントにログインしていません。<br>チャットでログインしてから、この画面を再読み込みしてください。</p>';
  } else if (authState === "auth_error") {
    detail = '<p class="lead" style="margin-top:14px">ログイン確認でエラーになりました。通信環境を確認して再読み込みしてください。</p>';
  } else {
    detail = '<p class="lead" style="margin-top:14px">モデレーターの方は、チャットでログインしてから開いてください。<br>運営の方は /admin からログインしてください。</p>';
  }
  return '<section class="card locked-card"><div class="locked-ic">' + icon(IC.admin, 30) + "</div>"
    + "<h1>モデレーター専用です</h1>"
    + '<p class="lead">通報の内容は、Tier 1以上のモデレーターだけが確認できます。<br>一般ユーザーには表示されません。</p>'
    + detail
    + '<div class="actions" style="margin-top:24px;justify-content:center">'
    + '<a class="btn filled" href="/accounts/" data-foamia-login>ログインする</a>'
    + '<button type="button" class="btn outline" data-reload="1">再読み込み</button>'
    + '<a class="btn outline" href="/admin">/adminからログイン</a>'
    + '<a class="btn text" href="' + BASE + '/permissions">権限を見る</a></div></section>';
}
function errorHtml(message) {
  return '<section class="card locked-card"><div class="locked-ic error-ic">' + icon(IC.warn, 30) + "</div>"
    + "<h1>読み込めませんでした</h1>"
    + '<p class="lead">' + esc(message || "エラーが発生しました。") + "</p>"
    + '<div class="actions" style="margin-top:24px;justify-content:center">'
    + '<button type="button" class="btn filled" data-retry="1">' + icon(IC.refresh, 16) + "再試行</button>"
    + '<a class="btn outline" href="/c">チャットへ戻る</a></div></section>';
}
function isForbidden(err) { return err && (err.code === "moderator_required" || err.status === 403); }

/* ---------- 概要 ---------- */
function loadOverview() {
  return api("/__ctl/mod/overview").then(function (d) {
    var s = d.stats || {};
    openBadgeCount = Number(s.open || 0);
    renderChrome(PAGE);
    var upd = document.getElementById("updatedAt");
    if (upd) upd.textContent = "最終更新 " + fmtTime(Date.now());
    var week = d.week || [];
    var weekTotal = week.reduce(function (a, w) { return a + (Number(w.count) || 0); }, 0);
    var stats = [
      { ic: "red", icon: IC.flag, num: s.open, lbl: "未対応の通報", href: BASE + "/reports", delta: "エスカレーション中 <b class='bad'>" + (s.escalated || 0) + "件</b>" + (s.stale ? " ・ 24時間以上放置 <b class='bad'>" + s.stale + "件</b>" : "") },
      { ic: "purple", icon: IC.esc, num: s.escalated, lbl: "エスカレーション中", href: BASE + "/reports", delta: "上位Tierの対応待ち" },
      { ic: "green", icon: IC.done, num: s.done, lbl: "対応完了", href: BASE + "/reports", delta: "対応済み・却下" },
      { ic: "amber", icon: IC.block, num: s.restrictions, lbl: "制限中のユーザー", href: BASE + "/settings", delta: "ミュート・ブロック" + (s.expiringRestrictions ? " ・ 1時間以内に期限切れ <b>" + s.expiringRestrictions + "件</b>" : "") },
      { ic: "blue", icon: IC.people, num: s.moderators, lbl: "モデレーター", href: BASE + "/members", delta: "Tier 1〜3" },
      { ic: "sky", icon: IC.history, num: (d.mine ? d.mine.assigned : 0), lbl: "自分の担当（未対応）", href: BASE + "/reports", delta: d.mine && d.mine.stale ? "うち24時間以上放置 <b class='bad'>" + d.mine.stale + "件</b>" : "直近7日の通報は <b>" + weekTotal + "件</b>" }
    ];
    var el = document.getElementById("statGrid");
    if (el) el.innerHTML = stats.map(function (x) {
      return '<a class="stat" href="' + x.href + '"><span class="ic ' + x.ic + '">' + icon(x.icon) + "</span>"
        + '<span class="num">' + (Number(x.num) || 0) + '</span><span class="lbl">' + x.lbl + "</span>"
        + '<span class="delta">' + x.delta + "</span></a>";
    }).join("");
    var bars = document.getElementById("weekBars");
    if (bars) {
      var max = Math.max(1, Math.max.apply(null, week.map(function (w) { return Number(w.count) || 0; })));
      bars.innerHTML = week.map(function (w, i) {
        var n = Number(w.count) || 0;
        return '<div class="bar-col"><div class="bar' + (i === week.length - 1 ? " hot" : "") + '" style="height:'
          + Math.max(3, Math.round(n / max * 100)) + '%"><span class="v">' + n + "</span></div>"
          + '<div class="day">' + esc(w.label) + "</div></div>";
      }).join("");
    }
    var prog = document.getElementById("doneProgress");
    if (prog) {
      var total = Number(s.total) || 0, done = Number(s.done) || 0;
      var pct = total ? Math.round(done / total * 100) : 0;
      prog.innerHTML = '<div class="progress green"><i style="width:' + pct + '%"></i></div>'
        + '<p class="sub" style="margin-top:10px">対応完了 ' + done + "件 / 受付 " + total + "件（" + pct + "%）</p>";
    }
    var act = document.getElementById("recentActivity");
    if (act) {
      var recent = visibleLogs(d.recent).slice(0, 5);
      act.innerHTML = recent.length ? logRowsHtml(recent)
        : '<div class="empty" style="margin-top:8px">まだ操作ログはありません。</div>';
    }
    var urgent = document.getElementById("urgentList");
    if (urgent) {
      var list = d.urgent || [];
      urgent.innerHTML = list.length ? list.map(function (r) { return reportCard(r, false); }).join("")
        : '<div class="empty">エスカレーション中・未対応の通報はありません。</div>';
    }
    var tierBox = document.getElementById("overviewTier");
    if (tierBox) {
      tierBox.innerHTML = '<div class="current-tier"><span>' + badge(myTier(), true) + "</span>"
        + '<div class="who"><b>' + esc(myDisplayName()) + "</b>（" + esc(tierOf(myTier()).name) + "）</div>"
        + '<div class="desc">' + esc(tierOf(myTier()).desc) + "</div>"
        + '<a class="btn tonal small" href="' + BASE + '/permissions">権限を見る</a></div>';
    }
    /* 統計・ルーム状況は別API。失敗しても概要全体は落とさずカード内に表示する */
    loadOverviewStats();
    loadOverviewRooms();
  });
}
function miniErrorHtml(message) {
  return '<p class="mini-error">' + esc(message) + "</p>";
}
function fmtHours(h) {
  if (h == null || isNaN(Number(h))) return "—";
  var v = Number(h);
  if (v < 1) return Math.max(1, Math.round(v * 60)) + "分";
  return (Math.round(v * 10) / 10) + "時間";
}
function rankRowsHtml(items, unit) {
  /* items: [{label, n, badgeHtml}] 上位順にそのまま表示する */
  if (!items.length) return '<p class="sub" style="margin-top:8px">まだデータがありません。</p>';
  var max = Math.max(1, Math.max.apply(null, items.map(function (x) { return Number(x.n) || 0; })));
  return '<div class="rank-list">' + items.map(function (x) {
    var n = Number(x.n) || 0;
    return '<div class="rank-row"><span class="rank-label">' + esc(x.label)
      + (x.badgeHtml ? " " + x.badgeHtml : "") + "</span>"
      + '<span class="rank-bar"><i style="width:' + Math.round(n / max * 100) + '%"></i></span>'
      + '<span class="rank-n">' + n + (unit || "件") + "</span></div>";
  }).join("") + "</div>";
}
function loadOverviewStats() {
  var el = document.getElementById("statsCardBody");
  if (!el || !can(1)) return;
  api("/__ctl/mod/stats", { days: 7 }).then(function (d) {
    var days = Number(d.days) || 7;
    var byReason = (d.byReason || []).slice(0, 5).map(function (x) {
      return { label: x.reason || "理由なし", n: x.n };
    });
    var byRoom = (d.byRoom || []).slice(0, 5).map(function (x) {
      return { label: x.roomId || "—", n: x.n };
    });
    var members = (d.members || []).slice(0, 8).map(function (x) {
      return { label: x.name || "—", n: x.handled, badgeHtml: Number(x.tier) > 0 ? badge(Number(x.tier)) : "" };
    });
    el.innerHTML =
      '<div class="kv" style="margin-top:16px">'
      + '<div class="cell"><div class="v">' + esc(fmtHours(d.avgResolutionHours)) + '</div><div class="k">平均対応時間</div></div>'
      + '<div class="cell"><div class="v">' + (Number(d.resolved) || 0) + '</div><div class="k">対応済み（直近' + days + '日）</div></div>'
      + '<div class="cell"><div class="v">' + (Number(d.dismissed) || 0) + '</div><div class="k">却下（直近' + days + '日）</div></div></div>'
      + '<p class="section-label" style="margin-top:22px">理由別（上位）</p>' + rankRowsHtml(byReason)
      + '<p class="section-label" style="margin-top:22px">ルーム別（上位）</p>' + rankRowsHtml(byRoom)
      + '<p class="section-label" style="margin-top:22px">メンバー別対応件数</p>' + rankRowsHtml(members);
  }).catch(function () {
    el.innerHTML = miniErrorHtml("統計を読み込めませんでした。更新ボタンで再試行してください。");
  });
}
function loadOverviewRooms() {
  var el = document.getElementById("roomsCardBody");
  if (!el || !can(1)) return;
  api("/__ctl/mod/rooms", {}).then(function (d) {
    var rooms = (d.rooms || []).slice().sort(function (a, b) {
      return (Number(b.openReports) || 0) - (Number(a.openReports) || 0)
        || (Number(b.messages24h) || 0) - (Number(a.messages24h) || 0);
    });
    if (!rooms.length) {
      el.innerHTML = '<p class="sub" style="margin-top:12px">ルームがありません。</p>';
      return;
    }
    el.innerHTML = '<div class="room-list">' + rooms.slice(0, 30).map(function (r) {
      var open = Number(r.openReports) || 0;
      return '<div class="room-row' + (open > 0 ? " room-hot" : "") + '">'
        + '<div class="room-main"><span class="room-name">' + esc(r.name || r.id || "—") + "</span>"
        + (r.name && r.id && r.name !== r.id ? '<span class="room-id">' + esc(r.id) + "</span>" : "")
        + (r.topic ? '<span class="room-topic">' + esc(r.topic) + "</span>" : "")
        + "</div>"
        + '<span class="chip' + (open > 0 ? " danger" : "") + '">未対応 ' + open + "件</span>"
        + (r.health === "hot" ? '<span class="chip danger">要注意</span>' : r.health === "warn" ? '<span class="chip warn">様子見</span>' : "")
        + '<span class="room-meta">7日で通報 ' + (Number(r.reports7d) || 0) + "件 ・ 24時間の投稿者 " + (Number(r.authors24h) || 0) + "人</span>"
        + '<span class="room-meta">24時間で ' + (Number(r.messages24h) || 0) + "件の投稿</span>"
        + '<span class="room-meta">最終投稿 ' + (r.lastMessageAt ? esc(relTime(r.lastMessageAt)) : "—") + "</span>"
        + (Number(r.slowModeSec) > 0 ? '<span class="chip">スローモード ' + Number(r.slowModeSec) + "秒</span>" : "")
        + "</div>";
    }).join("") + "</div>"
      + (rooms.length > 30 ? '<p class="sub" style="margin-top:10px">未対応が多い順に30ルームまで表示しています（全' + rooms.length + "ルーム）。</p>" : "");
  }).catch(function () {
    el.innerHTML = miniErrorHtml("ルームの状況を読み込めませんでした。更新ボタンで再試行してください。");
  });
}

/* ---------- 通報一覧 ---------- */
var rp = { tab: "all", q: "", sort: "priority", filter: "", reason: "", picked: {}, reports: [], loaded: false, focusIdx: -1 };
var RP_FILTERS = [
  { id: "", label: "すべて" }, { id: "mine", label: "自分の担当" }, { id: "unassigned", label: "担当なし" }
];
var RP_TABS = [
  { id: "all", label: "すべて" }, { id: "open", label: "未対応" }, { id: "check", label: "確認中" },
  { id: "esc", label: "エスカレーション中" }, { id: "done", label: "対応済み" }
];
function loadReports() {
  /* 状態別に取得する。最新N件だけだと古い未対応がキューから消える (M8)。 */
  var body = { status: rp.tab, q: rp.q };
  if (rp.filter === "mine" || rp.filter === "unassigned") body.filter = rp.filter;
  if (rp.reason) body.reason = rp.reason;
  return api("/__ctl/mod/reports", body).then(function (d) {
    rp.reports = d.reports || [];
    rp.loaded = true;
    if (rp.tab === "open") openBadgeCount = rp.reports.length;
    renderChrome(PAGE);
    renderReports();
  });
}
function renderReports() {
  var ra = document.getElementById("resolveAllBtn"); if (ra) ra.hidden = !can(3);
  var chips = document.getElementById("reportFilterChips");
  if (chips) {
    chips.innerHTML = RP_FILTERS.map(function (f) {
      return '<button type="button" class="fchip" data-rp-filter="' + f.id + '" aria-pressed="' + (rp.filter === f.id) + '">'
        + '<span class="check">' + CHECK.replace('width="18" height="18"', 'width="15" height="15"') + "</span>"
        + f.label + "</button>";
    }).join("");
  }
  var tabs = document.getElementById("reportTabs");
  if (tabs) {
    tabs.innerHTML = RP_TABS.map(function (t) {
      var c = t.id === rp.tab ? rp.reports.length : "";
      return '<button type="button" role="tab" data-tab="' + t.id + '" aria-selected="' + (rp.tab === t.id) + '">'
        + t.label + '<span class="n">' + c + "</span></button>";
    }).join("");
  }
  var list = rp.reports.slice();
  list = list.slice().sort(function (a, b) {
    if (rp.sort === "priority") return (Number(b.priority) || 0) - (Number(a.priority) || 0) || a.createdAt - b.createdAt;
    if (rp.sort === "count") return (b.reportCount || 0) - (a.reportCount || 0) || b.createdAt - a.createdAt;
    if (rp.sort === "old") return a.createdAt - b.createdAt;
    return b.createdAt - a.createdAt;
  });
  rp.visibleIds = list.map(function (r) { return r.id; });
  var reasonSel = document.getElementById("reportReason");
  if (reasonSel) {
    var reasons = [];
    rp.reports.forEach(function (r) { if (r.reason && reasons.indexOf(r.reason) < 0) reasons.push(r.reason); });
    if (rp.reason && reasons.indexOf(rp.reason) < 0) reasons.push(rp.reason);
    reasonSel.innerHTML = '<option value="">理由: すべて</option>' + reasons.map(function (x) {
      return '<option value="' + esc(x) + '"' + (rp.reason === x ? " selected" : "") + ">" + esc(x) + "</option>";
    }).join("");
  }
  var cnt = document.getElementById("reportCount");
  if (cnt) {
    cnt.textContent = (rp.reports.length >= 100 ? "最新" + rp.reports.length + "件中 " : rp.reports.length + "件中 ")
      + list.length + "件を表示（未対応 " + openBadgeCount + "件）"
      + (rp.filter === "mine" ? " ・ 自分の担当のみ" : rp.filter === "unassigned" ? " ・ 担当なしのみ" : "")
      + (rp.q ? " ・ 「" + rp.q + "」で検索中" : "");
  }
  var grid = document.getElementById("reportGrid");
  if (grid) grid.innerHTML = list.map(function (r) { return reportCard(r, true, rp.picked[r.id]); }).join("");
  var empty = document.getElementById("reportEmpty");
  if (empty) empty.innerHTML = list.length ? ""
    : emptyHtml(rp.q ? "「" + esc(rp.q) + "」に合う通報はありません。<br>検索語を変えてみてください。"
                      : rp.filter === "mine" ? "自分が担当している通報はありません。"
                      : rp.filter === "unassigned" ? "担当の付いていない通報はありません。"
                      : "この状態の通報はありません。");
  renderBulk();
}
function renderBulk() {
  var bar = document.getElementById("bulkbar"); if (!bar) return;
  var ids = Object.keys(rp.picked).filter(function (k) { return rp.picked[k]; });
  bar.classList.toggle("show", ids.length > 0);
  var lbl = document.getElementById("bulkCount");
  if (lbl) lbl.textContent = ids.length + "件を選択中";
}
function reportAction(id, action, note) {
  return api("/__ctl/mod/reports/action", { id: Number(id), action: action, note: note || "" });
}
function bulkAction(act) {
  var ids = Object.keys(rp.picked).filter(function (k) { return rp.picked[k]; });
  if (!ids.length) return;
  var action = { assign: "assign", unassign: "unassign", escalate: "escalate", done: "resolve", dismiss: "dismiss", reopen: "reopen" }[act];
  if (!action) return;
  var labels = {
    assign: "担当に割り当てました", unassign: "担当を外しました",
    escalate: "エスカレーションしました", resolve: "対応済みにしました",
    dismiss: "却下しました", reopen: "未対応に戻しました"
  };
  /* 元に戻せるのは担当の付け外しだけ（bulk APIに reopen / deescalate は無い）。
     一括undoは元状態が変わる分だけ戻す。 */
  var prior = {};
  rp.reports.forEach(function (r) { prior[r.id] = r; });
  var undoIds = ids.filter(function (id) {
    var r = prior[id];
    if (!r) return false;
    if (act === "assign") return !r.assignee;
    if (act === "unassign") return isMine(r);
    return false;
  });
  var inverse = act === "assign" ? "unassign" : act === "unassign" ? "assign" : "";
  if ((act === "dismiss" || act === "reopen") && !can(2)) { snack("この操作には Tier 2 以上が必要です"); return; }
  loadbar(true);
  api("/__ctl/mod/reports/bulk-action", { ids: ids.map(Number), action: action }).then(function (d) {
    rp.picked = {};
    return loadReports().then(function () { return d; });
  }).then(function (d) {
    loadbar(false);
    var updated = Number(d.updated) || 0, skipped = Number(d.skipped) || 0;
    var msg = updated + "件を" + labels[action]
      + (skipped ? "（" + skipped + "件は対象外でした）" : "");
    snack(msg, inverse && undoIds.length && updated ? function () {
      loadbar(true);
      api("/__ctl/mod/reports/bulk-action", { ids: undoIds.map(Number), action: inverse })
        .then(loadReports)
        .then(function () { loadbar(false); snack("元に戻しました"); })
        .catch(function (e) { loadbar(false); snack("元に戻せませんでした: " + e.message); });
    } : null);
  }).catch(function (e) {
    loadbar(false);
    snack("操作に失敗しました: " + e.message);
    loadReports().catch(function () {});
  });
}

/* ---------- ユーザー詳細（通報詳細・設定の検索で共用、Tier 2以上） ---------- */
function restrictionText(restriction) {
  if (!restriction) return "なし";
  if (restriction.blocked) return "ブロック中";
  if (restriction.muteUntil && Number(restriction.muteUntil) > Date.now()) {
    return "ミュート中（" + fmtDateTime(Number(restriction.muteUntil)) + "まで）";
  }
  return "なし";
}
function userDetailHtml(d) {
  var u = (d && d.user) || {};
  var counts = (d && d.counts) || {};
  var posts = (d && d.recentPosts) || [];
  var reports = (d && d.reportHistory) || [];
  var history = visibleLogs((d && d.modHistory) || []);
  var places = (d && d.places) || [];
  var name = u.name || "（表示名未設定）";
  return '<div class="detail-target"><div class="ava" style="background:' + avaColor(u.authorId || name) + '">' + esc(initial(name)) + "</div>"
    + '<div style="flex:1;min-width:0"><div style="font-weight:600;font-size:17px">' + esc(name) + "</div>"
    + '<div style="color:var(--on-variant);font-size:13px;margin-top:2px">'
    + (u.publicId ? "公開ID " + esc(fmtPublicId(u.publicId)) : "公開ID —") + "</div></div>"
    + (Number(u.tier) > 0 ? badge(Number(u.tier)) : "") + "</div>"
    + '<div class="kv-rows" style="margin-top:8px">'
    + infoRow("現在の制限", restrictionText(u.restriction))
    + "</div>"
    + '<div class="kv" style="margin-top:12px">'
    + '<div class="cell"><div class="v">' + (Number(counts.posts) || 0) + '</div><div class="k">投稿数</div></div>'
    + '<div class="cell"><div class="v">' + (Number(counts.deletedPosts) || 0) + '</div><div class="k">削除済み投稿</div></div>'
    + '<div class="cell"><div class="v">' + (Number(counts.reportsAgainst) || 0) + '</div><div class="k">このユーザーへの通報</div></div></div>'
    + '<p class="section-label" style="margin-top:22px">直近の投稿</p>'
    + (posts.length ? '<div class="context">' + posts.slice(0, 8).map(function (p) {
        return '<div class="ctx' + (p.deleted ? " deleted-ctx" : "") + '">'
          + '<div class="who">' + esc(p.room || "—") + "<span>" + esc(relTime(p.ts))
          + (p.deleted ? " ・ 削除済み" : "") + (p.hasMedia ? " ・ 添付あり" : "") + "</span></div>"
          + (p.deleted ? "削除された投稿" : esc(p.text || (p.hasMedia ? "（添付ファイル）" : "（本文なし）"))) + "</div>";
      }).join("") + "</div>"
      : '<p class="sub">直近の投稿はありません。</p>')
    + '<p class="section-label" style="margin-top:22px">通報履歴</p>'
    + (reports.length ? '<div class="kv-rows">' + reports.slice(0, 8).map(function (r) {
        return '<div class="row"><span class="grow">#' + esc(r.id) + " " + esc(r.reason || "理由なし")
          + "<small>" + esc(r.roomId || "—") + " ・ " + esc(relTime(r.createdAt)) + "</small></span>"
          + '<span class="chip ' + ((STATUS[r.status] || {}).cls || "") + '">'
          + esc((STATUS[r.status] || {}).label || r.status || "") + "</span></div>";
      }).join("") + "</div>"
      : '<p class="sub">通報履歴はありません。</p>')
    + '<p class="section-label" style="margin-top:22px">措置履歴</p>'
    + (history.length ? '<div class="log">' + logRowsHtml(history.slice(0, 8)) + "</div>"
      : '<p class="sub">措置履歴はありません。</p>')
    + '<p class="section-label" style="margin-top:22px">所在</p>'
    + (places.length ? '<div class="kv-rows">' + places.map(function (pl) {
        return infoRow(pl.name || pl.room || "—", pl.lastSeen ? relTime(pl.lastSeen) : "—");
      }).join("") + "</div>"
      : '<p class="sub">直近の所在はありません。</p>');
}

/* ---------- 通報詳細 ---------- */
var detail = null; /* {report, context, history} */
var userDetailState = null; /* null | {loading:true} | {data} | {error} */
var detailTemplates = null; /* 定型文キャッシュ（メモ欄セレクト用） */
function detailId() {
  var id = Number(new URLSearchParams(location.search).get("id"));
  return id > 0 ? id : 0;
}
function loadDetail() {
  var id = detailId();
  if (!id) {
    var main = document.querySelector("main");
    if (main) main.innerHTML = errorHtml("通報が指定されていません。通報キューから開いてください。");
    return Promise.resolve();
  }
  return api("/__ctl/mod/reports/detail", { id: id }).then(function (d) {
    if (!detail || !detail.report || !d.report || detail.report.id !== d.report.id) userDetailState = null;
    detail = d;
    renderDetail();
  });
}
function isMine(r) {
  if (me && me.accountId && r.assigneeAccountId) return r.assigneeAccountId === me.accountId;
  return !!(r.assignee && me && r.assignee === me.name);
}
function renderDetail() {
  var r = detail.report, msg = r.message;
  document.title = "通報 #" + r.id + " | Foamia モデレーター";
  var crumb = document.getElementById("crumbId"); if (crumb) crumb.textContent = "#" + r.id;
  var who = msg && msg.name ? msg.name : "（投稿なし）";
  var main = document.getElementById("detailMain");
  if (main) main.innerHTML =
    '<div class="card"><div class="detail-target"><div class="ava" style="background:' + avaColor(msg ? msg.authorId : r.id) + '">' + esc(initial(who)) + "</div>"
    + '<div style="flex:1;min-width:0"><div style="font-weight:600;font-size:18px">' + esc(who) + "</div>"
    + '<div style="color:var(--on-variant);font-size:13px;margin-top:2px">' + esc(r.roomId || "") + " ・ 通報 " + esc(relTime(r.createdAt)) + "（" + esc(fmtDateTime(r.createdAt)) + "） ・ #" + r.id + "</div></div>"
    + '<span class="chip ' + ((STATUS[r.status] || {}).cls || "") + '">' + esc((STATUS[r.status] || {}).label || r.status) + "</span></div>"
    + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:16px;align-items:center">'
    + (r.reason ? '<span class="chip warn">' + esc(r.reason) + "</span>" : "")
    + (r.reportCount > 1 ? '<span class="chip">同じ投稿への通報 ' + r.reportCount + "件</span>" : "")
    + (r.stale ? '<span class="chip danger">24時間以上放置</span>' : "")
    + (detail.history && detail.history.repeat ? '<span class="chip danger">再発ユーザー（通報' + detail.history.reports + "件）</span>" : "")
    + (msg && msg.hasMedia ? '<span class="chip">添付あり</span>' : "")
    + (msg && msg.deleted ? '<span class="chip">対象投稿は削除済み</span>' : "")
    + assigneeHtml(r) + "</div>"
    + (r.details ? '<div class="context" style="margin-top:16px"><div class="ctx"><div class="who">通報の詳細</div>' + esc(r.details) + "</div></div>" : "")
    + "</div>"
    + '<section class="card"><h2>対象の投稿と前後の文脈</h2>'
    + '<p class="sub">対象投稿の前後10件の投稿です。</p>'
    + '<div class="context" style="margin-top:16px">'
    + (detail.context && detail.context.length
      ? detail.context.map(function (c) {
          return '<div class="ctx' + (c.target ? " target-post" : "") + (c.deleted ? " deleted-ctx" : "") + '">'
            + '<div class="who">' + esc(c.name || "名前なし") + "<span>" + esc(fmtTime(c.ts)) + (c.target ? " ・ 対象投稿" : "") + "</span></div>"
            + (c.deleted ? "削除された投稿" : esc(c.text || "（本文なし）")) + "</div>";
        }).join("")
      : '<div class="ctx deleted-ctx">' + (msg
          ? "前後の文脈を取得できませんでした。"
          : "対象投稿が見つからないため、文脈を表示できません。削除されたか、保存期間を過ぎている可能性があります。") + "</div>")
    + "</div></section>"
    + '<section class="card"><h2>対応メモ</h2>'
    + '<p class="sub">モデレーターだけが見られる引き継ぎメモです。</p>'
    + (can(1) ? '<div style="margin-top:14px"><label class="select-wrap">定型文'
      + '<select id="templateSelect" aria-label="定型文を選んでメモに挿入">'
      + '<option value="">定型文を選んで挿入…</option></select></label></div>' : "")
    + '<div class="text-field" style="margin-top:16px"><label for="noteArea">メモ（500文字まで）</label>'
    + '<textarea id="noteArea" rows="3" maxlength="500" placeholder="対応方針や引き継ぎを入力" ' + (can(1) ? "" : "disabled") + ">" + esc(r.note || "") + "</textarea></div>"
    + '<div class="actions" style="margin-top:14px;align-items:center">'
    + '<button type="button" class="btn tonal small" data-act="note-save"' + (can(1) ? "" : " disabled") + ">メモを保存</button>"
    + '<span class="note-count" id="noteCount">' + String(r.note || "").length + " / 500</span></div></section>"
    + '<section class="card"><h2>引き継ぎコメント</h2>'
    + '<p class="sub">時系列で残る引き継ぎです。モデレーターだけが見られます（90日で削除）。</p>'
    + '<div id="commentList" style="margin-top:14px"><p class="sub">読み込んでいます…</p></div>'
    + (can(1) ? '<div class="text-field" style="margin-top:14px"><label for="commentArea">コメント（500文字まで）</label>'
      + '<textarea id="commentArea" rows="2" maxlength="500" placeholder="確認したこと・次の担当への申し送り"></textarea></div>'
      + '<div class="actions" style="margin-top:12px"><button type="button" class="btn tonal small" data-act="comment-add">コメントを追加</button></div>' : "")
    + "</section>"
    + '<section class="card"><h2>対応</h2>'
    + '<p class="sub" style="margin-bottom:6px">いまは ' + esc(tierOf(myTier()).name) + " として操作します。"
    + (myTier() < 3 && !isAdmin() ? "押せない操作は上位Tierが必要です。" : "") + "</p>"
    + '<p class="section-label" style="margin-top:16px">通報の状態</p><div class="actions">'
    + (isMine(r) ? actionBtn("担当を外す", 1, "outline", "unassign") : actionBtn("自分が担当する", 1, "tonal", "assign"))
    + (r.status !== "done" ? actionBtn("対応済みにする", 1, "tonal", "resolve") : "")
    + (r.rawStatus !== "dismissed" ? actionBtn("却下する", 2, "outline", "dismiss") : "")
    + (r.status === "done" ? actionBtn("未対応に戻す", 2, "outline", "reopen") : "")
    + (r.escalated ? actionBtn("エスカレーションを解除", 2, "outline", "deescalate")
                   : actionBtn("エスカレーション", 1, "outline", "escalate"))
    + "</div>"
    + '<p class="section-label" style="margin-top:22px">投稿・ユーザーへの措置</p><div class="actions">'
    + actionBtn("投稿を削除", 2, "outline", "delete-post",
        { disabled: !msg || msg.deleted, disabledReason: msg ? "対象投稿は削除済みです" : "対象投稿がありません" })
    + actionBtn("ミュート（5分）", 2, "outline", "mute-5", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("ミュート（1時間）", 2, "outline", "mute-60", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("ミュート（1日）", 3, "outline", "mute-1440", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("ミュート（7日）", 3, "outline", "mute-10080", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("ミュート（30日）", 3, "outline", "mute-43200", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("ブロック", 3, "danger-tonal", "block", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("制限を解除", 3, "outline", "clear", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + "</div>"
    + '<p class="section-label" style="margin-top:22px">Tier 3 の重い操作</p><div class="actions">'
    + actionBtn("同一作者の投稿を一括削除", 3, "danger-tonal", "delete-by-author", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + actionBtn("この投稿をピン留め", 3, "outline", "pin-post", { disabled: !msg || msg.deleted, disabledReason: msg ? "対象投稿は削除済みです" : "対象投稿がありません" })
    + actionBtn("ピン留めを解除", 3, "outline", "unpin-post")
    + actionBtn("所在を確認", 2, "outline", "lookup-user", { disabled: !msg, disabledReason: "対象投稿がありません" })
    + "</div></section>";
  var side = document.getElementById("detailSide");
  if (side) {
    var h = detail.history;
    var restriction = "—";
    if (h) {
      if (h.blocked) restriction = "ブロック中";
      else if (h.muteUntil && h.muteUntil > Date.now()) restriction = "ミュート中（" + fmtTime(h.muteUntil) + "まで）";
      else restriction = "なし";
    }
    var rv = detail.review;
    var reviewHtml = rv
      ? '<section class="card"><h2>AI通報審査</h2><div class="kv-rows" style="margin-top:8px">'
        + infoRow("判定", { none: "問題なし", delete: "投稿削除", mute: "削除＋ミュート", escalate: "管理者対応", ask: "確認中" }[rv.decision] || (rv.status === "done" ? "完了" : "審査中"))
        + (rv.note ? infoRow("根拠", rv.note) : "")
        + "</div></section>"
      : "";
    side.innerHTML = reviewHtml +
      '<section class="card"><h2>対象ユーザーの履歴</h2>'
      + (h
        ? '<div class="kv" style="margin-top:16px">'
          + '<div class="cell"><div class="v">' + (Number(h.reports) || 0) + '</div><div class="k">この投稿者への通報</div></div>'
          + '<div class="cell"><div class="v" style="font-size:16px;padding-top:4px">' + esc(restriction) + '</div><div class="k">現在の制限</div></div>'
          + '<div class="cell"><div class="v">' + (Number(r.reportCount) || 1) + '</div><div class="k">同じ投稿への通報</div></div></div>'
        : '<p class="sub" style="margin-top:12px">対象投稿が見つからないため、履歴を表示できません。</p>')
      + (can(2) && msg && msg.authorId
        ? '<div class="actions" style="margin-top:16px">'
          + '<button type="button" class="btn tonal small" data-act="user-detail">ユーザー詳細</button></div>'
        : "")
      + "</section>"
      + (can(2) ? '<div id="userDetailBox">' + userDetailCardHtml() + "</div>" : "")
      + '<section class="card"><h2>通報の情報</h2><div class="kv-rows" style="margin-top:8px">'
      + infoRow("通報番号", "#" + r.id)
      + infoRow("ルーム", r.roomId || "—")
      + infoRow("受付", fmtDateTime(r.createdAt))
      + (r.resolvedAt ? infoRow("対応完了", fmtDateTime(r.resolvedAt)) : "")
      + infoRow("担当", r.assignee || "担当なし")
      + (msg && msg.publicId ? infoRow("投稿者の公開ID", fmtPublicId(msg.publicId)) : "")
      + "</div>"
      + '<div class="actions" style="margin-top:16px"><a class="btn outline small" href="' + BASE + '/reports">通報キューへ戻る</a></div>'
      + "</section>";
  }
  var noteArea = document.getElementById("noteArea");
  if (noteArea) noteArea.addEventListener("input", function () {
    var c = document.getElementById("noteCount");
    if (c) c.textContent = noteArea.value.length + " / 500";
  });
  loadTemplateSelect();
  loadComments();
}
function loadComments() {
  var box = document.getElementById("commentList");
  if (!box || !detail || !detail.report) return;
  api("/__ctl/mod/reports/comments", { action: "get", reportId: detail.report.id }).then(function (d) {
    var list = d.comments || [];
    box.innerHTML = list.length ? '<div class="context">' + list.map(function (c) {
      return '<div class="ctx"><div class="who">' + esc(c.name || "—")
        + (Number(c.tier) > 0 ? " " + badge(Number(c.tier)) : "")
        + "<span>" + esc(fmtDateTime(c.ts)) + "（" + esc(relTime(c.ts)) + "）</span></div>"
        + esc(c.body || "")
        + (c.canDelete ? '<div style="margin-top:8px"><button type="button" class="btn outline small" data-act="comment-delete" data-comment="' + esc(c.id) + '">削除</button></div>' : "")
        + "</div>";
    }).join("") + "</div>"
      : '<p class="sub">まだコメントはありません。</p>';
  }).catch(function (e) {
    box.innerHTML = miniErrorHtml("コメントを読み込めませんでした: " + e.message);
  });
}
function userDetailCardHtml() {
  if (!userDetailState) return "";
  var inner;
  if (userDetailState.loading) inner = '<p class="sub" style="margin-top:12px">読み込んでいます…</p>';
  else if (userDetailState.error) inner = miniErrorHtml("ユーザー詳細を読み込めませんでした: " + userDetailState.error);
  else inner = '<div style="margin-top:16px">' + userDetailHtml(userDetailState.data) + "</div>";
  return '<section class="card"><h2>ユーザー詳細</h2>' + inner + "</section>";
}
function paintUserDetail() {
  var box = document.getElementById("userDetailBox");
  if (box) box.innerHTML = userDetailCardHtml();
}
function loadTemplateSelect() {
  var sel = document.getElementById("templateSelect");
  if (!sel || !can(1)) return;
  var fill = function (templates) {
    detailTemplates = templates || [];
    sel.innerHTML = '<option value="">定型文を選んで挿入…</option>'
      + detailTemplates.map(function (t) {
        return '<option value="' + esc(t.id) + '">' + esc(t.title || "（無題）") + "</option>";
      }).join("");
    sel.disabled = !detailTemplates.length;
    if (!detailTemplates.length) {
      sel.innerHTML = '<option value="">定型文はまだありません</option>';
    }
  };
  if (detailTemplates) { fill(detailTemplates); return; }
  api("/__ctl/mod/templates", { action: "get" }).then(function (d) {
    fill(d.templates || []);
  }).catch(function () {
    sel.innerHTML = '<option value="">定型文を読み込めませんでした</option>';
    sel.disabled = true;
  });
}
function infoRow(k, v) {
  return '<div class="row"><span style="color:var(--on-variant)">' + esc(k) + '</span>'
    + '<span class="grow" style="text-align:right;font-weight:500">' + esc(v) + "</span></div>";
}
var DETAIL_CONFIRMS = {
  "delete-post": ["投稿を削除しますか？", "対象の投稿は「システムにより削除されました」と表示されます。", "削除する"],
  "mute-1440": ["1日ミュートしますか？", "対象ユーザーは1日間投稿できなくなります。", "ミュートする"],
  "mute-10080": ["7日ミュートしますか？", "対象ユーザーは7日間投稿できなくなります。", "ミュートする"],
  "mute-43200": ["30日ミュートしますか？", "対象ユーザーは30日間投稿できなくなります。", "ミュートする"],
  "delete-by-author": ["同一作者の投稿を一括削除しますか？", "この作者の投稿（最大200件）がシステム削除として表示されます。元に戻せません。", "一括削除する"],
  "block": ["ブロックしますか？", "対象ユーザーは無期限で利用できなくなります。制限回避など重い場合の措置です。", "ブロックする"],
  "dismiss": ["通報を却下しますか？", "対応不要として通報を閉じます。あとから未対応に戻せます。", "却下する"]
};
function doDetailAction(act, el) {
  var r = detail.report, msg = r.message;
  if (act === "comment-add") {
    var area = document.getElementById("commentArea");
    var text = area ? area.value.trim() : "";
    if (!text) { snack("コメントを入力してください"); return; }
    loadbar(true);
    api("/__ctl/mod/reports/comments", { action: "add", reportId: r.id, body: text }).then(function () {
      loadbar(false); snack("コメントを追加しました"); loadComments();
      if (area) area.value = "";
    }).catch(function (e) { loadbar(false); snack("操作に失敗しました: " + e.message); });
    return;
  }
  if (act === "comment-delete") {
    var cid = el ? Number(el.getAttribute("data-comment")) : 0;
    if (!cid) return;
    confirmDialog("コメントを削除しますか？", "この引き継ぎコメントを削除します。", function () {
      loadbar(true);
      api("/__ctl/mod/reports/comments", { action: "delete", reportId: r.id, commentId: cid }).then(function () {
        loadbar(false); snack("コメントを削除しました"); loadComments();
      }).catch(function (e) { loadbar(false); snack("操作に失敗しました: " + e.message); });
    }, "削除する");
    return;
  }
  if (act === "user-detail") {
    if (!can(2) || !msg || !msg.authorId) return;
    userDetailState = { loading: true };
    paintUserDetail();
    api("/__ctl/mod/users/detail", { authorId: msg.authorId }).then(function (d) {
      userDetailState = { data: d };
      paintUserDetail();
    }).catch(function (e) {
      userDetailState = { error: e.message };
      paintUserDetail();
    });
    return;
  }
  var done = function (message, undoAction) {
    return loadDetail().then(function () {
      loadbar(false);
      snack(message, undoAction ? function () {
        loadbar(true);
        reportAction(r.id, undoAction).then(loadDetail)
          .then(function () { loadbar(false); snack("元に戻しました"); })
          .catch(function (e) { loadbar(false); snack("元に戻せませんでした: " + e.message); });
      } : null);
    });
  };
  var fail = function (e) { loadbar(false); snack("操作に失敗しました: " + e.message); };
  loadbar(true);
  if (act === "note-save") {
    var note = (document.getElementById("noteArea") || {}).value || "";
    reportAction(r.id, "note", note).then(function () { return done("メモを保存しました"); }).catch(fail);
    return;
  }
  if (act === "delete-post") {
    api("/__ctl/mod/messages/delete", { roomId: r.roomId, messageId: r.messageId })
      .then(function () { return done("投稿を削除しました"); }).catch(fail);
    return;
  }
  if (act === "delete-by-author") {
    api("/__ctl/mod/messages/delete-by-author", { authorId: msg.authorId, roomId: "" })
      .then(function (d) { return done((d.deleted || 0) + "件の投稿を一括削除しました"); }).catch(fail);
    return;
  }
  if (act === "pin-post" || act === "unpin-post") {
    api("/__ctl/mod/rooms/pin", { roomId: r.roomId, messageId: r.messageId, action: act === "pin-post" ? "pin" : "unpin" })
      .then(function () { return done(act === "pin-post" ? "ピン留めしました" : "ピン留めを解除しました"); }).catch(fail);
    return;
  }
  if (act === "lookup-user") {
    api("/__ctl/mod/users/lookup", { authorId: msg.authorId }).then(function (d) {
      loadbar(false);
      var f = (d.found || [])[0];
      var places = f && f.places && f.places.length
        ? f.places.map(function (pl) { return pl.room + "（" + relTime(pl.lastSeen) + "）"; }).join("、")
        : "直近5分以内の所在はありません";
      snack("所在: " + places);
    }).catch(fail);
    return;
  }
  if (act.indexOf("mute-") === 0 || act === "block" || act === "clear") {
    var kind = act === "block" ? "block" : act === "clear" ? "clear" : "mute";
    var minutes = act.indexOf("mute-") === 0 ? Number(act.slice(5)) : undefined;
    var label = kind === "block" ? "ブロックしました"
      : kind === "clear" ? "制限を解除しました"
      : "ミュートしました（" + (minutes >= 1440 ? (minutes / 1440) + "日" : minutes + "分") + "）";
    api("/__ctl/mod/restrictions/set", { authorId: msg.authorId, kind: kind, minutes: minutes })
      .then(function () { return done(label); }).catch(fail);
    return;
  }
  var labels = {
    assign: "担当に割り当てました", unassign: "担当を外しました",
    resolve: "対応済みにしました", dismiss: "却下しました", reopen: "未対応に戻しました",
    escalate: "エスカレーションしました", deescalate: "エスカレーションを解除しました"
  };
  /* 元に戻すは操作前の状態へ戻す。戻せない場合（他者の担当を上書き等）は出さない (L1)。 */
  var inverse = null;
  if (act === "assign" && !r.assigneeAccountId) inverse = "unassign";
  else if (act === "unassign" && isMine(r)) inverse = "assign";
  else if (act === "resolve" || act === "dismiss") inverse = "reopen";
  else if (act === "reopen") inverse = r.rawStatus === "dismissed" ? "dismiss" : "resolve";
  else if (act === "escalate") inverse = "deescalate";
  else if (act === "deescalate") inverse = "escalate";
  reportAction(r.id, act).then(function () { return done(labels[act] || "更新しました", inverse); }).catch(fail);
}

/* ---------- メンバー ---------- */
var mb = { filter: "すべて", q: "", sort: "tier", members: [] };
function loadMembers() {
  return api("/__ctl/mod/members").then(function (d) {
    mb.members = d.members || [];
    renderMembers();
  });
}
function renderMembers() {
  var filters = ["すべて", "Tier 3", "Tier 2", "Tier 1"];
  chipRow("rosterChips", filters, mb.filter, "roster-tier", function (f) {
    if (f === "すべて") return mb.members.length;
    var id = Number(f.replace("Tier ", ""));
    return mb.members.filter(function (p) { return Number(p.tier) === id; }).length;
  });
  var q = mb.q.toLowerCase();
  var list = mb.members.filter(function (p) {
    if (mb.filter.indexOf("Tier ") === 0 && Number(p.tier) !== Number(mb.filter.replace("Tier ", ""))) return false;
    if (q && (String(p.name) + " " + String(p.accountId)).toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
  list = list.slice().sort(function (a, b) {
    if (mb.sort === "name") return String(a.name).localeCompare(String(b.name), "ja");
    if (mb.sort === "handled") return (b.handled || 0) - (a.handled || 0);
    return Number(b.tier) - Number(a.tier) || (b.handled || 0) - (a.handled || 0);
  });
  var body = document.getElementById("memberRows");
  if (body) body.innerHTML = list.map(function (p) {
    var you = !!p.self || (me && me.accountId && p.accountId === me.accountId);
    return "<tr><td><div class=\"cell-person\"><span class=\"ava\" style=\"background:" + avaColor(p.accountId || p.name) + "\">"
      + esc(initial(p.name)) + "</span>"
      + '<span><span class="name">' + esc(p.name) + (you ? ' <span class="chip st-check">あなた</span>' : "") + "</span>"
      + (p.accountId ? '<span class="meta" style="display:block">' + esc(p.accountId) + "</span>" : "") + "</span></div></td>"
      + "<td>" + badge(Number(p.tier)) + "</td>"
      + "<td>" + esc(p.grantedAt ? fmtDateTime(p.grantedAt).slice(0, 10) : "—") + "</td>"
      + '<td class="c">' + (Number(p.handled) || 0) + "件</td></tr>";
  }).join("");
  var empty = document.getElementById("rosterEmpty");
  if (empty) empty.innerHTML = list.length ? ""
    : emptyHtml(mb.members.length ? "条件に合うメンバーはいません。"
      : "モデレーターはまだいません。<br>Tierの付与はadmin管理コンソールから行います。");
  var foot = document.getElementById("memberFoot");
  if (foot) foot.innerHTML = "<span>" + mb.members.length + "人中 " + list.length + "人を表示</span>";
  var lock = document.getElementById("memberLock");
  if (lock) lock.innerHTML = '<div class="lock-note" style="padding-top:16px">' + LOCK
    + "<span>Tierの付与・剥奪はadmin管理コンソールから行います。ここでは変更できません。</span>"
    + (isAdmin() ? '<a class="btn tonal small" href="/admin/console">管理コンソールを開く</a>' : "")
    + "</div>";
}

/* ---------- 操作ログ ---------- */
var lg = { filter: "すべて", q: "", logs: [] };
function loadLogs() {
  return api("/__ctl/mod/logs").then(function (d) {
    lg.logs = visibleLogs(d.logs);
    renderLogs();
    var btn = document.getElementById("exportCsv");
    if (btn) btn.disabled = !lg.logs.length;
  });
}
function filteredLogs() {
  var q = lg.q.toLowerCase();
  return lg.logs.filter(function (l) {
    if (lg.filter !== "すべて" && logKind(String(l.action || "")) !== lg.filter) return false;
    if (q) {
      var hay = (String(l.actor || "") + " " + logLabel(String(l.action || "")) + " "
        + String(l.target || "") + " " + String(l.detail || "")).toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  });
}
function renderLogs() {
  var kinds = ["すべて"].concat(["通報対応", "投稿削除", "制限", "運営", "Tier変更", "その他"].filter(function (k) {
    return lg.logs.some(function (l) { return logKind(String(l.action || "")) === k; });
  }));
  chipRow("logChips", kinds, lg.filter, "log-kind", function (k) {
    return k === "すべて" ? lg.logs.length
      : lg.logs.filter(function (l) { return logKind(String(l.action || "")) === k; }).length;
  });
  var list = filteredLogs();
  var el = document.getElementById("logList");
  if (el) el.innerHTML = logRowsHtml(list);
  var empty = document.getElementById("logEmpty");
  if (empty) empty.innerHTML = list.length ? ""
    : emptyHtml(lg.logs.length ? "条件に合うログはありません。" : "まだ操作ログはありません。");
  var cnt = document.getElementById("logCount");
  if (cnt) cnt.textContent = lg.logs.length + "件中 " + list.length + "件を表示（最新200件まで）";
}
function exportLogsCsv() {
  var list = filteredLogs();
  if (!list.length) { snack("書き出すログがありません"); return; }
  function cell(v) {
    var s = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; /* CSV数式注入対策 (admin/console と同じ基準) */
    return '"' + s.replace(/"/g, '""') + '"';
  }
  var lines = ["日時,実行者,Tier,操作,対象,詳細"];
  list.forEach(function (l) {
    lines.push([fmtDateTime(l.ts), l.actor || "", Number(l.actor_tier) || "",
      logLabel(String(l.action || "")), l.target || "", l.detail || ""].map(cell).join(","));
  });
  var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  var d = new Date();
  a.download = "foamia-mod-logs-" + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + ".csv";
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  snack(list.length + "件をCSVに書き出しました");
}

/* ---------- 権限 ---------- */
function renderPermissions(meError) {
  var note = document.getElementById("permNote");
  if (note) {
    note.innerHTML = meError
      ? '<div class="spec-note">' + icon(IC.warn, 18) + "<span>ログイン状態を確認できませんでした。表示は一般ユーザー向けです。"
        + ' <button type="button" class="btn text small" data-retry="1">再試行</button></span></div>'
      : isAdmin()
        ? '<div class="spec-note">' + icon(IC.admin, 18) + "<span>/adminログイン中のため、Tier 810（アドミン）も表示しています。一般ユーザーには通報の内容は表示されません。</span></div>"
        : "";
  }
  var cards = document.getElementById("tierCards");
  if (cards) cards.innerHTML = visibleTiers().map(function (t) {
    var current = me && myTier() === t.id;
    return '<div class="tier-card' + (current ? " current" : "") + '">'
      + "<div>" + badge(t.id, true) + "</div>"
      + '<div style="font-size:17px;font-weight:600">' + esc(t.name) + "</div>"
      + '<div class="desc">' + esc(t.desc) + "</div>"
      + '<div class="foot">' + (current ? '<span class="chip st-done">あなたのTier</span>' : "") + "</div></div>";
  }).join("");
  var cur = document.getElementById("currentTierBox");
  if (cur) {
    if (!me) {
      cur.innerHTML = '<span>' + badge(0, true) + '</span><div class="who"><b>ログイン状態を確認できませんでした</b></div>'
        + '<div class="desc">チャットでログインしているか確認して、再読み込みしてください。</div>';
    } else if (isGeneral()) {
      cur.innerHTML = '<span>' + badge(0, true) + '</span><div class="who"><b>' + esc(myDisplayName()) + "</b>（一般ユーザー）</div>"
        + '<div class="desc">モデレーター権限はありません。通報の内容は表示されません。</div>'
        + '<a class="btn tonal small" href="/c">チャットを開く</a>';
    } else {
      cur.innerHTML = '<span>' + badge(myTier(), true) + '</span><div class="who"><b>' + esc(myDisplayName()) + "</b>（" + esc(tierOf(myTier()).name) + "）</div>"
        + '<div class="desc">' + esc(tierOf(myTier()).desc) + "</div>";
    }
  }
  var cols = visibleTiers().slice(1);
  var head = document.getElementById("matrixHead");
  if (head) head.innerHTML = "<th>操作</th>" + cols.map(function (t) {
    return '<th class="c">' + badge(t.id) + "</th>";
  }).join("");
  var body = document.getElementById("matrixBody");
  if (body) {
    var html = "";
    PERM_GROUPS.forEach(function (g) {
      var perms = g.perms.filter(function (p) { return p.min !== 810 || isAdmin(); });
      if (!perms.length) return;
      html += '<tr class="group"><td colspan="' + (cols.length + 1) + '">' + esc(g.group) + "</td></tr>";
      perms.forEach(function (p) {
        html += '<tr' + (me && can(p.min) ? ' class="hl"' : "") + ">"
          + '<td><span class="op">' + esc(p.op) + "<small>" + esc(p.sub) + "</small></span></td>"
          + cols.map(function (t) {
            return '<td class="c">' + (t.id >= p.min
              ? '<span class="yes" aria-label="可能">' + CHECK + "</span>"
              : '<span class="no" aria-label="不可">—</span>') + "</td>";
          }).join("") + "</tr>";
      });
    });
    body.innerHTML = html;
  }
  renderChatExample();
}
function renderChatExample() {
  var prev = document.getElementById("chatPreview");
  if (!prev) return;
  var rows = [
    { name: "ゆき", tier: 1, time: "21:02", text: "通報ありがとうございます。確認しますね。" },
    { name: "はる", tier: 2, time: "21:03", text: "連投の投稿は削除しました。少し様子を見ます。" },
    { name: "れん", tier: 3, time: "21:05", text: "制限回避が続いたのでブロックしました。" }
  ];
  if (isAdmin()) rows.push({ name: "アドミン", tier: 810, time: "21:06", text: "対応ありがとうございます。" });
  rows.push({ name: "かい", tier: 0, time: "21:07", text: "ありがとうございます。助かりました。" });
  rows.push({ name: "システム", tier: -1, time: "21:08", text: "この投稿はシステムにより削除されました" });
  prev.innerHTML = rows.map(function (m) {
    return '<div class="msg"><div class="ava" style="background:' + avaColor(m.name) + '">' + esc(initial(m.name)) + "</div>"
      + '<div style="min-width:0"><div class="line"><span class="name">' + esc(m.name) + "</span>"
      + (m.tier > 0 ? badge(m.tier) : "")
      + '<span class="time">' + esc(m.time) + "</span></div>"
      + '<div class="text' + (m.tier === -1 ? " deleted" : "") + '">' + esc(m.text) + "</div></div></div>";
  }).join("");
}

/* ---------- 設定 ---------- */
function renderSettings() {
  var acct = document.getElementById("settingsAccount");
  if (acct) {
    acct.innerHTML = '<div class="kv-rows">'
      + infoRow("名前", myDisplayName())
      + (me && me.accountId ? infoRow("アカウントID", me.accountId) : "")
      + (me && me.publicId ? infoRow("公開ID", fmtPublicId(me.publicId)) : "")
      + '<div class="row"><span style="color:var(--on-variant)">Tier</span>'
      + '<span class="grow" style="text-align:right">' + badge(myTier()) + "</span></div>"
      + infoRow("/adminログイン", isAdmin() ? "ログイン中" : "していません")
      + "</div>"
      + '<p class="sub" style="margin-top:14px">Tierの付与・剥奪はadmin管理コンソールから行います。名前やアイコンの変更はチャットのプロフィールからできます。</p>'
      + '<div class="actions" style="margin-top:16px">'
      + '<a class="btn tonal small" href="/c">チャットを開く</a>'
      + (isAdmin() ? '<a class="btn outline small" href="/admin/console">管理コンソールを開く</a>' : "")
      + "</div>";
  }
  var disp = document.getElementById("settingsDisplay");
  if (disp) {
    var mode = themeMode();
    disp.innerHTML = '<p class="section-label">テーマ</p>'
      + [["system", "システム設定に合わせる"], ["light", "ライト"], ["dark", "ダーク"]].map(function (o) {
        return '<button type="button" class="radio-row" data-theme-mode="' + o[0] + '" role="radio" aria-checked="' + (mode === o[0]) + '">'
          + '<span class="radio" aria-hidden="true" aria-checked="' + (mode === o[0]) + '"></span><span>' + o[1] + "</span></button>";
      }).join("")
      + '<p class="sub" style="margin-top:14px">テーマはこの端末のブラウザにだけ保存されます。</p>';
  }
  renderSettingsSupport();
  renderSettingsOps();
  var links = document.getElementById("settingsLinks");
  if (links) {
    links.innerHTML = [
      [BASE + "/permissions", IC.shield, "権限を見る", "Tierごとにできる操作の一覧"],
      [BASE + "/logs", IC.history, "操作ログ", "モデレーターの対応の記録"],
      ["/c", IC.chat, "チャットを開く", "Foamia Chatへ戻る"]
    ].concat(isAdmin() ? [["/admin/console", IC.admin, "管理コンソール", "Tierの付与・剥奪と管理設定"]] : [])
    .map(function (l) {
      return '<a class="setting-row link-row" href="' + l[0] + '"><span class="ic">' + icon(l[1]) + "</span>"
        + '<span class="grow"><span class="t" style="display:block">' + l[2] + '</span><span class="d" style="display:block">' + l[3] + "</span></span>"
        + icon(IC.chevR, 20) + "</a>";
    }).join("");
  }
}


/* ---------- 設定: モデレーション支援（Tier 1以上） ---------- */
var supportState = {
  restrictions: null, restrictionsError: false,
  templates: null, templatesError: false,
  watch: null, watchError: false,
  editingTemplateId: null,
  userDetail: null, userDetailError: "", userDetailLoading: false,
  repeat: null, repeatError: false, watchHits: null, watchHitsWord: "",
  inflight: {}
};
function supportFetch(key, path, body, apply) {
  if (supportState.inflight[key]) return;
  supportState.inflight[key] = true;
  api(path, body).then(function (d) {
    supportState.inflight[key] = false;
    apply(d);
    renderSettingsSupport();
  }).catch(function () {
    supportState.inflight[key] = false;
    supportState[key + "Error"] = true;
    renderSettingsSupport();
  });
}
function fmtRemaining(ms) {
  var v = Number(ms);
  if (isNaN(v) || v <= 0) return "";
  if (v < 3600000) return "あと" + Math.max(1, Math.ceil(v / 60000)) + "分";
  if (v < 86400000) return "あと" + Math.ceil(v / 3600000) + "時間";
  return "あと" + Math.ceil(v / 86400000) + "日";
}
function supportSectionError(label, retryAct) {
  return miniErrorHtml(label + "を読み込めませんでした。")
    + '<div class="actions" style="margin-top:8px"><button type="button" class="btn outline small" data-support="' + retryAct + '">再読み込み</button></div>';
}
function renderSettingsSupport() {
  var card = document.getElementById("settingsSupportCard");
  var el = document.getElementById("settingsSupport");
  if (!card || !el) return;
  if (!can(1)) { card.hidden = true; el.innerHTML = ""; return; }
  card.hidden = false;
  /* 再描画で入力中の値を消さない */
  var keep = {};
  ["supTplTitle", "supTplBody", "supWatchWord", "supUserSearch"].forEach(function (id) {
    var e = document.getElementById(id);
    if (e) keep[id] = e.value;
  });
  var html = "";
  /* 利用制限の一覧（Tier 2以上、解除はTier 3のみ） */
  if (can(2)) {
    html += '<p class="section-label">利用制限の一覧</p>';
    if (supportState.restrictionsError) html += supportSectionError("利用制限の一覧", "retry-restrictions");
    else if (supportState.restrictions == null) html += '<p class="sub">読み込み中…</p>';
    else if (!supportState.restrictions.length) html += '<p class="sub">有効なミュート・ブロックはありません。</p>';
    else html += '<div class="kv-rows">' + supportState.restrictions.map(function (r) {
      var until = r.type === "block" ? "無期限"
        : (r.until ? fmtDateTime(r.until) + "まで" : "")
          + (fmtRemaining(r.remainingMs) ? "（" + fmtRemaining(r.remainingMs) + "）" : "");
      return '<div class="row"><span class="chip' + (r.type === "block" ? " danger" : " warn") + '">'
        + (r.type === "block" ? "ブロック" : "ミュート") + "</span>"
        + '<span class="grow">' + esc(r.name || "（表示名未設定）")
        + "<small>公開ID " + esc(fmtPublicId(r.publicId)) + (until ? " ・ " + esc(until) : "")
        + " ・ " + (Number(r.sourceTier) >= 810 ? "アドミンが設定" : Number(r.sourceTier) > 0 ? "Tier " + Number(r.sourceTier) + " が設定" : "自動対策/不明")
        + (r.expiringSoon ? " ・ まもなく期限切れ" : "") + "</small></span>"
        + (can(3) && r.type === "mute" && r.canClear !== false
          ? '<button type="button" class="btn outline small" data-support="adjust-restr" data-delta="60" data-author="' + esc(r.authorId) + '">+1時間</button>'
            + '<button type="button" class="btn outline small" data-support="adjust-restr" data-delta="1440" data-author="' + esc(r.authorId) + '">+1日</button>'
            + '<button type="button" class="btn outline small" data-support="adjust-restr" data-delta="-60" data-author="' + esc(r.authorId) + '">-1時間</button>' : "")
        + (can(3) ? '<button type="button" class="btn outline small" data-support="clear-restr" data-author="' + esc(r.authorId) + '"' + (r.canClear === false ? ' disabled title="アドミン（Tier 810）が掛けた制限はアドミンだけが解除できます"' : "") + ">解除</button>" : "")
        + "</div>";
    }).join("") + "</div>";
    if (supportState.restrictions == null && !supportState.restrictionsError) {
      supportFetch("restrictions", "/__ctl/mod/restrictions", {}, function (d) {
        supportState.restrictions = d.restrictions || [];
      });
    }
  }
  /* 定型文（一覧とコピーはTier 1以上、編集はTier 3） */
  html += '<p class="section-label" style="margin-top:26px">定型文</p>';
  if (supportState.templatesError) html += supportSectionError("定型文", "retry-templates");
  else if (supportState.templates == null) html += '<p class="sub">読み込み中…</p>';
  else if (!supportState.templates.length) html += '<p class="sub">定型文はまだありません。' + (can(3) ? "下のフォームから追加できます。" : "") + "</p>";
  else html += '<div class="kv-rows">' + supportState.templates.map(function (t) {
    return '<div class="row"><span class="grow">' + esc(t.title || "（無題）")
      + '<small class="tpl-preview">' + esc(t.body || "") + "</small></span>"
      + '<button type="button" class="btn outline small" data-support="copy-template" data-id="' + esc(t.id) + '">コピー</button>'
      + (can(3) ? '<button type="button" class="btn outline small" data-support="edit-template" data-id="' + esc(t.id) + '">編集</button>'
        + '<button type="button" class="btn outline small" data-support="delete-template" data-id="' + esc(t.id) + '">削除</button>' : "")
      + "</div>";
  }).join("") + "</div>";
  if (supportState.templates == null && !supportState.templatesError) {
    supportFetch("templates", "/__ctl/mod/templates", { action: "get" }, function (d) {
      supportState.templates = d.templates || [];
    });
  }
  if (can(3)) {
    var editing = supportState.editingTemplateId != null;
    html += opsInput("supTplTitle", editing ? "定型文のタイトル（編集中）" : "定型文のタイトル（新規）", "例: 連投への注意")
      + '<textarea id="supTplBody" rows="3" maxlength="500" style="width:100%;box-sizing:border-box;margin-top:10px;padding:10px 12px;border:1px solid var(--outline);border-radius:12px;background:var(--surface);color:inherit" placeholder="定型文の本文（500文字まで）"></textarea>'
      + '<div class="actions" style="margin-top:10px">'
      + '<button type="button" class="btn tonal small" data-support="save-template">' + (editing ? "定型文を保存" : "定型文を追加") + "</button>"
      + (editing ? '<button type="button" class="btn outline small" data-support="cancel-template">編集をやめる</button>' : "")
      + "</div>";
  }
  /* キーワード監視（一覧とヒット数はTier 1以上、編集はTier 3） */
  html += '<p class="section-label" style="margin-top:26px">キーワード監視</p>';
  if (supportState.watchError) html += supportSectionError("キーワード監視", "retry-watch");
  else if (supportState.watch == null) html += '<p class="sub">読み込み中…</p>';
  else if (!supportState.watch.length) html += '<p class="sub">監視中のキーワードはありません。' + (can(3) ? "下の欄から追加できます。" : "") + "</p>";
  else html += '<div class="kv-rows">' + supportState.watch.map(function (w) {
    var hits = Number(w.hits24h) || 0;
    return '<div class="row"><span class="grow">' + esc(w.word || "")
      + (w.createdBy ? "<small>追加: " + esc(w.createdBy) + "</small>" : "") + "</span>"
      + '<span class="chip' + (hits > 0 ? " warn" : "") + '">24時間で ' + hits + "件</span>"
      + (can(2) ? '<button type="button" class="btn outline small" data-support="watch-hits" data-word="' + esc(w.word) + '">ヒット投稿</button>' : "")
      + (can(3) ? '<button type="button" class="btn outline small" data-support="delete-watch" data-id="' + esc(w.id) + '">削除</button>' : "")
      + "</div>";
  }).join("") + "</div>";
  if (supportState.watch == null && !supportState.watchError) {
    supportFetch("watch", "/__ctl/mod/watch", { action: "get" }, function (d) {
      supportState.watch = d.words || [];
    });
  }
  if (supportState.watchHits) {
    html += '<p class="section-label" style="margin-top:18px">「' + esc(supportState.watchHitsWord) + "」のヒット投稿（直近7日）</p>"
      + (supportState.watchHits.length ? '<div class="context">' + supportState.watchHits.map(function (h) {
          return '<div class="ctx' + (h.deleted ? " deleted-ctx" : "") + '"><div class="who">' + esc(h.name || "名前なし")
            + "<span>" + esc(h.room || "") + " ・ " + esc(relTime(h.ts)) + (h.deleted ? " ・ 削除済み" : "") + "</span></div>"
            + (h.deleted ? "削除された投稿" : esc(h.text || "（本文なし）")) + "</div>";
        }).join("") + "</div>"
        : '<p class="sub">直近7日にヒットした投稿はありません。</p>');
  }
  if (can(3)) {
    html += opsInput("supWatchWord", "監視するキーワード", "投稿に含まれると数えます")
      + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-support="add-watch">キーワードを追加</button></div>';
  }
  /* 再発ユーザー一覧（Tier 2以上） */
  if (can(2)) {
    html += '<p class="section-label" style="margin-top:26px">再発ユーザー（直近90日）</p>';
    if (supportState.repeatError) html += supportSectionError("再発ユーザー一覧", "retry-repeat");
    else if (supportState.repeat == null) html += '<p class="sub">読み込み中…</p>';
    else if (!supportState.repeat.length) html += '<p class="sub">通報3件以上・措置2回以上のユーザーはいません。</p>';
    else html += '<div class="kv-rows">' + supportState.repeat.map(function (u) {
      return '<div class="row"><span class="grow">' + esc(u.name || "（表示名未設定）")
        + "<small>公開ID " + esc(fmtPublicId(u.publicId)) + " ・ 通報 " + (Number(u.reports) || 0) + "件（未対応 " + (Number(u.openReports) || 0) + "件）"
        + " ・ 措置 " + (Number(u.restrictions) || 0) + "回" + (u.currentlyRestricted ? " ・ 現在制限中" : "") + "</small></span>"
        + (Number(u.tier) > 0 ? badge(Number(u.tier)) : "")
        + '<button type="button" class="btn outline small" data-support="repeat-detail" data-author="' + esc(u.authorId) + '">詳細</button></div>';
    }).join("") + "</div>";
    if (supportState.repeat == null && !supportState.repeatError) {
      supportFetch("repeat", "/__ctl/mod/users/repeat", {}, function (d) {
        supportState.repeat = d.users || [];
      });
    }
  }
  /* ユーザー詳細検索（Tier 2以上） */
  if (can(2)) {
    html += '<p class="section-label" style="margin-top:26px">ユーザー詳細検索</p>'
      + opsInput("supUserSearch", "公開ID", "数字12桁（空白可）")
      + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-support="search-user">ユーザー詳細を表示</button></div>'
      + '<div id="supUserResult" style="margin-top:14px">'
      + (supportState.userDetailLoading ? '<p class="sub">読み込んでいます…</p>'
        : supportState.userDetailError ? miniErrorHtml(supportState.userDetailError)
        : supportState.userDetail ? userDetailHtml(supportState.userDetail) : "")
      + "</div>";
  }
  el.innerHTML = html;
  Object.keys(keep).forEach(function (id) {
    var e = document.getElementById(id);
    if (e) e.value = keep[id];
  });
}
function copyText(text, doneMsg) {
  var fallback = function () {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); snack(doneMsg); }
    catch (e) { snack("コピーできませんでした"); }
    ta.remove();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { snack(doneMsg); }, fallback);
  } else fallback();
}
function supportAction(act, el) {
  var val = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; };
  var fail = function (e) { loadbar(false); snack("操作に失敗しました: " + e.message); };
  if (act === "retry-restrictions") { supportState.restrictions = null; supportState.restrictionsError = false; renderSettingsSupport(); return; }
  if (act === "retry-templates") { supportState.templates = null; supportState.templatesError = false; renderSettingsSupport(); return; }
  if (act === "retry-watch") { supportState.watch = null; supportState.watchError = false; renderSettingsSupport(); return; }
  if (act === "retry-repeat") { supportState.repeat = null; supportState.repeatError = false; renderSettingsSupport(); return; }
  if (act === "adjust-restr") {
    if (!can(3)) return;
    loadbar(true);
    api("/__ctl/mod/restrictions/set", { authorId: el.getAttribute("data-author"), kind: "adjust", deltaMinutes: Number(el.getAttribute("data-delta")) || 0 }).then(function () {
      supportState.restrictions = null; loadbar(false); snack("ミュートの期限を調整しました"); renderSettingsSupport();
    }).catch(fail);
    return;
  }
  if (act === "watch-hits") {
    if (!can(2)) return;
    var word = el.getAttribute("data-word") || "";
    loadbar(true);
    api("/__ctl/mod/watch", { action: "hits", word: word }).then(function (d) {
      supportState.watchHits = d.hits || []; supportState.watchHitsWord = word;
      loadbar(false); renderSettingsSupport();
    }).catch(fail);
    return;
  }
  if (act === "repeat-detail") {
    if (!can(2)) return;
    supportState.userDetailLoading = true; supportState.userDetailError = ""; supportState.userDetail = null;
    renderSettingsSupport();
    api("/__ctl/mod/users/detail", { authorId: el.getAttribute("data-author") }).then(function (d) {
      supportState.userDetailLoading = false; supportState.userDetail = d; renderSettingsSupport();
    }).catch(function (e) {
      supportState.userDetailLoading = false; supportState.userDetailError = e.message; renderSettingsSupport();
    });
    return;
  }
  if (act === "clear-restr") {
    if (!can(3)) return;
    loadbar(true);
    api("/__ctl/mod/restrictions/set", { authorId: el.getAttribute("data-author"), kind: "clear" }).then(function () {
      supportState.restrictions = null; loadbar(false); snack("制限を解除しました"); renderSettingsSupport();
    }).catch(fail);
    return;
  }
  if (act === "copy-template") {
    var t = (supportState.templates || []).filter(function (x) { return String(x.id) === el.getAttribute("data-id"); })[0];
    if (t) copyText(String(t.body || ""), "定型文をコピーしました");
    return;
  }
  if (act === "edit-template") {
    if (!can(3)) return;
    var et = (supportState.templates || []).filter(function (x) { return String(x.id) === el.getAttribute("data-id"); })[0];
    if (!et) return;
    supportState.editingTemplateId = et.id;
    renderSettingsSupport();
    var title = document.getElementById("supTplTitle");
    var bodyEl = document.getElementById("supTplBody");
    if (title) title.value = et.title || "";
    if (bodyEl) bodyEl.value = et.body || "";
    if (title) title.focus();
    return;
  }
  if (act === "cancel-template") {
    supportState.editingTemplateId = null;
    renderSettingsSupport();
    var ct = document.getElementById("supTplTitle");
    var cb = document.getElementById("supTplBody");
    if (ct) ct.value = "";
    if (cb) cb.value = "";
    return;
  }
  if (act === "save-template") {
    if (!can(3)) return;
    var titleV = val("supTplTitle"), bodyV = val("supTplBody");
    if (!titleV || !bodyV) { snack("タイトルと本文を入力してください"); return; }
    var payload = { action: "set", title: titleV, body: bodyV };
    if (supportState.editingTemplateId != null) payload.id = supportState.editingTemplateId;
    loadbar(true);
    api("/__ctl/mod/templates", payload).then(function (d) {
      supportState.templates = d.templates || null;
      supportState.editingTemplateId = null;
      detailTemplates = null;
      loadbar(false); snack("定型文を保存しました"); renderSettingsSupport();
      var st = document.getElementById("supTplTitle");
      var sb = document.getElementById("supTplBody");
      if (st) st.value = "";
      if (sb) sb.value = "";
    }).catch(fail);
    return;
  }
  if (act === "delete-template") {
    if (!can(3)) return;
    var dt = (supportState.templates || []).filter(function (x) { return String(x.id) === el.getAttribute("data-id"); })[0];
    confirmDialog("定型文を削除しますか？", "「" + (dt ? dt.title || "（無題）" : "") + "」を削除します。", function () {
      loadbar(true);
      api("/__ctl/mod/templates", { action: "delete", id: dt ? dt.id : el.getAttribute("data-id") }).then(function (d) {
        supportState.templates = d.templates || null;
        if (dt && String(supportState.editingTemplateId) === String(dt.id)) supportState.editingTemplateId = null;
        detailTemplates = null;
        loadbar(false); snack("定型文を削除しました"); renderSettingsSupport();
      }).catch(fail);
    }, "削除する");
    return;
  }
  if (act === "add-watch") {
    if (!can(3)) return;
    var word = val("supWatchWord");
    if (!word) { snack("キーワードを入力してください"); return; }
    loadbar(true);
    api("/__ctl/mod/watch", { action: "add", word: word }).then(function (d) {
      supportState.watch = d.words || null;
      loadbar(false); snack("キーワード監視に追加しました"); renderSettingsSupport();
      var w = document.getElementById("supWatchWord");
      if (w) w.value = "";
    }).catch(fail);
    return;
  }
  if (act === "delete-watch") {
    if (!can(3)) return;
    var dw = (supportState.watch || []).filter(function (x) { return String(x.id) === el.getAttribute("data-id"); })[0];
    confirmDialog("キーワード監視を削除しますか？", "「" + (dw ? dw.word || "" : "") + "」の監視をやめます。", function () {
      loadbar(true);
      api("/__ctl/mod/watch", { action: "delete", id: dw ? dw.id : el.getAttribute("data-id") }).then(function (d) {
        supportState.watch = d.words || null;
        loadbar(false); snack("キーワード監視を削除しました"); renderSettingsSupport();
      }).catch(fail);
    }, "削除する");
    return;
  }
  if (act === "search-user") {
    if (!can(2)) return;
    var pid = val("supUserSearch").replace(/[\s-]/g, "");
    if (!pid) { snack("公開IDを入力してください"); return; }
    supportState.userDetail = null;
    supportState.userDetailError = "";
    supportState.userDetailLoading = true;
    renderSettingsSupport();
    api("/__ctl/mod/users/detail", { publicId: pid }).then(function (d) {
      supportState.userDetailLoading = false;
      supportState.userDetail = d;
      renderSettingsSupport();
    }).catch(function (e) {
      supportState.userDetailLoading = false;
      supportState.userDetailError = "ユーザー詳細を読み込めませんでした: " + e.message;
      renderSettingsSupport();
    });
    return;
  }
}

/* ---------- 設定: Tier 3 運用 ---------- */
var opsState = { modes: null, words: null, search: null };
function opsInput(id, label, ph, val) {
  return '<label style="display:block;margin-top:10px"><span class="section-label">' + label + '</span>'
    + '<input type="text" id="' + id + '" placeholder="' + esc(ph || "") + '" value="' + esc(val || "") + '" '
    + 'style="width:100%;box-sizing:border-box;margin-top:6px;padding:10px 12px;border:1px solid var(--outline);border-radius:12px;background:var(--surface);color:inherit"></label>';
}
function renderSettingsOps() {
  var card = document.getElementById("settingsOpsCard");
  var el = document.getElementById("settingsOps");
  if (!card || !el) return;
  if (!can(3)) { card.hidden = true; el.innerHTML = ""; return; }
  card.hidden = false;
  var m = opsState.modes;
  var modeBtn = function (key, label, on) {
    /* 非常ONはTier 3可、解除側とリニューアルは810のみ（サーバー側でも判定） */
    var locked = !isAdmin() && (key === "renewal" || on);
    return '<button type="button" class="btn ' + (on ? "danger-tonal" : "outline") + ' small" data-ops="mode-' + key + '" data-on="' + (on ? "1" : "0") + '"'
      + (locked ? ' disabled title="アドミン（Tier 810）だけが切り替えられます"' : "") + ">"
      + label + "：" + (m ? (on ? "オン（押すとオフ）" : "オフ（押すとオン）") : "読み込み中…") + "</button>";
  };
  var searchHtml = "";
  if (opsState.search) {
    searchHtml = opsState.search.length ? opsState.search.map(function (mm) {
      return '<div class="ctx" style="margin-top:8px"><div class="who">' + esc(mm.name || "名前なし")
        + "<span>" + esc(mm.room) + " ・ " + esc(fmtDateTime(mm.ts)) + "</span></div>"
        + (mm.deleted ? "削除された投稿" : esc(mm.text || "（本文なし）"))
        + (mm.deleted ? "" : ' <button type="button" class="btn outline small" data-ops="del-msg" data-room="' + esc(mm.room) + '" data-id="' + esc(mm.id) + '">削除</button>')
        + "</div>";
    }).join("") : '<p class="sub" style="margin-top:8px">見つかりませんでした。</p>';
  }
  el.innerHTML =
    '<p class="section-label">全体の切替</p><div class="actions" style="margin-top:8px">'
    + modeBtn("emergency", "非常制限モード", !!(m && m.emergency && m.emergency.enabled))
    + modeBtn("renewal", "リニューアル表示", !!(m && m.renewal && m.renewal.enabled))
    + "</div>"
    + '<p class="section-label" style="margin-top:22px">NGワード</p>'
    + '<p class="sub">Tier 3は1語ずつの追加・削除ができます。一覧の全置換はアドミン（Tier 810）だけです。</p>'
    + (opsState.words == null ? '<p class="sub" style="margin-top:10px">読み込み中…</p>'
      : opsState.words.length ? '<div class="kv-rows" style="margin-top:10px">' + opsState.words.map(function (w) {
          return '<div class="row"><span class="grow">' + esc(w) + "</span>"
            + '<button type="button" class="btn outline small" data-ops="remove-ngword" data-word="' + esc(w) + '">削除</button></div>';
        }).join("") + "</div>"
      : '<p class="sub" style="margin-top:10px">NGワードはまだありません。</p>')
    + opsInput("opsNgwordAdd", "追加するNGワード", "1語ずつ追加します")
    + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-ops="add-ngword">NGワードを追加</button></div>'
    + (isAdmin() ? '<textarea id="opsNgwords" rows="6" style="width:100%;box-sizing:border-box;margin-top:16px;padding:10px 12px;border:1px solid var(--outline);border-radius:12px;background:var(--surface);color:inherit" placeholder="読み込み中…">'
      + esc(opsState.words == null ? "" : opsState.words.join("\n")) + "</textarea>"
      + '<div class="actions" style="margin-top:10px"><button type="button" class="btn outline small" data-ops="save-ngwords">全置換で保存（Tier 810）</button></div>' : "")
    + '<p class="section-label" style="margin-top:22px">お知らせ投稿（Foamia 運営）</p>'
    + opsInput("opsAnnounceRoom", isAdmin() ? "配信先ルームID（空欄で全ルーム）" : "配信先ルームID（必須）", "例: general")
    + (isAdmin() ? "" : '<p class="sub" style="margin-top:6px">全ルームへのお知らせはアドミン（Tier 810）だけです。</p>')
    + '<textarea id="opsAnnounceText" rows="3" maxlength="600" style="width:100%;box-sizing:border-box;margin-top:10px;padding:10px 12px;border:1px solid var(--outline);border-radius:12px;background:var(--surface);color:inherit" placeholder="お知らせ本文（600文字まで）"></textarea>'
    + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-ops="announce">お知らせを投稿</button></div>'
    + '<p class="section-label" style="margin-top:22px">投稿検索</p>'
    + opsInput("opsSearchQ", "キーワード", "本文に含まれる言葉")
    + opsInput("opsSearchAuthor", "作者ID", "u_…（任意）")
    + opsInput("opsSearchRoom", "ルームID", "任意")
    + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-ops="search">検索</button></div>'
    + '<div id="opsSearchResults">' + searchHtml + "</div>"
    + '<p class="section-label" style="margin-top:22px">ルーム設定（カスタムルーム）</p>'
    + opsInput("opsRoomId", "ルームID", "")
    + opsInput("opsRoomSlow", "スローモード（秒、0で解除）", "例: 30")
    + opsInput("opsRoomTopic", "トピック（空欄なら変更なし）", "")
    + '<div class="actions" style="margin-top:10px"><button type="button" class="btn tonal small" data-ops="room-update">ルーム設定を保存</button></div>';
  if (!opsState.modes) api("/__ctl/mod/modes", { action: "get" }).then(function (d) { opsState.modes = d; renderSettingsOps(); }).catch(function () {});
  if (opsState.words == null) api("/__ctl/mod/ngwords", { action: "get" }).then(function (d) { opsState.words = d.words || []; renderSettingsOps(); }).catch(function () { opsState.words = []; });
}
function opsAction(act, el) {
  var val = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; };
  var fail = function (e) { loadbar(false); snack("操作に失敗しました: " + e.message); };
  if (act === "mode-emergency" || act === "mode-renewal") {
    var key = act === "mode-emergency" ? "emergency" : "renewal";
    var next = el.getAttribute("data-on") !== "1";
    var label = key === "emergency" ? "非常制限モード" : "リニューアル表示";
    confirmDialog(label + "を" + (next ? "オン" : "オフ") + "にしますか？",
      "全ユーザーに影響します。", function () {
        loadbar(true);
        var body = { action: "set" }; body[key] = next;
        api("/__ctl/mod/modes", body).then(function () {
          opsState.modes = null; loadbar(false); snack(label + "を" + (next ? "オン" : "オフ") + "にしました"); renderSettingsOps();
        }).catch(fail);
      }, next ? "オンにする" : "オフにする");
    return;
  }
  if (act === "add-ngword" || act === "remove-ngword") {
    var ngWord = act === "add-ngword" ? val("opsNgwordAdd") : (el.getAttribute("data-word") || "");
    if (!ngWord) { snack("NGワードを入力してください"); return; }
    var doNg = function () {
      loadbar(true);
      api("/__ctl/mod/ngwords", { action: act === "add-ngword" ? "add" : "remove", word: ngWord }).then(function (d) {
        opsState.words = d.words || []; loadbar(false);
        snack(act === "add-ngword" ? "NGワードを追加しました" : "NGワードを削除しました");
        renderSettingsOps();
      }).catch(fail);
    };
    if (act === "remove-ngword") confirmDialog("NGワードを削除しますか？", "「" + ngWord + "」を一覧から外します。", doNg, "削除する");
    else doNg();
    return;
  }
  if (act === "save-ngwords") {
    var words = val("opsNgwords").split(/\n/).map(function (w) { return w.trim(); }).filter(Boolean);
    confirmDialog("NGワードを保存しますか？", words.length + "件で全置換します。", function () {
      loadbar(true);
      api("/__ctl/mod/ngwords", { action: "set", words: words }).then(function (d) {
        opsState.words = words; loadbar(false); snack("NGワードを" + d.count + "件で保存しました");
      }).catch(fail);
    }, "保存する");
    return;
  }
  if (act === "announce") {
    var text = val("opsAnnounceText"), room = val("opsAnnounceRoom");
    if (!text) { snack("お知らせ本文を入力してください"); return; }
    if (!room && !isAdmin()) { snack("配信先ルームIDを入力してください（全ルームはTier 810だけです）"); return; }
    confirmDialog("お知らせを投稿しますか？", room ? "ルーム " + room + " へ投稿します。" : "全ルームへ投稿します。", function () {
      loadbar(true);
      api("/__ctl/mod/announce", room ? { text: text, roomId: room } : { text: text, target: "all" }).then(function (d) {
        loadbar(false); snack(d.sent + "ルームへお知らせを投稿しました");
        var t = document.getElementById("opsAnnounceText"); if (t) t.value = "";
      }).catch(fail);
    }, "投稿する");
    return;
  }
  if (act === "search") {
    loadbar(true);
    api("/__ctl/mod/messages/search", { q: val("opsSearchQ"), author: val("opsSearchAuthor"), room: val("opsSearchRoom"), limit: 50 }).then(function (d) {
      opsState.search = d.messages || []; loadbar(false); renderSettingsOps();
    }).catch(fail);
    return;
  }
  if (act === "del-msg") {
    confirmDialog("投稿を削除しますか？", "システム削除として表示されます。", function () {
      loadbar(true);
      api("/__ctl/mod/messages/delete", { roomId: el.getAttribute("data-room"), messageId: el.getAttribute("data-id") }).then(function () {
        loadbar(false); snack("投稿を削除しました"); opsAction("search", el);
      }).catch(fail);
    }, "削除する");
    return;
  }
  if (act === "room-update") {
    var id = val("opsRoomId");
    if (!id) { snack("ルームIDを入力してください"); return; }
    var body = { id: id };
    var slow = val("opsRoomSlow"); if (slow !== "") body.slowModeSec = Number(slow) || 0;
    var topic = val("opsRoomTopic"); if (topic !== "") body.topic = topic;
    loadbar(true);
    api("/__ctl/mod/rooms/update", body).then(function () { loadbar(false); snack("ルーム設定を保存しました"); }).catch(fail);
    return;
  }
  if (act === "resolve-all" || act === "dismiss-all") {
    var status = act === "resolve-all" ? "resolved" : "dismissed";
    confirmDialog("未対応の通報を一括で" + (status === "resolved" ? "対応済み" : "却下") + "にしますか？",
      isAdmin() ? "未対応の通報がすべて対象です。" : "エスカレーション中と他の担当の通報は対象外です。", function () {
        loadbar(true);
        api("/__ctl/mod/reports/resolve-all", { status: status }).then(function (d) {
          snack(d.updated + "件を一括で" + (status === "resolved" ? "対応済み" : "却下") + "にしました" + (d.skipped ? "（" + d.skipped + "件は対象外で残っています）" : ""));
          return loadReports();
        }).then(function () { loadbar(false); }).catch(fail);
      }, "実行する");
    return;
  }
}

/* ---------- ページ読み込み ---------- */
var PAGE = document.body.getAttribute("data-page") || "overview";
var pageLoaders = {
  overview: loadOverview,
  reports: loadReports,
  detail: loadDetail,
  members: loadMembers,
  logs: loadLogs,
  permissions: function () { renderPermissions(false); return Promise.resolve(); },
  settings: function () { renderSettings(); return Promise.resolve(); }
};
function showMainError(err) {
  var main = document.querySelector("main");
  if (!main) return;
  if (isForbidden(err)) {
    main.innerHTML = lockedHtml();
    document.title = "モデレーター専用 | Foamia モデレーター";
  } else {
    main.innerHTML = errorHtml(err && err.message);
  }
}
function loadPage() {
  var loader = pageLoaders[PAGE] || pageLoaders.overview;
  loadbar(true);
  return loader().then(function () { loadbar(false); }, function (err) {
    loadbar(false);
    showMainError(err);
  });
}
function init() {
  var main = document.querySelector("main");
  var originalMain = main ? main.innerHTML : "";
  renderChrome(PAGE);
  loadbar(true);
  if (main) main.innerHTML = skeletonHtml(4);
  api("/__ctl/mod/me").then(function (d) {
    me = { tier: Number(d.tier) || 0, admin: !!d.admin, accountId: d.accountId || "", name: d.name || "", publicId: d.publicId || "", reason: d.reason || "", restricted: !!d.restricted };
    /* Tier 810 は adminログイン時だけ。万一 admin でないのに 810 が来ても表示しない */
    if (me.tier >= 810 && !me.admin) me.tier = 3;
    renderChrome(PAGE);
    if (isGeneral() && PAGE !== "permissions") {
      if (main) main.innerHTML = lockedHtml();
      document.title = "モデレーター専用 | Foamia モデレーター";
      loadbar(false);
      return;
    }
    if (main) { main.innerHTML = originalMain; main.classList.add("fade-swap"); }
    bindPageInputs();
    loadPage();
  }).catch(function (err) {
    renderChrome(PAGE);
    if (PAGE === "permissions") {
      if (main) { main.innerHTML = originalMain; main.classList.add("fade-swap"); }
      renderPermissions(true);
    } else if (main) {
      main.innerHTML = errorHtml(err && err.message);
    }
    loadbar(false);
  });
}
document.addEventListener("click", function (ev) {
  var b = ev.target && ev.target.closest ? ev.target.closest("[data-reload]") : null;
  if (b) location.reload();
});
function bindPageInputs() {
  var reportSearch = document.getElementById("reportSearch");
  if (reportSearch) {
    var initialQ = new URLSearchParams(location.search).get("q") || "";
    if (initialQ) { rp.q = initialQ; reportSearch.value = initialQ; }
    var timer = null;
    reportSearch.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        rp.q = reportSearch.value.trim();
        rp.picked = {};
        loadbar(true);
        loadReports().then(function () { loadbar(false); }, function (err) { loadbar(false); showMainError(err); });
      }, 350);
    });
  }
  var sort = document.getElementById("reportSort");
  if (sort) sort.addEventListener("change", function () { rp.sort = sort.value; renderReports(); });
  var reasonSel = document.getElementById("reportReason");
  if (reasonSel) reasonSel.addEventListener("change", function () {
    rp.reason = reasonSel.value; rp.picked = {};
    loadbar(true);
    loadReports().then(function () { loadbar(false); }, function (e) { loadbar(false); snack("読み込みに失敗しました: " + e.message); });
  });
  var rosterSearch = document.getElementById("rosterSearch");
  if (rosterSearch) rosterSearch.addEventListener("input", function () { mb.q = rosterSearch.value.trim(); renderMembers(); });
  var memberSort = document.getElementById("memberSort");
  if (memberSort) memberSort.addEventListener("change", function () { mb.sort = memberSort.value; renderMembers(); });
  var logSearch = document.getElementById("logSearch");
  if (logSearch) logSearch.addEventListener("input", function () { lg.q = logSearch.value.trim(); renderLogs(); });
}

/* ---------- イベント ---------- */
document.addEventListener("click", function (ev) {
  /* 通報カード内の選択チェックボックスは、カードのリンク遷移より先に処理する */
  var pickBtn = ev.target.closest("[data-pick]");
  if (pickBtn) {
    ev.preventDefault(); ev.stopPropagation();
    var pickId = pickBtn.getAttribute("data-pick");
    rp.picked[pickId] = !rp.picked[pickId];
    pickBtn.setAttribute("aria-checked", String(!!rp.picked[pickId]));
    renderBulk();
    return;
  }
  var link = ev.target.closest('a[href^="' + BASE + '"]');
  if (link && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
    var href = link.getAttribute("href");
    if (href && href !== location.pathname) { ev.preventDefault(); navigate(href); return; }
  }
  if (!ev.target.closest(".menu-wrap")) {
    document.querySelectorAll(".menu.show").forEach(function (m) { m.classList.remove("show"); });
  }
  if (!ev.target.closest("#searchbar")) {
    var sug = document.getElementById("suggest");
    if (sug) sug.classList.remove("show");
  }
  var t = ev.target.closest("[data-retry],[data-refresh],[data-tab],[data-rp-filter],[data-roster-tier],[data-log-kind],[data-pick],[data-bulk],[data-act],[data-ops],[data-support],[data-theme-mode],#exportCsv");
  if (!t) return;
  if (t.hasAttribute("data-retry")) { loadbar(true); location.reload(); return; }
  if (t.hasAttribute("data-refresh")) {
    if (t.disabled) return;
    t.disabled = true;
    loadPage().then(function () { t.disabled = false; snack("最新の状態に更新しました"); });
    return;
  }
  if (t.id === "exportCsv") { exportLogsCsv(); return; }
  if (t.hasAttribute("data-bulk")) { bulkAction(t.getAttribute("data-bulk")); return; }
  if (t.hasAttribute("data-ops")) { if (!t.disabled) opsAction(t.getAttribute("data-ops"), t); return; }
  if (t.hasAttribute("data-support")) { if (!t.disabled) supportAction(t.getAttribute("data-support"), t); return; }
  if (t.hasAttribute("data-tab")) { rp.tab = t.getAttribute("data-tab"); rp.picked = {}; loadReports().catch(function (e) { snack("読み込みに失敗しました: " + e.message); }); return; }
  if (t.hasAttribute("data-rp-filter")) {
    rp.filter = t.getAttribute("data-rp-filter");
    rp.picked = {};
    loadbar(true);
    loadReports().then(function () { loadbar(false); }, function (e) { loadbar(false); snack("読み込みに失敗しました: " + e.message); });
    return;
  }
  if (t.hasAttribute("data-roster-tier")) { mb.filter = t.getAttribute("data-roster-tier"); renderMembers(); return; }
  if (t.hasAttribute("data-log-kind")) { lg.filter = t.getAttribute("data-log-kind"); renderLogs(); return; }
  if (t.hasAttribute("data-theme-mode")) {
    setThemeMode(t.getAttribute("data-theme-mode"));
    renderSettings();
    snack("テーマを変更しました");
    return;
  }
  if (t.hasAttribute("data-act")) {
    if (t.disabled) return;
    var act = t.getAttribute("data-act");
    var conf = DETAIL_CONFIRMS[act];
    if (conf) confirmDialog(conf[0], conf[1], function () { doDetailAction(act, t); }, conf[2]);
    else doDetailAction(act, t);
  }
});
document.addEventListener("change", function (ev) {
  if (ev.target && ev.target.id === "templateSelect") {
    var sel = ev.target;
    var t = (detailTemplates || []).filter(function (x) { return String(x.id) === sel.value; })[0];
    sel.value = "";
    if (!t) return;
    var noteArea = document.getElementById("noteArea");
    if (!noteArea) return;
    var cur = noteArea.value;
    var next = cur ? cur.replace(/\n?$/, "\n") + String(t.body || "") : String(t.body || "");
    noteArea.value = next.slice(0, 500);
    var c = document.getElementById("noteCount");
    if (c) c.textContent = noteArea.value.length + " / 500";
    noteArea.focus();
  }
});
document.addEventListener("keydown", function (ev) {
  /* 通報キュー: j/kで移動、xで選択、Enterで詳細、?でショートカット一覧 */
  if (PAGE === "reports" && !ev.metaKey && !ev.ctrlKey && !ev.altKey
      && !(ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName))) {
    var ids = rp.visibleIds || [];
    if (ev.key === "?") {
      ev.preventDefault();
      confirmDialog("キーボードショートカット", "j / k: 通報カードを移動\nx: 選択する／外す\nEnter: 詳細を開く\n/: 検索へ移動", function () {}, "閉じる");
      return;
    }
    if ((ev.key === "j" || ev.key === "k") && ids.length) {
      ev.preventDefault();
      rp.focusIdx = ev.key === "j"
        ? Math.min(ids.length - 1, rp.focusIdx + 1)
        : Math.max(0, rp.focusIdx - 1);
      var card = document.querySelector('#reportGrid a[href$="id=' + ids[rp.focusIdx] + '"]');
      if (card) { card.focus(); card.scrollIntoView({ block: "nearest" }); }
      return;
    }
    if (ev.key === "x" && rp.focusIdx >= 0 && ids[rp.focusIdx]) {
      ev.preventDefault();
      var pid = String(ids[rp.focusIdx]);
      rp.picked[pid] = !rp.picked[pid];
      renderReports();
      var card2 = document.querySelector('#reportGrid a[href$="id=' + pid + '"]');
      if (card2) card2.focus();
      return;
    }
  }
  if (ev.key === "Enter" && ev.target && (ev.target.id === "supWatchWord" || ev.target.id === "supUserSearch")) {
    ev.preventDefault();
    supportAction(ev.target.id === "supWatchWord" ? "add-watch" : "search-user", ev.target);
    return;
  }
  if (ev.key === "Escape") {
    closeDialog();
    document.querySelectorAll(".menu.show").forEach(function (m) { m.classList.remove("show"); });
    var d = document.getElementById("drawer"); if (d) d.classList.remove("open");
    var ds = document.getElementById("drawerScrim"); if (ds) ds.classList.remove("show");
  }
  if (ev.key === "/" && document.activeElement && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    var s = document.getElementById("globalSearch");
    if (s) { ev.preventDefault(); s.focus(); }
  }
});
document.addEventListener("pointerdown", function (ev) {
  var host = ev.target.closest(".btn,.fchip,.drawer a,.bottomnav a,.tabs button,.icon-btn,.avatar-btn,.menu a,.suggest a,.radio-row,.setting-row.link-row,.segmented button");
  if (!host || host.disabled) return;
  host.classList.add("ripple-host");
  var rect = host.getBoundingClientRect();
  var size = Math.max(rect.width, rect.height);
  var span = document.createElement("span");
  span.className = "ripple";
  span.style.width = span.style.height = size + "px";
  span.style.left = (ev.clientX - rect.left - size / 2) + "px";
  span.style.top = (ev.clientY - rect.top - size / 2) + "px";
  host.appendChild(span);
  setTimeout(function () { span.remove(); }, 600);
});
/* ダイアログ / スナックバー（クローム再描画後も効くよう委譲） */
document.addEventListener("click", function (ev) {
  if (ev.target.closest("#dialogCancel")) closeDialog();
  else if (ev.target.closest("#dialogOk")) { var fn = dialogFn; closeDialog(); if (fn) fn(); }
  else if (ev.target.closest("#scrim")) closeDialog();
  else if (ev.target.closest("#snackUndo")) {
    var undo = undoFn; undoFn = null;
    var el = document.getElementById("snackbar");
    if (el) el.classList.remove("show");
    if (undo) undo();
  }
});
if (window.matchMedia) {
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq.addEventListener) mq.addEventListener("change", function () { if (themeMode() === "system") applyTheme(); });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
