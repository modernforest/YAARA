/* Modern Forest · יערה app2 · letters to authorities and felling-licence request (full plan only, as in app/) */
(function(){
'use strict';
const U=window.UI,E=window.ENG,Y=window.YD,C=Y.C,L=Y.L,S=E.S,{esc,i,$,$$}=U;
const full=()=>E.tier()==='full'||!!(window.V3A&&V3A.letterOnly());
const gateSheet=()=>{const g=L.gate;U.sheet(`<span class="tag y">${i('lock').replace('<svg','<svg style="width:13px;height:13px;margin-inline-end:4px"')}${esc(g.tag.replace(/^\S+\s/,''))}</span><h2 style="margin-top:12px">${esc(g.h)}</h2><p class="lead mt">${esc(g.p)}</p>
  <button class="btn fire wide mt2" id="lgGo">${esc(g.go)}</button><button class="btn ghost wide mt" id="lgR">${i('key')}${esc(C.pricingV2.V.paid)}</button>`);$('#lgGo').onclick=()=>{U.close(true);U.buy()};$('#lgR').onclick=U.redeemSheet};
U.letterGate=gateSheet;
const ORDER=['tour','water','authority','kkl','appeal','roads','rtg'];
const ICON={tour:'flame',water:'drop',authority:'home',kkl:'tree',appeal:'axe',roads:'map',rtg:'shield'};

U.route('letters',({parts})=>{const k=parts[1];if(k==='cut')return window.V3A?V3A.fellView():cut();if(k&&L.types[k])return form(k);
  $('#app').innerHTML=`<section class="view">${U.bar('מכתבים לרשויות','מכתב רשמי ומנומק, מוכן לשליחה, לכל גורם אחראי',{back:false})}
   ${full()?'':`<div class="card warm mt"><div class="row" style="align-items:flex-start"><span style="color:var(--amber)">${i('lock')}</span><div><b>${esc(L.gate.h)}</b><p class="note" style="margin-top:4px">${esc(L.gate.p)}</p></div></div><button class="btn fire wide mt" id="lBuy">${esc(L.gate.go)}</button></div>`}
   <div class="lgrid mt">${ORDER.map(k=>{const t=L.tiles[k];return `<button class="lt" data-k="${k}">${full()?'':`<span class="lk">${i('lock')}</span>`}<span class="ico">${i(ICON[k])}</span><b>${esc(t[1])}</b><span>${esc(t[2])}</span></button>`}).join('')}
    <button class="lt" data-k="cut"><span class="ico">${i("axe")}</span><b>רישיון כריתה</b><span>טופס בקשה ל־Modern Forest</span></button></div>
   <div class="card mt2"><h3>${esc(L.afterLetter.escort.b)}</h3><p class="note" style="margin-top:6px">${esc(L.afterLetter.escort.s)}</p><a class="btn line wide mt" href="${U.mailto('ליווי מול הרשויות – Modern Forest')}">${i('mail')}${esc(L.afterLetter.escort.btn)}</a></div>${U.foot()}</section>`;
  $$('.lt').forEach(b=>b.onclick=()=>{if(!full()&&b.dataset.k!=='cut')return gateSheet();U.go('/letters/'+b.dataset.k)});$('#lBuy')&&($('#lBuy').onclick=gateSheet);return{title:'מכתבים'}});

function tplLetter(k,d){const t=L.types[k],dt=new Date().toLocaleDateString('he-IL');const town=d.town||'היישוב';
 const intro={tour:`אני פונה אליכם בשם תושבי ${town}, יישוב הגובל ביער, בבקשה לקיים סיור משותף ביישוב לבחינת ההיערכות להגנה מאש לקראת עונת השריפות.`,
  water:`אני פונה אליכם בעניין רשת המים לכיבוי אש ב${town}, יישוב הגובל ביער. לצורך היערכות היישוב לעונת השריפות, אבקש את סיועכם בנושאים הבאים.`,
  appeal:`הנני מגיש/ה השגה על סירוב לבקשת כריתה${d.ref?' ('+d.ref+')':''} עבור עץ ב${d.loc||town}, ${town}. הבקשה הוגשה מטעמי הגנה מאש על בית מגורים ביישוב הגובל ביער.`,
  authority:`אני פונה אליכם כתושב/ת ${town}, יישוב הגובל ביער, בבקשה לוודא את היערכות הרשות להגנה מאש לקראת הקיץ${d.loc?', ובפרט באזור '+d.loc:''}.`,
  kkl:`אני פונה אליכם כתושב/ת ${town} בעניין שטח היער הגובל ביישוב${d.loc?' באזור '+d.loc:''}. שטח זה מצוי באחריותכם, ולקראת עונת השריפות אבקש לבצע בו את הפעולות הבאות.`,
  roads:`אני פונה אליכם בעניין קטע הדרך${d.loc?' '+d.loc:''} הגובל ביער סמוך ל${town}. הדרך משמשת לגישת כוחות כיבוי ולפינוי תושבים, ולכן חשוב שצידיה יהיו נקיים מחומר דליק.`,
  rtg:`אני פונה אליכם כתושב/ת ${town} בעניין גבול השמורה הסמוך ליישוב${d.loc?' באזור '+d.loc:''}, לקראת עונת השריפות.`}[k];
 const basis=k==='water'?L.basis.water:L.basis.default;const items=d.asks.map((a,n)=>`${n+1}. ${a}`).join('\n');
 return `${dt}\n\nלכבוד\n${d.to?d.to+'\n':''}${t.to}\n\nהנדון: ${t.sub} – ${town}\n\nשלום רב,\n\n${intro}\n\n${items?'מבוקש:\n'+items+'\n\n':''}${d.more?d.more+'\n\n':''}${basis}\n\n${L.closing}\n\nבכבוד רב,\n${d.name||'________'}${d.role?'\n'+d.role:''}\n${[d.addr,town].filter(Boolean).join(', ')}${d.tel?'\nטלפון: '+d.tel:''}${d.mail?'\nדוא״ל: '+d.mail:''}`}

const out=(letter,subj,k)=>{const o=$('#lOut');o.innerHTML=`<h2 class="sec">המכתב מוכן</h2><div class="paper" id="lTxt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="המכתב, אפשר לערוך">${esc(letter)}</div><p class="note pad mt">אפשר לערוך את הטקסט ישירות לפני השליחה.</p>
  <div class="row pad mt" style="flex-wrap:wrap"><button class="btn fire" id="lCp">${i('copy')}העתקה</button><a class="btn ghost" id="lMl">${i('mail')}במייל</a><a class="btn ghost" id="lWa" target="_blank" rel="noopener">${i('wa')}בוואטסאפ</a></div>`;
  const txt=()=>$('#lTxt').innerText;$('#lCp').onclick=()=>U.copy(txt());$('#lMl').onclick=()=>{location.href=`mailto:?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt())}`};$('#lWa').onclick=e=>{e.currentTarget.href='https://wa.me/?text='+encodeURIComponent(txt())};
  o.scrollIntoView({behavior:'smooth',block:'start'});U.vib([10,40,10])};

function form(k){if(!full()){setTimeout(gateSheet,50);return U.go('/letters',true)}const t=L.types[k],T=E.site();
  const fld=([id,l])=>id==='lLoc'&&!t.loc?'':`<label class="f">${esc(l.replace(' (רק כש-loc=true)',''))}<input class="in" id="${id}" ${id==='lMail'?'type="email" autocomplete="email"':id==='lTel'?'type="tel" autocomplete="tel"':id==='lName'?'autocomplete="name"':''} value="${esc(id==='lTown'?S.town&&!S.demo?S.town:'':'')}"></label>`;
  $('#app').innerHTML=`<section class="view">${U.bar('מכתב אל: '+t.to,t.sub,{})}
   <div class="card mt"><h3>מה מבקשים?</h3><p class="note">אפשר לסמן כמה</p>${t.ask.map((a,n)=>`<label class="chk"><input type="checkbox" value="${n}" ${n<2?'checked':''}>${esc(Array.isArray(a)?a[0]:a)}</label>`).join('')}${(t.extra||[]).map(([id,l])=>`<label class="f">${esc(l)}<input class="in" id="${id}"></label>`).join('')}</div>
   <div class="card"><h3>הפרטים שלכם</h3><div class="mt">${L.formFields.map(fld).join('')}</div></div>
   <div class="pad mt"><button class="btn fire wide" id="lGo">${i('mail')}כתבו לי את המכתב</button><p class="err" id="lErr" role="alert"></p></div><div id="lOut"></div>${U.foot()}</section>`;
  $('#lGo').onclick=async()=>{const v=id=>($('#'+id)?.value||'').trim();const d={name:v('lName'),role:v('lRole'),town:v('lTown'),addr:v('lAddr'),tel:v('lTel'),mail:v('lMail'),to:v('lTo'),loc:v('lLoc'),more:v('lMore'),ref:v('lRef'),asks:$$('.card input[type=checkbox]:checked').map(c=>{const a=t.ask[+c.value];return Array.isArray(a)?a[0]:a})};
    if(!d.name||!d.town){$('#lErr').textContent='חסר: שם ויישוב';return}$('#lErr').textContent='';let letter=tplLetter(k,d);const b=$('#lGo');
    if(E.code()){b.disabled=true;b.innerHTML='<span class="spin"></span>Modern Forest כותבת את המכתב…';
      try{const r=await E.sample(`נסח בעברית מכתב רשמי, מנומס, ענייני וקצר (עד 250 מילים) אל: ${t.to}. נושא: ${t.sub}. נתוני השולח והבקשה: ${JSON.stringify(d)}. בסס את הבקשה על ${k==='water'?'הוראת נציב כבאות והצלה 529 ועל כללי המים (אספקת מים לכבאות והצלה) 2018 – למשל ברזי כיבוי במעטפת הגנה במרחק שלא יעלה על 80 מ׳ זה מזה':'העקרונות המקצועיים המנחים להגנה על יישובים סמוכי יער וחורש (כב״ה, מרץ 2023): '+E.RULES.slice(0,500)}. התייחס לעיתוי לפני עונת השריפות${k==='authority'?' (ניקוש עשבייה אחרי סוף פסח, אלא אם הצמחייה כבר הצהיבה)':''}. אל תמציא סעיפי חוק, מספרים, תאריכים או פרטים שלא נמסרו. כלול תאריך היום ${new Date().toLocaleDateString('he-IL')}, "לכבוד", "הנדון", גוף, וחתימה עם פרטי השולח. החזר JSON בלבד: {"letter":"המכתב המלא"}`,{modelTier:'default'});
        const j=E.parse(r.text);if(j&&j.letter&&j.letter.length>80)letter=j.letter}catch(_){}
      b.disabled=false;b.innerHTML=`${i('mail')}כתבו לי את המכתב`}
    out(letter,t.sub+' – '+d.town,k)};
  return{tab:'letters',title:'מכתב'}}

/* felling-licence request */
function cut(){if(!full()){setTimeout(gateSheet,50);return U.go('/letters',true)}const ct=C.cuttingTab;let region=ct.regions[1];const shots=[null,null,null];
  $('#app').innerHTML=`<section class="view">${U.bar(ct.title,ct.lead.replace('ויערה תנסח','ו־Modern Forest תנסח'))}
   <div class="card mt"><h3>שלוש תמונות של העץ</h3><div class="g2 mt" style="grid-template-columns:repeat(3,1fr)">${ct.shots.map(([a,b],n)=>`<label class="drop" for="s${n}" style="margin:0;padding:12px 6px;min-height:120px;position:relative;overflow:hidden" id="sh${n}"><b style="font-size:15px">${esc(a)}</b><p class="note">${esc(b)}</p><input class="hf" type="file" id="s${n}" accept="image/*" capture="environment"></label>`).join('')}</div></div>
   <div class="card"><h3>מחוז</h3><div class="seg" id="rg">${ct.regions.map(r=>`<button type="button" class="${r===region?'on':''}">${esc(r)}</button>`).join('')}</div>
    <h3 class="mt">הסיבות</h3>${C.cuttingReasons.map((r,n)=>`<label class="chk"><input type="checkbox" value="${n}">${esc(r)}</label>`).join('')}</div>
   <div class="card"><div class="g2">${['cTown','cLoc','cSp','cN','cH','cD','cName','cTel'].map((id,n)=>`<label class="f">${esc(ct.fields[n])}<input class="in" id="${id}" ${n>=3&&n<=5?'inputmode="decimal"':''} value="${esc(id==='cTown'&&S.town&&!S.demo?S.town:'')}"></label>`).join('')}</div><label class="f mt">פרטים נוספים<textarea class="in" id="cMore"></textarea></label></div>
   <div class="pad mt"><button class="btn fire wide" id="cGo">${i('axe')}הכינו לי את הבקשה</button><p class="err" id="cErr" role="alert"></p></div><div id="lOut"></div>
   <div class="card mt"><p class="note">${esc(ct.submitNote)}</p></div>${U.foot()}</section>`;
  $$('#rg button').forEach(b=>b.onclick=()=>{region=b.textContent;$$('#rg button').forEach(x=>x.classList.toggle('on',x===b))});
  [0,1,2].forEach(n=>$('#s'+n).onchange=async e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.src=URL.createObjectURL(f);await im.decode().catch(()=>{});const c=document.createElement('canvas'),k=Math.min(1,1400/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);shots[n]=c;
    const el=$('#sh'+n);el.querySelector('img')?.remove();const g=document.createElement('img');g.src=c.toDataURL('image/jpeg',.7);g.alt='';g.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';el.appendChild(g)});
  $('#cGo').onclick=async()=>{const v=id=>$('#'+id).value.trim();const rs=$$('.chk input:checked').map(c=>C.cuttingReasons[+c.value]);
    const d={town:v('cTown'),loc:v('cLoc'),sp:v('cSp'),n:v('cN'),h:v('cH'),dist:v('cD'),name:v('cName'),tel:v('cTel'),more:v('cMore'),rs};
    const miss=[];if(!shots.every(Boolean))miss.push('שלוש תמונות');if(!d.town)miss.push('יישוב');if(!rs.length&&!d.more)miss.push('סיבה אחת לפחות');if(miss.length){$('#cErr').textContent='חסר: '+miss.join(', ');return}$('#cErr').textContent='';
    let letter=`לכבוד\nפקיד היערות האזורי – מחוז ${region}\n\nהנדון: בקשה לרישיון כריתה מטעמי הגנה מאש – ${d.town}${d.loc?', '+d.loc:''}\n\nאבקש רישיון לכריתת ${d.n||1} ${d.sp||'עצים'}${d.h?' בגובה של כ־'+d.h+' מ׳':''}${d.dist?', במרחק של כ־'+d.dist+' מ׳ מהמבנה הקרוב':''}.\n\nנימוקים:\n${rs.map(r=>'• '+r).join('\n')}${d.more?'\n• '+d.more:''}\n\nהבקשה נועדה ליישם את העקרונות המנחים להגנה על יישובים סמוכי יער מפני דליקות. מצורפות שלוש תמונות של העץ: מקרוב, לגובה ומרחוק.\n\nבכבוד רב,\n${d.name||''}${d.tel?'\nטלפון: '+d.tel:''}`;
    const b=$('#cGo');if(E.code()){b.disabled=true;b.innerHTML='<span class="spin"></span>Modern Forest מנסחת ובודקת את התמונות…';
      try{const imgs=await Promise.all(shots.map(c=>E.blobOf(c,1024)));const r=await E.sample(`נסח בעברית מכתב רשמי, ענייני וקצר לפקיד היערות האזורי – מחוז ${region} – בבקשה לרישיון כריתה לפי פקודת היערות, מטעמי הגנה מאש על יישוב סמוך יער. מצורפות 3 תמונות: מקרוב, לגובה ומרחוק. אם התמונות מאפשרות, הוסף הערכה זהירה של מין העץ, גובהו ומצבו, וציין שזו הערכה מתמונה. נתונים: ${JSON.stringify(d)}. בסס את הנימוקים על העקרונות המנחים: ${E.RULES.slice(0,600)}. אל תמציא מספרי רישיון, תאריכים או פרטים שלא נמסרו. החזר JSON בלבד: {"subject":"...","letter":"גוף המכתב עם פתיחה וחתימה","treeNote":"הערכת העץ מהתמונות או null"}`,{modelTier:'default',images:imgs});
        const j=E.parse(r.text);if(j&&j.letter)letter=(j.subject?'הנדון: '+j.subject+'\n\n':'')+j.letter+(j.treeNote?'\n\nהערכת העץ מהתמונות: '+j.treeNote:'')}catch(_){}
      b.disabled=false;b.innerHTML=`${i('axe')}הכינו לי את הבקשה`}
    out(letter,'בקשה לרישיון כריתה – '+d.town,'cut')};
  return{tab:'letters',title:'רישיון כריתה'}}
})();
