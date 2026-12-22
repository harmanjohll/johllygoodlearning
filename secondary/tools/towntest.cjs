// The widgets of town.js, with real clicks: how cholera goes round a town (each measure and the arrow it cuts, before and
// after a ship lands; the task of finding the two that still cut the circle), and Telok Ayer Street through the years (a
// place opened from its name or from the picture, two not there yet in 1824, the tour, the filled bay). Each widget is
// mounted on its own over the studio page.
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
  if (!(await p.evaluate(() => !!Studio.widgets.spread))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/town.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `town-${name}-${sfx}.png`) }); };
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
  const note = () => text('.tn-note');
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

  // spread: the model first, then the widget
  const M = await p.evaluate(() => ({
    none: Studio.spreadOf([], true), ship: Studio.spreadOf(['ship'], true), early: Studio.spreadOf(['ship'], false),
    smell: Studio.spreadOf(['smell'], true), both: Studio.spreadOf(['sewer', 'pipe'], true), one: Studio.spreadOf(['pipe'], false),
  }));
  expect('spread model', M.none.round && M.ship.round && M.early.kept && !M.early.round && M.smell.round && !M.both.round && M.both.cut.length === 2 && M.one.cut.join() === 'drink', JSON.stringify(M));
  await mount('spread', { mode: 'stop' });
  expect('spread start: goes round, Check waits', /goes round/.test(await aria('svg')) && !(await call('ready')) && (await count('.tn-opt')) === 4 && (await count('[data-v]')) === 0, await aria('svg'));
  await fits('spread start'); await shot('spread-start');
  await click('[data-m="smell"]');
  expect('spread smell: nothing is cut', (await count('.bar')) === 0 && /sweeter/.test(await note()) && (await call('ready')) === true, await note());
  c = await call('check');
  expect('spread smell: refused with its reason', c && !c.ok && /cuts no arrow/.test(c.msg), JSON.stringify(c));
  await call('retry'); await click('[data-m="smell"]'); await click('[data-m="ship"]');
  expect('spread ship: too late', (await count('.bar')) === 1 && /already in the town/.test(await note()), await note());
  c = await call('check');
  expect('spread ship: refused with its reason', c && !c.ok && /has landed/.test(c.msg), JSON.stringify(c));
  await fits('spread ship');
  await call('retry'); await click('[data-m="ship"]'); await click('[data-m="sewer"]');
  c = await call('check');
  expect('spread one: asks for another', /circle is cut/.test(await aria('svg')) && c && !c.ok && /second place/.test(c.msg), JSON.stringify(c));
  await call('retry'); await click('[data-m="pipe"]'); c = await call('check');
  expect('spread two: right', c && c.ok && (await count('.bar')) === 2 && /two places/.test(await note()) && (await changed()) > 4, JSON.stringify(c));
  await fits('spread two'); await shot('spread-two');
  await p.evaluate(() => window.__w.lock(true));
  expect('spread locked', (await off('[data-m="ship"]')) === true, '');
  await mount('spread', { mode: 'stop' }); await call('reveal'); c = await call('check');
  expect('spread reveal shows the two', c && c.ok && (await call('ready')) && (await off('[data-m="ship"]')) === true, JSON.stringify(c));
  await mount('spread', { mode: 'explore' });
  expect('spread explore: ready, both moments offered', (await call('ready')) && (await count('[data-v]')) === 2, '');
  await click('[data-v="0"]');
  expect('spread before landing', /ship comes in/.test(await text('svg')) && /goes round/.test(await aria('svg')), await text('svg'));
  await click('[data-m="ship"]');
  expect('spread before landing: held', /does not come ashore/.test(await aria('svg')) && /nursed away/.test(await note()), await note());
  await fits('spread held'); await shot('spread-held');
  await click('[data-v="1"]');
  expect('spread landed after all', /goes round/.test(await aria('svg')), await aria('svg'));
  await mount('spread', { static: true, on: ['pipe'] });
  expect('spread still: no buttons', (await count('button')) === 0 && (await count('.bar')) === 1, '');
  await fits('spread still');

  // street
  await mount('street', { mode: 'tour' });
  expect('street 1824: two in the picture', (await count('svg .hot')) === 2 && (await off('.tn-pick [data-k="nagore"]')) === true && (await off('.tn-pick [data-k="ftc"]')) === false, String(await count('svg .hot')));
  expect('street start: waits for the tour', !(await call('ready')) && /0 of 4/.test(await text('.hs-cap')), await text('.hs-cap'));
  await fits('street 1824'); await shot('street-1824');
  await p.click('#mt-host svg [data-k="thk"] rect[fill="transparent"]');
  expect('street: a place opened from the picture', /Hokkien/.test(await text('.tn-card')) && /1 of 4/.test(await text('.hs-cap')), await text('.tn-card'));
  await click('[data-y="1830"]');
  expect('street 1830: four places', (await count('svg .hot')) === 4 && /south India/.test(await note()), await note());
  await fits('street 1830');
  for (const [k, want] of [['abrar', /Chulias/], ['nagore', /Shahul Hamid/], ['ftc', /Hakka/]]) { await click(`.tn-pick [data-k="${k}"]`); expect(`street ${k}`, want.test(await text('.tn-card')), await text('.tn-card')); await fits(`street ${k}`); }
  c = await call('check');
  expect('street: ready once all four are open', (await call('ready')) === true && c.ok, '');
  await click('[data-y="1842"]'); await fits('street 1842'); await shot('street-1842');
  await click('[data-y="1885"]');
  expect('street 1885: the bay is filled', /new land/.test(await text('svg')) && /1878 and 1885/.test(await note()), await note());
  await fits('street 1885'); await shot('street-1885');
  expect('street years on one row', await p.$$eval('#mt-host [data-y]', (bs) => new Set(bs.map((b) => Math.round(b.getBoundingClientRect().top))).size === 1), 'the years wrap');
  await click('.tn-pick [data-k="abrar"]'); await click('[data-y="1824"]');
  expect('street: back to 1824 closes a place not built yet', /Who built these/.test(await text('.tn-card')), await text('.tn-card'));
  await mount('street', { mode: 'tour' }); await call('reveal');
  expect('street reveal: ready', (await call('ready')) === true && (await count('svg .hot')) === 4, '');
  await mount('street', { static: true, year: 1885 });
  expect('street still: no buttons', (await count('button')) === 0, '');
  await fits('street still');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
