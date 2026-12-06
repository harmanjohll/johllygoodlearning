// Drive the pst-card by hand with real clicks.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8790/naslearn/index.html');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('jgl.naslearn', JSON.stringify({ me: { openAll: true, sound: false } })); });
  const note = () => p.textContent('.pst-note');
  const card = () => p.evaluate(() => document.querySelector('.pst-when').textContent + ': ' + document.querySelector('.pst-word').textContent);
  const fb = () => p.textContent('.ls-fbwrap');
  const tap = async (a) => { await p.click(`.pst-act[data-a="${a}"]`); console.log(`  [${a}] ${await card()} | ${await note()}`); };
  const main = async () => { const t = await p.textContent('.ls-acts .btn.main'); await p.click('.ls-acts .btn.main'); return t; };
  const lesson = async (l, k) => { await p.evaluate((h) => { location.hash = h; }, `#/l/e-past/${l}`); await p.reload(); await p.waitForSelector('.ls-screen'); for (let i = 0; i < k; i++) { await p.evaluate(() => { Studio._now.ctl.reveal && Studio._now.ctl.reveal(); Studio._now.changed(); }); await main(); await main(); } };
  const disabled = () => p.$eval('.ls-acts .btn.main', (x) => x.disabled);

  console.log('walk card (ed/1):'); await lesson('ed', 0);
  console.log('  check disabled before a tap:', await disabled());
  await tap('d'); console.log('  check disabled after a refused tap:', await disabled());
  await tap('dbl'); await main(); console.log('  FB:', (await fb()).trim());
  await main(); await tap('new'); await tap('ied'); await tap('ed'); await main(); console.log('  FB:', (await fb()).trim());

  console.log('bake card (ed/4):'); await lesson('ed', 3);
  await tap('ed'); await main(); console.log('  FB:', (await fb()).trim()); await main();
  await tap('dbl'); await tap('r'); console.log('  disabled after Start again:', await disabled());
  await tap('d'); await main(); console.log('  FB:', (await fb()).trim());

  console.log('go card (new/1):'); await lesson('new', 0);
  await tap('ed'); await main(); console.log('  FB:', (await fb()).trim()); await main();
  await tap('d'); await tap('dbl'); await main(); console.log('  FB:', (await fb()).trim());
  console.log('  show me offered:', !!(await p.$('.ls-acts .btn.quiet')));
  await main(); await tap('new'); await main(); console.log('  FB:', (await fb()).trim());

  console.log('swim card (new/6):'); await lesson('new', 5);
  await tap('dbl'); await main(); console.log('  FB:', (await fb()).trim()); await main();
  await tap('new'); await main(); console.log('  FB:', (await fb()).trim());

  console.log('quiz cry card:'); await p.evaluate(() => { location.hash = '#/q/e-past'; }); await p.reload(); await p.waitForSelector('.ls-screen');
  for (let i = 0; i < 3; i++) { await p.evaluate(() => { Studio._now.ctl.reveal && Studio._now.ctl.reveal(); Studio._now.changed(); }); await main(); await main(); }
  await tap('ed'); await main(); console.log('  FB:', (await fb()).trim(), '|', await card());

  console.log('free board (play tab):'); await p.evaluate(() => { location.hash = '#/t/e-past/play'; }); await p.reload(); await p.waitForSelector('.pst-chip');
  for (const [w, acts] of [['hop', ['ed', 'dbl']], ['play', ['ied', 'ed']], ['cry', ['ed', 'ied']], ['go', ['ed', 'new']], ['bake', ['ed', 'd']], ['sit', ['dbl', 'new']]]) {
    await p.click(`.pst-chip[data-w="${w}"]`); for (const a of acts) await tap(a);
  }
  // keyboard: focus a button and press Enter
  await p.click('.pst-chip[data-w="stop"]'); await p.focus('.pst-act[data-a="dbl"]'); await p.keyboard.press('Enter'); console.log('  keyboard Enter:', await card(), '|', await note());
  const sizes = await p.$$eval('.pst-act,.pst-chip,.pst-again', (xs) => xs.map((x) => Math.round(x.getBoundingClientRect().height)));
  console.log('  smallest target height:', Math.min(...sizes));
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'no errors');
  await b.close();
})();
