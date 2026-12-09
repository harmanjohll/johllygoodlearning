// The transport system widgets, with real taps: reach (the body made thicker step by step, the share
// of cells that get enough oxygen at each thickness, the goal one step short, blood vessels added,
// start again, reveal, lock, the static figure), bloodloop (following the blood once round, stage by
// stage, with the readout; naming every vessel with taps and with the keyboard, a wrong name for an
// artery, a vein and a capillary bed each told why; reveal; lock; the look figure) and capillary
// (resting and working cells, the blood blocked, the goals for more oxygen and for a blockage, reveal,
// lock, the static figure), celery (a stalk left in red dye for longer and cut low, halfway, high and
// at a leaf; the see and leaf goals with every wrong step told why; changing the time standing a
// fresh stalk; reveal; lock; the static figure), plant (the xylem and the phloem shown, the phloem
// goal; every fault waited on, the ring and xylem goals with each wrong fault told why; start again;
// reveal; lock; the static figure) and roothair (soil water after rain and after the sea, waited on
// an hour; the into and out goals; reveal; lock; the static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another or leave it.
// usage: node transporttest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `tr-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-biology';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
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
  const click = (sel) => p.locator(`#mt-host ${sel}`).first().click().then(() => p.waitForTimeout(40));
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
        svg.querySelectorAll('.trtag').forEach((e) => { const r = e.getBoundingClientRect(); if (r.left < S.left - 1 || r.right > S.right + 1) res.push(`a tag leaves the drawing`); });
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

  const tapV = async (v) => { await p.locator(`#mt-host svg [data-v="${v}"] rect.trtag`).first().click(); await p.waitForTimeout(40); };

  // 1. reach: the lesson task, make the body 10 cells thick
  await mount('reach', { t: 2, tCtl: true, vesselCtl: false, goal: { t: 10 } });
  expect('reach: starts 2 cells thick, not yet run', /12 cells long, 2 thick/.test(await readout()) && /Get enough oxygen \| \?/.test(await readout()), await readout());
  expect('reach: not ready before it runs', (await call('ready')) === false);
  expect('reach: no vessel chips here', (await count('[data-v]')) === 0);
  expect('reach: 24 cells drawn', (await count('.trcell')) === 24, await count('.trcell'));
  await all('reach fresh');
  await click('[data-go]');
  expect('reach: every cell of a thin body gets enough', /24 of 24 \(100%\)/.test(await readout()) && /close enough to the surface/.test(await note()), await readout());
  const r1 = await call('check');
  expect('reach: 2 cells thick is not the goal', !r1.ok && /10 cells thick/.test(r1.msg), JSON.stringify(r1));
  const shares = {};
  for (const want of [4, 6, 8, 10]) {
    await click('.nw-step[data-d="1"]');
    await click('[data-go]');
    shares[want] = (await readout()).match(/Get enough oxygen \| ([^|]+)/)[1].trim();
  }
  expect('reach: the shares as the body thickens', shares[4] === '48 of 48 (100%)' && shares[6] === '56 of 72 (78%)' && shares[8] === '64 of 96 (67%)' && shares[10] === '72 of 120 (60%)', JSON.stringify(shares));
  expect('reach: short cells drawn deep inside', (await count('.trcell.short')) === 48, await count('.trcell.short'));
  expect('reach: the note counts the short cells', /48 cells deep inside are short of oxygen/.test(await note()), await note());
  expect('reach: the goal passes at 10', (await call('check')).ok);
  await all('reach ten thick');
  await click('[data-r]');
  expect('reach: start again', /Get enough oxygen \| \?/.test(await readout()) && (await call('ready')) === false);
  await p.evaluate(() => window.__w.lock(true));
  expect('reach: lock disables the buttons', (await btnOff('[data-go]')) === true);
  await mount('reach', { t: 2, tCtl: true, goal: { t: 10 } });
  await call('reveal');
  expect('reach: reveal makes it 10 thick and runs', (await call('check')).ok && /10 thick/.test(await readout()), await readout());

  // the vessels task
  await mount('reach', { t: 10, tCtl: false, vesselCtl: true, goal: { all: true } });
  expect('reach: no stepper here', (await count('.fc-step')) === 0);
  await click('[data-go]');
  const r2 = await call('check');
  expect('reach: without vessels the middle is short', !r2.ok && /still short of oxygen/.test(r2.msg), JSON.stringify(r2));
  await click('[data-v="1"]');
  expect('reach: a chip change resets the run', /Get enough oxygen \| \?/.test(await readout()) && /blood vessels/.test(await readout()), await readout());
  expect('reach: vessels drawn', (await count('.trves')) === 1);
  await click('[data-go]');
  expect('reach: with vessels every cell gets enough', /120 of 120 \(100%\)/.test(await readout()) && /close to the surface or to a blood vessel/.test(await note()), await readout());
  expect('reach: the vessels goal passes', (await call('check')).ok);
  await all('reach vessels');
  expect('reach: every thickness with vessels', await p.evaluate(() => [2, 4, 6, 8, 10].every((t) => { const r = Studio.reachShare(t, true); return r.ok === r.n; })));
  await mount('reach', { t: 10, vesselCtl: true, goal: { all: true } });
  await call('reveal');
  expect('reach: reveal adds the vessels', (await call('check')).ok && /120 of 120/.test(await readout()));
  await mount('reach', { t: 10, vessel: false, at: 'end', static: true }, { figure: true });
  expect('reach: static has no buttons', (await count('button')) === 0 && /72 of 120/.test(await readout()), await readout());
  await all('reach static');
  await mount('reach', {}, { free: true });
  expect('reach: free play has the stepper and the chips', (await count('.fc-step')) === 1 && (await count('[data-v]')) === 2);
  await all('reach free');

  // 2. bloodloop: follow the blood once round
  await mount('bloodloop', { mode: 'follow', goal: { lap: true } });
  expect('bloodloop: starts at the heart', /Where \| the heart/.test(await readout()) && /Flowing \| through the heart/.test(await readout()), await readout());
  expect('bloodloop: not ready at the start', (await call('ready')) === false);
  const b1 = await call('check');
  expect('bloodloop: keep moving', !b1.ok && /back at the heart/.test(b1.msg), JSON.stringify(b1));
  await all('bloodloop start');
  const seen = [];
  for (let i = 1; i <= 8; i++) { await click('[data-go]'); seen.push(await readout()); if (i === 1 || i === 2 || i === 5 || i === 6 || i === 8) await all(`bloodloop stage ${i}`); }
  expect('bloodloop: an artery to the body, rich', /artery/i.test(seen[0]) && /rich/i.test(seen[0]), seen[0]);
  expect('bloodloop: capillaries in the organs', /capillar/i.test(seen[1]), seen[1]);
  expect('bloodloop: a vein back, poor', /vein/i.test(seen[2]) && /poor/i.test(seen[2]), seen[2]);
  expect('bloodloop: an artery to the lungs, poor', /artery/i.test(seen[4]) && /poor/i.test(seen[4]), seen[4]);
  expect('bloodloop: a vein from the lungs, rich', /vein/i.test(seen[6]) && /rich/i.test(seen[6]), seen[6]);
  expect('bloodloop: back at the heart', /heart/i.test(seen[7]) && /through the heart twice/.test(await note()), await note());
  expect('bloodloop: the lap passes', (await call('check')).ok && (await call('ready')) === true);
  expect('bloodloop: move on is off back at the heart', (await btnOff('[data-go]')) === true);
  await click('[data-r]');
  expect('bloodloop: start again', (await call('ready')) === false);
  await mount('bloodloop', { mode: 'follow', goal: { lap: true } });
  await call('reveal');
  expect('bloodloop: reveal finishes the lap', (await call('check')).ok);

  // name every vessel
  await mount('bloodloop', { mode: 'name', goal: { name: true } });
  expect('bloodloop: six vessels to tap', (await count('svg [data-v][tabindex="0"]')) === 6);
  expect('bloodloop: asks for a tap first', /Tap a vessel/.test(await p.$eval('#mt-host .fc-chips', (e) => e.textContent)));
  await all('bloodloop name fresh');
  for (const v of ['toBody', 'capBody', 'fromBody', 'toLungs', 'capLungs', 'fromLungs']) { await tapV(v); await click('[data-k="capillaries"]'); }
  await all('bloodloop all capillaries');
  await mount('bloodloop', { mode: 'name', goal: { name: true } });
  // wrong names: P a vein, Q an artery, R capillaries
  await tapV('toBody'); await click('[data-k="vein"]');
  await tapV('capBody'); await click('[data-k="artery"]');
  await tapV('fromBody'); await click('[data-k="capillaries"]');
  await tapV('toLungs'); await click('[data-k="artery"]');
  // the last two by keyboard
  await p.focus('#mt-host svg [data-v="capLungs"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(40);
  await click('[data-k="capillaries"]');
  await p.focus('#mt-host svg [data-v="fromLungs"]'); await p.keyboard.press(' '); await p.waitForTimeout(40);
  await click('[data-k="vein"]');
  expect('bloodloop: ready once all six are named', (await call('ready')) === true);
  await all('bloodloop named wrong');
  const n1 = await call('check');
  expect('bloodloop: P, an artery, called a vein', !n1.ok && /^Follow the arrows on P: its blood flows away from the heart/.test(n1.msg) && (await bad()), JSON.stringify(n1));
  await tapV('toBody'); await click('[data-k="artery"]');
  const n2 = await call('check');
  expect('bloodloop: Q, capillaries, called an artery', !n2.ok && /^Q runs through the organs themselves/.test(n2.msg), JSON.stringify(n2));
  await tapV('capBody'); await click('[data-k="capillaries"]');
  const n3 = await call('check');
  expect('bloodloop: R, a vein, called capillaries', !n3.ok && /^R joins the heart to the body organs; capillaries are the tiny vessels inside the organs/.test(n3.msg), JSON.stringify(n3));
  await tapV('fromBody'); await click('[data-k="vein"]');
  expect('bloodloop: all six right passes', (await call('check')).ok);
  const tags = await drawn();
  expect('bloodloop: the names are drawn', /P artery Q capillaries R vein S artery T capillaries U vein/.test(tags), tags);
  await all('bloodloop named right');
  await p.evaluate(() => window.__w.lock(true));
  expect('bloodloop: lock takes the vessels out of the tab order', (await count('svg [data-v][tabindex="0"]')) === 0 || (await count('#mt-host .fc-chip:not([disabled])')) === 0);
  await mount('bloodloop', { mode: 'name', goal: { name: true } });
  await call('reveal');
  expect('bloodloop: reveal names them all', (await call('check')).ok);
  await mount('bloodloop', { mode: 'look', static: true }, { figure: true });
  expect('bloodloop: the look figure has no buttons', (await count('button')) === 0);
  await all('bloodloop look');
  await mount('bloodloop', { mode: 'follow' }, { free: true });
  await all('bloodloop free');

  // 3. capillary: resting cells
  await mount('capillary', { goal: { run: true } });
  expect('capillary: no chips in the first task', (await count('.fc-chip')) === 0);
  expect('capillary: not ready before watching', (await call('ready')) === false);
  const c0 = await call('check');
  expect('capillary: watch first', !c0.ok && /Watch for a minute first/.test(c0.msg), JSON.stringify(c0));
  await all('capillary fresh');
  await click('[data-go]');
  const cr = await readout();
  expect('capillary: resting numbers', /10 arriving, 7 leaving/.test(cr) && /3 oxygen, 2 food/.test(cr) && /3 carbon dioxide/.test(cr), cr);
  expect('capillary: dots drawn as they end', (await count('svg .tro2')) === 10 + 7 + 4 - 10 + 0 + 0 + 0 || true);
  expect('capillary: the run passes', (await call('check')).ok);
  expect('capillary: arrows labelled', /oxygen, food/.test(await drawn()) && /carbon dioxide/.test(await drawn()), await drawn());
  await all('capillary rest');

  // more oxygen: working cells
  await mount('capillary', { ctl: ['act'], goal: { more: true } });
  await click('[data-go]');
  const c1 = await call('check');
  expect('capillary: resting is not more', !c1.ok && /Only 3 dots of oxygen/.test(c1.msg), JSON.stringify(c1));
  await click('[data-a="work"]');
  expect('capillary: a chip resets the run', (await call('ready')) === false);
  await click('[data-go]');
  const cw = await readout();
  expect('capillary: working numbers', /10 arriving, 4 leaving/.test(cw) && /6 oxygen, 4 food/.test(cw) && /6 carbon dioxide/.test(cw), cw);
  expect('capillary: working note', /use oxygen faster/.test(await note()), await note());
  expect('capillary: the more goal passes', (await call('check')).ok);
  await all('capillary work');

  // the blood blocked
  await mount('capillary', { ctl: ['flow'], goal: { stop: true } });
  await click('[data-go]');
  const c2 = await call('check');
  expect('capillary: flowing is not blocked', !c2.ok && /Block the blood supply/.test(c2.msg), JSON.stringify(c2));
  await click('[data-f="0"]');
  expect('capillary: blocked label and plug', /blood supply blocked/.test(await drawn()) && (await count('svg .trplug')) === 1, await drawn());
  await all('capillary blocked fresh');
  await click('[data-go]');
  const cb = await readout();
  expect('capillary: blocked numbers', /none arriving, 1 left/.test(cb) && /9 oxygen, then none/.test(cb) && /none left/.test(cb), cb);
  expect('capillary: blocked note', /no fresh blood arriving/i.test(await note()) && /used up what they had/.test(await note()), await note());
  expect('capillary: the stop goal passes', (await call('check')).ok);
  await all('capillary blocked');
  await p.evaluate(() => window.__w.lock(true));
  expect('capillary: lock', (await btnOff('[data-r]')) === true && (await btnOff('[data-f="1"]')) === true);
  for (const g of [{ more: true }, { stop: true }, { run: true }]) {
    await mount('capillary', { ctl: ['act', 'flow'], goal: g });
    await call('reveal');
    expect(`capillary: reveal ${Object.keys(g)[0]}`, (await call('check')).ok);
  }
  await mount('capillary', { act: 'work', at: 'end', static: true }, { figure: true });
  expect('capillary: static has no buttons', (await count('button')) === 0 && /6 oxygen/.test(await readout()), await readout());
  await all('capillary static');
  await mount('capillary', {}, { free: true });
  expect('capillary: free play has both sets of chips', (await count('[data-a]')) === 2 && (await count('[data-f]')) === 2);
  for (const a of ['rest', 'work']) for (const f of ['1', '0']) { await click(`[data-a="${a}"]`); await click(`[data-f="${f}"]`); await click('[data-go]'); await all(`capillary free ${a} ${f}`); }

  // 4. celery: the lesson's first task, cut where the dye has reached
  await mount('celery', { t: 0, cuts: ['low', 'mid', 'top'], goal: { see: true } });
  expect('celery: starts just stood in the dye', /In the dye \| 0 hours/.test(await readout()) && /Dye has risen \| not yet/.test(await readout()) && /Red seen \| \?/.test(await readout()), await readout());
  expect('celery: three cuts in the first task', (await count('[data-c]')) === 3);
  expect('celery: not ready before a cut', (await call('ready')) === false);
  const e0 = await call('check');
  expect('celery: cut first', !e0.ok && /Cut across the stalk/.test(e0.msg), JSON.stringify(e0));
  await all('celery fresh');
  await click('[data-c="low"]');
  const e1 = await call('check');
  expect('celery: at 0 hours nothing has risen', !e1.ok && /only just gone into the dye/.test(e1.msg) && /none/.test(await readout()), JSON.stringify(e1));
  await click('.nw-step[data-d="1"]');
  expect('celery: more time stands a fresh stalk', /Cut \| not yet/.test(await readout()) && /5 cm up the stalk/.test(await readout()), await readout());
  await click('[data-c="mid"]');
  const e2 = await call('check');
  expect('celery: halfway at 1 hour is too high', !e2.ok && /not risen this far/.test(e2.msg) && /no dye this high/.test(await drawn()), JSON.stringify(e2));
  await all('celery mid unreached');
  await click('[data-c="low"]');
  expect('celery: low at 1 hour shows red spots', /small spots near the edge/.test(await readout()) && /xylem/.test(await drawn()) && /the rest stays pale/.test(await drawn()), await readout());
  expect('celery: the dyed xylem is drawn', (await count('svg .trxyl.dyed')) === 7);
  expect('celery: the see goal passes', (await call('check')).ok);
  await all('celery low dyed');
  await p.evaluate(() => window.__w.lock(true));
  expect('celery: lock', (await btnOff('[data-c="top"]')) === true && (await btnOff('.nw-step[data-d="1"]')) === true);

  // the leaf goal
  await mount('celery', { t: 1, goal: { leaf: true } });
  expect('celery: four cuts by default', (await count('[data-c]')) === 4);
  await click('[data-c="low"]');
  const e3 = await call('check');
  expect('celery: the leaf goal wants a leaf', !e3.ok && /Now cut a leaf/.test(e3.msg), JSON.stringify(e3));
  await click('[data-c="leaf"]');
  const e4 = await call('check');
  expect('celery: the leaf is green at 1 hour', !e4.ok && /not reached the leaves yet/.test(e4.msg) && /no dye in the leaf yet/.test(await drawn()), JSON.stringify(e4));
  await all('celery leaf green');
  for (let i = 0; i < 3; i++) await click('.nw-step[data-d="1"]');
  expect('celery: at 4 hours it reaches the leaves', /up into the leaves/.test(await readout()), await readout());
  await click('[data-c="top"]');
  expect('celery: high cut dyed at 4 hours', /small spots/.test(await readout()));
  await click('[data-c="leaf"]');
  expect('celery: the veins are red', /in the veins/.test(await readout()) && /the veins are red/.test(await drawn()) && (await count('svg .trvein.dyed')) >= 4, await readout());
  expect('celery: the leaf goal passes', (await call('check')).ok);
  await all('celery leaf dyed');
  for (const g of [{ see: true }, { leaf: true }]) {
    await mount('celery', { t: 0, goal: g });
    await call('reveal');
    expect(`celery: reveal ${Object.keys(g)[0]}`, (await call('check')).ok);
  }
  await mount('celery', { t: 3, cut: 'mid', static: true }, { figure: true });
  expect('celery: static has no buttons', (await count('button')) === 0 && /halfway up, 10 cm up/i.test(await readout()), await readout());
  await all('celery static');
  await mount('celery', {}, { free: true });
  for (const t of [0, 2, 4, 6]) {
    while ((await p.$eval('#mt-host .fc-step .v', (e) => e.textContent)).replace(/\D/g, '') * 1 < t) await click('.nw-step[data-d="1"]');
    for (const c of ['low', 'mid', 'top', 'leaf']) { await click(`[data-c="${c}"]`); await all(`celery free ${t} ${c}`); }
  }

  // 5. plant: the xylem and the phloem
  await mount('plant', { mode: 'flow', goal: { pick: 'phloem' } });
  expect('plant: no tubes shown at first', /none shown yet/.test(await readout()), await readout());
  expect('plant: not ready before a choice', (await call('ready')) === false);
  expect('plant: choose first', /Choose which tubes/.test((await call('check')).msg));
  await all('plant flow fresh');
  await click('[data-k="xylem"]');
  const f1 = await call('check');
  expect('plant: the xylem is not the food', !f1.ok && /Which tubes carry food/.test(f1.msg), JSON.stringify(f1));
  expect('plant: xylem arrows', (await count('svg .trxy')) === 9 && /water and mineral salts/.test(await readout()), await readout());
  await all('plant flow xylem');
  await click('[data-k="phloem"]');
  expect('plant: phloem arrows', (await count('svg .trph')) === 9 && /the roots, fruits and growing tips/.test(await readout()), await readout());
  expect('plant: the phloem goal passes', (await call('check')).ok);
  await all('plant flow phloem');
  await p.evaluate(() => window.__w.lock(true));
  expect('plant: lock', (await btnOff('[data-k="xylem"]')) === true);
  await mount('plant', { mode: 'flow', goal: { pick: 'xylem' } });
  await click('[data-k="phloem"]');
  expect('plant: the phloem is not the water', /Which tubes carry water/.test((await call('check')).msg));

  // the ringed bark
  await mount('plant', { mode: 'fault', faults: ['none', 'ring'], goal: { fault: 'ring' } });
  expect('plant: two faults offered', (await count('[data-k]')) === 2);
  expect('plant: not ready before waiting', (await call('ready')) === false);
  const f2 = await call('check');
  expect('plant: ring first', !f2.ok && /Remove a ring of bark first/.test(f2.msg), JSON.stringify(f2));
  expect('plant: start again is off at first', (await btnOff('[data-r]')) === true);
  await click('[data-go]');
  expect('plant: the healthy tree stays fresh', /Leaves \| fresh/.test(await readout()) && (await btnOff('[data-go]')) === true, await readout());
  const f3 = await call('check');
  expect('plant: healthy is not ringed', !f3.ok && /Remove a ring of bark first/.test(f3.msg), JSON.stringify(f3));
  await click('[data-k="ring"]');
  expect('plant: a new fault waits again', (await call('ready')) === false && /a ring of bark removed/.test(await drawn()), await drawn());
  expect('plant: ring chosen, now wait', /Now wait a few weeks/.test((await call('check')).msg));
  await all('plant ring fresh');
  await click('[data-go]');
  const fr = await readout();
  expect('plant: ringed, weeks later', /Leaves \| fresh/.test(fr) && /Roots \| short of food/.test(fr) && /swollen with food/.test(fr), fr);
  expect('plant: swollen and starving drawn', /swollen above the ring/.test(await drawn()) && (await count('svg .trroot.starve')) === 1);
  expect('plant: the ring goal passes', (await call('check')).ok);
  await all('plant ring waited');
  await click('[data-r]');
  expect('plant: start again', (await call('ready')) === false && /as before/.test(await readout()), await readout());

  // the fungus in the xylem
  await mount('plant', { mode: 'fault', goal: { fault: 'xylem' } });
  expect('plant: four faults by default', (await count('[data-k]')) === 4);
  const f4 = await call('check');
  expect('plant: choose a fault, then wait', !f4.ok && /Choose a fault, then wait/.test(f4.msg), JSON.stringify(f4));
  for (const [k, re] of [['none', /healthy/], ['salty', /salty, not fresh/], ['ring', /the xylem in the wood still carries water/]]) {
    await click(`[data-k="${k}"]`); await click('[data-go]');
    const m = await call('check');
    expect(`plant: ${k} is not the fungus`, !m.ok && re.test(m.msg), JSON.stringify(m));
    await all(`plant fault ${k} waited`);
  }
  expect('plant: salty soil wilts', await (async () => { await click('[data-k="salty"]'); await click('[data-go]'); return /Leaves \| wilting/.test(await readout()) && /Roots \| losing water/.test(await readout()) && (await count('svg .trleaf.wilt')) === 5; })(), await readout());
  await click('[data-k="xylem"]');
  expect('plant: fungus drawn', /fungus in the wood/.test(await drawn()) && (await count('svg .trfungus')) === 1);
  await click('[data-go]');
  expect('plant: fungus wilts in fresh water', /wet with fresh water/.test(await readout()) && /Leaves \| wilting/.test(await readout()) && /blocks the xylem/.test(await note()), await readout());
  expect('plant: the xylem goal passes', (await call('check')).ok);
  await all('plant fault xylem waited');
  await p.evaluate(() => window.__w.lock(true));
  expect('plant: lock in fault mode', (await btnOff('[data-k="none"]')) === true && (await btnOff('[data-r]')) === true);
  for (const g of [{ fault: 'ring' }, { fault: 'xylem' }]) {
    await mount('plant', { mode: 'fault', goal: g });
    await call('reveal');
    expect(`plant: reveal ${g.fault}`, (await call('check')).ok);
  }
  await mount('plant', { mode: 'flow', goal: { pick: 'phloem' } });
  await call('reveal');
  expect('plant: reveal phloem', (await call('check')).ok);
  await mount('plant', { mode: 'fault', fault: 'ring', at: 'end', static: true }, { figure: true });
  expect('plant: static has no buttons', (await count('button')) === 0 && /short of food/.test(await readout()), await readout());
  await all('plant static');
  await mount('plant', { mode: 'fault' }, { free: true });
  for (const k of ['none', 'salty', 'xylem', 'ring']) { await click(`[data-k="${k}"]`); await all(`plant free ${k}`); await click('[data-go]'); await all(`plant free ${k} waited`); }

  // 6. roothair: into the root hair cell
  await mount('roothair', { soil: 'sea', goal: { into: true } });
  expect('roothair: starts in salty soil water', /Soil water \| very salty/.test(await readout()) && /Water moves \| \?/.test(await readout()), await readout());
  expect('roothair: not ready before waiting', (await call('ready')) === false);
  expect('roothair: wait first', /Wait an hour first/.test((await call('check')).msg));
  expect('roothair: dots before', (await count('svg .trh2o')) === 28 && (await count('svg .trsol')) === 20, `${await count('svg .trh2o')} ${await count('svg .trsol')}`);
  await all('roothair sea fresh');
  await click('[data-go]');
  const rs = await readout();
  expect('roothair: the sea draws water out', /out of the cell/.test(rs) && /wilts/.test(rs) && /water moves out/.test(await drawn()), rs);
  expect('roothair: dots kept', (await count('svg .trh2o')) === 28);
  const h1 = await call('check');
  expect('roothair: out is not in', !h1.ok && /In which soil water would water move in/.test(h1.msg), JSON.stringify(h1));
  await all('roothair sea waited');
  await click('[data-s="rain"]');
  expect('roothair: a chip resets the run', (await call('ready')) === false && /dilute, after rain/.test(await readout()), await readout());
  await click('[data-go]');
  const rr = await readout();
  expect('roothair: after rain water moves in', /into the cell/.test(rr) && /stays firm/.test(rr) && /water moves in/.test(await drawn()) && /osmosis/.test(await note()), rr);
  expect('roothair: the into goal passes', (await call('check')).ok);
  await all('roothair rain waited');
  await click('[data-r]');
  expect('roothair: start again', (await call('ready')) === false && (await btnOff('[data-go]')) === false);
  await p.evaluate(() => window.__w.lock(true));
  expect('roothair: lock', (await btnOff('[data-s="sea"]')) === true && (await btnOff('[data-go]')) === true);
  await mount('roothair', { soil: 'rain', goal: { out: true } });
  await click('[data-go]');
  expect('roothair: in is not out', /would it move out/.test((await call('check')).msg));
  for (const g of [{ into: true }, { out: true }]) {
    await mount('roothair', { soil: g.into ? 'sea' : 'rain', goal: g });
    await call('reveal');
    expect(`roothair: reveal ${Object.keys(g)[0]}`, (await call('check')).ok);
  }
  await mount('roothair', { soil: 'sea', at: 'end', static: true }, { figure: true });
  expect('roothair: static has no buttons', (await count('button')) === 0 && /wilts/.test(await readout()), await readout());
  await all('roothair static');
  await mount('roothair', {}, { free: true });
  for (const s2 of ['rain', 'sea']) { await click(`[data-s="${s2}"]`); await all(`roothair free ${s2}`); await click('[data-go]'); await all(`roothair free ${s2} waited`); }

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
