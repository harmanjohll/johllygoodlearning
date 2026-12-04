// After finishing an investigation, press "Back to the topic": is a draft left behind?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto('http://localhost:8780/secondary/index.html#/');
  await p.waitForSelector('#view');
  // start on the last screen of a finished-in-all-but-name draft
  await p.evaluate(() => { const inv = Studio.TOPICS['m-num'].investigations.find((x) => x.id === 'fold'); localStorage.setItem('jgl.sec', JSON.stringify({ inquiry: { 'draft:m-num/fold': { i: inv.screens.length - 1, lab: { data: [{ x: 0, y: 1, th: 0.1 }], next: 'What happens to the area?' } } } })); });
  await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html#/i/m-num/fold');
  await p.waitForSelector('.ls-screen'); await p.waitForTimeout(200);
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(150); // Check (next question)
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(300); // Finish
  const mid = await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('jgl.sec')).inquiry; return { done: !!d['m-num/fold'], draft: d['draft:m-num/fold'] }; });
  await p.click('.ls-acts .btn.main'); await p.waitForTimeout(300); // Back to the topic
  const after = await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('jgl.sec')).inquiry; return { done: !!d['m-num/fold'], draft: d['draft:m-num/fold'], hash: location.hash, card: (document.querySelector('a.iq-card[href="#/i/m-num/fold"] .go') || {}).textContent }; });
  console.log(JSON.stringify({ mid, after }));
  await b.close();
})();
