// Fact or Fib: browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000
// (see sciencegames/test). Usage: node gamenight/test/fact-or-fib.cjs [solo|net]
// Screenshots go to $GN_OUT (default: the session scratchpad gamenight2 folder). Exits non zero on any failure.
const path = require('path');
const fs = require('fs');
const OUT = process.env.GN_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
process.env.SG_OUT = OUT;
fs.mkdirSync(OUT, { recursive: true });
const { chromium, newPage } = require(path.join(__dirname, '../../sciencegames/test/common.cjs'));
const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'fact-or-fib/index.html';
const PEER = process.env.SG_PEER || 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const PHONE = { width: 412, height: 915 };

const failures = [];
const lines = [];
function check(ok, msg) { (ok ? lines : failures).push((ok ? 'ok   ' : 'FAIL ') + msg); console.error((ok ? 'ok   ' : 'FAIL ') + msg); }
const view = p => p.evaluate(() => window.__fofView);
const k = (p, key) => p.click(`#screen [data-k="${key}"]`);
const screenText = p => p.evaluate(() => document.getElementById('screen').innerText);
const appText = p => p.evaluate(() => document.getElementById('app').textContent + document.querySelector('.sg-toasts').textContent);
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
  const d = await p.evaluate(() => ({ n: window.FOF_SETS.length, sg: window.FOF_SETS.filter(s => s.region === 'sg').length, ok: window.FOF_SETS.every(s => s.facts.length === 2 && s.fib && s.why), prompts: window.FOF_PROMPTS.length, text: JSON.stringify([window.FOF_SETS, window.FOF_PROMPTS]) }));
  check(d.n >= 60 && d.ok, `data: ${d.n} quick play sets (${d.sg} Singapore), each with two facts, a fib and a reason`);
  check(d.prompts >= 12, `data: ${d.prompts} writing prompts`);
  check(!/[–—]/.test(d.text), 'data: no en or em dashes');
  await p.context().close();
}

/* ---------------- Quick play together ---------------- */
async function soloTogether(browser) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', 'Mum');
  await S.selectOption('#sg-opt-sets', '5');
  await S.selectOption('#sg-opt-bank', 'sg');
  await S.click('text=Quick play on one phone');
  await S.waitForSelector('[data-k="style-together"]');
  await shot(S, 'fof-solo-setup', true);
  await k(S, 'style-together');
  let right = 0;
  const fibPositions = [];
  for (let n = 1; n <= 5; n++) {
    let v = await waitView(S, n => window.__fofView.phase === 'guess' && window.__fofView.setNo === n, n);
    check(!('fib' in v.q) && !('why' in v.q) && !v.result, `together ${n}: the fib stays hidden while guessing`);
    const lock = await S.$eval('#screen [data-k="lock"]', b => b.disabled);
    if (n === 1) check(lock, 'together: Lock in is disabled until a statement is tapped');
    const pick = n % 3;
    await k(S, 'st-' + pick);
    if (n === 1) await shot(S, 'fof-solo-guess');
    await k(S, 'lock');
    v = await waitView(S, () => window.__fofView.phase === 'reveal');
    fibPositions.push(v.q.fib);
    if (v.q.fib === pick) right++;
    check(v.team.right === right && v.team.of === n && v.q.why.length > 5, `together ${n}: reveal with reason; team score ${v.team.right} of ${v.team.of}`);
    if (n === 1) await shot(S, 'fof-solo-reveal', true);
    await k(S, 'next');
  }
  await waitView(S, () => window.__fofView.phase === 'done');
  check(new RegExp('You spotted ' + right + ' out of 5').test(await screenText(S)), 'together: final team score');
  check(new Set(fibPositions).size > 1 || fibPositions.length < 3, 'together: the fib is not always in the same place (' + fibPositions.join(',') + ')');
  await S.waitForSelector('.sg-bar >> text=Play again');
  check(S.errors.length === 0, 'together: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- Quick play, take turns ---------------- */
async function soloTurns(browser) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', 'Dad');
  await S.selectOption('#sg-opt-sets', '5');
  await S.selectOption('#sg-opt-bank', 'mixed');
  await S.click('text=Quick play on one phone');
  await S.waitForSelector('[data-k="name-0"]');
  await S.fill('[data-k="name-0"]', 'Dad');
  await S.fill('[data-k="name-1"]', 'Alexey');
  await k(S, 'add');
  await S.fill('[data-k="name-2"]', 'Gran');
  await k(S, 'start');
  await waitView(S, () => window.__fofView.phase === 'guess');
  const fib = await S.evaluate(() => { const v = window.__fofView; const s = window.FOF_SETS.find(x => v.q.st.includes(x.fib)); return v.q.st.indexOf(s.fib); });
  const wrong = (fib + 1) % 3;
  const picks = [fib, wrong, fib];
  for (let i = 0; i < 3; i++) {
    const head = await S.textContent('#screen .fof-h2');
    check(head.startsWith(['Dad', 'Alexey', 'Gran'][i]), `turns: heading names the player (${head})`);
    check(!/spotted|Guessed this one/.test(await screenText(S)), 'turns: earlier picks stay hidden');
    await k(S, 'st-' + picks[i]);
    if (i === 1) await shot(S, 'fof-solo-turn');
    await k(S, 'lock');
    if (i < 2) await S.waitForFunction(n => window.__fofView.turn === n, i + 1);
  }
  const v = await waitView(S, () => window.__fofView.phase === 'reveal');
  check(JSON.stringify(v.result.right) === '[0,2]' && v.players[0].score === 1 && v.players[1].score === 0 && v.players[2].score === 1, 'turns: Dad and Gran spot the fib and score');
  check(/Dad and Gran spotted it/.test(await screenText(S)), 'turns: reveal says who spotted it');
  await shot(S, 'fof-solo-turns-reveal', true);
  await k(S, 'end');
  await waitView(S, () => window.__fofView.phase === 'done');
  check(/wins!|draw/i.test(await screenText(S)), 'turns: final scores');
  check(S.errors.length === 0, 'turns: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- online: host plus two joiners ---------------- */
const LINES = {
  Papa: ['I have climbed Mount Kinabalu', 'I can whistle with my fingers', 'I once ate twelve curry puffs'],
  Alexey: ['I have seen a comet with a telescope', 'I scored a goal from the halfway line', 'I have a pet tarantula'],
  Mei: ['I was born in Penang', 'I collect snow globes', 'I have met a real astronaut'],
};
async function writeLines(p, who, useIdea) {
  await p.waitForSelector('#screen [data-k="fact-0"]');
  if (useIdea) {
    await p.click('#screen [data-k="fact-1"]');
    await k(p, 'idea-0');
    const val = await p.inputValue('#screen [data-k="fact-1"]');
    const ideas = await p.evaluate(() => window.FOF_PROMPTS);
    check(ideas.includes(val), `write: tapping an idea starts the line ("${val.trim()}…")`);
  }
  const [a, b, f] = LINES[who];
  await p.fill('#screen [data-k="fact-0"]', a);
  await p.fill('#screen [data-k="fact-1"]', b);
  await p.fill('#screen [data-k="fib"]', f);
}
async function netTest(browser) {
  const A = await host(browser, 'Papa', { options: { secs: '30' } });
  const B = await join(browser, 'Alexey', A.code);
  const C = await join(browser, 'Mei', A.code);
  const all = [A, B, C];
  const byName = { Papa: A, Alexey: B, Mei: C };
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
  await A.click('.sg-card .sg-btn >> text=Start with 3 players');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__fofView && window.__fofView.phase === 'write', null, { timeout: 20000 })));

  await writeLines(B, 'Alexey', true);
  await shot(B, 'fof-net-write', true);
  await k(B, 'submit');
  await B.waitForFunction(() => window.__fofView.myEntry);
  // C is half way through typing when B's ready tick arrives: the text box must keep its text and focus
  await C.waitForSelector('#screen [data-k="fact-0"]');
  await C.click('#screen [data-k="fact-0"]');
  await C.keyboard.type('I was born');
  await C.waitForFunction(() => window.__fofView.ready[1]);
  await C.keyboard.type(' in Penang');
  const cState = await C.evaluate(() => ({ val: document.querySelector('[data-k="fact-0"]').value, focus: document.activeElement.dataset.k }));
  check(cState.val === 'I was born in Penang' && cState.focus === 'fact-0', 'write: another player getting ready does not disturb typing (' + JSON.stringify(cState) + ')');
  for (const p of [A, C]) {
    const t = await appText(p), v = JSON.stringify(await view(p));
    check(!LINES.Alexey.some(l => t.includes(l) || v.includes(l)), `write: ${p.label} cannot see Alexey's lines`);
  }
  check(/You are ready/.test(await screenText(B)) && /Your fib/i.test(await screenText(B)), 'write: Alexey sees his own lines with his fib marked');
  await shot(B, 'fof-net-ready');
  // host can start early once 2 are ready; here everyone finishes, so voting starts by itself
  await writeLines(C, 'Mei');
  await C.fill('#screen [data-k="fact-0"]', LINES.Mei[0]);
  await k(C, 'submit');
  await A.waitForFunction(() => !document.querySelector('#screen [data-k="start-votes"]').disabled);
  check(true, 'write: the host can start voting once 2 are ready');
  await writeLines(A, 'Papa');
  await k(A, 'submit');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__fofView.phase === 'vote', null, { timeout: 15000 })));
  check(true, 'write: once everyone is ready, voting starts');

  const scores = { Papa: 0, Alexey: 0, Mei: 0 };
  const names = ['Papa', 'Alexey', 'Mei'];
  for (let turn = 1; turn <= 3; turn++) {
    await Promise.all(all.map(p => p.waitForFunction(t => window.__fofView.phase === 'vote' && window.__fofView.turnNo === t, turn, { timeout: 30000 })));
    const v0 = await view(A);
    const au = names[v0.author];
    const auPage = byName[au];
    const others = names.filter(n => n !== au);
    const fibText = LINES[au][2];
    const fibPos = v0.st.indexOf(fibText);
    check(fibPos >= 0 && LINES[au].every(l => v0.st.includes(l)), `turn ${turn}: everyone sees ${au}'s three lines`);
    // secrecy: nobody but the author is told where the fib is
    for (const n of others) {
      const p = byName[n];
      const v = await view(p);
      const marked = await p.evaluate(() => document.querySelectorAll('#screen .fof-tag, #screen .is-fib, #screen .is-mine-fib, #screen .is-true').length);
      check(!('fib' in v) && !('live' in v) && marked === 0 && !JSON.stringify(v).includes('"raw"'), `turn ${turn}: ${n}'s screen and view do not reveal ${au}'s fib`);
    }
    const av = await view(auPage);
    check(av.fib === fibPos && /hot seat/.test(await screenText(auPage)), `turn ${turn}: the author sees their own fib marked`);
    if (turn === 1) await shot(byName[others[0]], 'fof-net-vote');
    // first voter spots it, second is fooled
    const [spot, fool] = others;
    await k(byName[spot], 'st-' + fibPos);
    await auPage.waitForFunction(n => /Votes so far|\(you\)/.test(document.getElementById('screen').innerHTML) && document.getElementById('screen').innerText.includes(n), spot);
    check(true, `turn ${turn}: ${au} sees ${spot}'s vote arrive`);
    if (turn === 1) await shot(auPage, 'fof-net-hotseat');
    const fv = await view(byName[fool]);
    check(!('live' in fv) && fv.votes === 1, `turn ${turn}: ${fool} sees only the count (1 of 2)`);

    if (turn === 2) {   // the host reloads mid vote and the game carries on
      const before = await view(A);
      await A.waitForTimeout(800);
      await A.reload();
      await A.waitForFunction(() => window.__fofView && window.__fofView.phase === 'vote', null, { timeout: 30000 });
      const after = await view(A);
      check(after.turnNo === 2 && after.author === before.author && JSON.stringify(after.st) === JSON.stringify(before.st) && after.votes === 1 && after.left < before.left,
        'host reload: same turn, same lines, the vote already cast is kept, clock carried on');
      await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 45000 });
      check(true, 'host reload: joiners reconnected');
    }
    await k(byName[fool], 'st-' + ((fibPos + 1) % 3));
    await Promise.all(all.map(p => p.waitForFunction(t => window.__fofView.phase === 'reveal' && window.__fofView.turnNo === t, turn, { timeout: 20000 })));
    scores[spot] += 1; scores[au] += 1;
    const rv = await view(C);
    check(rv.result.fib === fibPos && names.every((n, i) => rv.players[i].score === scores[n]), `turn ${turn}: reveal; ${spot} +1 for spotting, ${au} +1 for fooling ${fool} (${JSON.stringify(scores)})`);
    const rt = await screenText(byName[fool]);
    check(new RegExp('Spotted it: ' + spot).test(rt) && new RegExp('Fooled: ' + fool).test(rt), `turn ${turn}: reveal names who spotted and who was fooled`);
    if (turn === 1) await shot(byName[fool], 'fof-net-reveal', true);
    await k(A, 'next');
  }
  await Promise.all(all.map(p => p.waitForFunction(() => window.__fofView.phase === 'done')));
  check(/wins!|draw/.test(await screenText(B)), 'done: final scores');
  await shot(B, 'fof-net-done', true);
  await A.setViewportSize({ width: 1280, height: 860 });
  await A.screenshot({ path: `${OUT}/fof-net-host-laptop.png`, fullPage: true });
  const errs = [...A.errors, ...B.errors, ...C.errors];
  check(errs.length === 0, 'net: no page errors ' + errs.join(' | '));
  for (const p of all) await p.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  try {
    if (!ONLY || ONLY === 'solo') { await dataTest(browser); await soloTogether(browser); await soloTurns(browser); }
    if (!ONLY || ONLY === 'net') await netTest(browser);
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
