// The History widgets of history.js, with real clicks, drags and keys: the timeline (cards put in order by their
// clues, a wrong order named, then the years shown; a year placed on the line by a tap, a drag and the arrow keys; a
// still line with centuries and stacked markers), the source card (a still card with its quotation; in free play,
// a chooser over several sources and the four questions of origin, nature, purpose and content) and the monsoon map
// (the winds month by month; a voyage from China or India whose wrong months are each given a reason), and the strait
// era by era (ports): each era's map and labels, a port read by its name or on the map, and a port found as a task.
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node historytest.cjs [width] [--dark] [--shots]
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
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  if (!(await p.evaluate(() => !!Studio.widgets.timeline))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/history.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `history-${name}-${sfx}.png`) }); };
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
  /** The page position of a year on the timeline, from the drawing's own scale. */
  const yearAt = (y, from, to) => p.evaluate(([y, from, to]) => {
    const svg = document.querySelector('#mt-host svg.hs-svg'), m = svg.getScreenCTM(), ax = +svg.querySelector('.ax').getAttribute('y1');
    const x = 22 + ((y - from) / (to - from)) * 296;
    return { x: m.a * x + m.e, y: m.d * ax + m.f };
  }, [y, from, to]);
  let c;

  const EV5 = [
    { y: 1330, about: true, t: 'Wang Dayuan describes Temasek, long before anyone has heard of Melaka' },
    { y: 1400, about: true, t: 'Parameswara leaves and founds Melaka' },
    { y: 1511, t: 'The Portuguese capture Melaka' },
    { y: 1613, t: 'Portuguese raiders burn a settlement' },
    { y: 1819, t: 'The British set up a trading post, two centuries after the burning' },
  ];

  /* timeline, order: the cards are shown shuffled; a wrong order is named; the right one shows the years */
  await mount('timeline', { mode: 'order', from: 1250, to: 1850, major: 50, label: 100, events: EV5, shuffle: [2, 4, 0, 3, 1] });
  expect('order: five cards, shown in the shuffled order', (await count('.hs-card')) === 5 && (await p.$eval('#mt-host .hs-card', (e) => e.dataset.i)) === '2', await count('.hs-card'));
  expect('order: not ready with no card placed', !(await call('ready')));
  expect('order: no years shown before the order is right', (await count('.hs-card .y:not([hidden])')) === 0 && (await count('.mk')) === 0);
  for (const i of [0, 2, 1]) await click(`.hs-card[data-i="${i}"]`);
  expect('order: the note counts the cards placed', /3 of 5 placed/.test(await note()), await note());
  await click('.hs-card[data-i="1"]');
  expect('order: tapping a placed card takes it back', /2 of 5 placed/.test(await note()) && (await text('.hs-card[data-i="1"] .n')) === '', await note());
  for (const i of [1, 3, 4]) await click(`.hs-card[data-i="${i}"]`);
  expect('order: numbered in the order tapped', (await text('.hs-card[data-i="2"] .n')) === '2' && (await text('.hs-card[data-i="1"] .n')) === '3', await text('.hs-card[data-i="2"] .n'));
  expect('order: ready once all five are placed', await call('ready'));
  expect('order: each tap tells the player', (await changed()) >= 7, await changed());
  c = await call('check');
  expect('order: a wrong order names the pair', c && !c.ok && /“The Portuguese capture Melaka” cannot come before “Parameswara leaves and founds Melaka”/.test(c.msg), JSON.stringify(c));
  await call('retry');
  expect('order: Try again clears the cards', /0 of 5 placed/.test(await note()), await note());
  for (const i of [0, 1, 2, 3, 4]) await click(`.hs-card[data-i="${i}"]`);
  c = await call('check');
  expect('order: the right order is accepted', c && c.ok, JSON.stringify(c));
  expect('order: the years appear as five numbered marks and a list', (await count('.mk')) === 5 && (await count('.hs-list li')) === 5 && /about 1330/.test(await text('.hs-list')), await text('.hs-list'));
  expect('order: the cards give way to the list', !(await visible('.hs-cards')));
  await click('.hs-card[data-i="0"]').catch(() => {});
  await fits('order, solved');
  await shot('order');
  await mount('timeline', { mode: 'order', from: 1250, to: 1850, major: 50, label: 100, events: EV5, shuffle: [2, 4, 0, 3, 1] });
  await call('reveal');
  c = await call('check'); expect('order: Show me puts them in order', c && c.ok, JSON.stringify(c));

  /* timeline, place: a year put on a line with no readout */
  const PL = { mode: 'place', from: 1200, to: 1500, major: 25, label: 100, events: [{ y: 1330, about: true, t: 'Wang Dayuan visits Temasek' }], place: 0, tol: 10 };
  await mount('timeline', PL);
  expect('place: the task names the event and its year', /Place it on the line: Wang Dayuan visits Temasek, about 1330/.test(await text('.hs-task')), await text('.hs-task'));
  expect('place: not ready until the line is tapped', !(await call('ready')));
  let at = await yearAt(1450, 1200, 1500);
  await p.mouse.click(at.x, at.y);
  expect('place: a tap sets the mark', await call('ready'));
  c = await call('check');
  expect('place: 1450 is too late, and the hint names the century', c && !c.ok && /between 1400 and 1500, too late/.test(c.msg), JSON.stringify(c));
  at = await yearAt(1255, 1200, 1500);
  await p.mouse.click(at.x, at.y);
  c = await call('check');
  expect('place: 1255 is too early', c && !c.ok && /between 1200 and 1300, too early/.test(c.msg), JSON.stringify(c));
  const a1 = await yearAt(1280, 1200, 1500), a2 = await yearAt(1332, 1200, 1500);
  await p.mouse.move(a1.x, a1.y); await p.mouse.down();
  for (let k = 1; k <= 6; k++) await p.mouse.move(a1.x + ((a2.x - a1.x) * k) / 6, a1.y);
  await p.mouse.up();
  c = await call('check');
  expect('place: a drag to about 1332 is close enough', c && c.ok, JSON.stringify(c));
  expect('place: once right, the year is written at the mark', (await p.$$eval('#mt-host .yr', (es) => es.some((e) => e.textContent === '1330' && e.style.fill))), '');
  await fits('place, solved');
  await shot('place');
  await mount('timeline', PL);
  await p.focus('#mt-host svg.hs-svg');
  await p.keyboard.press('ArrowLeft');
  expect('place: the first key press puts the mark at 1340', (await call('ready')), '');
  await p.keyboard.press('ArrowLeft');
  c = await call('check'); expect('place: two presses of the left arrow reach 1330', c && c.ok, JSON.stringify(c));
  await mount('timeline', PL);
  await call('reveal');
  c = await call('check'); expect('place: Show me puts the mark on 1330', c && c.ok, JSON.stringify(c));

  /* timeline, a still line with centuries: close events stack, nothing collides */
  const ALL = [{ y: 1299, about: true, t: 'a' }, { y: 1330, about: true, t: 'b' }, { y: 1365, t: 'c' }, { y: 1400, about: true, t: 'd' }, { y: 1511, t: 'e' }, { y: 1613, t: 'f' }, { y: 1819, t: 'g' }];
  await mount('timeline', { from: 1250, to: 1850, major: 50, label: 100, centuries: true, events: ALL, static: true });
  expect('still line: seven marks and seven lines of the list', (await count('.mk')) === 7 && (await count('.hs-list li')) === 7, await count('.mk'));
  expect('still line: the centuries are named', /14th/.test(await text('svg')) && /18th/.test(await text('svg')), await text('svg'));
  const rows = await p.$$eval('#mt-host .mk', (es) => [...new Set(es.map((e) => e.getAttribute('cy')))].length);
  expect('still line: close events stack in rows', rows >= 2, rows);
  const marks = await p.$$eval('#mt-host .mk', (es) => { const bs = es.map((e) => e.getBoundingClientRect()); let hit = 0; for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i], c = bs[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) hit++; } return hit; });
  expect('still line: no two marks overlap', marks === 0, marks);
  await fits('still line');
  await shot('line');

  /* source: a still card */
  const WANG = { short: 'Wang Dayuan', kind: 'Written account', when: 'about 1330', title: 'Wang Dayuan on the Dragon’s Teeth Gate', origin: 'Wang Dayuan visited about 1330.', quote: ['The fields are barren and there is little padi', 'The natives and Chinese dwell side by side.'], cite: 'Translated by Paul Wheatley (1961).',
    lens: { origin: 'O text', nature: 'N text', purpose: 'P text', content: 'C text' } };
  const GOLD = { short: 'Gold', kind: 'Object', when: 'mid 14th century', title: 'Gold ornaments', origin: 'Found in 1928.', draw: 'gold', dnote: 'A drawing, not the real find.', lens: { origin: 'GO', nature: 'GN', purpose: 'GP', content: 'GC' } };
  const STONE = { short: 'Stone', kind: 'Inscription', title: 'The Singapore Stone', draw: 'stone' };
  const COINS = { short: 'Coins', kind: 'Objects', title: 'Coins', draw: 'coins' };
  await mount('source', Object.assign({ static: true }, WANG));
  expect('source: the card shows kind, date, title and the quotation joined by an ellipsis', (await text('.kd')) === 'Written account' && (await text('.wh')) === 'about 1330' && /little padi \.\.\. The natives/.test(await text('blockquote')), await text('blockquote'));
  expect('source: no chooser and no questions on a still card', (await count('.hs-pick button')) === 0 && !(await visible('.hs-lens')), '');
  c = await call('check'); expect('source: a figure is always ready', c && c.ok && (await call('ready')));
  await fits('source, still');

  /* source: free play over four sources, each asked four questions */
  await mount('source', { sources: [WANG, GOLD, STONE, COINS] }, { free: true });
  expect('source free: a chip for each source', (await count('.hs-pick button')) === 4, await count('.hs-pick button'));
  expect('source free: four questions, none chosen', (await count('.hs-lens button')) === 4 && /Ask four questions/.test(await text('.hs-lnote')), await text('.hs-lnote'));
  await click('.hs-lens [data-l="purpose"]');
  expect('source free: Purpose answers for this source', (await text('.hs-lnote')) === 'P text' && (await p.$eval('#mt-host [data-l="purpose"]', (e) => e.getAttribute('aria-pressed'))) === 'true', await text('.hs-lnote'));
  await click('.hs-pick [data-k="1"]');
  expect('source free: another source clears the question and draws its object', /Ask four questions/.test(await text('.hs-lnote')) && (await count('.dr svg')) === 1 && /not the real find/.test(await text('.dn')), await text('.hs-lnote'));
  await click('.hs-lens [data-l="nature"]');
  expect('source free: its own answers', (await text('.hs-lnote')) === 'GN', await text('.hs-lnote'));
  await fits('source, free, gold');
  await shot('source-gold');
  for (const k of [2, 3]) {
    await click(`.hs-pick [data-k="${k}"]`);
    expect(`source free: source ${k} draws its object`, (await count('.dr svg')) === 1, '');
    expect(`source free: source ${k} has no questions to ask`, !(await visible('.hs-lens')), '');
    await fits(`source, free, ${k}`);
    await shot(`source-${k}`);
  }

  /* monsoon: explore the months */
  await mount('monsoon', { mode: 'explore', routes: ['china', 'india'] }, { free: true });
  expect('monsoon: starts in January, northeast monsoon', /January/.test(await text('.hs-val')) && /northeast monsoon blows/.test(await note()), await note());
  expect('monsoon: wind arrows in January', (await count('.wind')) === 8, await count('.wind'));
  expect('monsoon: both routes and five ports', (await count('.route')) === 2 && (await count('.pt')) === 5, await count('.route'));
  await click('[data-d="1"]'); await click('[data-d="1"]'); await click('[data-d="1"]');
  expect('monsoon: April is between the monsoons, with no arrows', /April/.test(await text('.hs-val')) && /between the two monsoons/.test(await note()) && (await count('.wind')) === 0, await note());
  await click('[data-d="1"]'); await click('[data-d="1"]'); await click('[data-d="1"]');
  expect('monsoon: July has the southwest monsoon', /July/.test(await text('.hs-val')) && /southwest monsoon blows/.test(await note()) && (await count('.wind')) === 8, await note());
  await click('[data-d="-1"]'); for (let i = 0; i < 7; i++) await click('[data-d="-1"]');
  expect('monsoon: the months wrap round from January to November', /November/.test(await text('.hs-val')), await text('.hs-val'));
  const label = await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'));
  expect('monsoon: the map says what it shows', /simplified map/.test(label) && /November/.test(label), label);
  await fits('monsoon, explore');
  await shot('monsoon');

  /* monsoon: the voyage from China */
  await mount('monsoon', { mode: 'voyage', from: 'china' });
  expect('voyage china: two steppers', (await count('.hs-val')) === 2 && (await count('.nw > .hs-ctl')) === 2, await count('.hs-val'));
  c = await call('check');
  expect('voyage china: April is too calm to set out', c && !c.ok && /April the winds are light and changeable/.test(c.msg), JSON.stringify(c));
  const nthStep = async (n, d) => { const rows = await p.$$('#mt-host .nw > .hs-ctl'); const btn = await rows[n].$('[data-d="' + d + '"]'); await btn.click(); };
  const outStep = (d) => nthStep(0, d), back = (d) => nthStep(1, d);
  const vals = () => p.$$eval('#mt-host .hs-val', (es) => es.map((e) => e.textContent));
  for (let i = 0; i < 3; i++) await outStep(-1);
  expect('voyage china: the first stepper sets the month to set out', (await vals())[0] === 'January', JSON.stringify(await vals()));
  expect('voyage china: the map shows the winds of the month just changed', /January/.test(await note()) && (await count('.wind')) === 8, await note());
  c = await call('check');
  expect('voyage china: setting out in January is fine, but April is too calm to sail home', c && !c.ok && /voyage home/.test(c.msg), JSON.stringify(c));
  await outStep(-1); await outStep(-1);
  c = await call('check');
  expect('voyage china: November is a wrong month to set out, with a reason', c && !c.ok && /November/.test(c.msg), JSON.stringify(c));
  await outStep(1); await outStep(1);
  for (let i = 0; i < 4; i++) await back(-1);
  c = await call('check');
  expect('voyage china: home in December is against the wind', c && !c.ok && /December the wind blows from the northeast, against a ship sailing home north to China/.test(c.msg), JSON.stringify(c));
  for (let i = 0; i < 7; i++) await back(1);
  expect('voyage china: home in July', (await vals())[1] === 'July', JSON.stringify(await vals()));
  c = await call('check');
  expect('voyage china: January out and July home is accepted', c && c.ok, JSON.stringify(c));
  expect('voyage china: the route is drawn and the wait is told', (await count('.route.on')) === 1 && /6 months from setting out to sailing home/.test(await note()), await note());
  await back(1);
  expect('voyage china: once solved, the months are fixed', (await vals())[1] === 'July', JSON.stringify(await vals()));
  await fits('voyage china, solved');
  await shot('voyage');
  await call('retry');
  await back(1);
  expect('voyage china: Try again frees the months', (await vals())[1] === 'August', JSON.stringify(await vals()));

  /* monsoon: the voyage from India, the other way round */
  await mount('monsoon', { mode: 'voyage', from: 'india', out: 0, back: 6 });
  c = await call('check');
  expect('voyage india: January is against a ship sailing east', c && !c.ok && /January the wind blows from the northeast, against a ship sailing east from India/.test(c.msg), JSON.stringify(c));
  expect('voyage india: the task names south India', /south India/.test(await text('.hs-task')), await text('.hs-task'));
  await call('reveal');
  c = await call('check');
  expect('voyage india: Show me gives June out and December home', c && c.ok && (await vals()).join() === 'June,December', JSON.stringify(await vals()));
  await fits('voyage india');

  /* monsoon: a still map with routes */
  await mount('monsoon', { month: 6, routes: ['china', 'india'], static: true });
  expect('still map: no steppers', (await count('.nw-step')) === 0 && (await count('.wind')) === 8, '');
  await fits('still map');

  /* ports: the strait era by era, each era drawn with its ports, a tap on a port or its name reading what the sources say */
  await mount('ports', { mode: 'explore' }, { free: true });
  for (const era of ['1350', '1450', '1550', '1650', '1750', '1818']) {
    await click(`[data-era="${era}"]`);
    expect(`ports ${era}: its chip is pressed`, (await p.$eval(`#mt-host [data-era="${era}"]`, (e) => e.getAttribute('aria-pressed'))) === 'true', '');
    expect(`ports ${era}: the note sums up the era`, (era === '1818' ? /^Late in 1818, / : /^About \d{4}, /).test(await note()), await note());
    if (era === '1818') expect('ports 1818: holders, not sizes, with their own caption', (await count('.pd.hb[data-p]')) === 2 && (await count('.pd.hd[data-p]')) === 3 && (await count('.pd.hn[data-p]')) === 1 && (await count('.pd.s3')) === 0 && /who held each port/.test(await text('.hs-cap')), await text('.hs-cap'));
    else expect(`ports ${era}: the caption speaks of sizes`, /Dot sizes/.test(await text('.hs-cap')), await text('.hs-cap'));
    expect(`ports ${era}: a legend is drawn`, (await count('.lg')) === 3, '');
    await fits(`ports ${era}`);
    await shot(`ports-${era}`);
  }
  await click('[data-era="1450"]');
  await click('.hs-pick [data-p="melaka"]');
  expect('ports: a port name reads what the sources say', /^Melaka: founded about 1400/.test(await note()), await note());
  expect('ports: the chosen port is ringed', (await count('.pr')) === 1, '');
  await click('[data-era="1350"]');
  expect('ports: an era without that port clears the choice', (await count('.pr')) === 0 && /^About 1350/.test(await note()), await note());
  await p.click('#mt-host svg text[data-p="singapura"]');
  expect('ports: a tap on a label on the map chooses its port', /^Temasek, or Singapura/.test(await note()), await note());
  expect('ports: changes are reported', (await changed()) > 0, '');

  /* ports: find the port asked for */
  await mount('ports', { mode: 'find', era: '1450', answer: 'melaka', wrong: { singapura: 'Singapura had lost its trade by then.' } });
  expect('ports find: no chips, no sizes until it is found', (await count('[data-era]')) === 0 && (await count('.pd.u')) === 4 && (await count('.lg')) === 0, '');
  expect('ports find: not ready before a choice', (await call('ready')) === false, '');
  await click('.hs-pick [data-p="singapura"]');
  expect('ports find: ready after a choice', (await call('ready')) === true, '');
  c = await call('check');
  expect('ports find: a wrong port gets its own reason', c && !c.ok && /lost its trade/.test(c.msg), JSON.stringify(c));
  await call('retry');
  await click('.hs-pick [data-p="aceh"]');
  c = await call('check');
  expect('ports find: a port with no reason of its own gets the general one', c && !c.ok && /Not Aceh/.test(c.msg), JSON.stringify(c));
  await call('retry');
  await p.click('#mt-host svg circle[data-p="melaka"]');
  c = await call('check');
  expect('ports find: the right port shows the sizes and what the sources say', c && c.ok && (await count('.pd.s3[data-p]')) === 1 && /^Melaka: founded/.test(await note()), JSON.stringify(c) + (await note()));
  await fits('ports find');
  await mount('ports', { mode: 'find', era: '1750', answer: 'riau' });
  await call('reveal');
  expect('ports find: Show me picks the answer', /^Riau: /.test(await note()) && (await count('.lg')) === 3, await note());
  await fits('ports find reveal');
  await shot('ports-find');
  /* ports: late 1818, where to put a new British post; the holders are shown from the start, since they are the clue */
  await mount('ports', { mode: 'find', era: '1818', answer: 'singapura', wrong: { riau: 'A Dutch garrison holds Riau.' } });
  expect('ports 1818 find: holders and their legend shown before any choice', (await count('.pd.hd[data-p]')) === 3 && (await count('.lg')) === 3 && (await count('.pd.u')) === 0, '');
  await click('.hs-pick [data-p="riau"]');
  c = await call('check');
  expect('ports 1818 find: a wrong port gets its own reason', c && !c.ok && /Dutch garrison/.test(c.msg), JSON.stringify(c));
  await call('retry');
  await click('.hs-pick [data-p="bencoolen"]');
  c = await call('check');
  expect('ports 1818 find: the general reason asks who held it', c && !c.ok && /Not Bencoolen\. Who held it late 1818/.test(c.msg), JSON.stringify(c));
  await call('retry');
  await p.click('#mt-host svg circle[data-p="singapura"]');
  c = await call('check');
  expect('ports 1818 find: Singapura is right and reads what the sources say', c && c.ok && /^Singapura: the Temenggong/.test(await note()), JSON.stringify(c) + (await note()));
  await fits('ports 1818 find');
  await shot('ports-1818-find');
  await mount('ports', { era: '1550', static: true });
  expect('ports still: no chips and no buttons', (await count('button')) === 0 && (await count('.pd.s2[data-p]')) === 3, '');
  await fits('ports still');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
