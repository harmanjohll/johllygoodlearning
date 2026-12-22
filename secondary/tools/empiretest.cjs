// The widgets of empire.js, with real clicks: the coal for a steamer from London to Hong Kong (the model for every set of
// stops, a voyage that runs out, one stop too many, the fewest), Japan's advance year by year, and where the main fleet
// should be in four years (both choices in each). Each widget is mounted on its own over the studio page.
// usage: node empiretest.cjs [width] [--dark] [--shots]
// usage: node towntest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.coal))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/empire.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `empire-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-history';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'history', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.em-note');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (es) => es.length);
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

  // coal: the model for all 64 sets of stops, then the widget
  const M = await p.evaluate(() => {
    const ids = ['gib', 'mal', 'psd', 'ade', 'col', 'sin'], good = [];
    for (let k = 0; k < 64; k++) { const s = ids.filter((_, i) => k & (1 << i)); if (Studio.coalRun(s).arrived) good.push(s.join()); }
    return { good, none: Studio.coalRun([]), five: Studio.coalRun(['gib', 'psd', 'ade', 'col']) };
  });
  expect('coal model', M.good.length === 2 && M.good.includes('gib,psd,ade,col,sin') && M.none.km === 4000 && M.none.from === 'London' && M.none.before === 'Malta' && M.five.before === 'Hong Kong' && M.five.from === 'Colombo' && M.five.past === 4000, JSON.stringify(M));
  await mount('coal', { mode: 'plan' });
  expect('coal waits for a voyage', !(await call('ready')), 'ready before sailing');
  await fits('coal at the start'); await shot('coal-start');
  await click('.btn.subj');
  expect('coal with no stops', /ran out 4,000 km after London, before the ship could reach Malta/.test(await note()) && (await call('ready')), await note());
  await fits('coal run out');
  c = await call('check'); expect('coal refused with no stops', !c.ok && /after London/.test(c.msg), JSON.stringify(c)); await call('retry');
  for (const k of ['gib', 'psd', 'ade', 'col']) await click(`button[data-k="${k}"]`);
  expect('coal waits again after a change', !(await call('ready')), 'still ready');
  await click('.btn.subj');
  expect('coal without Singapore', /4,000 km after Colombo, before the ship could reach Hong Kong/.test(await note()), await note());
  await shot('coal-short'); await fits('coal without Singapore');
  c = await call('check'); expect('coal without Singapore refused', !c.ok && /after Colombo/.test(c.msg), JSON.stringify(c)); await call('retry');
  await p.click('#mt-host g[data-k="sin"] .st'); await click('button[data-k="mal"]'); await click('.btn.subj');
  c = await call('check'); expect('coal with one stop too many', !c.ok && /left out/.test(c.msg), JSON.stringify(c)); await call('retry');
  await click('button[data-k="mal"]'); await click('.btn.subj');
  c = await call('check'); expect('coal with the fewest stops', c.ok && /Hong Kong, with 5 stops/.test(await note()), JSON.stringify(c) + (await note()));
  await shot('coal-done'); await fits('coal arrived');
  await mount('coal', { mode: 'plan' }); await call('reveal'); expect('coal revealed', (await call('ready')) && (await count('button[aria-pressed="true"]')) === 5, 'reveal'); await fits('coal revealed');
  await mount('coal', { static: true, stops: ['sin'] }); expect('coal as a figure has no buttons', (await count('button')) === 0, 'buttons'); await fits('coal figure');

  // advance
  await mount('advance', { mode: 'tour' });
  expect('advance waits', !(await call('ready')), 'ready at once');
  for (const y of ['1923', '1931', '1937', '1940', '1941']) { await click(`button[data-y="${y}"]`); await fits(`advance ${y}`); await shot(`advance-${y}`); }
  expect('advance tour done', await call('ready'), 'not ready'); expect('advance distance', /about 1,100 km/.test(await aria('svg')), await aria('svg'));
  expect('advance comes closer', await p.evaluate(() => Studio.advanceKm('1931') === 3000 && Studio.advanceKm('1940') === 2000 && Studio.advanceKm('1941') === 1100), 'km');
  await mount('advance', { mode: 'find', answer: 1940, year: 1923 }); expect('advance find waits', !(await call('ready')), 'ready');
  await click('button[data-y="1931"]'); c = await call('check'); expect('advance find wrong', !c.ok && /Taiwan/.test(c.msg), JSON.stringify(c)); await call('retry');
  await click('button[data-y="1940"]'); c = await call('check'); expect('advance find right', c.ok, JSON.stringify(c));

  // fleet: both choices in every year
  await mount('fleet', { mode: 'tour' });
  expect('fleet waits', !(await call('ready')), 'ready at once');
  for (const y of ['1923', '1938', '1939', '1940']) for (const k of ['keep', 'send']) { await click(`button[data-y="${y}"]`); await click(`button[data-c="${k}"]`); await fits(`fleet ${y} ${k}`); if (k === 'send') await shot(`fleet-${y}`); expect(`fleet ${y} ${k} names a gain and a cost`, /Gain/.test(await text('.em-card')) && /Cost/.test(await text('.em-card')), await text('.em-card')); }
  expect('fleet tour done', await call('ready'), 'not ready');
  expect('fleet days', await p.evaluate(() => Studio.fleetDays('1923') === 42 && Studio.fleetDays('1938') === 70 && Studio.fleetDays('1939') === 180 && Studio.fleetDays('1940') === 0), 'days');
  await mount('fleet', { mode: 'find', answer: 1940 }); await click('button[data-y="1939"]');
  c = await call('check'); expect('fleet find wrong', !c.ok && /France is an ally/.test(c.msg), JSON.stringify(c)); await call('retry');
  await click('button[data-y="1940"]'); c = await call('check'); expect('fleet find right', c.ok, JSON.stringify(c));
  await mount('fleet', { mode: 'tour' }); await call('reveal'); expect('fleet revealed', await call('ready'), 'not ready');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
