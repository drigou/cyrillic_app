// Full set of Cyrillic letters used by Russian and/or Kyrgyz.
// Russian uses 33 letters (all except Ң, Ө, Ү).
// Kyrgyz uses all 36 (the 33 Russian letters plus Ң, Ө, Ү).
//
// "latin" is the standard Latin-letter transliteration used throughout this
// app (matching the spelling used in every example word's "tr" field), e.g.
// Ж -> "zh", Ш -> "sh", Я -> "ya". It's a practical romanization, not a
// formal linguistic standard.
const LETTERS = [
  { upper: 'А', lower: 'а', name: 'а', sound: '"a" as in "father"', latin: 'a', inRu: true, inKy: true },
  { upper: 'Б', lower: 'б', name: 'бэ', sound: '"b" as in "boy"', latin: 'b', inRu: true, inKy: true },
  { upper: 'В', lower: 'в', name: 'вэ', sound: '"v" as in "van"', latin: 'v', inRu: true, inKy: true },
  { upper: 'Г', lower: 'г', name: 'гэ', sound: '"g" as in "go" (hard g)', latin: 'g', inRu: true, inKy: true },
  { upper: 'Д', lower: 'д', name: 'дэ', sound: '"d" as in "day"', latin: 'd', inRu: true, inKy: true },
  { upper: 'Е', lower: 'е', name: 'е', sound: '"ye" as in "yes"', latin: 'ye', inRu: true, inKy: true },
  { upper: 'Ё', lower: 'ё', name: 'ё', sound: '"yo" as in "yolk"', latin: 'yo', inRu: true, inKy: true },
  { upper: 'Ж', lower: 'ж', name: 'жэ', sound: '"zh" as in "measure" (French j)', latin: 'zh', inRu: true, inKy: true },
  { upper: 'З', lower: 'з', name: 'зэ', sound: '"z" as in "zoo"', latin: 'z', inRu: true, inKy: true },
  { upper: 'И', lower: 'и', name: 'и', sound: '"ee" as in "see"', latin: 'i', inRu: true, inKy: true },
  { upper: 'Й', lower: 'й', name: 'и краткое', sound: 'short "y" glide, as in "boy"', latin: 'y', latinNote: 'A short non-syllabic glide, not a full vowel.', inRu: true, inKy: true },
  { upper: 'К', lower: 'к', name: 'ка', sound: '"k" as in "kite"', latin: 'k', inRu: true, inKy: true },
  { upper: 'Л', lower: 'л', name: 'эль', sound: '"l" as in "lamp"', latin: 'l', inRu: true, inKy: true },
  { upper: 'М', lower: 'м', name: 'эм', sound: '"m" as in "moon"', latin: 'm', inRu: true, inKy: true },
  { upper: 'Н', lower: 'н', name: 'эн', sound: '"n" as in "no"', latin: 'n', inRu: true, inKy: true },
  { upper: 'Ң', lower: 'ң', name: 'эң', sound: '"ng" as in "sing" (velar nasal)', latin: 'ng', inRu: false, inKy: true },
  { upper: 'О', lower: 'о', name: 'о', sound: '"o" as in "more"', latin: 'o', inRu: true, inKy: true },
  { upper: 'Ө', lower: 'ө', name: 'ө', sound: 'like German "ö" / French "eu" — round your lips while saying "e"', latin: 'ö', latinNote: 'Sometimes written "oe" where ö isn’t available.', inRu: false, inKy: true },
  { upper: 'П', lower: 'п', name: 'пэ', sound: '"p" as in "pen"', latin: 'p', inRu: true, inKy: true },
  { upper: 'Р', lower: 'р', name: 'эр', sound: 'rolled "r", as in Spanish "perro"', latin: 'r', inRu: true, inKy: true },
  { upper: 'С', lower: 'с', name: 'эс', sound: '"s" as in "sun"', latin: 's', inRu: true, inKy: true },
  { upper: 'Т', lower: 'т', name: 'тэ', sound: '"t" as in "top"', latin: 't', inRu: true, inKy: true },
  { upper: 'У', lower: 'у', name: 'у', sound: '"oo" as in "moon"', latin: 'u', inRu: true, inKy: true },
  { upper: 'Ү', lower: 'ү', name: 'ү', sound: 'like German "ü" / French "u" — round your lips while saying "ee"', latin: 'ü', latinNote: 'Sometimes written "ue" where ü isn’t available.', inRu: false, inKy: true },
  { upper: 'Ф', lower: 'ф', name: 'эф', sound: '"f" as in "fun"', latin: 'f', inRu: true, inKy: true },
  { upper: 'Х', lower: 'х', name: 'ха', sound: 'rasping "kh", as in Scottish "loch" or German "Bach"', latin: 'kh', inRu: true, inKy: true },
  { upper: 'Ц', lower: 'ц', name: 'цэ', sound: '"ts" as in "cats"', latin: 'ts', inRu: true, inKy: true },
  { upper: 'Ч', lower: 'ч', name: 'че', sound: '"ch" as in "chair"', latin: 'ch', inRu: true, inKy: true },
  { upper: 'Ш', lower: 'ш', name: 'ша', sound: '"sh" as in "shoe"', latin: 'sh', inRu: true, inKy: true },
  { upper: 'Щ', lower: 'щ', name: 'ща', sound: 'long, soft "shch" — like saying "sh" and "ch" blended together', latin: 'shch', inRu: true, inKy: true },
  { upper: 'Ъ', lower: 'ъ', name: 'твёрдый знак', sound: 'no sound of its own — a "hard sign" that blocks softening between a consonant and a following е/ё/ю/я', latin: '"', latinNote: 'Silent separator, written as a straight double-quote mark in transliteration (e.g. ob"yekt).', inRu: true, inKy: true, silent: true },
  { upper: 'Ы', lower: 'ы', name: 'ы', sound: 'a dark, central vowel between "i" and "u" (like Turkish dotless ı), pronounced with the tongue pulled back', latin: 'y', inRu: true, inKy: true },
  { upper: 'Ь', lower: 'ь', name: 'мягкий знак', sound: 'no sound of its own — a "soft sign" that palatalizes (softens) the preceding consonant', latin: '’', latinNote: 'Silent modifier, written as an apostrophe in transliteration (e.g. den’).', inRu: true, inKy: true, silent: true },
  { upper: 'Э', lower: 'э', name: 'э', sound: '"e" as in "met" (no y-glide before it)', latin: 'e', inRu: true, inKy: true },
  { upper: 'Ю', lower: 'ю', name: 'ю', sound: '"yu" as in "you"', latin: 'yu', inRu: true, inKy: true },
  { upper: 'Я', lower: 'я', name: 'я', sound: '"ya" as in "yard"', latin: 'ya', inRu: true, inKy: true },
];

if (typeof module !== 'undefined') module.exports = LETTERS;
