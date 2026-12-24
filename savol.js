/* Savol tuzish yordamchilari. Har bosqich: B('nomi','darslikdagi joyi','qoida','namuna',()=>savol)
   savol = {q: matn, a: to‘g‘ri javob, w: [noto‘g‘rilar], h: yechilishi, f: rasm (ixtiyoriy)} */
const DARS={},MANBA={};
let _s;const SINF=(n,manba)=>{_s=DARS[n]=[];MANBA[n]=manba},B=(nom,joy,qoida,namuna,savol)=>_s.push({nom,joy,qoida,namuna,savol});
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)];
const SH=a=>{a=[...a];for(let i=a.length;i-->1;){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const T=x=>+x.toFixed(6); // kasr hisobidagi mayda xatoni yo‘qotadi
const F=n=>{n=T(n);let[b,k]=String(Math.abs(n)).split('.');if(b.length>4)b=b.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return(n<0?'−':'')+b+(k?','+k:'')};
const QOL=(n,a,ok=x=>x!==a)=>{const r=[];for(const x of n)if(ok(x)&&!r.includes(x))r.push(x);return r};
// Son javobli savol. o.u=birlik, o.w=o‘ylangan xatolar, o.f=rasm, o.min=eng kichik variant
const N=(q,a,h,o={})=>{a=T(a);const k=Number.isInteger(a)?1:10**-(String(a).split('.')[1]||'').length,min=o.min??0;
 const u=o.u?(/[°%]/.test(o.u)?'':' ')+o.u:'',yaqin=SH([a+k,a-k,a+2*k,a-2*k,...(a>=15*k?[a+10*k,a-10*k]:[]),...(a>=200*k?[a+100*k,a-100*k]:[])]);
 const w=QOL([...SH(QOL(o.w||[],a)).slice(0,3),...yaqin,a+3*k,a+4*k,a+5*k].map(T),a,x=>x!==a&&x>=min&&Number.isFinite(x));
 return{q,a:F(a)+u,w:w.slice(0,3).map(x=>F(x)+u),h,f:o.f}};
// So‘z yoki ifoda javobli savol
const C=(q,a,w,h,f)=>({q,a,w:QOL(SH(w),a).slice(0,3),h,f});
const ISM=['Ali','Lola','Jasur','Malika','Anvar','Nilufar','Sardor','Zuhra','Bobur','Dilnoza'],NARSA=['olma','qalam','daftar','shar','konfet','kitob','koptok','gul'];
const IKKI=()=>SH(ISM).slice(0,2);
const FR=(a,b)=>`<span class="fr"><i>${F(a)}</i><i>${F(b)}</i></span>`,AR=(n,a,b)=>`<span class="nb">${n?F(n):''}${a?FR(a,b):''}</span>`;
const EKUB=(a,b)=>b?EKUB(b,a%b):Math.abs(a);
const QIS=(a,b)=>{const g=EKUB(a,b);return[a/g,b/g]},KAS=(a,b)=>{[a,b]=QIS(a,b);return b==1?F(a):FR(a,b)}; // qisqartirilgan kasr
const ARL=(a,b)=>{[a,b]=QIS(a,b);const n=Math.floor(a/b);return b==1?F(a):AR(n,a-n*b,b)}; // aralash son
const TENG=(a,b)=>FR(a,b)+(EKUB(a,b)>1||a>b?' = '+ARL(a,b):''); // 10/4 = 2 butun 1/2
const BIR=['','bir','ikki','uch','to‘rt','besh','olti','yetti','sakkiz','to‘qqiz'],ONL=['','o‘n','yigirma','o‘ttiz','qirq','ellik','oltmish','yetmish','sakson','to‘qson'];
const SOZ=n=>{const uch=n=>[n>99?BIR[Math.floor(n/100)]+' yuz':'',ONL[Math.floor(n/10)%10],BIR[n%10]].filter(Boolean).join(' ');
 return n?[[1e6,'million'],[1e3,'ming'],[1,'']].map(([k,s])=>{const v=Math.floor(n/k)%1000;return v?uch(v)+(s?' '+s:''):''}).filter(Boolean).join(' '):'nol'};
const BEL=(a,b)=>a>b?'&gt;':a<b?'&lt;':'=',TAQ=(q1,q2,a,b,h)=>({q:`Qaysi belgi to‘g‘ri?<br>${q1} <span class="kat"></span> ${q2}`,a:BEL(a,b),w:['&gt;','&lt;','='].filter(x=>x!=BEL(a,b)),h});
/* ---------- Rasmlar ---------- */
const G=(s,w=200,h=120,k='')=>`<svg viewBox="0 0 ${w} ${h}" style="--w:${w}" class="${k}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`;
const TX=(x,y,t,k='')=>`<text x="${x}" y="${y}" ${k}>${t}</text>`,NUQ=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.500" fill="currentColor"/>`;
const TER=(e,n)=>`<span class="ter">${`<b>${e}</b>`.repeat(n)}</span>`,TER2=(a,n,b,m)=>`<div class="ikki">${TER(a,n)}${TER(b,m)}</div>`;
const SHAKL={
 'uchburchak':'<path class="b" d="M60 10 110 100H10z"/>','kvadrat':'<path class="b" d="M15 10h90v90H15z"/>','to‘g‘ri to‘rtburchak':'<path class="b" d="M5 25h110v60H5z"/>','doira':'<circle class="b" cx="60" cy="55" r="46"/>',
 'beshburchak':'<path class="b" d="M60 8 110 45 91 102H29L10 45z"/>','kub':'<path class="b" d="M10 38h62v62H10zM10 38 38 10h62L72 38M100 10v62L72 100V38z"/>','shar':'<circle class="b" cx="60" cy="55" r="46"/><path d="M14 55q46 24 92 0"/><path d="M14 55q46-24 92 0" stroke-dasharray="5 6"/>',
 'silindr':'<path class="b" d="M20 24v64q40 24 80 0V24"/><ellipse class="b" cx="60" cy="24" rx="40" ry="14"/>','konus':'<path class="b" d="M60 6 18 88q42 24 84 0z"/><path d="M18 88q42-20 84 0" stroke-dasharray="5 6"/>','piramida':'<path class="b" d="M58 8 12 86 70 104 110 76z"/><path d="M58 8 70 104"/>'};
const SHK=n=>G(SHAKL[n],120,112,'sm');
const USTUN=(a,b,s)=>`<table class="ust"><tr><td rowspan="2">${s}</td><td>${F(a)}</td></tr><tr><td>${F(b)}</td></tr></table>`;
const SOAT=(h,m)=>{const p=(g,r)=>{const t=(g-90)*Math.PI/180;return`${(75+r*Math.cos(t)).toFixed(1)} ${(75+r*Math.sin(t)).toFixed(1)}`};
 return G(`<circle class="b" cx="75" cy="75" r="70"/>${Array.from({length:12},(_,i)=>{const t=(i*30-60)*Math.PI/180;return TX((75+56*Math.cos(t)).toFixed(1),(75+56*Math.sin(t)+5).toFixed(1),i+1,'class="k"')}).join('')}<path d="M75 75L${p(h%12*30+m/2,30)}" stroke-width="7"/><path d="M75 75L${p(m*6,46)}" stroke-width="4"/>${NUQ(75,75)}`,150,150)};
const burchak=(cx,cy,l,arcs)=>G(l.map(t=>{const r=t*Math.PI/180;return`<path d="M${cx} ${cy}L${(cx+88*Math.cos(r)).toFixed(1)} ${(cy-88*Math.sin(r)).toFixed(1)}"/>`}).join('')+NUQ(cx,cy)+arcs.map(([t,s])=>{const r=t*Math.PI/180;return TX((cx+48*Math.cos(r)).toFixed(1),(cy-48*Math.sin(r)+5).toFixed(1),s)}).join(''),220,cy>120?190:130);
const quti=(a,b,c,t)=>{const s=Math.min(22,150/(a+b*.5),110/(c+b*.5)),x0=12,y0=12+b*s*.5,p=[];for(let i=0;i<=a;i++)p.push(`M${x0+i*s} ${y0}v${c*s}M${x0+i*s} ${y0}l${b*s*.5} ${-b*s*.5}`);for(let j=0;j<=c;j++)p.push(`M${x0} ${y0+j*s}h${a*s}l${b*s*.5} ${-b*s*.5}`);for(let k=1;k<=b;k++)p.push(`M${x0+k*s*.5} ${y0-k*s*.5}h${a*s}v${c*s}`);
 return G(`<path class="b" d="M${x0} ${y0}l${b*s*.5} ${-b*s*.5}h${a*s}v${c*s}l${-b*s*.5} ${b*s*.5}h${-a*s}z"/><path d="${p.join('')}" stroke-width="2"/>`,190,Math.ceil(y0+c*s+12))};
const kub3=(a,b,c,u)=>G(`<path class="b" d="M20 45 55 15h110v60l-35 30H20z"/><path d="M20 45h110v60M130 45l35-30"/>${TX(75,124,a+' '+u)+TX(172,102,b+' '+u)+TX(192,48,c+' '+u)}`,230,132);
// Koordinata nuri: lo..hi, harfli nuqtalar [[son,harf],...]; bosh=hamma son yozilsin
const NUR=(lo,hi,p,q=1,yoz=()=>1)=>{const n=Math.round((hi-lo)/q),s=270/n;return G(`<path d="M15 45H312M304 38l9 7-9 7"/>${Array.from({length:n+1},(_,i)=>`<path d="M${15+i*s} 38v14"/>${yoz(i)?TX(15+i*s,74,F(lo+i*q),'class="k"'):''}`).join('')}${p.map(([x,h])=>`<circle class="n" cx="${(15+(x-lo)/q*s).toFixed(1)}" cy="45" r="7"/>${TX((15+(x-lo)/q*s).toFixed(1),26,h)}`).join('')}`,325,84)};
const TEK=(p,n=7)=>{const s=22,X=x=>24+x*s,Y=y=>16+(n-y)*s;return G(`<path d="${Array.from({length:n+1},(_,i)=>`M${X(i)} ${Y(0)}V${Y(n)}M${X(0)} ${Y(i)}H${X(n)}`).join('')}" stroke-width="1" opacity=".45"/><path d="M${X(0)} ${Y(n)-8}V${Y(0)}H${X(n)+10}"/>${Array.from({length:n+1},(_,i)=>TX(X(i),Y(0)+18,i,'class="k"')+(i?TX(X(0)-12,Y(i)+5,i,'class="k"'):'')).join('')}${p.map(([x,y,h])=>`<circle class="n" cx="${X(x)}" cy="${Y(y)}" r="6"/>${TX(X(x)+13,Y(y)-6,h)}`).join('')}`,200,196)};
const USTD=(nom,son,q)=>G(`${[0,1,2,3,4,5].map(i=>`<path d="M34 ${120-i*20}H300" stroke-width="1" opacity=".45"/>${TX(18,125-i*20,i*q,'class="k"')}`).join('')}${son.map((v,i)=>`<path class="b" d="M${48+i*62} 120V${120-v/q*20}h38V120z"/>${TX(67+i*62,140,nom[i],'class="k"')}`).join('')}<path d="M34 12v108h268"/>`,310,150);
const CHD=(nom,son,q)=>G(`${[0,1,2,3,4,5].map(i=>`<path d="M34 ${120-i*20}H300" stroke-width="1" opacity=".45"/>${TX(18,125-i*20,i*q,'class="k"')}`).join('')}<path class="q" d="M${son.map((v,i)=>`${60+i*54} ${120-v/q*20}`).join('L')}"/>${son.map((v,i)=>`<circle class="n" cx="${60+i*54}" cy="${120-v/q*20}" r="5"/>${TX(60+i*54,140,nom[i],'class="k"')}`).join('')}<path d="M34 12v108h268"/>`,310,150);
const VENN=(a,b,c,A,C2)=>G(`<circle class="b" cx="85" cy="72" r="54"/><circle class="b" cx="155" cy="72" r="54"/><circle cx="85" cy="72" r="54"/>${TX(60,77,a)+TX(120,77,b)+TX(180,77,c)+TX(52,14,A)+TX(190,14,C2)}`,240,132);
const LSH=(a,b,c,d,u)=>G(`<path class="b" d="M30 15h75v50h75v55H30z"/>${TX(68,11,c+' '+u)+TX(205,97,d+' '+u)+TX(105,138,a+' '+u)}${TX(6,72,b,'class="k"')}`,235,146); // a·b dan burchagi kesilgan
/* ---------- 6–10-sinf: algebra va geometriya yordamchilari ---------- */
const ALG=(()=>{
const sg=n=>n<0?`− ${F(-n)}`:`+ ${F(n)}`,K1=(k,x)=>k==1?x:k==-1?'−'+x:F(k)+x; // 1x o‘rniga x
const PL=(...k)=>{const d=k.length-1;let s='';k.forEach((c,i)=>{if(!c)return;const x=d-i>1?`x<sup>${d-i}</sup>`:d-i?'x':'',m=Math.abs(c),t=(m==1&&x?'':F(m))+x;s+=s?(c<0?' − ':' + ')+t:(c<0?'−':'')+t});return s||'0'};
const S=n=>n<0?`(${F(n)})`:F(n),D=(a,n)=>`${a}<sup>${n}</sup>`,L=(a,x)=>`${a==10?'lg':`log<sub>${a}</sub>`} ${x}`,I='∞',V=x=>`√<span class="il">${x}</span>`;
const nz=(a,b)=>{let x;do{x=R(a,b)}while(!x);return x};
const xb=(c,x='x')=>c?`${x} ${sg(-c)}`:x; // x − c
const Z=n=>n?` ${sg(n)}`:'';
const pi=(a,b)=>{if(!a)return'0';[a,b]=QIS(a,b);const s=a<0?'−':'',m=Math.abs(a),p=(m==1?'':m)+'π';return s+(b==1?p:`<span class="fr"><i>${p}</i><i>${b}</i></span>`)};
const Y2='<span class="fr"><i>√2</i><i>2</i></span>',Y3='<span class="fr"><i>√3</i><i>2</i></span>',Y1='<span class="fr"><i>1</i><i>2</i></span>',U3='<span class="fr"><i>√3</i><i>3</i></span>';
const SIN={0:'0',30:Y1,45:Y2,60:Y3,90:'1'},TG={0:'0',30:U3,45:'1',60:'√3'},m=s=>s=='0'?s:'−'+s;
// Yig‘indi: SUM([3,'a'],[-2,'b'],[5]) = 3a − 2b + 5; MON(2,'a',3,'b',1) = 2a³b
const SUM=(...t)=>{let s='';for(const[c,x='']of t){if(!c)continue;const m=Math.abs(c),k=(m==1&&x?'':F(m))+x;s+=s?(c<0?' − ':' + ')+k:(c<0?'−':'')+k}return s||'0'};
const HAR=(...p)=>{let s='';for(let i=0;i<p.length;i+=2)if(p[i+1])s+=p[i+1]==1?p[i]:D(p[i],p[i+1]);return s},MON=(c,...p)=>SUM([c,HAR(...p)]);
const KB=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`; // ifodali kasr
const SQ=(k,n)=>{for(let i=Math.floor(Math.sqrt(n));i>1;i--)if(n%(i*i)==0){n/=i*i;k*=i;break}return n==1?F(k):(k==1?'':k==-1?'−':F(k))+V(n)}; // k√n
const UB=(a,b,c,ab='',bc='',ac='')=>G(`<path class="b" d="M20 104 95 16 205 104z"/>${TX(52,97,a)+TX(97,50,b)+TX(162,97,c)+TX(40,54,ab)+TX(168,52,bc)+TX(112,125,ac)}`,225,132);
const TBU=(a,b,c)=>G(`<path class="b" d="M50 14v90h140z"/><path d="M50 90h14v14"/>${TX(118,125,a)+TX(26,64,b)+TX(140,50,c)}`,215,132);
const UCHLIK=()=>{const[a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]),k=c<20?R(1,3):1;return[...SH([a*k,b*k]),c*k]};
return{sg,K1,PL,S,D,L,I,V,nz,xb,Z,pi,Y2,Y3,Y1,U3,SIN,TG,m,SUM,HAR,MON,KB,SQ,UB,TBU,UCHLIK}})();
