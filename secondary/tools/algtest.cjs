// The algebra widgets with real pointer events: tiles (build and group), the area grid, the pan balance and the matchstick patterns.
// usage: node algtest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 820 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const txt = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }, sel);
  const scan = async (tag) => {
    const r = await p.evaluate(() => ({ dash: [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 4), over: document.documentElement.scrollWidth > window.innerWidth + 1 }));
    if (r.dash.length) issues.push(`${tag}: dash ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${tag}: horizontal overflow`);
  };
  const expect = (tag, got, want) => { if (got !== want) issues.push(`${tag}: got "${got}", want "${want}"`); else ok.push(`${tag}: ${got}`); };

  // 1. Tiles you build yourself, on the Simulate tab.
  await p.goto(URL + '#/t/m-alg/simulate'); await p.waitForSelector('.al-btns');
  const sim = p.locator('.figbox, .sim').first();
  const tb = (label) => p.locator(`.al-b[aria-label="${label}"]`).first().click();
  for (let k = 0; k < 3; k++) await tb('Add x');
  await tb('Add negative one'); await tb('Add negative one');
  expect('build 3x − 2', await txt('.al-line'), 'Your tiles: 3x − 2');
  await tb('Add one');
  expect('add 1', await txt('.al-line'), 'Your tiles: 3x − 1');
  const note = await txt('.nw-note'); if (!/cancels/.test(note)) issues.push('add 1: the note should say it cancels: ' + note); else ok.push('note: ' + note);
  const zeros = await p.evaluate(() => document.querySelectorAll('.al-t.zero').length); expect('zero pair tiles', String(zeros), '2');
  await tb('Take back the last tile');
  expect('take back', await txt('.al-line'), 'Your tiles: 3x − 2');
  await tb('Add y'); await tb('Add negative y');
  expect('y and −y', await txt('.al-line'), 'Your tiles: 3x − 2');
  await scan('tiles'); if (SHOTS) await sim.screenshot({ path: path.join(out, `alg-tiles-${sfx}.png`) });
  void sim;

  // 2. The area grid on the Simulate tab: one more row, one fewer 1.
  const grid = p.locator('.ag-svg').first();
  await grid.scrollIntoViewIfNeeded();
  await p.locator('[aria-label="Increase rows"]').first().click();
  expect('4 rows', (await txt('.ag-svg ~ .al-line')), '4(x + 2) = 4 × x + 4 × 2 = 4x + 8');
  await p.locator('[aria-label="Increase x tiles in each row"]').first().click();
  await p.locator('[aria-label="Decrease ones in each row"]').first().click();
  expect('4(2x + 1)', (await txt('.ag-svg ~ .al-line')), '4(2x + 1) = 4 × 2x + 4 × 1 = 8x + 4');
  await scan('areagrid'); if (SHOTS) await p.locator('.ag-svg').first().locator('..').screenshot({ path: path.join(out, `alg-grid-${sfx}.png`) });

  // 3. Group like tiles in the first lesson on like terms.
  await p.evaluate(() => Studio.store.set('me', 'openAll', true));
  await p.goto(URL + '#/l/m-alg/like'); await p.waitForSelector('.al-btns .al-b');
  await p.locator('.al-btns .al-b').first().click();
  expect('grouped', await txt('.al-line'), '2x + x + 3 + 1 = 3x + 4');
  await p.locator('.al-btns .al-b').first().click();
  expect('spread out', await txt('.al-line'), '2x + 3 + x + 1');

  // 4. The pan balance, mounted on its own: 3x + 2 = 11.
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  await p.evaluate(() => {
    const host = document.createElement('div'); host.className = 's-maths'; host.id = 'bal'; host.style.cssText = 'padding:16px;background:var(--paper)';
    document.querySelector('#view').prepend(host);
    window._bal = Studio.widgets.balance(host, { L: [3, 2], R: [0, 11], x: 3 }, { changed() {}, subject: 'maths' });
  });
  const bal = (t) => p.locator('#bal .al-b', { hasText: t }).first();
  expect('balance start', await txt('#bal .al-line'), '3x + 2 = 11');
  await bal('Take 1 off each side').click(); await bal('Take 1 off each side').click();
  expect('take 2', await txt('#bal .al-line'), '3x = 9');
  const hist = await p.evaluate(() => [...document.querySelectorAll('#bal .al-hist li')].map((l) => l.textContent));
  expect('one merged step', JSON.stringify(hist), JSON.stringify(['Take 2 off each side3x = 9']));
  // One side only: tap a weight on the right pan.
  await p.locator('#bal .wt[data-s="r"]').first().click();
  expect('one side only', await txt('#bal .al-line'), '3x ≠ 8');
  const nb = await txt('#bal .nw-note'); if (!/only/.test(nb)) issues.push('one side: note ' + nb); else ok.push('note: ' + nb);
  const live = await p.evaluate(() => [...document.querySelectorAll('#bal .al-b:not([data-op=undo])')].filter((x) => !x.disabled).map((x) => x.textContent));
  if (live.length) issues.push('only Undo should work while the pans do not balance: ' + live.join(', '));
  if (SHOTS) await p.locator('#bal').screenshot({ path: path.join(out, `alg-balance-tip-${sfx}.png`) });
  await bal('Undo').click();
  expect('undo', await txt('#bal .al-line'), '3x = 9');
  await bal('Split each side into 3').click();
  expect('divide', await txt('#bal .al-line'), 'x = 3');
  expect('solved', String(await p.evaluate(() => window._bal.check().ok)), 'true');
  await scan('balance'); if (SHOTS) await p.locator('#bal').screenshot({ path: path.join(out, `alg-balance-${sfx}.png`) });
  // x on both sides, then reveal.
  await p.evaluate(() => { const host = document.querySelector('#bal'); host.innerHTML = ''; window._bal = Studio.widgets.balance(host, { L: [5, 1], R: [2, 13], x: 4 }, { changed() {}, subject: 'maths' }); });
  await p.locator('#bal [data-op="x"]').click();
  expect('take x', await txt('#bal .al-line'), '4x + 1 = x + 13');
  await p.evaluate(() => window._bal.reveal());
  expect('reveal', await txt('#bal .al-line'), 'x = 4');
  expect('reveal checks', String(await p.evaluate(() => window._bal.check().ok)), 'true');
  if (SHOTS) await p.locator('#bal').screenshot({ path: path.join(out, `alg-balance-both-${sfx}.png`) });

  // 5. Matchsticks: counts for each kind.
  const counts = await p.evaluate(() => ['squares', 'triangles', 'hexagons'].map((k) => [1, 2, 5].map((n) => Studio.alg.sticksOf(k, n).length).join(',')));
  expect('stick counts', counts.join(' | '), '4,7,16 | 3,5,11 | 6,11,26');

  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
