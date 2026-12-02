// Solo playthroughs of all four games against computer players. See README.md.
const { chromium, S, BASE, newPage } = require('./common.cjs');
(async () => {
  const browser = await chromium.launch();
  const results = [];
  // ---- Happy Family (both editions) ----
  for (const [dir, diff, players] of [['happy-elements','beginner'],['happy-elements','advanced'],['happy-organic','intermediate','6']]) {
    const page = await newPage(browser, { fast: 0.05 });
    await page.goto(BASE + dir + '/index.html');
    await page.fill('#sg-name', 'Alexey');
    await page.selectOption('#sg-opt-difficulty', diff);
    if (players) await page.selectOption('#sg-opt-players', players);
    await page.click('text=Play solo');
    await page.waitForSelector('.my-seat .hand .card');
    let asks = 0, over = false;
    for (let i = 0; i < 400 && !over; i++) {
      over = await page.evaluate(() => /GAME OVER/.test(document.getElementById('log').textContent));
      if (over) break;
      const btn = await page.$('#ask-button:not([disabled])');
      if (btn && await btn.isVisible()) {
        if (diff === 'advanced') {
          // ask for a card someone else may hold: first card of my most common group's missing member is unknown, so type a valid pair
          await page.fill('#element-input', i % 2 ? 'sodium' : 'Chlorine');
          await page.fill('#group-input', i % 2 ? '1' : '17');
        }
        await btn.click(); asks++;
      }
      await page.waitForTimeout(60);
    }
    const seats = await page.$$eval('.player-seat', n => n.length);
    const log = await page.evaluate(() => [...document.querySelectorAll('#log p')].slice(-3).map(p => p.textContent));
    await page.screenshot({ path: `${S}/solo-${dir}-${diff}.png` });
    console.error(dir, diff, 'done'); results.push({ game: dir, diff, seats, asks, over, last: log, errors: page.errors });
    await page.context().close();
  }
  // ---- Precipitate Pursuit ----
  {
    const page = await newPage(browser, { fast: 0.05 });
    await page.goto(BASE + 'precipitate-pursuit/index.html');
    await page.fill('#sg-name', 'Alexey');
    await page.click('text=Play solo');
    await page.waitForSelector('#slot-0-hand .card');
    let actions = 0, over = false, formed = 0, sabot = 0;
    const until = Date.now() + 240000; // the 7 second confirm countdown runs in real time
    for (let i = 0; Date.now() < until && !over; i++) {
      over = await page.evaluate(() => /GAME OVER/.test(document.getElementById('log').textContent));
      if (over) break;
      await page.evaluate(() => { const m = document.getElementById('message-modal'); if (!m.classList.contains('hidden')) document.getElementById('modal-close-button').click(); });
      if (await page.evaluate(() => { const b = document.getElementById('sabotage-button'); if (!b.disabled) { b.click(); return true; } return false; })) sabot++;
      if (!(await page.isDisabled('#form-set-button'))) {
        // try to select a valid set from my hand using the alt text
        const picked = await page.evaluate(() => {
          const cards = [...document.querySelectorAll('#slot-0-hand .card')];
          const alts = cards.map(c => c.querySelector('img').alt);
          const need = { 'Ca2+':2,'Zn2+':2,'Pb2+':2,'Al3+':3,'Fe2+':2,'Fe3+':3,'Cu2+':2 };
          const oh = alts.map((a,i)=>a==='OH-'?i:-1).filter(i=>i>=0);
          const ci = alts.findIndex(a => need[a] && oh.length >= need[a]);
          if (ci < 0) return 0;
          [ci, ...oh.slice(0, need[alts[ci]])].forEach(i => cards[i].click());
          return 1;
        });
        if (picked) { await page.evaluate(() => document.getElementById('form-set-button').click()); formed++; } else await page.evaluate(() => document.getElementById('skip-turn-button').click());
        actions++;
      }
      await page.waitForTimeout(80);
    }
    const tags = await page.$$eval('.player-name-tag', n => n.map(x => x.textContent));
    await page.screenshot({ path: `${S}/solo-precipitate.png` });
    results.push({ game: 'precipitate', actions, formed, sabot, over, tags, last: await page.evaluate(() => [...document.querySelectorAll('#log p')].slice(-3).map(p => p.textContent)), modal: await page.textContent('#modal-text'), errors: page.errors });
    await page.context().close();
  }
  // ---- Reactivity Bridge ----
  for (const diff of ['beginner', 'advanced']) {
    const page = await newPage(browser, { fast: 0.05 });
    await page.goto(BASE + 'reactivity-bridge/index.html');
    await page.fill('#sg-name', 'Alexey');
    await page.selectOption('#sg-opt-difficulty', diff);
    await page.click('text=Play solo');
    await page.waitForSelector('#bench-south .card');
    let plays = 0, bids = 0, over = false, notes = 0;
    for (let i = 0; i < 500 && !over; i++) {
      over = await page.evaluate(() => /wins|tie|contract/.test(document.getElementById('table-text').textContent) && !/leads/.test(document.getElementById('table-text').textContent));
      if (over) break;
      if (await page.isVisible('#player-bid-controls button')) { await page.click('#player-bid-controls .pass-btn'); bids++; }
      else if (await page.evaluate(() => document.querySelector('#slot-south').classList.contains('turn'))) {
        const n = await page.$$eval('#bench-south .card', c => c.length);
        await page.click(`#bench-south .card >> nth=${i % Math.max(n,1)}`).catch(() => {});
        plays++;
      }
      await page.waitForTimeout(60);
    }
    const hiddenOthers = await page.$$eval('#bench-north .card', c => c.filter(x => x.alt === 'back').length);
    await page.screenshot({ path: `${S}/solo-bridge-${diff}.png` });
    results.push({ game: 'bridge', diff, plays, bids, over, table: await page.textContent('#table-text'), tricks: await page.$$eval('#trick-history div', d => d.length), hiddenOthers, errors: page.errors });
    await page.context().close();
  }
  console.log(JSON.stringify(results, null, 1));
  await browser.close();
  const bad = results.filter(r => r.errors.length || !r.over);
  if (bad.length) { console.error('FAILED:', bad.map(r => r.game + ' ' + (r.diff || '')).join(', ')); process.exit(1); }
  console.error('all solo games finished cleanly');
})().catch(e => { console.error(e); process.exit(1); });
