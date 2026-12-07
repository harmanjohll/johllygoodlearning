// The lab book page: empty, then with finished investigations, questions and a plan. usage: node booktest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const W = +process.argv[2] || 390, dark = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
  const out = path.join(__dirname, 'shots', 'studio'); require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, colorScheme: dark ? 'dark' : 'light' })).newPage();
  const errs = [], issues = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const scan = async (label) => {
    const r = await p.evaluate(() => ({ dash: [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 3), over: document.documentElement.scrollWidth > window.innerWidth + 1 }));
    if (r.dash.length) issues.push(`${label}: dash: ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${label}: horizontal overflow`);
  };
  const tag = `${W}${dark ? '-dark' : ''}`;
  const open = async (hash, store) => {
    await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
    await p.evaluate((d) => localStorage.setItem('jgl.sec', JSON.stringify(d)), store);
    await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html' + hash); await p.waitForTimeout(350);
  };
  // empty
  await open('#/book', {});
  const empty = await p.$eval('#view', (e) => e.innerText.replace(/\n+/g, ' / '));
  if (!/None yet/.test(empty)) issues.push('empty lab book has no empty state');
  if (!(await p.$('.lb a.btn.subj[href^="#/i/"]'))) issues.push('empty lab book offers no first investigation');
  await scan('empty'); if (SHOTS) await p.screenshot({ path: path.join(out, `book-empty-${tag}.png`), fullPage: true });
  // with records
  const now = new Date().toISOString();
  const store = {
    inquiry: {
      'c-part/thermo': { done: now, data: [10, 20, 30, 40, 50, 60, 70].map((x) => ({ x, y: +(1 + 0.25 * x + (x % 20 ? 0.2 : -0.2)).toFixed(1) })), predict: 'It will rise by the same amount for each step', written: 'The height rises steadily with temperature, about 2.5 cm for every 10 °C.', next: 'Does a wider tube rise less?', fit: { m: 0.25, c: 1 } },
      'b-cell/vary': { done: now, data: [0.32, 0.36, 0.30, 0.31, 0.34, 0.15, 0.40, 0.30, 0.34, 0.38].map((y, k) => ({ key: `c${k + 1}`, list: `cell ${k + 1}`, x: k + 1, y })), predict: 'Spread over a range', written: 'The cells vary around a mean of 0.32 mm.' },
    },
    notebook: { list: [{ t: 'c-part', i: 'thermo', text: 'Does a wider tube rise less?', at: now }, { t: 'b-cell', i: 'vary', text: 'Do cheek cells vary as much as onion cells?', at: now }], 'plan:c-part/thermo': { q: 'Does a wider tube rise less?', change: 'the width of the tube', values: '1, 2, 3, 4, 5', measure: 'the rise', munit: 'cm', keep: ['the liquid', 'the temperature', ''], done: now } },
  };
  await open('#/book', store);
  const full = await p.evaluate(() => ({ q: document.querySelectorAll('.lb .iq-book li').length, recs: document.querySelectorAll('.lb-rec').length, btns: [...document.querySelectorAll('.lb .pl-book a')].map((a) => a.textContent), title: document.title }));
  if (full.q !== 2 || full.recs !== 2) issues.push('lab book counts wrong: ' + JSON.stringify(full));
  if (full.btns[0] !== 'Open your plan' || full.btns[1] !== 'Plan it') issues.push('plan buttons wrong: ' + JSON.stringify(full.btns));
  await scan('full'); if (SHOTS) await p.screenshot({ path: path.join(out, `book-full-${tag}.png`), fullPage: true });
  await p.click('.lb-rec summary');
  await p.waitForTimeout(150);
  const opened = await p.evaluate(() => { const d = document.querySelector('.lb-rec[open]'); return d ? { svg: !!d.querySelector('svg.iq-svg'), fit: !!d.querySelector('.fit'), rows: d.querySelectorAll('tbody tr').length } : null; });
  if (!opened || !opened.svg || !opened.fit || opened.rows !== 7) issues.push('opened record wrong: ' + JSON.stringify(opened));
  await scan('opened'); if (SHOTS) await p.screenshot({ path: path.join(out, `book-open-${tag}.png`), fullPage: true });
  // home links to it
  await open('#/', store);
  const home = await p.$eval('a.hm-link[href="#/book"]', (a) => a.textContent).catch(() => null);
  if (!home) issues.push('home has no lab book link');
  await scan('home');
  console.log(JSON.stringify({ W, dark, full, opened, home, issues, errs }));
  await b.close();
})();
