// Walk "Plan it" with real typing. usage: node planwalk.cjs <variant: list|steps|kinds> [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const variant = process.argv[2] || 'list', W = +process.argv[3] || 390, dark = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
  const out = path.join(__dirname, 'shots', 'plan'); require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, colorScheme: dark ? 'dark' : 'light' })).newPage();
  const errs = [], issues = [], log = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const scan = async (label) => {
    const r = await p.evaluate(() => {
      const txt = document.body.innerText;
      const dash = [...txt.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0].replace(/\n/g, ' ')).slice(0, 4);
      const over = document.documentElement.scrollWidth > window.innerWidth + 1;
      return { dash, over };
    });
    if (r.dash.length) issues.push(`${label}: dash in text: ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${label}: horizontal overflow`);
  };
  const shot = async (name) => { if (SHOTS) await p.screenshot({ path: path.join(out, `${variant}${dark ? '-dark' : ''}-${name}.png`), fullPage: true }); };
  await p.goto('http://localhost:8780/secondary/index.html#/');
  await p.waitForSelector('#view');
  await p.evaluate(() => localStorage.setItem('jgl.sec', JSON.stringify({ notebook: { list: [{ t: 'c-part', i: 'warmdye', text: 'Does stirring make the dye spread faster?', at: new Date().toISOString() }] } })));
  // the lab book on the Simulate tab offers Plan it
  await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html#/t/c-part/simulate');
  await p.waitForSelector('.iq-book'); await p.waitForTimeout(200);
  const btn = await p.$eval('.iq-book .pl-book a', (a) => [a.textContent, a.getAttribute('href')]).catch(() => null);
  log.push('lab book button: ' + JSON.stringify(btn));
  if (!btn || btn[0] !== 'Plan it') issues.push('lab book has no Plan it button');
  await scan('simulate tab'); await shot('00-book');
  await p.click('.iq-book .pl-book a');
  await p.waitForSelector('.ls-screen'); await p.waitForTimeout(200);
  const main = () => p.$('.ls-acts .btn.main');
  const fill = async (k, v) => { const f = (await p.$$('.ls-ctl .field'))[k]; await f.fill(''); await f.type(v, { delay: 2 }); };
  const V = { list: ['the temperature of the water', '°C', '20, 30, 40, 50, 60'], steps: ['the temperature of the water', '°C', '20 to 60 in steps of 10'], kinds: ['the liquid', '', 'water, milk, cooking oil'] }[variant];
  const steps = [
    async () => { const v = await p.$eval('.ls-ctl .field', (f) => f.value); if (v !== 'Does stirring make the dye spread faster?') issues.push('question not prefilled: ' + v); await fill(0, 'How does the temperature of the water affect how fast the dye spreads?'); },
    async () => { await fill(0, V[0]); await fill(1, V[2]); await fill(2, V[1]); const shown = await p.$eval('.pl-vals', (e) => e.innerText.replace(/\n/g, ' ')); log.push('values shown: ' + shown); },
    async () => { await fill(0, 'the time for the colour to reach the edge'); await fill(1, 'with a stopwatch'); await fill(2, 's'); },
    async () => { if (!(await (await main()).isDisabled())) issues.push('keep: Check enabled with nothing kept'); await fill(0, 'the volume of water'); if (!(await (await main()).isDisabled())) issues.push('keep: Check enabled with one kept'); await fill(1, 'the number of drops of dye'); },
    async () => { const ask = await p.$eval('.ls-ask', (e) => e.innerText); log.push('predict ask: ' + ask); await p.click('.ls-ctl .q-opt:nth-child(2)'); await fill(0, 'The particles move faster when the water is warmer, so the dye spreads sooner.'); },
    async () => { const t1 = await p.$eval('.pl-tbl', (e) => e.innerText.replace(/\s+/g, ' ')); log.push('table: ' + t1.slice(0, 140)); await p.click('.pl-tog'); const t2 = await p.$eval('.pl-tbl thead', (e) => e.innerText.replace(/\s+/g, ' ')); log.push('table repeated: ' + t2); if (!/mean/.test(t2)) issues.push('repeat toggle did not add a mean column'); },
    async () => { await p.click('[data-coach]'); await p.waitForTimeout(600); const c = await p.$eval('.iq-coach', (e) => e.innerText.replace(/\n/g, ' ')); log.push('coach: ' + c.slice(0, 120)); if (!c.trim()) issues.push('Coach gave nothing, not even the offline list'); },
  ];
  for (let i = 0; i < steps.length; i++) {
    await p.waitForFunction((k) => document.querySelector('.ls-count') && document.querySelector('.ls-count').textContent.startsWith(String(k + 1) + ' '), i, { timeout: 8000 });
    await p.waitForTimeout(80);
    await scan(`screen ${i + 1}`); await shot(String(i + 1).padStart(2, '0') + 'a');
    await steps[i]();
    await p.waitForTimeout(60);
    const m = await main();
    if (await m.isDisabled()) { issues.push(`screen ${i + 1}: Check disabled after filling`); await shot(String(i + 1).padStart(2, '0') + '-STUCK'); break; }
    await m.click(); await p.waitForTimeout(100);
    const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText.replace(/\n/g, ' ')).catch(() => '');
    log.push(`screen ${i + 1}: ${fb.slice(0, 200)}`);
    await scan(`screen ${i + 1} answered`); await shot(String(i + 1).padStart(2, '0') + 'c');
    await (await main()).click();
  }
  await p.waitForTimeout(400);
  await scan('end'); await shot('end');
  const end = await p.$eval('.ls-screen', (e) => e.innerText.replace(/\n+/g, ' / ').slice(0, 400)).catch(() => 'NO END');
  const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('jgl.sec')).notebook['plan:c-part/warmdye']);
  if (!stored || !stored.done) issues.push('plan not stored as done');
  // back to the topic: the lab book now says Open your plan
  await (await main()).click(); await p.waitForTimeout(300);
  const after = await p.$eval('.iq-book .pl-book', (e) => e.innerText.replace(/\n/g, ' ')).catch(() => 'none');
  if (!/Open your plan/.test(after)) issues.push('lab book does not show the saved plan: ' + after);
  console.log(JSON.stringify({ variant, end, stored: stored && { q: stored.q, values: stored.values, keep: stored.keep, dir: stored.dirText, repeat: stored.repeat }, after, issues, errs, log }, null, 1));
  await b.close();
})();
