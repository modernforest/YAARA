
/* ===== keep the last plan on this device (restore after closing the page) ===== */
try{(function(){const DE=document.documentElement;if(DE.__mfKeep)return;DE.__mfKeep=1;
const LGK={he:'he',en:'en',il:'ar',ma:'ar',sa:'ar',es:'es',pt:'pt',ka:'ka',ru:'ru',ja:'ja',el:'el',it:'it',de:'de',tr:'tr',fr:'fr',ko:'ko',hr:'hr'};
const TX={he:['התוכנית האחרונה שלכם שמורה במכשיר','פתיחה','מחיקה'],en:['Your last plan is saved on this device','Open it','Delete'],ar:['خطتكم الأخيرة محفوظة على هذا الجهاز','فتح','حذف'],es:['Su último plan está guardado en este dispositivo','Abrir','Borrar'],pt:['O seu último plano está guardado neste dispositivo','Abrir','Apagar'],fr:['Votre dernier plan est enregistré sur cet appareil','Ouvrir','Supprimer'],it:['Il vostro ultimo piano è salvato su questo dispositivo','Apri','Elimina'],de:['Ihr letzter Plan ist auf diesem Gerät gespeichert','Öffnen','Löschen'],hr:['Vaš posljednji plan spremljen je na ovom uređaju','Otvori','Obriši'],tr:['Son planınız bu cihazda kayıtlı','Aç','Sil'],el:['Το τελευταίο σας σχέδιο είναι αποθηκευμένο σε αυτή τη συσκευή','Άνοιγμα','Διαγραφή'],ka:['თქვენი ბოლო გეგმა ამ მოწყობილობაზეა შენახული','გახსნა','წაშლა'],ja:['前回のプランはこの端末に保存されています','開く','削除'],ko:['마지막 계획이 이 기기에 저장되어 있습니다','열기','삭제'],ru:['Ваш последний план сохранён на этом устройстве','Открыть','Удалить']};
const V=(typeof MFV!=='undefined'&&MFV)||'he',T=TX[LGK[V]]||TX.en,KEY='last_'+V,RTL=['he','il','ma','sa'].includes(V);
function db(){return new Promise((ok,no)=>{try{const r=indexedDB.open('mf_keep',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function put(v){const d=await db();return new Promise(ok=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(v,KEY);t.oncomplete=()=>ok(1);t.onerror=()=>ok(0)})}
async function get(){const d=await db();return new Promise(ok=>{const t=d.transaction('p','readonly');const r=t.objectStore('p').get(KEY);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>ok(null)})}
async function del(){const d=await db();return new Promise(ok=>{const t=d.transaction('p','readwrite');t.objectStore('p').delete(KEY);t.oncomplete=()=>ok(1);t.onerror=()=>ok(0)})}
let busy=false,restoring=false;
async function save(){if(busy||restoring||!S.img||!S.ai||!S.closed)return;busy=true;try{
  const det=(S.det||[]).map(d=>({W:d.W,H:d.H,rect:d.rect||null,thumb:d.thumb||''}));
  const snap={v:1,t:Date.now(),town:S.town||'',img:S.img.toDataURL('image/png'),W:S.W,H:S.H,mpp:S.mpp,sp:S.sp,dist:S.dist||null,edge:S.edge,ff:S.ff||null,
   ai:S.ai,field:S.field||{},det,L:S.L,keepTrees:!!S.keepTrees};
  await put(snap)}catch(e){}finally{busy=false}}
async function restore(s){restoring=true;try{
  const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s.img});
  S.W=s.W;S.H=s.H;const c=mk();c.getContext('2d').drawImage(im,0,0,S.W,S.H);S.img=c;cv.width=S.W;cv.height=S.H;cv.hidden=false;
  ['hero'].forEach(id=>{const e=$(id);if(e)e.hidden=true});['tools','zooms','maps'].forEach(id=>{const e=$(id);if(e)e.hidden=false});
  Object.assign(S,{mpp:s.mpp,sp:s.sp||[],edge:s.edge||[],closed:true,bands:null,hyd:[],ai:s.ai,field:s.field||{},town:s.town||'',L:s.L||S.L,keepTrees:!!s.keepTrees,ff:s.ff||null,reveal:1});
  if(s.dist)S.dist=s.dist;
  try{classify()}catch(_){}
  S.det=[];for(const d of (s.det||[])){try{if(!d.thumb)continue;const ti=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=d.thumb});
    const dc=document.createElement('canvas');dc.width=d.W||ti.width;dc.height=d.H||ti.height;dc.getContext('2d').drawImage(ti,0,0,dc.width,dc.height);
    S.det.push({c:dc,W:dc.width,H:dc.height,cls:(typeof clsOf==='function'?clsOf(dc):null),rect:d.rect,thumb:d.thumb})}catch(_){}}
  const tw=$('geTown');if(tw&&S.town){tw.value=S.town;try{tw.dispatchEvent(new Event('input'))}catch(_){}}
  try{renderZooms()}catch(_){}try{renderMaps()}catch(_){}
  compute();go('done');showResults(true);try{render()}catch(_){}
  setTimeout(()=>{const R=$('results');R&&R.scrollIntoView({behavior:'smooth',block:'start'})},120);return true}
 catch(e){try{console.warn('restore',e)}catch(_){}return false}finally{restoring=false}}
function banner(s){if(!s||document.getElementById('mfKeep'))return;const vm=$('vMap');if(!vm)return;
 const d=new Date(s.t),ds=d.toLocaleDateString(typeof MFLOC!=='undefined'?MFLOC:undefined);
 const b=document.createElement('div');b.id='mfKeep';b.dir=RTL?'rtl':'ltr';
 b.style.cssText='margin:12px 0;padding:12px 14px;border-radius:16px;background:rgba(62,224,138,.10);border:1.5px solid rgba(62,224,138,.55);display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#eef6f0';
 const t=document.createElement('div');t.style.cssText='flex:1 1 200px;line-height:1.4';const t1=document.createElement('b');t1.textContent=T[0];const t2=document.createElement('div');t2.style.cssText='font-size:13px;opacity:.85';t2.textContent=(s.town?s.town+' · ':'')+ds;t.append(t1,t2);
 const o=document.createElement('button');o.type='button';o.className='btn pri';o.id='mfKeepOpen';o.textContent=T[1];
 const x=document.createElement('button');x.type='button';x.className='btn';x.id='mfKeepDel';x.textContent=T[2];
 o.onclick=async()=>{o.disabled=true;const ok=await restore(s);if(ok)b.remove();else{o.disabled=false;try{await del()}catch(_){}b.remove()}};
 x.onclick=async()=>{try{await del()}catch(_){}b.remove()};
 const bx=document.createElement('div');bx.style.cssText='display:flex;gap:8px;flex:0 0 auto';bx.append(o,x);b.append(t,bx);const y=vm.querySelector(':scope > .yaara');if(y)y.insertAdjacentElement('beforebegin',b);else vm.prepend(b)}
if(typeof showResults==='function'){const SR=showResults;showResults=function(){const r=SR.apply(this,arguments);setTimeout(save,50);return r}}
window.__mfKeep={save,get,del,restore:async()=>{const s=await get();return s?restore(s):false}};
get().then(s=>{if(s&&!S.img&&Date.now()-s.t<1000*60*60*24*60)banner(s)}).catch(()=>{})})()}catch(e){}
/* ===== email typo hint (gmial.com → gmail.com) ===== */
try{(function(){const DE=document.documentElement;if(DE.__mfTypo)return;DE.__mfTypo=1;
const DOM={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmal.com':'gmail.com','gamil.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gmail.cm':'gmail.com','gnail.com':'gmail.com','hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','hotmail.co':'hotmail.com','hotmail.con':'hotmail.com','yaho.com':'yahoo.com','yahoo.co':'yahoo.com','yahoo.con':'yahoo.com','outlok.com':'outlook.com','outlook.co':'outlook.com','iclod.com':'icloud.com','icloud.co':'icloud.com','walla.co':'walla.co.il','wala.co.il':'walla.co.il'};
document.addEventListener('focusout',e=>{const i=e.target;if(!i||i.tagName!=='INPUT'||i.type!=='email')return;const n=i.nextElementSibling;if(n&&n.classList&&n.classList.contains('mf-sug'))n.remove();
 const v=i.value.trim(),k=v.lastIndexOf('@');if(k<1)return;const f=DOM[v.slice(k+1).toLowerCase()];if(!f)return;const s=v.slice(0,k+1)+f;
 const b=document.createElement('button');b.type='button';b.className='mf-sug';b.dir='ltr';b.style.cssText='display:block;margin:4px 0;padding:6px 10px;border-radius:999px;border:1px dashed #ffc23d;background:transparent;color:#ffc23d;font:inherit;font-size:13px;cursor:pointer';b.textContent='→ '+s+' ?';
 b.onclick=()=>{i.value=s;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));b.remove()};i.insertAdjacentElement('afterend',b)},true)})()}catch(e){}
