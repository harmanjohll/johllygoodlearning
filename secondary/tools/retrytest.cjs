// Loading under trouble: a file that fails once must be fetched again by one quiet reload, with no note; a file that
// keeps failing must give the note after exactly one reload, naming it; a slow load shows "Opening the studio" until
// the page is drawn. usage: node retrytest.cjs [base]
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch();
  const issues = [], out = {};
  async function run(name, failTimes, delayMs) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    let fails = 0, loads = 0;
    p.on('framenavigated', (f) => { if (f === p.mainFrame()) loads++; });
    await ctx.route(/app\/topics\/b-eco\.js/, async (route) => {
      if (fails < failTimes) { fails++; return route.abort('connectionreset'); }
      if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
      return route.continue();
    });
    let bootSeen = false;
    if (delayMs) {
      p.goto(base + '#/t/b-eco/learn').catch(() => {});
      await p.waitForTimeout(Math.min(1500, delayMs / 2));
      bootSeen = await p.evaluate(() => /Opening the studio/.test(document.querySelector('#view').innerText)).catch(() => false);
      await p.waitForLoadState('load');
    } else {
      await p.goto(base + '#/t/b-eco/learn');
    }
    await p.waitForTimeout(1500);
    const s = await p.evaluate(() => ({
      alert: (document.querySelector('[role=alert]') || {}).textContent || '',
      view: document.querySelector('#view').innerText.trim().slice(0, 60).replace(/\n/g, ' '),
      boot: !!document.querySelector('[data-boot]'),
    }));
    out[name] = { fails, loads, bootSeen, ...s };
    await ctx.close();
    return out[name];
  }
  let r = await run('fails once', 1, 0);
  if (r.alert) issues.push('fails once: the note appeared: ' + r.alert);
  if (r.loads !== 2) issues.push(`fails once: ${r.loads} loads, expected 2 (one quiet reload)`);
  if (!/Ecology/.test(r.view)) issues.push('fails once: the topic did not open: ' + r.view);
  r = await run('keeps failing', 99, 0);
  if (!/Ecology/.test(r.alert)) issues.push('keeps failing: no note naming the topic: ' + r.alert);
  if (r.loads !== 2) issues.push(`keeps failing: ${r.loads} loads, expected 2 (one reload, then the note)`);
  if (r.boot) issues.push('keeps failing: "Opening the studio" left on the page under the note');
  r = await run('slow', 0, 3000);
  if (!r.bootSeen) issues.push('slow: "Opening the studio" not shown while the files arrived');
  if (r.boot || r.alert) issues.push('slow: page not drawn cleanly after a slow load');
  r = await run('clean', 0, 0);
  if (r.alert || r.boot || r.loads !== 1) issues.push('clean: ' + JSON.stringify(r));
  console.log(JSON.stringify({ out, issues, errs: [] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
