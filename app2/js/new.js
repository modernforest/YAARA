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
const PLAY=()=>E.LS.get('mf_play')==='1';
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};

const FILMS=[['media/intro_he.mp4','img/poster_intro_he.webp','איך הכל התחיל','1:40'],['media/film_yaara_he.mp4','img/poster_film_yaara_he.webp','הסרט של יערה','1:11'],['media/film_friend_he.mp4','img/poster_film_friend_he.webp','סרט החברה','1:12']];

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
  go(0);setTimeout(()=>$('#skip').focus(),50);return{go,close,st}}

/* ================= opening ================= */
function opening(){const sp=C.splash;
  return story([
    `<div class="slide"><div class="bg" style="background-image:url(img/yaara.webp)"></div><div class="reveal"><div class="k">MODERN FOREST</div><h1>${esc(sp.name)}</h1><p>${esc(sp.motto)}</p><p style="font-size:15px">${esc(sp.sub)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/ops.webp);filter:saturate(.7) brightness(.6)"></div><div class="reveal"><div class="big">${esc(sp.stats[0][0])}<small>${esc(sp.stats[0][1])}</small></div><div class="stat2"><b>${esc(sp.stats[1][0])}</b><span>${esc(sp.stats[1][1])}</span></div><p class="src">${esc(sp.src)}</p></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/sc/demo_air.webp);filter:brightness(.5)"></div><div class="reveal"><div class="k">איך זה עובד</div><h2>מתצלום אוויר<br>לתוכנית עבודה</h2>
      <div class="steps3"><div><i>1</i><span><b>מעלים תצלום של היישוב</b>מסמנים קנה מידה ישירות על התצלום</span></div><div><i>2</i><span><b>Modern Forest סורקת את השטח</b>רצועות החיץ, הברזים והפעולות</span></div><div><i>3</i><span><b>עובדים לפי סדר</b>מה קודם, כמה עולה, ומה המקור הרשמי לכל המלצה</span></div></div></div></div>`,
    `<div class="slide"><div class="bg" style="background-image:url(img/poster_intro_he.webp)"></div><div class="reveal"><h2>בואו נראה<br>איך זה נראה</h2><p>תוכנית לדוגמה של יישוב גובל יער. בלי הרשמה.</p>
      <button class="cta" data-act="plan">לתוכנית לדוגמה</button><button class="cta ghost" data-act="film">▶ איך הכל התחיל · <bdi class="num">1:40</bdi></button></div></div>`
  ],{auto:[5500,6500,8000,0],label:'פתיחה',onClose:()=>E.LS.set('mf2n_seen','1')})}
document.addEventListener('click',e=>{const b=e.target.closest('#story [data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='plan'){$('#story').hidden=true;showDemo()}else if(a==='film')film(0);else if(a==='order')order();else if(a==='close'){$('#skip').click()}else if(a==='pdf')UI.pdf(b);else if(a==='letters'){$('#skip').click();letters()}else if(a==='new'){$('#skip').click();newPlan()}else if(a==='redeem'){$('#skip').click();redeem()}});

/* ================= the plan, told as a story ================= */
const DIRH={N:'מצפון',NE:'מצפון־מזרח',E:'ממזרח',SE:'מדרום־מזרח',S:'מדרום',SW:'מדרום־מערב',W:'ממערב',NW:'מצפון־מערב'};
const TTL={'קו בתים':'רצועה נקייה לאורך הבתים','פינוי עשבייה':'פינוי עשבייה יבשה','דילול':'דילול היער הצמוד','דרך היקפית':'דרך היקפית','מים':'ברזי כיבוי בהיקף'};
const BG={'קו בתים':'a_strip2','פינוי עשבייה':'a_grass','דילול':'a_thin2','דרך היקפית':'a_road2','מים':'help1'};
let doneKey='mf2n_done';let done=new Set(E.LS.json(doneKey,[]));
const tierView=()=>S.demo?'full':E.tier()==='full'?'full':E.tier()==='basic'?'basic':'free';
let mapURL='';function mapShot(){try{const c=document.createElement('canvas');S.reveal=1;E.render(c,false);const k=Math.min(1,1100/Math.max(c.width,c.height)),o=document.createElement('canvas');o.width=c.width*k;o.height=c.height*k;o.getContext('2d').drawImage(c,0,0,o.width,o.height);mapURL=o.toDataURL('image/jpeg',.82)}catch(_){mapURL=''}return mapURL}
function plan(startAt=0){const a=S.ai;if(!a){toast('רגע, טוען…');return}const tv=tierView(),acts=a.actions||[],n=acts.length,sc=E.score()||0,ms=a.milestones||[],real=!S.demo;
  const ds=a.dangerSide||{};const shown=tv==='free'?acts.slice(0,1):acts;const mine=real?mapShot():'';
  const actSlide=(x,i)=>{const c=E.cite(x);return `<div class="slide"><div class="bg top" style="background-image:url(${img(BG[x.type]||'a_thin')})"></div><div class="reveal">
     <div class="k">פעולה <bdi class="num">${i+1}</bdi> מתוך <bdi class="num">${n}</bdi>${x.type==='מים'?' · רשת המים':' · '+esc(x.priority)}</div>
     <div class="anum">${i+1}</div><h3>${esc(TTL[x.type]||x.type)}</h3><p class="txt">${num(x.text)}</p>
     <div class="pills">${x.type==='מים'?'<span class="hot">קשב מיוחד</span>':`<span class="hot">${esc(x.urgency||x.priority)}</span>`}${x.when&&!/לא ידוע/.test(x.when)?`<span>${esc(x.when)}</span>`:''}${x.owner&&!/לא ידוע/.test(x.owner)?`<span>${esc(x.owner)}</span>`:''}</div>
     ${c?`<p class="srcb"><b>מקור: ${esc(c.ref)}</b> · ״${esc(c.c.quote)}״</p>`:''}
     <div class="costrow"><div><small>עלות משוערת</small><b>${num(x.cost)}</b></div><button class="done2" data-done="${i}" aria-pressed="${done.has(i)}">${done.has(i)?'✓ בוצע':'סימון: בוצע'}</button></div></div></div>`};
  const slides=[
   `<div class="slide" data-k="cover"><div class="bg top" style="background-image:url(${real&&mine?mine:img('p_cover')})"></div><div class="reveal"><div class="k">${real?'התוכנית של':'תוכנית לדוגמה ·'} ${esc(S.town||'היישוב שלכם')}${real&&S.date?' · '+esc(S.date):''}</div>
     <div class="giant" aria-label="מוכנות ${sc} מתוך 100"><span class="cnt" data-to="${sc}">0</span><small>מתוך <bdi class="num">100</bdi> · מוכנות לשריפת יער</small></div>
     <div class="meter" style="--w:${sc}%"><b></b></div>
     <div class="pills"><span class="hot">סיכון <bdi class="num">${esc(a.risk)}/10</bdi></span>${a.biomass?`<span>ביומסה ${esc(a.biomass)}</span>`:''}${a.species?`<span>${esc(a.species)}</span>`:''}</div>
     <p class="txt">${esc(a.summary)}</p></div></div>`,
   ...(real&&mine?[`<div class="slide mapslide"><div class="bg full" style="background-image:url(${mine})"></div><div class="reveal"><div class="k">המפה של ${esc(S.town||'היישוב')}</div><h3>הרצועות והברזים<br>על התצלום שלכם</h3>
     <div class="legend"><span><i style="background:#FF6B2C"></i>רצועה פנימית, עד <bdi class="num">26</bdi> מ׳</span><span><i style="background:#78461e"></i>דרך היקפית</span><span><i style="background:#FFBE50"></i>רצועה חיצונית, עד <bdi class="num">76</bdi> מ׳</span><span><i style="background:#2f7bf5;border-radius:50%"></i>ברז כיבוי, כל <bdi class="num">80</bdi> מ׳</span></div></div></div>`]:[]),
   `<div class="slide"><div class="bg top" style="background-image:url(${img('p_danger2')})"></div><div class="reveal"><div class="k">מאיפה תגיע האש</div><h3 style="font-size:64px">${esc(DIRH[ds.dir]||'מכיוון היער')}</h3><p class="txt">${esc(ds.why||'')}</p><p class="txt">${esc(a.riskWhy)}</p></div></div>`,
   ...shown.map(actSlide),
   ...(tv==='free'?[`<div class="slide"><div class="bg top" style="background-image:url(${img('h_plan2')});filter:blur(3px) brightness(.7)"></div><div class="reveal"><div class="k">עוד <bdi class="num">${n-shown.length}</bdi> פעולות מחכות</div><h3>התוכנית המלאה<br>כבר מוכנה</h3>
     <p class="txt">כל הפעולות לפי סדר, העלויות, אבני הדרך, רשת המים והמקור הרשמי לכל המלצה. נפתח אחרי הזמנה ותשלום.</p>
     <button class="cta" data-act="order">לבחירת הדוח · מ־<bdi class="num">${esc(P.P.basic)}</bdi></button><button class="cta ghost" data-act="redeem">כבר שילמתם? הזינו את הקוד</button></div></div>`]:[
   waterSlide(a,tv),
   `<div class="slide"><div class="bg top" style="background-image:url(${img('sim_bg')});height:46%"></div><div class="reveal"><div class="k">הדמיה להמחשה</div><h3>החיץ לא עוצר את האש.<br>הוא מאט אותה.</h3>
     <div class="ba"><div class="no" style="background-image:url(${img('sim_no')})"><span>בלי חיץ: האש מגיעה רציפה עד הבתים</span></div><div class="yes" style="background-image:url(${img('sim_yes')})"><span>עם חיץ: האש מאטה, ויש זמן להשתלט עליה</span></div></div>
     <p class="txt">ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים. ככה כוחות הכיבוי מגיעים לאש קטנה יותר.</p></div></div>`,
   `<div class="slide"><div class="bg top" style="background-image:url(${img('h_plan2')});height:52%"></div><div class="reveal"><div class="k">סדר הביצוע</div><h3>מהדחוף<br>לחשוב.</h3>
     <div class="ms">${ms.map((m,i)=>`<div><i>${i+1}</i><b>${esc(String(m.name).replace(/^שלב \d+\s*–\s*/,''))}</b><small>${esc((m.items||[]).filter(t=>!/רחבת כיבוי/.test(t)).join(' · ').replace(/^(.{110}).+$/,'$1…'))}${/מים/.test(m.name)?' · טבעת על דרך הביטחון':''} · ${num(m.cost)} · ${esc(m.time)}</small></div>`).join('')}</div></div></div>`]),
   `<div class="slide"><div class="bg top" style="background-image:url(${img('p_next2')})"></div><div class="reveal"><div class="k">הצעד הבא</div><h3>עלות כוללת משוערת</h3>
     <div class="anum" style="font-size:64px;margin-top:6px">${tv==='free'?'<span style="filter:blur(9px)">000,000–000,000 ₪</span>':num(a.totalCost)}</div><p class="prog2" id="prog2"></p>
     ${real?(tv==='full'?`<div class="two"><button class="cta" data-act="pdf">דוח PDF</button><button class="cta ghost" data-act="letters">מכתבים לרשויות</button></div>`:`<button class="cta" data-act="order">לתוכנית המלאה · <bdi class="num">${esc(P.P.full)}</bdi></button>`)
       :`<button class="cta" data-act="new">לתוכנית ליישוב שלכם</button><button class="cta ghost" data-act="pdf">דוח PDF לדוגמה</button>`}
     <a class="cta ghost" data-act="mf" href="${mailto('בקשה להצעת מחיר לביצוע – יערה'+(real&&S.town?' – '+S.town:''))}" style="text-decoration:none">Modern Forest מבצעת · הצעת מחיר במייל</a></div></div>`];
  const s=story(slides,{label:real?'התוכנית שלכם':'תוכנית לדוגמה'});
  const cov=$('[data-k=cover]',s.st);const count=()=>{const el=$('.cnt',cov),to=+el.dataset.to,t0=performance.now(),D=reduce?1:1500;(function f(t){const p=Math.min(1,(t-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)};
  cov.addEventListener('enter',count);count();
  const prog=()=>{const d=[...done].filter(i=>i<n).length;const p=$('#prog2');if(p&&tv!=='free')p.innerHTML=`סימנתם <bdi class="num">${d}</bdi> מתוך <bdi class="num">${n}</bdi> פעולות כבוצעו`};prog();
  $$('[data-done]',s.st).forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.done;done.has(i)?done.delete(i):done.add(i);E.LS.put(doneKey,[...done]);
    b.setAttribute('aria-pressed',done.has(i));b.textContent=done.has(i)?'✓ בוצע':'סימון: בוצע';vib(done.has(i)?[10,40,20]:8);prog()});
  if(startAt)s.go(startAt)}
function showDemo(at){E.loadDemo().then(()=>{done=new Set(E.LS.json(doneKey='mf2n_done',[]));plan(at)}).catch(()=>toast('לא הצלחתי לטעון את הדוגמה'))}
function showMine(){E.loadPlan().then(ok=>{if(!ok){toast('לא נמצאה תוכנית שמורה');return}done=new Set(E.LS.json(doneKey='mf2n_done_mine',[]));plan()})}

function srcRef(id){const SRC=window.YD.SRC,c=SRC.cites.find(q=>q.id===id);if(!c)return '';const d=SRC.docs.find(x=>x.id===c.doc)||{};return `<p class="srcb"><b>מקור: ${esc(d.short||'')}, סעיף ${esc(c.section)}</b> · ״${esc(c.quote)}״</p>`}
function waterSlide(a,tv='full'){const w=a.water||{},wa=(a.actions||[]).find(x=>x.type==='מים')||{},ms=(a.milestones||[]).find(m=>/מים/.test(m.name))||{};
  const alt=tv==='full'?((ms.items||[]).find(t=>/רחבת כיבוי/.test(t))||''):'';
  return `<div class="slide"><div class="bg top" style="background-image:url(${img('sprinkler')});height:46%"></div><div class="reveal"><div class="k">רשת המים · קשב מיוחד</div>
   <h3>טבעת מים<br>על דרך הביטחון</h3>
   <p class="txt">הדרישה: טבעת מים עם ברזי כיבוי לאורך דרך הביטחון. ברוב היישובים זה החלק היקר ביותר בתוכנית, ולכן הוא נבדק לחוד.</p>
   <div class="list wl">${w.summary?`<div>מה רואים היום: ${esc(w.summary)}</div>`:''}${(w.gaps||[]).map(g=>`<div>מה חסר: ${esc(g)}</div>`).join('')}${(w.recommendations||[]).map(g=>`<div>${esc(g)}</div>`).join('')}${wa.cost?`<div>עלות משוערת: ${num(wa.cost)}</div>`:''}</div>
   ${srcRef('il-principles-10c')}</div></div>`+
  `<div class="slide"><div class="bg top" style="background-image:url(${img('help2')});height:58%"></div><div class="reveal"><div class="k">רשת המים · פתרונות</div>
   <h3>אין תקציב<br>לטבעת מלאה?</h3>
   <p class="txt big2">${alt?esc(alt.replace(/^אם אין תקציב לרשת מים\s*–\s*/,'')):'יש פתרון חלופי מקובל: רחבת כיבוי. בתוכנית ליישוב שלכם הוא נפתח בדוח המלא.'}</p>
   <p class="fine2">פתרון חלופי, בכפוף לאישור הרשות המוסמכת.</p>
   <p class="txt big2"><b>צריכים עזרה בבחירת המקום?</b> נמצא איתכם מיקום שחוסך בעלויות ההקמה ועומד בדרישות כבאות והצלה. אם צריך, נפנה ונתאם בשבילכם גם מול ספק המים. המחיר נקבע לפי ההיקף.</p>
   <a class="cta" data-act="mf" href="${mailto('ייעוץ למיקום רחבת כיבוי / רשת מים – יערה','שם היישוב:\nמה צריך:\n')}" style="text-decoration:none">כתבו לנו במייל</a></div></div>`}

/* ================= order (fixed prices) ================= */
function order(){if(PLAY())return redeem();const V=P.V,row=(name,price,sub,bg)=>`<a class="live orow2" href="${mailto('הזמנת '+name+' – יערה','שם היישוב או הכתובת:\n')}"><span class="lbg" style="background-image:url(${img(bg)})"></span><span class="ltx"><b>${esc(name)}</b><small>${esc(sub)}</small></span><i class="pr">${price}</i></a>`;
  $('#story').hidden=true;
  const o=scene(`<div class="k">דוח ליישוב שלכם</div><h2>תשלום חד־פעמי<br>לדו״ח.</h2><p class="txt">${esc(V.intro)}</p>
    ${row('תקציר','<bdi class="num">'+esc(P.P.basic)+'</bdi>','רק מה שדחוף, לפי סדר עדיפות','a_strip2')}${row('דוח מלא','<bdi class="num">'+esc(P.P.full)+'</bdi>','כל התוכנית, מכתבים לרשויות ורישיון כריתה','h_plan2')}${row('דוח מומחה','<bdi class="num">'+esc(P.P.expert)+'</bdi>',V.vid,'help2')}${row('סיור שטח','הצעת מחיר','המייסד מגיע אליכם לשטח','h_crew')}
    <p class="fine">${esc(V.big)}</p><button class="cta ghost" data-r>כבר שילמתם? הזינו את הקוד</button>`,{bg:'prices',label:'מחירים',cls:'vivid'});
  q('[data-r]',o).onclick=()=>redeem()}
const SVBG=['a_strip2','help2','h_plan2','a_road2','h_crew','help1','fire_crew'];
function services(){if(window.MFV3){$('#story').hidden=true;return MFV3.openServices()}const g=C.services.g;$('#story').hidden=true;
  story(g.map(([t,li],i)=>`<div class="slide"><div class="bg top" style="background-image:url(${img(SVBG[i]||'h_crew')});height:${li.length>7?40:50}%"></div><div class="reveal"><div class="k">Modern Forest · <bdi class="num">${i+1}</bdi>/<bdi class="num">${g.length}</bdi></div><h3 style="font-size:46px">${esc(t)}</h3>
    <div class="list svl">${li.map(x=>`<div>${esc(x)}</div>`).join('')}</div>${i===g.length-1?`<a class="cta" data-act="mf" href="${mailto('בקשה להצעת מחיר – Modern Forest')}" style="text-decoration:none">לבקשת הצעת מחיר</a>`:''}</div></div>`),{label:'השירותים'})}

/* ================= film player (never autoplays) ================= */
function film(k){const f=FILMS[k],o=document.createElement('div');o.className='player';o.setAttribute('role','dialog');o.setAttribute('aria-label',f[2]);
  const subj=`פנייה מהסרט "${f[2]}" – Modern Forest`;
  o.innerHTML=`<div class="ptop"><b>${esc(f[2])}</b><button class="x" aria-label="סגירה">✕</button></div><video src="${f[0]}" poster="${f[1]}" controls playsinline preload="none"></video>
   <div class="endc" hidden><h3>רוצים שזה לא יקרה אצלכם?</h3><a class="cta" href="${mailto(subj)}">צור קשר</a><button class="cta ghost" data-r>צפייה חוזרת</button><button class="cta ghost" data-back>חזרה לאפליקציה</button></div>
   <a class="cta" href="${mailto(subj)}" style="margin-top:12px">צור קשר</a>`;document.body.appendChild(o);
  const v=$('video',o),end=$('.endc',o);v.addEventListener('ended',()=>end.hidden=false);$('[data-r]',o).onclick=()=>{end.hidden=true;v.currentTime=0;v.play()};
  const close=()=>{v.pause();o.remove()};$('.x',o).onclick=close;$('[data-back]',o).onclick=close;o.onkeydown=e=>{if(e.key==='Escape')close()};setTimeout(()=>$('.x',o).focus(),30)}

/* ================= home feed ================= */
function feed(){const sv=C.services.g[0][1];
  const CH=[
   ['h_plan2','התוכנית לדוגמה','יישוב אחד.<br>תוכנית אחת.','מה עושים קודם, כמה זה עולה, ומה המקור הרשמי לכל המלצה.',`<button class="cta" data-f="plan">לצפייה בתוכנית</button>`],
   ['h_yours','היישוב שלכם','מתצלום אוויר<br>לתוכנית עבודה',{h:'מעלים תצלום של היישוב או של הבית, ומקבלים <b class="em">תוכנית הגנה ליישוב לפי סדר העדיפויות</b>, עם עלויות ומקורות.'},`<button class="cta" data-f="new">להתחיל · תצלום אוויר</button><button class="cta ghost" data-f="order">מחירים · מ־<bdi class="num">${esc(P.P.basic)}</bdi></button>`],
   ['h_break','קווי חיץ','החיץ לא עוצר<br>את האש','הוא מאט אותה, ונותן לכוחות הכיבוי זמן להשתלט עליה.',`<button class="cta ghost" data-f="fire">איך זה נראה</button>`],
   ['run','הסרטים','שלושה<br>סיפורים','',`<div class="films">${FILMS.map((f,i)=>`<button data-film="${i}" style="background-image:url(${f[1]})" aria-label="${esc(f[2])}, ${f[3]}"><i>▶</i><span>${esc(f[2])}<br><bdi class="num">${f[3]}</bdi></span></button>`).join('')}</div>`],
   ['h_crew','Modern Forest מבצעת','לא רק דוחות.<br>גם הביצוע.','',`<div class="list">${[sv[0],sv[3],C.services.g[1][1][0],C.services.g[1][1][1].replace(/:.*/,'')].map(t=>`<div>${esc(t)}</div>`).join('')}</div><button class="cta" data-f="services">כל השירותים</button><a class="cta ghost" href="${mailto('בקשה להצעת מחיר לביצוע – יערה')}" style="text-decoration:none">לבקשת הצעת מחיר</a>`],
   ['h_letter','מכתבים לרשויות','המכתב לרשות,<br>מוכן לשליחה','מכתבים לרשויות ובקשה לרישיון כריתה נפתחים אחרי הזמנה ותשלום על הדוח המלא.',`<button class="cta ghost" data-f="letters">לרשימת המכתבים</button>`]];
  $('#feed').innerHTML=CH.map(([bg,k,h,p,x],i)=>`<section class="ch" id="ch${i}" aria-label="${esc(k)}"><div class="bg" style="background-image:url(${img(bg)})"></div><div class="reveal"><div class="k">${esc(k)}</div><h2>${h}</h2>${p?`<p>${typeof p==='object'?p.h:esc(p)}</p>`:''}${x}</div></section>`).join('')+
   `<section class="ch end" id="ch${CH.length}" aria-label="Modern Forest"><div class="bg" style="background-image:url(${img('end')});height:62%"></div><div class="reveal"><img src="img/logo_dark.webp" alt="Modern Forest"><h2 style="font-size:52px">${esc(C.splash.motto)}</h2><p><a href="mailto:${MAIL}">${esc(MAIL)}</a></p><p class="co2">${esc(C.company.line)}<br><a href="${C.company.privacy}">פרטיות</a> · <a href="${C.company.terms}">תנאי שימוש</a></p></div></section>`;
  const secs=$$('.ch');$('#rail').innerHTML=secs.map(()=>'<i></i>').join('');const rail=$$('#rail i');
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');const j=secs.indexOf(en.target);rail.forEach((r,k)=>r.classList.toggle('on',k===j))}else en.target.classList.remove('in')}),{root:$('#feed'),threshold:.55});
  secs.forEach(s=>io.observe(s));
  $('#feed').addEventListener('click',e=>{const f=e.target.closest('[data-f]'),fm=e.target.closest('[data-film]');
    if(fm)film(+fm.dataset.film);if(!f)return;const a=f.dataset.f;if(a==='plan')showDemo();else if(a==='order')order();else if(a==='new')newPlan();else if(a==='services')services();else if(a==='letters')letters();else if(a==='mine')E.hasPlan().then(h=>h?showMine():toast('לא נמצאה תוכנית שמורה'));else if(a==='fire')showDemo(4+((S.ai&&S.ai.actions)||[]).length)})}

/* ================= menu (photo tiles) ================= */
const TILES=[['h_plan2','התוכנית לדוגמה','מוכנות, פעולות, עלויות',()=>showDemo(),1],['h_yours','תוכנית ליישוב שלכם','מתצלום אוויר',()=>newPlan()],['prices','מחירים','מ־'+P.P.basic,()=>order()],['run','הסרטים','שלושה סיפורים',()=>go(3)],['h_crew','Modern Forest מבצעת','כל השירותים',()=>services()],['h_letter','מכתבים לרשויות','ורישיון כריתה',()=>letters(),0,1],['p_danger','כבר שילמתם?','הזנת הקוד מהמייל',()=>redeem()],['house','הסיפור של יערה','הפתיחה מההתחלה',()=>opening(),1],['end','צור קשר',MAIL,()=>{location.href=mailto('פנייה – יערה')},1]];
const go=i=>{const el=$('#ch'+i);el&&el.scrollIntoView({behavior:reduce?'auto':'smooth'})};
function menu(open){const m=$('#menu');if(!open){m.classList.remove('on');$('#menuB').focus();return}
  m.innerHTML=`<div class="mt"><img src="img/logo_dark.webp" alt="Modern Forest"><button class="x" id="mx" aria-label="סגירה">✕</button></div>
  <div class="tiles">${TILES.map(([bg,t,s,,w,l],i)=>`<button class="tile${w?' wide':''}${l&&!full()?' lock':''}" data-t="${i}" style="background-image:url(${img(bg)});animation-delay:${.05*i}s"><b>${esc(t)}<small>${esc(s)}</small></b></button>`).join('')}</div>
  <p class="co" style="margin-top:18px">${esc(C.company.line)}</p>`;
  $('#mx').onclick=()=>menu(false);$$('[data-t]',m).forEach(b=>b.onclick=()=>{menu(false);TILES[+b.dataset.t][3]()});
  requestAnimationFrame(()=>m.classList.add('on'));setTimeout(()=>$('#mx').focus(),50)}
$('#menuB').onclick=()=>menu(true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('on'))menu(false)});

/* ================= scenes: full-screen living screens for everything the user fills in ================= */
function scene(html,{bg='h_plan',bgURL='',label='',cls=''}={}){const o=document.createElement('div');o.className='scene '+cls;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',label);
  o.innerHTML=`<div class="sbg" style="background-image:url(${bgURL||img(bg)})"></div><div class="sfade"></div><div class="shd2"><button class="glassb" data-x aria-label="סגירה">✕</button><span>${esc(label)}</span></div><div class="sbody">${html}</div>`;
  document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));const close=()=>{o.classList.remove('on');setTimeout(()=>o.remove(),reduce?0:280)};o.close=close;
  $('[data-x]',o).onclick=close;o.addEventListener('keydown',e=>{if(e.key==='Escape')close()});setTimeout(()=>$('[data-x]',o).focus(),60);return o}
const closeScenes=()=>$$('.scene').forEach(s=>s.close());
const q=(s,r)=>r.querySelector(s);
/* a living input tile: a moving photo you tap to fill; once filled it shows your own picture */
const live=(id,bg,title,sub,{accept='image/*',cap=false,multi=false,big=false}={})=>`<label class="live${big?' big':''}" for="${id}" id="${id}L"><span class="lbg" style="background-image:url(${img(bg)})"></span><span class="scan"></span><span class="ltx"><b>${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:''}<em>＋</em></span><input class="hf" type="file" id="${id}" accept="${accept}"${cap?' capture="environment"':''}${multi?' multiple':''}></label>`;
const filled=(el,url)=>{const b=q('.lbg',el);b.style.backgroundImage=`url(${url})`;el.classList.add('has');q('em',el).textContent='✓'};
const fileURL=f=>URL.createObjectURL(f);
const fld=(id,label,v='',attrs='')=>`<label class="fl"><span>${esc(label)}</span><input id="${id}" value="${esc(v)}" ${attrs}></label>`;

/* ---------- access code (only before a real analysis) ---------- */
function needCode(fn){if(E.code()||(window.V3A&&V3A.free()))return fn();gate(fn)}
function gate(then){const g=C.accessGate;const o=scene(`<div class="k">קוד גישה</div><h2>${esc(g.t)}</h2><p class="txt">${esc(g.s)}</p>
  ${fld('gC','קוד גישה','','class="ltr" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" placeholder="'+esc(g.ph)+'"')}<p class="err" id="gE" role="alert"></p>
  <button class="cta" id="gOk">${esc(g.ok)}</button>${PLAY()?'':`<a class="cta ghost" href="${mailto('רכישת גישה ליערה',g.msg)}">${esc(g.buy)}</a>`}`,{bg:'h_yours',label:'קוד גישה'});
  const go=async()=>{const c=q('#gC',o).value.trim(),er=q('#gE',o),b=q('#gOk',o);if(!c){er.textContent=g.bad;return}b.disabled=true;b.textContent=g.chk;
    try{const r=await E.checkCode(c);if(r.ok){E.setCode(c);o.close();toast('הקוד התקבל. אפשר להתחיל');vib([10,40,10]);then&&then()}else er.textContent=r.status>=500?g.net:g.bad}catch(_){er.textContent=g.net}b.disabled=false;b.textContent=g.ok};
  q('#gOk',o).onclick=go;q('#gC',o).onkeydown=e=>{if(e.key==='Enter')go()}}
E.onGate=()=>{toast('קוד הגישה לא בתוקף. הזינו קוד חדש');setTimeout(()=>gate(),400)};

/* ---------- paid already: redeem the code from the email ---------- */
function redeem(){const V=P.V;const o=scene(`<div class="k">כבר שילמתם?</div><h2>${esc(V.paid)}</h2><p class="txt">את הקוד שלחנו לכם במייל, אחרי התשלום.</p>
  ${fld('rM',V.f_mail,E.LS.get('mf_mail')||'','class="ltr" type="email" autocomplete="email"')}${fld('rC',V.codeph,'','class="ltr" autocapitalize="characters" placeholder="XXXX-XXXX"')}
  <p class="err" id="rE" role="alert"></p><button class="cta" id="rOk">${esc(V.codebtn)}</button>`,{bg:'h_yours',label:'הזנת קוד'});
  q('#rOk',o).onclick=async()=>{const t=await E.redeem(q('#rM',o).value,q('#rC',o).value);if(!t){q('#rE',o).textContent=V.badcode;vib([30,40,30]);return}o.close();vib([10,40,10]);
    if(t==='expert'||t==='visit')scene(`<div class="k">התשלום התקבל</div><h2>${esc(V.okh)}</h2><p class="txt">${esc(V.okl)}</p><a class="cta" href="https://wa.me/${esc(String(window.YD.WA||'').replace(/\D/g,''))}" target="_blank" rel="noopener">${esc(V.wa)}</a>`,{bg:'h_crew',label:'תודה'});
    else{toast(t==='full'?'התוכנית המלאה נפתחה':'התקציר נפתח');mineChapter()}}}

/* ---------- a new plan from your own aerial photo ---------- */
function newPlan(){const m=C.mfx;$('#story').hidden=true;if(window.V3A&&V3A.needChoice())return V3A.choose(k=>k==='letter'?letters():newPlan());
  const o=scene(`<div class="k">שלב <bdi class="num">1</bdi> מתוך <bdi class="num">3</bdi></div><h2>תצלום אוויר<br>של היישוב</h2>
   <p class="txt">צילום מלמעלה שבו רואים את כל הבתים ואת היער שסביבם. צילום מסך מ־Google Earth או מאתר המועצה מספיק.</p>
   ${live('f1','h_plan','בחרו תצלום מהגלריה','JPG או PNG',{big:true})}
   <div class="two tall">${live('f2','phone','צילום עכשיו','מהמצלמה',{cap:true})}<button class="live" data-demo><span class="lbg" style="background-image:url(${img('demo_air')})"></span><span class="ltx"><b>קודם לראות דוגמה</b><small>תוכנית ליישוב הדגמה</small><em>▶</em></span></button></div>
   ${fld('wTown',m.town,S.town&&!S.demo?S.town:'','autocomplete="address-level2"')}
   <label class="fl"><span>${esc(m.src_lbl)}</span><select id="wSrc">${m.opts.map((x,k)=>`<option value="${k===4?'ge':k}">${esc(x)}</option>`).join('')}</select></label>
   <p class="fine">${esc(m.rights.replace(/[«»\u2066\u2069]/g,''))}</p><p class="err" id="wErr" role="alert"></p>`,{bg:'h_yours',label:'תוכנית חדשה',cls:'vivid'});
  q('[data-demo]',o).onclick=()=>{o.close();showDemo()};
  const take=f=>{if(!f)return;if(!/^image\//.test(f.type)){q('#wErr',o).textContent='צריך קובץ תמונה';return}filled(q('#f1L',o),fileURL(f));(async()=>{
    try{await E.loadImage(f);S.town=q('#wTown',o).value.trim();S.src=q('#wSrc',o).value;o.close();scaleScene()}catch(_){q('#wErr',o).textContent='לא הצלחתי לפתוח את התמונה. נסו קובץ אחר.'}})()};
  ['f1','f2'].forEach(id=>q('#'+id,o).onchange=e=>take(e.target.files[0]));
  const d=q('#f1L',o);['dragover','dragenter'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.remove('over')}));d.addEventListener('drop',e=>take(e.dataTransfer.files[0]))}
function canvasPt(cv,e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*S.W/r.width,(e.clientY-r.top)*S.H/r.height]}
const photoURL=()=>{try{const c=document.createElement('canvas');E.render(c,false,{stage:'scale'});return c.toDataURL('image/jpeg',.6)}catch(_){return ''}};
function scaleScene(){const m=C.mfx;const o=scene(`<div class="k">שלב <bdi class="num">2</bdi> מתוך <bdi class="num">3</bdi> · קנה מידה</div><h2 style="font-size:46px">שתי נקודות<br>ומרחק אחד</h2><p class="txt" id="scMsg">${esc(m.look)}</p>
   <div class="stage2" id="stg"><canvas id="cv" aria-label="התצלום. געו בשתי נקודות שהמרחק ביניהן ידוע"></canvas><span class="scan"></span><div class="hint2" id="hint">געו בנקודה א׳</div></div>
   ${fld('scD','המרחק בין א׳ לב׳ (מטרים)',S.dist||'','type="number" inputmode="decimal" min="1" placeholder="100"')}<p class="fine">${esc(m.rings)}</p>
   <div class="two"><button class="cta ghost" id="scR">נקודות מחדש</button><button class="cta" id="scOk" disabled>נכון, המשך</button></div>`,{bgURL:photoURL(),label:'קנה מידה',cls:'mine'});
  const cv=q('#cv',o),stg=q('#stg',o),D=q('#scD',o);let drag=-1;
  const draw=()=>{E.render(cv,false,{stage:'scale'});q('#scOk',o).disabled=!(S.sp.length===2&&+D.value>0);const h=q('#hint',o);h.textContent=S.sp.length===0?'געו בנקודה א׳':S.sp.length===1?'עכשיו בנקודה ב׳':'אפשר לגרור נקודה לתיקון';h.style.opacity=S.sp.length===2?.75:1};
  cv.onpointerdown=e=>{const p=canvasPt(cv,e),k=S.W/cv.clientWidth;drag=S.sp.findIndex(x=>Math.hypot(x[0]-p[0],x[1]-p[1])<28*k);if(drag<0&&S.sp.length<2){S.sp.push(p);drag=S.sp.length-1;vib(8)}S.loupe=p;cv.setPointerCapture(e.pointerId);draw()};
  cv.onpointermove=e=>{if(drag<0)return;const p=canvasPt(cv,e);S.sp[drag]=p;S.loupe=p;draw()};
  cv.onpointerup=()=>{drag=-1;S.loupe=null;S.dist=+D.value||S.dist;E.setScale();draw()};
  D.oninput=()=>{S.dist=+D.value;E.setScale();draw()};q('#scR',o).onclick=()=>{S.sp=[];draw()};
  q('#scOk',o).onclick=()=>{S.dist=+D.value;E.setScale();o.close();detailsScene()};draw();
  if(!S.sp.length&&E.code()){stg.classList.add('busy');q('#scMsg',o).textContent=m.sc_busy;E.autoScale().then(d=>{stg.classList.remove('busy');if(!o.isConnected)return;
    if(d){D.value=d;q('#scMsg',o).textContent=m.sc_msg.replace('{m}',d)+(S._axEst?' '+m.sc_est:'')+' '+m.sc_q}else q('#scMsg',o).textContent=S._axErr?m.err:m.none;draw()})}
  else if(!S.sp.length)q('#scMsg',o).textContent=m.none}
function detailsScene(){const f=S.field||(S.field={}),sp=C.treeSpeciesOptions;
  const o=scene(`<div class="k">שלב <bdi class="num">3</bdi> מתוך <bdi class="num">3</bdi></div><h2 style="font-size:46px">מה עוד<br>כדאי שנדע</h2><p class="txt">הכול רשות. ככל שתוסיפו יותר, התוכנית מדויקת יותר.</p>
   <div class="two">${fld('dH','גובה העצים (מ׳)',f.h||'','inputmode="decimal" data-k="h"')}${fld('dD','קוטר צמרת (מ׳)',f.d||'','inputmode="decimal" placeholder="6" data-k="d"')}</div>
   <label class="fl"><span>עצים עיקריים</span><select data-k="s">${sp.map(x=>`<option ${f.s===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
   <div class="two">${fld('dB','גובה שיחים (מ׳)',f.b||'','inputmode="decimal" data-k="b"')}${fld('dP','מחירון קבלן',f.p||'','placeholder="לא חובה" data-k="p"')}</div>
   <label class="chip2"><input type="checkbox" id="kT" ${S.keepTrees?'checked':''}><span>${esc(C.mfx.alt_keep)}</span></label>
   <div class="k" style="margin-top:18px">תמונות נוספות · רשות</div><p class="fine" style="margin-top:4px">${esc(C.photoTip)}</p>
   <div class="three">${live('fz','a_thin','זום','חלק מהיישוב',{multi:true})}${live('fp','a_grass','תמונת שטח','מהקרקע',{cap:true})}${live('fm','a_road','מפה','יער / בעלות')}</div>
   <button class="cta fire" id="go">בנו לי תוכנית</button><p class="err" id="gErr" role="alert"></p>`,{bgURL:photoURL(),label:'פרטים',cls:'mine'});
  $$('[data-k]',o).forEach(n=>n.oninput=n.onchange=()=>{f[n.dataset.k]=n.value});q('#kT',o).onchange=e=>S.keepTrees=e.target.checked;
  q('#fz',o).onchange=async e=>{const fs=[...e.target.files];if(fs[0])filled(q('#fzL',o),fileURL(fs[0]));for(const x of fs)await E.addZoom(x)};
  q('#fp',o).onchange=async e=>{const x=e.target.files[0];if(x){filled(q('#fpL',o),fileURL(x));await E.addPhoto(x)}};
  q('#fm',o).onchange=async e=>{const x=e.target.files[0];if(x){filled(q('#fmL',o),fileURL(x));await E.addMap(x,'יער / בעלות')}};
  q('#go',o).onclick=()=>{const g=()=>needCode(()=>run(o));window.V3A?V3A.pre(g):g()}}
async function run(from){const ST=['קוראים את התצלום ואת קנה המידה','מסמנים את קו הבתים ואת צדי היער','בונים סדר עבודה לפי רמת הסיכון','מצמידים לכל המלצה את המקור הרשמי'];
  const L=document.createElement('div');L.className='busy2';L.setAttribute('role','alert');L.setAttribute('aria-busy','true');
  L.innerHTML=`<div class="sbg" style="background-image:url(${photoURL()})"></div><span class="scan"></span><div class="bx"><div class="k">Modern Forest עובדת על</div><h2>${esc(S.town||'היישוב שלכם')}</h2><div class="bst">${ST.map(t=>`<div><i></i>${t}</div>`).join('')}</div><p class="fine">זה לוקח בדרך כלל דקה עד שתיים. אפשר להשאיר את המסך פתוח.</p></div>`;
  document.body.appendChild(L);const ds=$$('.bst div',L);let k=0;const tick=()=>ds.forEach((d,j)=>{d.className=j<k?'ok':j===k?'on':''});tick();const tm=setInterval(()=>{if(k<2){k++;tick()}},9000);
  try{const r=await E.analyze(n=>{k=Math.max(k,n);tick()});if(r==='project'||r==='multi'){clearInterval(tm);L.remove();V3A.end(r,()=>run(from));return}k=3;tick();await new Promise(r=>setTimeout(r,700));k=4;tick();clearInterval(tm);
    S.demo=false;await E.savePlan();E.LS.put('mf2_lastmeta',{town:S.town,date:S.date,score:E.score()});vib([12,60,12,60,30]);L.remove();closeScenes();mineChapter();
    if(r==='edit')editScene();else{done=new Set(E.LS.json(doneKey='mf2n_done_mine',[]));const go=()=>{plan();if(window.V3A&&E.tier()!=='full'&&(V3A.kind()==='one'||V3A.kind()==='two'))setTimeout(order,350)};(window.V3A&&V3A.ready&&(V3A.kind()==='one'||V3A.kind()==='two'))?V3A.ready(go):go()}}
  catch(e){clearInterval(tm);L.remove();const er=from&&q('#gErr',from);if(er)er.textContent=E.errMsg(e);else toast(E.errMsg(e));vib([40,60,40])}}
function editScene(){S.edge=S.edge||[];const o=scene(`<div class="k">עוד צעד קטן</div><h2 style="font-size:44px">סמנו את<br>קו הבתים</h2><p class="txt">געו לאורך הבתים החיצוניים, מסביב ליישוב. לפחות שלוש נקודות.</p>
   <div class="stage2"><canvas id="cv" aria-label="התצלום. געו לאורך קו הבתים"></canvas></div><div class="two"><button class="cta ghost" id="eU">ביטול נקודה</button><button class="cta" id="eOk">סיימתי</button></div>`,{bgURL:photoURL(),label:'קו הבתים',cls:'mine'});
  const cv=q('#cv',o),draw=()=>E.render(cv,false,{stage:'edit'});cv.onpointerdown=e=>{S.edge.push(canvasPt(cv,e));vib(6);draw()};q('#eU',o).onclick=()=>{S.edge.pop();draw()};
  q('#eOk',o).onclick=async()=>{if(S.edge.length<3)return toast('צריך לפחות שלוש נקודות');S.closed=true;S.ff=null;E.compute();await E.savePlan();o.close();done=new Set(E.LS.json(doneKey='mf2n_done_mine',[]));plan()};draw()}

/* ---------- letters to the authorities + felling licence (full report only) ---------- */
const full=()=>E.tier()==='full'||!!(window.V3A&&V3A.letterOnly());
const LORD=['tour','water','authority','kkl','appeal','roads','rtg'];
const LBG={tour:'h_crew',water:'a_water',authority:'house',kkl:'a_thin',appeal:'h_letter',roads:'a_road',rtg:'h_break'};
function letters(){const L=window.YD.L,g=L.gate,es=L.afterLetter.escort;$('#story').hidden=true;
  const o=scene(`<div class="k">מכתבים לרשויות</div><h2>המכתב לרשות,<br>מוכן לשליחה</h2><p class="txt">מכתב רשמי ומנומק לכל גורם אחראי, עם הבסיס המקצועי. אפשר לערוך לפני השליחה.</p>
   ${full()?'':`<div class="advise lockc"><b>🔒 ${esc(g.h)}</b><span>${esc(g.p.replace(/יערה כותבת/g,'Modern Forest כותבת'))}</span><div class="two"><button class="cta" data-o>${esc(g.go)}</button><button class="cta ghost" data-r>${esc(P.V.paid)}</button></div></div>`}
   <div class="ltiles">${LORD.map(k=>{const t=L.tiles[k];return `<button class="live${full()?'':' lock'}" data-l="${k}"><span class="lbg" style="background-image:url(${img(LBG[k])})"></span><span class="ltx"><b>${esc(t[1])}</b><small>${esc(t[2])}</small><em>${full()?'←':'🔒'}</em></span></button>`}).join('')}
    <button class="live wide" data-l="cut"><span class="lbg" style="background-image:url(${img('a_thin')})"></span><span class="ltx"><b>בקשה לרישיון כריתה</b><small>טופס בקשה ל־Modern Forest</small><em>←</em></span></button></div>
   <div class="advise"><b>${esc(es.b)}</b><span>${esc(es.s)}</span><a href="${mailto('ליווי מול הרשויות – Modern Forest')}">${esc(es.btn)} ←</a></div>`,{bg:'h_letter',label:'מכתבים'});
  const o2=q('[data-o]',o),r2=q('[data-r]',o);o2&&(o2.onclick=()=>{o.close();order()});r2&&(r2.onclick=()=>redeem());
  $$('[data-l]',o).forEach(b=>b.onclick=()=>{if(b.dataset.l==='cut'&&window.V3A)return V3A.fell();if(!full()){toast('נפתח אחרי הזמנה ותשלום על הדוח המלא');q('.lockc',o).scrollIntoView({behavior:'smooth',block:'center'});vib([20,30,20]);return}letterForm(b.dataset.l)})}
function tplLetter(k,d){const L=window.YD.L,t=L.types[k],dt=new Date().toLocaleDateString('he-IL'),town=d.town||'היישוב';
 const intro={tour:`אני פונה אליכם בשם תושבי ${town}, יישוב הגובל ביער, בבקשה לקיים סיור משותף ביישוב לבחינת ההיערכות להגנה מאש לקראת עונת השריפות.`,
  water:`אני פונה אליכם בעניין רשת המים לכיבוי אש ב${town}, יישוב הגובל ביער. לצורך היערכות היישוב לעונת השריפות, אבקש את סיועכם בנושאים הבאים.`,
  appeal:`הנני מגיש/ה השגה על סירוב לבקשת כריתה${d.ref?' ('+d.ref+')':''} עבור עץ ב${d.loc||town}, ${town}. הבקשה הוגשה מטעמי הגנה מאש על בית מגורים ביישוב הגובל ביער.`,
  authority:`אני פונה אליכם כתושב/ת ${town}, יישוב הגובל ביער, בבקשה לוודא את היערכות הרשות להגנה מאש לקראת הקיץ${d.loc?', ובפרט באזור '+d.loc:''}.`,
  kkl:`אני פונה אליכם כתושב/ת ${town} בעניין שטח היער הגובל ביישוב${d.loc?' באזור '+d.loc:''}. שטח זה מצוי באחריותכם, ולקראת עונת השריפות אבקש לבצע בו את הפעולות הבאות.`,
  roads:`אני פונה אליכם בעניין קטע הדרך${d.loc?' '+d.loc:''} הגובל ביער סמוך ל${town}. הדרך משמשת לגישת כוחות כיבוי ולפינוי תושבים, ולכן חשוב שצידיה יהיו נקיים מחומר דליק.`,
  rtg:`אני פונה אליכם כתושב/ת ${town} בעניין גבול השמורה הסמוך ליישוב${d.loc?' באזור '+d.loc:''}, לקראת עונת השריפות.`}[k];
 const basis=k==='water'?L.basis.water:L.basis.default,items=d.asks.map((a,n)=>`${n+1}. ${a}`).join('\n');
 return `${dt}\n\nלכבוד\n${d.to?d.to+'\n':''}${t.to}\n\nהנדון: ${t.sub} – ${town}\n\nשלום רב,\n\n${intro}\n\n${items?'מבוקש:\n'+items+'\n\n':''}${d.more?d.more+'\n\n':''}${basis}\n\n${L.closing}\n\nבכבוד רב,\n${d.name||'________'}${d.role?'\n'+d.role:''}\n${[d.addr,town].filter(Boolean).join(', ')}${d.tel?'\nטלפון: '+d.tel:''}${d.mail?'\nדוא״ל: '+d.mail:''}`}
function letterForm(k){const L=window.YD.L,t=L.types[k];
  const ff=([id,l])=>id==='lLoc'&&!t.loc?'':fld(id,l.replace(' (רק כש-loc=true)',''),id==='lTown'&&S.town&&!S.demo?S.town:'',id==='lMail'?'type="email" autocomplete="email"':id==='lTel'?'type="tel" autocomplete="tel"':id==='lName'?'autocomplete="name"':'');
  const o=scene(`<div class="k">מכתב אל</div><h2 style="font-size:44px">${esc(t.to)}</h2><p class="txt">${esc(t.sub)}</p>
   <div class="k" style="margin-top:14px">מה מבקשים? אפשר לסמן כמה</div><div class="chips">${t.ask.map((a,n)=>`<label class="chip2"><input type="checkbox" value="${n}" ${n<2?'checked':''}><span>${esc(Array.isArray(a)?a[0]:a)}</span></label>`).join('')}</div>
   ${(t.extra||[]).map(([id,l])=>fld(id,l)).join('')}<div class="k" style="margin-top:14px">הפרטים שלכם</div>${L.formFields.map(ff).join('')}
   <button class="cta fire" id="lGo">כתבו לי את המכתב</button><p class="err" id="lErr" role="alert"></p>`,{bg:LBG[k],label:'מכתב'});
  q('#lGo',o).onclick=async()=>{const v=id=>(q('#'+id,o)?.value||'').trim();const d={name:v('lName'),role:v('lRole'),town:v('lTown'),addr:v('lAddr'),tel:v('lTel'),mail:v('lMail'),to:v('lTo'),loc:v('lLoc'),more:v('lMore'),ref:v('lRef'),asks:$$('.chips input:checked',o).map(c=>{const a=t.ask[+c.value];return Array.isArray(a)?a[0]:a})};
    if(!d.name||!d.town){q('#lErr',o).textContent='חסר: שם ויישוב';return}q('#lErr',o).textContent='';let letter=tplLetter(k,d);const b=q('#lGo',o);
    if(E.code()){b.disabled=true;b.textContent='Modern Forest כותבת את המכתב…';
      try{const r=await E.sample(`נסח בעברית מכתב רשמי, מנומס, ענייני וקצר (עד 250 מילים) אל: ${t.to}. נושא: ${t.sub}. נתוני השולח והבקשה: ${JSON.stringify(d)}. בסס את הבקשה על ${k==='water'?'הוראת נציב כבאות והצלה 529 ועל כללי המים (אספקת מים לכבאות והצלה) 2018 – למשל ברזי כיבוי במעטפת הגנה במרחק שלא יעלה על 80 מ׳ זה מזה':'העקרונות המקצועיים המנחים להגנה על יישובים סמוכי יער וחורש (כב״ה, מרץ 2023): '+E.RULES.slice(0,500)}. התייחס לעיתוי לפני עונת השריפות${k==='authority'?' (ניקוש עשבייה אחרי סוף פסח, אלא אם הצמחייה כבר הצהיבה)':''}. אל תמציא סעיפי חוק, מספרים, תאריכים או פרטים שלא נמסרו. כלול תאריך היום ${new Date().toLocaleDateString('he-IL')}, "לכבוד", "הנדון", גוף, וחתימה עם פרטי השולח. החזר JSON בלבד: {"letter":"המכתב המלא"}`,{modelTier:'default'});
        const j=E.parse(r.text);if(j&&j.letter&&j.letter.length>80)letter=j.letter}catch(_){}
      b.disabled=false;b.textContent='כתבו לי את המכתב'}
    paper(letter,t.sub+' – '+d.town,LBG[k])}}
function cut(){const ct=C.cuttingTab;let region=ct.regions[1];const shots=[null,null,null],SB=['a_thin','h_break','a_strip'];
  const o=scene(`<div class="k">רישיון כריתה</div><h2 style="font-size:46px">בקשה<br>לפקיד היערות</h2><p class="txt">${esc(ct.lead.replace('ויערה תנסח','ו־Modern Forest תנסח'))}</p>
   <div class="k" style="margin-top:14px">שלוש תמונות של העץ</div><div class="three">${ct.shots.map(([a,b],n)=>live('s'+n,SB[n],a,b,{cap:true})).join('')}</div>
   <div class="k" style="margin-top:14px">מחוז</div><div class="seg2" id="rg">${ct.regions.map(r=>`<button type="button" class="${r===region?'on':''}">${esc(r)}</button>`).join('')}</div>
   <div class="k" style="margin-top:14px">הסיבות</div><div class="chips">${C.cuttingReasons.map((r,n)=>`<label class="chip2"><input type="checkbox" value="${n}"><span>${esc(r)}</span></label>`).join('')}</div>
   <div class="two">${['cTown','cLoc','cSp','cN','cH','cD','cName','cTel'].map((id,n)=>fld(id,ct.fields[n],id==='cTown'&&S.town&&!S.demo?S.town:'',n>=3&&n<=5?'inputmode="decimal"':'')).join('')}</div>
   <label class="fl"><span>פרטים נוספים</span><textarea id="cMore"></textarea></label>
   <button class="cta fire" id="cGo">הכינו לי את הבקשה</button><p class="err" id="cErr" role="alert"></p><p class="fine">${esc(ct.submitNote)}</p>`,{bg:'a_thin',label:'רישיון כריתה'});
  $$('#rg button',o).forEach(b=>b.onclick=()=>{region=b.textContent;$$('#rg button',o).forEach(x=>x.classList.toggle('on',x===b))});
  [0,1,2].forEach(n=>q('#s'+n,o).onchange=async e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.src=fileURL(f);await im.decode().catch(()=>{});const c=document.createElement('canvas'),k=Math.min(1,1400/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);shots[n]=c;filled(q('#s'+n+'L',o),im.src)});
  q('#cGo',o).onclick=async()=>{const v=id=>q('#'+id,o).value.trim(),rs=$$('.chips input:checked',o).map(c=>C.cuttingReasons[+c.value]);
    const d={town:v('cTown'),loc:v('cLoc'),sp:v('cSp'),n:v('cN'),h:v('cH'),dist:v('cD'),name:v('cName'),tel:v('cTel'),more:v('cMore'),rs};
    const miss=[];if(!shots.every(Boolean))miss.push('שלוש תמונות');if(!d.town)miss.push('יישוב');if(!rs.length&&!d.more)miss.push('סיבה אחת לפחות');if(miss.length){q('#cErr',o).textContent='חסר: '+miss.join(', ');return}q('#cErr',o).textContent='';
    let letter=`לכבוד\nפקיד היערות האזורי – מחוז ${region}\n\nהנדון: בקשה לרישיון כריתה מטעמי הגנה מאש – ${d.town}${d.loc?', '+d.loc:''}\n\nאבקש רישיון לכריתת ${d.n||1} ${d.sp||'עצים'}${d.h?' בגובה של כ־'+d.h+' מ׳':''}${d.dist?', במרחק של כ־'+d.dist+' מ׳ מהמבנה הקרוב':''}.\n\nנימוקים:\n${rs.map(r=>'• '+r).join('\n')}${d.more?'\n• '+d.more:''}\n\nהבקשה נועדה ליישם את העקרונות המנחים להגנה על יישובים סמוכי יער מפני דליקות. מצורפות שלוש תמונות של העץ: מקרוב, לגובה ומרחוק.\n\nבכבוד רב,\n${d.name||''}${d.tel?'\nטלפון: '+d.tel:''}`;
    const b=q('#cGo',o);if(E.code()){b.disabled=true;b.textContent='Modern Forest מנסחת ובודקת את התמונות…';
      try{const imgs=await Promise.all(shots.map(c=>E.blobOf(c,1024)));const r=await E.sample(`נסח בעברית מכתב רשמי, ענייני וקצר לפקיד היערות האזורי – מחוז ${region} – בבקשה לרישיון כריתה לפי פקודת היערות, מטעמי הגנה מאש על יישוב סמוך יער. מצורפות 3 תמונות: מקרוב, לגובה ומרחוק. אם התמונות מאפשרות, הוסף הערכה זהירה של מין העץ, גובהו ומצבו, וציין שזו הערכה מתמונה. נתונים: ${JSON.stringify(d)}. בסס את הנימוקים על העקרונות המנחים: ${E.RULES.slice(0,600)}. אל תמציא מספרי רישיון, תאריכים או פרטים שלא נמסרו. החזר JSON בלבד: {"subject":"...","letter":"גוף המכתב עם פתיחה וחתימה","treeNote":"הערכת העץ מהתמונות או null"}`,{modelTier:'default',images:imgs});
        const j=E.parse(r.text);if(j&&j.letter)letter=(j.subject?'הנדון: '+j.subject+'\n\n':'')+j.letter+(j.treeNote?'\n\nהערכת העץ מהתמונות: '+j.treeNote:'')}catch(_){}
      b.disabled=false;b.textContent='הכינו לי את הבקשה'}
    paper(letter,'בקשה לרישיון כריתה – '+d.town,'a_thin')}}
function paper(letter,subj,bg){const es=window.YD.L.afterLetter.escort;
  const o=scene(`<div class="k">המכתב מוכן</div><h2 style="font-size:44px">אפשר לערוך<br>ולשלוח</h2><div class="paper2" id="lTxt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="המכתב, אפשר לערוך">${esc(letter)}</div>
   <div class="three"><button class="cta" id="lCp">העתקה</button><button class="cta ghost" id="lMl">במייל</button><a class="cta ghost" id="lWa" target="_blank" rel="noopener" href="#">בוואטסאפ</a></div>
   <div class="advise"><b>${esc(es.b)}</b><span>${esc(es.s)}</span><a href="${mailto('ליווי מול הרשויות – Modern Forest')}">${esc(es.btn)} ←</a></div>`,{bg,label:'המכתב'});
  const txt=()=>q('#lTxt',o).innerText;vib([10,40,10]);
  q('#lCp',o).onclick=async()=>{try{await navigator.clipboard.writeText(txt());toast('הועתק')}catch(_){toast('לא הצלחתי להעתיק. סמנו את הטקסט והעתיקו ידנית')}};
  q('#lMl',o).onclick=()=>{location.href=`mailto:?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt())}`};q('#lWa',o).onclick=e=>{e.currentTarget.href='https://wa.me/?text='+encodeURIComponent(txt())}}

/* ---------- a chapter for your own saved plan ---------- */
function mineChapter(){const m=E.LS.json('mf2_lastmeta',null),f=$('#feed');if(!f)return;$('#chMine')?.remove();if(!m)return;
  const s=document.createElement('section');s.className='ch in';s.id='chMine';s.setAttribute('aria-label','התוכנית שלכם');
  s.innerHTML=`<div class="bg" style="background-image:url(${img('p_cover')})"></div><div class="reveal"><div class="k">התוכנית שלכם${m.date?' · '+esc(m.date):''}</div><h2>${esc(m.town||'היישוב שלכם')}</h2><p>מוכנות <bdi class="num">${esc(m.score??'–')}</bdi> מתוך <bdi class="num">100</bdi>. אפשר לחזור לתוכנית ולסמן מה כבר בוצע.</p><button class="cta" data-f="mine">לתוכנית שלכם</button></div>`;
  f.insertBefore(s,f.firstChild);f.scrollTo({top:0})}

/* ================= start ================= */
window.NEWAPP={letters,newPlan,order,services,toast,scene,closeScenes,plan};
if(new URLSearchParams(location.search).get('src')==='play')E.LS.set('mf_play','1');
feed();mineChapter();
E.loadDemo().catch(()=>{});
if(!E.LS.get('mf2n_seen')||/story/.test(location.search))opening();
})();
