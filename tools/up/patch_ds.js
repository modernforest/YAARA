/* MF design system v3: hero + start CTA, results dashboard, action cards with icons and priority tiers,
   live analysis screen, haptics, reveal, toasts. No external fonts or libraries. */
(function(){const R=document.documentElement;if(R.dataset.mfds)return;R.dataset.mfds='1';
 const D=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)];
 const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={
  thinning:sv('<path d="M8 21v-4M16 21v-6"/><path d="M8 17 4.5 17 8 10l-2 0 2-5 2 5H8l3.5 7Z"/><path d="M16 15h-3l3-6 3 6h-3"/><path d="M14 4h6"/>'),
  pruning:sv('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>'),
  grass:sv('<path d="M3 21h18"/><path d="M6 21c0-5-2-8-3-10M10 21c0-6 1-10 3-13M14 21c0-4 2-7 4-9M18 21c0-3 1-5 3-6"/>'),
  pine:sv('<path d="M12 3 6 11h3l-4 6h14l-4-6h3Z"/><path d="M12 17v4"/><path d="M3 4l3 3M21 4l-3 3"/>'),
  homeline:sv('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'),
  road:sv('<path d="M8 3 5 21M16 3l3 18"/><path d="M12 4v3M12 11v3M12 18v2"/>'),
  roadbuffer:sv('<path d="M7 3 4 21M15 3l3 18"/><path d="M11 5v2M11 11v2"/><path d="M20 8c1 1 1 3 0 5"/>'),
  water:sv('<path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>'),
  other:sv('<path d="M12 3 4 7v5c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V7Z"/><path d="m9 12 2 2 4-4"/>'),
  photo:sv('<rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="9" cy="11" r="2"/><path d="m21 17-5-5-9 8"/>'),
  scale:sv('<path d="M3 17 17 3l4 4L7 21Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>'),
  spark:sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.5 6.5 2.5 2.5M15 15l2.5 2.5M6.5 17.5 9 15M15 9l2.5-2.5"/>'),
  plan:sv('<path d="M7 3h7l5 5v13H7Z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h4"/>'),
  upload:sv('<path d="M12 16V4"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/>'),
  alert:sv('<path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17h.01"/>')};
 const KEYS=['thinning','pruning','grass','pine','homeline','road','roadbuffer','water','other'];
 const typeKey=t=>{const S=window.__MFSRC,s=String(t||'').trim();if(S&&S.types){const i=S.types.indexOf(s);if(i>=0)return KEYS[i]}
   const l=s.toLowerCase();if(/מים|ברז|water|hydrant|agua|água|eau|acqua|wasser|νερ|вод|წყალ|水|용수|ماء|مياه|su\b|voda/.test(l))return'water';return'other'};
 const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
 const toast=t=>{if(!t)return;let e=$('.x-toast');if(!e){e=D.createElement('div');e.className='x-toast';e.setAttribute('role','status');D.body.appendChild(e)}
   e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
 window.__mfToast=toast;

 /* ---- start: hero with the 4 steps and one clear action ---- */
 function hero(){const h1=$('#vMap>div:first-child h1');if(!h1||$('.x-hero'))return;const box=h1.parentElement;
   const steps=$$('#steps>div span').map(s=>s.textContent.trim()).filter(Boolean);if(steps.length<4)return;
   const lab=(typeof MFX!=='undefined'&&MFX.src_title)||(($('.tile.fire b')||{}).textContent)||steps[0];
   const w=D.createElement('div');w.className='x-hero';
   w.innerHTML=`<div class="x-steps">${steps.slice(0,4).map((t,i)=>`<div><i>${IC[['photo','scale','spark','plan'][i]]}</i>${t.replace(/[&<>]/g,'')}</div>`).join('')}</div>`;
   /* one tap: the gallery opens at once (label for the real file input); the photo-source help is one link away */
   const gal=$('.tile.fire[for]'),b=D.createElement(gal?'label':'button');b.className='x-cta';if(gal)b.htmlFor=gal.htmlFor;else b.type='button';
   b.setAttribute('role','button');b.tabIndex=0;b.innerHTML=IC.upload+'<span></span>';b.lastChild.textContent=gal?((gal.querySelector('b')||{}).textContent||lab):lab;
   b.addEventListener('click',()=>vib(10));b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}});
   const hq=$('.hero .hq');const a=D.createElement('button');a.type='button';a.className='x-link';a.textContent=hq?hq.textContent.trim():lab;
   a.onclick=()=>{const m=$('#steps')||$('#map');if(m)m.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
   w.appendChild(b);w.appendChild(a);box.appendChild(w)}

 /* ---- results: action cards + summary dashboard + plan moved up ---- */
 function cards(){$$('.acts li').forEach(li=>{if(li.dataset.x)return;li.dataset.x='1';
   const pl=li.querySelector('.pill.p1,.pill.p2,.pill.p3');const p=pl?pl.classList.contains('p1')?1:pl.classList.contains('p2')?2:3:0;
   if(p)li.classList.add('x-p'+p);
   const pin=li.querySelector(':scope>.pin');if(!pin)return;const b=li.querySelector(':scope>div>b');
   let k='other';if(b&&pl)k=typeKey(b.textContent);else if(!pl){const n=pin.textContent.trim();k=n==='P'||n==='C'?'thinning':'other'}
   pin.dataset.n=pin.textContent.trim();pin.innerHTML=IC[k];pin.setAttribute('aria-hidden','true')})}
 function dash(){const sum=$('#mfxSum'),sh=$('#results .sheet');if(!sum||!sh||sum.querySelector('.x-dash'))return;
   const plan=[...sh.querySelectorAll('.bd>.sec')].find(s=>!s.classList.contains('mfx-alt')&&s.querySelector('.acts .pill'));if(!plan)return;
   const lis=[...plan.querySelectorAll('.acts li')].filter(l=>l.querySelector('.pill'));
   const grp=[1,2,3].map(n=>{const ls=lis.filter(l=>l.querySelector('.pill.p'+n));return{n,c:ls.length,t:ls[0]?ls[0].querySelector('.pill.p'+n).textContent.trim():''}}).filter(g=>g.t);
   const d=D.createElement('div');d.className='x-dash';
   if(grp.length)d.innerHTML=`<div class="x-cnt" style="grid-template-columns:repeat(${grp.length},minmax(0,1fr))">${grp.map(g=>`<div class="x${g.n}"><b class="x-num">${g.c}</b><span></span></div>`).join('')}</div>`;
   grp.forEach((g,i)=>{d.querySelectorAll('.x-cnt span')[i].textContent=g.t});
   const top=lis.find(l=>l.querySelector('.pill.p1'))||lis[0];
   if(top){const bt=top.querySelector(':scope>div>b'),tx=[...top.querySelector(':scope>div').childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim();
     const u=D.createElement('button');u.type='button';u.className='x-top';u.innerHTML=`<i>${IC.alert}</i><span><small></small><b></b></span><em>›</em>`;
     const pl=top.querySelector('.pill');u.querySelector('small').textContent=pl?pl.textContent.trim():'';u.querySelector('b').textContent=((bt?bt.textContent+' – ':'')+tx).slice(0,160);
     u.onclick=()=>{vib(8);top.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});top.animate&&!RM&&top.animate([{boxShadow:'0 0 0 0 rgba(255,194,74,.0)'},{boxShadow:'0 0 0 4px rgba(255,194,74,.55)'},{boxShadow:'0 0 0 0 rgba(255,194,74,0)'}],{duration:1200})};d.appendChild(u)}
   const cs=sum.querySelector('.cs');(cs||sum.firstElementChild).insertAdjacentElement('afterend',d);
   /* the plan comes right after the "analysis follows" box – details later */
   const anchor=sh.querySelector('.bd>.mf-basis')||sh.querySelector('.bd>.mfx-3d')||sh.querySelector('.bd>.mfTodayR');
   if(anchor&&plan.previousElementSibling!==anchor)anchor.insertAdjacentElement('afterend',plan)}

 /* ---- live analysis: progress bar, finished steps get a check, skeleton of the plan ---- */
 function busy(){const b=$('#bsy');if(!b)return;{const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){const cd=b.closest('.card')||b;cd.scrollIntoView({block:'center',behavior:'auto'})}}if(!b.dataset.x){b.dataset.x='1';
     const bar=D.createElement('div');bar.className='x-bar';bar.innerHTML='<i></i>';b.insertAdjacentElement('beforebegin',bar);
     const sk=D.createElement('div');sk.className='x-sk';sk.setAttribute('aria-hidden','true');sk.innerHTML='<div></div><div></div><div></div>';b.insertAdjacentElement('afterend',sk);
     b.setAttribute('role','status');b.setAttribute('aria-live','polite')}
   const it=[...b.children],on=it.filter(x=>x.classList.contains('on'));const last=on.length-1;
   it.forEach((x,i)=>x.classList.toggle('x-done',i<last));const bar=b.previousElementSibling&&b.previousElementSibling.querySelector('i');
   if(bar)bar.style.width=Math.max(8,Math.min(96,((last+.6)/it.length)*100))+'%'}

 /* ---- reveal + haptics ---- */
 const SEL='#results .acts li,#results .phase,#results .kpi,.mfcard,#mfPrem>*,[id^=mfWorks]>*';
 let io=null;if(!RM&&'IntersectionObserver' in window)io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ds-on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 const arm=()=>{if(!io)return;let i=0;$$(SEL).forEach(el=>{if(el.dataset.dsrv)return;el.dataset.dsrv='1';const r=el.getBoundingClientRect();
   if(r.top<innerHeight&&r.bottom>0)el.style.setProperty('--ds-d',Math.min(i++,8)*45+'ms');el.classList.add('ds-rv');io.observe(el)})};
 D.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.btn,nav button,.tile,.cbtn,.cta,.mf2-o,.x-cta');if(t)vib(t.matches('.pri,.fire,.x-cta')?10:6)},{passive:true});
 D.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('.mfdone'))vib(e.target.checked?[8,40,14]:6)},{passive:true});
 D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mfxPdf,.gh');if(!b||b.classList.contains('ds-busy'))return;b.classList.add('ds-busy');setTimeout(()=>b.classList.remove('ds-busy'),6000)},true);

 let q=0;const tick=()=>{q=0;try{hero()}catch(_){}try{busy()}catch(_){}try{cards();dash()}catch(_){}arm()};
 const mo=new MutationObserver(()=>{if(!q){q=1;(window.requestAnimationFrame||setTimeout)(tick)}});
 const go=()=>{mo.observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});tick()};
 D.body?go():D.addEventListener('DOMContentLoaded',go);
})();
