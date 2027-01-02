// Joylar: manzarasi (360x220), sumkasi, bo'lishi mumkin bo'lgan voqealar.
const gul=(x,y,c)=>C(x,y-2.500,2,c)+C(x-2.500,y,2,c)+C(x+2.500,y,2,c)+C(x,y+2.500,2,c)+C(x,y,1.500,'#ffe28a');
const MANZARA={
maktab:R(0,0,360,220,0,'#ffe1a8')+R(0,160,360,60,0,'#c98442')+L('M0 176h360M0 196h360','#b06f32',2)+R(0,155,360,7,0,'#f7f0df')
 +R(112,22,176,98,6,'#b96a33')+R(119,29,162,84,3,'#1f6b55')+P('M119 29h60L140 113h-21z','#ffffff12')+`<text x="200" y="66" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="600" font-size="22" fill="#f4fff9">7 × 8 = ?</text>`+L('M140 90q10-9 20 0t20 0 20 0 20 0 20 0','#f4fff9aa',2.500)+R(120,119,160,6,2,'#8a4a1f')+R(206,115,16,4,1,W)
 +R(308,18,60,92,5,W)+R(313,23,50,82,2,'#8fd8f5')+C(350,42,11,'#ffd257')+P('M313 85q20-18 50 0v20h-50z','#62c677')+L('M338 23v82','#fff',4)
 +R(228,150,112,10,4,'#eaa243')+R(228,157,112,5,1,'#b96a1f')+L('M240 162v50M328 162v50','#5b6a86',6)+R(250,138,34,12,2,'#e8383f')+R(254,128,30,10,2,'#3f86f5')+C(310,142,8,'#e8383f')+L('M310 134q0-5 4-6','#55b04a',3),
sayohat:R(0,0,360,220,0,'url(#sgk)')+C(60,44,18,'#ffe9a8')+P('M0 148h360v72H0z','#e8c48c')+P('M0 168h360v52H0z','#d9ab69')
 +[[104,0],[190,1],[276,0]].map(([x,o])=>{const g=o?8:0;return R(x-38,60-g,76,90+g,1,'#d9a35c')+R(x-34,64-g,68,86+g,1,'#1f8fb5')+P(`M${x-22} 150v-46q0-20 22-30 22 10 22 30v46z`,'#f0cf97')+P(`M${x-16} 150v-42q0-16 16-25 16 9 16 25v42z`,'#0c5a80')+P(`M${x-28} ${72-g}l4-4 4 4-4 4zM${x+20} ${72-g}l4-4 4 4-4 4z`,'#ffd257')+R(x-50,46,11,104,2,'#e5b873')+R(x+39,46,11,104,2,'#c8924c')+[x-50,x+39].map(a=>R(a,58,11,5,0,'#1f8fb5')+R(a,82,11,5,0,'#2bb3c0')+R(a,106,11,5,0,'#1f8fb5')+R(a-1.500,42,14,6,1,'#1f8fb5')).join('')}).join('')
 +P('M236 46q0-20 14-26 14 6 14 26z','#2bb3c0')+P('M250 20q14 6 14 26h-8q2-18-6-26z','#1f8fb5')+L('M250 20v-7','#ffd257',2)+L('M0 182h360M0 200h360','#c8924c',1.500),
toy:R(0,0,360,220,0,'#7a1f4b')+P('M0 0h360v40Q270 92 180 40 90 92 0 40z','#93305f')+P('M0 0h360v22Q270 66 180 22 90 66 0 22z','#b8437a')+R(0,166,360,54,0,'#5a1238')+E(190,196,140,18,'#8a2a58')
 +L('M120 168V92q0-56 70-56t70 56v76','#ffd257',7)+Array.from({length:17},(_,i)=>{const a=Math.PI*(1-i/16),x=190+70*Math.cos(a),y=92-56*Math.sin(a);return C(x,y,8+i%3*1.500,['#fff','#ff9db5','#ffd9e4'][i%3])+C(x-2,y-2,2.500,Y)}).join('')+[[120,118],[120,142],[260,118],[260,142]].map(([x,y])=>C(x,y,8,'#ff9db5')+C(x+6,y+5,5,'#55b04a')).join('')
 +P('M160 168q2-44 12-52 8-5 16 0 10 8 12 52z',W)+C(180,102,10,'#f0c29c')+P('M168 104q-2-18 12-18t12 18l6 44q-4 2-8 0l-3-44q-7-8-14 0l-3 44q-4 2-8 0z','#ffffffcc')+R(203,112,22,56,8,'#1c2238')+C(214,101,10,'#e8b48c')+P('M203 100q0-13 11-13t11 13q-10-6-22 0z','#1c2238')+P('M209 112h10l-5 14z',W)+P('M214 114l-4-2v5zM214 114l4-2v5z','#e8383f')
 +[28,62,300,334].map((x,i)=>L(`M${x} 0v${46+i%2*18}`,'#ffd25799',1)+C(x,50+i%2*18,7,'#ffe9a8')+C(x,50+i%2*18,13,'#ffe9a844')).join('')+P('M282 176h74l-6 44h-62z',W)+E(319,176,38,8,'#fff6e8')+R(308,142,22,28,3,'#ffd9e4')+R(302,156,34,16,3,W)+C(319,139,4,'#e8383f'),
hovuz:R(0,0,360,220,0,'#8fdcf7')+C(312,40,22,'#ffd257')+C(312,40,31,'#ffd25744')+P('M0 92q60-30 130-12t230-6v40H0z','#55b04a')+R(0,104,360,14,0,'#fff3d9')+R(0,116,360,104,0,'#22b2d4')+P('M0 116h360v8H0z','#0f8fb3')+[140,164,190].map((y,j)=>L(`M${-10+j*14} ${y}`+'q12-7 24 0t24 0'.repeat(8),'#8fe6f7',2.500)).join('')
 +L('M196 104V36M222 104V36','#aab4c6',5)+R(188,32,58,8,3,'#e8383f')+L('M196 54h26M196 70h26M196 86h26','#aab4c6',3)+P('M246 38q46 6 54 46 4 30 26 42h-20q-16-14-20-40-6-30-40-34z','#ffb52e')+P('M246 38q46 6 54 46 4 30 26 42h-8q-16-14-20-42-8-34-52-38z','#ffd98a')
 +E(168,160,26,11,'#e33d80')+E(168,157,14,5,'#22b2d4')+P('M144 156q4-6 10-7l3 5-8 7zM182 149q8 2 10 8l-6 4-7-7z',W)+L('M138 106V44','#8a4a1f',4)+P('M100 54q6-28 38-28t38 28q-38-12-76 0z','#f2604a')+P('M124 49q2-20 14-23 12 3 14 23-14-3-28 0z',W),
buvi:R(0,0,360,220,0,'url(#sgo)')+C(64,52,17,'#fff1c4')+P('M0 128q80-44 170-14t190-10v60H0z','#7cc46a')+P('M0 152q120-18 360-2v70H0z','#55a84a')+R(150,82,150,82,2,'#fff0d6')+R(150,150,150,14,0,'#c98442')+P('M138 84l28-34h118l28 34z','#c2452f')+P('M138 84l28-34h20l-24 34z','#e0664c')+L('M160 74h134M168 64h118','#a8351f',1.500)
 +R(206,106,34,58,2,'#2b7d8c')+R(211,112,10,46,1,'#1d5c68')+R(225,112,10,46,1,'#1d5c68')+[166,254].map(x=>R(x,104,30,28,2,'#2b7d8c')+R(x+4,108,22,20,1,'#ffe28a')+L(`M${x+15} 108v20`,'#2b7d8c',3)).join('')
 +R(324,104,10,62,3,'#8a4a1f')+C(330,84,30,'#3f9a45')+C(312,98,18,'#55b04a')+C(346,100,18,'#348a3c')+[[318,78],[338,70],[346,94],[322,100],[310,94]].map(([x,y])=>C(x,y,4.500,'#e8383f')).join('')+R(128,172,74,7,2,'#b96a33')+L('M134 179v24M196 179v24','#8a4a1f',5)+R(132,160,66,12,4,'#e33d80')+L('M140 166h50','#ffd257',3,'stroke-dasharray="4 5"')+[230,250,270,290].map((x,i)=>gul(x,186+i%2*9,['#ff6ba3','#fff','#ffb52e','#ff6ba3'][i])).join(''),
piknik:R(0,0,360,220,0,'#a5e0f5')+P('M0 118L70 46l46 52 52-66 74 76 44-36 74 50v40H0z','#8fa9d6')+P('M70 46l20 23-12 6-10-6-14 2zM168 32l24 25-16 6-10-8-14 2z',W)+P('M0 124q90-40 190-12t170-8v60H0z','#8ace68')+P('M0 152q150-26 360 0v68H0z','#62b64f')
 +R(296,92,13,78,4,'#8a4a1f')+C(302,66,38,'#3f9a45')+C(274,84,22,'#55b04a')+C(332,86,24,'#348a3c')+E(296,60,16,10,Y)+P('M140 178l96-10 44 26-112 14z','#e8383f')+P('M164 175.500l24-2.500 14 33-22 2.700zM212 170.500l24-2.500 44 26-22 2.700z','#ffffffdd')+P('M196 172q0-16 18-16t18 16l-3 14h-30z','#c98442')+L('M200 168q14-30 28 0','#8a4a1f',3)+[100,120,320,344].map((x,i)=>gul(x,190+i%2*12,['#fff','#ff6ba3','#ffb52e','#fff'][i])).join('')+C(52,34,9,W)+C(64,30,12,W)+C(78,35,9,W)+R(48,34,36,9,4.500,W),
};
const TUS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="sgk" x2="0" y2="1"><stop stop-color="#5fc3ea"/><stop offset="1" stop-color="#ffe3b8"/></linearGradient><linearGradient id="sgo" x2="0" y2="1"><stop stop-color="#ffb27a"/><stop offset=".7" stop-color="#ffe3b0"/></linearGradient></svg>`;
const manzara=k=>`<svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${MANZARA[k]}</svg>`;
// qiz: kayfiyat 0 o'ylayapti, 1 xursand, 2 hayron
const qiz=m=>`<svg viewBox="0 0 120 150" aria-hidden="true">${P('M33 52q-16 30-10 62 3 9 11 5-4-30 7-55zM87 52q16 30 10 62-3 9-11 5 4-30-7-55z','#3b2117')+C(28,112,6,'#e8383f')+C(92,112,6,'#e8383f')+P('M14 150q2-40 32-44h28q30 4 32 44z','#ffc93d')+P('M74 106q30 4 32 44H88q0-30-14-44z','#e5a92d')+P('M50 92h20v14q-10 12-20 0z','#dda27c')+P('M46 106q14 14 28 0l5 1.500q-19 20-38 0z',W)+E(60,62,29,33,'#f5c6a0')+P('M29 62Q26 22 60 22t31 40q-4-20-20-27-14 14-42 27z','#4a2a1d')+P('M71 35q16 7 20 27 1-16-5-27-6-7-12-9z','#331a10')+C(31,66,5,'#f5c6a0')+C(89,66,5,'#f5c6a0')+C(31,73,2,'#ffc93d')+C(89,73,2,'#ffc93d')
 +(m==1?L('M44 63q5-7 10 0M66 63q5-7 10 0','#2b1a10',3)+P('M49 75q11 4 22 0-2 13-11 13T49 75z','#a8243f')+P('M51 76q9 2.500 18 0l-1 3.500H52z',W):E(49,62+(m?0:-1),3.600,4.800,'#2b1a10')+E(71,62+(m?0:-1),3.600,4.800,'#2b1a10')+C(50+(m?0:1),60,1.400,W)+C(72+(m?0:1),60,1.400,W)+(m?E(60,80,4,4.600,'#a8243f'):L('M54 80q6 2 11-1','#a8243f',2.600)))+L('M43 51q5-4 10-1M67 50q5-3 10 1','#4a2a1d',2.400)+E(41,73,5,3.200,'#ff8f8f77')+E(79,73,5,3.200,'#ff8f8f77')}</svg>`;
// voqea: [eslatmadagi so'z, yo'lda bo'lgani, yaraydigan narsalar, topilganda]
const JOY=[
{k:'maktab',n:'Maktabga',tur:'ryukzak',kulgi:'qozon dazmol gantel shippak kaktus budilnik',v:[
['1-dars matematika','Ustoz: “Misollarni yozib olamiz!” Nimaga yozasan?','daftar','Hamma misol yozib olindi.'],
['Diktant bo‘ladi','Diktant boshlandi! Ruchka kerak.','penal','Ruchka topildi, diktant “5” ga!'],
['Rasm darsi bor','Rasm darsida bahorni chizamiz. Nima bilan?','boyoq','Juda yorqin bahor chiqdi!'],
['Jismoniy tarbiya bor','Hamma yugurgani chiqdi. Oyog‘ingga nima kiyasan?','krossovka','Birinchi bo‘lib yetib kelding!'],
['O‘qish darsida ertak','Ustoz: “Ertakni ochamiz!” Nimani ochasan?','kitob','Ertak ham zo‘r ekan.'],
['Tushlik o‘zingdan','Katta tanaffus. Qorning ochdi!','tushlik olma non','Mazali! Kuch kirdi.'],
['Kechga yomg‘ir yog‘adi','Darsdan chiqsang, yomg‘ir quyyapti!','soyabon','Bir tomchi ham tegmadi.'],
['Maktabda suv sotilmaydi','Yugurib kelib, juda chanqading.','suv','Oh, yaxshi bo‘ldi!'],
['Chizma chizamiz','Ustoz: “To‘g‘ri chiziq chizing!”','chizgich','Chizig‘ing tep-tekis.']]},
{k:'sayohat',n:'Sayohatga',tur:'chamadon',kulgi:'qozon dazmol kaktus gantel ayiqcha',v:[
['Poyezd soat 8 da','Poyezd keldi. “Chiptangizni ko‘rsating!”','chipta','Marhamat, joyingiz deraza yonida!'],
['Mehmonxona hujjat so‘raydi','Mehmonxonaga keldik. Hujjating bormi?','pasport','Xona kalitini olding!'],
['Registonda suratga tushamiz','Registon juda chiroyli! Suratga olamiz.','foto telefon','Ajoyib surat chiqdi!'],
['Yo‘lda telefon o‘tirib qoladi','Telefoningda 1 foiz qoldi!','zaryad','Telefon yana to‘ldi.'],
['Ertalab tish yuvamiz','Tong otdi. Avval tishni yuvamiz!','tish','Tishlaring yaltirab ketdi.'],
['Kechqurun salqin','Kech bo‘ldi, shamol esdi. Sovqotding!','sviter','Iliqqina bo‘ldi.'],
['Kunduzi quyosh kuydiradi','Quyosh tikkada. Boshing qizib ketdi!','shlyapa kozoynak krem','Endi issiq qo‘rqinchli emas.'],
['Poyezdda uxlaymiz','Yo‘l uzoq, uxlagani bo‘yning og‘riyapti.','yostiqcha','Yumshoqqina, uxlab qolding.'],
['Mehmonxonada tunaymiz','Uxlash vaqti keldi. Nima kiyasan?','pijama','Xayrli tun!']]},
{k:'toy',n:'To‘yga',tur:'sumkacha',kulgi:'gantel top kaktus chizgich qozon',v:[
['Kelinni tabriklaymiz','Kelin-kuyovni tabriklash navbati keldi!','sovga','Kelin juda xursand bo‘ldi!'],
['Yo‘lda shamol bor','Shamol sochingni to‘zitib yubordi.','taroq','Soching yana joyida.'],
['Kelin salomda yig‘laymiz','Kelin salom boshlandi, ko‘zing yoshlandi.','salfetka','Ko‘z yoshingni artib olding.'],
['Oshdan keyin lab quriydi','Osh yeding, labing quruqshab qoldi.','lab','Labing yana yaltirayapti.'],
['Birga suratga tushamiz','Dugonalar yig‘ildi. Suratga tushamiz!','telefon foto','Eng zo‘r surat shu bo‘ldi!'],
['Raqs ko‘p bo‘ladi','Poshnali tuflida oyog‘ing og‘ridi.','tufli plastir','Endi yana raqsga!'],
['Ko‘zga kiprik tushadi','Ko‘zingga nimadir tushdi. Qarab ko‘r!','oyna telefon','Kiprik ekan, olib tashlading.'],
['Xushbo‘y yuramiz','Dugonang yoningga o‘tirdi. Xushbo‘y bo‘lging keldi.','atir','Dugonang hidini so‘radi!']]},
{k:'hovuz',n:'Hovuzga',tur:'tot',kulgi:'sviter dazmol qozon budilnik daftar',v:[
['Suvga tushamiz','Hamma suvda! Nima kiyib tushasan?','chomilish','Shaloplatib sakrading!'],
['Suv tagiga sho‘ng‘iymiz','Suv tagida ko‘zing achishyapti.','suzish','Suv tagi ko‘rinib turibdi!'],
['Suvdan keyin sovqotamiz','Suvdan chiqding, titrayapsan.','sochiq','Quruq va iliq bo‘lding.'],
['Peshinda quyosh kuydiradi','Quyosh yelkangni kuydiryapti!','krem','Endi kuymaysan.'],
['Hovuz yoni sirpanchiq','Yer issiq va sirpanchiq. Oyog‘ingga nima kiyasan?','shippak','Endi yiqilmaysan.'],
['Kun juda issiq','Issiqda chanqab ketding.','suv','Muzdek suv, maza!'],
['Suvda o‘ynaymiz','Bolalar suvda o‘ynagani chaqirdi. Nimani otasan?','top','Gol! Hamma kuldi.'],
['Ko‘zga quyosh tushadi','Quyosh ko‘zingni qamashtiryapti.','kozoynak shlyapa','Ko‘zing dam oldi.']]},
{k:'buvi',n:'Buvimnikiga',tur:'yolsumka',kulgi:'gantel qozon chizgich suzish kaktus',v:[
['Ikki kecha tunaymiz','Uxlash vaqti bo‘ldi. Nima kiyasan?','pijama','Buvim ko‘rpani yopib qo‘ydi.'],
['Ertalab tish yuvamiz','Xo‘roz qichqirdi! Avval tishni yuvamiz.','tish','Top-toza!'],
['Buvimni xursand qilamiz','Buvim eshikda kutib oldi. Unga nima berasan?','sovga romol','Buvim seni quchoqlab oldi!'],
['Kechasi chiroq o‘chadi','Chiroq o‘chdi, hovli qop-qorong‘i.','fonar telefon','Yorug‘ bo‘ldi, qo‘rqma.'],
['Uxlashdan oldin ertak','Ukang: “Menga ertak o‘qib ber!”','kitob','Ukang uxlab qoldi.'],
['Tongda salqin','Tongda sigir sog‘gani chiqding. Sovuq!','sviter','Iliqqina bo‘lding.'],
['Ukam ko‘p yiqiladi','Ukang yugurib tizzasini shilib oldi.','plastir','Ukang yana yuguryapti!'],
['Ukam ayiqsiz uxlamaydi','Ukang yig‘layapti: “O‘yinchog‘im qani?”','ayiqcha','Ukang ayiqchani quchoqladi.']]},
{k:'piknik',n:'Piknikka',tur:'savat',kulgi:'dazmol pijama budilnik gantel daftar',v:[
['Maysada o‘tiramiz','Joy topdik! Ovqatni nimaga qo‘yamiz?','dasturxon','Dasturxon yozildi.'],
['Non sendan','Kabob tayyor! Lekin nimadir yetishmayapti.','non','Issiq kabob, yumshoq non!'],
['Choy ichamiz','Ovqatdan keyin choy ichging keldi.','termos','Issiqqina choy!'],
['Meva olib boramiz','Shirin bir narsa yeging keldi.','uzum olma','Hammaga yetdi.'],
['Ovqatdan keyin o‘yin','Bolalar o‘ynaymiz deyapti. Nimani olasan?','top','O‘yin juda qizidi!'],
['Qo‘l moy bo‘ladi','Qo‘ling moy bo‘ldi. Nima bilan artasan?','salfetka','Qo‘ling toza.'],
['Quyosh tikkada bo‘ladi','Boshing qizib ketdi!','shlyapa','Soyali bo‘ldi.'],
['Toshlar o‘tkir','Oyog‘ingni tosh shilib ketdi.','plastir','Hech narsa qilmaydi!']]}];
// sumka turlari: [eni, bo'yi, burchak, dasta]
const TUR={ryukzak:[7,5,'44px 44px 22px 22px',`M36 40V22Q36 4 60 4t24 18v18`,9],chamadon:[7,5,'18px',`M38 40V8h44v32`,8],sumkacha:[5,4,'16px 16px 46px 46px',`M6 40Q60-32 114 40`,5],tot:[6,5,'12px 12px 30px 30px',`M26 40Q28 2 60 2t34 38`,8],yolsumka:[7,5,'34px',`M30 40Q32 8 60 8t30 32`,10],savat:[7,5,'12px 12px 36px 36px',`M10 40Q12 2 60 2t50 38`,11]};
const RANG=[['#ff5b7f','#c9335a','#ffe3ea'],['#3f86f5','#245cc0','#dfeaff'],['#ffb52e','#d6860a','#fff0cc'],['#9a63ea','#6c38bb','#efe4ff'],['#f2604a','#b93a27','#ffe4db'],['#39425f','#1c2238','#e4e8f3']];
// o'z sumkasi uchun bo'limlar
const BOLIM=[['Kiyim','pijama sviter shlyapa kozoynak chomilish krossovka shippak tufli romol'],['Pardoz','oyna lab atir taroq marjon salfetka krem tish sochiq plastir'],['Maktab','daftar kitob penal chizgich boyoq quloqchin telefon zaryad foto'],['Yegulik','suv olma tushlik non termos uzum dasturxon'],['Yo‘lga','pasport chipta hamyon soyabon yostiqcha fonar sovga top suzish ayiqcha'],['Qiziq','qozon dazmol budilnik kaktus gantel']];
if(typeof module!='undefined')module.exports={JOY,BOLIM,TUR};
