const V='prq-app-v1';
const FILES=['./','index.html','content-core.js','content-bonus.js','content-extras.js','manifest.json','icon-192.png','icon-512.png','../images/site/logo.webp',
 ...[1,2,3,4,5,6,7].map(n=>`../images/bonos/bono-${n}.webp`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
// network-first (para que las actualizaciones lleguen), con caché offline de respaldo
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
