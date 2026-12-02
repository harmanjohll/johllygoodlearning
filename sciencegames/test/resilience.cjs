// Staying connected: drops, reloads and long absences. Needs the local PeerJS server. See README.md.
const { chromium, BASE, PEER, OUT, newPage } = require('./common.cjs');
const out = [];
const FAST = 0.2;   // game delays and the 25 s seat grace run 5x faster here
async function host(browser, dir, name, opts = {}) {
  const p = await newPage(browser, { fast: FAST, ...opts });
  await p.goto(`${BASE}${dir}/index.html?${PEER}`);
  await p.fill('#sg-name', name);
  if (opts.difficulty) await p.selectOption('#sg-opt-difficulty', opts.difficulty);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, dir, name, code, opts = {}) {
  const p = await newPage(browser, { fast: FAST, ...opts });
  await p.goto(`${BASE}${dir}/index.html?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}
const toasts = p => p.evaluate(() => document.querySelector('.sg-toasts').textContent);
const myHand = p => p.evaluate(() => [...document.querySelectorAll('.my-seat .hand img')].map(i => i.alt).join(','));

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];

  if (!ONLY || ONLY === 'happy') {
    const A = await host(browser, 'happy-elements', 'Papa');
    const B = await join(browser, 'happy-elements', 'Tun', A.code, { viewport: { width: 412, height: 915 } });
    await A.click('.sg-card .sg-btn >> text=Start');
    await B.waitForSelector('.my-seat .hand .card');
    const before = await myHand(B);

    // 1. Network blip: the link dies without a goodbye. Tun reconnects by himself and keeps his seat.
    await B.evaluate(() => SGRoom._testDrop());
    await B.waitForFunction(() => /Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 20000 });
    await B.waitForFunction(() => /Reconnected/.test(document.querySelector('.sg-toasts').textContent), null, { timeout: 30000 });
    const blip = { sameHandAfterBlip: (await myHand(B)) === before || 'hand changed by play', computerTookOver: /computer is playing/.test(await toasts(A)) };

    // 2. Tun's browser reloads the tab: back in, same seat, no typing.
    await B.reload();
    await B.waitForSelector('.my-seat .hand .card', { timeout: 20000 });
    const reload = { name: await B.textContent('.my-seat .player-name'), overlayHidden: await B.evaluate(() => document.querySelector('.sg-overlay').hidden) };

    // 3. Papa's (host) tab reloads: same room code, same game, and Tun finds his way back.
    const logBefore = await A.evaluate(() => document.querySelectorAll('#log p').length);
    const papaHand = await myHand(A);
    await A.reload();
    await A.waitForSelector('.my-seat .hand .card', { timeout: 30000 });
    const hostBack = { code: (await A.textContent('.sg-bar')).includes(A.code), papaSameHand: (await myHand(A)) === papaHand || 'changed', logKept: (await A.evaluate(() => document.querySelectorAll('#log p').length)) >= Math.min(logBefore, 100) };
    await A.waitForFunction(() => /2 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 40000 });
    hostBack.tunReconnected = true;

    // 4. The game still plays: both can take turns.
    let asks = { A: 0, B: 0 };
    for (let i = 0; i < 200 && (asks.A < 1 || asks.B < 1); i++) {
      for (const [k, p] of [['A', A], ['B', B]]) if (await p.evaluate(() => { const b = document.getElementById('ask-button'); if (b && !b.disabled && b.offsetParent) { b.click(); return true; } return false; })) asks[k]++;
      await A.waitForTimeout(100);
    }

    // 5. A long absence: after the grace period the computer covers Tun, and he can still come back.
    await B.evaluate(() => SGRoom._testDrop());
    await B.evaluate(() => { window.__block = true; });
    await B.context().setOffline(true);
    await A.waitForFunction(() => /computer is playing/.test(document.querySelector('.sg-toasts').textContent), null, { timeout: 60000 });
    const covered = await A.evaluate(() => /Tun \(computer\)/.test(document.getElementById('table').textContent));
    await B.context().setOffline(false);
    await A.waitForFunction(() => /Tun is back/.test(document.querySelector('.sg-toasts').textContent), null, { timeout: 60000 });
    await B.screenshot({ path: `${OUT}/resilience-happy-B.png` });
    out.push({ test: 'happy', blip, reload, hostBack, asks, covered, errors: [...A.errors, ...B.errors] });
    await A.context().close(); await B.context().close();
    console.error('happy done');
  }

  if (!ONLY || ONLY === 'precip') {
    // Host reload in the middle of a pending set: the countdown carries on
    const A = await host(browser, 'precipitate-pursuit', 'Papa');
    const B = await join(browser, 'precipitate-pursuit', 'Tun', A.code);
    await A.click('.sg-card .sg-btn >> text=Start');
    await B.waitForSelector('#slot-0-hand .card');
    let pendingSeen = false;
    for (let i = 0; i < 300 && !pendingSeen; i++) {
      pendingSeen = await A.evaluate(() => /Confirming/.test(document.getElementById('countdown').textContent));
      if (!pendingSeen) for (const p of [A, B]) await p.evaluate(() => { const d = document.getElementById('skip-turn-button'); if (!d.disabled) d.click(); });
      await A.waitForTimeout(100);
    }
    await A.reload();
    await A.waitForSelector('#slot-0-hand .card', { timeout: 30000 });
    await A.waitForFunction(() => /2 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 40000 });
    const lines = () => B.evaluate(() => [...document.querySelectorAll('#log p')].map(p => p.textContent).join('\n'));
    const t0 = await lines();
    for (let i = 0; i < 45; i++) {   // the 7 second confirm window runs in real time; both people keep playing
      for (const p of [A, B]) await p.evaluate(() => { const d = document.getElementById('skip-turn-button'); if (!d.disabled) d.click(); });
      await B.waitForTimeout(200);
    }
    const t1 = await lines();
    const playContinued = t1 !== t0 && /confirmed|sabotaged|turn/.test(t1.slice(t0.length > 200 ? -400 : 0));
    out.push({ test: 'precip-host-reload', pendingSeen, playContinued, lastLines: t1.split('\n').slice(-3), errors: [...A.errors, ...B.errors] });
    await A.context().close(); await B.context().close();
    console.error('precip done');
  }

  if (!ONLY || ONLY === 'bridge') {
    // Host reload during bidding, then the hand is played to the end
    const A = await host(browser, 'reactivity-bridge', 'Papa', { difficulty: 'intermediate' });
    const B = await join(browser, 'reactivity-bridge', 'Tun', A.code);
    await A.click('.sg-card .sg-btn >> text=Start');
    await B.waitForSelector('#bench-south .card');
    await A.waitForFunction(() => document.getElementById('bidding-modal-overlay').style.display === 'flex', null, { timeout: 10000 });
    await A.reload();
    await A.waitForFunction(() => document.querySelectorAll('#bench-south .card').length === 6, null, { timeout: 30000 });
    let done = false;
    for (let i = 0; i < 600 && !done; i++) {
      for (const p of [A, B]) await p.evaluate(() => {
        const ctl = document.getElementById('player-bid-controls');
        if (document.getElementById('bidding-modal-overlay').style.display === 'flex' && ctl.style.display === 'block') { const b = ctl.querySelector('.pass-btn'); if (b) b.click(); return; }
        if (document.querySelector('#slot-south').classList.contains('turn')) { const c = [...document.querySelectorAll('#bench-south .card')]; if (c.length) c[Math.floor(Math.random() * c.length)].click(); }
      }).catch(() => {});
      done = await B.evaluate(() => document.querySelectorAll('#trick-history div').length === 6 && !/leads/.test(document.getElementById('table-text').textContent));
      await A.waitForTimeout(120);
    }
    out.push({ test: 'bridge-host-reload', done, table: await B.textContent('#table-text'), errors: [...A.errors, ...B.errors] });
    await A.context().close(); await B.context().close();
    console.error('bridge done');
  }

  if (!ONLY || ONLY === 'solo') {
    // Solo game survives a reload
    const p = await newPage(browser, { fast: FAST });
    await p.goto(`${BASE}happy-organic/index.html`);
    await p.fill('#sg-name', 'Tun');
    await p.click('text=Play solo');
    await p.waitForSelector('.my-seat .hand .card');
    const h = await myHand(p);
    await p.reload();
    await p.waitForSelector('.my-seat .hand .card', { timeout: 10000 });
    out.push({ test: 'solo-reload', sameHand: (await myHand(p)) === h || 'changed by play', bar: await p.textContent('.sg-bar'), errors: p.errors });
    await p.context().close();
  }

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  const bad = out.filter(r => (r.errors && r.errors.length) || r.done === false || r.covered === false || r.playContinued === false || (r.blip && r.blip.computerTookOver));
  if (bad.length) { console.error('FAILED:', bad.map(r => r.test).join(', ')); process.exit(1); }
  console.error('all resilience checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
