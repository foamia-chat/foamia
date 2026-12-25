/* 透かし（Meta Watermark Anything / MIT、ONNX変換版）と初心者向け機能 */
var HF="https://huggingface.co/neptun-org/wam-onnx/resolve/main/wam-mit-",MSG=0xF0A317C5,MEAN=[.485,.456,.406],STD=[.229,.224,.225];
var WM={s:{},load:async function(n,hash){
 if(!this.s[n]){var r=await fetch(HF+n+".onnx",{cache:"force-cache"});if(!r.ok)throw new Error("透かしモデルを取得できません");var b=await r.arrayBuffer();
  var h=[].map.call(new Uint8Array(await crypto.subtle.digest("SHA-256",b)),function(x){return("0"+x.toString(16)).slice(-2)}).join("");if(h!==hash)throw new Error("透かしモデルの内容が想定と異なります");
  ort.env.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";this.s[n]=await ort.InferenceSession.create(b)}return this.s[n]},
 input:function(src){var c=document.createElement("canvas");c.width=c.height=256;var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(src,0,0,256,256);var p=g.getImageData(0,0,256,256).data,f=new Float32Array(196608);
  for(var i=0;i<65536;i++)for(var k=0;k<3;k++)f[k*65536+i]=(p[i*4+k]/255-MEAN[k])/STD[k];return new ort.Tensor("float32",f,[1,3,256,256])},
 bits:function(){var a=[];for(var i=0;i<32;i++)a.push((MSG>>>i)&1);return a},
 prepare:async function(level){var s=await this.load("embedder","dd5bd74f1e8c02fce8d3bb1d964aec3b314868a31ffdad0daee1885b3da61eb5"),self=this,key,pos,neg;
  function canvas(){var c=document.createElement("canvas");c.width=c.height=256;return c}
  return{apply:async function(g,big,time){
   if(Math.floor(time*2)!==key){key=Math.floor(time*2);var feed={image:self.input(big),message:new ort.Tensor("float32",Float32Array.from(self.bits()),[1,32])},out;
    try{out=await s.run(feed)}catch(e){feed.message=new ort.Tensor("int64",BigInt64Array.from(self.bits(),BigInt),[1,32]);out=await s.run(feed)}
    var d=Object.values(out)[0].data,sum=0,i,k;for(i=0;i<d.length;i++){var v=d[i]*STD[i/65536|0]*255;sum+=v*v}
    var gain=level/(Math.sqrt(sum/d.length)||1),a=new ImageData(256,256),b=new ImageData(256,256);
    for(i=0;i<65536;i++){for(k=0;k<3;k++){var x=Math.round(d[k*65536+i]*STD[k]*255*gain);a.data[i*4+k]=Math.max(0,x);b.data[i*4+k]=Math.max(0,-x)}a.data[i*4+3]=b.data[i*4+3]=255}
    pos=canvas();neg=canvas();pos.getContext("2d").putImageData(a,0,0);neg.getContext("2d").putImageData(b,0,0)}
   var W=big.width,H=big.height;g.setTransform(1,0,0,1,0,0);g.filter="none";g.globalAlpha=1;
   function invert(){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,W,H)}
   g.globalCompositeOperation="lighter";g.drawImage(pos,0,0,W,H);invert();g.globalCompositeOperation="lighter";g.drawImage(neg,0,0,W,H);invert();g.globalCompositeOperation="source-over"}}},
 check:async function(src){var s=await this.load("detector","022cd9d33b9f8ac1edb1ab22f36299f5aae5811b0303ea581079c85f16927cf0"),d=Object.values(await s.run({image:this.input(src)}))[0].data,sum=new Array(32).fill(0),n=0;
  for(var i=0;i<65536;i++)if(d[i]>0){n++;for(var k=0;k<32;k++)sum[k]+=d[(k+1)*65536+i]}
  return n<650?0:this.bits().filter(function(b,k){return(sum[k]>0?1:0)===b}).length}};
(function(){
 var head=document.querySelector("header"),ex=$("exp");
 function mk(tag,html,parent,before){var e=document.createElement(tag);e.innerHTML=html;parent.insertBefore(e,before||null);return e}
 var sel=mk("select",'<option value="2">透かし 弱</option><option value="4">透かし 中</option><option value="0">透かし なし</option>',head,ex);sel.id="wm";sel.title="目に見えにくい透かしを入れます";
 mk("button","透かし確認",head,ex).onclick=function(){$("wmf").click()};
 var f=mk("input","",document.body);f.type="file";f.id="wmf";f.accept="image/*,video/*";f.hidden=true;
 f.onchange=async function(){var file=f.files[0];f.value="";if(!file||!confirm("確認には約374MBのモデルを読み込みます。続けますか？"))return;
  try{var m=document.createElement(file.type.indexOf("video")==0?"video":"img");m.src=URL.createObjectURL(file);
   if(m.tagName=="VIDEO"){m.muted=true;m.preload="auto";await new Promise(function(ok,ng){m.onloadeddata=ok;m.onerror=ng});await frameAt(m,Math.min(.2,m.duration/2))}else await m.decode();
   var n=await WM.check(m);alert("透かしの一致: "+n+" / 32\n"+(n>=28?"このアプリの透かしが見つかりました":"このアプリの透かしは確認できませんでした"))}catch(e){alert("確認できませんでした: "+(e.message||"ファイルを読めません"))}};
 mk("button","画像を保存",head,ex).onclick=function(){var c=document.createElement("canvas");c.width=P.w;c.height=P.h;render(c.getContext("2d"),t,1);c.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="frame.png";a.click()})};
 var aside=document.querySelector("aside"),box=mk("div","<small>ワンタッチ素材</small>",aside,$("assets").previousElementSibling);box.style.cssText="display:grid;gap:6px";
 [["タイトル",{size:150,an:"pop",d:3}],["字幕",{size:60,y:.38,d:3}],["お知らせ（横から）",{size:80,color:"#ffe14d",an:"slide",d:4}]].forEach(function(p){mk("button",p[0],box).onclick=function(){stop();add("text");var c=clip();Object.assign(c,p[1],{text:p[0].split("（")[0],y:(p[1].y||0)*P.h});commit()}});
 mk("button","すき間を詰める",document.querySelector("footer .row"),document.querySelector("footer label")).onclick=function(){stop();var end={};P.clips.slice().sort(function(a,b){return a.s-b.s}).forEach(function(c){c.s=end[c.tr]||0;end[c.tr]=c.s+c.d});commit()};
 var guide=mk("div",'<b>3ステップで完成</b><br>① 左の「動画・画像・音声」で素材を入れる<br>② 下の帯でドラッグして並べる（右端を引くと長さ変更）<br>③ 右上の「MP4を書き出す」を押す',document.querySelector("main"),$("stage"));guide.style.cssText="background:#fff;border-radius:12px;padding:10px 14px;line-height:1.8;text-align:center";
 var base=inspector;inspector=function(){base();var c=clip(),box=$("insp");if(!c)return;
  var more=mk("details","<summary>詳しい調整</summary>",box);more.style.cssText="display:grid;gap:8px";
  [].slice.call(box.querySelectorAll("label")).forEach(function(l){if(/開始|横位置|縦位置|回転|不透明|明るさ|コントラスト|彩度|ぼかし/.test(l.textContent))more.append(l)});
  if(c.k=="audio")return;var q=mk("div","",box,box.firstChild);q.className="row";
  [["中央へ",{x:0,y:0,r:0}],["モノクロ",{sa:0,ct:110,br:100}],["鮮やか",{sa:160,ct:110,br:105}],["元の色",{sa:100,ct:100,br:100}]].forEach(function(p){mk("button",p[0],q).onclick=function(){Object.assign(c,p[1]);commit()}})};
 var ui0=ui;ui=function(){ui0();guide.hidden=P.clips.length>0};
 /* 自動保存 */
 var db=new Promise(function(ok,ng){var r=indexedDB.open("fvideo",1);r.onupgradeneeded=function(){r.result.createObjectStore("kv")};r.onsuccess=function(){ok(r.result)};r.onerror=ng});
 function idb(mode,fn){return db.then(function(d){return new Promise(function(ok,ng){var tx=d.transaction("kv",mode),r=fn(tx.objectStore("kv"));tx.oncomplete=function(){ok(r.result)};tx.onerror=ng})})}
 var put=function(k,v){return idb("readwrite",function(s){return s.put(v,k)}).catch(function(){})},saved={},ready=false;
 function save(){if(!ready)return;P.clips.forEach(function(c){var x=c.a&&A[c.a];if(x&&!saved[c.a]){saved[c.a]=1;put(c.a,{file:x.file,name:x.name,kind:x.kind,dur:x.dur})}});put("P",JSON.stringify(P))}
 var c0=commit;commit=function(){c0();save()};var t0=travel;travel=function(d){t0(d);save()};$("bg").onchange=function(){commit()};
 mk("button","新規",head,$("undo")).onclick=function(){if(!confirm("今の編集内容を消して新しく始めますか？"))return;ready=false;idb("readwrite",function(s){return s.clear()}).then(function(){P.clips=[];location.reload()})};
 (async function(){try{var j=await idb("readonly",function(s){return s.get("P")});if(j&&!P.clips.length){var p=JSON.parse(j);
   for(var c of p.clips){if(!c.a||A[c.a])continue;var x=await idb("readonly",function(s){return s.get(c.a)});if(!x)continue;x.url=URL.createObjectURL(x.file);if(x.kind=="image"){x.img=new Image();x.img.src=x.url;await x.img.decode()}A[c.a]=x;saved[c.a]=1;
    (function(id,x){var b=mk("button","",$("assets"));b.className="asset";b.textContent=x.name;b.onclick=function(){stop();add(x.kind,id)}})(c.a,x)}
   p.clips=p.clips.filter(function(c){return !c.a||A[c.a]});P=p;hist=[JSON.stringify(P)];hp=0}}catch(e){}ready=true;ui()})();
})();
