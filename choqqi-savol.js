/* Bilim cho‘qqisi savollari. Har qator: savol|to‘g‘ri javob|xato|xato|izoh (izoh shart emas).
   Bo‘lim nomi = fan harfi + sinf: o = ona tili, n = tabiat, v = Vatanim (1-4-sinf), g = geografiya, t = tarix (5-11-sinf) */
const SAVOL=Object.fromEntries(`o1
“Olma” so‘zi qaysi harfdan boshlanadi?|O|A|L
“Kitob” so‘zi qaysi harf bilan tugaydi?|B|K|T
Qaysi biri unli harf?|A|B|M
Qaysi biri undosh harf?|T|O|I
“Ona” so‘zida nechta harf bor?|3|2|4
“Lola” so‘zida nechta bo‘g‘in bor?|2|1|3
Gapning oxiriga nima qo‘yamiz?|Nuqta|Vergul|Chiziqcha
Odamning ismi qanday harf bilan boshlanadi?|Bosh harf|Kichik harf|Raqam
“Katta” so‘zining teskarisi qaysi?|Kichik|Baland|Uzun
“Oq” so‘zining teskarisi qaysi?|Qora|Sariq|Yashil
Qaysi so‘z to‘g‘ri yozilgan?|Maktab|Maktap|Moktab
Qaysi so‘z hayvonni bildiradi?|Mushuk|Daftar|Non
#o2
“Daftar” so‘zida nechta bo‘g‘in bor?|2|3|1
Qaysi so‘z “kim?” savoliga javob bo‘ladi?|O‘qituvchi|Qalam|Daraxt
Qaysi so‘z “nima?” savoliga javob bo‘ladi?|Kitob|Singlim|Shifokor
Qaysi so‘z “qanday?” savoliga javob bo‘ladi?|Shirin|Yugurdi|Olma
Qaysi so‘z ish-harakatni bildiradi?|Yozdi|Chiroyli|Stol
So‘roq gap oxiriga nima qo‘yiladi?|So‘roq belgisi|Nuqta|Vergul
“Issiq” so‘zining teskarisi qaysi?|Sovuq|Iliq|Quruq
Qaysi so‘z bosh harf bilan yoziladi?|Toshkent|Shahar|Ko‘cha
Qaysi so‘z to‘g‘ri yozilgan?|Kitob|Kitop|Kitab
“Gullar” so‘zi nimani bildiradi?|Ko‘p gulni|Bitta gulni|Gul rangini
Qaysi so‘zda tutuq belgisi bor?|San’at|Bola|Gilam
Alifboda “A” harfidan keyin qaysi harf keladi?|B|D|E
#o3
Shaxs yoki narsa nomini bildirgan so‘z nima deyiladi?|Ot|Sifat|Fe’l
Belgini bildirgan so‘z nima deyiladi?|Sifat|Ot|Fe’l
Ish-harakatni bildirgan so‘z nima deyiladi?|Fe’l|Ot|Son
“Beshta” so‘zi qaysi so‘z turkumi?|Son|Ot|Sifat
“Gulzor” so‘zining o‘zagi qaysi?|Gul|Zor|Gulz
Qaysi so‘z “chiroyli” so‘ziga ma’nodosh?|Go‘zal|Xunuk|Katta
Qaysi so‘z “do‘st” so‘ziga zid ma’noli?|Dushman|O‘rtoq|Qo‘shni
Undov gap oxiriga nima qo‘yiladi?|Undov belgisi|Vergul|Ikki nuqta
“Paxtakor” so‘zidagi qo‘shimcha qaysi?|-kor|-ta|pax-
“Maktabimiz” so‘zi nechta bo‘g‘indan iborat?|4|3|5
“Bola kitob o‘qidi”. Bu gapning egasi qaysi?|Bola|Kitob|O‘qidi
“Qushlar uchdi”. Bu gapning kesimi qaysi?|Uchdi|Qushlar|Kesimi yo‘q
#o4
O‘zbek tilida nechta kelishik bor?|6|5|7
“Kitobni” so‘zi qaysi kelishikda?|Tushum|Bosh|Chiqish
“Maktabga” so‘zi qaysi kelishikda?|Jo‘nalish|Tushum|Qaratqich
“Uydan” so‘zi qaysi kelishikda?|Chiqish|Jo‘nalish|Bosh
“Men, sen, u” qanday so‘zlar?|Olmosh|Sifat|Son
“Yozdim” fe’li qaysi zamonda?|O‘tgan|Hozirgi|Kelasi
“Boraman” so‘zi qaysi shaxsda?|I shaxs|II shaxs|III shaxs
Gapning bosh bo‘laklari qaysilar?|Ega va kesim|Ot va sifat|Son va fe’l
“Beshinchi” qanday son?|Tartib son|Sanoq son|Son emas
Qaysi so‘z to‘g‘ri yozilgan?|Mas’ul|Masul|Ma’sul
“Olma, uzum, anor” orasiga nima qo‘yilgan?|Vergul|Nuqta|Tire
“Tez” so‘ziga zid ma’noli so‘z qaysi?|Sekin|Ildam|Chaqqon
#o5
Nutq tovushlarini tilshunoslikning qaysi bo‘limi o‘rganadi?|Fonetika|Sintaksis|Leksika
O‘zbek tilida nechta unli harf bor?|6|5|10|Ular: a, e, i, o, u, o‘.
Shakli bir xil, ma’nosi boshqa so‘zlar nima deyiladi?|Omonim|Sinonim|Antonim|Masalan, ot (hayvon) va ot (ism).
Ma’nosi yaqin so‘zlar nima deyiladi?|Sinonim|Antonim|Omonim
Ma’nosi qarama-qarshi so‘zlar nima deyiladi?|Antonim|Sinonim|Omonim
Qaysi juftlik antonim?|Yaxshi va yomon|Yuz va bet|Katta va ulkan
“Yuz” so‘zi qaysi ikki ma’noda keladi?|Bet va 100 soni|Qo‘l va oyoq|Kun va tun
Undalma gapda nimani bildiradi?|Kimga gapirilganini|Ish vaqtini|Narsa rangini
“Salim, bu yoqqa kel!” Bu gapda undalma qaysi?|Salim|Kel|Bu yoqqa
Tilning lug‘at boyligini qaysi bo‘lim o‘rganadi?|Leksika|Fonetika|Sintaksis
Qaysi so‘z to‘g‘ri yozilgan?|Ta’lim|Talim|Tal’im
Ko‘chirma gap qaysi belgi ichiga olinadi?|Qo‘shtirnoq|Qavs|Tire
#o6
Atoqli ot qaysi?|Samarqand|Shahar|Daryo
Turdosh ot qaysi?|Daraxt|Navoiy|Buxoro
“Kattaroq” sifati qaysi darajada?|Qiyosiy|Oddiy|Orttirma
“Eng baland” sifati qaysi darajada?|Orttirma|Oddiy|Qiyosiy
“Kitobim” so‘zida qanday qo‘shimcha bor?|Egalik|Kelishik|Ko‘plik
“-ning” qaysi kelishik qo‘shimchasi?|Qaratqich|Tushum|Chiqish
“-da” qaysi kelishik qo‘shimchasi?|O‘rin-payt|Jo‘nalish|Tushum
“Oltita” qanday son?|Sanoq son|Tartib son|Son emas
“Qizil” so‘zi qaysi so‘z turkumi?|Sifat|Ot|Fe’l
So‘z yasovchi qo‘shimcha qaysi so‘zda bor?|Ishchi|Ishni|Ishdan
“Gulchi” so‘zi qaysi so‘zdan yasalgan?|Gul|Gulla|Chi
Qaysi so‘z to‘g‘ri yozilgan?|Muallim|Mualim|Mu’allim
#o7
“Men, biz, ular” olmoshning qaysi turi?|Kishilik|So‘roq|Ko‘rsatish
“Kim, nima, qaysi” olmoshning qaysi turi?|So‘roq|Kishilik|Belgilash
“Bu, shu, o‘sha” olmoshning qaysi turi?|Ko‘rsatish|So‘roq|Kishilik
“Tez yugurdi” birikmasida ravish qaysi?|Tez|Yugurdi|Ravish yo‘q
Ravish ko‘pincha qaysi so‘zga bog‘lanadi?|Fe’lga|Otga|Songa
“Va, ammo, lekin” qaysi turkumga kiradi?|Bog‘lovchi|Ko‘makchi|Yuklama
“Uchun, bilan, kabi” qaysi turkumga kiradi?|Ko‘makchi|Bog‘lovchi|Undov
“O‘qigan bola” birikmasida “o‘qigan” nima?|Sifatdosh|Ravishdosh|Harakat nomi
“Kulib gapirdi” birikmasida “kulib” nima?|Ravishdosh|Sifatdosh|Harakat nomi
“O‘qish, yozish” fe’lning qaysi shakli?|Harakat nomi|Sifatdosh|Ravishdosh
“Bormadi” fe’li qanday shaklda?|Bo‘lishsiz|Bo‘lishli|Buyruq
“Taqir-tuqur, g‘ir-g‘ir” qanday so‘zlar?|Taqlid so‘z|Undov so‘z|Modal so‘z
#o8
Gap bo‘laklarini tilning qaysi bo‘limi o‘rganadi?|Sintaksis|Fonetika|Leksika
Otga bog‘lanib, uning belgisini bildirgan bo‘lak qaysi?|Aniqlovchi|Hol|To‘ldiruvchi
Ish-harakatning o‘rni va paytini bildirgan bo‘lak qaysi?|Hol|Aniqlovchi|Ega
“Men kitobni o‘qidim”. Bu gapda “kitobni” nima?|To‘ldiruvchi|Aniqlovchi|Ega
“Ertaga kelaman”. Bu gapda “ertaga” nima?|Hol|Ega|Kesim
“Qizil gul ochildi”. Bu gapda “qizil” nima?|Aniqlovchi|Hol|Kesim
Egasi bo‘lmagan gap qanday ataladi?|Egasiz gap|Yig‘iq gap|Qo‘shma gap
Faqat ega va kesimdan tuzilgan gap qanday?|Yig‘iq gap|Yoyiq gap|Qo‘shma gap
Uyushiq bo‘laklar orasiga ko‘pincha nima qo‘yiladi?|Vergul|Nuqta|Qavs
“Ey bolalar, tinglang!” Bu yerda “bolalar” nima?|Undalma|Ega|Aniqlovchi
“Baxtimizga, havo ochildi”. “Baxtimizga” nima?|Kirish so‘z|Undalma|Ega
Buyruq bildirgan gap qaysi?|Eshikni yop.|Havo sovuq.|Kim keldi?
#o9
Ikki yoki undan ortiq sodda gapdan tuzilgan gap nima?|Qo‘shma gap|Yig‘iq gap|Yoyiq gap
“Bahor keldi va gullar ochildi”. Bu qanday gap?|Bog‘langan|Ergashgan|Sodda
Bosh va ergash gapdan tuzilgan gap qanday ataladi?|Ergash gapli|Bog‘langan|Bog‘lovchisiz
“Agar kelsang, boramiz”. Bu yerda qanday ma’no bor?|Shart|Sabab|O‘xshatish
Birovning o‘zgarishsiz berilgan gapi nima?|Ko‘chirma gap|O‘zlashtirma gap|Undalma
Mazmuni saqlanib, shakli o‘zgartirilgan gap nima?|O‘zlashtirma gap|Ko‘chirma gap|Kirish gap
Tinish belgilarini qaysi bo‘lim o‘rganadi?|Punktuatsiya|Orfografiya|Fonetika
To‘g‘ri yozish qoidalarini qaysi bo‘lim o‘rganadi?|Orfografiya|Punktuatsiya|Orfoepiya
To‘g‘ri talaffuzni qaysi bo‘lim o‘rganadi?|Orfoepiya|Orfografiya|Leksika
“Hammasi keldi: ona, ota, bola”. Bu yerda “hammasi” nima?|Umumiy so‘z|Undalma|Kirish so‘z
“Chunki” bog‘lovchisi nimani bildiradi?|Sababni|Shartni|Paytni
Qaysi so‘z to‘g‘ri yozilgan?|Taassurot|Tassurot|Ta’surot
#o10
Darslik va ilmiy maqola qaysi uslubda yoziladi?|Ilmiy|Badiiy|So‘zlashuv
Ariza qaysi uslubda yoziladi?|Rasmiy-idoraviy|Badiiy|Ilmiy
Hikoya va roman qaysi uslubda yoziladi?|Badiiy|Ilmiy|Rasmiy-idoraviy
Gazeta maqolasi qaysi uslubga yaqin?|Publitsistik|Badiiy|So‘zlashuv
“Botirlar arslondek jang qildi”. Bu qaysi san’at?|O‘xshatish|Jonlantirish|Tazod
“Osmon yig‘ladi”. Bu yerda qaysi san’at bor?|Jonlantirish|Tazod|O‘xshatish
O‘ta oshirib tasvirlash nima deyiladi?|Mubolag‘a|Tazod|Tashbeh
Qarama-qarshi tushunchalarni yonma-yon qo‘llash nima?|Tazod|Mubolag‘a|Tashbeh
Boshqa tildan kirgan so‘z nima deyiladi?|O‘zlashma so‘z|Eskirgan so‘z|Yangi so‘z
Faqat bir hududda ishlatiladigan so‘z nima?|Sheva so‘zi|Atama|Olinma so‘z
Bir soha tushunchasini bildirgan so‘z nima?|Atama|Sheva so‘zi|Ibora
“Ko‘ngli tog‘dek ko‘tarildi”. Bu nima?|Ibora|Maqol|Atama|Ibora ko‘chma ma’noda ishlatiladi: juda xursand bo‘ldi.
#o11
“Xamsa” asarini turkiy tilda kim yozgan?|Alisher Navoiy|Bobur|Lutfiy
“Muhokamat ul-lug‘atayn” asarining muallifi kim?|Alisher Navoiy|Qoshg‘ariy|Bobur
“Devonu lug‘otit turk” asarini kim yozgan?|Mahmud Qoshg‘ariy|Alisher Navoiy|Yusuf Xos Hojib
O‘zbek adabiyotidagi birinchi roman qaysi?|O‘tkan kunlar|Kecha va kunduz|Navoiy|Uni Abdulla Qodiriy yozgan.
“Kecha va kunduz” romanini kim yozgan?|Cho‘lpon|Oybek|G‘afur G‘ulom
“Navoiy” romanini kim yozgan?|Oybek|Cho‘lpon|Said Ahmad
“Shum bola” qissasini kim yozgan?|G‘afur G‘ulom|Oybek|O‘tkir Hoshimov
“Dunyoning ishlari” qissasini kim yozgan?|O‘tkir Hoshimov|G‘afur G‘ulom|Cho‘lpon
“Yulduzli tunlar” romani kim haqida?|Bobur haqida|Temur haqida|Navoiy haqida|Uni Pirimqul Qodirov yozgan.
O‘zbekiston madhiyasi so‘zini kim yozgan?|Abdulla Oripov|Erkin Vohidov|Oybek
“Alpomish” qanday asar?|Xalq dostoni|Roman|Komediya
“O‘zbegim” qasidasini kim yozgan?|Erkin Vohidov|Abdulla Oripov|Hamid Olimjon
#n1
Qaysi hayvon sut beradi?|Sigir|Tovuq|Baliq
Qaysi biri uy hayvoni?|Qo‘y|Bo‘ri|Ayiq
Baliq qayerda yashaydi?|Suvda|Daraxtda|Inda
Qishda nima yog‘adi?|Qor|Barg|Gul
Kunduzi osmonda nima porlaydi?|Quyosh|Chiroq|Olov
Qaysi biri meva?|Olma|Sabzi|Piyoz
Qaysi biri sabzavot?|Sabzi|Anor|Uzum
Bir yilda nechta fasl bor?|4|3|5
Daraxt barglari qaysi faslda to‘kiladi?|Kuzda|Bahorda|Yozda
Asalni kim yig‘adi?|Asalari|Chumoli|Kapalak
Nima bilan hidlaymiz?|Burun|Quloq|Ko‘z
Bir haftada necha kun bor?|7|5|10
#n2
Suv muzlasa nimaga aylanadi?|Muzga|Bug‘ga|Tuzga
O‘simlik suvni nima bilan ichadi?|Ildizi bilan|Guli bilan|Mevasi bilan
Qaysi hayvon qishda uxlaydi?|Tipratikan|Ot|Sigir
Qaysi qush ucha olmaydi?|Tuyaqush|Kaptar|Qaldirg‘och
Chumchuqning nechta oyog‘i bor?|2|4|6
Qaysi biri hasharot?|Kapalak|Ilon|Qurbaqa
Bir yilda necha oy bor?|12|10|7
Bir sutkada necha soat bor?|24|12|60
Havo haroratini nima o‘lchaydi?|Termometr|Soat|Tarozi
Qaysi daraxt qishda ham yashil turadi?|Archa|O‘rik|Terak
Baliq nima bilan nafas oladi?|Jabra bilan|Burun bilan|Quloq bilan
Tuxumdan nima chiqadi?|Jo‘ja|Buzoq|Qo‘zi
#n3
Suv nechta holatda bo‘ladi?|3|2|5|Suyuq, qattiq (muz) va gaz (bug‘).
Yerning tabiiy yo‘ldoshi nima?|Oy|Quyosh|Mars
Hasharotning nechta oyog‘i bor?|6|8|4
O‘rgimchakning nechta oyog‘i bor?|8|6|10
Suv necha gradusda qaynaydi?|100|50|10|Bu dengiz sathidagi oddiy bosimda shunday.
Suv necha gradusda muzlaydi?|0|10|100
Faqat o‘t yeydigan hayvon qaysi?|Quyon|Bo‘ri|Tulki
Qaysi hayvon yirtqich?|Bo‘ri|Kiyik|Quyon
Magnit nimani tortadi?|Temirni|Yog‘ochni|Qog‘ozni
Urug‘dan avval nima o‘sib chiqadi?|Ildiz|Gul|Meva
Qaysi biri tabiat hodisasi?|Yomg‘ir|Ko‘prik|Mashina
Toza havo uchun nima ekamiz?|Daraxt|Tosh|Qum
#n4
Yer Quyosh atrofini necha kunda aylanadi?|365|30|100
Quyosh nima?|Yulduz|Sayyora|Yo‘ldosh
Yurak odam tanasida nima qiladi?|Qon haydaydi|Ovqat hazm qiladi|Fikrlaydi
Nafas olish a’zosi qaysi?|O‘pka|Oshqozon|Buyrak
Quyoshga eng yaqin sayyora qaysi?|Merkuriy|Yer|Yupiter
Qaysi biri sutemizuvchi?|Delfin|Akula|Pingvin|Delfin bolasini sut bilan boqadi.
Qaysi biri sudralib yuruvchi?|Kaltakesak|Qurbaqa|Sichqon
Qaysi biri foydali qazilma?|Ko‘mir|G‘isht|Shisha
O‘simlik bargi nega yashil?|Xlorofill bor|Suvi ko‘p|Bo‘yalgan
Qizil kitobga qanday hayvonlar yoziladi?|Kamayib ketgan|Eng katta|Uy hayvoni
Eng katta hayvon qaysi?|Ko‘k kit|Fil|Jirafa
Tishni kuniga kamida necha marta yuvamiz?|2|1|0
#n5
O‘simlik ozig‘ini qayerda hosil qiladi?|Bargida|Ildizida|Urug‘ida
Fotosintez uchun nima kerak?|Yorug‘lik|Shovqin|Tuz
Fotosintezda qaysi gaz ajralib chiqadi?|Kislorod|Azot|Vodorod
Tirik organizmning eng kichik birligi nima?|Hujayra|Atom|A’zo
Hujayrani nima bilan ko‘ramiz?|Mikroskop|Teleskop|Termometr
Gulning changchisi nima hosil qiladi?|Chang|Barg|Ildiz
Quyosh tizimida nechta sayyora bor?|8|9|7|Pluton 2006-yildan mitti sayyora deb hisoblanadi.
Eng katta sayyora qaysi?|Yupiter|Saturn|Yer
Shamol va Quyosh qanday energiya beradi?|Tiklanadigan|Tugaydigan|Yadroviy
Suvning suyuqdan gazga o‘tishi nima?|Bug‘lanish|Muzlash|Erish
Havoda eng ko‘p qaysi gaz bor?|Azot|Kislorod|Karbonat angidrid|Azot havoning 78 foizini tashkil qiladi.
Qo‘ziqorin nimaga kiradi?|Zamburug‘larga|O‘simliklarga|Hayvonlarga
#n6
Massa birligi qaysi?|Kilogramm|Metr|Sekund
Kuch qaysi birlikda o‘lchanadi?|Nyuton|Joul|Vatt
Tezlikni qanday topamiz?|Yo‘lni vaqtga bo‘lib|Yo‘lni vaqtga ko‘paytirib|Vaqtni yo‘lga bo‘lib
Kuchni nima bilan o‘lchaymiz?|Dinamometr|Barometr|Termometr
Tovush qayerda tarqalmaydi?|Bo‘shliqda|Suvda|Havoda
Zichlik formulasi qaysi?|m / V|m · V|V / m
Yer jismlarni o‘ziga tortadi. Bu qanday kuch?|Og‘irlik kuchi|Ishqalanish kuchi|Elastiklik kuchi
Muz suvda nega suzadi?|Suvdan yengil|Suvdan og‘ir|Juda sovuq|Muzning zichligi suvnikidan kichik.
O‘simlik suvni bargidan bug‘latishi nima?|Transpiratsiya|Fotosintez|Changlanish
Ildiz suv shimishdan tashqari nima qiladi?|O‘simlikni tutib turadi|Gulni changlaydi|Barg chiqaradi
Bir pallali o‘simlik qaysi?|Bug‘doy|Loviya|No‘xat
Ikki pallali o‘simlik qaysi?|Loviya|Bug‘doy|Makkajo‘xori
#n7
Suvning kimyoviy formulasi qaysi?|H₂O|CO₂|O₂
Osh tuzining formulasi qaysi?|NaCl|HCl|KOH
Kislorodning belgisi qaysi?|O|K|C
Temirning belgisi qaysi?|Fe|Te|Cu
Qaysi biri umurtqasiz hayvon?|Chuvalchang|Ilon|Baliq
Qaysi hayvon suvda ham, quruqlikda ham yashaydi?|Baqa|Akula|Burgut
Qushlarning tanasi nima bilan qoplangan?|Pat bilan|Tangacha bilan|Yung bilan
Bosim qaysi birlikda o‘lchanadi?|Paskal|Nyuton|Joul
Suyuqlikdagi itaruvchi kuchni kim kashf qilgan?|Arximed|Nyuton|Eynshteyn
Ish qaysi birlikda o‘lchanadi?|Joul|Paskal|Metr
Quvvat birligi qaysi?|Vatt|Joul|Nyuton
Ko‘rshapalak qaysi sinfga kiradi?|Sutemizuvchilar|Qushlar|Hasharotlar
#n8
Odam yuragi nechta kameradan iborat?|4|2|3
Qonda kislorodni qaysi hujayra tashiydi?|Eritrotsit|Leykotsit|Trombotsit
Kasallikka qarshi kurashadigan qon hujayrasi qaysi?|Leykotsit|Eritrotsit|Trombotsit
Qon ivishiga qaysi hujayra yordam beradi?|Trombotsit|Eritrotsit|Leykotsit
Odamning eng katta a’zosi qaysi?|Teri|Yurak|Buyrak
Qonni qaysi a’zo suzib tozalaydi?|Buyrak|O‘pka|Oshqozon
Tok kuchi qaysi birlikda o‘lchanadi?|Amper|Volt|Om
Kuchlanish qaysi birlikda o‘lchanadi?|Volt|Amper|Vatt
Qarshilik qaysi birlikda o‘lchanadi?|Om|Volt|Amper
Om qonuni qaysi?|I = U / R|I = U · R|I = R / U
Atom yadrosi nimalardan tuzilgan?|Proton va neytron|Elektron va proton|Faqat elektron
Kislota lakmusni qanday rangga kiritadi?|Qizil|Ko‘k|Yashil
#n9
Irsiy axborot qaysi moddada saqlanadi?|DNK|Yog‘|Kraxmal
Odam tana hujayrasida nechta xromosoma bor?|46|23|48
Irsiyat qonunlarini birinchi bo‘lib kim ochgan?|Mendel|Darvin|Paster
Hujayraning energiya stansiyasi qaysi?|Mitoxondriya|Ribosoma|Yadro
Oqsil hujayraning qayerida sintez bo‘ladi?|Ribosomada|Lizosomada|Vakuolada
Nyutonning ikkinchi qonuni qaysi?|F = ma|E = mc²|U = IR
Erkin tushish tezlanishi taxminan qancha?|9,8 m/s²|3,1 m/s²|100 m/s²
pH 7 bo‘lsa, eritma qanday?|Neytral|Kislotali|Ishqoriy
Eng yengil kimyoviy element qaysi?|Vodorod|Geliy|Kislorod
Metanning formulasi qaysi?|CH₄|CO₂|NH₃
Tabiiy tanlanish nazariyasini kim ishlab chiqqan?|Darvin|Mendel|Nyuton
Bo‘linib ikkita bir xil hujayra hosil bo‘lishi nima?|Mitoz|Meyoz|Osmos
#n10
Yorug‘likning vakuumdagi tezligi qancha?|300 000 km/s|3 000 km/s|340 m/s
Tovushning havodagi tezligi taxminan qancha?|340 m/s|34 m/s|3 000 m/s
Izotoplar nimasi bilan farq qiladi?|Neytron soni|Proton soni|Zaryadi
Gaz isitilsa, molekulalari qanday harakat qiladi?|Tezroq|Sekinroq|To‘xtaydi
Absolyut nol necha gradus?|−273 °C|0 °C|−100 °C
Etil spirtining formulasi qaysi?|C₂H₅OH|CH₄|C₆H₆
Oziq zanjirida o‘simlik nima deyiladi?|Produtsent|Konsument|Redutsent
Chirindilarni parchalaydigan bakteriya nima deyiladi?|Redutsent|Produtsent|Konsument
Zaryad birligi qaysi?|Kulon|Volt|Tesla
Benzolning formulasi qaysi?|C₆H₆|C₂H₄|C₂H₂
Hujayrada suvning membranadan o‘tishi nima?|Osmos|Mitoz|Glikoliz
Davriy qonunni kim kashf qilgan?|Mendeleyev|Lavuazye|Bor
#n11
E = mc² formulasini kim topgan?|Eynshteyn|Nyuton|Galiley
Radioaktivlikni kim kashf qilgan?|Bekkerel|Nyuton|Faradey
Elektromagnit induksiyani kim kashf qilgan?|Faradey|Om|Arximed
DNK qo‘sh spiralini 1953-yilda kimlar aniqlagan?|Uotson va Krik|Mendel va Darvin|Kyuri va Bor
Alfa zarra qaysi atomning yadrosi?|Geliy|Vodorod|Litiy
Chastota qaysi birlikda o‘lchanadi?|Gers|Vatt|Tesla
Magnit induksiya birligi qaysi?|Tesla|Gers|Kulon
Glyukozaning formulasi qaysi?|C₆H₁₂O₆|C₂H₅OH|CH₃COOH
Oqsillar nimalardan tuzilgan?|Aminokislota|Glyukoza|Yog‘ kislota
Yorug‘lik zarrasi nima deyiladi?|Foton|Proton|Neytron
Yer qaysi galaktikada joylashgan?|Somon yo‘li|Andromeda|Magellan buluti
Quyoshda qaysi jarayon energiya beradi?|Yadro sintezi|Yonish|Bug‘lanish|Vodorod yadrolari birikib, geliyga aylanadi.
#v1
Vatanimizning nomi nima?|O‘zbekiston|Turkiya|Yaponiya
O‘zbekiston poytaxti qaysi shahar?|Toshkent|Buxoro|Xiva
Bayrog‘imizda qaysi rang yo‘q?|Sariq|Yashil|Oq
Registon maydoni qaysi shaharda?|Samarqand|Toshkent|Nukus
Davlat tilimiz qaysi?|O‘zbek tili|Ingliz tili|Xitoy tili
Navro‘z qachon nishonlanadi?|21-mart|1-yanvar|1-sentabr
Mustaqillik kuni qachon?|1-sentabr|21-mart|8-mart
Qaysi biri milliy taomimiz?|Palov|Pitsa|Sushi
Milliy bosh kiyimimiz qaysi?|Do‘ppi|Shlyapa|Kepka
Milliy pulimiz nima?|So‘m|Dollar|Yevro
Bayrog‘imizda nima tasvirlangan?|Yarim oy|Quyosh|Daraxt
Madhiya yangraganda nima qilamiz?|Tik turamiz|O‘tiramiz|Yuguramiz
#v2
Bayrog‘imizda nechta yulduz bor?|12|10|15
Gerbimizda qaysi qush tasvirlangan?|Humo|Laylak|Kaptar
Ichan qal’a qaysi shaharda?|Xiva|Toshkent|Andijon
Minorai Kalon qaysi shaharda?|Buxoro|Nukus|Farg‘ona
Konstitutsiya kuni qachon?|8-dekabr|1-may|14-yanvar
O‘qituvchilar kuni qachon?|1-oktabr|1-iyun|9-may
Gerbimizda paxta yonida nima bor?|Bug‘doy|Uzum|Anor
Qaysi biri milliy cholg‘u?|Dutor|Pianino|Gitara
Atlas nima?|Mato|Taom|O‘yin
Sumalak qaysi bayramda pishiriladi?|Navro‘z|Yangi yil|Mustaqillik
Loydan idish yasaydigan usta kim?|Kulol|Duradgor|Tikuvchi
Toshkentda yer ostida nima yuradi?|Metro|Tramvay|Kema
#v3
O‘zbekistonda nechta viloyat bor?|12|10|14
Qoraqalpog‘iston poytaxti qaysi shahar?|Nukus|Urganch|Navoiy
Qaysi davlat O‘zbekistonga qo‘shni?|Qozog‘iston|Xitoy|Rossiya
O‘zbekistondagi cho‘l qaysi?|Qizilqum|Sahroi Kabir|Gobi
Qaysi dengiz qurib bormoqda?|Orol|Qora|O‘rta yer
Alisher Navoiy kim bo‘lgan?|Shoir|Me’mor|Sayyoh
Amir Temur qaysi maqbarada dafn etilgan?|Go‘ri Amir|Bibixonim|Ismoil Somoniy
Marg‘ilon nimasi bilan mashhur?|Atlasi bilan|Kemasi bilan|Baliqlari bilan
Rishton nimasi bilan mashhur?|Kulolchilik|Zargarlik|Gilamchilik
Chust nimasi bilan mashhur?|Pichoq va do‘ppi|Qovun va tarvuz|Kema va baliq
Farg‘ona vodiysida qaysi shahar bor?|Andijon|Buxoro|Urganch
Ark qo‘rg‘oni qaysi shaharda?|Buxoro|Toshkent|Namangan
#v4
Mirzo Ulug‘bek qaysi fanda mashhur?|Astronomiya|Kimyo|Musiqa
Ulug‘bek rasadxonasi qaysi shaharda?|Samarqand|Buxoro|Toshkent
Al-Xorazmiy qaysi fanga asos solgan?|Algebra|Botanika|Tibbiyot
Ibn Sino kim sifatida mashhur?|Tabib|Sarkarda|Rassom
“Boburnoma” asarini kim yozgan?|Bobur|Navoiy|Ulug‘bek
Amir Temur qaysi shahar yaqinida tug‘ilgan?|Shahrisabz|Buxoro|Toshkent
O‘zbekiston qachon mustaqil bo‘lgan?|1991-yil|1980-yil|2000-yil
Konstitutsiyamiz qachon qabul qilingan?|1992-yil|1985-yil|2005-yil
Buyuk ipak yo‘li orqali Xitoydan nima keltirilgan?|Ipak|Kartoshka|Mashina
Jaloliddin Manguberdi kimlarga qarshi kurashgan?|Mo‘g‘ullarga|Rimliklarga|Yunonlarga
Maydoni eng katta viloyat qaysi?|Navoiy|Andijon|Sirdaryo
Imom al-Buxoriy qaysi shaharda tug‘ilgan?|Buxoro|Termiz|Xiva
#g5
Yer qanday shaklda?|Sharsimon|Yassi|Kubsimon
Yerning kichraytirilgan modeli nima?|Globus|Kompas|Lupa
Ufqning asosiy tomonlari nechta?|4|2|6
Kompas mili nimani ko‘rsatadi?|Shimol va janubni|Havo haroratini|Vaqtni
Eng katta okean qaysi?|Tinch|Atlantika|Hind
Yer yuzida nechta materik bor?|6|5|8|Yevrosiyo, Afrika, Shimoliy va Janubiy Amerika, Antarktida, Avstraliya.
Yerni shimoliy va janubiy yarimsharga nima ajratadi?|Ekvator|Meridian|Qutb
Dunyodagi eng baland cho‘qqi qaysi?|Everest|Elbrus|Monblan
Yer o‘z o‘qi atrofida qancha vaqtda aylanadi?|24 soatda|12 soatda|30 kunda
Atmosfera bosimini nima o‘lchaydi?|Barometr|Termometr|Kompas
Eng katta materik qaysi?|Yevrosiyo|Afrika|Avstraliya
Yer po‘sti ustidagi havo qobig‘i nima?|Atmosfera|Gidrosfera|Litosfera
#g6
Sahroi Kabir qaysi materikda?|Afrika|Avstraliya|Yevrosiyo
Amazonka daryosi qaysi materikda?|Janubiy Amerika|Afrika|Yevrosiyo
Eng kichik materik qaysi?|Avstraliya|Antarktida|Afrika
Eng sovuq materik qaysi?|Antarktida|Yevrosiyo|Shimoliy Amerika
And tog‘lari qaysi materikda?|Janubiy Amerika|Afrika|Avstraliya
Dunyodagi eng chuqur ko‘l qaysi?|Baykal|Viktoriya|Kaspiy
Afrikadagi eng uzun daryo qaysi?|Nil|Kongo|Niger
Eng chuqur okean botig‘i qaysi?|Mariana|Puerto-Riko|Yava
Kenguru qaysi materikda yashaydi?|Avstraliya|Afrika|Antarktida
Dunyodagi eng katta orol qaysi?|Grenlandiya|Madagaskar|Yangi Gvineya
Viktoriya sharsharasi qaysi materikda?|Afrika|Janubiy Amerika|Yevrosiyo
Afrikadagi eng baland tog‘ qaysi?|Kilimanjaro|Elbrus|Akonkagua
#g7
Sirdaryo qaysi ikki daryodan hosil bo‘ladi?|Norin va Qoradaryo|Panj va Vaxsh|Chu va Talas
Amudaryo qaysi ikki daryodan hosil bo‘ladi?|Panj va Vaxsh|Norin va Qoradaryo|Chu va Talas
O‘zbekiston iqlimi qanday?|Kontinental|Dengiz iqlimi|Ekvatorial
Issiqko‘l qaysi davlatda?|Qirg‘iziston|Tojikiston|Turkmaniston
Qoraqum cho‘li asosan qaysi davlatda?|Turkmaniston|Qirg‘iziston|Tojikiston
Balxash ko‘li qaysi davlatda?|Qozog‘iston|O‘zbekiston|Tojikiston
O‘zbekistonning eng past joyi qaysi?|Mingbuloq botig‘i|Farg‘ona vodiysi|Hisor tog‘i
Chorvoq suv ombori qaysi daryoda?|Chirchiq|Zarafshon|Surxondaryo
Ustyurt platosi O‘zbekistonning qaysi qismida?|G‘arbida|Sharqida|Janubida
Garmsel qanday shamol?|Issiq va quruq|Sovuq va nam|Iliq va nam
Pomir tog‘lari asosan qaysi davlatda?|Tojikiston|Turkmaniston|O‘zbekiston
Samarqand va Buxoroni qaysi daryo suv bilan ta’minlaydi?|Zarafshon|Chirchiq|Norin
#g8
O‘zbekiston nechta davlat bilan chegaradosh?|5|4|6
Muruntov konida nima qazib olinadi?|Oltin|Ko‘mir|Tuz
Angrenda nima qazib olinadi?|Ko‘mir|Neft|Oltin
Olmaliqda qaysi metall ishlab chiqariladi?|Mis|Alyuminiy|Uran
Asaka shahrida nima ishlab chiqariladi?|Avtomobil|Samolyot|Kema
Aholisi eng zich viloyat qaysi?|Andijon|Navoiy|Buxoro
Xorazm viloyatining markazi qaysi?|Urganch|Xiva|Nukus
“Afrosiyob” nima?|Tezyurar poyezd|Samolyot|Avtobus
Termiz shahri qaysi daryo bo‘yida?|Amudaryo|Sirdaryo|Zarafshon
Bekobodda nima ishlab chiqariladi?|Po‘lat|Ipak|Shakar
Surxondaryo viloyatining markazi qaysi?|Termiz|Qarshi|Denov
Qashqadaryo viloyatining markazi qaysi?|Qarshi|Shahrisabz|Termiz
#g9
Aholisi eng ko‘p davlat qaysi?|Hindiston|AQSH|Rossiya
Maydoni eng katta davlat qaysi?|Rossiya|Kanada|Xitoy
Maydoni eng kichik davlat qaysi?|Vatikan|Monako|Malta
Shaharlar va shahar aholisining ko‘payishi nima?|Urbanizatsiya|Migratsiya|Eksport
Aholining bir joydan boshqa joyga ko‘chishi nima?|Migratsiya|Urbanizatsiya|Import
Avstraliya poytaxti qaysi shahar?|Kanberra|Sidney|Melburn
Turkiya poytaxti qaysi shahar?|Anqara|Istanbul|Izmir
OPEK davlatlari nima sotadi?|Neft|Paxta|Guruch
Suvaysh kanali qaysi dengizlarni bog‘laydi?|O‘rta va Qizil|Qora va Kaspiy|Shimoliy va Boltiq
Panama kanali qaysi okeanlarni bog‘laydi?|Tinch va Atlantika|Hind va Tinch|Atlantika va Hind
Yaponiya poytaxti qaysi shahar?|Tokio|Osaka|Kioto
Braziliyada qaysi tilda gaplashiladi?|Portugal|Ispan|Fransuz
#g10
Chet elga mol sotish nima?|Eksport|Import|Migratsiya
Chet eldan mol sotib olish nima?|Import|Eksport|Investitsiya
BMT bosh qarorgohi qaysi shaharda?|Nyu-York|Parij|London
Ozon qatlami nimadan himoya qiladi?|Ultrabinafsha nurdan|Yomg‘irdan|Shovqindan
Qaysi gaz iqlim isishiga sabab bo‘ladi?|Karbonat angidrid|Kislorod|Azot
Aholi soni va tarkibini qaysi fan o‘rganadi?|Demografiya|Geologiya|Botanika
Eng baland sharshara qaysi?|Anxel|Niagara|Viktoriya
Kanada poytaxti qaysi shahar?|Ottava|Toronto|Monreal
Toshkent Grinvich vaqtidan necha soat oldinda?|5|3|7
Qaysi biri tiklanadigan energiya manbai?|Shamol|Neft|Ko‘mir
GAT nima?|Raqamli xarita tizimi|Tog‘ jinsi|Okean oqimi|To‘liq nomi: geografik axborot tizimi.
Uzunlik darajalari qaysi chiziqdan sanaladi?|Grinvich meridiani|Ekvator|Shimoliy qutb
#g11
Litosfera plitalari to‘qnashsa nima hosil bo‘ladi?|Tog‘lar|Cho‘llar|Shamollar
Golfstrim qanday oqim?|Iliq|Sovuq|Yer osti
Chuchuk suvning ko‘p qismi qayerda?|Muzliklarda|Daryolarda|Ko‘llarda
Yer yuzasining qancha qismi suv?|71 foiz|50 foiz|29 foiz
Orol dengizi nega qurib qoldi?|Suvi ekinga olindi|Zilzila bo‘ldi|Muzladi
Yevropa Ittifoqining asosiy muassasalari qaysi shaharda?|Bryussel|Rim|Madrid
ASEAN qaysi mintaqa davlatlarini birlashtiradi?|Janubi-Sharqiy Osiyo|G‘arbiy Afrika|Shimoliy Yevropa
Yer silkinishini qaysi asbob yozib oladi?|Seysmograf|Barometr|Gigrometr
Xaritada balandligi teng nuqtalarni nima tutashtiradi?|Gorizontal|Izobara|Izoterma
Xaritada harorati teng joylarni nima tutashtiradi?|Izoterma|Izobara|Gorizontal
BMT barqaror rivojlanish maqsadlari nechta?|17|10|25
Passat shamollari qayerga qarab esadi?|Ekvatorga|Qutblarga|Tog‘larga
#t5
O‘tmishni qaysi fan o‘rganadi?|Tarix|Fizika|Biologiya
Yer ostidan qadimgi buyumlarni kim qidiradi?|Arxeolog|Astronom|Shifokor
Bir asr necha yil?|100|10|1000
Eng qadimgi mehnat qurollari nimadan yasalgan?|Toshdan|Temirdan|Shishadan
Piramidalar qaysi mamlakatda qurilgan?|Misr|Xitoy|Rim
To‘maris qaysi xalqning malikasi bo‘lgan?|Massagetlar|Rimliklar|Yunonlar
Spitamen kimga qarshi kurashgan?|Iskandarga|Chingizxonga|Doroga
“Avesto” qaysi dinning muqaddas kitobi?|Zardushtiylik|Buddizm|Xristianlik
Teshiktosh g‘ori qaysi viloyatda?|Surxondaryo|Xorazm|Buxoro
Sarmishsoyda nima topilgan?|Qoyatosh rasmlar|Oltin tangalar|Piramida
Shiroq kimlarning yo‘lini adashtirgan?|Forslarning|Mo‘g‘ullarning|Rimliklarning
2026-yil nechanchi asrga kiradi?|XXI asr|XX asr|XXII asr
#t6
Qadimgi Misr hukmdori nima deb atalgan?|Fir’avn|Imperator|Xoqon
Olimpiya o‘yinlari qayerda paydo bo‘lgan?|Yunoniston|Misr|Hindiston
Hammurapi qaysi davlat podshosi bo‘lgan?|Bobil|Rim|Xitoy
Rivoyatga ko‘ra Rimga kim asos solgan?|Romul|Sezar|Neron
Mixxat yozuvi qayerda paydo bo‘lgan?|Mesopotamiya|Yunoniston|Xitoy
Eng qadimgi alifbolardan birini kimlar yaratgan?|Finikiyaliklar|Mo‘g‘ullar|Rimliklar
Qog‘oz qaysi mamlakatda ixtiro qilingan?|Xitoy|Misr|Yunoniston
G‘arbiy Rim imperiyasi qachon qulagan?|476-yil|1206-yil|988-yil
Kanishka qaysi davlat podshosi bo‘lgan?|Kushon|Rim|Bobil
Shaxmat qaysi mamlakatda paydo bo‘lgan?|Hindiston|Misr|Rim
Spartak kim bo‘lgan?|Qullar yo‘lboshchisi|Rim imperatori|Yunon shoiri
Iskandar Zulqarnayn qayerdan bo‘lgan?|Makedoniya|Misr|Hindiston
#t7
Somoniylar davlatining poytaxti qaysi shahar?|Buxoro|Toshkent|Hirot
Chingizxon Xorazmshohlarga qachon hujum qilgan?|1219-yil|1370-yil|1526-yil
Amir Temur qachon tug‘ilgan?|1336-yil|1220-yil|1483-yil
Amir Temur davlatining poytaxti qaysi?|Samarqand|Xiva|Bag‘dod
Anqara jangi qachon bo‘lgan?|1402-yil|1219-yil|1526-yil|Unda Amir Temur Boyazidni yenggan.
Muqanna tarafdorlari qanday kiyim kiygan?|Oq|Qora|Yashil
“Bayt ul-hikma” qaysi shaharda bo‘lgan?|Bag‘dod|Samarqand|Qohira
“Qutadg‘u bilig” asarini kim yozgan?|Yusuf Xos Hojib|Beruniy|Navoiy
“Hindiston” asarini qaysi alloma yozgan?|Beruniy|Ibn Sino|Forobiy
“Tib qonunlari” asarini kim yozgan?|Ibn Sino|Beruniy|Ulug‘bek
Ulug‘bekning yulduzlar jadvali qanday ataladi?|Ziji Ko‘ragoniy|Boburnoma|Xamsa
Salib yurishlari qaysi shahar uchun boshlangan?|Quddus|Parij|Buxoro
#t8
Shayboniylar davlatiga kim asos solgan?|Shayboniyxon|Bobur|Ulug‘bek
Bobur qayerda yangi davlat tuzgan?|Hindistonda|Misrda|Xitoyda
Panipat jangi qachon bo‘lgan?|1526-yil|1402-yil|1865-yil
Qo‘qon xonligini qaysi sulola boshqargan?|Ming|Mang‘it|Qo‘ng‘irot
Buxoro amirligini qaysi sulola boshqargan?|Mang‘it|Ming|Qo‘ng‘irot
“Shajarayi turk” asarini kim yozgan?|Abulg‘ozi|Bobur|Nodira
Shoira Nodira qaysi xonlikda yashagan?|Qo‘qon|Xiva|Buxoro
Kolumb Amerikaga qachon yetib borgan?|1492-yil|1776-yil|1380-yil
AQSH mustaqilligi qachon e’lon qilingan?|1776-yil|1492-yil|1914-yil
Buyuk fransuz inqilobi qachon boshlangan?|1789-yil|1689-yil|1917-yil
Bug‘ mashinasini kim takomillashtirgan?|Jeyms Uatt|Isaak Nyuton|Tomas Edison
Dunyoni birinchi aylanib chiqqan sayohatni kim boshlagan?|Magellan|Kolumb|Kuk
#t9
Rossiya qo‘shini Toshkentni qachon bosib olgan?|1865-yil|1917-yil|1801-yil
Turkiston general-gubernatorligi qachon tuzilgan?|1867-yil|1924-yil|1799-yil
Qo‘qon xonligi qachon tugatilgan?|1876-yil|1920-yil|1826-yil
“Padarkush” dramasini kim yozgan?|Behbudiy|Navoiy|Oybek
Andijon qo‘zg‘oloni (1898) rahbari kim bo‘lgan?|Dukchi eshon|Behbudiy|Shiroq
1916-yilgi qo‘zg‘olonga nima sabab bo‘lgan?|Mardikorlik|Zilzila|Yangi alifbo|Podsho farmoni bilan odamlar front orti ishlariga olingan.
Birinchi jahon urushi qachon boshlangan?|1914-yil|1939-yil|1905-yil
Birinchi jahon urushi qachon tugagan?|1918-yil|1945-yil|1925-yil
AQSHda qullik qaysi prezident davrida bekor qilingan?|Linkoln|Vashington|Ruzvelt
Jadidlar eng avvalo nimani isloh qilgan?|Maktabni|Flotni|Kalendarni
Germaniyani birlashtirgan kansler kim?|Bismark|Napoleon|Cherchill
Xiva xonligi Rossiyaga qachon qaram bo‘lgan?|1873-yil|1773-yil|1924-yil
#t10
Turkiston muxtoriyati qaysi shaharda e’lon qilingan?|Qo‘qon|Xiva|Termiz
O‘zbekiston SSR qachon tuzilgan?|1924-yil|1865-yil|1945-yil
O‘zbekiston poytaxti Toshkentga qachon ko‘chgan?|1930-yil|1966-yil|1991-yil|Undan oldin poytaxt Samarqand edi.
Ikkinchi jahon urushi qachon boshlangan?|1939-yil|1914-yil|1950-yil
Ikkinchi jahon urushi qachon tugagan?|1945-yil|1918-yil|1961-yil
Shomahmudovlar oilasi nima qilgan?|Yetimlarni boqqan|Zavod qurgan|Roman yozgan
Toshkentda kuchli zilzila qachon bo‘lgan?|1966-yil|1946-yil|1986-yil
Koinotga birinchi uchgan odam kim?|Yuriy Gagarin|Nil Armstrong|German Titov
Gagarin koinotga qachon uchgan?|1961-yil|1941-yil|1981-yil
BMT qachon tuzilgan?|1945-yil|1919-yil|1991-yil
Katta Farg‘ona kanali qachon qurilgan?|1939-yil|1899-yil|1979-yil
O‘zbek tiliga davlat tili maqomi qachon berilgan?|1989-yil|1924-yil|2005-yil
#t11
O‘zbekiston mustaqilligi qachon e’lon qilingan?|1991-yil 31-avgust|1992-yil 8-dekabr|1990-yil 1-may
O‘zbekiston BMTga qachon a’zo bo‘lgan?|1992-yil|1985-yil|2001-yil
So‘m milliy valuta sifatida qachon muomalaga kirgan?|1994-yil|1991-yil|2000-yil
O‘zbekistonning birinchi Prezidenti kim?|Islom Karimov|Shavkat Mirziyoyev|Sharof Rashidov
Yangi tahrirdagi Konstitutsiya qachon qabul qilingan?|2023-yil|2016-yil|2010-yil
Toshkentning 2200 yilligi qachon nishonlangan?|2009-yil|1999-yil|2019-yil
Shanxay hamkorlik tashkiloti qachon tuzilgan?|2001-yil|1981-yil|2015-yil
Berlin devori qachon qulagan?|1989-yil|1961-yil|2001-yil
Sovet Ittifoqi qachon tarqalgan?|1991-yil|1981-yil|2000-yil
Oyga birinchi qadam qo‘ygan odam kim?|Nil Armstrong|Yuriy Gagarin|Baz Oldrin
JARning birinchi qora tanli prezidenti kim?|Nelson Mandela|Kofi Annan|Barak Obama
Davlat bayrog‘imiz qachon qabul qilingan?|1991-yil|1989-yil|1995-yil`.split('\n#').map(b=>{const[k,...q]=b.trim().split('\n');return[k,q.map(l=>l.split('|'))]}));
