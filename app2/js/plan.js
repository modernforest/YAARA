/* Modern Forest · יערה app2 · home, new-plan wizard, analysis, plan, purchase & access sheets */
(function(){
'use strict';
const U=window.UI,E=window.ENG,C=window.YD.C,S=E.S,{esc,i,$,$$}=U;
const PLAY=()=>E.LS.get('mf_play')==='1';

/* ---------- home ---------- */
U.route('home',()=>{
  $('#app').innerHTML=`<section class="view"><header class="bar"><div class="grow">${U.logo(48)}</div><button class="ib" id="hTheme" aria-label="${U.theme()==='day'?'מצב לילה':'מצב יום'}">${i(U.theme()==='day'?'moon':'sun')}</button><button class="ib" id="hAbout" aria-label="על המייסד">${i('user')}</button></header>
   <div class="hero"><img src="img/yaara.webp" alt="" fetchpriority="high" decoding="async"><div class="cap"><span class="kick"><i></i>יערה · נציגת <bdi>Modern Forest</bdi></span><h1 class="disp grad">מכינה אתכם<br>לפני שהאש מגיעה</h1><p>תצלום אוויר של היישוב, ותוך דקות: איפה חיץ, איפה דרך, איפה ברז – לפי סדר עדיפות, עם המקור הרשמי מתחת לכל המלצה.</p></div></div>
   <div class="cta"><a class="btn fire" href="#/new">${i('plus')}תוכנית ליישוב שלי</a><button class="btn ghost" id="hPlay" aria-label="צפייה באיך הכל התחיל">${i('play')}</button></div>
   <div id="hLast"></div>
   <h2 class="sec">היום</h2>${U.todayCard()}
   <h2 class="sec">הכלים <a href="#/more">הכול</a></h2>
   <div class="tiles">
    <button class="tile" data-go="/demo">${i('map')}<div><b>תוכנית לדוגמה</b><span>יישוב הדגמה, כל השלבים</span></div></button>
    <button class="tile" data-go="/site">${i('folder')}<div><b>תיק היישוב</b><span>מוכנות, מים, מכפילי כוח</span></div></button>
    <button class="tile" data-go="/letters">${E.tier()==='full'?'':`<span class="lk">${i('lock')}</span>`}${i('mail')}<div><b>מכתבים לרשויות</b><span>לכב״ה, לתאגיד, לקק״ל ולרשות</span></div></button>
    <button class="tile" data-go="/letters/cut">${i('axe')}<div><b>רישיון כריתה</b><span>טופס בקשה ל־Modern Forest</span></div></button>
    <button class="tile wide" data-go="/principles">${i('book')}<div><b>עקרונות ומקורות</b><span>המסמכים הרשמיים שעליהם נשענת כל המלצה</span></div></button>
   </div>
   <h2 class="sec">עונה</h2>${U.season().html}
   <h2 class="sec">Modern Forest בשטח <a href="#/services">כל השירותים</a></h2>
   <a class="svc" href="#/services"><img src="img/ops.webp" alt="" loading="lazy" decoding="async"><h3>מבצעים, לא רק ממליצים</h3><p>כריתה כולל רישיון, גיזום והרמת נוף, דילול, קווי חיץ, פינוי חורש, עבודות כלים, סקרי עצים, פיקוח, הדרכה, ויועץ בזמן שריפה.</p><div class="chips"><span class="chip">${esc(U.MAIL)}</span></div></a>
   <h2 class="sec">סרטונים <a href="#/films">לכל הסרטונים</a></h2>
   <div class="fgrid" style="margin-top:0">${U.FILMS.slice(1).map(f=>`<article class="fc"><button class="im" data-play="${f.id}" aria-label="צפייה: ${esc(f.t)}"><img src="${f.poster}" alt="" loading="lazy" decoding="async"><span class="dur">${f.d}</span><span class="play">${i('play')}</span></button><div class="tx"><b>${esc(f.t)}</b></div>${U.contactBtn(f,'btn line sm')}</article>`).join('')}</div>
   ${U.foot()}</section>`;
  $('#hPlay').onclick=()=>U.play('intro');$('#hAbout').onclick=U.about;$('#hTheme').onclick=()=>{U.setTheme(U.theme()==='day'?'night':'day');U.render()};
  $$('[data-play]').forEach(b=>b.onclick=()=>U.play(b.dataset.play));
  E.hasPlan().then(h=>{if(!h||!$('#hLast'))return;const o=E.LS.json('mf2_lastmeta',null);$('#hLast').innerHTML=`<h2 class="sec">התוכנית שלכם</h2><button class="card" style="display:flex;width:calc(100% - 36px);align-items:center;gap:14px;text-align:start" data-go="/plan/last"><span class="ic" style="width:48px;height:48px;border-radius:15px;display:grid;place-items:center;background:var(--fire-grad);color:var(--on-fire)">${i('map')}</span><div style="flex:1"><b style="font-size:17px">${esc(o&&o.town||'התוכנית האחרונה')}</b><div class="note">${o?esc(o.date)+(o.score!=null?' · מוכנות '+o.score+'/100':''):'נשמרה במכשיר, זמינה גם בלי קליטה'}</div></div><span style="color:var(--ink3)">${i('chev')}</span></button>`});
  return{title:'בית'}});

/* ---------- access gate (same codes and worker check as app/) ---------- */
U.gate=(then)=>{const g=C.accessGate;const s=U.sheet(`<h2>${esc(g.t)}</h2><p class="lead mt">${esc(g.s)}</p><label class="f mt">קוד גישה<input class="in ltr" id="gC" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" placeholder="${esc(g.ph)}"></label><p class="err" id="gE" role="alert"></p>
  <button class="btn fire wide" id="gOk">${esc(g.ok)}</button>${PLAY()?'':`<a class="btn ghost wide mt" href="${U.mailto('רכישת גישה ליערה',g.msg)}">${esc(g.buy)}</a>`}`);
  const go=async()=>{const c=$('#gC').value.trim();if(!c){$('#gE').textContent=g.bad;return}const b=$('#gOk');b.disabled=true;b.innerHTML=`<span class="spin"></span>${esc(g.chk)}`;
    try{const r=await E.checkCode(c);if(r.ok){E.setCode(c);U.close(true);U.toast('הקוד התקבל. אפשר להתחיל');U.vib([10,40,10]);then&&then()}else $('#gE').textContent=r.status>=500?g.net:g.bad}catch(_){$('#gE').textContent=g.net}b.disabled=false;b.textContent=g.ok};
  $('#gOk').onclick=go;$('#gC').onkeydown=e=>{if(e.key==='Enter')go()}};
E.onGate=()=>{U.toast('קוד הגישה לא בתוקף. הזינו קוד חדש');setTimeout(()=>U.gate(),400)};

/* ---------- unlock code redemption ---------- */
U.redeemSheet=()=>{const V=C.pricingV2.V;U.sheet(`<h2>${esc(V.paid)}</h2><p class="lead mt">את הקוד שלחנו לכם במייל, אחרי התשלום.</p><label class="f mt">${esc(V.f_mail)}<input class="in ltr" id="rM" type="email" autocomplete="email" value="${esc(E.LS.get('mf_mail'))}"></label><label class="f">${esc(V.codeph)}<input class="in ltr" id="rC" autocapitalize="characters" placeholder="XXXX-XXXX"></label><p class="err" id="rE" role="alert"></p><button class="btn fire wide" id="rOk">${esc(V.codebtn)}</button>`);
  $('#rOk').onclick=async()=>{const t=await E.redeem($('#rM').value,$('#rC').value);if(!t){$('#rE').textContent=V.badcode;U.vib([30,40,30]);return}U.close(true);U.vib([10,40,10]);
    if(t==='expert'||t==='visit')U.sheet(`<h2>${esc(V.okh)}</h2><p class="lead mt">${esc(V.okl)}</p><a class="btn fire wide mt2" href="https://wa.me/${esc(String(window.YD.WA||'').replace(/\D/g,''))}" target="_blank" rel="noopener">${i('wa')}${esc(V.wa)}</a>`,{onClose:U.render});
    else{U.toast(t==='full'?'התוכנית המלאה נפתחה':'התקציר נפתח');U.render()}}};

/* ---------- purchase: fixed prices only, as in the Hebrew film price list (₪29 / ₪49 / ₪99 / site visit by quote) ---------- */
const PR=C.pricingV2.P,V=C.pricingV2.V;
const order=(name,price)=>{const town=S.town||'';location.href=U.mailto('הזמנת '+name+' – יערה'+(town?' – '+town:''),`שלום,\nאני רוצה להזמין: ${name} (${price}).\n\nיישוב: ${town}\nשם:\nטלפון:\n\nאחרי התשלום שלחו לי בבקשה קוד לפתיחה, למייל הזה.`)};
U.buy=()=>{if(PLAY())return U.redeemSheet();const town=S.town||'';const x=C.expertReport;
  const s=U.sheet(`<h2>בחרו את הרמה</h2><p class="lead mt">${esc(V.intro)}</p>
   <div class="offer"><div class="t"><h4>${esc(V.bname)}</h4><span class="p"><bdi>${esc(PR.basic)}</bdi></span></div><ul>${V.blist.map(l=>`<li>${esc(l)}</li>`).join('')}<li>מתחת לכל המלצה: המקור הרשמי</li></ul><button class="btn line wide mt" data-o="basic">${esc(V.bbtn)}</button></div>
   <div class="offer sel"><div class="t"><h4>הדוח המלא</h4><span class="p"><bdi>${esc(PR.full)}</bdi></span></div><ul><li>כל הפעולות על המפה, לפי סדר עדיפות, עם המקור הרשמי</li><li>אבני דרך ותקציב לפי שלבים: קודם חיץ, ורשת המים בסוף</li><li>פתרונות חלופיים למקומות קשים, כולל רחבת כיבוי</li><li>מכתבים לרשויות ובקשת רישיון כריתה</li><li>דוח PDF מלא לשיתוף</li></ul><p class="note mt">${esc(V.fper)}</p><button class="btn fire wide mt" data-o="full">${i('star')}להזמנת הדוח המלא</button></div>
   <div class="offer"><div class="t"><h4>${esc(x.t)}</h4><span class="p"><bdi>${esc(PR.expert)}</bdi></span></div><p class="note" style="margin-top:6px">${esc(x.d)} ${esc(V.vid)}</p><p class="note" style="margin-top:6px">${esc(V.big)}</p><button class="btn line wide mt" id="pX">${esc(x.b)}</button></div>
   <div class="offer"><div class="t"><h4>${esc(V.sv_t)}</h4><span class="p" style="font-size:18px">הצעת מחיר</span></div><p class="note" style="margin-top:6px">המייסד מגיע אליכם, עובר בשטח ומסמן במקום מה עושים ואיפה. המחיר תלוי במיקום, בגודל השטח ובמה שאתם צריכים.</p><a class="btn line wide mt" href="${U.mailto(V.sv_subj+' – Modern Forest'+(town?' – '+town:''),C.visitCard.m)}">${i('mail')}${esc(V.sv_b)}</a></div>
   <p class="note mt">ההזמנה נשלחת במייל. אחרי התשלום נשלח לכם קוד שפותח את הרמה שהזמנתם במכשיר הזה.</p>
   <button class="btn ghost wide mt" id="pR">${i('key')}${esc(V.paid)}</button>`);
  $$('[data-o]',s).forEach(b=>b.onclick=()=>b.dataset.o==='full'?order('הדוח המלא',PR.full):order('התקציר',PR.basic));
  $('#pX').onclick=U.expert;$('#pR').onclick=U.redeemSheet};
U.expert=()=>{const x=C.expertReport;U.sheet(`<h2>${esc(x.h)}</h2><p class="msg mt">${esc(x.drone)}</p>${x.S.map(([h,li])=>`<div class="blk mt" style="margin:12px 0 0"><h3 style="font-size:22px">${esc(h)}</h3><ul>${li.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`).join('')}
  <p class="note mt">${esc(x.more)}</p><p class="note mt">${esc(x.pay)}</p><p class="note mt">${esc(x.how)}</p><p class="note mt">${esc(x.disc)}</p><a class="btn fire wide mt" href="${U.mailto(x.subj,x.body)}">${i('mail')}${esc(x.mail)}</a>`)};

/* ---------- new plan wizard ---------- */
let W={step:1};
const STEPS=['תצלום','קנה מידה','פרטים','תוכנית'];
const head=(n)=>`<div class="wz-head"><button class="ib" data-back="/home" aria-label="חזרה">${i('back')}</button><div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${n}" aria-label="שלב ${n} מתוך 4">${STEPS.map((s,k)=>`<i class="${k+1<n?'done':k+1===n?'on':''}"></i>`).join('')}</div></div>`;
U.route('new',({parts})=>{const st=+(parts[1]||1);if(st>1&&!S.img)return U.go('/new',true);if(st===1&&window.V3A&&V3A.needChoice())return V3A.choiceView();
  if(st===1)return step1();if(st===2)return step2();return step3()});
function needCode(fn){if(E.code()||(window.V3A&&V3A.free()))return fn();U.gate(fn)}
function step1(){const m=C.mfx;
  $('#app').innerHTML=`<section class="view nonav">${head(1)}<div class="wz-t"><small>שלב 1 מתוך 4</small><h2>תצלום אוויר של היישוב</h2><p class="lead">צילום מלמעלה שבו רואים את כל הבתים ואת היער שסביבם. צילום מסך מ־Google Earth או מאתר המועצה מספיק.</p></div>
   <div class="drop" id="drop"><div class="ico">${i('image')}</div><b>בחרו תמונה</b><p class="note">או גררו לכאן. JPG או PNG.</p>
    <div class="srcs"><label class="btn fire" for="f1">${i('image')}מהגלריה</label><label class="btn ghost" for="f2">${i('camera')}צילום</label></div>
    <input class="hf" type="file" id="f1" accept="image/*"><input class="hf" type="file" id="f2" accept="image/*" capture="environment"></div>
   <div class="card mt"><label class="f">${esc(m.town)}<input class="in" id="wTown" value="${esc(S.town&&!S.demo?S.town:'')}" autocomplete="address-level2"></label>
    <label class="f">${esc(m.src_lbl)}<select class="in" id="wSrc">${m.opts.map((o,k)=>`<option value="${k===4?'ge':k}">${esc(o)}</option>`).join('')}</select></label><p class="note mt">${esc(m.rights.replace(/[«»\u2066\u2069]/g,''))}</p></div>
   <div class="pad mt"><button class="btn ghost wide" data-go="/demo">${i('map')}רוצים לראות קודם? תוכנית לדוגמה</button></div><p class="err pad" id="wErr" role="alert"></p></section>`;
  const take=f=>{if(!f)return;if(!/^image\//.test(f.type)){$('#wErr').textContent='צריך קובץ תמונה';return}take2(f)};const take2=async f=>{if(!/^image\//.test(f.type)){$('#wErr').textContent='צריך קובץ תמונה';return}$('#drop').innerHTML='<div class="sk" style="height:180px"></div>';
    try{await E.loadImage(f);S.town=$('#wTown').value.trim();S.src=$('#wSrc').value;U.go('/new/2')}catch(_){$('#wErr').textContent='לא הצלחתי לפתוח את התמונה. נסו קובץ אחר.';U.render()}};
  ['f1','f2'].forEach(id=>$('#'+id).onchange=e=>take(e.target.files[0]));
  const d=$('#drop');['dragover','dragenter'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.remove('over')}));d.addEventListener('drop',e=>take(e.dataTransfer.files[0]));
  return{nonav:true,title:'תוכנית חדשה'}}

function canvasPt(cv,e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*S.W/r.width,(e.clientY-r.top)*S.H/r.height]}
function step2(){const m=C.mfx;
  $('#app').innerHTML=`<section class="view nonav">${head(2)}<div class="wz-t"><small>שלב 2 מתוך 4</small><h2>קנה מידה</h2><p class="lead" id="scMsg">${esc(m.look)}</p></div>
   <div class="stage" id="stg"><canvas id="cv" aria-label="התצלום. געו בשתי נקודות שהמרחק ביניהן ידוע"></canvas><div class="hint" id="hint">געו בנקודה א׳</div></div>
   <div class="card mt"><label class="f">המרחק בין א׳ לב׳ (מטרים)<div class="amt" style="margin-top:6px"><input class="in" id="scD" type="number" inputmode="decimal" min="1" value="${S.dist||''}" placeholder="100"><span>מ׳</span></div></label><p class="note mt">${esc(m.rings)}</p>
    <div class="row mt"><button class="btn ghost sm" id="scR">נקודות מחדש</button><button class="btn fire" id="scOk" disabled>נכון, המשך</button></div></div></section>`;
  const cv=$('#cv'),stg=$('#stg');let drag=-1;
  const draw=()=>{E.render(cv,false,{stage:'scale'});const ok=S.sp.length===2&&+$('#scD').value>0;$('#scOk').disabled=!ok;$('#hint').textContent=S.sp.length===0?'געו בנקודה א׳':S.sp.length===1?'עכשיו בנקודה ב׳':'אפשר לגרור נקודה לתיקון';$('#hint').style.opacity=S.sp.length===2?.75:1};
  cv.onpointerdown=e=>{const p=canvasPt(cv,e);const k=S.W/cv.clientWidth;drag=S.sp.findIndex(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<28*k);if(drag<0&&S.sp.length<2){S.sp.push(p);drag=S.sp.length-1;U.vib(8)}S.loupe=p;cv.setPointerCapture(e.pointerId);draw()};
  cv.onpointermove=e=>{if(drag<0)return;const p=canvasPt(cv,e);S.sp[drag]=p;S.loupe=p;draw()};
  cv.onpointerup=()=>{drag=-1;S.loupe=null;S.dist=+$('#scD').value||S.dist;E.setScale();draw()};
  $('#scD').oninput=()=>{S.dist=+$('#scD').value;E.setScale();draw()};
  $('#scR').onclick=()=>{S.sp=[];draw()};
  $('#scOk').onclick=()=>{S.dist=+$('#scD').value;E.setScale();U.go('/new/3')};
  draw();
  if(!S.sp.length&&E.code()){stg.classList.add('scan');$('#scMsg').textContent=m.sc_busy;E.autoScale().then(d=>{stg.classList.remove('scan');if(!$('#cv'))return;
    if(d){$('#scD').value=d;$('#scMsg').textContent=m.sc_msg.replace('{m}',d)+(S._axEst?' '+m.sc_est:'')+' '+m.sc_q}else $('#scMsg').textContent=S._axErr?m.err:m.none;draw()})}
  else if(!S.sp.length)$('#scMsg').textContent=m.none;
  return{nonav:true,title:'קנה מידה'}}

function step3(){const f=S.field;const sp=C.treeSpeciesOptions;
  $('#app').innerHTML=`<section class="view nonav">${head(3)}<div class="wz-t"><small>שלב 3 מתוך 4</small><h2>מה עוד כדאי שנדע</h2><p class="lead">הכול רשות. ככל שתוסיפו יותר, התוכנית מדויקת יותר.</p></div>
   <div class="card mt"><h3>נתוני שטח</h3><div class="g2 mt"><label class="f">גובה העצים (מ׳)<input class="in" data-k="h" inputmode="decimal" value="${esc(f.h||'')}"></label><label class="f">קוטר צמרת (מ׳)<input class="in" data-k="d" inputmode="decimal" value="${esc(f.d||'')}" placeholder="6"></label></div>
    <label class="f mt">עצים עיקריים<select class="in" data-k="s">${sp.map(o=>`<option ${f.s===o?'selected':''}>${esc(o)}</option>`).join('')}</select></label><label class="f">גובה שיחים (מ׳)<input class="in" data-k="b" inputmode="decimal" value="${esc(f.b||'')}"></label>
    <label class="f">מחירון קבלן, אם יש לכם<input class="in" data-k="p" value="${esc(f.p||'')}" placeholder="לא חובה"></label>
    <label class="chk mt"><input type="checkbox" id="kT" ${S.keepTrees?'checked':''}>${esc(C.mfx.alt_keep)}</label></div>
   <div class="card"><h3>תמונות נוספות</h3><p class="note">${esc(C.photoTip)}</p>
    <div class="row mt" style="flex-wrap:wrap"><label class="btn ghost sm" for="fz">${i('image')}זום של חלק מהיישוב</label><label class="btn ghost sm" for="fp">${i('camera')}תמונת שטח</label><label class="btn ghost sm" for="fm">${i('map')}מפה</label></div>
    <input class="hf" type="file" id="fz" accept="image/*" multiple><input class="hf" type="file" id="fp" accept="image/*"><input class="hf" type="file" id="fm" accept="image/*"><div class="thumbs mt" id="th"></div></div>
   <div class="card"><div class="row"><span class="ic" style="color:var(--amber)">${i('folder')}</span><div style="flex:1"><b>תיק היישוב</b><div class="note">מוכנות, מים ומכפילי כוח נכנסים לניתוח</div></div><a class="btn line sm" href="#/site" style="flex:0 0 auto">פתיחה</a></div></div>
   <div class="pad mt"><button class="btn fire wide" id="go" style="min-height:60px">${i('flame')}בנו לי תוכנית</button><p class="err" id="gErr" role="alert"></p></div></section>`;
  $$('[data-k]').forEach(n=>n.oninput=n.onchange=()=>{f[n.dataset.k]=n.value});$('#kT').onchange=e=>S.keepTrees=e.target.checked;
  const th=()=>{$('#th').innerHTML=[...S.det.map(d=>d.thumb),...S.maps.map(m=>m.thumb),...(S.photoThumbs||[])].map(t=>`<img src="${t}" alt="">`).join('')};th();
  $('#fz').onchange=async e=>{for(const x of e.target.files)await E.addZoom(x);th()};$('#fp').onchange=async e=>{if(e.target.files[0])await E.addPhoto(e.target.files[0]);th()};$('#fm').onchange=async e=>{if(e.target.files[0])await E.addMap(e.target.files[0],'יער / בעלות');th()};
  $('#go').onclick=()=>window.V3A?V3A.pre(()=>needCode(run)):needCode(run);return{nonav:true,title:'פרטים'}}

/* ---------- analysis (busy screen) ---------- */
async function run(){U.embers&&U.embers(false);const L=document.createElement('div');L.className='busy';L.setAttribute('role','alert');L.setAttribute('aria-busy','true');
  const ST=['קוראים את התצלום ואת קנה המידה','מסמנים את קו הבתים ואת צדי היער','בונים סדר עבודה לפי רמת הסיכון','מצמידים לכל המלצה את המקור הרשמי'];
  L.innerHTML=`<div class="radar"><img src="img/yaara.webp" alt=""></div><h2>Modern Forest עובדת על ${esc(S.town||'היישוב שלכם')}</h2><div class="bsteps">${ST.map(t=>`<div><i></i>${t}</div>`).join('')}</div><p class="note" style="margin-top:20px;color:#9C8A7C">זה לוקח בדרך כלל דקה עד שתיים. אפשר להשאיר את המסך פתוח.</p>`;
  document.body.appendChild(L);const ds=$$('.bsteps div',L);let k=0;const tick=()=>{ds.forEach((d,j)=>{d.className=j<k?'ok':j===k?'on':''})};tick();const tm=setInterval(()=>{if(k<2){k++;tick()}},9000);
  try{const r=await E.analyze(n=>{k=Math.max(k,n);tick()});if(r==='project'||r==='multi'){clearInterval(tm);L.remove();U.embers&&U.embers(true);V3A.end(r,run);return}k=3;tick();await new Promise(r=>setTimeout(r,700));k=4;tick();clearInterval(tm);
    S.demo=false;await E.savePlan();E.LS.put('mf2_lastmeta',{town:S.town,date:S.date,score:E.score()});U.vib([12,60,12,60,30]);L.remove();U.embers&&U.embers(true);const gp=()=>{U.go(r==='edit'?'/plan/edit':'/plan',false);if(r!=='edit'&&window.V3A&&E.tier()!=='full'&&(V3A.kind()==='one'||V3A.kind()==='two'))setTimeout(()=>U.buy&&U.buy(),400)};(r!=='edit'&&window.V3A&&V3A.ready&&(V3A.kind()==='one'||V3A.kind()==='two'))?V3A.ready(gp):gp()}
  catch(e){clearInterval(tm);L.remove();U.embers&&U.embers(true);const er=$('#gErr');if(er)er.textContent=E.errMsg(e);U.vib([40,60,40])}}

/* ---------- demo ---------- */
U.route('demo',()=>{$('#app').innerHTML=`<section class="view"><div class="pad mt"><div class="sk" style="height:300px"></div><div class="sk" style="height:22px;margin-top:14px;width:60%"></div><div class="sk" style="height:90px;margin-top:14px"></div></div></section>`;
  E.loadDemo().then(()=>U.go('/plan',true)).catch(()=>U.toast('לא הצלחתי לטעון את הדוגמה'));return{tab:'home',title:'דוגמה'}});

/* ---------- plan ---------- */
const isPad=s=>/רחבת כיבוי/.test(String(s||''));
const view=()=>S.demo?'full':E.tier()==='full'?'full':E.tier()==='basic'?'basic':'free';
U.planTier=view;
function citeHtml(a){const c=E.cite(a),L=window.YD.SRC.L;if(!c)return `<div class="cite f"><div class="h">${i('quote')}${esc(L.src)}</div><p style="margin-top:4px">${esc(L.founder)}</p></div>`;
  return `<div class="cite"><div class="h">${i('quote')}${esc(L.src)}</div><a href="${esc(c.doc.url)}" target="_blank" rel="noopener">${esc(c.ref)}</a><q>${esc(String(c.c.quote).replace(/^"|"$/g,''))}</q></div>`}
const dirIdx={N:0,NE:1,E:2,SE:3,S:4,SW:5,W:6,NW:7};
U.route('plan',({parts})=>{
  if(parts[1]==='last'&&!S.ai){$('#app').innerHTML=`<section class="view"><div class="pad mt"><div class="sk" style="height:300px"></div></div></section>`;E.loadPlan().then(ok=>U.go(ok?'/plan':'/new',true));return{tab:'new'}}
  if(!S.ai&&parts[1]!=='edit'){U.go('/new',true);return{}}
  const a=S.ai||{},T=view(),st=S.st||{},sc=E.score(),acts=(a.actions||[]).filter(x=>T==='full'||!isPad(x.text));
  const edit=parts[1]==='edit';
  const scC=sc==null?'#FFB347':sc<40?'#FF6B2C':sc<70?'#FFB347':'#3FCB82',v=C.summaryCard,verdict=sc==null?v.v0:sc<40?v.v1:sc<70?v.v2:v.v3;
  const dg=a.dangerSide&&dirIdx[a.dangerSide.dir];
  const kp=(l,val,u)=>`<div class="kpi"><small>${l}</small><b>${val}${u?` <em>${u}</em>`:''}</b></div>`;
  const fmt=n=>isFinite(n)?Math.round(n).toLocaleString('he-IL'):'–';
  $('#app').innerHTML=`<section class="view">${U.bar(S.town||'התוכנית',S.demo?'יישוב הדגמה · נתונים להמחשה':(S.date?'הופק '+S.date:''),{back:false,right:`<button class="ib" id="pShare" aria-label="שיתוף">${i('share')}</button>`})}
   <div class="stage" id="stg"><canvas id="cv" aria-label="מפת התוכנית: רצועות חיץ, דרך היקפית, ברזי כיבוי ופעולות"></canvas>${edit?'<div class="hint">געו לאורך קו הבתים כדי לסמן אותו, ואז „סיימתי״</div>':''}</div>
   ${edit?`<div class="row pad mt"><button class="btn ghost" id="eU">ביטול נקודה</button><button class="btn fire" id="eOk">סיימתי</button></div>`:`<div class="layers" role="group" aria-label="שכבות"><button data-l="b" class="${S.L.b?'on':''}" aria-pressed="${!!S.L.b}"><i style="background:#FF6B2C"></i>חיץ וברזים</button><button data-l="p" class="${S.L.p?'on':''}" aria-pressed="${!!S.L.p}"><i style="background:#FFB347"></i>פעולות</button><button data-l="v" class="${S.L.v?'on':''}" aria-pressed="${!!S.L.v}"><i style="background:#3FCB82"></i>צמחייה</button></div><p class="note pad" style="text-align:center;margin-top:6px">נגיעה בקטע של קו הבתים מסמנת או מבטלת צד יער.</p>`}
   <div class="card mt"><div class="score"><div class="ring" style="--p:${sc??0};--c:${scC}"><b>${sc??'–'}<small>${esc(v.of100)}</small></b></div><div><span class="tag">${esc(v.kick)}</span><h3 style="margin-top:6px;font-size:21px">${esc(verdict)}</h3><p class="note" style="margin-top:4px">${esc(C.mfx.snote)}</p></div></div>
    ${a.summary?`<p class="lead mt">${esc(a.summary)}</p>`:''}
    ${a.dangerSide&&dg!=null?`<div class="danger mt"><div class="compass"><span>צ</span><i style="transform:rotate(${dg*45}deg)"></i></div><div><b>${esc(C.mfx.danger)}: ${esc(C.mfx.dirs[dg])}</b><p class="note">${esc(a.dangerSide.why||'')}</p></div></div>`:''}</div>
   <div class="kpis">${kp('סיכון',a.risk!=null?U.n(a.risk+'/10'):'–')}${kp('קו בתים סמוך יער',U.n(fmt(st.perM)),'מ׳')}${kp('רצועה פנימית',U.n(st.mi?st.mi.dun.toFixed(1):'–'),'דונם')}${kp('ברזי כיבוי במעטפת',U.n(S.hyd.length),'')}</div>
   ${T==='free'?lockedPart():fullPart(a,acts,T)}
   ${U.foot()}</section>`;
  const cv=$('#cv');const draw=()=>E.render(cv,false,{stage:edit?'edit':''});
  if(!edit){S.reveal=0;const t0=performance.now();const an=t=>{S.reveal=Math.min(1,(t-t0)/900);draw();if(S.reveal<1&&$('#cv')===cv)requestAnimationFrame(an)};requestAnimationFrame(an)}else draw();
  if(edit){if(!S.closed)S.edge=S.edge||[];cv.onpointerdown=e=>{S.edge.push(canvasPt(cv,e));U.vib(6);draw()};$('#eU').onclick=()=>{S.edge.pop();draw()};$('#eOk').onclick=async()=>{if(S.edge.length<3)return U.toast('צריך לפחות שלוש נקודות');S.closed=true;S.ff=null;E.compute();await E.savePlan();U.go('/plan',true)}}
  else cv.onclick=e=>{const p=canvasPt(cv,e);if(E.toggleSide(p,S.W/cv.clientWidth)){U.vib(10);U.render()}};
  $$('.layers button').forEach(b=>b.onclick=()=>{S.L[b.dataset.l]=S.L[b.dataset.l]?0:1;b.classList.toggle('on');b.setAttribute('aria-pressed',!!S.L[b.dataset.l]);draw()});
  $('#pShare').onclick=()=>U.share('תוכנית הגנה מאש – '+(S.town||''),`${S.town||'היישוב'}: מוכנות ${sc??'–'}/100. ${a.summary||''}`.trim(),location.href.split('#')[0]);
  $$('[data-buy]').forEach(b=>b.onclick=U.buy);$$('[data-pdf]').forEach(b=>b.onclick=()=>U.pdf(b));
  $$('[data-letter]').forEach(b=>b.onclick=()=>U.go('/letters/'+b.dataset.letter));
  return{tab:'new',title:'תוכנית'}});

function lockedPart(){return `<div class="lockwrap"><div class="ghost" aria-hidden="true"><div class="steps">${[1,2,3].map(n=>`<div class="st"><span class="n">${n}</span><div class="act"><div class="sk" style="height:16px;width:70%"></div><div class="sk" style="height:12px;margin-top:10px"></div><div class="sk" style="height:12px;margin-top:6px;width:85%"></div></div></div>`).join('')}</div></div></div>
  <div class="paywall"><h3>מה עושים, איפה, ובאיזה סדר</h3><p>תקציר <bdi>${esc(PR.basic)}</bdi> · דוח מלא <bdi>${esc(PR.full)}</bdi>. תשלום חד־פעמי לדו״ח.</p><ul><li>כל פעולה על המפה, עם רוחב, אורך ועלות</li><li>מתחת לכל המלצה: המסמך, הסעיף והשורה הרשמית</li><li>אבני דרך לפי סיכון ותקציב: קודם חיץ, אחר כך מים</li><li>מכתבים מוכנים לרשויות ודוח PDF</li></ul><button class="btn fire wide mt" data-buy>${i('star')}לבחירת רמה</button></div>`}

function fullPart(a,acts,T){const PR={'חובה':'','חשוב':'y','משלים':'g'};const ms=(a.milestones||[]);const cons=E.cons(),rf=E.riskFactors(),wi=E.waterIssues();
  const msF=T==='full'?ms:ms.map(m=>({...m,items:(m.items||[]).filter(x=>!isPad(x))}));
  return `<h2 class="sec">סדר העבודה</h2><p class="note pad" style="margin-top:-6px">קודם קווי חיץ לפי רמת הסיכון – מהאזור עם הכי הרבה ביומסה, ומהעבודה הזולה. רשת המים היא אבן הדרך האחרונה, כי היא היקרה ביותר. חיץ לא עוצר אש: הוא מאט אותה כדי שאפשר יהיה להשתלט עליה.</p>
  <div class="steps">${acts.map((x,k)=>{const w=E.isWater(x);return `<div class="st ${k===0?'hot':''} ${w?'water':''}"><span class="n">${k+1}</span><article class="act"><div class="tg"><span class="tag ${w?'b':PR[x.priority]||''}">${esc(x.type||'')}</span>${x.priority?`<span class="tag ${PR[x.priority]||''}">${esc(x.priority)}</span>`:''}${x.urgency==='דחוף'?'<span class="tag">דחוף</span>':''}</div>
   <p style="color:var(--ink);font-size:15.5px;margin:0">${esc(x.text)}</p><div class="meta">${x.cost?`<span>עלות <b>${U.n(x.cost)}</b></span>`:''}${x.when?`<span>מתי <b>${esc(x.when)}</b></span>`:''}${x.owner?`<span>אחראי <b>${esc(x.owner)}</b></span>`:''}</div>
   ${x.alt?(T==='full'?`<div class="alt">חלופה: ${esc(x.alt)}</div>`:`<div class="alt lock">${esc(C.mfx.alt_lock.replace(/^\S+\s/,''))}</div>`):''}${citeHtml(x)}</article></div>`}).join('')}</div>
  ${msF.length?`<h2 class="sec">אבני דרך ותקציב</h2><div class="blk">${msF.map(m=>{const w=/מים/.test(m.name||'');return `<div class="phase ${w?'wt':''}"><b>${esc(m.name)}</b><div class="meta">${m.cost?`<span>עלות <b>${U.n(m.cost)}</b></span>`:''}${m.time?`<span>משך <b>${esc(m.time)}</b></span>`:''}</div><ul>${(m.items||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`}).join('')}${a.totalCost?`<p class="mt"><b>סה״כ משוער: ${U.n(a.totalCost)}</b></p>`:''}</div>`:''}
  ${cons.length?`<h2 class="sec">${esc(C.mfx.alt_t)}</h2><div class="blk">${cons.map(c=>`<div class="phase"><b>${esc(C.mfx['k_'+c.kind]||'')}</b>${T==='full'?`<p class="note" style="margin-top:4px">${esc(C.mfx['s_'+c.kind]||'')}</p>`:`<p class="note" style="margin-top:4px">${esc(C.mfx.alt_teaser)}</p><p class="alt lock">${esc(C.mfx.alt_lock.replace(/^\S+\s/,''))}</p>`}</div>`).join('')}</div>`:''}
  ${(rf.up.length||rf.down.length)?`<h2 class="sec">מה מעלה ומה מוריד סיכון</h2><div class="blk"><ul>${rf.up.map(t=>`<li><span class="tag">מעלה</span> ${esc(t)}</li>`).join('')}${rf.down.map(t=>`<li><span class="tag g">מוריד</span> ${esc(t)}</li>`).join('')}</ul></div>`:''}
  ${wi.length?`<h2 class="sec">מים לכיבוי</h2><div class="blk"><ul>${wi.map(([k,t])=>`<li><span class="tag ${k==='ok'?'g':'b'}">${k==='ok'?'תקין':'פער'}</span> ${esc(t)}</li>`).join('')}</ul></div>`:''}
  ${(a.questions||[]).length?`<h2 class="sec">לבדוק בשטח</h2><div class="blk"><ul>${[...(a.field||[]),...a.questions].map(q=>`<li>${esc(q)}</li>`).join('')}</ul></div>`:''}
  <h2 class="sec">מכתבים לרשויות</h2><div class="lgrid">${['tour','water','authority','kkl'].map(k=>{const t=window.YD.L.tiles[k];return `<button class="lt" data-letter="${k}">${T==='full'?'':`<span class="lk">${i('lock')}</span>`}<b>${esc(t[1])}</b><span>${esc(t[2])}</span></button>`}).join('')}</div>
  <div class="pad mt2" style="display:grid;gap:10px"><button class="btn fire wide" data-pdf>${i('pdf')}${esc(C.mfx.pdf)}</button>${T==='full'?'':`<button class="btn line wide" data-buy>${i('star')}לתוכנית המלאה</button>`}</div>
  <div class="card warm mt2"><span class="kick"><i></i>${esc(C.visitCard.k)}</span><h3 style="margin-top:10px">${esc(C.sheetAbout.closingQ)}</h3><p class="note" style="margin-top:6px">${esc(C.visitCard.li.join(' · '))}</p><div class="row mt"><a class="btn fire" href="#/services">השירותים שלנו</a><a class="btn ghost" href="${U.mailto('בקשה לסיור, ליווי או ביצוע – '+(S.town||''),C.visitCard.m)}">${i('mail')}כתבו לנו</a></div></div>
  <p class="note pad mt">${esc(C.mfx.ailabel)} ${esc(C.summaryCard.ft)} אין בתוכנית הבטחה שהאש לא תגיע או שלא ייגרם נזק.</p>`}
})();
