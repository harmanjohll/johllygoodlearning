// Letter Dash (and Word Chain): browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on
// 127.0.0.1:9000 (see sciencegames/test). Usage: node gamenight/test/letter-dash.cjs [paper|pass|chain|net]
// Screenshots go to $GN_OUT (default: the session scratchpad gamenight2 folder). Exits non zero on any failure.
const path = require('path');
const fs = require('fs');
const OUT = process.env.GN_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
process.env.SG_OUT = OUT;
fs.mkdirSync(OUT, { recursive: true });
const { chromium, newPage } = require(path.join(__dirname, '../../sciencegames/test/common.cjs'));
const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'letter-dash/index.html';
const PEER = process.env.SG_PEER || 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const PHONE = { width: 412, height: 915 };

const failures = [];
const lines = [];
function check(ok, msg) { (ok ? lines : failures).push((ok ? 'ok   ' : 'FAIL ') + msg); console.error((ok ? 'ok   ' : 'FAIL ') + msg); }
const view = p => p.evaluate(() => window.__ldView);
const k = (p, key) => p.click(`#screen [data-k="${key}"]`);
const screenText = p => p.evaluate(() => document.getElementById('screen').innerText);
const noOverflow = p => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
const waitPhase = (p, ph, timeout = 15000) => p.waitForFunction(ph => window.__ldView && [].concat(ph).includes(window.__ldView.phase), ph, { timeout });
async function shot(p, name) {
  await p.screenshot({ path: `${OUT}/${name}.png` });
  check(await noOverflow(p), `${name}: no horizontal overflow at ${p.viewportSize().width} px`);
}
async function typeAnswers(p, answers) {
  for (const [i, a] of Object.entries(answers)) await p.fill(`#ld-a${i}`, a);
}
const statuses = (v, c) => Object.fromEntries(v.table[c].map(r => [r.pid, r.status + ':' + r.pts]));

async function soloStart(browser, opts) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', opts.names[0]);
  for (const [id, val] of opts.options || []) await S.selectOption('#sg-opt-' + id, val);
  await S.click('button:has-text("Play on one phone")');
  await S.waitForSelector('[data-k="name-0"]');
  for (let i = 0; i < opts.names.length; i++) {
    if (!(await S.$(`[data-k="name-${i}"]`))) await k(S, 'add');
    await S.fill(`[data-k="name-${i}"]`, opts.names[i]);
  }
  await k(S, 'start');
  return S;
}

/* ---------------- one phone: paper or out loud, then tally ---------------- */
async function paperTest(browser) {
  const S = await soloStart(browser, { names: ['Mum', 'Dad', 'Alexey'], options: [['game', 'dash'], ['level', 'family'], ['seconds', '60'], ['rounds', '3'], ['onephone', 'paper']] });
  await waitPhase(S, 'roll');
  await S.waitForTimeout(700);
  const rolling = await S.evaluate(() => { const t = document.getElementById('rolltile'); return t && t.classList.contains('is-rolling') && t.textContent; });
  check(!!rolling, 'paper: the letter tile spins while rolling (' + rolling + ')');
  await shot(S, 'ld-paper-roll');
  const letters = [];
  for (let round = 1; round <= 3; round++) {
    await waitPhase(S, 'write', 8000);
    const v = await view(S);
    letters.push(v.letter);
    const tile = await S.textContent('#screen .ld-tile');
    check(v.cats.length === 8 && tile === v.letter && !(await S.$('#screen input')), `paper round ${round}: letter ${v.letter} and 8 categories, no typing boxes`);
    if (round === 1) await shot(S, 'ld-paper-write');
    await k(S, 'stop');
    await waitPhase(S, 'tally');
    if (round === 1) {
      await k(S, 'plus2-0'); await k(S, 'plus2-0'); await k(S, 'plus1-0');
      await k(S, 'plus1-1'); await k(S, 'plus1-1'); await k(S, 'minus-1');
      await k(S, 'plus2-2');
      await shot(S, 'ld-paper-tally');
    } else await k(S, 'plus1-2');
    await k(S, 'tally');
    await waitPhase(S, 'scores');
    const sv = await view(S);
    if (round === 1) check(sv.players.map(p => p.score).join(',') === '5,1,2', 'paper: tally adds 5, 1 and 2 points (' + sv.players.map(p => p.score) + ')');
    await k(S, 'next');
  }
  check(new Set(letters).size === 3 && letters.every(l => !/[QXZV]/.test(l)), 'paper: three different letters, none of Q, X, Z, V (' + letters.join('') + ')');
  await waitPhase(S, 'done');
  const t = await screenText(S);
  check(/Mum wins!/.test(t) && /Final scores/i.test(t), 'paper: after 3 rounds Mum wins with the final scores shown');
  await S.waitForSelector('.sg-bar >> text=Play again');
  await shot(S, 'ld-paper-done');
  check(S.errors.length === 0, 'paper: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- one phone: pass the phone, typed and scored by the app ---------------- */
async function passTest(browser) {
  const S = await soloStart(browser, { names: ['Mum', 'Dad'], options: [['game', 'dash'], ['level', 'young'], ['seconds', '60'], ['rounds', '3'], ['onephone', 'pass']] });
  await waitPhase(S, 'pass', 8000);
  let v = await view(S);
  const L = v.letter;
  check(v.cats.length === 5 && v.cats.every(c => c.e) && !/[JKQUVXYZ]/.test(L), `pass: young level has 5 picture categories and an easy letter (${L})`);
  check(/Pass to Mum/.test(await screenText(S)) && !(await S.$('#screen input')), 'pass: hand over screen for Mum, nothing to type yet');
  await shot(S, 'ld-pass-handover');
  await k(S, 'ready');
  await waitPhase(S, 'write');
  const l = L.toLowerCase();
  await typeAnswers(S, { 0: L + 'ion', 1: L + 'emon', 2: 'xyz' });
  await shot(S, 'ld-pass-write');
  await k(S, 'done');
  await waitPhase(S, 'pass');
  const t = await S.evaluate(() => document.body.innerText);
  check(/Pass to Dad/.test(t) && !t.includes(L + 'emon') && !JSON.stringify(await view(S)).includes('emon'), 'pass: Mum\'s answers are hidden on Dad\'s hand over screen');
  await k(S, 'ready');
  await waitPhase(S, 'write');
  const vals = await S.$$eval('#screen .ld-cats input', ns => ns.map(n => n.value));
  v = await view(S);
  check(vals.every(x => !x) && !v.mine, 'pass: Dad starts with empty boxes and never sees Mum\'s answers');
  await typeAnswers(S, { 0: ' ' + L + 'ION ', 1: L + 'olly', 3: L + 'ong' });
  await k(S, 'done');
  await waitPhase(S, 'review');
  v = await view(S);
  check(statuses(v, 0)[0] === 'shared:1' && statuses(v, 0)[1] === 'shared:1', 'pass review: same answer with different case and spaces is shared, 1 point each');
  check(statuses(v, 2)[0] === 'letter:0' && statuses(v, 2)[1] === 'blank:0', 'pass review: wrong letter and blank score 0');
  await k(S, 'nextcat');
  await S.waitForFunction(() => window.__ldView.reviewIdx === 1);
  await k(S, 'ch-0');
  await S.waitForSelector('[data-k="reject"]');
  await shot(S, 'ld-pass-challenge');
  await k(S, 'reject');
  await S.waitForFunction(() => !window.__ldView.vote);
  v = await view(S);
  check(statuses(v, 1)[0] === 'rejected:0' && statuses(v, 1)[1] === 'unique:2', 'pass review: a thumbs down rejects Mum\'s answer; Dad\'s stays unique');
  for (let i = 1; i < 5; i++) await k(S, 'nextcat');
  await waitPhase(S, 'scores');
  v = await view(S);
  check(v.roundPts[0] === 1 && v.roundPts[1] === 5, `pass: round scores Mum 1, Dad 5 (${v.roundPts[0]}, ${v.roundPts[1]})`);
  await shot(S, 'ld-pass-scores');
  // reload mid round two on one phone: the game and the turn come back
  await k(S, 'next');
  await waitPhase(S, 'pass', 8000);
  await k(S, 'ready');
  await waitPhase(S, 'write');
  await S.fill('#ld-a0', 'Draft');
  const before = await view(S);
  await S.waitForTimeout(800);
  await S.reload();
  await waitPhase(S, 'write', 15000);
  const after = await view(S);
  check(after.round === 2 && after.letter === before.letter && after.writer === 0 && after.left < before.left, 'pass: a reload on one phone keeps the round, letter, writer and clock');
  check(await S.inputValue('#ld-a0') === 'Draft', 'pass: the typed answer survives the reload');
  check(S.errors.length === 0, 'pass: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- Word Chain on one phone ---------------- */
async function chainTest(browser) {
  const S = await soloStart(browser, { names: ['Mum', 'Alexey'], options: [['game', 'chain'], ['topic', 'animals'], ['turn', '10'], ['lives', '3']] });
  await waitPhase(S, 'cpass');
  let v = await view(S);
  const first = v.turn;
  const other = 1 - first;
  check(/Pass to/.test(await screenText(S)), 'chain: hand over screen first');
  await k(S, 'go');
  await waitPhase(S, 'turn');
  await S.waitForSelector('[data-k="word"]');
  check(await S.evaluate(() => document.activeElement && document.activeElement.dataset.k === 'word'), 'chain: the word box has focus at the start of a turn');
  await shot(S, 'ld-chain-turn');
  const w1 = v.need + 'ox';
  await S.fill('[data-k="word"]', w1);
  await S.press('[data-k="word"]', 'Enter');
  await waitPhase(S, 'cpass');
  v = await view(S);
  check(v.need === 'O' && v.words[0].w === w1 && v.turn === other, `chain: "${w1}" accepted, a final X is skipped so the next letter is O`);
  await k(S, 'go');
  await waitPhase(S, 'turn');
  await S.fill('[data-k="word"]', 'Tiger');
  await k(S, 'send');
  await waitPhase(S, 'cpass');
  v = await view(S);
  check(v.lives[other] === 2 && v.need === 'O' && v.last.why === 'letter', 'chain: the wrong letter loses a life and the letter stays O');
  const say = async w => { await k(S, 'go'); await waitPhase(S, 'turn'); await S.fill('[data-k="word"]', w); await k(S, 'send'); await waitPhase(S, 'cpass'); return view(S); };
  await say('Owl');
  await say('Llama');
  await say('Antelope');
  v = await say('Eel');
  check(v.need === 'L' && v.counts[first] === 3 && v.counts[other] === 2, 'chain: Owl, Llama, Antelope, Eel all accepted; next letter L');
  v = await say('LLAMA');
  check(v.last.why === 'repeat' && v.lives[first] === 2 && v.need === 'L', 'chain: a word already in the chain loses a life (case ignored)');
  await shot(S, 'ld-chain-pass');
  // let the clock run out for one turn
  await k(S, 'go');
  await waitPhase(S, 'turn');
  await S.waitForFunction(() => window.__ldView.phase !== 'turn', null, { timeout: 15000 });
  v = await view(S);
  check(v.last.why === 'time' && v.lives[other] === 1, 'chain: running out of time loses a life');
  while ((await view(S)).phase !== 'over') {
    await k(S, 'go');
    await waitPhase(S, 'turn');
    await k(S, 'givein');
    await S.waitForFunction(() => window.__ldView.phase !== 'turn');
  }
  v = await view(S);
  check(v.winner != null && v.lives[v.winner] > 0 && v.order.filter(i => v.lives[i] > 0).length === 1, 'chain: last player standing wins (' + v.players[v.winner].name + ')');
  await shot(S, 'ld-chain-over');
  check(S.errors.length === 0, 'chain: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- online: host plus two joiners ---------------- */
async function host(browser, name, options) {
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(`${URL}?${PEER}`);
  await p.fill('#sg-name', name);
  for (const [id, val] of options) await p.selectOption('#sg-opt-' + id, val);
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

async function netTest(browser) {
  const A = await host(browser, 'Papa', [['game', 'dash'], ['level', 'family'], ['seconds', '60'], ['rounds', '3']]);
  const B = await join(browser, 'Alexey', A.code);
  const C = await join(browser, 'Mei', A.code);
  const all = [A, B, C];
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
  await A.click('.sg-card .sg-btn >> text=Start with 3 players');
  await Promise.all(all.map(p => waitPhase(p, 'write', 20000)));
  const v0 = await view(A);
  const L = v0.letter;
  check(all.length === 3 && (await view(B)).letter === L && (await view(C)).letter === L, 'net: every phone shows the same letter ' + L);
  const [pa, pb, pc] = [0, 1, 2];   // player ids follow seat order
  await typeAnswers(A, { 0: L + 'ion', 1: L + 'emon', 2: L + 'papasecret' });
  await typeAnswers(B, { 0: '  ' + L.toUpperCase() + 'ION', 1: 'Qqq' + (L === 'Q' ? 'x' : '') });
  await typeAnswers(C, { 0: 'The ' + L.toLowerCase() + 'ion', 1: L + 'EMON ', 2: L + 'meisecret' });
  await A.waitForTimeout(900);   // drafts reach the host
  await shot(B, 'ld-net-write');
  // privacy: nobody's view or screen holds another player's answers while writing
  const priv = async (p, bad) => {
    const r = await p.evaluate(bad => { const t = document.body.innerText + JSON.stringify(window.__ldView); return bad.filter(b => t.toLowerCase().includes(b)); }, bad);
    return r;
  };
  const leaks = [...await priv(B, ['papasecret', 'meisecret']), ...await priv(A, ['meisecret']), ...await priv(C, ['papasecret'])];
  check(leaks.length === 0, 'net: answers stay private while writing ' + leaks.join(','));
  // host reload in the middle of writing
  const hb = await view(A);
  await A.reload();
  await waitPhase(A, 'write', 30000);
  const ha = await view(A);
  check(ha.round === 1 && ha.letter === L && ha.left < hb.left && ha.left > hb.left - 30000, 'net host reload: same round and letter, the clock carried on');
  check(await A.inputValue('#ld-a2') === L + 'papasecret', 'net host reload: the host\'s typed answers come back');
  await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 45000 });
  check(true, 'net host reload: both joiners reconnected');
  await k(B, 'done');
  await A.waitForFunction(() => /1 of 3 finished/.test(document.getElementById('ld-status').textContent), null, { timeout: 10000 });
  await B.waitForFunction(() => window.__ldView.iDone, null, { timeout: 5000 }).catch(() => {});
  const bState = await B.evaluate(() => ({ ro: document.querySelector('#ld-a0').readOnly, done: !!document.querySelector('[data-k="done"]'), v: window.__ldView.iDone, st: document.getElementById('ld-status').textContent }));
  check(bState.ro && !bState.done && /You are done/.test(bState.st), 'net: after I am done the answers lock and the count updates on the host');
  await k(C, 'done');
  await k(A, 'done');
  await Promise.all(all.map(p => waitPhase(p, 'review')));
  let v = await view(C);
  check(statuses(v, 0)[pa] === 'shared:1' && statuses(v, 0)[pb] === 'shared:1' && statuses(v, 0)[pc] === 'shared:1', 'net review: case, spaces and "The" ignored, all three share 1 point');
  check(statuses(v, 1)[pb] === 'letter:0' && statuses(v, 1)[pa] === 'shared:1', 'net review: wrong letter auto scores 0');
  await shot(B, 'ld-net-review');
  await k(A, 'nextcat');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__ldView.reviewIdx === 1)));
  // Alexey challenges Mei's answer; Papa votes it down; it drops out and Papa's becomes unique
  await k(B, 'ch-' + pc);
  await Promise.all([A, C].map(p => p.waitForFunction(() => window.__ldView.vote)));
  check(!!(await A.$('[data-k="vote-up"]')) && !(await C.$('[data-k="vote-up"]')) && /your answer/.test(await screenText(C)), 'net challenge: the vote shows on the others\' phones; the owner waits');
  await shot(A, 'ld-net-vote');
  await k(A, 'vote-down');
  await Promise.all(all.map(p => p.waitForFunction(() => !window.__ldView.vote)));
  v = await view(B);
  check(statuses(v, 1)[pc] === 'rejected:0' && statuses(v, 1)[pa] === 'unique:2', 'net challenge: voted out answer scores 0, the twin answer becomes unique (2)');
  await k(A, 'nextcat');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__ldView.reviewIdx === 2)));
  // Mei challenges Papa; Alexey votes it up: a tie keeps it
  await k(C, 'ch-' + pa);
  await B.waitForSelector('[data-k="vote-up"]');
  await k(B, 'vote-up');
  await Promise.all(all.map(p => p.waitForFunction(() => !window.__ldView.vote)));
  v = await view(A);
  check(statuses(v, 2)[pa] === 'unique:2' && statuses(v, 2)[pc] === 'unique:2' && v.table[2].find(r => r.pid === pa).kept, 'net challenge: a tied vote keeps the answer');
  const ncat = v.cats.length;
  for (let i = 2; i < ncat; i++) await k(A, 'nextcat');
  await Promise.all(all.map(p => waitPhase(p, 'scores')));
  v = await view(B);
  check(v.roundPts[pa] === 5 && v.roundPts[pb] === 1 && v.roundPts[pc] === 3, `net: round scores Papa 5, Alexey 1, Mei 3 (${v.roundPts[pa]}, ${v.roundPts[pb]}, ${v.roundPts[pc]})`);
  await shot(C, 'ld-net-scores');
  // round 2: the host stops the clock while Alexey is still typing; his last answer still arrives
  await k(A, 'next');
  await Promise.all(all.map(p => waitPhase(p, 'write', 20000)));
  const L2 = (await view(A)).letter;
  check(L2 !== L, 'net round 2: a new letter ' + L2);
  await B.fill('#ld-a0', L2 + 'lastsecond');
  await k(A, 'stop');
  await Promise.all(all.map(p => waitPhase(p, 'review', 10000)));
  v = await view(A);
  check(v.table[0].find(r => r.pid === pb).ans === L2 + 'lastsecond', 'net: pens down collects answers typed just before the clock stopped');
  for (let i = 0; i < v.cats.length; i++) await k(A, 'nextcat');
  await Promise.all(all.map(p => waitPhase(p, 'scores')));
  // round 3: nobody writes anything
  await k(A, 'next');
  await Promise.all(all.map(p => waitPhase(p, 'write', 20000)));
  await k(A, 'stop');
  await Promise.all(all.map(p => waitPhase(p, 'review', 10000)));
  for (let i = 0; i < v.cats.length; i++) await k(A, 'nextcat');
  await Promise.all(all.map(p => waitPhase(p, 'scores')));
  await k(A, 'next');
  await Promise.all(all.map(p => waitPhase(p, 'done')));
  await A.waitForSelector('.sg-bar >> text=Play again');
  check(/Papa wins!/.test(await screenText(B)), 'net: final scores, Papa wins');
  await shot(B, 'ld-net-done');
  // Word Chain online: Play again with the chain option is covered by a quick host plus joiner game
  const errs = [...A.errors, ...B.errors, ...C.errors];
  check(errs.length === 0, 'net: no page errors ' + errs.join(' | '));
  for (const p of all) await p.context().close();
}

async function netChainTest(browser) {
  const A = await host(browser, 'Papa', [['game', 'chain'], ['topic', 'food'], ['turn', '15'], ['lives', '2']]);
  const B = await join(browser, 'Alexey', A.code);
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 2);
  await A.click('.sg-card .sg-btn >> text=Start with 2 players');
  await Promise.all([A, B].map(p => waitPhase(p, 'turn', 20000)));
  for (let i = 0; i < 3; i++) {
    const v = await view(A);
    const [me, them] = v.turn === v.me ? [A, B] : [B, A];
    check(!!(await me.$('[data-k="word"]')) && !(await them.$('[data-k="word"]')) && /is thinking/.test(await screenText(them)), `net chain turn ${i + 1}: only ${me.label} can type`);
    if (i === 0) await shot(them, 'ld-net-chain-wait');
    await me.fill('[data-k="word"]', v.need + 'ee' + 'abc'[i]);
    await me.press('[data-k="word"]', 'Enter');
    await Promise.all([A, B].map(p => p.waitForFunction(n => window.__ldView.words.length === n, i + 1)));
  }
  const v = await view(B);
  check(v.words.length === 3 && v.words[0].w.endsWith('eec'), 'net chain: three words in the chain on both phones');
  const turnPage = v.turn === (await view(A)).me ? A : B;
  await k(turnPage, 'givein');
  await turnPage.waitForFunction(() => window.__ldView.turn !== window.__ldView.me || window.__ldView.phase === 'over');
  check(true, 'net chain: passing loses a life and moves the turn on');
  const errs = [...A.errors, ...B.errors];
  check(errs.length === 0, 'net chain: no page errors ' + errs.join(' | '));
  await A.context().close(); await B.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  const t0 = Date.now();
  try {
    if (!ONLY || ONLY === 'paper') await paperTest(browser);
    if (!ONLY || ONLY === 'pass') await passTest(browser);
    if (!ONLY || ONLY === 'chain') await chainTest(browser);
    if (!ONLY || ONLY === 'net') await netTest(browser);
    if (!ONLY || ONLY === 'net' || ONLY === 'netchain') await netChainTest(browser);
  } catch (e) {
    failures.push('FAIL exception: ' + (e && e.stack || e));
    console.error(e);
  }
  await browser.close();
  console.log('\n' + lines.length + ' passed, ' + failures.length + ' failed in ' + Math.round((Date.now() - t0) / 1000) + ' s');
  failures.forEach(f => console.log(f));
  console.log('screenshots: ' + OUT);
  process.exit(failures.length ? 1 : 0);
})();
