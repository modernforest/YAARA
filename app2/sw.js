/* Modern Forest · יערה app2 · offline cache. Films are never pre-cached (large); they stream from the network. */
const V='yaara2-v14';
const CORE=['./','index.html','css/app.css','js/data.js','js/engine.js','js/ui.js','js/pdf.js','js/screens.js','js/plan.js','js/letters.js','js/main.js','js/v3s.js','js/mfv3.js','js/v3.js','js/film.js','css/mfv3.css','css/v3theme.css','js/demo.json','manifest.webmanifest',
 'fonts/IBMPlexSansHebrew-400-hebrew.woff2','fonts/IBMPlexSansHebrew-500-hebrew.woff2','fonts/IBMPlexSansHebrew-600-hebrew.woff2','fonts/IBMPlexSansHebrew-700-hebrew.woff2','fonts/IBMPlexSansHebrew-400-latin.woff2','fonts/IBMPlexSansHebrew-700-latin.woff2','fonts/Karantina-700-hebrew.woff2','fonts/Karantina-700-latin.woff2',
 'img/logo_dark.webp','img/logo_light.webp','img/yaara.webp','img/ops.webp','img/icon-192.png','img/poster_intro_he.webp','img/poster_film_yaara_he.webp','img/poster_film_friend_he.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('yaara2-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||/\.mp4$/.test(u.pathname))return;
  if(r.mode==='navigate'){const key=/new\.html$/.test(u.pathname)?'new.html':'index.html';e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key).then(h=>h||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))});
