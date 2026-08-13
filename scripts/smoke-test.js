const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });

  await page.goto('http://localhost:8765/index.html');
  await page.waitForSelector('.letter-grid');
  const tileCount = await page.locator('.letter-tile').count();
  console.log('letter tiles:', tileCount);

  await page.screenshot({ path: '/tmp/claude-0/-home-user-cyrillic-app/c58957c4-f622-5b6a-8083-f44da1841230/scratchpad/01-alphabet.png' });

  // Click letter Ж
  await page.locator('.letter-tile', { hasText: 'ж' }).first().click();
  await page.waitForSelector('.letter-hero');
  const heroText = await page.locator('.letter-hero-glyphs').innerText();
  console.log('opened letter:', heroText);
  await page.screenshot({ path: '/tmp/claude-0/-home-user-cyrillic-app/c58957c4-f622-5b6a-8083-f44da1841230/scratchpad/02-letter-detail.png' });

  const ruWords = await page.locator('.word-section').first().locator('.word-row').count();
  console.log('ru word rows shown:', ruWords);

  // click a play button, ensure no crash (speechSynthesis likely unavailable headless, should be handled gracefully)
  await page.locator('.play-btn').first().click();
  await page.waitForTimeout(300);

  // Go to phrases tab
  await page.locator('.tab-btn', { hasText: 'Phrases' }).click();
  await page.waitForSelector('.phrase-group');
  const phraseRows = await page.locator('.phrase-row').count();
  console.log('phrase rows:', phraseRows);
  await page.screenshot({ path: '/tmp/claude-0/-home-user-cyrillic-app/c58957c4-f622-5b6a-8083-f44da1841230/scratchpad/03-phrases.png' });

  // Test a rare letter (Ъ) for honest empty/contains handling
  await page.goto('http://localhost:8765/index.html#/alphabet/%D0%AA');
  await page.waitForSelector('.letter-hero');
  await page.screenshot({ path: '/tmp/claude-0/-home-user-cyrillic-app/c58957c4-f622-5b6a-8083-f44da1841230/scratchpad/04-hard-sign.png' });

  console.log('JS errors:', errors);
  await browser.close();
})();
