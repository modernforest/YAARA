{
/* mfxHold: "what you now hold" card on the results sheet. Idempotent. */
if(!document.documentElement.__mfxHoldOn){document.documentElement.__mfxHoldOn=1;
const T={
he:{k:'מה יש לכם עכשיו ביד',h:n=>n+' פערים מול העקרונות המנחים. לכל פער יש כתובת.',lead:'מדידה מול כללים רשמיים, עם הגורם שאחראי לתקן כל פער.',g:'פערים מול העקרונות',b:'גורמים אחראים',d:'ימים עד 1 במאי',s:'הפערים, לפי דחיפות',u:'דחוף מאוד',r:'אחראי:',tbd:'לבירור',a:'לדרוש:',aw:'בדיקת לחץ וספיקה בכתב, ולוח זמנים להשלמה לפני 1 במאי',ag:'התחייבות בכתב ללוח זמנים לביצוע, לפני 1 במאי',w:'מועד מומלץ:',m:n=>'ועוד '+n+' פערים בתוכנית המלאה',btn:'הכינו מכתבים לרשויות'},
en:{k:'What you now hold',h:n=>n+' gaps against the official guiding principles. Each gap has an address.',lead:'Measured against official rules, with the body responsible for fixing each gap.',g:'gaps vs. the principles',b:'responsible bodies',d:'days to 1 May',s:'The gaps, by urgency',u:'Very urgent',r:'Responsible:',tbd:'to be confirmed',a:'Demand:',aw:'a written pressure and flow test, and a schedule to complete before 1 May',ag:'a written commitment to a work schedule, before 1 May',w:'Recommended timing:',m:n=>n+' more gaps in the full plan',btn:'Prepare letters to the authorities'},
ar:{k:'ما الذي بين أيديكم الآن',h:n=>n+' فجوات مقابل المبادئ التوجيهية الرسمية. لكل فجوة عنوان.',lead:'قياس مقابل قواعد رسمية، مع الجهة المسؤولة عن إصلاح كل فجوة.',g:'فجوات مقابل المبادئ',b:'جهات مسؤولة',d:'يومًا حتى 1 أيار',s:'الفجوات حسب الإلحاح',u:'عاجل جدًا',r:'المسؤول:',tbd:'للتحقق',a:'المطالبة:',aw:'فحص مكتوب للضغط والتدفق، وجدول زمني للإكمال قبل 1 أيار',ag:'التزام مكتوب بجدول زمني للتنفيذ، قبل 1 أيار',w:'الموعد الموصى به:',m:n=>'و'+n+' فجوات أخرى في الخطة الكاملة',btn:'جهّزوا رسائل إلى السلطات'},
es:{k:'Lo que ahora tienen en la mano',h:n=>n+' brechas frente a los principios rectores oficiales. Cada brecha tiene un responsable.',lead:'Medido frente a normas oficiales, con el organismo responsable de corregir cada brecha.',g:'brechas frente a los principios',b:'organismos responsables',d:'días hasta el 1 de mayo',s:'Las brechas, por urgencia',u:'Muy urgente',r:'Responsable:',tbd:'por confirmar',a:'Exigir:',aw:'una prueba escrita de presión y caudal, y un calendario para completarlo antes del 1 de mayo',ag:'un compromiso escrito con un calendario de ejecución, antes del 1 de mayo',w:'Momento recomendado:',m:n=>n+' brechas más en el plan completo',btn:'Preparar cartas a las autoridades'},
pt:{k:'O que vocês têm agora nas mãos',h:n=>n+' lacunas face aos princípios orientadores oficiais. Cada lacuna tem um responsável.',lead:'Medido face a regras oficiais, com a entidade responsável por corrigir cada lacuna.',g:'lacunas face aos princípios',b:'entidades responsáveis',d:'dias até 1 de maio',s:'As lacunas, por urgência',u:'Muito urgente',r:'Responsável:',tbd:'a confirmar',a:'Exigir:',aw:'um teste escrito de pressão e caudal, e um calendário para concluir antes de 1 de maio',ag:'um compromisso escrito com um calendário de execução, antes de 1 de maio',w:'Momento recomendado:',m:n=>'mais '+n+' lacunas no plano completo',btn:'Preparar cartas às autoridades'},
ka:{k:'რა გაქვთ ახლა ხელში',h:n=>n+' ხარვეზი ოფიციალურ სახელმძღვანელო პრინციპებთან შედარებით. ყველა ხარვეზს აქვს მისამართი.',lead:'გაზომილია ოფიციალურ წესებთან შედარებით, თითოეული ხარვეზის გამოსწორებაზე პასუხისმგებელი უწყებით.',g:'ხარვეზი პრინციპებთან',b:'პასუხისმგებელი უწყება',d:'დღე 1 მაისამდე',s:'ხარვეზები, სისწრაფის მიხედვით',u:'ძალიან სასწრაფო',r:'პასუხისმგებელი:',tbd:'დასაზუსტებელი',a:'მოითხოვეთ:',aw:'წნევისა და ხარჯის წერილობითი შემოწმება და დასრულების გრაფიკი 1 მაისამდე',ag:'წერილობითი ვალდებულება სამუშაოების გრაფიკზე, 1 მაისამდე',w:'რეკომენდებული დრო:',m:n=>'კიდევ '+n+' ხარვეზი სრულ გეგმაში',btn:'მოამზადეთ წერილები უწყებებისთვის'},ja:{mo:1,k:'今あなたの手にあるもの',h:n=>'公式の指針に対する不足点が'+n+'件。すべての不足点に担当先があります。',lead:'公式の基準に照らして測定し、各不足点の是正を担当する機関を示しています。',g:'指針に対する不足点',b:'担当機関',d:'2月1日までの日数',s:'不足点(緊急度順)',u:'非常に緊急',r:'担当:',tbd:'要確認',a:'求めること:',aw:'書面による水圧・水量の試験と、2月1日までに完了する日程',ag:'2月1日までの作業日程を書面で約束すること',w:'推奨時期:',m:n=>'完全な計画にはさらに'+n+'件の不足点',btn:'行政あての文書を準備'},hr:{mo:5,k:'Što sada imate u rukama',h:n=>n+' nedostataka u odnosu na službena načela. Svaki nedostatak ima adresu.',lead:'Izmjereno prema službenim pravilima, uz tijelo odgovorno za otklanjanje svakog nedostatka.',g:'nedostataka prema načelima',b:'odgovorna tijela',d:'dana do 1. lipnja',s:'Nedostaci prema hitnosti',u:'Vrlo hitno',r:'Odgovorno:',tbd:'treba potvrditi',a:'Zahtjev:',aw:'pisano ispitivanje tlaka i protoka te rokovnik za završetak prije 1. lipnja',ag:'pisana obveza o rokovniku radova, prije 1. lipnja',w:'Preporučeno vrijeme:',m:n=>n+' nedostataka više u potpunom planu',btn:'Pripremi dopise institucijama'},ko:{mo:1,k:'지금 손에 쥔 것',h:n=>'공식 지침 대비 부족한 점 '+n+'건. 모든 부족한 점에는 담당 기관이 있습니다.',lead:'공식 기준으로 측정하고, 각 부족한 점을 고칠 책임 기관을 함께 표시했습니다.',g:'지침 대비 부족한 점',b:'책임 기관',d:'2월 1일까지 남은 날',s:'부족한 점(긴급도순)',u:'매우 긴급',r:'담당:',tbd:'확인 필요',a:'요청:',aw:'서면 수압·유량 시험과 2월 1일 전 완료 일정',ag:'2월 1일 전 작업 일정에 대한 서면 약속',w:'권장 시기:',m:n=>'완전한 계획에는 부족한 점 '+n+'건 더',btn:'기관에 보낼 공문 준비'},fr:{mo:5,k:'Ce que vous avez maintenant entre les mains',h:n=>n+' écarts par rapport aux principes officiels. Chaque écart a un destinataire.',lead:'Mesuré par rapport aux règles officielles, avec l’organisme chargé de corriger chaque écart.',g:'écarts par rapport aux principes',b:'organismes responsables',d:'jours avant le 1er juin',s:'Les écarts, par urgence',u:'Très urgent',r:'Responsable :',tbd:'à confirmer',a:'Demande :',aw:'un essai écrit de pression et de débit, et un calendrier pour terminer avant le 1er juin',ag:'un engagement écrit sur un calendrier de travaux, avant le 1er juin',w:'Période conseillée :',m:n=>n+' écarts de plus dans le plan complet',btn:'Préparer les courriers aux autorités'},tr:{mo:5,k:'Şu anda elinizde olan',h:n=>'Resmî ilkelere göre '+n+' eksik. Her eksiğin bir muhatabı var.',lead:'Resmî kurallara göre ölçüldü; her eksiği gidermekten sorumlu kurumla birlikte.',g:'ilkelere göre eksik',b:'sorumlu kurum',d:'1 Haziran’a kalan gün',s:'Aciliyete göre eksikler',u:'Çok acil',r:'Sorumlu:',tbd:'teyit edilecek',a:'Talep:',aw:'yazılı bir basınç ve debi testi ve 1 Haziran’dan önce bitecek bir takvim',ag:'1 Haziran’dan önce bir iş takvimine yazılı taahhüt',w:'Önerilen zaman:',m:n=>'Eksiksiz planda '+n+' eksik daha',btn:'Kurumlara yazıları hazırlayın'},de:{mo:2,k:'Was Sie jetzt in der Hand haben',h:n=>n+' Lücken gegenüber den amtlichen Leitgrundsätzen. Jede Lücke hat einen Adressaten.',lead:'Gemessen an den amtlichen Regeln, mit der Stelle, die für die Behebung jeder Lücke zuständig ist.',g:'Lücken gegenüber den Grundsätzen',b:'zuständige Stellen',d:'Tage bis zum 1. März',s:'Die Lücken nach Dringlichkeit',u:'Sehr dringend',r:'Zuständig:',tbd:'noch zu klären',a:'Forderung:',aw:'eine schriftliche Druck- und Mengenprüfung und ein Zeitplan bis vor dem 1. März',ag:'eine schriftliche Zusage zu einem Arbeitszeitplan, vor dem 1. März',w:'Empfohlener Zeitpunkt:',m:n=>n+' weitere Lücken im vollständigen Plan',btn:'Schreiben an die Behörden vorbereiten'},it:{mo:5,k:'Cosa avete ora in mano',h:n=>n+' carenze rispetto ai principi guida ufficiali. Ogni carenza ha un destinatario.',lead:'Misurato rispetto alle regole ufficiali, con l’ente responsabile di correggere ogni carenza.',g:'carenze rispetto ai principi',b:'enti responsabili',d:'giorni al 1º giugno',s:'Le carenze, per urgenza',u:'Molto urgente',r:'Responsabile:',tbd:'da confermare',a:'Richiesta:',aw:'una prova scritta di pressione e portata, e un calendario per finire prima del 1º giugno',ag:'un impegno scritto su un calendario dei lavori, prima del 1º giugno',w:'Periodo consigliato:',m:n=>n+' carenze in più nel piano completo',btn:'Preparate le lettere agli enti'},el:{mo:4,k:'Τι έχετε τώρα στα χέρια σας',h:n=>n+' ελλείψεις σε σχέση με τις επίσημες κατευθυντήριες αρχές. Κάθε έλλειψη έχει αποδέκτη.',lead:'Μετρημένο με βάση τους επίσημους κανόνες, μαζί με τον φορέα που είναι υπεύθυνος να διορθώσει κάθε έλλειψη.',g:'ελλείψεις σε σχέση με τις αρχές',b:'υπεύθυνοι φορείς',d:'ημέρες ως την 1η Μαΐου',s:'Οι ελλείψεις, κατά σειρά επείγοντος',u:'Πολύ επείγον',r:'Υπεύθυνος:',tbd:'προς επιβεβαίωση',a:'Αίτημα:',aw:'γραπτή δοκιμή πίεσης και παροχής και χρονοδιάγραμμα ολοκλήρωσης πριν την 1η Μαΐου',ag:'γραπτή δέσμευση για χρονοδιάγραμμα εργασιών, πριν την 1η Μαΐου',w:'Προτεινόμενος χρόνος:',m:n=>n+' ακόμα ελλείψεις στο πλήρες σχέδιο',btn:'Ετοιμάστε επιστολές προς τις αρχές'},
ru:{k:'Что у вас теперь на руках',h:n=>n+' несоответствий официальным руководящим принципам. У каждого есть адресат.',lead:'Измерено по официальным правилам, с указанием органа, ответственного за устранение.',g:'несоответствий принципам',b:'ответственных органов',d:'дней до 1 мая',s:'Несоответствия по срочности',u:'Очень срочно',r:'Ответственный:',tbd:'уточнить',a:'Требовать:',aw:'письменную проверку давления и расхода и график завершения до 1 мая',ag:'письменное обязательство по графику работ до 1 мая',w:'Рекомендуемый срок:',m:n=>'ещё '+n+' несоответствий в полном плане',btn:'Подготовить письма в органы власти'}};
const WATER=/מים|ברז|water|hydrant|agua|hidrante|água|ماء|مياه|حنفي|вод|гидрант|წყალ|ჰიდრანტ|水|消火栓|給水|νερ|κρουν|υδροληψ|acqua|idrant|rifornim|wasser|hydrant|entnahme|su |hidrant|ikmal|eau|poteau|remplissage|용수|소화전|급수|vod|hidrant|punjen/i;
const UNK=/^(לא ידוע|unknown|غير معروف|desconocido|desconhecido|უცნობი|неизвестно|-|—)?$/i;
const RESP=/אחראי על השטח|responsible|مسؤول|responsable|responsável|პასუხისმგებ|отвечает/i;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
const lang=()=>{const l=(document.documentElement.lang||'he').slice(0,2).toLowerCase();return T[l]?l:'he'};
function days(){const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate());const mo=(T[lang()]&&T[lang()].mo!=null)?T[lang()].mo:4;let m=new Date(n.getFullYear(),mo,1);if(t0>=m)m=new Date(n.getFullYear()+1,mo,1);return Math.round((m-t0)/864e5)}
function fromDom(bd){
  const actions=[];
  bd.querySelectorAll('ul.acts > li > div').forEach(d=>{
    if(!d.querySelector(':scope > br')||!d.querySelector(':scope > span.pill.p1, :scope > span.pill.p2, :scope > span.pill.p3'))return;
    let text='',after=false;
    d.childNodes.forEach(n=>{if(n.nodeName==='BR'){after=true;return}if(after&&n.nodeType===3)text+=n.textContent});
    text=clean(text);if(!text)return;
    const o=d.querySelector(':scope > span.pill[style*="2f7bf5"]'),b=d.querySelector(':scope > b'),w=d.querySelector(':scope > .when b');
    actions.push({text,type:b?clean(b.textContent):'',owner:o?clean(o.textContent):'',when:w?clean(w.textContent):''});
  });
  const landOwners=[];
  bd.querySelectorAll('.sec').forEach(s=>{const h=s.querySelector('h3');if(!h||!RESP.test(h.textContent))return;
    s.querySelectorAll('ul > li').forEach(li=>{const b=li.querySelector('b');if(b)landOwners.push({owner:clean(b.textContent)})})});
  return {actions,landOwners};
}
function data(bd){
  const S0=window.__MFS;
  if(S0&&S0.ai&&Array.isArray(S0.ai.actions))return {actions:S0.ai.actions,landOwners:S0.ai.landOwners||[],town:S0.town};
  const d=fromDom(bd);const t=document.getElementById('geTown');d.town=t&&t.value;return d;
}
function css(){if(document.getElementById('mfxHoldCss'))return;const st=document.createElement('style');st.id='mfxHoldCss';st.textContent=`
html body #mfxHold{background:#101A13;border:1px solid rgba(238,235,223,.12);border-radius:20px;padding:20px 18px;margin:16px 0;color:#EEEBDF;font-family:inherit;line-height:1.45;text-align:start}
html body #mfxHold *{box-sizing:border-box}
html body #mfxHold .mh-k{color:#9DA894;font-size:13px;font-weight:700;letter-spacing:.02em;margin:0 0 6px}
html body #mfxHold .mh-h{font-size:21px;font-weight:800;line-height:1.25;margin:0 0 8px;color:#EEEBDF}
html body #mfxHold .mh-l{color:#9DA894;font-size:14px;margin:0 0 16px}
html body #mfxHold .mh-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 20px}
html body #mfxHold .mh-st>div{border:1px solid rgba(238,235,223,.12);border-radius:14px;padding:12px 8px;text-align:center;background:rgba(238,235,223,.03)}
html body #mfxHold .mh-st b{display:block;font-size:28px;font-weight:800;line-height:1.1;color:#F2D936;font-variant-numeric:tabular-nums}
html body #mfxHold .mh-st span{display:block;font-size:12px;color:#9DA894;margin-top:4px;line-height:1.3}
html body #mfxHold .mh-s{font-size:16px;font-weight:800;margin:0 0 10px;color:#EEEBDF}
html body #mfxHold .mh-g{border:1px solid rgba(238,235,223,.12);border-radius:16px;padding:14px;margin:0 0 10px;background:rgba(238,235,223,.02)}
html body #mfxHold .mh-g.w{border-color:rgba(124,196,228,.45);background:rgba(124,196,228,.06)}
html body #mfxHold .mh-gh{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
html body #mfxHold .mh-gh b{font-size:15px;font-weight:700;color:#EEEBDF}
html body #mfxHold .mh-g.w .mh-gh b{color:#7CC4E4}
html body #mfxHold .mh-u{flex:none;background:#E5683C;color:#101A13;font-size:11px;font-weight:800;border-radius:999px;padding:3px 9px;white-space:nowrap}
html body #mfxHold .mh-who{margin:10px 0 0;font-size:13px;color:#9DA894;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
html body #mfxHold .mh-chip{border:1px solid rgba(238,235,223,.18);border-radius:999px;padding:2px 10px;color:#EEEBDF;font-size:12.5px}
html body #mfxHold .mh-ask{margin:10px 0 0;padding-top:10px;border-top:1px dashed rgba(238,235,223,.14);font-size:13.5px;color:#9DA894}
html body #mfxHold .mh-ask em{font-style:normal;color:#EEEBDF;font-weight:600}
html body #mfxHold .mh-when{display:block;margin-top:4px;font-size:12.5px}
html body #mfxHold .mh-m{font-size:13px;color:#9DA894;margin:2px 0 14px}
html body #mfxHold .mh-btn{display:block;width:100%;border:0;border-radius:14px;background:#F2D936;color:#101A13;font:inherit;font-size:16px;font-weight:800;padding:15px 16px;cursor:pointer;margin:6px 0 0}
html body #mfxHold .mh-btn:active{transform:translateY(1px)}`;document.head.appendChild(st)}
function build(bd){
  const t=T[lang()],D=data(bd),A=(D.actions||[]).filter(a=>a&&clean(a.text));
  if(!A.length)return null;
  const own=new Set();
  A.forEach(a=>{const o=clean(a.owner);if(o&&!UNK.test(o))own.add(o)});
  (D.landOwners||[]).forEach(l=>{const o=clean(l&&l.owner);if(o&&!UNK.test(o))own.add(o)});
  const isW=a=>WATER.test((a.text||'')+' '+(a.type||''));
  const all=A.map((a,i)=>({a,i,w:isW(a)})),nw=all.filter(r=>!r.w),ww=all.filter(r=>r.w);const rows=(ww.length?nw.slice(0,3).concat(ww.slice(0,1)):nw.slice(0,4));
  const rest=A.length-rows.length;
  const el=document.createElement('section');el.id='mfxHold';if(document.documentElement.dir)el.setAttribute('dir',document.documentElement.dir);
  el.innerHTML=`<div class="mh-k">${esc(t.k)}${D.town?' · '+esc(clean(D.town)):''}</div>
<div class="mh-h">${esc(t.h(A.length))}</div><p class="mh-l">${esc(t.lead)}</p>
<div class="mh-st"><div><b>${A.length}</b><span>${esc(t.g)}</span></div><div><b>${own.size}</b><span>${esc(t.b)}</span></div><div><b>${days()}</b><span>${esc(t.d)}</span></div></div>
<div class="mh-s">${esc(t.s)}</div>
${rows.map(({a,w})=>{const o=clean(a.owner);return `<div class="mh-g${w?' w':''}"><div class="mh-gh"><b>${esc(clean(a.text))}</b>${w?`<span class="mh-u">${esc(t.u)}</span>`:''}</div>
<div class="mh-who">${esc(t.r)} <span class="mh-chip">${esc(o&&!UNK.test(o)?o:t.tbd)}</span></div>
<div class="mh-ask">${esc(t.a)} <em>${esc(w?t.aw:t.ag)}</em>${a.when?`<span class="mh-when">${esc(t.w)} ${esc(clean(a.when))}</span>`:''}</div></div>`}).join('')}
${rest>0?`<div class="mh-m">${esc(t.m(rest))}</div>`:''}
<button type="button" class="mh-btn">${esc(t.btn)}</button>`;
  el.querySelector('.mh-btn').addEventListener('click',()=>{const b=document.querySelector('nav button[data-v="let"]');if(b)b.click()});
  return el;
}
let busy=0;
function ensure(){
  const bd=document.querySelector('#results .sheet .bd');
  if(!bd||bd.querySelector('#mfxHold'))return;
  let el;try{el=build(bd)}catch(e){return}
  if(!el)return;
  css();busy=1;
  const k=bd.querySelector(':scope > .kpis')||bd.querySelector('.kpis');
  if(k)k.insertAdjacentElement('afterend',el);else bd.insertBefore(el,bd.firstChild);
  busy=0;
}
let q=0;const sched=()=>{if(busy||q)return;q=1;setTimeout(()=>{q=0;ensure()},60)};
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
ensure();
}}
