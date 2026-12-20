// The Geography widgets of geog.js, with real clicks and keys.
// land, look: a real tap on every store's mark is read as that store (so the tap areas and the marks agree), and a tap on a
//   number reads its process; no two number badges overlap; every key row is 44 px.
// land, find: a wrong tap names what was tapped and finds nothing; the right taps, in order, find every store; the
//   magnified pores count as groundwater; Enter on a store's mark works too.
// land, name: names chosen for each number, two of them wrong; Check names the wrong arrows; retry clears only those;
//   the right names pass; the chips and rows are 44 px.
// budget, month: Check names the fall or rise, the stepper balances it; year: marks checked, a wrong one red and cleared by
//   retry, Enter keeps focus, reveal marks the answer; storm: each ground in each rain, the flood goal and its reveal.
// stores: zoom in twice and out, every label inside the drawing and none on another, a tap on a part reads it, and a goal
//   of zoom level 2 holds Check until it is reached.
// riverlife: in each level a tap on every part's mark reads that part, and a tap on open water reads the water; finds in
//   order, a wrong tap named; a level goal holds the finds until the river is set; Enter keeps focus; reveal; static hides
//   the chips.
// wateruse: a tap on each number and each picture reads its kind, no badges overlap; name with two wrong, Check marks them,
//   retry clears only those and starts on the first; reveal; a key row and Enter pick a use.
// wqtest: a tap on each site reads its oxygen, no badges overlap; a change of season keeps the old readings as outlines
//   and clears the tests; the goal counts down and Check holds; a season goal holds until switched; reveal; Enter keeps
//   focus; treatment chips only when treatable, and treated sewage lifts C.
// waterplan: the sums for every strategy, imports ending, next year counting only what is ready; a goal names the
//   shortfall and the budget; reveal finds a plan within budget, and with no imports uses both technologies; Enter keeps
//   focus; lock disables the rows.
// Everywhere: no error, no NaN in a drawing, nothing past its box, no hyphen or dash in visible text.
// usage: node geogtest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const mount = (name, cfg, figure) => p.evaluate(([name, cfg, figure]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-geography';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, { subject: 'geography', figure, changed() { window.__changed++; } });
    window.scrollTo(0, 0);
  }, [name, cfg, figure]);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const call = (fn, arg) => p.evaluate(([fn, arg]) => { const r = window.__w[fn](arg); return r === undefined ? null : r; }, [fn, arg]);
  const shot = async (n) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `geog-${n}-${sfx}.png`) }); };
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); expect(`${tag}: no dash in visible text`, !d.length, JSON.stringify(d)); };
  /** Anything past the box, NaN in the drawing, labels outside the drawing or on each other, buttons under 44 px. */
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > hb.right + 1 || q.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const outside = [], over = [];
      let nan = false;
      host.querySelectorAll('svg').forEach((svg) => {
        if (/NaN|undefined|Infinity/.test(svg.innerHTML)) nan = true;
        const sb = svg.getBoundingClientRect();
        const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, q: e.getBoundingClientRect() })).filter((l) => l.q.width);
        labs.filter((l) => l.q.right > sb.right + 1 || l.q.left < sb.left - 1 || l.q.top < sb.top - 1 || l.q.bottom > sb.bottom + 1).forEach((l) => outside.push(l.t));
        for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
          const a = labs[i].q, c = labs[j].q;
          if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) over.push(`${labs[i].t}/${labs[j].t}`);
        }
      });
      const small = [...host.querySelectorAll('button')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.width < 43.5 || q.height < 43.5); }).map((e) => `${e.textContent.trim()} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      return { wide, outside: outside.slice(0, 4), over: over.slice(0, 4), small, nan };
    });
    expect(`${tag}: nothing past its box`, !r.wide.length, JSON.stringify(r.wide));
    expect(`${tag}: no NaN in the drawing`, !r.nan);
    expect(`${tag}: every label inside the drawing`, !r.outside.length, JSON.stringify(r.outside));
    expect(`${tag}: no label on another`, !r.over.length, JSON.stringify(r.over));
    expect(`${tag}: buttons 44 px`, !r.small.length, JSON.stringify(r.small));
    await dash(tag);
  };
  /** The centre of an SVG element on screen. */
  const centre = (sel) => p.$eval(`#mt-host ${sel}`, (e) => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
  const geo = await p.evaluate(() => ({ stores: Object.keys(Studio.geo.STORE), names: Object.fromEntries(Object.entries(Studio.geo.STORE).map(([k, v]) => [k, v.name])), procs: Studio.geo.PORDER.slice(), pnames: Object.fromEntries(Object.entries(Studio.geo.PROC).map(([k, v]) => [k, v.name])) }));
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  /* ---------- land, look ---------- */
  await mount('land', { show: 'both' }, true);
  await fits('look');
  await shot('look');
  for (const id of geo.stores) {
    const sel = `[data-store="${id}"] circle`;
    if (!(await p.$(`#mt-host ${sel}`))) { issues.push(`look: no mark for ${id}`); continue; }
    const [x, y] = await centre(sel);
    await p.mouse.click(x, y);
    const r = await text('.fc-read');
    expect(`look: a tap on the ${id} mark reads ${id}`, r.toLowerCase().startsWith(geo.names[id].toLowerCase()), r);
  }
  const badges = await p.$$eval('#mt-host .gg-badge', (es) => es.map((e) => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width / 2]; }));
  let close = [];
  for (let i = 0; i < badges.length; i++) for (let j = i + 1; j < badges.length; j++) { const d = Math.hypot(badges[i][0] - badges[j][0], badges[i][1] - badges[j][1]); if (d < badges[i][2] * 2 + 4) close.push(`${i + 1}/${j + 1} ${Math.round(d)}`); }
  expect('look: eight badges, none overlapping', badges.length === 8 && !close.length, `${badges.length} ${JSON.stringify(close)}`);
  for (const pr of geo.procs) {
    await p.click(`#mt-host [data-proc="${pr}"] .gg-badge`, { force: true });
    const r = await text('.fc-read');
    expect(`look: number for ${pr} reads it`, r.startsWith(cap(geo.pnames[pr])), r);
  }
  const rows = await p.$$eval('#mt-host .gg-row', (es) => es.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect('look: key rows 44 px', rows.length === 8 && rows.every((h) => h >= 44), JSON.stringify(rows));
  await p.click('#mt-host [data-row="percolation"]');
  expect('look: a key row reads its process', (await text('.fc-read')).startsWith('Percolation'), await text('.fc-read'));

  /* ---------- land, find ---------- */
  const finds = ['ocean', 'glacier', 'lake', 'river', 'soil', 'groundwater'];
  await mount('land', { goal: { finds } });
  expect('find: asks for the first store', (await text('.gg-ask')) === `Tap ${geo.names.ocean}.`, await text('.gg-ask'));
  let [x0, y0] = await centre('[data-store="lake"] circle');
  await p.mouse.click(x0, y0);
  expect('find: a wrong tap says what it was', (await text('.nw-note')).startsWith(`That is ${geo.names.lake}`), await text('.nw-note'));
  expect('find: a wrong tap finds nothing', (await text('.fc-read')).includes('0 of 6'), await text('.fc-read'));
  for (const id of finds) {
    const target = id === 'groundwater' ? 'pore' : id;
    const [x, y] = await centre(`[data-store="${target}"] circle`);
    await p.mouse.click(x, y);
  }
  expect('find: every store found', (await text('.fc-read')).includes('6 of 6') && (await text('.gg-ask')) === 'All found.', await text('.fc-read'));
  expect('find: the pores count as groundwater', (await text('.fc-read')).includes(geo.names.groundwater), await text('.fc-read'));
  expect('find: ready and right', (await p.evaluate(() => window.__w.ready())) && (await call('check')).ok);
  await fits('find');
  await shot('find');
  await mount('land', { goal: { finds: ['source', 'mouth'] } });
  await p.focus('#mt-host [data-store="source"]'); await p.keyboard.press('Enter');
  await p.focus('#mt-host [data-store="mouth"]'); await p.keyboard.press('Enter');
  expect('find: Enter on a mark finds it', (await text('.fc-read')).includes('2 of 2'), await text('.fc-read'));

  /* ---------- land, name ---------- */
  await mount('land', { goal: { name: geo.procs, hints: { condensation: 'Which number is on the cloud?' } } });
  await fits('name');
  expect('name: not ready before all are named', !(await p.evaluate(() => window.__w.ready())));
  // Name them all in order, with condensation and percolation given each other's names.
  const swap = { condensation: 'percolation', percolation: 'condensation' };
  for (const pr of geo.procs) {
    await p.click(`#mt-host [data-row="${pr}"]`);
    await p.click(`#mt-host .fc-chip[data-name="${swap[pr] || pr}"]`);
  }
  const named = await text('.fc-read');
  expect('name: eight named', named.includes('8 of 8'), named);
  const c1 = await call('check');
  expect('name: Check names the two wrong arrows', !c1.ok && /Arrows 2 and 7 are not right/.test(c1.msg) && /cloud/.test(c1.msg), c1.msg);
  expect('name: wrong rows marked', (await p.$$eval('#mt-host .gg-row.bad', (es) => es.map((e) => e.dataset.row))).join() === 'condensation,percolation');
  await shot('name-wrong');
  await call('retry');
  expect('name: retry clears only the wrong ones', (await text('.fc-read')).includes('6 of 8'), await text('.fc-read'));
  await p.click('#mt-host .fc-chip[data-name="condensation"]');
  await p.click('#mt-host .fc-chip[data-name="percolation"]');
  const c2 = await call('check');
  expect('name: right names pass', c2.ok, JSON.stringify(c2));
  const chips = await p.$$eval('#mt-host .fc-chip', (es) => es.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect('name: chips 44 px', chips.every((h) => h >= 44), JSON.stringify(chips));
  await fits('name, done');
  // Four only: the other badges are not drawn.
  await mount('land', { goal: { name: ['evaporation', 'condensation', 'precipitation', 'runoff'] } });
  expect('name: four badges for four processes', (await p.$$eval('#mt-host .gg-badge', (es) => es.length)) === 4);
  await call('reveal');
  expect('name: reveal names them all', (await call('check')).ok);

  /* ---------- stores ---------- */
  await mount('stores', { goal: { level: 2 } });
  for (let lv = 0; lv < 3; lv++) {
    await fits(`stores ${lv}`);
    await shot(`stores-${lv}`);
    const part = await p.$eval('#mt-host [data-part]', (e) => e.dataset.part);
    await p.click(`#mt-host [data-part="${part}"] rect`, { force: true });
    const r = await text('.fc-read');
    expect(`stores ${lv}: a tap reads the part`, r.length > 8 && !/Tap a part/.test(r), r);
    if (lv < 2) {
      expect(`stores ${lv}: Check waits for the zoom`, !(await call('check')).ok);
      await p.click('#mt-host [data-z="1"]');
    }
  }
  expect('stores: zoomed to the end', (await call('check')).ok && (await p.$eval('#mt-host [data-z="1"]', (e) => e.disabled)));
  await p.click('#mt-host [data-z="-1"]');
  expect('stores: zoom out', (await text('.gg-lv')).startsWith('The 2.5 litres'), await text('.gg-lv'));


  /* ---------- budget, month ---------- */
  await mount('budget', { mode: 'month', rain: 60, et: 50, river: 70, goal: { net: 0 } });
  await fits('budget month');
  expect('budget month: starts in deficit', (await text('.fc-read')).includes('−60 mm'), await text('.fc-read'));
  const b1 = await call('check');
  expect('budget month: Check names the fall', !b1.ok && /falls by 60 mm/.test(b1.msg) && /50 \+ 70/.test(b1.msg), b1.msg);
  for (let i = 0; i < 6; i++) await p.click('#mt-host [aria-label="More rain"]');
  expect('budget month: rain 120 balances', /storage\s*0 mm/.test(await text('.fc-read')), await text('.fc-read'));
  expect('budget month: balanced passes', (await call('check')).ok);
  await p.click('#mt-host [aria-label="More rain"]');
  const b2 = await call('check');
  expect('budget month: a surplus is named as a rise', !b2.ok && /still rises by 10 mm/.test(b2.msg), b2.msg);
  expect('budget month: the note says surplus', /surplus/.test(await text('.nw-note')), await text('.nw-note'));
  await call('reveal');
  expect('budget month: reveal balances it', (await call('check')).ok);
  for (const r of [0, 300]) { await mount('budget', { mode: 'month', rain: r }, true); await fits(`budget month, rain ${r}`); }
  await shot('budget-month');

  /* ---------- budget, year ---------- */
  const tapM = (i) => p.click(`#mt-host [data-m="${i}"] rect`, { force: true });
  await mount('budget', { mode: 'year', year: 'usual' }, true);
  await fits('budget year, look');
  await shot('budget-year');
  await tapM(8);
  expect('budget year: a tap reads September', /September/.test(await text('.fc-read')) && /−40 mm, a deficit/.test(await text('.fc-read')) && /115 mm/.test(await text('.fc-read')), await text('.fc-read'));
  await mount('budget', { mode: 'year', year: 'usual', goal: { pick: 'deficit' } });
  expect('budget year: not ready before a mark', !(await p.evaluate(() => window.__w.ready())));
  for (const i of [2, 3, 4, 5, 6, 7]) await tapM(i);
  const y1 = await call('check');
  expect('budget year: one extra and one missing', !y1.ok && /1 month you marked does not belong, and 1 month is missing/.test(y1.msg), y1.msg);
  expect('budget year: the wrong mark is red', (await p.$$eval('#mt-host .gg-mk.bad', (es) => es.length)) === 1);
  await shot('budget-pick-wrong');
  await call('retry');
  await tapM(8);
  expect('budget year: April to September pass', (await call('check')).ok);
  await fits('budget year, picked');
  // Keys: Enter marks a month and keeps the focus there.
  await mount('budget', { mode: 'year', year: 'dry', goal: { pick: 'low' } });
  for (const i of [7, 8, 9, 10]) { await p.focus(`#mt-host [data-m="${i}"]`); await p.keyboard.press('Enter'); }
  expect('budget year: Enter keeps focus', await p.evaluate(() => document.activeElement && document.activeElement.dataset.m === '10'));
  expect('budget year, dry: August to November run low', (await call('check')).ok);
  await mount('budget', { mode: 'year', year: 'dry', goal: { pick: 'low' } });
  await call('reveal');
  expect('budget year: reveal marks the answer', (await call('check')).ok);
  await fits('budget year, dry');
  await shot('budget-dry');

  await mount('budget', { mode: 'year', year: 'usual', choose: true }, true);
  await tapM(9);
  await p.click('#mt-host [data-year="dry"]');
  expect('budget year: the chips switch to the dry year', /October/.test(await text('.fc-read')) && /5 mm/.test(await text('.fc-read')) && (await p.$eval('#mt-host [data-year="dry"]', (e) => e.getAttribute('aria-pressed'))) === 'true', await text('.fc-read'));
  await fits('budget year, chips');

  /* ---------- storm ---------- */
  await mount('storm', { goal: { rain: 'heavy', flood: true } });
  const s1 = await call('check');
  expect('storm: farmland in heavy rain holds', !s1.ok && /within its banks/.test(s1.msg), s1.msg);
  await p.click('#mt-host [data-ground="concrete"]');
  expect('storm: concrete in heavy rain floods', (await call('check')).ok && /over its banks/.test(await text('.fc-read')), await text('.fc-read'));
  await mount('storm', { goal: { rain: 'vheavy', flood: false } });
  expect('storm: farmland in very heavy rain floods', !(await call('check')).ok);
  await p.click('#mt-host [data-ground="forest"]');
  expect('storm: forest in very heavy rain holds', (await call('check')).ok, await text('.fc-read'));
  await mount('storm', { goal: { rain: 'vheavy', flood: false }, ground: 'concrete' });
  await call('reveal');
  expect('storm: reveal finds the forest', (await call('check')).ok);
  await mount('storm', {}, true);
  for (const r of ['light', 'heavy', 'vheavy']) for (const g of ['forest', 'farm', 'concrete']) {
    await p.click(`#mt-host [data-rain="${r}"]`); await p.click(`#mt-host [data-ground="${g}"]`);
    await fits(`storm ${r} ${g}`);
    if (r === 'vheavy' && g !== 'farm') await shot(`storm-${g}`);
  }

  /* ---------- riverlife ---------- */
  const rl = await p.evaluate(() => {
    // The part names, read back from the widget's own marks.
    const host = document.createElement('div'); document.body.appendChild(host);
    const w = Studio.widgets.riverlife(host, {}, { subject: 'geography', figure: true, changed() {} });
    const parts = [...host.querySelectorAll('[data-part]')].map((g) => [g.dataset.part, g.getAttribute('aria-label')]);
    w.destroy(); host.remove();
    return Object.fromEntries(parts);
  });
  const svgAt = (x, y) => p.evaluate(([x, y]) => { const svg = document.querySelector('#mt-host svg'); const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; const q = pt.matrixTransform(svg.getScreenCTM()); return [q.x, q.y]; }, [x, y]);
  for (const lv of ['low', 'usual', 'flood']) {
    await mount('riverlife', {}, true);
    await p.click(`#mt-host [data-level="${lv}"]`);
    expect(`riverlife ${lv}: the chip is pressed`, (await p.$eval(`#mt-host [data-level="${lv}"]`, (e) => e.getAttribute('aria-pressed'))) === 'true');
    for (const [id, name] of Object.entries(rl)) {
      const [x, y] = await centre(`[data-part="${id}"] circle`);
      await p.mouse.click(x, y);
      const r = await text('.fc-read');
      expect(`riverlife ${lv}: a tap on the ${id} mark reads ${id}`, r.includes(name), r);
    }
    await fits(`riverlife ${lv}`);
    await shot(`riverlife-${lv}`);
  }
  // A tap on open water, away from every mark, is read as the water.
  await mount('riverlife', {}, true);
  const [wx, wy] = await svgAt(222, 146);
  await p.mouse.click(wx, wy);
  expect('riverlife: a tap on open water reads the water', (await text('.fc-read')).includes(rl.water), await text('.fc-read'));
  // finds in order: a wrong tap names what it was; the right taps finish it.
  await mount('riverlife', { goal: { finds: [{ id: 'plants', ask: 'Tap the producers.', hint: 'Which are green?' }, { id: 'bird', ask: 'Tap the predator.' }] } });
  expect('riverlife find: asks for the first', (await text('.gg-ask')) === 'Tap the producers.', await text('.gg-ask'));
  let [bx0, by0] = await centre('[data-part="bird"] circle');
  await p.mouse.click(bx0, by0);
  expect('riverlife find: a wrong tap says what it was', /^That is a kingfisher\. Which are green\?/.test(await text('.nw-note')), await text('.nw-note'));
  expect('riverlife find: a wrong tap finds nothing', !(await p.evaluate(() => window.__w.ready())) && (await text('.gg-ask')) === 'Tap the producers.');
  for (const id of ['plants', 'bird']) { const [x, y] = await centre(`[data-part="${id}"] circle`); await p.mouse.click(x, y); }
  expect('riverlife find: all found', (await text('.gg-ask')) === 'All found.' && (await p.evaluate(() => window.__w.ready())) && (await call('check')).ok, await text('.gg-ask'));
  await fits('riverlife find');
  // A level goal: taps do not count until the river is set.
  await mount('riverlife', { goal: { level: 'low', finds: [{ id: 'fish', ask: 'Now tap the fish.' }] } });
  expect('riverlife level: asks for the level first', (await text('.gg-ask')) === 'Set the river: low water.', await text('.gg-ask'));
  const c0 = await call('check');
  expect('riverlife level: Check names the level', !c0.ok && /low water/.test(c0.msg), c0.msg);
  let [fx, fy] = await centre('[data-part="fish"] circle');
  await p.mouse.click(fx, fy);
  expect('riverlife level: a tap before the level finds nothing', !(await p.evaluate(() => window.__w.ready())));
  await p.click('#mt-host [data-level="low"]');
  expect('riverlife level: then asks for the find', (await text('.gg-ask')) === 'Now tap the fish.', await text('.gg-ask'));
  [fx, fy] = await centre('[data-part="fish"] circle');
  await p.mouse.click(fx, fy);
  expect('riverlife level: the fish in the pool found', (await call('check')).ok && /pool/.test(await text('.nw-note')), await text('.nw-note'));
  // Enter on a mark taps it and keeps the focus there.
  await mount('riverlife', { goal: { finds: [{ id: 'plants', ask: 'Tap the producers.' }, { id: 'larvae', ask: 'Tap the larvae.' }] } });
  await p.focus('#mt-host [data-part="plants"]'); await p.keyboard.press('Enter');
  expect('riverlife: Enter finds and keeps focus', (await text('.gg-ask')) === 'Tap the larvae.' && (await p.evaluate(() => document.activeElement && document.activeElement.dataset.part)) === 'plants', await text('.gg-ask'));
  // Reveal sets the level and finds the rest.
  await mount('riverlife', { goal: { level: 'flood', finds: [{ id: 'plain', ask: 'Tap the floodplain.' }] } });
  await call('reveal');
  expect('riverlife: reveal sets the flood and finds the plain', (await call('check')).ok && (await p.$eval('#mt-host [data-level="flood"]', (e) => e.getAttribute('aria-pressed'))) === 'true');
  await mount('riverlife', { static: true }, true);
  expect('riverlife static: no chips', !(await p.$eval('#mt-host .fc-chips', (e) => e.offsetHeight)));

  /* ---------- wateruse ---------- */
  const wu = await p.evaluate(() => {
    const host = document.createElement('div'); document.body.appendChild(host);
    const w = Studio.widgets.wateruse(host, {}, { subject: 'geography', figure: true, changed() {} });
    const ids = [...host.querySelectorAll('[data-use]')].map((g) => g.dataset.use);
    w.destroy(); host.remove();
    return ids;
  });
  const KIND = { home: 'domestic', fab: 'industrial', dam: 'industrial', kayak: 'recreational', angler: 'recreational', rice: 'agricultural', cattle: 'agricultural' };
  expect('wateruse: seven uses', wu.length === 7 && wu.every((id) => KIND[id]), JSON.stringify(wu));
  await mount('wateruse', {}, true);
  await fits('wateruse look');
  await shot('wateruse-look');
  for (const id of wu) {
    for (const which of ['.gg-badge', '.gg-hit']) {
      const [x, y] = await centre(`[data-use="${id}"] ${which}`);
      await p.mouse.click(x, y);
      const r = await text('.fc-read');
      expect(`wateruse look: a tap on ${id} ${which === '.gg-badge' ? 'number' : 'picture'} reads its kind`, r.toLowerCase().includes(KIND[id]), r);
    }
  }
  const ub = await p.$$eval('#mt-host .gg-badge', (es) => es.map((e) => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width / 2]; }));
  close = [];
  for (let i = 0; i < ub.length; i++) for (let j = i + 1; j < ub.length; j++) { const d = Math.hypot(ub[i][0] - ub[j][0], ub[i][1] - ub[j][1]); if (d < ub[i][2] * 2 + 4) close.push(`${i + 1}/${j + 1}`); }
  expect('wateruse: no badges overlapping', !close.length, JSON.stringify(close));
  // Name: two wrong, Check rings them, retry clears only those.
  await mount('wateruse', { goal: { name: true } });
  expect('wateruse name: starts on the first use', (await text('.fc-read')).includes('1. Homes'), await text('.fc-read'));
  const wrongPick = { fab: 'domestic', cattle: 'recreational' };
  for (const id of wu) {
    expect(`wateruse name: moves on to ${id}`, (await p.$eval(`#mt-host [data-row="${id}"]`, (e) => e.getAttribute('aria-pressed'))) === 'true');
    if (id === 'kayak') expect('wateruse name: not ready before all are named', !(await p.evaluate(() => window.__w.ready())));
    await p.click(`#mt-host [data-kind="${wrongPick[id] || KIND[id]}"]`);
  }
  await fits('wateruse name');
  await shot('wateruse-name');
  expect('wateruse name: ready', await p.evaluate(() => window.__w.ready()));
  const u1 = await call('check');
  expect('wateruse name: Check finds two wrong', !u1.ok && /^2 are not right yet/.test(u1.msg), u1.msg);
  const bad = await p.$$eval('#mt-host .gg-row.bad', (es) => es.map((e) => e.dataset.row));
  expect('wateruse name: the wrong rows are marked', bad.length === 2 && bad.includes('fab') && bad.includes('cattle'), JSON.stringify(bad));
  await shot('wateruse-wrong');
  await call('retry');
  expect('wateruse name: retry clears only the wrong ones', !(await p.evaluate(() => window.__w.ready())) && (await p.$$eval('#mt-host .gg-row .t.no', (es) => es.length)) === 2, String(await p.$$eval('#mt-host .gg-row .t.no', (es) => es.length)));
  expect('wateruse name: retry starts on the first wrong one', (await text('.fc-read')).includes('A chip factory'), await text('.fc-read'));
  await p.click('#mt-host [data-kind="industrial"]');
  await p.click('#mt-host [data-kind="agricultural"]');
  expect('wateruse name: right after retry', (await call('check')).ok);
  await mount('wateruse', { goal: { name: true } });
  await call('reveal');
  expect('wateruse name: reveal names them all', (await call('check')).ok);
  // A row of the key, and Enter on a number, pick that use.
  await mount('wateruse', { goal: { name: true } });
  await p.click('#mt-host [data-row="rice"]');
  expect('wateruse name: a key row picks its use', (await text('.fc-read')).includes('Rice fields'), await text('.fc-read'));
  await p.focus('#mt-host [data-use="dam"]'); await p.keyboard.press('Enter');
  expect('wateruse name: Enter on a number picks it and keeps focus', (await text('.fc-read')).includes('turbines') && (await p.evaluate(() => document.activeElement && document.activeElement.dataset.use)) === 'dam', await text('.fc-read'));

  /* ---------- wqtest ---------- */
  const DO = { wet0: { A: 8.1, B: 7.2, C: 2.6, D: 3.4, E: 5.6, F: 6.3 }, dry0: { A: 7.6, B: 6.4, C: 1.4, D: 2.1, E: 4.3, F: 5.2 }, wet1: { A: 8.1, B: 7.2, C: 6.6, D: 6.8, E: 7.3, F: 7.0 } };
  const SITES = ['A', 'B', 'C', 'D', 'E', 'F'];
  const tapSite = async (id, which = '.gg-badge') => { const [x, y] = await centre(`[data-site="${id}"] ${which}`); await p.mouse.click(x, y); };
  await mount('wqtest', {}, true);
  await fits('wqtest blank');
  await shot('wqtest-blank');
  for (const id of SITES) {
    await tapSite(id, id === 'C' ? '.gg-hit' : '.gg-badge');
    const r = await text('.fc-read');
    expect(`wqtest: a tap on site ${id} reads it`, r.includes(`Site${id},`) || r.includes(`Site ${id},`), r);
    expect(`wqtest: site ${id} reads ${DO.wet0[id]} mg/L`, r.includes(`${DO.wet0[id].toFixed(1)} mg/L`), r);
  }
  const wb = await p.$$eval('#mt-host .gg-badge', (es) => es.map((e) => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width / 2]; }));
  close = [];
  for (let i = 0; i < wb.length; i++) for (let j = i + 1; j < wb.length; j++) { const d = Math.hypot(wb[i][0] - wb[j][0], wb[i][1] - wb[j][1]); if (d < wb[i][2] * 2 + 4) close.push(`${SITES[i]}/${SITES[j]}`); }
  expect('wqtest: no site badges overlapping', !close.length, JSON.stringify(close));
  expect('wqtest: six bars, two below 5', (await p.$$eval('#mt-host .gg-bar1', (es) => es.length)) === 6 && (await p.$$eval('#mt-host .gg-bar1.low', (es) => es.length)) === 2);
  await fits('wqtest all');
  await shot('wqtest-all');
  expect('wqtest: no treatment chips unless treatable', !(await p.$eval('#mt-host [data-treat="1"]', (e) => e.offsetHeight)));
  // A change of season keeps the old readings as outlines and clears the tests.
  await p.click('#mt-host [data-season="dry"]');
  expect('wqtest dry: the note says to test again', /The river has changed/.test(await text('.nw-note')), await text('.nw-note'));
  expect('wqtest dry: six outlines, no bars', (await p.$$eval('#mt-host .gg-prev', (es) => es.length)) === 6 && !(await p.$$eval('#mt-host .gg-bar1', (es) => es.length)));
  expect('wqtest dry: the readout counts none tested', (await text('.fc-read')).includes('0 of 6'), await text('.fc-read'));
  for (const id of SITES) await tapSite(id);
  await tapSite('E');
  expect('wqtest dry: E reads 4.3 and few fish', (await text('.fc-read')).includes('4.3 mg/L') && /gasping/.test(await text('.fc-read')), await text('.fc-read'));
  await fits('wqtest dry');
  await shot('wqtest-dry');
  // The goal counts down, and Check holds until every site is tested.
  await mount('wqtest', { goal: { test: true } });
  expect('wqtest goal: asks for six', (await text('.gg-ask')) === 'Tap each site to test it: 6 still to go.', await text('.gg-ask'));
  for (const id of ['A', 'B', 'C']) await tapSite(id);
  expect('wqtest goal: counts down', (await text('.gg-ask')) === 'Tap each site to test it: 3 still to go.', await text('.gg-ask'));
  expect('wqtest goal: not ready at three', !(await p.evaluate(() => window.__w.ready())));
  const q1 = await call('check');
  expect('wqtest goal: Check says how many are left', !q1.ok && /^3 of the six sites still to test/.test(q1.msg), q1.msg);
  for (const id of ['D', 'E', 'F']) await tapSite(id);
  expect('wqtest goal: all tested', (await text('.gg-ask')) === 'All six sites tested.' && (await call('check')).ok, await text('.gg-ask'));
  await fits('wqtest goal');
  // A goal with a season holds until it is switched.
  await mount('wqtest', { goal: { test: true, season: 'dry' } });
  expect('wqtest season goal: asks for the dry season', (await text('.gg-ask')) === 'Switch to the dry season.', await text('.gg-ask'));
  for (const id of SITES) await tapSite(id);
  const q2 = await call('check');
  expect('wqtest season goal: Check names the season', !q2.ok && /dry season/.test(q2.msg), q2.msg);
  await p.click('#mt-host [data-season="dry"]');
  expect('wqtest season goal: then asks for the sites again', (await text('.gg-ask')) === 'Tap each site to test it: 6 still to go.', await text('.gg-ask'));
  for (const id of SITES) await tapSite(id);
  await tapSite('C');
  expect('wqtest season goal: passes, and C reads 1.4', (await call('check')).ok && (await text('.fc-read')).includes('1.4 mg/L'), await text('.fc-read'));
  await fits('wqtest season goal');
  await mount('wqtest', { goal: { test: true, season: 'dry' } });
  await call('reveal');
  expect('wqtest: reveal switches and tests every site', (await call('check')).ok && (await p.$eval('#mt-host [data-season="dry"]', (e) => e.getAttribute('aria-pressed'))) === 'true' && (await p.$$eval('#mt-host .gg-bar1', (es) => es.length)) === 6);
  // Enter on a site tests it and keeps the focus there.
  await mount('wqtest', { goal: { test: true } });
  await p.focus('#mt-host [data-site="B"]'); await p.keyboard.press('Enter');
  expect('wqtest: Enter tests and keeps focus', (await text('.gg-ask')) === 'Tap each site to test it: 5 still to go.' && (await p.evaluate(() => document.activeElement && document.activeElement.dataset.site)) === 'B', await text('.gg-ask'));
  // Treatment chips when treatable: treated sewage lifts C.
  await mount('wqtest', { treatable: true }, true);
  expect('wqtest treatable: shows the treatment chips', !!(await p.$eval('#mt-host [data-treat="1"]', (e) => e.offsetHeight)));
  await p.click('#mt-host [data-treat="1"]');
  await tapSite('C');
  expect('wqtest treatable: treated C reads 6.6', (await text('.fc-read')).includes(`${DO.wet1.C.toFixed(1)} mg/L`), await text('.fc-read'));
  for (const id of SITES) await tapSite(id);
  await p.click('#mt-host [data-treat="0"]');
  await fits('wqtest treatable');
  await shot('wqtest-treat');
  await mount('wqtest', { tested: true, chips: false }, true);
  expect('wqtest chips off: no chips, all bars', !(await p.$eval('#mt-host [data-season="wet"]', (e) => e.offsetHeight)) && (await p.$$eval('#mt-host .gg-bar1', (es) => es.length)) === 6);
  await fits('wqtest figure');

  /* ---------- waterplan ---------- */
  const toggle = (id) => p.click(`#mt-host [data-strat="${id}"]`);
  const readOf = async () => (await text('.fc-read'));
  await mount('waterplan', {}, true);
  await fits('waterplan blank');
  await shot('waterplan-blank');
  expect('waterplan: starts short by 240', /Supply ?160 for a demand of 400/.test(await readOf()) && /Short ?240/.test(await readOf()), await readOf());
  for (const id of ['import', 'clean', 'save', 'reclaim', 'desal']) await toggle(id);
  expect('waterplan: all five give 600 for 340', /Supply ?600 for a demand of 340/.test(await readOf()), await readOf());
  await fits('waterplan all');
  await shot('waterplan-all');
  await p.click('#mt-host [data-scen="cut"]');
  expect('waterplan: imports end take 160 away', /Supply ?440 for a demand of 340/.test(await readOf()) && /none: the agreement has ended/.test(await text('[data-strat="import"]')), await readOf());
  await p.click('#mt-host [data-scen="dry"]');
  await p.click('#mt-host [data-time="next"]');
  expect('waterplan: next year counts only imports and saving', /Supply ?240 for a demand of 340/.test(await readOf()) && /later/.test(await p.$eval('#mt-host svg', (e) => e.textContent)), await readOf());
  await fits('waterplan next');
  await shot('waterplan-next');
  await toggle('save');
  expect('waterplan: taking a strategy out restores the demand', /demand of 400/.test(await readOf()) && (await p.$eval('#mt-host [data-strat="save"]', (e) => e.getAttribute('aria-pressed'))) === 'false', await readOf());
  expect('waterplan figure: chips shown when free', !!(await p.$eval('#mt-host [data-scen="usual"]', (e) => e.offsetHeight)));
  // Goal: meet the demand in a usual year.
  await mount('waterplan', { scen: 'usual', fixScen: true, fixTime: true, goal: { meet: true } });
  expect('waterplan goal: chips hidden', !(await p.$eval('#mt-host [data-scen="usual"]', (e) => e.offsetHeight)) && !(await p.$eval('#mt-host [data-time="ten"]', (e) => e.offsetHeight)));
  expect('waterplan goal: not ready with nothing chosen', !(await p.evaluate(() => window.__w.ready())));
  await toggle('import');
  const g1 = await call('check');
  expect('waterplan goal: Check names the shortfall', !g1.ok && /short by 80 million litres a day in a usual year/.test(g1.msg), g1.msg);
  await toggle('reclaim');
  expect('waterplan goal: imports and reclaimed water meet it', (await call('check')).ok && (await text('.gg-ask')) === 'The supply meets the demand.', await text('.gg-ask'));
  await fits('waterplan goal');
  // Goal with a budget in a dry year.
  await mount('waterplan', { scen: 'dry', fixScen: true, fixTime: true, goal: { meet: true, budget: 4 } });
  expect('waterplan budget: asks with the budget', /for a cost of 4 or less/.test(await text('.gg-ask')), await text('.gg-ask'));
  for (const id of ['import', 'desal', 'save']) await toggle(id);
  const g2 = await call('check');
  expect('waterplan budget: over budget is named', !g2.ok && /costs 5 against a budget of 4/.test(g2.msg), g2.msg);
  await toggle('desal'); await toggle('reclaim');
  expect('waterplan budget: imports, saving and reclaimed water pass', (await call('check')).ok, await readOf());
  await mount('waterplan', { scen: 'dry', fixScen: true, fixTime: true, goal: { meet: true, budget: 4 } });
  await call('reveal');
  expect('waterplan budget: reveal finds a plan within budget', (await call('check')).ok, await readOf());
  await mount('waterplan', { scen: 'cut', fixScen: true, fixTime: true, goal: { meet: true } });
  await call('reveal');
  const rv = await p.$$eval('#mt-host [data-strat][aria-pressed="true"]', (es) => es.map((e) => e.dataset.strat));
  expect('waterplan cut: reveal uses both technologies', (await call('check')).ok && rv.includes('reclaim') && rv.includes('desal') && !rv.includes('import'), JSON.stringify(rv));
  // Enter on a strategy toggles it and keeps the focus there.
  await mount('waterplan', { scen: 'usual', fixScen: true, fixTime: true, goal: { meet: true } });
  await p.focus('#mt-host [data-strat="clean"]'); await p.keyboard.press('Enter');
  expect('waterplan: Enter toggles and keeps focus', (await p.$eval('#mt-host [data-strat="clean"]', (e) => e.getAttribute('aria-pressed'))) === 'true' && (await p.evaluate(() => document.activeElement && document.activeElement.dataset.strat)) === 'clean');
  await call('lock', true);
  expect('waterplan: locked rows are disabled', await p.$eval('#mt-host [data-strat="clean"]', (e) => e.disabled));

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
  process.exit(issues.length || errs.length ? 1 : 0);
})();
