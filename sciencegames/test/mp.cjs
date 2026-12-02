// Multiplayer tests: needs the local PeerJS server (peer-server.cjs) running. See README.md.
const { chromium, S, BASE, PEER, newPage } = require('./common.cjs');
const out = [];
const log = (...a) => { console.error(...a); };
async function host(browser, dir, name, opts = {}) {
  const p = await newPage(browser, { fast: 0.2, ...opts });
  await p.goto(`${BASE}${dir}/index.html?${PEER}`);
  await p.fill('#sg-name', name);
  if (opts.difficulty) await p.selectOption('#sg-opt-difficulty', opts.difficulty);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, dir, name, code, opts = {}) {
  const p = await newPage(browser, { fast: 0.2, ...opts });
  await p.goto(`${BASE}${dir}/index.html?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}
(async () => {
  const browser = await chromium.launch();

  const ONLY = process.argv[2];
  if (!ONLY || ONLY==='happy') /* ===== Happy Family: Periodic, 3 humans + 1 computer, with a drop and rejoin ===== */
  {
    const A = await host(browser, 'happy-elements', 'Dad');
    const B = await join(browser, 'happy-elements', 'Alexey', A.code, { viewport: { width: 390, height: 844 } });
    const C = await join(browser, 'happy-elements', 'Stasha', A.code);
    await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
    const lobbyB = await B.$$eval('.sg-seat-name', n => n.map(x => x.textContent));
    await A.click('text=Start game');
    await Promise.all([A, B, C].map(p => p.waitForSelector('.my-seat .hand .card')));
    const viewB = await B.evaluate(() => ({
      myName: document.querySelector('.my-seat .player-name').textContent,
      myFaces: [...document.querySelectorAll('.my-seat .hand img')].filter(i => i.alt !== 'card back').length,
      otherFaces: [...document.querySelectorAll('.hand.computer img')].filter(i => i.alt !== 'card back').length,
      seats: [...document.querySelectorAll('.player-name')].map(n => n.textContent),
    }));
    // Play until each human has asked at least once, by acting whenever it is their turn
    const asked = { A: 0, B: 0, C: 0 };
    for (let i = 0; i < 300 && (asked.A < 2 || asked.B < 2 || asked.C < 2); i++) {
      for (const [k, p] of Object.entries({ A, B, C })) {
        const clicked = await p.evaluate(() => { const b = document.getElementById('ask-button'); if (b && !b.disabled && b.offsetParent) { b.click(); return true; } return false; });
        if (clicked) asked[k]++;
      }
      await A.waitForTimeout(100);
    }
    const sameLog = await Promise.all([A, B].map(p => p.evaluate(() => [...document.querySelectorAll('#log p')].slice(-1)[0].textContent)));
    // Drop Stasha: host should keep going with the computer in her seat
    await C.close();
    await A.waitForFunction(() => /disconnected/.test(document.querySelector('.sg-toasts').textContent), null, { timeout: 25000 });
    await A.waitForFunction(() => /Stasha \(computer\)/.test(document.getElementById('table').textContent), null, { timeout: 5000 });
    // Alexey refreshes his tab and rejoins with the same code: seat restored
    await B.reload();
    await B.fill('#sg-name', 'Alexey');
    await B.click('.sg-join .sg-btn');
    await B.waitForSelector('.my-seat .hand .card', { timeout: 15000 });
    const rejoinName = await B.textContent('.my-seat .player-name');
    // A brand new device cannot join mid game
    const D = await newPage(browser, { fast: 0.2 });
    await D.goto(`${BASE}happy-elements/index.html?${PEER}&join=${A.code}`);
    await D.fill('#sg-name', 'Late');
    await D.click('.sg-join .sg-btn');
    await D.waitForSelector('.sg-error');
    const lateMsg = await D.textContent('.sg-error');
    await B.screenshot({ path: `${S}/mp-happy-B-phone.png` });
    await A.screenshot({ path: `${S}/mp-happy-A.png` });
    out.push({ test: 'happy-elements', code: A.code, lobbyB, viewB, asked, sameLog, rejoinName, lateMsg, errors: [...A.errors, ...B.errors, ...D.errors] });
    for (const p of [A, B, D]) await p.context().close();
    log('happy done');
  }

  if (!ONLY || ONLY==='precip') /* ===== Precipitate Pursuit: 2 humans, client acts and sabotages ===== */
  {
    const A = await host(browser, 'precipitate-pursuit', 'Dad');
    const B = await join(browser, 'precipitate-pursuit', 'Alexey', A.code);
    await A.click('text=Start');
    await Promise.all([A, B].map(p => p.waitForSelector('#slot-0-hand .card')));
    const tagsB = await B.$$eval('.player-name-tag', n => n.map(x => x.textContent));
    let bActs = 0, aActs = 0, bSab = 0, sawCountdownOnB = false;
    for (let i = 0; i < 400 && (bActs < 3 || aActs < 3); i++) {
      for (const [k, p] of [['A', A], ['B', B]]) {
        const r = await p.evaluate(() => {
          const m = document.getElementById('message-modal'); if (!m.classList.contains('hidden')) document.getElementById('modal-close-button').click();
          const sab = document.getElementById('sabotage-button'); let s = 0; if (!sab.disabled) { sab.click(); s = 1; }
          const form = document.getElementById('form-set-button');
          if (form.disabled) return { s, a: 0, cd: !!document.getElementById('countdown').textContent };
          const cards = [...document.querySelectorAll('#slot-0-hand .card')];
          const alts = cards.map(c => c.querySelector('img').alt);
          const need = { 'Ca2+':2,'Zn2+':2,'Pb2+':2,'Al3+':3,'Fe2+':2,'Fe3+':3,'Cu2+':2 };
          const oh = alts.map((a,i)=>a==='OH-'?i:-1).filter(i=>i>=0);
          const ci = alts.findIndex(a => need[a] && oh.length >= need[a]);
          if (ci >= 0) { [ci, ...oh.slice(0, need[alts[ci]])].forEach(i => cards[i].click()); form.click(); }
          else document.getElementById('skip-turn-button').click();
          return { s, a: 1, cd: false };
        });
        if (k === 'B') { bActs += r.a; bSab += r.s; if (r.cd) sawCountdownOnB = true; } else aActs += r.a;
      }
      await A.waitForTimeout(120);
    }
    await B.screenshot({ path: `${S}/mp-precip-B.png` });
    const logs = await Promise.all([A, B].map(p => p.evaluate(() => [...document.querySelectorAll('#log p')].map(x => x.textContent).filter(t => /Alexey/.test(t)).slice(0, 4))));
    out.push({ test: 'precipitate', tagsB, aActs, bActs, bSab, sawCountdownOnB, alexeyLines: logs, errors: [...A.errors, ...B.errors] });
    for (const p of [A, B]) await p.context().close();
    log('precip done');
  }

  if (!ONLY || ONLY==='bridge') /* ===== Reactivity Bridge: Advanced, host South + client North vs computers ===== */
  {
    const A = await host(browser, 'reactivity-bridge', 'Dad', { difficulty: 'advanced' });
    const B = await join(browser, 'reactivity-bridge', 'Alexey', A.code);
    const lobby = await A.$$eval('.sg-seat', n => n.map(x => x.textContent));
    await A.click('text=Start');
    await Promise.all([A, B].map(p => p.waitForSelector('#bench-south .card')));
    const visB = await B.evaluate(() => ({
      ownFaces: [...document.querySelectorAll('#bench-south .card')].filter(c => c.alt !== 'back').length,
      leftBacks: [...document.querySelectorAll('#bench-west .card')].filter(c => c.alt === 'back').length,
      partnerBacks: [...document.querySelectorAll('#bench-north .card')].filter(c => c.alt === 'back').length,
      bottomSlot: document.querySelector('#slot-south').textContent,
      topSlot: document.querySelector('#slot-north').textContent,
    }));
    let bBids = 0, aBids = 0, bPlays = 0, aPlays = 0, done = false;
    for (let i = 0; i < 500 && !done; i++) {
      for (const [k, p] of [['A', A], ['B', B]]) {
        const r = await p.evaluate((k) => {
          const ctl = document.getElementById('player-bid-controls');
          if (document.getElementById('bidding-modal-overlay').style.display === 'flex' && ctl.style.display === 'block' && ctl.querySelector('button')) {
            (k === 'B' ? ctl.querySelector('.bid-btn') : ctl.querySelector('.pass-btn')).click(); return 'bid';
          }
          if (document.querySelector('#slot-south').classList.contains('turn')) {
            const cards = [...document.querySelectorAll('#bench-south .card')];
            if (cards.length) { cards[Math.floor(Math.random() * cards.length)].click(); return 'play'; }
          }
          return '';
        }, k);
        if (r === 'bid') k === 'B' ? bBids++ : aBids++;
        if (r === 'play') k === 'B' ? bPlays++ : aPlays++;
      }
      done = await A.evaluate(() => document.querySelectorAll('#trick-history div').length === 6 && !/leads/.test(document.getElementById('table-text').textContent));
      await A.waitForTimeout(120);
    }
    await A.waitForTimeout(500);
    const end = await Promise.all([A, B].map(p => p.evaluate(() => ({ table: document.getElementById('table-text').textContent, contract: document.getElementById('contract-display').textContent, bar: document.querySelector('.sg-bar').textContent }))));
    await B.screenshot({ path: `${S}/mp-bridge-B-end.png` });
    // Play again from host: client gets a fresh deal
    await A.click('.sg-bar >> text=Play again');
    await B.waitForFunction(() => document.querySelectorAll('#bench-south .card').length === 6, null, { timeout: 10000 });
    await B.screenshot({ path: `${S}/mp-bridge-B-again.png` });
    out.push({ test: 'bridge', lobby, visB, aBids, bBids, aPlays, bPlays, done, end, errors: [...A.errors, ...B.errors] });
    for (const p of [A, B]) await p.context().close();
    log('bridge done');
  }

  if (!ONLY || ONLY==='organic') /* ===== Organic: lobby options and seat moves sync to the client ===== */
  {
    const A = await host(browser, 'happy-organic', 'Dad');
    const B = await join(browser, 'happy-organic', 'Alexey', A.code);
    await A.selectOption('#sg-opt-players', '6');
    await B.waitForFunction(() => document.querySelectorAll('.sg-seat').length === 6);
    await A.selectOption('.sg-seat.sg-taken >> nth=1 >> select', '4');
    await B.waitForFunction(() => /Seat 5\s*Alexey/.test(document.querySelector('.sg-seats').textContent));
    await A.click('text=Start game');
    await B.waitForSelector('.my-seat .hand .card');
    const r = await B.evaluate(() => ({ seats: document.querySelectorAll('.player-seat').length, me: document.querySelector('.my-seat').id }));
    out.push({ test: 'organic-lobby', ...r, errors: [...A.errors, ...B.errors] });
    for (const p of [A, B]) await p.context().close();
  }

  if (!ONLY || ONLY==='bad') /* ===== Bad code ===== */
  {
    const p = await newPage(browser);
    await p.goto(`${BASE}happy-elements/index.html?${PEER}&join=ZZZZ`);
    await p.fill('#sg-name', 'X');
    await p.click('.sg-join .sg-btn');
    await p.waitForSelector('.sg-error', { timeout: 20000 });
    out.push({ test: 'bad-code', msg: await p.textContent('.sg-error') });
    await p.context().close();
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  const bad = out.filter(r => (r.errors && r.errors.length) || r.done === false || r.sawCountdownOnB === false);
  if (bad.length) { console.error('FAILED:', bad.map(r => r.test).join(', ')); process.exit(1); }
  console.error('all multiplayer checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
