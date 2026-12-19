// The rate and speed widgets of speed.js, with real clicks: the race (set a runner's speed, start the race, beat a
// rival; a still race with its speeds hidden; a free race on Simulate), the trip (set a stage's time to reach an
// average speed, with the dashed line from start to finish; a still trip without speeds) and the two scales (km/h over
// m/s, moved by the steppers, a tap and the keys; a reading hidden until the pointer is in the right place).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node speedtest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.race))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/speed.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `speed-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-maths';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'maths', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.nw-note');
  const head = () => text('.sp-head');
  const outText = () => p.$eval('#mt-host .sp-out', (e) => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => '');
  const table = () => p.$$eval('#mt-host .sp-tb td, #mt-host .sp-tb th', (es) => es.map((e) => e.textContent.trim()).join(' ')).catch(() => '');
  const val = () => text('.sp-val');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const more = (n = 1) => times('[data-d="1"]', n), less = (n = 1) => times('[data-d="-1"]', n);
  const start = () => click('.sp-b.go');
  const changed = () => p.evaluate(() => window.__changed);
  const disabled = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled);
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (es) => es.length);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const svg = host.querySelector('svg'), sb = svg.getBoundingClientRect();
      const outside = [...svg.querySelectorAll('text, rect, circle')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).map((e) => e.textContent || e.getAttribute('class')).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })).filter((l) => l.b.width);
      const clash = [];
      for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
        const a = labs[i].b, c = labs[j].b;
        if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) clash.push(`${labs[i].t}/${labs[j].t}`);
      }
      return { wide, outside, small, clash: clash.slice(0, 4) };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: drawn past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (r.clash.length) issues.push(`${tag}: labels overlap ${JSON.stringify(r.clash)}`);
  };
  /** In a trip graph, no stage letter may sit on the path or on the dashed line (its box must miss both). */
  const clearOfLines = async (tag) => {
    const hits = await p.evaluate(() => {
      const svg = document.querySelector('#mt-host svg');
      const lines = [...svg.querySelectorAll('.seg, .avg')];
      const near = (b, el) => {
        const L = el.getTotalLength(), m = svg.getScreenCTM();
        for (let s = 0; s <= L; s += 1) {
          const q = el.getPointAtLength(s), x = m.a * q.x + m.e, y = m.d * q.y + m.f;
          if (x > b.left + 1 && x < b.right - 1 && y > b.top + 1 && y < b.bottom - 1) return true;
        }
        return false;
      };
      return [...svg.querySelectorAll('.sl')].filter((t) => { const b = t.getBoundingClientRect(); return lines.some((l) => near(b, l)); }).map((t) => t.textContent);
    });
    if (hits.length) issues.push(`${tag}: a stage letter sits on a line ${JSON.stringify(hits)}`);
  };
  let c;

  /* race, task: Ben must beat Aisha's 8 m/s over 100 m */
  const RACE = { length: 100, runners: [{ name: 'Aisha', speed: 8 }, { name: 'Ben', speed: 6, ctl: { min: 5, max: 10, step: 0.5 } }], goal: { beat: 'Aisha' } };
  await mount('race', RACE);
  expect('race: the head starts at 0 s', (await head()) === 'Time 0.0 s', await head());
  expect('race: asks for a start', (await outText()) === 'Set the speed, then start the race.', await outText());
  expect('race: not ready before a run', !(await call('ready')));
  c = await call('check'); expect('race: a check before the race asks for one', c && !c.ok && /Start the race/.test(c.msg), JSON.stringify(c));
  await start();
  expect('race: both finish, Aisha first', (await outText()) === 'Aisha: 100 m in 12.5 s Ben: 100 m in 16.7 s', await outText());
  expect('race: ready after a run, and a change is told', (await call('ready')) && (await changed()) > 0);
  c = await call('check'); expect('race: 6 m/s loses, with both times and a question', c && !c.ok && /Ben took 16\.7 s and Aisha 12\.5 s\./.test(c.msg) && /\?$/.test(c.msg), JSON.stringify(c));
  await shot('race-lost'); await fits('race lost'); await dash('race lost');
  await more(4);
  expect('race: the stepper reads 8 m/s and resets the race', (await val()) === '8 m/s' && (await head()) === 'Time 0.0 s' && !(await call('ready')), (await val()) + ' | ' + (await head()));
  await start();
  c = await call('check'); expect('race: a tie at 8 m/s does not beat Aisha', c && !c.ok, JSON.stringify(c));
  await more(1); await start();
  c = await call('check'); expect('race: 8.5 m/s wins', c && c.ok, JSON.stringify(c));
  expect('race: Ben first in the results', (await outText()) === 'Ben: 100 m in 11.8 s Aisha: 100 m in 12.5 s', await outText());
  expect('race: a dot each second, 12 for Aisha and 11 for Ben', (await count('.mk')) === 23, String(await count('.mk')));
  await shot('race-won'); await fits('race won');
  await more(3);
  expect('race: the stepper stops at 10 m/s', (await val()) === '10 m/s' && (await disabled('[data-d="1"]')), await val());
  await less(10);
  expect('race: and at 5 m/s', (await val()) === '5 m/s' && (await disabled('[data-d="-1"]')), await val());
  await mount('race', RACE);
  await call('reveal');
  c = await call('check'); expect('race: Show me finds the slowest winning speed, 8.5 m/s', c && c.ok && (await val()) === '8.5 m/s', JSON.stringify(c) + ' ' + (await val()));
  await call('retry');
  expect('race: retry rewinds the race', (await head()) === 'Time 0.0 s' && !(await call('ready')), await head());

  /* race, a still figure: one runner speeding up, speeds hidden */
  await mount('race', { length: 100, hideSpeed: true, runners: [{ name: 'P', speed: 8 }, { name: 'Q', speed: 4, a: 1 }], static: true });
  expect('race still: no buttons', (await count('button')) === 0, String(await count('button')));
  expect('race still: names without speeds', (await text('svg')).includes('P') && !/m\/s/.test(await text('svg')), await text('svg'));
  expect('race still: drawn at the end, Q first', (await head()) === 'Time 12.5 s' && (await outText()) === 'Q: 100 m in 10.7 s P: 100 m in 12.5 s', (await head()) + ' | ' + (await outText()));
  const gaps = await p.evaluate(() => { const ys = {}; document.querySelectorAll('#mt-host .mk').forEach((m) => { (ys[m.getAttribute('cy')] = ys[m.getAttribute('cy')] || []).push(+m.getAttribute('cx')); }); return Object.values(ys).map((xs) => xs.slice(1).map((x, i) => Math.round((x - xs[i]) * 10) / 10)); });
  expect('race still: P’s dots evenly spaced, Q’s gaps growing', gaps.length === 2 && new Set(gaps[0]).size === 1 && gaps[1].every((g, i) => i === 0 || g > gaps[1][i - 1]), JSON.stringify(gaps));
  c = await call('check'); expect('race still: always accepted', c && c.ok, JSON.stringify(c));
  await shot('race-still'); await fits('race still'); await dash('race still');
  expect('race still: a description for a screen reader', /P, 100 m along the track; Q, 100 m along the track\. A dot marks each runner every second\./.test(await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'))));

  /* race, free on Simulate: the last runner gets a stepper */
  await mount('race', { length: 100, runners: [{ name: 'Aisha', speed: 8 }, { name: 'Ben', speed: 6 }] }, { free: true });
  expect('race free: Ben has a stepper and the race a start', (await val()) === '6 m/s' && (await count('.sp-b.go')) === 1, await val());
  c = await call('check'); expect('race free: a check needs nothing', c && c.ok, JSON.stringify(c));
  await fits('race free');

  /* trip, task: Siti's average for the whole trip must be 4 km/h */
  const TRIP = { stages: [{ d: 2, t: 0.5 }, { d: 0, t: 0.5 }, { d: 6, t: 0.25 }], edit: { stage: 2, field: 't', min: 0.25, max: 2, step: 0.25 }, avg: 'line', dmax: 8, tmax: 3, dmajor: 2, tmajor: 0.5, goal: { avg: 4 } };
  await mount('trip', TRIP);
  expect('trip: the table, with the average hidden', (await table()) === 'Stage Distance Time Speed A 2 km 0.5 h 4 km/h B 0 km 0.5 h 0 km/h C 6 km 0.25 h 24 km/h Whole trip 8 km 1.25 h ?', await table());
  expect('trip: the stepper reads 0.25 h and stops there', (await val()) === '0.25 h' && (await disabled('[data-d="-1"]')), await val());
  expect('trip: the dashed line is drawn and named', (await count('.avg')) === 1 && (await note()) === 'The dashed line joins the start to the finish.', await note());
  c = await call('check'); expect('trip: 6.4 km/h is too fast, as a question', c && !c.ok && /now 6\.4 km\/h: 8 km in 1\.25 h\. That is too fast\. Does the trip need more time or less\?/.test(c.msg), JSON.stringify(c));
  await shot('trip-task'); await fits('trip task'); await dash('trip task'); await clearOfLines('trip task');
  await more(7);
  expect('trip: the stepper stops at 2 h', (await val()) === '2 h' && (await disabled('[data-d="1"]')), await val());
  c = await call('check'); expect('trip: 8 km in 3.75 h is too slow', c && !c.ok && /too slow/.test(c.msg), JSON.stringify(c));
  await less(4);
  expect('trip: stage C now 1 h at 6 km/h', (await table()).includes('C 6 km 1 h 6 km/h') && (await table()).endsWith('8 km 2 h ?'), await table());
  c = await call('check'); expect('trip: 1 h gives 4 km/h', c && c.ok, JSON.stringify(c));
  expect('trip: the average shows once right', (await table()).endsWith('Whole trip 8 km 2 h 4 km/h') && /= 8 ÷ 2 = 4 km\/h\. It is the gradient of the dashed line\./.test(await note()), (await table()) + ' | ' + (await note()));
  await shot('trip-done'); await fits('trip done'); await clearOfLines('trip done');
  await less(1);
  expect('trip: a change hides the average again', (await table()).endsWith('?'), await table());
  await mount('trip', TRIP);
  await call('reveal');
  c = await call('check'); expect('trip: Show me sets 1 h', c && c.ok && (await val()) === '1 h', JSON.stringify(c) + ' ' + (await val()));

  /* trip, the coach in two stages with the average shown */
  await mount('trip', { stages: [{ d: 60, t: 1 }, { d: 60, t: 1.5 }], avg: true, static: true, dmax: 120, tmax: 3, dmajor: 20, tmajor: 0.5 });
  expect('trip coach: 48 km/h shown, no stepper', (await table()).endsWith('Whole trip 120 km 2.5 h 48 km/h') && (await count('button')) === 0, await table());
  await shot('trip-coach'); await fits('trip coach'); await dash('trip coach'); await clearOfLines('trip coach');

  /* trip, the van: four stages, no speeds, no average line */
  await mount('trip', { stages: [{ d: 10, t: 0.5 }, { d: 0, t: 0.25 }, { d: 15, t: 0.5 }, { d: 5, t: 0.5 }], speeds: false, static: true, dmax: 30, tmax: 2, dmajor: 5, tmajor: 0.5 });
  expect('trip van: no speed column and no dashed line', !/Speed|km\/h/.test(await table()) && (await count('.avg')) === 0, await table());
  await shot('trip-van'); await fits('trip van'); await clearOfLines('trip van');

  /* trip, free on Simulate: the average always shown */
  await mount('trip', { stages: [{ d: 2, t: 0.5 }, { d: 0, t: 0.5 }, { d: 6, t: 1 }], edit: { stage: 2, field: 't', min: 0.25, max: 3, step: 0.25 }, avg: true, dmax: 8, tmax: 4, dmajor: 2, tmajor: 0.5 }, { free: true });
  await less(3);
  expect('trip free: the fastest stage C leaves the average at 6.4 km/h', (await table()).endsWith('8 km 1.25 h 6.4 km/h'), await table());
  await more(11);
  expect('trip free: the slowest at 8 ÷ 4 = 2 km/h', (await table()).endsWith('8 km 4 h 2 km/h') && (await disabled('[data-d="1"]')), await table());
  await fits('trip free'); await clearOfLines('trip free');

  /* trip, there and back: Mei's ride on clock times, no table */
  const MEI = { stages: [{ d: 12, t: 1 }, { d: 0, t: 1.5 }, { d: -12, t: 1.5 }], clock: 9, ylabel: 'distance from home (km)', table: false, static: true, dmax: 15, dmajor: 3, tmax: 4, tmajor: 1, tminor: 0.5 };
  await mount('trip', MEI);
  expect('trip home: clock times on the axis', /9 am.*10 am.*11 am.*noon.*1 pm/.test(await text('svg')) && /time of day/.test(await text('svg')) && /distance from home \(km\)/.test(await text('svg')), await text('svg'));
  expect('trip home: no table, no dashed line, half hour lines', (await count('.sp-tb')) === 0 && (await count('.avg')) === 0 && (await count('.gr.mi')) === 9, String(await count('.gr.mi')));
  const yEnd = await p.evaluate(() => { const d = document.querySelector('#mt-host .seg').getAttribute('d').trim().split(/[ML]/).filter(Boolean).map((q) => q.trim().split(/\s+/).map(Number)); return [d[0][1], d[3][1], d[1][1], d[2][1]]; });
  expect('trip home: the line ends at home, level at the park', Math.abs(yEnd[0] - yEnd[1]) < 0.2 && Math.abs(yEnd[2] - yEnd[3]) < 0.2, JSON.stringify(yEnd));
  expect('trip home: the way back described as back', /stage C, 12 km back towards the start in 1\.5 h/.test(await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'))));
  await shot('trip-home'); await fits('trip home'); await dash('trip home'); await clearOfLines('trip home');
  await mount('trip', Object.assign({}, MEI, { table: true }));
  expect('trip home table: the way back is a positive distance and speed, and the trip 24 km', (await table()).includes('C back 12 km 1.5 h 8 km/h') && (await table()).includes('Whole trip 24 km 4 h ?'), await table());

  /* trip, there and back as a task: Jun's walk home set for an average of 2.4 km/h */
  const JUN = { stages: [{ d: 3, t: 0.75 }, { d: 0, t: 1.25 }, { d: -3, t: 1.5 }], edit: { stage: 2, field: 't', min: 0.25, max: 2, step: 0.25 }, goal: { avg: 2.4 }, ylabel: 'distance from home (km)', dmax: 4, dmajor: 1, tmax: 4, tmajor: 0.5 };
  await mount('trip', JUN);
  c = await call('check'); expect('trip Jun: 6 km in 3.5 h is too slow', c && !c.ok && /now 1\.71 km\/h: 6 km in 3\.5 h\. That is too slow/.test(c.msg), JSON.stringify(c));
  await less(4);
  c = await call('check'); expect('trip Jun: 0.5 h home gives 2.4 km/h, with the working', c && c.ok && /= 6 ÷ 2\.5 = 2\.4 km\/h\.$/.test(await note()), JSON.stringify(c) + ' ' + (await note()));
  await shot('trip-jun'); await fits('trip jun'); await clearOfLines('trip jun');
  await mount('trip', JUN); await call('reveal');
  c = await call('check'); expect('trip Jun: Show me sets 0.5 h', c && c.ok && (await val()) === '0.5 h', JSON.stringify(c) + ' ' + (await val()));

  /* dnl, free: km/h over m/s */
  const tapAt = async (bv, bmax) => {
    const pt = await p.evaluate(([bv, bmax]) => { const svg = document.querySelector('#mt-host svg'), r = svg.getBoundingClientRect(); return { x: r.left + ((40 + (bv / bmax) * 256) / 340) * r.width, y: r.top + r.height * 0.55 }; }, [bv, bmax]);
    await p.mouse.click(pt.x, pt.y);
  };
  await mount('dnl', { a: { unit: 'km/h' }, b: { unit: 'm/s', max: 40, major: 10 }, k: 3.6, v: 10, step: 1 }, { free: true });
  expect('dnl: 10 m/s is 36 km/h', (await head()) === '36 km/h = 10 m/s', await head());
  expect('dnl: the rule in the note', (await note()) === 'To go from m/s to km/h, multiply by 3.6; to go back, divide by 3.6.', await note());
  expect('dnl: both scales labelled', /0.*10.*20.*30.*40/.test(await text('svg')) && /36.*72.*108.*144/.test(await text('svg')), await text('svg'));
  await more(1);
  expect('dnl: a step makes 11 m/s, 39.6 km/h', (await head()) === '39.6 km/h = 11 m/s', await head());
  await tapAt(20, 40);
  expect('dnl: a tap at 20 m/s reads 72 km/h', (await head()) === '72 km/h = 20 m/s', await head());
  await p.focus('#mt-host svg'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
  expect('dnl: the keys move it to 22 m/s', (await head()) === '79.2 km/h = 22 m/s', await head());
  await tapAt(40, 40);
  expect('dnl: the end of the scale, and the stepper stops', (await head()) === '144 km/h = 40 m/s' && (await disabled('[data-d="1"]')), await head());
  await shot('dnl-free'); await fits('dnl free'); await dash('dnl free');

  /* dnl, still: the scales and the rule only */
  await mount('dnl', { a: { unit: 'km/h' }, b: { unit: 'm/s', max: 40, major: 10 }, k: 3.6, pointer: false, static: true });
  expect('dnl still: the rule as speeds, no pointer and no buttons', (await head()) === 'speed in km/h = speed in m/s × 3.6' && (await count('.ptr')) === 0 && (await count('button')) === 0 && (await note()) === '', (await head()) + ' | ' + (await note()));
  await fits('dnl still'); await dash('dnl still');

  /* dnl, the lesson task: 90 km/h in steps of 2.5 m/s */
  await mount('dnl', { a: { unit: 'km/h' }, b: { unit: 'm/s', max: 40, major: 10 }, k: 3.6, v: 10, step: 2.5, goal: { a: 90 } });
  c = await call('check'); expect('dnl 90: 36 km/h is not 90', c && !c.ok && /The pointer is at 36 km\/h\. Move it to 90 km\/h/.test(c.msg), JSON.stringify(c));
  await more(6);
  c = await call('check'); expect('dnl 90: six steps reach 90 km/h = 25 m/s', c && c.ok && (await head()) === '90 km/h = 25 m/s', JSON.stringify(c) + ' ' + (await head()));

  /* dnl, task: find 72 km/h with the km/h reading hidden */
  await mount('dnl', { a: { unit: 'km/h' }, b: { unit: 'm/s', max: 40, major: 10 }, k: 3.6, v: 10, step: 1, hide: 'a', goal: { a: 72 } });
  expect('dnl task: the km/h reading is hidden', (await head()) === '? km/h = 10 m/s', await head());
  c = await call('check'); expect('dnl task: 10 m/s is not 72 km/h', c && !c.ok && /Move it to 72 km\/h/.test(c.msg), JSON.stringify(c));
  await more(10);
  c = await call('check'); expect('dnl task: 20 m/s is 72 km/h', c && c.ok, JSON.stringify(c));
  await mount('dnl', { a: { unit: 'km/h' }, b: { unit: 'm/s', max: 40, major: 10 }, k: 3.6, v: 0, stepA: 3.6, hide: 'b', goal: { b: 15 } });
  await more(3);
  expect('dnl task: steps in km/h, the m/s hidden', (await head()) === '10.8 km/h = ? m/s' && (await val()) === '10.8 km/h', (await head()) + ' | ' + (await val()));
  await call('reveal');
  c = await call('check'); expect('dnl task: Show me reaches 15 m/s, 54 km/h', c && c.ok && (await head()) === '54 km/h = 15 m/s', JSON.stringify(c) + ' ' + (await head()));
  await fits('dnl task');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
