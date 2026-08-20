// Full set of Cyrillic letters used by Russian and/or Kyrgyz.
// Russian uses 33 letters (all except Ң, Ө, Ү).
// Kyrgyz uses all 36 (the 33 Russian letters plus Ң, Ө, Ү).
//
// "latin" is the standard Latin-letter transliteration used throughout this
// app (matching the spelling used in every example word's "tr" field), e.g.
// Ж -> "zh", Ш -> "sh", Я -> "ya". It's a practical romanization, not a
// formal linguistic standard.
//
// "cursive" is a short note on how the letter's handwritten (cursive /
// "прописью") form tends to look and read, since Russian cursive letterforms
// can differ noticeably from the printed glyph above. Handwriting varies by
// writer, so treat these as general, commonly-taught tendencies rather than
// a single official standard.
const LETTERS = [
  { upper: 'А', lower: 'а', name: 'а', sound: '"a" as in "father"', latin: 'a', cursive: 'Rounded and close to its printed shape — one of the easier lowercase letters to read in cursive.', inRu: true, inKy: true },
  { upper: 'Б', lower: 'б', name: 'бэ', sound: '"b" as in "boy"', latin: 'b', cursive: 'Lowercase б keeps a loop rising above the line, unlike printed б, which sits low — don’t mistake it for a handwritten в.', inRu: true, inKy: true },
  { upper: 'В', lower: 'в', name: 'вэ', sound: '"v" as in "van"', latin: 'v', cursive: 'Very close to its printed shape, just joined smoothly to the letters on either side.', inRu: true, inKy: true },
  { upper: 'Г', lower: 'г', name: 'гэ', sound: '"g" as in "go" (hard g)', latin: 'g', cursive: 'A short hook with no crossbar — easy to write (and read) too quickly and mix up with a small ч.', inRu: true, inKy: true },
  { upper: 'Д', lower: 'д', name: 'дэ', sound: '"d" as in "day"', latin: 'd', cursive: 'Often written with a loop or tail hanging below the line, like a handwritten Latin "g" — the boxy printed shape mostly disappears.', inRu: true, inKy: true },
  { upper: 'Е', lower: 'е', name: 'е', sound: '"ye" as in "yes"', latin: 'ye', cursive: 'Close to its printed shape, just joined smoothly on both sides.', inRu: true, inKy: true },
  { upper: 'Ё', lower: 'ё', name: 'ё', sound: '"yo" as in "yolk"', latin: 'yo', cursive: 'Same shape as е — the two dots are frequently dropped in fast handwriting, so context often has to fill in the difference.', inRu: true, inKy: true },
  { upper: 'Ж', lower: 'ж', name: 'жэ', sound: '"zh" as in "measure" (French j)', latin: 'zh', cursive: 'Keeps its three-pronged shape, but drawn as one continuous stroke instead of separate lines.', inRu: true, inKy: true },
  { upper: 'З', lower: 'з', name: 'зэ', sound: '"z" as in "zoo"', latin: 'z', cursive: 'Looks like a handwritten numeral 3 — all curves, no straight edges.', inRu: true, inKy: true },
  { upper: 'И', lower: 'и', name: 'и', sound: '"ee" as in "see"', latin: 'i', cursive: 'A rounded hump shape that’s easy to confuse with л, м, and ш when they run together in a word.', inRu: true, inKy: true },
  { upper: 'Й', lower: 'й', name: 'и краткое', sound: 'short "y" glide, as in "boy"', latin: 'y', latinNote: 'A short non-syllabic glide, not a full vowel.', cursive: 'Same hump shape as и, with the breve mark kept on top.', inRu: true, inKy: true },
  { upper: 'К', lower: 'к', name: 'ка', sound: '"k" as in "kite"', latin: 'k', cursive: 'Close to its printed shape, though the diagonal strokes soften into curves.', inRu: true, inKy: true },
  { upper: 'Л', lower: 'л', name: 'эль', sound: '"l" as in "lamp"', latin: 'l', cursive: 'Starts with a small upward hook before its humps — commonly confused with м and и.', inRu: true, inKy: true },
  { upper: 'М', lower: 'м', name: 'эм', sound: '"m" as in "moon"', latin: 'm', cursive: 'Three humps in a row — commonly confused with л.', inRu: true, inKy: true },
  { upper: 'Н', lower: 'н', name: 'эн', sound: '"n" as in "no"', latin: 'n', cursive: 'Close to its printed shape, just joined; the crossbar stays roughly horizontal.', inRu: true, inKy: true },
  { upper: 'Ң', lower: 'ң', name: 'эң', sound: '"ng" as in "sing" (velar nasal)', latin: 'ng', cursive: 'Follows cursive н with the descending tail added, same as in print (Kyrgyz only).', inRu: false, inKy: true },
  { upper: 'О', lower: 'о', name: 'о', sound: '"o" as in "more"', latin: 'o', cursive: 'Same round shape as print, just connected into the flow of the word.', inRu: true, inKy: true },
  { upper: 'Ө', lower: 'ө', name: 'ө', sound: 'like German "ö" / French "eu" — round your lips while saying "e"', latin: 'ö', latinNote: 'Sometimes written "oe" where ö isn’t available.', cursive: 'Follows cursive о with the extra vertical stroke through it (Kyrgyz only).', inRu: false, inKy: true },
  { upper: 'П', lower: 'п', name: 'пэ', sound: '"p" as in "pen"', latin: 'p', cursive: 'Written low and rounded, so it ends up looking like a Latin lowercase "n" rather than the printed arch.', inRu: true, inKy: true },
  { upper: 'Р', lower: 'р', name: 'эр', sound: 'rolled "r", as in Spanish "perro"', latin: 'r', cursive: 'Close to its printed shape, like a Latin "p" — the loop stays above the line, and the stem doesn’t drop below it.', inRu: true, inKy: true },
  { upper: 'С', lower: 'с', name: 'эс', sound: '"s" as in "sun"', latin: 's', cursive: 'Same shape as print, just joined smoothly to its neighbors.', inRu: true, inKy: true },
  { upper: 'Т', lower: 'т', name: 'тэ', sound: '"t" as in "top"', latin: 't', cursive: 'Traditionally written with a small bar over it, like an "m" with a line on top — the overline helps tell it apart from ш and и.', inRu: true, inKy: true },
  { upper: 'У', lower: 'у', name: 'у', sound: '"oo" as in "moon"', latin: 'u', cursive: 'Close to its printed shape, with the tail dropping below the line.', inRu: true, inKy: true },
  { upper: 'Ү', lower: 'ү', name: 'ү', sound: 'like German "ü" / French "u" — round your lips while saying "ee"', latin: 'ü', latinNote: 'Sometimes written "ue" where ü isn’t available.', cursive: 'Follows cursive у with the extra stroke on top (Kyrgyz only).', inRu: false, inKy: true },
  { upper: 'Ф', lower: 'ф', name: 'эф', sound: '"f" as in "fun"', latin: 'f', cursive: 'Keeps its loop-through-a-stick shape, just rounder and more fluid than in print.', inRu: true, inKy: true },
  { upper: 'Х', lower: 'х', name: 'ха', sound: 'rasping "kh", as in Scottish "loch" or German "Bach"', latin: 'kh', cursive: 'Close to its printed shape — two crossing curves.', inRu: true, inKy: true },
  { upper: 'Ц', lower: 'ц', name: 'цэ', sound: '"ts" as in "cats"', latin: 'ts', cursive: 'Like и but with a small tail hooking down on the right — often confused with щ.', inRu: true, inKy: true },
  { upper: 'Ч', lower: 'ч', name: 'че', sound: '"ch" as in "chair"', latin: 'ch', cursive: 'A small hook shape, similar to a quickly handwritten numeral 4.', inRu: true, inKy: true },
  { upper: 'Ш', lower: 'ш', name: 'ша', sound: '"sh" as in "shoe"', latin: 'sh', cursive: 'Three humps like и/л/м, sometimes given an underline to mark it apart from those look-alikes.', inRu: true, inKy: true },
  { upper: 'Щ', lower: 'щ', name: 'ща', sound: 'long, soft "shch" — like saying "sh" and "ch" blended together', latin: 'shch', cursive: 'Same shape as ш with a small tail hooking down on the right, like ц.', inRu: true, inKy: true },
  { upper: 'Ъ', lower: 'ъ', name: 'твёрдый знак', sound: 'no sound of its own — a "hard sign" that blocks softening between a consonant and a following е/ё/ю/я', latin: '"', latinNote: 'Silent separator, written as a straight double-quote mark in transliteration (e.g. ob"yekt).', cursive: 'Rare in cursive since almost no word starts with it — written as a short stroke with a small hook, not much taller than о.', inRu: true, inKy: true, silent: true },
  { upper: 'Ы', lower: 'ы', name: 'ы', sound: 'a dark, central vowel between "i" and "u" (like Turkish dotless ı), pronounced with the tongue pulled back', latin: 'y', cursive: 'Written as a short stick followed by a ь shape — read it as two joined pieces, not one.', inRu: true, inKy: true },
  { upper: 'Ь', lower: 'ь', name: 'мягкий знак', sound: 'no sound of its own — a "soft sign" that palatalizes (softens) the preceding consonant', latin: '’', latinNote: 'Silent modifier, written as an apostrophe in transliteration (e.g. den’).', cursive: 'A short stick with a small loop at the bottom, never rising above the line.', inRu: true, inKy: true, silent: true },
  { upper: 'Э', lower: 'э', name: 'э', sound: '"e" as in "met" (no y-glide before it)', latin: 'e', cursive: 'Looks like a backward, open 3.', inRu: true, inKy: true },
  { upper: 'Ю', lower: 'ю', name: 'ю', sound: '"yu" as in "you"', latin: 'yu', cursive: 'A stick joined to a small о, so it reads like a compressed Latin "l" plus "o".', inRu: true, inKy: true },
  { upper: 'Я', lower: 'я', name: 'я', sound: '"ya" as in "yard"', latin: 'ya', cursive: 'The mirror image of a capital R — one of the most distinctive shapes in Russian cursive.', inRu: true, inKy: true },
];

if (typeof module !== 'undefined') module.exports = LETTERS;
