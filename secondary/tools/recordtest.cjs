// What has stuck (app/record.js): an empty record, then a seeded term of work. Every count on the page is worked out a
// second way from storage; a lesson logs its minutes by subject; a copy is saved, brought back on a new device, and put
// together with newer work without losing any; wrong files are refused; a copy with markup in every string runs nothing.
// usage: node recordtest.cjs [360|390|820] [--dark] [--shots=DIR]
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const W = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 390), DARK = process.argv.includes('--dark');
const SHOTS = (process.argv.find((a) => a.startsWith('--shots=')) || '').slice(8);
const URL = 'http://localhost:8780/secondary/index.html';
let pass = 0; const bad = [];
const ok = (c, m) => { if (c) pass++; else bad.push(m); };

// A term of work, made in the page so that the questions' keys are the real ones.
const seed = () => {
  const S = Studio, P = S.progress, iso = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return P.iso(d); }, at = (n) => new Date(Date.now() - n * 864e5).toISOString();
  const all = { me: { name: 'Alexey', last: 'm-rat' }, lessons: {}, review: {}, effort: { days: {}, subj: {} }, paper: {}, record: { weeks: {} }, notebook: { list: [{ t: 'p-light', i: 'shadow', text: 'Does a bigger lamp blur the edge?', at: at(9) }] } };
  const take = { 'm-rat': 3, 'p-light': 99, 'c-part': 2, 'b-cell': 99, 'h-temasek': 2, 'g-water': 1 };
  Object.keys(take).forEach((tid) => S.TOPICS[tid].lessons.slice(0, take[tid]).forEach((l, i) => { all.lessons[`${tid}/${l.id}`] = { done: at(30 - i), first: 5, questions: 6, tries: 7 }; }));
  localStorage.setItem('jgl.sec', JSON.stringify(all));
  const want = { held: 0, set: 0, slip: 0, none: 0 }, topics = {};
  S.review.pool().filter((e) => !e.bridge).forEach((e, i) => {
    const k = ['held', 'set', 'held', 'slip', 'none', 'set', 'held'][i % 7]; want[k]++;
    const t = topics[e.T.id] || (topics[e.T.id] = { held: 0, size: 0, slip: 0 }); t.size++; if (k === 'held') t.held++; if (k === 'slip') t.slip++;
    if (k === 'none') return;
    all.review[e.key] = k === 'held' ? { s: 3 + (i % 3), gap: 8, due: iso(-3), seen: 4, ok: true, last: iso(5), miss: 0 } : k === 'slip' ? { s: 0, gap: 1, due: iso(0), seen: 5, ok: false, last: iso(1), miss: 3 } : { s: 1, gap: 2, due: iso(-1), seen: 1, ok: true, last: iso(1), miss: 0 };
  });
  want.none += S.review.pool().filter((e) => e.bridge).length;
  [0, 1, 3, 4, 7, 8, 10, 15, 16].forEach((n, i) => { all.effort.days[iso(n)] = [12.4, 31, 8, 22.2, 41, 5, 0.4, 18, 26][i]; });
  [0, 1, 3].forEach((n) => { all.effort.subj[iso(n)] = { maths: 20, biology: 1.5, history: 9 }; });
  const mon = (n) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * n); return P.iso(d); };
  all.record.weeks = { [mon(4)]: { held: 4, met: 10 }, [mon(3)]: { held: 11, met: 22 }, [mon(1)]: { held: 24, met: 40 } };
  all.paper = {};
  ['p-light', 'c-part', 'b-cell'].forEach((tid) => S.TOPICS[tid].paper.forEach((q) => { all.paper[`${tid}:${q.id}`] = { at: at(2), got: 0, of: 0, parts: q.parts.map((p) => (p.kind === 'explain' ? 1 : p.marks)), best: 0, n: 1 }; }));
  localStorage.setItem('jgl.sec', JSON.stringify(all));
  return { want, topics };
};

(async () => {
  const b = await chromium.launch();
  const make = async () => {
    const ctx = await b.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1, colorScheme: DARK ? 'dark' : 'light', acceptDownloads: true, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => bad.push('PAGEERROR ' + e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load|ERR_/.test(m.text())) bad.push('console: ' + m.text().slice(0, 160)); });
    return p;
  };
  const open = async (p, h) => { await p.goto('about:blank'); await p.goto(URL + h); await p.waitForFunction(() => window.__started); };
  const look = async (p, tag) => {
    const r = await p.evaluate(() => {
      const tiny = [...document.querySelectorAll('.rc a, .rc button, .rc label.btn')].filter((n) => !n.closest('p') && !n.classList.contains('back')).filter((n) => n.getBoundingClientRect().height < 40).map((n) => n.textContent.trim().slice(0, 30));
      const cut = [...document.querySelectorAll('.rc *')].filter((n) => n.children.length === 0 && n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).display !== 'inline').map((n) => n.textContent.trim().slice(0, 30));
      const nav = [...document.querySelectorAll('.top .mark b, .top nav > *')].map((n) => n.getBoundingClientRect()); if (nav.some((r, i) => i && r.left < nav[i - 1].right - 1) || nav[nav.length - 1].right > innerWidth) cut.push('the top bar');
      return { dash: (document.body.innerText.match(/.{0,20}[\u2010-\u2015-].{0,20}/g) || []).slice(0, 3), wide: document.documentElement.scrollWidth > innerWidth + 1, tiny, cut };
    });
    ok(!r.dash.length, `${tag}: dash ${JSON.stringify(r.dash)}`); ok(!r.wide, `${tag}: wider than the screen`); ok(!r.tiny.length, `${tag}: small targets ${r.tiny}`); ok(!r.cut.length, `${tag}: clipped ${r.cut}`);
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `record-${tag}-${W}${DARK ? '-dark' : ''}.png`), fullPage: true });
  };
  const state = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('jgl.sec') || '{}'));

  // 1. A new student.
  const p = await make();
  await open(p, '#/'); ok(!(await p.locator('a.hm-link[href="#/record"]').count()), 'home links to an empty record');
  await open(p, '#/record');
  ok(/Nothing here yet/.test(await p.textContent('.rc .lede')), 'empty record has no first line');
  ok(!(await p.locator('.rc-topics, .rc-cal').count()), 'empty record shows sections'); await look(p, 'empty');

  // 2. A lesson logs its minutes, and by subject.
  await p.evaluate(() => { Studio.progress.effort(90000, 'maths'); Studio.progress.effort(60000, 'history'); Studio.progress.effort(60000, 'nonsense'); });
  const ef = (await state(p)).effort, d0 = Object.keys(ef.days)[0];
  ok(ef.days[d0] === 3.5 && ef.subj[d0].maths === 1.5 && ef.subj[d0].history === 1 && Object.keys(ef.subj[d0]).length === 2, `effort by subject ${JSON.stringify(ef)}`);

  // 3. A term of work: each number on the page, against a count made while seeding.
  const { want, topics } = await p.evaluate(seed);
  await open(p, '#/record');
  const seen = await p.evaluate(() => ({
    key: [...document.querySelectorAll('.rc-key .rc-n')].map((n) => +n.textContent), lede: document.querySelector('.rc .lede').textContent,
    topics: [...document.querySelectorAll('.rc-t')].map((a) => ({ id: a.getAttribute('href').split('/')[2], n: a.querySelector('.rc-n').textContent, s: a.querySelector('.small').textContent })),
    cal: [...document.querySelectorAll('.rc-cal span:not(.h)')].map((n) => +n.textContent || 0), weeks: [...document.querySelectorAll('.rc-weeks b')].map((n) => +n.textContent),
    kinds: [...document.querySelectorAll('.rc-sec:nth-of-type(2) .rc-kinds .rc-n')].map((n) => n.textContent), text: document.querySelector('.rc').innerText, nav: document.querySelector('.top nav a[aria-current=page]')?.textContent }));
  ok(JSON.stringify(seen.key) === JSON.stringify([want.held, want.set, want.slip, want.none]), `counts ${seen.key} against ${JSON.stringify(want)}`);
  ok(seen.lede.includes(`${want.held} questions`), 'first line'); ok(seen.nav === 'Record', 'nav does not mark the page');
  ok(seen.topics.length === 6, `topics ${seen.topics.length}`);
  seen.topics.forEach((t) => { const w = topics[t.id]; ok(w && t.n === `${w.held} of ${w.size}` && (w.slip ? t.s.includes(`${w.slip} slipping`) : !/slipping/.test(t.s)), `${t.id}: ${t.n}, ${t.s} against ${JSON.stringify(w)}`); });
  ok(seen.cal.length === 28 && seen.cal.filter(Boolean).length === 9, `calendar ${seen.cal}`); ok(seen.cal.includes(41) && seen.cal.includes(1), 'calendar minutes');
  ok(JSON.stringify(seen.weeks) === JSON.stringify([4, 11, 11, 24, want.held]), `weeks ${seen.weeks}`);
  ok(seen.text.includes(`Mathematics had the most time. The least has stayed in Biology, ${topics['b-cell'].held} of ${topics['b-cell'].size - 1}, which had 5 minutes.`), 'time line');
  ok(seen.kinds.length >= 2 && seen.kinds.every((k) => /^\d+ of \d+$/.test(k)), `kinds ${seen.kinds}`); ok(/Explaining costs you the most marks/.test(seen.text), 'no advice on writing');
  await look(p, 'full');
  await open(p, '#/'); ok((await p.textContent('a.hm-link[href="#/record"]')).includes(`${want.held} questions remembered, ${want.slip} slipping`), 'home line');
  ok(await p.locator('.hm-line a[href="#/record/safe"]').count() === 1, 'home does not say the record is in one place only');
  await look(p, 'home');

  // 4. Save a copy; the home page stops asking. A key kept beside it stays out of the file.
  await p.evaluate(() => localStorage.setItem('jgl.geminiKey', 'SECRETKEY'));
  await open(p, '#/record/safe');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-r=save]')]);
  const file = path.join(os.tmpdir(), `rec-${process.pid}.json`); await dl.saveAs(file);
  const txt = fs.readFileSync(file, 'utf8'), copy = JSON.parse(txt);
  ok(/^secondary-studio-record-\d{4}-\d\d-\d\d\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename()); ok(!/SECRETKEY/.test(txt), 'the key is in the file');
  ok(copy.kind === 'secondary-studio-record' && Object.keys(copy.data.lessons).length > 8, 'file contents');
  await p.waitForFunction(() => /today/.test(document.querySelector('[data-last]').textContent)); pass++;
  const before = await state(p);
  await open(p, '#/'); ok(!(await p.locator('.hm-line a[href="#/record/safe"]').count()), 'home still asks after a copy');

  // 5. A new device: bring it back whole. Then a device with newer work: nothing on it is lost.
  const q = await make(); await open(q, '#/record');
  const bring = async (pg, f) => { await pg.setInputFiles('[data-r=file]', f); await pg.waitForSelector('.rc-got, .rc-bad'); };
  await bring(q, file); ok(/finished lessons/.test(await q.textContent('.rc-got')), 'does not say what the copy holds');
  ok(!(await state(q)).lessons, 'wrote before he said yes'); await look(q, 'bring');
  await q.click('[data-r=bring]'); await q.waitForSelector('.rc-topics');
  const after = await state(q);
  ['lessons', 'review', 'effort', 'paper', 'notebook'].forEach((ns) => ok(JSON.stringify(after[ns], Object.keys(after[ns]).sort()) === JSON.stringify(before[ns], Object.keys(before[ns]).sort()), `brought back ${ns} differs`));
  const k0 = Object.keys(before.review)[0], l0 = Object.keys(before.lessons)[0];
  const r = await make(); await open(r, '#/record');
  await r.evaluate(({ k0, l0 }) => localStorage.setItem('jgl.sec', JSON.stringify({ me: { name: 'A' }, lessons: { 'p-dyn/force': { done: '2026-12-01T00:00:00.000Z' }, [l0]: { done: '2026-01-02T00:00:00.000Z' } }, review: { [k0]: { s: 5, gap: 30, due: '2099-01-01', seen: 9, ok: true, last: '2098-12-01', miss: 0 } }, paper: { 'p-light:glass': { at: '2098-01-01T00:00:00.000Z', got: 3, of: 8, parts: [], best: 3, n: 1 }, 'draft:p-light:glass': null } })), { k0, l0 });
  const evil = JSON.parse(txt); evil.data.paper['draft:p-light:glass'] = { i: 2, got: [1] }; const f2 = file.replace('.json', '-2.json'); fs.writeFileSync(f2, JSON.stringify(evil));
  await open(r, '#/record'); await bring(r, f2); await r.click('[data-r=bring]'); await r.waitForTimeout(150);
  const m = await state(r);
  ok(m.me.name === 'A' && m.lessons['p-dyn/force'] && m.lessons[l0].done === '2026-01-02T00:00:00.000Z' && m.review[k0].s === 5, 'newer work lost'); ok(Object.keys(m.lessons).length === Object.keys(before.lessons).length + 1, 'lessons not joined');
  ok(m.paper['p-light:glass'].at.startsWith('2098') && !m.paper['draft:p-light:glass'], 'an old draft came back');

  // 6. Files that are not a copy.
  for (const [name, body, say] of [['a', 'hello', /not a saved copy/], ['b', '{"kind":"x"}', /not a saved copy/], ['c', JSON.stringify({ kind: copy.kind, v: 2, data: {} }), /newer version/], ['d', '[1]', /not a saved copy/]]) {
    const f = file.replace('.json', `-${name}.json`); fs.writeFileSync(f, body); const was = JSON.stringify(await state(q)); await open(q, '#/record'); await bring(q, f);
    ok(say.test(await q.textContent('[data-back]')), `file ${name}: ${await q.textContent('[data-back]')}`); ok(JSON.stringify(await state(q)) === was, `file ${name} changed something`);
  }

  // 7. Markup in every string he could have written, and in every id: shown as text on every page. Straight into storage (the
  // pages escape it), in his words only, so the pages that need a real id open too, and through a file (cleaned on the way in).
  const X = `"'><img src=x data-pwn onerror="window.__ran=1">`, ID = ['i', 'id', 'a', 'b', 'maths', 'last', 'l'], walk = (v, ids) => (typeof v === 'string' ? (/^\d{4}-\d\d/.test(v) ? v : v + X) : Array.isArray(v) ? v.map((x) => walk(x, ids)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ids && (ID.includes(k) || x === 'p-light') ? x : walk(x, ids)])) : v);
  const full = await p.evaluate(() => { // finished investigations, a plan, a mind map and written answers, as the studio keeps them
    const o = JSON.parse(localStorage.getItem('jgl.sec')), at = '2026-12-01T00:00:00.000Z'; o.explain = { 'p-light:0': 'Light travels' };
    o.mindmap = { 'p-light': { nodes: [{ id: 'n1', t: 'Light', x: 100, y: 80 }, { id: 'n2', t: 'Ray', x: 200, y: 160 }], links: [{ a: 'n1', b: 'n2', l: 'is' }], seq: 2, at } };
    o.inquiry = {}; Studio.TOPICS['p-light'].investigations.forEach((I) => { o.inquiry[`p-light/${I.id}`] = { done: at, data: [{ x: 10, y: 20 }, { x: 20, y: 40 }], predict: 'p', written: 'w', next: 'n' }; });
    o.notebook['plan:p-light/shadow'] = { at, done: at, q: 'q', keep: ['a', 'b', 'c'], change: 'c', measure: 'm', values: '1, 2, 3, 4, 5', because: 'b', dirText: 'd', from: 'f' }; o.me.class = { maths: 'm-rat', at }; o.me.resume = { t: 'p-light', l: 'x', i: 1 }; return o; });
  const f3 = file.replace('.json', '-x.json'); fs.writeFileSync(f3, JSON.stringify({ kind: copy.kind, v: 1, saved: X, data: Object.assign(walk(full), { [X]: { a: X } }) }));
  for (const way of ['storage', 'words', 'file']) {
    const e = await make(); await open(e, '#/record');
    if (way === 'file') { await bring(e, f3); await e.click('[data-r=bring]'); await e.waitForTimeout(150); ok(!/<[a-z]|"[^"]*>/i.test(JSON.stringify(Object.values((await state(e)).notebook.list[0]).join(' ')).slice(1, -1)), 'a file kept its markup'); } else { await e.evaluate((v) => localStorage.setItem('jgl.sec', v), JSON.stringify(walk(full, way === 'words'))); await open(e, '#/record'); }
    const inv = await e.evaluate(() => Studio.TOPICS['p-light'].investigations.map((I) => `#/i/p-light/${I.id}`));
    for (const h of ['#/', '#/record', '#/book', '#/map', '#/map/p-light', '#/mix', '#/s/physics', '#/t/p-light/learn', '#/t/p-light/simulate', '#/t/p-light/quiz', '#/t/p-light/mindmap', '#/t/p-light/ideas', '#/p/p-light/shadow', '#/paper/p-light/glass', ...inv]) {
      await e.evaluate((x) => { location.hash = x; }, h); await e.waitForTimeout(90);
      const r2 = await e.evaluate(() => { const x = { ran: !!window.__ran, n: document.querySelectorAll('[data-pwn]').length, fail: /This page failed to open/.test(document.body.innerText) }; window.__ran = 0; return x; });
      ok(!r2.ran && !r2.n, `markup by ${way} on ${h}`); ok(!r2.fail, `${h} failed to open, by ${way}`);
    }
    await e.evaluate(() => Studio.openSettings()); await e.waitForTimeout(80); ok(!(await e.evaluate(() => window.__ran || document.querySelectorAll('[data-pwn]').length)), `markup by ${way} in settings`);
  }

  console.log(`${pass} of ${pass + bad.length} checks passed at ${W} px${DARK ? ', dark' : ''}`); bad.slice(0, 40).forEach((x) => console.log(' ✗ ' + x));
  await b.close(); process.exit(bad.length ? 1 : 0);
})().catch((x) => { console.error('FAILED', x.message.slice(0, 500), bad.slice(0, 10)); process.exit(1); });
