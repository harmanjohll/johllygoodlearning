// The electrical systems at work widgets, with real taps: heater (switch on for 2 minutes, the rise
// for each battery, fresh water, the goal messages, a second battery to compare, reveal, lock, the
// static figure), emagnet (clips held for cells and turns, the clips falling when switched off, the
// goal, reveal, lock) and fuse (plugging and unplugging, three sockets at most, the fuse melting above
// its rating, fitting a new fuse, choosing the right fuse, a thick wire letting the cable overheat,
// no fuse at all, reveal, the static figure), boil (the time to boil at each power, the same energy
// every time, the goal, reveal) and bill (hours on steppers, LED or filament lamps, the cost, the goal,
// the extremes, reveal).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another or leave it.
// usage: node electest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `el-${name}-${sfx}.png`) }); };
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
  const state = () => p.evaluate(() => window.__w.state);
  const clean = (s) => s.replace(/[  ]/g, ' ');
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent).then(clean).catch(() => '');
  const bad = () => p.$eval('#mt-host .nw-note', (e) => e.classList.contains('bad')).catch(() => false);
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ')).then(clean).catch(() => '');
  const drawn = () => p.$eval('#mt-host svg', (e) => [...e.querySelectorAll('text')].map((t) => t.textContent.trim()).filter(Boolean).join(' ')).then(clean).catch(() => '');
  const btn = () => p.$eval('#mt-host .fc-btns button', (e) => ({ text: e.textContent, off: e.disabled, hidden: e.hidden })).catch(() => null);
  const press = () => p.locator('#mt-host .fc-btns button').first().click().then(() => p.waitForTimeout(40));
  const chip = (sel) => p.locator(`#mt-host ${sel}`).first().click().then(() => p.waitForTimeout(30));
  const step = (label) => p.locator(`#mt-host button[aria-label="${label}"]`).first().click().then(() => p.waitForTimeout(30));
  const stepAll = async (label) => { for (let i = 0; i < 30 && !(await stepOff(label)); i++) await step(label); };
  const stepOff = (label) => p.locator(`#mt-host button[aria-label="${label}"]`).first().isDisabled();
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (x) => x.length);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const wide = async (tag) => {
    const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'), R = h.getBoundingClientRect(); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4); });
    if (o.length) issues.push(`${tag}: runs past the widget ${JSON.stringify(o)}`);
  };
  const overlap = async (tag) => {
    const o = await p.evaluate(() => {
      const res = [];
      document.querySelectorAll('#mt-host svg').forEach((svg) => {
        const S = svg.getBoundingClientRect();
        const t = [...svg.querySelectorAll('text')].filter((e) => e.textContent.trim()).map((e) => ({ s: e.textContent.trim(), r: e.getBoundingClientRect() }));
        t.forEach((a) => { if (a.r.left < S.left - 1 || a.r.right > S.right + 1 || a.r.top < S.top - 1 || a.r.bottom > S.bottom + 1) res.push(`${a.s} leaves the drawing`); });
        for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
          const a = t[i].r, c = t[j].r;
          const x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
          if (x > 1.5 && y > 3) res.push(`${t[i].s} / ${t[j].s}`);
        }
        // a tag's name and current must sit inside its tag
        svg.querySelectorAll('.el-tag').forEach((g) => {
          const r = g.getBoundingClientRect();
          t.filter((a) => a.r.left < r.right && a.r.right > r.left && a.r.top < r.bottom && a.r.bottom > r.top).forEach((a) => {
            if (a.r.left < r.left - 0.5 || a.r.right > r.right + 0.5) res.push(`${a.s} spills out of its tag`);
          });
        });
      });
      return res.slice(0, 4);
    });
    if (o.length) issues.push(`${tag}: labels overlap ${JSON.stringify(o)}`);
  };
  const all = async (tag) => { await dash(tag); await wide(tag); await overlap(tag); await shot(tag.replace(/[^a-z0-9]+/gi, '-')); };

  // 1. the model's numbers
  const rises = await p.evaluate(() => [1, 2, 3, 4].map((n) => +Studio.heatRise(n).toFixed(1)));
  expect('heater: rises 0.3, 1.3, 2.9, 5.1', JSON.stringify(rises) === '[0.3,1.3,2.9,5.1]', JSON.stringify(rises));
  const clips = await p.evaluate(() => [[1, 20], [2, 20], [3, 20], [1, 40], [2, 40], [3, 40]].map(([n, t]) => Studio.clipsFor(n, t)));
  expect('emagnet: clips 3, 6, 9, 6, 12, 18', JSON.stringify(clips) === '[3,6,9,6,12,18]', JSON.stringify(clips));

  // 2. heater: the lesson task, warm the water by 2 °C
  await mount('heater', { cells: 2, cellsCtl: [1, 4], goal: { rise: 2 }, solution: 3 });
  expect('heater: fresh water first', /Fresh water at 30\.0 °C/.test(await note()), await note());
  expect('heater: not ready before a run', (await call('ready')) === false);
  expect('heater: no current while the switch is open', /Current in the coil \| 0 A/.test(await readout()), await readout());
  expect('heater: button reads switch on', (await btn()).text === 'Switch on for 2 minutes', JSON.stringify(await btn()));
  await all('heater fresh');
  await press();
  const r2 = await readout();
  expect('heater: 2 cells warm it 1.3 °C', /Rise in 2 minutes, 2 cells \| 1\.3 °C/.test(r2) && /Water \| 31\.3 °C/.test(r2) && /1\.50 A/.test(r2), r2);
  expect('heater: the note gives the rise', /from 30\.0 °C to 31\.3 °C, a rise of 1\.3 °C/.test(await note()), await note());
  expect('heater: button now pours fresh water', (await btn()).text === 'Pour in fresh water');
  expect('heater: the thermometer reads it', /31\.3 °C/.test(await drawn()), await drawn());
  const c1 = await call('check');
  expect('heater: 1.3 °C is not enough', !c1.ok && /only 1\.3 °C/.test(clean(c1.msg)) && /larger current/.test(c1.msg), JSON.stringify(c1));
  await all('heater two cells');
  await step('One more cell');
  expect('heater: a new battery means fresh water', /Fresh water/.test(await note()) && /Water \| 30\.0 °C/.test(await readout()), await readout());
  expect('heater: the first run is kept', /2 cells \| 1\.3 °C/.test(await readout()));
  await press();
  expect('heater: 3 cells warm it 2.9 °C', /3 cells \| 2\.9 °C/.test(await readout()) && /2\.25 A/.test(await readout()), await readout());
  expect('heater: 2.9 °C passes', (await call('check')).ok);
  await step('One more cell');
  await press();
  expect('heater: 4 cells warm it 5.1 °C', /4 cells \| 5\.1 °C/.test(await readout()) && /Battery \| 6\.0 V/.test(await readout()), await readout());
  expect('heater: stepper stops at 4', await stepOff('One more cell'));
  await all('heater four cells');
  await press();
  expect('heater: pouring resets the water', /Water \| 30\.0 °C/.test(await readout()) && (await btn()).text === 'Switch on for 2 minutes');
  await call('retry');
  await p.evaluate(() => window.__w.lock(true));
  expect('heater: lock disables the switch and stepper', (await btn()).off && (await stepOff('One cell fewer')));
  await p.evaluate(() => window.__w.lock(false));
  expect('heater: unlock gives them back', !(await btn()).off && !(await stepOff('One cell fewer')));
  // reveal
  await mount('heater', { cells: 1, cellsCtl: [1, 4], goal: { rise: 2 }, solution: 3 });
  await call('reveal');
  const sr = await state();
  expect('heater: reveal runs the solution', sr.n === 3 && sr.k === 1 && Math.abs(sr.runs[3] - 2.89) < 0.02, JSON.stringify(sr));
  expect('heater: reveal passes', (await call('check')).ok);
  // compare goal
  await mount('heater', { cells: 2, cellsCtl: [1, 4], goal: { compare: 2 } });
  await press();
  const cc = await call('check');
  expect('heater: compare wants a second battery', !cc.ok && /different battery/.test(cc.msg), JSON.stringify(cc));
  await step('One cell fewer'); await press();
  expect('heater: two batteries compared', (await call('check')).ok && /1 cell \| 0\.3 °C/.test(await readout()), await readout());
  expect('heater: a single cell is called a cell', /^Cell \| 1\.5 V/.test(await readout()), await readout());
  await all('heater one cell');
  // static figure, set at the end of a run
  await mount('heater', { cells: 3, at: 'end', static: true });
  expect('heater: static has no controls', (await count('.fc-btns')) === 0 && (await count('button')) === 0);
  expect('heater: static shows the run', /3 cells \| 2\.9 °C/.test(await readout()) && /32\.9 °C/.test(await drawn()), await readout());
  await all('heater static');

  // 3. emagnet: the lesson task, pick up 9 clips and drop them
  await mount('emagnet', { cells: 1, turns: 20, cellsCtl: [1, 3], turnsCtl: true, goal: { clips: 9, drop: true }, solution: { cells: 3, turns: 20 } });
  expect('emagnet: open switch, no clips', /holds no clips/.test(await note()) && /Clips held \| 0/.test(await readout()), await readout());
  expect('emagnet: not ready', (await call('ready')) === false);
  expect('emagnet: all 18 clips in the dish', (await count('.el-clip')) === 18);
  await all('emagnet off');
  await press();
  expect('emagnet: 1 cell, 20 turns holds 3', /Clips held \| 3/.test(await readout()) && /Current in the coil \| 1\.00 A/.test(await readout()), await readout());
  expect('emagnet: still 18 clips drawn', (await count('.el-clip')) === 18);
  const e1 = await call('check');
  expect('emagnet: 3 clips is not enough', !e1.ok && /held 3 clips at most/.test(e1.msg), JSON.stringify(e1));
  await step('One more cell'); await step('One more cell');
  expect('emagnet: 3 cells holds 9', /Clips held \| 9/.test(await readout()) && /3\.00 A/.test(await readout()) && /Battery \| 4\.5 V/.test(await readout()), await readout());
  expect('emagnet: stepper stops at 3', await stepOff('One more cell'));
  const e2 = await call('check');
  expect('emagnet: then switch off', !e2.ok && /switch off/.test(e2.msg), JSON.stringify(e2));
  await all('emagnet nine');
  await press();
  expect('emagnet: switched off, the clips fall', /clips fall back/.test(await note()) && /Clips held \| 0/.test(await readout()) && /0 A/.test(await readout()), await note());
  expect('emagnet: task passes', (await call('check')).ok);
  await chip('[data-t="40"]');
  expect('emagnet: turns chip pressed', (await p.$eval('#mt-host [data-t="40"]', (e) => e.getAttribute('aria-pressed'))) === 'true' && /Turns in the coil \| 40/.test(await readout()));
  expect('emagnet: 40 turns drawn', /40 turns/.test(await drawn()));
  await press();
  expect('emagnet: 3 cells, 40 turns holds all 18', /Clips held \| 18/.test(await readout()), await readout());
  await all('emagnet forty turns');
  await step('One cell fewer');
  expect('emagnet: 2 cells, 40 turns holds 12', /Clips held \| 12/.test(await readout()), await readout());
  await p.evaluate(() => window.__w.lock(true));
  expect('emagnet: lock', (await btn()).off && (await p.$eval('#mt-host [data-t="20"]', (e) => e.disabled)) && (await stepOff('One cell fewer')));
  await mount('emagnet', { cells: 1, turns: 20, cellsCtl: [1, 3], turnsCtl: true, goal: { clips: 9, drop: true }, solution: { cells: 3, turns: 20 } });
  await call('reveal');
  const se = await state();
  expect('emagnet: reveal ends switched off with 9 seen', se.n === 3 && !se.on && se.best === 9 && se.dropped, JSON.stringify(se));
  expect('emagnet: reveal passes', (await call('check')).ok);
  await mount('emagnet', { cells: 2, turns: 40, on: true, static: true });
  expect('emagnet: static figure holds 12', (await count('button')) === 0 && /Clips held \| 12/.test(await readout()), await readout());
  await all('emagnet static');

  // 4. fuse: one cord, many plugs
  await mount('fuse', { goal: { blow: true } });
  expect('fuse: nothing plugged in', /Nothing is plugged in/.test(await note()) && /Current in the cable \| 0\.0 A/.test(await readout()), await note());
  expect('fuse: new fuse button hidden', (await btn()).hidden);
  await all('fuse empty');
  await chip('[data-a="kettle"]');
  expect('fuse: kettle 9.6 A', /Current in the cable \| 9\.6 A/.test(await readout()) && /9\.6 A in the cable/.test(await drawn()), await readout());
  const f1 = await call('check');
  expect('fuse: not blown yet', !f1.ok && /below the fuse's 13 A/.test(clean(f1.msg)), JSON.stringify(f1));
  await chip('[data-a="dryer"]');
  expect('fuse: kettle and dryer melt the 13 A fuse', /Fuse \| 13 A, melted/.test(await readout()) && /Current in the cable \| 0\.0 A/.test(await readout()), await readout());
  expect('fuse: the note says why', /16\.1 A, more than the fuse's 13 A/.test(await note()) && (await bad()), await note());
  expect('fuse: appliances off', (await drawn()).includes('off') && (await count('.el-tag.on')) === 0);
  expect('fuse: new fuse offered', !(await btn()).hidden && !(await btn()).off);
  expect('fuse: blow task passes', (await call('check')).ok);
  await all('fuse melted');
  await chip('[data-a="dryer"]');
  expect('fuse: unplugging does not mend the fuse', /melted/.test(await readout()));
  await press();
  expect('fuse: a new fuse fitted', /Fuse \| 13 A/.test(await readout()) && !/melted/.test(await readout()) && /Current in the cable \| 9\.6 A/.test(await readout()), await readout());
  await chip('[data-a="tv"]'); await chip('[data-a="fan"]');
  expect('fuse: three appliances, 10.3 A', /10\.3 A/.test(await readout()) && (await count('.el-tag')) === 3, await readout());
  await all('fuse three');
  await chip('[data-a="cooker"]');
  expect('fuse: a fourth plug is refused', /All three sockets are in use/.test(await note()) && (await count('.el-tag')) === 3 && /10\.3 A/.test(await readout()), await note());
  // the right fuse
  await mount('fuse', { plugged: ['cooker', 'fan'], offer: false, fuses: [3, 5, 13], fuse: null, cord: 5, goal: { fuse: 5 }, solution: { fuse: 5 } });
  expect('fuse: no fuse, nothing works', /No fuse is fitted/.test(await note()) && /Fuse \| none fitted/.test(await readout()) && /0\.0 A/.test(await readout()), await readout());
  expect('fuse: no appliance chips', (await count('[data-a]')) === 0);
  const g0 = await call('check');
  expect('fuse: choose a fuse first', !g0.ok && /Choose a fuse/.test(g0.msg));
  await all('fuse none');
  await chip('[data-f="3"]');
  const g3 = await call('check');
  expect('fuse: 3 A melts in normal use', /melted/.test(await readout()) && !g3.ok && /3 A is less than the 3\.3 A/.test(clean(g3.msg)), JSON.stringify(g3));
  await chip('[data-f="13"]');
  const g13 = await call('check');
  expect('fuse: 13 A is too big for a 5 A cord', !g13.ok && /above 13 A/.test(clean(g13.msg)) && /3\.3 A/.test(await readout()), JSON.stringify(g13));
  await chip('[data-f="5"]');
  expect('fuse: 5 A is right', (await call('check')).ok && /Fuse \| 5 A/.test(await readout()) && /Cable made for \| 5 A/.test(await readout()), await readout());
  await all('fuse five');
  await p.evaluate(() => window.__w.lock(true));
  expect('fuse: lock disables the fuse chips', await p.$eval('#mt-host [data-f="3"]', (e) => e.disabled));
  await mount('fuse', { plugged: ['cooker', 'fan'], offer: false, fuses: [3, 5, 13], fuse: null, cord: 5, goal: { fuse: 5 }, solution: { fuse: 5 } });
  await call('reveal');
  expect('fuse: reveal fits 5 A and passes', (await state()).rating === 5 && (await call('check')).ok);
  // a thick wire in place of the fuse
  await mount('fuse', { offer: ['kettle', 'dryer', 'iron', 'cooker', 'tv', 'fan', 'charger'], fuses: [3, 5, 13, 'wire'], fuse: 13 }, { free: true });
  await chip('[data-f="wire"]');
  await chip('[data-a="kettle"]'); await chip('[data-a="cooker"]');
  expect('fuse: 12.6 A warms the cable', (await count('.el-cable.warm')) === 1 && !(await bad()), await readout());
  await chip('[data-a="cooker"]'); await chip('[data-a="dryer"]');
  const rw = await readout();
  expect('fuse: a wire lets 16.1 A through and the cable overheats', /16\.1 A/.test(rw) && /Cable \| overheating/.test(rw) && (await count('.el-cable.hot')) === 1 && (await count('.el-heat')) === 3, rw);
  expect('fuse: the note warns of fire', /Nothing breaks the circuit/.test(await note()) && /fires/.test(await note()) && (await bad()), await note());
  await all('fuse wire hot');
  await chip('[data-a="dryer"]'); await chip('[data-a="tv"]'); await chip('[data-a="charger"]');
  expect('fuse: 10.1 A is not warm', (await count('.el-cable.warm,.el-cable.hot')) === 0 && /10\.1 A/.test(await readout()), await readout());
  await chip('[data-a="charger"]'); await chip('[data-a="iron"]');
  expect('fuse: phone charger and iron tags fit', true);
  await all('fuse long names');
  await chip('[data-f="13"]');
  expect('fuse: back to a 13 A fuse, 14.3 A melts it', /melted/.test(await readout()), await readout());
  // the static figure in the lesson
  await mount('fuse', { plugged: ['kettle', 'dryer', 'tv'], fuse: 'wire', static: true }, { figure: true });
  expect('fuse: static figure overheats', (await count('button')) === 0 && /16\.5 A/.test(await readout()) && /overheating/.test(await readout()), await readout());
  await all('fuse static');

  // 5. boil: the kettles
  const secs = await p.evaluate(() => [1000, 1500, 2200].map((w) => Math.round(Studio.boilSecs(w))));
  expect('boil: 294, 196, 134 s', JSON.stringify(secs) === '[294,196,134]', JSON.stringify(secs));
  await mount('boil', { powers: [1000, 1500, 2200], power: 1000, goal: { within: 150 }, solution: 2200 });
  expect('boil: cold water first', /One litre of water at 30 °C/.test(await note()) && /Water \| 30 °C/.test(await readout()), await readout());
  expect('boil: no energy before switching on', /Energy converted each second \| 0 J/.test(await readout()), await readout());
  expect('boil: not ready', (await call('ready')) === false);
  const b0 = await call('check');
  expect('boil: time it first', !b0.ok && /Switch on/.test(b0.msg));
  await all('boil cold');
  await press();
  const rb = await readout();
  expect('boil: 1000 W takes 4 min 54 s', /Time to boil at 1000 W \| 4 min 54 s/.test(rb) && /Water \| 100 °C/.test(rb) && /Energy converted so far \| 294 000 J/.test(rb) && /each second \| 1000 J/.test(rb), rb);
  const b1 = await call('check');
  expect('boil: too slow', !b1.ok && /At 1000 W the water took 4 min 54 s/.test(clean(b1.msg)) && /2 min 30 s/.test(clean(b1.msg)), JSON.stringify(b1));
  expect('boil: clock and kettle drawn', /1000 W/.test(await drawn()) && /100 °C/.test(await drawn()) && /minutes/.test(await drawn()), await drawn());
  await all('boil thousand');
  await chip('[data-p="1500"]');
  expect('boil: a new kettle means fresh water', /Water \| 30 °C/.test(await readout()) && /1000 W \| 4 min 54 s/.test(await readout()), await readout());
  await press();
  expect('boil: 1500 W takes 3 min 16 s', /1500 W \| 3 min 16 s/.test(await readout()) && /294 000 J/.test(await readout()), await readout());
  expect('boil: 3 min 16 s still too slow', !(await call('check')).ok);
  await chip('[data-p="2200"]'); await press();
  expect('boil: 2200 W takes 2 min 14 s and passes', /2200 W \| 2 min 14 s/.test(await readout()) && (await call('check')).ok, await readout());
  expect('boil: the same energy every time', /about 294 000 J/.test(await note()), await note());
  await all('boil three runs');
  await press();
  expect('boil: pour in fresh water', /Water \| 30 °C/.test(await readout()) && (await btn()).text === 'Switch on');
  await p.evaluate(() => window.__w.lock(true));
  expect('boil: lock', (await btn()).off && (await p.$eval('#mt-host [data-p="1000"]', (e) => e.disabled)));
  await mount('boil', { powers: [1000, 1500, 2200], power: 1000, goal: { within: 150 }, solution: 2200 });
  await call('reveal');
  expect('boil: reveal boils at 2200 W and passes', (await state()).P === 2200 && (await call('check')).ok);
  await mount('boil', { power: 1500, goal: { compare: 2 }, powers: [1000, 1500] });
  await press();
  const bc = await call('check');
  expect('boil: compare wants a second kettle', !bc.ok && /different power/.test(bc.msg), JSON.stringify(bc));
  await mount('boil', { power: 2200, at: 'end', static: true }, { figure: true });
  expect('boil: static figure', (await count('button')) === 0 && /2 min 14 s/.test(await readout()), await readout());
  await all('boil static');

  // 6. bill: kilowatt hours and the cost
  await mount('bill', { goal: { under: 75 }, solution: { hours: { ac: 5 }, lamp: 'led' } });
  const r0 = await readout();
  expect('bill: starts at 11.65 kWh a day, $104.85', /Energy used each day \| 11\.65 kWh/.test(r0) && /in 30 days \| 349\.5 kWh/.test(r0) && /\$104\.85/.test(r0), r0);
  expect('bill: names the biggest user', /air conditioner uses the most energy: 8\.0 kWh a day/.test(await note()), await note());
  expect('bill: five bars drawn', (await drawn()).includes('8.0 kWh') && (await drawn()).includes('1.2 kWh') && (await drawn()).includes('0.55 kWh'), await drawn());
  expect('bill: not ready before a change', (await call('ready')) === false);
  const k1 = await call('check');
  expect('bill: $104.85 is too much', !k1.ok && /\$104\.85/.test(k1.msg) && /air conditioner/.test(k1.msg), JSON.stringify(k1));
  await all('bill start');
  await step('Air conditioner, one hour less'); await step('Air conditioner, one hour less'); await step('Air conditioner, one hour less');
  expect('bill: 5 hours of cooling, $77.85', /8\.65 kWh/.test(await readout()) && /\$77\.85/.test(await readout()), await readout());
  expect('bill: still over $75', !(await call('check')).ok);
  await chip('[data-l="led"]');
  const r1 = await readout();
  expect('bill: LED lamps, $66.38', /7\.375 kWh/.test(r1) && /221\.25 kWh/.test(r1) && /\$66\.38/.test(r1), r1);
  expect('bill: LED note', /9 W each in place of 60 W/.test(await note()) && (await drawn()).includes('five LED lamps') && (await drawn()).includes('0.225 kWh'), await note());
  expect('bill: under $75 passes', (await call('check')).ok);
  await all('bill led');
  await stepAll('Air conditioner, one hour more');
  expect('bill: the air conditioner stops at 12 hours', await stepOff('Air conditioner, one hour more') && /12\.0 kWh/.test(await drawn()), await drawn());
  await stepAll('Television, one hour more');
  await chip('[data-l="filament"]');
  await stepAll('Five lamps, one hour more');
  const rmax = await readout();
  expect('bill: everything at its most', /16\.95 kWh/.test(rmax) && /\$152\.55/.test(rmax), rmax);
  await all('bill most');
  await stepAll('Air conditioner, one hour less');
  await stepAll('Television, one hour less');
  await stepAll('Five lamps, one hour less');
  const rmin = await readout();
  expect('bill: only the fridge and kettle', /1\.75 kWh/.test(rmin) && /\$15\.75/.test(rmin) && /0\.0 kWh/.test(await drawn()), rmin);
  expect('bill: the fridge leads when the rest are off', /fridge uses the most energy/.test(await note()), await note());
  await all('bill least');
  await p.evaluate(() => window.__w.lock(true));
  expect('bill: lock', (await stepOff('Television, one hour more')) && (await p.$eval('#mt-host [data-l="led"]', (e) => e.disabled)));
  await mount('bill', { goal: { under: 75 }, solution: { hours: { ac: 5 }, lamp: 'led' } });
  await call('reveal');
  expect('bill: reveal passes', (await state()).cents === 6638 && (await call('check')).ok, JSON.stringify(await state()));
  await mount('bill', { static: true }, { figure: true });
  expect('bill: static figure', (await count('button')) === 0 && /\$104\.85/.test(await readout()));
  await all('bill static');

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
