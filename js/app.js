(() => {
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const tabBtns = document.querySelectorAll('.tab-btn');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  window.addEventListener('tts:unsupported', () => {
    showToast('Speech playback isn’t supported on this browser.');
  });
  window.addEventListener('tts:novoice', (e) => {
    const label = e.detail.langKey === 'ky' ? 'Kyrgyz' : 'Russian';
    showToast(`No ${label} voice found on this device — playing with a substitute voice.`);
  });

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function speakBtn(text, langKey, label) {
    return `<button class="play-btn" data-speak="${escapeHtml(text)}" data-lang="${langKey}" aria-label="Play ${escapeHtml(label || text)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>
    </button>`;
  }

  // ---------- Routing ----------
  function currentRoute() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    const [section, param] = hash.split('/');
    return { section: section || 'alphabet', param: param ? decodeURIComponent(param) : null };
  }

  function setActiveTab(section) {
    tabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === section);
    });
  }

  function render() {
    const { section, param } = currentRoute();
    setActiveTab(section === 'phrases' ? 'phrases' : 'alphabet');
    if (section === 'phrases') {
      renderPhrases();
    } else if (param) {
      renderLetterDetail(param);
    } else {
      renderAlphabetGrid();
    }
    app.focus();
    window.scrollTo(0, 0);
  }

  // ---------- Alphabet grid ----------
  function renderAlphabetGrid() {
    const cards = LETTERS.map((l) => `
      <button class="letter-tile" data-letter="${l.upper}">
        <span class="letter-tile-glyph">${l.upper}<span class="lower">${l.lower}</span></span>
        ${!l.inRu ? '<span class="badge badge-ky">KY only</span>' : ''}
      </button>
    `).join('');

    app.innerHTML = `
      <section class="intro-card">
        <p><strong>36 letters</strong> — the 33 used in Russian, plus <strong>Ң, Ө, Ү</strong>, which exist only in Kyrgyz. Tap a letter for its sound, a Latin-letter pronunciation guide, and example words.</p>
        <p class="disclaimer">Latin-letter spellings are a practical romanization for reading, not a formal linguistic standard. Kyrgyz word lists were compiled carefully but aren't verified by a native speaker.</p>
      </section>
      <div class="letter-grid">${cards}</div>
    `;

    app.querySelectorAll('.letter-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.hash = `#/alphabet/${encodeURIComponent(btn.dataset.letter)}`;
      });
    });
  }

  // ---------- Letter detail ----------
  function wordRow(entry, langKey) {
    const note = entry.note ? `<span class="word-note">(${escapeHtml(entry.note)})</span>` : '';
    const contains = entry.contains ? `<span class="word-note">(contains this letter)</span>` : '';
    if (entry.placeholder) {
      return `<li class="word-row placeholder">${escapeHtml(entry.en)}</li>`;
    }
    return `
      <li class="word-row">
        <div class="word-main">
          <span class="word-cyr">${escapeHtml(entry.word)}</span>
          <span class="word-tr">${escapeHtml(entry.tr)}</span>
          ${note}${contains}
          <span class="word-en">${escapeHtml(entry.en)}</span>
        </div>
        ${speakBtn(entry.word, langKey, entry.word)}
      </li>
    `;
  }

  function renderLetterDetail(letterUpper) {
    const letter = LETTERS.find((l) => l.upper === letterUpper);
    if (!letter) {
      renderAlphabetGrid();
      return;
    }
    const idx = LETTERS.findIndex((l) => l.upper === letterUpper);
    const prev = LETTERS[(idx - 1 + LETTERS.length) % LETTERS.length];
    const next = LETTERS[(idx + 1) % LETTERS.length];

    const ruWords = WORDS_RU[letter.upper] || [];
    const kyWords = WORDS_KY[letter.upper] || [];

    const silentNote = letter.silent
      ? `<p class="silent-note">This letter has no sound of its own — see the description above.</p>`
      : '';

    app.innerHTML = `
      <a href="#/alphabet" class="back-link">&larr; All letters</a>
      <section class="letter-detail">
        <div class="letter-hero">
          <div class="letter-hero-glyphs">${letter.upper}&nbsp;${letter.lower}</div>
          <div class="letter-hero-meta">
            <div>Called <strong>«${escapeHtml(letter.name)}»</strong> in the alphabet</div>
            <div>${escapeHtml(letter.sound)}</div>
            <div class="lang-availability">
              ${letter.inRu ? '<span class="badge badge-ru">Russian</span>' : ''}
              ${letter.inKy ? '<span class="badge badge-ky">Kyrgyz</span>' : ''}
            </div>
          </div>
          <div class="letter-hero-actions">
            ${speakBtn(letter.upper, 'ru', `${letter.upper} (Russian)`)}<span class="btn-label">RU</span>
            ${speakBtn(letter.upper, 'ky', `${letter.upper} (Kyrgyz)`)}<span class="btn-label">KY</span>
          </div>
        </div>

        <div class="latin-card">
          <div class="latin-label">Written in the Latin (English) alphabet as</div>
          <div class="latin-glyph">${escapeHtml(letter.latin)}</div>
          ${letter.latinNote ? `<div class="latin-note">${escapeHtml(letter.latinNote)}</div>` : ''}
        </div>

        <div class="cursive-card">
          <div class="cursive-label">Cursive (handwritten) form</div>
          <div class="cursive-glyphs" lang="ru">${escapeHtml(letter.upper)}&nbsp;&nbsp;${escapeHtml(letter.lower)}</div>
          <div class="cursive-note">One example style — handwriting varies by person and by region.</div>
        </div>

        ${silentNote}

        <div class="word-section">
          <h2>Russian examples</h2>
          ${ruWords.length ? `<ul class="word-list">${ruWords.map((w) => wordRow(w, 'ru')).join('')}</ul>` : '<p class="empty-note">No entries.</p>'}
        </div>

        <div class="word-section">
          <h2>Kyrgyz examples</h2>
          ${kyWords.length ? `<ul class="word-list">${kyWords.map((w) => wordRow(w, 'ky')).join('')}</ul>` : '<p class="empty-note">No entries — this letter isn’t used in Kyrgyz.</p>'}
        </div>
      </section>
      <nav class="letter-pager">
        <a href="#/alphabet/${encodeURIComponent(prev.upper)}">&larr; ${prev.upper}</a>
        <a href="#/alphabet/${encodeURIComponent(next.upper)}">${next.upper} &rarr;</a>
      </nav>
    `;
  }

  // ---------- Phrases ----------
  function renderPhrases() {
    const sections = PHRASES.map((group) => `
      <section class="phrase-group">
        <h2>${escapeHtml(group.category)}</h2>
        <ul class="phrase-list">
          ${group.items.map((item) => `
            <li class="phrase-row">
              <div class="phrase-en">${escapeHtml(item.en)}</div>
              <div class="phrase-lang">
                <div class="phrase-text">
                  <span class="lang-tag">RU</span>
                  <span class="phrase-cyr">${escapeHtml(item.ru)}</span>
                  <span class="phrase-tr">${escapeHtml(item.ruTr)}</span>
                </div>
                ${speakBtn(item.ru, 'ru', item.ru)}
              </div>
              <div class="phrase-lang">
                <div class="phrase-text">
                  <span class="lang-tag">KY</span>
                  <span class="phrase-cyr">${escapeHtml(item.ky)}</span>
                  <span class="phrase-tr">${escapeHtml(item.kyTr)}</span>
                </div>
                ${speakBtn(item.ky, 'ky', item.ky)}
              </div>
            </li>
          `).join('')}
        </ul>
      </section>
    `).join('');

    app.innerHTML = `
      <section class="intro-card">
        <p>Common phrases for travel and everyday conversation, in Russian and Kyrgyz side by side.</p>
      </section>
      ${sections}
    `;
  }

  // ---------- Global click delegation for play buttons ----------
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-speak]');
    if (!btn) return;
    TTS.speak(btn.dataset.speak, btn.dataset.lang);
    btn.classList.add('playing');
    setTimeout(() => btn.classList.remove('playing'), 400);
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#/${btn.dataset.route}`;
    });
  });

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
