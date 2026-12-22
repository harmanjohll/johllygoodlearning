// The widgets of clearing.js, with real clicks and keys: the three kinds of air, the three chains of effects (right, each
// kind of wrong answer with its question, mended, by keyboard), the biosphere reserve and its zones, the plot of 13 trees
// under three logging rules (every tree marked wrongly on its own, too few, right), and the forest plan (all 16 plans at
// every year against a model worked out year by year here, and which of them meet the goals).
// Each widget is mounted on its own over the page.
// usage: node clearingtest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.forestplan))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/clearing.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `clearing-${name}-${sfx}.png`) }); };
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
  // three kinds of air
  await mount('airs', { at: 'none', goal: { all: true } });
  expect('air start: one seen, not ready', !(await call('ready')) && /−18 °C/.test(await note()), await note()); await fits('air none'); await shot('air-none');
  await click('[data-a="usual"]'); expect('air: two seen, not ready', !(await call('ready')) && /15 °C/.test(await note()), ''); await fits('air usual'); await shot('air-usual');
  await click('[data-a="extra"]'); expect('air: all three make it ready', (await call('ready')) === true && (await call('check')).ok && /higher/.test(await text('svg')), ''); await fits('air extra'); await shot('air-extra');
  expect('air: arrows out are 5, 3, 1', (await p.evaluate(() => Studio.clearing.AIRS.map((a) => a.out).join())) === '5,3,1', '');
  await p.focus('#mt-host [data-a="none"]'); await p.keyboard.press('Enter'); expect('air: the keyboard picks one', /−18/.test(await note()) && (await p.evaluate(() => document.activeElement.dataset.a)) === 'none', '');
  await p.evaluate(() => window.__w.lock(true)); expect('air: locked', (await off('[data-a="usual"]')) === true, '');
  await mount('airs', { at: 'none', goal: { all: true } }); await call('reveal'); expect('air: show me', (await call('ready')) === true, '');

  // three chains
  const B = ['soil0', 'air0', 'life0', 'soil1', 'air1', 'life1'];
  await mount('effects', { goal: { all: true } });
  expect('chains start: six empty boxes', (await count('button.clr-box')) === 6 && (await count('button.clr-box.has')) === 0 && !(await call('ready')), ''); await fits('chains start'); await shot('chains-0');
  for (const id of B) await click(`.gv-chips [data-l="${id}"]`);
  expect('chains: six in order are right', (await call('ready')) === true && (await call('check')).ok, ''); await fits('chains done'); await shot('chains-done');
  await mount('effects', { goal: { all: true } });
  for (const id of ['soil1', 'air0', 'life0', 'soil0', 'air1', 'life1']) await click(`.gv-chips [data-l="${id}"]`);
  c = await call('check'); expect('chains: right chain, wrong order', !c.ok && /^Box 1: that belongs in this chain, but does something/.test(c.msg), c.msg); await fits('chains order wrong');
  await call('retry'); expect('chains retry: four right ones stay', (await count('button.clr-box.has')) === 4 && !(await call('ready')), String(await count('button.clr-box.has')));
  await click('[data-b="soil0"]'); await click('.gv-chips [data-l="soil0"]'); await click('.gv-chips [data-l="soil1"]'); expect('chains: mended', (await call('check')).ok, '');
  await mount('effects', { goal: { all: true } });
  for (const id of ['air0', 'soil0', 'life0', 'soil1', 'air1', 'life1']) await click(`.gv-chips [data-l="${id}"]`);
  c = await call('check'); expect('chains: wrong chain, asks about cause', !c.ok && /Nothing covers or holds the soil/.test(c.msg) && /The air holds more carbon dioxide/.test(c.msg), c.msg); await shot('chains-wrong');
  await p.focus('#mt-host [data-b="life1"]'); await p.keyboard.press('Enter'); expect('chains: the keyboard picks a box', /^Box 6\./.test(await note()), await note());
  await call('reveal'); expect('chains: show me', (await call('ready')) === true && (await call('check')).ok, '');
  await mount('effects', {}, { figure: true }); expect('chains figure: filled, no chips', (await count('.gv-chips')) === 0 && /Fewer seeds/.test(await text('.clr-flow')), ''); await fits('chains figure');

  // a biosphere reserve
  const RIGHT = ['c', 'b', 't', 'b', 't', 'c'];
  await mount('bizone', { goal: { all: true } });
  expect('zones start', !(await call('ready')) && /^Number 1:/.test(await text('.rf-ask')), ''); await fits('zones start'); await shot('zones-0');
  const tapZone = async (z) => { const at = await p.evaluate((z) => { // a point inside the zone that nothing else covers
    const g = document.querySelector(`#mt-host [data-z="${z}"]`), r = g.getBoundingClientRect();
    for (let y = r.top + 6; y < r.bottom; y += 7) for (let x = r.left + 6; x < r.right; x += 7) { const t = document.elementFromPoint(x, y); if (t && t.closest('[data-z]') === g && [[-5, 0], [5, 0], [0, -5], [0, 5]].every(([a, b]) => { const q = document.elementFromPoint(x + a, y + b); return q && q.closest('[data-z]') === g; })) return [x, y]; }
    return null; }, z); if (!at) { issues.push(`zones: nowhere to tap ${z}`); return; } await p.mouse.click(at[0], at[1]); };
  for (const z of RIGHT) await tapZone(z);
  expect('zones: six placed right', (await call('ready')) === true && (await call('check')).ok, ''); await fits('zones done'); await shot('zones-done');
  for (let i = 0; i < 6; i++) for (const z of ['c', 'b', 't'].filter((q) => q !== RIGHT[i])) {
    await mount('bizone', { goal: { all: true } });
    for (let k = 0; k < 6; k++) await p.focus(`#mt-host [data-z="${k === i ? z : RIGHT[k]}"]`).then(() => p.keyboard.press('Enter'));
    c = await call('check'); expect(`zones: ${i + 1} in ${z} is asked about`, !c.ok && c.msg.startsWith(`Number ${i + 1}, `) && c.msg.endsWith('?'), c.msg);
  }
  await fits('zones wrong'); await shot('zones-wrong'); await call('retry'); expect('zones retry: five stay', !(await call('ready')) && (await count('.clr-chip')) === 5, String(await count('.clr-chip')));
  for (const z of ['c', 'b', 't']) { // all six in one zone still fit
    await mount('bizone', { goal: { all: true } }); for (let k = 0; k < 6; k++) await tapZone(z); expect(`zones: six in ${z}`, (await count('.clr-chip')) === 6, ''); await fits(`zones all ${z}`);
  }
  await call('reveal'); expect('zones: show me', (await call('check')).ok, '');

  // controlled logging
  const TREES = await p.evaluate(() => Studio.clearing.TREES.map((q) => ({ d: q.d, nest: !!q.nest, ok: Studio.clearing.mayFell(q) })));
  await mount('felling', { goal: { all: true } });
  expect('trees: 13, three may go', TREES.length === 13 && TREES.filter((q) => q.ok).map((q) => q.d).join() === '72,66,88', JSON.stringify(TREES.filter((q) => q.ok))); await fits('trees start'); await shot('trees-0');
  for (let i = 0; i < 13; i++) {
    const hit = await p.$eval(`#mt-host [data-t="${i}"] .clr-crown`, (e) => { const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2).closest('[data-t]'); return t && t.dataset.t; });
    expect(`trees: a tap on ${TREES[i].d} hits it`, hit === String(i), String(hit));
    await click(`[data-t="${i}"] .clr-crown`); expect(`trees: ${TREES[i].d} is marked`, (await p.getAttribute(`#mt-host [data-t="${i}"]`, 'aria-pressed')) === 'true', '');
    c = await call('check');
    const q = TREES[i], want = q.ok ? /2 more trees pass all three rules/ : q.d < 60 ? /wide enough for rule 1/ : q.nest ? /rule 3/ : /Where does it stand/;
    expect(`trees: only ${q.d}, the right question`, !c.ok && want.test(c.msg), c.msg);
    await click(`[data-t="${i}"] .clr-crown`);
  }
  expect('trees: marks come off', !(await call('ready')), '');
  for (const i of [0, 4]) await click(`[data-t="${i}"] .clr-crown`); c = await call('check'); expect('trees: one short', !c.ok && /One more tree passes/.test(c.msg), c.msg);
  await p.focus('#mt-host [data-t="10"]'); await p.keyboard.press(' '); expect('trees: right, by keyboard', (await call('check')).ok && /3 of the 13 trees go/.test(await note()), await note()); await fits('trees done'); await shot('trees-done');
  await mount('felling', { goal: { all: true } }); await call('reveal'); expect('trees: show me', (await call('check')).ok, '');

  // the forest plan: a second model, one year at a time
  const IDS = ['park', 'log', 'plant', 'teach'], COST = { park: 2, log: 1, plant: 2, teach: 1 };
  const model = (on, Y) => {
    let open = on.includes('park') ? 30 : 60, kept = 60 - open, care = 0, young = 0;
    for (let y = 1; y <= Y; y++) { const cut = Math.min(open, (on.includes('log') ? 0.5 : 2) * (on.includes('teach') && y > 10 ? 0.5 : 1)); open -= cut; if (on.includes('log')) care += 1; if (on.includes('plant') && y <= 10) young += 2; }
    const cleared = Math.round((on.includes('park') ? 30 : 60) - open), left = (on.includes('park') ? 30 : 60) - cleared; care = Math.min(care, left);
    return { old: kept + left - care, care, young, wood: on.includes('log') || left > 0 };
  };
  const win = [];
  for (let m = 0; m < 16; m++) {
    const on = IDS.filter((q, i) => m & (1 << i)), tag = on.join('+') || 'nothing';
    for (const Y of [0, 5, 15, 30]) {
      const a = await p.evaluate(([on, Y]) => Studio.clearing.planAt(new Set(on), Y), [on, Y]), b2 = model(on, Y);
      if (a.old !== b2.old || a.care !== b2.care || a.young !== b2.young || a.wood !== b2.wood || a.old + a.care + a.young + a.bare !== 80) issues.push(`plan ${tag} year ${Y}: ${JSON.stringify(a)} against ${JSON.stringify(b2)}`);
    }
    await mount('forestplan', { goal: { all: true } });
    for (const id of on) await click(`[data-s="${id}"]`);
    if (on.length) { expect(`plan ${tag}: not ready before both years`, !(await call('ready')), ''); await click('[data-y="5"]'); await fits(`plan ${tag} 5`); await click('[data-y="30"]'); await fits(`plan ${tag} 30`); expect(`plan ${tag}: ready`, (await call('ready')) === true, ''); }
    const z = model(on, 30), cost = on.reduce((t, q) => t + COST[q], 0), right = z.old + z.care + z.young >= 65 && z.old >= 25 && z.wood && cost <= 5;
    c = await call('check'); expect(`plan ${tag}: judged as the model says`, c.ok === right && (c.ok || /\?$/.test(c.msg)), JSON.stringify([c, z, cost])); if (c.ok) win.push(tag);
    if (['nothing', 'teach', 'park+log+plant'].includes(tag)) await shot(`plan-${tag.replace(/\+/g, '_')}`);
  }
  expect('plan: one plan meets every goal', win.join(' | ') === 'park+log+plant', win.join(' | '));
  await mount('forestplan', { goal: { all: true } }); await call('reveal'); expect('plan: show me', (await call('check')).ok && (await call('ready')) === true, '');
  await mount('forestplan', { pick: ['teach'], year: 30 }, { free: true }); expect('plan free: no goals, no marks', (await count('.clr-goals .m')) === 0 && (await count('.clr-goals li.plain')) === 3, ''); await fits('plan free');
  await click('[data-y="0"]'); expect('plan free: now', /now/.test(await text('.clr-goals')), await text('.clr-goals'));

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
