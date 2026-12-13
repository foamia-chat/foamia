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
