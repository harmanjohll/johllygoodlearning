// The ratio and percentage widgets of ratio.js, with real clicks: the glass of cordial (the same strength as a
// recipe, with fewer cups, with halves), the bar model (tap the units for a total, one part or a difference,
// with two bars and three), the percentage bars (75% of full marks; 125% of last year) and the change
// bars (set an increase or a decrease; work back to the value before).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node ratiotest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.mix))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/ratio.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `ratio-${name}-${sfx}.png`) }); };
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
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.nw-note');
  const outl = () => text('.rt-out');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const step = (row, d, n = 1) => times(`.rt-var >> nth=${row} >> [data-d="${d}"]`, n);
  const tap = (k) => click(`[data-k="${k}"]`);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const svg = host.querySelector('svg'), sb = svg.getBoundingClientRect();
      const outside = [...svg.querySelectorAll('text, rect')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).map((e) => e.textContent || e.getAttribute('class')).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      const tapW = [...host.querySelectorAll('g[role=button]')].map((g) => g.getBoundingClientRect()).filter((b) => b.width < 27 || b.height < 27).length;
      return { wide, outside, small, tapW };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: drawn past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (r.tapW) issues.push(`${tag}: ${r.tapW} units under 27 px to tap`);
  };

  /* mix: the same strength as the recipe, bigger */
  await mount('mix', { s: 2, w: 3, ref: [2, 3], hide: true, goal: { same: [2, 3], differ: true } });
  expect('mix: hidden shows no ratio', (await outl()) === '' && (await note()) === '', (await outl()) + '|' + (await note()));
  let c = await call('check'); expect('mix: the recipe itself is not bigger', c && !c.ok && /2 : 3 itself/.test(c.msg), JSON.stringify(c));
  await step(0, 1); await step(1, 1);
  c = await call('check'); expect('mix: one more of each is stronger', c && !c.ok && /^Stronger than 2 : 3/.test(c.msg), JSON.stringify(c));
  await step(0, 1); await step(1, 1, 2);
  c = await call('check'); expect('mix: 4 : 6 passes', c && c.ok, JSON.stringify(c));
  expect('mix: changed reported', (await p.evaluate(() => window.__changed)) === 5);
  await shot('mix-recipe'); await fits('mix recipe'); await dash('mix recipe');
  await mount('mix', { s: 2, w: 3, ref: [2, 3], hide: true, goal: { same: [2, 3], differ: true } }); await call('reveal');
  c = await call('check'); expect('mix: reveal gives the same strength, bigger', c && c.ok && /4 cups of syrup.*6 cups of water/.test(await text('.rt-rows')), JSON.stringify(c) + (await text('.rt-rows')));

  /* mix: fewer cups, readout and note */
  await mount('mix', { s: 1, w: 1, ref: [12, 18], refName: 'the stall’s jug', goal: { same: [12, 18], total: 5 } });
  expect('mix: 1 : 1 is already simplest, and stronger', /syrup : water = 1 : 1/.test(await outl()) && /Already in its simplest form\. Syrup is 1 ?2 of the drink\. Stronger than the stall’s jug/.test(await note()), (await outl()) + ' | ' + (await note()));
  await step(0, 1, 3); await step(1, 1, 5);
  expect('mix: 4 : 6 simplifies to 2 : 3', /4 : 6 = 2 : 3/.test(await outl()) && /Both divide by 2/.test(await note()) && /The same strength as the stall’s jug/.test(await note()), (await outl()) + ' | ' + (await note()));
  c = await call('check'); expect('mix: right strength, wrong total', c && !c.ok && /10 cups in all, not 5/.test(c.msg), JSON.stringify(c));
  await step(0, -1, 2); await step(1, -1, 3);
  c = await call('check'); expect('mix: 2 : 3 in 5 cups passes', c && c.ok, JSON.stringify(c));
  await shot('mix-jug'); await fits('mix jug'); await dash('mix jug');

  /* mix: halves */
  await mount('mix', { s: 1.5, w: 2.5, half: true, name: 'The stronger recipe' });
  expect('mix: halves double to 3 : 5', /1½ : 2½ = 3 : 5/.test(await outl()) && /double both first/.test(await note()), (await outl()) + ' | ' + (await note()));
  await step(0, -1); await step(1, 1);
  expect('mix: 1 : 3 by halves', /syrup : water = 1 : 3/.test(await outl()), await outl());
  await fits('mix halves'); await dash('mix halves');
  await mount('mix', { s: 3, w: 4, ref: [2, 3], static: true, hide: true, name: 'Ben’s' });
  expect('mix: static has no buttons', !(await p.$('#mt-host button')));
  await shot('mix-ben'); await fits('mix static');

  /* share: a total */
  await mount('share', { parts: [3, 5], names: ['Ali', 'Bala'], known: { what: 'total', value: 40 }, money: true, pick: true });
  expect('share: not ready before a tap', !(await call('ready')));
  expect('share: asks for the $40', /Tap each unit that stands for: \$40 in all\./.test(await note()), await note());
  await shot('share-start'); await fits('share total'); await dash('share total');
  for (const k of ['1:0', '1:1', '1:2', '1:3', '1:4']) await tap(k);
  c = await call('check'); expect('share: only Bala\'s units is not all of it', c && !c.ok && /Not all of it: 3 more units belong to it/.test(c.msg), JSON.stringify(c));
  await call('retry');
  for (const k of ['0:0', '0:1', '0:2']) await tap(k);
  c = await call('check'); expect('share: all 8 units pass', c && c.ok, JSON.stringify(c));
  expect('share: working shows $5 a unit, $15 and $25', /8 units = \$40, so 1 unit = \$40 ÷ 8 = \$5\. Ali: 3 × \$5 = \$15; Bala: 5 × \$5 = \$25\./.test(await note()), await note());
  await shot('share-solved'); await fits('share solved'); await dash('share solved');

  /* share: one part known */
  await mount('share', { parts: [2, 5], names: ['Cai', 'Dev'], known: { what: 1, value: 45 }, unit: ' stamps', pick: true });
  await tap('0:0');
  c = await call('check'); expect('share: Cai\'s unit is not Dev\'s stamps', c && !c.ok && /Some of those units do not stand for it/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  expect('share: reveal works out 9 stamps a unit', /1 unit = 45 stamps ÷ 5 = 9 stamps\. Cai: 2 × 9 stamps = 18 stamps/.test(await note()), await note());
  await fits('share part');

  /* share: a difference */
  await mount('share', { parts: [3, 5], names: ['Eva', 'Fay'], known: { what: 'diff', value: 24 }, money: true, pick: true });
  expect('share: asks for the difference', /Fay has \$24 more than Eva/.test(await note()), await note());
  for (const k of ['1:3', '1:4', '1:2']) await tap(k);
  c = await call('check'); expect('share: one too many for the difference', c && !c.ok && /Too many: 1 of the units you chose does not stand for it/.test(c.msg), JSON.stringify(c));
  await call('retry');
  c = await call('check'); expect('share: retry keeps the right ones, which pass', c && c.ok && /Eva: 3 × \$12 = \$36; Fay: 5 × \$12 = \$60/.test(await note()), JSON.stringify(c) + (await note()));
  await shot('share-diff'); await fits('share diff'); await dash('share diff');

  /* share: three bars, keyboard */
  await mount('share', { parts: [1, 2, 4], names: ['Cement', 'Sand', 'Gravel'], known: { what: 1, value: 6 }, unit: ' bags', pick: true });
  await p.focus('#mt-host [data-k="1:0"]'); await p.keyboard.press('Enter');
  await p.focus('#mt-host [data-k="1:1"]'); await p.keyboard.press(' ');
  c = await call('check'); expect('share: sand chosen by keyboard passes', c && c.ok && /Gravel: 4 × 3 bags = 12 bags/.test(await note()), JSON.stringify(c) + (await note()));
  await shot('share-three'); await fits('share three'); await dash('share three');
  await mount('share', { parts: [3, 5], names: ['Ali', 'Bala'], known: { what: 'total', value: 40 }, money: true, pick: true }, { figure: true });
  expect('share: as a figure, no taps and the working shown', !(await p.$('#mt-host [role=button]')) && /1 unit = \$40 ÷ 8 = \$5/.test(await note()), await note());

  /* pct: 75% of full marks */
  await mount('pct', { a: 6, b: 24, max: 24, vary: ['a'], aName: 'your score', bName: 'full marks', goal: { pct: 75 } });
  expect('pct: 6 of 24 is 25%', /= 25%/.test(await outl()) && /^Your score is 25% of full marks\.$/.test(await note()), (await outl()) + ' | ' + (await note()));
  c = await call('check'); expect('pct: 25% is too small for 75%', c && !c.ok && /too small for 75%/.test(c.msg), JSON.stringify(c));
  await step(0, 1, 12);
  c = await call('check'); expect('pct: 18 of 24 passes', c && c.ok && /= 75%/.test(await outl()), JSON.stringify(c) + (await outl()));
  await shot('pct-75'); await fits('pct 75'); await dash('pct 75');
  expect('pct: stepper names read well', /Raise your score/.test(await p.$eval('#mt-host [data-d="1"]', (e) => e.getAttribute('aria-label'))));

  /* pct: more than 100% */
  await mount('pct', { a: 40, b: 40, max: 60, vary: ['a'], aName: 'this year', bName: 'last year', goal: { pct: 125 } });
  expect('pct: 40 of 40 is exactly the same', /This year is 100% of last year: exactly the same amount\./.test(await note()), await note());
  await step(0, 1, 10);
  c = await call('check'); expect('pct: 50 is 125% of 40', c && c.ok && /more than the whole of it/.test(await note()), JSON.stringify(c) + (await note()));
  await shot('pct-125'); await fits('pct 125'); await dash('pct 125');
  await mount('pct', { a: 20, b: 8, max: 20, unit: ' cm', aName: 'now', bName: 'before', static: true, hide: true });
  expect('pct: hidden asks the question', /20 ?8 × 100% = \?/.test(await outl()) && !(await p.$('#mt-host button')), await outl());
  await shot('pct-plant'); await fits('pct hidden'); await dash('pct hidden');
  await mount('pct', { a: 15, b: 30, max: 60, vary: ['a', 'b'], aName: 'A', bName: 'B' }, { free: true });
  await step(1, -1, 20);
  expect('pct: Simulate, A 15 of B 10 is 150%', /= 150%/.test(await outl()), await outl());
  await fits('pct free');

  /* pct: percentages as decimals, never as halves */
  await mount('pct', { a: 45, b: 200, static: true, aName: '45 cm', bName: '2 m' });
  expect('pct: 22.5%, not a half', /= 22\.5%/.test(await outl()), await outl());

  /* pchange: set the increase */
  const svgText = () => p.$eval('#mt-host svg', (e) => [...e.querySelectorAll('text')].map((t) => t.textContent).join(' | ')).catch(() => '');
  await mount('pchange', { base: 80, pct: 10, dir: 'up', vary: 'pct', money: true, goal: { value: 92 } });
  expect('pchange: $80 up 10% is $88', /\$80 × 110% = \$88/.test(await outl()) && /^An increase of 10% of \$80, which is \$8\.$/.test(await note()), (await outl()) + ' | ' + (await note()));
  c = await call('check'); expect('pchange: $88 is too low for $92', c && !c.ok && /it is \$88: too low for \$92/.test(c.msg), JSON.stringify(c));
  await step(0, 1, 5);
  c = await call('check'); expect('pchange: 15% gives $92', c && c.ok && /\$80 × 115% = \$92/.test(await outl()) && /\+15%/.test(await svgText()), JSON.stringify(c) + (await outl()));
  await shot('pchange-up'); await fits('pchange up'); await dash('pchange up');
  expect('pchange: stepper reads as a sentence', /Raise the percentage increase/.test(await p.$eval('#mt-host [data-d="1"]', (e) => e.getAttribute('aria-label'))));

  /* pchange: a decrease, and reveal */
  await mount('pchange', { base: 500, pct: 10, dir: 'down', vary: 'pct', money: true, goal: { value: 420 } });
  await step(0, 1, 6);
  c = await call('check'); expect('pchange: 16% off $500 is $420', c && c.ok && /A decrease of 16% of \$500, which is \$80\./.test(await note()) && /−16%/.test(await svgText()), JSON.stringify(c) + (await note()));
  await shot('pchange-down'); await fits('pchange down'); await dash('pchange down');
  await mount('pchange', { base: 500, pct: 10, dir: 'down', vary: 'pct', money: true, goal: { value: 420 } }); await call('reveal');
  c = await call('check'); expect('pchange: reveal sets 16%', c && c.ok && /16% decrease/.test(await text('.rt-rows')), JSON.stringify(c) + (await text('.rt-rows')));

  /* pchange: work back to the value before */
  await mount('pchange', { base: 60, pct: 20, dir: 'down', vary: 'base', money: true, range: [40, 120], goal: { base: 80 } });
  expect('pchange: $60 less 20% is $48', /\$60 × 80% = \$48/.test(await outl()), await outl());
  c = await call('check'); expect('pchange: $60 before is too low', c && !c.ok && /Starting from \$60, a decrease of 20% gives \$48: too low\./.test(c.msg), JSON.stringify(c));
  await step(0, 1, 4);
  c = await call('check'); expect('pchange: $80 before gives $64', c && c.ok && /So \$64 is 80% of the value before\./.test(await note()), JSON.stringify(c) + (await note()));
  await shot('pchange-back'); await fits('pchange back'); await dash('pchange back');
  await mount('pchange', { base: 4500, pct: 8, dir: 'up', vary: 'base', range: [4000, 6000], step: 100, goal: { base: 5000 } });
  await step(0, 1, 5);
  c = await call('check'); expect('pchange: 5000 grown by 8% is 5400', c && c.ok && /5000 × 108% = 5400/.test(await outl()), JSON.stringify(c) + (await outl()));
  await fits('pchange town');

  /* pchange: figures */
  await mount('pchange', { static: true, hide: 'new', base: 250, pct: 12, dir: 'up' });
  expect('pchange: hidden value after is a question', /250 × 112% = \?/.test(await outl()) && /After: \?/.test(await svgText()) && !(await p.$('#mt-host button')), (await outl()) + ' | ' + (await svgText()));
  await shot('pchange-fig'); await fits('pchange figure'); await dash('pchange figure');
  await mount('pchange', { static: true, base: 88, pct: 10, dir: 'down', money: true });
  expect('pchange: money to the cent', /\$88 × 90% = \$79\.20/.test(await outl()), await outl());
  await mount('pchange', { base: 80, pct: 10, dir: 'up', vary: 'pct', range: [0, 100], money: true }, { free: true });
  await step(0, 1, 90);
  expect('pchange: Simulate, 100% doubles it', /\$80 × 200% = \$160/.test(await outl()), await outl());
  await fits('pchange free');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
