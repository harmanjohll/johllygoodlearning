// Game Night board classics: Four in a Row, Dots and Boxes, Sea Battle.
// Needs the static server on 127.0.0.1:8765 (repo root) and the PeerJS test server on 127.0.0.1:9000.
//   node gamenight/test/board-classics.cjs            all three games
//   node gamenight/test/board-classics.cjs sea-battle one game
// Screenshots go to $GN_SHOTS (default: gamenight/test/out). Exits non zero on any failure.
const path = require('path');
const fs = require('fs');
const { chromium, PEER, newPage } = require(path.join(__dirname, '../../sciencegames/test/common.cjs'));

const BASE = process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/';
const SHOTS = process.env.GN_SHOTS || path.join(__dirname, 'out');
fs.mkdirSync(SHOTS, { recursive: true });
const FAST = 0.2;
const PHONE = { width: 412, height: 915 };
const results = [];
const log = (...a) => console.error(...a);

/* ---------- per game adapters ---------- */
const GAMES = {
  'four-in-a-row': {
    solo: { difficulty: 'hard' },
    mine: () => !!document.querySelector('#board.is-mine'),
    move: () => { const c = [...document.querySelectorAll('.c4-col[aria-disabled="false"]')]; if (!c.length) return false; c[Math.floor(Math.random() * c.length)].click(); return true; },
    count: () => document.querySelectorAll('.c4-disc').length,
  },
  'dots-and-boxes': {
    solo: { difficulty: 'hard', size: '4' },
    mp: { size: '5' },
    mine: () => !!document.querySelector('#board.is-mine'),
    move: () => { const c = [...document.querySelectorAll('.edge.free')]; if (!c.length) return false; c[Math.floor(Math.random() * c.length)].dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; },
    count: () => document.querySelectorAll('.edge.o0, .edge.o1').length,
  },
  'sea-battle': {
    solo: { difficulty: 'hard' },
    mp: { extra: 'on' },
    // placement: press Ready once
    prepare: () => { const r = document.getElementById('ready'); if (r && r.offsetParent && r.textContent === 'Ready' && !r.disabled) { r.click(); return true; } return false; },
    mine: () => !!document.querySelector('#target.is-aim'),
    move: () => { const c = [...document.querySelectorAll('#target .sb-cell.open')]; if (!c.length) return false; c[Math.floor(Math.random() * c.length)].click(); return true; },
    count: () => document.querySelectorAll('#target .sb-cell:not(.open)').length + document.querySelectorAll('#mine .sb-cell.miss, #mine .sb-cell.hit').length,
  },
};

const isOver = p => p.evaluate(() => !document.getElementById('result').hidden);
const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const statusText = p => p.evaluate(() => document.getElementById('status').textContent);
const pill = p => p.evaluate(() => document.getElementById('mode-pill').textContent);

async function setOptions(p, opts) { for (const [k, v] of Object.entries(opts || {})) await p.selectOption('#sg-opt-' + k, v); }

async function step(p, g) {
  if (g.prepare) await p.evaluate(g.prepare);
  if (await p.evaluate(g.mine)) return p.evaluate(g.move);
  return false;
}

async function solo(browser, dir, g) {
  const p = await newPage(browser, { viewport: PHONE, fast: FAST });
  await p.goto(BASE + dir + '/index.html');
  await p.fill('#sg-name', 'Alexey');
  await setOptions(p, g.solo);
  await p.click('text=Play the computer');
  await p.waitForSelector('#app:not([hidden])');
  let moves = 0, shot = false;
  for (let i = 0; i < 2000 && !(await isOver(p)); i++) {
    if (await step(p, g)) moves++;
    if (!shot && moves === 4) { await p.waitForTimeout(700); await p.screenshot({ path: `${SHOTS}/${dir}-solo-phone.png` }); shot = true; }
    await p.waitForTimeout(60);
  }
  const over = await isOver(p);
  const end = { status: await statusText(p), pill: await pill(p), overflow: await overflow(p) };
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${SHOTS}/${dir}-solo-end.png` });
  // Play again keeps the series score
  await p.click('.sg-bar >> text=Play again');
  await p.waitForFunction(() => document.getElementById('result').hidden && /Round 2/.test(document.getElementById('mode-pill').textContent), null, { timeout: 10000 });
  const wins = await p.evaluate(() => [...document.querySelectorAll('.bd-wins b')].reduce((a, b) => a + Number(b.textContent), 0));
  const draws = /draw/.test(await pill(p));
  const r = { test: dir + ' solo', moves, over, end, seriesCarried: wins === 1 || draws, errors: p.errors };
  r.ok = over && r.seriesCarried && end.overflow <= 0 && !p.errors.length;
  results.push(r);
  await p.context().close();
}

async function hostPage(browser, dir, opts) {
  const p = await newPage(browser, { fast: FAST, viewport: { width: 1280, height: 860 } });
  await p.goto(`${BASE}${dir}/index.html?${PEER}`);
  await p.fill('#sg-name', 'Dad');
  await setOptions(p, opts);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function joinPage(browser, dir, code) {
  const p = await newPage(browser, { fast: FAST, viewport: PHONE });
  await p.goto(`${BASE}${dir}/index.html?${PEER}&join=${code}`);
  await p.fill('#sg-name', 'Alexey');
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}

// Both people play until each has made `each` moves (or the game ends).
async function playBoth(A, J, g, each, limit = 900) {
  const made = { A: 0, J: 0 };
  for (let i = 0; i < limit && (made.A < each || made.J < each) && !(await isOver(A)); i++) {
    if (await step(A, g)) made.A++;
    if (await step(J, g)) made.J++;
    await A.waitForTimeout(80);
  }
  return made;
}

async function multiplayer(browser, dir, g) {
  const A = await hostPage(browser, dir, g.mp);
  const J = await joinPage(browser, dir, A.code);
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 2);
  await A.click('.sg-card .sg-btn >> text=Start');
  await Promise.all([A, J].map(p => p.waitForSelector('#app:not([hidden])')));
  const r = { test: dir + ' host+join', code: A.code };
  r.joinerSeesTurn = await statusText(J);
  r.joinerPlayers = await J.evaluate(() => [...document.querySelectorAll('.bd-pl')].map(n => n.getAttribute('aria-label')));

  // first stretch of play
  r.made1 = await playBoth(A, J, g, 4);

  if (dir === 'sea-battle') {
    // The joiner must never see where the host's unhit ships are.
    const hostShips = await A.evaluate(() => [...document.querySelectorAll('#mine .sb-cell.ship')].map(c => Number(c.dataset.i)));
    r.secrecy = await J.evaluate(ships => {
      const cells = [...document.querySelectorAll('#target .sb-cell')];
      const shown = cells.filter(c => c.classList.contains('ship')).map(c => Number(c.dataset.i));
      const leaked = shown.filter(i => !cells[i].classList.contains('sunkmark'));
      const unhitHost = ships.filter(i => !cells[i].classList.contains('hit') && !cells[i].classList.contains('sunkmark'));
      const unhitShown = unhitHost.filter(i => cells[i].classList.contains('ship') || /ship/i.test(cells[i].getAttribute('aria-label')));
      return { hostShipCells: ships.length, joinerShipCellsShown: shown.length, leaked: leaked.length, unhitHostCellsRevealed: unhitShown.length };
    }, hostShips);
    r.secrecyOk = r.secrecy.hostShipCells === 17 && r.secrecy.leaked === 0 && r.secrecy.unhitHostCellsRevealed === 0;
  }
  await J.bringToFront();
  await J.waitForTimeout(700);
  await J.screenshot({ path: `${SHOTS}/${dir}-joiner-phone.png` });
  r.joinerOverflow = await overflow(J);

  // host reload mid game: same room, same board, and play carries on
  if (await isOver(A)) { r.reload = 'game ended before reload'; }
  else {
    const before = await J.evaluate(g.count);
    await A.reload();
    await A.waitForSelector('#app:not([hidden])', { timeout: 30000 });
    await A.waitForFunction(() => /2 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 40000 });
    const afterHost = await A.evaluate(g.count);
    r.made2 = await playBoth(A, J, g, 2);
    await J.waitForTimeout(600);
    const afterPlay = await J.evaluate(g.count);
    r.reload = { before, hostAfterReload: afterHost, joinerAfterMorePlay: afterPlay, barHasCode: (await A.textContent('.sg-bar')).includes(A.code) };
    r.reloadOk = afterHost >= before && (afterPlay > before || (await isOver(A))) && r.reload.barHasCode;
  }

  // A joiner who drops for good: the computer plays their seat
  if (dir === 'four-in-a-row' && !(await isOver(A))) {
    await J.context().close();
    await A.waitForFunction(() => /computer is playing/.test(document.querySelector('.sg-toasts').textContent), null, { timeout: 30000 });
    const c0 = await A.evaluate(g.count);
    for (let i = 0; i < 60 && (await A.evaluate(g.count)) < c0 + 3 && !(await isOver(A)); i++) { await step(A, g); await A.waitForTimeout(150); }
    r.computerCovered = (await A.evaluate(g.count)) >= c0 + 3 || (await isOver(A));
    r.coverTag = await A.evaluate(() => [...document.querySelectorAll('.bd-tag')].map(n => n.textContent).join(' | '));
  }

  r.errors = [...A.errors, ...J.errors];
  r.ok = r.made1.A > 0 && r.made1.J > 0 && /Your turn|Waiting for|Hide your fleet|thinking/.test(r.joinerSeesTurn) && r.joinerOverflow <= 0 &&
    (r.reloadOk !== false) && (r.secrecyOk !== false) && (r.computerCovered !== false) && !r.errors.length;
  results.push(r);
  await A.context().close();
  if (dir !== 'four-in-a-row') await J.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const only = process.argv[2];
  for (const [dir, g] of Object.entries(GAMES)) {
    if (only && only !== dir) continue;
    try { await solo(browser, dir, g); } catch (e) { results.push({ test: dir + ' solo', ok: false, error: String(e) }); }
    log(dir, 'solo done');
    try { await multiplayer(browser, dir, g); } catch (e) { results.push({ test: dir + ' host+join', ok: false, error: String(e) }); }
    log(dir, 'multiplayer done');
  }
  await browser.close();
  console.log(JSON.stringify(results, null, 1));
  for (const r of results) console.error((r.ok ? 'PASS ' : 'FAIL ') + r.test + (r.error ? ': ' + r.error : '') + (r.errors && r.errors.length ? ' errors: ' + r.errors.join('; ') : ''));
  const bad = results.filter(r => !r.ok);
  if (bad.length) { console.error(bad.length + ' check(s) failed.'); process.exit(1); }
  console.error('All board classics checks passed. Screenshots in ' + SHOTS);
})().catch(e => { console.error(e); process.exit(1); });
