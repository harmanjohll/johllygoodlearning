// The path: which lesson the home page offers next (app/path.js), and what his class is doing.
// usage: node pathtest.cjs [width] [--shots=DIR]
const { chromium } = require('playwright');
const APP = 'http://localhost:8780/secondary/index.html';
const W = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 390);
const shots = (process.argv.find((a) => a.startsWith('--shots=')) || '').slice(8);
let bad = 0, n = 0;
const ok = (c, m, more) => { n++; if (!c) { bad++; console.log('FAIL ' + m + (more ? ': ' + more : '')); } };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function open(seed) {
    const ctx = await b.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: shots ? 2 : 1 });
    await ctx.addInitScript((s) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('jgl.sec', JSON.stringify(s)); }, seed || {});
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(APP); await p.waitForSelector('.hm-hello');
    return p;
  }
  const day = (k, h) => { const d = new Date(); d.setDate(d.getDate() - k); d.setHours(h || 12, 0, 0, 0); return d.toISOString(); };
  const card = (p) => p.evaluate(() => { const c = document.querySelector('a.hm-next'); return { href: c.getAttribute('href'), text: c.innerText.replace(/\s+/g, ' ') }; });
  const rows = (p) => p.$$eval('.pth-row', (r) => r.map((x) => x.innerText.replace(/\s+/g, ' ')));

  // 1. A new student: Mathematics first, and the other three offered under it.
  let p = await open();
  let c = await card(p), r = await rows(p);
  ok(c.href === '#/l/m-num/primes' && /Start here/.test(c.text), 'new: starts with Mathematics', JSON.stringify(c));
  ok(r.length === 3 && /^Science/.test(r[0]) && /^History/.test(r[1]) && /^Geography/.test(r[2]), 'new: three other subjects, Science once', r.join(' | '));
  if (shots) await p.screenshot({ path: `${shots}/path-new-${W}.png`, fullPage: true });

  // 2. One lesson a day, always the one offered: every subject is met in the first four days, and Science runs in syllabus order.
  const run = await p.evaluate(() => {
    const S = Studio, seq = [], real = Date.now(); let d = 0;
    for (;;) {
      const up = S.path.next(); if (!up || d > 400) break;
      seq.push({ s: up.strand.id, t: up.T.id, l: up.T.lessons[up.k].id });
      S.store.set('lessons', `${up.T.id}/${up.T.lessons[up.k].id}`, { done: new Date(real - (400 - d) * 864e5).toISOString() }); d++;
    }
    const total = Object.values(S.TOPICS).reduce((a, T) => a + T.lessons.length, 0);
    return { seq, total };
  });
  const first = (s) => run.seq.findIndex((x) => x.s === s) + 1;
  ok(run.seq.length === run.total && new Set(run.seq.map((x) => x.t + x.l)).size === run.total, 'run: every lesson offered once', `${run.seq.length} of ${run.total}`);
  ok(['maths', 'science', 'history', 'geography'].every((s, i) => first(s) === i + 1), 'run: all four subjects within four days', ['maths', 'science', 'history', 'geography'].map(first).join());
  ok(run.seq.slice(0, 20).every((x, i) => i < 3 || new Set(run.seq.slice(i - 3, i + 1).map((y) => y.s)).size === 4), 'run: the four take turns');
  const sci = [...new Set(run.seq.filter((x) => x.s === 'science').map((x) => x.t))];
  ok(sci.join() === 'p-meas,c-exp,p-light,b-cell,c-part,p-dyn,p-tp,c-chg,b-eco,p-elec,b-nuth,b-trs,b-repro', 'run: Science in syllabus order', sci.join());
  console.log('First met on day: Maths ' + first('maths') + ', Physics ' + (run.seq.findIndex((x) => x.t[0] === 'p') + 1) + ', Chemistry ' + (run.seq.findIndex((x) => x.t[0] === 'c') + 1) + ', Biology ' + (run.seq.findIndex((x) => x.t[0] === 'b') + 1) + ', History ' + first('history') + ', Geography ' + first('geography'));
  await p.evaluate(() => { location.hash = '#/book'; }); await p.waitForTimeout(100); await p.evaluate(() => { location.hash = '#/'; }); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('a.hm-next') && !document.querySelector('.pth-row') && /Every lesson so far is done/.test(document.body.innerText)), 'all done: says so, offers no lesson');
  await p.context().close();

  // 3. The subject left longest goes next, and the card says why.
  p = await open({ lessons: { 'm-num/primes': { done: day(1) }, 'p-meas/measure': { done: day(5) }, 'h-temasek/years': { done: day(3) }, 'g-water/views': { done: day(12) } } });
  const ids = await p.evaluate(() => ({ h: Studio.TOPICS['h-temasek'].lessons[0].id, g: Studio.TOPICS['g-water'].lessons[0].id, pm: Studio.TOPICS['p-meas'].lessons.map((l) => l.id) }));
  await p.evaluate(([h, g, a, e]) => { const S = Studio; S.store.set('lessons', `h-temasek/${h}`, { done: a }); S.store.set('lessons', `g-water/${g}`, { done: e }); S.rerender(); }, [ids.h, ids.g, day(3), day(12)]);
  c = await card(p); r = await rows(p);
  ok(/^#\/l\/g-water\//.test(c.href) && /You last did Geography 12 days ago\./.test(c.text), 'left longest: Geography, with the reason', JSON.stringify(c));
  ok(/^Science/.test(r[0]) && /^History/.test(r[1]) && /^Mathematics/.test(r[2]), 'left longest: the others in turn', r.join(' | '));
  if (shots) await p.screenshot({ path: `${shots}/path-turn-${W}.png`, fullPage: true });

  // 4. His class: set Science to Cells and Mathematics to Algebra.
  await p.click('.pth-class > summary');
  ok(await p.$eval('.pth-class', (e) => e.open) && (await p.$$('.pth-form select')).length === 4, 'class: four choices open');
  await p.selectOption('[data-strand="science"]', 'b-cell'); await p.waitForTimeout(150);
  ok(await p.$eval('.pth-class', (e) => e.open) && await p.evaluate(() => document.activeElement.dataset.strand === 'science'), 'class: the form stays open and in hand after a choice');
  await p.selectOption('[data-strand="maths"]', 'm-alg'); await p.waitForTimeout(150);
  r = await rows(p);
  ok(/Cells/.test(r[0]) && /Algebra/.test(r[2]), 'class: the rows follow it', r.join(' | '));
  ok(/Your path follows Algebra, Cells\./.test(await p.$eval('.pth-class summary', (e) => e.innerText)), 'class: the summary names them');
  const kept = await p.evaluate(() => Studio.store.get('me', 'class', null));
  ok(kept.science === 'b-cell' && kept.maths === 'm-alg' && /^\d{4}-/.test(kept.at) && !('history' in kept), 'class: kept', JSON.stringify(kept));
  if (shots) await p.screenshot({ path: `${shots}/path-class-${W}.png`, fullPage: true });
  await p.evaluate(([g, a]) => { const S = Studio; S.store.set('lessons', `g-water/${S.TOPICS['g-water'].lessons[1].id}`, { done: a }); S.rerender(); }, [0, day(0, 0)]);
  c = await card(p);
  ok(/^#\/l\/b-cell\//.test(c.href) && /Your class is on this now\./.test(c.text), 'class: its topic is the next card', JSON.stringify(c));
  ok(/You have done a lesson today|One lesson done today/.test(await p.$eval('.hm-hello', (e) => e.innerText)), 'today: says one is done');
  await p.click('.pth-class > summary'); await p.selectOption('[data-strand="science"]', ''); await p.waitForTimeout(150);
  c = await card(p);
  ok(c.href === `#/l/p-meas/${ids.pm[0]}` || c.href === `#/l/p-meas/${ids.pm[1]}`, 'class: cleared, back to the topic begun', c.href);
  await p.evaluate(() => { const S = Studio; S.TOPICS['m-alg'].lessons.forEach((l) => S.store.set('lessons', `m-alg/${l.id}`, { done: '2026-01-01T00:00:00.000Z' })); });
  ok(await p.evaluate(() => Studio.path.nextIn(Studio.path.STRANDS[0]).T.id === 'm-num'), 'class: a finished class topic gives way to the topic begun');

  // 5. A lesson in hand comes first, and the end of a lesson leads home.
  await p.evaluate(() => { Studio.store.set('me', 'resume', { t: 'p-light', l: Studio.TOPICS['p-light'].lessons[0].id, i: 2 }); Studio.rerender(); });
  c = await card(p); r = await rows(p);
  ok(/^#\/l\/p-light\//.test(c.href) && /Pick up where you stopped/.test(c.text) && !r.some((x) => /^Science/.test(x)), 'in hand: comes first, its subject is not offered twice', JSON.stringify([c, r]));
  await p.evaluate(() => { const S = Studio, L = S.TOPICS['h-temasek'].lessons[1]; S.store.set('me', 'resume', null); L.screens = [{ type: 'say', title: 'One', text: 'One screen, so the end can be tested.' }]; location.hash = `#/l/h-temasek/${L.id}`; });
  await p.waitForSelector('.ls-acts .btn.main'); await p.click('.ls-acts .btn.main'); await p.waitForTimeout(300);
  const acts = await p.$$eval('.ls-acts .btn', (x) => x.map((e) => e.textContent.trim()));
  ok(acts.join() === 'Next lesson here,Done for now', 'end: the two buttons', acts.join());
  ok(/Next on your path: Physics, /.test(await p.$eval('.ls-screen', (e) => e.innerText)), 'end: names the next lesson on the path', (await p.$eval('.ls-screen', (e) => e.innerText)).slice(-200));
  if (shots) await p.screenshot({ path: `${shots}/path-end-${W}.png` });
  await p.click('.ls-acts .btn.main'); await p.waitForSelector('.hm-hello');
  ok(await p.evaluate(() => location.hash === '#/'), 'end: Done for now goes home');
  const wide = await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), small = await p.$$eval('.pth a, .pth summary, .pth select', (x) => x.map((e) => Math.round(e.getBoundingClientRect().height)).filter((h) => h && h < 44));
  ok(wide, 'home: no sideways scroll'); ok(!small.length, 'home: every control is 44 px or more', small.join());
  ok(!errs.length, 'no errors', errs.slice(0, 3).join(' | '));
  console.log(`${n - bad} of ${n} checks pass at ${W}`);
  await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('PATHTEST FAILED', e.message); process.exit(1); });
