// Full set of Cyrillic letters used by Russian and/or Kyrgyz.
// Russian uses 33 letters (all except Ң, Ө, Ү).
// Kyrgyz uses all 36 (the 33 Russian letters plus Ң, Ө, Ү).
//
// "arabic" is a *phonetic approximation* using Arabic script, meant as a
// reading aid for people literate in Arabic script. Standard Arabic (28
// letters) lacks several Slavic/Turkic sounds (v, p, g-hard, ch, zh, ng,
// and vowels like ы/ө/ү), so a handful of extended letters borrowed from
// Persian/Kurdish/Ottoman & Central-Asian Arabic-script traditions are
// used where they give a closer match: پ چ ژ گ ۋ ڭ ۆ. This is a teaching
// approximation, not a formal transliteration standard.
const LETTERS = [
  { upper: 'А', lower: 'а', name: 'а', sound: '"a" as in "father"', arabic: 'ا', inRu: true, inKy: true },
  { upper: 'Б', lower: 'б', name: 'бэ', sound: '"b" as in "boy"', arabic: 'ب', inRu: true, inKy: true },
  { upper: 'В', lower: 'в', name: 'вэ', sound: '"v" as in "van"', arabic: 'ۋ', arabicNote: 'Standard Arabic has no "v" — this is the extended letter used for "v" in Central Asian (Kazakh/Kyrgyz) Arabic-script writing.', inRu: true, inKy: true },
  { upper: 'Г', lower: 'г', name: 'гэ', sound: '"g" as in "go" (hard g)', arabic: 'گ', arabicNote: 'Extended letter used in Persian/Urdu/Kurdish for a hard "g" — standard Arabic ج/غ are not accurate matches.', inRu: true, inKy: true },
  { upper: 'Д', lower: 'д', name: 'дэ', sound: '"d" as in "day"', arabic: 'د', inRu: true, inKy: true },
  { upper: 'Е', lower: 'е', name: 'е', sound: '"ye" as in "yes"', arabic: 'يه', inRu: true, inKy: true },
  { upper: 'Ё', lower: 'ё', name: 'ё', sound: '"yo" as in "yolk"', arabic: 'يو', arabicNote: 'Arabic و covers both "o" and "u" — context distinguishes Ё (yo) from Ю (yu).', inRu: true, inKy: true },
  { upper: 'Ж', lower: 'ж', name: 'жэ', sound: '"zh" as in "measure" (French j)', arabic: 'ژ', arabicNote: 'Extended Persian/Kurdish/Urdu letter — an exact match for this sound.', inRu: true, inKy: true },
  { upper: 'З', lower: 'з', name: 'зэ', sound: '"z" as in "zoo"', arabic: 'ز', inRu: true, inKy: true },
  { upper: 'И', lower: 'и', name: 'и', sound: '"ee" as in "see"', arabic: 'ي', inRu: true, inKy: true },
  { upper: 'Й', lower: 'й', name: 'и краткое', sound: 'short "y" glide, as in "boy"', arabic: 'ي', arabicNote: 'Same base letter as И, but a short non-syllabic glide, not a full vowel.', inRu: true, inKy: true },
  { upper: 'К', lower: 'к', name: 'ка', sound: '"k" as in "kite"', arabic: 'ك', inRu: true, inKy: true },
  { upper: 'Л', lower: 'л', name: 'эль', sound: '"l" as in "lamp"', arabic: 'ل', inRu: true, inKy: true },
  { upper: 'М', lower: 'м', name: 'эм', sound: '"m" as in "moon"', arabic: 'م', inRu: true, inKy: true },
  { upper: 'Н', lower: 'н', name: 'эн', sound: '"n" as in "no"', arabic: 'ن', inRu: true, inKy: true },
  { upper: 'Ң', lower: 'ң', name: 'эң', sound: '"ng" as in "sing" (velar nasal)', arabic: 'ڭ', arabicNote: 'This is the historical Ottoman/Central-Asian Arabic-script letter (kef with three dots) used for exactly this sound — an authentic match, not a Standard Arabic letter.', inRu: false, inKy: true },
  { upper: 'О', lower: 'о', name: 'о', sound: '"o" as in "more"', arabic: 'و', inRu: true, inKy: true },
  { upper: 'Ө', lower: 'ө', name: 'ө', sound: 'like German "ö" / French "eu" — round your lips while saying "e"', arabic: 'ؤ', arabicNote: 'No exact Arabic equivalent; this is a rough approximation.', inRu: false, inKy: true },
  { upper: 'П', lower: 'п', name: 'пэ', sound: '"p" as in "pen"', arabic: 'پ', arabicNote: 'Standard Arabic has no "p" (only ب/"b") — this is the extended Persian/Urdu/Kurdish letter for "p".', inRu: true, inKy: true },
  { upper: 'Р', lower: 'р', name: 'эр', sound: 'rolled "r", as in Spanish "perro"', arabic: 'ر', inRu: true, inKy: true },
  { upper: 'С', lower: 'с', name: 'эс', sound: '"s" as in "sun"', arabic: 'س', inRu: true, inKy: true },
  { upper: 'Т', lower: 'т', name: 'тэ', sound: '"t" as in "top"', arabic: 'ت', inRu: true, inKy: true },
  { upper: 'У', lower: 'у', name: 'у', sound: '"oo" as in "moon"', arabic: 'و', inRu: true, inKy: true },
  { upper: 'Ү', lower: 'ү', name: 'ү', sound: 'like German "ü" / French "u" — round your lips while saying "ee"', arabic: 'ۆ', arabicNote: 'No exact Arabic equivalent; borrowed from Kurdish Sorani script as the closest approximation.', inRu: false, inKy: true },
  { upper: 'Ф', lower: 'ф', name: 'эф', sound: '"f" as in "fun"', arabic: 'ف', inRu: true, inKy: true },
  { upper: 'Х', lower: 'х', name: 'ха', sound: 'like Arabic "خ" (rasping "kh", as in "Bach")', arabic: 'خ', inRu: true, inKy: true },
  { upper: 'Ц', lower: 'ц', name: 'цэ', sound: '"ts" as in "cats"', arabic: 'تس', arabicNote: 'No single Arabic letter — approximated with the two-letter combination "ت‌س".', inRu: true, inKy: true },
  { upper: 'Ч', lower: 'ч', name: 'че', sound: '"ch" as in "chair"', arabic: 'چ', arabicNote: 'Extended Persian/Urdu/Kurdish letter — an exact match for this sound.', inRu: true, inKy: true },
  { upper: 'Ш', lower: 'ш', name: 'ша', sound: '"sh" as in "shoe"', arabic: 'ش', inRu: true, inKy: true },
  { upper: 'Щ', lower: 'щ', name: 'ща', sound: 'long, soft "shch" — like saying "sh" and "ch" blended together', arabic: 'شچ', arabicNote: 'No single Arabic letter — approximated with the two-letter combination "ش‌چ".', inRu: true, inKy: true },
  { upper: 'Ъ', lower: 'ъ', name: 'твёрдый знак', sound: 'no sound of its own — a "hard sign" that blocks softening between a consonant and a following е/ё/ю/я', arabic: '—', arabicNote: 'Silent separator; no Arabic equivalent.', inRu: true, inKy: true, silent: true },
  { upper: 'Ы', lower: 'ы', name: 'ы', sound: 'a dark, central vowel between "i" and "u" (like Turkish dotless ı), pronounced with the tongue pulled back', arabic: 'ي', arabicNote: 'No exact Arabic equivalent — this is only a rough approximation, the real sound is further back in the mouth.', inRu: true, inKy: true },
  { upper: 'Ь', lower: 'ь', name: 'мягкий знак', sound: 'no sound of its own — a "soft sign" that palatalizes (softens) the preceding consonant', arabic: '—', arabicNote: 'Silent modifier; no Arabic equivalent.', inRu: true, inKy: true, silent: true },
  { upper: 'Э', lower: 'э', name: 'э', sound: '"e" as in "met" (no y-glide before it)', arabic: 'إ', inRu: true, inKy: true },
  { upper: 'Ю', lower: 'ю', name: 'ю', sound: '"yu" as in "you"', arabic: 'يو', inRu: true, inKy: true },
  { upper: 'Я', lower: 'я', name: 'я', sound: '"ya" as in "yard"', arabic: 'يا', inRu: true, inKy: true },
];

if (typeof module !== 'undefined') module.exports = LETTERS;
