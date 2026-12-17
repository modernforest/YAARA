import json,sys
sys.path.insert(0,'/home/claude/up/prem')
import en,tr1,tr2,start as SM,extra as XM
T={**en.T,**tr1.T,**tr2.T};SITE=tr2.SITE
LANG={'en':'en','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr'}
EUR={'es','pt','el','it','de','fr','hr'}
JS=r'''
/* ===== Modern Forest Premium ===== */
try{(function(){if(document.documentElement.__mfPrem)return;document.documentElement.__mfPrem=1;const D=@D@,RTL=@R@,SITE=@S@,STD=@ST@;
const M='modernforest.global@gmail.com';
function el(t,css,txt){const e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
function mail(){return 'mailto:'+M+'?subject='+encodeURIComponent(D.subj)+(D.body?'&body='+encodeURIComponent(D.body):'')}
function modal(){if(document.getElementById('mfPremM'))return;const o=el('div','position:fixed;inset:0;z-index:2147483000;background:#050b08;overflow:auto;padding:18px 14px 40px;font-family:inherit;color:#eef6f0');o.id='mfPremM';o.dir=RTL?'rtl':'ltr';
 const w=el('div','max-width:560px;margin:0 auto;display:grid;gap:12px');o.appendChild(w);
 const top=el('div','display:flex;justify-content:space-between;align-items:center;gap:10px');top.appendChild(el('div','font-size:12px;letter-spacing:2px;color:#ffc23d;font-weight:800;direction:ltr','MODERN FOREST PREMIUM'));const x=el('button','background:rgba(255,255,255,.1);color:#fff;border:0;border-radius:999px;padding:8px 14px;font:inherit;font-weight:700','✕ '+D.close);x.onclick=()=>o.remove();top.appendChild(x);w.appendChild(top);
 if(D.let)w.appendChild(el('div','padding:12px 14px;border-radius:14px;background:rgba(62,224,138,.10);border:1px solid rgba(62,224,138,.45);line-height:1.55','✉️ '+D.let));
 w.appendChild(el('div','font-size:24px;font-weight:900;line-height:1.2',D.h));
 if(D.more)w.appendChild(el('div','font-weight:800;color:#3ee08a;line-height:1.5',D.more));
 w.appendChild(el('div','padding:12px 14px;border-radius:14px;background:rgba(255,194,61,.14);border:1px solid #ffc23d;font-weight:700;line-height:1.55','🚁 '+D.drone));
 D.S.forEach(s=>{const b=el('div','padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)');b.appendChild(el('div','font-weight:800;font-size:16px;margin-bottom:6px;color:#ffd59a',s[0]));const u=el('ul','margin:0;padding-inline-start:20px;display:grid;gap:5px;line-height:1.5');s[1].forEach(i=>u.appendChild(el('li','',i)));b.appendChild(u);w.appendChild(b)});
 [D.big,D.pay,D.code,D.how].forEach((t,i)=>t&&w.appendChild(el('div','line-height:1.55;'+(i==1?'font-weight:800;color:#3ee08a':''),t)));
 const a=el('a','display:block;text-align:center;padding:14px;border-radius:14px;background:#ffc23d;color:#111;font-weight:900;text-decoration:none','✉️ '+D.mail);a.href=mail();a.dataset.mft='1';w.appendChild(a);
 w.appendChild(el('div','font-size:12px;opacity:.7;line-height:1.5',D.disc));document.body.appendChild(o)}
function add(){const pw=document.querySelector('.pw');if(!pw||document.getElementById('mfPrem'))return;
 const c=el('div','margin:14px 0;padding:16px;border-radius:16px;background:linear-gradient(135deg,rgba(255,194,61,.16),rgba(255,106,43,.10));border:1px solid rgba(255,194,61,.6);text-align:center');c.id='mfPrem';c.dir=RTL?'rtl':'ltr';
 c.appendChild(el('div','font-size:12px;letter-spacing:2px;color:#ffc23d;font-weight:900;direction:ltr','✦ MODERN FOREST PREMIUM ✦'));
 c.appendChild(el('div','font-size:19px;font-weight:900;margin:6px 0 2px',D.t));
 if(!SITE)c.appendChild(el('div','font-size:22px;font-weight:900;color:#ffc23d;margin:2px 0 6px',D.p));
 c.appendChild(el('div','font-size:15px;line-height:1.55;opacity:.92',D.d));
 if(D.let){const u=el('div','margin-top:10px;display:grid;gap:6px;text-align:start;font-size:14px;line-height:1.5');[D.let,D.more].forEach(t=>u.appendChild(el('div','padding:8px 10px;border-radius:10px;background:rgba(62,224,138,.10);border:1px solid rgba(62,224,138,.35)','✓ '+t)));c.appendChild(u)}
 if(SITE){const a=el('a','display:block;margin-top:12px;padding:13px;border-radius:12px;background:#ffc23d;color:#111;font-weight:900;text-decoration:none','✉️ '+D.b);a.href=mail();c.appendChild(a)}
 else{const b=el('button','display:block;width:100%;margin-top:12px;padding:13px;border:0;border-radius:12px;background:#ffc23d;color:#111;font:inherit;font-weight:900','📋 '+D.b);b.type='button';b.onclick=modal;c.appendChild(b)}
 pw.insertAdjacentElement('afterend',c)}
function start(){const st=document.getElementById('steps');if(!st||document.getElementById('mfChoose')||!STD)return;
 const c=el('div','margin:10px 0 12px;display:grid;gap:10px');c.id='mfChoose';c.dir=RTL?'rtl':'ltr';
 c.appendChild(el('div','font-size:17px;font-weight:900;text-align:center',STD[0]));
 const g=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px');c.appendChild(g);
 function opt(badge,ttl,sub,price,gold,fn){const b=el('button','display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:flex-start;text-align:center;padding:14px 10px;border-radius:16px;font:inherit;color:#eef6f0;cursor:pointer;'+(gold?'background:linear-gradient(135deg,rgba(255,194,61,.18),rgba(255,106,43,.12));border:1.5px solid #ffc23d':'background:rgba(255,255,255,.06);border:1.5px solid rgba(62,224,138,.55)'));b.type='button';
  if(badge)b.appendChild(el('div','font-size:10px;letter-spacing:1.5px;color:#ffc23d;font-weight:900;direction:ltr',badge));
  b.appendChild(el('div','font-size:16px;font-weight:900;line-height:1.2',ttl));b.appendChild(el('div','font-size:13px;opacity:.85;line-height:1.4',sub));if(price)b.appendChild(el('div','margin-top:auto;font-size:18px;font-weight:900;color:'+(gold?'#ffc23d':'#3ee08a'),price));b.onclick=fn;g.appendChild(b)}
 opt('',STD[1],STD[2],STD[4],false,()=>{const m=document.getElementById('map');m&&m.scrollIntoView({behavior:'smooth',block:'start'})});
 opt('✦ PREMIUM ✦',SITE?D.t:'Modern Forest Premium',STD[3],SITE?'':D.pp,true,()=>{if(SITE)location.href=mail();else modal()});
 const y=document.querySelector('#vMap > .yaara');if(y)y.insertAdjacentElement('afterend',c);else st.insertAdjacentElement('beforebegin',c)}
function all(){add();start()}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(all,250)}).observe(document.documentElement,{childList:true,subtree:true});all()})()}catch(e){}
'''
def prem(v):
  if v in ('il','ru'):
    d=dict(SITE['ar' if v=='il' else 'ru']);site=True;rtl=v=='il'
  elif v in LANG:
    d=dict(T[LANG[v]]);site=False;rtl=LANG[v]=='ar'
    d['pp']='100 €' if v in EUR else '$100';d['p']=d['p'].replace('{P}',d['pp'])
  else: return ''
  low='4,99 €+' if v in EUR else '$4.99+'
  if site: st=SM.SITEST['ar' if v=='il' else 'ru']+[low]
  else:
    x=SM.ST[LANG[v]]; d['code']=x[4]; d['more'],d['let']=XM.EX[LANG[v]]; st=[x[0],x[1],x[2],x[3],low]
  return JS.replace('@D@',json.dumps(d,ensure_ascii=False)).replace('@R@','true' if rtl else 'false').replace('@S@','true' if site else 'false').replace('@ST@',json.dumps(st,ensure_ascii=False))
