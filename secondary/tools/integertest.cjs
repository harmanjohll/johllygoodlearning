// The integer widgets of integers.js, with real clicks: the number line (tap the line, the steppers and the keys
// to place numbers; hop from a start to a target; marked points to look at) and the +1 and −1 counters (add a
// negative, take away a negative with zero pairs, make a value with a set number of counters).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// usage: node integertest.cjs [width] [--dark] [--shots]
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
  if (!(await p.evaluate(() => !!Studio.widgets.numline))) await p.addScriptTag({ url: URL.replace('index.html', 'app/widgets/integers.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `int-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-maths';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'maths', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.nw-note');
  const head = () => text('.iw-head');
  const svgText = () => text('svg');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const times = async (sel, n) => { for (let i = 0; i < n; i++) await click(sel); };
  const act = (a, n = 1) => times(`[data-a="${a}"]`, n);
  const changed = () => p.evaluate(() => window.__changed);
  const disabled = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled);
  /** Tap the number line where the value v would be (the widget's own scale: 340 wide, 18 in from each end). */
  const tapAt = async (v, lo, hi) => {
    const pt = await p.evaluate(([v, lo, hi]) => {
      const svg = document.querySelector('#mt-host svg'), m = svg.getScreenCTM();
      const x = 18 + (v - lo) * (304 / (hi - lo)), y = +svg.querySelector('.ax').getAttribute('y1');
      return { x: m.a * x + m.e, y: m.d * y + m.f };
    }, [v, lo, hi]);
    await p.mouse.click(pt.x, pt.y);
  };
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const svg = host.querySelector('svg'), sb = svg.getBoundingClientRect();
      const outside = [...svg.querySelectorAll('text, rect, circle')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).map((e) => e.textContent || e.getAttribute('class')).slice(0, 4);
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      // labels on the line must not overlap one another
      const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })).filter((l) => l.b.width);
      const clash = [];
      for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
        const a = labs[i].b, c = labs[j].b;
        if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) clash.push(`${labs[i].t}/${labs[j].t}`);
      }
      return { wide, outside, small, clash: clash.slice(0, 4) };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: drawn past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (r.clash.length) issues.push(`${tag}: labels overlap ${JSON.stringify(r.clash)}`);
  };

  /* numline, pick: tap the line, a wrong tap on the other side of 0, the steppers, then the keys */
  const PICK = { min: -10, max: 10, mode: 'pick', targets: [-4, 6, -9] };
  await mount('numline', PICK);
  expect('pick: asks for the first number', (await head()) === 'Place −4', await head());
  expect('pick: not ready at the start', (await call('ready')) === false);
  expect('pick: stepper starts at 0', (await text('.iw-val')) === '0', await text('.iw-val'));
  await tapAt(4, -10, 10);
  expect('pick: a tap at 4 for −4 names the other side of 0', /That is 4, on the other side of 0\. Negative numbers are to the left of 0\./.test(await note()) && (await p.$('#mt-host .nw-note.bad')), await note());
  expect('pick: a wrong tap is drawn as a wrong dot', !!(await p.$('#mt-host .pt.bad')));
  expect('pick: a wrong tap does not count as a change', (await changed()) === 0, await changed());
  await tapAt(-4, -10, 10);
  expect('pick: −4 placed by a tap', (await note()) === '−4 is placed.' && (await head()) === 'Place 6' && (await changed()) === 1, (await note()) + ' | ' + (await head()));
  expect('pick: the wrong dot goes', !(await p.$('#mt-host .pt.bad')));
  await tapAt(5, -10, 10);
  expect('pick: a near miss says count the steps', /That is 5\. Count the steps from 0 to 6\./.test(await note()), await note());
  await times('[data-d="1"]', 1);
  expect('pick: the stepper moves on from the last tap', (await text('.iw-val')) === '6', await text('.iw-val'));
  await click('[data-put]');
  expect('pick: 6 placed with the steppers', (await head()) === 'Place −9' && (await changed()) === 2, await head());
  await times('[data-d="-1"]', 15);
  expect('pick: −9 on the stepper', (await text('.iw-val')) === '−9', await text('.iw-val'));
  await shot('pick-mid'); await fits('pick midway'); await dash('pick midway');
  await click('[data-put]');
  expect('pick: all placed', (await head()) === 'Every number is placed.' && (await note()) === 'Every number is in its place.' && (await call('ready')) === true, (await head()) + ' | ' + (await note()));
  let c = await call('check'); expect('pick: check passes', c && c.ok, JSON.stringify(c));
  expect('pick: buttons disabled once all are placed', (await disabled('[data-put]')) && (await disabled('[data-d="1"]')));
  expect('pick: three labelled dots', /−4.*6.*−9/.test(await svgText()) && (await p.$$('#mt-host .pt.ok')).length === 3, await svgText());
  await shot('pick-done'); await fits('pick done');
  // keys
  await mount('numline', PICK);
  await p.focus('#mt-host svg');
  for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowLeft');
  expect('pick: arrow keys move the cursor', (await text('.iw-val')) === '−4', await text('.iw-val'));
  await p.keyboard.press('Enter');
  expect('pick: Enter places it', (await head()) === 'Place 6', await head());
  for (let i = 0; i < 30; i++) await p.keyboard.press('ArrowRight');
  expect('pick: the cursor stops at the end', (await text('.iw-val')) === '10', await text('.iw-val'));
  await p.keyboard.press(' ');
  expect('pick: Space at 10 for 6 is a near miss', /That is 10\./.test(await note()), await note());
  await call('reveal');
  c = await call('check'); expect('pick: reveal places them all', c && c.ok && (await p.$$('#mt-host .pt.ok')).length === 3, JSON.stringify(c));
  // positive target tapped on the negative side
  await mount('numline', { min: -10, max: 10, mode: 'pick', targets: [6] });
  await tapAt(-6, -10, 10);
  expect('pick: a tap at −6 for 6 says positives are to the right', /on the other side of 0\. Positive numbers are to the right of 0\./.test(await note()), await note());

  /* numline, hop: the lift and the thermometer */
  const HOP = { min: -10, max: 10, mode: 'hop', start: -4, target: 5, unit: '°C', words: ['Rise', 'Fall'], maxStep: 10 };
  await mount('numline', HOP);
  expect('hop: starts at −4 °C', (await head()) === 'At −4 °C', await head());
  expect('hop: not ready before a move', (await call('ready')) === false);
  expect('hop: the words are the question’s', /Fall/.test(await text('.iw-ctl')) && /Rise/.test(await text('.iw-ctl')), await text('.iw-ctl'));
  expect('hop: a step of 1 cannot shrink', await disabled('[data-d="-1"]'));
  await times('[data-d="1"]', 2); await click('[data-go="1"]');
  expect('hop: a rise of 3 from −4', (await head()) === '−4 + 3 = −1 °C' && /^Rise 3: from −4 to −1 °C\.$/.test(await note()) && (await changed()) === 1, (await head()) + ' | ' + (await note()));
  c = await call('check'); expect('hop: ending at −1 is wrong, with a reason', c && !c.ok && /You ended at −1 °C/.test(c.msg), JSON.stringify(c));
  await call('retry');
  expect('hop: retry goes back to the start', (await head()) === 'At −4 °C', await head());
  await times('[data-d="1"]', 6);
  expect('hop: a step of 9', (await text('.iw-val')) === '9', await text('.iw-val'));
  expect('hop: a fall of 9 from −4 is off the line, so disabled', await disabled('[data-go="-1"]'));
  await click('[data-go="1"]');
  expect('hop: a rise of 9 reaches 5 °C and says where it crosses 0', (await head()) === '−4 + 9 = 5 °C' && /^Rise 9: from −4 to 5 °C, crossing 0 after 4\.$/.test(await note()), (await head()) + ' | ' + (await note()));
  expect('hop: the arc is labelled +9', /\+9/.test(await svgText()), await svgText());
  c = await call('check'); expect('hop: check passes', c && c.ok, JSON.stringify(c));
  await shot('hop'); await fits('hop'); await dash('hop');
  await times('[data-d="1"]', 1);
  expect('hop: the step stops at maxStep', (await text('.iw-val')) === '10' && (await disabled('[data-d="1"]')), await text('.iw-val'));
  await times('[data-d="-1"]', 3); await click('[data-go="-1"]');
  expect('hop: a fall of 7 after the rise', (await head()) === '−4 + 9 − 7 = −2 °C' && /−7/.test(await svgText()) && !!(await p.$('#mt-host .arc.dn')), (await head()) + ' | ' + (await svgText()));
  await fits('hop two moves');
  // one move only, and reaching it in two
  await mount('numline', Object.assign({}, HOP, { one: true }));
  await times('[data-d="1"]', 4); await click('[data-go="1"]'); await click('[data-go="1"]');
  expect('hop: with one, a second move starts again', (await head()) === '−4 + 5 = 1 °C', await head());
  await mount('numline', HOP);
  await times('[data-d="1"]', 4); await click('[data-go="1"]'); await times('[data-d="-1"]', 1); await click('[data-go="1"]');
  c = await call('check'); expect('hop: two moves to 5 still pass without one', c && c.ok && (await head()) === '−4 + 5 + 4 = 5 °C', JSON.stringify(c) + (await head()));
  await mount('numline', Object.assign({}, HOP, { one: true }));
  await call('reveal');
  c = await call('check'); expect('hop: reveal makes the single move', c && c.ok && (await head()) === '−4 + 9 = 5 °C', JSON.stringify(c) + (await head()));
  // default words
  await mount('numline', { min: -5, max: 5, mode: 'hop', start: 2, target: -3 });
  expect('hop: default words Add and Take away', /Take away/.test(await text('.iw-ctl')) && /Add/.test(await text('.iw-ctl')) && (await head()) === 'At 2', await text('.iw-ctl'));
  await times('[data-d="1"]', 4); await click('[data-go="-1"]');
  expect('hop: take away 5 from 2', (await head()) === '2 − 5 = −3' && /crossing 0 after 2/.test(await note()), (await head()) + ' | ' + (await note()));

  /* numline, hop with repeated moves: 3 × (−2) as three moves of −2 */
  const REP = { min: -10, max: 10, mode: 'hop', start: 0, moves: { n: 3, size: -2 }, maxStep: 5 };
  await mount('numline', REP);
  await times('[data-d="1"]', 1); await click('[data-go="-1"]'); await click('[data-go="-1"]');
  c = await call('check'); expect('moves: two of −2 is too few', c && !c.ok && /You made 2 moves of −2\. The question asks for 3\./.test(c.msg), JSON.stringify(c));
  await click('[data-go="-1"]');
  expect('moves: three moves of −2 reach −6', (await head()) === '0 − 2 − 2 − 2 = −6' && (await svgText()).split('−2').length - 1 >= 3, (await head()) + ' | ' + (await svgText()));
  c = await call('check'); expect('moves: check passes', c && c.ok, JSON.stringify(c));
  await shot('moves'); await fits('moves'); await dash('moves');
  await call('retry'); await times('[data-d="1"]', 3); await click('[data-go="-1"]'); await times('[data-d="-1"]', 4); await click('[data-go="-1"]');
  c = await call('check'); expect('moves: −6 by −5 then −1 is refused', c && !c.ok && /Every move should be −2\. Start again and make 3 moves of −2\./.test(c.msg), JSON.stringify(c));
  await call('retry'); await click('[data-d="1"]'); await click('[data-go="1"]'); await click('[data-go="1"]'); await click('[data-go="1"]');
  c = await call('check'); expect('moves: +2 three times is the wrong way', c && !c.ok && /Every move should be −2/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  c = await call('check'); expect('moves: reveal makes the three moves', c && c.ok && (await head()) === '0 − 2 − 2 − 2 = −6', JSON.stringify(c) + (await head()));

  /* numline, pick in quarters: fractions and decimals */
  await mount('numline', { min: -3, max: 3, snap: 0.25, mode: 'pick', targets: [{ v: -1.5, label: '−1.5' }, { v: 0.75, label: '¾' }, { v: -2.25, label: '−2¼' }] });
  expect('quarters: asks for −1.5', (await head()) === 'Place −1.5', await head());
  await tapAt(1.5, -3, 3);
  expect('quarters: 1.5 for −1.5 is the other side of 0', /That is 1\.5, on the other side of 0/.test(await note()), await note());
  await tapAt(-1.5, -3, 3);
  expect('quarters: −1.5 placed', (await head()) === 'Place ¾', await head());
  await times('[data-d="1"]', 9);
  expect('quarters: the stepper moves in quarters', (await text('.iw-val')) === '0.75', await text('.iw-val'));
  await click('[data-put]');
  await tapAt(-2.25, -3, 3);
  c = await call('check'); expect('quarters: all three placed', c && c.ok, JSON.stringify(c) + (await note()));
  await shot('quarters'); await fits('quarters'); await dash('quarters');
  await mount('numline', { min: -2, max: 4, points: [{ v: -1.5, label: '−1.5' }, { v: Math.SQRT2, label: '√2' }, { v: Math.PI, label: 'π' }], static: true });
  expect('real: √2 and π marked', /√2/.test(await svgText()) && /π/.test(await svgText()), await svgText());
  await shot('real'); await fits('real'); await dash('real');

  /* numline, show: the figures of the lesson */
  await mount('numline', { min: -4, max: 4, points: [{ v: 2, label: 'you' }], static: true });
  expect('show: no controls and no heading', !(await p.$('#mt-host button')) && !(await p.$('#mt-host .iw-head')) && !(await p.$('#mt-host .nw-note')));
  expect('show: the point is labelled', /you/.test(await svgText()), await svgText());
  await shot('show-lift'); await fits('show lift'); await dash('show lift');
  await mount('numline', { min: -20, max: 30, every: 10, points: [{ v: -18 }, { v: 30 }], static: true });
  expect('show: −18 and 30 labelled, every 10 on the axis', /−18/.test(await svgText()) && /−20/.test(await svgText()) && /30/.test(await svgText()), await svgText());
  await shot('show-freezer'); await fits('show freezer');
  await mount('numline', { min: -10, max: 2, points: [{ v: -8 }, { v: -3 }], static: true });
  await fits('show two'); await dash('show two');
  c = await call('check'); expect('show: check passes', c && c.ok && (await call('ready')) === true, JSON.stringify(c));

  /* counters: a figure */
  await mount('counters', { pos: 3, neg: 1, static: true });
  expect('counters fig: no buttons', !(await p.$('#mt-host button')));
  expect('counters fig: value and summary', (await head()) === 'Value 2' && (await note()) === '3 positive, 1 negative: 1 zero pair cancels.', (await head()) + ' | ' + (await note()));
  expect('counters fig: one zero pair drawn', (await p.$$('#mt-host .zp')).length === 1);
  await shot('fig'); await fits('counters figure'); await dash('counters figure');

  /* counters: make −2 with 6 counters */
  const GOAL = { start: 0, goal: { value: -2, total: 6 } };
  await mount('counters', GOAL);
  expect('goal: empty at the start', (await head()) === 'Value 0' && /No counters/.test(await svgText()), (await head()) + ' | ' + (await svgText()));
  expect('goal: not ready before a move', (await call('ready')) === false);
  await act('addm', 2);
  c = await call('check'); expect('goal: −2 with 2 counters names the count', c && !c.ok && /with 2 counters, not 6\. A zero pair changes the count, not the value\./.test(c.msg), JSON.stringify(c));
  await act('pair');
  expect('goal: a zero pair keeps the value', /the value stays −2/.test(await note()), await note());
  await act('add1');
  expect('goal: +1 makes a zero pair with a −1', /It makes a zero pair with a −1/.test(await note()) && (await head()) === '0 + (−2) + 1 = −1', (await note()) + ' | ' + (await head()));
  c = await call('check'); expect('goal: value −1 is wrong', c && !c.ok && /worth −1, not −2/.test(c.msg), JSON.stringify(c));
  await act('addm');
  c = await call('check'); expect('goal: two +1 and four −1 pass', c && c.ok, JSON.stringify(c));
  expect('goal: two zero pairs drawn', (await p.$$('#mt-host .zp')).length === 2);
  await shot('goal'); await fits('goal'); await dash('goal');
  await act('reset');
  expect('goal: Start again', (await head()) === 'Value 0' && (await note()) === 'Back to the start.', (await head()) + ' | ' + (await note()));
  await call('reveal');
  c = await call('check'); expect('goal: reveal makes it', c && c.ok, JSON.stringify(c));

  /* counters: 3 + (−5) */
  const ADD = { start: 3, task: { op: 'add', sign: -1, count: 5 } };
  await mount('counters', ADD);
  expect('add: starts at 3', (await head()) === 'Value 3' && (await note()) === '3 positive, 0 negative.', (await head()) + ' | ' + (await note()));
  await act('addm', 5);
  expect('add: 3 + (−5) = −2', (await head()) === '3 + (−5) = −2' && /5 negative counters, 3 zero pairs, worth −2/.test(await p.$eval('#mt-host svg', (e) => e.getAttribute('aria-label'))), await head());
  c = await call('check'); expect('add: check passes', c && c.ok, JSON.stringify(c));
  expect('add: changed each time', (await changed()) === 5, await changed());
  await shot('add'); await fits('add'); await dash('add');
  await act('reset'); await act('addm', 4);
  c = await call('check'); expect('add: four is too few', c && !c.ok && /You added 4\. The question asks you to add 5 −1 counters\./.test(c.msg), JSON.stringify(c));
  await act('reset'); await act('take1', 5);
  c = await call('check'); expect('add: taking away +1s is the wrong way', c && !c.ok && /only add 5 −1 counters/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  c = await call('check'); expect('add: reveal', c && c.ok && (await head()) === '3 + (−5) = −2', JSON.stringify(c) + (await head()));

  /* counters: 2 − (−3) */
  const TAKE = { start: 2, task: { op: 'take', sign: -1, count: 3 } };
  await mount('counters', TAKE);
  await act('takem');
  expect('take: none to take says add a zero pair', /There is no −1 counter to take away\. Add a zero pair first/.test(await note()) && (await p.$('#mt-host .nw-note.bad')), await note());
  expect('take: nothing changed on a refused take', (await head()) === 'Value 2', await head());
  await act('pair', 3);
  expect('take: three zero pairs, still 2', (await head()) === 'Value 2' && (await note()) === 'You added a zero pair, a +1 and a −1 worth 0: the value stays 2.', (await head()) + ' | ' + (await note()));
  await act('takem');
  expect('take: taking a −1 leaves its partner', /leaving its \+1 partner behind: the value goes up by 1/.test(await note()) && !!(await p.$('#mt-host .gone')), await note());
  await act('takem', 2);
  expect('take: 2 − (−3) = 5', (await head()) === '2 − (−3) = 5', await head());
  c = await call('check'); expect('take: check passes', c && c.ok, JSON.stringify(c));
  await shot('take'); await fits('take'); await dash('take');
  await act('reset'); await act('add1', 3);
  c = await call('check'); expect('take: adding +3 is not taking away −3', c && !c.ok && /only take away 3 −1 counters/.test(c.msg), JSON.stringify(c));
  await call('reveal');
  c = await call('check'); expect('take: reveal adds the zero pairs it needs', c && c.ok && (await head()) === '2 − (−3) = 5', JSON.stringify(c) + (await head()));

  /* counters: −1 − 4, the most counters a lesson asks for */
  await mount('counters', { start: -1, task: { op: 'take', sign: 1, count: 4 } });
  await act('pair', 4); await act('take1', 4);
  expect('take +1: −1 − 4 = −5', (await head()) === '−1 − 4 = −5', await head());
  c = await call('check'); expect('take +1: check passes', c && c.ok, JSON.stringify(c));
  await shot('take-plus'); await fits('take plus'); await dash('take plus');
  // the cap
  await act('pair', 7);
  expect('cap: −1 counters stop at 12', (await disabled('[data-a="addm"]')) && (await disabled('[data-a="pair"]')) && !(await disabled('[data-a="add1"]')));
  await fits('cap');

  /* rounder: pick the value it rounds to */
  const pickR = async (which) => click(`[data-c="${which}"]`);
  await mount('rounder', { value: '45312', nearest: 1000 });
  expect('round: heading and question', (await head()) === '45 312 to the nearest thousand' && /Is 45 312 nearer 45 000 or 46 000\?/.test(await note()), (await head()) + ' | ' + (await note()));
  expect('round: halfway mark drawn', /45 500/.test(await svgText()) && /halfway/.test(await svgText()), await svgText());
  expect('round: not ready before a choice', (await call('ready')) === false);
  await pickR('hi');
  expect('round: a choice is pressed and counts', (await p.$eval('#mt-host [data-c="hi"]', (e) => e.getAttribute('aria-pressed'))) === 'true' && (await changed()) === 1);
  c = await call('check'); expect('round: 46 000 is wrong, with a pointer to the halfway mark', c && !c.ok && /Look at the digit after the thousands digit\. Is 45 312 past the halfway mark, 45 500\?/.test(c.msg), JSON.stringify(c));
  await call('retry'); await pickR('lo');
  c = await call('check'); expect('round: 45 000 passes and gives the reason', c && c.ok && (await head()) === '45 312 = 45 000 to the nearest thousand' && /The digit after the thousands digit is 3, which is less than 5, so it rounds down to 45 000\./.test(await note()), JSON.stringify(c) + (await head()) + (await note()));
  await shot('round-near'); await fits('round nearest'); await dash('round nearest');
  await mount('rounder', { value: '2.996', dp: 2 });
  expect('round: 2.996 lies between 2.99 and 3.00', /2\.99/.test(await svgText()) && /3\.00/.test(await svgText()) && /2\.995/.test(await svgText()), await svgText());
  await call('reveal');
  c = await call('check'); expect('round: reveal rounds 2.996 up to 3.00', c && c.ok && (await head()) === '2.996 = 3.00 to 2 decimal places' && /is 6, which is 5 or more, so it rounds up to 3\.00/.test(await note()), JSON.stringify(c) + (await head()) + (await note()));
  await shot('round-dp'); await fits('round dp'); await dash('round dp');
  await mount('rounder', { value: '0.00407', sf: 2, static: true });
  expect('round fig: 0.00407 to 2 significant figures', (await head()) === '0.00407 = 0.0041 to 2 significant figures' && !(await p.$('#mt-host button')) && /0\.0040/.test(await svgText()), (await head()) + ' | ' + (await svgText()));
  await shot('round-sf'); await fits('round sf'); await dash('round sf');
  await mount('rounder', { value: '45678', sf: 2 });
  await pickR('hi');
  c = await call('check'); expect('round: 45 678 to 2 sf is 46 000', c && c.ok, JSON.stringify(c));
  await mount('rounder', { value: '7.449', dp: 1 });
  await pickR('hi');
  c = await call('check'); expect('round: 7.449 to 1 dp is not 7.5', c && !c.ok && /halfway mark, 7\.45\?/.test(c.msg), JSON.stringify(c));
  // free
  await mount('rounder', { value: '3.14159265', sf: 3 }, { free: true });
  expect('round free: π to 3 sf', (await head()) === '3.14159265 = 3.14 to 3 significant figures', await head());
  await click('[data-d="1"]');
  expect('round free: 4 sf rounds up', (await head()) === '3.14159265 = 3.142 to 4 significant figures' && /is 5, which is 5 or more, so it rounds up to 3\.142/.test(await note()), (await head()) + ' | ' + (await note()));
  await click('[data-k="dp"]');
  expect('round free: 4 dp', (await head()) === '3.14159265 = 3.1416 to 4 decimal places', await head());
  for (let i = 0; i < 10 && !(await disabled('[data-d="-1"]')); i++) await click('[data-d="-1"]');
  expect('round free: 0 dp is 3, and the stepper stops', (await head()) === '3.14159265 = 3 to the nearest whole number' && /after the units digit is 1/.test(await note()) && (await disabled('[data-d="-1"]')), await head());
  await shot('round-free'); await fits('round free'); await dash('round free');
  for (let i = 0; i < 12 && !(await disabled('[data-d="1"]')); i++) await click('[data-d="1"]');
  expect('round free: the most places is 7 dp', (await head()) === '3.14159265 = 3.1415927 to 7 decimal places' && (await disabled('[data-d="1"]')), await head());
  await fits('round free long');

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
