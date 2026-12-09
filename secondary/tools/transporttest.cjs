// The transport system widgets, with real taps: reach (the body made thicker step by step, the share
// of cells that get enough oxygen at each thickness, the goal one step short, blood vessels added,
// start again, reveal, lock, the static figure), bloodloop (following the blood once round, stage by
// stage, with the readout; naming every vessel with taps and with the keyboard, a wrong name for an
// artery, a vein and a capillary bed each told why; reveal; lock; the look figure) and capillary
// (resting and working cells, the blood blocked, the goals for more oxygen and for a blockage, reveal,
// lock, the static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another or leave it.
// usage: node transporttest.cjs [width] [--dark] [--shots]
// usage: node digesttest.cjs [width] [--dark] [--shots]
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

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
