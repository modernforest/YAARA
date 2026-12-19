/* mfxFlow: report type first (house / two neighbors / project / letter only), required details, parcel boundary + price by area,
   grey outside the analysis area, project path (nothing shown, draft to Modern Forest), "prepared for" on every PDF page,
   letter pricing, tree-permit request instead of an auto-written request. Idempotent. */
try{(function(){
const DE=document.documentElement;if(DE.__mfxFlowOn)return;DE.__mfxFlowOn=1;
const C=__FLOW__,U=C.u,P=C.P,D=document,$i=id=>D.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v||'').trim());
const LS={get(k){try{return localStorage.getItem(k)||''}catch(_){return (window.__mfF||{})[k]||''}},set(k,v){try{localStorage.setItem(k,v)}catch(_){(window.__mfF=window.__mfF||{})[k]=v}},del(k){try{localStorage.removeItem(k)}catch(_){}if(window.__mfF)delete window.__mfF[k]}};
const ST=()=>{try{return S}catch(_){return null}};
const lead=()=>{try{return JSON.parse(LS.get('mf_lead')||'{}')}catch(_){return {}}};
const kind=()=>lead().k||'';
const tier=()=>{try{return typeof pwTier==='function'?pwTier():''}catch(_){return ''}};
function openU(u){try{const w=window.open(u,'_blank');if(!w)location.href=u}catch(_){location.href=u}}
const mailto=(s,b)=>'mailto:'+C.mail+'?subject='+encodeURIComponent(s)+(b?'&body='+encodeURIComponent(b):'');
const PAYPAL=k=>{try{return String((window.MF_PAYPAL||{})[k]||'')}catch(_){return ''}};
const PLAYM=(()=>{try{return typeof PLAY!=='undefined'&&!!PLAY}catch(_){return false}})();
const fmt=(s,o)=>String(s).replace(/\{(\w)\}/g,(m,k)=>o[k]!=null?o[k]:m);
/* ---------------- style ---------------- */
const css=`#mfStart{position:relative;border-radius:22px;padding:18px 16px;margin:12px 0;background:linear-gradient(160deg,#10301f,#0b1f15);border:1px solid rgba(62,224,138,.35);color:#eaf4ee}
#mfStart h2{margin:0 0 4px;font-size:clamp(21px,5vw,27px);font-weight:900;color:#fff}#mfStart .sub{margin:0 0 12px;color:#b9d3c2;font-size:14.5px}
#mfStart .opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
#mfStart .opt{display:grid;gap:4px;text-align:start;font:inherit;color:#fff;cursor:pointer;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.16);border-radius:16px;padding:13px 14px;transition:border-color .15s,background .15s}
#mfStart .opt:hover,#mfStart .opt[aria-pressed=true]{border-color:#3ee08a;background:rgba(62,224,138,.1)}
#mfStart .opt b{font-size:17px}#mfStart .opt span{font-size:13.5px;color:#c4d8cb;line-height:1.45}#mfStart .opt i{font-style:normal;font-weight:900;font-size:18px;color:#ffc24a}
#mfStart .opt.pj i{font-size:14px}
#mfStart form{display:grid;gap:9px;margin-top:12px}#mfStart label{display:grid;gap:4px;font-size:13.5px;color:#c7d3cb}
#mfStart input{font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#0a140e;color:#fff}
#mfStart .g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:9px}
#mfStart .go{min-height:50px;border-radius:999px;border:0;font:900 17px inherit;color:#fff;background:linear-gradient(135deg,#ff6a2b,#d9431a);cursor:pointer}
#mfStart .err{color:#ff9b7a;font-size:13.5px;min-height:1em;margin:0}
#mfStart.bar{padding:10px 14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
#mfStart.bar b{font-size:15.5px}#mfStart.bar .chg{font:inherit;font-weight:800;color:#3ee08a;background:none;border:1px solid rgba(62,224,138,.5);border-radius:999px;padding:6px 14px;cursor:pointer}
.mfval{margin:10px 0 4px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(255,194,74,.16),rgba(255,106,43,.12));border-inline-start:4px solid #ffc24a;font-family:Georgia,'Frank Ruhl Libre','Noto Serif',serif;font-size:16px;line-height:1.6;font-weight:600;color:#fff4dc;text-align:start}
.mfval.lt{color:#3a2a06;background:#fff6df}
body.mfk-none #steps,body.mfk-none #vMap .card:has(#map),body.mfk-none #panel,body.mfk-none #results,body.mfk-none #mfWorksS{display:none!important}
body.mfx-flow #mfChoose{display:none!important}
#mfArea{border:1.5px solid rgba(255,194,74,.55)}#mfArea .big{font-size:20px;font-weight:900}#mfArea .warn2{color:#ffb38a;font-weight:800;margin:6px 0}
#mfArea .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
#mfProj{border:1.5px solid rgba(62,224,138,.5)}#mfProj a{text-decoration:none;display:block;text-align:center}#mfProj p{line-height:1.6;font-size:16px}
#mfLetP{position:fixed;inset:0;z-index:2147482980;background:rgba(0,0,0,.72);display:grid;place-items:center;padding:14px}
#mfLetP .box{width:min(460px,100%);background:#10261b;border:1px solid #2f5a43;border-radius:20px;padding:20px;color:#eaf4ee;display:grid;gap:10px}
#mfLetP h3{margin:0;font-size:20px}#mfLetP .pr{font-size:30px;font-weight:900;color:#ffc24a}#mfLetP p{margin:0;line-height:1.55}
#mfLetP input{font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#0a140e;color:#fff}
#mfLetP button{min-height:48px;border-radius:999px;font:800 16px inherit;cursor:pointer;border:0}#mfLetP .pay{background:linear-gradient(135deg,#ff6a2b,#d9431a);color:#fff}
#mfLetP .sec{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2)}#mfLetP .err{color:#ff9b7a;min-height:1em}
.mfLetInfo{margin:6px 0;font-size:13.5px;font-weight:700;color:#3ee08a}`;
function addCss(){if(!$i('mfFlowCss')){const s=D.createElement('style');s.id='mfFlowCss';s.textContent=css;D.head.appendChild(s)}}
/* ---------------- prices ---------------- */
let AREA=null,DIAM=null;   /* m², m */
function pkey(){return kind()==='pair'?'pair':'house'}
function priceFull(){return P[pkey()]}
window.mfPriceFor=t=>t==='full'?priceFull():null;
window.mfPayKey=t=>t==='full'?pkey():t;
const vp=p=>C.he?String(p).replace(/^₪(\d+)$/,'$1 ₪'):p;
function valLine(light){const d=D.createElement('p');d.className='mfval'+(light?' lt':'');d.textContent=fmt(U.val,{P:vp(priceFull())});return d}
/* ---------------- start: type + details ---------------- */
const OPTS=[['house',U.house,U.house_s,P.house],['pair',U.pair,U.pair_s,P.pair],['project',U.proj,U.proj_s,U.proj_p],['letter',U.let,U.let_s,fmt(U.let_p,{P:P.let1})]];
function kname(k){const o=OPTS.find(x=>x[0]===k);return o?o[1]:''}
const REAL=k=>!k||['house','pair','project','letter'].includes(k);
function setBody(){const k=kind();const b=D.body;if(!b)return;if(!REAL(k)){b.classList.remove('mfx-flow','mfk-none');return}b.classList.add('mfx-flow');['none','house','pair','project','letter'].forEach(x=>b.classList.remove('mfk-'+x));b.classList.add('mfk-'+(k||'none'))}
function start(force){const host=$i('vMap');if(!host)return;addCss();let s=$i('mfStart');
 if(!s){s=D.createElement('section');s.id='mfStart';s.dir=C.dir;const y=host.querySelector(':scope>.yaara');(y?y:host.firstElementChild).insertAdjacentElement(y?'afterend':'beforebegin',s)}
 const L=lead();setBody();
 if(L.k&&!force){s.className='bar';s.innerHTML=`<b>${esc(U.kind)}: ${esc(kname(L.k))} · ${esc(L.n||'')}${L.k==='pair'&&L.n2?' + '+esc(L.n2):''}</b><button type="button" class="chg">${esc(U.chg)}</button>`;s.querySelector('.chg').onclick=()=>start(true);return}
 s.className='';s.innerHTML=`<h2>${esc(U.k_h)}</h2><p class="sub">${esc(U.k_s)}</p><div class="opts">${OPTS.map(o=>`<button type="button" class="opt${o[0]==='project'?' pj':''}" data-k="${o[0]}" aria-pressed="${L.k===o[0]}"><b>${esc(o[1])}</b><span>${esc(o[2])}</span><i>${esc(o[3])}</i></button>`).join('')}</div><div class="det"></div>`;
 /* no prices before the report is generated */s.querySelectorAll('.opt i').forEach(i=>i.remove());
 s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{s.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===b));details(s,b.dataset.k)});
 if(L.k)details(s,L.k)}
function details(s,k){const L=lead();const box=s.querySelector('.det');
 const f=[['n',U.n,'text','name',1],['ph',U.ph,'tel','tel',1],['em',U.em,'email','email',1]];
 if(k==='house'||k==='pair'||k==='letter')f.push(['ad',U.ad,'text','street-address',0]);
 if(k==='project')f.push(['org',U.org,'text','organization',0]);
 if(k==='pair')f.push(['n2',U.n2,'text','',1],['ad2',U.ad2,'text','',0]);
 box.innerHTML=`<form novalidate><h3 style="margin:6px 0 0;color:#fff">${esc(U.det_h)} · ${esc(kname(k))}</h3><p class="sub" style="margin:0">${esc(U.det_s)}</p><div class="g2">${f.map(x=>`<label>${esc(x[1])}${x[4]?' *':''}<input data-k="${x[0]}" type="${x[2]}" ${x[3]?`autocomplete="${x[3]}"`:''} value="${esc(L[x[0]]||(x[0]==='em'?LS.get('mf_mail'):''))}"></label>`).join('')}</div><p class="err" aria-live="polite"></p><button type="submit" class="go">${esc(U.go)} ›</button></form>`;
 const fm=box.querySelector('form');const v=key=>{const e=fm.querySelector(`[data-k="${key}"]`);return e?e.value.trim():''};
 fm.onsubmit=e=>{e.preventDefault();const bad=f.find(x=>x[4]&&!v(x[0]))||(!okMail(v('em'))&&f[2]);
  if(bad){fm.querySelector('.err').textContent=U.req;const el=fm.querySelector(`[data-k="${bad[0]}"]`);el&&el.focus();return}
  const o={k,ts:new Date().toISOString()};f.forEach(x=>o[x[0]]=v(x[0]));LS.set('mf_lead',JSON.stringify(o));LS.set('mf_mail',o.em);
  sendLead(o);start();AREA=null;DIAM=null;
  if(k==='letter'){const nb=D.querySelector('nav [data-v="let"]');nb&&nb.click();return}
  const st=$i('steps')||$i('map');st&&st.scrollIntoView({behavior:'smooth',block:'start'})};
 setTimeout(()=>{const i=fm.querySelector('input');i&&i.focus({preventScroll:true})},40)}
function leadFields(o){const F={};F[U.kind]=kname(o.k);F[U.n]=o.n;F[U.ph]=o.ph;F[U.em]=o.em;if(o.ad)F[U.ad]=o.ad;if(o.org)F[U.org]=o.org;if(o.n2)F[U.n2]=o.n2;if(o.ad2)F[U.ad2]=o.ad2;F.app=C.v;return F}
function sendLead(o){try{window.mfLeadQuiet&&window.mfLeadQuiet({kind:'start:'+o.k,subject:'Modern Forest – '+U.lead_subj+' – '+kname(o.k)+' – '+o.n,fields:leadFields(o)}).then(ok=>{if(ok)LS.set('mf_lead_sent',o.ts)})}catch(_){}}
/* ---------------- geometry ---------------- */
const polyA=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];a+=q[0]*r[1]-r[0]*q[1]}return Math.abs(a)/2};
const cent=p=>{let x=0,y=0;p.forEach(q=>{x+=q[0];y+=q[1]});return [x/p.length,y/p.length]};
const diam=p=>{let d=0;for(const a of p)for(const b of p)d=Math.max(d,Math.hypot(a[0]-b[0],a[1]-b[1]));return d};
function minWidth(p){let best=Infinity;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;const nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;let lo=Infinity,hi=-Infinity;p.forEach(q=>{const t=(q[0]-a[0])*nx+(q[1]-a[1])*ny;lo=Math.min(lo,t);hi=Math.max(hi,t)});best=Math.min(best,hi-lo)}return isFinite(best)?best:0}
function selfX(p){const n=p.length;const cr=(a,b,c,d)=>{const o=(p1,p2,p3)=>Math.sign((p2[0]-p1[0])*(p3[1]-p1[1])-(p2[1]-p1[1])*(p3[0]-p1[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(cr(p[i],p[(i+1)%n],p[j],p[(j+1)%n]))return true}return false}
const DIRS={N:[0,-1],NE:[.707,-.707],E:[1,0],SE:[.707,.707],S:[0,1],SW:[-.707,.707],W:[-1,0],NW:[-.707,-.707]};
function dangerVec(){const s=ST();const d=s&&s.ai&&s.ai.dangerSide&&s.ai.dangerSide.dir;if(!d)return null;let k=String(d).toUpperCase().replace(/[^NSEW]/g,'');if(k.length===3)k=k.slice(1);return DIRS[k]||null}
function margin(){const a=AREA||0;return kind()==='pair'?40:a<=500?30:a<=1100?40:50}
/* analysis region drawn into a mask: parcel + margin + one strip toward the main danger, all within 250 m of the house */
function regionMask(){const s=ST();if(!s||!s.mfParcel||!s.mpp)return null;const p=s.mfParcel,k=1/s.mpp;const c=D.createElement('canvas');c.width=s.W;c.height=s.H;const x=c.getContext('2d');
 x.save();const ce=cent(p);x.beginPath();x.arc(ce[0],ce[1],250*k,0,7);x.clip();x.fillStyle='#000';x.strokeStyle='#000';x.lineJoin='round';x.lineCap='round';
 x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fill();x.lineWidth=2*margin()*k;x.stroke();
 const dv=dangerVec();if(dv){const w=Math.max(minWidth(p),10*k);const len=250*k;const nx=-dv[1],ny=dv[0];
  x.beginPath();x.moveTo(ce[0]+nx*w/2,ce[1]+ny*w/2);x.lineTo(ce[0]+nx*w/2+dv[0]*len,ce[1]+ny*w/2+dv[1]*len);x.lineTo(ce[0]-nx*w/2+dv[0]*len,ce[1]-ny*w/2+dv[1]*len);x.lineTo(ce[0]-nx*w/2,ce[1]-ny*w/2);x.closePath();x.fill()}
 x.restore();return c}
let MASK=null,MASKKEY='';
function mask(){const s=ST();if(!s||!s.mfParcel)return null;const key=JSON.stringify([s.mfParcel,s.mpp,s.W,s.H,dangerVec(),AREA,kind()]);if(key!==MASKKEY){MASK=regionMask();MASKKEY=key}return MASK}
function inRegion(pt){const m=mask();if(!m)return true;try{const d=m.getContext('2d').getImageData(Math.max(0,Math.min(m.width-1,pt[0]|0)),Math.max(0,Math.min(m.height-1,pt[1]|0)),1,1).data;return d[3]>0}catch(_){return true}}
function greyOut(){const s=ST();const m=mask();if(!m||!s||!s.img)return;const cv=$i('cv')||D.querySelector('#map canvas');if(!cv)return;const x=cv.getContext('2d');
 const g=D.createElement('canvas');g.width=s.W;g.height=s.H;const gx=g.getContext('2d');gx.fillStyle='rgba(70,74,78,.72)';gx.fillRect(0,0,g.width,g.height);gx.globalCompositeOperation='destination-out';gx.drawImage(m,0,0);
 x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(g,0,0);x.restore()}
/* ---------------- parcel marking + area + price ---------------- */
const houseMode=()=>['house','pair'].includes(kind());
function areaTxt(a){if(C.he)return Math.round(a).toLocaleString('he-IL')+' מ״ר ('+(a/1000).toFixed(2)+' דונם)';return Math.round(a).toLocaleString(DE.lang||undefined)+' m² · '+(a/4046.86).toFixed(2)+' ac'}
function evalArea(){const s=ST();if(!s||!s.mfParcel||!s.mpp){AREA=null;DIAM=null;return ''}AREA=polyA(s.mfParcel)*s.mpp*s.mpp;DIAM=diam(s.mfParcel)*s.mpp;
 if(selfX(s.mfParcel))return 'x';const M=C.LIM;
 if(kind()==='pair')return (AREA>M.pair*M.tol||DIAM>M.dist)?'over':'';
 return AREA>M.house*M.tol?'over':''}
/* over the size limit: the analysis runs, the report waits for Modern Forest's professional opinion */
const review=()=>houseMode()&&!!(ST()||{}).mfParcel&&evalArea()==='over';
function areaBadge(){const s=ST();const m=$i('map');let b=$i('mfAreaB');const on=s&&houseMode()&&s.stage==='edit'&&s.mfMarking;
 if(!on||!m){b&&b.remove();return}if(!b){b=D.createElement('div');b.id='mfAreaB';b.dir=C.dir;b.style.cssText='position:absolute;top:8px;inset-inline-start:8px;z-index:5;pointer-events:none;max-width:70%;padding:6px 10px;border-radius:10px;background:rgba(10,20,14,.82);color:#fff;font:800 14px/1.35 inherit;border:1px solid rgba(255,194,74,.6)';if(getComputedStyle(m).position==='static')m.style.position='relative';m.appendChild(b)}
 const a=s.edge.length>2&&s.mpp?polyA(s.edge)*s.mpp*s.mpp:0;const t='📐 '+(a?U.area+': '+areaTxt(a):(kind()==='pair'?U.markP:U.mark));if(b.textContent!==t)b.textContent=t}
function areaCard(){try{areaBadge()}catch(_){}const s=ST();const Pn=$i('panel');if(!s||!Pn)return;const mn=$i('manual');if(mn)mn.hidden=houseMode();if(!houseMode()){const o=$i('mfArea');o&&o.remove();return}const old=$i('mfArea');
 const st=s.stage;let html='';
 if(st==='ready'&&!s.mfParcel)html=`<h2>📐 ${esc(U.mk_b)}</h2><p class="note" style="margin:0">${esc(kind()==='pair'?U.markP:U.mark)}</p><div class="row"><button class="btn fire wide" id="mfMark">📐 ${esc(U.mk_b)}</button></div>`;
 
 else if(s.mfParcel){const r=evalArea();
  html=`<div class="big">${esc(U.area)}: ${esc(areaTxt(AREA))}</div>`+(r==='x'?`<p class="warn2">${esc(U.xself)}</p><div class="row"><button class="btn" id="mfRedo">${esc(U.redo)}</button></div>`
   :`<p class="note" style="margin:6px 0 0">${esc(U.grey)}</p><div class="row"><button class="btn" id="mfRedo">${esc(U.redo)}</button></div>`)}
 if(!html){old&&old.remove();return}
 let c=old;if(!c){c=D.createElement('div');c.id='mfArea';c.className='card';c.dir=C.dir}
 if(c.parentNode!==Pn||Pn.firstElementChild!==c)Pn.insertAdjacentElement('afterbegin',c);
 if(c.__h!==html){c.innerHTML=html;c.__h=html;
  const mk=$i('mfMark');if(mk)mk.onclick=()=>{s.mfMarking=1;s.edge=[];s.closed=false;go2('edit')};
  const rd=$i('mfRedo');if(rd)rd.onclick=()=>{s.mfParcel=null;s.mfMarking=1;s.edge=[];s.closed=false;s.ff=null;s.bands=null;s.hyd=[];const R=$i('results');if(R)R.hidden=true;['mfReady','mfProj'].forEach(i=>{const e=$i(i);e&&e.remove()});go2('edit');($i('map')||c).scrollIntoView({behavior:'smooth',block:'center'})};
  }
 blockGo()}
function go2(st){try{go(st)}catch(e){console.warn(e)}}
/* block analysis while the parcel is missing or too big for the chosen type */
function blockGo(){const s=ST();if(!s||!houseMode())return;const r=s.mfParcel?evalArea():'none';const bad=r==='none'||r==='x';['analyze','again'].forEach(id=>{const b=$i(id);if(b){b.disabled=bad;b.style.opacity=bad?.45:''}})}
/* ---------------- wraps on the app ---------------- */
function wrap(){let ok=0;
 try{if(typeof finishEdge==='function'&&!finishEdge.__mf){const F0=finishEdge;finishEdge=function(){const s=ST();if(s&&s.mfMarking&&houseMode()){if(s.edge.length<3)return;s.mfMarking=0;s.mfParcel=s.edge.map(q=>q.slice());s.closed=true;const r=evalArea();
    let sm=false;try{sm=!!sample}catch(_){}
    if(!sm&&r!=='x'){s.ff=null;try{readField()}catch(_){}compute();go2('done');showResults()}else{go2('ready')}setTimeout(areaCard,30);return}
   return F0.apply(this,arguments)};finishEdge.__mf=1;ok++}}catch(e){}
 try{if(typeof render==='function'&&!render.__mf){const R0=render;render=function(forAI){const r=R0.apply(this,arguments);if(!forAI&&houseMode())try{greyOut()}catch(_){}try{areaBadge()}catch(_){}return r};render.__mf=1;ok++}}catch(e){}
 try{if(typeof compute==='function'&&!compute.__mf){const K0=compute;compute=function(){const r=K0.apply(this,arguments);try{const s=ST();if(houseMode()&&s.mfParcel)s.hyd=(s.hyd||[]).filter(inRegion)}catch(_){}return r};compute.__mf=1;ok++}}catch(e){}
 try{if(typeof showResults==='function'&&!showResults.__mf){const SR=showResults;showResults=function(){const s=ST();
   /* house / pair: the analysis keeps the parcel the user marked as its line */
   if(s&&houseMode()&&s.mfParcel&&s.edge!==s.mfParcel&&JSON.stringify(s.edge)!==JSON.stringify(s.mfParcel)){s.edge=s.mfParcel.map(q=>q.slice());s.ff=null;s.closed=true;try{compute()}catch(_){}}
   if(s&&s.ai&&houseMode())try{s.ai.actions=(s.ai.actions||[]).filter(a=>!(a.x>=0&&a.y>=0)||inRegion([a.x*s.W,a.y*s.H]))}catch(_){}
   try{qRiskAdj()}catch(_){}const r=SR.apply(this,arguments);try{qChapter()}catch(_){}try{if(kind()==='project')project();else if(houseMode()&&s&&s.ai&&!s.ai.__dl)ready();else if(review())project();else{const pj=$i('mfProj');pj&&pj.remove();const rd=$i('mfReady');rd&&rd.remove()}}catch(e){}try{render()}catch(_){}return r};showResults.__mf=1;ok++}}catch(e){}
 try{if(typeof panel==='function'&&!panel.__mf){const P0=panel;panel=function(){const r=P0.apply(this,arguments);try{areaCard();qCard()}catch(_){}return r};panel.__mf=1;ok++}}catch(e){}
 try{if(typeof mfxPdfBlob==='function'&&!mfxPdfBlob.__mf){const B0=mfxPdfBlob;mfxPdfBlob=async function(c){const t=forTxt();if(!t)return B0.apply(this,arguments);
   const pr=CanvasRenderingContext2D.prototype,ft=pr.fillText;
   pr.fillText=function(s,x0,y0){const r=ft.apply(this,arguments);try{if(typeof s==='string'&&s.indexOf('MODERN FOREST · ')===0){const W=this.canvas.width;this.save();this.direction=C.dir;this.textAlign='center';this.fillStyle='#7a3b12';this.font='700 '+Math.round(W*.0135)+'px Heebo,Arial,sans-serif';ft.call(this,t,W/2,y0-Math.round(W*.022));this.restore()}}catch(_){}return r};
   try{return await B0.apply(this,arguments)}finally{pr.fillText=ft}};mfxPdfBlob.__mf=1;ok++}}catch(e){}
 try{if(typeof window.__mfPdfFront==='function'&&!window.__mfPdfFront.__mf){const F0=window.__mfPdfFront;window.__mfPdfFront=function(c,W,ph){const r=F0.apply(this,arguments);const t=forTxt();if(t&&Array.isArray(r))r.forEach(f=>{try{const x=f.getContext('2d');x.save();x.direction=C.dir;x.textAlign='center';x.fillStyle='#7a3b12';x.font='700 '+Math.round(W*.0135)+'px Heebo,Arial,sans-serif';x.fillText(t,W/2,f.height-Math.round(W*.02));x.restore()}catch(_){}});return r};window.__mfPdfFront.__mf=1}}catch(e){}
 return ok}
function forTxt(){const L=lead();if(!L.n)return '';let n=L.n+(L.ad?', '+L.ad:'');if(L.k==='pair'&&L.n2)n+=' · '+L.n2+(L.ad2?', '+L.ad2:'');if(L.k==='project'&&L.org)n+=' · '+L.org;return fmt(U.pfor,{N:n})}
/* ---------------- report ready: nothing (no price, no message) until "download the report" ---------------- */
function ready(){const R=$i('results');if(R)R.hidden=true;const pj=$i('mfProj');pj&&pj.remove();const s=ST();
 let c=$i('mfReady');if(!c){c=D.createElement('div');c.id='mfReady';c.className='card';c.dir=C.dir;const m=$i('map');const host=(m&&m.closest('.card'))||$i('panel');host.insertAdjacentElement('afterend',c)}
 c.innerHTML=`<h2>✅ ${esc(U.rdy_h)}</h2><div class="row"><button class="btn fire wide" id="mfDl">📄 ${esc(U.rdy_b)}</button></div>`;c.scrollIntoView({behavior:'smooth',block:'center'});
 $i('mfDl').onclick=()=>{if(s&&s.ai)s.ai.__dl=1;c.remove();if(review()){project();return}if(R){R.hidden=false;try{pwFix()}catch(_){}const t=R.querySelector('.mf2-tier.best')||R;setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'center'}),60)}}}
/* ---------------- project: analysis runs, nothing is shown; the draft goes to Modern Forest ---------------- */
function draftText(){const s=ST()||{};const a=s.ai||{};const L=[];if(a.risk)L.push('Risk: '+a.risk+'/10'+(a.riskWhy?' – '+a.riskWhy:''));if(a.summary)L.push(a.summary);
 if(a.dangerSide&&a.dangerSide.dir)L.push('Danger side: '+a.dangerSide.dir+(a.dangerSide.why?' – '+a.dangerSide.why:''));
 (a.actions||[]).forEach((x,i)=>L.push((i+1)+'. ['+(x.priority||'')+'] '+(x.type||'')+': '+(x.text||'')+(x.cost?' ('+x.cost+')':'')));
 (a.milestones||[]).forEach(m=>L.push('• '+(m.name||'')+(m.cost?' – '+m.cost:'')));return L.join('\n')}
async function project(){const R=$i('results');if(R)R.hidden=true;const rd0=$i('mfReady');rd0&&rd0.remove();const s=ST()||{};const L=lead();
 let c=$i('mfProj');if(!c){c=D.createElement('div');c.id='mfProj';c.className='card';c.dir=C.dir;const m=$i('map');const host=(m&&m.closest('.card'))||$i('panel');host.insertAdjacentElement('afterend',c)}
 const rv=kind()!=='project';c.innerHTML=`<h2>✅ ${esc(rv?U.rev_h:U.proj_h)}</h2><p>${esc(rv?U.rev_m:U.proj_m)}</p>`;c.scrollIntoView({behavior:'smooth',block:'center'});
 const key=String(s._rid||0)+'|'+(s.town||'');if(c.__sent===key)return;c.__sent=key;
 const F=leadFields(L);F['Town']=s.town||'';if(AREA)F['Area']=areaTxt(AREA);F['Analysis draft']=draftText()||'—';
 let files=[];try{const cv=$i('cv')||D.querySelector('#map canvas');if(cv){const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.82));if(b&&b.size<4e6)files=[new File([b],'map.jpg',{type:'image/jpeg'})]}}catch(_){}
 let ok=false;try{ok=window.mfLeadQuiet?await window.mfLeadQuiet({kind:rv?'review':'project',subject:'Modern Forest – '+(rv?U.rev_subj:U.proj_subj)+' – '+(L.org||s.town||'')+' – '+(L.n||''),fields:F,files}):false}catch(_){}
 if(!ok){/* fallback: a ready email with the details only (no analysis) */const body=Object.entries(leadFields(L)).concat([['Town',s.town||'']]).map(([k,v])=>k+': '+v).join('\n');
  const a=D.createElement('a');a.className='btn fire wide';a.dataset.mft='1';a.href=mailto('Modern Forest – '+(rv?U.rev_subj:U.proj)+' – '+(L.org||s.town||'')+' – '+(L.n||''),body);a.textContent='✉️ '+U.proj_b;a.target='_blank';a.rel='noopener';c.appendChild(a);
  const n=D.createElement('p');n.className='note';n.textContent=U.proj_bs;c.appendChild(n)}}
/* ---------------- paywall: price by type/area + value line ---------------- */
function pwFix(){if(PLAYM)return;const R=$i('results');if(!R||R.hidden)return;const best=R.querySelector('.mf2-tier.best');if(!best)return;const pr=priceFull();
 const sp=best.querySelector('.mf2-pr');if(sp&&sp.textContent!==pr)sp.textContent=pr;const bt=best.querySelector('button');if(bt&&!bt.textContent.endsWith(pr))bt.textContent=bt.textContent.replace(/·\s*[^·]+$/,'· '+pr);
 if(!best.querySelector('.mfval')){const n=best.querySelector('.mf2-note');const v=valLine(true);v.style.cssText='color:#3a2a06;background:#fff6df';(n||best.firstChild).insertAdjacentElement('afterend',v)}else{const v=best.querySelector('.mfval');const t=fmt(U.val,{P:vp(pr)});if(v.textContent!==t)v.textContent=t}}
/* ---------------- letters: one free with a paid report; extra or letter-only paid ---------------- */
const used=()=>+LS.get('mf_letu')||0,paidN=()=>+LS.get('mf_letp')||0;
const freeN=()=>tier()==='full'?1:0;
window.mfLetOK=()=>tier()==='full'||kind()==='letter'||paidN()>0;
function letPrice(){if(tier()==='full')return ['letX',P.letX];return used()+paidN()===0?['let1',P.let1]:['letN',P.letN]}
function letInfo(){const f=$i('lForm');if(!f||f.hidden)return;let n=f.querySelector('.mfLetInfo');if(!n){n=D.createElement('p');n.className='mfLetInfo';const g=$i('lGo');g&&g.insertAdjacentElement('beforebegin',n)}
 const left=freeN()+paidN()-used();const t=left>0?(tier()==='full'&&used()===0?U.l_free:fmt(U.l_left,{N:left})):(used()?U.lx_h:U.l1_h);if(n.textContent!==t)n.textContent=t}
function letPay(onOk){addCss();const old=$i('mfLetP');if(old)old.remove();const [pk,pr]=letPrice();const L=lead();
 const o=D.createElement('div');o.id='mfLetP';o.dir=C.dir;o.innerHTML=`<div class="box"><h3>✉️ ${esc(used()?U.lx_h:U.l1_h)}</h3><div class="pr">${esc(pr)}</div><p>${esc(U.l_note)}</p><button type="button" class="pay">${esc(U.l_pay)} · ${esc(pr)}</button><details><summary style="cursor:pointer;font-weight:800">${esc(U.l_code)}</summary><div style="display:grid;gap:8px;margin-top:8px"><input type="email" class="m" placeholder="${esc(U.em)}" value="${esc(L.em||LS.get('mf_mail'))}"><input class="c" placeholder="XXXX-XXXX" autocapitalize="characters"><button type="button" class="sec ok">${esc(U.l_ok)}</button><div class="err"></div></div></details><button type="button" class="sec x">✕</button></div>`;
 D.body.appendChild(o);const close=()=>o.remove();o.querySelector('.x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 if(PLAYM){o.querySelector('.pr').remove();o.querySelector('.pay').remove();o.querySelector('details').open=true}else o.querySelector('.pay').onclick=()=>{const pp=PAYPAL(pk);if(pp){openU(pp);return}const n=paidN()+1;openU(mailto((C.he?'יערה':'Sylvia')+' – '+(used()?U.lx_h:U.l1_h)+' #'+n+' – '+pr,[U.n+': '+(L.n||''),U.em+': '+(L.em||LS.get('mf_mail')||''),U.ph+': '+(L.ph||''),(used()?U.lx_h:U.l1_h)+' #'+n+': '+pr].join('\n')))};
 o.querySelector('.ok').onclick=async()=>{const m=o.querySelector('.m').value.trim(),c=o.querySelector('.c').value.toUpperCase().replace(/[^A-F0-9]/g,''),er=o.querySelector('.err');er.textContent='';
  if(!okMail(m)){o.querySelector('.m').focus();return}const n=paidN()+1;let want='';try{want=(await pwCodeFor(m,'let'+n)).replace('-','')}catch(_){}
  if(!want||c!==want){er.textContent=U.l_bad;return}LS.set('mf_letp',String(n));LS.set('mf_mail',m);close();letInfo();onOk&&onOk()}}
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(C.isr?'#lGo':'#lGo,#cGo');if(!b)return;if(!window.mfLetOK())return; /* the old gate handles it */
 const v=id=>(($i(id)||{}).value||'').trim();
 if(b.id==='cGo'){if(!v('cTown')||!['s0','s1','s2'].every(id=>$i(id)&&$i(id).files&&$i(id).files.length))return} /* abroad: the permit request is a paid letter */
 else if(!v('lName')||!v('lTown'))return; /* the app shows what is missing; nothing counted */
 if(freeN()+paidN()-used()>0){LS.set('mf_letu',String(used()+1));setTimeout(letInfo,50);return}
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();letPay(()=>b.click())},true);
function prefillLetters(){const L=lead();if(!L.n)return;[['lName','n'],['lMail','em'],['lTel','ph'],['lAddr','ad']].forEach(([id,k])=>{const e=$i(id);if(e&&!e.value&&L[k])e.value=L[k]})}
/* the felling-permit request is not a letter */
function noAppealLetter(){if(!C.isr)return;D.querySelectorAll('#lts [data-lt="appeal"],#vCut .lbox,#vCut .mfLetTag').forEach(n=>n.remove())}
/* ---------------- tree-removal permit: a request to Modern Forest, not an auto-written request ---------------- */
function cutView(){if(!C.isr)return; /* abroad: the permit request stays a letter (Modern Forest does not handle permits abroad) */const v=$i('vCut');if(!v||v.__mf)return;const go0=$i('cGo');if(!go0)return;v.__mf=1;
 const h=v.querySelector('h1');if(h)h.textContent=U.cut_h;const ld=v.querySelector('.lead');if(ld)ld.textContent=U.cut_l;
 const tel=$i('cTel');if(tel&&!$i('cMail')){const lab=D.createElement('label');lab.innerHTML=`${esc(U.em)}<input id="cMail" type="email" autocomplete="email">`;tel.closest('label').insertAdjacentElement('afterend',lab)}
 const rsb=$i('reasons');if(rsb&&!$i('cOthC')){const lb=D.createElement('label');lb.className=(rsb.querySelector('label')||{}).className||'';lb.innerHTML=`<input type="checkbox" id="cOthC"> ${esc(U.c_oth||'')}`;rsb.appendChild(lb);
  const ta=D.createElement('textarea');ta.id='cOth';ta.rows=3;ta.placeholder=U.c_oth_ph||'';ta.hidden=true;ta.style.cssText='width:100%;margin-top:6px';rsb.appendChild(ta);$i('cOthC').onchange=e=>{ta.hidden=!e.target.checked;if(!ta.hidden)ta.focus()}}
 const mo=$i('cMore');if(mo&&U.c_more){mo.rows=4;const ml=mo.closest('label');if(ml&&ml.firstChild&&ml.firstChild.nodeType===3)ml.firstChild.textContent=U.c_more}
 const nb=D.createElement('button');nb.className=go0.className;nb.id='cReq';nb.type='button';nb.textContent='✉️ '+U.cut_b;go0.replaceWith(nb);
 const L=lead();[['cName','n'],['cTel','ph'],['cMail','em']].forEach(([id,k])=>{const e=$i(id);if(e&&!e.value&&L[k])e.value=L[k]});
 nb.onclick=async()=>{const g=id=>(($i(id)||{}).value||'').trim();const O=$i('cOut');
  const miss=!g('cLoc')&&!g('cTown')||!g('cN')||!g('cName')||!g('cTel')||!okMail(g('cMail'));
  if(miss){O.hidden=false;O.innerHTML=`<p class="warn">${esc(U.cut_req)}</p>`;return}
  const F={};const rg=v.querySelector('#region .on');if(rg){const rl=rg.closest('.card')&&rg.closest('.card').querySelector('label');F[(rl&&rl.textContent.trim())||'region']=rg.dataset.r||rg.textContent.trim()}v.querySelectorAll('label').forEach(l=>{const i=l.querySelector('input:not([type=file]):not([type=checkbox]):not([type=radio]),textarea,select');const k=(l.firstChild&&l.firstChild.nodeType===3?l.firstChild.textContent:'').trim();if(i&&k&&i.value.trim())F[k]=i.value.trim()});
  const rs=[...v.querySelectorAll('#reasons input:checked')].map(c=>c.id==='cOthC'?(U.c_oth+': '+g('cOth')):(c.closest('label')?c.closest('label').textContent.trim():c.value));if(rs.length){const rh=v.querySelector('#reasons')&&v.querySelector('#reasons').closest('.card');const t=rh&&rh.querySelector('h2')?rh.querySelector('h2').textContent.replace(/^\s*\d+\.\s*/,'').trim():'✓';F[t]=rs.join(' | ')}
  const files=[...v.querySelectorAll('input[type=file]')].flatMap(i=>[...(i.files||[])]);
  nb.disabled=true;const how=await (window.mfLead?window.mfLead({kind:'service:tree',subject:'Modern Forest – '+U.cut_subj+' – '+(g('cTown')||g('cLoc'))+' – '+g('cName'),fields:F,files}):Promise.resolve('none'));nb.disabled=false;
  O.hidden=false;O.innerHTML=`<div class="card"><p style="font-size:17px;font-weight:800;line-height:1.5">✅ ${esc(U.cut_done)}</p></div>`;O.scrollIntoView({behavior:'smooth',block:'center'})}}
/* ---------------- extended questionnaire (Sylvia outside Israel) ---------------- */
const Q=C.Q;
const qa=()=>{try{return JSON.parse(LS.get('mf_q')||'{}')}catch(_){return {}}};
const qset=o=>LS.set('mf_q',JSON.stringify(o));
const qAnswered=()=>{const a=qa();return Q?Q.q.filter(x=>a[x.id]!=null&&a[x.id]>=0).length:0};
const qUnknown=()=>{const a=qa();return Q?Q.q.filter(x=>!(a[x.id]>=0)):[]};
const qcss=`#mfQ{position:fixed;inset:0;z-index:2147482970;background:rgba(4,12,8,.86);display:grid;place-items:center;padding:12px;overflow:auto}
#mfQ .box{width:min(560px,100%);background:#0f2418;border:1px solid #2f5a43;border-radius:22px;padding:18px;color:#eaf4ee;display:grid;gap:10px}
#mfQ .in{margin:0;font-size:14.5px;line-height:1.5;color:#cfe3d6}#mfQ .est{margin:0;padding:8px 12px;border-radius:12px;background:rgba(255,194,74,.16);color:#ffd77a;font-weight:800;font-size:15px}
#mfQ .bar{height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}#mfQ .bar i{display:block;height:100%;background:linear-gradient(90deg,#3ee08a,#ffc24a)}
#mfQ .pg{display:flex;justify-content:space-between;font-size:13px;color:#9fbcab}#mfQ h3{margin:2px 0 4px;font-size:20px;line-height:1.35;color:#fff}
#mfQ .op{display:grid;gap:8px}#mfQ .op button{min-height:50px;text-align:start;padding:10px 14px;border-radius:14px;border:1.5px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#fff;font:600 16px inherit;cursor:pointer}
#mfQ .op button[aria-pressed=true]{border-color:#3ee08a;background:rgba(62,224,138,.16)}#mfQ .op button.uk{border-style:dashed;color:#ffd77a}
#mfQ .nav{display:flex;gap:8px;justify-content:space-between}#mfQ .nav button{flex:1;min-height:46px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#fff;font:700 15px inherit;cursor:pointer}
#mfQ .nav .pri{background:linear-gradient(135deg,#ff6a2b,#d9431a);border:0}
#mfQ .ph{display:grid;grid-template-columns:1fr 1fr;gap:8px}#mfQ .ph label{display:grid;gap:4px;padding:10px;border-radius:12px;border:1px dashed rgba(255,255,255,.3);font-size:13.5px;cursor:pointer}
#mfQ .ph label.got{border-style:solid;border-color:#3ee08a}#mfQ .ph input{display:none}
#mfQc{border:1.5px solid rgba(62,224,138,.5)}#mfQc .bar{height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin:8px 0}#mfQc .bar i{display:block;height:100%;background:#3ee08a}
.mfq-chap{margin-top:14px;padding:12px 14px;border-radius:14px;border:1px solid rgba(62,224,138,.4)}.mfq-chap h3{margin:0 0 6px}.mfq-chap h4{margin:10px 0 4px;font-size:14.5px}
.mfq-chap li{margin:3px 0;line-height:1.45}.mfq-chap .uk{color:#e0902b;font-weight:700}`;
function qCss(){if(!$i('mfQCss')){const s=D.createElement('style');s.id='mfQCss';s.textContent=qcss;D.head.appendChild(s)}}
function qOpen(i){if(!Q)return;qCss();const old=$i('mfQ');if(old)old.remove();const n=Q.q.length;i=Math.max(0,Math.min(n,i||0));
 const o=D.createElement('div');o.id='mfQ';o.dir=C.dir;o.setAttribute('role','dialog');D.body.appendChild(o);const close=()=>{o.remove();qCard()};
 o.addEventListener('click',e=>{if(e.target===o)close()});
 const head=`<p class="in">${esc(Q.intro)}</p><p class="est">${esc(Q.est)}</p>`;
 if(i<n){const x=Q.q[i],a=qa();const cur=a[x.id];
  o.innerHTML=`<div class="box">${head}<div class="pg"><span>${esc(fmt(Q.prog,{i:i+1,n}))}</span><span>${esc(Q.sec[x.s]||'')}</span></div><div class="bar"><i style="width:${Math.round(i/n*100)}%"></i></div><h3>${esc(x.t)}</h3><div class="op">${x.o.map((t,k)=>`<button type="button" data-k="${k}" aria-pressed="${cur===k}">${esc(t)}</button>`).join('')}<button type="button" class="uk" data-k="-1" aria-pressed="${cur===-1}">${esc(Q.unk)}</button></div><div class="nav"><button type="button" class="bk"${i?'':' disabled'}>‹ ${esc(Q.back)}</button><button type="button" class="sk">${esc(Q.skip)} ›</button><button type="button" class="x">${esc(Q.close)}</button></div></div>`;
  o.querySelectorAll('.op button').forEach(b=>b.onclick=()=>{const A=qa();A[x.id]=+b.dataset.k;qset(A);qOpen(i+1)});
  o.querySelector('.bk').onclick=()=>qOpen(i-1);o.querySelector('.sk').onclick=()=>qOpen(i+1);o.querySelector('.x').onclick=close;return}
 /* photos */
 const got=(()=>{try{return JSON.parse(LS.get('mf_qph')||'[]')}catch(_){return []}})();
 o.innerHTML=`<div class="box">${head}<div class="bar"><i style="width:100%"></i></div><h3>📷 ${esc(Q.ph_h)}</h3><p class="in">${esc(Q.ph_s)}</p><div class="ph">${Q.ph.map((t,k)=>`<label class="${got.includes(k)?'got':''}">${got.includes(k)?'✓ ':''}${esc(t)}<input type="file" accept="image/*" data-k="${k}"></label>`).join('')}</div><p class="in">🚁 ${esc(Q.drone)}</p><div class="nav"><button type="button" class="bk">‹ ${esc(Q.back)}</button><button type="button" class="pri x">${esc(Q.done)} ✓</button></div></div>`;
 o.querySelectorAll('.ph input').forEach(inp=>inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;const k=+inp.dataset.k;try{await addFieldPhoto(f)}catch(_){}
  const g=(()=>{try{return JSON.parse(LS.get('mf_qph')||'[]')}catch(_){return []}})();if(!g.includes(k))g.push(k);LS.set('mf_qph',JSON.stringify(g));const lb=inp.closest('label');lb.classList.add('got');if(!/^✓/.test(lb.firstChild.textContent))lb.insertBefore(D.createTextNode('✓ '),lb.firstChild)});
 o.querySelector('.bk').onclick=()=>qOpen(n-1);o.querySelector('.x').onclick=close}
function qCard(){if(!Q)return;const s=ST();const Pn=$i('panel');if(!s||!Pn)return;const k=kind();const show=s.stage==='ready'&&REAL(k)&&k&&k!=='letter';let c=$i('mfQc');
 if(!show){c&&c.remove();return}qCss();const n=Q.q.length,a=qAnswered();
 const html=`<h2>🏡 ${esc(Q.card_h)}</h2><p class="note" style="margin:0">${esc(Q.intro)}</p><div class="bar"><i style="width:${Math.round(a/n*100)}%"></i></div><p class="note" style="margin:0 0 8px">${esc(fmt(Q.card_s,{a,n}))}</p><button class="btn fire wide" id="mfQgo">${esc(Q.start)} ›</button>`;
 if(!c){c=D.createElement('div');c.id='mfQc';c.className='card';c.dir=C.dir}
 const ar=$i('mfArea');if(ar&&ar.parentNode===Pn){if(ar.nextElementSibling!==c)ar.insertAdjacentElement('afterend',c)}else if(Pn.firstElementChild!==c)Pn.insertAdjacentElement('afterbegin',c);
 if(c.__h!==html){c.innerHTML=html;c.__h=html;$i('mfQgo').onclick=()=>{const A=qa();const f=Q.q.findIndex(x=>A[x.id]==null);qOpen(f<0?0:f)}}}
/* answers into the analysis: unknown or skipped = the worse case */
function qPrompt(){if(!Q)return '';const a=qa();return 'Homeowner questionnaire (unknown = assume the worse case): '+Q.q.map(x=>{const v=a[x.id];return x.en+' '+(v>=0?x.eo[v]:'UNKNOWN (assume worst)')}).join('; ')+'.'}
function qScore(){if(!Q)return 0;const a=qa();let s=0,m=0;Q.q.forEach(x=>{const mx=Math.max(...x.w);m+=mx;s+=a[x.id]>=0?x.w[a[x.id]]:mx});return m?s/m:0}
function qRiskAdj(){const s=ST();if(!Q||!s||!s.ai||!s.ai.risk||s.ai.__qAdj===s._rid)return;const sc=qScore(),uk=qUnknown().length;let add=(sc>.66?2:sc>.4?1:0)+(uk>=8?1:0);add=Math.min(3,add);
 s.ai.risk=Math.min(10,Math.round(+s.ai.risk)+add);s.ai.__qAdj=s._rid}
function qChapter(){if(!Q)return;const R=$i('results');const bd=R&&!R.hidden&&R.querySelector('.sheet .bd');if(!bd||bd.querySelector('.mfq-chap'))return;const a=qa();
 const c=D.createElement('section');c.className='mfq-chap';c.dir=C.dir;
 let h=`<h3>🏡 ${esc(Q.chap)}</h3>`;Object.keys(Q.sec).forEach(k=>{const xs=Q.q.filter(x=>x.s===k);if(!xs.length)return;h+=`<h4>${esc(Q.sec[k])}</h4><ul>`+xs.map(x=>`<li>${esc(x.t)} <b>${a[x.id]>=0?esc(x.o[a[x.id]]):`<span class="uk">${esc(Q.unk_note)}</span>`}</b></li>`).join('')+'</ul>'});
 const uk=qUnknown();if(uk.length)h+=`<h4>${esc(Q.unk_list)} (${uk.length})</h4><ul>`+uk.map(x=>`<li class="uk">${esc(x.t)}</li>`).join('')+'</ul>';
 c.innerHTML=h;const pw=bd.querySelector('.pw');pw?pw.insertAdjacentElement('beforebegin',c):bd.appendChild(c)}
function qPdf(c){if(!Q||!c)return c;const a=qa(),W=c.width,pad=50,w=W-2*pad,RTL=C.dir==='rtl',X0=RTL?W-pad:pad;const font=(wt,sz)=>wt+' '+sz+'px Heebo,Arial,sans-serif';
 const wrapT=(x,s,y,lh,draw)=>{const cj=/[\u3040-\u9fff\uac00-\ud7af]/.test(s);const parts=cj?[...String(s)]:String(s).split(/\s+/);let line='';for(const p of parts){const tr=line?line+(cj?'':' ')+p:p;if(x.measureText(tr).width>w&&line){draw&&x.fillText(line,X0,y);y+=lh;line=p}else line=tr}if(line){draw&&x.fillText(line,X0,y);y+=lh}return y};
 const paint=(x,draw)=>{let y=60;x.direction=C.dir;x.textAlign=RTL?'right':'left';x.fillStyle='#0b3d2a';x.font=font(900,32);y=wrapT(x,Q.chap,y,42,draw)+6;
  Object.keys(Q.sec).forEach(k=>{const xs=Q.q.filter(q=>q.s===k);if(!xs.length)return;x.fillStyle='#0b6b43';x.font=font(800,24);y=wrapT(x,Q.sec[k],y+8,32,draw);
   xs.forEach(q=>{const v=a[q.id];x.fillStyle='#1d2a23';x.font=font(400,20);y=wrapT(x,'• '+q.t,y,28,draw);x.fillStyle=v>=0?'#0b3d2a':'#b4621a';x.font=font(700,20);y=wrapT(x,'   '+(v>=0?q.o[v]:Q.unk_note),y,28,draw)})});
  const uk=qUnknown();if(uk.length){x.fillStyle='#b4621a';x.font=font(800,24);y=wrapT(x,Q.unk_list+' ('+uk.length+')',y+12,32,draw);x.font=font(400,20);uk.forEach(q=>{y=wrapT(x,'• '+q.t,y,28,draw)})}return y+30};
 const t=D.createElement('canvas').getContext('2d');t.canvas.width=W;const hh=paint(t,false);
 const o=D.createElement('canvas');o.width=W;o.height=c.height+hh+20;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,o.height);x.drawImage(c,0,0);
 x.save();x.translate(0,c.height);x.fillStyle='#eef7f1';x.fillRect(pad-20,10,W-2*pad+40,hh);x.fillStyle='#3ee08a';x.fillRect(pad-20,10,W-2*pad+40,6);x.translate(0,10);paint(x,true);x.restore();return o}
function qWrap(){let ok=0;
 try{if(typeof readField==='function'&&!readField.__mf){const RF=readField;readField=function(){const r=RF.apply(this,arguments);try{const s=ST();if(s){s.field=s.field||{};let add='';
   if(houseMode()&&s.mfParcel&&AREA)add+=' Report for '+(kind()==='pair'?'two neighboring houses':'one house')+': the user marked the parcel ('+Math.round(AREA)+' m²). Focus on this house and its surroundings within 250 m.';
   if(Q)add+=' '+qPrompt();if(add)s.field.n=(s.field.n||'')+add}}catch(_){}return r};readField.__mf=1;ok++}}catch(e){}
 try{if(Q&&typeof mfxCapture==='function'&&!mfxCapture.__mfq){const CP=mfxCapture;mfxCapture=async function(){const c=await CP.apply(this,arguments);try{return qPdf(c)}catch(_){return c}};mfxCapture.__mfq=1;ok++}}catch(e){}
 return ok}
/* ---------------- loop ---------------- */
function all(){addCss();if(!$i('mfStart')&&REAL(kind()))start();setBody();areaCard();qCard();qChapter();if(!qWrap.__done){qWrap.__n=(qWrap.__n||0)+qWrap();if(qWrap.__n>=(Q?2:1))qWrap.__done=1}pwFix();letInfo();prefillLetters();noAppealLetter();cutView();if(!wrap.__done){wrap.__n=(wrap.__n||0)+wrap();if(wrap.__n>=6)wrap.__done=1}}
let tm=0;const ob=new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{try{all()}catch(e){console.warn(e)}},150)});
function boot(){try{all()}catch(e){console.warn(e)}ob.observe(D.body,{childList:true,subtree:true})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
window.mfCutDone=U.cut_done;window.mfLeadBody=()=>{const L=lead();return L.n?Object.entries(leadFields(L)).map(([k,v])=>k+': '+v).join('\n'):''};
window.__mfxFlow={qa,qScore,qPrompt,qOpen,lead,kind,priceFull,evalArea,areaTxt,regionMask,start,S:()=>ST(),sr:()=>showResults(),pdf:c=>typeof mfxPdfBlob==='function'?mfxPdfBlob(c):null};
})()}catch(e){console.warn(e)}
