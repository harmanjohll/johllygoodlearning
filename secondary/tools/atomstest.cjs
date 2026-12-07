// The atoms and molecules widgets, with real clicks: the zoom from a grain of sand to an atom, the atom builder
// (make carbon neutral, change carbon to nitrogen, run to calcium) and the molecule kit (carbon dioxide by way of
// carbon monoxide, then every molecule in the kit, and a static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node atomstest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `atoms-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-chemistry';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'chemistry', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent).catch(() => '');
  const readout = () => p.$eval('#mt-host .at-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ').replace(/ /g, ' ')).catch(() => '');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const disabled = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const wide = async (tag) => {
    const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'), R = h.getBoundingClientRect(); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4); });
    if (o.length) issues.push(`${tag}: runs past the widget ${JSON.stringify(o)}`);
  };
  const squash = async (tag) => {
    const s = await p.evaluate(() => [...document.querySelectorAll('#mt-host .nw-step')].map((e) => Math.round(e.getBoundingClientRect().width)).filter((w) => w < 43));
    if (s.length) issues.push(`${tag}: stepper buttons squashed to ${JSON.stringify(s)} px`);
  };
  const both = async (tag) => { await dash(tag); await wide(tag); await squash(tag); };

  // 1. Zoom: from a grain of sand to an atom.
  await mount('zoom', {});
  let r = await readout();
  expect('zoom: starts at a grain of sand, 1 mm', /grain of sand \| Scale bar \| 1 mm \| Magnified \| not yet/.test(r), r);
  expect('zoom: cannot zoom out from the start', await disabled('[data-d="-1"]'));
  await both('zoom start'); await shot('zoom-0');
  const seen = [];
  for (let k = 1; k <= 7; k++) { await click('[data-d="1"]'); seen.push(await readout()); await both(`zoom ${k}`); await shot(`zoom-${k}`); }
  expect('zoom: the hair is 0.1 mm, magnified 10 times', /width of a hair \| Scale bar \| 0\.1 mm \| Magnified \| 10 times/.test(seen[0]), seen[0]);
  expect('zoom: the atom is 0.000 000 1 mm, magnified 10 000 000 times', /an atom \| Scale bar \| 0\.000 000 1 mm \| Magnified \| 10 000 000 times/.test(seen[6]), seen[6]);
  expect('zoom: cannot zoom in past the atom', await disabled('[data-d="1"]'));
  expect('zoom: each step tells the lesson something changed', (await p.evaluate(() => window.__changed)) === 7);
  let n = await note();
  expect('zoom: the note at the atom mentions the nucleus', /nucleus at its centre is far smaller still/.test(n), n);

  // 2. Atom builder: make carbon neutral.
  await mount('atombuild', { p: 6, n: 6, e: 4, goal: { el: 'C', neutral: true } });
  expect('atombuild: not ready before any change', !(await call('ready')));
  r = await readout();
  expect('atombuild: carbon with 4 electrons has a charge of +2', /Carbon \(C\) \| Overall charge \| \+2/.test(r), r);
  await click('[data-q="e"][data-d="1"]');
  let c = await call('check');
  expect('atombuild: 5 electrons still leaves +1', !c.ok && /overall charge of \+1/.test(c.msg), JSON.stringify(c));
  await click('[data-q="e"][data-d="1"]');
  c = await call('check');
  expect('atombuild: 6 electrons makes carbon neutral', c.ok, JSON.stringify(c));
  r = await readout();
  expect('atombuild: the readout says neutral and 99.97% of the mass in the nucleus', /none: neutral \| Mass in the nucleus \| 99\.97%/.test(r), r);
  await click('[data-q="p"][data-d="-1"]'); await click('[data-q="e"][data-d="-1"]');
  c = await call('check');
  expect('atombuild: 5 protons is boron, not carbon', !c.ok && /makes boron, not carbon/.test(c.msg), JSON.stringify(c));
  await both('atombuild neutral'); await shot('atom-boron');

  // Change carbon to nitrogen; neutrons do not change the element.
  await mount('atombuild', { p: 6, n: 6, e: 6, goal: { el: 'N', neutral: true } });
  await click('[data-q="n"][data-d="1"]');
  n = await note();
  expect('atombuild: a neutron leaves it carbon', /7 neutrons\. Still carbon: a neutron adds mass but no charge/.test(n), n);
  await click('[data-q="p"][data-d="1"]');
  n = await note();
  expect('atombuild: a proton makes it nitrogen, with a charge', /7 protons, so this is nitrogen\. The number of protons decides the element\. Overall charge \+1/.test(n), n);
  c = await call('check');
  expect('atombuild: nitrogen with 6 electrons is not neutral', !c.ok && /\+1/.test(c.msg), JSON.stringify(c));
  await click('[data-q="e"][data-d="1"]');
  c = await call('check');
  expect('atombuild: 7 protons and 7 electrons is a neutral nitrogen atom', c.ok, JSON.stringify(c));
  await both('atombuild nitrogen'); await shot('atom-nitrogen');
  // Run up to calcium, and electrons above protons give a negative charge.
  await times('[data-q="p"][data-d="1"]', 13);
  expect('atombuild: stops at 20 protons', await disabled('[data-q="p"][data-d="1"]'));
  await times('[data-q="e"][data-d="1"]', 13);
  await times('[data-q="n"][data-d="1"]', 13);
  await click('[data-q="e"][data-d="-1"]'); await click('[data-q="p"][data-d="-1"]'); await click('[data-q="p"][data-d="1"]');
  r = await readout();
  expect('atombuild: 20 protons is calcium', /Calcium \(Ca\)/.test(r), r);
  await click('[data-q="e"][data-d="1"]');
  r = await readout();
  expect('atombuild: 20 electrons on 20 protons is neutral', /none: neutral/.test(r), r);
  await click('[data-q="p"][data-d="-1"]');
  r = await readout();
  expect('atombuild: 19 protons and 20 electrons is potassium with a charge of −1', /Potassium \(K\) \| Overall charge \| −1/.test(r), r);
  await both('atombuild calcium'); await shot('atom-big');
  await mount('atombuild', { p: 6, n: 6, e: 4, goal: { el: 'C', neutral: true } });
  await call('reveal');
  expect('atombuild: reveal makes the goal atom and is ready', (await call('ready')) && (await call('check')).ok);

  // 3. Molecule kit: carbon dioxide, by way of carbon monoxide.
  await mount('molkit', { goal: { formula: 'CO2' } });
  expect('molkit: not ready while empty', !(await call('ready')));
  await both('molkit empty'); await shot('mol-empty');
  await click('[data-e="C"][data-d="1"]');
  c = await call('check');
  expect('molkit: one carbon atom is counted again', !c.ok && /Count again: CO₂ has 1 carbon atom and 2 oxygen atoms/.test(c.msg), JSON.stringify(c));
  r = await readout();
  expect('molkit: a lone carbon atom is not one molecule', /Formula \| not one molecule/.test(r), r);
  await click('[data-e="O"][data-d="1"]');
  c = await call('check');
  expect('molkit: CO is named as carbon monoxide', !c.ok && /That is carbon monoxide, CO\./.test(c.msg), JSON.stringify(c));
  await click('[data-e="O"][data-d="1"]');
  c = await call('check');
  expect('molkit: one carbon and two oxygen atoms is carbon dioxide', c.ok, JSON.stringify(c));
  r = await readout();
  expect('molkit: the readout gives 3 atoms, 2 elements, CO2, carbon dioxide', /Atoms \| 3 \| Elements in it \| 2 \| Formula \| CO2 \| Name \| carbon dioxide/.test(r), r);
  n = await note();
  expect('molkit: carbon dioxide is called a compound', /so this is a compound/.test(n), n);
  await both('molkit CO2'); await shot('mol-co2');
  // every molecule in the kit
  const kit = { H2: [0, 2, 0, 0, 'hydrogen', 'element'], O2: [0, 0, 2, 0, 'oxygen', 'element'], N2: [0, 0, 0, 2, 'nitrogen', 'element'], O3: [0, 0, 3, 0, 'ozone', 'element'], H2O: [0, 2, 1, 0, 'water', 'compound'], NH3: [0, 3, 0, 1, 'ammonia', 'compound'], CH4: [1, 4, 0, 0, 'methane', 'compound'], H2O2: [0, 2, 2, 0, 'hydrogen peroxide', 'compound'], C2H6: [2, 6, 0, 0, 'ethane', 'compound'] };
  for (const [fm, [C, H, O, N, name, kind]] of Object.entries(kit)) {
    await mount('molkit', {});
    await times('[data-e="C"][data-d="1"]', C); await times('[data-e="H"][data-d="1"]', H); await times('[data-e="O"][data-d="1"]', O); await times('[data-e="N"][data-d="1"]', N);
    r = await readout(); n = await note();
    expect(`molkit: ${fm} is ${name}, ${kind === 'element' ? 'an element' : 'a compound'}`, r.includes(`Formula | ${fm} | Name | ${name}`) && n.includes(kind === 'element' ? 'so this is an element' : 'so this is a compound'), `${r} / ${n}`);
    const over = await p.evaluate(() => { const s = document.querySelector('#mt-host svg'), vb = s.viewBox.baseVal; return [...s.querySelectorAll('circle')].some((c) => { const x = +c.getAttribute('cx'), y = +c.getAttribute('cy'), rr = +c.getAttribute('r'); return x - rr < 0 || x + rr > vb.width || y - rr < 0 || y + rr > vb.height - 16; }); });
    expect(`molkit: ${fm} fits inside the drawing`, !over);
    await both(`molkit ${fm}`); await shot(`mol-${fm}`);
  }
  // a set that is no molecule: separate atoms
  await mount('molkit', {});
  await times('[data-e="H"][data-d="1"]', 4); await click('[data-e="O"][data-d="1"]');
  n = await note();
  expect('molkit: 4 H and 1 O is no molecule in the kit', /No molecule in this kit has exactly these atoms/.test(n), n);
  await times('[data-e="H"][data-d="1"]', 4);
  expect('molkit: hydrogen stops at 8', await disabled('[data-e="H"][data-d="1"]'));
  await both('molkit loose'); await shot('mol-loose');
  // static figure
  await mount('molkit', { show: 'H2O' }, { figure: true });
  const fig = await p.evaluate(() => ({ btn: document.querySelectorAll('#mt-host button').length, read: !!document.querySelector('#mt-host .at-read'), aria: document.querySelector('#mt-host svg').getAttribute('aria-label') }));
  expect('molkit: a static figure has no buttons and no readout', !fig.btn && !fig.read, JSON.stringify(fig));
  expect('molkit: the figure says what it shows', /A molecule of water, H₂O: 2 hydrogen atoms and 1 oxygen atom chemically combined/.test(fig.aria), fig.aria);
  await shot('mol-figure');

  console.log(JSON.stringify({ ok, issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})();
