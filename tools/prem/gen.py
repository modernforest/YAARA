# Modern Forest pricing v2 (decisions of 18.12.2026) + works block (Israel versions).
# prem(v,h) -> JS block injected into variant v. h = the variant's HTML (used to read
# localized strings that already exist in it: full-plan name, purchase-email templates).
import json,sys,re,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import en,tr1,tr2,start as SM,extra as XM,v2_en_he,v2_a,v2_b,v2_c,works
T={**en.T,**tr1.T,**tr2.T,**v2_c.T}
ST={**SM.ST,**v2_c.ST}
EX={**XM.EX,**v2_c.EX}
L={**v2_en_he.L,**v2_a.L,**v2_b.L,**v2_c.L}
LANG={'he':'he','en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr'}
EUR={'es','pt','el','it','de','fr','hr'}
ISR={'he':'he','il':'ar','ru':'ru'}
WA='972543020402'
def prices(v):
  if v=='he': N={'basic':29,'full':49,'expert':99};f=lambda n:f'{n} ₪'
  elif v in EUR: N={'basic':10,'full':15,'expert':99};f=lambda n:f'{n} €'
  else: N={'basic':10,'full':15,'expert':99};f=lambda n:f'${n}'
  return N,{k:f(n) for k,n in N.items()}
def _grab(h,v):
  g={}
  m=re.search(r"\(t==='full'\?'(.*?)'\+amt\.full\+'(.*?)':'(.*?)'\+amt\.basic\+'(.*?)'\)\+\(S\.town\|\|''\)\+'(.*?)'\+m\)",h or '')
  assert m,(v,'buy template');g['f']=[m.group(1),m.group(2)];g['b']=[m.group(3),m.group(4)];g['me']=m.group(5)
  a=h.find('function paywall(R)');seg=h[a:h.find('\n\n',a)]
  g['em']=re.search(r"\$\('pwMsg'\)\.textContent='(.*?)'",seg).group(1)
  g['bad']=re.findall(r"else \$\('pwMsg'\)\.textContent='(.*?)'\}\}",seg)[-1]
  g['fn']=re.search(r'<b class="pw-tn">([^<]+)</b>',seg).group(1)
  return g
JS=r'''
/* ===== Modern Forest Pricing v2 ===== */
try{(function(){const DE=document.documentElement;if(DE.__mfP2)return;DE.__mfP2=1;
const D=@D@,L=D.L,X=D.X,B=D.B,M='modernforest.global@gmail.com',WA='https://wa.me/'+D.wa;
const play=()=>{try{return typeof PLAY!=='undefined'&&!!PLAY}catch(_){return false}};
function el(t,css,txt){const e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
function btn(txt,css,fn){const b=el('button','display:block;width:100%;padding:13px;border:0;border-radius:12px;font:inherit;font-weight:900;cursor:pointer;'+css,txt);b.type='button';if(fn)b.onclick=fn;return b}
function link(txt,href,css){const a=el('a','display:block;text-align:center;padding:13px;border-radius:12px;font-weight:900;text-decoration:none;'+css,txt);a.href=href;a.target='_blank';a.rel='noopener';return a}
function mailto(s,b){return 'mailto:'+M+'?subject='+encodeURIComponent(s)+(b?'&body='+encodeURIComponent(b):'')}
function okMail(v){v=String(v||'').trim();return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?v:''}
function svc(){try{return JSON.parse(localStorage.getItem('mf_svc')||'[]')}catch(_){return window.__mfSvc||[]}}
function tierNow(){try{return typeof pwTier==='function'?pwTier():''}catch(_){return ''}}
function setTier(t){if(t==='basic'&&tierNow()==='full')return;try{localStorage.setItem('mf_tier',t)}catch(_){window.__mfTier=t}}
function apply(t){if(t==='expert'||t==='visit'){const s=svc();if(!s.includes(t))s.push(t);try{localStorage.setItem('mf_svc',JSON.stringify(s))}catch(_){window.__mfSvc=s}setTier('full')}else setTier(t)}
async function verify(m,c){c=String(c||'').toUpperCase().replace(/[^A-F0-9]/g,'');if(c.length!==8||typeof pwCodeFor!=='function')return '';for(const t of ['full','basic','expert','visit'])if(c===(await pwCodeFor(m,t)).replace('-',''))return t;return ''}
function rerender(){try{const R=document.getElementById('results');if(R&&!R.hidden&&typeof showResults==='function')showResults(true)}catch(_){}}
/* ---- paywall: fixed prices (pay-what-you-want cancelled) ---- */
function buy(t){const mi=document.getElementById('pwMail'),msg=document.getElementById('pwMsg');const m=okMail(mi&&mi.value);if(!m){if(msg)msg.textContent=B.em;mi&&mi.focus();return}try{localStorage.setItem('mf_mail',m)}catch(_){}
 const n=D.N[t],u=(typeof PAY_URL!=='undefined'&&PAY_URL&&PAY_URL[t])||'';
 if(u){open(u+(u.includes('?')?'&':'?')+'prefilled_email='+encodeURIComponent(m)+'&amount='+n,'_blank');return}
 const body=(t==='full'?B.f[0]+n+B.f[1]:B.b[0]+n+B.b[1])+((typeof S!=='undefined'&&S.town)||'')+B.me+m;
 open(mailto(t==='full'?B.fn+' · '+D.P.full:L.bname+' · '+D.P.basic,body),'_blank')}
async function pwCode(){const mi=document.getElementById('pwMail'),msg=document.getElementById('pwMsg');const m=okMail(mi&&mi.value);if(!m){if(msg)msg.textContent=B.em;return}
 const t=await verify(m,(document.getElementById('pwCode')||{}).value);if(!t){if(msg)msg.textContent=B.bad;return}
 try{localStorage.setItem('mf_mail',m)}catch(_){}apply(t);if(typeof showResults==='function')showResults(true);if(t==='expert'||t==='visit')setTimeout(()=>modal(t),200)}
function fixPw(R){if(play()||!R)return;const c=R.querySelector('.pw');if(!c||c.__p2)return;c.__p2=1;const tier=tierNow();
 const pi=c.querySelector('.pw-i');if(pi)pi.textContent=L.intro;
 if(tier==='basic'){const h=c.querySelector('h3');if(h)h.textContent=L.up}
 c.querySelectorAll('.pw-ch,.pw-fl').forEach(n=>n.remove());
 const full=c.querySelector('.pw-t.best')||c.querySelector('.pw-t');
 if(full){const pr=full.querySelector('.pw-pr');if(pr){pr.textContent='';pr.appendChild(el('b','display:block;font-size:28px;font-weight:900;color:#ffc23d',D.P.full));pr.appendChild(el('span','font-size:13px;opacity:.85',L.fper))}
  if(tier!=='basic'){const b=el('div');b.className='pw-t pw-basic';b.appendChild(el('b','',L.bname)).className='pw-tn';const pr2=el('div');pr2.className='pw-pr';pr2.appendChild(el('b','display:block;font-size:24px;font-weight:900;color:#3ee08a',D.P.basic));b.appendChild(pr2);
   const u=el('ul');L.blist.forEach(t=>u.appendChild(el('li','',t)));b.appendChild(u);const g=el('button','',L.bbtn);g.type='button';g.className='btn pri wide';g.dataset.buy='basic';b.appendChild(g);full.before(b)}}
 c.querySelectorAll('[data-buy]').forEach(x=>x.onclick=()=>buy(x.dataset.buy));
 const ok=c.querySelector('#pwOk');if(ok)ok.onclick=pwCode}
try{if(typeof paywall==='function'&&!paywall.__p2){const PW0=paywall;paywall=function(R){const r=PW0.apply(this,arguments);try{fixPw(R)}catch(_){}return r};paywall.__p2=1}}catch(_){}
/* ---- after payment: what to prepare + WhatsApp ---- */
function paidBox(t){const b=el('div','padding:14px;border-radius:14px;background:rgba(62,224,138,.12);border:1.5px solid #3ee08a;display:grid;gap:8px;line-height:1.55');b.className='mf-paid';b.dataset.t=t;
 b.appendChild(el('div','font-size:18px;font-weight:900;color:#3ee08a','✓ '+L.okh));b.appendChild(el('div','',L.okl));b.appendChild(el('div','font-weight:900;color:#ffd59a',L.prep_h));
 if(t==='expert')X.S.forEach(s=>{b.appendChild(el('div','font-weight:800',s[0]));const u=el('ul','margin:0;padding-inline-start:20px;display:grid;gap:4px');s[1].forEach(i=>u.appendChild(el('li','',i)));b.appendChild(u)});
 else{const u=el('ul','margin:0;padding-inline-start:20px;display:grid;gap:4px');L.sv_prep.forEach(i=>u.appendChild(el('li','',i)));b.appendChild(u)}
 const a=link('💬 '+L.wa,WA,'background:#25d366;color:#06240f');a.className='mf-wa';b.appendChild(a);return b}
function codeBox(t,o){const b=el('div','padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);display:grid;gap:8px');
 b.appendChild(el('div','font-weight:800',L.paid));const mi=el('input','padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:#0d1712;color:#fff;font:inherit');mi.type='email';mi.placeholder=L.f_mail;mi.className='mf-cm';try{mi.value=localStorage.getItem('mf_mail')||''}catch(_){}
 const ci=el('input','padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:#0d1712;color:#fff;font:inherit;text-transform:uppercase');ci.placeholder=L.codeph+' (XXXX-XXXX)';ci.className='mf-cc';ci.autocapitalize='characters';
 const ms=el('div','color:#ffd166;min-height:1em;font-size:14px');ms.className='mf-cmsg';
 const go=btn(L.codebtn,'background:#3ee08a;color:#06240f',async()=>{const m=okMail(mi.value);if(!m){ms.textContent=B.em;return}const r=await verify(m,ci.value);if(!r){ms.textContent=L.badcode;return}try{localStorage.setItem('mf_mail',m)}catch(_){}apply(r);o.remove();if(r==='expert'||r==='visit')modal(r);rerender();cards()});go.className='mf-cgo';
 [mi,ci,go,ms].forEach(x=>b.appendChild(x));b.appendChild(el('div','font-size:13px;opacity:.75',L.wasoon));return b}
/* ---- expert report / site visit modal ---- */
function modal(t){const old=document.getElementById('mfPremM');if(old)old.remove();const o=el('div','position:fixed;inset:0;z-index:2147483000;background:#050b08;overflow:auto;padding:18px 14px 40px;font-family:inherit;color:#eef6f0');o.id='mfPremM';o.dir=D.rtl?'rtl':'ltr';o.dataset.t=t;
 const w=el('div','max-width:560px;margin:0 auto;display:grid;gap:12px');o.appendChild(w);
 const top=el('div','display:flex;justify-content:space-between;align-items:center;gap:10px');top.appendChild(el('div','font-size:12px;letter-spacing:2px;color:#ffc23d;font-weight:800;direction:ltr','MODERN FOREST'));const x=el('button','background:rgba(255,255,255,.1);color:#fff;border:0;border-radius:999px;padding:8px 14px;font:inherit;font-weight:700','✕ '+X.close);x.type='button';x.onclick=()=>o.remove();top.appendChild(x);w.appendChild(top);
 const paid=svc().includes(t);if(paid)w.appendChild(paidBox(t));
 if(t==='expert'){
  w.appendChild(el('div','font-size:24px;font-weight:900;line-height:1.2',X.t));
  w.appendChild(el('div','font-size:22px;font-weight:900;color:#ffc23d',X.p.replace('{P}',D.P.expert)));
  w.appendChild(el('div','padding:10px 12px;border-radius:12px;background:rgba(62,224,138,.10);border:1px solid rgba(62,224,138,.45);font-weight:700;line-height:1.5','🎥 '+L.vid));
  w.appendChild(el('div','font-size:14px;line-height:1.5;opacity:.9','* '+L.big));
  w.appendChild(el('div','line-height:1.55',X.d));
  if(X.let)w.appendChild(el('div','padding:12px 14px;border-radius:14px;background:rgba(62,224,138,.10);border:1px solid rgba(62,224,138,.45);line-height:1.55','✉️ '+X.let));
  if(!paid){w.appendChild(el('div','font-size:19px;font-weight:900;margin-top:6px',X.h));if(X.more)w.appendChild(el('div','font-weight:800;color:#3ee08a;line-height:1.5',X.more));
   w.appendChild(el('div','padding:12px 14px;border-radius:14px;background:rgba(255,194,61,.14);border:1px solid #ffc23d;font-weight:700;line-height:1.55','🚁 '+X.drone));
   X.S.forEach(s=>{const b=el('div','padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)');b.appendChild(el('div','font-weight:800;font-size:16px;margin-bottom:6px;color:#ffd59a',s[0]));const u=el('ul','margin:0;padding-inline-start:20px;display:grid;gap:5px;line-height:1.5');s[1].forEach(i=>u.appendChild(el('li','',i)));b.appendChild(u);w.appendChild(b)})}
  w.appendChild(el('div','line-height:1.55;font-weight:800;color:#3ee08a',X.pay));w.appendChild(el('div','line-height:1.55',X.how));
  if(!paid){const a=link('✉️ '+X.mail+' · '+D.P.expert,mailto(X.subj+' · '+D.P.expert,X.body),'background:#ffc23d;color:#111');a.id='mfOrderE';a.dataset.mft='1';w.appendChild(a)}
 }else{
  w.appendChild(el('div','font-size:24px;font-weight:900;line-height:1.2',L.sv_h));w.appendChild(el('div','line-height:1.55',L.sv_d));
  w.appendChild(el('div','line-height:1.55;font-weight:800;color:#3ee08a',X.pay));
  if(!paid)w.appendChild(form())}
 if(!paid)w.appendChild(codeBox(t,o));
 w.appendChild(el('div','font-size:12px;opacity:.7;line-height:1.5',X.disc));document.body.appendChild(o);o.scrollTop=0}
function form(){const f=el('div','display:grid;gap:10px;padding:14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)');f.id='mfVisitF';
 const IS='padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:#0d1712;color:#fff;font:inherit;width:100%;box-sizing:border-box';const F=[];
 function fld(k,lab,type,opts){const w=el('label','display:grid;gap:4px;font-size:14px;font-weight:700');w.appendChild(el('span','',lab));let i;
  if(opts){i=el('select',IS);i.appendChild(el('option','','—')).value='';opts.forEach(o=>{const op=el('option','',o);op.value=o;i.appendChild(op)})}else if(type==='area'){i=el('textarea',IS+';min-height:64px')}else{i=el('input',IS);i.type=type||'text'}
  i.name=k;w.appendChild(i);f.appendChild(w);F.push([k,lab,i]);return i}
 const nm=fld('name',L.f_name),ml=fld('mail',L.f_mail,'email'),co=fld('country',L.f_country),tw=fld('town',L.f_town);fld('pin',L.f_pin);fld('type',L.f_type,0,L.o_type);fld('size',L.f_size);fld('nb',L.f_nb,'number');fld('veg',L.f_veg);fld('dist',L.f_dist,'number');fld('why',L.f_why,0,L.o_why);fld('when',L.f_when);fld('acc',L.f_acc,0,L.o_acc);fld('dates',L.f_dates,'area');
 try{ml.value=localStorage.getItem('mf_mail')||'';if(typeof S!=='undefined'&&S.town)tw.value=S.town}catch(_){}
 f.appendChild(el('div','padding:10px 12px;border-radius:10px;background:rgba(255,194,61,.12);border:1px solid rgba(255,194,61,.6);font-size:14px;line-height:1.5','📎 '+L.f_att));
 const ms=el('div','color:#ffd166;min-height:1em;font-size:14px');ms.className='mf-fmsg';
 const s=btn('✉️ '+L.f_send,'background:#ffc23d;color:#111',()=>{if(!nm.value.trim()||!okMail(ml.value)||!co.value.trim()||!tw.value.trim()){ms.textContent=L.f_req;return}ms.textContent='';
  try{localStorage.setItem('mf_mail',okMail(ml.value))}catch(_){}const body=F.map(([k,lab,i])=>lab+': '+String(i.value||'').trim()).join('\n')+'\n\n'+L.f_att+'\n';
  open(mailto(L.sv_subj+' – '+tw.value.trim()+', '+co.value.trim(),body),'_blank')});s.id='mfVisitSend';f.appendChild(s);f.appendChild(ms);return f}
/* ---- expert + visit card on the results screen ---- */
function svcCard(){const c=el('div','margin:14px 0;padding:16px;border-radius:16px;background:linear-gradient(135deg,rgba(255,194,61,.16),rgba(255,106,43,.10));border:1px solid rgba(255,194,61,.6);display:grid;gap:10px');c.id='mfPrem';c.dir=D.rtl?'rtl':'ltr';
 c.appendChild(el('div','font-size:12px;letter-spacing:2px;color:#ffc23d;font-weight:900;direction:ltr;text-align:center','✦ MODERN FOREST ✦'));const s=svc();
 const box=(t,ttl,price,sub,b)=>{const x=el('div','padding:12px;border-radius:14px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.12);display:grid;gap:6px;text-align:center');
  x.appendChild(el('div','font-size:18px;font-weight:900;line-height:1.25',ttl));if(price)x.appendChild(el('div','font-size:22px;font-weight:900;color:#ffc23d',price));sub.forEach(([t2,css])=>t2&&x.appendChild(el('div','font-size:14px;line-height:1.5;'+(css||''),t2)));
  const k=btn(s.includes(t)?'✓ '+L.okh:b,s.includes(t)?'background:#3ee08a;color:#06240f':'background:#ffc23d;color:#111',()=>modal(t));k.dataset.svc=t;x.appendChild(k);return x};
 c.appendChild(box('expert',X.t,X.p.replace('{P}',D.P.expert),[[L.vid,'font-weight:700;color:#3ee08a'],['* '+L.big,'opacity:.8;font-size:13px']],X.b));
 c.appendChild(box('visit',L.sv_t,'',[[L.sv_d,'opacity:.9']],L.sv_b));return c}
/* ---- start screen: options with prices ---- */
function chooser(){const c=el('div','margin:10px 0 12px;display:grid;gap:10px');c.id='mfChoose';c.dir=D.rtl?'rtl':'ltr';
 c.appendChild(el('div','font-size:17px;font-weight:900;text-align:center',D.ST[0]));c.appendChild(el('div','font-size:14px;line-height:1.5;text-align:center;opacity:.9',L.intro));
 const g=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px');c.appendChild(g);const pl=play();
 function opt(k,badge,ttl,sub,price,gold,fn){const b=el('button','display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:flex-start;text-align:center;padding:14px 10px;border-radius:16px;font:inherit;color:#eef6f0;cursor:pointer;'+(gold?'background:linear-gradient(135deg,rgba(255,194,61,.18),rgba(255,106,43,.12));border:1.5px solid #ffc23d':'background:rgba(255,255,255,.06);border:1.5px solid rgba(62,224,138,.55)'));b.type='button';b.dataset.opt=k;
  if(badge)b.appendChild(el('div','font-size:10px;letter-spacing:1.5px;color:#ffc23d;font-weight:900;direction:ltr',badge));
  b.appendChild(el('div','font-size:16px;font-weight:900;line-height:1.2',ttl));if(sub)b.appendChild(el('div','font-size:13px;opacity:.85;line-height:1.4',sub));if(price)b.appendChild(el('div','margin-top:auto;font-size:18px;font-weight:900;color:'+(gold?'#ffc23d':'#3ee08a'),price));b.onclick=fn;g.appendChild(b)}
 const toMap=()=>{const m=document.getElementById('map')||document.getElementById('steps');m&&m.scrollIntoView({behavior:'smooth',block:'start'})};
 opt('basic','',L.bname,L.blist[1],pl?'':D.P.basic,false,toMap);
 opt('full','',B.fn,D.ST[2],pl?'':D.P.full,false,toMap);
 opt('expert','✦ EXPERT ✦',X.t,L.vid,D.P.expert+' *',true,()=>modal('expert'));
 opt('visit','✦ ON SITE ✦',L.sv_t,'',L.sv_b,true,()=>modal('visit'));
 c.appendChild(el('div','font-size:12px;line-height:1.5;opacity:.75;text-align:center','* '+L.big));return c}
/* ---- works & services block (he/il/ru only) ---- */
const W=D.W;
function works(id){const c=el('div','margin:14px 0;padding:16px;border-radius:16px;background:linear-gradient(135deg,rgba(62,224,138,.16),rgba(11,61,42,.35));border:1.5px solid #3ee08a;display:grid;gap:10px');c.id=id;c.className='mf-works';c.dir=D.rtl?'rtl':'ltr';
 c.appendChild(el('div','font-size:12px;letter-spacing:2px;color:#3ee08a;font-weight:900;direction:ltr;text-align:center','MODERN FOREST · WORKS'));
 c.appendChild(el('div','font-size:20px;font-weight:900;line-height:1.3;text-align:center',W.h));c.appendChild(el('div','line-height:1.55;text-align:center',W.d));
 const a=link('✉️ '+W.b,mailto(W.subj,W.body),'background:#3ee08a;color:#06240f');a.className='mf-wbtn';c.appendChild(a);
 W.g.forEach((g,i)=>{const d=el('details','padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.12)');const s=el('summary','font-weight:900;cursor:pointer',g[0]+' ('+g[1].length+')');d.appendChild(s);const u=el('ul','margin:8px 0 0;padding-inline-start:20px;display:grid;gap:5px;line-height:1.5');g[1].forEach(t=>u.appendChild(el('li','',t)));d.appendChild(u);c.appendChild(d)});
 return c}
if(W)window.__mfWP={t:W.h,d:W.d,g:W.g,c:W.b+': '+M};
function cards(){
 const R=document.getElementById('results');
 if(R&&!R.hidden){const sh=R.querySelector('.sheet');
  if(sh){let pc=document.getElementById('mfPrem');const want=svc().join(',');if(pc&&pc.dataset.s!==want){pc.remove();pc=null}
   if(!pc){pc=svcCard();pc.dataset.s=want;const pw=R.querySelector('.pw');if(pw)pw.insertAdjacentElement('afterend',pc);else sh.appendChild(pc)}
   if(W&&!document.getElementById('mfWorksR')){const w=works('mfWorksR');pc.insertAdjacentElement('afterend',w)}}}
 const st=document.getElementById('steps'),y=document.querySelector('#vMap > .yaara');
 if(st&&!document.getElementById('mfChoose')){const c=chooser();if(y)y.insertAdjacentElement('afterend',c);else st.insertAdjacentElement('beforebegin',c)}
 if(W&&!document.getElementById('mfWorks')){const ch=document.getElementById('mfChoose');if(ch)ch.insertAdjacentElement('afterend',works('mfWorks'))}}
window.__mfPrice=modal;window.__mfCap=()=>typeof mfxCapture==='function'?mfxCapture():null;
let tm=0;new MutationObserver(()=>{if(!tm)tm=setTimeout(()=>{tm=0;try{cards()}catch(_){}},200)}).observe(document.documentElement,{childList:true,subtree:true});cards()})()}catch(e){}
'''
def prem(v,h=None):
  if v not in LANG: return ''
  lg=LANG[v];N,P=prices(v)
  x=dict(T[lg]);x['more'],x['let']=EX[lg]
  w=None
  if v in ISR:
    W=works.W[ISR[v]];tail=W['d'].rsplit('– ',1)[-1].rstrip('.').strip()
    w=dict(h=W['t']+' – '+tail,d=W['d'],g=W['g'],b=W['b'],subj=W['subj'],body=W['body'])
  d=dict(v=v,rtl=lg in('he','ar'),N=N,P=P,L=L[lg],X=x,ST=ST[lg],B=_grab(h,v),W=w,wa=WA)
  return JS.replace('@D@',json.dumps(d,ensure_ascii=False))
PDFHOOK="/*mfWorksPdf*/if(window.__mfWP){const P=window.__mfWP;y+=24;h(P.t);y=wrapText(x,P.d,R,y,w,32)+6;P.g.forEach(g=>{h(g[0]);g[1].forEach(t=>y=wrapText(x,'• '+t,R,y,w,32));y+=6});y=wrapText(x,P.c,R,y,w,32)+10}"
PDFANCHOR="y+=40;x.textAlign='center';x.direction='ltr';const gr="
def pdf_hook(h,v):
  "Adds the works block to the end of the PDF (Israel versions)."
  if v not in ISR: return h
  h=re.sub(r'/\*mfWorksPdf\*/.*?(?='+re.escape(PDFANCHOR)+')','',h,count=1,flags=re.S)
  assert h.count(PDFANCHOR)==1,(v,'pdf anchor')
  h=h.replace(PDFANCHOR,PDFHOOK+PDFANCHOR,1)
  return h.replace('c.height=6400;','c.height=9600;',1)
