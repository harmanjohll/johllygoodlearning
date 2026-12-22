// The widgets of port.js, with real clicks: the free port's three ships (a load the ship itself brought is refused with a
// reason, Set sail waits for two goods, the log of all three at the end), the letter up the chain of command year by year
// (explore, and a year found as a task), and the map of where people came from (a place opened from its name or from the
// map, all six opened, one found as a task). Each widget is mounted on its own over the studio page.
// usage: node porttest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.entrepot))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/port.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `port-${name}-${sfx}.png`) }); };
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

  // entrepot
  await mount('entrepot', {});
  expect('entrepot start: eight goods, Set sail waits', (await count('.pc-good')) === 8 && (await off('.hs-ctl button')) === true, '');
  await fits('entrepot start'); await shot('entrepot-start');
  await click('[data-g="silk"]');
  expect('entrepot one: still waits', (await off('.hs-ctl button')) === true && /One more/.test(await text('.pc-note')), await text('.pc-note'));
  await click('[data-g="tin"]'); await click('.hs-ctl button');
  expect('entrepot refused: what it brought does not go home', /has just brought raw silk from China/.test(await text('.pc-note')) && (await count('.pc-good.no')) === 1 && !(await call('ready')), await text('.pc-note'));
  await fits('entrepot refused'); await shot('entrepot-refused');
  await click('[data-g="silk"]'); await click('[data-g="trepang"]');
  expect('entrepot loaded', /Loaded: tin and trepang/.test(await text('.pc-note')), await text('.pc-note'));
  await click('.hs-ctl button');
  expect('entrepot sails: a note and the log', /trepang above all/.test(await text('.pc-note')) && (await count('.pc-log li')) === 1 && !(await visible('.pc-goods')), await text('.pc-note'));
  await fits('entrepot sails');
  await click('.hs-ctl button');
  expect('entrepot second ship', /Bugis perahu/.test(await text('.pc-task')), await text('.pc-task'));
  await click('[data-g="trepang"]'); await click('[data-g="nests"]'); await click('.hs-ctl button');
  expect('entrepot second refused twice over', (await count('.pc-good.no')) === 2, '');
  await click('[data-g="silk"]'); await click('[data-g="cotton"]'); await click('.hs-ctl button'); await click('.hs-ctl button');
  await click('[data-g="pepper"]'); await click('[data-g="tin"]'); await click('.hs-ctl button');
  expect('entrepot ready once all have sailed', (await call('ready')) === true && (await changed()) > 0, '');
  await click('.hs-ctl button');
  c = await call('check');
  expect('entrepot done: three ships in the log', c && c.ok && (await count('.pc-log li')) === 3 && !(await visible('.pc-goods')), JSON.stringify(c));
  await fits('entrepot done'); await shot('entrepot-done');
  await mount('entrepot', {}); await call('reveal');
  expect('entrepot reveal fills all three', (await call('ready')) === true && (await count('.pc-log li')) === 3, '');

  // chain
  await mount('chain', { mode: 'explore' });
  for (const [y, want, n] of [['1819', /to Bencoolen, then to Calcutta, then to London/, 4], ['1826', /to Penang, then to Calcutta, then to London/, 4], ['1832', /goes to Calcutta, then to London/, 3], ['1858', /goes to Calcutta, then to London/, 3], ['1867', /goes to London\.$/, 2]]) {
    await click(`[data-y="${y}"]`);
    expect(`chain ${y}`, want.test(await aria('svg')) && (await count('.pc-steps li')) === n && (await p.$eval(`#mt-host [data-y="${y}"]`, (e) => e.getAttribute('aria-pressed'))) === 'true', await aria('svg'));
    await fits(`chain ${y}`); await shot(`chain-${y}`);
  }
  expect('chain years on one row', await p.$$eval('#mt-host [data-y]', (bs) => new Set(bs.map((b) => Math.round(b.getBoundingClientRect().top))).size === 1), 'the years wrap');
  await mount('chain', { mode: 'find', era: 1819, answer: 1867, wrong: { 1832: 'Calcutta is in India.' } });
  expect('chain find: waits for a choice', (await call('ready')) === false, '');
  await click('[data-y="1832"]'); c = await call('check');
  expect('chain find: a wrong year gets its reason', c && !c.ok && /Calcutta is in India/.test(c.msg), JSON.stringify(c));
  await click('[data-y="1826"]'); c = await call('check');
  expect('chain find: a wrong year with no message names its path', c && !c.ok && /Penang, then Calcutta/.test(c.msg), JSON.stringify(c));
  await click('[data-y="1867"]'); c = await call('check');
  expect('chain find: right, then locked', c && c.ok, JSON.stringify(c));
  await click('[data-y="1819"]');
  expect('chain find: stays on the answer', /in 1867/.test(await aria('svg')), await aria('svg'));
  await mount('chain', { static: true, era: 1867 });
  expect('chain still: no buttons', (await count('button')) === 0, '');

  // arrivals
  await mount('arrivals', { mode: 'tour' });
  expect('arrivals start: six places, none open', (await count('.hs-pick button')) === 6 && !(await call('ready')) && /Where did they come from/.test(await text('.pc-place')), '');
  await fits('arrivals start'); await shot('arrivals-start');
  await p.click('#mt-host svg [data-k="bugis"] .pt');
  expect('arrivals: a place on the map', /home of the Bugis/.test(await text('.pc-place')) && /1 of 6/.test(await text('.hs-cap')), await text('.pc-place'));
  for (const k of ['china', 'india', 'java', 'melaka', 'west']) { await click(`.hs-pick [data-k="${k}"]`); await fits(`arrivals ${k}`); if (k === 'china' || k === 'java') await shot(`arrivals-${k}`); }
  c = await call('check');
  expect('arrivals: ready once all six are open', (await call('ready')) === true && c.ok, '');
  await mount('arrivals', { mode: 'find', answer: 'melaka', wrong: { china: 'Look closer.' } });
  await click('.hs-pick [data-k="china"]'); c = await call('check');
  expect('arrivals find: wrong with its message', c && !c.ok && c.msg === 'Look closer.', JSON.stringify(c));
  await click('.hs-pick [data-k="java"]'); c = await call('check');
  expect('arrivals find: wrong names who came', c && !c.ok && /Javanese/.test(c.msg), JSON.stringify(c));
  await click('.hs-pick [data-k="melaka"]'); c = await call('check');
  expect('arrivals find: right', c && c.ok, JSON.stringify(c));
  await mount('arrivals', { static: true, on: 'india' });
  expect('arrivals still: no buttons, one place read', (await count('button')) === 0 && /Tamil/.test(await text('.pc-place')), '');
  await fits('arrivals still');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
