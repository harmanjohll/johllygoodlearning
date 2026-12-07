// The Functions and graphs widgets with real taps and keys: plotting points on the plane (right, swapped, wrong sign,
// too many, joined), the keyboard path, exploring, matching a line with the a and b steppers, and the gradient triangle.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node graphtest.cjs [width] [--dark]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };

  // Mount a widget in a fixed box at the top of the page; window.__w is its controller.
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#gt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'gt-host';
    host.style.cssText = 'position:absolute;left:10px;top:10px;width:350px;z-index:9999;padding:8px;background:var(--paper)';
    document.body.appendChild(host);
    window.__cfg = cfg; window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'maths', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const at = (x, y) => p.evaluate(([x, y]) => {
    const svg = document.querySelector('#gt-host svg'); const F = Studio.graphs.frame(window.__cfg);
    const pt = svg.createSVGPoint(); pt.x = F.X(x); pt.y = F.Y(y); const s = pt.matrixTransform(svg.getScreenCTM()); return [s.x, s.y];
  }, [x, y]);
  const tap = async (x, y) => { const [cx, cy] = await at(x, y); await p.mouse.click(cx + 3, cy - 2); }; // a little off the crossing: taps snap
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.evaluate(() => document.querySelector('#gt-host .nw-note').textContent);
  const dash = () => p.evaluate(() => [...document.querySelector('#gt-host').textContent.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0]));

  // 1. One point, swapped first.
  await mount('plane', { plot: [[-4, 3]] });
  expect('plot: not ready before a tap', !(await call('ready')));
  await tap(3, -4);
  expect('plot: ready after one tap', await call('ready'));
  let r = await call('check');
  expect('plot: swapped point refused', !r.ok && /first number says how far across/.test(r.msg), JSON.stringify(r));
  expect('plot: wrong point drawn red', await p.evaluate(() => document.querySelectorAll('#gt-host .gp-me.bad').length === 1));
  await call('retry');
  expect('plot: retry clears the wrong point', !(await call('ready')));
  // 2. Wrong sign of x.
  await tap(4, 3);
  r = await call('check');
  expect('plot: wrong sign refused', !r.ok && /negative first number means go left/.test(r.msg), JSON.stringify(r));
  await call('retry');
  // 3. Right, and a tap on a placed point takes it away.
  await tap(-4, 3); await tap(-4, 3);
  expect('plot: second tap takes the point away', !(await call('ready')));
  await tap(-4, 3);
  r = await call('check'); expect('plot: right point accepted', r.ok, JSON.stringify(r));
  expect('plot: note names the point', /\(−4, 3\)/.test(await note()), await note());
  // 4. Too many points.
  await mount('plane', { plot: [[1, 1]] });
  await tap(1, 1); await tap(2, 2);
  expect('plot: too many points, not ready', !(await call('ready')));
  expect('plot: too many points, the note says so', /Tap a point to take it away/.test(await note()), await note());
  // 5. Five points of y = 2x + 1, joined after Check.
  await mount('plane', { y: [-4, 6], plot: [[-2, -3], [-1, -1], [0, 1], [1, 3], [2, 5]], join: true, table: { x: [-2, -1, 0, 1, 2], y: [-3, -1, 1, 3, 5] } });
  for (const [x, y] of [[-2, -3], [-1, -1], [0, 1], [1, 3], [2, 5]]) await tap(x, y);
  r = await call('check'); expect('join: five points accepted', r.ok, JSON.stringify(r));
  await p.evaluate(() => window.__w.lock(true));
  expect('join: line drawn after Check', await p.evaluate(() => !!document.querySelector('#gt-host .gp-join')));
  expect('join: table uses true minus signs', await p.evaluate(() => /−3/.test(document.querySelector('#gt-host .gp-tab').textContent)));
  const d1 = await dash(); expect('join: no hyphens', !d1.length, JSON.stringify(d1));
  await p.screenshot({ path: path.join(out, `graph-join-${W}${DARK ? '-dark' : ''}.png`), clip: { x: 0, y: 0, width: W, height: 560 } });
  // 6. The keyboard path: from the origin, right 2, up 1, Enter.
  await mount('plane', { plot: [[2, 1]] });
  await p.focus('#gt-host svg');
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowUp', 'Enter']) await p.keyboard.press(k);
  r = await call('check'); expect('keys: point placed with arrows and Enter', r.ok, JSON.stringify(r));
  // 7. Explore.
  await mount('plane', { explore: true, start: [2, 3] });
  await tap(-2, -3);
  expect('explore: the note reads the point', /P is at \(−2, −3\): 2 to the left, then 3 down/.test(await note()), await note());

  // 8. Match the dashed line y = 2x − 1, starting from y = x.
  await mount('linefn', { target: { a: 2, b: -1 }, a: 1, b: 0, aRange: [-3, 3], bRange: [-4, 4] });
  expect('line: not ready before a change', !(await call('ready')));
  const step = (k, d) => p.click(`#gt-host .gp-row:nth-child(${k === 'a' ? 1 : 2}) [data-d="${d}"]`);
  await step('a', 1);
  expect('line: equation follows a', (await p.textContent('#gt-host .nw-line')).trim() === 'y = 2x', await p.textContent('#gt-host .nw-line'));
  r = await call('check'); expect('line: wrong b names where it crosses', !r.ok && /crosses the .*y.* axis at \(0, 0\)/.test(r.msg), JSON.stringify(r));
  await step('a', -1); await step('a', -1); await step('a', -1); await step('b', -1);
  r = await call('check'); expect('line: wrong direction named', !r.ok && /goes down/.test(r.msg), JSON.stringify(r));
  for (let k = 0; k < 4; k++) await step('a', 1);
  r = await call('check'); expect('line: too steep named', !r.ok && /steeper/.test(r.msg), JSON.stringify(r));
  await step('a', -1);
  r = await call('check'); expect('line: matched', r.ok, JSON.stringify(r));
  expect('line: equation reads y = 2x − 1', (await p.textContent('#gt-host .nw-line')).trim() === 'y = 2x − 1', await p.textContent('#gt-host .nw-line'));
  // 9. Through two points, with a table that follows the line.
  await mount('linefn', { through: [[0, 1], [2, 5]], a: 1, b: 0, table: [-2, -1, 0, 1, 2] });
  await step('b', 1);
  r = await call('check'); expect('through: one point of two named', !r.ok && /passes through \(0, 1\)/.test(r.msg), JSON.stringify(r));
  await step('a', 1);
  r = await call('check'); expect('through: both points', r.ok, JSON.stringify(r));
  const row = await p.evaluate(() => [...document.querySelectorAll('#gt-host .gp-tab tr:nth-child(2) td')].map((t) => t.textContent).join(' '));
  expect('through: the table follows the line', row === '−3 −1 1 3 5', row);
  const d2 = await dash(); expect('line: no hyphens', !d2.length, JSON.stringify(d2));
  await p.screenshot({ path: path.join(out, `graph-line-${W}${DARK ? '-dark' : ''}.png`), clip: { x: 0, y: 0, width: W, height: 700 } });
  // 10. Reveal puts each task into a state that check accepts.
  await mount('linefn', { target: { a: -0.5, b: 2 }, a: 1, b: 0, aStep: 0.5 });
  await call('reveal'); r = await call('check'); expect('line: reveal is accepted', r.ok && (await call('ready')), JSON.stringify(r));
  await mount('plane', { plot: [[1, 2], [3, -1]], join: true });
  await call('reveal'); r = await call('check'); expect('plot: reveal is accepted', r.ok, JSON.stringify(r));

  // 11. The gradient triangle: steppers, labels, a falling line, hidden values, and labels clear of the axis numbers.
  const gline = () => p.evaluate(() => document.querySelector('#gt-host .nw-line').textContent.trim());
  const tls = () => p.evaluate(() => [...document.querySelectorAll('#gt-host .gp-tl')].map((t) => t.textContent));
  const clash = () => p.evaluate(() => {
    const box = (e) => e.getBBox(), cut = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    const nums = [...document.querySelectorAll('#gt-host .gp-n')].map(box);
    return [...document.querySelectorAll('#gt-host .gp-tl')].filter((t) => nums.some((n) => cut(box(t), n))).map((t) => t.textContent);
  });
  const gstep = (row, d) => p.click(`#gt-host .gp-row:nth-child(${row}) [data-d="${d}"]`);
  await mount('gradtri', { a: 0.5, b: 1, x0: 1, run: 2 });
  expect('grad: reads 1 ÷ 2', (await gline()) === 'gradient = 1 ÷ 2 = 0.5', await gline());
  expect('grad: labels across and up', JSON.stringify(await tls()) === '["across 2","up 1"]', JSON.stringify(await tls()));
  await gstep(2, 1);
  expect('grad: wider, same gradient', (await gline()) === 'gradient = 1.5 ÷ 3 = 0.5', await gline());
  await gstep(1, 1);
  expect('grad: no room to move further right', await p.evaluate(() => document.querySelector('#gt-host .gp-row:nth-child(1) [data-d="1"]').disabled));
  expect('grad: changed() called', (await p.evaluate(() => window.__changed)) === 2);
  r = await call('check'); expect('grad: a figure, always accepted', r.ok && (await call('ready')), JSON.stringify(r));
  expect('grad: labels clear of the numbers (rising)', !(await clash()).length, JSON.stringify(await clash()));
  await mount('gradtri', { vary: ['x0'], a: -2, b: 3, x0: 1, run: 1 });
  expect('grad: falling line, negative gradient', (await gline()) === 'gradient = −2 ÷ 1 = −2', await gline());
  expect('grad: falling line says down', (await tls()).includes('down 2'), JSON.stringify(await tls()));
  expect('grad: labels clear of the numbers (falling, across the axis)', !(await clash()).length, JSON.stringify(await clash()));
  await mount('gradtri', { static: true, a: 2, b: -1, x0: 1, run: 2 });
  expect('grad: static has no steppers', await p.evaluate(() => !document.querySelector('#gt-host .gp-row')));
  expect('grad: labels clear of the numbers (lesson figure)', !(await clash()).length, JSON.stringify(await clash()));
  await mount('gradtri', { static: true, hide: true, two: [[-4, 3], [2, 0]], note: 'Two points.' });
  expect('grad: hidden values, no labels and no gradient', !(await tls()).length && (await gline()) === '', JSON.stringify(await tls()));
  const ends = await p.evaluate(() => [...document.querySelectorAll('#gt-host .gp-pt')].map((c) => [+c.getAttribute('cx'), +c.getAttribute('cy')]));
  const want = [await p.evaluate(() => { const F = Studio.graphs.frame(window.__cfg); return [[F.X(-4), F.Y(3)], [F.X(2), F.Y(0)]]; })][0];
  expect('grad: two points mark the triangle', JSON.stringify(ends) === JSON.stringify(want), JSON.stringify([ends, want]));
  await mount('gradtri', { static: true, hide: 'value', two: [[0, -1], [2, 5]] });
  expect('grad: value hidden, division shown', (await gline()) === 'gradient = 6 ÷ 2', await gline());
  await mount('gradtri', { a: 0.5, b: -1, x0: -2, run: 2 }, { free: true });
  const d3 = await dash(); expect('grad: no hyphens', !d3.length, JSON.stringify(d3));
  await p.screenshot({ path: path.join(out, `graph-grad-${W}${DARK ? '-dark' : ''}.png`), clip: { x: 0, y: 0, width: W, height: 560 } });

  console.log(JSON.stringify({ ok: ok.length, issues, errs: [...new Set(errs)] }, null, 1));
  if (!issues.length && !errs.length) console.log('graph widgets OK');
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
