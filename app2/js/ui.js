/* Modern Forest · יערה app2 · UI kit: helpers, icons, sheets, toasts, haptics, ambient embers, router */
(function(){
'use strict';
const U=window.UI={};
const $=U.$=(s,r=document)=>r.querySelector(s);
U.$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=U.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
U.MAIL='modernforest.global@gmail.com';
U.mailto=(subject,body='')=>`mailto:${U.MAIL}?subject=${encodeURIComponent(subject)}${body?'&body='+encodeURIComponent(body):''}`;
U.n=v=>`<bdi class="num">${esc(v)}</bdi>`;
U.theme=()=>document.documentElement.dataset.theme==='day'?'day':'night';
U.logo=(h=48,cls='logo')=>`<img class="${cls}" src="img/${U.theme()==='day'?'logo_light':'logo_dark'}.webp" alt="Modern Forest" height="${h}" style="height:${h}px;width:auto" decoding="async">`;

/* icons (24px, stroke) */
const P={
 home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 back:'<path d="m9 5 7 7-7 7"/>',
 chev:'<path d="m15 6-6 6 6 6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 map:'<path d="m3 6 6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 3.5v14.5M15 6v14.5"/>',
 folder:'<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
 tree:'<path d="M12 3 6.5 11h3L6 16h12l-3.5-5h3z"/><path d="M12 16v5"/>',
 axe:'<path d="M14 4c3 0 6 3 6 6l-6 1-2-2z"/><path d="M12 9 4 20"/>',
 tools:'<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',
 wind:'<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
 flame:'<path d="M12 21c-4 0-7-2.6-7-6.6 0-3.4 2.5-5.4 3.6-8.4.6 1.7 1.6 2.8 2.9 3.4C11.6 6 13 4 15 3c-.3 2.9 4 5.9 4 11.2C19 18.4 16 21 12 21z"/>',
 drop:'<path d="M12 3.5s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
 pdf:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 14h6M9 17.5h4"/>',
 share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/>',
 quote:'<path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 pin:'<path d="M12 21s7-6.3 7-11.5a7 7 0 0 0-14 0C5 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9.5" r="2"/><path d="m21 16-5-5-9 9"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.2 1.8.8-.4 1.6c-3.6.6-8.4-4.2-7.8-7.8l1.6-.4.8 1.8z"/>',
 dl:'<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M5 20h14"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
 play:'<path d="M8 5.5v13l11-6.5z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>'
};
U.i=(k,fill)=>k==='play'?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>`:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* haptics: Android only (navigator.vibrate). Silent on iOS. */
U.vib=(ms=8)=>{try{if(localStorage.getItem('mf2_hap')!=='0'&&navigator.vibrate)navigator.vibrate(ms)}catch(_){}};
document.addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.tile,nav.tab a,.ib,.li,.seg button,.lt,.fc .im,.feat'))U.vib(7)},{passive:true});

U.toast=(t,ms=2600)=>{const o=$('.toast');o&&o.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms)};

/* bottom sheet */
let lastFocus=null;
U.sheet=(html,{cls='',onClose}={})=>{U.close(true);lastFocus=document.activeElement;const L=$('#layer');
  L.innerHTML=`<div class="scrim" data-x></div><section class="sheet ${cls}" role="dialog" aria-modal="true"><div class="grab"></div><button class="ib x" data-x aria-label="סגירה">${U.i('x')}</button>${html}</section>`;
  const s=$('.sheet',L);L.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>U.close());U._onClose=onClose;
  let y0=null;s.addEventListener('touchstart',e=>{if(s.scrollTop<=0)y0=e.touches[0].clientY},{passive:true});
  s.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0;if(d>0){s.style.transform=`translate(-50%,${d}px)`;s.style.transition='none'}},{passive:true});
  s.addEventListener('touchend',e=>{if(y0==null)return;const d=(e.changedTouches[0].clientY-y0);y0=null;s.style.transition='transform .25s';if(d>110)U.close();else s.style.transform=''});
  setTimeout(()=>{const f=s.querySelector('input,select,textarea,.btn');(f||s).focus({preventScroll:true})},60);return s};
U.close=(silent)=>{const L=$('#layer');if(!L.firstChild)return;L.innerHTML='';const f=U._onClose;U._onClose=null;if(!silent&&f)f();if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(_){}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('.player'))U.closePlayer();else U.close()}});

/* theme */
U.setTheme=t=>{const d=t==='day';if(d)document.documentElement.dataset.theme='day';else delete document.documentElement.dataset.theme;try{localStorage.setItem('mf2_theme',t)}catch(_){}
  $('#tc').content=d?'#F4EEE6':'#0A0807';U.$$('img.logo').forEach(i=>i.src=`img/${d?'logo_light':'logo_dark'}.webp`)};

/* ambient embers (paused when hidden, off with reduced motion) */
(function(){const cv=$('#emb');if(!cv)return;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm){cv.remove();return}
  const x=cv.getContext('2d');let W,H,ps=[],run=true,dpr=Math.min(2,devicePixelRatio||1);
  const rs=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
  const N=Math.round(Math.min(34,W/14));for(let i=0;i<N;i++)ps.push(mkP(true));
  function mkP(any){return{x:Math.random()*W,y:any?Math.random()*H:H+10,r:.6+Math.random()*1.8,v:.25+Math.random()*.7,w:Math.random()*6.28,a:.25+Math.random()*.6}}
  function f(){if(!run)return;x.clearRect(0,0,W,H);for(const p of ps){p.y-=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.35;if(p.y<-10)Object.assign(p,mkP(false));
    const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`rgba(255,190,110,${p.a})`);g.addColorStop(.35,`rgba(255,107,44,${p.a*.5})`);g.addColorStop(1,'rgba(255,80,20,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,7);x.fill()}
    requestAnimationFrame(f)}
  document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(f)});
  U.embers=on=>{run=on&&!document.hidden;cv.style.display=on?'':'none';if(run)requestAnimationFrame(f)};
  requestAnimationFrame(f)})();

/* router (hash) with View Transitions */
const routes={};U.route=(name,fn)=>routes[name]=fn;
U.go=(h,replace)=>{if(('#'+h)===location.hash){render();return}if(replace)history.replaceState(null,'','#'+h);else location.hash=h;if(replace)render()};
U.back=fb=>{if(history.length>1&&U._nav>0)history.back();else U.go(fb||'/home',true)};
U._nav=0;
function render(){const raw=location.hash.slice(1)||'/home';const [path,q]=raw.split('?');const parts=path.split('/').filter(Boolean);const name=parts[0]||'home';
  const fn=routes[name]||routes.home;const args={parts,q:new URLSearchParams(q||'')};
  const doIt=()=>{U.close(true);const app=$('#app');app.innerHTML='';const v=fn(args)||{};U.nav(v.tab===undefined?name:v.tab,v.nonav);window.scrollTo(0,0);
    const h=app.querySelector('h1,h2');document.title=(v.title?v.title+' · ':'')+'יערה · Modern Forest';if(h&&U._nav>0){h.setAttribute('tabindex','-1');try{h.focus({preventScroll:true})}catch(_){}}};
  if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&U._nav>0){const vt=document.startViewTransition(doIt);[vt.ready,vt.finished,vt.updateCallbackDone].forEach(p=>p&&p.catch(()=>{}))}else doIt();U._nav++}
addEventListener('hashchange',render);U.render=render;

/* bottom nav */
const TABS=[['home','בית','home','/home'],['films','סרטונים','film','/films'],['new','תוכנית','plus','/new'],['letters','מכתבים','mail','/letters'],['more','עוד','more','/more']];
U.nav=(cur,hide)=>{const n=$('#nav');if(hide){n.classList.add('hide');n.setAttribute('aria-hidden','true');return}n.classList.remove('hide');n.removeAttribute('aria-hidden');
  if(cur==='plan')cur='new';
  n.innerHTML=TABS.map(([k,t,ic,h])=>k==='new'?`<a href="#${h}" class="mid ${cur===k?'on':''}" aria-label="תוכנית חדשה"${cur===k?' aria-current="page"':''}><span class="o">${U.i(ic)}</span></a>`:`<a href="#${h}" class="${cur===k?'on':''}"${cur===k?' aria-current="page"':''}>${U.i(ic)}<span>${t}</span></a>`).join('')};

/* page bar */
U.bar=(title,sub,{back=true,right=''}={})=>`<header class="bar">${back?`<button class="ib" data-back aria-label="חזרה">${U.i('back')}</button>`:''}<div class="grow"><h1>${esc(title)}</h1>${sub?`<small>${esc(sub)}</small>`:''}</div>${right}</header>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(b){e.preventDefault();U.back(b.dataset.back)}const g=e.target.closest('[data-go]');if(g){e.preventDefault();U.go(g.dataset.go)}});
U.foot=()=>{const C=window.YD.C.company;return `<footer class="foot">${U.logo(40)}<p style="margin-top:10px"><b>${esc(C.line)}</b></p><p>${esc(window.YD.C.mfx.indep)}</p><p style="margin-top:6px"><a href="${esc(C.privacy)}" target="_blank" rel="noopener">פרטיות</a> · <a href="${esc(C.terms)}" target="_blank" rel="noopener">תנאי שימוש</a> · <a href="${U.mailto('פנייה מיערה')}">${esc(U.MAIL)}</a></p></footer>`};
U.copy=async(t,btn)=>{try{await navigator.clipboard.writeText(t);U.toast('הועתק');return true}catch(_){U.toast('סמנו את הטקסט והעתיקו ידנית');return false}};
U.share=async(title,text,url)=>{try{if(navigator.share){await navigator.share({title,text,url});return}}catch(e){if(e&&e.name==='AbortError')return}U.copy([text,url].filter(Boolean).join('\n'))};
})();
