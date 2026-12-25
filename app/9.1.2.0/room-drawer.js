/* 複数ルーム切り替え v2
   - PC（サイドバーがある幅）: サイドバー右に常時表示の一覧を並べる。開閉ボタンなし。本文はその分だけ狭くなる（重ならない）。
   - スマホ: 入力欄の上の「―」ハンドル（入力欄と同じ幅の帯。線は短いまま）をタップ、または指でつかんで上下に動かして開閉する。
     シート上端のつまみも同じようにつかんで下げると閉じる。背景タップ・Escでも閉じる。
   - 一覧に入れられるルームの数に上限はない（9.1.9.174）。未読数は1回の要求でまとめて取得する。
   body に transform:scale が掛かる場合があるため、座標計算はせず DOM の流れ・入力欄基準の absolute で配置する。 */
(function(){
'use strict';
if(window.__fmRoomDrawer)return;window.__fmRoomDrawer=true;
var KEY='f-open-rooms',open=false,unread={},ids=[],sig='',api=null,mode='',busy=false,lastPoll=0;
function normId(v){return typeof v==='string'&&/^lounge$/i.test(v.trim())?'default':v}
try{var saved=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(saved)){var seen={};ids=saved.map(normId).filter(function(v){if(typeof v!=='string'||!/^[A-Za-z0-9_-]{1,80}$/.test(v)||seen[v])return false;seen[v]=1;return true})}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ids))}catch(e){}}

var css=document.createElement('style');
css.textContent=''
/* 共通 */
+'#rdP{font-family:var(--ff);color:var(--ink,#101719);box-sizing:border-box}'
+'#rdP *{box-sizing:border-box}'
+'.rdHd{display:flex;align-items:baseline;justify-content:space-between;padding:4px 8px 8px;font-size:12px;font-weight:700;color:var(--muted,#627478);letter-spacing:.04em}'
+'.rdHd small{font-size:11px;font-weight:600}'
+'.rdL{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}'
+'.rdR{position:relative;display:flex;align-items:center;border-radius:12px;transition:background .15s}'
+'.rdR:hover{background:var(--surface-sub,#f4fafb)}'
+'.rdR.cur{background:color-mix(in srgb,var(--teal,#2dabb5) 14%,var(--surface,#fff))}'
+'.rdR.cur::before{content:"";position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:3px;background:var(--teal,#2dabb5)}'
+'.rdN{flex:1;min-width:0;display:flex;align-items:center;gap:9px;border:0;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer;padding:9px 6px 9px 10px;text-align:left;border-radius:12px}'
+'.rdN:focus-visible,.rdX:focus-visible,.rdA:focus-visible,#rdH:focus-visible{outline:2px solid var(--teal,#2dabb5);outline-offset:-2px}'
+'.rdI{flex:0 0 26px;height:26px;border-radius:9px;display:grid;place-items:center;font-size:13px;font-weight:800;background:var(--surface-sub,#f4fafb);color:var(--teal-dark,#147a91);border:1px solid var(--border,#e4eef0)}'
+'.rdR.cur .rdI{background:var(--teal,#2dabb5);color:#fff;border-color:transparent}'
+'.rdT{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}'
+'.rdR.cur .rdT{font-weight:700;color:var(--teal-dark,#147a91)}'
+'.rdB{flex:0 0 auto;min-width:20px;height:20px;line-height:20px;text-align:center;background:var(--teal,#2dabb5);color:#fff;border-radius:10px;padding:0 6px;font-size:11.5px;font-weight:700}'
+'.rdX{flex:0 0 28px;height:28px;margin-right:4px;border:0;border-radius:50%;background:none;color:var(--muted,#627478);font:inherit;font-size:16px;line-height:1;cursor:pointer;display:grid;place-items:center}'
+'.rdX:hover{background:color-mix(in srgb,var(--ink,#101719) 8%,transparent);color:var(--ink,#101719)}'
+'.rdA{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:8px;border:1px dashed color-mix(in srgb,var(--teal,#2dabb5) 55%,var(--border,#e4eef0));border-radius:12px;background:none;color:var(--teal-dark,#147a91);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;padding:10px}'
+'.rdA:hover{background:color-mix(in srgb,var(--teal,#2dabb5) 8%,transparent)}'
/* PC: 常時表示（サイドバーの角の下に潜らせて一体に見せる） */
+'#rdP.dock{position:relative;z-index:5;flex:0 0 var(--rd-w,220px);width:var(--rd-w,220px);margin-left:-18px;padding:14px 10px 14px 28px;background:var(--surface,#fff);border-right:1px solid var(--border,#e4eef0);overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column}'
+'#rdP.dock .rdX{opacity:0;transition:opacity .12s}#rdP.dock .rdR:hover .rdX,#rdP.dock .rdX:focus-visible{opacity:1}'
+'@media (hover:none){#rdP.dock .rdX{opacity:1}}'
+'@media (max-width:1100px){:root{--rd-w:196px}}@media (max-width:960px){:root{--rd-w:172px}}'
+'@media (max-width:1040px){body.rd-dock .room-header{flex-wrap:wrap;row-gap:4px}body.rd-dock .room-header .room-left{flex:1 1 100%;min-width:0}body.rd-dock .room-header .header-actions{margin-left:auto}}'
/* スマホ: 下からのシート */
+'#rdS{position:fixed;inset:0;z-index:34;background:rgba(8,24,30,.28);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}#rdS.on{opacity:1;visibility:visible}'
+'#rdP.sheet{position:fixed;left:0;right:0;bottom:0;z-index:35;max-height:min(70%,520px);overflow-y:auto;overscroll-behavior:contain;background:var(--surface,#fff);border-radius:22px 22px 0 0;box-shadow:0 -8px 28px rgba(18,56,66,.2);padding:4px 12px calc(14px + env(safe-area-inset-bottom,0px));transform:translateY(105%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.8,.2,1),visibility .26s}'
+'#rdP.sheet.on{transform:none;visibility:visible}'
+'#rdP.sheet .rdN{padding:12px 6px 12px 10px;font-size:15px}#rdP.sheet .rdX{flex-basis:36px;height:36px}'
+'.rdG{display:block;width:calc(100% + 24px);height:28px;margin:-4px -12px 2px;border:0;background:none;cursor:grab;position:relative;touch-action:none;-webkit-tap-highlight-color:transparent}'
+'#rdP.sheet.drag,#rdS.drag{transition:none!important}'
+'.rdG::after,#rdH::after{content:"";position:absolute;left:50%;top:50%;width:36px;height:4px;margin:-2px 0 0 -18px;border-radius:4px;background:color-mix(in srgb,var(--ink,#101719) 28%,transparent)}'
/* スマホ: 入力欄の上の「―」ハンドル */
+'#rdH{position:absolute;left:-1px;right:-1px;bottom:calc(100% + 4px);z-index:2;height:22px;border:1px solid var(--border,#e4eef0);border-radius:12px;background:var(--surface,#fff);box-shadow:0 2px 8px rgba(18,56,66,.12);padding:0;margin:0;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent;transition:bottom .18s,opacity .18s,background .12s}'
+'#rdH.lift{bottom:calc(100% + 24px)}#rdH:active,#rdH.drag{background:var(--surface-sub,#f4fafb);cursor:grabbing}'
+'#rdH .rdB{position:absolute;right:10px;top:50%;margin-top:-9px;height:18px;line-height:18px;min-width:18px;font-size:10.5px;padding:0 5px;box-shadow:0 0 0 2px var(--surface,#fff)}'
+'@media(prefers-reduced-motion:reduce){#rdP,#rdS,#rdH,.rdR{transition:none!important}}';
document.head.appendChild(css);

function el(t,cls,txt){var e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
var panel=el('div'),shade=el('div'),handle=el('button');
panel.id='rdP';shade.id='rdS';handle.id='rdH';handle.type='button';
panel.setAttribute('role','navigation');panel.setAttribute('aria-label','開いているルーム');
handle.setAttribute('aria-controls','rdP');handle.setAttribute('aria-expanded','false');

function cur(){try{var v=api&&api.current();return v?normId(v):null}catch(e){return null}}
function roomList(){try{return (api&&api.rooms())||[]}catch(e){return[]}}
function headerName(){var t=document.getElementById('roomTitleText');return t?t.textContent.trim():''}
function nameOf(id,rooms){var nid=normId(id),r=rooms.find(function(x){return x&&normId(x.id)===nid});if(r){var rn=r.name||'';if(nid==='default'&&(!rn||rn==='デフォルト'||rn==='デフォルトルーム'))return 'ラウンジ';return rn||'ルーム'}if(nid===cur())return headerName()||(nid==='default'?'ラウンジ':'ルーム');return null}
function label(n){return n>99?'99+':String(n)}
function total(){var c=cur(),vis=visibleIds(roomList());return vis.reduce(function(a,i){return a+(i===c?0:unread[i]||0)},0)}
function visibleIds(rooms){var c=cur();return ids.filter(function(id){return id===c||nameOf(id,rooms)!==null||!rooms.length})}

function render(force){
 var rooms=roomList(),c=cur(),list=visibleIds(rooms);
 var key=[mode,c,list.map(function(id){return id+':'+(nameOf(id,rooms)||'')+':'+(unread[id]||0)}).join('|')].join('#');
 if(!force&&key===sig)return;sig=key;
 var focusId=document.activeElement&&panel.contains(document.activeElement)?document.activeElement.getAttribute('data-k'):null;
 panel.textContent='';
 if(mode==='sheet'){var g=el('button','rdG');g.type='button';g.setAttribute('aria-label','閉じる');g.onclick=function(e){if(e.detail===0)toggle(false)};panel.append(g)}
 var hd=el('div','rdHd','ルーム');hd.append(el('small','',list.length+'件'));panel.append(hd);
 var ul=el('ul','rdL');
 list.forEach(function(id){
  var name=nameOf(id,rooms)||id,isCur=id===c,li=el('li','rdR'+(isCur?' cur':''));
  var b=el('button','rdN');b.type='button';b.setAttribute('data-k','n:'+id);b.title=name;
  if(isCur)b.setAttribute('aria-current','page');
  b.append(el('span','rdI',(Array.from(name)[0]||'#').toUpperCase()),el('span','rdT',name));
  var n=isCur?0:unread[id]||0;if(n){var bd=el('span','rdB',label(n));bd.setAttribute('aria-label','未読'+label(n)+'件');b.append(bd)}
  b.onclick=function(){if(mode==='sheet')toggle(false);if(id!==cur()){unread[id]=0;try{api.switch(id)}catch(e){}render()}};
  li.append(b);
  if(!isCur){var x=el('button','rdX','×');x.type='button';x.setAttribute('data-k','x:'+id);x.setAttribute('aria-label',name+'を一覧から外す');x.title='一覧から外す';
   x.onclick=function(e){e.stopPropagation();ids=ids.filter(function(v){return v!==id});delete unread[id];save();render(true);updateHandle()};li.append(x)}
  ul.append(li)});
 panel.append(ul);
 var add=el('button','rdA','＋ ルームを追加');add.type='button';add.setAttribute('data-k','add');
 add.onclick=function(){if(mode==='sheet')toggle(false);try{api.browse()}catch(e){}};
 panel.append(add);
 if(focusId){var esc=(window.CSS&&CSS.escape)?CSS.escape(focusId):focusId.replace(/["\\]/g,'\\$&');var f=panel.querySelector('[data-k="'+esc+'"]');if(f)f.focus()}
}

function updateHandle(){
 var n=total(),bd=handle.querySelector('.rdB');
 if(n){if(!bd){bd=el('span','rdB');handle.append(bd)}bd.textContent=label(n)}else if(bd)bd.remove();
 handle.setAttribute('aria-label','ルーム一覧を開く'+(n?'（未読'+label(n)+'件）':''));
}

function blocked(){return !!document.querySelector('.overlay.open,.modal.open,.modal-overlay.open,[id$="Modal"].open')}

function place(){
 api=window.__fmRooms||null;
 var app=document.querySelector('.app'),side=document.querySelector('.sidebar'),input=document.getElementById('messageInput');
 if(!api||!app||!cur()){document.body.classList.remove('rd-dock');if(panel.parentNode)panel.remove();if(handle.parentNode)handle.remove();if(open)toggle(false);mode='';return}
 var c=cur();if(ids.indexOf(c)<0){ids.push(c);save()}unread[c]=0;
 var desk=!!side&&getComputedStyle(side).display!=='none';
 var m=desk?'dock':'sheet';
 if(m!==mode){mode=m;if(open)toggle(false);panel.className=m;sig=''}
 if(desk){
  document.body.classList.add('rd-dock');
  if(handle.parentNode)handle.remove();if(shade.parentNode)shade.remove();
  if(panel.parentNode!==app||panel.previousElementSibling!==side)side.after(panel);
 }else{
  document.body.classList.remove('rd-dock');
  if(panel.parentNode!==document.body)document.body.append(panel);
  if(shade.parentNode!==document.body)document.body.insertBefore(shade,panel);
  var stack=input&&input.closest('.composer-stack');
  var show=!!stack&&input.getClientRects().length>0&&!blocked()&&!open;
  if(stack&&handle.parentNode!==stack)stack.append(handle);
  handle.style.display=show?'':'none';
  /* 帯の左右を入力欄（composerForm）の外枠にぴったり合わせる（線は短いまま中央） */
  if(show){var f=stack.querySelector('#composerForm')||input,fr=f.getBoundingClientRect(),hr=handle.getBoundingClientRect(),cl=parseFloat(handle.style.left)||-1,cr=parseFloat(handle.style.right)||-1;
   if(fr.width&&hr.width){var nl=cl+(fr.left-hr.left),nr=cr+(hr.right-fr.right);if(Math.abs(nl-cl)>.5||Math.abs(nr-cr)>.5){handle.style.left=nl+'px';handle.style.right=nr+'px'}}}
  var tb=document.getElementById('typingBar');handle.classList.toggle('lift',!!tb&&tb.textContent.trim().length>0);
  updateHandle();
  if(open&&blocked())toggle(false);
 }
 render();
}

function toggle(v){
 if(mode!=='sheet')v=false;
 if(open===v)return;open=v;
 panel.classList.toggle('on',v);shade.classList.toggle('on',v);handle.setAttribute('aria-expanded',String(v));
 panel.setAttribute('aria-hidden',mode==='sheet'&&!v?'true':'false');
 if(v){render(true);pollSoon();setTimeout(function(){var f=panel.querySelector('.rdR.cur .rdN')||panel.querySelector('.rdN');if(f)f.focus({preventScroll:true})},60)}
 else if(panel.contains(document.activeElement)&&handle.isConnected)handle.focus({preventScroll:true});
 place();
}

async function poll(){
 if(busy||!api||document.hidden)return;busy=true;lastPoll=Date.now();
 try{var read=api.read()||{},c=cur(),req=[];
  ids.forEach(function(id){if(id!==c&&Number(read[id]||0)>0)req.push({id:id,since:Number(read[id])})});
  /* 1回の要求で最大40件。多い場合は表示順の先頭から順に回す。 */
  if(req.length&&typeof api.unread==='function'){
   for(var i=0;i<req.length;i+=40){
    var res=await api.unread(req.slice(i,i+40)),counts=(res&&res.counts)||{};
    req.slice(i,i+40).forEach(function(r){if(r.id===cur()){unread[r.id]=0;return}var n=Number(counts[r.id]);unread[r.id]=n>0?Math.min(n,999):0});
    if(i+40<req.length)await new Promise(function(r){setTimeout(r,1500)});
   }
  }
 }catch(e){}
 busy=false;place();
}
function pollSoon(){if(Date.now()-lastPoll>15000)poll()}

/* つかんで上下に動かす。ハンドル（閉→開）とシート上端のつまみ（開→閉）で共通。
   動かした距離に合わせてシートが指に付いてくる。小さな動きはタップ扱い。 */
var drag=null;
function sheetH(){return panel.getBoundingClientRect().height||320}
function dragStart(e,from){
 if(mode!=='sheet'||(e.button!=null&&e.button>0))return;
 drag={from:from,y:e.clientY,t:Date.now(),dy:0,moved:false,id:e.pointerId,el:e.currentTarget};
 try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}
}
function dragMove(e){
 if(!drag||e.pointerId!==drag.id)return;
 var dy=e.clientY-drag.y;drag.dy=dy;
 if(!drag.moved&&Math.abs(dy)<6)return;
 if(!drag.moved){drag.moved=true;drag.h=sheetH();panel.classList.add('drag');shade.classList.add('drag');handle.classList.add('drag');
  if(drag.from==='handle'){panel.style.visibility='visible';shade.style.visibility='visible'}}
 e.preventDefault();
 var h=drag.h,off=drag.from==='handle'?Math.max(0,Math.min(h,h+dy)):Math.max(0,Math.min(h,dy));
 panel.style.transform='translateY('+off+'px)';shade.style.opacity=String(1-off/h);
}
function dragEnd(e,cancel){
 if(!drag||(e&&e.pointerId!==drag.id))return;
 var d=drag;drag=null;
 try{d.el.releasePointerCapture(d.id)}catch(_){}
 panel.classList.remove('drag');shade.classList.remove('drag');handle.classList.remove('drag');
 panel.style.transform='';panel.style.visibility='';shade.style.opacity='';shade.style.visibility='';
 if(cancel)return;
 var v=d.dy/Math.max(1,Date.now()-d.t);
 if(d.from==='handle'){if(!d.moved||d.dy<-Math.min(80,(d.h||300)*0.25)||v<-0.4)toggle(true)}
 else{if(!d.moved||d.dy>Math.min(90,(d.h||300)*0.25)||v>0.4)toggle(false)}
}
handle.addEventListener('pointerdown',function(e){dragStart(e,'handle')});
handle.addEventListener('pointermove',dragMove);
handle.addEventListener('pointerup',function(e){dragEnd(e)});
handle.addEventListener('pointercancel',function(e){dragEnd(e,true)});
handle.addEventListener('click',function(e){if(e.detail===0)toggle(true)});
panel.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.rdG'))dragStart(e,'grip')});
panel.addEventListener('pointermove',dragMove);
panel.addEventListener('pointerup',function(e){dragEnd(e)});
panel.addEventListener('pointercancel',function(e){dragEnd(e,true)});
/* 一覧の最上部からの下スワイプでも閉じる（つまみ以外の場所） */
var ty=null;
panel.addEventListener('touchstart',function(e){ty=(mode==='sheet'&&panel.scrollTop<=0&&!(e.target.closest&&e.target.closest('.rdG')))?e.touches[0].clientY:null},{passive:true});
panel.addEventListener('touchmove',function(e){if(ty===null)return;var dy=e.touches[0].clientY-ty;panel.style.transform=dy>0?'translateY('+dy+'px)':''},{passive:true});
panel.addEventListener('touchend',function(e){if(ty===null)return;var dy=(e.changedTouches[0]||{}).clientY-ty;ty=null;panel.style.transform='';if(dy>70)toggle(false)});
shade.addEventListener('click',function(){toggle(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&open){e.stopPropagation();toggle(false)}},true);
addEventListener('resize',place);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pollSoon()});
setInterval(place,600);setInterval(poll,60000);setTimeout(poll,5000);
place();
})();
