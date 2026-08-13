// Basic everyday phrases, grouped by category, with Russian and Kyrgyz
// translations side by side so both can be practiced together.
const PHRASES = [
  {
    category: 'Greetings',
    items: [
      { en: 'Hello', ru: 'Привет', ruTr: 'Privet', ky: 'Салам', kyTr: 'Salam' },
      { en: 'Hello (formal)', ru: 'Здравствуйте', ruTr: 'Zdravstvuyte', ky: 'Салам алейкум', kyTr: 'Salam aleykum' },
      { en: 'Good morning', ru: 'Доброе утро', ruTr: 'Dobroye utro', ky: 'Кутман таң менен', kyTr: 'Kutman tañ menen' },
      { en: 'Good evening', ru: 'Добрый вечер', ruTr: 'Dobryy vecher', ky: 'Кеч жарык', kyTr: 'Kech zharyk' },
      { en: 'Good night', ru: 'Спокойной ночи', ruTr: 'Spokoynoy nochi', ky: 'Жакшы түн', kyTr: 'Zhakshy tün' },
      { en: 'Goodbye', ru: 'До свидания', ruTr: 'Do svidaniya', ky: 'Кош болуңуз', kyTr: 'Kosh boluñuz' },
    ],
  },
  {
    category: 'Politeness',
    items: [
      { en: 'Please', ru: 'Пожалуйста', ruTr: 'Pozhaluysta', ky: 'Сураныч', kyTr: 'Suranych' },
      { en: 'Thank you', ru: 'Спасибо', ruTr: 'Spasibo', ky: 'Рахмат', kyTr: 'Rakhmat' },
      { en: 'You’re welcome', ru: 'Не за что', ruTr: 'Ne za chto', ky: 'Эч нерсе эмес', kyTr: 'Ech nerse emes' },
      { en: 'Excuse me / Sorry', ru: 'Извините', ruTr: 'Izvinite', ky: 'Кечиресиз', kyTr: 'Kechiresiz' },
      { en: 'Yes', ru: 'Да', ruTr: 'Da', ky: 'Ооба', kyTr: 'Ooba' },
      { en: 'No', ru: 'Нет', ruTr: 'Net', ky: 'Жок', kyTr: 'Zhok' },
    ],
  },
  {
    category: 'Introductions',
    items: [
      { en: 'How are you?', ru: 'Как дела?', ruTr: 'Kak dela?', ky: 'Кандайсыз?', kyTr: 'Kandaysyz?' },
      { en: 'I’m fine, thanks', ru: 'Хорошо, спасибо', ruTr: 'Khorosho, spasibo', ky: 'Жакшы, рахмат', kyTr: 'Zhakshy, rakhmat' },
      { en: 'What is your name?', ru: 'Как тебя зовут?', ruTr: 'Kak tebya zovut?', ky: 'Атыңыз ким?', kyTr: 'Atyñyz kim?' },
      { en: 'My name is…', ru: 'Меня зовут…', ruTr: 'Menya zovut…', ky: 'Менин атым…', kyTr: 'Menin atym…' },
      { en: 'Nice to meet you', ru: 'Приятно познакомиться', ruTr: 'Priyatno poznakomit’sya', ky: 'Таанышканыма кубанычтамын', kyTr: 'Taanyshkanyma kubanychtamyn' },
      { en: 'Where are you from?', ru: 'Откуда вы?', ruTr: 'Otkuda vy?', ky: 'Сиз кайдансыз?', kyTr: 'Siz kaydansyz?' },
    ],
  },
  {
    category: 'Everyday questions',
    items: [
      { en: 'I don’t understand', ru: 'Я не понимаю', ruTr: 'Ya ne ponimayu', ky: 'Мен түшүнбөй жатам', kyTr: 'Men tüshünböy zhatam' },
      { en: 'Do you speak English?', ru: 'Вы говорите по-английски?', ruTr: 'Vy govorite po-angliyski?', ky: 'Сиз англисче сүйлөйсүзбү?', kyTr: 'Siz anglische süylöysüzbü?' },
      { en: 'How much does it cost?', ru: 'Сколько это стоит?', ruTr: 'Skol’ko eto stoit?', ky: 'Бул канча турат?', kyTr: 'Bul kancha turat?' },
      { en: 'Where is…?', ru: 'Где находится…?', ruTr: 'Gde nakhoditsya…?', ky: '… кайда жайгашкан?', kyTr: '… kayda zhaygashkan?' },
      { en: 'Help!', ru: 'Помогите!', ruTr: 'Pomogite!', ky: 'Жардам бериңиз!', kyTr: 'Zhardam beriñiz!' },
      { en: 'I love you', ru: 'Я тебя люблю', ruTr: 'Ya tebya lyublyu', ky: 'Мен сени сүйөм', kyTr: 'Men seni süyöm' },
    ],
  },
  {
    category: 'Time words',
    items: [
      { en: 'Today', ru: 'Сегодня', ruTr: 'Segodnya', ky: 'Бүгүн', kyTr: 'Bügün' },
      { en: 'Tomorrow', ru: 'Завтра', ruTr: 'Zavtra', ky: 'Эртең', kyTr: 'Erteñ' },
      { en: 'Yesterday', ru: 'Вчера', ruTr: 'Vchera', ky: 'Кечээ', kyTr: 'Kecheye' },
      { en: 'Water', ru: 'Вода', ruTr: 'Voda', ky: 'Суу', kyTr: 'Suu' },
    ],
  },
  {
    category: 'Numbers 1–10',
    items: [
      { en: 'One', ru: 'Один', ruTr: 'Odin', ky: 'Бир', kyTr: 'Bir' },
      { en: 'Two', ru: 'Два', ruTr: 'Dva', ky: 'Эки', kyTr: 'Eki' },
      { en: 'Three', ru: 'Три', ruTr: 'Tri', ky: 'Үч', kyTr: 'Üch' },
      { en: 'Four', ru: 'Четыре', ruTr: 'Chetyre', ky: 'Төрт', kyTr: 'Tört' },
      { en: 'Five', ru: 'Пять', ruTr: 'Pyat’', ky: 'Беш', kyTr: 'Besh' },
      { en: 'Six', ru: 'Шесть', ruTr: 'Shest’', ky: 'Алты', kyTr: 'Alty' },
      { en: 'Seven', ru: 'Семь', ruTr: 'Sem’', ky: 'Жети', kyTr: 'Zheti' },
      { en: 'Eight', ru: 'Восемь', ruTr: 'Vosem’', ky: 'Сегиз', kyTr: 'Segiz' },
      { en: 'Nine', ru: 'Девять', ruTr: 'Devyat’', ky: 'Тогуз', kyTr: 'Toguz' },
      { en: 'Ten', ru: 'Десять', ruTr: 'Desyat’', ky: 'Он', kyTr: 'On' },
    ],
  },
];

if (typeof module !== 'undefined') module.exports = PHRASES;
