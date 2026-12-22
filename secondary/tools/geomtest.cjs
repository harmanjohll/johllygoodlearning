// The geometry widgets of geometry.js, with real clicks, drags and keys: the turning arm and its protractor, two lines and a
// transversal (pairs of angles, a tilted line, tapping the partner of a marked angle), the triangle whose angles go side by
// side, the quadrilateral that names itself, the polygon in triangles and its exterior angles, and the ruler and compasses.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node geomtest.cjs [width] [--dark] [--shots]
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
  const head = () => text('.nw-line'), note = () => text('.nw-note'), said = () => text('.gm-out');
  /** Drag a corner or an arm by its handle to a point in the units of the svg. */
  const drag = async (h, x, y) => {
    const q = await p.evaluate(([h, x, y]) => { const s = document.querySelector('#mt-host svg'), r = s.getBoundingClientRect(), v = s.viewBox.baseVal, e = document.querySelector(`#mt-host [data-h="${h}"]`).getBoundingClientRect(); return [e.left + e.width / 2, e.top + e.height / 2, r.left + (x / v.width) * r.width, r.top + (y / v.height) * r.height]; }, [h, x, y]);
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
    if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `geom-${tag.replace(/\W+/g, '-')}-${W}${DARK ? '-dark' : ''}.png`) });
  };

  /* the turning arm */
  await mount('turn', { a: 60, goal: { kind: 'reflex' } }); await fits('turn');
  expect('turn: not ready before a move', (await call('ready')) === false);
  await times('[data-d="10"]', 3); expect('turn: 90 is a right angle', (await head()) === '90°' && /right angle: exactly/.test(await note()), await note());
  await times('[data-d="10"]', 9); expect('turn: 180 is a straight line', /straight line/.test(await note()), await note());
  let r = await call('check'); expect('turn: a straight line is not reflex', !r.ok && /straight/.test(r.msg), JSON.stringify(r));
  await click('[data-d="1"]'); r = await call('check'); expect('turn: 181 is reflex', r.ok && (await head()) === '181°', await head());
  await drag('arm', 170, 25); expect('turn: dragged straight up is 90', (await head()) === '90°', await head());
  await p.focus('#mt-host svg'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('PageUp'); expect('turn: the keys turn it', (await head()) === '101°', await head());
  await mount('turn', { protractor: true, a: 40, goal: { size: 125 } }); await fits('protractor');
  expect('protractor: no reading is given', (await head()) === '' && (await text('.gm-val')) === '' && (await note()) === '');
  await times('[data-d="10"]', 1); await times('[data-d="1"]', 5); r = await call('check'); expect('protractor: 55 is the wrong scale', !r.ok && /other scale/.test(r.msg), JSON.stringify(r));
  await times('[data-d="10"]', 6); r = await call('check'); expect('protractor: 115 is too small', !r.ok && /too small/.test(r.msg), JSON.stringify(r));
  await click('[data-d="10"]'); r = await call('check'); expect('protractor: 125 is right', r.ok, JSON.stringify(r));
  await drag('arm', 20, 180); r = await call('check'); expect('protractor: the arm stops at 180', !r.ok && /too large/.test(r.msg), JSON.stringify(r));

  /* two lines and a transversal */
  const S2 = { corr: [65, 65], alt: [65, 65], int: [65, 115] };
  await mount('transv', { pairs: ['corr', 'alt', 'int', 'vert'], vary: ['t', 'skew'], t: 65 }); await fits('transv');
  expect('transv: corresponding equal', (await head()) === '65° = 65°' && /equal/.test(await said()), await head());
  for (const [k, name] of [['alt', 'Alternate'], ['int', 'Interior'], ['vert', 'Vertically opposite']]) {
    await press(name); const h = await head(), m = h.match(/\d+/g).map(Number);
    expect(`transv: ${name} on parallel lines`, k === 'int' ? m[0] + m[1] === 180 && m[2] === 180 : m[0] === m[1], h);
    await press(name); const m2 = (await head()).match(/\d+/g).map(Number); expect(`transv: ${name}, the other pair`, m2[0] === 180 - m[0], (await head()));
  }
  await press('Corresponding'); await times('.nw-ctl:last-of-type [data-d="2"]', 3); expect('transv: tilted by 6, corresponding differ by 6', /65° and 59°/.test(await head()) && /not parallel/.test(await said()), await head()); await fits('transv tilted');
  await press('Interior'); { const m = (await head()).match(/\d+/g).map(Number); expect('transv: tilted, interior do not make 180', m[2] !== 180 && m[0] + m[1] === m[2] && /do not add up/.test(await said()), await head()); }
  await press('Vertically opposite'); { const m = (await head()).match(/\d+/g).map(Number); expect('transv: tilted, vertically opposite stay equal', m[0] === m[1] && /equal/.test(await said()) && !/not/.test(await said()), await said()); }
  const want = { corr: { 'P-ne': 'Q-ne', 'Q-sw': 'P-sw' }, alt: { 'P-se': 'Q-nw', 'Q-ne': 'P-sw' }, int: { 'P-se': 'Q-ne', 'Q-nw': 'P-sw' }, vert: { 'P-ne': 'P-sw' } };
  for (const [k, o] of Object.entries(want)) for (const [from, to] of Object.entries(o)) {
    await mount('transv', { t: 60, goal: { find: k, from } }); let hits = 0;
    for (const id of await p.$$eval('#mt-host [data-a]', (es) => es.map((e) => e.dataset.a))) { await p.focus(`#mt-host [data-a="${id}"]`); await p.keyboard.press('Enter'); const c = await call('check'); if (c.ok) { hits++; expect(`transv: ${k} of ${from} is ${to}`, id === to, id); } else expect(`transv: a wrong tap says why (${k} ${from} ${id})`, c.msg.length > 20); }
    expect(`transv: one right answer for ${k} of ${from}`, hits === 1, String(hits));
  }
  await fits('transv goal');
  await mount('transv', { t: 60, goal: { find: 'alt', from: 'P-se' } });
  { const q = await p.evaluate(() => { const s = document.querySelector('#mt-host [data-a="Q-nw"]').getBoundingClientRect(); return [s.left + s.width * 0.35, s.top + s.height * 0.55, s.width, s.height]; }); await p.mouse.click(q[0], q[1]); expect('transv: a tap works', (await call('check')).ok, JSON.stringify(q)); expect('transv: a tap target is at least 40 wide', q[2] >= 40, String(q)); }
  await mount('transv', { lines: 1, t: 60, show: 'all' }); await fits('crossing');
  expect('crossing: 60, 120, 60, 120', (await p.$$eval('#mt-host .at', (es) => es.map((e) => e.textContent).sort().join())) === '120°,120°,60°,60°');

  /* the triangle */
  await mount('triang', { together: true, goal: { together: true } }); await fits('triangle');
  expect('triangle: not ready before the button', (await call('ready')) === false);
  await press('Put the angles side by side'); r = await call('check'); expect('triangle: side by side', r.ok && /straight line/.test(await said()), await said()); await fits('triangle together');
  await drag('A', 180, 38); expect('triangle: moving a corner puts them back', /180°$/.test(await head()) && !/Side by side/.test(await said()) && (await call('ready')) === false, await head());
  { let bad = ''; for (let k = 0; k < 24; k++) { const c = ['A', 'B', 'C'][k % 3]; await drag(c, 30 + ((k * 67) % 280), 30 + ((k * 41) % 150)); const h = await head(), m = h.match(/\d+/g).map(Number); if (m[0] + m[1] + m[2] !== 180) bad = h; } expect('triangle: always 180', !bad, bad); }
  await mount('triang', { sides: true, A: [5, 7], B: [2, 1], C: [8, 1], goal: { iso: true, right: true } }); await fits('triangle kinds');
  { const m = (await head()).match(/\d+/g).map(Number); expect('triangle: equal sides show equal angles', m[1] === m[2] && /isosceles/.test(await said()), await head()); }
  await times('[data-y="-1"]', 3); r = await call('check'); expect('triangle: right angled isosceles', r.ok && /45° \+ 45°/.test(await head()), `${await head()} ${await said()}`);
  await click('[data-x="1"]'); r = await call('check'); expect('triangle: moved off, not isosceles', !r.ok && /equal/.test(r.msg), JSON.stringify(r));
  await mount('triang', { ext: true, together: true }); await fits('exterior');
  for (let k = 0; k < 8; k++) { await drag('A', 60 + k * 30, 40 + ((k * 37) % 90)); const m = (await head()).match(/\d+/g).map(Number); if (m[0] + m[1] !== m[2]) issues.push(`exterior: ${await head()}`); }
  await press('Move A and B into the exterior angle'); expect('exterior: they fill it', /fill the exterior angle/.test(await said()), await said()); await fits('exterior filled');

  /* quadrilaterals */
  const Q = { square: [[4, 1], [10, 1], [10, 7], [4, 7]], rectangle: [[3, 2], [12, 2], [12, 6], [3, 6]], rhombus: [[3, 1], [8, 1], [11, 5], [6, 5]], parallelogram: [[2, 1], [10, 1], [12, 6], [4, 6]], trapezium: [[2, 1], [12, 1], [9, 6], [4, 6]], kite: [[7, 0], [10, 5], [7, 7], [4, 5]] };
  for (const [n, pts] of Object.entries(Q)) { await mount('quadri', { pts }); expect(`quadri: ${n}`, (await head()).toLowerCase() === n, await head()); await fits(`quadri ${n}`); }
  await mount('quadri', { pts: [[1, 1], [9, 2], [12, 6], [4, 7]] }); expect('quadri: no special name', (await head()) === 'No special name', await head());
  await drag('C', 60, 150); expect('quadri: bent inwards', /Bent inwards/.test(await head()), await head());
  await mount('quadri', { pts: Q.parallelogram, goal: { name: 'rhombus' } }); r = await call('check'); expect('quadri: not yet a rhombus', !r.ok && /opposite sides equal/.test(r.msg), JSON.stringify(r));
  await drag('B', 20 + 7 * 20, 160); await drag('D', 20 + 5 * 20, 80); await drag('C', 20 + 10 * 20, 80); expect('quadri: dragged to a rhombus', (await call('check')).ok, await head());
  await mount('quadri', { pts: Q.square, goal: { name: 'rectangle' } }); r = await call('check'); expect('quadri: a square is a special rectangle', !r.ok && /special rectangle/.test(r.msg), JSON.stringify(r));

  /* polygons */
  await mount('polylab', { n: 3, vary: true });
  for (let n = 3; n <= 10; n++) { const t = await said(); expect(`polygon: ${n} sides`, t.includes(`${n - 2} × 180° = ${(n - 2) * 180}°`) && (await p.$$eval('#mt-host .no', (e) => e.length)) === n - 2, t); if (n < 10) await click('[data-d="1"]'); }
  await fits('polygon');
  await mount('polylab', { n: 5, irr: true, mode: 'ext', goal: { shrunk: true } }); await fits('polygon exterior');
  { const m = (await said()).match(/\d+/g).map(Number); expect('polygon: exterior angles make 360', m.slice(0, 5).reduce((a, c) => a + c, 0) === 360 && m[5] === 360, await said()); }
  await press('Shrink the polygon'); expect('polygon: shrunk to a full turn', (await call('check')).ok && /full turn/.test(await head()), await head()); await fits('polygon shrunk');
  await mount('polylab', { n: 5, mode: 'sym' }); await fits('polygon symmetry'); expect('polygon: 5 lines of symmetry', /symmetry: 5\b.*symmetry: 5\b/.test(await said()) && (await p.$$eval('#mt-host .sy', (e) => e.length)) === 5, await said());

  /* ruler and compasses */
  await mount('compasses', { AB: 7, AC: 4, BC: 4, goal: { AB: 7, AC: 5, BC: 6 } }); await fits('compasses');
  expect('compasses: cannot join yet', await p.$eval('#mt-host [data-g=join]', (e) => e.disabled));
  await click('.nw-ctl:nth-of-type(2) [data-d="1"]').catch(() => {});
  const setTo = async (label, v) => { for (let k = 0; k < 12; k++) { const now = await p.evaluate((l) => { const w = [...document.querySelectorAll('#mt-host .nw-ctl')].find((x) => x.textContent.includes(l)); return parseInt(w.querySelector('.gm-val').textContent, 10); }, label); if (now === v) return; await p.evaluate(([l, d]) => { const w = [...document.querySelectorAll('#mt-host .nw-ctl')].find((x) => x.textContent.includes(l)); w.querySelector(`[data-d="${d}"]`).click(); }, [label, now < v ? 1 : -1]); } };
  await setTo('at A', 6); await setTo('at B', 5); await press('Draw the arc from A'); await press('Draw the arc from B'); await press('Join the sides'); r = await call('check'); expect('compasses: lengths swapped', !r.ok && /swapped/.test(r.msg), JSON.stringify(r));
  await setTo('at A', 5); await setTo('at B', 6); await press('Draw the arc from A'); await press('Draw the arc from B'); expect('compasses: the arcs cross at C', /cross at C, 5 cm from A and 6 cm from B/.test(await said()), await said()); await press('Join the sides'); expect('compasses: triangle 7, 5, 6', (await call('check')).ok, await said()); await fits('compasses joined');
  { // C is measured on the picture: 5 cm from A and 6 cm from B on the scale of the base
    const d = await p.evaluate(() => { const q = [...document.querySelectorAll('#mt-host .pt')].map((e) => [+e.getAttribute('cx'), +e.getAttribute('cy')]), u = (q[1][0] - q[0][0]) / 7; return [Math.hypot(q[2][0] - q[0][0], q[2][1] - q[0][1]) / u, Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]) / u]; }); expect('compasses: C is where it says', Math.abs(d[0] - 5) < 0.02 && Math.abs(d[1] - 6) < 0.02, String(d)); }
  await mount('compasses', { AB: 8, AC: 5, BC: 5, goal: { none: true } }); await setTo('at A', 3); await setTo('at B', 5); await press('Draw the arc from A'); await press('Draw the arc from B'); expect('compasses: 3 + 5 never cross', (await call('check')).ok && /exactly the length of the base/.test(await said()), await said()); await fits('compasses apart');

  /* every figure of the topic, still and in its box */
  const figs = await p.evaluate(() => { const T = Studio.TOPICS['m-geo'], l = []; T.lessons.forEach((L) => L.screens.forEach((s, i) => { const f = s.fig || s.widget; if (f && f.type) l.push([`${L.id} ${i + 1}`, f]); })); return l; });
  for (const [t, f] of figs) { await mount(f.type, f); await fits(t); await call('reveal').catch(() => {}); }
  /* and of its quiz, drawn many times */
  const n = await p.evaluate(() => Studio.TOPICS['m-geo'].quiz.length);
  for (let i = 0; i < n; i++) for (let k = 0; k < 12; k++) { const f = await p.evaluate((i) => Studio.fresh(Studio.TOPICS['m-geo'].quiz[i]).fig || null, i); if (!f) break; await mount(f.type, f); await fits(`quiz ${i + 1}`); }

  await b.close();
  console.log(JSON.stringify({ width: W, dark: DARK, ok: ok.length, issues: [...new Set(issues)].slice(0, 30), errs }, null, 1));
  process.exit(issues.length || errs.length ? 1 : 0);
})();
