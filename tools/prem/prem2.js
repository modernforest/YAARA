
/* ===== Modern Forest pricing v2 ===== */
try{(function(){const DE=document.documentElement;if(DE.__mfPrem2)return;DE.__mfPrem2=1;
const C=@C@,V=C.V,E=C.E,X=C.X,P=C.P,M='modernforest.global@gmail.com',DIR=C.rtl?'rtl':'ltr';
const APP=(document.title||'Sylvia').split('·')[0].trim();
const WAU=C.WA?'https://wa.me/'+C.WA:'';
const $$=(id)=>document.getElementById(id);
function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
const LS={get(k){try{return localStorage.getItem(k)||''}catch(_){return (window.__mf2||{})[k]||''}},set(k,v){try{localStorage.setItem(k,v)}catch(_){(window.__mf2=window.__mf2||{})[k]=v}}};
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v||'').trim());
const mailto=(s,b)=>'mailto:'+M+'?subject='+encodeURIComponent(s)+(b?'&body='+encodeURIComponent(b):'');
function go(u){try{const w=window.open(u,'_blank');if(!w)location.href=u}catch(_){location.href=u}}
const PR=t=>{try{return (window.mfPriceFor&&window.mfPriceFor(t))||P[t]}catch(_){return P[t]}};
const paid2=()=>LS.get('mf_paid2');const has2=k=>paid2().split(/[ ,]+/).includes(k);
const PLAYM=(()=>{try{return typeof PLAY!=='undefined'&&!!PLAY}catch(_){return false}})();
/* ---------- style ---------- */
function css(){if($$('mf2css'))return;const s=el('style');s.id='mf2css';s.textContent=`
.mf2{font-family:inherit;color:#eef6f0}.mf2 *{box-sizing:border-box}
.mf2-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(3,8,6,.97);overflow:auto;-webkit-overflow-scrolling:touch;padding:16px 14px 48px;animation:mf2in .18s ease-out}
@keyframes mf2in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.mf2-w{max-width:580px;margin:0 auto;display:grid;gap:12px}
.mf2-top{display:flex;justify-content:space-between;align-items:center;gap:10px;position:sticky;top:-16px;padding:10px 0;background:rgba(3,8,6,.96);z-index:2}
.mf2-tag{font-size:11px;letter-spacing:2px;color:#ffc23d;font-weight:900;direction:ltr}
.mf2-x{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;padding:9px 15px;font:inherit;font-weight:800;cursor:pointer;min-height:40px}
.mf2-h{font-size:23px;font-weight:900;line-height:1.25;margin:0}
.mf2-p{line-height:1.6;margin:0}
.mf2-box{padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);line-height:1.55}
.mf2-gold{background:rgba(255,194,61,.13);border-color:rgba(255,194,61,.7)}
.mf2-green{background:rgba(62,224,138,.10);border-color:rgba(62,224,138,.5)}
.mf2-box ul{margin:6px 0 0;padding-inline-start:20px;display:grid;gap:5px}
.mf2-box b.mf2-t{display:block;font-size:16px;color:#ffd59a;margin-bottom:4px}
.mf2-price{font-size:26px;font-weight:900;color:#ffc23d;line-height:1.1}
.mf2-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;text-align:center;padding:14px;border-radius:14px;border:0;background:#ffc23d;color:#111;font:inherit;font-weight:900;font-size:16px;text-decoration:none;cursor:pointer;min-height:50px}
.mf2-btn.sec{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25)}
.mf2-btn.wa{background:#25d366;color:#05230f}
.mf2-btn:active{transform:scale(.985)}
.mf2-f{display:grid;gap:10px}
.mf2-f label{display:grid;gap:4px;font-size:14px;font-weight:700}
.mf2-f input,.mf2-f select,.mf2-f textarea{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:#fff;font:inherit;font-weight:400;font-size:16px}
.mf2-f select option{color:#111}
.mf2-f .bad{border-color:#ff6a6a!important;box-shadow:0 0 0 2px rgba(255,106,106,.25)}
.mf2-f2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mf2-err{color:#ff9b9b;font-weight:700;min-height:1em;margin:0}
.mf2-note{font-size:12.5px;opacity:.72;line-height:1.5;margin:0}
.mf2-code{display:grid;gap:8px}.mf2-code .mf2-r{display:flex;gap:8px}.mf2-code input{flex:1}
.mf2-code .mf2-r .mf2-btn{width:auto;padding:0 18px}
.mf2-ch{margin:10px 0 14px;display:grid;gap:10px}
.mf2-ch h2{font-size:18px;font-weight:900;text-align:center;margin:0}
.mf2-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mf2-o{position:relative;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center;padding:14px 10px 12px;border-radius:16px;font:inherit;color:#eef6f0;cursor:pointer;background:rgba(255,255,255,.06);border:1.5px solid rgba(62,224,138,.5);min-height:132px;transition:transform .12s,border-color .12s}
.mf2-o:hover{transform:translateY(-1px);border-color:#3ee08a}
.mf2-o.g{background:linear-gradient(135deg,rgba(255,194,61,.17),rgba(255,106,43,.10));border-color:#ffc23d}
.mf2-o .mf2-n{font-size:15.5px;font-weight:900;line-height:1.2}.mf2-o .mf2-s{font-size:12.5px;opacity:.85;line-height:1.35}
.mf2-o .mf2-pr{margin-top:auto;font-size:19px;font-weight:900;color:#3ee08a}.mf2-o.g .mf2-pr{color:#ffc23d}
.mf2-o .mf2-bd{position:absolute;top:-9px;inset-inline-start:10px;font-size:10px;font-weight:900;letter-spacing:1px;padding:2px 8px;border-radius:999px;background:#ffc23d;color:#111;direction:ltr}
.mf2-card{margin:14px 0;padding:16px;border-radius:16px;text-align:center;border:1px solid rgba(255,194,61,.6);background:linear-gradient(135deg,rgba(255,194,61,.15),rgba(255,106,43,.09));color:#eef6f0}
.mf2-card .mf2-btn{margin-top:12px}
.mf2-tiers{display:grid;gap:10px}
.mf2-tier{text-align:start;padding:14px;border-radius:14px;border:1.5px solid rgba(62,224,138,.45);background:rgba(255,255,255,.04)}
.mf2-tier.best{border-color:#ffc23d;background:rgba(255,194,61,.07)}
.mf2-tier .mf2-hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.mf2-tier .mf2-hd b{font-size:17px}.mf2-tier .mf2-hd .mf2-pr{font-size:22px;font-weight:900;color:#3ee08a}.mf2-tier.best .mf2-hd .mf2-pr{color:#ffc23d}
.mf2-tier ul{margin:8px 0 10px;padding-inline-start:20px;display:grid;gap:4px;line-height:1.45}
.mf2-wk{margin:14px 0;padding:16px;border-radius:18px;border:2px solid #3ee08a;background:linear-gradient(160deg,rgba(62,224,138,.16),rgba(11,61,42,.35));color:#eef6f0}
.mf2-wk h3{margin:0 0 6px;font-size:19px;font-weight:900;line-height:1.3}
.mf2-wk .mf2-gr{display:grid;gap:8px;margin:10px 0}
.mf2-wk details{border-radius:12px;background:rgba(0,0,0,.18);padding:8px 12px}
.mf2-wk summary{cursor:pointer;font-weight:800;color:#bff5d6}
.mf2-wk ul{margin:6px 0 2px;padding-inline-start:20px;display:grid;gap:4px;line-height:1.45;font-size:14.5px}
.mf2-wk .mf2-btn{background:#3ee08a;color:#062014}
.mf2-done{padding:14px;border-radius:16px;border:2px solid #25d366;background:rgba(37,211,102,.10)}
@media (prefers-reduced-motion:reduce){.mf2-ov{animation:none}.mf2-o{transition:none}}
`;document.head.appendChild(s)}
/* ---------- modal ---------- */
function modal(id,tag){const o0=$$(id);if(o0)o0.remove();css();const o=el('div','mf2 mf2-ov');o.id=id;o.dir=DIR;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  const w=el('div','mf2-w');o.appendChild(w);const top=el('div','mf2-top');top.appendChild(el('div','mf2-tag',tag));const x=el('button','mf2-x','✕ '+E.close);x.type='button';
  const close=()=>{o.remove();document.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',k);x.onclick=close;top.appendChild(x);w.appendChild(top);
  document.body.appendChild(o);setTimeout(()=>{try{x.focus()}catch(_){}},30);return {o,w,close}}
function box(cls,html){const b=el('div','mf2-box '+(cls||''));if(html!=null)b.textContent=html;return b}
function list(t,items,cls){const b=box(cls);if(t)b.appendChild(el('b','mf2-t',t));const u=el('ul');items.forEach(i=>u.appendChild(el('li','',i)));b.appendChild(u);return b}
/* ---------- after payment ---------- */
function afterPay(kind){const d=el('div','mf2-done mf2');d.dir=DIR;d.appendChild(el('div','mf2-h','✓ '+V.okh));d.appendChild(el('p','mf2-p',V.okl));
  const g=el('div','');g.style.cssText='display:grid;gap:8px;margin:10px 0';
  const ks=String(kind).split(/[ ,]+/);
  if(ks.includes('visit'))g.appendChild(list('📋 '+V.prep_h,V.sv_prep));
  if(ks.includes('expert')||!ks.includes('visit')){g.appendChild(el('div','mf2-p','📋 '+V.prep_h+':'));g.lastChild.style.fontWeight='900';E.S.forEach(s=>g.appendChild(list(s[0],s[1])));g.appendChild(box('mf2-gold','🚁 '+E.drone))}
  d.appendChild(g);
  if(WAU){const a=el('a','mf2-btn wa','💬 '+V.wa);a.href=WAU+'?text='+encodeURIComponent(APP+' · '+ks.map(k=>k==='visit'?X.vname:X.ename).join(' + ')+(S&&S.town?' · '+S.town:''));a.target='_blank';a.rel='noopener';d.appendChild(a)}
  else d.appendChild(el('p','mf2-p',V.wasoon));
  return d}
/* code entry: tiers = list of tiers this box can unlock */
function codeBox(tiers,onOk){const b=el('div','mf2-box mf2-code');b.appendChild(el('b','mf2-t',V.paid));const f=el('div','mf2-f');
  const m=el('input');m.type='email';m.autocomplete='email';m.placeholder=V.f_mail;m.value=LS.get('mf_mail');const r=el('div','mf2-r');const c=el('input');c.placeholder=V.codeph;c.autocapitalize='characters';c.setAttribute('aria-label',V.codeph);
  const bt=el('button','mf2-btn',V.codebtn);bt.type='button';r.appendChild(c);r.appendChild(bt);const er=el('p','mf2-err');f.appendChild(m);f.appendChild(r);f.appendChild(er);b.appendChild(f);
  bt.onclick=async()=>{er.textContent='';m.classList.remove('bad');const mv=m.value.trim();if(!okMail(mv)){m.classList.add('bad');m.focus();return}
    const code=c.value.toUpperCase().replace(/[^A-F0-9]/g,'');let ok='';for(const t of tiers){if(code===(await pwCodeFor(mv,t)).replace('-','')){ok=t;break}}
    if(!ok){er.textContent=V.badcode;return}LS.set('mf_mail',mv);unlock(ok);onOk&&onOk(ok)};return b}
function unlock(t){if(t==='expert'||t==='visit'){const cur=paid2().split(/[ ,]+/).filter(Boolean);if(!cur.includes(t))cur.push(t);LS.set('mf_paid2',cur.join(' '));LS.set('mf_tier','full')}else LS.set('mf_tier',t);
  try{if(!$$('results').hidden&&S.ai)showResults(true)}catch(_){}try{refresh()}catch(_){}}
/* ---------- expert report ---------- */
function expert(){const {w}=modal('mfPremM','MODERN FOREST · '+X.ename.toUpperCase());
  if(has2('expert')){w.appendChild(afterPay('expert'));return}
  w.appendChild(el('h2','mf2-h',E.t));
  const pr=el('div','mf2-box mf2-gold');pr.appendChild(el('div','mf2-price',E.p));pr.appendChild(el('p','mf2-p','🎥 '+V.vid));const bg=el('p','mf2-note',V.big);bg.style.marginTop='6px';pr.appendChild(bg);w.appendChild(pr);
  w.appendChild(el('p','mf2-p',E.d));
  w.appendChild(box('mf2-green','✓ '+E.more));w.appendChild(box('mf2-green','✉️ '+E.let));
  w.appendChild(el('div','mf2-h',E.h));w.lastChild.style.fontSize='19px';
  w.appendChild(box('mf2-gold','🚁 '+E.drone));E.S.forEach(s=>w.appendChild(list(s[0],s[1])));
  const pay=el('p','mf2-p','💳 '+E.pay);pay.style.cssText='font-weight:800;color:#3ee08a';w.appendChild(pay);
  w.appendChild(el('p','mf2-p',C.ST[4]||''));w.appendChild(el('p','mf2-p',E.how));
  const a=el('a','mf2-btn','✉️ '+E.mail+' · '+P.expert);a.href=mailto(E.subj+' · '+P.expert,E.body+(S&&S.town?'\n'+V.f_town+': '+S.town:'')+'\n'+X.ename+': '+P.expert+'\n');a.dataset.mft='1';w.appendChild(a);
  w.appendChild(codeBox(['expert'],()=>expert()));w.appendChild(el('p','mf2-note',E.disc))}
/* ---------- site visit form ---------- */
function visit(){const {w}=modal('mfVisitM','MODERN FOREST · '+X.vname.toUpperCase());
  if(has2('visit')){w.appendChild(afterPay('visit'));return}
  w.appendChild(el('h2','mf2-h',V.sv_h));w.appendChild(el('p','mf2-p',V.sv_d));
  const pay=el('p','mf2-p','💳 '+E.pay);pay.style.cssText='font-weight:800;color:#3ee08a';w.appendChild(pay);
  const f=el('form','mf2-f');f.noValidate=true;w.appendChild(f);const F={};
  const inp=(k,lab,type,opts,req)=>{const L=el('label');L.appendChild(el('span','',lab+(req?' *':'')));let i;
    if(opts){i=el('select');i.appendChild(new Option('—',''));opts.forEach(o=>i.appendChild(new Option(o,o)))}else{i=el(type==='area'?'textarea':'input');if(type&&type!=='area')i.type=type;if(type==='area')i.rows=2}
    i.name=k;L.appendChild(i);F[k]={i,lab,req};return L};
  const row=(...a)=>{const r=el('div','mf2-f2');a.forEach(x=>r.appendChild(x));f.appendChild(r)};
  f.appendChild(inp('name',V.f_name,'text',null,1));F.name.i.autocomplete='name';
  f.appendChild(inp('mail',V.f_mail,'email',null,1));F.mail.i.autocomplete='email';F.mail.i.value=LS.get('mf_mail');
  row(inp('country',V.f_country,'text',null,1),inp('town',V.f_town,'text',null,1));F.country.i.autocomplete='country-name';if(S&&S.town)F.town.i.value=S.town;
  f.appendChild(inp('pin',V.f_pin,'text'));
  row(inp('type',V.f_type,null,V.o_type),inp('size',V.f_size,'text'));
  row(inp('nb',V.f_nb,'number'),inp('dist',V.f_dist,'number'));F.nb.i.inputMode='numeric';F.dist.i.inputMode='numeric';
  f.appendChild(inp('veg',V.f_veg,'text'));
  row(inp('why',V.f_why,null,V.o_why),inp('when',V.f_when,'text'));
  row(inp('acc',V.f_acc,null,V.o_acc),inp('dates',V.f_dates,'text'));
  f.appendChild(box('mf2-gold','📎 '+V.f_att));
  const er=el('p','mf2-err');f.appendChild(er);
  const sb=el('button','mf2-btn','✉️ '+V.f_send);sb.type='submit';f.appendChild(sb);
  f.onsubmit=e=>{e.preventDefault();er.textContent='';let bad=null;Object.values(F).forEach(x=>{x.i.classList.remove('bad');const v=x.i.value.trim();if(x.req&&(!v||(x.i.type==='email'&&!okMail(v)))){x.i.classList.add('bad');bad=bad||x.i}});
    if(bad){er.textContent=V.f_req;bad.focus();return}LS.set('mf_mail',F.mail.i.value.trim());
    const body=Object.values(F).map(x=>x.lab+': '+(x.i.value.trim()||'—')).join('\n')+'\n\n'+V.f_att+'\n\n('+APP+' · '+C.v+')';
    go(mailto(V.sv_subj+' – '+F.town.i.value.trim(),body))};
  w.appendChild(codeBox(['visit'],()=>visit()))}
/* ---------- works block (Israel) ---------- */
function works(id,open){const W=C.W;if(!W)return null;const c=el('section','mf2-wk mf2');c.id=id;c.dir=DIR;
  c.appendChild(el('h3','','🛠️ '+W.head));c.appendChild(el('p','mf2-p',W.d));
  const gr=el('div','mf2-gr');W.g.forEach((g,i)=>{const d=el('details');if(open)d.open=true;d.appendChild(el('summary','',g[0]+' ('+g[1].length+')'));const u=el('ul');g[1].forEach(t=>u.appendChild(el('li','',t)));d.appendChild(u);gr.appendChild(d)});c.appendChild(gr);
  const a=el('a','mf2-btn','✉️ '+W.b);a.href=mailto(W.subj+(S&&S.town?' – '+S.town:''),W.body);a.dataset.mft='1';c.appendChild(a);return c}
/* ---------- opening screen: 4 offers ---------- */
function chooser(){const y=document.querySelector('#vMap > .yaara');const st=$$('steps');if(!y&&!st)return;if($$('mfChoose'))return;css();
  if(PLAYM){if(!$$('mfWorksS')){const wk=works('mfWorksS',false);if(wk)(y?y.insertAdjacentElement('afterend',wk):st.insertAdjacentElement('beforebegin',wk))}return}
  const c=el('div','mf2-ch mf2');c.id='mfChoose';c.dir=DIR;
  const pd=paid2();if(pd)c.appendChild(afterPay(pd));
  c.appendChild(el('h2','',C.ST[0]));const g=el('div','mf2-g');c.appendChild(g);
  const opt=(gold,badge,n,s,pr,fn)=>{const b=el('button','mf2-o'+(gold?' g':''));b.type='button';if(badge)b.appendChild(el('span','mf2-bd',badge));b.appendChild(el('span','mf2-n',n));b.appendChild(el('span','mf2-s',s));b.appendChild(el('span','mf2-pr',pr));b.onclick=fn;g.appendChild(b)};
  const toMap=()=>{const m=$$('map')||$$('steps');m&&m.scrollIntoView({behavior:'smooth',block:'start'})};
  opt(0,'',X.sname,V.blist[1],P.basic,toMap);
  opt(0,'',X.fname,C.ST[2],P.full,toMap);
  opt(1,'✦ EXPERT',X.ename,'🎥 '+V.vid,P.expert,expert);
  opt(1,'',X.vname,V.sv_d.split(/(?<=[.!?。])\s*/)[0],X.q,visit);
  if(y)y.insertAdjacentElement('afterend',c);else st.insertAdjacentElement('beforebegin',c);
  const wk=works('mfWorksS',false);if(wk)c.insertAdjacentElement('afterend',wk)}
/* ---------- paywall: fixed prices ---------- */
function fixPw(R){const card=R&&R.querySelector('.pw');if(!card||card.dataset.mf2)return;card.dataset.mf2='1';css();const tier=pwTier();
  /* Play: no prices and no buying; only the code box stays (all four tiers accepted) */
  if(!PLAYM){
  const pi=card.querySelector('.pw-i');if(pi)pi.textContent=V.intro;
  if(tier==='basic'){const h=card.querySelector('h3');if(h)h.textContent=V.up}
  const old=card.querySelector('.pw-tiers');const fu=old&&old.querySelector('ul');const fname=(old&&old.querySelector('.pw-tn')||{}).textContent||X.fname;const fbtn=(old&&old.querySelector('[data-buy]')||{}).textContent||X.fname;
  const tw=el('div','mf2-tiers mf2');
  const tierEl=(t,name,items,btn,best)=>{const d=el('div','mf2-tier'+(best?' best':''));const hd=el('div','mf2-hd');hd.appendChild(el('b','',name));hd.appendChild(el('span','mf2-pr',PR(t)));d.appendChild(hd);d.appendChild(el('div','mf2-note',V.fper));
    const u=el('ul');items.forEach(i=>u.appendChild(el('li','',i)));d.appendChild(u);const b=el('button','btn '+(best?'fire':'pri')+' wide','');b.type='button';b.textContent=btn+' · '+PR(t);b.onclick=()=>buy(t,name);d.appendChild(b);return d};
  if(tier!=='basic')tw.appendChild(tierEl('basic',V.bname,V.blist,V.bbtn,false));
  tw.appendChild(tierEl('full',fname,fu?[...fu.querySelectorAll('li')].map(l=>l.textContent):[],fbtn,true));
  if(old)old.replaceWith(tw);else card.appendChild(tw);
  function buy(t,name){const mi=$$('pwMail');const m=mi&&mi.value.trim();if(!okMail(m)){if(mi){mi.style.outline='2px solid #ff6a6a';mi.focus();mi.scrollIntoView({block:'center'})}return}mi.style.outline='';LS.set('mf_mail',m);
    const pk=window.mfPayKey?window.mfPayKey(t):t,pp=(window.MF_PAYPAL||{})[pk];if(pp){go(pp);return}
    const lb=window.mfLeadBody?window.mfLeadBody():'';go(mailto(APP+' – '+name+' – '+PR(t),name+' · '+PR(t)+'\n'+V.f_town+': '+(S.town||'')+'\n'+V.f_mail+': '+m+'\n'+(lb?'\n'+lb+'\n':'')))}
  }
  const ok=$$('pwOk');if(ok)ok.onclick=async()=>{const mi=$$('pwMail'),m=mi&&mi.value.trim(),msg=$$('pwMsg');if(!okMail(m)){mi&&mi.focus();return}
    const c=($$('pwCode').value||'').toUpperCase().replace(/[^A-F0-9]/g,'');let got='';for(const t of ['full','basic','expert','visit'])if(c===(await pwCodeFor(m,t)).replace('-','')){got=t;break}
    if(got){LS.set('mf_mail',m);unlock(got)}else if(msg)msg.textContent=V.badcode}}
/* ---------- results: expert + visit + works ---------- */
function resultsCards(){const R=$$('results');const bd=R&&!R.hidden&&R.querySelector('.sheet .bd');if(!bd)return;
  if(!$$('mfPrem')&&!(PLAYM&&!paid2())){const c=el('div','mf2-card mf2');c.id='mfPrem';c.dir=DIR;const pd=paid2();
    if(pd)c.appendChild(afterPay(pd));
    else{c.appendChild(el('div','mf2-tag','✦ MODERN FOREST · EXPERT ✦'));const h=el('div','mf2-h',E.t);h.style.cssText='font-size:19px;margin:6px 0 2px';c.appendChild(h);
      c.appendChild(el('div','mf2-price',E.p));c.appendChild(el('p','mf2-p','🎥 '+V.vid));const d=el('p','mf2-p',E.d);d.style.cssText='opacity:.9;margin-top:6px';c.appendChild(d);
      const bg=el('p','mf2-note',V.big);bg.style.marginTop='6px';c.appendChild(bg);
      const b=el('button','mf2-btn','📋 '+E.b);b.type='button';b.onclick=expert;c.appendChild(b);
      const v=el('div','mf2-box');v.style.cssText='margin-top:12px;text-align:start';v.appendChild(el('b','mf2-t','🧭 '+V.sv_t+' · '+X.q));v.appendChild(el('p','mf2-p',V.sv_d));const vb=el('button','mf2-btn sec','✉️ '+V.sv_b);vb.type='button';vb.style.marginTop='10px';vb.onclick=visit;v.appendChild(vb);c.appendChild(v)}
    const pw=bd.querySelector('.pw');const sup=bd.querySelector('.mfx-sup');if(pw)pw.insertAdjacentElement('afterend',c);else if(sup)sup.insertAdjacentElement('beforebegin',c);else bd.appendChild(c)}
  if(C.W&&!$$('mfWorksR')){const wk=works('mfWorksR',true);const p=$$('mfPrem');p?p.insertAdjacentElement('afterend',wk):bd.appendChild(wk)}}
function refresh(){['mfChoose','mfWorksS','mfPrem','mfWorksR'].forEach(i=>{const e=$$(i);e&&e.remove()});all()}
/* ---------- hooks ---------- */
try{if(typeof paywall==='function'){const PW0=paywall;paywall=function(R){const r=PW0.apply(this,arguments);try{fixPw(R)}catch(e){console.warn(e)}return r}}}catch(e){console.warn(e)}
/* PDF: summary tier = no budget phases; Israel = works block at the end */
try{if(typeof mfxCapture==='function'){const CAP=mfxCapture;mfxCapture=async function(){const a=S.ai,basic=pwTier()==='basic';let c;
  if(basic&&a){S.ai=Object.assign({},a,{milestones:[],totalCost:''})}window.__mfSumH=basic?V.bname:'';
  try{c=await CAP.apply(this,arguments)}finally{S.ai=a;window.__mfSumH=''}
  if(!c||!C.W)return c;return pdfWorks(c)}}}catch(e){console.warn(e)}
function pdfWorks(c){const W=c.width,L=C.W,pad=50,w=W-2*pad,R=C.rtl?W-pad:pad;const t=document.createElement('canvas').getContext('2d');
  const font=(wt,sz)=>wt+' '+sz+'px Heebo,Arial,sans-serif';
  const wrap=(x,s,y,lh,draw)=>{const words=String(s).split(/\s+/);let line='';for(const wd of words){const tr=line?line+' '+wd:wd;if(x.measureText(tr).width>w&&line){draw&&x.fillText(line,R,y);y+=lh;line=wd}else line=tr}if(line){draw&&x.fillText(line,R,y);y+=lh}return y};
  const paint=(x,draw)=>{let y=60;x.direction=DIR;x.textAlign=C.rtl?'right':'left';x.textBaseline='alphabetic';
    x.fillStyle='#0b3d2a';x.font=font(900,34);y=wrap(x,L.head,y,44,draw);x.fillStyle='#24382d';x.font=font(400,22);y=wrap(x,L.d,y+4,32,draw)+8;
    L.g.forEach(g=>{x.fillStyle='#0b6b43';x.font=font(800,24);y=wrap(x,g[0],y+10,34,draw);x.fillStyle='#1d2a23';x.font=font(400,20);g[1].forEach(i=>{y=wrap(x,'• '+i,y,29,draw)})});
    x.fillStyle='#0b3d2a';x.font=font(800,22);y=wrap(x,'✉ '+L.b+': '+M,y+18,32,draw);return y+30};
  t.canvas.width=W;const hh=paint(t,false);
  let bottom=c.height;try{const d=c.getContext('2d').getImageData(0,0,W,c.height).data;for(let yy=c.height-1;yy>=0;yy-=2){let blank=true;for(let xx=0;xx<W;xx+=6){const k=(yy*W+xx)*4;if(d[k]<245||d[k+1]<245||d[k+2]<245){blank=false;break}}if(!blank){bottom=Math.min(c.height,yy+30);break}}}catch(_){}
  const o=document.createElement('canvas');o.width=W;o.height=bottom+hh+20;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,o.height);x.drawImage(c,0,0);
  x.save();x.translate(0,bottom);x.fillStyle='#eaf7ef';x.fillRect(pad-20,10,W-2*pad+40,hh);x.fillStyle='#3ee08a';x.fillRect(pad-20,10,W-2*pad+40,6);x.restore();
  x.save();x.translate(0,bottom+10);paint(x,true);x.restore();return o}
function all(){css();chooser();resultsCards()}
let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{try{all()}catch(e){console.warn(e)}},200)}).observe(DE,{childList:true,subtree:true});all();
})()}catch(e){console.warn(e)}
