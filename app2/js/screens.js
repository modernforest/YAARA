/* Modern Forest · יערה app2 · screens: welcome, home, films, today, services, principles, settlement file, more */
(function(){
'use strict';
const U=window.UI,E=window.ENG,C=window.YD.C,{esc,i,$,$$}=U;

/* ---------- films (same films as app/, never autoplay) ---------- */
const FILMS=[
 {id:'intro',src:'media/intro_he.mp4',poster:'img/poster_intro_he.webp',t:'איך הכל התחיל',s:'מה Modern Forest עושה בשביל היישוב שלכם, מתצלום אוויר ועד תוכנית.',d:'1:40'},
 {id:'yaara',src:'media/film_yaara_he.mp4',poster:'img/poster_film_yaara_he.webp',t:'הסרט של יערה',s:'ילדה שהבית שלה נשרף, וגדלה ללמד איך מצילים בית.',d:'1:11'},
 {id:'friend',src:'media/film_friend_he.mp4',poster:'img/poster_film_friend_he.webp',t:'סרט החברה',s:'שתי חברות, אותה אש. בית אחד נשאר.',d:'1:12'}];
U.FILMS=FILMS;
const filmMail=f=>U.mailto('פנייה מהסרט "'+f.t+'" – Modern Forest','שלום,\nצפיתי בסרט "'+f.t+'" באפליקציית יערה ואשמח שתחזרו אליי.\n\nשם:\nיישוב / כתובת:\nטלפון:\n');
U.contactBtn=(f,cls='btn fire wide contact')=>`<a class="${cls}" href="${filmMail(f)}">${i('mail')}צור קשר</a>`;
U.play=id=>{const f=FILMS.find(x=>x.id===id);if(!f)return;U.embers&&U.embers(false);
  const d=document.createElement('div');d.className='player';d.setAttribute('role','dialog');d.setAttribute('aria-label',f.t);
  d.innerHTML=`<button class="ib x" aria-label="סגירה">${i('x')}</button><video src="${f.src}" poster="${f.poster}" controls playsinline preload="metadata"></video>`;
  document.body.appendChild(d);const v=$('video',d);$('.x',d).onclick=U.closePlayer;v.play().catch(()=>{});
  v.onended=()=>{const e=document.createElement('div');e.className='endc';e.innerHTML=`<img src="img/logo_dark.webp" alt="Modern Forest"><h3>${esc(f.t)}</h3><p class="lead" style="color:#DCCABA">רוצים שנבדוק גם את היישוב שלכם? כתבו לנו.</p>${U.contactBtn(f,'btn fire')}<button class="btn ghost" data-r>${i('play')}צפייה חוזרת</button><button class="btn ghost" data-c>סגירה</button>`;d.appendChild(e);
    $('[data-r]',e).onclick=()=>{e.remove();v.currentTime=0;v.play()};$('[data-c]',e).onclick=U.closePlayer}};
U.closePlayer=()=>{const p=$('.player');if(p){const v=$('video',p);v&&v.pause();p.remove()}U.embers&&U.embers(true)};

U.route('films',()=>{const [a,...r]=FILMS;
  $('#app').innerHTML=`<section class="view">${U.bar('סרטונים','שום סרט לא מתחיל לבד. לוחצים כשנוח.',{back:false})}
   <button class="feat" data-play="${a.id}" aria-label="צפייה: ${esc(a.t)}"><img src="${a.poster}" alt="" decoding="async"><span class="dur">${a.d}</span><span class="play">${i('play')}</span><span class="ft"><b>${esc(a.t)}</b><span>${esc(a.s)}</span></span></button>
   ${U.contactBtn(a)}
   <div class="fgrid">${r.map(f=>`<article class="fc"><button class="im" data-play="${f.id}" aria-label="צפייה: ${esc(f.t)}"><img src="${f.poster}" alt="" loading="lazy" decoding="async"><span class="dur">${f.d}</span><span class="play">${i('play')}</span></button><div class="tx"><b>${esc(f.t)}</b><span>${esc(f.s)}</span></div>${U.contactBtn(f,'btn line sm')}</article>`).join('')}</div>
   ${U.foot()}</section>`;
  $$('[data-play]').forEach(b=>b.onclick=()=>U.play(b.dataset.play));return{title:'סרטונים'}});

/* ---------- seasonality (Modern Forest recommendation) ---------- */
function pesachEnd(y){try{const f=new Intl.DateTimeFormat('en-u-ca-hebrew',{month:'long',day:'numeric'});for(let d=new Date(y,2,10);d<new Date(y,4,10);d.setDate(d.getDate()+1)){const p=f.formatToParts(d),m=p.find(x=>x.type==='month').value,dd=+p.find(x=>x.type==='day').value;if(/Nisan/.test(m)&&dd===21)return new Date(d)}}catch(_){}return null}
U.season=()=>{const now=new Date(),m=now.getMonth();let y=now.getFullYear();if(m>=5)y++;const pe=pesachEnd(y);const pes=pe?pe.toLocaleDateString('he-IL',{day:'numeric',month:'long'}):'';
  const grassOk=pe&&now>pe&&m<10;
  return{grassOk,html:`<div class="card warm"><div class="row" style="gap:12px;align-items:flex-start"><span class="tag y">עונה</span><div><h3>${grassOk?'עכשיו זה הזמן לעשבייה':'עשבייה – אחרי פסח. עצים – כבר עכשיו'}</h3>
  <p class="note" style="margin-top:6px">ב־Modern Forest ממליצים לא להתחיל ניקוש עשבייה לפני סוף פסח${pes?` (השנה: ${esc(pes)})`:''}, אלא אם הצמחייה כבר הצהיבה. צמחייה ירוקה לא נחתכת טוב: טרקטור משכיב אותה וחרמש נתקע. ואם עוד לא התייבשה, צפויים עוד טפטופים והיא תצמח מחדש. עבודות בעצים – דילול, גיזום והרמת נוף – אפשר להתחיל מוקדם יותר.</p></div></div></div>`}};

/* ---------- welcome (first run) ---------- */
U.route('welcome',()=>{const s=C.splash;
  $('#app').innerHTML=`<section class="wel"><img class="bg" src="img/yaara.webp" alt="" fetchpriority="high"><div class="top"><img src="img/logo_dark.webp" alt="Modern Forest" style="height:56px;width:auto"><span class="thanks">${esc(s.thanks)}</span></div>
   <div class="body"><span class="kick"><i></i>יערה · נציגת <bdi>Modern Forest</bdi></span><h1 class="disp grad">${esc(s.motto)}</h1>
   <p class="lead" style="color:#D6C6B6">תצלום אוויר של היישוב, מרחק אחד ולחיצה: רצועות חיץ, דרכים, ברזי כיבוי וסדר עבודה לפי סיכון ותקציב, עם המקור הרשמי מתחת לכל המלצה.</p>
   <div class="stats">${s.stats.map(([n,t])=>`<div><b>${n}</b><span>${esc(t)}</span></div>`).join('')}</div><p class="src">${esc(s.src)}</p>
   <div class="row mt"><button class="btn fire" id="wGo" style="min-height:60px">${esc(s.go)}</button><button class="btn ghost" id="wPlay" style="flex:0 0 60px;min-height:60px;padding:0" aria-label="צפייה בסרט "איך הכל התחיל"">${i('play')}</button></div></div></section>`;
  $('#wGo').onclick=()=>{E.LS.set('mf2_seen','1');U.go('/home',true)};$('#wPlay').onclick=()=>U.play('intro');return{nonav:true}});

/* ---------- today at home: fire weather (open-meteo, Fosberg FFWI 08–20, same levels as app/) ---------- */
const DIRS=C.mfx.dirs,LV=['נמוכה','בינונית','גבוהה','קיצונית'],LVC=['#3FCB82','#FFB347','#FF6B2C','#D9381E'];
const TIPS=['יום רגיל. זמן טוב לניקוי החצר והרמת נוף.','שימו עין: נקו עלים יבשים ואל תשאירו פסולת גינה.','היום אסור להבעיר אש בחוץ. נקו את הצד החשוף והכינו צינור מים.','סכנה קיצונית. אל תבעירו שום אש בחוץ, הכינו צינור מים, ואם פורצת שריפה – פעלו לפי הוראות כוחות הכיבוי.'];
function ffwi(tc,h,kmh){const T2=tc*9/5+32,Uw=kmh*0.621371;let m;if(h<10)m=0.03229+0.281073*h-0.000578*h*T2;else if(h<50)m=2.22749+0.160107*h-0.01478*T2;else m=21.0606+0.005565*h*h-0.00035*h*T2-0.483199*h;const x=m/30,eta=1-2*x+1.5*x*x-0.5*x*x*x;return Math.max(0,eta*Math.sqrt(1+Uw*Uw)/0.3002)}
async function weather(lat,lon,name){const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m&timezone=auto&forecast_days=1`;
  const j=await (await fetch(u)).json();const H=j.hourly;if(!H)throw 0;let best=-1,bi=0,tmax=-99,rmin=101;
  H.time.forEach((t,k)=>{const hr=+t.slice(11,13);const f=ffwi(H.temperature_2m[k],H.relative_humidity_2m[k],H.wind_speed_10m[k]);tmax=Math.max(tmax,H.temperature_2m[k]);rmin=Math.min(rmin,H.relative_humidity_2m[k]);if(hr>=8&&hr<=20&&f>best){best=f;bi=k}});
  const sharav=tmax>=35&&rmin<=20;let lv=best<25?0:best<40?1:best<60?2:3;if(sharav)lv=3;const deg=H.wind_direction_10m[bi];
  const o={lv,deg,dir:DIRS[Math.round(deg/45)%8],ws:Math.round(H.wind_speed_10m[bi]),wg:Math.round(H.wind_gusts_10m[bi]),rh:Math.round(rmin),t:Math.round(tmax),sharav,name:name||'',at:Date.now(),lat,lon};E.LS.put('mf2_today',o);return o}
async function geo(name){const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=he&name='+encodeURIComponent(name));const j=await r.json();const g=j.results&&j.results[0];if(!g)throw{nf:1};return weather(g.latitude,g.longitude,g.name)}
const todayText=d=>d.lv===0?C.todayAtHomeLevel0[0].replace('{dir}',d.dir):`אם תפרוץ היום שריפה באזור, הרוח תביא את הספוטים (גיצים) בעיקר מכיוון ${d.dir}.`;
U.todayCard=()=>{const d=E.LS.json('mf2_today',null),fresh=d&&(Date.now()-d.at<3*3600e3)&&new Date(d.at).toDateString()===new Date().toDateString();
  if(!fresh)return `<article class="card today" data-go="/today" role="link" tabindex="0"><div class="gauge">${gaugeSvg(0,'var(--line2)')}<b style="color:var(--ink3)">?</b></div><div><h4>הבית שלך היום</h4><strong>מה רמת הסכנה אצלכם היום?</strong><p>ומאיזה כיוון יגיעו הספוטים (גיצים) אם תפרוץ שריפה. בדיקה של שתי שניות.</p></div></article>`;
  return `<article class="card today" data-go="/today" role="link" tabindex="0"><div class="gauge">${gaugeSvg((d.lv+1)/4,LVC[d.lv])}<b style="color:${LVC[d.lv]}">${d.lv+1}</b><small>מתוך 4</small></div><div><h4>הבית שלך היום${d.name?' · '+esc(d.name):''}</h4><strong>רמת סכנה ${LV[d.lv]}</strong><p>${esc(todayText(d))}</p><div class="w"><span>רוח ${U.n(d.ws)} קמ״ש</span><span>משבים ${U.n(d.wg)}</span><span>לחות ${U.n(d.rh+'%')}</span><span>חום ${U.n(d.t+'°')}</span></div></div></article>`};
function gaugeSvg(p,col){const r=40,c=2*Math.PI*r;return `<svg viewBox="0 0 92 92"><circle cx="46" cy="46" r="${r}" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="46" cy="46" r="${r}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}"/></svg>`}
U.route('today',()=>{const d0=E.LS.json('mf2_today',null);
  $('#app').innerHTML=`<section class="view">${U.bar('הבית שלך היום','רמת הסכנה לשריפה אצלכם היום, ומאיפה יגיעו הספוטים (גיצים)')}<div id="tdOut" class="mt"></div>
   <div class="card mt"><button class="btn fire wide" id="tdLoc">${i('pin')}לפי המיקום שלי</button><label class="f mt">או שם היישוב<div class="row" style="margin-top:6px"><input class="in" id="tdTown" style="margin:0" autocomplete="address-level2" value="${esc(d0&&d0.name||E.S.town||'')}"><button class="btn ghost sm" id="tdGo" style="flex:0 0 auto">בדיקה</button></div></label><p class="err" id="tdErr" role="alert"></p>
   <p class="note">הערכה לפי תחזית מזג האוויר לאזור (מדד Fosberg, השעות 08:00–20:00), לא התחייבות לבטיחות. המיקום נשלח רק לשירות התחזית הפתוח Open-Meteo ולא נשמר אצלנו.</p></div>${U.foot()}</section>`;
  const out=$('#tdOut'),err=$('#tdErr');
  const show=d=>{out.innerHTML=`<div class="card warm" style="text-align:center"><div class="gauge" style="margin:0 auto;width:150px;height:150px"><svg viewBox="0 0 92 92" style="width:150px;height:150px">${gaugeSvg((d.lv+1)/4,LVC[d.lv]).replace(/<\/?svg[^>]*>/g,'')}</svg><b style="font-size:54px;color:${LVC[d.lv]}">${LV[d.lv]}</b></div>
    <h2 class="disp" style="font-size:44px;margin-top:6px">רמת סכנה ${LV[d.lv]}</h2>${d.sharav?'<p class="tag" style="margin-top:6px">יום שרב קיצוני – חשיפה גבוהה מאוד לספוטים (גיצים)</p>':''}
    <p class="lead" style="margin-top:10px">${esc(todayText(d))}</p>${d.lv>0?'<p class="note" style="margin-top:6px">הצד הזה של הבית צריך להיות הכי נקי: בלי עשבייה יבשה, ערימות עצים ועלים במרזבים.</p>':''}
    <div class="danger" style="justify-content:center;margin-top:14px"><div class="compass" aria-label="כיוון הרוח: ${esc(d.dir)}"><span>צ</span><i style="transform:rotate(${d.deg}deg)"></i></div><div class="today" style="display:block;text-align:start"><div class="w" style="margin:0"><span>רוח ${U.n(d.ws)} קמ״ש</span><span>משבים ${U.n(d.wg)}</span><span>לחות ${U.n(d.rh+'%')}</span><span>חום ${U.n(d.t+'°')}</span></div></div></div>
    <p class="msg" style="text-align:start">${esc(TIPS[d.lv])}</p><button class="btn ghost wide mt" id="tdSh">${i('share')}שתפו</button></div>`;
    $('#tdSh').onclick=()=>U.share('הבית שלי היום',C.todayAtHomeLevel0[1].replace('{lv}',LV[d.lv]).replace('{dir}',d.dir),location.href.split('#')[0])};
  const load=()=>{err.textContent='';out.innerHTML='<div class="card"><div class="sk" style="height:150px"></div><div class="sk" style="height:18px;margin-top:12px;width:70%"></div></div>'};
  const fail=e=>{out.innerHTML='';err.textContent=e&&e.nf?'לא מצאתי את היישוב. נסו שם אחר.':'לא הצלחתי לקבל את תחזית היום כרגע. נסו שוב בעוד רגע.'};
  if(d0&&new Date(d0.at).toDateString()===new Date().toDateString())show(d0);
  $('#tdLoc').onclick=()=>{if(!navigator.geolocation)return fail();load();navigator.geolocation.getCurrentPosition(p=>weather(p.coords.latitude,p.coords.longitude,'').then(show,fail),()=>{out.innerHTML='';err.textContent='אין הרשאת מיקום. כתבו את שם היישוב.'},{timeout:12000,maximumAge:6e5})};
  const byName=()=>{const t=$('#tdTown').value.trim();if(!t){err.textContent='כתבו שם יישוב';return}load();geo(t).then(show,fail)};$('#tdGo').onclick=byName;$('#tdTown').onkeydown=e=>{if(e.key==='Enter')byName()};
  return{tab:'home',title:'הבית שלך היום'}});

/* ---------- services ---------- */
U.route('services',()=>{const s=C.services;
  $('#app').innerHTML=`<section class="view">${U.bar('Modern Forest בשטח','השירותים שלנו בישראל')}
   <div class="svc mt"><img src="img/ops.webp" alt="" decoding="async"><span class="kick" style="align-self:flex-start"><i></i>מבצעים, לא רק ממליצים</span><h3 style="margin-top:10px">${esc(s.t)}</h3><p>${esc(s.d)}</p>
   <div class="chips">${['כריתה כולל רישיון','גיזום והרמת נוף','דילול','קווי חיץ','פינוי חורש','עבודות כלים','סקרי עצים ותוכניות','פיקוח','הדרכה','יועץ בזמן שריפה'].map(c=>`<span class="chip">${c}</span>`).join('')}</div></div>
   <div class="acc">${s.g.map(([h,li],k)=>`<details ${k===0?'open':''}><summary><span class="n">${k+1}</span>${esc(h)}<span class="c">${li.length}</span></summary><ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
   <div class="pad mt"><a class="btn fire wide" href="${U.mailto('בקשת הצעת מחיר לביצוע עבודות – Modern Forest','שלום,\nאשמח להצעת מחיר לביצוע עבודות.\n\nשם:\nיישוב / כתובת:\nטלפון:\nמה נדרש:\n')}">${i('mail')}${esc(s.b)}</a></div>
   <h2 class="sec">סיור שטח של המייסד</h2><div class="card"><p class="lead">${esc(C.pricingV2.V.sv_d.replace(' מלאו את הטופס ונחזור אליכם עם הצעת מחיר.',''))}</p><p class="note" style="margin-top:6px">סיור שטח בתשלום, לפי בקשה במייל. אין מחירון קבוע.</p>
   <a class="btn line wide mt" href="${U.mailto('בקשה לסיור שטח – Modern Forest',C.visitCard.m)}">${i('mail')}בקשה לסיור שטח</a></div>
   <h2 class="sec">ליווי מקצועי</h2><div class="card"><h3>${esc(C.mfx.sup_t)}</h3><p class="note" style="margin-top:6px">${esc(C.mfx.sup.replace('– ולפי הצורך גם המנכ״ל –','').replace(/\s+/g,' '))}</p></div>
   ${U.foot()}</section>`;return{tab:'home',title:'שירותים'}});

/* ---------- principles & sources ---------- */
U.route('principles',()=>{const p=C.principlesTab,S=window.YD.SRC,ex=C.cuttingTab.exempt;
  $('#app').innerHTML=`<section class="view">${U.bar('עקרונות ומקורות',p.lead)}
   ${p.cards.map(c=>`<div class="blk mt"><h3>${esc(c.h)}</h3><ul>${c.li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${(c.p||[]).map(x=>`<p class="note" style="margin-top:6px">${esc(x)}</p>`).join('')}</div>`).join('')}
   <div class="blk mt"><h3>${esc(ex.h.replace(/^\S+\s/,''))}</h3><p class="note">${esc(ex.intro)}</p><ul style="margin-top:6px">${ex.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   <h2 class="sec">המסמכים הרשמיים</h2><div class="list">${S.docs.map(d=>`<a class="li" href="${esc(d.url)}" target="_blank" rel="noopener"><span class="ic">${i('book')}</span><div><b>${esc(d.short)}</b><span>${esc(d.title)}${d.secondary?' · '+esc(S.L.second):''}</span></div><span class="chev">${i('chev')}</span></a>`).join('')}</div>
   ${U.foot()}</section>`;return{tab:'more',title:'עקרונות ומקורות'}});

/* ---------- settlement file ---------- */
U.route('site',()=>{const T=E.site(),Q=C.readinessQuestions;
  const seg=(k,opts,val)=>`<div class="seg" data-k="${k}">${opts.map(o=>`<button type="button" class="${val===o?'on':''}" aria-pressed="${val===o}">${esc(o)}</button>`).join('')}</div>`;
  const inp=(k,l,t='text',ph='')=>`<label class="f">${esc(l)}<input class="in" data-f="${k}" type="${t}" inputmode="${t==='number'?'decimal':'text'}" value="${esc(T[k]||'')}" placeholder="${esc(ph)}"></label>`;
  const sel=(k,l,o)=>`<label class="f">${esc(l)}<select class="in" data-f="${k}">${o.map(x=>`<option ${T[k]===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
  $('#app').innerHTML=`<section class="view">${U.bar(C.siteTab.title,C.siteTab.lead)}
   <div class="card mt"><h3>${esc(C.siteTab.cards[0])}</h3><div class="g2 mt">${sel('sDist','מחוז כבאות',C.districts)}${sel('sRisk','רמת הסיכון',C.risks)}</div></div>
   <div class="card"><h3>${esc(C.siteTab.cards[1])}</h3>${Q.map(q=>`<div class="mt"><b style="font-size:14.5px">${esc(q.q)}</b>${seg('q.'+q.id,q.opts,T.q[q.id])}</div>`).join('')}</div>
   <div class="card"><h3>${esc(C.siteTab.cards[2])}</h3>${C.forceMultipliers.map(f=>`<label class="chk"><input type="checkbox" data-fm value="${esc(f)}" ${T.fm.includes(f)?'checked':''}>${esc(f)}</label>`).join('')}${inp('fmOther','אחר')}</div>
   <div class="card"><h3>${esc(C.siteTab.cards[3])}</h3><div class="mt"><b style="font-size:14.5px">מבנה הרשת</b>${seg('wNet',['טבעת','קצה עיוור','לא ידוע'],T.wNet)}</div>
    <div class="g2 mt">${inp('wDia','קוטר צינור ראשי (״)','number')}${inp('wBar','לחץ (בר)','number')}${inp('wFlow','ספיקה (מ״ק/שעה)','number')}${inp('wHyd','ברזים במעטפת','number')}</div>
    <div class="mt"><b style="font-size:14.5px">הברזים ממופים?</b>${seg('wMap',['כן','חלקית','לא','לא ידוע'],T.wMap)}</div><div class="mt"><b style="font-size:14.5px">גיבוי חשמל למשאבות?</b>${seg('wGen',['כן','לא','לא ידוע'],T.wGen)}</div>${inp('wNote','הערות')}</div>
   <div id="wIss"></div><p class="note pad mt">הנתונים נשמרים רק במכשיר הזה ונכנסים לניתוח ולתוכנית.</p>${U.foot()}</section>`;
  const save=()=>{E.saveSite(T);iss()};
  const iss=()=>{const w=E.waterIssues();$('#wIss').innerHTML=w.length?`<div class="blk mt"><h3>מה עולה מאפיון המים</h3><ul>${w.map(([k,t])=>`<li><span class="tag ${k==='ok'?'g':''}">${k==='ok'?'תקין':'פער'}</span> ${esc(t)}</li>`).join('')}</ul></div>`:''};iss();
  $$('.seg[data-k]').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;$$('button',s).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});if(k.startsWith('q.'))T.q[k.slice(2)]=b.textContent;else T[k]=b.textContent;save()});
  $$('[data-f]').forEach(n=>n.oninput=n.onchange=()=>{T[n.dataset.f]=n.value;save()});
  $$('[data-fm]').forEach(n=>n.onchange=()=>{T.fm=$$('[data-fm]').filter(x=>x.checked).map(x=>x.value);save()});
  return{tab:'more',title:'תיק היישוב'}});

/* ---------- more ---------- */
let installEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e});
U.route('more',()=>{const t=E.tier(),code=E.code(),wa=E.paid2().length&&window.YD.WA,standalone=matchMedia('(display-mode: standalone)').matches;
  const li=(ic,b,s,attr)=>`<${attr.startsWith('href')?'a':'button'} class="li" ${attr}><span class="ic">${i(ic)}</span><div><b>${b}</b><span>${s}</span></div><span class="chev">${i('chev')}</span></${attr.startsWith('href')?'a':'button'}>`;
  $('#app').innerHTML=`<section class="view"><header class="bar"><div class="grow">${U.logo(46)}</div></header>
   <h2 class="sec">הגדרות</h2><div class="list">
    <button class="li" id="mTheme" role="switch" aria-checked="${U.theme()==='day'}"><span class="ic">${i(U.theme()==='day'?'sun':'moon')}</span><div><b>מצב יום</b><span>תצוגה בהירה לשמש חזקה בשטח</span></div><span class="sw ${U.theme()==='day'?'on':''}"></span></button>
    <button class="li" id="mHap" role="switch" aria-checked="${E.LS.get('mf2_hap')!=='0'}"><span class="ic">${i('phone')}</span><div><b>רטט במגע</b><span>במכשירי אנדרואיד</span></div><span class="sw ${E.LS.get('mf2_hap')!=='0'?'on':''}"></span></button>
    ${standalone?'':li('dl','התקנה למסך הבית','פותחים כמו אפליקציה, עובד גם בלי קליטה','id="mInst"')}
   </div>
   <h2 class="sec">הכלים</h2><div class="list">${li('folder','תיק היישוב','מוכנות, מים, מכפילי כוח','data-go="/site"')}${li('book','עקרונות ומקורות','המסמכים הרשמיים שעליהם נשענת כל המלצה','data-go="/principles"')}${li('tools','השירותים שלנו','ביצוע עבודות, סקרים, פיקוח והדרכה','data-go="/services"')}${li('wind','הבית שלך היום','רמת הסכנה היום וכיוון הספוטים','data-go="/today"')}</div>
   <h2 class="sec">החשבון</h2><div class="list">
    ${li('key',code?'קוד גישה פעיל':'קוד גישה',code?'לחצו כדי להחליף קוד':'האפליקציה פתוחה למנויים וללקוחות','id="mCode"')}
    ${li('star',t==='full'?'התוכנית המלאה פתוחה':'כבר שילמתם?',t==='full'?'כולל מכתבים ופתרונות חלופיים':'הזינו מייל וקוד לפתיחה','id="mRedeem"')}
    ${wa?`<a class="li" href="https://wa.me/${esc(String(window.YD.WA).replace(/\D/g,''))}" target="_blank" rel="noopener"><span class="ic">${i('wa')}</span><div><b>כתבו למייסד בוואטסאפ</b><span>זמין ללקוחות דוח מומחה וסיור שטח</span></div><span class="chev">${i('chev')}</span></a>`:''}
   </div>
   <h2 class="sec">Modern Forest</h2><div class="list">${li('user','על המייסד','שכיהן כקצין היערות הארצי','id="mAbout"')}${li('mail','צרו קשר',U.MAIL,`href="${U.mailto('פנייה מיערה – Modern Forest')}"`)}${li('shield','פרטיות','מה נשמר ואיפה',`href="${esc(C.company.privacy)}" target="_blank" rel="noopener"`)}${li('info','תנאי שימוש','',`href="${esc(C.company.terms)}" target="_blank" rel="noopener"`)}</div>
   <p class="note pad mt" style="text-align:center">${esc(C.company.copyright)}</p>${U.foot()}</section>`;
  $('#mTheme').onclick=()=>{U.setTheme(U.theme()==='day'?'night':'day');U.render()};
  $('#mHap').onclick=()=>{E.LS.set('mf2_hap',E.LS.get('mf2_hap')==='0'?'1':'0');U.render();U.vib(20)};
  $('#mInst')&&($('#mInst').onclick=async()=>{if(installEv){installEv.prompt();await installEv.userChoice;installEv=null}else U.sheet(`<h2>התקנה למסך הבית</h2><p class="lead mt">באנדרואיד (Chrome): תפריט ⋮ ← „הוספה למסך הבית״ או „התקנת אפליקציה״.</p><p class="lead mt">באייפון (Safari): כפתור השיתוף ← „הוספה למסך הבית״.</p><button class="btn fire wide mt2" data-x>הבנתי</button>`)});
  $('#mCode').onclick=()=>U.gate();$('#mRedeem').onclick=()=>U.redeemSheet();$('#mAbout').onclick=U.about;return{title:'עוד'}});

U.about=()=>{const a=C.about,s=C.sheetAbout;U.sheet(`<span class="kick"><i></i>${esc(a.kick)}</span><h2 style="margin-top:12px">${esc(a.name)}</h2><p class="note">${esc(a.role)}</p>
  <ul class="mt" style="list-style:none;display:grid;gap:8px">${a.bullets.map(b=>`<li class="row" style="align-items:flex-start;gap:10px"><span class="tag" style="padding:3px 7px">${i('check').replace('<svg','<svg style="width:14px;height:14px"')}</span><span>${esc(b)}</span></li>`).join('')}</ul>
  ${s.p.map(p=>`<p class="lead mt">${esc(p)}</p>`).join('')}<a class="btn fire wide mt2" href="${U.mailto('פנייה למייסד – Modern Forest')}">${i('mail')}כתבו לנו</a>`)};
})();
