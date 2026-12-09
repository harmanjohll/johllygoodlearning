// The ecology widgets, with real clicks: logger (four places, four probes, the table filled, reveal),
// preypred (three islands, the peaks, the animated run), partners (each partner benefits or is harmed,
// and the relationship named), decomp (ten years with and without decomposers),
// moths (pale and sooty bark, a week of hunting, the task and reveal) and foodweb (a chain built by
// taps and keys, refused taps, take back; one kind removed and what follows; the static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another.
// usage: node ecotest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `eco-${name}-${sfx}.png`) }); };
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
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent).catch(() => '');
  const bad = () => p.$eval('#mt-host .nw-note', (e) => e.classList.contains('bad')).catch(() => false);
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ').replace(/ /g, ' ')).catch(() => '');
  const table = () => p.$eval('#mt-host .ec-tab', (e) => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => '');
  const press = async (text) => { await p.locator('#mt-host button', { hasText: text }).first().click(); await p.waitForTimeout(40); };
  const disabled = (text) => p.locator('#mt-host button', { hasText: text }).first().isDisabled();
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const wide = async (tag) => {
    const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'), R = h.getBoundingClientRect(); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4); });
    if (o.length) issues.push(`${tag}: runs past the widget ${JSON.stringify(o)}`);
  };
  const overlap = async (tag) => {
    const o = await p.evaluate(() => {
      const svg = document.querySelector('#mt-host svg'); if (!svg) return [];
      const S = svg.getBoundingClientRect();
      const t = [...svg.querySelectorAll('text')].filter((e) => e.textContent.trim()).map((e) => ({ s: e.textContent.trim(), r: e.getBoundingClientRect() }));
      const res = [];
      t.forEach((a) => { if (a.r.left < S.left - 1 || a.r.right > S.right + 1) res.push(`${a.s} leaves the drawing`); });
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
        const a = t[i].r, c = t[j].r;
        const x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
        if (x > 1.5 && y > 3 && t[i].s !== t[j].s) res.push(`${t[i].s} / ${t[j].s}`);
      }
      return res.slice(0, 4);
    });
    if (o.length) issues.push(`${tag}: labels overlap ${JSON.stringify(o)}`);
  };
  const all = async (tag) => { await dash(tag); await wide(tag); await overlap(tag); await shot(tag.replace(/[^a-z0-9]+/gi, '-')); };
  const chip = (attr, v) => p.locator(`#mt-host [data-${attr}="${v}"]`).first().click().then(() => p.waitForTimeout(30));
  const tap = (o) => p.locator(`#mt-host g[data-o="${o}"]`).click().then(() => p.waitForTimeout(30));
  const chainLine = () => p.$eval('#mt-host .ec-chain', (e) => e.textContent.trim()).catch(() => '');

  // 1. logger: the task, every place and probe, the table, reveal.
  await mount('logger', { goal: { fill: ['light'] } });
  expect('logger: not ready with one reading', !(await call('ready')));
  let c = await call('check');
  expect('logger: blank cells named', c && !c.ok && /under the trees, at the pond and under a log/.test(c.msg || ''), JSON.stringify(c));
  for (const s of ['shade', 'pond', 'log', 'field']) { await chip('s', s); await all(`logger light ${s}`); }
  expect('logger: ready', await call('ready'));
  c = await call('check');
  expect('logger: all light measured, it checks', c && c.ok, JSON.stringify(c));
  let t = await table();
  expect('logger: light row filled', /62 000/.test(t) && /1 500/.test(t) && /48 000/.test(t) && /\b20\b/.test(t), t);
  expect('logger: other probes still blank', (t.match(/\?/g) || []).length === 12, t);
  await chip('s', 'pond'); await chip('p', 'ph');
  expect('logger: pH of the water', /Pond: the pH of the water is 7\.0\./.test(await note()), await note());
  await chip('p', 'hum');
  expect('logger: humidity with a percent sign', /humidity is 70%\./.test(await note()), await note());
  await chip('s', 'log'); await chip('p', 'temp');
  expect('logger: temperature under the log', /27\.0 °C/.test(await note()) && /woodlice/.test(await note()), await note());
  await all('logger temp log');
  await mount('logger', { goal: { fill: ['light', 'ph'] } });
  await call('reveal');
  t = await table();
  expect('logger: reveal fills both rows', (t.match(/\?/g) || []).length === 8, t);
  await mount('logger', { sites: ['shade', 'field'], probes: ['light', 'temp', 'hum'], site: 'shade', probe: 'light', done: true, static: true }, { figure: true });
  t = await table();
  expect('logger: static figure, full table, no chips', !/\?/.test(t) && !(await p.$('#mt-host .fc-chip')), t);
  await all('logger static');
  await mount('logger', { sites: ['pond'], probes: ['ph', 'temp'], site: 'pond', probe: 'ph', static: true, table: false }, { figure: true });
  expect('logger: no table when asked', !(await p.$('#mt-host .ec-tab')));
  await all('logger pond figure');

  // 2. moths: the task on both barks.
  await mount('moths', { goal: { more: 'dark' } });
  expect('moths: not ready before hunting', !(await call('ready')));
  expect('moths: twenty moths at the start', (await p.$$eval('#mt-host .ecmoth', (e) => e.length)) === 20);
  await all('moths start');
  await press('A week of bird hunting');
  await p.waitForTimeout(100);
  let r = await readout();
  expect('moths: pale bark, 8 pale and 2 dark', /Pale moths left \| 8 of 10/.test(r) && /Dark moths left \| 2 of 10/.test(r), r);
  expect('moths: ten moths drawn after', (await p.$$eval('#mt-host .ecmoth', (e) => e.length)) === 10);
  c = await call('check');
  expect('moths: pale bark refused', c && !c.ok && /more pale moths survived/.test(c.msg || ''), JSON.stringify(c));
  await all('moths pale end');
  expect('moths: bark chips locked until start again', await p.locator('#mt-host [data-b="dark"]').isEnabled());
  await press('Start again');
  await chip('b', 'dark');
  await press('A week of bird hunting');
  await p.waitForTimeout(100);
  r = await readout();
  expect('moths: dark bark, 3 pale and 8 dark', /Pale moths left \| 3 of 10/.test(r) && /Dark moths left \| 8 of 10/.test(r), r);
  c = await call('check');
  expect('moths: dark bark checks', c && c.ok, JSON.stringify(c));
  expect('moths: note says more dark survived', /more dark moths survived/.test(await note()), await note());
  await all('moths dark end');
  await mount('moths', { goal: { more: 'dark' } });
  await call('reveal');
  r = await readout();
  expect('moths: reveal shows the dark bark hunted', /dark, with soot/.test(r) && /8 of 10/.test(r), r);
  await mount('moths', { bark: 'pale', at: 'end', static: true }, { figure: true });
  expect('moths: static figure, no buttons', !(await p.$('#mt-host .fc-btns')) && /8 of 10/.test(await readout()));
  // animated run
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await mount('moths', {}, { free: true });
  await press('A week of bird hunting');
  expect('moths: the button waits while the birds hunt', await disabled('Birds hunting'));
  await p.waitForTimeout(1900);
  expect('moths: the hunt ends', /2 of 10/.test(await readout()), await readout());
  await p.emulateMedia({ reducedMotion: 'reduce' });

  // 3. foodweb: a chain of four.
  await mount('foodweb', { goal: { chain: 4 } });
  expect('foodweb: not ready empty', !(await call('ready')));
  await all('foodweb start');
  await tap('snake');
  expect('foodweb: a consumer cannot start', (await bad()) && /starts with a producer/.test(await note()) && (await chainLine()) === '', await note());
  await tap('grass');
  await tap('frog');
  expect('foodweb: frog does not eat grass', (await bad()) && /frogs eat grasshoppers and spiders, not the grass/.test(await note()), await note());
  await tap('grasshopper');
  c = await call('check');
  expect('foodweb: two is not yet four', c && !c.ok && /has 2 organisms/.test(c.msg || ''), JSON.stringify(c));
  await p.focus('#mt-host g[data-o="frog"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(30);
  await tap('snake');
  expect('foodweb: chain line', (await chainLine()) === 'grass → grasshopper → frog → snake', await chainLine());
  expect('foodweb: end of the chain noted', /Nothing in this web eats snakes/.test(await note()), await note());
  c = await call('check');
  expect('foodweb: four checks', c && c.ok, JSON.stringify(c));
  expect('foodweb: three arrows lit', (await p.$$eval('#mt-host line.ecarr.on', (e) => e.length)) === 3);
  await all('foodweb chain');
  await press('Take back the last');
  expect('foodweb: take back', (await chainLine()) === 'grass → grasshopper → frog', await chainLine());
  await tap('frog');
  expect('foodweb: tap the last again takes it back', (await chainLine()) === 'grass → grasshopper', await chainLine());
  await press('Start again');
  expect('foodweb: start again empties', (await chainLine()) === '');
  await tap('shrub'); await tap('caterpillar'); await tap('bird'); await tap('snake');
  expect('foodweb: a second chain', (await chainLine()) === 'shrub → caterpillar → bird → snake', await chainLine());
  await mount('foodweb', { goal: { chain: 4 } });
  await call('reveal');
  expect('foodweb: reveal', (await chainLine()) === 'grass → grasshopper → frog → snake', await chainLine());

  // removal
  await mount('foodweb', { mode: 'remove' }, { figure: true });
  await tap('frog');
  let n = await note();
  expect('foodweb: no frogs', /Lose some of their food: snakes\./.test(n) && /may increase: grasshoppers and spiders\./.test(n) && !/Die out/.test(n), n);
  await all('foodweb no frogs');
  await press('Put them back');
  await tap('grass');
  n = await note();
  expect('foodweb: no grass', /Die out, with no food left: grasshoppers\./.test(n) && /Lose some of their food: spiders and frogs\./.test(n), n);
  await tap('grass');
  expect('foodweb: tap again puts it back', /Tap an organism to remove it/.test(await note()), await note());
  await tap('shrub');
  n = await note();
  expect('foodweb: no shrub', /Die out, with no food left: caterpillars and snails\./.test(n) && /spiders and birds/.test(n), n);
  await tap('caterpillar');
  n = await note();
  expect('foodweb: no caterpillars', /Lose some of their food: spiders and birds\./.test(n) && /may increase: shrubs\./.test(n), n);
  await all('foodweb no caterpillars');
  await mount('foodweb', { modes: true }, { free: true });
  expect('foodweb: modes shown when free', !!(await p.$('#mt-host [data-m="remove"]')));
  await chip('m', 'remove'); await tap('spider');
  n = await note();
  expect('foodweb: switched to remove', /may increase: grasshoppers and caterpillars/.test(n), n);
  await mount('foodweb', { chain: ['grass', 'grasshopper', 'frog'], static: true }, { figure: true });
  expect('foodweb: static, nothing to tap', !(await p.$('#mt-host [tabindex]')) && !(await p.$('#mt-host .fc-btns')));
  expect('foodweb: static chain lit', (await p.$$eval('#mt-host line.ecarr.on', (e) => e.length)) === 2);
  await all('foodweb static');


  // 4. preypred: owls and mice.
  await mount('preypred', { goal: { run: 'both' } });
  expect('preypred: not ready before running', !(await call('ready')));
  await all('preypred start');
  await press('Run 30 years');
  r = await readout();
  expect('preypred: year 30', /Year \| 30/.test(r), r);
  n = await note();
  expect('preypred: mice peak in year 4, owls in year 7', /mice first peak in year 4/.test(n) && /owls first peak later, in year 7/.test(n), n);
  c = await call('check');
  expect('preypred: both run checks', c && c.ok, JSON.stringify(c));
  await all('preypred both end');
  await press('Start again');
  await chip('c', 'mice'); await press('Run 30 years');
  c = await call('check');
  expect('preypred: the wrong island is refused', c && !c.ok && /mice and owls/.test(c.msg || ''), JSON.stringify(c));
  expect('preypred: mice alone level off at 2 000', /rise to about 2.000/.test(await note()), await note());
  await all('preypred mice end');
  await mount('preypred', { goal: { run: 'both' } });
  await call('reveal');
  expect('preypred: reveal runs both', /Year \| 30/.test(await readout()) && /owls first peak/.test(await note()));
  await mount('preypred', {}, { free: true });
  expect('preypred: three islands when free', (await p.$$eval('#mt-host [data-c]', (e) => e.length)) === 3);
  await chip('c', 'cull'); await press('Run 30 years');
  expect('preypred: owls taken away', /taken away in year 12/.test(await note()) && /Owls \| 0/.test(await readout()), await note());
  await all('preypred cull end');
  await mount('preypred', { scen: 'both', at: 'end', static: true }, { figure: true });
  expect('preypred: static figure, no buttons', !(await p.$('#mt-host .fc-btns')) && /Year \| 30/.test(await readout()));
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await mount('preypred', {}, { free: true });
  await press('Run 30 years');
  expect('preypred: waits while running', await disabled('Running'));
  await p.waitForTimeout(2600);
  expect('preypred: run ends', /Year \| 30/.test(await readout()), await readout());
  await p.emulateMedia({ reducedMotion: 'reduce' });

  // 5. partners: the bee and the flower, then the others.
  const side = (sd, v) => p.locator(`#mt-host [data-side="${sd}"][data-v="${v}"]`).click().then(() => p.waitForTimeout(30));
  await mount('partners', { pair: 'bee', goal: true });
  expect('partners: not ready with no choice', !(await call('ready')));
  await all('partners start');
  await side('a', 1); await side('b', -1);
  expect('partners: bee benefits, flower harmed, named back', /the bee benefiting and the flower harmed/.test(await note()), await note());
  c = await call('check');
  expect('partners: the flower is questioned', c && !c.ok && /carry from this flower/.test(c.msg || ''), JSON.stringify(c));
  await side('b', 1);
  expect('partners: both benefit is mutualism', /Both benefit: this is mutualism\./.test(await note()), await note());
  c = await call('check');
  expect('partners: bee checks', c && c.ok, JSON.stringify(c));
  expect('partners: how each gains is shown after', /gets nectar/.test(await p.$eval('#mt-host .ec-pair', (e) => e.innerText)));
  await all('partners bee done');
  await side('a', 1);
  expect('partners: a second tap clears', /Choose for both/.test(await note()), await note());
  await mount('partners', {}, { free: true });
  expect('partners: eight pairs when free', (await p.$$eval('#mt-host [data-p]', (e) => e.length)) === 8);
  await chip('p', 'tick'); await side('a', 1); await side('b', -1);
  expect('partners: tick is parasitism', /parasitism\. The tick is the parasite, and the dog its host\./.test(await note()), await note());
  await chip('p', 'owl'); await side('a', 1); await side('b', -1);
  expect('partners: owl is predator and prey', /kills and eats the mouse: predator and prey/.test(await note()), await note());
  await side('a', -1);
  expect('partners: both harmed questioned', /both harmed/.test(await note()), await note());
  await all('partners owl');
  await mount('partners', { pair: 'dodder', goal: true });
  await call('reveal');
  expect('partners: reveal on dodder', /parasitism/.test(await note()) && /takes food and water/.test(await note()), await note());
  await all('partners dodder reveal');

  // 6. decomp: ten years, with and without decomposers.
  await mount('decomp', { goal: { run: 'off' } });
  expect('decomp: not ready before running', !(await call('ready')));
  await all('decomp start');
  await press('Run ten years');
  r = await readout();
  expect('decomp: with decomposers, steady', /2\.5 kg/.test(r) && /soil \| 100%/.test(r) && /10\.0 kg/.test(r), r);
  c = await call('check');
  expect('decomp: with decomposers is refused for the task', c && !c.ok && /no decomposers/.test(c.msg || ''), JSON.stringify(c));
  await all('decomp on end');
  await press('Start again');
  await chip('d', 'off'); await press('Run ten years');
  r = await readout();
  expect('decomp: without, leaves pile up and minerals fall', /82\.4 kg/.test(r) && /soil \| 20%/.test(r) && /4\.0 kg/.test(r), r);
  c = await call('check');
  expect('decomp: without checks', c && c.ok, JSON.stringify(c));
  expect('decomp: note names the pile', /pile up to 82\.4 kg/.test(await note()), await note());
  await all('decomp off end');
  await mount('decomp', { goal: { run: 'off' } });
  await call('reveal');
  expect('decomp: reveal runs without', /82\.4 kg/.test(await readout()));
  await mount('decomp', { on: true, at: 'end', static: true }, { figure: true });
  expect('decomp: static figure', !(await p.$('#mt-host .fc-btns')) && /Year \| 10/.test(await readout()));
  await all('decomp static');
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await mount('decomp', {}, { free: true });
  await press('Run ten years');
  expect('decomp: waits while running', await disabled('Running'));
  await p.waitForTimeout(2700);
  expect('decomp: run ends', /Year \| 10/.test(await readout()), await readout());
  await p.emulateMedia({ reducedMotion: 'reduce' });

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
