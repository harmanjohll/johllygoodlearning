// Noughts and Crosses browser tests: grids 3 to 7, 2 to 4 players, four signs, computer levels, online.
// Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000.
// Run: node gamenight/test/noughts-crosses.cjs
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const BASE = process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/';
const GAME = 'noughts-crosses';
const FAST = 0.2;
const PHONE = { width: 412, height: 915 };
const SMALL = { width: 360, height: 740 };
const out = [];
const fails = [];
const check = (cond, msg) => { if (!cond) { fails.push(msg); console.error('  FAIL ' + msg); } };
const log = (...a) => console.error(...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const layout = p => p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth + 1, fitsY: document.documentElement.scrollHeight <= innerHeight + 1 }));
async function shot(p, name, opts = {}) {
  await p.waitForTimeout(450);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  const l = await layout(p);
  check(!l.overflowX, name + ': horizontal overflow');
  if (opts.fit) check(l.fitsY, name + ': does not fit on one screen');
  return l;
}
async function setOptions(p, options) {
  for (const [k, v] of Object.entries(options || {})) await p.selectOption('#sg-opt-' + k, v);
}
async function soloPage(browser, name, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(BASE + GAME + '/index.html');
  await p.fill('#sg-name', name);
  await setOptions(p, opts.options);
  await p.click('text=Play on one device');
  await p.waitForSelector('.nc-cell');
  return p;
}
async function host(browser, name, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(`${BASE}${GAME}/index.html?${PEER}`);
  await p.fill('#sg-name', name);
  await setOptions(p, opts.options);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, name, code, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(`${BASE}${GAME}/index.html?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}
async function reloadHost(A, others) {
  await A.reload();
  await A.waitForFunction(() => !!window.__ncView, null, { timeout: 40000 });
  await A.waitForFunction(n => new RegExp(n + ' online').test(document.querySelector('.sg-bar').textContent), others.length + 1, { timeout: 40000 });
  for (const p of others) await p.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
}
const errorsOf = pages => pages.flatMap(p => p.errors);
const ncView = p => p.evaluate(() => window.__ncView);
// a human may move on this screen, or the round is over
async function waitMoveOrOver(p, timeout = 15000) {
  await p.waitForFunction(() => { const v = window.__ncView; return v && (v.over || (v.turn === v.me && !v.players[v.turn].bot)); }, null, { timeout });
  return ncView(p);
}
const filled = v => v.cells.filter(c => c !== -1).length;
async function clickCell(p, i) {
  const before = filled(await ncView(p));
  await p.click(`.nc-cell >> nth=${i}`);
  await p.waitForFunction(([i, n]) => { const v = window.__ncView; return v.cells[i] !== -1 && v.cells.filter(c => c !== -1).length > n; }, [i, before]);
}
const emptyOf = v => v.cells.map((c, i) => c === -1 ? i : -1).filter(i => i >= 0);

async function testClassic(browser) {
  // 1. Classic 3 by 3: Hard never loses to random play; series carries; number keys work
  const p = await soloPage(browser, 'Alexey', { options: { size: '3', players: '2', people: '1', sign: 'x', difficulty: 'hard', first: 'rotate' } });
  const results = [];
  for (let round = 0; round < 4; round++) {
    for (let m = 0; m < 9; m++) {
      const v = await waitMoveOrOver(p);
      if (v.over) break;
      const empty = emptyOf(v);
      const pick = empty[Math.floor(Math.random() * empty.length)];
      if (m === 0 && round === 1) {   // keyboard: number keys, top left is 1
        await p.keyboard.press(String(pick + 1));
        await p.waitForFunction(i => window.__ncView.cells[i] !== -1, pick);
      } else await clickCell(p, pick);
    }
    const v = await ncView(p);
    results.push(v.winner == null ? 'draw' : v.winner === 0 ? 'human' : 'computer');
    if (round === 0) await shot(p, 'noughts-classic-3x3', { fit: true });
    if (round < 3) { await p.click('.sg-bar >> text=Play again'); await p.waitForFunction(r => window.__ncView.series.round === r + 2 && !window.__ncView.over, round); }
  }
  const pill = await p.textContent('#mode-pill');
  const v = await ncView(p);
  check(!results.includes('human'), 'classic hard: the computer lost ' + results);
  check(/Round 4/.test(pill), 'classic: series pill ' + pill);
  check(v.k === 3 && v.n === 3 && v.P === 2, 'classic: geometry ' + JSON.stringify({ n: v.n, k: v.k, P: v.P }));
  out.push({ test: 'classic-3x3-hard', results: results.join(' '), pill, errors: p.errors });
  await p.context().close();
}

async function testBig4(browser) {
  // 2. 7 by 7, four players, three computers (Hard), played to the end; computer answers fast; all four signs drawn
  const p = await soloPage(browser, 'Mei', { options: { size: '7', line: 'auto', players: '4', people: '1', sign: 'x', difficulty: 'hard', first: '0' } });
  const t0 = Date.now();
  let v = await ncView(p);
  check(v.n === 7 && v.k === 5 && v.P === 4 && v.players.filter(x => !x.human).length === 3, '7x7: setup ' + JSON.stringify({ n: v.n, k: v.k, P: v.P, players: v.players.map(x => x.name) }));
  let shotTaken = false;
  for (let m = 0; m < 49; m++) {
    v = await waitMoveOrOver(p, 20000);
    if (v.over) break;
    if (!shotTaken && filled(v) >= 12) {
      shotTaken = true;
      await shot(p, 'noughts-7x7-four-412', { fit: true });
      await p.setViewportSize(SMALL);
      await shot(p, 'noughts-7x7-four-360', { fit: true });
      const size = await p.evaluate(() => { const r = document.querySelector('.nc-cell').getBoundingClientRect(); const b = document.getElementById('board').getBoundingClientRect(); return { cell: Math.round(r.width), board: Math.round(b.width) }; });
      check(size.cell >= 42 && size.board >= 330, '7x7 at 360: cells too small ' + JSON.stringify(size));
      out.push({ test: '7x7-size-360', ...size });
      await p.setViewportSize(PHONE);
    }
    const empty = emptyOf(v);
    await clickCell(p, empty[Math.floor(Math.random() * empty.length)]);
  }
  await p.waitForFunction(() => window.__ncView.over, null, { timeout: 30000 });
  v = await ncView(p);
  const secs = (Date.now() - t0) / 1000;
  const ms = await p.evaluate(() => window.__ncAI.botMs.slice());
  const signsDrawn = await p.evaluate(() => [...new Set([...document.querySelectorAll('.nc-cell[data-sign]')].map(b => b.dataset.sign).filter(Boolean))].sort().join(''));
  const shapes = await p.evaluate(() => ({ circle: !!document.querySelector('.nc-cell circle.mk'), rect: !!document.querySelector('.nc-cell rect.mk'), paths: document.querySelectorAll('.nc-cell path.mk').length }));
  const tags = await p.$$eval('#players .bd-pl', els => els.map(e => e.dataset.sign + ':' + e.querySelector('.bd-tag').textContent));
  // a dense random 7x7 board: the hard computer still answers in time
  const dense = await p.evaluate(() => {
    let worst = 0;
    for (let t = 0; t < 8; t++) {
      const cells = Array(49).fill(-1);
      const P = t % 2 ? 4 : 2;   // two players also runs the deeper lookahead
      for (let i = 0; i < 49; i++) if (Math.random() < 0.3) cells[i] = Math.floor(Math.random() * P);
      const a = performance.now();
      window.__ncAI.chooseMove(cells, 7, 5, P, t % P, 'hard');
      worst = Math.max(worst, performance.now() - a);
    }
    return Math.round(worst * 10) / 10;
  });
  const maxMs = Math.round(Math.max(...ms) * 10) / 10;
  check(v.over && (v.winner != null || filled(v) === 49), '7x7: did not finish ' + JSON.stringify({ over: v.over, filled: filled(v) }));
  check(v.winner == null || v.winLine.length === 5, '7x7: win line length ' + JSON.stringify(v.winLine));
  check(maxMs < 300 && dense < 300, '7x7: computer too slow ' + maxMs + ' / ' + dense + ' ms');
  check(signsDrawn.length >= 3, '7x7: signs drawn ' + signsDrawn);
  check(tags.length === 4 && tags.join().includes('t:Triangle') && tags.join().includes('s:Square'), '7x7: player tags ' + tags);
  await shot(p, 'noughts-7x7-end-412', { fit: true });
  out.push({ test: '7x7-four-players', winner: v.winner == null ? 'draw' : v.players[v.winner].name, moves: filled(v), secs: Math.round(secs), botMaxMs: maxMs, denseMaxMs: dense, signsDrawn, shapes, tags, errors: p.errors });
  await p.context().close();
}

async function testThreeOnePhone(browser) {
  // 3. 5 by 5, three players on one phone: two people pass the phone, the computer is the third; triangle chosen for seat 1
  const p = await soloPage(browser, 'Papa', { options: { size: '5', line: 'auto', players: '3', people: '2', sign: 't', difficulty: 'medium', first: '0' } });
  let v = await ncView(p);
  check(v.local && v.P === 3 && v.k === 4 && v.signs.join() === '2,0,1', '5x5: setup ' + JSON.stringify({ local: v.local, P: v.P, k: v.k, signs: v.signs }));
  check(v.players[0].name === 'Papa' && v.players[1].name === 'Player 2' && !v.players[2].human, '5x5: players ' + v.players.map(x => x.name));
  const statuses = new Set();
  let botMoves = 0;
  for (let m = 0; m < 25; m++) {
    v = await waitMoveOrOver(p);
    if (v.over) break;
    statuses.add((await p.textContent('#stext')).trim());
    const empty = emptyOf(v);
    await clickCell(p, empty[Math.floor(Math.random() * empty.length)]);
    if (m === 2) await shot(p, 'noughts-5x5-three-412', { fit: true });
  }
  await p.waitForFunction(() => window.__ncView.over, null, { timeout: 15000 });
  v = await ncView(p);
  botMoves = v.cells.filter(c => c === 2).length;
  const st = [...statuses];
  check(st.some(s => /^Papa, your turn: place a triangle/.test(s)) && st.some(s => /^Player 2, your turn: place a cross/.test(s)), '5x5: pass the phone statuses ' + st.slice(0, 3));
  check(botMoves > 0, '5x5: the computer did not play');
  check(v.winner == null || v.winLine.length === 4, '5x5: win line ' + JSON.stringify(v.winLine));
  const tri = await p.evaluate(() => !!document.querySelector('.nc-cell[data-sign="t"] path.mk'));
  check(tri, '5x5: triangle not drawn');
  out.push({ test: '5x5-three-one-phone', winner: v.winner == null ? 'draw' : v.players[v.winner].name, botMoves, statuses: st.slice(0, 3), errors: p.errors });

  // 4. 7 by 7, five in a row on the diagonal, two people on one phone; the square sign for seat 1
  await p.click('.sg-bar >> text=Change options');
  await p.waitForSelector('#sg-opt-size');
  await setOptions(p, { size: '7', line: '5', players: '2', people: '2', sign: 's', first: '0' });
  await p.click('text=Play on one device');
  await p.waitForFunction(() => window.__ncView && window.__ncView.n === 7 && !window.__ncView.over);
  const diag = [8, 16, 24, 32, 40], other = [0, 6, 42, 48];
  for (let t = 0; t < 5; t++) {
    await clickCell(p, diag[t]);
    if (t < 4) await clickCell(p, other[t]);
  }
  v = await ncView(p);
  const hl = await p.$$eval('.nc-cell.win', els => els.length);
  check(v.over && v.winner === 0 && v.winLine.join() === diag.join() && hl === 5, 'diagonal 5: ' + JSON.stringify({ over: v.over, w: v.winner, line: v.winLine, hl }));
  // the rules on their own: anti diagonal on 6 by 6, and four is not five
  const rules = await p.evaluate(() => {
    const A = window.__ncAI, c = Array(36).fill(-1);
    [5, 10, 15, 20, 25].forEach(i => { c[i] = 2; });
    const anti = (A.winAny(c, 6, 5) || []).join();
    const d = Array(49).fill(-1); [8, 16, 24, 32].forEach(i => { d[i] = 1; });
    return { anti, four: A.winAny(d, 7, 5) };
  });
  check(rules.anti === '5,10,15,20,25' && rules.four === null, 'rules: ' + JSON.stringify(rules));
  await shot(p, 'noughts-7x7-diagonal-412', { fit: true });
  await p.setViewportSize(SMALL);
  await shot(p, 'noughts-7x7-diagonal-360', { fit: true });
  out.push({ test: '7x7-diagonal-5', line: v.winLine.join(), highlighted: hl, rules, errors: p.errors });
  await p.context().close();
}

async function testOnline(browser) {
  // 5. Online: two phones on 4 by 4 (four in a row), host reloads mid game, the joiner wins a column; then the computer covers a dropped seat
  const A = await host(browser, 'Papa', { options: { size: '4', line: 'auto', players: '2', sign: 'o', first: '0', difficulty: 'easy' } });
  const B = await join(browser, 'Alexey', A.code);
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 2, null, { timeout: 20000 });
  const seatText = await A.$$eval('.sg-seat', els => els.map(e => e.textContent).join(' | '));
  await A.click('.sg-card .sg-btn >> text=/^Start/');
  await Promise.all([A, B].map(x => x.waitForFunction(() => window.__ncView && !window.__ncView.over)));
  const vb0 = await ncView(B);
  check(vb0.me === 1 && vb0.signs.join() === '1,0' && vb0.k === 4, 'online: joiner view ' + JSON.stringify({ me: vb0.me, signs: vb0.signs, k: vb0.k }));
  await B.evaluate(() => SGRoom.act({ type: 'place', i: 5 }));
  await sleep(400);
  const outOfTurn = (await ncView(A)).cells[5] === -1;
  // Papa (noughts): 0, 5, 10, 12; Alexey (crosses): column 3 = 3, 7, 11, 15
  const plan = [[A, 0], [B, 3], [A, 5], [B, 7], [A, 12], [B, 11], [A, 10], [B, 15]];
  let reload = null;
  for (let k = 0; k < plan.length; k++) {
    const [P, i] = plan[k];
    await P.waitForFunction(() => { const v = window.__ncView; return v.turn === v.me; }, null, { timeout: 10000 });
    await P.click(`.nc-cell >> nth=${i}`);
    await Promise.all([A, B].map(x => x.waitForFunction(i => window.__ncView.cells[i] !== -1, i, { timeout: 10000 })));
    if (k === 3) {
      await reloadHost(A, [B]);
      const v = await ncView(A);
      reload = { cells: filled(v) === 4, turn: v.turn === 0, n: v.n === 4 };
      check(reload.cells && reload.turn && reload.n, 'online: reload ' + JSON.stringify(reload));
    }
    if (k === 4) await shot(B, 'noughts-online-4x4-412', { fit: true });
  }
  await Promise.all([A, B].map(x => x.waitForFunction(() => window.__ncView.over)));
  const va = await ncView(A), vb = await ncView(B);
  const bText = await B.textContent('#result-big');
  check(/Nought/.test(seatText) && /Cross/.test(seatText), 'online: lobby seat labels ' + seatText);
  check(outOfTurn, 'online: out of turn move accepted');
  check(va.winner === 1 && vb.winner === 1 && vb.winLine.join() === '3,7,11,15' && /You win/.test(bText), 'online: result ' + JSON.stringify({ a: va.winner, b: vb.winner, line: vb.winLine, bText }));
  // the joiner leaves for good: the computer plays their seat in the next round
  await A.click('.sg-bar >> text=Play again');
  await B.waitForFunction(() => !window.__ncView.over);
  await B.evaluate(() => SGRoom._testDrop());
  await B.context().setOffline(true);
  await A.waitForFunction(() => window.__ncView.players[1].bot, null, { timeout: 30000 });
  let botMoved = false;
  for (let m = 0; m < 10; m++) {
    const v = await waitMoveOrOver(A);
    if (v.over) break;
    await clickCell(A, emptyOf(v)[0]);
  }
  await A.waitForFunction(() => window.__ncView.cells.some(c => c === 1), null, { timeout: 10000 }).then(() => { botMoved = true; }).catch(() => {});
  check(botMoved, 'online: the computer did not cover the empty seat');
  out.push({ test: 'online-4x4', code: A.code, seats: seatText, outOfTurn, reload, winner: 'Alexey', botMoved, errors: errorsOf([A]).concat(B.errors) });
  await A.context().close();
  await B.context().close().catch(() => {});
}

async function testLobby(browser) {
  // 6. Lobby options depend on each other
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(BASE + GAME + '/index.html');
  const opts = sel => p.$$eval(sel + ' option', os => os.map(o => o.value));
  await p.selectOption('#sg-opt-size', '3');
  const line3 = await opts('#sg-opt-line');
  await p.selectOption('#sg-opt-size', '4');
  const line4 = await opts('#sg-opt-line');
  await p.selectOption('#sg-opt-size', '7');
  const line7 = await opts('#sg-opt-line');
  const usual7 = await p.$eval('#sg-opt-line option[value="auto"]', o => o.textContent);
  await p.selectOption('#sg-opt-players', '3');
  const people3 = await opts('#sg-opt-people');
  await p.selectOption('#sg-opt-players', '2');
  const people2 = await opts('#sg-opt-people');
  const signLabels = await p.$$eval('#sg-opt-sign option', os => os.map(o => o.textContent));
  check(line3.join() === 'auto,3' && line4.join() === 'auto,3,4' && line7.join() === 'auto,3,4,5' && /5/.test(usual7), 'lobby: line choices ' + [line3, line4, line7, usual7].join(' / '));
  check(people3.join() === '1,2,3' && people2.join() === '1,2', 'lobby: people choices ' + people3 + ' / ' + people2);
  check(signLabels.join('|') === 'Cross ✕|Nought ○|Triangle △|Square ▢', 'lobby: signs ' + signLabels);
  await shot(p, 'noughts-lobby-412');
  out.push({ test: 'lobby', line3, line4, line7, usual7, people3, signLabels, errors: p.errors });
  await p.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  const t0 = Date.now();
  try {
    if (!ONLY || ONLY === 'lobby') await testLobby(browser);
    if (!ONLY || ONLY === 'classic') await testClassic(browser);
    if (!ONLY || ONLY === 'big') await testBig4(browser);
    if (!ONLY || ONLY === 'phone') await testThreeOnePhone(browser);
    if (!ONLY || ONLY === 'online') await testOnline(browser);
  } catch (e) {
    fails.push('crashed: ' + (e && e.stack || e));
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  out.filter(r => r.errors && r.errors.length).forEach(r => fails.push(r.test + ': page errors ' + r.errors.join(' | ')));
  console.error('time ' + Math.round((Date.now() - t0) / 1000) + 's');
  if (fails.length) { console.error('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.error('all noughts and crosses checks passed');
})();
