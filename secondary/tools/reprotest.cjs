// The reproduction widgets, with real taps: repsys (both systems to look at, every part tapped on its
// drawing and on its label, with the keyboard; every part's tap area checked to hit that part and no
// other; the find goal with a wrong part told why; the order goal for the sperm and for the sperm's
// way to the egg, a wrong part and a wrong start each told why, start again, reveal, lock; the
// lettered figure, which ignores taps), journey (every step forward and back, the buttons at each
// end, the goal at the last step, reveal, lock, the static figure) and cycle (every day of 28 with
// its readout, the reach goal, the day goal and the fertile goal with wrong days told why, reveal,
// lock, the static figure with the fertile days) and deal (cards tapped from every pair, a card
// changed within a pair, the keyboard, Fertilise only when both sex cells are full, two children the
// same and then different, Choose for me, Start again, reveal, lock, the static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another or leave it.
// usage: node reprotest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `rp-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-biology';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    if (cfg && cfg.__wrong) { const t = cfg.__wrong; cfg.goal.wrong = (d) => `${t} ${d}`; delete cfg.__wrong; }
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'biology', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const clean = (s) => s.replace(/[  ]/g, ' ');
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent).then(clean).catch(() => '');
  const bad = () => p.$eval('#mt-host .nw-note', (e) => e.classList.contains('bad')).catch(() => false);
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ')).then(clean).catch(() => '');
  const drawn = () => p.$eval('#mt-host svg', (e) => [...e.querySelectorAll('text')].map((t) => t.textContent.trim()).filter(Boolean).join(' ')).then(clean).catch(() => '');
  const btnOff = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled).catch(() => null);
  const click = (sel) => p.locator(`#mt-host ${sel}`).first().click().then(() => p.waitForTimeout(30));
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
      });
      return res.slice(0, 4);
    });
    if (o.length) issues.push(`${tag}: labels overlap ${JSON.stringify(o)}`);
  };
  const all = async (tag) => { await dash(tag); await wide(tag); await overlap(tag); await shot(tag.replace(/[^a-z0-9]+/gi, '-')); };

  // A tap at a point of the drawing (viewBox units), as a finger would land.
  const tapAt = async (x, y) => {
    const pt = await p.evaluate(([x, y]) => { const svg = document.querySelector('#mt-host svg'), m = svg.getScreenCTM(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }, [x, y]);
    await p.mouse.click(pt[0], pt[1]); await p.waitForTimeout(30);
  };
  const hitAt = (x, y) => p.evaluate(([x, y]) => { const svg = document.querySelector('#mt-host svg'), m = svg.getScreenCTM(); const e = document.elementFromPoint(m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f); const g = e && e.closest('[data-p]'); return g ? g.dataset.p : (e ? e.tagName : 'none'); }, [x, y]);
  const tapLabel = (id) => p.locator(`#mt-host svg g[data-p="${id}"][tabindex] text`).first().click().then(() => p.waitForTimeout(30));
  const onParts = () => p.$$eval('#mt-host svg g.rptap.on', (x) => [...new Set(x.map((g) => g.dataset.p))].sort().join(','));

  const parts = await p.evaluate(() => ({ F: Studio.REPRO.F_PARTS, M: Studio.REPRO.M_PARTS }));
  // A point on each part's drawing, where a finger would tap it.
  const SAMPLE = {
    female: { ovary: [96, 140], oviduct: [107, 91], uterus: [170, 120], cervix: [170, 190], vagina: [170, 232] },
    male: { bladder: [170, 70], gland: [170, 109], spermduct: [115, 166], urethra: [170, 150], testis: [143, 232], penis: [170, 222], scrotum: [137, 258] },
  };

  // 1. repsys, look: both systems
  for (const sys of ['female', 'male']) {
    const P = sys === 'male' ? parts.M : parts.F;
    await mount('repsys', { sys });
    expect(`repsys ${sys}: look starts with a prompt`, /tap one/.test(await readout()) && /Tap any part/.test(await note()), await readout());
    const names = await drawn();
    expect(`repsys ${sys}: every name drawn`, Object.values(P).every((q) => names.toLowerCase().includes(q.name.toLowerCase())), names);
    expect(`repsys ${sys}: one tab stop for each part`, (await count('svg g[tabindex]')) === Object.keys(P).length, String(await count('svg g[tabindex]')));
    await all(`repsys ${sys} look`);
    for (const [id, [x, y]] of Object.entries(SAMPLE[sys])) {
      const h = await hitAt(x, y);
      expect(`repsys ${sys}: the ${id} is hit on its drawing`, h === id, `${h} at ${x},${y}`);
      await tapAt(x, y);
      const r = await readout();
      expect(`repsys ${sys}: tapping the ${id} reads its job`, r.toLowerCase().startsWith(P[id].name.toLowerCase()) && r.includes(P[id].job.slice(0, 20)) && (await onParts()) === id, `${r} / on ${await onParts()}`);
      await all(`repsys ${sys} tap ${id}`);
    }
    for (const id of Object.keys(P)) {
      await tapLabel(id);
      expect(`repsys ${sys}: the ${id} label taps`, (await onParts()) === id, await onParts());
    }
    // the keyboard
    await p.locator(`#mt-host svg g[data-p="${Object.keys(P)[0]}"][tabindex]`).first().focus();
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(30);
    const k1 = await onParts();
    expect(`repsys ${sys}: Tab then Enter chooses a part`, k1 && k1 !== Object.keys(P)[0] || Object.keys(P).length === 1, k1);
    await p.keyboard.press('Tab'); await p.keyboard.press(' '); await p.waitForTimeout(30);
    expect(`repsys ${sys}: Space chooses too`, (await onParts()) && (await onParts()) !== k1, await onParts());
    expect(`repsys ${sys}: changed is called`, (await p.evaluate(() => window.__changed)) > 0);
    expect(`repsys ${sys}: look is always ready`, (await call('ready')) === true && (await call('check')).ok);
  }

  // 2. repsys, find
  await mount('repsys', { sys: 'female', goal: { find: 'cervix', wrong: { uterus: 'The uterus is above it.' } } });
  expect('repsys find: not ready before a tap', (await call('ready')) === false && /Tap a part first/.test((await call('check')).msg));
  await tapAt(...SAMPLE.female.uterus);
  expect('repsys find: chosen part named', /Your choice \| uterus/.test(await readout()) && /You chose the uterus/.test(await note()), await readout());
  let c = await call('check');
  expect('repsys find: a custom wrong message', !c.ok && c.msg === 'The uterus is above it.', JSON.stringify(c));
  await tapAt(...SAMPLE.female.vagina);
  c = await call('check');
  expect('repsys find: a default wrong message names the part and its job', !c.ok && /^Not the vagina: /.test(c.msg) && !/: [A-Z]/.test(c.msg), JSON.stringify(c));
  await all('repsys find wrong');
  await call('retry');
  expect('repsys find: retry clears the choice', (await call('ready')) === false);
  await tapAt(...SAMPLE.female.cervix);
  expect('repsys find: the right part passes', (await call('check')).ok);
  await p.evaluate(() => window.__w.lock(true));
  await tapAt(...SAMPLE.female.ovary);
  expect('repsys find: locked ignores taps', (await onParts()) === 'cervix' && (await count('svg g[tabindex]')) === 0, await onParts());
  await mount('repsys', { sys: 'female', goal: { find: 'oviduct' } });
  await call('reveal');
  expect('repsys find: reveal', (await call('check')).ok && (await onParts()) === 'oviduct');
  await all('repsys find reveal');

  // 3. repsys, order: the sperm's way out
  const pathM = { order: ['testis', 'spermduct', 'urethra'], who: 'a sperm', start: 'Where are sperm made?', prompt: 'Tap where sperm are made.', done: 'Out through the penis.' };
  await mount('repsys', { sys: 'male', goal: pathM });
  expect('repsys order: starts with a prompt and a disabled Start again', /Tap where sperm are made/.test(await note()) && (await btnOff('button')) === true && /0 of 3/.test(await readout()), await note());
  await tapAt(...SAMPLE.male.urethra);
  expect('repsys order: a wrong start', (await bad()) && (await note()) === 'Where are sperm made?' && /0 of 3/.test(await readout()), await note());
  await tapAt(...SAMPLE.male.testis);
  expect('repsys order: the first part', /1 of 3/.test(await readout()) && /Last part \| testis/.test(await readout()) && !(await bad()) && (await count('svg .rpbadge')) === 1, await readout());
  await tapAt(...SAMPLE.male.gland);
  expect('repsys order: a wrong next part told why', (await bad()) && (await note()) === 'Not the prostate gland. Where does a sperm go straight after the testis?', await note());
  await all('repsys order wrong');
  await tapAt(...SAMPLE.male.testis);
  expect('repsys order: a part tapped twice is ignored', /1 of 3/.test(await readout()));
  expect('repsys order: not ready part way', (await call('ready')) === false && /Tap every part/.test((await call('check')).msg));
  await tapAt(...SAMPLE.male.spermduct); await tapAt(...SAMPLE.male.urethra);
  expect('repsys order: done', /3 of 3/.test(await readout()) && (await note()) === 'Out through the penis.' && (await call('check')).ok && (await count('svg .rpbadge')) === 3, await note());
  await all('repsys order done');
  await tapAt(...SAMPLE.male.penis);
  expect('repsys order: nothing after the last', /3 of 3/.test(await readout()));
  await click('button');
  expect('repsys order: start again', /0 of 3/.test(await readout()) && (await count('svg .rpbadge')) === 0 && (await call('ready')) === false);
  await call('reveal');
  expect('repsys order: reveal', (await call('check')).ok && (await count('svg .rpbadge')) === 3);
  await p.evaluate(() => window.__w.lock(true));
  expect('repsys order: lock', (await btnOff('button')) === true && (await count('svg g[tabindex]')) === 0);
  // the female way, and the figure with the path already done
  const pathF = { order: ['vagina', 'cervix', 'uterus', 'oviduct'], who: 'the sperm' };
  await mount('repsys', { sys: 'female', goal: pathF });
  await tapAt(...SAMPLE.female.vagina); await tapAt(...SAMPLE.female.uterus);
  expect('repsys female order: skipping the cervix', /Where does the sperm go straight after the vagina/.test(await note()), await note());
  for (const id of ['cervix', 'uterus', 'oviduct']) await tapAt(...SAMPLE.female[id]);
  expect('repsys female order: done', (await call('check')).ok && /Every part, in order/.test(await note()), await note());
  await all('repsys female order done');
  await mount('repsys', { sys: 'male', goal: pathM, at: 'end', static: true }, { figure: true });
  expect('repsys: a figure has no button and no tab stops', (await count('button')) === 0 && (await count('svg g[tabindex]')) === 0);
  await all('repsys figure');

  // 4. repsys, lettered
  await mount('repsys', { sys: 'female', letters: true, static: true }, { figure: true });
  const lt = await drawn();
  expect('repsys letters: A to E, no names', /\bA\b/.test(lt) && /\bE\b/.test(lt) && !/uterus/i.test(lt), lt);
  const letterOf = await p.evaluate(() => { const o = {}; document.querySelectorAll('#mt-host svg g[data-p] text.rpname').forEach((t) => { o[t.closest('[data-p]').dataset.p] = t.textContent.trim(); }); return o; });
  expect('repsys letters: the uterus is C, as the quiz expects', letterOf.uterus === 'C' && letterOf.oviduct === 'A' && letterOf.ovary === 'B', JSON.stringify(letterOf));
  await tapAt(...SAMPLE.female.uterus);
  expect('repsys letters: taps ignored', (await onParts()) === '' && /lettered/.test(await readout()));
  await all('repsys letters female');
  await mount('repsys', { sys: 'male', letters: true, static: true }, { figure: true });
  const lm = await drawn();
  expect('repsys letters: male A to G', /\bA\b/.test(lm) && /\bG\b/.test(lm) && !/testis/i.test(lm), lm);
  await all('repsys letters male');

  // 5. journey
  const steps = await p.evaluate(() => Studio.JOURNEY);
  await mount('journey', { goal: { end: true } });
  expect('journey: starts at the first step', (await note()) === steps[0].text && (await btnOff('[data-go="-1"]')) === true && (await btnOff('[data-go="1"]')) === false, await note());
  expect('journey: not ready at the start', (await call('ready')) === false && /Follow every step/.test((await call('check')).msg));
  for (let i = 0; i < steps.length; i++) {
    expect(`journey: step ${i + 1} text`, (await note()) === steps[i].text && (await readout()).includes(steps[i].name), `${await readout()} / ${await note()}`);
    await all(`journey step ${steps[i].key}`);
    if (i < steps.length - 1) await click('[data-go="1"]');
  }
  expect('journey: the last step', (await btnOff('[data-go="1"]')) === true && (await call('ready')) === true && (await call('check')).ok);
  const fuse = await (async () => { for (let i = 0; i < 2; i++) await click('[data-go="-1"]'); return drawn(); })();
  expect('journey: the inset at fertilisation', /close up, not to scale/.test(fuse) && (await note()) === steps[3].text, fuse);
  await click('[data-go="-1"]');
  expect('journey: back again', (await note()) === steps[2].text);
  await p.evaluate(() => window.__w.lock(true));
  expect('journey: lock', (await btnOff('[data-go="1"]')) === true && (await btnOff('[data-go="-1"]')) === true);
  await mount('journey', { goal: { end: true } });
  await call('reveal');
  expect('journey: reveal', (await call('check')).ok && (await note()) === steps[steps.length - 1].text);
  await mount('journey', { step: 'fuse', static: true }, { figure: true });
  expect('journey: static figure', (await count('button')) === 0 && (await note()) === steps[3].text);
  await all('journey static');

  // 6. cycle
  const C = await p.evaluate(() => ({ LEN: Studio.CYCLE.LEN, MENS: Studio.CYCLE.MENS, OVUL: Studio.CYCLE.OVUL }));
  await mount('cycle', { goal: { reach: 28 } });
  expect('cycle: starts on day 1', /Day \| 1 of 28/.test(await readout()) && /menstruation/.test(await readout()) && /Step on/.test(await note()), await readout());
  expect('cycle: not ready on day 1', (await call('ready')) === false && /Step on to day 28/.test((await call('check')).msg));
  expect('cycle: minus off on day 1', (await btnOff('[data-d="-1"]')) === true);
  for (let d = 1; d <= C.LEN; d++) {
    const r = await readout();
    const egg = d < C.OVUL ? 'ripening in an ovary' : d === C.OVUL ? 'released into the oviduct' : d === C.OVUL + 1 ? 'in the oviduct' : 'none';
    const lin = d <= C.MENS ? 'breaking down' : d < C.OVUL ? 'building up again' : 'thick and ready';
    expect(`cycle: day ${d}`, r.includes(`${d} of 28`) && r.includes(egg) && r.includes(lin) && (await drawn()).includes(` ${d} `) , r);
    if ([1, 3, 5, 6, 10, 13, 14, 15, 16, 21, 28].includes(d)) await all(`cycle day ${d}`);
    if (d < C.LEN) await click('[data-d="1"]');
  }
  expect('cycle: plus off on day 28', (await btnOff('[data-d="1"]')) === true);
  expect('cycle: reach passes', (await call('ready')) === true && (await call('check')).ok);
  await click('[data-d="-1"]');
  expect('cycle: stepping back keeps the reach', (await call('check')).ok);
  await p.evaluate(() => window.__w.lock(true));
  expect('cycle: lock', (await btnOff('[data-d="-1"]')) === true && (await btnOff('[data-d="1"]')) === true);
  // the day of release
  await mount('cycle', { goal: { days: [14, 14] }, __wrong: 'Not on day' });
  expect('cycle: the day goal not ready before moving', (await call('ready')) === false);
  for (let i = 0; i < 9; i++) await click('[data-d="1"]');
  c = await call('check');
  expect('cycle: a wrong day told why', !c.ok && c.msg === 'Not on day 10', JSON.stringify(c));
  for (let i = 0; i < 4; i++) await click('[data-d="1"]');
  expect('cycle: day 14 passes', (await call('check')).ok && /releases an egg/.test(await note()), await note());
  await mount('cycle', { goal: { days: [14, 14] } });
  await click('[data-d="1"]');
  c = await call('check');
  expect('cycle: a default wrong message', !c.ok && /On day 2, the egg is ripening in an ovary/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  expect('cycle: reveal day 14', (await call('check')).ok && /14 of 28/.test(await readout()));
  // the fertile days
  await mount('cycle', { fertile: true, goal: { days: [11, 17] } });
  expect('cycle: fertile band drawn', /fertile/.test(await drawn()) && (await count('svg .rpdialf')) === 1 && (await count('svg .rpbandf')) === 1, await drawn());
  for (let i = 0; i < 9; i++) await click('[data-d="1"]');
  expect('cycle: day 10 is not fertile', !(await call('check')).ok);
  await click('[data-d="1"]');
  expect('cycle: day 11 is fertile', (await call('check')).ok);
  await all('cycle fertile 11');
  await mount('cycle', { fertile: true, goal: { days: [11, 17] } });
  await call('reveal');
  expect('cycle: reveal fertile', (await call('check')).ok && /14 of 28/.test(await readout()), await readout());
  await mount('cycle', { day: 14, fertile: true, static: true }, { figure: true });
  expect('cycle: static has no stepper', (await count('button')) === 0 && /14 of 28/.test(await readout()));
  await all('cycle static');
  await mount('cycle', { reach: 0 }, { free: true });
  expect('cycle: free has no goal', (await call('ready')) === true && (await call('check')).ok);

  // 7. deal: one card from each pair
  const card = (who, k, i) => `svg [data-who="${who}"][data-k="${k}"][data-i="${i}"]`;
  await mount('deal', { goal: { differ: true }, seed: 3 });
  expect('deal: starts empty', /Egg \| 0 of 4 cards/.test(await readout()) && /none yet/.test(await readout()) && /No child yet/.test(await drawn()), await readout());
  expect('deal: Fertilise and Start again off at first', (await btnOff('[data-a="fert"]')) === true && (await btnOff('[data-a="clear"]')) === true && (await btnOff('[data-a="deal"]')) === false);
  expect('deal: sixteen cards to tap', (await count('svg [data-who][tabindex]')) === 16);
  expect('deal: not ready, needs two children', (await call('ready')) === false && /at least two children/.test((await call('check')).msg));
  await all('deal empty');
  await click(card('m', 0, 0));
  expect('deal: a card chosen', /Egg \| 1 of 4 cards/.test(await readout()) && (await count('svg .rpcard.on')) === 1 && (await count('svg .rpcard.off')) === 1 && /7 still to choose/.test(await note()), await note());
  await click(card('m', 0, 1));
  expect('deal: the other card of a pair replaces it', /Egg \| 1 of 4 cards/.test(await readout()) && (await p.$eval(`#mt-host ${card('m', 0, 1)}`, (e) => e.classList.contains('on'))), await readout());
  for (let k = 1; k < 4; k++) await click(card('m', k, k % 2));
  await p.locator(`#mt-host ${card('d', 0, 0)}`).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(30);
  expect('deal: Enter on a card chooses it', /Sperm \| 1 of 4 cards/.test(await readout()), await readout());
  await p.locator(`#mt-host ${card('d', 1, 1)}`).focus(); await p.keyboard.press(' '); await p.waitForTimeout(30);
  expect('deal: Space too', /Sperm \| 2 of 4 cards/.test(await readout()), await readout());
  expect('deal: Fertilise still off', (await btnOff('[data-a="fert"]')) === true);
  await click(card('d', 2, 0)); await click(card('d', 3, 1));
  expect('deal: both full', /Fertilise them/.test(await note()) && (await btnOff('[data-a="fert"]')) === false && (await btnOff('[data-a="deal"]')) === true, await note());
  await all('deal full');
  await click('[data-a="fert"]');
  expect('deal: child 1', /Children \| 1/.test(await readout()) && /child 1/.test(await drawn()) && /Egg \| 0 of 4 cards/.test(await readout()) && /Make another/.test(await note()), await readout());
  expect('deal: one child is not enough', (await call('ready')) === false);
  // the same cards again
  await click(card('m', 0, 1)); for (let k = 1; k < 4; k++) await click(card('m', k, k % 2));
  for (const [k, i] of [[0, 0], [1, 1], [2, 0], [3, 1]]) await click(card('d', k, i));
  await click('[data-a="fert"]');
  expect('deal: two the same', /2, all alike/.test(await readout()) && /exactly the cards of child 1/.test(await note()), `${await readout()} / ${await note()}`);
  c = await call('check');
  expect('deal: alike children fail', !c.ok && /exactly the same cards/.test(c.msg), JSON.stringify(c));
  await all('deal alike');
  await click(card('m', 2, 1));
  await click('[data-a="deal"]');
  expect('deal: Choose for me fills the rest', /Egg \| 4 of 4/.test(await readout()) && /Sperm \| 4 of 4/.test(await readout()) && (await p.$eval(`#mt-host ${card('m', 2, 1)}`, (e) => e.classList.contains('on'))), await readout());
  await click('[data-a="fert"]');
  expect('deal: a different third child passes', /Children \| 3/.test(await readout()) && (await call('check')).ok && /child 2/.test(await drawn()) && /child 3/.test(await drawn()) && !/child 1/.test(await drawn()), `${await readout()} / ${await drawn()}`);
  await all('deal three');
  await click('[data-a="clear"]');
  expect('deal: start again', /none yet/.test(await readout()) && (await call('ready')) === false && (await btnOff('[data-a="clear"]')) === true);
  await call('reveal');
  expect('deal: reveal', (await call('check')).ok && /2, every one different/.test(await readout()), await readout());
  await p.evaluate(() => window.__w.lock(true));
  await click(card('m', 0, 0)).catch(() => {});
  expect('deal: lock', (await btnOff('[data-a="deal"]')) === true && (await btnOff('[data-a="fert"]')) === true && (await count('svg [data-who][tabindex]')) === 0 && /Egg \| 0 of 4/.test(await readout()), await readout());
  await mount('deal', { at: 'end', static: true }, { figure: true });
  expect('deal: static', (await count('button')) === 0 && /^Children \| 2, every one different$/.test(await readout()) && /child 1/.test(await drawn()), await readout());
  await all('deal static');
  await mount('deal', {}, { free: true });
  await click('[data-a="deal"]'); await click('[data-a="fert"]');
  expect('deal: free play', (await call('ready')) === true && /Children \| 1/.test(await readout()));
  await all('deal free');

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
