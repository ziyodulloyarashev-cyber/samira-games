// Sudoku qoidasi: yasash, yechish, qiyinligini o‘lchash, yordam. Katak raqami 0 = bo‘sh. Nomzodlar: bitlar (1 raqami = 1-bit)
const SM=(()=>{
const T={},bits=m=>{let n=0;for(;m;m&=m-1)n++;return n},qay=m=>32-Math.clz32(m); // qay(1<<k)=k+1
const R=n=>Math.floor(Math.random()*n),aral=a=>{for(let i=a.length;i-->1;){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// Taxta tuzilishi: n=4 (2×2), 6 (3×2), 9 (3×3)
function tuz(n){if(T[n])return T[n];const w=n==4?2:3,h=n/w,u=[];
 for(let r=0;r<n;r++)u.push([...Array(n)].map((_,c)=>r*n+c));
 for(let c=0;c<n;c++)u.push([...Array(n)].map((_,r)=>r*n+c));
 for(let b=0;b<n;b++){const r0=Math.floor(b/h)*h,c0=b%h*w;u.push([...Array(n)].map((_,i)=>(r0+Math.floor(i/w))*n+c0+i%w))}
 const k=[...Array(n*n)].map((_,i)=>u.map((x,j)=>x.includes(i)?j:-1).filter(j=>j>=0)),q=k.map((js,i)=>[...new Set(js.flatMap(j=>u[j]))].filter(x=>x!=i));
 return T[n]={n,w,h,u,k,q,hamma:(1<<n)-1}}
const mumkin=(t,v,i)=>{let m=t.hamma;for(const j of t.q[i])if(v[j])m&=~(1<<v[j]-1);return m};
// Yechimlar soni (chek gacha); topilgan oxirgi yechim: sana.y
function sana(n,v0,chek=2,taso=false){const t=tuz(n),v=[...v0];let son=0;
 const c=v.map((x,i)=>x?0:mumkin(t,v,i));if(v.some((x,i)=>!x&&!c[i]))return 0;
 const yur=()=>{let b=-1,bn=99;for(let i=0;i<v.length;i++)if(!v[i]){const k=bits(c[i]);if(!k)return;if(k<bn){bn=k;b=i;if(k==1)break}}
  if(b<0){son++;sana.y=[...v];return}
  let ds=[];for(let m=c[b];m;m&=m-1)ds.push(m&-m);if(taso)aral(ds);
  for(const d of ds){v[b]=qay(d);const o=[];for(const j of t.q[b])if(!v[j]&&c[j]&d){c[j]&=~d;o.push(j)}yur();for(const j of o)c[j]|=d;v[b]=0;if(son>=chek)return}};
 yur();return son}
// Bitta raqam topadigan qadam: {i,d,tur:'yolgiz'} (katakka faqat shu sig‘adi) yoki {i,d,tur:'joy',u} (qator, ustun yoki qutida faqat shu katakka sig‘adi)
function oson(t,v,c){const{n,u}=t;
 for(const b of[2*n,n,0])for(let j=b;j<b+n;j++)for(let d=1;d<=n;d++){const f=u[j].filter(i=>!v[i]&&c[i]&1<<d-1);if(f.length==1&&!u[j].some(i=>v[i]==d))return{i:f[0],d,tur:'joy',u:j}}
 const i=v.findIndex((x,i)=>!x&&bits(c[i])==1);return i<0?null:{i,d:qay(c[i]),tur:'yolgiz'}}
// Nomzodlarni kamaytirish: quti bilan qator kesishmasi, juftlik va uchliklar
function ozayt(t,v,c){const{u,n}=t;let o=false;const ol=(i,m)=>{if(!v[i]&&c[i]&m){c[i]&=~m;o=true}};
 for(let a=0;a<u.length;a++)for(let d=1;d<=n;d++){const m=1<<d-1,f=u[a].filter(i=>!v[i]&&c[i]&m);if(f.length<2)continue;
  for(let b=0;b<u.length;b++)if(b!=a&&f.every(i=>u[b].includes(i)))for(const i of u[b])if(!f.includes(i))ol(i,m);if(o)return true}
 for(const x of u){const e=x.filter(i=>!v[i]);for(const k of[2,3]){if(e.length<=k)continue;
  const tan=(s,j)=>{if(s.length==k){const m=s.reduce((a,i)=>a|c[i],0);if(bits(m)==k)for(const i of e)if(!s.includes(i))ol(i,m);return o}for(;j<e.length;j++)if(bits(c[e[j]])<=k&&tan([...s,e[j]],j+1))return true;return false};if(tan([],0))return true}
  // yashirin juftlik: ikki raqam faqat ikki katakda
  if(e.length>2)for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){const m=1<<p|1<<q,f=e.filter(i=>c[i]&m);if(f.length==2&&f.some(i=>c[i]&1<<p)&&f.some(i=>c[i]&1<<q)&&f.every(i=>(c[i]&m)==m)){for(const i of f)ol(i,t.hamma&~m);if(o)return true}}}
 return false}
// Qiyinlik: 1 = bittalab topiladi, 2 = juftlik kabi usullar kerak, 3 = undan ham qiyin
function olch(n,p){const t=tuz(n),v=[...p],c=v.map((x,i)=>x?0:mumkin(t,v,i));let q=1;
 while(v.includes(0)){const s=oson(t,v,c);if(s){v[s.i]=s.d;c[s.i]=0;for(const j of t.q[s.i])c[j]&=~(1<<s.d-1)}else if(ozayt(t,v,c))q=2;else return 3}return q}
// n o‘lcham, kam = nechta raqam qoldiriladi, q = kerakli qiyinlik
function yasa(n,kam,q){let zax=null;for(let k=0;k<400;k++){
  sana(n,Array(n*n).fill(0),1,true);const y=sana.y,p=[...y];let son=n*n;
  for(const i of aral([...p.keys()])){if(son<=kam)break;const d=p[i];p[i]=0;if(sana(n,p)==1&&(q>1||olch(n,p)==1))son--;else p[i]=d}
  const o=olch(n,p);if(o==q&&(q>1||son<=kam+1))return{p,y};if(o<=q&&(!zax||o>zax.o))zax={p,y,o}}
 return zax}
// Hozirgi holatda keyingi eng oson qadam
function yordam(n,v,y){const t=tuz(n),c=v.map((x,i)=>x?0:mumkin(t,v,i));for(let k=0;;k++){const s=oson(t,v,c);if(s)return{...s,qiyin:k>0};if(!ozayt(t,v,c))break}
 let b=-1;v.forEach((x,i)=>{if(!x&&(b<0||bits(c[i])<bits(c[b])))b=i});return{i:b,d:y[b],tur:'javob'}}
return{tuz,sana,olch,yasa,yordam,mumkin}})();
if(typeof module!='undefined')module.exports=SM;
