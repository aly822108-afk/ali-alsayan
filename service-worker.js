const V='ali-alsayani-v1',
F=['./','index.html','style.css','core.js','calendar.js','finance.js','islamic.js','tech.js','media.js','health.js','utilities.js','games.js','mindset.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','service-worker.js'],
FONT=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),same=u.origin===location.origin;
 if(!same&&!FONT.test(u.hostname))return;
 e.respondWith(caches.match(q,{ignoreSearch:same}).then(hit=>{
  const net=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(V).then(c=>c.put(q,cp))}return r}).catch(()=>hit||(q.mode==='navigate'?caches.match('index.html'):Response.error()));
  return hit||net}))});
