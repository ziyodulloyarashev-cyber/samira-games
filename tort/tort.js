// Tort: holat, kod (havola uchun) va SVG rasm
const R=n=>Math.round(n*10)/10,cheg=(n,a,b)=>Math.max(a,Math.min(b,n));
const RANG=[['#fff8ec','Qaymoq'],['#ffffff','Oq'],['#ffd9de','Och pushti'],['#ff9db4','Pushti'],['#f0527c','Malina'],['#d4213d','Qizil'],['#8c1330','Olcha'],['#ffb07a','Shaftoli'],['#ff8a3c','Apelsin'],['#ffd45e','Sariq'],['#fff1a6','Limon'],['#c9e8b6','Pista'],['#6fb86b','Yashil'],['#a9e3d8','Yalpiz'],['#aadcf5','Osmon'],['#4f8fe0','Ko‘k'],['#2a3c8f','To‘q ko‘k'],['#d9c6f5','Lavanda'],['#9a66cc','Binafsha'],['#c99a6b','Karamel'],['#7a4528','Shokolad'],['#3a2018','Qora shokolad']];
const BISK=[['#f6dc9a','Vanil'],['#6b3c22','Shokolad'],['#b3262f','Qizil baxmal'],['#f7a9bd','Qulupnay'],['#b7d08a','Pista'],['#f4c04d','Limon'],['K','Kamalak']];
const USL=['Silliq','To‘lqin','Taroq','Ombre','Ochiq qavat','Nuqta','Yo‘l-yo‘l','Yurakcha'];
const HOSH=[['','Yo‘q'],['kd','Tomchi'],['kc','Chig‘anoq'],['kg','Atirgul'],['qul','Qulupnay'],['mal','Malina'],['gol','Golubika'],['gil','Gilos'],['mar','Marvarid'],['mak','Makaron']];
const BEZ=[['qul','Qulupnay'],['mal','Malina'],['gol','Golubika'],['gil','Gilos'],['kiv','Kivi'],['ape','Apelsin'],['bar','Yalpiz'],['gul','Atirgul'],['rom','Moychechak'],['lol','Lola'],['mak','Makaron'],['sho','Shokolad'],['bez','Beze'],['pec','Pechenye'],['yur','Yurak'],['yul','Yulduz'],['kap','Kapalak'],['ban','Bantik'],['mar','Marvarid'],['mus','Mushukcha'],['ayi','Ayiqcha'],['quy','Quyoncha']];
const SHAM=['Yo‘q','Sham','Raqam','Bengal'];
const TAG=[['Oq','#ffffff','#d5dbe8'],['Tilla','#eec663','#b98a2c'],['Pushti','#ffb3c3','#dd7f95'],['Ko‘k','#5d83e0','#3656b0'],['Yog‘och','#c08a58','#8d5e36']];
// devor, yo'l, stol, stol cheti, yozuv
const FON=[['Pushti','#ffc4cf','#ffb3c1','#fff3ea','#efd3c8','#5a1230'],['Ko‘k','#b9dcf7','#a7d1f2','#fdf6ec','#dcd3c8','#14306b'],['Limon','#ffe489','#ffdb6b','#ffffff','#e9dcb4','#6a3a05'],['Pista','#c3e3b4','#b4d9a3','#fff8ea','#dfd6bd','#1d4a25'],['Lavanda','#d8c9f6','#ccbaf1','#fff6fb','#e0d0e6','#3c1f6e'],['Kecha','#232a63','#2b3475','#6d4a8f','#50346e','#ffe9b8']];
const OLCH=[[[192,168]],[[196,128],[132,118]],[[202,110],[147,98],[94,90]]],TAGY=590,ENGKOP=36;
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const yangiTort=()=>({n:1,b:0,st:0,f:0,yr:5,sk:1,sv:3,sr:0,q:[0,1,2].map(()=>({c:0,s:0,o:0,h:1,hr:1})),it:[],kr:[],si:[],yoz:'',kim:'',til:''});
// xom (surtilmagan) tort, hammasi qo'lda bezaladi
const xomTort=()=>({...yangiTort(),f:1,sk:0,q:[0,1,2].map(()=>({c:0,s:8,o:0,h:0,hr:1,to:0}))});
const SHT=22,turi=t=>t<SHT?0:t===SHT?1:t===SHT+1?3:2; // 22 sham, 23 bengal, 24-33 raqam
const QADAM=[24,28,31,8],KREM=[['kd','Tomchi'],['kc','Chig‘anoq'],['kg','Atirgul'],['','Ip (yozish)']];
const xq=i=>40+i*520/255,yq=i=>240+i*460/255,yonal=d=>[Math.cos(d*Math.PI/16),Math.sin(d*Math.PI/16)];

/* ---------- kod ---------- */
const QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№',matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
function kodla(T){const c=n=>A64[n];let s='1'+[T.n,T.b,T.st,T.f,T.yr,T.sk,T.sv>>6,T.sv&63,T.sr].map(c).join('');
for(const q of T.q)s+=[q.c,q.s,q.o,q.h,q.hr].map(c).join('');
s+=c(T.it.length);for(const i of T.it)s+=c(i.t)+c(i.q*2+i.y)+c(i.u>>6)+c(i.u&63)+c(i.v);
const m=matnB([T.yoz,T.kim,T.til].map(x=>x.replace(/\n/g,' ')).join('\n'));return s+btoa(String.fromCharCode(...m)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function och(s){try{if(s[0]==='2')return och2(s);if(s[0]!=='1')return null;let p=1;const d=m=>{const v=A64.indexOf(s[p++]);if(v<0||v>m)throw 0;return v},T=yangiTort();
T.n=d(3);if(!T.n)throw 0;T.b=d(BISK.length-1);T.st=d(TAG.length-1);T.f=d(FON.length-1);T.yr=d(RANG.length-1);T.sk=d(3);T.sv=d(1)*64+d(63);T.sr=d(RANG.length);if(T.sv>99||(T.sk===1&&(T.sv<1||T.sv>12)))throw 0;
T.q=[0,1,2].map(()=>({c:d(RANG.length-1),s:d(USL.length-1),o:d(RANG.length),h:d(HOSH.length-1),hr:d(RANG.length-1)}));
const k=d(ENGKOP);for(let i=0;i<k;i++){const t=d(BEZ.length-1),j=d(5),u=Math.round((d(63)*64+d(63))/16.06);T.it.push({t,q:j>>1,y:j&1,u,v:d(63)})}T.it=T.it.filter(i=>i.q<T.n);
const m=Bmatn([...atob(s.slice(p).replace(/-/g,'+').replace(/_/g,'/'))].map(x=>x.charCodeAt(0))).split('\n');T.yoz=(m[0]||'').slice(0,18);T.kim=(m[1]||'').slice(0,18);T.til=(m[2]||'').slice(0,90);return T}catch(e){return null}}

// 2-kod: bitma-bit, qo'lda bezalgan tort. Krem izi: boshi + har qadam yo'nalishi.
function bitlar(T,matnsiz){let s='';const b=(v,n)=>{s+=v.toString(2).padStart(n,'0')};b(T.n,2);b(T.b,3);b(T.st,3);b(T.f,3);
for(const q of T.q.slice(0,T.n)){b(q.c,5);b(q.s===8?1:0,1);b(q.to||0,5)}
b(T.it.length,6);for(const i of T.it){b(i.t,6);b(i.q,2);b(i.y,1);b(i.u,8);b(i.v,6);if(i.t>=SHT)b(i.c||0,5)}
b(T.kr.length,7);let o={};for(const k of T.kr){const bir=k.t===o.t&&k.c===o.c;b(bir?1:0,1);if(!bir){b(k.t,2);b(k.c,5)}b(k.x,8);b(k.y,8);b(k.d.length?1:0,1);if(k.d.length){b(k.d.length,6);for(const d of k.d)b(d,5)}o=k}
b(T.si.length,7);o={};for(const k of T.si){const bir=k.c===o.c;b(bir?1:0,1);if(!bir)b(k.c,5);b(k.q,2);b(k.a,6);b(k.l,5);o=k}
if(!matnsiz){const m=matnB([T.kim,T.til].map(x=>x.replace(/\n/g,' ')).join('\n'));b(m.length,9);for(const x of m)b(x,8)}return s}
const ENGBIT=2050,kodla2=T=>{const s=bitlar(T);let o='2';for(let i=0;i<s.length;i+=6)o+=A64[parseInt(s.substr(i,6).padEnd(6,'0'),2)];return o};
function och2(s){const T=xomTort();let p=0;const B=[...s.slice(1)].map(c=>{const v=A64.indexOf(c);if(v<0)throw 0;return v.toString(2).padStart(6,'0')}).join(''),d=(n,m=1e9)=>{if(p+n>B.length)throw 0;const v=parseInt(B.substr(p,n),2);p+=n;if(v>m)throw 0;return v};
T.n=d(2);if(!T.n)throw 0;T.b=d(3,BISK.length-1);T.st=d(3,TAG.length-1);T.f=d(3,FON.length-1);const RM=RANG.length-1;
for(let i=0;i<T.n;i++){const q=T.q[i];q.c=d(5,RM);q.s=d(1)?8:0;q.to=d(5,RM+1)}
for(let k=d(6);k--;){const i={t:d(6,33),q:d(2,T.n-1),y:d(1),u:d(8),v:d(6)};if(i.t>=SHT)i.c=d(5,RM);T.it.push(i)}
let o={};for(let k=d(7);k--;){const e=d(1)?{t:o.t,c:o.c}:{t:d(2),c:d(5,RM)};if(e.t===undefined)throw 0;e.x=d(8);e.y=d(8);e.d=[];if(d(1))for(let m=d(6);m--;)e.d.push(d(5));T.kr.push(e);o=e}
o={};for(let k=d(7);k--;){const c=d(1)?o.c:d(5,RM);if(c===undefined)throw 0;o={c,q:d(2,T.n-1),a:d(6),l:d(5)};T.si.push(o)}
const m=[];for(let k=d(9);k--;)m.push(d(8));const x=Bmatn(m).split('\n');T.kim=(x[0]||'').slice(0,18);T.til=(x[1]||'').slice(0,90);return T}

/* ---------- bezak rasmlari: tubi 0,0 da, tepaga qarab ---------- */
const barg='<path d="M0 0C-9-3-12-10-9-16-2-14 2-8 0 0Z" fill="#4c9a45"/>';
const atir=(a,b,c)=>`<circle cy="-19" r="19" fill="${a}"/><path d="M-19-19C-15-37 12-41 18-22 10-31-6-30-19-19Z" fill="${b}"/><path d="M-17-12C-10 2 14 2 18-16 10-7-6-5-17-12Z" fill="${b}"/><circle cy="-20" r="11" fill="${c}"/><path d="M-9-21c2-9 15-9 17 0-5-4-11-3-17 0ZM-5-17c4 5 10 3 11-3" fill="${b}"/><circle cy="-20" r="3.4" fill="${a}"/>`;
const yuz=(c,q)=>`${q}<ellipse cy="-13" rx="17" ry="14" fill="${c}"/><circle cy="-36" r="17" fill="${c}"/><circle cx="-6" cy="-37" r="2.2" fill="#2b1620"/><circle cx="6" cy="-37" r="2.2" fill="#2b1620"/><circle cx="-10" cy="-31" r="3" fill="#ff8fa6" opacity=".7"/><circle cx="10" cy="-31" r="3" fill="#ff8fa6" opacity=".7"/>`;
const RASM={
qul:`<path d="M0 0C-15-6-20-22-15-31-8-38 8-38 15-31 20-22 15-6 0 0Z" fill="url(#gq)"/><g fill="#ffe08a"><ellipse cx="-8" cy="-24" rx="1.3" ry="2"/><ellipse cx="1" cy="-26" rx="1.3" ry="2"/><ellipse cx="9" cy="-23" rx="1.3" ry="2"/><ellipse cx="-5" cy="-15" rx="1.3" ry="2"/><ellipse cx="5" cy="-15" rx="1.3" ry="2"/><ellipse cy="-7" rx="1.3" ry="2"/></g><path d="M0-33C-5-28-13-28-17-32-11-34-8-37-6-38-4-41 4-41 6-38 8-37 11-34 17-32 13-28 5-28 0-33Z" fill="#4c9a45"/><path d="M0-37q1-6 4-8" stroke="#3c7d37" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-12-25q0 8 4 13" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".5"/>`,
mal:`<path d="M0 0C-14-3-17-18-12-27-6-33 6-33 12-27 17-18 14-3 0 0Z" fill="#b81f4c"/>${[[-8,-25],[0,-27],[8,-25],[-11,-17],[-4,-18],[4,-18],[11,-17],[-8,-10],[0,-10],[8,-10],[-3,-4],[4,-4]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.7" fill="#e5396b"/><circle cx="${p[0]-1.3}" cy="${p[1]-1.5}" r="1.4" fill="#ffb0c6"/>`).join('')}`,
gol:`<circle cy="-12" r="12" fill="url(#gg)"/><path d="M-5-20 0-17 5-20 4-14 0-12-4-14Z" fill="#26316e"/><circle cx="-5" cy="-9" r="2" fill="#fff" opacity=".35"/>`,
gil:`<path d="M2-22Q4-42 16-48" stroke="#5d7a2c" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cy="-13" r="14" fill="url(#gc)"/><path d="M-4-25q5 4 11 0" stroke="#5f0a1c" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="-6" cy="-17" rx="2.6" ry="4" fill="#fff" opacity=".65" transform="rotate(25 -6 -17)"/>`,
kiv:`<circle cy="-20" r="20" fill="#8a6a35"/><circle cy="-20" r="18" fill="#9ccc3c"/><circle cy="-20" r="13" fill="#b6dd57"/><circle cy="-20" r="6" fill="#f4f7cf"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<ellipse cy="-30" rx="1.3" ry="2.5" fill="#20240e" transform="rotate(${i*36} 0 -20)"/>`).join('')}`,
ape:`<circle cy="-21" r="21" fill="#f58220"/><circle cy="-21" r="18" fill="#ffe3b3"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0-23-5-35Q0-39 5-35Z" fill="#ff9c34" stroke="#ff9c34" stroke-width="2" stroke-linejoin="round" transform="rotate(${i*45} 0 -21)"/>`).join('')}`,
bar:`<path d="M0 0C-20-3-25-17-22-27-8-26 1-15 0 0Z" fill="#58ab4f"/><path d="M0 0C14-4 20-16 18-27 5-24-2-13 0 0Z" fill="#7cc46a"/><path d="M-1-3Q-8-15-18-23M1-3Q6-14 14-22" stroke="#2f7433" stroke-width="1.5" fill="none"/>`,
gul:atir('#f0527c','#ff9db4','#d9366a')+`<g transform="translate(-13 -2) rotate(-50)">${barg}</g><g transform="translate(14 -2) scale(-1 1) rotate(-50)">${barg}</g>`,
rom:`${[0,1,2,3,4,5,6,7,8,9].map(i=>`<ellipse cy="-32" rx="5.4" ry="10.5" fill="#fff" stroke="#e1e3ef" transform="rotate(${i*36} 0 -20)"/>`).join('')}<circle cy="-20" r="7.5" fill="#ffc531"/><circle cx="-2" cy="-22" r="2.4" fill="#ffe28a"/>`,
lol:`<path d="M0 0V-16" stroke="#4c9a45" stroke-width="4"/><path d="M0-2C-12-5-15-13-14-20-6-17-1-11 0-2Z" fill="#58ab4f"/><path d="M-14-42C-17-24-10-14 0-14S17-24 14-42L7-34 0-46-7-34Z" fill="#f5683c"/><path d="M0-46-7-34C-8-24-4-16 0-14 4-16 8-24 7-34Z" fill="#ff9166"/>`,
mak:`<path d="M-20-17C-20-31 20-31 20-17Z" fill="#b9a2f0"/><rect x="-20" y="-19" width="40" height="5" rx="2.5" fill="#9f84e0"/><rect x="-18" y="-15" width="36" height="6" rx="3" fill="#fff4df"/><rect x="-20" y="-11" width="40" height="11" rx="5.5" fill="#b9a2f0"/><rect x="-20" y="-11" width="40" height="4" rx="2" fill="#9f84e0"/><path d="M-12-23q5-3 10-3" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".7"/>`,
sho:`<g transform="rotate(9)"><rect x="-15" y="-46" width="30" height="46" rx="4" fill="#5a2f1b"/>${[-42,-22].map(y=>[-12,1].map(x=>`<rect x="${x}" y="${y}" width="11" height="17" rx="2" fill="#7a4528"/><path d="M${x+2} ${y+2}h7" stroke="#b97d55" stroke-width="2" stroke-linecap="round"/>`).join('')).join('')}</g>`,
bez:`<path d="M-19-6C-19-14-13-15-12-16-14-22-7-24-7-25-8-31-1-33 2-43 5-35 9-31 7-25 13-23 14-19 12-16 19-14 19-9 19-6 17 2-17 2-19-6Z" fill="#fff"/><path d="M-12-16Q0-9 12-16M-7-25Q0-20 7-25" stroke="#f3c3cf" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
pec:`<circle cy="-20" r="20" fill="#c98b4c"/><circle cy="-21" r="18.5" fill="#dda464"/>${[[-8,-28],[5,-31],[10,-19],[-3,-18],[-11,-15],[4,-9]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3.7" ry="3" fill="#4b2616"/>`).join('')}`,
yur:`<path d="M0 0C-27-14-25-38-11-38-4-38 0-32 0-29 0-32 4-38 11-38 25-38 27-14 0 0Z" fill="#e8264f"/><path d="M-16-27q0-6 5-6" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".75"/>`,
yul:`<path d="M0-42 6-28 21-27 10-17 13-2 0-10-13-2-10-17-21-27-6-28Z" fill="#ffc531" stroke="#e99e14" stroke-width="2.4" stroke-linejoin="round"/><path d="M0-36 0-22-12-25Z" fill="#fff" opacity=".45"/>`,
kap:`<path d="M0-18C-9-42-30-38-25-22-23-15-10-15 0-18-12-15-20-4-12-1-6 1-1-8 0-18Z" fill="#4f8fe0"/><path d="M0-18C9-42 30-38 25-22 23-15 10-15 0-18 12-15 20-4 12-1 6 1 1-8 0-18Z" fill="#6ba6f0"/><circle cx="-16" cy="-26" r="4" fill="#fff" opacity=".8"/><circle cx="16" cy="-26" r="4" fill="#fff" opacity=".8"/><path d="M0-7V-26M0-26q-3-8-7-9M0-26q3-8 7-9" stroke="#1b2a5c" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
ban:`<path d="M-2-16C-11-32-28-32-27-16-28-2-11-2-2-16Z" fill="#e8264f"/><path d="M2-16C11-32 28-32 27-16 28-2 11-2 2-16Z" fill="#e8264f"/><path d="M-4-14-13 2-5 0-2 4 1-13ZM4-14 13 2 5 0 2 4-1-13Z" fill="#b8173a"/><rect x="-6" y="-22" width="12" height="13" rx="5" fill="#ff6a87"/>`,
mar:`<circle cy="-8" r="8" fill="url(#gm)"/>`,
mus:yuz('#ffb45e','<path d="M-16-40-15-56-4-50ZM16-40 15-56 4-50Z" fill="#ffb45e"/>')+`<path d="M-2.5-33h5L0-30Z" fill="#e0506a"/><path d="M0-30q-3 4-6 1M0-30q3 4 6 1" stroke="#2b1620" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-4-52-1-46M4-52 1-46M0-53v7" stroke="#d97f26" stroke-width="2.4" stroke-linecap="round"/><ellipse cy="-9" rx="9" ry="9" fill="#fff0d8"/>`,
ayi:yuz('#a06a42','<circle cx="-13" cy="-50" r="6.5" fill="#a06a42"/><circle cx="13" cy="-50" r="6.5" fill="#a06a42"/><circle cx="-13" cy="-50" r="3.2" fill="#e5b98e"/><circle cx="13" cy="-50" r="3.2" fill="#e5b98e"/>')+`<ellipse cy="-30" rx="7" ry="5.6" fill="#f0d2ac"/><ellipse cy="-32" rx="2.8" ry="2" fill="#2b1620"/><path d="M0-30v2" stroke="#2b1620" stroke-width="1.5"/><path d="M0-18-9-23V-13ZM0-18 9-23V-13Z" fill="#e8264f"/>`,
quy:yuz('#fff','<ellipse cx="-7" cy="-59" rx="5.5" ry="14" fill="#fff"/><ellipse cx="8" cy="-59" rx="5.5" ry="14" fill="#fff" transform="rotate(9 8 -59)"/><ellipse cx="-7" cy="-58" rx="2.5" ry="9" fill="#ffb3c3"/><ellipse cx="8" cy="-58" rx="2.5" ry="9" fill="#ffb3c3" transform="rotate(9 8 -58)"/>')+`<path d="M-2.3-33h4.6L0-30Z" fill="#e0506a"/><circle cx="8" cy="-9" r="5" fill="#ff8a3c"/><path d="M8-14q0-5 3-6" stroke="#4c9a45" stroke-width="2.6" stroke-linecap="round"/>`,
kd:`<path d="M-14-7C-14-18-3-20 0-32 4-20 14-18 14-7 14 3-14 3-14-7Z" fill="currentColor"/><path d="M5-18C11-15 12-8 9-3" stroke="#5a2340" stroke-width="3" fill="none" stroke-linecap="round" opacity=".13"/><path d="M-8-10q1-5 4-7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`,
kc:`<path d="M-17-8C-15-22 12-24 18-5 8 4-16 4-17-8Z" fill="currentColor"/><path d="M-10-14q4 8 1 14M-2-18q5 9 3 18M7-15q4 7 3 13" stroke="#5a2340" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".17"/><path d="M-13-10q2-5 6-6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>`,
kg:`<path d="M-18-9C-18-22-8-26 0-26S18-22 18-9C18 2-18 2-18-9Z" fill="currentColor"/><path d="M-14-9C-10 0 11 0 13-10 12-20-7-21-8-12-7-5 6-6 5-12 3-15-2-14-2-12" stroke="#5a2340" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".2"/><path d="M-13-15q3-6 9-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>`};
const rg=(i,a,b,c)=>`<radialGradient id="${i}" cx=".35" cy=".3" r=".8"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const DEFS=rg('gq','#ff6a5c','#e3202f','#a80f27')+rg('gg','#8496e0','#4a5cb5','#2b377d')+rg('gc','#f2415e','#c00f31','#7a061d')+rg('gm','#fff','#f4e9ee','#c8b6c6')
+`<linearGradient id="soya"><stop stop-color="#3b1030" stop-opacity=".26"/><stop offset=".2" stop-color="#3b1030" stop-opacity=".03"/><stop offset=".34" stop-color="#fff" stop-opacity=".34"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b1030" stop-opacity=".3"/></linearGradient><linearGradient id="oqar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="nur"><stop stop-color="#ffd873" stop-opacity=".75"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient><radialGradient id="qor" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="420"><stop stop-color="#1a1440" stop-opacity="0"/><stop offset=".3" stop-color="#1a1440" stop-opacity=".12"/><stop offset=".75" stop-color="#1a1440" stop-opacity=".66"/><stop offset="1" stop-color="#1a1440" stop-opacity=".82"/></radialGradient>`
+Object.entries(RASM).map(([k,v])=>`<g id="b-${k}">${v}</g>`).join('');

/* ---------- geometriya ---------- */
const qavatlar=T=>{let y=TAGY;return OLCH[T.n-1].map(([rx,h])=>{y-=h;return{rx,ry:rx*.27,h,ty:y}})};
const nuqta=(g,a,t)=>[300+g.rx*Math.sin(a),g.ty+g.ry*Math.cos(a)+t*g.h];
const joyi=(g,i)=>{const u=i.u/127.5-1,v=i.v/63;return i.y?{x:300+u*g.rx,y:g.ty+(v*2-1)*g.ry,k:1}:{x:300+u*g.rx,y:g.ty+g.ry*Math.sqrt(1-u*u)+v*g.h,k:Math.max(.5,Math.sqrt(1-u*u*.8))}};
function topJoy(T,x,y){const G=qavatlar(T);for(let q=T.n-1;q>=0;q--){const g=G[q],u=(x-300)/g.rx,w=(y-g.ty)/g.ry;
if(u*u+w*w<=1)return{q,y:1,u:Math.round((u+1)*127.5),v:Math.round((w+1)*31.5)};
if(Math.abs(u)<=.97){const e=g.ty+g.ry*Math.sqrt(1-u*u);if(y>=e&&y<=e+g.h)return{q,y:0,u:Math.round((u+1)*127.5),v:Math.round((y-e)/g.h*63)}}}return null}
const KES=.66; // kesilgan bo'lak burchagi (rad)
const qavatRang=b=>BISK[b][0]==='K'?['#ff8a9c','#ffd45e','#8fd6a0']:[BISK[b][0],BISK[b][0],BISK[b][0]];
// ichki yuz: to'rt burchak, a->b tepa chetlari, pastga h
const ichki=(ax,ay,bx,by,h,b,krem,soya)=>{const L=qavatRang(b),ch=[[0,.08,krem],[.08,.34,L[0]],[.34,.39,krem],[.39,.64,L[1]],[.64,.69,krem],[.69,1,L[2]]];
return ch.map(([p,q,c])=>`<path d="M${R(ax)} ${R(ay+p*h)}L${R(bx)} ${R(by+p*h)}V${R(by+q*h+.6)}L${R(ax)} ${R(ay+q*h+.6)}Z" fill="${c}"/>`).join('')+`<path d="M${R(ax)} ${R(ay)}L${R(bx)} ${R(by)}v${h}L${R(ax)} ${R(ay+h)}Z" fill="#3b1030" opacity="${soya}"/>`};

const izNuq=k=>{let x=xq(k.x),y=yq(k.y);const o=[[x,y]];for(const d of k.d){const v=yonal(d);x+=v[0]*QADAM[k.t];y+=v[1]*QADAM[k.t];o.push([x,y])}return o};
let RID=0;
// p: {fon, kesik, belgi (tanlangan qavat), ur (bosiladigan)}
function chiz(T,p={}){const G=qavatlar(T),id='r'+(++RID)+'_',F=FON[T.f],S=TAG[T.st];let d='',o='';const izlar=[[],[],[]];
for(const k of T.kr){const N=izNuq(k);let ol=null;for(const P of N){const j=topJoy(T,P[0],P[1]);if(!j){ol=null;continue}if(k.t===3&&ol&&ol.j.q===j.q&&ol.j.y===j.y)ol.p.push(P);else{if(ol&&k.t===3)ol.p.push(P);ol={t:k.t,c:k.c,j,p:[P]};izlar[j.q].push(ol)}}}
if(p.fon){d+=`<pattern id="${id}w" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="${F[1]}"/><rect width="28" height="56" fill="${F[2]}"/></pattern>`;
o+=`<rect x="-2000" y="-2000" width="4600" height="2640" fill="url(#${id}w)"/><rect x="-2000" y="612" width="4600" height="1500" fill="${F[3]}"/><rect x="-2000" y="612" width="4600" height="7" fill="${F[4]}"/>`}
// tovoq
o+=`<ellipse cx="300" cy="675" rx="150" ry="14" fill="#3b1030" opacity=".16"/><path d="M262 620C272 650 262 660 218 668 222 682 378 682 382 668 338 660 328 650 338 620Z" fill="${S[1]}"/><path d="M338 620C328 650 338 660 382 668 378 682 320 679 300 679 322 668 316 640 318 620Z" fill="${S[2]}" opacity=".55"/>
<path d="M62 590V600C62 645 538 645 538 600V590Z" fill="${S[2]}"/><ellipse cx="300" cy="590" rx="238" ry="44" fill="${S[1]}"/><ellipse cx="300" cy="590" rx="226" ry="39" fill="none" stroke="${S[2]}" stroke-width="2" opacity=".6"/><ellipse cx="300" cy="597" rx="${G[0].rx+12}" ry="${R(G[0].ry-6)}" fill="#3b1030" opacity=".16"/>`;
const ich=(g,a,w)=>p.kesik&&g===G[T.n-1]&&Math.abs(Math.atan2(a,w))<KES+.1;
const us=(k,x,y,s,ex='')=>`<use href="#b-${k}" transform="translate(${R(x)} ${R(y)}) scale(${typeof s==='number'?R(s*100)/100:s})"${ex}/>`;
const chizQ=i=>{const g=G[i],q=T.q[i],{rx,ry,h,ty}=g,xom=q.s===8,c=xom?qavatRang(T.b)[2]:RANG[q.c][0],l=300-rx,r=300+rx,by=ty+h,hk=HOSH[q.h][0],krem=hk[0]==='k'&&hk.length===2,hc=RANG[q.hr][0],oxir=i===T.n-1,kes=p.kesik&&oxir;
const tana=`M${l} ${ty}A${rx} ${R(ry)} 0 0 0 ${r} ${ty}V${by}A${rx} ${R(ry)} 0 0 1 ${l} ${by}Z`;d+=`<clipPath id="${id}t${i}"><path d="${tana}"/></clipPath>`;
const A=nuqta(g,-KES,0),B=nuqta(g,KES,0);
if(kes)d+=`<clipPath id="${id}k"><path clip-rule="evenodd" d="M-900-900H1500V1500H-900ZM300 ${ty}L${R(A[0])} ${R(A[1])}V${R(A[1]+h+1)}A${rx} ${R(ry)} 0 0 0 ${R(B[0])} ${R(B[1]+h+1)}V${R(B[1])}Z"/></clipPath>`;
let b=`<path d="${tana}" fill="${c}"/>`,s='';const yoy=(t)=>`M${l} ${R(ty+t*h)}A${rx} ${R(ry)} 0 0 0 ${r} ${R(ty+t*h)}`;
if(q.s===1)for(let t=0;t<7;t++){const y0=(t+.3)/7;let w='';const N=22;for(let k=0;k<=N;k++){const a=-Math.PI/2+Math.PI*k/N,P=nuqta(g,a,y0),M=nuqta(g,a-Math.PI/N/2,y0+.085);w+=k?`Q${R(M[0])} ${R(M[1])} ${R(P[0])} ${R(P[1])}`:`M${R(P[0])} ${R(P[1])}`}s+=`<path d="${w}" stroke="#4a1238" stroke-opacity=".17" stroke-width="3.5" fill="none"/><path d="${w}" transform="translate(0 4)" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"/>`}
if(q.s===2)for(let t=1;t<12;t++)s+=`<path d="${yoy(t/12)}" stroke="#4a1238" stroke-opacity=".15" stroke-width="2.4" fill="none"/><path d="${yoy(t/12+.02)}" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none"/>`;
if(q.s===3)s+=`<rect x="${l}" y="${R(ty)}" width="${rx*2}" height="${R(h+ry)}" fill="url(#oqar)"/>`;
if(q.s===4){const L=qavatRang(T.b);[[.1,.3,0],[.4,.6,1],[.7,.93,2]].forEach(([a,z,k])=>{s+=`<path d="M${l} ${R(ty+a*h)}A${rx} ${R(ry)} 0 0 0 ${r} ${R(ty+a*h)}V${R(ty+z*h)}A${rx} ${R(ry)} 0 0 1 ${l} ${R(ty+z*h)}Z" fill="${L[k]}" opacity=".9"/>`});for(let k=0;k<26;k++){const P=nuqta(g,-1.4+(k*1.97%2.8),.12+(k*.377%.8));s+=`<ellipse cx="${R(P[0])}" cy="${R(P[1])}" rx="5" ry="2" fill="${c}" opacity=".55"/>`}}
if(q.s===5)for(let t=0;t<Math.round(h/24);t++)for(let k=-5;k<=5;k++){const a=(k+(t%2?.5:0))*.3;if(Math.abs(a)>1.5)continue;const P=nuqta(g,a,(t+.75)*24/h);s+=`<ellipse cx="${R(P[0])}" cy="${R(P[1])}" rx="${R(5*Math.cos(a))}" ry="5" fill="${hc}"/>`}
if(q.s===6)for(let k=-6;k<=5;k++){const a=(k+.25)*Math.PI/12,z=(k+.75)*Math.PI/12,P=nuqta(g,a,0),Q=nuqta(g,z,0);s+=`<path d="M${R(P[0])} ${R(P[1]-4)}L${R(Q[0])} ${R(Q[1]-4)}V${R(Q[1]+h+9)}L${R(P[0])} ${R(P[1]+h+9)}Z" fill="${hc}"/>`}
if(q.s===7)for(let t=0;t<Math.round(h/36);t++)for(let k=-4;k<=4;k++){const a=(k+(t%2?.5:0))*.37;if(Math.abs(a)>1.45)continue;const P=nuqta(g,a,(t+.62)*36/h);s+=`<path d="M0 8C-13-1-10-10-5-10-2-10 0-8 0-6 0-8 2-10 5-10 10-10 13-1 0 8Z" fill="${hc}" transform="translate(${R(P[0])} ${R(P[1])}) scale(${R(Math.cos(a)*10)/10} 1)"/>`}
if(xom){const L=qavatRang(T.b),bn=(a,z,k)=>`<path d="M${l} ${R(ty+a*h)}A${rx} ${R(ry)} 0 0 0 ${r} ${R(ty+a*h)}V${R(ty+z*h)}A${rx} ${R(ry)} 0 0 1 ${l} ${R(ty+z*h)}Z" fill="${k}"/>`;s+=bn(0,.3,L[0])+bn(.3,.36,'#fff8ec')+bn(.36,.63,L[1])+bn(.63,.69,'#fff8ec');for(let k=0;k<46;k++){const P=nuqta(g,-1.45+(k*1.97%2.9),.04+(k*.377%.92));s+=`<ellipse cx="${R(P[0])}" cy="${R(P[1])}" rx="3.4" ry="2" fill="#4a1e08" opacity=".16"/>`}}
const US=p.surt||{},iz=k=>(US[k]?US[k].st:[]).map(z=>`<path d="M${z.p.map(a=>a[0]+' '+a[1]).join('L')}l.1 0" fill="none" stroke="${RANG[z.c][0]}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><path d="M${z.p.map(a=>a[0]+' '+(a[1]-12)).join('L')}l.1 0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
d+=`<clipPath id="${id}u${i}"><path d="${tana}"/><ellipse cx="300" cy="${ty}" rx="${rx}" ry="${R(ry)}"/></clipPath><clipPath id="${id}e${i}"><ellipse cx="300" cy="${ty}" rx="${rx-4}" ry="${R(ry-3)}"/></clipPath>`;
b+=`<g clip-path="url(#${id}t${i})">${s}</g><ellipse cx="300" cy="${ty}" rx="${rx}" ry="${R(ry)}" fill="${xom?qavatRang(T.b)[0]:c}"/><g clip-path="url(#${id}u${i})">${iz('tana'+i)}</g><path d="${tana}" fill="url(#soya)"/>`;
b+=`<ellipse cx="300" cy="${ty}" rx="${rx}" ry="${R(ry)}" fill="#fff" opacity=".28"/><ellipse cx="300" cy="${ty+1.5}" rx="${rx-3}" ry="${R(ry-2)}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/>`;
if(q.to)b+=`<ellipse cx="300" cy="${ty}" rx="${rx-3}" ry="${R(ry-2)}" fill="${RANG[q.to-1][0]}"/>`;b+=`<g clip-path="url(#${id}e${i})">${iz('top'+i)}</g>`;
for(const e of T.si)if(e.q===i){const a=(e.a/63*2-1)*1.5,X=300+rx*Math.sin(a),Y=ty+ry*Math.cos(a),hw=Math.max(3.5,10*Math.cos(a)),L=14+e.l/31*(h-16),oc=RANG[e.c][0],X2=300+rx*.9*Math.sin(a),Y2=ty+ry*.9*Math.cos(a);
b+=`<path d="M${R(X-hw)} ${R(Y)}V${R(Y+L-hw)}a${R(hw)} ${R(hw)} 0 0 0 ${R(hw*2)} 0V${R(Y)}Z" fill="#3b1030" opacity=".15" transform="translate(2 4)"/><path d="M${R(X2-hw*1.9)} ${R(Y2)}C${R(X2-hw*1.9)} ${R(Y+5)} ${R(X-hw)} ${R(Y+2)} ${R(X-hw)} ${R(Y+9)}V${R(Y+L-hw)}a${R(hw)} ${R(hw)} 0 0 0 ${R(hw*2)} 0V${R(Y+9)}C${R(X+hw)} ${R(Y+2)} ${R(X2+hw*1.9)} ${R(Y+5)} ${R(X2+hw*1.9)} ${R(Y2)}C${R(X2+hw*1.6)} ${R(Y2-9)} ${R(X2-hw*1.6)} ${R(Y2-9)} ${R(X2-hw*1.9)} ${R(Y2)}Z" fill="${oc}"/><path d="M${R(X-hw*.4)} ${R(Y+5)}V${R(Y+L-hw*1.3)}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`}
if(!oxir)b+=`<ellipse cx="300" cy="${ty+5}" rx="${G[i+1].rx+10}" ry="${R(G[i+1].ry+4)}" fill="#3b1030" opacity=".13"/>`;
if(q.o){const oc=RANG[q.o-1][0],N=Math.round(rx/15);let w=`M${l} ${ty}`,bl='';const Y=a=>ty+ry*Math.cos(a);for(let k=0;k<N;k++){const a=-Math.PI/2+Math.PI*k/N,z=a+Math.PI/N,m=(a+z)/2,X=e=>300+rx*Math.sin(e),hw=Math.max(2.5,(X(z)-X(a))*.34),L=h*(.16+.34*(k*.618%1)+(k%3===1?.14:0)),mx=X(m),yt=Y(m)+L;
w+=`C${R(mx-hw)} ${R(Y(a)+3)} ${R(mx-hw)} ${R(Y(a)+6)} ${R(mx-hw)} ${R(yt-hw)}A${R(hw)} ${R(hw)} 0 0 0 ${R(mx+hw)} ${R(yt-hw)}C${R(mx+hw)} ${R(Y(z)+6)} ${R(mx+hw)} ${R(Y(z)+3)} ${R(X(z))} ${R(Y(z))}`;
if(hw>5)bl+=`M${R(mx-hw*.45)} ${R(Y(m)+6)}V${R(yt-hw*1.3)}`}
w+=`A${rx} ${R(ry)} 0 0 0 ${l} ${ty}Z`;b+=`<path d="${w}" fill="#3b1030" opacity=".16" transform="translate(2 5)"/><path d="${w}" fill="${oc}"/><path d="${bl}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".5"/><ellipse cx="300" cy="${ty}" rx="${rx-7}" ry="${R(ry-5)}" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/>`}
if(i===0&&T.yoz){const n=[...T.yoz].length,sz=cheg(rx*1.5/(n*.5),17,h*.31),t=.6,fx=`M${l} ${R(ty+t*h)}A${rx} ${R(ry)} 0 0 0 ${r} ${R(ty+t*h)}`,esc=T.yoz.replace(/&/g,'&amp;').replace(/</g,'&lt;'),yr=RANG[T.yr][0],[x1,x2,x3]=[1,3,5].map(k=>parseInt(yr.substr(k,2),16)),och_=x1*.3+x2*.59+x3*.11>185;
d+=`<path id="${id}y" d="${fx}"/>`;b+=`<text font-family="Pacifico,cursive" font-size="${R(sz)}" text-anchor="middle" fill="${yr}" stroke="${och_?'#5a2340':'#fff'}" stroke-opacity="${och_?.55:.92}" stroke-width="${R(sz*.13)}" stroke-linejoin="round" paint-order="stroke"><textPath href="#${id}y" startOffset="50%">${esc}</textPath></text>`}
let oz=kes?`<g clip-path="url(#${id}k)">${b}</g>`:b;
if(kes){const t=q.to?RANG[q.to-1][0]:q.o?RANG[q.o-1][0]:c;oz+=`<path d="M300 ${ty+h}L${R(A[0])} ${R(A[1]+h)}A${rx} ${R(ry)} 0 0 0 ${R(B[0])} ${R(B[1]+h)}Z" fill="${i?RANG[T.q[i-1].c][0]:S[1]}"/><path d="M300 ${ty+h}L${R(A[0])} ${R(A[1]+h)}A${rx} ${R(ry)} 0 0 0 ${R(B[0])} ${R(B[1]+h)}Z" fill="#3b1030" opacity=".14"/>`+ichki(A[0],A[1],300,ty,h,T.b,xom||t===RANG[1][0]?'#fff1e2':t,.06)+ichki(300,ty,B[0],B[1],h,T.b,xom||t===RANG[1][0]?'#fff1e2':t,.2)}
o+=`<g data-q="${i}">${oz}</g>`;
if(p.belgi===i)o+=`<path d="${tana}" fill="none" stroke="#2340b8" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
// buyumlar
const yon=[],ort=[],old=[];
const tash=(y,s)=>(!oxir&&y<ty?ort:old).push([y,s]);
if(krem){const sz=rx/190*.5+.42,N=Math.round(Math.PI*rx/(34*sz));for(let k=-N;k<=N;k++){const a=k/N*1.52;if(kes&&Math.abs(a)<KES+.1)continue;const P=nuqta(g,a,1);yon.push([P[1],us(hk,P[0],P[1]+5,sz,` color="${hc}"`)])}}
if(hk){const fr=!krem,sz=(rx/190*.5+.42)*(fr?.95:1)*(hk==='mar'?1.3:1),en={gol:27,mar:19,mal:33,gil:33,mak:44,qul:38}[hk]||36,K=fr?.84:.87,N=Math.round(Math.PI*2*rx*K*.72/(en*sz));for(let k=0;k<N;k++){const a=(k+.5)/N*Math.PI*2,x=Math.sin(a),w=Math.cos(a);if(ich(g,x,w))continue;const Y=ty+ry*K*w+5*sz;tash(Y,us(hk,300+rx*K*x,Y,sz,krem?` color="${hc}"`:''))}}
T.it.forEach((e,j)=>{if(e.q!==i||(p.kesik&&e.t>=SHT))return;const P=joyi(g,e),u=e.u/127.5-1;if(e.y?ich(g,u,e.v/31.5-1):kes&&Math.abs(Math.asin(cheg(u,-1,1)))<KES+.12)return;if(e.t>=SHT){tash(P.y,`<g class="bz" data-i="${j}">${shamRasm(turi(e.t),P.x,P.y,RANG[e.c||0][0],e.t-SHT-2,j)}</g>`);return}const k=BEZ[e.t][0];
const s=e.y?`<ellipse cx="${R(P.x)}" cy="${R(P.y)}" rx="17" ry="5" fill="#3b1030" opacity=".18"/>${us(k,P.x,P.y+2,.98)}`:us(k,P.x,P.y+19,`${R(P.k*95)/100} .95`);
(e.y?tash.bind(0,P.y):x=>yon.push([P.y+19,x]))(`<g class="bz" data-i="${j}">${s}</g>`)});
for(const k of izlar[i]){const sk=(x,y,j)=>kes&&(j.y?ich(g,(x-300)/rx,(y-ty)/ry):Math.abs(Math.asin(cheg((x-300)/rx,-1,1)))<KES+.1);
if(k.t<3){const[x,y]=k.p[0];if(!sk(x,y,k.j)){const u=us(KREM[k.t][0],x,y+(k.j.y?8:13),.86,` color="${RANG[k.c][0]}"`);k.j.y?tash(y,u):yon.push([y,u])}}
else{let w='',ol=0,my=0;for(const[x,y]of k.p){if(sk(x,y,k.j)){ol=0;continue}w+=(ol?'L':'M')+R(x)+' '+R(y);ol=1;my=Math.max(my,y)}if(w){const u=`<path d="${w}l.1 0" transform="translate(1 2.500)" stroke="#3b1030" stroke-opacity=".22" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${w}l.1 0" stroke="${RANG[k.c][0]}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${w}l.1 0" transform="translate(-1 -1.800)" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;k.j.y?tash(my,u):yon.push([my+30,u])}}}
if(oxir&&T.sk&&!p.kesik)shamlar(T,g).forEach(([y,s])=>old.push([y,s]));
const yig=a=>a.sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('');o+=yig(yon)+yig(ort);if(!oxir)chizQ(i+1);o+=yig(old)};
chizQ(0);return`<defs>${d}</defs>`+o}
const olov=(x,y,s=1)=>`<g class="olov" transform="translate(${R(x)} ${R(y)}) scale(${s})"><circle r="34" cy="-12" fill="url(#nur)"/><g class="lip"><path d="M0 2C-11-2-8-15 0-29 8-15 11-2 0 2Z" fill="#ff9a1f"/><path d="M0 0C-6-3-4-10 0-18 4-10 6-3 0 0Z" fill="#fff3b0"/></g></g><g class="tutun" transform="translate(${R(x)} ${R(y)})"><path d="M0-2q-7-8 0-16t0-16" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
function shamRasm(k,x,y,c,n,i){let t='';
if(k===1){const H=60;t=`<ellipse cx="${R(x)}" cy="${R(y)}" rx="9" ry="3.5" fill="#3b1030" opacity=".2"/><g transform="translate(${R(x)} ${R(y)})"><rect x="-5" y="${-H}" width="10" height="${H}" rx="3" fill="${c}"/><path d="M-5 ${-H*.2}l10-7M-5 ${-H*.45}l10-7M-5 ${-H*.7}l10-7" stroke="#fff" stroke-width="3.6"/><path d="M-5-58V-2" stroke="#3b1030" stroke-opacity=".18" stroke-width="1.5"/><path d="M0 ${-H}v-6" stroke="#3b2430" stroke-width="2.4"/></g>${olov(x,y-H-6)}`}
if(k===2)t=`<ellipse cx="${R(x)}" cy="${R(y)}" rx="12" ry="4" fill="#3b1030" opacity=".2"/><path d="M${R(x)} ${R(y)}v-22" stroke="#fff" stroke-width="5"/><text x="${R(x)}" y="${R(y-20)}" font-family="Pacifico,cursive" font-size="66" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${n}</text>${olov(x+1,y-82)}`;
if(k===3){let u='';for(let k=0;k<22;k++){const a=k/22*Math.PI*2+k%3*.1,L=22+k*17%26;u+=`<path d="M${R(Math.cos(a)*9)} ${R(Math.sin(a)*9)}L${R(Math.cos(a)*L)} ${R(Math.sin(a)*L)}" stroke="${k%2?'#ffc531':'#ff8a3c'}" stroke-width="2.6" stroke-linecap="round"/>${k%2?`<circle cx="${R(Math.cos(a)*(L+7))}" cy="${R(Math.sin(a)*(L+7))}" r="2.6" fill="#ffc531"/>`:''}`}
t=`<ellipse cx="${R(x)}" cy="${R(y)}" rx="9" ry="3.5" fill="#3b1030" opacity=".2"/><rect x="${R(x-5.5)}" y="${R(y-84)}" width="11" height="84" rx="3" fill="${c}"/><path d="M${R(x-5.5)} ${R(y-20)}h11M${R(x-5.5)} ${R(y-60)}h11" stroke="#fff" stroke-width="4"/><g class="olov uch" transform="translate(${R(x)} ${R(y-96)})"><circle r="60" fill="url(#nur)"/><g class="lip">${u}<circle r="9" fill="#fffbe0"/></g></g><g class="tutun" transform="translate(${R(x)} ${R(y-88)})"><path d="M0-2q-7-8 0-16t0-16" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g>`}
return`<g class="sh" data-s="${i}">${t}</g>`}
// eski (1-kod) tortlarning shamlari
function shamlar(T,g){const o=[],rang=i=>T.sr?RANG[T.sr-1][0]:['#f0527c','#4f8fe0','#ffc531','#6fb86b','#9a66cc'][i%5];
if(T.sk===1){const N=T.sv;for(let i=0;i<N;i++){const r=N===1?0:N<4?.34:.52,a=(i+.5)/N*Math.PI*2+(N===2?Math.PI/2:0),y=g.ty+g.ry*r*Math.cos(a);o.push([y,shamRasm(1,300+g.rx*r*Math.sin(a),y,rang(i),0,i)])}}
if(T.sk===2)[...String(T.sv)].forEach((c,i,D)=>o.push([g.ty+4,shamRasm(2,300+(i-(D.length-1)/2)*50,g.ty+4,rang(i),c,i)]));
if(T.sk===3)o.push([g.ty,shamRasm(3,300,g.ty,T.sr?rang(0):'#eec663',0,0)]);return o}
const shamBor=T=>T.sk>0||T.it.some(i=>i.t>=SHT);
const tepaY=T=>{const g=qavatlar(T)[T.n-1];return Math.min(g.ty-Math.max(g.ry+46,[0,104,118,160][T.sk]),...T.it.map(i=>joyi(qavatlar(T)[i.q],i).y-[64,104,118,160][turi(i.t)]))};
// kesib olingan bo'lak, likopda
function bolak(T){const q=T.q[T.n-1],cc=q.s===8?qavatRang(T.b)[0]:RANG[q.c][0],t=q.to?RANG[q.to-1][0]:q.o?RANG[q.o-1][0]:cc,h=78,b=T.it.find(i=>i.y&&i.q===T.n-1&&i.t<SHT),hk=HOSH[q.h][0],k=b?BEZ[b.t][0]:hk.length===3?hk:'gil';
return`<g class="bolak"><ellipse cx="462" cy="660" rx="106" ry="23" fill="#3b1030" opacity=".18"/><ellipse cx="462" cy="653" rx="104" ry="22" fill="#fff"/><ellipse cx="462" cy="651" rx="78" ry="14" fill="none" stroke="#2340b8" stroke-width="3"/><g transform="translate(462 574)">${ichki(-72,4,54,22,h-14,T.b,q.s===8?'#fff1e2':t,.03)}<path d="M54 22L74-10V${h-46}L54 ${h+8}Z" fill="${cc}"/><path d="M54 22L74-10V${h-46}L54 ${h+8}Z" fill="#3b1030" opacity=".16"/><path d="M-72 4L74-10 54 22Z" fill="${t}"/><path d="M-72 4L74-10 54 22Z" fill="#fff" opacity=".25"/><use href="#b-${k}" transform="translate(36 8)"/></g></g>`}
if(typeof module!=='undefined')module.exports={xomTort,kodla2,bitlar,kodla,och,yangiTort,topJoy,RANG,BEZ,ENGKOP};
