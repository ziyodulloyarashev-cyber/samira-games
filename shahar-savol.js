// Shahar quruvchi: 1–11-sinf qurilish masalalari. Har biri: q savol, a javob, u birlik, w chalg‘ituvchi javoblar, f rasm, y yechim.
// y ichidagi har bir "ifoda = son" tengligi tekshiruvda qayta hisoblanadi. pay bo‘lsa, bino shu narxga tushadi.
const SHSAV=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),T=a=>a[R(0,a.length-1)];
const F=n=>{if(typeof n!='number')return n;const[a,b]=String(+n.toFixed(4)).replace('-','').split('.');return(n<0?'−':'')+(a.length>4?a.replace(/\B(?=(\d{3})+$)/g,' '):a)+(b?','+b:'')};
const nom=B=>B.nom,ning=B=>B.nom+'ning',kich=B=>B.nom.toLowerCase();
/* ---------- Rasmlar (260 × 130) ---------- */
const S=(s)=>`<svg viewBox="0 0 260 130" aria-hidden="true" stroke="#1b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</svg>`;
const M=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#1b2350" stroke="#fff" stroke-width="5" paint-order="stroke" font-size="18" font-weight="800">${t}</text>`;
const C1='#ffd98a',C2='#9fdcf5',C3='#ff9f7a';
const tort=(a,b,ich='',c=C1)=>S(`<rect x="60" y="14" width="140" height="78" fill="${c}"/>${ich?M(130,59,ich):''}${M(130,116,a)}${M(206,59,b,'start')}`);
const qavat=(...n)=>S(n.map((k,i)=>{const h=Math.min(38,112/n.length),y=120-(i+1)*h;return`<rect x="20" y="${y}" width="220" height="${h}" fill="${i%2?C1:C3}"/>${Array.from({length:k},(_,j)=>`<rect x="${28+j*(206/Math.max(k,6))}" y="${y+8}" width="${Math.min(20,206/Math.max(k,6)-7)}" height="${h-16}" rx="3" fill="${C2}"/>`).join('')}`}).join(''));
const gisht=(n,yoq=0)=>S(Array.from({length:n},(_,i)=>{const x=14+(i%7)*34,y=94-Math.floor(i/7)*32;return`<rect x="${x}" y="${y}" width="29" height="22" rx="3" fill="${i>=n-yoq?'#fff':C3}" ${i>=n-yoq?'stroke-dasharray="4 5"':''}/>`}).join(''));
const minora=(...n)=>S(n.map((k,i)=>`<g>${Array.from({length:k},(_,j)=>`<rect x="${130-n.length*42+i*84+14}" y="${120-(j+1)*11}" width="56" height="11" stroke-width="2" fill="${i?C1:C2}"/>`).join('')}</g>`).join(''));
const quti=(a,b,c)=>S(`<path fill="${C1}" d="M60 44H170V112H60z"/><path fill="#fff0c9" d="M60 44 96 16H206L170 44z"/><path fill="#eab65a" d="M170 44 206 16V84L170 112z"/>${M(115,108,a)}${M(196,112,b,'start')}${M(54,84,c,'end')}`);
const uchb=(a,b,c)=>S(`<path fill="${C1}" d="M70 104V14L200 104z"/><path d="M70 90h14v14"/>${M(134,126,a)}${M(62,64,b,'end')}${M(146,50,c,'start')}`);
const burchak=(a,b,c)=>S(`<path fill="${C1}" d="M40 108 120 16 220 108z"/>${M(68,103,a,'start')}${M(119,54,b)}${M(190,103,c,'end')}`);
const doira=r=>S(`<circle cx="130" cy="65" r="56" fill="${C2}"/><path d="M130 65h56"/><circle cx="130" cy="65" r="3" fill="#1b2350"/>${M(158,56,r)}`);
const trap=(a,b,h)=>S(`<path fill="${C1}" d="M40 104 86 24H170L220 104z"/><path d="M112 24v80" stroke-dasharray="5 6"/>${M(130,126,a)}${M(130,19,b)}${M(120,72,h,'start')}`);
const uchh=(a,h)=>S(`<path fill="${C1}" d="M40 104 112 14 220 104z"/><path d="M112 14v90" stroke-dasharray="5 6"/>${M(130,126,a)}${M(120,78,h,'start')}`);
const romb=(a,b)=>S(`<path fill="${C1}" d="M130 6 226 65 130 124 34 65z"/><path d="M130 6v118M34 65h192" stroke-dasharray="5 6"/>${M(176,60,a)}${M(124,100,b,'end')}`);
const silin=(r,h,k)=>S(k=='k'?`<path fill="${C1}" d="M130 8 186 104H74z" stroke="none"/><ellipse cx="130" cy="104" rx="56" ry="16" fill="${C1}"/><path d="M74 104 130 8 186 104"/><path d="M130 8v96h56" stroke-dasharray="5 6"/>${M(122,70,h,'end')}${M(158,99,r)}`:`<path fill="${C2}" d="M74 24v80a56 16 0 0 0 112 0V24"/><ellipse cx="130" cy="24" rx="56" ry="16" fill="#dff4ff"/><path d="M130 24h56"/>${M(156,20,r)}${M(194,70,h,'start')}`);
const pira=(a,h)=>S(`<path fill="${C1}" d="M130 8 200 90 146 120 52 98z"/><path fill="#eab65a" d="M130 8 200 90 146 120z"/><path d="M130 8v88" stroke-dasharray="5 6"/>${M(122,74,h,'end')}${M(94,128,a)}`);
const soya=(a,b,c)=>S(`<path stroke="none" fill="${C1}" d="M30 108 210 108V20z" opacity=".5"/><path d="M20 108H240M30 108 210 20"/><rect x="198" y="20" width="24" height="88" fill="${C3}"/><path d="M84 108V82" stroke-width="7"/>${M(92,100,a,'start')}${M(56,126,b)}${M(140,126,c)}${M(230,64,'?','start')}`);
const lshakl=(a,b,c,d)=>S(`<path fill="${C1}" d="M70 10h64v50h66v46H70z"/>${M(135,126,a)}${M(64,64,b,'end')}${M(208,88,c,'start')}${M(102,29,d)}`);
const shakl=k=>S({kvadrat:`<rect x="85" y="20" width="90" height="90" fill="${C2}"/><path d="M130 20v90M85 65h90"/>`,uchburchak:`<path fill="${C3}" d="M50 110 130 20 210 110z"/>`,doira:`<circle cx="130" cy="65" r="50" fill="${C2}"/><path d="M130 15v100M80 65h100"/>`,"to‘rtburchak":`<rect x="100" y="8" width="58" height="112" fill="#b9763f"/><circle cx="148" cy="66" r="4" fill="#ffd21f"/>`}[k]);
const m='m',m2='m²',m3='m³',ta='ta',ml='mln so‘m';
/* ---------- Masalalar ---------- */
const X={
1:[
 B=>{const a=R(3,8),b=R(2,7);return{q:`1-qavatda ${a} ta, 2-qavatda ${b} ta deraza bor. Jami nechta?`,a:a+b,u:ta,w:[a+b+1,a+b-1,a+b+2],f:qavat(a,b),y:`${a} + ${b} = ${a+b}`}},
 B=>{const a=R(8,18),b=R(2,7);return{q:`${a} ta g‘isht bor edi. Usta ${b} tasini ishlatdi. Nechta qoldi?`,a:a-b,u:ta,w:[a-b+1,a-b-1,a-b+2],f:gisht(a,b),y:`${a} − ${b} = ${a-b}`}},
 B=>{const a=R(7,12),b=R(2,6);return{q:`Binoga ${a} ta eshik kerak. Hozir ${b} tasi bor. Yana nechta kerak?`,a:a-b,u:ta,w:[a+b,a-b+1,a-b-1],y:`${a} − ${b} = ${a-b}`}},
 B=>{const b=R(3,6),a=b+R(2,4);return{q:`Chapdagi minora ${a} qavat, o‘ngdagisi ${b} qavat. Chapdagisi necha qavat ko‘p?`,a:a-b,u:'qavat',w:[a-b+1,a-b-1,a],f:minora(a,b),y:`${a} − ${b} = ${a-b}`}},
 B=>{const d=T([1,2,2,5]),s=R(1,4);return{q:`Uy raqamlari: ${[0,1,2,3].map(i=>s+i*d).join(', ')} … Keyingi uy raqami qaysi?`,a:s+4*d,u:'',w:[s+4*d+1,s+4*d-1,s+5*d+1],y:`Har safar ${d} qo‘shiladi: ${s+3*d} + ${d} = ${s+4*d}`}},
 B=>{const a=R(2,6),b=R(2,5),c=R(1,4);return{q:`Hovliga ${a} ta archa, ${b} ta terak va ${c} ta olma ekildi. Jami nechta daraxt?`,a:a+b+c,u:ta,w:[a+b,a+b+c+1,a+b+c-1],y:`${a} + ${b} + ${c} = ${a+b+c}`}},
 B=>{const k=T(['kvadrat','uchburchak','doira']);return{q:'Usta shunday bo‘lak yasadi. Uning shakli qanday?',a:k,u:'',w:['kvadrat','uchburchak','doira','to‘rtburchak'],f:shakl(k),y:{kvadrat:'4 ta tomoni bor va hammasi teng, demak kvadrat',uchburchak:'3 ta burchagi bor, demak uchburchak',doira:'Burchagi yo‘q, dumaloq, demak doira'}[k]}}
],
2:[
 B=>{const a=R(24,56),b=R(15,38);return{q:`Bir mashinada ${a} ta, ikkinchisida ${b} ta taxta keldi. Jami nechta?`,a:a+b,u:ta,w:[a+b-10,a+b+10,a+b+1],y:`${a} + ${b} = ${a+b}`}},
 B=>{const a=R(52,96),b=R(17,39);return{q:`Omborda ${a} qop sement bor edi. ${b} qopi ishlatildi. Necha qop qoldi?`,a:a-b,u:'qop',w:[a-b+10,a-b-10,a-b+1],y:`${a} − ${b} = ${a-b}`}},
 B=>{const a=R(2,5),b=R(3,6);return{q:`${a} qavat bor, har qavatda ${b} tadan deraza. Jami nechta deraza?`,a:a*b,u:ta,w:[a+b,a*b+b,a*b-1],f:qavat(...Array(a).fill(b)),y:`${a} × ${b} = ${a*b}`}},
 B=>{const b=R(2,5),k=R(3,9);return{q:`${b*k} ta g‘isht ${b} ta ustaga teng bo‘lindi. Har biriga nechtadan?`,a:k,u:ta,w:[k+1,k-1,k+2],y:`${b*k} : ${b} = ${k}`}},
 B=>{const a=R(6,14),b=R(6,14),c=R(Math.abs(a-b)+2,Math.min(18,a+b-2));return{q:`Uchburchak gulzorning tomonlari ${a} m, ${b} m va ${c} m. Atrofini o‘rashga necha metr panjara kerak?`,a:a+b+c,u:m,w:[a+b,a+b+c+10,a+b+c-1],f:burchakP(a,b,c),y:`${a} + ${b} + ${c} = ${a+b+c}`}},
 B=>{const a=R(23,87);return{q:`Bo‘yoq ${a} ming so‘m turadi. Sen 100 ming so‘m berding. Qaytim necha ming so‘m?`,a:100-a,u:'ming',w:[100-a+10,100-a-10,100-a+1],y:`100 − ${a} = ${100-a}`}},
 B=>{const a=R(2,8),b=R(2,9);return{q:`Taxtaning uzunligi ${a} dm ${b} sm. Bu necha santimetr?`,a:a*10+b,u:'sm',w:[a+b,b*10+a,a*100+b],y:`1 dm = 10 sm, shuning uchun ${a} × 10 + ${b} = ${a*10+b}`}},
 B=>{const s=R(8,10),k=R(5,9);return{q:`Ustalar soat ${s} da ish boshladi va ${k} soat ishladi. Ish soat nechada tugadi?`,a:s+k,u:'da',w:[s+k-1,s+k+1,s+k+2],y:`${s} + ${k} = ${s+k}`}}
],
3:[
 B=>{const a=R(6,9),b=R(6,9);return{q:`${ning(B)} devorida ${a} qator g‘isht bor, har qatorda ${b} tadan. Jami nechta g‘isht?`,a:a*b,u:ta,w:[a*b+a,a*b-b,a*b+1],y:`${a} × ${b} = ${a*b}`}},
 B=>{const a=R(8,15),b=R(4,7);return{q:`Yer eni ${b} m, bo‘yi ${a} m. Atrofini o‘rashga necha metr panjara kerak?`,a:2*(a+b),u:m,w:[a+b,a*b,2*a+b],f:tort(a+' m',b+' m'),y:`2 × (${a} + ${b}) = ${2*(a+b)}`}},
 B=>{const a=R(6,10),b=R(3,8);return{q:`${ning(B)} poydevori ${a} m × ${b} m. Uning yuzi qancha?`,a:a*b,u:m2,w:[2*(a+b),a+b,a*b+a],f:tort(a+' m',b+' m','?'),y:`${a} × ${b} = ${a*b}`}},
 B=>{const b=R(6,9),k=R(4,9);return{q:`${b*k} ta oyna qutilarga ${b} tadan joylandi. Nechta quti kerak?`,a:k,u:'quti',w:[k+1,k-1,k+2],y:`${b*k} : ${b} = ${k}`}},
 B=>{const a=R(234,568),b=R(127,389);return{q:`Bir uyga ${a} ta, ikkinchisiga ${b} ta g‘isht ketdi. Jami nechta?`,a:a+b,u:ta,w:[a+b-10,a+b+100,a+b-100],y:`${a} + ${b} = ${a+b}`}},
 B=>{const n=R(4,8),k=R(3,6),r=R(5,19);return{q:`${n} ta qutida ${k} tadan chiroq bor. Yana ${r} ta chiroq olib kelindi. Endi jami nechta?`,a:n*k+r,u:ta,w:[n*k,n+k+r,n*k+r+10],y:`${n} × ${k} + ${r} = ${n*k+r}`}},
 B=>{const k=T([2,3,4,5]),n=k*R(4,9);return{q:`${n} metr yo‘lning 1/${k} qismi qurildi. Necha metr qurildi?`,a:n/k,u:m,w:[n-n/k,n/k+k,n/k-1],y:`${n} : ${k} = ${n/k}`}}
],
4:[
 B=>{const a=R(12,28),b=R(11,19);return{q:`${ning(B)} yeri: bo‘yi ${a} m, eni ${b} m. Yuzi qancha?`,a:a*b,u:m2,w:[2*(a+b),a*b+a,a*b-10],f:tort(a+' m',b+' m','?'),y:`${a} × ${b} = ${a*b}`}},
 B=>{const b=R(6,14),a=b+R(3,12);return{q:`Yerning yuzi ${a*b} m², eni ${b} m. Bo‘yi necha metr?`,a:a,u:m,w:[a*b-b,a+2,a-1],f:tort('?',b+' m',a*b+' m²'),y:`${a*b} : ${b} = ${a}`}},
 B=>{const n=R(3,6);return{q:`Bitta ${kich(B)} ${B.narx} mln so‘m turadi. ${n} tasi qancha turadi?`,a:B.narx*n,u:ml,w:[B.narx*(n-1),B.narx*(n+1),B.narx+n],y:`${B.narx} × ${n} = ${B.narx*n}`}},
 B=>{const v=R(5,8)*10,t=R(2,5);return{q:`Yuk mashinasi soatiga ${v} km yuradi. ${t} soatda qancha yo‘l bosadi?`,a:v*t,u:'km',w:[v+t,v*(t+1),v*(t-1)],y:`${v} × ${t} = ${v*t}`}},
 B=>{const b=R(5,12),a=b+R(3,11);return{q:`Hovlining perimetri ${2*(a+b)} m, bo‘yi ${a} m. Eni necha metr?`,a:b,u:m,w:[2*(a+b)-a,a+b,b+2],f:tort(a+' m','?'),y:`${2*(a+b)} : 2 − ${a} = ${b}`}},
 B=>{const n=R(12,36),k=T([25,50]);return{q:`Bir qop sement ${k} kg. ${n} qop necha kilogramm?`,a:n*k,u:'kg',w:[n*k+k,n*k-k,n+k],y:`${n} × ${k} = ${n*k}`}},
 B=>{const g=R(3,9),n=R(120,240);return{q:`${g} ta uyga bir xil miqdorda, jami ${F(g*n)} ta g‘isht ketdi. Bitta uyga nechta?`,a:n,u:ta,w:[n+10,n-10,n+100],y:`${F(g*n)} : ${g} = ${n}`}},
 B=>{const k=T([[2,5],[3,4],[2,3],[3,5],[5,8]]),n=k[1]*R(8,20);return{q:`${n} m² yerning ${k[0]}/${k[1]} qismiga maysa ekildi. Bu necha m²?`,a:n/k[1]*k[0],u:m2,w:[n/k[1],n-n/k[1]*k[0],n/k[1]*k[0]+k[1]],y:`${n} : ${k[1]} × ${k[0]} = ${n/k[1]*k[0]}`}}
],
5:[
 B=>{const a=R(5,12),b=R(4,8),c=R(3,5);return{q:`Ombor bo‘yi ${a} m, eni ${b} m, balandligi ${c} m. Hajmi qancha?`,a:a*b*c,u:m3,w:[a*b,a+b+c,a*b*c+a*b],f:quti(a+' m',b+' m',c+' m'),y:`${a} × ${b} × ${c} = ${a*b*c}`}},
 B=>{const a=R(23,87)/10,b=R(125,460)/100;return{q:`Bir quvur ${F(a)} m, ikkinchisi ${F(b)} m. Ulasak, uzunligi qancha bo‘ladi?`,a:+(a+b).toFixed(2),u:m,w:[+(a+b+.1).toFixed(2),+(a/10+b).toFixed(2),+(a+b-1).toFixed(2)],y:`${F(a)} + ${F(b)} = ${F(a+b)}`}},
 B=>{const k=T([2,5,10].filter(k=>B.narx%k==0)),p=B.narx-B.narx/k;return{q:`${nom(B)} ${B.narx} mln so‘m turadi. Senga narxining 1/${k} qismi chegirma! Qancha to‘laysan?`,a:p,pay:p,u:ml,w:[B.narx/k,B.narx-k,p+5],y:`${B.narx} − ${B.narx} : ${k} = ${p}`}},
 B=>{const a=R(12,20),b=R(9,15),d=R(4,a-5),c=R(3,b-4);return{q:`Bino yeri burchak shaklida. Pastki bo‘yi ${a} m, balandligi ${b} m, yuqorisi ${d} m, o‘ng yoni ${c} m. Yuzi qancha?`,a:a*c+d*(b-c),u:m2,w:[a*b,a*c+d*b,a+b+c+d],f:lshakl(a+' m',b+' m',c+' m',d+' m'),y:`Ikki to‘rtburchakka bo‘lamiz: ${a} × ${c} + ${d} × (${b} − ${c}) = ${a*c+d*(b-c)}`}},
 B=>{const s=R(12,30),x=R(1,5),y=R(1,5);const a=s-x,b=s+x+y,c=s-y;return{q:`Uch kunda ${a}, ${b} va ${c} metr yo‘l qurildi. Bir kunda o‘rtacha necha metr?`,a:s,u:m,w:[a+b+c,s+1,s-1],y:`(${a} + ${b} + ${c}) : 3 = ${s}`}},
 B=>{const a=R(12,48)/10,n=R(4,9);return{q:`Bitta deraza ${F(a)} m² oyna oladi. ${n} ta derazaga qancha oyna kerak?`,a:+(a*n).toFixed(1),u:m2,w:[+(a*n*10).toFixed(1),+(a*n+a).toFixed(1),+(a+n).toFixed(1)],y:`${F(a)} × ${n} = ${F(a*n)}`}},
 B=>{const k=T([[3,8],[2,7],[4,9],[5,8],[3,10]]);const p=R(1,k[1]-k[0]-1);return{q:`Devorning ${k[0]}/${k[1]} qismi kecha, ${p}/${k[1]} qismi bugun bo‘yaldi. Jami qancha qismi bo‘yaldi?`,a:`${k[0]+p}/${k[1]}`,u:'',w:[`${k[0]+p}/${2*k[1]}`,`${k[0]+p+1}/${k[1]}`,`${k[0]+p+2}/${k[1]*2}`,`${k[0]}/${k[1]}`],y:`${k[0]}/${k[1]} + ${p}/${k[1]} = ${k[0]+p}/${k[1]}`}}
],
6:[
 B=>{const f=T([10,20,30,40,50].filter(f=>B.narx*f%100==0)),p=B.narx*(100-f)/100;return{q:`${nom(B)} ${B.narx} mln so‘m turadi. Bugun ${f}% chegirma! Qancha to‘laysan?`,a:p,pay:p,u:ml,w:[B.narx*f/100,B.narx-f>0?B.narx-f:p+3,p+B.narx/10],y:`${B.narx} × ${100-f} : 100 = ${p}`}},
 B=>{const f=T([15,20,25,30,35,40]),n=R(4,15)*20;return{q:`${n} m² yerning ${f}% qismi park bo‘ladi. Park yuzi qancha?`,a:n*f/100,u:m2,w:[n-n*f/100,n*f/100+10,f],y:`${n} × ${f} : 100 = ${F(n*f/100)}`}},
 B=>{const a=R(1,2),b=R(3,5),k=R(6,15);return{q:`Qorishmada sement va qum ${a} : ${b} nisbatda. Jami ${(a+b)*k} kg qorishma uchun necha kg qum kerak?`,a:b*k,u:'kg',w:[a*k,(a+b)*k-b,b*k+k],y:`${(a+b)*k} : (${a} + ${b}) × ${b} = ${b*k}`}},
 B=>{const s=T([100,200,500,1000]),x=R(3,14);return{q:`Reja masshtabi 1 : ${s}. Rejada yo‘l ${x} sm. Aslida u necha metr?`,a:x*s/100,u:m,w:[x*s,x*s/10,x*s/1000],y:`${x} × ${s} : 100 = ${F(x*s/100)}`}},
 B=>{const[a,d,b]=T([[4,12,6],[6,10,12],[3,12,9],[5,12,6],[8,9,12],[6,8,4],[10,6,5]]);return{q:`${a} ta usta binoni ${d} kunda quradi. ${b} ta usta shu ishni necha kunda bitiradi?`,a:a*d/b,u:'kun',w:[d*b/a,d,a*d/b+2],y:`${a} × ${d} : ${b} = ${a*d/b}`}},
 B=>{const r=R(2,9)*5;return{q:`Dumaloq favvora radiusi ${r} m. Aylanasining uzunligi qancha? (π ≈ 3,14)`,a:+(2*3.14*r).toFixed(2),u:m,w:[+(3.14*r).toFixed(2),+(3.14*r*r).toFixed(2),+(2*3.14*r+10).toFixed(2)],f:doira(r+' m'),y:`2 × 3,14 × ${r} = ${F(6.28*r)}`}},
 B=>{const a=-R(4,14),b=R(5,17);return{q:`Tunda harorat ${F(a)} °C edi. Kunduzi ${b} °C ga ko‘tarildi, shunda beton quyildi. Kunduzi harorat qancha?`,a:a+b,u:'°C',w:[-(a+b)||3,b-a,a+b+2],neg:1,y:`${F(a)} + ${b} = ${F(a+b)}`}}
],
7:[
 B=>{const x=R(8,25),k=R(2,4),c=R(3,15),j=x+k*x+c;return{q:`Ikki uyda jami ${j} ta xonadon bor. Ikkinchisida birinchisidan ${k} marta ko‘p va yana ${c} ta. Birinchisida nechta?`,a:x,u:ta,w:[Math.round(j/2),x+c,x+2],y:`x + ${k}x + ${c} = ${j}, demak x: (${j} − ${c}) : (${k} + 1) = ${x}`}},
 B=>{const n=R(4,20)*50,f=T([10,20,30,40]);return{q:`Shaharda ${n} kishi yashardi. Aholi ${f}% ga ko‘paydi. Endi necha kishi?`,a:n*(100+f)/100,u:'kishi',w:[n+f,n*f/100,n*(100-f)/100],y:`${n} × (100 + ${f}) : 100 = ${F(n*(100+f)/100)}`}},
 B=>{const a=R(35,70),b=R(45,75);return{q:`Tom uchburchagining ikki burchagi ${a}° va ${b}°. Uchinchi burchagi qancha?`,a:180-a-b,u:'°',w:[a+b,180-a,190-a-b],f:burchak(a+'°','?',b+'°'),y:`180 − ${a} − ${b} = ${180-a-b}`}},
 B=>{const b=R(3,9),a=b+R(4,16);return{q:`Tomoni ${a} m kvadrat maydon ichida tomoni ${b} m kvadrat hovuz bor. Qolgan yuza qancha?`,a:a*a-b*b,u:m2,w:[(a-b)*(a-b),a*a+b*b,a*a-b],f:S(`<rect x="75" y="8" width="112" height="112" fill="#9bd87a"/><rect x="112" y="44" width="42" height="42" fill="${C2}"/>${M(196,70,a+' m','start')}${M(133,72,b+' m')}`),y:`${a}² − ${b}² = (${a} − ${b}) × (${a} + ${b}) = ${a*a-b*b}`}},
 B=>{const a=R(6,16),b=R(5,14);if(a==b)return X[7][4](B);const n=a+b,o=4*a+2*b;return{q:`${n} ta mashina va mototsikl bor, g‘ildiraklari jami ${o} ta. Nechtasi mashina?`,a:a,u:ta,w:[b,a+2,n],y:`(${o} − 2 × ${n}) : 2 = ${a}`}},
 B=>{const a=R(40,80);if(a%2)return X[7][5](B);return{q:`Teng yonli tomning uchidagi burchak ${a}°. Asosidagi har bir burchak necha gradus?`,a:(180-a)/2,u:'°',w:[180-a,a/2,(180-a)/2+10],f:burchak('?',a+'°','?'),y:`(180 − ${a}) : 2 = ${(180-a)/2}`}},
 B=>{const n=R(2,4),k=T([2,3]),v=k**n;const s=R(2,6);return{q:`Birinchi yili ${s} ta uy qurildi. Har keyingi yili ${k} marta ko‘p. ${n+1}-yili nechta uy quriladi?`,a:s*v,u:ta,w:[s*k*n==s*v?s*v+s:s*k*n,s*v*k,s+v],y:`${s} × ${k}${'⁰¹²³⁴'[n]} = ${s*v}`}}
],
8:[
 B=>{const[a,b,c]=T([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25],[15,20,25]]);return{q:`Kran ustunidan ${a} m narida yerga arqon tortildi. Ustun balandligi ${b} m. Arqon uzunligi qancha?`,a:c,u:m,w:[a+b,c+2,c-1],f:uchb(a+' m',b+' m','?'),y:`√(${a}² + ${b}²) = √${a*a+b*b} = ${c}`}},
 B=>{const[a,b,c]=T([[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25]]);return{q:`Narvon uzunligi ${c} m, uning pasti devordan ${a} m narida. Narvon devorning qaysi balandligiga yetadi?`,a:b,u:m,w:[c-a,b+2,b-1],f:uchb(a+' m','?',c+' m'),y:`√(${c}² − ${a}²) = √${c*c-a*a} = ${b}`}},
 B=>{const b=R(4,10),a=b+2*R(2,6),h=R(3,8);return{q:`Tom yon tomoni trapetsiya: asoslari ${a} m va ${b} m, balandligi ${h} m. Yuzi qancha?`,a:(a+b)*h/2,u:m2,w:[(a+b)*h,a*h,a*b*h/2==(a+b)*h/2?a+b+h:a*b],f:trap(a+' m',b+' m',h+' m'),y:`(${a} + ${b}) : 2 × ${h} = ${F((a+b)*h/2)}`}},
 B=>{const a=2*R(4,11),h=R(5,13);return{q:`Uchburchak gulzor: asosi ${a} m, balandligi ${h} m. Yuzi qancha?`,a:a*h/2,u:m2,w:[a*h,a+h,a*h/2+h],f:uchh(a+' m',h+' m'),y:`${a} × ${h} : 2 = ${a*h/2}`}},
 B=>{const x=R(5,14),d=R(2,7);return{q:`${ning(B)} yeri ${x*(x+d)} m². Bo‘yi enidan ${d} m uzun. Eni necha metr?`,a:x,u:m,w:[x+d,x+1,x-1],f:tort('x + '+d,'x',x*(x+d)+' m²'),y:`x² + ${d}x − ${x*(x+d)} = 0, musbat ildizi x = ${x}. Tekshiruv: ${x} × (${x} + ${d}) = ${x*(x+d)}`}},
 B=>{const s=R(11,25);return{q:`Kvadrat maydonning yuzi ${s*s} m². Tomoni necha metr?`,a:s,u:m,w:[s*s/4,s+2,s-1],f:tort('?','?',s*s+' m²'),y:`√${s*s} = ${s}`}},
 B=>{const a=2*R(5,12),b=2*R(3,9);return{q:`Romb shaklidagi maydon diagonallari ${a} m va ${b} m. Yuzi qancha?`,a:a*b/2,u:m2,w:[a*b,a*b/4,2*(a+b)==a*b/2?a+b:2*(a+b)],f:romb(a+' m',b+' m'),y:`${a} × ${b} : 2 = ${a*b/2}`}},
 B=>{const f=20,g=50,p=B.narx*.4;return{q:`${nom(B)} ${B.narx} mln so‘m. Avval ${g}% chegirma, keyin yangi narxdan yana ${f}% chegirma. Qancha to‘laysan?`,a:p,pay:p,u:ml,w:[B.narx*.3,B.narx*.5,B.narx*.6],y:`${B.narx} × 0,5 × 0,8 = ${F(p)}`}}
],
9:[
 B=>{const[t,d]=T([[.5,40],[.75,40],[.8,50],[1.5,20],[.6,60],[1.2,30],[2,25]]);return{q:`Minoradan ${d} m narida turib uchiga qarading. Qarash burchagi α, tg α = ${F(t)}. Minora balandligi qancha?`,a:+(t*d).toFixed(2),u:m,w:[+(d/t).toFixed(1),+(t*d+10).toFixed(1),+(t*d/2).toFixed(1)],f:S(`<path d="M20 112H240M40 112 200 22" /><rect x="190" y="22" width="22" height="90" fill="${C3}"/><path d="M74 112a34 34 0 0 0-5-17"/>${M(92,107,'α')}${M(120,129,d+' m')}${M(220,70,'?','start')}`),y:`h = d × tg α: ${d} × ${F(t)} = ${F(t*d)}`}},
 B=>{const r=R(2,12);return{q:`Dumaloq maydon radiusi ${r} m. Yuzi qancha? (π ≈ 3,14)`,a:+(3.14*r*r).toFixed(2),u:m2,w:[+(6.28*r).toFixed(2),+(3.14*r).toFixed(2),+(3.14*r*r*2).toFixed(2)],f:doira(r+' m'),y:`3,14 × ${r}² = ${F(3.14*r*r)}`}},
 B=>{const a=R(12,30),d=R(2,6),n=R(6,12);return{q:`Stadionning 1-qatorida ${a} ta o‘rin, har keyingi qatorda ${d} ta ko‘p. ${n}-qatorda nechta o‘rin bor?`,a:a+(n-1)*d,u:ta,w:[a+n*d,a*n,a+(n-2)*d],y:`${a} + (${n} − 1) × ${d} = ${a+(n-1)*d}`}},
 B=>{const a=2*R(5,12),d=2*R(1,4),n=R(5,10);const s=(2*a+(n-1)*d)*n/2;return{q:`1-qatorda ${a} ta o‘rin, har keyingisida ${d} ta ko‘p. ${n} ta qatorda jami nechta o‘rin bor?`,a:s,u:ta,w:[a+(n-1)*d,a*n,s+a],y:`(2 × ${a} + (${n} − 1) × ${d}) × ${n} : 2 = ${s}`}},
 B=>{const k=R(5,14),b=T([2,3,4]),h=T([1.5,2,2.5]);return{q:`Balandligi ${F(h)} m ustunning soyasi ${b} m. Shu paytda binoning soyasi ${b*k} m. Bino balandligi qancha?`,a:h*k,u:m,w:[b*k-b+h,h*k+h,b*k*b],f:soya(F(h)+' m',b+' m',b*k+' m'),y:`${F(h)} × ${b*k} : ${b} = ${F(h*k)}`}},
 B=>{const c=R(4,15)*2;return{q:`Tom qiyaligi ${c} m, u gorizont bilan 30° burchak tashkil qiladi. Tom necha metr ko‘tarilgan? (sin 30° = 0,5)`,a:c/2,u:m,w:[c,c*2,c/2+2],f:S(`<path fill="${C1}" d="M30 108H220V20z"/><path d="M206 108V94h14"/>${M(74,103,'30°','start')}${M(112,56,c+' m')}${M(228,70,'?','start')}`),y:`${c} × 0,5 = ${c/2}`}},
 B=>{const[a,b,c]=T([[3,8,7],[5,8,7],[8,15,13],[7,15,13],[5,21,19],[16,21,19]]);return{q:`Ikki yo‘l 60° burchak ostida ajraladi. Birida ${a} km, ikkinchisida ${b} km yurildi. Ikki uch orasidagi masofa? (cos 60° = 0,5)`,a:c,u:'km',w:[a+b,c+1,c+2],f:S(`<path fill="${C1}" d="M50 110 104 18 226 110z"/>${M(68,104,'60°','start')}${M(66,58,a+' km','end')}${M(140,128,b+' km')}${M(176,60,'?','start')}`),y:`√(${a}² + ${b}² − 2 × ${a} × ${b} × 0,5) = √${c*c} = ${c}`}}
],
10:[
 B=>{const n=T([1000,2000,5000,10000,20000]),f=T([10,20,30]),v=n*(100+f)*(100+f)/1e4;return{q:`Shaharda ${F(n)} kishi bor. Aholi har yili ${f}% ga ko‘payadi. 2 yildan keyin necha kishi bo‘ladi?`,a:v,u:'kishi',w:[n*(100+2*f)/100,n*(100+f)/100,n+2*f],y:`${F(n)} × ${F(1+f/100)}² = ${F(v)}`}},
 B=>{const b=T([2,3]),a=R(2,6),n=T([4,5]),s=a*(b**n-1)/(b-1);return{q:`1-oyda ${a} ta uy qurildi, har keyingi oyda ${b} marta ko‘p. ${n} oyda jami nechta uy qurildi?`,a:s,u:ta,w:[a*b**(n-1),a*b*n,s+a],y:`${a} × (${b}${'⁰¹²³⁴⁵'[n]} − 1) : (${b} − 1) = ${s}`}},
 B=>{const r=R(2,6),h=R(5,10);return{q:`Suv minorasi silindr: radiusi ${r} m, balandligi ${h} m. Hajmi qancha?`,a:`${r*r*h}π`,u:m3,w:[`${2*r*h}π`,`${r*h}π`,`${r*r*h*2}π`,`${r*r*h+h}π`],f:silin(r+' m',h+' m'),y:`V = πr²h: ${r}² × ${h} = ${r*r*h}, demak ${r*r*h}π`}},
 B=>{const a=R(3,9),h=3*R(2,6);return{q:`Piramida tomli bino: asosi tomoni ${a} m kvadrat, balandligi ${h} m. Piramida hajmi qancha?`,a:a*a*h/3,u:m3,w:[a*a*h,a*a*h/2,a*h],f:pira(a+' m',h+' m'),y:`${a}² × ${h} : 3 = ${a*a*h/3}`}},
 B=>{const q=T([4,5,10]),k=R(1,q-1),n=q*R(2,5),s=n*k/q;return{q:`${n} ta uydan ${s} tasida quyosh paneli bor. Tasodifiy tanlangan uyda panel bo‘lish ehtimoli qancha?`,a:k/q,u:'',w:[+(1-k/q).toFixed(2),+(k/q/2).toFixed(3),+(k/q+.1).toFixed(2),1],y:`${s} : ${n} = ${F(k/q)}`}},
 B=>{const n=R(5,9);return{q:`${n} ta loyihadan 2 tasini tanlab qurish kerak. Buni necha xil usulda tanlash mumkin?`,a:n*(n-1)/2,u:'xil',w:[n*(n-1),2*n==n*(n-1)/2?n:2*n,n*(n-1)/2+n],y:`${n} × (${n} − 1) : 2 = ${n*(n-1)/2}`}},
 B=>{const n=R(3,5),f=[6,24,120][n-3];return{q:`Ko‘chaga ${n} xil binoni bir qatorga qo‘yish kerak. Necha xil tartib bor?`,a:f,u:'xil',w:[n*n,2*n==f?f+2:2*n,f/2],y:`${n}! = ${Array.from({length:n},(_,i)=>i+1).join(' × ')} = ${f}`}}
],
11:[
 B=>{const x=R(4,15),c=R(5,60);return{q:`Kunlik foyda P(x) = −x² + ${2*x}x + ${c}, x – ishchilar soni. Foyda eng katta bo‘lishi uchun nechta ishchi kerak?`,a:x,u:ta,w:[2*x,x+2,x-1],f:S(`<path d="M30 116H240M30 116V8"/><path stroke="#e5264b" stroke-width="5" d="M44 104Q130-60 216 104"/><path d="M130 24v92" stroke-dasharray="5 6"/>${M(138,108,'x = ?','start')}`),y:`P′(x) = −2x + ${2*x} = 0, demak x: ${2*x} : 2 = ${x}`}},
 B=>{const l=4*R(5,20);return{q:`${l} m panjara bilan to‘g‘ri to‘rtburchak yer o‘raladi. Eng katta yuza qancha bo‘ladi?`,a:l*l/16,u:m2,w:[l*l/4,l,l*l/16-4],f:tort('?','?','S = max'),y:`Eng katta yuza kvadratda: (${l} : 4)² = ${l*l/16}`}},
 B=>{const b=T([2,3]),n=R(3,6),s=T([100,200,500]);return{q:`Shahar aholisi har 10 yilda ${b} marta ko‘payadi. ${F(s)} kishidan ${F(s*b**n)} kishiga necha yilda yetadi?`,a:10*n,u:'yil',w:[10*(n+1),10*(n-1),n],y:`${F(s*b**n)} : ${F(s)} = ${F(b**n)}, bu ${b} ning ${n}-darajasi. log: ${n} × 10 = ${10*n}`}},
 B=>{const h=T([3,6]);const s=h==3?36:288;return{q:`Ko‘prik ravog‘i y = ${h*h} − x² chizig‘i bo‘yicha qurildi. Ravoq bilan yer (y = 0) orasidagi yuza qancha?`,a:s,u:m2,w:[s/2,h*h*2*h,s+h],f:S(`<path fill="${C1}" d="M44 108Q130-68 216 108z"/><path d="M20 108H240M130 118V6"/>${M(44,127,'−'+h)}${M(216,127,h)}${M(138,16,h*h,'start')}`),y:`∫(${h*h} − x²)dx, chegaralar −${h} dan ${h} gacha: 2 × (${h*h} × ${h} − ${h}³ : 3) = ${s}`}},
 B=>{const r=R(2,7),h=3*R(2,5);return{q:`Minora tomi konus: radiusi ${r} m, balandligi ${h} m. Hajmi qancha?`,a:`${r*r*h/3}π`,u:m3,w:[`${r*r*h}π`,`${r*r*h/3+r}π`,`${r*h}π`,`${2*r*h}π`],f:silin(r+' m',h+' m','k'),y:`V = πr²h/3: ${r}² × ${h} : 3 = ${r*r*h/3}, demak ${r*r*h/3}π`}},
 B=>{const r=3*R(1,4);return{q:`Suv idishi shar shaklida, radiusi ${r} m. Hajmi qancha?`,a:`${4*r**3/3}π`,u:m3,w:[`${4*r*r}π`,`${r**3}π`,`${4*r**3}π`,`${2*r**3/3}π`],f:doira(r+' m'),y:`V = 4πr³/3: 4 × ${r}³ : 3 = ${4*r**3/3}, demak ${4*r**3/3}π`}},
 B=>{const a=R(2,5),b=R(3,12),t=R(2,6);return{q:`Lift yo‘li s(t) = ${a}t² + ${b}t (metr). ${t}-sekundda tezligi qancha?`,a:2*a*t+b,u:'m/s',w:[a*t*t+b*t,a*t+b,2*a*t],y:`s′(t) = ${2*a}t + ${b}, demak ${2*a} × ${t} + ${b} = ${2*a*t+b}`}}
]};
function burchakP(a,b,c){return S(`<path fill="#9bd87a" d="M40 104 112 14 220 104z"/>${M(130,126,c+' m')}${M(66,54,a+' m','end')}${M(176,54,b+' m','start')}`)}
let nav={};
return{F,X,yangi(s,B){nav[s]=nav[s]?.length?nav[s]:X[s].map((_,i)=>i).sort(()=>Math.random()-.5);
 const q=X[s][nav[s].pop()](B),u=x=>F(x)+(q.u?(q.u=='°'?'':' ')+q.u:''),t=u(q.a),j=[t];
 for(const w of q.w){if(j.length>3)break;if(typeof w=='number'&&!(q.neg||w>0))continue;const k=u(w);if(!j.includes(k))j.push(k)}
 for(let d=1;j.length<4&&typeof q.a=='number'&&d<30;d++){const k=u(+(q.a+(q.a<1?d/10+.05:d+2)).toFixed(2));if(!j.includes(k))j.push(k)}
 return{q:q.q,t,j:j.sort(()=>Math.random()-.5),y:q.y,f:q.f||'',pay:q.pay}}}
})();
if(typeof module!='undefined')module.exports=SHSAV;
