// The widgets of forest.js, with real clicks and keys: the climb through the rainforest (three layers reached, light falling
// on the way down, a layer found as a task), the mangrove shore (three tides, three zones, trees planted and refused with a
// reason), the six climographs (each read by month, all six judged, one wrong and its reason), the map of both forests, the
// coast with four spots, the four aerial roots found in order, and the tree fitted to its place (every pair of leaf and root
// tried). It also adds up the climate figures, so a slip in one shows. Each widget is mounted on its own over the page.
// usage: node foresttest.cjs [width] [--dark] [--shots]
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
  const p = await ctx.newPage(); p.setDefaultTimeout(5000);
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  if (!(await p.evaluate(() => !!Studio.widgets.climes))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/forest.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `forest-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-geography';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'geography', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.hs-note');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (es) => es.length);
  const visible = (sel) => p.$eval(`#mt-host ${sel}`, (e) => !e.hidden && e.getBoundingClientRect().height > 0).catch(() => false);
  const changed = () => p.evaluate(() => window.__changed);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const svgs = [...host.querySelectorAll('svg')];
      const outside = [], clash = [];
      svgs.forEach((svg) => {
        const sb = svg.getBoundingClientRect();
        [...svg.querySelectorAll('text, circle')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).forEach((e) => outside.push(e.textContent || e.getAttribute('class')));
        const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })).filter((l) => l.b.width);
        for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
          const a = labs[i].b, c = labs[j].b;
          if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) clash.push(`${labs[i].t}/${labs[j].t}`);
        }
      });
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      return { wide, outside: outside.slice(0, 4), small, clash: clash.slice(0, 4) };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: drawn past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (r.clash.length) issues.push(`${tag}: labels overlap ${JSON.stringify(r.clash)}`);
    await dash(tag);
  };
  const aria = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.getAttribute('aria-label')).catch(() => '');
  const off = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled).catch(() => null);
  let c;

  // the climb
  const climb = (m) => p.$eval('#mt-host input[type=range]', (e, m) => { e.value = m; e.dispatchEvent(new Event('input', { bubbles: true })); }, m);
  await mount('layers', { goal: { visit: true } });
  expect('climb start: on the floor, not ready', /about 2%/.test(await text('.rf-card')) && !(await call('ready')), await text('.rf-card'));
  await fits('climb start'); await shot('layers-0');
  await p.focus('#mt-host input[type=range]'); await p.keyboard.press('End');
  expect('climb: End goes to the top', /Emergent layer/.test(await text('.rf-card')) && /full sunlight/.test(await text('.rf-card')), await text('.rf-card'));
  await fits('climb top'); await shot('layers-55');
  expect('climb: two layers are not enough', !(await call('ready')) && /2 of 3/.test(await text('.hs-cap')), await text('.hs-cap'));
  await climb(30);
  expect('climb: canopy makes three', (await call('ready')) === true && /Canopy/.test(await text('.rf-card')), await text('.rf-card'));
  await fits('climb canopy'); await shot('layers-30');
  const lights = [];
  for (let m = 0; m <= 55; m += 5) { await climb(m); const s = await text('.rf-card'); lights.push(/full/.test(s) ? 100 : +(/about (\d+)%/.exec(s) || [0, -1])[1]); }
  expect('climb: light never falls as he goes up', lights.every((v, i) => v > 0 && (!i || v >= lights[i - 1])), lights.join(' '));
  await mount('layers', { goal: { stop: 'canopy', hint: 'Go up.' } });
  c = await call('check'); expect('climb find: the floor is refused', c && !c.ok && /undergrowth/.test(c.msg) && /Go up/.test(c.msg), JSON.stringify(c));
  await call('reveal'); c = await call('check'); expect('climb find: reveal passes', c && c.ok, JSON.stringify(c));

  // the shore
  await mount('shore', { goal: { visit: true } });
  expect('shore start', !(await call('ready')) && (await count('[data-z]')) === 3 && (await count('.hs-pick button')) === 6, '');
  await fits('shore low'); await shot('shore-low');
  await p.click('#mt-host svg [data-z="middle"] .rf-hit');
  expect('shore: a zone from the picture', /Rhizophora/.test(await text('.rf-card')), await text('.rf-card'));
  await p.focus('#mt-host svg [data-z="coast"]'); await p.keyboard.press('Enter');
  expect('shore: a zone by keyboard', /Avicennia/.test(await text('.rf-card')), await text('.rf-card'));
  await click('.hs-pick [data-c="inland"]');
  expect('shore: three zones, still wants the tide', !(await call('ready')) && /Change the tide/.test(await text('.hs-cap')), await text('.hs-cap'));
  for (const t of ['high', 'top']) { await click(`.hs-pick [data-c="${t}"]`); await fits(`shore ${t}`); await shot(`shore-${t}`); }
  expect('shore: ready', (await call('ready')) === true && /the highest tide/.test(await aria('svg')), await aria('svg'));
  await mount('shore', { goal: { plant: true } });
  const plant = async (o) => { for (const k of Object.keys(o)) await click(`[data-p="${k}"][data-to="${o[k]}"]`); };
  await fits('plant start');
  await plant({ knee: 'coast', pencil: 'middle' });
  expect('plant: waits for all three', !(await call('ready')), '');
  await plant({ prop: 'inland' }); c = await call('check');
  expect('plant: three wrong, one reason, all marked', c && !c.ok && /stands less salt/.test(c.msg) && (await count('.rf-row.bad')) === 3, JSON.stringify(c));
  await fits('plant wrong'); await shot('plant-wrong');
  for (const [k, z] of [['knee', 'middle'], ['pencil', 'inland'], ['prop', 'coast']]) {
    await call('retry'); const o = { knee: 'inland', pencil: 'coast', prop: 'middle' }; o[k] = z; await plant(o); c = await call('check');
    expect(`plant: ${k} in ${z} gets its own reason`, c && !c.ok && c.msg && c.msg.length > 20, JSON.stringify(c));
  }
  await call('retry'); await plant({ knee: 'inland', pencil: 'coast', prop: 'middle' }); c = await call('check');
  expect('plant: right', c && c.ok, JSON.stringify(c)); await fits('plant right'); await shot('plant-right');

  // the climates
  await mount('climes', { goal: { judge: true } });
  await fits('climes start'); await shot('climes-start');
  // the yearly totals and means, worked out here from the source tables and not from the widget
  const YEAR = { sin: ['2,110', 27.8], man: ['2,360', 27.4], cai: ['20', 22.5], kis: ['1,700', 25.2], lon: ['620', 11.7], mum: ['2,500', 27.7] };
  for (const k of Object.keys(YEAR)) {
    await click(`.hs-pick [data-c="${k}"]`); const s = await text('.hs-note');
    expect(`climes ${k}: total and mean`, s.includes(`about ${YEAR[k][0]} mm`) && s.includes(`temperature ${YEAR[k][1]} °C`), s);
    await fits(`climes ${k}`);
  }
  await p.click('#mt-host svg [data-at="lon"] .rf-hit');
  expect('climes: a place from the map', /London/.test(await text('.rf-ask')), await text('.rf-ask'));
  await p.locator('#mt-host svg [data-m="6"]').click();
  expect('climes: a month read', /July: 19 °C and 46 mm/.test(await text('.hs-note')), await text('.hs-note'));
  await shot('climes-london');
  const judge = async (k, v) => { await click(`.hs-pick [data-c="${k}"]`); await click(`[data-v="${v}"]`); };
  for (const [k, v] of [['sin', 1], ['man', 1], ['cai', 0], ['kis', 1], ['lon', 0]]) await judge(k, v);
  expect('climes: five is not enough', !(await call('ready')) && /5 of 6/.test(await text('.hs-cap')), await text('.hs-cap'));
  await judge('mum', 1); c = await call('check');
  expect('climes: Mumbai refused, and shown', c && !c.ok && /December to April/.test(c.msg) && /Mumbai/.test(await text('.rf-ask')), JSON.stringify(c));
  await call('retry'); await judge('mum', 0); await judge('man', 0); c = await call('check');
  expect('climes: Manaus refused with its numbers', c && !c.ok && /2,360\smm/.test(c.msg), JSON.stringify(c));
  await call('retry'); await judge('man', 1); c = await call('check'); expect('climes: right', c && c.ok, JSON.stringify(c));
  await mount('climes', { place: 'sin' }); expect('climes: one place, no map', (await count('svg')) === 1 && (await count('button')) === 0, ''); await fits('climes one');
  await mount('climes', { data: { name: 'Darwin, Australia', T: [28.6, 28.4, 28.6, 28.6, 27.3, 25.6, 25.2, 25.9, 28, 29.3, 29.6, 29.3], R: [470.7, 412.4, 313.7, 105.1, 20.7, 2.1, 0.9, 0.8, 14.3, 68.9, 143.5, 279.3] } }); expect('climes: any other place, from its own figures', (await count('svg')) === 1 && /^Darwin, Australia$/.test(await text('.rf-ask')) && /1,830\smm/.test(await text('.hs-note')) && /27\.9\s°C/.test(await text('.hs-note')), await text('.hs-note')); await fits('climes data');

  // the map, the coast, the roots
  await mount('fmap', { show: 'rain', goal: { visit: true } });
  expect('map start', !(await call('ready')), ''); await fits('map rain');
  await click('.hs-pick [data-c="mang"]'); await fits('map mangroves'); expect('map: ready after both', (await call('ready')) === true, ''); await shot('map-mang');
  await click('.hs-pick [data-c="both"]'); await fits('map both'); await shot('map-both');
  await mount('coast', { goal: { find: 'c', wrong: { a: 'Waves.' } } });
  expect('coast start', !(await call('ready')), ''); await fits('coast start');
  await p.click('#mt-host svg [data-at="a"] .rf-hit'); c = await call('check'); expect('coast: A refused', c && !c.ok && c.msg === 'Waves.', JSON.stringify(c));
  for (const k of ['b', 'd', 'c']) { await click(`.hs-pick [data-c="${k}"]`); await fits(`coast ${k}`); }
  c = await call('check'); expect('coast: C', c && c.ok, JSON.stringify(c)); await shot('coast-c');
  await mount('aerial', { goal: { finds: ['pencil', 'prop', 'cone', 'knee'] } });
  await fits('roots start');
  await p.click('#mt-host svg [data-at="cone"]'); expect('roots: a wrong one says what it is', /Not the one asked for/.test(await text('.rf-card')) && /Tap the pencil roots/.test(await text('.rf-ask')), await text('.rf-card'));
  await shot('roots-wrong');
  for (const k of ['pencil', 'prop', 'cone', 'knee']) await p.click(`#mt-host svg [data-at="${k}"]`);
  expect('roots: all four', (await call('ready')) === true && (await call('check')).ok && /All four/.test(await text('.rf-ask')), await text('.rf-ask')); await fits('roots done'); await shot('roots-done');
  await mount('buttress', {}); await fits('buttress'); await shot('buttress');

  // the tree fitted to its place: every pair, against what the lesson teaches
  const RIGHT = { rain: ['drip+butt'], mud: ['salt+pencil', 'salt+prop', 'drip+prop'] };
  for (const [site, L, R] of [['rain', ['thin', 'drip', 'salt'], ['plain', 'butt', 'pencil']], ['mud', ['drip', 'salt'], ['plain', 'butt', 'pencil', 'prop']]]) {
    const good = [];
    for (const l of L) for (const r of R) {
      await mount('build', { site, goal: { fit: true } });
      await click(`[data-l="${l}"]`); if (l === L[0] && r === R[0]) expect(`build ${site}: waits for both`, !(await call('ready')), '');
      await click(`[data-r="${r}"]`); c = await call('check'); await fits(`build ${site} ${l} ${r}`);
      if (c.ok) good.push(`${l}+${r}`);
      expect(`build ${site} ${l} ${r}: three results, a reason for each`, (await count('.rf-out li')) === 3 && !/undefined/.test(await text('.rf-out')) && (c.ok || c.msg.length > 20), await text('.rf-out'));
    }
    expect(`build ${site}: only these pairs cope`, good.sort().join() === RIGHT[site].sort().join(), good.join(', '));
    await call('reveal'); expect(`build ${site}: reveal copes`, (await call('check')).ok, '');
  }
  await shot('build-mud');
  await mount('build', { choose: true }, { free: true });
  await click('[data-l="drip"]'); await click('[data-r="butt"]'); expect('build free: results at once', (await count('.rf-out li')) === 3, '');
  await click('.hs-pick [data-c="mud"]'); expect('build free: a new place starts clean', (await count('[aria-pressed="true"]')) === 1 && !(await visible('.rf-out')), ''); await fits('build free');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
