/* mfxSvc: lead sender (server when configured, otherwise a ready email the user sends) + "More services" rubric. Idempotent. */
try{(function(){
const DE=document.documentElement;if(DE.__mfxSvcOn)return;DE.__mfxSvcOn=1;
const C=__SVC__,U=C.u,D=document,$i=id=>D.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v||'').trim());
/* ---------- lead sender ----------
   mfLead({kind,subject,fields:{label:value},files:[File]}) -> Promise<'server'|'mail'>
   server: POST JSON to MF_LEAD_API + '/lead' (needs the lead worker, tools/worker/lead.js)
   fallback: opens a ready email to Modern Forest that the user sends himself. */
function api(){try{return String(window.MF_LEAD_API||'').replace(/\/+$/,'')}catch(_){return ''}}
const b64=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]||'');fr.onerror=()=>r('');fr.readAsDataURL(f)});
async function serverSend(o){const a=api();if(!a||window.claude)return false;
 try{const files=[];let tot=0;for(const f of (o.files||[]).slice(0,6)){if(f.size>4e6||tot+f.size>8e6)continue;tot+=f.size;files.push({name:f.name,type:f.type,data:await b64(f)})}
  const r=await fetch(a+'/lead',{method:'POST',keepalive:!files.length,headers:{'content-type':'application/json'},body:JSON.stringify({kind:o.kind,subject:o.subject,fields:o.fields,files,app:C.v,page:location.href.split('?')[0]})});
  return r.ok}catch(_){return false}}
function mailto(o){const body=Object.entries(o.fields||{}).map(([k,v])=>k+': '+v).join('\n');
 const u='mailto:'+C.mail+'?subject='+encodeURIComponent(o.subject)+'&body='+encodeURIComponent(body);
 try{const w=window.open(u,'_blank');if(!w)location.href=u}catch(_){location.href=u}}
async function mfLead(o){if(await serverSend(o))return 'server';if(o.silent)return 'none';mailto(o);return 'mail'}
window.mfLead=mfLead;window.mfLeadQuiet=o=>serverSend(o);
/* ---------- request form (shared by services, permits and the start form) ---------- */
const css=`.mfsv{position:relative;overflow:hidden;border-radius:22px;padding:20px 16px 18px;background:radial-gradient(120% 90% at 50% 120%,rgba(255,120,40,.55),transparent 60%),linear-gradient(160deg,#5a0f0a,#2a0805 70%);border:1px solid rgba(255,120,60,.55);box-shadow:0 18px 50px -22px rgba(255,80,30,.7);color:#fff}
.mfsv:before{content:'';position:absolute;inset:auto -20% -40% -20%;height:70%;background:radial-gradient(closest-side,rgba(255,170,60,.45),transparent);animation:mfsvf 3.2s ease-in-out infinite alternate;pointer-events:none}
@keyframes mfsvf{from{transform:translateY(8%) scaleY(.9);opacity:.75}to{transform:translateY(0) scaleY(1.08);opacity:1}}
.mfsv h2{position:relative;margin:0 0 4px;font-size:clamp(21px,5vw,28px);font-weight:900;line-height:1.15;color:#fff}
.mfsv h2 span{margin-inline-end:6px}
.mfsv .mfsv-s{position:relative;margin:0 0 14px;color:#ffd9c2;font-size:14.5px;line-height:1.5}
.mfsv .mfsv-g{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.mfsv .mfsv-c{display:grid;gap:4px;text-align:start;font:inherit;color:#fff;cursor:pointer;background:rgba(0,0,0,.28);border:1px solid rgba(255,140,80,.45);border-radius:16px;padding:12px 14px;transition:background .15s,transform .15s}
.mfsv .mfsv-c:hover{background:rgba(255,90,30,.25);transform:translateY(-1px)}
.mfsv .mfsv-c b{font-size:15.5px;line-height:1.3}.mfsv .mfsv-c span{font-size:13px;color:#ffd0b5;line-height:1.45}
.mfsv .mfsv-c i{font-style:normal;font-size:12.5px;font-weight:800;color:#ffc24a}
.mfsv.fold .mfsv-c:nth-child(n+5){display:none}
.mfsv .mfsv-more{position:relative;margin-top:10px;width:100%;min-height:46px;border-radius:999px;border:1px solid rgba(255,170,90,.7);background:rgba(255,90,30,.28);color:#fff;font:800 15px inherit;cursor:pointer}
.mfsv .mfsv-fd{position:relative;margin:14px 0 0;padding-top:12px;border-top:1px solid rgba(255,150,90,.35);font-size:13.5px;line-height:1.55;color:#ffe3d1}
#mfReqM{position:fixed;inset:0;z-index:2147482990;background:rgba(0,0,0,.72);display:grid;place-items:center;padding:14px;overflow:auto}
#mfReqM .box{width:min(520px,100%);max-height:calc(100vh - 28px);overflow:auto;background:#141b16;color:#eee;border:1px solid rgba(255,120,60,.5);border-radius:20px;padding:18px;display:grid;gap:10px;font-family:inherit}
#mfReqM h3{margin:0;font-size:19px;color:#fff}#mfReqM .sub{margin:-4px 0 4px;font-size:13.5px;color:#b9c7be}
#mfReqM label{display:grid;gap:4px;font-size:13.5px;color:#c7d3cb}
#mfReqM input,#mfReqM textarea,#mfReqM select{font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:#0d130f;color:#fff}
#mfReqM .row2{display:flex;gap:8px;flex-wrap:wrap}#mfReqM .row2 button{flex:1;min-height:48px;border-radius:999px;font:800 16px inherit;cursor:pointer;border:0}
#mfReqM .go{background:linear-gradient(135deg,#ff6a2b,#d9431a);color:#fff}#mfReqM .no{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2)!important}
#mfReqM .err{color:#ff9b7a;font-size:13.5px;min-height:1em}#mfReqM .note{font-size:12.5px;color:#9fb0a5}
#mfReqM .done{font-size:17px;font-weight:800;color:#fff;line-height:1.5}`;
function addCss(){if(!$i('mfSvcCss')){const s=D.createElement('style');s.id='mfSvcCss';s.textContent=css;D.head.appendChild(s)}}
/* opts: {title, sub, kind, subject, extra:[labels], fields:[{k,label,type,opts,req}], noFiles, doneText, onDone} */
function reqForm(o){addCss();const old=$i('mfReqM');if(old)old.remove();
 const m=D.createElement('div');m.id='mfReqM';m.dir=C.dir;m.setAttribute('role','dialog');
 const base=[{k:'n',label:U.n,req:1},{k:'ph',label:U.ph,type:'tel',req:1},{k:'em',label:U.em,type:'email',req:1},{k:'pl',label:U.pl}];
 const ex=(o.extra||[]).map((l,i)=>({k:'x'+i,label:l}));
 const flds=o.fields||base.concat(ex,[{k:'d',label:U.d,type:'area'}]);
 const inp=f=>f.type==='area'?`<textarea data-k="${f.k}" rows="3"></textarea>`:f.type==='select'?`<select data-k="${f.k}">${f.opts.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:`<input data-k="${f.k}" type="${f.type||'text'}" ${f.type==='tel'?'inputmode="tel" autocomplete="tel"':f.type==='email'?'autocomplete="email"':f.k==='n'?'autocomplete="name"':''}>`;
 m.innerHTML=`<form class="box" novalidate><h3>${esc(o.title)}</h3>${o.sub?`<p class="sub">${esc(o.sub)}</p>`:''}${flds.map(f=>`<label>${esc(f.label)}${f.req?' *':''}${inp(f)}</label>`).join('')}${o.noFiles?'':`<label>${esc(U.f)}<input data-k="files" type="file" multiple accept="image/*,.pdf,.doc,.docx"></label>`}<div class="err" aria-live="polite"></div><p class="note">${esc(U.priv)}</p><div class="row2"><button type="submit" class="go">${esc(o.sendText||U.send)}</button><button type="button" class="no">${esc(U.x)}</button></div></form>`;
 D.body.appendChild(m);const fm=m.querySelector('form');const close=()=>m.remove();
 m.querySelector('.no').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
 const val=k=>{const e=fm.querySelector(`[data-k="${k}"]`);return e?String(e.value||'').trim():''};
 fm.onsubmit=async e=>{e.preventDefault();
  const miss=flds.some(f=>f.req&&!val(f.k))||(flds.some(f=>f.k==='em')&&!okMail(val('em')));
  if(miss){m.querySelector('.err').textContent=U.req;return}
  const fields={};flds.forEach(f=>{const v=val(f.k);if(v)fields[f.label]=v});
  const fi=fm.querySelector('[data-k="files"]');const files=fi?[...fi.files]:[];if(files.length&&!o.noFiles)fields['📎']=files.map(f=>f.name).join(', ');
  const vals={};flds.forEach(f=>vals[f.k]=val(f.k));
  fm.querySelector('.go').disabled=true;
  const how=await mfLead({kind:o.kind,subject:o.subject+(vals.pl?' – '+vals.pl:''),fields,files});
  fm.innerHTML=`<p class="done">✅ ${esc(o.doneText||U.done)}</p>${how==='mail'?`<p class="note">${esc(U.mail)}</p>`:''}<div class="row2"><button type="button" class="no">${esc(U.x)}</button></div>`;
  fm.querySelector('.no').onclick=close;try{o.onDone&&o.onDone(vals,how)}catch(_){}};
 setTimeout(()=>{const f=fm.querySelector('input,textarea');f&&f.focus({preventScroll:true})},50);return m}
window.mfReqForm=reqForm;
/* ---------- the rubric ---------- */
function build(){if($i('mfSvc'))return;const host=$i('vMap');if(!host)return;addCss();
 const s=D.createElement('section');s.id='mfSvc';s.className='mfsv';s.dir=C.dir;
 s.innerHTML=`<h2><span aria-hidden="true">🔥</span>${esc(U.t)}</h2><p class="mfsv-s">${esc(U.s)}</p><div class="mfsv-g">${C.sv.map((x,i)=>`<button type="button" class="mfsv-c" data-i="${i}"><b>${esc(x.t)}</b>${x.s?`<span>${esc(x.s)}</span>`:''}<i>${esc(U.o)} ›</i></button>`).join('')}</div>${C.sv.length>4?`<button type="button" class="mfsv-more">${esc(U.all)} (${C.sv.length}) ▾</button>`:''}${U.fd?`<p class="mfsv-fd">${esc(U.fd)}</p>`:''}`;
 const mo=s.querySelector('.mfsv-more');if(mo){s.classList.add('fold');mo.onclick=()=>{s.classList.remove('fold');mo.remove()}}
 s.querySelectorAll('.mfsv-c').forEach(b=>b.onclick=()=>{const x=C.sv[+b.dataset.i];reqForm({title:x.t,sub:x.s,kind:'service:'+x.id,subject:'Modern Forest – '+x.t,extra:x.x,doneText:/^(tree1?|permit)$/.test(x.id)?window.mfCutDone:undefined})});
 const first=host.firstElementChild;const anchor=$i('yaara')||first;
 (anchor&&anchor.parentNode===host?anchor:first).insertAdjacentElement('afterend',s)}
window.__mfxSvcBuild=build;
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',build);else build();
})()}catch(e){}
