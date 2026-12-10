// The electrical systems widgets, with real taps: circuit (series and parallel; parts chosen for a
// dashed slot, switches opened and closed by tap and by key, the ammeter moved, the voltmeter placed
// across a lamp and the battery, cells and a variable resistor on steppers, resistors swapped, a
// voltmeter put in series, a short circuit, hidden ammeter readings, the task checks and reveal, the
// static figure, moving charge when motion is allowed) and symbols (names and letters).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another.
// usage: node circuittest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `ck-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-physics';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'physics', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent.replace(/[\u00a0\u202f]/g, ' ')).catch(() => '');
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ').replace(/[\u00a0\u202f]/g, ' ')).catch(() => '');
  const drawn = () => p.$eval('#mt-host svg', (e) => [...e.querySelectorAll('text')].map((t) => t.textContent.trim()).filter(Boolean).join(' ').replace(/[\u00a0\u202f]/g, ' ')).catch(() => '');
  const tap = (k) => p.locator(`#mt-host [data-k="${k}"]`).first().click().then(() => p.waitForTimeout(30));
  const put = (c) => p.locator(`#mt-host [data-c="${c}"]`).first().click().then(() => p.waitForTimeout(30));
  const step = (label) => p.locator(`#mt-host button[aria-label="${label}"]`).first().click().then(() => p.waitForTimeout(30));
  const stepOff = (label) => p.locator(`#mt-host button[aria-label="${label}"]`).first().isDisabled();
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const wide = async (tag) => {
    const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'), R = h.getBoundingClientRect(); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4); });
    if (o.length) issues.push(`${tag}: runs past the widget ${JSON.stringify(o)}`);
  };
  // labels against labels, and labels against the glow of a lit lamp (which would hide them)
  const overlap = async (tag) => {
    const o = await p.evaluate(() => {
      const res = [];
      document.querySelectorAll('#mt-host svg').forEach((svg) => {
        const S = svg.getBoundingClientRect();
        const t = [...svg.querySelectorAll('text')].filter((e) => e.textContent.trim() && !e.classList.contains('ck-m')).map((e) => ({ s: e.textContent.trim(), r: e.getBoundingClientRect() }));
        t.forEach((a) => { if (a.r.left < S.left - 1 || a.r.right > S.right + 1 || a.r.top < S.top - 1 || a.r.bottom > S.bottom + 1) res.push(`${a.s} leaves the drawing`); });
        for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
          const a = t[i].r, c = t[j].r;
          const x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
          if (x > 1.5 && y > 3) res.push(`${t[i].s} / ${t[j].s}`);
        }
        svg.querySelectorAll('.ck-glow').forEach((g) => {
          const r = g.getBoundingClientRect(), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, rad = r.width / 2;
          t.forEach((a) => {
            const nx = Math.max(a.r.left, Math.min(cx, a.r.right)), ny = Math.max(a.r.top + 3, Math.min(cy, a.r.bottom - 2));
            if (Math.hypot(nx - cx, ny - cy) < rad - 2) res.push(`${a.s} under a glow`);
          });
        });
      });
      return res.slice(0, 4);
    });
    if (o.length) issues.push(`${tag}: labels overlap ${JSON.stringify(o)}`);
  };
  const all = async (tag) => { await dash(tag); await wide(tag); await overlap(tag); await shot(tag.replace(/[^a-z0-9]+/gi, '-')); };

  // 1. series: build it from a gap, a lamp chosen for a slot, the switch closed by a tap
  await mount('circuit', { layout: 'series', cells: 2, parts: { tl: 'sw', r: 'gap' }, edit: ['r'], choices: ['wire', 'gap', 'lamp'], goal: { need: { lamp: 1, sw: 1 }, allOn: true, closed: true } });
  expect('series: starts broken', /break in the circuit/.test(await note()), await note());
  let c = await call('check');
  expect('series: no lamp named', c && !c.ok && /needs one lamp and one switch/.test(c.msg || ''), JSON.stringify(c));
  expect('series: one slot, chips shown', await p.locator('#mt-host [data-c="lamp"]').count() === 1);
  await put('lamp');
  expect('series: lamp goes in', /A lamp goes in/.test(await note()), await note());
  c = await call('check');
  expect('series: switch still open', c && !c.ok && /still off|still open/.test(c.msg || ''), JSON.stringify(c));
  await all('series open');
  await tap('tl');
  expect('series: switch closed by tap', /The switch is closed/.test(await note()) && /0\.50 A/.test(await note()), await note());
  expect('series: lamp lit', /Lamp \| (bright|dim)/.test(await readout()), await readout());
  expect('series: lamp glows', await p.locator('#mt-host .ck-glow').count() === 1);
  c = await call('check');
  expect('series: checks', c && c.ok, JSON.stringify(c));
  await all('series closed');
  // the switch by key
  await p.locator('#mt-host [data-k="tl"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(30);
  expect('series: switch opened by Enter', /opened, breaking the circuit/.test(await note()), await note());
  expect('series: focus stays on the switch', await p.evaluate(() => document.activeElement && document.activeElement.dataset.k === 'tl'));
  await p.keyboard.press(' '); await p.waitForTimeout(30);
  expect('series: switch closed by Space', /The switch is closed/.test(await note()), await note());
  await put('gap');
  expect('series: lamp out leaves a gap', /taken out, leaving a gap/.test(await note()) && /break in the circuit/.test(await note()), await note());
  await call('lock');
  await p.evaluate(() => window.__w.lock(true));
  expect('series: chips locked', await p.locator('#mt-host [data-c="lamp"]').isDisabled());
  expect('series: no tap targets when locked', await p.locator('#mt-host .ck-hit').count() === 0);

  // 2. two lamps in series, the ammeter moved, the same current everywhere
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'lamp', tl: 'amm' }, names: { r: 'P', bl: 'Q' }, moveA: true, goal: { seenA: 3 }, solution: { seenA: ['tl', 'br', 'l'] } });
  expect('ammeter: not ready at one place', !(await call('ready')));
  let r = await readout();
  expect('ammeter: 0.25 A with two lamps', /Ammeter \| 0\.25 A/.test(r), r);
  expect('ammeter: sockets on the wires', await p.locator('#mt-host .ck-sock').count() === 2, String(await p.locator('#mt-host .ck-sock').count()));
  await tap('br');
  expect('ammeter: moved', /ammeter is moved/.test(await note()) && /Ammeter \| 0\.25 A/.test(await readout()), await note());
  expect('ammeter: ready after a move', await call('ready'));
  c = await call('check');
  expect('ammeter: one more place', c && !c.ok && /one more place/.test(c.msg || ''), JSON.stringify(c));
  await all('ammeter br');
  await tap('l');
  expect('ammeter: still 0.25 A on the left', /Ammeter \| 0\.25 A/.test(await readout()), await readout());
  c = await call('check');
  expect('ammeter: three places checks', c && c.ok, JSON.stringify(c));
  await all('ammeter l');
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'lamp', tl: 'amm' }, moveA: true, goal: { seenA: 3 }, solution: { seenA: ['tl', 'br', 'l'] } });
  await call('reveal');
  c = await call('check');
  expect('ammeter: reveal satisfies', c && c.ok, JSON.stringify(c));

  // 3. the voltmeter across a lamp, then the battery
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'lamp' }, names: { r: 'P', bl: 'Q' }, moveV: true, goal: { seenV: ['lamp', 'cell'] }, solution: { seenV: ['r', 'cell'] } });
  expect('voltmeter: not ready before a place', !(await call('ready')));
  await tap('r');
  expect('voltmeter: across lamp P', /across lamp P/.test(await note()) && /across lamp P \| 1\.50 V/.test(await readout()), (await note()) + ' ' + (await readout()));
  c = await call('check');
  expect('voltmeter: now the battery', c && !c.ok && /across the battery/.test(c.msg || ''), JSON.stringify(c));
  await all('voltmeter lamp P');
  await tap('bl');
  expect('voltmeter: across lamp Q', /across lamp Q \| 1\.50 V/.test(await readout()), await readout());
  await all('voltmeter lamp Q');
  await tap('cell');
  expect('voltmeter: across the battery', /across the battery \| 3\.00 V/.test(await readout()), await readout());
  c = await call('check');
  expect('voltmeter: checks', c && c.ok, JSON.stringify(c));
  await all('voltmeter battery');
  // a voltmeter over every slot that can hold a part, in both layouts, without labels colliding
  for (const k of ['tl', 'r', 'br', 'bl', 'l']) {
    const parts = { tl: 'lamp', r: 'res:10', br: 'lamp', bl: 'sw', l: 'swc' };
    await mount('circuit', { layout: 'series', cells: 3, parts, names: { tl: 'P', br: 'Q', bl: 'S1', l: 'S2' }, v: k });
    await all(`voltmeter series ${k}`);
  }
  for (const k of ['m', 'a1', 'a2', 'b1', 'b2']) {
    const parts = { m: 'swc', a1: 'lamp', a2: 'amm', b1: 'lamp', b2: 'swc' };
    if (k === 'a2') parts.a2 = 'res:5';
    await mount('circuit', { layout: 'parallel', cells: 3, parts, names: { m: 'S1', a1: 'P', b1: 'Q', b2: 'S2' }, v: k });
    await all(`voltmeter parallel ${k}`);
  }

  // 4. a voltmeter in series stops the current
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'volt' }, static: true }, { figure: true });
  expect('in series: almost no current', /voltmeter is in series/.test(await p.evaluate(() => document.querySelector('#mt-host svg').getAttribute('aria-label'))));
  expect('in series: reads the battery', /Voltmeter, in series \| 3\.00 V/.test(await readout()) && /Lamp \| off/.test(await readout()), await readout());
  expect('static: no tap targets, no note', await p.locator('#mt-host .ck-hit').count() === 0 && await p.locator('#mt-host .nw-note').count() === 0);
  await all('voltmeter in series');

  // 5. cells on a stepper
  await mount('circuit', { layout: 'series', cells: 1, parts: { r: 'lamp', tl: 'amm' }, cellsCtl: [1, 4], goal: { amps: { gt: 0.25 } } });
  expect('cells: one cell, 0.25 A', /Cell \| 1\.5 V/.test(await readout()) && /Ammeter \| 0\.25 A/.test(await readout()), await readout());
  c = await call('check');
  expect('cells: no larger yet', c && !c.ok && /no larger/.test(c.msg || ''), JSON.stringify(c));
  expect('cells: fewer is off at one', await stepOff('One cell fewer'));
  await step('One more cell');
  expect('cells: two cells, 0.50 A', /Battery \| 3\.0 V/.test(await readout()) && /Ammeter \| 0\.50 A/.test(await readout()) && /2 cells in series: 3\.0 V/.test(await note()), (await readout()) + ' ' + (await note()));
  await step('One more cell'); await step('One more cell');
  expect('cells: four cells, 1.00 A', /Battery \| 6\.0 V/.test(await readout()) && /Ammeter \| 1\.00 A/.test(await readout()), await readout());
  expect('cells: more is off at four', await stepOff('One more cell'));
  c = await call('check');
  expect('cells: checks', c && c.ok, JSON.stringify(c));
  await all('cells four');

  // 6. resistors swapped: 5, 10 and 20 ohms on 3 V
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'res:10', tl: 'amm' }, edit: ['r'], choices: ['res:5', 'res:10', 'res:20'], goal: { amps: { min: 0.15 } } });
  expect('resistor: 10 ohms, 0.30 A', /Ammeter \| 0\.30 A/.test(await readout()), await readout());
  c = await call('check');
  expect('resistor: a smaller current exists', c && !c.ok && /Another choice gives a smaller current/.test(c.msg || ''), JSON.stringify(c));
  await put('res:5');
  expect('resistor: 5 ohms, 0.60 A', /Ammeter \| 0\.60 A/.test(await readout()) && /in place of the 10 Ω resistor/.test(await note()), (await readout()) + ' ' + (await note()));
  await put('res:20');
  expect('resistor: 20 ohms, 0.15 A', /Ammeter \| 0\.15 A/.test(await readout()), await readout());
  expect('resistor: value drawn', /20 Ω/.test(await drawn()), await drawn());
  c = await call('check');
  expect('resistor: checks', c && c.ok, JSON.stringify(c));
  await all('resistor 20');

  // 7. a variable resistor to make 0.20 A (9 ohms with a 6 ohm lamp on 3 V)
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'var', tl: 'amm' }, var: 0, varMax: 30, goal: { amps: { value: 0.2, tol: 0.005 } }, solution: { var: 9 } });
  expect('var: 0 ohms, 0.50 A', /Ammeter \| 0\.50 A/.test(await readout()), await readout());
  c = await call('check');
  expect('var: too large', c && !c.ok && /too large/.test(c.msg || ''), JSON.stringify(c));
  for (let i = 0; i < 12; i++) await step('More resistance');
  c = await call('check');
  expect('var: too small at 12', c && !c.ok && /too small/.test(c.msg || ''), JSON.stringify(c));
  for (let i = 0; i < 3; i++) await step('Less resistance');
  expect('var: 9 ohms, 0.20 A', /Ammeter \| 0\.20 A/.test(await readout()) && /9 Ω/.test(await drawn()), (await readout()) + ' ' + (await drawn()));
  c = await call('check');
  expect('var: checks', c && c.ok, JSON.stringify(c));
  await all('var nine');
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'var', tl: 'amm' }, var: 0, goal: { amps: { value: 0.2 } }, solution: { var: 9 } });
  await call('reveal');
  c = await call('check');
  expect('var: reveal sets 9 ohms', c && c.ok && /9 Ω/.test(await drawn()), JSON.stringify(c));

  // 8. parallel: two lamps, each switch, a branch broken, the battery current doubled
  await mount('circuit', { layout: 'parallel', cells: 2, parts: { m: 'swc', a1: 'lamp', b1: 'lamp', b2: 'sw', a2: 'amm' }, names: { m: 'S1', a1: 'P', b1: 'Q', b2: 'S2' }, goal: { on: ['a1', 'b1'] }, flow: true });
  expect('parallel: lower branch broken', /lower branch is broken/.test(await note()), await note());
  c = await call('check');
  expect('parallel: Q still off', c && !c.ok && /Lamp Q is still off/.test(c.msg || ''), JSON.stringify(c));
  expect('parallel: branch ammeter 0.50 A', /Ammeter \| 0\.50 A/.test(await readout()), await readout());
  expect('parallel: reduced motion keeps still chevrons', await p.locator('#mt-host .ck-chev').count() > 0 && await p.locator('#mt-host .ck-dot').count() > 0);
  await all('parallel S2 open');
  await tap('b2');
  expect('parallel: S2 closed', /switch S2 is closed/.test(await note()) && /1\.00 A/.test(await note()), await note());
  expect('parallel: branch ammeter still 0.50 A', /Ammeter \| 0\.50 A/.test(await readout()), await readout());
  c = await call('check');
  expect('parallel: checks', c && c.ok, JSON.stringify(c));
  await all('parallel both');
  await tap('m');
  expect('parallel: S1 opens everything', /break in the circuit/.test(await note()) && /Lamp P \| off/.test(await readout()), (await note()) + ' ' + (await readout()));
  await all('parallel S1 open');

  // 9. a short circuit, and an ammeter reading hidden
  await mount('circuit', { layout: 'parallel', cells: 2, parts: { a1: 'lamp' } }, { free: true });
  expect('short: named', /Short circuit/.test(await note()), await note());
  expect('short: no number shown for the current', !/Infinity|NaN/.test((await readout()) + (await drawn()) + (await note())), (await readout()) + ' ' + (await drawn()));
  await all('short');
  await mount('circuit', { layout: 'parallel', cells: 2, parts: { m: 'amm', a1: 'lamp', a2: 'amm', b1: 'lamp', b2: 'amm' }, names: { m: 'A1', a2: 'A2', b2: 'A3' }, hideA: ['b2'], static: true }, { figure: true });
  r = await readout();
  expect('hidden: A3 is a question mark', /Ammeter A3 \| \?/.test(r) && /Ammeter A1 \| 1\.00 A/.test(r) && /Ammeter A2 \| 0\.50 A/.test(r), r);
  expect('hidden: drawn as a question mark', /A3\s+\?/.test(await drawn()) && !/A3\s+0\.50/.test(await drawn()), await drawn());
  await all('hidden');
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'blown' }, names: { r: 'P', bl: 'Q' }, static: true }, { figure: true });
  expect('broken lamp: both off', /Lamp P \| off/.test(await readout()) && /Lamp Q \| broken/.test(await readout()), await readout());
  await all('broken lamp');

  // 10. moving charge when motion is allowed
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await mount('circuit', { layout: 'series', cells: 2, parts: { r: 'lamp' }, flow: true }, { free: true });
  const at = () => p.$eval('#mt-host .ck-dot', (e) => `${e.getAttribute('cx')},${e.getAttribute('cy')}`).catch(() => '');
  const a0 = await at(); await p.waitForTimeout(300); const a1 = await at();
  expect('flow: the dots move', a0 && a1 && a0 !== a1, `${a0} ${a1}`);
  await p.evaluate(() => window.__w.destroy());
  await p.emulateMedia({ reducedMotion: 'reduce' });

  // 11. symbols, named and lettered
  await mount('symbols', {});
  const own = (d) => d.map((x) => [...x.childNodes].filter((n) => n.nodeName.toLowerCase() !== 'svg').map((n) => n.textContent).join('').trim());
  const names = await p.$$eval('#mt-host .ck-sym > div', own);
  expect('symbols: nine named', names.length === 9 && names.includes('variable resistor') && names.includes('voltmeter'), JSON.stringify(names));
  expect('symbols: plus on the cell and battery', await p.$$eval('#mt-host .ck-sym svg', (s) => s.filter((x) => /\+/.test(x.textContent)).length) === 2);
  await all('symbols');
  await mount('symbols', { items: ['var', 'amm', 'sw', 'volt'], letters: true });
  const lets = await p.$$eval('#mt-host .ck-sym > div', own);
  expect('symbols: lettered P to S', JSON.stringify(lets) === '["P","Q","R","S"]', JSON.stringify(lets));
  expect('symbols: letters hide the names', !(await p.evaluate(() => document.querySelector('#mt-host').innerText)).includes('voltmeter'));
  await all('symbols letters');

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
