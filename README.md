# Cyrillic Alphabet

A mobile-friendly, installable web app for learning the Cyrillic alphabet through Russian and Kyrgyz.

## What's inside

- **Alphabet** — all 36 Cyrillic letters used by Russian and/or Kyrgyz (the 33 shared with Russian, plus Ң, Ө, Ү which exist only in Kyrgyz). Each letter shows:
  - How it's pronounced (English description) and what it's called in the alphabet
  - A **Latin-letter (English alphabet)** pronunciation guide, e.g. Ж → "zh", Ш → "sh"
  - A **cursive (handwritten) form**, uppercase and lowercase, as one example of what the letter looks like written by hand
  - Up to 10 example words in **Russian** and up to 10 in **Kyrgyz** that start with (or, for a few letters that structurally never start a word, contain) that letter, each with a transliteration, English meaning, and a play button
- **Phrases** — everyday greetings, courtesy phrases, questions, and numbers 1–10, in Russian and Kyrgyz side by side, each with a play button

Audio is generated live using your device's built-in text-to-speech engine (the Web Speech API) — there are no bundled audio files. Russian is well supported on virtually all Android phones. Kyrgyz voice support varies by device/browser; where no Kyrgyz voice is installed, the app tells you and falls back to a substitute voice.

**A note on accuracy:** the Latin-letter spellings are a practical romanization for reading, not a formal linguistic standard, and the Kyrgyz vocabulary, while compiled carefully, has not been checked by a native speaker — treat it as a study aid rather than an authoritative source. The cursive form is one representative handwriting style (the "Bad Script" Google Font, OFL licensed, chosen for having complete coverage of all 36 letters) — real handwriting varies by person and region. It's loaded from Google Fonts, so it needs an internet connection the first time; after that the browser caches it.

## Running it locally

No build step or dependencies required — it's plain HTML/CSS/JS.

```bash
python3 -m http.server 8000
# or: npx serve .
```

Then open `http://localhost:8000` in a browser.

## Installing on an Android phone

1. Host the folder somewhere reachable from your phone — the easiest options:
   - **GitHub Pages**: push this repo, enable Pages (Settings → Pages → deploy from branch), and open the resulting `https://<user>.github.io/<repo>/` URL on your phone.
   - **Netlify / Vercel / Cloudflare Pages**: drag-and-drop or connect the repo; both offer a free static-site URL with no configuration.
   - Any plain static file host (even a `python3 -m http.server` on your computer, opened from your phone over the same Wi-Fi) works too.
2. Open that URL in **Chrome** on your Android phone.
3. Tap the **⋮** menu → **Add to Home screen** (Chrome may also prompt you automatically).
4. The app installs with its own icon and opens full-screen, like a native app. It also works offline after the first load, since a service worker caches the app shell.

### Kyrgyz voice on Android

If word playback in Kyrgyz sounds off or silent, check **Settings → System → Languages & input → Text-to-speech output** and see if a Kyrgyz voice is installed/selectable for your TTS engine (e.g. Google's). Many devices don't ship one, in which case the app substitutes the closest available voice and shows a small notice.

## Project structure

```
index.html          App shell
css/style.css        Styling (light/dark aware)
js/app.js             Rendering + routing (no framework)
js/tts.js              Web Speech API wrapper
js/data/letters.js      Letter metadata (sound, Latin pronunciation guide)
js/data/words-ru.js      Russian example words per letter
js/data/words-ky.js      Kyrgyz example words per letter
js/data/phrases.js        Phrases for both languages
manifest.json         PWA manifest
sw.js                  Service worker (offline caching)
icons/                Generated app icons
scripts/make-icons.js  One-off script that generated the icons (no need to re-run)
```
