/* ===== Modern Forest first-run hook v1 ===== */
{const HT=__HT__;const NAME=(document.querySelector('.sp-name')||{}).textContent||'Sylvia';
const AV=(document.querySelector('.ya-av img')||{}).src||'';const RTL=document.documentElement.dir==='rtl'||getComputedStyle(document.body).direction==='rtl';
const ht=(k,o)=>String(HT[k]||'').replace(/\{(\w+)\}/g,(_,n)=>n==='name'?NAME:(o&&o[n]!=null?o[n]:''));
const st=document.createElement('style');st.textContent=`
#mfxHook{position:fixed;inset:0;z-index:2147483600;background:#06110c;color:#eef6f0;font-family:Heebo,Cairo,system-ui,sans-serif;display:flex;justify-content:center}
#mfxHook *{box-sizing:border-box}#mfxHook .app{width:100%;max-width:440px;height:100%;position:relative;overflow:hidden}
#mfxHook .scr{position:absolute;inset:0;display:flex;flex-direction:column;padding:16px 18px 20px;opacity:0;pointer-events:none;transform:translateX(${RTL?'-':''}24px);transition:opacity .45s,transform .45s;overflow:auto}
#mfxHook .scr.on{opacity:1;pointer-events:auto;transform:none}
#mfxHook .top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:36px}
#mfxHook .brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px}#mfxHook .brand img{width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid #ffc23d}
#mfxHook .brand small{display:block;font-weight:600;font-size:11px;color:#9fb8a8;letter-spacing:.6px}
#mfxHook .ghost{background:none;border:0;color:#9fb8a8;font:inherit;font-size:14px;font-weight:700;padding:8px 4px;cursor:pointer}
#mfxHook h1{font-size:30px;line-height:1.15;font-weight:900;margin:14px 0 0}#mfxHook .sub{color:#cfe2d6;font-size:16px;margin:8px 0 0}
#mfxHook .em{color:#ff6a2b}#mfxHook .grow{flex:1;min-height:10px}#mfxHook .stack{display:grid;gap:10px}
#mfxHook .b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:56px;border-radius:16px;border:0;font:inherit;font-size:18px;font-weight:800;color:#fff;cursor:pointer;background:linear-gradient(135deg,#ff6a2b,#e0400c);box-shadow:0 10px 30px rgba(255,106,43,.35)}
#mfxHook .b:active{transform:scale(.97)}#mfxHook .b.sec{background:rgba(255,255,255,.07);box-shadow:none;border:1px solid rgba(255,255,255,.14);font-size:16px;min-height:50px}
#mfxHook .b.lnk{background:none;box-shadow:none;min-height:40px;font-size:15px;color:#9fb8a8}
#mfxHook .trust{font-size:11.5px;color:#9fb8a8;text-align:center;margin-top:10px}
#mfxHook .mapbox{position:relative;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:#0a1f14;aspect-ratio:1/1;width:100%;flex:none}
#mfxHook .mapbox svg{position:absolute;inset:0;width:100%;height:100%}
#mfxHook .ruler{position:absolute;left:50%;top:12%;transform:translateX(-50%);background:rgba(0,0,0,.65);border:1px solid rgba(255,194,61,.6);border-radius:14px;padding:6px 14px;text-align:center}
#mfxHook .ruler b{font-size:30px;font-weight:900;color:#ffc23d;display:block;line-height:1.05;direction:ltr}#mfxHook .ruler span{font-size:11px;color:#9fb8a8;font-weight:600}
#mfxHook .scan{position:absolute;left:0;right:0;height:70px;top:-70px;background:linear-gradient(180deg,transparent,rgba(79,209,138,.28),transparent);pointer-events:none}
#mfxHook .scr.on .scan{animation:mfxscan 2.2s ease-in-out 2}@keyframes mfxscan{to{top:100%}}
#mfxHook .pin{position:absolute;transform:translate(-50%,-50%);font-size:11px;font-weight:800;padding:3px 8px;border-radius:999px;white-space:nowrap;opacity:0;transition:opacity .4s}
#mfxHook .pin.show{opacity:1}#mfxHook .pin.e{background:#ff6a2b;color:#fff}#mfxHook .pin.g{background:#ffc23d;color:#2a1a00}#mfxHook .pin.bl{background:#2f7bf5;color:#fff}
#mfxHook .chips{position:absolute;inset-inline:10px;bottom:10px;display:flex;gap:6px;flex-wrap:wrap}
#mfxHook .chip{font-size:11px;font-weight:700;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:3px 9px;display:flex;align-items:center;gap:5px}#mfxHook .chip i{width:9px;height:9px;border-radius:2px;display:inline-block}
#mfxHook .ticks{display:grid;gap:6px;margin-top:12px}#mfxHook .tk{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;opacity:.28;transition:opacity .35s}#mfxHook .tk.d{opacity:1}
#mfxHook .tk i{width:22px;height:22px;border-radius:50%;border:2px solid #9fb8a8;flex:none;display:grid;place-items:center;font-style:normal;font-size:12px}#mfxHook .tk.d i{background:#2fae6a;border-color:#2fae6a;color:#fff}
#mfxHook .tk b{margin-inline-start:auto;color:#ffc23d}
#mfxHook .score{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,rgba(255,106,43,.14),rgba(47,174,106,.14));border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:12px 14px;margin-top:10px}
#mfxHook .ring{position:relative;width:92px;height:92px;flex:none}#mfxHook .ring svg{width:100%;height:100%;transform:rotate(-90deg)}
#mfxHook .ring .v{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1}#mfxHook .ring .v b{font-size:30px;font-weight:900}#mfxHook .ring .v span{display:block;font-size:10px;color:#9fb8a8;font-weight:700;margin-top:2px}
#mfxHook .score h3{font-size:17px;margin:0}#mfxHook .score p{font-size:13px;color:#cfe2d6;margin:4px 0 0}
#mfxHook .delta{display:inline-flex;gap:6px;margin-top:6px;font-weight:900;font-size:14px;color:#4fd18a;background:rgba(79,209,138,.12);border-radius:999px;padding:3px 10px}
#mfxHook .ba{position:relative;height:240px;aspect-ratio:auto;margin-top:12px}#mfxHook .ba .after{position:absolute;inset:0;clip-path:inset(0 0 0 50%)}
#mfxHook .ba .hd{position:absolute;top:0;bottom:0;left:50%;width:3px;background:#fff;pointer-events:none}#mfxHook .ba .hd:after{content:"⇆";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;background:#fff;color:#0b2a1d;display:grid;place-items:center;font-weight:900}
#mfxHook .ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize}#mfxHook .ba .lb{position:absolute;top:10px;font-size:11px;font-weight:800;background:rgba(0,0,0,.65);padding:3px 9px;border-radius:999px}
#mfxHook .tag{font-size:10.5px;color:#9fb8a8;text-align:center;margin-top:6px}
#mfxHook .todo{display:grid;gap:8px}#mfxHook .td{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 12px}
#mfxHook .td .n{width:26px;height:26px;border-radius:8px;background:#ff6a2b;color:#fff;font-weight:900;display:grid;place-items:center;flex:none;font-size:14px}
#mfxHook .td b{display:block;font-size:14.5px;line-height:1.3}#mfxHook .td span{font-size:12px;color:#9fb8a8}
#mfxHook .td .z{margin-inline-start:auto;font-size:10.5px;font-weight:800;color:#4fd18a;border:1px solid rgba(79,209,138,.45);border-radius:999px;padding:2px 7px;white-space:nowrap;align-self:center}
#mfxHook .card{border-radius:22px;overflow:hidden;background:linear-gradient(160deg,#0f3a27,#081a11 60%);border:1px solid rgba(255,194,61,.35);margin-top:10px}
#mfxHook .card .hdr{display:flex;align-items:center;gap:10px;padding:12px 14px 0}#mfxHook .card .hdr img{width:34px;height:34px;border-radius:50%;border:2px solid #ffc23d}
#mfxHook .card .big{display:flex;align-items:flex-end;gap:12px;padding:6px 14px 0;direction:ltr;justify-content:${RTL?'flex-end':'flex-start'}}
#mfxHook .card .from{font-size:44px;font-weight:900;color:#ff6a2b;line-height:1}#mfxHook .card .to{font-size:56px;font-weight:900;color:#4fd18a;line-height:1}#mfxHook .card small{font-size:11px;color:#9fb8a8;display:block;font-weight:700}
#mfxHook .card .mini{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 14px 0;align-items:center}#mfxHook .card ol{margin:0;padding-inline-start:18px;font-size:12.5px;color:#dbeae1}
#mfxHook .card .ft{padding:10px 14px 12px;font-size:11px;color:#9fb8a8;border-top:1px solid rgba(255,255,255,.12);margin-top:10px}
@media (prefers-reduced-motion:reduce){#mfxHook *{animation:none!important;transition:none!important}}`;document.head.appendChild(st);
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const C=200,R0=a=>92+14*Math.sin(3*a+.6)+9*Math.cos(5*a)+6*Math.sin(2*a);
function ring(d,n=120){let p=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI,r=R0(a)+d;p.push((C+r*Math.cos(a)).toFixed(1)+','+(C+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
function art(mode){const r=rng(7);let trees='',houses='';
 for(let i=0;i<900;i++){const x=r()*400,y=r()*400,a=Math.atan2(y-C,x-C),d=Math.hypot(x-C,y-C)-R0(a);if(d<4)continue;let keep=true;if(mode==='after'){if(d<26)keep=r()<.12;else if(d<76)keep=r()<.55}
  if(!keep)continue;const s=4+r()*5,g=['#123d25','#16492c','#1b5633','#0f3320'][i%4];trees+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="${g}"/>`}
 const r2=rng(11);for(let i=0;i<260;i++){const x=110+r2()*180,y=110+r2()*180,a=Math.atan2(y-C,x-C),d=Math.hypot(x-C,y-C)-R0(a);if(d>-8)continue;houses+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="7" height="6" rx="1" fill="${i%5?'#cdb89a':'#b4553a'}" opacity=".9"/>`}
 const roads=`<path d="M200 105 C190 160 215 240 200 300 M110 200 C160 190 240 215 300 205" stroke="#8a8475" stroke-width="3" fill="none" opacity=".7"/><path d="M200 300 C205 340 230 370 260 400" stroke="#8a8475" stroke-width="3.5" fill="none" opacity=".75"/>`;
 const bands=mode==='hook'?'':`<polygon class="bo" points="${ring(76)}" fill="rgba(255,194,61,.20)" stroke="#ffc23d" stroke-width="2" stroke-dasharray="6 5"/><polygon class="bi" points="${ring(26)}" fill="rgba(255,106,43,.26)" stroke="#ff6a2b" stroke-width="2.5"/>`;
 const edge=`<polygon class="edge" points="${ring(0)}" fill="#2a2a20" stroke="${mode==='hook'?'#ffc23d':'#fff'}" stroke-width="2.5"/>`;
 let hyd='';if(mode!=='hook'){[0.3,1.1,1.9,2.6,3.5,4.4,5.1,5.8,2.25,4.0].forEach((a,i)=>{const rr=R0(a)+7,x=C+rr*Math.cos(a),y=C+rr*Math.sin(a);hyd+=i<4?`<circle class="hy" cx="${x}" cy="${y}" r="5" fill="#2f7bf5" stroke="#fff" stroke-width="1.5"/>`:`<circle class="hy" cx="${x}" cy="${y}" r="5" fill="none" stroke="#7fb0ff" stroke-width="2" stroke-dasharray="3 2"/>`})}
 let ember='';if(mode==='hook'){const a=4.0,x1=C+R0(a)*Math.cos(a),y1=C+R0(a)*Math.sin(a),x2=C+(R0(a)+60)*Math.cos(a),y2=C+(R0(a)+60)*Math.sin(a);ember=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffc23d" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x2}" cy="${y2}" r="7" fill="#ff6a2b"><animate attributeName="r" values="6;10;6" dur="1.6s" repeatCount="indefinite"/></circle>`}
 return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="mfxvg"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/></radialGradient></defs><rect width="400" height="400" fill="#0c2618"/>${trees}${bands}${edge}${houses}${roads}${hyd}${ember}<rect width="400" height="400" fill="url(#mfxvg)"/></svg>`}
const brand=(t,s)=>`<div class="brand">${AV?`<img src="${AV}" alt="">`:''}<div><span>${esc(t)}</span><small>${esc(s)}</small></div></div>`;
let timers=[];const at=(ms,f)=>timers.push(setTimeout(f,ms));
function close(){timers.forEach(clearTimeout);const o=document.getElementById('mfxHook');if(o)o.remove();try{localStorage.setItem('mfx_hook6','1')}catch(_){}
  const sp=document.getElementById('splash');if(sp){sp.classList.add('gone');document.body.classList.remove('splashing')}}
function mine(){close();try{document.querySelector('nav button[data-v=map]').click()}catch(_){}setTimeout(()=>{const h=document.getElementById('hero')||document.getElementById('map');if(h)h.scrollIntoView({behavior:'smooth',block:'center'});const t=document.getElementById('geTown');if(t)t.focus({preventScroll:true})},250)}
function video(){close();try{localStorage.removeItem('mfIntro7')}catch(_){}try{window.__mfIntro&&window.__mfIntro(true)}catch(_){}}
function mfxHkOpen(){if(document.getElementById('mfxHook'))return;const town=ht('demoTown');const o=document.createElement('div');o.id='mfxHook';o.dir=RTL?'rtl':'ltr';
 o.innerHTML=`<div class="app">
 <section class="scr" data-s="0"><div class="top">${brand(NAME,'MODERN FOREST')}<button class="ghost" data-a="skip">${esc(ht('skip'))}</button></div>
  <div style="height:10px"></div><div class="mapbox" id="mfxM0">${art('hook')}<div class="ruler"><b id="mfxRul">—</b><span>${esc(ht('rulerLbl'))}</span></div></div>
  <h1>${ht('hook')}</h1><p class="sub">${esc(ht('hookSub'))}</p><div class="grow"></div>
  <div class="stack"><button class="b" data-a="mine">${esc(ht('cta0'))}</button><button class="b sec" data-a="demo">${esc(ht('cta0b'))}</button>${window.__mfIntro?`<button class="b lnk" data-a="video">${esc(ht('cta0c'))}</button>`:''}<button class="b lnk" data-a="film">${esc(ht('cta0d'))}</button></div><p class="trust">${esc(ht('trust0'))}</p></section>
 <section class="scr" data-s="1"><div class="top">${brand(ht('analysing',{t:town}),ht('anSmall'))}<button class="ghost" data-a="skip">${esc(ht('skip'))}</button></div><div style="height:10px"></div>
  <div class="mapbox" id="mfxM2">${art('scan')}<div class="scan"></div><div class="pin e" style="left:34%;top:19%">${esc(ht('p1'))}</div><div class="pin g" style="left:72%;top:76%">${esc(ht('p2'))}</div><div class="pin bl" style="left:70%;top:30%">${esc(ht('p3'))}</div>
  <div class="chips"><span class="chip"><i style="background:#ff6a2b"></i>${esc(ht('lgIn'))}</span><span class="chip"><i style="background:#ffc23d"></i>${esc(ht('lgOut'))}</span><span class="chip"><i style="background:#2f7bf5;border-radius:50%"></i>${esc(ht('lgHyd'))}</span></div></div>
  <div class="ticks">${HT.ticks.map(x=>`<div class="tk"><i>✓</i><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('')}</div><div class="grow"></div>
  <button class="b" id="mfxCta2" data-a="res" style="opacity:.35;pointer-events:none">${esc(ht('cta2'))}</button></section>
 <section class="scr" data-s="2"><div class="top">${brand(town,ht('resSmall'))}<button class="ghost" data-a="skip">${esc(ht('skip'))}</button></div>
  <div class="score"><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/><circle id="mfxRn" cx="50" cy="50" r="42" fill="none" stroke="#ff6a2b" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 264"/><circle id="mfxRp" cx="50" cy="50" r="42" fill="none" stroke="#4fd18a" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 264" opacity=".45"/></svg><div class="v"><div><b id="mfxSc">0</b><span>${esc(ht('of100'))}</span></div></div></div>
  <div><h3>${esc(ht('scoreH'))}</h3><p>${esc(ht('scoreP'))}</p><span class="delta">↗ ${esc(ht('delta'))}</span></div></div>
  ${window.__mfxVill?`<button class="b sec" data-a="vill" style="margin-top:12px">${esc(ht('replay3d'))}</button>`:`<div class="mapbox ba" dir="ltr"><div style="position:absolute;inset:0">${art('before')}</div><div class="after" id="mfxAf">${art('after')}</div><span class="lb" style="left:10px">${esc(ht('today'))}</span><span class="lb" style="right:10px;background:rgba(47,174,106,.85)">${esc(ht('afterLbl'))}</span><div class="hd" id="mfxHd"></div><input type="range" min="0" max="100" value="50" id="mfxBa" aria-label="before / after"></div>
  <p class="tag">${esc(ht('demoTag'))}</p>`}<h3 style="font-size:18px;margin:12px 0 8px">${esc(ht('firstH'))}</h3>
  <div class="todo">${HT.todo.map((x,i)=>`<div class="td"><span class="n">${i+1}</span><div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div><span class="z">${esc(x[2])}</span></div>`).join('')}</div>
  <div style="height:12px"></div><div class="stack"><button class="b" data-a="mine">${esc(ht('cta3'))}</button><button class="b sec" data-a="share">${esc(ht('cta3b'))}</button></div></section>
 <section class="scr" data-s="3"><div class="top"><button class="ghost" data-a="res">${esc(ht('back'))}</button><b>${esc(ht('shareTop'))}</b><span style="width:40px"></span></div>
  <div class="card"><div class="hdr">${AV?`<img src="${AV}" alt="">`:''}<div><b>${esc(town)}</b><small>${esc(ht('cardSub'))}</small></div></div>
  <div class="big"><div><small>${esc(ht('cToday'))}</small><div class="from">38</div></div><div style="font-size:26px;color:#9fb8a8;padding-bottom:6px">→</div><div><small>${esc(ht('cAfter'))}</small><div class="to">61</div></div></div>
  <div class="mini"><div class="mapbox" style="border-radius:14px">${art('before')}</div><ol>${HT.cardList.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div><div class="ft">${esc(ht('cardFt'))}</div></div>
  <div class="grow"></div><div class="stack"><button class="b" style="background:linear-gradient(135deg,#25d366,#128c4a)" data-a="wa">${esc(ht('ctaWa'))}</button><button class="b sec" data-a="mine">${esc(ht('cta3'))}</button></div></section></div>`;
 document.body.appendChild(o);
 o.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k==='skip')close();else if(k==='mine')mine();else if(k==='video')video();else if(k==='film'){close();setTimeout(()=>{try{window.__mfxFilm&&window.__mfxFilm()}catch(_){}},60)}else if(k==='demo'){if(window.__mfxVill){window.__mfxVill(()=>go(2))}else go(1)}else if(k==='vill'){window.__mfxVill&&window.__mfxVill()}else if(k==='res')go(2);else if(k==='share')go(3);
  else if(k==='wa'){const txt=ht('wa',{t:town});if(navigator.share)navigator.share({text:txt}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')}});
 o.querySelector('#mfxBa')&&o.querySelector('#mfxBa').addEventListener('input',e=>{const v=e.target.value;o.querySelector('#mfxAf').style.clipPath=`inset(0 0 0 ${v}%)`;o.querySelector('#mfxHd').style.left=v+'%'});
 go(0)}
function go(n){timers.forEach(clearTimeout);timers=[];const o=document.getElementById('mfxHook');o.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',+s.dataset.s===n));o.querySelector(`.scr[data-s="${n}"]`).scrollTop=0;
 if(n===0){const t0=Date.now();(function tick(){const k=Math.min(1,(Date.now()-t0)/1400);const r=o.querySelector('#mfxRul');if(r)r.textContent=Math.round(8*k)+({he:' מ׳',ar:' م',ru:' м',ka:' მ',ja:' m',hr:" m",ko:" m",fr:" m",tr:" m",de:" m",it:" m",el:" m"}[(document.documentElement.lang||'').slice(0,2)]||' m');if(k<1)at(40,tick)})()}
 if(n===1){const tk=[...o.querySelectorAll('.tk')],pins=[...o.querySelectorAll('#mfxM2 .pin')],svg=o.querySelector('#mfxM2 svg');tk.forEach(e=>e.classList.remove('d'));pins.forEach(p=>p.classList.remove('show'));
  svg.querySelectorAll('.bi,.bo,.hy').forEach(e=>e.style.opacity=0);const ed=svg.querySelector('.edge');ed.style.strokeDasharray='0 2000';at(200,()=>{ed.style.transition='stroke-dasharray 1.4s';ed.style.strokeDasharray='2000 0'});
  const fade=e=>{if(e){e.style.transition='opacity .6s';e.style.opacity=1}};
  tk.forEach((e,i)=>at(500+i*600,()=>{e.classList.add('d');try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}if(i===2)fade(svg.querySelector('.bi'));if(i===3)fade(svg.querySelector('.bo'));if(i===4)svg.querySelectorAll('.hy').forEach(fade);if(pins[i-2])pins[i-2].classList.add('show')}));
  at(500+tk.length*600,()=>{const b=o.querySelector('#mfxCta2');b.style.opacity=1;b.style.pointerEvents='auto'})}
 if(n===2){const Cc=264,t0=Date.now();(function t(){const k=Math.min(1,(Date.now()-t0)/1200),e=1-Math.pow(1-k,3);o.querySelector('#mfxSc').textContent=Math.round(38*e);o.querySelector('#mfxRn').setAttribute('stroke-dasharray',(Cc*.38*e)+' '+Cc);o.querySelector('#mfxRp').setAttribute('stroke-dasharray',(Cc*.61*e)+' '+Cc);if(k<1)at(30,t)})()}}
window.__mfxHook=mfxHkOpen;
{const hero=document.getElementById('hero');if(hero&&!document.getElementById('mfxDemoBtn')){const src=hero.querySelector('.srcbox');const b=document.createElement('button');b.id='mfxDemoBtn';b.type='button';b.className='btn';b.style.cssText='width:100%;margin-top:10px';b.textContent='▶ '+ht('cta0b');b.onclick=mfxHkOpen;(src||hero).after?((src||hero).insertAdjacentElement('afterend',b)):hero.appendChild(b)}}
let seen=false;try{seen=!!localStorage.getItem('mfx_hook6')}catch(_){seen=true}
if(!seen){let ip=false;try{ip=!localStorage.getItem('mfIntro7')}catch(_){}if(ip&&window.__mfIntro){const A=window.__mfAbout;window.__mfAbout=function(){window.__mfAbout=A;const nx=()=>{if(window.__mfxVill&&window.MFVillage!==null){try{window.__mfxVill(()=>{try{localStorage.setItem('mfx_hook6','1')}catch(_){}setTimeout(()=>{const h=document.getElementById('hero')||document.getElementById('map');if(h)h.scrollIntoView({behavior:'smooth',block:'center'});const t=document.getElementById('geTown');if(t)t.focus({preventScroll:true})},200)});return}catch(_){}}if(window.__mfxHook2&&window.__mfxHook2(()=>{}))return;window.__mfxFilmForced?window.__mfxFilmForced(mfxHkOpen):mfxHkOpen()};let ov=null;try{const n0=document.body.children.length;A&&A();if(document.body.children.length>n0)ov=document.body.lastElementChild}catch(_){}if(!ov){nx();return}const w=setInterval(()=>{if(!ov.isConnected){clearInterval(w);nx()}},300)}}else mfxHkOpen()}
}
/* ===== end first-run hook ===== */
