// Telegram kitob janrlari bo‘yicha ma’lumot beruvchi bot
// Ishga tushirish uchun: npm install telegraf && node index.js

const { Telegraf, Markup } = require('telegraf');

// 👉 Tokenni shu yerda yoz
const token = '8029085423:AAGvR8ABDOUWNbzVX6uzaiOKGuq2LMRLQJo';
const bot = new Telegraf(token);

// === MA'LUMOTLAR BAZASI ===
const data = {
  "Klassik adabiyot": [
    { title: "Gamlet — Uilyam Shekspir", desc: "Daniya shahzodasi otasining o‘limi ortidagi haqiqatni izlaydi." },
    { title: "Urush va tinchlik — Lev Tolstoy", desc: "Napoleon urushlari davridagi Rossiya jamiyati hayoti." },
    { title: "Jinoyat va jazo — Fyodor Dostoyevskiy", desc: "Raskolnikovning vijdon azobi va ma'naviy tiklanishi." },
    { title: "Bechoralar — Viktor Gyugo", desc: "Jan Valjan ismli sobiq mahbusning insoniylik sari yo‘li." },
    { title: "Oliver Tvist — Charlz Dikkens", desc: "Londonda yetim bolaning adolat izlash kurashi." },
    { title: "Uch mushketyor — Aleksandr Dyuma", desc: "Do‘stlik va jasorat haqidagi tarixiy sarguzasht." },
    { title: "Don Kixot — Migel de Servantes", desc: "Ideallar orqasidan quvgan ritsar hikoyasi." },
    { title: "G‘urur va g‘araz — Jeyn Ostin", desc: "Sevgi va ijtimoiy tabaqalarning to‘qnashuvi." },
    { title: "Metamorfoza — Frants Kafka", desc: "Inson birdan hasharotga aylangach ichki fojia." },
    { title: "Otam Gorio — Onore de Balzak", desc: "Pul va muhabbat o‘rtasidagi insoniy fojia." }
  ],

  "Detektiv": [
    { title: "Sherlok Xolms sarguzashtlari — Artur Konan Doyl", desc: "Daho detektivning sirli jinoyatlarni ochishi." },
    { title: "O‘nta negr bola — Agata Kristi", desc: "Odamlar sirli tarzda o‘ladigan oroldagi voqea." },
    { title: "Sharq ekspressidagi qotillik — Agata Kristi", desc: "Mashhur poezdda sodir bo‘lgan jinoyat." },
    { title: "Da Vinchi kodi — Den Braun", desc: "San'at va din sirlari orasidagi izlanish." },
    { title: "Atirgul nomi — Umberto Eko", desc: "O‘rta asr monastiridagi qotillik sirini ochish." },
    { title: "Ayollarni nafrat qilgan erkak — Stig Larsson", desc: "Jurnalist va xaker o'tmishni fosh etadi." },
    { title: "Qor odam — Jo Nesbe", desc: "Norvegiyadagi seriyali qotilni tutish kurashi." },
    { title: "Jim bemor — Aleks Mayklidis", desc: "Qotillikdan keyin so‘zlamay qolgan ayol sirlari." },
    { title: "Poezddagi qiz — Pola Xokins", desc: "Har kuni poezdda kuzatilgan sirli ayol haqida triller." },
    { title: "Komissar Megre — Jorj Simenon", desc: "Klassik fransuz detektiv hikoyalari." }
  ],

  "Romantik romanlar": [
    { title: "Aql va his-tuyg‘u — Jeyn Ostin", desc: "Opa-singillar hayotida sevgi va mantiq to‘qnashuvi." },
    { title: "Uch metr balandlikda osmon — Federiko Mokkia", desc: "Yoshlarning ilk muhabbat va hayot sinovlari." },
    { title: "Daftar — Nikolos Sparks", desc: "Nafis va fojeaviy sevgi hikoyasi." },
    { title: "Sevuvchi — Margerit Dyuras", desc: "Fransuz qiz va xitoylik yigit muhabbati haqida." },
    { title: "Madam Bovari — Gustave Flober", desc: "Ideal muhabbat orzusi bilan yashagan ayol taqdiri." },
    { title: "Jeyn Eyр — Sharlotta Bronte", desc: "Erkinlik va muhabbat uchun kurashgan ayol hayoti." },
    { title: "Bo‘ronli dovonlar — Emi Bronte", desc: "Cheksiz ehtiros va alamli sevgi hikoyasi." },
    { title: "Bridget Jones kundaligi — Helen Fielding", desc: "Zamonaviy ayolning hayotiy kulgili tajribalari." },
    { title: "Men sendan oldin — Jojo Moyes", desc: "Muhabbat, hayot va umid haqida zamonaviy drama." },
    { title: "Sevish san’ati — Erix Fromm", desc: "Psixologik va falsafiy sevgi tahlili." }
  ],

  "Fantastika": [
    { title: "Uzuklar hukmdori — J.R.R. Tolkien", desc: "Yovuzlikka qarshi epik jang va jasorat." },
    { title: "Garri Potter — J.K. Rowling", desc: "Sehrgar bolakayning Hogwarts’dagi hayoti." },
    { title: "Narniya solnomalari — C.S. Lewis", desc: "Sehrli dunyo va yaxshilikning g‘alabasi." },
    { title: "Xobbit — Tolkien", desc: "Sarguzashtlarga to‘la sehrli safar." },
    { title: "Taxtlar o‘yini — Jorj Martin", desc: "Qirolliklar o‘rtasidagi siyosiy o‘yinlar." },
    { title: "Marslik — Endi Uir", desc: "Marsda qolib ketgan astronavtning omon qolishi." },
    { title: "Dyuна — Frank Gerbert", desc: "Siyosat, e’tiqod va kelajak sayyorasi haqida." },
    { title: "Amerika xudolari — Niel Geyman", desc: "Xudo va insonlar o‘rtasidagi ziddiyatlar." },
    { title: "Yer dengiz afsonalari — Ursula Le Guin", desc: "Sehr va donolik haqidagi epik hikoya." },
    { title: "Qorong‘ulik asboblari — Filipp Pulman", desc: "Parallel olamlar va sirli hodisalar." }
  ],

  "Ilmiy fantastika": [
    { title: "1984 — Jorj Oruell", desc: "Totalitar jamiyatdagi kuzatuv va erkinlik yo‘qotilishi." },
    { title: "Jasur yangi dunyo — Oldos Haksli", desc: "Texnologiyalar orqali boshqarilgan kelajak." },
    { title: "451° Farengeyt — Rey Bredberi", desc: "Kitoblar yoqiladigan jamiyat haqida ogohlantirish." },
    { title: "Asos — Isaak Azimov", desc: "Koinot imperiyasining qulashi va qayta tiklanishi." },
    { title: "Kosmos odysseyasi — Artur Klark", desc: "Insoniyat va sun’iy intellekt o‘rtasidagi evolyutsiya." },
    { title: "Androidlar orzu qiladimi? — Filipp K. Dik", desc: "Texnologiya va insoniylik chegaralari haqida." },
    { title: "11/22/63 — Stiven King", desc: "Vaqt sayohati orqali tarixni o‘zgartirish." },
    { title: "Solaris — Stanislav Lem", desc: "Koinotdagi ong va tuyg‘ular tahlili." },
    { title: "Ender o‘yini — Orson Kard", desc: "Yosh daho insoniyatni himoya qiladi." },
    { title: "Galaktika bo‘ylab yo‘lovchi qo‘llanmasi — Duglas Adams", desc: "Hazilomuz kosmik sarguzasht." }
  ],

  "Triller / Sarguzasht": [
    { title: "Farishtalar va jinlar — Den Braun", desc: "Vatikan sirlari va ilmiy jumboqlar." },
    { title: "Qo‘chqorlar jimligi — Tomas Xarris", desc: "Psixopat qotil va uni tutuvchi agent." },
    { title: "Yo‘qolgan qiz — Gillian Flynn", desc: "Er-xotin o‘rtasidagi sirlarga boy triller." },
    { title: "Born identifikatsiyasi — Robert Ladlam", desc: "Xotirasini yo‘qotgan agentning haqiqat izlash yo‘li." },
    { title: "It — Stiven King", desc: "Qo‘rquv va bolalik travmalari haqidagi dahshat." },
    { title: "Yorqinlik — Stiven King", desc: "Tog‘dagi mehmonxonada ruhiy buzilish hikoyasi." },
    { title: "Yurassik park — Maykl Krayton", desc: "Dinozavrlar tiriltirilgan orolning fojiali sarguzashti." },
    { title: "Ochlar o‘yini — Syuzen Kollinz", desc: "Yoshlar o‘lim o‘yini orqali tirik qolishga harakat qiladi." },
    { title: "Qonli iz — Jeyms Patterson", desc: "Murakkab jinoyatlar zanjiri." },
    { title: "G‘alati odamlar — Din Kuns", desc: "Sirli kuchlarga ega odamlarga qarshi jang." }
  ],

  "Falsafa va psixologiya": [
    { title: "Inson ma’nosi izlab — Viktor Frankl", desc: "Qatag‘on sharoitida hayot ma’nosini topish haqida." },
    { title: "Zardusht shunday degan — Fridrix Nitsshe", desc: "Inson ruhiy yuksalishi haqida falsafiy asar." },
    { title: "Sevish san’ati — Erix Fromm", desc: "Sevgi mohiyatini tahlil qiluvchi asar." },
    { title: "Orzular talqini — Zigmund Freyd", desc: "Tushlar orqasidagi ruhiy jarayonlar haqida." },
    { title: "Inson va uning ramzlari — Karl Jung", desc: "Arxetiplar va ong osti haqida ilmiy tahlil." },
    { title: "Begona — Albert Kamyu", desc: "Absurdlilik va befarqlik falsafasi." },
    { title: "Ko‘ngil aynishi — Jan-Pol Sartr", desc: "Ekzistensializmning asosiy namunasidir." },
    { title: "Tajriba — M. Monten", desc: "Inson hayoti va aql haqida esselar to‘plami." },
    { title: "Hayot qisqaligi haqida — Seneka", desc: "Vaqtni qadrlash falsafasi." },
    { title: "Hayvonlar fermasi — Jorj Oruell", desc: "Totalitar jamiyatga satirik allegoriya." }
  ],

  "Tarixiy romanlar": [
    { title: "Ayvenho — Valter Skott", desc: "O‘rta asr ritsarlari va ingliz jamiyati hayoti." },
    { title: "Grafinya de Monsoro — Dyuma", desc: "Fransiya saroyidagi siyosiy va sevgi intrigalari." },
    { title: "Osmon ustunlari — Ken Follett", desc: "Sobor qurilishi va inson orzulari haqida." },
    { title: "Men, Klavdiy — Robert Grevs", desc: "Rim imperatori Klavdiyning hayoti haqida." },
    { title: "Uylanishlar saroyi — Hilari Mantel", desc: "Tudorlar davridagi siyosiy o‘yinlar." },
    { title: "Atirgul nomi — Umberto Eko", desc: "O‘rta asr monastiri sirlariga oid detektiv tarixiy roman." },
    { title: "Shogun — Jeyms Klayv", desc: "Yapon madaniyatiga kirib borayotgan ingliz dengizchisi haqida." },
    { title: "Saks va normanlar — Bernard Kornuell", desc: "Angliya tarixidagi janglar." },
    { title: "Shamol bilan ketganlar — Margaret Mitchell", desc: "Amerika fuqarolar urushi davrida sevgi va yo‘qotish." },
    { title: "Aleksandr haqida romanlar — M. Renault", desc: "Aleksandr Makedonskiyning hayoti haqida epik asar." }
  ],

  "O‘zini rivojlantirish": [
    { title: "Do‘st orttirish va odamlarga ta’sir o‘tkazish — Deyl Karnegi", desc: "Muloqot va insonlar bilan aloqani yaxshilash." },
    { title: "Samarali odamlarning 7 odati — Stiven Kovi", desc: "Shaxsiy rivojlanishning universal tamoyillari." },
    { title: "Ferrarisini sotgan rohib — Robin Sharma", desc: "Ma’naviyat va baxt sari yo‘l." },
    { title: "O‘yla va boy bo‘l — Napoleon Hill", desc: "Muvaffaqiyat psixologiyasi haqida klassik asar." },
    { title: "Qo‘pol haqiqat san’ati — Mark Manson", desc: "Hayotni soddaligi bilan qabul qilish haqida." },
    { title: "Hayot uchun 12 qoida — Jordan Peterson", desc: "Inson intizomi va ma’naviy barqarorlik haqida." },
    { title: "Yutug‘ sari yo‘l — Brian Tracy", desc: "Maqsad va harakat motivatsiyasi." },
    { title: "Fikr tarzi — Carol Dweck", desc: "O‘sish mentalitetining kuchi haqida." },
    { title: "Siriya — Rhonda Byrne", desc: "Ijobiy fikr va energiya kuchi haqida." },
    { title: "Hozirgi kuch — Eckhart Tolle", desc: "Hozirgi daqiqada yashash san’ati." }
  ],

  "Bolalar va yoshlar adabiyoti": [
    { title: "Kichik shahzoda — Antuan de Sent-Ekzyuperi", desc: "Sevgi va insoniylik haqidagi falsafiy ertak." },
    { title: "Alisa mo‘jizalar mamlakatida — Lyuvis Kerroll", desc: "Sehrli dunyoda sarguzashtli sayohat." },
    { title: "Karlson tomda yashaydi — Astrid Lindgren", desc: "Do‘stlik va bolalik quvonchlari." },
    { title: "Tom Soyer sarguzashtlari — Mark Tven", desc: "Bolalik sarguzashtlari va do‘stlik haqida." },
    { title: "Xobbit — Tolkien", desc: "Sarguzashtlarga to‘la mo‘jaz hikoya." },
    { title: "Matilda — Roald Dal", desc: "Aql bovar qilmas qobiliyatli qiz haqida." },
    { title: "Narniya solnomalari — C.S. Lewis", desc: "Sehrli olam va yaxshilikning g‘alabasi." },
    { title: "Oz mo‘jizakor yurti — L. Frank Baum", desc: "Doroti va uning sarguzashtlari haqida." },
    { title: "Garri Potter — J.K. Rowling", desc: "Sehrgar o‘quvchi va uning do‘stlari haqida." },
    { title: "Pinokkio — Karlo Kollodi", desc: "Yolg‘onning oqibatlari haqidagi ertak." }
  ]
};

// === BOSHLANISH /start ===
bot.start((ctx) => {
  const genres = Object.keys(data);
  const buttons = genres.map(g => [Markup.button.callback(g, `genre_${g}`)]);
  ctx.reply('📚 Salom! Quyidagi janrlardan birini tanlang:', Markup.inlineKeyboard(buttons));
});

// === JANR TANLANGANDA ===
Object.keys(data).forEach(genre => {
  bot.action(`genre_${genre}`, (ctx) => {
    const books = data[genre];
    const buttons = books.map(b => [Markup.button.callback(b.title, `book_${b.title}`)]);
    ctx.reply(`📖 ${genre} janridagi 10 ta mashhur kitob:`, Markup.inlineKeyboard(buttons));
  });
});

// === KITOB TANLANGANDA ===
Object.values(data).flat().forEach(book => {
  bot.action(`book_${book.title}`, (ctx) => {
    ctx.reply(`📘 ${book.title}\n${book.desc}`);
  });
});

// === ISHGA TUSHURISH ===
bot.launch();
console.log('✅ Bot ishga tushdi! Telegram orqali /start yuboring.');
