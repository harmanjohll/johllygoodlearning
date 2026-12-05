// The pressure widgets, with real clicks: the brick on foam (the deepest dent; a pressure of exactly 0.6 N/cm²
// with the readout hidden; reveal), the straw (open glass and sealed bottle; get a drink by opening the lid) and
// the water tank (jets from three depths; raise the level until hole A reaches 80 cm), and the energy track from
// energy.js (smooth: back to the starting height; rough: lower each time, then at rest; the total stays 6 J).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node prestest.cjs [width] [--dark] [--shots] [--motion]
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
  if (!(await p.evaluate(() => !!Studio.fc))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/forces.js') });
  if (!(await p.evaluate(() => !!Studio.widgets.pressblock))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/pressure.js') });
  if (!(await p.evaluate(() => !!Studio.widgets.track))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/energy.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}${MOTION ? '-motion' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `pressure-${name}-${sfx}.png`) }); };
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
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.trim().replace(/\s*\n+\s*/g, ' | ').replace(/\u00a0/g, ' ')).catch(() => '');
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

  /* pressblock: the deepest dent with the brick alone */
  await mount('pressblock', { face: 'flat', maxMasses: 0, goal: { maxP: true } });
  expect('block: no mass stepper', !(await p.$('#mt-host .fc-step')));
  expect('block: lying flat reads 20 N on 200 cm², 0.1 N/cm²', /Force on the foam \| 20 N \| Area touching the foam \| 200 cm² \| Pressure \| 0\.1 N\/cm² \| Dent \| 1 mm deep/.test(await readout()), await readout());
  expect('block: not ready before a change', !(await call('ready')));
  await shot('block-flat'); await fits('block'); await dash('block');
  await click('[data-f=side]');
  expect('block: on its side, half the area, twice the pressure', /instead of 200 cm², half the area, so the pressure is twice as large: the dent is deeper/.test(await note()) && /0\.2 N\/cm²/.test(await readout()), await note());
  let c = await call('check'); expect('block: side is not the deepest', c && !c.ok && /least foam/.test(c.msg), JSON.stringify(c));
  await click('[data-f=end]');
  expect('block: on its end, 0.4 N/cm²', /50 cm² \| Pressure \| 0\.4 N\/cm² \| Dent \| 4 mm deep/.test(await readout()), await readout());
  await shot('block-end');
  c = await call('check'); expect('block: end passes', c && c.ok, JSON.stringify(c));
  await click('[data-f=flat]');
  expect('block: back to flat, a quarter as large', /4 times the area, so the pressure is a quarter as large: the dent is shallower/.test(await note()), await note());

  /* pressblock: exactly 0.6 N/cm², readout hidden */
  await mount('pressblock', { face: 'flat', show: false, goal: { p: 0.6 } });
  expect('block hidden: no pressure row', !/Pressure/.test(await readout()) && /Force on the foam \| 20 N/.test(await readout()), await readout());
  await click('.fc-step [data-d="1"]');
  expect('block hidden: adding a mass names no pressure', /makes the force 30 N on the same 200 cm², so the pressure rises and the dent is deeper/.test(await note()) && !/N\/cm²/.test(await note()), await note());
  await shot('block-mass'); await fits('block mass');
  c = await call('check'); expect('block hidden: 30 N on 200 cm² is wrong', c && !c.ok && /30 N on 200 cm² gives 0\.15 N\/cm²\. You need 0\.6 N\/cm²: more force, or less area/.test(c.msg.replace(/ /g, ' ')), JSON.stringify(c));
  await click('[data-f=end]');
  c = await call('check'); expect('block hidden: 30 N on 50 cm² passes', c && c.ok, JSON.stringify(c) + (await readout()));
  await times('.fc-step [data-d="1"]', 3); await click('[data-f=side]');
  c = await call('check'); expect('block hidden: 60 N on 100 cm² passes too', c && c.ok, JSON.stringify(c) + (await readout()));
  await mount('pressblock', { face: 'flat', show: false, goal: { p: 0.6 } }); await call('reveal');
  c = await call('check'); expect('block hidden: reveal passes', c && c.ok && (await call('ready')) && /= 0\.6 N\/cm²/.test(await note()), JSON.stringify(c) + (await note()));
  await mount('pressblock', { face: 'side', masses: 2, show: false, static: true });
  expect('block static: no controls or note', !(await p.$('#mt-host .fc-chip')) && !(await p.$('#mt-host .fc-step')) && !(await p.$('#mt-host .nw-note')), '');
  await shot('block-static');

  /* straw: open glass */
  await mount('straw', { lid: 'open' }, { figure: true });
  expect('straw: starts level', /Pressure in the straw \| the same as outside \| Pushing on the drink \| the air around you \| The drink \| not risen/.test(await readout()), await readout());
  await shot('straw-open'); await fits('straw'); await dash('straw');
  await click('.fc-step [data-d="1"]'); if (MOTION) await p.waitForTimeout(700);
  expect('straw: gently, halfway', /a little lower/.test(await readout()) && /halfway up the straw/.test(await readout()) && /pushes it up the straw/.test(await note()), (await readout()) + (await note()));
  await click('.fc-step [data-d="1"]'); if (MOTION) await p.waitForTimeout(700);
  expect('straw: harder, reaches the mouth', /reaches your mouth/.test(await readout()), await readout());
  await shot('straw-drink');
  await times('.fc-step [data-d="-1"]', 2); if (MOTION) await p.waitForTimeout(700);
  expect('straw: stop, falls back', /falls back/.test(await note()) && /not risen/.test(await readout()), await note());

  /* straw: sealed bottle, get a drink */
  await mount('straw', { lid: 'sealed', lids: true, goal: { drink: true } });
  expect('straw sealed: not ready', !(await call('ready')));
  await shot('straw-sealed'); await fits('straw sealed'); await dash('straw sealed');
  await times('.fc-step [data-d="1"]', 3); if (MOTION) await p.waitForTimeout(700);
  expect('straw sealed: rises a little, then stops', /rose a little, then stopped/.test(await readout()) && /trapped air spreads out/.test(await note()), (await readout()) + (await note()));
  await shot('straw-sealed-suck');
  c = await call('check'); expect('straw sealed: no drink', c && !c.ok && /air outside push on the drink/.test(c.msg), JSON.stringify(c));
  await click('[data-l=open]'); if (MOTION) await p.waitForTimeout(700);
  c = await call('check'); expect('straw sealed: opening the lid passes', c && c.ok && /reaches your mouth/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('straw', { lid: 'sealed', lids: true, goal: { drink: true } }); await call('reveal');
  c = await call('check'); expect('straw: reveal passes', c && c.ok && (await call('ready')), JSON.stringify(c));

  /* tank: jets from three depths */
  await mount('tank', { level: 50, open: ['A'] }, { figure: true });
  expect('tank: hole A 10 cm deep lands 63 cm out', /Hole A, 10 cm deep \| lands 63 cm out/.test(await readout()), await readout());
  await shot('tank-a'); await fits('tank'); await dash('tank');
  await click('[data-h=C]');
  expect('tank: hole C 40 cm deep lands 106 cm out, furthest', /Hole C, 40 cm deep \| lands 106 cm out/.test(await readout()) && /deepest hole’s jet lands furthest/.test(await note()), (await readout()) + (await note()));
  await click('[data-h=B]');
  await shot('tank-all');
  await times('.fc-step [data-d="-1"]', 3);
  expect('tank: at 35 cm, hole A is above the water', /Hole A \| above the water/.test(await readout()) && /less deep/.test(await note()), (await readout()) + (await note()));
  await shot('tank-low');
  await click('[data-h=A]'); await click('[data-h=A]');
  expect('tank: opening a dry hole says nothing comes out', /above the water, so nothing comes out/.test(await note()), await note());

  /* tank: reach 80 cm */
  await mount('tank', { level: 50, open: ['A'], vary: ['level'], goal: { reach: { hole: 'A', cm: 80 } } });
  expect('tank goal: no hole chips', !(await p.$('#mt-host .fc-chip')));
  await click('.fc-step [data-d="1"]');
  c = await call('check'); expect('tank goal: 55 cm lands 77 cm, short', c && !c.ok && /lands 77 cm out\. It must reach 80 cm/.test(c.msg.replace(/ /g, ' ')), JSON.stringify(c));
  await click('.fc-step [data-d="1"]');
  c = await call('check'); expect('tank goal: 60 cm passes', c && c.ok && /lands 89 cm out/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('tank', { level: 50, open: [], vary: ['holes', 'level'], goal: { reach: { hole: 'A', cm: 80 } } });
  await times('.fc-step [data-d="1"]', 2);
  c = await call('check'); expect('tank goal: plugged hole named', c && !c.ok && /Hole A is still plugged/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  c = await call('check'); expect('tank: reveal passes', c && c.ok, JSON.stringify(c) + (await readout()));
  await mount('tank', { level: 40, open: ['A', 'B', 'C'], static: true });
  expect('tank static: no controls', !(await p.$('#mt-host .fc-chip')) && !(await p.$('#mt-host .fc-step')), '');

  /* track: energy on a smooth and a rough track */
  const bars = () => p.$eval('#mt-host .en-bars', (e) => [...e.children].filter((c) => !c.classList.contains('en-bar')).map((c) => c.textContent.replace(/ /g, ' ')).join(' | ')).catch(() => '');
  await mount('track', { height: 1.2, tracks: true }, { free: true });
  expect('track: held, all potential', /Gravitational potential \| 6 J \| Kinetic \| 0 J \| Heat \| 0 J \| Total \| 6 J/.test(await bars()) && /held 1\.2 m up/.test(await note()), (await bars()) + (await note()));
  await shot('track-held'); await fits('track'); await dash('track');
  if (!MOTION) {
    await click('[data-b=go]');
    expect('track smooth: rises to the start height', /rose to 1\.2 m on the far side/.test(await note()) && /Total \| 6 J/.test(await bars()) && /Heat \| 0 J/.test(await bars()), (await note()) + (await bars()));
    expect('track smooth: height locked while moving', await p.$eval('#mt-host .fc-step [data-d="-1"]', (e) => e.disabled));
    await shot('track-far');
    await click('[data-b=again]');
    expect('track: start again holds it', /held 1\.2 m up/.test(await note()), await note());
    await click('[data-t=rough]'); await click('[data-b=go]');
    const n1 = await note();
    expect('track rough: rises lower, total kept', /rose only to 0\.\d m/.test(n1) && /Total \| 6 J/.test(await bars()) && !/Heat \| 0 J/.test(await bars()), n1 + (await bars()));
    await shot('track-rough');
    let k = 0; while (k++ < 30 && !(await p.$eval('#mt-host [data-b=go]', (e) => e.disabled))) await click('[data-b=go]');
    expect('track rough: comes to rest, nearly all heat', /came to rest/.test(await note()) && /Kinetic \| 0 J/.test(await bars()) && /Total \| 6 J/.test(await bars()) && k < 30, (await note()) + (await bars()) + ' after ' + k);
    await shot('track-rest');
  } else {
    await click('[data-b=go]'); await p.waitForTimeout(500);
    const b1 = await bars();
    expect('track motion: moving, total kept', /Total \| 6 J/.test(b1) && !/Kinetic \| 0 J/.test(b1), b1);
    await click('[data-b=go]');
    const b2 = await bars(); await p.waitForTimeout(300);
    expect('track motion: pause holds still', b2 === (await bars()), b2);
  }
  await mount('track', { height: 1.2, at: 'bottom', static: true });
  expect('track static at the bottom: all kinetic, no controls', /Gravitational potential \| 0 J \| Kinetic \| 6 J/.test(await bars()) && !(await p.$('#mt-host button')), await bars());

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
