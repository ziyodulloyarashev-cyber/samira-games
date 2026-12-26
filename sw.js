// Avval internetdan yangi nusxa; internet yo'q yoki 3 soniyada javob bermasa, saqlangani (internetsiz.js hammasini yuklab qo'yadi)
const C='samira-games-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-192.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('samira-games-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.searchParams.has('v'))return;u.search=u.hash='';
 e.respondWith((async()=>{const c=await caches.open(C),bor=await c.match(u.href);
  const net=fetch(e.request).then(r=>{if(r.status==200){const k=r.clone();e.waitUntil(c.put(u.href,k).catch(()=>{}))}return r});
  if(!bor)return net;
  return Promise.race([net.catch(()=>bor),new Promise(r=>setTimeout(r,3000,bor))])})())});
