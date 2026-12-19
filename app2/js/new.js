/* Modern Forest · יערה · new interface (concept): story → live map → plan sheet */
(function(){
'use strict';
const E=window.ENG,S=E.S,C=window.YD.C,MAIL=C.company.email;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=s=>esc(s).replace(/([\d][\d,.–\-\s]*[\d](?:\s?₪)?|\d+(?:\s?₪)?)/g,'<bdi class="num">$1</bdi>');
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(_){}};
const mailto=(subj,body='')=>`mailto:${MAIL}?subject=${encodeURIComponent(subj)}${body?'&body='+encodeURIComponent(body):''}`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};

/* ================= STAGE: pan / zoom ================= */
const stage=$('#stage'),world=$('#world'),cv=$('#map'),fireC=$('#fire');
const V={k:1,x:0,y:0,kMin:.2,kFit:1};
const peekH=()=>parseFloat(getComputedStyle($('#sheet')).getPropertyValue('--peek'))||236;
function apply(fly){world.classList.toggle('fly',!!fly);world.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.k})`;world.style.setProperty('--ik',(1/V.k).toFixed(4))}
function clampV(){const vw=innerWidth,vh=innerHeight,w=S.W*V.k,h=S.H*V.k,m=120;V.x=Math.min(m,Math.max(vw-w-m,V.x));V.y=Math.min(m+60,Math.max(vh-h-m-peekH(),V.y))}
function fit(fly=true){if(!S.W)return;const xs=S.edge.map(p=>p[0]),ys=S.edge.map(p=>p[1]),pad=60/S.mpp;
  let x0=Math.max(0,Math.min(...xs)-pad),x1=Math.min(S.W,Math.max(...xs)+pad),y0=Math.max(0,Math.min(...ys)-pad),y1=Math.min(S.H,Math.max(...ys)+pad);
  const vw=innerWidth,top=70,vh=innerHeight-peekH()-top;V.k=Math.min(vw/(x1-x0),vh/(y1-y0));V.kFit=V.k;V.kMin=Math.min(vw/S.W,vh/S.H)*.8;
  V.x=(vw-(x1-x0)*V.k)/2-x0*V.k;V.y=top+(vh-(y1-y0)*V.k)/2-y0*V.k;apply(fly)}
function flyTo(px,py,k){V.k=Math.max(V.k,k||V.kFit*1.7);const vw=innerWidth,vh=innerHeight-peekH()-70;V.x=vw/2-px*V.k;V.y=70+vh/2-py*V.k;apply(true)}
function zoomAt(cx,cy,nk){nk=Math.max(V.kMin,Math.min(V.kFit*6,nk));const wx=(cx-V.x)/V.k,wy=(cy-V.y)/V.k;V.k=nk;V.x=cx-wx*nk;V.y=cy-wy*nk;apply(false)}
const ptr=new Map();let pinch=null,moved=0;
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.pin'))return;stage.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;stage.classList.add('drag');
  if(ptr.size===2){const [a,b]=[...ptr.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),k:V.k}}});
stage.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===1){V.x+=dx;V.y+=dy;moved+=Math.abs(dx)+Math.abs(dy);apply(false)}
  else if(ptr.size===2&&pinch){const [a,b]=[...ptr.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,pinch.k*d/pinch.d)}});
const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=null;if(!ptr.size)stage.classList.remove('drag')};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,V.k*Math.exp(-e.deltaY*.0015))},{passive:false});
stage.addEventListener('dblclick',e=>zoomAt(e.clientX,e.clientY,V.k*1.8));
addEventListener('resize',()=>fit(false));

/* ================= PLAN data ================= */
const A=()=>(S.ai&&S.ai.actions)||[];
const doneKey='mf2n_done';let done=new Set(E.LS.json(doneKey,[]));
const title=a=>({'קו בתים':'רצועה נקייה לאורך הבתים','פינוי עשבייה':'פינוי עשבייה יבשה','דילול':'דילול היער הצמוד','דרך היקפית':'דרך היקפית','מים':'ברזי כיבוי בהיקף'}[a.type]||a.type);

/* ================= PINS ================= */
function pins(drop){const box=$('#pins');box.innerHTML='';A().forEach((a,i)=>{const d=document.createElement('div');d.className='pin'+(done.has(i)?' done':'');d.style.left=a.x*S.W+'px';d.style.top=a.y*S.H+'px';
  d.innerHTML=`<button aria-label="פעולה ${i+1}: ${esc(title(a))}">${i+1}</button>`;d.querySelector('button').onclick=()=>{select(i,'pin');vib(12)};box.appendChild(d);
  if(drop){d.style.visibility='hidden';setTimeout(()=>{d.style.visibility='';d.classList.add('drop');vib(15)},reduce?0:400+i*260)}})}

/* ================= SHEET ================= */
const sheet=$('#sheet');let snap='peek';
function snapY(s){const h=sheet.offsetHeight;return s==='full'?0:s==='mid'?h*.42:h-peekH()}
function setSnap(s){snap=s;sheet.classList.remove('drag');sheet.style.transform=`translateY(${snapY(s)}px)`;sheet.classList.toggle('full',s!=='peek')}
(function drag(){let y0=null,t0=0,base=0;const start=e=>{y0=e.clientY;t0=performance.now();base=snapY(snap);sheet.classList.add('drag');e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{if(y0==null)return;const y=Math.max(0,base+e.clientY-y0);sheet.style.transform=`translateY(${y}px)`};
  const end=e=>{if(y0==null)return;const dy=e.clientY-y0,v=dy/(performance.now()-t0);y0=null;
    if(Math.abs(dy)<6){setSnap(snap==='peek'?'mid':'peek');return}
    const order=['full','mid','peek'];let i=order.indexOf(snap);if(v>.5||dy>80)i=Math.min(2,i+(dy>sheet.offsetHeight*.4?2:1));else if(v<-.5||dy<-80)i=Math.max(0,i-(dy<-sheet.offsetHeight*.4?2:1));setSnap(order[i])};
  ['#grab','#shHead'].forEach(s=>{const el=$(s);el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)})})();
addEventListener('resize',()=>setSnap(snap));

function ring(score){const r=26,c=2*Math.PI*r,col=score<45?'#FF6B2C':score<70?'#FFB347':'#3FCB82';
  return `<div class="ringw" role="img" aria-label="מוכנות ${score} מתוך 100"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6"/><circle id="ringArc" cx="31" cy="31" r="${r}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)" data-to="${c*(1-score/100)}"/></svg><b id="ringN">0</b></div>`}
function head(){const a=S.ai,sc=E.score()||0;$('#shHead').innerHTML=`${ring(sc)}<div><h2>${esc(S.town)}</h2><p>מוכנות לשריפת יער · סיכון <bdi class="num">${esc(a.risk)}/10</bdi></p></div><div class="cost">עלות משוערת<b>${num(a.totalCost)}</b></div>`}
function countUp(){const arc=$('#ringArc'),n=$('#ringN'),to=E.score()||0;if(!arc)return;requestAnimationFrame(()=>arc.style.strokeDashoffset=arc.dataset.to);
  const t0=performance.now(),D=reduce?1:1600;(function f(t){const p=Math.min(1,(t-t0)/D);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function body(){const a=S.ai,acts=A();const ms=(a.milestones||[]);
  $('#shBody').innerHTML=`
  <div class="car" id="car" aria-label="פעולות לפי סדר עדיפות">${acts.map((x,i)=>{const c=E.cite(x);return `<article class="card" data-i="${i}" aria-label="פעולה ${i+1}">
    <div class="row"><span class="no">${i+1}</span><span class="tag">${esc(x.priority)}</span><span class="tag g">${esc(x.when)}</span></div>
    <h3>${esc(title(x))}</h3><p>${num(x.text)}</p>
    ${c?`<div class="cite"><b>מקור:</b> ${esc(c.ref)}<br>״${esc(c.c.quote)}״</div>`:''}
    <div class="ft"><b>${num(x.cost)}</b><button class="done" data-done="${i}" aria-pressed="${done.has(i)}"><i></i>בוצע</button></div></article>`}).join('')}</div>
  <div class="dots" aria-hidden="true">${acts.map((_,i)=>`<i data-d="${i}"></i>`).join('')}</div>
  <div class="sec"><h4>ההתקדמות שלכם</h4><div class="prog"><b id="progB"></b></div><div class="progt"><span id="progT"></span><span>מסמנים ״בוצע״ על כל פעולה</span></div></div>
  <div class="sec"><h4>אבני דרך · לפי סדר ביצוע</h4><div class="tl">${ms.map(m=>`<div><b>${esc(m.name)}</b><p>${esc((m.items||[]).join(' · '))}</p><small>${num(m.cost)} · ${esc(m.time)}</small></div>`).join('')}</div></div>
  <div class="sec"><h4>עוד בתוכנית</h4><div class="acts2">
    <button data-x="fire">הדמיית אש<small>בלי חיץ ועם חיץ</small></button>
    <button data-x="pdf">דוח PDF<small>להורדה ולשיתוף</small></button>
    <button data-x="letters" class="lock">מכתבים לרשויות<small>אחרי הזמנת הדוח המלא</small></button>
    <button data-x="cut" class="lock">בקשת רישיון כריתה<small>אחרי הזמנת הדוח המלא</small></button></div></div>
  <div class="mfsvc"><b>${esc(C.services.t)}</b><p>${esc(C.services.d)}</p><a href="${mailto('בקשה להצעת מחיר לביצוע – יערה')}">לבקשת הצעת מחיר במייל</a></div>
  <p class="co">${esc(C.company.line)}</p>`;
  $$('[data-done]').forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.done;done.has(i)?done.delete(i):done.add(i);E.LS.put(doneKey,[...done]);b.setAttribute('aria-pressed',done.has(i));vib(done.has(i)?[10,40,20]:8);pins(false);mark(cur);prog()});
  $$('[data-x]').forEach(b=>b.onclick=()=>{const x=b.dataset.x;if(x==='fire'){setSnap('peek');fireOn(true)}else if(x==='letters'||x==='cut')toast('נפתח אחרי הזמנה ותשלום על הדוח המלא');else toast('בשלב הבא')});
  const car=$('#car');const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting&&en.intersectionRatio>.6){const i=+en.target.dataset.i;if(i!==cur)select(i,'card')}})},{root:car,threshold:[.6]});
  $$('.card').forEach(c=>{io.observe(c);c.onclick=()=>{if(snap==='peek')setSnap('mid')}});prog()}
function prog(){const n=A().length,d=[...done].filter(i=>i<n).length;$('#progB').style.width=(n?d/n*100:0)+'%';$('#progT').innerHTML=`<bdi class="num">${d}</bdi> מתוך <bdi class="num">${n}</bdi> פעולות בוצעו`}
let cur=-1;
function mark(i){$$('.pin').forEach((p,j)=>p.classList.toggle('on',j===i));$$('.card').forEach((c,j)=>c.classList.toggle('on',j===i));$$('.dots i').forEach((d,j)=>d.classList.toggle('on',j===i))}
function select(i,from){cur=i;mark(i);const a=A()[i];if(!a)return;flyTo(a.x*S.W,a.y*S.H);
  if(from==='pin'){const c=$(`.card[data-i="${i}"]`);c&&c.scrollIntoView({behavior:reduce?'auto':'smooth',inline:'center',block:'nearest'});if(snap==='full')setSnap('mid')}}

/* ================= MAP render + live scan ================= */
function draw(){E.render(cv,false,{acts:false})}
function reveal(){S.reveal=0;draw();const sc=$('#scan');sc.style.height=(120/V.k)+'px';sc.classList.remove('go');void sc.offsetWidth;if(!reduce)sc.classList.add('go');
  const t0=performance.now(),D=reduce?1:1800;(function f(t){const p=Math.min(1,(t-t0)/D);S.reveal=p;draw();if(p<1)requestAnimationFrame(f);else{pins(true);setTimeout(()=>{countUp();setSnap('peek')},reduce?0:400)}})(t0)}

/* ================= FIRE simulation ================= */
const F={on:false,brk:false,raf:0};
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c}
function grid(){const cols=150,cs=S.W/cols,rows=Math.round(S.H/cs);const fuel=new Float32Array(cols*rows),brk=new Uint8Array(cols*rows),home=new Uint8Array(cols*rows);
  const m=document.createElement('canvas');m.width=cols;m.height=rows;const mx=m.getContext('2d');[S.bands.inner,S.bands.road].forEach(c=>mx.drawImage(c,0,0,cols,rows));const ma=mx.getImageData(0,0,cols,rows).data;
  const o=document.createElement('canvas');o.width=cols;o.height=rows;const ox=o.getContext('2d');ox.drawImage(S.bands.outer,0,0,cols,rows);const oa=ox.getImageData(0,0,cols,rows).data;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){let veg=0,blt=0,n=0;for(let yy=0;yy<cs;yy+=3)for(let xx=0;xx<cs;xx+=3){const X=Math.floor(c*cs+xx),Y=Math.floor(r*cs+yy);if(X>=S.W||Y>=S.H)continue;const k=S.cls[Y*S.W+X];n++;if(k===1)veg++;else if(k===2)blt++}
    const i=r*cols+c;veg/=n||1;blt/=n||1;fuel[i]=Math.max(.06,Math.min(1,.28+.85*veg-.2*blt));brk[i]=ma[i*4+3]>20?2:oa[i*4+3]>20?1:0;home[i]=inPoly((c+.5)*cs,(r+.5)*cs,S.edge)?1:0;if(home[i])fuel[i]=Math.min(fuel[i],.5)}
  return{cols,rows,fuel,brk,home}}
const DIRV={N:[0,-1],NE:[1,-1],E:[1,0],SE:[1,1],S:[0,1],SW:[-1,1],W:[-1,0],NW:[-1,-1]};
function fireRun(){cancelAnimationFrame(F.raf);const G=F.G||(F.G=grid()),{cols,rows}=G,N=cols*rows;const st=new Uint8Array(N),tm=new Uint8Array(N);
  const dv=DIRV[(S.ai.dangerSide&&S.ai.dangerSide.dir)||'NW']||[-1,-1],L=Math.hypot(...dv),wx=-dv[0]/L,wy=-dv[1]/L;
  const sx=Math.round((.5+dv[0]*.47)*(cols-1)),sy=Math.round((.5+dv[1]*.47)*(rows-1));
  for(let r=-6;r<=6;r++)for(let c=-6;c<=6;c++){const x=sx+c,y=sy+r;if(x>=0&&y>=0&&x<cols&&y<rows&&Math.hypot(c,r)<=6){st[y*cols+x]=1;tm[y*cols+x]=0}}
  fireC.width=cols;fireC.height=rows;fireC.style.width=S.W+'px';fireC.style.height=S.H+'px';const fx=fireC.getContext('2d'),img=fx.createImageData(cols,rows),px=img.data;
  let step=0,reached=0,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const nb=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]].map(([x,y])=>{const l=Math.hypot(x,y);return[x,y,1+.9*((x*wx+y*wy)/l),1/l]});
  $('#fState').textContent='האש מתקדמת מכיוון היער';$('#fStep').textContent='';
  function tick(){step++;const nxt=st.slice();let burning=0;
    for(let i=0;i<N;i++){if(st[i]!==1)continue;burning++;if(++tm[i]>5){nxt[i]=2;continue}const x=i%cols,y=(i/cols)|0;
      for(const[dx,dy,w,d]of nb){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=cols||Y>=rows)continue;const j=Y*cols+X;if(st[j])continue;let f=G.fuel[j];if(F.brk)f*=G.brk[j]===2?.12:G.brk[j]===1?.55:1;
        if(rnd()<.16*f*w*d*1.6){nxt[j]=1;tm[j]=0;if(G.home[j]&&!reached)reached=step}}}
    st.set(nxt);for(let i=0;i<N;i++){const p=i*4;if(st[i]===1){const fl=.75+.25*Math.sin(i*.7+step*.9);px[p]=255;px[p+1]=Math.round(90+90*fl*rnd());px[p+2]=20;px[p+3]=235}else if(st[i]===2){px[p]=26;px[p+1]=12;px[p+2]=6;px[p+3]=200}else px[p+3]=0}
    fx.putImageData(img,0,0);window.__F={step,reached,burning};
    $('#fStep').innerHTML=reached?`<span style="color:#FF6B2C">הגיעה לבתים בשלב <bdi class="num">${reached}</bdi></span>`:`שלב <bdi class="num">${step}</bdi>`;
    if(F.on&&burning&&step<600)F.raf=requestAnimationFrame(()=>setTimeout(tick,reduce?0:75));
    else if(!burning)$('#fState').textContent=reached?'סוף ההדמיה':'האש דעכה לפני הבתים בהדמיה הזו'}
  tick()}
function fireOn(v){F.on=v;$('#tFire').classList.toggle('on',v);$('#tFire').setAttribute('aria-pressed',v);$('#firebar').classList.toggle('on',v);
  if(v){$('#shBody').scrollTop=0;fit(true);fireRun()}else{cancelAnimationFrame(F.raf);fireC.getContext('2d').clearRect(0,0,fireC.width,fireC.height)}}
$('#tFire').onclick=()=>fireOn(!F.on);
$('#fNo').onclick=()=>{F.brk=false;$('#fNo').classList.add('on');$('#fYes').classList.remove('on');fireRun()};
$('#fYes').onclick=()=>{F.brk=true;$('#fYes').classList.add('on');$('#fNo').classList.remove('on');S.L.b=1;draw();fireRun()};
$('#tBands').onclick=()=>{S.L.b=S.L.b?0:1;$('#tBands').classList.toggle('on',!!S.L.b);$('#tBands').setAttribute('aria-pressed',!!S.L.b);draw()};
$('#tFit').onclick=()=>fit(true);

/* ================= MENU ================= */
const MENU=[['התוכנית שלי','map'],['תוכנית חדשה מתצלום','new'],['סרטונים','films'],['ביצוע עבודות','services'],['מכתבים לרשויות','letters'],['תיק היישוב','site'],['עקרונות ומקורות','principles'],['הסיפור של יערה','story'],['הגדרות','more']];
function menu(open){const m=$('#menu');if(open){m.innerHTML=`<div class="mt"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="x" id="mx" aria-label="סגירה">✕</button></div>
  <nav>${MENU.map(([t,k],i)=>`<a href="#" data-m="${k}" style="animation-delay:${.04*i}s">${esc(t)}</a>`).join('')}</nav>
  <p class="co">${esc(C.company.line)}<br>${esc(MAIL)}</p>`;
  $('#mx').onclick=()=>menu(false);$$('[data-m]').forEach(a=>a.onclick=e=>{e.preventDefault();const k=a.dataset.m;menu(false);if(k==='story')story();else if(k!=='map')toast('המסך הזה ייבנה בשלב הבא')});
  requestAnimationFrame(()=>m.classList.add('on'));setTimeout(()=>$('#mx').focus(),50)}else{m.classList.remove('on');$('#menuB').focus()}}
$('#menuB').onclick=()=>menu(true);
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#menu').classList.contains('on'))menu(false);else if(F.on)fireOn(false)}});

/* ================= STORY ================= */
function story(){const st=$('#story'),sp=C.splash;st.hidden=false;
  const slides=[
    `<div class="slide"><div class="bg" style="background-image:url(img/yaara.webp)"></div><div class="reveal"><div class="k">MODERN FOREST</div><h1>${esc(sp.name)}</h1><p>${esc(sp.motto)}</p><p style="font-size:15px">${esc(sp.sub)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/ops.webp);filter:saturate(.7) brightness(.6)"></div><div class="reveal"><div class="big">${esc(sp.stats[0][0])}<small>${esc(sp.stats[0][1])}</small></div><div class="stat2"><b>${esc(sp.stats[1][0])}</b><span>${esc(sp.stats[1][1])}</span></div><p class="src">${esc(sp.src)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/poster_film_yaara_he.webp);filter:blur(6px) brightness(.45)"></div><div class="reveal"><div class="k">איך זה עובד</div><h2>מתצלום אוויר<br>לתוכנית עבודה</h2>
      <div class="steps3"><div><i>1</i><span><b>מעלים תצלום של היישוב</b>מסמנים קנה מידה ישירות על המפה</span></div><div><i>2</i><span><b>יערה סורקת את השטח</b>רצועות החיץ, הברזים והפעולות נבנים מול העיניים</span></div><div><i>3</i><span><b>עובדים לפי סדר</b>מה קודם, כמה עולה, ומה המקור הרשמי לכל המלצה</span></div></div></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/poster_intro_he.webp)"></div><div class="reveal"><h2>בואו נראה<br>איך זה נראה</h2><p>תוכנית לדוגמה של יישוב גובל יער. בלי הרשמה.</p>
      <button class="cta" data-go="map">לתוכנית לדוגמה</button><button class="cta ghost" data-go="film">▶ סרט הפתיחה · <bdi class="num">1:40</bdi></button></div></div>`];
  st.innerHTML=`<div class="bars">${slides.map(()=>'<i><b></b></i>').join('')}</div><div class="top"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="skip" id="skip">דלג</button></div>${slides.join('')}<button class="tapzone prev" aria-label="הקודם"></button><button class="tapzone next" aria-label="הבא"></button>`;
  const ss=$$('#story .slide'),bars=$$('#story .bars i');let i=-1,tm;const DUR=[5500,6500,8000,0];
  const go=n=>{if(n<0)n=0;if(n>=ss.length){close();return}i=n;ss.forEach((s,j)=>s.classList.toggle('on',j===i));bars.forEach((b,j)=>{b.className=j<i?'done':j===i?'on':'';b.style.setProperty('--dur',(DUR[j]||1)+'ms')});
    clearTimeout(tm);if(DUR[i])tm=setTimeout(()=>go(i+1),DUR[i]);else bars[i].className='done'};
  const close=()=>{clearTimeout(tm);st.hidden=true;E.LS.set('mf2n_seen','1');start()};
  $('#skip').onclick=close;$('#story .prev').onclick=()=>go(i-1);$('#story .next').onclick=()=>go(i+1);
  let hx=null,held=0;st.onpointerdown=e=>{hx=e.clientX;held=performance.now();st.classList.add('paused');clearTimeout(tm)};
  st.onpointerup=e=>{st.classList.remove('paused');const dx=e.clientX-(hx??e.clientX);hx=null;if(Math.abs(dx)>50){go(dx>0?i+1:i-1);return}if(performance.now()-held>350&&DUR[i])tm=setTimeout(()=>go(i+1),1500)};
  st.querySelector('[data-go=map]').onclick=e=>{e.stopPropagation();close()};
  st.querySelector('[data-go=film]').onclick=e=>{e.stopPropagation();film()};
  go(0)}
function film(){const o=document.createElement('div');o.className='story';o.style.zIndex=80;o.style.display='flex';o.style.flexDirection='column';o.style.justifyContent='center';o.style.padding='20px';
  o.innerHTML=`<div class="top"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="x" aria-label="סגירה">✕</button></div><video src="media/intro_he.mp4" poster="img/poster_intro_he.webp" controls playsinline preload="none" style="width:100%;max-height:70vh;border-radius:18px;background:#000"></video>
  <a class="cta" href="${mailto('פנייה מהסרט "סרט הפתיחה" – Modern Forest')}">צור קשר</a>`;document.body.appendChild(o);o.querySelector('.x').onclick=()=>{o.querySelector('video').pause();o.remove()}}

/* ================= start ================= */
let started=false;
function start(){if(started)return;started=true;fit(false);reveal()}
E.loadDemo().then(()=>{world.style.width=S.W+'px';world.style.height=S.H+'px';S.reveal=0;head();body();fit(false);draw();setSnap('peek');sheet.style.transform=`translateY(100%)`;
  if(E.LS.get('mf2n_seen')&&!/story/.test(location.search))start();else story()}).catch(()=>toast('לא הצלחתי לטעון את הדוגמה'));
})();
