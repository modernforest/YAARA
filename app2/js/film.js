/* Modern Forest · יערה app2 · opening film: the first thing on every open.
   No player controls. Skip shows after 15 s. Sound needs one tap (browser rule). */
(function(){
'use strict';
const SRC='media/intro_he.mp4',POSTER='img/poster_intro_he.webp';
let played=false;try{played=!!sessionStorage.getItem('mf2film')}catch(_){}
if(played||/[?&]nofilm\b/.test(location.search))return;
try{sessionStorage.setItem('mf2film','1')}catch(_){}
let first=true;try{first=!localStorage.getItem('mf2filmSeen');localStorage.setItem('mf2filmSeen','1')}catch(_){}
const WAIT=15;
const css=`#mfFilm{position:fixed;inset:0;z-index:2147483600;background:#000;display:flex;align-items:center;justify-content:center;animation:mfFin .4s ease}
@keyframes mfFin{from{opacity:0}to{opacity:1}}
#mfFilm video{width:100%;height:100%;object-fit:contain;pointer-events:none}
#mfFilm .sk{position:absolute;top:calc(14px + env(safe-area-inset-top));left:14px;z-index:2;font:700 16px 'Plex',system-ui,sans-serif;color:#fff;background:rgba(10,8,7,.6);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 18px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);cursor:pointer;transition:opacity .3s}
#mfFilm .sk[disabled]{opacity:.75;cursor:default}
#mfFilm .snd{position:absolute;bottom:calc(26px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:2;font:700 17px 'Plex',system-ui,sans-serif;color:#1b0b03;background:linear-gradient(135deg,#FF6B2C,#ff9a4d);border:0;border-radius:999px;padding:14px 24px;box-shadow:0 10px 40px -8px rgba(255,107,44,.8);cursor:pointer;animation:mfPulse 1.6s ease-in-out infinite}
@keyframes mfPulse{50%{transform:translateX(-50%) scale(1.06)}}
#mfFilm .bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.12)}#mfFilm .bar i{display:block;height:100%;width:0;background:#FF6B2C}
@media (prefers-reduced-motion:reduce){#mfFilm .snd{animation:none}}`;
function show(){if(document.getElementById('mfFilm'))return;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const o=document.createElement('div');o.id='mfFilm';o.setAttribute('role','dialog');o.setAttribute('aria-label','סרט הפתיחה של Modern Forest');
  o.innerHTML=`<video src="${SRC}" poster="${POSTER}" playsinline webkit-playsinline preload="auto" muted autoplay></video><button class="sk" type="button" disabled>אפשר לדלג בעוד ${WAIT}</button><button class="snd" type="button" hidden>🔊 הפעילו קול</button><div class="bar"><i></i></div>`;
  document.body.appendChild(o);document.documentElement.style.overflow='hidden';
  const v=o.querySelector('video'),sk=o.querySelector('.sk'),snd=o.querySelector('.snd'),bar=o.querySelector('.bar i');let done=false,left=WAIT;
  const end=()=>{if(done)return;done=true;try{v.pause()}catch(_){}o.style.transition='opacity .35s';o.style.opacity='0';setTimeout(()=>{o.remove();document.documentElement.style.overflow=''},350)};
  const tm=setInterval(()=>{left--;if(left>0)sk.textContent='אפשר לדלג בעוד '+left;else{clearInterval(tm);sk.disabled=false;sk.textContent='דלג ›'}},1000);
  sk.onclick=()=>{if(!sk.disabled)end()};snd.onclick=()=>{v.muted=false;snd.hidden=true;v.play().catch(()=>{})};
  v.onended=end;v.onerror=end;v.ontimeupdate=()=>{if(v.duration)bar.style.width=(100*v.currentTime/v.duration)+'%'};
  v.muted=false;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;snd.hidden=false;v.play().catch(()=>{snd.hidden=false})});
  setTimeout(()=>{if(v.muted)snd.hidden=false},700);setTimeout(end,130000)}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
