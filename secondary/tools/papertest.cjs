// Questions in parts (app/paper.js). Each one is checked, worked out again from its own table or graph, sat with every
// answer right (full marks), sat with every known slip (the marks it should earn, and the mistake named), left halfway and
// taken up again, and read for dashes, overflow and buttons that do not fit.
// usage: node papertest.cjs [width] [--shots=DIR] [--only=topic]
const { chromium } = require('playwright');
const APP = 'http://localhost:8780/secondary/index.html';
const W = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 390);
const [PN, PM] = (process.env.PART || '1/1').split('/').map(Number); // PART=1/3: one question in three, to run them side by side
const arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').slice(k.length + 3);
const shots = arg('shots'), only = arg('only');
let bad = 0, n = 0; const ok = (c, m, more) => { n++; if (!c) { bad++; console.log('FAIL ' + m + (more ? ': ' + String(more).slice(0, 300) : '')); } };
const num = (s) => Number(String(s).replace('−', '-'));
const near = (a, b) => Math.abs(a - b) < 1e-6;
/** A second way to each answer, from the figure's own data: rows as numbers, lines as points. */
const at = (l, x) => { const p = l.pts, k = p.findIndex((q, i) => i && x <= q[0]); const a = p[k - 1], b = p[k]; return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]); };
/** The angle at b, from the corners the figure is drawn with, to the nearest degree. */
const corner = (f, a, b, c) => { const d = (p) => Math.atan2(f.pts[p][1] - f.pts[b][1], f.pts[p][0] - f.pts[b][0]), v = Math.abs(d(a) - d(c)) * 180 / Math.PI; return Math.round(v > 180 ? 360 - v : v); };
const shoe = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const SOLVE = {
  'm-num/mountain': [(r) => r.map((x) => x[0]).slice(1).indexOf(r.reduce((a, b) => (b[2] < a[2] ? b : a))[0]), (r) => r[1][1] - r[1][2], (r) => r.reduce((a, x) => a + x[2], 0) / 5],
  'm-rat/stall': [(r) => { const g = (a, b) => (b ? g(b, a % b) : a), h = r.map((x) => x[1]).reduce(g); return r.map((x) => String(x[1] / h)); }, (r) => ((r[2][1] - r[2][2]) / r[2][1]) * 100, () => 1.8 / 1.2],
  'm-geo/panel': [(r, l, f) => corner(f, 'A', 'D', 'B'), (r, l, f) => corner(f, 'B', 'D', 'C'), (r, l, f) => corner(f, 'D', 'B', 'C')],
  'm-mens/trough': [(r, l, f) => Math.max(...f.parts[0].poly.map((p) => p[1])), (r, l, f) => shoe(f.parts[0].poly), (r, l, f) => shoe(f.parts[0].poly.map((p) => p.map((x) => x / 100))) * (f.parts[0].len / 100),
    (r, l, f) => { const { poly, len } = f.parts[0]; return poly.reduce((a, p, i) => { const q = poly[(i + 1) % poly.length], top = p[1] === 36 && q[1] === 36; return a + (top ? 0 : Math.hypot(p[0] - q[0], p[1] - q[1]) * len); }, 2 * shoe(poly)); }],
  'm-mens/cake': [(r, l, f) => f.parts[0].round, (r, l, f) => f.parts.reduce((a, p) => a + (22 / 7) * p.round ** 2 * p.len, 0), (r, l, f) => f.parts.reduce((a, p) => a + (22 / 7) * 2 * p.round * p.len, (22 / 7) * f.parts[0].round ** 2), (r, l, f) => f.parts.reduce((a, p) => a + 2 * p.round * p.len, 0)],
  'm-data/camp': [(r, l, f) => 100 - ([0, 2, 3].reduce((a, i) => a + f.vals[i], 0) / 120) * 100, (r, l, f) => (120 * parseFloat(f.tags[0])) / 360, (r, l, f) => { const left = 360 - parseFloat(f.tags[0]) - parseFloat(f.tags[1]); return f.vals[2] === 2 * f.vals[3] ? left - (left * 2) / 3 : NaN; }],
  'm-data/drive': [(r, l, f) => f.vals[1], (r, l, f) => (f.vals[2] - f.from) / (f.vals[0] - f.from), (r, l, f) => (f.vals[2] * 100) / f.vals[0] - 100],
  'm-alg/tables': [() => 4 * 4 + 2, () => ['4', '2'], () => (70 - 2) / 4],
  'm-func/charging': [(_, l) => l[0].pts[0][1], (_, l) => (at(l[0], 30) - at(l[0], 10)) / 20, (_, l) => { for (let x = 1; x < 40; x++) if (near(at(l[0], x), at(l[1], x))) return x; return NaN; }, (_, l) => [String(at(l[1], 1) - at(l[1], 0)), String(at(l[1], 0))]],
  'm-speed/drive': [(_, l) => (l[0].pts[2][0] - l[0].pts[1][0]) * 60, (_, l) => at(l[0], 2.5) - at(l[0], 1.5), (_, l) => l[0].pts[3][1] / l[0].pts[3][0], () => (15 * 3600) / 1000],
  'p-light/glass': [(r) => r[2][0] - r[2][1]],
  'p-meas/samples': [(r) => r[1][3] - r[1][2], (r) => r[0][1] / (r[0][3] - r[0][2]), null, null, (r) => (r.every((x) => x[1] / (x[3] - x[2]) < 13.6) ? 0 : -1)],
  'p-dyn/worlds': [(_, l) => 37 / (l[1].pts[1][1] / l[1].pts[1][0]), (_, l) => at(l[2], 10), null, () => 37 / 5],
  'p-tp/cups': [(_, l) => at(l[1], 40), (_, l) => at(l[0], 0) - at(l[0], 20)],
  'c-exp/three': [(r) => r[0][1] - r[1][1], (r) => (r[2][1] / r[0][1]) * 100],
  'c-part/four': [(r) => r.findIndex((x) => x[1] > 25), (r) => r[2][2] - r[2][1]],
  'c-chg/nails': [(r) => r.findIndex((x) => x[1] === r[0][1] && x[2] === 'no') - 1, (r) => ((r[0][3] - 8) / 8) * 100],
  'b-cell/count': [(r) => r[1][1] - r[2][1]],
  'b-nuth/sugar': [(_, l) => Math.max(...l[0].pts.map((x) => x[1])), (_, l) => at(l[1], 120) - at(l[0], 120)],
  'b-trs/muscle': [(r) => r[0][1] - r[0][2], (r) => (r[0][1] - r[0][3]) * (3000 / 100)],
  'b-repro/lining': [(_, l) => l[0].pts.reduce((a, b) => (b[1] < a[1] ? b : a))[0], (_, l) => at(l[0], 14) - at(l[0], 5)],
  'b-eco/reef': [null, (r) => Math.max(...r.map((x) => x[1])) - r[0][1]],
  'g-water/person': [(r) => (near(r[4][1] / r[3][1], 1 / 3) ? 0 : -1), (r) => (r[1][1] - r[2][1]) * 4 * 30],
  'g-forest/cities': [(r, l, f) => f.data.R.filter((x) => x < 50).length, (r, l, f) => { const t = (a) => a.reduce((x, y) => x + y, 0); return Math.round((t(f.data.R.slice(0, 3)) / t(f.data.R)) * 100); }],
  'g-forest/amazon': [(r) => { const v = r.map((x) => +x[1].replace(',', '')), up = v.map((x, i) => (i && x > v[i - 1] ? i : 0)).filter(Boolean); return up.length === 1 && r[up[0]][0] === 2022 ? 0 : -1; }, (r) => Math.round(+r[4][1].replace(',', '') / 744)],
  'p-elec/bill': [(r) => r.map((x) => x[1]).indexOf(Math.max(...r.map((x) => x[1]))), (r) => (r[2][1] / 1000) * r[2][2], (r) => (r[2][1] / 1000) * r[2][2] * 30 * 0.3],
};
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 1100 }, deviceScaleFactor: shots ? 2 : 1 });
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(APP); await p.waitForSelector('.hm-hello');
  const all = await p.evaluate((o) => Object.values(Studio.TOPICS).flatMap((T) => (T.paper || []).map((q) => ({ t: T.id, q: JSON.parse(JSON.stringify(q)), lessons: T.lessons.map((L) => L.id) }))).filter((e) => !o || e.t === o), only).then((a) => a.filter((_, i) => i % PM === PN - 1));
  const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(140); };
  const store = () => p.evaluate(() => JSON.parse(localStorage.getItem('jgl.sec') || '{}').paper || {});
  const scan = async (tag) => {
    const r = await p.evaluate(() => {
      const over = document.documentElement.scrollWidth > innerWidth + 1, dash = (document.querySelector('.ls') || document.body).innerText.match(/.{0,16}[-–—‐‑].{0,16}/);
      const btn = [...document.querySelectorAll('.ls-acts .btn')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent);
      const clip = [...document.querySelectorAll('.ls .m, .dt td, .dt th')].filter((e) => { const x = e.closest('.q-opt,.q-chip,.ls-fb,.dt-w,.ls-screen'); if (!x) return false; const a = e.getBoundingClientRect(), c = x.getBoundingClientRect(); return a.width && a.right > c.right + 1; }).map((e) => e.textContent);
      const svg = [...document.querySelectorAll('.ls-fig svg')].flatMap((s) => { const B = s.getBoundingClientRect(); const T = [...s.querySelectorAll('text')].map((e) => [e.textContent, e.getBoundingClientRect()]); const out = T.filter(([, r2]) => r2.left < B.left - 1 || r2.right > B.right + 1 || r2.top < B.top - 1 || r2.bottom > B.bottom + 1).map(([x]) => `${x} leaves the figure`); T.forEach(([x, a], i) => T.slice(i + 1).forEach(([y, c]) => { if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 3 && c.top < a.bottom - 3) out.push(`${x} meets ${y}`); })); return out; });
      return { over, dash: dash && dash[0], btn, clip, svg };
    });
    ok(!r.over, `${tag}: no sideways scroll`); ok(!r.dash, `${tag}: no dash`, r.dash); ok(!r.btn.length, `${tag}: buttons fit`, r.btn); ok(!r.clip.length, `${tag}: nothing clipped`, r.clip); ok(!r.svg.length, `${tag}: words in the figure are clear`, r.svg.join(', '));
  };
  /** Answer the part on the screen: right, or with the number v. Written parts tick `ticks` points. */
  const answer = async (v, ticks) => {
    await p.evaluate(([v, ticks]) => {
      const sc = Studio._now.sc, c = document.querySelector('.ls-ctl'), fire = (e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (sc.type === 'choice') fire(c.querySelector(`.q-opt[data-i="${v == null ? sc.answer : v}"]`));
      else if (sc.type === 'number') { const i = c.querySelector('input'); i.value = String(v == null ? sc.answer : v); i.dispatchEvent(new Event('input', { bubbles: true })); }
      else if (sc.type === 'fill') sc.answers.forEach((a) => fire(c.querySelector(`.q-chip[data-i="${sc.bank.indexOf(a)}"]`)));
      else if (sc.type === 'mixwrite') { const t = c.querySelector('textarea'); t.value = 'An answer in full sentences, long enough to compare.'; t.dispatchEvent(new Event('input', { bubbles: true })); fire(c.querySelector('[data-cmp]')); [...c.querySelectorAll('.mw-pt')].slice(0, ticks == null ? 99 : ticks).forEach(fire); }
    }, [v, ticks]);
    await p.click('.ls-acts .btn.main'); await p.waitForTimeout(40);
    return p.$eval('.ls-fbwrap', (e) => e.innerText.replace(/\s+/g, ' '));
  };
  const next = async () => { await p.click('.ls-acts .btn.main'); await p.waitForTimeout(70); };

  for (const { t, q, lessons } of all) {
    const id = `${t}/${q.id}`, total = q.parts.reduce((a, x) => a + x.marks, 0);
    ok(q.uses.length && q.uses.every((l) => lessons.includes(l)), `${id}: its lessons exist`); ok(q.parts.length >= 3 && q.parts.length <= 6, `${id}: three to six parts`);
    ok(q.parts.some((x) => x.type === 'write') && q.parts.some((x) => x.kind === 'read' || x.kind === 'work') && new Set(q.parts.map((x) => x.kind)).size >= 2, `${id}: uses the data and is written about`);
    const fig = q.fig && q.fig.type === 'sheet' ? q.fig.of.find((f) => f.type) : q.fig, rows = fig && fig.rows && fig.rows.map((r) => r.map((v) => (Number.isNaN(num(v)) ? v : num(v))));
    q.parts.forEach((x, k) => {
      const tag = `${id} part ${k + 1}`;
      ok(['read', 'work', 'explain', 'judge'].includes(x.kind) && lessons.includes(x.lesson), `${tag}: kind and lesson`);
      if (x.type === 'write') ok(x.points.length === x.marks && x.model, `${tag}: one point for each mark, and a model`);
      if (x.answer < 0 && x.type === 'number') ok(x.negative, `${tag}: a minus sign can be typed`);
      const f = (SOLVE[id] || [])[k];
      if (f) { const r = f(rows, fig && fig.lines, fig); ok(Array.isArray(r) ? JSON.stringify(r) === JSON.stringify(x.answers) : near(r, x.answer), `${tag}: the same answer a second way`, `${JSON.stringify(r)} against ${JSON.stringify(x.answers || x.answer)}`); }
      else ok(x.type === 'write' || x.type === 'choice', `${tag}: no second way to work it out`);
    });
    if (process.env.V) console.log(id);
    // Every answer right.
    await go(`#/t/${t}/quiz`); ok(/A question in parts|Questions in parts/.test(await p.$eval('#view', (e) => e.innerText)), `${id}: listed on the Quiz tab`);
    await go(`#/paper/${id}`); await scan(`${id} opening`); if (shots) await p.screenshot({ path: `${shots}/${t}-${q.id}-0-${W}.png` });
    await next();
    for (let k = 0; k < q.parts.length; k++) {
      await scan(`${id} part ${k + 1}`); const fb = await answer(); await scan(`${id} part ${k + 1} marked`); if (shots) await p.screenshot({ path: `${shots}/${t}-${q.id}-${k + 1}-${W}.png` });
      ok(q.parts[k].type === 'write' ? /of \d marks?\. Every marking point is there/.test(fb) : /^Correct/.test(fb), `${id} part ${k + 1}: full marks`, fb); await next();
    }
    await scan(`${id} result`); if (shots) await p.screenshot({ path: `${shots}/${t}-${q.id}-end-${W}.png` });
    let rec = (await store())[`${t}:${q.id}`]; ok(rec && rec.got === total && rec.best === total && rec.n === 1, `${id}: full marks kept`, JSON.stringify(rec));
    ok(!(await store())[`draft:${t}:${q.id}`], `${id}: no draft left`);
    // Slips: the marks each earns, with the mistake named; nothing ticked in a written part.
    const most = Math.max(1, ...q.parts.map((x) => (x.slips || []).length));
    for (let s = 0; s < most; s++) {
      await go('#/'); await go(`#/paper/${id}`); await next(); let want = 0;
      for (let k = 0; k < q.parts.length; k++) {
        const x = q.parts[k], sl = (x.slips || [])[s];
        const fb = await answer(sl ? sl.v : x.type === 'number' ? 12345 : x.type === 'choice' ? (x.answer + 1) % x.options.length : null, 0);
        if (sl) { want += sl.marks || 0; ok(!/^Correct/.test(fb) && (sl.marks ? /for the method/.test(fb) : /^Not this time\./.test(fb)), `${id} part ${k + 1}: slip ${sl.v} earns ${sl.marks || 0}`, fb); const say = await p.evaluate((h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').slice(0, 30); }, sl.say); ok(fb.includes(say), `${id} part ${k + 1}: names the slip`, fb); }
        else if (x.type === 'fill') want += x.marks;
        else if (x.type === 'write') ok(/^0 of/.test(fb) && /full answer/.test(fb), `${id} part ${k + 1}: nothing ticked, the full answer is shown`, fb);
        if (s === 0) await scan(`${id} part ${k + 1} missed`); await next();
      }
      rec = (await store())[`${t}:${q.id}`]; ok(rec.got === want && rec.best === total && rec.n === s + 2, `${id}: slips earn ${want}, best stays ${total}`, JSON.stringify(rec)); if (s === 0) await scan(`${id} result with misses`);
    }
    // Left after one part, and taken up again at the next.
    await go('#/'); await go(`#/paper/${id}`); await next(); await answer(); await p.click('.ls-x'); await p.waitForTimeout(150);
    ok(/Continue/.test(await p.$eval('.pp-panel', (e) => e.innerText)), `${id}: half done, it can be continued`);
    await go(`#/paper/${id}`); ok(/Part \(b\)/.test(await p.$eval('.ls-title', (e) => e.textContent)), `${id}: it opens at the next part`);
    for (let k = 1; k < q.parts.length; k++) { await answer(); await next(); } rec = (await store())[`${t}:${q.id}`]; ok(rec.got === total, `${id}: marks from before are kept`, JSON.stringify(rec));
  }
  // Offered on the home page once every lesson it needs is done, and again after the lesson that completes them.
  if (!only && PN === 1) {
    await p.evaluate(() => { const L = {}, T = Studio.TOPICS['p-tp']; T.lessons.forEach((x) => { L['p-tp/' + x.id] = { done: '2026-01-05T08:00:00.000Z', first: 5, questions: 5 }; }); localStorage.setItem('jgl.sec', JSON.stringify({ lessons: L })); }); await p.goto(APP + '#/'); await p.reload(); await p.waitForSelector('.hm-hello');
    ok(await p.evaluate(() => Studio.paper.waiting().map((w) => w.tid).join()) === 'p-tp' && /A question in parts/.test(await p.evaluate(() => Studio.paper.card())), 'home: the one he is ready for');
    ok(/Two cups of tea/.test(await p.evaluate(() => Studio.paper.opened('p-tp', 'keep'))) && (await p.evaluate(() => Studio.paper.opened('p-tp', 'expand'))) === '', 'after a lesson: offered only by a lesson it uses');
    await go('#/paper/p-tp/nothing'); ok(/#\/t\/p-tp\/quiz/.test(await p.evaluate(() => location.hash)), 'an unknown question goes to the Quiz tab');
  }
  if (errs.length) { bad++; console.log('ERRORS ' + errs.slice(0, 4).join(' | ')); }
  console.log(`${all.length} questions in parts; ${n - bad} of ${n} checks passed at ${W} px`); await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('PAPERTEST FAILED', e.message); process.exit(1); });
