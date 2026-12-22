// Show you know it (app/check.js): the five questions of every lesson's check, and what passing, stopping and leaving do.
// usage: node checktest.cjs [width] [--shots=DIR]
// To walk every check with real answers: CHECKS=1 bash walkall.sh <topics>
const { chromium } = require('playwright');
const APP = 'http://localhost:8780/secondary/index.html';
const W = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 390);
const shots = (process.argv.find((a) => a.startsWith('--shots=')) || '').slice(8);
let bad = 0, n = 0;
const ok = (c, m, more) => { n++; if (!c) { bad++; console.log('FAIL ' + m + (more ? ': ' + more : '')); } };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function open(seed, hash) {
    const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 1100 }, deviceScaleFactor: shots ? 2 : 1 });
    await ctx.addInitScript((s) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('jgl.sec', JSON.stringify(s)); }, seed || {});
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(APP + (hash || '')); await p.waitForSelector(hash ? '.ls-screen,.path' : '.hm-hello');
    return p;
  }
  const go = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(120); };
  const sec = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('jgl.sec') || '{}'));
  const text = (p) => p.evaluate(() => document.querySelector('#view').innerText.replace(/\s+/g, ' '));
  const main = async (p) => { await p.click('.ls-acts .btn.main'); await p.waitForTimeout(60); };
  /** Answer the question on screen, right or wrong, by mounting the answer the way the player reads it. */
  const answer = async (p, right) => {
    await p.evaluate((r) => {
      const sc = Studio._now.sc, c = document.querySelector('.ls-ctl'), fire = (e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (sc.type === 'choice') fire(c.querySelector(`.q-opt[data-i="${r ? sc.answer : (sc.answer + 1) % sc.options.length}"]`));
      else if (sc.type === 'multi') (r ? sc.answers : [sc.options.findIndex((_, i) => !sc.answers.includes(i))]).forEach((k) => fire(c.querySelector(`.q-opt[data-i="${k}"]`)));
      else if (sc.type === 'number') { const i = c.querySelector('input'); i.value = String(r ? sc.answer : sc.answer + 1); i.dispatchEvent(new Event('input', { bubbles: true })); }
      else throw new Error('checktest has no answer for ' + sc.type);
    }, right);
    await main(p);
    const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText);
    ok(right ? /Correct/.test(fb) : /Not this time/.test(fb), `marked as ${right ? 'right' : 'wrong'}`, fb.slice(0, 80));
  };

  // 1. Every lesson has a check of five marked questions that can stand on their own.
  let p = await open();
  const all = await p.evaluate(() => {
    const S = Studio, out = [], plain = (v) => (typeof v === 'string' ? v : Array.isArray(v) ? v.join(' ') : '').replace(/<[^>]+>/g, '');
    Object.values(S.TOPICS).forEach((T) => T.lessons.forEach((L) => {
      const q = S.check.questions(T, L);
      out.push({ k: `${T.id}/${L.id}`, n: q.length, bad: q.filter((e) => !e.q.type || e.q.type === 'say' || e.q.open || e.q.guess).length, dup: new Set(q.map((e) => e.q)).size !== q.length,
        back: q.map((e) => plain(e.q.text) + ' ' + plain(e.q.ask)).filter((t) => /\b(last lesson|the lesson before|earlier|you (weighed|counted|found|saw|met|sorted|built|measured) )/i.test(t) && !/^As the last/i.test(t)) });
    }));
    return out;
  });
  ok(all.length >= 117 && all.every((x) => x.n === 5), 'every lesson: five questions', all.filter((x) => x.n !== 5).map((x) => x.k).join());
  ok(all.every((x) => !x.bad && !x.dup), 'every lesson: marked questions, none twice', all.filter((x) => x.bad || x.dup).map((x) => x.k).join());
  all.filter((x) => x.back.length).forEach((x) => console.log(`read this one: ${x.k}: ${x.back[0].slice(0, 160)}`));
  console.log(`${all.length} lessons, each with a check of five`);

  // 2. It is offered on the home card, on the Learn tab for open and locked lessons, and on a new lesson's first screen.
  ok(await p.$eval('.hm-nx .kn-link', (a) => a.getAttribute('href')) === '#/c/m-num/primes', 'home: offered under the next lesson');
  if (shots) await p.screenshot({ path: `${shots}/check-home-${W}.png` });
  await go(p, '#/t/m-num/learn');
  ok(await p.$$eval('.path .kn-link', (a) => a.length) === 10, 'Learn tab: offered for all ten lessons, open or locked');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Learn tab: no sideways scroll');
  if (shots) await p.screenshot({ path: `${shots}/check-learn-${W}.png` });
  await go(p, '#/l/m-num/primes');
  ok(await p.$('.ls-screen .kn-link'), 'a new lesson: offered on its first screen');
  if (shots) await p.screenshot({ path: `${shots}/check-lesson-${W}.png` });
  await main(p); ok(!(await p.$('.ls-screen .kn-link')), 'a lesson under way: not offered on the second screen');
  await go(p, '#/'); ok(!(await p.$('.hm-nx')) && /Pick up where you stopped/.test(await text(p)), 'home: not offered for a lesson under way');

  // 3. Five right: known, the path moves on in the same subject, and it does not count as the day's lesson.
  p = await open({ lessons: { 'p-meas/measure': { done: new Date(Date.now() - 864e5).toISOString() } } }, '#/c/m-speed/speed');
  ok(/Do you know Speed already\?/.test(await text(p)) && /Get four right/.test(await text(p)), 'check: says what it is before it starts', await text(p));
  if (shots) await p.screenshot({ path: `${shots}/check-intro-${W}.png` });
  await main(p); for (let i = 0; i < 5; i++) { await answer(p, i !== 1); if (i < 4) await main(p); }
  if (shots) await p.screenshot({ path: `${shots}/check-q-${W}.png` });
  await main(p); await p.waitForTimeout(500);
  let s = await sec(p), r = s.lessons['m-speed/speed'];
  ok(r && r.known === true && r.first === 4 && r.questions === 5, 'four of five: the lesson is known', JSON.stringify(r));
  ok(/You know this one/.test(await text(p)) && /Four of five right/.test(await text(p)), 'four of five: the last screen says so');
  if (shots) await p.screenshot({ path: `${shots}/check-known-${W}.png`, fullPage: true });
  const cards = Object.entries(s.review || {}).filter(([k]) => /^m-speed:speed:/.test(k)).map(([, v]) => v);
  ok(cards.length === 2 && cards.some((c) => c.ok && c.gap === 2) && cards.some((c) => !c.ok && c.gap === 1), 'its quiz questions join the mix: the right one in two days, the missed one tomorrow', JSON.stringify(cards));
  const path = await p.evaluate(() => ({ today: Studio.path.doneToday(), next: Studio.path.next().strand.id, open3: Studio.progress.isOpen(Studio.TOPICS['m-speed'], 2), done: Studio.progress.done('m-speed', 'speed') }));
  ok(!path.today && path.next === 'maths' && path.done && path.open3, 'the day is still open, Mathematics is still next, and the lesson after it opens', JSON.stringify(path));
  await go(p, '#/t/m-speed/learn');
  ok(/You showed you know this on /.test(await text(p)), 'Learn tab: marked as shown');
  if (shots) await p.screenshot({ path: `${shots}/check-learn-known-${W}.png` });
  await go(p, '#/c/m-speed/speed'); ok(await p.evaluate(() => location.hash) === '#/l/m-speed/speed', 'a known lesson has no second check: the lesson opens');
  // Going through the lesson afterwards makes it an ordinary finished lesson, done today.
  await p.evaluate(() => { const L = Studio.TOPICS['m-speed'].lessons.find((l) => l.id === 'speed'); const keep = L.screens; L.screens = [{ type: 'say', text: 'x' }]; Studio.rerender(); L.screens = keep; });
  await main(p); s = await sec(p); r = s.lessons['m-speed/speed'];
  ok(r.done && !r.known && !r.again && await p.evaluate(() => Studio.path.doneToday()), 'gone through afterwards: an ordinary finished lesson, and the day counts', JSON.stringify(r));

  // 4. Two wrong: it stops there, the lesson is offered, and the check is closed.
  p = await open({}, '#/c/m-num/hcf');
  await main(p); await answer(p, false); await main(p); await answer(p, false);
  ok(await p.$eval('.ls-acts .btn.main', (x) => x.textContent) === 'Finish', 'two wrong: the round ends there');
  await main(p); await p.waitForTimeout(300);
  ok(/There is something here for you/.test(await text(p)) && /It builds on lesson 1/.test(await text(p)), 'two wrong: sends him to the lesson, or to the one it builds on', await text(p));
  if (shots) await p.screenshot({ path: `${shots}/check-stop-${W}.png` });
  await main(p); ok(await p.evaluate(() => location.hash) === '#/l/m-num/primes', 'two wrong on a locked lesson: starts the first open one');
  s = await sec(p); ok(s.checks['m-num/hcf'].shut && !(s.lessons || {})['m-num/hcf'], 'two wrong: closed, and not marked as known');
  ok(!Object.keys(s.review || {}).length, 'two wrong: nothing joins the mix');
  await go(p, '#/t/m-num/learn'); ok(await p.$$eval('.path .kn-link', (a) => a.length) === 9, 'the closed check is no longer offered');

  // 5. Leaving halfway keeps the miss.
  p = await open({}, '#/c/m-num/lcm');
  await main(p); await answer(p, false); await p.click('.ls-x'); await go(p, '#/c/m-num/lcm');
  ok(/You missed one last time/.test(await text(p)), 'left after a miss: the next go says so');
  await main(p); await answer(p, true); await main(p); await answer(p, false);
  s = await sec(p); ok(s.checks['m-num/lcm'].shut && s.checks['m-num/lcm'].missed.length === 2, 'left after a miss: a second one closes it', JSON.stringify(s.checks));

  // 6. Every topic can be cleared by checks alone, and the path runs out of lessons to offer.
  p = await open();
  const cleared = await p.evaluate(() => { const S = Studio; let k = 0, up; while ((up = S.path.next()) && k < 400) { S.store.set('lessons', `${up.T.id}/${up.T.lessons[up.k].id}`, { done: new Date().toISOString(), known: true, first: 5, questions: 5 }); k++; } return { k, total: Object.values(S.TOPICS).reduce((a, T) => a + T.lessons.length, 0) }; });
  ok(cleared.k === cleared.total, 'known lessons are never offered again', JSON.stringify(cleared));
  await go(p, '#/book'); await go(p, '#/'); ok(/Every lesson so far is done/.test(await text(p)), 'all known: the home page says so');

  if (errs.length) { bad++; console.log('ERRORS ' + errs.slice(0, 5).join(' | ')); }
  console.log(`${n - bad} of ${n} checks passed at ${W} px`);
  await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('CHECKTEST FAILED', e.message); process.exit(1); });
