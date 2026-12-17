const CACHE='4society-qa-partidas-v1';const SHELL=new URL('./home.html',self.location.href).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.add(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.mode!=='navigate'||new URL(e.request.url).origin!==self.location.origin||new URL(e.request.url).pathname!==new URL(SHELL).pathname)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const clone=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(SHELL,clone)))}return r}).catch(()=>caches.match(SHELL)))});
