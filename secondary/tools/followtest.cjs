// Follow ups: the gate before the first investigation is done, the card on the Simulate tab, the testable idea on the
// next question screen, the card on the end screen, and Test it in the lab book. usage: node followtest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const W = +process.argv[2] || 390, dark = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
  const out = path.join(__dirname, 'shots', 'studio'); require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' })).newPage();
  const errs = [], issues = [], seen = {};
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const tag = `${W}${dark ? '-dark' : ''}`;
  const scan = async (label) => {
    const r = await p.evaluate(() => ({ dash: [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 3), over: document.documentElement.scrollWidth > window.innerWidth + 1, clip: [...document.querySelectorAll('.btn')].filter((x) => x.offsetParent && x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent.trim()).slice(0, 3) }));
    if (r.dash.length) issues.push(`${label}: dash: ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${label}: horizontal overflow`);
    if (r.clip.length) issues.push(`${label}: button text clipped: ${JSON.stringify(r.clip)}`);
  };
  const shot = async (name) => { if (SHOTS) await p.screenshot({ path: path.join(out, `follow-${name}-${tag}.png`), fullPage: true }); };
  const open = async (hash, store) => {
    await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
    await p.evaluate((d) => localStorage.setItem('jgl.sec', JSON.stringify(d)), store);
    await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html' + hash); await p.waitForTimeout(350);
  };
  const now = new Date().toISOString();
  const coolData = [85, 76.5, 68.8, 69.1, 68.9, 69.2, 69, 68.8, 62.2, 55.7, 51.5].map((y, x) => ({ x, y }));
  const waterData = [85, 68.8, 69.1, 68.9, 51.4, 39.7, 32.8, 28.3, 25.1, 23.4, 21.9].map((y, x) => ({ x, y }));
  const Q = 'Would the level part be shorter if the tube cooled in cold water instead of air?';

  // 1. the gate: a follow up before its investigation
  await open('#/i/c-part/coolwater', {});
  seen.gate = await p.$eval('#view', (e) => e.innerText.replace(/\n+/g, ' / ').slice(0, 240)).catch(() => '');
  if (!(await p.$('.iq-gate a[href="#/i/c-part/cool"]'))) issues.push('gate: no link to the investigation it follows');
  await scan('gate'); await shot('gate');

  // 2. the Simulate tab: no card before, a card after
  await open('#/t/c-part/simulate', {});
  if (await p.$('.iq-follow')) issues.push('simulate: a follow up shows before its investigation is done');
  await open('#/t/c-part/simulate', { inquiry: { 'c-part/cool': { done: now, data: coolData } } });
  seen.card = await p.$eval('a.iq-follow', (a) => `${a.getAttribute('href')} | ${a.innerText.replace(/\n+/g, ' / ')}`).catch(() => null);
  if (!seen.card || !seen.card.startsWith('#/i/c-part/coolwater')) issues.push('simulate: no follow up card after the investigation');
  await scan('simulate'); await shot('simulate');

  // 3. the next question screen marks the idea that can be tested
  await p.evaluate(() => {});
  const nextAt = await p.evaluate(() => Studio.TOPICS['c-part'].investigations.find((x) => x.id === 'cool').screens.findIndex((s) => s.type === 'next'));
  await open('#/i/c-part/cool', { inquiry: { 'draft:c-part/cool': { i: nextAt, lab: { data: coolData, predict: 2, predictText: 'Fall, stay the same for a while, then fall again', written: 'It fell, stayed at 69 °C, then fell.' } } } });
  await p.waitForSelector('.iq-chip');
  seen.chip = await p.$$eval('.iq-chip', (cs) => cs.filter((c) => c.querySelector('.t')).map((c) => c.innerText.replace(/\n+/g, ' / ')));
  if (seen.chip.length !== 1 || !seen.chip[0].includes(Q)) issues.push('next: the testable idea is not marked: ' + JSON.stringify(seen.chip));
  await scan('next'); await shot('next');
  // finish: pick it, check, finish, and look at the end screen
  await p.click('.iq-chip .t');
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150);
  for (let g = 0; g < 4 && !(await p.$('.ls-stamp, .iq-follow')); g++) { const m = await p.$('.ls-acts .btn.main'); if (!m) break; await m.click(); await p.waitForTimeout(200); }
  seen.end = await p.$eval('a.iq-follow', (a) => a.getAttribute('href')).catch(() => null);
  if (seen.end !== '#/i/c-part/coolwater') issues.push('end screen: no follow up card: ' + seen.end);
  seen.planLink = await p.$eval('.pl-book a', (a) => a.textContent).catch(() => null);
  if (!seen.planLink) issues.push('end screen: no link to plan the next question');
  await scan('end'); await p.$eval('a.iq-follow', (a) => a.scrollIntoView({ block: 'center' })).catch(() => {}); await shot('end');

  // 4. the lab book: Test it beside Plan it, and the finished follow up with both sets
  await open('#/book', {
    inquiry: { 'c-part/cool': { done: now, data: coolData }, 'c-part/coolwater': { done: now, data: coolData, data2: waterData, predict: 'Shorter, but still at 69 °C', written: 'Shorter, at the same temperature.' } },
    notebook: { list: [{ t: 'c-part', i: 'cool', text: Q, at: now }] },
  });
  seen.book = await p.$$eval('.lb .pl-book a', (as) => as.map((a) => `${a.textContent} ${a.getAttribute('href')}`));
  if (seen.book[0] !== 'Test it #/i/c-part/coolwater' || !/^Plan it/.test(seen.book[1] || '')) issues.push('lab book: buttons wrong: ' + JSON.stringify(seen.book));
  const recs = await p.$$eval('.lb-rec summary b', (bs) => bs.map((x) => x.textContent));
  if (!recs.includes('Cool it in cold water')) issues.push('lab book: the follow up record is missing: ' + JSON.stringify(recs));
  const k = recs.indexOf('Cool it in cold water');
  await (await p.$$('.lb-rec summary'))[k].click(); await p.waitForTimeout(150);
  seen.rec = await p.evaluate(() => { const d = document.querySelector('.lb-rec[open]'); return d ? { rings: d.querySelectorAll('svg.iq-svg circle.o').length, crosses: d.querySelectorAll('svg.iq-svg path.x').length, key: !!d.querySelector('svg .key'), tables: [...d.querySelectorAll('caption')].map((c) => c.textContent) } : null; });
  if (!seen.rec || seen.rec.rings < 11 || !seen.rec.key || seen.rec.tables.length !== 2) issues.push('lab book: the follow up record is wrong: ' + JSON.stringify(seen.rec));
  await scan('book'); await shot('book');

  // 5. home counts it
  await open('#/', { inquiry: { 'c-part/cool': { done: now, data: coolData }, 'c-part/coolwater': { done: now, data: coolData, data2: waterData } } });
  seen.home = await p.$eval('a.hm-link[href="#/book"]', (a) => a.textContent).catch(() => null);
  if (!seen.home || !/2 investigations/.test(seen.home)) issues.push('home: lab book count wrong: ' + seen.home);
  console.log(JSON.stringify({ W, dark, seen, issues, errs }));
  await b.close();
})();
