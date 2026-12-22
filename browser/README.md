# Foamia Browser (/browser)

ブラウザ内で動く軽量ブラウザ。エンジンは tinybrowser（`@tinybrowser/wasm`
0.0.26、MIT、Blitz＋Stylo＋html5ever＋QuickJS-ng の WASM コンポーネント）。
2026-12-21 に旧 NetSurf 版（Tiny Core Linux + v86 キオスク）から差し替えた。
旧版資産は `~/workspace/foamia-browser-netsurf-backup/` に退避（戻し方もそこ）。

## 構成

- `index.html` — UI（タブ、アドレスバー、ブックマーク、起動画面、情報モーダル）
- `app.js` — エンジン制御のバンドル（ソースは
  `~/workspace/tinybrowser-prototype/src/main.js`、再ビルド手順はその冒頭）
- `wasm/tinybrowser.core*.wasm` — エンジン本体（core が約16MB）
- `fonts/noto-sans-jp.woff2` — 日本語フォントのサブセット（約1.1MB、無いと日本語が消える）
- `LICENSES.txt` — tinybrowser MIT / NOTICE、Noto Sans JP OFL 1.1

パスはすべて `/browser/` 配下の絶対パス。`/browser` でも `/browser/` でも開ける。

## ネット方式

エンジン自体はソケットを持たず、ホストが渡す `fetch` で全HTTP取得を行う。

- 同一オリジン（Foamia自身のページ）は直接fetch（credentialsなし）。
  ミラー面（foamia.pages.dev 等）で絶対URLの自サイトリンクを踏んだ場合は
  現在のオリジンへ書き換えて直接取得する（中継は自ドメインを拒否するため）。
- それ以外は中継Worker `https://foamia-browser-hop.stpr.workers.dev/hop` へ
  POST `{url,method,headers,bodyB64}` し、`{status,statusText,headers,bodyB64}`
  を受け取る。Cookie / Authorization ヘッダーは送る前に除去するので
  ログインは維持されない。
- WebSocketは中継を迂回して利用者のIPから直接つながるため無効化している。

## 表示範囲

Wikipedia・NHK・公式サイトなど静的〜中程度のサイトはかなり正確に表示できる。
YouTube・GitHub・Google検索など動画／重いSPAは表示できないため、既知の
ドメインは警告バナー＋「通常のタブで開く」を出す（「それでも表示を試す」も可）。
アドレスバーの検索語は DuckDuckGo Lite（lite.duckduckgo.com）で検索する
（2026-12-21実測: DDG html版より速く安定、Bingはタイムアウト、
MojeekはCaptcha、Yahoo!検索も表示可だが重い）。
新規タブの開始ページは現在のオリジンのトップ（Foamiaトップ）。

描画は常時再描画せず、読み込み中・入力／スクロール／ナビゲーション／
リサイズ直後だけ連続描画し、それ以外は1fpsの心拍描画（ページ内アニメーション用）。
内部解像度は表示サイズ追従（devicePixelRatio最大1.5倍）でFHD級が上限。

## キャッシュ

`firebase.json` と `public/_headers`（Pages用）で、`/browser` と
`/browser/index.html` は no-cache、`app.js` は1日（86400秒）、
`wasm/*` / `fonts/*` は1週間（604800秒）。ファイル名固定のため、更新は
その分遅れて届く端末があり得る。急ぐ更新はファイル名かクエリを変えること。
Pages用 `_headers` の正本はこの `public/_headers` で、デプロイ時に
`~/workspace/foamia_vercel/pages_src/` 側へ同期する。
