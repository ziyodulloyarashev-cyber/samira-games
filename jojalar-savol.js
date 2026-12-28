/* Jo‘jalar yugurishi: darvozadagi ifodalar. MAVZU[sinf-1] = 3 ta mavzu {id, n: nomi, f(): {t: ifoda, v: qiymati, x: ko‘p uchraydigan xato javob, h: yechilishi}}
   Ikkinchi darvozaning soni v bilan x orasidan olinadi, shuning uchun xato hisoblagan bola yomonroq darvozani tanlaydi. */
const {MAVZU,juftlik}=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)],D=(a,n)=>`${a}<sup>${n}</sup>`,FR=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,L=(a,x)=>a==10?`lg ${x}`:`log<sub>${a}</sub> ${x}`;
const E=(t,v,x,h=v)=>({t,v,x,h}),S=[];const M=(s,n,f)=>{(S[s-1]??=[]).push({id:s+'-'+(S[s-1]?.length||0),n,f})};
const kop=()=>{const a=R(2,9),b=R(2,9);return[a,b]};
M(1,'Qo‘shish',()=>{const a=R(3,9),b=R(2,9);return E(`${a} + ${b}`,a+b,a+b-R(2,3))});
M(1,'Ayirish',()=>{const a=R(8,18),b=R(2,Math.min(9,a-2));return E(`${a} − ${b}`,a-b,a-b+R(2,3))});
M(1,'Yashiringan son',()=>{const a=R(2,8),b=R(2,9);return E(`□, agar ${a} + □ = ${a+b}`,b,a+b,`${a+b} − ${a} = ${b}`)});
M(2,'Ikki xonali qo‘shish',()=>{let a,b;do{a=R(12,59);b=R(12,39)}while(a%10+b%10<11);return E(`${a} + ${b}`,a+b,a+b-10)});
M(2,'Ikki xonali ayirish',()=>{let a,b;do{a=R(31,92);b=R(12,69)}while(a%10>=b%10||a-b<11);return E(`${a} − ${b}`,a-b,a-b+10)});
M(2,'Ko‘paytirish',()=>{let a,b;do[a,b]=[R(2,9),R(3,6)];while(a*b-a-b<2);return E(`${a} · ${b}`,a*b,a+b,Array(b).fill(a).join(' + ')+' = '+a*b)});
M(3,'Bo‘lish',()=>{const[a,b]=kop();return E(`${a*b} : ${a}`,b,b+P([-3,3]),`${b}, chunki ${a} · ${b} = ${a*b}`)});
M(3,'Ikki xonalini ko‘paytirish',()=>{const a=R(12,35),k=R(3,6),t=a-a%10;return E(`${a} · ${k}`,a*k,t*k+a%10||a*k-9,`${t*k} + ${a%10*k} = ${a*k}`)});
M(3,'Yuz va perimetr',()=>{let a,b;do{a=R(4,9);b=R(2,6)}while(a<=b||Math.abs(a*b-2*(a+b))<3);const y=a*b,p=2*(a+b);return R(0,1)?E(`yuzi (${a} × ${b})`,y,p,`${a} · ${b} = ${y}`):E(`perimetri (${a} × ${b})`,p,y,`${a} + ${b} + ${a} + ${b} = ${p}`)});
M(4,'Sonning ulushi',()=>{const b=R(2,6),k=R(3,9);return E(`${b*k} ning ${FR(1,b)} i`,k,b*k-b>k?k+3:k-2,`${b*k} : ${b} = ${k}`)});
M(4,'Sonning qismi',()=>{const b=R(3,7),a=R(2,b-1),k=R(3,9);return E(`${b*k} ning ${FR(a,b)} i`,a*k,k,`${b*k} : ${b} · ${a} = ${a*k}`)});
M(4,'Yaxlitlash',()=>{const t=R(2,8),u=P([1,2,3,4,6,7,8,9]),n=t*10+u,v=u>4?t*10+10:t*10;return E(`${n} ≈ o‘nlikkacha`,v,u>4?t*10:t*10+10,`${v}, chunki oxirgi raqam ${u}`)});
M(5,'Amallar tartibi',()=>{const a=R(2,9),b=R(2,6),c=R(3,7);return R(0,1)?E(`${a} + ${b} · ${c}`,a+b*c,(a+b)*c,`${a} + ${b*c} = ${a+b*c}`):E(`${a+b*c} − ${b} · ${c}`,a,a+6,`${a+b*c} − ${b*c} = ${a}`)});
M(5,'Qavslar',()=>{const a=R(5,12),b=R(2,4),c=R(2,6);return E(`${c} · (${a} − ${b})`,c*(a-b),c*a-b,`${c} · ${a-b} = ${c*(a-b)}`)});
M(5,'O‘nli kasrni ko‘paytirish',()=>{const[t,v,k]=P([['0,5',5,2],['1,5',15,2],['2,5',25,2],['0,2',2,5],['0,4',4,5],['1,2',12,5]]),n=k*R(2,8),j=v*n/10;return E(`${t} · ${n}`,j,j>n?n:Math.max(1,j-3),j)});
M(6,'Foiz',()=>{const[p,q]=P([[50,2],[25,4],[20,5],[10,10],[75,4],[5,20]]),n=q*R(3,12),v=n*p/100;return E(`${n} ning ${p} foizi`,v,Math.min(p,v+8),`${n} : 100 · ${p} = ${v}`)});
M(6,'Tenglama',()=>{const k=R(2,6),x=R(3,12),b=R(2,9);return E(`x, agar ${k}x + ${b} = ${k*x+b}`,x,x+4,`${k*x} : ${k} = ${x}`)});
M(6,'Nisbatda bo‘lish',()=>{let a,b;do{a=R(1,5);b=R(1,5)}while(a==b);const e=R(3,7),n=(a+b)*e;return E(`${n} dan ${a} qismi (${a} : ${b})`,a*e,n/2|0,`${n} : ${a+b} · ${a} = ${a*e}`)});
M(7,'Daraja',()=>{const[a,n]=P([[2,3],[2,4],[2,5],[3,3],[4,3],[5,2],[6,2],[7,2],[8,2],[9,2]]);return E(D(a,n),a**n,a*n,Array(n).fill(a).join(' · ')+' = '+a**n)});
M(7,'Manfiy sonlar',()=>{const a=R(2,9),b=R(3,12);return R(0,1)?E(`${b} − (−${a})`,a+b,Math.max(1,b-a),`${b} + ${a} = ${a+b}`):E(`−${a} + ${a+b}`,b,2*a+b,b)});
M(7,'Kvadratlar ayirmasi',()=>{const b=R(2,9),a=b+R(1,4);return E(`${D(a,2)} − ${D(b,2)}`,a*a-b*b,(a-b)**2,`(${a} − ${b})(${a} + ${b}) = ${a*a-b*b}`)});
M(8,'Kvadrat ildiz',()=>{const a=R(4,15);return E(`√${a*a}`,a,a*a/2|0,`${a}, chunki ${a} · ${a} = ${a*a}`)});
M(8,'Pifagor',()=>{const[a,b,c]=P([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]);return E(`√(${D(a,2)} + ${D(b,2)})`,c,a+b,`√${c*c} = ${c}`)});
M(8,'Kvadrat tenglama',()=>{const a=R(1,5),b=a+R(2,6);return E(`katta ildiz: x² − ${a+b}x + ${a*b} = 0`,b,a+b,`${b}, chunki ${a} + ${b} = ${a+b}, ${a} · ${b} = ${a*b}`)});
M(9,'Arifmetik progressiya',()=>{const a=R(1,9),d=R(2,6),n=R(5,10);return E(`a<sub>${n}</sub>: ${a}, ${a+d}, ${a+2*d}...`,a+(n-1)*d,a+(n+1)*d,`${a} + ${n-1} · ${d} = ${a+(n-1)*d}`)});
M(9,'Geometrik progressiya',()=>{const b=R(1,5),q=P([2,2,3]),n=q==2?R(4,6):4,v=b*q**(n-1);return E(`b<sub>${n}</sub>: ${b}, ${b*q}, ${b*q*q}...`,v,b*q*q+b*q*(n-3),`${b} · ${D(q,n-1)} = ${v}`)});
M(9,'Sinus va kosinus',()=>{const k=R(3,12),[t,q,h]=P([['sin 30°',1,'1 : 2'],['cos 60°',1,'1 : 2'],['sin 90°',2,'1'],['cos 0°',2,'1'],['tg 45°',2,'1']]),n=2*k,v=q*k;return E(`${n} · ${t}`,v,q==1?n:k,`${n} · ${h} = ${v}`)});
M(10,'Logarifm',()=>{const[a,n]=P([[2,3],[2,4],[2,5],[2,6],[3,3],[3,4],[10,2],[10,3],[5,3]]);return E(L(a,a**n),n,Math.min(a**n/a,n+7),`${n}, chunki ${D(a,n)} = ${a**n}`)});
M(10,'Logarifmlar yig‘indisi',()=>{const[a,x,y,n]=P([[6,4,9,2],[6,3,12,2],[10,4,25,2],[10,5,20,2],[10,8,125,3],[2,2,8,4],[2,4,8,5],[3,9,3,3],[2,16,4,6],[3,9,9,4]]);return E(`${L(a,x)} + ${L(a,y)}`,n,n+4,`${L(a,x*y)} = ${n}`)});
M(10,'Murakkab funksiya',()=>{const x=R(2,5),c=R(1,5);return R(0,1)?E(`f(g(${x})), f = x + ${c}, g = x²`,x*x+c,(x+c)**2,`${D(x,2)} + ${c} = ${x*x+c}`):E(`g(f(${x})), f = x + ${c}, g = x²`,(x+c)**2,x*x+c,`${D(`(${x} + ${c})`,2)} = ${(x+c)**2}`)});
M(11,'Hosila',()=>{const[a,n]=P([[2,3],[3,3],[4,2],[5,2],[7,2],[2,4],[1,4],[6,2]]),v=n*a**(n-1);return E(`f′(${a}), f = ${D('x',n)}`,v,a**n==v?v+4:a**n,`${n} · ${a}${n>2?`<sup>${n-1}</sup>`:''} = ${v}`)});
M(11,'Integral',()=>{const a=R(0,3),b=a+R(1,4),v=b*b-a*a;return E(`∫<sub>${a}</sub><sup>${b}</sup> 2x dx`,v,v>4?2*(b-a):v+4,`${D(b,2)} − ${D(a,2)} = ${v}`)});
M(11,'Kombinatsiya',()=>{const n=R(4,8);return R(0,1)?E(`${n} tadan 2 tasini tanlash`,n*(n-1)/2,n*(n-1),`${n} · ${n-1} : 2 = ${n*(n-1)/2}`):E(`${n-2} bolani qatorga terish`,[0,0,2,6,24,120,720][n-2],(n-2)**2,Array.from({length:n-2},(_,i)=>n-2-i).join(' · ')+' = '+[0,0,2,6,24,120,720][n-2])});
// Bitta darvoza: b=belgi, t=matn, d(n)=to‘daga qancha qo‘shiladi
const G=(b,e)=>({b,t:String(e.t),h:e.h===e.v&&/^\d+$/.test(e.t)?'':e.h,d:n=>b=='+'?e.v:-Math.min(n-1,e.v)}),PL=v=>({t:v,v,h:''}),OP=(b,t,f)=>({b,t:String(t),op:1,d:f});
function juftlik(m,o){const n=o.n;let g;
 // to‘daning o‘ziga amal: ×2, : 2, foiz
 if(o.s>1&&o.k&&o.nopt<2&&n<400&&Math.random()<.3){const c=R(0,o.s>5?2:o.s>2?1:0),f=P([-1,1])*Math.max(2,Math.round(n*(.15+Math.random()*.3)));
  if(c==1&&n>11){const y=n-(n>>1);g=[OP(':','2',x=>-(x-(x>>1))),G('−',PL(Math.max(1,y+f)))]}
  else if(c==2){const y=Math.round(n/2);g=[OP('+','50%',x=>Math.round(x/2)),G('+',PL(Math.max(1,y+f)))]}
  else{const k=n<60?R(2,3):2,y=n*(k-1);g=[OP('·',k,x=>x*(k-1)),G('+',PL(Math.max(1,y+f)))]}
  if(g[0].d(n)!=g[1].d(n))return{id:m.id,op:1,g:Math.random()<.5?g:g.reverse()}}
 let e,w,i=0;do{e=m.f();if(o.b>3&&Math.random()<.5){w=m.f();if(w.t==e.t)w=PL(e.v)}else{const a=Math.min(e.v,e.x),b=Math.max(e.v,e.x);w=PL(b-a>1&&Math.random()<.7?R(a+1,b-1):Math.max(1,e.v+P([-2,-1,1,2])))}}while((w.v==e.v||w.v<1)&&i++<50);
 const ay=o.s>1&&o.k>1&&n>2.5*Math.max(e.v,w.v)&&Math.random()<.3?'−':'+';g=[G(ay,e),G(ay,w)];return{id:m.id,g:Math.random()<.5?g:g.reverse()}}
return{MAVZU:S,juftlik}})();
