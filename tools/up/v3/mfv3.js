/* ===== Modern Forest v3: report types, plot boundary, project route, value line, letters, felling, services, questionnaire ===== */
try{(function(){
const DE=document.documentElement;if(DE.__mfv3)return;DE.__mfv3=1;
const G=(n)=>{try{return (0,eval)(n)}catch(_){return undefined}};          /* read a global lexical binding (const/let) */
const SETG=(n,v)=>{try{window.__v3tmp=v;(0,eval)(n+'=window.__v3tmp');return true}catch(_){return false}finally{delete window.__v3tmp}};
const VAR=window.MFV3_V||G('MFV')||'he';
const T=window.__V3S||{};
const IL=['he','il','ru'].includes(VAR);
const EUR=['es','pt','el','it','de','fr','hr'].includes(VAR);
const SYL=VAR!=='he';
const RTL=T.dir==='rtl';
const PR=SYL?{one:15,two:21,big:30,lx:2,l1:4,l2:3}:{one:49,two:69,big:99,lx:8,l1:15,l2:10};
const LIM=SYL?{one:1000,big:3000,two:2000}:{one:1000,big:3000,two:2000};
const fp=n=>VAR==='he'?'₪'+n:EUR?(String(n).replace('.',',')+' €'):('$'+n);
const MAIL='modernforest.global@gmail.com';
const LEAD=String(window.MF_LEAD||'https://mf-lead.modanyshay.workers.dev').replace(/\/+$/,'');
const APPN=window.MFV3_APP||(VAR==='he'?'Yaara':'Sylvia');
const PLAY=()=>{try{return /[?&]src=play\b/.test(location.search)||localStorage.getItem('mfPlay')==='1'||localStorage.getItem('mf_play')==='1'}catch(_){return false}};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const st=()=>LS.get('mfv3',{});const save=o=>{const s=Object.assign(st(),o);LS.set('mfv3',s);return s};
const t=(k,o)=>{let s=T[k]==null?'':String(T[k]);if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);if(T.dir==='rtl')s=s.replace(/Modern Forest/g,'\u2068Modern Forest\u2069');return s};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i);
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(String(v||'').trim());
const okTel=v=>String(v||'').replace(/\D/g,'').length>=7;
const kname=k=>({one:t('o_one'),two:t('o_two'),project:t('o_proj'),letter:t('o_let')}[k]||'');
const kprice=(k,big)=>k==='one'?fp(big?PR.big:PR.one):k==='two'?fp(PR.two):k==='project'?t('o_proj_p'):k==='letter'?t('o_let_p',{p:fp(PR.l1)}):'';
const API=()=>String(window.YAARA_API||'').replace(/\/+$/,'');

/* ---------- sending to Modern Forest ---------- */
async function post(p){const body=JSON.stringify(p);
  try{const r=await fetch(LEAD,{method:'POST',headers:{'content-type':'text/plain;charset=UTF-8'},body,keepalive:body.length<60000});const j=await r.json().catch(()=>({}));return !!(r.ok&&j.ok)}catch(_){return false}}
async function send(p){p=Object.assign({app:APPN,v:VAR,t:new Date().toISOString(),page:location.pathname},p);
  const ok=await post(p);if(ok)return true;
  const q=Object.assign({},p);delete q.images;delete q.files;q.retry=1;const ob=LS.get('mfv3_out',[]);if(ob.length<30){ob.push(q);LS.set('mfv3_out',ob)}return false}
let flushing=false;async function flush(){if(flushing)return;flushing=true;try{const ob=LS.get('mfv3_out',[]);if(!ob.length)return;const left=[];for(const p of ob){if(!(await post(p)))left.push(p)}LS.set('mfv3_out',left)}finally{flushing=false}}
setTimeout(flush,4000);window.addEventListener('online',flush);
function mailto(subject,fields,text){const body=Object.keys(fields||{}).map(k=>k+': '+fields[k]).join('\n')+(text?'\n\n'+text:'');return 'mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.slice(0,1800))}
function failBox(subject,fields,text){const d=mk('div','v3-fail');d.appendChild(mk('p','',esc(t('snd_fail'))));const a=mk('a','v3-btn sec','✉️ '+esc(t('snd_mail')));a.href=mailto(subject,fields,text);a.target='_blank';a.rel='noopener';d.appendChild(a);return d}
async function fileB64(f,max){try{const im=await new Promise((ok,no)=>{const u=URL.createObjectURL(f);const i=new Image();i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(u),2000)};i.onerror=no;i.src=u});
  const k=Math.min(1,(max||1280)/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.82).split(',')[1]}catch(_){return null}}
async function blobB64(b){return new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>ok(null);r.readAsDataURL(b)})}
const contactFields=()=>{const c=st().c||{};const f={};f[t('c_name')]=c.name||'';f[t('c_tel')]=c.tel||'';f[t('c_mail')]=c.mail||'';if(c.addr)f[t('c_addr')]=c.addr;if(c.n2)f[t('c_n2')]=c.n2;if(c.a2)f[t('c_a2')]=c.a2;return f};

/* ---------- overlay sheet ---------- */
function sheet(cls){const o=mk('div','v3 v3-ov '+(cls||''));o.dir=RTL?'rtl':'ltr';const b=mk('div','v3-sh');o.appendChild(b);document.body.appendChild(o);document.body.classList.add('v3-noscroll');
  o.close=()=>{o.remove();if(!document.querySelector('.v3-ov'))document.body.classList.remove('v3-noscroll')};o.body=b;return o}
function xbtn(o){const x=mk('button','v3-x','✕');x.type='button';x.setAttribute('aria-label',t('x'));x.onclick=()=>o.close();o.body.appendChild(x);return x}

/* ---------- value line ---------- */
function valueLine(price){if(PLAY())return null;const p=mk('p','v3-val',esc(t('val',{p:price})));return p}

/* ---------- 1. first choice + contact ---------- */
function choiceEl(onDone,inGate){const w=mk('div','v3 v3-ch'+(inGate?' ingate':''));w.dir=RTL?'rtl':'ltr';
  const s0=()=>{w.innerHTML='';w.appendChild(mk('h2','',esc(t('ch_h'))));w.appendChild(mk('p','v3-s',esc(t('ch_s'))));const g=mk('div','v3-opts');w.appendChild(g);
    [['one','🏠',t('o_one_s')],['two','🏡',t('o_two_s')],['project','🌲',t('o_proj_s')],['letter','✉️',t('o_let_s')]].forEach(([k,ic,sub])=>{
      const b=mk('button','v3-opt'+(k==='project'?' proj':''));b.type='button';b.dataset.k=k;
      b.innerHTML=`<span class="v3-ic">${ic}</span><span class="v3-on">${esc(kname(k))}</span><span class="v3-os">${esc(sub)}</span>${PLAY()&&k!=='project'?'':`<span class="v3-op">${esc(kprice(k))}</span>`}`;
      b.onclick=()=>{save({kind:k,at:Date.now(),big:false,qd:0,sent:0});onDone&&onDone(k)};g.appendChild(b)})};
  s0();w.restart=s0;return w}
/* contact details: asked only at the end, right before the report is prepared and payment is requested */
function contactOk(k){const c=st().c||{};if(!c.name||!okTel(c.tel)||!okMail(c.mail))return false;if((k==='one'||k==='two')&&!c.addr)return false;if(k==='two'&&(!c.n2||!c.a2))return false;return true}
function contactEl(k,onDone,onBack){const w=mk('div','v3 v3-ch v3-con');w.dir=RTL?'rtl':'ltr';const c=st().c||{};
  w.appendChild(mk('div','v3-pick',`<b>${esc(kname(k))}</b>${PLAY()&&k!=='project'?'':' · '+esc(kprice(k,st().big))}`));
  w.appendChild(mk('h2','',esc(t('c_h'))));w.appendChild(mk('p','v3-s',esc(t('c_s'))));
  const fs=[['name','c_name','text','name',1],['tel','c_tel','tel','tel',1],['mail','c_mail','email','email',1],['addr','c_addr','text','street-address',k==='one'||k==='two']];
  if(k==='two')fs.push(['n2','c_n2','text','off',1],['a2','c_a2','text','off',1]);
  const f=mk('div','v3-form');fs.forEach(([id,lab,ty,ac,req])=>{const l=mk('label','',esc(t(lab))+(req?' *':''));const i=mk('input');i.type=ty;i.autocomplete=ac;i.dataset.f=id;i.value=c[id]||'';if(id==='addr'||id==='a2')i.placeholder=t('c_addr_ph');if(ty==='tel')i.inputMode='tel';if(ty==='email'){i.inputMode='email';i.dir='ltr'}l.appendChild(i);f.appendChild(l)});w.appendChild(f);
  const er=mk('p','v3-err');w.appendChild(er);
  const row=mk('div','v3-row');const go=mk('button','v3-btn','✓ '+esc(t('c_go')));go.type='button';row.appendChild(go);if(onBack){const bk=mk('button','v3-btn sec',esc(t('c_back')));bk.type='button';bk.onclick=onBack;row.appendChild(bk)}w.appendChild(row);
  go.onclick=()=>{const v=Object.assign({},c);f.querySelectorAll('input').forEach(i=>v[i.dataset.f]=i.value.trim());
    if(!v.name||!okTel(v.tel)||!okMail(v.mail)){er.textContent=t('c_err');return}
    if((k==='one'||k==='two')&&(!v.addr||(k==='two'&&(!v.n2||!v.a2)))){er.textContent=t('c_err_a');return}
    er.textContent='';save({c:v});prefill();try{localStorage.setItem('mf_mail',v.mail)}catch(_){}
    onDone&&onDone()};
  return w}
/* ask for details if missing, tell Modern Forest once per choice, then continue */
function askContact(k,then){const done=()=>{const s=st();if(s.sent!==k){save({sent:k});const fields=Object.assign({[t('ch_h')]:kname(k)+(PLAY()?'':' · '+kprice(k,s.big))},contactFields());send({kind:'choice',subject:kname(k)+' – '+((s.c||{}).name||''),fields})}then&&then()};
  if(contactOk(k))return done();const o=sheet('v3-cons');xbtn(o);o.body.appendChild(contactEl(k,()=>{o.close();done()},()=>o.close()))}
function prefill(){const c=st().c||{};const set=(id,v)=>{const e=$(id);if(e&&!e.value&&v)e.value=v};
  set('pwMail',c.mail);set('lName',c.name);set('lTel',c.tel);set('lMail',c.mail);set('lAddr',c.addr);set('cName',c.name);set('cTel',c.tel)}

/* ---------- live photo box instead of the browser file button ---------- */
function fileUI(fi){if(!fi||fi.__v3f)return fi;fi.__v3f=1;fi.classList.add('v3-fin');const bx=mk('span','v3-fbox','<span class="v3-fic" aria-hidden="true">📷</span><span class="v3-fth"></span><b class="v3-fpl" aria-hidden="true">+</b>');fi.insertAdjacentElement('afterend',bx);
  fi.addEventListener('change',()=>{const th=bx.querySelector('.v3-fth');th.innerHTML='';const fs=[...(fi.files||[])].slice(0,6);bx.classList.toggle('has',fs.length>0);
    fs.forEach(f=>{const i=mk('i');if(/^image\//.test(f.type)){const u=URL.createObjectURL(f);i.style.backgroundImage=`url("${u}")`}else i.textContent='📄';th.appendChild(i)})});return fi}
/* ---------- services ---------- */
function svBtn(){const b=mk('button','v3 v3-svb');b.type='button';b.dir=RTL?'rtl':'ltr';b.innerHTML=`<span class="v3-fl" aria-hidden="true"><i></i><i></i><i></i></span><span class="v3-svt"><b>🔥 ${esc(t('sv_btn'))}</b><small>${esc(t('sv_sub'))}</small></span>`;b.onclick=openServices;return b}
function openServices(){const o=sheet('v3-svs');xbtn(o);const B=o.body;
  const list=()=>{B.querySelectorAll(':scope > :not(.v3-x)').forEach(n=>n.remove());
    B.appendChild(mk('div','v3-svhead',`<div class="v3-fl big" aria-hidden="true"><i></i><i></i><i></i><i></i></div><h2>${esc(t('sv_h'))}</h2><p class="v3-s">${esc(t('sv_s'))}</p>`));
    if(IL&&t('founder'))B.appendChild(mk('p','v3-founder',esc(t('founder'))));
    const g=mk('div','v3-svg');(T.sv||[]).forEach(s=>{const c=mk('button','v3-svc');c.type='button';c.innerHTML=`<b>${esc(s[1])}</b>${s[2]?`<small>${esc(s[2])}</small>`:''}<span class="v3-arr">${RTL?'←':'→'}</span>`;c.onclick=()=>form(s);g.appendChild(c)});B.appendChild(g)};
  const form=s=>{B.querySelectorAll(':scope > :not(.v3-x)').forEach(n=>n.remove());o.querySelector('.v3-sh').scrollTop=0;const c=st().c||{};
    B.appendChild(mk('h2','v3-svf','🔥 '+esc(s[1])));if(s[2])B.appendChild(mk('p','v3-s',esc(s[2])));
    const f=mk('div','v3-form');const fs=[['name',t('c_name'),'text',1,c.name],['tel',t('c_tel'),'tel',1,c.tel],['mail',t('c_mail'),'email',1,c.mail],['town',t('sv_town'),'text',1,c.addr]].concat((s[3]||[]).map(x=>[x[0],x[1],'text',0,''])).concat([['desc',t('sv_desc'),'area',0,'']]);
    fs.forEach(([id,lab,ty,req,val])=>{const l=mk('label','',esc(lab)+(req?' *':''));const i=ty==='area'?mk('textarea'):mk('input');if(ty!=='area')i.type=ty;else i.rows=3;i.dataset.f=id;i.dataset.l=lab;i.value=val||'';if(ty==='email'){i.dir='ltr';i.inputMode='email'}if(ty==='tel')i.inputMode='tel';l.appendChild(i);f.appendChild(l)});
    const la=mk('label','',esc(t('sv_att')));const fi=mk('input');fi.type='file';fi.multiple=true;fi.accept='image/*,application/pdf';la.appendChild(fi);fileUI(fi);f.appendChild(la);B.appendChild(f);
    const er=mk('p','v3-err');B.appendChild(er);const row=mk('div','v3-row');const go=mk('button','v3-btn fire',esc(t('sv_go')));go.type='button';const bk=mk('button','v3-btn sec',esc(t('c_back')));bk.type='button';bk.onclick=list;row.appendChild(go);row.appendChild(bk);B.appendChild(row);
    go.onclick=async()=>{const v={},F={};f.querySelectorAll('[data-f]').forEach(i=>{v[i.dataset.f]=i.value.trim();if(i.value.trim())F[i.dataset.l]=i.value.trim()});
      if(!v.name||!okTel(v.tel)||!okMail(v.mail)||!v.town){er.textContent=t('c_err');return}er.textContent='';go.disabled=true;go.textContent='…';
      if(!st().c)save({c:{name:v.name,tel:v.tel,mail:v.mail,addr:v.town}});
      const files=[];for(const x of [...(fi.files||[])].slice(0,6)){if(/^image\//.test(x.type)){const b=await fileB64(x,1280);if(b)files.push({name:x.name.replace(/\.\w+$/,'')+'.jpg',b64:b})}else if(x.size<4e6){const b=await blobB64(x);if(b)files.push({name:x.name,b64:b})}}
      const subj=s[1]+' – '+v.name+' – '+v.town;const ok=await send({kind:'service',service:s[0],subject:subj,fields:Object.assign({[t('sv_h')]:s[1]},F),files});
      B.querySelectorAll(':scope > :not(.v3-x)').forEach(n=>n.remove());B.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('sv_done'))}</h2>`));if(!ok)B.appendChild(failBox(subj,Object.assign({[t('sv_h')]:s[1]},F)));
      const cl=mk('button','v3-btn sec',esc(t('x')));cl.type='button';cl.onclick=o.close;B.appendChild(cl)}};
  list()}
window.MFV3_services=openServices;

/* ---------- plot boundary ---------- */
const shoe=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a)/2};
const dst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function areaText(m2){const r=Math.round(m2);if(SYL&&!IL)return `${r.toLocaleString()} ${t('u_m2')} · ${(m2/4046.86).toFixed(2)} ${t('u_ac')}`;return `${r.toLocaleString('he-IL')} ${t('u_m2')} · ${(m2/1000).toFixed(2)} ${t('u_du')}`}
/* build the analysis-area mask (image pixels) */
function buildZone(Z,W,H,mpp){const cm=document.createElement('canvas');cm.width=W;cm.height=H;const x=cm.getContext('2d');x.fillStyle='#000';x.strokeStyle='#000';x.lineJoin='round';x.lineCap='round';
  const P=Z.poly;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill();x.lineWidth=2*Z.margin/mpp;x.stroke();
  if(Z.danger){const c=Z.cen,d=Z.danger,L=dst(c,d),u=[(d[0]-c[0])/L,(d[1]-c[1])/L],end=[c[0]+u[0]*Z.stripLen/mpp,c[1]+u[1]*Z.stripLen/mpp];Z.stripEnd=end;
    x.lineCap='butt';x.lineWidth=Z.stripW/mpp;x.beginPath();x.moveTo(c[0],c[1]);x.lineTo(end[0],end[1]);x.stroke()}
  x.globalCompositeOperation='destination-in';x.beginPath();Z.houses.forEach(hh=>{x.moveTo(hh[0]+250/mpp,hh[1]);x.arc(hh[0],hh[1],250/mpp,0,Math.PI*2)});x.fill();x.globalCompositeOperation='source-over';
  const gr=document.createElement('canvas');gr.width=W;gr.height=H;const g=gr.getContext('2d');g.fillStyle='rgba(38,42,40,.74)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';g.drawImage(cm,0,0);g.globalCompositeOperation='source-over';
  const u=Math.max(2,W/420);g.setLineDash([u*4,u*3]);g.lineWidth=u*1.4;g.strokeStyle='#fff';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();g.setLineDash([]);
  Z.houses.forEach(hh=>{g.fillStyle='#ff6a2b';g.strokeStyle='#fff';g.lineWidth=u;g.beginPath();g.arc(hh[0],hh[1],u*4.5,0,Math.PI*2);g.fill();g.stroke()});
  Z.mask=cm;Z.grey=gr;Z.mdata=x.getImageData(0,0,W,H).data;return Z}
function inZone(Z,nx,ny,W,H){if(!Z||!Z.mdata)return true;const px=Math.max(0,Math.min(W-1,Math.round(nx*W))),py=Math.max(0,Math.min(H-1,Math.round(ny*H)));return Z.mdata[(py*W+px)*4+3]>40}
function evalZone(kind,Z){const A=Z.A;let tier='ok',msg='';
  if(kind==='two'){const far=Z.houses.length>1&&Z.hd>400;if(far){tier='proj';msg=t('r_far')}else if(A>LIM.two*1.1){tier='proj';msg=t('r_two_big')}}
  else{if(A<=LIM.one*1.1)tier='ok';else if(A<=LIM.big)tier='big';else{tier='proj';msg=t('r_proj')}}
  Z.tier=tier;Z.msg=msg;return Z}
/* interactive marking; img = canvas or image, W,H image px, mpp metres per px; resolves with zone or null */
function markPlot(img,W,H,mpp,kind){return new Promise(done=>{const o=sheet('v3-plot');const B=o.body;
  const hd=mk('div','v3-plh');const ttl=mk('h2');const sub=mk('p','v3-s');hd.appendChild(ttl);hd.appendChild(sub);B.appendChild(hd);
  const wrap=mk('div','v3-plw');const cv=mk('canvas');wrap.appendChild(cv);B.appendChild(wrap);const info=mk('p','v3-plinfo');B.appendChild(info);
  const row=mk('div','v3-row');B.appendChild(row);const bt=(txt,cls,fn)=>{const b=mk('button','v3-btn '+(cls||''),esc(txt));b.type='button';b.onclick=fn;row.appendChild(b);return b};
  const P=[],Hs=[];let D=null,step=1;const need=kind==='two'?2:1;
  const k=Math.min(1,1600/Math.max(W,H));cv.width=Math.round(W*k);cv.height=Math.round(H*k);const x=cv.getContext('2d');
  const draw=()=>{x.drawImage(img,0,0,cv.width,cv.height);const u=Math.max(2,cv.width/360);x.lineJoin='round';
    if(P.length){x.fillStyle='rgba(255,194,61,.22)';x.strokeStyle='#ffc23d';x.lineWidth=u;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0]*k,p[1]*k):x.moveTo(p[0]*k,p[1]*k));if(step>1||P.length>2)x.closePath();if(P.length>2)x.fill();x.stroke();
      P.forEach((p,i)=>{x.fillStyle=i?'#ffc23d':'#fff';x.beginPath();x.arc(p[0]*k,p[1]*k,u*2.6,0,7);x.fill()})}
    Hs.forEach(h=>{x.fillStyle='#ff6a2b';x.strokeStyle='#fff';x.lineWidth=u;x.beginPath();x.arc(h[0]*k,h[1]*k,u*4,0,7);x.fill();x.stroke()});
    if(D){x.strokeStyle='#ff3b2f';x.lineWidth=u*1.5;x.setLineDash([u*3,u*2]);const c=cen();x.beginPath();x.moveTo(c[0]*k,c[1]*k);x.lineTo(D[0]*k,D[1]*k);x.stroke();x.setLineDash([]);x.font=`${u*9}px sans-serif`;x.fillText('🔥',D[0]*k-u*4,D[1]*k+u*3)}
    if(P.length>2){info.textContent=t('ar_t')+': '+areaText(shoe(P)*mpp*mpp)}else info.textContent=''};
  const cen=()=>{const h=Hs.length?Hs.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]).map(v=>v/Hs.length):null;return h||P.reduce((a,b)=>[a[0]+b[0]/P.length,a[1]+b[1]/P.length],[0,0])};
  const ui=()=>{row.innerHTML='';if(step===1){ttl.textContent=t('pl_h1');sub.textContent=t('pl_s1');bt(t('pl_undo'),'sec',()=>{P.pop();draw();ui()});const n=bt(t('pl_next'),'',()=>{if(P.length>2){step=2;draw();ui()}});n.disabled=P.length<3}
    else if(step===2){ttl.textContent=need>1?t('pl_h2b'):t('pl_h2');sub.textContent=need>1?t('pl_s2b'):t('pl_s2');bt(t('pl_undo'),'sec',()=>{if(Hs.length)Hs.pop();else{step=1}draw();ui()})}
    else if(step===3){ttl.textContent=t('pl_h3');sub.textContent=t('pl_s3');bt(t('pl_undo'),'sec',()=>{Hs.pop();step=2;draw();ui()});bt(t('pl_skip'),'sec',()=>finish(null))}
    bt(t('pl_cancel'),'sec ghost',()=>{o.close();done(null)})};
  cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();const p=[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];
    if(step===1){P.push(p)}else if(step===2){Hs.push(p);if(Hs.length>=need)step=3}else if(step===3){D=p;draw();setTimeout(()=>finish(D),250);return}draw();ui()});
  const finish=dn=>{const A=shoe(P)*mpp*mpp;let minE=1e9;for(let i=0;i<P.length;i++)minE=Math.min(minE,dst(P[i],P[(i+1)%P.length])*mpp);
    const c=cen();const Z={poly:P.slice(),houses:Hs.slice(),danger:dn,cen:c,A,margin:Math.max(5,Math.min(25,Math.round(Math.sqrt(A)*.2))),stripW:Math.max(5,Math.min(80,Math.round(minE))),hd:Hs.length>1?dst(Hs[0],Hs[1])*mpp:0};
    if(dn){const L=dst(c,dn)*mpp;Z.stripLen=Math.min(250,L+15);Z.dangerM=Math.round(L)}
    evalZone(kind,Z);buildZone(Z,W,H,mpp);result(Z)};
  const result=Z=>{row.innerHTML='';ttl.textContent=Z.tier==='proj'?'⚠️':(Z.tier==='big'?t('r_big'):t('r_ok',{k:kname(kind)}));sub.textContent='';
    x.drawImage(img,0,0,cv.width,cv.height);x.drawImage(Z.grey,0,0,cv.width,cv.height);
    info.innerHTML='';info.appendChild(mk('b','',esc(t('ar_t')+': '+areaText(Z.A))));
    if(Z.tier==='proj'){info.appendChild(mk('p','v3-warn',esc(Z.msg)))}
    else{info.appendChild(mk('p','',esc(t('ar_zone',{m:Z.margin,r:250}))));const price=Z.tier==='big'?fp(PR.big):kprice(kind);
      if(!PLAY()){info.appendChild(mk('div','v3-price',`${esc(Z.tier==='big'?t('r_big_s'):kname(kind))} · <b>${esc(price)}</b>`));const vl=valueLine(price);vl&&info.appendChild(vl)}}
    if(Z.tier==='proj'){bt(t('r_toproj'),'fire',()=>{save({kind:'project'});o.close();done({toProject:1})})}else bt(t('r_go'),'fire',()=>{save({big:Z.tier==='big',plot:{A:Math.round(Z.A),m:Z.margin,hd:Math.round(Z.hd)}});o.close();done(Z)});
    bt(t('pl_redo'),'sec',()=>{P.length=0;Hs.length=0;D=null;step=1;draw();ui()})};
  draw();ui()})}
window.MFV3_markPlot=markPlot;

/* ---------- project message ---------- */
function projectScreen(ok,subj,fields){const o=sheet('v3-prj');const B=o.body;B.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('prj_h'))}</h2><p class="v3-big">${esc(t('prj_msg'))}</p>`));
  if(!ok)B.appendChild(failBox(subj,fields));const b=mk('button','v3-btn',esc(t('home')));b.type='button';b.onclick=()=>{o.close();try{window.scrollTo({top:0,behavior:'smooth'})}catch(_){}};B.appendChild(b);return o}

/* ---------- questionnaire (Sylvia abroad) ---------- */
const QSC=[[3,2,1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[3,2,1,0],[2,2,1,0,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[3,2,1,0],[2,1,0],[2,1,0],[3,1,1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0,0],[2,1,0],[2,1,0],[1,0],[2,1,0],[2,1,0],[2,1,0],[2,1,0],[]];
const QON=()=>SYL&&!IL&&Array.isArray(T.q);
const qA=()=>LS.get('mfv3_q',{});const QPH=[];
function openQ(onEnd){const Q=T.q||[];const n=Q.length;let i=Math.min(LS.get('mfv3_qi',0),n-1);const o=sheet('v3-q');const B=o.body;save({qd:1});
  const end=()=>{o.close();onEnd&&onEnd()};
  const intro=()=>{B.innerHTML='';B.appendChild(mk('div','v3-qi',`<div class="v3-qic">🏠</div><h2>${esc(t('q_h'))}</h2><p class="v3-big">${esc(t('q_intro'))}</p><p class="v3-s">${esc(t('q_est'))}</p>`));const r=mk('div','v3-row');const a=mk('button','v3-btn fire',esc(t('q_start')));a.type='button';a.onclick=()=>show(i);const b=mk('button','v3-btn sec',esc(t('q_later')));b.type='button';b.onclick=end;r.appendChild(a);r.appendChild(b);B.appendChild(r)};
  const show=j=>{i=j;LS.set('mfv3_qi',j);B.innerHTML='';const q=Q[j];const A=qA();
    B.appendChild(mk('div','v3-qp',`<span>${esc(t('q_of',{i:j+1,n}))}</span><span class="v3-qtopic">${esc((T.qt||[])[q[0]]||'')}</span>`));const bar=mk('div','v3-qbar');bar.appendChild(mk('i'));bar.firstChild.style.width=((j+1)/n*100)+'%';B.appendChild(bar);
    B.appendChild(mk('h2','v3-qq',esc(q[1])));
    if(q[2].length){const g=mk('div','v3-qo');q[2].concat([t('q_dk')]).forEach((op,k)=>{const b=mk('button','v3-qb'+((A[j]===k||(A[j]==='dk'&&k===q[2].length))?' on':''),esc(op));b.type='button';b.onclick=()=>{const a=qA();a[j]=k===q[2].length?'dk':k;LS.set('mfv3_q',a);j+1<n?show(j+1):fin()};g.appendChild(b)});B.appendChild(g)}
    else{const g=mk('div','v3-qph');(T.q_photos||[]).forEach((lab,k)=>{const l=mk('label','v3-phs'+(QPH[k]?' on':''));l.innerHTML=`<span>${QPH[k]?'✓ ':'＋ '}${esc(lab)}</span>`;const f=mk('input');f.type='file';f.accept='image/*';f.className='v3-hf';f.onchange=async()=>{const x=f.files&&f.files[0];if(!x)return;const b=await fileB64(x,1024);if(b){QPH[k]={name:lab,b64:b};l.classList.add('on');l.firstChild.textContent='✓ '+lab}};l.appendChild(f);g.appendChild(l)});B.appendChild(g);B.appendChild(mk('p','v3-s','🚁 '+esc(t('q_drone'))));
      const d=mk('button','v3-btn fire',esc(t('q_done')));d.type='button';d.onclick=fin;B.appendChild(d)}
    const r=mk('div','v3-row');if(j>0){const p=mk('button','v3-btn sec',esc(t('q_prev')));p.type='button';p.onclick=()=>show(j-1);r.appendChild(p)}
    if(q[2].length){const s=mk('button','v3-btn sec',esc(t('q_skip')));s.type='button';s.onclick=()=>j+1<n?show(j+1):fin();r.appendChild(s)}
    const l=mk('button','v3-btn sec ghost',esc(t('q_later')));l.type='button';l.onclick=end;r.appendChild(l);B.appendChild(r);o.querySelector('.v3-sh').scrollTop=0};
  const fin=()=>{save({qd:2});end()};
  if(i>0)show(i);else intro()}
function qRows(){const Q=T.q||[],A=qA(),rows=[],unk=[];Q.forEach((q,j)=>{if(!q[2].length)return;const a=A[j];if(a===undefined||a==='dk'){rows.push([q[1],t('q_unk')]);unk.push(q[1])}else rows.push([q[1],q[2][a]])});return {rows,unk}}
function qPrompt(){if(!QON()||!st().qd)return '';const Q=T.q||[],A=qA();const en=Q.map((q,j)=>{if(!q[2].length)return null;const a=A[j];const sc=QSC[j]||[];const worst=Math.max(0,...sc);
  return `- ${q[1]} → ${a===undefined||a==='dk'?'UNKNOWN (assume the worst case: '+(q[2][sc.indexOf(worst)]||'worst')+')':q[2][a]}`}).filter(Boolean).join('\n');
  return `\nHomeowner questionnaire (answers in the user's language). Treat every UNKNOWN as the worst case and raise the risk accordingly; mention in riskWhy that unknown items were assumed at their worst:\n${en}\n`}
function qCard(){if(!QON()||!st().qd)return null;const {rows,unk}=qRows();const c=mk('div','v3 v3-chap');c.dir=RTL?'rtl':'ltr';c.appendChild(mk('h3','',esc('🏠 '+t('q_chap'))));
  const tb=mk('div','v3-qt');rows.forEach(([q,a])=>tb.appendChild(mk('div','v3-qr'+(a===t('q_unk')?' unk':''),`<span>${esc(q)}</span><b>${esc(a)}</b>`)));c.appendChild(tb);
  if(unk.length){c.appendChild(mk('h4','',esc(t('q_unk_h'))));const u=mk('ul');unk.forEach(x=>u.appendChild(mk('li','',esc(x))));c.appendChild(u)}return c}
function qDraw(c){/* append the chapter to a report canvas */if(!QON()||!st().qd)return c;const {rows,unk}=qRows();const W=c.width;const tmp=document.createElement('canvas').getContext('2d');const pad=Math.round(W*.06),fs=Math.round(W/48),lh=Math.round(fs*1.45),w=W-2*pad;
  const lines=[];const wrapL=(txt,font)=>{tmp.font=font;const out=[];let cur='';String(txt).split(/\s+/).forEach(wd=>{const tr=cur?cur+' '+wd:wd;if(tmp.measureText(tr).width>w&&cur){out.push(cur);cur=wd}else cur=tr});if(cur)out.push(cur);return out};
  const F1=`800 ${Math.round(fs*1.5)}px Inter,Heebo,Cairo,sans-serif`,F2=`700 ${fs}px Inter,Heebo,Cairo,sans-serif`,F3=`400 ${fs}px Inter,Heebo,Cairo,sans-serif`;
  lines.push(['h',t('q_chap'),F1,Math.round(lh*1.6)]);rows.forEach(([q,a])=>{wrapL(q,F3).forEach(l=>lines.push(['q',l,F3,lh]));wrapL('→ '+a,F2).forEach(l=>lines.push([a===t('q_unk')?'u':'a',l,F2,lh]));lines.push(['s','',F3,Math.round(lh*.4)])});
  if(unk.length){lines.push(['h2',t('q_unk_h'),F2,Math.round(lh*1.4)]);unk.forEach(x=>wrapL('• '+x,F3).forEach(l=>lines.push(['u',l,F3,lh])))}
  const add=lines.reduce((s,l)=>s+l[3],0)+pad*2;const o=document.createElement('canvas');o.width=W;o.height=c.height+add;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,o.height);x.drawImage(c,0,0);
  let y=c.height+pad;x.direction=RTL?'rtl':'ltr';x.textAlign=RTL?'right':'left';const X=RTL?W-pad:pad;x.fillStyle='#e4571b';x.fillRect(pad,c.height+pad*.4,W-2*pad,4);
  lines.forEach(([k,s,f,h])=>{y+=h;x.font=f;x.fillStyle=k==='h'||k==='h2'?'#0b3d2a':k==='u'?'#b4401a':k==='a'?'#0c1a13':'#4a5a52';if(s)x.fillText(s,X,y-h*.28)});return o}

/* ---------- PDF footer: "prepared for" on every page ---------- */
function forLine(){const s=st();if(!(s.kind==='one'||s.kind==='two')||!s.c)return '';const c=s.c;const n=s.kind==='two'&&c.n2?c.name+t('and')+c.n2:c.name;const a=s.kind==='two'&&c.a2?c.addr+' / '+c.a2:c.addr;return t('for',{n,a})}
function stampPages(fn){return async function(){const line=forLine();if(!line)return fn.apply(this,arguments);const TB=HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob=function(cb,type,q){try{if(type==='image/jpeg'&&this.width>300&&!this.__v3s){this.__v3s=1;const x=this.getContext('2d'),W=this.width,H=this.height,fh=Math.max(18,Math.round(W*.022));x.save();x.fillStyle='#fff';x.fillRect(0,H-fh*1.5,W,fh*1.5);x.fillStyle='#0b3d2a';x.font=`700 ${fh*.62}px Heebo,Inter,Cairo,sans-serif`;x.textAlign='center';x.direction=RTL?'rtl':'ltr';x.fillText(line,W/2,H-fh*.5);x.restore()}}catch(_){}return TB.call(this,cb,type,q)};
  try{return await fn.apply(this,arguments)}finally{HTMLCanvasElement.prototype.toBlob=TB}}}
window.MFV3=Object.assign(window.MFV3||{},{askContact,contactOk,contactEl,fileUI,st,buildZone,evalZone,areaText,save,send,flush,openServices,markPlot,openQ,qCard,qDraw,qPrompt,forLine,stampPages,valueLine,choiceEl,svBtn,projectScreen,fp,PR,t,kname,kprice,inZone,LS,failBox,mailto,contactFields,fileB64,blobB64,IL,SYL,VAR,PLAY,QON,QPH,sheet,xbtn,mk,esc,okMail,okTel,prefill,RTL,T,APPN,MAIL,qA});

})()}catch(e){console.warn('mfv3',e)}
/* ===== end v3 core ===== */
