// The data widgets of data.js, with real clicks, drags and keys: answers tapped into groups with their tallies, a bar graph and a
// line graph built by dragging, a pictogram built from its buttons, the slider that says what is measured and what is estimated, a pie
// chart shared out round its rim, the best form to be left on the screen, a scale made to start above 0 and a picture made larger;
// then every figure of the topic, whose bars, points and pictures are measured against the numbers they stand for.
// usage: node datatest.cjs [width] [--dark] [--shots]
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
  const read = () => text('.da-read');
  const nums = (s) => (s.match(/\d+(\.\d+)?/g) || []).map(Number);
  /** Drag the bar or point for group i to a value: from where its handle is, or from anywhere in its column. */
  const drag = async (i, v) => {
    const q = await p.evaluate(([i, v]) => { const s = document.querySelector('#mt-host svg.da-svg'), h = s.querySelector(`.hit[data-i="${i}"]`).getBoundingClientRect(), y = (a) => { const t = [...s.querySelectorAll('.t')].map((e) => [+e.textContent.replace(/\s/g, ''), e.getBoundingClientRect()]).map(([n, b]) => [n, b.top + b.height / 2]), [n0, y0] = t[0], [n1, y1] = t[t.length - 1]; return y0 + ((a - n0) / (n1 - n0)) * (y1 - y0); }; return [h.left + h.width / 2, h.top + h.height / 3, y(v)]; }, [i, v]);
    await p.mouse.move(q[0], q[1]); await p.mouse.down(); await p.mouse.move(q[0], (q[1] + q[2]) / 2, { steps: 3 }); await p.mouse.move(q[0] + 6, q[2], { steps: 3 }); await p.mouse.up();
  };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect(), svg = host.querySelector('svg.da-svg') || host.querySelector('svg'), sb = svg.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4);
      const outside = [...svg.querySelectorAll('text, line, circle, path')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).map((e) => (e.getAttribute('class') || '') + (e.textContent || '')).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => e.textContent).slice(0, 4);
      const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })), clash = [];
      for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) { const a = labs[i].b, c = labs[j].b; if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 4 && c.top < a.bottom - 4) clash.push(`${labs[i].t}/${labs[j].t}`); }
      const under = [...svg.querySelectorAll('.h, .pd')].flatMap((c) => { const r = c.getBoundingClientRect(); return labs.filter(({ b }) => b.left < r.right && r.left < b.right && b.top + 3 < r.bottom && r.top < b.bottom - 4).map((q) => q.t); });
      const dash = [...(host.innerText + [...host.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).join(' ')).matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0]);
      return { under: under.slice(0, 4), wide, outside, small, clash: clash.slice(0, 4), dash: dash.slice(0, 3) };
    });
    Object.entries(r).forEach(([k, v]) => { if (v.length) issues.push(`${tag}: ${k} ${JSON.stringify(v)}`); });
    if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `data-${tag.replace(/\W+/g, '-')}-${W}${DARK ? '-dark' : ''}.png`) });
  };


  /* answers into groups */
  const L = await p.evaluate(() => Studio.TOPICS['m-data'].lessons.map((l) => l.screens.filter((s) => s.widget).map((s) => s.widget)));
  await mount('tallyup', L[0][0]);
  expect('tally: nothing to check yet', !(await call('ready')));
  await click('[data-g="2"]');
  expect('tally: a wrong tap says why', /MRT is a train/.test(await text('.nw-note')) && (await text('[data-g="2"] b')) === '0', await text('.nw-note'));
  for (let i = 0; i < L[0][0].items.length; i++) { expect(`tally: next is ${i}`, (await text('.da-raw li.on')) === L[0][0].items[i].t); await click(`[data-g="${L[0][0].items[i].g[0]}"]`); }
  expect('tally: counts', JSON.stringify(await p.$$eval('#mt-host [data-g] b', (e) => e.map((x) => +x.textContent))) === '[4,3,3,2]' && (await text('.tot b')) === '12');
  expect('tally: strokes drawn', (await p.$$eval('#mt-host [data-g] path', (e) => e.map((x) => (x.getAttribute('d').match(/M/g) || []).length))).join() === '4,3,3,2');
  expect('tally: ready and right', (await call('ready')) && (await call('check')).ok); await fits('tally');
  await mount('tallyup', L[0][1]); await call('reveal');
  expect('tally: ten journeys', JSON.stringify(await p.$$eval('#mt-host [data-g] b', (e) => e.map((x) => +x.textContent))) === '[2,4,3,1]' && (await call('check')).ok); await fits('tally journeys');
  await mount('tallyup', L[0][1]); await call('lock'); // the player locks with lock(true)
  const SIM = await p.evaluate(() => Studio.TOPICS['m-data'].simulate.map((s) => s.widget));
  await mount('tallyup', SIM[0], { free: true, figure: true });
  for (const it of SIM[0].items) await click(`[data-g="${it.g[0]}"]`);
  const by = await p.$$eval('#mt-host [data-g] b', (e) => e.map((x) => +x.textContent)); await click('[data-k="1"]');
  expect('tally: a new sort starts empty', (await text('.tot b')) === '0'); for (const it of SIM[0].items) await click(`[data-g="${it.g[1]}"]`);
  const tm = await p.$$eval('#mt-host [data-g] b', (e) => e.map((x) => +x.textContent));
  expect('tally: both sorts total the same', by.reduce((a, b) => a + b) === SIM[0].items.length && tm.reduce((a, b) => a + b) === SIM[0].items.length && by.join() !== tm.join(), `${by} ${tm}`); await fits('tally free');

  /* a bar graph and a line graph, dragged */
  const vals = () => p.$$eval('#mt-host .hit[data-i]', (e) => e.map((x) => +x.getAttribute('aria-valuenow')));
  for (const [k, cfg] of [['bar', L[1][0]], ['line', L[2][1]]]) {
    await mount('chart', cfg); expect(`${k}: not ready at first`, !(await call('ready')));
    await drag(0, cfg.vals[0] + 2 <= cfg.y.to ? cfg.vals[0] + 1 : cfg.vals[0] - 1); const c = await call('check');
    expect(`${k}: wrong height is told which way`, !c.ok && /too (high|low)/.test(c.msg), JSON.stringify(c));
    for (let i = 0; i < cfg.vals.length; i++) await drag(i, cfg.vals[i]);
    expect(`${k}: dragged to the table`, (await vals()).join() === cfg.vals.join() && (await call('check')).ok, `${await vals()}`); await fits(`${k} built`);
    await p.focus('#mt-host .hit[data-i="1"]'); await p.keyboard.press('ArrowUp'); expect(`${k}: arrow keys`, (await vals())[1] === cfg.vals[1] + 1); await p.keyboard.press('ArrowDown'); expect(`${k}: and back`, (await call('check')).ok);
    await mount('chart', cfg); await call('reveal'); expect(`${k}: reveal is right`, (await call('check')).ok && (await call('ready')));
  }

  /* a pictogram, from its buttons */
  const P = L[1][1]; await mount('chart', P); const row = (i, d, n) => times(`.da-row[data-i="${i}"] [data-d="${d}"]`, n), pics = () => p.$$eval('#mt-host .da-row', (e) => e.map((r) => [...r.querySelectorAll('.da-ic svg')].reduce((t, s) => t + +s.getAttribute('viewBox').split(' ')[2] / 24, 0)));
  await row(0, 1, 13); expect('pictogram: too many is told', /too many/.test((await call('check')).msg), JSON.stringify(await call('check'))); await row(0, -1, 1);
  for (let i = 1; i < 4; i++) await row(i, 1, P.vals[i]);
  expect('pictogram: pictures match', (await pics()).join() === P.vals.map((v) => v / P.key.each).join() && (await call('check')).ok, `${await pics()}`); await fits('pictogram built');

  /* the slider */
  const F = L[2][0]; await mount('chart', F); const now = () => p.$eval('#mt-host [data-p]', (e) => +e.getAttribute('aria-valuenow'));
  expect('slider: starts on a measured point', /0800: 25/.test(await read()) && /measured/.test(await read()) && !(await call('ready')), await read());
  await p.focus('#mt-host [data-p]'); await p.keyboard.press('ArrowRight'); expect('slider: between points is an estimate', /Between 0800 and 0900: about 25\.3/.test(await read()) && /estimate/.test(await read()), await read());
  expect('slider: a wrong place says what it reads', /reads 25\.3/.test((await call('check')).msg), JSON.stringify(await call('check')));
  const bx = await p.$eval('#mt-host [data-p]', (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  const at = async (k) => { const n = F.vals.length, x = bx[0] + (bx[2] * (k + 0.5)) / n; await p.mouse.move(bx[0] + 20, bx[1] + 60); await p.mouse.down(); await p.mouse.move(x, bx[1] + 40, { steps: 5 }); await p.mouse.up(); };
  await at(2.5); expect('slider: 30 at 1030', (await now()) === 2.5 && /about 30/.test(await read()) && (await call('check')).ok, await read()); await fits('slider');
  await mount('chart', F); await call('reveal'); expect('slider: reveal is right', (await call('check')).ok && (await call('ready')));

  /* one set of numbers in three forms */
  await mount('chart', SIM[1], { free: true, figure: true }); await fits('forms bar'); await drag(0, 16); await fits('forms bar at the top'); await drag(0, SIM[1].vals[0]); const tot = await read();
  await press('Pictogram'); expect('forms: same total', (await read()) === tot && (await pics()).join() === SIM[1].vals.map((v) => v / 2).join(), await read()); await fits('forms pictogram'); await row(0, 1, 1);
  await press('Line graph'); expect('forms: a change is kept', (await vals())[0] === SIM[1].vals[0] + 1, `${await vals()}`); await drag(3, 3); await press('Bar graph'); expect('forms: and drawn', (await vals())[3] === 3); await fits('forms bar again');
  await press('Pictogram'); expect('forms: an odd piece is named or shown', /Total|Could anyone/.test(await read()));

  /* a pie chart, its edges dragged round the rim */
  const span = () => p.$$eval('#mt-host path.q:not(.w)', (e) => e.map((x) => { const n = x.getAttribute('d').match(/-?[\d.]+/g).map(Number), a = (px, py) => Math.atan2(px - n[0], n[1] - py), d = ((a(n[9], n[10]) - a(n[2], n[3])) * 180) / Math.PI; return (d + 360) % 360; }));
  const edge = async (i, f) => { const q = await p.evaluate(([i]) => { const h = document.querySelector(`#mt-host .hit[data-e="${i}"]`).getBoundingClientRect(), c = document.querySelector('#mt-host .rim').getBoundingClientRect(); return [h.left + h.width / 2, h.top + h.height / 2, c.left + c.width / 2, c.top + c.height / 2, c.width / 2]; }, [i]);
    const from = Math.atan2(q[0] - q[2], q[3] - q[1]), to = f * 2 * Math.PI; let d = to - from; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    await p.mouse.move(q[0], q[1]); await p.mouse.down(); for (let k = 1; k <= 8; k++) { const a = from + (d * k) / 8; await p.mouse.move(q[2] + q[4] * Math.sin(a), q[3] - q[4] * Math.cos(a)); } await p.mouse.up(); };
  for (const [k, cfg] of L[3].map((x, i) => [['pupils', 'day', 'money'][i], x])) {
    const T = cfg.vals.reduce((a, b) => a + b, 0), cum = cfg.vals.slice(0, -1).map((x, i) => cfg.vals.slice(0, i + 1).reduce((a, b) => a + b, 0));
    await mount('pie', cfg); expect(`pie ${k}: not ready at first`, !(await call('ready'))); await fits(`pie ${k} start`);
    await edge(0, (cum[0] + (cfg.snap || 1) * 2) / T); const c = await call('check'); expect(`pie ${k}: a wrong share is told`, (await call('ready')) && !c.ok && c.msg.length > 20 && !/undefined|NaN/.test(c.msg), JSON.stringify(c));
    for (let i = cum.length - 1; i >= 0; i--) await edge(i, cum[i] / T); for (let i = 0; i < cum.length; i++) await edge(i, cum[i] / T);
    expect(`pie ${k}: dragged to the table`, (await call('check')).ok && (await span()).every((x, i) => Math.abs(x - (cfg.vals[i] / T) * 360) < 0.6), `${await span()}`); await fits(`pie ${k} built`);
    await p.focus('#mt-host .hit[data-e="0"]'); await p.keyboard.press('ArrowRight'); expect(`pie ${k}: arrow keys`, !(await call('check')).ok); await p.keyboard.press('ArrowLeft'); expect(`pie ${k}: and back`, (await call('check')).ok);
    await edge(0, 0.97); expect(`pie ${k}: an edge pushes the others along`, (await p.$$eval('#mt-host .hit', (e) => e.map((x) => +x.getAttribute('aria-valuenow')))).every((x, i, a) => !i || x >= a[i - 1])); await fits(`pie ${k} pushed`);
    await mount('pie', cfg); await call('reveal'); expect(`pie ${k}: reveal is right`, (await call('check')).ok && (await call('ready')));
  }
  await mount('pie', SIM[3], { free: true, figure: true }); await fits('pie free'); const one = await span(); await press('Double every number');
  expect('pie: doubled, the same shape', (await span()).join() === one.join() && nums(await read())[0] === 2 * SIM[3].vals.reduce((a, b) => a + b, 0), await read());
  await press('Start again'); await click('[data-i="0"][data-d="1"]'); expect('pie: one more changes every angle', (await span()).every((x, i) => Math.abs(x - one[i]) > 0.5) && /31 pupils/.test(await read()), await read()); await fits('pie free changed');
  for (let i = 0; i < 4; i++) await times(`[data-i="${i}"][data-d="-1"]`, SIM[3].vals[i] + (i ? 0 : 1)); expect('pie: nothing left to share', /nothing yet/.test(await read()) && !/NaN/.test(await p.$eval('#mt-host', (e) => e.innerHTML)), await read());

  /* the form that answers the question */
  for (const cfg of L[4]) {
    const t = `best ${cfg.best[0]}`, press2 = (k) => click(`[data-kind="${k}"]`); await mount('chart', cfg); expect(`${t}: look at another first`, !(await call('ready'))); await fits(`${t} at first`);
    for (const k of cfg.kinds.filter((x) => !cfg.best.includes(x))) { await press2(k); await fits(`${t} as ${k}`); const c = await call('check'); expect(`${t}: ${k} is told why not`, !c.ok && c.msg === cfg.no[k], JSON.stringify(c)); }
    await press2(cfg.best[0]); expect(`${t}: right`, (await call('ready')) && (await call('check')).ok); await fits(`${t} right`); await mount('chart', cfg); await call('reveal'); expect(`${t}: reveal is right`, (await call('check')).ok && (await call('ready')));
  }

  /* a scale that starts above 0, and a picture made larger */
  const slide = (v) => p.$eval('#mt-host input[type=range]', (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const tall = () => p.$$eval('#mt-host path.b0', (e) => e.map((x) => x.getBBox().height)), Z = L[5][0]; await mount('stretch', Z); await fits('stretch at 0');
  expect('stretch: at 0 the bars are honest', !(await call('ready')) && Math.abs((await tall())[0] / (await tall())[1] - 1.3) < 0.02, `${await tall()}`);
  await slide(30); expect('stretch: not enough yet', !(await call('check')).ok && /2\.2 times/.test((await call('check')).msg), JSON.stringify(await call('check')));
  await slide(36); expect('stretch: four times', (await call('check')).ok && Math.abs((await tall())[0] / (await tall())[1] - 4) < 0.05 && /looks 4 times/.test(await read()), await read()); await fits('stretch at 36');
  await slide(38); await fits('stretch at 38'); await mount('stretch', Z); await call('reveal'); expect('stretch: reveal is right', (await call('check')).ok);
  await mount('stretch', SIM[4], { free: true, figure: true }); for (const d of SIM[4].data) { await press(d.name); for (const v of [0, d.max]) { await slide(v); await fits(`stretch ${d.name} ${v}`); const h = await tall(), a = Math.max(...d.vals), z = Math.min(...d.vals); expect(`stretch ${d.name}: true from ${v}`, Math.abs(Math.max(...h) / Math.min(...h) - (a - v) / (z - v)) < 0.06 * ((a - v) / (z - v)), `${h}`); } }
  const G = L[5][1], size = () => p.$$eval('#mt-host svg.da-svg g', (e) => e.map((x) => { const r = x.getBoundingClientRect(); return r.width * r.height; })); await mount('enlarge', G); await fits('enlarge at 2');
  expect('enlarge: twice as tall and wide is too much', !(await call('ready')) && /4 times the area, which is too much/.test((await call('check')).msg) && Math.abs((await size())[1] / (await size())[0] - 4) < 0.25, `${await size()}`);
  await slide(1.2); expect('enlarge: too little', /too little/.test((await call('check')).msg)); await slide(1.4); expect('enlarge: twice the area', (await call('check')).ok && /1\.96/.test(await read()), await read()); await fits('enlarge at 1.4');
  await mount('enlarge', G); await call('reveal'); expect('enlarge: reveal is right', (await call('check')).ok); await mount('enlarge', SIM[5], { free: true, figure: true }); await fits('enlarge free'); await slide(1); await fits('enlarge free 1'); await press('The same picture, repeated'); expect('enlarge: three of the same', (await size()).length === 4); await fits('enlarge repeated');

  /* the Simulate tab, as he finds it: every panel has something to press, drag or slide */
  await p.evaluate(() => { window.__w.destroy(); document.querySelector('#mt-host').remove(); location.hash = '#/t/m-data/simulate'; });
  await p.waitForFunction((n) => document.querySelectorAll('.da-svg, .da-raw').length >= n, SIM.length, { timeout: 20000 }).catch(() => 0);
  const live = await p.evaluate(() => [...document.querySelectorAll('.panel > .ls-fig')].map((f) => [...f.querySelectorAll('button, input, [role=slider]')].filter((e) => e.getBoundingClientRect().width > 0).length));
  expect('simulate: every panel can be used', live.length >= SIM.length && live.every((x) => x > 0), live.join());

  /* every figure of the topic, measured: heights against the scale, pictures against the key */
  const figs = await p.evaluate(() => { const T = Studio.TOPICS['m-data'], l = []; T.lessons.forEach((q) => q.screens.forEach((s, i) => s.fig && l.push([`${q.id} ${i + 1}`, s.fig]))); T.quiz.forEach((q, i) => q.fig && l.push([`quiz ${i}`, q.fig])); T.paper.forEach((q) => l.push([`paper ${q.id}`, q.fig])); return l.flatMap(([t, f]) => (f.type === 'sheet' ? f.of.map((x, k) => [`${t} ${'ab'[k]}`, x]) : [[t, f]])); });
  for (const [tag, f] of figs) {
    if (!['chart', 'tallyup', 'pie', 'stretch', 'enlarge'].includes(f.type)) continue;
    await mount(f.type, f, { figure: true }); await fits(`fig ${tag}`);
    expect(`fig ${tag}: nothing to press`, !(await p.$('#mt-host button, #mt-host .hit')));
    if (f.type === 'pie' && !f.pies && !f.tilt) { const T = f.vals.reduce((a, b) => a + b, 0), got = await span(); expect(`fig ${tag}: angles`, got.every((x, i) => Math.abs(x - (f.vals[i] / T) * 360) < 0.8), `${got}`); (f.tags || []).forEach((t, i) => { if (/^[\d.]+°$/.test(t)) expect(`fig ${tag}: ${t} is drawn`, Math.abs(parseFloat(t) - (f.vals[i] / T) * 360) < 0.01); }); }
    if (f.type === 'stretch') { const h = await tall(); expect(`fig ${tag}: bars`, h.every((x, i) => Math.abs(x / h[0] - (f.vals[i] - f.from) / (f.vals[0] - f.from)) < 0.02), `${h}`); }
    if (f.type !== 'chart') continue;
    if (f.kind === 'pict') { const got = await pics(); expect(`fig ${tag}: pictures`, got.every((x, i) => Math.abs(x - f.vals[i] / f.key.each) < 0.02), `${got}`); continue; }
    const got = await p.evaluate((kind) => { const s = document.querySelector('#mt-host svg.da-svg'), t = [...s.querySelectorAll('.t')].map((e) => [+e.textContent.replace(/\s/g, '').replace('−', '-'), +e.getAttribute('y') - 4]), v = (y) => t[0][0] + ((y - t[0][1]) / (t[t.length - 1][1] - t[0][1])) * (t[t.length - 1][0] - t[0][0]); return kind === 'bar' ? [...s.querySelectorAll('.b0, .b1')].map((e) => { const b = e.getBBox(); return v(b.y); }) : [...s.querySelectorAll('.d')].map((e) => v(+e.getAttribute('cy'))); }, f.kind);
    const want = f.sets ? f.sets.flatMap((s) => s.vals) : f.vals, tol = (f.y.to - (f.y.from || 0)) / 300;
    expect(`fig ${tag}: true to scale`, got.length === want.length && got.every((x, i) => Math.abs(x - want[i]) < tol), `${got.map((x) => x.toFixed(1))} for ${want}`);
  }

  await b.close();
  console.log(JSON.stringify({ width: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  process.exit(issues.length || errs.length ? 1 : 0);
})();
