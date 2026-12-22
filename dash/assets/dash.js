/* Foamia モデレーター UI デモ（/dash）— 共通JS（複数ページ共通）
   本番の権限・判定には組み込まれていない。ネットワーク送信は一切しない。
   本番仕様メモ:
   - モデレーターの場所は /dash。Tier 810（アドミン）は /admin からログインしたとき限定で表示する。
   - 一般ユーザー（Tierなし）には通報の内容・件数・操作ログを一切表示しない。
     本番ではサーバー側で通報データを送らないこと（画面で隠すだけにしない）。
   - アカウントへのTier付与・剥奪は /admin 管理コンソールからだけ行う。/dash では変更できない。 */
"use strict";
var BASE="/dash";
var SHIELD='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>';
var CHECK='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
var LOCK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 2-2 2 2 0 0 1-2 2zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/></svg>';
var VERIFIED='<span class="verified" title="認証マーク"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.7 14.5 4l3.3-.5 1 3.2 3 1.5-1.3 3.1 1.3 3.1-3 1.5-1 3.2-3.3-.5L12 22.3 9.5 20l-3.3.5-1-3.2-3-1.5L3.5 12.7 2.2 9.6l3-1.5 1-3.2 3.3.5z"/><path d="m10.6 15.6-2.7-2.7 1.1-1.1 1.6 1.6 4.4-4.4 1.1 1.1z" fill="#fff"/></svg></span>';
function icon(path,size){return '<svg width="'+(size||22)+'" height="'+(size||22)+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+path+'"/></svg>';}
var IC={
 menu:"M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
 search:"M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z",
 close:"M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
 apps:"M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm6 6h4v-4h-4v4z",
 bell:"M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6v-5c0-3.07-1.63-5.64-4.5-6.32V4a2.5 2.5 0 0 0-5 0v.68C6.64 5.36 5 7.92 5 11v5l-2 2v1h18v-1l-2-2z",
 help:"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 17h-2v-2h2zm2.07-7.75-.9.92A3.99 3.99 0 0 0 13 15h-2v-.5a3.5 3.5 0 0 1 1.17-2.83l1.24-1.26A1.996 1.996 0 1 0 10 9H8a4 4 0 1 1 8 0 3.21 3.21 0 0 1-.93 2.25z",
 dash:"M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
 flag:"M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z",
 people:"M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a4 4 0 1 0-1.34-7.76A6 6 0 0 1 8 7a6 6 0 0 1-1.34 3.76A4 4 0 0 0 8 11zm8 2c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z",
 shield:"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
 history:"M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v3l5-4-5-4v3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
 settings:"M19.14 12.94a7.07 7.07 0 0 0 0-1.88l2.03-1.58-1.93-3.34-2.4.96a7.03 7.03 0 0 0-1.62-.94L14.85 3h-3.7l-.37 2.6a7.03 7.03 0 0 0-1.62.94l-2.4-.96-1.93 3.34 2.03 1.58a7.07 7.07 0 0 0 0 1.88l-2.03 1.58 1.93 3.34 2.4-.96c.49.38 1.03.7 1.62.94l.37 2.6h3.7l.37-2.6c.59-.24 1.13-.56 1.62-.94l2.4.96 1.93-3.34-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6z",
 done:"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
 block:"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5 13.59L7.41 6 6 7.41 15.59 17 17 15.59zM12 20a8 8 0 1 1 8-8 8 8 0 0 1-8 8z",
 clock:"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z",
 esc:"M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z",
 dark:"M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
 light:"M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z",
 back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
 chevR:"M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z",
 chevL:"M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
 more:"M12 8a2 2 0 1 0-2-2 2 2 0 0 0 2 2zm0 2a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm0 6a2 2 0 1 0 2 2 2 2 0 0 0-2-2z",
 tune:"M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
 sort:"M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z",
 chat:"M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",
 warn:"M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v5h2v-5z",
 admin:"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18 7 3.11V11c0 4.52-2.98 8.78-7 9.93C7.98 19.78 5 15.52 5 11V6.29l7-3.11zM11 7h2v6h-2V7zm0 8h2v2h-2v-2z",
 personAdd:"M15 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
 download:"M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
 refresh:"M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
 music:"M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
 star:"M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
 gift:"M20 6h-2.18A3 3 0 0 0 12 3a3 3 0 0 0-5.82 3H4a2 2 0 0 0-2 2v2h20V8a2 2 0 0 0-2-2zm-8-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM2 12v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8H2zm9 8H5v-6h6v6zm8 0h-6v-6h6v6z",
 blocks:"M20 2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-9 4h2v2h-2V6zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2zm-4-8h2v2H7V6zm0 4h2v2H7v-2zm0 4h2v2H7v-2zm8-8h2v2h-2V6zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2z",
 spark:"M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zm7 11 .9 3.1L23 17l-3.1.9L19 21l-.9-3.1L15 17l3.1-.9L19 13zM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15z"
};
var NAV=[
 {id:"overview",label:"概要",href:BASE,icon:IC.dash},
 {id:"reports",label:"通報",href:BASE+"/reports",icon:IC.flag,count:true},
 {id:"members",label:"メンバー",href:BASE+"/members",icon:IC.people},
 {id:"permissions",label:"権限",href:BASE+"/permissions",icon:IC.shield},
 {id:"logs",label:"操作ログ",href:BASE+"/logs",icon:IC.history},
 {id:"settings",label:"設定",href:BASE+"/settings",icon:IC.settings}
];
var TIERS=[
 {id:0,label:"一般",name:"一般ユーザー",cls:"none",desc:"モデレーター権限なし。通報キューや管理操作は見えません。"},
 {id:1,label:"Tier 1",name:"Tier 1 モデレーター",cls:"t1",desc:"通報の確認と一次対応。対応済み・エスカレーションができます。"},
 {id:2,label:"Tier 2",name:"Tier 2 モデレーター",cls:"t2",desc:"投稿削除と短時間ミュートまで対応できます。"},
 {id:3,label:"Tier 3",name:"Tier 3 モデレーター",cls:"t3",desc:"ブロック・長期制限と制限解除まで対応できます。"},
 {id:810,label:"Tier 810",name:"アドミン（Tier 810）",cls:"t810",desc:"全権限。Tierの付与・剥奪、管理設定、すべてのログ閲覧ができます。/adminからログインしたとき限定で表示されます。"}
];
var PERM_GROUPS=[
 {group:"通報対応",perms:[
  {op:"通報の確認",sub:"通報キュー・対象投稿・前後の文脈の閲覧",min:1},
  {op:"対応済み／エスカレーション",sub:"一次対応の記録、上位Tierへの引き継ぎ",min:1},
  {op:"担当者の割り当て",sub:"自分・他のモデレーターへの割り当て",min:1},
  {op:"対応メモの記入",sub:"通報ごとの内部メモ（一般には非表示）",min:1}]},
 {group:"投稿・ユーザーへの措置",perms:[
  {op:"投稿の削除",sub:"システム削除として表示",min:2},
  {op:"画像の削除",sub:"添付画像だけを取り除く",min:2},
  {op:"ミュート（短時間）",sub:"5分〜1時間の投稿制限",min:2},
  {op:"ミュート（長期）",sub:"1日以上の投稿制限",min:3},
  {op:"ブロック／長期制限",sub:"無期限を含む重い制限",min:3},
  {op:"制限の解除",sub:"ミュート・ブロックの取り消し",min:3},
  {op:"ユーザー履歴の閲覧",sub:"過去の通報・制限・名前変更の履歴",min:2}]},
 {group:"運営",perms:[
  {op:"Tierの付与・剥奪",sub:"admin管理コンソールからだけ付与・剥奪できる",min:810},
  {op:"管理設定・全ログ",sub:"メンテナンス、エラー対応、監査ログ",min:810},
  {op:"エラーデバッグの閲覧",sub:"システムエラーの集約レポート",min:810}]}
];
var CATS=["すべて","荒らし","連投","不適切画像","なりすまし","個人情報","宣伝","ハラスメント","その他"];
var STATUS={open:{label:"未対応",cls:"st-open"},check:{label:"確認中",cls:"st-check"},esc:{label:"エスカレーション中",cls:"st-esc"},done:{label:"対応済み",cls:"st-done"}};
var SEV={3:{label:"重要度 高",cls:"sev-high"},2:{label:"重要度 中",cls:"sev-mid"},1:{label:"重要度 低",cls:"sev-low"}};
var REPORTS=[
 {id:"R-1042",target:"スパム太郎",color:"#b3261e",room:"general",ago:"4分前",ageMin:4,cat:"連投",sev:3,status:"open",count:8,assignee:null,body:"同じリンクを20回以上貼っています。止めてと言っても止まりません。",post:"【宣伝】無料でポイントがもらえるサイトはこちら！！今すぐ登録！！（同文を連投）",reasons:["連投・スパム","宣伝リンクの繰り返し","注意しても止まらない"],hist:{reports:14,mutes:3,blocks:0,joined:"2026-11-02"},timeline:[["12-22 21:01","generalで同文を連投開始"],["12-20 19:44","5分ミュート（連投）"],["12-18 22:10","投稿削除（宣伝）"]]},
 {id:"R-1041",target:"そら",color:"#9334e6",room:"study",ago:"18分前",ageMin:18,cat:"不適切画像",sev:3,status:"esc",count:5,assignee:"ゆき",body:"画像が安全確認で止まったあとも、名前を変えて投稿を続けているみたいです。",post:"（画像投稿：安全確認でブロック済み）名前を変えて再投稿の疑い",reasons:["不適切画像","制限回避の疑い"],hist:{reports:6,mutes:2,blocks:0,joined:"2026-10-19"},timeline:[["12-22 20:52","画像が安全確認でブロック"],["12-22 20:55","表示名を変更して再投稿の疑い"],["12-21 23:31","不適切画像で10分ミュート"]]},
 {id:"R-1040",target:"運営っぽい人",color:"#5f6368",room:"game",ago:"32分前",ageMin:32,cat:"なりすまし",sev:3,status:"open",count:4,assignee:null,body:"運営っぽい名前で「パスワードを教えて」と言ってる人がいました。",post:"運営です。確認のためパスワードと復元フレーズを送ってください。",reasons:["なりすまし","個人情報の聞き出し"],hist:{reports:4,mutes:0,blocks:0,joined:"2026-12-22"},timeline:[["12-22 20:38","アカウント作成"],["12-22 20:41","gameで聞き出し投稿"]]},
 {id:"R-1039",target:"あかり",color:"#e8710a",room:"general",ago:"47分前",ageMin:47,cat:"荒らし",sev:2,status:"check",count:3,assignee:"はる",body:"同じ文を何回も貼ってる人がいます。ルームが流れちゃって会話できないです。",post:"（対象は別ユーザー）会話に割り込んで煽る投稿が続いています",reasons:["荒らしの疑い","会話の妨害"],hist:{reports:2,mutes:0,blocks:0,joined:"2026-09-14"},timeline:[["12-22 20:23","通報を受付"],["12-22 20:30","はる が確認中"]]},
 {id:"R-1038",target:"みなと",color:"#188038",room:"music",ago:"1時間前",ageMin:64,cat:"宣伝",sev:1,status:"open",count:2,assignee:null,body:"自分の動画の宣伝だけして退出する人が何度か来ています。",post:"チャンネル登録お願いします！（リンク）",reasons:["宣伝のみの投稿"],hist:{reports:3,mutes:1,blocks:0,joined:"2026-12-01"},timeline:[["12-22 20:06","musicで宣伝投稿"],["12-19 21:12","投稿削除（宣伝）"]]},
 {id:"R-1037",target:"kaito_99",color:"#0b57d0",room:"general",ago:"1時間前",ageMin:78,cat:"ハラスメント",sev:2,status:"open",count:3,assignee:null,body:"特定の人を名指しでからかう投稿が続いています。本人が嫌がっています。",post:"また来たｗｗ 空気読めないやつｗｗ（名指しで繰り返し）",reasons:["嫌がらせ","名指しのからかい"],hist:{reports:5,mutes:1,blocks:0,joined:"2026-08-30"},timeline:[["12-22 19:52","名指し投稿"],["12-15 20:03","5分ミュート（暴言）"]]},
 {id:"R-1036",target:"ゆう",color:"#9334e6",room:"study",ago:"2時間前",ageMin:121,cat:"個人情報",sev:3,status:"check",count:2,assignee:"れん",body:"他人の学校名と本名らしきものを投稿していました。すぐ消してほしいです。",post:"（個人情報を含む投稿：詳細は伏せています）",reasons:["個人情報の投稿"],hist:{reports:1,mutes:0,blocks:0,joined:"2026-11-25"},timeline:[["12-22 19:09","通報を受付"],["12-22 19:12","れん が確認中"]]},
 {id:"R-1035",target:"botっぽい人",color:"#5f6368",room:"general",ago:"3時間前",ageMin:183,cat:"連投",sev:2,status:"done",count:6,assignee:"ゆき",body:"一定間隔で同じ挨拶を投稿し続けていました。",post:"こんにちは！（約30秒間隔で繰り返し）",reasons:["自動投稿の疑い","連投"],hist:{reports:9,mutes:4,blocks:1,joined:"2026-10-05"},timeline:[["12-22 18:07","ゆき がミュート"],["12-22 18:09","対応済みに変更"]]},
 {id:"R-1034",target:"はな",color:"#e8710a",room:"oekaki",ago:"4時間前",ageMin:245,cat:"その他",sev:1,status:"open",count:1,assignee:null,body:"ルームの話題と関係ない画像が何枚か貼られています。悪意はなさそうです。",post:"（話題と無関係な画像を数枚投稿）",reasons:["話題違い"],hist:{reports:1,mutes:0,blocks:0,joined:"2026-12-10"},timeline:[["12-22 17:05","通報を受付"]]},
 {id:"R-1033",target:"ren_2",color:"#188038",room:"game",ago:"5時間前",ageMin:302,cat:"荒らし",sev:2,status:"esc",count:4,assignee:"はる",body:"負けた腹いせに暴言と連投をしています。ミュート後も別名で来ました。",post:"ざこｗｗｗ（暴言＋連投）",reasons:["暴言","制限回避の疑い"],hist:{reports:7,mutes:3,blocks:0,joined:"2026-07-21"},timeline:[["12-22 16:08","5分ミュート"],["12-22 16:20","別名で再投稿の疑い"],["12-22 16:25","Tier 2へエスカレーション"]]},
 {id:"R-1032",target:"さくら",color:"#b3261e",room:"general",ago:"昨日",ageMin:1500,cat:"ハラスメント",sev:1,status:"done",count:2,assignee:"はる",body:"きつい言い方の投稿がありました。話し合いで収まりました。",post:"（きつい言い方の投稿）",reasons:["暴言"],hist:{reports:2,mutes:0,blocks:0,joined:"2026-06-11"},timeline:[["12-21 22:40","はる が注意喚起"],["12-21 23:02","対応済みに変更"]]},
 {id:"R-1031",target:"unknown",color:"#5f6368",room:"music",ago:"昨日",ageMin:1700,cat:"不適切画像",sev:2,status:"done",count:3,assignee:"れん",body:"不適切な画像が投稿されていました。",post:"（画像投稿：削除済み）",reasons:["不適切画像"],hist:{reports:3,mutes:1,blocks:0,joined:"2026-12-20"},timeline:[["12-21 19:18","れん が画像を削除"],["12-21 19:20","対応済みに変更"]]}
];
var PEOPLE=[
 {name:"すとばなな",color:"#0b57d0",tier:810,meta:"Slack参加による管理者",active:"いま",on:true,handled:128,verified:true},
 {name:"ふぉあみあ",color:"#e8710a",tier:810,meta:"Slack参加による管理者",active:"2時間前",on:false,handled:41,verified:true},
 {name:"れん",color:"#188038",tier:3,meta:"アカウント付与 ・ 2026-12-20",active:"12分前",on:true,handled:86,verified:true},
 {name:"ゆき",color:"#9334e6",tier:2,meta:"アカウント付与 ・ 2026-12-18",active:"34分前",on:true,handled:57,verified:false},
 {name:"はる",color:"#b3261e",tier:1,meta:"アカウント付与 ・ 2026-12-15",active:"1時間前",on:false,handled:23,verified:false},
 {name:"そら",color:"#0b57d0",tier:1,meta:"アカウント付与 ・ 2026-12-21",active:"昨日",on:false,handled:4,verified:false},
 {name:"かい",color:"#5f6368",tier:0,meta:"一般ユーザー",active:"5分前",on:true,handled:0,verified:false},
 {name:"みお",color:"#188038",tier:0,meta:"一般ユーザー",active:"昨日",on:false,handled:0,verified:true}
];
var CHAT=[
 {name:"はる",color:"#b3261e",tier:1,time:"21:02",text:"通報ありがとうございます。確認しますね。",verified:false},
 {name:"ゆき",color:"#9334e6",tier:2,time:"21:03",text:"連投の投稿は削除しました。少し様子を見ます。",verified:false},
 {name:"れん",color:"#188038",tier:3,time:"21:05",text:"制限回避が続いたのでブロックしました。異議があればフォームからどうぞ。",verified:true},
 {name:"すとばなな",color:"#0b57d0",tier:810,time:"21:06",text:"対応ありがとう。ログは管理側で確認できるようにしてあります。",verified:true},
 {name:"かい",color:"#5f6368",tier:0,time:"21:07",text:"ありがとうございます！助かりました。",verified:false},
 {name:"システム",color:"#5f6368",tier:-1,time:"21:08",text:"この投稿はシステムにより削除されました",verified:false}
];
var PATTERNS=[
 {id:"full",label:"バッジ全体",note:"名前の横に「Tier 2」のようなバッジ全体を表示する案。役割が一番分かりやすい一方、名前の行が長くなります。"},
 {id:"icon",label:"アイコンのみ",note:"盾アイコンだけを表示し、色でTierを表す案。マウスを乗せる／タップすると説明が出ます。"},
 {id:"verified",label:"認証マーク併記",note:"認証マークとTierバッジを両方表示する案。認証済みかどうかとモデレーター権限を区別できます。"},
 {id:"bubble",label:"吹き出し強調",note:"モデレーターの投稿だけ吹き出しで強調する案。対応の告知が見つけやすくなります。"}
];
var LOGS=[
 {who:"れん",tier:3,kind:"制限",what:"ユーザーをブロック（制限回避）",when:"2026-12-22 21:05"},
 {who:"ゆき",tier:2,kind:"対応",what:"投稿を削除（連投）",when:"2026-12-22 21:03"},
 {who:"はる",tier:1,kind:"対応",what:"通報 R-1033 をTier 2へエスカレーション",when:"2026-12-22 16:25"},
 {who:"ゆき",tier:2,kind:"制限",what:"botっぽい人 をミュート（自動投稿の疑い）",when:"2026-12-22 18:07"},
 {who:"れん",tier:3,kind:"対応",what:"不適切画像を削除（R-1031）",when:"2026-12-21 19:18"},
 {who:"すとばなな",tier:810,kind:"Tier変更",what:"そら に Tier 1 を付与",when:"2026-12-21 20:14"},
 {who:"すとばなな",tier:810,kind:"Tier変更",what:"はる に Tier 1 を付与",when:"2026-12-15 19:40"},
 {who:"システム",tier:0,kind:"システム",what:"連投検知で自動ミュート（5分）",when:"2026-12-22 20:58"},
 {who:"システム",tier:0,kind:"システム",what:"不適切画像を安全確認でブロック",when:"2026-12-22 20:52"}
];
var LOG_KINDS=["すべて","対応","制限","Tier変更","システム"];

/* ---------- 状態（ページをまたいで保持・デモ用） ---------- */
var STORE_KEY="fmModDemoV2";
var state={tier:3,admin:false,pattern:"full",reportOverrides:{},peopleTiers:{},extraLogs:[],
  settings:{notify:true,autoEsc:false,autoMute:8,badgePattern:"full",theme:"system",lang:"ja",sound:false,digest:true}};
try{
  var saved=JSON.parse(sessionStorage.getItem(STORE_KEY)||"null");
  if(saved){for(var k in saved)state[k]=saved[k];}
}catch(e){}
if(!state.admin&&state.tier>=810)state.tier=3;
REPORTS.forEach(function(r){
  var o=state.reportOverrides[r.id];
  if(o){if(o.status)r.status=o.status;if("assignee" in o)r.assignee=o.assignee;}
});
PEOPLE.forEach(function(p){
  if(p.name in state.peopleTiers)p.tier=state.peopleTiers[p.name];
});
if(state.extraLogs&&state.extraLogs.length)LOGS=state.extraLogs.concat(LOGS);
function save(){
  state.extraLogs=LOGS.filter(function(l){return l.demo;});
  try{sessionStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function tierOf(id){for(var i=0;i<TIERS.length;i++)if(TIERS[i].id===id)return TIERS[i];return TIERS[0];}
function visibleTiers(){return TIERS.filter(function(t){return t.id!==810||state.admin;});}
function can(min){return state.tier>=min&&(min!==810||state.admin);}
/* 一般ユーザー（Tierなし）には通報内容を表示しない */
function isGeneral(){return state.tier===0;}
function openCount(){return REPORTS.filter(function(r){return r.status==="open";}).length;}
/* Tier 810 は adminログイン時のみ表示。それ以外ではバッジを出さない */
function badge(id,big,iconOnly){
  if(id===810&&!state.admin)return "";
  var t=tierOf(id);
  if(id===0)return '<span class="badge none'+(big?" big":"")+'">一般</span>';
  if(iconOnly)return '<span class="badge '+t.cls+' icon-only" aria-label="'+esc(t.name)+'">'+SHIELD+'</span>';
  return '<span class="badge '+t.cls+(big?" big":"")+'">'+SHIELD+(id===810?"Tier 810":t.label)+'</span>';
}
function tierLabel(id){
  if(id===810&&!state.admin)return "アドミン専用";
  return tierOf(id).label;
}

/* ---------- 読み込み線（画面上部の青い線） ----------
   Googleの実物に寄せる: 細い単色の線が最初は速く進み、進むほど減速して
   完了直前で粘る。完了したら一気に右端まで伸びてから消える。
   丸いピル・発光・2本目の残像は使わない。 */
var loadbarState={value:0,timer:null,doneTimer:null};
function loadbarEl(){return document.getElementById("loadbar");}
function loadbarPaint(){
  var el=loadbarEl();if(!el)return;
  var bar=el.querySelector("i");
  if(bar)bar.style.transform="scaleX("+loadbarState.value+")";
}
function loadbarStart(){
  var el=loadbarEl();if(!el)return;
  clearTimeout(loadbarState.doneTimer);
  el.classList.remove("done");
  el.classList.add("show");
  if(loadbarState.timer)return;
  if(loadbarState.value>=1)loadbarState.value=0;
  if(loadbarState.value<0.08)loadbarState.value=0.08;
  loadbarPaint();
  var tick=function(){
    var v=loadbarState.value;
    /* 残りに比例して進む = 進むほど遅くなる。90%付近で粘る */
    var step=(0.92-v)*0.055+0.0012;
    loadbarState.value=Math.min(0.92,v+step);
    loadbarPaint();
    loadbarState.timer=setTimeout(tick,90);
  };
  loadbarState.timer=setTimeout(tick,90);
}
function loadbarDone(){
  var el=loadbarEl();if(!el)return;
  clearTimeout(loadbarState.timer);loadbarState.timer=null;
  loadbarState.value=1;loadbarPaint();
  el.classList.add("done");
  loadbarState.doneTimer=setTimeout(function(){
    el.classList.remove("show","done");
    loadbarState.value=0;loadbarPaint();
  },420);
}
function loadbar(show){if(show)loadbarStart();else loadbarDone();}
function navigate(href){
  loadbar(true);
  setTimeout(function(){location.href=href;},320);
}

/* ---------- スナックバー / ダイアログ ---------- */
var snackTimer=null,undoFn=null,dialogFn=null;
function snack(msg,undo){
  var el=document.getElementById("snackbar");
  if(!el)return;
  document.getElementById("snackText").textContent=msg;
  undoFn=undo||null;
  document.getElementById("snackUndo").hidden=!undo;
  el.classList.add("show");
  clearTimeout(snackTimer);
  snackTimer=setTimeout(function(){el.classList.remove("show");undoFn=null;},5200);
}
function confirmDialog(title,text,fn){
  document.getElementById("dialogTitle").textContent=title;
  document.getElementById("dialogText").textContent=text;
  dialogFn=fn;
  document.getElementById("scrim").classList.add("show");
  document.getElementById("dialog").classList.add("show");
  document.getElementById("dialogOk").focus();
}
function closeDialog(){
  dialogFn=null;
  var d=document.getElementById("dialog");if(d)d.classList.remove("show");
  var s=document.getElementById("scrim");if(s)s.classList.remove("show");
}
function addLog(kind,what){
  LOGS.unshift({who:"あなた",tier:state.tier,kind:kind,what:what,when:"いま",demo:true});
  save();
}

/* ---------- テーマ ---------- */
function applyTheme(){
  var mode=state.settings.theme||"system";
  var dark=mode==="dark"||(mode==="system"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
  var m=document.querySelector('meta[name="theme-color"]');
  if(m)m.setAttribute("content",dark?"#131314":"#f0f4f9");
  var btn=document.getElementById("themeBtn");
  if(btn)btn.innerHTML=icon(dark?IC.light:IC.dark);
  return dark;
}

/* ---------- 共通クローム（トップバー・ドロワー・下部ナビ） ---------- */
function visibleNav(){
  return isGeneral()?NAV.filter(function(n){return n.id==="overview"||n.id==="permissions";}):NAV;
}
function chromeHtml(page){
  var open=isGeneral()?0:openCount();
  var drawerLinks=visibleNav().map(function(n){
    return '<a href="'+n.href+'"'+(n.id===page?' class="active" aria-current="page"':"")+'>'
      +icon(n.icon)+(n.label)+(n.count&&open?'<span class="count">'+open+'</span>':"")+'</a>';
  }).join("");
  var bottomLinks=visibleNav().slice(0,5).map(function(n){
    return '<a href="'+n.href+'"'+(n.id===page?' class="active" aria-current="page"':"")+'>'
      +'<span class="pill">'+icon(n.icon)+(n.count&&open?'<span class="count">'+open+'</span>':"")+'</span>'+n.label+'</a>';
  }).join("");
  var apps=[
    ["チャット","/c",IC.chat,"var(--secondary-container)","var(--on-secondary-container)"],
    ["FoamSpark","/ai",IC.spark,"var(--tertiary-container)","var(--on-tertiary-container)"],
    ["ヘルプAI","/help",IC.help,"var(--green-container)","var(--on-green-container)"],
    ["Rewards","/rewards",IC.gift,"var(--amber-container)","var(--on-amber-container)"],
    ["Blocks","/blocks",IC.blocks,"var(--primary-container)","var(--on-primary-container)"],
    ["音楽","/c",IC.music,"var(--error-container)","var(--on-error-container)"]
  ].map(function(a){
    return '<a href="'+a[1]+'"><span class="app-ic" style="background:'+a[3]+';color:'+a[4]+'">'+icon(a[2],24)+'</span>'+a[0]+'</a>';
  }).join("");
  return ''
  +'<div class="loadbar" id="loadbar" aria-hidden="true"><i></i></div>'
  +'<header class="topbar">'
  +'<button class="icon-btn only-mobile" type="button" id="menuBtn" aria-label="メニューを開く">'+icon(IC.menu)+'</button>'
  +'<a class="logo" href="'+BASE+'"><span class="logo-mark">'+icon(IC.shield)+'</span>'
  +'<span class="wordmark">Foamia <span>モデレーター</span><small>UI DEMO</small></span></a>'
  +(isGeneral()?'<div class="searchbar" aria-hidden="true"></div>'
  :'<div class="searchbar" id="searchbar"><label class="field">'+icon(IC.search,20)
  +'<input type="search" id="globalSearch" placeholder="通報、メンバー、操作ログを検索" aria-label="検索" autocomplete="off">'
  +'<kbd aria-hidden="true">/</kbd>'
  +'<button class="clear-btn" type="button" id="searchClear" aria-label="検索をクリア">'+icon(IC.close,18)+'</button>'
  +'</label><div class="suggest" id="suggest" role="listbox"></div></div>')
  +'<div class="top-actions">'
  +'<button class="icon-btn" type="button" id="themeBtn" aria-label="テーマを切り替え"></button>'
  +'<button class="icon-btn" type="button" aria-label="通知" data-demo="'+(isGeneral()?"通知はありません":"未対応の通報が "+open+" 件あります")+'">'
  +icon(IC.bell)+(open?'<span class="dot"></span>':"")+'</button>'
  +'<div class="menu-wrap"><button class="icon-btn" type="button" id="appsBtn" aria-label="Foamiaアプリ" aria-haspopup="true" aria-expanded="false">'+icon(IC.apps)+'</button>'
  +'<div class="menu" id="appsMenu" role="menu"><div class="apps-grid">'+apps+'</div></div></div>'
  +'<div class="menu-wrap"><button class="avatar-btn" type="button" id="accountBtn" aria-label="アカウント" aria-haspopup="true" aria-expanded="false"><span class="avatar">す</span></button>'
  +'<div class="menu account-card" id="accountMenu" role="menu">'
  +'<div class="big-ava">す</div><div class="ac-name">すとばなな</div>'
  +'<div class="ac-mail">sutobanana</div>'
  +'<div class="ac-tier" id="accountTier"></div>'
  +'<div class="menu-label" style="text-align:left">表示するTier</div>'
  +'<div class="segmented small" id="accountTierSwitch" role="group" aria-label="表示するTierを切り替え" style="display:flex"></div>'
  +'<div class="setting-row" style="border:0;padding:16px 2px 4px;text-align:left">'
  +'<div class="grow"><div class="t" style="font-size:14px">/admin ログイン状態</div>'
  +'<div class="d">オンのときだけ Tier 810 が表示されます</div></div>'
  +'<button class="switch" type="button" id="adminSwitch" role="switch" aria-checked="'+state.admin+'" aria-label="/admin ログイン状態"></button></div>'
  +'<div class="ac-actions"><a class="btn outline small" href="'+BASE+'/settings">'+icon(IC.settings,16)+'設定</a>'
  +'<button class="btn outline small" type="button" data-demo="デモのため、ログアウトしません">ログアウト</button></div>'
  +'</div></div>'
  +'</div></header>'
  +'<div class="scrim" id="drawerScrim"></div>';
}
/* 縦型ナビゲーションレール: アイコン＋下にラベル、選択中はピル型背景、件数バッジ付き */
function railItem(href,iconPath,label,active,count,title){
  return '<a href="'+href+'"'+(active?' class="active" aria-current="page"':"")
    +(title?' title="'+esc(title)+'"':"")+'>'
    +'<span class="pill">'+icon(iconPath)
    +(count?'<span class="count">'+count+'</span>':"")+'</span>'
    +'<span class="rail-label">'+esc(label)+'</span></a>';
}
function drawerHtml(page){
  var open=isGeneral()?0:openCount();
  var links=visibleNav().map(function(n){
    return railItem(n.href,n.icon,n.label,n.id===page,n.count?open:0);
  }).join("");
  return '<nav class="drawer rail" id="drawer" aria-label="モデレーター">'+links
    +'<div class="rail-divider" aria-hidden="true"></div>'
    +railItem(BASE+"/permissions",IC.shield,"制度",false,0,"Tier 1 / 2 / 3")
    +(state.admin?railItem(BASE+"/permissions",IC.admin,"810",false,0,"Tier 810（アドミン）・/adminログイン中"):"")
    +'</nav>';
}
function bottomHtml(page){
  var open=isGeneral()?0:openCount();
  return '<nav class="bottomnav" aria-label="モデレーター">'
    +visibleNav().slice(0,5).map(function(n){
      return '<a href="'+n.href+'"'+(n.id===page?' class="active" aria-current="page"':"")+'>'
        +'<span class="pill">'+icon(n.icon)+(n.count&&open?'<span class="count">'+open+'</span>':"")+'</span>'+n.label+'</a>';
    }).join("")+'</nav>';
}
function overlaysHtml(){
  return '<div class="scrim" id="scrim"></div>'
  +'<div class="dialog" id="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialogTitle" aria-describedby="dialogText">'
  +'<div class="box"><div class="dlg-ic">'+icon(IC.warn,26)+'</div>'
  +'<h3 id="dialogTitle"></h3><p id="dialogText"></p>'
  +'<div class="row"><button type="button" class="btn text" id="dialogCancel">キャンセル</button>'
  +'<button type="button" class="btn filled" id="dialogOk">実行する</button></div></div></div>'
  +'<div class="snackbar" id="snackbar" role="status" aria-live="polite"><span id="snackText"></span>'
  +'<button type="button" id="snackUndo" hidden>元に戻す</button></div>';
}
function renderAccountTier(){
  var el=document.getElementById("accountTier");
  if(el)el.innerHTML=badge(state.tier,true)+(state.admin?' <span class="admin-pill">/adminログイン中</span>':"");
  var sw=document.getElementById("accountTierSwitch");
  if(sw)sw.innerHTML=visibleTiers().map(function(t){
    return '<button type="button" data-set-current="'+t.id+'" aria-pressed="'+(state.tier===t.id)+'" style="flex:1;justify-content:center">'
      +'<span class="check">'+CHECK+'</span>'+esc(t.label)+'</button>';
  }).join("");
  var as=document.getElementById("adminSwitch");
  if(as)as.setAttribute("aria-checked",String(state.admin));
}
function setCurrentTier(id){
  if(id===810&&!state.admin)id=3;
  var crossing=(id===0)!==(state.tier===0);
  state.tier=id;save();renderAccountTier();
  if(crossing){loadbar(true);setTimeout(function(){location.reload();},260);return;}
  if(window.onTierChange)window.onTierChange();
}
function setAdmin(on){
  state.admin=!!on;
  if(state.admin)state.tier=810;
  if(!state.admin&&state.tier>=810)state.tier=3;
  save();
  snack(on?"/adminログイン状態にしました。Tier 810 が表示されます"
          :"/admin未ログイン状態にしました。Tier 810 は表示されません");
  setTimeout(function(){location.reload();},650);
}

/* ---------- 共通パーツ ---------- */
function chipRow(elId,items,active,attr,counts){
  var el=document.getElementById(elId);if(!el)return;
  el.innerHTML=items.map(function(it){
    var n=counts?counts(it):null;
    return '<button type="button" class="fchip" data-'+attr+'="'+esc(it)+'" aria-pressed="'+(active===it)+'">'
      +'<span class="check">'+CHECK.replace('width="18" height="18"','width="15" height="15"')+'</span>'
      +esc(it)+(n===null?"":'<span class="n">'+n+'</span>')+'</button>';
  }).join("");
}
function assigneeHtml(r){
  if(!r.assignee)return '<span class="assignee">担当なし</span>';
  var p=PEOPLE.filter(function(x){return x.name===r.assignee;})[0];
  return '<span class="assignee"><span class="mini" style="background:'+(p?p.color:"#5f6368")+'">'
    +esc(r.assignee[0])+'</span>'+esc(r.assignee)+' が担当</span>';
}
function reportCard(r,pick){
  return '<a class="report" href="'+BASE+'/reports/detail?id='+r.id+'" aria-label="通報 '+r.id+' の詳細を開く">'
    +(pick?'<span class="pick"><button type="button" class="checkbox" role="checkbox" aria-checked="false" data-pick="'+r.id+'" aria-label="'+r.id+'を選択">'+CHECK+'</button></span>':"")
    +'<span class="head"><span class="ava" style="background:'+r.color+'">'+esc(r.target[0])+'</span>'
    +'<span><span class="name">'+esc(r.target)+'</span>'
    +'<span class="meta" style="display:block">'+esc(r.room)+' ・ '+esc(r.ago)+' ・ '+r.id+'</span></span></span>'
    +'<span class="chips"><span class="chip '+(r.sev===3?"danger":r.sev===2?"warn":"")+'">'+esc(r.cat)+'</span>'
    +'<span class="chip '+SEV[r.sev].cls+'">'+SEV[r.sev].label+'</span>'
    +'<span class="chip '+STATUS[r.status].cls+'">'+STATUS[r.status].label+'</span></span>'
    +'<span class="body">'+esc(r.body)+'</span>'
    +'<span class="reason">通報理由：'+esc(r.reasons.join("・"))+'（通報 '+r.count+'件）</span>'
    +'<span class="foot">'+assigneeHtml(r)+'<span class="spacer"></span>'
    +'<span class="chip">詳細を開く</span></span></a>';
}
function actionBtn(label,min,cls,act,confirmText){
  var ok=can(min);
  return '<button type="button" class="btn '+cls+'" data-act="'+esc(act)+'" data-min="'+min+'"'
    +(confirmText?' data-confirm="'+esc(confirmText)+'"':"")
    +(ok?"":" disabled")+' aria-disabled="'+(!ok)+'"'
    +(ok?"":' title="'+esc(tierLabel(min))+'以上で使えます"')+'>'+esc(label)+'</button>';
}
function skeletonHtml(rows){
  var out='<div class="skel-card" aria-hidden="true">';
  for(var i=0;i<(rows||4);i++){
    out+='<div class="skel-row"><div class="skel skel-circle"></div>'
      +'<div style="flex:1;display:flex;flex-direction:column;gap:9px">'
      +'<div class="skel" style="height:15px;width:'+(62-i*7)+'%"></div>'
      +'<div class="skel" style="height:13px;width:'+(88-i*9)+'%"></div></div></div>';
  }
  return out+'</div><div class="loading-box"><svg class="spinner" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="20"></circle></svg><span>読み込んでいます…</span></div>';
}

/* ---------- 概要 ---------- */
function renderStats(){
  var el=document.getElementById("statGrid");if(!el)return;
  var open=openCount();
  var stats=[
   {ic:"red",icon:IC.flag,num:open,lbl:"未対応の通報",href:BASE+"/reports",delta:"<b class='bad'>重要度 高 "+REPORTS.filter(function(r){return r.status==='open'&&r.sev===3;}).length+"件</b> を含む"},
   {ic:"purple",icon:IC.esc,num:REPORTS.filter(function(r){return r.status==="esc";}).length,lbl:"エスカレーション中",href:BASE+"/reports",delta:"上位Tierの対応待ち"},
   {ic:"green",icon:IC.done,num:REPORTS.filter(function(r){return r.status==="done";}).length,lbl:"対応済み",href:BASE+"/reports",delta:"今日の対応 <b>1件</b>"},
   {ic:"amber",icon:IC.block,num:7,lbl:"制限中のユーザー",href:BASE+"/logs",delta:"ミュート 5人 ・ ブロック 2人"},
   {ic:"blue",icon:IC.people,num:PEOPLE.filter(function(p){return p.tier>=1&&(p.tier<810||state.admin);}).length,lbl:"モデレーター",href:BASE+"/members",delta:state.admin?("うち Tier 810 が "+PEOPLE.filter(function(p){return p.tier===810;}).length+"人"):"Tier 1〜3 で対応中"},
   {ic:"sky",icon:IC.clock,num:"18分",lbl:"平均の初動",href:BASE+"/logs",delta:"昨日より <b>6分短縮</b>"}
  ];
  el.innerHTML=stats.map(function(s){
    return '<a class="stat" href="'+s.href+'"><span class="ic '+s.ic+'">'+icon(s.icon)+'</span>'
      +'<span class="num">'+s.num+'</span><span class="lbl">'+s.lbl+'</span>'
      +'<span class="delta">'+s.delta+'</span></a>';
  }).join("");
}
function renderOverviewExtras(){
  var bars=document.getElementById("weekBars");
  if(bars){
    var data=[["水",2],["木",3],["金",1],["土",4],["日",5],["月",3],["今日",2]];
    var max=5;
    bars.innerHTML=data.map(function(d,i){
      return '<div class="bar-col"><div class="bar'+(i===data.length-1?" hot":"")+'" style="height:'
        +Math.round(d[1]/max*100)+'%"><span class="v">'+d[1]+'</span></div>'
        +'<div class="day">'+d[0]+'</div></div>';
    }).join("");
  }
  var urgent=document.getElementById("urgentList");
  if(urgent){
    var list=REPORTS.filter(function(r){return r.status!=="done"&&r.sev===3;}).slice(0,3);
    urgent.innerHTML=list.length?list.map(function(r){return reportCard(r,false);}).join("")
      :'<div class="empty">重要度 高の未対応はありません。</div>';
  }
  var act=document.getElementById("recentActivity");
  if(act)act.innerHTML=logRowsHtml(LOGS.slice(0,5));
  var tierBox=document.getElementById("overviewTier");
  if(tierBox){
    tierBox.innerHTML='<div class="current-tier"><span>'+badge(state.tier,true)+'</span>'
      +'<div class="who"><b>'+esc(tierOf(state.tier).name)+'</b> として表示中</div>'
      +'<div class="desc">'+esc(tierOf(state.tier).desc)+'</div>'
      +'<a class="btn tonal small" href="'+BASE+'/permissions">権限を見る</a></div>';
  }
}

/* ---------- 通報一覧 ---------- */
var rp={tab:"すべて",cat:"すべて",q:"",sort:"new",picked:{}};
function filteredReports(){
  var list=REPORTS.filter(function(r){
    if(rp.tab!=="すべて"&&STATUS[r.status].label!==rp.tab)return false;
    if(rp.cat!=="すべて"&&r.cat!==rp.cat)return false;
    if(rp.q){
      var hay=(r.target+" "+r.body+" "+r.post+" "+r.room+" "+r.cat+" "+r.id).toLowerCase();
      if(hay.indexOf(rp.q.toLowerCase())<0)return false;
    }
    return true;
  });
  list.sort(function(a,b){
    if(rp.sort==="count")return b.count-a.count;
    if(rp.sort==="sev")return b.sev-a.sev||a.ageMin-b.ageMin;
    if(rp.sort==="old")return b.ageMin-a.ageMin;
    return a.ageMin-b.ageMin;
  });
  return list;
}
function renderReports(){
  var tabs=document.getElementById("reportTabs");
  if(tabs){
    var names=["すべて"].concat(Object.keys(STATUS).map(function(k){return STATUS[k].label;}));
    tabs.innerHTML=names.map(function(n){
      var c=n==="すべて"?REPORTS.length:REPORTS.filter(function(r){return STATUS[r.status].label===n;}).length;
      return '<button type="button" role="tab" data-tab="'+esc(n)+'" aria-selected="'+(rp.tab===n)+'">'
        +esc(n)+'<span class="n">'+c+'</span></button>';
    }).join("");
  }
  chipRow("catChips",CATS,rp.cat,"cat",function(c){
    return c==="すべて"?REPORTS.length:REPORTS.filter(function(r){return r.cat===c;}).length;
  });
  var list=filteredReports();
  var cnt=document.getElementById("reportCount");
  if(cnt)cnt.textContent=REPORTS.length+"件中 "+list.length+"件を表示（未対応 "+openCount()+"件）";
  var grid=document.getElementById("reportGrid");
  if(grid)grid.innerHTML=list.map(function(r){return reportCard(r,true);}).join("");
  var empty=document.getElementById("reportEmpty");
  if(empty)empty.innerHTML=list.length?""
    :'<div class="empty"><span class="ic">'+icon(IC.search,28)+'</span>条件に合う通報はありません。<br>フィルターや検索を変えてみてください。</div>';
  renderBulk();
}
function renderBulk(){
  var bar=document.getElementById("bulkbar");if(!bar)return;
  var ids=Object.keys(rp.picked).filter(function(k){return rp.picked[k];});
  bar.classList.toggle("show",ids.length>0);
  var lbl=document.getElementById("bulkCount");
  if(lbl)lbl.textContent=ids.length+"件を選択中";
}
function bulkAction(act){
  var ids=Object.keys(rp.picked).filter(function(k){return rp.picked[k];});
  if(!ids.length)return;
  if(!can(1)){snack("Tier 1以上で使えます");return;}
  var prev={};
  ids.forEach(function(id){
    var r=REPORTS.filter(function(x){return x.id===id;})[0];
    if(r){prev[id]={status:r.status,assignee:r.assignee};
      if(act==="done")r.status="done";
      if(act==="assign"){r.assignee="あなた";if(r.status==="open")r.status="check";}
      state.reportOverrides[id]={status:r.status,assignee:r.assignee};}
  });
  rp.picked={};save();renderReports();
  snack(ids.length+"件を"+(act==="done"?"対応済みにしました":"担当に割り当てました")+"",function(){
    ids.forEach(function(id){
      var r=REPORTS.filter(function(x){return x.id===id;})[0];
      if(r&&prev[id]){r.status=prev[id].status;r.assignee=prev[id].assignee;
        state.reportOverrides[id]=prev[id];}
    });
    save();renderReports();snack("元に戻しました");
  });
  addLog("対応","通報 "+ids.length+"件をまとめて"+(act==="done"?"対応済み":"担当割り当て")+"");
}

/* ---------- 通報詳細 ---------- */
function currentReport(){
  var id=new URLSearchParams(location.search).get("id")||"R-1042";
  return REPORTS.filter(function(r){return r.id===id;})[0]||REPORTS[0];
}
function renderDetail(){
  var r=currentReport();
  document.title="通報 "+r.id+" | Foamia モデレーター";
  var crumb=document.getElementById("crumbId");if(crumb)crumb.textContent=r.id;
  var idx=REPORTS.indexOf(r);
  var prev=REPORTS[idx-1],next=REPORTS[idx+1];
  var pager=document.getElementById("detailPager");
  if(pager)pager.innerHTML=
    (prev?'<a class="btn outline small" href="'+BASE+'/reports/detail?id='+prev.id+'">'+icon(IC.chevL,16)+'前へ</a>':"")
    +(next?'<a class="btn outline small" href="'+BASE+'/reports/detail?id='+next.id+'">次へ'+icon(IC.chevR,16)+'</a>':"");
  var main=document.getElementById("detailMain");
  if(main)main.innerHTML=
    '<div class="card"><div class="detail-target"><div class="ava" style="background:'+r.color+'">'+esc(r.target[0])+'</div>'
    +'<div style="flex:1;min-width:0"><div style="font-weight:600;font-size:18px">'+esc(r.target)+'</div>'
    +'<div style="color:var(--on-variant);font-size:13px;margin-top:2px">'+esc(r.room)+' ・ '+esc(r.ago)+' ・ 登録 '+esc(r.hist.joined)+'</div></div>'
    +'<span class="chip '+STATUS[r.status].cls+'">'+STATUS[r.status].label+'</span></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:16px">'
    +'<span class="chip '+(r.sev===3?"danger":r.sev===2?"warn":"")+'">'+esc(r.cat)+'</span>'
    +'<span class="chip '+SEV[r.sev].cls+'">'+SEV[r.sev].label+'</span>'
    +'<span class="chip">通報 '+r.count+'件</span>'+assigneeHtml(r)+'</div></div>'
    +'<section class="card"><h2>対象の投稿と前後の文脈</h2><div class="context" style="margin-top:16px">'
    +'<div class="ctx"><div class="who">みお<span>'+esc(r.room)+' ・ 直前</span></div>こんばんは、今日の話題は…</div>'
    +'<div class="ctx target-post"><div class="who">'+esc(r.target)+'<span>対象投稿 ・ '+esc(r.ago)+'</span></div>'+esc(r.post)+'</div>'
    +'<div class="ctx"><div class="who">かい<span>'+esc(r.room)+' ・ 直後</span></div>通報しました。対応お願いします。</div>'
    +'</div></section>'
    +'<section class="card"><h2>通報の内容</h2><div class="context" style="margin-top:16px"><div class="ctx">'+esc(r.body)
    +'<div style="color:var(--on-variant);font-size:12.5px;margin-top:8px">通報理由：'+esc(r.reasons.join("・"))+'</div></div></div>'
    +'<div class="text-field" style="margin-top:18px"><label for="noteArea">対応メモ</label>'
    +'<textarea id="noteArea" rows="3" placeholder="対応方針や引き継ぎを入力" '+(can(1)?"":"disabled")+'></textarea></div></section>'
    +'<section class="card"><h2>対応</h2><p class="sub" style="margin-bottom:18px">いまは '+esc(tierOf(state.tier).name)+' として表示中です。押せない操作は上位Tierが必要です。</p>'
    +'<div class="actions">'
    +actionBtn("自分が担当する",1,"tonal","assign")
    +actionBtn("確認中にする",1,"outline","check")
    +actionBtn("対応済みにする",1,"tonal","done")
    +actionBtn("エスカレーション",1,"outline","esc")
    +actionBtn("投稿を削除",2,"outline","delete","対象の投稿をシステム削除として表示します。")
    +actionBtn("ミュート（5分）",2,"outline","mute")
    +actionBtn("ミュート（1日）",3,"outline","mute-long","1日間の投稿制限をかけます。")
    +actionBtn("ブロック",3,"danger-tonal","block","無期限のブロックをかけます。制限回避の疑いがある場合の重い措置です。")
    +actionBtn("制限を解除",3,"outline","unblock")
    +'</div></section>';
  var side=document.getElementById("detailSide");
  if(side)side.innerHTML=
    '<section class="card"><h2>対象ユーザーの履歴</h2><div class="kv" style="margin-top:16px">'
    +'<div class="cell"><div class="v">'+r.hist.reports+'</div><div class="k">過去の通報</div></div>'
    +'<div class="cell"><div class="v">'+r.hist.mutes+'</div><div class="k">ミュート回数</div></div>'
    +'<div class="cell"><div class="v">'+r.hist.blocks+'</div><div class="k">ブロック回数</div></div></div>'
    +'<div class="timeline" style="margin-top:14px">'
    +r.timeline.map(function(ev){return '<div class="ev"><time>'+esc(ev[0])+'</time><div>'+esc(ev[1])+'</div></div>';}).join("")
    +'</div></section>'
    +'<section class="card"><h2>担当</h2><div style="margin-top:14px">'+assigneeHtml(r)+'</div>'
    +'<div class="actions" style="margin-top:16px">'
    +actionBtn("自分が担当する",1,"tonal","assign")
    +'<a class="btn outline" href="'+BASE+'/members">メンバーを見る</a></div></section>';
}
function doReportAction(act){
  var r=currentReport();
  var prev={status:r.status,assignee:r.assignee};
  var labels={assign:"担当を割り当てました",check:"確認中にしました",done:"対応済みにしました",
    esc:"上位Tierへエスカレーションしました",delete:"投稿を削除しました",mute:"ミュートしました（5分）",
    "mute-long":"ミュートしました（1日）",block:"ブロックしました",unblock:"制限を解除しました"};
  var kinds={assign:"対応",check:"対応",done:"対応",esc:"対応",delete:"対応",mute:"制限","mute-long":"制限",block:"制限",unblock:"制限"};
  if(act==="assign"){r.assignee="あなた";if(r.status==="open")r.status="check";}
  if(act==="check")r.status="check";
  if(act==="done")r.status="done";
  if(act==="esc")r.status="esc";
  if(act==="delete"||act==="mute"||act==="mute-long"||act==="block")r.status="done";
  state.reportOverrides[r.id]={status:r.status,assignee:r.assignee};
  save();renderDetail();
  snack(labels[act]+"",function(){
    r.status=prev.status;r.assignee=prev.assignee;
    state.reportOverrides[r.id]=prev;save();renderDetail();
    snack("元に戻しました");
  });
  addLog(kinds[act],r.target+" への対応："+labels[act]+"（"+r.id+"）");
}

/* ---------- メンバー ---------- */
var mb={filter:"すべて",q:"",sort:"tier",page:1,per:8};
function visiblePeople(){
  /* Tier 810 の人は adminログイン時だけ一覧に出す */
  return PEOPLE.filter(function(p){return p.tier!==810||state.admin;});
}
function renderMembers(){
  var people=visiblePeople();
  var filters=["すべて"].concat(visibleTiers().slice(1).reverse().map(function(t){return t.label;})).concat(["一般"]);
  chipRow("rosterChips",filters,mb.filter,"roster-tier",function(f){
    if(f==="すべて")return people.length;
    if(f==="一般")return people.filter(function(p){return p.tier===0;}).length;
    var id=Number(f.replace("Tier ",""));
    return people.filter(function(p){return p.tier===id;}).length;
  });
  var list=people.filter(function(p){
    if(mb.filter==="一般"&&p.tier!==0)return false;
    if(mb.filter.indexOf("Tier ")===0&&p.tier!==Number(mb.filter.replace("Tier ","")))return false;
    if(mb.q&&p.name.toLowerCase().indexOf(mb.q.toLowerCase())<0)return false;
    return true;
  });
  list.sort(function(a,b){
    if(mb.sort==="name")return a.name.localeCompare(b.name,"ja");
    if(mb.sort==="handled")return b.handled-a.handled;
    return b.tier-a.tier||b.handled-a.handled;
  });
  var pages=Math.max(1,Math.ceil(list.length/mb.per));
  if(mb.page>pages)mb.page=pages;
  var slice=list.slice((mb.page-1)*mb.per,mb.page*mb.per);
  var body=document.getElementById("memberRows");
  if(body)body.innerHTML=slice.map(function(p){
    var meta=p.meta;
    return '<tr><td><div class="cell-person"><span class="ava" style="background:'+p.color+'">'+esc(p.name[0])
      +'<span class="presence'+(p.on?" on":"")+'" title="'+(p.on?"オンライン":"オフライン")+'"></span></span>'
      +'<span><span class="name">'+esc(p.name)+(p.verified?VERIFIED:"")+'</span>'
      +'<span class="meta" style="display:block">'+esc(meta)+'</span></span></div></td>'
      +'<td>'+badge(p.tier)+'</td>'
      +'<td>'+esc(p.active)+'</td>'
      +'<td class="c">'+(p.tier>0?p.handled+"件":"—")+'</td></tr>';
  }).join("");
  var empty=document.getElementById("rosterEmpty");
  if(empty)empty.innerHTML=list.length?"":'<div class="empty">条件に合うメンバーはいません。</div>';
  var foot=document.getElementById("memberFoot");
  if(foot){
    var from=list.length?(mb.page-1)*mb.per+1:0;
    var to=Math.min(list.length,mb.page*mb.per);
    foot.innerHTML='<span>1ページあたり</span><select id="memberPer" aria-label="1ページあたりの件数">'
      +[5,8,20].map(function(n){return '<option value="'+n+'"'+(mb.per===n?" selected":"")+'>'+n+'</option>';}).join("")
      +'</select><span>'+from+'–'+to+' / '+list.length+'人</span>'
      +'<button class="icon-btn" type="button" id="memberPrev" aria-label="前のページ" '+(mb.page<=1?"disabled":"")+'>'+icon(IC.chevL)+'</button>'
      +'<button class="icon-btn" type="button" id="memberNext" aria-label="次のページ" '+(mb.page>=pages?"disabled":"")+'>'+icon(IC.chevR)+'</button>';
    var per=document.getElementById("memberPer");
    if(per)per.addEventListener("change",function(){mb.per=Number(per.value);mb.page=1;renderMembers();});
    var pv=document.getElementById("memberPrev"),nx=document.getElementById("memberNext");
    if(pv)pv.addEventListener("click",function(){mb.page--;renderMembers();});
    if(nx)nx.addEventListener("click",function(){mb.page++;renderMembers();});
  }
  var lock=document.getElementById("memberLock");
  if(lock)lock.innerHTML='<div class="lock-note" style="padding-top:16px">'+LOCK
    +'<span>Tierの付与・剥奪はadmin管理コンソールから行います。/dashでは変更できません。</span>'
    +'<a class="btn tonal small" href="/admin/console">管理コンソールを開く</a></div>';
}
/* ---------- 権限 ---------- */
function renderPermissions(){
  var cards=document.getElementById("tierCards");
  if(cards)cards.innerHTML=visibleTiers().map(function(t){
    var members=PEOPLE.filter(function(p){return p.tier===t.id;}).length;
    return '<div class="tier-card'+(state.tier===t.id?" current":"")+'">'
      +'<div>'+badge(t.id,true)+'</div>'
      +'<div style="font-size:17px;font-weight:600">'+esc(t.name)+'</div>'
      +'<div class="desc">'+esc(t.desc)+'</div>'
      +'<div class="foot"><span class="chip">'+members+'人</span>'
      +(state.tier===t.id?'<span class="chip st-done">表示中</span>'
        :'<button type="button" class="btn tonal small" data-set-current="'+t.id+'">このTierで表示</button>')
      +'</div></div>';
  }).join("");
  var sw=document.getElementById("tierSwitch");
  if(sw)sw.innerHTML=visibleTiers().map(function(t){
    return '<button type="button" data-set-current="'+t.id+'" aria-pressed="'+(state.tier===t.id)+'">'
      +'<span class="check">'+CHECK+'</span>'+esc(t.label)+'</button>';
  }).join("");
  var cur=document.getElementById("currentTierBox");
  if(cur)cur.innerHTML='<span>'+badge(state.tier,true)+'</span>'
    +'<div class="who"><b>'+esc(tierOf(state.tier).name)+'</b> として表示中</div>'
    +'<div class="desc">'+esc(tierOf(state.tier).desc)+'</div>';
  var cols=visibleTiers().slice(1);
  var head=document.getElementById("matrixHead");
  if(head)head.innerHTML='<th>操作</th>'+cols.map(function(t){
    return '<th class="c">'+badge(t.id)+'</th>';
  }).join("");
  var body=document.getElementById("matrixBody");
  if(body){
    var html="";
    PERM_GROUPS.forEach(function(g){
      html+='<tr class="group"><td colspan="'+(cols.length+1)+'">'+esc(g.group)+'</td></tr>';
      g.perms.forEach(function(p){
        html+='<tr'+(can(p.min)?' class="hl"':"")+'>'
          +'<td><span class="op">'+esc(p.op)+'<small>'+esc(p.sub)
          +(p.min===810&&!state.admin?'（アドミン専用・/adminログイン時のみ表示）':"")+'</small></span></td>'
          +cols.map(function(t){
            return '<td class="c">'+(t.id>=p.min
              ?'<span class="yes" aria-label="可能">'+CHECK+'</span>'
              :'<span class="no" aria-label="不可">—</span>')+'</td>';
          }).join("")+'</tr>';
      });
    });
    body.innerHTML=html;
  }
  renderChat();
}
function renderChat(){
  var sw=document.getElementById("patternSwitch");
  if(sw)sw.innerHTML=PATTERNS.map(function(p){
    return '<button type="button" data-pattern="'+p.id+'" aria-pressed="'+(state.pattern===p.id)+'">'
      +'<span class="check">'+CHECK+'</span>'+esc(p.label)+'</button>';
  }).join("");
  var note=document.getElementById("patternNote");
  if(note)note.textContent=PATTERNS.filter(function(p){return p.id===state.pattern;})[0].note
    +(state.admin?"":" ※ Tier 810 のバッジは /adminログイン時のみ表示されるため、いまは表示されていません。");
  var prev=document.getElementById("chatPreview");
  if(prev)prev.innerHTML=CHAT.map(function(m){
    var badgeHtml="";
    if(m.tier>0){
      badgeHtml=state.pattern==="icon"
        ?'<span class="tooltip-wrap" tabindex="0">'+badge(m.tier,false,true)
          +(badge(m.tier)?'<span class="tip">'+esc(tierOf(m.tier).name)+'</span>':"")+'</span>'
        :badge(m.tier);
    }
    var verifiedHtml=(state.pattern==="verified"&&m.verified)?VERIFIED:"";
    var inner='<div class="line"><span class="name">'+esc(m.name)+'</span>'+verifiedHtml+badgeHtml
      +'<span class="time">'+esc(m.time)+'</span></div>'
      +'<div class="text'+(m.tier===-1?" deleted":"")+'">'+esc(m.text)+'</div>';
    if(state.pattern==="bubble"&&m.tier>0)inner='<div class="bubble">'+inner+'</div>';
    return '<div class="msg'+(m.tier>0?" mod":"")+'"><div class="ava" style="background:'+m.color+'">'+esc(m.name[0])+'</div>'
      +'<div style="min-width:0">'+inner+'</div></div>';
  }).join("");
}

/* ---------- ログ ---------- */
var lg={filter:"すべて",q:""};
function logRowsHtml(list){
  var dotCls={"対応":"blue","制限":"red","Tier変更":"purple","システム":"green"};
  return list.map(function(l){
    return '<div class="log-row"><div class="dot '+(dotCls[l.kind]||"")+'">'
      +SHIELD.replace("<svg",'<svg width="18" height="18"')+'</div>'
      +'<div style="flex:1;min-width:0"><div class="what"><b>'+esc(l.who)+'</b> '
      +(l.tier?badge(l.tier):"")+' '+esc(l.what)+'</div>'
      +'<div class="when">'+esc(l.when)+'</div></div>'
      +'<span class="chip tag">'+esc(l.kind)+'</span></div>';
  }).join("");
}
function renderLogs(){
  chipRow("logChips",LOG_KINDS,lg.filter,"log-kind",function(k){
    return k==="すべて"?LOGS.length:LOGS.filter(function(l){return l.kind===k;}).length;
  });
  var list=LOGS.filter(function(l){
    if(lg.filter!=="すべて"&&l.kind!==lg.filter)return false;
    if(lg.q&&(l.who+" "+l.what).toLowerCase().indexOf(lg.q.toLowerCase())<0)return false;
    return true;
  });
  var el=document.getElementById("logList");
  if(el)el.innerHTML=logRowsHtml(list);
  var empty=document.getElementById("logEmpty");
  if(empty)empty.innerHTML=list.length?"":'<div class="empty">条件に合うログはありません。</div>';
  var cnt=document.getElementById("logCount");
  if(cnt)cnt.textContent=LOGS.length+"件中 "+list.length+"件を表示";
}

/* ---------- 設定 ---------- */
function switchRow(id,iconPath,title,desc,on,disabled){
  return '<div class="setting-row"><span class="ic">'+icon(iconPath)+'</span>'
    +'<div class="grow"><div class="t">'+esc(title)+'</div><div class="d">'+esc(desc)+'</div></div>'
    +'<button class="switch" type="button" id="'+id+'" role="switch" aria-checked="'+!!on+'" aria-label="'+esc(title)+'"'
    +(disabled?" disabled":"")+'></button></div>';
}
function renderSettings(){
  var s=state.settings;
  var notify=document.getElementById("settingsNotify");
  if(notify)notify.innerHTML=
    switchRow("setNotify",IC.bell,"新しい通報を通知","重要度 高の通報が来たらすぐ知らせます",s.notify)
    +switchRow("setDigest",IC.clock,"毎朝のまとめ","未対応件数を毎朝まとめて知らせます",s.digest)
    +switchRow("setSound",IC.music,"通知音","通報が来たときに音を鳴らします",s.sound);
  var auto=document.getElementById("settingsAuto");
  if(auto)auto.innerHTML=
    switchRow("setAutoEsc",IC.esc,"自動エスカレーション","30分対応されない通報を上位Tierへ引き継ぎます",s.autoEsc)
    +'<div class="setting-row"><span class="ic">'+icon(IC.block)+'</span>'
    +'<div class="grow"><div class="t">自動ミュートのしきい値</div>'
    +'<div class="d">1分間にこの回数を超えたら自動でミュートします（現在 <b id="autoMuteVal">'+s.autoMute+'回</b>）</div>'
    +'<input type="range" class="slider" id="setAutoMute" min="4" max="30" step="1" value="'+s.autoMute+'" aria-label="自動ミュートのしきい値"></div></div>';
  var disp=document.getElementById("settingsDisplay");
  if(disp){
    disp.innerHTML='<p class="section-label">テーマ</p>'
      +[["system","システム設定に合わせる"],["light","ライト"],["dark","ダーク"]].map(function(o){
        return '<button type="button" class="radio-row" data-theme-mode="'+o[0]+'" role="radio" aria-checked="'+(s.theme===o[0])+'">'
          +'<span class="radio" aria-hidden="true"></span><span>'+o[1]+'</span></button>';
      }).join("")
      +'<p class="section-label" style="margin-top:22px">チャットのバッジ表示</p>'
      +PATTERNS.map(function(p){
        return '<button type="button" class="radio-row" data-badge-pattern="'+p.id+'" role="radio" aria-checked="'+(s.badgePattern===p.id)+'">'
          +'<span class="radio" aria-hidden="true"></span><span>'+esc(p.label)+'</span></button>';
      }).join("");
    disp.querySelectorAll(".radio-row").forEach(function(row){
      var r=row.querySelector(".radio");
      if(r)r.setAttribute("aria-checked",row.getAttribute("aria-checked"));
    });
  }
  var admin=document.getElementById("settingsAdmin");
  if(admin)admin.innerHTML=
    switchRow("setAdmin",IC.shield,"/admin ログイン状態","オンのときだけ Tier 810 が表示されます",state.admin)
    +'<div class="setting-row"><span class="ic">'+icon(IC.admin)+'</span>'
    +'<div class="grow"><div class="t">アカウント権限（Tier付与）</div>'
    +'<div class="d">付与・剥奪はadmin管理コンソールから行います</div></div>'
    +'<a class="btn tonal small" href="/admin/console">開く</a></div>';
  bindSettings();
}
function bindSettings(){
  function bindSwitch(id,key,label){
    var el=document.getElementById(id);if(!el)return;
    el.addEventListener("click",function(){
      state.settings[key]=!state.settings[key];save();
      el.setAttribute("aria-checked",String(state.settings[key]));
      snack(label+"を"+(state.settings[key]?"オン":"オフ")+"にしました");
    });
  }
  bindSwitch("setNotify","notify","新しい通報の通知");
  bindSwitch("setDigest","digest","毎朝のまとめ");
  bindSwitch("setSound","sound","通知音");
  bindSwitch("setAutoEsc","autoEsc","自動エスカレーション");
  var slider=document.getElementById("setAutoMute");
  if(slider)slider.addEventListener("input",function(){
    state.settings.autoMute=Number(slider.value);save();
    var v=document.getElementById("autoMuteVal");
    if(v)v.textContent=slider.value+"回";
  });
  var adminSw=document.getElementById("setAdmin");
  if(adminSw)adminSw.addEventListener("click",function(){setAdmin(!state.admin);});
  document.querySelectorAll("[data-theme-mode]").forEach(function(b){
    b.addEventListener("click",function(){
      state.settings.theme=b.getAttribute("data-theme-mode");save();applyTheme();renderSettings();
      snack("テーマを変更しました");
    });
  });
  document.querySelectorAll("[data-badge-pattern]").forEach(function(b){
    b.addEventListener("click",function(){
      state.settings.badgePattern=b.getAttribute("data-badge-pattern");
      state.pattern=state.settings.badgePattern;save();renderSettings();
      snack("バッジ表示を変更しました");
    });
  });
}

/* ---------- 検索サジェスト ---------- */
function renderSuggest(q){
  var box=document.getElementById("suggest");if(!box||isGeneral())return;
  if(!q){box.classList.remove("show");box.innerHTML="";return;}
  var ql=q.toLowerCase();
  var reps=REPORTS.filter(function(r){
    return (r.target+" "+r.body+" "+r.id+" "+r.cat).toLowerCase().indexOf(ql)>=0;
  }).slice(0,4);
  var ppl=PEOPLE.filter(function(p){return p.name.toLowerCase().indexOf(ql)>=0;}).slice(0,3);
  var html="";
  if(reps.length)html+="<h5>通報</h5>"+reps.map(function(r){
    return '<a href="'+BASE+'/reports/detail?id='+r.id+'"><span class="ic">'+icon(IC.flag,18)+'</span>'
      +'<span>'+esc(r.target)+'（'+r.id+'）<small>'+esc(r.cat)+' ・ '+esc(STATUS[r.status].label)+'</small></span></a>';
  }).join("");
  if(ppl.length)html+="<h5>メンバー</h5>"+ppl.map(function(p){
    return '<a href="'+BASE+'/members"><span class="ic">'+icon(IC.people,18)+'</span>'
      +'<span>'+esc(p.name)+'<small>'+(p.tier?esc(tierLabel(p.tier)):"一般ユーザー")+'</small></span></a>';
  }).join("");
  if(!html)html='<div class="none">「'+esc(q)+'」に合うものはありません（デモ）</div>';
  box.innerHTML=html;
  box.classList.add("show");
}

/* ---------- 初期化 ---------- */
var PAGE=document.body.getAttribute("data-page")||"overview";
function lockedHtml(){
  return '<div class="demo-note" role="note">UIデモです。実際の措置は行われません。</div>'
  +'<section class="card locked-card"><div class="locked-ic">'+icon(IC.admin,30)+'</div>'
  +'<h1>モデレーター専用です</h1>'
  +'<p class="lead">通報の内容は、Tier 1以上のモデレーターだけが確認できます。<br>一般ユーザーには表示されません。</p>'
  +'<div class="menu-label" style="margin-top:22px">表示するTier（デモ）</div>'
  +'<div class="segmented" role="group" aria-label="表示するTierを切り替え" id="lockedTierSwitch" style="margin-top:8px">'
  +visibleTiers().map(function(t){
      return '<button type="button" data-set-current="'+t.id+'" aria-pressed="'+(state.tier===t.id)+'">'
        +'<span class="check">'+CHECK+'</span>'+esc(t.label)+'</button>';
    }).join("")
  +'</div><div class="actions" style="margin-top:22px;justify-content:center">'
  +'<a class="btn filled" href="/c">チャットへ戻る</a>'
  +'<a class="btn outline" href="'+BASE+'/permissions">権限を見る</a></div></section>';
}
function renderPage(){
  renderAccountTier();
  if(isGeneral()&&PAGE!=="permissions"){
    var main=document.querySelector("main");
    if(main)main.innerHTML=lockedHtml();
    document.title="モデレーター専用 | Foamia モデレーター";
    return;
  }
  if(PAGE==="overview"){renderStats();renderOverviewExtras();}
  if(PAGE==="reports")renderReports();
  if(PAGE==="detail")renderDetail();
  if(PAGE==="members")renderMembers();
  if(PAGE==="permissions")renderPermissions();
  if(PAGE==="logs")renderLogs();
  if(PAGE==="settings")renderSettings();
}
window.onTierChange=renderPage;
function initChrome(){
  var top=document.getElementById("chromeTop");
  if(top)top.innerHTML=chromeHtml(PAGE);
  var drawer=document.getElementById("chromeDrawer");
  if(drawer)drawer.outerHTML=drawerHtml(PAGE);
  var bottom=document.getElementById("chromeBottom");
  if(bottom)bottom.outerHTML=bottomHtml(PAGE);
  var over=document.getElementById("chromeOverlays");
  if(over)over.innerHTML=overlaysHtml();
  applyTheme();
  renderAccountTier();
  /* メニュー開閉 */
  function bindMenu(btnId,menuId){
    var btn=document.getElementById(btnId),menu=document.getElementById(menuId);
    if(!btn||!menu)return;
    btn.addEventListener("click",function(ev){
      ev.stopPropagation();
      var show=!menu.classList.contains("show");
      document.querySelectorAll(".menu.show").forEach(function(m){m.classList.remove("show");});
      menu.classList.toggle("show",show);
      btn.setAttribute("aria-expanded",String(show));
    });
    menu.addEventListener("click",function(ev){ev.stopPropagation();});
  }
  bindMenu("appsBtn","appsMenu");
  bindMenu("accountBtn","accountMenu");
  document.addEventListener("click",function(){
    document.querySelectorAll(".menu.show").forEach(function(m){m.classList.remove("show");});
    var sug=document.getElementById("suggest");
    if(sug)sug.classList.remove("show");
  });
  var themeBtn=document.getElementById("themeBtn");
  if(themeBtn)themeBtn.addEventListener("click",function(){
    var dark=document.documentElement.getAttribute("data-theme")!=="dark";
    state.settings.theme=dark?"dark":"light";save();applyTheme();
    if(PAGE==="settings")renderSettings();
    snack(dark?"ダークモードにしました":"ライトモードにしました");
  });
  var adminSw=document.getElementById("adminSwitch");
  if(adminSw)adminSw.addEventListener("click",function(){setAdmin(!state.admin);});
  var menuBtn=document.getElementById("menuBtn");
  var drawerEl=document.getElementById("drawer");
  var drawerScrim=document.getElementById("drawerScrim");
  function closeDrawer(){
    if(drawerEl)drawerEl.classList.remove("open");
    if(drawerScrim)drawerScrim.classList.remove("show");
  }
  if(menuBtn&&drawerEl)menuBtn.addEventListener("click",function(){
    drawerEl.classList.add("open");
    if(drawerScrim)drawerScrim.classList.add("show");
  });
  if(drawerScrim)drawerScrim.addEventListener("click",closeDrawer);
  /* 検索 */
  var search=document.getElementById("globalSearch");
  var searchbar=document.getElementById("searchbar");
  if(search){
    search.addEventListener("input",function(){
      searchbar.classList.toggle("has-value",!!search.value);
      renderSuggest(search.value.trim());
    });
    search.addEventListener("focus",function(){renderSuggest(search.value.trim());});
    search.addEventListener("click",function(ev){ev.stopPropagation();});
    search.addEventListener("keydown",function(ev){
      if(ev.key==="Enter"){
        var first=document.querySelector("#suggest a");
        if(first){ev.preventDefault();navigate(first.getAttribute("href"));}
      }
    });
  }
  var clear=document.getElementById("searchClear");
  if(clear)clear.addEventListener("click",function(){
    search.value="";searchbar.classList.remove("has-value");renderSuggest("");search.focus();
  });
  /* ダイアログ / スナックバー */
  var dc=document.getElementById("dialogCancel"),dok=document.getElementById("dialogOk"),scrim=document.getElementById("scrim");
  if(dc)dc.addEventListener("click",closeDialog);
  if(dok)dok.addEventListener("click",function(){var fn=dialogFn;closeDialog();if(fn)fn();});
  if(scrim)scrim.addEventListener("click",closeDialog);
  var undo=document.getElementById("snackUndo");
  if(undo)undo.addEventListener("click",function(){
    var fn=undoFn;undoFn=null;
    document.getElementById("snackbar").classList.remove("show");
    if(fn)fn();
  });
}
function initEvents(){
  document.addEventListener("click",function(ev){
    var link=ev.target.closest('a[href^="'+BASE+'"]');
    if(link&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){
      var href=link.getAttribute("href");
      if(href&&href!==location.pathname){
        ev.preventDefault();navigate(href);return;
      }
    }
    var t=ev.target.closest("[data-set-current],[data-act],[data-demo],[data-cat],[data-tab],[data-pattern],[data-roster-tier],[data-log-kind],[data-pick],[data-bulk]");
    if(!t)return;
    if(t.hasAttribute("data-demo")){snack(t.getAttribute("data-demo"));return;}
    if(t.hasAttribute("data-pick")){
      ev.preventDefault();ev.stopPropagation();
      var id=t.getAttribute("data-pick");
      rp.picked[id]=!rp.picked[id];
      t.setAttribute("aria-checked",String(!!rp.picked[id]));
      renderBulk();return;
    }
    if(t.hasAttribute("data-bulk")){bulkAction(t.getAttribute("data-bulk"));return;}
    if(t.hasAttribute("data-set-current")){
      setCurrentTier(Number(t.getAttribute("data-set-current")));
      snack(tierOf(state.tier).name+" の見え方に切り替えました");
      return;
    }
    if(t.hasAttribute("data-cat")){rp.cat=t.getAttribute("data-cat");renderReports();return;}
    if(t.hasAttribute("data-tab")){rp.tab=t.getAttribute("data-tab");renderReports();return;}
    if(t.hasAttribute("data-pattern")){
      state.pattern=t.getAttribute("data-pattern");
      state.settings.badgePattern=state.pattern;save();renderChat();return;
    }
    if(t.hasAttribute("data-roster-tier")){mb.filter=t.getAttribute("data-roster-tier");mb.page=1;renderMembers();return;}
    if(t.hasAttribute("data-log-kind")){lg.filter=t.getAttribute("data-log-kind");renderLogs();return;}
    if(t.hasAttribute("data-act")){
      if(t.disabled)return;
      var act=t.getAttribute("data-act");
      var confirmText=t.getAttribute("data-confirm");
      if(confirmText){
        confirmDialog("実行しますか？",confirmText+" 実際の措置は行われません。",function(){doReportAction(act);});
      }else doReportAction(act);
      return;
    }
  });
  function bindSearch(id,fn){
    var el=document.getElementById(id);
    if(el)el.addEventListener("input",function(){fn(el.value.trim());});
  }
  bindSearch("reportSearch",function(v){rp.q=v;renderReports();});
  bindSearch("rosterSearch",function(v){mb.q=v;mb.page=1;renderMembers();});
  bindSearch("logSearch",function(v){lg.q=v;renderLogs();});
  var sort=document.getElementById("reportSort");
  if(sort)sort.addEventListener("change",function(){rp.sort=sort.value;renderReports();});
  var memberSort=document.getElementById("memberSort");
  if(memberSort)memberSort.addEventListener("change",function(){mb.sort=memberSort.value;renderMembers();});
  document.addEventListener("keydown",function(ev){
    if(ev.key==="Escape"){
      closeDialog();
      document.querySelectorAll(".menu.show").forEach(function(m){m.classList.remove("show");});
      var d=document.getElementById("drawer");if(d)d.classList.remove("open");
      var ds=document.getElementById("drawerScrim");if(ds)ds.classList.remove("show");
    }
    if(ev.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
      ev.preventDefault();
      var s=document.getElementById("globalSearch");
      if(s)s.focus();else snack("検索は画面上部から使えます");
    }
  });
  /* リップル */
  document.addEventListener("pointerdown",function(ev){
    var host=ev.target.closest(".btn,.fchip,.drawer a,.bottomnav a,.tabs button,.icon-btn,.fab,.segmented button");
    if(!host||host.disabled)return;
    host.classList.add("ripple-host");
    var rect=host.getBoundingClientRect();
    var size=Math.max(rect.width,rect.height);
    var span=document.createElement("span");
    span.className="ripple";
    span.style.width=span.style.height=size+"px";
    span.style.left=(ev.clientX-rect.left-size/2)+"px";
    span.style.top=(ev.clientY-rect.top-size/2)+"px";
    host.appendChild(span);
    setTimeout(function(){span.remove();},600);
  });
  /* スクロールでふわっと表示 */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}
      });
    },{threshold:.08});
    document.querySelectorAll("main .card").forEach(function(c){
      c.classList.add("reveal");io.observe(c);
    });
  }
}
function init(){
  initChrome();
  /* 読み込みアニメーション: 上部の青い線 + スケルトン */
  var main=document.querySelector("main");
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  loadbar(true);
  if(main&&!reduce){
    var real=main.innerHTML;
    main.innerHTML=skeletonHtml(4);
    setTimeout(function(){
      main.innerHTML=real;
      main.classList.add("fade-swap");
      renderPage();initEvents();loadbar(false);
    },620);
  }else{
    renderPage();initEvents();
    setTimeout(function(){loadbar(false);},350);
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
