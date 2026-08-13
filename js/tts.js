// Thin wrapper around the Web Speech API (speechSynthesis) so the rest of
// the app can just call TTS.speak(text, 'ru') / TTS.speak(text, 'ky').
const TTS = (() => {
  const supported = 'speechSynthesis' in window;
  let voices = [];
  let voicesLoaded = false;

  const LANG_PREFS = {
    ru: ['ru-RU', 'ru'],
    // Kyrgyz voices are rare on most devices/browsers. ky-KG is tried first;
    // if absent we fall back to no forced voice (browser default), which on
    // many Android devices will mispronounce the text but still read letters.
    ky: ['ky-KG', 'ky', 'kk-KZ', 'tr-TR'],
  };

  function loadVoices() {
    voices = supported ? window.speechSynthesis.getVoices() : [];
    voicesLoaded = voices.length > 0;
    return voices;
  }

  if (supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(langKey) {
    const prefs = LANG_PREFS[langKey] || [];
    for (const code of prefs) {
      const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === code.toLowerCase());
      if (exact) return exact;
    }
    for (const code of prefs) {
      const prefix = code.split('-')[0].toLowerCase();
      const partial = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (partial) return partial;
    }
    return null;
  }

  function hasVoice(langKey) {
    if (!supported) return false;
    if (!voicesLoaded) loadVoices();
    return !!pickVoice(langKey);
  }

  function speak(text, langKey, { rate = 0.85 } = {}) {
    if (!supported) {
      window.dispatchEvent(new CustomEvent('tts:unsupported'));
      return;
    }
    if (!voicesLoaded) loadVoices();
    window.speechSynthesis.cancel(); // stop anything currently playing
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(langKey);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = (LANG_PREFS[langKey] && LANG_PREFS[langKey][0]) || 'en-US';
      window.dispatchEvent(new CustomEvent('tts:novoice', { detail: { langKey } }));
    }
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  }

  return { supported, speak, hasVoice, loadVoices };
})();
