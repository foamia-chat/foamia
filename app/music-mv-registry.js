/* Foamia Chat 音楽フル再生の対象確認（サーバー側Pages）
 *
 * フル再生できるかどうかは、クライアントに埋め込んだリストではなく、
 * サーバー側（Cloudflare Pages: foamia.pages.dev）に置いた登録リスト
 * /app/music-full-registry.json を取得して確認します。
 * 標準音質では、登録された曲だけYouTube公式埋め込み（youtube-nocookie）で
 * フル再生できます。フルスクリーンでは動画は表示せず、ジャケット画像と
 * 独自の操作UIを前面に表示します。チャットルーム（フルスクリーンを閉じて
 * いる間）では普通の埋め込みを右下に小さく表示します。
 * 埋め込み再生に失敗した時だけ、Apple Musicプレビューへフォールバックします。
 * 高音質（Spotify）ではこのリストは使わず、Spotify公式埋め込みで再生します
 * （ログイン時はフル再生、未ログイン時は30秒プレビュー）。
 *
 * 曲を追加するときは、サーバー側の music-full-registry.json の
 * tracks に1件足してPagesへデプロイしてください:
 *   { "title": "曲名", "artist": "アーティスト名", "youtubeId": "動画ID" }
 * - title / artist は音楽検索（iTunes）で表示される表記に合わせてください。
 *   表記ゆれがある場合は aliases に別表記を足せます。
 * - youtubeId は YouTube URL の v= の後ろ（11文字）です。
 * - 公式Topic/Art Track・公式チャンネルの動画だけを登録してください。
 */
(function () {
  var PAGES_URL = "https://foamia.pages.dev/app/music-full-registry.json";
  window.FOAMIA_MUSIC_MV_REGISTRY = [];
  window.__fmMvRegistryUrl = PAGES_URL;
  function apply(data) {
    var tracks = data && Array.isArray(data.tracks) ? data.tracks : (Array.isArray(data) ? data : []);
    window.FOAMIA_MUSIC_MV_REGISTRY = tracks.filter(function (e) {
      return e && typeof e.title === "string" && typeof e.artist === "string" &&
        /^[A-Za-z0-9_-]{11}$/.test(String(e.youtubeId || ""));
    });
    try { window.dispatchEvent(new CustomEvent("foamia:music-full-registry")); } catch (e) {}
    return window.FOAMIA_MUSIC_MV_REGISTRY;
  }
  function load(url) {
    return fetch(url, { cache: "no-cache", credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error("registry " + r.status);
      return r.json();
    }).then(apply);
  }
  if (typeof fetch !== "function") { window.__fmMvRegistryPromise = Promise.resolve([]); return; }
  /* まずPages側のリストで確認し、届かない時だけ同一オリジンの同じファイルへ */
  window.__fmMvRegistryPromise = load(PAGES_URL).catch(function () {
    return load("/app/music-full-registry.json");
  }).catch(function () { return window.FOAMIA_MUSIC_MV_REGISTRY; });
})();
