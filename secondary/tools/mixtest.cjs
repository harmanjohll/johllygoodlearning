// The daily mix: seed finished lessons, check the home card, play a round (two answered wrong),
// check the schedule it writes, the interleaving, the quiet line after, and that a topic quiz counts as a review.
// usage: node mixtest.cjs [width] [--dark]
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
    const r = await p.evaluate(() => {
      const txt = document.body.innerText;
      const dash = [...txt.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0].replace(/\n/g, ' ')).slice(0, 4);
      const over = document.documentElement.scrollWidth > window.innerWidth + 1;
      return { dash, over };
    });
    if (r.dash.length) issues.push(`${tag}: dash ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${tag}: horizontal overflow`);
  };

  // Seed: every Light lesson done three days ago, the first two Number lessons two days ago, the first Particles lesson today.
  await p.goto(URL + '#/');
  await p.evaluate(() => {
    const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
    const lessons = {};
    Studio.TOPICS['p-light'].lessons.forEach((l) => { lessons[`p-light/${l.id}`] = { done: ago(3), first: 5, questions: 6, tries: 7 }; });
    Studio.TOPICS['m-num'].lessons.slice(0, 2).forEach((l) => { lessons[`m-num/${l.id}`] = { done: ago(2), first: 5, questions: 6, tries: 7 }; });
    lessons[`c-part/${Studio.TOPICS['c-part'].lessons[0].id}`] = { done: new Date().toISOString(), first: 5, questions: 6, tries: 7 };
    localStorage.setItem('jgl.sec', JSON.stringify({ lessons }));
  });
  await p.reload(); await p.waitForSelector('.hm-hello');
  const home1 = await p.evaluate(() => {
    const c = document.querySelector('.hm-mix');
    const order = [...document.querySelectorAll('.page > *')].map((e) => e.className.split(' ').find((k) => k.startsWith('hm-')) || e.tagName);
    return c ? { dots: c.querySelectorAll('.mx-dots i').length, text: c.innerText.replace(/\n+/g, ' | '), hello: document.querySelector('.hm-hello p').textContent, order } : null;
  });
  if (!home1) issues.push('home: no mix card'); else { ok.push(`home card: ${home1.dots} dots; ${home1.text}`); ok.push(`hello: ${home1.hello}`); ok.push(`order: ${home1.order.join(' ')}`); if (home1.dots !== 7) issues.push('home: expected 6 questions and one to write'); if (/Chemistry/.test(home1.text)) issues.push('home: a lesson done today joined the mix'); }
  await scan('home'); await p.screenshot({ path: path.join(out, `mix-home-${sfx}.png`) });

  // Play the round, answering the 2nd and 5th wrong.
  await p.click('.hm-mix');
  await p.waitForSelector('.ls-screen');
  const plan = await p.evaluate(() => Studio.review.pick().map((e) => ({ t: e.T.id, l: e.q.lesson, type: e.q.type })));
  ok.push('round: ' + plan.map((x) => `${x.t}/${x.l}(${x.type})`).join(', '));
  for (let k = 1; k < plan.length; k++) if (plan[k].t === plan[k - 1].t && new Set(plan.map((x) => x.t)).size > 1) { const n = {}; plan.forEach((x) => { n[x.t] = (n[x.t] || 0) + 1; }); if (Math.max(...Object.values(n)) <= Math.ceil(plan.length / 2)) issues.push(`interleave: ${k - 1} and ${k} share a topic`); }
  const seen = [];
  for (let k = 0; k < plan.length; k++) {
    const wrong = k === 1 || k === 4;
    const info = await p.evaluate((wrong) => {
      const now = Studio._now, sc = now.sc, c = document.querySelector('.ls-ctl');
      const click = (e) => e && e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const title = document.querySelector('.ls-title') ? document.querySelector('.ls-title').textContent : '';
      const cls = document.querySelector('.ls').className;
      if (sc.type === 'choice') click(c.querySelector(`.q-opt[data-i="${wrong ? (sc.answer + 1) % sc.options.length : sc.answer}"]`));
      else if (sc.type === 'number') { const inp = c.querySelector('input'); inp.value = String(wrong ? sc.answer + 7 : sc.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); }
      else if (wrong) { if (now.ctl.reveal) now.ctl.reveal(); }
      else if (now.ctl.reveal) { now.ctl.reveal(); now.changed(); }
      return { title, cls, type: sc.type };
    }, wrong);
    seen.push(info);
    await p.waitForTimeout(80);
    const can = await p.evaluate(() => { const b = document.querySelector('.ls-acts .btn.main'); return b && !b.disabled ? b.textContent : null; });
    if (can !== 'Check') { issues.push(`screen ${k + 1} (${info.type}): Check not ready (${can})`); }
    await p.click('.ls-acts .btn.main');
    await p.waitForTimeout(80);
    if (k === 0) { await scan('mix screen'); await p.screenshot({ path: path.join(out, `mix-q1-${sfx}.png`) }); }
    await p.click('.ls-acts .btn.main');
    await p.waitForTimeout(80);
  }
  // Light is fully done, so one written question closes the round: write, compare, tick all but one point, mark.
  const wr = await p.evaluate(() => { const now = Studio._now; return now && now.sc && now.sc.type === 'mixwrite' ? { title: document.querySelector('.ls-title').textContent, n: now.sc.points.length } : null; });
  if (!wr) issues.push('no written question at the end of the round');
  else {
    ok.push(`written: ${wr.title}, ${wr.n} points`);
    const before = await p.evaluate(() => { const b = document.querySelector('.ls-acts .btn.main'); return b.disabled; });
    if (!before) issues.push('written: Check ready before comparing');
    await p.fill('.mw textarea', 'The particles move about at random and spread out from where there are more of them.');
    await p.click('[data-cmp]');
    const ro = await p.evaluate(() => document.querySelector('.mw textarea').readOnly);
    if (!ro) issues.push('written: answer still editable after comparing');
    const pts = await p.$$('.mw-pt');
    const need = wr.n - (wr.n >= 4 ? 1 : 0);
    for (let k = 0; k < need; k++) await pts[k].click();
    await p.click('[data-model]');
    await scan('written'); await p.screenshot({ path: path.join(out, `mix-write-${sfx}.png`), fullPage: true });
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(80);
    const fb = await p.evaluate(() => document.querySelector('.ls-fb').innerText.replace(/\n+/g, ' | '));
    ok.push('written feedback: ' + fb);
    if (!new RegExp(`${need} of ${wr.n} points`).test(fb) || !/counts as recalled/.test(fb)) issues.push('written: feedback ' + fb);
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(80);
  }
  ok.push('titles: ' + seen.map((s) => `${s.title} [${s.cls.replace('ls ', '')}]`).join('; '));
  seen.forEach((s, k) => { const t = plan[k].t; const subj = { 'p-light': 's-physics', 'm-num': 's-maths', 'c-part': 's-chemistry', 'b-cell': 's-biology' }[t]; if (!s.cls.includes(subj)) issues.push(`screen ${k + 1}: colour ${s.cls}, wanted ${subj}`); if ((s.cls.match(/s-/g) || []).length !== 1) issues.push(`screen ${k + 1}: two subject classes`); });
  await p.waitForSelector('.ls-end');
  const end = await p.evaluate(() => ({ h: document.querySelector('.ls-end h1').textContent, list: [...document.querySelectorAll('.mx-list li')].map((li) => li.innerText.replace(/\n+/g, ' | ')), acts: [...document.querySelectorAll('.ls-acts .btn')].map((x) => x.textContent) }));
  ok.push(`end: ${end.h}; ${end.list.join(' ;; ')}; buttons ${end.acts.join(', ')}`);
  if (end.h !== '4 of 6') issues.push('end: expected 4 of 6, got ' + end.h);
  if (end.list.length !== 7) issues.push('end: expected 7 rows with the written one');
  await scan('end'); await p.screenshot({ path: path.join(out, `mix-end-${sfx}.png`), fullPage: true });

  // The schedule written.
  const sched = await p.evaluate(() => { const r = JSON.parse(localStorage.getItem('jgl.sec')).review; return r; });
  const wrec = Object.entries(sched).filter(([k]) => k.startsWith('write:'));
  if (wrec.length !== 1 || !wrec[0][1].ok || wrec[0][1].gap !== 7) issues.push('written schedule: ' + JSON.stringify(wrec));
  if (sched.wrote !== (await p.evaluate(() => Studio.progress.today()))) issues.push('written: wrote day not set');
  const recs = Object.entries(sched).filter(([k]) => k !== 'last' && k !== 'wrote' && !k.startsWith('write:'));
  const today = await p.evaluate(() => Studio.progress.today());
  const addD = (n) => { const d = new Date(`${today}T12:00:00`); d.setDate(d.getDate() + n); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  const miss = recs.filter(([, v]) => !v.ok), hit = recs.filter(([, v]) => v.ok);
  if (miss.length !== 2 || miss.some(([, v]) => v.s !== 0 || v.due !== addD(1))) issues.push('schedule: missed ones should be step 0, due tomorrow: ' + JSON.stringify(miss));
  if (hit.length !== 4 || hit.some(([, v]) => v.s !== 1 || v.due !== addD(2))) issues.push('schedule: right ones should be step 1, due in 2 days: ' + JSON.stringify(hit));
  ok.push(`schedule: ${recs.length} records, last ${JSON.stringify(sched.last)}`);

  // Back home: another round is due (there were more than six), so the card says so.
  await p.click('.ls-acts .btn.main'); await p.waitForSelector('.hm-hello');
  const home2 = await p.evaluate(() => { const c = document.querySelector('.hm-mix'); return c ? c.querySelector('.k').textContent : (document.querySelector('.hm-line') || {}).textContent || 'none'; });
  ok.push('home after: ' + home2);

  // Drain the rest: every remaining due question answered right through the API, then the quiet line shows.
  const left = await p.evaluate(() => { let n = 0; for (let g = 0; g < 20; g++) { const r = Studio.review.pick(); if (!r.length) break; r.forEach((e) => Studio.review.step(e, true)); n += r.length; } return n; });
  await p.reload(); await p.waitForSelector('.hm-hello');
  const home3 = await p.evaluate(() => ({ card: !!document.querySelector('.hm-mix'), line: (document.querySelector('.hm-line') || {}).textContent || '' }));
  ok.push(`drained ${left} more; home: ${home3.card ? 'card' : 'no card'}; line: ${home3.line}`);
  if (home3.card) issues.push('home: card still shown with nothing due (one written question a day at most)');
  if (!/tomorrow/i.test(home3.line)) issues.push('home: quiet line should mention tomorrow: ' + home3.line);
  await scan('home quiet'); await p.screenshot({ path: path.join(out, `mix-quiet-${sfx}.png`) });

  // A topic quiz counts as a review, but not twice in one day.
  const q = await p.evaluate(() => {
    const before = JSON.stringify(JSON.parse(localStorage.getItem('jgl.sec')).review);
    Studio.review.fromQuiz('p-light', { missed: [0] });
    const after = JSON.parse(localStorage.getItem('jgl.sec')).review;
    return { same: before === JSON.stringify(after) };
  });
  if (!q.same) issues.push('fromQuiz changed questions already reviewed today');
  // Tomorrow: move every due date back two days and the misses return first.
  const t2 = await p.evaluate(() => {
    const all = JSON.parse(localStorage.getItem('jgl.sec'));
    Object.entries(all.review).forEach(([k, v]) => { if (k !== 'last' && k !== 'wrote') { const d = new Date(`${v.due}T12:00:00`); d.setDate(d.getDate() - 1); v.due = Studio.progress.iso(d); v.last = '2000-01-01'; } });
    localStorage.setItem('jgl.sec', JSON.stringify(all));
    const r = Studio.review.pick();
    return r.map((e) => `${e.T.id}:${e.rec ? e.rec.s : 'new'}`);
  });
  ok.push('a day later: ' + t2.join(', '));
  if (!t2.length || !t2.some((x) => x.endsWith(':0'))) issues.push('a day later: the missed questions should be due');

  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
