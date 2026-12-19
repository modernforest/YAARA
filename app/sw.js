/* Modern Forest app cache: network first (4 s), cache fallback; old caches removed on activate */
const C='yaara-v44-r7',PRE=["./","./index.html","./icon-192.png","./icon-512.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);if(u.origin!==location.origin||/\.mp4$/.test(u.pathname))return;
 e.respondWith(new Promise(res=>{let done=false;const fb=()=>caches.match(r,{ignoreSearch:/\/v\//.test(u.pathname)?false:true}).then(m=>{if(!done&&m){done=true;res(m)}return m});
  const t=setTimeout(fb,4000);
  fetch(r).then(n=>{clearTimeout(t);if(n&&n.ok&&n.status===200){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}if(!done){done=true;res(n)}}).catch(()=>{clearTimeout(t);fb().then(m=>{if(!done){done=true;res(m||Response.error())}})})}))});
