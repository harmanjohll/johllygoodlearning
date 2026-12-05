// The measurement widgets with real pointer events and keys: sliding the ruler (drag, keys, steppers), the eye on a
// measuring cylinder (parallax above and below, then level), lowering a stone in, the balance (zero error, and zeroing
// with the beaker on), repeated readings, the displacement can, cubes of a material (density), the float tank and the
// density column.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node measuretest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `meas-${name}-${sfx}.png`) }); };

  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-physics';
    host.style.cssText = 'position:absolute;left:10px;top:10px;width:350px;z-index:9999;padding:8px;background:var(--paper)';
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'physics', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.$eval('#mt-host .nw-note:last-of-type', (e) => e.textContent);
  const readout = () => p.$eval('#mt-host .ms-read', (e) => e.innerText.replace(/\n+/g, ' | ')).catch(() => '');
  const host = () => p.$eval('#mt-host', (e) => e.innerText);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash ${JSON.stringify(d)}`); };
  // shapes inside an SVG are clipped by it, so only HTML boxes and the SVGs themselves are checked
  const wide = async (tag) => { const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).some((e) => e.getBoundingClientRect().right > h.getBoundingClientRect().right + 1); }); if (o) issues.push(`${tag}: something runs past the box`); };

  // 1. Ruler: drag it, then keys, then steppers, until zero sits under the start of the pencil.
  await mount('ruler', { from: 1.4, to: 8.6, align: true });
  let r = await call('check');
  expect('ruler: not lined up at first', !r.ok && /starts at 1\.4 cm/.test(r.msg), JSON.stringify(r));
  const band = await (await p.$('#mt-host .ms-band')).boundingBox();
  const svgBox = await (await p.$('#mt-host svg')).boundingBox();
  const unit = svgBox.width / 340 * 36; // screen pixels to 1 cm
  await p.mouse.move(band.x + 40, band.y + band.height / 2); await p.mouse.down();
  await p.mouse.move(band.x + 40 + unit * 1.0, band.y + band.height / 2, { steps: 6 }); await p.mouse.up();
  let rd = await readout();
  expect('ruler: a drag of 1 cm moves the start to 0.4 cm', /Start of the pencil \| 0\.4 cm/.test(rd), rd);
  await p.focus('#mt-host .ms-band');
  for (let k = 0; k < 3; k++) await p.keyboard.press('ArrowRight');
  rd = await readout();
  expect('ruler: three right arrows move it 3 mm', /Start of the pencil \| 0\.1 cm/.test(rd), rd);
  await p.click('#mt-host [data-d="0.1"]');
  r = await call('check');
  expect('ruler: lined up after the stepper', r.ok, JSON.stringify(r));
  expect('ruler: the note gives the length', /starts at zero.*7\.2/.test(await note()), await note());
  await dash('ruler'); await wide('ruler'); await shot('ruler');
  await mount('ruler', { from: 2, to: 7.3, obj: 'key', broken: true, static: true });
  expect('ruler: a still figure has no controls and no readout', !(await p.$('#mt-host .ms-band')) && !(await p.$('#mt-host .ms-step')) && !(await readout()));
  await shot('ruler-broken');

  // 2. Cylinder: the eye starts above; the reading is too high, then too low below, then right at eye level.
  await mount('cylinder', { level: 46, eye: 'above', goal: 'level' });
  rd = await readout();
  const hi = +rd.match(/([\d.]+) cm³/)[1];
  expect('cylinder: from above, the reading is too high', hi > 46, rd);
  r = await call('check');
  expect('cylinder: refused from above, with the reading and no answer', !r.ok && /above/.test(r.msg) && new RegExp(String(hi)).test(r.msg), JSON.stringify(r));
  for (let k = 0; k < 14; k++) await p.click('#mt-host [data-d="1"]');
  rd = await readout();
  const lo = +rd.match(/([\d.]+) cm³/)[1];
  expect('cylinder: from below, the reading is too low', lo < 46, rd);
  expect('cylinder: the note says below', /below/.test(await note()), await note());
  for (let k = 0; k < 7; k++) await p.click('#mt-host [data-d="-1"]');
  r = await call('check');
  rd = await readout();
  expect('cylinder: at eye level it reads 46', r.ok && /46 cm³/.test(rd), `${JSON.stringify(r)} ${rd}`);
  // drag the eye away and back with the grip
  const grip = await (await p.$('#mt-host .ms-grip')).boundingBox();
  await p.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2); await p.mouse.down();
  await p.mouse.move(grip.x + grip.width / 2, grip.y - 60, { steps: 5 }); await p.mouse.up();
  r = await call('check');
  expect('cylinder: dragging the eye up spoils the reading', !r.ok, JSON.stringify(r));
  await call('reveal');
  expect('cylinder: reveal puts the eye level', (await call('check')).ok);
  await dash('cylinder'); await wide('cylinder'); await shot('cylinder');

  // 3. Cylinder with a stone: the level rises by the stone's volume and falls back.
  await mount('cylinder', { level: 50, drop: { vol: 13, name: 'the stone' } }, { figure: true });
  const surf = () => p.$eval('#mt-host .surf', (e) => e.getAttribute('d'));
  const s0 = await surf();
  await p.click('#mt-host [data-drop]'); await p.waitForTimeout(50);
  const s1 = await surf();
  expect('cylinder: the stone raises the surface', s0 !== s1 && /pushes water aside/.test(await note()), await note());
  expect('cylinder: the old level is marked', !!(await p.$('#mt-host .was')));
  expect('cylinder: the button now lifts it out', /Lift the stone out/.test(await host()));
  await shot('cylinder-stone');
  await p.click('#mt-host [data-drop]'); await p.waitForTimeout(50);
  expect('cylinder: lifting it out restores the level', (await surf()) === s0);
  await mount('cylinder', { level: 50, drop: { vol: 13, name: 'the stone' }, inside: true, static: true });
  expect('cylinder: a still figure with the stone in says what happened', /displaced its own volume/.test(await note()) && !(await p.$('#mt-host [data-drop]')), await note());

  // 4. Balance: weigh the water alone. Wrong ways first.
  await mount('ebalance', { items: [{ id: 'beaker', name: 'the empty beaker', m: 62.4 }, { id: 'water', name: 'the water', m: 50, needs: 'beaker' }], goal: { val: 50, on: ['beaker', 'water'], of: ['water'] } });
  expect('balance: water cannot be poured before the beaker is on', await p.$eval('#mt-host [data-it="water"]', (e) => e.disabled));
  await p.click('#mt-host [data-it="beaker"]'); await p.click('#mt-host [data-it="water"]');
  r = await call('check');
  expect('balance: both on, not zeroed: refused, the reading named', !r.ok && /112\.4 g/.test(r.msg) && /includes the empty beaker/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-it="water"]'); await p.click('#mt-host [data-zero]'); await p.click('#mt-host [data-it="water"]');
  r = await call('check');
  const lcd = await p.$eval('#mt-host .lcdt', (e) => e.textContent);
  expect('balance: zeroed with the beaker on, then the water: 50.0 g', r.ok && lcd === '50.0 g', `${JSON.stringify(r)} ${lcd}`);
  await p.click('#mt-host [data-it="beaker"]');
  const neg = await p.$eval('#mt-host .lcdt', (e) => e.textContent);
  expect('balance: taking the beaker off reads negative, with a true minus', neg === '−62.4 g', neg);
  expect('balance: taking the beaker off takes the water too', !(await p.$eval('#mt-host [data-it="water"]', (e) => e.textContent)).includes('out'));
  await dash('ebalance'); await wide('ebalance'); await shot('ebalance');

  // 5. Balance with a zero error.
  await mount('ebalance', { items: [{ id: 'block', name: 'the block', m: 24.6 }], zero: 2.1, goal: { val: 24.6, on: ['block'], of: ['block'] } });
  expect('balance: the zero error is named', /2\.1 g\. That is a zero error/.test(await note()), await note());
  await p.click('#mt-host [data-it="block"]');
  r = await call('check');
  expect('balance: block on without zeroing is refused', !r.ok && /26\.7 g/.test(r.msg) && /with nothing on the pan/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-zero]');
  r = await call('check');
  expect('balance: zeroed with the block on is refused', !r.ok && /0\.0 g/.test(r.msg), JSON.stringify(r));
  await call('reveal');
  r = await call('check');
  expect('balance: reveal weighs the block truly', r.ok && (await p.$eval('#mt-host .lcdt', (e) => e.textContent)) === '24.6 g', JSON.stringify(r));
  await shot('balance-zero');

  // 6. Dots: one reading each, then five.
  await mount('readings', { truth: 50, unit: 'g', sets: [{ name: 'Balance A', vals: [52.1, 52.0, 52.1, 52.2, 52.1] }, { name: 'Balance B', vals: [49.2, 50.9, 50.3, 49.6, 50.0] }] }, { figure: true });
  expect('dots: one reading each at first', (await p.$$('#mt-host circle.dot')).length === 2);
  for (let k = 0; k < 4; k++) await p.click('#mt-host [data-more]');
  expect('dots: five readings each after measuring again', (await p.$$('#mt-host circle.dot')).length === 10);
  expect('dots: the button stops at five', await p.$eval('#mt-host [data-more]', (e) => e.disabled));
  const listT = await p.$eval('#mt-host .ms-list', (e) => e.innerText);
  expect('dots: the readings are listed', /52\.1, 52\.0, 52\.1, 52\.2, 52\.1/.test(listT), listT);
  await dash('readings'); await wide('readings'); await shot('readings');

  // 7. The displacement can.
  await mount('eureka', { vol: 36, name: 'the stone' }, { figure: true });
  const before = (await p.$$('#mt-host svg')).length === 2 && !(await p.$eval('#mt-host svg:last-of-type', (e) => e.innerHTML)).includes('class="surf"');
  expect('eureka: two drawings, and the cylinder empty before', before);
  await p.click('#mt-host [data-drop]'); await p.waitForTimeout(80);
  const after = await p.$$eval('#mt-host svg', (s) => s[1].innerHTML.includes('class="surf"'));
  expect('eureka: water collected after', after && /pushed out of the can/.test(await note()), await note());
  expect('eureka: the button is spent', await p.$eval('#mt-host [data-drop]', (e) => e.disabled));
  await dash('eureka'); await wide('eureka'); await shot('eureka');

  // 8. Cubes of a material: make 15.8 g.
  await mount('densblocks', { mats: ['wood', 'aluminium', 'iron'], goal: { mass: 15.8 } });
  await p.click('#mt-host [data-n="1"]');
  expect('cubes: one more cube says so', /One more cube: 1 cm³ more volume and 0\.5 g more mass/.test(await note()), await note());
  r = await call('check');
  expect('cubes: 1.0 g of wood refused', !r.ok && /That is 1\.0 g/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-mat="iron"]');
  expect('cubes: iron readout', /Mass \| 15\.8 g \| Mass ÷ volume \| 7\.9 g\/cm³/.test(await readout()), await readout());
  r = await call('check'); expect('cubes: 15.8 g of iron accepted', r.ok, JSON.stringify(r));
  await p.click('#mt-host [data-mat="wood"]'); await call('reveal');
  expect('cubes: reveal makes two iron cubes', /iron \| Volume \| 2 cm³ \| Mass \| 15\.8 g/.test(await readout()), await readout());
  await call('lock'); await p.evaluate(() => window.__w.lock(true));
  expect('cubes: locked', await p.$eval('#mt-host [data-n="1"]', (e) => e.disabled));
  await dash('densblocks'); await wide('densblocks'); await shot('densblocks');

  // 9. The float tank: neither mass nor volume decides.
  await mount('floattank', {}, { figure: true });
  expect('tank: asks for something first', /Choose something/.test(await note()), await note());
  await p.click('#mt-host [data-thing="brick"]');
  expect('tank: the brick sinks', /brick sinks/.test(await note()), await note());
  await p.click('#mt-host [data-thing="block"]');
  expect('tank: the block floats half under', /block floats, with about 5 tenths/.test(await note()), await note());
  expect('tank: densities shown', /wooden block \| 0\.50 g\/cm³ \| Density of the water \| 1\.00 g\/cm³/.test(await readout()), await readout());
  await p.click('#mt-host [data-thing="cork"]');
  expect('tank: the cork floats high', /cork floats, with about 2 tenths/.test(await note()), await note());
  await p.click('#mt-host [data-thing="ball"]');
  expect('tank: the light steel ball sinks', /steel ball sinks/.test(await note()), await note());
  await dash('floattank'); await wide('floattank'); await shot('floattank');

  // 10. The egg: make it float.
  await mount('floattank', { things: ['egg'], liquids: ['water', 'salt'], start: 'egg', goal: { thing: 'egg', floats: true } });
  expect('egg: sinks in water at first', /egg sinks/.test(await note()), await note());
  r = await call('check'); expect('egg: refused in water', !r.ok && /sinks in water/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-liq="salt"]');
  r = await call('check'); expect('egg: floats in salty water', r.ok && /egg floats/.test(await note()), JSON.stringify(r) + await note());
  await p.click('#mt-host [data-liq="water"]'); await call('reveal');
  r = await call('check'); expect('egg: reveal floats it', r.ok, JSON.stringify(r));
  await dash('egg'); await wide('egg'); await shot('egg');

  // 11. The density column: rest the bead in the middle.
  await mount('column', { liquids: ['oil', 'water', 'honey'], things: ['cork', 'bead', 'nut'], goal: { thing: 'bead' } });
  r = await call('check'); expect('column: asks for the bead', !r.ok && /Drop the plastic bead in/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-thing="bead"]');
  r = await call('check'); expect('column: empty cylinder', !r.ok && /empty cylinder/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-liq="oil"]');
  r = await call('check'); expect('column: sinks through oil alone', !r.ok && /every liquid in the cylinder is less dense/.test(r.msg), JSON.stringify(r));
  await p.click('#mt-host [data-liq="honey"]');
  expect('column: honey goes under the oil', /honey sinks to the bottom, under the cooking oil/.test(await note()), await note());
  r = await call('check'); expect('column: bead between oil and honey', r.ok, JSON.stringify(r));
  await p.click('#mt-host [data-liq="water"]');
  expect('column: water settles in the middle', /water sinks below the cooking oil and stays on the honey/.test(await note()), await note());
  await p.click('#mt-host [data-thing="cork"]');
  expect('column: the cork floats on top', /cork floats on top of the cooking oil/.test(await note()), await note());
  await p.click('#mt-host [data-thing="nut"]');
  expect('column: the nut sinks to the bottom', /nut sinks through every layer/.test(await note()), await note());
  expect('column: used buttons are spent', await p.$eval('#mt-host [data-liq="oil"]', (e) => e.disabled));
  await shot('column');
  await p.click('#mt-host [data-empty]');
  expect('column: emptied', (await p.$$eval('#mt-host svg rect', (x) => x.length)) === 0);
  await call('reveal'); r = await call('check'); expect('column: reveal works', r.ok, JSON.stringify(r));
  await dash('column'); await wide('column');

  console.log(issues.length || errs.length ? 'measure widgets FAIL' : 'measure widgets OK');
  console.log(JSON.stringify({ W, DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
