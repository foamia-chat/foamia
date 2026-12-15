(function(){
'use strict';
var form=document.getElementById('f');if(!form)return;
var kind=document.body.getAttribute('data-kind');
var base=(typeof window.FOAMIA_CHAT_WORKER_BASE==='string'&&window.FOAMIA_CHAT_WORKER_BASE)||'https://foamia-ai.stpr.workers.dev';
var msg=document.getElementById('msg'),btn=document.getElementById('send'),done=document.getElementById('done');
var qs=new URLSearchParams(location.search);
var ref=String(qs.get('report')||'').slice(0,120);
var refBox=document.getElementById('refBox');
if(refBox&&ref){refBox.hidden=false;refBox.querySelector('b').textContent=ref}
function val(n){var el=form.elements[n];return el?String(el.value||'').trim():''}
form.addEventListener('submit',function(e){
  e.preventDefault();
  msg.textContent='';
  var p={kind:kind,title:val('title'),details:val('details'),contact:val('contact'),website:val('website')};
  if(kind==='defect'){p.ref=ref;p.steps=val('steps');p.where=val('where')}
  if(kind==='function-request'){p.value=val('value')}
  if(kind==='collaborator'){p.availability=val('availability');p.roles=[].slice.call(form.querySelectorAll('input[name=roles]:checked')).map(function(c){return c.value})}
  if(!p.title||!p.details){msg.textContent='必須項目を入力してください。';return}
  if(kind==='collaborator'&&!p.contact){msg.textContent='連絡先を入力してください。';return}
  btn.disabled=true;btn.textContent='送信中…';
  var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},20000);
  fetch(base+'/__ctl/forms/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),signal:ctl.signal})
    .then(function(r){return r.json().catch(function(){return{}}).then(function(d){if(!r.ok||d.ok===false)throw new Error(d.error||'送信できませんでした。時間をおいてもう一度お試しください。');return d})})
    .then(function(){form.hidden=true;done.hidden=false;window.scrollTo({top:0})})
    .catch(function(err){msg.textContent=err&&err.name==='AbortError'?'通信がタイムアウトしました。もう一度お試しください。':(err&&err.message)||'送信できませんでした。';btn.disabled=false;btn.textContent='送信する'})
    .then(function(){clearTimeout(to)});
});
})();
