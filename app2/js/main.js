/* Modern Forest · יערה app2 · start */
(function(){
'use strict';
const U=window.UI,E=window.ENG;
const q=new URLSearchParams(location.search);if(q.get('src')==='play')E.LS.set('mf_play','1');
if(!E.LS.get('mf2_seen')&&!location.hash)history.replaceState(null,'','#/welcome');
U.render();
/* offline badge */
const off=()=>{let b=document.querySelector('.offline');if(!navigator.onLine){if(!b){b=document.createElement('div');b.className='offline';b.setAttribute('role','status');b.textContent='אין חיבור – מוצג מה שנשמר במכשיר';document.body.appendChild(b)}}else if(b)b.remove()};
addEventListener('online',off);addEventListener('offline',off);off();
/* service worker */
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
