// yig.py yasaydi, qo'lda o'zgartirilmaydi. Manba: bilim-jangi/rus.js va savollar.js
const SAV=(()=>{
// Ruscha. Harflar: [harf, ovoz uchun nomi, o‘zbekcha nomi]
const RUS_HARF=[['Аа','а','a'],['Бб','бэ','be'],['Вв','вэ','ve'],['Гг','гэ','ge'],['Дд','дэ','de'],['Ее','е','ye'],['Ёё','ё','yo'],['Жж','жэ','je'],['Зз','зэ','ze'],['Ии','и','i'],['Йй','и краткое','qisqa y'],['Кк','ка','ka'],['Лл','эль','el'],['Мм','эм','em'],['Нн','эн','en'],['Оо','о','o'],['Пп','пэ','pe'],['Рр','эр','er'],['Сс','эс','es'],['Тт','тэ','te'],['Уу','у','u'],['Фф','эф','ef'],['Хх','ха','xa'],['Цц','цэ','se (ц)'],['Чч','че','che'],['Шш','ша','sha'],['Щщ','ща','shcha'],['Ъъ','твёрдый знак','ayirish belgisi'],['Ыы','ы','qattiq i'],['Ьь','мягкий знак','yumshatish belgisi'],['Ээ','э','e'],['Юю','ю','yu'],['Яя','я','ya']];
// So‘zlar: [rasm, ruscha, o‘zbekcha, misol gap]
const RUS={
 'Hayvonlar':[['🐱','кошка','mushuk'],['🐶','собака','kuchuk'],['🐟','рыба','baliq'],['🐦','птица','qush'],['🐰','заяц','quyon'],['🐴','лошадь','ot'],['🐮','корова','sigir'],['🐻','медведь','ayiq'],['🦁','лев','sher'],['🐵','обезьяна','maymun']],
 'Ovqatlar':[['🍎','яблоко','olma'],['🍌','банан','banan'],['🍇','виноград','uzum'],['🍋','лимон','limon'],['🥚','яйцо','tuxum'],['🍞','хлеб','non'],['🥛','молоко','sut'],['🧀','сыр','pishloq'],['🍰','торт','tort'],['🥕','морковь','sabzi']],
 'Ranglar':[['#e8322e','красный','qizil'],['#2f7bff','синий','ko‘k'],['#2fb344','зелёный','yashil'],['#ffd91f','жёлтый','sariq'],['#23232b','чёрный','qora'],['#ffffff','белый','oq'],['#ff8fc0','розовый','pushti'],['#ff8a1f','оранжевый','to‘q sariq'],['#8a3fd1','фиолетовый','binafsharang'],['#8a5230','коричневый','jigarrang']],
 'Sonlar':[['1','один','bir'],['2','два','ikki'],['3','три','uch'],['4','четыре','to‘rt'],['5','пять','besh'],['6','шесть','olti'],['7','семь','yetti'],['8','восемь','sakkiz'],['9','девять','to‘qqiz'],['10','десять','o‘n']],
 'Kiyimlar':[['👗','платье','ko‘ylak'],['👖','джинсы','jinsi shim'],['🧦','носки','paypoq'],['🧣','шарф','sharf'],['🧤','перчатки','qo‘lqop'],['👟','кроссовки','krossovka'],['🧢','кепка','kepka'],['🧥','пальто','palto'],['👓','очки','ko‘zoynak'],['👕','футболка','futbolka']],
 'Tana':[['👁️','глаз','ko‘z'],['👂','ухо','quloq'],['👃','нос','burun'],['👄','рот','og‘iz'],['🦷','зуб','tish'],['✋','рука','qo‘l'],['🦵','нога','oyoq'],['👅','язык','til'],['❤️','сердце','yurak'],['🧠','мозг','miya']],
 'Narsalar':[['📖','книга','kitob'],['⚽','мяч','to‘p'],['🚗','машина','mashina'],['🏠','дом','uy'],['🔑','ключ','kalit'],['⏰','часы','soat'],['✏️','карандаш','qalam'],['🚪','дверь','eshik'],['🎒','рюкзак','sumka'],['🎁','подарок','sovg‘a']],
 'Tabiat':[['☀️','солнце','quyosh'],['🌙','луна','oy'],['⭐','звезда','yulduz'],['🌳','дерево','daraxt'],['🌸','цветок','gul'],['🌧️','дождь','yomg‘ir'],['❄️','снег','qor'],['🔥','огонь','olov'],['☁️','облако','bulut'],['🌈','радуга','kamalak']],
 'Oila':[['👩','мама','ona'],['👨','папа','ota'],['👵','бабушка','buvi'],['👴','дедушка','bobo'],['','брат','aka-uka'],['','сестра','opa-singil'],['','сын','o‘g‘il'],['','дочь','qiz farzand'],['👶','малыш','chaqaloq'],['','друг','do‘st']],
 'Maktab':[['🏫','школа','maktab'],['👩‍🏫','учитель','o‘qituvchi'],['📓','тетрадь','daftar'],['🖊️','ручка','ruchka'],['📏','линейка','chizg‘ich'],['✂️','ножницы','qaychi'],['🎨','краски','bo‘yoqlar'],['💻','компьютер','kompyuter'],['🗺️','карта','xarita'],['🔔','звонок','qo‘ng‘iroq']],
 'Transport va joylar':[['🚌','автобус','avtobus'],['🚂','поезд','poyezd'],['✈️','самолёт','samolyot'],['🚲','велосипед','velosiped'],['🚕','такси','taksi'],['🏥','больница','kasalxona'],['🏞️','парк','bog‘'],['🏪','магазин','do‘kon'],['🌉','мост','ko‘prik'],['🦒','зоопарк','hayvonot bog‘i']],
 'Kasblar':[['👨‍⚕️','врач','shifokor'],['👨‍🍳','повар','oshpaz'],['👨‍✈️','лётчик','uchuvchi'],['👨‍🌾','фермер','dehqon'],['👩‍🎤','певица','qo‘shiqchi'],['👷','строитель','quruvchi'],['👮','полицейский','politsiyachi'],['👨‍🚒','пожарный','o‘t o‘chiruvchi'],['👨‍🎨','художник','rassom'],['👩‍🔬','учёный','olim']],
 'Uy':[['','комната','xona','Моя _ большая и светлая, в ней есть кровать.'],['','кухня','oshxona','Мама готовит обед, у нас большая _.'],['','окно','deraza','Закрой _, на улице холодно.'],['','стол','stol','Мы ставим тарелки на _.'],['','стул','stul','Садись на этот _.'],['','кровать','karavot','Я ложусь спать, моя _ мягкая.'],['','лампа','chiroq','Вечером на столе горит _.'],['','зеркало','ko‘zgu','Я смотрю в _ и вижу себя.'],['','ковёр','gilam','На полу лежит красивый _.'],['','холодильник','muzlatkich','Поставь молоко в _.']],
 'Harakatlar':[['','читать','o‘qimoq','Я люблю _ книги.'],['','писать','yozmoq','Я учусь _ буквы ручкой.'],['','играть','o‘ynamoq','Дети любят _ в футбол.'],['','спать','uxlamoq','Уже ночь, пора _.'],['','есть','yemoq','Я голодный и хочу _ суп.'],['','пить','ichmoq','Мне жарко, я хочу _ воду.'],['','бежать','yugurmoq','Мы опаздываем, надо быстро _.'],['','плавать','suzmoq','Летом мы ходим _ в бассейн.'],['','петь','kuylamoq','Мама любит _ песни.'],['','рисовать','rasm chizmoq','Дай мне краски, я хочу _.']],
 'Sifatlar':[['','большой','katta','Слон очень _.'],['','маленький','kichik','Муравей очень _.'],['','новый','yangi','Папа вчера купил _ телефон.'],['','старый','eski','Этому дому сто лет, он _.'],['','быстрый','tez','Самый _ бегун пришёл первым.'],['','красивый','chiroyli','Какой _ цветок!'],['','холодный','sovuq','Лёд _.'],['','горячий','issiq','Осторожно, чай очень _!'],['','чистый','toza','Я помыл пол, теперь он _.'],['','вкусный','mazali','Этот торт очень _.']],
 'Iboralar':[['','спасибо','rahmat','_ за подарок!'],['','пожалуйста','iltimos','Дайте, _, воды.'],['','здравствуйте','assalomu alaykum','_! Как вас зовут?'],['','до свидания','xayr','Я ухожу домой. _!'],['','доброе утро','xayrli tong','Солнце встало. _!'],['','спокойной ночи','xayrli tun','Я иду спать. _!'],['','извините','kechirasiz','_, я опоздал.'],['','да','ha','Дважды два – четыре? _!'],['','нет','yo‘q','Рыбы умеют летать? Конечно, _!'],['','хорошо','yaxshi','Как дела? – _!']],
 'Vaqt':[['','день','kun','Наступил новый _, солнце встало.'],['','ночь','tun','На небе луна, уже _.'],['','утро','ertalab','Доброе _! Пора вставать.'],['','вечер','kechqurun','Добрый _! Мы садимся ужинать.'],['','неделя','hafta','Семь дней – это _.'],['','месяц','oy (30 kun)','Январь – это первый _ года.'],['','год','yil','Двенадцать месяцев – это _.'],['','сегодня','bugun','Какой _ день недели?'],['','вчера','kecha','Мы ходили в кино _.'],['','завтра','ertaga','Мы пойдём в кино _.']],
 'Shahar':[['','город','shahar','Ташкент – большой _.'],['','улица','ko‘cha','На нашем доме написано: _ Навои, дом 5.'],['','рынок','bozor','Мы идём на _ за фруктами.'],['','аптека','dorixona','Лекарства продаёт _.'],['','библиотека','kutubxona','Книги можно взять домой, если рядом есть _.'],['','музей','muzey','Мы идём в _ смотреть старинные вещи.'],['','театр','teatr','Мы купили билеты в _ на спектакль.'],['','вокзал','vokzal','Поезд приехал на _.'],['','банк','bank','Деньги можно положить в _.'],['','светофор','svetofor','Стой! Горит красный _.']],
 'His-tuyg‘ular':[['','радость','quvonch','Она смеётся от счастья, это большая _.'],['','страх','qo‘rquv','Он боится темноты, это _.'],['','весело','quvnoq','На празднике всем было _, мы пели и танцевали.'],['','грустно','g‘amgin','Друг уехал, и мне _.'],['','скучно','zerikarli','Делать нечего, мне _.'],['','страшно','qo‘rqinchli','В тёмном лесу мне _.'],['','больно','og‘riqli','Я упал, мне очень _.'],['','интересно','qiziqarli','Расскажи дальше, мне очень _!'],['','любовь','muhabbat','Мама обнимает ребёнка: это _.'],['','дружба','do‘stlik','Друзья помогают друг другу: это _.']],
 'Fe’llar':[['','работать','ishlamoq','Папа идёт _ на завод.'],['','учиться','o‘qimoq (maktabda)','Дети идут в школу _.'],['','помогать','yordam bermoq','Надо _ маме по дому.'],['','покупать','sotib olmoq','Мы идём в магазин _ хлеб.'],['','открыть','ochmoq','Возьми ключ, чтобы _ дверь.'],['','слушать','tinglamoq','Я люблю _ музыку.'],['','смотреть','tomosha qilmoq','Вечером мы будем _ телевизор.'],['','говорить','gapirmoq','Малыш учится _ первые слова.'],['','ждать','kutmoq','Автобуса нет, надо ещё _.'],['','отвечать','javob bermoq','Учитель спрашивает, а ученик должен _.']],
 'Sayohat':[['','паспорт','pasport','На границе покажите _.'],['','билет','chipta','Я купил _ на поезд.'],['','чемодан','chamadon','Положи одежду в _.'],['','гостиница','mehmonxona','Туристам нужна _, чтобы ночевать.'],['','аэропорт','aeroport','Самолёт прилетел в _.'],['','море','dengiz','Летом мы плаваем и ныряем, потому что рядом _.'],['','гора','tog‘','Эверест – самая высокая _.'],['','река','daryo','Амударья – это длинная _.'],['','остров','orol','Вокруг воды много, а посередине _.'],['','турист','sayyoh','Этот _ приехал посмотреть Самарканд.']],
 'Ob-havo':[['','зима','qish','Идёт снег, холодно: наступила _.'],['','весна','bahor','Навруз! Пришла _.'],['','лето','yoz','Июнь, июль и август – это _.'],['','осень','kuz','Листья падают, дети идут в школу: наступила _.'],['','ветер','shamol','Сильный _ сорвал с меня шапку.'],['','гроза','momaqaldiroq','Гремит гром, сверкает молния: это _.'],['','туман','tuman','Ничего не видно вокруг: густой _.'],['','мороз','ayoz','На улице минус двадцать, сильный _!'],['','жара','jazirama','На улице плюс сорок, ужасная _!'],['','погода','ob-havo','Какая сегодня _?']],
 'O‘qish va ish':[['','урок','dars','Звонок! Начинается _ математики.'],['','экзамен','imtihon','Завтра я сдаю важный _.'],['','вопрос','savol','Учитель задал мне трудный _.'],['','ответ','javob','Я знаю правильный _ на этот вопрос.'],['','ошибка','xato','В этом слове есть одна _.'],['','оценка','baho','Пять – это отличная _.'],['','зарплата','maosh','Деньги за месяц работы – это _.'],['','начальник','boshliq','Всеми работниками руководит _.'],['','знание','bilim','Пословица говорит: _ – сила.'],['','опыт','tajriba','Он работает двадцать лет, у него большой _.']],
 'Muloqot':[['','согласен','roziman','Ты прав, я с тобой _.'],['','уверен','ishonchim komil','Я точно знаю, я в этом _.'],['','потому что','chunki','Я не пришёл, _ болел.'],['','поэтому','shuning uchun','Я болел, _ не пришёл.'],['','например','masalan','Я люблю фрукты, _ яблоки и груши.'],['','мнение','fikr','Скажи, какое у тебя _ об этом фильме?'],['','совет','maslahat','Дай мне хороший _, что мне делать?'],['','разговор','suhbat','У нас был долгий _ по телефону.'],['','правда','haqiqat','Он не обманывает, это чистая _.'],['','обещание','va’da','Он дал слово и выполнил своё _.']],
 'Jamiyat':[['','страна','davlat','Узбекистан – красивая _.'],['','народ','xalq','Узбекский _ очень гостеприимный.'],['','закон','qonun','Все люди должны соблюдать _.'],['','мир','tinchlik','Война закончилась, наступил _.'],['','свобода','erkinlik','Птица вылетела из клетки, теперь у неё есть _.'],['','право','huquq','Каждый ребёнок имеет _ на учёбу.'],['','культура','madaniyat','Музыка, танцы и книги – это наша _.'],['','история','tarix','У Самарканда древняя и богатая _.'],['','общество','jamiyat','Все люди вместе – это _.'],['','будущее','kelajak','Дети – это наше _.']],
 'Fan va dunyo':[['','наука','fan','Физика – это очень интересная _.'],['','опасность','xavf','Осторожно, там огонь! Это большая _.'],['','энергия','energiya','Солнце даёт нам свет, и это чистая _.'],['','природа','tabiat','Лес, реки и горы – это _.'],['','планета','sayyora','Земля – наша _.'],['','открытие','kashfiyot','Учёный сделал важное _.'],['','здоровье','sog‘liq','Спорт укрепляет _.'],['','воздух','havo','Мы дышим, нам нужен свежий _.'],['','проблема','muammo','У нас есть трудная _, и её надо решить.'],['','решение','yechim','Мы долго думали и нашли правильное _.']]
};

// Bilim jangi savollari. So'zlar va matematika "Samira labirinti" o'yinidan olingan; ruscha so'zlar rus.js faylida.
// Inglizcha so‘zlar: [rasm, inglizcha, o‘zbekcha, misol gap]
const MAVZULAR={
 'Hayvonlar':[['🐱','cat','mushuk'],['🐶','dog','kuchuk'],['🐟','fish','baliq'],['🐦','bird','qush'],['🐰','rabbit','quyon'],['🐴','horse','ot'],['🐮','cow','sigir'],['🐻','bear','ayiq'],['🦁','lion','sher'],['🐵','monkey','maymun']],
 'Ovqatlar':[['🍎','apple','olma'],['🍌','banana','banan'],['🍇','grapes','uzum'],['🍋','lemon','limon'],['🥚','egg','tuxum'],['🍞','bread','non'],['🥛','milk','sut'],['🧀','cheese','pishloq'],['🍰','cake','tort'],['🥕','carrot','sabzi']],
 'Ranglar':[['#e8322e','red','qizil'],['#2f7bff','blue','ko‘k'],['#2fb344','green','yashil'],['#ffd91f','yellow','sariq'],['#23232b','black','qora'],['#ffffff','white','oq'],['#ff8fc0','pink','pushti'],['#ff8a1f','orange','to‘q sariq'],['#8a3fd1','purple','binafsharang'],['#8a5230','brown','jigarrang']],
 'Sonlar':[['1','one','bir'],['2','two','ikki'],['3','three','uch'],['4','four','to‘rt'],['5','five','besh'],['6','six','olti'],['7','seven','yetti'],['8','eight','sakkiz'],['9','nine','to‘qqiz'],['10','ten','o‘n']],
 'Narsalar':[['📖','book','kitob'],['⚽','ball','to‘p'],['🚗','car','mashina'],['🏠','house','uy'],['🔑','key','kalit'],['⏰','clock','soat'],['✏️','pencil','qalam'],['🚪','door','eshik'],['🎒','bag','sumka'],['🎁','gift','sovg‘a']],
 'Tabiat':[['☀️','sun','quyosh'],['🌙','moon','oy'],['⭐','star','yulduz'],['🌳','tree','daraxt'],['🌸','flower','gul'],['🌧️','rain','yomg‘ir'],['❄️','snow','qor'],['🔥','fire','olov'],['☁️','cloud','bulut'],['🌈','rainbow','kamalak']],
 'Kiyimlar':[
  ['👗','dress','ko‘ylak'],
  ['👖','jeans','jinsi shim'],
  ['🧦','socks','paypoq'],
  ['🧣','scarf','sharf'],
  ['🧤','gloves','qo‘lqop'],
  ['👟','shoes','poyabzal'],
  ['🧢','cap','kepka'],
  ['🧥','coat','palto'],
  ['👓','glasses','ko‘zoynak'],
  ['👔','tie','bo‘yinbog‘']],
 'Tana':[
  ['👁️','eye','ko‘z'],
  ['👂','ear','quloq'],
  ['👃','nose','burun'],
  ['👄','mouth','og‘iz'],
  ['🦷','tooth','tish'],
  ['✋','hand','qo‘l'],
  ['🦵','leg','oyoq'],
  ['🦶','foot','oyoq panjasi'],
  ['💪','arm','bilak'],
  ['👅','tongue','til']],
 'Maktab':[
  ['📏','ruler','chizg‘ich','I draw a straight line with a _.'],
  ['✂️','scissors','qaychi','Cut the paper with _.'],
  ['👩‍🏫','teacher','o‘qituvchi','The _ gives us homework.'],
  ['🗺️','map','xarita','Find Uzbekistan on the _.'],
  ['💻','computer','kompyuter','I play games on the _.'],
  ['🪑','chair','stul','Sit down on the _, please.'],
  ['🎨','paint','bo‘yoq','I mix blue and yellow _ to make green.'],
  ['🔔','bell','qo‘ng‘iroq','The _ rings and the lesson starts.'],
  ['📚','library','kutubxona','We read and borrow books in the _.'],
  ['🖼️','picture','rasm','I am drawing a _ of my family.']],
 'Joylar va transport':[
  ['🚌','bus','avtobus','The children wait for the school _ at the stop.'],
  ['🚂','train','poyezd','The _ goes on rails.'],
  ['✈️','plane','samolyot','The _ flies in the sky.'],
  ['🚲','bike','velosiped','My _ has two wheels.'],
  ['⛵','boat','qayiq','The _ sails on the water.'],
  ['🏥','hospital','kasalxona','Doctors work in a _.'],
  ['🏞️','park','bog‘','Children ride the swings in the _.'],
  ['🦒','zoo','hayvonot bog‘i','We see lions and elephants at the _.'],
  ['🚜','farm','ferma','The cows and sheep live on a _.'],
  ['🌉','bridge','ko‘prik','We walk across the river on the _.']],
 'Kasblar':[
  ['👨‍⚕️','doctor','shifokor','The _ helps sick people.'],
  ['👨‍🍳','cook','oshpaz','The _ makes soup in the kitchen.'],
  ['👨‍✈️','pilot','uchuvchi','The _ flies a plane.'],
  ['👨‍🌾','farmer','dehqon','The _ grows wheat in the field.'],
  ['👩‍🎤','singer','qo‘shiqchi','The _ has a beautiful voice.'],
  ['👷','builder','quruvchi','The _ builds houses.'],
  ['🦷','dentist','tish shifokori','The _ looks at my teeth.'],
  ['👨‍🚒','firefighter','o‘t o‘chiruvchi','The _ puts out the fire.'],
  ['👨‍🎨','artist','rassom','The _ paints beautiful pictures.'],
  ['👩‍🔬','scientist','olim','The _ does experiments in a laboratory.']],
 'Harakatlar':[
  ['🏃','run','yugurmoq','I put on my trainers and _ in the park.'],
  ['🏊','swim','suzmoq','Fish _ in the sea.'],
  ['😴','sleep','uxlamoq','I _ in my bed at night.'],
  ['✍️','write','yozmoq','I _ a letter with a pen.'],
  ['📖','read','o‘qimoq','I _ a story from a book.'],
  ['💃','dance','raqsga tushmoq','They _ to the music.'],
  ['🎤','sing','kuylamoq','I know this song. Let’s _ it together!'],
  ['😢','cry','yig‘lamoq','Babies _ when they are hungry.'],
  ['😂','laugh','kulmoq','We _ at funny jokes.'],
  ['🍽️','eat','yemoq','We _ soup with a spoon.']],
 'Kundalik hayot':[
  ['','breakfast','nonushta','I eat _ at seven in the morning.'],
  ['','kitchen','oshxona','My mother cooks in the _.'],
  ['','weekend','dam olish kunlari','There is no school at the _.'],
  ['','homework','uy vazifasi','I do my _ after school.'],
  ['','birthday','tug‘ilgan kun','Happy _! Here is your present.'],
  ['','holiday','ta’til','Our summer _ lasts three months.'],
  ['','neighbour','qo‘shni','Our _ lives next door.'],
  ['','market','bozor','We buy fresh fruit at the _.'],
  ['','shower','dush','I have a _ and wash my hair.'],
  ['','bedroom','yotoqxona','I sleep in my _.']],
 'Sifatlar':[
  ['','expensive','qimmat','This car costs a lot. It is very _.'],
  ['','hungry','och','I want to eat because I am _.'],
  ['','tired','charchagan','I worked all day, so I am _.'],
  ['','dirty','iflos','Wash your hands. They are _.'],
  ['','empty','bo‘sh','There is nothing in the box. It is _.'],
  ['','heavy','og‘ir','I can’t lift this bag. It is too _.'],
  ['','brave','jasur','The _ boy is not afraid of the dark.'],
  ['','clever','aqlli','She is _ and knows every answer.'],
  ['','noisy','shovqinli','Be quiet! This class is very _.'],
  ['','dangerous','xavfli','Don’t swim with sharks. It is _.']],
 'Sayohat':[
  ['','passport','pasport','Show your _ at the border.'],
  ['','luggage','yuk','My _ is two heavy bags.'],
  ['','ticket','chipta','Buy a _ before you get on the train.'],
  ['','airport','aeroport','Planes land at the _.'],
  ['','island','orol','An _ has water all around it.'],
  ['','mountain','tog‘','They climbed the highest _.'],
  ['','desert','cho‘l','It almost never rains in the _.'],
  ['','tourist','sayyoh','The _ takes photos of old Samarkand.'],
  ['','hotel','mehmonxona','We slept in a _ for two nights.'],
  ['','journey','sayohat','The _ from Tashkent to Khiva takes many hours.']],
 'Ob-havo va tabiat':[
  ['','thunder','momaqaldiroq','We heard loud _ after the lightning.'],
  ['','storm','bo‘ron','The strong wind of the _ broke many trees.'],
  ['','temperature','harorat','The _ today is thirty degrees.'],
  ['','forest','o‘rmon','Wolves and bears live in the _.'],
  ['','river','daryo','The Amudarya is a long _.'],
  ['','season','fasl','Spring is my favourite _.'],
  ['','planet','sayyora','Earth is our _.'],
  ['','leaf','barg','A yellow _ fell from the tree.'],
  ['','earthquake','zilzila','The ground shook during the _.'],
  ['','umbrella','soyabon','Take an _. It is raining.']],
 'Sog‘liq':[
  ['','medicine','dori','Take this _ twice a day.'],
  ['','headache','bosh og‘rig‘i','I have a _, so please turn the music down.'],
  ['','healthy','sog‘lom','Vegetables are _ food.'],
  ['','injury','jarohat','The player left the game because of a leg _.'],
  ['','exercise','mashq','Do some _ every morning to stay strong.'],
  ['','cough','yo‘tal','He has a sore throat and a bad _.'],
  ['','patient','bemor','The nurse helps the _ in bed three.'],
  ['','diet','parhez','She is on a _ and eats no sugar.'],
  ['','muscle','mushak','Your heart is a _ that never rests.'],
  ['','breathe','nafas olmoq','Open the window, I can’t _.']],
 'O‘tgan zamon':[
  ['','went','bordi','We _ to Bukhara last summer.'],
  ['','bought','sotib oldi','She _ a new dress at the market.'],
  ['','broke','sindirdi','He _ the window with a ball.'],
  ['','wrote','yozdi','Navoi _ many famous poems.'],
  ['','drank','ichdi','I _ a cup of tea.'],
  ['','slept','uxladi','The baby _ for ten hours.'],
  ['','taught','o‘rgatdi','My father _ me to swim.'],
  ['','forgot','unutdi','I can’t open the door because I _ my keys.'],
  ['','caught','tutdi','The cat jumped and _ a mouse.'],
  ['','won','yutdi','Our team _ the match.']],
 'Texnologiya':[
  ['','device','qurilma','A phone is a small electronic _.'],
  ['','password','parol','Never tell anyone your _.'],
  ['','screen','ekran','The phone fell and its _ cracked.'],
  ['','battery','batareya','The _ is low. Charge your phone.'],
  ['','download','yuklab olmoq','You can _ this app for free.'],
  ['','invent','ixtiro qilmoq','Did Bell _ the telephone?'],
  ['','search','qidirmoq','You can _ for the answer on the internet.'],
  ['','network','tarmoq','Many computers joined together make a _.'],
  ['','software','dastur','Install the new _ on your computer.'],
  ['','message','xabar','Send me a _ when you arrive.']],
 'His-tuyg‘ular':[
  ['','proud','faxrlangan','Her parents are _ of her gold medal.'],
  ['','jealous','hasadchi','He is _ because his friend has a better bike.'],
  ['','nervous','hayajonlangan','I always feel _ before an exam.'],
  ['','bored','zerikkan','There was nothing to do, so I was _.'],
  ['','grateful','minnatdor','I am _ to you for your help.'],
  ['','lonely','yolg‘iz','She felt _ without her friends.'],
  ['','confused','chalkashgan','The map was unclear and we were _.'],
  ['','curious','qiziquvchan','The _ child asks many questions.'],
  ['','polite','xushmuomala','A _ person says please and thank you.'],
  ['','honest','halol','An _ person never lies.']],
 'Atrof-muhit':[
  ['','environment','atrof-muhit','Planting trees is good for the _.'],
  ['','pollution','ifloslanish','Smoke from factories causes air _.'],
  ['','recycle','qayta ishlamoq','We _ old paper to make new paper.'],
  ['','waste','chiqindi','Don’t throw plastic _ into the river.'],
  ['','climate','iqlim','Central Asia has a hot, dry _.'],
  ['','energy','energiya','The sun gives us clean _.'],
  ['','drought','qurg‘oqchilik','It did not rain for months, and the _ killed the crops.'],
  ['','species','tur','The snow leopard is a rare _.'],
  ['','protect','himoya qilmoq','We must _ wild animals from hunters.'],
  ['','flood','toshqin','After heavy rain the _ filled the streets with water.']],
 'Jamiyat':[
  ['','citizen','fuqaro','Every _ can get a passport.'],
  ['','law','qonun','Stealing is against the _.'],
  ['','government','hukumat','The _ built new roads and schools.'],
  ['','culture','madaniyat','Plov is part of Uzbek _.'],
  ['','tradition','an’ana','Visiting elders at Navruz is an old _.'],
  ['','freedom','erkinlik','The bird left its cage and enjoyed its _.'],
  ['','population','aholi','The _ of the city is three million people.'],
  ['','volunteer','ko‘ngilli','A _ works without being paid.'],
  ['','equal','teng','Men and women have _ rights.'],
  ['','vote','ovoz bermoq','On election day people _ for a president.']],
 'Ta’lim va kasb':[
  ['','knowledge','bilim','Books give us _.'],
  ['','degree','ilmiy daraja','She has a university _ in medicine.'],
  ['','employer','ish beruvchi','My _ pays me every month.'],
  ['','salary','maosh','He spends half of his _ on rent.'],
  ['','experience','tajriba','The job needs two years of _.'],
  ['','improve','yaxshilamoq','Read every day to _ your English.'],
  ['','achieve','erishmoq','Work hard and you will _ your goals.'],
  ['','opportunity','imkoniyat','Studying abroad is a great _.'],
  ['','interview','suhbat','I was asked ten questions at the job _.'],
  ['','skill','ko‘nikma','Typing fast is a useful _.']],
 'Fikr va muloqot':[
  ['','opinion','fikr','In my _, this film is boring.'],
  ['','agree','rozi bo‘lmoq','I _ with you. You are right.'],
  ['','argue','bahslashmoq','They always _ and shout at each other.'],
  ['','advice','maslahat','Let me give you some _: sleep more.'],
  ['','explain','tushuntirmoq','Can you _ this rule to me?'],
  ['','compare','solishtirmoq','Now _ the two pictures and find the differences.'],
  ['','suggest','taklif qilmoq','I _ that we go by train.'],
  ['','reason','sabab','The _ I am late is the bad traffic.'],
  ['','solution','yechim','We finally found a _ to the problem.'],
  ['','conclusion','xulosa','Write a short _ at the end of your essay.']],
 'Fan va iqtisod':[
  ['','research','tadqiqot','Scientists do _ to find new medicines.'],
  ['','evidence','dalil','The police found no _ against him.'],
  ['','economy','iqtisodiyot','Tourism helps the country’s _ grow.'],
  ['','investment','sarmoya','Buying land was a good _.'],
  ['','consumer','iste’molchi','A _ buys goods and services.'],
  ['','efficient','samarali','LED lamps are more _ than old ones.'],
  ['','significant','sezilarli','There was a _ rise in prices.'],
  ['','decrease','kamaymoq','Prices will _ when there are more goods.'],
  ['','benefit','foyda','One _ of sport is better health.'],
  ['','theory','nazariya','Einstein is famous for his _ of relativity.']],
 'Mavhum so‘zlar':[
  ['','responsibility','mas’uliyat','Looking after a child is a big _.'],
  ['','consequence','oqibat','Illness can be a _ of bad habits.'],
  ['','challenge','qiyin sinov','Climbing Everest is a real _.'],
  ['','influence','ta’sir','Friends have a strong _ on teenagers.'],
  ['','attitude','munosabat','She has a positive _ to life.'],
  ['','reliable','ishonchli','He is _: he always keeps his promises.'],
  ['','inevitable','muqarrar','Nobody can stop it. Change is _.'],
  ['','ambitious','intiluvchan','The _ student wants to become president.'],
  ['','reluctant','istamaydigan','He was _ to speak, so he stayed silent.'],
  ['','awareness','xabardorlik','The campaign raised public _ of climate change.']]
};
// Arabcha. Harflar: [harf, arabcha nomi, o‘zbekcha nomi]
const HARF=[['ا','أَلِف','alif'],['ب','بَاء','bo'],['ت','تَاء','to'],['ث','ثَاء','so'],['ج','جِيم','jim'],['ح','حَاء','ho'],['خ','خَاء','xo'],['د','دَال','dol'],['ذ','ذَال','zol'],['ر','رَاء','ro'],['ز','زَاي','zo'],['س','سِين','sin'],['ش','شِين','shin'],['ص','صَاد','sod'],['ض','ضَاد','dod'],['ط','طَاء','to'],['ظ','ظَاء','zo'],['ع','عَيْن','ayn'],['غ','غَيْن','g‘ayn'],['ف','فَاء','fo'],['ق','قَاف','qof'],['ك','كَاف','kof'],['ل','لَام','lom'],['م','مِيم','mim'],['ن','نُون','nun'],['ه','هَاء','ho'],['و','وَاو','vov'],['ي','يَاء','yo']];
// So‘zlar: [rasm, arabcha, o‘zbekcha, misol gap]; gapda tushib qoladigan so‘z o‘rnida _
const ARAB={
 'Hayvonlar':[['🐱','قِطّ','mushuk'],['🐶','كَلْب','kuchuk'],['🐟','سَمَكَة','baliq'],['🐦','طَائِر','qush'],['🐰','أَرْنَب','quyon'],['🐴','حِصَان','ot'],['🐮','بَقَرَة','sigir'],['🐻','دُبّ','ayiq'],['🦁','أَسَد','sher'],['🐵','قِرْد','maymun']],
 'Sonlar':[['1','وَاحِد','bir'],['2','اِثْنَان','ikki'],['3','ثَلَاثَة','uch'],['4','أَرْبَعَة','to‘rt'],['5','خَمْسَة','besh'],['6','سِتَّة','olti'],['7','سَبْعَة','yetti'],['8','ثَمَانِيَة','sakkiz'],['9','تِسْعَة','to‘qqiz'],['10','عَشَرَة','o‘n']],
 'Ovqatlar':[['🍎','تُفَّاح','olma'],['🍌','مَوْز','banan'],['🍇','عِنَب','uzum'],['🍋','لَيْمُون','limon'],['🥚','بَيْض','tuxum'],['🍞','خُبْز','non'],['🥛','حَلِيب','sut'],['🧀','جُبْن','pishloq'],['🍰','كَعْك','tort'],['🥕','جَزَر','sabzi']],
 'Ranglar':[['#e8322e','أَحْمَر','qizil'],['#2f7bff','أَزْرَق','ko‘k'],['#2fb344','أَخْضَر','yashil'],['#ffd91f','أَصْفَر','sariq'],['#23232b','أَسْوَد','qora'],['#ffffff','أَبْيَض','oq'],['#ff8fc0','وَرْدِيّ','pushti'],['#ff8a1f','بُرْتُقَالِيّ','to‘q sariq'],['#8a3fd1','بَنَفْسَجِيّ','binafsharang'],['#8a5230','بُنِّيّ','jigarrang']],
 'Narsalar':[['📖','كِتَاب','kitob'],['✏️','قَلَم','qalam'],['🎒','حَقِيبَة','sumka'],['🚪','بَاب','eshik'],['🪑','كُرْسِيّ','stul'],['🏠','بَيْت','uy'],['🔑','مِفْتَاح','kalit'],['⏰','سَاعَة','soat'],['⚽','كُرَة','to‘p'],['🚗','سَيَّارَة','mashina']],
 'Oila':[['','أَب','ota'],['','أُمّ','ona'],['','أَخ','aka-uka'],['','أُخْت','opa-singil'],['','جَدّ','bobo'],['','جَدَّة','buvi'],['','اِبْن','o‘g‘il'],['','بِنْت','qiz'],['','عَمّ','amaki'],['','خَال','tog‘a']],
 'Tana':[['👁️','عَيْن','ko‘z'],['👂','أُذُن','quloq'],['👃','أَنْف','burun'],['👄','فَم','og‘iz'],['🦷','سِنّ','tish'],['✋','يَد','qo‘l'],['🦶','قَدَم','oyoq'],['','رَأْس','bosh'],['','شَعْر','soch'],['❤️','قَلْب','yurak']],
 'Tabiat':[['☀️','شَمْس','quyosh'],['🌙','قَمَر','oy'],['⭐','نَجْم','yulduz'],['🌳','شَجَرَة','daraxt'],['🌸','زَهْرَة','gul'],['🌧️','مَطَر','yomg‘ir'],['❄️','ثَلْج','qor'],['🔥','نَار','olov'],['☁️','سَحَاب','bulut'],['🌊','بَحْر','dengiz']],
 'Iboralar':[['','شُكْرًا','rahmat'],['','عَفْوًا','arzimaydi'],['','مِنْ فَضْلِكَ','iltimos'],['','صَبَاحُ الْخَيْر','xayrli tong'],['','مَسَاءُ الْخَيْر','xayrli kech'],['','مَعَ السَّلَامَة','xayr'],['','نَعَمْ','ha'],['','لَا','yo‘q'],['','كَيْفَ حَالُكَ؟','ahvoling qanday?'],['','مَا اسْمُكَ؟','isming nima?']],
 'Kasblar':[['👨‍⚕️','طَبِيب','shifokor'],['👨‍🏫','مُعَلِّم','o‘qituvchi'],['👨‍🍳','طَبَّاخ','oshpaz'],['👨‍🌾','فَلَّاح','dehqon'],['👨‍✈️','طَيَّار','uchuvchi'],['👮','شُرْطِيّ','politsiyachi'],['','مُهَنْدِس','muhandis'],['','خَيَّاط','tikuvchi'],['','تَاجِر','savdogar'],['','طَالِب','talaba']],
 'Joylar':[['🏫','مَدْرَسَة','maktab'],['🏥','مُسْتَشْفَى','kasalxona'],['🏞️','حَدِيقَة','bog‘'],['🕌','مَسْجِد','masjid'],['🚂','قِطَار','poyezd'],['✈️','طَائِرَة','samolyot'],['🚌','حَافِلَة','avtobus'],['🚲','دَرَّاجَة','velosiped'],['','سُوق','bozor'],['','مَطَار','aeroport']],
 'Fe’llar':[['','يَكْتُبُ','yozadi','_ الْوَلَدُ رِسَالَةً بِالْقَلَمِ.'],['','يَقْرَأُ','o‘qiydi','_ الطَّالِبُ الْقِصَّةَ بِصَوْتٍ عَالٍ.'],['','يَأْكُلُ','yeydi','_ الْوَلَدُ التُّفَّاحَةَ.'],['','يَشْرَبُ','ichadi','_ الطِّفْلُ الْحَلِيبَ.'],['','يَلْعَبُ','o‘ynaydi','_ الْأَوْلَادُ بِالْكُرَةِ.'],['','يَنَامُ','uxlaydi','_ الطِّفْلُ ثَمَانِيَ سَاعَاتٍ فِي اللَّيْلِ.'],['','يَذْهَبُ','boradi','_ أَحْمَدُ إِلَى الْمَدْرَسَةِ.'],['','يَجْلِسُ','o‘tiradi','_ الْمُعَلِّمُ عَلَى الْكُرْسِيِّ.'],['','يَفْتَحُ','ochadi','_ أَبِي الْبَابَ بِالْمِفْتَاحِ.'],['','يَسْمَعُ','eshitadi','_ الْوَلَدُ صَوْتَ أُمِّهِ.']],
 'Uy':[['','غُرْفَة','xona'],['','مَطْبَخ','oshxona'],['','سَرِير','karavot'],['','نَافِذَة','deraza'],['','طَاوِلَة','stol'],['','حَمَّام','hammom'],['','مِصْبَاح','chiroq'],['','سَجَّادَة','gilam'],['','جِدَار','devor'],['','مِرْآة','ko‘zgu']],
 'Sifatlar':[['','كَبِير','katta'],['','صَغِير','kichik'],['','طَوِيل','uzun'],['','قَصِير','qisqa'],['','جَدِيد','yangi'],['','قَدِيم','eski'],['','جَمِيل','chiroyli'],['','سَرِيع','tez'],['','بَارِد','sovuq'],['','حَارّ','issiq']],
 'Vaqt':[['','يَوْم','kun'],['','أُسْبُوع','hafta'],['','شَهْر','oy (30 kun)'],['','سَنَة','yil'],['','صَبَاح','ertalab'],['','مَسَاء','kechqurun'],['','لَيْل','tun'],['','أَمْسِ','kecha'],['','اَلْيَوْمَ','bugun'],['','غَدًا','ertaga']],
 'Sayohat':[['','سَفَر','safar'],['','جَوَازُ السَّفَر','pasport'],['','تَذْكِرَة','chipta'],['','فُنْدُق','mehmonxona'],['','مَدِينَة','shahar'],['','قَرْيَة','qishloq'],['','دَوْلَة','davlat'],['','عَاصِمَة','poytaxt'],['','جَبَل','tog‘'],['','نَهْر','daryo']],
 'Ilm':[['','عِلْم','ilm'],['','دَرْس','dars'],['','سُؤَال','savol'],['','جَوَاب','javob'],['','اِمْتِحَان','imtihon'],['','مَكْتَبَة','kutubxona'],['','جَامِعَة','universitet'],['','لُغَة','til'],['','كَلِمَة','so‘z'],['','جُمْلَة','gap']],
 'Fe’llar 2':[['','يَعْمَلُ','ishlaydi'],['','يَدْرُسُ','dars o‘qiydi'],['','يُسَافِرُ','sayohat qiladi'],['','يُسَاعِدُ','yordam beradi'],['','يَفْهَمُ','tushunadi'],['','يَعْرِفُ','biladi'],['','يُحِبُّ','yaxshi ko‘radi'],['','يُرِيدُ','xohlaydi'],['','يَشْتَرِي','sotib oladi'],['','يَبِيعُ','sotadi']],
 'Jamiyat':[['','سَلَام','tinchlik'],['','حُرِّيَّة','erkinlik'],['','قَانُون','qonun'],['','شَعْب','xalq'],['','وَطَن','vatan'],['','تَارِيخ','tarix'],['','ثَقَافَة','madaniyat'],['','حُكُومَة','hukumat'],['','مُجْتَمَع','jamiyat'],['','مُسْتَقْبَل','kelajak']],
 'Fazilat':[['','صَدَاقَة','do‘stlik'],['','سَعَادَة','baxt'],['','شَجَاعَة','jasorat'],['','صَبْر','sabr'],['','أَمَل','umid'],['','حَقِيقَة','haqiqat'],['','نَجَاح','muvaffaqiyat'],['','تَجْرِبَة','tajriba'],['','مَسْؤُولِيَّة','mas’uliyat'],['','اِحْتِرَام','hurmat']],
 'Iqtisod':[['','اِقْتِصَاد','iqtisodiyot'],['','تِجَارَة','savdo'],['','عَمَل','ish'],['','مَال','mol-pul'],['','سِعْر','narx'],['','بَحْث','tadqiqot'],['','طَاقَة','energiya'],['','بِيئَة','atrof-muhit'],['','صِحَّة','sog‘liq'],['','تِقْنِيَة','texnologiya']]
};
// Juftlar: [berilgan, javob, o‘zbekchasi, javobning o‘zbekchasi]
const JUFT={
 'Teskari ma’nolisini top':[['كَبِير','صَغِير','katta','kichik'],['طَوِيل','قَصِير','uzun','qisqa'],['جَدِيد','قَدِيم','yangi','eski'],['حَارّ','بَارِد','issiq','sovuq'],['قَرِيب','بَعِيد','yaqin','uzoq'],['سَهْل','صَعْب','oson','qiyin'],['غَنِيّ','فَقِير','boy','kambag‘al'],['قَوِيّ','ضَعِيف','kuchli','kuchsiz'],['نَظِيف','وَسِخ','toza','iflos'],['مَفْتُوح','مُغْلَق','ochiq','yopiq']],
 'Ko‘pligini top':[['كِتَاب','كُتُب','kitob','kitoblar'],['قَلَم','أَقْلَام','qalam','qalamlar'],['بَيْت','بُيُوت','uy','uylar'],['بَاب','أَبْوَاب','eshik','eshiklar'],['وَلَد','أَوْلَاد','bola','bolalar'],['دَرْس','دُرُوس','dars','darslar'],['مَدْرَسَة','مَدَارِس','maktab','maktablar'],['رَجُل','رِجَال','erkak','erkaklar'],['مَدِينَة','مُدُن','shahar','shaharlar'],['طَالِب','طُلَّاب','talaba','talabalar']],
 'O‘tgan zamonini top':[['يَكْتُبُ','كَتَبَ','yozadi','yozdi'],['يَقْرَأُ','قَرَأَ','o‘qiydi','o‘qidi'],['يَأْكُلُ','أَكَلَ','yeydi','yedi'],['يَشْرَبُ','شَرِبَ','ichadi','ichdi'],['يَلْعَبُ','لَعِبَ','o‘ynaydi','o‘ynadi'],['يَنَامُ','نَامَ','uxlaydi','uxladi'],['يَذْهَبُ','ذَهَبَ','boradi','bordi'],['يَجْلِسُ','جَلَسَ','o‘tiradi','o‘tirdi'],['يَفْتَحُ','فَتَحَ','ochadi','ochdi'],['يَسْمَعُ','سَمِعَ','eshitadi','eshitdi']]
};
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),any=a=>a[r(0,a.length-1)],mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]),sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const N=v=>typeof v=='string'?v:String(+v.toFixed(4)).replace('-','−').replace('.',',');
const sg=v=>v<0?`(${N(v)})`:N(v);
// P: savol, javob, tushuntirish, qo'shimcha {t: sarlavha, d: xato javoblar farqi, w: tayyor xato javoblar, neg: manfiy bo'lsa ham mayli}
const P=(q,a,h,o={})=>{
 const bad=[],put=v=>{v=N(v);if(v!==N(a)&&!bad.includes(v))bad.push(v)};
 if(o.w){mix(o.w).forEach(put);if(typeof a=='number')for(const x of [3,1,5,2])if(bad.length<3)put(a+x)}
 else{const d=mix(o.d||[1,-1,2,-2,10,-10]);for(const x of [...d,3,4,5,6])if(o.neg||a+x>=(o.min??0))put(a+x)}
 return {q,a:N(a),h,t:o.t||'Hisobla',bad:bad.slice(0,3),n:o.n}};
const X='x ni top';
const plus=(m,lo)=>{const s=r(lo,m),a=r(1,s-1),b=s-a;return P(`${a} + ${b}`,s,b>9&&b%10?`Avval ${a} + ${b-b%10} = ${a+b-b%10}, keyin yana + ${b%10}.`:b>9?'O‘nliklarni qo‘sh, birliklar o‘zgarmaydi.':`${a} dan boshlab ${b} ta oldinga sana.`)};
const minus=(m,lo)=>{const s=r(lo,m),b=r(1,s-1);return P(`${s} − ${b}`,s-b,b>9&&b%10?`Avval ${s} − ${b-b%10} = ${s-b+b%10}, keyin yana − ${b%10}.`:b>9?'O‘nliklarni ayir, birliklar o‘zgarmaydi.':`${s} dan boshlab ${b} ta orqaga sana.`)};
const mul=(a,b)=>P(`${a} × ${b}`,a*b,b<=10&&a*b<=100?`${a} ni ${b} marta qo‘sh.`:`Bo‘lib ko‘paytir: ${a-a%10} × ${b} va ${a%10} × ${b}, keyin qo‘sh.`,{d:[a,-a,b,-b,1,-1,10]});
const div=(a,b)=>P(`${a*b} : ${a}`,b,`${a} ni ${b} ga ko‘paytirsak, ${a*b} bo‘ladi.`,{d:[1,-1,2,-2],min:1});
const count=(a,b)=>{const n=r(a,b);return P('',n,'Barmoq bilan bittalab sana.',{t:'Nechta yulduz bor?',n,d:[1,-1,2,-2],min:1})};
const pw=(b,e)=>e==1?`${b}`:b+sup(e);
const TRIG=[['sin 30°','1/2'],['cos 60°','1/2'],['sin 90°','1'],['cos 0°','1'],['tg 45°','1'],['sin 45°','√2/2'],['cos 45°','√2/2'],['cos 30°','√3/2'],['sin 60°','√3/2'],['tg 60°','√3'],['cos 90°','0'],['sin 180°','0'],['cos 180°','−1']];
const SINF=[
 ['Bog‘cha',[()=>count(1,5)]],
 ['Nolavoy',[()=>count(3,9),()=>plus(6,2),()=>minus(6,2),()=>{const n=r(1,7);return P(`${n}, ${n+1}, ?`,n+2,'Bittalab oldinga sana.',{t:'Keyingi son qaysi?',d:[1,-1,2,-2]})}]],
 ['1-sinf',[()=>plus(20,6),()=>minus(20,6)]],
 ['2-sinf',[()=>plus(100,25),()=>minus(100,25),()=>mul(r(2,5),r(2,10)),()=>div(r(2,5),r(2,10))]],
 ['3-sinf',[()=>mul(r(3,9),r(3,9)),()=>div(r(3,9),r(3,9)),()=>mul(r(12,25),r(2,4)),()=>{const a=r(12,60)*10,b=r(5,38)*10;return P(`${a} + ${b}`,a+b,`Nolsiz qo‘sh: ${a/10} + ${b/10} = ${(a+b)/10}, keyin nol qo‘y.`,{d:[10,-10,100,-100,20]})}]],
 ['4-sinf',[()=>{const a=r(120,600),b=r(110,390);return P(`${a} + ${b}`,a+b,'Yuzlik, o‘nlik va birliklarni alohida qo‘sh.',{d:[10,-10,100,-100,1]})},()=>{const b=r(110,390),c=r(110,500);return P(`${b+c} − ${b}`,c,'Yuzlik, o‘nlik va birliklarni alohida ayir.',{d:[10,-10,100,-100,1]})},()=>mul(r(13,49),r(3,9)),()=>div(r(3,9),r(12,30)),()=>{const a=r(3,30),b=r(3,9),c=r(3,9);return P(`${a} + ${b} × ${c}`,a+b*c,`Avval ko‘paytirish: ${b} × ${c} = ${b*c}.`,{w:[(a+b)*c,a+b*c+b,a+b*c-c,a+b*c+10]})}]],
 ['5-sinf',[()=>{const a=r(11,89)/10,b=r(11,89)/10;return P(`${N(a)} + ${N(b)}`,a+b,'Vergulni vergul tagiga yozib qo‘sh.',{d:[1,-1,.1,-.1]})},()=>{const d=any([5,7,11,13]),a=r(1,d-2),b=r(1,d-1-a),s=a+b;return P(`${a}/${d} + ${b}/${d}`,`${s}/${d}`,'Maxrajlar bir xil, faqat suratlarni qo‘sh.',{w:[`${s}/${2*d}`,`${s+1}/${d}`,`${s}/${d+1}`,`${s+2}/${d}`]})},()=>{const x=r(6,60),a=r(11,60);return P(`x + ${a} = ${x+a}`,x,`x = ${x+a} − ${a}.`,{t:X})},()=>{const x=r(6,40),a=r(4,9);return P(`${a}x = ${a*x}`,x,`x = ${a*x} : ${a}.`,{t:X,d:[1,-1,2,-2,10]})},()=>{const a=r(4,15);return P(`${a}²`,a*a,`${a}² = ${a} × ${a}.`,{w:[2*a,a*a+a,a*a-a,a*a+10]})}]],
 ['6-sinf',[()=>{const a=-r(3,20),b=r(2,25);return P(`${N(a)} + ${b}`,a+b,'Son o‘qida o‘ngga yur.',{neg:1,w:[-a+b,a-b,a+b+2,a+b-2]})},()=>{const a=-r(3,9),b=r(2,9)*any([1,-1]);return P(`${N(a)} × ${sg(b)}`,a*b,'Ishoralar har xil bo‘lsa minus, bir xil bo‘lsa plyus.',{w:[-a*b,a+b,a*b+a,a*b-a]})},()=>{const p=any([10,20,25,50,75]),n=r(2,20)*20;return P(`${n} ning ${p}%`,n*p/100,`${n} : 100 × ${p}.`,{d:[5,-5,10,-10,2]})},()=>{const [a,b]=any([[2,3],[2,5],[3,4],[3,5],[2,7],[4,5]]);return P(`1/${a} + 1/${b}`,`${a+b}/${a*b}`,`Umumiy maxraj ${a*b}.`,{w:[`2/${a+b}`,`1/${a*b}`,`2/${a*b}`]})},()=>{const a=r(2,6),k=r(2,6),c=r(2,9);return P(`x : ${a*k} = ${c} : ${a}`,c*k,`x = ${a*k} × ${c} : ${a}.`,{t:X})}]],
 ['7-sinf',[()=>{const x=r(2,12),a=r(2,9),b=r(3,30);return P(`${a}x + ${b} = ${a*x+b}`,x,`${a}x = ${a*x}.`,{t:X,d:[1,-1,2,-2]})},()=>{const x=r(2,12),c=r(2,5),a=c+r(1,5),k=(a-c)*x;return P(`${a}x − ${k} = ${c}x`,x,`${a-c}x = ${k}.`.replace(/^1x/,'x'),{t:X,d:[1,-1,2,-2]})},()=>{const b=any([2,3,5,'a','x']),m=r(2,5),n=m+r(1,4);return P(`${pw(b,m)} · ${pw(b,n)}`,pw(b,m+n),'Asos bir xil, darajalarni qo‘sh.',{w:[pw(b,m*n),pw(b,n-m),pw(b,m+n+1),pw(b,m+n-1)]})},()=>{const b=r(10,60),k=any([1,2,3]);return P(`${b+k}² − ${b}²`,k*(2*b+k),`(${b+k} − ${b}) · (${b+k} + ${b}).`,{w:[k*k,2*b+k+k*k+1,k*(2*b+k)+10,k*(2*b+k)-10,k*(2*b+k)+2]})}]],
 ['8-sinf',[()=>{const a=r(6,25);return P(`√${a*a}`,a,`${a}² = ${a*a}.`)},()=>{const [a,b]=any([[2,8],[3,12],[2,18],[5,20],[3,27],[2,32],[2,50],[4,9],[6,24]]),s=Math.sqrt(a*b);return P(`√${a} · √${b}`,s,`√(${a} · ${b}) = √${a*b}.`,{d:[1,-1,2,-2]})},()=>{const p=r(1,6),q=p+r(1,6);return P(`x² − ${p+q}x + ${p*q} = 0`,q,`Ildizlar yig‘indisi ${p+q}, ko‘paytmasi ${p*q}: ${p} va ${q}.`,{t:'Katta ildizni top',w:[p,p+q,q+1,p*q,q+2]})},()=>{const [a,b,c]=any([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25]]);return P(`Katetlar ${a} va ${b}`,c,`${a}² + ${b}² = ${c*c}.`,{t:'Gipotenuzani top',w:[a+b,c+1,c-1,c+2]})}]],
 ['9-sinf',[()=>{const a=r(1,9),d=r(2,7),n=r(5,12);return P(`a₁ = ${a}, d = ${d}`,a+(n-1)*d,`a${sub(n)} = a₁ + ${n-1}d.`,{t:`Arifmetik progressiya: a${sub(n)} ni top`,w:[a+n*d,a+(n-2)*d,a*n+d,a+(n-1)*d+1]})},()=>{const a=r(1,5),k=any([2,3]),n=r(4,5);return P(`b₁ = ${a}, q = ${k}`,a*k**(n-1),`b${sub(n)} = b₁ · q${sup(n-1)}.`,{t:`Geometrik progressiya: b${sub(n)} ni top`,w:[a*k**n,a*k**(n-2),a+k*(n-1),a*k**(n-1)+k]})},()=>{const y=r(1,9),x=y+r(1,9);return P(`x + y = ${x+y}, x − y = ${x-y}`,x,`Ikkalasini qo‘sh: 2x = ${2*x}.`,{t:X,w:[y,2*x,x+1,x-1,x+2]})},()=>{const a=r(2,8),c=r(1,30);return P(`y = x² − ${2*a}x + ${c}`,a,'x₀ = −b : 2a.',{t:'Parabola uchining x₀ si',neg:1,w:[2*a,-a,c,a+1,-2*a]})}]],
 ['10-sinf',[()=>{const [q,a]=any(TRIG);return P(q,a,'Birlik aylanani esla.',{w:['1/2','√2/2','√3/2','1','0','−1','√3']})},()=>{const b=any([2,3,5]),x=r(2,b==2?8:4);return P(`${b}ˣ = ${b**x}`,x,`${b}${sup(x)} = ${b**x}.`,{t:X,d:[1,-1,2,-2]})},()=>{const b=any([2,3,5,10]),x=r(2,b==2?7:4);return P(`log${sub(b)} ${b**x}`,x,`${b}${sup(x)} = ${b**x}.`,{d:[1,-1,2,-2]})},()=>{const b=any([4,9,16,25,36,49,64,81]);return P(`${b}^(1/2)`,Math.sqrt(b),'1/2 daraja kvadrat ildiz degani.',{w:[b/2,b*2,Math.sqrt(b)+1,Math.sqrt(b)-1]})}]],
 ['11-sinf',[()=>{const n=r(3,9);return P(`(x${sup(n)})′`,`${n}${pw('x',n-1)}`,'(xⁿ)′ = n · xⁿ⁻¹.',{t:'Hosilani top',w:[pw('x',n-1),`${n}${pw('x',n)}`,`${n-1}${pw('x',n-1)}`,`${n-1}${pw('x',n)}`]})},()=>{const a=r(2,5),b=r(1,9),c=r(1,4);return P(`f(x) = ${a}x² + ${b}x`.replace(' 1x',' x'),2*a*c+b,`f′(x) = ${2*a}x + ${b}.`,{t:`f′(${c}) ni top`,w:[a*c*c+b*c,2*a*c,a*c+b,2*a*c+b+2,2*a*c+b-1]})},()=>{const a=r(2,9);return P(`∫₀${sup(a)} 2x dx`,a*a,`x² ning 0 dan ${a} gacha farqi: ${a}².`,{t:'Integralni hisobla',w:[2*a,a*a*2,a*a-1,a*a+a]})},()=>{const a=r(2,5);return P(`∫₀${sup(a)} 3x² dx`,a**3,`x³ ning 0 dan ${a} gacha farqi: ${a}³.`,{t:'Integralni hisobla',w:[3*a*a,a*a,a**3+a,a**3*3]})},()=>{const [a,b,c]=any([[4,25,2],[2,50,2],[5,20,2],[8,125,3],[2,5,1],[4,250,3]]);return P(`lg ${a} + lg ${b}`,c,`lg (${a} · ${b}) = lg ${a*b}.`,{w:[c+1,c-1,a+b,c+2,a*b]})}]]
];

// ===== SAVOLLAR REJASI: SHU YERNI O'ZGARTIRISH OSON =====
// Inglizcha harflar: [harf, ovoz kaliti, o‘zbekcha o‘qilishi]
const ING_HARF='A ey,B bi,C si,D di,E i,F ef,G ji,H eych,I ay,J jey,K key,L el,M em,N en,O ou,P pi,Q kyu,R ar,S es,T ti,U yu,V vi,W dablyu,X eks,Y vay,Z zi'.split(',').map(x=>{const [a,b]=x.split(' ');return [a,a,b]});
const RAQAM='٠١٢٣٤٥٦٧٨٩',arRaqam=n=>String(n).replace(/\d/g,d=>RAQAM[d]),SON=['nol','bir','ikki','uch','to‘rt','besh','olti','yetti','sakkiz','to‘qqiz','o‘n'];
// Inglizcha mavzular maktab darsliklari bo‘limlariga yaqinlashtirilgan; rus tili maktabda 2-sinfdan boshlanadi, shuning uchun 1–2-sinfda harflar bor.
// Har sinf uchun bosqichlar: jang davomida har 3 savoldan keyin keyingi bosqichga o‘tiladi, ya'ni osonidan boshlanadi.
// Bog‘chada faqat harflar va raqamlar (so‘z yo‘q); nolavoyda avval harf, keyin raqam, eng oxirida oson so‘zlar.
// ~harf harflar, ~harf10 dastlabki 10 harf, ~kichik bosh va kichik harf, ~bosh so‘zning birinchi harfi, ~raqam arabcha raqamlar, =... juftlar
const REJA={
en:[
 [['~harf10'],['Sonlar5'],['~harf']],
 [['~harf'],['Sonlar'],['Hayvonlar','Ranglar','Ovqatlar']],
 [['~harf','~kichik','Hayvonlar'],['Sonlar','Hayvonlar'],['Ranglar','Ovqatlar','~bosh']],
 [['Hayvonlar','Sonlar'],['Narsalar','Tabiat','~bosh']],
 [['Narsalar','Tabiat'],['Kiyimlar','Tana']],
 [['Kiyimlar','Tana'],['Maktab','Joylar va transport']],
 [['Maktab','Joylar va transport'],['Kasblar','Harakatlar']],
 [['Kasblar','Harakatlar'],['Kundalik hayot','Ob-havo va tabiat']],
 [['Kundalik hayot','Kasblar'],['Sayohat','O‘tgan zamon']],
 [['O‘tgan zamon','Sifatlar'],['Sog‘liq','Texnologiya']],
 [['Sayohat','Sog‘liq'],['Texnologiya','Atrof-muhit']],
 [['Texnologiya','Sog‘liq'],['His-tuyg‘ular','Ta’lim va kasb']],
 [['His-tuyg‘ular','Atrof-muhit'],['Ta’lim va kasb','Jamiyat']]],
ar:[ // 1-sinfda faqat harflar, lug‘at yo‘q
 [['~harf10'],['~raqam5'],['~harf']],
 [['~harf'],['~raqam'],['Hayvonlar']],
 [['~harf'],['~harf','~harakat'],['~harakat','~shakl']],
 [['~harf','~raqam'],['Hayvonlar','Sonlar']],
 [['Sonlar','Hayvonlar'],['Ovqatlar','Ranglar']],
 [['Ranglar','Ovqatlar'],['Narsalar','Oila']],
 [['Narsalar','Oila'],['Tabiat','Tana']],
 [['Tabiat','Tana'],['Kasblar','Joylar','Iboralar']],
 [['Joylar','Iboralar'],['Uy','Sifatlar']],
 [['Sifatlar','Vaqt'],['Fe’llar','=Teskari ma’nolisini top']],
 [['Fe’llar','=Teskari ma’nolisini top'],['Sayohat','Ilm']],
 [['Ilm','=Ko‘pligini top'],['Fe’llar 2']],
 [['Fe’llar','=O‘tgan zamonini top','=Ko‘pligini top'],['Jamiyat']]],
ru:[
 [['~harf10'],['Sonlar5'],['~harf']],
 [['~harf'],['Sonlar'],['Hayvonlar','Ranglar','Ovqatlar']],
 [['~harf'],['~harf','Sonlar'],['Hayvonlar','Ranglar']],
 [['~harf','Hayvonlar'],['Sonlar','Ovqatlar','Narsalar']],
 [['Narsalar','Ranglar'],['Oila','Tabiat']],
 [['Oila','Tabiat'],['Kiyimlar','Tana']],
 [['Tana','Kiyimlar'],['Maktab','Transport va joylar']],
 [['Maktab','Transport va joylar'],['Kasblar','Uy','Iboralar']],
 [['Uy','Iboralar'],['Harakatlar','Sifatlar']],
 [['Harakatlar','Sifatlar'],['Vaqt','Shahar']],
 [['Vaqt','Shahar'],['Ob-havo','Sayohat']],
 [['Ob-havo','Sayohat'],['Fe’llar','His-tuyg‘ular']],
 [['Fe’llar','O‘qish va ish'],['Muloqot']]]
};
const TIL={en:{D:MAVZULAR,H:ING_HARF,n:'inglizcha'},ar:{D:ARAB,H:HARF,n:'arabcha'},ru:{D:RUS,H:RUS_HARF.filter(h=>!'ЪъЬьЫыЙй'.includes(h[0][0])),n:'ruscha'}};
// Matematika: bog‘cha va nolavoy uchun raqam tanish, sanash va juda oson misollar
const raqam=(a,b)=>{const n=r(a,b);return P(SON[n],n,`${SON[n]}: ${n}.`,{t:'Shu raqamni top',d:[1,-1,2,-2],min:0})};
SINF[0][1]=[()=>count(1,5),()=>raqam(1,5),()=>count(2,6),()=>plus(5,2)];
SINF[1][1]=[()=>count(3,9),()=>raqam(1,10),()=>plus(6,2),()=>plus(10,4),SINF[1][1][3]]; // faqat qo‘shish
// ===== SINFLARGA MOSLASH =====
// Maktab matematika darsliklari mundarijasi bilan solishtirilgan (infoedu.uz/darsliklar, 2026-yil dekabr; 11-sinf algebrasi topilmadi).
// SINF[2] = 1-sinf ... SINF[12] = 11-sinf. e(sinf, i) eski savol turini oladi.
{
const old=SINF.map(x=>x[1]),e=(g,i)=>old[g+1][i],TN='To‘g‘risini top';
const nom=(m)=>{const s=r(3,m),a=r(1,s-1);return P(`? + ${a} = ${s}`,s-a,`${s} − ${a} = ${s-a}.`,{t:'Noma’lum sonni top',d:[1,-1,2,-2],min:0})};
const katta=(a,b)=>{const l=mix([...Array(b-a+1)].map((_,i)=>a+i)).slice(0,4),m=Math.max(...l);return P(l.join(', '),m,`Eng kattasi ${m}.`,{t:'Eng katta son qaysi?',w:l})};
const yangi={
1:[()=>plus(10,4),()=>minus(10,4),()=>nom(10),()=>katta(1,20),()=>{const a=r(1,9);return P(`10 + ${a}`,10+a,`Bir o‘nlik va ${a} birlik.`)},()=>plus(15,9)],
2:[()=>plus(100,25),()=>minus(100,25),()=>nom(50),()=>{const a=r(1,8)*10+r(1,9),b=10-a%10;return P(`${a} + ${b}`,a+b,'Butun o‘nlikka to‘ldir.',{d:[10,-10,1,-1]})},e(2,2),e(2,3)],
3:[e(3,0),e(3,1),e(3,2),e(3,3),()=>{const k=any([10,100]),a=r(4,60);return P(`${a} × ${k}`,a*k,`${a} ning oxiriga ${k==10?'bitta':'ikkita'} nol qo‘y.`,{w:[a*k*10,a*k/10,a*k+k,a+k]})},()=>{const h=r(2,6);return P(`${h} soat = ? daqiqa`,h*60,`${h} × 60 = ${h*60}.`,{t:'Nechta daqiqa?',w:[h*100,h*60+30,h*60-60,h*10]})}],
4:[e(4,0),e(4,1),e(4,2),e(4,3),e(4,4),
 ()=>{const a=r(3,20),b=r(2,12),p=Math.random()<.5;return P(`Bo‘yi ${a} sm, eni ${b} sm`,p?2*(a+b):a*b,p?`2 × (${a} + ${b}) = ${2*(a+b)}.`:`${a} × ${b} = ${a*b}.`,{t:p?'To‘g‘ri to‘rtburchak perimetri':'To‘g‘ri to‘rtburchak yuzi',w:[p?a*b:2*(a+b),a+b,(p?2*(a+b):a*b)+2,(p?2*(a+b):a*b)+10]})},
 ()=>{const m=r(5,40),k=r(1,4);return P(`${m-k}, ${m}, ${m+k}`,m,`Yig‘indi ${3*m}, 3 ga bo‘lamiz: ${m}.`,{t:'O‘rta arifmetigini top',w:[3*m,m+1,m-1,m+2]})},
 ()=>{const d=any([3,9,5,4]),a=r(4,30)*d,w=[];while(w.length<3){const x=r(12,30*d);if(x%d&&!w.includes(x))w.push(x)}return P(`${d} ga qoldiqsiz bo‘linadi`,a,`${a} : ${d} = ${a/d}.`,{t:'Qaysi son?',w})},
 ()=>{const v=r(4,9)*10,t=r(2,5);return P(`${v} km/soat, ${t} soat`,v*t,`${v} × ${t} = ${v*t} km.`,{t:'Necha km yo‘l bosdi?',w:[v+t,v*t+v,v*t-v,v*t+10]})}],
5:[e(5,0),e(5,1),e(5,2),e(5,3),e(4,4),
 ()=>{const p=any([10,20,25,50]),n=r(2,20)*20;return P(`${n} ning ${p}%`,n*p/100,`${n} : 100 × ${p} = ${n*p/100}.`,{d:[5,-5,10,-10,2],min:1})},
 ()=>{const a=r(2,9),b=r(2,6),c=r(2,6);return P(`${a} × ${b} × ${c} sm`,a*b*c,`${a} × ${b} × ${c} = ${a*b*c}.`,{t:'Quti hajmi (sm³)',w:[a+b+c,a*b*c+a,a*b+c,a*b*c-b]})},
 ()=>{const a=r(2,10)*2,h=r(3,12);return P(`Asosi ${a}, balandligi ${h}`,a*h/2,`${a} × ${h} : 2 = ${a*h/2}.`,{t:'Uchburchak yuzi',w:[a*h,a+h,a*h/2+h,a*h/2-2]})},
 ()=>{const a=r(30,90),b=r(30,80);return P(`${a}° va ${b}°`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}.`,{t:'Uchburchakning uchinchi burchagi',w:[a+b,190-a-b,170-a-b,200-a-b]})},
 ()=>{const [a,b]=any([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10]]);return P(`${a}/${b}`,a/b,`${a} : ${b} = ${N(a/b)}.`,{t:'O‘nli kasrga aylantir',w:[N(a/b/10),`${a},${b}`,N(b/10+a/100),`${b},${a}`,'0,05']})}],
6:[e(6,2),e(6,3),e(6,4),
 ()=>{const a=r(2,6),k=r(2,9),c=r(2,9);return P(`${a}x + ${c},  x = ${k}`,a*k+c,`${a} · ${k} + ${c} = ${a*k+c}.`,{t:'Ifoda qiymatini top',w:[a+k+c,a*(k+c),a*k,a*k+c+a]})},
 ()=>{const a=r(3,9),b=r(1,a-1),c=r(1,6);return P(`${a}x + ${c}x − ${b}x`,`${a+c-b}x`,`${a} + ${c} − ${b} = ${a+c-b}.`,{t:'Soddalashtir',w:[`${a+c+b}x`,`${a+c-b+1}x`,`${a+c-b}x²`,`${a+c}x`]})},
 ()=>{const [a,b]=any([[1,2],[2,3],[3,4],[2,5],[3,5]]),n=r(2,5);return P(`${a}/${b} : ${n}`,`${a/gcd6(a,b*n)}/${b*n/gcd6(a,b*n)}`,`Maxrajni ${n} ga ko‘paytir, keyin qisqartir.`,{w:[`${a*n}/${b}`,`${a}/${b+n}`,`${a+n}/${b*n}`,`${a+1}/${b*n+1}`]})},
 ()=>{const a=r(1,4),b=a+r(1,3),k=r(3,12);return P(`${(a+b)*k} ni ${a} : ${b} nisbatda bo‘l`,b*k,`Bir bo‘lak ${k}. Kattasi ${b} × ${k} = ${b*k}.`,{t:'Katta qismi nechaga teng?',w:[a*k,b*k+k,(a+b)*k-b,b*k-k]})},
 ()=>{const n=r(2,20)*10,p=any([10,20,50]);return P(`${n} soni ${p}% oshdi`,n+n*p/100,`${n} + ${n*p/100} = ${n+n*p/100}.`,{t:'Endi nechta?',w:[n+p,n-n*p/100,n*p/100,n+n*p/100+10]})}],
7:[e(7,0),e(7,1),e(7,2),e(7,3),e(6,0),e(6,1),e(9,2),
 ()=>{const a=r(2,9);return P(`(x + ${a})²`,`x² + ${2*a}x + ${a*a}`,'(a + b)² = a² + 2ab + b².',{t:'Qavsni och',w:[`x² + ${a*a}`,`x² + ${a}x + ${a*a}`,`x² + ${2*a}x + ${2*a}`,`x² − ${2*a}x + ${a*a}`]})},
 ()=>{const k=r(2,6),b=r(1,9),x=r(1,6);return P(`y = ${k}x + ${b},  x = ${x}`,k*x+b,`${k} · ${x} + ${b} = ${k*x+b}.`,{t:'y ni top',w:[k+x+b,k*(x+b),k*x,k*x+b+k]})}],
8:[e(8,0),e(8,1),e(8,2),e(8,3),
 ()=>{const a=r(2,6),x=r(2,9),b=r(1,12);return P(`${a}x − ${b} > ${a*x-b}`,`x > ${x}`,`${a}x > ${a*x}.`,{t:'Tengsizlikni yech',w:[`x < ${x}`,`x > ${x+1}`,`x > ${a*x}`,`x < ${x-1}`]})},
 ()=>{const x=r(4,12),a=r(1,x-1);return P(`|x − ${a}| = ${x-a},  x > ${a}`,x,`x − ${a} = ${x-a}.`,{t:X,w:[2*a-x,x+1,x-a,x+a]})},
 ()=>{const m=r(5,20),l=[m-r(2,4),m-1,m,m+r(1,3),m+r(4,9)];return P(mix(l).join(', '),m,`Tartiblasak: ${l.join(', ')}. O‘rtadagisi ${m}.`,{t:'Medianani top',w:l})}],
9:[e(9,0),e(9,1),e(9,3),
 ()=>{const [q,a]=any(TRIG.slice(0,11));return P(q,a,'Burchaklar jadvalini esla.',{w:['1/2','√2/2','√3/2','1','0','√3']})},
 ()=>{const n=r(2,6);return P(`${n} ta qizil, ${10-n} ta ko‘k shar`,N(n/10),`${n} : 10 = ${N(n/10)}.`,{t:'Qizil chiqish ehtimoli',w:[N((10-n)/10),N((n+1)/10),N((n-1)/10),'1',N(n/100)]})},
 ()=>{const a=r(1,4),b=a+r(1,5);return P(`(x − ${a})(x − ${b}) < 0`,`${a} < x < ${b}`,'Ko‘paytma ildizlar orasida manfiy.',{t:'Tengsizlikni yech',w:[`x < ${a}`,`x > ${b}`,`x < ${a}, x > ${b}`,`−${b} < x < −${a}`]})}],
10:[e(10,0),e(10,1),e(10,2),e(10,3),e(11,4),
 ()=>{const a=r(2,5),b=r(1,9),c=r(2,5);return P(`f(x) = ${a}x + ${b}, g(x) = x²`,a*c*c+b,`g(${c}) = ${c*c}, f(${c*c}) = ${a*c*c+b}.`,{t:`f(g(${c})) ni top`,w:[(a*c+b)**2,a*c+b,a*c*c,a*c*c+b+a]})},
 ()=>{const x=r(2,9),a=r(1,16);return P(`√(x + ${a}) = ${x+3}`,(x+3)**2-a,`x + ${a} = ${(x+3)**2}.`,{t:X,w:[(x+3)**2,(x+3)**2+a,x+3-a,(x+3)**2-a+2]})}],
11:[e(11,0),e(11,1),e(11,2),e(11,3),
 ()=>{const a=r(2,6),h=r(1,4)*3;return P(`Asosi ${a*a}, balandligi ${h}`,a*a*h/3,`V = S · h : 3 = ${a*a*h/3}.`,{t:'Piramida hajmi',w:[a*a*h,a*a*h/3+a,a*a+h,a*a*h/2]})},
 ()=>{const k=r(1,4)*3;return P(`Radiusi ${k}`,`${4*k**3/3}π`,`V = 4/3 · π · ${k}³.`,{t:'Shar hajmi',w:[`${4*k*k}π`,`${k**3}π`,`${4*k**3}π`,`${2*k**3/3}π`]})}]
};
function gcd6(a,b){return b?gcd6(b,a%b):a}
for(const g in yangi)SINF[+g+1][1]=yangi[g];
}
function matQ(g,n){
 if(!g)return SINF[0][1][Math.min(3,r(0,Math.floor((n-1)/2)+1))]();
 return any(SINF[g][1])()}
// l: til, g: sinf (0 bog‘cha, 1 nolavoy, 2 = 1-sinf ... 12 = 11-sinf), n: jangdagi nechanchi savol
function tilQ(l,g,n){
 const R=REJA[l][g],T=any(R[Math.min(R.length-1,Math.floor((n-1)/3))]),{D,H,n:nom}=TIL[l];
 const Q=(q,t,a,bad,full,say,first)=>({eng:1,l,q,t,a,bad:mix([...new Set(bad)].filter(x=>x!==a)).slice(0,3),full,h:'',say,first,pic:''});
 if(T=='~harf'||T=='~harf10'){const L=T=='~harf'?H:H.slice(0,10),h=any(L),o=L.filter(x=>x[2]!=h[2]),f=`${h[0]} = ${h[2]}`;
  return g<2||Math.random()<.6?Q(h[2],`Shu ${nom} harfni top`,h[0],o.map(x=>x[0]),f,h[1],1):Q(h[0],'Bu qaysi harf?',h[2],o.map(x=>x[2]),f,h[1])}
 if(T=='~kichik'){const h=any(H)[0];return Q(h,'Kichik harfini top',h.toLowerCase(),H.map(x=>x[0].toLowerCase()),`${h} = ${h.toLowerCase()}`,h,1)}
 if(T=='~raqam'||T=='~raqam5'){const m=T=='~raqam'?10:5,k=r(1,m),w=ARAB.Sonlar[k-1],b=[...Array(m)].map((_,i)=>i+1),f=`${arRaqam(k)} = ${k}`;
  return Math.random()<.5?Q(arRaqam(k),'Bu arabcha raqam nechchi?',String(k),b.map(String),f,w[1]):Q(String(k),'Arabcha raqamini top',arRaqam(k),b.map(arRaqam),f,w[1])}
 if(T=='~harakat'){const B=[['ب','b'],['ت','t'],['د','d'],['ر','r'],['س','s'],['ف','f'],['ك','k'],['ل','l'],['م','m'],['ن','n']],V3=[['\u064e','a'],['\u0650','i'],['\u064f','u']],[b,c]=mix(B),v=any(V3),al=V3.map(x=>[b[0]+x[0],b[1]+x[1]]);al.push([c[0]+v[0],c[1]+v[1]]);const w=[b[0]+v[0],b[1]+v[1]],k=Math.random()<.5?0:1;
  return Q(w[k],k?'Qaysi biri shunday o‘qiladi?':'Qanday o‘qiladi?',w[1-k],al.map(x=>x[1-k]),`${w[0]} = ${w[1]}`,'')}
 if(T=='~shakl'){const h=any(HARF),z='ادذرزو'.includes(h[0]);return Q(z?'ـ'+h[0]:'ـ'+h[0]+'ـ',z?'So‘z oxirida shunday. Qaysi harf?':'So‘z o‘rtasida shunday. Qaysi harf?',h[0],HARF.map(x=>x[0]),`${h[0]} = ${h[2]}`,h[1])}
 if(T=='~bosh'){const w=any(['Hayvonlar','Ovqatlar','Narsalar'].flatMap(x=>D[x])),a=w[1][0],al=H.map(x=>x[0].slice(-1).toLowerCase());return {...Q('_'+w[1].slice(1),'Birinchi harfini top',a,al,`${w[1]} = ${w[2]}`,w[1]),pic:w[0]}}
 if(T[0]=='='){const L=JUFT[T.slice(1)],w=any(L);return Q(w[0],T.slice(1),w[1],L.filter(x=>x!==w).map(x=>x[1]),`${w[0]} (${w[2]}), ${w[1]} (${w[3]})`,w[1])}
 const L=T=='Sonlar5'?D.Sonlar.slice(0,5):D[T],w=any(L),[pic,a,uz,gap]=w,o=L.filter(x=>x!==w),f=`${a} = ${uz}`;
 const k=g<2?'rasm':any([...(pic?(g<3?['rasm','rasm','suz']:['rasm','suz']):[]),...(g>2?['uz','ar']:[]),...(gap&&g>6?['gap','gap']:[])]);
 if(k=='rasm')return Q(a,/^\d/.test(pic)?'Shu sonni top':pic[0]=='#'?'Shu rangni top':'Rasmini top',pic,o.filter(x=>x[0]).map(x=>x[0]),f,a,1);
 if(k=='suz')return {...Q('',`Bu ${nom} nima?`,a,o.map(x=>x[1]),f,a),pic};
 if(k=='uz')return Q(uz,`${nom[0].toUpperCase()+nom.slice(1)}sini top`,a,o.map(x=>x[1]),f,a);
 if(k=='ar')return Q(a,'O‘zbekchasini top',uz,o.map(x=>x[2]),f,a,1);
 return Q(gap.replace('_','____'),'Bo‘sh joyga qaysi so‘z mos?',a,o.map(x=>x[1]),f,l=='en'?gap.replace('_',a):a)}

return{matQ,tilQ}})();
