// New numbers after a miss: the quiz, the daily mix and a lesson's check all ask Maths questions with fresh numbers, and the
// ones he missed can be tried again at once (#/again). Nothing is recorded there, and the schedule keeps to the question.
// usage: node againtest.cjs [width] [--shots=DIR]
const { chromium } = require('playwright');
const APP = 'http://localhost:8780/secondary/index.html';
const W = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 390);
const shots = (process.argv.find((a) => a.startsWith('--shots=')) || '').slice(8);
let bad = 0, n = 0; const ok = (c, m, more) => { n++; if (!c) { bad++; console.log('FAIL ' + m + (more ? ': ' + more : '')); } };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 1100 }, deviceScaleFactor: shots ? 2 : 1 });
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.addInitScript(() => { if (sessionStorage.getItem('x')) return; sessionStorage.setItem('x', '1'); const day = (d) => new Date(Date.now() - d * 864e5).toISOString(), L = {}; ['ratio', 'share', 'percent', 'change', 'reverse'].forEach((k) => { L[`m-rat/${k}`] = { done: day(3), first: 8, questions: 8 }; }); localStorage.setItem('jgl.sec', JSON.stringify({ lessons: L })); });
  await p.goto(APP); await p.waitForSelector('.hm-hello');
  const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(150); };
  const text = () => p.evaluate(() => document.querySelector('#view').innerText.replace(/\s+/g, ' '));
  const cards = () => p.evaluate(() => JSON.stringify((JSON.parse(localStorage.getItem('jgl.sec')).review) || {}));
  /** Answer what is on the screen; returns its words. */
  const answer = async (right) => {
    const words = await p.evaluate((r) => {
      const sc = Studio._now.sc, c = document.querySelector('.ls-ctl'), fire = (e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true })), words = document.querySelector('.ls-screen').innerText;
      if (sc.type === 'choice') fire(c.querySelector(`.q-opt[data-i="${r ? sc.answer : (sc.answer + 1) % sc.options.length}"]`));
      else if (sc.type === 'number') { const i = c.querySelector('input'); i.value = String(r ? sc.answer : sc.answer + 1); i.dispatchEvent(new Event('input', { bubbles: true })); }
      else sc.answers.forEach((a, k) => { const used = []; const want = r ? a : sc.bank.find((x) => !sc.answers.includes(x)); void used; fire(c.querySelector(`.q-chip[data-i="${sc.bank.indexOf(want)}"]:not(.used)`) || c.querySelector('.q-chip:not(.used)')); });
      return words;
    }, right);
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(50);
    ok(new RegExp(right ? 'Correct' : 'Not this time').test(await p.$eval('.ls-fbwrap', (e) => e.innerText)), `marked ${right ? 'right' : 'wrong'}`, words);
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(80);
    return words;
  };
  const play = async (wrongAt) => { const N = await p.$$eval('.ls-bar i', (x) => x.length), out = []; for (let i = 0; i < N; i++) out.push(await answer(!wrongAt.includes(i))); await p.waitForTimeout(300); return out; };

  await go('#/t/m-rat/quiz'); ok(/The numbers are new each time/.test(await text()), 'Quiz tab says the numbers are new each time');
  await go('#/t/b-cell/quiz'); ok(!/numbers are new/.test(await text()), 'a quiz without numbers does not say so');
  await go('#/q/m-rat'); const one = await play([2, 3]);
  if (shots) await p.screenshot({ path: `${shots}/again-end-${W}.png` });
  ok(/Try two with new numbers/.test(await text()), 'two missed: offered again with new numbers', await text());
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'the last screen has no sideways scroll');
  ok(await p.$$eval('.ls-acts .btn', (x) => x.every((e) => e.scrollWidth <= e.clientWidth + 1)), 'the words on each button fit');
  const before = await cards();
  await p.click('.ls-acts .btn.quiet'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => location.hash) === '#/again' && await p.$$eval('.ls-bar i', (x) => x.length) === 2, 'only the two missed are asked');
  const two = await play([1]);
  ok(two.every((t, i) => t !== one[2 + i]), 'with other numbers than before', two.join(' || '));
  ok(/1 of 2/.test(await text()) && /not steady yet/.test(await text()), 'one still missed: says so plainly', await text());
  if (shots) await p.screenshot({ path: `${shots}/again-one-${W}.png` });
  await p.click('.ls-acts .btn.quiet'); await p.waitForTimeout(200);
  ok(await p.$$eval('.ls-bar i', (x) => x.length) === 1, 'try again asks only the one still missed');
  await play([]); ok(/1 of 1/.test(await text()) && /You have the method now/.test(await text()), 'right this time', await text());
  ok(await cards() === before, 'nothing about the schedule changed');
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150); ok(await p.evaluate(() => location.hash) === '#/t/m-rat/quiz', 'Done goes back to the topic');
  await go('#/q/m-rat'); const three = await play([]);
  ok(three.filter((t, i) => t !== one[i]).length >= 9, 'a second go at the quiz has other numbers', String(three.filter((t, i) => t !== one[i]).length));
  ok(!/new numbers/.test(await text()), 'nothing missed: no offer');

  // The daily mix: the card belongs to the question as written, whatever the numbers were.
  await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('jgl.sec')); d.review = { wrote: Studio.progress.today() }; localStorage.setItem('jgl.sec', JSON.stringify(d)); }); await p.reload(); await p.waitForTimeout(400);
  await go('#/mix'); const due = await p.evaluate(() => Studio.review.pick().map((e) => e.key)); await play([0]);
  ok(/Try the one with new numbers/.test(await text()), 'daily mix: the missed one is offered with new numbers', (await text()).slice(-200));
  const keys = Object.keys(JSON.parse(await cards())).filter((k) => /^m-rat:/.test(k)); const known = await p.evaluate(() => Studio.TOPICS['m-rat'].quiz.map((q) => Studio.review.keyOf('m-rat', q)));
  ok(keys.length === 6 && keys.every((k) => known.includes(k)), 'daily mix: six cards, each filed under its question', `${keys.length} ${due.length}`);
  if (shots) await p.screenshot({ path: `${shots}/again-mix-${W}.png` });
  await p.click('.ls-acts .btn.quiet'); await p.waitForTimeout(200); await play([]); await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150);
  ok(/^(#\/)?$/.test(await p.evaluate(() => location.hash)), 'Done goes home after the mix');
  await p.goto(APP + '#/again'); await p.reload(); await p.waitForTimeout(400); ok(await p.$('.hm-hello'), 'opened cold, #/again goes home');

  if (errs.length) { bad++; console.log('ERRORS ' + errs.slice(0, 4).join(' | ')); }
  console.log(`${n - bad} of ${n} checks passed at ${W} px`); await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('AGAINTEST FAILED', e.message); process.exit(1); });
