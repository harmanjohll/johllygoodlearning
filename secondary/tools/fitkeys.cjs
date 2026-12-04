// The line of best fit with the keyboard alone: focus each end, move it with the arrow keys, check.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const errs = [], issues = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
  // the candle behind the glass, on its line of best fit screen, with five readings
  await p.evaluate(() => {
    const inv = Studio.TOPICS['p-light'].investigations.find((x) => x.id === 'ghost');
    const k = inv.screens.findIndex((s) => s.type === 'fitline');
    localStorage.setItem('jgl.sec', JSON.stringify({ inquiry: { 'draft:p-light/ghost': { i: k, lab: { data: [4, 8, 12, 16, 20].map((x) => ({ x, y: x })), predict: 1 } } } }));
  });
  await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html#/i/p-light/ghost');
  await p.waitForSelector('.iq-fit'); await p.waitForTimeout(200);
  const val = (k) => p.$eval(`.iq-fit [data-h="${k}"]`, (g) => +g.getAttribute('aria-valuenow'));
  const a0 = await val('a'), b0 = await val('b');
  // tab until the left end has focus
  for (let t = 0; t < 12; t++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => document.activeElement && document.activeElement.dataset && document.activeElement.dataset.h === 'a')) break; }
  if (!(await p.evaluate(() => document.activeElement.dataset.h === 'a'))) issues.push('the left end cannot be reached with Tab');
  // ends at 4 and 20; the ruler starts flat at the mean, 12. Steps are a quarter of a minor division (0.5 cm).
  for (let t = 0; t < Math.round((a0 - 4) / 0.5); t++) await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Tab');
  if (!(await p.evaluate(() => document.activeElement.dataset.h === 'b'))) issues.push('Tab does not move to the right end');
  for (let t = 0; t < Math.round((20 - b0) / 0.5); t++) await p.keyboard.press('ArrowUp');
  const a1 = await val('a'), b1 = await val('b');
  if (Math.abs(a1 - 4) > 0.01 || Math.abs(b1 - 20) > 0.01) issues.push(`ends did not reach 4 and 20: ${a1}, ${b1}`);
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150);
  const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText.replace(/\n/g, ' '));
  if (!/Correct/.test(fb)) issues.push('a line set with the keyboard was not accepted: ' + fb);
  const fit = await p.evaluate(() => Studio._now.lab.fit);
  console.log(JSON.stringify({ start: [a0, b0], end: [a1, b1], fit, fb: fb.slice(0, 60), issues, errs }));
  await b.close();
})();
