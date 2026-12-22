// The widgets of grove.js, with real clicks and keys: the three plots in the rain (each run, the soil each loses, with and
// without motion), the tree labelled as a schematic diagram (right, wrong with its reason, swapped, by keyboard), the belt of
// mangrove (its energy at every width, too narrow, too wide, right), the land with seven uses (every number tapped, and every
// tap area hits its own number), and the creek of crabs (every catch run for 20 years, and the arithmetic of the model).
// Each widget is mounted on its own over the page.
// usage: node grovetest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.rainhill))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/grove.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `grove-${name}-${sfx}.png`) }); };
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
  // three plots in the rain
  await mount('rainhill', { goal: { all: true } });
  expect('rain start: nothing known, not ready', (await count('.gv-rows .no')) === 3 && !(await call('ready')), '');
  await fits('rain start'); await shot('rain-0');
  for (const [id, soil] of [['forest', 3], ['raked', 75], ['bare', 100]]) {
    await click(`[data-p="${id}"]`); await click('.gv-go');
    const rows = await p.$$eval('#mt-host .gv-rows .n', (e) => e.map((x) => x.textContent));
    expect(`rain: ${id} loses ${soil}`, rows.includes(String(soil)), JSON.stringify(rows));
    await fits(`rain ${id}`); await shot(`rain-${id}`);
  }
  expect('rain: three plots make it ready', (await call('ready')) === true && (await call('check')).ok, '');
  await mount('rainhill', { goal: { all: true } }); await call('reveal'); expect('rain: show me fills all three', (await count('.gv-rows .no')) === 0 && (await call('ready')) === true, '');
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await mount('rainhill', { goal: { all: true } }); await click('[data-p="bare"]'); await click('.gv-go');
  expect('rain moving: the buttons wait', (await off('.gv-go')) === true && (await off('[data-p="forest"]')) === true, '');
  await p.waitForTimeout(1200); await shot('rain-moving');
  await p.waitForFunction(() => /brown streams/.test(document.querySelector('#mt-host .hs-note').textContent), null, { timeout: 9000 }).then(() => ok.push('rain moving: ends by itself'), () => issues.push('rain moving: did not end'));
  await click('.gv-go'); await p.waitForTimeout(200); await p.evaluate(() => window.__w.lock(true)); expect('rain moving: a lock ends it', (await off('.gv-go')) === true && /brown streams/.test(await note()), await note());
  await p.emulateMedia({ reducedMotion: 'reduce' });

  // the tree as a diagram
  const LAB = ['co2', 'o2', 'wood', 'mud'];
  await mount('airflow', { goal: { label: true } });
  expect('diagram start: four labels to place', (await count('.gv-chips button')) === 4 && !(await call('ready')), ''); await fits('diagram start'); await shot('diagram-0');
  for (const l of LAB) await click(`[data-l="${l}"]`);
  expect('diagram: four in order are right', (await call('ready')) === true && (await call('check')).ok, ''); await fits('diagram done'); await shot('diagram-done');
  await mount('airflow', { goal: { label: true } });
  for (const l of ['o2', 'co2', 'wood', 'mud']) await click(`[data-l="${l}"]`);
  c = await call('check'); expect('diagram: gases swapped, a reason', !c.ok && /Look at 1 again/.test(c.msg) && !/oxygen/i.test(c.msg), c.msg); await fits('diagram wrong');
  await p.evaluate(() => { window.__w.lock(true); window.__w.lock(false); }); await call('retry');
  expect('diagram retry: the two right ones stay', (await count('.gv-num.ok')) === 2 && !(await call('ready')), String(await count('.gv-num.ok')));
  await p.focus('#mt-host [data-q="o2"]'); await p.keyboard.press('Enter'); expect('diagram: the keyboard picks a number', /^2\./.test(await note()), await note());
  await click('[data-l="o2"]'); await click('[data-l="co2"]'); expect('diagram: mended', (await call('check')).ok, '');
  await click('[data-q="mud"]'); await click('[data-l="wood"]'); expect('diagram: a label can be in one place only', !(await call('ready')), '');
  await call('reveal'); expect('diagram: show me', (await call('check')).ok && (await call('ready')) === true, '');
  await mount('airflow', {}, { figure: true }); expect('diagram figure: labelled, no chips', (await count('.gv-chips')) === 0 && /Carbon stored in mud/.test(await text('svg')), ''); await fits('diagram figure');

  // the belt of mangrove
  const wide = (m) => p.$eval('#mt-host input[type=range]', (e, m) => { e.value = m; e.dispatchEvent(new Event('input', { bubbles: true })); }, m);
  const pct = async () => +(await text('.gv-rows .n')).replace('%', '');
  await mount('belt', { goal: { max: 40 } });
  expect('belt start: all the energy, not ready', (await pct()) === 100 && !(await call('ready')), ''); await fits('belt start'); await shot('belt-0');
  for (const [m, e] of [[100, 50], [200, 25], [300, 13]]) { await wide(m); expect(`belt ${m} m: ${e}%`, (await pct()) === e, String(await pct())); await fits(`belt ${m}`); await shot(`belt-${m}`); }
  for (let m = 0; m <= 300; m += 10) { await wide(m); const e = await pct(); if (Math.abs(e - 100 * Math.pow(0.25, m / 200)) > 0.5) issues.push(`belt ${m}: reads ${e}`); }
  await wide(130); c = await call('check'); expect('belt 130 m: too narrow', !c.ok && /41%/.test(c.msg), c.msg);
  await wide(200); c = await call('check'); expect('belt 200 m: too wide', !c.ok && /narrower/.test(c.msg), c.msg);
  await wide(140); expect('belt 140 m: right', (await call('check')).ok, ''); await shot('belt-140');
  await p.focus('#mt-host input[type=range]'); await p.keyboard.press('ArrowRight'); expect('belt: arrow keys move it', /150/.test(await text('.rf-slide .v')), await text('.rf-slide .v'));
  await call('reveal'); expect('belt: show me', (await call('check')).ok && /140/.test(await text('.rf-slide .v')), '');

  // seven uses
  await mount('foruse', { goal: { visit: true } });
  const IDS = await p.evaluate(() => Studio.grove.SPOTS.map((q) => q.id));
  expect('uses start: seven, not ready', IDS.length === 7 && !(await call('ready')), ''); await fits('uses start'); await shot('uses-0');
  for (let i = 0; i < IDS.length; i++) {
    const hit = await p.$eval(`#mt-host [data-u="${IDS[i]}"] .gv-num`, (e) => { const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2).closest('[data-u]'); return t && t.dataset.u; });
    expect(`uses: a tap on ${i + 1} hits ${i + 1}`, hit === IDS[i], String(hit));
    await click(`[data-u="${IDS[i]}"] .gv-num`); const s = await text('.rf-card'); expect(`uses: ${i + 1} read`, s.startsWith(`${i + 1}. `), s.slice(0, 40)); await fits(`uses ${i + 1}`);
  }
  expect('uses: all seven make it ready', (await call('ready')) === true, ''); await shot('uses-7');
  await p.focus('#mt-host [data-u="mine"]'); await p.keyboard.press(' '); expect('uses: the keyboard reads one', /bauxite/i.test(await text('.rf-card h4')), await text('.rf-card h4'));

  // the creek
  const run = (h) => { let n = 1000, tot = 0, empty = null; for (let y = 1; y <= 20; y++) { const g = n + 0.6 * n * (1 - n / 1000), k = Math.min(h, g); n = g - k; tot += k; if (n < 1 && empty == null) empty = y; } return { tot: Math.round(tot), empty, left: Math.round(n) }; };
  const comma = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  await mount('take', { goal: { best: true } });
  expect('creek start: not ready', !(await call('ready')), ''); await fits('creek start'); await shot('creek-0');
  const T = await p.evaluate(() => Studio.grove.TAKES);
  for (const h of T) {
    await click(`[data-h="${h}"]`); const s = await note(), r = run(h);
    expect(`creek ${h}: total`, s.includes(`Caught in 20 years: ${comma(r.tot)}.`), `${s} / ${r.tot}`);
    expect(`creek ${h}: end`, r.empty ? s.includes(`in year ${r.empty}`) : s.includes(`about ${comma(r.left)} crabs`), `${s} / ${JSON.stringify(r)}`);
    await fits(`creek ${h}`); await shot(`creek-${h}`);
  }
  c = await call('check'); expect('creek: 300 is refused with a reason', !c.ok && /empty by year 6/.test(c.msg), c.msg);
  await click('[data-h="50"]'); c = await call('check'); expect('creek: 50 is refused with a reason', !c.ok && /more each year/.test(c.msg), c.msg);
  await click('[data-h="150"]'); expect('creek: 150 is right', (await call('check')).ok && T.every((h) => run(h).tot <= run(150).tot), '');
  await mount('take', { goal: { best: true } }); await call('reveal'); expect('creek: show me', (await call('ready')) === true && (await call('check')).ok, '');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
