// The mensuration widgets of mensure.js, with real clicks, drags and keys: the leaning parallelogram (and its end cut off), the
// trapezium and its copy, the L shape measured three ways, and the bite out of a rectangle; and those of solids.js: the square and
// the cube being filled, the prism built in slices, the cross section to tap, the solid opened out
// flat, the two cubes glued together, and the cube with a piece cut out; then every figure of the topic.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node mensuretest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-maths';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'maths', changed() {} }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => (e.hidden ? '' : e.textContent.replace(/\s+/g, ' ').trim())).catch(() => '');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const press = (t) => p.click(`#mt-host button:text-is("${t}")`);
  const head = () => text('.nw-line'), read = () => text('.mn-read'), sum = () => text('.mn-sum');
  const step = (label, d, n = 1) => times(`.nw-ctl:has(.small:text-is("${label}")) [data-d="${d}"]`, n);
  const nums = (s) => (s.match(/\d+(\.\d+)?/g) || []).map(Number);
  /** Drag the top along by its handle, by so many centimetre squares. */
  const drag = async (cm) => {
    const q = await p.evaluate((cm) => { const s = document.querySelector('#mt-host svg').getBoundingClientRect(), e = document.querySelector('#mt-host .hit').getBoundingClientRect(), x = e.left + e.width / 2, y = e.top + e.height / 2; return [x, y, x + (cm * 24 * s.width) / 340, y]; }, cm);
    await p.mouse.move(q[0], q[1]); await p.mouse.down(); await p.mouse.move((q[0] + q[2]) / 2, (q[1] + q[3]) / 2, { steps: 3 }); await p.mouse.move(q[2], q[3], { steps: 3 }); await p.mouse.up();
  };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect(), svg = host.querySelector('svg'), sb = svg.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4);
      const outside = [...svg.querySelectorAll('text, line, circle:not(.hit):not(.ring), path')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).map((e) => (e.getAttribute('class') || '') + (e.textContent || '')).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => e.textContent).slice(0, 4);
      const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })), clash = [];
      for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) { const a = labs[i].b, c = labs[j].b; if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 4 && c.top < a.bottom - 4) clash.push(`${labs[i].t}/${labs[j].t}`); }
      const dash = [...(host.innerText + [...host.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).join(' ')).matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0]);
      return { wide, outside, small, clash: clash.slice(0, 4), dash: dash.slice(0, 3) };
    });
    Object.entries(r).forEach(([k, v]) => { if (v.length) issues.push(`${tag}: ${k} ${JSON.stringify(v)}`); });
    if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `mens-${tag.replace(/\W+/g, '-')}-${W}${DARK ? '-dark' : ''}.png`) });
  };

  /* the leaning parallelogram */
  await mount('slant', { b: 6, h: 4, goal: { visit: 4 } }); await fits('slant');
  expect('slant: a rectangle at first', nums(await read()).join() === '24,20', await read());
  expect('slant: not ready before a move', (await call('ready')) === false);
  await drag(1); expect('slant: two places are not enough', !(await call('check')).ok);
  await drag(2); expect('slant: dragged 3 along, 24 and 22', nums(await read()).join() === '24,22', await read()); await fits('slant leaning');
  let r;
  await step('Lean', 1, 2); r = await call('check'); expect('slant: four places', r.ok && nums(await read())[0] === 24, await read()); await fits('slant far');
  await drag(9); expect('slant: it stops at the edge', nums(await read()).join() === '24,24.8', await read());
  await mount('slant', { b: 6, h: 4, lean: 2, goal: { cut: true } }); await fits('slant cut first'); expect('slant: cut is not done yet', !(await call('check')).ok);
  await press('Cut off the end and slide it'); expect('slant: cut and slid', (await call('check')).ok && /6 × 4 = 24/.test(await sum()), await sum()); await fits('slant cut');
  await press('Put it back'); expect('slant: put back', !(await call('check')).ok && (await sum()) === '');
  await press('Cut off the end and slide it'); await step('Lean', 1); expect('slant: a new lean puts the end back', (await sum()) === '');
  await mount('slant', { b: 6, h: 4, vary: ['b', 'h', 'lean'], out: false, goal: { area: 30, leaning: true } }); await fits('slant make');
  expect('slant: no reading to copy', (await read()) === '');
  await step('Height', 1); r = await call('check'); expect('slant: 30 but upright', !r.ok && /push the top along/.test(r.msg), JSON.stringify(r));
  await step('Lean', 1); expect('slant: 30 and leaning', (await call('check')).ok); await step('Base', 1); r = await call('check'); expect('slant: 35 is too large', !r.ok && /too large/.test(r.msg), JSON.stringify(r));
  for (let b = 10; b >= 2; b -= 4) { await mount('slant', { b, h: 6, vary: ['b', 'h', 'lean'], cut: true }); await step('Lean', 1, Math.min(5, b, 13 - b)); await fits(`slant base ${b}`); await press('Cut off the end and slide it'); await fits(`slant base ${b} cut`); expect(`slant: base ${b} area`, nums(await read())[0] === 6 * b, await read()); }
  await mount('slant', { hinge: true, b: 6, h: 5 }); await fits('frame'); const a0 = nums(await read());
  { let last = a0[0], bad = ''; for (let k = 0; k < 4; k++) { await step('Lean', 1); const n = nums(await read()); if (!(n[0] < last) || n[1] !== 22) bad = await read(); last = n[0]; await fits(`frame ${k + 1}`); } expect('frame: the area falls, 22 cm stays', !bad && a0.join() === '30,22' && last === 18, bad || String(last)); }

  /* the trapezium */
  await mount('trapz', { a: 3, b: 7, h: 4, goal: { copy: true } }); await fits('trapezium'); expect('trapezium: not ready yet', (await call('ready')) === false);
  await press('Add a copy, turned round'); expect('trapezium: two of them', (await call('check')).ok && /\(3 \+ 7\) × 4 = 40/.test(await sum()) && /20 cm²/.test(await sum()), await sum()); await fits('trapezium copy');
  { // the copy meets the first along its slanted side and the two make a parallelogram: opposite sides of the outline are equal
    const ok2 = await p.evaluate(() => { const [t, c] = [...document.querySelectorAll('#mt-host svg path.ln')].map((e) => e.getAttribute('d').match(/-?[\d.]+/g).map(Number)).map((n) => [0, 2, 4, 6].map((i) => [n[i], n[i + 1]])).sort((x, y) => x[0][0] - y[0][0]); const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.05; const has = (l, q) => l.some((p) => near(p, q)); return t.filter((q) => has(c, q)).length === 2; });
    expect('trapezium: the copy shares one side exactly', ok2); }
  await mount('trapz', { a: 3, b: 7, h: 4, vary: ['a'], goal: { a: 0 } }); await fits('trapezium top'); r = await call('check'); expect('trapezium: not yet 0', !r.ok);
  for (const [n, w, s] of [[2, 'Trapezium', 28 - 8], [1, 'Triangle', 14]]) { await step('Top side', -1, n); expect(`trapezium: ${w}`, (await head()) === w || n === 2, await head()); }
  expect('trapezium: a triangle', (await call('check')).ok && /\(0 \+ 7\) × 4 = 14/.test(await sum()), await sum()); await fits('trapezium triangle');
  await mount('trapz', { a: 3, b: 5, h: 3 }, { free: true }); await step('Top side', 1, 2); expect('trapezium: equal sides make a parallelogram', (await head()) === 'Parallelogram' && /= 15 cm²/.test(await sum()), `${await head()} ${await sum()}`);
  for (const [a, b, h] of [[5, 7, 5], [0, 7, 1], [1, 2, 5], [5, 5, 1]]) { await mount('trapz', { a, b, h }, { free: true }); await fits(`trapezium ${a} ${b} ${h}`); await press('Add a copy, turned round'); await fits(`trapezium ${a} ${b} ${h} copy`); expect(`trapezium: ${a}, ${b}, ${h}`, nums(await sum()).slice(3, 4)[0] === (a + b) * h, await sum()); }

  /* the L shape */
  await mount('cutup', { W: 9, H: 6, w: 4, h: 2, goal: { all: true } }); await fits('L shape');
  for (const [k, t] of [['Cut across', '9 × 4 + 5 × 2 = 36 + 10 = 46'], ['Cut down', '5 × 6 + 4 × 4 = 30 + 16 = 46'], ['Fill the corner', '9 × 6 − 4 × 2 = 54 − 8 = 46']]) { await press(k); expect(`L shape: ${k}`, (await sum()).startsWith(t), await sum()); expect(`L shape: done after ${k}`, (await call('check')).ok === (k === 'Fill the corner')); await fits(`L shape ${k}`); }
  for (const [W0, H0, w, h] of [[10, 7, 2, 5], [7, 5, 4, 3], [10, 5, 7, 2]]) { await mount('cutup', { W: W0, H: H0, w, h }); await fits(`L ${W0} ${H0} ${w} ${h}`); }

  /* the bite */
  await mount('bite', { L: 10, T: 6, w: 3, goal: { both: true } }); await fits('bite');
  await step('Depth of the bite', 1, 2); expect('bite: a corner keeps the perimeter', nums(await read()).join() === '54,32', await read()); await fits('bite corner'); r = await call('check'); expect('bite: now the middle', !r.ok && /middle/.test(r.msg), JSON.stringify(r));
  await press('In the middle'); expect('bite: the middle adds twice its depth', nums(await read()).join() === '54,36' && (await call('check')).ok, await read()); await fits('bite middle');
  for (let d = 0; d < 4; d++) { if (d > 1) { await step('Depth of the bite', 1); await fits(`bite ${d + 1}`); } }
  { const q = await p.evaluate(() => { const d = document.querySelector('#mt-host svg path.ln:not(.hi):not(.da)').getAttribute('d').match(/-?[\d.]+/g).map(Number), n = []; for (let i = 0; i < d.length; i += 2) n.push([d[i] / 24, d[i + 1] / 24]); return n.reduce((s, a, i) => { const b = n[(i + 1) % n.length]; return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0); }); expect('bite: the outline is as long as it says', Math.abs(q - nums(await read())[1]) < 0.05, `${q} ${await read()}`); }

  /* a square and a cube, filled with small units */
  await mount('fillup', { dims: 2, goal: true }); await fits('fill square'); expect('fill square: not ready yet', (await call('ready')) === false);
  await press('The whole square'); r = await call('check'); expect('fill square: the row was skipped', !r.ok && /a row/.test(r.msg) && /10 × 10 = 100 mm²/.test(await sum()), JSON.stringify(r));
  await press('A row'); expect('fill square: all of it', (await call('check')).ok && /10 mm²/.test(await sum()), await sum()); await fits('fill square row');
  await mount('fillup', { dims: 3, goal: true }); await fits('fill cube');
  for (const [t, s] of [['A row', /A row: 10 mm³/], ['A layer', /10 × 10 = 100 mm³/], ['The whole cube', /10 × 10 × 10 = 1000 mm³/]]) { await press(t); expect(`fill cube: ${t}`, s.test(await sum()), await sum()); await fits(`fill cube ${t}`); }
  expect('fill cube: all four', (await call('check')).ok);

  /* a prism, slice by slice */
  await mount('slices', { sec: 'ell', goal: { volume: 60 } }); await fits('slices'); expect('slices: not ready yet', (await call('ready')) === false && /12 × 1 = 12 cm³/.test(await sum()), await sum());
  await step('Slices', 1, 3); r = await call('check'); expect('slices: 48 is not enough', !r.ok && /48 cm³/.test(r.msg), JSON.stringify(r));
  await step('Slices', 1); expect('slices: 60', (await call('check')).ok && /12 × 5 = 60 cm³/.test(await sum()), await sum()); await fits('slices five');
  /* a solid opened out flat */
  await mount('unfold', { solid: 'tri', goal: { count: true } }); await fits('unfold shut'); expect('unfold: not ready while shut', (await call('ready')) === false && !(await text('[data-f]')));
  await press('Unfold it'); await fits('unfold flat'); expect('unfold: flat, and asks for the faces', /Tap each face/.test(await sum()) && (await p.$$('#mt-host [data-f]')).length === 5);
  await click('[data-f="s0"]'); await click('[data-f="top"]'); r = await call('check'); expect('unfold: two of five', !r.ok && /2 of the 5/.test(r.msg) && /24 \+ 6 = 30/.test(await sum()), JSON.stringify(r));
  await press('Fold it up'); expect('unfold: folded, it keeps its count', /30/.test(await sum()) && !(await p.$$('#mt-host [data-f]')).length); await press('Unfold it');
  for (const f of ['s1', 's2', 'bottom']) { await p.focus(`#mt-host [data-f="${f}"]`); await p.keyboard.press('Enter'); }
  expect('unfold: all five by keys', (await call('check')).ok && /= 84/.test(await sum()), await sum()); await fits('unfold counted');
  await mount('unfold', { solid: 'tri', goal: { count: true } }); await call('reveal'); expect('unfold: shown from left to right', /30 \+ 24 \+ 18 \+ 6 \+ 6 = 84/.test(await sum()), await sum());
  await mount('unfold', { solid: 'can', q: true, goal: { open: true } }); await fits('unfold can'); expect('unfold can: shut', !(await call('check')).ok); await press('Unroll it'); expect('unfold can: unrolled', (await call('check')).ok && /\?/.test(await text('svg'))); await fits('unfold can flat');
  { // free: every solid, its counted faces against its surface area worked out here
    await mount('unfold', {}, { free: true }); const want = { Prism: 84, Box: 94, Cylinder: 2 * Math.PI * 2 * 5 + 2 * Math.PI * 4 };
    for (const [name, a] of Object.entries(want)) { await press(name); await press(name === 'Cylinder' ? 'Unroll it' : 'Unfold it'); for (const f of await p.$$eval('#mt-host [data-f]', (l) => l.map((e) => e.dataset.f))) await click(`[data-f="${f}"]`); const v = +(await sum()).match(/([\d.]+) cm²$/)[1]; expect(`unfold ${name}: every face counted`, Math.abs(v - a) < 0.06, `${v} for ${a}`); await fits(`unfold ${name}`); }
    for (const solid of ['tri', 'box', 'can']) for (const at of [0.85, 0.6, 0.35, 0.1]) { await mount('unfold', { solid, at }); await fits(`unfold ${solid} at ${at}`); }
  }

  /* two cubes, apart and glued */
  await mount('joinup', { goal: true }); await fits('joinup apart'); expect('joinup: apart', (await call('ready')) === false && /72.*120/.test(await read()), await read());
  await press('On top'); await fits('joinup top'); r = await call('check'); expect('joinup: one place is not enough', !r.ok && /at the side/.test(r.msg) && /96 \+ 24 − 2 × 4 = 112/.test(await sum()), JSON.stringify(r));
  await press('At the side'); await fits('joinup side'); expect('joinup: both places', (await call('check')).ok && /72.*112/.test(await read()), await read());

  /* a cube with a piece cut out: its areas counted square by square */
  await mount('chip', { goal: true }); await fits('chip'); expect('chip: not ready yet', (await call('ready')) === false);
  for (const [name, want] of [['At a corner', 600], ['On an edge', 632], ['In a face', 664]]) {
    if (name === 'In a face') { r = await call('check'); expect('chip: still one to try', !r.ok && /in a face/.test(r.msg), JSON.stringify(r)); }
    await press(name); await fits(`chip ${name}`); const c = await p.evaluate((name) => { // unit cubes: count the faces with nothing beside them
      const E = 10, s = 4, m = 3, lo = { 'At a corner': [E - s, E - s, 0], 'On an edge': [m, E - s, 0], 'In a face': [m, m, 0] }[name], solid = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < E && y < E && z < E && !(x >= lo[0] && x < lo[0] + s && y >= lo[1] && y < lo[1] + s && z < s);
      let a = 0, v = 0; for (let x = 0; x < E; x++) for (let y = 0; y < E; y++) for (let z = 0; z < E; z++) if (solid(x, y, z)) { v++; [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([i, j, k]) => { if (!solid(x + i, y + j, z + k)) a++; }); } return [v, a]; }, name);
    expect(`chip ${name}: ${want}`, c[0] === 936 && c[1] === want && new RegExp(`936.*${want}`).test(await read()), `${c} ${await read()}`); }
  expect('chip: all three tried', (await call('check')).ok);
  await mount('chip', { at: 'through', static: true, dims: true, out: false }); await fits('chip through'); { const a = await text('svg'); await call('reveal'); expect('chip: a still figure stays as it is', (await text('svg')) === a); }

  { // every solid drawn: the front face is to scale, its area on the page in proportion to the area it states
    const k = [];
    for (const [n, a, v] of [['L shape', 12, '12 × 8 = 96'], ['Triangle', 6, '6 × 8 = 48'], ['Trapezium', 12, '12 × 8 = 96'], ['Circle', 12.6, 'π × 2² × 8 ≈ 100.5']]) {
      await mount('slices', { sec: 'ell', len: 8 }, { free: true }); await press(n); expect(`slices: ${n}`, (await sum()).includes(v) && nums(await read())[0] === a, `${await sum()} ${await read()}`); await fits(`slices ${n}`);
      k.push(await p.evaluate(() => { const l = [...document.querySelectorAll('#mt-host svg .so-f')].pop(); if (l.tagName === 'circle') return Math.PI * l.getAttribute('r') ** 2; const m = l.getAttribute('d').match(/-?[\d.]+/g).map(Number), q = []; for (let i = 0; i < m.length; i += 2) q.push([m[i], m[i + 1]]); return Math.abs(q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2; }) / (n === 'Circle' ? 4 * Math.PI : a));
      if (n !== 'Circle') { const e = await p.$$eval('#mt-host svg .so-f', (l) => l.length); expect(`slices: ${n} shows its faces`, e >= 3, e); }
    }
    expect('slices: every front face is to one scale', Math.max(...k) / Math.min(...k) < 1.01, k.join());
  }
  await mount('slices', { reg: { r: 5 }, goal: { near: 1 } }); await fits('sides 3'); let last = 0, worst = '', got = '';
  for (let i = 0; i < 9; i++) { const [a, c] = nums(await read()); if (!(a > last && a < c)) worst = await read(); last = a; if (!got && (await call('ready')) && (await call('check')).ok) got = await text('.mn-ctls'); if (i < 8) { await step('Sides', 1); await fits(`sides step ${i + 1}`); } }
  expect('sides: closer to the circle each time, and never past it', !worst, worst); expect('sides: 24 is the first within 1 cm²', /24/.test(got), got);

  /* the cross section to tap */
  { const cfg = await p.evaluate(() => Studio.TOPICS['m-mens'].lessons.find((L) => L.id === 'prism').screens.find((s) => s.widget && s.widget.type === 'facepick').widget);
    await mount('facepick', cfg); for (let i = 0; i < cfg.solids.length; i++) {
      await fits(`face ${i + 1}`); await click('[data-f="side"]'); expect(`face ${i + 1}: a side is not it`, (await sum()) === cfg.solids[i].no && !(await call('check')).ok, await sum()); await fits(`face ${i + 1} wrong`);
      await p.focus('#mt-host [data-f="end"]'); await p.keyboard.press('Enter'); expect(`face ${i + 1}: the end is`, (await sum()) === cfg.solids[i].yes, await sum()); await fits(`face ${i + 1} right`);
      if (i < cfg.solids.length - 1) { expect(`face ${i + 1}: more to find`, !(await call('check')).ok); await press('Next solid'); } }
    expect('face: all found', (await call('check')).ok); }

  /* every figure of the topic, still and in its box */
  const figs = await p.evaluate(() => { const T = Studio.TOPICS['m-mens'], l = []; T.lessons.forEach((L) => L.screens.forEach((s, i) => { const f = s.fig || s.widget; if (f && f.type) l.push([`${L.id} ${i + 1}`, f]); })); T.paper.forEach((q) => l.push([q.id, q.fig])); return l; });
  for (const [t, f] of figs) { await mount(f.type, f); await fits(t); await call('reveal').catch(() => {}); }
  /* and of its quiz, drawn many times */
  const n = await p.evaluate(() => Studio.TOPICS['m-mens'].quiz.length);
  for (let i = 0; i < n; i++) for (let k = 0; k < 12; k++) { const f = await p.evaluate((i) => Studio.fresh(Studio.TOPICS['m-mens'].quiz[i]).fig || null, i); if (!f) break; await mount(f.type, f); await fits(`quiz ${i + 1}`); }

  /* the lengths written on the still figures are the lengths drawn */
  const drawn = await p.evaluate(() => {
    const T = Studio.TOPICS['m-mens'], out = [], len = (s) => { const m = String(s).match(/^([\d.]+)/); return m ? +m[1] : null; };
    const look = (t, f) => { if (!f || f.type !== 'mfig') return; const ks = []; (f.dims || []).forEach((d) => { const v = len(d.text); if (v == null) return; const l = Math.hypot(d.a[0] - d.b[0], d.a[1] - d.b[1]); ks.push([l / v, d]); }); const k0 = Math.max(...ks.map((x) => x[0])); ks.forEach(([k, d]) => { if (Math.abs(k / k0 - 1) > 0.012 && !d.at && !d.part) out.push(`${t}: ${d.text} drawn as ${(k / k0).toFixed(3)} of its length`); }); };
    T.paper.forEach((q) => look(q.id, q.fig)); T.lessons.forEach((L) => L.screens.forEach((s, i) => look(`${L.id} ${i + 1}`, s.fig))); T.quiz.forEach((q, i) => { for (let k = 0; k < 40; k++) look(`quiz ${i + 1}`, Studio.fresh(q).fig); }); return [...new Set(out)];
  });
  expect('every marked length is to scale', !drawn.length, drawn.slice(0, 6).join(' | '));

  /* and so are those on the still solids: measured in three dimensions for a prism, against r and h for a can */
  const solid = await p.evaluate(() => {
    const T = Studio.TOPICS['m-mens'], out = [], len = (s, cm) => { const m = String(s || '').match(/^([\d.]+)\s*(c?m)?/); return m ? +m[1] * (cm && m[2] === 'm' ? 100 : 1) : null; }, near = (a, b) => Math.abs(a - b) < 0.011 * Math.max(1, b);
    const look = (t, f) => { if (!f) return;
      const dims = Array.isArray(f.dims) ? f.dims : [], cm = dims.some((d) => /cm/.test(d.text)); // a metre is 100 where the rest is in cm
      if (f.type === 'sofig') dims.forEach((d) => { const v = len(d.text, cm), l = Math.hypot(...d.a.map((x, i) => x - d.b[i])); if (v != null && !near(l, v)) out.push(`${t}: ${d.text} is drawn ${l}`); });
      if (f.type === 'canfig') [[f.rText, f.r], [f.dText, 2 * f.r], [f.hText, f.h], [f.levelText, f.level]].forEach(([s, l]) => { const v = len(s); if (v != null && !near(l, v)) out.push(`${t}: ${s} is drawn ${l}`); }); };
    T.paper.forEach((q) => look(q.id, q.fig)); T.lessons.forEach((L) => L.screens.forEach((s, i) => look(`${L.id} ${i + 1}`, s.fig))); T.quiz.forEach((q, i) => { for (let k = 0; k < 40; k++) look(`quiz ${i + 1}`, Studio.fresh(q).fig); }); return [...new Set(out)];
  });
  expect('every marked length on a solid is to scale', !solid.length, solid.slice(0, 6).join(' | '));

  await b.close();
  console.log(JSON.stringify({ width: W, dark: DARK, ok: ok.length, issues: [...new Set(issues)].slice(0, 30), errs }, null, 1));
  process.exit(issues.length || errs.length ? 1 : 0);
})();
