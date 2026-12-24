/* ============================================================
   LEXICA 431 — данные
   ============================================================ */

/* --- предметы на 3D-столе. id совпадает с объектом в scene.js --- */
const TABLE = [
  { id:'teller',  art:'der', de:'Teller',      ru:'тарелка',        pl:'die Teller',      ex:'Der Teller ist noch heiß. — Тарелка ещё горячая.' },
  { id:'gabel',   art:'die', de:'Gabel',       ru:'вилка',          pl:'die Gabeln',      ex:'Die Gabel liegt links. — Вилка лежит слева.' },
  { id:'messer',  art:'das', de:'Messer',      ru:'нож',            pl:'die Messer',      ex:'Das Messer liegt rechts. — Нож лежит справа.' },
  { id:'loeffel', art:'der', de:'Löffel',      ru:'ложка',          pl:'die Löffel',      ex:'Ich brauche einen Löffel. — Мне нужна ложка.' },
  { id:'glas',    art:'das', de:'Glas',        ru:'стакан, бокал',  pl:'die Gläser',      ex:'Noch ein Glas Wasser, bitte. — Ещё стакан воды, пожалуйста.' },
  { id:'flasche', art:'die', de:'Flasche',     ru:'бутылка',        pl:'die Flaschen',    ex:'Eine Flasche Wein, bitte. — Бутылку вина, пожалуйста.' },
  { id:'karte',   art:'die', de:'Speisekarte', ru:'меню',           pl:'die Speisekarten',ex:'Die Speisekarte, bitte. — Меню, пожалуйста.' },
  { id:'kerze',   art:'die', de:'Kerze',       ru:'свеча',          pl:'die Kerzen',      ex:'Auf dem Tisch steht eine Kerze. — На столе стоит свеча.' },
  { id:'serviette',art:'die',de:'Serviette',   ru:'салфетка',       pl:'die Servietten',  ex:'Haben Sie eine Serviette? — У вас есть салфетка?' }
];

/* --- меню --- */
const KARTE = [
  { key:'vor', tab:'Vorspeisen', title:'Закуски', items:[
    { art:'die', de:'Suppe',        ru:'суп',              p:'5,50' },
    { art:'der', de:'Salat',        ru:'салат',            p:'7,20' },
    { art:'die', de:'Brezel',       ru:'брецель',          p:'2,80' },
    { art:'die', de:'Brühe',        ru:'бульон',           p:'4,90' },
    { art:'das', de:'Brot',         ru:'хлеб',             p:'1,50' },
    { art:'die', de:'Vorspeise',    ru:'закуска',          p:'6,00' }
  ]},
  { key:'haupt', tab:'Hauptgerichte', title:'Основные блюда', items:[
    { art:'das', de:'Schnitzel',    ru:'шницель',          p:'16,90' },
    { art:'die', de:'Bratwurst',    ru:'жареная колбаска', p:'11,50' },
    { art:'der', de:'Braten',       ru:'жаркое',           p:'18,40' },
    { art:'die', de:'Nudeln',       ru:'лапша, паста',     p:'12,00' },
    { art:'der', de:'Fisch',        ru:'рыба',             p:'19,80' },
    { art:'das', de:'Hähnchen',     ru:'курица',           p:'14,20' },
    { art:'das', de:'Rindfleisch',  ru:'говядина',         p:'21,00' },
    { art:'das', de:'Hauptgericht', ru:'основное блюдо',   p:'—' }
  ]},
  { key:'bei', tab:'Beilagen', title:'Гарниры', items:[
    { art:'die', de:'Kartoffeln',   ru:'картофель',        p:'3,90' },
    { art:'der', de:'Reis',         ru:'рис',              p:'3,50' },
    { art:'die', de:'Pommes',       ru:'картофель фри',    p:'4,20' },
    { art:'das', de:'Gemüse',       ru:'овощи',            p:'4,60' },
    { art:'das', de:'Sauerkraut',   ru:'квашеная капуста', p:'3,80' },
    { art:'der', de:'Knödel',       ru:'кнедлик',          p:'4,10' }
  ]},
  { key:'nach', tab:'Nachspeisen', title:'Десерты', items:[
    { art:'der', de:'Kuchen',       ru:'пирог',            p:'5,20' },
    { art:'das', de:'Eis',          ru:'мороженое',        p:'4,80' },
    { art:'der', de:'Apfelstrudel', ru:'яблочный штрудель',p:'6,40' },
    { art:'die', de:'Sahne',        ru:'сливки',           p:'0,90' },
    { art:'die', de:'Nachspeise',   ru:'десерт',           p:'—' },
    { art:'die', de:'Schokolade',   ru:'шоколад',          p:'3,60' }
  ]},
  { key:'trink', tab:'Getränke', title:'Напитки', items:[
    { art:'das', de:'Wasser',       ru:'вода',             p:'2,50' },
    { art:'das', de:'Bier',         ru:'пиво',             p:'4,90' },
    { art:'der', de:'Wein',         ru:'вино',             p:'6,50' },
    { art:'der', de:'Kaffee',       ru:'кофе',             p:'3,20' },
    { art:'der', de:'Saft',         ru:'сок',              p:'3,40' },
    { art:'der', de:'Tee',          ru:'чай',              p:'2,90' },
    { art:'die', de:'Limonade',     ru:'лимонад',          p:'3,10' },
    { art:'das', de:'Getränk',      ru:'напиток',          p:'—' }
  ]},
  { key:'menschen', tab:'Im Lokal', title:'Люди и слова', items:[
    { art:'der', de:'Kellner',      ru:'официант',         p:'—' },
    { art:'die', de:'Kellnerin',    ru:'официантка',       p:'—' },
    { art:'der', de:'Gast',         ru:'гость',            p:'—' },
    { art:'die', de:'Rechnung',     ru:'счёт',             p:'—' },
    { art:'das', de:'Trinkgeld',    ru:'чаевые',           p:'10%' },
    { art:'die', de:'Bestellung',   ru:'заказ',            p:'—' },
    { art:'der', de:'Tisch',        ru:'стол, столик',     p:'—' },
    { art:'die', de:'Reservierung', ru:'бронь',            p:'—' }
  ]}
];

/* --- диалог --- */
const DIALOG = [
  { who:'K', de:'Guten Abend! Haben Sie reserviert?', ru:'Добрый вечер! У вас забронировано?' },
  { who:'G', de:'Guten Abend. Ja, auf den Namen Gribov. Ein Tisch für zwei Personen.', ru:'Добрый вечер. Да, на фамилию Грибов. Столик на двоих.' },
  { who:'K', de:'Sehr gut. Folgen Sie mir bitte. Hier ist die Speisekarte.', ru:'Отлично. Пройдёмте за мной. Вот меню.' },
  { who:'G', de:'Danke. Was können Sie empfehlen?', ru:'Спасибо. Что вы посоветуете?' },
  { who:'K', de:'Das Schnitzel mit Kartoffeln ist heute sehr gut.', ru:'Шницель с картофелем сегодня очень хорош.' },
  { who:'G', de:'Dann nehme ich das Schnitzel. Und einen grünen Salat, bitte.', ru:'Тогда я возьму шницель. И зелёный салат, пожалуйста.' },
  { who:'K', de:'Und zu trinken?', ru:'А из напитков?' },
  { who:'G', de:'Ein Glas Wasser ohne Kohlensäure und ein Bier, bitte.', ru:'Стакан воды без газа и пиво, пожалуйста.' },
  { who:'K', de:'Gerne. Ich bringe es sofort.', ru:'С удовольствием. Сейчас принесу.' },
  { who:'K', de:'So, bitte schön. Guten Appetit!', ru:'Вот, пожалуйста. Приятного аппетита!' },
  { who:'G', de:'Danke schön. Entschuldigung, ich brauche noch eine Gabel.', ru:'Большое спасибо. Извините, мне нужна ещё вилка.' },
  { who:'K', de:'Selbstverständlich. Hat es geschmeckt?', ru:'Разумеется. Вам понравилось?' },
  { who:'G', de:'Es war ausgezeichnet. Die Rechnung, bitte.', ru:'Было превосходно. Счёт, пожалуйста.' },
  { who:'K', de:'Zusammen oder getrennt?', ru:'Вместе или раздельно?' },
  { who:'G', de:'Zusammen, bitte. Stimmt so.', ru:'Вместе, пожалуйста. Сдачи не надо.' },
  { who:'K', de:'Vielen Dank und einen schönen Abend noch!', ru:'Большое спасибо и приятного вечера!' }
];

/* --- конструкции --- */
const PHRASEN = [
  { de:'Ich hätte gern …',              ru:'Я бы хотел(а) …',             use:'Самая вежливая форма заказа. Дальше — <b>Akkusativ</b>: <b>einen</b> Salat, <b>eine</b> Suppe, <b>ein</b> Bier.' },
  { de:'Ich nehme …',                   ru:'Я возьму …',                  use:'Короче и увереннее. <b>Ich nehme das Schnitzel.</b>' },
  { de:'Für mich bitte …',              ru:'Мне, пожалуйста, …',          use:'Когда заказываете на компанию. Дальше тоже <b>Akkusativ</b>: <b>einen</b> Salat, <b>eine</b> Suppe.' },
  { de:'Was können Sie empfehlen?',     ru:'Что вы посоветуете?',         use:'Работает всегда. И официант вас сразу любит.' },
  { de:'Ein Tisch für zwei Personen.',  ru:'Столик на двоих.',            use:'Меняете число: <b>für drei / für vier Personen</b>.' },
  { de:'Haben Sie einen Tisch frei?',   ru:'У вас есть свободный столик?',use:'Без брони. <b>frei</b> — свободный, <b>besetzt</b> — занят.' },
  { de:'Die Speisekarte, bitte.',       ru:'Меню, пожалуйста.',           use:'Два слова и <b>bitte</b> — это уже полноценная просьба.' },
  { de:'Noch ein Glas Wasser, bitte.',  ru:'Ещё стакан воды, пожалуйста.',use:'<b>noch ein</b> — «ещё один». Универсальная добавка.' },
  { de:'Ich bin allergisch gegen …',    ru:'У меня аллергия на …',        use:'Дальше <b>Akkusativ</b>: <b>gegen Nüsse, gegen Milch</b>.' },
  { de:'Hat es geschmeckt?',            ru:'Вам понравилось (на вкус)?',  use:'Вопрос официанта. Ответ: <b>Ja, sehr gut!</b>' },
  { de:'Die Rechnung, bitte.',          ru:'Счёт, пожалуйста.',           use:'Главная фраза вечера. Или <b>Zahlen, bitte.</b>' },
  { de:'Zusammen oder getrennt?',       ru:'Вместе или раздельно?',       use:'Вопрос про оплату. Ответ: <b>Zusammen.</b> / <b>Getrennt.</b>' }
];

/* --- вердикты теста --- */
const VERDICTS = [
  { min:0,  t:'Ты заказал воду. Показал пальцем. Это тоже результат — но давай ещё раз.' },
  { min:4,  t:'Ты бы поел. Не то, что хотел, но поел. Прогони карточки и вернись.' },
  { min:7,  t:'Официант тебя понял с первого раза. Он даже не перешёл на английский.' },
  { min:9,  t:'Ты заказал, доел, попросил счёт и оставил чаевые. Ресторан можно открывать.' }
];
