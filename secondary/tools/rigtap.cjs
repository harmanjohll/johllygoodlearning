// Real pointer tests for the rigs with motion on, resume of a draft, and a wrong plot tap.
const { chromium } = require('playwright');
const res = [];
const ok = (name, cond, extra) => res.push(`${cond ? 'PASS' : 'FAIL'} ${name}${extra ? ' ' + extra : ''}`);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const go = async (hash, draft) => {
    await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
    await p.evaluate(([d]) => { localStorage.setItem('jgl.sec', JSON.stringify(d ? { inquiry: d } : {})); }, [draft || null]);
    await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html' + hash); await p.waitForSelector('.ls-screen'); await p.waitForTimeout(200);
  };
  const recBtn = '.iq-rec [data-rec]';
  const removeBtn = '.iq-tbl button[data-rm]';
  // diffusion rig with motion: record is disabled during the run, enabled after; the clock ends on the model time
  await go('#/i/c-part/warmdye', { 'draft:c-part/warmdye': { i: 4, lab: { data: [] } } });
  ok('diff: starts on run screen', (await p.$eval('.ls-count', (e) => e.textContent)).startsWith('5 '));
  ok('diff: record disabled before a run', await p.$eval(recBtn, (e) => e.disabled));
  await p.click('.rg-ctl .nw-step[data-d="1"]'); await p.click('.rg-ctl .nw-step[data-d="1"]');
  ok('diff: temperature now 40', (await p.$eval('.rg-ctl .val', (e) => e.textContent)).startsWith('40'));
  await p.click('.rg-ctl [data-go]');
  await p.waitForTimeout(400);
  ok('diff: record disabled while running', await p.$eval(recBtn, (e) => e.disabled));
  const midClock = await p.$eval('.rg-read', (e) => e.textContent);
  await p.waitForFunction((s) => !document.querySelector(s).disabled, recBtn, { timeout: 8000 });
  const endRead = await p.$eval('.rg-read', (e) => e.textContent);
  ok('diff: clock ran then stopped at the spread time', /179 s/.test(endRead) && !/179 s/.test(midClock), `${midClock} -> ${endRead}`);
  await p.click(recBtn);
  ok('diff: one row recorded', (await p.$$('.iq-tbl tbody tr')).length === 1);
  await p.click('.rg-ctl .nw-step[data-d="1"]');
  ok('diff: changing temperature disables record again', await p.$eval(recBtn, (e) => e.disabled));
  await p.click(removeBtn);
  ok('diff: row taken out of the table', (await p.$$('.iq-tbl tbody tr')).length === 0);

  // agar rig with motion
  await go('#/i/b-cell/agar', { 'draft:b-cell/agar': { i: 4, lab: { data: [] } } });
  await p.click('.rg-ctl .nw-step[data-d="1"]');
  await p.click('.rg-ctl [data-go]');
  ok('agar: record disabled while soaking', await p.$eval(recBtn, (e) => e.disabled));
  await p.waitForFunction((s) => !document.querySelector(s).disabled, recBtn, { timeout: 6000 });
  ok('agar: reading shows 63%', /63%/.test(await p.$eval('.rg-read', (e) => e.textContent)));
  await p.click(recBtn);
  await p.click('.rg-ctl [data-go]');
  ok('agar: a fresh cube disables record', await p.$eval(recBtn, (e) => e.disabled));

  // shadow: plot screen with wrong taps, help after two misses, keyboard plotting
  await go('#/i/p-light/shadow', { 'draft:p-light/shadow': { i: 5, lab: { data: [{ x: 6, y: 18.7 }, { x: 14, y: 8 }, { x: 26, y: 4.3 }] } } });
  ok('plot: opens on plot screen', (await p.$eval('.ls-count', (e) => e.textContent)).startsWith('6 '));
  const GW = 340, GH = 262, GL = 48, GR = 16, GT = 30, GB = 42;
  const X = (v) => GL + v / 28 * (GW - GL - GR), Y = (v) => GH - GB - v / 20 * (GH - GT - GB);
  const tap = async (vx, vy) => { const box = await (await p.$('.iq-plot .stage svg')).boundingBox(); await p.mouse.click(box.x + X(vx) / GW * box.width, box.y + Y(vy) / GH * box.height); };
  const status = () => p.$eval('.iq-plot .iq-status', (e) => e.textContent);
  await tap(10, 18.7);
  ok('plot: wrong x is refused', /bottom scale/.test(await status()));
  await tap(6, 12);
  ok('plot: wrong y is refused', /Go up from 6/.test(await status()));
  ok('plot: help button after two misses', !(await p.$eval('[data-help]', (e) => e.hidden)));
  ok('plot: guide lines after two misses', (await p.$$('.iq-plot .guide')).length === 2);
  await tap(6, 18.5);
  ok('plot: near enough is accepted', /Plotted \(6, 18.7\)/.test(await status()));
  await p.focus('.iq-plot .stage svg');
  for (let k = 0; k < 7; k++) await p.keyboard.press('ArrowRight');
  for (let k = 0; k < 16; k++) await p.keyboard.press('ArrowUp');
  await p.keyboard.press('Enter');
  ok('plot: keyboard places (14, 8)', /Plotted \(14, 8.0\)/.test(await status()), await status());
  ok('plot: Enter did not press Check', (await p.$eval('.ls-count', (e) => e.textContent)).startsWith('6 '));
  await tap(26, 4.3);
  ok('plot: all plotted enables Check', !(await p.$eval('.ls-acts .btn.main', (e) => e.disabled)));

  // leaving saves the draft: move to screen 7, leave, come back
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(80); await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150);
  await p.click('.ls-x'); await p.waitForTimeout(200);
  ok('leave: back on the Simulate tab', /#\/t\/p-light\/simulate/.test(p.url()));
  ok('leave: card says Continue', /Continue/.test(await p.$eval('.iq-card', (e) => e.textContent)));
  await p.click('.iq-card'); await p.waitForSelector('.ls-screen'); await p.waitForTimeout(150);
  ok('resume: back at screen 7 with data', (await p.$eval('.ls-count', (e) => e.textContent)).startsWith('7 ') && (await p.$$('.iq-svg .x')).length === 3, await p.$eval('.ls-count', (e) => e.textContent));
  // the Functions and graphs rigs, with real taps: the walker's stopwatch and the two scale thermometer down to −40
  await go('#/i/m-func/walk', { 'draft:m-func/walk': { i: 1, lab: { data: [] } } });
  await p.click('.rg-ctl .nw-step[data-d="5"]');
  const wr = await p.$eval('.rg-read', (e) => e.textContent);
  ok('walk: +5 s reads 7.5 m', /5 s.*7\.5 m/.test(wr), wr);
  await p.click(recBtn);
  ok('walk: reading recorded', (await p.$$(removeBtn)).length === 1);
  await go('#/i/m-func/scales', { 'draft:m-func/scales': { i: 1, lab: { data: [] } } });
  for (let k = 0; k < 6; k++) await p.click('.rg-ctl .nw-step[data-d="-1"]');
  const sc = await p.$eval('.rg-read', (e) => e.textContent);
  ok('scales: −40 °C reads −40 °F, with true minus signs', /−40 °C.*−40 °F/.test(sc) && !/-/.test(sc), sc);
  ok('scales: no colder than −40', await p.$eval('.rg-ctl .nw-step[data-d="-1"]', (e) => e.disabled));
  await go('#/i/c-exp/solcurve', { 'draft:c-exp/solcurve': { i: 1, lab: { data: [] } } });
  await p.click('.rg-ctl [data-g="10"]');
  ok('solrig: all dissolved, so record stays disabled', await p.$eval(recBtn, (e) => e.disabled));
  await p.click('.rg-ctl [data-g="50"]');
  ok('solrig: saturated at 20 °C reads 31.8 g', /31\.8 g/.test(await p.$eval('.rg-read', (e) => e.textContent)) && !(await p.$eval(recBtn, (e) => e.disabled)));
  await p.click('.rg-ctl .nw-step[data-d="1"]');
  ok('solrig: a new temperature starts with fresh water', await p.$eval(recBtn, (e) => e.disabled) && /added\s*0 g/i.test(await p.$eval('.rg-read', (e) => e.textContent)));
  await go('#/i/c-exp/pieces', { 'draft:c-exp/pieces': { i: 1, lab: { data: [] } } });
  ok('cuberig: record disabled before the sugar goes in', await p.$eval(recBtn, (e) => e.disabled));
  await p.click('.rg-ctl .nw-step[data-d="1"]');
  await p.click('.rg-ctl [data-go]');
  await p.waitForFunction((s) => !document.querySelector(s).disabled, recBtn, { timeout: 6000 });
  ok('cuberig: 2 slices reads 48 cm² and 176 s', /48 cm².*176 s/.test(await p.$eval('.rg-read', (e) => e.textContent)));
  await go('#/i/c-exp/seasalt', { 'draft:c-exp/seasalt': { i: 1, lab: { data: [] } } });
  ok('searig: record disabled before evaporating', await p.$eval(recBtn, (e) => e.disabled));
  await p.click('.rg-ctl [data-go]');
  await p.waitForFunction((s) => !document.querySelector(s).disabled, recBtn, { timeout: 6000 });
  ok('searig: 40 cm³ leaves 1.37 g, by difference', /49\.99 g.*1\.37 g/.test(await p.$eval('.rg-read', (e) => e.textContent)), await p.$eval('.rg-read', (e) => e.textContent));
  await go('#/i/c-exp/spots', { 'draft:c-exp/spots': { i: 1, lab: { data: [] } } });
  ok('spotrig: record disabled before the paper is run', await p.$eval(recBtn, (e) => e.disabled));
  await p.click('.rg-ctl [data-go]');
  await p.waitForFunction((s) => !document.querySelector(s).disabled, recBtn, { timeout: 6000 });
  ok('spotrig: solvent at 4 cm carries the pink dye 2.7 cm', /4\.0 cm.*2\.7 cm/.test(await p.$eval('.rg-read', (e) => e.textContent)));
  ok('no console errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log(res.join('\n'));
  await b.close();
})().catch((e) => { console.log(res.join('\n')); console.error('FAILED', e.message); process.exit(1); });
