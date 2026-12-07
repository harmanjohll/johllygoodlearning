// The Chemistry widgets for elements, compounds and mixtures, with real clicks: building particle boxes (a compound,
// then a mixture of an element and a compound), the Periodic Table's chips, iron and sulfur (stir, magnet, heat),
// dissolving a sugar cube against the clock, and saturating 100 g of water with salt and with potassium nitrate.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node mixturestest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `mix-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-chemistry';
    host.style.cssText = 'position:absolute;left:10px;top:10px;width:350px;z-index:9999;padding:8px;background:var(--paper)';
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'chemistry', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.$eval('#mt-host .nw-note:last-of-type', (e) => e.textContent).catch(() => p.$eval('#mt-host .nw-note', (e) => e.textContent));
  const readout = () => p.$eval('#mt-host .mz-read', (e) => e.innerText.replace(/\n+/g, ' | ')).catch(() => '');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash ${JSON.stringify(d)}`); };
  const wide = async (tag) => { const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).some((e) => e.getBoundingClientRect().right > h.getBoundingClientRect().right + 1); }); if (o) issues.push(`${tag}: something runs past the box`); };
  const both = async (tag) => { await dash(tag); await wide(tag); };

  // 1. Particle box, task: a compound of two elements.
  await mount('pbox', { kinds: ['a', 'b', 'a2', 'ab'], goal: { kind: 'compound', min: 5 } });
  const fill = await p.$eval('#mt-host .mz-pk circle.pa', (e) => getComputedStyle(e).fill);
  expect('pbox: palette icons are drawn in the subject colour', fill && fill !== 'rgb(0, 0, 0)', fill);
  expect('pbox: not ready while empty', !(await call('ready')));
  await click('[data-k="a"][data-d="1"]');
  let r = await call('check');
  expect('pbox: fewer than five particles is too few', !r.ok && /at least 5 particles/.test(r.msg), JSON.stringify(r));
  await times('[data-k="ab"][data-d="1"]', 5);
  r = await call('check');
  expect('pbox: a lone particle among compound particles makes a mixture', !r.ok && /mixture/.test(r.msg), JSON.stringify(r));
  let n = await note();
  expect('pbox: the note says what was just added', /chemically joined: two elements combined, a compound/.test(n), n);
  await click('[data-k="a"][data-d="-1"]');
  r = await call('check');
  expect('pbox: five compound particles make a compound', r.ok, JSON.stringify(r));
  await both('pbox compound'); await shot('pbox-compound');
  await mount('pbox', { kinds: ['a', 'b', 'a2', 'ab'], goal: { kind: 'compound', min: 5 } });
  await times('[data-k="a"][data-d="1"]', 3); await times('[data-k="b"][data-d="1"]', 3);
  r = await call('check');
  expect('pbox: two elements side by side are only mixed', !r.ok && /not joined/.test(r.msg), JSON.stringify(r));
  await call('reveal'); r = await call('check');
  expect('pbox: Show me builds a compound', r.ok, JSON.stringify(r));

  // 2. Particle box, task: a mixture of an element and a compound.
  await mount('pbox', { kinds: ['a', 'b2', 'ab', 'cb2'], goal: { kind: 'mixture', of: ['element', 'compound'], min: 6 } });
  await times('[data-k="ab"][data-d="1"]', 3); await times('[data-k="cb2"][data-d="1"]', 3);
  r = await call('check');
  expect('pbox: two compounds is the wrong mixture', !r.ok && /mixture of two compounds\. You need a mixture of an element and a compound/.test(r.msg), JSON.stringify(r));
  await times('[data-k="cb2"][data-d="-1"]', 3); await times('[data-k="b2"][data-d="1"]', 3);
  r = await call('check');
  expect('pbox: pairs of one element with compound pairs make the mixture asked for', r.ok, JSON.stringify(r));
  await shot('pbox-mixture');
  await mount('pbox', { kinds: ['a', 'b2', 'ab', 'cb2'], goal: { kind: 'mixture', of: ['element', 'compound'], min: 6 } });
  await call('reveal'); r = await call('check');
  expect('pbox: Show me builds the mixture', r.ok, JSON.stringify(r));

  // 3. Particle box, free: it names what he builds.
  await mount('pbox', { kinds: ['a', 'b', 'c', 'b2', 'ab', 'bc'] }, { free: true });
  await times('[data-k="ab"][data-d="1"]', 4); await click('[data-k="b"][data-d="1"]');
  let rd = await readout();
  expect('pbox free: names a mixture of an element and a compound', /What it is \| a mixture of an element and a compound/.test(rd), rd);
  await both('pbox free');

  // 4. Particle boxes as a figure.
  await mount('pbox', { boxes: [{ label: 'P', parts: { a: 4, b: 4 } }, { label: 'Q', parts: { ab: 3, bc: 3 } }, { label: 'R', parts: { b2: 5 } }, { label: 'S', parts: { ab: 3, a: 3 } }] }, { figure: true });
  const circles = await p.$$eval('#mt-host svg circle', (c) => c.length);
  expect('pbox figure: every particle is drawn (8 + 12 + 10 + 9 circles)', circles === 39, String(circles));
  const aria = await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'));
  expect('pbox figure: the label describes the picture without naming the answer', /Box Q: 3 joined pairs, each one shaded and one white/.test(aria) && !/compound|mixture|element/.test(aria), aria);
  await shot('pbox-boxes');

  // 5. The Periodic Table.
  await mount('ptable', {}, { figure: true });
  await click('[data-el="Fe"]');
  n = await note();
  expect('ptable: a chip names the element and says what it is like', /^Iron \(Fe\): a metal/.test(n), n);
  expect('ptable: the chosen element is ringed', (await p.$$('#mt-host .ring')).length === 1);
  const cells = await p.$$eval('#mt-host rect.metal, #mt-host rect.nonmetal', (x) => x.length);
  expect('ptable: 36 elements and two key squares', cells === 38, String(cells));
  const symH = await p.$eval('#mt-host text.sym', (e) => e.getBoundingClientRect().height);
  expect('ptable: symbols are at least 11 px tall on screen', symH >= 11, symH.toFixed(1));
  await both('ptable'); await shot('ptable');

  // 6. Iron and sulfur.
  await mount('ironsulfur', { start: 'apart' }, { free: true });
  await click('[data-a="stir"]');
  n = await note(); expect('iron: stirring makes a mixture with nothing new', /nothing new has formed/.test(n), n);
  await click('[data-a="mag"]');
  rd = await readout(); n = await note();
  expect('iron: the magnet pulls the iron out of the mixture', /In the dish \| sulfur only \| On the magnet \| iron filings/.test(rd) && /keeps its own properties/.test(n), rd + ' / ' + n);
  await shot('iron-pulled');
  await click('[data-a="mag"]');
  n = await note(); expect('iron: the filings stay on the magnet when it is taken away', /stay on the magnet/.test(n), n);
  expect('iron: heat is offered only for the mixture', await p.$eval('#mt-host [data-a="heat"]', (e) => e.disabled));
  await click('[data-a="stir"]'); await click('[data-a="heat"]');
  rd = await readout(); n = await note();
  expect('iron: heating the mixture makes iron sulfide', /In the dish \| iron sulfide/.test(rd) && /a compound of iron and sulfur/.test(n), rd + ' / ' + n);
  await click('[data-a="mag"]');
  n = await note(); expect('iron: the magnet does not attract iron sulfide', /Nothing is pulled out/.test(n), n);
  await both('iron'); await shot('iron-compound');
  await mount('ironsulfur', { start: 'mixed', goal: 'compound' });
  expect('iron task: not ready before anything is done', !(await call('ready')));
  await click('[data-a="mag"]');
  r = await call('check'); expect('iron task: the magnet separates, it does not combine', !r.ok && /taken the iron out/.test(r.msg), JSON.stringify(r));
  await click('[data-a="stir"]'); await click('[data-a="heat"]');
  r = await call('check'); expect('iron task: heating makes them combine', r.ok, JSON.stringify(r));
  await mount('ironsulfur', { start: 'compound', actions: ['mag'] }, { figure: true });
  expect('iron figure: only the magnet is offered', (await p.$$('#mt-host [data-a]')).length === 1);

  // 7. Dissolving against the clock.
  await mount('dissolve', { forms: ['cube'], goal: { under: 20 } });
  await click('[data-go]');
  r = await call('check'); rd = await readout();
  expect('dissolve: a cube in still water at 20 °C takes 240 s', !r.ok && /240 s/.test(r.msg) && /On the balance \| 104\.0 g/.test(rd), JSON.stringify(r) + ' / ' + rd);
  await click('[data-go]'); await click('[data-stir]'); await click('[data-go]');
  r = await call('check'); expect('dissolve: stirring alone gives 60 s', !r.ok && /60 s/.test(r.msg), JSON.stringify(r));
  await click('[data-go]'); await click('[data-t="1"]'); await click('[data-t="1"]'); await click('[data-go]');
  r = await call('check'); rd = await readout();
  expect('dissolve: stirred at 60 °C takes 15 s, and the balance still reads 104.0 g', r.ok && /Time to dissolve \| 15 s/.test(rd) && /104\.0 g/.test(rd), JSON.stringify(r) + ' / ' + rd);
  const runs = await p.$$eval('#mt-host .mz-log li', (x) => x.length);
  expect('dissolve: the runs are listed', runs === 4, String(runs));
  await both('dissolve'); await shot('dissolve-done');

  // 8. Saturating 100 g of water.
  await mount('saturate', {}, { free: true });
  await times('[data-add="10"]', 4);
  rd = await readout(); n = await note();
  expect('saturate: 36.0 g of salt dissolves at 20 °C', /Dissolved \| 36\.0 g \| Left at the bottom \| 4\.0 g/.test(rd) && /saturated/.test(n), rd + ' / ' + n);
  await click('[data-t="1"]');
  n = await note(); expect('saturate: warming salt water dissolves hardly any more', /hardly any more dissolves, 36\.6 g/.test(n), n);
  await shot('saturate-salt');
  await click('[data-sol="kno3"]');
  rd = await readout(); expect('saturate: a new solute starts with fresh water', /Added \| 0\.0 g/.test(rd), rd);
  await click('[data-t="-1"]'); await times('[data-add="10"]', 5);
  rd = await readout(); expect('saturate: 31.6 g of potassium nitrate dissolves at 20 °C', /Dissolved \| 31\.6 g \| Left at the bottom \| 18\.4 g/.test(rd), rd);
  await click('[data-t="1"]');
  n = await note(); expect('saturate: warmed to 40 °C, all 50 g dissolves', /more dissolves, 50\.0 g in all/.test(n), n);
  await click('[data-t="-1"]');
  n = await note(); expect('saturate: cooled again, 18.4 g comes back out', /18\.4 g comes back out as solid/.test(n), n);
  await both('saturate'); await shot('saturate-kno3');
  await mount('saturate', { solutes: ['salt'], temps: [20], goal: { most: 1 } });
  await times('[data-add="10"]', 4);
  r = await call('check'); expect('saturate task: too much left over', !r.ok && /use less/.test(r.msg), JSON.stringify(r));
  await call('reveal'); r = await call('check'); expect('saturate task: Show me leaves 1 g at the bottom', r.ok, JSON.stringify(r));

  // 9. The separation bench: every wrong order gets its reason, and one right order gets all three back.
  await mount('sepbench', { goal: true });
  expect('sepbench: not ready before anything is done', !(await call('ready')));
  await click('[data-a="filter"]');
  n = await note(); expect('sepbench: filtering a dry mixture is refused with a reason', /no liquid to filter/.test(n), n);
  await click('[data-a="evap"]');
  n = await note(); expect('sepbench: evaporating a dry mixture is refused with a reason', /no liquid to boil away/.test(n), n);
  await click('[data-a="water"]');
  rd = await readout(); expect('sepbench: water dissolves the salt only', /In the beaker \| iron filings and sand in salt solution/.test(rd), rd);
  await click('[data-a="evap"]');
  rd = await readout(); n = await note();
  expect('sepbench: evaporating too early leaves everything together', /In the dish \| iron filings, sand and salt crystals/.test(rd) && /keeps every solid/.test(n), rd + ' / ' + n);
  r = await call('check'); expect('sepbench: salt mixed with sand fails with its reason', !r.ok && /evaporating keeps every solid/.test(r.msg), JSON.stringify(r));
  await shot('sep-wrong');
  await click('[data-a="reset"]');
  await click('[data-a="water"]'); await click('[data-a="filter"]');
  rd = await readout(); expect('sepbench: filtering leaves iron and sand on the paper, salt solution in the flask', /On the filter paper \| iron filings and sand \| In the flask \| salt solution/.test(rd), rd);
  await click('[data-a="evap"]'); r = await call('check');
  expect('sepbench: with the iron left in the sand, the sand is not pure', !r.ok && /still has iron filings/.test(r.msg), JSON.stringify(r));
  await click('[data-a="mag"]');
  n = await note(); expect('sepbench: the magnet can take iron off the filter paper', /off the filter paper/.test(n), n);
  r = await call('check'); expect('sepbench: water, filter, evaporate, then the magnet on the residue works', r.ok, JSON.stringify(r));
  await both('sepbench'); await shot('sep-done');
  await mount('sepbench', { goal: true });
  await click('[data-a="mag"]'); await click('[data-a="water"]'); await click('[data-a="filter"]');
  r = await call('check'); expect('sepbench: salt still dissolved in the filtrate fails with its reason', !r.ok && /still dissolved/.test(r.msg), JSON.stringify(r));
  await click('[data-a="filter"]');
  n = await note(); expect('sepbench: filtering the filtrate again is explained', /filtered already/.test(n), n);
  await click('[data-a="evap"]'); r = await call('check');
  expect('sepbench: magnet, water, filter, evaporate gets all three back', r.ok, JSON.stringify(r));
  await mount('sepbench', { mix: ['sand', 'salt'], goal: { get: ['salt'] } });
  await click('[data-a="mag"]');
  n = await note(); expect('sepbench: with no iron, the magnet attracts nothing', /Nothing here is attracted/.test(n), n);
  await call('reveal'); r = await call('check'); expect('sepbench: Show me gets the salt back', r.ok, JSON.stringify(r));

  // 10. Chromatography: the two classic mistakes, then a clean run.
  await mount('chroma', { setup: true, line: 'ink', level: 'above', samples: [['X', ['blue', 'yellow']], ['Y', ['red', 'blue', 'yellow']]], goal: true });
  expect('chroma: not ready before a run', !(await call('ready')));
  await click('[data-run]');
  n = await note(); r = await call('check');
  expect('chroma: spots under the solvent wash away', /dissolved into the solvent/.test(n) && !r.ok, n);
  await shot('chroma-washed');
  await click('[data-lv="below"]'); await click('[data-run]');
  n = await note(); r = await call('check');
  expect('chroma: an ink start line runs', /ink start line has run/.test(n) && !r.ok && /drawn in/.test(r.msg), n);
  await shot('chroma-ink');
  await click('[data-ln="pencil"]'); await click('[data-run]');
  rd = await readout(); r = await call('check');
  expect('chroma: pencil and solvent below the line separates the dyes', /X \| two spots \| Y \| three spots/.test(rd) && r.ok, rd);
  await both('chroma'); await shot('chroma-clean');
  await mount('chroma', {}, { figure: true });
  await click('[data-run]');
  rd = await readout(); expect('chroma: the default samples give one, one, one, two and three spots', /A \| one spot \| B \| one spot \| C \| one spot \| X \| two spots \| Y \| three spots/.test(rd), rd);
  await shot('chroma-figure');

  // 11. Distillation: the thermometer holds at 100 °C, and the cooling water matters.
  await mount('distil', { cool: false, goal: { collect: 20 } });
  await click('[data-a="heat"]');
  rd = await readout(); n = await note();
  expect('distil: with no cooling water, only a little collects', /Thermometer \| 100 °C \| Distillate collected \| 7 cm³ \| Left in the flask \| 30 cm³/.test(rd), rd + ' / ' + n);
  r = await call('check'); expect('distil: too little distillate, and the reason names the condenser', !r.ok && /condenser/.test(r.msg), JSON.stringify(r));
  await shot('distil-nocool');
  await click('[data-a="reset"]'); await click('[data-a="cool"]'); await click('[data-a="heat"]');
  rd = await readout(); n = await note();
  expect('distil: with cooling water, 70 cm³ collects and heating stops before the flask is dry', /Distillate collected \| 70 cm³ \| Left in the flask \| 30 cm³/.test(rd) && /never be boiled dry/.test(n), rd + ' / ' + n);
  r = await call('check'); expect('distil: the task passes', r.ok, JSON.stringify(r));
  await both('distil'); await shot('distil-done');
  await mount('distil', { goal: { collect: 20 } });
  await call('reveal'); r = await call('check'); expect('distil: Show me collects enough', r.ok, JSON.stringify(r));

  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
