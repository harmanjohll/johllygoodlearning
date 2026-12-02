// Would You Rather: browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000
// (see sciencegames/test). Usage: node gamenight/test/would-you-rather.cjs [solo|net]
// Screenshots go to $GN_OUT (default: the session scratchpad gamenight2 folder). Exits non zero on any failure.
const path = require('path');
const fs = require('fs');
const OUT = process.env.GN_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
process.env.SG_OUT = OUT;
fs.mkdirSync(OUT, { recursive: true });
const { chromium, newPage } = require(path.join(__dirname, '../../sciencegames/test/common.cjs'));
const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'would-you-rather/index.html';
const PEER = process.env.SG_PEER || 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const PHONE = { width: 412, height: 915 };

const failures = [];
const lines = [];
function check(ok, msg) { (ok ? lines : failures).push((ok ? 'ok   ' : 'FAIL ') + msg); console.error((ok ? 'ok   ' : 'FAIL ') + msg); }
const view = p => p.evaluate(() => window.__wyrView);
const k = (p, key) => p.click(`#screen [data-k="${key}"]`);
const screenText = p => p.evaluate(() => document.getElementById('screen').innerText);
const noOverflow = p => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
const waitView = (p, fn, arg, timeout = 15000) => p.waitForFunction(fn, arg, { timeout }).then(() => view(p));
async function shot(p, name, full) { await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: !!full }); check(await noOverflow(p), `${name}: no horizontal overflow`); }

async function host(browser, name, opts = {}) {
  const p = await newPage(browser, { viewport: opts.viewport || PHONE });
  await p.goto(`${URL}?${PEER}`);
  await p.fill('#sg-name', name);
  for (const [id, v] of Object.entries(opts.options || {})) await p.selectOption('#sg-opt-' + id, v);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  p.label = name;
  return p;
}
async function join(browser, name, code) {
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(`${URL}?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  p.label = name;
  return p;
}

/* ---------------- data ---------------- */
async function dataTest(browser) {
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(URL);
  const d = await p.evaluate(() => ({ n: window.WYR_DILEMMAS.length, packs: window.WYR_PACKS.map(x => x.name + ':' + x.count), ids: new Set(window.WYR_DILEMMAS.map(x => x.id)).size, text: JSON.stringify(window.WYR_DILEMMAS) }));
  check(d.n >= 150 && d.ids === d.n, `data: ${d.n} dilemmas, unique ids (${d.packs.join(', ')})`);
  check(!/[–—]/.test(d.text), 'data: no en or em dashes');
  await p.context().close();
}

/* ---------------- one device: just talk ---------------- */
async function soloTalk(browser) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', 'Mum');
  await S.selectOption('#sg-opt-rounds', '5');
  await S.selectOption('#sg-opt-pack', 'singapore');
  await S.click('text=Play on one phone');
  await S.waitForSelector('[data-k="style-talk"]');
  await shot(S, 'wyr-solo-setup', true);
  await k(S, 'style-talk');
  let v = await waitView(S, () => window.__wyrView.phase === 'talk');
  check(v.d && v.d.pack === 'singapore' && v.round === 1, 'talk: round 1 shows a Singapore dilemma');
  await k(S, 'hand-a'); await k(S, 'hand-a'); await k(S, 'hand-b'); await k(S, 'hand-b');
  await k(S, 'undo');
  v = await waitView(S, () => window.__wyrView.tally.a + window.__wyrView.tally.b === 3);
  check(v.tally.a === 2 && v.tally.b === 1, 'talk: tally counts hands and undo removes the last tap');
  check(/67%/.test(await screenText(S)), 'talk: split bar shows 67%');
  await shot(S, 'wyr-solo-talk');
  const first = v.d.id;
  await k(S, 'skip');
  v = await waitView(S, id => window.__wyrView.d.id !== id, first);
  check(v.round === 1 && v.tally.a === 0, 'talk: skip gives a new dilemma in the same round');
  const seen = new Set([first, v.d.id]);
  for (let r = 1; r <= 5; r++) {
    await k(S, 'next');
    if (r < 5) { v = await waitView(S, n => window.__wyrView.round === n, r + 1); seen.add(v.d.id); }
  }
  v = await waitView(S, () => window.__wyrView.phase === 'done');
  check(seen.size === 6, 'talk: no repeated dilemmas (' + seen.size + ' distinct)');
  check(/That is a wrap/.test(await screenText(S)), 'talk: summary after 5 rounds');
  await S.waitForSelector('.sg-bar >> text=Play again');
  check(S.errors.length === 0, 'talk: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- one device: take turns, predict the room ---------------- */
async function soloTurns(browser) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', 'Dad');
  await S.selectOption('#sg-opt-rounds', '5');
  await S.selectOption('#sg-opt-pack', 'mixed');
  await S.selectOption('#sg-opt-predict', 'on');
  await S.click('text=Play on one phone');
  await S.waitForSelector('[data-k="name-0"]');
  await S.fill('[data-k="name-0"]', 'Dad');
  await S.fill('[data-k="name-1"]', 'Alexey');
  await k(S, 'add');
  await S.fill('[data-k="name-2"]', 'Gran');
  await k(S, 'start');
  await S.waitForSelector('[data-k="pred-a"]');
  const picks = [['a', 'a'], ['b', 'a'], ['a', 'b']];   // [prediction, vote] per player: a wins 2 to 1
  for (let i = 0; i < 3; i++) {
    const head = await S.textContent('#screen .wyr-h2');
    check(head.startsWith(['Dad', 'Alexey', 'Gran'][i]), `turns: heading names the player (${head})`);
    await k(S, 'pred-' + picks[i][0]);
    await S.waitForSelector('[data-k="pick-a"]');
    if (i === 0) await shot(S, 'wyr-solo-turn');
    const before = await screenText(S);
    check(!/Your pick|Picked by/.test(before), 'turns: earlier picks stay hidden');
    await k(S, 'pick-' + picks[i][1]);
    if (i < 2) await S.waitForFunction(n => window.__wyrView.turn && window.__wyrView.turn.idx === n, i + 1);
  }
  const v = await waitView(S, () => window.__wyrView.phase === 'reveal');
  check(v.result.a === 2 && v.result.b === 1 && v.result.winner === 'a', 'turns: reveal counts 2 to 1');
  check(JSON.stringify(v.result.right) === '[0,2]' && v.players[0].score === 1 && v.players[1].score === 0 && v.players[2].score === 1, 'turns: right predictions score a point');
  const txt = await screenText(S);
  check(/Dad/.test(txt) && /Dad and Gran guessed right/.test(txt), 'turns: reveal names who guessed right');
  await shot(S, 'wyr-solo-reveal', true);
  await k(S, 'end');
  await waitView(S, () => window.__wyrView.phase === 'done');
  await shot(S, 'wyr-solo-done', true);
  check(S.errors.length === 0, 'turns: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- host plus two joiners ---------------- */
async function netTest(browser) {
  const A = await host(browser, 'Papa', { options: { predict: 'on', rounds: '5', secs: '30' } });
  const B = await join(browser, 'Alexey', A.code);
  const C = await join(browser, 'Mei', A.code);
  const all = [A, B, C];
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
  await A.click('.sg-card .sg-btn >> text=Start with 3 players');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView && window.__wyrView.phase === 'predict', null, { timeout: 20000 })));
  const ids = await Promise.all(all.map(p => view(p).then(v => v.d.id)));
  check(new Set(ids).size === 1, 'net: everyone sees the same dilemma');
  await k(B, 'pred-a');
  await C.waitForFunction(() => /1 of 3 have guessed/.test(document.getElementById('screen').innerText));
  const cv = await view(C);
  check(cv.players[1].done && !JSON.stringify(cv).includes('"myPred":"a"') && !('preds' in cv), 'net: others see that Alexey guessed, not what');
  await shot(C, 'wyr-net-predict');
  await k(A, 'pred-b');
  await k(C, 'pred-a');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.phase === 'vote')));
  check(true, 'net: once all guessed, voting starts');
  await k(B, 'pick-b');
  await C.waitForFunction(() => /1 of 3 have picked/.test(document.getElementById('screen').innerText));
  const cvote = await view(C);
  const ctext = await screenText(C);
  check(!cvote.result && !/Picked by/.test(ctext) && cvote.myVote === null, 'net: a vote in progress shows only who is done');
  await B.waitForFunction(() => window.__wyrView.myVote === 'b');
  check(/Your pick/.test(await screenText(B)), 'net: the voter sees their own pick');
  await k(B, 'pick-a');   // change of mind
  await shot(B, 'wyr-net-vote');
  await k(A, 'pick-a');
  await k(C, 'pick-b');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.phase === 'reveal')));
  let v = await view(C);
  check(v.result.a === 2 && v.result.b === 1 && v.result.votes[1] === 'a' && v.result.votes[2] === 'b', 'net: reveal shows the split and who picked what (Alexey changed his mind)');
  check(v.players[1].score === 1 && v.players[2].score === 1 && v.players[0].score === 0, 'net: Alexey and Mei predicted the room');
  const rtxt = await screenText(B);
  check(/Picked by|Papa/.test(rtxt) && /Mei/.test(rtxt), 'net: names appear under each side');
  await shot(B, 'wyr-net-reveal', true);
  check(/Waiting for the host/.test(rtxt), 'net: joiners wait for the host');

  // round 2: the host reloads mid vote and play continues
  await k(A, 'next');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.round === 2 && window.__wyrView.phase === 'predict')));
  for (const p of all) await k(p, 'pred-b');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.phase === 'vote')));
  await k(C, 'pick-b');
  await A.waitForFunction(() => window.__wyrView.players[2].done);
  const before = await view(A);
  await A.waitForTimeout(800);
  await A.reload();
  await A.waitForFunction(() => window.__wyrView && window.__wyrView.phase === 'vote', null, { timeout: 30000 });
  const after = await view(A);
  check(after.round === 2 && after.d.id === before.d.id && after.players[2].done && after.left < before.left, 'host reload: same round, same dilemma, Mei\'s vote kept, clock carried on');
  await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 45000 });
  check(true, 'host reload: joiners reconnected');
  await k(A, 'pick-a');
  await k(B, 'pick-b');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.round === 2 && window.__wyrView.phase === 'reveal', null, { timeout: 20000 })));
  v = await view(B);
  check(v.result.winner === 'b' && v.players[0].score === 1 && v.players[1].score === 2 && v.players[2].score === 2, 'after reload: round 2 resolves and scores add up');
  await A.setViewportSize({ width: 1280, height: 860 });
  await A.screenshot({ path: `${OUT}/wyr-net-host-laptop.png`, fullPage: true });
  await k(A, 'end');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__wyrView.phase === 'done')));
  const dt = await screenText(B);
  check(/Mind twins/.test(dt) && /Final scores/i.test(dt), 'done: summary with mind twins and final scores');
  await shot(B, 'wyr-net-done', true);
  const errs = [...A.errors, ...B.errors, ...C.errors];
  check(errs.length === 0, 'net: no page errors ' + errs.join(' | '));
  for (const p of all) await p.context().close();
}

/* ---------------- secret votes and the timer ---------------- */
async function secretTest(browser) {
  const A = await host(browser, 'Ma', { options: { secret: 'on', predict: 'off', secs: '15' } });
  const B = await join(browser, 'Ravi', A.code);
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 2);
  await A.click('.sg-card .sg-btn >> text=Start with 2 players');
  await Promise.all([A, B].map(p => p.waitForFunction(() => window.__wyrView && window.__wyrView.phase === 'vote', null, { timeout: 20000 })));
  await k(B, 'pick-a');
  const t0 = Date.now();
  await Promise.all([A, B].map(p => p.waitForFunction(() => window.__wyrView.phase === 'reveal', null, { timeout: 25000 })));
  const secs = (Date.now() - t0) / 1000;
  check(secs > 8 && secs < 20, `secret: the timer ends the vote when someone does not pick (${secs.toFixed(1)} s)`);
  const va = await view(A), vb = await view(B);
  check(!va.result.votes && !vb.result.votes && va.result.a === 1 && va.result.mine === null && vb.result.mine === 'a', 'secret: only totals travel; each player sees only their own pick');
  check(/Secret votes/.test(await screenText(A)) && !/Ravi \(you\)|Picked by/.test(await screenText(A)), 'secret: no names under the sides');
  await shot(B, 'wyr-secret-reveal', true);
  const errs = [...A.errors, ...B.errors];
  check(errs.length === 0, 'secret: no page errors ' + errs.join(' | '));
  await A.context().close(); await B.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  try {
    if (!ONLY || ONLY === 'solo') { await dataTest(browser); await soloTalk(browser); await soloTurns(browser); }
    if (!ONLY || ONLY === 'net') { await netTest(browser); await secretTest(browser); }
  } catch (e) {
    failures.push('FAIL exception: ' + (e && e.stack || e));
    console.error(e);
  }
  await browser.close();
  console.log('\n' + lines.length + ' passed, ' + failures.length + ' failed');
  failures.forEach(f => console.log(f));
  console.log('screenshots: ' + OUT);
  process.exit(failures.length ? 1 : 0);
})();
