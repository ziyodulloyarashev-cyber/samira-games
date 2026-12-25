/* Tana ichiga sayohat savollari. Har qator: savol|to‘g‘ri javob|xato|xato.
   Bo‘lim nomi = a’zo raqami (1 og‘iz, 2 oshqozon, 3 ingichka ichak, 4 jigar, 5 yurak, 6 o‘pka, 7 buyrak, 8 miya)
   + daraja: a = 1-2-sinf, b = 3-4, c = 5-6, d = 7-8, e = 9-11. O‘yinda har bosqichda 3 ta savol chiqadi. */
const TSAV=Object.fromEntries(`1a
Ovqatni nima bilan chaynaymiz?|Tish|Quloq|Burun
Ovqatning ta’mini nima sezadi?|Til|Soch|Tirnoq
Tishni kuniga necha marta yuvamiz?|2 marta|Haftada 1 marta|Oyda 1 marta
Tish uchun nima zararli?|Ko‘p shirinlik|Suv|Sabzi
Bolalarda birinchi chiqadigan tishlar qanday ataladi?|Sut tishlar|Temir tishlar|Suv tishlar
#1b
Og‘izdagi ovqatni nima ho‘llaydi?|So‘lak|Qon|Ter
Qaysi tishlar ovqatni tishlab uzadi?|Kurak tishlar|Oziq tishlar|Aql tishlar
Qaysi tishlar ovqatni maydalab ezadi?|Oziq tishlar|Kurak tishlar|Qoziq tishlar
Tishni nima chiritadi?|Bakteriyalar ajratgan kislota|Toza suv|Havo
Sut tishlar o‘rniga nima chiqadi?|Doimiy tishlar|Yana sut tishlar|Hech narsa
#1c
Tishning ustini qoplagan qattiq qavat nima?|Emal|Teri|Tog‘ay
Bolada nechta sut tish bo‘ladi?|20 ta|32 ta|12 ta
Katta odamda ko‘pi bilan nechta tish bo‘ladi?|32 ta|20 ta|40 ta
Yutilgan ovqat og‘izdan keyin qayerga tushadi?|Qizilo‘ngachga|O‘pkaga|Buyrakka
So‘lak qayerda ishlab chiqariladi?|So‘lak bezlarida|Tishlarda|Tilning uchida
#1d
So‘lakdagi ferment qaysi moddani parchalay boshlaydi?|Kraxmalni|Yog‘ni|Tuzni
Yutganda havo yo‘lini nima yopadi?|Hiqildoq usti tog‘ayi|Til uchi|Milk
Tish toji ichidagi asosiy qattiq modda nima?|Dentin|Mushak|Yog‘
So‘lakdagi lizotsim nima qiladi?|Bakteriyalarga qarshi kurashadi|Tishni oqartiradi|Yog‘ni eritadi
Ovqat qizilo‘ngachda qanday siljiydi?|Mushaklar to‘lqinsimon qisqaradi|Faqat o‘z og‘irligi bilan|Havo bosimi bilan
#1e
So‘lakdagi kraxmalni parchalovchi ferment qaysi?|Amilaza|Pepsin|Lipaza
Tish emali asosan qaysi mineraldan iborat?|Gidroksiapatit|Kvars|Osh tuzi
Kraxmal amilaza ta’sirida asosan nimaga parchalanadi?|Maltozaga|Aminokislotaga|Glitseringa
Amilaza qanday muhitda yaxshi ishlaydi?|Neytralga yaqin|Kuchli kislotali|Kuchli ishqoriy
Odamda nechta juft yirik so‘lak bezi bor?|3 juft|1 juft|6 juft
#2a
Yutgan ovqatimiz qayerga tushadi?|Oshqozonga|Miyaga|Yurakka
Oshqozon qayerda joylashgan?|Qorinda|Boshda|Qo‘lda
Och qolsak, nima guldiraydi?|Qorin|Tizza|Quloq
Meva yeyishdan oldin nima qilamiz?|Yuvamiz|Yerga tashlaymiz|Artmasdan yeymiz
Ovqatni qanday yeyish foydali?|Yaxshi chaynab|Chaynamay yutib|Yugurib turib
#2b
Oshqozon nima ish qiladi?|Ovqatni hazm qiladi|Nafas oladi|Qon haydaydi
Oshqozon nimaga o‘xshaydi?|Xaltachaga|G‘ildirakka|Tayoqqa
Oshqozondagi shira qanday?|Nordon, kislotali|Shirin|Mazasiz suv
Oshqozon devori nimadan tuzilgan?|Mushaklardan|Suyakdan|Tishdan
Ovqat oshqozondan keyin qayerga o‘tadi?|Ingichka ichakka|O‘pkaga|Og‘izga
#2c
Oshqozon shirasida qaysi kislota bor?|Xlorid kislota|Limon kislota|Sirka kislota
Oshqozonni o‘z shirasidan nima saqlaydi?|Shilliq qavat|Suyak|Soch
Oshqozon kislotasi mikroblarga nima qiladi?|Ko‘pini o‘ldiradi|Ko‘paytiradi|Hech narsa qilmaydi
Oshqozon qaysi sistemaga kiradi?|Ovqat hazm qilish|Nafas olish|Asab
Oshqozon ovqatni qanday aralashtiradi?|Mushaklari qisqarib|Tishlari bilan|Shamol bilan
#2d
Oshqozonda qaysi modda parchalana boshlaydi?|Oqsil|Kletchatka|Suv
Oshqozondagi oqsilni parchalovchi ferment qaysi?|Pepsin|Amilaza|Insulin
Ovqat oshqozonda odatda qancha turadi?|Bir necha soat|Bir necha soniya|Bir hafta
Oshqozondan keyin ichakning qaysi qismi keladi?|O‘n ikki barmoqli ichak|Yo‘g‘on ichak|To‘g‘ri ichak
Oshqozon devoridagi mushak qanday?|Silliq mushak|Skelet mushagi|Yurak mushagi
#2e
Oshqozon shirasining pH qiymati qaysiga yaqin?|1,5–3|7–8|10–12
Pepsin qaysi faolsiz moddadan hosil bo‘ladi?|Pepsinogendan|Glikogendan|Fibrinogendan
Xlorid kislotani oshqozonning qaysi hujayralari ajratadi?|Parietal hujayralar|Neyronlar|Eritrotsitlar
Oshqozon yarasiga ko‘pincha qaysi bakteriya sabab bo‘ladi?|Helicobacter pylori|Sut kislota bakteriyasi|Azotobakter
Pepsin oqsilni nimalarga parchalaydi?|Peptidlarga|Yog‘ kislotalarga|Glyukozaga
#3a
Ichak qayerda joylashgan?|Qorinda|Boshda|Oyoqda
Kuch olish uchun nima qilamiz?|Foydali ovqat yeymiz|Ovqat yemaymiz|Faqat konfet yeymiz
Qaysi ovqat foydaliroq?|Olma|Chips|Saqich
Ovqatdan oldin nimani yuvamiz?|Qo‘lni|Poyabzalni|Sumkani
Qaysi biri ichimlik sifatida eng foydali?|Toza suv|Gazli shirin suv|Muzdek limonad
#3b
Ovqatdagi foydali moddalar ichakdan qayerga o‘tadi?|Qonga|Tishga|Sochga
Qaysi ichak uzunroq?|Ingichka ichak|Yo‘g‘on ichak|Ikkalasi teng
Ingichka ichakdan keyin nima keladi?|Yo‘g‘on ichak|Oshqozon|Og‘iz
Sabzavot va mevada nima ko‘p?|Vitamin|Temir mix|Benzin
Ichakda foydali bakteriyalar bormi?|Ha, juda ko‘p|Yo‘q|Faqat 1 ta
#3c
Ingichka ichak ichidagi mayda tukchalar qanday ataladi?|Vorsinkalar|Kipriklar|Tirnoqlar
Vorsinkalar nima qiladi?|Oziq moddalarni so‘radi|Ovqatni chaynaydi|Havo tortadi
Yo‘g‘on ichakda asosan nima so‘riladi?|Suv|Oqsil|Kislorod
Katta odamda ingichka ichak uzunligi taxminan qancha?|6 metr|60 santimetr|60 metr
Qaysi modda organizmga asosan qurilish ashyosi bo‘ladi?|Oqsil|Tuz|Suv bug‘i
#3d
Oqsillar nimalarga parchalanib so‘riladi?|Aminokislotalarga|Glyukozaga|Yog‘ kislotalarga
O‘n ikki barmoqli ichakka qaysi bez shira quyadi?|Oshqozonosti bezi|Qalqonsimon bez|Ter bezi
Yog‘larni mayda tomchilarga nima ajratadi?|O‘t suyuqligi|So‘lak|Siydik
Ko‘r ichakning o‘simtasi qanday ataladi?|Appendiks|Alveola|Aorta
Ozuqadagi kletchatka nimaga yordam beradi?|Ichak yaxshi ishlashiga|Ko‘z rangini o‘zgartirishga|Nafasni to‘xtatishga
#3e
Yog‘larni parchalaydigan ferment qaysi?|Lipaza|Amilaza|Pepsin
Parchalangan yog‘larning ko‘pi avval qayerga so‘riladi?|Limfa tomirlariga|Buyrak naychasiga|Alveolaga
Tripsin nimani parchalaydi?|Oqsilni|Kraxmalni|Yog‘ni
Ichak hujayralaridagi mikrovorsinkalar nimani oshiradi?|So‘rish yuzasini|Tana haroratini|Qon bosimini
Glyukoza ichak vorsinkasidan qayerga o‘tadi?|Qon kapillyarlariga|O‘t pufagiga|Limfa tuguniga
#4a
Jigar tananing qayerida?|Qorinning yuqorisida|Boshida|Oyog‘ida
Jigar tananing qismimi?|Ha, ichki a’zo|Yo‘q, kiyim|Yo‘q, o‘yinchoq
Qon qanday rangda?|Qizil|Ko‘k|Yashil
Notanish dorini nima qilamiz?|Tegmaymiz, kattalarga aytamiz|Yeymiz|Do‘stimizga beramiz
Sog‘lom bo‘lish uchun nima kerak?|Harakat va uyqu|Doim yotish|Uxlamaslik
#4b
Jigar tananing qaysi tomonida?|O‘ng tomonida|Faqat chap qo‘lda|Bo‘yinda
Jigar nimani tozalaydi?|Qonni|Tishni|Tirnoqni
Jigar qanday a’zo?|Katta ichki a’zo|Suyak|Eng kichik a’zo
Jigar ishlab chiqargan suyuqlik nima?|O‘t|So‘lak|Ko‘z yoshi
O‘t suyuqligi nimani hazm qilishga yordam beradi?|Yog‘ni|Suvni|Havoni
#4c
O‘t suyuqligi qayerda to‘planadi?|O‘t pufagida|Siydik pufagida|Oshqozonda
Tanadagi eng katta ichki a’zo qaysi?|Jigar|Yurak|Buyrak
Jigar zaharli moddalarni nima qiladi?|Zararsizlantiradi|Ko‘paytiradi|O‘pkaga yuboradi
Jigar nimani zaxira qilib saqlaydi?|Shakarni (glikogen holida)|Havoni|Ovqat bo‘laklarini
Jigar o‘t suyuqligini qayerga yuboradi?|O‘n ikki barmoqli ichakka|O‘pkaga|Miyaga
#4d
Jigarda glyukoza qaysi modda holida saqlanadi?|Glikogen|Kraxmal|Sellyuloza
Ichakdan kelgan qon jigarga qaysi tomir orqali kiradi?|Qopqa vena|Aorta|O‘pka venasi
Jigarni yallig‘lantiradigan kasallik qaysi?|Gepatit|Angina|Bronxit
Jigar hujayralari qanday ataladi?|Gepatotsitlar|Neyronlar|Trombotsitlar
Jigarning qanday noyob xususiyati bor?|Bir qismi olinsa, qayta o‘sadi|O‘zi nafas oladi|Suyakka aylanadi
#4e
Jigar zaharli ammiakni qaysi moddaga aylantiradi?|Mochevinaga|Glyukozaga|Kislorodga
Qondagi glyukoza kamayganda jigarga qaysi gormon ta’sir qiladi?|Glyukagon|Melatonin|Kalsitonin
Qaysi gormon glyukozaning glikogenga aylanishini kuchaytiradi?|Insulin|Adrenalin|Glyukagon
O‘t rangini beruvchi bilirubin nimadan hosil bo‘ladi?|Gemoglobindan|Insulindan|Glikogendan
Jigardagi qo‘riqchi makrofaglar qanday ataladi?|Kupfer hujayralari|Osteotsitlar|Mikrogliya
#5a
Yurak tananing qayerida?|Ko‘krakda|Boshda|Oyoqda
Yurak nima qiladi?|Qon haydaydi|Ovqat chaynaydi|Hid biladi
Yugursak, yurak qanday uradi?|Tezroq|To‘xtaydi|Sekinroq
Yurak urishini nima bilan eshitamiz?|Quloq|Til|Burun
Yurak uchun nima foydali?|Yugurish va o‘ynash|Doim o‘tirish|Kech uxlash
#5b
Qon tanada nimalarning ichida oqadi?|Qon tomirlarida|Suyakda|Sochda
Yurakning kattaligi taxminan nimaga teng?|O‘z mushtimizga|Boshimizga|Tirnog‘imizga
Bilakda sezilgan urish nima?|Tomir urishi (puls)|Nafas|Hiqichoq
Yurak uxlaganda ham ishlaydimi?|Ha, doim ishlaydi|Yo‘q, dam oladi|Faqat kunduzi
Yurak nimadan tuzilgan?|Mushakdan|Suyakdan|Yog‘ochdan
#5c
Odam yuragi nechta kameradan iborat?|4 ta|2 ta|3 ta
Yurakdan qonni olib ketadigan tomir qaysi?|Arteriya|Vena|Kapillyar
Qonni yurakka olib keladigan tomir qaysi?|Vena|Arteriya|Aorta
Eng ingichka qon tomirlari qaysi?|Kapillyarlar|Venalar|Arteriyalar
Katta odamda yurak tinch holatda daqiqada taxminan necha marta uradi?|60–100|10–20|200–300
#5d
Yurak klapanlari nima uchun kerak?|Qonni orqaga qaytarmaslik uchun|Qonni isitish uchun|Havo olish uchun
Eng yirik arteriya qaysi?|Aorta|O‘pka arteriyasi|Uyqu arteriyasi
Katta qon aylanish doirasi yurakning qaysi qismidan boshlanadi?|Chap qorinchadan|O‘ng qorinchadan|O‘ng bo‘lmachadan
Kichik qon aylanish doirasi qaysi a’zodan o‘tadi?|O‘pkadan|Jigardan|Buyrakdan
Kislorodni tashiydigan qon hujayrasi qaysi?|Eritrotsit|Leykotsit|Trombotsit
#5e
Yurak ritmini boshlab beradigan tugun qaysi?|Sinus tuguni|Limfa tuguni|Asab tolasi
Chap bo‘lmacha va chap qorincha orasida qaysi klapan bor?|Ikki tavaqali (mitral)|Uch tavaqali|Aorta klapani
O‘pka arteriyasida qanday qon oqadi?|Venoz (kislorodi kam)|Arterial (kislorodga boy)|Limfa
Yurakning o‘ziga qonni qaysi tomirlar beradi?|Toj arteriyalar|O‘pka venalari|Kovak venalar
Qorinchalar qisqarishi qanday ataladi?|Sistola|Diastola|Pauza
#6a
Nima bilan nafas olamiz?|Burun va o‘pka|Qo‘l va oyoq|Ko‘z va quloq
Nafas olganda ichimizga nima kiradi?|Havo|Tuproq|Suv
Odamda nechta o‘pka bor?|2 ta|5 ta|10 ta
Aksa urganda og‘izni nima bilan yopamiz?|Tirsak yoki salfetka bilan|Hech narsa bilan|Daftar bilan
Qayerdagi havo tozaroq?|Bog‘da|Tutunli joyda|Changli yo‘lda
#6b
Nafas olish uchun havodagi qaysi gaz kerak?|Kislorod|Tutun|Chang
Nafas chiqarganda qaysi gaz ko‘proq chiqadi?|Karbonat angidrid|Vodorod|Geliy
Nega burundan nafas olish foydali?|Havo iliydi va tozalanadi|Havo soviydi|Ovqat hazm bo‘ladi
O‘pka qayerda joylashgan?|Ko‘krak qafasida|Qorin pastida|Boshda
Bizga kislorod chiqarib beradigan tirik mavjudotlar qaysi?|O‘simliklar|Mushuklar|Qushlar
#6c
O‘pkadagi mayda havo pufakchalari qanday ataladi?|Alveolalar|Vorsinkalar|Kameralar
Nafas olishda yordam beradigan yassi mushak qaysi?|Diafragma|Til|Bolder mushagi
Kekirdak nimalarga bo‘linadi?|Ikki bronxga|To‘rt venaga|Uch ichakka
O‘pkani nima himoya qilib turadi?|Qovurg‘alar|Bosh suyagi|Tishlar
Chekish birinchi navbatda qaysi a’zoga katta zarar yetkazadi?|O‘pkaga|Tirnoqqa|Sochga
#6d
Alveoladan qonga qaysi gaz o‘tadi?|Kislorod|Karbonat angidrid|Azot oksidi
Ovoz hosil bo‘ladigan a’zo qaysi?|Hiqildoq|Bronx|Alveola
Nafas olganda diafragma qanday harakat qiladi?|Pastga tushadi|Yuqoriga ko‘tariladi|Qimirlamaydi
Kekirdakni ochiq holda nima ushlab turadi?|Tog‘ay halqalar|Suyaklar|Tishlar
O‘ng o‘pka nechta bo‘lakdan iborat?|3 ta|2 ta|5 ta
#6e
Gazlar alveola devoridan qanday o‘tadi?|Diffuziya yo‘li bilan|Osmos yo‘li bilan|Fagotsitoz yo‘li bilan
Alveolalar yopishib qolmasligini nima ta’minlaydi?|Surfaktant|Pepsin|Gemoglobin
Kislorod qonda asosan nimaga birikib tashiladi?|Gemoglobinga|Glikogenga|Fibringa
Nafas markazi miyaning qaysi qismida?|Uzunchoq miyada|Miyachada|Peshana bo‘lagida
O‘pkaning tiriklik sig‘imi qaysi asbob bilan o‘lchanadi?|Spirometr|Tonometr|Termometr
#7a
Suvni nima uchun ichamiz?|Tanamizga suv kerak|Soch bo‘yash uchun|O‘ynash uchun
Issiqda chanqasak, nima ichamiz?|Toza suv|Dengiz suvi|Siyoh
Hojatxonadan keyin nima qilamiz?|Qo‘lni sovunlab yuvamiz|Darrov ovqat yeymiz|Uxlaymiz
Terlaganda tanadan nima chiqadi?|Suv va tuz|Shakar|Sut
Buyrak nima?|Ichki a’zo|O‘yinchoq|Meva
#7b
Odamda odatda nechta buyrak bor?|2 ta|1 ta|4 ta
Buyrak nima qiladi?|Qonni tozalaydi|Ovqat chaynaydi|Hid sezadi
Buyrak shakli nimaga o‘xshaydi?|Loviyaga|Yulduzga|G‘ishtga
Buyrakda nima hosil bo‘ladi?|Siydik|So‘lak|Ko‘z yoshi
Buyraklar qayerda joylashgan?|Bel tomonda|Bo‘yinda|Tizzada
#7c
Siydik buyrakdan chiqib qayerda to‘planadi?|Siydik pufagida|O‘t pufagida|Oshqozonda
Buyraklar qaysi sistemaga kiradi?|Ayirish sistemasi|Nafas sistemasi|Asab sistemasi
Buyrakdan tashqari yana qaysi a’zo tuz va suv chiqaradi?|Teri|Suyak|Tish
Siydikning ko‘p qismi nimadan iborat?|Suvdan|Qondan|Yog‘dan
Buyrakka tozalash uchun nima keladi?|Qon|Havo|Ovqat
#7d
Buyrakning eng kichik ish birligi qaysi?|Nefron|Neyron|Alveola
Siydik buyrakdan pufakka qaysi yo‘l bilan boradi?|Siydik nayi|Kekirdak|Qizilo‘ngach
Sog‘lom odamning siydigida nima bo‘lmasligi kerak?|Glyukoza|Suv|Mochevina
Buyrakning tashqi qavati qanday ataladi?|Po‘stloq qavat|Emal|Shox qavat
Siydik bilan chiqadigan asosiy chiqindi modda qaysi?|Mochevina|Kislorod|Kraxmal
#7e
Qon nefronning qaysi qismida filtrlanadi?|Kapillyarlar koptokchasida|Genle qovuzlog‘ida|Siydik nayida
Suvning qayta so‘rilishini kuchaytiruvchi gormon qaysi?|Vazopressin (ADG)|Insulin|Tiroksin
Birlamchi siydik kuniga taxminan qancha hosil bo‘ladi?|150–180 litr|1–2 litr|10–15 litr
Birlamchi siydikdagi glyukoza sog‘lom odamda qayerga ketadi?|Qonga qayta so‘riladi|Siydik bilan chiqadi|O‘tga aylanadi
Bitta buyrakda taxminan qancha nefron bor?|1 million|1 ming|1 milliard
#8a
Nima bilan o‘ylaymiz?|Miya|Tirsak|Tovon
Miya qayerda joylashgan?|Boshda|Qorinda|Qo‘lda
Miya dam olishi uchun nima kerak?|Uyqu|Shovqin|Uzoq multfilm
Velosipedda boshni nima himoya qiladi?|Shlem|Ro‘molcha|Ko‘zoynak
Miyani nima yaxshi mashq qildiradi?|Kitob o‘qish|Zerikish|Uxlamaslik
#8b
Miyani nima himoya qiladi?|Bosh suyagi|Qovurg‘a|Tizza
Issiq narsaga tegsak, nega qo‘limizni tortamiz?|Asab signal beradi|Shamol esadi|Qo‘l o‘zi bilmaydi
Nechta sezgi a’zomiz bor?|5 ta|2 ta|10 ta
Ko‘rganimizni qaysi a’zo tushunib oladi?|Miya|Jigar|O‘pka
O‘quvchi bola bir kechada qancha uxlashi kerak?|9–12 soat|3–4 soat|5–6 soat
#8c
Asab hujayrasi qanday ataladi?|Neyron|Nefron|Eritrotsit
Umurtqa pog‘onasi ichida nima joylashgan?|Orqa miya|Bosh miya|Yurak
Muvozanatni miyaning qaysi qismi boshqaradi?|Miyacha|Peshana|Til
Bosh miya nechta yarimshardan iborat?|2 ta|3 ta|6 ta
Xabarlar miyadan mushaklarga nima orqali boradi?|Asab tolalari|Ichak|Sochlar
#8d
Tashqi ta’sirga asab sistemasining javobi nima deyiladi?|Refleks|Hazm|Filtr
Ko‘rish markazi miyaning qaysi bo‘lagida?|Ensa bo‘lagida|Peshana bo‘lagida|Chakka bo‘lagida
Markaziy asab sistemasiga nimalar kiradi?|Bosh miya va orqa miya|Yurak va o‘pka|Qo‘l va oyoq
Shartli reflekslarni itlarda kim o‘rgangan?|Ivan Pavlov|Isaak Nyuton|Lui Paster
Nafas va yurak urishini miyaning qaysi qismi boshqaradi?|Uzunchoq miya|Yarimsharlar po‘stlog‘i|Miyacha
#8e
Ikki neyron tutashgan joy qanday ataladi?|Sinaps|Akson|Dendrit
Impulsni neyron tanasidan olib ketadigan o‘simta qaysi?|Akson|Dendrit|Sinaps
Akson atrofidagi qobiq qanday vazifani bajaradi?|Impulsni tezlashtiradi|Qon ishlab chiqaradi|Ovqat hazm qiladi
Sinapsda xabarni nima tashiydi?|Neyromediator|Gemoglobin|Pepsin
Gipofiz bezi asosan nima ishlab chiqaradi?|Gormonlar|Fermentli so‘lak|O‘t suyuqligi`.split('\n#').map(b=>{const[k,...l]=b.split('\n');return[k.trim(),l.map(s=>s.split('|'))]}));
