// Munchoqlar: ro'yxat, rasm (canvas), ip egri chizig'i, havola kodi
const R1=n=>Math.round(n*10)/10,cheg=(n,a,b)=>Math.max(a,Math.min(b,n));
const ara=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const och=(c,t)=>ara(c,'#ffffff',t),toq=(c,t)=>ara(c,'#1a0b2e',t);
const RANG=[['#fdf8f0','Oq'],['#ff9ec0','Pushti'],['#ee2f6b','Malina'],['#d91f2e','Qizil'],['#8c1238','Anor'],['#ff7d2b','Apelsin'],['#ffc928','Sariq'],['#b9dc3f','Laym'],['#1f9d57','Yashil'],['#8fe0c9','Yalpiz'],['#12b5bd','Feruza'],['#86c9ff','Osmon'],['#2361e0','Ko‘k'],['#c3abff','Lavanda'],['#7d3fc9','Binafsha'],['#7c4a2d','Jigarrang'],['#25202b','Qora'],['#e0aa3e','Tilla',1],['#bcc4d0','Kumush',1],['#e39a86','Pushti tilla',1]];
// nomi, ip bo'ylab eni
const MUN=[['Shar',32],['Marvarid',30],['Kichik munchoq',16],['Kristall',30],['Shisha shar',32],['Yaltiroq shar',32],['Yulduz',33],['Yurak',33],['Gul',34],['Halqa',11],['Yo‘l-yo‘l shar',32],['Nuqtali shar',32],['Ko‘zmunchoq',32],['Atlas naycha',44],['Ingichka naycha',34],['Kapalak',36],['Mushukcha',36],['Atirgul',34]];
const OSM=['Yurak','Yulduz','Oy','Tomchi','Kapalak','Moychechak','Kalit','Qulf','Mushukcha','Gilos','Toj','Qor parchasi','Anor','Tumor'];
const HARF=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','O‘','G‘',...'0123456789','♥','&'];
const IP=[['#f4e3c1','Oq-sariq'],['#ffffff','Oq'],['#e0aa3e','Tilla'],['#c4ccd8','Kumush'],['#ff7fab','Pushti'],['#e2263f','Qizil'],['#35b6c4','Feruza'],['#1d1a24','Qora']];
// munchoq: {k:0 munchoq|1 osma|2 harf, t, c}
const eni=b=>b.k===0?MUN[b.t][1]:b.k===1?16:29;
const nomi=b=>b.k===0?MUN[b.t][0]:b.k===1?OSM[b.t]:HARF[b.t];

/* ---------- rasm ---------- */
const P=s=>new Path2D(s);
const yulduzP=(n,r,q,a=-90)=>{let s='';for(let i=0;i<n*2;i++){const t=(a+i*180/n)*Math.PI/180,d=i%2?q:r;s+=(i?'L':'M')+R1(Math.cos(t)*d)+' '+R1(Math.sin(t)*d)}return P(s+'Z')};
const doira=(r,x=0,y=0)=>{const p=new Path2D();p.arc(x,y,r,0,7);return p};
const YUR=P('M0 14C-21 0-18-14-9-14-4-14-1-11 0-7 1-11 4-14 9-14 18-14 21 0 0 14Z');
function bo(c,q,r,m){let g;if(m){g=c.createLinearGradient(-r*.7,-r,r*.7,r);[[0,och(q,.75)],[.28,q],[.46,toq(q,.42)],[.6,q],[.78,och(q,.7)],[1,toq(q,.3)]].forEach(s=>g.addColorStop(...s))}
else{g=c.createRadialGradient(-r*.35,-r*.42,r*.05,0,0,r*1.12);[[0,och(q,.6)],[.35,q],[.72,toq(q,.1)],[1,toq(q,.42)]].forEach(s=>g.addColorStop(...s))}return g}
const el=(c,x,y,a,b,w=0,f='#fff',o=1)=>{c.save();c.globalAlpha*=o;c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,w,0,7);c.fill();c.restore()};
const chz=(c,p,f,w,o=1)=>{c.save();c.globalAlpha*=o;c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof p==='string'?P(p):p);c.restore()};
const ich=(c,p,f)=>{c.save();c.clip(p);f();c.restore()};
const yalt=(c,r)=>{el(c,-r*.36,-r*.46,r*.3,r*.17,-.6,'#fff',.9);el(c,r*.34,r*.5,r*.3,r*.12,-.7,'#fff',.22)};
// tekis shakl: qirrali, yaltiroq
function shakl(c,p,q,r,m){c.lineJoin='round';c.fillStyle=c.strokeStyle=bo(c,q,r,m);c.lineWidth=3;c.fill(p);c.stroke(p);ich(c,p,()=>{c.translate(1.6,2.2);chz(c,p,'#fff',2.6,.55);c.translate(-3.4,-4.6);chz(c,p,toq(q,.6),3,.28)})}
const shar=(c,q,r,m,f)=>{const p=doira(r);c.fillStyle=bo(c,q,r,m);c.fill(p);if(f){ich(c,p,f);const g=c.createRadialGradient(-r*.3,-r*.35,r*.2,0,0,r*1.08);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(26,11,46,.45)');c.fillStyle=g;c.fill(p)}yalt(c,r)};
const aks=q=>{const[r,g,b]=[1,3,5].map(i=>parseInt(q.substr(i,2),16));return r*.3+g*.59+b*.11>150};
const gul=(c,n,r,q,f,x=0,y=0)=>{for(let i=0;i<n;i++){c.save();c.translate(x,y);c.rotate(i*2*Math.PI/n);el(c,0,-r*.62,r*.36,r*.42,0,toq(q,.28));el(c,-.5,-r*.63,r*.32,r*.38,0,q);el(c,-r*.1,-r*.72,r*.1,r*.17,0,'#fff',.45);c.restore()}el(c,x,y,r*.3,r*.3,0,toq(f,.25));el(c,x-.5,y-.6,r*.25,r*.25,0,f)};
const qanot=(c,q,m)=>{for(const i of[-1,1]){c.save();c.scale(i,1);shakl(c,P('M2-1C5-15 20-17 19-8 18 0 9 1 2 1Z'),q,17,m);shakl(c,P('M2 2C10 1 16 5 13 11 9 16 3 10 2 4Z'),m?q:och(q,.3),14,m);el(c,13,-8,2.4,2.4,0,'#fff',.8);c.restore()}chz(c,'M0-8V9','#2a1a35',3.4);chz(c,'M0-8Q-2-13-6-14M0-8Q2-13 6-14','#2a1a35',1.4)};
const mushuk=(c,q,m)=>{for(const i of[-1,1])shakl(c,P(`M${i*14}-4L${i*13}-17 ${i*3}-11Z`),q,16,m);const p=new Path2D();p.ellipse(0,1,16,13.5,0,0,7);c.fillStyle=bo(c,q,16,m);c.fill(p);const k=aks(q)?'#2a1a35':'#fff';for(const i of[-1,1]){el(c,i*6,0,2,2.7,0,k);el(c,i*10.5,5,2.6,1.7,0,'#ff6f96',.6);chz(c,`M${i*12} 2L${i*19} 0M${i*12} 5L${i*19} 6`,k,1,.6)}el(c,0,4,1.8,1.3,0,'#ff6f96');chz(c,'M0 5Q-2 8-4 7M0 5Q2 8 4 7',k,1.3);el(c,-6,-7,5,2.4,-.4,'#fff',.4)};
const MR=[
(c,q,m)=>shar(c,q,16,m),
(c,q,m)=>{const a=m?q:och(q,.35),g=c.createRadialGradient(-5,-6,1,0,0,16.5);[[0,'#ffffff'],[.3,och(a,.35)],[.62,a],[.84,ara(toq(a,.28),'#c98fd0',.25)],[1,ara(a,'#ffe9d0',.3)]].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fill(doira(15));el(c,-5,-6,4,3,-.6,'#fff',.95)},
(c,q,m)=>{const p=new Path2D();p.ellipse(0,0,8,8.6,0,0,7);c.fillStyle=bo(c,q,8.6,m);c.fill(p);el(c,-2.6,-3.6,2.5,1.5,-.5,'#fff',.9)},
(c,q)=>{const T=[[-15,-5],[-8,-15],[8,-15],[15,-5],[15,5],[8,15],[-8,15],[-15,5]],I=T.map(t=>[t[0]*.5,t[1]*.5]),f=[.35,.75,.1,-.15,-.42,-.2,.2,.55];T.forEach((t,i)=>{const n=(i+1)%8,v=f[i];c.fillStyle=c.strokeStyle=v>0?och(q,v):toq(q,-v);c.lineWidth=.6;const p=P(`M${t}L${T[n]}L${I[n]}L${I[i]}Z`);c.fill(p);c.stroke(p)});c.fillStyle=och(q,.28);c.fill(P('M'+I.join('L')+'Z'));c.fillStyle='#fff';c.globalAlpha=.85;c.fill(P(`M${I[0]}L${I[1]}L3-7L-5 2Z`));c.globalAlpha=1;c.translate(-8,-9);c.fill(yulduzP(4,6,1.3))},
(c,q)=>{const p=doira(16),g=c.createRadialGradient(5,7,1,0,0,16);g.addColorStop(0,och(q,.7)+'d0');g.addColorStop(.5,q+'80');g.addColorStop(.86,q+'b8');g.addColorStop(1,toq(q,.3)+'f0');c.fillStyle=g;c.fill(p);chz(c,'M-11 6Q-2 15 9 8','#fff',2.6,.55);el(c,-6,-8,5.5,3,-.6,'#fff',.95)},
(c,q,m)=>shar(c,q,16,m,()=>{let a=7;const r=()=>(a=a*16807%2147483647)/2147483647;for(let i=0;i<70;i++){c.fillStyle=['#fff',och(q,.6),toq(q,.35),och(q,.35)][i%4];c.globalAlpha=.5+r()*.5;const x=r()*32-16,y=r()*32-16,d=.8+r()*1.7;c.fill(P(`M${x} ${y-d}L${x+d} ${y}L${x} ${y+d}L${x-d} ${y}Z`))}c.globalAlpha=1}),
(c,q,m)=>shakl(c,yulduzP(5,16.5,8.6),q,16,m),
(c,q,m)=>{shakl(c,YUR,q,16,m);el(c,-8,-8,3.6,2.2,-.7,'#fff',.85)},
(c,q)=>gul(c,6,18,q,aks(q)&&q!=='#ffc928'?'#ffc928':'#fff3c4'),
(c,q,m)=>{const p=new Path2D();p.roundRect(-5,-15,10,30,4.5);const g=c.createLinearGradient(0,-15,0,15);(m?[[0,toq(q,.2)],[.2,och(q,.8)],[.45,q],[.6,toq(q,.4)],[.85,och(q,.45)],[1,toq(q,.4)]]:[[0,q],[.22,och(q,.7)],[.45,q],[1,toq(q,.45)]]).forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fill(p);chz(c,'M-2-13V13',toq(q,.5),.8,.35);chz(c,'M2-13V13',toq(q,.5),.8,.35)},
(c,q,m)=>shar(c,q,16,m,()=>{for(const x of[-11,0,11])chz(c,`M${x}-18Q${x*1.5} 0 ${x} 18`,aks(q)?'#ffffff':'#fff6df',4.5,1);if(aks(q)&&q==='#fdf8f0')for(const x of[-11,0,11])chz(c,`M${x}-18Q${x*1.5} 0 ${x} 18`,'#ee2f6b',4.5)}),
(c,q,m)=>shar(c,q,16,m,()=>{const f=q==='#fdf8f0'?'#2361e0':'#fff6df';for(const[x,y]of[[0,0],[-9,-6],[9,-6],[-9,7],[9,7],[0,-12],[0,12],[-15,0],[15,0]])el(c,x,y,2.9,2.9,0,f)}),
(c,q,m)=>shar(c,q,16,m,()=>{el(c,0,0,10.5,10.5,0,'#fff');el(c,0,0,7.2,7.2,0,q==='#2361e0'?'#7cc8ff':'#4aa8f0');el(c,0,0,4,4,0,'#15122b')}),
(c,q)=>{const p=new Path2D();p.roundRect(-21,-11,42,22,6);c.fillStyle=q;c.fill(p);ich(c,p,()=>{for(const x of[-21,0,21]){for(const[a,b,f]of[[12,13,'#fff6df'],[8.5,9.5,q==='#d91f2e'||q==='#ee2f6b'?'#2361e0':'#d91f2e'],[4.5,5.5,'#ffc928']]){let s='';for(let i=0;i<=8;i++){const t=i/8,w=a*(1-Math.abs(t*2-1))+(i%2?1.3:-.6);s+=`L${x+Math.max(0,w)} ${-b+2*b*t}`}let z='';for(let i=8;i>=0;i--){const t=i/8,w=a*(1-Math.abs(t*2-1))+(i%2?1.3:-.6);z+=`L${x-Math.max(0,w)} ${-b+2*b*t}`}c.fillStyle=f;c.fill(P('M'+(s+z).slice(1)+'Z'))}}const g=c.createLinearGradient(0,-11,0,11);[[0,'rgba(255,255,255,0)'],[.2,'rgba(255,255,255,.6)'],[.4,'rgba(255,255,255,0)'],[1,'rgba(26,11,46,.5)']].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fillRect(-22,-12,44,24)});for(const x of[-20,20]){c.fillStyle='#e0aa3e';const k=new Path2D();k.roundRect(x-2.5,-11.5,5,23,2);c.fill(k);el(c,x,-6,1.3,3,0,'#fff',.7)}},
(c,q,m)=>{const p=new Path2D();p.roundRect(-16.5,-6.5,33,13,5.5);const g=c.createLinearGradient(0,-7,0,7);[[0,q],[.25,och(q,.75)],[.5,q],[1,toq(q,m?.45:.4)]].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fill(p)},
(c,q,m)=>{c.scale(.92,1);qanot(c,q,m)},
(c,q,m)=>{c.scale(.98,.98);mushuk(c,q,m)},
(c,q)=>{for(let i=0;i<5;i++){c.save();c.rotate(i*1.2566);el(c,0,-9,9.5,8,0,toq(q,.3));el(c,-.6,-9.6,8.6,7,0,q);c.restore()}el(c,0,0,10.5,10.5,0,toq(q,.22));el(c,-.5,-.8,9.4,9.2,0,och(q,.14));chz(c,'M-7 1C-6-8 6-8 6 0 6 5-2 6-2 1-2-2 2-2 2 0',toq(q,.42),2,.8);el(c,-8,-9,3,1.6,-.7,'#fff',.55)}];
const halqa=(c,q,m)=>{chz(c,doira(5.5,0,4),toq(m?q:'#e0aa3e',.25),3);chz(c,doira(5.5,0,4),och(m?q:'#e0aa3e',.3),1.6)};
// osma: ip 0,0 da, tanasi pastda
const OR=[
(c,q,m)=>{c.translate(0,27);c.scale(1.25,1.25);shakl(c,YUR,q,16,m);el(c,-8,-8,3.6,2.2,-.7,'#fff',.85)},
(c,q,m)=>{c.translate(0,30);shakl(c,yulduzP(5,21,10),q,21,m)},
(c,q,m)=>{c.translate(0,30);shakl(c,P('M5-19A19 19 0 1 0 16 11 16 16 0 0 1 5-19Z'),q,20,m);c.translate(8,-3);c.fillStyle=m?och(q,.5):'#ffc928';c.fill(yulduzP(5,6.5,3))},
(c,q)=>{c.translate(0,32);const p=P('M0-22C9-7 15 0 15 7A15 15 0 0 1-15 7C-15 0-9-7 0-22Z');c.fillStyle=q;c.fill(p);ich(c,p,()=>{[['M0-24L0-2-16 6-16-24Z',.5],['M0-24L0-2 16 6 16-24Z',.15],['M-16 6L0-2 0 24-16 24Z',-.12],['M16 6L0-2 0 24 16 24Z',-.35]].forEach(([d,v])=>{c.fillStyle=v>0?och(q,v):toq(q,-v);c.fill(P(d))});c.fillStyle=och(q,.35);c.fill(P('M0-6L8 5 0 15-8 5Z'))});chz(c,p,'#e0aa3e',2.4);el(c,-6,0,2,5,.4,'#fff',.8)},
(c,q,m)=>{c.translate(0,26);c.scale(1.25,1.25);qanot(c,q,m)},
(c,q)=>{c.translate(0,30);gul(c,9,24,q,aks(q)?'#ffc928':'#fff3c4')},
(c,q,m)=>{c.translate(0,9);chz(c,doira(8,0,8),toq(q,.4),6.5);chz(c,doira(8,0,8),q,4.6);chz(c,'M0 16V44M1 42H9M1 35H7',toq(q,.4),6.5);chz(c,'M0 16V44M1 42H9M1 35H7',q,4.6);chz(c,'M-6 4Q-3 0 1 .5M-1 18V42',och(q,.8),1.4,.9)},
(c,q,m)=>{chz(c,'M-8 26V18A8 8 0 0 1 8 18V26',toq(m?q:'#bcc4d0',.35),6);chz(c,'M-8 26V18A8 8 0 0 1 8 18V26',m?q:'#dfe4ec',3.6);c.translate(0,37);const p=new Path2D();p.roundRect(-15,-13,30,26,6);shakl(c,p,q,18,m);c.fillStyle=toq(q,.65);c.fill(P('M0-6A4 4 0 0 1 2 1L3.500 8H-3.500L-2 1A4 4 0 0 1 0-6Z'))},
(c,q,m)=>{c.translate(0,29);c.scale(1.2,1.2);mushuk(c,q,m)},
(c,q,m)=>{chz(c,'M0 9Q-9 16-10 32M0 9Q9 18 10 36','#2c8a45',2.6);c.fillStyle='#35a552';c.fill(P('M1 10C8 2 20 4 21 11 14 16 6 15 1 10Z'));for(const[x,y]of[[-10,38],[11,42]]){c.save();c.translate(x,y);shar(c,q,10.5,m);c.restore()}},
(c,q,m)=>{c.translate(0,28);shakl(c,P('M-20-12L-10-2 0-17 10-2 20-12 16 13H-16Z'),q,20,m);for(const[x,y]of[[-20,-13],[0,-18],[20,-13]]){c.save();c.translate(x,y);shar(c,och(q,.3),3.6,m);c.restore()}[['#ee2f6b',0],['#12b5bd',-9],['#12b5bd',9]].forEach(([f,x])=>el(c,x,7,2.7,2.7,0,f))},
(c,q)=>{c.translate(0,32);const d=[0,60,120].map(a=>{const t=a*Math.PI/180,x=Math.cos(t),y=Math.sin(t),z=(k,s)=>`M${x*12*k} ${y*12*k}L${x*19*k-y*6*s} ${y*19*k+x*6*s}`;return`M${-x*21} ${-y*21}L${x*21} ${y*21}`+z(1,1)+z(1,-1)+z(-1,1)+z(-1,-1)}).join('');chz(c,d,toq(q,.4),6);chz(c,d,q,3.8);chz(c,d,'#fff',1.2,.7);el(c,0,0,3.6,3.6,0,'#fff')},
(c,q,m)=>{c.translate(0,31);c.fillStyle=toq(q,.15);c.fill(P('M-7-13L-9-22-3-17 0-23 3-17 9-22 7-13Z'));shar(c,q,17,m);const p=P('M-3-8C8-12 15-2 11 7 5 14-6 11-7 3-8-3-7-6-3-8Z');c.fillStyle='#fff3d6';c.fill(p);ich(c,p,()=>{for(const[x,y]of[[-2,-4],[4,-5],[9,-2],[-4,2],[2,1],[8,4],[-1,7],[5,8]]){el(c,x,y,2.9,3.2,0,'#a80f34');el(c,x-.8,y-1,.9,.9,0,'#fff',.8)}})},
(c,q,m)=>{c.translate(0,24);const M=m?q:'#cfd6e0';shakl(c,P('M-22-10H22L0 20Z'),M,22,1);c.fillStyle=q;c.fill(P('M0-5L8 2 0 11-8 2Z'));chz(c,'M0-5L8 2 0 11-8 2Z',toq(M,.5),1.2);el(c,-2.5,0,1.8,1.3,-.6,'#fff',.9);for(const[x,y]of[[-14,5],[-7,14],[0,23],[7,14],[14,5]]){chz(c,`M${x*.9} ${y-4}V${y+4}`,toq(M,.3),1.6);el(c,x*.9,y+6,2.6,2.6,0,q)}}];
let SHRIFT='Onest,system-ui,sans-serif';
function harfR(c,t,q,m){const p=new Path2D();p.roundRect(-14,-14,28,28,7);const g=c.createLinearGradient(-8,-14,8,14);g.addColorStop(0,'#fff');g.addColorStop(.7,'#f6eee3');g.addColorStop(1,'#cdbfb4');c.fillStyle=g;c.fill(p);chz(c,'M-9-11.500H7',"#fff",2,.9);chz(c,'M-10 12.500H10','#8d7a78',1.6,.35);c.fillStyle=m?toq(q,.18):q==='#fdf8f0'?'#25202b':aks(q)?toq(q,.22):q;const h=HARF[t];if(h==='♥'){c.save();c.scale(.66,.66);c.fill(YUR);c.restore();return}c.font=`700 ${h.length>1?18:20}px ${SHRIFT}`;c.textAlign='center';c.textBaseline='alphabetic';c.fillText(h,0,7.2)}
function munR(c,b){const[q,,m]=RANG[b.c];c.save();if(b.k===0)MR[b.t](c,q,m);else if(b.k===2)harfR(c,b.t,q,m);else{halqa(c,q,m);OR[b.t](c,q,m)}c.restore()}
// tayyor rasm xotirasi
let omb=new Map();
function surati(b,k){k=Math.max(.2,Math.round(k*20)/20);const n=`${b.k}.${b.t}.${b.c}.${k}`;let s=omb.get(n);if(!s){if(omb.size>500)omb.clear();const h=b.k===1?64:26,w=30;s=document.createElement('canvas');s.width=Math.ceil(w*2*k);s.height=Math.ceil((26+h)*k);const c=s.getContext('2d');c.scale(k,k);c.translate(w,26);munR(c,b);omb.set(n,s)}return s}

/* ---------- egri chiziq ---------- */
function egri(f,n=500){const p=[];let L=0;for(let i=0;i<=n;i++){const[x,y]=f(i/n);if(i)L+=Math.hypot(x-p[i-1].x,y-p[i-1].y);p.push({x,y,l:L})}
const ol=s=>{s=cheg(s,0,L);let a=0,b=n;while(b-a>1){const m=a+b>>1;p[m].l<=s?a=m:b=m}const A=p[a],B=p[b],d=B.l-A.l||1,t=(s-A.l)/d;return{x:A.x+(B.x-A.x)*t,y:A.y+(B.y-A.y)*t,tx:(B.x-A.x)/d,ty:(B.y-A.y)/d}};
return{p,L,ol,yaqin(x,y){let m=1e9,s=0;for(const q of p){const d=Math.hypot(q.x-x,q.y-y);if(d<m){m=d;s=q.l}}return{d:m,s}}}}
const par=(a,b,x0=0,y0=0)=>egri(t=>{const x=(t*2-1)*a;return[x0+x,y0+b*(1-(t*2-1)**2)]});
const ISH=[par(168,172),par(160,335)];

/* ---------- zanjirni chizish: har bir munchoq {k,t,c,s,q (burchak)} ---------- */
function zanjir(c,A,E,o){const{k=1,px=1,ip,orta=E.L/2,asl=0,soya=.3,tur}=o,J=s=>orta+(s-asl)*k;
const yol=(dx,dy)=>{c.beginPath();E.p.forEach((q,i)=>i?c.lineTo(q.x+dx,q.y+dy):c.moveTo(q.x+dx,q.y+dy))};
c.save();c.lineCap='round';yol(2*k,4*k);c.strokeStyle='#150a24';c.globalAlpha=soya;c.lineWidth=3.4*k;c.stroke();c.globalAlpha=1;yol(0,0);c.strokeStyle=toq(ip,.4);c.lineWidth=3.6*k;c.stroke();yol(0,0);c.strokeStyle=ip;c.lineWidth=2.4*k;c.stroke();c.restore();
const L=A.filter(b=>{const s=J(b.s);return s>=0&&s<=E.L}).map(b=>({b,...E.ol(J(b.s))}));
const bir=(v,sy)=>{const b=v.b,i=surati(b,k*px);c.save();if(sy){c.translate(v.x+3*k,v.y+5*k);c.globalAlpha=soya*.9;if(b.k===1)c.translate(0,0)}else c.translate(v.x,v.y);c.rotate(b.k===1?(b.q||0):Math.atan2(v.ty,v.tx));const g=b.g==null?1:.4+.6*b.g;c.scale(k*g,k*g);
if(sy){c.fillStyle='#150a24';c.beginPath();if(b.k===1)c.ellipse(0,30,17,20,0,0,7);else c.ellipse(0,0,eni(b)/2,b.t===2&&!b.k?8:b.t===14&&!b.k?6:15,0,0,7);c.fill()}else c.drawImage(i,-30,-26,i.width/(Math.max(.2,Math.round(k*px*20)/20)),i.height/(Math.max(.2,Math.round(k*px*20)/20)));c.restore()};
L.forEach(v=>bir(v,1));L.filter(v=>v.b.k!==1).forEach(v=>bir(v));L.filter(v=>v.b.k===1).forEach(v=>bir(v))}
// zich joylash: o'rtasi 0
function zich(A){let s=0;const o=A.map(b=>{const w=eni(b);s+=w;return{k:b.k,t:b.t,c:b.c,s:s-w/2,q:b.q||0,v:b.v||0}});o.forEach(b=>b.s-=s/2);return o}

/* ---------- havola kodi ---------- */
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const kodla=W=>{let s='';const b=(v,n)=>{s+=v.toString(2).padStart(n,'0')};b(1,3);b(W.tur,1);b(W.ip,3);b(W.A.length,7);for(const m of W.A){b(m.k,2);b(m.t,6);b(m.c,5)}const t=new TextEncoder().encode(W.kim+'\n'+W.til);b(t.length,9);for(const x of t)b(x,8);let o='';for(let i=0;i<s.length;i+=6)o+=A64[parseInt(s.substr(i,6).padEnd(6,'0'),2)];return o};
function ochKod(s){try{const B=[...s].map(c=>{const v=A64.indexOf(c);if(v<0)throw 0;return v.toString(2).padStart(6,'0')}).join('');let p=0;const d=(n,m=1e9)=>{if(p+n>B.length)throw 0;const v=parseInt(B.substr(p,n),2);p+=n;if(v>m)throw 0;return v};
if(d(3)!==1)throw 0;const W={tur:d(1),ip:d(3),A:[]};for(let n=d(7);n--;){const k=d(2,2);W.A.push({k,t:d(6,[MUN,OSM,HARF][k].length-1),c:d(5,RANG.length-1)})}
if(!W.A.length||W.A.reduce((a,b)=>a+eni(b),0)>ISH[W.tur].L+1)throw 0;const t=[];for(let n=d(9);n--;)t.push(d(8));const[a,b='']=new TextDecoder().decode(new Uint8Array(t)).split('\n');W.kim=a.slice(0,18);W.til=b.slice(0,90);return W}catch(e){return null}}

/* ---------- qiz va qo'l (SVG) ---------- */
const TERI='#f3c9ab',QIR=ara(TERI,'#5a1d10',.42);
const BARMOQ=[[118,590,-17,262,74],[216,560,-7,372,84],[318,552,1,408,88],[420,566,10,368,85],[432,780,20,345,98]];
const barmoq=(L,w)=>{const a=w/2;return`M${-a*1.02} 40C${-a} ${-L*.2} ${-a*.9} ${-L*.3} ${-a*.95} ${-L*.45}C${-a*.99} ${-L*.56} ${-a*.86} ${-L*.66} ${-a*.87} ${-L+a*.95}C${-a*.87} ${-L+a*.25} ${-a*.5} ${-L} 0 ${-L}S${a*.87} ${-L+a*.25} ${a*.87} ${-L+a*.95}C${a*.86} ${-L*.66} ${a*.99} ${-L*.56} ${a*.95} ${-L*.45}C${a*.9} ${-L*.3} ${a} ${-L*.2} ${a*1.02} 40Z`};
const KAFT='M78 566C96 530 150 548 168 540C190 524 240 528 268 520C300 508 350 516 372 524C410 528 452 538 458 580C460 612 462 640 470 672C484 720 486 760 476 830C480 900 450 960 444 1100L456 1500H130L142 1100C146 960 120 850 100 760C84 690 66 620 78 566Z';
function qolSvg(){const sh=BARMOQ.map(([x,y,a,L,w])=>`<path d="${barmoq(L,w)}" transform="translate(${x} ${y}) rotate(${a})"/>`).join('')+`<path d="${KAFT}"/>`;
return`<g fill="${QIR}" stroke="${QIR}" stroke-width="5">${sh}</g><g fill="${TERI}">${sh}</g><path d="M400 1500C404 1200 424 1010 432 860C452 800 462 760 458 690L470 672C484 720 486 760 476 830C480 900 450 960 444 1100L456 1500Z" fill="${QIR}" opacity=".16"/><g fill="none" stroke="${QIR}" stroke-linecap="round"><g stroke-width="26" opacity=".09"><path d="M232 590Q240 700 262 800M322 580Q320 700 318 800M410 592Q396 700 372 800"/></g><path d="M166 552Q170 574 166 590M268 534Q270 556 268 572M371 538Q368 558 370 574" stroke-width="4" opacity=".4"/></g>`
+BARMOQ.map(([x,y,a,L,w],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-w*.29} ${-L+w*.72}V${-L+w*.36}Q${-w*.27} ${-L+w*.06} 0 ${-L+w*.05}T${w*.29} ${-L+w*.36}V${-L+w*.72}Q0 ${-L+w*.98} ${-w*.29} ${-L+w*.72}Z" fill="#ee2f6b"/><path d="M${-w*.17} ${-L+w*.68}V${-L+w*.34}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/><path d="M${-w*.25} ${-L*.47}Q0 ${-L*.47-9} ${w*.25} ${-L*.47}M${-w*.2} ${-L*.47+9}Q0 ${-L*.47+2} ${w*.2} ${-L*.47+9}" fill="none" stroke="${QIR}" stroke-width="2.600" opacity=".55"/></g>`).join('')}
function qizSvg(){const te=TERI,so='#dd9f7c',lab='#c4455f',sch='#4a2a20',ko='#2d6b57';const s=(d,o,w=3,c='#000')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`,ik=f=>f(171.5,1)+f(228.5,-1);
return`<path d="M200 102C118 102 108 180 113 258C117 322 100 352 84 420 74 470 92 500 112 520H288C308 500 326 470 316 420C300 352 283 322 287 258C292 180 282 102 200 102Z" fill="${sch}"/><path d="M168 250H232V345H168Z" fill="${te}"/><path d="M172 262H228V296Q206 306 172 278Z" fill="${so}" opacity=".55"/>
<path d="M168 300C168 334 146 344 108 354 56 368 30 430 22 900H378C370 430 344 368 292 354 254 344 232 334 232 300Z" fill="${te}"/>
<path d="M22 900C30 430 56 368 108 354 124 350 138 346 148 341 158 376 242 376 252 341 262 346 276 350 292 354 344 368 370 430 378 900Z" fill="#0f6b66"/><path d="M148 341C158 376 242 376 252 341" fill="none" stroke="#0a4f4d" stroke-width="7" stroke-linecap="round"/><path d="M148 339C158 373 242 373 252 339" fill="none" stroke="#3aa79c" stroke-width="2.500" stroke-linecap="round"/><path d="M96 450Q104 520 96 620M304 450Q296 520 304 620" stroke="#0a4f4d" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
<path d="M143 188C143 128 257 128 257 188C257 236 230 280 200 283C170 280 143 236 143 188Z" fill="${te}"/><path d="M257 188C257 236 230 280 200 283C224 262 240 232 241 176Z" fill="${so}" opacity=".26"/>
${ik(x=>`<ellipse cx="${x<200?163:237}" cy="234" rx="15" ry="9" fill="${lab}" opacity=".22"/>`)}
${ik((x,k)=>`<path d="M${x-19*k} 183Q${x-k} 174 ${x+14*k} 184" fill="none" stroke="${sch}" stroke-width="4" stroke-linecap="round"/><g transform="translate(${x} 205) scale(${-k} 1)"><path d="M-15 2Q-4-11 15-5Q9 8-3 8Q-11 7-15 2Z" fill="#FFFAF4"/><circle cy="-.5" r="7.600" fill="${ko}"/><circle cy="-.5" r="3.500" fill="#160e0a"/><circle cx="2.400" cy="-3.400" r="1.900" fill="#fff"/><path d="M-16 3Q-5-12 14-6L21-11" fill="none" stroke="#2a1a12" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>`)}
<path d="M202 206Q206 224 207 232Q202 239 194 235" fill="none" stroke="${so}" stroke-width="2.600" stroke-linecap="round"/><path d="M180 251Q193 249 200 251Q207 249 220 251Q211 268 200 268Q189 268 180 251Z" fill="${lab}"/><path d="M186 254Q200 258 214 254Q208 261 200 261Q192 261 186 254Z" fill="#fff"/>
<path d="M200 138C158 142 146 176 141 244C122 196 124 116 200 108C276 116 278 196 259 244C254 176 242 142 200 138Z" fill="${sch}"/>${s('M190 116C154 122 138 152 137 196',.2,4,'#fff')}${s('M214 117C246 124 260 150 263 190',.13,3,'#fff')}${s('M200 110V137',.12,2)}`}
// taqib ko'rish sahnalari: ko'rinadigan quti, ip chizig'i, kattaligi
const TAQ=[{svg:qolSvg,vb:[84,590,430,470],E:par(169,62,299,905),k:1.15},{svg:qizSvg,vb:[52,112,296,440],E:egri(t=>{const a=(t*2-1);return[200+80*Math.sin(a*Math.PI*.86),322+186*Math.cos(a*Math.PI/2)**.9]}),k:0}];
TAQ[1].k=TAQ[1].E.L/ISH[1].L;
