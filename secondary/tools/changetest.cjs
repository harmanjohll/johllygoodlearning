// The chemical changes widgets, with real clicks: changes (each item changed both ways, then undone),
// regroup (atoms rearranged, a stuck order, and reveal), massflask (open and sealed, a precipitate,
// magnesium burnt) and indicator (litmus, Universal Indicator, plant extracts, the chart alone); then the
// acids.js widgets, neutralise (overshoot, a drop at a time, the salt) and acidmix (each solid, each gas test).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another.
// usage: node changetest.cjs [width] [--dark] [--shots]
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
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `change-${name}-${sfx}.png`) }); };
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
  const bad = () => p.$eval('#mt-host .nw-note', (e) => e.classList.contains('bad')).catch(() => false);
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ').replace(/ /g, ' ')).catch(() => '');
  const table = () => p.$eval('#mt-host .ch-tab', (e) => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => '');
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

  // 1. changes: every item, every act, then undone.
  const runs = [
    ['candle', 'Warm it gently', 'Let it cool', /no/, 'physical'],
    ['candle', 'Light the wick', 'Blow it out', /yes: carbon dioxide and water/, 'chemical'],
    ['sugar', 'Stir it into water', 'Evaporate the water', /no/, 'physical'],
    ['sugar', 'Heat it strongly', 'Let it cool', /yes: carbon and water/, 'chemical'],
    ['ice', 'Leave it in the room', 'Freeze it', /no/, 'physical'],
    ['ice', 'Heat it until it boils', 'Cool the steam', /no/, 'physical'],
    ['nail', 'Bend it', 'Bend it back', /no/, 'physical'],
    ['nail', 'Leave it in damp air', 'Dry it and scrape it', /yes: rust/, 'chemical'],
  ];
  for (const [item, act, undo, made, kind] of runs) {
    await mount('changes', { items: [item], goal: { kind, item } });
    const c0 = await call('check');
    expect(`changes ${item}: nothing done is not yet right`, c0 && !c0.ok, JSON.stringify(c0));
    await press(act); await all(`changes ${item} ${act}`);
    expect(`changes ${item} ${act}: the undo is offered`, !(await disabled(undo)));
    await press(undo); await all(`changes ${item} ${undo}`);
    const r = await readout();
    expect(`changes ${item} ${act}: new substance ${made}`, made.test(r.split('New substance')[1] || ''), r);
    const c = await call('check');
    expect(`changes ${item} ${act}: a ${kind} change is accepted`, c && c.ok, JSON.stringify(c));
    expect(`changes ${item}: changed() was called`, (await p.evaluate(() => window.__changed)) > 0);
  }
  // the wrong kind is refused with a reason
  await mount('changes', { items: ['sugar'], goal: { kind: 'chemical', item: 'sugar' } });
  await press('Stir it into water'); await press('Evaporate the water');
  let c = await call('check');
  expect('changes: a physical change refused when a chemical one is asked', c && !c.ok && /back|same/.test(c.msg || ''), JSON.stringify(c));
  await press('Start again'); await press('Heat it strongly'); await press('Let it cool');
  c = await call('check');
  expect('changes: start again, then the chemical change is accepted', c && c.ok, JSON.stringify(c));
  // static figure
  await mount('changes', { items: ['nail'], item: 'nail', done: 'rust', static: true }, { figure: true });
  expect('changes: a static figure has no buttons', (await p.$$('#mt-host button')).length === 0);
  await all('changes static rust');

  // 2. regroup: methane, the stuck peroxide, reveal.
  await mount('regroup', { rx: 'methane', goal: true });
  { const m = p.locator('#mt-host button', { hasText: 'Make water' }); expect('regroup: nothing can be made before the molecules are broken', (await m.count()) === 0 || (await m.first().isDisabled())); }
  c = await call('check');
  expect('regroup: not yet right at the start', c && !c.ok, JSON.stringify(c));
  await all('regroup methane start');
  await press('Break the molecules apart'); await all('regroup methane apart');
  let t = await table();
  expect('regroup: every atom loose after breaking', /Carbon atoms 1 1 0 Hydrogen atoms 4 4 0 Oxygen atoms 4 4 0/.test(t), t);
  await press('Make water'); await press('Make carbon dioxide'); await press('Make water');
  t = await table();
  expect('regroup: every atom in a product at the end', /Carbon atoms 1 0 1 Hydrogen atoms 4 0 4 Oxygen atoms 4 0 4/.test(t), t);
  await all('regroup methane done');
  c = await call('check');
  expect('regroup: methane rearranged is accepted', c && c.ok, JSON.stringify(c));
  await mount('regroup', { rx: 'peroxide', goal: true });
  await press('Break the molecules apart'); await press('Make oxygen'); await press('Make oxygen'); await press('Make water');
  expect('regroup: a stuck order is refused, with a reason', (await bad()) && /Start again/.test(await note()), await note());
  await all('regroup peroxide stuck');
  c = await call('check');
  expect('regroup: a stuck order is not accepted', c && !c.ok, JSON.stringify(c));
  await call('reveal');
  t = await table();
  expect('regroup: reveal builds the products', /Hydrogen atoms 4 0 4 Oxygen atoms 4 0 4/.test(t), t);
  await all('regroup peroxide revealed');
  for (const rx of ['water', 'carbon']) {
    await mount('regroup', { rx });
    await press('Break the molecules apart');
    const name = rx === 'water' ? 'Make water' : 'Make carbon dioxide';
    await press(name); if (rx === 'water') await press(name);
    t = await table();
    const loose = [...t.matchAll(/atoms (\d+) (\d+) (\d+)/g)].map((m) => +m[2]);
    expect(`regroup ${rx}: nothing left loose`, loose.length && loose.every((v) => v === 0), t);
    await all(`regroup ${rx} done`);
  }

  // 3. massflask: open, sealed, a precipitate, magnesium.
  await mount('massflask', { rx: 'fizz', lids: true, goal: { show: 'same', rx: 'fizz' } });
  await press('Tip the tube to mix them');
  let r = await readout();
  expect('massflask: open flask loses 0.88 g', /151\.52 g/.test(r) && /0\.88 g less/.test(r), r);
  c = await call('check');
  expect('massflask: open flask does not show the same total', c && !c.ok, JSON.stringify(c));
  await all('massflask fizz open');
  await press('Start again'); await press('Stopper in'); await press('Tip the tube to mix them');
  r = await readout();
  expect('massflask: sealed flask keeps 152.40 g', /Mass now \| 152\.40 g/.test(r), r);
  c = await call('check');
  expect('massflask: sealed flask shows the same total', c && c.ok, JSON.stringify(c));
  await all('massflask fizz sealed');
  await mount('massflask', { rx: 'precip', lids: true });
  await press('Tip the tube to mix them');
  r = await readout();
  expect('massflask: a precipitate changes nothing, open or sealed', /Change \| none/.test(r), r);
  await all('massflask precip');
  await mount('massflask', { rx: 'burn', goal: { show: 'more', rx: 'burn' } });
  expect('massflask: magnesium has no stopper choice', !(await p.locator('#mt-host button', { hasText: 'Stopper in' }).first().isVisible()));
  await press('Heat it, then weigh it');
  r = await readout();
  expect('massflask: magnesium gains 0.16 g', /25\.02 g/.test(r) && /0\.16 g more/.test(r), r);
  c = await call('check');
  expect('massflask: the gain is accepted', c && c.ok, JSON.stringify(c));
  await all('massflask burn');

  // 4. indicator: litmus, Universal Indicator, plant extracts, chart alone.
  await mount('indicator', { tests: ['blue', 'red'] });
  await press('Lemon juice'); await press('Blue litmus');
  expect('indicator: lemon juice turns blue litmus red', /Lemon juice turns blue litmus red\./.test(await note()), await note());
  await press('Red litmus');
  expect('indicator: lemon juice leaves red litmus red', /leaves red litmus red/.test(await note()), await note());
  await press('Soap solution'); await press('Red litmus');
  expect('indicator: soap turns red litmus blue', /Soap solution turns red litmus blue\./.test(await note()), await note());
  await press('Salt solution'); await press('Blue litmus'); await press('Red litmus');
  r = await readout();
  expect('indicator: salt solution changes neither litmus', /stays blue/.test(r) && /stays red/.test(r), r);
  await all('indicator litmus');
  const UIS = ['hcl', 'vinegar', 'water', 'soda', 'soap', 'naoh'];
  await mount('indicator', { sols: UIS, tests: ['ui'], goal: { each: ['ui'] } });
  c = await call('check');
  expect('indicator: untested solutions are not yet right', c && !c.ok, JSON.stringify(c));
  const names = ['Hydrochloric acid', 'Vinegar', 'Distilled water', 'Baking soda', 'Soap solution', 'Sodium hydroxide'];
  const want = [/red: strongly acidic/, /orange: strongly acidic/, /green: neutral/, /blue green: weakly alkaline/, /blue: weakly alkaline/, /violet: strongly alkaline/];
  for (let i = 0; i < names.length; i++) {
    await press(names[i]); await press('Universal Indicator');
    expect(`indicator: ${names[i]} with Universal Indicator`, want[i].test(await note()), await note());
  }
  c = await call('check');
  expect('indicator: every solution tested is accepted', c && c.ok, JSON.stringify(c));
  await all('indicator ui');
  await mount('indicator', { sols: ['hcl', 'vinegar', 'water', 'soda', 'ammonia', 'naoh'], tests: ['cabbage', 'pea'] });
  await press('Ammonia'); await press('Red cabbage');
  expect('indicator: ammonia turns red cabbage green', /red cabbage extract, ammonia solution turns green/.test(await note()), await note());
  await press('Butterfly pea');
  expect('indicator: ammonia turns butterfly pea green', /butterfly pea extract, ammonia solution turns green/.test(await note()), await note());
  await all('indicator cabbage');
  await mount('indicator', { chartOnly: true }, { figure: true });
  expect('indicator: the chart alone has no buttons', (await p.$$('#mt-host button')).length === 0);
  await all('indicator chart');

  // 5. neutralise: alkali into acid, overshoot, a drop at a time, the salt.
  await mount('neutralise', { goal: { neutral: true } });
  c = await call('check');
  expect('neutralise: nothing added is not yet right', c && !c.ok, JSON.stringify(c));
  await all('neutralise start');
  for (let i = 0; i < 3; i++) await press('Add 5 cm³');
  r = await readout();
  expect('neutralise: 15.00 cm³ is still red', /15\.00 cm³/.test(r) && /red: strongly acidic/.test(r), r);
  for (let i = 0; i < 4; i++) await press('Add 1 cm³');
  r = await readout();
  expect('neutralise: 19.00 cm³ has gone past neutral', /19\.00 cm³/.test(r) && /alkaline/.test(r), r);
  c = await call('check');
  expect('neutralise: an overshoot is refused, with a reason', c && !c.ok && /too much alkali/.test(c.msg || ''), JSON.stringify(c));
  await all('neutralise over');
  await press('Start again');
  for (let i = 0; i < 3; i++) await press('Add 5 cm³');
  for (let i = 0; i < 3; i++) await press('Add 1 cm³');
  expect('neutralise: 18.00 cm³ says close now', /close now/.test(await note()), await note());
  expect('neutralise: no evaporating before neutral', (await p.locator('#mt-host button', { hasText: 'Evaporate a little' }).count()) === 0);
  for (let i = 0; i < 7; i++) await press('Add one drop');
  r = await readout();
  expect('neutralise: 18.35 cm³ is green, neutral', /18\.35 cm³/.test(r) && /green: neutral/.test(r), r);
  c = await call('check');
  expect('neutralise: neutral is accepted', c && c.ok, JSON.stringify(c));
  await all('neutralise end');
  await press('Evaporate a little');
  expect('neutralise: evaporating leaves salt', /sodium chloride/.test(await note()), await note());
  await all('neutralise evaporated');
  await mount('neutralise', { added: 18.4, static: true }, { figure: true });
  expect('neutralise: a static figure has no buttons', (await p.$$('#mt-host button')).length === 0);
  r = await readout();
  expect('neutralise: 18.40 cm³ is blue', /18\.40 cm³/.test(r) && /blue: weakly alkaline/.test(r), r);
  await all('neutralise static');
  const uiPath = await p.evaluate(() => [0, 300, 360, 366, 367, 368, 380, 800].map((d) => Studio.neutralAt(d)));
  expect('neutralise: the colour path is red, orange, green, then blue to violet', JSON.stringify(uiPath) === '[1,2,3,4,7,10,11,13]', JSON.stringify(uiPath));

  // 6. acidmix: each solid, each test, a confirmation goal.
  const ALL = ['mg', 'zn', 'cu', 'marble', 'soda'];
  await mount('acidmix', { solids: ALL, goal: { confirm: 'mg' } });
  expect('acidmix: tests wait for a solid', await disabled('Lighted splint'));
  c = await call('check');
  expect('acidmix: nothing tested is not yet right', c && !c.ok, JSON.stringify(c));
  await all('acidmix start');
  await press('Magnesium'); await press('Limewater');
  c = await call('check');
  expect('acidmix: limewater on hydrogen only rules a gas out', c && !c.ok && /only shows what the gas is not/.test(c.msg || ''), JSON.stringify(c));
  await all('acidmix mg lime');
  await press('Lighted splint');
  expect('acidmix: magnesium gives hydrogen, which pops', /squeaky pop: the gas is hydrogen/.test(await note()), await note());
  c = await call('check');
  expect('acidmix: the pop confirms hydrogen', c && c.ok, JSON.stringify(c));
  expect('acidmix: the word equation shows once the gas is named', /magnesium \+ hydrochloric acid → magnesium chloride \+ hydrogen/.test(await p.$eval('#mt-host .ch-eq', (e) => e.textContent)));
  await all('acidmix mg splint');
  const want2 = { Zinc: [/stays clear/, /squeaky pop/], Copper: [/stays clear/, /keeps burning/], 'Marble chips': [/turns chalky/, /goes out/], 'Baking soda': [/turns chalky/, /goes out/] };
  for (const [name, [lime, splint]] of Object.entries(want2)) {
    await press(name); await press('Limewater');
    r = await readout();
    expect(`acidmix: ${name} with limewater`, lime.test(r.split('Limewater')[1] || ''), r);
    await all(`acidmix ${name} lime`);
    await press('Lighted splint');
    r = await readout();
    expect(`acidmix: ${name} with a lighted splint`, splint.test(r.split('Lighted splint')[1] || ''), r);
    await all(`acidmix ${name} splint`);
  }
  await mount('acidmix', { solids: ['marble'], goal: { confirm: 'marble' } });
  await call('reveal');
  c = await call('check');
  expect('acidmix: reveal confirms carbon dioxide with limewater', c && c.ok && /turns chalky/.test(await readout()), JSON.stringify(c) + (await readout()));
  await all('acidmix revealed');

  // 7. rusting: the tubes before and after a week, a goal, a static figure.
  if (await p.evaluate(() => !Studio.RUSTING)) await p.addScriptTag({ url: 'http://localhost:8780/secondary/app/widgets/kinds.js' });
  await mount('rusting', { tubes: ['both', 'dry', 'noair', 'salt'], goal: { run: true } });
  c = await call('check');
  expect('rusting: not yet left is not yet right', c && !c.ok && /Leave the nails/.test(c.msg || ''), JSON.stringify(c));
  r = await readout();
  expect('rusting: every tube reads not yet', (r.match(/not yet/g) || []).length === 4, r);
  await all('rusting start');
  await press('Leave them for a week');
  r = await readout();
  expect('rusting: air and water rusts, dry and airless do not, salt most', /air and water\W+rusty/.test(r) && /(dry|drying)[^]*?no rust/.test(r) && /very rusty/.test(r), r);
  expect('rusting: the note names A and D', /A and D rusted; B and C did not\. The nail in salty water rusted most\./.test(await note()), await note());
  c = await call('check');
  expect('rusting: after a week it checks', c && c.ok, JSON.stringify(c));
  await all('rusting week');
  await press('Start again');
  expect('rusting: start again clears the rust', ((await readout()).match(/not yet/g) || []).length === 4);
  await mount('rusting', { tubes: ['both', 'painted'], goal: { run: true } });
  await press('Leave them for a week');
  r = await readout();
  expect('rusting: the painted nail does not rust', /painted[^]*?no rust/i.test(r) && /rusty/.test(r), r);
  await all('rusting painted');
  await mount('rusting', { tubes: ['both', 'dry', 'noair', 'salt'], at: 'end', static: true }, { figure: true });
  expect('rusting: a static figure has no button', (await p.locator('#mt-host button').count()) === 0);
  await all('rusting static');

  // 8. heatcarb: green to black, limewater chalky, the word equation.
  await mount('heatcarb', { goal: { run: true } });
  c = await call('check');
  expect('heatcarb: unheated is not yet right', c && !c.ok && /Heat the powder/.test(c.msg || ''), JSON.stringify(c));
  r = await readout();
  expect('heatcarb: green and clear at the start', /green/.test(r) && /clear/.test(r), r);
  expect('heatcarb: no equation before heating', !(await p.$eval('#mt-host .ch-eq', (e) => e.offsetParent !== null)));
  await all('heatcarb start');
  await press('Heat it strongly');
  r = await readout();
  expect('heatcarb: black powder, chalky limewater', /black/.test(r) && /chalky/.test(r), r);
  expect('heatcarb: the word equation shows', /copper carbonate → copper oxide \+ carbon dioxide/.test(await p.$eval('#mt-host .ch-eq', (e) => e.textContent)));
  c = await call('check');
  expect('heatcarb: heated, it checks', c && c.ok, JSON.stringify(c));
  await all('heatcarb heated');

  // 9. plate: switch on, partial coating refused, full coating, start again.
  await mount('plate', { goal: { coat: true } });
  c = await call('check');
  expect('plate: switched off is not yet right', c && !c.ok && /Switch on/.test(c.msg || ''), JSON.stringify(c));
  await all('plate start');
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await press('Switch on');
  await p.waitForTimeout(900);
  await all('plate on');
  await press('Switch off');
  await p.emulateMedia({ reducedMotion: 'reduce' });
  expect('plate: switched off part way, partly coated', /partly coated/.test(await note()), await note());
  c = await call('check');
  expect('plate: a partial coat is refused', c && !c.ok && /only partly coated/.test(c.msg || ''), JSON.stringify(c));
  await press('Switch on again');
  r = await readout();
  expect('plate: the key is coated, the strip thinner', /coated in copper/.test(r) && /a little thinner/.test(r), r);
  c = await call('check');
  expect('plate: coated, it checks', c && c.ok, JSON.stringify(c));
  expect('plate: the note names electroplating', /electroplating/.test(await note()), await note());
  await all('plate coated');
  await press('Start again');
  expect('plate: start again is grey once more', /shiny grey/.test(await readout()));

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
