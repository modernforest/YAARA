/* MF design system v2: per-script font, haptics, reveal of results, busy state on long actions */
(function(){const R=document.documentElement;if(R.dataset.mfds)return;R.dataset.mfds='1';
 const lang=(R.lang||'en').slice(0,2),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // fonts for the script of this version (only what it needs; display=swap, so text shows at once)
 const F={ja:'Noto+Sans+JP:wght@400;500;700;800',ko:'Noto+Sans+KR:wght@400;500;700;800',ka:'Noto+Sans+Georgian:wght@400;500;700;800',he:'',ar:''}[lang];
 const fam=F===undefined?'Inter:wght@400;500;600;700;800':F;
 if(fam&&!document.querySelector('link[data-mfds]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.mfds='1';l.href='https://fonts.googleapis.com/css2?family='+fam+'&display=swap';document.head.appendChild(l)}
 // haptic tick on press (Android; ignored elsewhere)
 const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
 document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.btn,nav button,.tile,.cbtn,.cta');if(t)vib(t.matches('.pri,.fire')?10:6)},{passive:true});
 document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('.mfdone'))vib(e.target.checked?[8,40,14]:6)},{passive:true});
 // reveal: action items, phases and result cards rise in as they enter the view
 const SEL='#results .acts li,#results .phase,#results .kpi,#results .card,.mfcard,#mfPrem>*,#mfWorks>*';
 let io=null;if(!RM&&'IntersectionObserver' in window)io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ds-on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 const arm=()=>{if(!io)return;let i=0;document.querySelectorAll(SEL).forEach(el=>{if(el.dataset.dsrv)return;el.dataset.dsrv='1';
   const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.style.setProperty('--ds-d',Math.min(i++,8)*45+'ms');
   el.classList.add('ds-rv');io.observe(el)})};
 const mo=new MutationObserver(()=>{clearTimeout(arm.t);arm.t=setTimeout(arm,30)});
 const go=()=>{mo.observe(document.body,{childList:true,subtree:true});arm()};
 document.body?go():document.addEventListener('DOMContentLoaded',go);
 // PDF and other long actions: the button shows it is working
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mfxPdf');if(!b||b.classList.contains('ds-busy'))return;
   b.classList.add('ds-busy');setTimeout(()=>b.classList.remove('ds-busy'),6000)},true);
})();
