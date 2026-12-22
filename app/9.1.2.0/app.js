/* Foamia Chat 9.0.0.0 — メジャーリリース。Liquid Glass（ガラス）デザインをベータ版から標準デザインへ昇格（既定でオン。設定→表示でいつでも従来の見た目へ戻せる。prefers-reduced-transparency／データ節約モードでは既定オフ）。設定キーは f-glass-ui（旧 f-newdesign は参照しない）。ベータ案内カード・ベータ案内ダイアログを廃止。動画の送信前に端末内で複数の場面を抜き出して画像分類モデルで確認（高リスク・確認不能は送信不可）。画像分類のラベル処理を2ラベル(normal/nsfw)モデルにも対応。利用規約 v6 と挙動の食い違い（AI利用上限・同意画面）を是正。Worker は旧Mistral経路を削除。 */
/* Foamia Chat 8.3.97 — 新デザイン（ベータ版）の実機修正。(1) スイッチはライブラリ Switch マウント時に元ボタンを完全に非表示へ（二重化・クリック阻害の解消）。(2) ガラス面は data-glass-skip でスナップショットから除外し、モーダルは中身を .fm-scroll へ移してガラスの箱を実カードに一致させる（二重枠・空のガラス領域の解消）。(3) ベータ情報カードのバッジは通常スタイル表示へ（GlassBadge の流れる表記の繰り返しを解消）。(4) モデルメニュー等の文字欠け・二重枠の解消。(5) 適用範囲をチャット入力欄・サイドバー・プレゼンス表示・ライブラリ/ユーザーエリア・AIヘッダー・各種メニューへ拡大。(6) /ai が起動しない TDZ（AI_EFFORT_* 宣言位置・8.3.92 由来）を修正。Worker v7.49.0 のまま。
/* Foamia Chat 8.3.96 — 設定→表示に「新デザイン（リキッドグラス）」を追加。Liquid Glass ライブラリ（MIT、src/components/liquid-glass/ を無改変取り込み）を liquid-glass.js / liquid-glass.css として読み込み、設定モーダル・各種モーダル・AIパネル・モデルメニュー・オンオフスイッチ・入力欄ラッパー・更新バーにガラス素材を適用する（WebGL2 非対応環境はライブラリ内蔵の CSS 表示へフォールバック）。モデルメニューの幅は AIパネルの実測幅（ResizeObserver が供給する --ai-panel-w）に追従する方式へ作り直し、更新バーは /app/manifest.json 参照方式へ作り直し、設定・投票・フレンド等のオンオフはトグルスイッチ表示へ作り直し。設定はブラウザー（localStorage の f-newdesign）に保存、既定はオフ。Worker v7.49.0 のまま。
/* Foamia Chat 8.3.92 — AI回答のライブストリーミング化（ツール経由でも最終回答を逐次表示）、モデル選択チップ／メニューのサイズ堅牢化、設定のオンオフをトグル化、サイドバーから「便利ツール」「新しいルーム」を削除、フレンド系ボタンの標準スタイル化、プロフィールアイコンの読込失敗フォールバック、アバタータップでプロフィール表示、自己紹介欄の追加、ログイン後はチャット画面へ戻るよう変更。Worker v7.49.0 対応。
/* Foamia Chat 8.3.91 — AIパネルの挨拶文を /ai ページと統一（index.html の辞書 aiSuggestTitle が旧文のまま残っていたのを、リフレッシュ後の「何かお手伝いできることは？」に是正）。変更は index.html の辞書と見出しプレースホルダのみ。
/* Foamia Chat 8.3.90 — AIパネルの最適化: AIパネル関連CSS（22〜26レイヤー）を foamia-ai-core-8390(-N) へ統合して重複宣言を除去（計算結果は不変・カスケード検証済み）。生成がエラーになったときも質問と会話を保持し、会話内に失敗状態と「再試行」ボタンを表示する（従来はウェルカム画面へ戻っていた）。CSSレイヤー foamia-ai-fix-8390 を追加。Worker v7.48.0 と合わせて、自動モードで明らかに短い雑談の分類リクエスト省略と分類タイムアウト短縮（12秒→5秒）も含む。
/* Foamia Chat 8.3.89 — UIリフレッシュの未適用分を修正: Agentボタンを非表示にし、パネル下部に残っていた青グラデーション（.ai-panel-inner）を除去、提案チップが縦積みになっていた問題（modern層が flex-direction:row を指定しておらず column が残っていた）を修正、狭い画面でモデルメニューが枠外にはみ出す問題をコンポーザー基準の配置に変えて修正。CSSレイヤー foamia-ai-fix-8389 の追加のみ。
/* Foamia Chat 8.3.88 — セキュリティ強化・ログイン限定の読み取り専用Agent（Cloudflare Browser Run）を追加。Agentは公開Webの調査・比較を複数ステップで実行し、外部操作・Cookie共有は行わない。
 * Previous UI fix:  8.3.84 の自動行の表示不具合を修正: 自動行に付けた data-idx-i18n 属性をシェルの翻訳辞書が引けず、キー文字列（aiModelAuto 等）がそのまま表示されていた。他のモデル行と同じく属性を外し、マークアップの日本語を表示する。
/* Foamia Chat 8.3.84 — モデル選択を「自動 / 3 nano / 3.2 mini」のリスト方式に変更（Matsu 提示のモデル選択UIが手本）。自動は Worker 側で 3 nano が振り分ける（sarashina-ai v7.43.0）。入力欄は左寄せに戻し、縦幅を少し広げた（fix-8384）。8.3.83 のモデル切り替え修正も含む。
/* Foamia Chat 8.3.83 — 8.3.82 のモデル切り替え不具合を修正: セレクトの change リスナが aiApplyModelGate を呼ぶだけで、ゲートが aiModel 変数の旧値からモデルを決め直していたため、メニューで 3.2 mini を選んでも 3 nano に戻されていた。change 時にまずセレクトの値を aiModel へ取り込んでからゲートを適用する。
/* Foamia Chat 8.3.82 — Matsu の指示で思考スライダーを廃止: モデル選択は 3 nano / 3.2 mini の2択だけにし（ログイン時は保存済みの選択を維持、未ログインは nano）、reasoningEffort は送信しない（思考量はモデル側が判断）。入力文字は右寄せに変更。ChatGPT 解析の P0 対応として、効いていなかったメッセージ間隔（.ai-messages/.ai-msg に display:flex がなく gap が死んでいた）を有効化し、ウェルカムも flex 化して中央配置が効くようにした。
/* Foamia Chat 8.3.81 — 8.3.80 の実測フィードバック修正: ステータスのドットとラベルを1行に統一（生成行をフレックス行化）、検索なしの思考段階ラベルを「思考しています…」に是正（段階キーは thinking 共通のため検索フラグで aiStageThinkingPlain を選択）、モデルチップの段階名がシェル側 sync に上書きされる問題を修正（effort モードではシェルはラベルを触らず、パネル開時にもゲートを再適用）、ウェルカムが縦に伸びず上部に寄る問題を修正（パネルボディをフレックス列にして挨拶グループを中央へ）。
/* Foamia Chat 8.3.80 — AIパネルの仕上げ直し（Matsu指摘＋実測監査）: スライダーのアニメーション是正（タップ=1回のスプリング移動／ポップ廃止はポインタ処理変更と fix-8380 CSS）、停止ボタンを入力欄へ移動（生成中は送信・マイクと入れ替え）、ステータスは生成中の回答の先頭に1行で表示（段階ラベルは辞書優先で「思考しています…」等に統一、シマー廃止）、モデルチップに思考段階名を文字表示、入力欄をコンパクト化（1行から開始）、回答の間隔拡大、ユーザーバブルのダークテーマ色を変数化、生成中は免責を表示しない、履歴タイトルの自動生成（nanoへ非ストリームで依頼、失敗時は従来の先頭メッセージ）、履歴が空のとき消去ボタンを無効化。
/* Foamia Chat 8.3.79 — 思考スライダーを参考実装の比率で再構築（4段階：最速・低・中・高／青フィルがツマミを包み、トラック60px・ツマミ40px）。最速では 3 nano を使用する仕様・操作ボタンの生成完了後表示・ドットアニメのステータス・送信ボタンと同じ見た目の停止ボタンは 8.3.78 から継続。8.3.78からの更新。
   Foamia Chat 8.3.68 — AI画面のUIをGemini本家のデザイン言語で全面再構築（配色トークン・ウェルカム・コンポーザー・モデルメニュー・生成中表示）。8.3.67からの更新。
   Foamia Chat 8.3.67 — プライバシー拡張（通知に本文を表示しない・オンラインを隠す切替）とアクセシビリティ拡張（表示の拡大・文字間・行間・フォーカス枠）を追加。8.3.64からの更新。
   Foamia Chat 8.3.40 — AIストリームのタイムアウト監視、検索出典の表示・履歴保存、二重送信防止、コード実行プレビューの制限を改善。
   3.2 miniはログイン専用（未ログインの説明は「ログインするとご利用いただけます」）。
   埋め込み表示（Nexoraなど）ではアカウント接続をポップアップブリッジで行う。8.3.34からの更新。 */
(()=>{try{fetch("/app/manifest.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(m){if(!m||!m.appVersion)return;var l=document.createElement("link");l.rel="stylesheet";
/* themes.css も同一オリジンから読む。旧 CDN (foamia.pages.dev) は現行版のファイルを持たず 404 になり、毎回の読込でコンソールにエラーが出るため。 */
l.href="/app/"+m.appVersion+"/themes.css";l.onerror=function(){if(l.dataset.r)return;l.dataset.r="1";l.href="/app/"+m.appVersion+"/themes.css?r="+Date.now();};document.head.appendChild(l);}).catch(function(){});}catch(e){}})();

(async()=>{"use strict"
try{window.__fmBootUI&&window.__fmBootUI.setStage(54,T_("boot_ready"))}catch{};const __bootStart=(typeof performance!=="undefined"&&performance.now)?performance.now():Date.now();
const __bootTimes=window.__FOAMIA_BOOT_TIMES={scriptEvalStart:0};
let __bootLogged=!1;
function __markBoot(stage){
  if(Object.prototype.hasOwnProperty.call(__bootTimes,stage))return;
  const now=(typeof performance!=="undefined"&&performance.now)?performance.now():Date.now();
  __bootTimes[stage]=Math.round((now-__bootStart)*10)/10;
}
function __flushBootLog(){
  if(__bootLogged)return;
  __bootLogged=!0;
  try{console.info("[Foamia Boot Times (ms)]",Object.assign({},__bootTimes))}catch{}
}
/* 9.1.9.31: チャット用証明（proof）単位の失敗を Firebase ログイン切れと区別する。
   account_session_invalid / account_session_expired は証明の再発行で回復でき、
   Firebaseのログイン自体はまだ有効。従来はこの場合もサインアウト＋ゲスト初期化
   （fmResetGuestProfile）していたため、Worker側の証明検証が一時的に失敗しただけで
   「アカウントがあるのにゲスト名に戻る」問題が起きた。証明レベルの失敗は
   キャッシュを捨てて再取得しWSを張り直す（60秒内3回まで。それ以上続く場合は
   従来どおり再ログインへ流れる）。 */
let fmProofAuthFailures=[];
function __fmHandleAccount401(status,code,message){
  if(Number(status)!==401)return false;
  const api=window.__foamiaAccountSession;
  let signedIn=false;try{signedIn=!!(api&&typeof api.isAuthenticated==="function"&&api.isAuthenticated())}catch{}
  if(!signedIn)return false;
  const proofCode=String(code||"");
  if(proofCode==="account_session_invalid"||proofCode==="account_session_expired"){
    const now=Date.now();
    fmProofAuthFailures=fmProofAuthFailures.filter((t)=>now-t<60000);
    fmProofAuthFailures.push(now);
    if(fmProofAuthFailures.length<=3){
      try{if(api&&typeof api.clearCachedChatSession==="function")api.clearCachedChatSession()}catch{}
      fmAvatarImageGuardToken=null;
      fmSyncNeedsAuthRefresh=!0;
      fmChat.closeWs();
      try{if(typeof q==="string"&&q)fmChat.connectWs(q)}catch{}
      if(typeof gt==="function")gt("Foamia Accountのチャット認証を更新しています…");
      return true;
    }
  }
  const handler=window.__foamiaHandleAccountAuthExpired;
  if(typeof handler==="function"){try{Promise.resolve(handler({status:401,code:String(code||"account_session_expired"),message:String(message||"")})).catch(()=>{})}catch{}}
  return true;
}
;window.FOR314_ON=!1;const e=window.__FOAMIA_APP_VERSION__||"9.1.2.0",t=["default","game","study","inmu-chat"],INMU_CHAT_ROOM_ID="inmu-chat",INMU_SEARCH_TERMS=["野獣先輩","野獣","真夏の夜の淫夢","淫夢","inmu","yjsnpi","yajuu","yaju","114514","810先輩","810","1919","田所浩二","田所","kbtit","KBTIT","mur","tnok","遠野","あくしろよ","やりますねぇ","いいゾ〜これ","そうだよ（便乗）","こ↑こ↓","ファッ","ンアッー","ありがとナス","ホモビ","語録","イキスギ","イキスギィ","おっ大丈夫か","あっそっかぁ","まずうちさぁ","ぬわああああん","見とけよ","野獣の日","810の日","迫真","迫真淫夢","音MAD","野獣邸","先輩","枕","1145141919810","MUR大先輩","TNOK","TDN","やったぜ","まずいですよ","淫夢語録","野獣スロット","INMU ARCADE","淫夢語録図鑑","淫夢語録","野獣語録","野獣語録図鑑","114514ビンゴ","810ビンゴ","迫真INMUクイズ","音MAD","クッキー☆","語録ミキサー","野獣度","野獣速報","淫夢おみくじ","INMU FESTIVAL","INMU SUPER FESTIVAL","INMU TERMINAL","語録翻訳機","野獣度解析","迫真じゃんけん","8.10秒チャレンジ","810メモリー","電子サウンドパッド","タイピング道場","プロフィールカード工房","川柳メーカー","ハッシュタグ錬成機","INMU MEME CARD","TDN","MUR","KBTIT","TNOK","YJSNPI","yajuu senpai","1145141919810","2525","あっ、そっかぁ","やったぜ","まずいですよ","イキスギィ","ありがとナス","お前のことが好きだったんだよ","見とけよ見とけよ"],n=72e5,a=e=>document.getElementById(e),o=e=>new Promise((t=>setTimeout(t,e))),s=[["/help","この使い方ガイドを開きます"],["/dice 2d6","サイコロを振ります (例: /dice, /dice 2d6)"],["/coin","コインで表か裏かを決めます"],["/me 行動","「* 名前 行動」の形で送ります"],["/shrug","¯\\_(ツ)_/¯ の顔文字を送ります"],["/time","今の時刻を送信します"],["/timer 180","指定した秒数のタイマーを始めます"],["/nick 新しい名前","自分の名前をすぐ変えます"],["/clear","検索の絞り込みを解除します"],["/team 2 A B C D","名前を指定数のチームに分けます"],["/split 5000 3","割り勘の1人分を計算して送ります"],["/date","今日の日付・曜日・今年の経過率"],["/countdown 2026-12-25 名前","指定日までの日数"],["/world","世界の主要都市の現在時刻"],["/slot","スロットを回します"],["/hug 名前","ハグのアクションを送ります"],["/rate 対象","0〜100点で評価します"],["**太字** *斜体* ~~打消~~","文字を飾る書き方です"],["`コード` / ||隠し|| / > 引用","等幅文字 / タップで表示 / 引用線"],["/ls","現在のルームでオンラインの人をポップアップ表示します"]],r="http://www.w3.org/2000/svg",i={
smile:[["circle",{cx:12,cy:12,r:9}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["circle",{cx:9,cy:9.5,r:.8,fill:"currentColor"}],["circle",{cx:15,cy:9.5,r:.8,fill:"currentColor"}]],reply:[["polyline",{
points:"9 17 4 12 9 7"}],["path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"}]],thread:[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}]],star:[["polygon",{
points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"}]],copy:[["rect",{x:9,y:9,width:13,height:13,rx:2}],["path",{
d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}]],speak:[["polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}],["path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}]],pin:[["path",{d:"M12 17v5"
}],["path",{
d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"
}]],edit:[["path",{d:"m15 5 4 4M3 21l4.5-1 12-12a2.12 2.12 0 0 0-3-3l-12 12L3 21Z"}]],trash:[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{
d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}]],flag:[["path",{d:"M4 22V4"}],["path",{d:"M4 4c6-4 10 4 16 0v12c-6 4-10-4-16 0"}]],clock:[["circle",{cx:12,cy:12,r:9}],["polyline",{points:"12 7 12 12 15 14"
}]],eyeOff:[["path",{d:"M3 3l18 18"}],["path",{d:"M10.6 10.6a2 2 0 0 0 2.8 2.8"}],["path",{d:"M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.4 2.5-3 3.8"}],["path",{
d:"M6.2 6.2C3.8 7.7 2.5 10 2 12c1 2.5 4.5 7 10 7 1.2 0 2.3-.2 3.3-.6"}]],music:[['path',{d:'M9 18V5l12-2v13'}],['circle',{cx:6,cy:18,r:3}],['circle',{cx:18,cy:16,r:3}]],close:[['path',{d:'m6 6 12 12M18 6 6 18'}]],refresh:[['path',{d:'M20 7v5h-5'}],['path',{d:'M4 17v-5h5'}],['path',{d:'M5.6 9A7.5 7.5 0 0 1 18 6l2 6M4 12l2 6a7.5 7.5 0 0 0 12.4-3'}]],bubbles:[['circle',{cx:8,cy:11,r:4.3}],['circle',{cx:16.2,cy:8,r:3}],['circle',{cx:15.2,cy:16.2,r:4.2}]],video:[['rect',{x:3,y:5, width:13,height:14,rx:2}],['path',{d:'m16 10 5-3v10l-5-3'}]],alert:[['path',{d:'M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z'}],['path',{d:'M12 9v4'}],['circle',{cx:12,cy:17,r:0.7,fill:'currentColor'}]],artist:[['circle',{cx:12,cy:8,r:4}],['path',{d:'M4 21a8 8 0 0 1 16 0'}]],disc:[['circle',{cx:12,cy:12,r:9}],['circle',{cx:12,cy:12,r:2.5}]],more:[['circle',{cx:5,cy:12,r:1}],['circle',{cx:12,cy:12,r:1}],['circle',{cx:19,cy:12,r:1}]],switch:[['path',{d:'M16 3l4 4-4 4M4 7h16M8 21l-4-4 4-4m12 4H4'}]],bell:[['path',{d:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9'}],['path',{d:'M10 21h4'}]],bellOff:[['path',{d:'M3 3l18 18M10 5.3A6 6 0 0 1 18 11c0 4 1 5 2 6H7'}],['path',{d:'M4 18c1-1 2-2 2-7 0-.7.1-1.4.4-2'}],['path',{d:'M10 21h4'}]],user:[['circle',{cx:12,cy:8,r:4}],['path',{d:'M4 21a8 8 0 0 1 16 0'}]],monitor:[['rect',{x:3,y:4,width:18,height:13,rx:2}],['path',{d:'M8 21h8M12 17v4'}]],smartphone:[['rect',{x:7,y:2,width:10,height:20,rx:2}],['path',{d:'M11 18h2'}]],laptop:[['path',{d:'M4 5h16v12H4z'}],['path',{d:'M2 20h20'}]],globe:[['circle',{cx:12,cy:12,r:9}],['path',{d:'M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18'}]],mapPin:[['path',{d:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z'}],['circle',{cx:12,cy:10,r:2.5}]],battery:[['rect',{x:3,y:7,width:17,height:10,rx:2}],['path',{d:'M22 10v4'}]],batteryCharging:[['rect',{x:3,y:7,width:17,height:10,rx:2}],['path',{d:'M11 9 9 13h4l-1 3 4-5h-4l1-2'}],['path',{d:'M22 10v4'}]],statusAway:[['circle',{cx:12,cy:12,r:5,fill:'#d69e2e',stroke:'none'}]],statusBusy:[['circle',{cx:12,cy:12,r:5,fill:'#dc5353',stroke:'none'}]],statusOnline:[['circle',{cx:12,cy:12,r:5,fill:'#27a66b',stroke:'none'}]],statusOffline:[['circle',{cx:12,cy:12,r:5,fill:'#89919b',stroke:'none'}]],door:[['path',{d:'M4 21h16M6 21V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17'}],['path',{d:'M14 12h.01'}]],settings:[['path',{d:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'}],['path',{d:'m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.4.8l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.4-.8l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.7l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.4-.8l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.4.8l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.6Z'}]],toolbox:[['path',{d:'M3 8h18v12H3zM8 8V5h8v3'}],['path',{d:'M3 12h18M10 12v2h4v-2'}]],plus:[['path',{d:'M12 5v14M5 12h14'}]],lock:[['rect',{x:4,y:10,width:16,height:11,rx:2}],['path',{d:'M8 10V7a4 4 0 0 1 8 0v3'}]]},fmSvg=(name,size=18,filled=false)=>{const svg=document.createElementNS(r,"svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("width",String(size));svg.setAttribute("height",String(size));svg.setAttribute("fill",filled?"currentColor":"none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","1.8");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");svg.classList.add("fm-ui-icon");svg.style.display="block";svg.style.flex="0 0 auto";(i[name]||[]).forEach(([tag,attrs])=>{const el=document.createElementNS(r,tag);Object.keys(attrs).forEach(k=>el.setAttribute(k,String(attrs[k])));svg.appendChild(el)});return svg},__idbKeys=new Set(["foamia-secret-token","foamia-chat-nickname","foamia-avatar","f-theme","f-lang","f-fav-rooms","f-memos-3","f-wg-preset","f-sound","f-font","f-family","f-outbox"]),
__pk=new Set(["f-theme","f-lang","f-fav-rooms","f-wg-preset","f-sound","f-font","f-family"]),
__idbMem={},
__idbS={p:null},__idbGetDb=()=>{if(!__idbS.p&&window.indexedDB){__idbS.p=new Promise((res=>{try{const r=indexedDB.open("foamia-persist-v1",1);r.onupgradeneeded=()=>{try{r.result.createObjectStore("kv")}catch{}};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch{res(null)}}))}return __idbS.p||Promise.resolve(null)},
__idbPut=(k,v)=>{if(!__idbKeys.has(k))return;__idbGetDb().then((db=>{if(!db)return;try{const tx=db.transaction("kv","readwrite"),st=tx.objectStore("kv");""!==v&&null!=v?st.put(String(v),k):st.delete(k)}catch{}}))},
__extractLegacyBk=raw=>{const idx=raw.indexOf("__FM_BK__:{");if(idx<0)return null;const start=idx+9;let depth=0,inStr=!1,esc=!1,end=-1;for(let i=start;i<raw.length;i++){const ch=raw[i];if(inStr){if(esc)esc=!1;else if(ch==="\\")esc=!0;else if(ch==='"')inStr=!1}else{if(ch==='"')inStr=!0;else if(ch==="{")depth++;else if(ch==="}"){depth--;if(depth===0){end=i+1;break}}}}return end>start?{json:raw.slice(start,end),from:idx,to:end}:null},
__stripLegacyBk=raw=>{let out=String(raw||"").replace(/__FM_BK__:[\s\S]*?__END_FM_BK__/g,"");for(let guard=0;guard<4;guard++){const seg=__extractLegacyBk(out);if(!seg)break;out=out.slice(0,seg.from)+out.slice(seg.to)}return out},
__fbSave=()=>{try{const rest=__stripLegacyBk(window.name||"");const keys=Object.keys(__fb);window.name=keys.length?rest+"__FM_BK__:"+JSON.stringify(__fb)+"__END_FM_BK__":rest}catch{}},
__fb=(()=>{try{const raw=String(window.name||"");const mNew=raw.match(/__FM_BK__:(\{[\s\S]*?\})__END_FM_BK__/);if(mNew)return JSON.parse(mNew[1]);const leg=__extractLegacyBk(raw);if(leg){let parsed={};try{parsed=JSON.parse(leg.json)||{}}catch{}const safe={};for(const k of Object.keys(parsed)){const v=parsed[k];if(v==null)continue;if(__idbKeys.has(k)){__idbMem[k]=String(v);try{if(localStorage.getItem(k)===null)localStorage.setItem(k,String(v))}catch{}try{__idbPut(k,String(v))}catch{}}if(__pk.has(k))safe[k]=v}try{const rest=__stripLegacyBk(raw);const sk=Object.keys(safe);window.name=sk.length?rest+"__FM_BK__:"+JSON.stringify(safe)+"__END_FM_BK__":rest}catch{}return safe}return{}}catch{return{}}})(),
__idbHydrate=()=>__idbGetDb().then((db=>!db?null:new Promise((res=>{try{const tx=db.transaction("kv","readonly"),st=tx.objectStore("kv"),kr=st.getAllKeys(),vr=st.getAll();tx.oncomplete=()=>{try{const ks=kr.result||[],vs=vr.result||[];ks.forEach(((k,i)=>{const val=vs[i];if(val==null)return;if(__idbKeys.has(k))__idbMem[k]=String(val);try{if(localStorage.getItem(k)===null)localStorage.setItem(k,String(val))}catch{}}))}catch{}res()};tx.onerror=()=>res();tx.onabort=()=>res()}catch{res()}})))),
c=(e,t)=>{try{const n=localStorage.getItem(e);if(null!==n)return n}catch{}if(Object.prototype.hasOwnProperty.call(__idbMem,e))return __idbMem[e];return Object.prototype.hasOwnProperty.call(__fb,e)?__fb[e]:t},
l=(e,t)=>{const rm=""===t||null==t;try{rm?localStorage.removeItem(e):localStorage.setItem(e,String(t))}catch{}if(__idbKeys.has(e)){if(rm)delete __idbMem[e];else __idbMem[e]=String(t);try{__idbPut(e,rm?"":String(t))}catch{}}if(__pk.has(e)){if(rm)delete __fb[e];else __fb[e]=String(t);__fbSave()}},
d=(e,t)=>{try{const v=JSON.parse(c(e,""));return Array.isArray(t)?(Array.isArray(v)?v:t):(v||t)}catch{return t}};async function m(e){try{
const t=await crypto.subtle.digest("SHA-256",(new TextEncoder).encode(e));return"h_"+Array.from(new Uint8Array(t),(e=>e.toString(16).padStart(2,"0"))).join("")}catch{
return"b_"+btoa(unescape(encodeURIComponent(e)))}}const __idbReady=__idbHydrate();let __hasLsTk=!1;try{__hasLsTk=/^tk_[a-f0-9]{48}$/.test(String(localStorage.getItem("foamia-secret-token")||""))}catch{}await(__hasLsTk?Promise.race([__idbReady,o(400)]):__idbReady);let u=c("foamia-secret-token",""),p=!0;/^tk_[a-f0-9]{48}$/.test(u)||(u=function(){
if(!window.crypto||"function"!=typeof crypto.getRandomValues)return"";const e=new Uint8Array(24);return crypto.getRandomValues(e),"tk_"+Array.from(e,(e=>e.toString(16).padStart(2,"0"))).join("")}(),
u?l("foamia-secret-token",u):p=!1);const h=c("foamia-chat-client-id","")
;let f="",g="",fmOwnAuthorAliases=new Set(),fmAccountAuthEpoch=0,fmSyncNeedsAuthRefresh=!1;window.__fmIsMine=function(id){return !!id&&(id===f||fmOwnAuthorAliases.has(String(id))||h&&id===h)};let v=c("foamia-chat-nickname",c("foamia-nick","ゲスト")),y=c("foamia-avatar",""),w=y,b=c("foamia-status","online"),E=c("foamia-status-msg",""),x={theme:c("f-theme","light"),
font:c("f-font","md"),family:c("f-family","sans"),density:c("f-density","normal"),shape:c("f-shape","round"),timeFmt:c("f-tfmt","hms"),pattern:"1"===c("f-pattern","0"),
reduceMotion:"1"===c("f-motion","0"),syncMs:Number(c("f-sync-ms","500"))||500,sendOnEnter:"1"===c("f-enter","1"),shareTyping:"1"===c("f-typing","1"),ttsAuto:"1"===c("f-tts","0"),
sound:c("f-sound","bubble"),notify:"1"===c("f-notify","0"),safeLink:"1"===c("f-safelink","1"),pinHash:c("f-pin",""),faceBlur:"1"===c("f-faceblur","1"),rightClickReply:"1"===c("f-rc-reply","1"),
streamerMode:"1"===c("f-streamer","0"),hideRetracted:"1"===c("f-hide-retracted","0"),errorDebug:"0"!==c("f-error-debug","1"),a11yContrast:"1"===c("f-contrast","0"),a11yBold:"1"===c("f-boldtext","0"),a11yUnderline:"1"===c("f-underline","0"),a11yBigTouch:"1"===c("f-bigtouch","0"),a11yZoom:parseFloat(c("f-zoom","1"))||1,a11ySpacing:"1"===c("f-spacing","0"),a11yFocus:"1"===c("f-focus","0"),aiHistoryOff:"1"===c("f-ai-hist-off","0"),newDesign:"1"===c("f-glass-ui","0"),notifyHideBody:"1"===c("f-notify-nobody","0"),
autoLockMin:Number(c("f-autolock","0"))||0,
lang:c("f-lang","ja"),
clefGuard:"1"===c("f-clef-guard","1")
},L=d("f-bookmarks",[]),k=d("f-fav-rooms",[]).filter((e=>"string"==typeof e)).slice(0,100),C=d("f-recent-rooms",[]).filter((e=>"string"==typeof e)).slice(0,20),S="all",M=d("f-muted-rooms",[]).filter((e=>"string"==typeof e)).slice(0,100),I=d("f-snippets",["了解です！","ありがとうございます","確認します（{date} {time}）"]),A=d("f-ngwords",[]),N=d("f-muted-authors",[]).filter((e=>"string"==typeof e)).slice(0,200),T="",R=d("f-outbox",[]),B=d("f-failed-outbox",[]),P=d("f-drafts",{}),$=d("f-memos-3",["","",""]),D=0,_=[],F="",q="default",U=new Map,O=[],j=d("f-room-visitors",{})
;const W=new Map,H=new Map;function z(e,t,n){if(!e)return;if(t){H.delete(e),H.set(e,t);if(H.size>500){const fk=H.keys().next().value;fk!==e&&H.delete(fk)}}const a=t||H.get(e)||"";U.forEach((t=>{t&&t.authorId===e&&(a&&(t.senderName=a),void 0!==n&&(t.senderAvatar=n))})),
document.querySelectorAll(`.message[data-author="${CSS.escape(e)}"]`).forEach((e=>{if(a){const t=e.querySelector(".message-meta");if(t){const badge=t.querySelector(":scope > .admin-badge");t.replaceChildren(document.createTextNode(a));badge&&t.appendChild(badge)}}if(void 0!==n){
const t=e.querySelector(".msg-avatar");if(t){const curImg=t.querySelector("img");if(n&&at(n)&&curImg&&curImg.getAttribute("src")===n)return;const e=t.querySelector(".avatar-online-dot");if(t.replaceChildren(),n&&at(n)){const e=document.createElement("img");e.src=n,e.alt="",e.loading="lazy",e.decoding="async",
t.appendChild(e)}else t.appendChild(document.createTextNode(st(a||"ゲスト")));e&&t.appendChild(e)}}}))}
let G=null,V=!1,J=!1,K=null,Z=0,X=!1,Q="",Y=0,ee=null,te=!1,ne=0,ae=0,oe=!1,se=!1,re="",ie="chat",ce="images",le=!1,de=null,me="",ue="all",pe="",he=!1,fe=[],ge=0,ve=!1,ye=d("f-last-read",{}),we=d("f-react-freq",{}),be=d("f-schedules",[]),Ee=null,xe=0,Le=null,ke=new Map,fmReplyMap=new Map,fmLastTypingKey="",fmLastAuthorUiState=new Map,fmLastReadTimer=null,fmPostMsgRaf=0,fmPostMsgNeedsScroll=!1,fmPendingUnverified=d("f-pending-unverified",[]).filter(x=>x&&x.id&&x.roomId).slice(0,50),fmFlushingUnverified=!1,fmSavePendingUnverified=()=>{try{l("f-pending-unverified",JSON.stringify(fmPendingUnverified.slice(0,50)))}catch{}},fmEnqueuePendingUnverified=(rId,mId)=>{if(!rId||!mId||fmPendingUnverified.some(x=>x.id===mId))return;fmPendingUnverified.push({roomId:rId,id:mId});fmSavePendingUnverified()},fmDequeuePendingUnverified=mId=>{const n=fmPendingUnverified.length;fmPendingUnverified=fmPendingUnverified.filter(x=>x.id!==mId);if(fmPendingUnverified.length!==n)fmSavePendingUnverified()},fmSyncUnverifiedWithRetry=(rId,mId,attempt=0)=>{fmChat.rpc("unverified",{roomId:rId,messageId:mId,clientToken:u},()=>lt("markMessageUnverified",rId,mId,u)).then(res=>{const upd=res&&res.message?res.message:res;fmDequeuePendingUnverified(mId);if(upd&&upd.id){if(upd.roomId===q)an(upd);P2P.update(upd)}}).catch(()=>{if(attempt<3)setTimeout(()=>fmSyncUnverifiedWithRetry(rId,mId,attempt+1),1500*(attempt+1));else fmEnqueuePendingUnverified(rId,mId)})},fmFlushPendingUnverified=async()=>{if(!navigator.onLine||!fmPendingUnverified.length||fmFlushingUnverified)return;fmFlushingUnverified=!0;try{for(const item of [...fmPendingUnverified]){try{const res=await fmChat.rpc("unverified",{roomId:item.roomId,messageId:item.id,clientToken:u},()=>lt("markMessageUnverified",item.roomId,item.id,u));const upd=res&&res.message?res.message:res;fmDequeuePendingUnverified(item.id);if(upd&&upd.id){if(upd.roomId===q)an(upd);P2P.update(upd)}}catch{break}}}finally{fmFlushingUnverified=!1}},fmTrackReply=m=>{if(!m||!m.id||!m.replyToId)return;let s=fmReplyMap.get(m.replyToId);if(m.deleted){s&&s.delete(m.id);return}if(!s){s=new Set;fmReplyMap.set(m.replyToId,s);if(fmReplyMap.size>800){const fk0=fmReplyMap.keys().next().value;fk0!==m.replyToId&&fmReplyMap.delete(fk0)}}s.add(m.id)},fmReplyCount=id=>{const s=fmReplyMap.get(id);return s?s.size:0},fmIsAtBottom=()=>{const e=a("messages");return !e||e.scrollHeight-e.scrollTop-e.clientHeight<160},fmScrollPollIv=0,fmScrollToBottomSmooth=()=>{const e=a("messages");if(!e)return;if(fmScrollPollIv){clearInterval(fmScrollPollIv);fmScrollPollIv=0}e.scrollTo({top:e.scrollHeight,behavior:"smooth"});const check=()=>{if(fmIsAtBottom()){if(fmScrollPollIv){clearInterval(fmScrollPollIv);fmScrollPollIv=0}Ue=0;fmAdvanceLastRead();Ta();return true}return false};if(check())return;if("onscrollend"in window){e.addEventListener("scrollend",check,{once:true})}else{const deadline=Date.now()+3e3;fmScrollPollIv=setInterval(()=>{if(Date.now()>=deadline){clearInterval(fmScrollPollIv);fmScrollPollIv=0;return}check()},250)}},fmScheduleLastReadSave=()=>{if(fmLastReadTimer)return;fmLastReadTimer=setTimeout(()=>{fmLastReadTimer=null;try{l("f-last-read",JSON.stringify(ye))}catch{}},150)},fmAdvanceLastRead=(ts)=>{if(!fmIsAtBottom())return;let mx=Number(ts)||0;if(!mx)U.forEach(m=>{if(m&&!m.deleted&&!m._optimistic&&!m._p2pPending&&Number(m.timestamp)>mx)mx=Number(m.timestamp)});if(mx>(ye[q]||0)){ye[q]=mx;fmScheduleLastReadSave()}},Ce=(()=>{
const e=String(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||""),t=navigator.userAgent||""
;return/iPhone|iPad|iPod/i.test(t)||/Mac/i.test(e)&&navigator.maxTouchPoints>1?"iOS":/Android/i.test(t)?"Android":/CrOS/i.test(t)?"ChromeOS":/Win/i.test(e)||/Windows/i.test(t)?"Windows":/Mac/i.test(e)||/Macintosh/i.test(t)?"macOS":/Linux/i.test(e)||/Linux/i.test(t)?"Linux":"その他"
})(),Se="",Me=null,Ie=null,Ae=null,Ne=null,Te="create",Re=null,Be=0,Pe="",$e="",De=0,_e=0,Fe=null,qe=0,Ue=0,Oe=null,je=null,We=null,He=0,ze=null,Ge=0,Ve=0,Je=0,Ke=0,Ze=0,Xe=0,fmPrunedIds=new Set(),Qe=[],Ye=!1,et=0,tt=!0
;let fmAudioUnlocked=!1;function fmUnlockAudio(){if(fmAudioUnlocked)return;fmAudioUnlocked=!0;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{Oe=Oe||new AC;if("suspended"===Oe.state){const p=Oe.resume();p&&"function"==typeof p.catch&&p.catch(()=>{})}}catch{}}document.addEventListener("pointerdown",fmUnlockAudio,{capture:!0,once:!0,passive:!0});document.addEventListener("keydown",fmUnlockAudio,{capture:!0,once:!0});
/* Apple製品で何か再生中は通知音を鳴らさない (通知音で再生が止まるため) */
function fmIsAppleDevice(){const ua=navigator.userAgent||"";return /iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)||/Mac OS X/.test(ua)}
function fmAnyMediaPlaying(){try{return [...document.querySelectorAll("audio,video")].some(e=>e&&!e.__fmSessionAnchor&&!e.paused&&!e.ended)}catch{return false}}
function fmSuppressNotifySound(){return fmIsAppleDevice()&&fmAnyMediaPlaying()}
window.fmSuppressNotifySound=fmSuppressNotifySound;const nt=e=>Boolean(e&&(f&&e.authorId===f||h&&e.authorId===h||fmOwnAuthorAliases.has(String(e.authorId||"")))),at=e=>/^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(e)||/^https:\/\/(?:drive\.google\.com\/uc\?export=view&id=|lh3\.googleusercontent\.com\/d\/)[a-zA-Z0-9_-]+$/.test(e)||/^https:\/\/(?:foamia\.web\.app|foamia\.pages\.dev|foamia\.vercel\.app|foamia-chat\.github\.io)\/assets\/sarashina-bot\.png$/.test(e),ot=(e=6e3)=>{
Ke=Date.now()+e,Ze=0,te||(clearTimeout(ee),ee=setTimeout(pn,80))},st=e=>Array.from(String(e||"ゲスト").trim())[0]||"G";function rt(){const e=a("myPublicUserId");e&&(e.textContent=g||T_("loadingNow")),
document.querySelectorAll(".profile-trigger").forEach((e=>{if(y&&at(y)){const cur=e.querySelector("img");if(cur&&cur.getAttribute("src")===y)return;e.replaceChildren();const t=document.createElement("img");t.src=y,t.loading="lazy",t.decoding="async",t.alt=v||"プロフィール画像",e.appendChild(t)}else{e.replaceChildren();
const t=document.createElement("span");t.className="avatar-art",v&&"ゲスト"!==v?t.textContent=st(v):t.appendChild(fmSvg("bubbles",25)),e.appendChild(t)}}))}function it(e,t,a,o,s){if(!e||!t)return;const ts=Number(o)||0;if(!ts||Date.now()-ts>n)return;j[e]||(j[e]={});const r=j[e][t],pid=/^\d{12}$/.test(String(s||""))?String(s):"",nm=a?String(a).slice(0,20):"";if(!r){j[e][t]={name:nm||"ゲスト",publicId:pid,lastSeen:ts};return}const prevSeen=Number(r.lastSeen)||0;if(ts>prevSeen){r.lastSeen=ts;if(nm&&nm!==r.name)r.name=nm;if(pid&&pid!==r.publicId)r.publicId=pid}else if(ts===prevSeen){if(nm&&(!r.name||r.name==="ゲスト")&&nm!=="ゲスト")r.name=nm;if(pid&&!r.publicId)r.publicId=pid}}
/* 非常制限モードへの引き継ぎ。通常履歴は閲覧専用として渡し、他人の投稿者IDを偽装しない。 */
window.__fmGetEmergencySnapshot=function(){
  const safeAvatar=value=>{const valueText=String(value||"");return valueText.length<=30000&&at(valueText)?valueText:"";};
  const roomIds=Array.from(new Set([q,...(Array.isArray(C)?C:[]),...(Array.isArray(k)?k:[])].map(id=>String(id||"")).filter(id=>/^[A-Za-z0-9_-]{1,64}$/.test(id)))).slice(0,20);
  const recent=Array.from(U.values()).filter(m=>m&&!m.deleted&&m.authorId&&Number(m.timestamp)>0).sort((a,b)=>Number(a.timestamp)-Number(b.timestamp)).slice(-40).map(m=>({id:String(m.id||"").slice(0,80),uid:String(m.authorId||"").slice(0,128),name:String(m.senderName||"ゲスト").slice(0,30),avatar:safeAvatar(W.get(m.authorId)||m.senderAvatar||""),text:String(m.text||((m.meta&&m.meta.type==="images")?"[画像]":(m.meta&&m.meta.type==="poll")?"[投票]":"[添付]")).slice(0,500),ts:Number(m.timestamp)||Date.now(),replyToId:String(m.replyToId||"").slice(0,80)}));
  let roomName="デフォルト";try{const room=Array.isArray(_)?_.find(item=>item&&item.id===q):null;if(room&&room.name)roomName=String(room.name).slice(0,60)}catch{}
  return {name:String(v||"ゲスト").slice(0,30),avatar:safeAvatar(y),roomId:String(q||"default"),roomName,roomIds,messages:recent,savedAt:Date.now()};
};
let fmVisSaveT=0;function fmTrimVisitors(){const rooms=Object.keys(j);if(rooms.length>40){rooms.sort((x,y)=>Math.max(0,...Object.values(j[y]||{}).map(v=>v.lastSeen||0))-Math.max(0,...Object.values(j[x]||{}).map(v=>v.lastSeen||0))).slice(40).forEach(r=>{delete j[r]})}Object.keys(j).forEach(r=>{const ids=Object.keys(j[r]||{});if(ids.length>150){ids.sort((x,y)=>(j[r][y].lastSeen||0)-(j[r][x].lastSeen||0)).slice(150).forEach(i=>{delete j[r][i]})}})}
function fmSaveVisitors(){clearTimeout(fmVisSaveT);fmVisSaveT=setTimeout(()=>{try{fmTrimVisitors();l("f-room-visitors",JSON.stringify(j))}catch{}},1200)}
function fmForgetVisitorId(id){if(!id)return;let ch=!1;Object.keys(j).forEach(r=>{if(j[r]&&j[r][id]){delete j[r][id];ch=!0}});if(ch)fmSaveVisitors()}
function fmPurgeAliasVisitors(list){let ch=!1;list.forEach(u=>{if(u&&Array.isArray(u.aliases))u.aliases.forEach(a=>{if(a&&a!==u.id)Object.keys(j).forEach(r=>{if(j[r]&&j[r][a]){delete j[r][a];ch=!0}})})});if(ch)fmSaveVisitors()}
function fmDedupeUsers(list){
  /* 同じ人が二重に出ないようにする: 公開IDが同じ人は 1 件、公開IDのない過去の訪問者は同名の在室者がいれば除く。在室中 > 新しい順で残す。 */
  const best=new Map(),onlineNames=new Set();
  list.forEach(u=>{if(u.inRoomOnline&&u.name)onlineNames.add(String(u.name).trim())});
  const keep=[];
  list.forEach(u=>{
    const name=String(u.name||"").trim();
    if(!u.inRoomOnline&&!u.publicId&&name&&name!=="ゲスト"&&onlineNames.has(name))return;
    const key=u.publicId?"p:"+u.publicId:"i:"+u.id,prev=best.get(key);
    if(!prev){best.set(key,u);keep.push(u);return}
    const better=(u.inRoomOnline&&!prev.inRoomOnline)||(u.inRoomOnline===prev.inRoomOnline&&(u.lastSeen||0)>(prev.lastSeen||0));
    if(better){keep[keep.indexOf(prev)]=u;best.set(key,u)}
  });
  list.splice(0,list.length,...keep);
}
function fmIsStaleVisitor(id,rec,online){if(!rec)return!0;const pid=String(rec.publicId||"");if(pid){if(g&&pid===String(g)&&id!==f)return!0;for(const u of online.values())if(u.publicId&&String(u.publicId)===pid)return!0}return!1}
let syncRpcBusy=!1,syncRpcUnlockTimer=0,syncRpcGeneration=0,bootSyncFailureCount=0;
let fmLoadingCount=0,fmLoadingTimer=0,fmLoadingNode=null,fmLoadingSeq=0,fmLoadingCopyEl=null,fmLoadingStatEl=null,fmLoadingNoteEl=null,fmLoadingTrackEl=null,fmLoadingFillEl=null,fmLoadingPct=null,fmLoadingDone=0,fmLoadingTotal=0,fmLoadingNoteText="";
let fmImageGuardPending=false,fmImageGuardProofs=[],fmImageGuardAbortController=null,fmAvatarImageGuardToken=null;
const fmIsAccountSignedIn=()=>Boolean(window.__foamiaAccountSession&&typeof window.__foamiaAccountSession.isAuthenticated==='function'&&window.__foamiaAccountSession.isAuthenticated());
/* 9.1.9.145: 認証未確定のまま「未ログイン」と断定しない。確定を最大8秒待ってから判定する。 */
const fmWaitAccountSignedIn=async()=>{if(fmIsAccountSignedIn())return true;const api=window.__foamiaAccountSession;if(api&&typeof api.isAuthKnown==='function'&&api.isAuthKnown())return false;try{await Promise.race([Promise.resolve(window.__foamiaAccountSessionReady),new Promise(r=>setTimeout(r,8000))])}catch{}return fmIsAccountSignedIn()};
window.__foamiaChatIdentity={getToken:()=>u};
const fmIsLockdown=()=>"1"===c("f-lockdown-mode","0");
window.__foamiaSecurity=Object.freeze({isLockdown:fmIsLockdown,setLockdown(on){const v=!!on;l("f-lockdown-mode",v?"1":"0");if(v){x.safeLink=!0;x.faceBlur=!0;x.notifyHideBody=!0;x.aiHistoryOff=!0;x.shareTyping=!1;l("f-safelink","1");l("f-faceblur","1");l("f-notify-nobody","1");l("f-ai-hist-off","1");l("f-typing","0")}return v},getReport(){return{version:"9.1.9.156",lockdown:fmIsLockdown(),pinAlgo:String(x.pinHash||"").startsWith("pbkdf2-hkdf-v2:")?"pbkdf2-hkdf-v2 (600k + AES-GCM-256)":"legacy-or-none",vaultSealed:Boolean(c("f-locked-vault","")||c("f-locked-state","")),bidiSanitizer:!0,p2p:typeof P2P!=="undefined"&&P2P.getSecurityReport?P2P.getSecurityReport():null}}});
const fmStripBidi=v=>String(v==null?"":v).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g,"");
const fmSafeCssUrl=raw=>{try{const s=String(raw==null?"":raw).trim();if(!s||/[\x00-\x1F\x7F]/.test(s))return"";const u=new URL(s);if(u.protocol!=="https:")return"";return'url("'+u.href.replace(/["'()\\\s<>{}]/g,ch=>"%"+ch.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0"))+'")'}catch{return""}};
const fmActivateMaintenance=()=>{window.__FOAMIA_MAINTENANCE__=true;try{if(typeof window.__fmShowMaintenance==='function')window.__fmShowMaintenance()}catch{}};
const fmDevicePresence=()=>("stealth"!==b&&!fmIsLockdown()&&fmIsAccountSignedIn())?{os:Ce,battery:Ee,chargingFlash:Boolean((Ee&&Ee.charging)||xe>Date.now())}:{os:'',battery:null,chargingFlash:false};
const fmBuildPresence=(opts)=>{const st="stealth"===b,o=opts||{};return{token:u,name:v,status:b,statusMsg:E,roomName:bn().name,typing:!st&&Boolean(o.typing),stealth:st,...fmDevicePresence(),music:st?null:(o.music??null)}};
async function fmRegisterNotificationWorker(){if(!('serviceWorker'in navigator))throw new Error('このブラウザーは通知に対応していません。');return navigator.serviceWorker.register('/foamia-sw.js',{scope:'/'});}
async function fmShowBrowserNotification(title,options){if(!x.notify||!('Notification'in window)||Notification.permission!=='granted')return;const data=Object.assign({icon:'/apple-touch-icon.png',data:{url:'/'},tag:'foamia-'+Date.now()},options||{});if(x.notifyHideBody&&data.body)data.body=T_("notifyHiddenBody");if(typeof fmSuppressNotifySound==="function"&&fmSuppressNotifySound())data.silent=true;try{if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.ready;await reg.showNotification(title,data);}else new Notification(title,data);}catch(err){try{new Notification(title,data)}catch{}}}
if(x.notify&&'Notification'in window&&Notification.permission==='granted'&&('serviceWorker'in navigator)){fmRegisterNotificationWorker().catch(()=>{});}

/* 経路ごとの表示ラベル。未登録の経路は「読み込み中…」に落ちる。 */
function fmT0(k){var v=fmLoadingLabels[k];return v?T_(v):T_("loading")}
const fmLoadingLabels={send:"ld_send",edit:"ld_edit",delete:"ld_delete",react:"ld_react",vote:"ld_vote",pin:"ld_pin",pinMessage:"ld_pin",unverified:"ld_unverified",markMessageUnverified:"ld_unverified",sync:"ld_sync",syncRoom:"ld_sync",ackRoomSignals:"ld_sync",getAppData:"ld_appdata",getRooms:"ld_rooms",getOlderMessages:"ld_older",createRoom:"ld_createroom",deleteRoom:"ld_deleteroom",updateRoomSettings:"ld_roomsettings",deleteMessage:"ld_delete",editMessage:"ld_edit",toggleReaction:"ld_react",votePoll:"ld_vote",reportMessage:"ld_report",signal:"ld_signal","signal-ack":"ld_signal",sendSignal:"ld_signal",ensureMyPublicUserId:"ld_userid",embedSearch:"ld_embed",foamiaAiChat:"ld_aichat",foamiaAiSession:"ld_aisession",foamiaAiStatus:"ld_aistatus",clefGuardCheck:"ld_guard",clefGuardHealth:"ld_guardhealth",import:"ld_import",image:"ld_image",classify:"ld_classify",media:"ld_media"};
function fmLoadingRender(){
 if(!fmLoadingNode)return;
 const hasBar=fmLoadingPct!==null||fmLoadingTotal>0;
 if(fmLoadingTrackEl)fmLoadingTrackEl.style.display=hasBar?"block":"none";
 if(fmLoadingFillEl){
  let pct=fmLoadingPct;
  if(pct===null&&fmLoadingTotal>0)pct=Math.max(5,Math.min(100,Math.round(fmLoadingDone/fmLoadingTotal*100)));
  fmLoadingFillEl.style.width=(pct===null?4:pct)+"%";
 }
 if(fmLoadingStatEl){
  const stat=(fmLoadingTotal>0&&fmLoadingDone>0)?`${Math.min(fmLoadingDone,fmLoadingTotal)}/${fmLoadingTotal}`:(fmLoadingPct!==null?fmLoadingPct+"%":"");
  fmLoadingStatEl.textContent=stat;
  fmLoadingStatEl.style.display=stat?"":"none";
 }
 if(fmLoadingNoteEl){
  fmLoadingNoteEl.textContent=fmLoadingNoteText||"";
  fmLoadingNoteEl.style.display=fmLoadingNoteText?"":"none";
 }
}
const fmLoadingActive=new Set();let fmLoadingWatch=0;
function fmLoadingStart(label){
  fmLoadingCount++;
  fmLoadingPct=null,fmLoadingDone=0,fmLoadingTotal=0,fmLoadingNoteText="";
  let ended=!1;const st={label:String(label||""),ended:!1,last:Date.now(),api:null};fmLoadingActive.add(st);
  if(!fmLoadingNode&&!fmLoadingTimer){
    fmLoadingTimer=setTimeout(()=>{
      fmLoadingTimer=0;
      if(!fmLoadingCount||fmLoadingNode)return;
      if(!document.getElementById("fmLoadingStyle")){const style=document.createElement("style");style.id="fmLoadingStyle";style.textContent="@keyframes fmLoadingSpin{to{transform:rotate(360deg)}}#fmGlobalLoading .fm-loading-spin{width:16px;height:16px;border:2px solid rgba(13,148,136,.22);border-top-color:var(--teal,#0d9488);border-radius:50%;animation:fmLoadingSpin .75s linear infinite;flex:none}#fmGlobalLoading{position:fixed;z-index:100000;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translateX(-50%);display:flex;align-items:center;gap:9px;max-width:min(calc(92vw/var(--fm-zoom,1)),420px);padding:11px 16px;border:1px solid rgba(13,148,136,.28);border-radius:999px;background:var(--panel,#fff);color:var(--text,#0f172a);box-shadow:0 12px 34px rgba(15,23,42,.2);font:700 13px/1.3 system-ui,sans-serif;pointer-events:none}#fmGlobalLoading .fm-loading-copy{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#fmGlobalLoading .fm-loading-body{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}#fmGlobalLoading .fm-loading-row{display:flex;align-items:baseline;gap:8px;min-width:0}#fmGlobalLoading .fm-loading-stat{font-variant-numeric:tabular-nums;font-size:11.5px;color:var(--teal-dark,#0f766e);flex:none}#fmGlobalLoading .fm-loading-track{display:none;height:4px;border-radius:999px;background:rgba(13,148,136,.16);overflow:hidden}#fmGlobalLoading .fm-loading-fill{display:block;height:100%;width:4%;border-radius:inherit;background:linear-gradient(90deg,#20c5b2,#0d9488);transition:width .25s ease}#fmGlobalLoading .fm-loading-note{display:none;font-weight:500;font-size:11px;line-height:1.4;color:var(--muted,#627478);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";document.head.appendChild(style);}
      const box=document.createElement("div");box.id="fmGlobalLoading";box.setAttribute("role","status");box.setAttribute("aria-live","polite");
      const spin=document.createElement("span");spin.className="fm-loading-spin";spin.setAttribute("aria-hidden","true");
      const body=document.createElement("div");body.className="fm-loading-body";
      const row=document.createElement("div");row.className="fm-loading-row";
      const copy=document.createElement("span");copy.className="fm-loading-copy";copy.textContent=fmT0(label);
      const stat=document.createElement("span");stat.className="fm-loading-stat";
      const track=document.createElement("div");track.className="fm-loading-track";
      const fill=document.createElement("span");fill.className="fm-loading-fill";
      const note=document.createElement("span");note.className="fm-loading-note";
      track.appendChild(fill);row.append(copy,stat);body.append(row,track,note);box.append(spin,body);document.body.appendChild(box);
      fmLoadingNode=box;fmLoadingCopyEl=copy;fmLoadingStatEl=stat;fmLoadingTrackEl=track;fmLoadingFillEl=fill;fmLoadingNoteEl=note;
      fmLoadingRender();
    },420);
  }
  const api=()=>{
    if(ended)return;ended=!0;st.ended=!0;fmLoadingActive.delete(st);fmLoadingCount=Math.max(0,fmLoadingCount-1);
    if(!fmLoadingCount){if(fmLoadingTimer){clearTimeout(fmLoadingTimer);fmLoadingTimer=0}if(fmLoadingNode){fmLoadingNode.remove();fmLoadingNode=null}fmLoadingCopyEl=fmLoadingStatEl=fmLoadingNoteEl=fmLoadingTrackEl=fmLoadingFillEl=null;fmLoadingPct=null;fmLoadingDone=0;fmLoadingTotal=0;fmLoadingNoteText=""}
  };
  /* 進捗を細かく出すAPI。step=歩数(1始まり), percent=0-100, note=補足文。 */
  api.step=(done,total,note)=>{
    if(ended)return;st.last=Date.now();
    const d=Math.max(0,Number(done)|0),t=Math.max(0,Number(total)|0);
    fmLoadingDone=d;fmLoadingTotal=t;fmLoadingPct=null;
    fmLoadingNoteText=note===undefined||note===null?"":String(note);
    if(fmLoadingCopyEl&&note)fmLoadingCopyEl.textContent=fmT0(label);
    fmLoadingRender();
  };
  api.percent=(pct,note)=>{
    if(ended)return;st.last=Date.now();
    const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
    fmLoadingPct=p;fmLoadingDone=0;fmLoadingTotal=0;
    fmLoadingNoteText=note===undefined||note===null?"":String(note);
    fmLoadingRender();
  };
  api.note=(text)=>{
    if(ended)return;st.last=Date.now();
    fmLoadingNoteText=text===undefined||text===null?"":String(text);
    fmLoadingRender();
  };
  st.api=api;
  if(!fmLoadingWatch)fmLoadingWatch=setInterval(()=>{const now=Date.now();for(const g of fmLoadingActive){if(!g.ended&&now-g.last>75000){console.warn("[foamia] loading guard timeout:",g.label);try{g.api()}catch(_e){}}}if(!fmLoadingActive.size){clearInterval(fmLoadingWatch);fmLoadingWatch=0}},10000);
  return api;
}
/* P2Pメディア転送の進捗を読み込み中表示へ反映する (media-progressは送信側が発火)。 */
let fmMediaProgressStop=null,fmMediaProgressTimer=0;
window.addEventListener('foamia:media-progress',ev=>{
 const d=ev&&ev.detail;if(!d||!d.total)return;
 try{
  if(!fmMediaProgressStop)fmMediaProgressStop=fmLoadingStart("media");
  fmMediaProgressStop.step(Math.min(d.total,(Number(d.index)|0)+1),d.total,"P2Pでピアへメディアを転送しています…");
  if(d.done){clearTimeout(fmMediaProgressTimer);fmMediaProgressTimer=setTimeout(()=>{if(fmMediaProgressStop){try{fmMediaProgressStop()}catch(_e){}fmMediaProgressStop=null}},300);return}
  clearTimeout(fmMediaProgressTimer);
  fmMediaProgressTimer=setTimeout(()=>{if(fmMediaProgressStop){try{fmMediaProgressStop()}catch(_e){}fmMediaProgressStop=null}},8000);
 }catch(_e){}
});
function ct(e,t,...n){return new Promise(((resolve,reject)=>{
  if(!window.google||!google.script||!google.script.run)return void reject(new Error("Google Apps Script上で開いてください"));
  const isSync="syncRoom"===t;
  if(isSync&&syncRpcBusy){const err=new Error("前の同期処理の応答を待っています。");err.retryable=!0;return void reject(err)}
  let settled=!1,generation=0;
  const stopLoading=isSync?()=>{}:fmLoadingStart(t);
  if(isSync){syncRpcBusy=!0;generation=++syncRpcGeneration;clearTimeout(syncRpcUnlockTimer)}
  const releaseSync=()=>{if(isSync&&generation===syncRpcGeneration){syncRpcBusy=!1;clearTimeout(syncRpcUnlockTimer);syncRpcUnlockTimer=0}};
  const finish=()=>{stopLoading();releaseSync()};
  const timer=setTimeout(()=>{
    if(settled)return;settled=!0;finish();
    const err=new Error("通信がタイムアウトしました");err.retryable=!0;reject(err);
    if(isSync&&generation===syncRpcGeneration)syncRpcUnlockTimer=setTimeout(()=>{if(generation===syncRpcGeneration){syncRpcBusy=!1;syncRpcUnlockTimer=0}},90000);
  },e);
  google.script.run.withSuccessHandler(value=>{if(settled)return;settled=!0;clearTimeout(timer);finish();resolve(value)}).withFailureHandler(error=>{
    if(settled)return;settled=!0;clearTimeout(timer);finish();
    const message=error&&error.message?String(error.message):"通信エラー",err=new Error(message.replace(/^Error:\s*/,"")); /* 8.3.47: 正規表現の二重エスケープを修正（Error: 接頭辞を除去できるように） */
    err.retryable=/通信|タイムアウト|混雑|混み合|再試行|試してください|サーバーが忙しい/i.test(message)||!error||!error.message;reject(err);
  })[t](...n);
}))}
const lt=(e,...t)=>ct(15e3,e,...t),dt=(e,...t)=>ct(25e3,e,...t),mt=new Map,ut=new Map;function pt(){mt.clear(),ut.clear()}
/* WebRTC peer transport. GAS is only the short-lived signaling/authentication fallback;
   accepted message records are still confirmed by the server and stored in Sheets. */
const fmChat=(()=>{
  const WORKER_BASE=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})();
  const FOAMIA_CLIENT_VERSION="9.1.2.0";
  const wsPending=new Map(), pendingSignals=[], importingRooms=new Set();
  let ws=null, wsRoom="", wsAttempt=0, wsReconnectTimer=0, wsPingTimer=0, tier="ws", lastD1ProbeAt=0, wsLastPong=0, d1ProbeMs=5000, wsIdentityReady=!1, wsAuthLastSent=0, d1NetDownAt=0, wsAuthRejected=0;

  const wsUrlFor=(roomId,token,since)=>{
    const base=WORKER_BASE.replace(/^http:/i,"ws:").replace(/^https:/i,"wss:").replace(/\/+$/,"");
    return `${base}/__chat/ws?room=${encodeURIComponent(roomId)}&token=${encodeURIComponent(token)}&since=${encodeURIComponent(String(since||0))}&clientVersion=${encodeURIComponent(FOAMIA_CLIENT_VERSION)}`;
  };

  function rejectAllWsPending(reason){
    for(const [id,p] of wsPending.entries()){
      clearTimeout(p.timer);
      p.reject(Object.assign(new Error(reason||"ws_closed"),{retryable:true}));
      wsPending.delete(id);
    }
  }

  function closeWs(){
    wsIdentityReady=!1;wsAuthLastSent=0;
    if(wsReconnectTimer){clearTimeout(wsReconnectTimer);wsReconnectTimer=0}
    if(wsPingTimer){clearInterval(wsPingTimer);wsPingTimer=0}
    if(ws){
      try{ws.onopen=null;ws.onmessage=null;ws.onclose=null;ws.onerror=null;ws.close()}catch{}
      ws=null;
    }
    rejectAllWsPending("ws_closed");
  }

  function scheduleWsReconnect(roomId){
    if(wsReconnectTimer||!navigator.onLine||roomId!==q)return;
    const baseDelay=wsAttempt===0?500:Math.min(30000,1500*Math.pow(2,Math.min(4,wsAttempt-1)));
    const jitter=Math.round(baseDelay*(0.8+Math.random()*0.4));
    wsAttempt=Math.min(6,wsAttempt+1);
    wsReconnectTimer=setTimeout(()=>{
      wsReconnectTimer=0;
      if(q===roomId&&navigator.onLine)connectWs(roomId);
    },jitter);
  }

  async function sendWsAccountAuth(sock){
    if(!sock||sock.readyState!==1||ws!==sock)return;
    try{
      const api=window.__foamiaAccountSession;
      if(api&&typeof api.getChatSession==="function")await Promise.resolve(window.__foamiaAccountSessionReady);
      const session=api&&typeof api.getChatSession==="function"?await api.getChatSession(u):null;
      if(ws!==sock||sock.readyState!==1)return;
      sock.send(JSON.stringify({type:"account-auth",accountSession:session?session.token:""}));
      wsAuthLastSent=Date.now();
    }catch(error){
      wsIdentityReady=!1;
      if(error&&error.httpStatus===401)__fmHandleAccount401(401,error.code,error.message);
      if(typeof gt==="function")gt("Foamia Accountの認証を更新できません。ログイン状態を確認してください。");
    }
  }
  function connectWs(roomId){
    /* 同期ループ(pn)からの毎サイクル再接続でバックオフを無効化しない:
       同一ルームの再接続待機中は scheduleWsReconnect のタイマーに任せる (ルーム切替時は wsRoom が違い即時接続) */
    if(wsReconnectTimer&&wsRoom===roomId)return;
    /* サーバー側の制限 (close 4003) 後は 10 分間 WS 再試行を行わず HTTP 経路で継続する */
    if(wsAuthRejected&&Date.now()-wsAuthRejected<600000)return;
    if(!window.WebSocket||!u||!roomId||!navigator.onLine)return;
    if(ws&&wsRoom===roomId&&ws.readyState===1&&wsLastPong&&Date.now()-wsLastPong>6e4)closeWs();
    if(ws&&wsRoom===roomId&&(ws.readyState===0||ws.readyState===1))return;
    closeWs();
    wsRoom=roomId;
    try{
      const sock=new WebSocket(wsUrlFor(roomId,u,Z||0));
      ws=sock;
      setTimeout(()=>{if(ws===sock&&sock.readyState===0){try{sock.close()}catch{}}},10000);
      sock.onopen=()=>{
        if(ws!==sock||q!==roomId){try{sock.close()}catch{}return}
        __markBoot("wsConnected");
        wsAttempt=0;
        wsLastPong=Date.now();
        wsIdentityReady=!1;wsAuthLastSent=0;
        tier="ws";
        if(wsPingTimer)clearInterval(wsPingTimer);
        sendWsAccountAuth(sock);
        wsPingTimer=setInterval(()=>{
          if(ws===sock&&sock.readyState===1){
            if(wsLastPong&&Date.now()-wsLastPong>6e4){try{sock.close()}catch{}return}
            try{sock.send(JSON.stringify({type:"ping"}))}catch{}
            {const nowT=Date.now(),exp=Number(window.__fmWsAuthExp||0);if(nowT-wsAuthLastSent>=12e5||(exp>0&&exp-nowT<85000))sendWsAccountAuth(sock)}
            window.__fmPresTick=(window.__fmPresTick||0)+1;if(window.__fmPresTick%2===0)sendWsPresence();
          }
        },25000);
        sendWsPresence();
        if(typeof mn==="function")mn();
      };
      sock.onmessage=ev=>{
        if(ws!==sock||q!==roomId)return;
        let d;try{d=JSON.parse(ev.data)}catch{return}
        if(!d||typeof d!=="object")return;
        wsLastPong=Date.now();
        if(d.type==="pong")return;
        if(d.type==="account-auth-ack"){
          if(!d.ok){wsIdentityReady=!1;const _ae=String(d.error||"");
            /* ミュート等のサーバー側制限 (close 4003) は再ログインで解決しないため、サーバーの文言をそのまま伝える */
            if(/account_session|session_expired|session_revoked|device_session_invalid/i.test(_ae)){
              /* 9.1.9.31: 証明単位の失敗は __fmHandleAccount401 内で証明再発行して回復する。
                 その場合でも __handled=true が返るので、再ログイン案内は出さない。 */
              const __handled=__fmHandleAccount401(401,d.error,d.error);
              if(!(__handled&&/account_session_invalid|account_session_expired/i.test(_ae))&&typeof gt==="function")gt("Foamia Accountの認証を確認できませんでした。再ログインしてください。");
            }else{
              wsAuthRejected=Date.now();
              /* 9.1.9.142: ミュート等の制限は文言トーストではなく制限画面へ */
              if(d.restriction&&typeof fmShowRestrictionScreen==="function")fmShowRestrictionScreen(d.restriction);
              else if(typeof gt==="function")gt(_ae||"WebSocket接続がサーバー側で制限されました。HTTP経路でチャットを続けます。");
            }
            return}
          wsIdentityReady=!0;window.__fmWsAuthExp=Number(d.expiresAt)||0;wsAuthRejected=0;
          if(d.myAuthorId)fmSetAuthorIdentity(d.myAuthorId,d.publicId,d.myAuthorAliases);
          rt();sendWsPresence();
          if(typeof pn==="function")setTimeout(()=>pn(),100);
          return;
        }
        if(d.type==="account-auth-required"){
          /* 9.1.9.31: 証明の再発行で回復する場合は再ログイン案内を出さない */
          wsIdentityReady=!1;const __reqHandled=__fmHandleAccount401(401,"account_session_expired",d.error||"");if(!__reqHandled&&typeof gt==="function")gt("Foamia Accountのログイン認証が期限切れです。ログイン画面へ移動します。");return;
        }
        if(d.type==="rpc-ack"&&d.reqId){
          const p=wsPending.get(String(d.reqId));
          if(p){
            clearTimeout(p.timer);
            wsPending.delete(String(d.reqId));
            if(d.ok)p.resolve(d);
            else{if(Number(d.status)===401)__fmHandleAccount401(401,d.code,d.error);if(d.restriction&&typeof fmShowRestrictionScreen==="function")fmShowRestrictionScreen(d.restriction);p.reject(Object.assign(new Error(d.error||"ws_rpc_error"),{httpStatus:d.status||500,code:d.code||"",restriction:d.restriction||null,retryable:(d.status||500)>=500||d.status===429}));}
          }
          return;
        }
        if(typeof window.__fmOnWsEvent==="function")window.__fmOnWsEvent(d,roomId);
      };
      sock.onclose=(ev)=>{
        if(ws===sock){
          ws=null;wsIdentityReady=!1;wsAuthLastSent=0;
          if(wsPingTimer){clearInterval(wsPingTimer);wsPingTimer=0}
          rejectAllWsPending("ws_disconnected");
          if(tier==="ws")tier="d1-http";
          /* 4003 = サーバー側の制限 (restricted)。同じトークンでの即時再試行を繰り返しても必ず拒否されるため、
             10分間のクールダウンを設け HTTP 経路で継続する (account-auth-ack ok 経由で制限が解けたら再開)。 */
          if(ev&&ev.code===4003&&(!wsAuthRejected||Date.now()-wsAuthRejected>=600000)){
            wsAuthRejected=Date.now();
            /* account-auth-ack を介さず 4003 で切られた経路 (未認証フレームでの制限照合) でも利用者に一度だけ伝える */
            if(typeof gt==="function")gt("WebSocket接続がサーバー側で制限されました。HTTP経路でチャットを続けます。");
            try{console.warn("[foamia] WebSocket closed 4003 (restricted) — WebSocket接続を10分間停止し、HTTP経路で継続します")}catch(_e){}
          }
          if(!(ev&&ev.code===4003))scheduleWsReconnect(roomId);
          if(typeof pn==="function")setTimeout(()=>pn(),150);
        }
      };
      sock.onerror=()=>{/* onclose handles downgrade and reconnect */};
    }catch{
      ws=null;
      if(tier==="ws")tier="d1-http";
      scheduleWsReconnect(roomId);
    }
  }

  function sendWsPresence(){
    if(!ws||ws.readyState!==1||typeof bn!=="function")return;
    try{
      ws.send(JSON.stringify({
        type:"presence",
        presence:fmBuildPresence({
          typing:!document.hidden&&x.shareTyping&&le
        })
      }));
    }catch{}
  }

  function callWs(type,payload){
    return new Promise((resolve,reject)=>{
      if(!ws||ws.readyState!==1)return reject(Object.assign(new Error("ws_not_open"),{retryable:true}));
      const reqId="w_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,7);
      const timer=setTimeout(()=>{
        wsPending.delete(reqId);
        reject(Object.assign(new Error("ws_timeout"),{retryable:true}));
      },("send"===type||"edit"===type)?10000:5000);
      wsPending.set(reqId,{resolve,reject,timer});
      try{ws.send(JSON.stringify({type,reqId,payload}))}
      catch(err){clearTimeout(timer);wsPending.delete(reqId);reject(Object.assign(err||{},{retryable:true}))}
    });
  }

  async function callD1Http(route,payload){
    const stopLoading=fmLoadingStart(route);
    const ctrl=typeof AbortController!=="undefined"?new AbortController():null;
    const tId=ctrl?setTimeout(()=>ctrl.abort(),("send"===route||"edit"===route)?12000:8000):0;
    try{
      const requestPayload=Object.assign({},payload||{});
      const accountApi=window.__foamiaAccountSession;
      if(accountApi&&typeof accountApi.getChatSession==="function"){
        await Promise.resolve(window.__foamiaAccountSessionReady);
        const accountSession=await accountApi.getChatSession(u);
        if(accountSession)requestPayload.accountSession=accountSession.token;
      }
      const res=await fetch(WORKER_BASE+"/__chat/"+route,{
        method:"POST",
        headers:{"Content-Type":"application/json","X-Foamia-Client-Version":FOAMIA_CLIENT_VERSION},
        body:JSON.stringify(requestPayload),
        signal:ctrl?ctrl.signal:undefined
      });
      const data=await res.json().catch(()=>({ok:false,error:"応答を読み取れませんでした"}));
      if(data&&data.maintenance)fmActivateMaintenance();if(data&&data.renewal&&typeof window.__fmShowRenewal==="function")window.__fmShowRenewal();if(data&&data.restriction)fmShowRestrictionScreen(data.restriction);
      if(res.ok&&data&&data.ok!==false){
        if(tier==="gas")tier="d1-http";
        return data;
      }
      if(res.status>=400&&res.status<500){
        if(res.status===401)__fmHandleAccount401(401,data&&data.code,data&&data.error);
        if(res.status===429)throw Object.assign(new Error(data&&data.error||"送信が速すぎます。少し待ってから再度お試しください。"),{httpStatus:429,code:"rate_limited",retryable:true});
        const isRouteFallback=(res.status===404&&!(data&&data.code==="entity_not_found"))||res.status===405||res.status===426;
        if(!isRouteFallback){
          throw Object.assign(new Error(data&&data.error||"リクエストエラー"),{httpStatus:res.status,code:data&&data.code||"",retryable:false});
        }
      }
      throw Object.assign(new Error(data&&data.error||"d1_http_error"),{httpStatus:res.status||500,code:data&&data.code||(data&&data.maintenance?"maintenance":""),maintenance:Boolean(data&&data.maintenance),retryable:!(data&&data.maintenance)});
    }finally{if(tId)clearTimeout(tId);stopLoading()}
  }

  async function rpcCore(action,payload,gasFallback){
    const routeMap={send:"send",edit:"edit",delete:"delete",react:"react",vote:"vote",pin:"pin",unverified:"unverified",signal:"signal","signal-ack":"signal-ack",sync:"sync"};
    const route=routeMap[action]||action;
    const requiresImageGuardWorker=action==="send"&&Boolean(payload&&(payload.imageUrl||(payload.meta&&payload.meta.type==="images")||(typeof payload.senderAvatar==="string"&&/^data:image\//i.test(payload.senderAvatar))));
    // 1. WebSocket (Worker DO)
    if(action!=="sync"&&ws&&ws.readyState===1&&wsIdentityReady&&(!payload||!payload.roomId||payload.roomId===wsRoom)){
      try{return await callWs(action,payload)}
      catch(err){if(err&&(err.code==="guard_unavailable"||err.code==="ngword_check_unavailable"))throw err;if(err&&(err.code==="maintenance"||err.maintenance)){fmActivateMaintenance();throw err}if(err&&err.httpStatus===429)throw err;if(err&&err.httpStatus>=400&&err.httpStatus<500&&err.code!=="room_mismatch")throw err;if(action==="react"&&err&&/^(ws_timeout|ws_disconnected|ws_closed)$/.test(String(err.message||"")))throw Object.assign(new Error("応答が確認できなかったため、リアクションを再送しませんでした（反映は次の同期で確認されます）"),{retryable:false,code:"ws_result_unknown"})}
    }
    // 2. HTTP (Worker D1)
    /* 直前(25秒以内)にネットワーク層で失敗している場合は再試行せず即座に明確なエラーで返す。
       ネットワーク断ではフォールバック (gasFallback→同一 Worker への再 POST) も必ず失敗するため、
       同一サイクルの二重リクエスト・コンソールへのエラー二重出力 (ERR_ADDRESS_UNREACHABLE 連発) を防ぐ。
       25秒経過で自動的に再プローブし、復旧時は通常経路に戻る。 */
    if(d1NetDownAt>0&&Date.now()-d1NetDownAt<25000){
      throw Object.assign(new Error("チャットサーバーに接続できません（ネットワークエラー）。通信環境・フィルタ設定を確認してください"),{code:"network_unreachable",retryable:true});
    }
    const shouldTryD1=(tier!=="gas")||(Date.now()-lastD1ProbeAt>=d1ProbeMs);
    if(shouldTryD1){
      if(tier==="gas")lastD1ProbeAt=Date.now();
      try{
        const res=await callD1Http(route,payload);
        d1NetDownAt=0;
        d1ProbeMs=5000;
        if(!ws||ws.readyState!==1)scheduleWsReconnect(q);
        return res;
      }catch(err){
        if(err&&(err.code==="guard_unavailable"||err.code==="ngword_check_unavailable"))throw err;
        if(err&&(err.code==="maintenance"||err.maintenance)){fmActivateMaintenance();throw err;}
        if(err&&err.httpStatus===429)throw err;
        if(err&&err.httpStatus>=400&&err.httpStatus<500)throw err;
        tier="gas";
        d1ProbeMs=Math.min(25000,(d1ProbeMs||5000)*2);
        if(requiresImageGuardWorker){
          if(err&&(err.httpStatus===undefined||err.httpStatus===0)&&err.httpStatus===undefined)d1NetDownAt=Date.now();
          throw Object.assign(new Error("画像付き投稿はAI判定に対応したWorker経由でのみ送信できます。Workerへの接続が戻ってから再試行してください。"),{code:"image_guard_worker_required",retryable:true});
        }
        if(err&&(err.httpStatus===undefined||err.httpStatus===0)){
          /* 25 秒のサーキットブレーカは D1 リクエスト自体のトランスポート失敗のみ対象。
             account_network 等の認証経路の一時障害 (httpStatus:0) はフォールバック打ち切りのみで、直後の再試行は可能にする。 */
          if(err.httpStatus===undefined)d1NetDownAt=Date.now();
          throw Object.assign(new Error("チャットサーバーに接続できません（ネットワークエラー）。通信環境・フィルタ設定を確認してください"),{code:"network_unreachable",retryable:true});
        }
      }
    }
    // Image attachments must go through the Worker so the signed Sarashina image proof is verified.
    if(requiresImageGuardWorker)throw Object.assign(new Error("画像付き投稿はAI判定に対応したWorker経由でのみ送信できます。Workerへの接続が戻ってから再試行してください。"),{code:"image_guard_worker_required",retryable:true});
    // 3. HTTP (GAS fallback). GAS compatibility RPC is device/guest-scoped and cannot
    // preserve Firebase Account identity. Never silently post/sync as a different person.
    try{await Promise.resolve(window.__foamiaAccountSessionReady)}catch{}
    if(fmIsAccountSignedIn())throw Object.assign(new Error("Foamia Accountの本人IDを維持できないため、代替通信を停止しました。Workerへの接続が戻ると自動で再試行します。"),{code:"account_identity_fallback_blocked",retryable:true});
    return await gasFallback();
  }

  // WebSocket / D1 / GAS のどの経路でも、利用者が待っている処理を同じローディング表示で可視化する。
  // callD1Http / ct 側の表示と重なっても参照カウントで最後の処理が終わるまで維持する。
  async function rpc(action,payload,gasFallback){
    const stopLoading=fmLoadingStart(action);
    try{return await rpcCore(action,payload,gasFallback)}
    finally{stopLoading()}
  }

  function queueSignal(item){
    if(!item)return;
    pendingSignals.push(item);
    while(pendingSignals.length>20)pendingSignals.shift();
  }
  let signalRetryTimer=0;
  async function flushSignals(){
    if(!pendingSignals.length||!navigator.onLine)return;
    const copy=pendingSignals.splice(0,pendingSignals.length);
    let requeued=false;
    for(const item of copy){
      try{
        await rpc("signal",{roomId:item.roomId,toAuthorId:item.toAuthorId,clientToken:u,sigPayload:item.sigPayload},()=>lt("sendSignal",item.roomId,item.toAuthorId,u,item.sigPayload));
      }catch(err){
        /* ERR_CONNECTION_CLOSED 等の一時的な切断で signal を失わない。
           40秒以内のものは少し待って自動再送し、壊れたままにしない。 */
        if((!err||err.retryable!==false)&&Date.now()-item.createdAt<40000){queueSignal(item);requeued=true}
      }
    }
    if(requeued&&!signalRetryTimer){
      signalRetryTimer=setTimeout(()=>{signalRetryTimer=0;flushSignals().catch(()=>{})},3000);
    }
  }
  /* bfcache: 戻る/進むで復帰すると WebSocket はブラウザに閉じられている
     （"WebSocket failed: Page entered Back-Forward Cache"）。
     pagehide(persisted) で自分から閉じ、pageshow(persisted) で再接続＋
     同期＋signal再送を行う。死んだWSを掴んだままにしない。 */
  window.addEventListener("pagehide",event=>{
    if(event&&event.persisted)closeWs();
  });
  window.addEventListener("pageshow",event=>{
    if(!event||!event.persisted)return;
    closeWs();
    wsAttempt=0;d1NetDownAt=0;
    if(q&&navigator.onLine)connectWs(q);
    setTimeout(()=>{try{flushSignals().catch(()=>{})}catch{}try{if(typeof pn==="function")pn()}catch{}},300);
  });

  async function maybeImportHistory(roomId,msgs,serverImported){
    if(!roomId||!u)return;
    if(Array.isArray(msgs)&&msgs.length>0){try{l("f-d1-imp-"+roomId,"1")}catch{}return}
    if(serverImported){try{l("f-d1-imp-"+roomId,"1")}catch{}return}
    if(c("f-d1-imp-"+roomId,"")==="1")return;
    if(importingRooms.has(roomId))return;
    importingRooms.add(roomId);
    const stopImport=fmLoadingStart("import");
    try{
      stopImport.step(1,3,"同期バックエンドから履歴を取得しています…");
      const gasRes=await lt("syncRoom",roomId,0,"",{token:u,name:v,status:b,statusMsg:E,roomName:bn().name,typing:!1,stealth:!0,...fmDevicePresence(),music:null});
      const gasMsgs=(gasRes&&Array.isArray(gasRes.messages))?gasRes.messages.slice(-2000):[];
      stopImport.step(2,3,(gasMsgs.length?gasMsgs.length+"件":"履歴")+"をWorkerへ取り込んでいます…");
      const impRes=await callD1Http("import",{room:roomId,roomId,clientToken:u,messages:gasMsgs,pinnedMessage:gasRes&&gasRes.pinnedMessage||null});
      if(impRes&&impRes.ok){
        try{l("f-d1-imp-"+roomId,"1")}catch{}
        if(roomId===q){
          stopImport.step(3,3,"取り込んだルームを再同期しています…");
          const d1Sync=await callD1Http("sync",{roomId,since:0,clientToken:u,presence:fmBuildPresence({typing:!1,music:null})}).catch(()=>null);
          const list=(d1Sync&&Array.isArray(d1Sync.messages))?d1Sync.messages:gasMsgs;
          if(list.length){
            const frag=document.createDocumentFragment();
            list.forEach(m=>{an(m,!0,frag,!1,!0)});
            if(frag.childNodes.length){
              requestAnimationFrame(()=>{a("messagesInner").appendChild(frag);tn();fmReorderMessages();nn()});
            }
          }
          if(d1Sync&&d1Sync.pinnedMessage!==undefined){K=d1Sync.pinnedMessage;Sn()}
        }
      }
    }catch{}finally{importingRooms.delete(roomId);stopImport()}
  }

  return {
    connectWs,closeWs,sendWsPresence,rpc,queueSignal,flushSignals,maybeImportHistory,
    clearRestriction:()=>{wsAuthRejected=0},
    isWsConnected:()=>Boolean(ws&&ws.readyState===1&&wsIdentityReady&&wsRoom===q),
    get tier(){return tier}
  };
})();
/* ログインが切れたときのゲスト初期名。何通りか用意してランダムに選ぶ。 */
const FM_GUEST_NAMES=["ゲスト@気ままに勉強中","ゲスト@のんびり休憩中","ゲスト@ふらっと立ち寄り","ゲスト@ゆるっと雑談中","ゲスト@ほのぼの散歩中","ゲスト@まったり作業中","ゲスト@そよ風に吹かれて","ゲスト@星空を眺め中","ゲスト@お茶を飲みながら","ゲスト@今日もマイペース","ゲスト@ひなたぼっこ中","ゲスト@ゆるふわ見学中"];
let fmGuestProfileResetDone=false;
function fmResetGuestProfile(){
  /* 名前・アイコン・ステータスを初期化する。l() 経由なので
     localStorage と IndexedDB フォールバックの両方に反映され、
     古いアカウントのプロフィールが復活しない。 */
  let idx=0;try{const a=new Uint32Array(1);crypto.getRandomValues(a);idx=a[0]%FM_GUEST_NAMES.length}catch{idx=Math.floor(Math.random()*FM_GUEST_NAMES.length)}
  v=FM_GUEST_NAMES[idx];y="";w="";b="online";E="";
  fmAvatarImageGuardToken=null;window.__fmAvatarGuardFailedFor=null;try{localStorage.removeItem("foamia-avatar-legacy-v1")}catch{}
  l("foamia-chat-nickname",v);l("foamia-avatar","");l("foamia-status",b);l("foamia-status-msg","");
  /* 過去投稿の表示名・アイコン（履歴）は書き換えない。今後の投稿分だけ初期化する。 */
  if(typeof rt==="function")rt();
}
window.addEventListener("foamia:account-auth-changed",ev=>{
  const detail=ev&&ev.detail||{};
  if(detail.authenticated)fmGuestProfileResetDone=false;
  /* expired は、トークン更新を試しても401だった／Firebase側で
     セッション無効が確定したときだけ立つ（c/index.html の
     redirectToAccountLogin）。通常の未ログイン通知や初期復元では
     立たないため、ログイン中の人を誤って初期化しない。
     同じ期限切れで何度も名前が変わらないよう1回だけ初期化する。 */
  if(detail.expired&&!fmGuestProfileResetDone){fmGuestProfileResetDone=true;fmResetGuestProfile()}
  /* トークンは作者ID束縛のため、アカウント切替後は次回送信で再確認させる。
     キャッシュ自体は消さない（初期ログイン復元でもこのイベントが飛ぶため）。
     作者が変わっていればサーバーが428を返し、再送経路でキャッシュを
     捨てて再判定する。 */
  fmAvatarImageGuardToken=null;
  /* 9.1.9.31: 画像判定トークンは「作者ID＋画像ハッシュ」に束縛される。
     アカウント切替・ログイン/ログアウト時には共有キャッシュ
     （fmImageGuardTokenCache）も捨てる。残っていると旧名義のトークンが
     再利用され、ログイン後の最初の送信が image_guard_invalid(428) で
     一度失敗してから再判定になっていた。 */
  fmClearImageGuardTokenCache();
  fmAccountAuthEpoch++;
  /* 取り消し跡の非表示はログイン中のみ有効。ログイン/ログアウト切替に
     再読み込みなしで追随させる（表示中メッセージを再描画）。 */
  if(x.hideRetracted){try{U.forEach((msg,id)=>{const n=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(n)Yt(n,msg)})}catch{}}
  if(te)fmSyncNeedsAuthRefresh=!0;
  fmChat.clearRestriction();fmChat.closeWs();fmChat.connectWs(q);
  if(typeof pn==="function")setTimeout(()=>pn(),150);
});
/* 9.1.9.149: 起動時の期限切れが app.js の読み込みより先に確定した場合の取りこぼしを防ぐ。 */
setTimeout(()=>{if(window.__fmAuthExpiredPending&&!fmGuestProfileResetDone){fmGuestProfileResetDone=true;fmResetGuestProfile()}},0);
window.addEventListener("foamia:account-profile",event=>{
  const detail=event&&event.detail||{};
  /* 9.1.9.24: プロフィールは明示的にセット／保存したときだけ反映する。
     受動同期（ログイン復元・ページ読み込み・定期同期）の通知では
     名前・アイコンを書き換えたり消したりしない。 */
  if(detail.explicit!==true)return;
  if(detail.name){v=String(detail.name).slice(0,30);l("foamia-chat-nickname",v)}
  if(typeof detail.avatar==="string"&&(!detail.avatar||/^https:\/\//i.test(detail.avatar)||/^data:image\/(png|jpeg|webp|gif);base64,/i.test(detail.avatar))){const avatarChanged=detail.avatar!==y;y=detail.avatar;w=y;if(avatarChanged){fmAvatarImageGuardToken=null}l("foamia-avatar",y)}
  rt();
});
/* /accounts でプロフィールを明示保存したら（storageイベント）、開いたままの
   チャットにも反映する。これが無いと環境によっては
   再読み込みまで「ゲスト／アイコンなし」のままに見えた。 */
window.addEventListener("storage",event=>{
  if(!event||(event.key!=="foamia-chat-nickname"&&event.key!=="foamia-avatar"))return;
  if(event.key==="foamia-chat-nickname"&&event.newValue)v=String(event.newValue).slice(0,30);
  if(event.key==="foamia-avatar"){const next=event.newValue||"";if(next!==y){y=next;w=y;fmAvatarImageGuardToken=null}}
  if(typeof rt==="function")rt();
});
const P2P=(()=>{
  const links=new Map(), pendingTimers=new Map(), p2pMessageIds=new Set(), rxWindows=new Map(), forwarded=new Map(), mediaReceive=new Map(), mediaUrls=new Map(), mediaAcks=new Map(), seenSignalNonces=new Map(), MAX_PEERS=8, MAX_PACKET=60000, E2EE_SUITE="ecdh-p2p-p256-aesgcm256", E2EE_REPLAY_WINDOW=64, ICE=[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}].concat(Array.isArray(window.FOAMIA_ICE_EXTRA)?window.FOAMIA_ICE_EXTRA:[]), CHANNEL="foamia-chat-v1";
  let room="", currentMode="sheets", roomUserCount=0, ringTopology=false, modeRoom="", pendingMode="sheets", pendingSince=0, retryTimers=new Map(), cooldowns=new Map(), legacyUntil=new Map(), p2pTyping=new Map();
  const hasE2ee=()=>Boolean(window.crypto&&crypto.subtle&&typeof crypto.getRandomValues==="function");
  const fmP2pIpProtect=()=>c("f-p2p-ip-protect","1")!=="0";
  const fmHasTurnRelay=()=>ICE.some(s=>Array.isArray(s&&s.urls)?s.urls.some(u=>/^turns?:/i.test(String(u||""))):/^turns?:/i.test(String(s&&s.urls||"")));
  const fmStripDirectIce=sdp=>String(sdp||"").split(/\r?\n/).filter(line=>!/^a=candidate:.*\btyp\s+(host|srflx|prflx)\b/i.test(line)).join("\r\n");
  const teEnc=new TextEncoder(), tdDec=new TextDecoder();
  const b64Enc=bytes=>{let s="";for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(i+0x8000,bytes.length)));return btoa(s)};
  const b64Dec=str=>{const s=atob(String(str||"")),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b};
  const e2eeAad=(roomId,fromId,toId,seq)=>teEnc.encode(["foamia-p2p-v1",String(roomId||""),String(fromId||""),String(toId||""),String(seq)].join("\0"));
  async function ensureKx(rec){
    if(!rec||!hasE2ee())return null;
    if(rec.kxPromise)return rec.kxPromise;
    rec.kxPromise=(async()=>{
      const pair=await crypto.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},!1,["deriveBits"]);
      const raw=new Uint8Array(await crypto.subtle.exportKey("raw",pair.publicKey));
      rec.kxPair=pair;rec.kxPubB64=b64Enc(raw);rec.kxNonce=randomId().replace(/[^a-zA-Z0-9_-]/g,"").slice(0,32);
      return rec;
    })().catch(()=>{rec.kxPromise=null;return null});
    return rec.kxPromise;
  }
  async function sendHello(rec){
    if(!rec||!rec.dc||rec.dc.readyState!=="open")return;
    const base={v:1,type:"hello",roomId:q,authorId:f,from:String(f),ver:String(window.__FOAMIA_APP_VERSION__||"9.1.2.0")};
    try{
      const kx=await ensureKx(rec);
      if(kx&&kx.kxPubB64&&kx.kxNonce&&rec.dc&&rec.dc.readyState==="open"){
        base.enc=E2EE_SUITE;base.pub=kx.kxPubB64;base.kxNonce=kx.kxNonce;
      }
      if(rec.dc&&rec.dc.readyState==="open"&&links.get(rec.id)===rec)rec.dc.send(JSON.stringify(base));
    }catch{}
  }
  async function deriveP2pKey(rec,peerPubB64,peerNonce){
    if(!rec||!hasE2ee()||typeof peerPubB64!=="string"||!/^[A-Za-z0-9+/]+={0,2}$/.test(peerPubB64)||!/^[a-zA-Z0-9_-]{8,64}$/.test(String(peerNonce||"")))return false;
    const peerRaw=b64Dec(peerPubB64);if(peerRaw.length!==65||peerRaw[0]!==4)return false;
    await ensureKx(rec);
    if(!rec.kxPair||!rec.kxNonce||links.get(rec.id)!==rec)return false;
    const peerKey=await crypto.subtle.importKey("raw",peerRaw,{name:"ECDH",namedCurve:"P-256"},!1,[]);
    const sharedBits=await crypto.subtle.deriveBits({name:"ECDH",public:peerKey},rec.kxPair.privateKey,256);
    const hkdfKey=await crypto.subtle.importKey("raw",sharedBits,"HKDF",!1,["deriveKey"]);
    const ids=[String(f),String(rec.id)].sort(),nonces=[String(rec.kxNonce),String(peerNonce)].sort();
    const salt=teEnc.encode([String(rec.roomId||q),ids[0],ids[1],nonces[0],nonces[1]].join("|"));
    const aesKey=await crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt,info:teEnc.encode("foamia-p2p-e2ee-v1")},hkdfKey,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);
    const pubPair=[String(rec.kxPubB64||""),String(peerPubB64)].sort();
    const fpHash=new Uint8Array(await crypto.subtle.digest("SHA-256",teEnc.encode(["foamia-ckv-v1",String(rec.roomId||q),ids[0],ids[1],pubPair[0],pubPair[1]].join("|"))));
    const fpGroups=[];for(let i=0;i<6;i++){const v=((fpHash[i*4]<<24)|(fpHash[i*4+1]<<16)|(fpHash[i*4+2]<<8)|fpHash[i*4+3])>>>0;fpGroups.push(String(v%100000).padStart(5,"0"))}
    if(links.get(rec.id)!==rec)return false;
    rec.e2ee={ready:!0,required:!0,key:aesKey,txSeq:0,rxMaxSeq:-1,rxSeen:new Set(),peerNonce:String(peerNonce),decryptFails:0,safetyNumber:fpGroups.join("-")};
    return true;
  }
  function checkReplaySeq(e2ee,seq){
    if(!e2ee||!Number.isInteger(seq)||seq<0)return false;
    if(e2ee.rxSeen.has(seq))return false;
    if(e2ee.rxMaxSeq>=0&&seq<=e2ee.rxMaxSeq-E2EE_REPLAY_WINDOW)return false;
    e2ee.rxSeen.add(seq);
    if(seq>e2ee.rxMaxSeq)e2ee.rxMaxSeq=seq;
    for(const s of Array.from(e2ee.rxSeen))if(s<=e2ee.rxMaxSeq-E2EE_REPLAY_WINDOW)e2ee.rxSeen.delete(s);
    return true;
  }
  const randomId=()=>{try{return crypto.randomUUID()}catch{return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
  // v7.12.0: helloで交換したバージョンから相手のP2P対応度を判定。旧クライアント(7.11以前)は小人数時に不要リンクを切断するため、小人数モードでは接続後に旧版と判明した相手へは5分間再接続しない。
  const fmP2pVerAtLeast=(ver,min)=>{try{const p=String(ver||"").split(".").map(x=>parseInt(x,10)||0),m=String(min||"").split(".").map(x=>parseInt(x,10)||0);for(let i=0;i<Math.max(p.length,m.length);i++){const a=p[i]||0,b=m[i]||0;if(a>b)return!0;if(a<b)return!1}return!0}catch{return!0}};
  const onlinePeer=id=>Array.isArray(O)&&O.some(x=>x&&x.id===id&&x.roomId===q);
  const connected=()=>Array.from(links.values()).filter(x=>x.dc&&x.dc.readyState==="open").length;
  function attachChannel(rec,dc){
    if(!dc||dc.label!==CHANNEL){try{dc&&dc.close()}catch{}return}
    rec.dc=dc;dc.binaryType="arraybuffer";dc.onopen=()=>{sendHello(rec)};
    dc.onmessage=ev=>{try{if(typeof ev.data!=="string"||ev.data.length>MAX_PACKET||teEnc.encode(ev.data).byteLength>MAX_PACKET)return;const packet=JSON.parse(ev.data);if(packet&&packet.type==="enc"){decryptAndReceive(rec,packet);return}receive(rec.id,packet)}catch{}};
    dc.onclose=()=>{if(rec.dc===dc){rec.dc=null;if(links.get(rec.id)===rec){cooldowns.set(rec.id,Date.now()+5000);drop(rec.id)}}};dc.onerror=()=>{};
  }
  async function decryptAndReceive(rec,env){
    if(!rec||!rec.e2ee||!rec.e2ee.ready||!env||env.v!==1||env.roomId!==q||env.from!==rec.id||!onlinePeer(rec.id))return;
    const seq=Number(env.seq);
    if(!Number.isInteger(seq)||seq<0||typeof env.iv!=="string"||typeof env.ct!=="string"||!/^[A-Za-z0-9+/]+={0,2}$/.test(env.iv)||!/^[A-Za-z0-9+/]+={0,2}$/.test(env.ct))return;
    try{
      const iv=b64Dec(env.iv),ct=b64Dec(env.ct);
      if(iv.length!==12||ct.length<17)return;
      const plainBuf=await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:e2eeAad(q,rec.id,f,seq),tagLength:128},rec.e2ee.key,ct);
      if(links.get(rec.id)!==rec||!rec.e2ee||!rec.e2ee.ready)return;
      if(!checkReplaySeq(rec.e2ee,seq))return;
      rec.e2ee.decryptFails=0;
      const inner=JSON.parse(tdDec.decode(plainBuf));
      receive(rec.id,inner,!0);
    }catch{
      if(rec.e2ee){rec.e2ee.decryptFails=(rec.e2ee.decryptFails||0)+1;if(rec.e2ee.decryptFails>=10){cooldowns.set(rec.id,Date.now()+30000);drop(rec.id)}}
    }
  }
  function drop(id){const rec=links.get(id);const retry=retryTimers.get(id);if(retry)clearTimeout(retry);retryTimers.delete(id);if(!rec)return;links.delete(id);rec.e2ee=null;rec.kxPair=null;rec.kxPubB64="";rec.txChain=null;if(rec.connectTimer)clearTimeout(rec.connectTimer);if(rec.gatherTimer)clearTimeout(rec.gatherTimer);try{rec.pc.onicecandidate=null;rec.pc.ondatachannel=null;rec.pc.onconnectionstatechange=null;rec.pc.close()}catch{}}
  function rememberTextId(id){p2pMessageIds.add(id);while(p2pMessageIds.size>500)p2pMessageIds.delete(p2pMessageIds.values().next().value)}
  function sendSignal(id,type,pc,rec,attempt=0,nonce="",replyTo=""){
    if(!pc.localDescription||!pc.localDescription.sdp||!onlinePeer(id)||links.get(id)!==rec||pc.connectionState==="connected")return;
    nonce=nonce||randomId();rec.sentNonce=nonce;
    const safeSdp=fmP2pIpProtect()?fmStripDirectIce(pc.localDescription.sdp):pc.localDescription.sdp;
    const sigPayload={type,sdp:safeSdp,nonce,replyTo,mediaOnly:!!rec.mediaOnly};
    const retry=()=>{
      if(attempt>=3){
        fmChat.queueSignal({roomId:q,toAuthorId:id,sigPayload,createdAt:Date.now()});
        return;
      }
      setTimeout(()=>{if(links.get(id)===rec&&pc.connectionState!=="connected")sendSignal(id,type,pc,rec,attempt+1,nonce,replyTo)},700*(attempt+1));
    };
    fmChat.rpc("signal",{roomId:q,toAuthorId:id,clientToken:u,sigPayload},()=>lt("sendSignal",q,id,u,sigPayload)).then(r=>{if(!r||!r.ok)retry()}).catch(retry);
  }
  function finishLocalSignal(id,rec,type,replyTo=""){
    const pc=rec.pc;let sent=false;const emit=()=>{if(sent||!pc.localDescription)return;sent=true;if(rec.gatherTimer)clearTimeout(rec.gatherTimer);sendSignal(id,type,pc,rec,0,"",replyTo)};
    if(pc.iceGatheringState==="complete"){emit();return}
    const old=pc.onicegatheringstatechange;pc.onicegatheringstatechange=ev=>{try{old&&old.call(pc,ev)}catch{};if(pc.iceGatheringState==="complete")emit()};
    rec.gatherTimer=setTimeout(emit,3500);
  }
  function attachState(rec){
    rec.pc.onconnectionstatechange=()=>{
      if(links.get(rec.id)!==rec)return;const state=rec.pc.connectionState;
      if(state==="connected"){if(rec.connectTimer)clearTimeout(rec.connectTimer);rec.connectTimer=0;cooldowns.delete(rec.id);const t=retryTimers.get(rec.id);if(t)clearTimeout(t);retryTimers.delete(rec.id);return}
      if(state==="failed"||state==="closed"){
        if(retryTimers.has(rec.id))return;
        const tries=Number(rec.reconnectTries||0);
        if(tries<2&&state==="failed"&&rec.initiator&&onlinePeer(rec.id)){
          rec.reconnectTries=tries+1;
          const wait=3000*(tries+1);
          const t=setTimeout(()=>{
            if(links.get(rec.id)!==rec)return;
            retryTimers.delete(rec.id);
            drop(rec.id);
            makePeer(rec.id,true,rec.reconnectTries);
          },wait);
          retryTimers.set(rec.id,t);
          return;
        }
        cooldowns.set(rec.id,Date.now()+30000);
        const t=setTimeout(()=>{if(links.get(rec.id)!==rec)return;retryTimers.delete(rec.id);drop(rec.id)},2500);retryTimers.set(rec.id,t);
      }else if(state==="disconnected"){
        if(!retryTimers.has(rec.id)){const t=setTimeout(()=>{if(links.get(rec.id)!==rec)return;retryTimers.delete(rec.id);if(rec.pc.connectionState==="disconnected"){const tries=Number(rec.reconnectTries||0);if(tries<2&&rec.initiator&&onlinePeer(rec.id)){drop(rec.id);makePeer(rec.id,true,tries+1)}else{cooldowns.set(rec.id,Date.now()+30000);drop(rec.id)}}},7000);retryTimers.set(rec.id,t)}
      }
    };
  }
  function makePeer(id,initiator,reconnectTries=0){
    if(!window.RTCPeerConnection||!id||window.__fmIsMine(id))return null;
    const existing=links.get(id);if(existing)return existing;
    const until=cooldowns.get(id)||0;if(Date.now()<until)return null;if(until)cooldowns.delete(id);
    if(fmP2pIpProtect()&&!fmHasTurnRelay()){return null}
    const rtcCfg={iceServers:ICE,bundlePolicy:"max-bundle",rtcpMuxPolicy:"require"};
    if(fmP2pIpProtect())rtcCfg.iceTransportPolicy="relay";
    let pc;try{pc=new RTCPeerConnection(rtcCfg)}catch{cooldowns.set(id,Date.now()+60000);return null}
    const rec={id,roomId:q,pc,dc:null,initiator:!!initiator,reconnectTries:Number(reconnectTries)||0,remoteNonce:"",sentNonce:"",gatherTimer:0,connectTimer:0};links.set(id,rec);
    rec.connectTimer=setTimeout(()=>{if(links.get(id)===rec&&rec.pc.connectionState!=="connected"){cooldowns.set(id,Date.now()+60000);drop(id)}},15000);
    pc.ondatachannel=e=>attachChannel(rec,e.channel);attachState(rec);
    if(initiator){try{attachChannel(rec,pc.createDataChannel(CHANNEL,{ordered:true}))}catch{drop(id);return null}
      (async()=>{try{const offer=await pc.createOffer();if(q!==rec.roomId||links.get(id)!==rec)return;await pc.setLocalDescription(offer);if(q!==rec.roomId||links.get(id)!==rec)return;finishLocalSignal(id,rec,"offer")}catch{if(q===rec.roomId&&links.get(id)===rec)drop(id)}})();
    }
    return rec;
  }
  async function handleSignal(sig){
    const activeRoom=q;
    if(!sig||sig.roomId!==activeRoom||sig.to!==f||!sig.from||window.__fmIsMine(sig.from)||!onlinePeer(sig.from)||typeof sig.sdp!=="string"||sig.sdp.length>14000||!/^v=0[\r\n]/.test(sig.sdp)||!/\nm=/.test(sig.sdp)||!/^[a-zA-Z0-9_-]{8,64}$/.test(String(sig.nonce||"")))return;
    const sigSeenKey=String(sig.from)+"|"+String(sig.type)+"|"+String(sig.nonce);if(seenSignalNonces.has(sigSeenKey))return;seenSignalNonces.set(sigSeenKey,Date.now());while(seenSignalNonces.size>300)seenSignalNonces.delete(seenSignalNonces.keys().next().value);
    let rec=links.get(sig.from);
    if(sig.type==="offer"){
      // Normally the smaller ID offers first. A one-off P2P media offer may arrive from either side.
      if(rec&&rec.remoteNonce===sig.nonce||rec&&rec.applyingNonce===sig.nonce)return;
      if(rec&&rec.initiator&&String(f)<String(sig.from))return;
      if(rec&&rec.initiator){drop(sig.from);rec=null}
      if(!rec)rec=makePeer(sig.from,false);if(!rec||rec.roomId!==activeRoom)return;
      if(sig.mediaOnly===true){rec.mediaOnly=true;rec.mediaOnlyUntil=Date.now()+180000;}
      rec.applyingNonce=sig.nonce;
      try{
        await rec.pc.setRemoteDescription({type:"offer",sdp:sig.sdp});
        if(q!==activeRoom||links.get(sig.from)!==rec)return;
        rec.remoteNonce=sig.nonce;
        const answer=await rec.pc.createAnswer();
        if(q!==activeRoom||links.get(sig.from)!==rec)return;
        await rec.pc.setLocalDescription(answer);
        if(q!==activeRoom||links.get(sig.from)!==rec)return;
        finishLocalSignal(sig.from,rec,"answer",sig.nonce);
      }catch{if(q===activeRoom&&links.get(sig.from)===rec)drop(sig.from)}
      finally{if(links.get(sig.from)===rec&&rec.applyingNonce===sig.nonce)rec.applyingNonce=""}
    }else if(sig.type==="answer"){
      if(!rec||rec.roomId!==activeRoom||!rec.initiator||!sig.replyTo||sig.replyTo!==rec.sentNonce||rec.pc.signalingState!=="have-local-offer"||rec.answerApplying)return;
      rec.answerApplying=true;
      try{await rec.pc.setRemoteDescription({type:"answer",sdp:sig.sdp});if(q===activeRoom&&links.get(sig.from)===rec)rec.remoteNonce=sig.nonce}
      catch{if(q===activeRoom&&links.get(sig.from)===rec)drop(sig.from)}
      finally{if(links.get(sig.from)===rec)rec.answerApplying=false}
    }
  }
  function updateUsers(users){
    room=q;
    if(!window.RTCPeerConnection||!f||!u){currentMode="sheets";roomUserCount=0;ringTopology=false;modeRoom="";return}
    const all=(Array.isArray(users)?users:[]).filter(x=>x&&x.id&&x.roomId===q&&!window.__fmIsMine(String(x.id))).map(x=>String(x.id)).filter((x,i,a)=>a.indexOf(x)===i);
    if(!all.includes(String(f)))all.push(String(f));
    all.sort();roomUserCount=all.length;
    // 人数が境界(1/2、10/11、30/31)付近で増減しても通信方式が揺れないよう、上位へは5秒・下位へは20秒継続してから切り替える。
    // v7.12.0: 2人以上でP2Pを活用（従来は6人未満はサーバーのみ）。31人以上は新規P2Pを張らずサーバー系3経路のみで配信する。
    // localStorage f-p2p-enabled=0 でP2Pを無効化（サーバー経路のみ）。
    if(c("f-p2p-enabled","1")==="0"){currentMode="sheets";ringTopology=false;modeRoom=q;for(const [id,rec] of Array.from(links.entries())){if(!(rec.mediaOnly&&Number(rec.mediaOnlyUntil)>Date.now()))drop(id)}return}
    for(const id of Array.from(legacyUntil.keys()))if(Number(legacyUntil.get(id))<=Date.now())legacyUntil.delete(id);
    const targetMode=roomUserCount<=1?"sheets":roomUserCount<=10?"hybrid":roomUserCount<=30?"distributed":"server-only", modeRank={sheets:0,hybrid:1,distributed:2,"server-only":3}, nowT=Date.now();
    if(modeRoom!==q){modeRoom=q;currentMode=targetMode;pendingMode=targetMode;pendingSince=nowT}
    else if(targetMode===currentMode){pendingMode=targetMode;pendingSince=nowT}
    else{if(pendingMode!==targetMode){pendingMode=targetMode;pendingSince=nowT}if(nowT-pendingSince>=(modeRank[targetMode]>modeRank[currentMode]?5000:20000)){currentMode=targetMode;pendingSince=nowT}}
    // 切替待ち中に接続先が上限を超える場合(例:hybridのまま11人)は、リング接続で接続数を抑える。
    ringTopology=currentMode==="distributed"||(currentMode==="hybrid"&&all.length-1>MAX_PEERS);
    let peers=[];
    if(currentMode==="hybrid"&&!ringTopology){
      // 6〜10人は小規模メッシュ（MAX_PEERS=8上限）。
      peers=all.filter(id=>id!==String(f)).slice(0,MAX_PEERS);
    }else if(currentMode==="distributed"||(currentMode==="hybrid"&&ringTopology)){
      // 11〜30人はID順のリングで左右2台ずつ接続（最大4接続）。
      const selfIndex=all.indexOf(String(f)), selected=new Set();
      [1,-1,2,-2].forEach(delta=>{const idx=(selfIndex+delta+all.length)%all.length;const id=all[idx];if(id&&id!==String(f))selected.add(id)});
      peers=Array.from(selected).slice(0,MAX_PEERS);
    }
    const wanted=new Set(peers);
    for(const [id,rec] of Array.from(links.entries())) {
      if(!wanted.has(id) && !(rec.mediaOnly && Number(rec.mediaOnlyUntil)>Date.now())) drop(id);
    }
    for(const id of Array.from(cooldowns.keys()))if(!wanted.has(id))cooldowns.delete(id);
    // 小人数モード(従来sheetsだった2〜5人)では、旧バージョン相手の接続が相手側のupdateUsersで即切断されるため、判明済みの旧版には5分間接続しない。
    const legacyGate=roomUserCount<=5;
    peers.forEach(id=>{if(!links.has(id)&&!(legacyGate&&Number(legacyUntil.get(id))>Date.now()))makePeer(id,String(f)<String(id))});
  }
  function confirmPendingDisplay(id){const el=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(el){el.classList.add("p2p-pending");const foot=el.querySelector(".msg-footer");if(foot)foot.textContent=T_("p2pReceiving")}}
  function clearPending(id){const timer=pendingTimers.get(id);if(timer)clearTimeout(timer);pendingTimers.delete(id)}
  function confirm(id){clearPending(id);const el=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(el){el.classList.remove("p2p-pending");const foot=el.querySelector(".msg-footer");if(foot&&foot.textContent==="P2P受信・保存確認中")foot.textContent=""}}
  function eventKey(p){const m=p&&p.message||{};return [String(p&&p.type||""),String(p&&p.authorId||""),String(m.id||p&&p.transferId||p&&p.id||""),String(p&&p.index!=null?p.index:Number(m.updatedAt)||0)].join("|")}
  function markForwarded(key){forwarded.set(key,Date.now());while(forwarded.size>4000)forwarded.delete(forwarded.keys().next().value)}
  function forwardPacket(peerId,p){
    // 6〜10人は全員が直接接続するため中継不要。11人以上だけリング中継を行う。
    if(!ringTopology)return;
    const hops=Math.max(0,Number(p.hop)||0),maxHops=Math.min(256,Math.max(4,roomUserCount));
    if(hops>=maxHops)return;
    const key=eventKey(p);if(forwarded.has(key))return;markForwarded(key);
    const relay=Object.assign({},p,{from:String(f),hop:hops+1});
    for(const rec of links.values())if(rec.id!==peerId)sendTo(rec,relay);
  }
  function receive(peerId,p,fromE2ee=!1){
    if(!p||p.v!==1||p.roomId!==q||p.from!==peerId||!onlinePeer(peerId))return;
    const rec0=links.get(peerId);
    if(p.type==="hello"){
      if(rec0){
        rec0.peerVer=String(p.ver||"");
        if(p.enc===E2EE_SUITE&&p.pub&&p.kxNonce&&(!rec0.e2ee||rec0.e2ee.peerNonce!==String(p.kxNonce))){
          deriveP2pKey(rec0,String(p.pub),String(p.kxNonce)).catch(()=>{});
        }
        if(!fmP2pVerAtLeast(rec0.peerVer,"7.12")){
          rec0.peerLegacy=!0;
          // 旧クライアントは2〜5人時に不要リンクを自分側で切断するため、小人数モードでは5分間再接続しない。
          if(roomUserCount<=5){legacyUntil.set(peerId,Date.now()+300000);drop(peerId)}
        }
      }
      return;
    }
    // E2EE確立済みのリンクでは平文パケット（ダウングレード攻撃）を拒否する。
    if(((rec0&&rec0.e2ee&&rec0.e2ee.required)||fmIsLockdown())&&!fromE2ee)return;
    const now=Date.now(),isMedia=String(p.type||"").startsWith("media-"),win=rxWindows.get(peerId);
    if(rxWindows.size>64){for(const [k,v] of Array.from(rxWindows.entries()))if(now-v.start>60000)rxWindows.delete(k)}
    if(!win||now-win.start>=10000)rxWindows.set(peerId,{start:now,count:1});else{if(win.count>=(isMedia?350:60))return;win.count++}
    if(isMedia){receiveMediaPacket(peerId,p);return}
    // v7.12.0: RTT計測・入力中ヒント・リアクションヒント (いずれも暫定表示でサーバー同期が正と優先される)
    if(p.type==="rtt-ping"){const rec=links.get(peerId);if(rec)sendTo(rec,{v:1,type:"rtt-pong",roomId:q,authorId:f,from:String(f),hop:0,t:Number(p.t)||Date.now()});return}
    if(p.type==="rtt-pong"){const ms=Date.now()-Number(p.t||0),rec=links.get(peerId);if(rec&&ms>=0&&ms<60000){rec.rtt=ms;rec.rttAt=Date.now()}return}
    if(p.type==="event-typing"){
      // v7.12.2: 入力中ヒントは常に発信元直送 (hopなし) のため、authorIdを接続相手本人に束縛して他人名義の偽装を防ぐ
      const tid=String(p.authorId||"");
      if(!/^u_[a-f0-9]{20}$/.test(tid)||tid!==peerId||window.__fmIsMine(tid))return;
      const tu=O.find(x=>x&&x.id===tid);
      if(p.typing)p2pTyping.set(tid,{name:String(tu&&tu.name||p.name||"ゲスト").replace(/[\x00-\x1f\x7f]/g,"").slice(0,20),at:Date.now()});else p2pTyping.delete(tid);
      try{if(typeof fmRenderTypingUsers==="function")fmRenderTypingUsers()}catch{}
      return;
    }
    if(p.type==="event-reaction"){
      // v7.12.2: リアクションヒントも発信元本人に束縛 (他人名義のリアクション付与を防ぐ)
      const rid=String(p.messageId||""),emoji=String(p.emoji||"").slice(0,32),aid=String(p.authorId||"");
      if(!/^[-a-zA-Z0-9_]{1,80}$/.test(rid)||!emoji||!/^u_[a-f0-9]{20}$/.test(aid)||aid!==peerId||window.__fmIsMine(aid))return;
      const msg=U.get(rid);if(!msg||msg.deleted||msg._optimistic||msg._p2pPending)return;
      msg.reactions=msg.reactions&&typeof msg.reactions==="object"&&!Array.isArray(msg.reactions)?msg.reactions:{};
      const list=Array.isArray(msg.reactions[emoji])?msg.reactions[emoji].slice():[];
      const idx=list.indexOf(aid);
      if(idx>=0){list.splice(idx,1);if(list.length)msg.reactions[emoji]=list;else delete msg.reactions[emoji]}
      else{list.push(aid);msg.reactions[emoji]=list}
      try{const el=document.querySelector(`.message[data-id="${CSS.escape(rid)}"]`);if(el)Yt(el,msg,!1)}catch{}
      return;
    }
    if(p.type==="reject"){
      const id=String(p.id||""),existing=U.get(id);if(!/^[-a-zA-Z0-9_]{1,80}$/.test(id)||!/^u_[a-f0-9]{20}$/.test(String(p.authorId||"")))return;
      if((Number(p.hop)||0)===0&&p.authorId!==peerId)return;
      if((Number(p.hop)||0)>0&&!onlinePeer(p.authorId))return;
      forwardPacket(peerId,p);if(!existing||existing.authorId!==p.authorId)return;
      clearPending(id);p2pMessageIds.delete(id);blockedIds.add(id);blockedIds.size>1000&&blockedIds.delete(blockedIds.values().next().value);U.delete(id);yn(id);return;
    }
    if(p.type!=="message"&&p.type!=="commit"&&p.type!=="update")return;
    const m=p.message;if(!m||m.roomId!==q||typeof m.id!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(m.id))return;
    if(typeof m.text!=="string"||m.text.length>2000)return;if(m.imageUrl&&(typeof m.imageUrl!=="string"||m.imageUrl.length>48500||!at(m.imageUrl)))return;
    // v7.12.0: 投票(小サイズのpoll meta)のみP2P先行表示を許可。確定はサーバー同期が正。
    if(m.meta){try{if(m.meta.type!=="poll"||JSON.stringify(m.meta).length>1500)return}catch{return}}
    if(!/^u_[a-f0-9]{20}$/.test(String(p.authorId||"")))return;
    const hops=Number(p.hop)||0;if(hops===0&&p.authorId!==peerId)return;if(hops>0&&!onlinePeer(p.authorId))return;
    const user=O.find(x=>x&&x.id===p.authorId),existing=U.get(m.id);
    if(p.type==="message"&&m.authorId!==p.authorId)return;
    forwardPacket(peerId,p);
    if((p.type==="commit"||p.type==="update")&&(!existing||existing.authorId!==p.authorId||m.authorId!==p.authorId))return;
    const msg=Object.assign({},existing||{},m,{authorId:p.authorId,senderName:String(user&&user.name||"ゲスト").slice(0,20),roomId:q});
    msg.senderAvatar="";msg._fromP2P=p.type==="message"||hops>0;msg.updatedAt=Number(m.updatedAt)||0;
    if(p.type==="message"){
      // 正式同期が先に到着している場合、遅延したP2P仮投稿で確定表示を上書きしない。
      if(existing&&!existing._optimistic&&!existing._fromP2P){rememberTextId(msg.id);return}
      if(existing&&existing._p2pPending)return;
      if(existing&&Number(existing.updatedAt)>0)return;
      rememberTextId(msg.id);msg._p2pPending=true;msg._p2pRelayed=hops>0;
      if(!an(msg,false,null,false,false)){confirm(msg.id);return}fmReorderMessages();
      confirmPendingDisplay(msg.id);clearPending(msg.id);pendingTimers.set(msg.id,setTimeout(()=>{pendingTimers.delete(msg.id);const current=U.get(msg.id);if(current&&current._p2pPending){U.delete(msg.id);yn(msg.id);p2pMessageIds.delete(msg.id)}},20000))
    }else{
      if(!p2pMessageIds.has(msg.id))return;if(!m.imageUrl&&existing&&existing.imageUrl)msg.imageUrl=existing.imageUrl;
      if(!m.meta&&existing&&existing.meta)msg.meta=existing.meta;
      if(hops>0){msg._fromP2P=true;msg._p2pPending=true;msg._p2pRelayed=true;an(msg,false,null,false,false);fmReorderMessages();return}
      clearPending(msg.id);delete msg._fromP2P;delete msg._p2pPending;delete msg._p2pRelayed;an(msg,false,null,false,false);fmReorderMessages();confirm(msg.id);if(msg.deleted)p2pMessageIds.delete(msg.id)
    }
  }
  function sendTo(rec,p){
    if(!rec||!rec.dc||rec.dc.readyState!=="open")return false;
    if(rec.e2ee&&rec.e2ee.ready&&hasE2ee()){
      const limit=Number(rec.pc&&rec.pc.sctp&&rec.pc.sctp.maxMessageSize)||0;
      const roomSnap=q,fromSnap=String(f),toSnap=String(rec.id),seq=rec.e2ee.txSeq++;
      const plainStr=JSON.stringify(p);
      if(teEnc.encode(plainStr).byteLength>MAX_PACKET-1024||rec.dc.bufferedAmount>512000)return false;
      const job=async()=>{
        if(links.get(rec.id)!==rec||!rec.dc||rec.dc.readyState!=="open"||!rec.e2ee||!rec.e2ee.ready)return;
        const iv=crypto.getRandomValues(new Uint8Array(12));
        const ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:e2eeAad(roomSnap,fromSnap,toSnap,seq),tagLength:128},rec.e2ee.key,teEnc.encode(plainStr)));
        const raw=JSON.stringify({v:1,type:"enc",roomId:roomSnap,from:fromSnap,seq,iv:b64Enc(iv),ct:b64Enc(ct)});
        const bytes=teEnc.encode(raw).byteLength;
        if(bytes>MAX_PACKET||(limit>0&&bytes>limit)||rec.dc.bufferedAmount>512000)return;
        rec.dc.send(raw);
      };
      rec.txChain=(rec.txChain||Promise.resolve()).then(job).catch(()=>{});
      return true;
    }
    try{const raw=JSON.stringify(p),bytes=teEnc.encode(raw).byteLength,limit=Number(rec.pc.sctp&&rec.pc.sctp.maxMessageSize)||0;if(bytes>MAX_PACKET||(limit>0&&bytes>limit)||rec.dc.bufferedAmount>512000)return false;rec.dc.send(raw);return true}catch{return false}
  }
  function broadcast(p){const packet=Object.assign({},p,{from:String(f),hop:0});markForwarded(eventKey(packet));let n=0;for(const rec of links.values())if(sendTo(rec,packet))n++;return n}
  function revokeMediaUrl(id){const item=mediaUrls.get(id);if(item){if(item.timer)clearTimeout(item.timer);try{URL.revokeObjectURL(item.url)}catch{}mediaUrls.delete(id)}}
  function getMediaUrl(id){const item=mediaUrls.get(String(id||''));if(!item)return '';if(item.expiresAt<Date.now()){revokeMediaUrl(String(id));return ''}return item.url}
  function saveMediaUrl(id,blob){revokeMediaUrl(id);const url=URL.createObjectURL(blob);const timer=setTimeout(()=>revokeMediaUrl(id),30*60*1000);mediaUrls.set(id,{url,expiresAt:Date.now()+30*60*1000,timer});try{window.dispatchEvent(new CustomEvent('foamia:media-ready',{detail:{id}}))}catch{}return url}
  function receiveMediaPacket(peerId,p){
    if(!/^u_[a-f0-9]{20}$/.test(String(p.authorId||'')))return;
    const hops=Number(p.hop)||0;if(hops===0&&p.authorId!==peerId)return;if(hops>0&&!onlinePeer(p.authorId))return;
    const tid=String(p.transferId||'');if(!/^[a-zA-Z0-9_-]{8,48}$/.test(tid))return;
    // v7.12.2: メディア転送も発信元本人に束縛 (hop0は接続相手本人・hop1以上はプレゼンス上の同一ユーザーのみ許可)。
    // 未束縛だと他人名義の動画を届けられ、受信側の表示が偽装される。
    const mAuthor=String(p.authorId||'');
    if(p.type==='media-start'){
      const kind=p.kind==='video'?'video':'';
      const size=Number(p.sizeBytes)||0,chunks=Number(p.totalChunks)||0,duration=Number(p.duration)||0,mime=String(p.mime||'');
      if(!kind||size<1||size>4*1024*1024||chunks<1||chunks>180||duration<0||duration>31||!/^video\/[\w.+-]+$/i.test(mime))return;
      if(!mediaReceive.has(tid)){const transfer={authorId:mAuthor,kind,mime,sizeBytes:size,totalChunks:chunks,duration,chunks:new Array(chunks),received:0,receivedBytes:0,expiresAt:Date.now()+120000};mediaReceive.set(tid,transfer);setTimeout(()=>{if(mediaReceive.get(tid)===transfer&&transfer.expiresAt<=Date.now())mediaReceive.delete(tid)},121000)}
      forwardPacket(peerId,p);return;
    }
    if(p.type==='media-chunk'){
      const transfer=mediaReceive.get(tid),idx=Number(p.index),data=String(p.data||'');
      if(!transfer||transfer.authorId!==p.authorId||transfer.expiresAt<Date.now()||!Number.isInteger(idx)||idx<0||idx>=transfer.totalChunks||data.length>36000||!/^[A-Za-z0-9+/]*={0,2}$/.test(data))return;
      if(!transfer.chunks[idx]){transfer.chunks[idx]=data;transfer.received++;transfer.receivedBytes+=data.length*0.75;if(transfer.receivedBytes>transfer.sizeBytes*1.1){mediaReceive.delete(tid);return}}
      forwardPacket(peerId,p);return;
    }
    if(p.type==='media-end'){
      const transfer=mediaReceive.get(tid);if(!transfer||transfer.authorId!==p.authorId)return;
      forwardPacket(peerId,p);mediaReceive.delete(tid);
      if(transfer.received!==transfer.totalChunks||transfer.chunks.some(x=>!x))return;
      try{
        const bin=atob(transfer.chunks.join('')),bytes=new Uint8Array(bin.length);
        for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
        if(Math.abs(bytes.length-transfer.sizeBytes)>2048)return;
        const blob=new Blob([bytes],{type:transfer.mime});saveMediaUrl(tid,blob);
        const ack={v:1,type:'media-ack',roomId:q,authorId:f,transferId:tid,ackFrom:String(f),from:String(f),hop:0};
        broadcast(ack);
      }catch(e){mediaReceive.delete(tid)}
      return;
    }
    if(p.type==='media-ack'){
      if(p.authorId!==p.ackFrom||!/^u_[a-f0-9]{20}$/.test(String(p.ackFrom||'')))return;
      const state=mediaAcks.get(tid);if(state)state.acks.add(p.ackFrom);
      forwardPacket(peerId,p);
    }
  }
  async function sendMedia(opts){
    const o=opts||{},kind='video',file=o.file,tid=String(o.transferId||'');
    const max=4*1024*1024;
    if(o.kind&&o.kind!=='video')throw new Error('動画以外のP2Pメディアは対応していません。');
    if(!file||typeof file.arrayBuffer!=='function'||file.size<1||file.size>max||!/^[a-zA-Z0-9_-]{8,48}$/.test(tid))throw new Error('メディアサイズまたはIDが正しくありません。');
    if(!f||!q)throw new Error('P2P接続が準備できていません。');
    const targets=Array.from(new Set((Array.isArray(O)?O:[]).filter(x=>x&&x.roomId===q&&!window.__fmIsMine(String(x.id))).map(x=>String(x.id))));
    if(!targets.length)throw new Error('同じルームに送信先がいません。');
    if(currentMode==='sheets')targets.forEach(id=>{let rec=links.get(id);if(!rec)rec=makePeer(id,true);if(rec){rec.mediaOnly=true;rec.mediaOnlyUntil=Date.now()+180000}});
    else for(const rec of links.values()){rec.mediaOnly=true;rec.mediaOnlyUntil=Date.now()+180000}
    const deadline=Date.now()+18000,needsDirectAll=!ringTopology;
    let ready=[];
    while(Date.now()<deadline){
      ready=Array.from(links.values()).filter(r=>r.dc&&r.dc.readyState==='open'&&(ringTopology||targets.includes(r.id)));
      if(needsDirectAll?ready.length>=targets.length:ready.length>0)break;
      await new Promise(r=>setTimeout(r,150));
    }
    if(!ready.length)throw new Error('P2P接続を確立できませんでした。相手が同じルームを開いているか確認してください。');
    if(needsDirectAll&&ready.length<targets.length)throw new Error(`P2P接続が一部未完了です（${ready.length}/${targets.length}人）。全員が同じルームを開いてから再送してください。`);
    const bytes=new Uint8Array(await file.arrayBuffer()),chunkBytes=24000,total=Math.ceil(bytes.length/chunkBytes),mime=String(o.mime||file.type||'video/mp4').split(';')[0];
    if(!/^video\/[\w.+-]+$/i.test(mime))throw new Error('動画形式が正しくありません。');
    if(total>180)throw new Error('チャンク数が上限を超えています。');
    const state={acks:new Set(),targets:new Set(targets)};mediaAcks.set(tid,state);
    const sendPacket=async packet=>{
      const end=Date.now()+10000;let sent=0;
      while(Date.now()<end){for(const r of ready)if(r.dc&&r.dc.readyState==='open'&&r.dc.bufferedAmount>240000){};
        if(ready.some(r=>r.dc&&r.dc.readyState==='open'&&r.dc.bufferedAmount>240000)){await new Promise(r=>setTimeout(r,25));continue}
        sent=broadcast(Object.assign({v:1,roomId:q,authorId:f,from:String(f),hop:0},packet));
        if(sent>0)return;await new Promise(r=>setTimeout(r,80));
      }
      throw new Error('P2P送信が停止しました。通信状態を確認してください。');
    };
    await sendPacket({type:'media-start',transferId:tid,kind,mime,totalChunks:total,sizeBytes:bytes.length,duration:Math.max(0,Math.min(30,Number(o.duration)||0))});
    for(let i=0;i<total;i++){
      const slice=bytes.subarray(i*chunkBytes,Math.min(bytes.length,(i+1)*chunkBytes));let binary='';
      for(let j=0;j<slice.length;j+=0x8000)binary+=String.fromCharCode.apply(null,slice.subarray(j,Math.min(slice.length,j+0x8000)));
      await sendPacket({type:'media-chunk',transferId:tid,index:i,data:btoa(binary)});
      if(i%4===0||i===total-1)try{window.dispatchEvent(new CustomEvent('foamia:media-progress',{detail:{id:tid,index:i,total}}))}catch{}
    }
    await sendPacket({type:'media-end',transferId:tid});
    try{window.dispatchEvent(new CustomEvent('foamia:media-progress',{detail:{id:tid,index:total,total,done:true}}))}catch{}
    saveMediaUrl(tid,new Blob([bytes],{type:mime}));
    await new Promise(r=>setTimeout(r,1800));const delivered=state.acks.size;mediaAcks.delete(tid);
    return {ok:true,delivered:delivered,targets:state.targets.size,chunks:total,sizeBytes:bytes.length};
  }

  function provisional(e){
    // v7.12.0: 投票(poll)のみ小サイズmetaのP2P先行表示を許可。確定はサーバー同期が正。
    if(currentMode==="sheets"||currentMode==="server-only"||!e||(!e.text&&!e.imageUrl)||(e.meta&&e.meta.type!=="poll")||e.roomId!==q||!f)return 0;
    if(e.imageUrl&&(typeof e.imageUrl!=="string"||e.imageUrl.length>48500||!at(e.imageUrl)))return 0;
    let pollMeta=null;try{if(e.meta&&e.meta.type==="poll"){pollMeta={type:"poll",question:String(e.meta.question||"").slice(0,120),options:(Array.isArray(e.meta.options)?e.meta.options:[]).slice(0,16).map(o=>({text:String((o&&typeof o==="object")?(o.text||""):(o||"")).slice(0,60),votes:[]})),multiSelect:e.meta.multiSelect===!0,hideResultsUntilEnd:e.meta.hideResultsUntilEnd===!0,anonymous:e.meta.anonymous!==!1,deadlineAt:Number(e.meta.deadlineAt)||0};if(!pollMeta.question||pollMeta.options.length<2||pollMeta.options.some(o=>!o.text)||JSON.stringify(pollMeta).length>1500)pollMeta=null}}catch{pollMeta=null}
    if(e.meta&&!pollMeta)return 0;
    const id=String(e.clientMsgId||"");if(!/^[-a-zA-Z0-9_]{1,80}$/.test(id))return 0;
    const msg={id,roomId:q,senderName:v,text:String(e.text||"").slice(0,2000),imageUrl:e.imageUrl||"",timestamp:Date.now(),authorId:f,senderAvatar:"",replyToId:e.replyTo&&e.replyTo.id||"",replySender:e.replyTo&&e.replyTo.senderName||"",replyText:e.replyTo&&e.replyTo.text||"",reactions:{},editedAt:0,deleted:false,updatedAt:0,meta:pollMeta};
    const sent=broadcast({v:1,type:"message",roomId:q,authorId:f,message:msg});if(sent)rememberTextId(id);return sent;
  }
  function commit(msg){if(!msg||msg.roomId!==q||!window.__fmIsMine(msg.authorId)||!p2pMessageIds.has(msg.id))return 0;const current=msg.authorId===f?msg:Object.assign({},msg,{authorId:f});return broadcast({v:1,type:"commit",roomId:q,authorId:f,message:current})}
  function update(msg){if(!msg||msg.roomId!==q||!window.__fmIsMine(msg.authorId)||!p2pMessageIds.has(msg.id))return 0;const current=msg.authorId===f?msg:Object.assign({},msg,{authorId:f});const sent=broadcast({v:1,type:"update",roomId:q,authorId:f,message:current});if(msg.deleted)p2pMessageIds.delete(msg.id);return sent}
  // v7.12.0: リアクション・入力中のP2P先行配信 (サーバー同期が正。暫定表示の加速のみに使用)
  function broadcastReaction(messageId,emoji){
    if(currentMode==="sheets"||currentMode==="server-only")return 0;
    const id=String(messageId||"");if(!/^[-a-zA-Z0-9_]{1,80}$/.test(id)||!String(emoji||"").slice(0,32))return 0;
    return broadcast({v:1,type:"event-reaction",roomId:q,authorId:f,messageId:id,emoji:String(emoji).slice(0,32)});
  }
  let p2pLastTypingSent=0,p2pLastTypingState=!1;
  function broadcastTyping(isTyping){
    if(currentMode==="sheets"||currentMode==="server-only"||(isTyping&&"stealth"===b))return;
    const now=Date.now();
    if(isTyping&&now-p2pLastTypingSent<2000)return;
    if(!isTyping&&p2pLastTypingState===!1)return;
    p2pLastTypingSent=now;p2pLastTypingState=!!isTyping;
    broadcast({v:1,type:"event-typing",roomId:q,authorId:f,name:String(v||"").slice(0,20),typing:!!isTyping});
  }
  function typingNames(){
    const now=Date.now(),out=[];
    for(const [tid,info] of Array.from(p2pTyping.entries())){
      if(now-Number(info.at||0)>7000){p2pTyping.delete(tid);continue}
      if(info.name)out.push(info.name);
    }
    return out;
  }
  function reject(id,roomId){if(roomId!==q)return 0;id=String(id||"");clearPending(id);if(!p2pMessageIds.has(id))return 0;p2pMessageIds.delete(id);return broadcast({v:1,type:"reject",roomId:q,authorId:f,id:id})}
  function handleSignals(signals){
    if(!Array.isArray(signals)||!signals.length)return;
    const activeRoom=q,batch=signals.slice(0,20);
    Promise.all(batch.map(async s=>{
      try{await handleSignal(s)}catch{}
      return s&&{from:String(s.from||""),nonce:String(s.nonce||"")};
    })).then(acks=>{
      if(q!==activeRoom)return;
      const valid=acks.filter(x=>x&&/^u_[a-f0-9]{20}$/.test(x.from)&&/^[a-zA-Z0-9_-]{8,64}$/.test(x.nonce));
      if(valid.length)fmChat.rpc("signal-ack",{roomId:activeRoom,clientToken:u,acknowledgements:valid},()=>lt("ackRoomSignals",activeRoom,u,valid)).catch(()=>{});
    }).catch(()=>{});
  }
  function reset(){for(const t of retryTimers.values())clearTimeout(t);retryTimers.clear();for(const t of pendingTimers.values())clearTimeout(t);pendingTimers.clear();for(const id of Array.from(links.keys()))drop(id);cooldowns.clear();legacyUntil.clear();p2pTyping.clear();p2pMessageIds.clear();rxWindows.clear();seenSignalNonces.clear();forwarded.clear();mediaReceive.clear();mediaAcks.clear();for(const id of Array.from(mediaUrls.keys()))revokeMediaUrl(id);modeRoom="";ringTopology=false;room=q;}
  // v7.12.0: 30秒ごとに各リンクへRTT計測pingを送り、平均応答時間を「このルームの状況」に表示する。
  setInterval(()=>{try{if(currentMode==="sheets"||currentMode==="server-only")return;const t=Date.now();for(const rec of links.values())if(rec.dc&&rec.dc.readyState==="open")sendTo(rec,{v:1,type:"rtt-ping",roomId:q,authorId:f,from:String(f),hop:0,t})}catch{}},30000);
  return {updateUsers,handleSignals,provisional,commit,update,reject,confirm,reset,sendMedia,broadcastReaction,broadcastTyping,typingNames,getMediaUrl,getMediaStatus:id=>mediaUrls.has(String(id||''))&&mediaUrls.get(String(id||'')).expiresAt>Date.now(),get mode(){return currentMode},get roomUserCount(){return roomUserCount},get connectedCount(){return connected()},get peerCount(){return links.size},get encryptedCount(){return Array.from(links.values()).filter(x=>x.e2ee&&x.e2ee.ready).length},get e2eeSuite(){return E2EE_SUITE},getSafetyNumbers(){const out={};for(const [id,rec] of links.entries())if(rec.e2ee&&rec.e2ee.safetyNumber)out[id]=rec.e2ee.safetyNumber;return out},getSecurityReport(){return{suite:E2EE_SUITE,lockdown:fmIsLockdown(),ipProtected:fmP2pIpProtect(),hasTurnRelay:fmHasTurnRelay(),peers:links.size,encrypted:Array.from(links.values()).filter(x=>x.e2ee&&x.e2ee.ready).length,safetyNumbers:this.getSafetyNumbers()}},get avgRtt(){const arr=[];for(const rec of links.values())if(rec.rtt!=null&&Date.now()-(rec.rttAt||0)<120000)arr.push(rec.rtt);return arr.length?Math.round(arr.reduce((a,b)=>a+b,0)/arr.length):-1}};
})();function ht(e){try{const t=new URL(e,location.href)
;return"script.google.com"!==t.hostname?"":(t.search="",t.hash="",t.pathname=t.pathname.replace(/\/u\/\d+(?=\/macros\/s\/)/,"").replace(/\/a\/[^/]+(?=\/macros\/s\/)/,""),t.origin+t.pathname)}catch{
return""}}function ft(t,n,o,s,r,i){const d=!!t&&function(e,t){const n=String(e||"0").split(".").map((e=>parseInt(e,10)||0)),a=String(t||"0").split(".").map((e=>parseInt(e,10)||0))
;for(let e=0;e<Math.max(n.length,a.length);e++){if((n[e]||0)>(a[e]||0))return 1;if((n[e]||0)<(a[e]||0))return-1}return 0
}(t,e)>0,m=ht(n||""),u=ht(location.href)||ht(document.referrer||""),p=Number(c("f-release-url-updated-at","0"))||0,h=Number(o||0)>p,f=!(!m||!(u?m!==u:d&&h));if(se)return
;if(m&&u&&m===u&&Number(o||0)>p&&l("f-release-url-updated-at",String(Number(o)||Date.now())),!d&&!f)return;f&&o&&l("f-release-url-updated-at",String(Number(o)||Date.now()));const g=m
;re=g?`${g}?v=${encodeURIComponent(t||e)}&u=${encodeURIComponent(o||"")}`:"",a("updateBannerText").textContent=d?`新しいバージョン (v${t}) が公開されました${i?" — "+i:""}`:"新しい接続先URLが登録されました",
re?(a("updateBannerLink").href=re,a("updateNewTabLink").href=re,a("updateBannerLink").style.display="inline-block",
a("updateNewTabLink").style.display="inline-block"):(a("updateBannerLink").style.display="none",a("updateNewTabLink").style.display="none"),a("updateDismissBtn").style.display="",
a("updateBanner").classList.add("visible")}function gt(e){e&&(a("toast").textContent=e,a("toast").classList.add("show"),clearTimeout(je),je=setTimeout((()=>a("toast").classList.remove("show")),3200))}
function vt(e){const t=String(e).replace(/\s+/g,"");if(!t||t.length>100||!/^[0-9+\-*/().%^]+$/.test(t))throw new Error("数字と + - * / ( ) を使って100文字以内で入力してください");let n=0
;const a=()=>t[n],o=e=>t[n]===e&&(n++,!0);function s(){let e=r();for(;"+"===a()||"-"===a();)e="+"===t[n++]?e+r():e-r();return e}function r(){let e=i();for(;"*"===a()||"/"===a()||"%"===a();){
const a=t[n++],o=i();if(("/"===a||"%"===a)&&0===o)throw new Error("0で割ることはできません");e="*"===a?e*o:"/"===a?e/o:e%o}return e}function i(){let e=c();if(o("^")){const t=i()
;if(Math.abs(t)>100)throw new Error("指数が大きすぎます");e=Math.pow(e,t)}return e}function c(){if(o("+"))return c();if(o("-"))return-c();if(o("(")){const e=s();if(!o(")"))throw new Error("括弧が閉じていません")
;return e}const e=t.slice(n).match(/^\d+(?:\.\d+)?/);if(!e)throw new Error("計算式を確認してください");return n+=e[0].length,Number(e[0])}const l=s()
;if(n!==t.length||!Number.isFinite(l))throw new Error("計算できませんでした");return Math.round(1e9*l)/1e9}a("updateCopyUrlBtn").addEventListener("click",(()=>{
navigator.clipboard.writeText(re||location.href).then((()=>gt(T_("latestUrlCopied")))).catch((()=>gt(T_("copyFailed"))))})),a("updateDismissBtn").addEventListener("click",(()=>{se=!0,
a("updateBanner").classList.remove("visible")}));/* 8.3.96: 更新バーを /app/manifest.json 参照方式へ作り直し。従来はサーバー応答の appVersion と実行中の版を比較していたが、Firebase/GAS 配信ではサーバーが返すのが常に実行中と同じ版のため、新版を公開しても既に開いているタブにバーが出なかった。静的マニフェストの appVersion を実行中の版と比較し、新しければ表示する。10分ごととタブ復帰時に再確認する。*/function fmManifestNewer(n,o){const p=String(n||"0").split(".").map(v=>parseInt(v,10)||0),q=String(o||"0").split(".").map(v=>parseInt(v,10)||0);for(let i=0;i<Math.max(p.length,q.length);i++){if((p[i]||0)>(q[i]||0))return!0;if((p[i]||0)<(q[i]||0))return!1}return!1}let fmManifestChecking=!1;async function fmManifestUpdateCheck(){if(se||fmManifestChecking||document.hidden)return;fmManifestChecking=!0;try{const r=await fetch("/app/manifest.json",{cache:"no-cache",credentials:"omit"});if(!r||!r.ok)return;const m=await r.json();const v=String((m&&m.appVersion)||"");if(!v)return;const cur=String(window.__FOAMIA_APP_VERSION__||e||"");if(!fmManifestNewer(v,cur))return;const note=String((m&&m.releaseMessage)||"");const bn=a("updateBanner");if(!bn)return;a("updateBannerText").textContent=`新しいバージョン (v${v}) が公開されました${note?" — "+note:""}`;const here=location.pathname+location.search;const lk=a("updateBannerLink"),nt=a("updateNewTabLink");if(lk){lk.href=here;lk.style.display="inline-block"}if(nt){nt.href=here;nt.style.display="inline-block"}const db=a("updateDismissBtn");if(db)db.style.display="";bn.classList.add("visible");try{window.FoamiaGlass&&window.FoamiaGlass.notifyUpdate({version:v,note:note})}catch(_e){}}catch(_e){}finally{fmManifestChecking=!1}}fmManifestUpdateCheck();setInterval(()=>fmManifestUpdateCheck(),600000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)fmManifestUpdateCheck()});/* 8.3.96: モデルメニューの幅をAIパネルの実測幅へ追従させる。#aiModelMenu の上限は index/ai.html の foamia-fix-8396 が var(--ai-panel-w) 基準になっており、この監視が実測値を供給する（従来の min(320px,calc(100vw/var(--fm-zoom,1))-24px) 固定は、狭いAIパネルではみ出していた）。*//* 9.0.0.0: モデルメニューはトグルチップの wrap（position:relative）を基準に right:0 で開くため、チップがパネル右端に寄るとメニューの左端がパネルの外へはみ出し、パネルのクリップで先頭の文字が欠けていた。メニューが開くたび・パネル幅が変わるたびに、メニュー全体がパネル内に収まるよう位置を補正する（ベータのON/OFFにかかわらず）。*/function fmAiMenuClamp(){const p=document.getElementById("foamiaAiPanel"),m=document.getElementById("aiModelMenu");if(!p||!m)return;const wrap=m.parentElement;if(!wrap){return}if(m.hidden){m.style.left="";m.style.right="";return}const pr=p.getBoundingClientRect(),wr=wrap.getBoundingClientRect(),mr=m.getBoundingClientRect();const width=mr.width,lo=pr.left+8,hi=pr.right-8,defLeft=wr.right-width;if(defLeft>=lo&&defLeft<=hi){m.style.left="";m.style.right="";return}const leftAbs=Math.min(Math.max(defLeft,lo),hi-width);m.style.left=(leftAbs-wr.left)+"px";m.style.right="auto"}function fmAiMenuClampWatch(){const m=document.getElementById("aiModelMenu");if(!m||window.__fmMenuClampMO)return;const mo=new MutationObserver(()=>{requestAnimationFrame(fmAiMenuClamp)});mo.observe(m,{attributes:!0,attributeFilter:["hidden","style","class"]});window.__fmMenuClampMO=mo;window.addEventListener("resize",fmAiMenuClamp);fmAiMenuClamp()}function fmAiPanelWidthWatch(){const p=document.getElementById("foamiaAiPanel");if(!p||typeof ResizeObserver==="undefined")return;fmAiMenuClampWatch();const set=()=>{try{p.style.setProperty("--ai-panel-w",Math.round(p.getBoundingClientRect().width/(parseFloat(document.documentElement.getAttribute("data-a11y-zoom"))||1))+"px")}catch(_e){}try{fmAiMenuClamp()}catch(_e){}};set();if(window.__fmAiPanelRO&&window.__fmAiPanelRO.disconnect)window.__fmAiPanelRO.disconnect();const ro=new ResizeObserver(()=>set());ro.observe(p);window.__fmAiPanelRO=ro}fmAiPanelWidthWatch();let yt="syncing";function wt(e){yt=e,bt()}function bt(){const e=a("netStatusPill"),t=a("netStatusText")
;e.className="net-pill"+("error"===yt?" error":"syncing"===yt?" syncing":"");const n=O.filter((e=>e.roomId===q)).length,pend=R.filter((e=>!e._failed)).length
;t.textContent="error"===yt?navigator.onLine?`${n}${T_("onlineSuffix")}${T_("connErr")}`:T_("offline")+(pend?` (${pend})`:""):"syncing"===yt?`${n}${T_("syncingSuffix")}`:`${n}${T_("onlineSuffix")}`+(pend?`${T_("pendingSend")}${pend}`:"")}/* 8.3.96: 設定のオンオフ（fm-switch）へ状態を反映する共通ヘルパ。ボタンのテキスト（オン/オフ）は各言語のまま残し、スイッチとしての見た目とアクセシブルな状態は data-on / aria-checked で伝える。 */
function fmSw(id,v){const b=a(id);if(!b)return;b.setAttribute("data-on",v?"1":"0");b.setAttribute("aria-checked",v?"true":"false")}
/* 8.3.96: fm-switch に行見出しを aria-labelledby で結び付ける（名前の無いスイッチを防ぐ）。 */
function fmSwitchA11y(){document.querySelectorAll("button.fm-switch").forEach(b=>{if(b.getAttribute("aria-labelledby")||b.getAttribute("aria-label"))return;const row=b.closest(".settings-row");const st=row?row.querySelector("strong"):null;if(st){if(!st.id)st.id="fm-sw-lbl-"+b.id;b.setAttribute("aria-labelledby",st.id)}})}
/* 8.3.96: 新デザイン（リキッドグラス）。Liquid Glass ライブラリ（src/components/liquid-glass/、無改変）を
   liquid-glass.js / liquid-glass.css として読み込み、window.FoamiaGlass ブリッジ経由で
   設定モーダル・各種モーダル・AIパネル・モデルメニュー・スイッチ・入力欄ラッパー・更新バーに適用する。 */
function fmNewDesignApply(){const on=!!x.newDesign;document.documentElement.setAttribute("data-newdesign",on?"on":"off");if(on)fmNewDesignLoad();else fmNewDesignUnload()}
function fmNewDesignLoad(){if(window.__fmGlassReady)return;const v=String(window.__FOAMIA_APP_VERSION__||e||"9.1.2.0");
if(!document.getElementById("fm-liquid-glass-css")){const l=document.createElement("link");l.id="fm-liquid-glass-css";l.rel="stylesheet";
/* CSS も JS と同一オリジンから読む。旧 CDN (foamia.pages.dev) は現行版のファイルを持たず 404 になり、新デザイン有効時にスタイルが欠落するため。 */
l.href="/app/"+v+"/liquid-glass.css";document.head.appendChild(l)}
const s0=document.getElementById("fm-liquid-glass-js");
if(!s0){const s=document.createElement("script");s.id="fm-liquid-glass-js";s.src="/app/"+v+"/liquid-glass.js";s.async=!0;s.addEventListener("load",()=>{try{window.FoamiaGlass&&(window.FoamiaGlass.enable({version:v,accent:(getComputedStyle(document.documentElement).getPropertyValue("--teal")||"").trim()||"#0f9d91"}),window.__fmGlassReady=!0,window.FoamiaGlass.enhanceSwitches(document))}catch(_e){}});document.body.appendChild(s)}
else{try{window.FoamiaGlass&&!window.__fmGlassReady&&(window.FoamiaGlass.enable({version:v}),window.__fmGlassReady=!0)}catch(_e){}}}
function fmNewDesignUnload(){if(!window.__fmGlassReady&&!window.FoamiaGlass)return;try{window.FoamiaGlass&&window.FoamiaGlass.disable()}catch(_e){}window.__fmGlassReady=!1;const c=document.getElementById("fm-liquid-glass-css"),s=document.getElementById("fm-liquid-glass-js");if(c)c.remove();if(s)s.remove()}
function fmNewDesignNoticeSkipped(){try{return String(localStorage.getItem("f-newdesign-notice")||"0")==="1"}catch(_e){return!1}}
function Et(){
  for (const [id, pressed] of [
    ["a11ySpacingBtn", x.a11ySpacing],
    ["a11yFocusBtn", x.a11yFocus],
    ["privacyNotifyBtn", x.notifyHideBody],
  ]) {
    const button = a(id);
    if (button) button.setAttribute("aria-pressed", String(pressed));
  }

const fmThemeResolved=x.theme==="auto"?((window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"):x.theme;
  if(x.theme==="auto"&&!window.__fmAutoThemeMq){try{window.__fmAutoThemeMq=window.matchMedia("(prefers-color-scheme: dark)");if(window.__fmAutoThemeMq.addEventListener)window.__fmAutoThemeMq.addEventListener("change",()=>{if(x.theme==="auto")Et()})}catch{}}
const t=document.documentElement;t.setAttribute("data-theme",fmThemeResolved),t.setAttribute("data-font",x.font),t.setAttribute("data-family",x.family),t.setAttribute("data-density",x.density),
t.setAttribute("data-shape",x.shape),t.setAttribute("data-motion",x.reduceMotion?"reduced":"full"),t.setAttribute("data-contrast",x.a11yContrast?"high":"normal"),t.setAttribute("data-boldtext",x.a11yBold?"on":"off"),t.setAttribute("data-underline",x.a11yUnderline?"on":"off"),t.setAttribute("data-bigtouch",x.a11yBigTouch?"on":"off"),a("chatStage").classList.toggle("pattern",x.pattern),a("themeSelect").value=fmThemeResolved,
a("familySelect").value=x.family,a("fontSelect").value=x.font,a("densitySelect").value=x.density,a("shapeSelect").value=x.shape,a("timeFmtSelect").value=x.timeFmt,
a("syncIntervalSelect").value=String(x.syncMs),a("soundSelect").value=x.sound,a("patternBtn").textContent=x.pattern?T_("patOn"):T_("patOff"),fmSw("patternBtn",x.pattern),a("motionBtn").textContent=x.reduceMotion?T_("motRed"):T_("motFull"),fmSw("motionBtn",x.reduceMotion),
a("enterModeBtn").textContent=x.sendOnEnter?T_("entSend"):T_("ctrlSend"),a("typingShareBtn").textContent=x.shareTyping?T_("show"):T_("hide"),fmSw("typingShareBtn",x.shareTyping),a("ttsAutoBtn").textContent=x.ttsAuto?T_("ttsOn"):T_("off"),fmSw("ttsAutoBtn",x.ttsAuto),
a("notifyToggleBtn").textContent=x.notify?T_("on"):T_("off"),fmSw("notifyToggleBtn",x.notify),a("safeLinkBtn").textContent=x.safeLink?T_("confirm"):T_("directOpen"),a("faceBlurBtn").textContent=x.faceBlur?T_("blurOn"):T_("off"),fmSw("faceBlurBtn",x.faceBlur),
a("rightClickReplyBtn")&&(a("rightClickReplyBtn").textContent=x.rightClickReply?T_("on"):T_("off")),fmSw("rightClickReplyBtn",x.rightClickReply),a("clefGuardBtn")&&(a("clefGuardBtn").textContent=x.clefGuard?T_("on"):T_("off")),fmSw("clefGuardBtn",x.clefGuard),a("streamerModeBtn")&&(a("streamerModeBtn").textContent=x.streamerMode?T_("on"):T_("off")),fmSw("streamerModeBtn",x.streamerMode),a("hideRetractedBtn")&&(a("hideRetractedBtn").textContent=x.hideRetracted?T_("on"):T_("off")),fmSw("hideRetractedBtn",x.hideRetracted),a("errorDebugBtn")&&(a("errorDebugBtn").textContent=x.errorDebug?T_("on"):T_("off")),fmSw("errorDebugBtn",x.errorDebug),a("a11yMotionBtn")&&(a("a11yMotionBtn").textContent=x.reduceMotion?T_("on"):T_("off")),fmSw("a11yMotionBtn",x.reduceMotion),a("a11yContrastBtn")&&(a("a11yContrastBtn").textContent=x.a11yContrast?T_("on"):T_("off")),fmSw("a11yContrastBtn",x.a11yContrast),a("a11yBoldBtn")&&(a("a11yBoldBtn").textContent=x.a11yBold?T_("on"):T_("off")),fmSw("a11yBoldBtn",x.a11yBold),a("a11yUnderlineBtn")&&(a("a11yUnderlineBtn").textContent=x.a11yUnderline?T_("on"):T_("off")),fmSw("a11yUnderlineBtn",x.a11yUnderline),a("a11yBigTouchBtn")&&(a("a11yBigTouchBtn").textContent=x.a11yBigTouch?T_("on"):T_("off")),fmSw("a11yBigTouchBtn",x.a11yBigTouch),a("a11ySpacingBtn")&&(a("a11ySpacingBtn").textContent=x.a11ySpacing?T_("on"):T_("off")),fmSw("a11ySpacingBtn",x.a11ySpacing),a("a11yFocusBtn")&&(a("a11yFocusBtn").textContent=x.a11yFocus?T_("on"):T_("off")),fmSw("a11yFocusBtn",x.a11yFocus),a("a11yZoomSelect")&&(a("a11yZoomSelect").value=String(x.a11yZoom)),a("privacyStreamerBtn")&&(a("privacyStreamerBtn").textContent=x.streamerMode?T_("on"):T_("off")),fmSw("privacyStreamerBtn",x.streamerMode),a("privacyTypingBtn")&&(a("privacyTypingBtn").textContent=x.shareTyping?T_("show"):T_("hide")),fmSw("privacyTypingBtn",x.shareTyping),a("privacyAiHistoryBtn")&&(a("privacyAiHistoryBtn").textContent=x.aiHistoryOff?T_("aiHistBtnDontSave"):T_("aiHistBtnSave")),fmSw("privacyAiHistoryBtn",x.aiHistoryOff),a("privacyNotifyBtn")&&(a("privacyNotifyBtn").textContent=x.notifyHideBody?T_("notifyBodyHide"):T_("notifyBodyShow")),fmSw("privacyNotifyBtn",x.notifyHideBody),a("privacyStealthBtn")&&(a("privacyStealthBtn").textContent="stealth"===b?T_("stealthBtnOn"):T_("stealthBtnOff")),fmSw("privacyStealthBtn","stealth"===b),
a("newDesignBtn")&&(a("newDesignBtn").textContent=x.newDesign?T_("on"):T_("off"),fmSw("newDesignBtn",x.newDesign)),a("guardNanoBtn")&&(a("guardNanoBtn").textContent=fmGuardNanoMode()?T_("on"):T_("off"),fmSw("guardNanoBtn",fmGuardNanoMode())),a("autoLockSelect")&&(a("autoLockSelect").value=String(x.autoLockMin||0)),
document.querySelectorAll("#myPublicUserId, .message-meta").forEach((e=>e.classList.toggle("streamer-blur",!!x.streamerMode))),a("appVersionLabel").textContent=e+"（9.1.9.156）",fmSwitchA11y(),fmNewDesignApply(),applyLang()}function xt(e){const t=e||x.sound
;if(fmSuppressNotifySound())return;if(fmAudioUnlocked&&"off"!==t&&!M.includes(q))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;Oe||(Oe=new e),"suspended"===Oe.state&&Oe.resume()
;const n=Oe.createOscillator(),a=Oe.createGain(),o=Oe.currentTime;"bell"===t?(n.type="triangle",n.frequency.setValueAtTime(880,o),
n.frequency.exponentialRampToValueAtTime(660,o+.18)):"chime"===t?(n.type="sine",n.frequency.setValueAtTime(523,o),n.frequency.setValueAtTime(659,o+.08)):"ping"===t?(n.type="sine",
n.frequency.setValueAtTime(1046,o)):(n.type="sine",n.frequency.setValueAtTime(420,o),n.frequency.exponentialRampToValueAtTime(860,o+.09)),a.gain.setValueAtTime(.08,o),
a.gain.exponentialRampToValueAtTime(.001,o+.16),n.connect(a),a.connect(Oe.destination),n.start(o),n.stop(o+.17)}catch{}}function Lt(e){if("speechSynthesis"in window&&e)try{speechSynthesis.cancel()
;const t=new SpeechSynthesisUtterance(e.slice(0,300));t.lang="ja-JP",speechSynthesis.speak(t)}catch{}}function kt(){const e=Boolean((Ee&&Ee.charging)||xe>Date.now()),t=!e&&Ee&&!Ee.charging&&Ee.level<10
;document.querySelectorAll(".profile-trigger").forEach((n=>{n.classList.toggle("avatar-rainbow",e),n.classList.toggle("avatar-low-bat",!!t)})),
f&&document.querySelectorAll(`.message[data-author="${CSS.escape(f)}"] .msg-avatar`).forEach((n=>{n.classList.toggle("avatar-rainbow",e),n.classList.toggle("avatar-low-bat",!!t)}))}
if(window.addEventListener("online",(()=>{wt("syncing"),gt(T_("netBack")),wn(),ot(),pn()})),window.addEventListener("offline",(()=>{wt("error"),gt(T_("netOffline"))})),
true){let fmBatterySource=null;const fmStartBattery=()=>{if(!fmIsAccountSignedIn()||!navigator.getBattery||fmBatterySource)return;try{navigator.getBattery().then((e=>{if(!fmIsAccountSignedIn())return;fmBatterySource=e;const t=()=>{if(!fmIsAccountSignedIn())return;const t=!!e.charging;!1===Le&&t&&(gt(T_("rainbowCharge"))),Le=t;const prev=Ee;Ee={level:Math.round(100*(e.level||0)),charging:t};kt();if("stealth"!==b&&(!prev||prev.level!==Ee.level||prev.charging!==Ee.charging)){fmChat.sendWsPresence();ot(0)}};t(),e.addEventListener("levelchange",t),e.addEventListener("chargingchange",t)})).catch(()=>{})}catch{}};fmStartBattery();window.addEventListener("foamia:account-auth-changed",ev=>{if(ev&&ev.detail&&ev.detail.authenticated){fmStartBattery()}else{Ee=null;xe=0;Le=null;kt();ot();pn()}})}
function Ct(){l("f-schedules",JSON.stringify(be.slice(0,50)));if(typeof fmSyncScheduleTicker==="function")fmSyncScheduleTicker()}function St(){const e=a("scheduleList");if(e){if(e.replaceChildren(),!be.length){const t=document.createElement("div")
;return t.style.cssText="font-size:12px;color:var(--muted);",t.textContent=T_("noScheduled"),void e.appendChild(t)}be.slice().sort(((e,t)=>e.at-t.at)).forEach((t=>{
const n=document.createElement("div");n.className="list-item";const a=document.createElement("div");a.style.cssText="flex:1;min-width:0;";const o=document.createElement("div")
;o.style.cssText="font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;",o.append(fmSvg("clock",14),document.createTextNode(t.text));const s=document.createElement("div")
;s.style.cssText="font-size:11px;color:var(--muted);",s.textContent=new Date(t.at).toLocaleString(),a.append(o,s);const r=document.createElement("button");r.type="button",r.className="icon-btn",
r.setAttribute("aria-label",T_("reminderDelete")),r.title=T_("reminderDelete"),r.appendChild(fmSvg("close",14)),r.addEventListener("click",(()=>{be=be.filter((e=>e.id!==t.id)),Ct(),St()})),n.append(a,r),e.appendChild(n)}))}}let fmSchedIv=null;function fmRunScheduleTick(){if(!be.length){fmSyncScheduleTicker();return}const e=Date.now(),t=be.filter((t=>t.at<=e));t.length&&(be=be.filter((t=>t.at>e)),Ct(),a("scheduleModal").classList.contains("open")&&St(),t.forEach((t=>{if("remind"===t.kind){
if(gt(T_("reminderTitle")+": "+t.text),xt(),x.notify&&"Notification"in window&&"granted"===Notification.permission)try{fmShowBrowserNotification(T_("reminderTitle"),{body:x.notifyHideBody?T_("notifyHiddenBody"):t.text})}catch{}}else navigator.onLine?Qn({
roomId:t.roomId||q,senderName:v,text:t.text,imageUrl:"",senderAvatar:y,clientToken:u}).then((()=>gt(T_("scheduledSent")))).catch((e=>gt(T_("scheduledSendFailed")+": "+e.message))):(be.push({...t,at:e+15e3}),Ct())})))}function fmSyncScheduleTicker(){if(be.length&&!fmSchedIv)fmSchedIv=setInterval(fmRunScheduleTick,5e3);else if(!be.length&&fmSchedIv){clearInterval(fmSchedIv);fmSchedIv=null}}fmSyncScheduleTicker(),a("netStatusPill").addEventListener("click",(()=>{wt("syncing"),ot(),pn(),gt(T_("checkingLatest"))}));let Mt=null;function It(e,t,n="OK",o=!0){a("confirmTitle").textContent=e;a("confirmMessage").textContent=t;a("confirmOk").textContent=n;a("confirmOk").className=o?"danger":"primary";a("confirmModal").classList.add("open");if(Mt){const fn=Mt;Mt=null;fn(!1)}return new Promise((e=>{Mt=e}))}
a("confirmCancel").addEventListener("click",(()=>{a("confirmModal").classList.remove("open");if(Mt){const fn=Mt;Mt=null;fn(!1)}})),a("confirmOk").addEventListener("click",(()=>{a("confirmModal").classList.remove("open");if(Mt){const fn=Mt;Mt=null;fn(!0)}}))
;;/* ==== Foamia Friends 8.3.62 : フレンド申請・フレンド一覧・オンライン一覧からの相手プロフィール ==== */ (()=>{ "use strict"; const FR_ID=/^u_[a-f0-9]{20}$/; const FR_I18N={ ja:{frTitle:"フレンド",frTabFriends:"フレンド",frTabRequests:"申請",frTabSettings:"設定",frOpenBtn:"フレンド",frNone:"まだフレンドはいません。ユーザーのアイコンをタップすると、フレンド申請を送れます。", frNoRequests:"届いている申請も、送信中の申請もありません。",frIncoming:"届いている申請",frOutgoing:"送信中の申請",frAccept:"承認",frDecline:"辞退",frCancel:"取り消す",frRemove:"フレンドをやめる", frSendTitle:"フレンド申請",frSendBody:"この人にフレンド申請を送りますか？\n{name}（ID: {pid}）",frSendOk:"申請する", frRemoveTitle:"フレンドをやめる",frRemoveBody:"{name} さんをフレンドから外しますか？",frRemoveOk:"外す", frSent:"フレンド申請を送りました",frAccepted:"フレンドになりました",frAlready:"すでにフレンドです",frPending:"すでに申請を送っています",frDeclined:"申請を辞退しました",frCancelled:"申請を取り消しました",frRemoved:"フレンドから外しました", frSelf:"自分にはフレンド申請できません",frBadTarget:"この相手にはフレンド申請できません",frFailed:"フレンド機能を利用できませんでした",frUnavailable:"フレンド機能はまだ利用できません（サーバー更新待ち）", frStatusFriend:"フレンド",frStatusPendingOut:"申請中",frStatusPendingIn:"申請が届いています",frStatusNone:"フレンドではありません",frStatusSelf:"あなた", frTheirFriends:"{name} さんのフレンド（{n}人）",frMutual:"共通のフレンド {n}人",frHidden:"この人のフレンド一覧は公開されていません。",frHiddenFriendsOnly:"この人のフレンド一覧はフレンドにだけ公開されています。",frNoTheirFriends:"まだフレンドがいません。",frLoading:"読み込み中…",frRetry:"再読み込み", frVisLabel:"自分のフレンド一覧を見られる人",frVisPublic:"全員に公開",frVisFriends:"フレンドだけ",frVisPrivate:"自分だけ（非公開）",frAcceptLabel:"フレンド申請を受け付ける",frBioLabel:"自己紹介",frSettingsSaved:"設定を保存しました", frSettingsNote:"ログイン中のアカウントのフレンドは、端末を変えても引き継がれます。ログインしていない場合、端末データを消すとフレンドは引き継げません。申請は30日で自動的に失効します。", frOnline:"オンライン",frAway:"離席中",frBusy:"取込中",frBack:"戻る",frClose:"閉じる",frOpenProfile:"プロフィールを開く",frFriendBadge:"フレンド",frLimit:"フレンドは{n}人までです", frMyFriendsBtn:"フレンド一覧",frCount:"{n}人"}, en:{frTitle:"Friends",frTabFriends:"Friends",frTabRequests:"Requests",frTabSettings:"Settings",frOpenBtn:"Friends",frNone:"No friends yet. Tap a user's icon to send a friend request.", frNoRequests:"No incoming or pending requests.",frIncoming:"Incoming requests",frOutgoing:"Sent requests",frAccept:"Accept",frDecline:"Decline",frCancel:"Cancel",frRemove:"Remove friend", frSendTitle:"Friend request",frSendBody:"Send a friend request to this person?\n{name} (ID: {pid})",frSendOk:"Send request", frRemoveTitle:"Remove friend",frRemoveBody:"Remove {name} from your friends?",frRemoveOk:"Remove", frSent:"Friend request sent",frAccepted:"You are now friends",frAlready:"You are already friends",frPending:"You already sent a request",frDeclined:"Request declined",frCancelled:"Request cancelled",frRemoved:"Removed from friends", frSelf:"You can't send a request to yourself",frBadTarget:"You can't send a friend request to this user",frFailed:"Couldn't use the friends feature",frUnavailable:"Friends isn't available yet (waiting for a server update)", frStatusFriend:"Friend",frStatusPendingOut:"Requested",frStatusPendingIn:"Sent you a request",frStatusNone:"Not friends",frStatusSelf:"You", frTheirFriends:"{name}'s friends ({n})",frMutual:"{n} mutual friend(s)",frHidden:"This person's friend list is private.",frHiddenFriendsOnly:"This person's friend list is visible to friends only.",frNoTheirFriends:"No friends yet.",frLoading:"Loading…",frRetry:"Reload", frVisLabel:"Who can see my friend list",frVisPublic:"Everyone",frVisFriends:"Friends only",frVisPrivate:"Only me (private)",frAcceptLabel:"Accept friend requests",frBioLabel:"Bio",frSettingsSaved:"Settings saved", frSettingsNote:"Friends of a signed-in account carry over to other devices. Without signing in, friends can't be recovered after erasing device data. Requests expire automatically after 30 days.", frOnline:"Online",frAway:"Away",frBusy:"Busy",frBack:"Back",frClose:"Close",frOpenProfile:"Open profile",frFriendBadge:"Friend",frLimit:"You can have up to {n} friends", frMyFriendsBtn:"My friends",frCount:"{n}"} }; let i18nApplied=false; const FT=(key,vars)=>{   if(!i18nApplied){i18nApplied=true;try{Object.keys(FR_I18N).forEach(lang=>{if(I18N[lang])Object.assign(I18N[lang],FR_I18N[lang])})}catch(_e){}}   let text=T_(key);   if(vars)text=text.replace(/\{(\w+)\}/g,(m,name)=>vars[name]!=null?String(vars[name]):m);   return text; }; /* 9.1.9.139: フレンド用文言はFTの初回呼び出しまでI18Nへ合流しないため、外側の描画(an)からもFT経由で引く */ window.__fmFrT=FT; /* 画面全体の「読み込み中」表示(lt)を出さない、フレンド専用の静かなRPC。 */ const frGetProof=async()=>{
  const api=window.__foamiaAccountSession;
  /* 9.1.9.145: 認証確定を待ってから判定する（未確定をゲスト固定にしない） */
  await Promise.resolve(window.__foamiaAccountSessionReady);
  if(api&&typeof api.isAuthenticated==="function"&&api.isAuthenticated()){
    const session=typeof api.getChatSession==="function"?await api.getChatSession(String(u||"")):null;
    if(!session||!session.token)throw new Error("Foamia Accountの接続を確認できません。再ログインしてください。");
    return String(session.token).slice(0,2048);
  }
  if(typeof fmChat!=="undefined"&&fmChat&&typeof fmChat.getAccountSessionProof==="function")return String(fmChat.getAccountSessionProof()||"").slice(0,2048);
  return "";
};
const frRpc=async(name,...args)=>{
  if(!window.google||!google.script||!google.script.run)throw new Error("offline");
  const proof=await frGetProof();
  return new Promise((resolve,reject)=>{
    let done=false;
    const timer=setTimeout(()=>{if(!done){done=true;const err=new Error("timeout");err.retryable=true;reject(err)}},15000);
    google.script.run
      .withSuccessHandler(value=>{if(done)return;done=true;clearTimeout(timer);if(value&&value.ok===false){const err=new Error(String(value.error||value.message||"error"));err.code=value.code||"";reject(err);return}resolve(value)})
      .withFailureHandler(error=>{if(done)return;done=true;clearTimeout(timer);reject(new Error(String(error&&error.message||"error").replace(/^Error:\s*/,"")))})
      [name](...args,proof);
  });
}; const FR={state:null,loadedAt:0,unavailable:false,unavailableUntil:0,inflight:null,timer:0,profileStack:[],profileRenderSeq:0,tab:"friends",modalsBuilt:false,settingsQueue:Promise.resolve(),forceReload:null}; const frEl=(tag,props,...kids)=>{   const node=document.createElement(tag);   if(props)Object.keys(props).forEach(key=>{     if(key==="class")node.className=props[key];     else if(key==="text")node.textContent=props[key];     else if(key==="dataset")Object.assign(node.dataset,props[key]);     else if(key.startsWith("on"))node.addEventListener(key.slice(2),props[key]);     else if(props[key]!==false&&props[key]!=null)node.setAttribute(key,props[key]===true?"":props[key]);   });   kids.flat().forEach(kid=>{if(kid==null||kid===false)return;node.append(kid.nodeType?kid:document.createTextNode(String(kid)))});   return node; }; const frMe=()=>({id:typeof f==="string"?f:"",token:typeof u==="string"?u:"",name:typeof v==="string"?v:""}); const frUserOnline=id=>{try{return O.find(user=>user&&(user.id===id||(Array.isArray(user.aliases)&&user.aliases.indexOf(id)>=0)))||null}catch(_e){return null}}; /* 9.1.9.36: エイリアスID（同一端末の旧ゲストID/アカウントID）でも在室判定する */ const frKnownName=id=>{   const online=frUserOnline(id);if(online&&online.name)return String(online.name);   try{const cached=H.get(id);if(cached)return String(cached)}catch(_e){}   const node=document.querySelector('.message[data-author="'+(window.CSS&&CSS.escape?CSS.escape(id):id)+'"] .message-meta');   return node&&node.textContent?node.textContent.trim():""; }; const frInitial=name=>{try{return st(name)}catch(_e){return String(name||"?").slice(0,1)}}; function frAvatar(id,name){   const box=frEl("div",{class:"msg-avatar fm-fr-av","aria-hidden":"true"});   let src="";try{src=W.get(id)||""}catch(_e){}   if(src){const img=frEl("img",{src,alt:"",loading:"lazy",decoding:"async"});box.append(img)}else box.textContent=frInitial(name);   return box; } document.addEventListener("error",function(ev){
  const t=ev.target;if(!t||t.tagName!=="IMG")return;
  const box=t.closest&&t.closest(".msg-avatar");if(!box)return;
  const msg=box.closest(".message");const meta=msg&&msg.querySelector(".message-meta");
  const name=((meta&&meta.textContent)||box.getAttribute("aria-label")||"?").trim();
  const dot=box.querySelector(".avatar-online-dot");
  box.replaceChildren();box.appendChild(document.createTextNode((name||"?").slice(0,1)));if(dot)box.appendChild(dot);
},true);
function frRelation(id){   const s=FR.state;   if(!s)return "none";   if(window.__fmIsMine(id)||id===frMe().id)return "self";   if(s.friends.some(x=>x.id===id))return "friend";   if(s.outgoing.some(x=>x.id===id))return "pending_out";   if(s.incoming.some(x=>x.id===id))return "pending_in";   return "none"; } function frErrorText(err){   const message=String(err&&err.message||"");   if(/unknown_chat_route|unknown_friend_route|未対応|not a function/i.test(message))return FT("frUnavailable");   return message&&!/^(offline|timeout|error)$/.test(message)?message:FT("frFailed"); } function frMarkUnavailableIfNeeded(err){
  if(/unknown_chat_route|unknown_friend_route|未対応|not a function/i.test(String(err&&err.message||""))){
    FR.unavailable=true;FR.unavailableUntil=Date.now()+30000;
  }
}
/* ---- 状態の取得 ---- */
function frLoad(force){
  const me=frMe();
  if(!me.token)return Promise.reject(new Error("フレンド情報を確認できません。ページを再読み込みしてください。"));
  if(FR.inflight){
    if(!force)return FR.inflight;
    if(FR.forceReload)return FR.forceReload;
    const pending=FR.inflight;
    FR.forceReload=pending.catch(()=>{}).then(()=>frLoad(true)).finally(()=>{FR.forceReload=null});
    return FR.forceReload;
  }
  if(!force&&FR.unavailable&&Date.now()<FR.unavailableUntil)return Promise.reject(new Error(FT("frUnavailable")));
  if(!force&&FR.state&&Date.now()-FR.loadedAt<15000)return Promise.resolve(FR.state);
  FR.unavailable=false;
  const epoch=FR.epoch||0;
  FR.inflight=frRpc("friendsState",me.token,me.name).then(data=>{
    /* 9.1.9.149: ログイン切替・期限切れより前に始めた取得は捨てる */
    if(epoch!==(FR.epoch||0))throw new Error("stale_friends_state");
    if(!data||data.ok===false||!Array.isArray(data.friends)||!Array.isArray(data.incoming)||!Array.isArray(data.outgoing)){
      throw new Error(data&&data.error||"フレンド情報の形式が正しくありません。");
    }
    FR.state={me:data.me||{visibility:"public",acceptRequests:true},friends:data.friends,incoming:data.incoming,outgoing:data.outgoing,limits:data.limits||{friends:200,outgoing:30}};
    FR.loadedAt=Date.now();FR.unavailable=false;FR.unavailableUntil=0;
    frDecorateMembers();
    return FR.state;
  }).catch(err=>{frMarkUnavailableIfNeeded(err);throw err}).finally(()=>{FR.inflight=null;frUpdateBadge()});
  return FR.inflight;
}
function frUpdateBadge(){
  const count=FR.state?FR.state.incoming.length:0;
  document.querySelectorAll(".friends-trigger").forEach(btn=>{
    btn.style.display="";
    const badge=btn.querySelector(".side-badge");
    if(badge){badge.textContent=String(count);badge.style.display=count?"":"none"}
    btn.setAttribute("aria-label",FT("frTitle")+(count?" ("+count+")":""));
    btn.title=FT("frTitle")+(count?" ("+count+")":"");
  });
}
function frStartPolling(){
  if(FR.timer)return;
  const refresh = () => {
    if (document.visibilityState !== "visible" || navigator.onLine === false) return;
    const managing = document.querySelector("#friendsModal.open, #friendProfileModal.open");
    const interval = managing ? 120000 : 180000;
    if (Date.now() - FR.loadedAt < interval) return;
    frLoad(false).then(() => frRefreshOpenViews()).catch(() => {});
  };
  FR.timer = setInterval(refresh, 60000);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);
}
/* ---- アクション ---- */ function frToastForStatus(status){   const map={sent:"frSent",accepted:"frAccepted",already_friends:"frAlready",pending:"frPending",declined:"frDeclined",cancelled:"frCancelled",removed:"frRemoved"};   gt(FT(map[status]||"frSent")); } async function frAct(rpcName,args){   try{     const data=await frRpc(rpcName,...args);     if(data&&data.status)frToastForStatus(data.status);     await frLoad(true).catch(()=>{});     frRefreshOpenViews();     return data;   }catch(err){frMarkUnavailableIfNeeded(err);gt(frErrorText(err));return null} } async function frSendRequest(id,name){   const me=frMe();   if(!FR_ID.test(id||""))return gt(FT("frBadTarget"));   if(window.__fmIsMine(id)||id===me.id)return gt(FT("frSelf"));   if(!me.token)return gt(FT("frFailed"));   try{await frLoad(false)}catch(err){gt(frErrorText(err));return null}   const relation=frRelation(id);   if(relation==="friend")return frOpenProfile(id,name);   if(relation==="pending_out"){gt(FT("frPending"));return frOpenProfile(id,name)}   const label=name||frKnownName(id)||T_("guest");   const online=frUserOnline(id);   const pid=(online&&online.publicId)||"—";   const ok=await It(FT("frSendTitle"),FT("frSendBody",{name:label,pid}),FT("frSendOk"),false);   if(!ok)return;   return frAct("friendRequest",[me.token,id,label,me.name]); } async function frRemoveFriend(id,name){   const ok=await It(FT("frRemoveTitle"),FT("frRemoveBody",{name:name||frKnownName(id)||T_("guest")}),FT("frRemoveOk"),true);   if(!ok)return;   return frAct("friendRemove",[frMe().token,id]); } /* ---- モーダルの生成（modals.html に依存しない） ---- */ function frBuildModals(){   if(FR.modalsBuilt)return;   FR.modalsBuilt=true;   const mk=(id,zIndex,title)=>{     const body=frEl("div",{class:"fm-fr-body",id:id+"Body"});     const titleNode=frEl("h2",{id:id+"Title",text:title});     const overlay=frEl("div",{class:"overlay",id,role:"dialog","aria-modal":"true","aria-labelledby":id+"Title",style:"z-index:"+zIndex},       frEl("div",{class:"modal fm-fr-modal"},titleNode,body,         frEl("div",{class:"modal-actions"},frEl("button",{type:"button",class:"primary","data-fr-close":id,text:FT("frClose")}))));     overlay.addEventListener("click",ev=>{if(ev.target===overlay)frCloseModal(id)});     overlay.querySelector("[data-fr-close]").addEventListener("click",()=>frCloseModal(id));     document.body.append(overlay);   };   mk("friendsModal",60,FT("frTitle"));   mk("friendProfileModal",64,"");   document.addEventListener("keydown",ev=>{     if(ev.key!=="Escape")return;     const profile=document.getElementById("friendProfileModal");     const list=document.getElementById("friendsModal");     if(profile&&profile.classList.contains("open"))frCloseModal("friendProfileModal");     else if(list&&list.classList.contains("open"))frCloseModal("friendsModal");   }); } function frCloseModal(id){   const node=document.getElementById(id);if(node)node.classList.remove("open");   if(id==="friendProfileModal"){FR.profileStack=[];FR.profileRenderSeq++;} } function frRefreshOpenViews(){   const list=document.getElementById("friendsModal");   if(list&&list.classList.contains("open"))frRenderFriendsModal();   const profile=document.getElementById("friendProfileModal");   if(profile&&profile.classList.contains("open")&&FR.profileStack.length)frRenderProfile(true);   frDecorateMembers(); } function frStatusBadge(id){   const online=frUserOnline(id);   if(!online)return null;   const status=online.status==="away"?"away":online.status==="busy"?"busy":"on";   return frEl("span",{class:"fm-fr-dot "+status,title:FT(status==="away"?"frAway":status==="busy"?"frBusy":"frOnline")}); } function frPersonRow(person,actions,onOpen){   const name=frUserOnline(person.id)&&frUserOnline(person.id).name||person.name||T_("guest");   const info=frEl("div",{class:"fm-fr-info"},     frEl("div",{class:"fm-fr-name"},name,frStatusBadge(person.id)),     frEl("div",{class:"fm-fr-sub",text:person.publicId?"ID: "+person.publicId:""}));   const main=frEl("button",{type:"button",class:"fm-fr-main","aria-label":FT("frOpenProfile")+": "+name,onclick:()=>onOpen&&onOpen()},frAvatar(person.id,name),info);   return frEl("div",{class:"list-item fm-fr-row"},main,frEl("div",{class:"fm-fr-actions"},actions||[])); } const frBtn=(label,cls,handler)=>frEl("button",{type:"button",class:cls||"",onclick:handler,text:label}); /* ---- フレンド管理モーダル ---- */ async function frOpenFriends(tab){   frBuildModals();   FR.tab=tab||FR.tab||"friends";   document.getElementById("friendsModal").classList.add("open");   frRenderFriendsModal();   try{await frLoad(true);frRenderFriendsModal()}catch(err){frRenderFriendsModal(frErrorText(err))} }
window.__fmFrOpenFriends=frOpenFriends; function frRenderFriendsModal(errorText){   const body=document.getElementById("friendsModalBody");if(!body)return;   const state=FR.state;   const tabs=frEl("div",{class:"tabs",role:"tablist"},     ["friends","requests","settings"].map(key=>{       const count=key==="friends"&&state?state.friends.length:key==="requests"&&state?state.incoming.length:0;       const label=FT(key==="friends"?"frTabFriends":key==="requests"?"frTabRequests":"frTabSettings")+(count?" ("+count+")":"");       return frEl("button",{type:"button",role:"tab","aria-selected":FR.tab===key?"true":"false",class:"tab-btn"+(FR.tab===key?" active":""),onclick:()=>{FR.tab=key;frRenderFriendsModal()},text:label});     }));   const content=frEl("div",{class:"fm-fr-content"});   if(errorText)content.append(frEl("p",{class:"fm-fr-empty",text:errorText}),frBtn(FT("frRetry"),"",()=>frOpenFriends(FR.tab)));   else if(!state)content.append(frEl("p",{class:"fm-fr-empty",text:FT("frLoading")}));   else if(FR.tab==="friends"){     if(!state.friends.length)content.append(frEl("p",{class:"fm-fr-empty",text:FT("frNone")}));     const sorted=state.friends.slice().sort((a,b)=>Number(!!frUserOnline(b.id))-Number(!!frUserOnline(a.id)));     sorted.forEach(friend=>content.append(frPersonRow(friend,[frBtn(FT("frRemove"),"",()=>frRemoveFriend(friend.id,friend.name))],()=>frOpenProfile(friend.id,friend.name))));   }else if(FR.tab==="requests"){     if(!state.incoming.length&&!state.outgoing.length)content.append(frEl("p",{class:"fm-fr-empty",text:FT("frNoRequests")}));     if(state.incoming.length)content.append(frEl("h3",{class:"fm-fr-h",text:FT("frIncoming")}));     state.incoming.forEach(req=>content.append(frPersonRow(req,[       frBtn(FT("frAccept"),"primary",()=>frAct("friendRespond",[frMe().token,req.id,true,frMe().name])),       frBtn(FT("frDecline"),"",()=>frAct("friendRespond",[frMe().token,req.id,false,frMe().name]))],()=>frOpenProfile(req.id,req.name))));     if(state.outgoing.length)content.append(frEl("h3",{class:"fm-fr-h",text:FT("frOutgoing")}));     state.outgoing.forEach(req=>content.append(frPersonRow(req,[frBtn(FT("frCancel"),"",()=>frAct("friendCancel",[frMe().token,req.id]))],()=>frOpenProfile(req.id,req.name))));   }else{     const vis=frEl("select",{id:"frVisSelect","aria-label":FT("frVisLabel")},       [["public","frVisPublic"],["friends","frVisFriends"],["private","frVisPrivate"]].map(([value,key])=>frEl("option",{value,text:FT(key),selected:state.me.visibility===value})));     const accept=frEl("input",{type:"checkbox",id:"frAcceptCheck",class:"fm-switch",checked:state.me.acceptRequests!==false});
    const bio=frEl("textarea",{id:"frBioInput",class:"fm-fr-bio",rows:"3",maxlength:"120","aria-label":FT("frBioLabel")});bio.value=state.me.bio||"";     const save=()=>{
       const wanted={visibility:vis.value,acceptRequests:accept.checked,bio:bio.value};
       FR.settingsQueue=FR.settingsQueue.catch(()=>{}).then(()=>frRpc("friendSettings",frMe().token,wanted,frMe().name)).then(data=>{
         if(data&&data.me&&FR.state){FR.state.me=data.me;gt(FT("frSettingsSaved"))}
       }).catch(err=>gt(frErrorText(err)));
       return FR.settingsQueue;
     };
     vis.addEventListener("change",save);accept.addEventListener("change",save);bio.addEventListener("change",save);     content.append(       frEl("label",{class:"fm-fr-field",for:"frVisSelect"},frEl("span",{text:FT("frVisLabel")}),vis),       frEl("label",{class:"fm-fr-field",for:"frBioInput"},frEl("span",{text:FT("frBioLabel")}),bio),       frEl("label",{class:"fm-fr-check",for:"frAcceptCheck"},accept,frEl("span",{text:FT("frAcceptLabel")})),       frEl("p",{class:"fm-fr-note",text:FT("frSettingsNote")}));   }   body.replaceChildren(tabs,content); } /* ---- 相手のプロフィール(フレンド申請ボタン + その人のフレンド一覧) ---- */ function frOpenProfile(id,name){
  if(!FR_ID.test(id||""))return gt(FT("frBadTarget"));
  frBuildModals();
  const top=FR.profileStack[FR.profileStack.length-1];
  if(!top||top.id!==id)FR.profileStack.push({id,name:name||frKnownName(id)||""});
  FR.profileRenderSeq++;
  document.getElementById("friendProfileModal").classList.add("open");
  frRenderProfile(false);
}
async function frRenderProfile(silent){
  const entry=FR.profileStack[FR.profileStack.length-1];if(!entry)return;
  const seq=++FR.profileRenderSeq;
  const isCurrent=()=>seq===FR.profileRenderSeq&&FR.profileStack[FR.profileStack.length-1]===entry;
  const body=document.getElementById("friendProfileModalBody"),title=document.getElementById("friendProfileModalTitle");
  if(!body)return;
  const online=frUserOnline(entry.id);
  const name=(online&&online.name)||entry.name||T_("guest");
  title.textContent=name;
  /* 8.3.62: 自動更新・操作後の再描画では「読み込み中…」へ戻さず、いまの表示を保ったまま差し替える。 */
  if(!(silent&&body.childElementCount))body.replaceChildren(frEl("p",{class:"fm-fr-empty",text:FT("frLoading")}));
  let loadError=null;
  try{await frLoad(false)}catch(err){loadError=err}
  if(!isCurrent())return;
  if(loadError&&!FR.state){
    body.replaceChildren(frEl("p",{class:"fm-fr-empty",text:frErrorText(loadError)}),frBtn(FT("frRetry"),"",()=>frRenderProfile(false)));
    return;
  }
  const relation=frRelation(entry.id);
  const statusKey={self:"frStatusSelf",friend:"frStatusFriend",pending_out:"frStatusPendingOut",pending_in:"frStatusPendingIn",none:"frStatusNone"}[relation]||"frStatusNone";
  const head=frEl("div",{class:"fm-fr-head"},frAvatar(entry.id,name),
    frEl("div",{class:"fm-fr-info"},
      frEl("div",{class:"fm-fr-name"},name,frStatusBadge(entry.id)),
      frEl("div",{class:"fm-fr-sub",text:((online&&online.publicId)?"ID: "+online.publicId+" ・ ":"")+FT(statusKey)})));
  const actions=frEl("div",{class:"fm-fr-profile-actions"});
  if(FR.profileStack.length>1)actions.append(frBtn(FT("frBack"),"",()=>{FR.profileStack.pop();FR.profileRenderSeq++;frRenderProfile(false)}));
  if(relation==="none")actions.append(frBtn(FT("frSendOk"),"primary",()=>frSendRequest(entry.id,name)));
  else if(relation==="pending_out")actions.append(frBtn(FT("frCancel"),"",()=>frAct("friendCancel",[frMe().token,entry.id])));
  else if(relation==="pending_in")actions.append(frBtn(FT("frAccept"),"primary",()=>frAct("friendRespond",[frMe().token,entry.id,true,frMe().name])),frBtn(FT("frDecline"),"",()=>frAct("friendRespond",[frMe().token,entry.id,false,frMe().name])));
  else if(relation==="friend")actions.append(frBtn(FT("frRemove"),"",()=>frRemoveFriend(entry.id,name)));
  else if(relation==="self")actions.append(frBtn(FT("frMyFriendsBtn"),"",()=>{frCloseModal("friendProfileModal");frOpenFriends("friends")}));
  const listBox=frEl("div",{class:"fm-fr-theirs"});
  if(silent&&entry.cache&&entry.cache.ok!==false)frRenderTheirFriends(listBox,entry.cache,name);
  else listBox.append(frEl("p",{class:"fm-fr-empty",text:FT("frLoading")}));
  body.replaceChildren(head,actions,listBox);
  try{
    const data=await frRpc("friendsOf",frMe().token,entry.id);
    if(!isCurrent())return;
    entry.cache=data;
    if(data&&data.target&&data.target.bio&&!body.querySelector(".fm-fr-bio-view")){const bp=frEl("p",{class:"fm-fr-bio-view",text:data.target.bio});head.insertAdjacentElement("afterend",bp)}
    frRenderTheirFriends(listBox,data,name);
  }catch(err){
    frMarkUnavailableIfNeeded(err);
    if(!isCurrent())return;
    listBox.replaceChildren(frEl("p",{class:"fm-fr-empty",text:frErrorText(err)}),frBtn(FT("frRetry"),"",()=>frRenderProfile(false)));
  }
}
function frRenderTheirFriends(box,data,name){   box.replaceChildren();   if(data.hidden){     box.append(frEl("p",{class:"fm-fr-empty",text:data.visibility==="friends"?FT("frHiddenFriendsOnly"):FT("frHidden")}));return;   }   box.append(frEl("h3",{class:"fm-fr-h",text:FT("frTheirFriends",{name,n:data.total})+(data.mutual?" ・ "+FT("frMutual",{n:data.mutual}):"")}));   if(!data.friends.length){box.append(frEl("p",{class:"fm-fr-empty",text:FT("frNoTheirFriends")}));return}   data.friends.forEach(friend=>{     const relation=FR.state?frRelation(friend.id):friend.relation;     const actions=[];     if(relation==="none")actions.push(frBtn(FT("frSendOk"),"primary",()=>frSendRequest(friend.id,friend.name)));     else actions.push(frEl("span",{class:"user-badge"},relation==="self"?FT("frStatusSelf"):relation==="friend"?FT("frFriendBadge"):relation==="pending_out"?FT("frStatusPendingOut"):FT("frStatusPendingIn")));     box.append(frPersonRow(friend,actions,()=>frOpenProfile(friend.id,friend.name)));   }); } /* ---- 入口: アイコンのタップ / オンライン一覧 / サイドバーのボタン ---- */ async function frHandleAvatarActivate(avatar){
  const message=avatar.closest(".message[data-author]");
  const id=message?message.dataset.author:"";
  if(!id)return;
  const me=frMe();
  if(id===me.id)return frOpenFriends("friends");
  const metaNode=message.querySelector(".message-meta");
  const name=(metaNode&&metaNode.textContent||"").trim()||frKnownName(id);
  try{await frLoad(false)}catch(err){gt(frErrorText(err));return}
  return frOpenProfile(id,name);
}
document.addEventListener("click",ev=>{
  const target=ev.target;if(!target||!target.closest)return;
  const avatar=target.closest(".message .msg-avatar");
  if(avatar){ev.preventDefault();ev.stopPropagation();return frHandleAvatarActivate(avatar)}
  const row=target.closest("#membersList .fm-pickable, #usersViewList .fm-pickable");
  if(row&&!target.closest("a,button")){return frOpenProfile(row.dataset.uid,row.dataset.uname)}
  if(target.closest(".friends-trigger")){ev.preventDefault();frOpenFriends("friends")}
},true);
document.addEventListener("keydown",ev=>{   if(ev.key!=="Enter"&&ev.key!==" ")return;   const target=ev.target;if(!target||!target.closest)return;   const avatar=target.closest(".message .msg-avatar");   if(avatar&&avatar===target){ev.preventDefault();frHandleAvatarActivate(avatar);return}   const row=target.closest("#membersList .fm-pickable, #usersViewList .fm-pickable");   if(row&&row===target){ev.preventDefault();frOpenProfile(row.dataset.uid,row.dataset.uname)} }); /* オンライン一覧: 行を選べることが分かるようにし、フレンドにはバッジを付ける。一覧の描画後(同じクリックの後)に装飾する。 */ function frDecorateMembers(){
  document.querySelectorAll("#membersList .fm-pickable, #usersViewList .fm-pickable").forEach(row=>{
    row.setAttribute("role","button");row.tabIndex=0;
    const id=row.dataset.uid;
    const nameNode=row.querySelector(".fm-user-name")||(row.firstElementChild&&row.firstElementChild.firstElementChild);
    if(!nameNode)return;
    const isFriend=!!(FR.state&&id&&frRelation(id)==="friend");
    const tags=nameNode.querySelectorAll(".fm-fr-tag");
    if(isFriend){
      if(!tags.length)nameNode.append(" ",frEl("span",{class:"user-badge fm-fr-tag",text:FT("frFriendBadge")}));
    }else if(tags.length){tags.forEach(tag=>tag.remove())}
  });
}
let frListObserver=null,frDecorateRaf=0;
function frScheduleDecorate(){
  if(frDecorateRaf)return;
  frDecorateRaf=requestAnimationFrame(()=>{frDecorateRaf=0;frDecorateMembers()});
}
function frObserveLists(){
  if(frListObserver||typeof MutationObserver==="undefined")return;
  const attach=()=>{
    const targets=[document.getElementById("membersList"),document.getElementById("usersViewList")].filter(Boolean);
    targets.forEach(node=>{
      if(node.dataset.frObserved==="1")return;
      node.dataset.frObserved="1";
      const observer=new MutationObserver(()=>frScheduleDecorate());
      observer.observe(node,{childList:true});
      (frListObserver.nodes||(frListObserver.nodes=[])).push(observer);
    });
    if(targets.length>=2&&frListObserver){frListObserver.disconnect()}
  };
  frListObserver=new MutationObserver(ml=>{
    for(const m of ml){
      if(m.target&&(m.target.id==="messagesInner"||(m.target.closest&&m.target.closest("#messagesInner"))))continue;
      if(m.addedNodes&&m.addedNodes.length){attach();break}
    }
  });
  frListObserver.observe(document.body,{childList:true,subtree:true});
  attach();frScheduleDecorate();
}
document.addEventListener("click",ev=>{   if(!ev.target||!ev.target.closest||!ev.target.closest(".members-trigger"))return;   frLoad(false).catch(()=>{}).finally(()=>setTimeout(frDecorateMembers,0));   setTimeout(frDecorateMembers,0); }); /* サイドバーに「フレンド」ボタンを用意する（index.html に無い古い配信でも出る）。 */ function frEnsureTriggers(){   document.querySelectorAll(".members-trigger").forEach(anchor=>{     const parent=anchor.parentNode;if(!parent)return;     if(parent.querySelector(":scope > .friends-trigger"))return;     const btn=frEl("button",{type:"button",class:"side-btn friends-trigger",title:FT("frTitle"),"aria-label":FT("frTitle")});     btn.innerHTML='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg><span class="side-badge" style="display:none">0</span>';     anchor.after(btn);   });   frUpdateBadge(); } /* 9.1.9.145: ログイン状態が変わったらフレンドのゲスト基準キャッシュを捨てて取り直す */
window.addEventListener("foamia:account-auth-changed",()=>{try{FR.state=null;FR.epoch=(FR.epoch||0)+1;FR.loadedAt=0;frLoad(true).then(()=>frRefreshOpenViews()).catch(()=>{})}catch(_){}});
const frBoot=()=>{if(document.documentElement.dataset.foamiaAiStandalone==="true")return;frEnsureTriggers();frObserveLists();setTimeout(()=>{frLoad(false).then(()=>frRefreshOpenViews()).catch(()=>{});frStartPolling()},1200)}; if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",frBoot,{once:true});else setTimeout(frBoot,0); window.__foamiaFriends={open:frOpenFriends,profile:frOpenProfile,request:frSendRequest,state:()=>FR.state}; })() 
;const At=["https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/dist/face-api.js","https://unpkg.com/@vladmandic/face-api@1.7.15/dist/face-api.js","https://unpkg.dev/@vladmandic/face-api@1.7.15/dist/face-api.js"],Nt=["https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/model/","https://unpkg.com/@vladmandic/face-api@1.7.15/model/","https://vladmandic.github.io/face-api/model/"]
;let Tt=null;function Rt(e,t=18e3){return new Promise(((n,a)=>{const o=document.createElement("script");let s=!1;const r=(e,t)=>{s||(s=!0,clearTimeout(i),o.onload=null,o.onerror=null,e?n():(o.remove(),a(t||new Error("画像チェック用ライブラリを読み込めませんでした"))))},i=setTimeout((()=>r(!1,new Error("画像チェック用ライブラリの読み込みがタイムアウトしました"))),t);o.src=e,o.async=!0,o.onload=()=>r(!0),o.onerror=()=>r(!1,new Error("画像チェック用ライブラリを読み込めませんでした: "+new URL(e).hostname)),document.head.appendChild(o)}))}async function Bt(e){let t=null;for(const n of e)try{return await Rt(n),n}catch(e){t=e}throw t||new Error("画像チェック用ライブラリを読み込めませんでした")}let fmTfWarnDepth=0,fmTfOriginalWarn=null;async function fmWithTfRegistrationWarningFilter(fn){if(!fmTfWarnDepth++){fmTfOriginalWarn=console.warn;const original=fmTfOriginalWarn;console.warn=function(...args){let message="";try{message=args.map(x=>"string"==typeof x?x:x&&"object"==typeof x?JSON.stringify(x):String(x)).join(" ")}catch{message=args.map(String).join(" ")}if(/(?:platform.{0,40}browser|browser.{0,40}platform)|(?:kernel|backend).{0,160}(?:already\s+registered|already\s+been\s+set|register)|(?:already\s+registered|already\s+been\s+set).{0,160}(?:kernel|backend)/i.test(message))return;return original.apply(console,args)}}try{return await fn()}finally{if(!--fmTfWarnDepth){console.warn=fmTfOriginalWarn;fmTfOriginalWarn=null}}}let fmFaceLastUse=0,fmFaceIdleTimer=0;
function fmScheduleFaceIdleRelease(){
 if(fmFaceIdleTimer)return;
 fmFaceIdleTimer=setInterval(()=>{
  if(!Tt||Date.now()-fmFaceLastUse<30*1000)return;
  Tt=null;
  try{if(window.faceapi&&faceapi.nets&&faceapi.nets.tinyFaceDetector&&typeof faceapi.nets.tinyFaceDetector.dispose==="function")faceapi.nets.tinyFaceDetector.dispose()}catch{}
  clearInterval(fmFaceIdleTimer);fmFaceIdleTimer=0;
 },10*1000);
}
async function Pt(){fmFaceLastUse=Date.now();fmScheduleFaceIdleRelease();return Tt||(Tt=fmWithTfRegistrationWarningFilter(async()=>{if(!await fmEnsureModelStorage(FM_FACE_GUARD_MIN_FREE_BYTES))throw new Error("サイトデータ保存が利用できないため、顔の自動検出をスキップします（画像をサーバーへ送って判定することはありません）");if(window.faceapi||await Bt(At),!window.faceapi||!faceapi.nets||!faceapi.nets.tinyFaceDetector)throw new Error("顔検出ライブラリを初期化できません");if(!window.tf&&window.faceapi.tf)window.tf=window.faceapi.tf;if(!window.tf)throw new Error("TensorFlow.js を初期化できません");try{window.tf.enableProdMode();await window.tf.ready()}catch(e){}let e=null;for(const t of Nt)try{return await faceapi.nets.tinyFaceDetector.loadFromUri(t),!0}catch(t){e=t}throw e||new Error("顔検出モデルを読み込めませんでした")}).catch((e=>{throw Tt=null,e}))),Tt}
let fmImageClassifier=null,fmImageClassifierPromise=null,fmImageClassifyUI=null;
let fmImageLastUse=0,fmImageIdleTimer=0;
function fmScheduleImageIdleRelease(){
 if(fmImageIdleTimer)return;
 fmImageIdleTimer=setInterval(async()=>{
  if(!fmImageClassifier||fmImageClassifierPromise&&Date.now()-fmImageLastUse<30*1000)return;
  if(Date.now()-fmImageLastUse<30*1000)return;
  const c=fmImageClassifier;fmImageClassifier=null;fmImageClassifierPromise=null;
  try{if(c&&typeof c.dispose==="function")await c.dispose()}catch{}
  clearInterval(fmImageIdleTimer);fmImageIdleTimer=0;
 },10*1000);
}
async function Ft(){
 fmImageLastUse=Date.now();fmScheduleImageIdleRelease();
 if(fmImageClassifier)return fmImageClassifier;
 if(fmImageClassifierPromise)return fmImageClassifierPromise;
 fmImageClassifierPromise=(async()=>{
  const model=fmGuardWorkerProxy("image-classification","onnx-community/nsfw_image_detection-ONNX","q4",info=>{
    if(info&&info.status==="progress_total"&&Number.isFinite(info.progress)&&Me&&Me.dataUrl){
     const pct=Math.max(0,Math.min(100,Number(info.progress)||0));
     a("imageReviewSummary").textContent="顔検出・モザイク処理: 続行中\n性的な不適切画像チェック: 画像モデルを取得しています… "+pct.toFixed(1)+"% (初回約56.8MB)";
     try{if(fmImageClassifyUI)fmImageClassifyUI.percent(Math.round(pct),"画像判定モデルを取得しています… (初回約56.8MB)")}catch(_e){}
    }
   });
  await model.load();
  fmImageClassifier=model;
  return model;
 })().catch(error=>{fmImageClassifierPromise=null;throw error;});
 return fmImageClassifierPromise;
}
async function qt(dataUrl){
 let image=null;
 let classifier=null;
 const stopCl=fmLoadingStart("classify");
 fmImageClassifyUI=stopCl;
 try{
  stopCl.step(1,3,"画像を前処理しています…");
  image=await new Promise((resolve,reject)=>{const el=new Image();el.onload=()=>resolve(el);el.onerror=()=>reject(new Error("画像を開けませんでした"));el.src=dataUrl;});
  const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  if(!width||!height||width*height>60000000)throw new Error("画像サイズが大きすぎます");
  const scale=Math.min(1,1600/Math.max(width,height));
  const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
  const context=canvas.getContext("2d");if(!context)throw new Error("画像Canvasを利用できません");
  context.drawImage(image,0,0,canvas.width,canvas.height);
  // 画像を選択して審査を開始した場合だけ端末内モデルを取得する。画像データは送信しない。
  stopCl.step(2,3,"判定モデルを準備しています…");
  classifier=await Ft();
  stopCl.step(3,3,"画像を判定しています…");
  const raw=await classifier(canvas,{top_k:null});
  const list=(Array.isArray(raw)?raw.flat(Infinity):[raw]).filter(x=>x&&typeof x.label==="string"&&Number.isFinite(Number(x.score)));
  const getScore=patterns=>{const item=list.find(x=>patterns.some(re=>re.test(String(x.label).trim().toLowerCase())));return item?Math.max(0,Math.min(1,Number(item.score))):null;};
  const scores={drawings:getScore([/^drawings?$/]),hentai:getScore([/^hentai$/]),neutral:getScore([/^neutral$/]),porn:getScore([/^porn$/]),sexy:getScore([/^sexy$/])};
  const missing=Object.keys(scores).filter(key=>scores[key]===null);
  if(missing.length){const nsfwItem=list.find(x=>/^nsfw$/i.test(String(x.label).trim())),normalItem=list.find(x=>/^(normal|sfw|safe)$/i.test(String(x.label).trim()));if(!nsfwItem&&!normalItem)throw new Error("画像モデルのラベルを認識できません（不足: "+missing.join(", ")+")");const nsfwBin=nsfwItem?Math.max(0,Math.min(1,Number(nsfwItem.score))):1-Math.max(0,Math.min(1,Number(normalItem.score)));return {Porn:nsfwBin,Hentai:0,Sexy:0,Neutral:1-nsfwBin,Drawing:0,NSFW:nsfwBin,Normal:1-nsfwBin,Source:"Local ONNX binary (q4)"}}
  const nsfwScore=scores.hentai+scores.porn+scores.sexy;
  return {Porn:scores.porn,Hentai:scores.hentai,Sexy:scores.sexy,Neutral:scores.neutral,Drawing:scores.drawings,NSFW:nsfwScore,Normal:scores.neutral,Source:"Local ONNX 5-class (q4)"};
 }catch(error){
  const failedClassifier=fmImageClassifier;fmImageClassifier=null;fmImageClassifierPromise=null;
  try{if(failedClassifier&&typeof failedClassifier.dispose==="function")await failedClassifier.dispose()}catch{}
  throw error;
 }finally{if(image){try{image.removeAttribute("src")}catch{}}fmImageClassifyUI=null;try{stopCl()}catch(_e){}}
}

async function fmVideoSafetyGuard(url,duration){
 const stop=fmLoadingStart("classify");
 const video=document.createElement("video");
 const block=msg=>{const e=new Error(msg);e.fmVideoGuard=true;return e;};
 try{
  video.muted=true;video.playsInline=true;video.preload="auto";video.src=url;
  try{const pp=video.play();if(pp&&pp.then)pp.then(()=>video.pause()).catch(()=>{})}catch(_e){}
  await new Promise((res,rej)=>{const to=setTimeout(()=>rej(new Error("load-timeout")),15000);video.onloadeddata=()=>{clearTimeout(to);res()};video.onerror=()=>{clearTimeout(to);rej(new Error("load"))}});
  const dur=Number.isFinite(video.duration)&&video.duration>0?video.duration:(Number(duration)||0);
  const N=8,times=[];
  for(let i=0;i<N;i++)times.push(dur>0?Math.max(0,Math.min(dur-.05,(i+.5)*dur/N)):0);
  stop.step(1,N+1,"動画の安全確認モデルを準備しています…");
  const classifier=await Ft();
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
  if(!ctx)throw new Error("canvas");
  for(let i=0;i<N;i++){
   stop.step(i+2,N+1,"動画の安全確認中… ("+(i+1)+"/"+N+")");
   if(Math.abs(video.currentTime-times[i])>.01){
    await new Promise((res,rej)=>{const to=setTimeout(()=>rej(new Error("seek-timeout")),8000);video.onseeked=()=>{clearTimeout(to);res()};video.onerror=()=>{clearTimeout(to);rej(new Error("seek"))};video.currentTime=times[i]});
   }
   const vw=video.videoWidth||320,vh=video.videoHeight||240,sc=Math.min(1,512/Math.max(vw,vh));
   canvas.width=Math.max(1,Math.round(vw*sc));canvas.height=Math.max(1,Math.round(vh*sc));
   ctx.drawImage(video,0,0,canvas.width,canvas.height);
   const raw=await classifier(canvas,{top_k:null});
   const list=(Array.isArray(raw)?raw.flat(Infinity):[raw]).filter(x=>x&&typeof x.label==="string"&&Number.isFinite(Number(x.score)));
   const pick=re=>{const it=list.find(x=>re.test(String(x.label).trim().toLowerCase()));return it?Math.max(0,Math.min(1,Number(it.score))):null};
   const p5=pick(/^porn$/),h5=pick(/^hentai$/),s5=pick(/^sexy$/),ns=pick(/^nsfw$/),nm=pick(/^(normal|sfw|safe|neutral)$/);
   let porn=0,hent=0,sexy=0;
   if(p5!==null||h5!==null||s5!==null){porn=p5||0;hent=h5||0;sexy=s5||0}
   else if(ns!==null)porn=ns;
   else if(nm!==null)porn=1-nm;
   else throw new Error("label");
   if(porn>=.6||hent>=.6||sexy>=.9)throw block("この動画には性的な内容が含まれている可能性が高いため、送信できません。");
  }
 }catch(error){
  if(error&&error.fmVideoGuard)throw error;
  try{const failed=fmImageClassifier;fmImageClassifier=null;fmImageClassifierPromise=null;if(failed&&typeof failed.dispose==="function")await failed.dispose()}catch(_e){}
  throw new Error("動画の安全確認を完了できなかったため送信できません。通信状況を確認して、もう一度お試しください。");
 }finally{try{video.removeAttribute("src");video.load()}catch(_e){}try{stop()}catch(_e){}}
}
function fmSetImageGuardPending(on){
 fmImageGuardPending=Boolean(on);
 const button=a("sendButton");
 if(button){
  if(fmImageGuardPending){if(button.dataset.fmImageGuardWasDisabled===undefined)button.dataset.fmImageGuardWasDisabled=button.disabled?"1":"0";button.disabled=true;button.setAttribute("aria-disabled","true")}
  else if(button.dataset.fmImageGuardWasDisabled!==undefined){button.disabled=button.dataset.fmImageGuardWasDisabled==="1"||Boolean(Ae)||Boolean(oe);delete button.dataset.fmImageGuardWasDisabled;button.removeAttribute("aria-disabled")}
 }
}
function fmCancelImageGuard(){if(fmImageGuardAbortController){try{fmImageGuardAbortController.abort()}catch{}fmImageGuardAbortController=null}}
function fmClearPendingImage(){pe="";he=!1;fe=[];fmImageGuardProofs=[];a("pendingImage").classList.remove("visible");a("pendingPreview").removeAttribute("src");a("pendingPreview").style.display="";a("pendingThumbs").replaceChildren();a("pendingThumbs").style.display="none"}
async function fmNormalizeSarashinaImage(dataUrl,maxChars=48000){
 return await new Promise((resolve,reject)=>{
  const image=new Image();
  image.onerror=()=>reject(new Error("画像を判定用に変換できませんでした。別の画像を選んでください。"));
  image.onload=()=>{
   try{
    const sourceW=image.naturalWidth||image.width,sourceH=image.naturalHeight||image.height;
    if(!sourceW||!sourceH||sourceW*sourceH>60000000)throw new Error("画像の解像度が大きすぎます。");
    let scale=Math.min(1,1500/Math.max(sourceW,sourceH),Math.sqrt(2304000/(sourceW*sourceH)));
    if(sourceW*sourceH<50176)scale=Math.max(scale,Math.sqrt(50176/(sourceW*sourceH)));
    let width=Math.max(1,Math.round(sourceW*scale)),height=Math.max(1,Math.round(sourceH*scale));
    if(width*height<50176){const up=Math.sqrt(50176/(width*height));width=Math.max(1,Math.round(width*up));height=Math.max(1,Math.round(height*up))}
    const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
    if(!ctx)throw new Error("画像変換を利用できません。");
    const minSide=224;
    let result="";
    for(let attempt=0;attempt<9;attempt++){
     canvas.width=width;canvas.height=height;
     ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(image,0,0,width,height);
     for(const quality of [.78,.64,.5,.38,.3]){
      const candidate=canvas.toDataURL("image/jpeg",quality);
      if(candidate&&candidate.startsWith("data:image/jpeg;")&&candidate.length<=maxChars&&width*height>=50176&&width*height<=2304000){result=candidate;break}
     }
     if(result)break;
     if(width<=minSide&&height<=minSide)break;
     const shrink=Math.min(.9,Math.sqrt(Math.max(0.5,maxChars/Math.max(maxChars+1,canvas.toDataURL("image/jpeg",.4).length))));
     const nextW=Math.max(minSide,Math.round(width*shrink)),nextH=Math.max(minSide,Math.round(height*shrink));
     if(nextW===width&&nextH===height)break;width=nextW;height=nextH;
    }
    image.removeAttribute("src");
    if(!result)throw new Error("画像を判定可能なサイズに圧縮できませんでした。より小さい画像を選んでください。");
    resolve(result);
   }catch(error){try{image.removeAttribute("src")}catch{}reject(error)}
  };
  image.src=dataUrl;
 });
}
function fmCollectPostImages(e){return e&&e.imageUrl&&/^data:image\//i.test(e.imageUrl)?[e.imageUrl]:(e&&e.meta&&e.meta.type==="images"&&Array.isArray(e.meta.images)?e.meta.images.filter(x=>typeof x==="string"&&/^data:image\//i.test(x)):[])}
function fmRestoreMultiImages(e){try{const imgs=e&&e.meta&&e.meta.type==="images"&&Array.isArray(e.meta.images)?e.meta.images:[];if(imgs.length<2||pe||fe.length)return;const tokens=Array.isArray(e.imageGuardTokens)?e.imageGuardTokens.slice(0,imgs.length):[];fe=imgs.map((dataUrl,i)=>({dataUrl,fileName:"image"+(i+1)+".jpg"}));pe=imgs[0];he=tokens.length===imgs.length;fmImageGuardProofs=tokens;const thumbs=a("pendingThumbs");thumbs.replaceChildren();imgs.forEach(src=>{const image=new Image();image.src=src;image.alt="送信に失敗した画像";thumbs.appendChild(image)});thumbs.style.display="flex";a("pendingPreview").style.display="none";a("pendingName").textContent=imgs.length+"枚の画像（送信に失敗）";a("pendingImage").classList.add("visible")}catch{}}
async function fmEnsureImageGuardPng(item){
 const dataUrl=String(item&&item.dataUrl||"");
 /* image-guardが受け付けるのはpng/jpegのみ。webp等の対象外形式は
    クライアント側でpngに変換してから送る。判定トークンは画像データに
    紐付くため、変換後のpngをそのまま投稿画像としても使う。 */
 if(/^data:image\/(?:png|jpeg);base64,/i.test(dataUrl))return;
 if(!/^data:image\//i.test(dataUrl))return;
 item.dataUrl=await new Promise((resolve,reject)=>{
  const image=new Image();
  image.onerror=()=>reject(new Error("画像を判定用に変換できませんでした。別の画像を選んでください。"));
  image.onload=()=>{
   try{
    const sourceW=image.naturalWidth||image.width,sourceH=image.naturalHeight||image.height;
    if(!sourceW||!sourceH||sourceW*sourceH>60000000)throw new Error("画像を判定用に変換できませんでした。別の画像を選んでください。");
    let scale=Math.min(1,1500/Math.max(sourceW,sourceH),Math.sqrt(2304000/(sourceW*sourceH)));
    if(sourceW*sourceH<50176)scale=Math.max(scale,Math.sqrt(50176/(sourceW*sourceH)));
    let width=Math.max(1,Math.round(sourceW*scale)),height=Math.max(1,Math.round(sourceH*scale));
    if(width*height<50176){const up=Math.sqrt(50176/(width*height));width=Math.max(1,Math.round(width*up));height=Math.max(1,Math.round(height*up))}
    const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
    if(!ctx)throw new Error("画像を判定用に変換できませんでした。別の画像を選んでください。");
    let result="";
    for(let attempt=0;attempt<9;attempt++){
     canvas.width=width;canvas.height=height;
     ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(image,0,0,width,height);
     const candidate=canvas.toDataURL("image/png");
     if(candidate&&candidate.startsWith("data:image/png;")&&candidate.length<=48000&&width*height>=50176&&width*height<=2304000){result=candidate;break}
     const shrink=Math.min(.9,Math.sqrt(Math.max(0.5,48000/Math.max(48001,candidate.length))));
     const nextW=Math.max(1,Math.round(width*shrink)),nextH=Math.max(1,Math.round(height*shrink));
     if(nextW*nextH<50176||(nextW===width&&nextH===height))break;
     width=nextW;height=nextH;
    }
    image.removeAttribute("src");
    if(!result)throw new Error("画像を判定用に変換できませんでした。別の画像を選んでください。");
    resolve(result);
   }catch(error){try{image.removeAttribute("src")}catch{}reject(error)}
  };
  image.src=dataUrl;
 });
}
/* 2026-12-16: 画像判定は「変更したときだけ」。判定済み画像はデータの
   SHA-256ハッシュ＋判定トークンをクライアントに保持し（localStorageにも
   保存して再読み込み後も使える）、同じ画像なら /__sai/image-guard を
   呼ばずに既存トークンを使う。画像が変わればハッシュが変わって再判定。
   トークンはサーバーで作者ID＋画像ハッシュに束縛され24時間有効なので、
   期限の5分前を切ったら再判定し、アカウント切替時はキャッシュを捨てる。
   サーバー側KVキャッシュはそのまま維持。 */
const fmImageGuardTokenCache=new Map();
let fmImageGuardTokenCacheLoaded=false;
function fmImageGuardTokenExpiry(token){const m=/^v1\.(\d{13})\.[a-f0-9]{64}$/i.exec(String(token||""));return m?Number(m[1]):0}
function fmLoadImageGuardTokenCache(){if(fmImageGuardTokenCacheLoaded)return;fmImageGuardTokenCacheLoaded=true;try{const raw=JSON.parse(localStorage.getItem("foamia-image-guard-tokens-v1")||"[]");if(Array.isArray(raw))for(const entry of raw){if(Array.isArray(entry)&&typeof entry[0]==="string"&&fmImageGuardTokenExpiry(entry[1])>Date.now()+300000)fmImageGuardTokenCache.set(entry[0],entry[1])}}catch{}}
function fmSaveImageGuardTokenCache(){try{const now=Date.now();const entries=[...fmImageGuardTokenCache.entries()].filter(([,token])=>fmImageGuardTokenExpiry(token)>now+300000).slice(-32);fmImageGuardTokenCache.clear();for(const [key,token] of entries)fmImageGuardTokenCache.set(key,token);localStorage.setItem("foamia-image-guard-tokens-v1",JSON.stringify(entries))}catch{}}
function fmClearImageGuardTokenCache(){fmImageGuardTokenCache.clear();fmImageGuardTokenCacheLoaded=true;try{localStorage.removeItem("foamia-image-guard-tokens-v1")}catch{}}
async function fmImageGuardCacheKey(dataUrl){try{if(!window.crypto||!crypto.subtle)return "";const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(dataUrl||"")));return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("")}catch{return ""}}
async function fmLookupImageGuardToken(dataUrl){
 fmLoadImageGuardTokenCache();
 const key=await fmImageGuardCacheKey(dataUrl);
 if(!key)return null;
 const token=fmImageGuardTokenCache.get(key);
 return token&&fmImageGuardTokenExpiry(token)>Date.now()+300000?token:null;
}
/* 9.1.9.30: このセッションで明示的にアバターを変更していない限り、
   常に senderAvatarLegacy=true を付けて送る（既存アバターは審査不要）。
   旧方式の localStorage マーカーは一度 "none" になると二度と申告されず、
   428 が出続けたため廃止した。変更したときだけ判定する。 */
let fmAvatarChangedThisSession=false;
/* 9.1.9.31: 直近にAI判定を通過したアバターのデータURL。判定トークンは
   画像ハッシュに束縛されるため、プロフィールモーダルを開き直して
   「判定済みの別画像→未選択のまま保存」という操作をすると、y（保存後の
   アイコン）とトークンの画像がズレて 428 → アイコンなし送信に落ちていた。
   モーダルを開くときにズレていればトークンを無効化する。 */
let fmAvatarJudgedDataUrl="";
function fmAvatarLegacyCheck(){return !fmAvatarChangedThisSession}
function fmAvatarLegacyClear(){fmAvatarChangedThisSession=true;try{localStorage.removeItem("foamia-avatar-legacy-v1")}catch{}}
async function fmCallSarashinaImageGuard(items,generation,options){
 for(const item of items)await fmEnsureImageGuardPng(item);
 if(generation!==Be)throw new Error("画像の選択が変更されました。");
 /* 同じ画像（同じハッシュ）で有効なトークンがあれば判定をスキップする。
    options.force はサーバーにトークンを拒否された再送時だけ使う。 */
 fmLoadImageGuardTokenCache();
 const cacheKeys=[];
 for(const item of items)cacheKeys.push(await fmImageGuardCacheKey(item.dataUrl));
 const tokens=new Array(items.length).fill(null);
 const missIndexes=[];
 items.forEach((item,index)=>{
  const key=cacheKeys[index];
  const cached=key&&!(options&&options.force)?fmImageGuardTokenCache.get(key):null;
  if(cached&&fmImageGuardTokenExpiry(cached)>Date.now()+300000)tokens[index]=cached;
  else missIndexes.push(index);
 });
 if(!missIndexes.length)return tokens;
 const fetchItems=missIndexes.map(index=>items[index]);
 const stop=fmLoadingStart("classify");
 stop.note("Sarashina 3.2v nano thinking（低）で画像を判定中…");
 const controller=new AbortController();fmImageGuardAbortController=controller;
 const heartbeat=setInterval(()=>{if(generation===Be)stop.note("Sarashina 3.2v nano thinking（低）で画像を判定中…")},15000);
 try{
  const base=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})();
  const body={clientToken:u,images:fetchItems.map(item=>({dataUrl:item.dataUrl}))};if(options&&options.force){body.force=true;try{missIndexes.forEach(index=>fmImageGuardTokenCache.delete(cacheKeys[index]));fmSaveImageGuardTokenCache()}catch{}}
  const accountApi=window.__foamiaAccountSession;
  if(accountApi&&typeof accountApi.getChatSession==="function"){
   await Promise.resolve(window.__foamiaAccountSessionReady);
   const session=await accountApi.getChatSession(u);
   if(session&&session.token)body.accountSession=session.token;
   else if(fmIsAccountSignedIn())throw new Error("Foamia Accountの認証状態を確認できません。ページを再読み込みするか、再ログインしてから画像を選び直してください。");
  }
  const timeout=setTimeout(()=>controller.abort(),120000);
  let response,data;
  try{
   /* 2026-12-16 修正: 上流(Sarashina)の一時障害(502/503/504)と通信失敗では最大3回まで自動再試行する。
    * 以前は1回の失敗で即エラーになり、添付済み画像のクリアやアバター判定の黒名単化まで起きていた。 */
   for(let attempt=1;;attempt++){
    if(attempt>1){try{stop.note("判定サービスが一時的にエラーを返したため、自動で再試行しています… ("+attempt+"/3)")}catch{}await new Promise(r=>setTimeout(r,1500*(attempt-1)))}
    try{
     response=await fetch(base.replace(/\/+$/,"")+"/__sai/image-guard",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:controller.signal,cache:"no-store"});
    }catch(fetchError){
     if(controller.signal.aborted||attempt>=3||generation!==Be)throw fetchError;
     continue
    }
    if(!response.ok&&(response.status===502||response.status===503||response.status===504)&&attempt<3&&!controller.signal.aborted&&generation===Be){try{response.body&&response.body.cancel&&response.body.cancel()}catch{}continue}
    break
   }
   data=await response.json().catch(()=>({}));
  }finally{clearTimeout(timeout)}
  if(generation!==Be)throw new Error("画像の選択が変更されました。");
  if(!response.ok||!data||data.ok!==true){const err=new Error(String(data&&data.error||"画像のAI判定に失敗しました。通信状況を確認して再試行してください。"));if(response.status===502||response.status===503||response.status===504)err.fmTransient=true;err.httpStatus=response.status;throw err}
  if(data.model!=="sarashina3.2v-nano-thinking"||data.reasoningEffort!=="low"||!Array.isArray(data.results)||data.results.length!==fetchItems.length)throw new Error("画像判定サーバーの応答を確認できませんでした。");
  const blocked=data.results.findIndex(result=>!result||typeof result.token!=="string"||!((result.decision==="allow"&&/^v1\.\d{13}\.[a-f0-9]{64}$/i.test(result.token))||(result.decision==="unverified"&&/^u1\.\d{13}\.[a-f0-9]{64}$/i.test(result.token))));
  if(data.restriction)fmShowRestrictionScreen(data.restriction);if(blocked>=0)throw new Error("画像の判定で投稿できない内容が検出されました。画像を変更して再試行してください。");
  missIndexes.forEach((itemIndex,resultIndex)=>{
   tokens[itemIndex]=data.results[resultIndex].token;
   if(cacheKeys[itemIndex]&&/^v1\./.test(String(tokens[itemIndex])))fmImageGuardTokenCache.set(cacheKeys[itemIndex],tokens[itemIndex]);
  });
  fmSaveImageGuardTokenCache();
  return tokens;
 }catch(error){
  if(controller.signal.aborted&&generation===Be)throw new Error("画像のAI判定がタイムアウトしました。通信状況を確認して再試行してください。");
  throw error;
 }finally{
  clearInterval(heartbeat);if(fmImageGuardAbortController===controller)fmImageGuardAbortController=null;
  try{stop()}catch{}
 }
}
async function fmReviewAndAttachImages(items,target,generation){
 try{
  const tokens=await fmCallSarashinaImageGuard(items,generation);
  if(generation!==Be)return;
  const __fmUnverified=tokens.some(t=>/^u1\./.test(String(t)));
  if(target==="avatar"&&__fmUnverified)throw Object.assign(new Error("画像判定サービスが一時的に利用できません。少し時間をおいてもう一度選んでください。"),{fmTransient:true});
  if(target==="avatar"){
   w=items[0].dataUrl;fmAvatarImageGuardToken=tokens[0]||null;fmAvatarJudgedDataUrl=items[0].dataUrl;fmAvatarLegacyClear();const preview=a("avatarPreview");preview.replaceChildren();const image=new Image();image.src=w;image.style.cssText="width:100%;height:100%;object-fit:cover;";preview.appendChild(image);
   gt("画像のAI判定が完了し、プロフィール画像に設定しました。");
  }else{
   fmImageGuardProofs=tokens;he=true;fe=items.length>1?items.slice():[];pe=items[0].dataUrl;
   const thumbs=a("pendingThumbs");thumbs.replaceChildren();
   if(items.length>1){items.forEach(item=>{const image=new Image();image.src=item.dataUrl;image.alt="判定済み画像";thumbs.appendChild(image)});thumbs.style.display="flex";a("pendingPreview").style.display="none";a("pendingName").textContent=`${items.length}枚の画像を添付`}
   else{thumbs.style.display="none";a("pendingPreview").style.display="";a("pendingPreview").src=pe;a("pendingName").textContent=items[0].fileName||"image.jpg"}
   a("pendingImage").classList.add("visible");gt(__fmUnverified?"画像のAI判定サービスが一時的に利用できないため、「未検証」の印付きで送信されます。":items.length>1?`${items.length}枚の画像のAI判定が完了しました。送信できます。`:"画像のAI判定が完了しました。送信できます。");
  }
 }catch(error){
  if(generation===Be){fmClearPendingImage();if(target==="avatar")gt("プロフィール画像を設定できませんでした: "+(error&&error.message||"判定エラー"));else gt("画像を添付できませんでした: "+(error&&error.message||"判定エラー"))}
 }finally{if(generation===Be)fmSetImageGuardPending(false)}
}
function Wt(e,t,n,a,o=!1,s=!1){const stopImg=fmLoadingStart("image");return new Promise(((r0,i0)=>{const r=v=>{try{stopImg()}catch(_e){}r0(v)},i=er=>{try{stopImg()}catch(_e){}i0(er)};const c=new FileReader;c.onerror=()=>i(new Error("画像を読み込めませんでした")),c.onload=()=>{
if("image/gif"===e.type&&!a&&!o&&!s&&c.result.length<=n)return void r(c.result);const l=new Image;l.onerror=()=>i(new Error("この形式の画像は送れません")),l.onload=()=>{(async()=>{
stopImg.step(1,4,"画像を読み込んでいます…");
if(!l.naturalWidth||!l.naturalHeight||l.naturalWidth*l.naturalHeight>6e7)throw new Error("画像の解像度が大きすぎます。60メガピクセル以下の画像を選択してください");let e=0,c=0,d=l.width,m=l.height;if(a){const t=Math.min(d,m);e=(d-t)/2,
c=(m-t)/2,d=t,m=t}const u=o||s?1280:t,p=Math.min(1,u/Math.max(d,m)),h=document.createElement("canvas");if(h.width=Math.max(1,Math.round(d*p)),h.height=Math.max(1,Math.round(m*p)),
h.getContext("2d").drawImage(l,e,c,d,m,0,0,h.width,h.height),stopImg.step(2,4,"リサイズと画質を調整しています…"),o||s){stopImg.step(3,4,"顔を検出しています…")
}if(o||s)try{et=await async function(e,t){await Pt();const n=await faceapi.detectAllFaces(e,new faceapi.TinyFaceDetectorOptions({inputSize:608,
scoreThreshold:.4}));if(t){const t=e.getContext("2d");n.forEach((e=>{const n=e.box,a=.25*n.width,o=.3*n.height;!function(e,t,n,a,o,s){
const r=Math.max(0,Math.floor(t)),i=Math.max(0,Math.floor(n)),c=Math.min(e.canvas.width-r,Math.ceil(a)),l=Math.min(e.canvas.height-i,Math.ceil(o));if(c<=0||l<=0)return
;const d=Math.max(1,Math.round(c/s)),m=Math.max(1,Math.round(l/s)),u=document.createElement("canvas");u.width=d,u.height=m;const p=u.getContext("2d");p.imageSmoothingEnabled=!0,
p.drawImage(e.canvas,r,i,c,l,0,0,d,m);const h=e.imageSmoothingEnabled;e.imageSmoothingEnabled=!1,e.drawImage(u,0,0,d,m,r,i,c,l),e.imageSmoothingEnabled=h
}(t,n.x-a,n.y-o,n.width+2*a,n.height+2*o,Math.max(12,Math.round(Math.max(n.width,n.height)/7)))}))}return n.length}(h,o),tt=!0}catch(e){et=0,tt=!1,console.warn("Foamia face detection unavailable:",e)}
const f=(e,t,n)=>{const o=document.createElement("canvas");if(a)o.width=e,o.height=e;else{const t=Math.min(1,e/Math.max(h.width,h.height));o.width=Math.max(1,Math.round(h.width*t)),
o.height=Math.max(1,Math.round(h.height*t))}const s=o.getContext("2d");if(!s)throw new Error("画像を圧縮するためのキャンバスを利用できません");s.imageSmoothingQuality="high",s.drawImage(h,0,0,o.width,o.height),
"image/jpeg"===t&&(s.globalCompositeOperation="destination-over",s.fillStyle="#fff",s.fillRect(0,0,o.width,o.height),s.globalCompositeOperation="source-over");const r=o.toDataURL(t,n)
;return r.startsWith("data:"+t+";")?r:""};stopImg.step(4,4,"保存上限内へ圧縮しています…");let g=null,v=Math.max(96,Math.min(t,Math.max(h.width,h.height))),y=!0;for(let e=0;e<9&&v>=96;e++){let e=1/0;const t=y?f(v,"image/jpeg",.76):"";if(t||(y=!1),
t&&(e=Math.min(e,t.length),t.length<=n)){g=t;break}if(y){const t=f(v,"image/jpeg",.42);if(t&&(e=Math.min(e,t.length),t.length<=n)){g=t;break}}else{const t=f(v,"image/jpeg",.72)
;if(t&&(e=Math.min(e,t.length),t.length<=n)){g=t;break}const a=f(v,"image/jpeg",.45);if(a&&(e=Math.min(e,a.length),a.length<=n)){g=a;break}}if(!Number.isFinite(e)||e<=0)break
;const a=.9*Math.sqrt(n/e),o=Math.floor(v*Math.max(.52,Math.min(.88,a)));v=Math.max(96,Math.min(v-1,o))}g?r(g):i(new Error("画像を保存上限内に圧縮できませんでした。別の形式へ変換するか、より小さい画像を選んでください"))})().catch(i)},
l.src=c.result},c.readAsDataURL(e)}))}/* 9.1.9.133: HEIC/HEIF・AVIF・SVGは端末内でPNG/JPEGへ変換してから判定経路（SarashinaはPNG/JPEGのみ）へ通す。変換は /app/image-convert.js を必要なときだけ遅延読み込みする（HEICデコーダもHEIC選択時のみ）。拡張子・MIME偽装対策に実バイト（マジックナンバー）も確認する。 */
const Ht=["image/jpeg","image/png","image/webp","image/gif","image/bmp"];const fmConvertibleImageTypes=["image/heic","image/heif","image/avif","image/svg+xml","image/tiff","image/x-icon","image/vnd.microsoft.icon","image/jxl","image/qoi","image/x-tga","image/x-portable-pixmap","image/vnd.adobe.photoshop","image/x-dds","image/x-pcx","image/x-xbitmap","image/x-xpixmap","image/vnd.radiance","image/vnd.wap.wbmp","image/x-sun-raster","image/x-sgi"];function zt(e){if(!e)return!1;const t=String(e.type||"").toLowerCase(),n=String(e.name||"").toLowerCase(),a=/\.(?:jpe?g|png|webp|gif|bmp|heic|heif|avif|svg|tiff?|ico|cur|jxl|qoi|tga|ppm|pgm|pbm|pam|pnm|psd|dds|pcx|xbm|xpm|hdr|wbmp|ras|sgi|rgb)$/i.test(n);return Ht.includes(t)||fmConvertibleImageTypes.includes(t)||a}
async function fmSniffImageType(file){try{const conv=await fmLoadImageConvert();return await conv.sniff(file)}catch{}try{const b=new Uint8Array(await file.slice(0,4096).arrayBuffer());if(b.length>=3&&b[0]===255&&b[1]===216&&b[2]===255)return"image/jpeg";if(b.length>=8&&b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10)return"image/png";if(b.length>=12&&b[0]===82&&b[1]===73&&b[2]===70&&b[3]===70&&b[8]===87&&b[9]===69&&b[10]===66&&b[11]===80)return"image/webp";if(b.length>=6&&b[0]===71&&b[1]===73&&b[2]===70&&b[3]===56&&(b[4]===55||b[4]===57)&&b[5]===97)return"image/gif";if(b.length>=2&&b[0]===66&&b[1]===77)return"image/bmp";if(b.length>=12&&b[4]===102&&b[5]===116&&b[6]===121&&b[7]===112){const brand=o=>String.fromCharCode(b[o]||0,b[o+1]||0,b[o+2]||0,b[o+3]||0);const brands=[brand(8)];const boxSize=(b[0]<<24)|(b[1]<<16)|(b[2]<<8)|b[3];const limit=Math.min(b.length,boxSize>0?boxSize:64);for(let i=16;i+4<=limit;i+=4)brands.push(brand(i));if(brands.some(x=>x==="avif"||x==="avis"))return"image/avif";if(brands.some(x=>["heic","heix","hevc","heim","heis","hevm","hevs","mif1","mif2","msf1","heif"].includes(x)))return"image/heic";return""}try{const text=new TextDecoder("utf-8").decode(b).replace(/^\uFEFF/,"").replace(/<\?xml[\s\S]*?\?>/g,"").replace(/<!--[\s\S]*?-->/g,"").replace(/<!DOCTYPE[^>]*(\[[\s\S]*?\])?\s*>/gi,"").trimStart();if(/^<svg[\s>]/i.test(text))return"image/svg+xml"}catch{}return""}catch{return""}}
let fmImageConvertPromise=null;function fmLoadImageConvert(){if(window.FoamiaImageConvert)return Promise.resolve(window.FoamiaImageConvert);if(!fmImageConvertPromise){fmImageConvertPromise=new Promise((resolve,reject)=>{const load=src=>new Promise((res,rej)=>{const el=document.createElement("script");el.src=src;el.async=true;el.onload=res;el.onerror=()=>{el.remove();rej(new Error("画像変換モジュールを読み込めませんでした"))};document.head.appendChild(el)});load("/app/image-convert.js").catch(()=>load("https://foamia.web.app/app/image-convert.js")).then(()=>window.FoamiaImageConvert?resolve(window.FoamiaImageConvert):reject(new Error("画像変換モジュールを読み込めませんでした"))).catch(reject)});fmImageConvertPromise.catch(()=>{fmImageConvertPromise=null})}return fmImageConvertPromise}
async function fmConvertImageIfNeeded(file){const type=await fmSniffImageType(file);if(!fmConvertibleImageTypes.includes(type))return file;const conv=await fmLoadImageConvert();const converted=await conv.convertIfNeeded(file);if(!["image/png","image/jpeg"].includes(await fmSniffImageType(converted)))throw new Error("画像を変換できませんでした");return converted}async function Gt(file){
 if(!file)return;
 const sniffedType=await fmSniffImageType(file);
 if(!zt(file)||!(Ht.includes(sniffedType)||fmConvertibleImageTypes.includes(sniffedType)))return void gt(T_("imgFormatLong"));
 if(file.size>15728640)return void gt(T_("imageTooLarge"));
 fmCancelImageGuard();const generation=++Be;fmClearPendingImage();fmSetImageGuardPending(true);
 try{
  gt(T_("imageProcessing"));et=0;tt=true;
  const converted=await fmConvertImageIfNeeded(file);if(generation!==Be)return;
  const compressed=await Wt(converted,1024,48000,false,x.faceBlur,true);if(generation!==Be)return;
  const dataUrl=await fmNormalizeSarashinaImage(compressed,48000);if(generation!==Be)return;
  await fmReviewAndAttachImages([{dataUrl,fileName:converted.name||file.name||"image.jpg"}],"chat",generation);
 }catch(error){if(generation===Be){fmClearPendingImage();fmSetImageGuardPending(false);gt("画像を準備できませんでした: "+(error&&error.message||"変換エラー"))}}
}
function Vt(e,t,n){if(!n)return void e.appendChild(document.createTextNode(t));const a=t.toLowerCase(),o=n.toLowerCase();let s,r=0;for(;-1!==(s=a.indexOf(o,r));){
s>r&&e.appendChild(document.createTextNode(t.slice(r,s)));const n=document.createElement("mark");n.textContent=t.slice(s,s+o.length),e.appendChild(n),r=s+o.length}
r<t.length&&e.appendChild(document.createTextNode(t.slice(r)))}function fmUrlRe(){return "https?:\\/\\/[A-Za-z0-9\\-._~:/?#\\[\\]@!$&()*+,;=%]+"}
function fmTrimUrl(u){let tail="";while(u.length>8){const c=u.slice(-1);if(/[.,;:!?'*。、！？：；」』】〉》…]/.test(c)){tail=c+tail;u=u.slice(0,-1);continue}if(c===")"&&(u.match(/\)/g)||[]).length>(u.match(/\(/g)||[]).length){tail=c+tail;u=u.slice(0,-1);continue}if(c==="]"&&(u.match(/\]/g)||[]).length>(u.match(/\[/g)||[]).length){tail=c+tail;u=u.slice(0,-1);continue}break}return [u,tail]}
function fmKnownNames(){const s=new Set(["everyone","all"]);try{v&&s.add(String(v));(O||[]).forEach(u=>u&&u.name&&s.add(String(u.name)));U.forEach(m=>m&&m.senderName&&s.add(String(m.senderName)))}catch{}return [...s].filter(n=>n&&n.length<=20).sort((p,q)=>q.length-p.length)}
function fmMentionsMe(text){const body=String(text||"");if(/@(?:everyone|all)(?![A-Za-z0-9_])/i.test(body))return true;const me=String(v||"").trim();if(!me)return false;const low=body.toLowerCase(),meL=me.toLowerCase(),known=fmKnownNames().filter(n=>n.length>me.length&&n.toLowerCase().startsWith(meL));let i=-1;while((i=low.indexOf("@",i+1))>=0){const rest=low.slice(i+1);if(!rest.startsWith(meL))continue;const nx=body.charAt(i+1+me.length);if(/[A-Za-z0-9_]$/.test(me)&&/[A-Za-z0-9_]/.test(nx))continue;if(known.some(n=>rest.startsWith(n.toLowerCase())))continue;return true}return false}
function Jt(e,t,n){
const a=new RegExp("(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|\\*[^*\\n]+\\*|~~[^~\\n]+~~|==[^=\\n]+==|\\|\\|[^|\\n]+\\|\\||\\uFF5C[^\\u300A\\n]+\\u300A[^\\u300B\\n]+\\u300B|#[0-9a-fA-F]{6}\\b|@[^\\s@]{1,20}|"+fmUrlRe()+")","g")
;let o,s=0;for(;null!==(o=a.exec(t));){o.index>s&&Vt(e,t.slice(s,o.index),n);const r=o[0];if(r.startsWith("`")){const t=document.createElement("code");Vt(t,r.slice(1,-1),n),e.appendChild(t)
}else if(r.startsWith("**")){const t=document.createElement("strong");Vt(t,r.slice(2,-2),n),e.appendChild(t)}else if(r.startsWith("*")){const t=document.createElement("em");Vt(t,r.slice(1,-1),n),
e.appendChild(t)}else if(r.startsWith("~~")){const t=document.createElement("s");Vt(t,r.slice(2,-2),n),e.appendChild(t)}else if(r.startsWith("||")){const t=document.createElement("span")
;t.className="spoiler",Vt(t,r.slice(2,-2),n),e.appendChild(t)}else if(r.startsWith("==")){const t=document.createElement("mark");t.className="md-mark",Vt(t,r.slice(2,-2),n),e.appendChild(t)
}else if(65372===r.charCodeAt(0)&&r.indexOf("《")>=0){const t=r.match(new RegExp("^\\uFF5C([^\\u300A]+)\\u300A([^\\u300B]+)\\u300B$"));if(t){const n=document.createElement("ruby");n.textContent=t[1]
;const a=document.createElement("rt");a.textContent=t[2],n.appendChild(a),e.appendChild(n)}else Vt(e,r,n)}else if(/^#[0-9a-fA-F]{6}$/.test(r)){const t=document.createElement("span")
;t.className="color-swatch",t.style.background=r,e.appendChild(t),Vt(e,r,n)}else if(r.startsWith("@")){let mt=r;const body=r.slice(1),kn=fmKnownNames().find(nm=>body.toLowerCase().startsWith(nm.toLowerCase()));if(kn&&kn.length<body.length){mt=r.slice(0,kn.length+1);a.lastIndex-=r.length-mt.length}const t=document.createElement("span");t.className="mention-tag",t.textContent=mt,e.appendChild(t)}else{const[ur,tl]=fmTrimUrl(r);tl&&(a.lastIndex-=tl.length);const t=document.createElement("a");t.href=ur,t.target="_blank",t.rel="noopener noreferrer",Vt(t,ur,n),e.appendChild(t)}s=a.lastIndex}s<t.length&&Vt(e,t.slice(s),n)}function fmYouTubeParse(raw){let u;try{u=new URL(raw)}catch{return null}if(u.protocol!=="https:"&&u.protocol!=="http:")return null;const h=u.hostname.toLowerCase();let id="",shorts=false;
if(h==="youtu.be")id=u.pathname.replace(/^\//,"").split("/")[0];
else if(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"].includes(h)){
 if(u.pathname==="/watch")id=u.searchParams.get("v")||"";
 else{const m=/^\/(shorts|live|embed|v)\/([A-Za-z0-9_-]{6,32})/.exec(u.pathname);if(m){shorts=m[1]==="shorts";id=m[2]}}
}else return null;
if(!/^[A-Za-z0-9_-]{6,32}$/.test(id))return null;
let start=0;const tp=u.searchParams.get("t")||u.searchParams.get("start")||"";const tm=/^(?:(\d+)h)?(?:(\d+)m)?(\d+)s?$/.exec(tp);if(tm)start=(+tm[1]||0)*3600+(+tm[2]||0)*60+(+tm[3]||0);
return{id,start,shorts}}
function fmAppendYouTubeEmbeds(box,text,skip){if(!text)return;try{
const plain=String(text).replace(/```[\s\S]*?```/g," ").replace(/`[^`\n]+`/g," ");
const urls=plain.match(new RegExp(fmUrlRe(),"g"))||[];const seen=new Set();let count=0;
/* 9.1.9.146: チャット本文に貼ったApple MusicのMV URLも公式embedで表示する
   （従来はリンクだけだった）。リアクション等の再描画(skip)では既存iframeを
   作り直さず、本文編集でMVが変わったときだけ差し替える。 */
const mvUrls=[];const mvSeen=new Set();
for(const raw of urls){if(mvUrls.length>=2)break;const am=fmAppleEmbedUrl(fmTrimUrl(raw)[0]);if(!am||!/\/music-video\//.test(am)||mvSeen.has(am))continue;mvSeen.add(am);mvUrls.push(am)}
const oldMv=Array.from(box.querySelectorAll(".fm-text-am-mv"));
const oldSrc=oldMv.map(el=>el.dataset.src||"");
if(oldSrc.join("\n")!==mvUrls.join("\n")){
  oldMv.forEach(el=>el.remove());
  const row=box.querySelector(".reactions-row");
  for(const am of mvUrls){
    const wrap=document.createElement("div");wrap.className="chat-embed-box fm-text-am-mv";wrap.dataset.src=am;
    wrap.style.cssText="width:min(480px,100%);margin-top:8px";
    wrap.appendChild(fmAmEmbedFrame(am,{card:{url:am},aspect:true}));
    if(row)box.insertBefore(wrap,row);else box.appendChild(wrap);
  }
}
if(skip)return;
for(const raw of urls){if(count>=3)break;const yt=fmYouTubeParse(fmTrimUrl(raw)[0]);if(!yt||seen.has(yt.id))continue;seen.add(yt.id);count++;
const wrap=document.createElement("div");wrap.className="chat-embed-box is-youtube";
wrap.style.cssText="position:relative;width:min("+(yt.shorts?"270px,calc(70vw/var(--fm-zoom,1))":"480px,100%")+");aspect-ratio:"+(yt.shorts?"9 / 16":"16 / 9")+";margin-top:8px;border-radius:14px;overflow:hidden;background:#000";
const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-label","YouTube動画を再生");btn.title="YouTube動画を再生";
btn.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:#000;cursor:pointer";
const img=document.createElement("img");img.src="https://i.ytimg.com/vi/"+yt.id+"/hqdefault.jpg";img.alt="";img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";
img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";
const play=document.createElement("span");play.setAttribute("aria-hidden","true");
play.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:44px;border-radius:12px;background:rgba(255,0,0,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,.35)";
play.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const badge=document.createElement("span");badge.textContent="YouTube";badge.setAttribute("aria-hidden","true");
badge.style.cssText="position:absolute;left:10px;bottom:10px;padding:3px 8px;border-radius:999px;background:rgba(0,0,0,.65);color:#fff;font-size:11px;font-weight:700";
btn.append(img,play,badge);
btn.addEventListener("click",()=>{const fr=document.createElement("iframe");
fr.src="https://www.youtube-nocookie.com/embed/"+yt.id+"?autoplay=1&rel=0"+(yt.start?"&start="+yt.start:"");
fr.title="YouTube動画プレーヤー";fr.loading="lazy";fr.referrerPolicy="strict-origin-when-cross-origin";fr.allowFullscreen=true;
fr.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
fr.sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation";
fr.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0";wrap.replaceChildren(fr)});
wrap.appendChild(btn);box.appendChild(wrap)}
}catch(e){}}
function Kt(e,t,n){
e.replaceChildren();let a=t;A.length&&A.forEach((e=>{e&&a.toLowerCase().includes(e.toLowerCase())&&(a="[設定により隠されたメッセージ]")})),a.split(/(```[\s\S]*?```)/g).forEach((t=>{
if(t.startsWith("```")&&t.endsWith("```")&&t.length>=6){const a=document.createElement("div");a.className="pre-wrap";const o=document.createElement("pre");Vt(o,t.slice(3,-3).replace(/^\n/,""),n)
;const s=document.createElement("button");s.type="button",s.className="pre-copy",s.textContent="コピー",a.append(o,s),e.appendChild(a)}else t&&t.split("\n").forEach(((t,a,o)=>{if(/^#{1,3}\s+/.test(t)){
const a=t.match(/^(#{1,3})/)[1].length,o=document.createElement("div");o.className="md-h md-h"+a,Jt(o,t.slice(a).trim(),n),e.appendChild(o)}else if(t.startsWith("> ")){
const a=document.createElement("div");a.className="blockquote",Jt(a,t.slice(2),n),e.appendChild(a)}else{const s=document.createElement("span");s.className="msg-text",Jt(s,t+(a<o.length-1?"\n":""),n),
e.appendChild(s)}}))}))}function Zt(e){const t=Number(e)||Date.now(),n=new Date(t);if("rel"===x.timeFmt){const e=Math.max(0,Math.floor((Date.now()-t)/1e3));if(e<60)return`${e}秒前`
;if(e<3600)return`${Math.floor(e/60)}分前`;if(e<86400)return`${Math.floor(e/3600)}時間前`}return`${n.getHours()}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`}
const Xt=e=>{const t=new Date(Number(e)||Date.now());return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`},Qt=e=>{const t=Xt(e);if(t===Xt(Date.now()))return T_("today")
;if(t===Xt(Date.now()-864e5))return T_("yesterday");const n=new Date(Number(e));return`${n.getMonth()+1}月${n.getDate()}日(${["日","月","火","水","木","金","土"][n.getDay()]})`};function Yt(e,t,n=!1){
/* 9.1.9.147: ログイン中＋設定オンなら本人の取り消し跡は完全非表示（システム削除は表示） */
if(t&&t.deleted&&t.deleteKind!=="system"&&x.hideRetracted&&typeof fmIsAccountSignedIn==="function"&&fmIsAccountSignedIn()){e.style.display="none";return}e.style.display="";
const a=n||nt(t),o=e.querySelector(".bubble-wrap");
/* 9.1.9.136: embed/カードが変わっていない再描画（リアクション・編集・お気に入り等）では
   iframeを作り直さず、本文・リアクションだけ差し替える。
   9.1.9.138: 差し替え後も送信状態（送信中・送信待ち・失敗）・フッター・操作ボタンは
   通常経路と同じ処理で描き直す（従来はreturnで抜けて「送信中…」が残り、再送ボタン・
   お気に入り表示・返信数が更新されなかった）。サーバーが付けるguard系の判定情報は
   見た目に関係しないため比較から外し、投稿確定時にiframeを作り直さない。 */
let fmFast=!1;
try{
  let sig=t&&!t.deleted&&t.meta&&(t.meta.type==="card"||t.meta.type==="embed")?JSON.stringify(t.meta,(k,v)=>/^guard/.test(k)?void 0:v):"";
  /* 9.1.9.146: 本文MV URLの公式embedも、リアクション等の再描画で作り直さない */
  if(!sig&&t&&!t.deleted&&t.text){const plain=String(t.text).replace(/```[\s\S]*?```/g," ").replace(/`[^`\n]+`/g," ");const mv=[];for(const raw of plain.match(new RegExp(fmUrlRe(),"g"))||[]){const am=fmAppleEmbedUrl(fmTrimUrl(raw)[0]);if(am&&/\/music-video\//.test(am)&&!mv.includes(am))mv.push(am);if(mv.length>=2)break}if(mv.length)sig="textmv:"+mv.join("\n")}
  const prevSig=e.dataset.fmEmbedSig;e.dataset.fmEmbedSig=sig;
  if(sig&&prevSig===sig&&(o.querySelector("iframe")||o.querySelector(".fm-am-back"))){
    const bubble=o.querySelector(".bubble");
    if(bubble){
      let body=bubble.querySelector(".msg-body");
      if(t.text){if(!body){body=document.createElement("div");body.className="msg-body";const row=bubble.querySelector(".reactions-row");row?bubble.insertBefore(body,row):bubble.appendChild(body)}Kt(body,t.text,me);fmAppendYouTubeEmbeds(bubble,t.text,true)}
      else if(body)body.remove();
      const oldRow=bubble.querySelector(".reactions-row");if(oldRow)oldRow.remove();
      const rn=t.reactions||{},rk=Object.keys(rn).filter(k=>Array.isArray(rn[k])&&rn[k].length);
      if(rk.length){const row=document.createElement("div");row.className="reactions-row";rk.forEach(k=>{const b=document.createElement("button");b.type="button";b.className="reaction-chip"+(rn[k].includes(f)?" mine":"");b.dataset.act="react";b.dataset.emoji=k;b.textContent=`${k} ${rn[k].length}`;row.appendChild(b)});bubble.appendChild(row)}
      fmFast=!0;
    }
  }
}catch(_e){fmFast=!1}
const s=t.meta&&t.meta.type;if(!fmFast){o.replaceChildren()
;const c=document.createElement("div"),l=!t.deleted&&!t.imageUrl&&"poll"!==s&&"action"!==s&&"embed"!==s&&"images"!==s&&!t.replyToId&&t.text&&function(e){
const t=String(e||"").trim();if(!t||t.length>32)return!1;try{
return/^(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*|\p{Emoji_Presentation})(?:\s*(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*|\p{Emoji_Presentation})){0,3}$/u.test(t)
}catch(e){return!1}}(t.text);if(c.className="bubble"+(t.deleted?" is-deleted":"")+("action"===s?" is-action":"")+(l?" is-emoji-only":"")+("announce"===s?" is-announce":""),
e.classList.remove("mentioned"),t.deleted)c.textContent=t.deleteKind==="system"?T_("msgSystemDeleted"):T_("msgRetracted"),o.appendChild(c);else{if(t.replyToId){const e=document.createElement("button");e.type="button",e.className="reply-quote",
e.dataset.act="jump",e.dataset.target=t.replyToId;const n=document.createElement("span");n.className="reply-quote-sender",n.style.display="inline-flex",n.style.alignItems="center",n.style.gap="4px",n.append(fmSvg("reply",13),document.createTextNode(" "+(t.replySender||"ゲスト")))
;const a=document.createElement("span");a.className="reply-quote-text",a.textContent=t.replyText||"",e.append(n,a),c.appendChild(e)}if(t.imageUrl&&at(t.imageUrl)){const e=document.createElement("img")
;e.className="chat-img",e.alt="画像",e.onerror=()=>{e.replaceWith(Object.assign(document.createElement("span"),{textContent:"画像を読み込めませんでした",className:"chat-img-failed"}))},e.src=t.imageUrl,e.loading="lazy",e.decoding="async",e.dataset.act="zoom",c.appendChild(e)}if("images"===s&&t.meta&&Array.isArray(t.meta.images)){
const e=document.createElement("div");e.className="chat-img-grid",t.meta.images.forEach((t=>{if(at(t)){const n=document.createElement("img");n.className="chat-img",n.alt="画像",n.onerror=()=>{n.replaceWith(Object.assign(document.createElement("span"),{textContent:"画像を読み込めませんでした",className:"chat-img-failed"}))},n.src=t,n.loading="lazy",
n.decoding="async",n.dataset.act="zoom",e.appendChild(n)}})),e.children.length&&c.appendChild(e)}if("poll"===s&&Array.isArray(t.meta.options)){const e=document.createElement("div");e.className="card-box";const n=document.createElement("div");n.className="card-title";n.textContent=t.meta.question;e.appendChild(n);
const deadline=Number(t.meta.deadlineAt)||0,closed=deadline>0&&Date.now()>=deadline,hidden=!!t.meta.hideResultsUntilEnd&&deadline>0&&!closed;
const info=document.createElement("div");info.className="poll-meta";info.style.cssText="font-size:10.5px;color:var(--muted);margin:4px 0 9px;";info.textContent=(t.meta.multiSelect?"複数選択":"1つ選択")+" · "+(t.meta.anonymous!==false?"匿名":"記名")+(deadline?(closed?" · 締切済み":" · 締切 "+new Date(deadline).toLocaleString()):"");e.appendChild(info);
if(hidden){const note=document.createElement("div");note.className="poll-hidden-note";note.style.cssText="font-size:11px;color:var(--muted);padding:7px 9px;background:var(--surface-sub);border-radius:8px;margin-bottom:8px;";note.textContent="結果は締切後に公開されます。";e.appendChild(note)}
const total=t.meta.options.reduce((sum,opt)=>sum+(opt&&typeof opt==="object"&&Array.isArray(opt.votes)?opt.votes.length:0),0);t.meta.options.forEach((rawOpt,idx)=>{const optText=typeof rawOpt==="string"?rawOpt:String(rawOpt&&rawOpt.text||"");const votes=rawOpt&&typeof rawOpt==="object"&&Array.isArray(rawOpt.votes)?rawOpt.votes.filter(v=>typeof v==="string"):[],pct=total?Math.round(votes.length/total*100):0,btn=document.createElement("button");btn.type="button";btn.className="poll-opt"+(votes.includes(f)?" voted":"");btn.dataset.act="vote";btn.dataset.idx=String(idx);btn.disabled=closed;const bar=document.createElement("div");bar.className="poll-bar";bar.style.width=hidden?"0%":pct+"%";const label=document.createElement("span");label.className="poll-lbl";label.textContent=optText;btn.append(bar,label);if(!hidden){const count=document.createElement("span");count.className="poll-pct";count.textContent=`${votes.length}票 (${pct}%)`;btn.appendChild(count)}e.appendChild(btn)});c.appendChild(e);
if(deadline> Date.now()){if(e._pollDeadlineTimer)clearTimeout(e._pollDeadlineTimer);e._pollDeadlineTimer=setTimeout(()=>{if(e.isConnected)Yt(e,t,n)},Math.min(2147483000,deadline-Date.now()+100))}}
if("card"===s&&t.meta&&t.meta.card)try{const e=document.createElement("div");e.className="chat-embed-box is-card-wrap",e.style.width="min(360px,calc(82vw/var(--fm-zoom,1)))",e.appendChild(embCard(t.meta)),c.appendChild(e)}catch(e){}if("embed"===s&&t.meta&&"string"==typeof t.meta.src&&/^https:\/\/[^\s<>"]+$/i.test(t.meta.src))try{
const e=new URL(t.meta.src),n=e.hostname.toLowerCase(),a=e.pathname,o=("www.youtube.com"===n||"youtube.com"===n||"www.youtube-nocookie.com"===n||"youtube-nocookie.com"===n)&&/^\/embed\/[a-zA-Z0-9_-]+/.test(a),amHost="embed.music.apple.com"===n,s=amHost&&!!fmAppleEmbedUrl(e.href),sp=fmSpotifyEmbedUrl(e.href),r=document.createElement("div")
;r.className="chat-embed-box";/* 9.1.9.138: 公式embedのURL判定(fmAppleEmbedUrl)に通らないApple Music URL（検索・ラジオ等）は
   iframeにせずリンクだけ出す。旧版・他クライアント経由の投稿でも任意ページを埋め込まない。 */
if(amHost&&(!s||/\/artist\//.test(a))){r.className="chat-embed-box is-card-wrap";r.appendChild(embMusicCard({url:e.href,musicType:/\/artist\//.test(a)?"artist":"song"}));c.appendChild(r);throw 0}
const i=()=>{r.replaceChildren();/* 9.1.9.133: 独自ヘッダーは付けず公式プレイヤーのみ表示。9.1.9.144: Apple Musicは取得失敗時に背面のエラー表示が見える */if(sp){r.appendChild(fmSpotifyFrame(sp,t.meta.height));return}if(s){const amDef=/[?&]i=/.test(e.search)?175:/\/(album|playlist)\//.test(a)?450:175,amMv=/\/music-video\//.test(a);r.appendChild(fmAmEmbedFrame(e.href,{card:{url:e.href},aspect:amMv,height:Math.max(amDef,t.meta.height>=120&&t.meta.height<=500?t.meta.height:0)}));return}const fr=document.createElement("iframe");fr.src=e.href,fr.loading="lazy",fr.referrerPolicy=o?"strict-origin-when-cross-origin":s?"strict-origin-when-cross-origin":"no-referrer",fr.allowFullscreen=!0,
fr.allow=o?"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen":s?"autoplay *; encrypted-media *; fullscreen *; clipboard-write":"autoplay; encrypted-media; picture-in-picture; fullscreen",fr.sandbox=s?"allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation":"allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation",
s&&(fr.style.background="transparent");
const amDef=/[?&]i=/.test(e.search)?175:/\/(album|playlist)\//.test(a)?450:175,amMv=s&&/\/music-video\//.test(a);
o||amMv?fr.style.aspectRatio="16 / 9":fr.style.height=(s?Math.max(amDef,t.meta.height>=120&&t.meta.height<=500?t.meta.height:0):t.meta.height>=120&&t.meta.height<=500?t.meta.height:220)+"px",r.appendChild(fr)};if(o||s||sp)i();else{const e=document.createElement("div")
;e.className="chat-embed-gate";const t=document.createElement("div");t.className="chat-embed-gate-title",t.textContent=T_("embedGateTitle");const a=document.createElement("div")
;a.className="chat-embed-gate-desc",a.textContent=T_("embedGateDesc");const o=document.createElement("div");o.className="chat-embed-gate-host",o.textContent=T_("embedGateHost")+n
;const s=document.createElement("button");s.type="button",s.className="chat-embed-gate-btn",s.textContent=T_("embedGateBtn"),s.addEventListener("click",i),e.append(t,a,o,s),r.appendChild(e)}c.appendChild(r)
}catch(e){}if(window.FOR314_ON===!0&&"for314"===s&&t.meta&&"string"==typeof t.meta.url&&/^https:\/\/(?:[a-z0-9-]+\.)*for314\.com(?:[\/?#]|$)/i.test(t.meta.url))try{F314.card(c,t.meta.url)}catch(e){}if("video"===s&&t.meta&&(t.meta.videoId||t.videoUrl))try{if(t.videoUrl){const box=document.createElement("div");box.className="chat-embed-box";const gate=document.createElement("div");gate.className="chat-embed-gate";const title=document.createElement("div");title.className="chat-embed-gate-title";title.append(fmSvg("video",18),document.createTextNode(` 動画 · ${t.meta.duration||0}秒 · ${((t.meta.sizeBytes||0)/1048576).toFixed(2)}MB`));const desc=document.createElement("div");desc.className="chat-embed-gate-desc";desc.textContent="メモリ節約のため、押したときに読み込みます。投稿は通常48時間で削除されます（最大72時間）。";const button=document.createElement("button");button.type="button";button.className="chat-embed-gate-btn";button.textContent="動画を再生";button.addEventListener("click",()=>{const vd=document.createElement("video");vd.controls=!0,vd.playsInline=!0,vd.preload="metadata",vd.style.cssText="width:100%;max-height:320px;display:block;background:#000;";vd.onerror=()=>{box.replaceChildren();const m=document.createElement("div");m.className="muted";m.style.fontSize="12px";m.textContent="動画を読み込めませんでした。時間をおいて再度お試しください";box.appendChild(m)};vd.src=t.videoUrl;box.replaceChildren(vd);vd.play().catch(()=>{})});gate.append(title,desc,button);box.appendChild(gate);c.appendChild(box)}else{const box=document.createElement("div");box.className="chat-embed-box";const gate=document.createElement("div");gate.className="chat-embed-gate";const title=document.createElement("div");title.className="chat-embed-gate-title";title.append(fmSvg("video",18),document.createTextNode(` P2P動画 · ${t.meta.duration||0}秒 · ${((t.meta.sizeBytes||0)/1048576).toFixed(2)}MB`));const desc=document.createElement("div");desc.className="chat-embed-gate-desc";const button=document.createElement("button");button.type="button";button.className="chat-embed-gate-btn";const updateGate=()=>{const url=P2P.getMediaUrl(t.meta.videoId);if(!url){desc.textContent="この端末では未受信です。送信者に再共有を依頼してください（サーバー保存なし）。";button.textContent="未受信";button.disabled=true;return}desc.textContent="この端末のメモリ上に受信した動画です。ページを閉じると再生できなくなります。";button.textContent="動画を再生";button.disabled=false};updateGate();button.addEventListener("click",()=>{const url=P2P.getMediaUrl(t.meta.videoId);if(!url)return;box.replaceChildren();const video=document.createElement("video");video.preload="metadata";video.controls=true;video.playsInline=true;video.style.cssText="width:100%;max-height:320px;display:block;background:#000;";video.onerror=()=>{box.replaceChildren();const m=document.createElement("div");m.className="muted";m.style.fontSize="12px";m.textContent="動画を読み込めませんでした。時間をおいて再度お試しください";box.appendChild(m)};video.src=url;box.appendChild(video)});gate.append(title,desc,button);box.appendChild(gate);c.appendChild(box)}}catch(e){}

if(t.text){
const n=document.createElement("div");n.className="msg-body",Kt(n,t.text,me),c.appendChild(n),fmAppendYouTubeEmbeds(c,t.text,"embed"===s&&t.meta&&"string"==typeof t.meta.src&&/youtube/.test(t.meta.src)),!fmMentionsMe(t.text)||a||e.classList.add("mentioned")}o.appendChild(c)
;const n=t.reactions||{},r=Object.keys(n).filter((e=>Array.isArray(n[e])&&n[e].length));if(r.length){const e=document.createElement("div");e.className="reactions-row",r.forEach((t=>{
const a=n[t],o=document.createElement("button");o.type="button",o.className="reaction-chip"+(a.includes(f)?" mine":""),o.dataset.act="react",o.dataset.emoji=t,o.textContent=`${t} ${a.length}`,
e.appendChild(o)})),o.appendChild(e)}}}const isPending=Boolean(t._pending),isFailed=Boolean(t._failed),isOpt=Boolean((n||t._optimistic)&&!isFailed);e.classList.toggle("optimistic",isOpt);e.classList.toggle("pending-outbox",isPending);e.classList.toggle("send-failed",isFailed);e.classList.toggle("p2p-pending",Boolean(t._p2pPending));const ftr=e.querySelector(".msg-footer");if(ftr){ftr.replaceChildren();const ftxt=isFailed?("送信に失敗しました: "+(t._failReason||"再送または復元できます")):isPending?"送信待ち（自動再送中）":isOpt?"送信中…":(Zt(t.timestamp)+(t.editedAt&&!t.deleted?" (編集済)":""));ftr.appendChild(document.createTextNode(ftxt));if(isFailed){const row=document.createElement("div");row.className="msg-fail-actions";const bRetry=document.createElement("button");bRetry.type="button";bRetry.className="msg-fail-btn retry";bRetry.dataset.act="retryOutbox";bRetry.textContent="再送";const bRest=document.createElement("button");bRest.type="button";bRest.className="msg-fail-btn";bRest.dataset.act="restoreOutbox";bRest.textContent="入力欄へ復元";const bDel=document.createElement("button");bDel.type="button";bDel.className="msg-fail-btn del";bDel.dataset.act="deleteOutbox";bDel.textContent="削除";row.append(bRetry,bRest,bDel);ftr.appendChild(row)}else if(isPending){const bDel=document.createElement("button");bDel.type="button";bDel.className="msg-fail-btn del";bDel.style.marginLeft="6px";bDel.dataset.act="deleteOutbox";bDel.textContent="取消";ftr.appendChild(bDel)}if(t._p2pPending){const b=document.createElement("span");b.className="msg-badge p2p-pending";b.textContent="仮表示・確認中";ftr.appendChild(b)}if(t.meta&&"ai"===t.meta.type&&!t.deleted){const b=document.createElement("span");b.className="msg-badge ai-badge";b.title="FoamSparkの回答を共有"+(t.meta.model?("（"+t.meta.model+"）"):"");b.textContent="FoamSpark";ftr.appendChild(b)}if(t.meta&&t.meta.guardUnverified===!0&&t.meta.guardFlow===!0&&!t.deleted){const b=document.createElement("span");b.className="msg-badge guard-unverified";b.title="モデルガードの検証を完了できませんでした";b.textContent="未検証";ftr.appendChild(b)}}const d=e.querySelector(".msg-actions")
;if(d.replaceChildren(),!t.deleted&&!n){const e=(e,t,n,a="")=>{const o=document.createElement("button");o.type="button",o.className="act-btn"+(a?" "+a:""),o.title=t,o.dataset.act=n,
o.classList.add(((e,f)=>{const k="fm-i-"+e+(f?"-f":""),m=window.__fmIconCss||(window.__fmIconCss=new Set);if(!m.has(k)){m.add(k);const g=(function(e,t=!1){const n=document.createElementNS(r,"svg");return n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill",t?"currentColor":"none"),
n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.style.pointerEvents="none",
(i[e]||[]).forEach((([e,t])=>{const a=document.createElementNS(r,e);for(const e in t)a.setAttribute(e,t[e]);n.appendChild(a)})),n})(e,f);g.setAttribute("xmlns",r);g.setAttribute("stroke","#000");f&&g.setAttribute("fill","#000");const st=document.createElement("style");st.textContent=`.act-btn.${k}{--fm-ico:url("data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(g))}")}`;document.head.appendChild(st)}return k})(e,"starred"===a),"fm-ico"),d.appendChild(o)};e("smile","リアクション","openReact"),
e("reply","返信する","reply"),(()=>{const count=fmReplyCount(t.id);e("thread",count?`${count}件の返信`:"返信スレッドを開く","thread");const btn=d.lastElementChild;if(btn&&count){btn.classList.add("thread-has-replies");const badge=document.createElement("span");badge.className="thread-count";badge.textContent=String(count);btn.appendChild(badge)}})(),e("star","お気に入り","fav",L.some((e=>e.id===t.id))?"starred":""),t.text&&(e("copy","コピー","copy"),e("speak","読み上げる","speak")),
e("pin","上に固定する","pin"),e("clock","リマインド設定","remind"),a||(e("flag","運営に通報","report","danger"),e("eyeOff","このユーザーを非表示","hideAuthor")),a&&(t.text&&"poll"!==s&&e("edit","直す","edit"),
e("trash","取り消す","delete","danger"))}ln(e,t)}let en=0;function tn(){const l=a("messages"),e=a("messagesInner"),all=Array.from(e.querySelectorAll("article.message")),t=all.filter(el=>!el.classList.contains("optimistic")&&!el.classList.contains("pending-outbox")&&!el.classList.contains("send-failed")&&!el.classList.contains("p2p-pending"));if(t.length>300){const n=t.length-300,beforeH=l?l.scrollHeight:0,keepPos=l&&!fmIsAtBottom();for(let i=0;i<n;i++){
const ts=Number(t[i].dataset.ts)||0;ts>Xe&&(Xe=ts),t[i].dataset.id&&fmPrunedIds.add(t[i].dataset.id),fmPrunedIds.size>2000&&fmPrunedIds.delete(fmPrunedIds.values().next().value),t[i].querySelectorAll("img").forEach((im=>im.removeAttribute("src"))),t[i].querySelectorAll("video").forEach((vd=>{try{vd.pause()}catch(e){}vd.removeAttribute("src");try{vd.load()}catch(e){}})),t[i].remove()}
for(;e.firstElementChild&&e.firstElementChild.classList.contains("date-divider")&&(!e.firstElementChild.nextElementSibling||e.firstElementChild.nextElementSibling.classList.contains("date-divider"));)e.firstElementChild.remove();
if(keepPos&&l){const diff=beforeH-l.scrollHeight;if(diff>0)l.scrollTop=Math.max(0,l.scrollTop-diff)}
}if(U.size>320){let excess=U.size-320;for(const [k,v] of U.entries()){if(excess<=0)break;if(v&&(v._optimistic||v._pending||v._failed||v._p2pPending))continue;U.delete(k);excess--}}}a("messagesInner").addEventListener("click",(async e=>{
const t=e.target.closest("article.message"),n=window.matchMedia("(max-width: 720px)").matches;if(n&&t&&Date.now()<en)return
;n&&!e.target.closest(".msg-actions")&&document.querySelectorAll(".message.actions-open").forEach((e=>e.classList.remove("actions-open")));const o=e.target.closest(".pre-copy");if(o){
e.stopPropagation();const t=o.previousElementSibling?o.previousElementSibling.textContent:"";return void navigator.clipboard.writeText(t).then((()=>gt(T_("codeCopied")))).catch((()=>gt(T_("copyFailed"))))}
const s=e.target.closest(".spoiler");if(s)return e.stopPropagation(),void s.classList.toggle("revealed");const r=e.target.closest(".bubble a");if(r)return void(x.safeLink&&(e.preventDefault(),
e.stopPropagation(),await It(T_("openLinkTitle"),T_("openLinkBody").replace("{url}",r.href),T_("openLinkOk"),!1)&&window.open(r.href,"_blank","noopener,noreferrer")));const i=e.target.closest("article.message");if(!i)return
;const c=i.dataset.id,d=U.get(c),m=e.target.closest("[data-act]");if(m&&d){e.stopPropagation();const t=m.dataset.act
;"retryOutbox"===t?fmRetryOutboxItem(c):"restoreOutbox"===t?fmRestoreOutboxItem(c):"deleteOutbox"===t?fmDeleteOutboxItem(c):"jump"===t?cn(m.dataset.target):"zoom"===t?Aa(m.src):"vote"===t?async function(e,t){try{const cur=U.get(e),rawOpt=cur&&cur.meta&&Array.isArray(cur.meta.options)?cur.meta.options[t]:null,had=Boolean(rawOpt&&typeof rawOpt==="object"&&Array.isArray(rawOpt.votes)&&rawOpt.votes.includes(f)),want=!had;const n=await fmChat.rpc("vote",{roomId:q,messageId:e,clientToken:u,optionIndex:t,want},()=>lt("votePoll",q,e,u,t,want)).then(r=>r&&r.message?r.message:r);n&&(an(n),Rn(n),ot(3e3))}catch(e){gt(e.message)}
}(c,Number(m.dataset.idx)):"react"===t?Bn(c,m.dataset.emoji):"openReact"===t?function(e,t){const n=a("reactionPopover");if(!n)return;Ne=e;const o=t.getBoundingClientRect();fa(),n.classList.add("open"),
n.style.left=Math.min(window.innerWidth/(parseFloat(document.documentElement.getAttribute("data-a11y-zoom"))||1)-n.offsetWidth-8,Math.max(8,o.left/(parseFloat(document.documentElement.getAttribute("data-a11y-zoom"))||1)-n.offsetWidth/2))+"px",n.style.top=Math.max(8,o.top/(parseFloat(document.documentElement.getAttribute("data-a11y-zoom"))||1)-n.offsetHeight-8)+"px"}(c,m):"reply"===t?Nn(d) :"thread"===t?function(e){
const t=a("threadList"),items=Array.from(U.values()).filter(m=>!m.deleted&&(m.id===e.id||m.replyToId===e.id)).sort((x,y)=>(x.timestamp||0)-(y.timestamp||0));t.replaceChildren(),a("threadSummary").textContent=`元の投稿 + ${Math.max(0,items.length-1)}件の返信（この端末に読み込まれた投稿）`;items.forEach((m=>{const n=document.createElement("div");n.className="thread-item";const h=document.createElement("strong");h.style.fontSize="12px";h.textContent=`${m.senderName} · ${Zt(m.timestamp)}${m.id===e.id?" · 元の投稿":""}`;const body=document.createElement("div");body.style.whiteSpace="pre-wrap";body.textContent=m.text||((m.meta&&m.meta.type==="video")?"[動画]":"[添付]");const jump=document.createElement("button");jump.type="button";jump.className="filter-chip";jump.textContent="会話内で開く";jump.addEventListener("click",()=>{a("threadModal").classList.remove("open");const target=document.querySelector(`.message[data-id="${CSS.escape(m.id)}"]`);target&&target.scrollIntoView({behavior:"smooth",block:"center"})});n.append(h,body,jump);t.appendChild(n)}));a("threadModal").classList.add("open")
}(d):"fav"===t?function(e){const t=L.findIndex((t=>t.id===e.id));t>=0?(L.splice(t,1),gt(T_("unstarred"))):(L.unshift({id:e.id,sender:e.senderName,text:e.text||"[写真]",ts:e.timestamp}),
gt(T_("starred"))),l("f-bookmarks",JSON.stringify(L.slice(0,100)));const n=document.querySelector(`.message[data-id="${CSS.escape(e.id)}"]`);n&&Yt(n,e)
}(d):"copy"===t?navigator.clipboard.writeText(d.text||"").then((()=>gt(T_("copied")))).catch((()=>gt(T_("copyFailed")))):"speak"===t?Lt(d.text):"pin"===t?Pn(c):"remind"===t?pa("remind",d.text||(d.meta&&("embed"===d.meta.type||"card"===d.meta.type)?"[埋め込み]":"for314"===d.meta.type?"[for314]":"video"===d.meta.type?"[動画]":"[メッセージ]"),c):"edit"===t?Tn(d):"delete"===t?async function(e){
if(await It(T_("unsendTitle"),T_("unsendBody"),T_("unsendOk"),!0))try{const t=await fmChat.rpc("delete",{roomId:q,messageId:e,clientToken:u},()=>lt("deleteMessage",q,e,u)).then(r=>r&&r.message?r.message:r);t&&(an(t),Rn(t),P2P.update(t),un(),ot(3e3)),gt(T_("unsent"))}catch(e){gt(e.message)}}(c):"report"===t?(T=c,
a("reportReason").value="",a("reportDetails").value="",a("reportModal").classList.add("open")):"hideAuthor"===t&&function(e,t){e&&e!==f&&(N.includes(e)||N.push(e),N=N.slice(-200),
l("f-muted-authors",JSON.stringify(N)),dn(),gt((t||"このユーザー")+" の投稿をこの端末で非表示にしました"))}(d.authorId,d.senderName)}else if(!n){const e=i.classList.contains("active")
;document.querySelectorAll(".message.active,.message.actions-open").forEach((e=>e.classList.remove("active","actions-open"))),e||i.classList.add("active")}})),a("messagesInner").addEventListener("contextmenu",(e=>{
if(!x.rightClickReply)return;if(e.target.closest("a, button, input, textarea, .msg-actions"))return;if(window.getSelection&&String(window.getSelection()).trim())return
;const t=e.target.closest("article.message");if(!t)return;const n=U.get(t.dataset.id);!n||n.deleted||n._optimistic||(e.preventDefault(),Nn(n),gt(T_("replySet")))}))
;const nn=()=>requestAnimationFrame((()=>{const e=a("messages");e.scrollTop=e.scrollHeight;Ue=0;fmAdvanceLastRead();Ta()}));function fmReorderMessages(){const inner=a("messagesInner");if(!inner)return;const arts=Array.from(inner.querySelectorAll("article.message"));if(!arts.length)return;const key=el=>{const t=Number(el.dataset.ts)||0;return t>0?t:Number.MAX_SAFE_INTEGER};let bad=!1;for(let i=1;i<arts.length;i++){if(key(arts[i])<key(arts[i-1])){bad=!0;break}}const ud=inner.querySelector(".unread-divider"),udFor=ud?ud.nextElementSibling:null;const sorted=bad?arts.slice().sort((x,y)=>key(x)-key(y)):arts;const existingDividers=new Map();inner.querySelectorAll(".date-divider").forEach(el=>{const k=el.textContent;if(!existingDividers.has(k))existingDividers.set(k,[]);existingDividers.get(k).push(el)});const seq=[];let lastKey="",prev=null;for(const el of sorted){const tsNum=Number(el.dataset.ts)||0,dk=Xt(tsNum||Date.now());if(dk!==lastKey){lastKey=dk;const label=Qt(tsNum||Date.now());const pool=existingDividers.get(label);let dv=pool&&pool.length?pool.shift():null;if(!dv){dv=document.createElement("div");dv.className="date-divider";const sp=document.createElement("span");sp.textContent=label;dv.appendChild(sp)}seq.push(dv)}if(ud&&udFor===el)seq.push(ud);const grouped=prev&&prev.dataset.author===el.dataset.author&&(tsNum-Number(prev.dataset.ts))<12e4&&Xt(Number(prev.dataset.ts)||0)===dk;const wasGrouped=el.classList.contains("grouped");el.classList.toggle("grouped",!!grouped);if(wasGrouped&&!grouped&&window.__fmBadgeApplyNode)window.__fmBadgeApplyNode(el);seq.push(el);prev=el}existingDividers.forEach(pool=>pool.forEach(el=>el.remove()));/* 9.1.9.136: 既に正しい順序のノードは動かさない。appendChildで全件を移すと音楽embedのiframeが再読み込みされ再生が止まるため、ずれている分だけinsertBeforeする。 *//* 9.1.9.138: 先頭から順に合わせる方式だと、1件が後ろへずれただけでその後の全件を動かしていた。
   現在位置の最長増加部分列に入るノードは動かさず、それ以外だけを後ろから差し込む。
   moveBefore対応ブラウザではiframeの状態を保ったまま移動する。 */
{const kids=Array.from(inner.childNodes),pos=new Map();kids.forEach((k,i)=>pos.set(k,i));
const idx=seq.map(n=>pos.has(n)?pos.get(n):-1),keep=new Set(),tails=[],tailAt=[],prevAt=new Array(seq.length).fill(-1);
for(let i=0;i<seq.length;i++){const v=idx[i];if(v<0)continue;let lo=0,hi=tails.length;while(lo<hi){const m=(lo+hi)>>1;if(tails[m]<v)lo=m+1;else hi=m}tails[lo]=v;tailAt[lo]=i;prevAt[i]=lo>0?tailAt[lo-1]:-1}
for(let i=tails.length?tailAt[tails.length-1]:-1;i>=0;i=prevAt[i])keep.add(seq[i]);
let maxPos=-1;seq.forEach(n=>{if(pos.has(n)&&pos.get(n)>maxPos)maxPos=pos.get(n)});
const endRef=maxPos>=0?kids[maxPos].nextSibling:inner.firstChild;
const mv=(n,r)=>{if(typeof inner.moveBefore==="function"&&n.parentNode===inner&&n.isConnected){try{inner.moveBefore(n,r);return}catch(_e){}}inner.insertBefore(n,r)};
for(let i=seq.length-1;i>=0;i--){const node=seq[i];if(keep.has(node))continue;mv(node,i===seq.length-1?endRef:seq[i+1])}}inner.dataset.lastDate=lastKey;if(window.__fmBadgeApply)window.__fmBadgeApply()}const blockedIds=new Set,Ua=new Map;function fmMsgEnterOk(){try{return document.documentElement.dataset.motion!=="reduced"&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!0}}function an(e,t=!1,n=null,o=!1,s=!1,fmEnter=!1){if(!e||!e.id||blockedIds.has(e.id))return!1;if(typeof fmStripBidi==="function"){if(typeof e.senderName==="string")e.senderName=fmStripBidi(e.senderName);if(typeof e.text==="string")e.text=fmStripBidi(e.text)}
;if(e.authorId){/* 9.1.9.154: 古い投稿の再配信（リアクション・編集・過去読込）で最新の名前・アイコンを戻さない。
   - 同一timestampで既存プロフィールと異なる値は適用しない（先勝ち。次の新しい投稿で反映される）。
   - W/Hから退避された作者でも、古い投稿の名前・アイコンは再適用しない。
   - アイコン削除: 省略(avatarRef)はサーバーが復元して届くため、厳密に新しい投稿で
     senderAvatarが明示的に空なら削除として全投稿へ伝播する（P2P・削除済み投稿は除く）。 */
const fmProfileTs=window.__fmProfileTs||(window.__fmProfileTs=new Map);
const fmTs=Number(e.timestamp)||0,fmPrevTs=fmProfileTs.get(e.authorId)||0;
const fmStale=fmTs<fmPrevTs,fmSameTs=fmTs>0&&fmTs===fmPrevTs;
const fmNameDiff=Boolean(e.senderName&&H.has(e.authorId)&&H.get(e.authorId)!==e.senderName);
const fmAvatarDiff=Boolean(e.senderAvatar&&W.has(e.authorId)&&W.get(e.authorId)!==e.senderAvatar);
const fmApplyProfile=!fmStale&&!(fmSameTs&&(fmNameDiff||fmAvatarDiff));
if(!fmStale&&!e._optimistic&&!e._fromP2P&&fmTs>=fmPrevTs){
  fmProfileTs.delete(e.authorId);fmProfileTs.set(e.authorId,fmTs);
  while(fmProfileTs.size>500){const fk=fmProfileTs.keys().next().value;if(fk===e.authorId)break;fmProfileTs.delete(fk)}
}
let fmAvatarChanged=false,fmAvatarDeleted=false;
if(e.senderAvatar){
  if(fmApplyProfile&&at(e.senderAvatar)){
    fmAvatarChanged=W.get(e.authorId)!==e.senderAvatar;
    W.delete(e.authorId);W.set(e.authorId,e.senderAvatar);
    if(W.size>50){const wk=W.keys().next().value;if(wk!==e.authorId)W.delete(wk)}
  }
  e.senderAvatar="";
}else if(typeof e.senderAvatar==="string"&&!e._fromP2P&&!e.deleted&&fmTs>fmPrevTs&&W.has(e.authorId)){
  W.delete(e.authorId);fmAvatarDeleted=true;
}
const fmApplyName=Boolean(e.senderName&&fmApplyProfile&&H.get(e.authorId)!==e.senderName);
if(fmApplyName||fmAvatarChanged||fmAvatarDeleted){
  z(e.authorId,fmApplyName?e.senderName:void 0,fmAvatarDeleted?"":fmAvatarChanged?W.get(e.authorId):void 0);
}
/* 古い投稿そのものの表示も最新の名前へ寄せる（新規ノードのmetaが旧名にならないように） */
if((fmStale||(fmSameTs&&fmNameDiff))&&H.has(e.authorId))e.senderName=H.get(e.authorId);
const t=O.find((t=>t.id===e.authorId));it(e.roomId||q,e.authorId,e.senderName,e.timestamp,t&&t.publicId)}var r,i;const c=U.get(e.id);if(c){if(!e._fromP2P&&!c._fromP2P&&!c._optimistic&&Number(c.updatedAt)>0&&Number(e.updatedAt)<Number(c.updatedAt))return!1;if(!e._fromP2P||c._fromP2P||c._optimistic){
if(String(c.updatedAt)===String(e.updatedAt)&&c.deleted===e.deleted&&!c._optimistic&&!c._fromP2P)return!1}else if(!(Number(e.updatedAt)>Number(c.updatedAt)))return!1;U.set(e.id,e),fmTrackReply(e)
;const t=document.querySelector(`.message[data-id="${CSS.escape(e.id)}"]`);return !e._fromP2P&&!e._optimistic&&P2P.confirm(e.id),t&&(o||t.classList.remove("optimistic"),Yt(t,e,o)),!1}if(!t&&!o&&!e._fromP2P){if(e.deleted)return!1
;if(!(window.__fmIsMine&&window.__fmIsMine(e.authorId))&&(fmPrunedIds.has(e.id)||(Xe&&Number(e.timestamp)<=Xe&&Number(e.updatedAt||0)<=Z)))return!1}const l=a("messages"),d=a("messagesInner"),m=G&&!G.deleted&&!e.deleted&&G.authorId===e.authorId&&e.timestamp-G.timestamp<12e4&&G.dateKey===Xt(e.timestamp);G={
authorId:e.authorId,timestamp:e.timestamp,dateKey:Xt(e.timestamp),deleted:e.deleted},U.set(e.id,e),fmTrackReply(e);const u=n||d,p=Xt(e.timestamp);if(d.dataset.lastDate!==p){d.dataset.lastDate=p
;const t=document.createElement("div");t.className="date-divider";const n=document.createElement("span");n.textContent=Qt(e.timestamp),t.appendChild(n),u.appendChild(t)}const h=o||nt(e)
;if(t&&!ve&&ge>0&&!h&&!e.deleted&&Number(e.timestamp)>ge){ve=!0;const e=document.createElement("div");e.className="unread-divider";const t=document.createElement("span");t.textContent="ここから未読",
e.appendChild(t),u.appendChild(e)}
const f=document.createElement("article");f.className="message"+(h?" mine":"")+(m?" grouped":"")+(o?" optimistic":"")+((!t||o||fmEnter)&&!e.deleted&&fmMsgEnterOk()?" fm-msg-enter":""),f.dataset.id=e.id,f.dataset.author=e.authorId||"",
f.dataset.senderName=e.senderName||"ゲスト",f.dataset.ts=String(e.timestamp||0),(()=>{const t=document.createElement("div");t.className="message-meta"+(h?" mine-meta":""),t.textContent=e.senderName||"ゲスト",f.appendChild(t)})();const g=document.createElement("div")
;if(g.className="message-line",!h){const t=document.createElement("div");t.className="msg-avatar";t.setAttribute("role","button");t.tabIndex=0;t.setAttribute("aria-label",(e.senderName||T_("guest"))+" "+(typeof window.__fmFrT==="function"?window.__fmFrT("frOpenProfile"):T_("frOpenProfile")));const n=W.get(e.authorId);if(n){const e=document.createElement("img");e.src=n,e.alt="",e.loading="lazy",e.decoding="async",
t.appendChild(e)}else t.textContent=st(e.senderName);const a=document.createElement("span");a.className="avatar-online-dot";const o=O.find((t=>t.id===e.authorId||Array.isArray(t.aliases)&&t.aliases.includes(e.authorId)))
;o&&a.classList.add("away"===o.status?"away":"busy"===o.status?"busy":"on");const s=o&&((o.battery&&o.battery.charging)||o.chargingFlash||(ke.get(o.id)||0)>Date.now()),r=o&&!s&&o.battery&&!o.battery.charging&&o.battery.level<10
;s&&t.classList.add("avatar-rainbow"),r&&t.classList.add("avatar-low-bat"),t.appendChild(a),g.appendChild(t)}const v=document.createElement("div");v.className="bubble-wrap"
;const y=document.createElement("div");y.className="msg-actions",g.append(v,y);const w=document.createElement("div");if(w.className="msg-footer",f.append(g,w),Yt(f,e,o),u.appendChild(f),(()=>{if(!f.classList.contains("fm-msg-enter"))return;const idx=Math.max(0,u.querySelectorAll(".fm-msg-enter").length-1);if(idx)f.style.animationDelay=Math.min(idx*35,140)+"ms";const done=ev=>{if(ev&&ev.target&&ev.target!==f)return;f.removeEventListener("animationend",done);f.classList.remove("fm-msg-enter");f.style.animationDelay=""};f.addEventListener("animationend",done);setTimeout(done,900)})(),e.replyToId&&(()=>{const root=document.querySelector(`.message[data-id="${CSS.escape(e.replyToId)}"]`),btn=root&&root.querySelector('[data-act="thread"]');if(btn){const count=fmReplyCount(e.replyToId);let badge=btn.querySelector(".thread-count");if(!badge){badge=document.createElement("span");badge.className="thread-count";btn.appendChild(badge)}badge.textContent=String(count);btn.classList.add("thread-has-replies");btn.title=`${count}件の返信`}})(),
a("emptyState").style.display="none",!n){if(t||h||fmIsAtBottom())fmPostMsgNeedsScroll=!0;else e.deleted||(Ue++,Ta());if(!fmPostMsgRaf)fmPostMsgRaf=requestAnimationFrame(()=>{fmPostMsgRaf=0;tn();fmReorderMessages();if(fmPostMsgNeedsScroll){fmPostMsgNeedsScroll=!1;nn()}})}return!h&&!t&&!e.deleted}
function fmRefreshMineMessageOwnership(){
  const inner=a("messagesInner"),scroller=a("messages");if(!inner)return;
  const oldTop=scroller?scroller.scrollTop:0,wasBottom=fmIsAtBottom(),records=Array.from(U.values());
  const changed=records.filter(message=>{const el=inner.querySelector(`.message[data-id="${CSS.escape(message.id)}"]`);return el&&el.classList.contains("mine")!==nt(message)});
  if(!changed.length)return;
  changed.forEach(message=>{const el=inner.querySelector(`.message[data-id="${CSS.escape(message.id)}"]`);if(el)el.remove();U.delete(message.id)});
  G=null;
  changed.sort((x,y)=>(Number(x.timestamp)||0)-(Number(y.timestamp)||0)).forEach(message=>an(message,!0,null,!!message._optimistic,!!message._fromP2P));
  fmReorderMessages();tn();
  const latest=Array.from(U.values()).sort((x,y)=>(Number(x.timestamp)||0)-(Number(y.timestamp)||0)).pop();
  G=latest?{authorId:latest.authorId,timestamp:latest.timestamp,dateKey:Xt(latest.timestamp),deleted:latest.deleted}:null;
  if(scroller){if(wasBottom)nn();else scroller.scrollTop=oldTop}
}
function fmSetAuthorIdentity(authorId,publicId,aliases){
  const next=String(authorId||"");
  if(!/^u_[a-f0-9]{20}$/.test(next))return false;
  const previous=f,changed=previous!==next,rawPublicId=String(publicId||""),validPublicId=/^\d{12}$/.test(rawPublicId)?rawPublicId:"";
  const previousPublicId=g,previousAliases=fmOwnAuthorAliases,nextAliases=new Set((Array.isArray(aliases)?aliases:[]).map(id=>String(id||"")).filter(id=>/^u_[a-f0-9]{20}$/.test(id)&&id!==next));
  const aliasesChanged=previousAliases.size!==nextAliases.size||Array.from(previousAliases).some(id=>!nextAliases.has(id));
  f=next;fmOwnAuthorAliases=nextAliases;
  if(validPublicId)g=validPublicId;
  else if(changed)g="";
  if(changed){
    if(previous)fmForgetVisitorId(previous);
    try{P2P.reset()}catch{}
    /* 9.1.9.36: 作者IDが切り替わったらアイコン省略(avatarRef)のキャッシュを捨てる。
       Vn.r は前の名義で保存した「直近のアイコン投稿」ハッシュを指しているため、
       ゲスト⇔アカウント切替後にそのまま使うと本文だけ送られ、新しい名義には
       過去投稿からアイコンを復元できずメッセージがサイレントにアイコンなしで
       保存されていた。切替後の1回目は必ずアイコン本体を送る。 */
    try{Vn.y="";Vn.h="";Vn.r="";Vn.t=0}catch(_e){}
  }
  if(changed||aliasesChanged)fmRefreshMineMessageOwnership();
  if(changed||aliasesChanged||g!==previousPublicId){
    rt();
    const publicIdNode=a("myPublicUserId");if(publicIdNode)publicIdNode.textContent=g||T_("loadingNow");
    if(typeof sn==="function")sn();
    const membersModal=a("membersModal");if(membersModal&&membersModal.classList.contains("open"))fmRenderMembersModal();
    if(!g&&typeof $a==="function")$a();
  }
  return changed||aliasesChanged||g!==previousPublicId;
}
function on(){
const e=a("libraryViewContent");e.replaceChildren();const t=Array.from(U.values()).filter((e=>!e.deleted)).reverse();if("images"===ce){const n=document.createElement("div");n.className="gallery-grid",
t.forEach((e=>{const t=[];e.imageUrl&&at(e.imageUrl)&&t.push(e.imageUrl),e.meta&&"images"===e.meta.type&&Array.isArray(e.meta.images)&&e.meta.images.forEach((e=>at(e)&&t.push(e))),t.forEach((t=>{
const a=document.createElement("div");a.className="lib-img-card";const o=document.createElement("img");o.src=t,o.alt=e.senderName?e.senderName+" の画像":"投稿画像",o.loading="lazy",o.decoding="async",o.addEventListener("click",(()=>Aa(t)))
;const s=document.createElement("button");s.type="button",s.className="lib-jump-btn",s.textContent="元へ",s.addEventListener("click",(t=>{t.stopPropagation(),rn("chat"),cn(e.id)})),a.append(o,s),
n.appendChild(a)}))})),n.children.length?e.appendChild(n):e.textContent=T_("libNoImages")}else if("links"===ce){const n=new RegExp(fmUrlRe(),"g");let a=0;t.forEach((t=>{
const o=((t.text||"").match(n)||[]).map(u=>fmTrimUrl(u)[0]).filter(u=>/^https?:\/\//i.test(u));t.meta&&"embed"===t.meta.type&&/^https?:\/\//i.test(String(t.meta.src||""))&&o.push(String(t.meta.src)),[...new Set(o)].forEach((n=>{a++;const o=document.createElement("div");o.className="list-item"
;const s=document.createElement("a");s.href=n,s.target="_blank",s.rel="noopener noreferrer",
s.style.cssText="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--teal-dark);",s.textContent=n;const r=document.createElement("small")
;r.style.color="var(--muted)",r.textContent=t.senderName;const i=document.createElement("button");i.type="button",i.className="lib-jump-btn",i.textContent="元へ",i.addEventListener("click",(()=>{
rn("chat"),cn(t.id)})),o.append(s,r,i),e.appendChild(o)}))})),a||(e.textContent=T_("libNoLinks"))}else if("codes"===ce){let n=0;t.forEach((t=>{const a=(t.text||"").match(/```[\s\S]*?```/g),o=t.id
;a&&a.forEach((t=>{n++;const a=document.createElement("div");a.className="list-item",a.style.flexDirection="column",a.style.alignItems="stretch";const s=document.createElement("pre")
;s.style.cssText="margin:0;overflow-x:auto;font-size:12px;",s.textContent=t.replace(/^```[^\n]*\n?/,"").replace(/```$/,"").trim();const r=document.createElement("button");r.type="button",r.className="filter-chip",
r.style.alignSelf="flex-end",r.textContent="コピー",r.addEventListener("click",(()=>navigator.clipboard.writeText(s.textContent).then((()=>gt(T_("copied")))).catch((()=>gt(T_("copyFailed"))))))
;const i=document.createElement("button");i.type="button",i.className="lib-jump-btn",i.textContent="元へ",i.addEventListener("click",(()=>{rn("chat"),cn(o)}));const c=document.createElement("div")
;c.style.cssText="display:flex;gap:6px;justify-content:flex-end;",c.append(r,i),a.append(s,c),e.appendChild(a)}))})),n||(e.textContent=T_("libNoCodes"))}else{
if(!L.length)return void(e.textContent=T_("libNoStars"));L.forEach((t=>{const n=document.createElement("div");n.className="list-item";const a=document.createElement("div")
;a.style.cssText="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;",a.textContent=`${t.sender}: ${t.text}`,a.addEventListener("click",(()=>{rn("chat"),
cn(t.id)}));const o=document.createElement("button");o.type="button",o.className="icon-btn",o.setAttribute("aria-label","ブックマークを削除"),o.title="ブックマークを削除",o.appendChild(fmSvg("close",14)),o.addEventListener("click",(()=>{L=L.filter((e=>e.id!==t.id)),
l("f-bookmarks",JSON.stringify(L)),on()})),n.append(a,o),e.appendChild(n)}))}}function sn(){const e=a("usersViewList");e.replaceChildren(),function(){const e=Date.now()-n;let ch=false;Object.keys(j).forEach((t=>{const n=j[t];n&&(Object.keys(n).forEach((t=>{(n[t].lastSeen||0)<e&&(delete n[t],ch=true)})),Object.keys(n).length||(delete j[t],ch=true))}));ch&&fmSaveVisitors()}()
;const t=j[q]||{},o=new Map(O.filter((e=>e.roomId===q)).map((e=>[e.id,e]))),s=Date.now()-n,r=[],i=new Set;o.forEach(((e,t)=>{i.add(t),r.push({id:t,publicId:e.publicId||"",name:e.name,inRoomOnline:!0,
status:e.status,statusMsg:e.statusMsg,os:e.os||"",battery:e.battery||null,chargingFlash:Boolean((e.battery&&e.battery.charging)||e.chargingFlash||(ke.get(e.id)||0)>Date.now()),lastSeen:e.lastSeen||Date.now()})})),
Object.keys(t).forEach((e=>{if(i.has(e))return;const n=t[e];if(fmIsStaleVisitor(e,n,o))return;(n.lastSeen||0)>=s&&r.push({id:e,publicId:n.publicId||"",name:n.name,inRoomOnline:!1,status:"offline",statusMsg:"",lastSeen:n.lastSeen})})),
fmDedupeUsers(r),r.sort(((e,t)=>Number(t.inRoomOnline)-Number(e.inRoomOnline)||(t.lastSeen||0)-(e.lastSeen||0))),a("usersSummaryText").textContent=`在室 ${o.size}人 / 過去2時間 ${r.length}人`,r.length?r.forEach((t=>{
const n=document.createElement("div");n.className="user-card fm-pickable";n.dataset.uid=t.id||"";n.dataset.uname=t.name||"";n.setAttribute("role","button");n.tabIndex=0;n.setAttribute("aria-label",(t.name||"ゲスト")+" のプロフィールを開く");const a=document.createElement("div");a.style.cssText="display:flex;align-items:center;gap:10px;min-width:0;"
;const o=document.createElement("div");o.className="msg-avatar";const s=W.get(t.id);if(s){const e=document.createElement("img");e.src=s,e.alt="",e.loading="lazy",e.decoding="async",o.appendChild(e)}else o.textContent=st(t.name)
;const r=document.createElement("span");r.className="avatar-online-dot"+(t.inRoomOnline?"away"===t.status?" away":"busy"===t.status?" busy":" on":""),
t.chargingFlash&&o.classList.add("avatar-rainbow"),!t.chargingFlash&&t.battery&&!t.battery.charging&&t.battery.level<10&&o.classList.add("avatar-low-bat"),o.appendChild(r)
;const i=document.createElement("div");i.style.minWidth="0";const c=document.createElement("div");c.className="fm-user-name",c.style.fontWeight="800",c.textContent=t.name+(window.__fmIsMine(t.id)?" (自分)":""),window.__fmAppendIdentityBadge&&window.__fmAppendIdentityBadge(c,t.id)
;const l=document.createElement("div");l.style.cssText="font-size:11.5px;color:var(--muted);",
l.textContent=(t.publicId?`ID: ${t.publicId} ・ `:"")+(t.inRoomOnline?"今このルームを開いています":`最終訪問: ${Zt(t.lastSeen)}`)+(t.statusMsg?` ・ ${t.statusMsg}`:""),i.append(c,l),a.append(o,i)
;const d=document.createElement("div");d.style.cssText="display:flex;align-items:center;gap:4px;flex-shrink:0;";const m={iOS:"smartphone",Android:"smartphone",Windows:"monitor",macOS:"laptop",ChromeOS:"globe",Linux:"monitor"}
;if(t.os){const e=document.createElement("span");e.className="os-badge",e.append(fmSvg(m[t.os]||"smartphone",13),document.createTextNode(" "+t.os)),d.appendChild(e)}if(t.battery&&"number"==typeof t.battery.level){
const e=document.createElement("span");e.className="battery-badge"+(t.battery.level<=20&&!t.battery.charging?" low":""),e.append(fmSvg(t.battery.charging?"batteryCharging":"battery",13),document.createTextNode(" "+t.battery.level+"%")),
d.appendChild(e)}const u=document.createElement("span");u.className="user-badge";const stt=t.inRoomOnline?("away"===t.status?"away":"busy"===t.status?"busy":"online"):"offline";u.append(fmSvg("status"+stt[0].toUpperCase()+stt.slice(1),10),document.createTextNode(" "+(stt==="away"?"離席中":stt==="busy"?"取込中":stt==="online"?"オンライン":"退室中"))),d.appendChild(u),
n.append(a,d),e.appendChild(n)})):e.textContent=T_("noRecentUsers")}
function fmRenderMembersModal(){
  const list=a("membersList");if(!list)return;list.replaceChildren();
  const users=Array.isArray(O)?O.filter(t=>t&&t.id):[];
  if(!users.length){list.textContent="今オンラインの人はいません（または非表示中です）";return}
  users.forEach(t=>{
    const row=document.createElement("div");row.className="list-item fm-pickable";row.dataset.uid=t.id||"";row.dataset.uname=t.name||"";row.setAttribute("role","button");row.tabIndex=0;row.setAttribute("aria-label",(t.name||"ゲスト")+" のプロフィールを開く");
    const info=document.createElement("div");info.style.minWidth="0";
    const name=document.createElement("div");name.className="fm-user-name";name.style.fontWeight="800";name.textContent=(t.name||"ゲスト")+(window.__fmIsMine(t.id)?" (自分)":"");window.__fmAppendIdentityBadge&&window.__fmAppendIdentityBadge(name,t.id);
    const detail=document.createElement("div");detail.style.cssText="font-size:11.5px;color:var(--muted);";
    detail.append(document.createTextNode(t.publicId?`ID: ${t.publicId} ・ `:""),fmSvg("mapPin",12),document.createTextNode(" "+(t.roomName||"デフォルト")+(t.statusMsg?` ・ ${t.statusMsg}`:"")));
    info.append(name,detail);
    const badges=document.createElement("div");badges.style.cssText="display:flex;align-items:center;gap:4px;flex-shrink:0;";
    if(t.os){const badge=document.createElement("span");badge.className="os-badge";const osIcon={iOS:"smartphone",Android:"smartphone",Windows:"monitor",macOS:"laptop",ChromeOS:"globe",Linux:"monitor"}[t.os]||"smartphone";badge.append(fmSvg(osIcon,13),document.createTextNode(" "+t.os));badges.appendChild(badge)}
    if(t.battery&&typeof t.battery.level==="number"){const badge=document.createElement("span");badge.className="battery-badge"+(t.battery.level<=20&&!t.battery.charging?" low":"");badge.append(fmSvg(t.battery.charging?"batteryCharging":"battery",13),document.createTextNode(" "+t.battery.level+"%"));badges.appendChild(badge)}
    const status=document.createElement("span");status.className="user-badge";const state=t.status||"online";status.append(fmSvg("status"+(state==="away"?"Away":state==="busy"?"Busy":"Online"),10),document.createTextNode(" "+(state==="away"?"離席中":state==="busy"?"取込中":"オンライン")));badges.appendChild(status);
    row.append(info,badges);list.appendChild(row);
  });
}
function fmOpenMembersModal(){
  fmRenderMembersModal();const modal=a("membersModal");if(modal)modal.classList.add("open");
  // WebSocketの最新presenceを優先し、未接続・フォールバック時は次のHTTP同期で補完する。
  ot(0);
}
function isFor314Room_(){if(window.FOR314_ON!==!0)return!1;const e=bn(),t=String(q||"").trim().toLowerCase(),n=String(e&&e.name||"").trim().toLowerCase();return"for314"===t||"for314"===n}
function rn(e){ie=e,fmApplyInmuRoomUi(),document.querySelectorAll(".view-tab").forEach((t=>{const on=t.dataset.view===e;t.classList.toggle("active",on);t.setAttribute("aria-selected",on?"true":"false")})),
a("view-library").classList.toggle("active","library"===e),a("view-users").classList.toggle("active","users"===e);const o=isFor314Room_();"undefined"!=typeof F314&&F314.syncRoom("chat"===e&&o),a("composerWrap").style.display="chat"===e&&!o?"block":"none",
"library"!==e&&a("libraryViewContent").replaceChildren(),"users"!==e&&a("usersViewList").replaceChildren(),"library"===e&&on(),"users"===e&&sn()}function cn(e){
const t=document.querySelector(`.message[data-id="${CSS.escape(e)}"]`);t?(t.scrollIntoView({behavior:"smooth",block:"center"}),t.classList.remove("flash"),t.offsetWidth,
t.classList.add("flash")):gt(T_("oldMessageHidden"))}function ln(e,t){const n=me.toLowerCase();let a=!0;return"image"!==ue||t.imageUrl||t.meta&&"images"===t.meta.type||(a=!1),
"link"!==ue||/https?:\/\//.test(t.text||"")||t.meta&&"embed"===t.meta.type||(a=!1),"mine"!==ue||nt(t)||(a=!1),"poll"!==ue||t.meta&&"poll"===t.meta.type||(a=!1),"reply"!==ue||t.replyToId||(a=!1),
"react"!==ue||Object.keys(t.reactions||{}).length||(a=!1),t.authorId&&N.includes(t.authorId)&&!nt(t)&&(a=!1),
a&&n&&(a=!t.deleted&&((t.text||"").toLowerCase().includes(n)||(t.senderName||"").toLowerCase().includes(n))),e.classList.toggle("hidden-by-search",!a),a}function fmInmuNormalize(value){return String(value||"").normalize("NFKC").toLowerCase().replace(/[\s\u3000]+/g,"").trim()}
function fmInmuSearchMatches(value){const query=fmInmuNormalize(value);return !!query&&INMU_SEARCH_TERMS.some(term=>query.includes(fmInmuNormalize(term)))}
function fmEnsureInmuLoaded(){if(a("inmuRoomBanner")&&a("inmuSearchSuggestion"))return Promise.resolve(!0);if(window.__fmInmuLoadPromise)return window.__fmInmuLoadPromise;window.__fmInmuLoadPromise=fetch("/inmu-chat.html",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("inmu_load_failed");return r.text()}).then(html=>{const doc=(new DOMParser).parseFromString(html,"text/html");const st=doc.getElementById("inmuChatStyles");if(st&&!a("inmuChatStyles")){const s=document.createElement("style");s.id="inmuChatStyles";s.textContent=st.textContent;document.head.appendChild(s)}const sTpl=doc.getElementById("inmuSearchTemplate");const sb=a("searchBar");if(sTpl&&sb&&!a("inmuSearchSuggestion")){const frag=sTpl.content?sTpl.content.cloneNode(!0):document.createRange().createContextualFragment(sTpl.innerHTML);const sc=a("searchCount");sb.insertBefore(frag,sc||null)}const bTpl=doc.getElementById("inmuBannerTemplate");const cs=a("chatStage");if(bTpl&&cs&&!a("inmuRoomBanner")){const frag=bTpl.content?bTpl.content.cloneNode(!0):document.createRange().createContextualFragment(bTpl.innerHTML);const ft=a("floatingTimer");if(ft&&ft.nextSibling)cs.insertBefore(frag,ft.nextSibling);else cs.prepend(frag)}if(typeof window.__fmInitInmuAll==="function")window.__fmInitInmuAll();return!0}).catch(()=>{window.__fmInmuLoadPromise=null;return!1});return window.__fmInmuLoadPromise}
function fmUpdateInmuSearchSuggestion(){const roomReady=Array.isArray(_)&&_.some(room=>room&&room.id===INMU_CHAT_ROOM_ID);const matched=roomReady&&q!==INMU_CHAT_ROOM_ID&&fmInmuSearchMatches(a("searchInput")&&a("searchInput").value);const box=a("inmuSearchSuggestion");if(matched&&!box){fmEnsureInmuLoaded().then(ok=>{ok&&fmUpdateInmuSearchSuggestion()});return}if(!box)return;box.classList.toggle("visible",matched);box.setAttribute("aria-hidden",matched?"false":"true")}
function fmApplyInmuRoomUi(){const active=q===INMU_CHAT_ROOM_ID&&ie==="chat";document.documentElement.classList.toggle("inmu-room-active",active);const banner=a("inmuRoomBanner");if(active&&!banner){fmEnsureInmuLoaded().then(ok=>{ok&&fmApplyInmuRoomUi()});return}if(banner){banner.classList.toggle("visible",active);banner.setAttribute("aria-hidden",active?"false":"true");if(!window.fmInmuBannerRO&&typeof ResizeObserver!=="undefined"){window.fmInmuBannerRO=new ResizeObserver(entries=>{for(const entry of entries){const offset=Math.ceil(entry.contentRect.height+24);document.documentElement.style.setProperty("--inmu-banner-offset",offset+"px")}});window.fmInmuBannerRO.observe(banner)}}if(!active&&window.speechSynthesis){try{window.speechSynthesis.cancel()}catch{}}}
function fmInmuSpeak(text){const phrase=String(text||"").slice(0,48);if(!phrase)return;if(window.speechSynthesis&&typeof SpeechSynthesisUtterance!=="undefined"){try{window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(phrase);utterance.lang="ja-JP";utterance.rate=1.08;utterance.pitch=1.18;utterance.volume=.86;const voices=window.speechSynthesis.getVoices();const jaVoice=voices.find(voice=>/^ja(?:-|$)/i.test(voice.lang||""));if(jaVoice)utterance.voice=jaVoice;window.speechSynthesis.speak(utterance);return}catch{}}try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;const ctx=new AudioCtx(),now=ctx.currentTime;[660,880,990].forEach((hz,index)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="square";osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,now+index*.09);gain.gain.exponentialRampToValueAtTime(.045,now+index*.09+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+index*.09+.075);osc.connect(gain);gain.connect(ctx.destination);osc.start(now+index*.09);osc.stop(now+index*.09+.08)});setTimeout(()=>ctx.close().catch(()=>{}),600)}catch{}}
const INMU_QUOTES=["やりますねぇ！","いいゾ〜これ","そうだよ（便乗）","あくしろよ","ファッ！？","こ↑こ↓","ありがとナス！","おっ大丈夫か大丈夫か？","あっ、そっかぁ","ンアッー！","まずうちさぁ…","見とけよ見とけよ〜","あのさぁ…","ぬわああああん疲れたもおおおおん","淫夢語録、いいゾ〜これ","お前のことが好きだったんだよ！","114514！","810！810！","野獣先輩！？","これは…勲章ですよ","やったぜ。"] .map(s=>s.trim());
function fmInmuRollQuote(){const node=a("inmuQuoteText");if(!node)return;let next=INMU_QUOTES[Math.floor(Math.random()*INMU_QUOTES.length)];if(INMU_QUOTES.length>1&&next===node.textContent)next=INMU_QUOTES[(INMU_QUOTES.indexOf(next)+1)%INMU_QUOTES.length];node.textContent=next;window.fmInmuCurrentQuote=next;node.classList.remove("roll");void node.offsetWidth;node.classList.add("roll")}
function fmInmuInsert(text){const input=a("messageInput"),phrase=String(text||"").trim();if(!input||!phrase)return;const current=input.value||"";input.value=current?(current.endsWith("\n")?current:current+"\n")+phrase:phrase;input.dispatchEvent(new Event("input",{bubbles:true}));input.focus();try{input.setSelectionRange(input.value.length,input.value.length)}catch{}}
window.fmInmuInsert=fmInmuInsert;/* v7.15.2 修正: WORLD 2/3/4・デッキ・パレットの各挿入ボタンは window.fmInmuInsert を参照するが未公開だったため何も挿入されなかった */
const INMU_FORTUNES=[{rank:"大吉",text:"今日はいいゾ〜これ！",hint:"野獣運 +114514。何をしてもうまくいく（便乗）"},{rank:"中吉",text:"やりますねぇ！",hint:"ほどよく好調。焦らずいこう"},{rank:"吉",text:"あっ、そっかぁ",hint:"新しい発見がありそう"},{rank:"小吉",text:"まずうちさぁ…",hint:"準備を整えればチャンス到来"},{rank:"末吉",text:"おっ大丈夫か大丈夫か？",hint:"休憩をはさむと運気回復"},{rank:"伝説",text:"810年に一度の奇跡！？",hint:"野獣度が限界突破。スクショ推奨"}];
function fmInmuSlotRoll(){const ids=["inmuSlotA","inmuSlotB","inmuSlotC"],pool=[8,1,0,1,1,4,5,9,0,8,1,4],reels=document.querySelector(".inmu-slot-reels");if(!ids.every(id=>a(id)))return;reels&&reels.classList.add("spinning");const values=[0,1,2].map(()=>pool[Math.floor(Math.random()*pool.length)]);values.forEach((v,i)=>{a(ids[i]).textContent=String(v)});reels&&reels.classList.remove("spinning");const code=values.join("");let result=code==="810"?"810 BIG BONUS！ やりますねぇ！":code==="114"?"114514 BONUSの前兆！":values.every(v=>v===values[0])?"ALL SAME！ これは…勲章ですよ":"ハズレでも語録は無限。いいゾ〜これ！";const node=a("inmuSlotResult");if(node)node.textContent=result;window.fmInmuSlotLast="【INMU SLOT】 "+code+" / "+result;try{if(navigator.vibrate)navigator.vibrate(code==="810"?70:25)}catch{}if(code==="810")fmInmuJingle()}
function fmInmuMeterCheck(){const score=Math.floor(Math.random()*114515),value=a("inmuMeterValue"),fill=a("inmuMeterFill"),label=a("inmuMeterLabel");if(value){value.textContent=score.toLocaleString("ja-JP");const pct=document.createElement("span");pct.textContent="%";value.appendChild(pct)}if(fill)fill.style.width=Math.max(1,score/114514*100)+"%";let desc=score>=100000?"測定不能。これは大先輩。":score>=81000?"迫真レベル！ やりますねぇ！":score>=19190?"なかなかの野獣度。いいゾ〜これ！":score>=810?"見込みあり。あくしろよ！":"一般通過。これから学んでいこう";if(label)label.textContent=desc;window.fmInmuMeterLast="【野獣度測定】 "+score.toLocaleString("ja-JP")+"% — "+desc}
function fmInmuFortuneDraw(){const item=INMU_FORTUNES[Math.floor(Math.random()*INMU_FORTUNES.length)],title=a("inmuFortuneResult"),hint=a("inmuFortuneHint");if(title)title.textContent=item.rank+"："+item.text;if(hint)hint.textContent=item.hint;window.fmInmuFortuneLast="【淫夢おみくじ】 "+item.rank+"："+item.text+" / "+item.hint;try{if(navigator.vibrate)navigator.vibrate([25,35,25])}catch{} }
function fmInmuJingle(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{const ctx=new AC(),notes=[523.25,659.25,783.99,1046.5,783.99,987.77,1318.51],start=ctx.currentTime+.03;notes.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=i===3?"triangle":"square";osc.frequency.setValueAtTime(hz,start+i*.105);gain.gain.setValueAtTime(.0001,start+i*.105);gain.gain.exponentialRampToValueAtTime(.035,start+i*.105+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+i*.105+.09);osc.connect(gain);gain.connect(ctx.destination);osc.start(start+i*.105);osc.stop(start+i*.105+.095)});setTimeout(()=>ctx.close().catch(()=>{}),1100)}catch{}}
function fmInmuSpeakPreset(mode){const phrase="やりますねぇ！ いいゾ〜これ！ 810！";if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined"){fmInmuJingle();return}try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(phrase);u.lang="ja-JP";u.volume=.82;u.rate=mode==="robot"?1:mode==="bass"?.78:1.25;u.pitch=mode==="robot"?0.7:mode==="bass"?.65:1.65;const voices=window.speechSynthesis.getVoices(),v=voices.find(x=>/^ja(?:-|$)/i.test(x.lang||""));if(v)u.voice=v;window.speechSynthesis.speak(u)}catch{fmInmuJingle()}}

function dn(){me=a("searchInput").value.trim();fmUpdateInmuSearchSuggestion()
;let e=0;U.forEach(((t,n)=>{const a=document.querySelector(`.message[data-id="${CSS.escape(n)}"]`);if(a){const n=a.querySelector(".msg-body");n&&t.text&&Kt(n,t.text,me),ln(a,t)&&e++}})),
a("searchCount").textContent=me||"all"!==ue?T_("resultsCount").replace("{n}",e):""}function mn(){clearTimeout(ee);let e=x.syncMs;const roomCnt=O.filter((u=>u&&u.roomId===q)).length;Date.now()<Ke?e=Math.min(e,300):Ze>12&&(e=Math.max(e,Math.min(1e3,2*e))),
roomCnt>=10&&(e=Math.max(e,Math.min(1e4,Math.max(5e3,2*x.syncMs)))),
ae>0&&(e=Math.max(e,Math.min(3e4,x.syncMs*Math.pow(2,Math.min(4,ae))))),
P2P.connectedCount>0&&(e=Math.max(e,3500)),P2P.peerCount>0&&P2P.connectedCount===0&&(e=Math.max(e,2e3)),
fmChat.isWsConnected()&&(e=Math.max(e,12e4)),fmChat.isWsConnected()||(e=Math.max(e,4e3)),
/* 9.1.9.138: GAS中継中はWebSocketが使えずHTTP同期だけになる。GASの同時実行枠を食い潰して
   gas_relay_failedにならないよう、中継中の同期は最短8秒にする（直結時は従来どおり）。 */
(()=>{try{return!!(window.__foamiaGasRelay&&window.__foamiaGasRelay.isRelayMode())}catch{return!1}})()&&(e=Math.max(e,8e3)),
document.hidden&&(e=Math.max(e,3e4)),
document.hidden&&fmChat.isWsConnected()&&(e=Math.max(e,24e4)),
e=Math.max(150,Math.round(e*(0.8+Math.random()*0.4))),
ee=setTimeout(pn,e)}function un(){if(!K)return;const e=U.get(K.id);e&&(K=e.deleted?null:e),
Sn()}setInterval(()=>{try{if(fmLastTypingKey&&fmLastTypingKey!=="|0")fmRenderTypingUsers()}catch{}},1500);
function fmRenderTypingUsers(serverList){
try{if(Array.isArray(serverList))Qe=serverList;Qe=Qe||[];
const p2pNames=(typeof P2P!=="undefined"&&P2P&&typeof P2P.typingNames==="function")?P2P.typingNames():[];
const n=Array.from(new Set([].concat(Qe,p2pNames))).filter(Boolean),k=n.slice(0,3).join("\0")+"|"+n.length;
if(k===fmLastTypingKey)return;fmLastTypingKey=k;const t=a("typingBar");t.replaceChildren();
if(n.length){const e=document.createElement("span");e.className="typing-dots",
e.append(document.createElement("span"),document.createElement("span"),document.createElement("span"));const s1=document.createElement("span");
s1.textContent=`${n.slice(0,3).join(", ")}${n.length>3?" ほか"+(n.length-3)+"人":""} さんが入力中`,
t.append(e,s1)}}catch{}}let fmPresenceServerTime=0;
function fmApplyPresenceSnapshot(users,serverTime){
  if(!Array.isArray(users))return false;
  const stamp=Number(serverTime);
  if(!Number.isFinite(stamp)||stamp<=0){
    // 一度でも時刻付きのスナップショットを受け取った後は、旧形式応答で上書きしない。
    if(fmPresenceServerTime>0)return false;
  }else{
    if(stamp<fmPresenceServerTime)return false;
    fmPresenceServerTime=stamp;
  }
  O=users;
  return true;
}
function fmPresenceUserMap(){const i=new Map();return(Array.isArray(O)?O:[]).forEach((e=>{if(e&&e.id){i.set(e.id,e);if(Array.isArray(e.aliases))e.aliases.forEach((a=>{a&&a!==e.id&&i.set(a,e)}))}})),i}
function fmUpdateAuthorPresenceDots(i,c){
  if(!i)i=fmPresenceUserMap();
  if(!c)c=Date.now();
  if(ke.size)for(const [fk1,fv1] of ke)if(fv1<=c)ke.delete(fk1);
  (Array.isArray(O)?O:[]).forEach((e=>{e.chargingFlash&&!(e.battery&&e.battery.charging)&&(ke.get(e.id)||0)<=c&&ke.set(e.id,c+1e4)}));
  const changedAuthors=new Set();fmLastAuthorUiState.forEach((_,id)=>{if(!i.has(id)){fmLastAuthorUiState.delete(id);changedAuthors.add(id)}});
  i.forEach((n,id)=>{const rb=Boolean((n.battery&&n.battery.charging)||n.chargingFlash||(ke.get(n.id)||0)>c),lb=Boolean(!rb&&n.battery&&!n.battery.charging&&n.battery.level<10),stKey=(n.status||"on")+"|"+(rb?1:0)+"|"+(lb?1:0);if(fmLastAuthorUiState.get(id)!==stKey){fmLastAuthorUiState.set(id,stKey);changedAuthors.add(id)}});
  if(changedAuthors.size)document.querySelectorAll(".message[data-author]").forEach((e=>{const aid=e.dataset.author;if(!changedAuthors.has(aid))return;const t=e.querySelector(".avatar-online-dot"),n=i.get(aid)
;t&&(t.className="avatar-online-dot"+(n?"away"===n.status?" away":"busy"===n.status?" busy":" on":""));const a=e.querySelector(".msg-avatar");if(a){
const e=n&&((n.battery&&n.battery.charging)||n.chargingFlash||(ke.get(n.id)||0)>c),t=n&&!e&&n.battery&&!n.battery.charging&&n.battery.level<10;a.classList.toggle("avatar-rainbow",!!e),a.classList.toggle("avatar-low-bat",!!t)}}))
}
async function pn(){if(fmIsLocked())return;if(clearTimeout(ee),!navigator.onLine)return wt("error"),void mn();if(te)return;if(window.__sn>0&&Date.now()-(window.__st||0)<6e3)return void(ee=setTimeout(pn,200));te=!0,ne=Date.now();const e=q,t=!X,n=t||!Z?0:Math.max(1,Z);try{
try{window.__fmBootUI&&window.__fmBootUI.setStage(84,T_("boot_syncprep"))}catch{}
fmChat.connectWs(e);try{window.__fmBootUI&&window.__fmBootUI.setStage(86,T_("boot_rt"))}catch{}const presObj=fmBuildPresence({typing:!document.hidden&&x.shareTyping&&le});try{if(!window.__FOAMIA_CHAT_READY__)window.__fmBootUI&&window.__fmBootUI.setStage(88,T_("boot_syncstart"))}catch{}const requestAuthEpoch=fmAccountAuthEpoch,o=await fmChat.rpc("sync",{roomId:e,since:n,clientToken:u,presence:presObj},()=>lt("syncRoom",e,n,t?"":Q,presObj));if(requestAuthEpoch!==fmAccountAuthEpoch){fmSyncNeedsAuthRefresh=!0;return}if(!o)return;bootSyncFailureCount=0;try{window.__fmBootUI&&window.__fmBootUI.setStage(94,T_("boot_syncrecv"))}catch{}__markBoot("firstRoomSyncDone");if(ae=0,Pe=ht(o.appUrl||Pe)||Pe,ft(o.appVersion,o.appUrl,o.appUrlUpdatedAt,o.criticalUpdate,o.minimumSupportedVersion,o.releaseMessage),e!==q)return;if(X=!0,
o.myAuthorId&&fmSetAuthorIdentity(o.myAuthorId,o.myPublicUserId,o.myAuthorAliases),g||$a(),function(e,t,serverTime){if(!fmApplyPresenceSnapshot(e||[],serverTime))return;const n=Date.now();fmPurgeAliasVisitors(O);O.forEach((e=>{it(e.roomId,e.id,e.name,e.lastSeen||n,e.publicId),e.id&&e.name&&H.get(e.id)&&H.get(e.id)!==e.name&&z(e.id,e.name,void 0)}))
;const o=O.length,s=O.filter((e=>e.roomId===q)).length,pSig=O.map(x=>`${x.id}|${x.roomId}|${x.name}|${x.status}|${x.statusMsg}|${x.roomName||""}|${x.os||""}|${x.chargingFlash?1:0}|${x.battery?x.battery.level:""}|${x.battery&&x.battery.charging?1:0}`).join(";");if(window.__fmLastPresSig!==pSig){window.__fmLastPresSig=pSig;a("onlineBadgeDesktop").textContent=o,a("onlineBadgeMobile").textContent=o;const r=a("roomOnlineBadge");r&&(r.textContent=`${s}人`),bt()};(
function(e){Array.isArray(e)&&(Qe=e);fmRenderTypingUsers(t)})(t||[]); /* 9.1.9.36: WS配信と同じ共有関数でドット/バッテリー表示を更新 */fmUpdateAuthorPresenceDots(null,Date.now())
 }(o.onlineUsers,o.typingUsers,o.serverTime),(()=>{const mm=a("membersModal");if(mm&&mm.classList.contains("open"))fmRenderMembersModal();if(ie==="users")sn()})(),(()=>{const peerSnapshot=O.slice(),signalSnapshot=o.signals||[];setTimeout(()=>{if(e===q){P2P.updateUsers(peerSnapshot);P2P.handleSignals(signalSnapshot)}},0)})(),wt("online"),pt(),o.roomsRev&&o.roomsRev!==F&&(F=o.roomsRev,lt("getRooms",u).then((e=>{e&&e.rooms&&(_=e.rooms,
Ln())})).catch((()=>{}))),o.unchanged)Ze++,"users"===ie&&sn();else{if(Q=o.rev||Q,o.room){const t=_.findIndex((t=>t.id===e));t>=0?_[t]=o.room:_.unshift(o.room),Ln()}
void 0!==o.pinnedMessage&&(K=o.pinnedMessage,Sn()),void 0!==o.totalCount&&(Y=o.totalCount);const n=o.messages||[];let s=!1,r=null,newUnread=0;if(t){const e=document.createDocumentFragment()
;n.forEach((t=>an(t,!0,e,!1,!0))),a("messagesInner").appendChild(e),tn(),hn(),fmReorderMessages();const t=a("messagesInner").querySelector(".unread-divider");t?t.scrollIntoView({block:"center"}):nn()}else if(n.length){const frag=document.createDocumentFragment();let hasMine=!1;newUnread=0;n.forEach((e=>{if(an(e,!1,frag,!1,!0)){if(!e.deleted&&!nt(e)){s=!0;r=e;newUnread++}else if(e&&!e.deleted&&nt(e))hasMine=!0}else if(e&&!e.deleted&&nt(e))hasMine=!0}));if(frag.childNodes.length){const l=a("messages"),d=a("messagesInner"),nearBottom=fmIsAtBottom();requestAnimationFrame(()=>{if(e!==q)return;d.appendChild(frag);tn();fmReorderMessages();if(nearBottom||hasMine)nn();else if(newUnread>0){Ue+=newUnread;Ta()}})}else tn()}if(n.length){for(const _lm of n){const _lv=Number(_lm&&_lm.updatedAt);if(Number.isFinite(_lv)&&_lv>Z)Z=_lv}}if(un(),"library"===ie&&on(),"users"===ie&&sn(),s&&(ot(4e3),xt(),x.ttsAuto&&r&&r.text&&Lt(`${r.senderName}、${r.text}`),document.hidden&&(qe+=Math.max(1,newUnread),En(),
x.notify&&r&&"Notification"in window&&"granted"===Notification.permission)))try{const body=String(r.text||""),mention=!!(!(window.__fmIsMine&&window.__fmIsMine(r.authorId))&&body&&(fmMentionsMe(body)));fmShowBrowserNotification(mention?T_("mentionNotify"):"Foamia Chat · "+r.senderName,{body:x.notifyHideBody?T_("notifyHiddenBody"):(mention?"@あなた  ":"")+(body||"[添付]"),tag:"foamia-message-"+String(r.id||Date.now())})}catch{}
if(t&&o.via==="d1-http")fmChat.maybeImportHistory(e,n,Boolean(o.historyImported));U.size||R.some((e=>e.roomId===q))||(a("emptyState").style.display="block"),Ze=n.length?0:Ze+1}R.length&&wn(),fmPendingUnverified.length&&fmFlushPendingUnverified(),fmChat.flushSignals(),fmAutoResendFailed(),(()=>{if(!window.__FOAMIA_CHAT_READY__){try{window.__fmBootUI&&window.__fmBootUI.setStage(97,T_("boot_syncdone"))}catch{}window.__FOAMIA_CHAT_READY__=!0;try{requestAnimationFrame(()=>requestAnimationFrame(()=>{var __fmBootDone=function(){window.__fmBootUI&&window.__fmBootUI.complete()};if(window.requestIdleCallback)window.requestIdleCallback(__fmBootDone,{timeout:300});else setTimeout(__fmBootDone,0)}))}catch{}}})()}catch(e){
if("default"!==q&&e&&/ルームは見つかりません|ルームが見つかりません/.test(String(e.message||"")))return gt(T_("roomGoneBackDefault")),void In("default");ae=Math.min(8,ae+1),wt("error");if(!window.__FOAMIA_CHAT_READY__){bootSyncFailureCount++;if(bootSyncFailureCount>=3)try{window.__fmBootUI&&window.__fmBootUI.fail(e&&e.message||T_("boot_fail_server"))}catch{}}}finally{te=!1;if(fmSyncNeedsAuthRefresh){fmSyncNeedsAuthRefresh=!1;clearTimeout(ee);ee=setTimeout(pn,0)}else mn();try{R.length&&wn()}catch{}}}
window.__fmOnWsEvent=(d,roomId)=>{
  if(roomId!==q)return;
  if(d.type==="init"){
    ae=0;X=!0;
    const initIdentityMatches=!d.myAuthorId||Boolean(f&&d.myAuthorId===f)||fmChat.isWsConnected();
    // init は account-auth より先に届き、一時的な端末ゲストIDを含むことがある。
    // ここでは正規IDを新規採用せず、getAppData / HTTP sync / account-auth-ack のみを信頼する。
    if(Array.isArray(d.onlineUsers)&&initIdentityMatches&&fmApplyPresenceSnapshot(d.onlineUsers,d.serverTime)){
      O=d.onlineUsers;
      const pSig=O.map(x=>`${x.id}|${x.roomId}|${x.name}|${x.status}|${x.statusMsg}|${x.roomName||""}|${x.os||""}|${x.chargingFlash?1:0}|${x.battery?x.battery.level:""}|${x.battery&&x.battery.charging?1:0}`).join(";");
      if(window.__fmLastPresSig!==pSig){
        window.__fmLastPresSig=pSig;
        const o=O.length,s=O.filter(x=>x.roomId===q).length;
        a("onlineBadgeDesktop").textContent=o;a("onlineBadgeMobile").textContent=o;
        const r=a("roomOnlineBadge");r&&(r.textContent=`${s}人`);bt();
      }
      P2P.updateUsers(O.slice());
      const membersModal=a("membersModal");if(membersModal&&membersModal.classList.contains("open"))fmRenderMembersModal();if(ie==="users")sn();
    }
    if(Array.isArray(d.signals)&&d.signals.length)P2P.handleSignals(d.signals);
    if(d.pinnedMessage!==undefined){K=d.pinnedMessage;Sn();}
    const msgs=Array.isArray(d.messages)?d.messages:[];
    const isInitial=!U.size;
    if(msgs.length){
      const frag=document.createDocumentFragment();let hasNew=!1,lastM=null,hasMine=!1,newUnread=0;
      msgs.forEach(m=>{if(an(m,isInitial,frag,!1,!0)){hasNew=!0;lastM=m;if(!m.deleted&&!nt(m))newUnread++}else if(m&&!m.deleted&&nt(m))hasMine=!0});
      if(frag.childNodes.length){
        const inner=a("messagesInner"),nearBottom=fmIsAtBottom();
        requestAnimationFrame(()=>{
          if(roomId!==q)return;inner.appendChild(frag);tn();fmReorderMessages();__markBoot("firstMessagesRendered");__flushBootLog();
          if(isInitial){const ud=inner.querySelector(".unread-divider");ud?ud.scrollIntoView({block:"center"}):nn()}
          else if(nearBottom||hasMine)nn();
          else if(newUnread>0){Ue+=newUnread;Ta()}
        });
      }else tn();
      msgs.forEach(m=>{if(m&&m.updatedAt>Z)Z=m.updatedAt});
      if(hasNew&&lastM&&!isInitial){ot(4e3);xt()}
    }
    hn();if(isInitial)fmChat.maybeImportHistory(roomId,msgs,Boolean(d.historyImported));
    U.size||R.some((e=>e.roomId===q))||(a("emptyState").style.display="block");
    wt("online");pt();
    R.length&&wn();fmPendingUnverified.length&&fmFlushPendingUnverified();fmChat.flushSignals();
    return;
  }
  if(d.type==="message"&&d.message){
    const m=d.message,nearBottom=fmIsAtBottom();
    if(m&&m.updatedAt>Z)Z=m.updatedAt;
    const isNew=an(m,!1,null,!1,!0);
    un();tn();
    if(isNew){
      fmReorderMessages();ot(4e3);
      const isOther=!m.deleted&&!nt(m);
      if(nearBottom||!isOther)nn();
      else{Ue++;Ta()}
      if(isOther){
        xt();
        if(x.ttsAuto&&m.text)Lt(`${m.senderName}、${m.text}`);
        if(document.hidden){
          qe++;En();
          if(x.notify&&"Notification"in window&&"granted"===Notification.permission)try{const body=String(m.text||""),mention=!!(!(window.__fmIsMine&&window.__fmIsMine(m.authorId))&&body&&fmMentionsMe(body));fmShowBrowserNotification(mention?T_("mentionNotify"):"Foamia Chat · "+m.senderName,{body:x.notifyHideBody?T_("notifyHiddenBody"):(mention?"@あなた  ":"")+(body||"[添付]"),tag:"foamia-message-"+String(m.id||Date.now())})}catch{}
        }
      }
    }
    wt("online");
    return;
  }
  if(d.type==="pin"){K=d.pinnedMessage||null;Sn();return}
  if(d.type==="signal"&&d.signal){P2P.handleSignals([d.signal]);return}
  if(d.type==="presence"){
    if(Array.isArray(d.onlineUsers)&&fmApplyPresenceSnapshot(d.onlineUsers,d.serverTime)){
      O=d.onlineUsers;
      /* 9.1.9.36: WSのpresence配信でもメッセージのオンラインドット/バッテリー表示を更新する。
         これまではHTTP同期の時だけ更新されていたため、同期間隔が長い端末では
         在室リストはオンラインなのに発言のドットがオフラインのまま残っていた。 */
      try{fmUpdateAuthorPresenceDots(null,Date.now())}catch(_e){}
      const pSig=O.map(x=>`${x.id}|${x.roomId}|${x.name}|${x.status}|${x.statusMsg}|${x.roomName||""}|${x.os||""}|${x.chargingFlash?1:0}|${x.battery?x.battery.level:""}|${x.battery&&x.battery.charging?1:0}`).join(";");
      if(window.__fmLastPresSig!==pSig){
        window.__fmLastPresSig=pSig;
        const o=O.length,s=O.filter(x=>x.roomId===q).length;
        a("onlineBadgeDesktop").textContent=o;a("onlineBadgeMobile").textContent=o;
        const r=a("roomOnlineBadge");r&&(r.textContent=`${s}人`);bt();
      }
      P2P.updateUsers(O.slice());
      const membersModal=a("membersModal");if(membersModal&&membersModal.classList.contains("open"))fmRenderMembersModal();if(ie==="users")sn();
    }
    if(Array.isArray(d.typingUsers)){
      fmRenderTypingUsers(d.typingUsers);
      clearTimeout(window.__fmTypExp);
      if(d.typingUsers.length)window.__fmTypExp=setTimeout(()=>{try{fmRenderTypingUsers([])}catch{}},8e3);
    }
  }
};
function hn(){const e=a("messagesInner");[...R,...B].filter((e=>e.roomId===q)).forEach((t=>{const n=t._qid||t.clientMsgId
;if(!n||U.has(n)||document.querySelector(`.message[data-id="${CSS.escape(n)}"]`))return;const o=document.createElement("article")
;o.className="message mine pending-outbox"+(t._failed?" send-failed":""),o.dataset.id=n;const s=document.createElement("div");s.className="message-line";const r=document.createElement("div")
;r.className="bubble-wrap";const i=document.createElement("div");i.className="bubble",
i.textContent=t.text||(t.meta&&"poll"===t.meta.type?"[投票]":t.meta&&("embed"===t.meta.type||"card"===t.meta.type)?"[埋め込み]":t.meta&&"for314"===t.meta.type?"[for314]":t.meta&&"video"===t.meta.type?"[動画]":"[写真]"),
r.appendChild(i),s.appendChild(r);const c=document.createElement("div");if(c.className="msg-footer",c.textContent=t._failed?"送信失敗: "+(t._failReason||"復元できます"):"送信待ち",o.append(s,c),t._failed){
const e=document.createElement("button");e.type="button",e.className="filter-chip",e.textContent="入力欄へ復元",e.style.marginTop="5px",e.addEventListener("click",(()=>function(e){
const t=R.find((t=>(t._qid||t.clientMsgId)===e))||B.find((t=>(t._qid||t.clientMsgId)===e))
;t&&t._failed&&(t.roomId===q?a("messageInput").value.trim()||pe?gt(T_("draftConflict")):(a("messageInput").value=t.text||"",a("messageInput").dispatchEvent(new Event("input",{
bubbles:!0})),t.imageUrl&&(pe=t.imageUrl,he=Array.isArray(t.imageGuardTokens)&&t.imageGuardTokens.length>0,fmImageGuardProofs=Array.isArray(t.imageGuardTokens)?t.imageGuardTokens.slice(0,1):[],a("pendingPreview").src=pe,a("pendingName").textContent="送信失敗から復元した画像",a("pendingImage").classList.add("visible")),
fmRestoreMultiImages(t),R=R.filter((t=>(t._qid||t.clientMsgId)!==e)),B=B.filter((t=>(t._qid||t.clientMsgId)!==e)),gn(),yn(e),gt(T_("outboxRestored")),a("messageInput").focus()):gt(T_("restoreSwitchRoom")))
}(n))),o.appendChild(e)}e.appendChild(o),a("emptyState").style.display="none"})),bt()}function fmFindOutboxItem(id){return R.find(t=>(t._qid||t.clientMsgId)===id)||B.find(t=>(t._qid||t.clientMsgId)===id)||null}
function fmRestoreOutboxItem(id){
  const t=fmFindOutboxItem(id);
  const cur=U.get(id);
  const src=t||cur;
  if(!src)return;
  if(src.roomId&&src.roomId!==q){gt(T_("restoreSwitchRoom"));return}
  if(a("messageInput").value.trim()||pe){gt(T_("draftConflict"));return}
  a("messageInput").value=src.text||"";
  a("messageInput").dispatchEvent(new Event("input",{bubbles:!0}));
  if(src.imageUrl){pe=src.imageUrl;he=Array.isArray(src.imageGuardTokens)&&src.imageGuardTokens.length>0;fmImageGuardProofs=Array.isArray(src.imageGuardTokens)?src.imageGuardTokens.slice(0,1):[];a("pendingPreview").src=pe;a("pendingName").textContent="送信失敗から復元した画像";a("pendingImage").classList.add("visible")}
  fmRestoreMultiImages(src);
  R=R.filter(x=>(x._qid||x.clientMsgId)!==id);
  B=B.filter(x=>(x._qid||x.clientMsgId)!==id);
  U.delete(id);P2P.reject(id,q);gn();yn(id);bt();
  gt(T_("outboxRestored"));
  a("messageInput").focus();
}
function fmDeleteOutboxItem(id){
  const t=fmFindOutboxItem(id);
  R=R.filter(x=>(x._qid||x.clientMsgId)!==id);
  B=B.filter(x=>(x._qid||x.clientMsgId)!==id);
  U.delete(id);P2P.reject(id,t&&t.roomId||q);gn();yn(id);bt();
  gt(T_("pendingDeleted"));
}
async function fmRetryOutboxItem(id){
  const item=fmFindOutboxItem(id);
  const cur=U.get(id);
  if(!item&&!cur)return;
  const payload=item?Object.assign({},item):{roomId:cur.roomId||q,senderName:cur.senderName||v,text:cur.text||"",imageUrl:cur.imageUrl||"",senderAvatar:cur.senderAvatar||y,clientToken:u,clientMsgId:id,meta:cur.meta||null};
  payload.clientMsgId=payload.clientMsgId||id;
  payload._qid=payload.clientMsgId;
  payload._failed=false;delete payload._failReason;delete payload._failedAt;delete payload._imageGuardRetried;payload._tries=0;
  B=B.filter(x=>(x._qid||x.clientMsgId)!==id);
  R=R.filter(x=>(x._qid||x.clientMsgId)!==id);
  if(cur){cur._failed=false;cur._pending=false;cur._optimistic=true;delete cur._failReason;U.set(id,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(el)Yt(el,cur,!0)}
  gn();bt();
  try{
    const res=await Zn(payload);
    if(res&&res.id&&res.id!==id){U.delete(id);yn(id)}
    if(res&&res.roomId===q)an(res,!0,null,!1);
    P2P.commit(res);wt("online");ot(3e3);Gp(res,payload._gate,id);
  }catch(err){
    if(err&&err.retryable&&vn(payload)){
      if(cur){cur._optimistic=true;cur._pending=true;cur._failed=false;U.set(id,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(el)Yt(el,cur,!0)}
      gt(T_("pendingKept"));
      setTimeout(wn,2500);
    }else{
      fn(payload,err);
      if(cur){cur._optimistic=false;cur._pending=false;cur._failed=true;cur._failReason=String(err&&err.message||"送信に失敗しました").slice(0,140);U.set(id,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(id)}"]`);if(el)Yt(el,cur,!1)}
      gt(String(err&&err.message||"送信に失敗しました"));
    }
    wt("error");
  }
}
function fmAutoRetryable(t){if(!t)return!1;if(t.retryable)return!0;const sc=t.httpStatus||0;return 429===sc||503===sc||408===sc||sc>=500}
function fn(e,t){delete e.captchaToken;delete e._captchaTried;delete e._localGuardTried;delete e.botScore;delete e._imageGuardRetried;const n=e.clientMsgId||e._qid||Jn(),a={...e,clientMsgId:n,_qid:n,_failed:!0,_auto:fmAutoRetryable(t),_autoTries:e._autoTries||0,
_failReason:String(t&&t.message||"送信に失敗しました").slice(0,140),_failedAt:Date.now()},o=R.findIndex((e=>(e._qid||e.clientMsgId)===n));if(o>=0)R.splice(o,1);B=B.filter(e=>(e._qid||e.clientMsgId)!==n);B.push(a);B=B.slice(-30);const cur=U.get(n);if(cur){cur._optimistic=!1;cur._pending=!1;cur._failed=!0;cur._failReason=a._failReason;U.set(n,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(n)}"]`);if(el)Yt(el,cur,!1)}gn();hn();return!0}async function fmAutoResendFailed(){if(window.__fmAutoResending||!navigator.onLine||!B.length)return;window.__fmAutoResending=!0;try{const now=Date.now();for(const e of [...B]){if(!e||!e._auto||e.roomId!==q)continue;const age=now-(e._failedAt||0);if(age<2e4||age>6e5)continue;if((e._autoTries||0)>=3)continue;e._autoTries=(e._autoTries||0)+1;B=B.filter((x=>(x._qid||x.clientMsgId)!==(e._qid||e.clientMsgId)));gn();try{const t=await Zn(e);if(t&&t.id&&t.id!==e._qid){U.delete(e._qid);yn(e._qid)}t&&t.roomId===q&&an(t,!0);t&&P2P.commit(t);t&&Gp(t,e._gate,e.clientMsgId);gt("送信できなかったメッセージを自動で再送しました")}catch(err){fn(e,err)}}}finally{window.__fmAutoResending=!1}}
function gn(){try{return l("f-outbox",R.length?JSON.stringify(R):""),l("f-failed-outbox",B.length?JSON.stringify(B):""),!0}catch(e){return!1}}function vn(e){delete e.captchaToken;delete e._captchaTried;delete e._localGuardTried;delete e.botScore;delete e._imageGuardRetried;if(e._qid=e.clientMsgId,
R.some((t=>t._qid===e._qid)))return!0;if(R.length>=25)return!1;R.push(e);let t="";try{t=JSON.stringify(R)}catch(e){return R.pop(),!1}if(t.length>18e5)return R.pop(),!1;try{
l("f-outbox",t)}catch(e){return R.pop(),!1}return hn(),!0}function renderFoamiaQueue(){const modal=a("queueModal"),list=a("queueList");if(!modal||!list)return;list.replaceChildren();const items=[...R,...B].filter((e,i,arr)=>arr.findIndex(x=>(x._qid||x.clientMsgId)===(e._qid||e.clientMsgId))===i);a("queueSummary").textContent=`送信待ち ${items.filter(x=>!x._failed).length}件 · 失敗保管 ${items.filter(x=>x._failed).length}件`;if(!items.length){const empty=document.createElement("div");empty.className="muted";empty.textContent=T_("noOutbox");list.appendChild(empty)}items.forEach(e=>{const box=document.createElement("div");box.className="queue-item";const head=document.createElement("strong");head.textContent=e._failed?"送信失敗・保管中":"送信待ち";head.style.color=e._failed?"#c2410c":"var(--teal-dark)";const body=document.createElement("div");body.textContent=e.text||((e.meta&&e.meta.type)==="video"?"[動画]":(e.meta&&e.meta.type)==="poll"?"[投票]":"[添付]");const reason=document.createElement("small");reason.textContent=e._failReason||"";const row=document.createElement("div");row.className="queue-actions";const retry=document.createElement("button");retry.type="button";retry.className="filter-chip";retry.textContent="再送";retry.addEventListener("click",()=>{const id=e._qid||e.clientMsgId;B=B.filter(x=>(x._qid||x.clientMsgId)!==id);R=R.filter(x=>(x._qid||x.clientMsgId)!==id);if(R.length<25){e._failed=false;delete e._failReason;delete e._failedAt;e._tries=0;R.push(e)}else{e._failed=true;e._failReason=e._failReason||"送信待ち枠が満杯です。空きができてから再送してください";B.push(e)}gn();hn();renderFoamiaQueue();if(navigator.onLine)wn()});const discard=document.createElement("button");discard.type="button";discard.className="filter-chip";discard.textContent="破棄";discard.addEventListener("click",()=>{const id=e._qid||e.clientMsgId;R=R.filter(x=>(x._qid||x.clientMsgId)!==id);B=B.filter(x=>(x._qid||x.clientMsgId)!==id);P2P.reject(id,e.roomId);gn();yn(id);hn();renderFoamiaQueue()});row.append(retry,discard);box.append(head,body,reason,row);list.appendChild(box)});modal.classList.add("open")}
function yn(e){const t=document.querySelector(`.message[data-id="${CSS.escape(e)}"]`)
;t&&(t.querySelectorAll("img").forEach((e=>e.removeAttribute("src"))),t.remove())}async function wn(){if(!Ye&&R.length&&navigator.onLine){Ye=!0;try{
const now=Date.now(),deferred=R.filter(e=>!e._failed&&e._deferredBatch&&Number(e._batchAfter||0)<=now);
if(deferred.length){const first=deferred[0],batch=deferred.filter(e=>e.roomId===first.roomId&&e.clientToken===first.clientToken).slice(0,4);
batch.forEach(e=>{e.clientMsgId=e.clientMsgId||e._qid||Jn();e._qid=e._qid||e.clientMsgId;e._tries=(e._tries||0)+1});
const active=batch.filter(e=>e._tries<=8);batch.filter(e=>e._tries>8).forEach(e=>{P2P.reject(e._qid,e.roomId);fn(e,new Error("再送の上限に達しました"))});gn();hn();
if(active.length){try{const reply=await dt("sendMessageBatch",active.map(e=>{const p=Object.assign({},e,{slimAck:true});delete p._gate;return p})),results=reply&&Array.isArray(reply.results)?reply.results:[];
for(const [i,e] of active.entries()){const r=results[i];if(r&&r.ok&&r.message){R=R.filter(x=>x._qid!==e._qid);yn(e._qid);if(r.message.roomId===q)an(r.message,!0);P2P.commit(r.message);__fmSarashinaAfterSend(e,r.message);wt("online");Gp(r.message,e._gate,e.clientMsgId)}else if(r&&(r.code==="image_guard_invalid"||r.code==="image_guard_required"||r.httpStatus===428)&&!e._imageGuardRetried&&fmCollectPostImages(e).length){e._imageGuardRetried=1;try{const __fmGuardItems=fmCollectPostImages(e).map(dataUrl=>({dataUrl}));e.imageGuardTokens=await fmCallSarashinaImageGuard(__fmGuardItems,Be,{force:true});if(__fmGuardItems[0])e.imageUrl=__fmGuardItems[0].dataUrl;if(e.meta&&e.meta.type==="images"&&Array.isArray(e.meta.images))e.meta=Object.assign({},e.meta,{images:__fmGuardItems.map(item=>item.dataUrl)});e._batchAfter=Date.now()+800}catch(__fmGuardErr){P2P.reject(e._qid,e.roomId);fn(e,__fmGuardErr instanceof Error?__fmGuardErr:new Error(String(__fmGuardErr&&__fmGuardErr.message||"画像を判定できませんでした")));gt(T_("bulkSavePartial"))}}else if(r&&r.retryable){e._batchAfter=Date.now()+Math.min(30000,1200*Math.pow(2,Math.min(5,e._tries)))}else{P2P.reject(e._qid,e.roomId);fn(e,new Error(r&&r.error||"保存に失敗しました"));gt(T_("bulkSavePartial"))}}gn();hn();
}catch(err){active.forEach(e=>{e._batchAfter=Date.now()+Math.min(30000,1500*Math.pow(2,Math.min(5,e._tries)));e._lastBatchError=String(err&&err.message||"通信エラー").slice(0,100)});gn()}}
}
for(const e of [...R])if(!e._failed&&!e._deferredBatch&&e.roomId===q){e.clientMsgId=e.clientMsgId||e._qid||Jn();e._qid=e._qid||e.clientMsgId;if((e._tries=(e._tries||0)+1)>8){P2P.reject(e._qid,e.roomId);fn(e,new Error("再送の上限に達しました"));gt(T_("pendingSendFailed"));continue}try{e._retry=!0;const t=await Zn(e);R=R.filter((t=>t._qid!==e._qid)),gn();if(t&&t.id&&t.id!==e._qid){U.delete(e._qid);yn(e._qid)}t&&t.roomId===q&&an(t,!0),t&&P2P.commit(t),wt("online"),t&&Gp(t,e._gate,e.clientMsgId)}catch(t){if(t.retryable)break;P2P.reject(e._qid,e.roomId);fn(e,t);gt("保留中のメッセージを送れませんでした: "+t.message)}}
}finally{Ye=!1,bt(),R.some((e=>!e._failed&&(e.roomId===q||e._deferredBatch)))&&navigator.onLine&&setTimeout(wn,2500)}}}document.querySelectorAll(".view-tab").forEach((e=>e.addEventListener("click",(()=>rn(e.dataset.view))))),
document.querySelectorAll("[data-lib]").forEach((e=>e.addEventListener("click",(()=>{document.querySelectorAll("[data-lib]").forEach((e=>e.classList.remove("active"))),e.classList.add("active"),
ce=e.dataset.lib,on()}))));const bn=()=>_.find((e=>e.id===q))||{id:q,name:"デフォルト",topic:"",slowModeSec:0},En=()=>{document.title=(qe>0?`(${qe}) `:"")+"Foamia Chat | 学生向けの誰でも使える匿名オープンチャット"};

function xn(){
const e=k.includes(q),t=a("toggleCurrentRoomFav");t&&(t.replaceChildren(fmSvg("star",18,e)),t.classList.toggle("is-favorite",e),t.title=e?"お気に入りから解除":"このルームをお気に入りに登録",t.setAttribute("aria-label",t.title),
t.setAttribute("aria-pressed",e?"true":"false"));const n=a("favRoomCount");n&&(n.textContent=k.length>99?"99+":String(k.length),n.style.display=k.length?"grid":"none")}function Ln(){const e=bn()
;a("roomTitleText").textContent=e.name;const n=a("roomOnlineBadge");n&&(n.textContent=`${O.filter((e=>e.roomId===q)).length}人`),
a("roomTopicText").textContent=(e.topic||"")+(e.slowModeSec?`  [連投制限 ${e.slowModeSec}秒]`:"");const o=t.includes(e.id),s=!(!e.ownerId||e.ownerId!==f)
;a("menuRoomSettings").style.display=!o&&s?"flex":"none",a("menuDeleteRoom").style.display=!o&&s?"flex":"none",xn(),En(),fmApplyInmuRoomUi()}function kn(e){e&&(C=[e,...C.filter((t=>t!==e))].slice(0,20),
l("f-recent-rooms",JSON.stringify(C)))}function Cn(e){k.includes(e)?(k=k.filter((t=>t!==e)),gt(T_("unstarredRoom"))):(k.length>=100&&k.shift(),k.push(e),gt(T_("starredRoom"))),
l("f-fav-rooms",JSON.stringify(k)),xn(),a("roomsModal").classList.contains("open")&&Mn()}function Sn(){
K&&!K.deleted?(a("pinBannerText").textContent=`${K.senderName}: ${K.text||(K.meta&&"poll"===K.meta.type?"[投票]":K.meta&&("embed"===K.meta.type||"card"===K.meta.type)?"[埋め込み]":K.meta&&"for314"===K.meta.type?"[for314]":K.meta&&"video"===K.meta.type?"[動画]":"[写真]")}`,
a("pinBanner").classList.add("visible")):a("pinBanner").classList.remove("visible")}function Mn(){const e=a("roomSearchInput").value.trim().toLowerCase(),t=a("roomsList");t.replaceChildren(),
document.querySelectorAll("[data-room-filter]").forEach((e=>e.classList.toggle("active",e.dataset.roomFilter===S)));const n=new Map(_.map((e=>[e.id,e])));let o=[]
;if("favorites"===S)o=k.map((e=>n.get(e))).filter(Boolean);else if("recent"===S)o=C.map((e=>n.get(e))).filter(Boolean);else{const e=new Set;[...k,...C,..._.map((e=>e.id))].forEach((t=>{
const a=n.get(t);a&&!e.has(t)&&(o.push(a),e.add(t))}))}if(o=o.filter((t=>{const n=String(t.name||"").trim()
;return t.id===INMU_CHAT_ROOM_ID?fmInmuSearchMatches(e):!("おかず"===n&&!e.includes("おかず"))&&(!e||n.toLowerCase().includes(e)||String(t.topic||"").toLowerCase().includes(e))})),!o.length){const n=document.createElement("div")
;return n.className="room-empty",n.textContent=e?"検索条件に一致するルームはありません":"favorites"===S?"お気に入りはまだありません。ルーム一覧のお気に入りボタンから登録できます。":"recent"===S?"最近使ったルームはまだありません。ルームを開くとここに表示されます。":"利用できるルームがありません",
void t.appendChild(n)}o.forEach((e=>{const n=document.createElement("div");n.className="list-item room-entry",e.id===q&&(n.style.borderColor="var(--teal)");const a=document.createElement("button")
;a.type="button",a.className="room-entry-main";const o=document.createElement("span");o.className="room-entry-name",o.textContent=(e.id===q?"● ":"")+(e.name||"名称未設定")
;const s=document.createElement("span");s.className="room-entry-meta";const r=[];e.topic&&r.push(e.topic),e.id===q&&r.push("現在のルーム"),P[e.id]&&r.push("下書きあり"),M.includes(e.id)&&r.push("通知オフ")
;const i=O.filter((t=>t.roomId===e.id)).length;r.push(`${i}人オンライン`),s.textContent=r.join(" ・ "),a.append(o,s),a.addEventListener("click",(()=>In(e.id)));const c=document.createElement("button")
;c.type="button",c.className="room-entry-action";const d=k.includes(e.id);c.replaceChildren(fmSvg("star",16,d)),c.style.color=d?"#e6a528":"var(--muted)",c.title=d?"お気に入りから解除":"お気に入りに登録",
c.setAttribute("aria-label",c.title),c.setAttribute("aria-pressed",d?"true":"false"),c.addEventListener("click",(()=>Cn(e.id)));const m=document.createElement("button");m.type="button",
m.className="room-entry-action",m.replaceChildren(fmSvg(M.includes(e.id)?"bellOff":"bell",15)),m.title=M.includes(e.id)?"このルームの通知音を戻す":"このルームの通知音を消す",m.setAttribute("aria-label",m.title),m.addEventListener("click",(()=>{
M.includes(e.id)?M=M.filter((t=>t!==e.id)):M.push(e.id),l("f-muted-rooms",JSON.stringify(M)),Mn()})),n.append(a,c,m),t.appendChild(n)}))}function fmGetUrlRoom(){try{const e=new URLSearchParams(location.search).get("room");return e?String(e).trim():""}catch{return""}}function fmSyncRoomUrl(e,t){try{if(!e)return;if("true"===document.documentElement.dataset.foamiaEmbedded||document.getElementById("nx-foamia-root"))return;const n=location.pathname||"/";if(!/^\/c(?:\/(?:index\.html)?)?$/.test(n))return;const a=new URL(location.href);a.pathname="/c/",a.searchParams.set("room",String(e));const r=a.pathname+a.search+a.hash;r!==location.pathname+location.search+location.hash&&("push"===t?history.pushState({room:String(e)},"",r):history.replaceState({room:String(e)},"",r))}catch{}}window.addEventListener("popstate",()=>{try{if(!window.__FOAMIA_BOOTED__)return;const e=fmGetUrlRoom()||"default";e&&e!==q&&Array.isArray(_)&&_.some((t=>t&&t.id===e))&&In(e,{fromPopstate:!0})}catch{}});async function In(e,t){e!==q?(fmChat.closeWs(),window.__fmLastPresSig="",P2P.reset(),pt(),kn(e),q=e,ge=Number(ye[e]||0),
ve=!1,a("reactionPopover")?.classList.remove("open"),Ne=null,U.clear(),fmReplyMap.clear(),fmLastAuthorUiState.clear(),V=!1,J=!1,Z=0,X=!1,G=null,Q="",K=null,Ue=0,Xe=0,fmPrunedIds.clear(),Ze=0,ut.forEach((e=>clearTimeout(e))),ut.clear(),Qe=[],fmLastTypingKey="\0",fmRenderTypingUsers([]),An(),
a("messagesInner").querySelectorAll("img").forEach((e=>e.removeAttribute("src"))),a("messagesInner").querySelectorAll("video").forEach((e=>{try{e.pause()}catch(_){}e.removeAttribute("src");try{e.load()}catch(_){}})),a("messagesInner").replaceChildren(),a("messagesInner").dataset.lastDate="",a("emptyState").style.display="block",
a("messageInput").value=P[e]||"",Sn(),Ln(),ua("roomsModal"),"chat"!==ie?rn("chat"):"undefined"!=typeof F314&&F314.syncRoom(isFor314Room_()),(!t||!t.fromPopstate)&&fmSyncRoomUrl(e,"push"),hn(),wt("syncing"),ot(),await pn()):ua("roomsModal")}function An(){Ie=null,Ae=null,
a("modeBanner")?.classList.remove("visible")}function Nn(e){/* 9.1.9.139: 編集中に返信へ切り替えたら、編集文を残さず下書きへ戻す（取消ボタンと同じ） */if(Ae){a("messageInput").value=P[q]||"";a("messageInput").style.height=""}An(),Ie={id:e.id,senderName:e.senderName,text:e.text||"[写真]"},a("modeBannerTag")?.replaceChildren(fmSvg("reply",14),document.createTextNode(` ${e.senderName} さんに返信`)),
(a("modeBannerText")||{}).textContent=e.text||"[写真]",a("modeBanner")?.classList.add("visible"),a("messageInput").focus()}function Tn(e){An(),Ae={id:e.id,text:e.text},
(a("modeBannerTag")||{}).textContent="メッセージを直しています",(a("modeBannerText")||{}).textContent=e.text,a("modeBanner")?.classList.add("visible"),a("messageInput").value=e.text,a("messageInput").focus()}
a("cancelModeBtn")?.addEventListener("click",(()=>{if(Ae){a("messageInput").value=P[q]||"";a("messageInput").style.height=""}An()}));const Rn=e=>{e&&f&&e.authorId},fmReactInFlight=new Set;async function Bn(e,t){a("reactionPopover")?.classList.remove("open");Ne=null;const rRoom=q,rk=rRoom+"|"+e+"|"+t;if(fmReactInFlight.has(rk))return;fmReactInFlight.add(rk);try{
const n=await fmChat.rpc("react",{roomId:rRoom,messageId:e,clientToken:u,emoji:t},()=>lt("toggleReaction",rRoom,e,u,t)).then(r=>r&&r.message?r.message:r);if(n&&rRoom===q){an(n);Rn(n);P2P.broadcastReaction(n.id,t);ot(3e3)}}catch(e){gt(e.message)}finally{fmReactInFlight.delete(rk)}}async function Pn(e){const rRoom=q;try{const t=await fmChat.rpc("pin",{roomId:rRoom,messageId:e,clientToken:u},()=>lt("pinMessage",rRoom,e,u));if(rRoom===q){K=t&&t.pinnedMessage||null;Sn();ot(3e3)}gt(e?"上に固定しました":"固定を外しました")}catch(e){gt(e.message)}}const Fn={sexual:"性的な内容",hate_and_discrimination:"差別・ヘイト",violence_and_threats:"暴力・脅迫",dangerous_and_criminal_content:"危険・犯罪行為",selfharm:"自傷",health:"健康",financial:"金融",law:"法律",pii:"個人情報"};
async function Gn(e){
  // この追加NGワード検査は任意。オフでもWorker側の必須のSarashina Guard検査は継続する。
  if(!x.clefGuard||!e||!String(e).trim())return{ok:!0,unverified:!1};
  // 端末内で判定できたらサーバーAIは呼ばない(失敗した時だけ下の確認へ進む)。
  const local=await fmLocalTextGuard(String(e).slice(0,4000));
  if(local)return local.decision==="FLAG"?{ok:!1,reason:fmLocalGuardFlagged().message}:{ok:!0,unverified:!1};
  try{
    const d=await Promise.race([
      lt("clefGuardCheck",u,String(e).slice(0,4000)),
      o(8000).then(()=>null)
    ]);
    if(d&&d.disabled)return{ok:!0};if(d&&d.available&&"FLAG"===d.decision){
      const cats=(d.detected||[]).filter((v,i,a)=>a.indexOf(v)===i).map(v=>Fn[v]||v);
      return{ok:!1,reason:"追加NGワードチェックで一致したため、投稿を取り消しました"+(cats.length?`（${cats.join("・")}）`:"")};
    }
    return{ok:!0,unverified:!(d&&d.available&&d.checked!==!1)};
  }catch{return{ok:!0,unverified:!0}}
}function Gp(e,t,n){if(!t)return;Gn(t).then((a=>{if(a&&!a.ok){blockedIds.add(n);blockedIds.add(e.id);blockedIds.size>1000&&blockedIds.delete(blockedIds.values().next().value);U.delete(e.id);yn(e.id);P2P.reject(n,e.roomId);fmChat.rpc("delete",{roomId:e.roomId,messageId:e.id,clientToken:u},(()=>lt("deleteMessage",e.roomId,e.id,u))).catch((()=>{}))}else if(a&&a.unverified===!0&&e&&e.id){const rId=e.roomId||q,cur=U.get(e.id)||e;cur.meta=Object.assign({},cur.meta||{},{guardUnverified:!0,guardFlow:!0});U.set(e.id,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(e.id)}"]`);if(el)Yt(el,cur,!1);fmEnqueuePendingUnverified(rId,e.id);fmSyncUnverifiedWithRetry(rId,e.id,0)}})).catch((()=>{}))}let Vn={y:"",h:"",r:"",t:0};function Jn(){
try{if(crypto.randomUUID)return crypto.randomUUID()}catch{}return"m_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10)}function Kn(e,t){
return e&&t&&!e.deleted&&e.id===t.clientMsgId&&(!e.imageUrl&&t.imageUrl&&(e.imageUrl=t.imageUrl),!e.meta&&t.meta&&(e.meta=t.meta)),e}/* 9.1.9.16: @Sarashina は投稿した本人の画面が /__chat/sarashina を呼んで返信させる（Worker Cron 廃止）。本人の AI 利用枠が使われる。 */
const __fmSaiRe=/[@＠]sarashina(?![A-Za-z0-9_])/i,__fmSaiAsked=new Set;
/* 9.1.9.155: @なしでもAIを呼ぶ投稿を自動検知（サーバー側 sarashinaAutoCall と同じ判定・保守的） */
const __fmSaiAutoCall=/(?:^|[^A-Za-z0-9_])(?:AI|ＡＩ|エーアイ|sarashina|さらしな|サラシナ|foamspark|フォームスパーク|フォアムスパーク)(?![A-Za-z0-9_])/i;
const __fmSaiAutoAsk=/(教えて|答えて|聞きたい|聞かせて|質問|調べて|検索して|翻訳して|要約して|計算して|考えて|作って|書いて|どう思う|おすすめ|って何|ってなに|とは[？?]|ですか|ますか|でしょうか|できる[？?]|してほしい|してください|お願い)/;
const __fmSaiAutoExclude=/(AI|ＡＩ|エーアイ|sarashina|さらしな|サラシナ|foamspark)[^。！？!?\n]{0,16}(じゃない|ではない|じゃね|聞くな|呼ぶな|うるさい|黙れ|に聞いた|に教えてもらった|が言ってた|の話|について話|ってすごい|って便利|って怖い|が教えてくれた|に質問した|に翻訳してもらった|おすすめの[^。！？!?\n]{0,10}行って|質問しないで|質問するのやめて|質問しようと思う|質問コーナー|に詳しい人)/i;
function __fmSarashinaAutoCall(text){const t=String(text||"").trim();if(t.length<4||t.length>500)return false;if(__fmSaiRe.test(t))return false;if(/@(everyone|all)(?![A-Za-z0-9_])/i.test(t))return false;if(/[@＠][A-Za-z0-9_぀-ヿ一-鿿]{1,20}/.test(t))return false;if(!__fmSaiAutoCall.test(t))return false;if(__fmSaiAutoExclude.test(t))return false;if(/(教えてもらった|聞いた話|と言っていた|だそうです|らしいよ|らしいね|教えてくれた|質問した|ありがとう)/.test(t))return false;if(/^[>＞「『]/.test(t)||/って言ってた|と言ってた/.test(t))return false;if(/^(みんな|誰か|だれか)[、,]/.test(t))return false;if(/^(?!AI|ＡＩ|エーアイ|sarashina|さらしな|サラシナ|foamspark|ねえ|ねぇ)[^、。！？!?\s]{1,12}[、,][^。！？!?\n]*(AI|ＡＩ|エーアイ|sarashina|さらしな|サラシナ|foamspark)/i.test(t))return false;if(__fmSaiAutoAsk.test(t))return true;return /^(?:ねえ|ねぇ)?\s*(AI|ＡＩ|エーアイ|sarashina|さらしな|サラシナ|foamspark)(?:さん|ちゃん|くん)?\s*[、,：:\s][^。！？!?\n]{0,40}[？?]\s*$/i.test(t)}
function __fmSarashinaAfterSend(e,t){try{
const text=String((e&&e.text)||(t&&t.text)||""),rid=String((e&&(e.replyToId||(e.replyTo&&e.replyTo.id)))||(t&&t.replyToId)||"");
if(!e||!(__fmSaiRe.test(text)||rid.startsWith("sai_")||(!rid&&__fmSarashinaAutoCall(text))))return;
const id=String(t&&t.id||e.clientMsgId||""),roomId=String(t&&t.roomId||e.roomId||"default");
if(!id||(t&&t.authorId==="sarashina-ai"))return;const key=roomId+"\u0000"+id;if(__fmSaiAsked.has(key))return;__fmSaiAsked.add(key);
const pendingId="sai_pending_"+id;let done=false,pendingShown=false;
const removePending=()=>{if(!pendingShown)return;pendingShown=false;try{U.delete(pendingId)}catch{}try{yn(pendingId)}catch{}};
const showPending=()=>{if(done||pendingShown||roomId!==q||typeof an!=="function")return;
try{if(U.has("sai_"+id))return}catch{}
pendingShown=true;
an({id:pendingId,roomId,senderName:"Sarashina",text:"回答を考えています…",imageUrl:"",videoUrl:"",timestamp:Date.now(),authorId:"sarashina-ai",senderAvatar:"https://foamia.web.app/assets/sarashina-bot.png",replyToId:id,replySender:String(e.senderName||"").slice(0,20),replyText:text.slice(0,120),reactions:{},meta:null,deleted:false,updatedAt:0,_optimistic:true,_pending:true},true,null,false,false,true);
try{const el=document.querySelector('.message[data-id="'+CSS.escape(pendingId)+'"]');if(el){el.style.opacity=".55";const b=el.querySelector(".bubble");if(b)b.style.fontStyle="italic"}}catch{}};
const pendingTimer=setTimeout(showPending,1000);
const watchTimer=setInterval(()=>{try{if(U.has("sai_"+id)){done=true;clearTimeout(pendingTimer);clearInterval(watchTimer);removePending()}}catch{}},500);
const finish=()=>{done=true;clearTimeout(pendingTimer);clearInterval(watchTimer);removePending()};
(async()=>{const base=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})();
const body={roomId,messageId:id,clientToken:String(e.clientToken||(e.presence&&e.presence.token)||"")};
try{const api=window.__foamiaAccountSession;if(api&&typeof api.getChatSession==="function"){
let st=0;const s=await Promise.race([(async()=>{await Promise.resolve(window.__foamiaAccountSessionReady);return api.getChatSession(body.clientToken)})(),new Promise(r=>{st=setTimeout(()=>r(null),5000)})]).finally(()=>{if(st)clearTimeout(st)});
if(s&&s.token)body.accountSession=s.token}}catch{}
let lastErr=null;
for(let attempt=0;attempt<3;attempt++){
if(attempt)await new Promise(r=>setTimeout(r,attempt===1?2000:5000));
const ctrl=typeof AbortController!=="undefined"?new AbortController():null,tm=ctrl?setTimeout(()=>ctrl.abort(),90000):0;
try{const res=await fetch(base+"/__chat/sarashina",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:ctrl?ctrl.signal:undefined});
const d=await res.json().catch(()=>({}));
if(res.ok){finish();if(d&&d.message&&d.message.roomId===q&&typeof an==="function")an(d.message,true,null,false,false,true);return}
lastErr={status:res.status,error:String(d&&d.error||"返信できませんでした")};
if(res.status!==404&&res.status<500)break;
}catch(err){lastErr={status:0,error:err&&err.name==="AbortError"?"Sarashina の返信がタイムアウトしました":"Sarashina に接続できませんでした"}}
finally{if(tm)clearTimeout(tm)}}
finish();__fmSaiAsked.delete(key);
if(typeof gt==="function")gt(lastErr&&lastErr.status?"Sarashina: "+lastErr.error:(lastErr&&lastErr.error||"Sarashina に接続できませんでした"));
})()}catch{}}

/* ボット対策: サーバーが captcha_required を返したら reCAPTCHA を出して通ったら再送 */
const FM_RECAPTCHA_SITE_KEY="6LceA0cuAAAAAA2wkhxhAqOzz1lFXwJvnPfQcJ9L";
function fmAskCaptcha(){
 return new Promise((resolve,reject)=>{
  const old=document.getElementById("fmCaptchaOverlay");if(old){if(typeof old.__fmCancel==="function")old.__fmCancel();else old.remove();}
  const ov=document.createElement("div");ov.id="fmCaptchaOverlay";
  ov.style.cssText="position:fixed;inset:0;z-index:100002;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px";
  const box=document.createElement("div");
  box.style.cssText="background:var(--surface,#fff);color:var(--ink,#111);border-radius:14px;padding:20px;max-width:380px;width:100%;text-align:center";
  box.replaceChildren();const capTitle=document.createElement("div");capTitle.style.cssText="font-weight:800;margin-bottom:6px";capTitle.textContent=T_("capTitle");const capDesc=document.createElement("div");capDesc.style.cssText="font-size:13px;opacity:.75;margin-bottom:10px";capDesc.textContent=T_("capDesc");const capStatus=document.createElement("div");capStatus.id="fmCaptchaStatus";capStatus.style.cssText="font-size:12px;opacity:.65;margin-bottom:8px;min-height:1em";const capWidget=document.createElement("div");capWidget.id="fmCaptchaWidget";capWidget.style.cssText="display:flex;justify-content:center;min-height:78px";const capActions=document.createElement("div");capActions.style.cssText="margin-top:14px;display:flex;flex-direction:column;gap:9px";const mkCapBtn=(id,css,txt)=>{const b=document.createElement("button");b.type="button";b.id=id;b.style.cssText=css;b.textContent=txt;return b};capActions.append(mkCapBtn("fmCaptchaTurnstile","display:none;border:0;background:transparent;color:#1668c8;cursor:pointer;font-size:13px;text-decoration:underline",T_("capTryTurnstile")),mkCapBtn("fmCaptchaRetry","display:none;border:0;background:transparent;color:#1668c8;cursor:pointer;font-size:13px;text-decoration:underline",T_("capRetry")),mkCapBtn("fmCaptchaCancel","border:0;background:transparent;opacity:.7;cursor:pointer",T_("capCancel")));box.append(capTitle,capDesc,capStatus,capWidget,capActions);
  ov.appendChild(box);document.body.appendChild(ov);
  let settled=false;const loadTo=setTimeout(showFallback,8000);
  const onKey=ev=>{if(ev.key==="Escape")done(reject,new Error("確認がキャンセルされました"))};
  const done=(fn,v)=>{if(settled)return;settled=true;clearTimeout(loadTo);document.removeEventListener("keydown",onKey);ov.remove();fn(v)};
  ov.__fmCancel=()=>done(reject,new Error("確認がキャンセルされました"));
  document.addEventListener("keydown",onKey);
  const status=box.querySelector("#fmCaptchaStatus");
  function showFallback(){
   const tb=box.querySelector("#fmCaptchaTurnstile"),rb=box.querySelector("#fmCaptchaRetry");
   if(window.FOAMIA_TURNSTILE_SITE_KEY)tb.style.display="block";
   rb.style.display="block";
   status.textContent=T_("capLoadFail");
  }
  box.querySelector("#fmCaptchaCancel").addEventListener("click",()=>done(reject,new Error("確認がキャンセルされました")));
  box.querySelector("#fmCaptchaRetry").addEventListener("click",()=>location.reload());
  box.querySelector("#fmCaptchaTurnstile").addEventListener("click",()=>{
   status.textContent=T_("capTurnstileLoading");
   const w=box.querySelector("#fmCaptchaWidget");w.replaceChildren();
   const renderT=()=>{try{window.turnstile.render(w,{sitekey:String(window.FOAMIA_TURNSTILE_SITE_KEY),callback:t=>done(resolve,{token:t,provider:"turnstile"}),"error-callback":()=>{status.textContent=T_("capTurnstileFail")}})}catch(e){status.textContent=T_("capTurnstileFail")}};
   if(window.turnstile&&window.turnstile.render)renderT();
   else{const sc=document.createElement("script");sc.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";sc.async=true;sc.onload=()=>{(window.turnstile&&window.turnstile.ready?window.turnstile.ready(renderT):renderT())};sc.onerror=()=>{status.textContent=T_("capTurnstileFail")};document.head.appendChild(sc)}
  });
  const render=()=>{try{window.grecaptcha.render(box.querySelector("#fmCaptchaWidget"),{sitekey:FM_RECAPTCHA_SITE_KEY,callback:t=>done(resolve,{token:t,provider:"recaptcha"}),"error-callback":()=>showFallback(),"expired-callback":()=>showFallback()})}catch(e){showFallback()}};
  if(window.grecaptcha&&window.grecaptcha.render){clearTimeout(loadTo);render()}
  else{const sc=document.createElement("script");sc.src="https://www.google.com/recaptcha/api.js?render=explicit";sc.async=true;sc.onload=()=>window.grecaptcha.ready(render);sc.onerror=()=>{clearTimeout(loadTo);showFallback()};document.head.appendChild(sc)}
 });
}

/* ボット対策: 操作の機械っぽさを測る(v2)。
   - タッチ端末ではマウス不在をペナルティにしない
   - 単一シグナルだけでは高スコアにしない(複合判定)
   - 起動直後・最初の数送信はグレース期間(誤検知低減)
   - スクロールや豊富な操作は「人間の余地」として減点 */
const __fmBot={t0:Date.now(),mouse:0,mouseVar:0,lastX:0,lastY:0,lastT:0,keys:[],touch:0,clicks:0,scrolls:0,sends:0};
try{
 addEventListener("mousemove",e=>{const n=Date.now();if(__fmBot.lastT){const dt=n-__fmBot.lastT;const dx=e.clientX-__fmBot.lastX,dy=e.clientY-__fmBot.lastY;const v=Math.sqrt(dx*dx+dy*dy)/Math.max(1,dt);__fmBot.mouseVar+=Math.abs(v-(__fmBot._v||0));__fmBot._v=v}__fmBot.lastX=e.clientX;__fmBot.lastY=e.clientY;__fmBot.lastT=n;__fmBot.mouse++},{passive:true});
 addEventListener("keydown",()=>{__fmBot.keys.push(Date.now());if(__fmBot.keys.length>40)__fmBot.keys.shift()},{passive:true});
 addEventListener("touchstart",()=>{__fmBot.touch++},{passive:true});
 addEventListener("click",()=>{__fmBot.clicks++},{passive:true});
 addEventListener("scroll",()=>{__fmBot.scrolls++},{passive:true});
}catch{}
function fmBotScore(){
 try{
  let score=0;
  const touchDevice=__fmBot.touch>2&&__fmBot.mouse<3;
  const dwell=Date.now()-__fmBot.t0;
  const grace=dwell<90*1000||__fmBot.sends<3;
  let autoSig=0,pointerSig=0,cadenceSig=0;
  if(navigator.webdriver)autoSig+=30;
  if(!navigator.languages||!navigator.languages.length)autoSig+=8;
  if(touchDevice){
   if(__fmBot.touch===0)pointerSig+=16;
  }else{
   if(__fmBot.mouse===0)pointerSig+=20;
   else if(__fmBot.mouseVar<2)pointerSig+=12;
  }
  if(__fmBot.keys.length>=5){
   const iv=[];for(let i=1;i<__fmBot.keys.length;i++)iv.push(__fmBot.keys[i]-__fmBot.keys[i-1]);
   const mean=iv.reduce((a,b)=>a+b,0)/iv.length;
   if(mean>0){
    const sd=Math.sqrt(iv.reduce((a,b)=>a+(b-mean)*(b-mean),0)/iv.length);
    if(mean<80&&sd/mean<0.08&&__fmBot.keys.length>=15)cadenceSig+=22;
    else if(sd/mean<0.1)cadenceSig+=14;
   }
  }else if(!touchDevice&&__fmBot.mouse===0&&__fmBot.touch===0)pointerSig+=6;
  if(dwell<3000)score+=12;else if(dwell<8000)score+=5;
  score+=autoSig+pointerSig+cadenceSig;
  const classes=(autoSig>0?1:0)+(pointerSig>0?1:0)+(cadenceSig>0?1:0);
  if(__fmBot.scrolls>2)score=Math.max(0,score-8);
  if(__fmBot.mouse>80||__fmBot.touch>10)score=Math.max(0,score-6);
  if(classes<=1)score=Math.min(score,55);
  if(grace)score=Math.min(score,45);
  return Math.max(0,Math.min(100,Math.round(score)));
 }catch(e){return 0}
}
async function Zn(e){await fmPreflightTextModeration(e);let t;e.slimAck=!0;for(let n=0;n<6;n++){n>0&&(e._retry=!0);try{if(typeof e.senderAvatar==="string"&&/^data:image\/(?:jpeg|png);base64,/i.test(e.senderAvatar)){
/* 9.1.9.33: 保存済みアイコンがWorkerの受け入れ上限(49,000文字)を超えていると、判定・申告に関係なく
   サーバーで毎回剥がされ、再読み込みし直してもアイコンが付かなかった。送信前に一度だけ判定可能な
   サイズへ正規化して保存し直す（見た目は同じ画像のまま圧縮するだけ）。 */
if(e.senderAvatar===y&&e.senderAvatar.length>48000){try{const __fmShrunk=await fmNormalizeSarashinaImage(e.senderAvatar,24000);if(__fmShrunk&&/^data:image\/(?:jpeg|png);base64,/i.test(__fmShrunk)&&__fmShrunk.length<=48000){y=__fmShrunk;w=__fmShrunk;try{l("foamia-avatar",__fmShrunk)}catch{};e.senderAvatar=__fmShrunk}}catch{}}
/* 9.1.9.33: 「変更したときだけ判定する」の判定材料をセッション内フラグだけに依存させない。
   送る画像が保存済みプロフィール画像(y)と同一バイト列なら、そのセッションでプロフィールを
   選り直していても既存アバターとして申告し、判定を行わない（プロフィール画像は設定時に
   判定を通して保存されるため安全）。yと異なる画像（未保存の新アイコン等）だけが判定対象。 */
/* 9.1.9.36: サーバーが既存アバター申告を受け入れなかった（判定記録が無い）画像は、次の送信で一度だけ判定する。 */
const __fmLegacy=window.__fmAvatarNeedsGuard!==e.senderAvatar&&(await fmAvatarLegacyCheck(e.senderAvatar)||e.senderAvatar===y);
if(__fmLegacy)e.senderAvatarLegacy=true;if(__fmLegacy&&(!e.senderAvatarGuardToken||fmImageGuardTokenExpiry(e.senderAvatarGuardToken)<=Date.now()+300000)){e.avatarRef=""}else if(!e.senderAvatarGuardToken||fmImageGuardTokenExpiry(e.senderAvatarGuardToken)<=Date.now()+300000){if(window.__fmAvatarGuardFailedFor&&window.__fmAvatarGuardFailedFor===e.senderAvatar){e.senderAvatar="";e.avatarRef=""}else{fmSetImageGuardPending(true);try{const cachedAvatarToken=await fmLookupImageGuardToken(e.senderAvatar);if(cachedAvatarToken){e.senderAvatarGuardToken=cachedAvatarToken;if(y&&y===e.senderAvatar)fmAvatarImageGuardToken=cachedAvatarToken;e.avatarRef=""}else{const normAv=await fmNormalizeSarashinaImage(e.senderAvatar,24000);const avatarProofs=await fmCallSarashinaImageGuard([{dataUrl:normAv}],Be);
/* 9.1.9.33: 上流の一時障害で「未検証」トークン(u1)が返ってもアイコンを外さない。
   未検証トークンはアバターには使えないため既存アバター申告で送り、次回送信時に自動で再判定する。 */
if(/^u1\./.test(String(avatarProofs[0]))){e.senderAvatar=normAv;e.senderAvatarLegacy=true;e.senderAvatarGuardToken=null;e.avatarRef="";try{gt("画像判定サービスが一時的に利用できないため、アイコン付きで送信しました。次回送信時に自動で再判定します。")}catch{}}else{
if(y&&y===e.senderAvatar){y=normAv;w=normAv;fmAvatarImageGuardToken=avatarProofs[0];fmAvatarJudgedDataUrl=normAv;try{l("foamia-avatar",normAv)}catch{}}e.senderAvatar=normAv;e.senderAvatarGuardToken=avatarProofs[0];e.avatarRef=""}}
}catch(avErr){
/* 9.1.9.33: 一時的な判定失敗（上流5xx・タイムアウト等）ではアイコンを外さず黒名単にも登録しない。
   恒常的な失敗（画像形式・サイズ・block判定）だけ、従来どおりアイコンなしで送信して案内する。 */
if(avErr&&avErr.fmTransient){e.senderAvatarLegacy=true;e.senderAvatarGuardToken=null;e.avatarRef="";try{gt("画像判定サービスが一時的に利用できないため、アイコン付きで送信しました。次回送信時に自動で再判定します。")}catch{}}else{window.__fmAvatarGuardFailedFor=e.senderAvatar;e.senderAvatar="";e.avatarRef="";e.senderAvatarGuardToken=null;try{gt("プロフィール画像を判定できなかったため、アイコンなしで送信しました。設定から画像を選び直してください。")}catch{}}
}finally{fmSetImageGuardPending(false)}}}}
const p=Object.assign({},e);delete p._gate;const r0=await fmChat.rpc("send",p,()=>dt("sendMessage",p));const t=Kn(r0&&r0.message?r0.message:r0,e);try{if(e.senderAvatar&&e.senderAvatarLegacy&&t&&!t.senderAvatar&&!window.__fmAvatarGuardFailedFor)window.__fmAvatarNeedsGuard=e.senderAvatar;else if(t&&t.senderAvatar&&window.__fmAvatarNeedsGuard===t.senderAvatar)window.__fmAvatarNeedsGuard=""}catch{}__fmSarashinaAfterSend(e,t);if(e.senderAvatar&&e.senderAvatarGuardToken&&y&&e.senderAvatar===y)fmAvatarChangedThisSession=false;return e.senderAvatar&&e.avatarRef&&(Vn.r=e.avatarRef,Vn.t=Date.now()),t}catch(a){t=a;if(a&&(a.code==="image_guard_invalid"||a.code==="image_guard_required"||a.httpStatus===428)&&(e._imageGuardRetried||0)<2&&fmCollectPostImages(e).length){e._imageGuardRetried=(e._imageGuardRetried||0)+1;const __fmGuardItems=fmCollectPostImages(e).map(dataUrl=>({dataUrl}));e.imageGuardTokens=await fmCallSarashinaImageGuard(__fmGuardItems,Be,{force:true});if(__fmGuardItems[0])e.imageUrl=__fmGuardItems[0].dataUrl;if(e.meta&&e.meta.type==="images"&&Array.isArray(e.meta.images))e.meta=Object.assign({},e.meta,{images:__fmGuardItems.map(item=>item.dataUrl)});continue}if(a&&a.code==="captcha_required"&&!e._captchaTried){e._captchaTried=1;const __cap=await fmAskCaptcha();e.captchaToken=__cap&&__cap.token;e.captchaProvider=__cap&&__cap.provider;continue}if(a&&a.code==="guard_unavailable"&&e.guardMode==="nano"&&!e._localGuardTried){e._localGuardTried=1;try{const target=fmModerationTextTarget(e);const verdict=target?await fmLocalTextGuard(target):null;if(verdict&&verdict.decision==="FLAG")throw fmLocalGuardFlagged();if(verdict){e.localGuard=verdict;delete e.guardMode;continue}}catch(err){if(err&&err.code==="local_text_guard_flagged")throw err}}if(a&&(a.code==="image_guard_invalid"||a.httpStatus===428)&&/プロフィール画像/.test(String(a.message||""))&&e.senderAvatar&&!e._avatarStrippedRetried){e._avatarStrippedRetried=1;const __fmExistingAvatar=!!e.senderAvatarLegacy;e.senderAvatar="";e.avatarRef="";e.senderAvatarGuardToken=null;delete e.senderAvatarLegacy;if(!__fmExistingAvatar){try{gt("プロフィール画像を判定できなかったため、アイコンなしで送信しました。")}catch{}}n--;continue}if(/プロフィール画像の再送/.test(String(a&&a.message))&&!e.senderAvatar&&y){
e.senderAvatar=y,e.senderAvatarGuardToken=fmAvatarImageGuardToken||null,Vn.r="",n--;continue}if(!a.retryable||!navigator.onLine)throw a;await o(((a&&("rate_limited"===a.code||429===a.httpStatus))?5e3*(n+1):(a&&503===a.httpStatus)?[2e3,5e3,1e4][Math.min(2,n)]:220*(n+1))+Math.floor(120*Math.random()))}}throw t}function Xn(e){
if(e.roomId!==q)return fn(e,new Error("送信失敗・元のルームで復元してください")),!1;const t=a("messageInput");return t.value&&e.text||pe&&e.imageUrl?(fn(e,new Error("入力欄に別の内容があるため保管しました")),
!1):(e.text&&!t.value&&(t.value=e.text,t.dispatchEvent(new Event("input",{bubbles:!0}))),e.imageUrl&&!pe&&(pe=e.imageUrl,he=Array.isArray(e.imageGuardTokens)&&e.imageGuardTokens.length===1,fmImageGuardProofs=Array.isArray(e.imageGuardTokens)?e.imageGuardTokens.slice(0,1):[],a("pendingPreview").src=pe,a("pendingName").textContent="送信に失敗した画像",
a("pendingImage").classList.add("visible")),fmRestoreMultiImages(e),!0)}async function Qn(e){if(window.__FOAMIA_MAINTENANCE__){gt(T_("maintPostBlocked"));throw new Error(T_("maintPostBlockedErr"))}const __fmImages=e&&e.imageUrl?[e.imageUrl]:e&&e.meta&&e.meta.type==="images"&&Array.isArray(e.meta.images)?e.meta.images:[];if(__fmImages.length&&(!Array.isArray(e.imageGuardTokens)||e.imageGuardTokens.length!==__fmImages.length))throw Object.assign(new Error("画像のAI判定が完了していません。画像を選び直してください。"),{code:"image_guard_required",retryable:false});const t=e.clientMsgId||Jn();e.clientMsgId=t;const n=Date.now();let ma=e.meta||null;ma&&"poll"===ma.type&&Array.isArray(ma.options)&&(ma={type:"poll",question:ma.question,
options:ma.options.map((e=>({text:String(e&&e.text||e),votes:[]})))}),an({id:t,roomId:e.roomId,senderName:e.senderName,text:e.text,imageUrl:e.imageUrl,videoUrl:e.videoDataUrl||"",timestamp:n,authorId:f,
senderAvatar:e.senderAvatar||"",replyToId:e.replyTo?e.replyTo.id:"",replySender:e.replyTo?e.replyTo.senderName:"",replyText:e.replyTo?e.replyTo.text:"",reactions:{},meta:ma,deleted:!1,updatedAt:0,
_optimistic:!0,_pending:!navigator.onLine},!0,null,!0);if(!navigator.onLine){if(!vn(e)){const cur=U.get(t);if(cur){cur._optimistic=!1;cur._pending=!1;cur._failed=!0;cur._failReason="オフライン送信の保存容量が不足しています";U.set(t,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(t)}"]`);if(el)Yt(el,cur,!1)}Xn(e);wt("error");throw new Error("オフライン送信の保存容量が不足しています。本文と画像を入力欄へ戻しました")}wt("error");gt(T_("queuedOffline"));return}try{const gateText=typeof e._gate==="string"?e._gate:"",p2pMode=P2P.mode,__hasImage=Boolean(e.imageUrl||(e.meta&&e.meta.type==="images")),p2pSent=__hasImage?false:P2P.provisional(e);/* 8.2.10: distributed でも即時サーバー保存する (旧: GASバッチ経由で送信待ちが滞留) */if(p2pSent)await o(60);window.__sn=(window.__sn||0)+1,window.__st=Date.now();let res;try{res=await Zn(e)}finally{window.__sn=Math.max(0,(window.__sn||1)-1)}delete e._gate;if(res&&res.id&&res.id!==t){U.delete(t);yn(t)}res.roomId===q?an(res,!0,null,!1):yn(t),P2P.commit(res),ot(5e3);Gp(res,gateText,t)}catch(err){if(!err||!err.retryable){P2P.reject(t,e.roomId);fn(e,err);throw new Error((err&&err.message||"送信に失敗しました")+"（吹き出しから再送・入力欄へ復元・削除ができます）")}if(vn(e)){const cur=U.get(t);if(cur){cur._optimistic=!0;cur._pending=!0;cur._failed=!1;U.set(t,cur);const el=document.querySelector(`.message[data-id="${CSS.escape(t)}"]`);if(el)Yt(el,cur,!0)}gt(T_("pendingKept"));setTimeout(wn,2500)}else{P2P.reject(t,e.roomId);fn(e,new Error("送信待ちの保存に失敗しました"));Xn(e);gt(T_("pendingSaveFailed"))}wt("error")}}function Yn(){const e=a("cmdGuideList");e.replaceChildren();const t=document.createElement("div")
;t.textContent=T_("cmdShortcutsHeading"),t.style.cssText="font-weight:800;margin:4px 0 7px;",e.appendChild(t),
[["Ctrl / ⌘ + K","sc_0"],["Ctrl / ⌘ + Shift + K","sc_1"],["Ctrl / ⌘ + F","sc_2"],["Alt + Shift + G","sc_3"],["Alt + Shift + L","sc_4"],["Alt + Shift + U","sc_5"],["Alt + Shift + P","sc_6"],["Alt + Shift + ,","sc_7"],["Alt + Shift + N","sc_8"],["Alt + Shift + M","sc_9"],["Alt + Shift + E","sc_10"],["Ctrl / ⌘ + Enter","sc_11"],[T_("scKeyUp"),"sc_12"],["Alt + Shift + H","sc_13"],["Alt + Shift + A","sc_14"],["Alt + Shift + I","sc_15"],["Alt + Shift + S","sc_16"],["Alt + Shift + J","sc_17"],["Esc","sc_18"]].forEach((([t,k])=>{
const a=document.createElement("div");a.className="list-item";const o=document.createElement("code");o.textContent=t,o.style.fontWeight="800";const s=document.createElement("span");s.textContent=T_(k),
s.style.cssText="font-size:12px;color:var(--muted);text-align:right;",a.append(o,s),e.appendChild(a)}));const n=document.createElement("div");n.textContent=T_("cmdChatHeading"),
n.style.cssText="font-weight:800;margin:13px 0 7px;",e.appendChild(n),s.forEach((([t,n],idx)=>{const o=document.createElement("button");o.type="button",o.className="list-item",o.style.width="100%"
;const s=document.createElement("code");s.style.cssText="font-weight:800;color:var(--teal-dark);",s.textContent=t;const r=document.createElement("span")
;const tk="cmd_"+idx;r.style.cssText="font-size:12px;color:var(--muted);",r.textContent=(I18N[x.lang]&&I18N[x.lang][tk])||(x.lang!=="ja"&&I18N.en[tk])||n,o.append(s,r),o.addEventListener("click",(()=>{a("messageInput").value=t.split(" ")[0]+" ",ua("commandsModal"),
a("messageInput").focus()})),e.appendChild(o)}))}function ea(e){clearInterval(We),He=Date.now()+1e3*e,a("floatingTimer").classList.add("visible");const t=()=>{
const e=Math.max(0,Math.ceil((He-Date.now())/1e3));a("timerDisplay").textContent=`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,e<=0&&(clearInterval(We),xt("bell"),
gt(T_("timerDone")),setTimeout((()=>a("floatingTimer").classList.remove("visible")),4e3))};t(),We=setInterval(t,500),ua("toolsModal")}function ta(){const e=a("snippetsList");e.replaceChildren(),
I.forEach(((t,n)=>{const o=document.createElement("div");o.className="list-item";const s=document.createElement("button");s.type="button",
s.style.cssText="border:0;background:transparent;text-align:left;flex:1;",s.textContent=t,s.addEventListener("click",(()=>{
const e=t.replace(/\{name\}/g,v).replace(/\{date\}/g,(new Date).toLocaleDateString()).replace(/\{time\}/g,Zt(Date.now()));a("messageInput").value+=e,ua("toolsModal"),a("messageInput").focus()}))
;const r=document.createElement("button");r.type="button",r.className="icon-btn",r.setAttribute("aria-label","定型文を削除"),r.title="定型文を削除",r.appendChild(fmSvg("close",14)),r.addEventListener("click",(()=>{I.splice(n,1),l("f-snippets",JSON.stringify(I)),ta()})),
o.append(s,r),e.appendChild(o)}))}a("composerForm").addEventListener("submit",(async e=>{e.preventDefault();if(fmImageGuardPending){gt("画像をAIで判定中です。判定が完了してから送信してください。");return}let t=a("messageInput").value.trim();const n=q;if(Ae){if(!t||oe)return;oe=!0,
a("sendButton").disabled=!0;try{const e=await Gn(t,600);if(!e.ok)return void gt(e.reason);const eb={roomId:n,messageId:Ae.id,clientToken:u,text:t};await fmPreflightTextModeration(eb);const o=await fmChat.rpc("edit",eb,()=>lt("editMessage",n,Ae.id,u,t)).then(r=>r&&r.message?r.message:r);if(n===q){a("messageInput").value=P[n]||"";a("messageInput").style.height="";An()}o&&n===q&&(an(o),Rn(o),P2P.update(o),un(),ot(3e3))}catch(e){gt(e.message)}finally{oe=!1,a("sendButton").disabled=!1}return}let o=null;if(t.startsWith("/")&&!pe){const e=function(e){
const t=e.trim().indexOf(" "),n=(t<0?e.slice(1):e.slice(1,t)).toLowerCase(),o=t<0?"":e.slice(t+1).trim();switch(n){case"help":return Yn(),a("commandsModal").classList.add("open"),{handled:!0}
;case"dice":{const e=(o||"1d6").match(/^(\d+)?d(\d+)$/i),t=e?Math.min(10,Math.max(1,Number(e[1]||1))):1,n=Math.min(1e3,Math.max(2,e?Number(e[2]):parseInt(o,10)||6)),a=Array.from({length:t
},(()=>Math.floor(Math.random()*n)+1));return{text:`${T_("cmdDice")} ${t}d${n}: [${a.join(", ")}]${t>1?" "+T_("cmdTotal")+" **"+a.reduce(((e,t)=>e+t),0)+"**":""}`}}case"coin":return{text:`${T_("cmdCoin")}: **${Math.random()<.5?T_("cmdHeads"):T_("cmdTails")}**`
};case"me":return o?{text:`* ${v} ${o}`,meta:{type:"action"}}:{handled:!0};case"shrug":return{text:"¯\\_(ツ)_/¯"+(o?" "+o:"")};case"time":return{text:`${T_("cmdTime")}: ${Zt(Date.now())}`};case"timer":
return ea(Math.max(5,Math.min(3600,parseInt(o,10)||60))),{handled:!0};case"nick":return o&&(v=o.slice(0,20),l("foamia-chat-nickname",v),rt(),fmChat.sendWsPresence(),ot(0),gt(T_("nameChangedTo").replace("{name}",String(v)))),{handled:!0};case"ls":return fmOpenMembersModal(),{handled:!0};case"clear":
return a("searchInput").value="",ue="all",dn(),{handled:!0};case"for314":{if(window.FOR314_ON!==!0)return gt(T_("for314Down")),{handled:!0};let e="https://for314.com/chat/"
;return o&&(e=/^https:\/\/(?:[a-z0-9-]+\.)*for314\.com/i.test(o)?o:o.startsWith("?")?"https://for314.com/chat/"+o:o.startsWith("/")?"https://for314.com"+o:"https://for314.com/chat/?chatroom="+encodeURIComponent(o)),
{text:"",meta:{type:"for314",url:e}}}case"team":{const m=o.match(/^(\d+)\s+(.+)$/);if(!m)return gt(T_("teamUsage")),{handled:!0};const k=Math.min(10,Math.max(2,+m[1])),L=m[2].split(/[,、\s]+/).filter(Boolean);if(L.length<k)return gt(T_("teamTooFew")),{handled:!0};for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}const G=Array.from({length:k},()=>[]);L.forEach((x,i)=>G[i%k].push(x));return{text:`チーム分け\n${G.map((g,i)=>`チーム${i+1}: ${g.join("、")}`).join("\n")}`}}case"split":{const m=o.match(/^(\d+)\s+(\d+)$/);if(!m||+m[2]<1)return gt(T_("splitUsage")),{handled:!0};const s1=+m[1],n1=+m[2],ea1=Math.ceil(s1/n1),rm=ea1*n1-s1;return{text:`割り勘: ${s1.toLocaleString()}円 ÷ ${n1}人 = **${ea1.toLocaleString()}円/人**${rm?`（端数${rm}円は切り上げ）`:""}`}}case"date":{const d=new Date,y0=new Date(d.getFullYear(),0,1),y1=new Date(d.getFullYear()+1,0,1);return{text:`${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日（${"日月火水木金土"[d.getDay()]}）。今年の ${Math.floor((d-y0)/(y1-y0)*100)}% が経過`}}case"countdown":{const m=o.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})\s*(.*)$/);if(!m)return gt(T_("countdownUsage")),{handled:!0};const y0=+m[1],mo0=+m[2],d0=+m[3],t0=new Date(y0,mo0-1,d0);if(t0.getFullYear()!==y0||t0.getMonth()!==mo0-1||t0.getDate()!==d0)return gt(T_("countdownUsage")),{handled:!0};const n0=new Date,df=Math.round((t0-new Date(n0.getFullYear(),n0.getMonth(),n0.getDate()))/864e5);return{text:`${m[4]||m[1]+"/"+m[2]+"/"+m[3]} まで **${df>0?"あと"+df+"日":df===0?"今日":Math.abs(df)+"日前"}**`}}case"world":{const Z=[["東京","Asia/Tokyo"],["ロンドン","Europe/London"],["ニューヨーク","America/New_York"],["ロサンゼルス","America/Los_Angeles"],["シドニー","Australia/Sydney"]],F=tz=>new Intl.DateTimeFormat("ja-JP",{timeZone:tz,month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date);return{text:`世界の時刻\n${Z.map(x=>`${x[0]}: ${F(x[1])}`).join("\n")}`}}case"slot":{const S=["さくらんぼ","レモン","ベル","星","7"],R=[0,0,0].map(()=>S[Math.floor(Math.random()*S.length)]);return{text:`スロット: ${R.join(" / ")} ${R[0]===R[1]&&R[1]===R[2]?"**大当たり！**":R[0]===R[1]||R[1]===R[2]||R[0]===R[2]?"おしい！":"はずれ"}`}}case"hug":return o?{text:`* ${v} が ${o} をハグした`,meta:{type:"action"}}:{handled:!0};case"rate":return o?{text:`${o} の評価: **${Math.floor(101*Math.random())}点**`}:{handled:!0};case"omikuji":{const e=["大吉","中吉","小吉","吉","末吉","凶"],t=["深呼吸すると吉","好きな音楽を聴こう","水分補給を忘れずに","一歩踏み出す日"];return{
text:`おみくじ: **${e[Math.floor(Math.random()*e.length)]}**。${t[Math.floor(Math.random()*t.length)]}`}}case"janken":{const e=["グー","チョキ","パー"];return{
text:`じゃんけん: **${e[Math.floor(Math.random()*e.length)]}**${o?" (あなた: "+o+")":""}`}}case"8ball":{const e=["間違いなくそうです","おそらくはい","今は判断できません","もう一度聞いてみて","あまり期待しないで"];return{
text:`${o?o+"： ":""}**${e[Math.floor(Math.random()*e.length)]}**`}}case"pick":{const e=o.split(/[,、\s]+/).filter(Boolean);return e.length?{
text:`抽選結果: **${e[Math.floor(Math.random()*e.length)]}**`}:{handled:!0}}case"shuffle":{const e=o.split(/[,、\s]+/).filter(Boolean);for(let t=e.length-1;t>0;t--){
const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return{text:`シャッフル結果: ${e.join("、")}`}}case"card":{const e=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];return{
text:`カード: **${["スペード","ハート","ダイヤ","クラブ"][Math.floor(4*Math.random())]} ${e[Math.floor(13*Math.random())]}**`}}case"calc":try{return{text:`${o} = **${vt(o)}**`}}catch(e){return gt(e.message),{handled:!0}}
case"count":return gt(T_("charCountOf").replace("{n}",Array.from(o).length)),{handled:!0};case"uuid":return gt("UUID: "+Jn()),{handled:!0};case"spoiler":return o?{text:`||${o}||`}:{handled:!0};case"quote":return o?{
text:`> ${o}`}:{handled:!0};case"pomodoro":return ea(1500),gt(T_("pomodoroStarted")),{handled:!0};case"export":return a("menuExportTxt").click(),{handled:!0};case"bench":
return gt(T_("clefStatusCount").replace("{n}",U.size)),{handled:!0};default:return null}}(t);if(e){if(a("messageInput").value="",a("messageInput").style.height="",e.handled)return;t=e.text,
o=e.meta||null}}const s=pe;if(!t&&!s&&!o)return;if((s||fe.length)&&(!he||fmImageGuardProofs.length!==(fe.length||1)))return void gt("画像のAI判定が完了していません。画像を選び直してください。");if(s&&!he)return void gt(T_("safetyCheckRequired"))
;if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(t)||/(?<![\d,.])(?:0\d{1,4}[-ー ]\d{1,4}[-ー ]\d{3,4}|0[5789]0\d{8}|0\d{9})(?!\d)/.test(t))return void gt(T_("piiBlocked"))
;if(/(?:(?:今から|今日|明日)(?:駅|学校|会場|建物|店|ここ|そこ)を爆破する(?:ぞ|からな)?|(?:お前|あなた|君|あいつ|こいつ|そいつ)(?:を|に)(?:今から|今日|明日)?(?:殺す|刺す|殴る|襲う)(?:ぞ|からな)?|(?:お前|あなた|君|あいつ|こいつ|そいつ)を(?:殺してやる|ぶっ殺してやる|刺してやる|殴り殺してやる))/i.test(t))return void gt(T_("threatBlocked"));if(window.__FOAMIA_MAINTENANCE__)return void gt(T_("maintPostBlocked"));const r=t||"";
const i=fe.length>1,c=function(){if(!y)return{a:"",r:""};if(Vn.y!==y){let e=2166136261;for(let t=0;t<y.length;t++)e^=y.charCodeAt(t),e=Math.imul(e,16777619);Vn.y=y,
Vn.h=y.length.toString(36)+(e>>>0).toString(36)}return Vn.r===Vn.h&&Date.now()-Vn.t<144e5?{a:"",r:Vn.h}:{a:y,r:Vn.h}}(),d={roomId:n,senderName:v,text:t,imageUrl:i?"":s,senderAvatar:c.a,avatarRef:c.r,senderAvatarGuardToken:fmAvatarImageGuardToken||null,
clientToken:u,replyTo:Ie,meta:i?{type:"images",images:fe.map((e=>e.dataUrl))}:o,imageGuardTokens:fmImageGuardProofs.slice(),_gate:r};a("messageInput").value="",a("messageInput").style.height="",delete P[n],l("f-drafts",JSON.stringify(P)),pe="",
he=!1,fe=[],fmImageGuardProofs=[],a("pendingImage").classList.remove("visible"),a("pendingPreview").removeAttribute("src"),a("pendingPreview").style.display="",a("pendingThumbs").replaceChildren(),
a("pendingThumbs").style.display="none",An(),clearTimeout(de),le=!1,fmChat.sendWsPresence(),P2P.broadcastTyping(!1),Qn(d).catch((e=>gt(e.message))),a("messageInput").focus()})),
document.querySelectorAll(".cmd-guide-trigger").forEach((e=>e.addEventListener("click",(()=>{Yn(),a("commandsModal").classList.add("open")})))),
document.querySelectorAll(".timer-preset").forEach((e=>e.addEventListener("click",(()=>ea(Number(e.dataset.sec)))))),
a("startCustomTimer").addEventListener("click",(()=>ea(Math.max(5,Number(a("customTimerSec").value)||60)))),a("stopTimerBtn").addEventListener("click",(()=>{clearInterval(We),
a("floatingTimer").classList.remove("visible")})),a("swStartBtn").addEventListener("click",(()=>{ze?(Ge+=Date.now()-Ve,clearInterval(ze),ze=null):(Ve=Date.now(),ze=setInterval((()=>{
const e=Ge+(Date.now()-Ve);a("swDisplay").textContent=`${String(Math.floor(e/6e4)).padStart(2,"0")}:${String(Math.floor(e/1e3)%60).padStart(2,"0")}.${Math.floor(e%1e3/100)}`}),100))})),
a("swResetBtn").addEventListener("click",(()=>{clearInterval(ze),ze=null,Ge=0,a("swDisplay").textContent="00:00.0"})),
document.querySelectorAll(".memo-slot").forEach((e=>e.addEventListener("click",(()=>{document.querySelectorAll(".memo-slot").forEach((e=>e.classList.remove("active"))),e.classList.add("active"),
D=Number(e.dataset.slot),a("scratchpadInput").value=$[D]||""})))),a("scratchpadInput").addEventListener("input",(()=>{$[D]=a("scratchpadInput").value,l("f-memos-3",JSON.stringify($))})),
a("insertMemoBtn").addEventListener("click",(()=>{a("messageInput").value+=a("scratchpadInput").value,ua("toolsModal"),a("messageInput").focus()})),a("quickCalcBtn").addEventListener("click",(()=>{
try{a("quickCalcResult").textContent="= "+vt(a("quickCalcInput").value)}catch(e){a("quickCalcResult").textContent=e.message}})),a("rouletteBtn").addEventListener("click",(()=>{
const e=a("rouletteInput").value.split(/[,、\s]+/).filter(Boolean);e.length&&(a("rouletteResult").textContent="結果: "+e[Math.floor(Math.random()*e.length)])})),
a("addSnippetBtn").addEventListener("click",(()=>{const e=a("newSnippetInput").value.trim();e&&(I.push(e),l("f-snippets",JSON.stringify(I)),a("newSnippetInput").value="",ta())}))
;const na=a("sketchCanvas"),aa=na.getContext("2d");let oa=!1,sa=[];const ra=()=>{sa.push(na.toDataURL("image/webp",.7)),sa.length>5&&sa.shift()},ia=()=>{aa.fillStyle="#ffffff",
aa.fillRect(0,0,na.width,na.height),sa=[],ra()},ca=e=>{const t=na.getBoundingClientRect(),n=e.touches?e.touches[0]:e;return{x:(n.clientX-t.left)*(na.width/t.width),
y:(n.clientY-t.top)*(na.height/t.height)}},la=e=>{e.preventDefault(),oa=!0;const t=ca(e);aa.beginPath(),aa.moveTo(t.x,t.y),aa.strokeStyle=a("sketchColor").value,
aa.lineWidth=Number(a("sketchWidth").value),aa.lineCap="round"},da=e=>{if(!oa)return;e.preventDefault();const t=ca(e);aa.lineTo(t.x,t.y),aa.stroke()},ma=()=>{oa&&(oa=!1,ra())};function ua(e){
a(e).classList.remove("open"),"imageReviewModal"===e&&(Me=null,a("imageReviewPreview")&&a("imageReviewPreview").removeAttribute("src"),a("imageReviewAgree")&&(a("imageReviewAgree").checked=!1),
a("imageReviewFaceFallback")&&(a("imageReviewFaceFallback").checked=!1),a("imageReviewFaceFallbackRow")&&(a("imageReviewFaceFallbackRow").style.display="none"),
a("imageReviewConfirm")&&(a("imageReviewConfirm").disabled=!0),a("imageReviewRetryRow")&&(a("imageReviewRetryRow").style.display="none")),"adminFrameModal"===e&&function(){const e=a("adminFrame")
;if(!e)return;clearTimeout(De),clearTimeout(_e),Fe&&window.removeEventListener("message",Fe);let t=!1;const n=()=>{if(!t){t=!0,clearTimeout(_e),_e=0,window.removeEventListener("message",o),
Fe===o&&(Fe=null);try{e.src="about:blank"}catch(e){}$e=""}},o=t=>{t.source===e.contentWindow&&Ea(t.origin)&&t.origin===$e&&t.data&&"foamia-admin-closed"===t.data.type&&n()};Fe=o;
if($e){window.addEventListener("message",o);try{e.contentWindow.postMessage({type:"foamia-admin-close"},$e)}catch(e){}_e=setTimeout(n,8e3)}else n()}(),"sketchModal"===e&&(sa=[]),
"membersModal"===e&&a("membersList").replaceChildren(),"threadModal"===e&&a("threadList").replaceChildren(),"commandsModal"===e&&a("cmdGuideList").replaceChildren(),
"roomsModal"===e&&a("roomsList").replaceChildren()}function pa(e="send",t="",n=""){a("attachPopup").classList.remove("open"),Se=n||"",a("scheduleTypeSelect").value=e,a("scheduleTextInput").value=t||""
;const o=new Date(Date.now()+3e5);o.setMinutes(o.getMinutes()-o.getTimezoneOffset()),a("scheduleTimeInput").value=o.toISOString().slice(0,16),St(),a("scheduleModal").classList.add("open")}
na.addEventListener("mousedown",la),na.addEventListener("mousemove",da),window.addEventListener("mouseup",ma),na.addEventListener("touchstart",la,{passive:!1}),na.addEventListener("touchmove",da,{
passive:!1}),na.addEventListener("touchend",ma),a("sketchUndoBtn").addEventListener("click",(()=>{if(sa.length>1){sa.pop();const e=new Image;e.onload=()=>{aa.fillStyle="#ffffff",
aa.fillRect(0,0,na.width,na.height),aa.drawImage(e,0,0)},e.src=sa[sa.length-1]}})),a("sketchClearBtn").addEventListener("click",ia),a("openSketchBtn").addEventListener("click",(()=>{
a("attachPopup").classList.remove("open"),ia(),a("sketchModal").classList.add("open")})),a("sketchAttachBtn").addEventListener("click",(async()=>{
const e=await new Promise((e=>na.toBlob(e,"image/webp",.72)));ua("sketchModal"),e?Gt(new File([e],"sketch.webp",{type:"image/webp"})):gt(T_("sketchImgFailed"))})),
document.querySelectorAll("[data-sched-min]").forEach((e=>e.addEventListener("click",(()=>{
const t=new Date(Date.now()+6e4*Number(e.dataset.schedMin));t.setMinutes(t.getMinutes()-t.getTimezoneOffset()),a("scheduleTimeInput").value=t.toISOString().slice(0,16)})))),
a("submitScheduleBtn").addEventListener("click",(()=>{const e=a("scheduleTypeSelect").value,t=a("scheduleTextInput").value.trim(),n=new Date(a("scheduleTimeInput").value).getTime()
;t?!isFinite(n)||n<=Date.now()+5e3?gt(T_("futureTimeRequired")):(be.push({id:Jn(),kind:e,at:n,text:t,roomId:q,msgId:Se}),Ct(),St(),a("scheduleTextInput").value="",
gt("remind"===e?T_("remindRegistered"):T_("scheduledRegistered"))):gt(T_("contentRequired"))})),a("queueRetryAllBtn").addEventListener("click",(()=>{const failed=[...R,...B].filter(e=>e._failed),overflow=[];failed.forEach(e=>{const id=e._qid||e.clientMsgId;if(R.some(x=>(x._qid||x.clientMsgId)===id))return;if(R.length<25){e._failed=false;delete e._failReason;delete e._failedAt;e._tries=0;R.push(e)}else{e._failed=true;overflow.push(e)}});B=overflow;gn();hn();renderFoamiaQueue();if(navigator.onLine)wn();gt(failed.length?`${Math.min(failed.length,25)}件を再送キューへ移動しました${overflow.length?`（${overflow.length}件は枠不足で保管）`:""}`:"失敗保管はありません")})),a("queueClearBtn").addEventListener("click",(()=>{const count=R.length+B.length;R=[];B=[];gn();hn();renderFoamiaQueue();gt(T_("discardedCount").replace("{n}",count))})),a("openEmbedBtn").addEventListener("click",(()=>{a("attachPopup").classList.remove("open"),embStandaloneMusic=!1,embKind="code",embView="home",embSel=null,embSeq++,embRender(),a("embedModal").classList.add("open")})),a("openMusicBtn").addEventListener("click",(()=>{a("attachPopup").classList.remove("open"),embStandaloneMusic=!0,embKind="music",embSel=null,embSeq++,embRender(),a("embedModal").classList.add("open")})),a("submitEmbedBtn").addEventListener("click",(async()=>{if(!await fmWaitAccountSignedIn()){gt("外部サービスやiframeの埋め込み共有にはFoamia Accountへのログインが必要です。");a("profileModal").classList.add("open");return}let m=null;if("code"===embKind||"url"===embKind){const tx=a("embedCodeInput").value;if("code"===embKind&&!/<iframe\b/i.test(tx))return void gt(T_("iframePasteRequired"));if(m=embParse(tx),!m)return void gt(T_("embedInvalid"))}else{if(!embSel)return void gt(T_("shareSelectRequired"));m=embSel.embedMeta?embSel.embedMeta:{type:"card",kind:embSel.kind,key:embSel.key,card:(()=>{const c=Object.assign({},embSel.card);delete c.audio;delete c.tracks;return c})()}}ua("embedModal"),ot(),Qn({roomId:q,senderName:v,text:"",imageUrl:"",senderAvatar:y,clientToken:u,meta:m}).catch((e=>gt(e.message))),("music"===embKind||embStandaloneMusic||(m&&"apple_music"===m.provider))&&fmAmGuideToast()})),a("openPollBtn").addEventListener("click",(()=>{a("attachPopup").classList.remove("open"),
a("pollQuestionInput").value="",a("pollOptionsInput").value="",a("pollDeadlineInput").value="",a("pollMultiSelect").checked=!1,a("pollHideResults").checked=!1,a("pollAnonymous").checked=!0,a("pollModal").classList.add("open")})),a("submitPollBtn").addEventListener("click",(()=>{
const e=a("pollQuestionInput").value.trim(),t=a("pollOptionsInput").value.split("\n").map((e=>e.trim())).filter(Boolean).slice(0,16);!e||t.length<2?gt(T_("pollNeedQuestion")):a("pollHideResults").checked&&!a("pollDeadlineInput").value?gt(T_("pollNeedDeadline")):(ua("pollModal"),ot(),
Qn({roomId:q,senderName:v,text:"",imageUrl:"",senderAvatar:y,clientToken:u,meta:{type:"poll",question:e,options:t,multiSelect:a("pollMultiSelect").checked,hideResultsUntilEnd:a("pollHideResults").checked,anonymous:a("pollAnonymous").checked,deadlineAt:a("pollDeadlineInput").value?new Date(a("pollDeadlineInput").value).getTime():0}}).catch((e=>gt(e.message))))})),a("toggleFmtMenuBtn").addEventListener("click",(()=>{
a("attachPopup").classList.remove("open"),a("formatBar").classList.toggle("visible")})),document.querySelectorAll(".fmt-btn").forEach((e=>e.addEventListener("click",(()=>{
const t=a("messageInput"),n=t.selectionStart,o=t.selectionEnd,s=t.value.slice(n,o)||"文字",r=e.dataset.wrap?`${e.dataset.wrap}${s}${e.dataset.wrap}`:`${e.dataset.prefix}${s}`
;t.value=t.value.slice(0,n)+r+t.value.slice(o),t.focus()})))),a("toggleAttachBtn").addEventListener("click",(e=>{e.stopPropagation(),a("emojiPicker").classList.remove("open"),
a("attachPopup").classList.toggle("open"),a("attachPopup").classList.contains("open")&&(Pt().catch((()=>{})))})),a("toggleEmojiBtn").addEventListener("click",(e=>{
e.stopPropagation(),a("attachPopup").classList.remove("open"),a("emojiPicker").classList.toggle("open")})),
["😊","😂","🥹","😍","🤔","🙌","👏","👍","❤️","🔥","✨","🎉","🙏","👀","💡","✅","⚠️","🚀","☕","💬","🫧"].forEach((e=>{const t=document.createElement("button");t.type="button",t.textContent=e,
t.addEventListener("click",(()=>{a("messageInput").value+=e,a("emojiPicker").classList.remove("open"),a("messageInput").focus()})),a("emojiGrid").appendChild(t)}))
;const legacyReactionLabels={"\ud83d\udc4d":"\u3044\u3044\u306d","\u2764\ufe0f":"\u3042\u308a\u304c\u3068\u3046","\ud83d\ude02":"\u304a\u3082\u3057\u308d\u3044","\ud83d\ude2e":"\u3073\u3063\u304f\u308a","\ud83c\udf89":"\u304a\u3081\u3067\u3068\u3046","\ud83d\ude4f":"\u3042\u308a\u304c\u3068\u3046","\ud83d\udd25":"\u3059\u3054\u3044","\ud83d\udc40":"\u78ba\u8a8d\u4e2d","\ud83d\ude80":"\u5fdc\u63f4","\ud83d\udcaf":"\u5b8c\u74a7","\ud83e\udd14":"\u306a\u308b\u307b\u3069","\ud83d\ude22":"\u6b8b\u5ff5","\ud83d\udc4f":"\u62cd\u624b","\u2728":"\u3059\u3066\u304d","\ud83d\udcaa":"\u304c\u3093\u3070\u308c","\ud83d\ude4c":"\u8cdb\u6210","\ud83e\udd73":"\u304a\u3081\u3067\u3068\u3046","\ud83d\ude0d":"\u597d\u304d","\ud83d\ude2d":"\u6b8b\u5ff5","\ud83d\ude31":"\u3073\u3063\u304f\u308a","\ud83e\udd23":"\u304a\u3082\u3057\u308d\u3044","\ud83d\ude0a":"\u3046\u308c\u3057\u3044","\ud83d\ude0e":"\u3044\u3044\u306d","\ud83e\udd1d":"\u5354\u529b","\ud83e\udee1":"\u4e86\u89e3","\ud83d\udc96":"\u597d\u304d","\ud83c\udf1f":"\u3059\u3066\u304d","\ud83d\udca1":"\u53c2\u8003\u306b\u306a\u308b","\u2705":"\u78ba\u8a8d\u6e08\u307f","\u274c":"\u53cd\u5bfe","\u26a1":"\u3059\u3054\u3044","\ud83c\udfb5":"\u97f3\u697d","\ud83c\udf40":"\u5e78\u904b","\u2615":"\u4f11\u61a9","\ud83c\udf55":"\u98df\u4e8b","\ud83c\udfae":"\u30b2\u30fc\u30e0","\ud83d\udcda":"\u8aad\u66f8","\ud83c\udfc6":"\u512a\u52dd","\ud83e\udec2":"\u3042\u308a\u304c\u3068\u3046","\ud83d\ude34":"\u304a\u3084\u3059\u307f","\ud83e\udd2f":"\u3059\u3054\u3044","\ud83e\udd7a":"\u304a\u9858\u3044","\ud83d\ude24":"\u4e0d\u6e80","\ud83d\ude07":"\u3044\u3044\u306d","\ud83e\udef6":"\u597d\u304d","\ud83d\udc4c":"\u4e86\u89e3","\u270c\ufe0f":"\u3044\u3044\u306d","\ud83d\udca5":"\u3059\u3054\u3044"};const ha=["👍","❤️","😂","😮","🎉","🙏","🔥","👀","🚀","💯","🤔","😢","👏","✨","💪","🙌","🥳","😍","😭","😱","🤣","😊","😎","🤝","🫡","💖","🌟","💡","✅","❌","⚡","🎵","🍀","☕","🍕","🎮","📚","🏆","🫂","😴","🤯","🥺","😤","😇","🫶","👌","✌️","💥"]
;function fa(){const e=a("reactionPopover");if(!e)return;e.replaceChildren();const t=ha.slice().sort(((e,t)=>(we[t]||0)-(we[e]||0)));t.forEach((t=>{const n=document.createElement("button");n.type="button",
n.className="reaction-opt",n.textContent=t,n.addEventListener("click",(e=>{e.stopPropagation(),Ne&&(we[t]=(we[t]||0)+1,l("f-react-freq",JSON.stringify(we)),Bn(Ne,t))})),e.appendChild(n)}))}fa(),
document.querySelectorAll("[data-close]").forEach((e=>e.addEventListener("click",(()=>ua(e.dataset.close))))),document.querySelectorAll(".overlay").forEach((e=>e.addEventListener("click",(t=>{
t.target!==e||["confirmModal","lockOverlay"].includes(e.id)||ua(e.id)})))),document.querySelectorAll(".tabs").forEach((e=>e.addEventListener("click",(t=>{const n=t.target.closest(".tab-btn")
;if(!n)return;const o=e.closest(".modal");o.querySelectorAll(".tab-btn").forEach((e=>e.classList.remove("active"))),o.querySelectorAll(".tab-pane").forEach((e=>e.classList.remove("active"))),
n.classList.add("active");const s=n.dataset.tool?"tool-"+n.dataset.tool:n.dataset.legal?"legal-"+n.dataset.legal:"set-"+n.dataset.set;a(s).classList.add("active")})))),
window.addEventListener("pagehide",(()=>{try{l("f-drafts",JSON.stringify(P))}catch{}})),a("messageInput").addEventListener("input",(()=>{try{if(!window.__fmGuardTypingPreload){window.__fmGuardTypingPreload=1;if(typeof fmLoadTextGuardAtStartup==="function"&&!(typeof fmGuardNanoMode==="function"&&fmGuardNanoMode()))fmLoadTextGuardAtStartup().catch(()=>{})}}catch{}const e=a("messageInput");e.style.height="auto",
e.style.height=Math.min(e.scrollHeight,110)+"px",/* 9.1.9.139: 編集中の入力は下書きに書かない（編集完了・取消後に編集文が入力欄へ戻っていた） */Ae||(P[q]=e.value,clearTimeout(window.__fdt),window.__fdt=setTimeout((()=>l("f-drafts",JSON.stringify(P))),400));const t=le;le=e.value.trim().length>0,
le&&x.shareTyping&&(!t||Date.now()-(window.__fmTypHb||0)>2500)&&(window.__fmTypHb=Date.now(),fmChat.sendWsPresence()),x.shareTyping&&"stealth"!==b&&P2P.broadcastTyping(le&&!document.hidden),clearTimeout(de),de=setTimeout((()=>{le=!1,fmChat.sendWsPresence(),P2P.broadcastTyping(!1)}),3500);const n=e.value.slice(0,e.selectionStart).match(/@([^\s@]{0,15})$/),o=a("mentionPopup"),s=a("mentionList");if(n){
const query=n[1].toLowerCase(),everyone={id:"everyone",name:"everyone",status:"all"};const t=[...("sarashina".startsWith(query)?[{id:"sarashina-ai",name:"Sarashina",status:"ai"}]:[]),...(query===""||"everyone".includes(query)||"all".includes(query)?[everyone]:[]),...O.filter((e=>"online"===e.status||"away"===e.status)).filter((e=>String(e.name||"").toLowerCase().includes(query)||String(e.publicId||"").includes(query))).slice(0,8)];if(t.length)return s.replaceChildren(),t.forEach((t=>{
const a=document.createElement("button");a.type="button",a.className="mention-item";const r=document.createElement("span");r.textContent="@"+t.name;const i=document.createElement("small")
;i.style.color="var(--muted)","ai"===t.status&&a.prepend(Object.assign(document.createElement("img"),{src:"/assets/sarashina-bot.png",alt:"",width:22,height:22})),i.textContent="ai"===t.status?"AIアシスタント":"all"===t.status?"このルーム全員に通知":"away"===t.status?"離席中":"オンライン",a.append(r,i),a.addEventListener("click",(()=>{const a=e.selectionStart
;e.value=e.value.slice(0,a-n[0].length)+"@"+t.name+" "+e.value.slice(a),o.classList.remove("open"),e.focus()})),s.appendChild(a)})),void o.classList.add("open")}o.classList.remove("open")})),
a("messageInput").addEventListener("keydown",(e=>{if(!e.isComposing&&229!==e.keyCode){if("ArrowUp"===e.key&&!a("messageInput").value){
const t=Array.from(U.values()).reverse().find((e=>nt(e)&&!e.deleted&&e.text));t&&(e.preventDefault(),Tn(t))}x.sendOnEnter&&"Enter"===e.key&&!e.shiftKey?(e.preventDefault(),
a("composerForm").requestSubmit()):x.sendOnEnter||"Enter"!==e.key||!e.ctrlKey&&!e.metaKey||(e.preventDefault(),a("composerForm").requestSubmit())}})),a("messageInput").addEventListener("paste",(e=>{
for(const t of e.clipboardData&&e.clipboardData.items||[])if(t.type.startsWith("image/")){e.preventDefault(),Gt(t.getAsFile());break}}));const ga=a("chatStage");function va(){Be++,Me=null,
a("imageReviewPreview").removeAttribute("src"),a("imageReviewModal").classList.remove("open"),a("imageReviewAgree").checked=!1,a("imageReviewFaceFallback").checked=!1,
a("imageReviewFaceFallbackRow").style.display="none",a("imageReviewConfirm").disabled=!0}async function ya(files){
 const selected=Array.from(files||[]).filter(zt).slice(0,4);
 if(!selected.length)return void gt(T_("imgFormatShort"));
 if(selected.length===1)return void Gt(selected[0]);
 if(selected.some(file=>file.size>15728640))return void gt(T_("imagesTooLarge"));
 fmCancelImageGuard();const generation=++Be;fmClearPendingImage();fmSetImageGuardPending(true);
 try{
  gt(T_("imagesCompressingCount").replace("{n}",selected.length));
  const maxChars=Math.floor(56000/selected.length),items=[];
  for(const file of selected){
   const sniffedType=await fmSniffImageType(file);
   if(!(Ht.includes(sniffedType)||fmConvertibleImageTypes.includes(sniffedType)))throw new Error(T_("imgFormatLong"));
   const converted=await fmConvertImageIfNeeded(file);if(generation!==Be)return;
   const compressed=await Wt(converted,960,maxChars,false,x.faceBlur,true);if(generation!==Be)return;
   const dataUrl=await fmNormalizeSarashinaImage(compressed,maxChars);if(generation!==Be)return;
   items.push({dataUrl,fileName:converted.name||file.name||"image.jpg"});
  }
  if(items.reduce((sum,item)=>sum+item.dataUrl.length,0)>60000)throw new Error("画像全体の容量が大きすぎます。枚数を減らすか、小さい画像を選んでください。");
  await fmReviewAndAttachImages(items,"chat",generation);
 }catch(error){if(generation===Be){fmClearPendingImage();fmSetImageGuardPending(false);gt("画像を添付できませんでした: "+(error&&error.message||"準備エラー"))}}
}
ga.addEventListener("dragover",(e=>{
e.preventDefault(),ga.classList.add("drag-over")})),ga.addEventListener("dragleave",(()=>ga.classList.remove("drag-over"))),ga.addEventListener("drop",(e=>{e.preventDefault(),
ga.classList.remove("drag-over");const t=e.dataTransfer&&e.dataTransfer.files;t&&t.length&&ya(t)})),a("chooseImage")?.addEventListener("click",(()=>{a("attachPopup").classList.remove("open"),
a("imageInput").click()})),(()=>{const syncAccountFeatures=()=>{const video=a("chooseVideo"),embed=a("openEmbedBtn"),signedIn=fmIsAccountSignedIn();if(video)video.hidden=!signedIn;if(embed)embed.hidden=false};syncAccountFeatures();window.addEventListener("foamia:account-auth-changed",syncAccountFeatures);a("chooseVideo")?.addEventListener("click",(async()=>{if(!await fmWaitAccountSignedIn()){gt("動画の添付にはFoamia Accountへのログインが必要です。");a("attachPopup").classList.remove("open");return}a("attachPopup").classList.remove("open"),a("videoInput").click()}))})(),a("videoInput").addEventListener("change",(()=>{if(!fmIsAccountSignedIn()){a("videoInput").value="";gt("動画の添付にはFoamia Accountへのログインが必要です。");return}
const e=a("videoInput").files&&a("videoInput").files[0];a("videoInput").value="",e&&async function(e){if(!e)return;const t=URL.createObjectURL(e);let n=t,a=e,o=e.type||"video/mp4";try{
const s=await new Promise(((e,n)=>{const a=document.createElement("video");a.preload="metadata",a.onloadedmetadata=()=>e({dur:a.duration||0,w:a.videoWidth||640,h:a.videoHeight||360}),
a.onerror=()=>n(new Error("動画の読み込みに失敗しました")),a.src=t}));let r=s.dur;if(e.size>1150000||r>30.5){
if("undefined"==typeof MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return void gt(T_("videoCompressUnsupported"));const e=Math.min(r||30,30),i=async(n,a)=>{
const o=Math.min(1,n/Math.max(s.w||640,s.h||360)),r=Math.max(2,2*Math.round((s.w||640)*o/2)),i=Math.max(2,2*Math.round((s.h||360)*o/2)),c=document.createElement("canvas");c.width=r,c.height=i
;const l=c.getContext("2d"),d=document.createElement("video");d.playsInline=!0,d.src=t,d.crossOrigin="anonymous";let m=null,u=c.captureStream(24);try{
const e=window.AudioContext||window.webkitAudioContext;if(e){m=new e;const t=m.createMediaElementSource(d),n=m.createMediaStreamDestination();t.connect(n),
n.stream.getAudioTracks().forEach((e=>u.addTrack(e)))}}catch(e){d.muted=!0}
const p=["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm","video/mp4"].find((e=>MediaRecorder.isTypeSupported(e)))||"",h=new MediaRecorder(u,Object.assign({
videoBitsPerSecond:1e3*a,audioBitsPerSecond:48e3},p?{mimeType:p}:{})),f=[];h.ondataavailable=e=>{e.data&&e.data.size>0&&f.push(e.data)};const g=new Promise((e=>{h.onstop=()=>e(new Blob(f,{
type:h.mimeType||p||"video/webm"}))}));try{await d.play()}catch{d.muted=!0;await d.play()}let v=0,y=!1;const w=()=>{if(!y){y=!0,cancelAnimationFrame(v);try{d.pause()}catch(e){}try{"inactive"!==h.state&&h.stop()}catch(e){}try{
u.getTracks().forEach((e=>e.stop()))}catch(e){}try{m&&m.close()}catch(e){}}},b=()=>{y||(l.drawImage(d,0,0,r,i),gt(`動画を自動調整中… (${Math.min(Math.ceil(e),Math.floor(d.currentTime))} / ${Math.ceil(e)}秒)`),
d.ended||d.currentTime>=e?w():v=requestAnimationFrame(b))};return d.onended=w,h.start(250),v=requestAnimationFrame(b),setTimeout(w,1e3*(e+.5)),await g
},c=Math.max(140,Math.min(900,Math.floor(84e5/Math.max(1,e)/1e3)));if(gt(T_("videoAdjusting")),a=await i(640,c),a.size>1080000&&(gt(T_("furtherShrinking")),a=await i(480,Math.max(110,Math.floor(.6*c)))),
a.size>1150000)return void gt(T_("videoStillTooBig"));o=(a.type||"video/webm").split(";")[0].trim(),n=URL.createObjectURL(a),URL.revokeObjectURL(t),r=e}gt(T_("videoPreparing"));await fmVideoSafetyGuard(n,r);const c="vid_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);const vdu=await new Promise(((e2,n2)=>{const fr=new FileReader();fr.onload=()=>e2(String(fr.result||""));fr.onerror=()=>n2(new Error("動画を読み込めませんでした"));fr.readAsDataURL(a)}));if(!vdu||vdu.length>16e5)throw new Error("動画が大きすぎます。短い動画でお試しください");await Qn({roomId:q,senderName:v,text:"",imageUrl:"",senderAvatar:y,clientToken:u,videoDataUrl:vdu,meta:{type:"video",videoId:c,mime:o,duration:Math.round(r),sizeBytes:a.size}}),gt(T_("videoSent"))}catch(e){try{URL.revokeObjectURL(t)}catch(e){}
try{n!==t&&URL.revokeObjectURL(n)}catch(e){}gt(e&&e.message||"動画送信に失敗しました")}}(e)})),a("imageInput").addEventListener("change",(()=>{
a("imageInput").files&&a("imageInput").files.length&&ya(a("imageInput").files),a("imageInput").value=""})),a("removeImage").addEventListener("click",(()=>{fmCancelImageGuard();Be++;fmClearPendingImage();fmSetImageGuardPending(false)})),
a("chooseMedia")?.addEventListener("click",(()=>{a("attachPopup").classList.remove("open"),a("mediaInput")?.click()}));a("mediaInput")?.addEventListener("change",(()=>{const inp=a("mediaInput"),fs=Array.from(inp.files||[]);inp.value="";if(!fs.length)return;const vids=fs.filter((f=>/^video\//i.test(f.type||""))),imgs=fs.filter((f=>!/^video\//i.test(f.type||"")));if(imgs.length){ya(imgs);vids.length&&gt("動画は別々に選んでください")}else if(vids.length)try{const dt=new DataTransfer();dt.items.add(vids[0]);const vi=a("videoInput");vi.files=dt.files,vi.dispatchEvent(new Event("change"))}catch(e){gt("動画を開けませんでした")}}));let __fmAmGuideAt=0;function fmAmGuideToast(){const n=Date.now();if(n-__fmAmGuideAt<6e5)return;__fmAmGuideAt=n;gt("続きは Apple Music で聴けます。投稿カードの公式埋め込みから開けます")}document.addEventListener("ended",(ev=>{const t=ev.target;t&&"AUDIO"===t.tagName&&isFinite(t.duration)&&t.duration>=20&&t.duration<=40&&fmAmGuideToast()}),!0);a("toggleSearchBtn").addEventListener("click",(()=>{a("searchBar").classList.toggle("open"),
a("searchBar").classList.contains("open")?a("searchInput").focus():(a("searchInput").value="",dn())})),a("closeSearchBtn").addEventListener("click",(()=>{a("searchBar").classList.remove("open"),
a("searchInput").value="",dn()})),a("searchInput").addEventListener("input",(()=>{clearTimeout(window.fmSearchDeb);window.fmSearchDeb=setTimeout(dn,160)})),document.querySelectorAll(".filter-chip[data-filter]").forEach((e=>e.addEventListener("click",(()=>{
document.querySelectorAll(".filter-chip[data-filter]").forEach((e=>e.classList.remove("active"))),e.classList.add("active"),ue=e.dataset.filter,dn()})))),
a("pinJumpBtn").addEventListener("click",(()=>{K&&(rn("chat"),cn(K.id))})),a("pinUnpinBtn").addEventListener("click",(()=>Pn(""))),
a("roomMenuBtn").addEventListener("click",(()=>a("roomMenu").classList.toggle("open"))),a("roomSelectTrigger").addEventListener("click",(()=>{S="all",Mn(),a("roomsModal").classList.add("open")})),
a("toggleCurrentRoomFav").addEventListener("click",(()=>Cn(q))),a("favRoomsDesktop").addEventListener("click",(()=>{S="favorites",a("roomSearchInput").value="",Mn(),
a("roomsModal").classList.add("open")})),document.querySelectorAll("[data-room-filter]").forEach((e=>e.addEventListener("click",(()=>{S=e.dataset.roomFilter,Mn()})))),
a("roomSearchInput").addEventListener("input",(()=>{clearTimeout(window.fmRoomSearchDeb);window.fmRoomSearchDeb=setTimeout(Mn,140)}));const wa=()=>{Te="create",a("roomModalTitle").textContent=T_("newRoomTitle"),a("saveRoomButton").textContent=T_("createRoomBtn"),a("roomNameInput").value="",
a("roomTopicInput").value="",a("roomSlowSelect").value="0",a("roomAutoDeleteSelect").value="0",a("slowModeRow").style.display="none",a("roomModal").classList.add("open")};function ba(e,t,n){const a=document.createElement("a")
;a.href=URL.createObjectURL(new Blob([e],{type:t})),a.download=`${bn().name}_${(new Date).toISOString().slice(0,10)}.${n}`,a.click(),setTimeout((()=>URL.revokeObjectURL(a.href)),1e3)}function Ea(e){
try{const t=new URL(e);return"https:"===t.protocol&&("script.google.com"===t.hostname||/(?:^|\.)googleusercontent\.com$/i.test(t.hostname)||("foamia-ai.stpr.workers.dev"===t.hostname||function(h){try{var b=window.FOAMIA_CHAT_WORKER_BASE;return typeof b==="string"&&!!b&&new URL(b).hostname===h}catch(e){return!1}})(t.hostname))}catch(e){return!1}}function xa(e){const t=a("legalModal")
;t.querySelectorAll(".tab-btn").forEach((t=>t.classList.toggle("active",t.dataset.legal===e))),t.querySelectorAll(".tab-pane").forEach((t=>t.classList.toggle("active",t.id==="legal-"+e))),
t.classList.add("open")}a("newRoomDesktop")?.addEventListener("click",wa),a("newRoomMobile")?.addEventListener("click",wa),a("newRoomFromList").addEventListener("click",(()=>{ua("roomsModal"),wa()})),
a("menuRoomSettings").addEventListener("click",(()=>{a("roomMenu").classList.remove("open");const e=bn();t.includes(e.id)?gt(T_("defaultRoomLocked")):e.ownerId&&e.ownerId===f?(Te="edit",
a("roomModalTitle").textContent=T_("mRoomSet"),a("saveRoomButton").textContent=T_("saveBtn"),a("roomNameInput").value=e.name,a("roomTopicInput").value=e.topic||"",
a("roomSlowSelect").value=String(e.slowModeSec||0),a("roomAutoDeleteSelect").value=String(e.autoDeleteSeconds||0),a("slowModeRow").style.display="block",a("roomModal").classList.add("open")):gt(T_("roomOwnerOnly"))})),
a("saveRoomButton").addEventListener("click",(async()=>{const e=a("roomNameInput").value.trim(),n=a("roomTopicInput").value.trim();if(e)if("edit"===Te&&t.includes(q))gt(T_("defaultRoomLocked"));else{
a("saveRoomButton").disabled=!0;try{if(!(await Gn(e+(n?" "+n:""))).ok)return void gt(T_("roomNameBlocked"));if("create"===Te){const t=await lt("createRoom",e,n,u);_.unshift(t),ua("roomModal"),
await In(t.id),gt(T_("roomCreated"))}else{const t=await lt("updateRoomSettings",q,e,n,a("roomSlowSelect").value,u,a("roomAutoDeleteSelect").value),o=_.findIndex((e=>e.id===q));o>=0&&(_[o]={..._[o],...t}),Ln(),ua("roomModal"),gt(T_("updated"))}
}catch(e){gt(e.message)}finally{a("saveRoomButton").disabled=!1}}else gt(T_("roomNameRequired"))})),a("menuDeleteRoom").addEventListener("click",(async()=>{if(a("roomMenu").classList.remove("open"),
await It(T_("delRoomTitle"),T_("delRoomBody").replace("{name}",bn().name),T_("delRoomOk"),!0))try{const e=q;await lt("deleteRoom",e,u),_=_.filter((t=>t.id!==e)),k=k.filter((t=>t!==e)),C=C.filter((t=>t!==e)),
l("f-fav-rooms",JSON.stringify(k)),l("f-recent-rooms",JSON.stringify(C)),await In("default"),xn()}catch(e){gt(e.message)}})),[["menuFormDefect","/forms/defect"],["menuFormRequest","/forms/function-request"],["menuFormCollaborator","/forms/collaborator"]].forEach(([id,path])=>{const el=a(id);el&&el.addEventListener("click",(()=>{a("roomMenu")&&a("roomMenu").classList.remove("open");location.href=path}))}),a("menuRoomStats").addEventListener("click",(()=>{
a("roomMenu").classList.remove("open");const e=Array.from(U.values()).filter((e=>!e.deleted))
;It(T_("roomStatsTitle"),T_("roomStatsBody").replace("{msgs}",Y).replace("{photos}",e.filter((e=>e.imageUrl)).length).replace("{online}",O.length).replace("{mode}",P2P.mode).replace("{conn}",P2P.connectedCount).replace("{links}",P2P.peerCount).replace("{rtt}",P2P.avgRtt>=0?" / "+T_("avgRtt")+" "+P2P.avgRtt+"ms":""),"OK",!1)})),a("menuExportTxt").addEventListener("click",(()=>{
a("roomMenu").classList.remove("open");const e=Array.from(U.values()).filter((e=>!e.deleted)).sort(((e,t)=>(e.timestamp||0)-(t.timestamp||0)))
;ba([`Foamia Chat - ${bn().name}`,`保存日時: ${(new Date).toLocaleString()}`,""].concat(e.map((e=>`[${new Date(e.timestamp).toLocaleString()}] ${e.senderName||"ゲスト"}: ${e.text||(e.imageUrl?"[写真]":"[メッセージなし]")}`))).join("\n"),"text/plain;charset=utf-8","txt")
})),document.querySelectorAll(".members-trigger").forEach((e=>e.addEventListener("click",fmOpenMembersModal))),
document.querySelectorAll(".tools-trigger").forEach((e=>e.addEventListener("click",(()=>{a("scratchpadInput").value=$[D]||"",a("ngWordsInput").value=A.join(", "),ta(),
a("toolsModal").classList.add("open")})))),a("unmuteAllBtn").addEventListener("click",(async()=>{N.length?await It(T_("unhideTitle"),T_("unhideBody"),T_("unhideOk"),!1)&&(N=[],l("f-muted-authors",""),
dn(),gt(T_("unhidden"))):gt(T_("noHiddenUsers"))})),a("saveNgBtn").addEventListener("click",(()=>{A=a("ngWordsInput").value.split(",").map((e=>e.trim())).filter(Boolean),l("f-ngwords",JSON.stringify(A)),
U.forEach(((e,t)=>{const n=document.querySelector(`.message[data-id="${CSS.escape(t)}"]`);n&&Yt(n,e)})),gt(T_("ngSaved"))})),
document.querySelectorAll(".profile-trigger").forEach((e=>e.addEventListener("click",(()=>{a("nicknameInput").value=v,a("statusSelect").value=b,a("statusMsgInput").value=E,w=y
;if(fmAvatarImageGuardToken&&fmAvatarJudgedDataUrl!==y)fmAvatarImageGuardToken=null
;const e=a("avatarPreview");if(e.replaceChildren(),w&&at(w)){const t=document.createElement("img");t.src=w,t.alt="",t.style.cssText="width:100%;height:100%;object-fit:cover;",e.appendChild(t)
}else if(v&&"ゲスト"!==v)e.textContent=st(v);else e.replaceChildren(fmSvg("bubbles",28));a("profileModal").classList.add("open")})))),a("copyMyPublicUserId").addEventListener("click",(async()=>{if(/^\d{12}$/.test(g))try{
await navigator.clipboard.writeText(g),gt(T_("userIdCopied"))}catch(e){const t=document.createElement("textarea");t.value=g,document.body.appendChild(t),t.select();try{document.execCommand("copy"),
gt(T_("userIdCopied"))}catch(e){gt("コピーできませんでした: "+g)}t.remove()}else gt(T_("userIdNotReady"))})),a("chooseAvatar").addEventListener("click",(()=>a("avatarInput").click())),
a("resetAvatar").addEventListener("click",(()=>{fmCancelImageGuard();Be++;fmSetImageGuardPending(false);fmAvatarImageGuardToken=null;fmAvatarJudgedDataUrl="";fmAvatarLegacyClear();w="",a("avatarPreview").replaceChildren(),a("avatarPreview").replaceChildren(fmSvg("bubbles",28))})),a("avatarInput").addEventListener("change",(async()=>{
 const file=a("avatarInput").files[0];if(!file)return;fmCancelImageGuard();const generation=++Be;fmSetImageGuardPending(true);
 try{
  const sniffedType=await fmSniffImageType(file);
  if(!zt(file)||!(Ht.includes(sniffedType)||fmConvertibleImageTypes.includes(sniffedType)))throw new Error("JPEG・PNG・WebP・GIF・BMP・HEIC・AVIF・SVG・TIFFなどの画像を選択してください");
  if(file.size>15728640)throw new Error("画像は15MB以下にしてください");
  const converted=await fmConvertImageIfNeeded(file);if(generation!==Be)return;
  et=0;tt=true;const compressed=await Wt(converted,256,24000,true,x.faceBlur,true);if(generation!==Be)return;
  const dataUrl=await fmNormalizeSarashinaImage(compressed,24000);if(generation!==Be)return;
  await fmReviewAndAttachImages([{dataUrl,fileName:converted.name||file.name||"avatar.jpg"}],"avatar",generation);
 }catch(error){if(generation===Be){fmSetImageGuardPending(false);gt("プロフィール画像を確認できませんでした: "+(error&&error.message||"判定エラー"))}}
 a("avatarInput").value="";
})),
a("saveProfile").addEventListener("click",(()=>{v=a("nicknameInput").value.trim().slice(0,20)||"ゲスト",y=w,b=a("statusSelect").value,E=a("statusMsgInput").value.trim().slice(0,30),
/* 9.1.9.31: 保存後のアイコンと判定トークンの画像がズレていればトークンを無効化する（ズレたまま送ると428になる） */
fmAvatarImageGuardToken&&fmAvatarJudgedDataUrl!==y&&(fmAvatarImageGuardToken=null),
l("foamia-chat-nickname",v),l("foamia-avatar",y),l("foamia-status",b),l("foamia-status-msg",E),f&&(y&&at(y)?W.set(f,y):W.delete(f),z(f,v,y||"")),rt(),ua("profileModal"),fmChat.sendWsPresence(),ot(),pn(),gt(T_("profileSaved"))
})),document.querySelectorAll(".settings-trigger").forEach((e=>e.addEventListener("click",(()=>{Et(),a("settingsModal").classList.add("open")})))),a("langSelect")&&a("langSelect").addEventListener("change",(e=>{x.lang=e.target.value,l("f-lang",x.lang),applyLang()})),a("embLangQuick")&&a("embLangQuick").addEventListener("change",(e=>{x.lang=e.target.value,l("f-lang",x.lang),embRender()})),a("themeSelect").addEventListener("change",(e=>{
x.theme=e.target.value,l("f-theme",x.theme),Et()})),a("familySelect").addEventListener("change",(e=>{x.family=e.target.value,l("f-family",x.family),Et()})),
a("fontSelect").addEventListener("change",(e=>{x.font=e.target.value,l("f-font",x.font),Et()})),a("densitySelect").addEventListener("change",(e=>{x.density=e.target.value,l("f-density",x.density),Et()
})),a("shapeSelect").addEventListener("change",(e=>{x.shape=e.target.value,l("f-shape",x.shape),Et()})),a("timeFmtSelect").addEventListener("change",(e=>{x.timeFmt=e.target.value,
l("f-tfmt",x.timeFmt),U.forEach(((e,t)=>{const n=document.querySelector(`.message[data-id="${CSS.escape(t)}"]`);n&&Yt(n,e)}))})),a("patternBtn").addEventListener("click",(()=>{x.pattern=!x.pattern,
l("f-pattern",x.pattern?"1":"0"),Et()})),a("motionBtn").addEventListener("click",(()=>{x.reduceMotion=!x.reduceMotion,l("f-motion",x.reduceMotion?"1":"0"),Et()})),
a("syncIntervalSelect").addEventListener("change",(e=>{x.syncMs=Number(e.target.value),l("f-sync-ms",x.syncMs),mn()})),a("soundSelect").addEventListener("change",(e=>{x.sound=e.target.value,
l("f-sound",x.sound),"off"!==x.sound&&xt()})),a("enterModeBtn").addEventListener("click",(()=>{x.sendOnEnter=!x.sendOnEnter,l("f-enter",x.sendOnEnter?"1":"0"),Et()})),
a("typingShareBtn").addEventListener("click",(()=>{x.shareTyping=!x.shareTyping,l("f-typing",x.shareTyping?"1":"0"),Et()})),a("ttsAutoBtn").addEventListener("click",(()=>{x.ttsAuto=!x.ttsAuto,
l("f-tts",x.ttsAuto?"1":"0"),Et()})),a("safeLinkBtn").addEventListener("click",(()=>{x.safeLink=!x.safeLink,l("f-safelink",x.safeLink?"1":"0"),Et()})),
a("clefGuardBtn")&&a("clefGuardBtn").addEventListener("click",(()=>{x.clefGuard=!x.clefGuard,l("f-clef-guard",x.clefGuard?"1":"0"),Et()})),a("clefGuardTestBtn")&&a("clefGuardTestBtn").addEventListener("click",(async()=>{const st=a("clefGuardStatusText");st&&(st.textContent=T_("checkingViaGas"));try{const r=await lt("clefGuardHealth",u);st&&(st.textContent=r&&r.label?r.label:r&&r.ai?"稼働中 (GAS から foamia-ai / @cf/cloudflare/clef-flash)":r&&r.ok?"接続OK・Workers AI バインディング(AI)未設定":"未接続 ("+(r&&(r.status||r.error)||"error")+")")}catch(err){st&&(st.textContent="確認失敗: "+(err&&err.message||err))}})),a("faceBlurBtn").addEventListener("click",(async()=>{
x.faceBlur&&!await It(T_("faceBlurTitle"),T_("faceBlurBody"),T_("faceBlurOk"),!0)||(x.faceBlur=!x.faceBlur,l("f-faceblur",x.faceBlur?"1":"0"),Et())})),
a("newDesignBtn")&&a("newDesignBtn").addEventListener("click",(()=>{if(!x.newDesign){x.newDesign=!0,l("f-glass-ui","1"),Et(),fmNewDesignLoad()}else if(window.__fmGlassReady&&window.FoamiaGlass){try{window.FoamiaGlass.showBetaOffConfirm()}catch(_e){window.__fmNewDesignOff()}}else{window.__fmNewDesignOff()}})),window.__fmNewDesignOff=()=>{x.newDesign=!1,l("f-glass-ui","0"),Et(),fmNewDesignUnload()},a("guardNanoBtn")&&a("guardNanoBtn").addEventListener("click",(()=>{const on=!fmGuardNanoMode();l("f-guard-nano-v2",on?"1":"0");Et()})),a("notifyToggleBtn").addEventListener("click",(async()=>{
if(!("Notification"in window)){gt("このブラウザーは通知に対応していません。");return}if(!x.notify){let permission=Notification.permission;if(permission!=="granted")permission=await Notification.requestPermission();if(permission!=="granted"){gt(permission==="denied"?"ブラウザー設定で通知を許可してください。":"通知は有効になりませんでした。");return}try{await fmRegisterNotificationWorker()}catch(err){gt("通知サービスを登録できませんでした: "+err.message);return}x.notify=true}else{x.notify=false}l("f-notify",x.notify?"1":"0");Et()})),
a("adminOpenBtn").addEventListener("click",(function(){a("settingsModal").classList.remove("open");const t=((()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})())+"/__ctl/console"
;const n=a("adminFrame");clearTimeout(_e),_e=0,Fe&&(window.removeEventListener("message",Fe),Fe=null);const o=t;$e="",a("adminOpenTabLink").href=o,
a("adminOpenTabLink").textContent="別タブで開く",n.src=o,a("adminFrameModal").classList.add("open"),clearTimeout(De),De=setTimeout((()=>{$e||(a("adminOpenTabLink").textContent=T_("iframeFallbackOpen"),
gt(T_("adminIframeFail")))}),9e3)})),a("openTermsBtn").addEventListener("click",(()=>xa("terms"))),a("openPrivacyBtn").addEventListener("click",(()=>xa("privacy"))),
a("infoTermsBtn").addEventListener("click",(()=>{ua("settingsModal"),xa("terms")})),a("infoPrivacyBtn").addEventListener("click",(()=>{ua("settingsModal"),xa("privacy")})),(()=>{
const e=a("legalConsentNote");if(!e)return;const t=(t=!1)=>{e.classList.add("is-hidden"),document.body.classList.add("legal-dismissed"),l("f-legal-dismissed","1"),
t||gt(T_("consentClosed"))};if("1"===c("f-legal-dismissed",""))return void t(!0);const n=Date.now();let o=Number(c("f-legal-first-seen","0"))||0;o||(o=n,l("f-legal-first-seen",String(o)))
;const s=6e4-(n-o);if(s<=0)return void t(!0);setTimeout((()=>{e.classList.contains("is-hidden")||t(!0)}),s);let r=0;const i=()=>{r&&(clearTimeout(r),r=0)};e.addEventListener("pointerdown",(e=>{
e.target.closest("button")||(i(),r=setTimeout((()=>{r=0,t(!1)}),550))})),e.addEventListener("pointerup",i),e.addEventListener("pointerleave",i),e.addEventListener("pointercancel",i)})(),
window.addEventListener("message",(e=>{const t=a("adminFrame")
;if(t&&e.source===t.contentWindow&&Ea(e.origin)&&e.data)if("foamia-admin-ready"!==e.data.type)e.origin===$e&&"foamia-admin-close-request"===e.data.type&&ua("adminFrameModal");else{$e=e.origin,
clearTimeout(De);try{t.contentWindow.postMessage({type:"foamia-admin-parent-ready"},$e)}catch(e){}}})),a("submitReportBtn").addEventListener("click",(async()=>{const e=a("reportReason").value
;if(T&&e){a("submitReportBtn").disabled=!0;try{await lt("reportMessage",q,T,u,e,a("reportDetails").value),ua("reportModal"),T="",a("reportDetails").value="",gt(T_("reportAccepted"))}catch(e){gt(e.message||"通報を送信できませんでした")
}finally{a("submitReportBtn").disabled=!1}}else gt(T_("reportReasonRequired"))}));const fmPinB64=bytes=>{let s="";for(let i=0;i<bytes.length;i++)s+=String.fromCharCode(bytes[i]);return btoa(s)};
const fmPinFromB64=str=>{const s=atob(String(str||"")),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b};
const fmConstEq=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;for(let i=0;i<Math.max(x.length,y.length);i++)d|=(x.charCodeAt(i)||0)^(y.charCodeAt(i)||0);return d===0};
const FM_PIN_ITER=6e5,FM_PIN_VAULT_KEY="f-locked-vault",FM_PIN_LOCKOUT_KEY="f-pin-lockout",FM_PIN_VAULT_PREFIX="fm-pv2:";
/* 9.1.9.115: 本格セキュリティロック。ロック時は表示中の内容をDOMから消し、同期・WebSocketを止め、
   端末内データ（localStorage / sessionStorage / IndexedDBの永続キー / window.name）を
   パスフレーズ由来鍵のAES-GCM-256で暗号化してIndexedDBへ封印してから再読み込みする。
   ロック画面の要素をDevToolsで消しても、内容そのものがDOMにも平文ストレージにも無い。
   封印を解けるのは正しいパスフレーズだけ（鍵はメモリ上のみ・非抽出可能）。 */
const FM_LOCK_STATE_KEY="f-locked-state",FM_LOCK_DB="foamia-lock-vault-v3",FM_LOCK_STORE="vault",FM_LOCK_RECORD="sealed-v3";
const FM_LOCK_ALLOW_KEYS=new Set(["f-pin",FM_PIN_LOCKOUT_KEY,FM_LOCK_STATE_KEY,"f-theme","f-lang","f-legal-dismissed","f-legal-first-seen","__fmLockBoot"]);
const FM_PIN_SENSITIVE_KEYS=["f-drafts","f-bookmarks","f-schedules","f-visitors","f-muted-rooms","f-react-freq"];
let fmPinVaultKey=null;
let fmLockState=x.pinHash?"locked":"unlocked",fmLocking=!1,fmBootDeferred=!1,fmNeedsReinit=!1;
function fmIsLocked(){try{return fmLockState!=="unlocked"}catch(e){return false}}
window.__fmLocked=fmIsLocked();
const fmReadPinLockout=()=>{try{const d=JSON.parse(c(FM_PIN_LOCKOUT_KEY,"")||"{}");return{fails:Math.max(0,Number(d.fails)||0),until:Math.max(0,Number(d.until)||0)}}catch{return{fails:0,until:0}}};
const fmWritePinLockout=(fails,until)=>{try{l(FM_PIN_LOCKOUT_KEY,JSON.stringify({fails:Math.max(0,fails),until:Math.max(0,until)}))}catch{}};
const fmLockoutMs=(fails)=>{if(fails<5)return 0;const table=[30e3,120e3,600e3,3600e3,86400e3];return table[Math.min(table.length-1,fails-5)]};
const fmDerivePinBundle=async(pin,saltBytes,iterations)=>{const enc=new TextEncoder(),iter=Math.max(1e5,Math.min(2e6,Number(iterations)||FM_PIN_ITER)),salt=saltBytes||crypto.getRandomValues(new Uint8Array(32));const base=await crypto.subtle.importKey("raw",enc.encode(pin),"PBKDF2",!1,["deriveBits"]);const masterBits=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},base,256);const hkdf=await crypto.subtle.importKey("raw",masterBits,"HKDF",!1,["deriveBits","deriveKey"]);const authBits=new Uint8Array(await crypto.subtle.deriveBits({name:"HKDF",hash:"SHA-256",salt,info:enc.encode("foamia-pin-auth-v2")},hkdf,256));const vaultKey=await crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt,info:enc.encode("foamia-pin-vault-v2")},hkdf,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);return{hash:`pbkdf2-hkdf-v2:${iter}:${fmPinB64(salt)}:${fmPinB64(authBits)}`,vaultKey}};
const fmHashPin=async(pin)=>{if(window.crypto&&crypto.subtle&&typeof crypto.getRandomValues==="function"){const bundle=await fmDerivePinBundle(pin,null,FM_PIN_ITER);fmPinVaultKey=bundle.vaultKey;return bundle.hash}return await m(pin+":foamia-salt")};
const fmVerifyPin=async(pin,stored)=>{const s=String(stored||"");if(!s)return{ok:!1,upgrade:!1,vaultKey:null};if(s.startsWith("pbkdf2-hkdf-v2:")&&window.crypto&&crypto.subtle){const p=s.split(":");if(p.length!==4)return{ok:!1,upgrade:!1,vaultKey:null};try{const iter=parseInt(p[1],10)||FM_PIN_ITER,salt=fmPinFromB64(p[2]),bundle=await fmDerivePinBundle(pin,salt,iter),ok=fmConstEq(bundle.hash.split(":")[3],p[3]);return{ok,upgrade:ok&&iter<FM_PIN_ITER,vaultKey:ok?bundle.vaultKey:null}}catch{return{ok:!1,upgrade:!1,vaultKey:null}}}if(s.startsWith("pbkdf2-sha256:")&&window.crypto&&crypto.subtle){const p=s.split(":");if(p.length!==4)return{ok:!1,upgrade:!1,vaultKey:null};const iter=Math.max(1e4,Math.min(2e6,parseInt(p[1],10)||12e4)),salt=fmPinFromB64(p[2]),key=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",!1,["deriveBits"]),bits=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},key,256)),ok=fmConstEq(fmPinB64(bits),p[3]);return{ok,upgrade:ok,vaultKey:null}}const legacySha=await m(pin+":foamia-salt");let legacyB64="";try{legacyB64=btoa(pin+":foamia")}catch{}const ok=fmConstEq(legacySha,s)||(!!legacyB64&&fmConstEq(legacyB64,s));return{ok,upgrade:ok&&Boolean(window.crypto&&crypto.subtle),vaultKey:null}};
const fmCollectSensitiveLocalKeys=()=>{const keys=FM_PIN_SENSITIVE_KEYS.slice();try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.indexOf("f-ai-history")===0||k.indexOf("foamia-ai-")===0)&&keys.indexOf(k)<0)keys.push(k)}}catch{}return keys};
/* 9.1.9.117: 起動・封印・解除のたびにIndexedDBを開閉しない（接続を再利用して高速化）。
   封印の暗号強度・保存内容は従来どおり。 */
let fmLockDbPromise=null;
const fmLockDbOpen=()=>{if(fmLockDbPromise)return fmLockDbPromise;fmLockDbPromise=new Promise((resolve,reject)=>{try{if(!window.indexedDB)return reject(new Error("IndexedDB unavailable"));const req=indexedDB.open(FM_LOCK_DB,1);req.onupgradeneeded=()=>{try{if(!req.result.objectStoreNames.contains(FM_LOCK_STORE))req.result.createObjectStore(FM_LOCK_STORE)}catch{}};req.onsuccess=()=>{const db=req.result;try{db.onversionchange=()=>{try{db.close()}catch{}fmLockDbPromise=null}}catch{}resolve(db)};req.onerror=()=>{fmLockDbPromise=null;reject(req.error||new Error("IndexedDB open failed"))};req.onblocked=()=>{fmLockDbPromise=null;reject(new Error("IndexedDB blocked"))}}catch(e){fmLockDbPromise=null;reject(e)}});return fmLockDbPromise};
const fmLockDbTx=async(mode,fn)=>{const db=await fmLockDbOpen();return await new Promise((resolve,reject)=>{let result;try{const tx=db.transaction(FM_LOCK_STORE,mode),store=tx.objectStore(FM_LOCK_STORE);result=fn(store);tx.oncomplete=()=>resolve(result&&result.__value);tx.onerror=()=>reject(tx.error||new Error("vault tx failed"));tx.onabort=()=>reject(tx.error||new Error("vault tx aborted"))}catch(e){reject(e)}})};
const fmLockVaultGet=async()=>{try{return await fmLockDbTx("readonly",(store)=>{const out={__value:null};const req=store.get(FM_LOCK_RECORD);req.onsuccess=()=>{out.__value=req.result||null};return out})}catch{return null}};
const fmLockVaultPut=async(record)=>{await fmLockDbTx("readwrite",(store)=>{store.put(record,FM_LOCK_RECORD);return{__value:!0}});return!0};
const fmLockVaultDelete=async()=>{try{await fmLockDbTx("readwrite",(store)=>{store.delete(FM_LOCK_RECORD);return{__value:!0}})}catch{}};
const fmCollectStorageArea=(area)=>{const out={};try{const store=area==="session"?sessionStorage:localStorage;for(let i=0;i<store.length;i++){const k=store.key(i);if(!k)continue;if(area!=="session"&&FM_LOCK_ALLOW_KEYS.has(k))continue;const v=store.getItem(k);if(v!=null)out[k]=String(v)}}catch{}return out};
/* 9.1.9.117: 永続キー用DBは既存のキャッシュ済み接続（__idbGetDb）を再利用する。 */
const fmPersistIdbSnapshot=async()=>{try{const db=await __idbGetDb();if(!db)return{};return await new Promise((resolve)=>{try{const tx=db.transaction("kv","readonly"),st=tx.objectStore("kv"),kr=st.getAllKeys(),vr=st.getAll();tx.oncomplete=()=>{const out={};try{(kr.result||[]).forEach((k,i)=>{if(vr.result&&vr.result[i]!=null)out[String(k)]=String(vr.result[i])})}catch{}resolve(out)};tx.onerror=()=>resolve({});tx.onabort=()=>resolve({})}catch{resolve({})}})}catch{return{}}};
const fmPersistIdbRestore=async(snap)=>{try{const db=await __idbGetDb();if(!db)return!1;return await new Promise((resolve)=>{try{const tx=db.transaction("kv","readwrite"),st=tx.objectStore("kv");st.clear();Object.keys(snap||{}).forEach(k=>{try{st.put(String(snap[k]),k)}catch{}});tx.oncomplete=()=>resolve(!0);tx.onerror=()=>resolve(!1);tx.onabort=()=>resolve(!1)}catch{resolve(!1)}})}catch{return!1}};
const fmSealLocalVault=async()=>{if(!fmPinVaultKey||!window.crypto||!crypto.subtle)return!1;try{
  const payload={v:3,sealedAt:Date.now(),local:fmCollectStorageArea("local"),session:fmCollectStorageArea("session"),persist:await fmPersistIdbSnapshot(),windowName:String(window.name||"")};
  const iv=crypto.getRandomValues(new Uint8Array(12)),enc=new TextEncoder();
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:enc.encode("foamia-lock-vault-v3"),tagLength:128},fmPinVaultKey,enc.encode(JSON.stringify(payload))));
  await fmLockVaultPut({v:3,iv,ct,sealedAt:payload.sealedAt});
  /* 暗号文の保存が完了してから平文を消す（途中で失敗しても平文は残り、ロックは成立しない）。 */
  Object.keys(payload.local).forEach(k=>{try{localStorage.removeItem(k)}catch{}});
  Object.keys(payload.session).forEach(k=>{try{sessionStorage.removeItem(k)}catch{}});
  await fmPersistIdbRestore({});
  try{Object.keys(__idbMem).forEach(k=>{delete __idbMem[k]})}catch{}
  try{Object.keys(__fb).forEach(k=>{delete __fb[k]});window.name=""}catch{}
  return!0}catch{return!1}};
const fmUnsealLocalVault=async(key)=>{if(!key||!window.crypto||!crypto.subtle)return!1;
  const record=await fmLockVaultGet();
  if(record&&record.v===3){
    try{const iv=record.iv instanceof Uint8Array?record.iv:new Uint8Array(record.iv||[]),ct=record.ct instanceof Uint8Array?record.ct:new Uint8Array(record.ct||[]),enc=new TextEncoder();
      const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:enc.encode("foamia-lock-vault-v3"),tagLength:128},key,ct);
      const payload=JSON.parse(new TextDecoder().decode(pt));
      if(!payload||payload.v!==3)return!1;
      Object.keys(payload.local||{}).forEach(k=>{if(!FM_LOCK_ALLOW_KEYS.has(k)){try{localStorage.setItem(k,String(payload.local[k]))}catch{}}});
      Object.keys(payload.session||{}).forEach(k=>{try{sessionStorage.setItem(k,String(payload.session[k]))}catch{}});
      await fmPersistIdbRestore(payload.persist||{});
      try{window.name=String(payload.windowName||"")}catch{}
      await fmLockVaultDelete();
      return!0}catch{return!1}
  }
  const raw=c(FM_PIN_VAULT_KEY,"");if(!raw||!raw.startsWith(FM_PIN_VAULT_PREFIX))return!0;
  try{const parts=raw.slice(FM_PIN_VAULT_PREFIX.length).split(":");if(parts.length!==2)return!1;const iv=fmPinFromB64(parts[0]),ct=fmPinFromB64(parts[1]),enc=new TextEncoder();const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:enc.encode("foamia-pin-vault-v2"),tagLength:128},key,ct);const snap=JSON.parse(new TextDecoder().decode(pt));if(snap&&typeof snap==="object")Object.keys(snap).forEach(k=>{try{localStorage.setItem(k,String(snap[k]))}catch{}});try{localStorage.removeItem(FM_PIN_VAULT_KEY)}catch{}return!0}catch{return!1}};
const fmLockVaultExists=async()=>{const record=await fmLockVaultGet();return!!(record&&record.v===3)||!!c(FM_PIN_VAULT_KEY,"")};
/* ロック時は内容を「隠す」のではなくDOMから取り除く。要素を消しても本文は出てこない。 */
const fmPurgeSensitiveDom=()=>{try{U.clear();O.length=0;_.length=0;W.clear();H.clear();ke.clear();fmReplyMap.clear();fmLastAuthorUiState.clear();K=null;G=null;T="";Ne=null}catch{}
  try{const ids=["messagesInner","roomList","favRoomList","recentRoomList","usersViewList","reactionPopover","paletteList","toastBox"];ids.forEach(id=>{const el=a(id);if(el)el.replaceChildren()});
  document.querySelectorAll(".message,.room-item,.user-item,.ai-msg,.ai-history-item,.friend-item,.member-item").forEach(el=>{try{el.remove()}catch{}});
  ["messageInput","aiInput","searchInput","pinLockInput","unlockPinInput"].forEach(id=>{const el=a(id);if(el&&"value"in el&&id!=="unlockPinInput")el.value=""});
  document.querySelectorAll("audio,video").forEach(el=>{try{el.pause();el.removeAttribute("src");el.load()}catch{}});
  const lb=a("lightboxImg");if(lb){lb.removeAttribute("src")}const ld=a("lightboxDownload");if(ld)ld.removeAttribute("href");
  document.title="Foamia Chat"}catch{}};
const fmSetDomLocked=(locked)=>{window.__fmLocked=!!locked;const mi=a("messagesInner");if(mi){mi.setAttribute("aria-hidden",locked?"true":"false");if(locked)mi.replaceChildren()}};
/* 封印解除後に、起動時に空だった端末内状態を復元値で読み直す。 */
const fmRefreshStateAfterUnlock=()=>{try{
  const tk=c("foamia-secret-token","");if(/^tk_[a-f0-9]{48}$/.test(tk))u=tk;
  v=c("foamia-chat-nickname",c("foamia-nick","ゲスト"));y=c("foamia-avatar","");w=y;b=c("foamia-status","online");E=c("foamia-status-msg","");
  x.theme=c("f-theme",x.theme);x.font=c("f-font",x.font);x.family=c("f-family",x.family);x.density=c("f-density",x.density);x.shape=c("f-shape",x.shape);x.timeFmt=c("f-tfmt",x.timeFmt);
  x.pattern="1"===c("f-pattern","0");x.reduceMotion="1"===c("f-motion","0");x.syncMs=Number(c("f-sync-ms","500"))||500;x.sendOnEnter="1"===c("f-enter","1");x.shareTyping="1"===c("f-typing","1");x.ttsAuto="1"===c("f-tts","0");
  x.sound=c("f-sound",x.sound);x.notify="1"===c("f-notify","0");x.safeLink="1"===c("f-safelink","1");x.faceBlur="1"===c("f-faceblur","1");x.rightClickReply="1"===c("f-rc-reply","1");
  x.streamerMode="1"===c("f-streamer","0");x.hideRetracted="1"===c("f-hide-retracted","0");x.errorDebug="0"!==c("f-error-debug","1");x.aiHistoryOff="1"===c("f-ai-hist-off","0");x.newDesign="1"===c("f-glass-ui","0");x.notifyHideBody="1"===c("f-notify-nobody","0");
  x.autoLockMin=Number(c("f-autolock","0"))||0;x.lang=c("f-lang",x.lang);x.clefGuard="1"===c("f-clef-guard","1");
  L=d("f-bookmarks",[]);k=d("f-fav-rooms",[]).filter((e=>"string"==typeof e)).slice(0,100);C=d("f-recent-rooms",[]).filter((e=>"string"==typeof e)).slice(0,20);
  M=d("f-muted-rooms",[]).filter((e=>"string"==typeof e)).slice(0,100);I=d("f-snippets",I);A=d("f-ngwords",[]);N=d("f-muted-authors",[]).filter((e=>"string"==typeof e)).slice(0,200);
  R=d("f-outbox",[]);B=d("f-failed-outbox",[]);P=d("f-drafts",{});$=d("f-memos-3",["","",""]);j=d("f-room-visitors",{});ye=d("f-last-read",{});we=d("f-react-freq",{});be=d("f-schedules",[]);
  fmPendingUnverified=d("f-pending-unverified",[]).filter(x2=>x2&&x2.id&&x2.roomId).slice(0,50);
  try{Et()}catch{}try{rt()}catch{}
}catch{}};
a("savePinBtn").addEventListener("click",(async()=>{if(fmIsLocked()){return void gt("ロック中はパスフレーズを変更できません")}const e=a("pinLockInput").value.trim()
;if(e&&e.length<4){return void gt("4文字以上のPINまたはパスフレーズを入力してください")}if(e){if(fmPinVaultKey){if(!await fmUnsealLocalVault(fmPinVaultKey)){return void gt("封印データの復号に失敗したため、パスフレーズを変更できませんでした")}}x.pinHash=await fmHashPin(e);l("f-pin",x.pinHash);fmLockState="unlocked";window.__fmLocked=!1;try{localStorage.removeItem(FM_LOCK_STATE_KEY)}catch{}fmWritePinLockout(0,0);a("pinLockInput").value="";gt(e.length<8?"セキュリティロックを設定しました（短いPINは総当たりに弱いため、8文字以上の英数字をおすすめします）":"セキュリティロックを設定しました。ロック中は端末内データを暗号化して保持します")}else{if(fmPinVaultKey){if(!await fmUnsealLocalVault(fmPinVaultKey)){return void gt("封印データの復号に失敗したため、ロックを解除できませんでした")}}x.pinHash="";fmPinVaultKey=null;fmLockState="unlocked";window.__fmLocked=!1;l("f-pin","");fmWritePinLockout(0,0);try{localStorage.removeItem(FM_PIN_VAULT_KEY);localStorage.removeItem(FM_LOCK_STATE_KEY)}catch{}await fmLockVaultDelete();a("pinLockInput").value="";gt("セキュリティロックを解除しました")}})),a("pinLockInput").addEventListener("keydown",(e=>{
"Enter"===e.key&&(e.preventDefault(),a("savePinBtn").click())}));let La=0,_lo=fmReadPinLockout(),ka=_lo.fails,Ca=_lo.until;function Sa(){const e=new Date
;a("lockClock")&&(a("lockClock").textContent=`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`),
a("lockDate")&&(a("lockDate").textContent=`${e.getMonth()+1}月${e.getDate()}日(${["日","月","火","水","木","金","土"][e.getDay()]}) ・ Foamia Chat ロック中`)}
async function Ma(boot){
  Sa();clearInterval(La);La=setInterval(Sa,1e4);
  const errEl=a("lockErrorText");if(errEl)errEl.textContent="";
  fmLockState="locked";window.__fmLocked=!0;fmSetDomLocked(!0);
  const ov=a("lockOverlay");if(ov)ov.classList.add("open");
  setTimeout((()=>a("unlockPinInput")?.focus()),50);
  if(boot||fmLocking)return;
  if(!fmPinVaultKey){fmNeedsReinit=!0;fmPurgeSensitiveDom();try{fmChat.closeWs()}catch{}return}
  fmLocking=!0;fmNeedsReinit=!0;
  try{
    fmPurgeSensitiveDom();
    try{clearTimeout(ee)}catch{}
    try{fmChat.closeWs()}catch{}
    /* 9.1.9.117: アカウントセッション終了と封印を並行実行する。どちらも完了してから再読み込みする。
       Cache Storageは公開静的ファイル（シェル・画像・フォント・CSS）のみで、Service Workerは
       API・認証を一切キャッシュしないため、ロック時に全削除すると次回起動が遅くなるだけで
       私的データの保護にはならない。よって削除しない。 */
    const signOutP=(async()=>{try{if(window.__foamiaLockSignOut)await window.__foamiaLockSignOut()}catch{}})();
    const sealed=await fmSealLocalVault();
    fmPinVaultKey=null;
    await signOutP;
    if(!sealed){if(errEl)errEl.textContent="暗号化に失敗したため、完全にはロックできませんでした。パスフレーズで解除してからもう一度お試しください";return}
    try{localStorage.setItem(FM_LOCK_STATE_KEY,"1")}catch{}
    location.reload();
  }finally{fmLocking=!1}
}
async function Ia(){
const now=Date.now(),lo=fmReadPinLockout();ka=Math.max(ka,lo.fails);Ca=Math.max(Ca,lo.until);if(now<Ca){const sec=Math.ceil((Ca-now)/1e3),label=sec>=3600?`${Math.ceil(sec/3600)}時間`:sec>=60?`${Math.ceil(sec/60)}分`:`${sec}秒`;return void(a("lockErrorText")&&(a("lockErrorText").textContent=`試行回数が多いため、あと${label}お待ちください`))}const t=a("unlockPinInput").value.trim()
;if(!t)return void(a("lockErrorText")&&(a("lockErrorText").textContent="PINまたはパスフレーズを入力してください"));
const res=await fmVerifyPin(t,x.pinHash);
if(res.ok){
  let activeKey=res.vaultKey;
  /* 9.1.9.117: 封印データの存在確認で全文を読み、解除でまた読む二重読みをやめる。 */
  const fmUnsealed=activeKey?await fmUnsealLocalVault(activeKey):!(await fmLockVaultExists());
  if(!fmUnsealed){
      ka++;const wait2=fmLockoutMs(ka);if(wait2>0)Ca=Date.now()+wait2;fmWritePinLockout(ka,Ca);
      const e2=a("lockCard");e2&&(e2.classList.remove("shake"),e2.offsetWidth,e2.classList.add("shake"));
      a("lockErrorText")&&(a("lockErrorText").textContent="封印データを復号できませんでした。パスフレーズを確認してください");
      a("unlockPinInput").value="";a("unlockPinInput").focus();return;
    }
  if(activeKey)fmRefreshStateAfterUnlock();
  if(res.upgrade){try{const newHash=await fmHashPin(t);x.pinHash=newHash;l("f-pin",x.pinHash);activeKey=fmPinVaultKey||activeKey}catch{}}
  if(activeKey)fmPinVaultKey=activeKey;
  ka=0;Ca=0;fmWritePinLockout(0,0);clearInterval(La);La=0;
  a("unlockPinInput").value="";a("lockErrorText")&&(a("lockErrorText").textContent="");
  fmLockState="unlocked";window.__fmLocked=!1;
  try{localStorage.removeItem(FM_LOCK_STATE_KEY)}catch{}
  fmSetDomLocked(!1);a("lockOverlay").classList.remove("open");
  if(fmBootDeferred||fmNeedsReinit){fmBootDeferred=!1;fmNeedsReinit=!1;Da()}
}else{ka++;const wait=fmLockoutMs(ka);if(wait>0)Ca=Date.now()+wait;fmWritePinLockout(ka,Ca);const e=a("lockCard");e&&(e.classList.remove("shake"),e.offsetWidth,e.classList.add("shake")),
a("lockErrorText")&&(a("lockErrorText").textContent=wait>0?`試行回数が多いため一時ロックしました（あと${wait>=3600e3?Math.ceil(wait/3600e3)+"時間":wait>=60e3?Math.ceil(wait/60e3)+"分":Math.ceil(wait/1e3)+"秒"}）`:"暗証番号が違います"),a("unlockPinInput").value="",a("unlockPinInput").focus()}}
window.addEventListener("pagehide",()=>{try{if(x.pinHash&&fmLockState==="unlocked"&&fmPinVaultKey){fmLockState="locked";window.__fmLocked=!0;fmSealLocalVault().then((ok)=>{if(ok){try{localStorage.setItem(FM_LOCK_STATE_KEY,"1")}catch{}}})}}catch{}});
function Aa(e){at(e)&&(Je=0,a("lightboxImg").style.transform="",
a("lightboxImg").src=e,a("lightboxDownload").href=e,a("lightbox").classList.add("open"))}function Na(){Je=0,a("lightbox").classList.remove("open"),a("lightboxImg").style.transform="",a("lightboxImg").removeAttribute("src"),
a("lightboxDownload").removeAttribute("href")}function Ta(){const e=a("messages");if(!e)return;const t=e.scrollHeight-e.scrollTop-e.clientHeight;a("scrollBottomBtn").classList.toggle("visible",t>180),fmIsAtBottom()&&(Ue=0,fmAdvanceLastRead()),
a("unreadScrollBadge").style.display=Ue>0?"inline-block":"none",a("unreadScrollBadge").textContent=Ue}a("lockNowBtn").addEventListener("click",(()=>{x.pinHash?(ua("settingsModal"),
Ma()):gt(T_("pinSetFirst"))})),a("unlockPinBtn").addEventListener("click",Ia),a("unlockPinInput").addEventListener("keydown",(e=>{"Enter"===e.key&&(e.preventDefault(),Ia())})),
a("wipeLocalBtn").addEventListener("click",(async()=>{if(await It(T_("wipeTitle"),T_("wipeBody"),T_("wipeOk"),!0)){try{localStorage.clear()}catch{}try{sessionStorage.clear()}catch{}try{if(window.caches&&caches.keys){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch{}try{window.name="";indexedDB.deleteDatabase("foamia-persist-v1");indexedDB.deleteDatabase("foamia-local-vault-v1");indexedDB.deleteDatabase("foamia-lock-vault-v3")}catch{}location.reload()}})),
a("lightboxRotateBtn").addEventListener("click",(()=>{Je=(Je+90)%360,a("lightboxImg").style.transform=`rotate(${Je}deg)`})),a("lightboxClose").addEventListener("click",Na),
a("lightbox").addEventListener("click",(e=>{e.target===a("lightbox")&&Na()})),a("messages").addEventListener("scroll",(()=>{Ta(),a("reactionPopover")?.classList.remove("open"),Ne=null,
document.querySelectorAll(".message.active").forEach((e=>e.classList.remove("active")))})),a("scrollBottomBtn").addEventListener("click",fmScrollToBottomSmooth),window.visualViewport&&window.visualViewport.addEventListener("resize",(()=>{const e=a("messages")
;e&&e.scrollHeight-e.scrollTop-e.clientHeight<220&&(e.scrollTop=e.scrollHeight)})),a("messages").addEventListener("scroll",(()=>{a("messages").scrollTop<70&&async function(){const e=a("messages")
;if(V||J||!X||"chat"!==ie)return;const t=a("messagesInner").querySelector(".message[data-ts]");if(!t)return void(J=!0);const n=Number(t.dataset.ts)||0;if(!n)return void(J=!0);V=!0
;const o=e.scrollHeight,s=e.scrollTop,r=q,myGen=window.__fmOlderGen=(window.__fmOlderGen||0)+1;try{const t=await lt("getOlderMessages",r,n,40,u);if(r!==q||myGen!==window.__fmOlderGen)return;const i=t&&t.messages||[];if(!i.length)return void(J=!0)
;const c=G,l=a("messagesInner").dataset.lastDate;G=null,a("messagesInner").dataset.lastDate="";const d=document.createDocumentFragment();i.forEach((e=>an(e,!0,d))),a("messagesInner").prepend(d),G=c,
a("messagesInner").dataset.lastDate=l||"",tn(),fmReorderMessages(),requestAnimationFrame((()=>{e.scrollTop=s+(e.scrollHeight-o)})),(!1===t.hasMore||i.length<40)&&(J=!0)}catch(e){gt(T_("historyLoadFailed"))}finally{V=!1}}()
}),{passive:!0}),(()=>{let e=0,t=0,n=null,o=0;const s=a("messagesInner");s.addEventListener("touchstart",(a=>{const s=a.changedTouches&&a.changedTouches[0];n=a.target.closest("article.message"),
s&&n&&window.matchMedia("(max-width: 720px)").matches?(e=s.clientX,t=s.clientY,o=Date.now()):n=null}),{passive:!0}),s.addEventListener("touchend",(a=>{const s=a.changedTouches&&a.changedTouches[0],r=n
;if(n=null,!s||!r||Date.now()-o>900)return;const i=s.clientX-e,c=s.clientY-t;if(Math.abs(i)<55||Math.abs(i)<1.25*Math.abs(c))return;const l=U.get(r.dataset.id);l&&!l.deleted&&(en=Date.now()+600,
i<0?(document.querySelectorAll(".message.actions-open").forEach((e=>e.classList.remove("actions-open"))),Nn(l),
gt(T_("replySet"))):(document.querySelectorAll(".message.actions-open").forEach((e=>e.classList.remove("actions-open"))),r.classList.add("actions-open")))}),{passive:!0})})(),
document.addEventListener("click",(e=>{e.target.closest("#roomMenu")||e.target.closest("#roomMenuBtn")||a("roomMenu").classList.remove("open"),
e.target.closest("#reactionPopover")||(a("reactionPopover")?.classList.remove("open"),Ne=null),e.target.closest("#emojiPicker")||e.target.closest("#toggleEmojiBtn")||a("emojiPicker").classList.remove("open"),
e.target.closest("#attachPopup")||e.target.closest("#toggleAttachBtn")||a("attachPopup").classList.remove("open"),
e.target.closest("#mentionPopup")||e.target.closest("#messageInput")||a("mentionPopup").classList.remove("open"),
e.target.closest("article.message")||document.querySelectorAll(".message.active, .message.actions-open").forEach((e=>e.classList.remove("active","actions-open")))})),
document.addEventListener("keydown",(e=>{const t="Comma"===e.code?",":String(e.key||"").toLowerCase(),n=e.ctrlKey||e.metaKey,o=e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey
;"Escape"===e.key&&(document.querySelectorAll(".message.actions-open,.message.active").forEach((el=>el.classList.remove("actions-open","active"))));return"Escape"===e.key?(document.querySelectorAll(".overlay.open").forEach((e=>{["confirmModal","lockOverlay"].includes(e.id)||ua(e.id)})),a("imageReviewModal").classList.contains("open")&&va(),Na(),
a("reactionPopover")?.classList.remove("open"),Ne=null,a("emojiPicker").classList.remove("open"),
void a("attachPopup").classList.remove("open")):!n||e.altKey||"f"!==t||e.shiftKey?n&&!e.altKey&&"k"===t&&e.shiftKey?(e.preventDefault(),S="favorites",a("roomSearchInput").value="",Mn(),
void a("roomsModal").classList.add("open")):!n||e.altKey||"k"!==t||e.shiftKey?void(o&&("g"===t?(e.preventDefault(),rn("chat"),a("messageInput").focus()):"l"===t?(e.preventDefault(),
rn("library")):"u"===t?(e.preventDefault(),rn("users")):"p"===t?(e.preventDefault(),document.querySelector(".profile-trigger")?.click()):","===t?(e.preventDefault(),
document.querySelector(".settings-trigger")?.click()):"n"===t?(e.preventDefault(),wa()):"m"===t?(e.preventDefault(),M.includes(q)?M=M.filter((e=>e!==q)):M.push(q),l("f-muted-rooms",JSON.stringify(M)),
a("roomsModal").classList.contains("open")&&Mn(),gt(M.includes(q)?T_("muteOffToast"):T_("muteOnToast"))):"e"===t?(e.preventDefault(),a("menuExportTxt").click()):"h"===t?(e.preventDefault(),Yn(),
a("commandsModal").classList.add("open")):"a"===t?(e.preventDefault(),a("emojiPicker").classList.remove("open"),a("attachPopup").classList.toggle("open"),
a("attachPopup").classList.contains("open")&&(Pt().catch((()=>{})))):"i"===t?(e.preventDefault(),a("attachPopup").classList.remove("open"),
a("imageInput").click()):"s"===t?(e.preventDefault(),a("searchBar").classList.add("open"),a("searchInput").focus()):"j"===t&&(e.preventDefault(),fmScrollToBottomSmooth()))):(e.preventDefault(),S="all",Mn(),void a("roomsModal").classList.add("open")):(e.preventDefault(),a("searchBar").classList.add("open"),void a("searchInput").focus())}))
;let Ra=!1,Ba=!1,Pa=!1;
function fmScheduleLocalModels(){
 /* メモリ削減: 端末内モデルは起動時に読み込まない。判断時（送信・画像添付）にだけ読み込み、
    一定時間使われなければ解放する（fmLocalTextGuard / Pt 側で遅延読み込み）。 */
}
function $a(){if(g||Ba||!u||fmIsAccountSignedIn())return;Ba=!0;let e=0;const owner=f,authEpoch=fmAccountAuthEpoch,t=async()=>{e++;if(owner!==f||authEpoch!==fmAccountAuthEpoch)return void(Ba=!1);try{const e=await lt("ensureMyPublicUserId",u),t=String(e&&e.publicUserId||"")
;if(owner!==f||authEpoch!==fmAccountAuthEpoch)return void(Ba=!1);if(/^\d{12}$/.test(t))return g=t,rt(),void ot()}catch(e){}e<3?setTimeout(t,1200*e):Ba=!1};setTimeout(t,250)}function fmShowRestrictionScreen(restriction){
 try{
  if(!restriction||!window.__fmStatusScreen)return false;
  const kind=restriction.kind==="evasion"?"evasion":"restriction";
  const until=Number(restriction.mutedUntil)||0;
  const mins=until> Date.now()?Math.max(1,Math.ceil((until-Date.now())/60000)):(Number(restriction.durationMin)||0);
  /* 9.1.9.154: durationMin 0・期限なしは無期限。「5分間」と表示せず自動再読み込みもしない */
  const indefinite=kind==="evasion"||(!until&&!mins);
  window.__fmStatusScreen.show(kind,{reason:restriction.reason||"",durationText:indefinite?"無期限":mins+"分間",durationMin:indefinite?0:mins,indefinite:indefinite,appealUrl:restriction.appealUrl||""});
  /* 制限が終わったら自動で戻れるよう、期限に再読み込みする（無期限は対象外） */
  clearTimeout(window.__fmRestrictionReloadTimer);
  if(!indefinite&&until>Date.now()&&until-Date.now()<86400000){window.__fmRestrictionReloadTimer=setTimeout(()=>{try{location.reload()}catch{}},until-Date.now()+800)}
  document.title=(kind==="evasion"?"制限回避行為が検出されました":"利用制限が有効になりました")+" · Foamia Chat";
  return true;
 }catch{return false}
}
function renderFoamiaBanScreen(info,userId){
 document.querySelectorAll(".app,.reaction-popover,.status-toast").forEach(el=>el.style.display="none");
 const expiresAt=Number(info&&info.expiresAt)||0;
 const indefinite=!expiresAt;
 const shown=fmShowRestrictionScreen({
  kind:indefinite?"evasion":"restriction",
  reason:String((info&&info.reason)||"利用規約違反").replace(/。$/,""),
  durationMin:expiresAt?Math.max(1,Math.round((expiresAt-Date.now())/60000)):0,
  mutedUntil:expiresAt,
  appealUrl:String((info&&info.appealUrl)||"")
 });
 if(!shown)document.title="サービスをご利用いただけません · Foamia Chat";
}
let fmTransformersModule=null,fmTransformersImport=null;
/* サイトデータ保存(localStorage)が使えるかを書き込みテストで一度だけ確認する。
   保存領域が使えない端末では端末内モデル(約133MB/約57MB)を毎回取り直すことになり
   キャッシュも保持できないため、ローカル推論は行わずサーバー側の必須チェックに任せる。 */
/* Keep local model downloads strictly behind a real, writable site-cache probe.
   localStorage alone is not enough: Transformers.js stores model files in CacheStorage.
   If either storage path is unavailable, never import the model runtime or request model files. */
const FM_TEXT_GUARD_MIN_FREE_BYTES=145*1024*1024;
const FM_FACE_GUARD_MIN_FREE_BYTES=64*1024*1024;
let fmSiteStorageProbe=null,fmModelStorageProbe=null,fmModelStorageProbePromise=null;
function fmSiteStorageAvailable(){
 if(fmSiteStorageProbe!==null)return fmSiteStorageProbe;
 let ok=false;
 try{
  const k="__fm_storage_probe__"+Math.random().toString(36).slice(2);
  localStorage.setItem(k,"1");
  ok=localStorage.getItem(k)==="1";
  try{localStorage.removeItem(k)}catch(_e){}
 }catch(_e){ok=false}
 fmSiteStorageProbe=ok;
 return ok;
}
async function fmEnsureModelStorage(requiredBytes=0){
 if(!fmSiteStorageAvailable())return false;
 if(fmModelStorageProbe===null){
  if(!fmModelStorageProbePromise){
   fmModelStorageProbePromise=(async()=>{
    if(!window.caches||typeof window.caches.open!=="function")return false;
    const cacheName="foamia-model-storage-probe-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
    let cache=null,probe=null,ok=false;
    try{
     cache=await window.caches.open(cacheName);
     const origin=location&&location.origin&&location.origin!=="null"?location.origin:"";
     if(!origin)return false;
     probe=new Request(origin+"/__foamia_model_storage_probe__?v="+Math.random().toString(36).slice(2));
     await cache.put(probe,new Response("ok",{headers:{"Content-Type":"text/plain","Cache-Control":"no-store"}}));
     const cached=await cache.match(probe);
     ok=!!cached&&await cached.text()==="ok";
    }catch(_e){ok=false}
    finally{
     try{if(cache&&probe)await cache.delete(probe)}catch(_e){}
     try{if(window.caches)await window.caches.delete(cacheName)}catch(_e){}
    }
    return ok;
   })().then(ok=>{fmModelStorageProbe=!!ok;return fmModelStorageProbe;}).catch(()=>{fmModelStorageProbe=false;return false;}).finally(()=>{fmModelStorageProbePromise=null;});
  }
  await fmModelStorageProbePromise;
 }
 if(!fmModelStorageProbe)return false;
 /* A successful tiny CacheStorage write does not guarantee room for model weights. */
 if(Number(requiredBytes)>0){
  try{
   const storage=typeof navigator!=="undefined"&&navigator.storage;
   if(storage&&typeof storage.estimate==="function"){
    const estimate=await storage.estimate();
    const quota=Number(estimate&&estimate.quota),usage=Number(estimate&&estimate.usage);
    if(Number.isFinite(quota)&&Number.isFinite(usage)&&quota>=usage&&quota-usage<Number(requiredBytes))return false;
   }
  }catch(_e){}
 }
 return true;
}
async function fmGetTransformers(){
 if(!await fmEnsureModelStorage(FM_TEXT_GUARD_MIN_FREE_BYTES))throw new Error("サイトデータ保存が利用できないため、端末内モデルを使用しません（安全チェックはサーバー側で行います）");
 if(fmTransformersModule)return fmTransformersModule;
 if(!fmTransformersImport){
  fmTransformersImport=import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2").then(lib=>{
   const env=lib.env||{};env.allowLocalModels=false;env.allowRemoteModels=true;env.useBrowserCache=true;env.useCustomCache=false;
   if(env.backends&&env.backends.onnx&&env.backends.onnx.wasm)env.backends.onnx.wasm.numThreads=1;
   env.remoteHost="https://huggingface.co";env.remotePath="/{model}/resolve/{revision}/";
   fmTransformersModule=lib;return lib;
  }).catch(error=>{fmTransformersImport=null;throw error;});
 }
 return fmTransformersImport;
}

/* 端末内モデルは専用Workerで実行し、解放時はWorkerごと終了する。
   メインスレッドで動かすとWASMアリーナがdispose後もタブに残り続け、
   長時間タブで数百MBまで膨らむため。 */
function fmGuardWorkerProxy(task,model,dtype,onProgress){
 const src=[
  "import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';",
  "env.allowLocalModels=false;env.allowRemoteModels=true;env.useBrowserCache=true;env.useCustomCache=false;",
  "if(env.backends&&env.backends.onnx&&env.backends.onnx.wasm)env.backends.onnx.wasm.numThreads=1;",
  "env.remoteHost='https://huggingface.co';env.remotePath='/{model}/resolve/{revision}/';",
  "let clf=null;",
  "onmessage=async e=>{const d=e.data||{};",
  " try{",
  "  if(d.type==='load'){clf=await pipeline(d.payload.task,d.payload.model,{dtype:d.payload.dtype,progress_callback:info=>postMessage({type:'progress',info:{status:info&&info.status,progress:info&&info.progress}})});postMessage({id:d.id,type:'loaded'});}",
  "  else if(d.type==='classify'){const out=await clf(d.payload.input,d.payload.options);postMessage({id:d.id,type:'result',output:out});}",
  " }catch(err){postMessage({id:d.id,type:'error',error:String(err&&err.message||err)});}",
  "};"
 ].join("\n");
 const blobUrl=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
 const worker=new Worker(blobUrl,{type:'module'});
 let seq=0;const pending=new Map();
 worker.onmessage=e=>{
  const d=e.data||{};
  if(d.type==='progress'){try{onProgress&&onProgress(d.info)}catch{}return;}
  const pr=pending.get(d.id);if(!pr)return;pending.delete(d.id);
  if(d.type==='error')pr.reject(new Error(d.error||'guard worker error'));else pr.resolve(d.output);
 };
 worker.onerror=e=>{
  const err=new Error((e&&e.message)||'guard worker error');
  pending.forEach(pr=>pr.reject(err));pending.clear();
  try{URL.revokeObjectURL(blobUrl)}catch{}
 };
 const call=(type,payload)=>new Promise((resolve,reject)=>{
  const id=++seq;pending.set(id,{resolve,reject});
  worker.postMessage({id,type,payload});
 });
 const fn=async(input,options)=>{
  let inp=input;
  if(inp&&typeof inp==='object'&&typeof inp.toDataURL==='function')inp=inp.toDataURL('image/jpeg',0.92);
  return call('classify',{input:inp,options});
 };
 fn.dispose=async()=>{try{worker.terminate()}catch{}try{URL.revokeObjectURL(blobUrl)}catch{}};
 fn.load=()=>call('load',{task,model,dtype});
 return fn;
}
let fmTextGuardClassifier=null,fmTextGuardLoading=null,fmTextGuardState="idle",fmTextGuardError="";
async function fmLoadTextGuardAtStartup(){
 if(fmTextGuardClassifier)return true;
 if(fmTextGuardState==="failed"||fmTextGuardState==="server")return false;
 if(fmTextGuardLoading)return fmTextGuardLoading;
 fmTextGuardState="loading";
 fmTextGuardLoading=(async()=>{
  /* No model request (including the JS runtime) unless both localStorage and CacheStorage work. */
  if(!await fmEnsureModelStorage(FM_TEXT_GUARD_MIN_FREE_BYTES)){fmTextGuardState="server";return false;}
  const classifier=fmGuardWorkerProxy("text-classification",fmPickTextGuardModel(),"q8",info=>{
    if(info&&info.status==="progress_total"&&Number.isFinite(info.progress)){
     const pct=Math.max(0,Math.min(100,Number(info.progress)||0));
     try{window.dispatchEvent(new CustomEvent("foamia-local-guard-progress",{detail:{percent:pct}}))}catch{}
    }
   });
  await classifier.load();
  fmTextGuardClassifier=classifier;fmTextGuardState="ready";fmTextGuardLastUse=Date.now();fmScheduleTextGuardIdleRelease();
  try{window.dispatchEvent(new CustomEvent("foamia-local-guard-ready"))}catch{}
  return true;
 })().catch(error=>{
  fmTextGuardError=String(error&&error.message||error||"model_load_failed");fmTextGuardState="failed";fmTextGuardClassifier=null;
  console.warn("[Foamia] Local text moderation unavailable; server Workers AI will be used.",fmTextGuardError);
  return false;
 }).finally(()=>{fmTextGuardLoading=null;});
 return fmTextGuardLoading;
}
function fmModerationTextTarget(payload){
 const parts=[String(payload&&payload.text||"").trim()];
 if(payload&&payload.senderName&&payload.senderName!=="ゲスト")parts.push(String(payload.senderName));
 const meta=payload&&payload.meta;
 if(meta&&meta.type==="poll"){
  parts.push(String(meta.question||""));
  if(Array.isArray(meta.options))meta.options.forEach(option=>parts.push(String(option&&option.text||option||"")));
 }else if(meta&&(meta.type==="card"||meta.type==="embed"||meta.type==="action")){
  const collect=(v,d)=>{if(d>3)return;if(typeof v==="string"){if(!/^https?:\/\//i.test(v)&&!/^data:/i.test(v))parts.push(v.slice(0,500));return}if(Array.isArray(v)){v.slice(0,20).forEach(x=>collect(x,d+1));return}if(v&&typeof v==="object")Object.entries(v).slice(0,30).forEach(([k,x])=>{if(!/url|src|img|image|audio|key|id/i.test(k))collect(x,d+1)})};
  collect(meta,0);
 }
 return parts.filter(Boolean).join("\n").slice(0,6000);
}
/* 9.0.0.0: 安全チェックは端末内モデルを優先。判定できた場合は結果(localGuard)をサーバーへ添え、サーバー側AI判定を省略する。
   端末内で判定できないとき（未対応端末・読み込み失敗・推論失敗）だけ、サーバー側（Workers AI / Sarashina）で確認する。 */
/* メモリ8GB以上かつ論理4コア以上なら130M、それ以外（値を取得できないブラウザーを含む）は70M。 */
/* 安全確認は全デバイス既定で Sarashina 3 Nano。できない時だけ端末内モデルで確認する（設定で端末内優先にも変更可） */
function fmGuardNanoMode(){try{const v=localStorage.getItem("f-guard-nano-v2");if(v==="0")return false}catch{}return true}
function fmPickTextGuardModel(){
 const strong=Number(navigator.deviceMemory)>=8&&Number(navigator.hardwareConcurrency)>=4;
 return strong?"tsubu-ai/modernbert-ja-130m-toxicity":"tsubu-ai/modernbert-ja-70m-toxicity";
}
const FM_LOCAL_GUARD_MODEL=fmPickTextGuardModel();
let fmTextGuardLastUse=0,fmTextGuardIdleTimer=0;
function fmScheduleTextGuardIdleRelease(){
 if(fmTextGuardIdleTimer)return;
 fmTextGuardIdleTimer=setInterval(async()=>{
   if(fmTextGuardLoading)return;
   if(!fmTextGuardClassifier){clearInterval(fmTextGuardIdleTimer);fmTextGuardIdleTimer=0;return}
  if(Date.now()-fmTextGuardLastUse<30*1000)return;
  const c=fmTextGuardClassifier;fmTextGuardClassifier=null;fmTextGuardState="idle";
  try{if(c&&typeof c.dispose==="function")await c.dispose()}catch{}
  clearInterval(fmTextGuardIdleTimer);fmTextGuardIdleTimer=0;
 },10*1000);
}
async function fmLocalTextGuard(target){
 target=String(target||"").slice(0,6000);
 if(!target.trim())return null;
 fmTextGuardLastUse=Date.now();fmScheduleTextGuardIdleRelease();
 if(!fmTextGuardClassifier&&fmTextGuardState!=="failed"&&fmTextGuardState!=="server"){
  /* 判断時にだけ読み込む。キャッシュ済みなら数秒で使える。間に合わなければ今回はサーバー判定。 */
  try{await Promise.race([fmLoadTextGuardAtStartup(),new Promise(r=>setTimeout(r,1200))])}catch{}
 }
 if(!fmTextGuardClassifier||fmTextGuardState!=="ready")return null;
 try{
  const output=await fmTextGuardClassifier(target,{top_k:null,truncation:true});
  const items=(Array.isArray(output)?output.flat(Infinity):[output]).filter(item=>item&&typeof item.label==="string"&&Number.isFinite(Number(item.score)));
  if(!items.length)return null;
  const toxic=items.find(item=>/toxic/i.test(item.label)&&!/non.?toxic|nontoxic|not.?toxic/i.test(item.label));
  const score=toxic?Math.max(0,Math.min(1,Number(toxic.score))):0;
  return{model:FM_LOCAL_GUARD_MODEL,decision:score>=.995?"FLAG":"PASS",toxic:Math.round(score*1e4)/1e4};
 }catch(error){
  console.warn("[Foamia] Local text moderation inference failed; server Workers AI will be used.",String(error&&error.message||error));
  try{if(fmTextGuardClassifier&&typeof fmTextGuardClassifier.dispose==="function")await fmTextGuardClassifier.dispose()}catch{}
  fmTextGuardClassifier=null;fmTextGuardState="failed";fmTextGuardError=String(error&&error.message||error||"inference_failed");
  return null;
 }
}
function fmLocalGuardFlagged(){const error=new Error("投稿内容が有害な表現と高い確度で判定されました。文章を修正してください。");error.retryable=false;error.code="local_text_guard_flagged";return error}
async function fmPreflightTextModeration(payload){
 if(payload)delete payload.localGuard;
 const target=fmModerationTextTarget(payload);if(!target)return;
 payload.botScore=fmBotScore();
 try{__fmBot.sends=(__fmBot.sends||0)+1}catch{}
 if(fmGuardNanoMode()){payload.guardMode="nano";return}
 const verdict=await fmLocalTextGuard(target);
 if(!verdict)return;
 if(verdict.decision==="FLAG")throw fmLocalGuardFlagged();
 payload.localGuard=verdict;
}
async function Da(){try{window.__fmBootUI&&window.__fmBootUI.setStage(58,T_("boot_connect"))}catch{}if(Et(),rt(),!p||!u){wt("error");a("retryInit").classList.add("visible");gt(T_("secureCtxRequired"));try{window.__fmBootUI&&window.__fmBootUI.fail(T_("secureCtxRequired"))}catch{}return}if(x.pinHash&&fmIsLocked()){fmBootDeferred=!0;Ma(!0);try{window.__fmBootUI&&window.__fmBootUI.complete()}catch{}return}wt(navigator.onLine?"syncing":"error"),a("retryInit").classList.remove("visible")
;try{try{window.__fmBootUI&&window.__fmBootUI.setStage(76,T_("boot_appdata"))}catch(_e){}const __appDataStart=Date.now();const e=await lt("getAppData",u);__markBoot("getAppDataResolved");try{window.__fmBootUI&&window.__fmBootUI.setStage(77,T_("boot_rooms").replace("{n}",String(Math.round((Date.now()-__appDataStart)/100)/10)))}catch{}if(e&&e.blockStatus&&e.blockStatus.active){renderFoamiaBanScreen(e.blockStatus,e.myPublicUserId||"");try{window.__fmBootUI&&window.__fmBootUI.complete()}catch{}return}try{window.__FOAMIA_AI_PERSONA__=String(e&&e.aiPersona||"")}catch(_pe){}Pe=ht(e.appUrl||"")||ht(location.href)||Pe,ft(e.appVersion,e.appUrl,e.appUrlUpdatedAt,e.criticalUpdate,e.minimumSupportedVersion,e.releaseMessage),
f&&y&&at(y)&&W.set(f,y),rt(),_=e.rooms||[],F=e.roomsRev||"";const __fbRoom=e.activeRoomId||"default",__urlRoom=fmGetUrlRoom();q=__urlRoom&&Array.isArray(_)&&_.some((r=>r&&r.id===__urlRoom))?__urlRoom:__fbRoom,fmSyncRoomUrl(q,"replace"),Q=e.rev||"",K=e.pinnedMessage||null,Y=e.totalCount||0,kn(q),Ln(),Sn(),fmUpdateInmuSearchSuggestion();const t=document.createDocumentFragment(),n=a("messagesInner");n.replaceChildren(),
n.dataset.lastDate="",ge=Number(ye[q]||0),ve=!1,a("reactionPopover")?.classList.remove("open"),Ne=null,U.clear(),fmReplyMap.clear(),fmLastAuthorUiState.clear(),Z=0,X=!1,G=null,Xe=0,fmPrunedIds.clear(),(q===__fbRoom?e.messages||[]:[]).forEach((e=>an(e,!0,t,!1,!0))),n.appendChild(t),tn(),fmReorderMessages(),X=!0,hn(),__markBoot("firstMessagesRendered"),(()=>{try{window.__fmBootUI&&window.__fmBootUI.setStage(84,T_("boot_render"))}catch{}})(),__flushBootLog(),
U.size||R.some((e=>e.roomId===q))?nn():a("emptyState").style.display="block",a("messageInput").value=P[q]||"",wt("online"),ot(),pn(),wn(),(()=>{try{window.__fmBootUI&&window.__fmBootUI.setStage(86,T_("boot_roommsg"))}catch{}})(),fmScheduleLocalModels(),Ra||(Ra=!0,document.addEventListener("visibilitychange",(()=>{
document.hidden?mn():(qe=0,En(),ot(),pn(),fmScheduleLocalModels())})),window.addEventListener("online",(()=>{if(fmTextGuardState==="failed"){fmTextGuardState="idle";Pa=!1}fmScheduleLocalModels();fmFlushPendingUnverified()})),window.addEventListener("focus",(()=>{document.hidden||Date.now()-ne<400||(ot(),pn())})),window.addEventListener("pageshow",(()=>{document.hidden||Date.now()-ne<400||(ot(),pn())})))}catch(e){
/* 9.1.9.26: 最初の読み込みだけ初期化が失敗し再リロードで治る状態を避けるため、1回だけ自動で再試行する */
if(!window.__fmInitRetried){window.__fmInitRetried=!0;setTimeout(()=>Da(),1500);return}
wt("error"),a("retryInit").classList.add("visible"),gt(e.message||"接続に失敗しました");try{window.__fmBootUI&&window.__fmBootUI.fail(e.message||T_("boot_fail_conn"))}catch{}}}a("retryInit").addEventListener("click",()=>{try{window.__fmBootUI&&window.__fmBootUI.retry()}catch{}Da()}),a("messageInput")&&a("messageInput").addEventListener("keydown",(e=>{
if((e.ctrlKey||e.metaKey)&&!e.altKey&&("b"===e.key.toLowerCase()||"i"===e.key.toLowerCase())){e.preventDefault()
;const t="b"===e.key.toLowerCase()?"**":"*",n=a("messageInput"),o=n.selectionStart,s=n.selectionEnd,r=n.value.slice(o,s)||"文字";n.value=n.value.slice(0,o)+t+r+t+n.value.slice(s),n.setSelectionRange(o+t.length,o+t.length+r.length),n.dispatchEvent(new Event("input"))}})),
a("menuCopyInvite").addEventListener("click",(()=>{a("roomMenu").classList.remove("open");let t="";try{const e=new URL(Pe||ht(location.href)||location.href);e.searchParams.set("room",q),t=e.toString()}catch{const e=Pe||ht(location.href)||location.href;t=e+(e.includes("?")?"&":"?")+"room="+encodeURIComponent(q)}
;navigator.clipboard.writeText(t).then((()=>gt(T_("inviteCopied")))).catch((()=>gt(T_("copyFailed"))))})),a("menuExportMd").addEventListener("click",(()=>{a("roomMenu").classList.remove("open")
;const e=Array.from(U.values()).filter((e=>!e.deleted)).sort(((e,t)=>(e.timestamp||0)-(t.timestamp||0)))
;ba(["# "+bn().name,""].concat(e.map((e=>"- **"+(e.senderName||"ゲスト")+"** ("+new Date(e.timestamp).toLocaleString()+"): "+(e.text||"[画像]")))).join("\n"),"text/markdown;charset=utf-8","md")})),
a("menuExportJson").addEventListener("click",(()=>{a("roomMenu").classList.remove("open");const e=Array.from(U.values()).sort(((e,t)=>(e.timestamp||0)-(t.timestamp||0)));ba(JSON.stringify({room:bn(),
exportedAt:Date.now(),messages:e},null,2),"application/json;charset=utf-8","json")})),a("rightClickReplyBtn").addEventListener("click",(()=>{x.rightClickReply=!x.rightClickReply,
l("f-rc-reply",x.rightClickReply?"1":"0"),Et()})),a("streamerModeBtn").addEventListener("click",(()=>{x.streamerMode=!x.streamerMode,l("f-streamer",x.streamerMode?"1":"0"),Et()})),a("hideRetractedBtn")&&a("hideRetractedBtn").addEventListener("click",(()=>{x.hideRetracted=!x.hideRetracted,l("f-hide-retracted",x.hideRetracted?"1":"0"),Et(),U.forEach(((e,t)=>{const n=document.querySelector(`.message[data-id="${CSS.escape(t)}"]`);n&&Yt(n,e)}))})),a("errorDebugBtn")&&a("errorDebugBtn").addEventListener("click",(()=>{x.errorDebug=!x.errorDebug,l("f-error-debug",x.errorDebug?"1":"0"),Et()})),a("a11yMotionBtn")&&a("a11yMotionBtn").addEventListener("click",(()=>{x.reduceMotion=!x.reduceMotion,l("f-motion",x.reduceMotion?"1":"0"),Et()})),a("a11yContrastBtn")&&a("a11yContrastBtn").addEventListener("click",(()=>{x.a11yContrast=!x.a11yContrast,l("f-contrast",x.a11yContrast?"1":"0"),Et()})),a("a11yBoldBtn")&&a("a11yBoldBtn").addEventListener("click",(()=>{x.a11yBold=!x.a11yBold,l("f-boldtext",x.a11yBold?"1":"0"),Et()})),a("a11yUnderlineBtn")&&a("a11yUnderlineBtn").addEventListener("click",(()=>{x.a11yUnderline=!x.a11yUnderline,l("f-underline",x.a11yUnderline?"1":"0"),Et()})),a("a11yBigTouchBtn")&&a("a11yBigTouchBtn").addEventListener("click",(()=>{x.a11yBigTouch=!x.a11yBigTouch,l("f-bigtouch",x.a11yBigTouch?"1":"0"),Et()})),a("a11yZoomSelect")&&a("a11yZoomSelect").addEventListener("change",(e=>{x.a11yZoom=parseFloat(e.target.value)||1,l("f-zoom",String(x.a11yZoom)),document.documentElement.setAttribute("data-a11y-zoom",String(x.a11yZoom)),window.dispatchEvent(new Event("resize"))})),a("a11ySpacingBtn")&&a("a11ySpacingBtn").addEventListener("click",(()=>{x.a11ySpacing=!x.a11ySpacing,l("f-spacing",x.a11ySpacing?"1":"0"),document.documentElement.setAttribute("data-a11y-spacing",x.a11ySpacing?"on":"off"),Et()})),a("a11yFocusBtn")&&a("a11yFocusBtn").addEventListener("click",(()=>{x.a11yFocus=!x.a11yFocus,l("f-focus",x.a11yFocus?"1":"0"),document.documentElement.setAttribute("data-a11y-focus",x.a11yFocus?"on":"off"),Et()})),a("privacyStreamerBtn")&&a("privacyStreamerBtn").addEventListener("click",(()=>{x.streamerMode=!x.streamerMode,l("f-streamer",x.streamerMode?"1":"0"),Et()})),a("privacyTypingBtn")&&a("privacyTypingBtn").addEventListener("click",(()=>{x.shareTyping=!x.shareTyping,l("f-typing",x.shareTyping?"1":"0"),Et()})),a("privacyAiHistoryBtn")&&a("privacyAiHistoryBtn").addEventListener("click",(()=>{x.aiHistoryOff=!x.aiHistoryOff,l("f-ai-hist-off",x.aiHistoryOff?"1":"0"),x.aiHistoryOff&&(function(){try{const kill=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf("f-ai-history")===0)kill.push(k)}kill.forEach(k=>{try{window.FoamiaHistoryVault&&window.FoamiaHistoryVault.remove(k)}catch(e){}})}catch(e){}})(),window.__fmAiHistoryReset&&window.__fmAiHistoryReset(),Et()})),a("privacyFriendsBtn")&&a("privacyFriendsBtn").addEventListener("click",(()=>{"function"==typeof window.__fmFrOpenFriends?window.__fmFrOpenFriends("settings"):gt(typeof window.__fmFrT==="function"?window.__fmFrT("frUnavailable"):"フレンド機能はまだ利用できません")})),a("privacySecBtn")&&a("privacySecBtn").addEventListener("click",(()=>{const tb=document.querySelector('#settingsTabs .tab-btn[data-set="sec"]');tb&&tb.click()})),a("privacyNotifyBtn")&&a("privacyNotifyBtn").addEventListener("click",(()=>{x.notifyHideBody=!x.notifyHideBody,l("f-notify-nobody",x.notifyHideBody?"1":"0"),Et()})),a("privacyStealthBtn")&&a("privacyStealthBtn").addEventListener("click",(()=>{const s="stealth"===b?"online":"stealth";b=s,l("foamia-status",s),rt(),fmChat.sendWsPresence(),pn(),Et()})),
a("autoLockSelect").addEventListener("change",(e=>{x.autoLockMin=Number(e.target.value)||0,
l("f-autolock",String(x.autoLockMin)),Fa()})),a("lockKeypad")&&a("lockKeypad").addEventListener("click",(e=>{const t=e.target.closest("[data-pin]");if(!t)return
;const n=t.dataset.pin,o=a("unlockPinInput");"clr"===n?o.value="":"bs"===n?o.value=o.value.slice(0,-1):o.value.length<64&&(o.value+=n)}));let _a=0;function Fa(){
clearTimeout(_a),x.pinHash&&x.autoLockMin>0&&(_a=setTimeout((()=>{a("lockOverlay").classList.contains("open")||Ma()}),6e4*x.autoLockMin))}function qa(e=""){const t=a("paletteList");t.replaceChildren()
;const n=e.trim().toLowerCase();[..._.map((e=>({icon:"door",label:`${T_("palRoomPrefix")}${e.name}`,sub:e.topic||T_("palSwitch"),run:()=>In(e.id)}))),{icon:"settings",label:T_("palOpenSettings"),sub:T_("palOpenSettingsSub"),
run:()=>document.querySelector(".settings-trigger")?.click()},{icon:"user",label:T_("palEditProfile"),sub:T_("palEditProfileSub"),run:()=>document.querySelector(".profile-trigger")?.click()},{icon:"toolbox",label:T_("palOpenTools"),
sub:T_("palOpenToolsSub"),run:()=>{a("scratchpadInput").value=$[D]||"",a("ngWordsInput").value=A.join(", "),ta(),a("toolsModal").classList.add("open")}},{icon:"plus",label:T_("palNewRoom"),sub:T_("palNewRoomSub"),run:()=>wa()},{icon:"lock",label:T_("palLockNow"),sub:T_("palLockNowSub"),run:()=>a("lockNowBtn").click()
}].filter((e=>!n||e.label.toLowerCase().includes(n)||e.sub.toLowerCase().includes(n))).slice(0,20).forEach((e=>{const n=document.createElement("button");n.type="button",n.className="cmd-palette-item"
;const a=document.createElement("strong");a.style.cssText="display:inline-flex;align-items:center;gap:8px;min-width:0;",a.append(fmSvg(e.icon||"more",16),document.createTextNode(e.label));const o=document.createElement("span");o.style.cssText="font-size:11.5px;color:var(--muted);",o.textContent=e.sub,n.append(a,o),
n.addEventListener("click",(()=>{ua("paletteModal"),e.run()})),t.appendChild(n)}))}["pointerdown","keydown"].forEach((e=>document.addEventListener(e,Fa,{passive:!0}))),Fa(),
a("paletteInput").addEventListener("input",(e=>qa(e.target.value))),document.addEventListener("keydown",(e=>{
!e.ctrlKey&&!e.metaKey||e.altKey||"p"!==e.key.toLowerCase()&&"/"!==e.key||(e.preventDefault(),a("paletteInput").value="",qa(""),a("paletteModal").classList.add("open"),a("paletteInput").focus())}))
;const I18N={
ja:{
  settingsTitle:"設定",tabUi:"表示",tabSync:"同期・通知",tabSec:"セキュリティ",tabInfo:"情報・移行",close:"閉じる",
  langLabel:"表示言語 / Language",langSub:"UIの表示言語を切り替え",themeLabel:"カラーテーマ",themeSub:"お好みの雰囲気に",
  fontLabel:"文字の種類と大きさ",shapeLabel:"余白・形・時刻の見え方",patternLabel:"背景の模様 / 動きを減らす",
  syncSpeedLabel:"会話の更新スピード",syncSpeedSub:"速くするほどすぐ届きます（送信直後は自動で速くなります）",
  sendKeyLabel:"送信するキー",sendKeySub:"長文を書く時はCtrl+Enterが便利",
  typingTtsLabel:"入力中のお知らせ / 自動読み上げ",soundLabel:"新着メッセージの音",notifyLabel:"画面外の通知ポップアップ",
  wgPresetLabel:"モデルガード感度プリセット",wgPresetSub:"安全判定の厳しさ",
  rcReplyLabel:"右クリックで返信",rcReplySub:"オフにすると通常の右クリックメニューを表示",
  streamerLabel:"配信者プライバシーモード",streamerSub:"公開IDやユーザー名をぼかして表示",tabA11y:"アクセシビリティ",tabPrivacy:"プライバシー",a11yMotionLabel:"動きを減らす",a11yMotionSub:"アニメーションや切り替えの動きを抑えます",a11yContrastLabel:"コントラストを高める",a11yContrastSub:"文字と境界線をはっきり表示します",a11yBoldLabel:"文字を太く表示",a11yBoldSub:"メッセージやAIの回答を太字にします",a11yUnderlineLabel:"リンクに下線を表示",a11yUnderlineSub:"AI画面のリンクにも常に下線を付けます",a11yBigTouchLabel:"ボタンを大きく表示",a11yBigTouchSub:"送信・操作のボタンを押しやすくします",a11yMoreLabel:"文字の大きさ・フォント・テーマ",a11yMoreSub:"「表示」タブで変更できます。OSの「動きを減らす」設定にも対応します。",privacyTypingLabel:"入力中のお知らせを相手に送る",privacyTypingSub:"オフにすると「入力中…」を送りません（同期・通知タブの設定と同じです）",aiHistLabel:"AI会話履歴の保存",aiHistSub:"オフ: この端末に履歴を保存します。オン: 履歴を保存せず、保存済みの履歴を消去します。AIへの送信内容そのものは変わりません。",aiHistBtnSave:"保存する",aiHistBtnDontSave:"保存しない",privacyFriendsLabel:"フレンド設定",privacyFriendsSub:"自分のフレンド一覧の公開範囲・申請の受け入れを設定できます",privacyFriendsOpen:"フレンド設定を開く",privacySecLabel:"ロック・データ消去",privacySecSub:"画面ロックや「この端末のデータを全部消す」は「セキュリティ」タブにあります",privacySecOpen:"セキュリティへ",privacyReportLabel:"通報・削除・開示の請求",privacyReportSub:"問題のある投稿はメッセージの「通報」から。削除・開示の請求は support.stprlove@proton.me まで",privacyNotifyLabel:"通知に本文を表示しない",privacyNotifySub:"オンにするとブラウザー通知は送信者名だけを表示し、本文は「新しいメッセージがあります」に置き換わります。",notifyBodyShow:"本文も表示",notifyBodyHide:"名前だけ",notifyHiddenBody:"新しいメッセージがあります",stealthLabel:"オンライン状態を隠す（ステルス）",stealthSub:"メンバー一覧に名前が載らなくなります。プロフィールのステータスと同じ設定です。",stealthBtnOn:"オンラインに戻す",stealthBtnOff:"オンラインを隠す",a11yZoomLabel:"表示の拡大",a11yZoomSub:"画面全体を拡大します。元に戻すには「標準」を選んでください。",a11yZoomOpt1:"標準（100%）",a11yZoomOpt11:"やや大きい（110%）",a11yZoomOpt125:"大きい（125%）",a11yZoomOpt15:"さらに大きい（150%）",a11ySpacingLabel:"文字間・行間を広げる",a11ySpacingSub:"文章の行間と文字の間隔を広げて読みやすくします。",a11yFocusLabel:"フォーカス枠をはっきり",a11yFocusSub:"キーボード操作のとき、選択中のボタンや入力欄の枠を太く表示します。",
  autoLockLabel:"無操作で自動ロック",autoLockSub:"画面ロックPIN設定時のみ有効",
  faceBlurLabel:"写真の顔を自動でぼかす",safeLinkLabel:"知らないURLを開く前に確認する",
  pinLockLabel:"セキュリティロック（暗号化）",lockNowLabel:"今すぐロックする",wipeLabel:"この端末のデータを全部消す",unmuteLabel:"非表示にしたユーザー",
  acctLabel:"アカウント機能",acctVal:"チャットは登録不要。Foamia Accountは任意（/accounts）",retLabel:"会話の保存ルール",retVal:"投稿は通常48時間で自動削除（誰もいなくなって24時間経過でも削除、最大72時間）",
  verLabel:"アプリのバージョン",legalLabel:"利用規約・プライバシーポリシー",adminLabel:"管理者画面",
  patOn:"模様あり",patOff:"模様なし",motRed:"動き控えめ",motFull:"動きなめらか",entSend:"Enterで送る",ctrlSend:"Ctrl+Enterで送る",
  show:"見せる",hide:"隠す",ttsOn:"読み上げる",on:"オン",off:"オフ",confirm:"確認する",directOpen:"そのまま開く",blurOn:"ぼかす",
  setBtn:"設定",lockBtn:"ロックする",wipeBtn:"すべて消去",unmuteBtn:"非表示を解除",termsBtn:"利用規約",privBtn:"プライバシー",adminBtn:"管理者ログイン",reloadBtn:"再読込",
  paletteTitle:"コマンドパレット (Ctrl+P)",palettePh:"ルーム名・設定・コマンドを検索...",
  commandsTitle:"便利な使い方・コマンド",roomsTitle:"ルームを選ぶ",roomModalTitle:"新しいルーム",
  membersTitle:"今オンラインの人",toolsTitle:"便利ツール",profileTitle:"プロフィール",pollTitle:"投票を作る",
  scheduleTitle:"予約送信・リマインダー",sketchTitle:"手書きイラストを送る",reportTitle:"メッセージを通報",
  legalTitle:"利用規約・プライバシーポリシー",threadTitle:"返信のまとまり",confirmTitle:"確認",
  embedTitle:"埋め込む",cancel:"やめる",share:"共有する",
  tab_code:"コード",tab_url:"URL",tab_music:"音楽",tab_weather:"天気",tab_map:"地図",tab_wiki:"Wikipedia",tab_book:"本",
  mSong:"曲",mAlbum:"アルバム",mArtist:"アーティスト",
  ph_song:"曲名・アーティスト名",ph_album:"アルバム名・アーティスト名",ph_artist:"アーティスト名",ph_playlist:"Apple MusicプレイリストのURLを貼り付け",
  ph_weather:"地名（例: 姫路 / Tokyo）",ph_map:"場所（例: 姫路城）",ph_wiki:"キーワード",ph_book:"書名・著者",ph_github:"リポジトリ名・キーワード（例: react）",ph_npm:"パッケージ名（例: zod）",ph_qiita:"キーワード・タグ（例: Cloudflare）",
  ph_weather_jp:"都道府県名（例: 兵庫）※空欄で一覧",
  search:"検索",searching:"検索中…",loading:"読み込み中…",noRes:"見つかりませんでした",
  srcPrefix:"出典: ",preview30:"プレビュー",openAm:"Apple Musicで聴く ",openExt:"開く ",
  playBtn:"再生",pauseBtn:"一時停止",openApp:"アプリで表示 ",
  shuffleTip:"シャッフル",prevTip:"前へ",nextTip:"次へ",loopOffTip:"リピート: オフ",loopAllTip:"リピート: 全曲",loopOneTip:"リピート: 1曲",
  amSong:"ソング",amAlbum:"アルバム",amPlaylist:"プレイリスト",amArtist:"アーティスト",amVideo:"MV",
  embedGateTitle:"この埋め込みを表示しますか？",embedGateDesc:"内容は確認されておらず、安全性は確かめられておりません。",embedGateHost:"埋め込み元: ",embedGateBtn:"表示",
  hintCode:"https:// のみ対応。YouTube・Apple Music は確認なしで自動表示され、それ以外は確認後に表示されます。",
  credit_music:"iTunes Search API（曲・アルバム・アーティスト・MV検索）/ Apple Music公式埋め込み（プレイリストはURL貼り付け）",
  credit_weather:"Open-Meteo / Livedoor天気互換API / 気象庁",credit_map:"OpenStreetMap・Open-Meteo Geocoding",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"メッセージを入力…",tabChat:"チャット",tabImg:"画像一覧",tabFile:"ファイル",tabStar:"スター",
  onlineSuffix:"人オンライン",syncingSuffix:"人 同期中…",connErr:" ・接続エラー",offline:"オフライン",pendingSend:" ・送信待ち",
  attPhoto:"写真",attMedia:"メディア",attVideo:"動画（30秒まで）",attSketch:"イラスト",attPoll:"アンケート",attEmbed:"ウィジェット",attMusic:"音楽",attText:"文字",
  searchPh:"メッセージを検索…",scrollLatest:"最新へ",wgIntro:"共有したいもの・使いたい機能を選んでください。",wg_secSearch:"さがして共有",wg_secEmbed:"埋め込む",wg_secCmd:"コマンド",wg_s_music:"音楽",wg_d_music:"曲・アルバム・アーティスト・MV",wg_s_podcast:"ポッドキャスト",wg_d_podcast:"番組を検索して共有",wg_s_ebook:"書籍",wg_d_ebook:"電子書籍・オーディオブック",wg_s_app:"アプリ",wg_d_app:"App Storeのアプリ紹介",wg_s_weather:"天気",wg_d_weather:"各地の天気予報",wg_s_map:"地図",wg_d_map:"場所を地図で共有",wg_s_wiki:"Wikipedia",wg_d_wiki:"記事を検索して共有",wg_s_github:"GitHub",wg_d_github:"リポジトリを検索して共有",wg_s_npm:"npm",wg_d_npm:"パッケージを検索して共有",wg_s_qiita:"Qiita記事",wg_d_qiita:"技術記事を検索して共有",wg_s_url:"URL埋め込み",wg_d_url:"YouTubeなどのURLから",wg_s_code:"コード埋め込み",wg_d_code:"iframeコードを貼り付け",embMusicPre:"曲の紹介には ",embMusicPost:" のリンクがおすすめです。公式埋め込みのプレビューは30秒までで、続きは Apple Music で聴けます。",ld_send:"送信中…",ld_edit:"更新中…",ld_delete:"削除中…",ld_react:"リアクションを反映中…",ld_vote:"投票を送信中…",ld_pin:"ピンを更新中…",ld_unverified:"検証状態を同期中…",ld_sync:"同期中…",ld_appdata:"初期データを取得中…",ld_rooms:"ルーム一覧を取得中…",ld_older:"過去の会話を読み込んでいます…",ld_createroom:"ルームを作成しています…",ld_deleteroom:"ルームを削除しています…",ld_roomsettings:"ルーム設定を保存しています…",ld_report:"通報を送信中…",ld_signal:"接続を確立しています…",ld_userid:"ユーザーIDを確認しています…",ld_embed:"埋め込みを確認しています…",ld_aichat:"FoamSparkが応答しています…",ld_aisession:"FoamSparkを準備しています…",ld_aistatus:"FoamSparkの状態を確認しています…",ld_guard:"安全チェックを実行しています…",ld_guardhealth:"安全チェックの状態を確認しています…",ld_import:"過去の会話を取り込んでいます…",ld_image:"画像を処理しています…",ld_classify:"画像を判定しています…",ld_media:"メディアを送信しています…",boot_ready:"チャット機能を準備しています…",boot_connect:"チャットサーバーに接続しています…",boot_connect_start:"チャットの接続を開始しています…",boot_guard:"日本語テキスト安全チェックモデルを準備しています…",boot_guard_dl:"日本語テキスト安全モデルをダウンロードしています… {n}% (初回約133MB)",boot_guard_done:"テキスト安全チェックモデルの準備が完了しました…",boot_guard_cloud:"ローカルモデルを取得できないため、Workers AIで安全チェックします…",boot_appdata:"初期データを取得しています…",boot_rooms:"ルームと投稿を読み込んでいます… ({n}秒)",boot_render:"初期メッセージを画面に反映しています…",boot_syncprep:"同期を準備しています…",boot_rt:"リアルタイム接続を準備しています…",boot_roommsg:"ルーム情報を読み込みました。メッセージを同期しています…",boot_syncstart:"サーバー同期を開始しています…",boot_syncrecv:"同期データを受信しました…",boot_syncdone:"初回同期が完了しました…",boot_fail_server:"チャットサーバーに接続できませんでした",boot_fail_conn:"接続に失敗しました"
},
en:{
  settingsTitle:"Settings",tabUi:"Display",tabSync:"Sync & Alerts",tabSec:"Security",tabInfo:"Info & Admin",close:"Close",
  langLabel:"Language",langSub:"Switch interface language",themeLabel:"Color Theme",themeSub:"Choose your look",
  fontLabel:"Font & Size",shapeLabel:"Density, Shape & Time",patternLabel:"Background Pattern / Motion",
  syncSpeedLabel:"Sync Speed",syncSpeedSub:"Faster polling delivers messages sooner",
  sendKeyLabel:"Send Key",sendKeySub:"Ctrl+Enter is handy for long messages",
  typingTtsLabel:"Typing Indicator / Auto TTS",soundLabel:"Notification Sound",notifyLabel:"Desktop Notifications",
  wgPresetLabel:"Model Guard Sensitivity",wgPresetSub:"Content safety strictness",
  rcReplyLabel:"Right-Click to Reply",rcReplySub:"Turn off to show normal browser menu",
  streamerLabel:"Streamer Privacy Mode",streamerSub:"Blur public IDs and usernames",tabA11y:"Accessibility",tabPrivacy:"Privacy",a11yMotionLabel:"Reduce motion",a11yMotionSub:"Calms animations and transitions",a11yContrastLabel:"Higher contrast",a11yContrastSub:"Make text and borders more distinct",a11yBoldLabel:"Bolder text",a11yBoldSub:"Show messages and AI answers in bold",a11yUnderlineLabel:"Underline links",a11yUnderlineSub:"Always underline links, including on the AI screen",a11yBigTouchLabel:"Bigger buttons",a11yBigTouchSub:"Easier-to-tap send and action buttons",a11yMoreLabel:"Text size, font and theme",a11yMoreSub:"Change them on the Display tab. Your OS reduce-motion setting is respected too.",privacyTypingLabel:"Share typing indicator",privacyTypingSub:"Off: others won't see “typing…” (same setting as the Sync tab)",aiHistLabel:"AI chat history on this device",aiHistSub:"Off: history is kept on this device. On: history is not saved and stored history is erased. What is sent to the AI does not change.",aiHistBtnSave:"Save history",aiHistBtnDontSave:"Don't save",privacyFriendsLabel:"Friend settings",privacyFriendsSub:"Choose who can see your friend list and whether you accept requests",privacyFriendsOpen:"Open friend settings",privacySecLabel:"Lock and erase",privacySecSub:"Screen lock and “erase all data on this device” live on the Security tab",privacySecOpen:"Open Security",privacyReportLabel:"Reports, deletion and disclosure",privacyReportSub:"Use “Report” on a message for problems. For deletion/disclosure requests contact support.stprlove@proton.me",privacyNotifyLabel:"Hide message text in notifications",privacyNotifySub:"On: browser notifications show only the sender name; the body is replaced with “A new message has arrived”.",notifyBodyShow:"Show text",notifyBodyHide:"Name only",notifyHiddenBody:"A new message has arrived",stealthLabel:"Hide your online status (stealth)",stealthSub:"Your name is left out of member lists. Same setting as the profile status.",stealthBtnOn:"Go online again",stealthBtnOff:"Hide online status",a11yZoomLabel:"Magnification",a11yZoomSub:"Zoom the whole screen. Choose Standard to go back.",a11yZoomOpt1:"Standard (100%)",a11yZoomOpt11:"Larger (110%)",a11yZoomOpt125:"Large (125%)",a11yZoomOpt15:"Extra large (150%)",a11ySpacingLabel:"Wider text spacing",a11ySpacingSub:"Increase line height and letter spacing for easier reading.",a11yFocusLabel:"Clear focus outlines",a11yFocusSub:"Show a thick outline on the selected button or field while using the keyboard.",
  autoLockLabel:"Auto-Lock on Idle",autoLockSub:"Active when PIN lock is set",
  faceBlurLabel:"Auto-Blur Faces in Photos",safeLinkLabel:"Confirm Before Opening Links",
  pinLockLabel:"Security Lock (encrypted)",lockNowLabel:"Lock Now",wipeLabel:"Clear All Local Data",unmuteLabel:"Muted Users",
  acctLabel:"Account",acctVal:"No registration needed; Foamia Account is optional (/accounts)",retLabel:"Message Retention",retVal:"Auto-deleted after 48 hours (also after a room has been empty for 24 hours; never kept over 72 hours)",
  verLabel:"App Version",legalLabel:"Terms & Privacy Policy",adminLabel:"Admin Console",
  patOn:"Pattern On",patOff:"Pattern Off",motRed:"Reduced",motFull:"Smooth",entSend:"Enter to Send",ctrlSend:"Ctrl+Enter to Send",
  show:"Show",hide:"Hide",ttsOn:"Speak",on:"On",off:"Off",confirm:"Ask First",directOpen:"Open Directly",blurOn:"Blur",
  setBtn:"Set",lockBtn:"Lock",wipeBtn:"Clear All",unmuteBtn:"Unmute All",termsBtn:"Terms",privBtn:"Privacy",adminBtn:"Admin Login",reloadBtn:"Reload",
  paletteTitle:"Command Palette (Ctrl+P)",palettePh:"Search rooms, settings, commands...",
  commandsTitle:"Commands & Tips",roomsTitle:"Select Room",roomModalTitle:"New Room",
  membersTitle:"Online Users",toolsTitle:"Tools",profileTitle:"Profile",pollTitle:"Create Poll",
  scheduleTitle:"Scheduled & Reminders",sketchTitle:"Draw & Send Sketch",reportTitle:"Report Message",
  legalTitle:"Terms & Privacy Policy",threadTitle:"Thread",confirmTitle:"Confirm",
  embedTitle:"Embed",cancel:"Cancel",share:"Share",
  tab_code:"Code",tab_url:"URL",tab_music:"Music",tab_weather:"Weather",tab_map:"Map",tab_wiki:"Wikipedia",tab_book:"Books",
  mSong:"Song",mAlbum:"Album",mArtist:"Artist",
  ph_song:"Song or artist name",ph_album:"Album or artist name",ph_artist:"Artist name",ph_playlist:"Paste an Apple Music playlist URL",
  ph_weather:"City (e.g. Tokyo / London)",ph_map:"Place (e.g. Himeji Castle)",ph_wiki:"Keyword",ph_book:"Title or author",ph_github:"Repo name or keyword (e.g. react)",ph_npm:"Package name (e.g. zod)",ph_qiita:"Keyword or tag (e.g. Cloudflare)",
  ph_weather_jp:"Prefecture (blank for all)",
  search:"Search",searching:"Searching…",loading:"Loading…",noRes:"No results found",
  srcPrefix:"Source: ",preview30:"Preview",openAm:"Listen on Apple Music ",openExt:"Open ",
  playBtn:"Play",pauseBtn:"Pause",openApp:"Open in App ",
  shuffleTip:"Shuffle",prevTip:"Previous",nextTip:"Next",loopOffTip:"Repeat: Off",loopAllTip:"Repeat: All",loopOneTip:"Repeat: One",
  amSong:"Song",amAlbum:"Album",amPlaylist:"Playlist",amArtist:"Artist",amVideo:"MV",
  embedGateTitle:"Display this embed?",embedGateDesc:"Content has not been verified for safety.",embedGateHost:"Source: ",embedGateBtn:"Show",
  hintCode:"HTTPS only. YouTube & Apple Music load automatically; other embeds require confirmation.",
  credit_music:"iTunes Search API (Songs, Albums, Artists & Music Videos) / Official Apple Music embed (playlists via URL)",
  credit_weather:"Open-Meteo / Livedoor Weather API / JMA",credit_map:"OpenStreetMap · Open-Meteo Geocoding",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"Type a message…",tabChat:"Chat",tabImg:"Gallery",tabFile:"Files",tabStar:"Starred",
  onlineSuffix:" online",syncingSuffix:" syncing…",connErr:" · Connection error",offline:"Offline",pendingSend:" · Pending ",
  attPhoto:"Photo",attMedia:"Media",attVideo:"Video (up to 30s)",attSketch:"Sketch",attPoll:"Poll",attEmbed:"Widgets",attMusic:"Music",attText:"Text",
  searchPh:"Search messages…",scrollLatest:"Latest",wgIntro:"Choose what to share or which feature to use.",wg_secSearch:"Find & share",wg_secEmbed:"Embed",wg_secCmd:"Commands",wg_s_music:"Music",wg_d_music:"Songs, albums, artists & MVs",wg_s_podcast:"Podcast",wg_d_podcast:"Find & share shows",wg_s_ebook:"Books",wg_d_ebook:"eBooks & audiobooks",wg_s_app:"Apps",wg_d_app:"Apps from the App Store",wg_s_weather:"Weather",wg_d_weather:"Local forecasts",wg_s_map:"Map",wg_d_map:"Share places on a map",wg_s_wiki:"Wikipedia",wg_d_wiki:"Find & share articles",wg_s_github:"GitHub",wg_d_github:"Find & share repositories",wg_s_npm:"npm",wg_d_npm:"Find & share packages",wg_s_qiita:"Qiita",wg_d_qiita:"Find & share tech articles",wg_s_url:"URL embed",wg_d_url:"From YouTube & other URLs",wg_s_code:"iframe embed",wg_d_code:"Paste iframe code",embMusicPre:"To introduce a song, ",embMusicPost:" works best. Previews are limited to 30 seconds — listen to the full song on Apple Music.",ld_send:"Sending…",ld_edit:"Updating…",ld_delete:"Deleting…",ld_react:"Updating reactions…",ld_vote:"Sending vote…",ld_pin:"Updating pins…",ld_unverified:"Syncing verification state…",ld_sync:"Syncing…",ld_appdata:"Fetching initial data…",ld_rooms:"Fetching room list…",ld_older:"Loading earlier messages…",ld_createroom:"Creating a room…",ld_deleteroom:"Deleting the room…",ld_roomsettings:"Saving room settings…",ld_report:"Sending report…",ld_signal:"Establishing connection…",ld_userid:"Checking your user ID…",ld_embed:"Checking the embed…",ld_aichat:"FoamSpark is responding…",ld_aisession:"Preparing FoamSpark…",ld_aistatus:"Checking FoamSpark status…",ld_guard:"Running safety checks…",ld_guardhealth:"Checking safety-check status…",ld_import:"Importing past conversations…",ld_image:"Processing the image…",ld_classify:"Classifying the image…",ld_media:"Sending media…",boot_ready:"Preparing chat features…",boot_connect:"Connecting to the chat server…",boot_connect_start:"Starting chat connection…",boot_guard:"Preparing the text safety model…",boot_guard_dl:"Downloading the text safety model… {n}% (approx. 133 MB first time)",boot_guard_done:"Text safety model is ready…",boot_guard_cloud:"No local model available — safety checks run on Workers AI…",boot_appdata:"Fetching initial data…",boot_rooms:"Loading rooms and posts… ({n}s)",boot_render:"Rendering initial messages…",boot_syncprep:"Preparing sync…",boot_rt:"Preparing the realtime connection…",boot_roommsg:"Room loaded — syncing messages…",boot_syncstart:"Starting server sync…",boot_syncrecv:"Sync data received…",boot_syncdone:"Initial sync complete…",boot_fail_server:"Couldn't reach the chat server",boot_fail_conn:"Connection failed"
},
zh:{
  settingsTitle:"设置",tabUi:"显示",tabSync:"同步与通知",tabSec:"安全",tabInfo:"信息与管理",close:"关闭",
  langLabel:"显示语言 / Language",langSub:"切换界面显示语言",themeLabel:"颜色主题",themeSub:"选择喜欢的外观",
  fontLabel:"字体与字号",shapeLabel:"间距、气泡与时间",patternLabel:"背景图案 / 减少动画",
  syncSpeedLabel:"消息刷新速度",syncSpeedSub:"越快越实时（发送后会自动加速）",
  sendKeyLabel:"发送快捷键",sendKeySub:"长文本推荐使用 Ctrl+Enter",
  typingTtsLabel:"正在输入提示 / 自动朗读",soundLabel:"新消息提示音",notifyLabel:"桌面通知弹窗",
  wgPresetLabel:"模型守卫灵敏度",wgPresetSub:"安全检测严格程度",
  rcReplyLabel:"右键回复",rcReplySub:"关闭后显示浏览器默认右键菜单",
  streamerLabel:"主播隐私模式",streamerSub:"模糊显示公开ID与用户名",tabA11y:"辅助功能",tabPrivacy:"隐私",a11yMotionLabel:"减少动态效果",a11yMotionSub:"减弱动画和切换效果",a11yContrastLabel:"提高对比度",a11yContrastSub:"让文字和边框更清晰",a11yBoldLabel:"加粗显示文字",a11yBoldSub:"消息和AI回答以粗体显示",a11yUnderlineLabel:"链接显示下划线",a11yUnderlineSub:"AI画面中的链接也始终加下划线",a11yBigTouchLabel:"放大按钮",a11yBigTouchSub:"发送和操作按钮更容易点按",a11yMoreLabel:"文字大小、字体与主题",a11yMoreSub:"可在“显示”标签页更改。同时遵循系统的“减少动态效果”设置。",privacyTypingLabel:"向对方发送输入状态",privacyTypingSub:"关闭后不会发送“输入中…”（与“同步・通知”标签页的设置相同）",aiHistLabel:"AI聊天记录的保存",aiHistSub:"关：在本设备保存记录。开：不保存记录，并清除已保存的记录。发送给AI的内容不变。",aiHistBtnSave:"保存记录",aiHistBtnDontSave:"不保存",privacyFriendsLabel:"好友设置",privacyFriendsSub:"设置好友列表的公开范围、是否接受好友申请",privacyFriendsOpen:"打开好友设置",privacySecLabel:"锁定与数据清除",privacySecSub:"屏幕锁定和“清除本设备全部数据”在“安全”标签页",privacySecOpen:"前往安全",privacyReportLabel:"举报、删除与披露请求",privacyReportSub:"问题内容请通过消息的“举报”提交。删除/披露请求请联系 support.stprlove@proton.me",privacyNotifyLabel:"通知不显示消息内容",privacyNotifySub:"开启后浏览器通知只显示发送者名称，内容替换为“收到新消息”。",notifyBodyShow:"显示内容",notifyBodyHide:"仅名称",notifyHiddenBody:"收到新消息",stealthLabel:"隐藏在线状态（隐身）",stealthSub:"成员列表中不再显示你的名称。与个人资料中的状态相同。",stealthBtnOn:"恢复在线",stealthBtnOff:"隐藏在线状态",a11yZoomLabel:"显示缩放",a11yZoomSub:"画面整体放大，选择“标准”可恢复。",a11yZoomOpt1:"标准（100%）",a11yZoomOpt11:"稍大（110%）",a11yZoomOpt125:"大（125%）",a11yZoomOpt15:"更大（150%）",a11ySpacingLabel:"加大文字间距",a11ySpacingSub:"增加行高和字间距，阅读更轻松。",a11yFocusLabel:"突出显示焦点框",a11yFocusSub:"键盘操作时，所选按钮和输入框会显示粗边框。",
  autoLockLabel:"无操作自动锁定",autoLockSub:"仅在设置PIN后生效",
  faceBlurLabel:"自动模糊照片人脸",safeLinkLabel:"打开未知链接前确认",
  pinLockLabel:"安全锁屏（加密）",lockNowLabel:"立即锁定",wipeLabel:"清除本机所有数据",unmuteLabel:"已屏蔽的用户",
  acctLabel:"账号功能",acctVal:"聊天无需注册；Foamia Account 为可选功能（/accounts）",retLabel:"消息保留规则",retVal:"通常48小时后删除；房间无人满24小时后也删除，最长保留72小时",
  verLabel:"应用版本",legalLabel:"服务条款与隐私政策",adminLabel:"管理后台",
  patOn:"显示图案",patOff:"无图案",motRed:"减少动画",motFull:"流畅动画",entSend:"Enter 发送",ctrlSend:"Ctrl+Enter 发送",
  show:"显示",hide:"隐藏",ttsOn:"朗读",on:"开启",off:"关闭",confirm:"先确认",directOpen:"直接打开",blurOn:"模糊",
  setBtn:"设置",lockBtn:"锁定",wipeBtn:"全部清除",unmuteBtn:"取消屏蔽",termsBtn:"服务条款",privBtn:"隐私政策",adminBtn:"管理员登录",reloadBtn:"重新加载",
  paletteTitle:"命令面板 (Ctrl+P)",palettePh:"搜索房间、设置、命令...",
  commandsTitle:"指令与使用技巧",roomsTitle:"选择房间",roomModalTitle:"新建房间",
  membersTitle:"当前在线",toolsTitle:"实用工具",profileTitle:"个人资料",pollTitle:"发起投票",
  scheduleTitle:"定时发送与提醒",sketchTitle:"手绘涂鸦",reportTitle:"举报消息",
  legalTitle:"服务条款与隐私政策",threadTitle:"回复串",confirmTitle:"确认",
  embedTitle:"嵌入内容",cancel:"取消",share:"分享",
  tab_code:"代码",tab_url:"网址",tab_music:"音乐",tab_weather:"天气",tab_map:"地图",tab_wiki:"维基百科",tab_book:"图书",
  mSong:"歌曲",mAlbum:"专辑",mArtist:"艺人",
  ph_song:"歌曲名或艺人名",ph_album:"专辑名或艺人名",ph_artist:"艺人名",ph_playlist:"Apple Music playlist URL",
  ph_weather:"城市名（例: Tokyo / 北京）",ph_map:"地点（例: 东京塔）",ph_wiki:"关键词",ph_book:"书名或作者",ph_github:"仓库名或关键词（例: react）",ph_npm:"包名（例: zod）",ph_qiita:"关键词或标签（例: Cloudflare）",
  ph_weather_jp:"都道府县（留空显示全部）",
  search:"搜索",searching:"搜索中…",loading:"加载中…",noRes:"未找到相关结果",
  srcPrefix:"来源: ",preview30:"试听",openAm:"在 Apple Music 收听 ",openExt:"打开 ",
  playBtn:"播放",pauseBtn:"暂停",openApp:"在应用中打开 ",
  shuffleTip:"随机播放",prevTip:"上一曲",nextTip:"下一曲",loopOffTip:"循环: 关闭",loopAllTip:"循环: 列表",loopOneTip:"循环: 单曲",
  amSong:"单曲",amAlbum:"专辑",amPlaylist:"歌单",amArtist:"艺人",amVideo:"MV",
  embedGateTitle:"是否显示此嵌入内容？",embedGateDesc:"该内容未经安全验证。",embedGateHost:"来源: ",embedGateBtn:"显示",
  hintCode:"仅支持 https://。YouTube 与 Apple Music 自动显示，其他内容需确认后加载。",
  credit_music:"iTunes Search API（歌曲・专辑・艺人・MV搜索）/ Apple Music 官方嵌入",
  credit_weather:"Open-Meteo / Livedoor 天气 API / 日本气象厅",credit_map:"OpenStreetMap · Open-Meteo",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"输入消息…",tabChat:"聊天",tabImg:"图片",tabFile:"文件",tabStar:"星标",
  onlineSuffix:"人在线",syncingSuffix:"人 同步中…",connErr:" · 连接错误",offline:"离线",pendingSend:" · 待发送",
  attPhoto:"发送照片",attMedia:"照片或视频",attVideo:"视频（最长30秒）",attSketch:"发送涂鸦",attPoll:"发起投票",attEmbed:"小组件",attMusic:"音乐",attText:"文字",
  searchPh:"搜索消息…",scrollLatest:"最新",wgIntro:"选择要分享的内容或要使用的功能。",wg_secSearch:"搜索并分享",wg_secEmbed:"嵌入",wg_secCmd:"命令",wg_s_music:"音乐",wg_d_music:"歌曲·专辑·艺人·MV",wg_s_podcast:"播客",wg_d_podcast:"搜索并分享节目",wg_s_ebook:"书籍",wg_d_ebook:"电子书·有声书",wg_s_app:"应用",wg_d_app:"App Store 的应用介绍",wg_s_weather:"天气",wg_d_weather:"各地天气预报",wg_s_map:"地图",wg_d_map:"在地图上分享地点",wg_s_wiki:"Wikipedia",wg_d_wiki:"搜索并分享条目",wg_s_github:"GitHub",wg_d_github:"搜索并分享仓库",wg_s_npm:"npm",wg_d_npm:"搜索并分享软件包",wg_s_qiita:"Qiita",wg_d_qiita:"搜索并分享技术文章",wg_s_url:"URL 嵌入",wg_d_url:"来自 YouTube 等网址",wg_s_code:"iframe 代码",wg_d_code:"粘贴 iframe 代码",embMusicPre:"介绍歌曲推荐使用 ",embMusicPost:" 链接。预览最长 30 秒，完整歌曲请在 Apple Music 收听。",ld_send:"发送中…",ld_edit:"更新中…",ld_delete:"删除中…",ld_react:"正在更新表情…",ld_vote:"正在发送投票…",ld_pin:"正在更新置顶…",ld_unverified:"正在同步验证状态…",ld_sync:"同步中…",ld_appdata:"正在获取初始数据…",ld_rooms:"正在获取房间列表…",ld_older:"正在加载更早的会话…",ld_createroom:"正在创建房间…",ld_deleteroom:"正在删除房间…",ld_roomsettings:"正在保存房间设置…",ld_report:"正在发送举报…",ld_signal:"正在建立连接…",ld_userid:"正在确认用户ID…",ld_embed:"正在确认嵌入内容…",ld_aichat:"FoamSpark 正在回复…",ld_aisession:"正在准备 FoamSpark…",ld_aistatus:"正在确认 FoamSpark 状态…",ld_guard:"正在执行安全检查…",ld_guardhealth:"正在确认安全检查状态…",ld_import:"正在导入过去的会话…",ld_image:"正在处理图片…",ld_classify:"正在判定图片…",ld_media:"正在发送媒体文件…",boot_ready:"正在准备聊天功能…",boot_connect:"正在连接聊天服务器…",boot_connect_start:"正在开始聊天连接…",boot_guard:"正在准备文本安全模型…",boot_guard_dl:"正在下载文本安全模型… {n}% (首次约133MB)",boot_guard_done:"文本安全模型已就绪…",boot_guard_cloud:"无法获取本地模型，将通过 Workers AI 进行安全检查…",boot_appdata:"正在获取初始数据…",boot_rooms:"正在加载房间和帖子… ({n}秒)",boot_render:"正在显示初始消息…",boot_syncprep:"正在准备同步…",boot_rt:"正在准备实时连接…",boot_roommsg:"房间信息已加载。正在同步消息…",boot_syncstart:"正在开始服务器同步…",boot_syncrecv:"已接收同步数据…",boot_syncdone:"初始同步已完成…",boot_fail_server:"无法连接聊天服务器",boot_fail_conn:"连接失败"
},
ko:{
  settingsTitle:"설정",tabUi:"화면",tabSync:"동기화·알림",tabSec:"보안",tabInfo:"정보·관리",close:"닫기",
  langLabel:"표시 언어 / Language",langSub:"UI 언어 전환",themeLabel:"컬러 테마",themeSub:"원하는 분위기 선택",
  fontLabel:"글꼴 및 크기",shapeLabel:"여백·모양·시간 표시",patternLabel:"배경 패턴 / 모션 줄이기",
  syncSpeedLabel:"대화 동기화 속도",syncSpeedSub:"빠를수록 즉시 수신됩니다",
  sendKeyLabel:"전송 키",sendKeySub:"긴 글은 Ctrl+Enter가 편리합니다",
  typingTtsLabel:"입력 중 표시 / 자동 읽기",soundLabel:"새 메시지 알림음",notifyLabel:"데스크톱 알림",
  wgPresetLabel:"모델 가드 민감도",wgPresetSub:"안전 검사 강도",
  rcReplyLabel:"우클릭으로 답장",rcReplySub:"끄면 기본 브라우저 메뉴 표시",
  streamerLabel:"스트리머 프라이버시 모드",streamerSub:"공개 ID와 닉네임 흐리게 표시",tabA11y:"접근성",tabPrivacy:"개인정보",a11yMotionLabel:"움직임 줄이기",a11yMotionSub:"애니메이션과 전환 효과를 줄입니다",a11yContrastLabel:"명암 높이기",a11yContrastSub:"글자와 테두리를 더 선명하게 표시합니다",a11yBoldLabel:"굵은 글자",a11yBoldSub:"메시지와 AI 답변을 굵게 표시합니다",a11yUnderlineLabel:"링크 밑줄",a11yUnderlineSub:"AI 화면의 링크에도 항상 밑줄을 표시합니다",a11yBigTouchLabel:"버튼 크게",a11yBigTouchSub:"전송·조작 버튼을 누르기 쉽게 키웁니다",a11yMoreLabel:"글자 크기·글꼴·테마",a11yMoreSub:"「표시」 탭에서 변경합니다. OS의 동작 줄이기 설정도 따릅니다.",privacyTypingLabel:"입력 중 표시 보내기",privacyTypingSub:"끄면「입력 중…」을 보내지 않습니다(동기화·알림 탭과 같은 설정)",aiHistLabel:"AI 대화 기록 저장",aiHistSub:"끝: 이 기기에 기록을 저장합니다. 켬: 기록을 저장하지 않고 저장된 기록을 지웁니다. AI에 보내는 내용은 그대로입니다.",aiHistBtnSave:"기록 저장",aiHistBtnDontSave:"저장 안 함",privacyFriendsLabel:"친구 설정",privacyFriendsSub:"친구 목록 공개 범위·신청 수락 여부를 설정합니다",privacyFriendsOpen:"친구 설정 열기",privacySecLabel:"잠금·데이터 삭제",privacySecSub:"화면 잠금과「이 기기의 데이터 모두 삭제」는 보안 탭에 있습니다",privacySecOpen:"보안으로 이동",privacyReportLabel:"신고·삭제·열람 요청",privacyReportSub:"문제 있는 게시물은 메시지의「신고」로 알려주세요. 삭제·열람 요청은 support.stprlove@proton.me 로",privacyNotifyLabel:"알림에 본문 표시 안 함",privacyNotifySub:"켜면 브라우저 알림에 보낸 사람 이름만 표시하고 본문은「새 메시지가 도착했습니다」로 대체됩니다.",notifyBodyShow:"본문 표시",notifyBodyHide:"이름만",notifyHiddenBody:"새 메시지가 도착했습니다",stealthLabel:"온라인 상태 숨기기(스텔스)",stealthSub:"멤버 목록에 이름이 표시되지 않습니다. 프로필 상태와 같은 설정입니다.",stealthBtnOn:"온라인으로 복귀",stealthBtnOff:"온라인 상태 숨기기",a11yZoomLabel:"화면 확대",a11yZoomSub:"화면 전체를 확대합니다. 되돌리려면「표준」을 선택하세요.",a11yZoomOpt1:"표준(100%)",a11yZoomOpt11:"약간 크게(110%)",a11yZoomOpt125:"크게(125%)",a11yZoomOpt15:"더 크게(150%)",a11ySpacingLabel:"글자 간격 넓히기",a11ySpacingSub:"행간과 글자 간격을 넓혀 읽기 쉽게 합니다.",a11yFocusLabel:"포커스 테두리 강조",a11yFocusSub:"키보드 조작 시 선택한 버튼과 입력란에 굵은 테두리를 표시합니다.",
  autoLockLabel:"미사용 시 자동 잠금",autoLockSub:"PIN 잠금 설정 시에만 동작",
  faceBlurLabel:"사진 얼굴 자동 모자이크",safeLinkLabel:"외부 링크 열기 전 확인",
  pinLockLabel:"보안 잠금 (암호화)",lockNowLabel:"지금 잠그기",wipeLabel:"이 기기의 데이터 모두 삭제",unmuteLabel:"숨긴 사용자",
  acctLabel:"계정 기능",acctVal:"채팅은 가입 없이 이용 가능하며 Foamia Account는 선택 사항입니다 (/accounts)",retLabel:"대화 보관 규칙",retVal:"일반적으로 48시간 후 삭제되며, 방이 24시간 동안 비어 있어도 삭제됩니다. 최대 보관 기간은 72시간입니다",
  verLabel:"앱 버전",legalLabel:"이용약관 및 개인정보처리방침",adminLabel:"관리자 콘솔",
  patOn:"패턴 켜짐",patOff:"패턴 끔",motRed:"모션 줄임",motFull:"부드럽게",entSend:"Enter로 전송",ctrlSend:"Ctrl+Enter로 전송",
  show:"표시",hide:"숨김",ttsOn:"읽기",on:"켜짐",off:"꺼짐",confirm:"확인 후 열기",directOpen:"바로 열기",blurOn:"모자이크",
  setBtn:"설정",lockBtn:"잠금",wipeBtn:"모두 삭제",unmuteBtn:"숨김 해제",termsBtn:"이용약관",privBtn:"개인정보",adminBtn:"관리자 로그인",reloadBtn:"새로고침",
  paletteTitle:"명령 팔레트 (Ctrl+P)",palettePh:"방 이름, 설정, 명령 검색...",
  commandsTitle:"명령어 및 사용 팁",roomsTitle:"방 선택",roomModalTitle:"새 방 만들기",
  membersTitle:"현재 접속 중",toolsTitle:"편의 도구",profileTitle:"프로필",pollTitle:"투표 만들기",
  scheduleTitle:"예약 전송·리마인더",sketchTitle:"손그림 보내기",reportTitle:"메시지 신고",
  legalTitle:"이용약관·개인정보처리방침",threadTitle:"답장 모아보기",confirmTitle:"확인",
  embedTitle:"임베드",cancel:"취소",share:"공유하기",
  tab_code:"코드",tab_url:"URL",tab_music:"음악",tab_weather:"날씨",tab_map:"지도",tab_wiki:"위키백과",tab_book:"도서",
  mSong:"곡",mAlbum:"앨범",mArtist:"아티스트",
  ph_song:"곡명 또는 아티스트명",ph_album:"앨범명 또는 아티스트명",ph_artist:"아티스트명",ph_playlist:"Apple Music playlist URL",
  ph_weather:"도시명 (예: Seoul / Tokyo)",ph_map:"장소 (예: 남산타워)",ph_wiki:"검색어",ph_book:"도서명 또는 저자",ph_github:"저장소 이름·키워드 (예: react)",ph_npm:"패키지 이름 (예: zod)",ph_qiita:"키워드·태그 (예: Cloudflare)",
  ph_weather_jp:"도도부현 (비우면 전체)",
  search:"검색",searching:"검색 중…",loading:"불러오는 중…",noRes:"검색 결과가 없습니다",
  srcPrefix:"출처: ",preview30:"미리듣기",openAm:"Apple Music에서 듣기 ",openExt:"열기 ",
  playBtn:"재생",pauseBtn:"일시정지",openApp:"앱에서 보기 ",
  shuffleTip:"셔플",prevTip:"이전 곡",nextTip:"다음 곡",loopOffTip:"반복: 끔",loopAllTip:"반복: 전체",loopOneTip:"반복: 한 곡",
  amSong:"곡",amAlbum:"앨범",amPlaylist:"플레이리스트",amArtist:"아티스트",amVideo:"MV",
  embedGateTitle:"이 임베드를 표시할까요?",embedGateDesc:"안전성이 확인되지 않은 외부 콘텐츠입니다.",embedGateHost:"출처: ",embedGateBtn:"표시",
  hintCode:"https:// 만 지원됩니다. YouTube와 Apple Music은 자동 표시되며 그 외에는 확인 후 표시됩니다.",
  credit_music:"iTunes Search API (곡·앨범·아티스트·MV 검색) / Apple Music 공식 임베드",
  credit_weather:"Open-Meteo / Livedoor 날씨 API / 일본 기상청",credit_map:"OpenStreetMap · Open-Meteo",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"메시지 입력…",tabChat:"채팅",tabImg:"갤러리",tabFile:"파일",tabStar:"즐겨찾기",
  onlineSuffix:"명 온라인",syncingSuffix:"명 동기화 중…",connErr:" · 연결 오류",offline:"오프라인",pendingSend:" · 대기 ",
  attPhoto:"사진 보내기",attMedia:"미디어",attVideo:"동영상 (최대 30초)",attSketch:"손그림 보내기",attPoll:"투표 만들기",attEmbed:"위젯",attMusic:"음악",attText:"문자",
  searchPh:"메시지 검색…",scrollLatest:"최신으로",wgIntro:"공유할 항목이나 사용할 기능을 선택하세요.",wg_secSearch:"찾아서 공유",wg_secEmbed:"삽입",wg_secCmd:"명령",wg_s_music:"음악",wg_d_music:"곡·앨범·아티스트·MV",wg_s_podcast:"팟캐스트",wg_d_podcast:"방을 검색해 공유",wg_s_ebook:"도서",wg_d_ebook:"전자책·오디오북",wg_s_app:"앱",wg_d_app:"App Store 앱 소개",wg_s_weather:"날씨",wg_d_weather:"각지의 날씨 예보",wg_s_map:"지도",wg_d_map:"장소를 지도로 공유",wg_s_wiki:"Wikipedia",wg_d_wiki:"문서를 검색해 공유",wg_s_github:"GitHub",wg_d_github:"저장소를 검색해 공유",wg_s_npm:"npm",wg_d_npm:"패키지를 검색해 공유",wg_s_qiita:"Qiita 글",wg_d_qiita:"기술 글을 검색해 공유",wg_s_url:"URL 삽입",wg_d_url:"YouTube 등 URL에서",wg_s_code:"iframe 코드",wg_d_code:"iframe 코드 붙여넣기",embMusicPre:"곡 소개에는 ",embMusicPost:" 링크를 추천합니다. 미리듣기는 최대 30초이며, 전체 곡은 Apple Music에서 들을 수 있습니다.",ld_send:"전송 중…",ld_edit:"업데이트 중…",ld_delete:"삭제 중…",ld_react:"리액션 적용 중…",ld_vote:"투표 전송 중…",ld_pin:"고정 업데이트 중…",ld_unverified:"검증 상태 동기화 중…",ld_sync:"동기화 중…",ld_appdata:"초기 데이터 가져오는 중…",ld_rooms:"방 목록 가져오는 중…",ld_older:"이전 대화를 불러오는 중…",ld_createroom:"방 만드는 중…",ld_deleteroom:"방 삭제 중…",ld_roomsettings:"방 설정 저장 중…",ld_report:"신고 전송 중…",ld_signal:"연결 수립 중…",ld_userid:"사용자 ID 확인 중…",ld_embed:"삽입 확인 중…",ld_aichat:"FoamSpark 응답 중…",ld_aisession:"FoamSpark 준비 중…",ld_aistatus:"FoamSpark 상태 확인 중…",ld_guard:"안전 검사 실행 중…",ld_guardhealth:"안전 검사 상태 확인 중…",ld_import:"과거 대화 가져오는 중…",ld_image:"이미지 처리 중…",ld_classify:"이미지 판별 중…",ld_media:"미디어 전송 중…",boot_ready:"채팅 기능 준비 중…",boot_connect:"채팅 서버에 연결 중…",boot_connect_start:"채팅 연결 시작 중…",boot_guard:"텍스트 안전 모델 준비 중…",boot_guard_dl:"텍스트 안전 모델 다운로드 중… {n}% (초기 약 133MB)",boot_guard_done:"텍스트 안전 모델 준비 완료…",boot_guard_cloud:"로컬 모델을 사용할 수 없어 Workers AI로 안전 검사합니다…",boot_appdata:"초기 데이터 가져오는 중…",boot_rooms:"방과 게시글 불러오는 중… ({n}초)",boot_render:"초기 메시지 표시 중…",boot_syncprep:"동기화 준비 중…",boot_rt:"실시간 연결 준비 중…",boot_roommsg:"방 정보 로드 완료. 메시지 동기화 중…",boot_syncstart:"서버 동기화 시작 중…",boot_syncrecv:"동기화 데이터 수신 완료…",boot_syncdone:"초기 동기화 완료…",boot_fail_server:"채팅 서버에 연결할 수 없습니다",boot_fail_conn:"연결 실패"
},
"zh-TW":{
  settingsTitle:"設定",tabUi:"顯示",tabSync:"同步與通知",tabSec:"安全",tabInfo:"資訊與管理",close:"關閉",
  langLabel:"顯示語言 / Language",langSub:"切換介面顯示語言",themeLabel:"顏色主題",themeSub:"選擇喜歡的外觀",
  fontLabel:"字體與字號",shapeLabel:"間距、氣泡與時間",patternLabel:"背景圖案 / 減少動畫",
  syncSpeedLabel:"訊息更新速度",syncSpeedSub:"越快越即時",sendKeyLabel:"傳送快捷鍵",sendKeySub:"長文建議使用 Ctrl+Enter",
  typingTtsLabel:"輸入提示 / 自動朗讀",soundLabel:"新訊息音效",notifyLabel:"桌面通知",
  wgPresetLabel:"模型守衛靈敏度",wgPresetSub:"安全檢查嚴格度",
  rcReplyLabel:"右鍵回覆",rcReplySub:"關閉後顯示預設右鍵選單",
  streamerLabel:"實況主隱私模式",streamerSub:"模糊顯示公開ID與名稱",tabA11y:"協助工具",tabPrivacy:"隱私",a11yMotionLabel:"減少動態效果",a11yMotionSub:"減弱動畫與切換效果",a11yContrastLabel:"提高對比",a11yContrastSub:"讓文字與邊框更清楚",a11yBoldLabel:"以粗體顯示文字",a11yBoldSub:"訊息與AI回覆以粗體顯示",a11yUnderlineLabel:"連結顯示底線",a11yUnderlineSub:"AI畫面的連結也一律加底線",a11yBigTouchLabel:"放大按鈕",a11yBigTouchSub:"傳送與操作按鈕更容易按壓",a11yMoreLabel:"文字大小、字型與主題",a11yMoreSub:"可在「顯示」分頁變更。同時遵循系統的「減少動態效果」設定。",privacyTypingLabel:"傳送輸入狀態給對方",privacyTypingSub:"關閉後不會送出「輸入中…」（與「同步・通知」分頁的設定相同）",aiHistLabel:"AI聊天紀錄的保存",aiHistSub:"關：在本裝置保存紀錄。開：不保存紀錄，並清除已保存的紀錄。送給AI的內容不變。",aiHistBtnSave:"保存紀錄",aiHistBtnDontSave:"不保存",privacyFriendsLabel:"好友設定",privacyFriendsSub:"設定好友列表的公開範圍、是否接受邀請",privacyFriendsOpen:"開啟好友設定",privacySecLabel:"鎖定與資料清除",privacySecSub:"螢幕鎖定與「清除本裝置全部資料」在「安全」分頁",privacySecOpen:"前往安全",privacyReportLabel:"檢舉、刪除與揭露請求",privacyReportSub:"問題內容請用訊息的「檢舉」。刪除/揭露請求請洽 support.stprlove@proton.me",privacyNotifyLabel:"通知不顯示訊息內容",privacyNotifySub:"開啟後瀏覽器通知只顯示傳送者名稱，內容替換為「收到新訊息」。",notifyBodyShow:"顯示內容",notifyBodyHide:"僅名稱",notifyHiddenBody:"收到新訊息",stealthLabel:"隱藏線上狀態（隱身）",stealthSub:"成員清單不再顯示你的名稱。與個人檔案的狀態相同。",stealthBtnOn:"恢復線上",stealthBtnOff:"隱藏線上狀態",a11yZoomLabel:"顯示放大",a11yZoomSub:"畫面整體放大，選「標準」可復原。",a11yZoomOpt1:"標準（100%）",a11yZoomOpt11:"稍大（110%）",a11yZoomOpt125:"大（125%）",a11yZoomOpt15:"更大（150%）",a11ySpacingLabel:"加大文字間距",a11ySpacingSub:"增加行高與字間距，閱讀更輕鬆。",a11yFocusLabel:"清楚顯示焦點框",a11yFocusSub:"鍵盤操作時，所選按鈕與輸入欄會顯示粗外框。",
  autoLockLabel:"閒置自動鎖定",autoLockSub:"僅於設定PIN後生效",
  faceBlurLabel:"自動模糊照片人臉",safeLinkLabel:"開啟未知連結前確認",
  pinLockLabel:"安全鎖屏（加密）",lockNowLabel:"立即鎖定",wipeLabel:"清除本機所有資料",unmuteLabel:"已封鎖的使用者",
  acctLabel:"帳號功能",acctVal:"聊天無需註冊；Foamia Account 為選用功能（/accounts）",retLabel:"訊息保留規則",retVal:"一般於48小時後刪除；聊天室無人滿24小時後也刪除，最長保留72小時",
  verLabel:"應用程式版本",legalLabel:"服務條款與隱私權政策",adminLabel:"管理後台",
  patOn:"顯示圖案",patOff:"無圖案",motRed:"減少動畫",motFull:"流暢動畫",entSend:"Enter 傳送",ctrlSend:"Ctrl+Enter 傳送",
  show:"顯示",hide:"隱藏",ttsOn:"朗讀",on:"開啟",off:"關閉",confirm:"先確認",directOpen:"直接開啟",blurOn:"模糊",
  setBtn:"設定",lockBtn:"鎖定",wipeBtn:"全部清除",unmuteBtn:"解除封鎖",termsBtn:"服務條款",privBtn:"隱私權",adminBtn:"管理員登入",reloadBtn:"重新載入",
  paletteTitle:"命令面板 (Ctrl+P)",palettePh:"搜尋聊天室、設定、指令...",
  commandsTitle:"指令與技巧",roomsTitle:"選擇聊天室",roomModalTitle:"新聊天室",
  membersTitle:"目前線上",toolsTitle:"實用工具",profileTitle:"個人資料",pollTitle:"建立投票",
  scheduleTitle:"預約傳送與提醒",sketchTitle:"手繪塗鴉",reportTitle:"檢舉訊息",
  legalTitle:"服務條款與隱私權政策",threadTitle:"回覆串",confirmTitle:"確認",
  embedTitle:"嵌入內容",cancel:"取消",share:"分享",
  tab_code:"代碼",tab_url:"網址",tab_music:"音樂",tab_weather:"天氣",tab_map:"地圖",tab_wiki:"維基百科",tab_book:"圖書",
  mSong:"歌曲",mAlbum:"專輯",mArtist:"藝人",
  ph_song:"歌曲名或藝人名",ph_album:"專輯名或藝人名",ph_artist:"藝人名",ph_playlist:"Apple Music playlist URL",
  ph_weather:"城市名（例: Tokyo / 台北）",ph_map:"地點（例: 台北101）",ph_wiki:"關鍵字",ph_book:"書名或作者",ph_github:"倉庫名稱或關鍵字（例: react）",ph_npm:"套件名稱（例: zod）",ph_qiita:"關鍵字或標籤（例: Cloudflare）",
  ph_weather_jp:"都道府縣（留空顯示全部）",
  search:"搜尋",searching:"搜尋中…",loading:"載入中…",noRes:"找不到相關結果",
  srcPrefix:"來源: ",preview30:"試聽",openAm:"在 Apple Music 收聽 ",openExt:"開啟 ",
  playBtn:"播放",pauseBtn:"暫停",openApp:"在 App 中開啟 ",
  shuffleTip:"隨機播放",prevTip:"上一首",nextTip:"下一首",loopOffTip:"循環: 關閉",loopAllTip:"循環: 全部",loopOneTip:"循環: 單曲",
  amSong:"單曲",amAlbum:"專輯",amPlaylist:"歌單",amArtist:"藝人",amVideo:"MV",
  embedGateTitle:"是否顯示此嵌入內容？",embedGateDesc:"該內容未經安全驗證。",embedGateHost:"來源: ",embedGateBtn:"顯示",
  hintCode:"僅支援 https://。YouTube 與 Apple Music 自動顯示，其餘需確認後載入。",
  credit_music:"iTunes Search API（歌曲・專輯・藝人・MV搜尋）/ Apple Music 官方嵌入",
  credit_weather:"Open-Meteo / Livedoor 天氣 API / 日本氣象廳",credit_map:"OpenStreetMap · Open-Meteo",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"輸入訊息…",tabChat:"聊天",tabImg:"圖片",tabFile:"檔案",tabStar:"星號",
  onlineSuffix:"人在線",syncingSuffix:"人 同步中…",connErr:" · 連線錯誤",offline:"離線",pendingSend:" · 待傳送",
  attPhoto:"傳送照片",attMedia:"照片或影片",attVideo:"影片（最長30秒）",attSketch:"傳送手繪塗鴉",attPoll:"建立投票",attEmbed:"小工具",attMusic:"音樂",attText:"文字",
  searchPh:"搜尋訊息…",scrollLatest:"最新訊息",wgIntro:"選擇要分享的內容或要使用的功能。",wg_secSearch:"搜尋並分享",wg_secEmbed:"嵌入",wg_secCmd:"指令",wg_s_music:"音樂",wg_d_music:"歌曲·專輯·藝人·MV",wg_s_podcast:"播客",wg_d_podcast:"搜尋並分享節目",wg_s_ebook:"書籍",wg_d_ebook:"電子書·有聲書",wg_s_app:"應用程式",wg_d_app:"App Store 的應用程式介紹",wg_s_weather:"天氣",wg_d_weather:"各地天氣預報",wg_s_map:"地圖",wg_d_map:"在地圖上分享地點",wg_s_wiki:"Wikipedia",wg_d_wiki:"搜尋並分享條目",wg_s_github:"GitHub",wg_d_github:"搜尋並分享儲存庫",wg_s_npm:"npm",wg_d_npm:"搜尋並分享套件",wg_s_qiita:"Qiita文章",wg_d_qiita:"搜尋並分享技術文章",wg_s_url:"URL 嵌入",wg_d_url:"來自 YouTube 等網址",wg_s_code:"iframe 程式碼",wg_d_code:"貼上 iframe 程式碼",embMusicPre:"介紹歌曲推薦使用 ",embMusicPost:" 連結。預覽最長 30 秒，完整歌曲請在 Apple Music 收聽。",ld_send:"傳送中…",ld_edit:"更新中…",ld_delete:"刪除中…",ld_react:"正在更新表情…",ld_vote:"正在傳送投票…",ld_pin:"正在更新釘選…",ld_unverified:"正在同步驗證狀態…",ld_sync:"同步中…",ld_appdata:"正在取得初始資料…",ld_rooms:"正在取得房間清單…",ld_older:"正在載入較早的對話…",ld_createroom:"正在建立房間…",ld_deleteroom:"正在刪除房間…",ld_roomsettings:"正在儲找房間設定…",ld_report:"正在傳送檢舉…",ld_signal:"正在建立連線…",ld_userid:"正在確認使用者ID…",ld_embed:"正在確認嵌入內容…",ld_aichat:"FoamSpark 正在回覆…",ld_aisession:"正在準備 FoamSpark…",ld_aistatus:"正在確認 FoamSpark 狀態…",ld_guard:"正在執行安全檢查…",ld_guardhealth:"正在確認安全檢查狀態…",ld_import:"正在匯入過去的對話…",ld_image:"正在處理圖片…",ld_classify:"正在判定圖片…",ld_media:"正在傳送媒體…",boot_ready:"正在準備聊天功能…",boot_connect:"正在連線至聊天伺服器…",boot_connect_start:"正在開始聊天連線…",boot_guard:"正在準備文字安全模型…",boot_guard_dl:"正在下載文字安全模型… {n}% (首次約133MB)",boot_guard_done:"文字安全模型已就緒…",boot_guard_cloud:"無法取得本機模型，將透過 Workers AI 進行安全檢查…",boot_appdata:"正在取得初始資料…",boot_rooms:"正在載入房間與貼文… ({n}秒)",boot_render:"正在顯示初始訊息…",boot_syncprep:"正在準備同步…",boot_rt:"正在準備即時連線…",boot_roommsg:"房間資訊已載入。正在同步訊息…",boot_syncstart:"正在開始伺服器同步…",boot_syncrecv:"已接收同步資料…",boot_syncdone:"初始同步已完成…",boot_fail_server:"無法連線至聊天伺服器",boot_fail_conn:"連線失敗"
},
es:{
  settingsTitle:"Ajustes",tabUi:"Pantalla",tabSync:"Sincronización",tabSec:"Seguridad",tabInfo:"Info y Admin",close:"Cerrar",
  langLabel:"Idioma / Language",langSub:"Cambiar idioma de la interfaz",themeLabel:"Tema de color",themeSub:"Elige tu estilo",
  fontLabel:"Fuente y tamaño",shapeLabel:"Densidad, forma y hora",patternLabel:"Patrón de fondo / Animación",
  syncSpeedLabel:"Velocidad de sincronización",syncSpeedSub:"Más rápido entrega mensajes antes",
  sendKeyLabel:"Tecla de envío",sendKeySub:"Ctrl+Enter es útil para textos largos",
  typingTtsLabel:"Indicador de escritura / Voz",soundLabel:"Sonido de mensaje nuevo",notifyLabel:"Notificaciones",
  wgPresetLabel:"Sensibilidad Model Guard",wgPresetSub:"Nivel de filtro de seguridad",
  rcReplyLabel:"Clic derecho para responder",rcReplySub:"Desactívalo para menú normal",
  streamerLabel:"Modo Privacidad Streamer",streamerSub:"Oculta IDs y nombres",tabA11y:"Accesibilidad",tabPrivacy:"Privacidad",a11yMotionLabel:"Reducir movimiento",a11yMotionSub:"Suaviza las animaciones y transiciones",a11yContrastLabel:"Mayor contraste",a11yContrastSub:"Texto y bordes más definidos",a11yBoldLabel:"Texto en negrita",a11yBoldSub:"Mensajes y respuestas de IA en negrita",a11yUnderlineLabel:"Subrayar enlaces",a11yUnderlineSub:"Subraya siempre los enlaces, también en la pantalla de IA",a11yBigTouchLabel:"Botones más grandes",a11yBigTouchSub:"Botones de envío y acción más fáciles de pulsar",a11yMoreLabel:"Tamaño de texto, fuente y tema",a11yMoreSub:"Se cambian en la pestaña Pantalla. También se respeta el ajuste del sistema para reducir el movimiento.",privacyTypingLabel:"Compartir indicador de escritura",privacyTypingSub:"Desactivado: no se envía «escribiendo…» (ajuste igual al de la pestaña Sincronizar)",aiHistLabel:"Historial de IA en este dispositivo",aiHistSub:"Desactivado: se guarda el historial aquí. Activado: no se guarda y se borra el guardado. Lo que se envía a la IA no cambia.",aiHistBtnSave:"Guardar",aiHistBtnDontSave:"No guardar",privacyFriendsLabel:"Ajustes de amigos",privacyFriendsSub:"Quién puede ver tu lista de amigos y si aceptas solicitudes",privacyFriendsOpen:"Abrir ajustes de amigos",privacySecLabel:"Bloqueo y borrado",privacySecSub:"El bloqueo y «borrar todos los datos de este dispositivo» están en la pestaña Seguridad",privacySecOpen:"Ir a Seguridad",privacyReportLabel:"Denuncias, borrado y acceso",privacyReportSub:"Usa «Denunciar» en el mensaje. Para borrado/acceso: support.stprlove@proton.me",privacyNotifyLabel:"Ocultar el texto en notificaciones",privacyNotifySub:"Activado: las notificaciones muestran solo el nombre; el texto se sustituye por «Ha llegado un mensaje nuevo».",notifyBodyShow:"Mostrar texto",notifyBodyHide:"Solo nombre",notifyHiddenBody:"Ha llegado un mensaje nuevo",stealthLabel:"Ocultar tu estado en línea (stealth)",stealthSub:"Tu nombre no aparece en las listas de miembros. Es el mismo ajuste que el estado del perfil.",stealthBtnOn:"Volver a estar en línea",stealthBtnOff:"Ocultar estado en línea",a11yZoomLabel:"Ampliación de pantalla",a11yZoomSub:"Amplía toda la pantalla. Elige Estándar para volver.",a11yZoomOpt1:"Estándar (100%)",a11yZoomOpt11:"Más grande (110%)",a11yZoomOpt125:"Grande (125%)",a11yZoomOpt15:"Muy grande (150%)",a11ySpacingLabel:"Más espacio entre textos",a11ySpacingSub:"Aumenta el interlineado y el espacio entre letras para leer mejor.",a11yFocusLabel:"Contorno de foco claro",a11yFocusSub:"Muestra un contorno grueso en el botón o campo seleccionado al usar el teclado.",
  autoLockLabel:"Bloqueo automático",autoLockSub:"Activo si hay PIN",
  faceBlurLabel:"Desenfocar rostros",safeLinkLabel:"Confirmar enlaces externos",
  pinLockLabel:"Bloqueo de seguridad (cifrado)",lockNowLabel:"Bloquear ahora",wipeLabel:"Borrar datos locales",unmuteLabel:"Usuarios silenciados",
  acctLabel:"Cuenta",acctVal:"No se requiere registro; Foamia Account es opcional (/accounts)",retLabel:"Retención",retVal:"Eliminación normalmente tras 48 horas; también tras 24 horas con la sala vacía, máximo 72 horas",
  verLabel:"Versión",legalLabel:"Términos y Privacidad",adminLabel:"Consola Admin",
  patOn:"Con patrón",patOff:"Sin patrón",motRed:"Reducida",motFull:"Fluida",entSend:"Enter",ctrlSend:"Ctrl+Enter",
  show:"Mostrar",hide:"Ocultar",ttsOn:"Leer",on:"Activado",off:"Desactivado",confirm:"Preguntar",directOpen:"Abrir directo",blurOn:"Desenfocar",
  setBtn:"Fijar",lockBtn:"Bloquear",wipeBtn:"Borrar todo",unmuteBtn:"Desbloquear",termsBtn:"Términos",privBtn:"Privacidad",adminBtn:"Acceso Admin",reloadBtn:"Recargar",
  paletteTitle:"Paleta de comandos (Ctrl+P)",palettePh:"Buscar salas, ajustes, comandos...",
  commandsTitle:"Comandos y ayuda",roomsTitle:"Elegir sala",roomModalTitle:"Nueva sala",
  membersTitle:"En línea ahora",toolsTitle:"Herramientas",profileTitle:"Perfil",pollTitle:"Crear encuesta",
  scheduleTitle:"Programar y recordatorios",sketchTitle:"Enviar dibujo",reportTitle:"Reportar mensaje",
  legalTitle:"Términos y Privacidad",threadTitle:"Hilo",confirmTitle:"Confirmar",
  embedTitle:"Insertar",cancel:"Cancelar",share:"Compartir",
  tab_code:"Código",tab_url:"URL",tab_music:"Música",tab_weather:"Clima",tab_map:"Mapa",tab_wiki:"Wikipedia",tab_book:"Libros",
  mSong:"Canción",mAlbum:"Álbum",mArtist:"Artista",
  ph_song:"Canción o artista",ph_album:"Álbum o artista",ph_artist:"Nombre del artista",ph_playlist:"Apple Music playlist URL",
  ph_weather:"Ciudad (ej. Madrid / Tokyo)",ph_map:"Lugar",ph_wiki:"Palabra clave",ph_book:"Título o autor",ph_github:"Repositorio o palabra clave (ej. react)",ph_npm:"Nombre del paquete (ej. zod)",ph_qiita:"Palabra clave o etiqueta (ej. Cloudflare)",
  ph_weather_jp:"Prefectura (vacío = todas)",
  search:"Buscar",searching:"Buscando…",loading:"Cargando…",noRes:"Sin resultados",
  srcPrefix:"Fuente: ",preview30:"Vista previa",openAm:"Escuchar en Apple Music ",openExt:"Abrir ",
  playBtn:"Reproducir",pauseBtn:"Pausa",openApp:"Abrir en la app ",
  shuffleTip:"Aleatorio",prevTip:"Anterior",nextTip:"Siguiente",loopOffTip:"Repetir: No",loopAllTip:"Repetir: Todo",loopOneTip:"Repetir: Una",
  amSong:"Canción",amAlbum:"Álbum",amPlaylist:"Playlist",amArtist:"Artista",amVideo:"MV",
  embedGateTitle:"¿Mostrar este contenido?",embedGateDesc:"No se ha verificado la seguridad del sitio.",embedGateHost:"Origen: ",embedGateBtn:"Mostrar",
  hintCode:"Solo HTTPS. YouTube y Apple Music cargan automáticamente.",
  credit_music:"iTunes Search API (Canciones, Álbumes, Artistas y Videos) / Inserción oficial de Apple Music",
  credit_weather:"Open-Meteo / Livedoor / JMA",credit_map:"OpenStreetMap · Open-Meteo",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"Escribe un mensaje…",tabChat:"Chat",tabImg:"Galería",tabFile:"Archivos",tabStar:"Destacados",
  onlineSuffix:" en línea",syncingSuffix:" sincronizando…",connErr:" · Error de conexión",offline:"Sin conexión",pendingSend:" · Pendiente ",
  attPhoto:"Enviar foto",attMedia:"Multimedia",attVideo:"Video (máx. 30s)",attSketch:"Enviar dibujo",attPoll:"Crear encuesta",attEmbed:"Widgets",attMusic:"Música",attText:"Texto",
  searchPh:"Buscar mensajes…",scrollLatest:"Últimos",wgIntro:"Elige qué compartir o qué función usar.",wg_secSearch:"Buscar y compartir",wg_secEmbed:"Insertar",wg_secCmd:"Comandos",wg_s_music:"Música",wg_d_music:"Canciones, álbumes, artistas y videos",wg_s_podcast:"Podcast",wg_d_podcast:"Busca y comparte programas",wg_s_ebook:"Libros",wg_d_ebook:"Libros electrónicos y audiolibros",wg_s_app:"Apps",wg_d_app:"Apps del App Store",wg_s_weather:"Tiempo",wg_d_weather:"Pronósticos locales",wg_s_map:"Mapa",wg_d_map:"Comparte lugares en un mapa",wg_s_wiki:"Wikipedia",wg_d_wiki:"Busca y comparte artículos",wg_s_github:"GitHub",wg_d_github:"Busca y comparte repositorios",wg_s_npm:"npm",wg_d_npm:"Busca y comparte paquetes",wg_s_qiita:"Qiita",wg_d_qiita:"Busca y comparte artículos técnicos",wg_s_url:"URL incrustada",wg_d_url:"Desde YouTube y otras URLs",wg_s_code:"Código iframe",wg_d_code:"Pega el código iframe",embMusicPre:"Para presentar una canción, ",embMusicPost:" es la mejor opción. Las vistas previas duran 30 segundos; escucha la canción completa en Apple Music.",ld_send:"Enviando…",ld_edit:"Actualizando…",ld_delete:"Eliminando…",ld_react:"Actualizando reacciones…",ld_vote:"Enviando voto…",ld_pin:"Actualizando fijados…",ld_unverified:"Sincronizando estado de verificación…",ld_sync:"Sincronizando…",ld_appdata:"Obteniendo datos iniciales…",ld_rooms:"Obteniendo lista de salas…",ld_older:"Cargando mensajes anteriores…",ld_createroom:"Creando sala…",ld_deleteroom:"Eliminando sala…",ld_roomsettings:"Guardando ajustes de sala…",ld_report:"Enviando denuncia…",ld_signal:"Estableciendo conexión…",ld_userid:"Verificando tu ID de usuario…",ld_embed:"Verificando el contenido incrustado…",ld_aichat:"FoamSpark está respondiendo…",ld_aisession:"Preparando FoamSpark…",ld_aistatus:"Verificando el estado de FoamSpark…",ld_guard:"Ejecutando controles de seguridad…",ld_guardhealth:"Verificando el estado de seguridad…",ld_import:"Importando conversaciones anteriores…",ld_image:"Procesando la imagen…",ld_classify:"Clasificando la imagen…",ld_media:"Enviando medios…",boot_ready:"Preparando funciones de chat…",boot_connect:"Conectando al servidor de chat…",boot_connect_start:"Iniciando conexión de chat…",boot_guard:"Preparando el modelo de seguridad de texto…",boot_guard_dl:"Descargando el modelo de seguridad de texto… {n}% (aprox. 133 MB la primera vez)",boot_guard_done:"Modelo de seguridad de texto listo…",boot_guard_cloud:"Sin modelo local: las comprobaciones se hacen con Workers AI…",boot_appdata:"Obteniendo datos iniciales…",boot_rooms:"Cargando salas y publicaciones… ({n}s)",boot_render:"Mostrando mensajes iniciales…",boot_syncprep:"Preparando sincronización…",boot_rt:"Preparando la conexión en tiempo real…",boot_roommsg:"Sala cargada: sincronizando mensajes…",boot_syncstart:"Iniciando sincronización del servidor…",boot_syncrecv:"Datos de sincronización recibidos…",boot_syncdone:"Sincronización inicial completada…",boot_fail_server:"No se pudo conectar al servidor de chat",boot_fail_conn:"Error de conexión"
},
de:{
  settingsTitle:"Einstellungen",tabUi:"Anzeige",tabSync:"Sync & Hinweise",tabSec:"Sicherheit",tabInfo:"Info & Admin",close:"Schließen",
  langLabel:"Sprache / Language",langSub:"Oberflächensprache wechseln",themeLabel:"Farbthema",themeSub:"Design wählen",
  fontLabel:"Schriftart & Größe",shapeLabel:"Dichte, Form & Zeit",patternLabel:"Hintergrundmuster / Bewegung",
  syncSpeedLabel:"Sync-Intervall",syncSpeedSub:"Schneller = sofortiger Empfang",
  sendKeyLabel:"Senden-Taste",sendKeySub:"Ctrl+Enter ist ideal für lange Texte",
  typingTtsLabel:"Tipp-Hinweis / Vorlesen",soundLabel:"Benachrichtigungston",notifyLabel:"Desktop-Hinweise",
  wgPresetLabel:"Model Guard Empfindlichkeit",wgPresetSub:"Sicherheitsstufe",
  rcReplyLabel:"Rechtsklick zum Antworten",rcReplySub:"Aus für normales Kontextmenü",
  streamerLabel:"Streamer-Datenschutz",streamerSub:"IDs und Namen unkenntlich machen",tabA11y:"Barrierefreiheit",tabPrivacy:"Datenschutz",a11yMotionLabel:"Bewegung reduzieren",a11yMotionSub:"Animationen und Übergänge dämpfen",a11yContrastLabel:"Kontrast erhöhen",a11yContrastSub:"Text und Ränder deutlicher anzeigen",a11yBoldLabel:"Fettere Text",a11yBoldSub:"Nachrichten und KI-Antworten fett anzeigen",a11yUnderlineLabel:"Links unterstreichen",a11yUnderlineSub:"Links immer unterstreichen, auch im KI-Bereich",a11yBigTouchLabel:"Größere Schaltflächen",a11yBigTouchSub:"Senden- und Aktionsschaltflächen leichter antippen",a11yMoreLabel:"Textgröße, Schrift und Thema",a11yMoreSub:"Änderbar im Tab „Anzeige“. Die OS-Einstellung „Bewegung reduzieren“ wird ebenfalls beachtet.",privacyTypingLabel:"Tipp-Hinweis senden",privacyTypingSub:"Aus: „schreibt…“ wird nicht gesendet (gleiche Einstellung wie im Tab Sync)",aiHistLabel:"KI-Verlauf auf diesem Gerät",aiHistSub:"Aus: Verlauf wird hier gespeichert. Ein: nichts speichern und gespeicherten Verlauf löschen. Was an die KI gesendet wird, ändert sich nicht.",aiHistBtnSave:"Speichern",aiHistBtnDontSave:"Nicht speichern",privacyFriendsLabel:"Freunde-Einstellungen",privacyFriendsSub:"Festlegen, wer deine Freundesliste sieht und ob du Anfragen annimmst",privacyFriendsOpen:"Freunde-Einstellungen öffnen",privacySecLabel:"Sperren und Löschen",privacySecSub:"Bildschirmsperre und „alle Daten dieses Geräts löschen“ findest du im Tab Sicherheit",privacySecOpen:"Zu Sicherheit",privacyReportLabel:"Meldung, Löschung und Auskunft",privacyReportSub:"Problematische Beiträge über „Melden“ am Nachricht. Löschung/Auskunft: support.stprlove@proton.me",privacyNotifyLabel:"Text in Benachrichtigungen verbergen",privacyNotifySub:"Ein: Benachrichtigungen zeigen nur den Namen; der Text wird durch „Eine neue Nachricht ist angekommen“ ersetzt.",notifyBodyShow:"Text zeigen",notifyBodyHide:"Nur Name",notifyHiddenBody:"Eine neue Nachricht ist angekommen",stealthLabel:"Online-Status verbergen (Stealth)",stealthSub:"Dein Name erscheint nicht in Mitgliederlisten. Dieselbe Einstellung wie der Profil-Status.",stealthBtnOn:"Wieder online gehen",stealthBtnOff:"Online-Status verbergen",a11yZoomLabel:"Anzeige vergrößern",a11yZoomSub:"Vergrößert den gesamten Bildschirm. Mit „Standard“ zurücksetzen.",a11yZoomOpt1:"Standard (100%)",a11yZoomOpt11:"Größer (110%)",a11yZoomOpt125:"Groß (125%)",a11yZoomOpt15:"Sehr groß (150%)",a11ySpacingLabel:"Mehr Textabstand",a11ySpacingSub:"Größere Zeilenhöhe und Abstände für leichteres Lesen.",a11yFocusLabel:"Deutliche Fokusrahmen",a11yFocusSub:"Zeigt bei Tastaturbedienung einen dicken Rahmen um das gewählte Element.",
  autoLockLabel:"Auto-Sperre",autoLockSub:"Aktiv bei gesetztem PIN",
  faceBlurLabel:"Gesichter automatisch verwischen",safeLinkLabel:"Vor externen Links warnen",
  pinLockLabel:"Sicherheitssperre (verschlüsselt)",lockNowLabel:"Jetzt sperren",wipeLabel:"Lokale Daten löschen",unmuteLabel:"Stummgeschaltete Nutzer",
  acctLabel:"Konto",acctVal:"Kein Chat-Login nötig; Foamia Account ist optional (/accounts)",retLabel:"Speicherdauer",retVal:"Normalerweise nach 48 Stunden; auch nach 24 Stunden in leeren Räumen, höchstens 72 Stunden",
  verLabel:"App-Version",legalLabel:"AGB & Datenschutz",adminLabel:"Admin-Konsole",
  patOn:"Muster an",patOff:"Ohne Muster",motRed:"Reduziert",motFull:"Flüssig",entSend:"Enter",ctrlSend:"Ctrl+Enter",
  show:"Anzeigen",hide:"Verbergen",ttsOn:"Vorlesen",on:"An",off:"Aus",confirm:"Nachfragen",directOpen:"Direkt öffnen",blurOn:"Verwischen",
  setBtn:"Setzen",lockBtn:"Sperren",wipeBtn:"Alles löschen",unmuteBtn:"Alle einblenden",termsBtn:"AGB",privBtn:"Datenschutz",adminBtn:"Admin-Login",reloadBtn:"Neu laden",
  paletteTitle:"Befehlspalette (Ctrl+P)",palettePh:"Räume, Einstellungen, Befehle suchen...",
  commandsTitle:"Befehle & Tipps",roomsTitle:"Raum wählen",roomModalTitle:"Neuer Raum",
  membersTitle:"Gerade online",toolsTitle:"Werkzeuge",profileTitle:"Profil",pollTitle:"Umfrage erstellen",
  scheduleTitle:"Geplante Nachrichten",sketchTitle:"Zeichnung senden",reportTitle:"Nachricht melden",
  legalTitle:"AGB & Datenschutz",threadTitle:"Thread",confirmTitle:"Bestätigen",
  embedTitle:"Einbetten",cancel:"Abbrechen",share:"Teilen",
  tab_code:"Code",tab_url:"URL",tab_music:"Musik",tab_weather:"Wetter",tab_map:"Karte",tab_wiki:"Wikipedia",tab_book:"Bücher",
  mSong:"Titel",mAlbum:"Album",mArtist:"Künstler",
  ph_song:"Titel oder Künstler",ph_album:"Album oder Künstler",ph_artist:"Künstlername",ph_playlist:"Apple Music playlist URL",
  ph_weather:"Stadt (z.B. Berlin / Tokyo)",ph_map:"Ort",ph_wiki:"Suchbegriff",ph_book:"Titel oder Autor",ph_github:"Repo-Name oder Stichwort (z.B. react)",ph_npm:"Paketname (z.B. zod)",ph_qiita:"Stichwort oder Tag (z.B. Cloudflare)",
  ph_weather_jp:"Präfektur (leer = alle)",
  search:"Suchen",searching:"Suche…",loading:"Laden…",noRes:"Keine Ergebnisse",
  srcPrefix:"Quelle: ",preview30:"Vorschau",openAm:"Auf Apple Music anhören ",openExt:"Öffnen ",
  playBtn:"Abspielen",pauseBtn:"Pause",openApp:"In App öffnen ",
  shuffleTip:"Zufallswiedergabe",prevTip:"Zurück",nextTip:"Weiter",loopOffTip:"Wiederholen: Aus",loopAllTip:"Wiederholen: Alle",loopOneTip:"Wiederholen: Eins",
  amSong:"Titel",amAlbum:"Album",amPlaylist:"Playlist",amArtist:"Künstler",amVideo:"MV",
  embedGateTitle:"Inhalt anzeigen?",embedGateDesc:"Die Sicherheit dieser Quelle wurde nicht geprüft.",embedGateHost:"Quelle: ",embedGateBtn:"Anzeigen",
  hintCode:"Nur HTTPS. YouTube & Apple Music laden automatisch.",
  credit_music:"iTunes Search API (Titel, Alben, Künstler & Musikvideos) / Offizielle Apple-Music-Einbettung",
  credit_weather:"Open-Meteo / Livedoor / JMA",credit_map:"OpenStreetMap · Open-Meteo",credit_wiki:"Wikipedia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"Nachricht schreiben…",tabChat:"Chat",tabImg:"Galerie",tabFile:"Dateien",tabStar:"Favoriten",
  onlineSuffix:" online",syncingSuffix:" synchronisiert…",connErr:" · Verbindungsfehler",offline:"Offline",pendingSend:" · Wartend ",
  attPhoto:"Foto senden",attMedia:"Medien",attVideo:"Video (max. 30s)",attSketch:"Zeichnung senden",attPoll:"Umfrage erstellen",attEmbed:"Widgets",attMusic:"Musik",attText:"Text",
  searchPh:"Nachrichten suchen…",scrollLatest:"Neueste",wgIntro:"Wähle, was du teilen möchtest oder welche Funktion du nutzen willst.",wg_secSearch:"Suchen & teilen",wg_secEmbed:"Einbetten",wg_secCmd:"Befehle",wg_s_music:"Musik",wg_d_music:"Songs, Alben, Künstler & Musikvideos",wg_s_podcast:"Podcast",wg_d_podcast:"Sendungen finden & teilen",wg_s_ebook:"Bücher",wg_d_ebook:"E-Books & Hörbücher",wg_s_app:"Apps",wg_d_app:"Apps aus dem App Store",wg_s_weather:"Wetter",wg_d_weather:"Wettervorhersagen vor Ort",wg_s_map:"Karte",wg_d_map:"Orte auf einer Karte teilen",wg_s_wiki:"Wikipedia",wg_d_wiki:"Artikel finden & teilen",wg_s_github:"GitHub",wg_d_github:"Repositories finden & teilen",wg_s_npm:"npm",wg_d_npm:"Pakete finden & teilen",wg_s_qiita:"Qiita",wg_d_qiita:"Fachartikel finden & teilen",wg_s_url:"URL-Einbettung",wg_d_url:"Aus YouTube & anderen URLs",wg_s_code:"iframe-Code",wg_d_code:"iframe-Code einfügen",embMusicPre:"Zum Vorstellen eines Songs eignet sich ",embMusicPost:" am besten. Voransichten sind bis zu 30 Sekunden lang – den ganzen Song gibt es auf Apple Music.",ld_send:"Wird gesendet…",ld_edit:"Wird aktualisiert…",ld_delete:"Wird gelöscht…",ld_react:"Reaktionen werden aktualisiert…",ld_vote:"Abstimmung wird gesendet…",ld_pin:"Pins werden aktualisiert…",ld_unverified:"Prüfstatus wird synchronisiert…",ld_sync:"Synchronisierung…",ld_appdata:"Anfangsdaten werden geladen…",ld_rooms:"Raumliste wird geladen…",ld_older:"Frühere Nachrichten werden geladen…",ld_createroom:"Raum wird erstellt…",ld_deleteroom:"Raum wird gelöscht…",ld_roomsettings:"Raumeinstellungen werden gespeichert…",ld_report:"Meldung wird gesendet…",ld_signal:"Verbindung wird aufgebaut…",ld_userid:"Benutzer-ID wird geprüft…",ld_embed:"Einbettung wird geprüft…",ld_aichat:"FoamSpark antwortet…",ld_aisession:"FoamSpark wird vorbereitet…",ld_aistatus:"FoamSpark-Status wird geprüft…",ld_guard:"Sicherheitsprüfung läuft…",ld_guardhealth:"Sicherheitsstatus wird geprüft…",ld_import:"Frühere Unterhaltungen werden importiert…",ld_image:"Bild wird verarbeitet…",ld_classify:"Bild wird klassifiziert…",ld_media:"Medien werden gesendet…",boot_ready:"Chat-Funktionen werden vorbereitet…",boot_connect:"Verbindung zum Chat-Server…",boot_connect_start:"Chat-Verbindung wird gestartet…",boot_guard:"Text-Sicherheitsmodell wird vorbereitet…",boot_guard_dl:"Text-Sicherheitsmodell wird geladen… {n}% (ca. 133 MB beim ersten Mal)",boot_guard_done:"Text-Sicherheitsmodell ist bereit…",boot_guard_cloud:"Kein lokales Modell — Sicherheitsprüfungen über Workers AI…",boot_appdata:"Anfangsdaten werden geladen…",boot_rooms:"Räume und Beiträge werden geladen… ({n}s)",boot_render:"Erste Nachrichten werden angezeigt…",boot_syncprep:"Synchronisierung wird vorbereitet…",boot_rt:"Echtzeitverbindung wird vorbereitet…",boot_roommsg:"Raum geladen — Nachrichten werden synchronisiert…",boot_syncstart:"Serversynchronisierung wird gestartet…",boot_syncrecv:"Synchronisationsdaten empfangen…",boot_syncdone:"Erste Synchronisierung abgeschlossen…",boot_fail_server:"Chat-Server nicht erreichbar",boot_fail_conn:"Verbindung fehlgeschlagen"
},
fr:{
  settingsTitle:"Réglages",tabUi:"Affichage",tabSync:"Synchronisation & alertes",tabSec:"Sécurité",tabInfo:"Infos & administration",close:"Fermer",
  langLabel:"Langue",langSub:"Changer la langue de l'interface",themeLabel:"Thème de couleur",themeSub:"Choisissez votre style",
  fontLabel:"Police & taille",shapeLabel:"Densité, forme & heure",patternLabel:"Motif de fond / Mouvement",
  syncSpeedLabel:"Vitesse de synchronisation",syncSpeedSub:"Plus c'est rapide, plus les messages arrivent tôt",
  sendKeyLabel:"Touche d'envoi",sendKeySub:"Ctrl+Entrée est pratique pour les longs messages",
  typingTtsLabel:"Indicateur de saisie / Lecture auto",soundLabel:"Son de notification",notifyLabel:"Notifications du bureau",
  wgPresetLabel:"Sensibilité du garde-modèle",wgPresetSub:"Strictesse du filtrage de contenu",
  rcReplyLabel:"Clic droit pour répondre",rcReplySub:"Désactiver pour afficher le menu contextuel normal",
  streamerLabel:"Mode confidentialité streamer",streamerSub:"Floute les IDs publics et noms d'utilisateur",tabA11y:"Accessibilité",tabPrivacy:"Confidentialité",a11yMotionLabel:"Réduire les animations",a11yMotionSub:"Atténue les animations et transitions",a11yContrastLabel:"Contraste élevé",a11yContrastSub:"Texte et bordures plus nets",a11yBoldLabel:"Texte en gras",a11yBoldSub:"Messages et réponses de l'IA en gras",a11yUnderlineLabel:"Souligner les liens",a11yUnderlineSub:"Toujours souligner les liens, y compris sur l'écran IA",a11yBigTouchLabel:"Boutons plus grands",a11yBigTouchSub:"Boutons d'envoi et d'action plus faciles à toucher",a11yMoreLabel:"Taille du texte, police et thème",a11yMoreSub:"À modifier dans l'onglet Affichage. Le réglage système de réduction des animations est respecté.",privacyTypingLabel:"Partager l'indicateur de saisie",privacyTypingSub:"Désactivé : « en train d'écrire… » n'est pas envoyé (même réglage que l'onglet Sync)",aiHistLabel:"Historique de l'IA sur cet appareil",aiHistSub:"Désactivé : l'historique est conservé ici. Activé : rien n'est enregistré et l'historique stocké est effacé. Ce qui est envoyé à l'IA ne change pas.",aiHistBtnSave:"Enregistrer",aiHistBtnDontSave:"Ne pas enregistrer",privacyFriendsLabel:"Réglages des amis",privacyFriendsSub:"Qui peut voir votre liste d'amis et si vous acceptez les demandes",privacyFriendsOpen:"Ouvrir les réglages d'amis",privacySecLabel:"Verrouillage et effacement",privacySecSub:"Le verrouillage et « effacer toutes les données de cet appareil » sont dans l'onglet Sécurité",privacySecOpen:"Aller à Sécurité",privacyReportLabel:"Signalement, suppression et accès",privacyReportSub:"Utilisez « Signaler » sur un message. Pour suppression/accès : support.stprlove@proton.me",privacyNotifyLabel:"Masquer le texte dans les notifications",privacyNotifySub:"Activé : les notifications n'affichent que le nom ; le texte devient « Un nouveau message est arrivé ».",notifyBodyShow:"Afficher le texte",notifyBodyHide:"Nom seulement",notifyHiddenBody:"Un nouveau message est arrivé",stealthLabel:"Masquer votre statut en ligne (furtif)",stealthSub:"Votre nom n'apparaît plus dans les listes de membres. Même réglage que le statut du profil.",stealthBtnOn:"Repasser en ligne",stealthBtnOff:"Masquer le statut en ligne",a11yZoomLabel:"Agrandissement de l'écran",a11yZoomSub:"Agrandit tout l'écran. Choisissez Standard pour revenir.",a11yZoomOpt1:"Standard (100 %)",a11yZoomOpt11:"Plus grand (110 %)",a11yZoomOpt125:"Grand (125 %)",a11yZoomOpt15:"Très grand (150 %)",a11ySpacingLabel:"Espacement du texte élargi",a11ySpacingSub:"Augmente l'interligne et l'espacement des lettres pour mieux lire.",a11yFocusLabel:"Contours de focus nets",a11yFocusSub:"Affiche un contour épais sur le bouton ou champ sélectionné au clavier.",
  autoLockLabel:"Verrouillage auto à l'inactivité",autoLockSub:"Actif si un code PIN est défini",
  faceBlurLabel:"Flouter les visages automatiquement",safeLinkLabel:"Confirmer avant d'ouvrir les liens",
  pinLockLabel:"Verrouillage de sécurité (chiffré)",lockNowLabel:"Verrouiller maintenant",wipeLabel:"Effacer toutes les données locales",unmuteLabel:"Utilisateurs masqués",
  acctLabel:"Compte",acctVal:"Aucune inscription requise ; Foamia Account est optionnel (/accounts)",retLabel:"Conservation des messages",retVal:"Supprimés automatiquement après 48 heures (aussi après 24 heures de salon vide, 72 heures maximum)",
  verLabel:"Version de l'app",legalLabel:"Conditions & confidentialité",adminLabel:"Console admin",
  patOn:"Motif activé",patOff:"Motif désactivé",motRed:"Réduit",motFull:"Fluide",entSend:"Entrée pour envoyer",ctrlSend:"Ctrl+Entrée pour envoyer",
  show:"Afficher",hide:"Masquer",ttsOn:"Lire à voix haute",on:"Activé",off:"Désactivé",confirm:"Demander d'abord",directOpen:"Ouvrir directement",blurOn:"Flouter",
  setBtn:"Définir",lockBtn:"Verrouiller",wipeBtn:"Tout effacer",unmuteBtn:"Réactiver",termsBtn:"Conditions",privBtn:"Confidentialité",adminBtn:"Connexion admin",reloadBtn:"Recharger",
  paletteTitle:"Palette de commandes (Ctrl+P)",palettePh:"Rechercher salons, réglages, commandes...",
  commandsTitle:"Commandes & astuces",roomsTitle:"Choisir un salon",roomModalTitle:"Nouveau salon",
  membersTitle:"Utilisateurs en ligne",toolsTitle:"Outils",profileTitle:"Profil",pollTitle:"Créer un sondage",
  scheduleTitle:"Messages programmés & rappels",sketchTitle:"Dessiner et envoyer",reportTitle:"Signaler un message",
  legalTitle:"Conditions & confidentialité",threadTitle:"Fil de discussion",confirmTitle:"Confirmation",
  embedTitle:"Intégrer",cancel:"Annuler",share:"Partager",
  tab_code:"Code",tab_url:"URL",tab_music:"Musique",tab_weather:"Météo",tab_map:"Plan",tab_wiki:"Wikipédia",tab_book:"Livres",
  mSong:"Titre",mAlbum:"Album",mArtist:"Artiste",
  ph_song:"Titre ou nom d'artiste",ph_album:"Album ou nom d'artiste",ph_artist:"Nom d'artiste",ph_playlist:"Apple Music playlist URL",
  ph_weather:"Ville (ex. Tokyo / Paris)",ph_map:"Lieu (ex. château de Himeji)",ph_wiki:"Mot-clé",ph_book:"Titre ou auteur",ph_github:"Dépôt ou mot-clé (ex. react)",ph_npm:"Nom du package (ex. zod)",ph_qiita:"Mot-clé ou tag (ex. Cloudflare)",
  ph_weather_jp:"Préfecture (vide = tout)",
  search:"Rechercher",searching:"Recherche…",loading:"Chargement…",noRes:"Aucun résultat",
  srcPrefix:"Source : ",preview30:"Extrait",openAm:"Écouter sur Apple Music ",openExt:"Ouvrir ",
  playBtn:"Lecture",pauseBtn:"Pause",openApp:"Ouvrir dans l'app ",
  shuffleTip:"Aléatoire",prevTip:"Précédent",nextTip:"Suivant",loopOffTip:"Répétition : désactivée",loopAllTip:"Répétition : tout",loopOneTip:"Répétition : un",
  amSong:"Titre",amAlbum:"Album",amPlaylist:"Playlist",amArtist:"Artiste",amVideo:"MV",
  embedGateTitle:"Afficher ce contenu intégré ?",embedGateDesc:"Le contenu n'a pas été vérifié.",embedGateHost:"Source : ",embedGateBtn:"Afficher",
  hintCode:"HTTPS uniquement. YouTube et Apple Music s'affichent automatiquement ; les autres intégrations demandent confirmation.",
  credit_music:"iTunes Search API (titres, albums, artistes et clips) / intégration officielle Apple Music",
  credit_weather:"Open-Meteo / API Livedoor Weather / JMA",credit_map:"OpenStreetMap · Open-Meteo Geocoding",credit_wiki:"Wikipédia",credit_book:"Google Books API",credit_github:"GitHub API",credit_npm:"npm Registry",credit_qiita:"Qiita API",
  msgPlaceholder:"Écrire un message…",tabChat:"Discussion",tabImg:"Galerie",tabFile:"Fichiers",tabStar:"Favoris",
  onlineSuffix:" en ligne",syncingSuffix:" synchronisation…",connErr:" · Erreur de connexion",offline:"Hors ligne",pendingSend:" · En attente ",
  attPhoto:"Photo",attMedia:"Média",attVideo:"Vidéo (30 s max)",attSketch:"Dessin",attPoll:"Sondage",attEmbed:"Widgets",attMusic:"Musique",attText:"Texte",
  searchPh:"Rechercher des messages…",scrollLatest:"Plus récent",
  wgIntro:"Choisissez ce que vous voulez partager ou la fonction à utiliser.",
  wg_secSearch:"Trouver et partager",wg_secEmbed:"Intégrer",wg_secCmd:"Commandes",
  wg_s_music:"Musique",wg_s_podcast:"Podcast",wg_s_ebook:"Livres",wg_s_app:"Applications",wg_s_weather:"Météo",wg_s_map:"Plan",wg_s_wiki:"Wikipédia",wg_s_github:"GitHub",wg_s_npm:"npm",wg_s_qiita:"Qiita",wg_s_url:"Intégration d'URL",wg_s_code:"Code iframe",
  wg_d_music:"Titres, albums, artistes et clips",wg_d_podcast:"Trouvez et partagez des émissions",wg_d_ebook:"E-books et livres audio",wg_d_app:"Applications de l'App Store",wg_d_weather:"Prévisions locales",wg_d_map:"Partagez des lieux sur un plan",wg_d_wiki:"Trouvez et partagez des articles",wg_d_github:"Trouvez et partagez des dépôts",wg_d_npm:"Trouvez et partagez des packages",wg_d_qiita:"Trouvez et partagez des articles techniques",wg_d_url:"Depuis YouTube et autres URL",wg_d_code:"Collez le code iframe",
  embMusicPre:"Pour présenter un morceau, ",embMusicPost:" est recommandé. Les extraits durent 30 secondes ; écoutez le titre complet sur Apple Music.",ld_send:"Envoi…",ld_edit:"Mise à jour…",ld_delete:"Suppression…",ld_react:"Mise à jour des réactions…",ld_vote:"Envoi du vote…",ld_pin:"Mise à jour des épinglés…",ld_unverified:"Synchronisation de l'état de vérification…",ld_sync:"Synchronisation…",ld_appdata:"Récupération des données initiales…",ld_rooms:"Récupération de la liste des salons…",ld_older:"Chargement des messages antérieurs…",ld_createroom:"Création du salon…",ld_deleteroom:"Suppression du salon…",ld_roomsettings:"Enregistrement des réglages du salon…",ld_report:"Envoi du signalement…",ld_signal:"Établissement de la connexion…",ld_userid:"Vérification de votre ID utilisateur…",ld_embed:"Vérification de l'intégration…",ld_aichat:"FoamSpark répond…",ld_aisession:"Préparation de FoamSpark…",ld_aistatus:"Vérification de l'état de FoamSpark…",ld_guard:"Exécution des contrôles de sécurité…",ld_guardhealth:"Vérification de l'état de sécurité…",ld_import:"Import des conversations passées…",ld_image:"Traitement de l'image…",ld_classify:"Classification de l'image…",ld_media:"Envoi du média…",boot_ready:"Préparation des fonctions de chat…",boot_connect:"Connexion au serveur de chat…",boot_connect_start:"Démarrage de la connexion chat…",boot_guard:"Préparation du modèle de sécurité de texte…",boot_guard_dl:"Téléchargement du modèle de sécurité de texte… {n}% (env. 133 Mo la première fois)",boot_guard_done:"Modèle de sécurité de texte prêt…",boot_guard_cloud:"Pas de modèle local — contrôles via Workers AI…",boot_appdata:"Récupération des données initiales…",boot_rooms:"Chargement des salons et publications… ({n}s)",boot_render:"Affichage des messages initiaux…",boot_syncprep:"Préparation de la synchronisation…",boot_rt:"Préparation de la connexion temps réel…",boot_roommsg:"Salon chargé — synchronisation des messages…",boot_syncstart:"Démarrage de la synchronisation serveur…",boot_syncrecv:"Données de synchronisation reçues…",boot_syncdone:"Synchronisation initiale terminée…",boot_fail_server:"Impossible de joindre le serveur de chat",boot_fail_conn:"Échec de la connexion"
}
};
const I18N_FM={"ja":{"copied":"コピーしました","copyFailed":"コピーできませんでした","userIdCopied":"ユーザーIDをコピーしました","latestUrlCopied":"最新URLをコピーしました","netBack":"インターネットにつながりました","netOffline":"オフラインになりました（復旧時に自動で送ります）","rainbowCharge":"充電中！レインボーモード発動！","playStartFailed":"再生を開始できませんでした","musicLibFailed":"音楽ライブラリを開けませんでした","trackPlayFailed":"音源を再生できませんでした","noPlayableTrack":"再生可能なトラックがありません","queueFull":"再生キューは最大500曲です","noTrackToAdd":"追加できる再生中の曲がありません","unhidden":"非表示を解除しました","noHiddenUsers":"非表示にしたユーザーはいません","historyLoadFailed":"過去の会話を読み込めませんでした","reportReasonRequired":"通報理由を選択してください","reportAccepted":"通報を受け付けました。管理者が内容を確認します","pendingKept":"送信を保留しました。自動で再送します","outboxRestored":"送信に失敗した内容を復元しました。確認して再送してください","restoreSwitchRoom":"このメッセージのルームに切り替えてから復元してください","replySet":"返信先を設定しました","defaultRoomLocked":"標準ルームの設定は変更できません","draftConflict":"入力欄に別の内容があります。先に送信するか、下書きへ保存してください","pendingSaveFailed":"送信待ちの保存に失敗しました。吹き出しから再送できます","pendingDeleted":"未送信のメッセージを削除しました","pollNeedQuestion":"質問と2つ以上の選択肢を入力してください","videoStillTooBig":"調整後もサイズ上限を超えました。もう少し短い動画をお試しください","ngSaved":"見ない言葉を保存しました","threatBlocked":"脅迫や強い攻撃表現は送信できません。表現を見直してください","pollNeedDeadline":"結果を締切後に公開する場合は、締切日時を指定してください","adminSrcFail":"管理者画面の接続先を取得できません。チャットを再読み込みしてから開いてください","adminIframeFail":"管理者画面のiframe接続を確認できません。表示されない場合は「別タブで開く」を使用してください","avatarVerified":"確認済みのプロフィール画像を設定しました","fallbackFetching":"直接読み込めないため、GAS経由で取得しています…","classifyPending":"画像分類は未完了ですが、目視確認後に添付できます","imageProcessing":"画像を調整し、顔のモザイク処理を行っています…（初回はモデル読み込みで時間がかかることがあります）","imageTooLarge":"画像は15MB以下にしてください","safetyCheckRequired":"画像の安全確認を完了してから送信してください","futureTimeRequired":"現在より後の日時を指定してください","genreSaved":"無視するジャンルを保存しました","searchWordRequired":"検索ワードを入力してください","embedInvalid":"有効な埋め込み（https:// の iframe または URL）を入力してください","checkingLatest":"最新の状態を確認しています…","updated":"更新しました","nothingToPost":"投稿する内容がありません","shareSelectRequired":"共有する内容を選んでください","contentRequired":"内容を入力してください","piiBlocked":"安全のため、メールアドレスや電話番号らしい文字列は送信できません","consentClosed":"同意表示を閉じました（設定から情報からいつでも確認できます）","imagesTooLarge":"各画像は15MB以下にしてください","oldMessageHidden":"古いメッセージのため表示範囲外です","videoPreparing":"動画を準備中…","videoAdjusting":"動画を自動調整中…（最大30秒・軽量化）","videoSent":"動画を送信しました","unsent":"取り消しました","pinSetFirst":"先に4桁の数字を設定してください","nameChangedTo":"名前を「{name}」に変えました","charCountOf":"文字数: {n}文字","clefStatusCount":"メッセージ数: {n} / Sarashina Guard: GAS経由","discardedCount":"{n}件を破棄しました","imagesCompressingCount":"{n}枚の画像を圧縮・チェック中…","videoP2pNoAck":"動画はP2P送信されましたが、受信確認がありません（接続先 {n} 台）。相手の接続状態を確認してください。","imagesAttachedCount":"{n}枚の画像を添付しました","libNoImages":"このルームにはまだ写真がありません","libNoLinks":"共有されたURLはありません","libNoCodes":"コードブロックはありません","libNoStars":"お気に入りに登録したものはありません","noScheduled":"登録中の予約・リマインダーはありません","noOutbox":"送信待ち・失敗保管はありません。","p2pReceiving":"P2P受信・保存確認中","p2pSendingVideo":"P2Pで動画を送信中…","guest":"ゲスト","loadingNow":"取得中…","endpointUpdated":"新しい接続先URLが登録されました","reminderTitle":"Foamia Chat リマインダー","today":"今日","yesterday":"昨日","issuingNow":"発行中…","openLinkTitle":"外部リンクの確認","openLinkBody":"このサイトを開きますか？\n{url}","openLinkOk":"開く","unsendTitle":"メッセージを取り消す","unsendBody":"このメッセージをみんなの前から消しますか？","unsendOk":"取り消す","delRoomTitle":"ルームを消す","delRoomBody":"「{name}」と中の会話を消しますか？","delRoomOk":"消す","roomStatsTitle":"このルームの状況","roomStatsBody":"メッセージ数: {msgs}件\n写真の数: {photos}枚\n今オンラインの人: {online}人\nP2P: {mode} / 接続 {conn}台 / {links}リンク{rtt}\n動画: P2Pのみ（保存なし）","unhideTitle":"非表示を解除","unhideBody":"この端末で非表示にしているすべてのユーザーを再表示しますか？","unhideOk":"解除する","faceBlurTitle":"顔のぼかしをオフにする","faceBlurBody":"オフにすると、写真の顔にモザイクがかからないまま送信されます。よろしいですか？","faceBlurOk":"オフにする","wipeTitle":"データを全部消す","wipeBody":"この端末に保存されている名前・メモ・設定などをすべて消しますか？","wipeOk":"すべて消す","roomsSub":"お気に入り登録。Ctrl + K でも開けます。","roomSearchPh":"ルームの名前で探す...","roomFilterAria":"ルームの表示","roomFilterAll":"すべて","roomFilterRecent":"最近使った順","membersSub":"このルームでオンラインの人と、表示名・公開ID・端末情報を確認できます。","toolTabTimer":"タイマー","toolTabMemo":"メモ帳","toolTabCalc":"電卓・くじ","toolTabSnippets":"定型文","toolTabNg":"見ない言葉","reportSub":"誹謗中傷、嫌がらせ、個人情報、脅迫、スパムなどを運営に知らせます。通報は管理者が確認します。虚偽の通報や嫌がらせ目的の通報はしないでください。","reportReasonLabel":"通報理由","reportReasonNone":"選択してください","reportOpt1":"誹謗中傷・嫌がらせ","reportOpt2":"個人情報の掲載","reportOpt3":"脅迫・危険な内容","reportOpt4":"なりすまし・スパム","reportOpt5":"性的・不適切な内容","reportOpt6":"その他","reportDetailsPh":"具体的な状況があれば入力してください","newRoomTitle":"新しいルーム","roomNameLabel":"ルームの名前","roomNamePh":"例：雑談ルーム","roomTopicLabel":"ルームの説明 (書かなくてもOK)","roomTopicPh":"例：だれでも気軽にお話しください","slowLabel":"連続投稿の間隔（連投しすぎを防ぐ）","slowOpt0":"制限なし","slowOpt1":"5秒に1回まで","slowOpt2":"15秒に1回まで","slowOpt3":"30秒に1回まで","slowOpt4":"1分に1回まで","profileAccountNote":"Foamia Accountは任意です。チャットの利用には登録不要で、アカウント管理は /accounts から利用できます。","userIdLabel":"あなたの公開ID（12桁）","publicIdDesc":"同じブラウザーのセッションで共通の公開IDです。問い合わせやユーザーの識別に使えます。パスワードではありません。端末データを消すと新しいIDになります。","profileNameLabel":"チャットで表示する名前","pollQuestionPh":"例：今日のランチはどこにする？","statusLabel":"今の状態（みんなからどう見えるか）","statusOnline":"オンライン（会話できます）","statusAway":"離席中（席を外しています）","statusBusy":"取り込み中（忙しいです）","statusStealth":"オンラインを隠す（一覧に載せない）","statusMsgLabel":"ひとことメモ（みんなに見えます）","statusMsgPh":"例：作業中 / 雑談OK","chooseAvatar":"画像を選ぶ","resetAvatar":"初期に戻す","saveBtn":"保存する","pollQuestionLabel":"質問","pollOptionsLabel":"選択肢（改行で2〜16個まで）","pollDeadlineLabel":"締切（任意）","pollMulti":"複数選択を許可","pollHideResults":"締切まで結果を非表示","pollAnonymous":"匿名投票","postBtn":"投稿する","schedTypeLabel":"種別","schedTypeSend":"メッセージを予約送信","schedTypeRemind":"自分へのリマインダー","schedTimeLabel":"日時（ローカル時刻）","schedContentPh":"送信または通知したい内容","schedSubmit":"登録する","sketchThin":"細め","sketchNormal":"ふつう","sketchBold":"太め","sketchUndo":"1つ戻す","sketchClear":"全部消す","sketchAttach":"添付する","embPaste":"入力欄に貼り付ける","embSourceSite":"元サイト","embConnCheck":"接続確認","embOpenNewTab":"別タブで開く","lockTitle":"Foamia Chat ロック中","lockPinAria":"4桁の暗証番号","lightboxAlt":"拡大画像","lightboxRotate":"回転する","imgRevRetry":"端末内で再試行","imgRevAgree":"画像を目視で確認しました。不適切な性的表現・暴力・差別・嫌がらせ・個人情報が含まれておらず、人物が写っている場合は投稿の許可を得ています。","imgRevFaceFallback":"顔の自動検出が利用できなかったことを理解しました。顔が写っていないか、必要なぼかしを自分で行った画像であることを確認しました。","imgRevPreviewAlt":"投稿前に確認する画像","for314Aria":"for314.com 表示領域","adminFrameTitle":"Foamia Chat 管理者画面","scheduledSent":"予約メッセージを送信しました","imgFormatLong":"JPEG・PNG・WebP・GIF・BMP・HEIC・AVIF・SVG・TIFFなどの画像を選択してください（対応形式は自動で変換します）","codeCopied":"コードをコピーしました","unstarred":"お気に入りから外しました","starred":"お気に入りに登録しました","roomGoneBackDefault":"このルームは削除されたか存在しないため、デフォルトへ戻ります","bulkSavePartial":"一括保存できない投稿があります。失敗保管から復元できます","pendingSendFailed":"保留中のメッセージを送れませんでした。吹き出しから再送・復元できます","unstarredRoom":"お気に入りから解除しました","starredRoom":"お気に入りルームに登録しました","queuedOffline":"オフラインのため送信待ちにしました。接続復旧時に自動送信します","timerDone":"タイマーの時間になりました！","for314Down":"/for314 は現在停止中です","teamUsage":"使い方: /team 2 A B C D","teamTooFew":"人数がチーム数より少ないです","splitUsage":"使い方: /split 5000 3","countdownUsage":"使い方: /countdown 2026-12-25 クリスマス","pomodoroStarted":"ポモドーロ（25分）を開始しました","sketchImgFailed":"イラスト画像を作成できませんでした","iframePasteRequired":"<iframe ...> のコードを貼り付けてください","imgFormatShort":"JPEG・PNG・WebP・GIF・BMP・HEIC・AVIF・SVG・TIFFなどの画像を選択してください","videoCompressUnsupported":"このブラウザは動画の自動圧縮に対応していません（2.5MB・30秒以内の動画を選んでください）","furtherShrinking":"さらに軽量化しています…","roomOwnerOnly":"このルームを変更できるのは作成者だけです","roomNameBlocked":"不適切なルーム名・説明のため作成・更新できません","roomCreated":"ルームを作りました","roomNameRequired":"ルーム名を入力してください","userIdNotReady":"ユーザーIDをまだ取得できていません","avatarChecking":"プロフィール画像をチェックしています…","profileSaved":"プロフィールを保存しました","secureCtxRequired":"このブラウザーでは安全なセッションを作成できません。HTTPS対応の最新ブラウザーで開いてください","inviteCopied":"ルーム招待リンクをコピーしました","wgSensitivityChanged":"Whale-Guard 感度を変更しました","sleepStopped":"スリープタイマーにより再生を停止しました","trackUrlRejected":"この音源URLはキューに追加できません","queued":"キューに追加しました","chatUnavailable":"チャット機能が利用できません","postedToChat":"チャットへ投稿しました","noRecentUsers":"過去2時間以内にこのルームを訪れたユーザーはいません","checkingViaGas":"GAS経由で確認中…","aiInaccurate":"FoamSpark は不正確な情報を表示することがあります。","iframeFallbackOpen":"iframeが表示できない場合は別タブで開く","createRoomBtn":"作成する","resultsCount":"{n}件","avgRtt":"平均応答","aiBusyNote":"ただいまAIが混み合っています。しばらく待ってから再度お試しください。","aiHistoryEmpty":"履歴はまだありません","aiHistoryCleared":"履歴を消去しました","aiCooldownTitle":"利用制限中です。約{sec}秒後に送信できます。"},"en":{"copied":"Copied","copyFailed":"Couldn't copy","userIdCopied":"User ID copied","latestUrlCopied":"Latest URL copied","netBack":"Back online","netOffline":"You're offline (messages will send automatically when reconnected)","rainbowCharge":"Charging! Rainbow mode!","playStartFailed":"Couldn't start playback","musicLibFailed":"Couldn't open the music library","trackPlayFailed":"Couldn't play the audio","noPlayableTrack":"No playable tracks","queueFull":"The play queue holds up to 500 songs","noTrackToAdd":"No currently playing song to add","unhidden":"Hidden users unhidden","noHiddenUsers":"No hidden users","historyLoadFailed":"Couldn't load older messages","reportReasonRequired":"Choose a reason for the report","reportAccepted":"Report received. An admin will review it.","pendingKept":"Sending postponed. It will retry automatically.","outboxRestored":"Unsent content restored. Review and resend it.","restoreSwitchRoom":"Switch to this message's room first, then restore it","replySet":"Reply target set","defaultRoomLocked":"Default rooms can't be edited","draftConflict":"The input box has different content. Send it first or save it as a draft.","pendingSaveFailed":"Couldn't save the pending message. You can resend it from its bubble.","pendingDeleted":"Unsent message deleted","pollNeedQuestion":"Enter a question and at least 2 options","videoStillTooBig":"Still over the size limit after adjusting. Try a shorter video.","ngSaved":"Hidden words saved","threatBlocked":"Threatening or strongly abusive language can't be sent. Please rephrase it.","pollNeedDeadline":"Set a deadline to hide results until it passes","adminSrcFail":"Couldn't get the admin console URL. Reload the chat and try again.","adminIframeFail":"Couldn't verify the admin console iframe. If nothing appears, use \"Open in new tab\".","avatarVerified":"Verified profile image set","fallbackFetching":"Can't load directly — fetching via GAS…","classifyPending":"Image classification isn't finished, but you can attach it after reviewing it yourself.","imageProcessing":"Adjusting the image and blurring faces… (first run may take a while while the model loads)","imageTooLarge":"Images must be 15 MB or smaller","safetyCheckRequired":"Complete the image safety check before sending","futureTimeRequired":"Pick a date and time in the future","genreSaved":"Ignored genres saved","searchWordRequired":"Enter a search term","embedInvalid":"Enter a valid embed (an https:// iframe or URL)","checkingLatest":"Checking for the latest updates…","updated":"Updated","nothingToPost":"Nothing to post","shareSelectRequired":"Choose what to share","contentRequired":"Enter some content","piiBlocked":"For safety, text that looks like an email address or phone number can't be sent.","consentClosed":"Consent notice closed (you can review it anytime under Settings → Info)","imagesTooLarge":"Each image must be 15 MB or smaller","oldMessageHidden":"This message is outside the visible range due to its age","videoPreparing":"Preparing the video…","videoAdjusting":"Auto-adjusting the video… (up to 30s, size optimized)","videoSent":"Video sent","unsent":"Message unsent","pinSetFirst":"Set the 4-digit code first","nameChangedTo":"Name changed to \"{name}\"","charCountOf":"Characters: {n}","clefStatusCount":"Messages: {n} / Sarashina Guard: via GAS","discardedCount":"Discarded {n} item(s)","imagesCompressingCount":"Compressing and checking {n} image(s)…","videoP2pNoAck":"The video was sent via P2P but no delivery confirmation was received ({n} peer(s)). Check whether the recipients are connected.","imagesAttachedCount":"Attached {n} image(s)","libNoImages":"No photos in this room yet","libNoLinks":"No shared URLs","libNoCodes":"No code blocks","libNoStars":"Nothing starred yet","noScheduled":"No scheduled posts or reminders","noOutbox":"No pending or failed messages.","p2pReceiving":"Receiving via P2P — verifying it was saved","p2pSendingVideo":"Sending the video via P2P…","guest":"Guest","loadingNow":"Loading…","endpointUpdated":"A new endpoint URL has been registered","reminderTitle":"Foamia Chat reminder","today":"Today","yesterday":"Yesterday","issuingNow":"Issuing…","openLinkTitle":"Open external link","openLinkBody":"Open this site?\n{url}","openLinkOk":"Open","unsendTitle":"Unsend message","unsendBody":"Remove this message from everyone's view?","unsendOk":"Unsend","delRoomTitle":"Delete room","delRoomBody":"Delete \"{name}\" and all of its messages?","delRoomOk":"Delete","roomStatsTitle":"Room statistics","roomStatsBody":"Messages: {msgs}\nPhotos: {photos}\nOnline now: {online}\nP2P: {mode} / {conn} connected / {links} links{rtt}\nVideo: P2P only (not saved)","unhideTitle":"Unhide users","unhideBody":"Show again all users hidden on this device?","unhideOk":"Unhide","faceBlurTitle":"Turn off face blur","faceBlurBody":"If turned off, faces in photos will be sent without mosaic. Are you sure?","faceBlurOk":"Turn off","wipeTitle":"Erase all local data","wipeBody":"Erase the name, memos, settings and other data saved on this device?","wipeOk":"Erase all","roomsSub":"Starred rooms. Also opens with Ctrl + K.","roomSearchPh":"Search rooms by name...","roomFilterAria":"Room filter","roomFilterAll":"All","roomFilterRecent":"Recent","membersSub":"Shows who is currently online in this room, with available profile and device details.","toolTabTimer":"Timer","toolTabMemo":"Memo","toolTabCalc":"Calculator & Lottery","toolTabSnippets":"Templates","toolTabNg":"Hidden words","reportSub":"Tell the operators about harassment, personal information, threats, spam, etc. Admins review reports. Don't file false or harassing reports.","reportReasonLabel":"Reason","reportReasonNone":"Choose...","reportOpt1":"Harassment / defamation","reportOpt2":"Personal information posted","reportOpt3":"Threats / dangerous content","reportOpt4":"Impersonation / spam","reportOpt5":"Sexual / inappropriate content","reportOpt6":"Other","reportDetailsPh":"Add details if you can (optional)","newRoomTitle":"New room","roomNameLabel":"Room name","roomNamePh":"e.g. Lounge room","roomTopicLabel":"Room description (optional)","roomTopicPh":"e.g. Everyone is welcome to chat","slowLabel":"Posting interval (limits rapid-fire posts)","slowOpt0":"No limit","slowOpt1":"Once per 5 seconds","slowOpt2":"Once per 15 seconds","slowOpt3":"Once per 30 seconds","slowOpt4":"Once per minute","profileAccountNote":"Foamia Account is optional. Chat requires no registration; account management is available at /accounts.","userIdLabel":"Your public ID (12 digits)","publicIdDesc":"A public ID shared across sessions in this browser. Useful for reports and identifying users. It is not a password and changes if you erase device data.","profileNameLabel":"Display name","pollQuestionPh":"e.g. Where shall we have lunch?","statusLabel":"Current status (how others see you)","statusOnline":"Online (ready to chat)","statusAway":"Away (stepped out)","statusBusy":"Busy (occupied)","statusStealth":"Hide online status (not listed)","statusMsgLabel":"One-line note (visible to everyone)","statusMsgPh":"e.g. Working / open to chat","chooseAvatar":"Choose image","resetAvatar":"Reset to default","saveBtn":"Save","pollQuestionLabel":"Question","pollOptionsLabel":"Options (2–16, one per line)","pollDeadlineLabel":"Deadline (optional)","pollMulti":"Allow multiple choices","pollHideResults":"Hide results until the deadline","pollAnonymous":"Anonymous poll","postBtn":"Post","schedTypeLabel":"Type","schedTypeSend":"Schedule a message","schedTypeRemind":"Reminder for myself","schedTimeLabel":"Date & time (local)","schedContentPh":"What to send or notify","schedSubmit":"Register","sketchThin":"Thin","sketchNormal":"Normal","sketchBold":"Bold","sketchUndo":"Undo one","sketchClear":"Clear all","sketchAttach":"Attach","embPaste":"Paste into the input box","embSourceSite":"Original site","embConnCheck":"Connection check","embOpenNewTab":"Open in new tab","lockTitle":"Foamia Chat locked","lockPinAria":"4-digit PIN","lightboxAlt":"Enlarged image","lightboxRotate":"Rotate","imgRevRetry":"Retry image classification","imgRevAgree":"I have visually reviewed this image. It contains no inappropriate sexual content, violence, discrimination, harassment, or personal information, and any identifiable person has given permission.","imgRevFaceFallback":"I understand automatic face detection was unavailable. I confirm there are no faces, or I have applied the necessary blurring myself.","imgRevPreviewAlt":"Image to review before posting","for314Aria":"for314.com display area","adminFrameTitle":"Foamia Chat admin console","scheduledSent":"Scheduled message sent","imgFormatLong":"Choose a JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF, SVG, TIFF or similar image (supported formats are converted automatically).","codeCopied":"Code copied","unstarred":"Removed from favorites","starred":"Added to favorites","roomGoneBackDefault":"This room was deleted or doesn't exist — returning to the default room.","bulkSavePartial":"Some posts couldn't be saved. You can restore them from the failed-send box.","pendingSendFailed":"A pending message couldn't be sent. Resend or restore it from its bubble.","unstarredRoom":"Removed from favorite rooms","starredRoom":"Added to favorite rooms","queuedOffline":"Offline — message queued. It will send automatically when you're back online.","timerDone":"Time's up!","for314Down":"/for314 is currently unavailable","teamUsage":"Usage: /team 2 A B C D","teamTooFew":"Fewer people than teams","splitUsage":"Usage: /split 5000 3","countdownUsage":"Usage: /countdown 2026-12-25 label","pomodoroStarted":"Pomodoro (25 min) started","sketchImgFailed":"Couldn't create the sketch image","iframePasteRequired":"Paste an <iframe ...> code","imgFormatShort":"Choose a JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF, SVG, TIFF or similar image","videoCompressUnsupported":"This browser can't auto-compress video (choose one under 2.5 MB and 30 seconds)","furtherShrinking":"Compressing further…","roomOwnerOnly":"Only the room creator can edit this room","roomNameBlocked":"Room name or description was rejected as inappropriate","roomCreated":"Room created","roomNameRequired":"Enter a room name","userIdNotReady":"Your user ID isn't ready yet","avatarChecking":"Checking the profile image…","profileSaved":"Profile saved","secureCtxRequired":"This browser can't create a secure session. Open the chat in an up-to-date HTTPS-capable browser.","inviteCopied":"Invite link copied","wgSensitivityChanged":"Whale-Guard sensitivity changed","sleepStopped":"Playback stopped by the sleep timer","trackUrlRejected":"This audio URL can't be added to the queue","queued":"Added to the queue","chatUnavailable":"Chat is unavailable","postedToChat":"Posted to the chat","noRecentUsers":"No users have visited this room in the last 2 hours","checkingViaGas":"Verifying via GAS…","aiInaccurate":"FoamSpark may show inaccurate information.","iframeFallbackOpen":"If the iframe doesn't render, open it in a new tab","createRoomBtn":"Create","resultsCount":"{n} result(s)","avgRtt":"avg response","aiBusyNote":"The AI is busy right now. Please try again in a little while.","aiHistoryEmpty":"No history yet","aiHistoryCleared":"History cleared","aiCooldownTitle":"Rate limited. You can send again in about {sec} seconds."},"zh":{"copied":"已复制","copyFailed":"无法复制","userIdCopied":"已复制用户ID","latestUrlCopied":"已复制最新URL","netBack":"已恢复网络连接","netOffline":"已离线（恢复后将自动发送）","rainbowCharge":"充电中！彩虹模式启动！","playStartFailed":"无法开始播放","musicLibFailed":"无法打开音乐库","trackPlayFailed":"无法播放音源","noPlayableTrack":"没有可播放的曲目","queueFull":"播放队列最多500首","noTrackToAdd":"没有可添加的正在播放的曲目","unhidden":"已解除隐藏","noHiddenUsers":"没有隐藏的用户","historyLoadFailed":"无法加载过去的会话","reportReasonRequired":"请选择举报理由","reportAccepted":"已受理举报。管理员将确认内容。","pendingKept":"已暂缓发送。将自动重试。","outboxRestored":"已恢复发送失败的内容。请确认后重新发送。","restoreSwitchRoom":"请先切换到该消息所在的房间再恢复","replySet":"已设置回复对象","defaultRoomLocked":"无法更改标准房间","draftConflict":"输入栏中有其他内容。请先发送或保存为草稿。","pendingSaveFailed":"待发送内容保存失败。可从气泡重新发送。","pendingDeleted":"已删除未发送的消息","pollNeedQuestion":"请输入问题和2个以上选项","videoStillTooBig":"调整后仍超过大小上限。请尝试更短的视频。","ngSaved":"已保存屏蔽词","threatBlocked":"威胁或强烈攻击性表述无法发送。请修改表述。","pollNeedDeadline":"若要在截止后公开结果，请指定截止日期时间","adminSrcFail":"无法获取管理画面的连接地址。请重新加载聊天后再打开。","adminIframeFail":"无法确认管理画面的iframe连接。若未显示，请使用“在新标签页打开”。","avatarVerified":"已设置已确认的头像","fallbackFetching":"无法直接读取，正在通过GAS获取…","classifyPending":"图像分类未完成，但目视确认后仍可附加。","imageProcessing":"正在调整图像并进行面部马赛克处理…（首次运行需加载模型，可能耗时）","imageTooLarge":"图片需在15MB以下","safetyCheckRequired":"请先完成图像安全确认再发送","futureTimeRequired":"请指定晚于当前的时间","genreSaved":"已保存忽略的类型","searchWordRequired":"请输入搜索词","embedInvalid":"请输入有效的嵌入内容（https:// 的 iframe 或 URL）","checkingLatest":"正在检查最新状态…","updated":"已更新","nothingToPost":"没有要发布的内容","shareSelectRequired":"请选择要分享的内容","contentRequired":"请输入内容","piiBlocked":"出于安全考虑，疑似邮箱地址或电话号码的字符串无法发送。","consentClosed":"已关闭同意提示（可随时在设置的“信息”页确认）","imagesTooLarge":"每张图片需在15MB以下","oldMessageHidden":"因消息较旧，已超出显示范围","videoPreparing":"正在准备视频…","videoAdjusting":"正在自动调整视频…（最长30秒并压缩）","videoSent":"视频已发送","unsent":"已取消发送","pinSetFirst":"请先设置4位数字","nameChangedTo":"已将名称改为“{name}”","charCountOf":"字符数：{n}","clefStatusCount":"消息数：{n} / Sarashina Guard：经GAS","discardedCount":"已丢弃{n}件","imagesCompressingCount":"正在压缩并检查{n}张图片…","videoP2pNoAck":"视频已通过P2P发送，但未收到接收确认（连接{n}台）。请确认对方的连接状态。","imagesAttachedCount":"已附加{n}张图片","libNoImages":"这个房间还没有照片","libNoLinks":"没有共享的URL","libNoCodes":"没有代码块","libNoStars":"还没有收藏任何内容","noScheduled":"没有登记的预约或提醒","noOutbox":"没有待发送或失败保管的内容。","p2pReceiving":"P2P接收中·确认保存中","p2pSendingVideo":"正在通过P2P发送视频…","guest":"访客","loadingNow":"获取中…","endpointUpdated":"已登记新的连接地址","reminderTitle":"Foamia Chat 提醒","today":"今天","yesterday":"昨天","issuingNow":"生成中…","openLinkTitle":"确认打开外部链接","openLinkBody":"要打开这个网站吗？\n{url}","openLinkOk":"打开","unsendTitle":"取消发送消息","unsendBody":"要从所有人面前删除这条消息吗？","unsendOk":"取消发送","delRoomTitle":"删除房间","delRoomBody":"要删除“{name}”及其中全部对话吗？","delRoomOk":"删除","roomStatsTitle":"房间概况","roomStatsBody":"消息数：{msgs}\n照片数：{photos}\n当前在线：{online}人\nP2P：{mode} / 已连接 {conn}台 / {links}条链路{rtt}\n视频：仅P2P（不保存）","unhideTitle":"解除隐藏","unhideBody":"要重新显示本设备上隐藏的所有用户吗？","unhideOk":"解除隐藏","faceBlurTitle":"关闭面部模糊","faceBlurBody":"关闭后，照片中的面部将以无马赛克状态发送。确定吗？","faceBlurOk":"关闭","wipeTitle":"清除全部本地数据","wipeBody":"要清除本设备上保存的名称、备忘、设置等全部数据吗？","wipeOk":"全部清除","roomsSub":"已收藏的房间。也可用 Ctrl + K 打开。","roomSearchPh":"按房间名搜索...","roomFilterAria":"房间显示","roomFilterAll":"全部","roomFilterRecent":"最近使用","membersSub":"可以看到现在打开本站的人及其所在房间。","toolTabTimer":"计时器","toolTabMemo":"备忘录","toolTabCalc":"计算器·抽签","toolTabSnippets":"常用语","toolTabNg":"屏蔽词","reportSub":"向运营方举报骚扰、个人信息、威胁、垃圾信息等问题。举报由管理员确认。请勿进行虚假或骚扰性举报。","reportReasonLabel":"举报理由","reportReasonNone":"请选择...","reportOpt1":"诽谤中伤·骚扰","reportOpt2":"发布个人信息","reportOpt3":"威胁·危险内容","reportOpt4":"冒充·垃圾信息","reportOpt5":"性或不当内容","reportOpt6":"其他","reportDetailsPh":"如有具体情况请填写（可选）","newRoomTitle":"新建房间","roomNameLabel":"房间名称","roomNamePh":"例：闲聊房间","roomTopicLabel":"房间说明（可不填）","roomTopicPh":"例：谁都可以轻松聊天的房间","slowLabel":"发帖间隔（防止刷屏）","slowOpt0":"不限速","slowOpt1":"每5秒1条","slowOpt2":"每15秒1条","slowOpt3":"每30秒1条","slowOpt4":"每分钟1条","profileAccountNote":"Foamia Account 为可选功能。聊天无需注册；账户管理请访问 /accounts。","userIdLabel":"你的公开ID（12位）","publicIdDesc":"同一浏览器会话共用的公开ID。可用于咨询与用户识别。并非密码。清除设备数据后会生成新ID。","profileNameLabel":"聊天中显示的名称","pollQuestionPh":"例：今天中午吃什么？","statusLabel":"当前状态（他人看到的样子）","statusOnline":"在线（可以聊天）","statusAway":"离席（暂时离开）","statusBusy":"忙碌（正在忙）","statusStealth":"隐藏在线状态（不出现在列表）","statusMsgLabel":"一句话备忘（对所有人可见）","statusMsgPh":"例：工作中 / 可以闲聊","chooseAvatar":"选择图片","resetAvatar":"恢复默认","saveBtn":"保存","pollQuestionLabel":"问题","pollOptionsLabel":"选项（换行输入2～16个）","pollDeadlineLabel":"截止时间（可选）","pollMulti":"允许多选","pollHideResults":"截止前隐藏结果","pollAnonymous":"匿名投票","postBtn":"发布","schedTypeLabel":"类型","schedTypeSend":"预约发送消息","schedTypeRemind":"给自己的提醒","schedTimeLabel":"日期时间（本地时间）","schedContentPh":"要发送或通知的内容","schedSubmit":"登记","sketchThin":"细","sketchNormal":"普通","sketchBold":"粗","sketchUndo":"撤销一步","sketchClear":"全部清除","sketchAttach":"附加","embPaste":"粘贴到输入栏","embSourceSite":"来源网站","embConnCheck":"连接确认","embOpenNewTab":"在新标签页打开","lockTitle":"Foamia Chat 已锁定","lockPinAria":"4位PIN码","lightboxAlt":"放大图片","lightboxRotate":"旋转","imgRevRetry":"重试图像分类","imgRevAgree":"我已目视确认此图片：不含不当性表达、暴力、歧视、骚扰或个人信息；如含人物，已取得发布许可。","imgRevFaceFallback":"我已了解自动面部检测不可用。我确认图中没有面部，或已自行完成必要的模糊处理。","imgRevPreviewAlt":"发布前确认的图片","for314Aria":"for314.com 显示区","adminFrameTitle":"Foamia Chat 管理画面","scheduledSent":"预约消息已发送","imgFormatLong":"请选择JPEG、PNG、WebP、GIF、BMP、HEIC、AVIF、SVG格式图片（HEIC、AVIF、SVG会自动转换）。","codeCopied":"已复制代码","unstarred":"已取消收藏","starred":"已添加收藏","roomGoneBackDefault":"该房间已被删除或不存在，将返回默认房间。","bulkSavePartial":"部分消息无法保存。可从失败保管中恢复。","pendingSendFailed":"待发送消息发送失败。可从气泡中重发或恢复。","unstarredRoom":"已从收藏房间移除","starredRoom":"已收藏该房间","queuedOffline":"当前离线，消息已排队。恢复连接后自动发送。","timerDone":"时间到！","for314Down":"/for314 当前停止服务","teamUsage":"用法：/team 2 A B C D","teamTooFew":"人数少于队伍数","splitUsage":"用法：/split 5000 3","countdownUsage":"用法：/countdown 2026-12-25 名称","pomodoroStarted":"番茄钟（25分钟）已开始","sketchImgFailed":"无法生成涂鸦图片","iframePasteRequired":"请粘贴 <iframe ...> 代码","imgFormatShort":"请选择JPEG、PNG、WebP、GIF、BMP、HEIC、AVIF、SVG格式图片","videoCompressUnsupported":"此浏览器不支持视频自动压缩（请选择2.5MB以内、30秒以内的视频）","furtherShrinking":"正在进一步压缩…","roomOwnerOnly":"只有房间创建者可以修改此房间","roomNameBlocked":"房间名或说明包含不当内容，无法创建或更新","roomCreated":"房间已创建","roomNameRequired":"请输入房间名","userIdNotReady":"尚未取得用户ID","avatarChecking":"正在检查头像…","profileSaved":"个人资料已保存","secureCtxRequired":"此浏览器无法创建安全会话。请使用支持HTTPS的最新浏览器打开。","inviteCopied":"已复制房间邀请链接","wgSensitivityChanged":"已更改Whale-Guard灵敏度","sleepStopped":"睡眠定时器已停止播放","trackUrlRejected":"此音源URL无法加入队列","queued":"已加入队列","chatUnavailable":"聊天功能不可用","postedToChat":"已发布到聊天","noRecentUsers":"过去2小时内没有用户访问此房间","checkingViaGas":"正在通过GAS确认…","aiInaccurate":"FoamSpark 可能显示不准确的信息。","iframeFallbackOpen":"若iframe无法显示，请在新标签页打开","createRoomBtn":"创建","resultsCount":"{n}件","avgRtt":"平均响应","aiBusyNote":"AI现在很忙，请稍后再试。","aiHistoryEmpty":"暂无历史记录","aiHistoryCleared":"已清除历史记录","aiCooldownTitle":"受到频率限制，约{sec}秒后可以再次发送。"},"zh-TW":{"copied":"已複製","copyFailed":"無法複製","userIdCopied":"已複製使用者ID","latestUrlCopied":"已複製最新連結","netBack":"已恢復網路連線","netOffline":"已離線（恢復後將自動傳送）","rainbowCharge":"充電中！彩虹模式啟動！","playStartFailed":"無法開始播放","musicLibFailed":"無法開啟音樂資料庫","trackPlayFailed":"無法播放音源","noPlayableTrack":"沒有可播放的曲目","queueFull":"播放佇列最多500首","noTrackToAdd":"沒有可加入的正在播放曲目","unhidden":"已解除隱藏","noHiddenUsers":"沒有隱藏的使用者","historyLoadFailed":"無法載入過去的對話","reportReasonRequired":"請選擇檢舉理由","reportAccepted":"已受理檢舉。管理員將確認內容。","pendingKept":"已暫緩傳送。將自動重試。","outboxRestored":"已還原傳送失敗的內容。請確認後重新傳送。","restoreSwitchRoom":"請先切換到該訊息所在的房間再還原","replySet":"已設定回覆對象","defaultRoomLocked":"無法變更標準房間","draftConflict":"輸入欄中有其他內容。請先傳送或儲存為草稿。","pendingSaveFailed":"待傳送內容儲存失敗。可從氣泡重新傳送。","pendingDeleted":"已刪除未傳送的訊息","pollNeedQuestion":"請輸入問題和2個以上選項","videoStillTooBig":"調整後仍超過大小上限。請嘗試更短的影片。","ngSaved":"已儲存屏蔽詞","threatBlocked":"威脅或強烈攻擊性字句無法傳送。請修改字句。","pollNeedDeadline":"若要在截止後公開結果，請指定截止日期時間","adminSrcFail":"無法取得管理介面的連接位址。請重新載入聊天後再開啟。","adminIframeFail":"無法確認管理介面的iframe連接。若未顯示，請使用「在新分頁開啟」。","avatarVerified":"已設定已確認的頭像","fallbackFetching":"無法直接讀取，正在透過GAS取得…","classifyPending":"圖片分類未完成，但目視確認後仍可附加。","imageProcessing":"正在調整圖片並進行臉部馬賽克處理…（首次執行需載入模型，可能耗時）","imageTooLarge":"圖片需在15MB以下","safetyCheckRequired":"請先完成圖片安全確認再傳送","futureTimeRequired":"請指定晚於目前的時間","genreSaved":"已儲存忽略的類型","searchWordRequired":"請輸入搜尋詞","embedInvalid":"請輸入有效的嵌入內容（https:// 的 iframe 或 URL）","checkingLatest":"正在檢查最新狀態…","updated":"已更新","nothingToPost":"沒有要發佈的內容","shareSelectRequired":"請選擇要分享的內容","contentRequired":"請輸入內容","piiBlocked":"基於安全考量，疑似電子郵件或電話號碼的字串無法傳送。","consentClosed":"已關閉同意提示（可隨時在設定的「資訊」頁確認）","imagesTooLarge":"每張圖片需在15MB以下","oldMessageHidden":"因訊息較舊，已超出顯示範圍","videoPreparing":"正在準備影片…","videoAdjusting":"正在自動調整影片…（最長30秒並壓縮）","videoSent":"影片已傳送","unsent":"已取消傳送","pinSetFirst":"請先設定4位數字","nameChangedTo":"已將名稱改為「{name}」","charCountOf":"字元數：{n}","clefStatusCount":"訊息數：{n} / Sarashina Guard：經GAS","discardedCount":"已丟棄{n}件","imagesCompressingCount":"正在壓縮並檢查{n}張圖片…","videoP2pNoAck":"影片已透過P2P傳送，但未收到接收確認（連接{n}台）。請確認對方的連線狀態。","imagesAttachedCount":"已附加{n}張圖片","libNoImages":"這個房間還沒有照片","libNoLinks":"沒有共享的連結","libNoCodes":"沒有程式碼區塊","libNoStars":"還沒有收藏任何內容","noScheduled":"沒有登記的預約或提醒","noOutbox":"沒有待傳送或失敗保管的內容。","p2pReceiving":"P2P接收中·確認保存中","p2pSendingVideo":"正在透過P2P傳送影片…","guest":"訪客","loadingNow":"取得中…","endpointUpdated":"已登記新的連接位址","reminderTitle":"Foamia Chat 提醒","today":"今天","yesterday":"昨天","issuingNow":"發行中…","openLinkTitle":"確認開啟外部連結","openLinkBody":"要開啟這個網站嗎？\n{url}","openLinkOk":"開啟","unsendTitle":"取消傳送訊息","unsendBody":"要從所有人面前刪除這則訊息嗎？","unsendOk":"取消傳送","delRoomTitle":"刪除房間","delRoomBody":"要刪除「{name}」及其中全部對話嗎？","delRoomOk":"刪除","roomStatsTitle":"房間概況","roomStatsBody":"訊息數：{msgs}\n照片數：{photos}\n目前在線：{online}人\nP2P：{mode} / 已連接 {conn}台 / {links}條連結{rtt}\n影片：僅P2P（不保存）","unhideTitle":"解除隱藏","unhideBody":"要重新顯示本裝置上隱藏的所有使用者嗎？","unhideOk":"解除隱藏","faceBlurTitle":"關閉臉部模糊","faceBlurBody":"關閉後，照片中的臉部將以無馬賽克狀態傳送。確定嗎？","faceBlurOk":"關閉","wipeTitle":"清除全部本機資料","wipeBody":"要清除本裝置上儲存的名稱、備忘、設定等全部資料嗎？","wipeOk":"全部清除","roomsSub":"已收藏的房間。也可用 Ctrl + K 開啟。","roomSearchPh":"以房間名稱搜尋...","roomFilterAria":"房間顯示","roomFilterAll":"全部","roomFilterRecent":"最近使用","membersSub":"可以看到現在開啟本站的人及其所在房間。","toolTabTimer":"計時器","toolTabMemo":"備忘錄","toolTabCalc":"計算器·抽籤","toolTabSnippets":"常用語","toolTabNg":"屏蔽詞","reportSub":"向營運方檢舉騷擾、個人資訊、威脅、垃圾訊息等問題。檢舉由管理員確認。請勿進行虛假或騷擾性檢舉。","reportReasonLabel":"檢舉理由","reportReasonNone":"請選擇...","reportOpt1":"誹謗中傷·騷擾","reportOpt2":"張貼個人資訊","reportOpt3":"威脅·危險內容","reportOpt4":"冒用·垃圾訊息","reportOpt5":"性或不當內容","reportOpt6":"其他","reportDetailsPh":"如有具體情況請填寫（可選）","newRoomTitle":"建立新房間","roomNameLabel":"房間名稱","roomNamePh":"例：閒聊房間","roomTopicLabel":"房間說明（可不填）","roomTopicPh":"例：誰都可以輕鬆聊天的房間","slowLabel":"發文間隔（防止洗版）","slowOpt0":"不限速","slowOpt1":"每5秒1則","slowOpt2":"每15秒1則","slowOpt3":"每30秒1則","slowOpt4":"每分鐘1則","profileAccountNote":"Foamia Account 為選用功能。聊天無需註冊；帳號管理請前往 /accounts。","userIdLabel":"你的公開ID（12位）","publicIdDesc":"同一瀏覽器工作階段共用的公開ID。可用於諮詢與使用者識別。並非密碼。清除裝置資料後會產生新ID。","profileNameLabel":"聊天中顯示的名稱","pollQuestionPh":"例：今天中午吃什麼？","statusLabel":"目前狀態（他人看到的樣子）","statusOnline":"線上（可以聊天）","statusAway":"離席（暫時離開）","statusBusy":"忙碌（正在忙）","statusStealth":"隱藏線上狀態（不出現在列表）","statusMsgLabel":"一句話備忘（對所有人可見）","statusMsgPh":"例：工作中 / 可以閒聊","chooseAvatar":"選擇圖片","resetAvatar":"還原預設","saveBtn":"儲存","pollQuestionLabel":"問題","pollOptionsLabel":"選項（換行輸入2～16個）","pollDeadlineLabel":"截止時間（可選）","pollMulti":"允許多選","pollHideResults":"截止前隱藏結果","pollAnonymous":"匿名投票","postBtn":"發佈","schedTypeLabel":"類型","schedTypeSend":"預約傳送訊息","schedTypeRemind":"給自己的提醒","schedTimeLabel":"日期時間（本地時間）","schedContentPh":"要傳送或通知的內容","schedSubmit":"登記","sketchThin":"細","sketchNormal":"普通","sketchBold":"粗","sketchUndo":"撤銷一步","sketchClear":"全部清除","sketchAttach":"附加","embPaste":"貼到輸入欄","embSourceSite":"來源網站","embConnCheck":"連接確認","embOpenNewTab":"在新分頁開啟","lockTitle":"Foamia Chat 已鎖定","lockPinAria":"4位PIN碼","lightboxAlt":"放大圖片","lightboxRotate":"旋轉","imgRevRetry":"重試圖片分類","imgRevAgree":"我已目視確認此圖片：不含不當性表達、暴力、歧視、騷擾或個人資訊；如含人物，已取得發佈許可。","imgRevFaceFallback":"我已瞭解自動臉部偵測無法使用。我確認圖中沒有臉部，或已自行完成必要的模糊處理。","imgRevPreviewAlt":"發佈前確認的圖片","for314Aria":"for314.com 顯示區","adminFrameTitle":"Foamia Chat 管理介面","scheduledSent":"預約訊息已傳送","imgFormatLong":"請選擇JPEG、PNG、WebP、GIF、BMP、HEIC、AVIF、SVG格式圖片（HEIC、AVIF、SVG會自動轉換）。","codeCopied":"已複製程式碼","unstarred":"已取消最愛","starred":"已加入最愛","roomGoneBackDefault":"該房間已被刪除或不存在，將返回預設房間。","bulkSavePartial":"部分訊息無法儲存。可從失敗保管中還原。","pendingSendFailed":"待傳送訊息傳送失敗。可從氣泡中重送或還原。","unstarredRoom":"已從最愛房間移除","starredRoom":"已收藏該房間","queuedOffline":"目前離線，訊息已排隊。恢復連接後自動傳送。","timerDone":"時間到！","for314Down":"/for314 目前停止服務","teamUsage":"用法：/team 2 A B C D","teamTooFew":"人數少於隊伍數","splitUsage":"用法：/split 5000 3","countdownUsage":"用法：/countdown 2026-12-25 名稱","pomodoroStarted":"番茄鐘（25分鐘）已開始","sketchImgFailed":"無法產生塗鴉圖片","iframePasteRequired":"請貼上 <iframe ...> 程式碼","imgFormatShort":"請選擇JPEG、PNG、WebP、GIF、BMP、HEIC、AVIF、SVG格式圖片","videoCompressUnsupported":"此瀏覽器不支援影片自動壓縮（請選擇2.5MB以內、30秒以內的影片）","furtherShrinking":"正在進一步壓縮…","roomOwnerOnly":"只有房間建立者可以修改此房間","roomNameBlocked":"房間名稱或說明包含不當內容，無法建立或更新","roomCreated":"房間已建立","roomNameRequired":"請輸入房間名","userIdNotReady":"尚未取得使用者ID","avatarChecking":"正在檢查頭像…","profileSaved":"個人資料已儲存","secureCtxRequired":"此瀏覽器無法建立安全工作階段。請使用支援HTTPS的最新瀏覽器開啟。","inviteCopied":"已複製房間邀請連結","wgSensitivityChanged":"已變更Whale-Guard靈敏度","sleepStopped":"睡眠計時器已停止播放","trackUrlRejected":"此音源連結無法加入佇列","queued":"已加入佇列","chatUnavailable":"聊天功能無法使用","postedToChat":"已發佈到聊天","noRecentUsers":"過去2小時內沒有使用者造訪此房間","checkingViaGas":"正在透過GAS確認…","aiInaccurate":"FoamSpark 可能顯示不準確的資訊。","iframeFallbackOpen":"若iframe無法顯示，請在新分頁開啟","createRoomBtn":"建立","resultsCount":"{n}件","avgRtt":"平均回應","aiBusyNote":"AI現在很忙，請稍後再試。","aiHistoryEmpty":"尚無歷史紀錄","aiHistoryCleared":"已清除歷史紀錄","aiCooldownTitle":"受到頻率限制，約{sec}秒後可以再次傳送。"},"ko":{"copied":"복사했습니다","copyFailed":"복사하지 못했습니다","userIdCopied":"사용자 ID를 복사했습니다","latestUrlCopied":"최신 URL을 복사했습니다","netBack":"인터넷에 다시 연결되었습니다","netOffline":"오프라인입니다(복구 시 자동 전송)","rainbowCharge":"충전 중! 레인보우 모드!","playStartFailed":"재생을 시작하지 못했습니다","musicLibFailed":"음악 라이브러리를 열지 못했습니다","trackPlayFailed":"음원을 재생하지 못했습니다","noPlayableTrack":"재생 가능한 트랙이 없습니다","queueFull":"재생 대기열은 최대 500곡입니다","noTrackToAdd":"추가할 수 있는 재생 중인 곡이 없습니다","unhidden":"숨김을 해제했습니다","noHiddenUsers":"숨긴 사용자가 없습니다","historyLoadFailed":"이전 대화를 불러오지 못했습니다","reportReasonRequired":"신고 사유를 선택하세요","reportAccepted":"신고가 접수되었습니다. 관리자가 확인합니다.","pendingKept":"전송을 보류했습니다. 자동으로 재전송합니다.","outboxRestored":"전송 실패한 내용을 복원했습니다. 확인 후 다시 보내세요.","restoreSwitchRoom":"이 메시지의 방으로 먼저 이동한 후 복원하세요","replySet":"답장 대상을 설정했습니다","defaultRoomLocked":"기본 방은 변경할 수 없습니다","draftConflict":"입력창에 다른 내용이 있습니다. 먼저 보내거나 임시 저장하세요.","pendingSaveFailed":"보류 중인 메시지 저장에 실패했습니다. 말풍선에서 다시 보낼 수 있습니다.","pendingDeleted":"미전송 메시지를 삭제했습니다","pollNeedQuestion":"질문과 2개 이상의 선택지를 입력하세요","videoStillTooBig":"조정 후에도 크기 제한을 초과했습니다. 더 짧은 영상을 시도해 보세요.","ngSaved":"숨길 단어를 저장했습니다","threatBlocked":"협박이나 강한 공격 표현은 전송할 수 없습니다. 표현을 다듬어 주세요.","pollNeedDeadline":"결과를 마감 후 공개하려면 마감 일시를 지정하세요","adminSrcFail":"관리자 화면의 연결 주소를 가져오지 못했습니다. 채팅을 새로 고친 후 열어 주세요.","adminIframeFail":"관리자 화면 iframe 연결을 확인하지 못했습니다. 표시되지 않으면 \"새 탭에서 열기\"를 사용하세요.","avatarVerified":"확인된 프로필 이미지를 설정했습니다","fallbackFetching":"직접 불러올 수 없어 GAS를 통해 가져오는 중…","classifyPending":"이미지 분류가 완료되지 않았지만 직접 확인 후 첨부할 수 있습니다.","imageProcessing":"이미지를 조정하고 얼굴 모자이크 처리 중…(첫 실행은 모델 로딩으로 시간이 걸릴 수 있음)","imageTooLarge":"이미지는 15MB 이하로 해 주세요","safetyCheckRequired":"이미지 안전 확인을 마친 후 전송하세요","futureTimeRequired":"현재 이후의 날짜와 시간을 지정하세요","genreSaved":"무시할 장르를 저장했습니다","searchWordRequired":"검색어를 입력하세요","embedInvalid":"유효한 임베드(https:// iframe 또는 URL)를 입력하세요","checkingLatest":"최신 상태를 확인하는 중…","updated":"업데이트했습니다","nothingToPost":"게시할 내용이 없습니다","shareSelectRequired":"공유할 내용을 선택하세요","contentRequired":"내용을 입력하세요","piiBlocked":"안전을 위해 이메일 주소나 전화번호로 보이는 문자열은 전송할 수 없습니다.","consentClosed":"동의 안내를 닫았습니다(설정 → 정보에서 언제든 확인 가능)","imagesTooLarge":"각 이미지는 15MB 이하로 해 주세요","oldMessageHidden":"오래된 메시지라 표시 범위를 벗어났습니다","videoPreparing":"영상을 준비하는 중…","videoAdjusting":"영상을 자동 조정 중…(최대 30초·경량화)","videoSent":"영상을 전송했습니다","unsent":"메시지를 취소했습니다","pinSetFirst":"먼저 4자리 숫자를 설정하세요","nameChangedTo":"이름을 \"{name}\"(으)로 변경했습니다","charCountOf":"글자 수: {n}","clefStatusCount":"메시지 수: {n} / Sarashina Guard: GAS 경유","discardedCount":"{n}건을 폐기했습니다","imagesCompressingCount":"{n}장의 이미지를 압축·검사하는 중…","videoP2pNoAck":"영상은 P2P로 전송되었지만 수신 확인이 없습니다(연결 {n}대). 상대의 연결 상태를 확인하세요.","imagesAttachedCount":"{n}장의 이미지를 첨부했습니다","libNoImages":"이 방에는 아직 사진이 없습니다","libNoLinks":"공유된 URL이 없습니다","libNoCodes":"코드 블록이 없습니다","libNoStars":"아직 즐겨찾기한 항목이 없습니다","noScheduled":"등록된 예약·리마인더가 없습니다","noOutbox":"보류 중이거나 실패 보관된 메시지가 없습니다.","p2pReceiving":"P2P 수신·저장 확인 중","p2pSendingVideo":"P2P로 영상을 전송하는 중…","guest":"게스트","loadingNow":"가져오는 중…","endpointUpdated":"새 연결 URL이 등록되었습니다","reminderTitle":"Foamia Chat 리마인더","today":"오늘","yesterday":"어제","issuingNow":"발급 중…","openLinkTitle":"외부 링크 확인","openLinkBody":"이 사이트를 열까요?\n{url}","openLinkOk":"열기","unsendTitle":"메시지 취소","unsendBody":"이 메시지를 모두의 화면에서 지울까요?","unsendOk":"취소","delRoomTitle":"방 삭제","delRoomBody":"\"{name}\"과(와) 그 안의 대화를 지울까요?","delRoomOk":"삭제","roomStatsTitle":"방 현황","roomStatsBody":"메시지 수: {msgs}\n사진 수: {photos}\n현재 온라인: {online}명\nP2P: {mode} / 연결 {conn}대 / {links}링크{rtt}\n영상: P2P 전용(저장 없음)","unhideTitle":"숨김 해제","unhideBody":"이 기기에서 숨긴 모든 사용자를 다시 표시할까요?","unhideOk":"해제","faceBlurTitle":"얼굴 흐림 끄기","faceBlurBody":"끄면 사진 속 얼굴이 모자이크 없이 전송됩니다. 괜찮을까요?","faceBlurOk":"끄기","wipeTitle":"로컬 데이터 전부 삭제","wipeBody":"이 기기에 저장된 이름·메모·설정 등을 모두 지울까요?","wipeOk":"모두 지우기","roomsSub":"즐겨찾기 방입니다. Ctrl + K로도 열 수 있습니다.","roomSearchPh":"방 이름으로 검색...","roomFilterAria":"방 표시","roomFilterAll":"전체","roomFilterRecent":"최근 사용 순","membersSub":"지금 사이트를 연 사람과 어느 방에 있는지 볼 수 있습니다.","toolTabTimer":"타이머","toolTabMemo":"메모장","toolTabCalc":"계산기·제비","toolTabSnippets":"상용구","toolTabNg":"숨길 단어","reportSub":"괴롭힘·개인정보·협박·스팸 등을 운영에 알립니다. 신고는 관리자가 확인합니다. 허위 신고는 하지 마세요.","reportReasonLabel":"신고 사유","reportReasonNone":"선택하세요","reportOpt1":"비방·괴롭힘","reportOpt2":"개인정보 게시","reportOpt3":"협박·위험 내용","reportOpt4":"사칭·스팸","reportOpt5":"성적·부적절한 내용","reportOpt6":"기타","reportDetailsPh":"구체적인 상황이 있으면 입력하세요","newRoomTitle":"새 방","roomNameLabel":"방 이름","roomNamePh":"예: 잡담 방","roomTopicLabel":"방 설명(선택)","roomTopicPh":"예: 누구나 부담 없이 대화할 수 있는 방","slowLabel":"연속 게시 간격(도배 방지)","slowOpt0":"제한 없음","slowOpt1":"5초에 1회까지","slowOpt2":"15초에 1회까지","slowOpt3":"30초에 1회까지","slowOpt4":"1분에 1회까지","profileAccountNote":"Foamia Account는 선택 기능입니다. 채팅은 가입 없이 이용할 수 있으며 계정 관리는 /accounts에서 할 수 있습니다.","userIdLabel":"내 공개 ID(12자리)","publicIdDesc":"같은 브라우저 세션에서 공용으로 쓰이는 공개 ID입니다. 문의·사용자 식별에 사용할 수 있으며 비밀번호가 아닙니다. 기기 데이터를 지우면 새 ID가 됩니다.","profileNameLabel":"채팅 표시 이름","pollQuestionPh":"예: 오늘 점심은 뭐 먹을까?","statusLabel":"현재 상태(다른 사람에게 보이는 모습)","statusOnline":"온라인(대화 가능)","statusAway":"자리 비움(잠시 자리를 비움)","statusBusy":"바쁨(작업 중)","statusStealth":"온라인 숨기기(목록에 표시 안 함)","statusMsgLabel":"한 줄 메모(모두에게 보임)","statusMsgPh":"예: 작업 중 / 잡담 OK","chooseAvatar":"이미지 선택","resetAvatar":"기본으로 되돌리기","saveBtn":"저장","pollQuestionLabel":"질문","pollOptionsLabel":"선택지(줄바꿈으로 2~16개)","pollDeadlineLabel":"마감(선택)","pollMulti":"복수 선택 허용","pollHideResults":"마감까지 결과 숨기기","pollAnonymous":"익명 투표","postBtn":"게시","schedTypeLabel":"종류","schedTypeSend":"메시지 예약 전송","schedTypeRemind":"나에게 리마인더","schedTimeLabel":"날짜·시간(로컬 시간)","schedContentPh":"전송하거나 알릴 내용","schedSubmit":"등록","sketchThin":"얇게","sketchNormal":"보통","sketchBold":"굵게","sketchUndo":"한 단계 취소","sketchClear":"모두 지우기","sketchAttach":"첨부","embPaste":"입력창에 붙여넣기","embSourceSite":"원 사이트","embConnCheck":"연결 확인","embOpenNewTab":"새 탭에서 열기","lockTitle":"Foamia Chat 잠금","lockPinAria":"4자리 PIN","lightboxAlt":"확대 이미지","lightboxRotate":"회전","imgRevRetry":"이미지 분류 재시도","imgRevAgree":"이 이미지를 직접 확인했습니다. 부적절한 성적 표현·폭력·차별·괴롭힘·개인정보가 없으며, 사람이 찍힌 경우 게시 허가를 받았습니다.","imgRevFaceFallback":"자동 얼굴 감지를 사용할 수 없음을 이해했습니다. 얼굴이 없거나 필요한 흐림을 직접 적용했음을 확인합니다.","imgRevPreviewAlt":"게시 전 확인할 이미지","for314Aria":"for314.com 표시 영역","adminFrameTitle":"Foamia Chat 관리자 화면","scheduledSent":"예약 메시지를 전송했습니다","imgFormatLong":"JPEG·PNG·WebP·GIF·BMP·HEIC·AVIF·SVG 이미지를 선택하세요(HEIC·AVIF·SVG는 자동 변환됩니다).","codeCopied":"코드를 복사했습니다","unstarred":"즐겨찾기에서 해제했습니다","starred":"즐겨찾기에 등록했습니다","roomGoneBackDefault":"이 방은 삭제되었거나 존재하지 않아 기본 방으로 돌아갑니다.","bulkSavePartial":"일부 게시물을 저장하지 못했습니다. 실패 보관함에서 복원할 수 있습니다.","pendingSendFailed":"보류 중인 메시지를 보내지 못했습니다. 말풍선에서 재전송·복원할 수 있습니다.","unstarredRoom":"즐겨찾기 방에서 해제했습니다","starredRoom":"즐겨찾기 방에 등록했습니다","queuedOffline":"오프라인이라 메시지를 대기열에 넣었습니다. 연결 복구 시 자동 전송됩니다.","timerDone":"시간이 되었습니다!","for314Down":"/for314은 현재 중단 중입니다","teamUsage":"사용법: /team 2 A B C D","teamTooFew":"인원이 팀 수보다 적습니다","splitUsage":"사용법: /split 5000 3","countdownUsage":"사용법: /countdown 2026-12-25 이름","pomodoroStarted":"뽀모도로(25분)를 시작했습니다","sketchImgFailed":"그림 이미지를 생성하지 못했습니다","iframePasteRequired":"<iframe ...> 코드를 붙여넣으세요","imgFormatShort":"JPEG·PNG·WebP·GIF·BMP·HEIC·AVIF·SVG 이미지를 선택하세요","videoCompressUnsupported":"이 브라우저는 영상 자동 압축을 지원하지 않습니다(2.5MB·30초 이내 선택)","furtherShrinking":"더 가볍게 압축하는 중…","roomOwnerOnly":"이 방은 만든 사람만 변경할 수 있습니다","roomNameBlocked":"부적절한 방 이름·설명으로 생성·변경할 수 없습니다","roomCreated":"방을 만들었습니다","roomNameRequired":"방 이름을 입력하세요","userIdNotReady":"사용자 ID를 아직 받지 못했습니다","avatarChecking":"프로필 이미지를 확인하는 중…","profileSaved":"프로필을 저장했습니다","secureCtxRequired":"이 브라우저는 보안 세션을 만들 수 없습니다. HTTPS를 지원하는 최신 브라우저로 여세요.","inviteCopied":"방 초대 링크를 복사했습니다","wgSensitivityChanged":"Whale-Guard 민감도를 변경했습니다","sleepStopped":"슬립 타이머로 재생을 정지했습니다","trackUrlRejected":"이 음원 URL은 대기열에 추가할 수 없습니다","queued":"대기열에 추가했습니다","chatUnavailable":"채팅 기능을 사용할 수 없습니다","postedToChat":"채팅에 게시했습니다","noRecentUsers":"최근 2시간 내 이 방을 방문한 사용자가 없습니다","checkingViaGas":"GAS를 통해 확인하는 중…","aiInaccurate":"FoamSpark는 부정확한 정보를 표시할 수 있습니다.","iframeFallbackOpen":"iframe이 표시되지 않으면 새 탭에서 여세요","createRoomBtn":"만들기","resultsCount":"{n}건","avgRtt":"평균 응답","aiBusyNote":"AI가 혼잡합니다. 잠시 후 다시 시도해 주세요.","aiHistoryEmpty":"기록이 아직 없습니다","aiHistoryCleared":"기록을 지웠습니다","aiCooldownTitle":"빈도 제한 중입니다. 약 {sec}초 후 다시 보낼 수 있습니다."},"es":{"copied":"Copiado","copyFailed":"No se pudo copiar","userIdCopied":"ID de usuario copiado","latestUrlCopied":"URL más reciente copiada","netBack":"De nuevo en línea","netOffline":"Sin conexión (se enviará automáticamente al reconectar)","rainbowCharge":"¡Cargando! ¡Modo arcoíris!","playStartFailed":"No se pudo iniciar la reproducción","musicLibFailed":"No se pudo abrir la biblioteca de música","trackPlayFailed":"No se pudo reproducir el audio","noPlayableTrack":"No hay pistas reproducibles","queueFull":"La cola admite hasta 500 canciones","noTrackToAdd":"No hay canción en reproducción para añadir","unhidden":"Usuarios ocultos restablecidos","noHiddenUsers":"No hay usuarios ocultos","historyLoadFailed":"No se pudo cargar el historial","reportReasonRequired":"Elige el motivo del reporte","reportAccepted":"Reporte recibido. Un administrador lo revisará.","pendingKept":"Envío en espera. Se reintentará automáticamente.","outboxRestored":"Contenido no enviado restaurado. Revísalo y reenvíalo.","restoreSwitchRoom":"Cambia primero a la sala de este mensaje y restáuralo","replySet":"Destino de respuesta establecido","defaultRoomLocked":"Las salas estándar no se pueden editar","draftConflict":"El cuadro de texto tiene otro contenido. Envíalo primero o guárdalo como borrador.","pendingSaveFailed":"No se pudo guardar el mensaje pendiente. Puedes reenviarlo desde su burbuja.","pendingDeleted":"Mensaje no enviado eliminado","pollNeedQuestion":"Escribe una pregunta y al menos 2 opciones","videoStillTooBig":"Sigue superando el límite tras ajustar. Prueba un vídeo más corto.","ngSaved":"Palabras ocultas guardadas","threatBlocked":"No se pueden enviar amenazas ni lenguaje muy agresivo. Reformula el mensaje.","pollNeedDeadline":"Para ocultar los resultados hasta el cierre, fija una fecha límite","adminSrcFail":"No se pudo obtener la URL del panel de administración. Recarga el chat.","adminIframeFail":"No se pudo verificar el iframe del panel. Si no aparece, usa \"Abrir en otra pestaña\".","avatarVerified":"Imagen de perfil verificada establecida","fallbackFetching":"No se puede cargar directamente — obteniendo vía GAS…","classifyPending":"La clasificación no terminó, pero puedes adjuntarla tras revisarla tú.","imageProcessing":"Ajustando la imagen y difuminando rostros… (la primera vez puede tardar mientras carga el modelo)","imageTooLarge":"La imagen debe pesar 15 MB o menos","safetyCheckRequired":"Completa la comprobación de seguridad antes de enviar","futureTimeRequired":"Elige una fecha y hora futuras","genreSaved":"Géneros ignorados guardados","searchWordRequired":"Escribe un término de búsqueda","embedInvalid":"Introduce un embed válido (iframe o URL con https://)","checkingLatest":"Comprobando el estado más reciente…","updated":"Actualizado","nothingToPost":"No hay nada que publicar","shareSelectRequired":"Elige qué compartir","contentRequired":"Escribe un contenido","piiBlocked":"Por seguridad, no se puede enviar texto que parezca un correo o teléfono.","consentClosed":"Aviso de consentimiento cerrado (revísalo en Ajustes → Información)","imagesTooLarge":"Cada imagen debe pesar 15 MB o menos","oldMessageHidden":"Este mensaje está fuera del rango visible por su antigüedad","videoPreparing":"Preparando el vídeo…","videoAdjusting":"Ajustando el vídeo automáticamente… (máx. 30 s, tamaño optimizado)","videoSent":"Vídeo enviado","unsent":"Mensaje anulado","pinSetFirst":"Primero configura el código de 4 dígitos","nameChangedTo":"Nombre cambiado a \"{name}\"","charCountOf":"Caracteres: {n}","clefStatusCount":"Mensajes: {n} / Sarashina Guard: vía GAS","discardedCount":"{n} elemento(s) descartado(s)","imagesCompressingCount":"Comprimiendo y comprobando {n} imagen(es)…","videoP2pNoAck":"El vídeo se envió por P2P pero sin confirmación de recepción ({n} par(es)). Comprueba la conexión de los destinatarios.","imagesAttachedCount":"{n} imagen(es) adjuntada(s)","libNoImages":"Aún no hay fotos en esta sala","libNoLinks":"No hay URLs compartidas","libNoCodes":"No hay bloques de código","libNoStars":"Nada marcado como favorito aún","noScheduled":"No hay envíos programados ni recordatorios","noOutbox":"No hay mensajes pendientes ni fallidos.","p2pReceiving":"Recibiendo por P2P — verificando guardado","p2pSendingVideo":"Enviando el vídeo por P2P…","guest":"Invitado","loadingNow":"Cargando…","endpointUpdated":"Se ha registrado una nueva URL de conexión","reminderTitle":"Recordatorio de Foamia Chat","today":"Hoy","yesterday":"Ayer","issuingNow":"Generando…","openLinkTitle":"Abrir enlace externo","openLinkBody":"¿Abrir este sitio?\n{url}","openLinkOk":"Abrir","unsendTitle":"Anular mensaje","unsendBody":"¿Quitar este mensaje de la vista de todos?","unsendOk":"Anular","delRoomTitle":"Eliminar sala","delRoomBody":"¿Eliminar \"{name}\" y todas sus conversaciones?","delRoomOk":"Eliminar","roomStatsTitle":"Estadísticas de la sala","roomStatsBody":"Mensajes: {msgs}\nFotos: {photos}\nEn línea: {online}\nP2P: {mode} / {conn} conectados / {links} enlaces{rtt}\nVídeo: solo P2P (sin guardar)","unhideTitle":"Restablecer usuarios ocultos","unhideBody":"¿Mostrar de nuevo a todos los usuarios ocultos en este dispositivo?","unhideOk":"Restablecer","faceBlurTitle":"Desactivar difuminado de rostros","faceBlurBody":"Si se desactiva, los rostros se enviarán sin mosaico. ¿Seguro?","faceBlurOk":"Desactivar","wipeTitle":"Borrar todos los datos locales","wipeBody":"¿Borrar el nombre, notas, ajustes y demás datos guardados en este dispositivo?","wipeOk":"Borrar todo","roomsSub":"Salas favoritas. También se abre con Ctrl + K.","roomSearchPh":"Buscar salas por nombre...","roomFilterAria":"Filtro de salas","roomFilterAll":"Todo","roomFilterRecent":"Recientes","membersSub":"Muestra quién está en el sitio y en qué sala.","toolTabTimer":"Temporizador","toolTabMemo":"Notas","toolTabCalc":"Calculadora y sorteo","toolTabSnippets":"Plantillas","toolTabNg":"Palabras ocultas","reportSub":"Informa a los responsables sobre acoso, datos personales, amenazas, spam, etc. Los administradores revisan los reportes. No envíes reportes falsos.","reportReasonLabel":"Motivo","reportReasonNone":"Elige...","reportOpt1":"Acoso / difamación","reportOpt2":"Datos personales publicados","reportOpt3":"Amenazas / contenido peligroso","reportOpt4":"Suplantación / spam","reportOpt5":"Contenido sexual / inapropiado","reportOpt6":"Otros","reportDetailsPh":"Añade detalles si puedes (opcional)","newRoomTitle":"Nueva sala","roomNameLabel":"Nombre de la sala","roomNamePh":"p. ej. Sala de charla","roomTopicLabel":"Descripción de la sala (opcional)","roomTopicPh":"p. ej. Todos pueden charlar con confianza","slowLabel":"Intervalo de publicación (limita el spam)","slowOpt0":"Sin límite","slowOpt1":"Una vez cada 5 segundos","slowOpt2":"Una vez cada 15 segundos","slowOpt3":"Una vez cada 30 segundos","slowOpt4":"Una vez por minuto","profileAccountNote":"Foamia Account es opcional. Puedes usar el chat sin registrarte; gestiona tu cuenta en /accounts.","userIdLabel":"Tu ID público (12 dígitos)","publicIdDesc":"ID público compartido entre sesiones de este navegador. Útil para informes e identificación. No es una contraseña.","profileNameLabel":"Nombre visible","pollQuestionPh":"p. ej. ¿Dónde comemos hoy?","statusLabel":"Estado actual (cómo te ven)","statusOnline":"En línea (puedo chatear)","statusAway":"Ausente (me he apartado)","statusBusy":"Ocupado (estoy liado)","statusStealth":"Ocultar presencia (sin listar)","statusMsgLabel":"Nota de una línea (visible para todos)","statusMsgPh":"p. ej. Trabajando / abierta a charlar","chooseAvatar":"Elegir imagen","resetAvatar":"Restablecer","saveBtn":"Guardar","pollQuestionLabel":"Pregunta","pollOptionsLabel":"Opciones (2–16, una por línea)","pollDeadlineLabel":"Fecha límite (opcional)","pollMulti":"Permitir varias opciones","pollHideResults":"Ocultar resultados hasta el cierre","pollAnonymous":"Votación anónima","postBtn":"Publicar","schedTypeLabel":"Tipo","schedTypeSend":"Programmar un mensaje","schedTypeRemind":"Recordatorio para mí","schedTimeLabel":"Fecha y hora (local)","schedContentPh":"Qué enviar o notificar","schedSubmit":"Registrar","sketchThin":"Fino","sketchNormal":"Normal","sketchBold":"Grueso","sketchUndo":"Deshacer uno","sketchClear":"Borrar todo","sketchAttach":"Adjuntar","embPaste":"Pegar en el cuadro de texto","embSourceSite":"Sitio original","embConnCheck":"Comprobar conexión","embOpenNewTab":"Abrir en otra pestaña","lockTitle":"Foamia Chat bloqueado","lockPinAria":"PIN de 4 dígitos","lightboxAlt":"Imagen ampliada","lightboxRotate":"Rotar","imgRevRetry":"Reintentar clasificación","imgRevAgree":"He revisado la imagen visualmente: sin contenido sexual inapropiado, violencia, discriminación, acoso ni datos personales, y con permiso de las personas.","imgRevFaceFallback":"Entiendo que la detección automática no estuvo disponible. Confirmo que no hay rostros o ya apliqué el difuminado necesario.","imgRevPreviewAlt":"Imagen a revisar antes de publicar","for314Aria":"Área de for314.com","adminFrameTitle":"Panel de administración de Foamia Chat","scheduledSent":"Mensaje programado enviado","imgFormatLong":"Elige una imagen JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF o SVG (HEIC, AVIF y SVG se convierten automáticamente).","codeCopied":"Código copiado","unstarred":"Quitado de favoritos","starred":"Añadido a favoritos","roomGoneBackDefault":"Esta sala fue eliminada o no existe: volviendo a la sala predeterminada.","bulkSavePartial":"Algunas publicaciones no se guardaron. Puedes restaurarlas desde el buzón de fallos.","pendingSendFailed":"Un mensaje pendiente no se envió. Reenvíalo o restáuralo desde su burbuja.","unstarredRoom":"Quitada de salas favoritos","starredRoom":"Añadida a salas favoritos","queuedOffline":"Sin conexión: mensaje en cola. Se enviará al reconectar.","timerDone":"¡Se acabó el tiempo!","for314Down":"/for314 no está disponible","teamUsage":"Uso: /team 2 A B C D","teamTooFew":"Menos gente que equipos","splitUsage":"Uso: /split 5000 3","countdownUsage":"Uso: /countdown 2026-12-25 etiqueta","pomodoroStarted":"Pomodoro (25 min) iniciado","sketchImgFailed":"No se pudo crear el dibujo","iframePasteRequired":"Pega un código <iframe ...>","imgFormatShort":"Elige una imagen JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF o SVG","videoCompressUnsupported":"Este navegador no comprime vídeo (elige uno de menos de 2,5 MB y 30 s)","furtherShrinking":"Comprimiendo aún más…","roomOwnerOnly":"Solo el creador puede editar esta sala","roomNameBlocked":"Nombre o descripción de sala inadecuados","roomCreated":"Sala creada","roomNameRequired":"Escribe un nombre de sala","userIdNotReady":"Tu ID de usuario aún no está listo","avatarChecking":"Comprobando la imagen de perfil…","profileSaved":"Perfil guardado","secureCtxRequired":"Este navegador no puede crear una sesión segura. Usa un navegador actual con HTTPS.","inviteCopied":"Enlace de invitación copiado","wgSensitivityChanged":"Sensibilidad de Whale-Guard cambiada","sleepStopped":"Reproducción detenida por el temporizador de reposo","trackUrlRejected":"Esta URL de audio no se puede añadir a la cola","queued":"Añadido a la cola","chatUnavailable":"El chat no está disponible","postedToChat":"Publicado en el chat","noRecentUsers":"Nadie visitó esta sala en las últimas 2 horas","checkingViaGas":"Verificando vía GAS…","aiInaccurate":"FoamSpark puede mostrar información inexacta.","iframeFallbackOpen":"Si el iframe no se ve, ábrelo en otra pestaña","createRoomBtn":"Crear","resultsCount":"{n} resultado(s)","avgRtt":"respuesta media","aiBusyNote":"La IA está ocupada ahora mismo. Inténtalo de nuevo en un rato.","aiHistoryEmpty":"Aún no hay historial","aiHistoryCleared":"Historial borrado","aiCooldownTitle":"Límite de frecuencia: podrás enviar en unos {sec} segundos."},"fr":{"copied":"Copié","copyFailed":"Impossible de copier","userIdCopied":"ID utilisateur copié","latestUrlCopied":"Dernière URL copiée","netBack":"De nouveau en ligne","netOffline":"Hors ligne (envoi automatique à la reconnexion)","rainbowCharge":"En charge ! Mode arc-en-ciel !","playStartFailed":"Impossible de démarrer la lecture","musicLibFailed":"Impossible d'ouvrir la bibliothèque musicale","trackPlayFailed":"Impossible de lire la piste","noPlayableTrack":"Aucune piste lisible","queueFull":"La file d'attente accepte jusqu'à 500 titres","noTrackToAdd":"Aucune musique en cours à ajouter","unhidden":"Utilisateurs masqués réaffichés","noHiddenUsers":"Aucun utilisateur masqué","historyLoadFailed":"Impossible de charger les anciens messages","reportReasonRequired":"Choisissez le motif du signalement","reportAccepted":"Signalement reçu. Un administrateur va l'examiner.","pendingKept":"Envoi en attente. Nouvelle tentative automatique.","outboxRestored":"Contenu non envoyé restauré. Vérifiez puis renvoyez.","restoreSwitchRoom":"Change d'abord de salon pour ce message, puis restaure-le","replySet":"Réponse définie","defaultRoomLocked":"Les salons standard ne sont pas modifiables","draftConflict":"Le champ contient un autre texte. Envoyez-le d'abord ou enregistrez-le comme brouillon.","pendingSaveFailed":"Impossible d'enregistrer le message en attente. Renvoyez-le depuis sa bulle.","pendingDeleted":"Message non envoyé supprimé","pollNeedQuestion":"Saisissez une question et au moins 2 options","videoStillTooBig":"Toujours trop lourd après ajustement. Essayez une vidéo plus courte.","ngSaved":"Mots masqués enregistrés","threatBlocked":"Menaces et propos très agressifs interdits. Reformulez votre message.","pollNeedDeadline":"Pour masquer les résultats jusqu'à la fin, fixez une échéance","adminSrcFail":"Impossible d'obtenir l'URL du panneau admin. Rechargez le chat.","adminIframeFail":"Connexion iframe du panneau admin non confirmée. Si rien ne s'affiche, utilisez « Ouvrir dans un onglet ».","avatarVerified":"Image de profil vérifiée définie","fallbackFetching":"Chargement direct impossible — récupération via GAS…","classifyPending":"La classification n'est pas terminée, mais vous pouvez joindre après vérification visuelle.","imageProcessing":"Ajustement de l'image et floutage des visages… (le premier chargement du modèle peut prendre du temps)","imageTooLarge":"L'image doit faire 15 Mo maximum","safetyCheckRequired":"Terminez la vérification de sécurité avant d'envoyer","futureTimeRequired":"Choisissez une date et une heure futures","genreSaved":"Genres ignorés enregistrés","searchWordRequired":"Saisissez un terme de recherche","embedInvalid":"Saisissez un embed valide (iframe ou URL https://)","checkingLatest":"Vérification de l'état le plus récent…","updated":"Mis à jour","nothingToPost":"Rien à publier","shareSelectRequired":"Choisissez quoi partager","contentRequired":"Saisissez un contenu","piiBlocked":"Par sécurité, le texte ressemblant à un e-mail ou téléphone ne peut pas être envoyé.","consentClosed":"Avis de consentement fermé (consultable dans Réglages → Infos)","imagesTooLarge":"Chaque image doit faire 15 Mo maximum","oldMessageHidden":"Message trop ancien, hors de la plage affichée","videoPreparing":"Préparation de la vidéo…","videoAdjusting":"Ajuste automatique de la vidéo… (max 30 s, taille optimisée)","videoSent":"Vidéo envoyée","unsent":"Message annulé","pinSetFirst":"Définissez d'abord le code à 4 chiffres","nameChangedTo":"Nom changé en « {name} »","charCountOf":"Caractères : {n}","clefStatusCount":"Messages: {n} / ModernBERT JA 130M","discardedCount":"{n} élément(s) abandonné(s)","imagesCompressingCount":"Compression et vérification de {n} image(s)…","videoP2pNoAck":"La vidéo a été envoyée en P2P sans confirmation de réception ({n} pair(s)). Vérifiez l'état des connexions.","imagesAttachedCount":"{n} image(s) jointe(s)","libNoImages":"Pas encore de photos dans ce salon","libNoLinks":"Aucune URL partagée","libNoCodes":"Aucun bloc de code","libNoStars":"Rien de mis en favori","noScheduled":"Aucune programmation ni rappel","noOutbox":"Aucun message en attente ni en échec.","p2pReceiving":"Réception P2P — vérification de l'enregistrement","p2pSendingVideo":"Envoi de la vidéo en P2P…","guest":"Invité","loadingNow":"Chargement…","endpointUpdated":"Une nouvelle URL de connexion a été enregistrée","reminderTitle":"Rappel Foamia Chat","today":"Aujourd'hui","yesterday":"Hier","issuingNow":"Génération…","openLinkTitle":"Ouvrir un lien externe","openLinkBody":"Ouvrir ce site ?\n{url}","openLinkOk":"Ouvrir","unsendTitle":"Annuler le message","unsendBody":"Retirer ce message de la vue de tous ?","unsendOk":"Annuler","delRoomTitle":"Supprimer le salon","delRoomBody":"Supprimer « {name} » et toutes ses conversations ?","delRoomOk":"Supprimer","roomStatsTitle":"Statistiques du salon","roomStatsBody":"Messages : {msgs}\nPhotos : {photos}\nEn ligne : {online}\nP2P : {mode} / {conn} connectés / {links} liens{rtt}\nVidéo : P2P uniquement (sans enregistrement)","unhideTitle":"Réafficher les utilisateurs masqués","unhideBody":"Réafficher tous les utilisateurs masqués sur cet appareil ?","unhideOk":"Réafficher","faceBlurTitle":"Désactiver le floutage des visages","faceBlurBody":"Une fois désactivé, les visages seront envoyés sans mosaïque. Confirmez ?","faceBlurOk":"Désactiver","wipeTitle":"Effacer toutes les données locales","wipeBody":"Effacer le nom, les notes, les réglages et les autres données de cet appareil ?","wipeOk":"Tout effacer","roomsSub":"Salons favoris. Aussi accessible avec Ctrl + K.","roomSearchPh":"Rechercher des salons...","roomFilterAria":"Filtre de salons","roomFilterAll":"Tout","roomFilterRecent":"Récents","membersSub":"Voir qui est présent et dans quel salon.","toolTabTimer":"Minuteur","toolTabMemo":"Bloc-notes","toolTabCalc":"Calculatrice et tirage","toolTabSnippets":"Modèles","toolTabNg":"Mots masqués","reportSub":"Signalez harcèlement, données personnelles, menaces, spam, etc. Les administrateurs examinent les signalements. Pas de signalements abusifs.","reportReasonLabel":"Motif","reportReasonNone":"Choisissez...","reportOpt1":"Harcèlement / diffamation","reportOpt2":"Données personnelles publiées","reportOpt3":"Menaces / contenu dangereux","reportOpt4":"Usurpation / spam","reportOpt5":"Contenu sexuel / inapproprié","reportOpt6":"Autres","reportDetailsPh":"Précisez si possible (facultatif)","newRoomTitle":"Nouveau salon","roomNameLabel":"Nom du salon","roomNamePh":"ex. Salon de discussion","roomTopicLabel":"Description du salon (facultatif)","roomTopicPh":"ex. Tout le monde peut discuter librement","slowLabel":"Intervalle de publication (anti-flood)","slowOpt0":"Sans limite","slowOpt1":"Une fois toutes les 5 s","slowOpt2":"Une fois toutes les 15 s","slowOpt3":"Une fois toutes les 30 s","slowOpt4":"Une fois par minute","profileAccountNote":"Foamia Account est facultatif. Le chat est accessible sans inscription ; la gestion du compte se trouve sur /accounts.","userIdLabel":"Votre ID public (12 chiffres)","publicIdDesc":"ID public commun aux sessions de ce navigateur. Sert aux signalements. Ce n'est pas un mot de passe.","profileNameLabel":"Nom affiché","pollQuestionPh":"ex. Où déjeuner aujourd'hui ?","statusLabel":"État actuel (vu par les autres)","statusOnline":"En ligne (disponible)","statusAway":"Absent (parti un instant)","statusBusy":"Occupé (pris)","statusStealth":"Masquer la présence (hors liste)","statusMsgLabel":"Note d'une ligne (visible par tous)","statusMsgPh":"ex. Au travail / dispo pour discuter","chooseAvatar":"Choisir une image","resetAvatar":"Réinitialiser","saveBtn":"Enregistrer","pollQuestionLabel":"Question","pollOptionsLabel":"Options (2–16, une par ligne)","pollDeadlineLabel":"Échéance (facultatif)","pollMulti":"Autoriser plusieurs choix","pollHideResults":"Masquer les résultats jusqu'à l'échéance","pollAnonymous":"Vote anonyme","postBtn":"Publier","schedTypeLabel":"Type","schedTypeSend":"Programmer un message","schedTypeRemind":"Rappel pour moi","schedTimeLabel":"Date et heure (locale)","schedContentPh":"Contenu à envoyer ou notifier","schedSubmit":"Enregistrer","sketchThin":"Fin","sketchNormal":"Normal","sketchBold":"Épais","sketchUndo":"Annuler un trait","sketchClear":"Tout effacer","sketchAttach":"Joindre","embPaste":"Coller dans le champ","embSourceSite":"Site d'origine","embConnCheck":"Vérifier la connexion","embOpenNewTab":"Ouvrir dans un onglet","lockTitle":"Foamia Chat verrouillé","lockPinAria":"Code à 4 chiffres","lightboxAlt":"Image agrandie","lightboxRotate":"Pivoter","imgRevRetry":"Réessayer la classification","imgRevAgree":"J'ai vérifié l'image : aucun contenu sexuel inapproprié, violence, discrimination, harcèlement ni données personnelles, et accord des personnes.","imgRevFaceFallback":"Je comprends que la détection de visages n'a pas fonctionné. Je confirme l'absence de visages ou un floutage manuel suffisant.","imgRevPreviewAlt":"Image à vérifier avant publication","for314Aria":"Zone for314.com","adminFrameTitle":"Console d'administration Foamia Chat","scheduledSent":"Message programmé envoyé","imgFormatLong":"Choisissez une image JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF ou SVG (HEIC, AVIF et SVG sont convertis automatiquement).","codeCopied":"Code copié","unstarred":"Retiré des favoris","starred":"Ajouté aux favoris","roomGoneBackDefault":"Ce salon a été supprimé ou n'existe pas — retour au salon par défaut.","bulkSavePartial":"Certains messages n'ont pas été enregistrés. Restaurables depuis l'échec.","pendingSendFailed":"Un message en attente n'a pas pu être envoyé. Renvoyez-le depuis sa bulle.","unstarredRoom":"Retiré des salons favoris","starredRoom":"Ajouté aux salons favoris","queuedOffline":"Hors ligne : message en file. Envoi automatique au retour de la connexion.","timerDone":"Le temps est écoulé !","for314Down":"/for314 est actuellement indisponible","teamUsage":"Usage : /team 2 A B C D","teamTooFew":"Moins de personnes que d'équipes","splitUsage":"Usage : /split 5000 3","countdownUsage":"Usage : /countdown 2026-12-25 libellé","pomodoroStarted":"Pomodoro (25 min) démarré","sketchImgFailed":"Impossible de créer le dessin","iframePasteRequired":"Collez un code <iframe ...>","imgFormatShort":"Choisissez une image JPEG, PNG, WebP, GIF, BMP, HEIC, AVIF ou SVG","videoCompressUnsupported":"Ce navigateur ne compresse pas la vidéo (choisissez <2,5 Mo et 30 s)","furtherShrinking":"Compression supplémentaire…","roomOwnerOnly":"Seul le créateur peut modifier ce salon","roomNameBlocked":"Nom ou description de salon inapproprié","roomCreated":"Salon créé","roomNameRequired":"Saisissez un nom de salon","userIdNotReady":"Votre ID utilisateur n'est pas encore prêt","avatarChecking":"Vérification de l'image de profil…","profileSaved":"Profil enregistré","secureCtxRequired":"Ce navigateur ne peut pas créer de session sécurisée. Utilisez un navigateur récent avec HTTPS.","inviteCopied":"Lien d'invitation copié","wgSensitivityChanged":"Sensibilité Whale-Guard modifiée","sleepStopped":"Lecture arrêtée par la minuterie de veille","trackUrlRejected":"Cette URL audio ne peut pas être ajoutée","queued":"Ajouté à la file","chatUnavailable":"Le chat est indisponible","postedToChat":"Publié dans le chat","noRecentUsers":"Aucun visiteur ces 2 dernières heures","checkingViaGas":"Vérification via GAS…","aiInaccurate":"FoamSpark peut afficher des informations inexactes.","iframeFallbackOpen":"Si l'iframe ne s'affiche pas, ouvrez dans un onglet","createRoomBtn":"Créer","resultsCount":"{n} résultat(s)","avgRtt":"réponse moyenne","aiBusyNote":"L'IA est actuellement occupée. Réessayez dans un instant.","aiHistoryEmpty":"Pas encore d'historique","aiHistoryCleared":"Historique effacé","aiCooldownTitle":"Limité : nouvel envoi possible dans environ {sec} secondes."},"de":{"copied":"Kopiert","copyFailed":"Kopieren fehlgeschlagen","userIdCopied":"Benutzer-ID kopiert","latestUrlCopied":"Neueste URL kopiert","netBack":"Wieder online","netOffline":"Offline (wird bei Wiederherstellung automatisch gesendet)","rainbowCharge":"Laden! Regenbogenmodus!","playStartFailed":"Wiedergabe konnte nicht gestartet werden","musicLibFailed":"Musikbibliothek konnte nicht geöffnet werden","trackPlayFailed":"Audioquelle konnte nicht wiedergegeben werden","noPlayableTrack":"Keine abspielbaren Titel","queueFull":"Die Warteschlange fasst maximal 500 Titel","noTrackToAdd":"Kein laufender Titel zum Hinzufügen","unhidden":"Versteckte Nutzer wieder sichtbar","noHiddenUsers":"Keine versteckten Nutzer","historyLoadFailed":"Ältere Nachrichten konnten nicht geladen werden","reportReasonRequired":"Bitte einen Meldegrund wählen","reportAccepted":"Meldung erhalten. Ein Administrator wird sie prüfen.","pendingKept":"Senden zurückgestellt. Wird automatisch wiederholt.","outboxRestored":"Nicht gesendeter Inhalt wiederhergestellt. Prüfen und erneut senden.","restoreSwitchRoom":"Wechsle zuerst zum Raum dieser Nachricht und stelle sie wieder her","replySet":"Antwortziel festgelegt","defaultRoomLocked":"Standardräume können nicht geändert werden","draftConflict":"Das Eingabefeld enthält anderen Text. Erst senden oder als Entwurf speichern.","pendingSaveFailed":"Ausstehende Nachricht konnte nicht gespeichert werden. Aus der Blase erneut senden.","pendingDeleted":"Unversendete Nachricht gelöscht","pollNeedQuestion":"Frage und mindestens 2 Optionen eingeben","videoStillTooBig":"Auch nach der Anpassung zu groß. Versuche ein kürzeres Video.","ngSaved":"Verborgene Wörter gespeichert","threatBlocked":"Bedrohliche oder stark verletzende Äußerungen können nicht gesendet werden. Formuliere sie neu.","pollNeedDeadline":"Um Ergebnisse erst nach Ablauf zu zeigen, lege ein Enddatum fest","adminSrcFail":"Admin-URL konnte nicht geladen werden. Chat neu laden und erneut öffnen.","adminIframeFail":"iframe des Admin-Panels konnte nicht bestätigt werden. Falls leer, \"In neuem Tab öffnen\" nutzen.","avatarVerified":"Verifiziertes Profilbild gesetzt","fallbackFetching":"Direkt nicht ladbar — wird über GAS geholt…","classifyPending":"Bildklassifizierung unvollständig, nach eigener Prüfung anfügbar.","imageProcessing":"Bild wird angepasst, Gesichter verpixelt… (erster Start durch Modell-Download langsamer)","imageTooLarge":"Bilder müssen maximal 15 MB sein","safetyCheckRequired":"Vor dem Senden die Bildsicherheitsprüfung abschließen","futureTimeRequired":"Wähle einen Zeitpunkt in der Zukunft","genreSaved":"Ignorierte Genres gespeichert","searchWordRequired":"Suchbegriff eingeben","embedInvalid":"Gültigen Embed eingeben (https://-iframe oder URL)","checkingLatest":"Neuester Stand wird geprüft…","updated":"Aktualisiert","nothingToPost":"Nichts zu posten","shareSelectRequired":"Wähle aus, was geteilt werden soll","contentRequired":"Inhalt eingeben","piiBlocked":"Aus Sicherheitsgründen können E-Mail- oder Telefonnummern-ähnliche Texte nicht gesendet werden.","consentClosed":"Hinweis geschlossen (jederzeit unter Einstellungen → Info einsehbar)","imagesTooLarge":"Jedes Bild muss maximal 15 MB sein","oldMessageHidden":"Alte Nachricht außerhalb des sichtbaren Bereichs","videoPreparing":"Video wird vorbereitet…","videoAdjusting":"Video wird angepasst… (max. 30 s, optimierte Größe)","videoSent":"Video gesendet","unsent":"Nachricht zurückgezogen","pinSetFirst":"Zuerst den 4-stelligen Code festlegen","nameChangedTo":"Name zu \"{name}\" geändert","charCountOf":"Zeichen: {n}","clefStatusCount":"Nachrichten: {n} / Sarashina Guard: über GAS","discardedCount":"{n} Element(e) verworfen","imagesCompressingCount":"{n} Bild(er) werden komprimiert und geprüft…","videoP2pNoAck":"Video per P2P gesendet, aber ohne Empfangsbestätigung ({n} Partner). Verbindung der Empfänger prüfen.","imagesAttachedCount":"{n} Bild(er) angehängt","libNoImages":"Noch keine Fotos in diesem Raum","libNoLinks":"Keine geteilten URLs","libNoCodes":"Keine Codeblöcke","libNoStars":"Noch nichts favorisiert","noScheduled":"Keine geplanten Beiträge oder Erinnerungen","noOutbox":"Keine ausstehenden oder fehlgeschlagenen Nachrichten.","p2pReceiving":"P2P-Empfang — Speicherung wird bestätigt","p2pSendingVideo":"Video wird per P2P gesendet…","guest":"Gast","loadingNow":"Wird geladen…","endpointUpdated":"Eine neue Endpunkt-URL wurde registriert","reminderTitle":"Foamia-Chat-Erinnerung","today":"Heute","yesterday":"Gestern","issuingNow":"Wird ausgestellt…","openLinkTitle":"Externen Link öffnen","openLinkBody":"Diese Seite öffnen?\n{url}","openLinkOk":"Öffnen","unsendTitle":"Nachricht zurückziehen","unsendBody":"Diese Nachricht bei allen entfernen?","unsendOk":"Zurückziehen","delRoomTitle":"Raum löschen","delRoomBody":"\"{name}\" und alle Nachrichten löschen?","delRoomOk":"Löschen","roomStatsTitle":"Raumstatistik","roomStatsBody":"Nachrichten: {msgs}\nFotos: {photos}\nJetzt online: {online}\nP2P: {mode} / {conn} verbunden / {links} Links{rtt}\nVideo: nur P2P (keine Speicherung)","unhideTitle":"Versteckte Nutzer wieder anzeigen","unhideBody":"Alle auf diesem Gerät versteckten Nutzer wieder anzeigen?","unhideOk":"Anzeigen","faceBlurTitle":"Gesichtsverpixelung ausschalten","faceBlurBody":"Ohne Verpixelung werden Gesichter ungeschützt gesendet. Sicher?","faceBlurOk":"Ausschalten","wipeTitle":"Alle lokalen Daten löschen","wipeBody":"Name, Notizen, Einstellungen usw. auf diesem Gerät löschen?","wipeOk":"Alles löschen","roomsSub":"Favoriten. Auch mit Strg + K öffnbar.","roomSearchPh":"Räume nach Name suchen...","roomFilterAria":"Raumfilter","roomFilterAll":"Alle","roomFilterRecent":"Zuletzt genutzt","membersSub":"Zeigt, wer gerade online ist und in welchem Raum.","toolTabTimer":"Timer","toolTabMemo":"Notizen","toolTabCalc":"Rechner & Los","toolTabSnippets":"Bausteine","toolTabNg":"Verborgene Wörter","reportSub":"Melde Belästigung, personenbezogene Daten, Bedrohungen, Spam usw. Admins prüfen Meldungen. Keine falschen Meldungen.","reportReasonLabel":"Grund","reportReasonNone":"Auswählen...","reportOpt1":"Beleidigung / Belästigung","reportOpt2":"Veröffentlichung personenbezogener Daten","reportOpt3":"Bedrohung / gefährlicher Inhalt","reportOpt4":"Identitätsdiebstahl / Spam","reportOpt5":"Sexuelle / unangemessene Inhalte","reportOpt6":"Sonstiges","reportDetailsPh":"Details ergänzen (optional)","newRoomTitle":"Neuer Raum","roomNameLabel":"Raumname","roomNamePh":"z. B. Plauderraum","roomTopicLabel":"Raumbeschreibung (optional)","roomTopicPh":"z. B. Jeder kann locker mitreden","slowLabel":"Beitragsintervall (gegen Spam)","slowOpt0":"Kein Limit","slowOpt1":"Einmal pro 5 Sek.","slowOpt2":"Einmal pro 15 Sek.","slowOpt3":"Einmal pro 30 Sek.","slowOpt4":"Einmal pro Minute","profileAccountNote":"Foamia Account ist optional. Der Chat ist ohne Registrierung nutzbar; die Kontoverwaltung befindet sich unter /accounts.","userIdLabel":"Deine öffentliche ID (12 Stellen)","publicIdDesc":"Öffentliche ID dieser Browser-Sitzung. Für Meldungen und Identifikation. Kein Passwort.","profileNameLabel":"Anzeigename","pollQuestionPh":"z. B. Wo essen wir heute?","statusLabel":"Aktueller Status (für andere sichtbar)","statusOnline":"Online (bereit zum Chatten)","statusAway":"Abwesend (kurz fort)","statusBusy":"Beschäftigt (gebunden)","statusStealth":"Status verbergen (nicht gelistet)","statusMsgLabel":"Kurznotiz (für alle sichtbar)","statusMsgPh":"z. B. Am Arbeiten / Chat ok","chooseAvatar":"Bild wählen","resetAvatar":"Zurücksetzen","saveBtn":"Speichern","pollQuestionLabel":"Frage","pollOptionsLabel":"Optionen (2–16, eine pro Zeile)","pollDeadlineLabel":"Enddatum (optional)","pollMulti":"Mehrfachauswahl erlauben","pollHideResults":"Ergebnisse bis zum Ende verbergen","pollAnonymous":"Anonyme Abstimmung","postBtn":"Posten","schedTypeLabel":"Art","schedTypeSend":"Nachricht planen","schedTypeRemind":"Erinnerung für mich","schedTimeLabel":"Datum & Uhrzeit (lokal)","schedContentPh":"Zu sendender Inhalt","schedSubmit":"Registrieren","sketchThin":"Dünn","sketchNormal":"Normal","sketchBold":"Dick","sketchUndo":"Einen zurück","sketchClear":"Alles löschen","sketchAttach":"Anhängen","embPaste":"In das Eingabefeld einfügen","embSourceSite":"Original-Website","embConnCheck":"Verbindungstest","embOpenNewTab":"In neuem Tab öffnen","lockTitle":"Foamia Chat gesperrt","lockPinAria":"4-stellige PIN","lightboxAlt":"Vergrößertes Bild","lightboxRotate":"Drehen","imgRevRetry":"Klassifizierung wiederholen","imgRevAgree":"Ich habe das Bild geprüft: keine unangemessenen sexuellen Inhalte, Gewalt, Diskriminierung, Belästigung oder personenbezogene Daten; Einverständnis liegt vor.","imgRevFaceFallback":"Ich verstehe, dass die automatische Gesichtserkennung nicht verfügbar war. Ich bestätige: keine Gesichter oder notwendige Verpixelung selbst angewendet.","imgRevPreviewAlt":"Vor dem Posten zu prüfendes Bild","for314Aria":"for314.com-Anzeigebereich","adminFrameTitle":"Foamia-Chat-Verwaltung","scheduledSent":"Geplante Nachricht gesendet","imgFormatLong":"JPEG-, PNG-, WebP-, GIF-, BMP-, HEIC-, AVIF- oder SVG-Bild wählen (HEIC, AVIF und SVG werden automatisch konvertiert).","codeCopied":"Code kopiert","unstarred":"Aus Favoriten entfernt","starred":"Zu Favoriten hinzugefügt","roomGoneBackDefault":"Dieser Raum wurde gelöscht oder existiert nicht — zurück zum Standardraum.","bulkSavePartial":"Einige Beiträge konnten nicht gespeichert werden. Im Fehlerbereich wiederherstellbar.","pendingSendFailed":"Ausstehende Nachricht konnte nicht gesendet werden. Aus der Blaste erneut senden.","unstarredRoom":"Aus Favoritenräumen entfernt","starredRoom":"Zu Favoritenräumen hinzugefügt","queuedOffline":"Offline — Nachricht in Warteschlange. Wird bei Verbindung automatisch gesendet.","timerDone":"Die Zeit ist um!","for314Down":"/for314 ist derzeit nicht verfügbar","teamUsage":"Verwendung: /team 2 A B C D","teamTooFew":"Weniger Personen als Teams","splitUsage":"Verwendung: /split 5000 3","countdownUsage":"Verwendung: /countdown 2026-12-25 Beschriftung","pomodoroStarted":"Pomodoro (25 Min.) gestartet","sketchImgFailed":"Zeichnung konnte nicht erstellt werden","iframePasteRequired":"<iframe ...>-Code einfügen","imgFormatShort":"JPEG-, PNG-, WebP-, GIF-, BMP-, HEIC-, AVIF- oder SVG-Bild wählen","videoCompressUnsupported":"Dieser Browser kann Video nicht komprimieren (unter 2,5 MB und 30 s wählen)","furtherShrinking":"Weitere Komprimierung…","roomOwnerOnly":"Nur der Ersteller kann diesen Raum ändern","roomNameBlocked":"Unangemessener Raumname/-beschreibung","roomCreated":"Raum erstellt","roomNameRequired":"Raumnamen eingeben","userIdNotReady":"Deine Benutzer-ID ist noch nicht bereit","avatarChecking":"Profilbild wird geprüft…","profileSaved":"Profil gespeichert","secureCtxRequired":"Dieser Browser kann keine sichere Sitzung erstellen. Aktuellen HTTPS-Browser verwenden.","inviteCopied":"Einladungslink kopiert","wgSensitivityChanged":"Whale-Guard-Empfindlichkeit geändert","sleepStopped":"Wiedergabe durch Schlaf-Timer gestoppt","trackUrlRejected":"Diese Audio-URL ist nicht queuing-fähig","queued":"Zur Warteschlange hinzugefügt","chatUnavailable":"Chat nicht verfügbar","postedToChat":"Im Chat gepostet","noRecentUsers":"Keine Besucher in den letzten 2 Stunden","checkingViaGas":"Über GAS wird geprüft…","aiInaccurate":"FoamSpark kann ungenaue Informationen zeigen.","iframeFallbackOpen":"Falls das iframe leer bleibt, in neuem Tab öffnen","createRoomBtn":"Erstellen","resultsCount":"{n} Treffer","avgRtt":"Ø Antwort","aiBusyNote":"Die KI ist gerade ausgelastet. Bitte versuche es gleich noch einmal.","aiHistoryEmpty":"Noch kein Verlauf","aiHistoryCleared":"Verlauf gelöscht","aiCooldownTitle":"Rate-Limit: Senden ist in etwa {sec} Sekunden wieder möglich."}};Object.keys(I18N_FM).forEach(l=>{if(I18N[l])Object.assign(I18N[l],I18N_FM[l])});

Object.assign(I18N.zh,{paletteTitle:"命令面板 (Ctrl+P)",palettePh:"搜索房间、设置或命令...",commandsTitle:"实用技巧与命令",threadTitle:"回复串",closeBtn:"关闭"});
Object.assign(I18N["zh-TW"],{paletteTitle:"命令面板 (Ctrl+P)",palettePh:"搜尋房間、設定或命令...",commandsTitle:"實用技巧與命令",threadTitle:"回覆串",closeBtn:"關閉"});
Object.assign(I18N.ja,{
 aiRun:"実行",aiRunFrameTitle:"AIが生成したコードの実行結果",aiRunResult:"実行結果",aiConsoleOutput:"コンソール出力",aiCloseRun:"閉じる",aiAwaitOutput:"出力を待っています…",aiNoConsoleOutput:"コンソール出力はありません",
 aiSourcesLabel:"参照した情報（{n}件）",aiPartialNote:"応答が途中で終了しました。以下は受信できた部分です。",aiReadAloud:"読み上げ",aiGoodAnswer:"役に立った",aiPoorAnswer:"改善が必要",aiRegenerate:"再生成",aiPostToRoom:"チャットに投稿",
 aiMiniLoginRequired:"ログインすると利用できます",aiMiniDescription:"思考して回答",aiModelAuto:"Auto",aiModelAutoSub:"質問に合わせて自動で選択",aiNanoDescription:"すばやく回答",aiMiniLoginTitle:"3.2 miniを使うにはログインが必要です",aiMiniLoginRequiredToast:"3.2 miniはログイン後に利用できます。",
 aiAccountSessionUnavailable:"Foamia Accountの認証を確認できません。ログイン状態を確認して再試行してください。",aiGeneratingLabel:"安全チェックと回答生成を行っています…",aiRequestFailed:"AIへのリクエストに失敗しました。",aiStreamInterrupted:"AIの応答が途中で終了しました。",aiNoResponse:"回答を受け取れませんでした。もう一度お試しください。",aiEmptyReply:"回答が空でした。",aiTimeout:"AIの応答がタイムアウトしました。時間をおいて再度お試しください。",aiSafetyPrefix:"安全チェック：",aiLimitPrefix:"利用制限：",aiErrorPrefix:"AIエラー："
});
Object.assign(I18N.en,{
 aiRun:"Run",aiRunFrameTitle:"AI-generated code output",aiRunResult:"Output",aiConsoleOutput:"Console output",aiCloseRun:"Close",aiAwaitOutput:"Waiting for output…",aiNoConsoleOutput:"No console output",
 aiSourcesLabel:"Sources ({n})",aiPartialNote:"The response ended unexpectedly. The text below is the part received.",aiReadAloud:"Read aloud",aiGoodAnswer:"Helpful",aiPoorAnswer:"Not helpful",aiRegenerate:"Regenerate",aiPostToRoom:"Post to chat",
 aiMiniLoginRequired:"Sign in to use this model",aiMiniDescription:"Thinks before answering",aiModelAuto:"Auto",aiModelAutoSub:"Chooses automatically based on your question",aiNanoDescription:"Quick answers",aiMiniLoginTitle:"Sign in to use Sarashina 3.2 mini",aiMiniLoginRequiredToast:"Sign in to use Sarashina 3.2 mini.",
 aiAccountSessionUnavailable:"Unable to verify Foamia Account. Check your sign-in and try again.",aiGeneratingLabel:"Checking safety and generating a response…",aiRequestFailed:"The request to FoamSpark failed.",aiStreamInterrupted:"The AI response ended unexpectedly.",aiNoResponse:"No response was received. Please try again.",aiEmptyReply:"The AI returned an empty response.",aiTimeout:"FoamSpark timed out. Please try again in a moment.",aiSafetyPrefix:"Safety check: ",aiLimitPrefix:"Usage limit: ",aiErrorPrefix:"AI error: "
});

Object.assign(I18N.ja,{aiStopLabel:"停止",aiStoppingLabel:"停止中…",aiStopAria:"回答の生成を停止",aiStoppingAria:"停止処理中",aiStoppedToast:"回答の生成を停止しました。",aiStoppedPartial:"生成を停止しました。途中までの回答です。",aiSendTitle:"送信",aiCrowdedDesc:"AIの利用が集中しています。少し待ってから再試行してください。",aiCrowdedPos:"（待機 {n}番目）",aiSpeakLimit:"読み上げは先頭700文字までです。",aiSpeakGenerating:"音声を生成しています…",aiSpeakPlaying:"読み上げ中",aiSpeakFailed:"読み上げに失敗しました",aiSpeakEmpty:"音声データが空です",aiSummaryTitle:"考え方を見る（要約）",aiCitationAria:"出典 {n}",aiImagePrefix:"画像: ",aiTaskDone:"完了",aiTaskTodo:"未完了",aiRunWorkerTitle:"Foamia Worker 実行結果",aiRunning:"実行中…",aiRunStatus:"コードを実行中",aiRunStarting:"Worker上で軽量コードを実行しています…",aiRunBadResponse:"Workerの応答を読み取れませんでした。",aiRunFailedDefault:"コードを実行できませんでした。",aiRunResultPrefix:"結果: ",aiRunVarsPrefix:"変数: ",aiRunNoOutput:"実行は完了しました（出力なし）。",aiRunCpu:"CPU処理時間: {ms} ms / 文: {n}",aiRunNote:"Worker内の制限付きJavaScriptです。const / let / console.log / return / 数値計算 / Math関数に対応。ループ・import・fetch・DOM・ファイル操作は実行できません。",aiRunTimeout:"通信がタイムアウトしました。",aiRunFailedPrefix:"実行できませんでした: ",aiIdentityMissing:"チャット端末の識別情報を確認できません。ページを再読み込みしてください。",aiAuthMissing:"Foamia Accountの認証を確認できません。再ログインしてください。",aiReadFailed:"応答を読み取れませんでした",aiDefaultTitle:"会話",aiAsrTooBig:"WAVファイルは2MiB以下にしてください。",aiAsrWorking:"音声を文字起こししています…",aiAsrFailed:"音声認識に失敗しました",aiAsrDone:"文字起こししました。内容を確認してから送信してください。",aiStageExecute:"コードを実行中",aiStageSearch:"ウェブで検索中",aiStageThinking:"調べ方を検討中…",aiStageThinkingPlain:"思考しています…",aiStageSummarizing:"結果をまとめています…",aiStagePreparing:"準備しています…",aiStageGenerating:"回答を生成しています…",aiStageChecking:"安全性を確認中…",aiSearchUnavailable:"検索サービスが利用できないため、検索なしで回答しました。"});
Object.assign(I18N.en,{aiStopLabel:"Stop",aiStoppingLabel:"Stopping…",aiStopAria:"Stop generating",aiStoppingAria:"Stopping",aiStoppedToast:"Generation stopped.",aiStoppedPartial:"Generation stopped. This is a partial answer.",aiSendTitle:"Send",aiCrowdedDesc:"FoamSpark is very busy right now. Please wait a moment and try again.",aiCrowdedPos:" (queue position {n})",aiSpeakLimit:"Read aloud covers only the first 700 characters.",aiSpeakGenerating:"Generating audio…",aiSpeakPlaying:"Reading aloud…",aiSpeakFailed:"Could not read the answer aloud.",aiSpeakEmpty:"The audio data was empty.",aiSummaryTitle:"View approach (summary)",aiCitationAria:"Source {n}",aiImagePrefix:"Image: ",aiTaskDone:"Done",aiTaskTodo:"Not done",aiRunWorkerTitle:"Foamia Worker output",aiRunning:"Running…",aiRunStatus:"Running code",aiRunStarting:"Running lightweight code on the Worker…",aiRunBadResponse:"Could not read the Worker response.",aiRunFailedDefault:"Could not run the code.",aiRunResultPrefix:"Result: ",aiRunVarsPrefix:"Variables: ",aiRunNoOutput:"Finished (no output).",aiRunCpu:"CPU time: {ms} ms / statements: {n}",aiRunNote:"Restricted JavaScript on the Worker. Supports const / let / console.log / return / arithmetic / Math functions. Loops, import, fetch, DOM and file access are not available.",aiRunTimeout:"The request timed out.",aiRunFailedPrefix:"Could not run: ",aiIdentityMissing:"Could not verify this device. Please reload the page.",aiAuthMissing:"Could not verify your Foamia Account. Please sign in again.",aiReadFailed:"Could not read the response.",aiDefaultTitle:"Conversation",aiAsrTooBig:"The WAV file must be 2 MiB or smaller.",aiAsrWorking:"Transcribing audio…",aiAsrFailed:"Speech recognition failed.",aiAsrDone:"Transcribed. Please check the text before sending.",aiStageExecute:"Running code",aiStageSearch:"Searching the web",aiStageThinking:"Thinking…",aiStageThinkingPlain:"Thinking…",aiStageSummarizing:"Summarizing the results…",aiStagePreparing:"Preparing…",aiStageGenerating:"Generating the answer…",aiStageChecking:"Checking safety…",aiSearchUnavailable:"Web search was unavailable, so the answer was generated without search results."});
const I18N_CLEF={"ja":{"clefLabel":"端末内テキスト安全チェック（ModernBERT JA 130M）","clefSub":"通常チャットの送信前に、端末内のModernBERT JA 130Mで本文と投票の質問・選択肢を確認します。判定対象はテキストのみです。","ngWordLabel":"追加NGワードチェック（任意）","ngWordSub":"投稿後に端末内で、制御APIから取得したNGワード一覧と照合する補助機能です。FoamSparkの安全チェックとは別の機能です。"},"en":{"clefLabel":"On-device text safety check (ModernBERT JA 130M)","clefSub":"Before a normal chat post is sent, ModernBERT JA 130M checks the message text and poll questions/options on this device. Only text is checked.","ngWordLabel":"Additional NG-word check (optional)","ngWordSub":"After posting, the browser compares text locally with the list from the control API. This is separate from FoamSpark safety checks."},"zh":{"clefLabel":"设备端文本安全检查（ModernBERT JA 130M）","clefSub":"普通聊天发送前，设备端的 ModernBERT JA 130M 会检查消息文本以及投票问题和选项。只检查文本。","ngWordLabel":"附加违禁词检查（可选）","ngWordSub":"发送后，浏览器会在本地与从控制 API 获取的违禁词列表进行比对。这与 FoamSpark 的安全检查分开。"},"zh-TW":{"clefLabel":"裝置端文字安全檢查（ModernBERT JA 130M）","clefSub":"一般聊天傳送前，裝置端的 ModernBERT JA 130M 會檢查訊息文字及投票問題與選項。僅檢查文字。","ngWordLabel":"額外 NG 詞檢查（選用）","ngWordSub":"傳送後，瀏覽器會在本機比對從控制 API 取得的 NG 詞清單。這與 FoamSpark 的安全檢查分開。"},"ko":{"clefLabel":"기기 내 텍스트 안전 검사（ModernBERT JA 130M）","clefSub":"일반 채팅을 보내기 전에 기기 내 ModernBERT JA 130M이 메시지 텍스트와 투표 질문·선택지를 검사합니다. 텍스트만 검사합니다.","ngWordLabel":"추가 금칙어 검사(선택)","ngWordSub":"전송 후 브라우저에서 제어 API의 금칙어 목록과 로컬로 대조합니다. FoamSpark 안전 검사와는 별개입니다."},"es":{"clefLabel":"Comprobación de texto en el dispositivo (ModernBERT JA 130M)","clefSub":"Antes de enviar un mensaje del chat normal, ModernBERT JA 130M comprueba localmente el texto y las preguntas/opciones de las encuestas. Solo se comprueba texto.","ngWordLabel":"Comprobación adicional de palabras prohibidas (opcional)","ngWordSub":"Después del envío, el navegador compara localmente el texto con la lista de la API de control. Es independiente de la comprobación de FoamSpark."},"fr":{"clefLabel":"Contrôle du texte sur l’appareil (ModernBERT JA 130M)","clefSub":"Avant l’envoi dans le chat normal, ModernBERT JA 130M vérifie sur cet appareil le texte et les questions/options des sondages. Seul le texte est vérifié.","ngWordLabel":"Contrôle supplémentaire des mots interdits (facultatif)","ngWordSub":"Après l’envoi, le navigateur compare localement le texte à la liste de l’API de contrôle. Ce contrôle est distinct de celui de FoamSpark."},"de":{"clefLabel":"Textprüfung auf dem Gerät (ModernBERT JA 130M)","clefSub":"Vor dem Senden im normalen Chat prüft ModernBERT JA 130M Nachrichtentext und Umfragefragen/-optionen auf diesem Gerät. Nur Text wird geprüft.","ngWordLabel":"Zusätzliche Prüfung auf gesperrte Wörter (optional)","ngWordSub":"Nach dem Senden vergleicht der Browser den Text lokal mit der Liste der Steuerungs-API. Sie ist von der Sicherheitsprüfung von FoamSpark getrennt."}};Object.keys(I18N_CLEF).forEach(l=>{if(I18N[l])Object.assign(I18N[l],I18N_CLEF[l])});
const I18N_EX={"ja": {"tabLib": "ライブラリ", "tabUsers": "ユーザー", "mRoomSet": "ルームの名前・ルール変更", "mRoomStats": "このルームの状況を見る", "mCopyInv": "招待リンクをコピー", "mExpTxt": "会話を保存 (.txt)", "mExpMd": "会話をMarkdownで保存", "mExpJson": "会話をJSONで保存", "mDelRoom": "このルームを削除", "mFormDefect": "問題を報告", "mFormRequest": "機能リクエスト", "mFormCollaborator": "協力者募集", "fAll": "すべて", "fImg": "画像", "fLink": "URL", "fMine": "自分", "fPoll": "投票", "fReply": "返信", "fReact": "反応", "libTitle": "このルームのライブラリ", "libImg": "画像", "libLink": "URL", "libCode": "コード", "libStar": "お気に入り", "usersTitle": "このルームのユーザー", "usersSub": "過去2時間以内にこのルームを訪れた人が表示されます", "emptyTitle": "ここから会話をはじめよう", "emptyDesc": "メッセージや画像・お絵描き・投票を送れます。", "retryInit": "もう一度つなぎ直す", "sideNewRoom": "新しいルームを作る", "sideFav": "お気に入りルームを開く", "sideMembers": "今オンラインの人を見る", "sideCmd": "便利なコマンドや文字飾りの使い方", "sideTools": "タイマー・メモ・電卓・NGワード", "sideSettings": "設定", "sideProfile": "自分の名前・アイコン・状態を変える", "termsTab": "利用規約", "privTab": "プライバシーポリシー", "imgRevTitle": "画像の安全確認", "imgRevCancel": "キャンセル", "imgRevOk": "確認して添付"}, "en": {"tabLib": "Library", "tabUsers": "Users", "mRoomSet": "Room Name & Rules", "mRoomStats": "Room Statistics", "mCopyInv": "Copy Invite Link", "mExpTxt": "Export Chat (.txt)", "mExpMd": "Export Chat (.md)", "mExpJson": "Export Chat (.json)", "mDelRoom": "Delete Room", "mFormDefect": "Report a Problem", "mFormRequest": "Request a Feature", "mFormCollaborator": "Join as a Collaborator", "fAll": "All", "fImg": "Images", "fLink": "Links", "fMine": "Mine", "fPoll": "Polls", "fReply": "Replies", "fReact": "Reactions", "libTitle": "Room Library", "libImg": "Images", "libLink": "Links", "libCode": "Code", "libStar": "Starred", "usersTitle": "Users in This Room", "usersSub": "Showing users active in the last 2 hours", "emptyTitle": "Start the conversation", "emptyDesc": "Send messages, photos, sketches, or polls.", "retryInit": "Reconnect", "sideNewRoom": "Create New Room", "sideFav": "Favorite Rooms", "sideMembers": "Online Users", "sideCmd": "Commands & Formatting", "sideTools": "Timer, Memo, Calculator & Filters", "sideSettings": "Settings", "sideProfile": "Edit Name, Avatar & Status", "termsTab": "Terms of Service", "privTab": "Privacy Policy", "imgRevTitle": "Image Safety Check", "imgRevCancel": "Cancel", "imgRevOk": "Confirm & Attach"}, "zh": {"tabLib": "媒体库", "tabUsers": "用户", "mRoomSet": "修改房间名称与规则", "mRoomStats": "查看房间统计", "mCopyInv": "复制邀请链接", "mExpTxt": "导出聊天 (.txt)", "mExpMd": "导出 Markdown (.md)", "mExpJson": "导出 JSON (.json)", "mDelRoom": "删除此房间", "fAll": "全部", "fImg": "图片", "fLink": "链接", "fMine": "我的", "fPoll": "投票", "fReply": "回复", "fReact": "表情", "libTitle": "房间媒体库", "libImg": "图片", "libLink": "链接", "libCode": "代码", "libStar": "收藏", "usersTitle": "房间内用户", "usersSub": "显示过去2小时内访问过此房间的用户", "emptyTitle": "从这里开始聊天吧", "emptyDesc": "可发送消息、图片、涂鸦或投票。", "retryInit": "重新连接", "sideNewRoom": "创建新房间", "sideFav": "收藏的房间", "sideMembers": "当前在线用户", "sideCmd": "指令与排版指南", "sideTools": "计时器・备忘录・计算器", "sideSettings": "设置", "sideProfile": "更改昵称、头像与状态", "termsTab": "服务条款", "privTab": "隐私政策", "imgRevTitle": "图片安全确认", "imgRevCancel": "取消", "imgRevOk": "确认并附件"}, "zh-TW": {"tabLib": "媒體庫", "tabUsers": "使用者", "mRoomSet": "變更聊天室名稱與規則", "mRoomStats": "查看聊天室統計", "mCopyInv": "複製邀請連結", "mExpTxt": "匯出對話 (.txt)", "mExpMd": "匯出 Markdown (.md)", "mExpJson": "匯出 JSON (.json)", "mDelRoom": "刪除此聊天室", "fAll": "全部", "fImg": "圖片", "fLink": "連結", "fMine": "我的", "fPoll": "投票", "fReply": "回覆", "fReact": "表情", "libTitle": "聊天室媒體庫", "libImg": "圖片", "libLink": "連結", "libCode": "程式碼", "libStar": "最愛", "usersTitle": "聊天室使用者", "usersSub": "顯示過去2小時內造訪過此聊天室的使用者", "emptyTitle": "從這裡開始聊天吧", "emptyDesc": "可傳送訊息、圖片、塗鴉或投票。", "retryInit": "重新連線", "sideNewRoom": "建立新聊天室", "sideFav": "最愛聊天室", "sideMembers": "線上使用者", "sideCmd": "指令與格式說明", "sideTools": "計時器・備忘錄・計算機", "sideSettings": "設定", "sideProfile": "變更名稱、頭像與狀態", "termsTab": "服務條款", "privTab": "隱私權政策", "imgRevTitle": "圖片安全確認", "imgRevCancel": "取消", "imgRevOk": "確認並附加"}, "ko": {"tabLib": "라이브러리", "tabUsers": "사용자", "mRoomSet": "방 이름 및 규칙 변경", "mRoomStats": "방 현황 보기", "mCopyInv": "초대 링크 복사", "mExpTxt": "대화 저장 (.txt)", "mExpMd": "Markdown 저장 (.md)", "mExpJson": "JSON 저장 (.json)", "mDelRoom": "이 방 삭제", "fAll": "전체", "fImg": "이미지", "fLink": "URL", "fMine": "내 글", "fPoll": "투표", "fReply": "답장", "fReact": "반응", "libTitle": "방 라이브러리", "libImg": "이미지", "libLink": "URL", "libCode": "코드", "libStar": "즐겨찾기", "usersTitle": "방 사용자", "usersSub": "최근 2시간 이내에 방문한 사용자가 표시됩니다", "emptyTitle": "여기서 대화를 시작하세요", "emptyDesc": "메시지, 사진, 손그림, 투표를 보낼 수 있습니다.", "retryInit": "다시 연결", "sideNewRoom": "새 방 만들기", "sideFav": "즐겨찾기 방", "sideMembers": "접속 중인 사용자", "sideCmd": "명령어 및 서식 가이드", "sideTools": "타이머·메모·계산기", "sideSettings": "설정", "sideProfile": "이름·아이콘·상태 변경", "termsTab": "이용약관", "privTab": "개인정보처리방침", "imgRevTitle": "이미지 안전 확인", "imgRevCancel": "취소", "imgRevOk": "확인 후 첨부"}, "es": {"tabLib": "Biblioteca", "tabUsers": "Usuarios", "mRoomSet": "Nombre y reglas de la sala", "mRoomStats": "Estadísticas de la sala", "mCopyInv": "Copiar enlace de invitación", "mExpTxt": "Guardar chat (.txt)", "mExpMd": "Guardar Markdown (.md)", "mExpJson": "Guardar JSON (.json)", "mDelRoom": "Eliminar sala", "fAll": "Todo", "fImg": "Imágenes", "fLink": "Enlaces", "fMine": "Míos", "fPoll": "Encuestas", "fReply": "Respuestas", "fReact": "Reacciones", "libTitle": "Biblioteca de la sala", "libImg": "Imágenes", "libLink": "Enlaces", "libCode": "Código", "libStar": "Favoritos", "usersTitle": "Usuarios en esta sala", "usersSub": "Activos en las últimas 2 horas", "emptyTitle": "Inicia la conversación", "emptyDesc": "Envía mensajes, fotos, dibujos o encuestas.", "retryInit": "Reconectar", "sideNewRoom": "Nueva sala", "sideFav": "Salas favoritas", "sideMembers": "En línea", "sideCmd": "Comandos y formato", "sideTools": "Temporizador, Notas y Calculadora", "sideSettings": "Ajustes", "sideProfile": "Nombre, avatar y estado", "termsTab": "Términos", "privTab": "Privacidad", "imgRevTitle": "Revisión de imagen", "imgRevCancel": "Cancelar", "imgRevOk": "Confirmar y adjuntar"}, "fr": {"tabLib": "Bibliothèque", "tabUsers": "Utilisateurs", "mRoomSet": "Nom et règles du salon", "mRoomStats": "Statistiques du salon", "mCopyInv": "Copier le lien d'invitation", "mExpTxt": "Exporter (.txt)", "mExpMd": "Exporter (.md)", "mExpJson": "Exporter (.json)", "mDelRoom": "Supprimer le salon", "fAll": "Tout", "fImg": "Images", "fLink": "Liens", "fMine": "Moi", "fPoll": "Sondages", "fReply": "Réponses", "fReact": "Réactions", "libTitle": "Bibliothèque du salon", "libImg": "Images", "libLink": "Liens", "libCode": "Code", "libStar": "Favoris", "usersTitle": "Utilisateurs du salon", "usersSub": "Actifs au cours des 2 dernières heures", "emptyTitle": "Commencez la discussion", "emptyDesc": "Envoyez messages, photos, dessins ou sondages.", "retryInit": "Reconnecter", "sideNewRoom": "Nouveau salon", "sideFav": "Salons favoris", "sideMembers": "En ligne", "sideCmd": "Commandes & Formatage", "sideTools": "Minuteur, Notes & Calculatrice", "sideSettings": "Paramètres", "sideProfile": "Nom, avatar et statut", "termsTab": "Conditions", "privTab": "Confidentialité", "imgRevTitle": "Vérification de l'image", "imgRevCancel": "Annuler", "imgRevOk": "Confirmer et joindre"}, "de": {"tabLib": "Bibliothek", "tabUsers": "Nutzer", "mRoomSet": "Raumname & Regeln", "mRoomStats": "Raumstatistik", "mCopyInv": "Einladungslink kopieren", "mExpTxt": "Chat speichern (.txt)", "mExpMd": "Als Markdown speichern", "mExpJson": "Als JSON speichern", "mDelRoom": "Raum löschen", "fAll": "Alle", "fImg": "Bilder", "fLink": "Links", "fMine": "Meine", "fPoll": "Umfragen", "fReply": "Antworten", "fReact": "Reaktionen", "libTitle": "Raumbibliothek", "libImg": "Bilder", "libLink": "Links", "libCode": "Code", "libStar": "Favoriten", "usersTitle": "Nutzer im Raum", "usersSub": "Aktiv in den letzten 2 Stunden", "emptyTitle": "Gespräch beginnen", "emptyDesc": "Nachrichten, Fotos, Zeichnungen oder Umfragen senden.", "retryInit": "Neu verbinden", "sideNewRoom": "Neuer Raum", "sideFav": "Favoriten", "sideMembers": "Online-Nutzer", "sideCmd": "Befehle & Formatierung", "sideTools": "Timer, Notizen & Rechner", "sideSettings": "Einstellungen", "sideProfile": "Name, Avatar & Status", "termsTab": "AGB", "privTab": "Datenschutz", "imgRevTitle": "Bildprüfung", "imgRevCancel": "Abbrechen", "imgRevOk": "Bestätigen & anhängen"}};Object.keys(I18N_EX).forEach(l=>{if(I18N[l])Object.assign(I18N[l],I18N_EX[l])});
Object.assign(I18N.ja,{aiUsageTitle:"AIの利用状況",aiUsageGuest:"ゲスト",aiUsageLogin:"ログイン済み",aiUsageDynamic:"現在の利用枠は、サービス全体の混雑状況に応じて最大値から調整されます。",aiUsageRequests:"質問",aiUsageTokens:"トークン",aiUsageH5:"現在の5時間枠",aiUsageDay:"今日",aiUsageWeek:"今週",aiUsageReset:"リセット",aiUsageDisabled:"FoamSparkは現在一時停止しています。",aiUsageBlocked:"現在の利用上限または送信間隔に達しています。表示されたリセット時刻以降に再度お試しください。",aiUsageUnavailable:"AIサービスを利用できません。設定を確認してください。",aiUsageGuestHint:"ログインすると、利用できる質問数とトークン数が増えます。",aiUsageNetworkHint:"ゲスト利用には、不正利用防止のため同一ネットワークの共有上限も適用されます。",aiUsageLoginHint:"ログイン中の利用枠が適用されています。",aiFeedbackSaved:"評価を送信しました。ありがとうございます。",aiFeedbackFailed:"評価を送信できませんでした。",aiFeedbackUp:"役に立った",aiFeedbackDown:"改善が必要",aiLoginExpand:"ログインして利用枠を広げる",aiRunLogin:"ログインして実行",aiRunLoginRequired:"コード実行はFoamia Accountへのログイン後に利用できます。"});
Object.assign(I18N.en,{aiUsageTitle:"AI usage",aiUsageGuest:"Guest",aiUsageLogin:"Signed in",aiUsageDynamic:"Your current allowance may be adjusted below the maximum when shared service capacity is busy.",aiUsageRequests:"Questions",aiUsageTokens:"Tokens",aiUsageH5:"Current 5-hour window",aiUsageDay:"Today",aiUsageWeek:"This week",aiUsageReset:"Resets",aiUsageDisabled:"FoamSpark is temporarily unavailable.",aiUsageBlocked:"You have reached the current usage limit or sending interval. Please try again after the displayed reset time.",aiUsageUnavailable:"The AI service is unavailable. Please check the configuration.",aiUsageGuestHint:"Sign in to increase your question and token allowances.",aiUsageNetworkHint:"Guest access also has a shared network allowance to help prevent abuse.",aiUsageLoginHint:"Your signed-in allowance is active.",aiFeedbackSaved:"Thanks for your feedback.",aiFeedbackFailed:"Your feedback could not be sent.",aiFeedbackUp:"Helpful",aiFeedbackDown:"Needs improvement",aiLoginExpand:"Sign in for higher limits",aiRunLogin:"Sign in to run",aiRunLoginRequired:"Sign in to Foamia Account to run code."});
function T_(k){let dict;try{dict=I18N}catch(e){return k}const lang=(x&&x.lang)||"ja";const v=(dict[lang]&&dict[lang][k]);if(typeof v==="string")return v;const v2=(dict.en&&dict.en[k]);if(typeof v2==="string")return v2;const v3=dict.ja&&dict.ja[k];if(typeof v3==="string")return v3;return k} /* 8.3.47: 空文字列の辞書値(""で「表示なし」の意味)をキー名で上書きしない */
Object.assign(I18N.ja,{muteOffToast:"このルームの通知をオフにしました",muteOnToast:"このルームの通知をオンにしました",remindRegistered:"リマインダーを登録しました",scheduledRegistered:"予約送信を登録しました",mentionNotify:"あなたへのメンション",phCtrlEnter:"メッセージを入力…（Ctrl+Enterで送信）",phEnter:"メッセージを入力…（Enterで送信・Shift+Enterで改行）",pasteTooLong:"貼り付けた文章が上限（{max}字）を超えたため、超えた分は入力されませんでした",scheduledSendFailed:"予約送信失敗",reminderDelete:"リマインダーを削除"});
Object.assign(I18N.en,{muteOffToast:"Notifications muted for this room",muteOnToast:"Notifications unmuted for this room",remindRegistered:"Reminder registered",scheduledRegistered:"Scheduled message registered",mentionNotify:"You were mentioned",phCtrlEnter:"Type a message… (Ctrl+Enter to send)",phEnter:"Type a message… (Enter to send / Shift+Enter for a new line)",pasteTooLong:"Paste exceeded the {max}-character limit; the extra part was not inserted",scheduledSendFailed:"Scheduled send failed",reminderDelete:"Delete reminder"});
Object.assign(I18N.ja,{capTitle:"確認が必要です",capDesc:"自動投稿でないことを確認してください。",capLoadFail:"確認を表示できませんでした。下のリンクをお試しください。",capTryTurnstile:"reCAPTCHAが表示されない場合はこちら（Cloudflareの確認を使う）",capRetry:"ページを再読み込みして再試行する",capCancel:"キャンセル",capTurnstileLoading:"Cloudflareの確認を読み込んでいます…",capTurnstileFail:"Cloudflareの確認を表示できませんでした。"});
Object.assign(I18N.en,{muteOffToast:"Notifications muted for this room",muteOnToast:"Notifications unmuted for this room",remindRegistered:"Reminder registered",scheduledRegistered:"Scheduled message registered",mentionNotify:"You were mentioned",phCtrlEnter:"Type a message… (Ctrl+Enter to send)",phEnter:"Type a message… (Enter to send / Shift+Enter for a new line)",pasteTooLong:"Paste exceeded the {max}-character limit; the extra part was not inserted",scheduledSendFailed:"Scheduled send failed",reminderDelete:"Delete reminder"});
Object.assign(I18N.en,{capTitle:"Verification required",capDesc:"Please confirm that you are not posting automatically.",capLoadFail:"The challenge could not be displayed. Try the links below.",capTryTurnstile:"reCAPTCHA not showing? Use Cloudflare verification instead",capRetry:"Reload the page and try again",capCancel:"Cancel",capTurnstileLoading:"Loading Cloudflare challenge…",capTurnstileFail:"The Cloudflare challenge could not be displayed."});
function applyLang(){
  const lang=(x&&x.lang)||"ja";
  document.documentElement.lang=lang;
  const setI18nTxt=el=>{const k=el.dataset.i18n;if(!k)return;for(const n of el.childNodes){if(n.nodeType===3&&n.nodeValue.trim()){n.nodeValue=T_(k);return}}el.textContent=T_(k)};
  document.querySelectorAll("[data-i18n]").forEach(setI18nTxt);
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const k=el.dataset.i18nPh;if(k)el.placeholder=T_(k)});
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>{const k=el.dataset.i18nAria;if(k)el.setAttribute("aria-label",T_(k))});
  document.querySelectorAll("[data-i18n-alt]").forEach(el=>{const k=el.dataset.i18nAlt;if(k)el.alt=T_(k)});
  document.querySelectorAll("[data-i18n-title]").forEach(el=>{const k=el.dataset.i18nTitle;if(k)el.title=T_(k)});
  if(window.fmApplyIndexLang)try{window.fmApplyIndexLang()}catch(e){}
  const setModalTitle=(id,key)=>{const el=a(id);if(!el)return;const h=el.querySelector("h2");if(h)h.textContent=T_(key);const cb=el.querySelector(".modal-actions .primary[data-close], .modal-actions [data-close]");if(cb&&cb.dataset.close===id)cb.textContent=T_("close")};
  ["paletteModal","commandsModal","roomsModal","membersModal","toolsModal","profileModal","pollModal","scheduleModal","sketchModal","reportModal","legalModal","threadModal"].forEach((id,idx)=>{
    const keys=["paletteTitle","commandsTitle","roomsTitle","membersTitle","toolsTitle","profileTitle","pollTitle","scheduleTitle","sketchTitle","reportTitle","legalTitle","threadTitle"];
    setModalTitle(id,keys[idx]);
  });
  a("paletteInput")&&(a("paletteInput").placeholder=T_("palettePh"));
  a("confirmTitle")&&(a("confirmTitle").textContent=T_("confirmTitle"));
  a("confirmCancel")&&(a("confirmCancel").textContent=T_("cancel"));
  const sm=a("settingsModal");
  if(sm){
    const h2=sm.querySelector("h2");if(h2)h2.textContent=T_("settingsTitle");
    const st=sm.querySelectorAll("#settingsTabs .tab-btn");
    if(st[0])st[0].textContent=T_("tabUi");if(st[1])st[1].textContent=T_("tabA11y");if(st[2])st[2].textContent=T_("tabPrivacy");if(st[3])st[3].textContent=T_("tabSync");if(st[4])st[4].textContent=T_("tabSec");if(st[5])st[5].textContent=T_("tabInfo");
    const cb=sm.querySelector(".modal-actions .primary");if(cb)cb.textContent=T_("close");
    sm.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(key)el.textContent=T_(key)});
    const setRow=(paneId,rowIdx,titleKey,subKey)=>{
      const p=a(paneId);if(!p)return;
      const rows=p.querySelectorAll(".settings-row");const r=rows[rowIdx];if(!r)return;
      const s=r.querySelector("strong");if(s&&titleKey)s.textContent=T_(titleKey);
      const m=r.querySelector(".muted");if(m&&subKey)m.textContent=T_(subKey);
    };
    setRow("set-ui",1,"themeLabel","themeSub");setRow("set-ui",2,"fontLabel",null);setRow("set-ui",3,"shapeLabel",null);setRow("set-ui",4,"patternLabel",null);
    setRow("set-sync",0,"syncSpeedLabel","syncSpeedSub");setRow("set-sync",1,"sendKeyLabel","sendKeySub");setRow("set-sync",2,"typingTtsLabel",null);setRow("set-sync",3,"soundLabel",null);setRow("set-sync",4,"notifyLabel",null);
    setRow("set-sec",0,"clefLabel","clefSub");setRow("set-sec",1,"ngWordLabel","ngWordSub");setRow("set-sec",2,"rcReplyLabel","rcReplySub");setRow("set-sec",3,"streamerLabel","streamerSub");setRow("set-sec",4,"autoLockLabel","autoLockSub");
    setRow("set-sec",5,"faceBlurLabel",null);setRow("set-sec",6,"safeLinkLabel",null);setRow("set-sec",7,"pinLockLabel",null);setRow("set-sec",8,"lockNowLabel",null);setRow("set-sec",9,"wipeLabel",null);setRow("set-sec",10,"unmuteLabel",null);
    setRow("set-info",0,"acctLabel",null);setRow("set-info",1,"retLabel",null);setRow("set-info",2,"verLabel",null);setRow("set-info",3,"legalLabel",null);setRow("set-info",4,"adminLabel",null);
    const infoRows=a("set-info")?a("set-info").querySelectorAll(".settings-row"):[];
    if(infoRows[0]){const sp=infoRows[0].querySelector("span");if(sp)sp.textContent=T_("acctVal")}
    if(infoRows[1]){const sp=infoRows[1].querySelector("span");if(sp)sp.textContent=T_("retVal")}
    const btnMap=[["savePinBtn","setBtn"],["lockNowBtn","lockBtn"],["wipeLocalBtn","wipeBtn"],["unmuteAllBtn","unmuteBtn"],["infoTermsBtn","termsBtn"],["infoPrivacyBtn","privBtn"],["adminOpenBtn","adminBtn"]];
    btnMap.forEach(([bid,key])=>{a(bid)&&(a(bid).textContent=T_(key))});
  }
  a("langSelect")&&(a("langSelect").value=lang);
  a("embLangQuick")&&(a("embLangQuick").value=lang);
  a("embModalTitle")&&(a("embModalTitle").textContent=T_("embedTitle"));
  a("embCancelBtn")&&(a("embCancelBtn").textContent=T_("cancel"));
  a("submitEmbedBtn")&&(a("submitEmbedBtn").textContent=T_("share"));
  a("messageInput")&&(a("messageInput").placeholder=T_("msgPlaceholder"));
  const vt=document.querySelectorAll(".view-tab");
  if(vt.length>=3){
    const keys=["tabChat","tabLib","tabUsers"];
    vt.forEach((b,idx)=>{if(keys[idx])b.textContent=T_(keys[idx])});
  }
  [["menuRoomSettings","mRoomSet"],["menuRoomStats","mRoomStats"],["menuCopyInvite","mCopyInv"],["menuExportTxt","mExpTxt"],["menuExportMd","mExpMd"],["menuExportJson","mExpJson"],["menuDeleteRoom","mDelRoom"],["menuFormDefect","mFormDefect"],["menuFormRequest","mFormRequest"],["menuFormCollaborator","mFormCollaborator"],["retryInit","retryInit"],["imageReviewCancel","imgRevCancel"],["imageReviewConfirm","imgRevOk"]].forEach(([id,key])=>{a(id)&&(a(id).textContent=T_(key))});
  const sbar=a("searchBar");if(sbar){const fkeys={all:"fAll",image:"fImg",link:"fLink",mine:"fMine",poll:"fPoll",reply:"fReply",react:"fReact"};sbar.querySelectorAll("[data-filter]").forEach(btn=>{const fk=fkeys[btn.dataset.filter];if(fk)btn.textContent=T_(fk)})}
  const vlib=a("view-library");if(vlib){const st=vlib.querySelector(".sub-view-head strong");if(st)st.textContent=T_("libTitle");const lkeys={images:"libImg",links:"libLink",codes:"libCode",bookmarks:"libStar"};vlib.querySelectorAll("[data-lib]").forEach(btn=>{const lk=lkeys[btn.dataset.lib];if(lk)btn.textContent=T_(lk)})}
  const vusr=a("view-users");if(vusr){const st=vusr.querySelector(".sub-view-head strong");if(st)st.textContent=T_("usersTitle");const sb=vusr.querySelector(".sub-view-head div div");if(sb)sb.textContent=T_("usersSub")}
  const emp=a("emptyState");if(emp){const st=emp.querySelector("strong");if(st)st.textContent=T_("emptyTitle");const p=emp.querySelector("p");if(p)p.textContent=T_("emptyDesc")}
  const imr=a("imageReviewModal");if(imr){const h=imr.querySelector("h2");if(h)h.textContent=T_("imgRevTitle")}
  const ltabs=a("legalTabs");if(ltabs){const bs=ltabs.querySelectorAll("button");if(bs[0])bs[0].textContent=T_("termsTab");if(bs[1])bs[1].textContent=T_("privTab")}
  [["#newRoomDesktop,#newRoomMobile","sideNewRoom"],["#favRoomsDesktop","sideFav"],[".members-trigger","sideMembers"],[".cmd-guide-trigger","sideCmd"],[".tools-trigger","sideTools"],[".settings-trigger","sideSettings"],[".profile-trigger","sideProfile"]].forEach(([sel,key])=>{document.querySelectorAll(sel).forEach(el=>el.title=T_(key))});
  const setBtnTxt=(id,key)=>{const el=a(id);if(!el)return;for(const n of el.childNodes){if(n.nodeType===3&&n.nodeValue.trim()){n.nodeValue="\n "+T_(key)+"\n ";return}}};
  [["chooseMedia","attMedia"],["openSketchBtn","attSketch"],["openPollBtn","attPoll"],["openEmbedBtn","attEmbed"],["openMusicBtn","attMusic"],["toggleFmtMenuBtn","attText"]].forEach(([id,key])=>setBtnTxt(id,key));
  a("searchInput")&&(a("searchInput").placeholder=T_("searchPh"));
  setBtnTxt("scrollBottomBtn","scrollLatest");
  applyOptionLang();
  bt();
}
/* 8.3.42: 設定の <select> 選択肢（テーマ名・フォント・密度・音・更新速度）を中国語で自然な表記に */
const FM_OPTION_LABELS={
    "en":{"family":{"sans":"Sans-serif","round":"Rounded","serif":"Serif","mono":"Monospace"},"font":{"sm":"Small","md":"Standard","lg":"Large","xl":"Extra Large"},"density":{"normal":"Standard","compact":"Compact"},"shape":{"round":"Rounded","sharp":"Sharp","pill":"Pill","outline":"Outline","flat":"Flat"},"sound":{"bubble":"Bubble","bell":"Bell","chime":"Chime","ping":"Ping","off":"Mute"},"sync":{"300":"Ultra-fast (0.3s)","500":"Fastest (0.5s)","800":"Fast (0.8s)","1000":"Quick (1s)","1500":"Standard (1.5s)","3000":"Battery Saver (3s)"},"theme":{"light":"Aqua (Default)","dark":"Dark","ocean":"Ocean Blue","forest":"Forest Green","sunset":"Sunset","sakura":"Sakura","midnight":"Midnight","cyber":"Cyber","lavender":"Lavender","mint":"Mint","amber":"Amber (Honey)","matcha":"Matcha","coral":"Coral","monochrome":"Monochrome","nord":"Nord Dark","crimson":"Crimson","espresso":"Espresso","aurora":"Aurora","rose":"Rose","sky":"Sky","peach":"Peach","olive":"Olive","slate":"Slate","indigo":"Indigo","wine":"Wine","coffee":"Coffee","neon":"Neon","terminal":"Terminal","oled":"OLED Pure Black","highcontrast":"High Contrast","lemon":"Lemon","lime-soda":"Lime Soda","grape-soda":"Grape Soda","melon":"Melon","ramune":"Ramune","milk-tea":"Milk Tea","honey-milk":"Honey Milk","sakura-mochi":"Sakura Mochi","yogurt":"Yogurt","vanilla":"Vanilla","cider":"Cider","peach-soda":"Peach Soda","butter":"Butter","shiro":"Pure White","hc-white":"HC White","abyss":"Abyss","charcoal":"Charcoal","navy-night":"Navy Night","forest-night":"Forest Night","plum-night":"Plum Night","bordeaux":"Bordeaux","mocha-night":"Mocha Night","graphite":"Graphite","indigo-night":"Indigo Night","cyberpunk":"Cyberpunk","vampire":"Vampire","obsidian":"Obsidian","ink-blue":"Ink Blue","moss-dark":"Moss Dark","sepia-dark":"Sepia Dark","hacker":"Hacker","neon-tokyo":"Neon Tokyo","starless":"Starless Night","velvet":"Velvet","smoke":"Smoke","ocean-dark":"Ocean Dark","sunset-dark":"Sunset Dark","aurora-night":"Aurora Night","hc-yellow":"HC Yellow","hc-cyan":"HC Cyan","hc-magenta":"HC Magenta","pastel-pink":"Pastel Pink","pastel-blue":"Pastel Blue","pastel-green":"Pastel Green","pastel-purple":"Pastel Purple","pastel-yellow":"Pastel Yellow","pastel-orange":"Pastel Orange","pastel-mint":"Pastel Mint","pastel-gray":"Pastel Gray","baby-pink":"Baby Pink","baby-blue":"Baby Blue","cream-soda":"Cream Soda","lilac":"Lilac","powder":"Powder","sherbet":"Sherbet","vivid-red":"Vivid Red","vivid-blue":"Vivid Blue","vivid-green":"Vivid Green","vivid-pink":"Vivid Pink","vivid-orange":"Vivid Orange","vivid-purple":"Vivid Purple","vivid-yellow":"Vivid Yellow","vivid-cyan":"Vivid Cyan","magenta":"Magenta","electric":"Electric","tropical":"Tropical","pop":"Pop","spring":"Spring","summer":"Summer","autumn":"Autumn","winter":"Winter","rain":"Rain","snow":"Snow","thunder":"Thunder","desert":"Desert","tundra":"Tundra","savanna":"Savanna","coral-reef":"Coral Reef","waterfall":"Waterfall","volcano":"Volcano","glacier":"Glacier","meadow":"Meadow","harvest":"Harvest","monsoon":"Monsoon","first-snow":"First Snow","ai":"Indigo (Ai)","asagi":"Pale Blue (Asagi)","fuji":"Wisteria (Fuji)","akane":"Madder Red (Akane)","yamabuki":"Goldenrod (Yamabuki)","wakatake":"Young Bamboo","gunjo":"Ultramarine (Gunjo)","edo-murasaki":"Edo Purple","kuchiba":"Autumn Leaf","sakura-nezu":"Dusty Sakura","uguisu":"Olive Gray (Uguisu)","kon":"Deep Navy (Kon)","sumi":"Sumi Ink","kinari":"Ecru (Kinari)","beni":"Crimson (Beni)","moegi":"Fresh Sprout","dagashi":"Retro Candy","showa":"Showa Retro","game":"8-Bit Game","candy":"Candy","soda-pop":"Soda Pop","matsuri":"Summer Festival","yokai":"Yokai","manga":"Manga"}},
    "zh":{
      "family":{
        "sans":"黑体（无衬线）",
        "round":"圆体",
        "serif":"宋体（衬线）",
        "mono":"等宽"
      },
      "font":{
        "sm":"小",
        "md":"标准",
        "lg":"大",
        "xl":"特大"
      },
      "density":{
        "normal":"标准",
        "compact":"紧凑"
      },
      "shape":{
        "round":"圆角",
        "sharp":"直角",
        "pill":"胶囊",
        "outline":"仅边框",
        "flat":"扁平"
      },
      "sound":{
        "bubble":"泡泡音",
        "bell":"铃声",
        "chime":"钟声",
        "ping":"乒乓",
        "off":"不响"
      },
      "sync":{
        "300":"超高速 (0.3秒)",
        "500":"最快 (0.5秒)",
        "800":"快速 (0.8秒)",
        "1000":"较快 (1秒)",
        "1500":"标准 (1.5秒)",
        "3000":"省电 (3秒)"
      },
      "theme":{
        "light":"水蓝（标准）",
        "dark":"深色",
        "ocean":"海蓝",
        "forest":"森林绿",
        "sunset":"晚霞",
        "sakura":"樱花",
        "midnight":"夜空",
        "cyber":"赛博",
        "lavender":"薰衣草",
        "mint":"薄荷",
        "amber":"琥珀（蜂蜜）",
        "matcha":"抹茶",
        "coral":"珊瑚",
        "monochrome":"黑白",
        "nord":"北欧暗色",
        "crimson":"绯红",
        "espresso":"浓缩咖啡",
        "aurora":"极光",
        "rose":"玫瑰",
        "sky":"天空",
        "peach":"蜜桃",
        "olive":"橄榄",
        "slate":"石板",
        "indigo":"靛蓝",
        "wine":"酒红",
        "coffee":"咖啡",
        "neon":"霓虹",
        "terminal":"终端",
        "oled":"OLED 纯黑",
        "highcontrast":"高对比",
        "lemon":"柠檬",
        "lime-soda":"莱姆汽水",
        "grape-soda":"葡萄汽水",
        "melon":"蜜瓜",
        "ramune":"弹珠汽水",
        "milk-tea":"奶茶",
        "honey-milk":"蜂蜜牛奶",
        "sakura-mochi":"樱饼",
        "yogurt":"优酪乳",
        "vanilla":"香草",
        "cider":"汽水",
        "peach-soda":"蜜桃汽水",
        "butter":"奶油",
        "shiro":"纯白",
        "hc-white":"高对比白",
        "abyss":"深海",
        "charcoal":"炭灰",
        "navy-night":"绀夜",
        "forest-night":"森夜",
        "plum-night":"梅夜",
        "bordeaux":"波尔多",
        "mocha-night":"摩卡夜",
        "graphite":"石墨",
        "indigo-night":"蓝夜",
        "cyberpunk":"赛博朋克",
        "vampire":"吸血鬼",
        "obsidian":"黑曜",
        "ink-blue":"墨蓝",
        "moss-dark":"苔藓暗色",
        "sepia-dark":"深棕怀旧",
        "hacker":"黑客",
        "neon-tokyo":"霓虹东京",
        "starless":"无星夜",
        "velvet":"天鹅绒",
        "smoke":"烟灰",
        "ocean-dark":"深海暗色",
        "sunset-dark":"暮色",
        "aurora-night":"极光夜",
        "hc-yellow":"高对比黄",
        "hc-cyan":"高对比青",
        "hc-magenta":"高对比紫红",
        "pastel-pink":"淡粉",
        "pastel-blue":"淡蓝",
        "pastel-green":"淡绿",
        "pastel-purple":"淡紫",
        "pastel-yellow":"淡黄",
        "pastel-orange":"淡橙",
        "pastel-mint":"淡薄荷",
        "pastel-gray":"淡灰",
        "baby-pink":"婴儿粉",
        "baby-blue":"婴儿蓝",
        "cream-soda":"奶油汽水",
        "lilac":"丁香",
        "powder":"粉彩",
        "sherbet":"雪酪",
        "vivid-red":"鲜红",
        "vivid-blue":"鲜蓝",
        "vivid-green":"鲜绿",
        "vivid-pink":"鲜粉",
        "vivid-orange":"鲜橙",
        "vivid-purple":"鲜紫",
        "vivid-yellow":"鲜黄",
        "vivid-cyan":"鲜青",
        "magenta":"品红",
        "electric":"电子蓝",
        "tropical":"热带",
        "pop":"波普",
        "spring":"春",
        "summer":"夏",
        "autumn":"秋",
        "winter":"冬",
        "rain":"雨",
        "snow":"雪",
        "thunder":"雷",
        "desert":"沙漠",
        "tundra":"苔原",
        "savanna":"稀树草原",
        "coral-reef":"珊瑚礁",
        "waterfall":"瀑布",
        "volcano":"火山",
        "glacier":"冰川",
        "meadow":"草原",
        "harvest":"丰收",
        "monsoon":"梅雨",
        "first-snow":"初雪",
        "ai":"蓝",
        "asagi":"浅葱",
        "fuji":"藤",
        "akane":"茜",
        "yamabuki":"山吹",
        "wakatake":"若竹",
        "gunjo":"群青",
        "edo-murasaki":"江户紫",
        "kuchiba":"朽叶",
        "sakura-nezu":"樱鼠",
        "uguisu":"莺绿",
        "kon":"绀",
        "sumi":"墨",
        "kinari":"米白",
        "beni":"胭脂",
        "moegi":"葱绿",
        "dagashi":"怀旧零食",
        "showa":"昭和怀旧",
        "game":"游戏风",
        "candy":"糖果",
        "soda-pop":"汽水波普",
        "matsuri":"祭典",
        "yokai":"妖怪",
        "manga":"漫画"
      }
    },
    "zh-TW":{
      "family":{
        "sans":"黑體（無襯線）",
        "round":"圓體",
        "serif":"明體（襯線）",
        "mono":"等寬"
      },
      "font":{
        "sm":"小",
        "md":"標準",
        "lg":"大",
        "xl":"特大"
      },
      "density":{
        "normal":"標準",
        "compact":"緊湊"
      },
      "shape":{
        "round":"圓角",
        "sharp":"直角",
        "pill":"膠囊",
        "outline":"僅邊框",
        "flat":"扁平"
      },
      "sound":{
        "bubble":"泡泡音",
        "bell":"鈴聲",
        "chime":"鐘聲",
        "ping":"乒乓",
        "off":"不響"
      },
      "sync":{
        "300":"超高速 (0.3秒)",
        "500":"最快 (0.5秒)",
        "800":"快速 (0.8秒)",
        "1000":"較快 (1秒)",
        "1500":"標準 (1.5秒)",
        "3000":"省電 (3秒)"
      },
      "theme":{
        "light":"水藍（標準）",
        "dark":"深色",
        "ocean":"海藍",
        "forest":"森林綠",
        "sunset":"晚霞",
        "sakura":"櫻花",
        "midnight":"夜空",
        "cyber":"賽博",
        "lavender":"薰衣草",
        "mint":"薄荷",
        "amber":"琥珀（蜂蜜）",
        "matcha":"抹茶",
        "coral":"珊瑚",
        "monochrome":"黑白",
        "nord":"北歐暗色",
        "crimson":"緋紅",
        "espresso":"濃縮咖啡",
        "aurora":"極光",
        "rose":"玫瑰",
        "sky":"天空",
        "peach":"蜜桃",
        "olive":"橄欖",
        "slate":"石板",
        "indigo":"靛藍",
        "wine":"酒紅",
        "coffee":"咖啡",
        "neon":"霓虹",
        "terminal":"終端機",
        "oled":"OLED 純黑",
        "highcontrast":"高對比",
        "lemon":"檸檬",
        "lime-soda":"萊姆汽水",
        "grape-soda":"葡萄汽水",
        "melon":"蜜瓜",
        "ramune":"彈珠汽水",
        "milk-tea":"奶茶",
        "honey-milk":"蜂蜜牛奶",
        "sakura-mochi":"櫻餅",
        "yogurt":"優酪乳",
        "vanilla":"香草",
        "cider":"汽水",
        "peach-soda":"蜜桃汽水",
        "butter":"奶油",
        "shiro":"純白",
        "hc-white":"高對比白",
        "abyss":"深海",
        "charcoal":"炭灰",
        "navy-night":"紺夜",
        "forest-night":"森夜",
        "plum-night":"梅夜",
        "bordeaux":"波爾多",
        "mocha-night":"摩卡夜",
        "graphite":"石墨",
        "indigo-night":"藍夜",
        "cyberpunk":"賽博朋克",
        "vampire":"吸血鬼",
        "obsidian":"黑曜",
        "ink-blue":"墨藍",
        "moss-dark":"苔蘚暗色",
        "sepia-dark":"深棕懷舊",
        "hacker":"駭客",
        "neon-tokyo":"霓虹東京",
        "starless":"無星夜",
        "velvet":"天鵝絨",
        "smoke":"煙灰",
        "ocean-dark":"深海暗色",
        "sunset-dark":"暮色",
        "aurora-night":"極光夜",
        "hc-yellow":"高對比黃",
        "hc-cyan":"高對比青",
        "hc-magenta":"高對比紫紅",
        "pastel-pink":"淡粉",
        "pastel-blue":"淡藍",
        "pastel-green":"淡綠",
        "pastel-purple":"淡紫",
        "pastel-yellow":"淡黃",
        "pastel-orange":"淡橙",
        "pastel-mint":"淡薄荷",
        "pastel-gray":"淡灰",
        "baby-pink":"嬰兒粉",
        "baby-blue":"嬰兒藍",
        "cream-soda":"奶油汽水",
        "lilac":"丁香",
        "powder":"粉彩",
        "sherbet":"雪酪",
        "vivid-red":"鮮紅",
        "vivid-blue":"鮮藍",
        "vivid-green":"鮮綠",
        "vivid-pink":"鮮粉",
        "vivid-orange":"鮮橙",
        "vivid-purple":"鮮紫",
        "vivid-yellow":"鮮黃",
        "vivid-cyan":"鮮青",
        "magenta":"品紅",
        "electric":"電子藍",
        "tropical":"熱帶",
        "pop":"波普",
        "spring":"春",
        "summer":"夏",
        "autumn":"秋",
        "winter":"冬",
        "rain":"雨",
        "snow":"雪",
        "thunder":"雷",
        "desert":"沙漠",
        "tundra":"苔原",
        "savanna":"熱帶草原",
        "coral-reef":"珊瑚礁",
        "waterfall":"瀑布",
        "volcano":"火山",
        "glacier":"冰川",
        "meadow":"草原",
        "harvest":"豐收",
        "monsoon":"梅雨",
        "first-snow":"初雪",
        "ai":"藍",
        "asagi":"淺蔥",
        "fuji":"藤",
        "akane":"茜",
        "yamabuki":"山吹",
        "wakatake":"若竹",
        "gunjo":"群青",
        "edo-murasaki":"江戶紫",
        "kuchiba":"朽葉",
        "sakura-nezu":"櫻鼠",
        "uguisu":"鶯綠",
        "kon":"紺",
        "sumi":"墨",
        "kinari":"米白",
        "beni":"胭脂",
        "moegi":"蔥綠",
        "dagashi":"懷舊零食",
        "showa":"昭和懷舊",
        "game":"遊戲風",
        "candy":"糖果",
        "soda-pop":"汽水波普",
        "matsuri":"祭典",
        "yokai":"妖怪",
        "manga":"漫畫"
      }
    }
  };
const FM_OPTGROUP_LABELS={
  en:{"ライト":"Light","ダーク":"Dark","パステル":"Pastel","ビビッド":"Vivid","自然・季節":"Nature & Seasons","和風":"Japanese Traditional","レトロ・ネタ":"Retro & Fun"},
  zh:{"ライト":"浅色","ダーク":"深色","パステル":"粉彩","ビビッド":"鲜艳","自然・季節":"自然与季节","和風":"和风","レトロ・ネタ":"复古与趣味"},
  "zh-TW":{"ライト":"淺色","ダーク":"深色","パステル":"粉彩","ビビッド":"鮮豔","自然・季節":"自然與季節","和風":"和風","レトロ・ネタ":"復古與趣味"}
};
function applyOptionLang(){
  const lang=(x&&x.lang)||"ja";const maps=FM_OPTION_LABELS[lang]||{};
  const groups={family:"familySelect",font:"fontSelect",density:"densitySelect",shape:"shapeSelect",sound:"soundSelect",sync:"syncIntervalSelect",theme:"themeSelect"};
  for(const g in groups){
    const sel=document.getElementById(groups[g]);const m=maps[g]||{};if(!sel)continue;
    /* 原文（日本語）ラベルを初回に控え、対応表の無い言語（ja/ko/es/de/fr等）や
       対応表に無い選択肢では前言語のまま残さず原文へ戻す。 */
    sel.querySelectorAll("option").forEach(op=>{const v=op.getAttribute("value");if(op.dataset.origLabel==null)op.dataset.origLabel=op.textContent;op.textContent=m[v]||op.dataset.origLabel});
    const og=FM_OPTGROUP_LABELS[lang]||{};
    sel.querySelectorAll("optgroup").forEach(gr=>{const orig=gr.dataset.origLabel||(gr.dataset.origLabel=gr.getAttribute("label")||"");gr.setAttribute("label",og[orig]||orig)});
  }
}
const EMB_TABS=["code","url","weather","map","wiki","book"];
let embKind="code",embMusicMode="song",embSel=null,embSeq=0,embCss=!1,embStandaloneMusic=!1,embLocalId="";
const embParse=function(e){const t=String(e||"").trim()
;if(!t)return null;const spUri=fmSpotifyEmbedUrl(t);if(spUri&&/^spotify:/.test(t))return{type:"embed",src:spUri,provider:"spotify",height:fmSpotifyHeight(spUri)};let n,a="",o=0;if(/<iframe\b/i.test(t))try{const e=(new DOMParser).parseFromString(t,"text/html").querySelector("iframe");if(e){a=String(e.getAttribute("src")||"").trim()
;const t=parseInt(e.getAttribute("height"),10);t>=120&&t<=500&&(o=t)}}catch(e){return null}else a=t;if(!a||a.length>1e3)return null;try{n=new URL(a)}catch(e){return null}
if("https:"!==n.protocol)return null;let s=n.hostname.toLowerCase(),r="other";if("youtu.be"===s){const e=n.pathname.replace(/^\//,"").split("/")[0];if(!/^[a-zA-Z0-9_-]{6,32}$/.test(e))return null
;a="https://www.youtube.com/embed/"+e,r="youtube"
}else if("www.youtube.com"===s||"youtube.com"===s||"m.youtube.com"===s||"www.youtube-nocookie.com"===s||"youtube-nocookie.com"===s)if("/watch"===n.pathname){const e=n.searchParams.get("v")||""
;if(!/^[a-zA-Z0-9_-]{6,32}$/.test(e))return null;a="https://www.youtube.com/embed/"+e,r="youtube"
}else if(/^\/shorts\/[a-zA-Z0-9_-]{6,32}/.test(n.pathname))a="https://www.youtube.com/embed/"+n.pathname.split("/")[2],r="youtube";else{if(!/^\/embed\/[a-zA-Z0-9_-]+/.test(n.pathname))return null
;a=n.href,r="youtube"}else if("music.apple.com"===s||"embed.music.apple.com"===s||"itunes.apple.com"===s){/* 9.1.9.138: カード表示と同じ判定(fmAppleEmbedUrl)に統一 */const am=fmAppleEmbedUrl(n.href);if(!am)return null;a=am,r="apple_music"}else{const sp=fmSpotifyEmbedUrl(n.href);if(sp){a=sp;r="spotify";if(!o)o=fmSpotifyHeight(sp)}else a=n.href}return{
type:"embed",src:a,provider:r,height:o}};
/* 9.1.9.145: Spotify公式embed URLの検証・正規化（曲/アルバム/プレイリスト/アーティストのみ）。
   通常ページURL・intl-xx付き・embed形式・spotify: URIを受け付け、公式embed形式へ揃える。
   任意のiframeや他ホストは通さない。 */
function fmSpotifyEmbedUrl(raw){
  try{
    const t=String(raw||"").trim();
    const uri=/^spotify:(track|album|playlist|artist):([A-Za-z0-9]{10,64})$/.exec(t);
    if(uri)return "https://open.spotify.com/embed/"+uri[1]+"/"+uri[2];
    const u=new URL(t);
    if(u.protocol!=="https:"||u.hostname.toLowerCase()!=="open.spotify.com")return "";
    const m=/^\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?(?:embed\/)?(track|album|playlist|artist)\/([A-Za-z0-9]{10,64})\/?$/.exec(u.pathname);
    if(!m)return "";
    return "https://open.spotify.com/embed/"+m[1]+"/"+m[2];
  }catch{return ""}
}
function fmSpotifyHeight(embedUrl){
  return /\/embed\/track\//.test(String(embedUrl||""))?152:352;
}
function fmSpotifyFrame(embedUrl,height){
  /* 9.1.9.154: Apple Music公式embedと同じ失敗表示にする。背面にエラー＋リンク＋
     再読み込みを置き、読み込めない時だけ見せる。説明文には提供元名を出さない。 */
  const h=height>=120&&height<=500?height:fmSpotifyHeight(embedUrl);
  const outer=embMk("div","fm-music-frame");
  outer.style.cssText="position:relative;width:100%;height:"+h+"px";
  let curStop=null,wasConnected=false;
  const build=()=>{
    if(curStop)curStop();
    outer.replaceChildren();
    const back=embMk("div","fm-am-back");
    back.style.cssText="position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;text-align:center;padding:12px;box-sizing:border-box;color:var(--muted);font-size:13px;visibility:hidden";
    back.appendChild(embMk("div",null,T_("amEmbedError")));
    const row=embMk("div");
    row.style.cssText="display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center";
    const link=embMk("a","emb-link",T_("openExt"));
    link.href=String(embedUrl).replace("/embed/","/");
    link.target="_blank";link.rel="noopener noreferrer";
    const retry=embMk("button","emb-link",T_("amEmbedRetry"));
    retry.type="button";
    retry.style.cssText="background:none;border:0;padding:0;cursor:pointer;color:inherit;text-decoration:underline;font:inherit";
    retry.addEventListener("click",build);
    row.append(link,retry);
    back.appendChild(row);
    const fr=document.createElement("iframe");
    fr.src=embedUrl;
    fr.title=String(T_("openExt")||"").trim();
    fr.loading="lazy";
    fr.allowFullscreen=true;
    fr.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    fr.sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation";
    fr.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px;background:transparent;display:block;overflow:hidden";
    outer.append(back,fr);
    let loaded=false,t1=0,t2=0,io=null;
    const stop=()=>{if(t1)clearTimeout(t1);if(t2)clearTimeout(t2);t1=t2=0;if(io){io.disconnect();io=null}if(curStop===stop)curStop=null};
    curStop=stop;
    fr.addEventListener("load",()=>{loaded=true;stop();back.remove()});
    const detached=()=>wasConnected&&!outer.isConnected;
    const arm=()=>{
      if(loaded||t1)return;
      t1=setTimeout(()=>{if(detached()){stop();return}if(!loaded)back.style.visibility="visible"},6000);
      t2=setTimeout(()=>{
        if(detached()){stop();return}
        if(loaded)return;
        stop();
        back.style.visibility="visible";
        fr.remove();
      },14000);
    };
    if(typeof IntersectionObserver==="function"){
      io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){wasConnected=outer.isConnected===true;arm();if(io){io.disconnect();io=null}}else if(detached())stop()},{rootMargin:"200px"});
      io.observe(outer);
    }else arm();
  };
  build();
  return outer;
}
function embMk(tag,cls,txt){const el=document.createElement(tag);cls&&(el.className=cls);txt!=null&&(el.textContent=txt);return el}
function embFmtSec(sec){if(!isFinite(sec)||sec<0)return"0:00";const s=Math.floor(sec),m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r}
/* 9.1.9.133: 独自再生用のフェード・曲送り・先読み・保存防止は削除。 */
/* Foamia Chat 9.1.9.133: 音楽カードは独自プレイヤーをやめ、Apple Music公式埋め込み（公式embed）だけを表示する。
   c.url(music.apple.com / embed.music.apple.com)から公式embed URLを作る。
   URLが無い/変換できない場合のみタイトル+Apple Musicリンクの最小フォールバック。 */
function fmAppleEmbedUrl(raw){
  try{
    const u=new URL(String(raw||"").trim());
    if(u.protocol!=="https:")return "";
    const h=u.hostname.toLowerCase();
    if(h!=="music.apple.com"&&h!=="embed.music.apple.com"&&h!=="itunes.apple.com")return "";
    /* 9.1.9.138: ラジオ(station)は「曲を紹介する」対象外のため埋め込まない。
       9.1.9.154: IDなし・余分なパスは拒否し、国コードの大文字は小文字へ吸収する。
       クエリは曲指定の i と言語 l だけを保持し、追跡用パラメータ等は落とす。 */
    const seg=u.pathname.split("/").filter(Boolean);
    let country="";
    if(seg.length&&/^[A-Za-z]{2}$/.test(seg[0])&&/^(album|song|artist|playlist|music-video)$/.test(seg[1]||"")){
      country=seg.shift().toLowerCase();
    }
    const type=seg.shift();
    if(!/^(album|song|artist|playlist|music-video)$/.test(type||""))return "";
    if(seg.length<1||seg.length>2)return "";
    let id=seg[seg.length-1];
    if(type!=="playlist"&&/^id\d+$/.test(id))id=id.slice(2); /* 旧iTunes形式 */
    const idOk=type==="playlist"?/^pl\.[A-Za-z0-9_-]+$/.test(id):/^\d+$/.test(id);
    if(!idOk)return "";
    seg[seg.length-1]=id;
    if(seg.length===2&&!/^[A-Za-z0-9\-._~%!$&'()*+,;=:@]+$/.test(seg[0]))return "";
    const q=new URLSearchParams();
    const trackId=u.searchParams.get("i");
    if(trackId&&/^\d+$/.test(trackId))q.set("i",trackId);
    const lang=u.searchParams.get("l");
    if(lang&&/^[A-Za-z]{2}(?:-[A-Za-z]{2})?$/.test(lang))q.set("l",lang.toLowerCase());
    const qs=q.toString();
    return "https://embed.music.apple.com/"+(country?country+"/":"")+type+"/"+seg.join("/")+(qs?"?"+qs:"");
  }catch{return ""}
}
/* 9.1.9.144: 公式embedが取得できない環境（Apple Musicが規制・遮断されている等）で
   空白のiframeだけが残らないようにする。背面に「エラーが発生しました」だけを置き、
   通常時はembedに隠れて見えず、読み込めない時だけ見える形にする。
   loading=lazyの画面外iframeは読み込み自体が始まっていないため、表示されてから数える。
   中継再生はしない（公式embedか背面のエラー表示＋リンクのみ）。 */
function fmAmTitleFromUrl(raw){
  try{
    const seg=new URL(String(raw||"")).pathname.split("/").filter(Boolean);
    const ti=seg.findIndex(x=>["album","song","artist","playlist","music-video"].includes(x));
    if(ti>=0&&seg[ti+1]&&!/^(pl\.|ra\.)/.test(seg[ti+1])&&!/^\d+$/.test(seg[ti+1]))return decodeURIComponent(seg[ti+1]).replace(/-/g," ");
  }catch{}
  return "";
}
function fmAmIntroCard(c,embedUrl){
  c=c||{};
  const box=embMk("div","emb-card fm-am-fallback");
  if(c.img&&/^https:\/\//.test(c.img)){const im=embMk("img","emb-img");im.src=c.img;im.alt="";im.loading="lazy";im.decoding="async";im.onerror=()=>im.remove();box.appendChild(im)}
  const bd=embMk("div","emb-body");
  const title=c.title||fmAmTitleFromUrl(c.url||embedUrl)||"Apple Music";
  bd.appendChild(embMk("div","emb-title",title));
  if(c.sub)bd.appendChild(embMk("div","emb-sub",String(c.sub)));
  const link=embMk("a","emb-link",T_("openAm"));
  link.href=(c.url&&/^https:\/\/(?:music|embed\.music|itunes)\.apple\.com\//.test(c.url))?String(c.url).replace("https://embed.music.apple.com/","https://music.apple.com/"):(embedUrl?embedUrl.replace("https://embed.music.apple.com/","https://music.apple.com/"):"https://music.apple.com/jp/search?term="+encodeURIComponent([title,c.sub].filter(Boolean).join(" ")||"Apple Music"));
  link.target="_blank";link.rel="noopener noreferrer";
  bd.appendChild(link);box.appendChild(bd);
  return box;
}
function fmAmEmbedFrame(embedUrl,opt){
  opt=opt||{};
  const outer=embMk("div","fm-am-frame");
  /* 9.1.9.146: MV公式embedは640x360固定寸法が前提で、狭いカードにそのまま
     16:9で入れると端末によりiframe内にスクロールバーが出て下部が切れる。
     公式寸法640x360で描画し、カード幅に合わせて縮小表示して収める。 */
  outer.style.cssText="position:relative;width:100%;"+(opt.aspect?"aspect-ratio:16 / 9;overflow:hidden;border-radius:12px;":"height:"+(opt.height||175)+"px;");
  let curFr=null,curStop=null,ro=null,wasConnected=false;
  const fitMv=()=>{
    /* 9.1.9.154: 一度表示された後にDOMから外れたら監視を解除する（削除・ルーム切替での残留防止） */
    if(wasConnected&&!outer.isConnected){if(ro){ro.disconnect();ro=null}if(curStop)curStop();return}
    if(!opt.aspect||!curFr)return;
    const w=outer.clientWidth;
    if(w>0){wasConnected=true;curFr.style.transform="scale("+(w/640)+")"}
  };
  if(opt.aspect&&typeof ResizeObserver==="function"){ro=new ResizeObserver(fitMv);ro.observe(outer)}
  const build=()=>{
    if(curStop)curStop(); /* 再読み込み時は旧iframeのタイマー/IOを先に解除する */
    outer.replaceChildren();
    /* 9.1.9.144: 背面に「エラーが発生しました」だけを置く。通常時は公式embedが
       上に重なって見えず、読み込めない時だけ背面が見える。 */
    const back=embMk("div","fm-am-back");
    back.style.cssText="position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;text-align:center;padding:12px;box-sizing:border-box;color:var(--muted);font-size:13px;visibility:hidden";
    back.appendChild(embMk("div",null,T_("amEmbedError")));
    const row=embMk("div");
    row.style.cssText="display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center";
    const intro=fmAmIntroCard(opt.card||{},embedUrl);
    const link=intro.querySelector(".emb-link");
    if(link)row.appendChild(link);
    const retry=embMk("button","emb-link",T_("amEmbedRetry"));
    retry.type="button";
    retry.style.cssText="background:none;border:0;padding:0;cursor:pointer;color:inherit;text-decoration:underline;font:inherit";
    retry.addEventListener("click",build);
    row.appendChild(retry);
    back.appendChild(row);
    const fr=document.createElement("iframe");
    fr.src=embedUrl;
    fr.title=(opt.title?String(opt.title)+" - ":"")+"Apple Music";
    fr.loading="lazy";
    fr.allowFullscreen=true;
    fr.allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write";
    fr.sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation";
    fr.scrolling="no";
    fr.style.cssText=opt.aspect
      ?"position:absolute;left:0;top:0;width:640px;height:360px;max-width:none;max-height:none;border:0;background:transparent;display:block;overflow:hidden;transform-origin:0 0"
      :"position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px;background:transparent;display:block;overflow:hidden";
    curFr=fr;
    outer.append(back,fr);
    fitMv();
    if(opt.aspect&&typeof requestAnimationFrame==="function")requestAnimationFrame(fitMv);
    let loaded=false,t1=0,t2=0,io=null;
    const stop=()=>{if(t1)clearTimeout(t1);if(t2)clearTimeout(t2);t1=t2=0;if(io){io.disconnect();io=null}if(curStop===stop)curStop=null};
    curStop=stop;
    fr.addEventListener("load",()=>{loaded=true;stop();back.remove()});
    const detached=()=>wasConnected&&!outer.isConnected;
    const arm=()=>{
      if(loaded||t1)return;
      t1=setTimeout(()=>{if(detached()){stop();if(ro){ro.disconnect();ro=null}return}if(!loaded)back.style.visibility="visible"},6000);
      t2=setTimeout(()=>{
        if(detached()){stop();if(ro){ro.disconnect();ro=null}return}
        if(loaded)return;
        stop();
        back.style.visibility="visible";
        fr.remove();
      },14000);
    };
    if(typeof IntersectionObserver==="function"){
      io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){wasConnected=outer.isConnected===true;arm();if(io){io.disconnect();io=null}}else if(detached()){stop();if(ro){ro.disconnect();ro=null}}},{rootMargin:"200px"});
      io.observe(outer);
    }else arm();
  };
  build();
  return outer;
}
function embMusicCard(c){
  c=c||{};
  const mt=c.musicType||"song";
  const wrap=embMk("div","chat-embed-box fm-am-embed");
  const embedUrl=fmAppleEmbedUrl(c.embedUrl)||fmAppleEmbedUrl(c.url);
  /* 9.1.9.145: アーティストも公式embedで表示する（Matsu指定）。再生できない点はApple仕様のまま。
     141の「最低限で」に従い、高さは曲と同じ175pxの最小サイズにする。 */
  const isArtist=mt==="artist"||/\/artist\//.test(embedUrl||"")||/\/artist\//.test(String(c.url||""));
  if(isArtist&&embedUrl){
    wrap.appendChild(fmAmEmbedFrame(embedUrl,{title:c.title,card:c,height:175}));
    return wrap;
  }
  if(isArtist){
    const box=embMk("div","emb-card fm-am-artist");
    if(c.img&&/^https:\/\//.test(c.img)){const im=embMk("img","emb-img");im.src=c.img;im.alt="";im.loading="lazy";im.decoding="async";im.style.borderRadius="50%";im.onerror=()=>im.remove();box.appendChild(im)}
    const bd=embMk("div","emb-body");
    let title=c.title||"";
    if(!title){try{const seg=new URL(String(c.url||embedUrl)).pathname.split("/").filter(Boolean);const ai=seg.indexOf("artist");if(ai>=0&&seg[ai+1])title=decodeURIComponent(seg[ai+1]).replace(/-/g," ")}catch{}}
    bd.appendChild(embMk("div","emb-title",title||"Apple Music"));
    if(c.sub)bd.appendChild(embMk("div","emb-sub",String(c.sub)));
    const link=embMk("a","emb-link",T_("openAm"));
    link.href=(c.url&&/^https:\/\/(?:music|embed\.music|itunes)\.apple\.com\//.test(c.url))?String(c.url).replace("https://embed.music.apple.com/","https://music.apple.com/"):"https://music.apple.com/jp/search?term="+encodeURIComponent(title||"Apple Music");
    link.target="_blank";link.rel="noopener noreferrer";
    bd.appendChild(link);box.appendChild(bd);wrap.appendChild(box);
    return wrap;
  }
  if(embedUrl){
    const isSong=mt==="song"||/[?&]i=/.test(embedUrl),isMv=/\/music-video\//.test(embedUrl);
    wrap.appendChild(fmAmEmbedFrame(embedUrl,{title:c.title,card:c,aspect:isMv,height:isSong?175:450}));
    return wrap;
  }
  wrap.appendChild(fmAmIntroCard(c,""));
  return wrap;
}
function embCard(m){const c=m&&m.card||{};if((m&&m.kind==="music")||c.musicType||c.audio)return embMusicCard(c);if(m&&(m.kind==="podcast"||m.kind==="ebook"||m.kind==="audiobook"||m.kind==="app"))return fmAppleCard(c,m.kind);const d=embMk("div","emb-card");
if(c.img&&/^https:\/\//.test(c.img)){const im=embMk("img","emb-img");im.src=c.img,im.alt="",im.loading="lazy",im.decoding="async",im.referrerPolicy="no-referrer",d.appendChild(im)}
const bd=embMk("div","emb-body");bd.appendChild(embMk("div","emb-title",c.title||""));
c.sub&&bd.appendChild(embMk("div","emb-sub",c.sub));
(c.lines||[]).forEach(ln=>bd.appendChild(embMk("div","emb-line",ln)));
if(c.url&&/^https:\/\//.test(c.url)){const lk=embMk("a","emb-link",T_("openExt"));lk.href=c.url,lk.target="_blank",lk.rel="noopener noreferrer",bd.appendChild(lk)}
if(c.desc)bd.appendChild(embMk("div","emb-desc",c.desc));
c.src&&bd.appendChild(embMk("div","emb-src",T_("srcPrefix")+c.src));
d.appendChild(bd);
if(Array.isArray(c.shots)&&c.shots.length){const sw=embMk("div","emb-shots");c.shots.slice(0,3).forEach(u2=>{if(/^https:\/\//.test(u2)){const im=embMk("img","emb-shot");im.src=u2,im.alt="",im.loading="lazy",im.decoding="async",im.referrerPolicy="no-referrer",sw.appendChild(im)}});if(sw.children.length)d.appendChild(sw)}
if(c.map&&isFinite(c.map.lat)&&isFinite(c.map.lon)){const la=Number(c.map.lat),lo=Number(c.map.lon),fr=embMk("iframe","emb-map");fr.src="https://www.openstreetmap.org/export/embed.html?bbox="+[lo-.012,la-.008,lo+.012,la+.008].join(",")+"&layer=mapnik&marker="+la+","+lo,fr.loading="lazy",fr.referrerPolicy="no-referrer",fr.sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox",d.appendChild(fr)}
return d}
function embList(items){if(embKind==="music")return embMusicList(items);const R=a("embRes");R.replaceChildren();if(!items||!items.length){R.textContent=T_("noRes");return}
items.forEach(it=>{const b=embMk("button","emb-item");b.type="button";if(it.img&&/^https:\/\//.test(it.img)){const im=embMk("img");im.src=it.img,im.alt="",im.loading="lazy",im.decoding="async",im.referrerPolicy="no-referrer",b.appendChild(im)}
const w=embMk("div");w.style.minWidth="0";w.style.flex="1";w.append(embMk("div","emb-it",it.title),embMk("div","emb-is",it.sub||"")),b.appendChild(w);b.addEventListener("click",()=>embPick(embKind,it.key)),R.appendChild(b)})}
async function embPick(k,key){const my=++embSeq,P=a("embPrev"),mu=k==="music";embSel=null,embSyncShare();if(mu)P.replaceChildren(muPrev("skel"));else P.textContent=T_("loading");try{const c=await dt("embedPreview",u,k,key,(x&&x.lang)||"ja");if(my!==embSeq){if(mu&&P.querySelector(".mu-prev-skel"))P.replaceChildren(muPrev(null));return}embSel={kind:k,key:key,card:c},embSyncShare();if(mu){P.replaceChildren(muPrev(embCard({kind:k,card:c})));try{P.scrollIntoView({block:"nearest",behavior:"smooth"})}catch{}}else P.replaceChildren(embCard({kind:k,card:c}))}catch(e){if(my===embSeq){if(mu){P.replaceChildren(muPrev(null));document.querySelectorAll("#embRes .mu-item.is-selected").forEach(x=>x.classList.remove("is-selected"))}else P.textContent=""}gt(e.message)}}
async function embSearchRun(){const k=embKind,qv=a("embQ").value.trim(),sr=k==="music"?embMusicMode:(a("embSrc")?a("embSrc").value:"");if(!qv&&!(k==="weather"&&sr&&sr!=="om"))return void gt(T_("searchWordRequired"));
const my=++embSeq,R=a("embRes");
/* 9.1.9.145: 音楽の入力欄にSpotifyのURL/埋め込みコードを入れたら公式embedで紹介できる。
   Apple MusicのURL（曲/アルバム/アーティスト/プレイリスト/MV）もモードを問わず貼り付けで紹介できる。 */
if(k==="music"){
  /* 9.1.9.146: Apple Musicのiframe埋め込みコードや、文章中のURL貼り付けでも
     紹介できるようにする（従来は検索語として扱われ見つからなかった）。 */
  /* 9.1.9.154: 文章中のURLは先頭だけでなく全件から音楽URLを探す。
     URL直後に日本語が続く貼り付け（…/123を聴いて）にも備え、非ASCII以降を切った候補も試す。 */
  const urlInText=qv.match(/https?:\/\/[^\s<>"']+/g);
  const urlCands=[];
  (urlInText||[]).forEach(raw=>{const t=fmTrimUrl(raw)[0];urlCands.push(t);const cut=t.split(/[^\x00-\x7F]/)[0];if(cut&&cut!==t)urlCands.push(fmTrimUrl(cut)[0])});
  let amUrl=fmAppleEmbedUrl(qv)||(urlInText?fmAppleEmbedUrl(fmTrimUrl(urlInText[0])[0]):"");
  if(!amUrl)for(const cand of urlCands){amUrl=fmAppleEmbedUrl(cand);if(amUrl)break}
  if(amUrl){
    const seg=new URL(amUrl).pathname.split("/").filter(Boolean);
    const ti=seg.findIndex(x=>["album","song","artist","playlist","music-video"].includes(x));
    const mType=ti>=0?seg[ti]:"song";
    let title="";try{if(ti>=0&&seg[ti+1]&&!/^(pl\.|ra\.)/.test(seg[ti+1])&&!/^\d+$/.test(seg[ti+1]))title=decodeURIComponent(seg[ti+1]).replace(/-/g," ")}catch{}
    const card={musicType:mType,title:title||T_(mType==="playlist"?"amPlaylist":mType==="music-video"?"amVideo":mType==="album"?"amAlbum":mType==="artist"?"amArtist":"amSong"),sub:"Apple Music",url:amUrl.replace("https://embed.music.apple.com/","https://music.apple.com/"),embedUrl:amUrl,src:"Apple Music"};
    embSel={kind:"music",key:mType+":"+amUrl,card:card};embSyncShare();
    const R0=a("embRes");if(R0)R0.replaceChildren();
    const P0=a("embPrev");if(P0){P0.replaceChildren(muPrev(embCard({kind:"music",card:card})));try{P0.scrollIntoView({block:"nearest",behavior:"smooth"})}catch{}}
    return;
  }
  let spMeta=embParse(qv)||(urlInText?embParse(fmTrimUrl(urlInText[0])[0]):null);
  if(!(spMeta&&(spMeta.provider==="spotify"||spMeta.provider==="apple_music"))){
    for(const cand of urlCands){const m2=embParse(cand);if(m2&&(m2.provider==="spotify"||m2.provider==="apple_music")){spMeta=m2;break}}
  }
  if(!(spMeta&&(spMeta.provider==="spotify"||spMeta.provider==="apple_music"))){
    const uriInText=qv.match(/spotify:(?:track|album|playlist|artist):[A-Za-z0-9]{10,64}/);
    if(uriInText)spMeta=embParse(uriInText[0]);
  }
  if(spMeta&&(spMeta.provider==="spotify"||spMeta.provider==="apple_music")){
    embSel={kind:"music",key:spMeta.provider+":"+spMeta.src,embedMeta:spMeta};embSyncShare();
    const R0=a("embRes");if(R0)R0.replaceChildren();
    const P0=a("embPrev");if(P0){P0.replaceChildren(muPrev(fmEmbedPreviewNode(spMeta)));try{P0.scrollIntoView({block:"nearest",behavior:"smooth"})}catch{}}
    return;
  }
}
/* 9.1.9.141: プレイリストはiTunes Search APIに検索entityが無いため、Apple MusicプレイリストURLの貼り付けで紹介する（別提供元へ置き換えない） */
if(k==="music"&&sr==="playlist"){
  const embedUrl=fmAppleEmbedUrl(qv);
  if(embedUrl&&/\/playlist\//.test(embedUrl)){
    let title="";try{const seg=new URL(embedUrl).pathname.split("/").filter(Boolean);const pi=seg.indexOf("playlist");if(pi>=0&&seg[pi+1]&&!/^pl\./.test(seg[pi+1]))title=decodeURIComponent(seg[pi+1]).replace(/-/g," ")}catch{}
    const card={musicType:"playlist",title:title||T_("amPlaylist"),sub:"Apple Music",url:embedUrl.replace("https://embed.music.apple.com/","https://music.apple.com/"),embedUrl:embedUrl,src:"Apple Music"};
    embSel={kind:"music",key:"playlist:"+embedUrl,card:card};embSyncShare();
    if(R)R.replaceChildren();
    const P=a("embPrev");if(P){P.replaceChildren(muPrev(embCard({kind:"music",card:card})));try{P.scrollIntoView({block:"nearest",behavior:"smooth"})}catch{}}
  }else{
    embSel=null;embSyncShare();
    const P=a("embPrev");if(P)P.replaceChildren(muPrev(null));
    if(R){R.replaceChildren();const box=embMk("div","mu-empty"),ic=embMk("div","mu-empty-ico");ic.innerHTML=muSvg(MU_I.playlist,26);box.append(ic,embMk("strong",null,T_("mu_playlist_title")),embMk("p",null,T_("mu_playlist_hint")));R.appendChild(box)}
  }
  return;
}if(k==="music")embSkel(R);else R.textContent=T_("searching");try{const r=await lt("embedSearch",u,k,qv,sr,(x&&x.lang)||"ja");if(my!==embSeq)return;embList(r);if(k==="music"&&r&&r.length)muRecentAdd(qv)}catch(e){/* 9.1.9.138: 切替・再検索後に届いた古い失敗は表示しない */if(my!==embSeq)return;k==="music"?embMusicEmpty(R,"error"):R.textContent="";gt(e&&e.message||T_("mu_err_title"))}}
function ensureEmbCss(){if(embCss)return;embCss=!0;const st=document.createElement("style");st.textContent=".emb-card{display:flex;gap:10px;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface-sub);flex-wrap:wrap;text-align:left}.emb-img{width:64px;height:64px;border-radius:8px;object-fit:cover;flex:0 0 auto}.emb-body{flex:1;min-width:0}.emb-title{font-weight:700;font-size:14px;word-break:break-word}.emb-sub{font-size:12px;color:var(--muted);word-break:break-word}.emb-line{font-size:12.5px;line-height:1.5;margin-top:2px;word-break:break-word}.emb-map{width:100%;height:180px;border:0;border-radius:8px}.emb-link{display:inline-block;margin-top:6px;font-size:12px}.emb-src{font-size:10.5px;color:var(--muted);margin-top:4px}.emb-res{max-height:210px;overflow:auto;margin-top:6px}.emb-desc{font-size:12px;line-height:1.55;margin-top:5px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}.emb-shots{display:flex;gap:6px;margin-top:8px;width:100%}.emb-shot{width:32%;aspect-ratio:9/16;object-fit:cover;border-radius:8px;border:1px solid var(--border)}.emb-tracks{width:100%;margin-top:8px;border-top:1px solid var(--border)}.emb-tr{display:flex;gap:8px;align-items:center;width:100%;padding:6px 4px;border:0;background:transparent;cursor:pointer;text-align:left;color:inherit;font:inherit}.emb-tr-play{width:28px;height:28px;border-radius:50%;background:var(--teal);color:#fff;display:flex;align-items:center;justify-content:center;flex:0 0 auto;font-size:11px}.emb-tr-name{flex:1;min-width:0;font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.emb-tr-sub{font-size:11px;color:var(--muted);flex:0 0 auto}.emb-tr-time{font-size:11px;color:var(--muted);flex:0 0 auto}.emb-item{display:flex;gap:9px;align-items:center;width:100%;text-align:left;border:0;background:transparent;padding:6px 8px;border-radius:10px;cursor:pointer;color:inherit}.emb-item:hover{background:var(--surface-sub)}.emb-item img{width:42px;height:42px;border-radius:8px;object-fit:cover;flex:0 0 auto}.emb-item-ph{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#fa243c,#fb5c74);color:#fff;display:grid;place-items:center;font-size:18px;flex:0 0 auto}.emb-it{font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.emb-is{font-size:11.5px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.emb-subtabs{display:inline-flex;gap:3px;padding:3px;border-radius:999px;background:var(--surface-sub);border:1px solid var(--border);margin-bottom:8px}.emb-subtab{display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;padding:6px 12px;cursor:pointer;border-radius:999px;font-size:12px;font-weight:700;color:var(--muted)}.emb-subtab.active{background:linear-gradient(135deg,#fa243c,#fb5c74);color:#fff;box-shadow:0 2px 8px rgba(250,36,60,.28)}.chat-embed-box.is-card-wrap{border:0;background:transparent;overflow:visible}.music-card{position:relative;overflow:hidden;border-radius:24px;padding:14px 14px 12px;border:1px solid rgba(255,255,255,.22);background:#252028;color:#fff;box-shadow:0 18px 42px rgba(0,0,0,.28);text-align:center}.music-bg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(22px) saturate(1.6) brightness(.72);transform:scale(1.15);pointer-events:none}.music-scrim{position:absolute;inset:0;background:radial-gradient(circle at 50% 25%,rgba(255,255,255,.06),rgba(10,10,16,.45));pointer-events:none}.music-topbar{position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.music-badge{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.16);;color:#fff;letter-spacing:.2px}.music-am-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.16);;color:#fff !important;font-size:10.5px;font-weight:700;text-decoration:none !important;transition:background .15s}.music-am-pill:hover{background:rgba(255,255,255,.28)}.music-hero{position:relative;display:flex;flex-direction:column;align-items:center;padding:2px 6px 12px}.music-art-wrap{position:relative;margin-bottom:11px;transition:transform .35s cubic-bezier(.22,1,.36,1)}.music-card.playing .music-art-wrap{transform:scale(1.04)}.music-art{width:112px;height:112px;border-radius:16px;object-fit:cover;display:block;box-shadow:0 14px 32px rgba(0,0,0,.42),0 0 0 1px rgba(255,255,255,.18)}.music-card.is-artist .music-art{border-radius:50%}.music-art-ph{background:linear-gradient(135deg,#fa243c,#fb5c74);color:#fff;display:grid;place-items:center;font-size:40px}.music-title{font-weight:800;font-size:17.5px;line-height:1.25;letter-spacing:-.2px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.35);word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:100%}.music-sub{font-size:12.5px;font-weight:600;color:rgba(255,255,255,.84);margin-top:3px;text-shadow:0 1px 6px rgba(0,0,0,.3);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.music-meta{font-size:11px;color:rgba(255,255,255,.68);margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.music-glass-bar{position:relative;display:flex;flex-direction:column;gap:7px;padding:11px 14px 9px;border-radius:22px;background:rgba(255,255,255,.84);color:#111;border:1px solid rgba(255,255,255,.6);box-shadow:0 12px 28px rgba(0,0,0,.24);backdrop-filter:blur(24px) saturate(1.8);text-align:left}.music-ghead{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#111}.music-trans{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 6px 0}.music-tbtn{border:0;background:transparent;color:rgba(0,0,0,.72);width:34px;height:34px;border-radius:50%;display:grid;place-items:center;transition:background .15s,color .15s}.music-tbtn:hover{background:rgba(0,0,0,.08);color:#111}.music-tbtn.is-active{color:#fa243c;background:rgba(250,36,60,.12)}.mw-tbtn-sm{border:0;background:transparent;color:var(--muted);width:32px;height:32px;border-radius:50%;display:grid;place-items:center}.mw-tbtn-sm:hover{background:var(--surface-sub);color:var(--ink)}.mw-tbtn-sm.is-active{color:#fa243c;background:rgba(250,36,60,.12)}.music-play{width:38px;height:38px;border-radius:50%;border:0;background:#111;color:#fff;display:grid;place-items:center;flex:0 0 auto;box-shadow:0 4px 12px rgba(0,0,0,.2)}.music-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.music-phead{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#111}.music-now{flex:1;min-width:0;font-weight:750;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.music-time{font-variant-numeric:tabular-nums;color:rgba(0,0,0,.55);font-size:10.5px;font-weight:600;flex:0 0 auto}.music-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px;opacity:.3}.music-eq i{display:block;width:2.5px;height:4px;border-radius:2px;background:#fa243c;transition:height .2s}.music-eq.on{opacity:1}.music-eq.on i{animation:eqBar .7s ease-in-out infinite alternate}.music-eq.on i:nth-child(2){animation-delay:.2s}.music-eq.on i:nth-child(3){animation-delay:.4s}@keyframes eqBar{from{height:3px}to{height:11px}}.music-seek{width:100%;height:4px;accent-color:#111;cursor:pointer;margin:0}.music-tracks{position:relative;margin-top:10px;max-height:160px;overflow:auto;display:flex;flex-direction:column;gap:3px;padding:4px;border-radius:14px;background:rgba(0,0,0,.22);}.music-tr{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;border-radius:9px;padding:6px 9px;text-align:left;font-size:12px;color:rgba(255,255,255,.88)}.music-tr:hover:not(:disabled):not([aria-disabled='true']){background:rgba(255,255,255,.12)}.music-tr.active{background:rgba(255,255,255,.22);color:#fff;font-weight:750}.music-tr-num{width:16px;text-align:center;font-size:11px;color:rgba(255,255,255,.6);flex:0 0 auto}.music-tr.active .music-tr-num{color:#fff;font-weight:800}.music-tr-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.music-tr-tm{font-size:10.5px;color:rgba(255,255,255,.65);font-variant-numeric:tabular-nums;flex:0 0 auto}.music-foot{position:relative;display:flex;align-items:center;justify-content:center;margin-top:8px}.music-src{font-size:10px;color:rgba(255,255,255,.58)}.music-top-acts{display:flex;align-items:center;gap:6px}.music-sw-btn{border:0;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;backdrop-filter:blur(10px)}.music-card.style-widget{background:var(--surface);color:var(--ink);border:1px solid var(--border);border-radius:22px;padding:14px 16px 12px;box-shadow:0 12px 30px rgba(0,0,0,.1);text-align:left}.mw-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.mw-brand{display:flex;align-items:center;gap:3px;font-size:15px;font-weight:700;color:var(--muted);letter-spacing:-.3px}.mw-brand-label{font-size:15px;line-height:1}.mw-right{display:flex;align-items:center;gap:6px}.mw-pill-btn{border:0;width:24px;height:24px;border-radius:50%;background:var(--surface-sub);color:var(--muted);font-size:12px;display:grid;place-items:center}.mw-pill-tag{font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--surface-sub);color:var(--muted)}.mw-meta{display:flex;align-items:center;gap:11px;margin-bottom:10px}.mw-art{width:56px;height:56px;border-radius:10px;object-fit:cover;flex:0 0 auto;box-shadow:0 4px 12px rgba(0,0,0,.14)}.music-card.is-artist .mw-art{border-radius:50%}.mw-art-ph{background:linear-gradient(135deg,#fa243c,#fb5c74);color:#fff;display:grid;place-items:center;font-size:22px}.mw-info{flex:1;min-width:0}.mw-title{font-size:15px;font-weight:750;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mw-sub{font-size:13px;color:var(--muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mw-line{font-size:11px;color:var(--muted);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mw-more{width:30px;height:30px;border-radius:50%;background:var(--surface-sub);color:var(--muted);display:grid;place-items:center;text-decoration:none !important;flex:0 0 auto}.mw-more .fm-ui-icon{width:16px;height:16px}.mw-tracks{max-height:155px;overflow:auto;border-top:1px solid var(--border);margin:4px 0 8px}.mw-tr{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid var(--border);background:transparent;padding:8px 4px;text-align:left;font-size:13px;color:inherit}.mw-tr:hover:not(:disabled):not([aria-disabled='true']){background:var(--surface-sub)}.mw-tr.active{color:#fa243c;font-weight:700}.mw-tr-num{width:16px;text-align:center;font-size:12px;color:var(--muted);flex:0 0 auto}.mw-tr.active .mw-tr-num{color:#fa243c}.mw-tr-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mw-tr-tm{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums;flex:0 0 auto}.mw-prog-wrap{margin:10px 0 4px}.mw-times{display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums;margin-top:3px}.mw-trans{display:flex;align-items:center;justify-content:center;gap:26px;margin:4px 0 6px}.mw-tbtn{border:0;background:transparent;color:var(--ink);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;opacity:.88}.mw-tbtn:hover{background:var(--surface-sub);opacity:1}.mw-play-main{border:0;background:transparent;color:var(--ink);width:46px;height:46px;border-radius:50%;display:grid;place-items:center}.mw-play-main:hover{background:var(--surface-sub)}.music-card.playing .mw-tr.active .mw-tr-num{font-size:0}.music-card.playing .mw-tr.active .mw-tr-num::after{content:'ıllı';font-size:11px;letter-spacing:-1px}.mw-seek{width:100%;height:4px;accent-color:var(--ink);cursor:pointer;margin:0}.mw-open-app{display:block;text-align:center;margin-top:11px;font-size:13.5px;font-weight:800;color:var(--ink) !important;text-decoration:none !important}.mw-open-app:hover{text-decoration:underline !important}.mw-foot{text-align:right;font-size:10px;color:var(--muted);margin-top:6px}";document.head.appendChild(st)}
ensureEmbCss();
// 7.9.1: 音楽の埋め込みUI刷新（検索バー・セグメント・カード型結果・プレビュー枠）
Object.assign(I18N.ja,{mu_title:"曲を紹介する",mu_hint_title:"紹介する曲を探そう",mu_hint_body:"曲名やアーティスト名で検索して、Apple Music公式埋め込みとリンクで曲を紹介できます。",mu_recent:"最近の検索",mu_recent_clear:"消去",mu_results:"{n}件の結果",mu_none_title:"見つかりませんでした",mu_none_body:"キーワードを変えるか、曲・アルバム・アーティストを切り替えてみてください。",mu_err_title:"検索できませんでした",mu_err_body:"通信を確認して、もう一度お試しください。",mu_preview:"紹介プレビュー",mu_pick_first:"リストから選ぶと、ここにプレビューが表示されます",mu_add_q:"キューに追加",mu_lib:"履歴・お気に入り",mu_clear_q:"入力を消す"});
Object.assign(I18N.en,{mu_title:"Recommend a song",mu_hint_title:"Find a song to recommend",mu_hint_body:"Search by song or artist name to recommend it in chat with the official Apple Music embed and a link.",mu_recent:"Recent searches",mu_recent_clear:"Clear",mu_results:"{n} results",mu_none_title:"No results",mu_none_body:"Try different keywords, or switch between songs, albums and artists.",mu_err_title:"Search failed",mu_err_body:"Check your connection and try again.",mu_preview:"Preview",mu_pick_first:"Pick a result to see the Apple Music embed here",mu_add_q:"Add to queue",mu_lib:"History & favorites",mu_clear_q:"Clear"});
/* 8.3.42: 設定・ツール・法務・キュー等の固定日本語を辞書へ移行（8.3.41まで英語フォールバックだった分を含む） */
Object.assign(I18N.ja,{aiVoiceRecordRange:"録音は0.1秒以上60秒以下にしてください。",aiVoiceNoBrowser:"このブラウザーでは音声録音に対応していません。WAVファイルを選択してください。",aiVoiceRecordFailed:"録音に失敗しました。",aiVoiceStartTitle:"音声入力を開始",aiVoiceNoConvert:"音声変換に対応していません。",aiVoiceStopTitle:"録音を停止",aiVoiceRecording:"録音中です。最大60秒で自動停止します。",aiVoiceNoMic:"マイクを利用できません。ブラウザーの権限を確認してください。",clefLabel:"AI安全チェック（端末内優先・必須）",clefSub:"テキスト本文・AI質問・投票内容はまず端末内モデル（ModernBERT JA）で確認し、端末内で確認できない場合のみサーバー側（Workers AI / Sarashina Guard）へフォールバックします。画像は選択時に端末内モデルで分類し、サーバーへ送信しません。",ngWordLabel:"追加NGワードチェック（任意）",ngWordSub:"送信後に制御APIのNGワード一覧と照合する補助機能です。オフにしてもローカル／サーバーの安全チェックは有効です。",toolSwTitle:"ストップウォッチ",swToggle:"開始/停止",swReset:"0に戻す",memoSlot1:"メモ1",memoSlot2:"メモ2",memoSlot3:"メモ3",calcTitle:"かんたん電卓",lotteryTitle:"ランダムくじ引き (カンマ区切り)",lotteryDraw:"引く",snippetReplaceHint:" と書くと自動で置き換わります。",ngDesc:"この端末だけで、指定した言葉を含む投稿を隠します。運営への通報や他の人の画面には反映されません。カンマ区切り。",saveNg:"保存する",copyPublicId:"コピー",schedListTitle:"登録済み（この端末でタブを開いている間に実行）",clefBadge:"サーバー必須",ngTestBtn:"NGワード接続確認",notifySub:"ブラウザーの通知許可が必要です。タブがバックグラウンドでも、新着メッセージやリマインダーを通知します。",faceBlurSub:"端末内で検出を試みますが、写り方によって見落とすため、公開前に自分でも確認してください",safeLinkSub:"怪しいサイトから守ります",pinLockSub:"ロック中は表示内容を消去し、端末内データをパスフレーズ由来鍵で暗号化して保持します。正しいパスフレーズなしでは復号できません（8文字以上の英数字推奨）",lockNowSub:"内容を消去し、端末内データを暗号化してロックします",wipeSub:"共有パソコンを使った後などに",unmuteSub:"この端末だけで相手の投稿を隠します",acctSub:"ログイン・新規登録",acctOptional:"任意（ゲスト利用可）",retSub:"自動お掃除",legalSub:"同意事項とデータの扱い",noticeImage:"画像は投稿前に端末内で顔検出とモザイク（ぼかし）処理を主に行います。性的な不適切画像の自動分類は補助的で、モデルの読み込みや判定が完了しなくても目視確認のうえ添付できます。画像判定は万能ではなく、暴力・差別などすべての不適切表現を検出できるわけではありません。最後に投稿者自身でも確認してください。",noticeGuest:"このチャットはゲスト方式です。表示名や端末内セッションIDだけでは本人確認できず、別端末・別セッションを使った回避を完全には防げません。会話は運営者が管理する Cloudflare D1 に保存され、通常は投稿から48時間後に自動で削除されます（誰もいなくなって24時間が経過したルームの投稿も削除対象とし、最大72時間を超えて保存することはありません）。削除された投稿は復元できません。通報の確認などのため、運営者が投稿内容を閲覧する場合があります。エンドツーエンド暗号化ではありません。住所・電話番号・学校名・パスワードなどの個人情報、他人の写真や会話を投稿しないでください。メールアドレス・電話番号・カード番号らしい文字列や一部の明確な脅迫表現は、送信時にサーバー側でも拒否されます。誹謗中傷・差別・脅迫・嫌がらせ・個人情報の掲載は禁止です。問題のある投稿はメッセージの「通報」から知らせてください。管理者が確認し、必要に応じて投稿削除や一時利用制限を行います。自動チェックは一部の文字列のみで、文脈を完全に判断できません。画像は投稿前に端末内で簡易判定しますが、見落としや誤判定があります。通報後は管理者が確認します。",noticeContact:"通報への対応や投稿の削除は、運営者が行います。削除・開示の請求は support.stprlove@proton.me までご連絡ください。",cancelBtn:"キャンセル",reportSubmit:"通報する",queueTitle:"送信キュー",queueNote:"動画データ本体はキューに保存されません。未受信の場合は元ファイルから再共有してください。",queueClear:"すべて破棄",queueRetry:"失敗分を再送",legalTerms1:"本サービスはURLを知る利用者が同じルームで会話する公開型チャットです。投稿前に、禁止事項・投稿コンテンツの権利・AI安全チェックの対象・保存期間・免責の範囲をご確認ください。",legalTerms2:"サーバー側AIチェックはテキスト本文と投票の質問・選択肢が対象です。画像は通常端末内で分類しますが、端末内モデルの取得・推論に失敗した場合は自動分類をスキップし、画像をサーバーへ送信しません。画像の端末内分類は補助機能であり、安全を保証しません。",legalTerms3:"投稿は原則48時間、誰もいなくなって24時間経過後にも削除対象となり、最大でも72時間を超えて保存されません。通報・管理操作記録は最長90日、Foamia AccountのIP由来レート制限情報は最長30日を目安に保持します。",legalTermsLink:"利用規約の全文を読む",legalPriv1:"登録不要で利用できますが、匿名セッション識別子、投稿内容、在室情報、通報・制限記録、技術情報等をサービス提供・安全管理のため取り扱います。",legalPriv2:"テキスト本文・投票テキストはCloudflare Workers AIで安全チェックします。画像は通常端末内で判定し、端末内モデルが使えない場合は自動分類をスキップし、画像をサーバーへ送信しません。Firebase Authentication、Discord OAuth、Google STUN、案内ページのGoogle Analytics 4、CDNや外部埋め込みサービス等を利用する場合があります。",legalPriv3:"Foamia Accountでは、アカウントID等をD1に保存し、Firebase Authenticationで認証します。IPアドレスそのものではなく、アカウントのレート制限用にソルト付きハッシュをD1に保存します。",legalPrivLink:"プライバシーポリシーの全文を読む",syncOpt0:"超高速 (0.3秒)",syncOpt1:"最速 (0.5秒)",syncOpt2:"高速 (0.8秒)",syncOpt3:"速い (1秒)",syncOpt4:"標準 (1.5秒)",syncOpt5:"省電力 (3秒)"});
Object.assign(I18N.en,{aiVoiceRecordRange:"The recording must be between 0.1 and 60 seconds.",aiVoiceNoBrowser:"Voice recording is not supported in this browser. Choose a WAV file instead.",aiVoiceRecordFailed:"Recording failed.",aiVoiceStartTitle:"Start voice input",aiVoiceNoConvert:"Audio conversion is not supported.",aiVoiceStopTitle:"Stop recording",aiVoiceRecording:"Recording… stops automatically after 60 seconds.",aiVoiceNoMic:"The microphone is unavailable. Check the browser permissions.",clefLabel:"Server-side AI safety check (required)",clefSub:"Message text and poll questions/choices are always checked on the server by Sarashina Guard. Images are classified by the on-device model when you select them. If the model is unavailable, automatic classification is skipped and the image is never sent to the server. This text safety check cannot be turned off.",ngWordLabel:"Extra NG-word check (optional)",ngWordSub:"An auxiliary check that compares posts with the NG-word list from the control API after sending. Even when off, the Sarashina Guard safety check stays active.",toolSwTitle:"Stopwatch",swToggle:"Start/Stop",swReset:"Reset",memoSlot1:"Memo 1",memoSlot2:"Memo 2",memoSlot3:"Memo 3",calcTitle:"Quick calculator",lotteryTitle:"Random draw (comma-separated)",lotteryDraw:"Draw",snippetReplaceHint:" are replaced automatically.",ngDesc:"Hides posts containing the listed words on this device only. It does not report to the operators or affect other people's screens. Separate words with commas.",saveNg:"Save",copyPublicId:"Copy",schedListTitle:"Registered (runs while this tab is open)",clefBadge:"Server-side",ngTestBtn:"Test NG-word API",notifySub:"Browser notification permission is required. New messages and reminders are notified even when the tab is in the background.",faceBlurSub:"Detection runs on the device, but blurring can be missed depending on the photo. Check it yourself before posting.",safeLinkSub:"Protects you from suspicious sites",pinLockSub:"While locked, on-screen content is purged and on-device data is encrypted with a passphrase-derived key. It cannot be decrypted without the correct passphrase (8+ characters recommended).",lockNowSub:"Purges content and encrypts on-device data while locked.",wipeSub:"For example, after using a shared computer",unmuteSub:"Hides the other person's posts on this device only",acctSub:"Sign in / Sign up",acctOptional:"Optional (guests welcome)",retSub:"Auto cleanup",legalSub:"Consent & data handling",noticeImage:"Images are mainly processed on the device before posting: face detection and mosaic (blur). Automatic classification of sexually inappropriate images is only an assist; even if the model has not finished loading or judging, you can still attach after checking visually. Image judging is not perfect and cannot detect every inappropriate expression such as violence or discrimination. Check it yourself before posting.",noticeGuest:"This chat is guest-based. A display name and the on-device session ID alone cannot verify identity, and workarounds with another device or session cannot be fully prevented. Conversations are stored in Cloudflare D1 managed by the operators and are deleted automatically 48 hours after posting (also when a room has been empty for 24 hours, and never kept for more than 72 hours). Deleted posts cannot be restored. The operators may view post contents to handle reports. This is not end-to-end encryption. Do not post personal information such as your address, phone number, school name or passwords, or photos and conversations of other people. Strings that look like e-mail addresses, phone numbers or card numbers, and some clearly threatening phrases, are also rejected on the server when sending. Defamation, discrimination, threats, harassment and posting personal information are prohibited. Report problem posts with the message's Report action. An administrator will review and, if needed, delete posts or apply temporary restrictions. The automatic checks only cover some strings and cannot fully judge context. Images get a simple on-device check before posting, but misses and misjudgments happen. Reports are reviewed by an administrator.",noticeContact:"Reports and post deletions are handled by the operators. For deletion or disclosure requests, contact support.stprlove@proton.me.",cancelBtn:"Cancel",reportSubmit:"Report",queueTitle:"Send queue",queueNote:"Video data itself is not stored in the queue. If it was not received, share the original file again.",queueClear:"Discard all",queueRetry:"Retry failed",legalTerms1:"This service is a public chat where anyone who knows the URL can talk in the same room. Before posting, please review the prohibited actions, rights to posted content, what the AI safety checks cover, the retention period and the scope of disclaimers.",legalTerms2:"The server-side AI check covers message text and poll questions/choices. Images are usually classified on the device; if the on-device model cannot be fetched or run, automatic classification is skipped and the image is never sent to the server. The on-device image classification is an assist and does not guarantee safety.",legalTerms3:"Posts are in principle deleted after 48 hours; posts in rooms that have been empty for 24 hours are also deleted, and posts are never kept for more than 72 hours. Reports and moderation logs are kept for up to 90 days, and IP-derived rate-limit information for Foamia Account for up to about 30 days.",legalTermsLink:"Read the full Terms of Service",legalPriv1:"The service can be used without registration, but anonymous session identifiers, posted content, presence information, report and restriction records, technical information and the like are handled to provide the service and for safety management.",legalPriv2:"Message text and poll text are safety-checked with Cloudflare Workers AI. Images are usually judged on the device; when the on-device model is unavailable, automatic classification is skipped and the image is never sent to the server. Firebase Authentication, Discord OAuth, Google STUN, Google Analytics 4 on guide pages, CDNs and external embed services may be used.",legalPriv3:"For Foamia Account, the account ID and similar data are stored in D1 and authenticated with Firebase Authentication. The IP address itself is not stored; a salted hash for account rate limiting is stored in D1.",legalPrivLink:"Read the full Privacy Policy",syncOpt0:"Ultra fast (0.3 s)",syncOpt1:"Fastest (0.5 s)",syncOpt2:"Fast (0.8 s)",syncOpt3:"Fast (1 s)",syncOpt4:"Standard (1.5 s)",syncOpt5:"Power saving (3 s)"});
/* 8.3.42: 中国語（簡体字・繁体字）の完全対応 — AIパネル・音楽埋め込み・コマンド等の未訳分と既存訳の自然化 */
Object.assign(I18N.zh,{aiRun:"运行",aiRunFrameTitle:"AI 生成代码的运行结果",aiRunResult:"运行结果",aiConsoleOutput:"控制台输出",aiCloseRun:"关闭",aiAwaitOutput:"等待输出…",aiNoConsoleOutput:"没有控制台输出",aiSourcesLabel:"参考资料（{n} 条）",aiPartialNote:"回答在中途中断了。以下是已接收到的部分。",aiReadAloud:"朗读",aiGoodAnswer:"有帮助",aiPoorAnswer:"需要改进",aiRegenerate:"重新生成",aiPostToRoom:"发布到聊天",aiMiniLoginRequired:"登录后即可使用",aiMiniDescription:"先思考再回答",aiModelAuto:"Auto",aiModelAutoSub:"根据问题自动选择",aiMiniLoginTitle:"使用 3.2 mini 需要登录",aiMiniLoginRequiredToast:"3.2 mini 需登录后使用。",aiAccountSessionUnavailable:"无法验证 Foamia Account 的登录状态。请确认登录后重试。",aiGeneratingLabel:"正在进行安全检查并生成回答…",aiRequestFailed:"向 AI 发送的请求失败了。",aiStreamInterrupted:"AI 的回答中途中断了。",aiNoResponse:"未能收到回答。请稍后再试。",aiEmptyReply:"回答内容为空。",aiTimeout:"AI 回答超时。请稍等片刻再试。",aiSafetyPrefix:"安全检查：",aiLimitPrefix:"使用限制：",aiErrorPrefix:"AI 错误：",aiStopLabel:"停止",aiStoppingLabel:"正在停止…",aiStopAria:"停止生成回答",aiStoppingAria:"正在停止",aiStoppedToast:"已停止生成回答。",aiStoppedPartial:"已停止生成。以下是已完成的部分。",aiSendTitle:"发送",aiCrowdedDesc:"AI 使用繁忙，请稍等片刻再试。",aiCrowdedPos:"（排队第 {n} 位）",aiSpeakLimit:"朗读最多支持开头 700 字。",aiSpeakGenerating:"正在生成语音…",aiSpeakPlaying:"正在朗读",aiSpeakFailed:"朗读失败",aiSpeakEmpty:"语音数据为空",aiSummaryTitle:"查看思路（摘要）",aiCitationAria:"来源 {n}",aiImagePrefix:"图片：",aiTaskDone:"已完成",aiTaskTodo:"未完成",aiRunWorkerTitle:"Foamia Worker 运行结果",aiRunning:"运行中…",aiRunStatus:"正在运行代码",aiRunStarting:"正在 Worker 上运行轻量代码…",aiRunBadResponse:"无法读取 Worker 的响应。",aiRunFailedDefault:"无法运行代码。",aiRunResultPrefix:"结果：",aiRunVarsPrefix:"变量：",aiRunNoOutput:"运行完成（无输出）。",aiRunCpu:"CPU 处理时间：{ms} ms / 语句数：{n}",aiRunNote:"这是 Worker 上受限的 JavaScript。支持 const / let / console.log / return / 数值计算 / Math 函数。不支持循环、import、fetch、DOM 和文件操作。",aiRunTimeout:"请求超时。",aiRunFailedPrefix:"无法运行：",aiIdentityMissing:"无法确认本设备的识别信息。请刷新页面。",aiAuthMissing:"无法验证 Foamia Account 的登录状态。请重新登录。",aiReadFailed:"无法读取响应",aiDefaultTitle:"会话",aiAsrTooBig:"WAV 文件需小于 2MiB。",aiAsrWorking:"正在将语音转成文字…",aiAsrFailed:"语音识别失败",aiAsrDone:"转写完成。请确认内容后再发送。",aiStageExecute:"正在运行代码",aiStageSearch:"正在网上搜索",aiStageThinking:"正在思考怎么查证…",aiStageThinkingPlain:"正在思考回答…",aiStageSummarizing:"正在整理结果…",aiStagePreparing:"正在准备…",aiStageGenerating:"正在生成回答…",aiStageChecking:"正在进行安全检查…",aiSearchUnavailable:"搜索服务不可用，已在未搜索的情况下生成回答。",aiUsageTitle:"AI 使用情况",aiUsageGuest:"访客",aiUsageLogin:"已登录",aiUsageDynamic:"当前额度会根据服务整体繁忙程度，从最大值自动下调。",aiUsageRequests:"提问次数",aiUsageTokens:"Token 数",aiUsageH5:"当前 5 小时时段",aiUsageDay:"今天",aiUsageWeek:"本周",aiUsageReset:"重置",aiUsageDisabled:"FoamSpark 目前暂停服务。",aiUsageBlocked:"已达当前使用上限或发送间隔限制。请在显示的重置时间之后再试。",aiUsageUnavailable:"无法使用 AI 服务。请检查设置。",aiUsageGuestHint:"登录后可用的提问次数和 Token 数都会增加。",aiUsageNetworkHint:"为防止滥用，访客使用还受同一网络的共享上限限制。",aiUsageLoginHint:"当前适用已登录额度。",aiFeedbackSaved:"已提交评价，谢谢！",aiFeedbackFailed:"无法提交评价。",aiFeedbackUp:"有帮助",aiFeedbackDown:"需要改进",aiLoginExpand:"登录以扩大额度",aiRunLogin:"登录后运行",aiRunLoginRequired:"代码运行需登录 Foamia Account 后使用。",mu_title:"推荐歌曲",mu_hint_title:"找要推荐的歌曲",mu_hint_body:"按歌名或艺人名搜索，用 Apple Music 官方嵌入和链接在聊天中推荐歌曲。",mu_recent:"最近搜索",mu_recent_clear:"清除",mu_results:"{n} 条结果",mu_none_title:"没有找到",mu_none_body:"换个关键词试试，或在歌曲、专辑、艺人之间切换搜索。",mu_err_title:"搜索失败",mu_err_body:"请检查网络连接后再试一次。",mu_preview:"推荐预览",mu_pick_first:"从列表中选择后，预览会显示在这里",mu_add_q:"加入播放队列",mu_lib:"历史与收藏",mu_clear_q:"清空输入",aiNanoDescription:"快速回答",aiVoiceRecordRange:"录音长度需在 0.1 秒到 60 秒之间。",aiVoiceNoBrowser:"此浏览器不支持录音。请改为选择 WAV 文件。",aiVoiceRecordFailed:"录音失败。",aiVoiceStartTitle:"开始语音输入",aiVoiceNoConvert:"不支持音频转换。",aiVoiceStopTitle:"停止录音",aiVoiceRecording:"正在录音，最长 60 秒后自动停止。",aiVoiceNoMic:"无法使用麦克风。请检查浏览器权限。",clefLabel:"服务器端 AI 安全检查（必须开启）",clefSub:"消息正文以及投票的问题和选项，会由 Sarashina Guard 在服务器端强制检查。图片在选择时先由本机模型分类；如果模型不可用，会跳过自动分类，图片不会上传到服务器。用户无法关闭文本安全检查。",ngWordLabel:"追加 NG 词检查（可选）",ngWordSub:"发送后将帖子与控制 API 的 NG 词列表比对的辅助功能。即使关闭，Sarashina Guard 的安全检查仍然有效。",toolSwTitle:"秒表",swToggle:"开始/停止",swReset:"归零",memoSlot1:"笔记1",memoSlot2:"笔记2",memoSlot3:"笔记3",calcTitle:"简易计算器",lotteryTitle:"随机抽签（用逗号分隔）",lotteryDraw:"抽签",snippetReplaceHint:" 会自动替换。",ngDesc:"只会在本设备隐藏包含指定词语的帖子，不会向运营方举报，也不会影响其他人的屏幕。多个词用逗号分隔。",saveNg:"保存",copyPublicId:"复制",schedListTitle:"已登记（在本设备标签页打开期间执行）",clefBadge:"服务器端强制",ngTestBtn:"测试 NG 词连接",notifySub:"需要浏览器的通知权限。即使标签页在后台，也会通知新消息和提醒。",faceBlurSub:"本机会尝试检测人脸，但依照片情况可能漏检，发布前请自己再确认一遍",safeLinkSub:"帮您远离可疑网站",pinLockSub:"锁定时会清除画面内容，并用口令派生密钥加密本机数据。没有正确口令无法解密（建议8位以上）",lockNowSub:"清除内容并加密本机数据后锁定",wipeSub:"适合用完公用电脑等场景",unmuteSub:"只在本设备隐藏对方的帖子",acctSub:"登录 / 注册新账号",acctOptional:"可选（可游客使用）",retSub:"自动清理",legalSub:"同意事项与数据处理",noticeImage:"图片在发布前主要在本机完成人脸检测和马赛克（模糊）处理。对色情等不当图片的自动分类只是辅助功能；即使模型没有加载完或判定未完成，也可以在目视确认后添加附件。图片判定并非万能，无法检测出暴力、歧视等所有不当内容。最后请发布者本人再确认一次。",noticeGuest:"本聊天采用访客方式。仅凭显示名和设备内会话 ID 无法确认本人身份，也无法完全防止用其他设备或会话绕过限制。会话保存在运营者管理的 Cloudflare D1 中，发布 6 小时后（房间无人时为 1 小时后）自动删除，删除后无法恢复。为确认举报等事宜，运营者可能查看帖子内容。本服务不是端到端加密。请勿发布住址、电话号码、学校名、密码等个人信息，也不要发布他人的照片或对话。疑似邮箱、电话号码、银行卡号的字符串和部分明确的威胁性言论，发送时也会被服务器拒绝。禁止诽谤中伤、歧视、威胁、骚扰和发布他人个人信息。发现有问题的帖子，请通过消息的「举报」告知，管理员会确认并视情况删除帖子或进行临时使用限制。自动检查只针对部分字符串，无法完全判断语境。图片在发布前会在本机简易判定，但可能漏判或误判。举报后由管理员确认。",noticeContact:"举报的处理和帖子的删除由运营者进行。删除或公开信息的请求请联系 support.stprlove@proton.me。",cancelBtn:"取消",reportSubmit:"提交举报",queueTitle:"发送队列",queueNote:"视频本体不会保存在队列中。如对方未收到，请从原文件重新分享。",queueClear:"全部丢弃",queueRetry:"重发失败项",legalTerms1:"本服务是知道网址的任何人都可在同一房间交谈的公开型聊天。发布前请确认禁止事项、投稿内容的权利、AI 安全检查的对象、保存期限和免责范围。",legalTerms2:"服务器端 AI 检查的对象是文本正文和投票的问题、选项。图片通常在本机分类；如果本机模型下载或推理失败，会跳过自动分类，图片不会发送到服务器。图片的本机分类只是辅助功能，不保证安全。",legalTerms3:"帖子原则上 6 小时后删除；无人房间为发布 1 小时后。举报和管理操作记录最长保存 90 天，Foamia Account 基于 IP 的速率限制信息最长约 30 天。",legalTermsLink:"阅读完整服务条款",legalPriv1:"无需注册即可使用，但会为提供服务与安全管理处理匿名会话标识符、投稿内容、在室信息、举报与限制记录、技术信息等。",legalPriv2:"文本正文和投票文本通过 Cloudflare Workers AI 进行安全检查。图片通常在本机判定；本机模型不可用时会跳过自动分类，图片不会发送到服务器。可能使用 Firebase Authentication、Discord OAuth、Google STUN、指南页面的 Google Analytics 4、CDN 及外部嵌入服务等。",legalPriv3:"Foamia Account 将账号 ID 等保存在 D1，并通过 Firebase Authentication 认证。不保存 IP 地址本身，而是保存用于账号速率限制的加盐哈希值。",legalPrivLink:"阅读完整隐私政策",syncOpt0:"超高速 (0.3秒)",syncOpt1:"最快 (0.5秒)",syncOpt2:"快速 (0.8秒)",syncOpt3:"较快 (1秒)",syncOpt4:"标准 (1.5秒)",syncOpt5:"省电 (3秒)",wgPresetLabel:"安全检查灵敏度",wgPresetSub:"安全检查的严格程度",streamerLabel:"直播隐私模式",notifyLabel:"桌面通知",confirm:"确认后打开",pinLockLabel:"简易锁屏（4 位 PIN）",retVal:"消息 6 小时后自动删除（无人的房间为 1 小时）",loopAllTip:"循环: 全部",scrollLatest:"回到最新",ph_weather_jp:"日本都道府县（留空显示全部）",boot_guard:"正在准备日文文本安全模型…",boot_guard_dl:"正在下载日文文本安全模型… {n}% (首次约133MB)"});
Object.assign(I18N["zh-TW"],{aiRun:"執行",aiRunFrameTitle:"AI 產生程式碼的執行結果",aiRunResult:"執行結果",aiConsoleOutput:"主控台輸出",aiCloseRun:"關閉",aiAwaitOutput:"等待輸出…",aiNoConsoleOutput:"沒有主控台輸出",aiSourcesLabel:"參考資料（{n} 筆）",aiPartialNote:"回應在中途中斷了。以下是已接收的部分。",aiReadAloud:"朗讀",aiGoodAnswer:"有幫助",aiPoorAnswer:"需要改進",aiRegenerate:"重新產生",aiPostToRoom:"發佈到聊天",aiMiniLoginRequired:"登入後即可使用",aiMiniDescription:"先思考再回答",aiMiniLoginTitle:"使用 3.2 mini 需要登入",aiMiniLoginRequiredToast:"3.2 mini 需登入後使用。",aiAccountSessionUnavailable:"無法驗證 Foamia Account 的登入狀態。請確認登入後再試一次。",aiGeneratingLabel:"正在進行安全檢查並產生回應…",aiRequestFailed:"向 AI 發送的請求失敗了。",aiStreamInterrupted:"AI 的回應中途中斷了。",aiNoResponse:"未能收到回應。請稍後再試。",aiEmptyReply:"回應內容是空的。",aiTimeout:"AI 回應逾時。請稍候片刻再試。",aiSafetyPrefix:"安全檢查：",aiLimitPrefix:"使用限制：",aiErrorPrefix:"AI 錯誤：",aiStopLabel:"停止",aiStoppingLabel:"正在停止…",aiStopAria:"停止產生回應",aiStoppingAria:"正在停止",aiStoppedToast:"已停止產生回應。",aiStoppedPartial:"已停止產生。以下是已完成的部分。",aiSendTitle:"傳送",aiCrowdedDesc:"AI 使用量大，請稍候片刻再試。",aiCrowdedPos:"（排隊第 {n} 位）",aiSpeakLimit:"朗讀最多支援開頭 700 字。",aiSpeakGenerating:"正在產生語音…",aiSpeakPlaying:"正在朗讀",aiSpeakFailed:"朗讀失敗",aiSpeakEmpty:"語音資料是空的",aiSummaryTitle:"查看思路（摘要）",aiCitationAria:"來源 {n}",aiImagePrefix:"圖片：",aiTaskDone:"已完成",aiTaskTodo:"未完成",aiRunWorkerTitle:"Foamia Worker 執行結果",aiRunning:"執行中…",aiRunStatus:"正在執行程式碼",aiRunStarting:"正在 Worker 上執行輕量程式碼…",aiRunBadResponse:"無法讀取 Worker 的回應。",aiRunFailedDefault:"無法執行程式碼。",aiRunResultPrefix:"結果：",aiRunVarsPrefix:"變數：",aiRunNoOutput:"執行完成（沒有輸出）。",aiRunCpu:"CPU 處理時間：{ms} ms / 陳述式：{n}",aiRunNote:"這是 Worker 上受限的 JavaScript。支援 const / let / console.log / return / 數值運算 / Math 函式。不支援迴圈、import、fetch、DOM 及檔案操作。",aiRunTimeout:"請求逾時。",aiRunFailedPrefix:"無法執行：",aiIdentityMissing:"無法確認本裝置的識別資訊。請重新載入頁面。",aiAuthMissing:"無法驗證 Foamia Account 的登入狀態。請重新登入。",aiReadFailed:"無法讀取回應",aiDefaultTitle:"對話",aiAsrTooBig:"WAV 檔案需小於 2MiB。",aiAsrWorking:"正在將語音轉成文字…",aiAsrFailed:"語音辨識失敗",aiAsrDone:"轉寫完成。請確認內容後再傳送。",aiStageExecute:"正在執行程式碼",aiStageSearch:"正在網路上搜尋",aiStageThinking:"正在思考怎麼查證…",aiStageThinkingPlain:"正在思考回應…",aiStageSummarizing:"正在整理結果…",aiStagePreparing:"正在準備…",aiStageGenerating:"正在產生回應…",aiStageChecking:"正在進行安全檢查…",aiSearchUnavailable:"搜尋服務無法使用，已在未搜尋的情況下產生回應。",aiUsageTitle:"AI 使用情況",aiUsageGuest:"訪客",aiUsageLogin:"已登入",aiUsageDynamic:"目前額度會依服務整體忙碌程度，從最大值自動下調。",aiUsageRequests:"提問次數",aiUsageTokens:"Token 數",aiUsageH5:"目前 5 小時時段",aiUsageDay:"今天",aiUsageWeek:"本週",aiUsageReset:"重設",aiUsageDisabled:"FoamSpark 目前暫停服務。",aiUsageBlocked:"已達目前的使用上限或傳送間隔限制。請在顯示的重設時間之後再試。",aiUsageUnavailable:"無法使用 AI 服務。請檢查設定。",aiUsageGuestHint:"登入後可用的提問次數與 Token 數都會增加。",aiUsageNetworkHint:"為防止濫用，訪客使用也會套用同一網路的共用上限。",aiUsageLoginHint:"目前適用已登入額度。",aiFeedbackSaved:"已送出評價，謝謝！",aiFeedbackFailed:"無法送出評價。",aiFeedbackUp:"有幫助",aiFeedbackDown:"需要改進",aiLoginExpand:"登入以擴大額度",aiRunLogin:"登入後執行",aiRunLoginRequired:"程式碼執行需登入 Foamia Account 後使用。",mu_title:"推薦歌曲",mu_hint_title:"找要推薦的歌曲",mu_hint_body:"以歌名或藝人名搜尋，用 Apple Music 官方嵌入與連結在聊天中推薦歌曲。",mu_recent:"最近搜尋",mu_recent_clear:"清除",mu_results:"{n} 筆結果",mu_none_title:"找不到結果",mu_none_body:"換個關鍵字試試，或在歌曲、專輯、藝人之間切換搜尋。",mu_err_title:"搜尋失敗",mu_err_body:"請檢查網路連線後再試一次。",mu_preview:"推薦預覽",mu_pick_first:"從清單選擇後，預覽會顯示在這裡",mu_add_q:"加入播放佇列",mu_lib:"歷史與收藏",mu_clear_q:"清空輸入",aiNanoDescription:"快速回答",aiVoiceRecordRange:"錄音長度需在 0.1 秒到 60 秒之間。",aiVoiceNoBrowser:"此瀏覽器不支援錄音。請改為選擇 WAV 檔案。",aiVoiceRecordFailed:"錄音失敗。",aiVoiceStartTitle:"開始語音輸入",aiVoiceNoConvert:"不支援音訊轉換。",aiVoiceStopTitle:"停止錄音",aiVoiceRecording:"正在錄音，最長 60 秒後自動停止。",aiVoiceNoMic:"無法使用麥克風。請檢查瀏覽器權限。",clefLabel:"伺服器端 AI 安全檢查（必須開啟）",clefSub:"訊息內文以及投票的問題和選項，會由 Sarashina Guard 在伺服器端強制檢查。圖片於選擇時先由本機模型分類；若模型無法使用，會略過自動分類，圖片不會上傳到伺服器。使用者無法關閉文字安全檢查。",ngWordLabel:"附加 NG 字詞檢查（選用）",ngWordSub:"傳送後將貼文與控制 API 的 NG 字詞清單比對的輔助功能。即使關閉，Sarashina Guard 的安全檢查仍然有效。",toolSwTitle:"碼錶",swToggle:"開始/停止",swReset:"歸零",memoSlot1:"筆記1",memoSlot2:"筆記2",memoSlot3:"筆記3",calcTitle:"簡易計算機",lotteryTitle:"隨機抽籤（以逗號分隔）",lotteryDraw:"抽籤",snippetReplaceHint:" 會自動替換。",ngDesc:"只會在本裝置隱藏包含指定字詞的貼文，不會向營運方檢舉，也不會影響其他人的畫面。多個字詞以逗號分隔。",saveNg:"儲存",copyPublicId:"複製",schedListTitle:"已登記（於本裝置分頁開啟期間執行）",clefBadge:"伺服器端強制",ngTestBtn:"測試 NG 字詞連線",notifySub:"需要瀏覽器的通知權限。即使分頁在背景，也會通知新訊息和提醒。",faceBlurSub:"本機會嘗試偵測人臉，但依相片情況可能漏偵測，發布前請自己再確認一次",safeLinkSub:"幫您遠離可疑網站",pinLockSub:"鎖定時會清除畫面內容，並用密碼衍生金鑰加密本機資料。沒有正確密碼無法解密（建議8字以上）",lockNowSub:"清除內容並加密本機資料後鎖定",wipeSub:"適合用完公用電腦等情境",unmuteSub:"只在本裝置隱藏對方的貼文",acctSub:"登入 / 註冊新帳號",acctOptional:"選用（可訪客使用）",retSub:"自動清理",legalSub:"同意事項與資料處理",noticeImage:"圖片於發布前主要在本機完成人臉偵測與馬賽克（模糊）處理。對色情等不當圖片的自動分類僅為輔助；即使模型沒有載入完成或判定未結束，也可以在目視確認後附加。圖片判定並非萬能，無法偵測出暴力、歧視等所有不當內容。最後請發布者本人再次確認。",noticeGuest:"本聊天採用訪客方式。僅憑顯示名稱與裝置內工作階段 ID 無法確認本人身分，也無法完全防止用其他裝置或工作階段繞過限制。對話保存在營運者管理的 Cloudflare D1，張貼 6 小時後（聊天室無人時為 1 小時後）自動刪除，刪除後無法還原。為確認檢舉等事宜，營運者可能檢視貼文內容。本服務並非端對端加密。請勿張貼住址、電話號碼、學校名稱、密碼等個人資料，也不要張貼他人的照片或對話。疑似電子郵件、電話號碼、金融卡號的字串與部分明確的威脅性字句，傳送時也會被伺服器拒絕。禁止誹謗中傷、歧視、威脅、騷擾及張貼他人個人資料。發現有問題的貼文，請透過訊息的「檢舉」告知，管理員會確認並視情況刪除貼文或進行暫時使用限制。自動檢查僅針對部分字串，無法完全判斷語境。圖片於發布前會在本機簡易判定，但可能漏判或誤判。檢舉後由管理員確認。",noticeContact:"檢舉的處理與貼文的刪除由營運者進行。刪除或公開資訊的請求請聯絡 support.stprlove@proton.me。",cancelBtn:"取消",reportSubmit:"送出檢舉",queueTitle:"傳送佇列",queueNote:"影片資料本身不會儲存在佇列中。若對方未收到，請從原始檔案重新分享。",queueClear:"全部捨棄",queueRetry:"重送失敗項",legalTerms1:"本服務是知道網址的任何人都可在同一聊天室交談的公開型聊天。發布前請確認禁止事項、張貼內容的權利、AI 安全檢查的對象、保存期限和免責範圍。",legalTerms2:"伺服器端 AI 檢查的對象是文字內文和投票的問題、選項。圖片通常在本機分類；若本機模型下載或推論失敗，會略過自動分類，圖片不會傳送到伺服器。圖片的本機分類僅為輔助功能，不保證安全。",legalTerms3:"貼文原則上 6 小時後刪除；無人聊天室為張貼 1 小時後。檢舉和管理操作紀錄最長保存 90 天，Foamia Account 以 IP 為基礎的速率限制資訊最長約 30 天。",legalTermsLink:"閱讀完整服務條款",legalPriv1:"無需註冊即可使用，但會為提供服務與安全管理處理匿名工作階段識別碼、張貼內容、在室資訊、檢舉與限制紀錄、技術資訊等。",legalPriv2:"文字內文和投票文字透過 Cloudflare Workers AI 進行安全檢查。圖片通常在本機判定；本機模型無法使用時會略過自動分類，圖片不會傳送到伺服器。可能使用 Firebase Authentication、Discord OAuth、Google STUN、指南頁面的 Google Analytics 4、CDN 及外部嵌入服務等。",legalPriv3:"Foamia Account 將帳號 ID 等保存在 D1，並透過 Firebase Authentication 驗證。不保存 IP 位址本身，而是保存用於帳號速率限制的加鹽雜湊值。",legalPrivLink:"閱讀完整隱私權政策",syncOpt0:"超高速 (0.3秒)",syncOpt1:"最快 (0.5秒)",syncOpt2:"快速 (0.8秒)",syncOpt3:"較快 (1秒)",syncOpt4:"標準 (1.5秒)",syncOpt5:"省電 (3秒)",wgPresetLabel:"安全檢查靈敏度",wgPresetSub:"安全檢查的嚴格程度",confirm:"確認後開啟",pinLockLabel:"簡易鎖屏（4 位 PIN）",retVal:"訊息 6 小時後自動刪除（無人的聊天室為 1 小時）",ph_weather_jp:"日本都道府縣（留空顯示全部）",boot_guard:"正在準備日文文字安全模型…",boot_guard_dl:"正在下載日文文字安全模型… {n}% (首次約133MB)"});

Object.assign(I18N.ja,{
  paletteTitle:"コマンドパレット (Ctrl+P)",palettePh:"ルーム名・設定・コマンドを検索...",commandsTitle:"便利な使い方・コマンド",threadTitle:"返信スレッド",closeBtn:"閉じる",
  palRoomPrefix:"ルーム: ",palSwitch:"切り替え",palOpenSettings:"設定を開く",palOpenSettingsSub:"テーマ・同期・安全設定",palEditProfile:"プロフィール編集",palEditProfileSub:"名前・アイコン・12桁ID",palOpenTools:"ツールを開く",palOpenToolsSub:"タイマー・電卓・メモ・ルーレット",palNewRoom:"新しいルームを作る",palNewRoomSub:"ルーム作成",palLockNow:"今すぐ画面をロック",palLockNowSub:"暗号化してロック",
  cmdShortcutsHeading:"キーボードショートカット",cmdChatHeading:"チャットコマンド",scKeyUp:"上矢印キー（入力欄が空の時）",
  sc_0:"ルーム一覧",sc_1:"お気に入りルーム",sc_2:"チャット内検索",sc_3:"メッセージ入力欄へ移動",sc_4:"ルームライブラリ",sc_5:"ルームユーザー一覧",sc_6:"プロフィール",sc_7:"設定",sc_8:"新しいルーム",sc_9:"現在のルームの通知音切替",sc_10:"会話をTXT保存",sc_11:"メッセージを送信（送信設定に準拠）",sc_12:"自分の最新メッセージを編集",sc_13:"ショートカット・コマンド一覧",sc_14:"添付メニューを開く",sc_15:"画像を選択",sc_16:"チャット内検索を開く",sc_17:"最新メッセージまで移動",sc_18:"表示中の画面・ポップアップを閉じる",
  cmdDice:"サイコロ",cmdTotal:"合計",cmdCoin:"コイントス",cmdHeads:"表",cmdTails:"裏",cmdTime:"今の時刻",
  maintPostBlocked:"メンテナンス中のため、現在は投稿できません。",maintPostBlockedErr:"メンテナンス中です。終了後に再接続してください。"
});
Object.assign(I18N.en,{
  paletteTitle:"Command Palette (Ctrl+P)",palettePh:"Search rooms, settings, or commands...",commandsTitle:"Tips & Chat Commands",threadTitle:"Reply Thread",closeBtn:"Close",
  palRoomPrefix:"Room: ",palSwitch:"Switch room",palOpenSettings:"Open Settings",palOpenSettingsSub:"Theme, sync & security",palEditProfile:"Edit Profile",palEditProfileSub:"Display name, avatar & 12-digit ID",palOpenTools:"Open Tools",palOpenToolsSub:"Timer, calculator, notes & wheel",palNewRoom:"Create New Room",palNewRoomSub:"New room",palLockNow:"Lock Now",palLockNowSub:"Encrypt and lock",
  cmdShortcutsHeading:"Keyboard Shortcuts",cmdChatHeading:"Chat Commands",scKeyUp:"Up Arrow (when input is empty)",
  sc_0:"Open room list",sc_1:"Favorite rooms",sc_2:"Search in chat",sc_3:"Focus message input",sc_4:"Room library",sc_5:"Users in room",sc_6:"Edit profile",sc_7:"Open settings",sc_8:"Create new room",sc_9:"Mute/unmute current room",sc_10:"Export chat as TXT",sc_11:"Send message (per send-key setting)",sc_12:"Edit your latest message",sc_13:"Shortcuts & commands",sc_14:"Open attachment menu",sc_15:"Choose an image",sc_16:"Open chat search",sc_17:"Jump to latest message",sc_18:"Close active modal or menu",
  cmd_0:"Open this command guide",cmd_1:"Roll dice (e.g., /dice, /dice 2d6)",cmd_2:"Flip a coin (Heads or Tails)",cmd_3:"Send an action message (* Name action)",cmd_4:"Send ¯\_(ツ)_/¯",cmd_5:"Post the current time",cmd_6:"Start a countdown timer in seconds",cmd_7:"Change your display name",cmd_8:"Clear active search filter",cmd_9:"Split names into teams",cmd_10:"Split a bill per person",cmd_11:"Show today's date & year progress",cmd_12:"Days remaining until a date",cmd_13:"Show world clocks",cmd_14:"Spin the slot machine",cmd_15:"Send a hug action",cmd_16:"Rate something from 0 to 100",cmd_17:"Text formatting syntax",cmd_18:"Inline code / spoiler / quote syntax",cmd_19:"Open the current room's online users",
  cmdDice:"Dice",cmdTotal:"Total",cmdCoin:"Coin flip",cmdHeads:"Heads",cmdTails:"Tails",cmdTime:"Current time",
  maintPostBlocked:"Posting is unavailable during maintenance.",maintPostBlockedErr:"Maintenance is in progress. Please reconnect once it finishes.",
  aiBusyNote:"FoamSpark is busy right now. Please try again shortly.",
  aiPartialNote:"The response was interrupted. Here is what was received so far.",
  aiEffortLoginNote:"Sign in to adjust the thinking level.",
  aiEffortChipTitle:"Adjust thinking level",
  aiUsageDynamic:"Current allowances may scale down dynamically from their maximum when shared capacity is busy.",
  aiUsageBlocked:"You have reached the current usage limit or cooldown. Please try again after the reset time shown below.",
  aiCrowdedDesc:"FoamSpark is experiencing high traffic. Please wait a moment and try again.",
  aiStreamStalled:"The response stalled mid-stream. Please try sending your message again.",
  langSub:"Change the display language"
});

/* 8.3.44: 推論レベルスライダー・モデル固定の辞書（低/中/高のみ） */
Object.assign(I18N.ja,{aiEffortLow:"低",aiEffortMedium:"中",aiEffortHigh:"高",aiEffortFastest:"最速",aiEffortSuffix:"",aiEffortLoginNote:"ログインすると思考量を調整できます。",aiMiniFixedSub:"ログイン中は 3.2 mini で固定",aiNanoFixedToast:"ログイン中は 3.2 mini が固定で選択されます",copy:"コピー"}); /* 8.3.47: copy キー追加（AI回答のコピー操作）・キュー追加文言を辞書化 */
Object.assign(I18N.en,{aiEffortLow:"Low",aiEffortMedium:"Medium",aiEffortHigh:"High",aiEffortFastest:"Fastest",aiEffortSuffix:"",aiEffortLoginNote:"Sign in to adjust the thinking amount.",aiMiniFixedSub:"Fixed to 3.2 mini while signed in",aiNanoFixedToast:"3.2 mini is fixed while you are signed in",copy:"Copy"});
Object.assign(I18N.zh,{aiEffortLow:"低",aiEffortMedium:"中",aiEffortHigh:"高",aiEffortFastest:"最快",aiEffortSuffix:"",aiEffortLoginNote:"登录后可调整思考量。",aiMiniFixedSub:"登录期间固定使用 3.2 mini",aiNanoFixedToast:"登录期间固定使用 3.2 mini",copy:"复制"});
Object.assign(I18N["zh-TW"],{aiEffortLow:"低",aiEffortMedium:"中",aiEffortHigh:"高",aiEffortFastest:"最快",aiEffortSuffix:"",aiEffortLoginNote:"登入後可調整思考量。",aiMiniFixedSub:"登入期間固定使用 3.2 mini",aiNanoFixedToast:"登入期間固定使用 3.2 mini",copy:"複製"});
Object.assign(I18N.ko,{aiEffortLow:"낮음",aiEffortMedium:"보통",aiEffortHigh:"높음",aiEffortFastest:"가장 빠름",aiEffortSuffix:"",aiEffortLoginNote:"로그인하면 생각의 양을 조절할 수 있습니다.",aiMiniFixedSub:"로그인 중에는 3.2 mini 고정",aiNanoFixedToast:"로그인 중에는 3.2 mini가 고정됩니다",copy:"복사"});
Object.assign(I18N.es,{aiEffortLow:"Bajo",aiEffortMedium:"Medio",aiEffortHigh:"Alto",aiEffortFastest:"El más rápido",aiEffortSuffix:"",aiEffortLoginNote:"Inicia sesión para ajustar la profundidad de razonamiento.",aiMiniFixedSub:"Fijo en 3.2 mini al iniciar sesión",aiNanoFixedToast:"3.2 mini queda fijo al iniciar sesión",copy:"Copiar"});
Object.assign(I18N.fr,{aiEffortLow:"Faible",aiEffortMedium:"Moyen",aiEffortHigh:"Élevé",aiEffortFastest:"Le plus rapide",aiEffortSuffix:"",aiEffortLoginNote:"Connectez-vous pour ajuster le niveau de réflexion.",aiMiniFixedSub:"Fixé sur 3.2 mini une fois connecté",aiNanoFixedToast:"3.2 mini est fixé une fois connecté",copy:"Copier"});
Object.assign(I18N.de,{aiEffortLow:"Niedrig",aiEffortMedium:"Mittel",aiEffortHigh:"Hoch",aiEffortFastest:"Am schnellsten",aiEffortSuffix:"",aiEffortLoginNote:"Melden Sie sich an, um die Denkmenge anzupassen.",aiMiniFixedSub:"Als angemeldeter Nutzer auf 3.2 mini fest",aiNanoFixedToast:"3.2 mini ist bei Anmeldung fest ausgewählt",copy:"Kopieren"});
/* 8.3.42v2: ゲージチップ（元はモデル切替ボタン）のラベル */
Object.assign(I18N.ja,{aiEffortChipTitle:"思考量を調整"});
Object.assign(I18N.en,{aiEffortChipTitle:"Adjust the thinking amount"});
Object.assign(I18N.zh,{aiEffortChipTitle:"调整思考量"});
Object.assign(I18N["zh-TW"],{aiEffortChipTitle:"調整思考量"});
Object.assign(I18N.ko,{aiEffortChipTitle:"생각의 양 조절"});
Object.assign(I18N.es,{aiEffortChipTitle:"Ajustar la profundidad de razonamiento"});
Object.assign(I18N.fr,{aiEffortChipTitle:"Ajuster le niveau de réflexion"});
Object.assign(I18N.de,{aiEffortChipTitle:"Denkmenge anpassen"});
/* 8.3.42: 思考レベル・非公開利用枠UI・フリーズ対策の辞書 */
Object.assign(I18N.ja,{aiStatusTimeout:"FoamSparkへの接続がタイムアウトしました。もう一度お試しください。",aiStreamStalled:"応答が途中で止まってしまいました。もう一度送信してください。"});
Object.assign(I18N.en,{aiStatusTimeout:"The connection to FoamSpark timed out. Please try again.",aiStreamStalled:"The response stalled halfway. Please send your message again."});
Object.assign(I18N.zh,{aiStatusTimeout:"连接 FoamSpark 超时，请重试。",aiStreamStalled:"回复在中途停止了，请重新发送。"});
Object.assign(I18N["zh-TW"],{aiStatusTimeout:"連線 FoamSpark 逾時，請重試。",aiStreamStalled:"回應在中途停止了，請重新傳送。"});
Object.assign(I18N.ko,{aiStatusTimeout:"FoamSpark 연결이 시간 초과되었습니다. 다시 시도해 주세요.",aiStreamStalled:"응답이 도중에 멈췄습니다. 다시 보내 주세요."});
Object.assign(I18N.es,{aiStatusTimeout:"La conexión con FoamSpark agotó el tiempo de espera. Inténtalo de nuevo.",aiStreamStalled:"La respuesta se detuvo a mitad. Envía el mensaje de nuevo."});
Object.assign(I18N.fr,{aiStatusTimeout:"La connexion à FoamSpark a expiré. Veuillez réessayer.",aiStreamStalled:"La réponse s'est interrompue. Renvoyez votre message."});
Object.assign(I18N.de,{aiStatusTimeout:"Die Verbindung zu FoamSpark hat ein Timeout. Bitte erneut versuchen.",aiStreamStalled:"Die Antwort wurde unterbrochen. Bitte senden Sie die Nachricht erneut."});
/* 8.3.50: 画像添付・翻訳ツールバッジの辞書（8言語で同一キーセット） */
Object.assign(I18N.ja,{aiImageBadShape:"縦横の比率が大きすぎる画像は添付できません。",aiImageAttachTitle:"画像を添付",aiImageLoginRequired:"画像の添付はログインするとご利用いただけます。",aiImageTooMany:"添付できる画像は1枚までです。",aiImageTooLarge:"画像が大きすぎます。小さな画像でお試しください。",aiImageInvalid:"PNG・JPEG・WebP・HEIC・AVIF・SVGの画像を選んでください。",aiImageFailed:"画像を処理できませんでした。",aiImageNoText:"画像について教えてください。",aiImageRemove:"画像を取り外す",aiToolTranslateBadge:"Sarashina3.2 translate で翻訳しました",aiToolCalcBadge:"計算ツールを使用しました",aiToolSearchBadge:"Web検索を使用しました",aiToolOtherBadge:"AIツールを使用しました",aiStageVision:"画像を確認しています…"});
Object.assign(I18N.en,{aiImageBadShape:"This image\'s aspect ratio is too extreme to attach.",aiImageAttachTitle:"Attach an image",aiImageLoginRequired:"Sign in to attach images.",aiImageTooMany:"You can attach only one image.",aiImageTooLarge:"That image is too large. Try a smaller one.",aiImageInvalid:"Please choose a PNG, JPEG, WebP, HEIC, AVIF or SVG image.",aiImageFailed:"Could not process the image.",aiImageNoText:"Tell me about this image.",aiImageRemove:"Remove image",aiToolTranslateBadge:"Translated with Sarashina3.2 translate",aiToolCalcBadge:"Used the calculator tool",aiToolSearchBadge:"Used web search",aiToolOtherBadge:"Used AI tools",aiStageVision:"Inspecting the image…"});
Object.assign(I18N.zh,{aiImageBadShape:"图片长宽比过大，无法附加。",aiImageAttachTitle:"附加图片",aiImageLoginRequired:"登录后即可附加图片。",aiImageTooMany:"每次只能附加 1 张图片。",aiImageTooLarge:"图片太大了，请换一张较小的。",aiImageInvalid:"请选择 PNG 或 JPEG 图片。",aiImageFailed:"无法处理该图片。",aiImageNoText:"请告诉我关于这张图片的问题。",aiImageRemove:"移除图片",aiToolTranslateBadge:"已使用 Sarashina3.2 translate 翻译",aiToolCalcBadge:"已使用计算工具",aiToolSearchBadge:"已使用网页搜索",aiToolOtherBadge:"已使用AI工具",aiStageVision:"正在查看图片…"});
Object.assign(I18N["zh-TW"],{aiImageBadShape:"圖片長寬比過大，無法附加。",aiImageAttachTitle:"附加圖片",aiImageLoginRequired:"登入後即可附加圖片。",aiImageTooMany:"每次只能附加 1 張圖片。",aiImageTooLarge:"圖片太大了，請換一張較小的。",aiImageInvalid:"請選擇 PNG 或 JPEG 圖片。",aiImageFailed:"無法處理該圖片。",aiImageNoText:"請告訴我關於這張圖片的問題。",aiImageRemove:"移除圖片",aiToolTranslateBadge:"已使用 Sarashina3.2 translate 翻譯",aiToolCalcBadge:"已使用計算工具",aiToolSearchBadge:"已使用網頁搜尋",aiToolOtherBadge:"已使用 AI 工具",aiStageVision:"正在檢視圖片…"});
Object.assign(I18N.ko,{aiImageBadShape:"가로세로 비율이 너무 큰 이미지는 첨부할 수 없습니다.",aiImageAttachTitle:"이미지 첨부",aiImageLoginRequired:"이미지 첨부는 로그인 후 이용할 수 있습니다.",aiImageTooMany:"이미지는 한 번에 1장만 첨부할 수 있습니다.",aiImageTooLarge:"이미지가 너무 큽니다. 더 작은 이미지를 사용해 주세요.",aiImageInvalid:"PNG 또는 JPEG 이미지를 선택해 주세요.",aiImageFailed:"이미지를 처리하지 못했습니다.",aiImageNoText:"이 이미지에 대해 알려주세요.",aiImageRemove:"이미지 제거",aiToolTranslateBadge:"Sarashina3.2 translate 로 번역했습니다",aiToolCalcBadge:"계산 도구를 사용했습니다",aiToolSearchBadge:"웹 검색을 사용했습니다",aiToolOtherBadge:"AI 도구를 사용했습니다",aiStageVision:"이미지를 확인하고 있습니다…"});
Object.assign(I18N.es,{aiImageBadShape:"La proporción de esta imagen es demasiado extrema para adjuntarla.",aiImageAttachTitle:"Adjuntar imagen",aiImageLoginRequired:"Inicia sesión para adjuntar imágenes.",aiImageTooMany:"Solo puedes adjuntar una imagen.",aiImageTooLarge:"La imagen es demasiado grande. Prueba con una más pequeña.",aiImageInvalid:"Elige una imagen PNG o JPEG.",aiImageFailed:"No se pudo procesar la imagen.",aiImageNoText:"Cuéntame sobre esta imagen.",aiImageRemove:"Quitar imagen",aiToolTranslateBadge:"Traducido con Sarashina3.2 translate",aiToolCalcBadge:"Se usó la herramienta de cálculo",aiToolSearchBadge:"Se usó la búsqueda web",aiToolOtherBadge:"Se usaron herramientas de IA",aiStageVision:"Examinando la imagen…"});
Object.assign(I18N.fr,{aiImageBadShape:"Les proportions de cette image sont trop extrêmes pour la joindre.",aiImageAttachTitle:"Joindre une image",aiImageLoginRequired:"Connectez-vous pour joindre des images.",aiImageTooMany:"Vous pouvez joindre une seule image.",aiImageTooLarge:"Cette image est trop grande. Essayez-en une plus petite.",aiImageInvalid:"Choisissez une image PNG ou JPEG.",aiImageFailed:"Impossible de traiter l\'image.",aiImageNoText:"Dites-moi ce que vous voulez savoir sur cette image.",aiImageRemove:"Retirer l\'image",aiToolTranslateBadge:"Traduit avec Sarashina3.2 translate",aiToolCalcBadge:"Outil de calcul utilisé",aiToolSearchBadge:"Recherche web utilisée",aiToolOtherBadge:"Des outils d’IA ont été utilisés",aiStageVision:"Examen de l\'image…"});
Object.assign(I18N.de,{aiImageBadShape:"Das Seitenverhältnis dieses Bildes ist zu extrem zum Anhängen.",aiImageAttachTitle:"Bild anhängen",aiImageLoginRequired:"Melde dich an, um Bilder anzuhängen.",aiImageTooMany:"Es kann nur ein Bild angehängt werden.",aiImageTooLarge:"Das Bild ist zu groß. Bitte ein kleineres versuchen.",aiImageInvalid:"Bitte ein PNG- oder JPEG-Bild wählen.",aiImageFailed:"Das Bild konnte nicht verarbeitet werden.",aiImageNoText:"Erzähl mir etwas zu diesem Bild.",aiImageRemove:"Bild entfernen",aiToolTranslateBadge:"Mit Sarashina3.2 translate übersetzt",aiToolCalcBadge:"Rechenwerkzeug wurde verwendet",aiToolSearchBadge:"Websuche wurde verwendet",aiToolOtherBadge:"KI-Werkzeuge wurden verwendet",aiStageVision:"Bild wird untersucht…"});

/* 8.3.53: AIの実際のツール使用内容を回答ごとに表示（8言語） */
Object.assign(I18N.ja,{aiToolOpenBadge:"Webページ本文を確認しました",aiToolConvertBadge:"単位換算を実行しました",aiToolAnalyzeBadge:"文章を分析しました",aiToolCodeBadge:"制限付きコード実行を使用しました"});
Object.assign(I18N.en,{aiToolOpenBadge:"Read webpage content",aiToolConvertBadge:"Converted units",aiToolAnalyzeBadge:"Analyzed text",aiToolCodeBadge:"Used restricted code execution"});
Object.assign(I18N.zh,{aiToolOpenBadge:"已读取网页正文",aiToolConvertBadge:"已进行单位换算",aiToolAnalyzeBadge:"已分析文本",aiToolCodeBadge:"已使用受限代码执行"});
Object.assign(I18N["zh-TW"],{aiToolOpenBadge:"已讀取網頁內容",aiToolConvertBadge:"已進行單位換算",aiToolAnalyzeBadge:"已分析文字",aiToolCodeBadge:"已使用受限程式碼執行"});
Object.assign(I18N.ko,{aiToolOpenBadge:"웹페이지 본문을 확인했습니다",aiToolConvertBadge:"단위 변환을 실행했습니다",aiToolAnalyzeBadge:"텍스트를 분석했습니다",aiToolCodeBadge:"제한된 코드 실행을 사용했습니다"});
Object.assign(I18N.es,{aiToolOpenBadge:"Se leyó el contenido de la página",aiToolConvertBadge:"Se convirtieron las unidades",aiToolAnalyzeBadge:"Se analizó el texto",aiToolCodeBadge:"Se usó ejecución de código restringida"});
Object.assign(I18N.fr,{aiToolOpenBadge:"Contenu de la page consulté",aiToolConvertBadge:"Unités converties",aiToolAnalyzeBadge:"Texte analysé",aiToolCodeBadge:"Exécution de code limitée utilisée"});
Object.assign(I18N.de,{aiToolOpenBadge:"Webseiteninhalt gelesen",aiToolConvertBadge:"Einheiten umgerechnet",aiToolAnalyzeBadge:"Text analysiert",aiToolCodeBadge:"Begrenzte Codeausführung verwendet"});

Object.assign(I18N.ja,{aiToolJsonBadge:"JSONを検証・整形しました",aiToolTableBadge:"表データを操作しました",aiToolDataBadge:"データ形式を変換しました",aiToolCompareBadge:"文章・コードの差分を比較しました",aiToolDateBadge:"日付計算を実行しました"});
Object.assign(I18N.en,{aiToolJsonBadge:"Validated or formatted JSON",aiToolTableBadge:"Processed table data",aiToolDataBadge:"Converted data format",aiToolCompareBadge:"Compared text or code changes",aiToolDateBadge:"Calculated dates"});
Object.assign(I18N.zh,{aiToolJsonBadge:"已验证或格式化 JSON",aiToolTableBadge:"已处理表格数据",aiToolDataBadge:"已转换数据格式",aiToolCompareBadge:"已比较文本或代码差异",aiToolDateBadge:"已计算日期"});
Object.assign(I18N["zh-TW"],{aiToolJsonBadge:"已驗證或格式化 JSON",aiToolTableBadge:"已處理表格資料",aiToolDataBadge:"已轉換資料格式",aiToolCompareBadge:"已比較文字或程式碼差異",aiToolDateBadge:"已計算日期"});
Object.assign(I18N.ko,{aiToolJsonBadge:"JSON을 검증하거나 서식 지정했습니다",aiToolTableBadge:"표 데이터를 처리했습니다",aiToolDataBadge:"데이터 형식을 변환했습니다",aiToolCompareBadge:"텍스트 또는 코드 차이를 비교했습니다",aiToolDateBadge:"날짜를 계산했습니다"});
Object.assign(I18N.es,{aiToolJsonBadge:"JSON validado o formateado",aiToolTableBadge:"Se procesaron los datos de la tabla",aiToolDataBadge:"Formato de datos convertido",aiToolCompareBadge:"Cambios de texto o código comparados",aiToolDateBadge:"Fechas calculadas"});
Object.assign(I18N.fr,{aiToolJsonBadge:"JSON validé ou formaté",aiToolTableBadge:"Données tabulaires traitées",aiToolDataBadge:"Format de données converti",aiToolCompareBadge:"Différences de texte ou de code comparées",aiToolDateBadge:"Dates calculées"});
Object.assign(I18N.de,{aiToolJsonBadge:"JSON geprüft oder formatiert",aiToolTableBadge:"Tabellendaten verarbeitet",aiToolDataBadge:"Datenformat konvertiert",aiToolCompareBadge:"Text- oder Codeänderungen verglichen",aiToolDateBadge:"Datumsberechnung durchgeführt"});
/* 8.3.42: 思考レベル・非公開利用枠UI の辞書 */
Object.assign(I18N.ja,{aiThinkLow:"低",aiThinkMedium:"中",aiThinkHigh:"高",aiUsageLevelOk:"利用できます",aiUsageLevelLow:"残りわずか",aiUsageLevelFull:"上限"});
Object.assign(I18N.en,{aiThinkLow:"Low",aiThinkMedium:"Medium",aiThinkHigh:"High",aiUsageLevelOk:"Available",aiUsageLevelLow:"Almost at the limit",aiUsageLevelFull:"Limit reached"});
Object.assign(I18N.zh,{aiThinkLow:"低",aiThinkMedium:"中",aiThinkHigh:"高",aiUsageLevelOk:"可使用",aiUsageLevelLow:"即将达到上限",aiUsageLevelFull:"已达上限"});
Object.assign(I18N["zh-TW"],{aiThinkLow:"低",aiThinkMedium:"中",aiThinkHigh:"高",aiUsageLevelOk:"可使用",aiUsageLevelLow:"即將達到上限",aiUsageLevelFull:"已達上限"});
/* 8.3.90: 生成失敗状態の「再試行」ボタン */
Object.assign(I18N.ja,{aiRetry:"再試行"});Object.assign(I18N.en,{aiRetry:"Retry"});Object.assign(I18N.de,{aiRetry:"Erneut versuchen"});Object.assign(I18N.es,{aiRetry:"Reintentar"});Object.assign(I18N.fr,{aiRetry:"Réessayer"});Object.assign(I18N.ko,{aiRetry:"다시 시도"});Object.assign(I18N.zh,{aiRetry:"重试"});Object.assign(I18N["zh-TW"],{aiRetry:"重試"});Object.assign(I18N.ja,{mSetlist:"セットリスト",amSetlist:"セットリスト",ph_setlist:"アーティスト名・公演名（例: すとぷり ライブ）"});Object.assign(I18N.en,{mSetlist:"Setlist",amSetlist:"Setlist",ph_setlist:"Artist or concert name"});Object.assign(I18N.de,{mSetlist:"Setlist",amSetlist:"Setlist",ph_setlist:"Künstler oder Konzert"});Object.assign(I18N.es,{mSetlist:"Setlist",amSetlist:"Setlist",ph_setlist:"Artista o concierto"});Object.assign(I18N.fr,{mSetlist:"Setlist",amSetlist:"Setlist",ph_setlist:"Artiste ou concert"});Object.assign(I18N.ko,{mSetlist:"세트리스트",amSetlist:"세트리스트",ph_setlist:"아티스트 또는 공연명"});Object.assign(I18N.zh,{mSetlist:"现场歌单",amSetlist:"现场歌单",ph_setlist:"艺人或演出名称"});Object.assign(I18N["zh-TW"],{mSetlist:"現場歌單",amSetlist:"現場歌單",ph_setlist:"藝人或演出名稱"});
Object.assign(I18N.ja,{mu_playlist_title:"プレイリストを紹介",mu_playlist_hint:"Apple MusicのプレイリストURLを貼り付けると、公式埋め込みとリンクで紹介できます。"});
Object.assign(I18N.en,{mu_playlist_title:"Recommend a playlist",mu_playlist_hint:"Paste an Apple Music playlist URL to recommend it with the official embed and a link."});
Object.assign(I18N.zh,{mu_playlist_title:"推荐歌单",mu_playlist_hint:"粘贴 Apple Music 歌单 URL，即可用官方嵌入和链接推荐。"});
Object.assign(I18N["zh-TW"],{mu_playlist_title:"推薦歌單",mu_playlist_hint:"貼上 Apple Music 歌單 URL，即可用官方嵌入和連結推薦。"});
Object.assign(I18N.ko,{mu_playlist_title:"플레이리스트 소개",mu_playlist_hint:"Apple Music 플레이리스트 URL을 붙여넣으면 공식 임베드와 링크로 소개할 수 있습니다."});
Object.assign(I18N.es,{mu_playlist_title:"Recomendar una playlist",mu_playlist_hint:"Pega la URL de una playlist de Apple Music para recomendarla con el embed oficial y un enlace."});
Object.assign(I18N.de,{mu_playlist_title:"Playlist empfehlen",mu_playlist_hint:"Füge die URL einer Apple-Music-Playlist ein, um sie mit dem offiziellen Embed und einem Link zu empfehlen."});
Object.assign(I18N.fr,{mu_playlist_title:"Recommander une playlist",mu_playlist_hint:"Collez l'URL d'une playlist Apple Music pour la recommander avec l'intégration officielle et un lien."});
Object.assign(I18N.ja,{amEmbedError:"エラーが発生しました",amEmbedRetry:"再読み込み"});
Object.assign(I18N.ja,{mPlaylist:"プレイリスト",mMv:"MV",ph_mv:"MV名・アーティスト名（URL貼り付けも可）"});
Object.assign(I18N.en,{amEmbedError:"Something went wrong",amEmbedRetry:"Retry",mPlaylist:"Playlist",mMv:"Music video",ph_mv:"Music video or artist name (or paste a URL)"});
Object.assign(I18N.zh,{amEmbedError:"发生错误",amEmbedRetry:"重试",mPlaylist:"歌单",mMv:"MV",ph_mv:"MV名或艺人名（也可粘贴URL）"});
Object.assign(I18N["zh-TW"],{amEmbedError:"發生錯誤",amEmbedRetry:"重試",mPlaylist:"歌單",mMv:"MV",ph_mv:"MV名或藝人名（也可貼上URL）"});
Object.assign(I18N.ko,{amEmbedError:"오류가 발생했습니다",amEmbedRetry:"다시 시도",mPlaylist:"플레이리스트",mMv:"뮤직비디오",ph_mv:"뮤직비디오 또는 아티스트 이름(URL 붙여넣기 가능)"});
Object.assign(I18N.es,{amEmbedError:"Se produjo un error",amEmbedRetry:"Reintentar",mPlaylist:"Playlist",mMv:"Video musical",ph_mv:"Video musical o artista (o pega una URL)"});
Object.assign(I18N.de,{amEmbedError:"Ein Fehler ist aufgetreten",amEmbedRetry:"Erneut versuchen",mPlaylist:"Playlist",mMv:"Musikvideo",ph_mv:"Musikvideo oder Künstler (oder URL einfügen)"});
Object.assign(I18N.fr,{amEmbedError:"Une erreur s'est produite",amEmbedRetry:"Réessayer",mPlaylist:"Playlist",mMv:"Clip",ph_mv:"Clip ou artiste (ou collez une URL)"});

/* 9.1.9.147: 削除表示の区分と取り消し跡を隠す設定 */
Object.assign(I18N.ja,{msgRetracted:"このメッセージは取り消されました",msgSystemDeleted:"この投稿はシステムにより削除されました",hideRetractedLabel:"取り消されたメッセージを表示しない",hideRetractedSub:"ログイン中のみ。「このメッセージは取り消されました」の跡も表示しません（システムによる削除は表示されます）"});
Object.assign(I18N.en,{msgRetracted:"This message was retracted",msgSystemDeleted:"This post was removed by the system",hideRetractedLabel:"Hide retracted messages",hideRetractedSub:"Signed-in only. Hides even the \u201cretracted\u201d placeholder (system removals still show)"});
Object.assign(I18N.zh,{msgRetracted:"此消息已被撤回",msgSystemDeleted:"此帖子已被系统删除",hideRetractedLabel:"不显示已撤回的消息",hideRetractedSub:"仅登录时。连撤回痕迹也不显示（系统删除仍会显示）"});
Object.assign(I18N["zh-TW"],{msgRetracted:"此訊息已被收回",msgSystemDeleted:"此貼文已被系統刪除",hideRetractedLabel:"不顯示已收回的訊息",hideRetractedSub:"僅登入時。連收回痕跡也不顯示（系統刪除仍會顯示）"});
Object.assign(I18N.ko,{msgRetracted:"이 메시지는 취소되었습니다",msgSystemDeleted:"이 게시물은 시스템에 의해 삭제되었습니다",hideRetractedLabel:"취소된 메시지 표시 안 함",hideRetractedSub:"로그인 중에만. 취소 흔적도 표시하지 않습니다(시스템 삭제는 표시됨)"});
Object.assign(I18N.es,{msgRetracted:"Este mensaje fue retirado",msgSystemDeleted:"Esta publicación fue eliminada por el sistema",hideRetractedLabel:"Ocultar mensajes retirados",hideRetractedSub:"Solo con sesión iniciada. Oculta incluso el aviso de retiro (las eliminaciones del sistema se siguen mostrando)"});
Object.assign(I18N.de,{msgRetracted:"Diese Nachricht wurde zurückgezogen",msgSystemDeleted:"Dieser Beitrag wurde vom System entfernt",hideRetractedLabel:"Zurückgezogene Nachrichten ausblenden",hideRetractedSub:"Nur angemeldet. Blendet auch den Hinweis aus (Systemlöschungen bleiben sichtbar)"});
Object.assign(I18N.fr,{msgRetracted:"Ce message a été retiré",msgSystemDeleted:"Cette publication a été supprimée par le système",hideRetractedLabel:"Masquer les messages retirés",hideRetractedSub:"Connecté uniquement. Masque même la mention de retrait (les suppressions système restent affichées)"});
  /* 9.1.9.153: エラーデバッグ設定 */ Object.assign(I18N.ja,{errorDebugLabel:"エラーデバッグ",errorDebugSub:"構文エラーなどFoamia側のシステムエラーが起きたとき、エラー内容・発生ページ・版・ブラウザ情報だけをサーバーへ送信して修正に使います（既定でオン）。投稿内容・個人情報・トークンは送りません。オフにすると送信しません"}); Object.assign(I18N.en,{errorDebugLabel:"Error debug",errorDebugSub:"When a Foamia system error (such as a syntax error) occurs, only the error details, page, version and browser info are sent to the server to help fix it (on by default). Posts, personal info and tokens are never sent. Turn off to stop sending"}); Object.assign(I18N.zh,{errorDebugLabel:"错误调试",errorDebugSub:"发生 Foamia 系统错误（如语法错误）时，仅将错误内容、页面、版本和浏览器信息发送到服务器用于修复（默认开启）。不会发送帖子内容、个人信息或令牌。关闭后将不再发送"}); Object.assign(I18N["zh-TW"],{errorDebugLabel:"錯誤除錯",errorDebugSub:"發生 Foamia 系統錯誤（如語法錯誤）時，僅將錯誤內容、頁面、版本和瀏覽器資訊傳送到伺服器用於修復（預設開啟）。不會傳送貼文內容、個人資訊或權杖。關閉後將不再傳送"}); Object.assign(I18N.ko,{errorDebugLabel:"오류 디버그",errorDebugSub:"구문 오류 등 Foamia 시스템 오류가 발생하면 오류 내용, 페이지, 버전, 브라우저 정보만 서버로 보내 수정에 사용합니다(기본 켜짐). 게시물 내용, 개인정보, 토큰은 보내지 않습니다. 끄면 전송하지 않습니다"}); Object.assign(I18N.es,{errorDebugLabel:"Depuración de errores",errorDebugSub:"Cuando ocurre un error del sistema de Foamia (como un error de sintaxis), solo se envían al servidor los detalles del error, la página, la versión y el navegador para corregirlo (activado por defecto). Nunca se envían publicaciones, datos personales ni tokens. Desactívalo para dejar de enviar"}); Object.assign(I18N.de,{errorDebugLabel:"Fehler-Debug",errorDebugSub:"Bei einem Foamia-Systemfehler (z. B. Syntaxfehler) werden nur Fehlerdetails, Seite, Version und Browserinfo zur Behebung an den Server gesendet (standardmäßig an). Beiträge, persönliche Daten und Tokens werden nie gesendet. Ausschalten stoppt das Senden"}); Object.assign(I18N.fr,{errorDebugLabel:"Débogage d'erreurs",errorDebugSub:"En cas d'erreur système Foamia (par exemple une erreur de syntaxe), seuls les détails de l'erreur, la page, la version et le navigateur sont envoyés au serveur pour correction (activé par défaut). Les publications, données personnelles et jetons ne sont jamais envoyés. Désactivez pour arrêter l'envoi"});
const MU_I={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',song:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',album:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',artist:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',playlist:'<path d="M4 6h13M4 11h13M4 16h7"/><path d="m15 15 6 3.5-6 3.5z"/>',mv:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',setlist:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',clock:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',queue:'<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',check:'<path d="m5 12 5 5L20 7"/>',loader:'<path d="M21 12a9 9 0 1 1-6.2-8.55"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'};
const muSvg=(inner,size,sw)=>'<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+inner+'</svg>';
let muTimer=0,muCss=false;
function ensureMuCss(){if(muCss)return;muCss=true;const st=document.createElement("style");st.id="muCss";st.textContent=`
.mu-title-ico{width:30px;height:30px;border-radius:10px;background:color-mix(in srgb,var(--teal) 14%,var(--surface-sub));color:var(--teal-dark);display:grid;place-items:center;flex:0 0 auto}
.mu-search{position:relative;display:flex;align-items:center}
.mu-search>svg{position:absolute;left:15px;color:var(--muted);pointer-events:none}
.mu-input{width:100%;box-sizing:border-box;height:46px;padding:0 44px 0 44px;border-radius:999px;border:1.5px solid var(--border);background:var(--surface-sub);color:var(--text);font:inherit;font-size:14.5px;outline:none;transition:border-color .15s,box-shadow .15s,background .15s}
.mu-input:focus{border-color:var(--teal);background:var(--surface);box-shadow:0 0 0 3px color-mix(in srgb,var(--teal) 18%,transparent)}
.mu-input::-webkit-search-cancel-button{display:none}
.mu-clear{position:absolute;right:8px;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:var(--muted);display:none;place-items:center;cursor:pointer}
.mu-search.has-q .mu-clear{display:grid}
.mu-clear:hover{background:var(--code-bg);color:var(--text)}
.mu-controls{display:flex;align-items:center;gap:8px;margin:10px 0 2px;flex-wrap:wrap}
.mu-seg{display:inline-flex;padding:3px;border-radius:999px;background:var(--surface-sub);border:1px solid var(--border);gap:2px}
.mu-seg button{position:relative;display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:var(--muted);height:30px;padding:0 12px;border-radius:999px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;transition:background .15s,color .15s}
.mu-seg button::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:0;min-height:44px;width:calc(100% + 2px);height:100%}
.mu-seg button:focus-visible{outline:2px solid var(--teal);outline-offset:1px}
.mu-seg button.active{background:var(--teal);color:#fff;box-shadow:0 1px 4px color-mix(in srgb,var(--teal) 40%,transparent)}
.mu-lib{margin-left:auto;display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 12px;border:1px solid var(--border);border-radius:999px;background:var(--surface);color:var(--text);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}
.mu-lib:hover{background:var(--surface-sub)}
.mu-meta{font-size:11.5px;color:var(--muted);min-height:16px;margin:6px 2px 2px}
.emb-res.mu-res{max-height:min(310px,calc(40dvh/var(--fm-zoom,1)));overflow:auto;margin:0;padding:2px;display:flex;flex-direction:column;gap:4px}
.mu-item{display:flex;align-items:center;gap:11px;padding:7px 8px;border:1.5px solid transparent;border-radius:14px;cursor:pointer;transition:background .12s,border-color .12s;text-align:left;content-visibility:auto;contain-intrinsic-size:auto 66px}
.mu-item:hover{background:var(--surface-sub)}
.mu-item:focus-visible{outline:2px solid var(--teal);outline-offset:1px}
.mu-item.is-selected{border-color:var(--teal);background:color-mix(in srgb,var(--teal) 9%,var(--surface))}
.mu-art{width:52px;height:52px;border-radius:11px;flex:0 0 auto;object-fit:cover;background:var(--surface-sub);display:grid;place-items:center;color:var(--teal-dark);overflow:hidden}
.mu-art.round{border-radius:50%}.mu-art.wide{width:74px;height:42px;border-radius:8px}
.mu-body{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
.mu-title{font-size:13.5px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-sub{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-kind{display:inline-block;align-self:flex-start;font-size:9.5px;font-weight:800;padding:1px 7px;border-radius:99px;background:color-mix(in srgb,var(--teal) 14%,transparent);color:var(--teal-dark)}
.mu-act{position:relative;width:34px;height:34px;flex:0 0 auto;border:0;border-radius:50%;background:transparent;color:var(--muted);display:grid;place-items:center;cursor:pointer;transition:background .12s,color .12s}
.mu-act::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:44px;min-height:44px;width:100%;height:100%}
.mu-act:focus-visible{outline:2px solid var(--teal);outline-offset:1px}
.mu-act:hover{background:var(--code-bg);color:var(--teal-dark)}
.mu-act.is-busy{pointer-events:none;opacity:.7}
.mu-act.is-busy svg{animation:muSpin .8s linear infinite}
.mu-check{width:22px;height:22px;border-radius:50%;background:var(--teal);color:#fff;display:none;place-items:center;flex:0 0 auto}
.mu-item.is-selected .mu-check{display:grid}
.mu-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:20px 14px 12px;color:var(--muted)}
.mu-empty-ico{width:56px;height:56px;border-radius:18px;background:color-mix(in srgb,var(--teal) 12%,var(--surface-sub));color:var(--teal-dark);display:grid;place-items:center}
.mu-empty strong{font-size:14px;color:var(--text)}
.mu-empty p{margin:0;font-size:12px;line-height:1.55;max-width:300px}
.mu-recent-head{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;margin-top:10px}
.mu-recent-head button{border:0;background:transparent;color:var(--teal-dark);font:inherit;font-size:11px;font-weight:700;cursor:pointer;padding:2px 4px}
.mu-recent{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:100%}
.mu-chip{position:relative;display:inline-flex;align-items:center;border:1px solid var(--border);background:var(--surface);color:var(--text);border-radius:999px;height:30px;padding:0 12px;font:inherit;font-size:12.5px;cursor:pointer;max-width:100%}
.mu-chip>span{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mu-chip::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:0;min-height:44px;width:calc(100% + 4px);height:100%}
.mu-chip:focus-visible{outline:2px solid var(--teal);outline-offset:1px}
.mu-chip:hover{background:var(--surface-sub);border-color:var(--teal)}
.mu-skel{display:flex;align-items:center;gap:11px;padding:7px 8px}
.mu-skel i{display:block;border-radius:8px;background:linear-gradient(90deg,var(--surface-sub) 25%,color-mix(in srgb,var(--border) 70%,var(--surface-sub)) 37%,var(--surface-sub) 63%);background-size:400% 100%;animation:muShim 1.3s ease infinite}
.mu-skel .a{width:52px;height:52px;border-radius:11px;flex:0 0 auto}
.mu-skel .t{height:12px;width:60%;margin-bottom:7px}
.mu-skel .s{height:10px;width:38%}
.mu-skel .w{flex:1}
.mu-credit{font-size:10.5px;color:var(--muted);margin-top:6px;text-align:right}
.mu-prev{margin-top:10px;border:1px solid var(--border);border-radius:16px;padding:10px 10px 12px;background:var(--surface)}
.mu-prev-head{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:var(--muted);margin:0 2px 8px}
.mu-prev-head svg{color:var(--teal-dark)}
.mu-prev-ph{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);padding:6px 4px}
.mu-prev-skel{height:76px;border-radius:12px;background:linear-gradient(90deg,var(--surface-sub) 25%,color-mix(in srgb,var(--border) 70%,var(--surface-sub)) 37%,var(--surface-sub) 63%);background-size:400% 100%;animation:muShim 1.3s ease infinite}
#embedModal .modal-actions{position:sticky;bottom:-1px;background:var(--surface);padding-top:10px;margin-top:10px;z-index:2}
#embedModal .modal-actions .primary:disabled{opacity:.45;cursor:not-allowed}
@keyframes muSpin{to{transform:rotate(360deg)}}
@keyframes muShim{0%{background-position:100% 50%}100%{background-position:0 50%}}
@media (prefers-reduced-motion:reduce){.mu-skel i,.mu-prev-skel,.mu-act.is-busy svg{animation:none}}
@media (max-width:420px){.mu-lib span{display:none}.mu-lib{padding:0 10px}.mu-seg button{padding:0 9px}.mu-seg button svg{display:block}.emb-subtab svg{display:block}}
.wg-local-intro{margin:14px 0 8px;padding:12px 13px;border:1px solid var(--border);border-radius:14px;background:var(--surface-sub)}
.wg-local-toolbar{display:grid;grid-template-columns:minmax(0,1fr) minmax(125px,180px);gap:8px;margin:10px 0 7px}
.wg-local-count{font-size:11px;color:var(--muted);margin:0 1px 8px}
.wg-local-tile{min-height:68px}.wg-local-tile .wg-ico{background:var(--teal);color:#fff}
.wg-local-form{display:flex;flex-direction:column;gap:11px}.wg-local-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wg-local-field label{font-size:12px;font-weight:700;color:var(--text)}
.wg-local-field input,.wg-local-field textarea,.wg-local-field select{width:100%;min-width:0;box-sizing:border-box}
.wg-local-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:3px}
.wg-local-output{white-space:pre-wrap;overflow-wrap:anywhere;max-height:260px;overflow:auto;margin:8px 0 0;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface-sub);font:12.5px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--text)}
.wg-local-tile:focus-visible,.wg-local-form :focus-visible{outline:3px solid var(--teal);outline-offset:2px}
@media(max-width:480px){.wg-local-toolbar{grid-template-columns:1fr}.wg-local-tile{min-height:62px}.wg-local-output{max-height:220px}}
@media(prefers-reduced-motion:reduce){.wg-local-tile:active{transform:none}}
`;document.head.appendChild(st)}
const muRecentGet=()=>{try{const v=JSON.parse(localStorage.getItem("f-emb-music-recent")||"[]");return Array.isArray(v)?v.filter(x=>typeof x==="string").slice(0,10):[]}catch{return[]}};
const muRecentAdd=q=>{q=String(q||"").trim().slice(0,60);if(!q)return;try{localStorage.setItem("f-emb-music-recent",JSON.stringify([q,...muRecentGet().filter(x=>x!==q)].slice(0,10)))}catch{}};
function embSyncShare(){const b=a("submitEmbedBtn");if(b)b.disabled=!(embKind==="code"||embKind==="url"||embSel)}
function embHeader(){const h=a("embModalTitle");if(!h)return;if(embStandaloneMusic&&embKind==="music"){h.textContent="";h.style.display="flex";h.style.alignItems="center";h.style.gap="9px";const ic=embMk("span","mu-title-ico");ic.innerHTML=muSvg(MU_I.song,18);h.append(ic,document.createTextNode(T_("mu_title")))}else{h.style.display="";h.textContent=T_("attEmbed")}}
function muPrev(content){const w=embMk("div","mu-prev"),hd=embMk("div","mu-prev-head");hd.innerHTML=muSvg(MU_I.eye,14);hd.appendChild(document.createTextNode(T_("mu_preview")));w.appendChild(hd);if(content==="skel")w.appendChild(embMk("div","mu-prev-skel"));else if(content){w.appendChild(content)}else{const ph=embMk("div","mu-prev-ph");ph.textContent=T_("mu_pick_first");w.appendChild(ph)}return w}
function embSkel(R){const M=a("embMeta");if(M)M.textContent="";R.replaceChildren();for(let i=0;i<5;i++){const r=embMk("div","mu-skel");r.append(embMk("i","a"));const w=embMk("div","w");w.append(embMk("i","t"),embMk("i","s"));r.appendChild(w);R.appendChild(r)}}
function embMusicEmpty(R,type){const M=a("embMeta");if(M)M.textContent="";R.replaceChildren();const box=embMk("div","mu-empty"),ic=embMk("div","mu-empty-ico");ic.innerHTML=muSvg(type==="error"?MU_I.alert:type==="none"?MU_I.search:type==="playlist"?MU_I.playlist:MU_I.song,26);const t=embMk("strong",null,T_(type==="error"?"mu_err_title":type==="none"?"mu_none_title":type==="playlist"?"mu_playlist_title":"mu_hint_title")),p=embMk("p",null,T_(type==="error"?"mu_err_body":type==="none"?"mu_none_body":type==="playlist"?"mu_playlist_hint":"mu_hint_body"));box.append(ic,t,p);
  if(type==="home"){const rec=muRecentGet();if(rec.length){const hd=embMk("div","mu-recent-head");hd.appendChild(embMk("span",null,T_("mu_recent")));const clr=embMk("button",null,T_("mu_recent_clear"));clr.type="button";clr.addEventListener("click",()=>{try{localStorage.removeItem("f-emb-music-recent")}catch{}embMusicEmpty(R,"home")});hd.appendChild(clr);const wrap=embMk("div","mu-recent");rec.forEach(q=>{const c=embMk("button","mu-chip");c.type="button";c.appendChild(embMk("span",null,q));c.addEventListener("click",()=>{const ip=a("embQ");if(!ip)return;ip.value=q;ip.parentNode.classList.add("has-q");clearTimeout(muTimer);embSearchRun()});wrap.appendChild(c)});box.append(hd,wrap)}}
  R.appendChild(box)}
function embMusicList(items){const R=a("embRes"),M=a("embMeta");R.replaceChildren();if(!items||!items.length){embMusicEmpty(R,"none");return}if(M)M.textContent=T_("mu_results").replace("{n}",String(items.length));
  items.forEach(it=>{const sel=!!(embSel&&embSel.key===it.key),row=embMk("div","mu-item"+(sel?" is-selected":""));row.tabIndex=0;row.setAttribute("role","button");const round=it.kind==="artist"?" round":it.kind==="mv"?" wide":"";let art;
    const ph=()=>{const d=embMk("div","mu-art"+round);d.innerHTML=muSvg(MU_I[it.kind]||MU_I.song,22);return d};
    if(it.img&&/^https:\/\//.test(it.img)){art=embMk("img","mu-art"+round);art.src=it.img;art.alt="";art.loading="lazy";art.decoding="async";art.referrerPolicy="no-referrer";art.onerror=()=>{art.replaceWith(ph())}}else art=ph();
    const body=embMk("div","mu-body");body.append(embMk("div","mu-title",it.title||""),embMk("div","mu-sub",it.sub||""),embMk("span","mu-kind",T_(it.kind==="album"?"mAlbum":it.kind==="artist"?"mArtist":it.kind==="playlist"?"amPlaylist":it.kind==="mv"?"amVideo":it.kind==="setlist"?"amSetlist":"mSong")));
    row.append(art,body);
    const ck=embMk("span","mu-check");ck.innerHTML=muSvg(MU_I.check,13,3);row.appendChild(ck);
    const pick=()=>{R.querySelectorAll(".mu-item.is-selected").forEach(e=>e.classList.remove("is-selected"));row.classList.add("is-selected");embPick(embKind,it.key)};
    row.addEventListener("click",pick);row.addEventListener("keydown",ev=>{if(ev.target===row&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();pick()}});
    R.appendChild(row)})}
function embRenderMusic(P){ensureMuCss();
  const box=embMk("div","mu-search");box.innerHTML=muSvg(MU_I.search,18);
  const ip=embMk("input","mu-input");ip.id="embQ";ip.type="search";ip.maxLength=500;ip.autocomplete="off";ip.placeholder=T_("ph_"+embMusicMode)||T_("ph_song");ip.setAttribute("aria-label",ip.placeholder);ip.setAttribute("enterkeyhint","search");
  const clr=embMk("button","mu-clear");clr.type="button";clr.innerHTML=muSvg(MU_I.x,16);clr.title=T_("mu_clear_q");clr.setAttribute("aria-label",clr.title);
  box.append(ip,clr);
  const sync=()=>box.classList.toggle("has-q",!!ip.value);
  ip.addEventListener("input",()=>{sync();clearTimeout(muTimer);const q=ip.value.trim();if(!q){embSeq++;embMusicEmpty(a("embRes"),"home");return}if(q.length>=2)muTimer=setTimeout(embSearchRun,650)});
  ip.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();clearTimeout(muTimer);embSearchRun()}});
  clr.addEventListener("click",()=>{ip.value="";sync();clearTimeout(muTimer);embSeq++;embMusicEmpty(a("embRes"),"home");ip.focus()});
  const ctr=embMk("div","mu-controls"),seg=embMk("div","mu-seg");seg.setAttribute("role","tablist");
  [["song","mSong"],["album","mAlbum"],["artist","mArtist"],["mv","mMv"],["playlist","mPlaylist"]].forEach(([mk,key])=>{const sb=embMk("button",embMusicMode===mk?"active":null);sb.type="button";sb.setAttribute("role","tab");sb.setAttribute("aria-selected",embMusicMode===mk?"true":"false");sb.title=T_(key);sb.setAttribute("aria-label",T_(key));sb.innerHTML=muSvg(MU_I[mk],18);
    sb.addEventListener("click",()=>{if(embMusicMode===mk)return;const q=ip.value.trim();embMusicMode=mk;embSel=null;embSeq++;clearTimeout(muTimer);embRender();const n=a("embQ");if(n&&q){n.value=q;n.parentNode.classList.add("has-q");embSearchRun()}});seg.appendChild(sb)});
  ctr.append(seg);
  const meta=embMk("div","mu-meta");meta.id="embMeta";meta.setAttribute("aria-live","polite");
  const rs=embMk("div","emb-res mu-res");rs.id="embRes";
  P.append(box,ctr,meta,rs,embMk("div","mu-credit",T_("srcPrefix")+T_("credit_music")));
  embMusicEmpty(rs,embMusicMode==="playlist"?"playlist":"home");a("embPrev").replaceChildren(muPrev(null));
  setTimeout(()=>ip.focus(),30)}
let embView="home",embCmd=null,embEbookMode="ebook";
const FM_WG_ICONS={
music:'<circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/><path d="M9 18V6l10-2v11.5"/>',
podcast:'<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
book:'<path d="M5 4a2 2 0 0 1 2-2h12v18H7a2 2 0 0 0-2 2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/>',
app:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
weather:'<circle cx="8" cy="8" r="3"/><path d="M8 2.5v1.5M2.5 8H4M3.9 3.9l1.1 1.1M12.1 3.9 11 5M7 20h9.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.6 13 3.6 3.6 0 0 0 7 20z"/>',
map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
wiki:'<text x="12" y="17" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" stroke="none">W</text>',
link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
code:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4"/>',
dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.3" fill="currentColor" stroke="none"/>',
coin:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 8.5 12 12l3.5-3.5M12 12v6.5M9.2 15.2h5.6M9.2 18h5.6"/>',
omikuji:'<path d="M6.5 3h11l-1.2 5.5H7.7z"/><path d="M9.5 8.5V21M12 8.5V21M14.5 8.5V21"/>',
janken:'<circle cx="7" cy="7" r="2.5"/><circle cx="7" cy="17" r="2.5"/><path d="M9.2 9.2 20 18M9.2 14.8 20 6"/>',
slot:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M8 10v5M12 10v5M16 10v5"/>',
card:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 7.5l1.3 2.6 2.9.4-2.1 2 .5 2.9L12 14l-2.6 1.4.5-2.9-2.1-2 2.9-.4z"/>',
ball:'<circle cx="12" cy="12" r="8.5"/><text x="12" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" stroke="none">8</text>',
team:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s5 1.5 5.5 4.5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.6c2.2.3 3.8 1.7 4.3 4.4"/>',
pick:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
shuffle:'<path d="M3 7h4.5L19 17h2.5M21 7h-2.5L14 11.5M3 17h4.5l4-4"/><path d="M18.5 4.8 21 7l-2.5 2.2M18.5 14.8 21 17l-2.5 2.2"/>',
split:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 8 12 12l3.5-4M12 12v6.5M9.2 15.2h5.6M9.2 18h5.6"/>',
countdown:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/><path d="M9 17.5 11.2 15 13 16.8 15.5 14"/>',
world:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.7 5.3 3.7 8.5s-1.3 6-3.7 8.5c-2.4-2.5-3.7-5.3-3.7-8.5s1.3-6 3.7-8.5z"/>',
date:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none"/>',
time:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
rate:'<path d="M12 4l2.3 4.7 5.2.8-3.8 3.6 1 5.1L12 15.8 7.3 18.2l1-5.1L4.5 9.5l5.2-.8z"/>',
github:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7"/><path d="M18 10.5c0 3.5-3.5 4.5-7.5 4.5"/>',
npm:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12 4 7.5"/>',
qiita:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'};
const FM_WG_SEARCH=[["music","音楽","曲・アルバム・アーティスト・MV","#FA2D48"],["podcast","ポッドキャスト","番組を検索して共有","#7D55E8"],["ebook","書籍","電子書籍・オーディオブック","#E8862E"],["app","アプリ","App Storeのアプリ紹介","#0A84FF"],["weather","天気","各地の天気予報","#F5A623"],["map","地図","場所を地図で共有","#34A853"],["wiki","Wikipedia","記事を検索して共有","#6E6E73"],["github","GitHub","リポジトリを検索して共有","#24292F"],["npm","npm","パッケージを検索して共有","#CB3837"],["qiita","Qiita","技術記事を検索して共有","#55C500"]];
const FM_WG_CREATE=[["url","URL埋め込み","YouTubeなどのURLから","#5E5CE6"],["code","コード埋め込み","iframeコードを貼り付け","#48484A"]];
const FM_WG_CMD=[["dice","ダイス","サイコロを振る","#FF6482"],["coin","コイントス","表か裏か","#E8A400"],["omikuji","おみくじ","今日の運勢","#FF453A"],["janken","じゃんけん","手を出す","#00A5B5"],["slot","スロット","絵柄をそろえる","#AF52DE"],["card","トランプ","カードを1枚引く","#3A3A3C"],["8ball","8ボール","質問に答えてくれる","#1C1C1E"],["team","チーム分け","ランダムに分ける","#30B0C7"],["pick","抽選","候補から1つ選ぶ","#FF9500"],["shuffle","シャッフル","順番を混ぜる","#63C74D"],["split","割り勘","金額を人数で割る","#4CD964"],["countdown","カウントダウン","指定日までの日数","#FF3B30"],["world","世界の時刻","主要都市の今","#0071E3"],["date","今日の日付","今年の経過も","#8E8E93"],["time","今の時刻","現在時刻を投稿","#8E8E93"],["rate","なんでも評価","0〜100点で採点","#FFCC00"]];
const FM_WG_CMD_NAMES={dice:"ダイス",coin:"コイントス",omikuji:"おみくじ",janken:"じゃんけん",slot:"スロット",card:"トランプ","8ball":"8ボール",team:"チーム分け",pick:"抽選",shuffle:"シャッフル",split:"割り勘",countdown:"カウントダウン",world:"世界の時刻",date:"今日の日付",time:"今の時刻",rate:"なんでも評価"};
function fmTl(k,fb){const lang=(x&&x.lang)||"ja";const v=(I18N[lang]&&I18N[lang][k])||(I18N.en&&I18N.en[k])||I18N.ja[k];return typeof v==="string"?v:(fb||"")}
function fmWidgetName(k){if(k==="cmd")return FM_WG_CMD_NAMES[embCmd]||fmTl("wg_secCmd","コマンド");if(k==="local"){const w=window.FOAMIA_CHAT_WIDGETS?.byId?.[embLocalId];return w?.name||"ミニウィジェット"}const m={music:"音楽",podcast:"ポッドキャスト",ebook:"書籍",app:"アプリ",weather:"天気",map:"地図",wiki:"Wikipedia",github:"GitHub",npm:"npm",qiita:"Qiita記事",url:"URL埋め込み",code:"コード埋め込み"};return fmTl("wg_s_"+k,m[k])||m[k]||"ウィジェット"}
let fmWgCss=!1;function fmEnsureWgCss(){if(fmWgCss)return;fmWgCss=!0;const st=document.createElement("style");st.textContent=".wg-sec{font-size:12px;font-weight:700;color:var(--muted);margin:14px 0 7px}.wg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:9px}.wg-tile{display:flex;gap:10px;align-items:center;padding:10px;border:1px solid var(--border);border-radius:14px;background:var(--surface-sub);text-align:left;cursor:pointer;width:100%;color:inherit;font:inherit}.wg-tile:active{transform:scale(.98)}.wg-ico{width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:#fff;flex:0 0 auto}.wg-tx{display:flex;flex-direction:column;min-width:0}.wg-name{font-weight:700;font-size:13.5px}.wg-desc{font-size:11px;color:var(--muted);line-height:1.35}.wg-form{display:flex;flex-direction:column;gap:9px}.wg-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.wg-note{font-size:12px;color:var(--muted);line-height:1.55}.wg-post{align-self:flex-start;padding:9px 20px;border-radius:999px;background:var(--teal);color:#fff;border:0;font-weight:700;cursor:pointer;font-size:13.5px}.fm-apple-desc{position:relative;color:rgba(255,255,255,.88);font-size:12.5px;line-height:1.6;margin-top:10px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}.fm-apple-shots{position:relative;display:flex;gap:6px;margin-top:10px}.fm-apple-shots img{width:32%;aspect-ratio:9/16;object-fit:cover;border-radius:10px}.fm-apple-src{position:relative;margin-top:8px;font-size:10.5px;color:rgba(255,255,255,.55)}";document.head.appendChild(st)}
function embRenderGallery(P){fmEnsureWgCss();const intro=embMk("div",null,fmTl("wgIntro","共有したいもの・使いたい機能を選んでください。"));intro.style.cssText="font-size:12px;color:var(--muted);";P.appendChild(intro);
const sec=(title,items)=>{P.appendChild(embMk("div","wg-sec",title));const g=embMk("div","wg-grid");items.forEach(([id,name,desc,color])=>{const b=embMk("button","wg-tile");b.type="button";const ic=embMk("span","wg-ico");ic.style.background=color;ic.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:22px;height:22px">'+(FM_WG_ICONS[{ebook:"book",url:"link","8ball":"ball"}[id]||id]||FM_WG_ICONS.code)+'</svg>';const tx=embMk("span","wg-tx");tx.append(embMk("span","wg-name",fmTl("wg_s_"+id,name)),embMk("span","wg-desc",fmTl("wg_d_"+id,desc)));b.append(ic,tx);b.addEventListener("click",()=>{embSel=null;embSeq++;if(FM_WG_CMD.some(c=>c[0]===id)){embKind="cmd";embCmd=id}else{embKind=id}embView="pane";embRender()});g.appendChild(b)});P.appendChild(g)};
sec(fmTl("wg_secSearch","さがして共有"),FM_WG_SEARCH);sec(fmTl("wg_secEmbed","埋め込む"),FM_WG_CREATE);sec(fmTl("wg_secCmd","コマンド"),FM_WG_CMD);fmRenderLocalWidgetGallery(P)}
function fmRenderLocalWidgetGallery(P){
 const api=window.FOAMIA_CHAT_WIDGETS;
 if(!api||!Array.isArray(api.widgets)){P.appendChild(embMk("div","wg-note","ウィジェットを読み込めませんでした。ページを再読み込みしてください。"));return}
 const toolbar=embMk("div","wg-local-toolbar"),search=embMk("input","text-field"),category=embMk("select","select-field");
 search.type="search";search.maxLength=80;search.placeholder="ウィジェットを検索…";search.setAttribute("aria-label","ウィジェットを検索");
 const all=embMk("option",null,"すべてのカテゴリ");all.value="";category.appendChild(all);
 api.categories.forEach(c=>{const op=embMk("option",null,c);op.value=c;category.appendChild(op)});
 category.setAttribute("aria-label","カテゴリで絞り込む");toolbar.append(search,category);
 const count=embMk("div","wg-local-count");count.setAttribute("aria-live","polite");
 const grid=embMk("div","wg-grid");
 const intro=embMk("div","wg-local-intro");intro.append(embMk("div","wg-name","ミニウィジェット（"+api.widgets.length+"種類）"),embMk("div","wg-note","アカウント登録不要。外部APIに接続せず、この端末内で処理します。結果をプレビューしてからチャットに投稿できます。"));
 P.append(intro,toolbar,count,grid);
 const paint=()=>{
  const q=search.value.trim().toLocaleLowerCase(),cat=category.value;
  const list=api.widgets.filter(w=>(!cat||w.category===cat)&&(!q||(w.name+" "+w.description+" "+w.category).toLocaleLowerCase().includes(q)));
  count.textContent=list.length+" / "+api.widgets.length+" 件";grid.replaceChildren();
  if(!list.length){grid.appendChild(embMk("div","wg-note","一致するウィジェットがありません。検索語を変えてください。"));return}
  list.forEach(w=>{
   const b=embMk("button","wg-tile wg-local-tile");b.type="button";b.setAttribute("aria-label",w.name+"。"+w.description);
   const ic=embMk("span","wg-ico");ic.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:21px;height:21px">'+FM_WG_ICONS.code+'</svg>';
   const tx=embMk("span","wg-tx");tx.append(embMk("span","wg-name",w.name),embMk("span","wg-desc",w.description));b.append(ic,tx);
   b.addEventListener("click",()=>{embSel=null;embLocalId=w.id;embKind="local";embView="pane";embSeq++;embRender()});grid.appendChild(b);
  });
 };
 search.addEventListener("input",paint);category.addEventListener("change",paint);paint();
}
function embRenderLocalWidget(P,id){
 const api=window.FOAMIA_CHAT_WIDGETS,w=api&&api.byId&&api.byId[id];
 if(!w){P.appendChild(embMk("div","wg-note","ウィジェットが見つかりません。一覧に戻って選び直してください。"));return}
 const note=embMk("div","wg-note",w.description+" 入力内容はこの場で処理され、プレビュー後に通常のチャット送信経路から投稿されます。");
 const form=embMk("div","wg-local-form"),controls=Object.create(null),previewRoot=a("embPrev");
 let result="";
 const post=embMk("button","wg-post","チャットに投稿");post.type="button";post.disabled=true;
 const status=embMk("div","wg-note","入力して「結果をプレビュー」を押してください。");status.setAttribute("aria-live","polite");
 const preview=embMk("button","filter-chip","結果をプレビュー");preview.type="button";
 w.inputs.forEach((f,i)=>{
  const wrap=embMk("div","wg-local-field"),idAttr="fm-local-"+embSeq+"-"+i,label=embMk("label",null,f.label||f.name);label.htmlFor=idAttr;
  let el;
  if(f.type==="textarea"){el=embMk("textarea","text-field");el.rows=Math.max(2,Math.min(8,Number(f.rows)||4));}
  else if(f.type==="select"){el=embMk("select","select-field");(f.options||[]).forEach(pair=>{const op=embMk("option",null,String(pair[1]));op.value=String(pair[0]);el.appendChild(op)});}
  else{el=embMk("input","text-field");el.type=["text","number","date"].includes(f.type)?f.type:"text";}
  el.id=idAttr;if(f.placeholder)el.placeholder=String(f.placeholder);if(f.maxLength&&el.type!=="number"&&el.type!=="date")el.maxLength=f.maxLength;if(f.min!=null)el.min=String(f.min);if(f.max!=null)el.max=String(f.max);if(f.step!=null)el.step=String(f.step);if(f.defaultValue!=null)el.value=String(f.defaultValue);
  if((f.type==="number"||f.type==="date")&&!String(f.label||"").includes("任意"))el.required=true;
  controls[f.name]=el;const invalidate=()=>{result="";post.disabled=true;status.textContent="入力内容が変更されました。もう一度プレビューしてください。"};el.addEventListener("input",invalidate);el.addEventListener("change",invalidate);
  wrap.append(label,el);form.appendChild(wrap);
 });
 const actions=embMk("div","wg-local-actions");actions.append(preview,post);form.append(note,actions,status);P.appendChild(form);
 const renderResult=txt=>{if(!previewRoot)return;previewRoot.replaceChildren();const box=embMk("div","wg-prev-box"),head=embMk("div","wg-note","プレビュー結果");const out=embMk("pre","wg-local-output",txt);out.setAttribute("role","status");out.setAttribute("aria-live","polite");box.append(head,out);previewRoot.appendChild(box)};
 preview.addEventListener("click",()=>{
  const values={};Object.keys(controls).forEach(k=>values[k]=controls[k].value);
  try{result=api.execute(id,values);renderResult(result);status.textContent="プレビューできました。内容を確認してから投稿してください。";post.disabled=false;}
  catch(e){result="";post.disabled=true;const msg=e&&e.message?e.message:"入力内容を確認してください。";renderResult("入力エラー："+msg);status.textContent=msg;}
 });
 post.addEventListener("click",()=>{if(!result||post.disabled)return;if(fmWidgetRun(result)){post.disabled=true;preview.disabled=true;}});
}
function fmWidgetRun(cmd){const inp=a("messageInput"),sb=a("sendButton");if(!inp||!sb){gt("チャット入力欄を確認できません。ページを再読み込みしてください。");return!1}const value=String(cmd==null?"":cmd).trim();if(!value){gt("投稿する内容がありません。");return!1}inp.value=value;try{inp.dispatchEvent(new Event("input",{bubbles:!0}))}catch(e){}if(sb.disabled||sb.getAttribute("aria-disabled")==="true"){gt("現在は送信できません。入力内容または接続状態を確認してください。");return!1}ua("embedModal");sb.click();return!0}
function embRenderCmd(P){fmEnsureWgCss();const id=embCmd;const form=embMk("div","wg-form");const note=t=>{const d=embMk("div","wg-note",t);form.appendChild(d);return d};
const post=(label,make)=>{const b=embMk("button","wg-post",label||"投稿する");b.type="button";b.addEventListener("click",()=>{const c=make();if(c)fmWidgetRun(c)});form.appendChild(b);return b};
const num=(val,min,max,w)=>{const i=embMk("input","text-field");i.type="number";i.value=val;if(min!=null)i.min=min;if(max!=null)i.max=max;i.style.width=(w||90)+"px";return i};
const txt=ph=>{const i=embMk("input","text-field");i.type="text";i.placeholder=ph;i.maxLength=120;return i};
const area=ph=>{const t=embMk("textarea","text-field");t.rows=3;t.placeholder=ph;t.maxLength=400;return t};
const row=()=>{const r=embMk("div","wg-row");form.appendChild(r);return r};
const splitNames=v=>v.split(/[\s,、]+/).filter(Boolean).join(" ");
if(id==="dice"){note("サイコロを振って結果を投稿します。");const r=row();const n=num(1,1,10),m=num(6,2,1000);r.append(n,embMk("span",null,"d"),m);post("振って投稿",()=>"/dice "+(n.value||1)+"d"+(m.value||6))}
else if(id==="coin"){note("コイントス（表／裏）を投稿します。");post("トスして投稿",()=>"/coin")}
else if(id==="omikuji"){note("おみくじを引いて結果を投稿します。");post("引いて投稿",()=>"/omikuji")}
else if(id==="slot"){note("スロットを回して結果を投稿します。");post("回して投稿",()=>"/slot")}
else if(id==="card"){note("トランプを1枚引いて投稿します。");post("引いて投稿",()=>"/card")}
else if(id==="world"){note("東京・ロンドン・ニューヨーク・ロサンゼルス・シドニーの現在時刻を投稿します。");post("投稿する",()=>"/world")}
else if(id==="date"){note("今日の日付と、今年の経過割合を投稿します。");post("投稿する",()=>"/date")}
else if(id==="time"){note("現在時刻を投稿します。");post("投稿する",()=>"/time")}
else if(id==="janken"){note("出す手を選ぶと、そのまま投稿します。");const r=row();["グー","チョキ","パー"].forEach(h=>{const b=embMk("button","wg-post",h);b.type="button";b.addEventListener("click",()=>fmWidgetRun("/janken "+h));r.appendChild(b)})}
else if(id==="8ball"){note("質問すると、8ボールが答えを返します。");const q=txt("質問（任意）");form.appendChild(q);post("聞いて投稿",()=>q.value.trim()?"/8ball "+q.value.trim():"/8ball")}
else if(id==="rate"){note("なんでも0〜100点で評価します。");const q=txt("評価したいもの");form.appendChild(q);post("評価して投稿",()=>q.value.trim()?"/rate "+q.value.trim():(gt("評価したいものを入力してください"),null))}
else if(id==="team"){note("メンバーをランダムにチーム分けします。");const r=row();r.append(embMk("span",null,"チーム数"),num(2,2,10));const nEl=r.querySelector("input");const a2=area("名前（改行・カンマ・スペースで区切り）");form.appendChild(a2);post("分けて投稿",()=>{const names=splitNames(a2.value);if(!names)return gt("名前を入力してください"),null;return"/team "+(nEl.value||2)+" "+names})}
else if(id==="pick"){note("候補の中から1つをランダムに選びます。");const a2=area("候補（改行・カンマ・スペースで区切り）");form.appendChild(a2);post("抽選して投稿",()=>{const v=splitNames(a2.value);if(!v)return gt("候補を入力してください"),null;return"/pick "+v})}
else if(id==="shuffle"){note("項目の順番をランダムに入れ替えます。");const a2=area("項目（改行・カンマ・スペースで区切り）");form.appendChild(a2);post("シャッフルして投稿",()=>{const v=splitNames(a2.value);if(!v)return gt("項目を入力してください"),null;return"/shuffle "+v})}
else if(id==="split"){note("金額を人数で割り勘計算します（1円単位で切り上げ）。");const r=row();const amt=num("",1,99999999,130),ppl=num(2,1,999,80);r.append(amt,embMk("span",null,"円 ÷"),ppl,embMk("span",null,"人"));post("計算して投稿",()=>amt.value?"/split "+amt.value+" "+(ppl.value||1):(gt("金額を入力してください"),null))}
else if(id==="countdown"){note("指定した日まであと何日かを投稿します。");const r=row();const d=embMk("input","text-field");d.type="date";const lb=txt("ラベル（例: 誕生日）");r.append(d,lb);post("投稿する",()=>d.value?"/countdown "+d.value+(lb.value.trim()?" "+lb.value.trim():""):(gt("日付を選んでください"),null))}
else{note("このコマンドはウィジェットに対応していません。")}
P.appendChild(form)}
function fmMs(ms){if(!ms||!isFinite(ms))return"";const sec=Math.round(ms/1000),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s2=sec%60;return h?h+":"+String(m).padStart(2,"0")+":"+String(s2).padStart(2,"0"):m+":"+String(s2).padStart(2,"0")}
function fmAppleCard(c,kind){ensureMuCss();fmEnsureWgCss();
const fmIsApple=/iPhone|iPad|iPod|Mac/.test(navigator.userAgent||"");
const conf={podcast:{label:"ポッドキャスト",open:fmIsApple?"聴く":"詳細を見る",icon:1},ebook:{label:"ブック",open:fmIsApple?"入手":"詳細を見る"},audiobook:{label:"オーディオブック",open:fmIsApple?"入手":"詳細を見る",icon:1},app:{label:"アプリ",open:fmIsApple?"インストール":"詳細を見る"}}[kind]||{label:"Apple",open:"詳細を見る"};
const wrap=embMk("div","music-card style-hero fm-apple");
if(c.img&&/^https:\/\//.test(c.img)){const bg=embMk("div","music-bg");bg.style.backgroundImage=fmSafeCssUrl(String(c.img).replace(/\/\d+x\d+(bb|cc)?\.(jpe?g|png|webp)/i,"/200x200bb.$2"));wrap.appendChild(bg)}
wrap.appendChild(embMk("div","music-scrim"));
const topBar=embMk("div","music-topbar");const badge=embMk("span","music-badge");if(conf.icon)badge.append(fmSvg("music",14));badge.appendChild(document.createTextNode(conf.icon?" "+conf.label:conf.label));topBar.appendChild(badge);
if(c.url&&/^https:\/\//.test(c.url)){const rActs=embMk("div","music-top-acts");const lk=embMk("a","music-am-pill",conf.open);lk.href=c.url,lk.target="_blank",lk.rel="noopener noreferrer";rActs.appendChild(lk);topBar.appendChild(rActs)}
wrap.appendChild(topBar);
const hero=embMk("div","music-hero");const artWrap=embMk("div","music-art-wrap");
if(c.img&&/^https:\/\//.test(c.img)){const im=embMk("img","music-art");im.src=c.img,im.alt="",im.loading="lazy",im.decoding="async",im.referrerPolicy="no-referrer";artWrap.appendChild(im)}
hero.appendChild(artWrap);hero.appendChild(embMk("div","music-title",c.title||""));if(c.sub)hero.appendChild(embMk("div","music-sub",c.sub));
const metaParts=(Array.isArray(c.lines)?c.lines:[]).filter(Boolean);if(metaParts.length)hero.appendChild(embMk("div","music-meta",metaParts.join(" · ")));
wrap.appendChild(hero);
if(c.desc)wrap.appendChild(embMk("div","fm-apple-desc",c.desc));
if(Array.isArray(c.shots)&&c.shots.length){const sw=embMk("div","fm-apple-shots");c.shots.slice(0,3).forEach(u2=>{if(/^https:\/\//.test(u2)){const im=document.createElement("img");im.src=u2,im.alt="",im.loading="lazy",im.decoding="async",im.referrerPolicy="no-referrer",sw.appendChild(im)}});if(sw.children.length)wrap.appendChild(sw)}
if(c.src)wrap.appendChild(embMk("div","fm-apple-src",T_("srcPrefix")+c.src));
return wrap}
/* 9.1.9.133: ポッドキャスト等の独自プレイヤーも削除。詳細紹介と公式リンクのみ表示する。 */
function fmItunesCard(kind,entity,it){const src="iTunes Search API";const join=a2=>a2.filter(Boolean).join(" · ");const ln=x=>x?[x]:[];const desc=it.description?String(it.description).replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim().slice(0,140):"";
if(kind==="podcast")return{title:it.collectionName||"",sub:it.artistName||"",img:it.artworkUrl600||it.artworkUrl100||"",lines:ln(join([it.primaryGenreName,it.trackCount?("エピソード"+it.trackCount+"件"):""])),url:it.collectionViewUrl||"",src:src};
if(kind==="app"){const c={title:it.trackName||"",sub:it.artistName||"",img:it.artworkUrl100||"",lines:ln(join([it.primaryGenreName,it.formattedPrice||"無料"])).concat(ln(join([it.averageUserRating?("★"+Number(it.averageUserRating).toFixed(1)+"（"+(it.userRatingCount||0).toLocaleString()+"件）"):"",it.version?("v"+it.version):""]))),url:it.trackViewUrl||"",src:src};if(desc)c.desc=desc;if(Array.isArray(it.screenshotUrls)&&it.screenshotUrls.length)c.shots=it.screenshotUrls.slice(0,3);return c}
if(entity==="audiobook"){const c={title:it.collectionName||"",sub:it.artistName||"",img:it.artworkUrl100||"",lines:ln(join([it.primaryGenreName,it.collectionPrice?("¥"+Math.round(it.collectionPrice).toLocaleString()):""])),url:it.collectionViewUrl||"",src:src};if(desc)c.desc=desc;return c}
const c={title:it.trackName||"",sub:it.artistName||"",img:it.artworkUrl100||"",lines:ln(join([(it.genres||[])[0]||"",it.formattedPrice||""])).concat(ln(it.averageUserRating?("★"+Number(it.averageUserRating).toFixed(1)+"（"+(it.userRatingCount||0).toLocaleString()+"件）"):"")),url:it.trackViewUrl||"",src:src};if(desc)c.desc=desc;return c}
/* 9.1.9.38: 音楽検索の最適化。同一クエリは5分キャッシュ＋進行中リクエスト共有、
   直接fetchには8秒タイムアウトを付け、失敗時だけWorkerプロキシへ落とす。
   iOS UA対策（mediaを付けずentityのみ）は従来どおり呼び出し側で維持する。 */
const __fmItunesCache=new Map(),__fmItunesInflight=new Map();
async function fmItunesFetch(path){
 const now=Date.now(),hit=__fmItunesCache.get(path);
 if(hit&&now-hit.at<300000)return hit.data;
 if(__fmItunesInflight.has(path))return __fmItunesInflight.get(path);
 const run=(async()=>{
  try{
   const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),8000);
   try{const r=await fetch("https://itunes.apple.com/"+path.replace("media=music&",""),{signal:ctl.signal});if(r.ok)return await r.json();throw new Error("itunes "+r.status)}finally{clearTimeout(tm)}
  }catch(e){
   const u2=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})()+"/__public/itunes?op="+path.replace("?","&");
   const ctl2=new AbortController(),tm2=setTimeout(()=>ctl2.abort(),10000);
   try{const r2=await fetch(u2,{signal:ctl2.signal});if(!r2.ok){/* 9.1.9.138: Workerの日本語エラー(レート制限等)をそのまま案内する */let m="";try{m=String((await r2.json()).error||"")}catch{}throw new Error(m||"itunes proxy "+r2.status)}return await r2.json()}finally{clearTimeout(tm2)}
  }
 })();
 __fmItunesInflight.set(path,run);
 try{const data=await run;if(!(data&&Array.isArray(data.results)&&!data.results.length))__fmItunesCache.set(path,{at:Date.now(),data}); /* 9.1.9.114: 空の検索結果をキャッシュすると自動生成が数分止まるため保存しない */
  if(__fmItunesCache.size>60){const k=__fmItunesCache.keys().next().value;__fmItunesCache.delete(k)}
  return data;
 }finally{__fmItunesInflight.delete(path)}
} async function fmItunesPick(kind,entity,it){const P=a("embPrev");const my=++embSeq;let card=fmItunesCard(kind,entity,it);
if(my!==embSeq)return;
const key=(kind==="podcast"?"podcast":kind==="app"?"app":entity==="audiobook"?"audiobook":"ebook")+"|"+(it.collectionId||it.trackId||"");
embSel={kind:kind==="ebook"?(entity==="audiobook"?"audiobook":"ebook"):kind,key:key,card:card};embSyncShare();P.replaceChildren(muPrev(embCard({kind:embSel.kind,card:card})));try{P.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}}
async function fmItunesSearch(kind,q,R){if(!q)return void gt(T_("searchWordRequired"));const my=++embSeq;R.textContent=T_("searching");
const media=kind==="podcast"?"podcast":kind==="app"?"software":"ebook";const entity=kind==="podcast"?"podcast":kind==="app"?"software":embEbookMode;
try{const r=await fmItunesFetch("search?term="+encodeURIComponent(q)+"&media="+media+"&entity="+entity+"&country=JP&lang=ja_jp&limit=25");if(my!==embSeq)return;
const items=r.results||[];R.replaceChildren();if(!items.length){R.textContent=T_("noRes");return}
items.forEach(it=>{const b=embMk("button","emb-item");b.type="button";const img=it.artworkUrl100||it.artworkUrl60||"";if(img&&/^https:\/\//.test(img)){const im=embMk("img");im.src=img;im.alt="";im.loading="lazy";im.decoding="async";im.referrerPolicy="no-referrer";b.appendChild(im)}
const w=embMk("div");w.style.minWidth="0";w.style.flex="1";const title=(kind==="podcast"||entity==="audiobook")?(it.collectionName||""):(it.trackName||"");w.append(embMk("div","emb-it",title),embMk("div","emb-is",it.artistName||""));b.appendChild(w);b.addEventListener("click",()=>fmItunesPick(kind,entity,it));R.appendChild(b)})}catch(e){if(my===embSeq)R.textContent="";gt("検索に失敗しました。通信環境をご確認ください")}}
function embRenderItunes(P,kind){ensureEmbCss();const cfg={podcast:"番組名・アーティストで検索",ebook:"本のタイトル・著者で検索",app:"アプリ名・開発者で検索"}[kind];
const row=embMk("div");row.style.cssText="display:flex;gap:6px;align-items:center;";const ip=embMk("input","text-field");ip.id="embQ";ip.type="search";ip.maxLength=60;ip.placeholder=cfg;ip.setAttribute("aria-label",cfg);
const btn=embMk("button","filter-chip","検索");btn.type="button";btn.style.flex="0 0 auto";row.append(ip,btn);P.appendChild(row);
if(kind==="ebook"){const seg=embMk("div");seg.style.cssText="display:flex;gap:6px;margin-top:8px;";[["ebook","電子書籍"],["audiobook","オーディオブック"]].forEach(([e2,lb])=>{const b=embMk("button","filter-chip"+(embEbookMode===e2?" active":""),lb);b.type="button";b.addEventListener("click",()=>{if(embEbookMode!==e2){embEbookMode=e2;embSel=null;embRender()}});seg.appendChild(b)});P.appendChild(seg)}
const R=embMk("div","emb-res");R.id="embRes";R.style.maxHeight="260px";P.appendChild(R);
const hint=embMk("div",null,"出典: iTunes Search API（Apple）。選ぶとカードとして共有できます。");hint.style.cssText="font-size:11px;color:var(--muted);margin-top:6px;";P.appendChild(hint);
const run=()=>fmItunesSearch(kind,ip.value.trim(),R);btn.addEventListener("click",run);ip.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();run()}});setTimeout(()=>{try{ip.focus()}catch(e){}},30)}

/* 9.1.9.145: 普通の埋め込み（URL/コード）の投稿前プレビュー。
   投稿後の描画と同じ判定で出す。YouTubeはファサード、Apple Musicは公式embed
   （アーティストは最小カード）、Spotifyは公式embed、その他はgate表示のまま
   任意サイトを自動ロードしない（プレビュー内のボタンでだけ読み込む）。 */
function fmEmbedPreviewNode(meta){
  const box=embMk("div","chat-embed-box");
  box.style.cssText="width:100%;max-width:480px";
  if(!meta||typeof meta.src!=="string")return box;
  let u;try{u=new URL(meta.src)}catch{return box}
  const host=u.hostname.toLowerCase(),path=u.pathname;
  const sp=fmSpotifyEmbedUrl(u.href);
  if(sp){box.appendChild(fmSpotifyFrame(sp,meta.height));return box}
  if(host==="embed.music.apple.com"&&fmAppleEmbedUrl(u.href)){
    if(/\/artist\//.test(path)){box.className="chat-embed-box is-card-wrap";box.appendChild(embMusicCard({url:u.href,musicType:"artist"}));return box}
    const amDef=/[?&]i=/.test(u.search)?175:/\/(album|playlist)\//.test(path)?450:175;
    box.appendChild(fmAmEmbedFrame(u.href,{card:{url:u.href},aspect:/\/music-video\//.test(path),height:Math.max(amDef,meta.height>=120&&meta.height<=500?meta.height:0)}));
    return box;
  }
  const yt=(host==="www.youtube.com"||host==="youtube.com"||host==="www.youtube-nocookie.com"||host==="youtube-nocookie.com")&&/^\/embed\/([a-zA-Z0-9_-]+)/.exec(path);
  if(yt){
    box.style.cssText="position:relative;width:min(480px,100%);aspect-ratio:16 / 9;border-radius:14px;overflow:hidden;background:#000";
    const btn=embMk("button");btn.type="button";btn.setAttribute("aria-label","YouTube動画を再生");
    btn.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:#000;cursor:pointer";
    const img=embMk("img");img.src="https://i.ytimg.com/vi/"+yt[1]+"/hqdefault.jpg";img.alt="";img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";
    img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";
    const play=embMk("span");play.setAttribute("aria-hidden","true");
    play.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:44px;border-radius:12px;background:rgba(255,0,0,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,.35)";
    play.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    btn.append(img,play);
    btn.addEventListener("click",()=>{const fr=document.createElement("iframe");fr.src="https://www.youtube-nocookie.com/embed/"+yt[1]+"?autoplay=1&rel=0";fr.title="YouTube動画プレーヤー";fr.loading="lazy";fr.referrerPolicy="strict-origin-when-cross-origin";fr.allowFullscreen=true;fr.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";fr.sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation";fr.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0";box.replaceChildren(fr)});
    box.appendChild(btn);return box;
  }
  const gate=embMk("div","chat-embed-gate");
  const gt2=embMk("div","chat-embed-gate-title",T_("embedGateTitle"));
  const gd=embMk("div","chat-embed-gate-desc",T_("embedGateDesc"));
  const gh=embMk("div","chat-embed-gate-host",T_("embedGateHost")+host);
  const gb=embMk("button","chat-embed-gate-btn",T_("embedGateBtn"));gb.type="button";
  gb.addEventListener("click",()=>{const fr=document.createElement("iframe");fr.src=u.href;fr.loading="lazy";fr.referrerPolicy="no-referrer";fr.allowFullscreen=true;fr.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";fr.sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation";fr.style.cssText="width:100%;height:"+(meta.height>=120&&meta.height<=500?meta.height:220)+"px;border:0;display:block";box.replaceChildren(fr)});
  gate.append(gt2,gd,gh,gb);box.appendChild(gate);return box;
}
let fmEmbPrevSig="",fmEmbPrevTimer=0;
function fmEmbCodePreview(ta){
  const P=a("embPrev");if(!P)return;
  const meta=embParse(ta.value);
  const sig=meta?JSON.stringify(meta):"";
  if(sig===fmEmbPrevSig)return;
  fmEmbPrevSig=sig;
  if(!meta){P.replaceChildren();return}
  const head=embMk("div",null,T_("mu_preview"));
  head.style.cssText="font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:6px";
  P.replaceChildren(head,fmEmbedPreviewNode(meta));
}
function embRender(){ensureEmbCss();
applyLang();embSyncShare();embHeader();
const T=a("embTabs");
if(embStandaloneMusic&&embKind==="music"){T.style.display="none"}
else if(embView==="home"){T.style.display="none";const P=a("embPane");P.replaceChildren(),a("embPrev").replaceChildren();embRenderGallery(P);embSyncShare();return}
else{T.style.display="flex";T.replaceChildren();const back=embMk("button","filter-chip","‹ ウィジェット一覧");back.type="button",back.addEventListener("click",()=>{embView="home",embSel=null,embSeq++,embRender()});T.appendChild(back);const nm=embMk("span",null,fmWidgetName(embKind));nm.style.cssText="font-weight:700;font-size:13.5px;align-self:center;";T.appendChild(nm)}
const P=a("embPane");P.replaceChildren(),a("embPrev").replaceChildren();const k=embKind,hint=tx=>{const h=embMk("div",null,tx);return h.style.cssText="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.45;",h};
if("code"===k||"url"===k){const ta=embMk("textarea","text-field");ta.id="embedCodeInput",ta.rows=4,ta.maxLength=2e3,ta.placeholder="code"===k?'<iframe src="https://...">':'https://... (YouTube / Apple Music)',P.append(embMk("label","field-label","code"===k?T_("tab_code")+" (<iframe ...>)":"URL (iframe)"),ta,hint(T_("hintCode")));fmEmbPrevSig="";ta.addEventListener("input",()=>{clearTimeout(fmEmbPrevTimer);fmEmbPrevTimer=setTimeout(()=>fmEmbCodePreview(ta),350)});ta.addEventListener("paste",()=>{clearTimeout(fmEmbPrevTimer);fmEmbPrevTimer=setTimeout(()=>fmEmbCodePreview(ta),60)});setTimeout(()=>ta.focus(),30);return}
if("music"===k){embRenderMusic(P);return}
if("podcast"===k||"ebook"===k||"app"===k){embRenderItunes(P,k);return}
if("cmd"===k){embRenderCmd(P);return}
if("local"===k){embRenderLocalWidget(P,embLocalId);return}
const row=embMk("div");row.style.cssText="display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
if("music"===k){
  const stabs=embMk("div","emb-subtabs");
  [["song",T_("mSong")],["album",T_("mAlbum")],["artist",T_("mArtist")],["mv",T_("mMv")],["playlist",T_("mPlaylist")]].forEach(([mk,ml])=>{
    const sb=embMk("button","emb-subtab"+(embMusicMode===mk?" active":""));
    sb.type="button";sb.setAttribute("role","tab");sb.setAttribute("aria-selected",embMusicMode===mk?"true":"false");sb.title=ml;sb.setAttribute("aria-label",ml);sb.innerHTML=muSvg(MU_I[mk],18);
    sb.addEventListener("click",()=>{embMusicMode=mk,embSel=null,embSeq++;const qEl=a("embQ"),qv=qEl?qEl.value.trim():"";embRender();if(qv&&a("embQ")){a("embQ").value=qv;embSearchRun()}});
    stabs.appendChild(sb);
  });
    P.appendChild(stabs);
}
let sel=null;if("weather"===k){sel=embMk("select","select-field"),sel.id="embSrc",sel.style.width="auto",[["om","Open-Meteo"],["ld","Livedoor (JP)"],["jma","気象庁 (JP)"]].forEach(([x,lb])=>{const o=embMk("option",null,lb);o.value=x,sel.appendChild(o)}),row.appendChild(sel)}
const ip=embMk("input","text-field");ip.id="embQ",ip.type="search",ip.maxLength=60,ip.placeholder=k==="music"?(T_("ph_"+embMusicMode)||T_("ph_song")):T_("ph_"+k),ip.style.cssText="flex:1;min-width:140px;";const run=()=>embSearchRun();
ip.addEventListener("keydown",ev=>{"Enter"===ev.key&&(ev.preventDefault(),run())});const go=embMk("button","filter-chip",T_("search"));go.type="button",go.addEventListener("click",run),
sel&&sel.addEventListener("change",()=>{embSel=null,embSeq++,a("embRes").replaceChildren(),a("embPrev").replaceChildren(),ip.placeholder="om"===sel.value?T_("ph_weather"):T_("ph_weather_jp")}),row.append(ip,go),P.append(row);const rs=embMk("div","emb-res");rs.id="embRes",P.appendChild(rs),setTimeout(()=>ip.focus(),30);
P.appendChild(hint(T_("srcPrefix")+T_("credit_"+k)))}

function createFor314(D){
  const WORKER_ORIGIN='https://ws-for314.stpr.workers.dev';
  const HOME='https://for314.com/chat/';
  const HOST_RE=/^https:\/\/(?:[a-z0-9-]+\.)*for314\.com(?:[\/?#]|$)/i;
  const WORKER_RE=/^https:\/\/ws-for314\.stpr\.workers\.dev(?:[\/?#]|$)/i;
  const isF=u=>HOST_RE.test(String(u||''));
  const isW=u=>WORKER_RE.test(String(u||''));
  const $=id=>D.byId(id);
  const st={url:HOME,hist:[],idx:-1,cookie:'',isOpen:false,frame:null,gen:0};
  function norm(input,base){
    let s=String(input==null?'':input).trim();if(!s)return HOME;
    if(/^http:\/\//i.test(s))s='https://'+s.slice(7);
    if(isW(s))return toDisplayUrl(s);
    if(/^https:\/\//i.test(s))return s;
    if(s.indexOf('//')===0)return 'https:'+s;
    if(/^[?#/.]/.test(s)){try{return new URL(s,base||HOME).href}catch(e){return HOME}}
    return HOME+'?chatroom='+encodeURIComponent(s);
  }
  function toWorkerUrl(displayUrl){
    try{const u=new URL(displayUrl);if(isW(u.href))return u.href;if(!isF(u.href))return '';const h=u.hostname.toLowerCase();const prefix=(h==='for314.com'||h==='www.for314.com')?'':('/_sub/'+h);return WORKER_ORIGIN+prefix+u.pathname+u.search+u.hash}catch(e){return WORKER_ORIGIN+'/chat/'}
  }
  function toDisplayUrl(workerUrl){
    try{const u=new URL(workerUrl);if(!isW(u.href))return workerUrl;const m=u.pathname.match(/^\/_sub\/([a-z0-9-]+\.for314\.com)(\/.*)?$/i);if(m)return 'https://'+m[1].toLowerCase()+(m[2]||'/')+u.search+u.hash;return 'https://for314.com'+u.pathname+u.search+u.hash}catch(e){return HOME}
  }
  function workerTarget(raw,base){
    let u;try{u=new URL(String(raw||''),base||st.url)}catch(e){return ''}
    if(isW(u.href))return u.href;
    return isF(u.href)?toWorkerUrl(u.href):'';
  }
  async function gasRequest(raw,init,base){
    const target=workerTarget(raw,base);if(!target)throw new Error('許可されていないURLです。for314.com の通信のみ対応します。');
    const o=init||{},headers={};try{new Headers(o.headers||{}).forEach((v,k)=>headers[k]=v)}catch(e){}
    let body=o.body==null?'':o.body;
    if(typeof body!=='string'&&!(body instanceof URLSearchParams))throw new Error('この形式のリクエスト本文はGAS中継で未対応です。');
    const result=await D.callLong('proxyWorkerHttp',D.token(),{url:target,method:String(o.method||'GET').toUpperCase(),headers:headers,body:String(body),cookie:st.cookie});
    if(!result||result.ok===false)throw new Error(result&&result.error||'GAS HTTP中継に失敗しました。');
    if(result.cookie)st.cookie=result.cookie;
    let payload=result.body||'';
    if(result.isBase64){const bin=atob(payload),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);payload=bytes}
    const __st=result.status||200;
    return new Response([204,205,304].indexOf(__st)>=0?null:payload,{status:__st,headers:result.headers||{}});
  }
  window.__f314GasFetch=gasRequest;
  function setBusy(on,msg){const p=$('for314Progress');if(p)p.classList.toggle('on',!!on);if(msg!=null){const s=$('for314Status');if(s){s.textContent=msg;s.title=''}}}
  function updateBar(){const u=$('for314UrlInput');if(u&&document.activeElement!==u)u.value=st.url;const e=$('for314ExtLink');if(e)e.href=st.url;const b=$('for314BackBtn'),f=$('for314FwdBtn');if(b)b.disabled=st.idx<=0;if(f)f.disabled=st.idx>=st.hist.length-1}
  function makeIframeEl(){const ifr=document.createElement('iframe');ifr.style.cssText='display:block;width:100%;height:100%;border:0;background:#fff;';ifr.setAttribute('allow','autoplay; fullscreen') /* 総合監査 2026-12-11: 外部コードにクリップボード/マイク/カメラを渡さない */;return ifr}
  function buildDocument(data,displayUrl){
    const css=(data.css||[]).map(x=>'<style>'+String(x).replace(/<\/style/gi,'<\\/style')+'</style>').join('');
    const scripts=(data.scripts||[]).map(x=>{const attrs=(x.raw?' type=\"'+String(x.type||'').replace(/\"/g,'&quot;')+'\"'+(x.id?' id=\"'+String(x.id).replace(/\"/g,'&quot;')+'\"':''):(x.mod?' type=\"module\"':''));return '<script'+attrs+'>'+String(x.code||'').replace(/<\/script/gi,'<\\/script')+'</script>'}).join('');
    const pageBase=(function(){try{const u=new URL(toWorkerUrl(displayUrl)||WORKER_ORIGIN+'/');if(u.protocol==='https:'&&u.hostname==='ws-for314.stpr.workers.dev')return u.href;}catch(e){}return WORKER_ORIGIN+'/chat/';})();
    const base='<base href="'+pageBase.replace(/&/g,'&amp;').replace(/\"/g,'&quot;')+'">';
    const bridge='<script>(function(){\n'+
      'const W='+JSON.stringify(WORKER_ORIGIN)+',P='+JSON.stringify(displayUrl)+',B='+JSON.stringify(pageBase)+';\n'+
      'const BASE=(function(){try{return new URL(B).href}catch(e){return W+"/chat/"}})();\n'+
      'const nativeFetch=window.fetch.bind(window);\n'+
      'window.fetch=function(input,init){const u=typeof input==="string"?input:(input&&input.url)||String(input);return parent.__f314GasFetch(u,init||{},BASE);};\n'+
      'const NativeXHR=window.XMLHttpRequest;function ProxyXHR(){this._headers={};this._responseHeaders={};this._listeners={};this.readyState=0;this.status=0;this.statusText="";this.responseType="";this.response=null;this.responseText="";this.responseURL="";this.timeout=0;this.withCredentials=false;this.upload=new EventTarget();this._aborted=false;}\n'+
      'ProxyXHR.prototype._emit=function(name){const ev=new Event(name);if(typeof this["on"+name]==="function")try{this["on"+name].call(this,ev);}catch(e){};(this._listeners[name]||[]).forEach(f=>{try{f.call(this,ev)}catch(e){}});};\n'+
      'ProxyXHR.prototype.open=function(m,u,a){if(a===false)throw new Error("GAS中継は非同期XHRのみ対応します。");this._m=String(m||"GET").toUpperCase();this._u=new URL(String(u),BASE).href;this._aborted=false;this.readyState=1;this._emit("readystatechange");};\n'+
      'ProxyXHR.prototype.setRequestHeader=function(k,v){const key=String(k);this._headers[key]=this._headers[key]?this._headers[key]+", "+String(v):String(v);};\n'+
      'ProxyXHR.prototype.send=function(b){const self=this;this._aborted=false;parent.__f314GasFetch(this._u,{method:this._m,headers:this._headers,body:b==null?undefined:b},BASE).then(async r=>{if(self._aborted)return;const buf=await r.arrayBuffer(),txt=new TextDecoder().decode(buf),ct=r.headers.get("content-type")||"";self.status=r.status;self.statusText=r.statusText;self.responseURL=self._u;self._responseHeaders={};r.headers.forEach((v,k)=>self._responseHeaders[k.toLowerCase()]=v);self.responseText=txt;let val=txt;try{if(self.responseType==="json")val=txt?JSON.parse(txt):null;else if(self.responseType==="arraybuffer")val=buf;else if(self.responseType==="blob")val=new Blob([buf],{type:ct});else if(self.responseType==="document")val=new DOMParser().parseFromString(txt,/xml/i.test(ct)?"application/xml":"text/html");}catch(e){val=null;}self.response=val;self.readyState=4;self._emit("readystatechange");self._emit("load");self._emit("loadend");}).catch(e=>{if(self._aborted)return;self.status=0;self.statusText="";self.readyState=4;self._emit("readystatechange");self._emit("error");self._emit("loadend");});};\n'+
      'ProxyXHR.prototype.abort=function(){this._aborted=true;this.readyState=0;this.status=0;this._emit("abort");this._emit("loadend");};ProxyXHR.prototype.addEventListener=function(k,f){(this._listeners[k]||(this._listeners[k]=[])).push(f);};ProxyXHR.prototype.removeEventListener=function(k,f){this._listeners[k]=(this._listeners[k]||[]).filter(x=>x!==f);};ProxyXHR.prototype.getResponseHeader=function(k){return this._responseHeaders[String(k||"").toLowerCase()]||null;};ProxyXHR.prototype.getAllResponseHeaders=function(){return Object.keys(this._responseHeaders).map(k=>k+": "+this._responseHeaders[k]+"\r\n").join("");};ProxyXHR.prototype.overrideMimeType=function(){};ProxyXHR.UNSENT=0;ProxyXHR.OPENED=1;ProxyXHR.HEADERS_RECEIVED=2;ProxyXHR.LOADING=3;ProxyXHR.DONE=4;\n'+
      'window.XMLHttpRequest=ProxyXHR;\n'+

      'const NativeWS=window.WebSocket;window.WebSocket=function(url,protocols){let u=new URL(url,BASE),h=u.hostname.toLowerCase();if(h==="for314.com"||h==="www.for314.com"||h.endsWith(".for314.com")){u.protocol="wss:";u.host=new URL(W).host;u.pathname=(h==="for314.com"||h==="www.for314.com"?"":"/_sub/"+h)+u.pathname;}return protocols===undefined?new NativeWS(u.href):new NativeWS(u.href,protocols);};window.WebSocket.prototype=NativeWS.prototype;\n'+
      'document.addEventListener("click",e=>{const a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a){const u=new URL(a.href,BASE);if(u.hostname==="for314.com"||u.hostname.endsWith(".for314.com")){e.preventDefault();parent.postMessage({type:"f314-nav",url:u.href},'+JSON.stringify(location.origin)+');}}},true);\n'+
      'document.addEventListener("submit",e=>{const f=e.target;if(f&&f.action){const u=new URL(f.action,BASE);if(u.hostname==="for314.com"||u.hostname.endsWith(".for314.com")){e.preventDefault();parent.postMessage({type:"f314-nav",url:u.href},'+JSON.stringify(location.origin)+');}}},true);\n'+
      '})();</script>';
    const body=String(data.body||'');
    /* 総合監査 2026-12-11: srcdoc 内にも CSP を課し、侵害された for314.com 側が追加コードの読み込みや任意オリジンへの接続・フォーム送信・フレーム化できないようにする (fetch/XHR は親へ代替済み) */
    const csp='<meta http-equiv="Content-Security-Policy" content="default-src \u0027none\u0027; script-src \u0027unsafe-inline\u0027; style-src \u0027unsafe-inline\u0027; img-src https: data: blob:; media-src https: data: blob:; font-src https: data:; connect-src https://ws-for314.stpr.workers.dev wss://ws-for314.stpr.workers.dev; object-src \u0027none\u0027; base-uri https://ws-for314.stpr.workers.dev; form-action \u0027none\u0027">';
    return '<!doctype html><html><head><meta charset="utf-8">'+csp+base+css+bridge+'</head><body>'+body+scripts+'</body></html>';
  }
  async function loadIntoFrame(ifr,displayUrl,onDone){
    const myGen=++st.gen;let settled=false;setBusy(true,'GASでページを取得中… '+displayUrl);
    const finish=(ok,msg)=>{if(settled||myGen!==st.gen)return;settled=true;clearTimeout(timer);setBusy(false,msg);if(ok&&onDone)onDone()};
    const timer=setTimeout(()=>finish(false,'GAS中継の応答がタイムアウトしました。'),30000);
    try{
      const result=await D.callLong('fetchWorkerHtmlProxy',D.token(),toWorkerUrl(displayUrl),{cookie:st.cookie});
      if(myGen!==st.gen)return;if(!result||result.ok===false)throw new Error(result&&result.error||'ページを取得できませんでした。');
      if(result.cookie)st.cookie=result.cookie;
      if(result.kind!=='html')throw new Error('HTMLページではないため表示できません。');
      ifr.onload=()=>finish(true,'通常HTTP：GAS中継 / WebSocket：Cloudflare Worker ('+displayUrl+')');
      ifr.onerror=()=>finish(false,'GASで取得したページの描画に失敗しました。');
      ifr.srcdoc=buildDocument(result,displayUrl);
    }catch(e){finish(false,'GAS中継エラー: '+(e&&e.message||e));}
  }
  function navigate(input,opts){opts=opts||{};const url=norm(input,st.url);if(!isF(url)){D.toast('for314.com の URL のみ開けます');return}if(!st.isOpen)openUi();if(opts.replace){if(st.idx>=0)st.hist[st.idx]={url};else{st.hist=[{url}];st.idx=0}}else if(!opts.fromHistory){st.hist=st.hist.slice(0,st.idx+1);st.hist.push({url});st.idx=st.hist.length-1}st.url=url;updateBar();const host=$('for314Body');if(!st.frame||st.frame.parentNode!==host){host.replaceChildren();st.frame=makeIframeEl();host.appendChild(st.frame)}loadIntoFrame(st.frame,url)}
  function reload(){return navigate(st.url,{replace:true})}function go(n){const ni=st.idx+n;if(ni<0||ni>=st.hist.length)return;st.idx=ni;navigate(st.hist[ni].url,{fromHistory:true})}const back=()=>go(-1),forward=()=>go(1);
  function openUi(){st.isOpen=true;$('for314Modal').classList.add('open')}function closeCleanup(){st.isOpen=false;st.gen++;if(st.frame){try{st.frame.src='about:blank'}catch(e){}st.frame=null}const host=$('for314Body');if(host)host.replaceChildren();setBusy(false,'')}
  function open(input){const url=norm(input,HOME);if(!st.isOpen){st.hist=[];st.idx=-1}openUi();return navigate(url)}
  function card(container,url){const box=document.createElement('div');box.className='chat-embed-box';const gate=document.createElement('div');gate.className='chat-embed-gate';const t=document.createElement('div');t.className='chat-embed-gate-title';t.append(fmSvg('globe',15),document.createTextNode(' for314 Chat'));const d=document.createElement('div');d.className='chat-embed-gate-desc';d.textContent='通常のHTTP通信はGAS中継、WebSocket通信はCloudflare Workerを使用します。';const h=document.createElement('div');h.className='chat-embed-gate-host';h.textContent=url;const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;flex-wrap:wrap;align-items:center;';const b=document.createElement('button');b.type='button';b.className='chat-embed-gate-btn';b.textContent='開く';b.addEventListener('click',()=>open(url));const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.className='filter-chip';a.style.textDecoration='none';a.textContent='新しいタブで開く';row.append(b,a);gate.append(t,d,h,row);box.appendChild(gate);container.appendChild(box)}
  let roomFrame=null,roomActive=false;function syncRoom(active){const box=$('view-for314');if(!box)return;const comp=$('composerWrap'),emp=$('emptyState'),scr=$('scrollBottomBtn');if(!active){if(roomActive){roomActive=false;box.classList.remove('active');if(roomFrame){try{roomFrame.src='about:blank'}catch(e){}roomFrame=null}box.replaceChildren();if(comp)comp.style.display='block';if(emp)emp.style.display=''}return}roomActive=true;box.classList.add('active');if(comp)comp.style.display='none';if(emp)emp.style.display='none';if(scr)scr.classList.remove('visible');if(!roomFrame||roomFrame.parentNode!==box){box.replaceChildren();roomFrame=makeIframeEl();box.appendChild(roomFrame);loadIntoFrame(roomFrame,HOME)}}
  function wire(){const g=id=>$(id);g('for314BackBtn').addEventListener('click',()=>back());g('for314FwdBtn').addEventListener('click',()=>forward());g('for314ReloadBtn').addEventListener('click',()=>reload());const go1=()=>{const v=(g('for314UrlInput').value||'').trim();if(v)navigate(v)};g('for314GoBtn').addEventListener('click',go1);g('for314UrlInput').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();go1()}});g('for314CloseBtn').addEventListener('click',()=>g('for314Modal').classList.remove('open'));const modal=g('for314Modal');new MutationObserver(()=>{if(!modal.classList.contains('open')&&st.isOpen)closeCleanup()}).observe(modal,{attributes:true,attributeFilter:['class']});updateBar()}
  window.addEventListener('message',ev=>{if(ev.origin!==location.origin||!ev.data||ev.data.type!=='f314-nav')return;if(ev.source===st.frame?.contentWindow){navigate(ev.data.url)}else if(roomFrame&&roomActive&&ev.source===roomFrame.contentWindow){try{loadIntoFrame(roomFrame,String(ev.data.url||st.url))}catch(e){}}}); /* origin も検証 */
  wire();return {open,card,navigate,reload,norm,syncRoom,isOpen:()=>st.isOpen,_st:st};
}
const F314=createFor314({byId:id=>a(id),token:()=>u,call:(name,...args)=>lt(name,...args),callLong:(name,...args)=>dt(name,...args),toast:msg=>gt(msg)});

window.addEventListener("foamia:media-ready",ev=>{const id=String(ev&&ev.detail&&ev.detail.id||"");if(!id)return;for(const msg of U.values()){if(!msg.meta||msg.meta.videoId!==id)continue;const root=document.querySelector(`.message[data-id="${CSS.escape(msg.id)}"]`);if(root)Yt(root,msg)}});
/* 9.1.9.133: 独立した音楽プレイヤーは削除。内部再生・キュー・オートプレイ・シャッフル・リピート・
   連続再生・好み学習・FoamSpark音楽操作は持たず、30秒プレビューはApple Music公式埋め込み経由のみ。
   旧シェルの再生バーDOMと旧端末内音楽データだけ掃除する（旧シェル+新app.jsでも落ちない）。 */
(()=>{try{["nowPlayingBar","nowPlayingQueuePanel","nowPlayingLibraryPanel"].forEach(id=>{const el=a(id);if(el)el.remove()})}catch{}
try{["f-music-queue","f-music-history-v1","f-music-favorites-v1","f-music-sleep-v1","f-music-autoplay-v1","f-music-taste-v1","f-music-ai-pref-v1","f-music-eq-v1","f-music-repeat","f-music-shuffle","f-music-vol","f-music-vol-v2","f-music-mute","f-room-music-sync","f-room-music-session"].forEach(k=>localStorage.removeItem(k))}catch{}})();


(()=>{const inp=a("messageInput"),form=a("composerForm");if(!inp||!form)return;
const cnt=document.createElement("div");cnt.className="msg-counter";cnt.id="msgCounter";cnt.setAttribute("aria-live","polite");form.parentNode.insertBefore(cnt,form);
const max=inp.maxLength>0?inp.maxLength:2e3;
const upd=()=>{const n=inp.value.length,show=n>=max*.75;cnt.classList.toggle("show",show);cnt.classList.toggle("warn",n>=max*.9&&n<max);cnt.classList.toggle("over",n>=max);if(show)cnt.textContent=n+" / "+max};
const ph=()=>{inp.placeholder=x&&x.sendOnEnter===!1?T_("phCtrlEnter"):T_("phEnter")};
inp.addEventListener("paste",e=>{const txt=e.clipboardData&&e.clipboardData.getData("text");if(!txt)return;const room=max-(inp.value.length-(inp.selectionEnd-inp.selectionStart));if(txt.length>room)setTimeout(()=>gt(T_("pasteTooLong").replace("{max}",String(max))),0)});inp.addEventListener("input",upd);inp.addEventListener("focus",ph);inp.addEventListener("blur",()=>{inp.placeholder="メッセージを入力..."});form.addEventListener("submit",()=>setTimeout(upd,0));
inp.addEventListener("keydown",e=>{if(e.key!=="Escape"||e.isComposing)return;const mb=a("modeBanner");if(mb&&mb.classList.contains("visible")){e.preventDefault();An();return}const mp=a("mentionPopup");if(mp&&mp.classList.contains("open")){e.preventDefault();mp.classList.remove("open")}});
setTimeout(upd,0)})();
window.addEventListener("pagehide",()=>{try{P2P.reset()}catch{}});;(()=>{try{if(!window.indexedDB)return;const r=indexedDB.open("foamia-persist-v1",1);r.onupgradeneeded=()=>{try{r.result.createObjectStore("kv")}catch{}};r.onsuccess=()=>{try{const db=r.result,tx=db.transaction("kv","readonly"),st=tx.objectStore("kv"),req=st.getAllKeys(),vreq=st.getAll();tx.oncomplete=()=>{db.close();const ks=req.result||[],vs=vreq.result||[];let changed=0;ks.forEach((k,i)=>{const val=vs[i];if(val==null)return;let cur=null;try{cur=localStorage.getItem(k)}catch{}if(cur===null){try{localStorage.setItem(k,val)}catch{}if(__idbKeys.has(k))__idbMem[k]=val;if(__pk.has(k))__fb[k]=val;changed++}});if(changed){__fbSave();if(ks.includes("f-outbox")){R=d("f-outbox",R);hn();if(R.length)setTimeout(wn,500)}if(ks.includes("f-failed-outbox")){B=d("f-failed-outbox",B);hn()}if(ks.includes("foamia-secret-token")){const tk=c("foamia-secret-token","");if(/^tk_[a-f0-9]{48}$/.test(tk))u=tk}if(ks.includes("foamia-chat-nickname"))v=c("foamia-chat-nickname",v);if(ks.includes("foamia-avatar")){y=c("foamia-avatar",y);w=y}if(ks.includes("f-theme"))x.theme=c("f-theme",x.theme);if(ks.includes("f-lang"))x.lang=c("f-lang",x.lang);if(ks.includes("f-clef-guard"))x.clefGuard="1"===c("f-clef-guard","1");if(ks.includes("f-fav-rooms"))k=d("f-fav-rooms",k);if(ks.includes("f-memos-3")) $=d("f-memos-3",$);Et();rt();applyLang();kt()}}}catch{}}}catch{}})();

/* ===== FoamSpark Beta / Sarashina Controller (v7.29.0 client, UI 8.3.30) ===== */
;(()=>{
"use strict";
const AI_WORKER_BASE=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})();
const aiPanel=a("foamiaAiPanel"),aiBtn=a("toggleAiPanelBtn"),aiBtnMobile=a("toggleAiPanelMobileBtn"),aiLaunchers=[aiBtn,aiBtnMobile].filter(Boolean),aiClose=a("aiCloseBtn"),aiNew=a("aiNewChatBtn"),aiMenuBtn=a("aiMenuBtn"),aiMenu=a("aiPanelMenu"),aiHistoryBtn=a("aiHistoryBtn"),aiHistoryMenu=a("aiHistoryMenu"),aiHistoryList=a("aiHistoryList"),aiHistoryClearBtn=a("aiHistoryClearBtn"),aiSidebarHistoryList=a("aiSidebarHistoryList"),aiSidebarUsage=a("aiSidebarUsage"),aiSidebarNewBtn=a("aiSidebarNewBtn"),aiSidebarClearBtn=a("aiSidebarClearBtn"); /* 8.3.48: /ai サイドバー用の履歴リスト・利用状況・各操作ボタン */
const aiTitle=a("aiPanelTitle"),aiBody=a("aiPanelBody"),aiWelcome=a("aiWelcomeView"),aiMsgsEl=a("aiMessagesView"),aiGenRow=a("aiGeneratingRow"),aiGenLbl=a("aiGeneratingLabel"),aiGenIcon=a("aiGeneratingIcon"),aiStopBtn=a("aiStopGenerationBtn");
const aiCrowded=a("aiCrowdedView"),aiCrowdedDesc=a("aiCrowdedDesc"),aiCrowdedRetry=a("aiCrowdedRetryBtn");
const aiInput=a("aiInput"),aiSend=a("aiSendBtn"),aiPlus=a("aiPlusBtn"),aiSearchChip=a("aiSearchChip"),aiAgentToggle=a("aiAgentModeToggle"),aiNotice=a("aiLegalNote"),aiNoticeClose=a("aiNoticeCloseBtn");
/* 8.3.50: 画像添付（ログイン時のみ・ビジョンモデル sarashina3.2v-nano-thinking で送信） */
const aiImageInput=a("aiImageInput"),aiAttachPreview=a("aiAttachPreview");
const aiModelSelect=a("aiModelSelect"),aiRecordBtn=a("aiRecordBtn"),aiAudioInput=a("aiAudioInput"),aiVoiceSelect=a("aiVoiceSelect");
if(!aiPanel||!aiLaunchers.length)return;
aiLaunchers.forEach(btn=>{btn.hidden=false;btn.style.removeProperty("display");btn.removeAttribute("aria-hidden");btn.setAttribute("aria-controls","foamiaAiPanel")});

let aiOpen=false,aiAdmitted=true,aiStatusBlocked=false,aiSending=false,aiUserStopped=false,aiPollTimer=null,aiHbTimer=null,aiAgentMode=false,aiBrowserAgentAvailable=false;
let aiMessages=[];
/* 8.3.50: 添付画像（data URL）。送信時は model:"nano-thinking" + images として上流へ渡す */
let aiAttachments=[];
let aiModelStored=true;const __aiStoredModel=c("foamia-sarashina-model","__unset__");
let aiModel=__aiStoredModel==="mini"?"mini":__aiStoredModel==="nano"?"nano":(__aiStoredModel==="auto"?"auto":"nano");
if(__aiStoredModel==="__unset__")aiModelStored=false;
if(aiModel!=="nano"&&aiModel!=="mini"&&aiModel!=="auto")aiModel="nano";
let aiCurrentAudio=null,aiCurrentAudioUrl="",aiChatAbortController=null;
let aiMediaRecorder=null,aiMediaStream=null,aiMediaChunks=[],aiRecordTimer=0,aiTranscribing=false,aiDiscardRecording=false,aiRecordRequestId=0,aiAsrController=null,aiLastLauncher=aiBtn||aiBtnMobile;
const aiQuotaLine=a("aiQuotaLine"),aiPersonaInput=a("aiPersonaInput"),aiReasoningSelect=a("aiReasoningEffort");
let aiPersonaUser="",aiReasoningEffort=c("foamia-ai-reasoning-effort","medium");if(!["fastest","low","medium","high"].includes(aiReasoningEffort))aiReasoningEffort="medium";
const aiPersonaValue=()=>String(aiPersonaUser||"").trim().slice(0,300)||String(window.__FOAMIA_AI_PERSONA__||"").trim().slice(0,300);

function aiEsc(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function aiWorkerRunnable(code){
  const bare=String(code||"").replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g," ").replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g,'""');
  if(/=>/.test(bare))return false;
  return !/(?:^|[^\w$.])(?:for|while|do|function|class|new|try|catch|throw|await|async|import|export|require|fetch|eval|document|window|globalThis|process)(?![\w$])/.test(bare);
}
function aiInlineMarkdown(value,sources,messageIndex){
  let text=aiEsc(String(value==null?"":value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,""));
  const tokens=[];
  const keep=html=>{const id=tokens.push(html)-1;return "\u0001I"+id+"\u0001"};
  text=text.replace(/`([^`\n]+)`/g,(_,code)=>keep("<code>"+code+"</code>"));
  text=text.replace(/&lt;br\s*\/?&gt;/gi,()=>keep("<br>"));
  text=text.replace(/!?\[([^\]]+)\]\((https?:\/\/[^\s)]+)(?:\s+(?:"([^"\n]*)"|'([^'\n]*)'|&quot;([^\n]*?)&quot;|&#39;([^\n]*?)&#39;))?\)/g,(all,label,url,titleDouble,titleSingle,titleEntityDouble,titleEntitySingle)=>{
    let safe="";try{const u=new URL(aiUnesc(url));if((u.protocol==="https:"||u.protocol==="http:")&&!u.username&&!u.password){u.hash="";safe=aiEsc(u.href)}}catch{}
    if(!safe)return label;
    const img=all.startsWith("!");const title=titleDouble||titleSingle||titleEntityDouble||titleEntitySingle||"";
    return keep("<a href=\""+safe+"\" target=\"_blank\" rel=\"noopener noreferrer\""+(title?" title=\""+title+"\"":"")+">"+(img?T_("aiImagePrefix"):"")+label+"</a>");
  });
  text=text.replace(/\bhttps?:\/\/(?:(?!&(?:quot|#39|lt|gt);)[^\s<>\u3000-\u303F\uFF00-\uFFEF\u0001])+/gi,raw=>{
    let trimmed=raw.replace(/[.,!?;:，。！？、）】\]]+$/g,"");
    while(trimmed.endsWith(")")&&(trimmed.match(/\)/g)||[]).length>(trimmed.match(/\(/g)||[]).length)trimmed=trimmed.slice(0,-1).replace(/[.,!?;:]+$/g,"");
    if(!trimmed)return raw;
    let safe="";try{const u=new URL(aiUnesc(trimmed));if((u.protocol==="https:"||u.protocol==="http:")&&!u.username&&!u.password)safe=aiEsc(u.href)}catch{}
    return safe?keep("<a href=\""+safe+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+trimmed+"</a>")+raw.slice(trimmed.length):raw;
  });
  text=text.replace(/(?:\[(\d{1,2})\]|【(\d{1,2})】)/g,(all,a,b)=>{
    const n=Number(a||b||0);if(!Number.isInteger(n)||n<1||!Array.isArray(sources)||n>sources.length)return all;
    return keep("<a class=\"ai-citation\" href=\"#ai-src-"+messageIndex+"-"+n+"\" aria-label=\""+aiEsc(T_("aiCitationAria").replace("{n}",String(n)))+"\">["+n+"]</a>");
  });
  text=text.replace(/\*\*(?=[^\s*])([^*\n]*[^\s*])\*\*|(^|[^A-Za-z0-9_])__(?=[^\s_])([^_\n]*[^\s_])__(?![A-Za-z0-9_])/g,(all,a,pre,b)=>a!==undefined?"<strong>"+a+"</strong>":(pre||"")+"<strong>"+b+"</strong>");
  text=text.replace(/~~([^~\n]+)~~/g,"<del>$1</del>");
  text=text.replace(/(^|[\s(（「『])\*(?=[^\s*])([^*\n]*[^\s*])\*(?=$|[\s).,!?:;、。）」』！？])/g,"$1<em>$2</em>");
  text=text.replace(/(^|[\s(（「『])_(?=[^\s_])([^_\n]*[^\s_])_(?=$|[\s).,!?:;、。）」』！？])/g,"$1<em>$2</em>");
  return text.replace(/\u0001I(\d+)\u0001/g,(_,n)=>tokens[Number(n)]||"");
}
function aiMd(text,codeStore,sources,messageIndex){
  const blocks=[];const sourceList=Array.isArray(sources)?sources:[];const msgIndex=Number.isFinite(messageIndex)?messageIndex:0;
  const makeCode=(lang,code)=>{
    const kind=String(lang||"").toLowerCase().split(/\s+/)[0];
    blocks.push({lang:kind,code:String(code||"").replace(/^\n+|\n+$/g,""),runnable:/^(js|javascript|mjs)$/.test(kind)&&aiWorkerRunnable(code)});
    return "\u0000B"+(blocks.length-1)+"\u0000";
  };
  const lines=String(text||"").replace(/\r\n?/g,"\n").split("\n");
  const indentWidth=line=>{const m=String(line||"").match(/^[ \t]*/);return (m?m[0]:"").replace(/\t/g,"    ").length};
  const stripIndent=(line,count)=>{let n=0,i=0;while(i<line.length&&n<count){if(line[i]===" ")n++;else if(line[i]==="\t")n+=4;else break;i++}return line.slice(i)};
  const splitPipeRow=line=>{
    let s=String(line||"").trim();if(s.startsWith("|"))s=s.slice(1);if(s.endsWith("|"))s=s.slice(0,-1);
    const cells=[];let cur="",escaped=false;
    for(let i=0;i<s.length;i++){const ch=s[i];if(ch==="|"&&!escaped){cells.push(cur.trim());cur="";continue}if(ch==="\\"&&!escaped){escaped=true;cur+=ch;continue}escaped=false;cur+=ch}
    cells.push(cur.trim());return cells.map(c=>c.replace(/\\\|/g,"|").trim());
  };
  const isTable=(ls,i)=>i+1<ls.length&&String(ls[i]).includes("|")&&splitPipeRow(ls[i+1]).length===splitPipeRow(ls[i]).length&&splitPipeRow(ls[i+1]).every(c=>/^:?-+:?$/.test(c.replace(/\s/g,"")));
  const marker=line=>{const m=String(line||"").match(/^([ \t]*)([-+*]|\d+[.)])\s+(.*)$/);if(!m)return null;return {indent:m[1].replace(/\t/g,"    ").length,ordered:/^\d/.test(m[2]),start:/^\d/.test(m[2])?Number(m[2].replace(/[.)]$/,"")):1,content:m[3]}};
  const heading=line=>String(line||"").match(/^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/);
  const fence=line=>String(line||"").match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
  const isHr=line=>/^\s{0,3}(?:-{3,}|_{3,}|\*{3,})\s*$/.test(String(line||""));
  const isQuote=line=>/^ {0,3}>/.test(String(line||""));
  const isBlockStart=(ls,i)=>{const line=String(ls[i]||"");return !line.trim()||!!heading(line)||!!fence(line)||isHr(line)||isQuote(line)||!!marker(line)||isTable(ls,i)||(i+1<ls.length&&/^ {0,3}(?:=+|-+)\s*$/.test(String(ls[i+1]||"")))};
  const parseList=(ls,start,depth)=>{
    const first=marker(ls[start]);if(!first)return {html:"",next:start};const base=first.indent,ordered=first.ordered,tag=ordered?"ol":"ul";const items=[];let i=start;
    while(i<ls.length){
      const current=marker(ls[i]);if(!current||current.indent!==base||current.ordered!==ordered)break;
      const itemLines=[current.content];i++;
      while(i<ls.length){
        const line=String(ls[i]||""),m=marker(line),width=indentWidth(line);
        if(m&&m.indent===base)break;
        if(m&&m.indent<base)break;
        if(!line.trim()){
          const next=String(ls[i+1]||""),nm=marker(next);
          if(i+1<ls.length&&(indentWidth(next)>base||(nm&&nm.indent===base))){itemLines.push("");i++;continue}
          i++;break;
        }
        if(width>base){itemLines.push(stripIndent(line,Math.min(width,base+2)));i++;continue}
        if(isBlockStart(ls,i))break;
        // CommonMark lazy continuation: plain, unindented lines continue the paragraph.
        itemLines.push(line);i++;
      }
      let task=null;if(itemLines.length){const tm=itemLines[0].match(/^\[([ xX])\]\s+(.*)$/);if(tm){task=!!tm[1].trim();itemLines[0]=tm[2]}}
      let inner=parseBlocks(itemLines,Math.min(8,depth+1)).join("");
      if(task!==null)inner='<input class="ai-md-task" type="checkbox"'+(task?' checked':'')+' disabled aria-label="'+aiEsc(T_(task?"aiTaskDone":"aiTaskTodo"))+'">'+inner;
      items.push("<li>"+inner+"</li>");
    }
    const startAttr=ordered&&first.start>1?' start="'+first.start+'"':'';
    return {html:"<"+tag+startAttr+">"+items.join("")+(tag==="ol"?"</ol>":"</ul>"),next:i};
  };
  const parseBlocks=(ls,depth=0)=>{
    if(depth>8)return ["<p>"+aiInlineMarkdown(ls.join(" "),sourceList,msgIndex)+"</p>"];
    const out=[];let i=0;
    while(i<ls.length){
      const line=String(ls[i]||"");if(!line.trim()){i++;continue}
      const fm=fence(line);
      if(fm){const fenceText=fm[1],ch=fenceText[0],min=fenceText.length,lang=String(fm[2]||"").trim().split(/\s+/)[0].replace(/[^a-zA-Z0-9+#._-]/g,"").slice(0,24);const code=[];i++;let closed=false;
        while(i<ls.length){const close=String(ls[i]||"").match(/^ {0,3}(`{3,}|~{3,})\s*$/);if(close&&close[1][0]===ch&&close[1].length>=min){closed=true;i++;break}code.push(ls[i]);i++}
        out.push(makeCode(lang,code.join("\n")));continue;
      }
      const hm=heading(line);if(hm){const level=hm[1].length,title=hm[2].trim();
        if(/^(?:考え方(?:の要点|のまとめ)?|思考(?:の要点|のまとめ)?|推論の要約|解法の要点|reasoning summary|approach summary)(?:\s*[（(].*[）)])?$/i.test(title)){
          const inner=[];i++;while(i<ls.length){const nextHead=heading(ls[i]);if(nextHead&&nextHead[1].length<=level)break;inner.push(ls[i]);i++}
          out.push('<div class="ai-thinking-summary"><div class="ai-thinking-summary-body">'+parseBlocks(inner,depth+1).join("")+'</div></div>');continue;
        }
        out.push('<h'+level+' class="ai-h ai-h'+level+'">'+aiInlineMarkdown(title,sourceList,msgIndex)+'</h'+level+'>');i++;continue;
      }
      if(i+1<ls.length&&/^ {0,3}(=+|-+)\s*$/.test(String(ls[i+1]||""))){const level=String(ls[i+1]).trim()[0]==="="?1:2;out.push('<h'+level+' class="ai-h ai-h'+level+'">'+aiInlineMarkdown(line.trim(),sourceList,msgIndex)+'</h'+level+'>');i+=2;continue}
      if(isHr(line)){out.push('<hr class="ai-md-rule">');i++;continue}
      if(isTable(ls,i)){
        const heads=splitPipeRow(ls[i]),aligns=splitPipeRow(ls[i+1]).map(c=>{const v=c.replace(/\s/g,"");return v.startsWith(":")&&v.endsWith(":")?"center":v.endsWith(":")?"right":"left"});
        i+=2;const rows=[];while(i<ls.length&&String(ls[i]||"").includes("|")&&String(ls[i]||"").trim()){const cells=splitPipeRow(ls[i]);rows.push(cells);i++}
        let html='<div class="ai-table-wrap"><table class="ai-md-table"><thead><tr>';heads.forEach((cell,n)=>html+='<th style="text-align:'+aiEsc(aligns[n]||"left")+'">'+aiInlineMarkdown(cell,sourceList,msgIndex)+'</th>');html+='</tr></thead><tbody>';
        rows.forEach(row=>{html+='<tr>';heads.forEach((_,n)=>html+='<td style="text-align:'+aiEsc(aligns[n]||"left")+'">'+aiInlineMarkdown(row[n]||"",sourceList,msgIndex)+'</td>');html+='</tr>'});html+='</tbody></table></div>';out.push(html);continue;
      }
      if(isQuote(line)){
        const quoteLines=[];while(i<ls.length){const q=String(ls[i]||"").match(/^ {0,3}> ?(.*)$/);if(q){quoteLines.push(q[1]);i++;continue}if(!String(ls[i]||"").trim()){if(i+1<ls.length&&isQuote(ls[i+1])){quoteLines.push("");i++;continue}break}if(quoteLines.length&&indentWidth(ls[i])>0){quoteLines.push(stripIndent(String(ls[i]),2));i++;continue}break}
        out.push('<blockquote class="ai-md-quote">'+parseBlocks(quoteLines,depth+1).join("")+'</blockquote>');continue;
      }
      const lm=marker(line);if(lm){const parsed=parseList(ls,i,depth);out.push(parsed.html);i=Math.max(i+1,parsed.next);continue}
      // Paragraph: stop before any block-level construct; keep soft line breaks readable.
      const para=[line.trim()];i++;
      while(i<ls.length&&String(ls[i]||"").trim()&&!isBlockStart(ls,i)){para.push(String(ls[i]).trim());i++}
      out.push('<p>'+aiInlineMarkdown(para.join("\n"),sourceList,msgIndex).replace(/\n/g,"<br>")+'</p>');
    }
    return out;
  };
  const html=parseBlocks(lines).join("");
  return html.replace(/\u0000B(\d+)\u0000/g,(_,rawIndex)=>{
    const index=Number(rawIndex),b=blocks[index];if(!b)return "";
    const escapedCode=aiEsc(b.code);
    if(!b.runnable||!Array.isArray(codeStore))return '<pre><code>'+escapedCode+'</code></pre>';
    codeStore.push(b);const signedIn=typeof aiSignedInUser==="function"&&aiSignedInUser();
    return '<div class="ai-code-block"><div class="ai-code-head"><span class="ai-code-lang">'+aiEsc(b.lang||"text")+'</span><button type="button" class="ai-run-btn'+(signedIn?"":" is-login-gated")+'" data-ai-code="'+(codeStore.length-1)+'">'+aiEsc(T_(signedIn?"aiRun":"aiRunLogin"))+'</button></div><pre><code>'+escapedCode+'</code></pre></div>';
  });
}
function aiUnesc(t){return String(t||"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,"\"").replace(/&#39;/g,"'")}
const aiRunControllers=new Set();
function aiBindRunButtons(root,codeStore){
  if(!root||!Array.isArray(codeStore))return;
  root.querySelectorAll("[data-ai-code]").forEach(btn=>{const block=codeStore[Number(btn.getAttribute("data-ai-code"))];if(block)btn.addEventListener("click",()=>aiRunCodeBlock(btn,block))});
}
async function aiRunCodeBlock(btn,block){
  if(!aiSignedInUser()){
    if(btn){btn.textContent=T_("aiRunLogin");btn.classList.add("is-login-gated")}
    gt(T_("aiRunLoginRequired"));
    const accountLink=document.querySelector("a.accounts-trigger");
    if(accountLink){try{accountLink.click();return}catch{}}
    if(typeof window.__foamiaOpenAccountBridge==="function"){try{if(window.__foamiaOpenAccountBridge())return}catch{}}
    try{window.location.href="/accounts/"}catch{}
    return;
  }
  const host=btn.closest(".ai-code-block");if(!host)return;
  const prior=host.querySelector(".ai-run-out");if(prior){prior.remove();btn.textContent=T_("aiRun");return}
  const out=document.createElement("div");out.className="ai-run-out";
  const bar=document.createElement("div");bar.className="ai-run-bar";
  const title=document.createElement("span");title.textContent=T_("aiRunWorkerTitle");
  const close=document.createElement("button");close.type="button";close.className="ai-run-close";close.textContent=T_("aiCloseRun");
  close.addEventListener("click",()=>{const active=out.__controller;if(active){active.abort();aiRunControllers.delete(active)}out.remove();btn.textContent=T_("aiRun")});
  bar.append(title,close);out.appendChild(bar);host.appendChild(out);
  const addLine=(text,kind="")=>{const line=document.createElement("div");line.className="ai-run-line"+(kind?" "+kind:"");line.textContent=String(text==null?"":text).slice(0,600);out.appendChild(line)};
  const controller=new AbortController();out.__controller=controller;aiRunControllers.add(controller);
  btn.disabled=true;btn.textContent=T_("aiRunning");
  const status=document.createElement("div");status.className="ai-run-status";
  status.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 17 6-5-6-5M12 19h8"/></svg><span></span>';status.querySelector("span").textContent=T_("aiRunStatus");
  out.appendChild(status);addLine(T_("aiRunStarting"),"muted");
  const timer=setTimeout(()=>controller.abort(),10000);
  try{
    const identity=await aiIdentityFields();
    if(!identity.accountSession)throw new Error(T_("aiRunLoginRequired"));
    const source=aiUnesc(block.code);
    const res=await fetch(AI_WORKER_BASE+"/__sai/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...identity,code:source}),cache:"no-store",credentials:"omit",signal:controller.signal});
    const data=await res.json().catch(()=>({ok:false,error:T_("aiRunBadResponse")}));
    if(!res.ok||!data||!data.ok){const er=new Error(String(data&&data.error||T_("aiRunFailedDefault")));er.code=String(data&&data.code||"");throw er}
    out.querySelectorAll(".ai-run-line").forEach(line=>line.remove());
    (Array.isArray(data.logs)?data.logs:[]).forEach(line=>addLine(line));
    if(Object.prototype.hasOwnProperty.call(data,"result"))addLine(T_("aiRunResultPrefix")+String(data.result),"result");
    const vars=data.variables&&typeof data.variables==="object"?Object.entries(data.variables):[];
    if(vars.length)addLine(T_("aiRunVarsPrefix")+vars.map(([k,v])=>k+" = "+v).join(" / "),"muted");
    if(!data.logs?.length&&!Object.prototype.hasOwnProperty.call(data,"result"))addLine(T_("aiRunNoOutput"),"muted");
    addLine(T_("aiRunCpu").replace("{ms}",String(data.cpuMs??"—")).replace("{n}",String(data.statements??"—")),"muted");
    const note=document.createElement("div");note.className="ai-run-note";note.textContent=T_("aiRunNote");out.appendChild(note);
  }catch(error){
    out.querySelectorAll(".ai-run-line").forEach(line=>line.remove());
    addLine(error&&error.name==="AbortError"?T_("aiRunTimeout"):T_("aiRunFailedPrefix")+String(error&&error.message||error),"err");
  }finally{
    clearTimeout(timer);aiRunControllers.delete(controller);if(out.__controller===controller)out.__controller=null;btn.disabled=false;btn.textContent=T_("aiRun");
  }
}
async function aiIdentityFields(){
  const fields={clientToken:String(u||"")};
  if(!/^[a-zA-Z0-9_-]{16,128}$/.test(fields.clientToken))throw new Error(T_("aiIdentityMissing"));
  const api=window.__foamiaAccountSession;
  await Promise.resolve(window.__foamiaAccountSessionReady);
  let signedIn=false;try{signedIn=!!(api&&typeof api.isAuthenticated==="function"&&api.isAuthenticated())}catch{}
  if(signedIn){
    const session=await api.getChatSession(fields.clientToken);
    if(!session||!session.token)throw new Error(T_("aiAuthMissing"));
    fields.accountSession=String(session.token);
  }
  return fields;
}
async function aiCall(path,method,payload){
  const opts={method:method||"POST",headers:{}};
  if(method!=="GET"){opts.headers["Content-Type"]="application/json";opts.body=JSON.stringify(payload||{})}
  /* 8.3.42: 状態確認・履歴読み込みが応答しなくても UI が固まらないようタイムアウトを設ける */
  const ctrl=typeof AbortController!=="undefined"?new AbortController():null;
  const timer=ctrl?setTimeout(()=>{try{ctrl.abort("timeout")}catch(_e){}},("GET"===method?10000:15000)):0;
  try{
    const res=await fetch(AI_WORKER_BASE+path,{...opts,cache:"no-store",credentials:"omit",signal:ctrl?ctrl.signal:undefined});
    const data=await res.json().catch(()=>({ok:false,error:T_("aiReadFailed")}));
    data.httpStatus=res.status;return data;
  }catch(err){
    if(err&&(err.name==="AbortError"||String(err.message||"").includes("timeout")))throw Object.assign(new Error(T_("aiStatusTimeout")),{code:"ai_timeout",retryable:true});
    throw err;
  }finally{if(timer)clearTimeout(timer)}
}
/* 8.3.48: 利用状況は設定メニューと /ai サイドバーの両方に描画する */
function aiRenderQuota(status){[aiQuotaLine,aiSidebarUsage].filter(Boolean).forEach(box=>aiRenderQuotaInto(box,status))}
function aiRenderQuotaInto(box,status){
  try{
    if(!box)return;
    box.replaceChildren();
    if(!status||!status.ok){box.hidden=true;return}
    box.hidden=false;
    const usage=status.usage||{},windows=usage.windows||{};
    const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
    const head=make("div","ai-usage-head");head.append(make("strong","ai-usage-title",T_("aiUsageTitle")),make("span","ai-usage-tier",usage.tier==="login"?T_("aiUsageLogin"):T_("aiUsageGuest")));box.appendChild(head);
    if(status.configured===false){box.appendChild(make("p","ai-usage-message",T_("aiUsageUnavailable")));return}
    if(status.disabled){box.appendChild(make("p","ai-usage-message is-warning",T_("aiUsageDisabled")));}
    else if(status.blocked){box.appendChild(make("p","ai-usage-message is-warning",T_("aiUsageBlocked")));}
    /* 8.3.42: 利用枠の数値は非公開。状態レベルとリセット時刻だけを表示する。 */
    const definitions=[["h5","aiUsageH5"],["day","aiUsageDay"],["week","aiUsageWeek"]];
    for(const [key,label] of definitions){
      const w=windows[key];if(!w)continue;
      const level=String(w.level||"ok");
      if(level==="full")continue;
      const section=make("div","ai-usage-window");
      section.append(make("span","ai-usage-window-title",T_(label)),make("span","ai-usage-level is-"+level,level==="low"?T_("aiUsageLevelLow"):T_("aiUsageLevelOk")));
      const reset=new Date(Number(w.resetAt)||0);
      if(Number.isFinite(reset.getTime())&&reset.getTime()>0)section.append(make("span","ai-usage-reset",T_("aiUsageReset")+": "+reset.toLocaleString((x&&x.lang)==="ja"?"ja-JP":"en-US",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})));
      box.appendChild(section);
    }
    const hint=make("p","ai-usage-hint",usage.tier==="guest"?T_("aiUsageGuestHint"):T_("aiUsageLoginHint"));box.appendChild(hint);
    if(usage.tier==="guest"&&usage.networkGuard&&usage.networkGuard.active)box.appendChild(make("p","ai-usage-hint",T_("aiUsageNetworkHint")));
  }catch(e){if(box)box.hidden=true}
}
function aiSyncTransportUi(){}
function aiSyncSearchUi(){if(aiSearchChip)aiSearchChip.hidden=true}
function aiPlaceGenRow(){
  if(!aiGenRow||!aiMsgsEl)return;
  if(!aiGenRow._park)aiGenRow._park={p:aiGenRow.parentNode,n:aiGenRow.nextSibling};
  const live=aiMsgsEl.querySelector(".ai-msg-body.ai-live");
  if(live&&live.parentElement)live.parentElement.insertBefore(aiGenRow,live);
}
function aiSetProgress(progress){
  const data=progress&&typeof progress==="object"?progress:{};
  const stage=String(data.stage||"generating");
  const svg=(path)=>'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  const icons={
    execute:svg('<path d="m4 17 6-5-6-5M12 19h8"/>'),
    search:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'),
    thinking:svg('<path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>'),
    summarizing:svg('<path d="M4 5h16M4 10h16M4 15h11M4 20h8"/><path d="m17 17 2 2 3-4"/>'),
    preparing:svg('<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/>'),
    generating:svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    checking:svg('<path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/>')
  };
  if(aiGenRow){aiGenRow.dataset.stage=stage;aiGenRow.setAttribute("aria-busy","true")}
  if(aiGenIcon)aiGenIcon.innerHTML='<span class="ai-gen-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  if(aiGenLbl){const stageKey="aiStage"+stage.charAt(0).toUpperCase()+stage.slice(1);let localized=T_(stageKey);if(stage==="thinking"&&window.__FOAMIA_AI_SEARCH__!==true){const plain=T_("aiStageThinkingPlain");if(plain&&plain!=="aiStageThinkingPlain")localized=plain}const known=localized&&localized!==stageKey&&localized!=="aiStageThinkingPlain";const ja=((x&&x.lang)||"ja")==="ja";aiGenLbl.textContent=String((known?localized:"")||(ja&&data.message)||data.message||T_("aiStageGenerating"))}
}
function aiSetStopButtonState(mode){
  if(!aiStopBtn)return;
  const label=aiStopBtn.querySelector("span");
  if(mode==="stopping"){
    aiStopBtn.disabled=true;aiStopBtn.setAttribute("aria-label",T_("aiStoppingAria"));
    if(label)label.textContent=T_("aiStoppingLabel");else aiStopBtn.textContent=T_("aiStoppingLabel");
  }else{
    aiStopBtn.disabled=false;aiStopBtn.setAttribute("aria-label",T_("aiStopAria"));
    if(label)label.textContent=T_("aiStopLabel");else aiStopBtn.textContent=T_("aiStopLabel");
  }
}
function aiStopGeneration(){
  if(!aiSending||!aiChatAbortController)return;
  aiUserStopped=true;aiSetStopButtonState("stopping");
  try{aiChatAbortController.abort("user-stop")}catch{aiChatAbortController.abort()}
}
if(aiStopBtn)aiStopBtn.addEventListener("click",aiStopGeneration);
function aiSetMenu(open){if(!aiMenu||!aiMenuBtn)return;aiMenu.hidden=!open;aiMenuBtn.setAttribute("aria-expanded",open?"true":"false")}
let aiCooldownUntil=0,aiCooldownTimer=0;
function aiCooldownSeconds(){return Math.max(1,Math.ceil((aiCooldownUntil-Date.now())/1000))}
function aiSyncComposerMode(){const hasText=!!String(aiInput&&aiInput.value||"").trim()||aiAttachments.length>0,recording=!!(aiMediaRecorder&&aiMediaRecorder.state==="recording"),cooling=Date.now()<aiCooldownUntil;if(aiSend){aiSend.hidden=!hasText||recording||aiSending;aiSend.disabled=aiSending||aiTranscribing||cooling||!aiAdmitted;aiSend.title=!aiAdmitted?(aiStatusBlocked?T_("aiUsageBlocked"):T_("aiUsageUnavailable")):cooling?T_("aiCooldownTitle").replace("{sec}",String(aiCooldownSeconds())):T_("aiSendTitle")}if(aiRecordBtn)aiRecordBtn.hidden=(hasText&&!recording)||aiSending;if(aiStopBtn)aiStopBtn.hidden=!aiSending}
function aiStartCooldown(seconds){
  const s=Math.max(5,Math.min(3600,Math.ceil(Number(seconds)||60)));
  aiCooldownUntil=Math.max(aiCooldownUntil,Date.now()+s*1000);
  if(!aiCooldownTimer)aiCooldownTimer=setInterval(()=>{if(Date.now()>=aiCooldownUntil){clearInterval(aiCooldownTimer);aiCooldownTimer=0;aiCooldownUntil=0}aiSyncComposerMode()},1000);
  aiSyncComposerMode()
}
function aiShowCrowded(pos,active,max){
  aiAdmitted=false;aiPanel.classList.remove("ai-mode-welcome");if(aiCrowded)aiCrowded.hidden=false;if(aiWelcome)aiWelcome.hidden=true;if(aiMsgsEl)aiMsgsEl.hidden=true;if(aiGenRow)aiGenRow.hidden=true;if(aiNew)aiNew.hidden=true;
  if(aiCrowdedDesc)aiCrowdedDesc.textContent=T_("aiCrowdedDesc")+(pos?T_("aiCrowdedPos").replace("{n}",String(pos)):"");if(aiSend)aiSend.disabled=true;
}
function aiShowChatOrWelcome(){
  if(aiCrowded)aiCrowded.hidden=true;const hasMsgs=aiMessages.length>0;
  aiPanel.classList.toggle("ai-mode-welcome",!hasMsgs);
  if(aiWelcome)aiWelcome.hidden=hasMsgs;if(aiMsgsEl)aiMsgsEl.hidden=!hasMsgs;if(aiNew)aiNew.hidden=!hasMsgs;
  if(aiGenRow&&!aiSending)aiGenRow.hidden=true;
  if(aiSend)aiSend.disabled=aiSending||aiTranscribing;
  aiSyncComposerMode();
}
/* 9.1.9.141: 評価の連打・反対評価との競合・再描画での二重送信を防ぐ。
   送信中は両ボタンを止め、429/通信失敗は同じfeedbackIdで1回だけ再送する（サーバーはupsertで冪等）。 */
const aiFeedbackPending=new WeakMap();
async function aiSendFeedback(message,rating,button){
  if(!message||!['up','down'].includes(rating)||message.feedback===rating||aiFeedbackPending.has(message))return;
  aiFeedbackPending.set(message,rating);
  const id=message.feedbackId||(message.feedbackId=(crypto.randomUUID?crypto.randomUUID():(Date.now().toString(16)+Math.random().toString(16).slice(2)).padEnd(32,"0").slice(0,32)));
  const btns=button&&button.parentNode?button.parentNode.querySelectorAll(".ai-act-btn"):[];
  if(btns[1])btns[1].disabled=true;if(btns[2])btns[2].disabled=true;
  if(button){button.classList.add("active");button.setAttribute("aria-pressed","true");button.setAttribute("aria-busy","true")}
  try{
    const identity=await aiIdentityFields();
    const payload={...identity,feedbackId:id,rating,model:message.model&&String(message.model).includes("3.2")?"mini":"nano",searched:Boolean(message.searched)};
    let result=null,lastError=null;
    for(let attempt=0;attempt<2;attempt++){
      try{result=await aiCall("/__sai/feedback","POST",payload)}catch(e){result=null;lastError=e}
      if(result&&result.ok)break;
      const retryable=!result||result.code==="feedback_rate_limited"||result.httpStatus===429||result.httpStatus>=500;
      if(attempt===0&&retryable){await new Promise(r=>setTimeout(r,Math.min(3000,Math.max(800,(Number(result&&result.retryAfter)||1)*1000))));continue}
      break;
    }
    if(!result||!result.ok)throw lastError||new Error(result&&result.error||T_("aiFeedbackFailed"));
    message.feedback=rating;aiHistoryPush();aiRenderMessages();gt(T_("aiFeedbackSaved"));
  }catch(error){
    if(btns[1])btns[1].disabled=false;if(btns[2])btns[2].disabled=false;
    if(button){button.classList.remove("active");button.setAttribute("aria-pressed","false");button.removeAttribute("aria-busy")}
    gt(T_("aiFeedbackFailed"));
  }finally{aiFeedbackPending.delete(message)}
}
/* 8.3.41: rows that were already shown never replay their entrance animation, and a re-render never drags the view
   back to the bottom while the reader is looking at earlier text. */
const aiAnimatedMessages=new WeakSet();
function aiNearBottom(){return aiBody.scrollHeight-aiBody.scrollTop-aiBody.clientHeight<96}
function aiBindDetails(body,m){body.querySelectorAll("details").forEach((d,i)=>{if(m._detailsOpen&&m._detailsOpen[i])d.open=true;d.addEventListener("toggle",()=>{(m._detailsOpen=m._detailsOpen||[])[i]=d.open})})}
function aiUpdateLiveMessage(m){
  const idx=aiMessages.indexOf(m),row=idx>=0?aiMsgsEl.children[idx]:null;
  const body=row&&row.classList.contains("assistant")?row.querySelector(".ai-msg-body"):null;
  if(!body){aiRenderMessages("sticky");return}
  const near=aiNearBottom();
  body.className="ai-msg-body"+(m._live?" ai-live":"");
  const codeStore=m._codeBlocks=[];
  body.innerHTML=aiMd(m.content,codeStore,aiNormalizeSources(m.sources),idx);
  aiBindRunButtons(body,codeStore);aiBindDetails(body,m);
  if(near)aiBody.scrollTop=aiBody.scrollHeight;
}
/* 8.3.90: 失敗状態のバブルを会話から取り除き、直前の質問を送り直す（質問と会話は保持したまま） */
function aiRetryFailed(m,btn){
  if(aiSending)return;
  const idx=aiMessages.indexOf(m);if(idx<0)return;
  const prev=aiMessages.slice(0,idx).reverse().find(x=>x.role==="user");
  if(!prev)return;
  if(btn)btn.disabled=true;
  aiMessages=aiMessages.slice(0,idx);aiRenderMessages();
  aiDispatch(prev.content,true,prev);
}
function aiRenderMessages(mode){
  const sticky=mode==="sticky",wasNear=sticky?aiNearBottom():true,prevTop=aiBody.scrollTop;
  if(aiGenRow&&aiGenRow._park&&aiMsgsEl.contains(aiGenRow)){const pk=aiGenRow._park;if(pk.p)pk.p.insertBefore(aiGenRow,pk.n)}
  aiMsgsEl.replaceChildren();
  aiMessages.forEach((m,idx)=>{
    const row=document.createElement("div");row.className="ai-msg "+(m.role==="user"?"user":"assistant");
    if(aiAnimatedMessages.has(m))row.style.animation="none";else{aiAnimatedMessages.add(m);row.style.animationDelay=Math.min(idx,8)*.03+"s"}
    if(m.role==="user"){
      /* 8.3.50: 添付画像のサムネイル（Gemini風・右寄せ） */
      if(Array.isArray(m.images)&&m.images.length){const strip=document.createElement("div");strip.className="ai-msg-images";m.images.forEach(u=>{if(typeof u==="string"&&/^data:image\//.test(u)){const im=document.createElement("img");im.src=u;im.alt="";im.loading="lazy";strip.appendChild(im)}});if(strip.childNodes.length)row.appendChild(strip)}
      if(m.content){const b=document.createElement("div");b.className="ai-msg-bubble";b.textContent=m.content;row.appendChild(b)}
    }else if(m._failed){
      /* 8.3.90: 生成失敗状態。質問と会話は保持され、この場に失敗理由と「再試行」を表示する */
      const st=document.createElement("div");st.className="ai-msg-status ai-msg-status-error";st.textContent=String(m.statusMessage||T_("aiErrorPrefix"));row.appendChild(st);
      const rt=document.createElement("button");rt.type="button";rt.className="ai-retry-btn";rt.textContent=T_("aiRetry");rt.setAttribute("aria-label",T_("aiRetry"));
      rt.addEventListener("click",()=>aiRetryFailed(m,rt));row.appendChild(rt);
      aiMsgsEl.appendChild(row);return;
    }else{
      const body=document.createElement("div");body.className="ai-msg-body"+(m._live?" ai-live":"");const codeStore=m._codeBlocks=[];const normalizedSources=aiNormalizeSources(m.sources);body.innerHTML=aiMd(m.content,codeStore,normalizedSources,idx);aiBindRunButtons(body,codeStore);aiBindDetails(body,m);row.appendChild(body);if(m.searchUnavailable){const snote=document.createElement("div");snote.className="ai-search-unavailable";snote.style.cssText="font-size:11px;color:var(--muted);margin-top:4px;";snote.textContent=T_("aiSearchUnavailable");row.appendChild(snote)}
      if(normalizedSources.length){
        const strip=document.createElement("div");strip.className="ai-sources-strip";const lbl=document.createElement("div");lbl.className="ai-sources-label";lbl.textContent=T_("aiSourcesLabel").replace("{n}",String(normalizedSources.length));
        const sc=document.createElement("div");sc.className="ai-sources-scroll";normalizedSources.forEach((src,si)=>{const url=src.url;if(!url)return;const card=document.createElement("a");card.className="ai-source-card";card.id="ai-src-"+idx+"-"+(si+1);card.href=url;card.target="_blank";card.rel="noopener noreferrer";const dm=document.createElement("div");dm.className="ai-source-dom";dm.textContent="["+(si+1)+"] "+(src.domain||"web");const tt=document.createElement("div");tt.className="ai-source-tit";tt.textContent=src.title||url;card.append(dm,tt);sc.appendChild(card)});strip.append(lbl,sc);row.appendChild(strip);
      }
      /* 8.3.53: AIが実際に使用した機能を個別に表示する。 */
      if(Array.isArray(m.tools)&&m.tools.length){
        const badgeMap=[["translate","aiToolTranslateBadge"],["search","aiToolSearchBadge"],["open","aiToolOpenBadge"],["calculate","aiToolCalcBadge"],["convert","aiToolConvertBadge"],["analyze","aiToolAnalyzeBadge"],["json","aiToolJsonBadge"],["data","aiToolDataBadge"],["table","aiToolTableBadge"],["compare","aiToolCompareBadge"],["date","aiToolDateBadge"],["code","aiToolCodeBadge"],["browser","aiToolBrowserBadge"]];
        const used=badgeMap.filter(([tool])=>m.tools.includes(tool));
        (used.length?used:[["other","aiToolOtherBadge"]]).forEach(([,key])=>{const tb=document.createElement("div");tb.className="ai-tool-badge";tb.textContent=key==="aiToolBrowserBadge"?"Cloudflare Browser Run":T_(key);row.appendChild(tb)});
      }
      if(m.incomplete){const status=document.createElement("div");status.className="ai-msg-status ai-msg-status-warning";status.textContent=String(m.statusMessage||T_("aiPartialNote"));row.appendChild(status)}
      const acts=document.createElement("div");acts.className="ai-msg-actions";
      const mkAct=(title,svg,fn)=>{const bt=document.createElement("button");bt.type="button";bt.className="ai-act-btn";bt.title=title;bt.setAttribute("aria-label",title);bt.innerHTML=svg;bt.addEventListener("click",()=>fn(bt));return bt};
      const speakSvg='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
      acts.append(
        mkAct(T_("aiReadAloud"),speakSvg,bt=>aiSpeak(m.content,bt)),
        mkAct(T_("aiGoodAnswer"),"<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M7 10v12\"/><path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z\"/></svg>",bt=>aiSendFeedback(m,"up",bt)),
        mkAct(T_("aiPoorAnswer"),"<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M17 14V2\"/><path d=\"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z\"/></svg>",bt=>aiSendFeedback(m,"down",bt)),
        mkAct(T_("aiRegenerate"),"<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/></svg>",()=>{if(aiSending)return;const prev=aiMessages.slice(0,idx).reverse().find(x=>x.role==="user");if(prev){aiMessages=aiMessages.slice(0,idx);aiRenderMessages();aiDispatch(prev.content,true,prev)}}),
        mkAct(T_("copy"),"<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg>",()=>{navigator.clipboard?.writeText(m.content).then(()=>gt(T_("copied"))).catch(()=>{})}),
        ...(document.documentElement.dataset.foamiaAiStandalone==="true"?[]:[mkAct(T_("aiPostToRoom"),"<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg>",()=>aiPostToChat(m))])
      );
      const feedbackButtons=acts.querySelectorAll(".ai-act-btn");
      if(m.feedback||aiFeedbackPending.has(m)){const chosen=(m.feedback||aiFeedbackPending.get(m))==="up"?1:2;const target=feedbackButtons[chosen];if(target){target.classList.add("active");target.setAttribute("aria-pressed","true");if(!m.feedback)target.setAttribute("aria-busy","true")}feedbackButtons[1].disabled=true;feedbackButtons[2].disabled=true;}
      if(!m._live)row.appendChild(acts);
      if(idx===aiMessages.length-1&&!m._live&&!m._failed){const disc=document.createElement("div");disc.className="ai-msg-disclaimer";disc.textContent=T_("aiInaccurate");row.appendChild(disc)}
    }
    aiMsgsEl.appendChild(row);
  });if(aiSending)aiPlaceGenRow();if(wasNear)aiBody.scrollTop=aiBody.scrollHeight;else aiBody.scrollTop=prevTop;
}
// Short refreshes after an AI action and slower background checks share one request.
let aiStatusPending = null;
let aiStatusCheckedAt = -Infinity;
let aiStatusSucceeded = false;
function aiHeartbeat(action = "heartbeat") {
  if (action === "leave" || !aiOpen || document.visibilityState === "hidden" || navigator.onLine === false) return;
  if (aiStatusPending) return aiStatusPending;
  const delay = action === "heartbeat" && aiStatusSucceeded && aiAdmitted ? 120000 : 15000;
  if (Date.now() - aiStatusCheckedAt < delay) return;
  aiStatusCheckedAt = Date.now();
  const pending = (async () => {
    try {
      const identity = await aiIdentityFields();
      if (aiStatusPending !== pending) return;
      if (!aiOpen || document.visibilityState === "hidden") {
        aiStatusCheckedAt = -Infinity;
        return;
      }
      const status = await aiCall("/__sai/status", "POST", identity);
      if (aiStatusPending !== pending) return;
      aiStatusSucceeded = Boolean(status && status.ok);
      if (!aiStatusSucceeded && Number(status?.httpStatus) >= 500) return;
      aiBrowserAgentAvailable = Boolean(status?.ok && status.browserAgentAvailable && aiSignedInUser());
      aiSyncAgentUi();
      aiStatusBlocked = Boolean(status?.ok && status.blocked && !status.disabled);
      aiAdmitted = Boolean(status?.ok && status.configured && !status.disabled && !status.blocked);
      aiRenderQuota(aiStatusSucceeded ? status : null);
      aiSyncComposerMode();
    } catch (_) {
      if (aiStatusPending === pending) aiStatusSucceeded = false;
    } finally {
      if (aiStatusPending === pending) aiStatusPending = null;
    }
  })();
  aiStatusPending = pending;
  return pending;
}
document.addEventListener("visibilitychange", () => aiHeartbeat());
window.addEventListener("online", () => aiHeartbeat("join"));
function aiStopCurrentAudio(){try{if(aiCurrentAudio){aiCurrentAudio.pause();aiCurrentAudio.src="";aiCurrentAudio=null}if(aiCurrentAudioUrl){URL.revokeObjectURL(aiCurrentAudioUrl);aiCurrentAudioUrl=""}}catch{}}
async function aiSpeak(text,button){
  if(!text||button&&button.disabled)return;
  const source=String(text).trim();if(source.length<2)return;
  const input=source.slice(0,700);if(source.length>700)gt(T_("aiSpeakLimit"));
  if(button){button.disabled=true;button.title=T_("aiSpeakGenerating")}
  try{
    const identity=await aiIdentityFields();
    const res=await fetch(AI_WORKER_BASE+"/__sai/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...identity,input,voice:String(aiVoiceSelect&&aiVoiceSelect.value||"ja_f_1"),speed:1}),cache:"no-store",credentials:"omit"});
    if(!res.ok){const d=await res.json().catch(()=>null);throw new Error(d&&d.error||T_("aiSpeakFailed"))}
    const blob=await res.blob();if(!blob.size)throw new Error(T_("aiSpeakEmpty"));
    aiStopCurrentAudio();aiCurrentAudioUrl=URL.createObjectURL(blob);aiCurrentAudio=new Audio(aiCurrentAudioUrl);
    const audio=aiCurrentAudio;audio.addEventListener("ended",()=>{if(aiCurrentAudio===audio)aiStopCurrentAudio()},{once:true});
    await audio.play();if(button)button.title=T_("aiSpeakPlaying");
  }catch(e){gt(String(e&&e.message||e))}
  finally{if(button){button.disabled=false;button.title=T_("aiReadAloud")}aiHeartbeat("usage")} /* 8.3.47: heartbeat は finally の1回のみ（成功時に二重送信されていた） */
}
function aiPostToChat(m){
  try{if(typeof Qn!=="function"){gt(T_("chatUnavailable"));return}const text=String(m&&m.content||"").slice(0,2000);if(!text){gt(T_("nothingToPost"));return}Qn({roomId:q,senderName:v,text:text,clientToken:u,meta:{type:"ai",model:String(m&&m.model||"").slice(0,64),searched:Boolean(m&&m.searched)}}).then(()=>gt(T_("postedToChat"))).catch(e=>gt(String(e&&e.message||e)))}catch(e){gt(String(e&&e.message||e))}
}
function aiUpdateLaunchers(){
  aiLaunchers.forEach(btn=>{btn.classList.toggle("active",aiOpen);btn.setAttribute("aria-expanded",aiOpen?"true":"false")});
}
/* 9.0.0.0: /ai 起動 FIX。AI_EFFORT_* 定数はスタンドアロン即時オープン（aiSetOpen → aiApplyModelGate → aiEffortApply）より後に宣言されており TDZ で起動が落ちていた（8.3.92 由来）。宣言を呼び出しより前に移動。 */
const AI_EFFORT_LEVELS=["fastest","low","medium","high"];
const AI_EFFORT_KEYS=["aiEffortFastest","aiEffortLow","aiEffortMedium","aiEffortHigh"];
const AI_EFFORT_STOPS=["12.5%","37.5%","62.5%","87.5%"];
const AI_EFFORT_FILLW=["calc(12.5% + 12px)","calc(37.5% + 12px)","calc(62.5% + 12px)","calc(87.5% + 12px)"];
/* 9.1.9.155: チャット内AI「FoamSpark」は /ai の埋め込み。同一オリジンのFoamia配信面
   （web.app / Pages / f5 / Vercel / GitHub Pages）でのみ埋め込み、GAS版などでは
   従来パネルをフォールバックとして使う。iframeは初めて開くまで読み込まない。
   ログイン・テーマ・言語は同一オリジンのlocalStorage/Firebaseを共有する。 */
const FM_AI_EMBED_HOSTS=["foamia.web.app","foamia.pages.dev","foamia.f5.si","foamia-f5.pages.dev","foamia.vercel.app","foamia-chat.github.io"];
let fmAiEmbedLoaded=false,fmAiEmbedSession="";
function fmAiEmbedEnsure(){
  try{
    const wrap=document.getElementById("aiEmbedWrap"),frame=document.getElementById("aiEmbedFrame");
    if(!wrap||!frame||!aiPanel)return false;
    if(FM_AI_EMBED_HOSTS.indexOf(location.hostname)<0)return false;
    aiPanel.classList.add("ai-embed-mode");wrap.hidden=false;
    const fmSession=(()=>{try{return localStorage.getItem("foamia-bridge-session")||""}catch{return ""}})();
    if(fmAiEmbedLoaded&&fmSession!==fmAiEmbedSession){fmAiEmbedLoaded=false}
    if(!fmAiEmbedLoaded){
      fmAiEmbedLoaded=true;fmAiEmbedSession=fmSession;
      const fb=document.getElementById("aiEmbedFallback");
      let loaded=false;
      frame.addEventListener("load",()=>{loaded=true;if(fb)fb.hidden=true});
      setTimeout(()=>{if(!loaded&&fb)fb.hidden=false},15000);
      const lang=(()=>{try{return localStorage.getItem("f-lang")||"ja"}catch{return "ja"}})();
      frame.src="/ai?embed=1&lang="+encodeURIComponent(lang);
    }
    return true;
  }catch{return false}
}
function aiSetOpen(next,trigger){
  const want=Boolean(next);if(want===aiOpen)return;clearInterval(aiHbTimer);clearTimeout(aiPollTimer);
  if(want){
    if(trigger)aiLastLauncher=trigger;
    aiOpen=true;aiPanel.hidden=false;const fmEmbedded=fmAiEmbedEnsure();
    requestAnimationFrame(()=>requestAnimationFrame(()=>aiPanel.classList.add("open")));
    aiUpdateLaunchers();aiSyncTransportUi();aiSyncSearchUi();try{if(typeof aiSyncMusicConnectorUi==="function")aiSyncMusicConnectorUi()}catch{}aiApplyModelGate();aiShowChatOrWelcome();
    if(aiGenRow)aiGenRow.hidden=!aiSending;
    if(!fmEmbedded){aiHeartbeat("join");aiHbTimer=setInterval(()=>aiHeartbeat("heartbeat"),30000);setTimeout(()=>{if(aiOpen&&aiInput)aiInput.focus()},280)}
  }else{
    aiOpen=false;aiSetMenu(false);aiSetHistory(false);aiHistoryPush();clearTimeout(aiRecordTimer);aiStopRecording(false);if(aiAsrController){try{aiAsrController.abort()}catch{}aiAsrController=null}aiStopCurrentAudio();if(aiChatAbortController){try{aiChatAbortController.abort()}catch{}aiChatAbortController=null}
    aiPanel.classList.remove("open");aiUpdateLaunchers();if(aiGenRow)aiGenRow.hidden=true;
    const done=()=>{if(!aiOpen)aiPanel.hidden=true};
    aiPanel.addEventListener("transitionend",function te(ev){if(ev.target!==aiPanel)return;aiPanel.removeEventListener("transitionend",te);done()});
    setTimeout(done,360);
    setTimeout(()=>{if(!aiOpen&&aiLastLauncher&&typeof aiLastLauncher.focus==="function")aiLastLauncher.focus()},0);
  }
}
aiLaunchers.forEach(btn=>btn.addEventListener("click",()=>aiSetOpen(!aiOpen,btn)));
if(document.documentElement.dataset.foamiaAiStandalone==="true")aiSetOpen(true,aiLaunchers[0]);/* 9.0.0.0: 新デザイン（リキッドグラス）は起動直後に確実に適用する。設定モーダルはこの時点でDOM に挿入済みであり、fmNewDesignApply は冪等（二重読み込みガード付き）。Da() 経由のEt() は接続経路のどこで走るか環境依存のため、ここで明示的に適用する。 */fmNewDesignApply();
window.addEventListener("pagehide",()=>{try{aiChatAbortController&&aiChatAbortController.abort();aiStopCurrentAudio()}catch{}});
document.addEventListener("keydown",ev=>{if(!aiOpen||ev.key!=="Escape")return;if(aiHistoryMenu&&!aiHistoryMenu.hidden){ev.preventDefault();aiSetHistory(false);aiHistoryBtn&&aiHistoryBtn.focus();return}if(aiMenu&&!aiMenu.hidden){ev.preventDefault();aiSetMenu(false);aiMenuBtn&&aiMenuBtn.focus();return} /* 8.3.48: /ai 単体ページではパネルが閉じると画面が空白になるため Escape では閉じない */ if(document.documentElement.dataset.foamiaAiStandalone==="true")return;ev.preventDefault();aiSetOpen(false)});
aiMenuBtn&&aiMenuBtn.addEventListener("click",ev=>{ev.stopPropagation();aiSetMenu(!!(aiMenu&&aiMenu.hidden));if(aiMenu&&!aiMenu.hidden){const first=aiMenu.querySelector("input,select,button");first&&first.focus()}});
aiMenu&&aiMenu.addEventListener("click",ev=>ev.stopPropagation());
/* 8.3.70: Gemini-style single overflow menu keeps existing history/new-chat actions. */
const aiMenuHistoryOpen=document.getElementById("aiMenuHistoryOpen"),aiMenuNewChatBtn=document.getElementById("aiMenuNewChatBtn");
aiMenuHistoryOpen&&aiMenuHistoryOpen.addEventListener("click",ev=>{ev.stopPropagation();aiSetMenu(false);if(aiHistoryBtn){aiSetHistory(true);aiHistoryBtn.focus()}});
aiMenuNewChatBtn&&aiMenuNewChatBtn.addEventListener("click",()=>{if(aiSending)return;aiHistoryPush();aiActiveHistoryId=null;aiMessages=[];aiClearAttachments();aiShowChatOrWelcome();aiRenderMessages();aiSetMenu(false)});
document.addEventListener("click",ev=>{if(aiOpen&&aiMenu&&!aiMenu.hidden&&!ev.target.closest("#aiPanelMenu")&&!ev.target.closest("#aiMenuBtn"))aiSetMenu(false)});
aiClose&&aiClose.addEventListener("click",()=>aiSetOpen(false));
/* 8.3.33: 会話履歴（端末内のみ・D1には保存しない）。時計アイコンのポップオーバーで復元できる。 */
let aiHistory=[],aiActiveHistoryId=null,aiHistoryScopeKey="",aiPersonaScopeKey="",aiHistoryScopeReady=false,aiHistoryScopePromise=null,aiHistoryScopeGeneration=0,aiHistoryScopeRerun=false;
let aiHistoryCryptoAvailable=true,aiHistoryVaultWarningShown=false,aiHistoryWriteChain=Promise.resolve();
function aiWarnHistoryVault(){if(aiHistoryVaultWarningShown)return;aiHistoryVaultWarningShown=true;try{gt("この端末では履歴を暗号化して保存できません。会話は続けられますが、画面を閉じると履歴が残らない場合があります。")}catch{}}
function aiScopedHash(value){const source=String(value||"foamia-guest");return (async()=>{try{const bytes=new TextEncoder().encode(source),digest=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,32)}catch{let h=2166136261;for(let i=0;i<source.length;i++){h^=source.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,"0")}})()}
async function aiReadScopedHistory(key){try{const vault=window.FoamiaHistoryVault;if(!vault)throw new Error("history vault unavailable");const item=await vault.read(key);if(item.exists&&!item.encrypted){aiHistoryCryptoAvailable=false;aiWarnHistoryVault()}const parsed=item.value;return Array.isArray(parsed)?parsed.filter(x=>x&&Array.isArray(x.msgs)).slice(0,30):[]}catch(error){aiHistoryCryptoAvailable=false;aiWarnHistoryVault();return []}}
async function aiReadPersona(key){try{const vault=window.FoamiaHistoryVault;if(!vault)throw new Error("history vault unavailable");const item=await vault.read(key);if(item.exists&&!item.encrypted){aiHistoryCryptoAvailable=false;aiWarnHistoryVault()}return String(item.value||"").slice(0,300)}catch(error){aiHistoryCryptoAvailable=false;aiWarnHistoryVault();return ""}}
function aiVaultWrite(key,value){const vault=window.FoamiaHistoryVault;if(!vault) return Promise.reject(new Error("history vault unavailable"));return vault.write(key,value)}
function aiClearHistoryScopeOnAuthFailure(){
  // Persist only to the previously established identity key, then remove its data from memory.
  if(aiHistoryScopeReady&&aiHistoryScopeKey&&aiMessages.some(m=>m.role==="assistant"))aiHistoryPush();
  if(aiChatAbortController){try{aiChatAbortController.abort()}catch{}}
  aiMessages=[];aiActiveHistoryId=null;aiHistory=[];aiHistoryScopeKey="";aiPersonaScopeKey="";aiHistoryScopeReady=false;aiPersonaUser="";
  if(aiPersonaInput)aiPersonaInput.value="";
  aiShowChatOrWelcome();aiRenderMessages();aiHistoryRender();
}
async function aiResolveHistoryScopeOnce(){
  try{await Promise.resolve(window.__foamiaAccountSessionReady)}catch{}
  const api=window.__foamiaAccountSession;
  let owner="guest:"+String(u||"device"),authenticated=false;
  if(api){
    if(typeof api.isAuthenticated!=="function")throw new Error("Foamia Account authentication state is unavailable");
    authenticated=api.isAuthenticated();
    if(authenticated){
      if(typeof api.getChatSession!=="function")throw new Error("Foamia Account chat session is unavailable");
      const session=await api.getChatSession(String(u||""));
      const identity=String(session&& (session.authorId||session.token)||"").trim();
      if(!session||!session.token||!identity)throw new Error("Foamia Account chat session could not be verified");
      owner="account:"+identity;
    }
    // A login/logout transition while reading the session must be resolved again before
    // any identity-specific history is loaded into the UI.
    if(api.isAuthenticated()!==authenticated){aiHistoryScopeRerun=true;return}
  }
  const hash=await aiScopedHash(owner),next="f-ai-history-v2:"+hash,nextPersona="f-ai-persona-v2:"+hash;
  if(aiHistoryScopeKey!==next){
    // Keep the previous identity's unfinished conversation in its own local scope
    // before switching to a different account or back to guest mode.
    if(aiHistoryScopeReady&&aiHistoryScopeKey&&aiMessages.some(m=>m.role==="assistant"))aiHistoryPush();
    if(aiChatAbortController){try{aiChatAbortController.abort()}catch{}}
    aiMessages=[];aiActiveHistoryId=null;aiHistory=await aiReadScopedHistory(next);
    if(owner.startsWith("guest:")&&aiHistoryCryptoAvailable&&!aiHistory.length){const legacy=await aiReadScopedHistory("f-ai-history");if(legacy.length){aiHistory=legacy;if(aiHistoryCryptoAvailable){try{await aiVaultWrite(next,legacy);await window.FoamiaHistoryVault.remove("f-ai-history")}catch(error){aiHistoryCryptoAvailable=false;aiWarnHistoryVault()}}}}
    aiHistoryScopeKey=next;aiPersonaScopeKey=nextPersona;aiPersonaUser=await aiReadPersona(nextPersona);
    if(aiPersonaInput)aiPersonaInput.value=aiPersonaUser;
    aiShowChatOrWelcome();aiRenderMessages();aiHistoryRender();
  }else{aiPersonaScopeKey=nextPersona}
  aiHistoryScopeReady=true;
}
function aiResolveHistoryScope(force=false){
  if(aiHistoryScopePromise){if(force)aiHistoryScopeRerun=true;return aiHistoryScopePromise}
  const generation=++aiHistoryScopeGeneration;
  const task=(async()=>{
    do{
      aiHistoryScopeRerun=false;
      try{await aiResolveHistoryScopeOnce()}catch(error){aiClearHistoryScopeOnAuthFailure();throw error}
      if(generation!==aiHistoryScopeGeneration)return;
    }while(aiHistoryScopeRerun);
  })();
  aiHistoryScopePromise=task.finally(()=>{if(generation===aiHistoryScopeGeneration)aiHistoryScopePromise=null});
  return aiHistoryScopePromise;
}
function aiEnsureHistoryScope(){return aiHistoryScopeReady?Promise.resolve(true):aiResolveHistoryScope().then(()=>true).catch(()=>false)}
function aiHistorySave(){if(!aiHistoryScopeReady||!aiHistoryScopeKey||x.aiHistoryOff||!aiHistoryCryptoAvailable)return;const key=aiHistoryScopeKey,snapshot=aiHistory.slice(0,30);aiHistoryWriteChain=aiHistoryWriteChain.catch(()=>{}).then(()=>{if(!aiHistoryCryptoAvailable||x.aiHistoryOff||key!==aiHistoryScopeKey)return;return aiVaultWrite(key,snapshot)}).catch(()=>{aiHistoryCryptoAvailable=false;aiWarnHistoryVault()});return aiHistoryWriteChain}window.__fmAiHistoryReset=()=>{aiHistory=[];aiActiveHistoryId=null;aiHistoryRender()}
function aiHistoryPush(){
  /* 8.3.90: 成功済みの回答が1つもない（失敗状態だけの）会話は履歴を作らない */
  if(!Array.isArray(aiMessages)||!aiMessages.some(m=>m.role==="assistant"&&!m._failed))return;
  const firstUser=aiMessages.find(m=>m.role==="user");
  /* 8.3.90: 失敗状態(_failed)のバブルは履歴に保存しない（会話内の表示だけに留める） */
  const msgs=aiMessages.slice(-40).filter(m=>!(m.role==="assistant"&&m._failed)).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,12000),...(m.role==="assistant"?{model:String(m.model||""),searched:Boolean(m.searched),...(m.searchUnavailable?{searchUnavailable:String(m.searchUnavailable)}:{}),sources:aiNormalizeSources(m.sources),tools:Array.isArray(m.tools)?m.tools.slice(0,10):[],incomplete:Boolean(m.incomplete),...(m.feedback?{feedback:m.feedback}:{}),...(m.feedbackId?{feedbackId:m.feedbackId}:{}),...(m.reasoning?{reasoning:String(m.reasoning).slice(0,24000)}:{})}:{})}));
  const title=String(firstUser&&firstUser.content||T_("aiDefaultTitle")).slice(0,60);
  if(aiActiveHistoryId){const e=aiHistory.find(x=>x.id===aiActiveHistoryId);if(e){e.msgs=msgs;if(!e.titleAuto)e.title=title;e.t=Date.now();aiHistorySave();aiHistoryRender();return}}
  const id=Date.now()+"-"+Math.floor(Math.random()*1e6);
  aiHistory.unshift({id,t:Date.now(),title,msgs});
  if(aiHistory.length>30)aiHistory.length=30;
  aiActiveHistoryId=id;aiHistorySave();aiHistoryRender();aiGenerateTitle(id,firstUser&&firstUser.content,(aiMessages.find(m=>m.role==="assistant")||{}).content); /* 8.3.48: 保存時にサイドバーの履歴も即時更新 */
}
let aiTitleBusy=false;
async function aiGenerateTitle(entryId,userText,assistantText){
  if(aiTitleBusy||!entryId)return;aiTitleBusy=true;
  try{
    const identity=await aiIdentityFields();
    const prompt="次の会話にふさわしい短いタイトルを1つだけ出力してください。条件: 15文字以内、タイトルだけを出力、引用符・句読点・改行は付けない。\n\nユーザーの質問: "+String(userText||"").slice(0,300)+"\nAIの回答: "+String(assistantText||"").slice(0,300);
    const ctl=new AbortController();const to=setTimeout(()=>{try{ctl.abort()}catch{}},20000);
    const __lg=await fmLocalTextGuard(prompt);if(__lg&&__lg.decision==="FLAG")return;
    const res=await fetch(AI_WORKER_BASE+"/__sai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...identity,...(__lg?{localGuard:__lg}:{}),model:"nano",messages:[{role:"user",content:prompt}],stream:false}),cache:"no-store",credentials:"omit",signal:ctl.signal});
    clearTimeout(to);
    const data=await res.json().catch(()=>null);
    const raw=data&&data.ok?String(data.reply||""):"";
    const title=raw.replace(/[\r\n]+/g," ").replace(/^[\s\u300c\u300e"\u201c\u201d'\u3001\u3002]+|[\s\u300d\u300f"\u201c\u201d'\u3001\u3002]+$/g,"").slice(0,24).trim();
    if(title){const e=aiHistory.find(x2=>x2.id===entryId);if(e&&!e.titleAuto){e.title=title;e.titleAuto=true;aiHistorySave();aiHistoryRender()}}
  }catch(_e){}finally{aiTitleBusy=false}
}
function aiSetHistory(open){if(!aiHistoryMenu||!aiHistoryBtn)return;aiHistoryMenu.hidden=!open;aiHistoryBtn.setAttribute("aria-expanded",open?"true":"false");if(open)aiHistoryRender()}
/* 8.3.48: 履歴はポップオーバー(#aiHistoryList)と /ai サイドバー(#aiSidebarHistoryList)の両方へ描画する */
function aiHistoryRender(){
  const lists=[aiHistoryList,aiSidebarHistoryList].filter(Boolean);
  if(!lists.length)return;
  const build=h=>{
    const b=document.createElement("button");b.type="button";b.className="ai-history-item";
    const t=document.createElement("span");t.className="ai-history-item-title";t.textContent=h.title||T_("aiDefaultTitle");
    const d=document.createElement("span");d.className="ai-history-item-time";
    try{d.textContent=new Date(h.t).toLocaleString()}catch(e){d.textContent=""}
    b.append(t,d);
    b.addEventListener("click",()=>{if(aiSending)return;aiSetHistory(false);aiActiveHistoryId=h.id||null;aiMessages=(h.msgs||[]).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||""),...(m.role==="assistant"?{model:String(m.model||""),searched:Boolean(m.searched),...(m.searchUnavailable?{searchUnavailable:String(m.searchUnavailable)}:{}),sources:aiNormalizeSources(m.sources),tools:Array.isArray(m.tools)?m.tools.slice(0,10):[],incomplete:Boolean(m.incomplete),...(m.feedback?{feedback:m.feedback}:{}),...(m.feedbackId?{feedbackId:m.feedbackId}:{}),...(m.reasoning?{reasoning:String(m.reasoning).slice(0,24000)}:{})}:{})}));aiShowChatOrWelcome();aiRenderMessages()});
    return b;
  };
  const buildEmpty=()=>{const e=document.createElement("div");e.className="ai-history-empty";e.textContent=T_("aiHistoryEmpty");return e};
  lists.forEach(l=>{l.replaceChildren();if(!aiHistory.length){l.appendChild(buildEmpty());return}aiHistory.forEach(h=>l.appendChild(build(h)))});
  if(aiHistoryClearBtn)aiHistoryClearBtn.disabled=!aiHistory.length;if(aiSidebarClearBtn)aiSidebarClearBtn.disabled=!aiHistory.length;
}
aiHistoryBtn&&aiHistoryBtn.addEventListener("click",ev=>{ev.stopPropagation();aiSetHistory(!!(aiHistoryMenu&&aiHistoryMenu.hidden))});
aiHistoryMenu&&aiHistoryMenu.addEventListener("click",ev=>ev.stopPropagation());
document.addEventListener("click",ev=>{if(aiOpen&&aiHistoryMenu&&!aiHistoryMenu.hidden&&!ev.target.closest("#aiHistoryMenu")&&!ev.target.closest("#aiHistoryBtn"))aiSetHistory(false)});
aiHistoryClearBtn&&aiHistoryClearBtn.addEventListener("click",()=>{aiHistory=[];aiActiveHistoryId=null;aiHistorySave();aiHistoryRender();gt(T_("aiHistoryCleared"))});
aiNew&&aiNew.addEventListener("click",()=>{if(aiSending)return;aiHistoryPush();aiActiveHistoryId=null;aiMessages=[];aiClearAttachments();aiShowChatOrWelcome();aiRenderMessages()});
/* 8.3.48: /ai サイドバーの「新しい会話」「履歴を消去」 */
aiSidebarNewBtn&&aiSidebarNewBtn.addEventListener("click",()=>{if(aiSending)return;aiHistoryPush();aiActiveHistoryId=null;aiMessages=[];aiClearAttachments();aiShowChatOrWelcome();aiRenderMessages()});
aiSidebarClearBtn&&aiSidebarClearBtn.addEventListener("click",()=>{aiHistory=[];aiActiveHistoryId=null;aiHistorySave();aiHistoryRender();gt(T_("aiHistoryCleared"))});
function aiSignedInUser(){try{return Boolean(window.__foamiaAccountSession&&typeof window.__foamiaAccountSession.isAuthenticated==="function"&&window.__foamiaAccountSession.isAuthenticated())}catch{return false}}
function aiSyncAgentUi(){
  const signed=aiSignedInUser();
  if(!signed)aiAgentMode=false;
  if(aiAgentToggle){
    aiAgentToggle.disabled=!signed||!aiBrowserAgentAvailable||aiSending;
    aiAgentToggle.setAttribute("aria-pressed",aiAgentMode?"true":"false");
    aiAgentToggle.classList.toggle("is-active",aiAgentMode);
    aiAgentToggle.title=!signed?"Agentはログイン中のみ利用できます":!aiBrowserAgentAvailable?"Cloudflare Browser RunがWorkerで有効化されていません":"公開ページの調査・閲覧を複数ステップで進めます（閲覧専用）";
  }
  window.__FOAMIA_AI_AGENT__=Boolean(aiAgentMode&&signed&&aiBrowserAgentAvailable);
}
function aiApplyModelGate(){
  /* 8.3.43: 未ログイン時は従来通り（3 nano / 3.2 mini のモデル選択メニューを表示、スライダー非表示）。
   * ログイン時は 3.2 mini 固定で、ゲージチップ＋ChatGPT風思考スライダーを表示する。
   * 8.3.78: 思考段階が「最速」のときだけ、ログイン時でも 3 nano を使う（思考指定は送らない）。 */
  const signed=aiSignedInUser();
  const locked=!signed;
  /* 9.1.9.145: 認証未確定の間は保存済みモデル（mini等）を上書き保存しない */
  const authKnown=!(window.__foamiaAccountSession&&typeof window.__foamiaAccountSession.isAuthKnown==="function"&&!window.__foamiaAccountSession.isAuthKnown());
  if(authKnown){
    aiModel=signed?(["auto","nano","mini"].includes(aiModel)?aiModel:"auto"):(["auto","nano"].includes(aiModel)?aiModel:"auto");
    try{l("foamia-sarashina-model",aiModel)}catch{}
  }
  const item=document.querySelector('#aiModelMenu [data-model="mini"]');
  if(item){
    const sub=item.querySelector(".ai-model-item-sub");
    if(sub)sub.textContent=locked?T_("aiMiniLoginRequired"):T_("aiMiniDescription");
    item.classList.toggle("locked",locked);
    if(locked)item.setAttribute("aria-disabled","true");else item.removeAttribute("aria-disabled");
    item.title=locked?T_("aiMiniLoginTitle"):"";
  }
  document.querySelectorAll('#aiModelMenu [data-model]').forEach(it=>{
    const active=it.getAttribute("data-model")===aiModel;
    it.setAttribute("data-active",active?"true":"false");
    it.setAttribute("aria-pressed",active?"true":"false");
  });
  if(aiModelSelect){aiModelSelect.value=aiModel;aiModelSelect.disabled=false}
  const btn=document.getElementById("aiModelBtn");
  const menu=document.getElementById("aiModelMenu");
  const gauge=document.getElementById("aiEffortGauge");
  const lbl=document.getElementById("aiModelBtnLabel");
  const chev=document.getElementById("aiModelBtnChevron");
  if(btn){
    btn.classList.toggle("ai-model-btn-effort",false);
    const sw=(window.I18N_IDX&&window.I18N_IDX[window.fmIdxLang?window.fmIdxLang():"ja"]&&window.I18N_IDX[window.fmIdxLang?window.fmIdxLang():"ja"].aiSwitchModel)||"AIモデルを切り替え";
    const tip=sw;
    btn.title=tip;btn.setAttribute("aria-label",tip);
  }
  if(menu){
    menu.classList.toggle("is-effort-mode",false);
    const sw=(window.I18N_IDX&&window.I18N_IDX[window.fmIdxLang?window.fmIdxLang():"ja"]&&window.I18N_IDX[window.fmIdxLang?window.fmIdxLang():"ja"].aiSwitchModel)||"AIモデルを切り替え";
    menu.setAttribute("aria-label",sw);
  }
  if(gauge)gauge.hidden=true;
  if(lbl){lbl.hidden=false;lbl.textContent=aiModel==="mini"?"3.2 mini":aiModel==="auto"?"Auto":"3 nano"}
  if(chev)chev.hidden=false;
  aiEffortApply();
}
if(aiModelSelect){aiModelSelect.value=aiModel;aiModelSelect.addEventListener("change",()=>{aiModel=["auto","nano","mini"].includes(aiModelSelect.value)?aiModelSelect.value:"auto";aiApplyModelGate()})}
window.addEventListener("foamia:account-auth-changed",()=>{aiApplyModelGate();if(!aiSignedInUser()){aiAgentMode=false;aiBrowserAgentAvailable=false;if(aiChatAbortController)try{aiChatAbortController.abort()}catch{};aiClearAttachments()}aiSyncAgentUi();aiStatusPending=null;aiStatusCheckedAt=-Infinity;aiStatusSucceeded=false;aiAdmitted=false;aiStatusBlocked=false;aiRenderQuota(null);aiSyncComposerMode();aiResolveHistoryScope(true).then(()=>{if(aiMessages.length)aiRenderMessages();if(aiOpen)aiHeartbeat("join")}).catch(()=>{});if(!aiSignedInUser()){aiRunControllers.forEach(controller=>{try{controller.abort()}catch{}});aiRunControllers.clear();document.querySelectorAll("#foamiaAiPanel .ai-run-out").forEach(out=>out.remove())}});
document.addEventListener("foamia:ai-model-blocked",()=>gt(aiSignedInUser()?T_("aiNanoFixedToast"):T_("aiMiniLoginRequiredToast")));
function aiApplyReasoningGate(){if(aiReasoningSelect)aiReasoningSelect.value=aiReasoningEffort;aiApplyModelGate()}
if(aiReasoningSelect){aiReasoningSelect.value=aiReasoningEffort;aiReasoningSelect.addEventListener("change",()=>{const v=String(aiReasoningSelect.value);aiReasoningEffort=["fastest","low","medium","high"].includes(v)?v:"medium";try{l("foamia-ai-reasoning-effort",aiReasoningEffort)}catch{};aiReasoningSelect.value=aiReasoningEffort;aiApplyModelGate()})}
/* 8.3.43: ChatGPT 思考量スライダー（最速/中程度/じっくり）
 * 白カプセルのトラックに青ピルがツマミの右端まで包み込む形状（左端では青い真円＝青リング＋白丸）。
 * 未ログイン時は従来通りモデル選択リストを表示し、スライダーは非表示にする。 */
function aiGaugeSvg(frac){
  frac=Math.max(0,Math.min(1,Number(frac)||0));
  const P=(a,r)=>(12+r*Math.cos(a*Math.PI/180)).toFixed(2)+" "+(12-r*Math.sin(a*Math.PI/180)).toFixed(2);
  const START=225,SPAN=270,end=START-SPAN*frac,large=SPAN*frac>180?1:0;
  const bgEnd=START-SPAN;
  let inner='<path d="M '+P(START,8.4)+" A 8.4 8.4 0 1 1 "+P(bgEnd,8.4)+'" stroke="currentColor" stroke-opacity=".20" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
  if(frac>0)inner+='<path d="M '+P(START,8.4)+" A 8.4 8.4 0 "+large+" 1 "+P(end,8.4)+'" stroke="#1d4ed8" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
  inner+='<circle cx="12" cy="12" r="2.7" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M 13.9 10.1 L 16.5 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'+inner+"</svg>";
}
// 値が変わった瞬間だけアニメーションを付ける（ドラッグ中は付けない）
function aiEffortAnimate(){const sl=document.getElementById("aiEffortSlider");if(!sl)return;sl.classList.add("changed");clearTimeout(sl._chT);sl._chT=setTimeout(()=>sl.classList.remove("changed"),340)}
// 触覚フィードバック（Android等、Vibration API対応端末のみ）。失敗時は何もしない
// 8.3.79: 青フィルはツマミの右端まで包む（左端の段階ではツマミだけを包むリング状）。
function aiEffortFillTo(pct,idx){const f=document.getElementById("aiEffortFill");if(!f)return;f.style.left=idx===0?"calc("+pct+" - 22px)":"6px";f.style.right="calc(100% - "+pct+" - 22px)"}
function hapt(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(_e){}}
function aiEffortApply(){
  aiEffortAnimate();
  let idx=AI_EFFORT_LEVELS.indexOf(aiReasoningEffort);if(idx<0){aiReasoningEffort="medium";idx=2}
  const signed=aiSignedInUser();
  const block=document.getElementById("aiEffortBlock");
  if(block){block.hidden=!signed;block.setAttribute("data-disabled",String(!signed))}
  const sl=document.getElementById("aiEffortSlider");
  if(sl){
    sl.setAttribute("aria-valuenow",String(idx));
    sl.setAttribute("aria-valuetext",T_(AI_EFFORT_KEYS[idx]));
    const thumb=document.getElementById("aiEffortThumb");
    if(thumb)thumb.style.left=AI_EFFORT_STOPS[idx];
    const fill=document.getElementById("aiEffortFill");
    aiEffortFillTo(AI_EFFORT_STOPS[idx],idx);
    sl.querySelectorAll(".ai-effort-dot").forEach(d=>{d.classList.toggle("passed",AI_EFFORT_LEVELS.indexOf(d.dataset.v)<idx)});
  }
  const name=document.getElementById("aiEffortName");if(name)name.textContent=T_(AI_EFFORT_KEYS[idx]);
  const suf=document.getElementById("aiEffortSuffix");if(suf){const st=T_("aiEffortSuffix");suf.textContent=st;suf.hidden=!st}
  const g=document.getElementById("aiEffortGauge");if(g)g.innerHTML=aiGaugeSvg((idx+1)/4);
  const note=document.getElementById("aiEffortNote");
  if(note){note.hidden=true;note.textContent=""}
  if(aiReasoningSelect)aiReasoningSelect.value=aiReasoningEffort;
  const lvl=document.getElementById("aiModelBtnLevel");if(lvl)lvl.hidden=true;
}
function aiEffortSet(v){if(!AI_EFFORT_LEVELS.includes(v))return;aiReasoningEffort=v;try{l("foamia-ai-reasoning-effort",v)}catch{};aiApplyModelGate()}
const aiEffortSliderEl=document.getElementById("aiEffortSlider");
if(aiEffortSliderEl){
  const trackEl=aiEffortSliderEl.querySelector(".ai-effort-track");
  const thumbEl=document.getElementById("aiEffortThumb");
  const fillEl=document.getElementById("aiEffortFill");
  const nameEl=document.getElementById("aiEffortName");
  const STOPS=[.125,.375,.625,.875];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const nearestIdx=p=>{let best=0;STOPS.forEach((s,i)=>{if(Math.abs(p-s)<Math.abs(p-STOPS[best]))best=i});return best};
  const pointerFrac=ev=>{if(!trackEl)return .5;const r=trackEl.getBoundingClientRect();return r.width?(ev.clientX-r.left)/r.width:.5};
  const setVisual=p=>{
    const c=clamp(p,STOPS[0],STOPS[3]);
    const ni=nearestIdx(c);
    if(thumbEl)thumbEl.style.left=(c*100).toFixed(2)+"%";
    aiEffortFillTo((c*100).toFixed(2)+"%",ni);
    aiEffortSliderEl.querySelectorAll(".ai-effort-dot").forEach((d,i)=>d.classList.toggle("passed",STOPS[i]<c-.002));
    if(ni!==lastIdx){lastIdx=ni;hapt(8)}
    if(nameEl)nameEl.textContent=T_(AI_EFFORT_KEYS[ni]);
    aiEffortSliderEl.setAttribute("aria-valuenow",String(ni));
    aiEffortSliderEl.setAttribute("aria-valuetext",T_(AI_EFFORT_KEYS[ni]));
  };
  let dragging=false,lastIdx=-1,downFrac=.5,downX=0,moved=false,lastFrac=.5;
  aiEffortSliderEl.addEventListener("pointerdown",ev=>{
    if(!aiSignedInUser())return;
    dragging=true;moved=false;downX=ev.clientX;downFrac=pointerFrac(ev);lastFrac=downFrac;
    aiEffortSliderEl.classList.add("dragging");
    try{aiEffortSliderEl.setPointerCapture(ev.pointerId)}catch(_e){}
    ev.preventDefault();
  });
  aiEffortSliderEl.addEventListener("pointermove",ev=>{
    if(!dragging)return;
    if(!moved&&Math.abs(ev.clientX-downX)<4)return;
    moved=true;lastFrac=pointerFrac(ev);setVisual(lastFrac);
  });
  const endDrag=()=>{
    if(!dragging)return;
    dragging=false;lastIdx=-1;aiEffortSliderEl.classList.remove("dragging");
    hapt(12);
    aiEffortSet(AI_EFFORT_LEVELS[nearestIdx(moved?lastFrac:downFrac)]);
  };
  aiEffortSliderEl.addEventListener("pointerup",endDrag);
  aiEffortSliderEl.addEventListener("pointercancel",endDrag);
  aiEffortSliderEl.addEventListener("lostpointercapture",endDrag);
  aiEffortSliderEl.addEventListener("keydown",ev=>{
    if(!aiSignedInUser())return;
    const idx=AI_EFFORT_LEVELS.indexOf(aiReasoningEffort);
    if(ev.key==="ArrowLeft"||ev.key==="ArrowDown"){ev.preventDefault();aiEffortSet(AI_EFFORT_LEVELS[Math.max(0,idx-1)])}
    else if(ev.key==="ArrowRight"||ev.key==="ArrowUp"){ev.preventDefault();aiEffortSet(AI_EFFORT_LEVELS[Math.min(AI_EFFORT_LEVELS.length-1,idx+1)])}
    else if(ev.key==="Home"||ev.key==="End"){ev.preventDefault();aiEffortSet(AI_EFFORT_LEVELS[ev.key==="Home"?0:AI_EFFORT_LEVELS.length-1])}
  });
}
aiApplyModelGate();aiApplyReasoningGate();aiSyncAgentUi();
if(aiPersonaInput){aiPersonaInput.value=aiPersonaUser;aiPersonaInput.addEventListener("input",()=>{aiPersonaUser=String(aiPersonaInput.value||"").trim().slice(0,300);const key=aiPersonaScopeKey,value=aiPersonaUser;if(!key||!aiHistoryCryptoAvailable)return;aiHistoryWriteChain=aiHistoryWriteChain.catch(()=>{}).then(()=>{if(key===aiPersonaScopeKey&&aiHistoryCryptoAvailable)return aiVaultWrite(key,value)}).catch(()=>{aiHistoryCryptoAvailable=false;aiWarnHistoryVault()})})}
aiResolveHistoryScope().catch(()=>{});
if(aiSearchChip)aiSearchChip.hidden=true;
if(aiAgentToggle)aiAgentToggle.addEventListener("click",()=>{
  if(aiSending)return;
  if(!aiSignedInUser()){gt("Agent機能はログインすると利用できます。");return}
  if(!aiBrowserAgentAvailable){gt("Cloudflare Browser Runがまだ有効化されていません。");return}
  aiAgentMode=!aiAgentMode;aiSyncAgentUi();
  if(aiAgentMode)gt("Agentモードを有効にしました。公開ページの閲覧・調査のみを行います。");
});
/* 9.1.9.133: FoamSparkの音楽操作は削除。音楽は検索とApple Music公式埋め込み・リンクのみ。 */
aiSyncAgentUi();
aiNoticeClose&&aiNoticeClose.addEventListener("click",()=>{if(aiNotice)aiNotice.hidden=true});
aiCrowdedRetry&&aiCrowdedRetry.addEventListener("click",()=>aiHeartbeat("join"));
aiPanel.querySelectorAll("[data-ai-prompt]").forEach(b=>b.addEventListener("click",()=>aiDispatch(b.dataset.aiPrompt)));
aiSend&&aiSend.addEventListener("click",()=>{hapt(10);aiDispatch()});
aiInput&&aiInput.addEventListener("input",()=>{aiInput.style.height="auto";aiInput.style.height=Math.min(132,aiInput.scrollHeight)+"px";aiSyncComposerMode()});
aiSyncComposerMode();
if (aiInput) aiInput.addEventListener("keydown", event => {
  // Some IMEs report 229 on their confirmation key even after isComposing has cleared.
  if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  aiDispatch();
});

function aiNormalizeSources(input){
  if(!Array.isArray(input))return [];
  const out=[],seen=new Set();
  for(const src of input.slice(0,20)){
    try{const u=new URL(String(src&&src.url||""));if(u.protocol!=="https:"||u.username||u.password)continue;u.hash="";for(const key of [...u.searchParams.keys()]){const low=key.toLowerCase();if(low.startsWith("utm_")||["fbclid","gclid","mc_cid","mc_eid"].includes(low))u.searchParams.delete(key)}const key=u.href;if(seen.has(key))continue;seen.add(key);out.push({url:u.href,title:String(src.title||u.hostname).replace(/[\r\n\t]/g," ").slice(0,200),domain:u.hostname})}catch{}
    if(out.length>=15)break;
  }
  return out;
}
function aiBuildContextMessages(source, advanced) {
  const maxCount = advanced ? 32 : 20;
  const maxChars = advanced ? 36000 : 24000;
  const maxPer = advanced ? 14000 : 10000;
  const chosen = [];
  let used = 0;
  let latestAssistant;
  for (let i = source.length - 1; i >= 0 && chosen.length < maxCount; i--) {
    const message = source[i];
    if (!message || !["user", "assistant"].includes(message.role)) continue;
    let content = String(message.content || "").trim();
    if (!content) continue;
    if (content.length > maxPer) {
      const gap = "\n[…]\n";
      const head = Math.floor((maxPer - gap.length) / 2);
      content = content.slice(0, head) + gap + content.slice(-(maxPer - gap.length - head));
    }
    if (used + content.length > maxChars) break;
    const item = { role: message.role, content };
    if (message.role === "assistant" && !latestAssistant) latestAssistant = { item, reasoning: message.reasoning };
    chosen.push(item);
    used += content.length;
  }
  // The opaque continuation is optional. Keep it whole, and prioritize visible conversation.
  const reasoning = latestAssistant?.reasoning;
  if (advanced && typeof reasoning === "string" && reasoning.length >= 16 &&
      reasoning.length <= 24000 && used + reasoning.length <= maxChars) {
    latestAssistant.item.reasoning = reasoning;
  }
  return chosen.reverse();
}
async function aiDispatch(textOverride,isRegen,regenSource){
  if(aiSending)return;
  const txt=String(textOverride!==undefined?textOverride:aiInput&&aiInput.value||"").trim();
  /* 8.3.57: 画像付き回答を再生成するときも、元のユーザー画像を再送して文脈を維持する。 */
  const requestImages=(isRegen&&regenSource&&Array.isArray(regenSource.images)?regenSource.images:(!isRegen?aiAttachments.map(at=>at.dataUrl):[]))
    .filter(url=>typeof url==="string"&&/^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(url)).slice(0,1);
  if(isRegen&&requestImages.length&&!aiSignedInUser()){gt(T_("aiImageLoginRequired"));return}
  const useVision=requestImages.length>0&&aiSignedInUser();
  if(!txt&&!useVision)return;
  if(!await aiEnsureHistoryScope()){gt(T_("aiAccountSessionUnavailable"));return}
  if(aiSending)return;
  if(!aiAdmitted){gt(T_(aiStatusBlocked?"aiUsageBlocked":"aiUsageUnavailable"));aiHeartbeat("join");return;}
  if(Date.now()<aiCooldownUntil){gt(T_("aiCooldownTitle").replace("{sec}",String(aiCooldownSeconds())));return}
  const insertedUser=!isRegen;let assistant=null,gotDelta=false,abortTimer=0,renderTimer=0,reader=null,controller=null;
  aiSending=true;aiUserStopped=false;aiSyncAgentUi();
  if(insertedUser){const displayTxt=txt||T_("aiImageNoText");if(!aiMessages.length&&aiTitle)aiTitle.textContent="FoamSpark";aiMessages.push({role:"user",content:displayTxt,...(useVision?{images:requestImages.slice()}:{})});if(aiInput&&txt){aiInput.value="";aiInput.style.height="auto"}}
  aiShowChatOrWelcome();aiRenderMessages();
  if(aiGenRow){aiGenRow.hidden=false;aiSetProgress({stage:useVision?"vision":(aiModel==="mini"?"thinking":"checking"),message:useVision?T_("aiStageVision"):(aiModel==="mini"?T_(window.__FOAMIA_AI_SEARCH__?"aiStageThinking":"aiStageThinkingPlain"):T_("aiGeneratingLabel"))})}
  if(aiStopBtn){aiStopBtn.hidden=false;aiSetStopButtonState("ready")}
  if(aiSend)aiSend.disabled=true;
  const rollbackUser=()=>{if(insertedUser){const last=aiMessages[aiMessages.length-1];if(last&&last.role==="user"&&last.content===txt)aiMessages.pop();if(aiInput&&!aiInput.value){aiInput.value=txt;aiInput.dispatchEvent(new Event("input"))}}};
  const restoreUserText=()=>{const last=aiMessages[aiMessages.length-1];if(last&&last.role==="user"&&last.content===txt)aiMessages.pop();if(aiInput&&!aiInput.value){aiInput.value=txt;aiInput.dispatchEvent(new Event("input"))}};
  const flushRender=()=>{if(renderTimer){clearTimeout(renderTimer);renderTimer=0}aiRenderMessages("sticky")};
  try{
    const identity=await aiIdentityFields();
    const advanced=aiModel==="mini"&&aiSignedInUser();
    const apiMessages=aiBuildContextMessages(aiMessages,advanced);
    controller=new AbortController();aiChatAbortController=controller;
    // Keep the timeout active until the entire response body has been consumed.
    abortTimer=setTimeout(()=>{try{controller.abort()}catch{}},120000);
    /* 8.3.42: ストリームが途中で止まっても 40 秒で検知して回復する */
    let streamStallTimer=0;
    const kickStall=()=>{if(streamStallTimer)clearTimeout(streamStallTimer);streamStallTimer=setTimeout(()=>{try{controller.abort("stream-stall")}catch(_e){}},40000)};
    /* 8.3.50 バグ修正: 検索トグルOFFのときは search:false を送る（従来は "auto" のためAI判断で検索が実行されていた）。
       画像添付時は model:"nano-thinking" + images で送る。 */
    const __lastUser=[...apiMessages].reverse().find(m=>m&&m.role==="user");const __lg=await fmLocalTextGuard(__lastUser&&typeof __lastUser.content==="string"?__lastUser.content:"");if(__lg&&__lg.decision==="FLAG")throw fmLocalGuardFlagged();
    const res=await fetch(AI_WORKER_BASE+"/__sai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...identity,...(__lg?{localGuard:__lg}:{}),model:useVision?"nano-thinking":aiModel,messages:apiMessages,persona:aiPersonaValue(),search:window.__FOAMIA_AI_SEARCH__===true,agentMode:Boolean(aiAgentMode&&aiSignedInUser()&&aiBrowserAgentAvailable),reasoningEffort:undefined,...(useVision?{images:requestImages}:{}),stream:true}),cache:"no-store",credentials:"omit",signal:controller.signal});
    if(abortTimer){clearTimeout(abortTimer);abortTimer=0} /* 接続は確立済み。以降は stall 監視に任せる */
    const contentType=String(res.headers&&res.headers.get("Content-Type")||"");
    if(!res.ok){const data=await res.json().catch(()=>({}));const er=new Error(String(data.error||T_("aiRequestFailed")));er.code=String(data.code||"");er.retryAfter=Number(data.retryAfter)||0;er.httpStatus=res.status;throw er}
    if(contentType.includes("text/event-stream")&&res.body){
      assistant={role:"assistant",content:"",sources:[],searched:false,model:aiModel,_live:true,incomplete:false};aiMessages.push(assistant);aiRenderMessages();
      reader=res.body.getReader();const decoder=new TextDecoder();let buffer="",receivedDone=false;kickStall();
      const scheduleRender=()=>{if(renderTimer)return;renderTimer=setTimeout(()=>{renderTimer=0;aiUpdateLiveMessage(assistant)},100)};
      let eventData=[];
      const consumeEvent=()=>{
        if(!eventData.length)return;
        const payload=eventData.join("\n").trim();eventData=[];if(!payload)return;
        if(payload==="[DONE]"){receivedDone=true;return}
        let ev;try{ev=JSON.parse(payload)}catch{return}
        if(ev.progress){aiSetProgress(ev.progress)}
        else if(ev.delta){assistant.content+=String(ev.delta);gotDelta=true;scheduleRender()}
        else if(ev.done){if(typeof ev.reply==="string")assistant.content=ev.reply;assistant.model=String(ev.model||aiModel);assistant.searched=Boolean(ev.searched);if(ev.searchUnavailable)assistant.searchUnavailable=String(ev.searchUnavailable);assistant.sources=aiNormalizeSources(ev.sources);assistant.tools=Array.isArray(ev.tools)?ev.tools.slice(0,10):[];if(typeof ev.reasoning==="string")assistant.reasoning=ev.reasoning.slice(0,24000);assistant._live=false;receivedDone=true;scheduleRender()}
        else if(ev.error){const er=new Error(String(ev.error||T_("aiStreamInterrupted")));er.code=String(ev.code||"");er.retryAfter=Number(ev.retryAfter)||0;er.httpStatus=Number(ev.httpStatus)||502;throw er}
      };
      const consumeLine=line=>{
        const normalized=String(line||"").replace(/\r$/,"" );
        if(!normalized){consumeEvent();return}
        if(normalized.startsWith(":"))return;
        const colon=normalized.indexOf(":");const field=colon<0?normalized:normalized.slice(0,colon);
        const value=colon<0?"":normalized.slice(colon+1).replace(/^ /,"");
        if(field==="data")eventData.push(value);
      };
      for(;;){
        const chunk=await reader.read();
        if(chunk.done){buffer+=decoder.decode();break}
        if(chunk.value&&chunk.value.length)buffer+=decoder.decode(chunk.value,{stream:true});
        kickStall();
        const lines=buffer.split("\n");buffer=lines.pop()||"";for(const line of lines)consumeLine(line);
      }
      if(buffer)consumeLine(buffer);
      consumeEvent();
      if(receivedDone){assistant._live=false;assistant.incomplete=false}
      else if(String(assistant.content||"").trim()){assistant._live=false;assistant.incomplete=true;assistant.statusMessage=(aiUserStopped||!aiOpen)?T_("aiStoppedPartial"):T_("aiPartialNote")}
      if(renderTimer){clearTimeout(renderTimer);renderTimer=0}
      if(!String(assistant.content||"").trim()){
        /* 8.3.90: 空応答も質問と会話を保持した失敗状態として表示し、再試行できるようにする */
        assistant._live=false;assistant._failed=true;assistant.statusMessage=T_("aiNoResponse");
        throw new Error(T_("aiNoResponse"));
      }
      if(streamStallTimer){clearTimeout(streamStallTimer);streamStallTimer=0}
      if(!isRegen)aiClearAttachments();
      aiHistoryPush();aiRenderMessages("sticky");
    }else{
      const data=await res.json().catch(()=>({ok:false,error:T_("aiRequestFailed")}));
      if(!data||!data.ok){const er=new Error(String(data&&data.error||T_("aiRequestFailed")));er.code=String(data&&data.code||"");er.retryAfter=Number(data&&data.retryAfter)||0;er.httpStatus=res.status;throw er}
      aiMessages.push({role:"assistant",content:String(data.reply||T_("aiEmptyReply")),...(data.reasoning?{reasoning:String(data.reasoning).slice(0,24000)}:{}),sources:aiNormalizeSources(data.sources),searched:Boolean(data.searched),...(data.searchUnavailable?{searchUnavailable:String(data.searchUnavailable)}:{}),...(Array.isArray(data.tools)?{tools:data.tools.slice(0,10)}:{}),model:String(data.model||aiModel),incomplete:false});aiHistoryPush();if(!isRegen)aiClearAttachments();
    }
  }catch(err){
    const userStopped=aiUserStopped||(err&&err.name==="AbortError"&&!aiOpen);
    if(userStopped){
      if(assistant&&String(assistant.content||"").trim()){assistant._live=false;assistant.incomplete=true;assistant.statusMessage=T_("aiStoppedPartial");if(!isRegen)aiClearAttachments();aiHistoryPush()}
      else{if(assistant){const ix=aiMessages.indexOf(assistant);if(ix>=0)aiMessages.splice(ix,1);assistant=null}restoreUserText()}
      if(aiOpen)gt(T_("aiStoppedToast"));
    }else{
      /* 8.3.90: 生成がエラーになったときも質問と会話を消さず、会話内に失敗状態＋「再試行」を表示する（ウェルカム画面へ戻さない） */
      const status=Number(err&&err.httpStatus)||0;if(status===429)aiStartCooldown(Number(err&&err.retryAfter)||60);
      const code=String(err&&err.code||"");
      if(code==="login_required"&&aiModel==="mini"){aiModel="nano";try{l("foamia-sarashina-model",aiModel)}catch{};aiApplyModelGate()}
      if(code==="login_required"&&!isRegen)aiClearAttachments();
      let errText;
      if(err&&err.name==="AbortError"){errText=T_("aiTimeout")}
      else{const prefix=code.includes("guard")?T_("aiSafetyPrefix"):code==="login_required"?"":(code.includes("rate_limited")||code==="interval_rate_limited")?T_("aiLimitPrefix"):T_("aiErrorPrefix");errText=prefix+String(err&&err.message||err)}
      if(assistant&&assistant._failed){
        assistant.statusMessage=assistant.statusMessage||errText;
      }else if(!(assistant&&gotDelta)){
        if(assistant){const ix=aiMessages.indexOf(assistant);if(ix>=0)aiMessages.splice(ix,1);assistant=null}
        const lastMsg=aiMessages[aiMessages.length-1];
        if(lastMsg&&lastMsg.role==="user"){
          assistant={role:"assistant",content:"",sources:[],searched:false,model:aiModel,_live:false,incomplete:false,_failed:true,statusMessage:errText};aiMessages.push(assistant);
        }else{
          rollbackUser();
        }
      }else if(assistant){assistant._live=false;assistant.incomplete=true;assistant.statusMessage=T_("aiPartialNote");if(!isRegen)aiClearAttachments();aiHistoryPush()}
      gt(errText);
    }
  }finally{
    if(abortTimer)clearTimeout(abortTimer);if(renderTimer)clearTimeout(renderTimer);if(aiChatAbortController===controller)aiChatAbortController=null;
    if(reader){try{await reader.cancel()}catch{}try{reader.releaseLock()}catch{}}
    aiSending=false;aiUserStopped=false;aiSyncAgentUi();if(aiGenRow){aiGenRow.hidden=true;aiGenRow.setAttribute("aria-busy","false")}if(aiStopBtn){aiStopBtn.hidden=true;aiSetStopButtonState("ready")}if(aiSend)aiSend.disabled=false;
    aiShowChatOrWelcome();aiRenderMessages("sticky");aiHeartbeat("usage");
  }
}
/* 8.3.50: ＋ボタンは画像添付。ログイン済みの利用者のみ利用できる（未ログインは案内表示）。 */
function aiPlusFile(){if(aiTranscribing||aiSending)return;if(!aiSignedInUser()){gt(T_("aiImageLoginRequired"));return}aiImageInput&&aiImageInput.click()}
/* 8.3.50: 画像の取り込み。長辺1280px・JPEGへ縮小し、1枚あたり約700KB以下に抑える。 */
async function aiAddImageFiles(list){
  if(!list||!list.length||aiSending)return;
  if(!aiSignedInUser()){gt(T_("aiImageLoginRequired"));return}
  if(aiAttachments.length){gt(T_("aiImageTooMany"));return}
  const files=[...list].filter(Boolean);
  if(files.length>1){gt(T_("aiImageTooMany"));return}
  const file=files[0];
  const sniffedType=await fmSniffImageType(file);
  if(!["image/png","image/jpeg","image/webp",...fmConvertibleImageTypes].includes(sniffedType)){gt(T_("aiImageInvalid"));return}
  if(file.size>12*1024*1024){gt(T_("aiImageTooLarge"));return}
  try{const converted=await fmConvertImageIfNeeded(file);const dataUrl=await aiDownscaleImage(converted);aiAttachments=[{dataUrl}];aiRenderAttachPreview()}
  catch(e){gt(String(e&&e.message||T_("aiImageFailed")))}
  aiSyncComposerMode();aiSyncVisionLabel();
}
function aiDownscaleImage(file){
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file);const img=new Image();
    const cleanup=()=>{URL.revokeObjectURL(url);try{img.removeAttribute("src")}catch{}};
    img.onload=()=>{
      try{
        const originalW=img.naturalWidth||img.width||1,originalH=img.naturalHeight||img.height||1;
        if(Math.max(originalW,originalH)/Math.max(1,Math.min(originalW,originalH))>200)throw new Error(T_("aiImageBadShape"));
        const originalPixels=originalW*originalH;
        /* 8.3.62: 小さな画像は断らず、必要な最小サイズ(50,176px)まで拡大して添付する。 */
        const scale=originalPixels>2304000?Math.sqrt(2304000/originalPixels):originalPixels<50176?Math.sqrt(52000/originalPixels):1;
        const rnd=scale<1?Math.floor:Math.round;let w=Math.max(1,rnd(originalW*scale)),h=Math.max(1,rnd(originalH*scale));
        while(w*h<50176){w=Math.ceil(w*1.05);h=Math.ceil(h*1.05)}
        const pixels=w*h;
        if(pixels<50176||pixels>2304000||Math.max(w,h)/Math.max(1,Math.min(w,h))>200)throw new Error(T_("aiImageBadShape"));
        const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
        const ctx=canvas.getContext("2d");if(!ctx)throw new Error(T_("aiImageFailed"));
        /* 8.3.62: JPEGは透過を持てないため、透過PNGが黒背景にならないよう白で下塗りする。 */
        ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality="high";
        ctx.drawImage(img,0,0,w,h);
        let quality=.84,out=canvas.toDataURL("image/jpeg",quality);
        for(let i=0;i<4&&out.length>700*1024;i++){quality-=.1;out=canvas.toDataURL("image/jpeg",Math.max(.44,quality))}
        cleanup();
        if(out.length>900*1024)throw new Error(T_("aiImageTooLarge"));
        resolve(out);
      }catch(e){cleanup();reject(e)}
    };
    img.onerror=()=>{cleanup();reject(new Error(T_("aiImageFailed")))};img.src=url;
  });
}
function aiRenderAttachPreview(){
  if(!aiAttachPreview)return;
  if(!aiAttachments.length){aiAttachPreview.hidden=true;aiAttachPreview.replaceChildren();return}
  aiAttachPreview.hidden=false;aiAttachPreview.replaceChildren();
  aiAttachments.forEach((att,i)=>{
    const chip=document.createElement("div");chip.className="ai-attach-chip";
    const img=document.createElement("img");img.src=att.dataUrl;img.alt="";chip.appendChild(img);
    const rm=document.createElement("button");rm.type="button";rm.className="ai-attach-remove";rm.textContent="×";rm.title=T_("aiImageRemove");rm.setAttribute("aria-label",T_("aiImageRemove"));
    rm.addEventListener("click",()=>{aiAttachments.splice(i,1);aiRenderAttachPreview();aiSyncComposerMode();aiSyncVisionLabel()});
    chip.appendChild(rm);aiAttachPreview.appendChild(chip)
  })
}
/* 8.3.50: 添付がある間はビジョンモデル名を表示し、削除したら通常のモデル表示へ戻す。 */
function aiSyncVisionLabel(){
  const vision=aiAttachments.length>0;
  const lbl=a("aiModelBtnLabel");
  if(lbl){
    if(vision){lbl.hidden=false;lbl.textContent="3.2v nano thinking"}
    else if(!aiSignedInUser()){lbl.hidden=false;lbl.textContent=aiModel==="mini"?"3.2 mini":"3 nano"}
    else aiApplyModelGate()
  }
}
function aiClearAttachments(){aiAttachments=[];aiRenderAttachPreview();aiSyncComposerMode();aiSyncVisionLabel()}
async function aiTranscribeFile(file){
  if(!file)return;if(file.size>2097152)throw new Error(T_("aiAsrTooBig"));
  aiTranscribing=true;if(aiSend)aiSend.disabled=true;if(aiGenRow){aiGenRow.hidden=false;aiGenLbl.textContent=T_("aiAsrWorking")}
  try{
    const identity=await aiIdentityFields(),form=new FormData();form.append("file",file,file.name||"audio.wav");form.append("clientToken",identity.clientToken);if(identity.accountSession)form.append("accountSession",identity.accountSession);
    const controller=new AbortController();aiAsrController=controller;
    const res=await fetch(AI_WORKER_BASE+"/__sai/asr",{method:"POST",body:form,cache:"no-store",credentials:"omit",signal:controller.signal});const data=await res.json().catch(()=>null);if(!res.ok||!data||!data.ok)throw new Error(data&&data.error||T_("aiAsrFailed"));
    const current=String(aiInput&&aiInput.value||"").trim();if(aiOpen){aiInput.value=(current?current+"\n":"")+String(data.text||"");aiInput.dispatchEvent(new Event("input"));aiInput.focus();gt(T_("aiAsrDone"))}
  }finally{aiAsrController=null;aiTranscribing=false;if(aiGenRow)aiGenRow.hidden=true;aiShowChatOrWelcome();aiHeartbeat("usage")}
}
if(aiPlus)aiPlus.addEventListener("click",()=>{hapt(6);aiPlusFile()});
if(aiAudioInput)aiAudioInput.addEventListener("change",async()=>{const file=aiAudioInput.files&&aiAudioInput.files[0];try{await aiTranscribeFile(file)}catch(e){if(!(e&&e.name==="AbortError"&&!aiOpen))gt(String(e&&e.message||e))}finally{aiAudioInput.value=""}});
/* 8.3.50: 画像ファイルの選択 */
if(aiImageInput)aiImageInput.addEventListener("change",async()=>{const files=aiImageInput.files;try{await aiAddImageFiles(files)}catch(e){gt(String(e&&e.message||e))}finally{aiImageInput.value=""}});

function aiEncodeWav16k(buffer){
  const rate=16000,channels=buffer.numberOfChannels,length=Math.floor(buffer.length*rate/buffer.sampleRate);if(length<1600||length>rate*60)throw new Error(T_("aiVoiceRecordRange"));
  const samples=new Float32Array(length),src=Array.from({length:channels},(_,i)=>buffer.getChannelData(i)),ratio=buffer.sampleRate/rate;
  for(let i=0;i<length;i++){const x=i*ratio,lo=Math.floor(x),hi=Math.min(lo+1,buffer.length-1),f=x-lo;let v=0;for(let c=0;c<channels;c++)v+=src[c][lo]*(1-f)+src[c][hi]*f;samples[i]=v/channels}
  const bytes=new ArrayBuffer(44+length*2),view=new DataView(bytes),write=(o,t)=>{for(let i=0;i<t.length;i++)view.setUint8(o+i,t.charCodeAt(i))};
  write(0,"RIFF");view.setUint32(4,36+length*2,true);write(8,"WAVE");write(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);write(36,"data");view.setUint32(40,length*2,true);
  for(let i=0;i<length;i++){const v=Math.max(-1,Math.min(1,samples[i]));view.setInt16(44+i*2,v<0?v*32768:v*32767,true)}return new Blob([bytes],{type:"audio/wav"});
}
async function aiStartRecording(){
  if(!aiOpen||aiTranscribing||aiSending)return;
  const requestId=++aiRecordRequestId;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){gt(T_("aiVoiceNoBrowser"));return}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(!aiOpen||requestId!==aiRecordRequestId){try{stream.getTracks().forEach(t=>t.stop())}catch{}return}
    aiMediaStream=stream;aiMediaChunks=[];aiDiscardRecording=false;const opts={};if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported("audio/webm;codecs=opus"))opts.mimeType="audio/webm;codecs=opus";
    aiMediaRecorder=new MediaRecorder(aiMediaStream,opts);
    aiMediaRecorder.ondataavailable=e=>{if(e.data&&e.data.size)aiMediaChunks.push(e.data)};
    aiMediaRecorder.onerror=()=>{gt(T_("aiVoiceRecordFailed"));aiStopRecording(false)};
    aiMediaRecorder.onstop=async()=>{
      clearTimeout(aiRecordTimer);aiRecordTimer=0;try{aiMediaStream&&aiMediaStream.getTracks().forEach(t=>t.stop())}catch{}aiMediaStream=null;
      if(aiRecordBtn){aiRecordBtn.classList.remove("recording");aiRecordBtn.title=T_("aiVoiceStartTitle");aiRecordBtn.setAttribute("aria-label",T_("aiVoiceStartTitle"))}
      if(aiDiscardRecording){aiDiscardRecording=false;aiMediaChunks=[];aiMediaRecorder=null;aiSyncComposerMode();return}
      if(!aiMediaChunks.length){aiMediaRecorder=null;aiSyncComposerMode();return}
      try{const blob=new Blob(aiMediaChunks,{type:aiMediaRecorder&&aiMediaRecorder.mimeType||"audio/webm"});const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)throw new Error(T_("aiVoiceNoConvert"));const ctx=new Ctx();let decoded;try{decoded=await ctx.decodeAudioData(await blob.arrayBuffer())}finally{try{await ctx.close()}catch{}}const wav=aiEncodeWav16k(decoded);await aiTranscribeFile(new File([wav],"foamia-recording.wav",{type:"audio/wav"}))}catch(e){gt(String(e&&e.message||e))}finally{aiMediaChunks=[];aiMediaRecorder=null;aiSyncComposerMode()}
    };
    aiMediaRecorder.start(250);if(aiRecordBtn){aiRecordBtn.classList.add("recording");aiRecordBtn.title=T_("aiVoiceStopTitle");aiRecordBtn.setAttribute("aria-label",T_("aiVoiceStopTitle"))};gt(T_("aiVoiceRecording"));aiRecordTimer=setTimeout(()=>aiStopRecording(true),60000);
  }catch(e){try{aiMediaStream&&aiMediaStream.getTracks().forEach(t=>t.stop())}catch{}aiMediaStream=null;gt(T_("aiVoiceNoMic"))}
}
function aiStopRecording(stop=true){clearTimeout(aiRecordTimer);aiRecordTimer=0;if(!stop)aiRecordRequestId++;aiDiscardRecording=!stop;try{if(aiMediaRecorder&&aiMediaRecorder.state!=="inactive")aiMediaRecorder.stop()}catch{}if(!stop){try{aiMediaStream&&aiMediaStream.getTracks().forEach(t=>t.stop())}catch{}aiMediaStream=null;if(aiRecordBtn){aiRecordBtn.classList.remove("recording");aiRecordBtn.title=T_("aiVoiceStartTitle");aiRecordBtn.setAttribute("aria-label",T_("aiVoiceStartTitle"))}}}
if(aiRecordBtn)aiRecordBtn.addEventListener("click",()=>{if(aiMediaRecorder&&aiMediaRecorder.state==="recording")aiStopRecording(true);else aiStartRecording()});
window.addEventListener("pagehide",()=>{try{aiStopRecording(false);aiStopCurrentAudio()}catch{}});
})();

function fmInitInmuBannerListeners(){if(window.__fmInmuBannerListenersDone)return;window.__fmInmuBannerListenersDone=!0;a("openInmuRoomSuggestion")&&a("openInmuRoomSuggestion").addEventListener("click",(()=>{a("searchBar").classList.remove("open"),a("searchInput").value="",dn(),In(INMU_CHAT_ROOM_ID)}));document.querySelectorAll("[data-inmu-say]").forEach(btn=>btn.addEventListener("click",()=>fmInmuSpeak(btn.dataset.inmuSay)));document.querySelectorAll("[data-inmu-insert]").forEach(btn=>btn.addEventListener("click",()=>fmInmuInsert(btn.dataset.inmuInsert)));a("inmuQuoteRoll")&&a("inmuQuoteRoll").addEventListener("click",fmInmuRollQuote);a("inmuQuoteInsert")&&a("inmuQuoteInsert").addEventListener("click",()=>fmInmuInsert(window.fmInmuCurrentQuote||a("inmuQuoteText")&&a("inmuQuoteText").textContent));a("inmuVoiceStop")&&a("inmuVoiceStop").addEventListener("click",()=>{if(window.speechSynthesis)window.speechSynthesis.cancel()});a("inmuSlotRoll")&&a("inmuSlotRoll").addEventListener("click",fmInmuSlotRoll);a("inmuSlotInsert")&&a("inmuSlotInsert").addEventListener("click",()=>fmInmuInsert(window.fmInmuSlotLast||"【INMU SLOT】810！"));a("inmuMeterCheck")&&a("inmuMeterCheck").addEventListener("click",fmInmuMeterCheck);a("inmuMeterInsert")&&a("inmuMeterInsert").addEventListener("click",()=>fmInmuInsert(window.fmInmuMeterLast||"【野獣度測定】測定不能"));a("inmuFortuneDraw")&&a("inmuFortuneDraw").addEventListener("click",fmInmuFortuneDraw);a("inmuFortuneInsert")&&a("inmuFortuneInsert").addEventListener("click",()=>fmInmuInsert(window.fmInmuFortuneLast||"【淫夢おみくじ】大吉"));a("inmuJingle")&&a("inmuJingle").addEventListener("click",fmInmuJingle);document.querySelectorAll("[data-inmu-preset]").forEach(btn=>btn.addEventListener("click",()=>fmInmuSpeakPreset(btn.dataset.inmuPreset)))}
window.__fmInitInmuAll=function(){if(window.__fmInmuAllDone)return;window.__fmInmuAllDone=!0;try{fmInitInmuBannerListeners()}catch{}try{fmInitInmuFestival()}catch{}try{fmInitInmuMegaFestival()}catch{}try{fmInitInmuWorld2()}catch{}try{fmInitInmuWorld3()}catch{}try{fmInitInmuControlDeck()}catch{}try{fmInitInmuWorld4()}catch{}};

;/* INMU FESTIVAL v7.14.3: all tools are local, no automatic posting */
function fmInitInmuFestival(){
  const $=id=>document.getElementById(id);
  const dict=[
    ['やりますねぇ！','リアクション・称賛のひとこと','phrase'],['いいゾ〜これ','肯定・気に入ったときのひとこと','phrase'],['そうだよ（便乗）','同意に便乗するネタ表現','phrase'],['あくしろよ','急かすときの定番ネタ','phrase'],['ファッ！？','驚いたときのリアクション','phrase'],['こ↑こ↓','矢印を含む定番フレーズ','phrase'],['ありがとナス！','お礼のネタ表現','phrase'],['おっ、大丈夫か？','相手を気にかけるネタ表現','phrase'],['あっ、そっかぁ','納得・理解のリアクション','phrase'],['ンアッー！','大きめのリアクション表現','phrase'],['まずうちさぁ…','話を切り出すネタ表現','phrase'],['見とけよ見とけよ〜','注目を促すネタ表現','phrase'],['あのさぁ…','呆れ・切り出しのリアクション','phrase'],['ぬわああああん','疲れたときのネタ表現','phrase'],['イキスギィ！','勢いのあるリアクション','phrase'],['まずいですよ！','注意を促すネタ表現','phrase'],['やったぜ。','成功・達成のリアクション','phrase'],['お前のことが好きだったんだよ！','強めの好意を表すネタ表現','phrase'],['これは…勲章ですよ','成果を大げさに称える表現','phrase'],['野獣先輩！？','驚き・発見の定番ワード','phrase'],['TDN','数字・アルファベット系の連想ワード','name'],['MUR','人物呼称として使われるネタワード','name'],['TNOK','人物呼称として使われるネタワード','name'],['KBTIT','人物呼称として使われるネタワード','name'],['田所浩二','関連ネタの検索ワード','name'],['遠野','関連ネタの検索ワード','name'],['野獣先輩','関連ネタの検索ワード','name'],['114514','数字ネタ・検索キーワード','number'],['810','数字ネタ・検索キーワード','number'],['1919','数字ネタ・検索キーワード','number'],['1145141919810','数字を連結したネタ表現','number'],['810の日','8/10にちなむネタタグ','tag'],['#迫真','投稿用タグ','tag'],['#音MAD','投稿用タグ','tag'],['#野獣先輩','投稿用タグ','tag'],['#淫夢語録','投稿用タグ','tag'],['#114514','投稿用タグ','tag'],['#810','投稿用タグ','tag'],['#1919','投稿用タグ','tag'],['#田所浩二','投稿用タグ','tag'],['#KBTIT','投稿用タグ','tag'],['#MUR','投稿用タグ','tag'],['#TNOK','投稿用タグ','tag'],['#やりますねぇ','投稿用タグ','tag'],['#いいゾ〜これ','投稿用タグ','tag'],['#そうだよ便乗','投稿用タグ','tag'],['#あくしろよ','投稿用タグ','tag'],['#ファッ','投稿用タグ','tag'],['#やったぜ','投稿用タグ','tag']
  ];
  const reactions=[
    ['やりますねぇ！','phrase'],['いいゾ〜これ','phrase'],['そうだよ（便乗）','phrase'],['あくしろよ','phrase'],['ファッ！？','phrase'],['こ↑こ↓','phrase'],['ありがとナス！','phrase'],['おっ、大丈夫か？','phrase'],['あっ、そっかぁ','phrase'],['ンアッー！','phrase'],['まずうちさぁ…','phrase'],['見とけよ見とけよ〜','phrase'],['イキスギィ！','phrase'],['まずいですよ！','phrase'],['あのさぁ…','phrase'],['やったぜ。','phrase'],['114514','number'],['810','number'],['1919','number'],['1145141919810','number'],['#迫真','tag'],['#音MAD','tag'],['#野獣先輩','tag'],['#淫夢語録','tag'],['#810の日','tag'],['#田所浩二','tag'],['#KBTIT','tag'],['#MUR','tag'],['#TNOK','tag'],['#114514','tag'],['#810','tag'],['#1919','tag'],['🔥','emoji'],['💪','emoji'],['🧪','emoji'],['🎰','emoji'],['👀','emoji'],['💥','emoji'],['🟩','emoji'],['🟪','emoji'],['🍆','emoji'],['🕺','emoji'],['📢','emoji'],['🏆','emoji'],['🎉','emoji'],['🤝','emoji'],['🫡','emoji'],['🌀','emoji'],['💯','emoji'],['✨','emoji']
  ];
  let dictCategory='all',reactionCategory='all',mixerValue='やりますねぇ！ いいゾ〜これ！',実況Value='【速報】野獣先輩、今日も平常運転。';
  function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
  function renderDict(){const root=$('inmuDictionaryList');if(!root)return;root.replaceChildren();const q=String($('inmuDictionarySearch')?.value||'').normalize('NFKC').toLowerCase().replace(/\s/g,'');const rows=dict.filter(x=>(dictCategory==='all'||x[2]===dictCategory)&&(!q||(x[0]+x[1]).normalize('NFKC').toLowerCase().replace(/\s/g,'').includes(q)));rows.forEach(([term,desc])=>{const row=node('div','inmu-dict-item'),copy=node('span'),title=node('b','',term),hint=node('small','',desc),btn=node('button','', '投入');btn.type='button';btn.dataset.inmuFestivalInsert=term;copy.append(title,hint);row.append(copy,btn);root.append(row)});if(!rows.length)root.append(node('div','inmu-fest-note','該当なし。別の語録を検索してみよう。'));}
  $('inmuDictionarySearch')?.addEventListener('input',renderDict);
  document.querySelectorAll('[data-inmu-dict-cat]').forEach(btn=>btn.addEventListener('click',()=>{dictCategory=btn.dataset.inmuDictCat;document.querySelectorAll('[data-inmu-dict-cat]').forEach(x=>x.classList.toggle('active',x===btn));renderDict()}));
  renderDict();
  function choose(arr){return arr[Math.floor(Math.random()*arr.length)]}
  function mixer(){const lead=$('inmuMixerLead'),tail=$('inmuMixerTail');if(!lead||!tail)return;const leads=['野獣先輩、','114514回目の','あっ、そっかぁ。','これはもう','迫真の','810年に一度の','MUR大先輩、','TNOK「','KBTIT、','まずうちさぁ、'];const tails=['いいゾ〜これ！','あくしろよ！','やりますねぇ！','ファッ！？','810倍ですねぇ！','伝説を更新中。','そうだよ（便乗）','やったぜ。','まずいですよ！','こ↑こ↓が本番！'];mixerValue=Math.random()<.45?lead.value+' '+tail.value:choose(leads)+' '+choose(tails);$('inmuMixerResult').textContent=mixerValue;}
  $('inmuMixerRandom')?.addEventListener('click',mixer);
  $('inmuMixerInsert')?.addEventListener('click',()=>fmInmuInsert(mixerValue));

  // 810 BINGO — local state only.
  let bingoBoard=[],bingoDrawn=[],bingoFinished=false;
  function shuffle(a){const v=a.slice();for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v}
  function newBingo(){bingoBoard=shuffle(Array.from({length:25},(_,i)=>i+1)).map((n,i)=>({n,marked:i===12}));bingoDrawn=[];bingoFinished=false;drawBingo();$('inmuBingoStatus').textContent='カード完成！抽選開始！';$('inmuBingoBall').textContent='NEXT: 810?';$('inmuBingoHistory').textContent='抽選履歴：なし'}
  function bingoHasLine(){const m=bingoBoard.map(x=>x.marked);for(let r=0;r<5;r++)if([0,1,2,3,4].every(c=>m[r*5+c]))return true;for(let c=0;c<5;c++)if([0,1,2,3,4].every(r=>m[r*5+c]))return true;if([0,1,2,3,4].every(i=>m[i*5+i])||[0,1,2,3,4].every(i=>m[i*5+4-i]))return true;return false}
  function drawBingo(){const root=$('inmuBingoGrid');if(!root)return;root.replaceChildren();bingoBoard.forEach((item,i)=>{const b=node('button','inmu-bingo-cell'+(item.marked?' marked':'')+(i===12?' free':''),i===12?'FREE':String(item.n));b.type='button';b.setAttribute('aria-pressed',item.marked?'true':'false');b.addEventListener('click',()=>{if(i===12)return;item.marked=!item.marked;drawBingo();if(bingoHasLine())bingoWin()});root.append(b)})}
  function bingoWin(){if(bingoFinished)return;bingoFinished=true;$('inmuBingoStatus').textContent='BINGO！！やりますねぇ！';try{if(navigator.vibrate)navigator.vibrate([40,35,80])}catch{}}
  function drawBall(){if(!bingoBoard.length)newBingo();const remain=Array.from({length:25},(_,i)=>i+1).filter(n=>!bingoDrawn.includes(n));if(!remain.length){$('inmuBingoStatus').textContent='全数字終了！新しいカードを作ろう';return}const n=choose(remain);bingoDrawn.push(n);$('inmuBingoBall').textContent='DRAW: '+n;$('inmuBingoHistory').textContent='抽選履歴：'+bingoDrawn.join(' / ');bingoBoard.forEach(x=>{if(x.n===n)x.marked=true});drawBingo();if(bingoHasLine())bingoWin();else $('inmuBingoStatus').textContent='抽選中… 次の数字を待て！'}
  $('inmuBingoNew')?.addEventListener('click',newBingo);$('inmuBingoDraw')?.addEventListener('click',drawBall);$('inmuBingoReset')?.addEventListener('click',()=>{bingoDrawn=[];bingoBoard.forEach((x,i)=>x.marked=i===12);bingoFinished=false;drawBingo();$('inmuBingoStatus').textContent='リセット完了';$('inmuBingoBall').textContent='NEXT: 810?';$('inmuBingoHistory').textContent='抽選履歴：なし'});newBingo();

  // Six light-hearted quiz questions about this local INMU feature set.
  const quiz=[
    {q:'INMU CHATの看板に使われている数字は？',o:['810','404','365','999'],a:0,why:'810の看板ロゴだゾ！'},
    {q:'このアーケードのスロットで大当たり扱いの並びは？',o:['777','810','1919','114'],a:1,why:'8・1・0がそろえば810 BONUS！'},
    {q:'野獣度チェッカーの上限表示に使う数字は？',o:['810','1919','114514','2525'],a:2,why:'上限は114514%というネタ設定。'},
    {q:'ビンゴカードの中央マスは？',o:['WILD','FREE','810','MUR'],a:1,why:'中央は最初からFREE！'},
    {q:'ミニゲームの結果はどうなる？',o:['勝手に投稿','自動で全員へ通知','端末内で表示','管理者へ送信'],a:2,why:'結果はこの端末内で表示。投稿は手動だゾ。'},
    {q:'語録ボイスの再生方式は？',o:['本人録音','端末の音声合成','外部配信音源','動画サイト'],a:1,why:'端末標準の日本語TTSを利用。'}
  ];
  let quizIndex=0,quizScore=0,quizAnswered=false;
  function renderQuiz(){const q=quiz[quizIndex],opts=$('inmuQuizOptions');if(!q||!opts)return;quizAnswered=false;$('inmuQuizProgress').textContent='QUESTION '+(quizIndex+1)+' / '+quiz.length;$('inmuQuizScore').textContent='SCORE '+quizScore;$('inmuQuizQuestion').textContent=q.q;$('inmuQuizFeedback').textContent='答えを選んでください。';$('inmuQuizNext').disabled=true;$('inmuQuizNext').textContent=quizIndex===quiz.length-1?'結果を見る':'次の問題';opts.replaceChildren();q.o.forEach((txt,i)=>{const b=node('button','',txt);b.type='button';b.addEventListener('click',()=>{if(quizAnswered)return;quizAnswered=true;const correct=i===q.a;if(correct)quizScore++;Array.from(opts.children).forEach((el,j)=>{el.disabled=true;if(j===q.a)el.classList.add('correct');else if(j===i)el.classList.add('wrong')});$('inmuQuizFeedback').textContent=(correct?'正解！ ':'惜しい！ ')+q.why;$('inmuQuizScore').textContent='SCORE '+quizScore;$('inmuQuizNext').disabled=false});opts.append(b)})}
  $('inmuQuizNext')?.addEventListener('click',()=>{if(!quizAnswered)return;if(quizIndex===quiz.length-1){$('inmuQuizQuestion').textContent='結果発表：'+quizScore+' / '+quiz.length+'問正解！';$('inmuQuizOptions').replaceChildren();$('inmuQuizFeedback').textContent=quizScore===quiz.length?'全問正解！ 114514点！':'いいゾ〜これ！ もう一回挑戦しよう';$('inmuQuizProgress').textContent='RESULT';$('inmuQuizNext').disabled=true;$('inmuQuizNext').textContent='終了';window.fmInmuQuizLast='【迫真INMUクイズ】'+quiz.length+'問中'+quizScore+'問正解';}else{quizIndex++;renderQuiz()}});
  $('inmuQuizRestart')?.addEventListener('click',()=>{quizIndex=0;quizScore=0;renderQuiz()});renderQuiz();

  // Original poster painter; no external images or network fetches.
  function drawPoster(){const c=$('inmuPosterCanvas');if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;const theme=$('inmuPosterTheme')?.value||'green';const palettes={green:['#07180d','#1b512c','#d5ff8b','#a1ed8b'],purple:['#100a20','#49246a','#efd5ff','#c09aff'],gold:['#211705','#75521a','#fff0a7','#ffc85c'],terminal:['#020804','#063c1c','#8bffad','#39d86f']};const p=palettes[theme]||palettes.green;const g=ctx.createLinearGradient(0,0,1200,630);g.addColorStop(0,p[0]);g.addColorStop(.55,p[1]);g.addColorStop(1,'#160e20');ctx.fillStyle=g;ctx.fillRect(0,0,1200,630);ctx.globalAlpha=.13;for(let i=0;i<18;i++){ctx.fillStyle=i%2?'#d5ff8b':'#d9a8ff';ctx.beginPath();ctx.arc((i*179)%1200,(i*97)%630,24+(i%4)*12,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;ctx.strokeStyle=p[2];ctx.lineWidth=5;ctx.strokeRect(25,25,1150,580);ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=2;ctx.strokeRect(42,42,1116,546);ctx.fillStyle=p[2];ctx.font='1000 42px system-ui, sans-serif';ctx.textAlign='left';ctx.fillText('INMU CHAT  /  810 FESTIVAL',64,104);ctx.textAlign='center';ctx.font='1000 174px system-ui, sans-serif';ctx.shadowColor=p[3];ctx.shadowBlur=26;ctx.fillText('810',600,340);ctx.shadowBlur=0;ctx.font='900 44px system-ui, sans-serif';ctx.fillStyle='#f5ffe8';ctx.fillText(String($('inmuPosterTop')?.value||'野獣先輩、伝説を更新中').slice(0,48),600,445,1040);ctx.font='800 31px system-ui, sans-serif';ctx.fillStyle=p[2];ctx.fillText(String($('inmuPosterBottom')?.value||'114514% MEME POWER').slice(0,48),600,510,1040);ctx.font='700 16px system-ui, sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';ctx.fillText('ORIGINAL MEME ART  •  114514  •  1919  •  810',600,565)}
  ['inmuPosterTop','inmuPosterBottom','inmuPosterTheme'].forEach(id=>$(id)?.addEventListener('input',drawPoster));$('inmuPosterRender')?.addEventListener('click',drawPoster);$('inmuPosterDownload')?.addEventListener('click',()=>{const c=$('inmuPosterCanvas');if(!c)return;drawPoster();if(!c.toBlob){const a1=document.createElement('a');a1.href=c.toDataURL('image/png');a1.download='INMU_CHAT_810_card.png';a1.click();return}c.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a1=document.createElement('a');a1.href=url;a1.download='INMU_CHAT_810_card.png';document.body.append(a1);a1.click();a1.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)},'image/png')});const inmuPosterDetails=$('inmuPosterCanvas')?.closest('details');inmuPosterDetails?.addEventListener('toggle',()=>{if(inmuPosterDetails.open)requestAnimationFrame(drawPoster)},{once:true});

  const topics=['今日の課題','通信速度','810ビンゴ','野獣度測定','語録ミキサー','音MAD制作','おみくじ','チャットの平和'];
  const leads=['【速報】','【迫真】','【緊急会見】','【悲報】','【朗報】','【次回予告】','【野獣ニュース】'];
  const bodies=['が始まる模様。','まさかの展開に。','810%の盛り上がり。','いいゾ〜これ！','やりますねぇ！','現場は騒然。','続報を待て！','そうだよ（便乗）','伝説を更新中。'];
  const inmuNarrationTemplates={速報:['【速報】','に、動きあり！'],実況:['【実況】','を見守るスレ。'],会見:['【記者会見】','について語ります。'],予告:['【次回予告】','、ついに始動。']};
  function make実況(kind){const topic=String($('inmu実況Topic')?.value||choose(topics)).trim().slice(0,60)||choose(topics);const t=inmuNarrationTemplates[kind]||[choose(leads),' '+choose(bodies)];実況Value=t[0]+topic+t[1]+' '+choose(['やりますねぇ！','いいゾ〜これ！','114514！','810！']);$('inmu実況Result').textContent=実況Value;}
  $('inmu実況Generate')?.addEventListener('click',()=>make実況('速報'));
  document.querySelectorAll('[data-inmu-festival-template]').forEach(btn=>btn.addEventListener('click',()=>make実況(btn.dataset.inmuFestivalTemplate)));
  $('inmu実況Insert')?.addEventListener('click',()=>fmInmuInsert(実況Value));

  const titles=['一般通過114514','迫真のチャット民','810の目撃者','語録マスター','野獣度測定不能','音MAD研究員','大先輩見習い','1919の守護者','KBTIT愛好家','MURの右腕','TNOK監査役','114514連合総長','810ビンゴ覇者','語録錬成師','伝説の便乗者','迫真実況解説員'];
  const missions=['語録を1つだけ使って会話してみよう。','810ビンゴで1ラインをそろえよう。','語録図鑑から新しい言葉を3つ見つけよう。','ミームカードを1枚作ってみよう。','クイズに挑戦してみよう。','相手の投稿に平和なリアクションを返そう。','語録ミキサーで新作フレーズを作ろう。','数字ネタを使わずに会話してみよう。','#音MAD タグを使って話題を作ろう。','今日は荒らさず、平和に810！'];
  let titleValue='称号：一般通過114514';
  $('inmuTitleRoll')?.addEventListener('click',()=>{titleValue='称号：'+choose(titles);$('inmuTitleResult').textContent=titleValue});$('inmuTitleInsert')?.addEventListener('click',()=>fmInmuInsert('【'+titleValue+'】'));
  $('inmuMissionRoll')?.addEventListener('click',()=>{$('inmuMissionText').textContent=choose(missions)});

  function renderReactions(){const root=$('inmuReactionGrid');if(!root)return;root.replaceChildren();reactions.filter(x=>reactionCategory==='all'||x[1]===reactionCategory).forEach(([text])=>{const b=node('button','',text);b.type='button';b.dataset.inmuFestivalInsert=text;root.append(b)})}
  document.querySelectorAll('[data-inmu-reaction-cat]').forEach(btn=>btn.addEventListener('click',()=>{reactionCategory=btn.dataset.inmuReactionCat;document.querySelectorAll('[data-inmu-reaction-cat]').forEach(x=>x.classList.toggle('active',x===btn));renderReactions()}));renderReactions();
  document.addEventListener('click',ev=>{const btn=ev.target.closest('[data-inmu-festival-insert]');if(btn){ev.preventDefault();fmInmuInsert(btn.dataset.inmuFestivalInsert||'')}const say=ev.target.closest('[data-inmu-festival-say]');if(say){ev.preventDefault();fmInmuSpeak(say.dataset.inmuFestivalSay||'')}},true);
  $('inmuCombo114514')?.addEventListener('click',()=>fmInmuInsert('114514！ 810！ 1919！\nやりますねぇ！\nいいゾ〜これ！\nそうだよ（便乗）\nあくしろよ！'));
  $('inmuClearComposer')?.addEventListener('click',()=>{const input=$('messageInput');if(input){input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()}});
  window.fmInmuFestival={dictionaryCount:dict.length,reactionCount:reactions.length,quizCount:quiz.length,version:'7.14.4'};
}


;/* INMU SUPER FESTIVAL v7.14.4 — local-only extras; no network, no automatic posting */
function fmInitInmuMegaFestival(){
  const $=id=>document.getElementById(id);
  if(!$('inmuMegaTranslateRun'))return;
  const choose=a=>a[Math.floor(Math.random()*a.length)];
  const insert=t=>{if(typeof fmInmuInsert==='function')fmInmuInsert(t)};
  const copy=async t=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch{}try{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(x);x.select();const ok=document.execCommand('copy');x.remove();return !!ok}catch{return false}};
  const setText=(id,t)=>{const el=$(id);if(el)el.textContent=t};
  let megaCurrentTranslate='',megaCurrentTopic='',megaCurrentPoem='',megaCurrentTags='',megaLastRps='',megaLastTimer='',megaLastTyping='',megaLastAnalysis='';

  // Phrase translator: template-only, no external AI or request.
  const phraseLead={news:['【迫真速報】','【野獣ニュース】','【114514通信】','【810特報】'],join:['そうだよ（便乗）','わかる（便乗）','これは便乗不可避','いいゾ〜これ！'],chant:['野獣語録、ここに集結！','114514の力を解放！','810の刻、来たれり！','迫真の詠唱を開始！'],polite:['恐れ入ります、','ありがとナス！','ご確認いただけると','大変恐縮ですが、'],dramatic:['その瞬間、伝説が動いた——','会場が揺れる！','まさかの展開に全員驚愕！','歴史的瞬間を目撃せよ！']};
  const phraseTail={news:['現場からは以上です。','続報を待て！','これは…大ニュースですよ。'],join:['やりますねぇ！','いいゾ〜これ！','あっ、そっかぁ。'],chant:['やりますねぇ！ いいゾ〜これ！','114514！ 810！ 1919！','そうだよ（便乗）'],polite:['よろしくお願いいたします。','ご査収ください。','何卒よろしくお願いします。'],dramatic:['810年に一度の出来事である。','114514%の盛り上がり！','やったぜ。']};
  function translateMega(){const input=String($('inmuMegaTranslateInput').value||'').trim().slice(0,240),mode=$('inmuMegaTranslateMode').value;const mid=input||choose(['今日も平和です','この話題は面白い','課題が終わりました','そろそろ休憩します']);megaCurrentTranslate=choose(phraseLead[mode]||phraseLead.news)+' '+mid+' '+choose(phraseTail[mode]||phraseTail.news);setText('inmuMegaTranslateResult',megaCurrentTranslate)}
  $('inmuMegaTranslateRun').addEventListener('click',translateMega);
  $('inmuMegaTranslateInsert').addEventListener('click',()=>insert(megaCurrentTranslate));
  $('inmuMegaTranslateCopy').addEventListener('click',async()=>{const ok=await copy(megaCurrentTranslate);setText('inmuMegaTranslateResult',megaCurrentTranslate+(ok?'  [コピーしました]':'  [コピーできませんでした]'))});

  // Local text analysis using NFKC normalized text.
  const detectTerms=['やりますねぇ','いいゾ〜これ','そうだよ（便乗）','あくしろよ','ファッ','こ↑こ↓','ありがとナス','おっ大丈夫か','あっ、そっかぁ','ンアッー','イキスギィ','まずいですよ','やったぜ','野獣先輩','114514','810','1919','田所','KBTIT','MUR','TNOK'];
  function analyzeMega(){const raw=String($('inmuMegaAnalyzeInput').value||'').slice(0,1200),norm=raw.normalize('NFKC').toLowerCase();let total=0;const found=[];detectTerms.forEach(term=>{const key=term.normalize('NFKC').toLowerCase();let count=0,pos=0;while(key&&((pos=norm.indexOf(key,pos))!==-1)){count++;pos+=Math.max(1,key.length)}if(count){total+=count;found.push([term,count])}});found.sort((a,b)=>b[1]-a[1]);const score=Math.min(114514,total*810+Math.min(810,Math.floor(norm.length/4)));megaLastAnalysis='【迫真ローカル解析】語録 '+total+'件 / 検出 '+found.length+'種類 / 野獣度 '+score+'%';setText('inmuMegaAnalyzeResult',megaLastAnalysis);setText('inmuMegaAnalyzeDetail',raw?('検出：'+(found.slice(0,8).map(x=>x[0]+' ×'+x[1]).join(' / ')||'該当ワードなし')+'　文字数 '+raw.length+'　※内容は送信されません。'):'文章が空です。')}
  $('inmuMegaAnalyzeRun').addEventListener('click',analyzeMega);$('inmuMegaAnalyzeClear').addEventListener('click',()=>{$('inmuMegaAnalyzeInput').value='';setText('inmuMegaAnalyzeResult','解析待ち。文章を入れてくれよな〜頼むよ〜');setText('inmuMegaAnalyzeDetail','本文を外部送信しないローカル解析です。')});

  const topics={chat:['今日一番「やりますねぇ！」と思ったこと','最近見つけた謎ワードを紹介','810にまつわる思い出（創作OK）','一番好きな語録を1つだけ選ぶ','野獣度が高そうな日常の瞬間'],creative:['架空の810グッズを考える','オリジナルの810マスコットに名前を付ける','野獣ニュースの見出しを作る','架空のINMU映画のタイトルを考える','新しい語録タグを発明する'],music:['音MADに使いたい効果音を考える','810 BPMの曲タイトルを考える','架空の音MADアルバムを企画する','電子音だけで作るジングルを考える','リズムに合う語録を3つ選ぶ'],game:['810を使った新ゲームを考える','語録だけでしりとりをする','114514に近い数字を探す','3ヒントで語録を当てる','一番レアな称号を妄想する'],debate:['一番使いやすい語録はどれ？','810と114514、ロゴにするなら？','おみくじに追加したい運勢は？','新しい称号に必要な条件は？','チャットの平和を守る最強の一言は？']};
  function rollTopic(){const k=$('inmuMegaTopicKind').value,arr=k==='all'?Object.values(topics).flat():topics[k]||topics.chat;megaCurrentTopic='【INMUお題】'+choose(arr)+'\n制限時間：810秒！';setText('inmuMegaTopicResult',megaCurrentTopic)}
  $('inmuMegaTopicRoll').addEventListener('click',rollTopic);$('inmuMegaTopicInsert').addEventListener('click',()=>insert(megaCurrentTopic));

  // Rock-paper-scissors.
  const rps={rock:'✊ グー',scissors:'✌️ チョキ',paper:'✋ パー'},beats={rock:'scissors',scissors:'paper',paper:'rock'};let rpsScore={win:0,lose:0,draw:0};
  document.querySelectorAll('[data-inmu-rps]').forEach(btn=>btn.addEventListener('click',()=>{const mine=btn.dataset.inmuRps,opp=choose(Object.keys(rps));let result;if(mine===opp){rpsScore.draw++;result='あいこ！ '+rps[mine]+' VS '+rps[opp]+'。そうだよ（便乗）'}else if(beats[mine]===opp){rpsScore.win++;result='勝利！ '+rps[mine]+' VS '+rps[opp]+'。やりますねぇ！'}else{rpsScore.lose++;result='敗北！ '+rps[mine]+' VS '+rps[opp]+'。あっ、そっかぁ…'}setText('inmuMegaRpsResult',result);setText('inmuMegaRpsScore',`勝ち ${rpsScore.win} / 負け ${rpsScore.lose} / あいこ ${rpsScore.draw}`);megaLastRps='【迫真じゃんけん】'+result+`（${rpsScore.win}勝${rpsScore.lose}敗${rpsScore.draw}分）`}));
  $('inmuMegaRpsReset').addEventListener('click',()=>{rpsScore={win:0,lose:0,draw:0};setText('inmuMegaRpsScore','勝ち 0 / 負け 0 / あいこ 0');setText('inmuMegaRpsResult','最初はグー！');megaLastRps=''});$('inmuMegaRpsInsert').addEventListener('click',()=>insert(megaLastRps));

  // 8.10-second precision challenge.
  let timerStart=0,timerRunning=false,timerLast=0;
  $('inmuMegaTimerStart').addEventListener('click',()=>{timerStart=performance.now();timerRunning=true;setText('inmuMegaTimerDisplay','計測中…');setText('inmuMegaTimerStatus','今だと思ったらSTOP！ 8.10秒を狙え！')});
  $('inmuMegaTimerStop').addEventListener('click',()=>{if(!timerRunning){setText('inmuMegaTimerStatus','先にSTARTを押してね。');return}timerLast=(performance.now()-timerStart)/1000;timerRunning=false;const diff=Math.abs(timerLast-8.1);setText('inmuMegaTimerDisplay',timerLast.toFixed(3)+' 秒');setText('inmuMegaTimerStatus',diff<.05?'810 PERFECT！ これは勲章ですよ！':diff<.25?'惜しい！ '+(diff*1000).toFixed(0)+'ms差。やりますねぇ！':'8.10秒との差 '+diff.toFixed(3)+' 秒。もう一回！');megaLastTimer=`【8.10秒チャレンジ】${timerLast.toFixed(3)}秒（誤差 ${(diff*1000).toFixed(0)}ms）`});$('inmuMegaTimerInsert').addEventListener('click',()=>insert(megaLastTimer));

  // 4x4 memory game with eight pairs.
  const memoryDeck=['8️⃣','1️⃣','0️⃣','114','514','1919','MUR','TNK'];let memoryCards=[],memoryOpen=[],memoryMatched=0,memoryMoves=0,memoryLock=false,memoryTimer=null;
  function renderMemory(){const root=$('inmuMegaMemoryGrid');root.replaceChildren();memoryCards.forEach((card,i)=>{const btn=document.createElement('button');btn.type='button';btn.className='inmu-memory-cell'+(card.open?' open':'')+(card.matched?' matched':'');btn.textContent=card.open||card.matched?card.v:'？';btn.disabled=card.matched||memoryLock;btn.setAttribute('aria-label',card.open||card.matched?card.v:'裏向きカード');btn.addEventListener('click',()=>flipMemory(i));root.append(btn)});setText('inmuMegaMemoryMoves','MOVES '+memoryMoves);setText('inmuMegaMemoryPairs','PAIRS '+memoryMatched+' / 8')}
  function newMemory(){if(memoryTimer)clearTimeout(memoryTimer);memoryCards=memoryDeck.concat(memoryDeck).sort(()=>Math.random()-.5).map(v=>({v,open:false,matched:false}));memoryOpen=[];memoryMatched=0;memoryMoves=0;memoryLock=false;setText('inmuMegaMemoryStatus','カードを2枚めくってペアを探そう。');renderMemory()}
  function flipMemory(i){if(memoryLock||!memoryCards[i]||memoryCards[i].open||memoryCards[i].matched)return;memoryCards[i].open=true;memoryOpen.push(i);renderMemory();if(memoryOpen.length===2){memoryMoves++;const [a,b]=memoryOpen;if(memoryCards[a].v===memoryCards[b].v){memoryCards[a].matched=memoryCards[b].matched=true;memoryMatched++;memoryOpen=[];if(memoryMatched===8)setText('inmuMegaMemoryStatus',`全ペア完成！ ${memoryMoves}手。やりますねぇ！`)}else{memoryLock=true;setText('inmuMegaMemoryStatus','違うカード！ もう一度覚えよう…');memoryTimer=setTimeout(()=>{memoryCards[a].open=memoryCards[b].open=false;memoryOpen=[];memoryLock=false;renderMemory();},720)}renderMemory()}}
  $('inmuMegaMemoryNew').addEventListener('click',newMemory);$('inmuMegaMemoryInsert').addEventListener('click',()=>insert(`【810メモリー】${memoryMatched}/8ペア・${memoryMoves}手`));newMemory();

  // Original synth tones. Audio starts only after the user's click.
  let megaAudio=null,megaOscillators=[];function soundStop(){megaOscillators.forEach(o=>{try{o.stop()}catch{}});megaOscillators=[]}
  function playTone(key,offset=0){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){setText('inmuMegaMemoryStatus','このブラウザーでは音声合成に対応していません。');return}try{megaAudio=megaAudio||new AC();megaAudio.resume();const freq={810:810,114:514,514:1145,1919:1919,beast:330,bonus:1320}[key]||810,now=megaAudio.currentTime+offset,osc=megaAudio.createOscillator(),gain=megaAudio.createGain();osc.type=key==='beast'?'sawtooth':'square';osc.frequency.setValueAtTime(freq,now);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045,now+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+.16);osc.connect(gain);gain.connect(megaAudio.destination);osc.start(now);osc.stop(now+.17);megaOscillators.push(osc);osc.onended=()=>{megaOscillators=megaOscillators.filter(x=>x!==osc)}}catch{}}
  document.querySelectorAll('[data-inmu-pad]').forEach(btn=>btn.addEventListener('click',()=>playTone(btn.dataset.inmuPad)));
  $('inmuMegaSoundCombo').addEventListener('click',()=>['810','114','514','1919','beast','bonus'].forEach((k,i)=>playTone(k,i*.19)));$('inmuMegaSoundStop').addEventListener('click',soundStop);

  // Typing challenge, no score upload.
  const typingPhrases=['114514','8101919','やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','ありがとナス！','野獣先輩！？','こ↑こ↓'];let typingActive=false,typingTarget='',typingStart=0;
  function startTyping(){typingTarget=choose(typingPhrases);typingActive=true;typingStart=performance.now();setText('inmuMegaTypingTarget',typingTarget);$('inmuMegaTypingInput').value='';$('inmuMegaTypingInput').disabled=false;$('inmuMegaTypingInput').focus();setText('inmuMegaTypingStatus','入力開始！ 正確に打て！')}
  $('inmuMegaTypingStart').addEventListener('click',startTyping);$('inmuMegaTypingInput').addEventListener('input',()=>{if(!typingActive)return;const val=$('inmuMegaTypingInput').value;if(val===typingTarget){typingActive=false;const sec=(performance.now()-typingStart)/1000;megaLastTyping=`【迫真タイピング】「${typingTarget}」を${sec.toFixed(2)}秒で入力！`;setText('inmuMegaTypingStatus',megaLastTyping+' やりますねぇ！')}else if(!typingTarget.startsWith(val))setText('inmuMegaTypingStatus','惜しい！ 消して打ち直せるゾ。')});$('inmuMegaTypingInsert').addEventListener('click',()=>insert(megaLastTyping));

  // Fictional local terminal. All output is textContent, commands never reach server.
  const terminalLines=['INMU-OS 8.10.0','Kernel: 114514-meme-core','Status: YJSNPI READY','Type help for commands.'];
  function terminalWrite(line){terminalLines.push(String(line));while(terminalLines.length>14)terminalLines.shift();setText('inmuMegaTerminalOutput',terminalLines.join('\n'))}
  function runTerminal(){const raw=String($('inmuMegaTerminalInput').value||'').trim(),cmd=raw.toLowerCase();$('inmuMegaTerminalInput').value='';if(!cmd)return;terminalWrite('> '+raw);if(cmd==='help'||cmd==='?')terminalWrite('help / 810 / 114514 / 1919 / quote / fortune / clear / about');else if(cmd==='810')terminalWrite('810 SYS: 8・1・0 ALL SYSTEMS GREEN！');else if(cmd==='114514')terminalWrite('ACCESS GRANTED: やりますねぇ！');else if(cmd==='1919')terminalWrite('1919 SERVICE: いいゾ〜これ！');else if(cmd==='quote')terminalWrite(choose(['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','あっ、そっかぁ','あくしろよ']));else if(cmd==='fortune')terminalWrite(choose(['大吉：野獣運114514','伝説：810年に一度','中吉：いいゾ〜これ','吉：やりますねぇ']));else if(cmd==='about')terminalWrite('INMU-OSは演出用のローカルジョーク端末です。');else if(cmd==='clear'){terminalLines.length=0;terminalWrite('画面をクリアしました。810！')}else terminalWrite('COMMAND NOT FOUND：help を入力してね。')}
  $('inmuMegaTerminalRun').addEventListener('click',runTerminal);$('inmuMegaTerminalInput').addEventListener('keydown',ev=>{if(ev.key==='Enter')runTerminal()});

  // Original profile card painter. User chooses a nickname; no existing user's profile is read.
  function renderProfile(){const canvas=$('inmuMegaProfileCanvas'),ctx=canvas&&canvas.getContext('2d');if(!ctx)return;const theme=$('inmuMegaProfileTheme').value,pal=theme==='purple'?['#160d25','#573276','#f0d1ff','#d3a1ff']:theme==='gold'?['#211906','#76531d','#fff0a3','#edc65e']:['#081a0f','#2d6635','#ddff9d','#91e987'];const g=ctx.createLinearGradient(0,0,1000,560);g.addColorStop(0,pal[0]);g.addColorStop(.56,pal[1]);g.addColorStop(1,'#11101c');ctx.fillStyle=g;ctx.fillRect(0,0,1000,560);ctx.strokeStyle=pal[2];ctx.lineWidth=7;ctx.strokeRect(24,24,952,512);ctx.globalAlpha=.12;for(let i=0;i<35;i++){ctx.fillStyle=i%2?'#e3c4ff':pal[2];ctx.beginPath();ctx.arc((i*137)%1000,(i*83)%560,12+(i%5)*7,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;ctx.textAlign='left';ctx.fillStyle=pal[2];ctx.font='900 35px system-ui';ctx.fillText('INMU CHAT / OFFICIAL MEME CARD',62,100);ctx.textAlign='center';ctx.font='1000 180px system-ui';ctx.shadowColor=pal[3];ctx.shadowBlur=28;ctx.fillText('810',500,325);ctx.shadowBlur=0;ctx.font='900 40px system-ui';ctx.fillStyle='#fff';ctx.fillText(String($('inmuMegaProfileName').value||'名無し').slice(0,20),500,405);ctx.font='800 28px system-ui';ctx.fillStyle=pal[2];ctx.fillText(String($('inmuMegaProfileRank').value||'810の目撃者'),500,462);ctx.font='700 18px system-ui';ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillText('114514% MEME POWER  •  ORIGINAL ART',500,500)}
  ['inmuMegaProfileName','inmuMegaProfileRank','inmuMegaProfileTheme'].forEach(id=>$(id).addEventListener('input',renderProfile));$('inmuMegaProfileRender').addEventListener('click',renderProfile);$('inmuMegaProfileDownload').addEventListener('click',()=>{renderProfile();const canvas=$('inmuMegaProfileCanvas');if(!canvas.toBlob){const link=document.createElement('a');link.href=canvas.toDataURL('image/png');link.download='INMU_CHAT_profile_card.png';link.click();return}canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='INMU_CHAT_profile_card.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1200)},'image/png')});renderProfile();

  const poemA=['野獣見て','迫真の','語録飛ぶ','810の','深夜にも','便乗し'];const poemB=['数字を数えて','チャットを開き','お茶を飲んで','ネタを考え','音を重ねて','今日も笑って'];const poemC=['今日も平和','いいゾ〜これ','やりますねぇ','また明日','伝説になる','あくしろよ'];
  function rollPoem(){megaCurrentPoem=choose(poemA)+'\n'+choose(poemB)+'\n'+choose(poemC);setText('inmuMegaPoemResult',megaCurrentPoem)}$('inmuMegaPoemRoll').addEventListener('click',rollPoem);$('inmuMegaPoemInsert').addEventListener('click',()=>insert(megaCurrentPoem));

  const tagSets={all:['#INMU','#810','#114514','#1919','#野獣先輩','#迫真','#やりますねぇ'],classic:['#淫夢語録','#野獣先輩','#田所浩二','#KBTIT','#MUR','#TNOK'],music:['#音MAD','#迫真音MAD','#810BPM','#リズム研究','#電子音','#MAD制作'],number:['#114514','#810','#1919','#1145141919810','#810の日','#数字ネタ'],daily:['#今日も平和','#やりますねぇ','#いいゾ〜これ','#そうだよ便乗','#日常','#雑談']};
  function rollTags(){const k=$('inmuMegaTagKind').value,arr=(tagSets[k]||tagSets.all).slice();for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}megaCurrentTags=arr.slice(0,Math.min(6,arr.length)).join(' ');setText('inmuMegaTagResult',megaCurrentTags)}$('inmuMegaTagRoll').addEventListener('click',rollTags);$('inmuMegaTagInsert').addEventListener('click',()=>insert(megaCurrentTags));

  window.addEventListener('pagehide',()=>{if(memoryTimer)clearTimeout(memoryTimer);soundStop();if(megaAudio&&megaAudio.state!=='closed')megaAudio.close().catch(()=>{})});
  window.fmInmuMegaFestival={version:'7.14.4',modules:12,localOnly:true};
}


;/* INMU WORLD 2 / 7.14.5 — extra local activities, no network and no auto-posting */
function fmInitInmuWorld2(){
  'use strict';
  const root=document.getElementById('inmuWorld2');
  if(!root||root.dataset.ready==='1')return;
  root.dataset.ready='1';
  const $=id=>document.getElementById(id);
  const choose=a=>a[Math.floor(Math.random()*a.length)];
  const insert=t=>{if(typeof window.fmInmuInsert==='function'&&String(t||'').trim())window.fmInmuInsert(String(t))};
  const text=(id,value)=>{const el=$(id);if(el)el.textContent=String(value)};
  const copy=async value=>{const s=String(value||'');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(s);return true}}catch{}try{const el=document.createElement('textarea');el.value=s;el.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();return !!ok}catch{return false}};
  const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const STORE='foamia.inmu.world2.v1';
  const safeRead=()=>{try{const x=JSON.parse(localStorage.getItem(STORE)||'{}');return x&&typeof x==='object'?x:{}}catch{return {}}};
  const saved=safeRead();
  const state={day:typeof saved.day==='string'?saved.day:'',points:Number.isFinite(saved.points)?Math.max(0,Math.min(999999,saved.points)):0,done:Array.isArray(saved.done)?saved.done.filter(Number.isInteger):[],claimedDay:typeof saved.claimedDay==='string'?saved.claimedDay:'',collected:Array.isArray(saved.collected)?saved.collected.filter(x=>Number.isInteger(x)&&x>=0&&x<18):[],best:Number.isFinite(saved.best)?Math.max(0,Math.min(99999,saved.best)):0};
  function save(){try{localStorage.setItem(STORE,JSON.stringify(state));text('inmuW2SaveStatus','ON DEVICE')}catch{text('inmuW2SaveStatus','SESSION ONLY')}}
  function renderStatus(){text('inmuW2Power',state.points);text('inmuW2CollectionCount',state.collected.length+' / 18');text('inmuW2CollectionProgress',state.collected.length+' / 18 FOUND');const bar=$('inmuW2CollectionBar');if(bar)bar.style.width=(state.collected.length/18*100)+'%';text('inmuW2TapBest',state.best)}
  const missions=['語録カプセルを1つ開封する','定型文メーカーで文章を作る','8.10秒連打チャレンジに挑む','語録裁判で判決を出す','リズム工房で1回再生する','語録トーナメントに参加する','野獣速報を1本発行する','ビンゴで語録を1つ開ける','ラジオで語録を読み上げる','オリジナルポスターを作る','語録ブレンダーを使う','語録コレクションを確認する'];
  let missionIds=[];
  function sampleMissions(){const a=missions.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,4)}
  function renderMissions(){const box=$('inmuW2MissionList');if(!box)return;box.replaceChildren();missionIds.forEach((id,n)=>{const label=document.createElement('label');label.className='inmu-w2-mission'+(state.done.includes(n)?' done':'');const input=document.createElement('input');input.type='checkbox';input.checked=state.done.includes(n);input.dataset.mission=String(n);const span=document.createElement('span');span.textContent=missions[id];input.addEventListener('change',()=>{const k=n;if(input.checked&&!state.done.includes(k))state.done.push(k);if(!input.checked)state.done=state.done.filter(x=>x!==k);label.classList.toggle('done',input.checked);save();renderMissionProgress()});label.append(input,span);box.append(label)});renderMissionProgress()}
  function renderMissionProgress(){const count=state.done.length;text('inmuW2MissionProgress',count+' / 4 COMPLETE');const bar=$('inmuW2MissionBar');if(bar)bar.style.width=(count/4*100)+'%';const claim=$('inmuW2MissionClaim');if(claim){claim.disabled=count<4||state.claimedDay===state.day;claim.textContent=state.claimedDay===state.day?'本日の報酬受取済み':'報酬を受け取る'}}
  function resetDaily(force=false){const today=dayKey();if(force||state.day!==today){state.day=today;state.done=[];state.claimedDay='';missionIds=sampleMissions();save()}else{missionIds=Array.isArray(saved.missionIds)&&saved.day===today&&saved.missionIds.length===4?saved.missionIds:sampleMissions()}save();renderMissions()}
  // Persist the current mission selection in the same local-only object.
  const oldSave=save;
  function saveWithMissions(){try{localStorage.setItem(STORE,JSON.stringify({...state,missionIds})) ;text('inmuW2SaveStatus','ON DEVICE')}catch{text('inmuW2SaveStatus','SESSION ONLY')}}
  // Replace persistence calls after migration so daily selection survives reload.
  save=saveWithMissions;
  if(state.day!==dayKey()){state.day=dayKey();state.done=[];state.claimedDay='';missionIds=sampleMissions()}else{missionIds=Array.isArray(saved.missionIds)&&saved.missionIds.length===4?saved.missionIds:sampleMissions()}
  renderMissions();
  $('inmuW2MissionReroll').addEventListener('click',()=>{missionIds=sampleMissions();state.done=[];state.claimedDay='';save();renderMissions()});
  $('inmuW2MissionClaim').addEventListener('click',()=>{if(state.done.length<4||state.claimedDay===state.day)return;state.points=Math.min(999999,state.points+50);state.claimedDay=state.day;save();renderMissionProgress();renderStatus();text('inmuW2MissionProgress','4 / 4 COMPLETE — +50 MEME POWER')});

  // 18 original collectible quote/relic cards. Collection progress stays on this device.
  const relics=[['🟩','810の若葉','第一歩を踏み出した証'],['💜','114514の輝石','数字の力を宿す石'],['🟨','1919の黄金','レアな黄金称号'],['🎛️','音MAD研究員','リズムを愛する者'],['📡','迫真ニュース記者','速報を届けし者'],['🧪','語録錬金術師','言葉を混ぜる達人'],['🎲','豪運の便乗者','カプセルを引き当てた'],['🧠','記憶の番人','記録を集める者'],['🏆','810チャンピオン','堂々たる勝者'],['🕹️','ゲームセンター支配人','遊び場の主'],['📻','深夜ラジオDJ','夜を彩る声'],['🪧','迫真ポスター職人','看板を生み出す者'],['📜','三行詩人','ネタを詠む者'],['⚖️','語録裁判長','判定を下す者'],['🔊','電子音設計士','波形を操る者'],['🌟','伝説の目撃者','810年に一度の奇跡'],['👑','114514連合総長','圧倒的な存在感'],['♾️','INMU FOREVER','終わらない祭典']];
  let lastRelic='';
  function renderRelics(){const box=$('inmuW2CollectionList');if(!box)return;box.replaceChildren();relics.forEach((r,i)=>{const el=document.createElement('div');el.className='inmu-w2-collect-item';el.textContent=state.collected.includes(i)?r[0]+' '+r[1]:'🔒 未発見';el.title=state.collected.includes(i)?r[2]:'まだ見つかっていない';box.append(el)});renderStatus()}
  function openCapsule(){const remain=relics.map((_,i)=>i).filter(i=>!state.collected.includes(i));if(!remain.length){lastRelic='全18種コンプリート！ これは伝説ですよ！';text('inmuW2CapsuleResult','🏆 COMPLETE'+ '\n' +lastRelic);return}const id=choose(remain),r=relics[id];state.collected.push(id);state.points=Math.min(999999,state.points+10);lastRelic=`${r[0]} ${r[1]} — ${r[2]}`;text('inmuW2CapsuleResult',lastRelic);save();renderRelics()}
  $('inmuW2CapsuleOpen').addEventListener('click',openCapsule);$('inmuW2CollectionShow').addEventListener('click',()=>{renderRelics();const box=$('inmuW2CollectionList');if(box)box.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});renderRelics();

  // Eight-step x four-lane browser-local rhythm sequencer.
  const laneNames=['KICK','CLAP','BEEP','BASS'],freqs=[110,440,810,220],patterns=[[1,0,0,0,1,0,0,0],[0,0,1,0,0,0,1,0],[1,0,1,0,1,0,1,0],[0,1,0,1,0,1,0,1]],pattern=patterns.map(x=>x.slice());let rhythmTimer=0,rhythmStep=-1,rhythmAudio=null;
  function buildRhythm(){const grid=$('inmuW2StepGrid');grid.replaceChildren();laneNames.forEach((name,lane)=>{for(let step=0;step<8;step++){const btn=document.createElement('button');btn.type='button';btn.textContent=step+1;btn.title=name+' '+(step+1);btn.dataset.lane=lane;btn.dataset.step=step;btn.className=pattern[lane][step]?'active':'';btn.setAttribute('aria-pressed',pattern[lane][step]?'true':'false');btn.addEventListener('click',()=>{pattern[lane][step]^=1;btn.classList.toggle('active',!!pattern[lane][step]);btn.setAttribute('aria-pressed',pattern[lane][step]?'true':'false')});grid.append(btn)}})}
  function rhythmTone(lane,when){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{rhythmAudio=rhythmAudio||new AC();rhythmAudio.resume();const o=rhythmAudio.createOscillator(),g=rhythmAudio.createGain();o.type=lane===0?'sine':lane===1?'triangle':lane===2?'square':'sawtooth';o.frequency.setValueAtTime(freqs[lane],when);if(lane===0)o.frequency.exponentialRampToValueAtTime(48,when+.09);g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(.035,when+.008);g.gain.exponentialRampToValueAtTime(.0001,when+.12);o.connect(g);g.connect(rhythmAudio.destination);o.start(when);o.stop(when+.13)}catch{}}
  function stopRhythm(){if(rhythmTimer){clearInterval(rhythmTimer);rhythmTimer=0}document.querySelectorAll('#inmuW2StepGrid button').forEach(b=>b.classList.remove('playing'));rhythmStep=-1}window.addEventListener('inmu:stop-audio',stopRhythm);
  $('inmuW2Bpm').addEventListener('input',()=>text('inmuW2BpmValue',$('inmuW2Bpm').value));
  $('inmuW2RhythmPlay').addEventListener('click',()=>{stopRhythm();const AC=window.AudioContext||window.webkitAudioContext;if(!AC){text('inmuW2BpmValue','NO AUDIO');return}try{rhythmAudio=rhythmAudio||new AC();rhythmAudio.resume()}catch{return}const tick=()=>{rhythmStep=(rhythmStep+1)%8;document.querySelectorAll('#inmuW2StepGrid button').forEach(b=>b.classList.toggle('playing',Number(b.dataset.step)===rhythmStep));for(let lane=0;lane<4;lane++)if(pattern[lane][rhythmStep])rhythmTone(lane,rhythmAudio.currentTime)};tick();rhythmTimer=setInterval(tick,30000/Number($('inmuW2Bpm').value||114))});
  $('inmuW2RhythmStop').addEventListener('click',stopRhythm);$('inmuW2RhythmClear').addEventListener('click',()=>{stopRhythm();pattern.forEach(x=>x.fill(0));buildRhythm()});buildRhythm();

  // Poster maker: original 2D art only, no external or identifiable-person imagery.
  function drawPoster(){const c=$('inmuW2PosterCanvas'),ctx=c.getContext('2d');if(!ctx)return;const theme=$('inmuW2PosterTheme').value,pal=theme==='purple'?['#100b24','#54256d','#e7bdff','#c16eff']:theme==='gold'?['#241b07','#85601b','#ffeb9d','#e5ad33']:theme==='red'?['#26090e','#8d1729','#ffd5d8','#ff566d']:['#071b10','#247344','#e3ffad','#70e09b'];const g=ctx.createLinearGradient(0,0,1000,560);g.addColorStop(0,pal[0]);g.addColorStop(.62,pal[1]);g.addColorStop(1,'#080b0a');ctx.fillStyle=g;ctx.fillRect(0,0,1000,560);ctx.globalAlpha=.13;for(let i=0;i<24;i++){ctx.fillStyle=pal[2];ctx.beginPath();ctx.arc((i*173)%1000,(i*109)%560,14+(i%4)*10,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;ctx.strokeStyle=pal[2];ctx.lineWidth=9;ctx.strokeRect(24,24,952,512);ctx.fillStyle=pal[2];ctx.font='900 30px system-ui';ctx.textAlign='left';ctx.fillText('INMU CHAT / 810 BROADCAST',60,91);ctx.textAlign='center';ctx.shadowColor=pal[3];ctx.shadowBlur=24;ctx.font='1000 180px system-ui';ctx.fillText('810',500,300);ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.font='900 43px system-ui';const title=String($('inmuW2PosterTitle').value||'野獣速報').slice(0,30);ctx.fillText(title,500,390,880);ctx.fillStyle=pal[2];ctx.font='700 25px system-ui';ctx.fillText(String($('inmuW2PosterSub').value||'114514').slice(0,50),500,448,870);ctx.font='800 17px system-ui';ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillText('114514% MEME POWER • ORIGINAL GENERATED ART',500,492)}
  ['inmuW2PosterTitle','inmuW2PosterSub','inmuW2PosterTheme'].forEach(id=>$(id).addEventListener('input',drawPoster));$('inmuW2PosterRender').addEventListener('click',drawPoster);$('inmuW2PosterDownload').addEventListener('click',()=>{drawPoster();const c=$('inmuW2PosterCanvas');try{const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='INMU_CHAT_810_poster.png';a.click()}catch{text('inmuW2PosterRender','PNG保存に失敗しました')}});const w2PosterDetails=$('inmuW2PosterCanvas')?.closest('details');w2PosterDetails?.addEventListener('toggle',()=>{if(w2PosterDetails.open)requestAnimationFrame(drawPoster)},{once:true});

  // Chat macros: all text is plain text and only inserted after an explicit click.
  const macroSets={greeting:['入室しました！ 810！ 今日もよろしくお願いします！','お邪魔します。やりますねぇ！','こんばんは！ いいゾ〜これ！'],join:['そうだよ（便乗）\nわかる（便乗）\nやりますねぇ！','114514！ 810！ 1919！\nいいゾ〜これ！','便乗失礼します。これはいいゾ〜これ！'],news:['【野獣速報】810、またしても話題に。\n現場からは以上です。','【114514通信】本日のテンション、上限突破。\n続報を待て！'],music:['音MAD制作メンバー募集中！\nBPM・素材のアイデア歓迎。\n#音MAD #810BPM','迫真リズム研究会、始動！\n電子音のアイデアを募集中。'],thanks:['ありがとナス！ やりますねぇ！','助かりました！ いいゾ〜これ！'],bye:['それでは失礼します。810！ また会おう！','今日はここまで。あくしろよ（また来てね）！'],free:['【迫真】\nここに自由に編集して投稿できます。']};
  function setMacro(){const k=$('inmuW2MacroKind').value;if(k==='free'&&!$('inmuW2MacroText').value.trim())$('inmuW2MacroText').value=macroSets.free[0];else if(k!=='free')$('inmuW2MacroText').value=choose(macroSets[k]||macroSets.greeting)}
  $('inmuW2MacroKind').addEventListener('change',setMacro);$('inmuW2MacroRoll').addEventListener('click',setMacro);$('inmuW2MacroInsert').addEventListener('click',()=>insert($('inmuW2MacroText').value));$('inmuW2MacroCopy').addEventListener('click',async()=>{const ok=await copy($('inmuW2MacroText').value);$('inmuW2MacroCopy').textContent=ok?'コピー済み':'コピー不可'});setMacro();

  // Lightweight text-only quote court. It scores the entered string locally.
  const courtTerms=['やりますねぇ','いいゾ〜これ','そうだよ','あくしろよ','ありがとナス','114514','810','1919','野獣先輩','田所','KBTIT','イキスギィ','まずいですよ','あっ、そっかぁ'];let lastVerdict='';
  $('inmuW2CourtRun').addEventListener('click',()=>{const raw=String($('inmuW2CourtInput').value||'').slice(0,1000),norm=raw.normalize('NFKC').toLowerCase();const found=courtTerms.filter(t=>norm.includes(t.normalize('NFKC').toLowerCase()));const score=Math.min(114514,found.length*810+Math.floor(raw.length/5));const ruling=score>=5000?'【判決】伝説級。これは大先輩。':score>=1600?'【判決】迫真。やりますねぇ！':score>=500?'【判決】いいゾ〜これ！':score>0?'【判決】語録の気配あり。':'【判決】一般通過文章。平和でよろしい。';lastVerdict=ruling+'\n検出 '+found.length+'種類 / 迫真ポイント '+score+'\n'+(found.length?'検出語録：'+found.join('・'):'語録は見つかりませんでした');text('inmuW2CourtVerdict',lastVerdict)});$('inmuW2CourtInsert').addEventListener('click',()=>insert(lastVerdict));

  // 8.10-second tap race; high score is local-only.
  let tapActive=false,tapStart=0,tapCount=0,tapTimer=0,lastTapResult='';
  function endTap(){if(!tapActive)return;tapActive=false;if(tapTimer){clearInterval(tapTimer);tapTimer=0}const elapsed=Math.min(8.1,(performance.now()-tapStart)/1000);lastTapResult=`【8.10秒連打】${tapCount}回 / ${elapsed.toFixed(2)}秒`;if(tapCount>state.best){state.best=tapCount;save()}text('inmuW2TapTime','FINISH '+elapsed.toFixed(2)+'s');text('inmuW2TapCount',tapCount);text('inmuW2TapBest',state.best);$('inmuW2TapButton').disabled=true;$('inmuW2TapButton').textContent='RESULT '+tapCount+' HITS';renderStatus()}
  $('inmuW2TapStart').addEventListener('click',()=>{if(tapTimer)clearInterval(tapTimer);tapCount=0;tapStart=performance.now();tapActive=true;$('inmuW2TapButton').disabled=false;$('inmuW2TapButton').textContent='連打！ 810！';text('inmuW2TapCount','0');text('inmuW2TapTime','8.10s');tapTimer=setInterval(()=>{const left=Math.max(0,8.1-(performance.now()-tapStart)/1000);text('inmuW2TapTime',left.toFixed(2)+'s');if(left<=0)endTap()},40)});
  $('inmuW2TapButton').addEventListener('click',()=>{if(!tapActive)return;tapCount++;text('inmuW2TapCount',tapCount);if(tapCount>=114514)endTap()});$('inmuW2TapInsert').addEventListener('click',()=>insert(lastTapResult));

  // Three-by-three word bingo with local random draw.
  const bingoPool=['810','114514','1919','やりますねぇ','いいゾ〜これ','そうだよ','野獣先輩','ありがとナス','あくしろよ','音MAD','田所','KBTIT','便乗','迫真','イキスギィ'];let bingoItems=[],bingoDrawn=[],bingoLast='';
  function bingoWin(){const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];return lines.some(line=>line.every(i=>bingoDrawn.includes(bingoItems[i])))}
  function newBingo(){const pool=bingoPool.slice().sort(()=>Math.random()-.5);bingoItems=pool.slice(0,9);bingoDrawn=[];bingoLast='';renderBingo();text('inmuW2BingoStatus','新しいカードが完成！ 次の語録を引こう。');text('inmuW2BingoDrawn','NEXT: 810')}
  function renderBingo(){const box=$('inmuW2BingoGrid');box.replaceChildren();bingoItems.forEach((word,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent=word;btn.className=bingoDrawn.includes(word)?'hit':'';btn.disabled=true;box.append(btn)})}
  $('inmuW2BingoNew').addEventListener('click',newBingo);$('inmuW2BingoDraw').addEventListener('click',()=>{const remain=bingoItems.filter(x=>!bingoDrawn.includes(x));if(!remain.length){text('inmuW2BingoStatus','全マス開放！ これは完全勝利。');return}bingoLast=choose(remain);bingoDrawn.push(bingoLast);text('inmuW2BingoDrawn','DRAW: '+bingoLast);renderBingo();if(bingoWin()){text('inmuW2BingoStatus','BINGO！！ やりますねぇ！');state.points+=20;save();renderStatus()}else text('inmuW2BingoStatus',bingoItems.includes(bingoLast)?'カードにあった！ 開いたゾ。':'惜しい！ 次の語録を引こう。')});$('inmuW2BingoInsert').addEventListener('click',()=>insert('【810語録ビンゴ】'+(bingoLast||'まだ抽選なし')+' / '+bingoDrawn.length+'マス開放'));newBingo();

  // Fictional parody headlines. No real names, real events, or external sources.
  const newsBits={chat:['チャットルーム','INMU広場','深夜の雑談会'],music:['音MAD研究所','電子音工房','810 BPMスタジオ'],game:['迫真ゲーム大会','810スロット会場','語録ビンゴ会場'],snack:['購買部','謎の自販機前','810食堂']};const newsEvents=['で「やりますねぇ！」の声が響く','で810回目の拍手を記録','に謎の114514ポイントが出現','で「いいゾ〜これ！」が満場一致','に伝説のカプセルが到着','で1919秒の熱戦が発生'];let lastNews='';
  $('inmuW2NewsRoll').addEventListener('click',()=>{const k=$('inmuW2NewsKind').value,arr=k==='all'?Object.values(newsBits).flat():newsBits[k]||newsBits.chat;lastNews='【架空・ネタ速報】'+choose(arr)+choose(newsEvents)+'。現場からは以上です。';text('inmuW2NewsResult',lastNews)});$('inmuW2NewsInsert').addEventListener('click',()=>insert(lastNews));

  // User-operated TTS radio. Selection never speaks automatically.
  const radioLines=['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','ありがとナス！','あっ、そっかぁ','あくしろよ！','114514！ 810！ 1919！','これは…大ニュースですよ。','見とけよ見とけよ〜','今日はここまで。お疲れナス！','迫真のINMU CHATへようこそ！'];let radioIndex=0;
  function renderRadio(){text('inmuW2RadioTitle','INMU RADIO 810.0 / TRACK '+String(radioIndex+1).padStart(2,'0'));text('inmuW2RadioText',radioLines[radioIndex])}
  function speakRadio(){if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){text('inmuW2RadioText',radioLines[radioIndex]+'（TTS非対応）');return}try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(radioLines[radioIndex]);u.lang='ja-JP';u.rate=.92;u.pitch=1.08;window.speechSynthesis.speak(u)}catch{text('inmuW2RadioText','音声を再生できませんでした。')}}
  $('inmuW2RadioPrev').addEventListener('click',()=>{radioIndex=(radioIndex+radioLines.length-1)%radioLines.length;renderRadio()});$('inmuW2RadioNext').addEventListener('click',()=>{radioIndex=(radioIndex+1)%radioLines.length;renderRadio()});$('inmuW2RadioSpeak').addEventListener('click',speakRadio);$('inmuW2RadioStop').addEventListener('click',()=>{try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}});$('inmuW2RadioInsert').addEventListener('click',()=>insert(radioLines[radioIndex]));renderRadio();

  // Quote tournament: user choice, local tally only.
  const matchQuotes=['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','ありがとナス！','あくしろよ！','あっ、そっかぁ','イキスギィ！','まずいですよ！','野獣先輩！？','見とけよ見とけよ〜'];let matchA='',matchB='',matchChampion='',matchWins=0;
  function newMatch(){const pool=matchQuotes.filter(x=>x!==matchA&&x!==matchB);matchA=choose(pool);matchB=choose(pool.filter(x=>x!==matchA));text('inmuW2MatchA',matchA);text('inmuW2MatchB',matchB);text('inmuW2MatchStatus','好きな方を選択！ 勝者は次の対戦へ。')}
  function chooseMatch(winner){matchChampion=winner;matchWins++;state.points+=5;save();renderStatus();text('inmuW2MatchStatus','WINNER：'+winner+'\n勝ち抜き数 '+matchWins+'。やりますねぇ！');}
  $('inmuW2MatchA').addEventListener('click',()=>chooseMatch(matchA));$('inmuW2MatchB').addEventListener('click',()=>chooseMatch(matchB));$('inmuW2MatchNew').addEventListener('click',newMatch);$('inmuW2MatchReset').addEventListener('click',()=>{matchWins=0;matchChampion='';newMatch();text('inmuW2MatchStatus','トーナメントを初期化しました。')});$('inmuW2MatchInsert').addEventListener('click',()=>insert(matchChampion?'【語録トーナメント優勝】'+matchChampion:'まだ優勝語録は決まっていません。'));newMatch();

  // Mix-and-match generator with intensity selection.
  const blendA=['【迫真速報】','【野獣ニュース】','【810特報】','【114514通信】','【深夜テンション】'];const blendB=['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','ありがとナス！','あっ、そっかぁ'];const blendC=['810！','114514！','1919！','2525！','810年に一度！'];const blendD=['現場からは以上です。','続報を待て！','これは伝説ですよ。','あくしろよ！','やったぜ。'];let lastBlend='';
  $('inmuW2BlendRun').addEventListener('click',()=>{const level=$('inmuW2BlendLevel').value,n=level==='mild'?2:level==='max'?5:3,parts=[];for(let i=0;i<n;i++)parts.push(choose([choose(blendA)+' '+choose(blendB),choose(blendC)+' '+choose(blendD),choose(blendB)+' '+choose(blendC)]));lastBlend=parts.join('\n');text('inmuW2BlendResult',lastBlend)});$('inmuW2BlendInsert').addEventListener('click',()=>insert(lastBlend));

  renderStatus();
  window.fmInmuWorld2={version:'7.14.5',modules:12,localOnly:true,autoPost:false};
  window.addEventListener('pagehide',()=>{if(tapTimer)clearInterval(tapTimer);stopRhythm();try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{};try{if(rhythmAudio&&rhythmAudio.state!=='closed')rhythmAudio.close()}catch{}});
}

function fmInitInmuWorld3(){
  'use strict';
  const root=document.getElementById('inmuWorld3');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
  const $=id=>document.getElementById(id),choose=a=>a[Math.floor(Math.random()*a.length)],txt=(id,v)=>{const e=$(id);if(e)e.textContent=String(v??'')},val=id=>String($(id)?.value||''),insert=v=>{if(String(v||'').trim()&&typeof window.fmInmuInsert==='function')window.fmInmuInsert(String(v))};
  const STORE='foamia.inmu.world3.v1';let old={};try{old=JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch{}
  const state={points:Number.isFinite(old.points)?Math.max(0,Math.min(999999,old.points)):0,streak:Number.isFinite(old.streak)?Math.max(0,Math.min(9999,old.streak)):0,lastDay:typeof old.lastDay==='string'?old.lastDay:'',favorites:Array.isArray(old.favorites)?old.favorites.filter(x=>typeof x==='string').slice(0,50):[]};
  const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch{}}
  function award(n=1){state.points=Math.min(999999,state.points+n);save();render()}
  function render(){txt('inmuW3Points',state.points);txt('inmuW3Streak',state.streak+' DAY');txt('inmuW3FavCount',state.favorites.length+' WORDS');}
  const quotes=['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）','ありがとナス！','あくしろよ！','あっ、そっかぁ','イキスギィ！','まずいですよ！','見とけよ見とけよ〜','これは…勲章ですよ','810！','114514！','1919！','野獣先輩！？','オッスお願いしまーす','センセンシャル！','お前のことが好きだったんだよ！','申レN','こ↑こ↓','悔い改めて'];
  const dictionary=[['810','野獣・淫夢界隈で使われる数字ネタ。読み方や文脈は投稿者によって異なる'],['114514','語呂合わせとして使われる定番数字ネタ'],['1919','数字を使った語呂ネタ'],['やりますねぇ！','称賛・感心のリアクションとして使う定番フレーズ'],['いいゾ〜これ！','肯定や賛同のリアクション'],['そうだよ（便乗）','相手の発言に便乗するネタ表現'],['ありがとナス！','感謝を表す定番ネタ表現'],['あくしろよ！','急かすニュアンスの定番表現'],['あっ、そっかぁ','気づき・納得のリアクション'],['イキスギィ！','勢いのあるリアクション'],['田所','関連ネタで使われる呼び名'],['KBTIT','関連ネタで使われる略称'],['音MAD','音声・映像を編集して作るMAD作品'],['迫真','大げさな演出を表すネットスラング'],['野獣先輩','淫夢関連ミームの中心的な呼称'],['便乗','他人の発言や流れに乗ること']];
  $('i3DictRun').addEventListener('click',()=>{const q=val('i3DictQuery').normalize('NFKC').toLowerCase().trim();const hits=dictionary.filter(x=>!q||x.join(' ').normalize('NFKC').toLowerCase().includes(q));txt('i3DictOut',hits.length?hits.map(x=>'【'+x[0]+'】'+x[1]).join('\n'):'該当なし。別の表記でも検索してみよう。')});
  let dailyQuote='';$('i3DailyQuote').addEventListener('click',()=>{dailyQuote=choose(quotes);txt('i3DailyQuoteOut','本日の語録：'+dailyQuote+'\n今日もいいゾ〜これ！');award(1)});
  const quizPool=[['810','野獣・淫夢界隈で見かける数字ネタ','数字ネタ','料理名','地名','時刻'],['やりますねぇ！','称賛・感心のリアクション','怒り','別れ','謝罪','挨拶'],['そうだよ（便乗）','便乗・賛同のリアクション','拒否','質問','謝罪','別れ'],['音MAD','音声・映像編集の作品ジャンル','料理','旅行','スポーツ','天気']];let quizNow=null;
  $('i3QuizStart').addEventListener('click',()=>{quizNow=choose(quizPool);const opts=[quizNow[1],...quizNow.slice(2)].sort(()=>Math.random()-.5);txt('i3QuizQuestion','問題：'+quizNow[0]+' の説明として最も近いものは？');const box=$('i3QuizChoices');box.replaceChildren();opts.forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('click',()=>{const ok=o===quizNow[1];txt('i3QuizOut',ok?'正解！ やりますねぇ！ +5':'不正解。正解：'+quizNow[1]);if(ok)award(5)});box.append(b)});txt('i3QuizOut','選択肢を選んでね。')});
  $('i3NumRun').addEventListener('click',()=>{const n=val('i3NumInput').normalize('NFKC').replace(/[^0-9]/g,'');if(!n){txt('i3NumOut','数字を入力してね。');return}const map={'114514':'いいよ！来いよ！','1919':'数字ネタ','810':'野獣ネタ','2525':'ニコニコ系ネタ','893':'数字ネタ','5963':'語呂合わせネタ'};const re=/(114514|1919|810|2525|893|5963)/g;let out=[],last=0,m;while((m=re.exec(n))){if(m.index>last)out.push(n.slice(last,m.index)+' → 数字列');out.push(m[0]+' → '+map[m[0]]);last=re.lastIndex}if(last<n.length)out.push(n.slice(last)+' → 数字列');txt('i3NumOut',out.join('\n'));award(1)});
  function renderFav(){txt('i3FavOut',state.favorites.length?state.favorites.map((x,i)=>(i+1)+'. '+x).join('\n'):'まだ保存されていません。')}
  $('i3FavAdd').addEventListener('click',()=>{const x=val('i3FavInput').trim();if(!x){txt('i3FavOut','語録を入力してください。');return}if(state.favorites.includes(x)){txt('i3FavOut','すでに保存されています。');return}if(state.favorites.length>=50){txt('i3FavOut','保存上限50件です。');return}state.favorites.push(x);save();render();renderFav();$('i3FavInput').value='';award(1)});$('i3FavShow').addEventListener('click',renderFav);
  const wheel={all:quotes.concat(['810BPM','音MAD研究員','迫真の便乗','野獣ニュース']),quote:quotes,number:['810','114514','1919','2525','893','5963'],music:['音MAD','810BPM','迫真リズム','電子音工房','音圧注意']};let wheelLast='';$('i3WheelRun').addEventListener('click',()=>{wheelLast=choose(wheel[val('i3WheelKind')]||wheel.all);txt('i3WheelOut','＼ '+wheelLast+' ／');award(1)});
  const captions={all:['【速報】810、ついに動く','その時、114514の風が吹いた','やりますねぇ！と全員がうなずいた','この展開、いいゾ〜これ！'],music:['BPM810、鼓膜に迫真','音圧が114514%に到達','その1フレーズ、無限ループ確定'],chat:['入室した瞬間、810が見えた','全員集合！ そうだよ（便乗）','チャット欄が迫真の熱気'],snack:['810食堂、本日も営業中','ありがとナス味、新発売（架空）','本日のおすすめ：114514定食（架空）']};let captionLast='';$('i3CaptionRun').addEventListener('click',()=>{const k=val('i3CaptionKind');captionLast=choose(captions[k]||captions.all);txt('i3CaptionOut',captionLast);award(1)});$('i3CaptionInsert').addEventListener('click',()=>insert(captionLast));
  const aas={810:'( ＾ω＾) ＜ 810！\n /|  |\\\n  / \\',yaju:'┏(｀Д´)┛\n 迫真のポーズ\n 114514%',radio:'♪ ┌(・。・)┘♪\n INMU RADIO 810.0\n いいゾ〜これ！',banner:'╔══════════════╗\n║  INMU CHAT 810  ║\n║    114514%      ║\n╚══════════════╝'};let aaLast='';$('i3AaRun').addEventListener('click',()=>{aaLast=aas[val('i3AaKind')]||aas['810'];txt('i3AaOut',aaLast)});$('i3AaInsert').addEventListener('click',()=>insert(aaLast));
  let bubbleLast='';$('i3BubbleRun').addEventListener('click',()=>{const t=val('i3BubbleInput').trim()||'やりますねぇ！';bubbleLast='╭'+('─'.repeat(Math.min(18,Math.max(4,t.length+2))))+'╮\n│ '+t+' │\n╰'+('─'.repeat(Math.min(18,Math.max(4,t.length+2))))+'╯';txt('i3BubbleOut',bubbleLast)});$('i3BubbleInsert').addEventListener('click',()=>insert(bubbleLast));
  let adLast='';$('i3AdRun').addEventListener('click',()=>{const p=val('i3AdItem').trim()||'810エナジー';adLast='【架空CM】'+p+'\n飲めば気分は114514%。\n※架空の商品です。実在の効果・商品とは無関係です。';txt('i3AdOut',adLast)});$('i3AdInsert').addEventListener('click',()=>insert(adLast));
  const names={number:['114514の観測者','810の守護者','1919研究員'],music:['音MAD職人見習い','810BPM DJ','迫真ミキサー係'],food:['810食堂の常連','ありがとナス係','タドコロ購買部員'],all:['一般通過114514','野獣ニュース記者','迫真の便乗者','音MAD研究員','810の目撃者','深夜ラジオDJ']};let nameLast='';$('i3NameRun').addEventListener('click',()=>{nameLast=choose(names[val('i3NameTone')]||names.all);txt('i3NameOut',nameLast);award(1)});$('i3NameInsert').addEventListener('click',()=>insert(nameLast));
  function drawPoster(){const c=$('i3PosterCanvas'),ctx=c.getContext('2d');if(!ctx)return;const theme=val('i3PosterColor'),p=theme==='purple'?['#21102f','#8e39b9','#edceff']:theme==='gold'?['#33230b','#c28a1d','#fff0ab']:['#102817','#4b9b48','#d9ff9a'];const g=ctx.createLinearGradient(0,0,720,420);g.addColorStop(0,p[0]);g.addColorStop(1,'#090d0b');ctx.fillStyle=g;ctx.fillRect(0,0,720,420);ctx.strokeStyle=p[2];ctx.lineWidth=7;ctx.strokeRect(18,18,684,384);ctx.fillStyle=p[2];ctx.font='900 26px system-ui';ctx.fillText('INMU CHAT / 810 BROADCAST',40,70);ctx.textAlign='center';ctx.shadowColor=p[1];ctx.shadowBlur=22;ctx.font='1000 142px system-ui';ctx.fillText('810',360,225);ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.font='900 34px system-ui';ctx.fillText(val('i3PosterTitle').slice(0,28)||'野獣速報',360,300,640);ctx.fillStyle=p[2];ctx.font='800 19px system-ui';ctx.fillText('114514% MEME POWER • ORIGINAL ART',360,350);ctx.textAlign='left'}
  $('i3PosterDraw').addEventListener('click',drawPoster);['i3PosterTitle','i3PosterColor'].forEach(id=>$(id).addEventListener('input',drawPoster));$('i3PosterSave').addEventListener('click',()=>{drawPoster();try{const a=document.createElement('a');a.href=$('i3PosterCanvas').toDataURL('image/png');a.download='INMU_CHAT_WORLD3.png';a.click();award(2)}catch{txt('i3PosterTitle','PNG保存に失敗')}});const i3PosterDetails=$('i3PosterCanvas')?.closest('details');i3PosterDetails?.addEventListener('toggle',()=>{if(i3PosterDetails.open)requestAnimationFrame(drawPoster)},{once:true});
  // 13 High-low
  let highCurrent=810;function highReset(){highCurrent=1+Math.floor(Math.random()*810);txt('i3HighNum',highCurrent);txt('i3HighOut','HIGHかLOWを予想！')}$('i3HighReset').addEventListener('click',highReset);function highGuess(dir){const next=1+Math.floor(Math.random()*810),ok=dir==='high'?next>=highCurrent:next<=highCurrent;txt('i3HighOut',(ok?'的中！ +3 MEME POWER':'惜しい！')+' 次の数字：'+next);highCurrent=next;txt('i3HighNum',highCurrent);if(ok)award(3)}$('i3HighHigher').addEventListener('click',()=>highGuess('high'));$('i3HighLower').addEventListener('click',()=>highGuess('low'));highReset();
  let rpsScore=0;root.querySelectorAll('[data-i3-rps]').forEach(b=>b.addEventListener('click',()=>{const opts=['グー','チョキ','パー'],me=b.dataset.i3Rps,op=choose(opts),win=me===op?'あいこ':(me==='グー'&&op==='チョキ'||me==='チョキ'&&op==='パー'||me==='パー'&&op==='グー')?'勝利！ +2':'敗北！';if(win.startsWith('勝利')){rpsScore++;award(2)}txt('i3RpsOut','あなた：'+me+' / CPU：'+op+'\n'+win+'\n勝利数 '+rpsScore)}));
  let secret=1+Math.floor(Math.random()*810),guessTries=0;$('i3GuessRun').addEventListener('click',()=>{const n=Number(val('i3GuessInput'));if(!Number.isInteger(n)||n<1||n>810){txt('i3GuessOut','1〜810の整数を入力');return}guessTries++;if(n===secret){txt('i3GuessOut','正解！ '+guessTries+'回で的中。やりますねぇ！');award(10);secret=1+Math.floor(Math.random()*810);guessTries=0}else txt('i3GuessOut',(n<secret?'もっと大きい！':'もっと小さい！')+' / '+guessTries+'回目')});
  let memorySeq=[],memoryHideTimer=0;$('i3MemoryStart').addEventListener('click',()=>{if(memoryHideTimer)clearTimeout(memoryHideTimer);memorySeq=Array.from({length:5},()=>1+Math.floor(Math.random()*4));txt('i3MemoryOut','覚えてね：'+memorySeq.join(' → '));$('i3MemoryInput').value='';memoryHideTimer=setTimeout(()=>txt('i3MemoryOut','順番を入力してみよう！'),2400)});$('i3MemoryCheck').addEventListener('click',()=>{const a=val('i3MemoryInput').replace(/[^1-4]/g,'');const ok=memorySeq.length&&a===memorySeq.join('');txt('i3MemoryOut',ok?'完全記憶！ +8':'不正解。正解は '+memorySeq.join(''));if(ok)award(8)});
  let scrambleAnswer='';$('i3ScrambleStart').addEventListener('click',()=>{scrambleAnswer=choose(['やりますねぇ','いいゾ〜これ','ありがとナス','そうだよ','あくしろよ','イキスギィ']);const a=Array.from(scrambleAnswer);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.join('')===scrambleAnswer)a.push(a.shift());txt('i3ScrambleOut','並び替え：'+a.join(''));$('i3ScrambleInput').value=''});$('i3ScrambleCheck').addEventListener('click',()=>{const ok=val('i3ScrambleInput').replace(/\s/g,'')===scrambleAnswer;txt('i3ScrambleOut',ok?'正解！ +8':'もう一度！ ヒント：'+scrambleAnswer.length+'文字');if(ok)award(8)});
  const bonusPool=[['「ありがとナス！」に近い反応は？','感謝','怒り','拒否','質問'],['810はどのカテゴリ？','数字ネタ','音楽形式','地名','料理'],['音MADに近い説明は？','音声・映像の編集作品','天気予報','料理動画','旅行記']];let bonusNow=null;$('i3BonusStart').addEventListener('click',()=>{bonusNow=choose(bonusPool);txt('i3BonusQ',bonusNow[0]);const box=$('i3BonusChoices');box.replaceChildren();bonusNow.slice(1).sort(()=>Math.random()-.5).forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('click',()=>{const ok=o===bonusNow[1];txt('i3BonusOut',ok?'正解！ +6':'不正解。正解：'+bonusNow[1]);if(ok)award(6)});box.append(b)});txt('i3BonusOut','回答を選択')});
  $('i3DiceRun').addEventListener('click',()=>{const n=1+Math.floor(Math.random()*6);txt('i3DiceOut','🎲 '+n+'！ '+(n===6?'完全勝利！':n===1?'これは…':'やりますねぇ！'));award(n)});$('i3CoinRun').addEventListener('click',()=>{const x=Math.random()<.5?'表':'裏';txt('i3CoinOut','🪙 '+x+'！ '+(x==='表'?'やったぜ。':'次があるゾ。'));award(1)});
  $('i3NameWheelRun').addEventListener('click',()=>{const a=val('i3WheelNames').split(/[\n,、]/).map(x=>x.trim()).filter(Boolean).slice(0,50);txt('i3NameWheelOut',a.length?'選ばれたのは… '+choose(a):'候補を1つ以上入力してください。');if(a.length)award(2)});
  const slots=['8','1','0','114','野','獣','810'];$('i3SlotRun').addEventListener('click',()=>{const a=[choose(slots),choose(slots),choose(slots)];const same=a.every(x=>x===a[0]);txt('i3SlotOut','[ '+a.join(' ] [ ')+' ]\n'+(same?'777級！ 大当たり +20':a.filter(x=>x==='8'||x==='1'||x==='0').length>=2?'惜しい！ 810チャンス':'また挑戦！'));if(same)award(20)});
  const challenges=['810にまつわる架空CMを考える','好きな語録を3つ選んで短文にする','音MADの架空タイトルを考える','114514文字ではなく114514%の熱量で挨拶','平和な810食堂のメニューを作る','今日のチャットを3行で実況する'];let challengeLast='';$('i3ChallengeRun').addEventListener('click',()=>{challengeLast='【本日のお題】'+choose(challenges);txt('i3ChallengeOut',challengeLast);award(1)});$('i3ChallengeInsert').addEventListener('click',()=>insert(challengeLast));
  const today=day();if(state.lastDay!==today){const prev=new Date(Date.now()-86400000);const prevKey=prev.getFullYear()+'-'+String(prev.getMonth()+1).padStart(2,'0')+'-'+String(prev.getDate()).padStart(2,'0');state.streak=state.lastDay===prevKey?state.streak+1:0;state.lastDay='';save()}$('i3StampRun').addEventListener('click',()=>{if(state.lastDay===today){txt('i3StampOut','本日のスタンプは取得済み！ 連続 '+state.streak+' 日');return}state.lastDay=today;state.streak=Math.max(1,state.streak+1);save();award(10);txt('i3StampOut','出席確認！ +10 MEME POWER / '+state.streak+'日連続');});
  const topics=['好きな音MADの架空タイトルは？','810食堂に追加したいメニューは？','一番好きな語録を1つ挙げるなら？','INMU CHATに新しい称号を作るなら？','114514年後のチャットはどうなっている？','今日のテンションを数字で表すと？'];let topicLast='';$('i3TopicRun').addEventListener('click',()=>{topicLast='【雑談のお題】'+choose(topics);txt('i3TopicOut',topicLast)});$('i3TopicInsert').addEventListener('click',()=>insert(topicLast));
  const debates=['810BPMと114514BPM、作業用に向いているのは？','語録辞典は短文派？ 詳細解説派？','チャットの挨拶は定型文派？ 自由文派？','音MADの魅力はリズム？ 編集？ アイデア？','架空の810食堂、朝定食に必要なものは？'];let debateLast='';$('i3DebateRun').addEventListener('click',()=>{debateLast='【平和なネタ議題】'+choose(debates)+'\n※相手を尊重して楽しく議論しよう。';txt('i3DebateOut',debateLast)});$('i3DebateInsert').addEventListener('click',()=>insert(debateLast));
  let pollLast='';$('i3PollBuild').addEventListener('click',()=>{const q=val('i3PollTitle').trim(),opts=val('i3PollOptions').split(/\n/).map(x=>x.trim()).filter(Boolean).slice(0,8);if(!q||opts.length<2){txt('i3PollOut','質問と選択肢を2つ以上入力してください。');return}pollLast='【投票案】'+q+'\n'+opts.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n※チャットの投票機能で作成してください。';txt('i3PollOut',pollLast)});$('i3PollInsert').addEventListener('click',()=>insert(pollLast));
  let eventLast='';$('i3EventBuild').addEventListener('click',()=>{const n=val('i3EventName').trim()||'第810回語録祭',p=val('i3EventPlace').trim()||'INMU CHAT';eventLast='【イベント告知】'+n+'\n会場：'+p+'\n参加自由！ 無理なく楽しく盛り上がろう。\n#INMU #810 #114514';txt('i3EventOut',eventLast)});$('i3EventInsert').addEventListener('click',()=>insert(eventLast));
  const ice=['最近作った・見つけた面白いものは？','今日の気分を語録1つで表すなら？','好きな音楽ジャンルは？','架空の810記念日を作るなら？','今チャットで話したい話題は？'];let iceLast='';$('i3IceRun').addEventListener('click',()=>{iceLast='【はじめまして】'+choose(ice);txt('i3IceOut',iceLast)});$('i3IceInsert').addEventListener('click',()=>insert(iceLast));
  let formatLast='';$('i3FormatRun').addEventListener('click',()=>{const t=val('i3FormatInput').trim();if(!t){txt('i3FormatOut','文章を入力してください。');return}const k=val('i3FormatKind'),prefix=k==='alert'?'【緊急・野獣速報】':k==='radio'?'【INMU RADIO 810.0】':k==='poster'?'╔══ INMU CHAT 810 ══╗\n': '【平和なお知らせ】';formatLast=prefix+'\n'+t+(k==='poster'?'\n╚════════════════╝':k==='radio'?'\nそれでは、また次の放送で！':'');txt('i3FormatOut',formatLast)});$('i3FormatInsert').addEventListener('click',()=>insert(formatLast));
  // Audio is synthesized on demand; no recordings or autoplay.
  let audio=null,beatTimer=0;function tone(freq,duration=.11){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{audio=audio||new AC();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type='square';o.frequency.value=Math.max(70,Math.min(2400,freq));g.gain.setValueAtTime(.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.035,audio.currentTime+.006);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration+.01)}catch{}}
  root.querySelectorAll('[data-i3-tone]').forEach(b=>b.addEventListener('click',()=>tone(Number(b.dataset.i3Tone),.13)));
  $('i3Bpm').addEventListener('input',()=>txt('i3BpmValue',val('i3Bpm')));function stopBeat(){if(beatTimer){clearInterval(beatTimer);beatTimer=0}txt('i3BeatOut','停止しました。')}window.addEventListener('inmu:stop-audio',stopBeat);$('i3BeatStop').addEventListener('click',stopBeat);$('i3BeatPlay').addEventListener('click',()=>{stopBeat();const bpm=Number(val('i3Bpm'))||114,step=60000/bpm/2;let n=0;txt('i3BeatOut','再生中：'+bpm+' BPM');tone(110,.1);beatTimer=setInterval(()=>{n++;tone([110,440,810,220][n%4],.09);if(n>=7)stopBeat()},step)});
  $('i3TtsSpeak').addEventListener('click',()=>{if(!('speechSynthesis'in window)){txt('i3TtsText','この端末は音声合成に対応していません。');return}try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(val('i3TtsText').slice(0,180));u.lang='ja-JP';u.rate=Number(val('i3TtsRate'))||.9;u.pitch=Number(val('i3TtsPitch'))||1.1;window.speechSynthesis.speak(u)}catch{}});$('i3TtsStop').addEventListener('click',()=>{try{window.speechSynthesis.cancel()}catch{}});
  $('i3AnalyzeRun').addEventListener('click',()=>{const t=val('i3AnalyzeInput'),norm=t.normalize('NFKC').toLowerCase(),hits=quotes.filter(q=>norm.includes(q.normalize('NFKC').toLowerCase()));const nums=(t.match(/\d+/g)||[]);txt('i3AnalyzeOut','文字数：'+t.length+'\n語録検出：'+hits.length+'種類'+(hits.length?'（'+hits.join('・')+'）':'')+'\n数字：'+(nums.join(' / ')||'なし')+'\n810出現：'+(norm.match(/810/g)||[]).length+'回');award(1)});
  const typingSamples=['やりますねぇ！ 810！ 114514！','いいゾ〜これ！ 今日も平和なINMU CHAT！','迫真の音MAD研究所、ただいま開室中！'];let typingStart=0,typingPrompt='';$('i3TypingStart').addEventListener('click',()=>{typingPrompt=choose(typingSamples);txt('i3TypingPrompt',typingPrompt);$('i3TypingInput').value='';typingStart=performance.now();});$('i3TypingCheck').addEventListener('click',()=>{if(!typingStart||!typingPrompt){txt('i3TypingOut','先にスタートしてください。');return}const v=val('i3TypingInput'),sec=Math.max(.1,(performance.now()-typingStart)/1000),correct=[...v].filter((c,i)=>c===typingPrompt[i]).length,wpm=Math.round(correct/5/(sec/60));txt('i3TypingOut','一致 '+correct+'/'+typingPrompt.length+'文字\n速度 '+wpm+' WPM（参考値）');if(v===typingPrompt)award(10);typingStart=0});
  const mixEnd={classic:['やりますねぇ！','いいゾ〜これ！','そうだよ（便乗）'],news:['速報！','現場からは以上です。','続報を待て！'],music:['810BPMで再生開始！','音圧注意！','迫真リミックス！'],dramatic:['伝説が始まった…','114514年に一度の奇跡！','ここが運命の分岐点！']};let mixLast='';$('i3MixRun').addEventListener('click',()=>{const t=val('i3MixInput').trim()||'今日も平和',k=val('i3MixStyle'),prefix=choose(['【迫真】','【810速報】','【114514通信】']);mixLast=prefix+' '+t+'\n'+choose(mixEnd[k]||mixEnd.classic);txt('i3MixOut',mixLast);award(1)});$('i3MixInsert').addEventListener('click',()=>insert(mixLast));
  function cleanup(){stopBeat();try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{};try{if(audio&&audio.state!=='closed')audio.close()}catch{}}
  render();renderFav();if(state.lastDay===today)txt('i3StampOut','本日のスタンプ取得済み。連続 '+state.streak+' 日');window.fmInmuWorld3={version:'7.14.9',features:36,localOnly:true,autoPost:false};window.addEventListener('pagehide',cleanup,{once:true});
}

window.__FOAMIA_BOOTED__=!0;
if(document.documentElement.dataset.foamiaAiStandalone==="true"){
  try{window.__fmBootUI&&window.__fmBootUI.complete()}catch{}
  try{const retry=a("retryInit");if(retry)retry.hidden=true}catch{}
}else{
  try{window.__fmBootUI&&window.__fmBootUI.setStage(58,T_("boot_connect_start"))}catch{}
  isFor314Room_()&&F314.syncRoom(!0);
  Da().then(()=>{isFor314Room_()&&"chat"===ie&&F314.syncRoom(!0)});
}
})();

/* INMU CONTROL DECK 7.14.9
 * Local UX controller: favorites, recent, search, profile, XP, daily check-in, missions and backup.
 * No RPC/network access. User-triggered posting only. Event delegation keeps listener count low.
 */
function fmInitInmuControlDeck(){
  'use strict';
  const root=document.getElementById('inmuRoomBanner');
  const deck=document.getElementById('inmuControlDeck');
  if(!root||!deck||deck.dataset.ready==='1')return;
  deck.dataset.ready='1';
  const $=id=>document.getElementById(id);
  const text=(el,value)=>{if(el)el.textContent=String(value??'')};
  const normalize=value=>String(value||'').normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/[\s\u3000]+/g,'').trim();
  const STORE='foamia.inmu.ui.v2',OLD_STORE='foamia.inmu.ui.v1';
  const AVATARS=new Set(['🐗','👻','🎭','🧪','🛸','🍆']);
  const dateKey=()=>{try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date())}catch{return new Date().toISOString().slice(0,10)}};
  const parseJson=(raw,fallback)=>{try{return raw?JSON.parse(raw):fallback}catch{return fallback}};
  const readStorage=key=>{try{return localStorage.getItem(key)}catch{return null}};
  const old=parseJson(readStorage(STORE),null)||parseJson(readStorage(OLD_STORE),{});
  const initial={
    favorites:Array.isArray(old.favorites)?old.favorites.filter(x=>typeof x==='string'&&x.length<=200).slice(0,100):[],
    recent:Array.isArray(old.recent)?old.recent.filter(x=>typeof x==='string'&&x.length<=200).slice(0,5):[],
    compact:old.compact===true,focus:old.focus===true,
    nickname:typeof old.nickname==='string'?old.nickname.replace(/[\r\n\t\u0000-\u001f]/g,' ').trim().slice(0,18)||'名無しの野獣':'名無しの野獣',
    avatar:AVATARS.has(old.avatar)?old.avatar:'🐗',xp:Number.isFinite(old.xp)?Math.max(0,Math.min(1000000,Math.floor(old.xp))):0,
    streak:Number.isFinite(old.streak)?Math.max(0,Math.min(9999,old.streak)):0,
    lastCheckin:typeof old.lastCheckin==='string'?old.lastCheckin:'',
    today:typeof old.today==='string'?old.today:'',todayOpened:Array.isArray(old.todayOpened)?old.todayOpened.filter(x=>typeof x==='string'&&x.length<=200).slice(0,100):[],
    questClaimDay:typeof old.questClaimDay==='string'?old.questClaimDay:'',discovered:Array.isArray(old.discovered)?old.discovered.filter(x=>typeof x==='string'&&x.length<=200).slice(0,250):[]
  };
  const state=initial;
  const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(state))}catch{ text($('inmuProfileStatus'),'このブラウザーでは端末内保存を利用できません。') }};
  const panels=[...root.querySelectorAll('[data-inmu-panel]')];
  const selectors=['.inmu-arcade-grid .inmu-arcade-card','.inmu-festival-grid .inmu-festival-card','.inmu-mega-zone .inmu-festival-card','#inmuWorld2 .inmu-world2-card','#inmuWorld3 .inmu-world3-tool','#inmuWorld4 .inmu-world3-tool'];
  const cards=[...new Set(selectors.flatMap(selector=>[...root.querySelectorAll(selector)]))];
  const viewOf=card=>card.closest('#inmuWorld4')?'world4':card.closest('#inmuWorld3')?'world3':card.closest('#inmuWorld2')?'world2':card.closest('.inmu-mega-zone')?'mega':card.closest('.inmu-festival-grid')?'festival':'arcade';
  const categoryOf=label=>{
    if(/スニペット|絵文字|デコレーター|送信前チェッカー|集中タイマー|カウントダウン|実績バッジ|XP推移|下書きボックス|TODO|電卓|習慣トラッカー/.test(label))return 'utility';
    if(/語録|辞典|翻訳|解析|裁判|数字解読|検定|ことば|用語/.test(label))return 'words';
    if(/ゲーム|ビンゴ|スロット|じゃんけん|連打|タイピング|ハイ＆ロー|記憶|推理|サイコロ|コイン|ルーレット|神経衰弱|お題|チャレンジ/.test(label))return 'games';
    if(/メーカー|工房|ポスター|カード|アート|AA|装飾|川柳|ミキサー|タグ|吹き出し|キャプション|CM|錬成/.test(label))return 'create';
    if(/交流|投票|イベント|チャット|ミッション|称号|アイス|マクロ|会見|話題|プロフィール|定型文|自己紹介/.test(label))return 'community';
    if(/音響|音MAD|サウンド|ビート|TTS|ラジオ|音声|音楽|ボイス/.test(label))return 'audio';
    return 'other';
  };
  const modules=cards.map((card,index)=>{
    const titleEl=card.querySelector('summary b')||card.querySelector('h4')||card.querySelector('.inmu-card-heading b');
    const descEl=card.querySelector('summary small')||card.querySelector('p')||card.querySelector('.inmu-card-heading span');
    const title=String(titleEl?.textContent||('INMU TOOL '+(index+1))).trim();
    const desc=String(descEl?.textContent||'').trim();
    const view=viewOf(card),key=view+'|'+normalize(title),category=categoryOf(title+' '+desc);
    card.dataset.inmuUiKey=key;card.dataset.inmuUiView=view;card.dataset.inmuUiCategory=category;card.dataset.inmuUiTitle=title;card.dataset.inmuUiDesc=desc;
    const star=document.createElement('button');star.type='button';star.className='inmu-tool-star';star.dataset.inmuFavoriteKey=key;star.setAttribute('aria-label',title+'をお気に入りに追加');star.setAttribute('aria-pressed',state.favorites.includes(key)?'true':'false');star.textContent=state.favorites.includes(key)?'★':'☆';card.append(star);
    return {card,key,title,desc,view,category};
  });
  const moduleByKey=new Map(modules.map(module=>[module.key,module]));
  const moduleByCard=new Map(modules.map(module=>[module.card,module]));
  const initiallyOpenDetails=new Set([...root.querySelectorAll('details[open]')]);
  let activeView='arcade',activeFilter='all',favoriteOnly=false,query='',renderFrame=0,searchTimer=0,lastRendered=[];
  const rankFor=xp=>{const ranks=[['見習い野獣',0],['野獣見習い',100],['語録研究員',300],['迫真の住人',700],['810マスター',1400],['114514レジェンド',2500],['伝説の大先輩',5000]];let r=ranks[0];for(const item of ranks)if(xp>=item[1])r=item;return {name:r[0],floor:r[1],next:ranks.find(item=>item[1]>xp)?.[1]||null,level:ranks.indexOf(r)+1}};
  function persistDaily(){const today=dateKey();if(state.today!==today){state.today=today;state.todayOpened=[];save()}}
  function award(points){state.xp=Math.min(1000000,state.xp+Math.max(0,Math.floor(points)));save();updateProfile()}
  function updateProfile(){
    persistDaily();const rank=rankFor(state.xp),span=rank.next?rank.next-rank.floor:1,progress=rank.next?Math.max(0,Math.min(100,(state.xp-rank.floor)/span*100)):100;
    text($('inmuProfileName'),state.nickname);text($('inmuProfileAvatar'),state.avatar);text($('inmuProfileRank'),rank.name+' / Lv.'+rank.level);text($('inmuProfileXp'),state.xp.toLocaleString('ja-JP')+' XP');text($('inmuProfileNext'),rank.next?'次のランクまで '+Math.max(0,rank.next-state.xp)+' XP':'最高ランク到達！');
    const fill=$('inmuProfileXpFill');if(fill)fill.style.width=progress+'%';const bar=fill?.parentElement;if(bar)bar.setAttribute('aria-valuenow',String(Math.round(progress)));
    text($('inmuProfileToday'),state.todayOpened.length+' / 3');text($('inmuProfileStreak'),state.streak+'日');text($('inmuProfileDiscovered'),state.discovered.length+'件');
    const checkin=$('inmuDailyCheckin');if(checkin){const done=state.lastCheckin===dateKey();checkin.disabled=done;checkin.textContent=done?'本日ログイン済み ✓':'810ログイン +10 XP'}
    const claim=$('inmuQuestClaim');if(claim){const available=state.todayOpened.length>=3&&state.questClaimDay!==dateKey();claim.disabled=!available;claim.textContent=state.questClaimDay===dateKey()?'探索報酬受取済み ✓':available?'探索報酬を受け取る +25 XP':'探索ミッション '+state.todayOpened.length+'/3'}
    const nameInput=$('inmuProfileNameInput');if(nameInput&&document.activeElement!==nameInput&&nameInput.value!==state.nickname)nameInput.value=state.nickname;
    const avatarInput=$('inmuProfileAvatarSelect');if(avatarInput&&avatarInput.value!==state.avatar)avatarInput.value=state.avatar;
  }
  function visibleModules(){const q=normalize(query),favs=new Set(state.favorites);return modules.filter(module=>{const haystack=normalize(module.title+' '+module.desc+' '+module.category);return (!q||haystack.includes(q))&&(activeFilter==='all'||module.category===activeFilter)&&(!favoriteOnly||favs.has(module.key))})}
  function renderShortcuts(target,keys,empty){if(!target)return;target.replaceChildren();let count=0;const seen=new Set();for(const key of keys){const module=moduleByKey.get(key);if(!module||seen.has(key))continue;seen.add(key);const button=document.createElement('button');button.type='button';button.textContent=module.title;button.title=module.title;button.dataset.inmuLaunchKey=key;target.append(button);if(++count>=5)break}if(!count){const span=document.createElement('span');span.textContent=empty;target.append(span)}}
  function updateFavoriteButtons(){const favs=new Set(state.favorites);for(const module of modules){const button=module.card.querySelector('[data-inmu-favorite-key]');if(!button)continue;const on=favs.has(module.key);button.textContent=on?'★':'☆';button.setAttribute('aria-pressed',on?'true':'false');button.setAttribute('aria-label',module.title+(on?'をお気に入りから削除':'をお気に入りに追加'))}}
  function renderSearchResults(list){const box=$('inmuDeckSearchResults');if(!box)return;box.replaceChildren();const searchMode=!!normalize(query)||activeFilter!=='all'||favoriteOnly;box.hidden=!searchMode;if(!searchMode)return;const heading=document.createElement('div');heading.className='inmu-deck-results-heading';heading.textContent='検索結果 '+list.length+'件';box.append(heading);for(const module of list.slice(0,8)){const button=document.createElement('button');button.type='button';button.dataset.inmuLaunchKey=module.key;const strong=document.createElement('b');strong.textContent=module.title;const small=document.createElement('small');small.textContent=module.desc||module.view.toUpperCase();button.append(strong,small);box.append(button)}if(!list.length){const p=document.createElement('p');p.className='inmu-deck-empty';p.textContent='見つかりませんでした。別の語録・機能名で探してみよう。';box.append(p)}}
  function scheduleRender(){if(renderFrame)return;renderFrame=requestAnimationFrame(render)}
  function render(){renderFrame=0;const list=visibleModules(),listSet=new Set(list),searchMode=!!normalize(query)||activeFilter!=='all'||favoriteOnly,allowedViews=searchMode?new Set(list.map(module=>module.view)):new Set([activeView]);lastRendered=list;
    for(const panel of panels)panel.hidden=!allowedViews.has(panel.dataset.inmuPanel);
    const festival=$('inmuFestival');if(festival)festival.classList.toggle('inmu-panel-wrapper-hidden',!['festival','mega','world2','world3','world4'].some(view=>allowedViews.has(view)));
    for(const module of modules)module.card.classList.toggle('inmu-tool-filter-hidden',!listSet.has(module));
    for(const group of root.querySelectorAll('.inmu-world3-group')){const any=[...group.querySelectorAll('.inmu-world3-tool')].some(card=>!card.classList.contains('inmu-tool-filter-hidden'));group.classList.toggle('inmu-tool-filter-hidden',!any)}
    text($('inmuDeckTotal'),modules.length+' TOOLS');text($('inmuDeckFavCount'),state.favorites.length+'件');renderShortcuts($('inmuDeckFavorites'),state.favorites,'星を押した機能がここに並びます。');renderShortcuts($('inmuDeckRecent'),state.recent,'開いた機能がここに並びます。');renderSearchResults(list);
    text($('inmuDeckStatus'),searchMode?('該当 '+list.length+'件 / '+modules.length+'機能 ・ ローカル検索'):(activeView.toUpperCase()+' / '+list.length+'機能を表示中'));
    root.classList.toggle('inmu-deck-compact',state.compact);root.classList.toggle('inmu-focus-mode',state.focus);
    const compact=$('inmuDeckCompact');if(compact)compact.textContent=state.compact?'標準表示に戻す':'表示をコンパクト';const focus=$('inmuDeckFocus');if(focus)focus.textContent=state.focus?'通常表示に戻す':'集中表示';
    const favToggle=$('inmuDeckFavoritesToggle');if(favToggle){favToggle.setAttribute('aria-pressed',favoriteOnly?'true':'false');favToggle.textContent=favoriteOnly?'★ 全機能を表示':'★ お気に入りだけ'}
    updateFavoriteButtons();updateProfile();
  }
  function remember(module){if(!module)return;state.recent=[module.key,...state.recent.filter(key=>key!==module.key)].slice(0,5);persistDaily();if(!state.todayOpened.includes(module.key))state.todayOpened=[...state.todayOpened,module.key].slice(0,100);if(!state.discovered.includes(module.key)){state.discovered=[...state.discovered,module.key].slice(0,250);state.xp=Math.min(1000000,state.xp+3);text($('inmuProfileStatus'),'新しい機能を発見！ +3 XP')}else text($('inmuProfileStatus'),module.title+' を開きました。');save();renderShortcuts($('inmuDeckRecent'),state.recent,'開いた機能がここに並びます。');updateProfile()}
  function setView(view,reset=true){activeView=view;for(const button of deck.querySelectorAll('[data-inmu-view]')){const on=button.dataset.inmuView===view;button.classList.toggle('active',on);button.setAttribute('aria-selected',on?'true':'false')}if(reset){query='';favoriteOnly=false;activeFilter='all';if($('inmuToolSearch'))$('inmuToolSearch').value='';for(const button of deck.querySelectorAll('[data-inmu-filter]')){const on=button.dataset.inmuFilter==='all';button.classList.toggle('active',on);button.setAttribute('aria-pressed',on?'true':'false')}}scheduleRender()}
  function openModule(key){const module=moduleByKey.get(key);if(!module)return;query='';activeFilter='all';favoriteOnly=false;if($('inmuToolSearch'))$('inmuToolSearch').value='';for(const button of deck.querySelectorAll('[data-inmu-filter]')){const on=button.dataset.inmuFilter==='all';button.classList.toggle('active',on);button.setAttribute('aria-pressed',on?'true':'false')}setView(module.view,false);module.card.classList.remove('inmu-tool-filter-hidden');let parent=module.card.parentElement?.closest?.('details');while(parent&&parent!==$('inmuArcade')){parent.open=true;parent=parent.parentElement?.closest?.('details')||null}if(module.card.matches('details'))module.card.open=true;remember(module);requestAnimationFrame(()=>{try{module.card.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}catch{}});text($('inmuDeckStatus'),'OPEN：'+module.title)}
  function updateFilterButtons(){for(const button of deck.querySelectorAll('[data-inmu-filter]')){const on=button.dataset.inmuFilter===activeFilter;button.classList.toggle('active',on);button.setAttribute('aria-pressed',on?'true':'false')}}
  // Event delegation: one click listener for all feature cards, shortcuts and favorite stars.
  root.addEventListener('click',event=>{
    const target=event.target;
    const star=target.closest?.('[data-inmu-favorite-key]');if(star){event.preventDefault();event.stopPropagation();const key=star.dataset.inmuFavoriteKey,index=state.favorites.indexOf(key);if(index>=0)state.favorites.splice(index,1);else state.favorites.unshift(key);state.favorites=state.favorites.slice(0,100);save();scheduleRender();return}
    const launch=target.closest?.('[data-inmu-launch-key]');if(launch){event.preventDefault();event.stopPropagation();openModule(launch.dataset.inmuLaunchKey);return}
    const card=target.closest?.('[data-inmu-ui-key]');if(card){const module=moduleByCard.get(card);if(module&&!target.closest('summary'))remember(module)}
  });
  root.addEventListener('toggle',event=>{if(initiallyOpenDetails.has(event.target)){initiallyOpenDetails.delete(event.target);return}const module=moduleByCard.get(event.target);if(module&&event.target.open)remember(module)},true);
  deck.querySelectorAll('[data-inmu-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.inmuView,true)));
  deck.querySelectorAll('[data-inmu-filter]').forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.inmuFilter;favoriteOnly=false;updateFilterButtons();scheduleRender()}));
  $('inmuToolSearch')?.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{query=$('inmuToolSearch').value||'';favoriteOnly=false;const fav=$('inmuDeckFavoritesToggle');fav?.setAttribute('aria-pressed','false');scheduleRender()},110)});
  $('inmuToolSearchClear')?.addEventListener('click',()=>{clearTimeout(searchTimer);query='';activeFilter='all';favoriteOnly=false;if($('inmuToolSearch'))$('inmuToolSearch').value='';updateFilterButtons();scheduleRender();$('inmuToolSearch')?.focus()});
  $('inmuDeckRandom')?.addEventListener('click',()=>{const pool=lastRendered.length?lastRendered:modules;if(pool.length)openModule(pool[Math.floor(Math.random()*pool.length)].key)});
  $('inmuDeckQuote')?.addEventListener('click',()=>{if(typeof window.fmInmuRollQuote==='function')window.fmInmuRollQuote();else $('inmuQuoteRoll')?.click();text($('inmuDeckStatus'),'語録ガチャ！ いいゾ〜これ！')});
  $('inmuDeckQuoteInsert')?.addEventListener('click',()=>{const value=window.fmInmuCurrentQuote||$('inmuQuoteText')?.textContent||'';if(typeof window.fmInmuInsert==='function'&&value){window.fmInmuInsert(value);text($('inmuDeckStatus'),'語録を入力欄へ挿入しました。送信はまだ行っていません。')}});
  $('inmuDeckQuoteCopy')?.addEventListener('click',async()=>{const value=String(window.fmInmuCurrentQuote||$('inmuQuoteText')?.textContent||'').trim();if(!value)return;let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);ok=true}}catch{}if(!ok){try{const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();ok=document.execCommand('copy');area.remove()}catch{}}text($('inmuDeckStatus'),ok?'語録をコピーしました。':'コピーできませんでした。')});
  $('inmuDeckStopAudio')?.addEventListener('click',()=>{try{window.speechSynthesis?.cancel()}catch{}window.dispatchEvent(new CustomEvent('inmu:stop-audio'));text($('inmuDeckStatus'),'音声合成を停止しました。')});
  $('inmuDeckCompact')?.addEventListener('click',()=>{state.compact=!state.compact;save();scheduleRender()});
  $('inmuDeckFocus')?.addEventListener('click',()=>{state.focus=!state.focus;save();scheduleRender()});
  $('inmuDeckFavoritesToggle')?.addEventListener('click',()=>{favoriteOnly=!favoriteOnly;query='';activeFilter='all';if($('inmuToolSearch'))$('inmuToolSearch').value='';updateFilterButtons();scheduleRender()});
  $('inmuDeckRecentClear')?.addEventListener('click',()=>{state.recent=[];save();renderShortcuts($('inmuDeckRecent'),state.recent,'履歴はありません。');text($('inmuProfileStatus'),'最近使った機能の履歴を消去しました。')});
  $('inmuDeckCloseAll')?.addEventListener('click',()=>{root.querySelectorAll('details[open]').forEach(details=>{if(details.id!=='inmuArcade'&&details.id!=='inmuLoungeExtras')details.open=false});try{window.speechSynthesis?.cancel()}catch{}window.dispatchEvent(new CustomEvent('inmu:stop-audio'));text($('inmuDeckStatus'),'詳細パネルを閉じました。')});
  $('inmuDailyCheckin')?.addEventListener('click',()=>{const today=dateKey();if(state.lastCheckin===today)return;const prev=new Date(today+'T12:00:00+09:00'),yesterday=new Date(prev);yesterday.setDate(yesterday.getDate()-1);const yesterdayKey=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(yesterday);state.streak=state.lastCheckin===yesterdayKey?state.streak+1:1;state.lastCheckin=today;state.xp=Math.min(1000000,state.xp+10);save();updateProfile();text($('inmuProfileStatus'),'ログインボーナス獲得！ +10 XP。いいゾ〜これ！')});
  $('inmuQuestClaim')?.addEventListener('click',()=>{if(state.todayOpened.length<3||state.questClaimDay===dateKey())return;state.questClaimDay=dateKey();state.xp=Math.min(1000000,state.xp+25);save();updateProfile();text($('inmuProfileStatus'),'探索ミッション達成！ +25 XP。やりますねぇ！')});
  $('inmuProfileSave')?.addEventListener('click',()=>{state.nickname=String($('inmuProfileNameInput')?.value||'').replace(/[\r\n\t\u0000-\u001f]/g,' ').trim().slice(0,18)||'名無しの野獣';state.avatar=AVATARS.has($('inmuProfileAvatarSelect')?.value)?$('inmuProfileAvatarSelect').value:'🐗';save();updateProfile();text($('inmuProfileStatus'),'ローカルプロフィールを保存しました。')});
  $('inmuDeckBackup')?.addEventListener('click',()=>{save();const keys=['foamia.inmu.world2.v1','foamia.inmu.world3.v1','foamia.inmu.world4.v1',STORE,'foamia.inmu.ui.v1'];const payload={format:'foamia-inmu-local-backup',schema:1,version:'7.15.2',createdAt:new Date().toISOString(),note:'INMU CHATの端末内プロフィール・設定・ゲーム進行のみ。チャット本文、アカウント情報、認証情報は含みません。',data:{}};for(const key of keys){try{const value=localStorage.getItem(key);if(value!==null)payload.data[key]=JSON.parse(value)}catch{}}try{const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='INMU_CHAT_local_backup_7_15_2.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);text($('inmuProfileStatus'),'端末内データのバックアップを保存しました。')}catch{text($('inmuProfileStatus'),'バックアップを作成できませんでした。')}});
  $('inmuDeckRestore')?.addEventListener('click',()=>$('inmuDeckRestoreFile')?.click());
  $('inmuDeckRestoreFile')?.addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file)return;try{if(file.size>1024*1024)throw new Error('バックアップは1MB以下にしてください。');const payload=JSON.parse(await file.text());if(!payload||payload.format!=='foamia-inmu-local-backup'||(payload.schema!==undefined&&payload.schema!==1)||!payload.data||typeof payload.data!=='object'||Array.isArray(payload.data))throw new Error('対応していないバックアップ形式です。');if(!confirm('INMU CHATの端末内設定を復元します。現在の同種データは上書きされます。続けますか？'))return;const allowed=['foamia.inmu.world2.v1','foamia.inmu.world3.v1','foamia.inmu.world4.v1'];for(const key of allowed){if(Object.prototype.hasOwnProperty.call(payload.data,key)){const raw=JSON.stringify(payload.data[key]);if(raw.length>250000)throw new Error('ゲームデータが大きすぎます。');localStorage.setItem(key,raw)}}let restored=null;const rawUi=payload.data[STORE]??payload.data[OLD_STORE];if(rawUi&&typeof rawUi==='object'&&!Array.isArray(rawUi)){restored=rawUi;state.favorites=Array.isArray(restored.favorites)?restored.favorites.filter(x=>typeof x==='string'&&x.length<=200).slice(0,100):state.favorites;state.recent=Array.isArray(restored.recent)?restored.recent.filter(x=>typeof x==='string'&&x.length<=200).slice(0,5):state.recent;state.compact=restored.compact===true;state.focus=restored.focus===true;state.nickname=typeof restored.nickname==='string'?restored.nickname.replace(/[\r\n\t\u0000-\u001f]/g,' ').trim().slice(0,18)||'名無しの野獣':state.nickname;state.avatar=AVATARS.has(restored.avatar)?restored.avatar:state.avatar;state.xp=Number.isFinite(restored.xp)?Math.max(0,Math.min(1000000,Math.floor(restored.xp))):state.xp;state.streak=Number.isFinite(restored.streak)?Math.max(0,Math.min(9999,restored.streak)):state.streak;state.lastCheckin=typeof restored.lastCheckin==='string'?restored.lastCheckin:state.lastCheckin;state.discovered=Array.isArray(restored.discovered)?restored.discovered.filter(x=>typeof x==='string'&&x.length<=200).slice(0,250):state.discovered;state.today=typeof restored.today==='string'?restored.today:state.today;state.todayOpened=Array.isArray(restored.todayOpened)?restored.todayOpened.filter(x=>typeof x==='string'&&x.length<=200).slice(0,100):state.todayOpened;state.questClaimDay=typeof restored.questClaimDay==='string'?restored.questClaimDay:state.questClaimDay}save();scheduleRender();window.dispatchEvent(new CustomEvent('inmu:restored'));text($('inmuProfileStatus'),'バックアップを復元しました。')}catch(error){text($('inmuProfileStatus'),error?.message||'バックアップを復元できませんでした。')}finally{event.target.value=''}});
  document.addEventListener('keydown',event=>{if(!document.documentElement.classList.contains('inmu-room-active'))return;const target=event.target,typing=target?.matches?.('input,textarea,select,[contenteditable="true"]');if((event.ctrlKey||event.metaKey)&&event.shiftKey&&event.key.toLowerCase()==='k'&&!typing){event.preventDefault();$('inmuToolSearch')?.focus();$('inmuToolSearch')?.scrollIntoView({block:'nearest'})}if(event.key==='Escape'&&target===$('inmuToolSearch'))$('inmuToolSearchClear')?.click()});
  // Canvas posters are already rendered lazily by their owning details. Never force all canvases at boot.
  render();
  window.fmInmuControlDeck={version:'7.15.2',tools:modules.length,localOnly:true,autoPost:false,list:()=>modules.map(m=>({key:m.key,title:m.title,desc:m.desc,view:m.view,category:m.category})),search:()=>{$('inmuToolSearch')?.focus()},open:openModule,getState:()=>({streak:state.streak,favorites:state.favorites.length,recent:state.recent.length,xp:state.xp,discovered:state.discovered.length})};
}


/* INMU WORLD 4 / DISPLAY PREFS / COMMAND PALETTE 7.15.1
 * Local only: no RPC/network, no auto-post, no auto-play audio. */
function fmInitInmuWorld4(){
  'use strict';
  const root=document.getElementById('inmuRoomBanner');
  if(!root||root.dataset.w4==='1')return;
  root.dataset.w4='1';
  const $=id=>document.getElementById(id);
  const txt=(id,v)=>{const e=$(id);if(e)e.textContent=String(v??'')};
  const STORE='foamia.inmu.world4.v1';
  const ACCENTS=['green','violet','amber','cyan'];
  const parse=(raw,fb)=>{try{return raw?JSON.parse(raw):fb}catch{return fb}};
  const clean=(v,max)=>String(v??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').trim().slice(0,max);
  const dateKey=()=>{try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date())}catch{return new Date().toISOString().slice(0,10)}};
  const insert=v=>{const s=String(v||'').trim();if(s&&typeof window.fmInmuInsert==='function')window.fmInmuInsert(s)};
  const deckState=()=>{try{return window.fmInmuControlDeck?.getState?.()||{}}catch{return {}}};
  const norm=v=>String(v||'').normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/[\s\u3000]+/g,'');
  const mk=(tag,cls,t)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(t!==undefined)e.textContent=t;return e};

  function sanitize(o){
    o=o&&typeof o==='object'&&!Array.isArray(o)?o:{};
    const u=o.ui&&typeof o.ui==='object'?o.ui:{};
    const s={snippets:[],emojiRecent:[],countdowns:[],xpLog:{},badges:[],timerDone:0,drafts:[],todos:[],calcHist:[],habits:[],todoDone:0,calcCount:0,timer:{running:false,end:0,total:0,remain:0},ui:{}};
    if(Array.isArray(o.snippets))s.snippets=o.snippets.filter(x=>x&&typeof x.text==='string').slice(0,30).map((x,i)=>({id:clean(x.id,24)||('s'+i),title:clean(x.title,20)||'無題',text:clean(x.text,200)})).filter(x=>x.text);
    if(Array.isArray(o.emojiRecent))s.emojiRecent=o.emojiRecent.filter(x=>typeof x==='string'&&x.length>0&&x.length<=12).slice(0,16);
    if(Array.isArray(o.countdowns))s.countdowns=o.countdowns.filter(x=>x&&Number.isFinite(x.at)&&x.at>0&&x.at<4e12).slice(0,8).map((x,i)=>({id:clean(x.id,24)||('c'+i),label:clean(x.label,20)||'目標',at:Math.floor(x.at)}));
    if(o.xpLog&&typeof o.xpLog==='object'&&!Array.isArray(o.xpLog)){
      const keys=Object.keys(o.xpLog).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(o.xpLog[k])).sort().slice(-60);
      for(const k of keys)s.xpLog[k]=Math.max(0,Math.min(1000000,Math.floor(o.xpLog[k])));
    }
    if(Array.isArray(o.badges))s.badges=o.badges.filter(x=>typeof x==='string'&&x.length<=40).slice(0,40);
    s.timerDone=Number.isFinite(o.timerDone)?Math.max(0,Math.min(99999,Math.floor(o.timerDone))):0;
    const idOf=(x,p,i)=>clean(x&&x.id,24)||(p+i);
    if(Array.isArray(o.drafts))s.drafts=o.drafts.filter(x=>x&&typeof x.text==='string').slice(0,10).map((x,i)=>({id:idOf(x,'d',i),title:clean(x.title,20)||'下書き',text:clean(x.text,1000)})).filter(x=>x.text);
    if(Array.isArray(o.todos))s.todos=o.todos.filter(x=>x&&typeof x.text==='string').slice(0,20).map((x,i)=>({id:idOf(x,'t',i),text:clean(x.text,60),done:x.done===true})).filter(x=>x.text);
    if(Array.isArray(o.calcHist))s.calcHist=o.calcHist.filter(x=>typeof x==='string'&&x.length<=80).slice(0,10);
    if(Array.isArray(o.habits))s.habits=o.habits.filter(x=>x&&typeof x.name==='string').slice(0,10).map((x,i)=>({id:idOf(x,'h',i),name:clean(x.name,16),days:Array.isArray(x.days)?x.days.filter(k=>typeof k==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(k)).slice(-60):[]})).filter(x=>x.name);
    s.todoDone=Number.isFinite(o.todoDone)?Math.max(0,Math.min(99999,Math.floor(o.todoDone))):0;
    s.calcCount=Number.isFinite(o.calcCount)?Math.max(0,Math.min(99999,Math.floor(o.calcCount))):0;
    const tm=o.timer&&typeof o.timer==='object'?o.timer:{},num=(v,max)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;
    s.timer={running:tm.running===true,end:num(tm.end,4e12),total:num(tm.total,7200000),remain:num(tm.remain,7200000)};
    s.ui={accent:ACCENTS.includes(u.accent)?u.accent:'green',zoom:Number.isFinite(u.zoom)?Math.max(85,Math.min(130,Math.round(u.zoom/5)*5)):100,mini:u.mini===true,autoMini:u.autoMini!==false,lessDecor:u.lessDecor===true,noMotion:u.noMotion===true};
    return s;
  }
  let S;
  const load=()=>{let raw=null;try{raw=localStorage.getItem(STORE)}catch{}S=sanitize(parse(raw,{}))};
  const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch{}};
  load();

  /* ---------- display prefs ---------- */
  function updateMiniXp(){const xp=deckState().xp;txt('inmuMiniXp',(Number.isFinite(xp)?xp.toLocaleString('ja-JP'):'0')+' XP')}
  function applyUi(){
    const u=S.ui;
    root.dataset.accent=u.accent;
    root.style.setProperty('--inmu-zoom',String(u.zoom/100));
    root.classList.toggle('inmu-mini',u.mini);
    root.classList.toggle('inmu-less-decor',u.lessDecor);
    document.documentElement.classList.toggle('inmu-no-motion',u.noMotion);
    root.querySelectorAll('[data-inmu-accent]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.inmuAccent===u.accent?'true':'false'));
    const set=(id,k,v)=>{const e=$(id);if(e&&e[k]!==v)e[k]=v};
    set('inmuZoom','value',String(u.zoom));txt('inmuZoomOut',u.zoom+'%');
    set('inmuPrefMini','checked',u.mini);set('inmuPrefAutoMini','checked',u.autoMini);set('inmuPrefDecor','checked',u.lessDecor);set('inmuPrefMotion','checked',u.noMotion);
    updateMiniXp();
  }
  function expand(){S.ui.mini=false;root.classList.remove('inmu-autohide');save();applyUi()}
  root.addEventListener('click',e=>{
    const a=e.target.closest?.('[data-inmu-accent]');
    if(a){S.ui.accent=a.dataset.inmuAccent;save();applyUi();return}
    setTimeout(updateMiniXp,300);
  });
  $('inmuZoom')?.addEventListener('input',e=>{S.ui.zoom=Number(e.target.value)||100;applyUi()});
  $('inmuZoom')?.addEventListener('change',save);
  [['inmuPrefMini','mini'],['inmuPrefAutoMini','autoMini'],['inmuPrefDecor','lessDecor'],['inmuPrefMotion','noMotion']].forEach(([id,k])=>$(id)?.addEventListener('change',e=>{S.ui[k]=!!e.target.checked;if(k==='mini'&&!S.ui.mini)root.classList.remove('inmu-autohide');save();applyUi()}));
  $('inmuPrefReset')?.addEventListener('click',()=>{S.ui=sanitize({}).ui;root.classList.remove('inmu-autohide');save();applyUi()});
  $('inmuMiniExpand')?.addEventListener('click',expand);
  const composer=$('messageInput');
  if(composer){
    composer.addEventListener('focus',()=>{if(S.ui.autoMini&&!S.ui.mini&&window.matchMedia('(max-width:650px)').matches)root.classList.add('inmu-autohide')});
    composer.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==composer)root.classList.remove('inmu-autohide')},250));
  }

  /* ---------- command palette ---------- */
  let pal=null,palInput=null,palList=null,palItems=[],palIdx=0,palFrom=null;
  const VIEW_LABEL={arcade:'ARCADE',festival:'FESTIVAL',mega:'SUPER',world2:'WORLD 2',world3:'WORLD 3',world4:'WORLD 4'};
  const click=id=>()=>{expand();$(id)?.click()};
  const ACTIONS=[
    {t:'ヘッダーを最小化／展開',d:'表示設定',run:()=>{S.ui.mini=!S.ui.mini;root.classList.remove('inmu-autohide');save();applyUi()}},
    {t:'語録ガチャを引く',d:'アクション',run:click('inmuDeckQuote')},
    {t:'ランダムに機能を開く',d:'アクション',run:click('inmuDeckRandom')},
    {t:'お気に入りだけ表示',d:'アクション',run:click('inmuDeckFavoritesToggle')},
    {t:'集中表示を切り替え',d:'アクション',run:click('inmuDeckFocus')},
    {t:'音声を停止',d:'アクション',run:()=>$('inmuDeckStopAudio')?.click()},
    {t:'毎日ログインボーナス',d:'アクション',run:click('inmuDailyCheckin')},
    {t:'バックアップを保存',d:'アクション',run:()=>$('inmuDeckBackup')?.click()}
  ];
  function score(q,hay){if(!q)return 1;const i=hay.indexOf(q);if(i>=0)return 200-Math.min(i,150);let p=0;for(const ch of q){p=hay.indexOf(ch,p);if(p<0)return 0;p++}return 10}
  function buildPal(){
    if(pal)return;
    pal=mk('div','inmu-pal-back');pal.hidden=true;
    const box=mk('div','inmu-pal');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','INMU 機能パレット');
    palInput=mk('input','inmu-pal-input');palInput.type='search';palInput.maxLength=60;palInput.autocomplete='off';palInput.placeholder='機能名・アクションを入力（↑↓ 選択 / Enter 実行 / Esc 閉じる）';palInput.setAttribute('aria-label','機能を検索');
    palList=mk('div','inmu-pal-list');palList.setAttribute('role','listbox');
    box.append(palInput,palList,mk('div','inmu-pal-foot','Ctrl/⌘+K で開閉 ・ 端末内のみで動作'));
    pal.append(box);document.body.append(pal);
    pal.addEventListener('mousedown',e=>{if(e.target===pal)closePal()});
    palInput.addEventListener('input',renderPal);
    palInput.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){e.preventDefault();movePal(1)}
      else if(e.key==='ArrowUp'){e.preventDefault();movePal(-1)}
      else if(e.key==='Enter'){e.preventDefault();runPal(palIdx)}
      else if(e.key==='Escape'){e.preventDefault();closePal()}
    });
    palList.addEventListener('click',e=>{const b=e.target.closest?.('[data-pal-i]');if(b)runPal(Number(b.dataset.palI))});
  }
  function renderPal(){
    const q=norm(palInput.value),tools=(window.fmInmuControlDeck?.list?.()||[]);let calcItem=null;try{const raw=palInput.value.trim();if(/[+\-*/%^×÷]/.test(raw.replace(/^-/,''))){const r=calc(raw);calcItem={kind:'c',t:'= '+r,d:'Enterで「'+raw+' = '+r+'」を入力欄へ',h:'\u0000',text:raw+' = '+r}}}catch{}
    const all=[...ACTIONS.map(a=>({kind:'a',t:a.t,d:a.d,h:norm(a.t),a})),...S.snippets.map(s=>({kind:'s',t:'📝 '+s.title,d:s.text,h:norm('スニペット'+s.title+s.text),s})),...tools.map(m=>({kind:'t',t:m.title,d:(VIEW_LABEL[m.view]||m.view)+' ・ '+m.desc,h:norm(m.title+m.desc+m.category),m}))];
    palItems=all.map(x=>({x,s:score(q,x.h)})).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,40).map(r=>r.x);if(calcItem)palItems.unshift(calcItem);
    palIdx=0;palList.replaceChildren();
    if(!palItems.length){palList.append(mk('div','inmu-pal-empty','該当する機能がありません。'));return}
    palItems.forEach((it,i)=>{const b=mk('button','inmu-pal-item');b.type='button';b.setAttribute('role','option');b.dataset.palI=String(i);b.setAttribute('aria-selected',i===0?'true':'false');b.append(mk('b','',it.t),mk('small','',it.d||''));palList.append(b)});
  }
  function movePal(d){if(!palItems.length)return;palIdx=(palIdx+d+palItems.length)%palItems.length;[...palList.children].forEach((c,i)=>{const on=i===palIdx;c.setAttribute('aria-selected',on?'true':'false');if(on)c.scrollIntoView({block:'nearest'})})}
  function runPal(i){
    const it=palItems[i];if(!it)return;closePal(true);
    if(it.kind==='a'){it.a.run();return}
    if(it.kind==='s'){insert(it.s.text);return}
    if(it.kind==='c'){insert(it.text);S.calcCount++;save();return}
    expand();const arc=$('inmuArcade');if(arc&&!arc.open)arc.open=true;
    try{window.fmInmuControlDeck?.open?.(it.m.key)}catch{}
  }
  function openPal(){
    buildPal();palFrom=document.activeElement;pal.hidden=false;palInput.value='';renderPal();setTimeout(()=>palInput.focus(),0);
  }
  function closePal(skipFocus){if(!pal||pal.hidden)return;pal.hidden=true;if(!skipFocus&&palFrom&&palFrom.focus)try{palFrom.focus()}catch{}}
  $('inmuMiniPalette')?.addEventListener('click',openPal);
  $('inmuDeckPalette')?.addEventListener('click',openPal);
  document.addEventListener('keydown',e=>{
    if(!document.documentElement.classList.contains('inmu-room-active'))return;
    if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();if(pal&&!pal.hidden)closePal();else openPal()}
  });

  /* ---------- 01 snippets ---------- */
  function renderSnips(){
    const box=$('i4SnipList');if(!box)return;box.replaceChildren();
    if(!S.snippets.length){box.append(mk('small','inmu-w4-note','保存したスニペットがここに並びます。'));return}
    for(const s of S.snippets){
      const row=mk('div','inmu-w4-item'),d=mk('div');d.append(mk('b','',s.title),mk('span','',s.text));
      const ins=mk('button','','挿入'),del=mk('button','','削除');ins.type=del.type='button';ins.dataset.snipIns=s.id;del.dataset.snipDel=s.id;ins.setAttribute('aria-label',s.title+'を挿入');del.setAttribute('aria-label',s.title+'を削除');
      row.append(d,ins,del);box.append(row);
    }
  }
  $('i4SnipAdd')?.addEventListener('click',()=>{
    const text=clean($('i4SnipText')?.value,200);if(!text)return;
    if(S.snippets.length>=30){txt('i4SnipList','上限30件です。不要なものを削除してください。');return}
    S.snippets.unshift({id:'s'+Date.now().toString(36)+Math.floor(Math.random()*1e4),title:clean($('i4SnipTitle')?.value,20)||text.slice(0,12),text});
    $('i4SnipText').value='';$('i4SnipTitle').value='';save();renderSnips();refreshBadges();
  });
  $('i4SnipList')?.addEventListener('click',e=>{
    const i=e.target.closest?.('[data-snip-ins]'),d=e.target.closest?.('[data-snip-del]');
    if(i){const s=S.snippets.find(x=>x.id===i.dataset.snipIns);if(s)insert(s.text)}
    if(d){S.snippets=S.snippets.filter(x=>x.id!==d.dataset.snipDel);save();renderSnips()}
  });

  /* ---------- 02 emoji ---------- */
  const EMO={
    '顔':[['😀','笑顔'],['😂','爆笑 笑'],['🤣','大笑い 笑'],['😊','にこにこ'],['😍','好き ハート'],['😎','かっこいい サングラス'],['🤔','考え中'],['😭','泣く'],['😡','怒る'],['😱','驚き'],['😴','眠い'],['🥺','お願い'],['😇','天使'],['🤩','すごい'],['😏','ニヤリ'],['🙄','呆れ'],['🤤','よだれ'],['😳','照れ']],
    '手':[['👍','いいね'],['👏','拍手'],['🙏','お願い 感謝'],['💪','筋肉 力'],['✌️','ピース'],['👌','OK'],['🤝','握手'],['👋','手を振る'],['🙌','万歳'],['✊','グー'],['🫡','敬礼'],['👀','目 注目']],
    '記号':[['❤️','ハート'],['💯','100点'],['✨','キラキラ'],['🔥','炎 熱い'],['⭐','星'],['💥','爆発'],['❗','感嘆符'],['❓','疑問'],['✅','チェック'],['⚠️','注意'],['🎉','お祝い'],['💤','睡眠'],['🆗','OK'],['🔞','成人'],['♻️','リサイクル'],['➕','プラス']],
    '食':[['🍚','ご飯'],['🍜','ラーメン'],['🍣','寿司'],['🍙','おにぎり'],['🍺','ビール'],['☕','コーヒー'],['🍰','ケーキ'],['🍎','りんご'],['🍆','なす'],['🍖','肉'],['🍕','ピザ'],['🍪','クッキー']],
    '動物':[['🐗','いのしし'],['🐶','犬'],['🐱','猫'],['🐻','くま'],['🐸','かえる'],['🐧','ペンギン'],['🦆','あひる'],['🐟','魚'],['🐢','亀'],['🦊','きつね'],['🐰','うさぎ'],['🦉','ふくろう']]
  };
  let emoTab='顔',emoBuf=[];
  function renderEmoji(){
    const tabs=$('i4EmojiTabs'),grid=$('i4EmojiGrid');if(!tabs||!grid)return;
    tabs.replaceChildren();
    for(const k of ['最近',...Object.keys(EMO)]){const b=mk('button','',k);b.type='button';b.dataset.emoTab=k;b.setAttribute('aria-pressed',k===emoTab?'true':'false');tabs.append(b)}
    const q=norm($('i4EmojiQ')?.value);let list;
    if(q)list=Object.values(EMO).flat().filter(([e,n])=>norm(e+n).includes(q));
    else if(emoTab==='最近')list=S.emojiRecent.map(e=>[e,'最近']);
    else list=EMO[emoTab]||[];
    grid.replaceChildren();
    if(!list.length)grid.append(mk('small','inmu-w4-note',q?'該当なし':'まだ履歴がありません。'));
    for(const [e,n] of list){const b=mk('button','',e);b.type='button';b.dataset.emo=e;b.setAttribute('aria-label',n);b.title=n;grid.append(b)}
  }
  $('i4EmojiTabs')?.addEventListener('click',e=>{const b=e.target.closest?.('[data-emo-tab]');if(!b)return;emoTab=b.dataset.emoTab;if($('i4EmojiQ'))$('i4EmojiQ').value='';renderEmoji()});
  let emoTimer=0;$('i4EmojiQ')?.addEventListener('input',()=>{clearTimeout(emoTimer);emoTimer=setTimeout(renderEmoji,140)});
  $('i4EmojiGrid')?.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-emo]');if(!b)return;const em=b.dataset.emo;
    if(emoBuf.length<20)emoBuf.push(em);const buf=$('i4EmojiBuf');if(buf)buf.value=emoBuf.join('');
    S.emojiRecent=[em,...S.emojiRecent.filter(x=>x!==em)].slice(0,16);save();
  });
  $('i4EmojiInsert')?.addEventListener('click',()=>{if(emoBuf.length)insert(emoBuf.join(''))});
  $('i4EmojiClear')?.addEventListener('click',()=>{emoBuf=[];if($('i4EmojiBuf'))$('i4EmojiBuf').value=''});

  /* ---------- 03 decorator ---------- */
  const toZen=s=>s.replace(/[!-~]/g,c=>String.fromCharCode(c.charCodeAt(0)+0xFEE0)).replace(/ /g,'\u3000');
  const toHan=s=>s.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0)).replace(/\u3000/g,' ');
  const DEC={zen:toZen,han:toHan,rev:s=>Array.from(s).reverse().join(''),spark:s=>'✨ '+s+' ✨',space:s=>Array.from(s).join(' '),kusa:s=>s+'ｗｗｗ',bar:s=>Array.from(s).join('｜'),up:s=>s.toUpperCase()};
  let decOut='';
  $('i4DecRun')?.addEventListener('click',()=>{
    const src=clean($('i4DecIn')?.value,200),fn=DEC[$('i4DecMode')?.value]||DEC.zen;
    decOut=src?fn(src).slice(0,400):'';txt('i4DecOut',decOut||'文章を入力してください。');
  });
  $('i4DecInsert')?.addEventListener('click',()=>insert(decOut));

  /* ---------- 04 checker ---------- */
  $('i4ChkRun')?.addEventListener('click',()=>{
    const out=$('i4ChkOut');if(!out)return;out.replaceChildren();
    const t=String($('messageInput')?.value||'');
    if(!t.trim()){out.textContent='入力欄が空です。';return}
    const chars=Array.from(t).length,lines=t.split('\n').length,urls=(t.match(/https?:\/\/\S+/g)||[]).length;
    const runs=(t.match(/(.)\1{4,}/gu)||[]).length;
    const pii=/(\d{2,4}[-\s]\d{2,4}[-\s]\d{3,4})|([\w.+-]+@[\w-]+\.[\w.-]+)/.test(t);
    const ul=mk('ul');const li=s=>ul.append(mk('li','',s));
    li('文字数 '+chars+' / '+lines+' 行 / URL '+urls+' 件');
    if(chars>500)li('⚠ 長めです。分けると読みやすくなります。');
    if(runs>0)li('⚠ 同じ文字の連続が '+runs+' 箇所。連投・荒らしと誤解されやすい表現です。');
    if(urls>=3)li('⚠ URLが多めです。');
    if(pii)li('⚠ 電話番号やメールアドレスらしき文字列があります。送信前に確認してください。');
    if(chars<=500&&!runs&&urls<3&&!pii)li('✅ 目立った問題は見つかりませんでした。');
    out.append(ul);
  });

  /* ---------- 05 timer (persists across reloads / background tabs) ---------- */
  let tTimer=0,actx=null;
  const fmtT=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
  const presetMs=()=>(Number($('i4TimerPreset')?.value)||25)*60000;
  function beep(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;actx=actx||new AC();const t0=actx.currentTime;[0,.22,.44].forEach((d,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=i===2?1046:784;g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.18,t0+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.18);o.connect(g).connect(actx.destination);o.start(t0+d);o.stop(t0+d+.2)})}catch{}}
  function finishT(away){clearInterval(tTimer);S.timer={running:false,end:0,total:S.timer.total,remain:0};S.timerDone++;save();if(!away)beep();txt('i4TimerOut','00:00');txt('i4TimerNote',(away?'離席中に完了！ ':'完了！ ')+'累計 '+S.timerDone+' 回');refreshBadges()}
  function tickT(){
    const t=S.timer;if(!t.running)return;const left=t.end-Date.now();
    if(left<=0){finishT(document.hidden);return}
    txt('i4TimerOut',fmtT(left));
  }
  function startTick(){clearInterval(tTimer);tTimer=setInterval(tickT,250);tickT()}
  $('i4TimerPreset')?.addEventListener('change',()=>{if(!S.timer.running){S.timer={running:false,end:0,total:presetMs(),remain:presetMs()};save();txt('i4TimerOut',fmtT(presetMs()))}});
  $('i4TimerStart')?.addEventListener('click',()=>{if(S.timer.running)return;const rem=S.timer.remain>0?S.timer.remain:presetMs();S.timer={running:true,end:Date.now()+rem,total:S.timer.total||presetMs(),remain:rem};save();startTick()});
  $('i4TimerPause')?.addEventListener('click',()=>{if(!S.timer.running)return;const rem=Math.max(0,S.timer.end-Date.now());clearInterval(tTimer);S.timer={running:false,end:0,total:S.timer.total,remain:rem};save();txt('i4TimerOut',fmtT(rem))});
  $('i4TimerReset')?.addEventListener('click',()=>{clearInterval(tTimer);S.timer={running:false,end:0,total:presetMs(),remain:presetMs()};save();txt('i4TimerOut',fmtT(presetMs()));txt('i4TimerNote','完了回数 '+S.timerDone+' 回')});
  $('i4TimerInsert')?.addEventListener('click',()=>{const m=Math.round((S.timer.total||presetMs())/60000);insert('⏱ '+m+'分の集中を完了しました（累計 '+S.timerDone+' 回）')});
  function timerResume(){
    const t=S.timer;
    if(t.total&&$('i4TimerPreset')){const m=String(Math.round(t.total/60000));if([...$('i4TimerPreset').options].some(o=>o.value===m))$('i4TimerPreset').value=m}
    if(t.running){if(t.end<=Date.now())finishT(true);else startTick()}
    else txt('i4TimerOut',fmtT(t.remain>0?t.remain:presetMs()));
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tickT()});

  /* ---------- 06 countdown ---------- */
  const remainText=ms=>{if(ms<=0)return '開始済み';const m=Math.floor(ms/60000),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return 'あと '+(d?d+'日 ':'')+h+'時間 '+(m%60)+'分'};
  function renderCd(){
    const box=$('i4CdList');if(!box)return;box.replaceChildren();
    if(!S.countdowns.length){box.append(mk('small','inmu-w4-note','カウントダウンがここに並びます。'));return}
    const now=Date.now();
    for(const c of [...S.countdowns].sort((a,b)=>a.at-b.at)){
      const row=mk('div','inmu-w4-item'),d=mk('div');d.append(mk('b','',c.label),mk('span','',remainText(c.at-now)+' ・ '+new Date(c.at).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})));
      const ins=mk('button','','挿入'),del=mk('button','','削除');ins.type=del.type='button';ins.dataset.cdIns=c.id;del.dataset.cdDel=c.id;
      row.append(d,ins,del);box.append(row);
    }
  }
  $('i4CdAdd')?.addEventListener('click',()=>{
    const at=new Date($('i4CdDate')?.value||'').getTime();if(!Number.isFinite(at)){txt('i4CdList','日時を選択してください。');return}
    if(S.countdowns.length>=8){txt('i4CdList','上限8件です。');return}
    S.countdowns.push({id:'c'+Date.now().toString(36)+Math.floor(Math.random()*1e4),label:clean($('i4CdLabel')?.value,20)||'目標',at});
    $('i4CdLabel').value='';save();renderCd();refreshBadges();
  });
  $('i4CdList')?.addEventListener('click',e=>{
    const i=e.target.closest?.('[data-cd-ins]'),d=e.target.closest?.('[data-cd-del]');
    if(i){const c=S.countdowns.find(x=>x.id===i.dataset.cdIns);if(c)insert('【'+c.label+'】'+remainText(c.at-Date.now()))}
    if(d){S.countdowns=S.countdowns.filter(x=>x.id!==d.dataset.cdDel);save();renderCd()}
  });
  const cdInterval=setInterval(()=>{const p=$('inmuWorld4');if(p&&!p.hidden&&S.countdowns.length)renderCd()},30000);

  /* ---------- 07 badges ---------- */
  const BADGES=[
    ['first','はじめの一歩','機能を1つ発見',c=>c.disc>=1],['exp10','探検家','10機能を発見',c=>c.disc>=10],['exp30','大探検家','30機能を発見',c=>c.disc>=30],
    ['xp100','100XP','累計100XP',c=>c.xp>=100],['xp1000','1000XP','累計1000XP',c=>c.xp>=1000],
    ['st3','3日連続','ログイン3日連続',c=>c.streak>=3],['st7','7日連続','ログイン7日連続',c=>c.streak>=7],
    ['fav5','お気に入りコレクター','お気に入り5件',c=>c.fav>=5],['sn5','スニペット職人','スニペット5件',c=>c.snip>=5],
    ['f1','集中デビュー','タイマーを1回完了',c=>c.timer>=1],['f10','集中マスター','タイマーを10回完了',c=>c.timer>=10],
    ['cd1','計画的','カウントダウンを設定',c=>c.cd>=1],['log7','記録魔','XPを7日分記録',c=>c.days>=7],['dr3','下書き名人','下書きを3件保存',c=>c.drafts>=3],['td5','タスクハンター','TODOを5件完了',c=>c.todoDone>=5],['calc10','電卓使い','計算を10回実行',c=>c.calc>=10],['hab3','習慣の達人','習慣を3日連続で達成',c=>c.habit>=3]
  ];
  function refreshBadges(){
    const ds=deckState(),ctx={disc:ds.discovered||0,xp:ds.xp||0,streak:ds.streak||0,fav:ds.favorites||0,snip:S.snippets.length,timer:S.timerDone,cd:S.countdowns.length,days:Object.keys(S.xpLog).length,drafts:S.drafts.length,todoDone:S.todoDone,calc:S.calcCount,habit:Math.max(0,...S.habits.map(habitStreak))};
    const box=$('i4BadgeOut');let fresh=0;
    for(const [id,,,fn] of BADGES){if(fn(ctx)&&!S.badges.includes(id)){S.badges.push(id);fresh++}}
    if(fresh)save();
    if(!box)return;box.replaceChildren();
    for(const [id,name,desc] of BADGES){const on=S.badges.includes(id),d=mk('div','inmu-w4-badge'+(on?' on':''));d.append(mk('b','',(on?'🏅 ':'🔒 ')+name),mk('span','',desc));box.append(d)}
    if(fresh)box.prepend(mk('div','inmu-w4-note','新しいバッジを '+fresh+' 個獲得しました！'));
  }
  $('i4BadgeRun')?.addEventListener('click',refreshBadges);

  /* ---------- 08 xp chart ---------- */
  function recordXp(){const xp=deckState().xp;if(!Number.isFinite(xp))return;S.xpLog[dateKey()]=Math.max(0,Math.min(1000000,Math.floor(xp)));const keys=Object.keys(S.xpLog).sort();while(keys.length>60)delete S.xpLog[keys.shift()];save();renderXp()}
  function renderXp(){
    const box=$('i4XpChart');if(!box)return;box.replaceChildren();
    const keys=Object.keys(S.xpLog).sort().slice(-14);
    if(!keys.length){txt('i4XpNote','記録がまだありません。');return}
    const NS='http://www.w3.org/2000/svg',W=280,H=120,max=Math.max(1,...keys.map(k=>S.xpLog[k])),bw=W/keys.length;
    const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('role','img');svg.setAttribute('aria-label','直近の累計XP推移');
    keys.forEach((k,i)=>{
      const h=Math.max(2,(S.xpLog[k]/max)*(H-34)),r=document.createElementNS(NS,'rect');
      r.setAttribute('x',String(i*bw+2));r.setAttribute('y',String(H-18-h));r.setAttribute('width',String(Math.max(2,bw-4)));r.setAttribute('height',String(h));r.setAttribute('rx','2');r.setAttribute('fill','#a7ed65');
      const tt=document.createElementNS(NS,'title');tt.textContent=k+' : '+S.xpLog[k]+' XP';r.append(tt);svg.append(r);
      if(i%2===0||keys.length<=7){const t=document.createElementNS(NS,'text');t.setAttribute('x',String(i*bw+bw/2));t.setAttribute('y',String(H-5));t.setAttribute('text-anchor','middle');t.setAttribute('font-size','8');t.setAttribute('fill','#9fb59a');t.textContent=k.slice(5).replace('-','/');svg.append(t)}
    });
    box.append(svg);txt('i4XpNote',keys.length+'日分 ・ 最新 '+S.xpLog[keys[keys.length-1]].toLocaleString('ja-JP')+' XP');
  }
  $('i4XpRec')?.addEventListener('click',recordXp);
  let recTimer=0;root.addEventListener('click',()=>{clearTimeout(recTimer);recTimer=setTimeout(()=>{if(deckState().xp!==undefined){const k=dateKey(),xp=deckState().xp;if(S.xpLog[k]!==xp)recordXp()}},1500)});

  /* ---------- safe calculator (no eval) ---------- */
  function calc(src){
    const s=String(src).replace(/[×x]/g,'*').replace(/÷/g,'/').replace(/[\s\u3000]+/g,'').replace(/[０-９．＋－＊／（）]/g,c=>({'．':'.','＋':'+','－':'-','＊':'*','／':'/','（':'(','）':')'}[c]||String.fromCharCode(c.charCodeAt(0)-0xFEE0)));
    if(!s||s.length>60||!/^[0-9+\-*/%^().]+$/.test(s))throw new Error('bad');
    let i=0;
    const num=()=>{const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(!m)throw new Error('num');i+=m[0].length;return parseFloat(m[0])};
    const prim=()=>{if(s[i]==='('){i++;const v=add();if(s[i]!==')')throw new Error('paren');i++;return v}if(s[i]==='-'){i++;return -pow()}if(s[i]==='+'){i++;return pow()}return num()};
    const pow=()=>{const b=prim();if(s[i]==='^'){i++;return Math.pow(b,pow())}return b};
    const mul=()=>{let v=pow();while(s[i]==='*'||s[i]==='/'||s[i]==='%'){const o=s[i++],r=pow();v=o==='*'?v*r:o==='/'?v/r:v%r}return v};
    const add=()=>{let v=mul();while(s[i]==='+'||s[i]==='-'){const o=s[i++],r=mul();v=o==='+'?v+r:v-r}return v};
    const r=add();if(i!==s.length||!Number.isFinite(r))throw new Error('calc');
    return Math.round(r*1e10)/1e10;
  }

  /* ---------- 09 drafts ---------- */
  function renderDrafts(){
    const box=$('i4DraftList');if(!box)return;box.replaceChildren();
    if(!S.drafts.length){box.append(mk('small','inmu-w4-note','保存した下書きがここに並びます（最大10件）。'));return}
    for(const d of S.drafts){
      const row=mk('div','inmu-w4-item'),c=mk('div');c.append(mk('b','',d.title),mk('span','',d.text.replace(/\n/g,' ')));
      const ins=mk('button','','追記'),del=mk('button','','削除');ins.type=del.type='button';ins.dataset.drIns=d.id;del.dataset.drDel=d.id;
      row.append(c,ins,del);box.append(row);
    }
  }
  $('i4DraftSave')?.addEventListener('click',()=>{
    const t=clean($('messageInput')?.value,1000);if(!t){txt('i4DraftNote','入力欄が空です。');return}
    if(S.drafts.length>=10){txt('i4DraftNote','上限10件です。不要な下書きを削除してください。');return}
    S.drafts.unshift({id:'d'+Date.now().toString(36)+Math.floor(Math.random()*1e4),title:clean($('i4DraftTitle')?.value,20)||t.slice(0,12),text:t});
    if($('i4DraftTitle'))$('i4DraftTitle').value='';txt('i4DraftNote','保存しました（この端末内のみ）。');save();renderDrafts();refreshBadges();
  });
  $('i4DraftList')?.addEventListener('click',e=>{
    const i=e.target.closest?.('[data-dr-ins]'),d=e.target.closest?.('[data-dr-del]');
    if(i){const x=S.drafts.find(v=>v.id===i.dataset.drIns);if(x)insert(x.text)}
    if(d){S.drafts=S.drafts.filter(v=>v.id!==d.dataset.drDel);save();renderDrafts()}
  });

  /* ---------- 10 todo ---------- */
  function renderTodos(){
    const box=$('i4TodoList');if(!box)return;box.replaceChildren();
    const done=S.todos.filter(t=>t.done).length;txt('i4TodoNote',S.todos.length?('進捗 '+done+' / '+S.todos.length):'タスクを追加してください（最大20件）。');
    for(const t of S.todos){
      const row=mk('label','inmu-w4-item'),cb=mk('input');cb.type='checkbox';cb.checked=t.done;cb.dataset.todoId=t.id;cb.setAttribute('aria-label',t.text+'を完了にする');
      const c=mk('div');const sp=mk('span','',t.text);if(t.done)sp.style.textDecoration='line-through';c.append(sp);
      const del=mk('button','','削除');del.type='button';del.dataset.todoDel=t.id;row.append(cb,c,del);box.append(row);
    }
  }
  const addTodo=()=>{const v=clean($('i4TodoIn')?.value,60);if(!v||S.todos.length>=20)return;S.todos.push({id:'t'+Date.now().toString(36)+Math.floor(Math.random()*1e4),text:v,done:false});$('i4TodoIn').value='';save();renderTodos()};
  $('i4TodoAdd')?.addEventListener('click',addTodo);
  $('i4TodoIn')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addTodo()}});
  $('i4TodoList')?.addEventListener('click',e=>{
    const d=e.target.closest?.('[data-todo-del]');if(d){e.preventDefault();S.todos=S.todos.filter(t=>t.id!==d.dataset.todoDel);save();renderTodos()}
  });
  $('i4TodoList')?.addEventListener('change',e=>{
    const id=e.target?.dataset?.todoId;if(!id)return;const t=S.todos.find(x=>x.id===id);if(!t)return;
    t.done=!!e.target.checked;if(t.done)S.todoDone++;save();renderTodos();refreshBadges();
  });
  $('i4TodoClear')?.addEventListener('click',()=>{S.todos=S.todos.filter(t=>!t.done);save();renderTodos()});
  $('i4TodoInsert')?.addEventListener('click',()=>{if(!S.todos.length)return;const d=S.todos.filter(t=>t.done).length;insert('✅ TODO '+d+'/'+S.todos.length+' 完了')});

  /* ---------- 11 calculator ---------- */
  function renderCalcHist(){
    const box=$('i4CalcHist');if(!box)return;box.replaceChildren();
    for(const h of S.calcHist){const b=mk('button','',h);b.type='button';b.dataset.calcIns=h;box.append(b)}
  }
  function runCalc(){
    const src=String($('i4CalcIn')?.value||'');
    try{const r=calc(src);const line=src.trim()+' = '+r;txt('i4CalcOut',String(r));S.calcCount++;S.calcHist=[line,...S.calcHist.filter(x=>x!==line)].slice(0,10);save();renderCalcHist();refreshBadges();window.__i4CalcLast=line}
    catch{txt('i4CalcOut','計算できません（数字と + - * / % ^ ( ) のみ）');window.__i4CalcLast=''}
  }
  $('i4CalcRun')?.addEventListener('click',runCalc);
  $('i4CalcIn')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();runCalc()}});
  $('i4CalcInsert')?.addEventListener('click',()=>insert(window.__i4CalcLast||''));
  $('i4CalcHist')?.addEventListener('click',e=>{const b=e.target.closest?.('[data-calc-ins]');if(b)insert(b.dataset.calcIns)});

  /* ---------- 12 habits ---------- */
  const dayKeyAgo=n=>{try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date(Date.now()-n*86400000))}catch{return new Date(Date.now()-n*86400000).toISOString().slice(0,10)}};
  function habitStreak(h){let n=0,i=h.days.includes(dayKeyAgo(0))?0:1;while(h.days.includes(dayKeyAgo(i))&&n<400){n++;i++}return n}
  function renderHabits(){
    const box=$('i4HabitList');if(!box)return;box.replaceChildren();
    if(!S.habits.length){box.append(mk('small','inmu-w4-note','習慣を追加すると、直近7日を記録できます（最大6件）。'));return}
    const today=dayKeyAgo(0);
    for(const h of S.habits){
      const row=mk('div','inmu-w4-item'),c=mk('div');c.append(mk('b','',h.name+'  🔥'+habitStreak(h)+'日'));
      const dots=mk('span');dots.style.letterSpacing='3px';dots.textContent=[6,5,4,3,2,1,0].map(n=>h.days.includes(dayKeyAgo(n))?'■':'□').join('');dots.title='左が6日前、右が今日';c.append(dots);
      const tg=mk('button','',h.days.includes(today)?'今日 ✓':'今日やった');tg.type='button';tg.dataset.habTog=h.id;
      const del=mk('button','','削除');del.type='button';del.dataset.habDel=h.id;row.append(c,tg,del);box.append(row);
    }
  }
  $('i4HabitAdd')?.addEventListener('click',()=>{const v=clean($('i4HabitIn')?.value,16);if(!v||S.habits.length>=6)return;S.habits.push({id:'h'+Date.now().toString(36)+Math.floor(Math.random()*1e4),name:v,days:[]});$('i4HabitIn').value='';save();renderHabits()});
  $('i4HabitList')?.addEventListener('click',e=>{
    const t=e.target.closest?.('[data-hab-tog]'),d=e.target.closest?.('[data-hab-del]'),today=dayKeyAgo(0);
    if(t){const h=S.habits.find(x=>x.id===t.dataset.habTog);if(h){h.days=h.days.includes(today)?h.days.filter(k=>k!==today):[...h.days,today].sort().slice(-60);save();renderHabits();refreshBadges()}}
    if(d){S.habits=S.habits.filter(x=>x.id!==d.dataset.habDel);save();renderHabits()}
  });

  /* ---------- restore hook / init ---------- */
  window.addEventListener('inmu:restored',()=>{load();applyUi();renderSnips();renderEmoji();renderCd();renderXp();renderDrafts();renderTodos();renderCalcHist();renderHabits();timerResume();refreshBadges()});
  window.addEventListener('pagehide',()=>{clearInterval(tTimer);clearInterval(cdInterval);try{if(actx&&actx.state!=='closed')actx.close()}catch{}},{once:true});
  applyUi();renderSnips();renderEmoji();renderCd();renderXp();renderDrafts();renderTodos();renderCalcHist();renderHabits();timerResume();refreshBadges();
  txt('i4TimerNote','完了回数 '+S.timerDone+' 回');
  window.fmInmuWorld4={version:'7.15.2',tools:12,localOnly:true,autoPost:false,openPalette:openPal,getUi:()=>({...S.ui})};
}

/* ==== 管理者バッジ: 明示的な接続 + 管理者アカウント所有者チェック ==== */
(function(){
  'use strict';
  var API=(()=>{try{const u=new URL(window.FOAMIA_CHAT_WORKER_BASE);return u.origin==="https://foamia-ai.stpr.workers.dev"?"https://foamia-ai.stpr.workers.dev":"https://foamia-ai.stpr.workers.dev"}catch(e){return"https://foamia-ai.stpr.workers.dev"}})();
  window.__fmBadgeSet=new Set();
  window.__fmMarkMap=new Map();
  window.__fmBadgeEl=function(kind){
    var conf={'blue':['#1a73e8','Foamia Chat 認証済みアカウント'],'red':['#d93025','Foamia Chat 要注意アカウント'],'gray':['#80868b','Foamia Chat 管理者']}[kind]||['#1a73e8','Foamia Chat 管理者'];
    var s=document.createElement('span');s.className='admin-badge';s.setAttribute('data-mark',kind||'legacy');s.title=conf[1];
    s.setAttribute('role','img');s.setAttribute('aria-label',conf[1]);
    s.innerHTML='<svg viewBox="0 0 24 24" width="13" height="13" style="display:block" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="'+conf[0]+'"/><path d="M8.2 12.5l2.5 2.5 5.1-5.6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return s;
  };
  function badgeKindForAuthor(author){
    var id=String(author||'');if(!id)return '';
    var mark=window.__fmMarkMap&&window.__fmMarkMap.get(id);
    if(['blue','red','gray'].indexOf(mark)>=0)return mark;
    return window.__fmBadgeSet&&window.__fmBadgeSet.has(id)?'blue':'';
  }
  function directBadge(node){
    if(!node)return null;
    for(var i=0;i<node.children.length;i++)if(node.children[i].classList&&node.children[i].classList.contains('admin-badge'))return node.children[i];
    return null;
  }
  window.__fmAppendIdentityBadge=function(node,author){
    if(!node)return;
    var kind=badgeKindForAuthor(author),cur=directBadge(node);
    if(!kind){if(cur)cur.remove();return;}
    if(cur&&cur.getAttribute('data-mark')===kind)return;
    if(cur)cur.remove();
    node.appendChild(window.__fmBadgeEl(kind));
  };
  function applyNode(el){
    if(!el||el.nodeType!==1)return;
    var author=el.getAttribute('data-author');if(!author)return;
    var legacyHolder=el.querySelector(':scope > .message-badge-holder');if(legacyHolder)legacyHolder.remove();
    var meta=el.querySelector(':scope > .message-meta');
    if(!meta){
      meta=document.createElement('div');
      meta.className='message-meta'+(el.classList.contains('mine')?' mine-meta':'');
      meta.textContent=String(el.getAttribute('data-sender-name')||'ゲスト');
      el.insertBefore(meta,el.firstChild);
    }
    var old=meta.querySelector('.admin-badge');if(old)old.remove();
    var want=badgeKindForAuthor(author);
    // The grouped class hides this entire name row; only the first message in a consecutive group gets a mark.
    if(!want||el.classList.contains('grouped'))return;
    meta.appendChild(window.__fmBadgeEl(want));
  }
  function applyAll(){
    document.querySelectorAll('.message[data-author]').forEach(applyNode);
    document.querySelectorAll('.fm-user-name').forEach(function(node){
      var row=node.closest('[data-uid]');if(row)window.__fmAppendIdentityBadge(node,row.getAttribute('data-uid'));
    });
  }
  window.__fmBadgeApply=applyAll;
  window.__fmBadgeApplyNode=applyNode;
  var pending=false,pendingNodes=new Set();
  function scheduleApply(mutations){
    if(Array.isArray(mutations)){
      var found=false;
      for(var i=0;i<mutations.length;i++){
        var added=mutations[i].addedNodes;
        for(var j=0;j<added.length;j++){
          var n=added[j];
          if(n&&n.nodeType===1&&n.classList&&n.classList.contains('message')&&n.hasAttribute('data-author')){
            pendingNodes.add(n);found=true;
          }
        }
      }
      if(!found)return;
    }
    if(pending)return;
    pending=true;
    setTimeout(function(){
      pending=false;
      if(pendingNodes.size){pendingNodes.forEach(applyNode);pendingNodes.clear();}
      else applyAll();
    },180);
  }
  function localGet(key){if(key==='fc-admin-session'){try{var token=sessionStorage.getItem(key)||'';localStorage.removeItem(key);return token;}catch(e){return '';}}try{return localStorage.getItem(key)||'';}catch(e){return '';}}
  function localRemove(key){if(key==='fc-admin-session'){try{sessionStorage.removeItem(key);}catch(e){}}try{localStorage.removeItem(key);}catch(e){}}
  // Badge state is authoritative in D1. Keep a bounded last-known-good browser
  // snapshot so a deploy, refresh or temporary Worker outage does not erase marks.
  // This cache is display-only and is never used for authorization or server access.
  var BADGE_CACHE_KEY='foamia-public-badge-cache-v1',BADGE_CACHE_TTL=7*24*60*60*1000;
  function validBadgeId(id){return typeof id==='string'&&/^u_[a-f0-9]{20}$/.test(id);}
  function applyBadgeState(authors,marks){
    window.__fmBadgeSet=new Set(authors.filter(validBadgeId));
    window.__fmMarkMap=new Map();
    if(marks&&typeof marks==='object'&&!Array.isArray(marks))Object.keys(marks).forEach(function(k){
      if(validBadgeId(k)&&['blue','red','gray'].indexOf(marks[k])>=0)window.__fmMarkMap.set(k,marks[k]);
    });
    applyAll();
  }
  var badgeFetchedAt=0,badgePending=null;
  function restoreBadgeCache(){
    try{
      var cached=JSON.parse(localStorage.getItem(BADGE_CACHE_KEY)||'null');
      if(!cached||!Number.isFinite(cached.savedAt)||Date.now()-cached.savedAt<0||Date.now()-cached.savedAt>BADGE_CACHE_TTL||!Array.isArray(cached.authors))return;
      /* 9.1.9.36: キャッシュはWorker障害時の表示繋ぎ専用。キャッシュの保存時刻で
         badgeFetchedAt を進めると、承認直後の認証マークが最大10分間出ない
         （再読み込みしてもキャッシュ時刻が新しいため新規フェッチがスキップされ続ける）。
         復元した時刻ではスロットを進めず、ロード時は必ず1回フェッチしに行く。 */
      applyBadgeState(cached.authors,cached.marks||{});
    }catch(e){}
  }
  function saveBadgeCache(authors,marks){
    try{localStorage.setItem(BADGE_CACHE_KEY,JSON.stringify({savedAt:Date.now(),authors:authors,marks:marks}));}catch(e){}
  }
  function fetchBadges(force){
    if(badgePending)return force?badgePending.then(function(){return fetchBadges(true);},function(){return fetchBadges(true);}):badgePending;
    if(!force&&(document.hidden||navigator.onLine===false||Date.now()-badgeFetchedAt<600000))return;
    badgePending=fetch(API+'/__ctl/badges',{cache:'no-store',credentials:'omit',redirect:'error'})
      .then(function(r){if(!r.ok)throw new Error('badge list unavailable');return r.json();})
      .then(function(d){
        if(!d||d.ok!==true||!Array.isArray(d.authors))throw new Error('invalid badge response');
        var authors=d.authors.filter(validBadgeId),marks=d.marks&&typeof d.marks==='object'&&!Array.isArray(d.marks)?d.marks:{};
        applyBadgeState(authors,marks);
        badgeFetchedAt=Date.now();
        saveBadgeCache(authors,Object.fromEntries(window.__fmMarkMap.entries()));
      })
      .catch(function(){
        // Keep the last confirmed snapshot. A successful empty response from D1,
        // not a transport or parsing failure, is what removes a badge.
      }).finally(function(){badgePending=null;});
    return badgePending;
  }
  restoreBadgeCache();
  window.__fmBadgeFetch=function(){return fetchBadges(true);};
  function refreshBadges(){fetchBadges(false);}
  if(document.documentElement.dataset.foamiaAiStandalone!=="true"){
    refreshBadges();
    setInterval(refreshBadges,600000);
    document.addEventListener('visibilitychange',function(){if(!document.hidden)refreshBadges();});
    window.addEventListener('online',refreshBadges);
    /* 9.1.9.36: ログイン/ログアウトで自分の名義が変わったら認証マークを即座に引き直す。
       承認 → ログインの直後に自分の青バッジが出ない問題の一部はこれで即時化される。 */
    window.addEventListener('foamia:account-auth-changed',function(){try{fetchBadges(true)}catch(e){}});
  }
  var inner=document.getElementById('messagesInner');
  if(inner&&window.MutationObserver)new MutationObserver(scheduleApply).observe(inner,{childList:true});

  var adminToken=localGet('fc-admin-session');
  if(!adminToken)return;
  function adminRequest(path,payload){
    return fetch(API+'/__ctl/'+path,{
      method:'POST',cache:'no-store',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+adminToken},
      body:JSON.stringify(payload)
    }).then(function(r){return r.json().then(function(d){if(r.status===401)localRemove('fc-admin-session');if(!r.ok||!d||d.ok!==true)throw new Error(d&&d.error||'管理者設定を保存できませんでした');return d;});});
  }
  function createButton(label,secondary){
    var b=document.createElement('button');b.type='button';b.className='filter-chip';b.textContent=label;
    if(secondary)b.style.marginLeft='6px';return b;
  }
  function mountAdminBadgeRow(){
    var pane=document.getElementById('set-sec');
    if(!pane||document.getElementById('adminBadgeRow'))return;
    var row=document.createElement('div');row.className='settings-row';row.id='adminBadgeRow';
    var left=document.createElement('div');var title=document.createElement('strong');title.textContent='管理者バッジ';
    var sub=document.createElement('div');sub.className='muted';
    sub.textContent='指定Discordサーバーのメンバーとして確認されたアカウントに接続したチャットIDだけに青いチェックを表示します。';
    left.append(title,sub);row.appendChild(left);
    var controls=document.createElement('div');controls.style.display='flex';controls.style.flexWrap='wrap';controls.style.gap='6px';
    var primary=createButton('確認中…');primary.disabled=true;controls.appendChild(primary);row.appendChild(controls);pane.appendChild(row);

    var clientToken=localGet('foamia-secret-token');
    if(!clientToken){sub.textContent='チャット端末IDを読み込めません。チャット画面を再読み込みしてください。';primary.textContent='利用できません';return;}
    adminRequest('admin/badge/me',{clientToken:clientToken}).then(function(state){
      primary.disabled=false;
      if(state.ownerMismatch){
        sub.textContent='このチャットIDは別の管理者アカウントに接続済みです。誤表示を防ぐため、このアカウントからは変更できません。';
        primary.textContent='接続先が異なります';primary.disabled=true;return;
      }
      var linked=!!state.linked,show=!!state.show;
      function render(){
        controls.replaceChildren();
        if(!linked){
          sub.textContent='このチャットIDはまだ接続されていません。接続はボタンを押したときだけ行います。';
          var connect=createButton('このIDを接続');
          connect.addEventListener('click',function(){
            connect.disabled=true;connect.textContent='接続中…';
            adminRequest('admin/badge/link',{clientToken:clientToken,show:true}).then(function(){
              linked=true;show=true;fetchBadges(true);render();
            }).catch(function(error){connect.disabled=false;connect.textContent='このIDを接続';sub.textContent=error.message;});
          });controls.appendChild(connect);return;
        }
        sub.textContent='接続済みです。青いチェックの表示・非表示を切り替えられます。';
        var toggle=createButton(show?'表示中':'非表示');
        toggle.setAttribute('aria-pressed',show?'true':'false');
        toggle.addEventListener('click',function(){
          var next=!show;toggle.disabled=true;
          adminRequest('admin/badge/link',{clientToken:clientToken,show:next}).then(function(){show=next;fetchBadges(true);render();})
            .catch(function(error){toggle.disabled=false;sub.textContent=error.message;});
        });
        var unlink=createButton('接続解除',true);
        unlink.addEventListener('click',function(){
          if(!window.confirm('このチャットIDと管理者アカウントの接続を解除しますか？'))return;
          unlink.disabled=true;
          adminRequest('admin/badge/unlink',{clientToken:clientToken}).then(function(){linked=false;show=false;fetchBadges(true);render();})
            .catch(function(error){unlink.disabled=false;sub.textContent=error.message;});
        });
        controls.append(toggle,unlink);
      }
      render();
    }).catch(function(error){
      primary.textContent='確認できません';primary.disabled=true;
      sub.textContent=error.message||'管理者設定を取得できませんでした。';
    });
  }

  fetch(API+'/__ctl/auth/status',{headers:{'Authorization':'Bearer '+adminToken},cache:'no-store'})
    .then(function(r){if(!r.ok){localRemove('fc-admin-session');throw new Error('not-admin');}return r.json();})
    .then(function(d){if(!d||!d.ok||!d.admin){localRemove('fc-admin-session');return;}
      mountAdminBadgeRow();
      if(document.body&&window.MutationObserver){
        var observer=new MutationObserver(function(){mountAdminBadgeRow();});
        observer.observe(document.body,{childList:true,subtree:true});
        setTimeout(function(){observer.disconnect();},10000);
      }
    }).catch(function(){});
})();

;document.addEventListener("click",e=>{const t=e.target;if(!(t instanceof HTMLImageElement)||!/\/assets\/sarashina-bot\.png$/.test(t.src)||t.closest("#mentionPopup"))return;e.preventDefault();e.stopImmediatePropagation();window.open("/sarashina","_blank","noopener,noreferrer")},true);
