// Mount measrig alone, go to a cell, set a reading, screenshot. usage: node measshot.cjs <cell> [--dark]
const { chromium } = require('playwright');
(async () => {
  const cell = +process.argv[2] || 1, dark = process.argv.includes('--dark');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: dark ? 'dark' : 'light' })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8780/secondary/index.html#/');
  await p.waitForTimeout(300);
  await p.evaluate(() => { const v = document.querySelector('main') || document.body; v.innerHTML = '<div class="wrap page s-biology" style="padding:16px"><div id="host"></div></div>'; window.__r = Studio.rigs.measrig(document.getElementById('host'), {}, { changed() {}, lab: {}, free: false }); });
  const steps = await p.$$('.rg-ctl');
  for (let k = 1; k < cell; k++) await (await steps[0].$('.nw-step[data-d="1"]')).click();
  const t = Math.round((await p.evaluate((c) => Studio.msTrue(c), cell)) * 100);
  for (let k = 0; k < t; k++) await (await steps[1].$('.nw-step[data-d="1"]')).click();
  const r = await p.evaluate(() => window.__r.read());
  await (await p.$('#host')).screenshot({ path: `shots/inv/measrig-${cell}${dark ? '-dark' : ''}.png` });
  console.log(JSON.stringify({ r, errs }));
  await b.close();
})();
