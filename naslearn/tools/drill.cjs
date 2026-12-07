// Drive the Drill through every kind: a miss on the first sum, then all right; check ranges, the end page, the Timer.
// Needs a static server on port 8790 from the repo root. node naslearn/tools/drill.cjs [width] [--dark]
const { chromium } = require('playwright');
const BASE = 'http://localhost:8790/naslearn/index.html';
const width = +(process.argv[2] || 390), dark = process.argv.includes('--dark');
const SYM = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, colorScheme: dark ? 'dark' : 'light' });
  const page = await ctx.newPage();
  const errors = [], problems = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(BASE);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('jgl.naslearn', JSON.stringify({ me: { openAll: true, sound: false } })); });
  await page.reload();
  const qText = () => page.evaluate(() => { const q = document.querySelector('.drl-q'); return q ? q.innerText : null; });
  const ended = () => page.evaluate(() => !!document.querySelector('.drl-end'));
  async function type(n) { for (const d of String(n)) await page.click(`.q-pad [data-d="${d}"]`); await page.click('.q-pad [data-d="ok"]'); }
  async function waitNext(prev) {
    for (let k = 0; k < 60; k++) {
      await page.waitForTimeout(100);
      if (await ended()) return null;
      const t = await qText();
      if (t && /\?\s*$/.test(t) && t !== prev) return t;
    }
    // the same text may come back after a miss only once other sums sit between, so a stall is a problem
    problems.push(`stalled after ${prev}`); return null;
  }
  async function drill(op, picks, timed, n = 10) {
    const label = `${op}:${picks.join(',')}${timed ? ' timed' : ''}`;
    await page.goto(BASE + '#/s/maths'); await page.waitForTimeout(150); await page.goto(BASE + '#/d'); await page.waitForSelector('.drl-pick');
    await page.click(`[data-op="${op}"]`);
    // clear multi picks, then pick
    for (const b of await page.$$('[data-v][aria-pressed="true"]')) await b.click();
    for (const v of picks) await page.click(`[data-v="${v}"]`);
    await page.click(`[data-n="${n}"]`);
    const on = await page.getAttribute('[data-timer]', 'aria-checked');
    if ((on === 'true') !== timed) await page.click('[data-timer]');
    await page.click('[data-start]');
    await page.waitForSelector('.drl-q');
    if (timed && !(await page.$('[data-clock]'))) problems.push(`${label}: no clock with the Timer on`);
    if (!timed && (await page.$('[data-clock]'))) problems.push(`${label}: clock shown with the Timer off`);
    let t = await qText(), first = true, seen = [], missed = null, steps = 0;
    while (t && steps++ < 60) {
      const m = t.match(/^(\d+) ([+−×÷]) (\d+) =/);
      if (!m) { problems.push(`${label}: odd sum "${t}"`); break; }
      const a = +m[1], s = m[2], b = +m[3], ans = SYM[s](a, b);
      seen.push([a, s, b, ans]);
      if (first) { missed = `${a} ${s} ${b}`; await type(ans + 1); first = false;
        await page.waitForTimeout(200);
        const shown = await page.evaluate(() => document.querySelector('.drl-q').innerText);
        if (!shown.includes(String(ans))) problems.push(`${label}: miss did not show the answer (${shown})`);
      } else await type(ans);
      t = await waitNext(t);
    }
    await page.waitForSelector('.drl-end', { timeout: 5000 }).catch(() => problems.push(`${label}: no end page`));
    const end = await page.evaluate(() => document.querySelector('.drl-end') ? document.querySelector('.drl-end').innerText : '');
    if (!end.includes(`${n - 1} of ${n} right first time`)) problems.push(`${label}: end page says ${end.split('\n').slice(0, 3).join(' / ')}`);
    if (!end.includes(missed)) problems.push(`${label}: missed fact ${missed} not listed`);
    if (timed && !/You took/.test(end)) problems.push(`${label}: no time on end page`);
    if (!timed && /You took|best/i.test(end)) problems.push(`${label}: time shown with the Timer off`);
    if (seen.length !== n + 1) problems.push(`${label}: ${seen.length} sums asked, expected ${n + 1}`);
    // ranges
    for (const [a, s, b, ans] of seen) {
      const bad = (w) => problems.push(`${label}: ${a} ${s} ${b} = ${ans} ${w}`);
      if (!Number.isInteger(ans) || ans < 0) bad('not a whole number');
      if (op === 'mul' && !(picks.includes(a) || picks.includes(b))) bad('not from the tables');
      if (op === 'mul' && (Math.min(a, b) < 1 || Math.max(a, b) > 10)) bad('outside 1 to 10');
      if (op === 'div' && (!picks.includes(b) || ans < 1 || ans > 10)) bad('outside the table');
      if (op === 'add' || op === 'sub') {
        const r = picks[0], big = op === 'add' ? ans : a;
        if (r === 10 && big > 10) bad('past 10');
        if (r === 20 && (big < 11 || big > 20)) bad('not 11 to 20');
        if (r === 100 && (a < 11 || a > 99 || b < 11 || b > 99 || big > 99)) bad('not 11 to 99');
        if (r === 1000 && (a < 100 || b < 100 || big > 999)) bad('not in the hundreds');
      }
    }
    return label;
  }
  const runs = [];
  for (const v of [10, 20, 100, 1000]) { runs.push(['add', [v]]); runs.push(['sub', [v]]); }
  for (const v of [2, 3, 4, 5, 6, 7, 8, 9, 10]) { runs.push(['mul', [v]]); runs.push(['div', [v]]); }
  runs.push(['mul', [4, 7, 9]]); runs.push(['div', [3, 6]]);
  for (const [op, picks] of runs) await drill(op, picks, false);
  await drill('mul', [9], true); await drill('add', [100], true, 20); await drill('div', [3, 6], true);
  // picker look: notes under the range buttons
  await page.goto(BASE + '#/s/maths'); await page.waitForTimeout(150); await page.goto(BASE + '#/d'); await page.waitForSelector('.drl-pick'); await page.click('[data-op="add"]');
  const notes = await page.$$eval('[data-v] span:not([data-best])', (s) => s.map((x) => x.textContent));
  console.log('add notes:', notes.join(' | '));
  await page.screenshot({ path: `${require('os').tmpdir()}/drill-pick-${width}${dark ? 'd' : ''}.png`, fullPage: true });
  const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  if (over) problems.push('picker: horizontal overflow');
  console.log(`drilled ${runs.length + 3} rounds at ${width}${dark ? ' dark' : ''}`);
  console.log(problems.length ? problems.join('\n') : 'No problems found.');
  console.log(errors.length ? errors.join('\n') : 'No console errors.');
  await browser.close();
})();
