// Phone and desktop screenshots of every page, plus horizontal overflow check. See README.md.
const { chromium, S, BASE, newPage } = require('./common.cjs');
(async () => {
  const browser = await chromium.launch();
  const vp = { width: 390, height: 844 };
  const errs = [];
  for (const g of ['happy-elements', 'happy-organic', 'precipitate-pursuit', 'reactivity-bridge']) {
    const p = await newPage(browser, { viewport: vp });
    await p.goto(BASE + g + '/index.html');
    if (g === 'happy-elements') await p.screenshot({ path: `${S}/phone-lobby.png` });
    await p.fill('#sg-name', 'Alexey');
    await p.click('text=Play solo');
    await p.waitForTimeout(2500);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await p.screenshot({ path: `${S}/phone-${g}.png` });
    errs.push([g, overflow, p.errors]);
    await p.context().close();
  }
  for (const [n, url] of [['hub', BASE + 'index.html'], ['home', 'http://127.0.0.1:8765/index.html']]) {
    for (const w of [390, 1280]) {
      const p = await newPage(browser, { viewport: { width: w, height: w === 390 ? 844 : 900 } });
      await p.goto(url); await p.waitForTimeout(900);
      errs.push([n + w, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), p.errors]);
      await p.screenshot({ path: `${S}/${n}-${w}.png`, fullPage: n === 'home' && w === 1280 });
      await p.context().close();
    }
  }
  console.log(JSON.stringify(errs));
  await browser.close();
})();
