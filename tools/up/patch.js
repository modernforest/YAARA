/* ===== Modern Forest upgrade pack v1 ===== */
const MFX=__STR__,MFV='__V__',MFLOC=typeof LOC!=='undefined'?LOC:(document.documentElement.lang||'he-IL');
let PLAY=/[?&]src=play\b/.test(location.search)||String(document.referrer||'').startsWith('android-app://');try{if(PLAY)localStorage.setItem('mfPlay','1');else if(localStorage.getItem('mfPlay'))PLAY=true}catch(_){}
const MFRTL=document.documentElement.dir==='rtl'||getComputedStyle(document.body).direction==='rtl';
{const st=document.createElement('style');st.textContent=`
.mfx-src select{width:100%;margin-top:4px}.mfx-src .note{margin:6px 0 0;color:#9fbcab}.mfx-pnoa{display:inline-block;margin-top:6px;color:#ffd59a;font-weight:700}
.mfx-card{border:1px solid rgba(255,210,63,.45);background:rgba(255,210,63,.07);border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.45}
.mfx-card.ok{border-color:rgba(62,224,138,.5);background:rgba(62,224,138,.08)}.mfx-card b{color:#ffd23f}
.mfx-spin{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.25);border-top-color:#ffd23f;border-radius:50%;animation:mfxs 1s linear infinite;vertical-align:-2px;margin-inline-end:6px}@keyframes mfxs{to{transform:rotate(360deg)}}
.mfx-score{display:flex;align-items:center;gap:14px;margin:0 0 4px;padding:12px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}
.mfx-ring{--p:50;width:78px;height:78px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--p)*1%),rgba(255,255,255,.1) 0)}
.mfx-ring b{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:#0c1a13;font-size:24px;font-weight:900}
.mfx-danger{padding:10px 12px;border-radius:12px;background:rgba(209,38,27,.12);border:1px solid rgba(209,38,27,.45);margin:0}
.mfx-legal{margin-top:10px;font-size:12px;opacity:.85}.mfx-legal a{color:inherit;text-decoration:underline;margin:0 6px}
#panel .mfx-card{font-size:12.5px;padding:6px 9px}
.chk input,input[type=checkbox]{flex:0 0 22px;width:22px;height:22px;min-width:22px}
#results,#map,#lOut,#cOut{scroll-margin-top:calc(var(--toph,120px) + 70px)}
#results .row{padding-bottom:70px}
.mfx-legal a{min-height:40px;display:inline-flex;align-items:center;padding:0 10px}
body.mfx-play .pw-tiers,body.mfx-play .pw-g,body.mfx-play [data-buy]{display:none!important}`;document.head.appendChild(st)}
if(PLAY)document.body.classList.add('mfx-play');
const mfxT=(k,o)=>String(MFX[k]||'').replace(/\{(\w+)\}/g,(_,n)=>o&&o[n]!=null?o[n]:'');
/* 1. photo source – no Google instructions or links */
{const box=document.querySelector('.srcbox.ge');if(box){const oldT=document.getElementById('geTown');const ph=oldT?oldT.placeholder:'';
  box.classList.add('mfx-src');
  box.innerHTML=`<b><span class="gen">1</span> ${esc(MFX.src_title)}</b><label style="color:#cfe3d6">${esc(MFX.town)}<input id="geTown" placeholder="${esc(ph)}" autocomplete="off"></label>
  <label style="color:#cfe3d6">${esc(MFX.src_lbl)}<select id="mfxSrc"><option value="" disabled selected>${esc(MFX.pick)}</option>${MFX.opts.map((o,i)=>`<option value="${['gallery','drone','council','open','ge','other'][i]}">${esc(o)}</option>`).join('')}</select></label>
  ${MFX.pnoa?`<a class="mfx-pnoa" href="https://www.ign.es/iberpix/visor" target="_blank" rel="noopener">${esc(MFX.pnoa)}</a>`:''}
  <p class="note">${esc(MFX.rights)}</p><label class="chk" style="margin-top:6px;color:#cfe3d6"><input type="checkbox" id="mfxKeep"> ${esc(MFX.alt_keep)}</label>`;
  {const lb=document.getElementById('geTown').closest('label');lb.insertAdjacentHTML('afterend',`<div class="row" style="justify-content:center;margin-top:8px"><a class="btn pri" id="geLink" href="https://earth.google.com/web/" target="_blank" rel="noopener">Google Earth</a><a class="btn" id="gmLink" href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a></div>`)}
  const t=document.getElementById('geTown');t.oninput=()=>{const v=t.value.trim();S.town=v;const q=encodeURIComponent(v+(MFV==='he'?' ישראל':''));document.getElementById('geLink').href=v?'https://earth.google.com/web/search/'+q:'https://earth.google.com/web/';document.getElementById('gmLink').href=v?'https://www.google.com/maps/search/?api=1&query='+q:'https://www.google.com/maps'};
  const sel=document.getElementById('mfxSrc');try{const v=localStorage.getItem('mfx_src');if(v)sel.value=v}catch(_){}
  const kp=document.getElementById('mfxKeep');kp.onchange=()=>{S.keepTrees=kp.checked};S.imgSrc=sel.value;sel.onchange=()=>{S.imgSrc=sel.value;sel.style.borderColor='';try{localStorage.setItem('mfx_src',sel.value)}catch(_){}if(S.img)render()};
  document.querySelectorAll('label[for=fGal],label[for=fCam]').forEach(l=>l.addEventListener('click',e=>{if(!sel.value){e.preventDefault();sel.style.borderColor='#ff6a2b';sel.scrollIntoView({block:'center',behavior:'smooth'});sel.focus()}},true))}}
const mfxCredit=()=>S.imgSrc==='ge'?'Imagery © Google':(S.imgSrc==='open'&&MFV==='es')?'PNOA cedido por © Instituto Geográfico Nacional':'';
/* 2. canvas: credit + sanity rings */
{const R0=render;render=function(forAI){R0.apply(this,arguments);if(!S.img)return;const c=ctx,u=Math.max(2,S.W/450);
  if(S.stage==='scale'&&!forAI&&S.mpp&&S.sp.length===2&&S.dist&&!S._axOk){const cx=S.W/2,cy=S.H/2;c.save();c.direction='ltr';c.setLineDash([u*4,u*3]);
    [[76,'#ffd23f'],[26,'#ff3b30']].forEach(([m,col])=>{const r=m/S.mpp;c.lineWidth=u*1.6;c.strokeStyle=col;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
      c.setLineDash([]);c.font=`800 ${Math.round(u*9)}px Heebo,sans-serif`;c.textAlign='center';c.lineWidth=u*2.4;c.strokeStyle='rgba(0,0,0,.75)';c.strokeText(m+' '+MFX.u,cx,cy-r-u*3);c.fillStyle=col;c.fillText(m+' '+MFX.u,cx,cy-r-u*3);c.setLineDash([u*4,u*3])});
    c.setLineDash([]);c.fillStyle='#ff3b30';c.beginPath();c.arc(cx,cy,u*2.2,0,7);c.fill();c.restore()}
  if(!forAI&&S.ai&&['done','ready','edit'].includes(S.stage)){const cs=(S.ai.constraints||[]).filter(x=>x&&MFXK.includes(x.kind)&&x.x>=0&&x.x<=1&&x.y>=0&&x.y<=1);
    cs.forEach(q=>{const X=q.x*S.W,Y=q.y*S.H,r=u*7;c.save();c.fillStyle='rgba(11,197,214,.92)';c.strokeStyle='#fff';c.lineWidth=u*1.2;c.beginPath();c.arc(X,Y,r,0,7);c.fill();c.stroke();c.font=`${Math.round(r*1.2)}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(mfxOpen()?'💡':'🔒',X,Y+u*.5);c.restore()})}
  const cr=mfxCredit();if(cr){c.save();const kk=S.W/Math.max(1,cv.getBoundingClientRect().width||S.W),fs=Math.max(11,Math.round(11*kk));c.font=`600 ${fs}px Heebo,sans-serif`;c.direction='ltr';c.textAlign='left';const w=c.measureText(cr).width,h=fs*1.5;
    const x0=(S.W-w)/2-6;c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x0,S.H-h-4,w+12,h);c.fillStyle='#fff';c.fillText(cr,x0+6,S.H-h*.3-4);c.restore()}}}
/* 3. AI reads the scale bar */
async function mfxAutoScale(){if(!sample||S._ax)return;S._ax=1;S._axBusy=1;mfxScaleCard();
  try{const lim=await sample.limits();if(!lim.images)throw 0;const img=await blobOf(S.img,1600);
    const r=await sample(`This is an aerial or satellite image of a community. Look for a map scale bar (a short line or bar labelled with a distance such as "50 m", "100 m", "200 ft") or a measurement line drawn on the image with a distance label. If you find one, return the two end points of that bar or line in normalized image coordinates (x and y from 0 to 1, origin at the top-left corner) and its length converted to meters (1 ft = 0.3048 m). Return JSON only: {"found":true,"meters":50,"p1":[0.1,0.9],"p2":[0.2,0.9],"label":"text you read"} or {"found":false}. If there is no clear scale bar or labelled line, do NOT return found:false. Instead pick two clearly identifiable points that are far apart (at least a third of the image width), e.g. two road junctions or the corners of two distinct buildings, and estimate the real distance between them from typical sizes (a single house is about 10–14 m wide, a car about 4.5 m, a road lane about 3.2 m, a standard parking bay 2.5×5 m). Return {"found":true,"estimate":true,"meters":300,"p1":[x,y],"p2":[x,y]}. Round meters to a sensible number.`,{modelTier:'default',images:[img]});
    const j=JSON.parse(String(r.text).match(/\{[\s\S]*\}/)[0]);S._axBusy=0;
    if(S.stage!=='scale'||S.sp.length)return mfxScaleCard();
    const ok=a=>Array.isArray(a)&&a.length===2&&a.every(v=>v>=0&&v<=1);
    if(j.found&&+j.meters>0&&ok(j.p1)&&ok(j.p2)&&Math.hypot((j.p1[0]-j.p2[0])*S.W,(j.p1[1]-j.p2[1])*S.H)>12){S.sp=[[j.p1[0]*S.W,j.p1[1]*S.H],[j.p2[0]*S.W,j.p2[1]*S.H]];S.dist=Math.round(+j.meters*10)/10;S._axOk=S.dist;S._axEst=!!j.estimate;setScale();go('scale')}
    else{S._axNo=1;go('scale')}}
  catch(e){S._axBusy=0;S._axErr=1;if(S.stage==='scale')go('scale')}}
function mfxScaleCard(){const P=$('panel');if(!P||S.stage!=='scale')return;P.querySelectorAll('.mfx-card').forEach(n=>n.remove());let h='';const C=P.querySelector('.card')||P;
  const nt=C.querySelector('p.note');
  if(S._axBusy){h=`<div class="mfx-card"><span class="mfx-spin"></span>${esc(MFX.sc_busy||MFX.look)}</div>`;if(nt)nt.style.display='none'}
  else if(S._axOk&&S.sp.length===2){const h2=C.querySelector('h2');if(h2)h2.textContent=MFX.sc_h;
    h=`<div class="mfx-card ok" style="font-size:16px;line-height:1.45">📏 <b>${esc(mfxT('sc_msg',{m:S._axOk}))}</b>${S._axEst?`<br><span class="note">${esc(MFX.sc_est)}</span>`:''}<br>${esc(MFX.sc_q)}</div>`;
    const lb=C.querySelector('label');if(lb&&lb.firstChild&&lb.firstChild.nodeType===3)lb.firstChild.textContent=MFX.sc_fix;
    const nx=C.querySelector('#next');if(nx)nx.textContent=MFX.sc_ok;if(nt)nt.style.display='none'}
  else if((S._axNo||S._axErr)&&S.sp.length<2)h=`<div class="mfx-card">${esc(S._axErr?MFX.err:MFX.none)}</div>`;
  if(S.mpp&&S.sp.length===2&&S.dist&&!S._axOk)h+=`<div class="mfx-card">◎ ${esc(MFX.rings)}</div>`;
  if(S._axOk&&S.sp.length===2&&!S._axScrolled){S._axScrolled=1;setTimeout(()=>{try{cv.scrollIntoView({block:'start',behavior:'smooth'})}catch(_){}},80)}
  if(h){const h2=C.querySelector('h2');h2?h2.insertAdjacentHTML('afterend',h):C.insertAdjacentHTML('afterbegin',h)}}
{const R1=render;render=function(forAI){R1.apply(this,arguments);if(forAI||!S.img||S.stage!=='scale'||S.sp.length!==2)return;const c=ctx,u=Math.max(2,S.W/450);c.save();c.direction='ltr';c.textAlign='center';c.textBaseline='middle';
  (MFX.sc_ab||['A','B']).forEach((t,i)=>{const p=S.sp[i];const y=p[1]-u*22;c.beginPath();c.arc(p[0],y,u*9,0,7);c.fillStyle='#ffd23f';c.fill();c.lineWidth=u*1.5;c.strokeStyle='#000';c.stroke();c.fillStyle='#000';c.font=`900 ${Math.round(u*11)}px Heebo,sans-serif`;c.fillText(t,p[0],y+u*.5)});c.restore()}}
{const G0=go;go=function(st){const prev=S.stage;G0.apply(this,arguments);if(st==='scale'){if(prev!=='scale'&&!S.sp.length&&!S._ax&&sample)mfxAutoScale();mfxScaleCard()}}}
{const L0=loadAerial;loadAerial=async function(){S._ax=0;S._axOk=0;S._axNo=0;S._axErr=0;S._axBusy=0;return L0.apply(this,arguments)}}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dist'&&S.stage==='scale'){S._axOk=0;const P=$('panel');if(P&&!P.querySelector('.mfx-card:last-child'))mfxScaleCard()}});
/* 3b. alternative solutions (locked) */
const MFXK=['narrowRoad','noWater','highDanger','keepTrees'];
function mfxCons(){const a=S.ai||{};const c=(Array.isArray(a.constraints)?a.constraints:[]).filter(x=>x&&MFXK.includes(x.kind));if(S.keepTrees&&!c.some(x=>x.kind==='keepTrees'))c.push({kind:'keepTrees'});return c}
const mfxOpen=()=>typeof pwTier!=='function'||pwTier()==='full';
/* 4. results: readiness score, exposed side, credit */
function mfxScore(){const a=S.ai||{};const rk=parseFloat(a.risk);if(!isFinite(rk))return null;let s=100-(Math.max(1,Math.min(10,rk))-1)*10;try{const rf=riskFactors();s-=3*rf.up.length}catch(_){}return Math.max(5,Math.min(99,Math.round(s)))}
{const AN=analyze;analyze=function(){S._scSaved=0;return AN.apply(this,arguments)}}
{const SR=showResults;showResults=function(){SR.apply(this,arguments);try{mfxResults()}catch(e){console.warn(e)}}}
function mfxResults(){const R=$('results');const bd=R&&R.querySelector('.sheet .bd');if(!bd)return;const a=S.ai||{},sc=mfxScore(),town=(S.town||'').trim();
  if(sc!=null&&!bd.querySelector('.mfx-score')){const key='mfx_sc_'+MFV+'_'+town.toLowerCase();let hist=[];try{hist=JSON.parse(localStorage.getItem(key)||'[]')}catch(_){}
    const today=new Date().toLocaleDateString(MFLOC),last=hist[hist.length-1];
    if(!S._scSaved){S._scSaved=1;if(!last||last.d!==today||last.s!==sc){hist.push({d:today,s:sc});try{localStorage.setItem(key,JSON.stringify(hist.slice(-12)))}catch(_){}}}
    const prev=hist.length>1?hist[hist.length-2]:null,col=sc>=70?'#2fae6a':sc>=45?'#e9a817':'#d1261b';
    bd.insertAdjacentHTML('afterbegin',`<div class="mfx-score"><div class="mfx-ring" style="--p:${sc};--c:${col}"><b>${sc}</b></div><div><b style="font-size:18px">${esc(MFX.score)} ${sc}/100</b><p class="note" style="margin:4px 0 0">${esc(MFX.snote)}${prev?' · '+esc(mfxT('prev',{s:prev.s,d:prev.d})):''}</p></div></div>`)}
  const ds=a.dangerSide;if(ds&&ds.dir&&!bd.querySelector('.mfx-danger')){let dd=String(ds.dir).toUpperCase().replace(/[^NSEW]/g,'');if(dd.length===3)dd=dd.slice(1);const i=['N','NE','E','SE','S','SW','W','NW'].indexOf(dd);
    const g=bd.querySelector('.gauge')||bd.querySelector('.mfx-score');const html=`<p class="mfx-danger"><b>🔥 ${esc(MFX.danger)}: ${esc(i>=0?MFX.dirs[i]:ds.dir)}</b>${ds.why?' – '+esc(ds.why):''}</p>`;g?g.insertAdjacentHTML('afterend',html):bd.insertAdjacentHTML('afterbegin',html)}
  if(!bd.querySelector('.mfx-ai'))bd.insertAdjacentHTML('beforeend',`<p class="note mfx-ai" style="margin:0">🤖 ${esc(MFX.ailabel)}</p>`);if(!bd.querySelector('.mfx-sup')){const ab=['il','ru','he'].includes(MFV)?'':MFX.sup_ab;const sup=`<div class="fill mfx-sup"><b>🤝 ${esc(MFX.sup_t)}</b><p style="margin:4px 0 0">${esc(MFX.sup)}${ab?' '+esc(ab):''}</p><p class="note" style="margin:6px 0 0">${esc(MFX.sup_c)}</p><div class="row" style="margin-top:8px"><button class="btn fire" id="mfxSup">✉️ ${esc(MFX.sup_btn)}</button></div></div>`;const ab2=bd.querySelector('.about');ab2?ab2.insertAdjacentHTML('beforebegin',sup):bd.insertAdjacentHTML('beforeend',sup);const sb=$('mfxSup');if(sb)sb.onclick=mfxSupReq}
const cs=mfxCons();if(cs.length&&!bd.querySelector('.mfx-alt')){const op=mfxOpen();const kinds=[...new Set(cs.map(x=>x.kind))];
    const html=`<div class="sec mfx-alt"><h3>💡 ${esc(MFX.alt_t)}</h3><p class="note" style="margin:0 0 8px">${esc(MFX.alt_teaser)}</p><ul class="acts">${kinds.map(k=>{const w=cs.filter(x=>x.kind===k&&x.why).map(x=>x.why);return `<li><span class="pin" style="border-color:#0bc5d6">${op?'✓':'🔒'}</span><div><b>${esc(MFX['k_'+k])}</b>${w.length?`<br><span class="note">${esc(w.join(' · '))}</span>`:''}<br>${op?`<span class="okc">${esc(MFX['s_'+k])}</span>`:`<b style="color:#ffd23f">${esc(MFX.alt_lock)}</b>`}</div></li>`}).join('')}</ul></div>`;
    const anchor=bd.querySelector('.mfx-danger')||bd.querySelector('.kpis');anchor?anchor.insertAdjacentHTML('afterend',html):bd.insertAdjacentHTML('beforeend',html);const el=bd.querySelector('.mfx-alt');if(el)el.classList.remove('pwb')}
  {const o=bd.querySelector('.mfx-cr');if(o)o.remove()}const cr=mfxCredit();if(cr)bd.insertAdjacentHTML('beforeend',`<p class="note mfx-cr" style="margin:0">${esc(MFX.credit)}: ${esc(cr)}</p>`);
  const row=$('redraw')&&$('redraw').parentElement;const paid=typeof pwTier!=='function'||['full','basic'].includes(pwTier());
  if(row&&!$('mfxPdf')){if(paid)row.insertAdjacentHTML('afterbegin',`<button class="btn pri" id="mfxPdf">📄 ${esc(MFX.pdf)}</button>`);row.insertAdjacentHTML('beforeend',`<button class="btn" id="mfxIcs">🔔 ${esc(MFX.ics)}</button>`);row.insertAdjacentHTML('beforeend',`<a class="btn" id="mfxRep" style="opacity:.8" href="mailto:modernforest.global@gmail.com?subject=${encodeURIComponent('Report – '+(S.town||''))}&body=${encodeURIComponent('Variant: '+MFV+'\nCommunity: '+(S.town||'')+'\n\n')}">⚑ ${esc(MFX.report)}</a>`);
    const p=$('mfxPdf');if(p)p.onclick=mfxPdf;$('mfxIcs').onclick=mfxIcs}}
/* 5. PDF + share */
async function mfxCapture(){let got=null;const s0=save,d0=dl;save=async c=>{got=c};if(!dl)dl={save:async()=>{}};try{await saveReport()}finally{save=s0;dl=d0}return got}
async function mfxPdfBlob(c){const W=c.width,PW=595.28,PH=841.89,ph=Math.round(W*PH/PW),pages=[];
  for(let y=0;y<c.height;y+=ph){const h=Math.min(ph,c.height-y),o=document.createElement('canvas');o.width=W;o.height=h;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,h);x.drawImage(c,0,y,W,h,0,0,W,h);
    const b=await new Promise(r=>o.toBlob(r,'image/jpeg',.9));pages.push({w:W,h,data:new Uint8Array(await b.arrayBuffer()),hp:h*PW/W})}
  const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=x=>{const u=typeof x==='string'?enc.encode(x):x;parts.push(u);len+=u.length};
  const obj=(n,body)=>{offs[n]=len;push(`${n} 0 obj\n`);body();push('\nendobj\n')};
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const n=pages.length,kids=pages.map((_,i)=>`${3+i*3} 0 R`).join(' ');
  obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
  pages.forEach((p,i)=>{const b=3+i*3;const cs=`q ${PW.toFixed(2)} 0 0 ${p.hp.toFixed(2)} 0 ${(PH-p.hp).toFixed(2)} cm /I${i} Do Q`;
    obj(b,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /I${i} ${b+1} 0 R >> >> /Contents ${b+2} 0 R >>`));
    obj(b+1,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.data.length} >>\nstream\n`);push(p.data);push('\nendstream')});
    obj(b+2,()=>push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`))});
  const xref=len,tot=3+n*3;let xr=`xref\n0 ${tot}\n0000000000 65535 f \n`;for(let i=1;i<tot;i++)xr+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(xr+`trailer\n<< /Size ${tot} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
async function mfxDeliver(blob,name,type){const f=new File([blob],name,{type});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  if(dl){try{await dl.save({filename:name,data:blob});return}catch(_){}}
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},4000)}
async function mfxPdf(){const b=$('mfxPdf'),t=b.textContent;b.disabled=true;b.innerHTML='<span class="mfx-spin"></span>PDF…';
  try{const c=await mfxCapture();if(!c)throw 0;const pdf=await mfxPdfBlob(c);await mfxDeliver(pdf,`Modern-Forest-${(S.town||'plan').replace(/[^\p{L}\p{N}]+/gu,'-')}.pdf`,'application/pdf')}catch(e){console.warn(e)}
  finally{b.disabled=false;b.textContent=t}}
/* 5b. support request: email with the full analysis */
function mfxSummary(){const a=S.ai||{},L=[];const sc=mfxScore();L.push((S.town||'')+' · '+new Date().toLocaleDateString(MFLOC));
  if(sc!=null)L.push(MFX.score+': '+sc+'/100');if(a.risk)L.push('Risk: '+a.risk+'/10 – '+(a.riskWhy||''));if(a.summary)L.push(a.summary);
  if(a.dangerSide&&a.dangerSide.dir)L.push(MFX.danger+': '+a.dangerSide.dir+(a.dangerSide.why?' – '+a.dangerSide.why:''));
  (a.actions||[]).forEach((x,i)=>L.push(`${i+1}. [${x.priority||''}${x.urgency?' / '+x.urgency:''}] ${x.type}: ${x.text}${x.cost?' ('+x.cost+')':''}`));
  (a.milestones||[]).forEach(m=>L.push('• '+m.name+(m.cost?' – '+m.cost:'')+': '+(m.items||[]).join('; ')));
  if(a.totalCost)L.push('Total: '+a.totalCost);return L.join('\n')}
async function mfxSupReq(){const b=$('mfxSup');const sub='Modern Forest – '+(S.town||'')+' – project support';
  const body=MFX.req_hd+'\n\n\n\n——— '+MFX.req_sum+' ———\n'+mfxSummary()+'\n\n('+MFV+')';
  try{if(navigator.canShare){b.disabled=true;const c=await mfxCapture();const pdf=c?await mfxPdfBlob(c):null;b.disabled=false;
      const f=pdf&&new File([pdf],`Modern-Forest-${(S.town||'plan').replace(/[^\p{L}\p{N}]+/gu,'-')}.pdf`,{type:'application/pdf'});
      if(f&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:sub,text:'To: modernforest.global@gmail.com\n'+body});return}}}catch(e){b.disabled=false;if(e&&e.name==='AbortError')return}
  location.href='mailto:modernforest.global@gmail.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body.slice(0,1800))}
/* 6. seasonal reminder (.ics) */
async function mfxIcs(){const town=S.town||'';const [mm,dd]=MFX.season.split('-'),now=new Date();let y=now.getFullYear();if(new Date(y,+mm-1,+dd)<now)y++;
  const d=`${y}${mm}${dd}`,d2=new Date(y,+mm-1,+dd+1),e=`${d2.getFullYear()}${String(d2.getMonth()+1).padStart(2,'0')}${String(d2.getDate()).padStart(2,'0')}`,st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const E=s=>String(s).replace(/\\/g,'\\\\').replace(/[,;]/g,m=>'\\'+m).replace(/\n/g,'\\n');const fold=l=>{const te=new TextEncoder();let o='',cur='';for(const ch of l){if(te.encode(cur+ch).length>73){o+=cur+'\r\n ';cur=''}cur+=ch}return o+cur};const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Modern Forest//Sylvia//EN','BEGIN:VEVENT',`UID:mf-${Date.now()}@modernforest`,`DTSTAMP:${st}`,`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${e}`,'RRULE:FREQ=YEARLY',`SUMMARY:${E(mfxT('ititle',{town}))}`,`DESCRIPTION:${E(MFX.idesc)}`,'BEGIN:VALARM','TRIGGER:-P7D','ACTION:DISPLAY',`DESCRIPTION:${E(mfxT('ititle',{town}))}`,'END:VALARM','END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n');
  await mfxDeliver(new Blob([ics],{type:'text/calendar'}),'modern-forest-reminder.ics','text/calendar')}
/* 7. store-compliant mode + legal links */
if(typeof paywall==='function'){const PW0=paywall;paywall=function(R){PW0.apply(this,arguments);if(!PLAY)return;const c=R.querySelector('.pw');if(!c)return;const d=c.querySelector('details.pw-c');if(d){d.open=true;d.insertAdjacentHTML('beforebegin',`<p class="note" style="margin:6px 0">${esc(MFX.play)}</p>`)}c.querySelectorAll('a[href^="https://wa.me"],a[href^="mailto"]').forEach(a=>a.closest('p')&&a.closest('p').remove());c.querySelectorAll('h3').forEach(h=>{if(/\$|💲/.test(h.textContent))h.remove()});c.querySelectorAll('.pw-g').forEach(x=>x.remove())}}
{const f=document.querySelector('footer');if(f&&!f.querySelector('.mfx-legal'))f.insertAdjacentHTML('beforeend',`<div class="mfx-legal"><p style="margin:0 0 6px">${esc(MFX.indep)}</p><a href="https://modernforest.github.io/privacy.html" target="_blank" rel="noopener">${esc(MFX.priv)}</a>·<a href="https://modernforest.github.io/terms.html" target="_blank" rel="noopener">${esc(MFX.terms)}</a></div>`)}
/* ===== end upgrade pack ===== */
