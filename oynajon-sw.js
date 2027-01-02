// Oynajon bo'limlarini internetsiz ochadi. Samira Games'ning sw.js faylidan alohida: xotirasi boshqa, faqat nk/ va undagi bo'limlar papkasida ishlaydi (nk/internetsiz.js ro'yxatdan o'tkazadi)
const C='oynajon-1',ASOS=new URL('./',self.location).href;
const SHRIFT=['Onest','Unbounded'].map(n=>`@font-face{font-family:${n};font-weight:100 900;font-display:swap;src:url(${ASOS}nk/shrift-${n.toLowerCase()}.woff2) format("woff2")}`).join('');
// Ekrandagi belgidan ochilganda Telegramning "orqaga" tugmasi yo'q: bo'lim sahifasiga bosh sahifa tugmasi qo'shiladi
const UY=`<script>if(navigator.standalone||matchMedia('(display-mode:standalone)').matches)document.body.insertAdjacentHTML('beforeend','<a href="${ASOS}nk/" aria-label="Oynajon bosh sahifasi" style="position:fixed;z-index:9999;left:0;top:18%;width:38px;height:52px;border-radius:0 18px 18px 0;background:#ffe08a;border:2px solid #2b1630;border-left:0;display:grid;place-items:center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2b1630" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7M6 10v10h12V10"/></svg></a>')</script>`;
const YOQ='<!DOCTYPE html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#ffe08a;color:#2b1630;font:600 20px/1.5 system-ui;padding:15vh 24px"><p>Bu bo‘lim hali yuklab olinmagan. Internet borida bir marta Oynajonni oching.</p><a style="color:inherit" href="'+ASOS+'nk/">Oynajonga qaytish</a>';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('oynajon-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='fonts.googleapis.com'&&/Onest|Unbounded/.test(u.search))return e.respondWith(new Response(SHRIFT,{headers:{'Content-Type':'text/css'}}));
 if(u.origin!=location.origin||u.searchParams.has('v'))return;u.search=u.hash='';
 e.respondWith((async()=>{const c=await caches.open(C),bor=await c.match(u.href);
  if(bor&&/\/assets\/|\.woff2$/.test(u.pathname))return bor; // nomida belgisi bor fayl o'zgarmaydi
  const net=fetch(e.request).then(r=>{if(r.status==200){const k=r.clone();e.waitUntil(c.put(u.href,k).catch(()=>{}))}return r});
  const sahifa=e.request.mode=='navigate';
  const r=await(bor?Promise.race([net.catch(()=>bor),new Promise(r=>setTimeout(r,3000,bor))]):sahifa?net.catch(()=>new Response(YOQ,{headers:{'Content-Type':'text/html'}})):net);
  if(!sahifa||r.status!=200||r.redirected||u.href==ASOS+'nk/')return r;
  return new Response((await r.text()).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>UY+'</body>'),{headers:{'Content-Type':'text/html; charset=utf-8'}})})())});
