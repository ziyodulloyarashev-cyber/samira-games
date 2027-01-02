// Yuz va bo'yoqlarni chizish. Dunyo o'lchami: yuz markazi x=300, peshona 118, iyak 612.
// Bo'yoq qatlamlari YOPIQ ko'z holatida chiziladi; ko'z ochilganda qovoq qismi yuqoriga yig'iladi (qovoq()).
const X0=110,Y0=95,EN=380,BO=535,R=2.5;
const TERI=[['#fbdcc8','#eeb299','#e08d7c'],['#f4cba8','#e0a27c','#cf7c66'],['#e3b088','#c98a60','#b96a53'],['#bf8558','#9c6239','#9a4f3c'],['#8a5636','#683b22','#7a3a2f']];
const SOCH=['#2a1c1a','#4f2d1e','#8a5230','#c98f4a','#a33a22','#6d4bb0'],ROMOL=['#e8442f','#1f7a63','#f2b632','#3c62c9','#e98bb0','#f6efe2'],KOZ=['#5b3419','#8a6a2c','#3f8059','#3f7fb8','#6b7480'];
const K=[{x:216,s:-1},{x:384,s:1}],EH=53;
const mx=(a,b)=>Math.max(a,b),mn=(a,b)=>Math.min(a,b),lr=(a,b,t)=>a+(b-a)*t;
const asos=u=>349-5*u,yU=u=>asos(u)-29*Math.pow(mx(0,1-Math.pow(Math.abs(u),2.3)),.8),yL=u=>asos(u)+15*mx(0,1-u*u),yC=u=>asos(u)-42*Math.pow(mx(0,1-Math.pow(Math.abs(u)/1.13,2.2)),.62);
const chet=(u,o)=>lr(yL(u),yU(u),o);
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const yuzYol=new Path2D('M300 118C410 118 463 200 463 300C463 372 453 432 426 490C399 548 346 612 300 612C254 612 201 548 174 490C147 432 137 372 137 300C137 200 190 118 300 118Z');
const LABU='M234 494C258 489 276 481 289 482C295 483 297 486 300 488C303 486 305 483 311 482C324 481 342 489 366 494',LABM='C342 508 320 510 300 512C280 510 258 508 234 494';
const labYol=new Path2D(LABU+'C350 534 326 549 300 549C274 549 250 534 234 494Z'),labUst=new Path2D(LABU+LABM+'Z');
// kipriklar va qoshlar
const KIP=[];for(const k of[0,1]){for(let i=0;i<14;i++){const u=-.72+i*.13;KIP.push({k,u,ust:1,b:7+4*i/13,q:13+6*Math.sin(i/13*2.6),e:u*.75+.18})}for(let i=0;i<9;i++){const u=-.45+i*.155;KIP.push({k,u,ust:0,b:3.5,q:8,e:u*.7+.1})}}
const QOSH=[],qy=t=>291-25*Math.sin(t*1.9+.15)+t*t*13;{const r=rnd(7);for(const k of[0,1])for(let i=0;i<60;i++){const t=(i+.5)/60,e=t<.5?10:lr(10,1,(t-.5)/.5);QOSH.push({k,t,x:K[k].x+K[k].s*(-50+t*118),y:qy(t)+(r()-.5)*e,a:lr(.95,-.38,mn(1,t*1.15))+(r()-.5)*.12,l:lr(14,13,t)})}}
const kipJoy=(q,o)=>{const z=K[q.k];return[z.x+z.s*q.u*EH,q.ust?chet(q.u,o):yL(q.u)]};
function yangiHolat(){const c=()=>{const q=document.createElement('canvas');q.width=EN*R;q.height=BO*R;const g=q.getContext('2d');g.setTransform(R,0,0,R,-X0*R,-Y0*R);return g};
 return{teri:c(),lab:c(),qalam:c(),yalt:c(),kip:KIP.map(()=>[0,0]),qosh:QOSH.map(()=>[.12,-1]),tosh:[],chaq:[],gloss:0}}
function tozala(H){for(const q of['teri','lab','qalam','yalt'])H[q].clearRect(X0,Y0,EN,BO);H.kip.forEach(q=>{q[0]=0;q[1]=0});H.qosh.forEach(q=>{q[0]=.12;q[1]=-1});H.tosh.length=H.chaq.length=0;H.gloss=0}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),ra=(h,a)=>`rgba(${rgb(h)},${a})`,och=(h,t)=>{const k=t<0?0:255;t=Math.abs(t);return'#'+rgb(h).map(v=>Math.round(lr(v,k,t)).toString(16).padStart(2,0)).join('')};
// yumshoq mo'yqalam izi (keshlangan)
const iz0={};function iz(c,yum){const k=c+yum;if(iz0[k])return iz0[k];const q=document.createElement('canvas');q.width=q.height=96;const g=q.getContext('2d'),d=g.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,ra(c,1));d.addColorStop(yum?.25:.72,ra(c,yum?.72:1));if(yum)d.addColorStop(.6,ra(c,.25));d.addColorStop(1,ra(c,0));g.fillStyle=d;g.fillRect(0,0,96,96);return iz0[k]=q}
// bir bo'lak: p[i-1] dan p[i] gacha. op={a:asbob,c:rang,r:radius,p:[x,y,x,y..],n:urug',m:mat/yaltiroq}
function bolak(H,op,i){const p=op.p,x1=p[2*i],y1=p[2*i+1],x0=i?p[2*i-2]:x1,y0=i?p[2*i-1]:y1,L=Math.hypot(x1-x0,y1-y0),r=op.r,a=op.a;
 const sh=(q,f)=>{const n=mx(1,Math.ceil(L/q));for(let j=i?1:0;j<=(i?n:0);j++)f(lr(x0,x1,j/n),lr(y0,y1,j/n))};
 if(a==='lab'||a==='soya'||a==='yonoq'||a==='qalam'||a==='art'){
  if(a==='art'){for(const q of['teri','lab','qalam','yalt']){const g=H[q];g.save();g.globalCompositeOperation='destination-out';sh(r*.3,(x,y)=>g.drawImage(iz('#000000',0),x-r,y-r,2*r,2*r));g.restore()}
   sh(r*.5,(x,y)=>{H.tosh.forEach(t=>{if(!t.y0&&Math.hypot(t.x-x,t.y-y)<r*.8)t.yoq=1});H.chaq=H.chaq.filter(q=>Math.hypot(q[0]-x,q[1]-y)>r*.8);
    H.kip.forEach((q,j)=>{const[a,b]=kipJoy(KIP[j],0);if(Math.hypot(a-x,b-y)<r+4)q[0]=mx(0,q[0]-.3)});H.qosh.forEach((q,j)=>{const b=QOSH[j];if(Math.hypot(b.x-x,b.y-y)<r)q[0]=mx(.12,q[0]-.3),q[0]<=.12&&(q[1]=-1)});if(Math.hypot(x-300,(y-516)*1.6)<62)H.gloss=mx(0,H.gloss-.06)});return}
  const g=a==='lab'?H.lab:a==='qalam'?H.qalam:H.teri;g.save();if(a==='lab')g.clip(labYol);else{g.clip(yuzYol);if(a!=='qalam'){const q=new Path2D;q.rect(X0,Y0,EN,BO);q.addPath(labYol);g.clip(q,'evenodd')}}
  g.globalAlpha={lab:.5,soya:.13,yonoq:.028,qalam:.9}[a];const s=iz(op.c,a==='soya'||a==='yonoq'?1:0);sh(mx(1,r*(a==='qalam'?.2:.22)),(x,y)=>g.drawImage(s,x-r,y-r,2*r,2*r));g.restore();if(a==='lab')H.gloss=op.m?mn(1,H.gloss+.04):mx(0,H.gloss-.04);return}
 if(a==='yalt'){const g=H.yalt,q=rnd(op.n*977+i*31);g.save();g.clip(yuzYol);const n=Math.ceil((2+L*.5)*r/16);for(let j=0;j<n;j++){const t=q(),b=q()*6.283,d=Math.sqrt(q())*r*(.5+q()*.6),x=lr(x0,x1,t)+Math.cos(b)*d,y=lr(y0,y1,t)+Math.sin(b)*d,z=.5+q()*1.15;g.globalAlpha=.55+q()*.45;g.fillStyle=q()<.3?'#ffffff':q()<.5?och(op.c,.35):op.c;g.beginPath();if(q()<.35){g.moveTo(x,y-z*1.5);g.lineTo(x+z,y);g.lineTo(x,y+z*1.5);g.lineTo(x-z,y)}else g.arc(x,y,z,0,7);g.fill();if(q()<.06&&H.chaq.length<400)H.chaq.push([x,y,q()*6.28,z])}g.restore();return}
 if(a==='kiprik')sh(4,(x,y)=>H.kip.forEach((q,j)=>{const[u,v]=kipJoy(KIP[j],1),d=Math.hypot(u-x,(v-(KIP[j].ust?9:-5)-y)*.8);if(d<r){q[0]=mn(1,q[0]+.07*(1.3-d/r));q[1]=op.c}}));
 if(a==='qosh')sh(4,(x,y)=>H.qosh.forEach((q,j)=>{const b=QOSH[j],d=Math.hypot(b.x-x,b.y-y);if(d<r){q[0]=mn(1,q[0]+.12*(1.2-d/r));q[1]=op.c}}));
 if(a==='tosh'&&!i)H.tosh.push({x:x1,y:y1,t:op.t,c:op.c,r,b:op.b||0});
 if(a==='mv'){const t=H.tosh[op.i];if(t){t.x=x1;t.y=y1}}}
const qayta=(H,ops)=>{tozala(H);for(const o of ops)for(let i=0;i<o.p.length/2;i++)bolak(H,o,i)};
// bezak toshlar
const yulduz=(g,n,a,b)=>{g.beginPath();for(let i=0;i<2*n;i++){const r=i%2?b:a,t=i*Math.PI/n-Math.PI/2;g[i?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}g.closePath()};
function toshChiz(g,t,c,r){g.save();g.scale(r/10,r/10);g.lineJoin='round';const q=och(c,-.3),o=och(c,.55);g.shadowColor='rgba(60,10,10,.35)';g.shadowBlur=3;g.shadowOffsetY=1.5;g.fillStyle=c;
 const fas=()=>{g.shadowColor='transparent';g.fillStyle=o;g.beginPath();g.moveTo(-5,-1);g.lineTo(-2.5,-5.5);g.lineTo(2.5,-5.5);g.lineTo(0,-1);g.fill();g.fillStyle=q;g.globalAlpha=.55;g.beginPath();g.moveTo(5,0);g.lineTo(3,5.5);g.lineTo(-3,5.5);g.lineTo(0,0);g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.beginPath();g.arc(-3.3,-3.6,1.5,0,7);g.fill()};
 if(t===0){yulduz(g,8,10,9.2);g.fill();fas()}
 if(t===1){const d=g.createRadialGradient(-3,-4,0,0,0,10);d.addColorStop(0,'#fff');d.addColorStop(.35,och(c,.6));d.addColorStop(1,c);g.fillStyle=d;g.beginPath();g.arc(0,0,9,0,7);g.fill()}
 if(t===2){g.beginPath();g.moveTo(0,-13);g.bezierCurveTo(4,-5,9,0,9,5);g.bezierCurveTo(9,14,-9,14,-9,5);g.bezierCurveTo(-9,0,-4,-5,0,-13);g.fill();g.translate(0,4);fas()}
 if(t===3){g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-18,-3,-9,-14,0,-6);g.bezierCurveTo(9,-14,18,-3,0,10);g.fill();g.shadowColor='transparent';g.fillStyle='#fff';g.globalAlpha=.85;g.beginPath();g.ellipse(-5,-5,2.6,1.6,-.7,0,7);g.fill()}
 if(t===4){yulduz(g,5,12,5.4);g.fill();g.shadowColor='transparent';g.fillStyle=o;yulduz(g,5,6,2.6);g.fill()}
 if(t===5){for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);g.beginPath();g.ellipse(0,-7,4.9,6.2,0,0,7);g.fill();g.shadowColor='transparent';g.fillStyle=o;g.beginPath();g.ellipse(0,-6,1.6,3.6,0,0,7);g.fill();g.restore();g.fillStyle=c}g.shadowColor='transparent';g.fillStyle=c==='#f6c945'?'#e8442f':'#f6c945';g.beginPath();g.arc(0,0,3.2,0,7);g.fill()}
 if(t===6){for(const s of[-1,1]){g.save();g.scale(s,1);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(3,-15,20,-15,16,-3);g.bezierCurveTo(14,2,6,2,0,1);g.bezierCurveTo(9,1,14,8,9,12);g.bezierCurveTo(4,14,1,7,0,2);g.fill();g.shadowColor='transparent';g.fillStyle=o;g.beginPath();g.ellipse(10.5,-6,3.4,2.4,-.5,0,7);g.ellipse(7,7,2,1.5,.6,0,7);g.fill();g.restore()}g.strokeStyle='#2c1a1a';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(0,-5);g.lineTo(0,8);g.moveTo(0,-5);g.lineTo(-3,-10);g.moveTo(0,-5);g.lineTo(3,-10);g.stroke()}
 g.restore()}
// ochiq ko'zda qovoqdagi nuqta qayerga ko'chadi
function kochir(x,y,oc){for(const k of[0,1]){const u=(x-K[k].x)*K[k].s/EH;if(Math.abs(u)<1){const a=yC(u),b=yL(u);if(y>a&&y<b)return lr(a,chet(u,oc[k]),(y-a)/(b-a))}}return y}
const P=s=>new Path2D(s);
const TAN=P('M252 540L348 540C346 620 352 660 384 678C450 700 520 716 560 760C590 800 600 900 600 1000L0 1000C0 900 10 800 40 760C80 716 150 700 216 678C248 660 254 620 252 540Z'),KOY=P('M150 699C190 770 410 770 450 699C512 714 556 740 584 800C604 870 604 950 604 1010L-4 1010C-4 950 -4 870 16 800C44 740 88 714 150 699Z');
const ORQA=[P('M300 52C440 46 520 150 512 300C506 410 560 470 548 590C540 690 500 760 440 800L160 800C100 760 60 690 52 590C40 470 94 410 88 300C80 150 160 46 300 52Z'),null,null,null];
const OLD0='M322 92C236 92 172 158 160 262C154 322 152 376 128 436C104 372 92 268 112 200C140 98 232 58 322 64Z',OLD1='M322 92C396 102 436 168 444 262C449 322 450 376 472 436C497 372 508 268 490 200C466 106 400 62 322 64Z';
const TIG='M300 62C424 58 494 150 486 300C485 342 480 372 470 394C466 330 458 252 424 204C386 158 340 148 300 148C260 148 214 158 176 204C142 252 134 330 130 394C120 372 115 342 114 300C106 150 176 58 300 62Z';
function tolalar(g,yo,c){g.save();g.lineCap='round';yo.forEach(([s,w,t])=>{g.strokeStyle=och(c,t);g.lineWidth=w;g.stroke(P(s))});g.restore()}
function orqaSoch(g,q){const c=q.soch===2?ROMOL[q.rr]:SOCH[q.sr],g1=g.createLinearGradient(0,40,0,800);g1.addColorStop(0,och(c,-.1));g1.addColorStop(1,och(c,-.28));g.fillStyle=g1;
 if(q.soch===0){g.fill(ORQA[0]);tolalar(g,[['M100 420C84 520 110 620 150 760',5,.06],['M74 560C86 650 120 710 190 790',4,.1],['M500 420C516 520 490 620 450 760',5,.06],['M526 560C514 650 480 710 410 790',4,.1]],c)}
 if(q.soch===1){g.save();g.beginPath();g.ellipse(300,30,92,76,0,0,7);g.fill();g.restore();tolalar(g,[['M222 40C240 -20 330 -40 372 8',6,.16],['M236 66C270 -6 350 0 378 44',5,.1],['M262 84C300 30 350 40 366 70',5,.14]],c)}
 if(q.soch===2){g.fillStyle=och(c,-.22);g.fill(P('M300 40C450 36 520 150 512 320C508 430 500 560 470 660L130 660C100 560 92 430 88 320C80 150 150 36 300 40Z'))}
 if(q.soch===3)g.fill(P('M300 62C424 58 494 150 488 300C488 380 500 420 504 470C470 500 440 470 420 430L180 430C160 470 130 500 96 470C100 420 112 380 112 300C106 150 176 58 300 62Z'))}
function kokil(g,c,s){const J=i=>[300+s*(184+14*Math.sin(i*.34)),452+i*29];for(let i=0;i<11;i++){const[x,y]=J(i),w=30-i*.9;for(const t of[-1,1]){g.save();g.translate(x+t*w*.36,y+(t>0?14:0));g.rotate(t*.62);g.fillStyle=och(c,t>0?-.06:.04);g.beginPath();g.ellipse(0,0,w*.56,22,0,0,7);g.fill();g.strokeStyle=och(c,-.35);g.lineWidth=2;g.stroke();g.strokeStyle=och(c,.2);g.lineWidth=2.5;g.beginPath();g.arc(-t*2,0,10,-1.1,1.1);g.stroke();g.restore()}}const[x,y]=J(11.2);g.fillStyle='#e8442f';g.beginPath();g.ellipse(x,y,17,9,0,0,7);g.fill();g.fillStyle=och(c,-.06);g.beginPath();g.moveTo(x-12,y+6);g.quadraticCurveTo(x-22,y+40,x,y+62);g.quadraticCurveTo(x+20,y+40,x+12,y+6);g.fill()}
function oldSoch(g,q){const c=q.soch===2?ROMOL[q.rr]:SOCH[q.sr],d=g.createLinearGradient(0,60,0,430);d.addColorStop(0,och(c,.1));d.addColorStop(.4,c);d.addColorStop(1,och(c,-.12));g.fillStyle=d;
 if(q.soch===0){g.fill(P(OLD0));g.fill(P(OLD1));tolalar(g,[['M312 76C226 82 156 148 140 260C134 314 134 350 127 400',5,.24],['M316 84C244 94 178 158 166 240',3,-.3],['M296 70C200 84 130 150 120 250',3,-.25],['M330 76C408 86 456 156 464 260C468 314 466 350 472 400',5,.2],['M330 86C392 98 432 160 438 236',3,-.3],['M350 72C430 90 476 160 482 250',3,-.25]],c)}
 if(q.soch===1||q.soch===3){g.fill(P(TIG));tolalar(g,(q.soch===1?[['M290 66C200 80 138 160 128 320',4,.2],['M296 78C230 92 170 150 148 250',4,-.25],['M310 66C400 80 462 160 472 320',4,.2],['M304 78C370 92 430 150 452 250',4,-.25],['M300 66L300 146',3,-.2],['M270 70C256 96 240 120 226 160',3,.14],['M330 70C344 96 360 120 374 160',3,.14]]:[['M298 64L298 147',4,-.45],['M290 70C220 90 150 170 130 330',4,.2],['M286 100C220 120 166 180 148 262',4,-.25],['M308 70C380 90 450 170 470 330',4,.2],['M312 100C380 120 434 180 452 262',4,-.25]]),c);if(q.soch===3){kokil(g,c,-1);kokil(g,c,1)}}
 if(q.soch===2){const k=new Path2D('M300 30C460 26 532 160 524 330C520 470 510 560 530 660C470 760 400 800 300 812C200 800 130 760 70 660C90 560 80 470 76 330C68 160 140 26 300 30Z');k.addPath(P('M300 136C396 136 448 212 448 306C448 420 414 500 388 548C360 590 330 614 300 614C270 614 240 590 212 548C186 500 152 420 152 306C152 212 204 136 300 136Z'));g.fill(k,'evenodd');tolalar(g,[['M300 128C400 126 458 204 458 306C458 424 424 506 396 554C366 600 334 624 300 624C266 624 234 600 204 554C176 506 142 424 142 306C142 204 200 126 300 128Z',5,.22],['M120 300C110 440 160 600 300 690',4,-.18],['M100 420C104 560 180 690 320 760',4,-.16],['M484 340C484 470 440 600 330 672',4,-.18],['M502 480C490 600 420 690 340 730',4,-.14],['M150 130C190 70 250 52 310 52',5,.18]],c)}}
// butun sahna. C={s,x,y,w,h}: kattalik, markaz. O={oc:[1,1], nx,ny nigoh, asl:bo'yoqsiz, vaqt}
const vaq=document.createElement('canvas'),vg=vaq.getContext('2d');
function chiz(g,C,H,q,O){const{s,w,h}=C,T=(c=g)=>c.setTransform(s,0,0,s,w/2-C.x*s,h/2-C.y*s),[t1,t2,t3]=TERI[q.teri],tt=q.soch===2?ROMOL[q.rr]:SOCH[q.sr],bo=!O.asl;T();g.lineCap=g.lineJoin='round';
 orqaSoch(g,q);g.fillStyle=t1;g.fill(TAN);
 {const d=g.createLinearGradient(0,575,0,690);d.addColorStop(0,ra(t2,.95));d.addColorStop(1,ra(t2,0));g.save();g.clip(TAN);g.fillStyle=d;g.beginPath();g.ellipse(300,590,120,96,0,0,7);g.fill();g.restore()}
 g.strokeStyle=ra(t2,.8);g.lineWidth=3;g.stroke(P('M232 716C256 728 276 732 290 742M368 716C344 728 324 732 310 742'));
 g.fillStyle='#1f7a63';g.fill(KOY);g.strokeStyle='#f2b632';g.lineWidth=7;g.stroke(P('M150 703C190 774 410 774 450 703'));g.fillStyle='#fff6e6';for(let i=0;i<=14;i++){const a=i/14,x=(1-a)**3*150+3*(1-a)**2*a*190+3*(1-a)*a*a*410+a**3*450,y=(1-a)**3*703+3*(1-a)**2*a*774+3*(1-a)*a*a*774+a**3*703;g.beginPath();g.arc(x,y+15,4,0,7);g.fill()}
 if(q.soch!==2){for(const e of[-1,1]){g.fillStyle=och(t1,-.04);g.beginPath();g.ellipse(300+e*164,368,21,42,-e*.12,0,7);g.fill();g.strokeStyle=ra(t2,.9);g.lineWidth=3;g.beginPath();g.arc(300+e*167,362,13,e>0?-1.9:-1.2,e>0?1.6:4.9,false);if(e>0)g.stroke();}}
 // yuz
 g.fillStyle=t1;g.fill(yuzYol);g.save();g.clip(yuzYol);
 const nur=(x,y,r,c,a)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,ra(c,a));d.addColorStop(1,ra(c,0));g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r)};
 for(const e of[-1,1]){nur(300+e*182,430,110,t2,.5);nur(300+e*108,440,62,t3,.16);nur(300+e*84,318,46,t2,.16)}nur(300,640,90,t2,.55);nur(300,205,110,'#ffffff',.16);nur(300,395,46,'#ffffff',.14);nur(300,575,40,'#ffffff',.12);
 if(q.soch!==2){g.save();g.filter='none';nur(300,110,70,t2,.4);g.restore()}
 if(bo)g.drawImage(H.teri.canvas,X0,Y0,EN,BO);
 // burun
 g.strokeStyle=ra(t2,.95);g.lineWidth=3.5;g.stroke(P('M284 424C281 431 283 437 289 437M316 424C319 431 317 437 311 437M291 439C296 444 304 444 309 439'));g.strokeStyle=ra(t2,.2);g.lineWidth=5;g.stroke(P('M279 330C284 360 284 385 280 412'));nur(301,414,17,'#ffffff',.5);
 // lab
 const lc=och(t3,.06);g.fillStyle=lc;g.fill(labYol);if(bo)g.drawImage(H.lab.canvas,X0,Y0,EN,BO);g.save();g.clip(labYol);g.fillStyle='rgba(60,0,10,.16)';g.fill(labUst);{const d=g.createLinearGradient(0,536,0,554);d.addColorStop(0,'rgba(60,0,10,0)');d.addColorStop(1,'rgba(60,0,10,.2)');g.fillStyle=d;g.fillRect(230,530,140,26)}
 const gl=bo?H.gloss:0;g.fillStyle=`rgba(255,255,255,${.16+.6*gl})`;g.beginPath();g.ellipse(287,527,26,4+2*gl,-.02,0,7);g.fill();g.beginPath();g.ellipse(327,523,6,3+gl,-.3,0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.1+.45*gl})`;g.beginPath();g.ellipse(278,491,10,2.4,-.5,0,7);g.ellipse(322,491,10,2.4,.5,0,7);g.fill();g.restore();
 g.strokeStyle='rgba(90,20,25,.72)';g.lineWidth=2.6;g.stroke(P('M229 489C231 493 233 494 236 495C259 508 280 510 300 512C320 510 341 508 364 495C367 494 369 493 371 489'));g.strokeStyle=ra(t2,.7);g.lineWidth=3;g.stroke(P('M284 566C294 570 306 570 316 566'));
 if(bo){g.drawImage(H.qalam.canvas,X0,Y0,EN,BO);g.drawImage(H.yalt.canvas,X0,Y0,EN,BO)}g.restore();
 // qosh
 const qc=SOCH[q.soch===2?0:q.sr===5?0:q.sr];QOSH.forEach((b,i)=>{const[a,c]=bo?H.qosh[i]:[.12,-1],e=K[b.k].s;g.strokeStyle=ra(c===-1?qc:c,.38+.57*a);g.lineWidth=1.5+1.9*a;g.beginPath();g.moveTo(b.x,b.y+3);g.quadraticCurveTo(b.x+e*b.l*.3,b.y-b.l*Math.sin(b.a)*.8,b.x+e*b.l*Math.cos(b.a),b.y+3-b.l*Math.sin(b.a));g.stroke()});
 // ko'zlar
 for(const k of[0,1]){const z=K[k],o=O.oc[k],N=54;
  if(o>.01){const px=(x)=>w/2+(x-C.x)*s,py=y=>h/2+(y-C.y)*s,ax=Math.floor(px(z.x-EH)),ay=Math.floor(py(296)),W=Math.ceil(2*EH*s)+2,HH=Math.ceil(76*s);
   if(ax<w&&ay<h&&ax+W>0&&ay+HH>0){if(vaq.width<W||vaq.height<HH){vaq.width=mx(vaq.width,W);vaq.height=mx(vaq.height,HH)}vg.setTransform(1,0,0,1,0,0);vg.globalCompositeOperation='copy';vg.drawImage(g.canvas,-ax,-ay);vg.globalCompositeOperation='source-over';
    g.save();g.setTransform(1,0,0,1,0,0);const n=Math.ceil(W/2);for(let i=0;i<n;i++){const X=ax+i*2,u=((X+1-w/2)/s+C.x-z.x)*z.s/EH;if(Math.abs(u)>=1)continue;const a=py(yC(u)),b=py(yL(u)),d=py(chet(u,o))+1;if(b-a<1||d<=a)continue;g.drawImage(vaq,X-ax,a-ay,2,b-a,X,a,2,d-a)}g.restore()}
   const yo=new Path2D;for(let i=0;i<=N;i++){const u=-1+2*i/N;yo[i?'lineTo':'moveTo'](z.x+z.s*u*EH,chet(u,o))}for(let i=N;i>=0;i--){const u=-1+2*i/N;yo.lineTo(z.x+z.s*u*EH,yL(u))}yo.closePath();
   g.save();g.clip(yo);g.fillStyle='#fffaf5';g.fillRect(z.x-60,300,120,80);const ix=z.x+O.nx*13,iy=341+O.ny*6,ic=KOZ[q.koz],d=g.createRadialGradient(ix,iy+6,3,ix,iy,23);d.addColorStop(0,och(ic,.4));d.addColorStop(.6,ic);d.addColorStop(1,och(ic,-.55));g.fillStyle='#e9a79a';g.beginPath();g.arc(z.x-z.s*52,353,8,0,7);g.fill();g.fillStyle=d;g.beginPath();g.arc(ix,iy,23,0,7);g.fill();g.fillStyle='#170d0c';g.beginPath();g.arc(ix,iy,10.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ix-8,iy-8,5.6,0,7);g.fill();g.globalAlpha=.75;g.beginPath();g.arc(ix+8,iy+8,2.8,0,7);g.fill();g.globalAlpha=1;
   g.beginPath();for(let i=0;i<=N;i++){const u=-1+2*i/N;g[i?'lineTo':'moveTo'](z.x+z.s*u*EH,chet(u,o)+4)}g.strokeStyle='rgba(50,20,20,.25)';g.lineWidth=9;g.stroke();g.restore()}
  const yoy=(f,a,b)=>{g.beginPath();for(let i=0;i<=30;i++){const u=lr(a,b,i/30);g[i?'lineTo':'moveTo'](z.x+z.s*u*EH,f(u))}g.stroke()};
  g.strokeStyle=ra(t2,.85*o+.15);g.lineWidth=2.4;yoy(yC,-.8,.98);g.strokeStyle=ra(t2,.8);g.lineWidth=2;yoy(yL,-.8,.9);g.strokeStyle='#33201d';g.lineWidth=3.4;yoy(u=>chet(u,o),-.97,1)}
 KIP.forEach((b,i)=>{const[a,c]=bo?H.kip[i]:[0,0],z=K[b.k],o=b.ust?O.oc[b.k]:0,[x,y]=kipJoy(b,o),L=b.b+a*b.q,dy=b.ust?lr(1,-1,o):1,dx=Math.sin(b.e)*z.s*L*(b.ust?1:.8),vy=dy*Math.cos(b.e)*L;g.strokeStyle=c||'#33201d';g.lineWidth=(b.ust?1.7:1.1)+a*(b.ust?1.5:.8);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.25,y+vy*.65,x+dx,y+vy);g.stroke()});
 if(bo)H.tosh.forEach((t,i)=>{if(t.yoq)return;g.save();g.translate(t.x,kochir(t.x,t.y,O.oc));g.rotate(t.b);toshChiz(g,t.t,t.c,t.r*(O.ush===i?1.25:1));g.restore()});
 oldSoch(g,q);if(q.soch===1||q.soch===3)for(const e of[-1,1]){g.fillStyle='#f2b632';g.beginPath();g.arc(300+e*170,414,5,0,7);g.fill();g.fillStyle='#fff6e6';g.beginPath();g.arc(300+e*170,428,9,0,7);g.fill()}
 if(bo&&O.v!==undefined)for(let i=0;i<H.chaq.length;i+=mx(1,Math.floor(H.chaq.length/60))){const[x,y,f,z]=H.chaq[i],a=Math.sin(O.v*.0021+f*3);if(a<.55)continue;const r=(a-.5)*(9+z*5);g.save();g.translate(x,kochir(x,y,O.oc));g.fillStyle='rgba(255,255,255,.95)';yulduz(g,4,r,r*.16);g.fill();g.restore()}
}
