// Labirint: xarita, bosqich, savollar
const KALIT='darslik-labirint-v1',KSON=5;
let V=load(KALIT,{});if(!V||typeof V!='object')V={};
const yutuq=s=>Array.isArray(V[s])?V[s]:(V[s]=[]); // yutuq(sinf)[bosqich-1] = 1..3 yulduz
let sinf=1,L=null;
if(!Array.isArray(V.olgan))V.olgan=[];if(!V.kiygan||typeof V.kiygan!='object')V.kiygan={};V.tanga=+V.tanga||0; // tanga va kiyimlar hamma sinfga umumiy
const saqla=()=>store(KALIT,V),ROB=()=>QAHR(V.kiygan);

const ESHIK=och=>`<path d="M20 94V34q0-26 30-26t30 26v60z" fill="${och?'#fff':'#e5264b'}"/>${och?'<path d="M20 94V34q0-20 18-25v78z" fill="#e5264b"/>':'<rect x="34" y="50" width="32" height="26" rx="5" fill="#ffd21f"/><path d="M41 50v-8a9 9 0 0 1 18 0v8" fill="none" stroke-width="5"/>'}`;
const YUR=on=>svg(`<path fill="${on?'#e5264b':'#e6eafb'}" d="M50 88C6 58 8 18 32 16q14 0 18 14 4-14 18-14c24 2 26 42-18 72z"/>`);

/* ---------- Labirint yasash ---------- */
const YON=[[0,-1],[1,0],[0,1],[-1,0]]; // yuqori, o‘ng, past, chap
const masofa=(m,b)=>{const u=Array(m.w*m.h).fill(-1);u[b]=0;const q=[b];for(const c of q)for(let d=0;d<4;d++)if(m.o[c][d]){const n=c+YON[d][0]+YON[d][1]*m.w;if(u[n]<0){u[n]=u[c]+1;q.push(n)}}return u};
function yasa(w,h,dun=0,soni=1){
 const o=Array.from({length:w*h},()=>[0,0,0,0]),bor=new Set([0]),r=[0],m={w,h,o,dun,r:0};
 const qosh=(x,y,d)=>{const a=x+YON[d][0],b=y+YON[d][1];return a>=0&&b>=0&&a<w&&b<h?b*w+a:-1},ochish=(c,d)=>{o[c][d]=1;o[c+YON[d][0]+YON[d][1]*w][(d+2)%4]=1};
 while(r.length){const i=rnd(3)?r.length-1:rnd(r.length),c=r[i],d=mix([0,1,2,3]).find(d=>{const n=qosh(c%w,c/w|0,d);return n>=0&&!bor.has(n)});
  if(d==null){r.splice(i,1);continue}
  ochish(c,d);const n=qosh(c%w,c/w|0,d);bor.add(n);r.push(n)}
 // aylanma yo‘llar: maxluqdan qochish uchun
 for(let k=Math.round(w*h*.22),t=0;k>0&&t<200;t++){const c=rnd(w*h),d=rnd(4);if(qosh(c%w,c/w|0,d)>=0&&!o[c][d]){ochish(c,d);k--}}
 const uz=masofa(m,0),olis=[...uz.keys()].filter(c=>c).sort((a,b)=>uz[b]-uz[a]);m.eshik=olis[0];
 const bosh=mix(olis.filter(c=>c!=m.eshik&&uz[c]>1)),ol=n=>bosh.splice(0,n);
 // kalitlar bir-biridan uzoqroq tursin
 m.k=[];for(let i=0;i<KSON;i++){const f=c=>Math.min(9,...m.k.map(k=>Math.abs(k%w-c%w)+Math.abs((k/w|0)-(c/w|0)))),c=bosh.reduce((a,b)=>f(b)>f(a)?b:a);m.k.push(c);bosh.splice(bosh.indexOf(c),1)}
 m.sand=ol(1)[0];m.tan=ol(Math.round(w*h*.35));m.bez=[...uz.keys()].filter(c=>c&&!m.k.includes(c)&&c!=m.eshik&&c!=m.sand&&!m.tan.includes(c)&&rnd(3));
 m.max=olis.filter(c=>c!=m.eshik&&uz[c]>=4).slice(0,99);m.max=mix(m.max).slice(0,soni).map(c=>({c,d:-1}));
 return m}
const joy=(m,c,s=.76)=>`translate(${c%m.w*100+50-50*s}px,${(c/m.w|0)*100+50-50*s}px) scale(${s})`;
function chiz(m){let p='';const D=DUNYO[m.dun],W=m.w*100,H=m.h*100,g=(c,s,k,sc)=>`<g class="${k}" data-c="${c}" style="transform:${joy(m,c,sc)}">${s}</g>`;
 for(let c=0;c<m.w*m.h;c++){const x=c%m.w*100,y=(c/m.w|0)*100;if(!m.o[c][1])p+=`M${x+100} ${y}v100`;if(!m.o[c][2])p+=`M${x} ${y+100}h100`;if(!x)p+=`M0 ${y}v100`;if(!y)p+=`M${x} 0h100`}
 return`<svg viewBox="-16 -16 ${W+32} ${H+32}" stroke="#1b2350" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="Labirint, ${m.k.length} ta kalit"><rect width="${W}" height="${H}" fill="${D.yer}" stroke="none"/><path fill="${D.yer2}" stroke="none" d="${Array.from({length:m.w*m.h},(_,c)=>(c%m.w+(c/m.w|0))%2?`M${c%m.w*100} ${(c/m.w|0)*100}h100v100h-100z`:'').join('')}"/>${m.bez.map(c=>g(c,D.bez[c%2],'',.8)).join('')}<g fill="none"><path d="${p}" stroke-width="30"/><path d="${p}" stroke="${D.dev}" stroke-width="22"/><path d="${p}" stroke="${D.dev2}" stroke-width="7" stroke-dasharray="${['2 18','40 16 6 16','2 22','14 14','60 14'][m.dun]}" transform="translate(-3 -4)"/></g>${m.tan.map(c=>g(c,TAN,'tan',.34)).join('')}${g(m.sand,SAND,'sand',.62)}<g id="esh" style="transform:${joy(m,m.eshik)}">${ESHIK(0)}</g>${m.k.map(c=>g(c,`<g class="tebr">${KAL}</g>`,'kal',.7)).join('')}<g class="rob" style="transform:${joy(m,m.r)}"><g class="ichi">${ROB()}</g></g>${m.max.map((x,i)=>`<g class="max" data-n="${i}" style="transform:${joy(m,x.c,.72)}"><g class="tebr">${MAX(m.dun)}</g></g>`).join('')}</svg>`}

/* ---------- Effektlar ---------- */
const sokin=matchMedia('(prefers-reduced-motion:reduce)').matches,marka=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
Object.assign(TOV,{tan:()=>{ton(1319,0,.06,'square',.05);ton(1760,.06,.12,'square',.05)},sand:()=>[392,523,659,784,1047].forEach((f,i)=>ton(f,i*.07,.16)),tut:()=>{ton(300,0,.12,'sawtooth',.1);ton(180,.1,.16,'sawtooth',.1);ton(90,.22,.3,'sawtooth',.1)},zarba:()=>{ton(880,0,.08,'square',.06);ton(440,.08,.1,'square',.07);ton(130,.18,.22,'sawtooth',.12)},boss:()=>[110,104,98,130].forEach((f,i)=>ton(f,i*.22,.3,'sawtooth',.1))});
function otil(e,n=14,r=['#ffd21f','#e5264b','#5bb0ff','#6fd06a','#fff']){if(sokin||!e)return;const[x,y]=marka(e);for(let i=0;i<n;i++){const d=document.createElement('i');d.className='zar';d.style.cssText=`left:${x}px;top:${y}px;background:${r[i%r.length]}`;document.body.append(d);const a=Math.random()*6.28,k=50+rnd(110);d.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${Math.cos(a)*k}px,${Math.sin(a)*k-30}px) rotate(200deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*k*1.2}px,${Math.sin(a)*k+90}px) rotate(420deg)`,opacity:0}],{duration:700+rnd(500),easing:'ease-out'}).onfinish=()=>d.remove()}}
function uch(e,matn){if(!e)return;const[x,y]=marka(e),d=document.createElement('b');d.className='uch';d.textContent=matn;d.style.cssText=`left:${x}px;top:${y}px`;document.body.append(d);d.animate([{transform:'translate(-50%,-50%) scale(.6)'},{transform:`translate(-50%,${sokin?'-50%':'-110px'}) scale(1.1)`,opacity:1,offset:.7},{transform:`translate(-50%,${sokin?'-50%':'-130px'})`,opacity:0}],{duration:1000}).onfinish=()=>d.remove()}
const tangaBer=(n,e)=>{V.tanga+=n;if(L)L.yigdi+=n;saqla();uch(e,'+'+n)};
const silkit=e=>{if(!sokin&&e)e.animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-6px)'},{transform:'none'}],{duration:320})};

/* ---------- Sahifalar ---------- */
const och=id=>{for(const i of ['menu','xarita','game','dokon'])$(i).hidden=i!=id;$('end').hidden=true;scrollTo(0,0)};
function menyu(){L=null;och('menu');$('tan1').innerHTML=svg(TAN)+V.tanga;
 $('bos').innerHTML=[1,2,3,4,5,6,7,8,9,10].map(s=>{const n=yutuq(s).filter(Boolean).length;return DARS[s]?`<button data-s="${s}" aria-label="${s}-sinf, ${n} ta bosqich o‘tilgan">${s}<small>${n?n+'/50':'sinf'}</small></button>`:`<button disabled aria-label="${s}-sinf hali tayyor emas">${s}<small>tez orada</small></button>`}).join('')}
function xarita(){L=null;och('xarita');const y=yutuq(sinf),D=DARS[sinf],tik=innerWidth<700,k=tik?5:10,q=50/k,hoz=y.filter(Boolean).length,M=MANBA[sinf],kit=m=>`<a href="${m.url}" target="_blank" rel="noopener">${m.kitob}</a>, ${m.muallif}, ${m.nashr}`;
 $('xarita').classList.toggle('tik',tik);$('xnom').textContent=`${sinf}-sinf labirinti`;$('xson').textContent=`${hoz}/50`;$('tan2').innerHTML=svg(TAN)+V.tanga;
 const T=$('tor');T.style.setProperty('--k',k);T.style.setProperty('--b',tik?'74px':'96px');
 T.innerHTML=Array.from({length:50}).map((_,p)=>{const r=p/k|0,c=p%k,i=r*k+(r%2?k-1-c:c),d=i/10|0,W=DUNYO[d],oldin=r%2?1:3,keyin=r%2?3:1,w=[1,1,1,1];
  if(i%k)w[oldin]=0;if(i%k<k-1)w[keyin]=0;if(i&&i%k==0)w[0]=0;if(i%k==k-1&&r<q-1)w[2]=0;if(i==49)w[2]=0;
  const h=i<hoz?'otdi':i==hoz?'hozir':'yopiq',boss=i%10==9;
  return`<button class="${h}${boss?' bos':''}" data-i="${i}" ${i==hoz?'data-bir':''} style="--yer:${c%2?W.yer:W.yer2};${d==4?'color:#fff;':''}border-color:${d==2?'#7b2f2f':'#1b2350'};border-width:${w.map((v,d)=>v?(d==0&&r==0||d==2&&r==q-1||d==1&&c==k-1||d==3&&c==0?7:3.5):0).map(v=>v+'px').join(' ')}" aria-label="${i+1}-bosqich: ${D[i].nom}${boss?', boss: '+BOSS[d]:''}${h=='yopiq'?', hali yopiq':''}">${h=='hozir'?svg(ROB(),'-4 -16 108 118'):boss?svg(MAX(d,1),'0 0 100 100'):i%10==0?`<em>${W.nom}</em>`:''}<span>${i+1}</span>${h=='otdi'?`<i>${[1,2,3].map(s=>yulduz(s<=y[i])).join('')}</i>`:''}</button>`}).join('');
 $('manba').innerHTML=`Mavzular va ularning tartibi shu ${M.yana?'darsliklardan':'darslikdan'} olingan: ${kit(M)}${M.yana?'; '+kit(M.yana):''}. Savollar shu mavzularga yangidan yozilgan, kitobdan ko‘chirilmagan. Darslikning yangi nashrida darslar raqami biroz farq qilishi mumkin.`;
 if(hoz>=50)$('xson').textContent='Labirintdan chiqding!'}
function dars(i){const d=DARS[sinf][i],w=i/10|0,boss=i%10==9;boss?TOV.boss():TOV.bos();
 tugat(`<div class="dun" style="background:${DUNYO[w].fon};${w==2||w>2?'color:#fff':''}">${svg(MAX(w,boss?1:0),boss?'0 -4 100 106':'0 0 100 100')}<span><small>${w+1}-dunyo: ${DUNYO[w].nom}</small><b>${boss?'Boss: '+BOSS[w]:i%10?'Maxluqdan ehtiyot bo‘l!':'Yangi dunyo!'}</b></span></div><h2>${i+1}-bosqich</h2><p class="joy">${d.nom}. Darslikda: ${d.joy}.</p><p class="dars">${d.qoida}</p><p class="mis">${d.namuna}</p><div class="row"><button class="big" id="bosh">${boss?'Jangga kirish':'Labirintga kirish'}</button><button class="alt" id="yop">Orqaga</button></div>`);
 $('bosh').onclick=()=>boshla(i);$('yop').onclick=()=>L?xarita():yopOyna()}
/* ---------- Kiyim do‘koni ---------- */
let dokondan=menyu;
function dokon(qayt){dokondan=qayt||dokondan;och('dokon');$('tan3').innerHTML=svg(TAN)+V.tanga;$('oyna').innerHTML=svg(ROB(),'-8 -18 116 122');
 $('rast').innerHTML=KIYIM.map((k,i)=>{const bor=V.olgan.includes(k.id),kiy=V.kiygan[k.t]==k.id;return`<button data-k="${i}" class="${kiy?'kiy':''}" aria-pressed="${kiy}">${svg(QAHR({[k.t]:k.id}),'-8 -18 116 122')}<b>${k.nom}</b><small>${kiy?'Kiyilgan':bor?'Kiyish':svg(TAN)+k.n}</small></button>`}).join('')}
const yopOyna=()=>{$('end').hidden=true;$('end').innerHTML=''};
const yurak=()=>{$('yur').innerHTML=`<span class="s1">${[1,2,3].map(n=>YUR(n<=L.yur)).join('')}</span>${L.boss?'':`<span class="s2">${L.kal}/${KSON}${svg(KAL)}</span>`}<span class="s3">${V.tanga}${svg(TAN)}</span>`;$('yur').setAttribute('aria-label',`${L.yur} ta yurak, ${L.boss?'':L.kal+' ta kalit, '}${V.tanga} ta tanga`)};
const xabar=t=>{$('msg').textContent=t};
function boshla(i){const w=i/10|0;och('game');$('game').style.background=DUNYO[w].fon;if(i%10==9)return jang(i);
 $('jang').hidden=true;$('may').hidden=false;const t=[[5,6],[5,7],[6,8],[6,9],[7,10]][w],b=$('may').getBoundingClientRect(),tik=b.height>b.width;
 const m=yasa(tik?t[0]:t[1],tik?t[1]:t[0],w,[1,1,2,2,3][w]);
 L={i,m,yur:3,kal:0,band:0,qator:0,yigdi:0,him:0,bor:new Set()};$('may').innerHTML=chiz(m);yurak();
 xabar(i%10<2?'Sur yoki strelkani bos. 5 ta kalitni yig‘, maxluqdan qoch!':DARS[sinf][i].nom);
 m.max.forEach((x,n)=>setTimeout(yurMax,900+n*300,L,x,n))}
/* ---------- Maxluqlar ---------- */
const himoya=(ms=1800)=>{const S=L;S.him=Date.now()+ms;const r=$('may').querySelector('.rob');r?.classList.add('mil');setTimeout(()=>{if(L==S&&Date.now()>=S.him-20)r?.classList.remove('mil')},ms)};
function yurMax(S,x,n){if(L!=S)return;const m=S.m,w=m.dun,sek=(sinf<3?1.35:1)*[900,780,760,680,640][w];
 if($('end').hidden&&!document.hidden){let y=[0,1,2,3].filter(d=>m.o[x.c][d]&&x.c+YON[d][0]+YON[d][1]*m.w!=0);if(y.length>1)y=y.filter(d=>d!=(x.d+2)%4||x.d<0);
  if(y.length){let d=y[rnd(y.length)];if(w>1&&rnd(2)){const u=masofa(m,m.r);d=y.reduce((a,b)=>u[x.c+YON[b][0]+YON[b][1]*m.w]<u[x.c+YON[a][0]+YON[a][1]*m.w]?b:a)}
   x.d=d;x.c+=YON[d][0]+YON[d][1]*m.w;const e=$('may').querySelector(`.max[data-n="${n}"]`);if(e){e.style.transitionDuration=sek*.8+'ms';e.style.transform=joy(m,x.c,.72)}
   setTimeout(tegdimi,sek*.4,S)}}
 setTimeout(yurMax,sek,S,x,n)}
function tegdimi(S){if(L!=S||!$('end').hidden||Date.now()<S.him||!S.m.max.some(x=>x.c==S.m.r))return false;
 const m=S.m,r=$('may').querySelector('.rob');TOV.tut();S.yur--;S.band=1;S.ushla=(S.ushla||0)+1;otil(r,12,['#1b2350','#fff','#e5264b']);silkit($('may').firstElementChild);yurak();
 setTimeout(()=>{if(L!=S)return;if(!S.yur)return kuydi();m.r=0;r.style.transform=joy(m,0);S.band=0;himoya(2400);xabar('Maxluq ushladi! Boshidan yugur.')},380);return true}

/* ---------- Yurish ---------- */
function yur(d){if(!L||L.boss||L.band||!$('end').hidden)return;const m=L.m,r=$('may').querySelector('.rob');if(!m.o[m.r][d]){TOV.bos();if(!sokin)r.firstElementChild.animate([{transform:'none'},{transform:`translate(${YON[d][0]*14}px,${YON[d][1]*14}px)`},{transform:'none'}],{duration:140});return}
 const S=L;S.band=1;
 const qadam=()=>{if(L!=S)return;m.r+=YON[d][0]+YON[d][1]*m.w;r.style.transform=joy(m,m.r);if(!sokin)r.firstElementChild.animate([{transform:'none'},{transform:'translateY(-12px)'},{transform:'none'}],{duration:110});
  setTimeout(()=>{if(L!=S)return;if(tegdimi(S))return;
   const e=k=>$('may').querySelector(`.${k}[data-c="${m.r}"]`);
   if(m.tan.includes(m.r)){m.tan=m.tan.filter(c=>c!=m.r);const t=e('tan');TOV.tan();tangaBer(1,t);t?.remove();yurak()}
   if(m.sand==m.r){const t=e('sand');m.sand=-1;TOV.sand();otil(t,18);if(S.yur<3){S.yur++;uch(t,'+1 yurak')}else tangaBer(10+rnd(11),t);t?.remove();yurak();xabar('Sandiq topding!')}
   if(m.k.includes(m.r)){S.band=0;return savol()}
   if(m.r==m.eshik){S.band=0;return eshik()}
   const y=[0,1,2,3].filter(k=>m.o[m.r][k]&&k!=(d+2)%4);
   if(y.length==1&&m.r){const n=m.r+YON[y[0]][0]+YON[y[0]][1]*m.w;if(!m.max.some(x=>x.c==n)){d=y[0];return qadam()}}S.band=0},115)};
 qadam()}
function eshik(){if(L.kal<KSON){TOV.yoq();xabar(`Eshik qulf. Yana ${KSON-L.kal} ta kalit kerak.`);return}otdi()}
function otdi(){const S=L,i=S.i,y=yutuq(sinf),yul=Math.min(3,S.yur),w=i/10|0;y[i]=Math.max(y[i]||0,yul);saqla();TOV.yut();
 const st=`<div class="st">${[1,2,3].map(s=>yulduz(s<=yul)).join('')}</div>`,tn=`<p class="yig">${svg(TAN)}<b>+${S.yigdi}</b> tanga yig‘ding</p>`;
 if(i==49){tugat(`${st}<h2>Labirintdan chiqding!</h2><p>${esc(kim(`${sinf}-sinf darsligining 50 ta bosqichini o‘tdi!`,`${sinf}-sinf darsligining 50 ta bosqichini o‘tding!`))}</p>${tn}<div class="row"><button class="big" id="a1">Sinflar</button><button class="alt" id="a2">Xarita</button></div>`);$('a1').onclick=menyu}
 else{tugat(`${st}<h2>${S.boss?`${BOSS[w]} yengildi!`:esc(kim(`${i+1}-bosqichdan o‘tdi!`,`${i+1}-bosqichdan o‘tding!`))}</h2>${tn}<p>${S.boss?`Endi yangi dunyo: ${DUNYO[w+1].nom}!`:`Keyingi mavzu: ${DARS[sinf][i+1].nom}.`}</p><div class="row"><button class="big" id="a1">Keyingi bosqich</button><button class="alt" id="a3">Kiyimlar</button><button class="alt" id="a2">Xarita</button></div>`);$('a1').onclick=()=>dars(i+1);$('a3').onclick=()=>{L=null;dokon(xarita)}}
 $('a2').onclick=xarita;for(let k=0;k<3;k++)setTimeout(()=>otil($('end').querySelector('.st'),24),k*350)}

/* ---------- Boss bilan jang ---------- */
function jang(i){const w=i/10|0,jon=i==49?12:8;L={i,boss:1,jon,bosh:jon,yur:3,qator:0,yigdi:0,bor:new Set()};
 $('may').hidden=true;const J=$('jang');J.hidden=false;J.style.setProperty('--yer',DUNYO[w].yer);
 J.innerHTML=`<div class="maydon"><div class="qah">${svg(ROB(),'-8 -18 116 122')}</div><div class="bosb"><div class="jonb"><i></i></div><div class="bs">${svg(MAX(w,1),'0 -4 100 106')}</div></div></div><div class="sav"></div>`;
 yurak();xabar(`${BOSS[w]} bilan jang! Ketma-ket 3 ta to‘g‘ri javob: super zarba.`);jangSavol()}
function jangSavol(){const S=L,B=DARS[sinf],s=S.i;const J=$('jang'),q=J.querySelector('.qah'),b=J.querySelector('.bs'),jb=J.querySelector('.jonb i');
 sora(J.querySelector('.sav'),B[rnd(2)?s:s-rnd(10)],(togri,izoh)=>{
  if(togri){const z=++S.qator%3?1:2;S.jon=Math.max(0,S.jon-z);tangaBer(5,q);yurak();
   const u=()=>{if(L!=S)return;TOV.zarba();silkit(b);otil(b,z*14);uch(b,z>1?'SUPER ZARBA!':'Zarba!');jb.style.width=S.jon/S.bosh*100+'%'};
   if(sokin)u();else{const o=document.createElement('div');o.className='oq';o.innerHTML=svg(yulduz(1).replace(/<\/?svg[^>]*>/g,''));document.body.append(o);const[x,y]=marka(q),[x2,y2]=marka(b);o.animate([{transform:`translate(${x-24}px,${y-24}px) scale(${z})`},{transform:`translate(${x2-24}px,${y2-24}px) scale(${z}) rotate(540deg)`}],{duration:380,easing:'ease-in'}).onfinish=()=>{o.remove();u()}}
   setTimeout(()=>{if(L!=S)return;if(S.jon)return jangSavol();b.classList.add('yiq');otil(b,40);TOV.sand();tangaBer(40,b);yurak();setTimeout(()=>{if(L==S)otdi()},1000)},1150)}
  else{S.qator=0;S.yur--;yurak();if(!sokin)b.animate([{transform:'none'},{transform:`translate(${marka(q)[0]-marka(b)[0]+70}px,0) scale(1.15)`},{transform:'none'}],{duration:520});setTimeout(()=>{silkit(q);TOV.tut()},sokin?0:240);izoh(()=>S.yur?jangSavol():kuydi())}});
 $('game').scrollTop=0}

/* ---------- Savol ---------- */
const birlik1=s=>s.replace(/(\d) (?=(sm|dm|mm|km|kg|g|m|t|l|ml|soat|minut|so‘m|ta|°|%)[²³]?(?![a-z‘]))/g,'$1\u00a0');
// Savolni el ichiga chizadi. natija(to‘g‘rimi, izoh): izoh(keyin) yechimni ko‘rsatib, tugma bosilishini kutadi
function sora(el,bosqich,natija){const S=L;let s,n=0;do{s=bosqich.savol()}while(S.bor.has(s.q+s.a+(s.f||''))&&++n<60);S.bor.add(s.q+s.a+(s.f||''));
 const v=mix([s.a,...s.w]),uz=v.some(x=>x.replace(/<[^>]+>/g,'').length>17);S.s=s;
 el.innerHTML=`<div class="sq">${birlik1(s.q)}</div>${s.f?`<div class="shak">${s.f}</div>`:''}<div class="var${uz?' uz':''}">${v.map((x,i)=>`<button data-v="${i}">${birlik1(x)}</button>`).join('')}</div><div class="izoh" role="status" hidden></div>`;
 el.querySelector('.var').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const x=v[b.dataset.v],z=el.querySelector('.izoh');
  el.querySelectorAll('.var button').forEach((t,j)=>{t.disabled=true;t.className=v[j]==s.a?'t':t==b?'x':'o'});
  if(x==s.a){TOV.ha();otil(b,10)}else TOV.yoq();
  natija(x==s.a,keyin=>{z.hidden=false;z.innerHTML=`<p>${birlik1(s.h)}</p><div class="row"><button class="big">${S.yur?'Davom etish':'Tushundim'}</button></div>`;const k=z.querySelector('button');k.focus({preventScroll:true});k.scrollIntoView({block:'nearest'});k.onclick=keyin},z)}}
function savol(){const S=L;tugat('<div class="svl"><button></button></div>');const el=$('end').querySelector('.svl');
 sora(el,DARS[sinf][S.i],(togri,izoh,z)=>{
  if(!togri){S.yur--;S.qator=0;yurak();izoh(()=>S.yur?savol():kuydi());return}
  const m=S.m,n=5+2*Math.min(5,S.qator++),k=$('may').querySelector(`.kal[data-c="${m.r}"]`);z.hidden=false;z.innerHTML=`<p><b>${S.qator>1?`Ketma-ket ${S.qator} ta! `:'To‘g‘ri! '}Kalit seniki, +${n} tanga.</b></p>`;S.kal++;m.k=m.k.filter(c=>c!=m.r);tangaBer(n,el.querySelector('.t'));yurak();
  if(S.kal==KSON)$('esh').innerHTML=ESHIK(1);
  xabar(S.kal==KSON?'Eshik ochildi, chiqishga yugur!':`Yana ${KSON-S.kal} ta kalit qoldi.`);
  setTimeout(()=>{if(L!=S)return;yopOyna();otil(k||$('may').querySelector('.rob'),16);k?.remove();himoya();if(S.kal==KSON)otil($('esh'),20)},950)});
 const b=el.querySelector('.var button');b?.focus()}
function kuydi(){const S=L,i=S.i;TOV.kuy();tugat(`<h2>Yuraklar tugadi</h2><p>${S.boss?`${BOSS[i/10|0]} bu safar yengdi. Qoidalarni eslab, yana jang qil!`:'Qoidani yana bir o‘qib, qaytadan urinib ko‘r.'}</p><p class="yig">${svg(TAN)}Yiqqan tangalaring o‘zingda qoldi.</p><div class="row"><button class="big" id="a1">Qaytadan</button><button class="alt" id="a2">Xarita</button></div>`);$('a1').onclick=()=>dars(i);$('a2').onclick=xarita}

/* ---------- Boshqarish ---------- */
document.addEventListener('keydown',e=>{const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(d==null||!L||L.boss||!$('end').hidden)return;e.preventDefault();yur(d)},true);
{let b;const M=$('may');
 M.onpointerdown=e=>{b=[e.clientX,e.clientY]};
 M.onpointerup=e=>{if(!b||!L)return;let x=e.clientX-b[0],y=e.clientY-b[1];b=0;
  if(Math.hypot(x,y)<18){const r=M.querySelector('.rob').getBoundingClientRect();x=e.clientX-r.left-r.width/2;y=e.clientY-r.top-r.height/2;if(Math.hypot(x,y)<r.width/3)return}
  yur(Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?2:0)};
 M.onpointercancel=()=>{b=0}}
$('bos').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sinf=+b.dataset.s;TOV.bos();xarita()}};
$('tor').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;if(b.classList.contains('yopiq')){TOV.yoq();b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);return}dars(+b.dataset.i)};
$('ort').onclick=menyu;$('kiy1').onclick=()=>dokon(menyu);$('kiy2').onclick=()=>dokon(xarita);$('dort').onclick=()=>dokondan();
$('rast').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=KIYIM[b.dataset.k];if(!V.olgan.includes(k.id)){if(V.tanga<k.n){TOV.yoq();silkit(b);$('dmsg').textContent=`Yana ${k.n-V.tanga} ta tanga kerak.`;return}V.tanga-=k.n;V.olgan.push(k.id);V.kiygan[k.t]=k.id;TOV.sand();$('dmsg').textContent=`${k.nom} endi seniki!`}else{V.kiygan[k.t]=V.kiygan[k.t]==k.id?'':k.id;TOV.bos();$('dmsg').textContent=''}saqla();const y=scrollY;dokon();scrollTo(0,y);otil($('oyna'),16);$('rast').querySelector(`[data-k="${b.dataset.k}"]`)?.focus({preventScroll:true})};
$('xar').onclick=xarita;
let en=innerWidth<700;addEventListener('resize',()=>{if(en!=(en=innerWidth<700)&&!$('xarita').hidden&&$('end').hidden)xarita()});
$('rasm').innerHTML=chiz(yasa(5,6,rnd(5),1));$('rasm').querySelector('#esh').removeAttribute('id');
ismMaydoni();menyu();
