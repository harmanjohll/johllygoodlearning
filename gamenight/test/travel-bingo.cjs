// Travel Bingo browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000.
// Run: node gamenight/test/travel-bingo.cjs [solo|online]
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'travel-bingo/index.html';
const PHONE = { width: 412, height: 915 };
const out = [];
const fails = [];
const check = (cond, msg) => { if (!cond) { fails.push(msg); console.error('  FAIL ' + msg); } };
const log = (...a) => console.error(...a);

const view = p => p.evaluate(() => window.__tbView || null);
const waitPhase = (p, ph, timeout = 30000) => p.waitForFunction(ph => document.getElementById('app').dataset.phase === ph, ph, { timeout });
const layout = p => p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth, fitsY: document.documentElement.scrollHeight <= innerHeight + 1 }));
const count = p => p.evaluate(() => window.__tbView.card.marks.filter(Boolean).length);
const cardWords = v => v.card.items.map(x => x ? x[1] : 'FREE').join(',');
// tap a square and wait until the host's view (or our own) shows the new state
async function tap(p, cell, on = true) {
  await p.click(`[data-cell="${cell}"]`);
  await p.waitForFunction(([c, on]) => window.__tbView.card.marks[c] === on, [cell, on], { timeout: 10000 });
}

async function host(browser, name, opts) {
  const p = await newPage(browser, { viewport: opts.viewport || PHONE });
  await p.goto(`${URL}?${PEER}`);
  await p.fill('#sg-name', name);
  for (const [k, v] of Object.entries(opts.options || {})) await p.selectOption('#sg-opt-' + k, v);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, name, code) {
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(`${URL}?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];

  /* ===== 0. The item banks ===== */
  {
    const p = await newPage(browser, { viewport: PHONE });
    await p.goto(URL);
    const banks = await p.evaluate(() => Object.entries(window.TRAVEL_BINGO).map(([k, t]) => {
      const labels = t.items.map(s => s.split('|')[1]);
      return { k, n: t.items.length, unique: new Set(labels).size === labels.length, emoji: t.items.every(s => s.split('|')[0].length > 0), dash: t.items.some(s => /[–—]/.test(s)) };
    }));
    banks.forEach(b => check(b.n >= 40 && b.unique && b.emoji && !b.dash, 'bank ' + JSON.stringify(b)));
    check(banks.length === 5, 'five themes');
    out.push({ test: 'banks', banks: banks.map(b => b.k + ' ' + b.n).join(', '), errors: p.errors });
    await p.context().close();
  }

  /* ===== 1. Play on this phone: offline, a line, undo, fresh card, blackout ===== */
  if (!ONLY || ONLY === 'solo') {
    const p = await newPage(browser, { viewport: PHONE });
    await p.goto(URL);
    await p.fill('#sg-name', 'Alexey');
    await p.selectOption('#sg-opt-theme', 'road');
    await p.selectOption('#sg-opt-win', 'line');
    await p.click('text=Play on this phone');
    await waitPhase(p, 'play');
    await p.context().setOffline(true);   // no signal from here on
    const v0 = await view(p);
    const cells = await p.$$eval('[data-cell]', b => b.length);
    const words = v0.card.items.filter(Boolean).map(x => x[1]);
    check(cells === 24 && v0.card.items[12] === null && new Set(words).size === 24, 'solo: card shape ' + cells);
    check(await count(p) === 1, 'solo: only the free square to start');
    for (const c of [0, 1, 2, 3]) await tap(p, c);
    check(!(await p.$('.tb-win')), 'solo: no win before the line');
    await tap(p, 4);
    await p.waitForSelector('.tb-win');
    const lineCells = await p.$$eval('.tb-cell.is-line', e => e.length);
    const countText = (await p.textContent('.tb-count')).replace(/\s+/g, ' ').trim();
    const live = await p.textContent('#live');
    await p.screenshot({ path: `${OUT}/travel-bingo-solo-win.png` });
    const won = { lineCells, countText, live, tally: (await p.textContent('.tb-tally')).trim(), layout: await layout(p) };
    check(lineCells === 5 && countText === '6 of 25' && /Bingo/.test(live) && won.tally === 'Cards won: 1', 'solo: line ' + JSON.stringify(won));
    check(!won.layout.overflowX && won.layout.fitsY, 'solo: layout ' + JSON.stringify(won.layout));
    // undo: tap again
    await tap(p, 2, false);
    const undone = { win: !!(await p.$('.tb-win')), lines: await p.$$eval('.tb-cell.is-line', e => e.length), count: await count(p), pressed: await p.getAttribute('[data-cell="2"]', 'aria-pressed') };
    check(!undone.win && undone.lines === 0 && undone.count === 5 && undone.pressed === 'false', 'solo: undo ' + JSON.stringify(undone));
    // keyboard: arrows move between squares, Enter marks
    await p.focus('[data-cell="7"]');
    await p.keyboard.press('ArrowDown');   // skips the free centre to 17
    const focused = await p.evaluate(() => document.activeElement.dataset.cell);
    await p.keyboard.press('Enter');
    await p.waitForFunction(() => window.__tbView.card.marks[17]);
    check(focused === '17', 'solo: arrow keys ' + focused);
    await p.screenshot({ path: `${OUT}/travel-bingo-solo-play.png` });
    // fresh card asks for a second tap when squares are marked
    const before = cardWords(await view(p));
    await p.click('[data-act=fresh]');
    const armed = (await p.textContent('[data-act=fresh]')).trim();
    check(cardWords(await view(p)) === before && /Tap again/.test(armed), 'solo: fresh needs a second tap');
    await p.click('[data-act=fresh]');
    await p.waitForFunction(b => window.__tbView.card.items.map(x => x ? x[1] : 'FREE').join(',') !== b, before);
    check(await count(p) === 1, 'solo: fresh card is clear');
    // blackout via the lobby: change options to full card and fill it
    await p.context().setOffline(false);
    p.once('dialog', d => d.accept());
    await p.click('.sg-bar >> text=End game');
    await p.waitForSelector('#sg-opt-win', { timeout: 10000 });
    await p.selectOption('#sg-opt-theme', 'easy');
    await p.selectOption('#sg-opt-win', 'full');
    await p.click('text=Play on this phone');
    await waitPhase(p, 'play');
    const fv = await view(p);
    check(fv.theme === 'easy' && fv.win === 'full', 'solo: options applied');
    for (let c = 0; c < 25; c++) if (c !== 12 && c !== 24) await tap(p, c);
    const notYet = !(await p.$('.tb-win'));
    const status = (await p.textContent('.tb-status')).trim();
    await tap(p, 24);
    await p.waitForSelector('.tb-win');
    check(notYet && /Fill the whole card/.test(status), 'solo: blackout needs every square ' + status);
    out.push({ test: 'solo', won, undone, armed, status, errors: p.errors });
    await p.context().close();
    log('solo done');
  }

  /* ===== 2. Online: three phones, two lines to win, forged moves, host reload, two rounds ===== */
  if (!ONLY || ONLY === 'online') {
    const A = await host(browser, 'Papa', { options: { theme: 'city', win: 'two' } });
    const B = await join(browser, 'Alexey', A.code);
    const C = await join(browser, 'Tun', A.code);
    await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
    await A.click('.sg-card .sg-btn >> text=Start with 3 players');
    await Promise.all([A, B, C].map(p => waitPhase(p, 'play')));
    const [va, vb, vc] = await Promise.all([A, B, C].map(view));
    const cards = [va, vb, vc].map(cardWords);
    check(new Set(cards).size === 3, 'online: everyone has a different card');
    check(va.theme === 'city' && vb.players.length === 3, 'online: theme and players');
    // each view carries only its own card
    const onlyOwn = await B.evaluate(c => { const s = JSON.stringify(window.__tbView); return !s.includes(JSON.stringify(c)); }, va.card.items);
    check(onlyOwn, 'online: a joiner received another card');

    // Alexey spots two things; the host's strip and feed show it
    await tap(B, 0); await tap(B, 1);
    await A.waitForFunction(() => window.__tbView.players.find(p => p.name === 'Alexey').count === 3);
    const firstItem = vb.card.items[1][1].toLowerCase();
    await C.waitForFunction(() => /Alexey/.test(document.querySelector('.tb-feed') ? document.querySelector('.tb-feed').textContent : ''));
    const feedC = (await C.textContent('.tb-feed')).replace(/\s+/g, ' ');
    const stripA = (await A.textContent('.tb-strip')).replace(/\s+/g, ' ');
    check(/Alexey spotted/.test(feedC) && feedC.toLowerCase().includes(firstItem.split(' ')[0]), 'online: feed ' + feedC);
    check(/Alexey \(?.*3 of 25 spotted/.test(stripA), 'online: strip ' + stripA);
    // undo removes the sighting
    await tap(B, 1, false);
    await C.waitForFunction(() => window.__tbView.feed.length === 1);

    // forged and invalid moves from Tun change nothing
    const snapBefore = JSON.stringify((await view(A)).players);
    await C.evaluate(r => {
      const bad = [{ type: 'mark', round: r, cardNo: 0, cell: 12, on: false }, { type: 'mark', round: r, cardNo: 0, cell: 25, on: true },
        { type: 'mark', round: r, cardNo: 0, cell: -1, on: true }, { type: 'mark', round: r, cardNo: 0, cell: '3', on: true },
        { type: 'mark', round: r, cardNo: 0, cell: 1.5, on: true }, { type: 'mark', round: r + 1, cardNo: 0, cell: 3, on: true },
        { type: 'mark', round: r, cardNo: 1, cell: 3, on: true }, { type: 'mark', round: r, cardNo: 0, cell: 3, on: 'yes' },
        { type: 'mark', round: r, cardNo: 0, cell: 3, on: true, seat: 1 }, { type: 'call' }, { type: 'next' }, { type: 'fresh' }, { type: 'zzz' }, null];
      bad.forEach(a => SGRoom.act(a));
    }, vc.round);
    await A.waitForTimeout(700);
    const afterForged = await view(A);
    const tunNow = afterForged.players.find(p => p.name === 'Tun');
    // the one forged move aimed at seat 1 ("seat": 1) lands on Tun's own card, never Alexey's
    const alexeyNow = afterForged.players.find(p => p.name === 'Alexey');
    const forged = { phase: afterForged.phase, tunCount: tunNow.count, alexeyCount: alexeyNow.count, round: afterForged.round };
    check(forged.phase === 'play' && forged.round === 1 && forged.alexeyCount === 2 && tunNow.count <= 2, 'online: forged ' + JSON.stringify(forged));
    if (tunNow.count === 2) await tap(C, 3, false);
    check(!(await B.$('[data-act=call]')) && !(await C.$('[data-act=call]')), 'online: no call button without a win');
    await B.screenshot({ path: `${OUT}/travel-bingo-online-play.png` });
    const playLayout = await layout(B);
    check(!playLayout.overflowX, 'online: overflow at 412 ' + JSON.stringify(playLayout));

    // Alexey makes one line (row 0): a Bingo! line but not yet the win
    for (const c of [1, 2, 3, 4]) await tap(B, c);
    const oneLine = { lines: await B.$$eval('.tb-cell.is-line', e => e.length), call: !!(await B.$('[data-act=call]')), status: (await B.textContent('.tb-status')).trim() };
    check(oneLine.lines === 5 && !oneLine.call && /One more to win/.test(oneLine.status), 'online: one line ' + JSON.stringify(oneLine));

    // the host's tab reloads mid round; everything carries on
    await A.reload();
    await waitPhase(A, 'play', 40000);
    await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 40000 });
    await B.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
    await C.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
    const ra = await view(A);
    const reload = { code: (await A.textContent('.sg-bar')).includes(A.code), sameCard: cardWords(ra) === cards[0], alexey: ra.players.find(p => p.name === 'Alexey').count };
    check(reload.code && reload.sameCard && reload.alexey === 6, 'online: host reload ' + JSON.stringify(reload));
    // column 0 makes the second line: the Call Bingo button appears for Alexey only
    for (const c of [5, 10, 15, 20]) await tap(B, c);
    await B.waitForSelector('[data-act=call]');
    await A.waitForFunction(() => window.__tbView.players.find(p => p.name === 'Alexey').ready);
    check(!(await C.$('[data-act=call]')) && !(await A.$('[data-act=call]')), 'online: only the winner sees Call Bingo');
    await B.screenshot({ path: `${OUT}/travel-bingo-online-call.png` });
    const callLayout = await layout(B);
    check(!callLayout.overflowX && callLayout.fitsY, 'online: call screen layout ' + JSON.stringify(callLayout));
    await B.click('[data-act=call]');
    await Promise.all([A, B, C].map(p => waitPhase(p, 'won')));
    const wc = await view(C);
    const wonText = (await C.textContent('#app')).replace(/\s+/g, ' ');
    const miniLines = await C.$$eval('.tb-mini .tb-cell.is-line', e => e.length);
    await C.screenshot({ path: `${OUT}/travel-bingo-online-won.png` });
    const r1 = { winner: wc.winner.name, sameCard: wc.winner.items.map(x => x ? x[1] : 'FREE').join(',') === cards[1], miniLines, text: /Alexey called Bingo!/.test(wonText), next: !!(await A.$('[data-act=next]')), nextOnJoiner: !!(await C.$('[data-act=next]')), layout: await layout(C) };
    check(r1.winner === 'Alexey' && r1.sameCard && r1.miniLines === 9 && r1.text && r1.next && !r1.nextOnJoiner, 'online: round 1 ' + JSON.stringify(r1));
    check(!r1.layout.overflowX, 'online: won overflow');
    // a forged next round from a joiner is ignored
    await C.evaluate(() => SGRoom.act({ type: 'next' }));
    await A.waitForTimeout(400);
    check((await view(A)).phase === 'won', 'online: joiner started the next round');

    // round 2: new cards, scores kept; Tun wins with the two diagonals
    await A.click('[data-act=next]');
    await Promise.all([A, B, C].map(p => p.waitForFunction(() => window.__tbView.phase === 'play' && window.__tbView.round === 2)));
    const v2 = await Promise.all([A, B, C].map(view));
    const cards2 = v2.map(cardWords);
    check(new Set(cards2).size === 3 && cards2[1] !== cards[1] && v2.every(v => v.card.marks.filter(Boolean).length === 1 && !v.feed.length), 'online: round 2 fresh cards');
    for (const c of [0, 6, 18, 24, 4, 8, 16, 20]) await tap(C, c);
    // a stale mark from round 1 is ignored
    await B.evaluate(() => SGRoom.act({ type: 'mark', round: 1, cardNo: 0, cell: 7, on: true }));
    await C.click('[data-act=call]');
    await Promise.all([A, B, C].map(p => p.waitForFunction(() => window.__tbView.phase === 'won' && window.__tbView.round === 2)));
    const f = await view(B);
    const scores = Object.fromEntries(f.players.map(p => [p.name, p.score]));
    check(f.winner.name === 'Tun' && scores.Alexey === 1 && scores.Tun === 1 && scores.Papa === 0 && f.players.find(p => p.name === 'Alexey').count === 1, 'online: scores ' + JSON.stringify(scores));
    await A.screenshot({ path: `${OUT}/travel-bingo-online-host-won.png` });
    out.push({ test: 'online', code: A.code, forged, oneLine, reload, r1, scores, errors: [A, B, C].flatMap(p => p.errors) });
    for (const p of [A, B, C]) await p.context().close();
    log('online done');
  }

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  out.filter(r => r.errors && r.errors.length).forEach(r => fails.push(r.test + ': page errors ' + r.errors.join(' | ')));
  if (fails.length) { console.error('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.error('all travel bingo checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
