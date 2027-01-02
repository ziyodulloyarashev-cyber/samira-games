// Otkritka: rasmlar, havola kodi va SVG chizish. Kartochka 360x480.
const W=360,H=480,R=n=>Math.round(n*10)/10,cheg=(n,a,b)=>Math.max(a,Math.min(b,n));
// qog'oz: nomi, rangi, naqsh rangi
const QOGOZ=[['Oq','#fffdf8','#e9dfd0'],['Krem','#fff0d2','#f3d9a4'],['Och pushti','#ffdbe1','#ffbdc9'],['Pushti','#ff9fb4','#ff83a0'],['Qizil','#e4432d','#cf3320'],['Apelsin','#ffb169','#ff9c45'],['Sariq','#ffd84f','#f9c624'],['Yashil','#b9dd97','#9fcd78'],['Archa','#1f6b4e','#185a41'],['Osmon','#b5def5','#94cbec'],['Ko‘k','#3c6fd1','#2f5eb9'],['Lavanda','#d6c7f5','#bfaaee'],['Binafsha','#7c56bf','#6b46ad'],['Kecha','#242650','#34376a'],['Jigarrang','#c99f72','#b88b5b'],['Kumush','#d9dfe8','#c2cbd8']];
const NAQSH=['Silliq','Nuqta','Yo‘l-yo‘l','Katak','Yurakcha','Daftar','Gulcha','Yulduzcha'];
const CHET=['Tekis','Yumaloq','To‘lqin','Zigzag'];
const SIYOH=[['#2a2433','Qora'],['#ffffff','Oq'],['#e4432d','Qizil'],['#a31545','Olcha'],['#ff7fa0','Pushti'],['#ff8a2b','Apelsin'],['#ffc22e','Sariq'],['#7cc04b','Och yashil'],['#1f7a50','Yashil'],['#2bb3b0','Firuza'],['#8fcdf2','Osmon'],['#2c64d2','Ko‘k'],['#23275e','To‘q ko‘k'],['#a98be6','Lavanda'],['#7440b8','Binafsha'],['#8a4b2a','Jigarrang']];
const QALAM=[['Flomaster',8],['Ruchka',3.5],['Yaltiroq',10]];
const SHRIFT=[['Qo‘lyozma','Yozuv0',46],['Yumaloq','Yozuv1',34],['Nafis','Yozuv2',36],['Pufak','Yozuv3',34]];
// lenta: nomi, rangi, naqsh rangi, turi
const LENTA=[['Pushti yo‘lli','#ff9fb4','#fff','y'],['Sariq nuqta','#ffc22e','#fff','n'],['Ko‘k katak','#8fcdf2','#3c6fd1','k'],['Qizil nuqta','#e4432d','#fff','n'],['Yashil yo‘lli','#9fcd78','#1f7a50','y'],['Yurakli','#fff3f0','#e4432d','h'],['Lavanda yulduz','#bfaaee','#fff','s'],['Atlas','#7440b8','#ffc22e','a'],['Kraft','#c99f72','#a97c4b','y'],['Tilla','#e2b13c','#fff0b8','s'],['Qora-oq','#2a2433','#fff','k'],['Gulli','#fffdf8','#ff7fa0','g']];
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/* ---------- rasmlar: markazi 0,0, taxminan -50..50 ---------- */
const p=(d,f,o='')=>`<path d="${d}" fill="${f}"${o}/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,el=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${t&&` transform="rotate(${t})"`}/>`,l=(d,s,w=3)=>`<path class="ln" d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,rc=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const Q='#2a2433',dav=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const YU='M0 42C-62 4-48-38-22-38-9-38-2-30 0-21 2-30 9-38 22-38 48-38 62 4 0 42Z';
const yurak=(a,b)=>p(YU,a)+p('M-33-14C-33-24-27-29-20-29','none',` stroke="${b}" stroke-width="6" stroke-linecap="round"`);
const shar=(a,b)=>l('M0 24Q-9 34 2 42T-2 52','#8a7f99',2.5)+p('M-6 28 0 18 6 28Z',b)+el(0,-13,28,33,a)+el(-10,-25,5,9,'#ffffffb0','28 -10 -25');
const yulduz=(k,i)=>Array.from({length:10},(_,n)=>{const r=n%2?i:k,a=n*Math.PI/5-Math.PI/2;return(n?'L':'M')+R(r*Math.cos(a))+' '+R(r*Math.sin(a))}).join('')+'Z';
const yuz=(y,k=11)=>c(-k,y,3.4,Q)+c(k,y,3.4,Q)+el(-k-8,y+8,5,3.4,'#ff8fa8')+el(k+8,y+8,5,3.4,'#ff8fa8');
const gulbarg=(n,a,b,rx,ry,y,f)=>dav(n,g=>el(0,y,rx,ry,g%2?b:a,`${g}`))+f;
const poya=l('M0 8Q-4 30 2 48','#3f9e5f',5)+p('M0 32Q20 12 30 20 22 38 0 36Z','#5cb878')+p('M-1 40Q-20 22-30 30-20 46 0 44Z','#3f9e5f');
const RASM=[
['Tort',p('M-38 4H38V40Q0 50-38 40Z','#ffe1a8')+p('M-38 20H38V27H-38Z','#e8657d')+p('M-38-2Q0-14 38-2V10Q32 20 26 10 19 24 12 11 5 22-2 11-9 24-16 11-23 20-29 10-34 16-38 8Z','#ff8fa8')+rc(-20,-28,7,24,2,'#8fcdf2')+rc(-3.500,-32,7,27,2,'#ffc22e')+rc(13,-28,7,24,2,'#a98be6')+[-16.5,0,16.5].map((x,i)=>p(`M${x} ${i===1?-50:-46}q7 8 0 14q-7-6 0-14Z`,'#ff8a2b')).join('')+rc(-46,41,92,7,3.5,'#8fcdf2')],
['Qizil shar',shar('#e4432d','#b02c1b')],['Sariq shar',shar('#ffc22e','#dd9c0c')],['Ko‘k shar',shar('#4a90e0','#2c64b8')],
['Sovg‘a',rc(-36,-6,72,50,5,'#7cc9e8')+rc(-42,-20,84,20,5,'#4aa9d2')+rc(-8,-20,16,64,0,'#e4432d')+p('M0-20C-34-22-36-50-20-50-8-50-1-34 0-20ZM0-20C34-22 36-50 20-50 8-50 1-34 0-20Z','#e4432d')+p('M-5-25C-22-26-26-42-19-42-12-42-7-33-5-25ZM5-25C22-26 26-42 19-42 12-42 7-33 5-25Z','#a82a19')],
['Qizil yurak',yurak('#e4432d','#ff9a88')],['Pushti yurak',yurak('#ff8fb0','#ffd3de')],['Binafsha yurak',yurak('#8a63c9','#c9b0f0')],
['Atirgul',poya+c(0,-16,25,'#d4304a')+p('M-25-16Q-12-2 2-8 20-16 24-26 30 8 0 10-24 8-25-16Z','#b41f3b')+p('M-14-22Q0-38 14-24 8-8-4-12-12-15-6-21 0-26 5-20','none',' stroke="#8c1330" stroke-width="3.500" stroke-linecap="round"')],
['Lola',poya+p('M-22-38Q-10-36-8-24 0-48 8-24 10-36 22-38 30 6 0 12-30 6-22-38Z','#ff5a4a')+p('M-8-24Q0-48 8-24 12 0 0 12-12 0-8-24Z','#ff8a6b')],
['Moychechak',gulbarg(10,'#ffffff','#eef1fb',8.5,18,-27,c(0,0,15,'#ffc22e')+c(-4,-4,4,'#ffdd7a'))],
['Pushti gul',gulbarg(6,'#ff8fb0','#ff9fbc',14,18,-25,c(0,0,13,'#fff1b8')+c(0,0,6,'#ffb52e'))],
['Ko‘k gul',gulbarg(5,'#6aa5ea','#6aa5ea',16,18,-24,c(0,0,12,'#fff')+c(0,0,7,'#ffc22e'))],
['Shoxcha',l('M-6 48Q6 10 2-44','#3f8a58',4)+[[-4,30,-52],[4,20,52],[0,8,-52],[5,-4,52],[1,-16,-52],[4,-27,50]].map(([x,y,g],i)=>`<path d="M${x} ${y}q-9-14 0-30q9 16 0 30Z" fill="${i%2?'#7cc07f':'#57a86c'}" transform="rotate(${g} ${x} ${y})"/>`).join('')+p('M2-28q-8-10 0-22q8 12 0 22Z','#7cc07f')],
['Kapalak',p('M0 0C-16-44-50-40-46-14-44 2-20 6 0 4ZM0 0C16-44 50-40 46-14 44 2 20 6 0 4Z','#ff9a3d')+p('M0 4C-30 4-40 24-26 36-12 42-2 20 0 10ZM0 4C30 4 40 24 26 36 12 42 2 20 0 10Z','#ffc22e')+c(-30,-17,7,'#fff1d6')+c(30,-17,7,'#fff1d6')+c(-20,22,5,'#e4432d')+c(20,22,5,'#e4432d')+rc(-4,-16,8,42,4,Q)+l('M-1-15Q-4-30-12-34M1-15Q4-30 12-34',Q,2.5)],
['Mushuk',p('M-34-10-32-46-10-30Q0-33 10-30L32-46 34-10Q42 38 0 40-42 38-34-10Z','#ffb169')+p('M-28-36-27-22-17-27ZM28-36 27-22 17-27Z','#ff8fa8')+p('M-5-31 0-16 5-31ZM-16-28-12-17-8-30ZM16-28 12-17 8-30Z','#e88b3a')+yuz(3,14)+p('M-4 9H4L0 14Z','#d4304a')+l('M0 14Q-3 21-9 18M0 14Q3 21 9 18',Q,2.5)+l('M-28 14-46 11M-28 20-45 24M28 14 46 11M28 20 45 24','#fff',2.5)],
['Ayiqcha',c(-26,-28,14,'#a8683c')+c(26,-28,14,'#a8683c')+c(-26,-28,7,'#e8b184')+c(26,-28,7,'#e8b184')+el(0,2,39,38,'#a8683c')+el(0,16,18,14,'#f0cba6')+yuz(-3,15)+el(0,10,6,4.5,Q)+l('M0 14V19M-7 20Q0 26 7 20',Q,2.5)],
['Quyoncha',el(-14,-30,10,23,'#f5eef5','-8 -14 -30')+el(14,-30,10,23,'#f5eef5','8 14 -30')+el(-14,-30,4.5,15,'#ffb3c6','-8 -14 -30')+el(14,-30,4.5,15,'#ffb3c6','8 14 -30')+el(0,18,32,29,'#f5eef5')+yuz(14,12)+el(0,21,4,3,'#ff7fa0')+l('M0 24V27M-6 28Q0 33 6 28',Q,2.3)],
['Jo‘ja',el(0,6,37,35,'#ffd33d')+p('M-5-28Q-10-42-2-46 0-36 3-44 9-40 5-28Z','#ffb52e')+yuz(-1,14)+p('M-8 6H8L0 16Z','#ff8a2b')+p('M-36 4Q-48 14-40 28-32 24-30 14ZM36 4Q48 14 40 28 32 24 30 14Z','#ffb52e')+l('M-12 40V47M12 40V47','#ff8a2b',4)],
['Quyosh',dav(10,g=>`<path d="M-7-30 0-50 7-30Z" fill="#ff9a2e" transform="rotate(${g})"/>`)+c(0,0,31,'#ffc92e')+yuz(-3,11)+l('M-8 9Q0 17 8 9',Q,3)],
['Oy',p('M14-44A44 44 0 1 0 42 20 36 36 0 0 1 14-44Z','#ffd75e')+p(yulduz(11,5),'#fff',' transform="translate(25 -14)"')+l('M-25 0q5 5 10 0M-4 12q5 5 10 0M-15 17q3 6 9 5',Q,2.5)],
['Yulduz',p(yulduz(48,23),'#ffc22e',' stroke="#ffc22e" stroke-width="7" stroke-linejoin="round" transform="scale(.9)"')+yuz(2,10)+l('M-6 11Q0 17 6 11',Q,2.6)],
['Bulut',p('M-28 26A19 19 0 0 1-32-10 24 24 0 0 1 12-22 20 20 0 0 1 38 2 13 13 0 0 1 34 26Z','#b9e0f7')+p('M-28 26A19 19 0 0 1-43 2Q-36 16-10 14 20 14 46 10 46 25 34 26Z','#94cbec')+yuz(0,12)+l('M-6 8Q0 13 6 8',Q,2.5)],
['Kamalak',[['#e4432d',44],['#ff9a2e',36],['#ffd33d',28],['#6fbf73',20],['#4a90e0',12]].map(([f,r])=>p(`M${-r} 20A${r} ${r} 0 0 1 ${r} 20Z`,f)).join('')+p('M-5 20A5 5 0 0 1 5 20Z','#fff')+p('M-52 30a10 10 0 0 1 8-18 12 12 0 0 1 21 2 9 9 0 0 1 2 16ZM52 30a10 10 0 0 0-8-18 12 12 0 0 0-21 2 9 9 0 0 0-2 16Z','#fff')],
['Bantik',p('M0 0C-14-28-46-34-46-20V18C-46 32-14 24 0 0ZM0 0C14-28 46-34 46-20V18C46 32 14 24 0 0Z','#ff6f93')+p('M-8 4-22 46-10 40-4 46 4 8ZM8 4 22 46 10 40 4 46-4 8Z','#e04d74')+p('M-10-2C-22-14-36-18-36-10V8C-36 14-20 10-10-2ZM10-2C22-14 36-18 36-10V8C36 14 20 10 10-2Z','#e04d74')+rc(-10,-11,20,22,8,'#ff9fb8')],
['Toj',p('M-44 30-48-22-24 0 0-38 24 0 48-22 44 30Z','#ffc22e')+rc(-45,24,90,14,5,'#e2981a')+c(-47,-24,6,'#e4432d')+c(0,-40,7,'#e4432d')+c(47,-24,6,'#e4432d')+c(0,12,8,'#4a90e0')+c(-25,14,5,'#ff8fb0')+c(25,14,5,'#ff8fb0')],
['Bayroqchalar',l('M-50-22Q0 14 50-22','#8a7f99',3)+[['#e4432d',-41,-18,20],['#ffc22e',-21,-6,9],['#4aa9d2',0,-3,0],['#7cc04b',21,-6,-9],['#a98be6',41,-18,-20]].map(([f,x,y,g])=>`<path d="M-9 0H9L0 24Z" fill="${f}" transform="translate(${x} ${y}) rotate(${g})"/>`).join('')],
['Keks',p('M-28 6H28L20 46H-20Z','#4aa9d2')+l('M-14 12-10 42M0 12V42M14 12 10 42','#8fcdf2',4)+p('M-34 8C-46-8-28-18-24-18-24-34-8-36 0-44 8-36 24-34 24-18 28-18 46-8 34 8Z','#ffb3c6')+p('M-26-14Q0-2 25-20 24-34 10-36-4-26-23-24Z','#ff8fb0')+c(0,-43,8,'#d4213d')],
['Muzqaymoq',p('M-22 4H22L0 50Z','#e5a75c')+l('M-13 9 6 36M13 9-6 36','#c07f38',2.5)+c(-13,-8,18,'#ffb3c6')+c(13,-8,18,'#fff1c9')+c(0,-27,18,'#a9e3d0')+c(4,-45,5.5,'#d4213d')],
['Konfet',p('M-22-8-48-22-42 0-48 22-22 8ZM22-8 48-22 42 0 48 22 22 8Z','#ff9a3d')+c(0,0,25,'#e4432d')+p('M-9-23Q6 0-9 23L4 25Q20 0 4-25Z','#fff')],
['Qulupnay',p('M0 46C-40 24-44-18-26-24-12-28 12-28 26-24 44-18 40 24 0 46Z','#e4332d')+p('M0-22-26-34-10-32 0-48 10-32 26-34Z','#3f9e5f')+[[-18,-8],[0,-10],[18,-8],[-20,8],[-8,4],[9,5],[21,8],[-10,20],[2,18],[12,21],[0,33]].map(([x,y])=>el(x,y,1.9,3,'#ffe08a')).join('')],
['Gilos',l('M-16 14Q-10-22 14-44M18 16Q20-16 14-44','#3f8a58',3.5)+p('M14-44Q-12-52-22-34 0-26 14-44Z','#5cb878')+c(-18,24,19,'#d4213d')+c(20,27,19,'#b31734')+c(-24,17,4.5,'#ff8d9a')+c(14,20,4.5,'#f0667a')],
['Anor',p('M-8-30-14-48-5-42 0-50 5-42 14-48 8-30Z','#c4302b')+el(0,8,38,37,'#d93a33')+p('M-20-4Q0-22 20-4 28 20 0 32-28 20-20-4Z','#fff0d8')+[[-10,0],[0,-5],[10,0],[-13,11],[-3,8],[7,9],[14,12],[-6,19],[4,20]].map(([x,y])=>el(x,y,4.3,5.3,'#b3122f')).join('')],
['Do‘ppi',p('M-43 6Q-36-32 0-36 36-32 43 6Q0 24-43 6Z','#23213b')+p('M-43 6Q0 24 43 6V27Q0 46-43 27Z','#343157')+l('M0-36Q-16-16-17 13M0-36Q16-16 17 13','#575384',2)+[[0,-8,.95],[-28,-6,.7],[27,-6,.7]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M1 15C-13 13-12-5 0-9 6-11 9-16 5-20 17-15 17 15 1 15Z" fill="#fff"/><circle cx="1.500" cy="5" r="3.500" fill="#e4432d"/></g>`).join('')+[-32,-16,0,16,32].map(x=>{const y=34-x*x*.0085;return`<path class="ln" d="M${x-6} ${R(y)}a6 7 0 0 1 12 0M${x} ${R(y-1)}v.1" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`}).join('')],
['Choynak',p('M-34-2Q-52-14-50-28L-43-30Q-42-16-26-14Z','#2c64d2')+l('M31-8Q54-14 48 10 44 22 28 24','#2c64d2',7)+p('M-33 6Q-30-24 0-24 30-24 33 6 34 36 14 40H-14Q-34 36-33 6Z','#2c64d2')+p('M-16-23Q0-36 16-23Z','#1f4ca8')+c(0,-35,5,'#ffc22e')+dav(6,g=>`<ellipse cx="0" cy="-2" rx="5" ry="9" fill="#fff" transform="translate(0 9) rotate(${g})"/>`)+c(0,9,5,'#ffc22e')],
['Archa',rc(-6,34,12,14,2,'#8a4b2a')+p('M0-46 20-16H10L30 12H18L38 38H-38L-18 12H-30L-10-16H-20Z','#2d8a5b')+p(yulduz(10,4.5),'#ffc22e',' transform="translate(0 -43)"')+[[-6,-14,'#ffc22e'],[8,2,'#e4432d'],[-10,10,'#8fcdf2'],[-20,30,'#e4432d'],[3,26,'#ffc22e'],[21,29,'#ff8fb0']].map(([x,y,f])=>c(x,y,4.5,f)).join('')],
['Qor parchasi',dav(6,g=>`<g transform="rotate(${g})">${l('M0 0V-45M0-30-10-40M0-30 10-40M0-17-8-25M0-17 8-25','#5fb2e6',5)}</g>`)+c(0,0,6,'#2c8fd0')],
['Qorbobo',c(0,24,25,'#f3f8ff')+c(0,-14,19,'#f3f8ff')+rc(-20,-32,40,6,3,Q)+rc(-13,-50,26,20,3,Q)+rc(-13,-37,26,6,0,'#e4432d')+yuz(-15,7)+p('M0-11 18-6 0-5Z','#ff8a2b')+p('M-18 1Q0 11 18 1L19 8Q12 12 8 12L10 27H2L0 13Q-12 13-19 8Z','#e4432d')+c(-4,22,2.5,Q)+c(-4,32,2.5,Q)],
['Xat',rc(-44,-28,88,58,6,'#fff3dc')+p('M-44-22-6 8Q0 12 6 8L44-22V-24Q44-28 38-28H-38Q-44-28-44-24Z','#ffdca0')+`<g transform="translate(0 6) scale(.3)">${p(YU,'#e4432d')}</g>`],
['Cho‘p konfet',rc(-3,8,6,42,3,'#e9dcc4')+c(0,-16,30,'#ff8fb0')+p('M0-16C2-30 22-28 20-12 18 8-14 10-22-8','none',' class="ln" stroke="#fff" stroke-width="7" stroke-linecap="round"')+p('M0-16C-2-6-12-8-12-18-11-34 10-42 22-34','none',' class="ln" stroke="#e4432d" stroke-width="6" stroke-linecap="round"')],
['Uchqun',p('M-10-40Q-6-10 24-4-6 2-10 32-14 2-44-4-14-10-10-40Z','#ffc22e')+p('M26 8Q28 24 44 28 28 32 26 48 24 32 8 28 24 24 26 8Z','#ff9a2e')+p('M28-46Q29-35 40-33 29-31 28-20 27-31 16-33 27-35 28-46Z','#ffdd7a')],
['Raketa',p('M-14 26-4 50Q0 40 4 50L14 26Z','#ff9a2e')+p('M-17 4-36 24-30 38-14 26ZM17 4 36 24 30 38 14 26Z','#e4432d')+p('M0-50Q26-24 17 28H-17Q-26-24 0-50Z','#eaf1fb')+p('M0-50Q13-37 17-22H-17Q-13-37 0-50Z','#e4432d')+c(0,-6,10,'#2c64d2')+c(0,-6,6,'#a6dcf7')],
['Gitara',`<g transform="rotate(38)">${rc(-4,-52,8,48,2,'#6b3a20')}${rc(-7,-58,14,13,3,'#3a2018')}${p('M0-12C20-12 16 4 15 8 26 16 24 42 0 42-24 42-26 16-15 8-16 4-20-12 0-12Z','#e8943c')}${c(0,8,7,'#3a2018')}${rc(-9,26,18,4,2,'#3a2018')}${l('M-1.500-48V28M1.500-48V28','#fff3dc',.9)}</g>`]
];

/* ---------- umumiy bo'laklar ---------- */
const CHETYOL=(()=>{const tishli=(n,m,f)=>{const a=(W-20)/n,b=(H-20)/m;let d='M10 10';for(let i=0;i<n;i++)d+=f(a,0);for(let i=0;i<m;i++)d+=f(0,b);for(let i=0;i<n;i++)d+=f(-a,0);for(let i=0;i<m;i++)d+=f(0,-b);return d+'Z'};
return[`M0 0H${W}V${H}H0Z`,`M30 0H${W-30}Q${W} 0 ${W} 30V${H-30}Q${W} ${H} ${W-30} ${H}H30Q0 ${H} 0 ${H-30}V30Q0 0 30 0Z`,tishli(17,23,(x,y)=>`a10 10 0 0 1 ${x} ${y}`),tishli(17,23,(x,y)=>`l${x/2+(y?10*Math.sign(y):0)} ${y/2-(x?10*Math.sign(x):0)}l${x/2-(y?10*Math.sign(y):0)} ${y/2+(x?10*Math.sign(x):0)}`)]})();
const lnaqsh=([,a,b,t],i)=>{const o={y:`<path d="M0 0H6V30H0Z" fill="${b}" opacity=".55"/>`,n:`<circle cx="6" cy="8" r="3" fill="${b}"/><circle cx="18" cy="22" r="3" fill="${b}"/>`,k:`<path d="M0 0H12V15H0ZM12 15H24V30H12Z" fill="${b}" opacity=".8"/>`,h:`<g transform="translate(12 15) scale(.2)"><path d="${YU}" fill="${b}"/></g>`,s:`<path d="${yulduz(6,2.6)}" fill="${b}" transform="translate(12 15)"/>`,a:`<path d="M0 15 12 2 24 15 12 28Z" fill="${b}"/><path d="M6 15 12 8 18 15 12 22Z" fill="#e4432d"/>`,g:`${dav(5,g=>`<circle cx="12" cy="10.500" r="3.600" fill="${b}" transform="rotate(${g} 12 15)"/>`)}<circle cx="12" cy="15" r="2.500" fill="#ffc22e"/>`}[t];
return`<pattern id="l${i}" width="24" height="30" patternUnits="userSpaceOnUse" y="-15"><rect width="24" height="30" fill="${a}"/>${o}</pattern>`};
const DEFS=`<style>.kes *{fill:currentColor;stroke:currentColor;stroke-width:10px;stroke-linejoin:round}.kes .ln{fill:none;stroke-width:13px}</style>`+RASM.map((r,i)=>`<g id="s${i}">${r[1]}</g><g id="o${i}" class="kes">${r[1]}</g>`).join('')+CHETYOL.map((d,i)=>`<clipPath id="ch${i}"><path d="${d}"/></clipPath>`).join('')+LENTA.map(lnaqsh).join('')+
`<pattern id="yal" width="17" height="19" patternUnits="userSpaceOnUse"><g fill="#fff"><circle cx="3" cy="4" r="1.500"/><circle cx="11" cy="2" r=".9"/><circle cx="8" cy="10" r="1.700"/><circle cx="15" cy="8" r="1.100"/><circle cx="2" cy="13" r="1"/><circle cx="13" cy="15" r="1.600"/><circle cx="6" cy="17" r=".9"/></g><g fill="#000" opacity=".22"><circle cx="7" cy="5" r="1.300"/><circle cx="12" cy="11" r="1.200"/><circle cx="4" cy="9" r="1"/><circle cx="9" cy="15" r="1.300"/></g></pattern>`;

/* ---------- holat ----------
T: q [[rang,naqsh],[rang,naqsh]] (usti, ichi), ch chet, ko konvert rangi, kim, it [...]
it: {k:0,s,t,x,y,r,z} rasm · {k:1,s,m,f,c,x,y,r,z} yozuv · {k:2,s,t,x,y,a,b} lenta · {k:3,s,w,c,x,y,d} chiziq. x,y 0..255 */
const yangiOtk=()=>({q:[[1,0],[1,0]],ch:0,ko:6,kim:'',it:[]});
const X=v=>v*W/255,Y=v=>v*H/255,vX=x=>cheg(Math.round(x*255/W),0,255),vY=y=>cheg(Math.round(y*255/H),0,255),KAT=z=>.32*Math.pow(1.075,z),vKAT=k=>cheg(Math.round(Math.log(k/.32)/Math.log(1.075)),0,31),BUR=r=>r*5.625;
const QADAM=8,yon=d=>[QADAM*Math.cos(d*Math.PI/16),QADAM*Math.sin(d*Math.PI/16)];

/* ---------- havola kodi, bitma-bit ---------- */
const QOSH='ЁёЎўҚқҒғҲҳ‘’ʻʼ«»“”—–…№',matnB=s=>{const o=[];for(const c of s){const k=c.codePointAt(0),i=QOSH.indexOf(c);if(k<128)o.push(k);else if(k>=0x410&&k<0x450)o.push(k-0x410+128);else if(i>=0)o.push(192+i);else o.push(27,k>>16,k>>8&255,k&255)}return o};
const Bmatn=b=>{let s='';for(let i=0;i<b.length;i++){const k=b[i];if(k===27){const c=b[i+1]<<16|b[i+2]<<8|b[i+3];i+=3;if(c<=0x10ffff&&!(c>=0xd800&&c<0xe000))s+=String.fromCodePoint(c)}else s+=k<128?String.fromCharCode(k):k<192?String.fromCharCode(k-128+0x410):QOSH[k-192]||''}return s};
function bitlar(T){let s='';const b=(v,n)=>{s+=v.toString(2).padStart(n,'0')},mt=(t,n)=>{const m=matnB(t);b(m.length,n);for(const x of m)b(x,8)};
for(const q of T.q){b(q[0],4);b(q[1],3)}b(T.ch,2);b(T.ko,4);mt(T.kim,7);b(T.it.length,8);
for(const i of T.it){b(i.k,2);b(i.s,1);b(i.x,8);b(i.y,8);if(i.k===0){b(i.t,6);b(i.r,6);b(i.z,5)}if(i.k===1){b(i.f,2);b(i.c,4);b(i.r,6);b(i.z,5);mt(i.m,9)}if(i.k===2){b(i.t,4);b(i.a,8);b(i.b,8)}
if(i.k===3){b(i.w,2);b(i.c,4);b(i.d.length,7);let o=null;for(const d of i.d){if(o===null)b(d,5);else{const f=(d-o+48)%32-16;if(Math.abs(f)<=3)b(f+3,3);else{b(7,3);b(d,5)}}o=d}}}return s}
// Telegram havolasi 512 belgidan oshmaydi: otk_ + 1 + 500
const ENGBIT=3000,kodla=T=>{const s=bitlar(T);let o='1';for(let i=0;i<s.length;i+=6)o+=A64[parseInt(s.substr(i,6).padEnd(6,'0'),2)];return o};
function och(s){try{if(s[0]!=='1')return null;let p=0;const B=[...s.slice(1)].map(c=>{const v=A64.indexOf(c);if(v<0)throw 0;return v.toString(2).padStart(6,'0')}).join(''),d=(n,m=1e9)=>{if(p+n>B.length)throw 0;const v=parseInt(B.substr(p,n),2);p+=n;if(v>m)throw 0;return v},mt=n=>{const m=[];for(let k=d(n);k--;)m.push(d(8));return Bmatn(m)};
const T=yangiOtk();T.q=[0,1].map(()=>[d(4),d(3)]);T.ch=d(2);T.ko=d(4);T.kim=mt(7).slice(0,18);
for(let n=d(8);n--;){const i={k:d(2),s:d(1),x:d(8),y:d(8)};if(i.k===0){i.t=d(6,RASM.length-1);i.r=d(6);i.z=d(5)}if(i.k===1){i.f=d(2);i.c=d(4);i.r=d(6);i.z=d(5);i.m=mt(9).slice(0,120)}if(i.k===2){i.t=d(4,LENTA.length-1);i.a=d(8);i.b=d(8)}
if(i.k===3){i.w=d(2,2);i.c=d(4);i.d=[];let o=null;for(let m=d(7);m--;){if(o===null)o=d(5);else{const f=d(3);o=f===7?d(5):(o+f-3+32)%32}i.d.push(o)}}T.it.push(i)}return T}catch(e){return null}}

/* ---------- chizish ---------- */
const E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let RID=0,olchov;const eni=(m,f)=>{olchov=olchov||document.createElement('canvas').getContext('2d');olchov.font=`${SHRIFT[f][2]}px ${SHRIFT[f][1]}`;return olchov.measureText(m).width};
const qatorlar=i=>i.m.split('\n');
// buyumning yarim eni va bo'yi (masshtabsiz)
const yarim=i=>i.k===1?[Math.max(...qatorlar(i).map(m=>eni(m,i.f)))/2+6,qatorlar(i).length*SHRIFT[i.f][2]*.58+4]:[52,52];
function nuqtalar(i){let x=X(i.x),y=Y(i.y);const o=[[x,y]];for(const d of i.d){const v=yon(d);x+=v[0];y+=v[1];o.push([x,y])}return o}
function silliq(P){if(P.length<3)return'M'+P.map(a=>R(a[0])+' '+R(a[1])).join('L');let d=`M${R(P[0][0])} ${R(P[0][1])}`;for(let i=1;i<P.length-1;i++)d+=`Q${R(P[i][0])} ${R(P[i][1])} ${R((P[i][0]+P[i+1][0])/2)} ${R((P[i][1]+P[i+1][1])/2)}`;const o=P[P.length-1];return d+`L${R(o[0])} ${R(o[1])}`}
function buyum(i,n,uchi){const tr=`translate(${R(X(i.x))} ${R(Y(i.y))})`;
if(i.k===0){const t=`rotate(${BUR(i.r)}) scale(${R(KAT(i.z)*100)/100})`;return`<g class="bu" data-i="${n}"><use href="#o${i.t}" color="#241a33" opacity=".2" transform="translate(${R(X(i.x)+1.5)} ${R(Y(i.y)+3.5)}) ${t}"/><g transform="${tr} ${t}"><use href="#o${i.t}" color="#fff"/><use href="#s${i.t}"/></g></g>`}
if(i.k===1){const[,f,h]=SHRIFT[i.f],Q=qatorlar(i),[a,b]=yarim(i);return`<g class="bu" data-i="${n}" transform="${tr} rotate(${BUR(i.r)}) scale(${R(KAT(i.z)*100)/100})"><rect x="${R(-a)}" y="${R(-b)}" width="${R(a*2)}" height="${R(b*2)}" fill="#000" fill-opacity="0"/><text text-anchor="middle" font-family="${f}" font-size="${h}" fill="${SIYOH[i.c][0]}">${Q.map((m,j)=>`<tspan x="0" y="${R((j-(Q.length-1)/2)*h*1.12+h*.3)}">${E(m)||' '}</tspan>`).join('')}</text></g>`}
if(i.k===2){const dx=X(i.a)-X(i.x),dy=Y(i.b)-Y(i.y),L=Math.max(14,Math.hypot(dx,dy)),g=R(Math.atan2(dy,dx)*180/Math.PI),d=`M0-15H${R(L)}l-5 5 5 5-5 5 5 5-5 5 5 5H0l5-5-5-5 5-5-5-5 5-5Z`;return`<g class="bu" data-i="${n}"><path d="${d}" fill="#241a33" opacity=".15" transform="translate(${R(X(i.x)+1)} ${R(Y(i.y)+2.5)}) rotate(${g})"/><path d="${d}" fill="url(#l${i.t})" transform="${tr} rotate(${g})"/></g>`}
const P=nuqtalar(i);if(uchi)P.push(uchi);const w=QALAM[i.w][1],d=P.length<2?`M${R(P[0][0])} ${R(P[0][1])}h.1`:silliq(P),o=`fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
return`<g class="ch" data-i="${n}"><path d="${d}" stroke="${SIYOH[i.c][0]}" ${o}/>${i.w===2?`<path d="${d}" stroke="url(#yal)" ${o}/>`:''}</g>`}
function qogoz(T,s){const[q,n]=T.q[s],[,a,b]=QOGOZ[q],id='n'+(++RID);const N=n&&{1:[30,30,`<circle cx="8" cy="8" r="4" fill="${b}"/><circle cx="23" cy="23" r="4" fill="${b}"/>`],2:[30,30,`<path d="M0 0H15V30H0Z" fill="${b}"/>`],3:[30,30,`<path d="M0 0H15V30H0Z" fill="${b}" opacity=".6"/><path d="M0 0H30V15H0Z" fill="${b}" opacity=".6"/>`],4:[44,44,`<g fill="${b}"><path d="${YU}" transform="translate(11 11) scale(.2)"/><path d="${YU}" transform="translate(33 33) scale(.2)"/></g>`],5:[30,30,`<path d="M0 29H30" stroke="${b}" stroke-width="2"/>`],6:[50,50,[[13,13],[38,38]].map(([x,y])=>dav(5,g=>`<circle cx="${x}" cy="${y-6}" r="4.600" fill="${b}" transform="rotate(${g} ${x} ${y})"/>`)+`<circle cx="${x}" cy="${y}" r="3" fill="${a}"/>`).join('')],7:[46,46,`<path d="${yulduz(8,3.6)}" fill="${b}" transform="translate(12 12) rotate(12)"/><path d="${yulduz(6,2.7)}" fill="${b}" transform="translate(35 34) rotate(-14)"/>`]}[n];
return`<rect width="${W}" height="${H}" fill="${a}"/>`+(N?`<pattern id="${id}" width="${N[0]}" height="${N[1]}" patternUnits="userSpaceOnUse">${N[2]}</pattern><rect width="${W}" height="${H}" fill="url(#${id})"/>`:'')}
function bet(T,s,o={}){return`<g clip-path="url(#ch${T.ch})">${qogoz(T,s)}${T.it.map((i,n)=>i.s===s?buyum(i,n,o.n===n?o.uchi:null):'').join('')}</g>`}
const betSvg=(T,s)=>`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${bet(T,s)}</svg>`;
