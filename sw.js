const C='tz-shell-my1ba2v3',A=['./','icon-180.png','icon-192.png','icon-512.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tz-shell-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.(bin)$|v\.json$/.test(u.pathname))return;
  e.respondWith((e.request.mode==='navigate'?caches.match('./'):caches.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));});
