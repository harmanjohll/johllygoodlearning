// Walk a lesson (or a quiz) screen by screen, answering through the DOM.
// usage: node walk.cjs <topic> <lessonId|quiz|c:lessonId> [width] [shots=1|0] [wrongEvery=3]
// c:<lessonId> walks the lesson's check (Show you know it), every answer right.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const [topic, lessonArg, widthArg, shotsArg, wrongArg] = process.argv.slice(2);
const isCheck = /^c:/.test(lessonArg), lesson = lessonArg.replace(/^c:/, 'check-');
const lid = lessonArg.replace(/^c:/, '');
const W = +(widthArg || 390), SHOTS = shotsArg !== '0', WRONG = +(wrongArg || 3);
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 800 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.addInitScript(() => { try { const k = 'jgl.sec'; const d = JSON.parse(localStorage.getItem(k) || '{}'); d.me = Object.assign({}, d.me, { openAll: true }); localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} });
  const isQuiz = lesson === 'quiz';
  const what = isQuiz ? 'q' : isCheck ? 'c' : 'l';
  await p.goto(`http://localhost:8780/secondary/index.html#/${isQuiz ? 'q/' + topic : what + '/' + topic + '/' + lid}`);
  await p.waitForSelector('.ls-screen', { timeout: 8000 });
  const n = await p.evaluate(([t, l, q]) => { const T = Studio.TOPICS[t]; return (window.__screens = q === 'q' ? T.quiz : q === 'c' ? [{ type: 'say' }].concat(Studio.check.questions(T, T.lessons.find((x) => x.id === l)).map((e) => e.q)) : T.lessons.find((x) => x.id === l).screens).length; }, [topic, lid, what]);
  const issues = [];
  const scan = async (tag) => {
    const r = await p.evaluate(() => {
      const txt = document.body.innerText;
      const dash = [...txt.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0].replace(/\n/g, ' ')).slice(0, 4);
      const over = document.documentElement.scrollWidth > window.innerWidth + 1;
      const wide = []; if (over) document.querySelectorAll('body *').forEach((e) => { const r2 = e.getBoundingClientRect(); if (r2.right > window.innerWidth + 1 && r2.width > 0) wide.push(e.className || e.tagName); });
      // Maths that runs past the edge of its option, chip or panel (a .m span does not wrap, so it can be clipped without any page overflow).
      const clip = []; document.querySelectorAll('.ls .m, .ls .fr').forEach((e) => { const box = e.closest('.q-opt,.q-pick,.q-sortrow,.q-chip,.q-slot,.ls-fb,.figbox,.ls-screen'); if (!box) return; const a = e.getBoundingClientRect(), b = box.getBoundingClientRect(); if (a.width && a.right > b.right + 1) clip.push(e.textContent.slice(0, 32)); });
      const btn = [...document.querySelectorAll('.ls-acts .btn')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent);
      return { dash, over, wide: wide.slice(0, 5), clip: clip.slice(0, 3), btn };
    });
    if (r.dash.length) issues.push(`${tag}: dash in text: ${JSON.stringify(r.dash)}`);
    if (r.btn.length) issues.push(`${tag}: a button's words do not fit: ${JSON.stringify(r.btn)}`);
    if (r.clip.length) issues.push(`${tag}: maths runs past its box: ${JSON.stringify(r.clip)}`);
    if (r.over) issues.push(`${tag}: horizontal overflow: ${r.wide.join(' | ')}`);
  };

  const solve = (wrong) => p.evaluate(([t, l, q, wrong]) => {
    const screens = window.__screens;
    const i = +document.querySelector('.ls-count').textContent.split('/')[0] - 1;
    const sc = (Studio._now && Studio._now.sc) || screens[i]; const c = document.querySelector('.ls-ctl'); // the screen as shown: a Maths question may have new numbers
    const click = (e) => e && e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const N = Studio.num;
    if (!sc.type || sc.type === 'say') return 'say';
    if (sc.type === 'voice') { if (wrong) return 'voice(wrong: empty)'; const ta = c.querySelector('textarea'); ta.value = 'I saw the warships come and I kept my boat close to the shore, waiting.'; ta.dispatchEvent(new Event('input', { bubbles: true })); click(c.querySelector('[data-cmp]')); return 'voice'; }
    if (sc.type === 'choice') { const k = wrong ? (sc.answer + 1) % sc.options.length : sc.answer; click(c.querySelector(`.q-opt[data-i="${k}"]`)); return 'choice'; }
    if (sc.type === 'multi') { c.querySelectorAll('.q-opt[aria-pressed=true]').forEach(click); (wrong ? sc.answers.slice(0, 1) : sc.answers).forEach((k) => click(c.querySelector(`.q-opt[data-i="${k}"]`))); return 'multi'; }
    if (sc.type === 'number') { const inp = c.querySelector('input'); inp.value = String(wrong ? sc.answer + 1 : sc.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); return 'number'; }
    if (sc.type === 'fill') {
      [...c.querySelectorAll('.q-slot')].reverse().forEach(click); // empties every gap; the last click leaves the first gap current
      const used = [];
      sc.answers.forEach((a, k) => {
        let want = String(Array.isArray(a) ? a[0] : a);
        let idx = sc.bank.findIndex((v, bi) => String(v) === want && (sc.reuse || !used.includes(bi)));
        if (wrong && k === 0) idx = sc.bank.findIndex((v, bi) => String(v) !== want && !used.includes(bi));
        used.push(idx); click(c.querySelector(`.q-chip[data-i="${idx}"]`));
      });
      return 'fill';
    }
    if (sc.type === 'order') { [...c.querySelectorAll('.q-seq .q-pick')].forEach(click); const ord = sc.items.map((_, k) => k); if (wrong) ord.reverse(); ord.forEach((k) => click(c.querySelector(`.q-pool .q-pick[data-i="${k}"]`))); return 'order'; }
    if (sc.type === 'sort') { c.querySelectorAll('.q-sortrow').forEach((r, ri) => { const it = sc.items[+r.dataset.i]; const k = wrong && ri === 0 ? (it[1] + 1) % sc.bins.length : it[1]; click(r.querySelector(`[data-b="${k}"]`)); }); return 'sort'; }
    if (sc.type === 'widget') {
      const w = sc.widget;
      if (window.__solvers && window.__solvers[w.type]) return window.__solvers[w.type](c, w, wrong, click) || ('widget:' + w.type);
      if (w.type === 'sieve') {
        c.querySelectorAll('.sv-cell[aria-pressed=true]').forEach(click);
        c.querySelectorAll('.sv-cell').forEach((cell) => { const v = +cell.dataset.v; const want = w.goal === 'primes' ? N.isPrime(v) : w.goal.multiples ? v % w.goal.multiples === 0 && v > (w.goal.above || 0) : w.goal.factorsOf % v === 0; if (want || (wrong && v === 1)) click(cell); });
        return 'sieve';
      }
      if (w.type === 'ftree') { if (wrong) return 'ftree(skip wrong)'; let guard = 40; while (guard--) { const btn = [...c.querySelectorAll('.ft-div [data-d]')]; if (!btn.length) break; const pick = +c.querySelector('.ft-node.sel text').textContent; const d = btn.find((x) => pick % +x.dataset.d === 0); if (guard % 2 && btn.find((x) => pick % +x.dataset.d !== 0)) click(btn.find((x) => pick % +x.dataset.d !== 0)); click(d); } return 'ftree'; }
      if (w.type === 'pairs') { if (wrong) return 'pairs(wrong: unpaired)'; let guard = 20; while (guard--) { const ls = [...c.querySelectorAll('.pr-zone.l .pr-chip')], rs = [...c.querySelectorAll('.pr-zone.r .pr-chip')]; const x = ls.find((a) => rs.some((r) => r.textContent === a.textContent)); if (!x) break; click(x); click([...c.querySelectorAll('.pr-zone.r .pr-chip')].find((r) => r.textContent === x.textContent)); } return 'pairs'; }
      if (w.type === 'hops') { const l2 = (w.a * w.b) / N.gcd(w.a, w.b); click(c.querySelector(`[data-v="${wrong ? w.a : l2}"]`)); return 'hops'; }
      if (w.type === 'roots') { if (wrong) return 'roots(wrong: ungrouped)'; let guard = 30; while (guard--) { const chips = [...c.querySelectorAll('.rt-row.free .pr-chip[data-id]')]; const by = {}; chips.forEach((x) => { (by[x.textContent] = by[x.textContent] || []).push(x); }); const g = Object.values(by).find((a) => a.length >= (w.k || 2)); if (!g) break; for (let z = 0; z < (w.k || 2); z++) click([...c.querySelectorAll('.rt-row.free .pr-chip[data-id]')].filter((x) => x.textContent === g[0].textContent && !x.classList.contains('sel'))[0]); } return 'roots'; }
      if (wrong) return 'widget:' + w.type + ' (wrong: untouched)';
      // no pointer level solver: put the widget into its shown answer, which check() must then accept
      if (Studio._now && Studio._now.ctl && Studio._now.ctl.reveal) { Studio._now.ctl.reveal(); Studio._now.changed(); return 'widget:' + w.type + ' (via reveal)'; }
      return 'widget:' + w.type + ' (no solver)';
    }
    return sc.type;
  }, [topic, lesson, isQuiz, wrong]);

  for (let i = 0; i < n; i++) {
    await p.waitForFunction((k) => document.querySelector('.ls-count') && document.querySelector('.ls-count').textContent.startsWith(String(k + 1) + ' '), i, { timeout: 5000 });
    await p.waitForTimeout(120);
    await scan(`screen ${i + 1}`);
    if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${lesson}-${String(i + 1).padStart(2, '0')}a.png`) });
    const main = () => p.$('.ls-acts .btn.main');
    let label = await (await main()).textContent();
    if (label === 'Continue' || label === 'Finish') { await (await main()).click(); continue; }
    const tryWrong = what === 'l' && WRONG && i % WRONG === 1;
    if (tryWrong) {
      const kind = await solve(true);
      const dis = await (await main()).isDisabled();
      if (!dis) {
        await (await main()).click(); await p.waitForTimeout(80);
        const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText).catch(() => '');
        if (!/Not yet|Correct|guess/.test(fb)) issues.push(`screen ${i + 1} (${kind}): no feedback after a wrong answer: "${fb}"`);
        await scan(`screen ${i + 1} wrong`);
        if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${lesson}-${String(i + 1).padStart(2, '0')}b-wrong.png`) });
        label = await (await main()).textContent();
        if (label === 'Try again') await (await main()).click();
        if (label === 'Continue') { await (await main()).click(); continue; }
      }
    }
    const kind = await solve(false);
    await p.waitForTimeout(60);
    if (await (await main()).isDisabled()) { issues.push(`screen ${i + 1} (${kind}): Check still disabled after solving`); if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${lesson}-${String(i + 1).padStart(2, '0')}-STUCK.png`) }); break; }
    await (await main()).click(); await p.waitForTimeout(100);
    let fb = await p.$eval('.ls-fbwrap', (e) => e.innerText).catch(() => '');
    if (!/Correct|Not marked|Noted|good guess/.test(fb)) {
      issues.push(`screen ${i + 1} (${kind}): solver answer not accepted: "${fb.slice(0, 80)}"`);
      // use the reveal path so the walk can go on
      for (let z = 0; z < 4; z++) { const sm = await p.$('.ls-acts .btn.quiet'); if (sm) { await sm.click(); break; } const m = await main(); if ((await m.textContent()) === 'Try again') { await m.click(); await p.waitForTimeout(40); const m2 = await main(); if (!(await m2.isDisabled())) await m2.click(); } }
    }
    await scan(`screen ${i + 1} answered`);
    if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${lesson}-${String(i + 1).padStart(2, '0')}c.png`) });
    await (await main()).click();
  }
  await p.waitForTimeout(700);
  await scan('end');
  if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${lesson}-end.png`), fullPage: false });
  const endText = await p.$eval('.ls-screen', (e) => e.innerText.slice(0, 160)).catch(() => 'NO END SCREEN');
  console.log(JSON.stringify({ topic, lesson, screens: n, end: endText.replace(/\n+/g, ' / '), issues, errs }, null, 1));
  await b.close();
})().catch((e) => { console.error('WALK FAILED', e.message); process.exit(1); });
