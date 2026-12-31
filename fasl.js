/* Fasl bezagi: hamma o‘yin uchun bitta fayl. Kompyuter yoki telefondagi sanaga qarab o‘zi almashadi:
   qish = dekabr–fevral, bahor = mart–may, yoz = iyun–avgust, kuz = sentabr–noyabr.
   FASL_SOZ: 'avto' = sanaga qarab, 'qish' | 'bahor' | 'yoz' | 'kuz' = doim shu fasl, false = bezaksiz.
   Sahifaga yig.py qo‘shadi (<head> ichida). Yangi o‘yinda #menu va #top bo‘lsa, bezak o‘zi chiqadi. */
(()=>{
const FASL_SOZ='avto';
const bugun=new Date(),oy=bugun.getMonth(),kun=(oy+1)*100+bugun.getDate(),yangiYil=kun>=1210||kun<=114;
const F=FASL_SOZ=='avto'?['qish','bahor','yoz','kuz'][Math.floor((oy+1)%12/3)]:FASL_SOZ;
window.FASL=F;if(!F)return;
document.documentElement.classList.add('fasl-'+F);

/* ---------- Rasmlar ---------- */
const S=(s,v,c='')=>`<svg class="${c}" viewBox="${v}" stroke="#1b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`;
const at=(x,y,k,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const gul=(c='#ffc3da',m='#ffd21f')=>`<g fill="${c}">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-3C-13-9-11-25 0-23 11-25 13-9 0-3z"/>`).join('')}</g><circle r="6" fill="${m}"/>`;
const yap=(c='#4fb84a')=>`<path fill="${c}" d="M0 0Q-13-14 0-34 13-14 0 0z"/><path d="M0 0v-20" fill="none" stroke-width="2"/>`;
const zar=c=>`<path fill="${c}" d="M0 4-7-7-22-3-17-14-27-22-14-25-15-37-5-31 0-44 5-31 15-37 14-25 27-22 17-14 22-3 7-7z"/><path d="M0 14V-26M0-10l-11-9M0-10l11-9" fill="none" stroke-width="2.5"/>`;
const gilos=`<path d="M0-34Q-10-16-11 0M0-34Q8-18 12-2" fill="none" stroke="#2f7d32"/><circle cx="-11" cy="8" r="11" fill="#e5264b"/><circle cx="12" cy="6" r="11" fill="#e5264b"/><path d="M-15 4q2-4 5-4M8 2q2-4 5-4" stroke="#fff" fill="none"/>`;
const shoxcha=(c='#7a4a2a')=>`<path d="M-8-6Q70 8 128 34T262 44M92 18Q112 60 104 96M36 4Q44 44 26 78M178 44Q196 70 188 92" fill="none" stroke="#1b2350" stroke-width="15"/><path d="M-8-6Q70 8 128 34T262 44M92 18Q112 60 104 96M36 4Q44 44 26 78M178 44Q196 70 188 92" fill="none" stroke="${c}" stroke-width="9"/>`;
const N=[[26,80,1.15],[42,34,.9],[104,98,1.2],[100,50,.85],[142,36,1.05],[188,94,1.05],[216,46,1],[262,44,1.15],[70,10,.85]];
const SHOX={
 bahor:shoxcha()+[[60,12,150],[118,30,20],[172,42,170],[240,44,30],[34,58,-80],[108,74,80],[192,72,70]].map(([x,y,r])=>at(x,y,.8,r,yap('#7ed957'))).join('')+N.map(([x,y,k],i)=>at(x,y,k,i*31,gul(i%3?'#ffc3da':'#fff'))).join(''),
 yoz:shoxcha()+N.flatMap(([x,y,k],i)=>[at(x,y,k,130+i*40,yap('#35a84a')),at(x,y,k,220+i*40,yap('#57c257'))]).join('')+[[40,86,1.05],[118,104,1.15],[196,98,1.05],[244,74,.95]].map(([x,y,k])=>at(x,y+22,k,0,gilos)).join(''),
 kuz:shoxcha('#8a5a34')+N.map(([x,y,k],i)=>at(x,y+8,k*.95,150+i*47%70,zar(['#ff8412','#e5402b','#ffc22e'][i%3]))).join(''),
 qish:(()=>{const p='M-8-6Q70 8 128 34T262 44M92 18Q112 60 104 96M36 4Q44 44 26 78M178 44Q196 70 188 92';const ign=(a,b,c,d,n)=>Array.from({length:n},(_,i)=>{const t=i/n,x=a+(c-a)*t,y=b+(d-b)*t,g=Math.atan2(d-b,c-a),q=(s)=>`M${x.toFixed()} ${y.toFixed()}l${(Math.cos(g+s)*25).toFixed()} ${(Math.sin(g+s)*25).toFixed()}`;return q(.85)+q(-.85)}).join('');
  const d=ign(0,-4,128,34,11)+ign(128,34,268,44,11)+ign(94,24,104,100,6)+ign(38,8,26,84,6)+ign(180,46,188,98,5);
  return `<path d="${d}" fill="none" stroke="#1b2350" stroke-width="11"/><path d="${d}" fill="none" stroke="#1f8a5b" stroke-width="6"/><path d="${p}" fill="none" stroke="#7a4a2a" stroke-width="6"/><g fill="#fff"><path d="M-10-24Q60-8 96 8q12 8 2 16-30-8-46-6T8 6-10 4z"/><path d="M128 20q50 4 92 8 16 6 6 16-26-4-46 0t-54-8q-10-10 2-16z"/><path d="M92 56q16-8 24 4 2 14-10 16-16-4-14-20zM18 46q14-10 24 0 4 14-10 18-16-4-14-18z"/></g>`+[[62,34],[74,42],[60,46],[146,52],[158,60],[144,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#e5264b"/>`).join('')})()
};
const lola=c=>`<path d="M40 116V52" stroke="#1b2350" stroke-width="9"/><path d="M40 114V52" stroke="#3fae49" stroke-width="4"/><path fill="#57c257" d="M40 114Q10 96 12 62q24 14 28 52zM40 114q28-16 28-44-24 10-28 44z"/><path fill="${c}" d="M18 16l12 10L40 8l10 18 12-10q6 44-22 44T18 16z"/><path d="M30 26q-2 18 6 30M50 26q2 18-6 30" fill="none" stroke-width="2"/>`;
const boy=`<path d="M40 114Q36 70 54 52" fill="none" stroke="#1b2350" stroke-width="8"/><path d="M40 114Q36 70 54 52" fill="none" stroke="#3fae49" stroke-width="4"/><path fill="#57c257" d="M38 114Q14 90 18 56q20 24 20 58z"/><path fill="#8a6cf0" d="M54 50q-16 4-20 26 10-2 14-8 4 8 10 10 2-6 2-10 8 4 14 4-2-20-20-22z"/>`;
const kungay=`<path d="M50 128V60" stroke="#1b2350" stroke-width="10"/><path d="M50 128V60" stroke="#3fae49" stroke-width="5"/><path fill="#57c257" d="M50 122Q14 122 10 92q30-2 40 30zM50 108q34-2 38-30-30 0-38 30z"/><g fill="#ffc22e">${Array.from({length:12},(_,i)=>`<path transform="translate(50 40) rotate(${i*30})" d="M-7-10Q-13-30 0-42 13-30 7-10z" stroke-width="2"/>`).join('')}</g><circle cx="50" cy="40" r="16" fill="#7a4a2a"/>`;
const tarvuz=`<path fill="#1f8a4c" d="M4 60h132Q130 124 70 126 10 124 4 60z"/><path fill="#e9ffd9" d="M14 60h112q-6 54-56 56-50-2-56-56z"/><path fill="#ff4f5e" d="M22 60h96q-6 46-48 48-42-2-48-48z"/><g fill="#1b2350" stroke="none"><ellipse cx="48" cy="74" rx="3" ry="5"/><ellipse cx="70" cy="80" rx="3" ry="5"/><ellipse cx="92" cy="74" rx="3" ry="5"/><ellipse cx="60" cy="94" rx="3" ry="5"/><ellipse cx="81" cy="94" rx="3" ry="5"/></g>`;
const moy=`<path d="M30 100V62" stroke="#3fae49" stroke-width="5"/><path fill="#57c257" d="M30 98Q8 94 8 76q20 0 22 22z"/><g fill="#fff">${Array.from({length:8},(_,i)=>`<ellipse transform="translate(30 44) rotate(${i*45})" cy="-17" rx="7" ry="12"/>`).join('')}</g><circle cx="30" cy="44" r="10" fill="#ffd21f"/>`;
const qovoq=`<path d="M70 34q-4-20 12-26" fill="none" stroke="#1b2350" stroke-width="15"/><path d="M70 34q-4-20 12-26" fill="none" stroke="#3f8f45" stroke-width="9"/><path fill="#ff8412" d="M70 32q58-16 60 36 0 46-60 44-60 2-60-44 2-52 60-36z"/><path d="M70 32q-28 6-28 40t28 40q28-6 28-40T70 32z" fill="#ff9d3b"/><path d="M70 32v80" fill="none"/><path fill="#57c257" d="M72 30q24-22 42-8-14 18-42 8z"/>`;
const ziq=`<path fill="#fff3df" d="M26 60h24l6 48H20z"/><path fill="#e5264b" d="M2 62Q4 18 38 16q34 2 36 46-36 10-72 0z"/><g fill="#fff" stroke="none"><circle cx="24" cy="40" r="6"/><circle cx="46" cy="32" r="7"/><circle cx="58" cy="50" r="5"/></g>`;
const uyum=(r,n=11)=>Array.from({length:n},(_,i)=>at(20+i*61%130,104-(i*37%46)*(1-Math.abs(20+i*61%130-85)/90),.85,i*83%360,zar(r[i%r.length]))).join('');
const qorqiz=`<circle cx="60" cy="86" r="36" fill="#fff"/><circle cx="60" cy="38" r="25" fill="#fff"/><path fill="#1f5fe0" d="M36 24q24 10 48 0l-4-12H40zM46 12l2-16h24l2 16z"/><path fill="#ff8412" d="M60 38l24 6-24 4z"/><circle cx="51" cy="33" r="3" fill="#1b2350"/><circle cx="69" cy="33" r="3" fill="#1b2350"/><path d="M36 58q24 12 48 0M78 62l6 26" fill="none" stroke="#1b2350" stroke-width="13"/><path d="M36 58q24 12 48 0M78 62l6 26" fill="none" stroke="#e5264b" stroke-width="8"/><circle cx="58" cy="84" r="3.5" fill="#1b2350"/><circle cx="58" cy="100" r="3.500" fill="#1b2350"/>`;
const qarcha=`<path fill="#7a4a2a" d="M52 104h16v20H52z"/><path fill="#1f8a5b" d="M60 40 106 108H14z"/><path fill="#1f8a5b" d="M60 6 94 66H26z"/><path fill="#fff" d="M60 6 77 36q-8 8-17 0-9 8-17 0zM30 84l-16 24h30q-14-6-14-24zM90 84l16 24H76q14-6 14-24z"/>`;
// pastki burchaklar: [rasm, viewBox, kenglik ulushi]
const PAST={
 bahor:[[lola('#e5264b'),'0 0 80 118',.8],[lola('#ffd21f'),'0 0 80 118',.95],[boy,'0 30 80 88',.7],[lola('#ff86bd'),'0 0 80 118',.75]],
 yoz:[[kungay,'0 0 100 130',1.1],[moy,'0 14 60 88',.6],[tarvuz,'0 56 140 74',1.25]],
 kuz:[[qovoq,'0 0 140 116',1.35],[ziq,'0 12 76 100',.65],[uyum(['#ff8412','#e5402b','#ffc22e']),'0 20 172 104',1.3]],
 qish:[[qarcha,'0 0 120 126',1.2],[qorqiz,'0 -8 120 132',1.05]]}[F];
const YER={
 bahor:`<path fill="#7ccf5f" d="M0 34q15-22 30 0 15-26 30 0 15-20 30 0 15-24 30 0v30H0z"/>`,yoz:`<path fill="#4fb84a" d="M0 34q15-22 30 0 15-26 30 0 15-20 30 0 15-24 30 0v30H0z"/>`,
 kuz:`<path fill="#d9a441" d="M-60 14q30-14 60 0t60 0 60 0 60 0v34H-60z"/>`,qish:`<path fill="#fff" d="M-60 14q30-14 60 0t60 0 60 0 60 0v34H-60z"/>`}[F];
// osma tasma (takrorlanadigan bo‘lak, 240x34)
const TASMA={
 bahor:`<path d="M0 6q30 16 60 0t60 0 60 0 60 0" fill="none" stroke="#3fae49" stroke-width="5"/>${[30,90,150,210].map((x,i)=>at(x-14,13,.55,120+i*9,yap('#7ed957'))+at(x+14,13,.55,-120,yap('#7ed957'))+at(x,15,.62,i*20,gul(i%2?'#fff':'#ffc3da'))).join('')}`,
 yoz:`<path d="M0 6q30 14 60 0t60 0 60 0 60 0" fill="none" stroke="#2f7d32" stroke-width="5"/>${[0,30,60,90,120,150,180,210,240].map((x,i)=>at(x,8,.6,150+i%3*30,yap(i%2?'#35a84a':'#57c257'))).join('')}${[30,150].map(x=>at(x,24,.5,0,gilos)).join('')}${[90,210].map(x=>at(x,15,.6,0,`<g fill="#fff">${Array.from({length:8},(_,i)=>`<ellipse transform="rotate(${i*45})" cy="-14" rx="6" ry="10"/>`).join('')}</g><circle r="8" fill="#ffd21f"/>`)).join('')}`,
 kuz:`<path d="M0 6q30 14 60 0t60 0 60 0 60 0" fill="none" stroke="#8a5a34" stroke-width="5"/>${[15,45,75,105,135,165,195,225].map((x,i)=>at(x,8,.52,165+i*37%40,zar(['#ff8412','#ffc22e','#e5402b','#c9a227'][i%4]))).join('')}`,
 qish:`<path fill="#fff" d="M-6-6h252V10q-8 14-18 4-6 22-16 2-10 8-20-2-8 20-18 2-12 10-24-2-6 14-16 2-10 24-18 0-12 8-22 0-8 14-18 0-10 20-18-2-12 10-22 0-6 16-16 0-8 10-24-2z"/>`}[F];
const url=(s,w,h)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke="#1b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`)}")`;
// uchib yuradigan narsalar
const uch=i=>F=='qish'?'<b></b>':F=='bahor'?S(`<path fill="${i%3?'#ffc3da':'#fff'}" d="M20 4Q38 14 20 38 2 14 20 4z"/>`,'0 0 40 42'):F=='kuz'?S(zar(['#ff8412','#e5402b','#ffc22e'][i%3]),'-30 -48 60 66'):
 S(`<g class="qanot"><path fill="${['#ff86bd','#ffd21f','#5cc8f5'][i%3]}" d="M46 46Q34 8 14 16T18 52q-10 26 6 32t22-30zM54 46q12-38 32-30t-4 36q10 26-6 32T54 54z"/></g><path d="M50 32v44M50 32q-4-14-12-16M50 32q4-14 12-16" fill="none" stroke-width="5"/>`,'0 0 100 100');
const uchar=n=>{if(F=='yoz')n=Math.ceil(n/5);return `<div class="fs-uch" aria-hidden="true">${Array.from({length:n},(_,i)=>{const t=(F=='yoz'?22:11)+i*37%8;return `<i style="left:${F=='yoz'?0:(i*61.8+7)%100}%;${F=='yoz'?`top:${12+i*29%60}%;`:''}--k:${(.65+i%4*.18).toFixed(2)};--x:${i%2?46:-46}px;animation-duration:${t}s;animation-delay:-${(i*5.3%t).toFixed(1)}s">${uch(i)}</i>`}).join('')}</div>`};

window.FASL_RASM={at,gul,zar,lola,kungay,qovoq};

/* ---------- Ko‘rinish ---------- */
const st=document.createElement('style');st.textContent=`
.fs-orqa,.fs-uch{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.fs-orqa{z-index:-1}.fs-orqa svg{position:absolute;display:block;max-width:none;max-height:none;width:auto}
.fs-uch{z-index:2}.fs-orqa .fs-uch{z-index:auto}
.fs-orqa .shox{top:0;width:clamp(120px,21vw,290px);height:auto;overflow:visible}.fs-orqa .shox.c{left:0}.fs-orqa .shox.o{right:0;transform:scaleX(-1)}
.fs-past{position:absolute;bottom:0;display:flex;align-items:flex-end;gap:4px;--u:clamp(38px,6.200vw,86px)}.fs-past.c{left:8px}.fs-past.o{right:8px;flex-direction:row-reverse}
.fs-orqa .fs-past svg{position:static;flex:none;height:auto}
.fs-yer{position:absolute;left:0;right:0;bottom:0;height:34px;background:${url(YER,120,34)} repeat-x 0 0/120px 34px}
.fs-tasma{position:absolute;left:0;right:0;top:100%;height:34px;z-index:1;pointer-events:none;background:${url(TASMA,240,34)} repeat-x 0 0/240px 34px}
.fs-uch i{position:absolute;top:0;width:calc(26px*var(--k));animation:fsTush linear infinite}.fs-uch svg{display:block;width:100%}
.fs-uch b{display:block;width:calc(11px*var(--k));height:calc(11px*var(--k));border-radius:50%;background:#fff;box-shadow:0 0 0 1px #9dbbe0}
@keyframes fsTush{from{transform:translate(0,-40px)}50%{transform:translate(var(--x),50vh) rotate(170deg)}to{transform:translate(0,105vh) rotate(340deg)}}
.fasl-yoz .fs-uch i{width:calc(46px*var(--k));animation-name:fsUch}
@keyframes fsUch{from{transform:translate(-60px,0) rotate(24deg)}25%{transform:translate(26vw,-50px) rotate(8deg)}50%{transform:translate(52vw,40px) rotate(30deg)}75%{transform:translate(78vw,-30px) rotate(10deg)}to{transform:translate(106vw,20px) rotate(24deg)}}
.qanot{transform-origin:50px 50px;animation:fsQanot .28s infinite alternate}@keyframes fsQanot{to{transform:scaleX(.45)}}
@media(max-width:760px){.fs-orqa .fs-past.o{display:none}}
@media(max-height:480px){.fs-past{--u:40px}}
@media(prefers-reduced-motion:reduce){.fs-uch{display:none}.qanot{animation:none}}
${F!='qish'?`/* oshxona va xotira derazasi: qor o‘rniga shu fasl */
rect[fill="#4a86cf"]{fill:${F=='kuz'?'#ffd9a0':'#bfeaff'}}path[fill="#fff"][d^="M4 74q26-14"]{fill:${{bahor:'#8edb6a',yoz:'#4fb84a',kuz:'#d9a441'}[F]}}path[fill="#17804a"][d^="M76 34"]{fill:${{bahor:'#ff9ec7',yoz:'#1f8a4c',kuz:'#e5642b'}[F]}}.qorcha{display:none}`:''}
${F!='qish'?`#land>path:nth-of-type(1){fill:${{bahor:'#b9ec9b',yoz:'#a5e28a',kuz:'#f6d58a'}[F]}}#land>path[d^="M0 168"]{fill:${{bahor:'#8edb6a',yoz:'#6fcc58',kuz:'#eab54c'}[F]}}#land>path[d^="M0 212"]{fill:${{bahor:'#7ccf5f',yoz:'#4fb84a',kuz:'#d9973a'}[F]}}`:''}
${F=='kuz'?'#sky{background:linear-gradient(#4fb6ee,#ffe6bd 82%)}':''}`;
document.head.append(st);

/* ---------- Joylash ---------- */
const T=document.title.trim().replace(/^Samira Games.*/,'Samira Games');
// m: bosh oyna, t: tepadagi satr (tasma shuning tagiga osiladi), i: tasma shu joyning ichida, tepasida turadi, o: o‘ng tomon ham bezalsinmi (matnga tegsa 0), u: uchadigan joy; yy: o‘yinning o‘z yangi yil bezagi bor (10-dekabr–14-yanvar, ikkalasi ustma-ust chiqmaydi)
const TOR='@media(max-width:760px){.fs-past,.fs-yer{display:none!important}}'; // telefonda sinflar ro‘yxati pastgacha tushadi
const J=Object.assign({m:'#menu',t:'#top',u:'',past:1,shox:1,o:1,i:'',n:12},{
 'Samira Home':{u:'#room',yy:1,css:'#room:has(#pol) .fs-uch{display:none}'},'Samira Yangi yil':{yoq:1},'Samira Rasm chizadi':{m:'',css:'#rasmlar{padding-top:36px}'},
 'Sudoku':{m:'#bezak',t:'',past:0,css:'#bezak .shox{width:clamp(90px,15vw,210px)}@media(max-height:560px){#bezak .shox{display:none}}'},'Shashka':{m:'#bezak',t:'',past:0,css:'#bezak .shox{width:clamp(90px,15vw,210px)}@media(max-height:560px){#bezak .shox{display:none}}'},'Samira Oshxona':{t:''},'Samira Xotira':{past:0,t:''},'Samira Moda':{past:0,t:''},'Samira Do‘kon':{past:0,t:''},
 'Samira Bilim jangi':{m:'#home',t:'',u:'#arena',past:0,yy:1,css:'.fs-orqa .shox{width:clamp(80px,15vw,220px)}'},'Samira labirinti':{m:'#menu,#map',t:'#game>header',u:'#scene',n:8,yy:1,o:0,css:TOR+'#map .shox{width:clamp(70px,9vw,120px)}'},'Samira Olimpiada':{t:'#game>header',u:'#scene',n:8,o:0,css:TOR},
 'Bilimdon Samira':{m:'',t:'',i:'#scene',u:'#scene'},'Samira Quest':{m:'',t:'',i:'#map',u:'#world,#game',yy:1},'Samira Games':{m:'',t:'',u:'#sky',n:18,yy:1,css:'.fs-uch{z-index:1}'}}[T]);
const past=t=>{const r=t=='o'?[...PAST].reverse():PAST;return `<div class="fs-past ${t}">${r.map(([s,v,k])=>S(s,v).replace('<svg',`<svg style="width:calc(var(--u)*${k})"`)).join('')}</div>`};
const qosh=(e,h)=>{const d=document.createElement('div');d.innerHTML=h;const x=d.firstElementChild;e.append(x);return x};
const nisbiy=e=>{if(getComputedStyle(e).position=='static')e.style.position='relative'};
const bezat=()=>{
 if(J.yoq)return;const yy=yangiYil&&J.yy,hamma=q=>q?document.querySelectorAll(q):[];
 if(T=='Samira Games')sayt();
 if(yy)return;
 if(J.css)st.textContent+=J.css;
 for(const e of hamma(J.m)){nisbiy(e);e.style.isolation='isolate';
  qosh(e,`<div class="fs-orqa" aria-hidden="true">${J.shox?S(SHOX[F],'0 -8 300 150','shox c')+(J.o?S(SHOX[F],'0 -8 300 150','shox o'):''):''}${J.past?'<div class="fs-yer"></div>'+past('c')+(J.o?past('o'):''):''}${uchar(J.n)}</div>`)}
 for(const e of hamma(J.t)){nisbiy(e);qosh(e,'<div class="fs-tasma" aria-hidden="true"></div>')}
 const tur=(e,h,old)=>{nisbiy(e);const q=qosh(e,h),qoy=()=>old?e.prepend(q):e.append(q);if(old)qoy();new MutationObserver(()=>{if(q.parentNode!=e)qoy()}).observe(e,{childList:true})}; // o‘yin sahnani qayta chizsa ham bezak qoladi
 for(const e of hamma(J.i))tur(e,'<div class="fs-tasma" style="top:0;z-index:0" aria-hidden="true"></div>',1);
 for(const e of hamma(J.u))tur(e,uchar(J.n))
};
// Samira Games bosh sahifasi: manzara chetida shu faslning daraxti va gullari
function sayt(){const l=document.getElementById('land');if(!l)return;
 const tana='<path fill="#7a4a2a" d="M-9 0q4-40-2-70h22q-6 30-2 70z"/>',toj=c=>`<path fill="${c}" d="M0-150q34-2 40 28 34 6 28 38-8 30-44 26-24 14-48 0-36 4-44-26-6-32 28-38 6-30 40-28z"/>`;
 const D={bahor:tana+toj('#ffb3d1')+[[-34,-92],[-6,-124],[28,-104],[4,-84],[44,-80],[-14,-68]].map(([x,y],i)=>at(x,y,.45,i*20,gul('#fff'))).join(''),
  yoz:tana+toj('#35a84a')+[[-36,-88],[2,-118],[34,-92],[-4,-78]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#e5264b"/>`).join(''),
  kuz:tana+toj('#ff9d2e')+[[-34,-88],[0,-116],[34,-88]].map(([x,y],i)=>at(x,y,.6,i*50,zar(['#e5402b','#ffc22e','#e5402b'][i]))).join(''),
  qish:'<g transform="translate(-72 -148) scale(1.2)">'+qarcha+'</g>'}[F];
 const O={bahor:at(0,-52,.44,0,lola('#e5264b'))+at(30,-46,.4,0,lola('#ffd21f'))+at(58,-50,.42,0,lola('#ff86bd')),yoz:at(0,-66,.5,0,kungay)+at(44,-72,.55,0,kungay),kuz:at(0,-46,.42,0,qovoq)+at(56,-34,.36,0,ziq),qish:at(0,-52,.44,0,qorqiz)}[F];
 l.insertAdjacentHTML('beforeend',`<g stroke="#1b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${at(84,214,.95,0,D)}${at(1172,206,.72,0,D)}${at(700,232,1,0,O)}${at(985,234,1,0,O)}</g>`);
 if(F=='yoz')document.getElementById('sky').insertAdjacentHTML('afterbegin',S(`<g fill="#ffb400">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M-8-50 0-72 8-50z"/>`).join('')}</g><circle r="44" fill="#ffd60a"/>`,'-76 -76 152 152').replace('<svg','<svg style="position:absolute;left:26%;top:52px;width:clamp(80px,9vw,130px)"'));
 const g=document.getElementById('games');nisbiy(g);const t=qosh(g,'<div class="fs-tasma" aria-hidden="true"></div>');t.style.top=0}
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',bezat):bezat();
// Xotira o‘yini javonidagi archa va qorbobo qishdan boshqa paytda shu faslning narsasiga almashadi
if(F!='qish'&&T=='Samira Xotira')document.addEventListener('DOMContentLoaded',()=>{const p=[...document.querySelectorAll('#pol svg')],q=(e,[s,v])=>{if(e){e.setAttribute('viewBox',v);e.innerHTML=s}};
 p.filter(e=>e.classList.contains('kat')).forEach(e=>q(e,PAST[0]));q(p.find(e=>e.innerHTML.includes('#1f5fe0')&&(e.innerHTML.match(/<circle/g)||[]).length>4&&!e.classList.contains('kat')),PAST[1])});
})();
