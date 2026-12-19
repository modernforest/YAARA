/* Modern Forest · יערה app2 · v3: report type, plot boundary, project route, value line, letters pricing, felling form, services.
   Works in both apps: index.html (UI.route) and new.html (NEWAPP). Uses the shared core js/mfv3.js (window.MFV3). */
(function(){
'use strict';
const M=window.MFV3,E=window.ENG;if(!M||!E||window.V3A)return;
const S=E.S,U=window.UI||{},OLD=typeof U.route==='function';
const {st,save,send,t,kname,kprice,fp,PR,mk,esc,sheet,xbtn,valueLine,okMail,okTel,failBox,fileB64,blobB64,contactFields,LS,PLAY,APPN}=M;
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const kind=()=>st().kind||'';
const zoneOk=()=>!!(S.v3&&S.v3.img===S.img&&S.v3.grey);
const toast=m=>{try{(U.toast||(window.NEWAPP&&NEWAPP.toast)||(()=>{}))(m)}catch(_){}};
const A=window.V3A={};
const over=()=>(kind()==='one'||kind()==='two')&&!!st().over&&zoneOk();A.over=over;
A.kind=kind;A.free=()=>kind()==='project'||over();A.letterOnly=()=>kind()==='letter';A.needChoice=()=>!kind()||kind()==='letter';

/* ---------- 1. first choice ---------- */
function toLetters(){if(OLD)U.go('/letters');else if(window.NEWAPP)NEWAPP.letters()}
A.choose=then=>{const o=sheet('v3-chs');xbtn(o);o.body.appendChild(M.choiceEl(k=>{o.close();refresh();if(k==='letter')return toLetters();then&&then(k)},false))};
A.choiceView=()=>{const app=$('#app');app.innerHTML='<section class="view nonav v3-view"></section>';const v=app.firstChild;
  const bk=document.createElement('div');bk.className='wz-head';bk.innerHTML='<button class="ib" data-back="/home" aria-label="חזרה">→</button>';v.appendChild(bk);
  v.appendChild(M.choiceEl(k=>{if(k==='letter')return U.go('/letters',true);U.render()},false));return{nonav:true,title:'סוג הדוח'}};

/* chip: the chosen type, price, value line, change */
function chip(noVal){const s=st();if(!s.kind)return null;const c=mk('div','v3 v3-chip');c.dir='rtl';
  /* the price shows only on the price screen (after 'download the report') */
  c.innerHTML=`<span><b>${esc(kname(s.kind))}</b>${PLAY()||!noVal||s.kind==='project'?'':' · '+esc(kprice(s.kind,s.big))}</span>`;
  const b=mk('button','v3-lnk',esc(t('chg')));b.type='button';b.onclick=()=>{save({kind:null});refresh();A.choose(k=>{if(OLD)U.go('/new');else NEWAPP.newPlan()})};c.appendChild(b);
  return c}
function pickCard(){const c=mk('button','v3 v3-pickc');c.type='button';c.dir='rtl';c.innerHTML=`<b>${esc(t('ch_h'))}</b><span>${esc([t('o_one'),t('o_two'),t('o_proj'),t('o_let')].join(' · '))}</span>`;
  c.onclick=()=>A.choose(k=>{if(OLD)U.go('/new');else NEWAPP.newPlan()});return c}

/* ---------- 2. plot boundary before the analysis ---------- */
A.pre=fn=>{const k=kind();if(!k)return A.choose(()=>A.pre(fn));if(k==='letter')return toLetters();
  const end=kk=>M.askContact(kk,fn);/* details only now, right before the report and the payment */
  if((k==='one'||k==='two')&&!zoneOk()&&S.img&&S.mpp){
    M.markPlot(S.img,S.W,S.H,S.mpp,k).then(Z=>{if(!Z)return;refresh();if(Z.toProject)return end('project');Z.img=S.img;Z.mpp=S.mpp;S.v3=Z;end(k)});return}
  end(k)};
A.prompt=P=>{const k=kind(),Z=S.v3;if(!(k==='one'||k==='two')||!zoneOk())return P;const W=S.W,H=S.H,n=p=>[+(p[0]/W).toFixed(3),+(p[1]/H).toFixed(3)],two=k==='two';
  const add=`\nמגבלת שטח – חובה: זה דוח ל${two?'שני בתים סמוכים':'בית אחד'}, לא ליישוב. מצולע המגרש (0–1): ${JSON.stringify(Z.poly.map(n))}. ${two?'הבתים':'הבית'}: ${JSON.stringify(Z.houses.map(n))}. שטח המגרש ${Math.round(Z.A)} מ״ר. אזור הניתוח: המגרש, שוליים של ${Z.margin} מ׳ ורצועה אחת ברוחב ${Z.stripW} מ׳ לכיוון הסכנה ${Z.danger?`(לכיוון x=${(Z.danger[0]/W).toFixed(2)}, y=${(Z.danger[1]/H).toFixed(2)})`:'(לא סומן – קבע מהתצלום)'}, עד 250 מ׳ מהבית. מה שמחוץ לאזור מסומן באפור בתמונה – אל תיתן שם שום המלצה ושום פעולה. "קו הבתים" (edge) הוא קו סגור סביב הבית${two?'ים':''} בלבד, לא סביב היישוב. הפעולות: סביב הבית ובתוך המגרש והרצועה. אם השטח המסומן כולל יותר ממגרש מגורים אחד (בית נוסף${two?' מלבד שני הבתים המסומנים':' מלבד הבית המסומן'}), החזר "multiPlot":true; אחרת "multiPlot":false.`;
  return String(P).replace('{"edge":','{"multiPlot":false,"edge":')+add};
A.result=j=>{const k=kind(),Z=S.v3;if(!(k==='one'||k==='two')||!zoneOk())return '';if(j.multiPlot===true||j.multiPlot==='true')return 'multi';
  if(Array.isArray(j.actions))j.actions=j.actions.filter(a=>a==null||a.x==null||a.y==null||M.inZone(Z,+a.x,+a.y,S.W,S.H));return ''};

/* ---------- 3. project: the analysis goes only to Modern Forest ---------- */
A.project=async(P,imgs)=>{const rv=over();if(kind()!=='project'&&!rv)return false;const s=st(),list=[];for(const b of (imgs||[]).slice(0,6)){const x=await blobB64(b);if(x)list.push(x)}
  const nm=rv?t('rv_subj'):t('o_proj');const subj=nm+' – '+((s.c||{}).name||'')+' – '+(S.town||'');const fields=Object.assign({[t('ch_h')]:rv?kname(kind()):t('o_proj'),'יישוב':S.town||''},rv?{[t('ar_t')]:(s.plot&&s.plot.A||'')+' '+t('u_m2')}:{},contactFields());
  const ok=await send({kind:rv?'review':'project',subject:subj,fields,prompt:String(P),images:list});A._pj={ok,subj,fields,rv};return true};
const goHome=()=>{if(OLD)U.go('/home');else if(window.NEWAPP)NEWAPP.closeScenes()};
/* report ready: nothing (no price, no message) until 'download the report' */
A.ready=(onDl)=>{const o=sheet('v3-prj v3-rdy');const B=o.body;B.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('rdy_h'))}</h2>`));
  const b=mk('button','v3-btn fire','📄 '+esc(t('rdy_b')));b.type='button';b.id='v3Dl';b.onclick=()=>{o.close();onDl&&onDl()};B.appendChild(b);return o};
function reviewScreen(p){const o=sheet('v3-prj');const B=o.body;B.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('rv_h'))}</h2><p class="v3-big">${esc(t('rv_msg'))}</p>`));
  if(!p.ok)B.appendChild(failBox(p.subj,p.fields));const b=mk('button','v3-btn',esc(t('home')));b.type='button';b.onclick=()=>{o.close();goHome()};B.appendChild(b);return o}
A.end=(r,retry)=>{if(r==='project'&&(A._pj||{}).rv){const p=A._pj;A.ready(()=>reviewScreen(p));return}
  if(r==='project'){const p=A._pj||{};const o=M.projectScreen(p.ok,p.subj,p.fields);const hb=o&&o.body.querySelector(':scope > .v3-btn:last-child');if(hb)hb.addEventListener('click',goHome);return}
  const o=sheet('v3-prj');const B=o.body;B.appendChild(mk('div','v3-done',`<div class="v3-ok warn">!</div><h2>${esc(t('r_multi'))}</h2>`));const row=mk('div','v3-row');
  const a=mk('button','v3-btn fire',esc(t('r_toproj')));a.type='button';a.onclick=()=>{save({kind:'project'});o.close();refresh();retry&&retry()};
  const b=mk('button','v3-btn sec',esc(t('pl_redo')));b.type='button';b.onclick=()=>{S.v3=null;o.close();A.pre(()=>retry&&retry())};row.appendChild(a);row.appendChild(b);B.appendChild(row)};

A.pdfTitle=()=>{const s=st(),c=s.c||{};if(!(s.kind==='one'||s.kind==='two'))return '';return (s.kind==='two'?'דוח הגנה מאש לשני בתים – ':'דוח הגנה מאש לבית – ')+(c.addr||S.town||'')};
/* ---------- PDF: "prepared for" on every page ---------- */
if(typeof U.pdf==='function'&&!U.pdf.__v3){const f=U.pdf;const w=function(b){return (S.demo?f:M.stampPages(f)).call(this,b)};w.__v3=1;U.pdf=w}

/* ---------- 6. letters: one free with a paid report, paid extras, letter only ---------- */
const hasFull=()=>E.tier()==='full';
const val=id=>((document.getElementById(id)||{}).value||'').trim();
const ltype=()=>OLD?location.hash:(($('.scene:last-of-type h2')||{}).textContent||'');
const lkey=()=>ltype()+'|'+val('lName')+'|'+val('lTown')+'|'+val('lTo');
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#lGo');if(!b)return;if(b.__v3ok){b.__v3ok=0;return}
  const full=hasFull(),only=kind()==='letter';if(!full&&!only)return;
  if(only&&!val('lMore')){e.preventDefault();e.stopImmediatePropagation();const m=document.getElementById('lMore');if(m){m.focus();m.scrollIntoView({block:'center'})}return}
  if(only&&!M.contactOk('letter')){e.preventDefault();e.stopImmediatePropagation();M.askContact('letter',()=>b.click());return}
  const used=LS.get('mfv3_lk',[]),key=lkey();if(used.includes(key))return;
  const paid=LS.get('mfv3_lp',0),free=full?1:0;if(used.length<free+paid){used.push(key);LS.set('mfv3_lk',used);return}
  e.preventDefault();e.stopImmediatePropagation();payLetter(full,paid,b)},true);
function payLetter(full,paid,btn){const price=fp(full?PR.lx:(paid===0?PR.l1:PR.l2));const o=sheet('v3-pay');xbtn(o);const B=o.body;const s=st();
  const mail=(s.c&&s.c.mail)||val('lMail')||E.LS.get('mf_mail');
  B.appendChild(mk('h2','',esc(PLAY()?'✉️':t('l_pay_h',{p:price}))));B.appendChild(mk('p','v3-s',esc(t('l_pay_p'))));const msg=mk('p','v3-err');
  if(!PLAY()){const l=mk('label','v3-conf');const cb=mk('input');cb.type='checkbox';l.appendChild(cb);l.appendChild(document.createTextNode(' '+t('l_conf',{p:price})));B.appendChild(l);
    const ob=mk('button','v3-btn fire','💳 '+esc(t('l_order')+' · '+price));ob.type='button';B.appendChild(ob);
    ob.onclick=()=>{if(!cb.checked){msg.textContent=t('l_need');return}msg.textContent='';
      const fields=Object.assign({[t('l_pay_h',{p:price})]:price,'מכתב':ltype().replace(/^#\/letters\//,''),'נמען':val('lTo'),'יישוב':val('lTown')},contactFields());const subj=APPN+' – '+t('l_pay_h',{p:price})+' – '+((s.c||{}).name||val('lName'));
      send({kind:'letter_order',subject:subj,fields,text:val('lMore')});const a=document.createElement('a');a.href=M.mailto(subj,fields,val('lMore'));a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();msg.textContent=t('l_sent')}}
  const cr=mk('div','v3-code');const ci=mk('input');ci.placeholder=t('l_code_ph');ci.autocapitalize='characters';ci.dir='ltr';const cbn=mk('button','v3-btn sec',esc(t('l_code')));cbn.type='button';cr.appendChild(ci);cr.appendChild(cbn);B.appendChild(cr);B.appendChild(msg);
  cbn.onclick=async()=>{const c=ci.value.toUpperCase().replace(/[^A-F0-9]/g,'');if(!okMail(mail)){msg.textContent=t('l_bad');return}
    const want=(await E.codeFor(mail,'L'+(paid+1))).replace('-','');if(c!==want){msg.textContent=t('l_bad');return}LS.set('mfv3_lp',paid+1);o.close();setTimeout(()=>{const g=document.getElementById('lGo');g&&g.click()},60)}}
function letUI(){const host=$('.lgrid')||$('.scene .ltiles');if(!host)return;const want=kind()==='letter'?'only':hasFull()?'inc':'';const old=$('#v3Let');if(old&&old.dataset.m===want)return;old&&old.remove();if(!want)return;
  const box=mk('div','v3 v3-letinfo');box.id='v3Let';box.dataset.m=want;box.dir='rtl';
  /* no prices here: the letter price shows only when the letter is ordered */
  box.innerHTML=want==='only'?`<b>✉️ ${esc(t('l_only_h'))}</b><span>${esc(t('l_only_np'))}</span>`:`<span>${esc(t('l_inc_np'))}</span>`;
  host.insertAdjacentElement('beforebegin',box)}
function letFormUI(){const m=document.getElementById('lMore');if(!m||m.__v3||kind()!=='letter')return;m.__v3=1;m.placeholder=t('l_desc');const l=m.closest('label');if(!l)return;
  const sp=l.querySelector('span');if(sp)sp.textContent=t('l_desc')+' *';else if(l.firstChild&&l.firstChild.nodeType===3)l.firstChild.textContent=t('l_desc')+' *'}

/* ---------- 7. felling licence: a request form to Modern Forest ---------- */
function fellForm(){const c=st().c||{};const card=mk('div','v3 v3-cut v3-card');card.dir='rtl';card.innerHTML=`<h2>🌳 ${esc(t('f_h'))}</h2><p class="v3-s">${esc(t('f_s'))}</p>`;const f=mk('div','v3-form');
  [['addr',t('f_addr'),'text',1,c.addr],['n',t('f_n'),'number',1,''],['sp',t('f_sp'),'text',0,''],['name',t('c_name'),'text',1,c.name],['tel',t('c_tel'),'tel',1,c.tel],['mail',t('c_mail'),'email',1,c.mail]].forEach(([id,lab,ty,req,v])=>{
    const l=mk('label','',esc(lab)+(req?' *':''));const i=mk('input');i.type=ty;i.dataset.f=id;i.dataset.l=lab;i.value=v||'';if(id==='sp')i.placeholder=t('f_sp_ph');if(ty==='email')i.dir='ltr';if(ty==='number')i.inputMode='numeric';l.appendChild(i);f.appendChild(l)});
  const lp=mk('label','',esc(t('f_ph')));const fi=mk('input');fi.type='file';fi.accept='image/*';fi.multiple=true;lp.appendChild(fi);M.fileUI(fi);f.appendChild(lp);card.appendChild(f);const er=mk('p','v3-err');card.appendChild(er);
  const go=mk('button','v3-btn fire',esc(t('f_go')));go.type='button';card.appendChild(go);
  go.onclick=async()=>{const v={},F={};f.querySelectorAll('[data-f]').forEach(i=>{v[i.dataset.f]=i.value.trim();if(i.value.trim())F[i.dataset.l]=i.value.trim()});
    if(!v.addr||!v.n||!v.name||!okTel(v.tel)||!okMail(v.mail)){er.textContent=t('c_err');return}er.textContent='';go.disabled=true;go.textContent='…';
    const files=[];for(const x of [...(fi.files||[])].slice(0,6)){const b=await fileB64(x,1280);if(b)files.push({name:x.name.replace(/\.\w+$/,'')+'.jpg',b64:b})}
    const subj=t('f_h')+' – '+v.name+' – '+v.addr;const ok=await send({kind:'felling',subject:subj,fields:F,files});
    card.innerHTML='';card.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('f_done'))}</h2>`));if(!ok)card.appendChild(failBox(subj,F))};
  return card}
A.fellView=()=>{const app=$('#app');app.innerHTML=`<section class="view">${U.bar?U.bar('רישיון כריתה','בקשה ל־Modern Forest'):''}<div class="pad mt" id="v3Fell"></div>${U.foot?U.foot():''}</section>`;$('#v3Fell').appendChild(fellForm());return{tab:'letters',title:'רישיון כריתה'}};
A.fell=()=>{const o=sheet('v3-fells');xbtn(o);o.body.appendChild(fellForm())};

/* ---------- 4 + 8. value line on the price screens, chip, services button ---------- */
function priceUI(){
  /* index.html: purchase sheet */
  const sel=$('#layer .offer.sel');if(sel&&!sel.__v3){sel.__v3=1;const k=kind();
    if(!PLAY()){const vl=valueLine(k==='one'||k==='two'?kprice(k,st().big):fp(PR.one));if(vl)(sel.querySelector('ul')||sel.firstChild).insertAdjacentElement('beforebegin',vl)}
    if(k==='one'||k==='two'){const c=chip(1);c&&sel.parentNode.insertBefore(c,sel)}}
  /* new.html: price scene */
  const rows=$$('.scene .orow2');if(rows.length>1&&!rows[1].__v3){rows[1].__v3=1;const k=kind();if(!PLAY()){const vl=valueLine(k==='one'||k==='two'?kprice(k,st().big):fp(PR.one));vl&&rows[1].insertAdjacentElement('afterend',vl)}
    if(k==='one'||k==='two'){const c=chip(1);c&&rows[0].insertAdjacentElement('beforebegin',c)}}}
function homeUI(){
  if(OLD){const hl=$('#hLast');if(hl&&!$('#v3Home')){const w=mk('div','v3-top pad');w.id='v3Home';hl.insertAdjacentElement('beforebegin',w);fillHome(w)}
    const sv=$('#app .view .svc');if(location.hash==='#/services'&&sv&&!$('#v3SvTop')){const b=M.svBtn();b.id='v3SvTop';sv.insertAdjacentElement('beforebegin',b)}}
  else{const r=$('#ch1 .reveal');if(r&&!$('#v3Home')){const w=mk('div','v3-top');w.id='v3Home';r.appendChild(w);fillHome(w,true)}
    const r4=$('#ch4 .reveal');if(r4&&!$('#v3Sv')){const b=M.svBtn();b.id='v3Sv';r4.appendChild(b)}}}
function fillHome(w,compact){w.innerHTML='';const c=chip();w.appendChild(c||pickCard());if(OLD&&!compact){const b=M.svBtn();b.id='v3Sv';w.appendChild(b)}}
function refresh(){const w=$('#v3Home');if(w)fillHome(w,!OLD)}

/* ---------- boot ---------- */
addEventListener('hashchange',()=>$$('.v3-ov').forEach(o=>o.close?o.close():o.remove()));
let tm=0;const tick=()=>{try{homeUI();priceUI();letUI();letFormUI();M.prefill()}catch(e){console.warn('v3',e)}};
const ob=new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(tick,80)});
const start=()=>{tick();ob.observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
