self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('yaara-v35').then(c=>c.addAll(['./','./index.html','./icon-192.png','./icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('yaara-v35').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
