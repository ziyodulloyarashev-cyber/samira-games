/* Shashka qoidalari va kompyuter raqib (rus shashkasi). Sahifa ham, orqa ishchi (Worker) ham shu bitta funksiyani ishlatadi.
   Katak raqami 0–31: tepadan pastga, faqat qora kataklar. Dona: 1 oq, 2 oq damka, -1 qora, -2 qora damka.
   Yurish: {p:[katak,...yo‘l], c:[urilgan kataklar], k:oxirida qanday dona}. */
function shashkaMotor(){
const qat=i=>i>>2,ust=i=>2*(i&3)+(i>>2&1?0:1),kat=(r,c)=>r<0||r>7||c<0||c>7?-1:r*4+(c>>1);
// NUR[katak][yo‘nalish]: shu tomondagi kataklar. Yo‘nalish 0,1 = tepaga, 2,3 = pastga
const NUR=[...Array(32)].map((_,i)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b])=>{const o=[];for(let r=qat(i)+a,c=ust(i)+b,k;(k=kat(r,c))>=0;r+=a,c+=b)o.push(k);return o}));
const BELGI=9; // urilgan, lekin hali taxtadan olinmagan dona: ustidan ikkinchi marta o‘tib bo‘lmaydi
const boshi=()=>[...Array(32)].map((_,i)=>i<12?-1:i>19?1:0);
const damkami=(d,i)=>d==1&&i<4?2:d==-1&&i>27?-2:d;
const dush=(x,d)=>x!=0&&x!=BELGI&&(x>0)!=(d>0);
function uradimi(b,s,d){for(const N of NUR[s]){let i=0;if(d==2||d==-2)while(i<N.length&&b[N[i]]==0)i++;if(i+1<N.length&&dush(b[N[i]],d)&&b[N[i+1]]==0)return true}return false}
function urishlar(b,s,out){const d0=b[s],p=[s],c=[];b[s]=0;
 const yur=(q,d)=>{let bor=false;for(const N of NUR[q]){let i=0;const dam=d==2||d==-2;if(dam)while(i<N.length&&b[N[i]]==0)i++;if(i+1>=N.length||!dush(b[N[i]],d)||b[N[i+1]]!=0)continue;
   bor=true;const e=N[i],z=b[e];b[e]=BELGI;let q2=[];if(dam)for(let j=i+1;j<N.length&&b[N[j]]==0;j++)q2.push(N[j]);else q2.push(N[i+1]);
   if(dam){const f=q2.filter(x=>uradimi(b,x,d));if(f.length)q2=f} // urishni davom ettirsa bo‘ladigan katak bo‘lsa, faqat o‘shalar
   c.push(e);for(const x of q2){p.push(x);yur(x,damkami(d,x));p.pop()}c.pop();b[e]=z}
  if(!bor&&c.length)out.push({p:p.slice(),c:c.slice(),k:d})};
 yur(s,d0);b[s]=d0}
function yurishlar(b,t){const u=[];for(let i=0;i<32;i++)if(b[i]*t>0&&uradimi(b,i,b[i]))urishlar(b,i,u);if(u.length)return u;
 for(let i=0;i<32;i++){const d=b[i];if(d*t<=0)continue;if(d==1||d==-1){for(const y of d>0?[0,1]:[2,3]){const x=NUR[i][y][0];if(x!==undefined&&b[x]==0)u.push({p:[i,x],c:[],k:damkami(d,x)})}}
  else for(const N of NUR[i])for(const x of N){if(b[x]!=0)break;u.push({p:[i,x],c:[],k:d})}}return u}
const qil=(b,m)=>{const o=b.slice();o[m.p[0]]=0;for(const x of m.c)o[x]=0;o[m.p[m.p.length-1]]=m.k;return o};

/* ---------- Kompyuter: alfa-beta qidiruv ---------- */
let ur=20261227;const tas=()=>{ur^=ur<<13;ur^=ur>>>17;ur^=ur<<5;return ur|0};
const Z=[...Array(32)].map(()=>[0,0,0,0,0].map(()=>[tas(),tas()])),ZT=[tas(),tas()];
const KAT=1<<18,k1=new Int32Array(KAT),k2=new Int32Array(KAT),hb=new Int32Array(KAT),hch=new Int8Array(KAT),hf=new Int8Array(KAT),hm=new Int16Array(KAT);
const imzo=(b,t)=>{let a=t>0?ZT[0]:0,c=t>0?ZT[1]:0;for(let i=0;i<32;i++)if(b[i]){const z=Z[i][b[i]+2];a^=z[0];c^=z[1]}return[a,c]};
const YOL=new Set([28,24,21,17,14,10,7,3]); // katta yo‘l (a1–h8)
function baho(b,t){let s=0,oq=0,qo=0;for(let i=0;i<32;i++){const d=b[i];if(!d)continue;const r=qat(i),c=ust(i);
  if(d==1)s+=100+(7-r)*3+(c>1&&c<6?4:0)+(r==7?7:0)+(r==1?14:0),oq++;else if(d==-1)s-=100+r*3+(c>1&&c<6?4:0)+(r==0?7:0)+(r==6?14:0),qo++;
  else if(d==2)s+=310+(YOL.has(i)?22:0),oq++;else s-=310+(YOL.has(i)?22:0),qo++}
 s+=(oq-qo)*Math.round(60/(oq+qo)); // ustun tomonga dona almashish foydali
 return s*t}
let tugun=0,muddat=0,yol=[];
function qidir(b,t,ch,al,be,q){if(!(++tugun&511)&&Date.now()>muddat)throw 0;
 const[a,c]=imzo(b,t),key=a+','+c;if(q&&yol.includes(key))return 0;
 const u=yurishlar(b,t);if(!u.length)return-20000+q;if(q>60||ch<=0&&!u[0].c.length)return baho(b,t);
 const h=a&KAT-1,al0=al;let bm=-1;if(k1[h]==a&&k2[h]==c){bm=hm[h];if(q&&hch[h]>=ch&&Math.abs(hb[h])<15000){const v=hb[h];if(hf[h]==0||hf[h]==1&&v>=be||hf[h]==2&&v<=al)return v}}
 const tart=u.map((_,i)=>i).sort((x,y)=>(y==bm)*99-(x==bm)*99+u[y].c.length-u[x].c.length+(Math.abs(u[y].k)-Math.abs(b[u[y].p[0]]))-(Math.abs(u[x].k)-Math.abs(b[u[x].p[0]])));
 let eng=-1e9;yol.push(key);for(const i of tart){const v=-qidir(qil(b,u[i]),-t,u.length==1&&q<40?ch:ch-1,-be,-al,q+1);if(v>eng){eng=v;bm=i;if(v>al)al=v;if(al>=be)break}}yol.pop();
 k1[h]=a;k2[h]=c;hb[h]=eng;hch[h]=Math.max(0,ch);hf[h]=eng>=be?1:eng<=al0?2:0;hm[h]=bm;return eng}
/* Darajalar: ch = necha yurish oldinni ko‘radi, xato = tasodifiy yurish ehtimoli, tar = bahoga qo‘shiladigan tasodif, ms = vaqt chegarasi */
const DARAJA=[{ch:0,xato:.25,tar:60,ms:900},{ch:2,xato:.04,tar:24,ms:900},{ch:4,xato:0,tar:6,ms:400},{ch:30,xato:0,tar:0,ms:400}];
// otgan: o‘yinda oldin bo‘lgan holatlar (takrorlashdan qochish uchun)
function tanla(b,t,dar,otgan=[]){const D=DARAJA[dar],u=yurishlar(b,t);if(u.length<2)return u[0];if(Math.random()<D.xato)return u[Math.random()*u.length|0];
 for(let i=u.length;i-->1;){const j=Math.random()*(i+1)|0;[u[i],u[j]]=[u[j],u[i]]}
 let javob=u[0],R=u.map((m,i)=>({m,v:-i}));tugun=0;muddat=Date.now()+D.ms;const asos=otgan.map(([x,y])=>imzo(x,y)+'');
 try{for(let ch=D.tar?D.ch:1;ch<=D.ch;ch++){let al=-1e9;const Y=[];for(const{m}of R){yol=asos.slice();const v=-qidir(qil(b,m),-t,ch-1,-1e9,D.tar?1e9:-al,1)+(D.tar?Math.random()*D.tar:0);Y.push({m,v});if(v>al){al=v;javob=m}}
   R=Y.sort((x,y)=>y.v-x.v);if(Math.abs(al)>15000)break}}catch(e){if(e!==0)throw e}
 return javob}
// Kim oldinda: 4 yurish oldinni ko‘rib baholaydi. Musbat = oqlar oldinda, 100 = bitta dona atrofida
function ustunlik(b,t){tugun=0;muddat=Infinity;yol=[];return qidir(b,t,4,-1e9,1e9,1)*t}
return{ustunlik,qat,ust,kat,boshi,yurishlar,qil,tanla,imzo}}
