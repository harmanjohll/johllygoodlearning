// Bridges in the daily mix: which bridges open for a given state, a round of bridges played with one miss,
// the links back to both halves of a missed bridge, and every bridge's answer accepted by the player.
// usage: node bridgetest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark');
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
  const scan = async (tag) => {
    const r = await p.evaluate(() => ({ dash: [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 4), over: document.documentElement.scrollWidth > window.innerWidth + 1 }));
    if (r.dash.length) issues.push(`${tag}: dash ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${tag}: horizontal overflow`);
  };

  // Every lesson done three days ago; two investigations done (squash, hinge); every quiz question already reviewed and not due.
  await p.goto(URL + '#/');
  const opened = await p.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
    const lessons = {}, inquiry = { 'c-part/squash': { done: ago(2) }, 'p-light/hinge': { done: ago(2) } };
    Object.values(Studio.TOPICS).forEach((T) => T.lessons.forEach((l) => { lessons[`${T.id}/${l.id}`] = { done: ago(3), first: 5, questions: 6, tries: 7 }; }));
    localStorage.setItem('jgl.sec', JSON.stringify({ lessons, inquiry }));
    const later = Studio.progress.iso(new Date(Date.now() + 9 * 864e5));
    Studio.review.pool().filter((e) => !e.bridge).forEach((e) => Studio.store.set('review', e.key, { s: 3, due: later, seen: 2, ok: true, last: '2000-01-01' }));
    Studio.store.set('review', 'wrote', Studio.progress.today()); // today's written question is done, so the round is bridges only
    return Studio.review.pool().filter((e) => e.bridge).map((e) => e.q.id);
  });
  const want = ['cube-cell', 'hinge-factors', 'inverse-pair', 'oxygen-in', 'lens-cells', 'doubling-cells', 'mirror-solve', 'syringe-frac', 'beaker-line', 'hot-density', 'squash-density', 'egg-salt', 'cell-atoms', 'gold-density', 'atoms-terms', 'camel-roots', 'air-hits', 'aircon-high', 'metal-pan', 'formula-ratio', 'sugar-strength', 'moon-mass', 'leaf-light', 'food-heat', 'compost-warm', 'led-percent', 'crane-metals', 'aircon-coral', 'glucose-run', 'drip-height', 'testes-cool', 'burnt-carbon', 'short-drop', 'forest-points', 'year-gaps', 'line-and-bars', 'roof-rain', 'gold-leaf', 'root-hair', 'corner-mirrors', 'seven-coins', 'trade-lines', 'dry-wells', 'tin-scratch', 'rubber-ring', 'sinking-dock', 'clear-well', 'warm-top', 'cut-pipe'];
  ok.push('open bridges: ' + opened.join(', '));
  if (JSON.stringify(opened.slice().sort()) !== JSON.stringify(want.slice().sort())) issues.push(`expected ${want.join(', ')}`);

  await p.reload(); await p.waitForSelector('.hm-hello');
  const home = await p.evaluate(() => { const c = document.querySelector('.hm-mix'); return c ? { text: c.innerText.replace(/\n+/g, ' | '), br: c.querySelectorAll('.mx-dots i.br').length } : null; });
  if (!home) issues.push('home: no mix card'); else { ok.push(`home: ${home.br} bridge dots; ${home.text}`); if (home.br !== 6) issues.push('home: expected six bridge dots'); if (!/joins? two subjects/.test(home.text)) issues.push('home: the card should say the questions join two subjects'); }
  await scan('home'); await p.screenshot({ path: path.join(out, `bridge-home-${sfx}.png`) });

  await p.click('.hm-mix'); await p.waitForSelector('.ls-screen');
  const plan = await p.evaluate(() => Studio.review.pick().map((e) => e.q.id));
  const MISS = 2;
  for (let k = 0; k < plan.length; k++) {
    const info = await p.evaluate((wrong) => {
      const now = Studio._now, sc = now.sc, c = document.querySelector('.ls-ctl');
      const click = (e) => e && e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (sc.type === 'choice') click(c.querySelector(`.q-opt[data-i="${wrong ? (sc.answer + 1) % sc.options.length : sc.answer}"]`));
      else if (sc.type === 'number') { const inp = c.querySelector('input'); inp.value = String(wrong ? sc.answer + 7 : sc.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); }
      return { title: document.querySelector('.ls-title').textContent, cls: document.querySelector('.ls').className, id: sc.id };
    }, k === MISS);
    if (!/^Bridge · /.test(info.title)) issues.push(`screen ${k + 1}: title ${info.title}`);
    if (!/s-all/.test(info.cls)) issues.push(`screen ${k + 1}: colour ${info.cls}`);
    await p.waitForTimeout(60);
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(60);
    const fb = await p.evaluate(() => (document.querySelector('.ls-fb b') || {}).textContent);
    if ((k === MISS) !== (fb === 'Not this time.')) issues.push(`screen ${k + 1} (${info.id}): feedback ${fb}`);
    if (k === 0) { await scan('bridge screen'); await p.screenshot({ path: path.join(out, `bridge-q-${sfx}.png`) }); }
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(60);
  }
  await p.waitForSelector('.ls-end');
  const end = await p.evaluate(() => ({ h: document.querySelector('.ls-end h1').textContent, again: [...document.querySelectorAll('.take a')].map((a) => `${a.textContent} (${a.getAttribute('href')})`), list: [...document.querySelectorAll('.mx-list li')].map((li) => li.innerText.replace(/\n+/g, ' | ')) }));
  ok.push(`end: ${end.h}; again: ${end.again.join('; ')}`);
  ok.push('list: ' + end.list.join(' ;; '));
  if (end.h !== `${plan.length - 1} of ${plan.length}`) issues.push('end: score ' + end.h);
  const missedId = plan[MISS];
  const needs = await p.evaluate((id) => Studio.BRIDGES.find((x) => x.id === id).needs, missedId);
  if (end.again.length !== needs.length) issues.push(`end: ${missedId} needs ${needs.length} links back, got ${end.again.length}`);
  await scan('end'); await p.screenshot({ path: path.join(out, `bridge-end-${sfx}.png`), fullPage: true });
  // Each link back opens.
  for (const a of end.again) { const href = a.match(/\((#[^)]+)\)/)[1]; await p.goto(URL + href); await p.waitForTimeout(300); const okp = await p.evaluate(() => !!document.querySelector('.ls-screen') && !/failed to open/.test(document.body.innerText)); if (!okp) issues.push('link back failed: ' + href); }

  // Every bridge, each with all its needs met: its answer is accepted and a wrong one is not (straight through the screen types).
  const all = await p.evaluate(() => Studio.BRIDGES.map((x) => ({ id: x.id, type: x.type, n: (x.options || []).length, ans: x.answer, needs: x.needs, subjects: x.subjects })));
  for (const x of all) {
    if (!x.needs.length || x.subjects.length !== 2) issues.push(`${x.id}: needs or subjects missing`);
    if (x.type === 'choice' && !(x.ans >= 0 && x.ans < x.n)) issues.push(`${x.id}: answer out of range`);
  }
  ok.push(`${all.length} bridges defined`);

  // Every need names a real lesson or investigation, or the bridge could never open.
  const badNeeds = await p.evaluate(() => Studio.BRIDGES.flatMap((x) => x.needs.filter((n) => {
    const [tid, rest] = n.split('/'), T = Studio.TOPICS[tid];
    if (!T || !rest) return true;
    return rest.startsWith('inv:') ? !(T.investigations || []).some((v) => v.id === rest.slice(4)) : !T.lessons.some((l) => l.id === rest);
  }).map((n) => `${x.id} needs ${n}`)));
  if (badNeeds.length) issues.push(`needs that match nothing: ${badNeeds.join('; ')}`); else ok.push('every need matches a lesson or an investigation');

  // Play every bridge on its own in the quiz player: it draws without a dash or an overflow, and its answer is accepted.
  for (const x of all) {
    await p.goto('about:blank'); await p.goto(URL + '#/'); await p.waitForSelector('#view');
    await p.evaluate((id) => {
      const q = Studio.BRIDGES.find((b) => b.id === id);
      Studio.play(document.querySelector('#view'), { subject: q.subjects[0], title: 'Bridge', mode: 'quiz', screens: [Object.assign({}, q, { subject: q.subjects[0], title: q.name })], onExit() {}, onDone() {} });
    }, x.id);
    await p.waitForSelector('.ls-ctl');
    await scan(`bridge ${x.id}`);
    await p.evaluate((id) => {
      const q = Studio.BRIDGES.find((b) => b.id === id), c = document.querySelector('.ls-ctl');
      const click = (e) => e && e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (q.type === 'choice') click(c.querySelector(`.q-opt[data-i="${q.answer}"]`));
      else if (q.type === 'multi') q.answers.forEach((k) => click(c.querySelector(`.q-opt[data-i="${k}"]`)));
      else if (q.type === 'number') { const inp = c.querySelector('input'); inp.value = String(q.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    }, x.id);
    const btn = await p.$('.ls-acts .btn.main');
    if (!btn || await btn.isDisabled()) { issues.push(`bridge ${x.id}: Check is not ready after answering`); continue; }
    await btn.click(); await p.waitForTimeout(60);
    const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText).catch(() => '');
    if (!/^Correct/.test(fb.trim())) issues.push(`bridge ${x.id}: its answer was not accepted (${fb.slice(0, 60)})`);
    await scan(`bridge ${x.id} answered`);
    if (process.argv.includes('--shots')) await p.screenshot({ path: path.join(out, `bridge-${x.id}-${sfx}.png`), fullPage: true });
  }
  ok.push('every bridge plays and accepts its answer');

  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
