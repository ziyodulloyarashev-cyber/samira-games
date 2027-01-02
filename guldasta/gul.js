// Guldasta: gullar, qog'oz, lenta rasmi (canvas) va havola kodi
const cheg=(n,a,b)=>Math.max(a,Math.min(b,n)),PI=Math.PI;
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const och_=(c,t=.4)=>mix(c,'#ffffff',t),toq=(c,t=.3)=>mix(c,'#3d0a35',t);
// [id, nomi, ma'nosi, ranglari, radius, band rangi, band qalinligi]   TARTIBNI O'ZGARTIRMA: havolada raqami turadi, faqat oxiriga qo'sh
const Y='#4f9148',GUL=[
['atir','Atirgul','mehr va muhabbat',['#e2264d','#ff7fa3','#fff1ea','#ffc24a','#ff8a5c','#b77be0'],50,Y,6],
['pion','Pion','omad va baxt',['#ff9dbd','#ffe3ea','#e0417f','#ffb48f'],56,Y,6],
['lola','Lola','bahor quvonchi',['#f0383f','#ffc928','#ff86ad','#fdf3ee','#9b57c9'],42,'#6aa84f',6],
['moy','Moychechak','samimiylik',['#ffffff','#ffd6e4'],38,Y,4],
['kun','Kungaboqar','yorqin kayfiyat',['#ffbf1f','#ff9430'],58,Y,7],
['xri','Xrizantema','uzoq do‘stlik',['#ffd84d','#ff8fb3','#fff6ee','#c98be6','#ef7a35'],50,Y,5],
['gor','Gortenziya','minnatdorlik',['#8fb4f5','#f7a3c4','#c7a2ee','#eaf4d8'],60,Y,6],
['chi','Chinnigul','hayrat',['#ff5d7d','#ffffff','#ffb8cc','#c22747'],44,'#7ba98a',5],
['lil','Liliya','pok ko‘ngil',['#ffffff','#ff94b6','#ffb347'],60,Y,5],
['qiz','Lolaqizg‘aldoq','shirin orzu',['#ee3326','#ff7d4d'],48,'#6c9a4a',3.5],
['boy','Boychechak','umid',['#ffffff'],40,'#6aa84f',3.5],
['ori','O‘rik guli','yangi boshlanish',['#ffd9e3','#ffffff'],60,'#7a5238',5],
['nas','Nastarin','ilk do‘stlik',['#b48be8','#fbf7ff','#d873b8'],58,'#6b7f45',5],
['lav','Lavanda','xotirjamlik',['#8c6fe0'],56,'#7c9c76',3],
['gip','Gipsofila','beg‘ubor tuyg‘u',['#ffffff','#ffc9db','#b9dcff'],56,'#7fa37a',3],
['pax','Paxta','oq niyat',['#ffffff'],56,'#8a6242',5],
['bug','Bug‘doy','baraka',['#e5b451'],56,'#d0a449',3],
['evk','Evkalipt','sog‘liq',['#8fb9a4'],62,'#7f9a80',3.5],
['qir','Qirqquloq','chin dildan',['#4f9a4b'],62,'#3f7f3c',3.5]];
const BEZ=[['kap','Kapalak',30],['xon','Xonqizi',18],['ari','Asalari',22],['yur','Yurak',22],['yul','Yulduz',22],['mar','Marvarid',14],['ayi','Ayiqcha',34],['quy','Quyoncha',34]];
// nomi, asosiy, ichi, naqsh
const QOG=[null,['Kraft','#c99c6b','#dfbd94','tola'],['Pushti','#ffb3c8','#ffdde6',''],['Oq','#fbf8f4','#ffffff',''],['Atlas','#d21f5d','#ffe08a','atlas'],['Nuqtali','#ff6f91','#ffc2d0','nuqta'],['Katakli','#8fc1ee','#dcedfb','katak'],['Yalpiz','#a7dcc4','#d9f2e6',''],['Lavanda','#c5a8f0','#e6d9fb',''],['Yurakli','#fff0c9','#ffffff','yurak'],['Qora','#2b2733','#4b4458','']];
const LEN=[['#e2264d','Qizil'],['#ff8fb0','Pushti'],['#ffffff','Oq'],['#e7b93e','Tilla'],['#ff8a3c','Apelsin'],['#3f9a63','Yashil'],['#7cc9e8','Havorang'],['#2b4fb5','Ko‘k'],['#8d5ad0','Binafsha'],['#2b2733','Qora']];
const STOL=[['Yalpiz','#bfe0d0','#aed5c3'],['Pushti','#ffd3dc','#fbc3ce'],['Osmon','#c4dff5','#b2d3ef'],['Sariq','#ffe69a','#fbdb80'],['Tun','#2a3560','#333f6d']];
const ENGGUL=45,ENGBEZ=15,NY=640,MX=300;
const yangi=()=>({f:[],q:0,p:[0,0],l:0,o:0,h:[.15,.15],z:[],s:0,kim:'',til:''});

/* ---------- kod (havola) ---------- */
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№';
const matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
const qx=x=>cheg(Math.round((x-46)/4),0,127),qy=y=>cheg(Math.round((y-50)/6),0,127),xq=v=>46+v*4,yq=v=>50+v*6; // joylar panjarada
const qyg=y=>cheg(Math.round((y-60)/4),0,127),yqg=v=>60+v*4;
function kodla(G){let s='';const b=(v,n)=>{s+=v.toString(2).padStart(n,'0')};b(G.q,4);b(G.p[0]>.5?1:0,1);b(G.p[1]>.5?1:0,1);b(G.l,4);b(G.o,2);b(Math.round(G.h[0]*15),4);b(Math.round(G.h[1]*15),4);b(G.s,3);
b(G.f.length,6);let o={};for(const f of G.f){const bir=f.t===o.t&&f.c===o.c;b(bir?1:0,1);if(!bir){b(f.t,5);b(f.c,3)}b(qx(f.x),7);b(qyg(f.y),7);o=f}
b(G.z.length,4);for(const z of G.z){b(z.t,4);b(qx(z.x),7);b(qy(z.y),7)}
const m=matnB([G.kim,G.til].map(x=>x.replace(/\n/g,' ')).join('\n'));b(m.length,9);for(const x of m)b(x,8);
let r='1';for(let i=0;i<s.length;i+=6)r+=A64[parseInt(s.substr(i,6).padEnd(6,'0'),2)];return r}
function och(s){try{if(s[0]!=='1')return null;const G=yangi();let p=0;const B=[...s.slice(1)].map(c=>{const v=A64.indexOf(c);if(v<0)throw 0;return v.toString(2).padStart(6,'0')}).join(''),d=(n,m=1e9)=>{if(p+n>B.length)throw 0;const v=parseInt(B.substr(p,n),2);p+=n;if(v>m)throw 0;return v};
G.q=d(4,QOG.length-1);G.p=[d(1),d(1)];G.l=d(4,LEN.length-1);G.o=d(2);G.h=[d(4)/15,d(4)/15];G.s=d(3,STOL.length-1);
let o={};for(let k=d(6,ENGGUL);k--;){let f=d(1)?{t:o.t,c:o.c}:{t:d(5,GUL.length-1),c:d(3)};if(f.t===undefined||f.c>=GUL[f.t][3].length)throw 0;f.x=xq(d(7));f.y=yqg(d(7));G.f.push(f);o=f}
for(let k=d(4);k--;)G.z.push({t:d(4,BEZ.length-1),x:xq(d(7)),y:yq(d(7))});
const m=[];for(let k=d(9);k--;)m.push(d(8));const x=Bmatn(m).split('\n');G.kim=(x[0]||'').slice(0,18);G.til=(x[1]||'').slice(0,90);return G}catch(e){return null}}

/* ---------- gul rasmlari: markazi 0,0 ---------- */
let urug=1;const tas01=()=>{urug=(urug*16807)%2147483647;return urug/2147483647},jit=a=>(tas01()-.5)*2*a;
function yaproq(x,l,w,k){x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-w*1.05,-l*.3,-w*k,-l,0,-l);x.bezierCurveTo(w*k,-l,w*1.05,-l*.3,0,0);x.closePath()}
function halqa(x,n,l,w,k,ich,tash,bur=0,j=0,shakl=yaproq,chet=.28){for(let i=0;i<n;i++){x.save();x.rotate(bur+i*2*PI/n+jit(j));const L=l*(1+jit(j*.6)),g=x.createLinearGradient(0,0,0,-L);g.addColorStop(0,ich);g.addColorStop(1,tash);shakl(x,L,w,k);x.fillStyle=g;x.fill();x.strokeStyle=toq(ich,.35);x.globalAlpha=chet;x.lineWidth=.9;x.stroke();x.restore()}}
function tishli(x,l,w){const a=Math.atan2(w,l),n=6;x.beginPath();x.moveTo(0,0);for(let i=0;i<=n;i++){const t=-a+2*a*i/n,r=l*(1-.06*Math.abs(i-n/2)),q=-a+2*a*(i+.5)/n;x.lineTo(Math.sin(t)*r,-Math.cos(t)*r);if(i<n)x.lineTo(Math.sin(q)*r*.88,-Math.cos(q)*r*.88)}x.closePath()}
const doira=(x,a,b,r,c)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()};
function bargcha(x,a,b,bur,l,w,c=Y){x.save();x.translate(a,b);x.rotate(bur);const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,och_(c,.18));g.addColorStop(.5,c);g.addColorStop(.52,toq(c,.18));g.addColorStop(1,c);yaproq(x,l,w,.25);x.fillStyle=g;x.fill();x.restore()}
function cho(x,L,c,w){x.beginPath();x.moveTo(L[0],L[1]);x.quadraticCurveTo(L[2],L[3],L[4],L[5]);x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.stroke()}
function gulcha(x,a,b,r,c,bur,n=4,mar){x.save();x.translate(a,b);halqa(x,n,r,r*.72,.85,mix(c,'#5a3a9a',.12),och_(c,.25),bur,0,yaproq,.3);doira(x,0,0,r*.2,mar||mix(c,'#fff6c0',.7));x.restore()}
const CHIZ={
atir(x,c){for(const a of[2.3,-2.5,.3])bargcha(x,0,0,a,60,17);halqa(x,5,50,40,.95,toq(c,.3),och_(c,.22),.2);halqa(x,5,41,34,.95,toq(c,.38),och_(c,.1),.85);
[30,25,20.5,16,11.500,7].forEach((r,i)=>{const a=i*2.3+.6,ox=Math.cos(a)*(i?2.6:0),oy=Math.sin(a)*(i?2.6:0),g=x.createLinearGradient(ox+Math.cos(a)*r,oy+Math.sin(a)*r,ox-Math.cos(a)*r,oy-Math.sin(a)*r);g.addColorStop(0,och_(c,.3));g.addColorStop(.35,c);g.addColorStop(1,toq(c,.42));doira(x,ox,oy,r,g);x.strokeStyle=toq(c,.5);x.globalAlpha=.25;x.lineWidth=1;x.stroke();x.globalAlpha=1})},
pion(x,c){for(const a of[2,-2.2])bargcha(x,0,0,a,66,17);const d=mix(c,'#d02a6a',.35);halqa(x,9,56,27,1.05,d,och_(c,.45),0,.1);halqa(x,8,47,24,1.05,d,och_(c,.3),.3,.14);halqa(x,8,37,20,1.05,d,och_(c,.15),.1,.18);halqa(x,7,27,15,1.05,mix(d,'#8a1040',.2),c,.5,.25);halqa(x,6,16,10,1.05,mix(d,'#8a1040',.3),och_(c,.1),.2,.3)},
lola(x,c){bargcha(x,2,40,-.5,70,11,'#6aa84f');const g=(a,b)=>{const q=x.createLinearGradient(0,40,0,-44);q.addColorStop(0,a);q.addColorStop(1,b);return q},d=toq(c,.25);
x.beginPath();x.moveTo(0,38);x.bezierCurveTo(-34,34,-36,-10,-22,-42);x.bezierCurveTo(-12,-32,-6,-26,0,-44);x.bezierCurveTo(6,-26,12,-32,22,-42);x.bezierCurveTo(36,-10,34,34,0,38);x.fillStyle=g(toq(c,.35),d);x.fill();
for(const s of[-1,1]){x.beginPath();x.moveTo(0,40);x.bezierCurveTo(s*38,36,s*40,-8,s*24,-40);x.bezierCurveTo(s*6,-26,s*-8,10,0,40);x.fillStyle=g(d,och_(c,.16));x.fill();x.strokeStyle=toq(c,.45);x.globalAlpha=.25;x.stroke();x.globalAlpha=1}
x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-24,26,-20,-14,0,-36);x.bezierCurveTo(20,-14,24,26,0,40);x.fillStyle=g(c,och_(c,.34));x.fill();x.strokeStyle=toq(c,.45);x.globalAlpha=.22;x.stroke();x.globalAlpha=1},
moy(x,c){halqa(x,17,37,7.5,.9,mix(c,'#b9c3d8',.35),c,0,.05);halqa(x,13,31,7,.9,mix(c,'#b9c3d8',.25),c,.2,.08);const g=x.createRadialGradient(-3,-4,1,0,0,12);g.addColorStop(0,'#ffe26a');g.addColorStop(1,'#eda013');doira(x,0,0,11.500,g);for(let i=0;i<26;i++){const r=Math.sqrt(i/26)*10,a=i*2.4;doira(x,Math.cos(a)*r,Math.sin(a)*r,1,'#c97c08')}},
kun(x,c){for(const a of[2.4,-2])bargcha(x,0,0,a,68,20);halqa(x,18,58,11,.35,toq(c,.2),c,0,.06);halqa(x,18,50,10,.35,mix(c,'#c25a08',.5),och_(c,.15),.17,.06);const g=x.createRadialGradient(0,0,3,0,0,25);g.addColorStop(0,'#5a3a16');g.addColorStop(.55,'#3a210f');g.addColorStop(1,'#6d4216');doira(x,0,0,25,g);for(let i=0;i<110;i++){const r=Math.sqrt(i/110)*23.5,a=i*2.39996;doira(x,Math.cos(a)*r,Math.sin(a)*r,1.1,i>55?'#a8692a':'#7d4d1e')}},
xri(x,c){const d=mix(c,'#a03a30',.28);[[22,50],[20,43],[17,35],[14,27],[11,19],[7,11]].forEach(([n,l],i)=>halqa(x,n,l,5.4,.8,d,och_(c,.3-i*.05),i*.13,.07))},
gor(x,c){for(const a of[1.9,-1.8,3])bargcha(x,0,0,a,74,24);doira(x,0,0,46,toq(c,.3));for(let i=46;i--;){const r=Math.sqrt(i/46)*47,a=i*2.39996,q=mix(c,i%3?'#ffffff':'#7a6ae0',i%3?.12+tas01()*.2:.12);gulcha(x,Math.cos(a)*r,Math.sin(a)*r,11.500,toq(q,r/190),tas01()*2)}},
chi(x,c){const d=mix(c,'#a01038',.32);x.fillStyle='#7ba98a';x.beginPath();x.moveTo(-9,20);x.lineTo(9,20);x.lineTo(5,54);x.lineTo(-5,54);x.fill();[[9,44,20],[9,38,18],[8,31,16],[7,23,13],[5,15,10]].forEach(([n,l,w],i)=>halqa(x,n,l,w,1,d,och_(c,.25-i*.04),i*.4,.16,tishli,.35))},
lil(x,c){const d=mix(c,c==='#ffffff'?'#b9d48a':'#c2255c',.45);halqa(x,3,60,21,.3,d,c,PI/3,0);halqa(x,3,60,24,.35,d,och_(c,.3),0,0);if(c!=='#ffffff')for(let i=0;i<6;i++)for(let k=0;k<6;k++){const a=i*PI/3-PI/2+jit(.16),r=16+tas01()*17;doira(x,Math.cos(a)*r,Math.sin(a)*r,1.2,toq(c,.55))}for(let i=0;i<6;i++){const a=i*PI/3+.5,e=[Math.cos(a)*24,Math.sin(a)*24];cho(x,[0,0,e[0]*.6+3,e[1]*.4,...e],'#cfe3a0',1.8);x.save();x.translate(...e);x.rotate(a+1.3);x.beginPath();x.ellipse(0,0,5.5,2.4,0,0,7);x.fillStyle='#b5531a';x.fill();x.restore()}doira(x,0,0,4,'#a9c96a')},
qiz(x,c){halqa(x,2,50,50,.95,toq(c,.35),c,.1,0);halqa(x,2,46,48,.95,toq(c,.4),och_(c,.14),.1+PI/2,0);for(let i=0;i<4;i++){x.save();x.rotate(.1+i*PI/2);yaproq(x,20,11,.9);x.fillStyle='#2a1024';x.globalAlpha=.85;x.fill();x.restore()}for(let i=0;i<22;i++){const a=i*.2856;doira(x,Math.cos(a)*(13+i%3*2),Math.sin(a)*(13+i%3*2),1.7,'#160a18')}doira(x,0,0,7.5,'#8fae5a');for(let i=0;i<6;i++){x.save();x.rotate(i*PI/3);x.fillStyle='#3a4a22';x.fillRect(-.7,0,1.4,7);x.restore()}},
boy(x,c){for(const[a,l]of[[-.35,86],[.4,78]])bargcha(x,0,56,a,l,6,'#6aa84f');[[-26,-22,-44],[2,-34,-62],[28,-12,-36]].forEach(([a,b,t])=>{cho(x,[0,56,a*.3,t-14,a,b],'#6aa84f',2.6);x.save();x.translate(a,b);doira(x,0,1,4,'#5b9440');for(const s of[-.55,.55,0]){x.save();x.rotate(PI+s);const g=x.createLinearGradient(0,0,0,-28);g.addColorStop(0,'#dfe9dc');g.addColorStop(1,'#ffffff');yaproq(x,28,9,.7);x.fillStyle=g;x.fill();x.strokeStyle='#8aa39a';x.globalAlpha=.5;x.lineWidth=.9;x.stroke();x.restore()}x.restore()})},
ori(x,c){cho(x,[0,70,-12,0,6,-66],'#7a5238',5);cho(x,[-3,20,20,0,34,-22],'#7a5238',3.4);cho(x,[-4,0,-26,-10,-34,-34],'#7a5238',3.4);for(const[a,b,r]of[[34,-26,17],[-34,-36,17],[6,-58,17],[-5,-16,18],[14,18,16],[-20,30,13]])gulcha(x,a,b,r,c,a,5,'#e0577f');for(const[a,b]of[[24,-50],[-22,-60],[-26,4]]){doira(x,a,b,5,'#ff9db8');doira(x,a+1,b+3,2.4,'#8a3a48')}},
nas(x,c){for(const s of[-1,1])bargcha(x,0,50,s*1.05,50,19);for(let i=78;i--;){const t=i/78,y=-62+t*104,w=5+31*Math.sin(Math.pow(t,.75)*PI*.8),u=tas01()*6.28;gulcha(x,Math.cos(u)*w*Math.sqrt(tas01()),y+jit(4),7.5,mix(c,i%4?'#ffffff':'#6a3ac0',i%4?tas01()*.3:.14),tas01()*2)}},
lav(x,c){[[0,0,-64],[-.3,-6,-46],[.3,6,-50]].forEach(([bur,a,t])=>{x.save();x.translate(0,66);x.rotate(bur);cho(x,[0,0,0,-40,0,t-60],'#7c9c76',2.6);for(let i=8;i>=0;i--)for(const s of[-1,1,0]){const k=Math.min(1,.5+i*.14);x.save();x.translate(s*6.5*k,t-62+i*(i>6?11:8.6)-(s?0:3));x.rotate(s*.75);yaproq(x,11*k,5.4*k,.7);x.fillStyle=mix(c,s?'#45289c':'#ffffff',s?.06+i%2*.16:.22+i%2*.2);x.fill();x.strokeStyle='#4b2fa8';x.globalAlpha=.35;x.lineWidth=.7;x.stroke();x.restore()}x.restore()})},
gip(x,c){const u=[];for(let i=0;i<34;i++){const a=-PI/2+jit(1.25),r=24+tas01()*70;u.push([Math.cos(a)*r,56+Math.sin(a)*r*1.18])}for(const[a,b]of u)cho(x,[0,66,a*.25,b+34,a,b],'#7fa37a',1.3);for(const[a,b]of u){const r=5+tas01()*3.4;for(let k=0;k<6;k++)doira(x,a+Math.cos(k*1.05)*r*.55,b+Math.sin(k*1.05)*r*.55,r*.48,k%2?c:mix(c,'#a9b6c8',.22));doira(x,a,b,r*.35,mix(c,'#f3e6a8',.5))}},
pax(x){cho(x,[0,70,8,10,0,-50],'#8a6242',4.5);cho(x,[2,30,20,18,32,-4],'#8a6242',3.2);cho(x,[3,14,-16,8,-30,-14],'#8a6242',3.2);for(const[a,b,r]of[[32,-12,18],[-31,-20,18],[0,-52,20],[3,16,17]]){x.save();x.translate(a,b);halqa(x,5,r*1.35,r*.5,.2,'#6b4527','#a67a50',.6,0);for(const[u,v]of[[-.45,-.3],[.45,-.3],[-.4,.42],[.42,.42],[0,0]]){const g=x.createRadialGradient(u*r-r*.2,v*r-r*.25,1,u*r,v*r,r*.66);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#dfe0ea');doira(x,u*r,v*r,r*.62,g)}x.restore()}},
bug(x,c){[[0,-4],[-.24,8],[.25,12]].forEach(([bur,d])=>{x.save();x.translate(0,70);x.rotate(bur);cho(x,[0,0,0,-40,0,-124+d],'#d0a449',2.6);for(let i=0;i<8;i++)for(const s of[-1,1]){const y=-66+d-i*8;cho(x,[s*5,y,s*9,y-18,s*13,y-32],'#e9c670',1);x.save();x.translate(s*5,y);x.rotate(s*.45);x.beginPath();x.ellipse(0,0,4,7.6,0,0,7);x.fillStyle=mix(c,s>0?'#8a5a12':'#fff2c0',s>0?.14:.25);x.fill();x.strokeStyle='#a87418';x.lineWidth=.9;x.stroke();x.restore()}x.restore()})},
evk(x,c){cho(x,[0,78,-8,0,6,-76],'#8a9a78',3);for(let i=0;i<8;i++){const y=58-i*17.5,r=17-i*1.25,m=-4*Math.sin((i+1)/9*PI)+i*.5;for(const s of[-1,1]){const X=m+s*r*.95,g=x.createLinearGradient(X-r,y-r,X+r,y+r);g.addColorStop(0,och_(c,.35));g.addColorStop(1,mix(c,'#2c5a55',.3));x.save();x.translate(X,y-s*3);x.rotate(s*.35);x.beginPath();x.ellipse(0,0,r,r*.82,0,0,7);x.fillStyle=g;x.fill();x.strokeStyle='#ffffff';x.globalAlpha=.4;x.lineWidth=1;x.beginPath();x.moveTo(-s*r*.9,0);x.lineTo(s*r*.5,0);x.stroke();x.restore()}}},
qir(x,c){cho(x,[0,80,6,0,0,-78],toq(c,.2),2.8);for(let i=0;i<17;i++){const y=66-i*8.6,l=42*Math.sin(Math.min(1,(i+4)/9)*PI/2)*(1-i/19);for(const s of[-1,1])bargcha(x,3*Math.sin(i/16*PI),y,s*(1.25-i*.025),l+5,5.4,mix(c,i%2?'#ffffff':'#1c5a30',.1))}},
// bezaklar
kap(x){for(const s of[-1,1]){x.save();x.scale(s,1);const g=x.createRadialGradient(4,0,2,10,-4,30);g.addColorStop(0,'#bfe6ff');g.addColorStop(1,'#3d7fe0');x.beginPath();x.moveTo(1,0);x.bezierCurveTo(6,-30,34,-30,28,-8);x.bezierCurveTo(26,2,10,4,1,2);x.bezierCurveTo(14,2,26,10,18,20);x.bezierCurveTo(10,26,2,14,1,4);x.fillStyle=g;x.fill();x.strokeStyle='#1d3f8a';x.lineWidth=1.8;x.stroke();doira(x,20,-14,3.4,'#fff');doira(x,13,12,2.6,'#fff');x.restore();cho(x,[0,-10,s*3,-19,s*8,-21],'#1b2340',1.6)}x.beginPath();x.ellipse(0,1,2.6,12,0,0,7);x.fillStyle='#1b2340';x.fill()},
xon(x){doira(x,0,-12,8,'#1e1a22');doira(x,0,2,15,'#e5332d');x.fillStyle='#1e1a22';x.fillRect(-.9,-12,1.8,29);for(const[a,b]of[[-7,-3],[7,-3],[-8,7],[8,7]])doira(x,a,b,2.8,'#1e1a22');doira(x,-3,-15,1.5,'#fff');doira(x,3,-15,1.5,'#fff')},
ari(x){for(const s of[-1,1]){x.save();x.translate(0,-6);x.rotate(s*.9);x.beginPath();x.ellipse(0,-13,7,13,0,0,7);x.fillStyle='#e9f6ffdd';x.fill();x.strokeStyle='#8fb6cf';x.lineWidth=1;x.stroke();x.restore()}x.save();x.beginPath();x.ellipse(0,4,11,16,0,0,7);x.fillStyle='#ffc62b';x.fill();x.clip();x.fillStyle='#33230f';for(const y of[-3,5,13])x.fillRect(-12,y,24,4.4);x.restore();doira(x,0,-13,8,'#33230f');doira(x,-3,-15,1.6,'#fff');doira(x,3,-15,1.6,'#fff')},
yur(x){const g=x.createRadialGradient(-7,-9,2,0,0,26);g.addColorStop(0,'#ff9db4');g.addColorStop(1,'#e0264f');x.beginPath();x.moveTo(0,20);x.bezierCurveTo(-32,-2,-20,-26,0,-10);x.bezierCurveTo(20,-26,32,-2,0,20);x.fillStyle=g;x.fill();x.strokeStyle='#fff';x.lineWidth=2.4;x.stroke()},
yul(x){x.beginPath();for(let i=0;i<10;i++){const r=i%2?9.5:21,a=i*PI/5;x.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}x.closePath();x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=5;x.stroke();x.fillStyle='#ffc62b';x.fill()},
mar(x){const g=x.createRadialGradient(-4,-4,1,0,0,11);g.addColorStop(0,'#fff');g.addColorStop(.6,'#f3e9ee');g.addColorStop(1,'#bfb0c0');doira(x,0,0,10,g)},
ayi(x){yuz(x,'#b98353','#e8c9a3',()=>{for(const s of[-1,1]){doira(x,s*18,-18,9,'#b98353');doira(x,s*18,-18,5,'#e8c9a3')}})},
quy(x){yuz(x,'#fbf6f4','#ffdfe6',()=>{for(const s of[-1,1]){x.save();x.translate(s*9,-20);x.rotate(s*.16);x.beginPath();x.ellipse(0,-13,6.5,18,0,0,7);x.fillStyle='#fbf6f4';x.fill();x.beginPath();x.ellipse(0,-12,3.2,12,0,0,7);x.fillStyle='#ffb3c4';x.fill();x.restore()}})}};
function yuz(x,c,t,q){q();doira(x,0,0,26,c);x.beginPath();x.ellipse(0,9,11,8.5,0,0,7);x.fillStyle=t;x.fill();for(const s of[-1,1]){doira(x,s*10,-4,3,'#2b1620');doira(x,s*10+1,-5,1,'#fff');doira(x,s*17,5,4,'#ff8fa699')}x.beginPath();x.ellipse(0,5,3.6,2.6,0,0,7);x.fillStyle='#4a2430';x.fill();cho(x,[-5,11,0,16,5,11],'#4a2430',1.6)}
const KESH={},SP=2.5,SO=200; // tayyor rasm: 200x200 o'lcham
function rasm(id,c){const k=id+c;if(KESH[k])return KESH[k];const yas=()=>{const e=document.createElement('canvas');e.width=e.height=SO*SP;const x=e.getContext('2d');return[e,x]};const[a,x]=yas();urug=id.charCodeAt(0)*131+id.charCodeAt(1)*7+id.charCodeAt(2);x.scale(SP,SP);x.translate(SO/2,SO/2);CHIZ[id](x,c);const[b,y]=yas();y.shadowColor='rgba(40,10,40,.38)';y.shadowBlur=7*SP;y.shadowOffsetY=3*SP;y.drawImage(a,0,0);return KESH[k]=b}

/* ---------- qog'oz ---------- */
const NAQ={};function naqsh(x,i){const[,c,,n]=QOG[i];if(!n)return c;if(!NAQ[i]){const e=document.createElement('canvas');e.width=e.height=240;const q=e.getContext('2d');q.scale(2,2);q.fillStyle=c;q.fillRect(0,0,120,120);urug=77;
if(n==='tola')for(let k=0;k<150;k++){q.strokeStyle=k%2?'#a87b4b66':'#e6c69a77';q.lineWidth=.8;const a=tas01()*120,b=tas01()*120;q.beginPath();q.moveTo(a,b);q.lineTo(a+jit(9),b+jit(4));q.stroke()}
if(n==='nuqta')for(let a=0;a<4;a++)for(let b=0;b<4;b++)doira(q,a*30+(b%2?22:7),b*30+15,5,'#fff');
if(n==='katak'){q.fillStyle='#ffffff8c';for(let a=0;a<4;a++){q.fillRect(a*30,0,15,120);q.fillRect(0,a*30,120,15)}}
if(n==='yurak')for(let a=0;a<3;a++)for(let b=0;b<3;b++){q.save();q.translate(a*40+(b%2?30:10),b*40+20);q.scale(.36,.36);q.beginPath();q.moveTo(0,20);q.bezierCurveTo(-32,-2,-20,-26,0,-10);q.bezierCurveTo(20,-26,32,-2,0,20);q.fillStyle='#ef4b78';q.fill();q.restore()}
if(n==='atlas')for(const[m,L]of[[30,['#ffd23f','#1d8a5f','#fff6e0','#2a1a5e']],[90,['#fff6e0','#5a2a9a','#ffd23f','#0f7f8a']]])for(let y=0;y<120;y+=2){const t=1-Math.abs((y/60+(m>60?.5:0))%1*2-1);L.forEach((c,k)=>{const w=(t-k*.22)*29;if(w>1){const r=w+(y/2%2?2.2:-1.6);q.fillStyle=c;q.fillRect(m-r,y,r*2,2)}})}
NAQ[i]=e}const p=x.createPattern(NAQ[i],'repeat');p.setTransform(new DOMMatrix().scale(.5));return p}
const TX=[258,342],CH=[[95,400],[505,400]],UCH=[[385,520],[215,520]];
// p: 0 ochiq, 1 buklangan. Chiziq atrofida ag'dariladi
function buk(s,p,P){const A=[TX[s],NY],B=CH[s],L=Math.hypot(B[0]-A[0],B[1]-A[1]),d=[(B[0]-A[0])/L,(B[1]-A[1])/L],v=[P[0]-A[0],P[1]-A[1]],t=v[0]*d[0]+v[1]*d[1],k=-Math.cos(PI*p);return[A[0]+d[0]*t+(v[0]-d[0]*t)*k,A[1]+d[1]*t+(v[1]-d[1]*t)*k]}
const uch=(s,p)=>buk(s,p,UCH[s]);
function qogOrqa(x,G){const i=G.q,q=QOG[i];const yol=(k,dy)=>{x.beginPath();x.moveTo(TX[0],NY);x.lineTo(MX-205*k,400+dy);x.bezierCurveTo(MX-238*k,280+dy,MX-215*k,190+dy,MX-170*k,118+dy);x.quadraticCurveTo(MX-120*k,122+dy,MX-95*k,84+dy);x.quadraticCurveTo(MX-40*k,98+dy,MX,62+dy);x.quadraticCurveTo(MX+50*k,100+dy,MX+105*k,80+dy);x.quadraticCurveTo(MX+125*k,128+dy,MX+176*k,122+dy);x.bezierCurveTo(MX+218*k,200+dy,MX+236*k,290+dy,MX+205*k,400+dy);x.lineTo(TX[1],NY);x.closePath()};
x.save();x.shadowColor='rgba(40,10,40,.3)';x.shadowBlur=18*KO;x.shadowOffsetY=8*KO;yol(1,0);x.fillStyle=naqsh(x,i);x.fill();x.restore();yol(.93,20);const g=x.createLinearGradient(0,90,0,NY);g.addColorStop(0,q[2]);g.addColorStop(1,toq(q[2],.28));x.fillStyle=g;x.fill();
x.strokeStyle=toq(q[1],.3);x.globalAlpha=.22;x.lineWidth=1.5;for(const a of[-150,-70,20,100,165]){x.beginPath();x.moveTo(MX+a*.1,NY-20);x.lineTo(MX+a,150+Math.abs(a)*.3);x.stroke()}x.globalAlpha=1;etak(x,G,0)}
function etak(x,G,old){const i=G.q;x.beginPath();x.moveTo(TX[0],NY-4);x.quadraticCurveTo(240,NY+40,212,NY+84);for(let k=1;k<=6;k++)x.lineTo(212+k*29.3,NY+(k%2?98:82));x.quadraticCurveTo(360,NY+40,TX[1],NY-4);x.closePath();x.fillStyle=old?naqsh(x,i):QOG[i][2];x.fill();x.strokeStyle=toq(QOG[i][1],.35);x.globalAlpha=.3;x.lineWidth=1.4;for(let k=1;k<6;k++){x.beginPath();x.moveTo(266+k*11.4,NY+6);x.lineTo(212+k*29.3,NY+(k%2?96:80));x.stroke()}x.globalAlpha=1}
function qanot(x,G,s){const p=G.p[s],i=G.q,A=[TX[s],NY],B=CH[s],U=uch(s,p),K=buk(s,p,[TX[1-s],NY]),m=buk(s,p,s?[345,425]:[255,425]),old=p>.5;x.save();x.shadowColor='rgba(40,10,40,.34)';x.shadowBlur=12*KO;x.shadowOffsetY=4*KO;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.quadraticCurveTo(...m,...U);x.lineTo(...K);x.closePath();x.fillStyle=old?naqsh(x,i):QOG[i][2];x.fill();x.restore();
const g=x.createLinearGradient(B[0],B[1],U[0],U[1]);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(50,10,50,.12)');x.fillStyle=g;x.fill();x.strokeStyle='#fff';x.globalAlpha=.55;x.lineWidth=2;x.beginPath();x.moveTo(...B);x.quadraticCurveTo(...m,...U);x.stroke();x.globalAlpha=1}

/* ---------- lenta ---------- */
const bel=G=>G.q&&G.p[0]>.5&&G.p[1]>.5?46:cheg(12+G.f.length*1.1,16,34);
function tasma(x,G){const w=bel(G),c=LEN[G.l][0];for(let i=0;i<G.o;i++){const y=NY+[0,-13,13][i],e=[3,-3,2][i],g=x.createLinearGradient(MX-w,0,MX+w,0);g.addColorStop(0,toq(c,.35));g.addColorStop(.3,och_(c,.25));g.addColorStop(.6,c);g.addColorStop(1,toq(c,.35));x.beginPath();x.moveTo(MX-w-1,y-8+e);x.quadraticCurveTo(MX,y-2,MX+w+1,y-8-e);x.lineTo(MX+w+1,y+8-e);x.quadraticCurveTo(MX,y+14,MX-w-1,y+8+e);x.closePath();x.fillStyle=g;x.fill();x.strokeStyle=toq(c,.5);x.globalAlpha=.3;x.lineWidth=1;x.stroke();x.globalAlpha=1}
if(G.o<3)return;x.save();x.shadowColor='rgba(40,10,40,.3)';x.shadowBlur=8*KO;x.shadowOffsetY=3*KO;
for(const s of[0,1]){const q=s?1:-1,h=G.h[s],L=46+h*92;x.save();x.translate(MX,NY+2);x.scale(q,1);const g=x.createLinearGradient(0,0,20+L*.4,L+40);g.addColorStop(0,toq(c,.3));g.addColorStop(.4,c);g.addColorStop(1,och_(c,.12));x.beginPath();x.moveTo(-3,0);x.bezierCurveTo(6,L*.4,10+L*.5,L*.5,12+L*.34,L+22);x.lineTo(24+L*.36,L+10);x.lineTo(40+L*.4,L+16);x.bezierCurveTo(36+L*.5,L*.4,20,L*.3,9,-4);x.closePath();x.fillStyle=g;x.fill();x.restore()}
for(const s of[0,1]){const q=s?1:-1,L=44+G.h[s]*112,H=20+G.h[s]*32;x.save();x.translate(MX,NY);x.scale(q,1);x.rotate(-.16);const g=x.createLinearGradient(0,-H,0,H);g.addColorStop(0,och_(c,.3));g.addColorStop(.5,c);g.addColorStop(1,toq(c,.22));x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(L*.35,-H*1.5,L*1.05,-H*1.25,L,0);x.bezierCurveTo(L*1.02,H*1.1,L*.4,H*.9,0,6);x.closePath();x.fillStyle=g;x.fill();x.shadowColor='transparent';x.beginPath();x.moveTo(L*.3,0);x.bezierCurveTo(L*.5,-H*.75,L*.92,-H*.75,L*.9,0);x.bezierCurveTo(L*.88,H*.5,L*.5,H*.45,L*.3,0);x.fillStyle=toq(c,.34);x.fill();x.strokeStyle=toq(c,.4);x.globalAlpha=.45;x.lineWidth=1.5;for(const a of[-.35,.3]){x.beginPath();x.moveTo(8,a*8);x.lineTo(L*.27,a*H*.9);x.stroke()}x.restore()}
const g=x.createRadialGradient(MX-5,NY-6,2,MX,NY,20);g.addColorStop(0,och_(c,.4));g.addColorStop(1,toq(c,.15));x.beginPath();x.roundRect(MX-15,NY-15,30,31,11);x.fillStyle=g;x.fill();x.restore()}

/* ---------- butun guldasta ---------- */
const KAT=1.16; // gullarning guldastadagi kattaligi
let KO=1; // soya ekran pikselida o'lchanadi
const egri=f=>[MX+(f.x-MX)*.22,(f.y+NY)/2+50],burch=f=>{const c=egri(f);return Math.atan2(f.x-c[0],c[1]-f.y)};
function stol(x,G,X,Yy,W,H){const s=STOL[G.s];x.fillStyle=s[1];x.fillRect(X,Yy,W,H);x.fillStyle=s[2];for(let a=Math.floor(X/120)*120;a<X+W;a+=120)x.fillRect(a,Yy,60,H)}
function guldasta(x,G,o={}){x.lineCap='round';if(G.q)qogOrqa(x,G);
G.f.forEach((f,i)=>{const[,,,,,c,w]=GUL[f.t],k=egri(f),q=toq(c,(i*37%5)*.05),bx=MX+(f.x-MX)*.05,ex=MX-(f.x-MX)*.3,ey=NY+118+i*37%26;x.beginPath();x.moveTo(f.x,f.y);x.quadraticCurveTo(k[0],k[1],bx,NY);x.lineTo(ex,ey);x.strokeStyle=toq(q,.25);x.lineWidth=w+1.6;x.stroke();x.strokeStyle=q;x.lineWidth=w*.7;x.stroke()});
G.f.forEach((f,i)=>{const g=GUL[f.t],a=burch(f),e=o.tebran&&o.tebran[0]===i?o.tebran[1]:0;x.save();x.translate(f.x,f.y);x.rotate(a+((i*53)%7-3)*.03+Math.sin(e*18)*.16*(1-e)*(e?1:0));const k=e?1+.14*Math.sin(Math.min(1,e)*PI):1;x.scale(k*KAT,k*KAT);if(o.xira===i)x.globalAlpha=.35;x.drawImage(rasm(g[0],g[3][f.c]),-SO/2,-SO/2,SO,SO);x.restore()});
if(G.q){if(G.p[0]>.5&&G.p[1]>.5)etak(x,G,1);const L=G.p[0]>.5||G.p[1]<=.5?[0,1]:[1,0];for(const s of L)qanot(x,G,s)}
tasma(x,G);G.z.forEach((z,i)=>{x.save();x.translate(z.x,z.y);x.rotate(z.t<3?((i*71)%9-4)*.09:0);if(o.zxira===i)x.globalAlpha=.35;x.drawImage(rasm(BEZ[z.t][0],''),-SO/2,-SO/2,SO,SO);x.restore()})}
