// Questions that keep slipping: the Quiz tab panel, practising them, and leaving the list only after a spaced recall.
// usage: node sliptest.cjs [width] [--dark]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 820 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light' })).newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  await p.goto(URL + '#/');
  // Light done; two of its questions missed twice (one a choice, one a number), the rest fine.
  const keys = await p.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString(); const lessons = {};
    Studio.TOPICS['p-light'].lessons.forEach((l) => { lessons[`p-light/${l.id}`] = { done: ago(10) }; });
    localStorage.setItem('jgl.sec', JSON.stringify({ lessons }));
    const later = Studio.progress.iso(new Date(Date.now() + 9 * 864e5)), yest = Studio.progress.iso(new Date(Date.now() - 864e5));
    const pool = Studio.review.pool();
    const slip = [pool.find((e) => e.q.type === 'choice'), pool.find((e) => e.q.type === 'number')];
    pool.forEach((e) => Studio.store.set('review', e.key, slip.includes(e) ? { s: 0, gap: 1, due: later, seen: 3, ok: false, last: yest, miss: 2 } : { s: 3, gap: 8, due: later, seen: 3, ok: true, last: yest, miss: 1 }));
    return slip.map((e) => e.key);
  });
  await p.goto(URL + '#/t/p-light/quiz'); await p.reload(); await p.waitForSelector('.tp-body');
  const panel = await p.evaluate(() => { const x = document.querySelector('.mx-slip'); return x ? { n: x.querySelectorAll('.mx-sl li').length, links: [...x.querySelectorAll('.mx-sl a')].map((a) => a.getAttribute('href')), text: x.innerText.replace(/\n+/g, ' | ') } : null; });
  if (!panel) issues.push('quiz tab: no slipping panel'); else { ok.push(`panel: ${panel.n} questions; ${panel.text}`); if (panel.n !== 2) issues.push('panel: expected 2'); if (panel.links.some((h) => !/^#\/l\/p-light\//.test(h))) issues.push('panel: lesson links ' + panel.links); }
  const dash = await p.evaluate(() => [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]));
  if (dash.length) issues.push('dash ' + JSON.stringify(dash));
  if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) issues.push('overflow on quiz tab');
  await p.screenshot({ path: path.join(out, `slip-tab-${sfx}.png`), fullPage: true });
  // Practise both, right.
  const practise = async () => {
    await p.click('.mx-slip .btn'); await p.waitForSelector('.ls-screen');
    for (let k = 0; k < 2; k++) {
      await p.evaluate(() => { const sc = Studio._now.sc, c = document.querySelector('.ls-ctl'); const click = (e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true })); if (sc.type === 'choice') click(c.querySelector(`.q-opt[data-i="${sc.answer}"]`)); else { const inp = c.querySelector('input'); inp.value = String(sc.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); } });
      await p.waitForTimeout(60); await p.click('.ls-acts .btn.main'); await p.waitForTimeout(60); await p.click('.ls-acts .btn.main'); await p.waitForTimeout(60);
    }
    await p.waitForSelector('.ls-end');
    return p.evaluate(() => ({ title: document.querySelector('.ls-end .ls-title').textContent, h: document.querySelector('.ls-end h1').textContent, acts: [...document.querySelectorAll('.ls-acts .btn')].map((x) => x.textContent) }));
  };
  const e1 = await practise();
  ok.push(`practice: ${e1.title}, ${e1.h}, buttons ${e1.acts.join(', ')}`);
  if (e1.title !== 'Questions that keep slipping' || e1.acts.join() !== 'Back to the topic') issues.push('practice end: ' + JSON.stringify(e1));
  const r1 = await p.evaluate((keys) => keys.map((k) => Studio.store.get('review', k)), keys);
  if (r1.some((r) => r.s !== 1 || r.gap !== 2)) issues.push('after practice: ' + JSON.stringify(r1));
  if (await p.evaluate(() => !!Studio.store.get('review', 'last', null))) issues.push('practice should not count as the daily mix');
  await p.click('.ls-acts .btn.main'); await p.waitForSelector('.tp-body');
  if (!(await p.$('.mx-slip'))) issues.push('panel gone after one recall: should stay until recalled again after a gap');
  // Again the same day: still step 1, still listed.
  const e2 = await practise();
  const r2 = await p.evaluate((keys) => keys.map((k) => Studio.store.get('review', k)), keys);
  if (r2.some((r) => r.s !== 1)) issues.push('a second recall on the same day climbed the ladder: ' + JSON.stringify(r2));
  // Two days later, recalled again: it leaves the list.
  await p.evaluate((keys) => { keys.forEach((k) => { const r = Studio.store.get('review', k); r.last = '2000-01-01'; Studio.store.set('review', k, r); }); }, keys);
  await p.click('.ls-acts .btn.main'); await p.waitForSelector('.tp-body');
  await practise();
  const r3 = await p.evaluate((keys) => keys.map((k) => Studio.store.get('review', k).s), keys);
  await p.click('.ls-acts .btn.main'); await p.waitForSelector('.tp-body');
  const gone = !(await p.$('.mx-slip'));
  ok.push(`after a spaced recall: steps ${r3.join(', ')}; panel ${gone ? 'gone' : 'still there'}`);
  if (!gone) issues.push('panel should be gone after a spaced recall');
  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
