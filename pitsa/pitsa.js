// Pitsa: holat, havola kodi va rasm (canvas). Markaz 0,0; pitsa radiusi 250 gacha.
const PI=Math.PI,cheg=(n,a,b)=>Math.max(a,Math.min(b,n)),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),ora=(a,b,k)=>{const A=hx(a),B=hx(b);k=cheg(k,0,1);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')},H=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const M=80,GR=20,KAT=25,ENGU=45,ENGK=6;
// nom, xom rang, yorug'i, pishgani, kuygani
const XAMIR=[['Oddiy xamir','#f3dcae','#fdf0cf','#e3a24c','#a85a1e'],['Qora bug‘doy','#c99f6e','#dbb88b','#a5672f','#643514'],['Lavlagili','#f0a3b6','#fcc9d3','#dd6f74','#96343c'],['Ismaloqli','#bcd48b','#d8e8b3','#96a84a','#5a6a22'],['Ko‘mirli','#55505a','#716b76','#3f3a42','#1f1b22']];
const SOUS=[['Pomidor sousi','#d3311b','#ea5535'],['Oq sous','#f4e6c8','#fffaf0'],['Pesto','#5f8f2c','#86b53e'],['Barbekyu','#7a2f16','#9c4a25'],['Achchiq sous','#f0701a','#ff9540']];
const PISH=[['Motsarella','#fff6dc','#fffdf4','#ecd9a8'],['Chedder','#ffb02e','#ffc95c','#d98a14'],['Sariq pishloq','#ffe07a','#fff0ae','#dfb748'],['Yashil pishloq','#cfe08a','#e3efb0','#a3b65a']];
const USTI=['Kolbasa','Qo‘ziqorin','Pomidor','Qora zaytun','Yashil qalampir','Qizil qalampir','Makkajo‘xori','Rayhon','Piyoz','Tovuq','Cherri','Tuxum','Sosiska','Ananas','Brokkoli','Achchiq qalampir','Tuzlangan bodring','Yurak kolbasa','Motsarella sharchasi','Kartoshka fri'];
const UR=[34,30,33,15,30,30,24,26,30,28,20,42,22,29,27,26,22,30,20,28];
const nuqtali=f=>{const r=new Array(M).fill(0);for(let i=0;i<4000;i++){const[x,y]=f(i/4000*2*PI),j=Math.round(((Math.atan2(y,x)+2*PI)%(2*PI))/(2*PI)*M)%M;r[j]=Math.max(r[j],Math.hypot(x,y))}return r};
const burch=f=>Array.from({length:M},(_,i)=>f(i/M*2*PI)),farq=(a,b)=>Math.abs(((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI);
const SHAKL=[['Doira',burch(()=>232)],['Yurak',nuqtali(t=>[14.3*16*Math.sin(t)**3,-14.3*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))-30])],['Yulduz',burch(a=>160+84*((1+Math.cos(5*(a+PI/2)))/2)**1.25)],['Mushuk',burch(a=>180+72*Math.max(0,1-Math.min(farq(a,-PI/2-.62),farq(a,-PI/2+.62))/.32))],['Gul',burch(a=>186+50*Math.abs(Math.sin(3*a))**.7)],['Kvadrat',burch(a=>196/(Math.abs(Math.cos(a))**7+Math.abs(Math.sin(a))**7)**(1/7))],['O‘zim bilaman',burch(()=>242)]];
const yangi=()=>({h:0,g:0,r:SHAKL[0][1].map(g=>Math.min(108,g*.8)),s:new Array(GR*GR).fill(0),p:new Array(GR*GR).fill(0),u:[],b:0,k:[],kim:'',til:''});
const rad=(r,a)=>{const t=((a/(2*PI)*M)%M+M)%M,i=t|0,f=t-i;return r[i]*(1-f)+r[(i+1)%M]*f};
const kat=i=>[(i%GR-GR/2+.5)*KAT,((i/GR|0)-GR/2+.5)*KAT];
const NIQ=Array.from({length:GR*GR},(_,i)=>i).filter(i=>Math.hypot(...kat(i))<250);
const orta=T=>T.r.reduce((a,b)=>a+b)/M;
const ichida=(T,x,y,q=14)=>Math.hypot(x,y)<rad(T.r,Math.atan2(y,x))-q;
function qis(T,x,y,q=16){const a=Math.atan2(y,x),d=Math.min(Math.hypot(x,y),Math.max(0,rad(T.r,a)-q));return[Math.cos(a)*d,Math.sin(a)*d]}

/* ---------- havola kodi ---------- */
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№';
const matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
function kodla(T,dag=0){let s='1';const c=(v,n=1)=>{for(let i=n-1;i>=0;i--)s+=A64[v>>6*i&63]};
c(T.h*8+T.g);const tol=T.r.every((v,i)=>Math.abs(v-SHAKL[T.g][1][i])<2);c(tol?1:0);if(!tol)for(let i=0;i<M;i+=2)c(Math.round(cheg(T.r[i],0,252)/4));
for(const g of[T.s,T.p]){if(dag){c(2);const q=[];for(let y=0;y<10;y++)for(let x=0;x<10;x++){const n=[0,1,GR,GR+1].map(d=>g[y*2*GR+x*2+d]).filter(Boolean);q.push(n.length>1?n[0]:0)}for(let i=0;i<100;i+=2)c(q[i]<<3|q[i+1]);continue}
const v=NIQ.map(i=>g[i]),z=[];for(const k of v){const o=z.at(-1);if(o&&o[0]===k&&o[1]<8)o[1]++;else z.push([k,1])}
if(z.length<v.length/2){c(0);for(const[k,n]of z)c(k<<3|n-1)}else{c(1);for(let i=0;i<v.length;i+=2)c(v[i]<<3|(v[i+1]||0))}}
c(T.u.length);for(const u of T.u){const q=v=>Math.round((cheg(v,-250,250)+250)/500*127);c(u.t<<19|q(u.x)<<12|q(u.y)<<5|Math.round(((u.a%(2*PI)+2*PI)%(2*PI))/(2*PI)*32)%32,4)}
c(Math.round(cheg(T.b,0,1.5)/1.5*63));c(T.k.length);for(const a of T.k)c(Math.round(a/PI*64)%64);
s+=btoa(String.fromCharCode(...matnB([T.kim,T.til].map(x=>x.replace(/\n/g,' ')).join('\n')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
return!dag&&s.length>500?kodla(T,1):s}
function och(s){try{if(s[0]!=='1')return null;let p=1;const d=(n=1)=>{let v=0;while(n--){const k=A64.indexOf(s[p++]||'!');if(k<0)throw 0;v=v*64+k}return v},T=yangi();
let v=d();T.h=v>>3;T.g=v&7;if(!XAMIR[T.h]||!SHAKL[T.g])throw 0;
if(d())T.r=SHAKL[T.g][1].slice();else{for(let i=0;i<M;i+=2)T.r[i]=Math.max(40,d()*4);for(let i=1;i<M;i+=2)T.r[i]=(T.r[i-1]+T.r[(i+1)%M])/2}
for(const[g,mx]of[[T.s,SOUS.length],[T.p,PISH.length]]){const m=d(),L=[];if(m===2){for(let i=0;i<50;i++){v=d();L.push(v>>3,v&7)}L.forEach((k,i)=>{const o=(i/10|0)*2*GR+i%10*2;for(const e of[0,1,GR,GR+1])g[o+e]=k})}
else{while(L.length<NIQ.length){v=d();if(m===0)for(let i=(v&7)+1;i--;)L.push(v>>3);else L.push(v>>3,v&7)}NIQ.forEach((i,j)=>g[i]=L[j])}if(g.some(k=>k>mx))throw 0}
let n=d();if(n>ENGU)throw 0;while(n--){v=d(4);const q=k=>(v>>k&127)/127*500-250,t=v>>19;if(t>=USTI.length)throw 0;T.u.push({t,x:q(12),y:q(5),a:(v&31)/32*2*PI})}
T.b=d()/63*1.5;n=d();if(n>ENGK)throw 0;while(n--)T.k.push(d()/64*PI);
const m=Bmatn([...atob(s.slice(p).replace(/-/g,'+').replace(/_/g,'/'))].map(x=>x.charCodeAt(0))).split('\n');T.kim=(m[0]||'').slice(0,18);T.til=(m[1]||'').slice(0,90);return T}catch(e){return null}}

/* ---------- chizish yordamchilari ---------- */
const yol=(x,d,f,st,w=3)=>{const p=typeof d==='string'?new Path2D(d):d;if(f){x.fillStyle=f;x.fill(p)}if(st){x.strokeStyle=st;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke(p)}};
const oval=(x,a,b,rx,ry,f,st,w=3,q=0)=>{x.beginPath();x.ellipse(a,b,rx,ry,q,0,7);if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=w;x.stroke()}},doira=(x,a,b,r,f,st,w)=>oval(x,a,b,r,r,f,st,w);
const TR=(x,f)=>{x.save();f();x.restore()};
function xamirYol(r,k=1){const p=new Path2D,P=r.map((v,i)=>[Math.cos(i/M*2*PI)*v*k,Math.sin(i/M*2*PI)*v*k]),o=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...o(P[M-1],P[0]));for(let i=0;i<M;i++)p.quadraticCurveTo(...P[i],...o(P[i],P[(i+1)%M]));p.closePath();return p}
const YUR='M0 27C-34 4-30-26-12-26Q-3-26 0-16Q3-26 12-26C30-26 34 4 0 27Z';

/* ---------- masalliqlar ---------- */
const MAS=[
(x,b)=>{doira(x,0,0,33,'#b3261c');doira(x,-1,-1,29,'#d8402c');for(let i=0;i<13;i++){const a=i*2.4,r=5+i*1.75;oval(x,Math.cos(a)*r,Math.sin(a)*r,3.4,2.3,i%3?'#f0806a':'#a61e17',null,0,a)}x.beginPath();x.arc(0,0,25,3.4,4.6);x.strokeStyle='#ffffff55';x.lineWidth=4;x.lineCap='round';x.stroke()},
x=>{const d='M-7 24Q-9 8-10 4Q-31 6-30-7C-28-34 28-34 30-7Q31 6 10 4Q9 8 7 24Q0 29-7 24Z';yol(x,d,'#f6e7cf','#a97c50',4);yol(x,'M-22-4Q-10 1 0-2Q10 1 22-4',null,'#a97c50',4);yol(x,'M-2 6V20M4 6V18',null,'#dcc39c',2.5)},
x=>{doira(x,0,0,33,'#c3200f');doira(x,0,0,29,'#f2543a');for(let i=0;i<5;i++)TR(x,()=>{x.rotate(i*1.2566);yol(x,'M-7-10Q0-4 7-10L10-21Q0-28-10-21Z','#f98a5c');oval(x,-3,-17,2,3.4,'#ffe2a0');oval(x,4,-19,2,3.4,'#ffe2a0');oval(x,0,-12,2,3.2,'#ffe2a0')});doira(x,0,0,4.500,'#ffb08a')},
x=>{x.beginPath();x.arc(0,0,15,0,7);x.arc(0,0,6,0,7,true);x.fillStyle='#2c2230';x.fill('evenodd');x.beginPath();x.arc(0,0,10.500,3.3,4.8);x.strokeStyle='#75647f';x.lineWidth=3;x.lineCap='round';x.stroke()},
x=>halqa(x,'#2f8f2b','#7fc94a'),x=>halqa(x,'#c4160f','#f4573b'),
x=>{for(const[a,b,q]of[[-14,-8,.3],[2,-15,1.2],[15,-4,2],[-8,8,2.6],[8,10,.7],[0,-2,1.6]])TR(x,()=>{x.translate(a,b);x.rotate(q);yol(x,'M-8-5Q0-11 8-5Q10 3 4 8Q0 10-4 8Q-10 3-8-5Z','#ffcf2b','#e39c0b',2);oval(x,-2,-3,3,2,'#fff2a8')})},
x=>{for(const q of[-.75,.75,0])TR(x,()=>{x.rotate(q);yol(x,'M0 12C-17 4-15-16 0-28C15-16 17 4 0 12Z',q?'#2f8a35':'#46a83f','#1d6a2a',2);yol(x,'M0 9V-20M0 0L-6-6M0 0L6-6M0-8L-5-13M0-8L5-13',null,'#8fd678',1.8)})},
x=>{doira(x,0,0,27,null,'#a54a8c',6);doira(x,0,0,24,null,'#f0cfe6',4);x.beginPath();x.arc(3,1,15,.4,5.6);x.strokeStyle='#a54a8c';x.lineWidth=4.500;x.lineCap='round';x.stroke();x.beginPath();x.arc(3,1,13,.4,5.6);x.strokeStyle='#f0cfe6';x.lineWidth=3;x.stroke()},
x=>{yol(x,'M-24-6Q-20-22-2-19Q20-23 25-6Q28 9 14 17Q-4 24-18 15Q-28 8-24-6Z','#e0a45c','#a9692a',3);yol(x,'M-14-10L-4 12M0-13L9 10M13-12L18 2',null,'#a9692a',4)},
x=>{doira(x,0,0,20,'#c0180c');doira(x,-1,-1,17,'#ef3d28');oval(x,-7,-7,6,4,'#ffc0ae',null,0,-.7);yol(x,'M0-3L3-10M0-3L8-2M0-3L2 5M0-3L-6 1',null,'#2f8a35',3.500)},
x=>{yol(x,'M-34-14C-22-44 8-36 24-31C44-24 44 2 36 17C26 38-4 34-18 32C-44 27-42 4-34-14Z','#fffdf6','#e5c98f',3);doira(x,-1,-1,17,'#f59a12');doira(x,-2,-2,15,'#ffbb2e');oval(x,-8,-8,5,3.500,'#fff0b8',null,0,-.7)},
x=>{yol(x,'M-20-13Q0-19 20-13Q25 0 20 13Q0 19-20 13Q-25 0-20-13Z','#e0694f','#a83a26',3);yol(x,'M-9-11L-5 11M4-12L8 11',null,'#a83a26',3);yol(x,'M-14-9Q0-13 14-9',null,'#f7a48d',3)},
x=>{yol(x,'M-11-22Q0-27 11-22L27 14Q0 30-27 14Z','#ffd93b','#dd9c0e',3);yol(x,'M-5-16L-12 15M5-16L12 15M-15-5Q0 1 15-5M-20 7Q0 15 20 7',null,'#eab41d',2.500)},
x=>{yol(x,'M-5 4L-9 22Q0 27 9 22L5 4Z','#a9cf6a','#5f8f2c',2.500);for(const[a,b,r]of[[-14,-2,11],[14,-2,11],[0,-12,13],[0,2,11]])doira(x,a,b,r,'#2e7d32');for(const[a,b]of[[-16,-5],[-10,2],[14,-6],[17,1],[-3,-16],[4,-11],[0,1],[-4,-7]])doira(x,a,b,3.500,'#63b152')},
x=>{yol(x,'M-22-10Q-6 14 24 8Q8 28-14 12Q-25 2-22-10Z','#e01f12','#9c0f0a',2.500);yol(x,'M-22-10Q-27-15-22-21',null,'#2f8a35',5);yol(x,'M-14 1Q-4 13 10 13',null,'#ff8a70',3)},
x=>{doira(x,0,0,22,'#4f7d21');doira(x,0,0,18.500,'#b9cf5f');for(let i=0;i<7;i++){const a=i*.9;oval(x,Math.cos(a)*10,Math.sin(a)*10,4,2,'#eef3c0',null,0,a)}},
x=>{yol(x,YUR,'#d8402c','#a61e17',4);for(const[a,b]of[[-12,-12],[10,-14],[0,-2],[-10,2],[11,0],[0,12],[2,-10]])oval(x,a,b,3.200,2.200,'#f0806a')},
x=>{doira(x,0,0,20,'#e6d9bd');doira(x,-1,-2,18,'#fffdf4');oval(x,-7,-8,6,4,'#fff',null,0,-.6);x.beginPath();x.arc(0,0,14,.3,1.5);x.strokeStyle='#eadfc4';x.lineWidth=3;x.stroke()},
x=>{for(const[q,a,b]of[[.4,-4,6],[-.5,2,-5],[1.3,6,4]])TR(x,()=>{x.translate(a,b);x.rotate(q);x.beginPath();x.roundRect(-24,-5,48,10,3);x.fillStyle='#ffd257';x.fill();x.strokeStyle='#d8931b';x.lineWidth=2.500;x.stroke();yol(x,'M-18-1H16',null,'#ffeaa3',2.500)})}];
function halqa(x,q,o){const d='M0-28Q10-34 19-25Q31-21 27-8Q33 4 23 13Q19 28 5 25Q-7 32-16 23Q-30 19-27 6Q-33-6-23-15Q-16-30 0-28Z';yol(x,d,null,q,11);yol(x,d,null,o,5)}
function masChiz(x,u,soya=1){TR(x,()=>{x.translate(u.x,u.y);if(soya){x.globalAlpha*=.28;[3,4,5,8].includes(u.t)?doira(x,2,5,UR[u.t]*.8,null,'#4a1406',UR[u.t]*.35):oval(x,2,6,UR[u.t]*([1,7,14,15].includes(u.t)?.62:.92),UR[u.t]*([1,7,14,15].includes(u.t)?.66:.88),'#4a1406');x.globalAlpha/=.28}x.rotate(u.a||0);MAS[u.t](x)})}

/* ---------- pitsaning o'zi (alohida canvasga) ---------- */
const PL=276;
function pitsaRasm(T,K){const c=document.createElement('canvas');c.width=c.height=Math.ceil(PL*2*K);const x=c.getContext('2d');x.setTransform(K,0,0,K,PL*K,PL*K);const b=cheg(T.b,0,1.5),X=XAMIR[T.h],p=xamirYol(T.r),o=orta(T),et=Math.min(25,o*.19),yum=cheg((170-o)/70,0,1);
const qir=b<1?ora(X[1],X[3],b):ora(X[3],X[4],(b-1)*1.1),yor=b<1?ora(X[2],ora(X[2],X[3],.62),b):ora(ora(X[2],X[3],.62),X[3],(b-1)*1.6),soy=ora(qir,X[4],.28+.1*b);
TR(x,()=>{x.clip(p);x.fillStyle=ora(qir,X[2],.35);x.fillRect(-PL,-PL,PL*2,PL*2);
if(yum){const g=x.createRadialGradient(-o*.3,-o*.35,5,0,0,o*1.1);g.addColorStop(0,X[2]);g.addColorStop(1,ora(X[1],X[4],.16));x.globalAlpha=yum;x.fillStyle=g;x.fillRect(-PL,-PL,PL*2,PL*2);x.globalAlpha=1}
// un izi
for(let i=0;i<26;i++){const a=H(i)*7,d=Math.sqrt(H(i+50))*o;x.globalAlpha=.35;oval(x,Math.cos(a)*d,Math.sin(a)*d,3+H(i+9)*5,2+H(i+7)*3,X[2],null,0,a)}x.globalAlpha=1;
// sous
SOUS.forEach((S,t)=>{const q=[];T.s.forEach((v,i)=>{if(v===t+1)q.push(i)});if(!q.length)return;const P=(r,n,z=1)=>{x.beginPath();for(const i of q){if(H(i*3+n)>z)continue;const[a,e]=kat(i),u=a+(H(i+n)-.5)*9,w=e+(H(i+n+400)-.5)*9,R=r+H(i*7+n)*5;x.moveTo(u+R,w);x.arc(u,w,R,0,7)}x.fill()};x.fillStyle=ora(S[1],'#3a1006',.22+.1*b);P(20,0);x.fillStyle=ora(S[1],'#5a1a08',b*.12);P(17.500,0);x.fillStyle=S[2];x.globalAlpha=.5;P(4,1300,.4);x.globalAlpha=1;
x.beginPath();for(const i of q)if(H(i*5)<.3){const[a,e]=kat(i),g=Math.atan2(e,a),R=Math.hypot(a,e);x.moveTo(Math.cos(g)*R,Math.sin(g)*R);x.arc(0,0,R,g,g+22/Math.max(40,R))}x.strokeStyle=S[2];x.globalAlpha=.75;x.lineWidth=5;x.lineCap='round';x.stroke();x.globalAlpha=1});
// pishloq: avval qirindi, keyin erigan
const er=cheg((b-.12)/.5,0,1);PISH.forEach((S,t)=>{const q=[];T.p.forEach((v,i)=>{if(v===t+1)q.push(i)});if(!q.length)return;
if(er>0){const P=(r,n,z=1,k=6)=>{x.beginPath();for(const i of q){if(H(i*3+n)>z)continue;const[a,e]=kat(i),u=a+(H(i+n)-.5)*12,w=e+(H(i+n+400)-.5)*12,R=r+H(i*7+n)*k;x.moveTo(u+R,w);x.arc(u,w,R,0,7)}x.fill()};const gr=ora(S[1],'#f2b13c',cheg((b-.45)*.75,0,.5));x.globalAlpha=er;x.fillStyle=S[3];P(9+9*er,700,.93);TR(x,()=>{x.translate(-1.500,-2.500);x.fillStyle=gr;P(7+9.500*er,700,.93)});x.fillStyle=S[2];x.globalAlpha=er*.7;P(3,1900,.45,5);
x.globalAlpha=cheg((b-.55)*1.7,0,.85);x.fillStyle='#d98324';P(2.500,2300,.3,6);x.globalAlpha=cheg((b-.85)*1.6,0,.8);x.fillStyle='#9c4d12';P(1,2300,.24,4);x.globalAlpha=1}
if(er<1){x.globalAlpha=1-er;const L=n=>{x.beginPath();for(const i of q){const[a,e]=kat(i);for(let j=0;j<6;j++){if(n!==2?0:j%2)continue;const k=i*6+j,u=a+(H(k)-.5)*30,w=e+(H(k+3000)-.5)*30,g=H(k+6000)*PI,l=7+H(k+900)*6,z=(H(k+70)-.5)*8;x.moveTo(u-Math.cos(g)*l,w-Math.sin(g)*l);x.quadraticCurveTo(u-Math.sin(g)*z,w+Math.cos(g)*z,u+Math.cos(g)*l,w+Math.sin(g)*l)}}x.stroke()};x.lineCap='round';x.lineWidth=6.500;x.strokeStyle=S[3];TR(x,()=>{x.translate(1,2);L(0)});x.lineWidth=5;x.strokeStyle=S[1];L(1);x.lineWidth=2;x.strokeStyle=S[2];L(2);x.globalAlpha=1}});
// do'mboq cheti
x.lineJoin='round';const st=(w,c,a=1)=>{x.globalAlpha=a;x.lineWidth=w;x.strokeStyle=c;x.stroke(p)};const z=1-yum;st(et*2+7,'#5a1a08',.2*z);st(et*2,soy,z);st(et*1.8,qir,z);TR(x,()=>{x.translate(-1.500,-2.500);st(et*1.15,yor,.95*z);});st(et*.55,qir,z);st(et*.24,soy,.8);x.globalAlpha=1;
if(b>.35)for(let i=0;i<58;i++){const a=H(i+200)*2*PI,d=rad(T.r,a)-5-H(i+300)*(et-9),k=H(i+500);x.globalAlpha=cheg((b-.35)*(.35+k*.5),0,.8);oval(x,Math.cos(a)*d,Math.sin(a)*d,4+k*9,2.500+k*4,ora(X[4],'#3c1405',cheg(b-.9,0,.6)),null,0,a+PI/2)}x.globalAlpha=1});
yol(x,p,null,ora(soy,'#5a2a10',.35),3);
for(const u of T.u)masChiz(x,u);
if(b>.1){x.globalCompositeOperation='source-atop';x.globalAlpha=cheg(b*.13,0,.2);x.fillStyle='#8a3a08';x.fillRect(-PL,-PL,PL*2,PL*2);x.globalAlpha=cheg(b*.2,0,.25);for(const u of T.u){x.beginPath();x.ellipse(u.x-UR[u.t]*.25,u.y-UR[u.t]*.35,UR[u.t]*.3,UR[u.t]*.14,-.6,0,7);x.fillStyle='#fff';x.fill()}}
return c}
const bolaklar=T=>{const r=T.k.flatMap(a=>[a,a+PI]).map(a=>a%(2*PI)).sort((a,b)=>a-b);return r.map((a,i)=>[a,i<r.length-1?r[i+1]:r[0]+2*PI])};
const takozYol=([a,b],R=PL*1.5)=>{const p=new Path2D;p.moveTo(0,0);for(let i=0;i<=8;i++){const g=a+(b-a)*i/8;p.lineTo(Math.cos(g)*R,Math.sin(g)*R)}p.closePath();return p};

/* ---------- orqa: ko'k stol, yog'och taxta ---------- */
function stolChiz(x,W,H_,s,ox,oy,tep=0){x.fillStyle='#2464ad';x.fillRect(0,0,W,H_);const n=Math.ceil(W*H_/5200);for(let i=0;i<n;i++){const a=H(i+.3)*W,b=H(i+77.1)*H_,r=(3+H(i+5)*9)*Math.max(.7,Math.min(1.4,s*1.3));if(b<tep)continue;x.save();x.translate(a,b);x.rotate(H(i+9)*7);x.beginPath();x.moveTo(-r,0);x.lineTo(-r*.2,-r*.7);x.lineTo(r,-r*.2);x.lineTo(r*.3,r*.6);x.closePath();x.fillStyle=['#3f7fc6','#1b5294','#7fb0e2','#f7e3bd','#3f7fc6'][i%5];x.fill();x.restore()}
x.save();x.translate(ox,oy);x.scale(s,s)}
function taxtaChiz(x){x.globalAlpha=.25;x.beginPath();x.roundRect(-44,200,104,330,40);x.fillStyle='#06203f';x.fill();doira(x,8,14,274,'#06203f');x.globalAlpha=1;x.beginPath();x.roundRect(-50,190,100,330,40);x.fillStyle='#b87836';x.fill();x.beginPath();x.roundRect(-50,190,100,322,40);x.fillStyle='#dba261';x.fill();doira(x,0,4,274,'#b87836');doira(x,0,-2,273,'#dba261');
TR(x,()=>{x.beginPath();x.arc(0,-2,273,0,7);x.clip();for(let i=0;i<5;i++){x.fillStyle=i%2?'#e3ae70':'#d69a57';x.fillRect(-280+i*112,-280,112,560)}x.strokeStyle='#c4874a';x.lineWidth=3;for(let i=0;i<14;i++){const a=-262+i*40,k=(H(i)-.5)*22;x.beginPath();x.moveTo(a,-280);x.bezierCurveTo(a+k,-100,a-k,90,a+k*.6,280);x.stroke()}});
x.globalAlpha=.5;for(let i=0;i<90;i++){const a=H(i+20)*7,d=120+H(i+60)*140;oval(x,Math.cos(a)*d,Math.sin(a)*d,2+H(i)*6,1.500+H(i+3)*3.500,'#fff3dc',null,0,a)}x.globalAlpha=1}
/* ---------- pechka ---------- */
function pechkaChiz(x,W,H_,t,qizil){const s=Math.max(W/620,H_/760)*1,cx=W/2,cy=H_*.5;x.fillStyle='#8f3c22';x.fillRect(0,0,W,H_);const bw=92*s,bh=38*s;for(let j=-1;j<H_/bh+1;j++)for(let i=-1;i<W/bw+2;i++){const a=cx+(i-Math.ceil(W/bw/2))*bw+(j%2?bw/2:0),k=i*31+j*7;x.fillStyle=['#c8603a','#d16d44','#bd5531','#c8603a'][Math.floor(H(k)*4)];x.beginPath();x.roundRect(a+2*s,j*bh+2*s,bw-4*s,bh-4*s,5*s);x.fill()}
x.save();x.translate(cx,cy);const q=Math.min(W/620,H_/620);x.scale(q,q);const ark=(w,h)=>{const p=new Path2D;p.moveTo(-w,190);p.lineTo(-w,-h+w*.72);p.bezierCurveTo(-w,-h-w*.1,w,-h-w*.1,w,-h+w*.72);p.lineTo(w,190);p.closePath();return p};
yol(x,ark(300,215),'#f0c48a');x.save();x.clip(ark(300,215));for(let i=0;i<=16;i++){const a=PI+i/16*PI;yol(x,`M${Math.cos(a)*150} ${40+Math.sin(a)*120}L${Math.cos(a)*420} ${40+Math.sin(a)*330}`,null,'#8f3c22',5)}yol(x,'M-320 110H320M-320 40H-240M320 40H240',null,'#8f3c22',5);x.restore();
const ic=ark(250,165);yol(x,ic,'#2b0d08');x.save();x.clip(ic);let g=x.createRadialGradient(0,20,20,0,40,290);g.addColorStop(0,'#ff9a2e');g.addColorStop(.45,'#b43a12');g.addColorStop(1,'#2b0d08');x.globalAlpha=.75+.12*Math.sin(t*7)+.06*Math.sin(t*17);x.fillStyle=g;x.fillRect(-300,-300,600,520);x.globalAlpha=1;
x.fillStyle='#6d3a25';x.beginPath();x.ellipse(0,210,400,190,0,0,7);x.fill();g=x.createLinearGradient(0,30,0,190);g.addColorStop(0,'#ffb04a');g.addColorStop(1,'#ffb04a00');x.globalAlpha=.55;x.fillStyle=g;x.fill();x.globalAlpha=1;
for(let i=0;i<9;i++){const a=-212+i*53,h=(70+40*H(i))*(1+.16*Math.sin(t*(6+i%4)+i*2)),w=34+H(i+4)*14,e=Math.sin(t*5+i)*9,y=Math.abs(a)*.12+34;for(const[k,c]of[[1,'#f0501a'],[.72,'#ff9420'],[.42,'#ffe27a']])yol(x,`M${a-w*k} ${y}C${a-w*k} ${y-h*k*.5} ${a+e-6} ${y-h*k*.6} ${a+e} ${y-h*k}C${a+e+4} ${y-h*k*.6} ${a+w*k} ${y-h*k*.4} ${a+w*k} ${y}Z`,c)}
for(const[a,b,r]of[[-190,62,.1],[-70,48,-.08],[70,48,.1],[190,62,-.12]])TR(x,()=>{x.translate(a,b-6);x.rotate(r);x.beginPath();x.roundRect(-58,-11,116,22,10);x.fillStyle='#4f2413';x.fill();yol(x,'M-46-3H30',null,'#ff8a2a',3)});x.restore();x.restore();return q}
/* ---------- quti ---------- */
function qutiChiz(x,T,Q,FNT){// Q: 0 yopiq .. 1 ochiq
x.globalAlpha=.3;x.fillStyle='#06203f';x.beginPath();x.roundRect(-274,-258,566,566,18);x.fill();x.globalAlpha=1;x.beginPath();x.roundRect(-282,-282,564,564,14);x.fillStyle='#b88350';x.fill();x.beginPath();x.roundRect(-268,-268,536,536,8);x.fillStyle='#f0cf9f';x.fill();x.strokeStyle='#d9ae76';x.lineWidth=4;x.stroke();
if(Q>0&&T.til||T.kim){x.fillStyle='#c42d18';x.textAlign='center';x.textBaseline='middle';matnChiz(x,T.til||'Yoqimli ishtaha!',0,-14,400,38,FNT);if(T.kim){x.font='600 26px Rubik,sans-serif';x.fillText('— '+T.kim,0,150)}}}
function matnChiz(x,m,a,b,w,k,F){let L;for(;k>16;k-=2){x.font=`400 ${k}px ${F}`;L=[''];for(const z of m.split(' ')){const n=(L.at(-1)+' '+z).trim();if(x.measureText(n).width>w&&L.at(-1))L.push(z);else L[L.length-1]=n}if(L.every(l=>x.measureText(l).width<=w)&&L.length*k*1.35<w*.62)break}L.forEach((l,i)=>x.fillText(l,a,b+(i-(L.length-1)/2)*k*1.35))}
function qopqoqChiz(x,T,Q,FNT){const k=Math.cos(Q*PI*.93);x.save();x.translate(0,-284);x.scale(1+.06*Math.sin(Q*PI),k);x.beginPath();x.roundRect(-286,0,572,572,14);x.fillStyle=k>0?'#fff3dc':'#e3b983';x.fill();x.strokeStyle='#c9975c';x.lineWidth=4;x.stroke();
if(k>0){x.beginPath();x.roundRect(-262,24,524,524,8);x.strokeStyle='#d8341f';x.lineWidth=8;x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#d8341f';x.font=`400 76px ${FNT}`;x.fillText('Pitsa',0,110);x.fillText('keldi!',0,190);TR(x,()=>{x.translate(0,345);x.rotate(.12);yol(x,'M-96-62Q0-112 96-62L8 108Q0 118-8 108Z','#d8341f');yol(x,'M-72-46Q0-82 72-46L0 92Z','#fff3dc');for(const[a,b,r]of[[-26,-36,17],[28,-32,15],[2,12,16]])doira(x,a,b,r,'#d8341f')});if(T.kim){x.font='700 32px Rubik,sans-serif';x.fillText('Yasagan: '+T.kim,0,500)}}x.restore()}
