// Ko'ylak tikaman: bichimlar, matolar, bezaklar, qiz rasmi va havola kodi (hammasi canvas).
// Havolalar raqamlarni saqlaydi: BICHIM, MATO, RANG, IP, NARSA tartibini o'zgartirma, faqat oxiriga qo'sh.
const PI=Math.PI,cheg=(n,a,b)=>Math.max(a,Math.min(b,n)),lr=(a,b,t)=>a+(b-a)*t;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),ra=(h,a)=>`rgba(${hx(h)},${a})`,tus=(h,t)=>{const k=t<0?0:255;t=Math.abs(t);return'#'+hx(h).map(v=>Math.round(lr(v,k,t)).toString(16).padStart(2,0)).join('')};
const yorug=h=>{const[r,g,b]=hx(h);return(r*.3+g*.59+b*.11)/255};
const RANG=[['Qizil','#e23a3f'],['Pushti','#ff8fb4'],['Shaftoli','#ffb48c'],['Sariq','#ffcf3f'],['Yashil','#3fa66b'],['Yalpiz','#a4dfc6'],['Havorang','#8ccbf2'],['Ko‘k','#2f5fc4'],['Binafsha','#9a6ad6'],['Oq','#fff8ee'],['Jigarrang','#8f5a3c'],['Qora','#2b2a38']];
const IP=[['Oq','#ffffff'],['Sariq','#ffd23e'],['Qizil','#d9262e'],['Pushti','#ff6fa3'],['Yashil','#1f8f5a'],['Ko‘k','#2750b8'],['Binafsha','#7a45c0'],['Qora','#22212c']];
const BRANG=['#ffffff','#ffd23e','#f2a93b','#e5303a','#ff7fab','#9a5fd8','#3b76e0','#7cc9f0','#35a86c','#2a2937'];
const BICHIM=['Oddiy','Kloche','Uzun','Milliy','Malika','Burmali'],TSH=['A-shakl, kalta yeng','Keng etak, bufer yeng','Yergacha, uzun yeng','Keng va erkin','Juda keng etak','Ikki qavat etak'];
/* ---------- bichim: o'ng yarmi (x=300 buklama) ---------- */
const qo=(t,w)=>[58+.574*t+.819*w,194+.819*t-.574*w];
// buyruq: [nuqtalar..., belgi]; 2 son = chiziq, 4 = Q, 6 = C. belgi: 'y' yeng uchi (tikish boshlanadi), 'e' etak burchagi
const SH=[
 [[0,214],[20,212,33,200,37,180],[50,183,64,190],[...qo(24,26),...qo(64,25)],[...qo(68,2),...qo(62,-18),'y'],[...qo(40,-15),50,238],[43,280,46,310,54,345],[74,420,104,500,126,566,'e'],[66,590,0,590]],
 [[0,216],[26,214,40,202,42,181],[52,183,62,188],[104,172,138,206,...qo(54,24)],[...qo(58,2),...qo(56,-14),'y'],[...qo(38,-12),50,236],[46,282,41,328],[88,374,160,452,196,548,'e'],[176,578,152,566],[130,600,104,582],[80,612,52,590],[26,616,0,592]],
 [[0,226],[24,206,36,180],[50,183,63,190],[...qo(70,18),...qo(160,18)],[...qo(163,2),...qo(160,-13),'y'],[...qo(70,-12),50,238],[46,282,41,328],[50,392,84,560,128,706,'e'],[64,730,0,730]],
 [[0,208],[20,206,33,196,37,180],[52,183,66,189],[...qo(80,24),...qo(150,32)],[...qo(154,2),...qo(150,-28),'y'],[...qo(70,-26),56,268],[62,360,76,520,92,644,'e'],[46,654,0,654]],
 [[0,212],[14,222,34,214,42,184],[52,184,62,188],[112,164,150,214,...qo(54,28)],[...qo(58,2),...qo(56,-16),'y'],[...qo(38,-13),50,236],[46,280,40,322],[112,338,204,500,212,706,'e'],[110,736,0,736]],
 [[0,212],[22,210,36,198,40,180],[52,183,64,189],[...qo(30,34),...qo(74,40)],[...qo(60,16),...qo(74,0)],[...qo(58,-6),...qo(62,-22),'y'],[...qo(40,-16),50,240],[46,284,42,326],[62,364,84,404,96,448],[106,452,110,456],[126,492,146,532,154,574,'e'],[140,600,118,584],[98,612,72,594],[48,618,0,596]]];
const BEL=[0,328,328,0,322,326];
function yarim(b){const p=[[0,SH[b][0][1]]],o={p};let[x,y]=p[0];for(const q of SH[b].slice(1)){const k=typeof q.at(-1)==='string'?q.at(-1):'',c=k?q.slice(0,-1):q,n=c.length/2,L=12;for(let i=1;i<=L;i++){const t=i/L,u=1-t;p.push(n===1?[lr(x,c[0],t),lr(y,c[1],t)]:n===2?[u*u*x+2*u*t*c[0]+t*t*c[2],u*u*y+2*u*t*c[1]+t*t*c[3]]:[u*u*u*x+3*u*u*t*c[0]+3*u*t*t*c[2]+t*t*t*c[4],u*u*u*y+3*u*u*t*c[1]+3*u*t*t*c[3]+t*t*t*c[5]])}[x,y]=p.at(-1);if(k)o[k]=p.length-1}return o}
// bir xil qadamli chiziq
function teng(p,q=5){const o=[p[0].slice()];let d=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,e]=p[i],L=Math.hypot(c-a,e-b);let t=q-d;for(;t<=L;t+=q)o.push([lr(a,c,t/L),lr(b,e,t/L)]);d=L-(t-q)}const z=p.at(-1),l=o.at(-1);if(Math.hypot(z[0]-l[0],z[1]-l[1])>1)o.push(z.slice());return o}
const ichk=(p,d)=>p.map((a,i)=>{const b=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],x=c[0]-b[0],y=c[1]-b[1],L=Math.hypot(x,y)||1;return[a[0]-y/L*d,a[1]+x/L*d]});
const ykesh={};
function shakl(b){if(ykesh[b])return ykesh[b];const h=yarim(b),o=h.p.map(([x,y])=>[300+x,y]),ch=h.p.map(([x,y])=>[300-x,y]),S={};
 const yo=(p,g=new Path2D)=>{p.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));return g};
 S.chet=[...o,...ch.slice(1,-1).reverse()];S.yol=yo(S.chet);S.yol.closePath();S.ong=yo(o);S.ong.closePath();
 S.qirq=teng(o);
 const yon=h.p.slice(h.y,h.e+1).map(([x,y])=>[300+x,y]),etak=[...o.slice(h.e),...ch.slice(h.e,-1).reverse()];
 const a=teng(ichk(yon,9)),c=a.map(([x,y])=>[600-x,y]);S.chok=[c,a,teng(ichk(etak,9)).reverse()];
 S.n=S.chok.map(p=>Math.floor((p.length-1)*5/QAD));S.bel=BEL[b];S.past=Math.max(...o.map(q=>q[1]));S.etak=h.e;S.zich=teng(S.chet,6);return ykesh[b]=S}
const QAD=19,jamiChok=b=>shakl(b).n.reduce((a,c)=>a+c,0);
// i-chok: uning ikki uchi
function chokJoy(b,i){const S=shakl(b);let k=0;while(i>=S.n[k])i-=S.n[k++];const p=S.chok[k],u=i*QAD/5,at=v=>p[Math.min(p.length-1,Math.round(v))];return[at(u+.6),at(u+QAD/5*.66),k]}
function chokChiz(g,b,tk,c,to=tk.length){g.save();g.lineCap='round';for(const[w,q,dy]of[[5,'rgba(30,20,50,.28)',1.6],[3.6,c,0]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();for(let i=0;i<to;i++){const[a,z]=chokJoy(b,i),x=z[0]-a[0],y=z[1]-a[1],L=Math.hypot(x,y)||1,d=tk[i]*1.5,e=(tk[i+1]??tk[i])*1.5;g.moveTo(a[0]-y/L*d,a[1]+x/L*d+dy);g.lineTo(z[0]-y/L*lr(d,e,.7),z[1]+x/L*lr(d,e,.7)+dy)}g.stroke()}g.restore()}
const ichida=(b,x,y)=>{const p=shakl(b).chet;let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>y!==p[j][1]>y&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])k=!k;return k};
// tashqaridagi yoki chetga juda yaqin nuqta chetga yopishadi
function yopish(b,x,y){let m=1e9,q;for(const p of shakl(b).zich){const d=Math.hypot(p[0]-x,p[1]-y);if(d<m){m=d;q=p}}const i=ichida(b,x,y);return{x:!i||m<11?q[0]:x,y:!i||m<11?q[1]:y,uzoq:i?0:m}}
/* ---------- mato ---------- */
const MATO=['Bir tusli','No‘xat','Yo‘l-yo‘l','Katak','Gulli','Yurakli','Olchali','Atlas','Yulduzli','Jinsi','Kapalak','Limonli','To‘lqin','Yaltiroq'];
const yol=(g,d,f,s,w=2)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}},dr=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},ov=(g,x,y,a,b,f,q=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,q,0,7);g.fill()};
const yulduz=(g,n,a,b,f)=>{g.beginPath();for(let i=0;i<2*n;i++){const r=i%2?b:a,t=i*PI/n-PI/2;g[i?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}g.closePath();if(f){g.fillStyle=f;g.fill()}};
const YUR='M0 9C-17-3-9-14 0-6C9-14 17-3 0 9Z';
const sur=(g,x,y,k,q,f)=>{g.save();g.translate(x,y);g.rotate(q);g.scale(k,k);f(g);g.restore()};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gulR=(g,c,o)=>{for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);ov(g,0,-6.5,4.6,6,c);g.restore()}dr(g,0,0,3.4,o)};
const kapal=(g,c,o)=>{for(const s of[-1,1]){g.save();g.scale(s,1);yol(g,'M0 0C3-15 20-15 16-3C14 2 6 2 0 1C9 1 14 8 9 12C4 14 1 7 0 2Z',c);ov(g,10.5,-6,3.4,2.4,o,-.5);g.restore()}g.lineCap='round';yol(g,'M0-5V8M0-5L-3-10M0-5L3-10',null,'#3a2433',1.7)};
const TAYL=120,mkesh={};
function tayl(m,r,tk=2){const k=m+'_'+r+'_'+tk;if(mkesh[k])return mkesh[k];const q=document.createElement('canvas');q.width=q.height=TAYL*tk;const g=q.getContext('2d');g.scale(tk,tk);const c=RANG[r][1],oq=yorug(c)>.62,och=oq?'#ffffff':tus(c,.62),n2=oq?tus(c,-.22):tus(c,.78),kontr=r===9?'#e23a3f':oq?'#ffffff':'#fff4dc';
 g.fillStyle=c;g.fillRect(0,0,120,120);const T4=[[30,30],[90,90]],T2=[[90,30],[30,90]];
 // chetdan oshgan rasm qaytadan chiqsin
 const qay=(x,y,f)=>{for(const a of[0,-120,120])for(const b of[0,-120,120])if(x+a>-30&&x+a<150&&y+b>-30&&y+b<150){g.save();g.translate(x+a,y+b);f();g.restore()}};
 if(m===0){g.globalAlpha=.1;for(let i=0;i<120;i+=4){g.fillStyle=i%8?'#fff':'#000';g.fillRect(i,0,1.4,120);g.fillRect(0,i,120,1.4)}g.globalAlpha=1}
 if(m===1)for(let i=0;i<4;i++)for(let j=0;j<4;j++)qay(i*30+(j%2?15:0),j*30+8,()=>dr(g,0,0,6.2,kontr));
 if(m===2){g.fillStyle=kontr;for(let i=0;i<5;i++)g.fillRect(i*24+4,0,10,120);g.fillStyle=n2;for(let i=0;i<5;i++)g.fillRect(i*24+18,0,2,120)}
 if(m===3){g.fillStyle=ra(kontr,.55);for(let i=0;i<4;i++){g.fillRect(i*30,0,15,120);g.fillRect(0,i*30,120,15)}}
 if(m===4){const a=r===3?'#e23a3f':'#ffffff',b=r===9||r===5||r===6?'#ff6f91':r===0||r===1?'#ffe08a':'#ffb3c7';for(const[x,y]of T4)qay(x,y,()=>sur(g,0,0,1.5,.3,()=>gulR(g,a,'#f5b22d')));for(const[x,y]of T2)qay(x,y,()=>sur(g,0,0,1.05,-.4,()=>gulR(g,b,'#fff')));g.fillStyle=oq?'#3b9a63':tus(c,-.35);for(const[x,y,q]of[[60,18,.5],[8,58,-.7],[112,62,2.1],[62,104,-.4],[58,60,1.2]])ov(g,x,y,9,3.6,oq?'#3b9a63':tus(c,.45),q)}
 if(m===5)for(const[x,y,k,q]of[[30,28,1.3,-.2],[90,28,.8,.2],[60,60,1,.1],[0,60,1,.1],[30,92,.8,.3],[90,92,1.3,-.1]])qay(x,y,()=>sur(g,0,0,k,q,()=>yol(g,YUR,k>1.2?(r===0||r===1?'#fff':'#e8324f'):kontr)));
 if(m===6)for(const[x,y]of[...T4,...T2])qay(x,y,()=>{g.lineCap='round';yol(g,'M-8 9Q-5-8 5-14Q10-2 9 11',null,'#2e7d4f',2);ov(g,10,-12,7,3.4,'#3fa66b',.5);dr(g,-8,11,7,r===0?'#fff':'#d81f3a');dr(g,9,13,7,r===0?'#ffe3e8':'#b3122d');dr(g,-10,9,1.8,'rgba(255,255,255,.8)');dr(g,7,11,1.8,'rgba(255,255,255,.8)')});
 if(m===7){const A=[c,r===9?'#e23a3f':'#fff3da',r===3?'#c8202f':'#ffc933',r===7||r===11?'#e23a3f':'#1d2a5e',r===4||r===5?'#e23a3f':'#1f9a6c'],z=rnd(5);for(let x=0;x<120;x+=3){const j=(z()-.5)*12;for(const[ox,oy]of[[30,60],[90,0],[90,120]]){const d=Math.abs(x+1.5-ox);for(const[w,h,k]of[[30,56,1],[23,42,3],[16,30,2],[8,17,4]])if(d<w){const e=h*(1-d/w*.75)+j;g.fillStyle=A[k];g.fillRect(x,oy-e,3.2,2*e)}}}}
 if(m===8)for(const[x,y,k]of[[28,26,1.1],[92,20,.6],[66,56,.8],[104,80,1.1],[30,90,.7],[72,108,.5],[4,60,.45]])qay(x,y,()=>sur(g,0,0,k,k*3,()=>yulduz(g,5,13,5.6,r===3||r===9?'#f08a24':'#ffe27a')));
 if(m===9){g.fillStyle=tus(c,-.25);g.globalAlpha=.55;for(let i=-120;i<120;i+=6){g.save();g.beginPath();g.moveTo(i,0);g.lineTo(i+120,120);g.lineTo(i+123,120);g.lineTo(i+3,0);g.fill();g.restore()}g.globalAlpha=.22;g.fillStyle='#fff';const z=rnd(3);for(let i=0;i<150;i++)g.fillRect(z()*120,z()*120,1+z()*6,1.2);g.globalAlpha=1}
 if(m===10)for(const[x,y,k,q]of[[30,30,1,.3],[92,34,.7,-.4],[62,82,1,-.25],[6,92,.7,.5]])qay(x,y,()=>sur(g,0,0,k,q,()=>kapal(g,k===1?(r===1||r===0?'#fff':'#ff8fb4'):'#ffd66b',k===1?'#ffe08a':'#fff')));
 if(m===11)for(const[x,y,q]of[[30,30,.5],[90,90,-.4],[92,28,2],[30,92,-1.4]])qay(x,y,()=>sur(g,0,0,1,q,()=>{ov(g,13,-9,8,3.4,'#3fa66b',-.6);yol(g,'M-17 0Q-10-12 2-11Q13-9 17 0Q13 9 2 11Q-10 12-17 0Z',r===3?'#fff3b8':'#ffd83d');g.lineCap='round';yol(g,'M-8-4Q-2-8 5-6',null,'#fff',2.4)}));
 if(m===12){g.lineCap='butt';for(let j=0;j<5;j++){let d=`M-15 ${j*24+12}`;for(let i=0;i<5;i++)d+=`q7.5-13 15 0t15 0`;yol(g,d,null,j%2?n2:kontr,j%2?3:6)}}
 if(m===13){const z=rnd(9);for(let i=0;i<260;i++){const x=z()*120,y=z()*120,a=z();g.globalAlpha=.3+a*.7;g.fillStyle=a>.72?'#fff':a>.4?'#ffe9a8':tus(c,.35);const k=a>.94?3.6:1.1+a;g.beginPath();g.moveTo(x,y-k);g.lineTo(x+k*.5,y);g.lineTo(x,y+k);g.lineTo(x-k*.5,y);g.fill()}g.globalAlpha=1}
 return mkesh[k]=q}
function matoB(g,m,r,tk=2){const p=g.createPattern(tayl(m,r,tk),'repeat');p.setTransform(new DOMMatrix([1/tk,0,0,1/tk,0,0]));return p}
/* ---------- bezaklar ---------- */
// 0-5 tugma, 6-15 bezak, 16-23 tasma, 24 kashta
const NARSA=['Dumaloq','Yurak','Gul','Yulduz','Marvarid','Tosh','Kapalak bant','Atirgul','Moychechak','Yurakcha','Kapalak','Qulupnay','Cho‘ntak','Yulduzcha','Popuk','Qo‘ng‘iroqcha','To‘r','Burma','Atlas tasma','Marjon','Ilon izi','Pompon','Shokila','Payetka','Kashta'];
const NR=[11,12,12,12,8,11,24,16,15,15,17,16,27,15,20,13];
function narsa(g,t,c){g.save();g.lineJoin='round';const q=tus(c,-.28),o=tus(c,.5),qq=yorug(c)>.9?'#c9c3d6':q;g.shadowColor='rgba(40,20,60,.35)';g.shadowBlur=3;g.shadowOffsetY=2;const yo=()=>g.shadowColor='transparent',tsh=()=>{yo();for(const[x,y]of[[-3,-3],[3,-3],[-3,3],[3,3]])dr(g,x,y,1.5,tus(c,yorug(c)>.9?-.45:-.5));g.lineCap='round';yol(g,'M-3-3L3 3M3-3L-3 3',null,tus(c,yorug(c)>.9?-.3:.65),1.3)};
 if(t===0){dr(g,0,0,11,c);yo();g.strokeStyle=qq;g.lineWidth=1.6;g.beginPath();g.arc(0,0,7.6,0,7);g.stroke();tsh()}
 if(t===1){g.save();g.scale(1.3,1.3);yol(g,YUR,c);g.restore();yo();g.save();g.scale(.95,.95);yol(g,YUR,null,qq,1.5);g.translate(0,-2);g.scale(.8,.8);tsh();g.restore()}
 if(t===2){for(let i=0;i<6;i++)dr(g,7*Math.cos(i*1.047),7*Math.sin(i*1.047),5.4,c);yo();dr(g,0,0,7.4,c);tsh()}
 if(t===3){g.lineWidth=3;yulduz(g,5,12,7,c);g.strokeStyle=c;g.stroke();yo();tsh()}
 if(t===4){const d=g.createRadialGradient(-3,-3,0,0,0,8);d.addColorStop(0,'#fff');d.addColorStop(.35,tus(c,.55));d.addColorStop(1,yorug(c)>.9?'#cfc3d8':c);g.fillStyle=d;g.beginPath();g.arc(0,0,8,0,7);g.fill()}
 if(t===5){dr(g,0,0,11.5,'#f0c24a');yo();yulduz(g,8,9.4,8.7,yorug(c)>.9?'#dff0fb':c);yol(g,'M-5-1L-2.500-6H2.500L0-1Z',o);yol(g,'M5 0L3 6H-3L0 0Z',qq);dr(g,-3.4,-3.6,1.5,'#fff')}
 if(t===6){yol(g,'M-3 4L-15 25L-6 22L-2 27L2 8M3 4L15 25L6 22L2 27L-2 8',q);yol(g,'M0 0C-9-15-27-16-26-2C-26 12-10 11 0 0C9-15 27-16 26-2C26 12 10 11 0 0Z',c);yo();yol(g,'M-4-1Q-12-4-19-5M-4 2Q-10 4-17 4M4-1Q12-4 19-5M4 2Q10 4 17 4',null,qq,1.6);g.fillStyle=q;g.beginPath();g.roundRect(-6,-6,12,12,4);g.fill();yol(g,'M-2-4V4M2-4V4',null,o,1.2)}
 if(t===7){ov(g,-12,10,9,5,'#3b9a63',.6);ov(g,13,9,9,5,'#2f8655',-.6);for(let i=0;i<6;i++)dr(g,8*Math.cos(i*1.047),8*Math.sin(i*1.047),7.4,i%2?c:tus(c,-.1));yo();dr(g,0,0,9,c);g.lineCap='round';yol(g,'M-8 2A8 8 0 0 0 8 1M-6-3A6 6 0 0 1 7-3M-3 1A3.500 3.500 0 1 0 1-3M-11-5Q-9-10-4-12M6 12Q11 9 12 4',null,qq,1.6)}
 if(t===8){for(let i=0;i<10;i++){g.save();g.rotate(i*.628);ov(g,0,-10,3.5,6.4,c);g.restore()}yo();dr(g,0,0,5,c==='#ffd23e'||c==='#f2a93b'?'#8a5a2b':'#ffc42e')}
 if(t===9){g.save();g.scale(1.6,1.6);yol(g,YUR,c);yo();g.setLineDash([3,2.4]);g.scale(.78,.78);yol(g,YUR,null,yorug(c)>.8?q:'#fff',1.3);g.restore()}
 if(t===10)kapal(g,c,o);
 if(t===11){const d=c==='#ffffff'?'#fff0f0':c;yol(g,'M0 17C-15 9-18-6-9-9Q0-12 9-9C18-6 15 9 0 17Z',d);yo();for(const[x,y]of[[-7,-3],[0,-4],[7,-3],[-4,3],[4,3],[0,9]])ov(g,x,y,1,1.8,yorug(c)>.6?'#a33':'#ffe9a0');yol(g,'M0-8L-10-12L-4-13L0-19L4-13L10-12Z','#3b9a63')}
 if(t===12){yol(g,'M-24-22H24V10Q24 26 0 30Q-24 26-24 10Z',c);yo();yol(g,'M-24-22H24V-12H-24Z',tus(c,-.14));g.setLineDash([4,3]);yol(g,'M-20-8V9Q-20 22 0 26Q20 22 20 9V-8',null,yorug(c)>.6?q:'#fff',1.6)}
 if(t===13){g.lineWidth=4;yulduz(g,5,14,6.5,c);g.strokeStyle=c;g.stroke();yo();yulduz(g,5,7,3,o)}
 if(t===14){yol(g,'M-7-4Q-10 10-9 20H9Q10 10 7-4Z',c);yo();yol(g,'M-5 2L-6 20M-1.700 2V20M1.700 2V20M5 2L6 20',null,qq,1.2);dr(g,0,-8,6.5,c);yol(g,'M-7-2H7',null,'#f0c24a',4);g.beginPath();g.arc(0,-17,3,0,7);g.strokeStyle=c;g.lineWidth=2;g.stroke()}
 if(t===15){const k=c==='#ffffff'?'#dfe3ee':c;yol(g,'M-11 9Q-8 5-8-2Q-8-11 0-12Q8-11 8-2Q8 5 11 9Z',k);yo();yol(g,'M-4-7Q-5-3-5 3',null,o,2);dr(g,0,11,3,q);dr(g,0,-13,2.400,q)}
 g.restore()}
// p nuqtalarni silliq va teng qadamli qilish
function silliq(p,q=4){if(p.length<3)return teng(p,q);const o=[p[0]];for(let i=1;i<p.length-1;i++){const a=i===1?p[0]:[(p[i-1][0]+p[i][0])/2,(p[i-1][1]+p[i][1])/2],b=p[i],c=i===p.length-2?p[i+1]:[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];for(let t=.125;t<=1;t+=.125){const u=1-t;o.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}}return teng(o,q)}
function tasma(g,t,c,p0){if(p0.length<2)p0=[p0[0],[p0[0][0]+.5,p0[0][1]]];let p=silliq(p0);if(t!==24&&p.at(-1)[0]<p[0][0])p=p.reverse();const n=p.length,at=i=>p[cheg(Math.round(i),0,n-1)],bur=i=>{const a=at(i-2),b=at(i+2);return Math.atan2(b[1]-a[1],b[0]-a[0])},har=(q,f,s=0)=>{const N=Math.max(1,Math.round((n-1)*4/q)),z=(n-1)/N;for(let i=0;i<N+(s?1:0);i++){const j=(i+(s?0:.5))*z;g.save();g.translate(...at(j));g.rotate(bur(j));f(i,N);g.restore()}},chiz=(w,f,dy=0)=>{g.beginPath();p.forEach(([x,y],i)=>{const a=bur(i);g[i?'lineTo':'moveTo'](x-Math.sin(a)*dy,y+Math.cos(a)*dy)});g.strokeStyle=f;g.lineWidth=w;g.stroke()};
 const q=tus(c,yorug(c)>.9?-.16:-.25),o=tus(c,.5);g.save();g.lineCap=g.lineJoin='round';
 if(t===16){har(14,()=>{yol(g,'M-8-3H8V5A8 9 0 0 1-8 5Z',ra(c,.86));g.strokeStyle=q;g.lineWidth=1;g.stroke(new Path2D('M-8 5A8 9 0 0 0 8 5M-5 4A5 6 0 0 0 5 4'));dr(g,0,1,1.7,q);dr(g,-5,-1,1,q);dr(g,5,-1,1,q);dr(g,0,12,1.3,c)});chiz(4.5,c,-3);chiz(1.1,q,-3)}
 if(t===17){har(11,i=>{yol(g,'M-6-4Q-9 8-7 16Q0 20 7 16Q9 8 6-4Z',i%2?c:tus(c,-.09));yol(g,'M-2-2Q-3 8-2 15',null,q,1.1)});chiz(4,q,-4)}
 if(t===18){chiz(14,q,1);chiz(12,c);chiz(3,ra(o,.8),-2.6)}
 if(t===19){chiz(1.5,q);har(12,()=>{g.scale(.72,.72);narsa(g,4,c)},1)}
 if(t===20){const d=[];har(9,i=>{const m=g.getTransform(),y=i%2?6:-6;d.push([m,y])},1);for(const[w,f]of[[6,'rgba(40,20,60,.2)'],[4.6,c],[1.4,o]]){g.beginPath();d.forEach(([m,y],i)=>{g.save();g.setTransform(m);g[i?'lineTo':'moveTo'](0,y);g.restore()});g.strokeStyle=f;g.lineWidth=w;g.stroke()}}
 if(t===21){chiz(2.5,q,-5);har(17,i=>{yol(g,'M0-6V2',null,q,1.5);const z=rnd(i+1);dr(g,0,5,7,c);g.lineWidth=1.2;g.strokeStyle=q;g.beginPath();for(let j=0;j<9;j++){const a=z()*6.3,r=2+z()*4;g.moveTo(r*Math.cos(a),5+r*Math.sin(a));g.lineTo((r+2)*Math.cos(a),5+(r+2)*Math.sin(a))}g.stroke()},1)}
 if(t===22){har(4.2,i=>yol(g,'M0-3L0 19',null,i%3?c:q,2.3),1);chiz(6,c,-3);chiz(1.4,q,-3)}
 if(t===23){har(8,i=>{const z=i%3?c:o;dr(g,0,0,5,z);ov(g,-1.4,-1.5,1.9,1.1,'rgba(255,255,255,.85)',-.6);dr(g,0,0,.9,q)},1)}
 if(t===24){if(n<3)dr(g,...p[0],3,c);else{g.lineWidth=5.6;har(10,()=>{yol(g,'M-4.200 1.500L4.200 1',null,'rgba(40,20,60,.28)',5);yol(g,'M-4.200 0L4.200-.5',null,c,4.4);yol(g,'M-3-1L2.500-1.400',null,o,1)})}}
 g.restore()}
const bezChiz=(g,o)=>{if(o.t<16){g.save();g.translate(o.p[0][0],o.p[0][1]);narsa(g,o.t,BRANG[o.c]);g.restore()}else tasma(g,o.t,BRANG[o.c],o.p)};
/* ---------- tayyor ko'ylak ---------- */
function koyChiz(g,T,{bez=1,chok=1,burma=1}={}){const S=shakl(T.b);g.save();g.fillStyle=matoB(g,T.m,T.r);g.fill(S.yol);g.save();g.clip(S.yol);
 const d=g.createLinearGradient(300-170,0,300+170,0);d.addColorStop(0,'rgba(40,15,70,.2)');d.addColorStop(.32,'rgba(255,255,255,.1)');d.addColorStop(.6,'rgba(255,255,255,0)');d.addColorStop(1,'rgba(40,15,70,.24)');g.fillStyle=d;g.fillRect(60,160,480,600);
 if(burma){const y0=S.bel||360,pw=S.chet.reduce((m,p)=>p[1]>S.past-90?Math.max(m,p[0]-300):m,0);for(let i=-3;i<=3;i++){const a=300+i*(S.bel?11:13),b=300+i*pw/3.3,w=pw/15;g.fillStyle='rgba(40,15,70,.11)';g.beginPath();g.moveTo(a,y0+4);g.quadraticCurveTo(lr(a,b,.35),lr(y0,S.past,.5),b-w,S.past+20);g.lineTo(b+w,S.past+20);g.quadraticCurveTo(lr(a,b,.42),lr(y0,S.past,.5),a+1,y0+4);g.fill()}
 if(S.bel){g.fillStyle='rgba(40,15,70,.16)';g.fillRect(240,S.bel-1,120,5);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(240,S.bel-4,120,2.5)}
 if(T.b===5){yol(g,'M200 440Q232 474 252 454Q276 480 300 456Q324 480 348 454Q368 474 400 440V462Q368 496 348 474Q324 500 300 476Q276 500 252 474Q232 496 200 462Z','rgba(40,15,70,.2)');yol(g,'M200 440Q232 474 252 454Q276 480 300 456Q324 480 348 454Q368 474 400 440',null,'rgba(255,255,255,.35)',2)}
 if(T.b===3){yol(g,'M300 206V270',null,'rgba(40,15,70,.35)',2.5)}}
 // qo'l va tana orasidagi soya
 for(const s of[-1,1]){g.save();g.translate(300,0);g.scale(s,1);yol(g,'M50 236Q58 212 60 192',null,'rgba(40,15,70,.2)',3);g.restore()}g.restore();
 g.strokeStyle='rgba(40,15,70,.3)';g.lineWidth=1.5;g.stroke(S.yol);if(chok)chokChiz(g,T.b,T.tk,IP[T.ip][1]);if(bez)for(const o of T.bz)bezChiz(g,o);g.restore()}
/* ---------- qiz ---------- */
const TERI=[['#fddcc6','#eeb192'],['#f2c49f','#d99a72'],['#cf9466','#a86b41'],['#96613d','#6d4127']],SOCH=['#2b1d1e','#5a3423','#a8683a','#e2b35c','#b5422c'],SOCHT=['Uzun soch','Ikki kokil','Ro‘mol','Bantli','Kalta'],ROM=['#e23a3f','#f2b632','#2f8f74','#fff3e0','#8a5ac8'];
function qolChiz(g,c,s){g.save();g.translate(300,0);g.scale(s,1);g.lineCap='round';const[a,b]=qo(0,-2),[x,y]=qo(164,0);g.strokeStyle=c[0];g.lineWidth=24;g.beginPath();g.moveTo(a-6,b+8);g.lineTo(...qo(70,0));g.stroke();g.lineWidth=20;g.beginPath();g.moveTo(...qo(66,0));g.lineTo(x,y);g.stroke();
 g.translate(...qo(174,0));g.rotate(-.61);ov(g,0,8,11,15,c[0]);g.lineWidth=6.5;g.beginPath();g.moveTo(-7,2);g.lineTo(-13,13);g.stroke();g.lineWidth=1.3;g.strokeStyle=c[1];g.beginPath();g.moveTo(-2,20);g.lineTo(-2,12);g.moveTo(4,20);g.lineTo(3.500,13);g.stroke();g.restore()}
function oyoqChiz(g,c,T){const k=tus(RANG[T.r][1],yorug(RANG[T.r][1])>.85?-.5:-.3);for(const s of[-1,1]){g.save();g.translate(300,0);g.scale(s,1);yol(g,'M6 480L44 480Q42 560 35 612Q36 660 31 712H14Q11 660 12 612Q7 560 6 480Z',c[0]);yol(g,'M34 500Q36 600 28 700',null,ra(c[1],.5),4);yol(g,'M10 702Q22 712 35 702Q42 716 44 728Q44 738 30 738H14Q5 738 7 726Z',k);yol(g,'M13 712Q22 720 33 711',null,tus(k,.45),3);dr(g,23,717,3.2,'#ffe08a');g.restore()}}
function sochOrqa(g,T){const c=T.soch===2?ROM[T.sr]:SOCH[T.sr],q=tus(c,-.2);
 if(T.soch===0)yol(g,'M300 34C232 34 224 96 226 140C228 186 214 204 222 232C250 246 350 246 378 232C386 204 372 186 374 140C376 96 368 34 300 34Z',q);
 if(T.soch===1)for(const s of[-1,1]){g.save();g.translate(300,0);g.scale(s,1);for(let i=0;i<8;i++){ov(g,58+i*3.4,146+i*17,13-i*.5,12,i%2?q:c,.35);}yol(g,'M78 276L92 274L96 300Q86 306 80 298Z',c);ov(g,85,276,9,5,'#ff5c8a',.1);g.restore()}
 if(T.soch===2)yol(g,'M300 36C226 36 226 112 232 150C238 190 222 226 240 262C280 282 320 282 360 262C378 226 362 190 368 150C374 112 374 36 300 36Z',q);
 if(T.soch===3)for(const s of[-1,1]){dr(g,300+s*54,48,27,c);g.save();g.translate(300+s*54,48);yol(g,'M-15 6Q0 18 15 6M-16-6Q-4 6 12-12',null,tus(c,.14),2);g.restore()}
 if(T.soch===4)yol(g,'M300 34C230 34 222 90 226 130C228 160 236 172 250 176H350C364 172 372 160 374 130C378 90 370 34 300 34Z',q)}
function boshChiz(g,T,o){const c=TERI[T.teri],h=T.soch===2?ROM[T.sr]:SOCH[T.sr],mi=o.koz??1;
 if(T.soch!==2){ov(g,246,112,8,12,c[0]);ov(g,354,112,8,12,c[0]);if(o.sirga!==0)for(const x of[244,356])dr(g,x,127,3.4,'#f0c24a')}
 yol(g,'M300 46C344 46 356 78 354 110C352 142 326 166 300 166C274 166 248 142 246 110C244 78 256 46 300 46Z',c[0]);
 ov(g,264,130,10,6.5,'rgba(244,92,100,.34)');ov(g,336,130,10,6.5,'rgba(244,92,100,.34)');
 for(const s of[-1,1]){const x=300+s*24;g.lineCap='round';if(mi>.3){ov(g,x,110,8,10.5*mi,'#fff');ov(g,x+(o.qx||0)*2,111,6.6,8.8*mi,'#3a2320');dr(g,x+2.4+(o.qx||0)*2,107,2.5,'#fff');yol(g,`M${x-9} ${104-3*mi}Q${x} ${96-3*mi} ${x+9} ${104-3*mi}M${x+s*9} ${104-3*mi}l${s*5}-4`,null,'#2b1a1c',2.8)}else yol(g,`M${x-9} 110Q${x} 118 ${x+9} 110`,null,'#2b1a1c',2.8);yol(g,`M${x-9} ${85+(s<0?1:-2)}Q${x} ${79} ${x+9} ${85+(s<0?-2:1)}`,null,tus(SOCH[T.sr>2&&T.soch!==2?T.sr:0],-.15),3)}
 yol(g,'M297 126Q300 129 303 126',null,c[1],2.4);if(o.kul)yol(g,'M286 137Q300 158 314 137Q300 142 286 137Z','#b3283c','#b3283c',1.5);else yol(g,'M288 139Q300 150 312 139',null,'#c23a4c',3);
 if(T.soch===2){yol(g,'M300 30C222 30 222 104 236 142C250 178 274 186 300 186C326 186 350 178 364 142C378 104 378 30 300 30ZM300 58C340 58 346 88 343 112C340 138 322 160 300 160C278 160 260 138 257 112C254 88 260 58 300 58Z',h);g.lineCap='round';yol(g,'M244 84Q262 46 300 44Q338 46 356 84M262 160Q300 190 338 160M250 130Q262 168 300 176',null,tus(h,-.2),2);for(const[x,y]of[[270,46],[300,40],[330,46],[246,76],[354,76],[268,172],[332,172]])dr(g,x,y,3,tus(h,.6));return}
 const k={0:'M300 32C244 32 236 84 240 126C250 112 258 92 266 74C294 92 330 88 344 76C350 96 354 112 360 126C364 84 356 32 300 32Z',1:'M300 32C242 32 236 82 242 120C252 104 268 88 300 50C332 88 348 104 358 120C364 82 358 32 300 32Z',3:'M300 32C244 32 236 80 242 112C250 92 254 84 260 80Q280 88 300 78Q320 88 340 80C346 84 350 92 358 112C364 80 356 32 300 32Z',4:'M300 30C236 30 232 88 238 138C246 138 250 118 252 100C286 104 322 92 332 66C340 88 348 108 350 138C366 138 368 88 360 62C348 38 326 30 300 30Z'}[T.soch];yol(g,k,h);g.lineCap='round';yol(g,T.soch===1?'M300 34V50M262 56Q250 72 246 94M338 56Q350 72 354 94':'M262 52Q250 68 247 92M286 42Q270 50 262 66M334 50Q348 64 352 88',null,tus(h,.18),2.5);
 if(T.soch===0){g.save();g.translate(338,50);g.rotate(.5);g.scale(.8,.8);narsa(g,8,'#ffffff');g.restore()}if(T.soch===3)for(const s of[-1,1]){g.save();g.translate(300+s*46,66);g.rotate(s*.5);g.scale(.62,.62);narsa(g,6,'#ff5c8a');g.restore()}if(T.soch===4)yol(g,'M240 88Q268 44 300 42Q334 44 360 82',null,'#ff5c8a',6)}
// K = tayyor ko'ylak rasmi (canvas, 600x780, 2x). shamol: etak tebranishi
function qizChiz(g,T,K,o={}){const c=TERI[T.teri],S=shakl(T.b),t=o.t||0;ov(g,300,740,Math.max(70,S.past>690?150:80),11,'rgba(30,15,60,.2)');if(!o.orqa)sochOrqa(g,T);if(S.past<700)oyoqChiz(g,c,T);else oyoqChiz(g,c,T);
 qolChiz(g,c,-1);qolChiz(g,c,1);yol(g,'M286 140H314V172Q320 184 352 186L346 250H254L248 186Q280 184 286 172Z',c[0]);if(!o.orqa)yol(g,'M287 160Q300 172 313 160V166Q300 178 287 166Z',ra(c[1],.75));
 const y0=S.bel||300,q=6;g.drawImage(K,0,0,1200,y0*2,0,0,600,y0);for(let y=y0;y<780;y+=q){const k=(y-y0)/400,d=Math.sin(t*2.1-y*.011)*7*k*(o.kuch??1),w=1+(o.yoy||0)*k;g.drawImage(K,0,y*2,1200,q*2+1,300-300*w+d,y,600*w,q+.6)}
 if(o.orqa){sochOrqa(g,T);const h=T.soch===2?ROM[T.sr]:SOCH[T.sr];ov(g,300,98,62,66,tus(h,-.2));g.lineCap='round';if(T.soch!==2)yol(g,'M262 60Q250 90 252 130M338 60Q350 90 348 130',null,h,3)}else boshChiz(g,T,o)}
/* ---------- kiyinish xonasi ---------- */
const FON=[['Ustaxona','#ffb59a','#ff9f80','#c9604f'],['Bog‘','#9fdcf5','#7fcf86','#58b06b'],['Sahna','#5a2f86','#7443a6','#f2a93b'],['Qorli','#bcd9f7','#ffffff','#dcebfb']];
function fonChiz(g,T,a,b,y0,y1){const f=FON[T.fon],w=b-a;g.fillStyle=f[1];g.fillRect(a,y0,w,y1-y0);const Y=690;
 if(T.fon===0){g.fillStyle=f[2];for(let x=300-600;x<b+60;x+=60)if(x>a-60)g.fillRect(x,y0,30,Y-y0);g.fillStyle='#fff6ea';g.fillRect(a,Y-16,w,16);g.fillStyle=f[3];g.fillRect(a,Y,w,y1-Y);for(const[x,c]of[[72,'#3a57d6'],[528,'#3fa66b']]){g.fillStyle='#8f4438';g.fillRect(x-46,250,92,9);[c,'#ffcf3f','#e23a3f'].forEach((q,i)=>{const X=x-28+i*28;g.fillStyle='#fff0d6';g.fillRect(X-10,206,20,44);g.fillStyle=q;g.fillRect(X-8,212,16,32);g.strokeStyle=tus(q,-.2);g.lineWidth=1.2;for(let j=0;j<5;j++){g.beginPath();g.moveTo(X-8,217+j*6);g.lineTo(X+8,214+j*6);g.stroke()}})}}
 if(T.fon===1){for(const[x,y,r]of[[90,90,26],[118,80,34],[150,92,24],[480,150,22],[505,140,30],[534,152,22]])dr(g,x,y,r,'#fff');g.fillStyle=f[2];g.beginPath();g.ellipse(120,Y+40,420,160,0,0,7);g.ellipse(520,Y+50,380,190,0,0,7);g.fill();g.fillStyle=f[3];g.fillRect(a,Y,w,y1-Y);const z=rnd(4);for(let i=0;i<26;i++){const x=a+z()*w;if(Math.abs(x-300)>120)sur(g,x,Y-30+z()*100,.7+z()*.5,z(),()=>gulR(g,['#fff','#ff8fb4','#ffd23e'][i%3],'#f2a93b'))}}
 if(T.fon===2){for(const s of[-1,1]){g.fillStyle='rgba(255,233,150,.2)';g.beginPath();g.moveTo(300+s*250,y0);g.lineTo(300-s*40,Y+40);g.lineTo(300+s*170,Y+40);g.fill()}for(let i=0;i<9;i++)sur(g,a+w*(i+.5)/9,y0+44+(i%2)*46,.9,i,()=>yulduz(g,5,13,5.6,'#ffd66b'));g.fillStyle=f[2];g.fillRect(a,Y,w,y1-Y);g.fillStyle=f[3];g.fillRect(a,Y-7,w,9);for(let x=a+10;x<b;x+=34)dr(g,x,Y-2,6,'#fff3c4')}
 if(T.fon===3){for(const[x,h]of[[60,330],[150,210],[455,230],[548,350]])for(let i=0;i<4;i++){const k=h/330;yol(g,`M${x} ${Y-h+i*h*.17}L${x-(34+i*17)*k} ${Y-h*.62+i*h*.2}H${x+(34+i*17)*k}Z`,i%2?'#3a8f74':'#2f7f67')}g.fillStyle='#fff';g.beginPath();g.ellipse(300,Y+70,600,92,0,0,7);g.fill();g.fillRect(a,Y+40,w,y1-Y);const z=rnd(8);for(let i=0;i<60;i++)dr(g,a+z()*w,y0+z()*(Y-y0),1.5+z()*3,'#fff')}}
/* ---------- holat va havola kodi ---------- */
const yangi=()=>({b:0,m:4,r:1,qq:0,ip:0,tk:[],bz:[],soch:0,sr:1,teri:0,fon:0,kim:'',til:''});
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№',QX=1.8,QY=2.4;
const matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
// nuqta havolada qanday saqlansa, ekranda ham shunday turadi
const pt=([x,y])=>[70+Math.round((cheg(x,70,529)-70)/QX)*QX,160+Math.round((cheg(y,160,770)-160)/QY)*QY];
function qadam(o,x,y){const[a,b]=o.p.at(-1);o.p.push([a+cheg(Math.round((x-a)/4),-31,31)*4,b+cheg(Math.round((y-b)/4),-31,31)*4])}
function kodla(T,mt=1){let s='1';const c=(v,n)=>{for(let i=n-1;i>=0;i--)s+=A64[v>>6*i&63]};c(T.b<<3|T.ip,1);c(T.m,1);c(T.r<<1|T.qq,1);c(T.soch<<3|T.sr,1);c(T.teri<<2|T.fon,1);
 c(T.tk.length,2);for(let i=0;i<T.tk.length;i+=2)c(T.tk[i]+3<<3|(T.tk[i+1]??0)+3,1);c(T.bz.length,2);
 for(const o of T.bz){c((o.t*10+o.c)<<16|Math.round((o.p[0][0]-70)/QX)<<8|Math.round((o.p[0][1]-160)/QY),4);if(o.t>15){c(o.p.length-1,1);for(let i=1;i<o.p.length;i++)for(const k of[0,1])c(Math.round((o.p[i][k]-o.p[i-1][k])/4)+32,1)}}
 return mt?s+btoa(String.fromCharCode(...matnB([T.kim,T.til].map(x=>x.replace(/\n/g,' ')).join('\n')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''):s}
function och(s){try{if(s[0]!=='1')return null;let p=1;const d=n=>{let v=0;while(n--){const k=A64.indexOf(s[p++]||'!');if(k<0)throw 0;v=v*64+k}return v},T=yangi();let v=d(1);T.b=v>>3;T.ip=v&7;T.m=d(1);v=d(1);T.r=v>>1;T.qq=v&1;v=d(1);T.soch=v>>3;T.sr=v&7;v=d(1);T.teri=v>>2;T.fon=v&3;
 if(!SH[T.b]||!MATO[T.m]||!RANG[T.r]||!SOCHT[T.soch]||!SOCH[T.sr]||!TERI[T.teri])throw 0;let n=d(2);if(n>jamiChok(T.b))throw 0;for(let i=0;i<n;i+=2){v=d(1);T.tk.push(cheg((v>>3)-3,-3,3));if(i+1<n)T.tk.push(cheg((v&7)-3,-3,3))}
 n=d(2);if(n>150)throw 0;while(n--){v=d(4);const k=v>>>16,o={t:k/10|0,c:k%10,p:[[70+(v>>8&255)*QX,160+(v&255)*QY]]};if(!NARSA[o.t])throw 0;if(o.t>15)for(let j=d(1);j--;){const[a,b]=o.p.at(-1);o.p.push([a+(d(1)-32)*4,b+(d(1)-32)*4])}T.bz.push(o)}
 const m=Bmatn([...atob(s.slice(p).replace(/-/g,'+').replace(/_/g,'/'))].map(x=>x.charCodeAt(0))).split('\n');T.kim=(m[0]||'').slice(0,18);T.til=(m[1]||'').slice(0,90);return T}catch(e){return null}}
if(typeof module!=='undefined')module.exports={yangi,kodla,och,pt,qadam,jamiChok};
