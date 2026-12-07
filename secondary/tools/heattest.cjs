// The heat transfer widgets, with real clicks: the block in water (heat flows from hotter to cooler; make
// it flow into the block), the wax race along four rods, the particles passing on vibration in a metal and
// a nonmetal, convection (steer the dye; place a heater and an air conditioner), and the cans of
// radiation.js (which surface cools and warms fastest; set up a fair test), and the vacuum flask and
// solar water heater of insulate.js, and the ball and ring and bimetallic strip of expand.js.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node heattest.cjs [width] [--dark] [--shots] [--motion]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots'), MOTION = process.argv.includes('--motion');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: MOTION ? 'no-preference' : 'reduce' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  if (!(await p.evaluate(() => !!Studio.widgets.mixheat))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/heat.js') });
  if (!(await p.evaluate(() => !!Studio.widgets.cans))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/radiation.js') });
  if (!(await p.evaluate(() => !!Studio.widgets.flask))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/insulate.js') });
  if (!(await p.evaluate(() => !!Studio.widgets.ballring))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/expand.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}${MOTION ? '-motion' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `heat-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-physics';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'physics', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent.replace(/\u00a0/g, ' ')).catch(() => '');
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\u00a0/g, ' ').replace(/\s*\n+\s*/g, ' | ')).catch(() => '');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => e.className && e.className.baseVal !== undefined ? e.tagName : `${e.tagName}.${e.className}`).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      return { wide, small };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
  };

  /* mixheat: heat flows from the hotter block into the cooler water */
  await mount('mixheat', { goal: { into: 'block' } });
  expect('mixheat: not ready before the block goes in', !(await call('ready')));
  expect('mixheat: starts 80 °C and 20 °C, with kelvin', /Block \| 80 °C \(353 K\) \| Water \| 20 °C \(293 K\) \| Heat flows \| none yet/.test(await readout()), await readout());
  await shot('mix-start'); await fits('mixheat'); await dash('mixheat');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(6500);
  expect('mixheat: both end at 35 °C', /Block \| 35 °C \(308 K\) \| Water \| 35 °C \(308 K\) \| Heat flows \| none: the same temperature/.test(await readout()), await readout());
  expect('mixheat: says heat flowed from the block', /from the hotter block into the cooler water until both were at 35 °C/.test(await note()), await note());
  expect('mixheat: ready after the run', await call('ready'));
  let c = await call('check'); expect('mixheat: heat into the water is not into the block', c && !c.ok && /into the water/.test(c.msg), JSON.stringify(c));
  await shot('mix-end'); await dash('mixheat end');
  await click('[data-b=go]');
  expect('mixheat: lifting out restores the start', /Block \| 80 °C/.test(await readout()), await readout());
  await times('.fc-step >> nth=0 >> [data-d="-1"]', 7);
  expect('mixheat: block set to 10 °C', /Block \| 10 °C \(283 K\)/.test(await readout()), await readout());
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(6500);
  expect('mixheat: a 10 °C block in 20 °C water ends at 18 °C', /Block \| 18 °C \(291 K\) \| Water \| 18 °C/.test(await readout()), await readout());
  c = await call('check'); expect('mixheat: a colder block passes', c && c.ok, JSON.stringify(c));
  await mount('mixheat', { goal: { into: 'block' } }); await call('reveal');
  c = await call('check'); expect('mixheat: reveal passes, at 50 °C', c && c.ok && /Block \| 50 °C/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('mixheat', { block: 90, water: 30, static: true, at: 'end' });
  expect('mixheat: static has no buttons', !(await p.$('#mt-host button')) && /45 °C/.test(await readout()), await readout());
  await mount('mixheat', { block: 80, water: 20, vary: [], goal: { run: true } });
  expect('mixheat: no steppers when vary is empty', !(await p.$('#mt-host .fc-step')) && /^Lower the block into the water\.$/.test(await note()), await note());

  /* rods: the wax race */
  await mount('rods', { goal: { all: true } });
  expect('rods: not ready before heating', !(await call('ready')));
  await shot('rods-start'); await fits('rods'); await dash('rods');
  expect('rods: copper drops its last bead at about 46 s', await p.evaluate(() => Math.round(Studio.rodMelt('copper', 8))) === 46);
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(12500);
  expect('rods: after 5 minutes, metals all fall and glass none', /copper \| 4 of 4 beads fallen \| aluminium \| 4 of 4 beads fallen \| iron \| 4 of 4 beads fallen \| glass \| 0 of 4 beads fallen/.test(await readout()), await readout());
  expect('rods: the summary names each rod', /After 5 minutes.*copper, all four \(the last at 46 s\).*glass, none/.test(await note()), await note());
  c = await call('check'); expect('rods: passes once a rod has dropped all four', (await call('ready')) && c && c.ok, JSON.stringify(c));
  await shot('rods-end'); await dash('rods end');
  await click('[data-b=go]');
  expect('rods: Start again cools the rods', /Time heated \| 0 s/.test(await readout()), await readout());

  /* vibes: particles pass the vibration along */
  await mount('vibes', { mats: true, goal: { both: true } });
  await shot('vibes-start'); await fits('vibes'); await dash('vibes');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5500);
  expect('vibes: the metal passes it all the way along', /all the way along/.test(await note()), await note());
  c = await call('check'); expect('vibes: one material is not both', c && !c.ok && /other material/.test(c.msg), JSON.stringify(c));
  await click('[data-b=go]'); await click('[data-m=nonmetal]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5500);
  expect('vibes: the nonmetal passes it only a short way', /only a short way along: the far end is still at 30 °C/.test(await note()), await note());
  c = await call('check'); expect('vibes: both materials pass', (await call('ready')) && c && c.ok, JSON.stringify(c));
  await shot('vibes-nonmetal');

  /* convect: steer the dye */
  await mount('convect', { heat: 'left', goal: { rise: 'right' } });
  await shot('water-start'); await fits('convect water'); await dash('convect water');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  expect('convect: heated at the left, the dye rises on the left', /rises on the left, sinks on the right/.test(await readout()), await readout());
  c = await call('check'); expect('convect: rising on the left is not on the right', c && !c.ok && /left corner/.test(c.msg), JSON.stringify(c));
  await click('[data-s=right]');
  expect('convect: moving the flame resets the run', !(await call('ready')));
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  c = await call('check'); expect('convect: the right corner passes', c && c.ok && /rises on the right/.test(await readout()), JSON.stringify(c) + (await readout()));
  await shot('water-right'); await dash('convect right');
  await click('[data-b=go]'); await click('[data-s=none]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  expect('convect: no flame, the dye only spreads', /spreads slowly where it is/.test(await readout()), await readout());

  /* convect: place a heater, then an air conditioner */
  await mount('convect', { fluid: 'room', device: 'heater', place: 'high', goal: { warm: true } });
  expect('room: only the place chips in the task', !(await p.$('#mt-host [data-d]')) && !!(await p.$('#mt-host [data-p]')));
  await shot('room-start'); await fits('room'); await dash('room');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  c = await call('check'); expect('room: a heater high leaves the floor cold', c && !c.ok && /ceiling/.test(c.msg) && /warm at the ceiling, cold at the floor/.test(await readout()), JSON.stringify(c) + (await readout()));
  await click('[data-p=low]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  c = await call('check'); expect('room: a heater low warms the room', c && c.ok && /warmed all through/.test(await readout()), JSON.stringify(c) + (await readout()));
  await shot('room-warm'); await dash('room warm');
  await mount('convect', { fluid: 'room', device: 'cooler', place: 'low', goal: { cool: true } });
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(5000);
  c = await call('check'); expect('room: an air conditioner low leaves the top hot', c && !c.ok && /sinks/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  c = await call('check'); expect('room: reveal puts the air conditioner high', c && c.ok && /high, near the ceiling/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('convect', { fluid: 'room' }, { free: true });
  expect('room: Simulate shows the device chips', !!(await p.$('#mt-host [data-d=cooler]')));
  await mount('convect', {}, { free: true });
  expect('convect: Simulate shows the flame chips', !!(await p.$('#mt-host [data-s=mid]')));

  /* cans: which surfaces give out and take in radiation fastest */
  await mount('cans', { goal: { run: true } });
  expect('cans: not ready before the clock starts', !(await call('ready')));
  expect('cans: three cans at 80 °C', /Dull black \| 80 °C \| Dull silver \| 80 °C \| Shiny silver \| 80 °C \| Time \| 0 min/.test(await readout()), await readout());
  await shot('cans-start'); await fits('cans'); await dash('cans');
  expect('cans: the model leaves dull black at 62 °C after 30 minutes', await p.evaluate(() => Math.round(Studio.canTemp('black', 80, 30))) === 62);
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(7000);
  expect('cans: black cools most, shiny least', /Dull black \| 62 °C, fell 18 °C \| Dull silver \| 68 °C, fell 12 °C \| Shiny silver \| 71 °C, fell 9 °C \| Time \| 30 min/.test(await readout()), await readout());
  expect('cans: the note names the coolest and warmest', /dull black can was coolest, at 62 °C, and the shiny silver can warmest, at 71 °C/.test(await note()), await note());
  let k = await call('check'); expect('cans: passes after a run', (await call('ready')) && k && k.ok, JSON.stringify(k));
  await shot('cans-end'); await dash('cans end');

  await mount('cans', { mode: 'sun', goal: { run: true } });
  await fits('cans sun'); await dash('cans sun');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(7000);
  expect('cans: in sunlight black warms most', /Dull black \| 40 °C, rose 10 °C \| Dull silver \| 35 °C, rose 5 °C \| Shiny silver \| 31 °C, rose 1 °C \| Time \| 60 min/.test(await readout()), await readout());
  expect('cans: the sunlight note says shiny reflects', /warmed most, to 40 °C.*reflects most of it away/.test(await note()), await note());
  await shot('cans-sun');

  await mount('cans', { cans: [{ s: 'black', t0: 80 }, { s: 'shiny', t0: 60 }], edit: true, goal: { fair: 'surface' } });
  await fits('cans fair'); await dash('cans fair');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(7000);
  expect('cans: two differences are named', /differ in two ways/.test(await note()), await note());
  k = await call('check'); expect('cans: unequal starts are not fair', k && !k.ok && /different temperatures/.test(k.msg), JSON.stringify(k));
  await click('[data-b=go]');
  expect('cans: Start again clears the run', !(await call('ready')) && /Time \| 0 min/.test(await readout()), await readout());
  await click('[data-c="1"]'); await times('.fc-step [data-d="1"]', 2);
  expect('cans: the right can now starts at 80 °C', /Shiny silver \| 80 °C/.test(await readout()), await readout());
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(7000);
  k = await call('check'); expect('cans: equal starts with different surfaces pass', k && k.ok && /coolest/.test(await note()), JSON.stringify(k) + (await note()));
  await shot('cans-fair');
  await mount('cans', { cans: [{ s: 'black', t0: 80 }, { s: 'shiny', t0: 60 }], edit: true, goal: { fair: 'surface' } }); await call('reveal');
  k = await call('check'); expect('cans: reveal keeps the shiny can and evens the starts', k && k.ok && /Shiny silver \| 71 °C/.test(await readout()), JSON.stringify(k) + (await readout()));

  await mount('cans', { cans: [{ s: 'black', t0: 80 }, { s: 'black', t0: 80 }], edit: true, goal: { fair: 'start' } });
  await click('[data-b=go]');
  k = await call('check'); expect('cans: equal starts cannot test the start', k && !k.ok && /same temperature/.test(k.msg), JSON.stringify(k));
  await click('[data-b=go]'); await click('[data-c="1"]'); await times('.fc-step [data-d="-1"]', 3);
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(7000);
  k = await call('check'); expect('cans: same surface, different starts pass', k && k.ok, JSON.stringify(k));
  expect('cans: the hotter can falls further', /Left: dull black \| 62 °C, fell 18 °C \| Right: dull black \| 43 °C, fell 7 °C/.test(await readout()) && /started at 80 °C fell 7 °C, but the one that started at 50 °C fell only 3 °C/.test(await note()), (await readout()) + ' / ' + (await note()));
  await click('[data-b=go]'); await click('[data-s=shiny]'); await click('[data-b=go]');
  k = await call('check'); expect('cans: a changed surface spoils the start test', k && !k.ok && /different surfaces/.test(k.msg), JSON.stringify(k));

  await mount('cans', {}, { free: true });
  expect('cans: Simulate shows the can and surface chips, without white', !!(await p.$('#mt-host [data-c="2"]')) && !!(await p.$('#mt-host [data-s=dull]')) && !(await p.$('#mt-host [data-s=white]')));
  await mount('cans', { mode: 'sun', cans: ['black', 'white', 'shiny'] }, { free: true });
  expect('cans: white is offered in sunlight, without a start stepper', !!(await p.$('#mt-host [data-s=white]')) && !(await p.$('#mt-host .fc-step')));
  await mount('cans', { static: true, at: 'end' });
  expect('cans: static draws the end, with no buttons', !(await p.$('#mt-host button')) && /62 °C/.test(await readout()), await readout());

  /* flask: what each part of a vacuum flask stops */
  await mount('flask', { goal: { run: true } });
  expect('flask: no part chips in a plain run', !(await p.$('#mt-host [data-p]')) && !(await call('ready')));
  await shot('flask-start'); await fits('flask'); await dash('flask');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  expect('flask: every part keeps it at 80 °C', /Drink \| 80 °C \| Time \| 6 h \| Heat escapes \| slowly, through the stopper and up the glass neck/.test(await readout()) && /cooled by only 10 °C/.test(await note()), (await readout()) + ' / ' + (await note()));
  let q = await call('check'); expect('flask: a plain run passes', (await call('ready')) && q && q.ok, JSON.stringify(q));
  await mount('flask', { goal: { each: true } });
  await click('[data-b=go]');
  q = await call('check'); expect('flask: each part must be tried', q && !q.ok && /without the stopper, or without the vacuum, or without the silvering/.test(q.msg), JSON.stringify(q));
  const tryOut = async (part, re, tag) => {
    await click('[data-b=go]'); await click(`[data-p=${part}]`);
    expect(`flask: ${tag} chip shows the part as gone`, (await p.$eval(`#mt-host [data-p=${part}]`, (b) => b.getAttribute('aria-pressed'))) === 'false');
    await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
    expect(`flask: ${tag}`, re.test(await readout() + ' / ' + await note()), (await readout()) + ' / ' + (await note()));
    await shot(`flask-${part}`); await dash(`flask ${part}`);
    await click('[data-b=go]'); await click(`[data-p=${part}]`);
  };
  await tryOut('stopper', /Drink \| 37 °C.*through the open top, by convection/, 'no stopper loses most, by convection');
  await tryOut('vacuum', /Drink \| 50 °C.*across the air between the walls, by conduction and convection/, 'air in the gap conducts and convects');
  await tryOut('silver', /Drink \| 65 °C.*across the gap, by radiation/, 'plain glass radiates');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  q = await call('check'); expect('flask: all three tried passes', q && q.ok, JSON.stringify(q));
  await mount('flask', { goal: { each: true } }); await call('reveal');
  q = await call('check'); expect('flask: reveal passes and shows the open top', q && q.ok && /Drink \| 37 °C/.test(await readout()), JSON.stringify(q) + (await readout()));
  await mount('flask', { cold: true, goal: { run: true } });
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  expect('flask: a cold drink warms only 4 °C', /Drink \| 9 °C/.test(await readout()) && /Heat gets in/.test(await readout()) && /warmed by only 4 °C/.test(await note()), (await readout()) + ' / ' + (await note()));
  await shot('flask-cold');
  await mount('flask', {}, { free: true });
  expect('flask: Simulate shows the part chips', !!(await p.$('#mt-host [data-p=silver]')));

  /* solar: design a solar water heater */
  await mount('solar', { goal: { hot: 60 } });
  await shot('solar-start'); await fits('solar'); await dash('solar');
  expect('solar: starts at 30 °C at 10 am', /Water in the tank \| 30 °C \| Time \| 10 am/.test(await readout()), await readout());
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  expect('solar: shiny pipes reach only 32 °C', /32 °C \| Time \| 4 pm/.test(await readout()), await readout());
  q = await call('check'); expect('solar: shiny pipes are named', q && !q.ok && /Shiny pipes reflect/.test(q.msg), JSON.stringify(q));
  await click('[data-b=go]'); await click('[data-k=pipes][data-v=black]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  q = await call('check'); expect('solar: black pipes alone reach 49 °C; the cover is next', q && !q.ok && /^49 °C/.test(q.msg) && /shelter/.test(q.msg), JSON.stringify(q));
  await click('[data-b=go]'); await click('[data-k=cover][data-v=true]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  q = await call('check'); expect('solar: with a cover, 58 °C; the tank is next', q && !q.ok && /^58 °C/.test(q.msg) && /tank/.test(q.msg), JSON.stringify(q));
  await click('[data-b=go]'); await click('[data-k=lagged][data-v=true]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(4800);
  q = await call('check'); expect('solar: all three reach 73 °C and pass', q && q.ok && /73 °C/.test(await readout()) && /Hot enough for a shower/.test(await note()), JSON.stringify(q) + (await readout()));
  await shot('solar-end'); await dash('solar end');
  expect('solar: the model gives 73 °C for the best design', await p.evaluate(() => Math.round(Studio.solarTemp({ pipes: 'black', cover: true, lagged: true }, 6))) === 73);
  await mount('solar', { goal: { hot: 60 } }); await call('reveal');
  q = await call('check'); expect('solar: reveal passes', q && q.ok, JSON.stringify(q));

  /* ballring: the ball and ring */
  await mount('ballring', { vary: ['ball'], goal: { stuck: true } });
  expect('ballring: only the ball chips', !!(await p.$('#mt-host [data-o=ball]')) && !(await p.$('#mt-host [data-o=ring]')) && !(await call('ready')));
  expect('ballring: at room temperature 25.00 and 25.01 mm, 8.50 g/cm³', /Ball \| 25.00 mm across \| Hole in the ring \| 25.01 mm across \| Ball’s mass \| 69.5 g \| Ball’s density \| 8.50 g\/cm³/.test(await readout()), await readout());
  await shot('ring-start'); await fits('ballring'); await dash('ballring');
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(1600);
  expect('ballring: at room temperature it slips through', /Result \| goes through/.test(await readout()) && /only just/.test(await note()), (await readout()) + ' / ' + (await note()));
  let e = await call('check'); expect('ballring: going through is not stuck', e && !e.ok && /bigger/.test(e.msg), JSON.stringify(e));
  await click('[data-b=go]'); await click('[data-o=ball][data-s=hot]');
  expect('ballring: heated ball is 25.14 mm, density 8.36, mass unchanged', /Ball \| 25.14 mm across .*Ball’s mass \| 69.5 g \| Ball’s density \| 8.36 g\/cm³/.test(await readout()), await readout());
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(1600);
  e = await call('check'); expect('ballring: a heated ball sticks', e && e.ok && /stuck on top/.test(await readout()) && /no bigger/.test(await note()), JSON.stringify(e) + (await note()));
  await shot('ring-stuck'); await dash('ballring stuck');
  await mount('ballring', { ball: 'hot', vary: ['ring'], goal: { through: true } });
  await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(1600);
  e = await call('check'); expect('ballring: still stuck with a room ring', e && !e.ok && /smaller, or the hole bigger/.test(e.msg), JSON.stringify(e));
  await click('[data-b=go]'); await click('[data-o=ring][data-s=iced]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(1600);
  expect('ballring: an iced ring is smaller still', /Hole in the ring \| 25.00 mm across/.test(await readout()) && /stuck on top/.test(await readout()), await readout());
  await click('[data-b=go]'); await click('[data-o=ring][data-s=hot]'); await click('[data-b=go]'); if (MOTION) await p.waitForTimeout(1600);
  e = await call('check'); expect('ballring: a heated ring lets the heated ball through', e && e.ok && /Hole in the ring \| 25.15 mm across/.test(await readout()) && /same fraction/.test(await note()), JSON.stringify(e) + (await readout()) + (await note()));
  await shot('ring-through'); await dash('ballring through');
  await mount('ballring', { ball: 'hot', vary: ['ring'], goal: { through: true } }); await call('reveal');
  e = await call('check'); expect('ballring: reveal heats the ring', e && e.ok, JSON.stringify(e));
  expect('ballring: the model fits only as it should', await p.evaluate(() => [Studio.ballFits('room', 'room'), Studio.ballFits('hot', 'room'), Studio.ballFits('room', 'iced'), Studio.ballFits('iced', 'room'), Studio.ballFits('hot', 'hot')].join()) === 'true,false,false,true,true');

  /* bimetal: the strip and the fire alarm */
  await mount('bimetal', { goal: { both: true } });
  expect('bimetal: no flip chips in this task', !(await p.$('#mt-host [data-t]')) && !(await call('ready')));
  await shot('strip-start'); await fits('bimetal'); await dash('bimetal');
  await click('[data-s=hot]'); if (MOTION) await p.waitForTimeout(1400);
  expect('bimetal: heated, brass grows more and it bends down', /Temperature \| 330 °C \| Brass grew by \| 0.57 mm \| Iron grew by \| 0.36 mm/.test(await readout()) && /bent downwards, with the brass on the outside/.test(await note()), (await readout()) + ' / ' + (await note()));
  e = await call('check'); expect('bimetal: heating alone is not both', e && !e.ok && /cool it in ice/.test(e.msg), JSON.stringify(e));
  await shot('strip-hot'); await dash('bimetal hot');
  await click('[data-s=iced]'); if (MOTION) await p.waitForTimeout(1400);
  expect('bimetal: iced, brass shrinks more and it bends up', /Brass shrank by \| 0.06 mm \| Iron shrank by \| 0.04 mm/.test(await readout()) && /bent upwards, with the brass on the inside/.test(await note()), (await readout()) + ' / ' + (await note()));
  e = await call('check'); expect('bimetal: both passes', e && e.ok, JSON.stringify(e));
  await mount('bimetal', { device: 'alarm', goal: { ring: true } });
  await fits('alarm'); await dash('alarm');
  await click('[data-s=hot]'); if (MOTION) await p.waitForTimeout(1400);
  e = await call('check'); expect('alarm: brass on top bends away and stays silent', e && !e.ok && /underneath/.test(e.msg) && /Bell \| silent/.test(await readout()), JSON.stringify(e) + (await readout()));
  await click('[data-t=iron]');
  expect('alarm: turning the strip over cools it to room temperature', /Temperature \| 30 °C/.test(await readout()), await readout());
  await click('[data-s=hot]'); if (MOTION) await p.waitForTimeout(1400);
  e = await call('check'); expect('alarm: brass underneath rings the bell', e && e.ok && /Bell \| ringing/.test(await readout()) && /the bell rings/.test(await note()), JSON.stringify(e) + (await readout()));
  await shot('alarm-ring'); await dash('alarm ring');
  await mount('bimetal', { device: 'alarm', goal: { ring: true } }); await call('reveal');
  e = await call('check'); expect('alarm: reveal rings', e && e.ok, JSON.stringify(e));
  await mount('bimetal', { goal: { bend: 'up' } });
  await click('[data-s=hot]'); if (MOTION) await p.waitForTimeout(1400);
  e = await call('check'); expect('bimetal: brass on top heated is not up', e && !e.ok && /bent down/.test(e.msg), JSON.stringify(e));
  await click('[data-s=iced]'); if (MOTION) await p.waitForTimeout(1400);
  e = await call('check'); expect('bimetal: cooled with brass on top bends up', e && e.ok, JSON.stringify(e));
  await mount('bimetal', {}, { free: true });
  expect('bimetal: Simulate offers the flip', !!(await p.$('#mt-host [data-t=iron]')));

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
