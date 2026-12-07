// The forces widgets, with real clicks: the puck on ice (stop it; turn it to move straight up) and on the mat
// (friction stops it), the newton meter (read objects; turn the zero screw), the four worlds (mass stays,
// weight changes; make 8 N on the Moon) and the door (open it with 20 N or less; open it pushing at 20 cm).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node forcestest.cjs [width] [--dark] [--shots] [--motion]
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
  if (!(await p.evaluate(() => !!Studio.widgets.puck))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/forces.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}${MOTION ? '-motion' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `forces-${name}-${sfx}.png`) }); };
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
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ').replace(/ /g, ' ')).catch(() => '');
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

  /* puck: stop it */
  await mount('puck', { v: [2, 0], goal: { stop: true } });
  expect('puck: not ready before a push', !(await call('ready')));
  expect('puck: starts moving right', /moving to the right \| Speed \| 2 squares a second/.test(await readout()), await readout());
  await shot('puck-start'); await fits('puck'); await dash('puck');
  await click('[data-p=left]');
  expect('puck: a push against it slows it', /slowed down/.test(await note()) && /Speed \| 1 square a second/.test(await readout()), (await note()) + ' / ' + (await readout()));
  let c = await call('check'); expect('puck: still moving is not stopped', c && !c.ok && /still moving to the right/.test(c.msg), JSON.stringify(c));
  await click('[data-p=left]');
  expect('puck: second push stops it', /stopped/.test(await note()) && /at rest/.test(await readout()), await note());
  c = await call('check'); expect('puck: stopped passes', c && c.ok, JSON.stringify(c));

  /* puck: turn it to move straight up */
  await mount('puck', { v: [2, 0], goal: { dir: 'up' } });
  await times('[data-p=up]', 2);
  expect('puck: up and to the right', /moving up and to the right/.test(await readout()) && /changed direction/.test(await note()), await readout());
  await shot('puck-diagonal');
  c = await call('check'); expect('puck: diagonal is not straight up', c && !c.ok && /Push against that part/.test(c.msg), JSON.stringify(c));
  await times('[data-p=left]', 2);
  c = await call('check'); expect('puck: straight up passes', c && c.ok && /moving up/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('puck', { v: [2, 0], goal: { dir: 'up' } }); await call('reveal');
  c = await call('check'); expect('puck: reveal passes', c && c.ok && (await call('ready')), JSON.stringify(c));

  /* puck: friction on the mat */
  await mount('puck', { v: [0, 0], surfaces: true });
  await click('[data-s=mat]'); await click('[data-p=right]');
  if (MOTION) await p.waitForTimeout(2600);
  expect('puck: friction stops it on the mat', /at rest/.test(await readout()) && /friction from the mat stopped it/i.test(await note()), (await readout()) + ' / ' + (await note()));
  await shot('puck-mat'); await fits('puck mat');
  await click('[data-s=ice]'); await click('[data-p=right]');
  if (MOTION) await p.waitForTimeout(1500);
  expect('puck: keeps going on ice', /moving to the right/.test(await readout()), await readout());

  /* nmeter: read, then zero */
  await mount('nmeter', { items: ['apple', 'ball', 'shoe', 'm500'], item: 'ball' });
  expect('nmeter: football reads 4.3 N', /Football \| Reading \| 4\.3 N/.test(await readout()), await readout());
  await shot('nmeter'); await fits('nmeter'); await dash('nmeter');
  await click('[data-i=apple]');
  expect('nmeter: apple reads 1.2 N', /Apple \| Reading \| 1\.2 N/.test(await readout()), await readout());
  await click('[data-i=""]');
  expect('nmeter: nothing reads 0 N', /Nothing \| Reading \| 0 N/.test(await readout()), await readout());
  await mount('nmeter', { item: null, zero: 0.4, adjust: true, pick: false, goal: { zero: true } });
  expect('nmeter: zero error shows', /reads 0\.4 N: a zero error/.test(await note()), await note());
  await shot('nmeter-zero'); await fits('nmeter zero');
  expect('nmeter zero: not ready', !(await call('ready')));
  await click('.fc-step [data-d="-1"]');
  c = await call('check'); expect('nmeter zero: 0.3 N still wrong', c && !c.ok && /0\.3 N/.test(c.msg), JSON.stringify(c));
  await times('.fc-step [data-d="-1"]', 3);
  c = await call('check'); expect('nmeter zero: zeroed passes', c && c.ok && /no zero error/.test(await note()), JSON.stringify(c) + (await note()));
  await mount('nmeter', { item: 'm500', read: false, static: true });
  expect('nmeter static: no readout, no reading in aria', !(await p.$('#mt-host .fc-read')) && !(await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'))).includes('5 N'), '');

  /* worlds */
  await mount('worlds', { mass: 2 });
  expect('worlds: 2 kg on Earth is 20 N', /Earth \| Mass, from the beam balance \| 2 kg \| Weight, from the newton meter \| 20 N/.test(await readout()), await readout());
  await shot('worlds-earth'); await fits('worlds'); await dash('worlds');
  await click('[data-w=moon]');
  expect('worlds: Moon 3.2 N, same mass', /The Moon \| Mass, from the beam balance \| 2 kg \| Weight, from the newton meter \| 3\.2 N/.test(await readout()), await readout());
  await shot('worlds-moon');
  await click('[data-w=jupiter]');
  expect('worlds: Jupiter 50 N and a note on its clouds', /50 N/.test(await readout()) && /no solid ground/.test(await note()), (await readout()) + (await note()));
  await shot('worlds-jupiter');
  await mount('worlds', { mass: 1, goal: { world: 'moon', weight: 8 } });
  await times('.fc-step [data-d="1"]', 2);
  c = await call('check'); expect('worlds: wrong world named', c && !c.ok && /You are on Earth/.test(c.msg), JSON.stringify(c));
  await click('[data-w=moon]');
  c = await call('check'); expect('worlds: 2 kg on the Moon is not 8 N', c && !c.ok && /3\.2 N\. You need 8 N: more mass/.test(c.msg), JSON.stringify(c));
  await times('.fc-step [data-d="1"]', 6);
  c = await call('check'); expect('worlds: 5 kg on the Moon passes', c && c.ok && /5 kg/.test(await readout()), JSON.stringify(c) + (await readout()));
  await mount('worlds', { mass: 1, goal: { world: 'moon', weight: 8 } }); await call('reveal');
  c = await call('check'); expect('worlds: reveal passes', c && c.ok, JSON.stringify(c));

  /* door */
  await mount('door', { at: 40, F: 20, goal: { open: true, maxF: 20 } });
  await shot('door-start'); await fits('door'); await dash('door');
  expect('door: not ready before a push', !(await call('ready')));
  await click('.fc-btns .btn');
  expect('door: 20 N at 40 cm does not move', /does not move/.test(await readout()), await readout());
  c = await call('check'); expect('door: stuck fails', c && !c.ok && /does not open the door/.test(c.msg), JSON.stringify(c));
  await times('.fc-step >> nth=0 >> [data-d="1"]', 3);
  await click('.fc-btns .btn');
  if (MOTION) await p.waitForTimeout(1100);
  expect('door: 20 N at 70 cm opens', /swings open/.test(await readout()), await readout());
  await shot('door-open');
  c = await call('check'); expect('door: opened with 20 N passes', c && c.ok, JSON.stringify(c));
  await mount('door', { at: 70, F: 40, goal: { open: true, maxF: 20 } });
  await click('.fc-btns .btn'); if (MOTION) await p.waitForTimeout(1100);
  c = await call('check'); expect('door: opened with too much force fails', c && !c.ok && /or less/.test(c.msg), JSON.stringify(c));
  await mount('door', { at: 20, F: 30, vary: ['F'], goal: { open: true, at: 20 } });
  expect('door: only force stepper when vary F', (await p.$$('#mt-host .fc-step')).length === 1);
  await click('.fc-btns .btn');
  await times('.fc-step [data-d="1"]', 4); await click('.fc-btns .btn'); if (MOTION) await p.waitForTimeout(1100);
  c = await call('check'); expect('door: 70 N at 20 cm passes', c && c.ok, JSON.stringify(c) + (await readout()));
  await mount('door', { at: 20, F: 30, vary: ['F'], goal: { open: true, at: 20 } }); await call('reveal');
  c = await call('check'); expect('door: reveal passes', c && c.ok && /70 N/.test(await readout()), JSON.stringify(c) + (await readout()));

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
