/* ===== MF v3 host: Yaara / Sylvia (runs inside the main app block) ===== */
try{(function(){if(!window.MFV3||document.documentElement.__mfv3h)return;document.documentElement.__mfv3h=1;
const {askContact,contactOk,st,save,send,openServices,markPlot,openQ,qCard,qDraw,qPrompt,forLine,stampPages,valueLine,choiceEl,svBtn,projectScreen,fp,PR,t,kname,kprice,inZone,LS,failBox,mailto,contactFields,fileB64,blobB64,IL,SYL,VAR,PLAY,QON,QPH,sheet,xbtn,mk,esc,okMail,okTel,prefill,RTL,T,APPN,MAIL}=window.MFV3;const $=i=>document.getElementById(i);
let V3LET=false;const passLock=()=>{V3LET=true;setTimeout(()=>V3LET=false,0)};
const hasFull=()=>{try{const f=typeof pwTier==='function'?pwTier:null;return f&&f.__v3o?f.__v3o()==='full':(f&&f()==='full')}catch(_){return false}};
/* pwTier: letters lock passes when v3 allows the letter */
(function(){if(typeof pwTier!=='function'||pwTier.__v3)return;const f=pwTier;const w=function(){return V3LET?'full':f.apply(this,arguments)};w.__v3=1;w.__v3o=f;pwTier=w})();

/* gate screen: choice before the code, services button */
let WANT=false;const hasCode=()=>{try{return !!localStorage.getItem('mfCode')}catch(_){return false}};
function onGate(){const g=$('mfGate');if(!g||g.__v3)return;g.__v3=1;g.classList.add('v3-gate');const b=g.querySelector('.b');if(!b)return;
  const codeEls=[...b.children].filter(e=>!/^(IMG|H1|P)$/.test(e.tagName));const msg=(($('mfE')||{}).textContent||'').trim();
  const setBuy=()=>{const a=$('mfBuy');const s=st();if(a&&s.kind){a.href=mailto(APPN+' – '+kname(s.kind)+(PLAY()?'':' – '+kprice(s.kind,s.big)),contactFields())}};
  if(!WANT&&!msg){/* opening: no code, no details – one tap and the app is open */
    if(st().kind){g.remove();return}
    codeEls.forEach(e=>e.style.display='none');[...b.querySelectorAll(':scope > p')].forEach(e=>e.style.display='none');
    b.insertBefore(choiceEl(k=>{g.remove();mainUI();route(k)},true),b.children[2]||null);b.appendChild(svBtn());return}
  WANT=false;setBuy();chip(b,true)}
/* the end of the road: details, then the access code (payment), then the report */
function payThen(fire){if(hasCode())return fire();WANT=true;try{window.mfGate&&window.mfGate()}catch(_){}const t0=Date.now();const w=()=>{if(hasCode()){setTimeout(fire,300);return}if(!$('mfGate')&&Date.now()-t0>2000)return;if(Date.now()-t0<36e5)setTimeout(w,500)};setTimeout(w,500)}
function chip(parent,inGate){const old=parent.querySelector(':scope > .v3-chip');old&&old.remove();const s=st();if(!s.kind)return;const c=mk('div','v3 v3-chip');c.dir=RTL?'rtl':'ltr';
  c.innerHTML=`<span><b>${esc(kname(s.kind))}</b>${PLAY()&&s.kind!=='project'?'':' · '+esc(kprice(s.kind,s.big))}</span>`;const b=mk('button','v3-lnk',esc(t('chg')));b.type='button';b.onclick=()=>{save({kind:null});location.reload()};c.appendChild(b);
  if(s.kind==='one'||s.kind==='two'){const vl=valueLine(kprice(s.kind,s.big));if(vl)c.appendChild(vl)}
  if(inGate)parent.insertBefore(c,parent.children[2]||null);else parent.appendChild(c);return c}
function route(k){const nb=k==='letter'?document.querySelector('nav button[data-v="let"]'):document.querySelector('nav button[data-v="map"]');if(nb)nb.click();setTimeout(()=>{(k==='letter'?$('vLet'):$('map')||$('steps'))?.scrollIntoView({behavior:'smooth',block:'start'})},300)}
/* main screen: choice card / chip, services banner */
function mainUI(){const vm=$('vMap'),stp=$('steps');if(!vm||!stp)return;
  if(!$('v3Top')){const w=mk('div','v3-top');w.id='v3Top';stp.insertAdjacentElement('beforebegin',w)}const top=$('v3Top');
  if(!st().kind){if(!top.querySelector('.v3-ch')){top.innerHTML='';top.appendChild(choiceEl(k=>{mainUI();route(k)},false))}$('map')&&$('map').closest('.card')?.classList.add('v3-lock')}
  else{if(top.querySelector('.v3-ch')||!top.querySelector('.v3-chip')){top.innerHTML='';chip(top,false);if(QON()&&(st().kind==='one'||st().kind==='two')&&st().qd!==2){const q=mk('button','v3-qcta');q.type='button';q.innerHTML=`📝 ${esc(t('q_cta',{n:(T.q||[]).length}))}`;q.onclick=()=>openQ(()=>{mainUI()});top.appendChild(q)}}$('map')&&$('map').closest('.card')?.classList.remove('v3-lock')}
  if(!$('v3Sv')){const b=svBtn();b.id='v3Sv';const h=vm.querySelector(':scope > div');(h||vm).insertAdjacentElement('afterend',b)}
  const k=st().kind;const an=$('analyze');if(an){const AH={he:'יערה, נתחי את הבית',en:'Analyze my home',il:'حلّلي منزلي',ma:'حلّلي منزلي',sa:'حلّلي منزلي',ru:'Проанализировать мой дом',es:'Analizar mi vivienda',pt:'Analisar a minha casa',fr:'Analyser ma maison',it:'Analizza la mia casa',de:'Mein Haus analysieren',el:'Ανάλυση του σπιτιού μου',hr:'Analiziraj moju kuću',tr:'Evimi analiz et',ka:'ჩემი სახლის ანალიზი',ja:'自宅を分析する',ko:'내 집 분석하기'};const lbl=k==='project'?'📄 '+t('prj_go'):(k==='one'||k==='two')?(AH[VAR]||AH.en):'';if(lbl){if(an.__v3t==null||an.__v3t===0)an.__v3t=an.textContent;if(an.textContent!==lbl)an.textContent=lbl}else if(an.__v3t){an.textContent=an.__v3t;an.__v3t=0}const mn=$('manual');if(mn)mn.style.display=k==='project'?'none':''}
  letUI();cutUI();prefill()}
/* analyze: plot first (one/two), questionnaire (abroad), project */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#analyze');if(!b)return;const s=st();
  if(!s.kind){e.preventDefault();e.stopImmediatePropagation();$('v3Top')?.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(b.__v3go){b.__v3go=0;return}
  const fire=()=>{b.__v3go=1;b.click()};
  if(s.kind==='project'){e.preventDefault();e.stopImmediatePropagation();askContact('project',fire);return}
  if(s.kind!=='one'&&s.kind!=='two')return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!S.img||!S.mpp)return;
  if(!(S.v3&&S.v3.img===S.img&&S.v3.mpp===S.mpp)){const Z=await markPlot(S.img,S.W,S.H,S.mpp,s.kind);if(!Z)return;if(Z.toProject){mainUI();askContact('project',fire);return}Z.img=S.img;Z.mpp=S.mpp;S.v3=Z;try{render()}catch(_){}}
  const go=()=>{QPH.filter(Boolean).slice(0,2).forEach(p=>{try{const bin=atob(p.b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);S.photos&&S.photos.push(new Blob([u],{type:'image/jpeg'}))}catch(_){}});QPH.length=0;const k=st().kind;askContact(k,()=>payThen(fire))};
  if(QON()&&!st().qd)openQ(go);else go()},true);
/* the model call: plot limits + questionnaire; project route sends instead of showing */
const MAINRX=/"dangerSide"/;
function zonePrompt(){const Z=S.v3;if(!Z||Z.img!==S.img)return '';const W=S.W,H=S.H,n=p=>[+(p[0]/W).toFixed(3),+(p[1]/H).toFixed(3)];const two=st().kind==='two';
  const dir=Z.danger?`toward x=${(Z.danger[0]/W).toFixed(2)}, y=${(Z.danger[1]/H).toFixed(2)}`:'(not marked – decide from the image)';
  if(VAR==='he')return `\nמגבלת שטח – חובה: זה דוח ל${two?'שני בתים סמוכים':'בית אחד'}, לא ליישוב. מצולע המגרש (0–1): ${JSON.stringify(Z.poly.map(n))}. ${two?'הבתים':'הבית'}: ${JSON.stringify(Z.houses.map(n))}. שטח המגרש ${Math.round(Z.A)} מ״ר. אזור הניתוח: המגרש, שוליים של ${Z.margin} מ׳ ורצועה אחת ברוחב ${Z.stripW} מ׳ לכיוון הסכנה ${Z.danger?`(לכיוון x=${(Z.danger[0]/W).toFixed(2)}, y=${(Z.danger[1]/H).toFixed(2)})`:'(לא סומן – קבע מהתצלום)'}, עד 250 מ׳ מהבית. מה שמחוץ לאזור מסומן באפור בתמונה – אל תיתן שם שום המלצה ושום פעולה. "קו הבתים" הוא חזית הבית${two?'ים':''}; המצולע שתחזיר יעטוף את הבית${two?'ים':''} בלבד. הפעולות: סביב הבית ובתוך המגרש והרצועה. אם השטח המסומן כולל יותר ממגרש מגורים אחד (בית נוסף${two?' מלבד שני הבתים המסומנים':' מלבד הבית המסומן'}), החזר "multiPlot":true; אחרת "multiPlot":false.`;
  return `\nAREA LIMIT – mandatory: this report is for ${two?'two neighbouring homes':'one home'}, not a community. Plot polygon (0–1): ${JSON.stringify(Z.poly.map(n))}. ${two?'Homes':'Home'}: ${JSON.stringify(Z.houses.map(n))}. Plot area ${Math.round(Z.A)} m². Analysis area: the plot, a ${Z.margin} m margin and one ${Z.stripW} m wide strip ${dir}, up to 250 m from the house. Everything outside is greyed out in the image – give no recommendation and no action there. The "house line" is the wall of the home${two?'s':''}; the polygon you return wraps only the home${two?'s':''}. Actions: around the home, inside the plot and the strip. If the marked area contains more than one residential plot (another house besides the marked one${two?'s':''}), return "multiPlot":true, otherwise "multiPlot":false. Write in the app language.`}
function wrapSample(){if(typeof sample!=='function'||sample.__v3)return;const f=sample;
  const w=async function(prompt,opts){const s=st();const main=MAINRX.test(String(prompt||''));
    if(main&&s.kind==='project'){const imgs=[];for(const b of ((opts&&opts.images)||[]).slice(0,6)){const x=await blobB64(b);if(x)imgs.push(x)}
      const subj=t('o_proj')+' – '+((s.c||{}).name||'')+' – '+(S.town||'');const fields=Object.assign({[t('ch_h')]:t('o_proj'),Town:S.town||''},contactFields());
      try{S._rid=(S._rid||0)+1;clearInterval(bt)}catch(_){}
      const ok=await send({kind:'project',subject:subj,fields,prompt:String(prompt),images:imgs});try{go('ready')}catch(_){}projectScreen(ok,subj,fields);return new Promise(()=>{})}
    if(main&&(s.kind==='one'||s.kind==='two')){prompt=String(prompt)+zonePrompt()+qPrompt();prompt=prompt.replace('"questions":[','"multiPlot":false,"questions":[')}
    else if(main&&QON())prompt=String(prompt)+qPrompt();
    let code='';try{code=localStorage.getItem('mfCode')||''}catch(_){}
    if(!main&&!code)throw new Error('v3 no code yet');
    return f.call(this,prompt,opts)};
  w.limits=f.limits;w.__v3=1;sample=w}
setInterval(wrapSample,600);wrapSample();
/* drawing: grey outside the analysis area */
(function(){if(typeof render!=='function'||render.__v3)return;const r=render;const w=function(forAI){const out=r.apply(this,arguments);try{const Z=S.v3;if(Z&&Z.img===S.img&&Z.grey&&typeof ctx!=='undefined')ctx.drawImage(Z.grey,0,0)}catch(_){}return out};w.__v3=1;render=w})();
/* results: stop on more than one plot; drop actions outside the area; chapter */
(function(){if(typeof showResults!=='function'||showResults.__v3)return;const r=showResults;const w=function(){const s=st();const Z=S.v3;
  if((s.kind==='one'||s.kind==='two')&&Z&&Z.img===S.img&&S.ai){if(S.ai.multiPlot===true||S.ai.multiPlot==='true'){const R=$('results');if(R)R.hidden=true;multiStop();return}
    if(Array.isArray(S.ai.actions))S.ai.actions=S.ai.actions.filter(a=>a==null||a.x==null||a.y==null||inZone(Z,+a.x,+a.y,S.W,S.H))}
  const out=r.apply(this,arguments);try{const R=$('results');const bd=R&&R.querySelector('.sheet .bd')||R;if(bd&&!bd.querySelector('.v3-chap')){const c=qCard();c&&bd.appendChild(c)}
    const fl=forLine();if(fl&&bd&&!bd.querySelector('.v3-forl')){const p=mk('p','v3-forl',esc(fl));bd.insertBefore(p,bd.firstChild)}}catch(_){}return out};w.__v3=1;showResults=w})();
function multiStop(){const o=sheet('v3-prj');const B=o.body;B.appendChild(mk('div','v3-done',`<div class="v3-ok warn">!</div><h2>${esc(t('r_multi'))}</h2>`));const r=mk('div','v3-row');
  const a=mk('button','v3-btn fire',esc(t('r_toproj')));a.type='button';a.onclick=()=>{save({kind:'project'});o.close();mainUI();$('analyze')?.scrollIntoView({block:'center'})};
  const b=mk('button','v3-btn sec',esc(t('pl_redo')));b.type='button';b.onclick=()=>{S.v3=null;o.close();try{go('ready')}catch(_){}$('map')?.scrollIntoView({block:'start'})};r.appendChild(a);r.appendChild(b);B.appendChild(r)}
/* PDF: prepared-for line on every page; questionnaire chapter */
(function(){if(typeof mfxPdfBlob==='function'&&!mfxPdfBlob.__v3){const w=stampPages(mfxPdfBlob);w.__v3=1;mfxPdfBlob=w}
  if(typeof mfxCapture==='function'&&!mfxCapture.__v3){const c=mfxCapture;const w=async function(){const cv=await c.apply(this,arguments);try{return cv?qDraw(cv):cv}catch(_){return cv}};w.__v3=1;mfxCapture=w}})();
/* paywall: price by type + value line */
function payUI(){const s=st();document.querySelectorAll('.mf2-tier.best').forEach(d=>{if(d.__v3)return;d.__v3=1;if(PLAY())return;const pr=d.querySelector('.mf2-pr');if(pr&&(s.kind==='two'||s.big))pr.textContent=kprice(s.kind,s.big);const vl=valueLine(kprice(s.kind==='two'?'two':'one',s.big));if(vl)(d.querySelector('.mf2-note')||pr||d.firstChild).insertAdjacentElement('afterend',vl)})}
/* letters: one free with the report, paid extras, letter-only route */
function letUI(){const v=$('vLet');if(!v)return;const s=st();const lead=v.querySelector('.lead');let box=$('v3Let');
  const want=s.kind==='letter'?'only':hasFull()?'inc':'';if(box&&box.dataset.m===want)return;box&&box.remove();if(!want||!lead)return;
  box=mk('div','v3 v3-letinfo');box.id='v3Let';box.dataset.m=want;box.dir=RTL?'rtl':'ltr';
  if(want==='only'){box.innerHTML=`<b>✉️ ${esc(t('l_only_h'))}</b><span>${esc(PLAY()?'':t('l_only_p',{p1:fp(PR.l1),p2:fp(PR.l2)}))}</span>`;const m=$('lMore');if(m){m.placeholder=t('l_desc');const l=m.closest('label');if(l&&l.firstChild&&l.firstChild.nodeType===3)l.firstChild.textContent=t('l_desc')+' *'}}
  else box.innerHTML=`<span>${esc(PLAY()?'':t('l_inc',{p:fp(PR.lx)}))}</span>`;lead.insertAdjacentElement('afterend',box)}
const lkey=()=>{const v=id=>(($(id)||{}).value||'').trim();let c='';try{c=(typeof curLT!=='undefined'&&curLT)||''}catch(_){}return c+'|'+v('lName')+'|'+v('lTown')+'|'+v('lTo')};
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#lGo,#lts .lt,.lt[data-lt],[data-letter]');if(!b)return;const s=st();const full=hasFull(),only=s.kind==='letter';
  if(b.id!=='lGo'){if(only)passLock();return}
  if(!full&&!only)return;
  if(only&&!(($('lMore')||{}).value||'').trim()){e.preventDefault();e.stopImmediatePropagation();const m=$('lMore');m&&(m.focus(),m.scrollIntoView({block:'center'}));return}
  if(only&&!contactOk('letter')){e.preventDefault();e.stopImmediatePropagation();askContact('letter',()=>b.click());return}
  const used=LS.get('mfv3_lk',[]);const key=lkey();if(used.includes(key)){passLock();return}
  const paid=LS.get('mfv3_lp',0),free=full?1:0;if(used.length<free+paid){used.push(key);LS.set('mfv3_lk',used);passLock();return}
  e.preventDefault();e.stopImmediatePropagation();payLetter(full,paid)},true);
function payLetter(full,paid){const price=fp(full?PR.lx:(paid===0?PR.l1:PR.l2));const o=sheet('v3-pay');xbtn(o);const B=o.body;const s=st();const mail=(s.c&&s.c.mail)||(($('lMail')||{}).value||'').trim()||(()=>{try{return localStorage.getItem('mf_mail')||''}catch(_){return ''}})();
  B.appendChild(mk('h2','',esc(PLAY()?'✉️':t('l_pay_h',{p:price}))));B.appendChild(mk('p','v3-s',esc(t('l_pay_p'))));
  const msg=mk('p','v3-err');
  if(!PLAY()){const l=mk('label','v3-conf');const cb=mk('input');cb.type='checkbox';l.appendChild(cb);l.appendChild(document.createTextNode(' '+t('l_conf',{p:price})));B.appendChild(l);
    const ob=mk('button','v3-btn fire','💳 '+esc(t('l_order')+' · '+price));ob.type='button';B.appendChild(ob);
    ob.onclick=async()=>{if(!cb.checked){msg.textContent=t('l_need');return}msg.textContent='';const v=id=>(($(id)||{}).value||'').trim();
      const fields=Object.assign({[t('l_pay_h',{p:price})]:price,Letter:(()=>{try{return (typeof curLT!=='undefined'&&curLT)||''}catch(_){return ''}})(),To:v('lTo'),Town:v('lTown')},contactFields());const subj=APPN+' – '+t('l_pay_h',{p:price})+' – '+((s.c||{}).name||v('lName'));
      send({kind:'letter_order',subject:subj,fields,text:v('lMore')});const a=document.createElement('a');a.href=mailto(subj,fields,v('lMore'));a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();msg.textContent=t('l_sent')}}
  const cr=mk('div','v3-code');const ci=mk('input');ci.placeholder=t('l_code_ph');ci.autocapitalize='characters';ci.dir='ltr';const cbn=mk('button','v3-btn sec',esc(t('l_code')));cbn.type='button';cr.appendChild(ci);cr.appendChild(cbn);B.appendChild(cr);B.appendChild(msg);
  cbn.onclick=async()=>{const c=ci.value.toUpperCase().replace(/[^A-F0-9]/g,'');const pf=typeof pwCodeFor==='function'?pwCodeFor:null;if(!pf||!okMail(mail)){msg.textContent=t('l_bad');return}
    const want=(await pf(mail,'L'+(paid+1))).replace('-','');if(c!==want){msg.textContent=t('l_bad');return}LS.set('mfv3_lp',paid+1);o.close();setTimeout(()=>$('lGo')&&$('lGo').click(),60)}}
/* felling licence: a request form (Israel) / email note (abroad) */
function cutUI(){const v=$('vCut');if(!v||$('v3Cut'))return;const c=st().c||{};const card=mk('div','card v3 v3-cut');card.id='v3Cut';card.dir=RTL?'rtl':'ltr';
  [...v.children].forEach(e=>{if(e.id==='exTrees'||e.classList.contains('lbox')||e===v.firstElementChild)return;e.classList.add('v3-hide')});
  if(!IL||!t('f_go')){card.innerHTML=`<h2>🌳 ${esc(t('f_intl'))}</h2>`;const a=mk('a','v3-btn','✉️ '+esc(t('f_intl_b')));a.href='mailto:'+MAIL+'?subject='+encodeURIComponent(t('f_intl'));a.target='_blank';a.rel='noopener';card.appendChild(a);[...v.children].forEach(e=>{if(e!==v.firstElementChild)e.classList.add('v3-hide')});{const ld=v.querySelector('.lead');if(ld)ld.textContent=''}v.appendChild(card);return}
  card.innerHTML=`<h2>🌳 ${esc(t('f_h'))}</h2>`;{const ld=v.querySelector('.lead');if(ld)ld.textContent=t('f_s')}const f=mk('div','v3-form');
  [['addr',t('f_addr'),'text',1,c.addr],['n',t('f_n'),'number',1,''],['sp',t('f_sp'),'text',0,''],['name',t('c_name'),'text',1,c.name],['tel',t('c_tel'),'tel',1,c.tel],['mail',t('c_mail'),'email',1,c.mail]].forEach(([id,lab,ty,req,val])=>{const l=mk('label','',esc(lab)+(req?' *':''));const i=mk('input');i.type=ty;i.dataset.f=id;i.dataset.l=lab;i.value=val||'';if(id==='sp')i.placeholder=t('f_sp_ph');if(ty==='email')i.dir='ltr';l.appendChild(i);f.appendChild(l)});
  const lp=mk('label','',esc(t('f_ph')));const fi=mk('input');fi.type='file';fi.accept='image/*';fi.multiple=true;lp.appendChild(fi);window.MFV3.fileUI&&window.MFV3.fileUI(fi);f.appendChild(lp);card.appendChild(f);const er=mk('p','v3-err');card.appendChild(er);
  const go=mk('button','v3-btn fire',esc(t('f_go')));go.type='button';card.appendChild(go);
  go.onclick=async()=>{const val={},F={};f.querySelectorAll('[data-f]').forEach(i=>{val[i.dataset.f]=i.value.trim();if(i.value.trim())F[i.dataset.l]=i.value.trim()});if(!val.addr||!val.n||!val.name||!okTel(val.tel)||!okMail(val.mail)){er.textContent=t('c_err');return}er.textContent='';go.disabled=true;go.textContent='…';
    const files=[];for(const x of [...(fi.files||[])].slice(0,6)){const b=await fileB64(x,1280);if(b)files.push({name:x.name.replace(/\.\w+$/,'')+'.jpg',b64:b})}const subj=t('f_h')+' – '+val.name+' – '+val.addr;
    const ok=await send({kind:'felling',subject:subj,fields:F,files});card.innerHTML='';card.appendChild(mk('div','v3-done',`<div class="v3-ok">✓</div><h2>${esc(t('f_done'))}</h2>`));if(!ok)card.appendChild(failBox(subj,F))};
  v.firstElementChild.insertAdjacentElement('afterend',card)}
/* boot */
let tm=0;const ob=new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{try{onGate();mainUI();payUI()}catch(e){console.warn('v3',e)}},120)});
function start(){try{onGate();mainUI();payUI()}catch(e){console.warn('v3',e)}ob.observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})()}catch(e){console.warn('mfv3h',e)}
/* ===== end v3 host ===== */
