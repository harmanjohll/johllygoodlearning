// Offline play: save everything from the Game Night hub, go offline, and check games still open and start.
// Also checks the study apps (lab) are not controlled by the games' service worker.
const { chromium } = require('playwright');
const SITE = process.env.SG_SITE || 'http://127.0.0.1:8765/';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
  const errors = [];
  ctx.on('page', p => p.on('pageerror', e => errors.push(p.url() + ': ' + e.message)));
  const page = await ctx.newPage();
  await page.goto(SITE + 'gamenight/index.html');
  await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller || false, null, { timeout: 15000 }).catch(async () => { await page.reload(); });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  await page.click('[data-save]');
  await page.waitForFunction(() => /Saved/.test(document.querySelector('[data-status]').textContent), null, { timeout: 120000 });
  const status = await page.textContent('[data-status]');
  const cached = await page.evaluate(async () => (await (await caches.open('jgl-play-v1')).keys()).length);

  await ctx.setOffline(true);
  const results = {};
  const check = async (path, fn) => {
    const p = await ctx.newPage();
    try {
      await p.goto(SITE + path, { timeout: 20000 });
      results[path] = await fn(p);
    } catch (e) { results[path] = 'FAIL ' + e.message.slice(0, 120); }
    await p.close();
  };
  const startSolo = async p => {
    await p.waitForSelector('#sg-name', { timeout: 10000 });
    await p.fill('#sg-name', 'Offline');
    await p.locator('.sg-card .sg-btn').first().click();
    await p.waitForTimeout(1500);
    return (await p.evaluate(() => document.querySelector('.sg-overlay').hidden)) ? 'started offline' : 'overlay still open';
  };
  await check('gamenight/', async p => (await p.textContent('h1')).trim());
  await check('gamenight/charades/index.html', startSolo);
  await check('gamenight/four-in-a-row/index.html', startSolo);
  await check('gamenight/spot-the-spy/index.html', startSolo);
  await check('sciencegames/happy-elements/index.html', startSolo);
  await check('sciencegames/reactivity-bridge/index.html', startSolo);
  await check('geogames/index.html', async p => { await p.waitForSelector('.hero-cta', { timeout: 15000 }); return 'GeoGames home with map data'; });
  await check('geogames/live/index.html?join=ABCD', async p => { await p.waitForSelector('#sg-name', { timeout: 10000 }); return 'lobby opens'; });
  await check('gamenight/not-a-page.html', async p => (await p.textContent('h1')).trim());
  await ctx.setOffline(false);
  const lab = await ctx.newPage();
  await lab.goto(SITE + 'lab/index.html');
  const labControlled = await lab.evaluate(() => !!navigator.serviceWorker.controller);
  console.log(JSON.stringify({ status, cached, results, labControlled, errors }, null, 1));
  await browser.close();
  const bad = Object.values(results).some(v => /FAIL|overlay still open/.test(v)) || labControlled || errors.length;
  if (bad) { console.error('FAILED'); process.exit(1); }
  console.error('offline checks passed');
})().catch(e => { console.error(e); process.exit(1); });
