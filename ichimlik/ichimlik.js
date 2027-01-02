// Ichimlik: holat, havola kodi, fizika va rasm (canvas)
const cheg=(n,a,b)=>Math.max(a,Math.min(b,n)),PI=Math.PI,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgb=(c,a=1)=>`rgba(${c.map(Math.round)},${a})`,qor=(c,k)=>c.map(v=>k<0?v*(1+k):v+(255-v)*k);
const SHARBAT=[['Qulupnay','#f2405f'],['Apelsin','#ff8f1c'],['Limon','#ffe14d'],['Kivi','#86c83c'],['Ko‘k limonad','#2fb0f2'],['Uzum','#7430a0'],['Anor','#c20f33'],['Mango','#ffae22'],['Tarvuz','#ff6a70'],['Yalpiz','#4fd3b0'],['Golubika','#4a52c9'],['Shaftoli','#ffb68a'],['Olma','#c9dd5a'],['Lavanda','#bb9df0'],['Sut','#fffaf1'],['Shokolad','#6d3b22'],['Choy','#b65a1b'],['Suv','#d8f1fa']];
const MEVA=[['muz','Muz',27],['yur','Yurak muz',26],['qul','Qulupnay',27],['mal','Malina',20],['gol','Golubika',15],['lim','Limon',31],['ape','Apelsin',34],['lay','Laym',28],['kiv','Kivi',28],['yal','Yalpiz',25],['tar','Tarvuz',30],['man','Mango',20],['ana','Ananas',30],['ano','Anor',11],['bob','Boba',13],['jel','Jele',18]];
const SUZ={bob:.5,jel:.62,ano:.7};
const USTI=[['Oq krem',30],['Pushti krem',30],['Shokolad krem',30],['Vanil muzqaymoq',46],['Qulupnay muzqaymoq',46],['Sepki',16],['Karamel',20],['Gilos',18]];
const KREMR=['#fffaf0','#ffb3c8','#8a5232','#ffefb5','#ff9db0'];
const CHET=[['Qizil somon','#ee2f46'],['Ko‘k somon','#2c7be5'],['Yashil somon','#20a06a'],['Tilla somon','#e5a91b'],['Pushti soyabon','#ff5c93'],['Sariq soyabon','#ffc12e'],['Limon'],['Apelsin'],['Qulupnay'],['Ananas'],['Gul'],['Yurak'],['Yulduz'],['Kapalak'],['Bayroqcha'],['Yalpiz']];
// [nom, balandlik, oyoq, kenglik nuqtalari pastdan tepaga, turi]
const STAKAN=[['Baland',350,12,[92,98,106,114,122]],['Qorinli',318,62,[46,122,132,104,112,138]],['Banka',300,12,[122,130,130,128,112,112],'dasta'],['Boba',345,8,[90,100,110,120,130],'qopqoq'],['Krujka',262,14,[134,136,136,136,136],'dasta'],['Kosa',222,84,[38,104,138,152,160]]];
// devor, devor naqshi, stol, stol katagi, yozuv
const FON=[['Limon','#ffcb3d','#ffd75f','#fff6e0','#1f7a5c','#10382d'],['Tarvuz','#ff7d75','#ff918a','#fff3ec','#2b9c68','#4a0f1c'],['Dengiz','#58c3ee','#73cff3','#fffaf0','#f2452e','#08344f'],['Pista','#a9d98c','#b9e29f','#fff8ea','#e8457a','#1d4423'],['Binafsha','#b394f0','#c0a5f4','#fff5fb','#ff8f1c','#2f1660'],['Kecha','#1d2b5c','#26366e','#f4e6ff','#7a4fc2','#ffe7a6']];
const N=40,TUB=640,ENGM=30,ENGU=26,ENGC=8;
const yangi=()=>({g:0,f:0,lev:0,col:[],it:[],ust:[],chet:[],kim:'',til:''});

/* ---------- stakan shakli ---------- */
const G=T=>STAKAN[T.g],yb=T=>TUB-G(T)[2],yt=T=>yb(T)-G(T)[1],SL=T=>G(T)[1]*.9/N,sathY=T=>yb(T)-T.lev*SL(T);
function hw(T,y){const p=G(T)[3],t=cheg((yb(T)-y)/G(T)[1],0,1)*(p.length-1),i=Math.min(p.length-2,t|0),f=t-i,a=p[i],b=p[i+1],z=p[i-1]??a,d=p[i+2]??b;return .5*(2*a+(b-z)*f+(2*z-5*a+4*b-d)*f*f+(3*a-z-3*b+d)*f*f*f)}
const ogiz=T=>hw(T,yt(T)-1);
function ichYol(T,q=0){const p=new Path2D,a=yt(T),b=yb(T);for(let i=0;i<=24;i++){const y=a+(b-a)*i/24;p[i?'lineTo':'moveTo'](300-hw(T,y)+q,y)}const w=hw(T,b)-q;p.ellipse(300,b,w,w*.13,0,PI,0,true);for(let i=24;i>=0;i--){const y=a+(b-a)*i/24;p.lineTo(300+hw(T,y)-q,y)}p.closePath();return p}

/* ---------- havola kodi ---------- */
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№';
const matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
function kodla(T){let s='1';const c=(v,n)=>{for(let i=n-1;i>=0;i--)s+=A64[v>>6*i&63]},q=(v,a,b,m)=>Math.round((cheg(v,a,b)-a)/(b-a)*m);
c(T.g*8+T.f,1);const r=[];for(const k of T.col){const v=k.map(x=>Math.round(cheg(x,0,255)*31/255)),z=v[0]<<10|v[1]<<5|v[2],o=r[r.length-1];if(o&&o[0]===z&&o[1]<8)o[1]++;else r.push([z,1])}
c(r.length,1);for(const[z,n]of r)c(z<<3|n-1,3);
c(T.it.length,1);for(const i of T.it)c(i.t<<20|q(i.x,-165,165,127)<<13|q(i.y,180,680,255)<<5|q(((i.a%(2*PI))+2*PI)%(2*PI),0,2*PI,31),4);
c(T.ust.length,1);for(const u of T.ust)c(u.k<<15|q(u.x,-165,165,127)<<8|q(u.d,-20,235,255),3);
c(T.chet.length,1);for(const h of T.chet)c(h.t<<8|q(h.x,-165,165,255),2);
return s+btoa(String.fromCharCode(...matnB([T.kim,T.til].map(x=>x.replace(/\n/g,' ')).join('\n')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function och(s){try{if(s[0]!=='1')return null;let p=1;const d=n=>{let v=0;while(n--){const k=A64.indexOf(s[p++]||'!');if(k<0)throw 0;v=v*64+k}return v},q=(v,a,b,m)=>a+v*(b-a)/m,son=m=>{const v=d(1);if(v>m)throw 0;return v},T=yangi();
let v=d(1);T.g=v>>3;T.f=v&7;if(!STAKAN[T.g]||!FON[T.f])throw 0;
for(let k=son(N);k--;){v=d(3);const z=v>>3,c=[z>>10&31,z>>5&31,z&31].map(x=>x*255/31);for(let i=(v&7)+1;i--;)T.col.push(c.slice())}if(T.col.length>N)throw 0;T.lev=T.col.length;
for(let k=son(ENGM);k--;){v=d(4);T.it.push({t:v>>20,x:q(v>>13&127,-165,165,127),y:q(v>>5&255,180,680,255),a:q(v&31,0,2*PI,31),vx:0,vy:0})}
for(let k=son(ENGU);k--;){v=d(3);T.ust.push({k:v>>15,x:q(v>>8&127,-165,165,127),d:q(v&255,-20,235,255)})}
for(let k=son(ENGC);k--;){v=d(2);T.chet.push({t:v>>8,x:q(v&255,-165,165,255)})}
const m=Bmatn([...atob(s.slice(p).replace(/-/g,'+').replace(/_/g,'/'))].map(x=>x.charCodeAt(0))).split('\n');T.kim=(m[0]||'').slice(0,18);T.til=(m[1]||'').slice(0,90);return T}catch(e){return null}}

/* ---------- fizika: meva tushadi, suzadi, ustma-ust turadi ---------- */
function qadamla(T,dt,tushdi){const sy=sathY(T),L=T.lev>.3,a=yt(T),b=yb(T);
for(const i of T.it){const r=MEVA[i.t][2],s=L?cheg((i.y+r-sy)/(2*r),0,1):0,k=SUZ[MEVA[i.t][0]]||1.45;if(s>.15&&!i.ho){i.ho=1;tushdi?.(i,1)}
i.vy+=1700*(1-s*k)*dt;const q=Math.exp(-dt*(.5+s*5));i.vx*=q;i.vy*=q;i.px=i.x;i.py=i.y;i.x+=i.vx*dt;i.y+=i.vy*dt;i.a+=(i.x-i.px)/r*.7}
for(let n=0;n<5;n++){for(let j=0;j<T.it.length;j++){const i=T.it[j],r=MEVA[i.t][2];for(let m=0;m<j;m++){const o=T.it[m],R=(r+MEVA[o.t][2])*.94;let dx=i.x-o.x,dy=i.y-o.y,d=Math.hypot(dx,dy);if(d<R){if(d<.01){dx=.1;dy=1;d=1}const f=(R-d)/d*.45;i.x+=dx*f;i.y+=dy*f;o.x-=dx*f;o.y-=dy*f}}
const l=Math.max(0,hw(T,i.y)-r*.9-4);if(Math.abs(i.x)>l)i.x=i.x<0?-l:l;if(i.y>b-r*.85){i.y=b-r*.85;if(!i.ho){i.ho=1;tushdi?.(i,0)}}}}
for(const i of T.it){i.vx=cheg((i.x-i.px)/dt,-700,700);i.vy=cheg((i.y-i.py)/dt,i.y<sy?-220:-500,900);if(Math.hypot(i.vx,i.vy)<7)i.vx=i.vy=0;else if(!L||i.y<sy)i.vx*=.97}}
// krem va muzqaymoq qayerga o'tiradi (sathdan balandligi)
function ustJoy(T,k,x,M=T.ust){const r=USTI[k][1],sy=sathY(T),sep=k===5||k===6;let d=T.lev>.3?(sep?0:r*.35):-4+(sep?0:r*.6);
for(const i of T.it){const R=MEVA[i.t][2],dx=Math.abs(x-i.x);if(Math.abs(i.vy)<150&&dx<R*.8)d=Math.max(d,sy-i.y+Math.sqrt(R*R-dx*dx)*.8+(sep?0:r*.3))}
for(const u of M){if(u.k===5||u.k===6)continue;const R=USTI[u.k][1],dx=Math.abs(x-u.x);if(sep){if(dx<R)d=Math.max(d,u.d+Math.sqrt(R*R-dx*dx)*.72)}else{const S=(R+r)*.64;if(dx<S)d=Math.max(d,u.d+Math.sqrt(S*S-dx*dx)*.9)}}
return d}
// sharbat ko'tarilsa yoki meva siljisa, krem ham joyiga tushib-chiqadi
function ustTush(T,dt){T.ust.forEach((u,i)=>{const q=ustJoy(T,u.k,u.x,T.ust.slice(0,i))-u.d;if(Math.abs(q)>3)u.d+=q*Math.min(1,dt*6);const x=ustChegara(T,u.k,u.x,u.d);if(Math.abs(x-u.x)>3)u.x+=(x-u.x)*Math.min(1,dt*6)})}
const ustChegara=(T,k,x,d)=>{const y=sathY(T)-d,l=Math.max(0,y>yt(T)?hw(T,y)-USTI[k][1]*.8:ogiz(T)-USTI[k][1]*.75-(yt(T)-y)*.35);return cheg(x,-l,l)};

/* ---------- rasmlar ---------- */
const TR=(x,f)=>{x.save();f();x.restore()},doira=(x,a,b,r,c)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()},oval=(x,a,b,r,q,c,e=0)=>{x.beginPath();x.ellipse(a,b,r,q,e,0,7);x.fillStyle=c;x.fill()},yol=(x,d,c,s,w)=>{const p=new Path2D(d);if(c){x.fillStyle=c;x.fill(p)}if(s){x.strokeStyle=s;x.lineWidth=w||2;x.lineCap=x.lineJoin='round';x.stroke(p)}};
const YUR='M0 22C-34-2-24-25-10-22Q-3-21 0-13Q3-21 10-22C24-25 34-2 0 22Z';
function tilim(x,r,p,g,o,n){doira(x,0,0,r,p);doira(x,0,0,r*.88,o);for(let i=0;i<n;i++)TR(x,()=>{x.rotate(i*2*PI/n);x.beginPath();x.moveTo(r*.1,0);const a=PI/n*.82;x.lineTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72);x.quadraticCurveTo(r*.92,0,Math.cos(a)*r*.72,-Math.sin(a)*r*.72);x.closePath();x.fillStyle=g;x.fill();x.strokeStyle=g;x.lineWidth=r*.07;x.lineJoin='round';x.stroke()});oval(x,-r*.3,-r*.35,r*.28,r*.13,'rgba(255,255,255,.35)',-.7)}
function barg(x,r,n=0){const B=(a,l)=>TR(x,()=>{x.rotate(a);yol(x,`M0 0C${l*.5} ${-l*.15} ${l*.5} ${-l*.8} 0 ${-l}C${-l*.5} ${-l*.8} ${-l*.5} ${-l*.15} 0 0Z`,'#37a85c');yol(x,`M0 0V${-l*.8}M0 ${-l*.35}L${l*.2} ${-l*.52}M0 ${-l*.35}L${-l*.2} ${-l*.52}`,null,'#1f7f42',1.6)});x.translate(0,r*.55);B(-1.05,r*1.3);B(1.05,r*1.3);B(0,r*1.5)}
function qulup(x,r){const k=r/27;x.scale(k,k);yol(x,'M0 27C-16 20-27 0-23-11Q-18-21 0-17Q18-21 23-11C27 0 16 20 0 27Z','#ec2743');yol(x,'M9 20Q23 5 21-10Q25 4 9 20Z','#c3142f');for(const[a,b]of[[-12,-6],[0,-8],[12,-6],[-7,3],[6,3],[-2,13],[14,4],[-15,4]])oval(x,a,b,1.5,2.4,'#ffdf7a');yol(x,'M0-14Q-9-8-17-13Q-10-16-9-20Q-4-19 0-25Q4-19 9-20Q10-16 17-13Q9-8 0-14Z','#3fa34c')}
function gilos(x,r){yol(x,`M0 ${-r*.6}Q${r*.2} ${-r*1.9} ${r*1.1} ${-r*2.3}`,null,'#3c7d35',3);doira(x,0,0,r,'#cf1135');oval(x,-r*.35,-r*.4,r*.3,r*.17,'rgba(255,255,255,.7)',-.6)}
function mevaChiz(x,t,r){const k=MEVA[t][0];({
muz(){const p=`M${-r*.9} ${-r*.66}Q${-r*.9} ${-r*.9} ${-r*.66} ${-r*.9}H${r*.66}Q${r*.9} ${-r*.9} ${r*.9} ${-r*.66}V${r*.66}Q${r*.9} ${r*.9} ${r*.66} ${r*.9}H${-r*.66}Q${-r*.9} ${r*.9} ${-r*.9} ${r*.66}Z`;yol(x,p,'rgba(226,246,255,.72)','rgba(255,255,255,.95)',3);x.scale(.62,.62);yol(x,p,'rgba(255,255,255,.35)','rgba(140,200,232,.5)',2.5);yol(x,`M${-r*.5} ${-r*.1}Q${-r*.5} ${-r*.5} ${-r*.1} ${-r*.5}`,null,'#fff',6)},
yur(){x.scale(r/24,r/24);yol(x,YUR,'rgba(255,205,224,.82)','rgba(255,255,255,.95)',2.6);yol(x,'M-14-10Q-13-16-8-16',null,'#fff',4)},
qul(){qulup(x,r)},
mal(){doira(x,0,0,r*.86,'#d11f58');for(const[a,b]of[[0,-.55],[-.5,-.3],[.5,-.3],[-.68,.2],[0,0],[.68,.2],[-.36,.55],[.36,.55],[0,.82]]){doira(x,a*r,b*r,r*.33,'#ea3a72');oval(x,a*r-r*.08,b*r-r*.1,r*.11,r*.08,'#ffa5c2')}},
gol(){doira(x,0,0,r,'#4553b5');doira(x,r*.1,r*.12,r*.85,'#36439c');yol(x,`M0 ${-r*.5}L${r*.15} ${-r*.18}L${r*.48} ${-r*.18}L${r*.2} ${r*.05}L${r*.3} ${r*.4}L0 ${r*.18}L${-r*.3} ${r*.4}L${-r*.2} ${r*.05}L${-r*.48} ${-r*.18}L${-r*.15} ${-r*.18}Z`,'#232d72');oval(x,-r*.45,-r*.5,r*.22,r*.13,'#a9b4f5',-.7)},
lim(){tilim(x,r,'#ffcf1f','#ffe45c','#fffbe0',8)},ape(){tilim(x,r,'#ff7f11','#ffa63d','#fff0d2',9)},lay(){tilim(x,r,'#4ba32f','#a9dc5f','#f3fbdc',8)},
kiv(){doira(x,0,0,r,'#8a6237');doira(x,0,0,r*.9,'#8fce3c');doira(x,0,0,r*.5,'#b9e26b');oval(x,0,0,r*.27,r*.2,'#f6fbd6');for(let i=0;i<14;i++)TR(x,()=>{x.rotate(i*PI/7);oval(x,r*.5,0,r*.1,r*.045,'#1e2a12')})},
yal(){barg(x,r*.95)},
tar(){const s=r/30;x.scale(s,s);yol(x,'M0-30L31 17Q0 36-31 17Z','#2f9e4f');yol(x,'M0-30L27 11Q0 27-27 11Z','#eefbd5');yol(x,'M0-30L24 7Q0 21-24 7Z','#ff4a5c');for(const[a,b]of[[0,-10],[-8,2],[8,2],[0,9]])oval(x,a,b,1.8,3,'#3a1016')},
man(){const p=s=>`M${-s} ${-s*.8}Q${-s} ${-s} ${-s*.8} ${-s}H${s*.8}Q${s} ${-s} ${s} ${-s*.8}V${s*.8}Q${s} ${s} ${s*.8} ${s}H${-s*.8}Q${-s} ${s} ${-s} ${s*.8}Z`;yol(x,p(r*.85),'#f79a10');x.translate(-r*.1,-r*.12);yol(x,p(r*.7),'#ffbd3b');yol(x,`M${-r*.45} ${-r*.4}H${r*.1}`,null,'#ffe09a',4)},
ana(){doira(x,0,0,r,'#d98e12');for(let i=0;i<12;i++)TR(x,()=>{x.rotate(i*PI/6);doira(x,r*.9,0,r*.14,'#e8a41f')});doira(x,0,0,r*.86,'#ffd93b');for(let i=0;i<12;i++)TR(x,()=>{x.rotate(i*PI/6+.2);yol(x,`M${r*.42} 0H${r*.74}`,null,'#f2b71d',2.5)});doira(x,0,0,r*.26,'#fff3a8')},
ano(){yol(x,`M0 ${-r}C${r*1.1} ${-r*.5} ${r} ${r} 0 ${r}C${-r} ${r} ${-r*1.1} ${-r*.5} 0 ${-r}Z`,'#d3143c');oval(x,-r*.25,-r*.15,r*.22,r*.35,'#ff8aa0',.3)},
bob(){doira(x,0,0,r,'#33190f');oval(x,-r*.3,-r*.38,r*.34,r*.2,'#a5765a',-.6)},
jel(){yol(x,`M${-r*.8} ${-r*.8}H${r*.8}V${r*.8}H${-r*.8}Z`,'rgba(77,208,130,.85)','#2eb36c',3);yol(x,`M${-r*.45} ${-r*.4}H${r*.2}`,null,'#d6ffe5',4)}})[k]()}
const tas=(s,i)=>{const v=Math.sin(s*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
function ustChiz(x,k,ur=1){const r=USTI[k][1];if(k<3){const c=KREMR[k],s=rgb(qor(hx(c),k===2?-.25:-.1));for(const[y,w,h]of[[r*.38,1,.44],[-r*.05,.78,.38],[-r*.42,.5,.32]]){oval(x,0,y+3,r*w,r*h,s);oval(x,0,y,r*w,r*h,c);for(let i=-2;i<=2;i++)yol(x,`M${i*r*w*.36-3} ${y-r*h*.5}Q${i*r*w*.42+5} ${y} ${i*r*w*.36} ${y+r*h*.72}`,null,s,1.8)}yol(x,`M${-r*.3} ${-r*.5}Q${-r*.05} ${-r*1.15} ${r*.16} ${-r*1.05}Q${r*.02} ${-r*.8} ${r*.3} ${-r*.5}Z`,c)}
else if(k<5){const c=KREMR[k],s=rgb(qor(hx(c),-.12));x.beginPath();x.arc(0,0,r,PI*.98,PI*.02);for(let i=6;i>=-6;i-=2)x.quadraticCurveTo((i-1+1)*r/6,r*(.36+(i%4?.12:0)),(i-1)*r/6,r*.16);x.closePath();x.fillStyle=c;x.fill();oval(x,-r*.35,-r*.5,r*.3,r*.16,'rgba(255,255,255,.55)',-.6);for(let i=0;i<9;i++)doira(x,(tas(3,i)-.5)*r*1.4,-r*.55*tas(7,i),2,s);if(k===4)for(let i=0;i<5;i++)oval(x,(tas(5,i)-.5)*r*1.3,-r*.7*tas(9,i),4,3,'#e2395c',i)}
else if(k===5){const C=['#f2405f','#ffcb3d','#2fb0f2','#4fc36b','#b66bff','#ff8f1c','#fff'];for(let i=0;i<9;i++)TR(x,()=>{const a=(tas(ur,i)-.5)*46;x.translate(a,-4+tas(ur,i+20)*9+a*a*.012);x.rotate(tas(ur,i+40)*3);yol(x,'M-5 0H5',null,C[i%7],4)})}
else if(k===6){const h=8+tas(ur,1)*16;yol(x,`M-22 2Q-20-8 0-8Q20-8 22 2Q21 9 14 6Q12 ${h*.7} 8 5Q2 4 2 ${h}Q-2 ${h+7} -6 ${h}Q-6 4-12 7Q-22 10-22 2Z`,'#c8721a');yol(x,'M-12-3Q0-6 9-3',null,'#f5b45c',2.5)}
else gilos(x,r)}
// chetdagi bezak: orqa qismi (somon, cho'p) va old qismi
function chetOrqa(x,T,h){const a=yt(T),X=300+h.x,e=h.x<0?-1:1;if(h.t<4){const c=CHET[h.t][1],by=yb(T)-8,bx=300-e*hw(T,by)*.45,tx=X+e*16,ty=a-92,p=`M${bx} ${by}L${tx} ${ty}L${tx+e*48} ${ty-20}`;yol(x,p,null,rgb(qor(hx(c),-.2)),17);yol(x,p,null,c,13);x.save();x.setLineDash([9,14]);yol(x,p,null,'rgba(255,255,255,.85)',13);x.lineCap='butt';x.restore();yol(x,`M${bx-3} ${by}L${tx-3} ${ty}`,null,'rgba(255,255,255,.4)',2.5)}
else if(h.t<6||h.t>9&&h.t<15)yol(x,`M${X-e*46} ${a+86}L${X+e*6} ${a-52}`,null,'#c48d4f',5)}
function chetOld(x,T,h){const a=yt(T),e=h.x<0?-1:1;if(h.t<4)return;x.translate(300+h.x,a);if(h.t<6){x.translate(e*8,-56);x.rotate(e*.36);const c=CHET[h.t][1];yol(x,'M-52 16Q-44-30 0-36Q44-30 52 16Q44 8 35 16Q26 8 17 16Q8 8 0 16Q-8 8-17 16Q-26 8-35 16Q-44 8-52 16Z',c);yol(x,'M-35 16Q-28-22 0-36Q-14-14-17 16Q-26 8-35 16ZM35 16Q28-22 0-36Q14-14 17 16Q26 8 35 16Z','rgba(255,255,255,.72)');yol(x,'M0-36V-46',null,'#c48d4f',5)}
else if(h.t===6||h.t===7){x.translate(0,-12);x.rotate(e*.2);mevaChiz(x,h.t-1,42)}
else if(h.t===8){x.translate(0,-8);x.rotate(e*.2);qulup(x,36)}
else if(h.t===9){x.translate(0,-10);x.rotate(e*.25);TR(x,()=>{x.translate(0,-28);for(const g of[-.9,-.45,0,.45,.9])TR(x,()=>{x.rotate(g);yol(x,'M-7 0Q-5-32 0-48Q5-32 7 0Z',Math.abs(g)===.45?'#2c8a45':'#43ab58')})});mevaChiz(x,12,38)}
else if(h.t===10){x.translate(e*8,-56);for(let i=0;i<5;i++)TR(x,()=>{x.rotate(i*PI*.4);yol(x,'M0 0C-26-10-24-44 0-40C24-44 26-10 0 0Z','#ff4f86');yol(x,'M0-6V-26',null,'#c51d5b',3)});yol(x,'M0 0L14-16',null,'#ffcb3d',5);doira(x,15,-18,4,'#ffe48a')}
else if(h.t===11){x.translate(e*8,-62);x.scale(1.35,1.35);yol(x,YUR,'#f2294b');yol(x,'M-14-10Q-13-16-8-16',null,'#ffb3c0',4)}
else if(h.t===12){x.translate(e*8,-62);x.beginPath();for(let i=0;i<10;i++){const r=i%2?15:34,g=i*PI/5-PI/2;x.lineTo(Math.cos(g)*r,Math.sin(g)*r)}x.closePath();x.fillStyle=x.strokeStyle='#ffc21f';x.lineJoin='round';x.lineWidth=7;x.fill();x.stroke()}
else if(h.t===13){x.translate(e*8,-58);x.rotate(e*.25);for(const s of[-1,1])TR(x,()=>{x.scale(s,1);yol(x,'M2-4C14-42 50-38 42-12C38 2 20 4 2 2Z','#3aa0f0');yol(x,'M2 2C22 4 36 10 28 24C20 34 6 20 2 6Z','#7b5be0');doira(x,30,-18,6,'#dff1ff')});yol(x,'M0-14V16',null,'#1d2b5c',6);yol(x,'M0-14L-8-26M0-14L8-26',null,'#1d2b5c',2.5)}
else if(h.t===14){x.translate(e*6,-52);yol(x,`M0-26L${e*58}-12L0 10Z`,'#f2452e');yol(x,`M0-16L${e*30}-11L0-1Z`,'#fff')}
else{x.translate(0,-24);barg(x,34)}}

/* ---------- sahna ---------- */
function fonChiz(x,T,W,H,s,ox,oy){const f=FON[T.f],ty=oy+598*s;x.fillStyle=f[1];x.fillRect(0,0,W,H);x.fillStyle=f[2];const R=Math.hypot(W,H),cx=ox+300*s,cy=oy+430*s;for(let i=0;i<16;i++){x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,i*PI/8,i*PI/8+PI/16);x.fill()}
x.fillStyle=f[3];x.fillRect(0,ty,W,H-ty);const k=46*s,n=Math.ceil(W/k/2)+1;x.fillStyle=f[4];for(let q=0;ty+q*k*.62<H&&q<12;q++)for(let i=-n;i<=n;i++)if((i+q)&1)x.fillRect(Math.floor(cx+(i-.5)*k),ty+62*s+q*k*.62,Math.ceil(k),k*.62+1);x.fillStyle=f[3];x.fillRect(0,ty,W,62*s);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,ty+58*s,W,4*s)}
function ichimlikChiz(x,T,o={}){const a=yt(T),b=yb(T),sl=SL(T),sy=sathY(T),t=o.t||0,A=o.A||0,g=G(T),ow=ogiz(T),L=T.lev>.2,yolI=ichYol(T,5),bw=hw(T,b);
oval(x,300,TUB+4,Math.max(110,bw)*1.15,17,'rgba(0,0,0,.16)');
if(g[4]==='dasta'){const y1=a+G(T)[1]*.25,y2=a+G(T)[1]*.72,w=hw(T,y1);const p=`M${300+w-4} ${y1}C${300+w+78} ${y1-14} ${300+w+78} ${y2+14} ${300+w-4} ${y2}`;yol(x,p,null,'rgba(255,255,255,.55)',22);yol(x,p,null,'rgba(255,255,255,.55)',9)}
if(g[2]>40){const w=g[2]>70?92:84;yol(x,`M${300-bw*.5} ${b}Q300 ${b+24} 290 ${TUB-14}Q270 ${TUB-4} ${300-w} ${TUB}Q300 ${TUB+20} ${300+w} ${TUB}Q330 ${TUB-4} 310 ${TUB-14}Q300 ${b+24} ${300+bw*.5} ${b}Z`,'rgba(255,255,255,.72)','#fff',3)}
x.fillStyle='rgba(255,255,255,.3)';x.fill(ichYol(T));
oval(x,300,a,ow,ow*.12,'rgba(255,255,255,.28)');
for(const h of T.chet)TR(x,()=>chetOrqa(x,T,h));if(o.somon)TR(x,()=>chetOrqa(x,T,{t:0,x:45}));
const w=Math.max(4,hw(T,sy)-5),ry=w*.12,eg=A*Math.sin(t*9)*.05;let gr;
const suyuq=al=>TR(x,()=>{x.clip(yolI);x.globalAlpha=al;x.fillStyle=gr;x.fillRect(100,sy,400,b-sy+40);TR(x,()=>{x.beginPath();x.rect(100,sy-60,400,60);x.clip();x.beginPath();x.ellipse(300,sy,w+6,ry,eg,0,7);x.fill()})});
if(L){gr=x.createLinearGradient(0,b,0,b-N*sl);T.col.forEach((c,i)=>{gr.addColorStop(cheg((i+.3)/N,0,1),rgb(c));gr.addColorStop(cheg((i+.7)/N,0,1),rgb(c))});suyuq(.92);
const c=T.col[T.col.length-1];x.beginPath();x.ellipse(300,sy,w,ry,eg,0,7);x.fillStyle=rgb(qor(c,.32),.95);x.fill()}
const I=i=>TR(x,()=>{x.translate(300+i.x,i.y);x.rotate(i.a);mevaChiz(x,i.t,MEVA[i.t][2])});
TR(x,()=>{if(o.qirq!==0){const p=new Path2D(yolI);p.rect(100,-400,400,a+400);x.clip(p)}T.it.forEach(I)});
if(L){TR(x,()=>{x.beginPath();x.rect(100,sy+ry*.5,400,900);x.clip();suyuq(.4)});
if(o.aylan>.02)TR(x,()=>{x.clip(yolI);x.globalAlpha=Math.min(.6,o.aylan);for(let i=0;i<5;i++){const y=sy+(b-sy)*(i+.6)/5.4,W=hw(T,y)*.8,f=t*7+i*1.3;x.beginPath();x.ellipse(300,y,W,W*.13,0,f,f+2.1);x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';x.stroke()}});
if(o.puf)for(const p of o.puf){x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.8;x.stroke()}}
o.oqim?.(sy);
T.ust.forEach((u,i)=>TR(x,()=>{if(o.soj!=null)x.globalAlpha=o.soj;x.translate(300+u.x,sy-u.d+(L?Math.sin(t*2)*1.2:0));if(u.d<20&&sy>a+30&&u.k<7){const c=new Path2D;c.rect(-hw(T,sy)-u.x+5,-300,hw(T,sy)*2-10,700);x.clip(c)}ustChiz(x,u.k,i+1)}));
// shisha oldi
x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=5;x.lineJoin='round';const P=new Path2D;for(let i=0;i<=24;i++){const y=a+(b-a)*i/24;P[i?'lineTo':'moveTo'](300-hw(T,y),y)}P.ellipse(300,b,bw,bw*.13,0,PI,0,true);for(let i=24;i>=0;i--){const y=a+(b-a)*i/24;P.lineTo(300+hw(T,y),y)}x.stroke(P);
const Y=f=>a+(b-a)*f,bl=(s,f1,f2,w,c)=>{x.beginPath();for(let i=0;i<=10;i++){const y=Y(f1+(f2-f1)*i/10);x.lineTo(300+s*(hw(T,y)-20),y)}x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.stroke()};bl(-1,.13,.6,10,'rgba(255,255,255,.5)');bl(-1,.68,.74,10,'rgba(255,255,255,.5)');bl(1,.3,.85,4,'rgba(255,255,255,.35)');
x.beginPath();x.ellipse(300,a,ow,ow*.12,0,0,PI);x.strokeStyle='#fff';x.lineWidth=g[4]==='qopqoq'?10:6;x.stroke();x.beginPath();x.ellipse(300,a,ow,ow*.12,0,PI,2*PI);x.lineWidth=2.5;x.strokeStyle='rgba(255,255,255,.6)';x.stroke();
if(g[4]==='qopqoq'){const y=Y(.62);TR(x,()=>{x.translate(300,y);x.scale(1.5,1.5);yol(x,YUR,'rgba(255,255,255,.85)')})}
for(const h of T.chet)TR(x,()=>chetOld(x,T,h))}
// ko'zacha: jo'mragi (0,0) da, burchagi e
function kozacha(x,c,e){x.rotate(e);const C=hx(c);yol(x,'M104 30C158 20 158 104 104 96',null,'rgba(255,255,255,.95)',13);yol(x,'M0 0Q16 4 20 22L14 104Q14 124 34 124H90Q110 124 110 104L104 0Q50 14 0 0Z','rgba(255,255,255,.62)');
TR(x,()=>{x.clip(new Path2D('M4 2Q20 8 24 24L19 104Q19 119 35 119H89Q105 119 105 104L100 4Z'));x.rotate(-e);x.fillStyle=rgb(C);x.beginPath();x.rect(-200,e<-.3?6:44,500,400);x.fill();x.fillStyle=rgb(qor(C,.35));x.fillRect(-200,e<-.3?2:40,500,8)});
yol(x,'M0 0Q16 4 20 22L14 104Q14 124 34 124H90Q110 124 110 104L104 0Q50 14 0 0Z',null,'#fff',5);yol(x,'M34 40L31 92',null,'rgba(255,255,255,.75)',7)}
if(typeof module!=='undefined')module.exports={yangi,kodla,och};
