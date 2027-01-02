/* Internetsiz ishlatish. Telegram internetsiz bot sahifasini ochmaydi, shuning uchun u yerda bu sahifa brauzerda ochiladi (?ornat=1).
   Ro'yxat yozish shart emas: bosh sahifadagi kartalardan bo'limlarni, ularning sahifasidan kerakli fayllarni o'zi topadi. Yangi karta qo'shilsa, o'zi yuklanadi.
   Kartaga data-net yozilsa, internet yo'qligida "Internet kerak" deb turadi. */
(()=>{const q=(s,t=document)=>t.querySelector(s),tg=()=>window.Telegram?.WebApp;
let botda=/tgWebAppData/.test(location.href);try{botda=botda||/tgWebAppData/.test(sessionStorage.getItem('__telegram__initParams')||'')}catch{}
const qollaydi=window.isSecureContext&&'serviceWorker'in navigator&&'caches'in window;if(!botda&&!qollaydi)return;
const ekranda=navigator.standalone||matchMedia('(display-mode:standalone)').matches,ornat=new URLSearchParams(location.search).has('ornat');
document.head.insertAdjacentHTML('beforeend','<style>#ofl{background:#2b1630;color:#fff4d2;border-radius:26px;padding:18px;display:grid;gap:12px}#ofl[hidden],#ofl [hidden]{display:none}#ofl.tepa{order:-1}#ofl p{margin:0;font-weight:500;font-size:16px;line-height:1.4}#ofl b{font-size:19px;margin-bottom:6px}#ofl button{font:700 16px/1.2 Onest,system-ui,sans-serif;min-height:52px;border:0;border-radius:16px;background:#ffe08a;color:#2b1630;padding:0 20px;cursor:pointer}#ofl button:focus-visible{outline:4px solid #e2432a;outline-offset:3px}#ofl progress{width:100%;height:14px;accent-color:#ffe08a}body.uzuq [data-net]{opacity:.55}#uzuq{margin:0 4px;font-weight:500}@media(min-width:700px){#ofl:not(.yuk){grid-template-columns:1fr auto;align-items:center}}</style>');
q('main').insertAdjacentHTML('afterend','<section id="ofl" hidden><p><b>Internetsiz ham ishlaydi</b><span role="status"></span></p><progress max="1" value="0" aria-label="Yuklanmoqda" hidden></progress><button></button></section>');
q('main').insertAdjacentHTML('beforebegin','<p id="uzuq" role="status" hidden>Hozir internet yo‘q. Havola yuborish uchun internet kerak, bitta telefonda o‘ynash esa ishlaydi.</p>');
const ofl=q('#ofl'),yoz=q('span',ofl),chiziq=q('progress',ofl),tugma=q('button',ofl),gap=t=>yoz.textContent=t;
if(botda){ofl.hidden=false;gap('Telegram internetsiz ochilmaydi. Oynajonni brauzerga saqlab oling, keyin Wi-Fi siz ham ochiladi.');tugma.textContent='Saqlab olish';
 tugma.onclick=()=>{const u=location.origin+location.pathname+'?ornat=1',t=tg();try{t?.platform=='android'?t.openLink(u,{try_browser:'chrome'}):t.openLink(u)}catch{t?.openLink?t.openLink(u):open(u,'_blank')}};return}

const NET=document.querySelectorAll('[data-net] span'),eski=[...NET].map(x=>x.textContent),holat=()=>{const u=!navigator.onLine;document.body.classList.toggle('uzuq',u);q('#uzuq').hidden=!u;NET.forEach((x,i)=>x.textContent=u?'Internet kerak':eski[i])};
addEventListener('online',holat);addEventListener('offline',holat);holat();

const C='oynajon-1',BOSH=new URL('./',location.href).href,BELGI=BOSH+'tayyor.json',bolim=[...new Set([...document.querySelectorAll('main a')].map(a=>new URL(a.getAttribute('href'),BOSH).href))];
let taklif=null,tur=false,bitdi=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();taklif=e;if(bitdi)tayyor()});
function tayyor(){chiziq.hidden=true;ofl.classList.remove('yuk');ofl.hidden=ekranda;tugma.hidden=!taklif;
 gap('Tayyor! Endi Wi-Fi siz ham ochiladi. '+(taklif?'Oynajonni ekranga belgi qilib qo‘ying.':/iPhone|iPad/.test(navigator.userAgent)?'Pastdagi «Ulashish» tugmasini, keyin «Ekranga qo‘shish»ni bosing. Belgidan bir marta internet bilan kiring.':'Brauzer menyusidan «Bosh ekranga qo‘shish»ni tanlang.'));
 tugma.textContent='Ekranga qo‘shish';tugma.onclick=async()=>{const t=taklif;taklif=null;await t.prompt();(await t.userChoice).outcome=='accepted'?ofl.hidden=true:tayyor()}}
const yoq=async(u,yangi)=>{const r=await fetch(u+(yangi?'?v='+Date.now():'?v=1'));if(!r.ok)throw Error(u+' '+r.status);return new Response(await r.blob(),{headers:{'Content-Type':r.headers.get('Content-Type')||''}})};
const ichki=(u,asos)=>{try{const x=new URL(u,asos);x.search=x.hash='';return x.origin==location.origin&&!x.pathname.endsWith('/')?x.href:null}catch{return null}};
async function sw(){await Promise.all([BOSH,...bolim].map(async s=>{const r=await navigator.serviceWorker.register('../oynajon-sw.js',{scope:s}),w=r.installing||r.waiting;
 if(w&&!r.active)await new Promise((ok,no)=>{const k=()=>w.state=='activated'?ok():w.state=='redundant'&&no(Error('sw'));w.addEventListener('statechange',k);k()})}))}
async function yukla(korsat){if(tur)return;tur=true;if(korsat){ofl.hidden=false;ofl.classList.add('yuk');tugma.hidden=true;chiziq.hidden=false;chiziq.value=0;gap('Yuklanmoqda, sahifani yopmang.')}
 try{navigator.storage?.persist?.().catch(()=>{});await sw();const c=await caches.open(C),kerak=new Set([BELGI]),sahifa=[BOSH,...bolim];let n=0;
  const qadam=()=>{if(korsat)chiziq.value=++n/sahifa.length};
  const fayl=async u=>{if(!u||kerak.has(u))return;kerak.add(u);let r=await c.match(u);if(!r||!/\/assets\/|\.(woff2|png)$/.test(u)){try{r=await yoq(u,true)}catch(e){if(/ 404$/.test(e.message))return;throw e}await c.put(u,r.clone())} // yo'q fayl boshqalarini to'xtatib qo'ymasin
   if(/\.css$/.test(u))for(const m of(await r.text()).matchAll(/url\(\s*["']?([^"')]+)/g))if(!/^data:/.test(m[1]))await fayl(ichki(m[1],u))};
  const bitta=async s=>{const r=await yoq(s,true),h=await r.clone().text(),d=new DOMParser().parseFromString(h,'text/html');kerak.add(s);
   for(const e of d.querySelectorAll('script[src],link[href]:not([rel=canonical]),img[src]'))await fayl(ichki(e.getAttribute('src')||e.getAttribute('href'),s));
   for(const m of h.matchAll(/url\(\s*["']?([\w./-]+\.(?:woff2|png|webp|jpg|svg))/g))await fayl(ichki(m[1],s));
   await c.put(s,r);qadam()};
  for(const x of['shrift-onest.woff2','shrift-unbounded.woff2','icon-192.png','icon-512.png'])await fayl(BOSH+x);
  const qator=[...sahifa];await Promise.all([1,2,3].map(async()=>{for(let s;s=qator.shift();)await bitta(s)}));
  await c.put(BELGI,new Response(JSON.stringify(bolim)));
  for(const k of await c.keys())if(!kerak.has(k.url))await c.delete(k); // eski nusxalar
  bitdi=true;if(korsat||!ekranda)tayyor()
 }catch(e){console.warn('internetsiz',e);if(korsat){ofl.classList.remove('yuk');chiziq.hidden=true;tugma.hidden=false;tugma.textContent='Davom etish';tugma.onclick=()=>yukla(true);gap('Yuklash to‘xtab qoldi. Internetni tekshirib, «Davom etish»ni bosing.')}}
 tur=false}
tugma.textContent='Yuklab olish';tugma.onclick=()=>yukla(true);
(async()=>{if(ornat){history.replaceState(null,'',location.pathname);ofl.classList.add('tepa');return yukla(true)}
 if(await(await caches.open(C)).match(BELGI)){bitdi=true;if(!ekranda)tayyor();if(navigator.onLine)yukla(false);return}
 if(ekranda)return yukla(true);
 ofl.hidden=false;gap('Bir marta yuklab oling (3 MB), keyin Wi-Fi siz ham ochiladi.')})().catch(()=>{})
})()
