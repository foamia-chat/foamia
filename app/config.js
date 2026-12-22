/* Foamia Chat Firebase Hosting 版の設定 (編集してデプロイしてください)
 * FOAMIA_CHAT_WORKER_BASE: チャット/D1/AIを提供する Cloudflare Worker の絶対URL (https://...)。
 *   例: 'https://foamia-ai.stpr.workers.dev' (ai-worker.js のデプロイ先)
 *   Firebase Hosting は Worker へのプロキシ/WebSocket中継ができないため、
 *   '/worker' のような相対パスは使えません。必ず https:// から始めてください。
 *   Worker 側の CORS で、このサイトのオリジンを許可する必要があります。
 */
window.FOAMIA_CHAT_WORKER_BASE = 'https://foamia-ai.stpr.workers.dev';

/* 制御API (ルーム作成・通報・NGワード) の URL。worker/ をデプロイした Cloudflare Worker (D1) を指定します。
 * 未指定の場合は FOAMIA_CHAT_WORKER_BASE に制御API が同居しているものとして扱います。 */
// window.FOAMIA_CTL_BASE = 'https://foamia-ctl.example.workers.dev';

/* Cloudflare Turnstile の sitekey (reCAPTCHAが表示されない場合のフォールバック確認用)。
 * Cloudflare ダッシュボード → Turnstile でサイトを追加して取得した sitekey を設定してください。
 * Worker 側には対応するシークレットを環境変数 TURNSTILE_SECRET として設定します。
 * 未設定('')の場合は「表示されない場合はこちら」のリンク自体が表示されません(再読み込み案内のみ)。 */
window.FOAMIA_TURNSTILE_SITE_KEY = '';


/* Worker直結がフィルタリング等で失敗したときだけ使うGAS中継のexec URL。
 * GAS版ウェブアプリのURL(https://script.google.com/macros/s/.../exec)を設定すると、
 * 直接接続できない環境でのみGAS経由でWorkerへ中継します。空なら中継しません。
 * (GAS版自体はgoogle.script.run経由で中継するため、この設定は不要です) */
window.FOAMIA_GAS_RELAY_URL = 'https://script.google.com/macros/s/AKfycbzLwwNOoDVUy9pHXfn_W7Ttl_FEQ7zi8v7fJbLy0IfVkUmdAVcPoF3RkxXkEnBQNUbkXA/exec';
