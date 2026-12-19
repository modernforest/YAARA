/* Modern Forest · יערה · new interface: cinematic chapters + plan told as a story */
(function(){
'use strict';
const E=window.ENG,S=E.S,C=window.YD.C,MAIL=C.company.email,P=C.pricingV2;
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=s=>esc(s).replace(/(\d[\d,.–\-\/]*\d(?:\s?₪)?|\d(?:\s?₪)?)/g,'<bdi class="num">$1</bdi>');
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(_){}};
const mailto=(subj,body='')=>`mailto:${MAIL}?subject=${encodeURIComponent(subj)}${body?'&body='+encodeURIComponent(body):''}`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const img=n=>`img/sc/${n}.webp`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};

const FILMS=[['media/intro_he.mp4','img/poster_intro_he.webp','סרט הפתיחה','1:40'],['media/film_yaara_he.mp4','img/poster_film_yaara_he.webp','הסרט של יערה','1:11'],['media/film_friend_he.mp4','img/poster_film_friend_he.webp','סרט החברה','1:12']];

/* ================= generic full-screen story ================= */
function story(slides,{auto=[],onClose,label='סיפור'}={}){const st=$('#story');st.hidden=false;st.setAttribute('role','dialog');st.setAttribute('aria-label',label);
  st.innerHTML=`<div class="bars">${slides.map(()=>'<i><b></b></i>').join('')}</div><div class="shd"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="skip" id="skip">${auto.length?'דלג':'סגירה ✕'}</button></div>${slides.join('')}<button class="tapzone prev" aria-label="הקודם"></button><button class="tapzone next" aria-label="הבא"></button>`;
  const ss=$$('.slide',st),bars=$$('.bars i',st);let i=-1,tm;
  const go=n=>{if(n<0)n=0;if(n>=ss.length){close();return}i=n;ss.forEach((s,j)=>{s.classList.toggle('on',j===i);s.setAttribute('aria-hidden',j!==i)});
    bars.forEach((b,j)=>{b.className=j<i?'done':j===i?(auto[j]?'on':'done'):'';b.style.setProperty('--dur',(auto[j]||1)+'ms')});
    clearTimeout(tm);if(auto[i])tm=setTimeout(()=>go(i+1),auto[i]);ss[i].dispatchEvent(new Event('enter'));vib(6)};
  const close=()=>{clearTimeout(tm);st.hidden=true;st.innerHTML='';onClose&&onClose()};
  $('#skip').onclick=close;$('.prev',st).onclick=()=>go(i-1);$('.next',st).onclick=()=>go(i+1);
  let hx=null,hy=0,held=0;st.onpointerdown=e=>{hx=e.clientX;hy=e.clientY;held=performance.now();st.classList.add('paused');clearTimeout(tm)};
  st.onpointerup=e=>{st.classList.remove('paused');if(hx==null)return;const dx=e.clientX-hx,dy=e.clientY-hy;hx=null;
    if(dy>120&&Math.abs(dx)<60){close();return}if(Math.abs(dx)>50){go(dx>0?i+1:i-1);return}if(performance.now()-held>350&&auto[i])tm=setTimeout(()=>go(i+1),1500)};
  st.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(i+1);if(e.key==='ArrowRight')go(i-1)};
  $$('[data-act]',st).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation()}));
  go(0);setTimeout(()=>$('#skip').focus(),50);return{go,close,st}}

/* ================= opening ================= */
function opening(){const sp=C.splash;
  return story([
    `<div class="slide"><div class="bg" style="background-image:url(img/yaara.webp)"></div><div class="reveal"><div class="k">MODERN FOREST</div><h1>${esc(sp.name)}</h1><p>${esc(sp.motto)}</p><p style="font-size:15px">${esc(sp.sub)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/ops.webp);filter:saturate(.7) brightness(.6)"></div><div class="reveal"><div class="big">${esc(sp.stats[0][0])}<small>${esc(sp.stats[0][1])}</small></div><div class="stat2"><b>${esc(sp.stats[1][0])}</b><span>${esc(sp.stats[1][1])}</span></div><p class="src">${esc(sp.src)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/poster_film_yaara_he.webp);filter:blur(6px) brightness(.45)"></div><div class="reveal"><div class="k">איך זה עובד</div><h2>מתצלום אוויר<br>לתוכנית עבודה</h2>
      <div class="steps3"><div><i>1</i><span><b>מעלים תצלום של היישוב</b>מסמנים קנה מידה ישירות על התצלום</span></div><div><i>2</i><span><b>יערה סורקת את השטח</b>רצועות החיץ, הברזים והפעולות</span></div><div><i>3</i><span><b>עובדים לפי סדר</b>מה קודם, כמה עולה, ומה המקור הרשמי לכל המלצה</span></div></div></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/poster_intro_he.webp)"></div><div class="reveal"><h2>בואו נראה<br>איך זה נראה</h2><p>תוכנית לדוגמה של יישוב גובל יער. בלי הרשמה.</p>
      <button class="cta" data-act="plan">לתוכנית לדוגמה</button><button class="cta ghost" data-act="film">▶ סרט הפתיחה · <bdi class="num">1:40</bdi></button></div></div>`
  ],{auto:[5500,6500,8000,0],label:'פתיחה',onClose:()=>E.LS.set('mf2n_seen','1')})}
document.addEventListener('click',e=>{const b=e.target.closest('#story [data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='plan'){$('#story').hidden=true;plan()}else if(a==='film')film(0);else if(a==='order')order();else if(a==='close'){$('#skip').click()}});

/* ================= the plan, told as a story ================= */
const DIRH={N:'מצפון',NE:'מצפון־מזרח',E:'ממזרח',SE:'מדרום־מזרח',S:'מדרום',SW:'מדרום־מערב',W:'ממערב',NW:'מצפון־מערב'};
const TTL={'קו בתים':'רצועה נקייה לאורך הבתים','פינוי עשבייה':'פינוי עשבייה יבשה','דילול':'דילול היער הצמוד','דרך היקפית':'דרך היקפית','מים':'ברזי כיבוי בהיקף'};
const BG={'קו בתים':'a_strip','פינוי עשבייה':'a_grass','דילול':'a_thin','דרך היקפית':'a_road','מים':'a_water'};
const doneKey='mf2n_done';let done=new Set(E.LS.json(doneKey,[]));
function plan(startAt=0){const a=S.ai;if(!a){toast('רגע, טוען…');return}const acts=a.actions||[],n=acts.length,sc=E.score()||0,ms=a.milestones||[];
  const ds=a.dangerSide||{};
  const slides=[
   `<div class="slide" data-k="cover"><div class="bg top" style="background-image:url(${img('p_cover')})"></div><div class="reveal"><div class="k">תוכנית לדוגמה · ${esc(S.town)}</div>
     <div class="giant" aria-label="מוכנות ${sc} מתוך 100"><span class="cnt" data-to="${sc}">0</span><small>מתוך <bdi class="num">100</bdi> · מוכנות לשריפת יער</small></div>
     <div class="meter" style="--w:${sc}%"><b></b></div>
     <div class="pills"><span class="hot">סיכון <bdi class="num">${esc(a.risk)}/10</bdi></span><span>ביומסה ${esc(a.biomass)}</span><span>${esc(a.species)}</span></div>
     <p class="txt">${esc(a.summary)}</p></div></div>`,
   `<div class="slide"><div class="bg top" style="background-image:url(${img('p_danger')})"></div><div class="reveal"><div class="k">מאיפה תגיע האש</div><h3 style="font-size:64px">${esc(DIRH[ds.dir]||'מכיוון היער')}</h3><p class="txt">${esc(ds.why||'')}</p><p class="txt">${esc(a.riskWhy)}</p></div></div>`,
   ...acts.map((x,i)=>{const c=E.cite(x);return `<div class="slide"><div class="bg top" style="background-image:url(${img(BG[x.type]||'a_thin')})"></div><div class="reveal">
     <div class="k">פעולה <bdi class="num">${i+1}</bdi> מתוך <bdi class="num">${n}</bdi>${x.type==='מים'?' · רשת המים':' · '+esc(x.priority)}</div>
     <div class="anum">${i+1}</div><h3>${esc(TTL[x.type]||x.type)}</h3><p class="txt">${num(x.text)}</p>
     <div class="pills">${x.type==='מים'?'<span class="hot">קשב מיוחד</span>':`<span class="hot">${esc(x.urgency||x.priority)}</span>`}${x.when&&!/לא ידוע/.test(x.when)?`<span>${esc(x.when)}</span>`:''}${x.owner&&!/לא ידוע/.test(x.owner)?`<span>${esc(x.owner)}</span>`:''}</div>
     ${c?`<p class="srcb"><b>מקור: ${esc(c.ref)}</b> · ״${esc(c.c.quote)}״</p>`:''}
     <div class="costrow"><div><small>עלות משוערת</small><b>${num(x.cost)}</b></div><button class="done2" data-done="${i}" aria-pressed="${done.has(i)}">${done.has(i)?'✓ בוצע':'סימון: בוצע'}</button></div></div></div>`}),
   waterSlide(a),
   `<div class="slide bare"><div class="reveal"><div class="k">הדמיה להמחשה</div><h3>החיץ לא עוצר את האש.<br>הוא מאט אותה.</h3>
     <div class="ba"><div class="no" style="background-image:url(${img('p_danger')})"><span>בלי חיץ: האש מגיעה רציפה עד הבתים</span></div><div class="yes" style="background-image:url(${img('h_break')})"><span>עם חיץ: האש מאטה, ויש זמן להשתלט עליה</span></div></div>
     <p class="txt">ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים. ככה כוחות הכיבוי מגיעים לאש קטנה יותר.</p></div></div>`,
   `<div class="slide"><div class="bg top" style="background-image:url(${img('h_plan')});height:44%"></div><div class="reveal"><div class="k">סדר הביצוע</div><h3>מהדחוף<br>לחשוב.</h3>
     <div class="ms">${ms.map((m,i)=>`<div><i>${i+1}</i><b>${esc(String(m.name).replace(/^שלב \d+\s*–\s*/,''))}</b><small>${esc((m.items||[]).filter(t=>!/רחבת כיבוי/.test(t)).join(' · ').replace(/^(.{110}).+$/,'$1…'))}${/מים/.test(m.name)?' · טבעת על דרך הביטחון':''} · ${num(m.cost)} · ${esc(m.time)}</small></div>`).join('')}</div></div></div>`,
   `<div class="slide"><div class="bg top" style="background-image:url(${img('p_next')})"></div><div class="reveal"><div class="k">הצעד הבא</div><h3>עלות כוללת משוערת</h3>
     <div class="anum" style="font-size:64px;margin-top:6px">${num(a.totalCost)}</div><p class="prog2" id="prog2"></p>
     <button class="cta" data-act="order">לתוכנית ליישוב שלכם · <bdi class="num">${esc(P.P.full)}</bdi></button>
     <a class="cta ghost" data-act="mf" href="${mailto('בקשה להצעת מחיר לביצוע – יערה')}" style="text-decoration:none">Modern Forest מבצעת · הצעת מחיר במייל</a></div></div>`];
  const s=story(slides,{label:'תוכנית לדוגמה'});
  const cov=$('[data-k=cover]',s.st);const count=()=>{const el=$('.cnt',cov),to=+el.dataset.to,t0=performance.now(),D=reduce?1:1500;(function f(t){const p=Math.min(1,(t-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)};
  cov.addEventListener('enter',count);count();
  const prog=()=>{const d=[...done].filter(i=>i<n).length;const p=$('#prog2');if(p)p.innerHTML=`סימנתם <bdi class="num">${d}</bdi> מתוך <bdi class="num">${n}</bdi> פעולות כבוצעו`};prog();
  $$('[data-done]',s.st).forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.done;done.has(i)?done.delete(i):done.add(i);E.LS.put(doneKey,[...done]);
    b.setAttribute('aria-pressed',done.has(i));b.textContent=done.has(i)?'✓ בוצע':'סימון: בוצע';vib(done.has(i)?[10,40,20]:8);prog()});
  if(startAt)s.go(startAt)}

function srcRef(id){const SRC=window.YD.SRC,c=SRC.cites.find(q=>q.id===id);if(!c)return '';const d=SRC.docs.find(x=>x.id===c.doc)||{};return `<p class="srcb"><b>מקור: ${esc(d.short||'')}, סעיף ${esc(c.section)}</b> · ״${esc(c.quote)}״</p>`}
function waterSlide(a){const w=a.water||{},wa=(a.actions||[]).find(x=>x.type==='מים')||{},ms=(a.milestones||[]).find(m=>/מים/.test(m.name))||{};
  const alt=(ms.items||[]).find(t=>/רחבת כיבוי/.test(t))||'';
  return `<div class="slide"><div class="bg top" style="background-image:url(${img('a_road')});height:40%"></div><div class="reveal"><div class="k">רשת המים · קשב מיוחד</div>
   <h3>טבעת מים<br>על דרך הביטחון</h3>
   <p class="txt">הדרישה: טבעת מים עם ברזי כיבוי לאורך דרך הביטחון. ברוב היישובים זה החלק היקר ביותר בתוכנית, ולכן הוא נבדק לחוד.</p>
   <div class="list wl">${w.summary?`<div>מה רואים היום: ${esc(w.summary)}</div>`:''}${(w.gaps||[]).map(g=>`<div>מה חסר: ${esc(g)}</div>`).join('')}${(w.recommendations||[]).map(g=>`<div>${esc(g)}</div>`).join('')}${wa.cost?`<div>עלות משוערת: ${num(wa.cost)}</div>`:''}</div>
   ${alt?`<div class="altbox"><b>אין תקציב לטבעת מלאה?</b><span>${esc(alt.replace(/^אם אין תקציב לרשת מים\s*–\s*/,''))}</span><small>פתרון חלופי, בכפוף לאישור הרשות המוסמכת. בתוכנית ליישוב שלכם הוא נפתח בדוח המלא.</small></div>`:''}
   <a class="advise" data-act="mf" href="${mailto('ייעוץ למיקום רחבת כיבוי / רשת מים – יערה','שם היישוב:\nמה צריך:\n')}"><b>צריכים עזרה בבחירת המקום?</b><span>נמצא איתכם מיקום שחוסך בעלויות ההקמה ועומד בדרישות כבאות והצלה. אם צריך, נפנה ונתאם בשבילכם גם מול ספק המים. המחיר נקבע לפי ההיקף.</span><em>כתבו לנו במייל ←</em></a>
   ${srcRef('il-principles-10c')}</div></div>`}

/* ================= order (fixed prices) ================= */
function order(){const V=P.V,row=(name,price,sub)=>`<a class="orow" href="${mailto('הזמנת '+name+' – יערה','שם היישוב או הכתובת:\n')}" data-act="o"><span><b>${esc(name)}</b><small>${esc(sub)}</small></span><em>${price}</em></a>`;
  story([`<div class="slide"><div class="bg top" style="background-image:url(${img('end')});height:46%"></div><div class="reveal"><div class="k">תוכנית ליישוב שלכם</div><h3>תשלום חד־פעמי.<br>בלי מנוי.</h3><p class="txt">${esc(V.intro)}</p>
    <div class="olist">${row('תקציר','<bdi class="num">'+esc(P.P.basic)+'</bdi>','רק מה שדחוף, לפי סדר עדיפות')}${row('דוח מלא','<bdi class="num">'+esc(P.P.full)+'</bdi>','כל התוכנית, מכתבים לרשויות ורישיון כריתה')}${row('דוח מומחה','<bdi class="num">'+esc(P.P.expert)+'</bdi>',V.vid)}${row('סיור שטח','הצעת מחיר','המייסד מגיע אליכם לשטח')}</div>
    <p class="src">${esc(V.big)}</p><button class="cta ghost" data-act="code">כבר שילמתם? הזינו את הקוד</button></div></div>`],{label:'הזמנה'})}
document.addEventListener('click',e=>{if(e.target.closest('#story [data-act=code]'))toast('הזנת קוד – בשלב הבא')});

/* ================= film player (never autoplays) ================= */
function film(k){const f=FILMS[k],o=document.createElement('div');o.className='player';o.setAttribute('role','dialog');o.setAttribute('aria-label',f[2]);
  const subj=`פנייה מהסרט "${f[2]}" – Modern Forest`;
  o.innerHTML=`<div class="ptop"><b>${esc(f[2])}</b><button class="x" aria-label="סגירה">✕</button></div><video src="${f[0]}" poster="${f[1]}" controls playsinline preload="none"></video>
   <div class="endc" hidden><h3>רוצים שזה לא יקרה אצלכם?</h3><a class="cta" href="${mailto(subj)}">צור קשר</a><button class="cta ghost" data-r>צפייה חוזרת</button></div>
   <a class="cta" href="${mailto(subj)}" style="margin-top:12px">צור קשר</a>`;document.body.appendChild(o);
  const v=$('video',o),end=$('.endc',o);v.addEventListener('ended',()=>end.hidden=false);$('[data-r]',o).onclick=()=>{end.hidden=true;v.currentTime=0;v.play()};
  const close=()=>{v.pause();o.remove()};$('.x',o).onclick=close;o.onkeydown=e=>{if(e.key==='Escape')close()};setTimeout(()=>$('.x',o).focus(),30)}

/* ================= home feed ================= */
function feed(){const sv=C.services.g[0][1];
  const CH=[
   ['h_plan','התוכנית לדוגמה','יישוב אחד.<br>תוכנית אחת.','מה עושים קודם, כמה זה עולה, ומה המקור הרשמי לכל המלצה.',`<button class="cta" data-f="plan">לצפייה בתוכנית</button>`],
   ['h_yours','היישוב שלכם','מתצלום אוויר<br>לתוכנית עבודה','מעלים תצלום של היישוב או של הבית, ומקבלים סדר עדיפויות, עלויות ומקורות.',`<button class="cta" data-f="order">להתחיל · מ־<bdi class="num">${esc(P.P.basic)}</bdi></button>`],
   ['h_break','קווי חיץ','החיץ לא עוצר<br>את האש','הוא מאט אותה, ונותן לכוחות הכיבוי זמן להשתלט עליה.',`<button class="cta ghost" data-f="fire">איך זה נראה</button>`],
   ['run','הסרטים','שלושה<br>סיפורים','',`<div class="films">${FILMS.map((f,i)=>`<button data-film="${i}" style="background-image:url(${f[1]})" aria-label="${esc(f[2])}, ${f[3]}"><i>▶</i><span>${esc(f[2])}<br><bdi class="num">${f[3]}</bdi></span></button>`).join('')}</div>`],
   ['h_crew','Modern Forest מבצעת','לא רק דוחות.<br>גם הביצוע.','',`<div class="list">${sv.slice(0,4).map(t=>`<div>${esc(t)}</div>`).join('')}</div><a class="cta" href="${mailto('בקשה להצעת מחיר לביצוע – יערה')}" style="text-decoration:none">לבקשת הצעת מחיר</a>`],
   ['h_letter','מכתבים לרשויות','המכתב לרשות,<br>מוכן לשליחה','מכתבים לרשויות ובקשה לרישיון כריתה נפתחים אחרי הזמנה ותשלום על הדוח המלא.',`<button class="cta ghost" data-f="order">איך מזמינים</button>`]];
  $('#feed').innerHTML=CH.map(([bg,k,h,p,x],i)=>`<section class="ch" id="ch${i}" aria-label="${esc(k)}"><div class="bg" style="background-image:url(${img(bg)})"></div><div class="reveal"><div class="k">${esc(k)}</div><h2>${h}</h2>${p?`<p>${esc(p)}</p>`:''}${x}</div></section>`).join('')+
   `<section class="ch end" id="ch${CH.length}" aria-label="Modern Forest"><div class="bg" style="background-image:url(${img('end')});height:62%"></div><div class="reveal"><img src="img/logo_dark.webp" alt="Modern Forest"><h2 style="font-size:52px">${esc(C.splash.motto)}</h2><p><a href="mailto:${MAIL}">${esc(MAIL)}</a></p><p class="co2">${esc(C.company.line)}<br><a href="${C.company.privacy}">פרטיות</a> · <a href="${C.company.terms}">תנאי שימוש</a></p></div></section>`;
  const secs=$$('.ch');$('#rail').innerHTML=secs.map(()=>'<i></i>').join('');const rail=$$('#rail i');
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');const j=secs.indexOf(en.target);rail.forEach((r,k)=>r.classList.toggle('on',k===j))}else en.target.classList.remove('in')}),{root:$('#feed'),threshold:.55});
  secs.forEach(s=>io.observe(s));
  $('#feed').addEventListener('click',e=>{const f=e.target.closest('[data-f]'),fm=e.target.closest('[data-film]');
    if(fm)film(+fm.dataset.film);if(!f)return;const a=f.dataset.f;if(a==='plan')plan();else if(a==='order')order();else if(a==='fire')plan(3+((S.ai&&S.ai.actions)||[]).length)})}

/* ================= menu (photo tiles) ================= */
const TILES=[['h_plan','התוכנית לדוגמה','מוכנות, פעולות, עלויות',()=>plan(),1],['h_yours','היישוב שלכם','מ־'+P.P.basic,()=>order()],['run','הסרטים','שלושה סיפורים',()=>go(3)],['h_crew','Modern Forest מבצעת','הצעת מחיר במייל',()=>go(4)],['h_letter','מכתבים לרשויות','אחרי הזמנת הדוח המלא',()=>go(5),0,1],['house','הסיפור של יערה','הפתיחה מההתחלה',()=>opening()],['end','צור קשר',MAIL,()=>{location.href=mailto('פנייה – יערה')},1]];
const go=i=>{const el=$('#ch'+i);el&&el.scrollIntoView({behavior:reduce?'auto':'smooth'})};
function menu(open){const m=$('#menu');if(!open){m.classList.remove('on');$('#menuB').focus();return}
  m.innerHTML=`<div class="mt"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="x" id="mx" aria-label="סגירה">✕</button></div>
  <div class="tiles">${TILES.map(([bg,t,s,,w,l],i)=>`<button class="tile${w?' wide':''}${l?' lock':''}" data-t="${i}" style="background-image:url(${img(bg)});animation-delay:${.05*i}s"><b>${esc(t)}<small>${esc(s)}</small></b></button>`).join('')}</div>
  <p class="co" style="margin-top:18px">${esc(C.company.line)}</p>`;
  $('#mx').onclick=()=>menu(false);$$('[data-t]',m).forEach(b=>b.onclick=()=>{menu(false);TILES[+b.dataset.t][3]()});
  requestAnimationFrame(()=>m.classList.add('on'));setTimeout(()=>$('#mx').focus(),50)}
$('#menuB').onclick=()=>menu(true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('on'))menu(false)});

/* ================= start ================= */
feed();
E.loadDemo().catch(()=>{});
if(!E.LS.get('mf2n_seen')||/story/.test(location.search))opening();
})();
