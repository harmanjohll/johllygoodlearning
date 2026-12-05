// Screenshot NasLearn pages. Needs a static server on port 8790 from the repo root.
// node naslearn/tools/pages.cjs <width> [--dark] [--fresh] name=#/hash ...
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const args = process.argv.slice(2);
const width = +args[0]; const dark = args.includes('--dark'); const fresh = args.includes('--fresh');
const OUT = process.env.SHOTS || path.join(require('os').tmpdir(), 'naslearn-shots'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, colorScheme: dark ? 'dark' : 'light' });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8790/naslearn/index.html');
  if (fresh) { await p.evaluate(() => localStorage.clear()); }
  else {
    // a believable middle state: some lessons done, a streak, a few badges
    await p.evaluate(() => {
      const d = (k) => { const x = new Date(); x.setDate(x.getDate() - k); return Studio.isoDay(x); };
      const st = { me: { sound: false, name: 'Nas' }, lessons: { 'm-1000/hto': { done: '2026-12-01', stars: 3 }, 'm-1000/value': { done: '2026-12-02', stars: 2 }, 'e-sent/whole': { done: '2026-12-03', stars: 3 } },
        effort: { days: { [d(0)]: 6, [d(1)]: 5, [d(3)]: 7, [d(4)]: 4 } }, log: { days: { [d(0)]: { lessons: 1, maths: 1 } } }, count: { fixed: 6, said: 2 }, badges: { first: d(3), fixer: d(1) } };
      localStorage.setItem('jgl.naslearn', JSON.stringify(st));
    });
  }
  for (const a of args.slice(1).filter((x) => x.includes('='))) {
    const [name, hash] = a.split('=');
    await p.evaluate((h) => { location.hash = h; }, hash); await p.reload(); await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(OUT, `pg-${name}-${width}${dark ? '-dark' : ''}.png`), fullPage: true });
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (over) console.log(`${name}: horizontal overflow`);
  }
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'no errors');
  await b.close();
})();
