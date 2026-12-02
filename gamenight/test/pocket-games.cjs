// Pocket games browser tests: Memory Match, Word Rescue, Noughts and Crosses, Joke Box.
// Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000.
// Run: node gamenight/test/pocket-games.cjs [memory|words|noughts|jokes]
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const BASE = process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/';
const FAST = 0.2;
const PHONE = { width: 412, height: 915 };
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
  if (opts.fit) check(l.fitsY, name + ': scrolls at 412x915');
  return l;
}

async function soloPage(browser, game, name, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(BASE + game + '/index.html');
  await p.fill('#sg-name', name);
  for (const [k, v] of Object.entries(opts.options || {})) await p.selectOption('#sg-opt-' + k, v);
  await p.click('text=Play on one device');
  return p;
}
async function host(browser, game, name, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(`${BASE}${game}/index.html?${PEER}`);
  if (opts.before) await opts.before(p);
  await p.fill('#sg-name', name);
  for (const [k, v] of Object.entries(opts.options || {})) await p.selectOption('#sg-opt-' + k, v);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, game, name, code, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(`${BASE}${game}/index.html?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  await p.waitForSelector('text=Waiting for the host to start');
  return p;
}
async function startRoom(A, n) {
  await A.waitForFunction(n => document.querySelectorAll('.sg-seat.sg-taken').length === n, n, { timeout: 20000 });
  await A.click('.sg-card .sg-btn >> text=/^Start/');
}
async function reloadHost(A, viewVar, others) {
  await A.reload();
  await A.waitForFunction(v => !!window[v], viewVar, { timeout: 40000 });
  await A.waitForFunction(n => new RegExp(n + ' online').test(document.querySelector('.sg-bar').textContent), others.length + 1, { timeout: 40000 });
  for (const p of others) await p.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
}
// a secret must not appear in a page's DOM (scripts aside) or in the view it was sent
async function leaks(secret, pages, viewVar) {
  const found = [];
  for (const [k, p] of Object.entries(pages)) {
    const r = await p.evaluate(([w, v]) => {
      const re = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      const body = document.body.cloneNode(true);
      body.querySelectorAll('script').forEach(s => s.remove());
      body.querySelectorAll('input').forEach(i => i.remove());
      body.querySelectorAll('*').forEach(e => { e.removeAttribute('class'); e.removeAttribute('id'); });   // our own class names (gn-clock) are not secrets
      return { dom: re.test(body.outerHTML), view: re.test(JSON.stringify(window[v] || {})) };
    }, [secret, viewVar]);
    if (r.dom || r.view) found.push(k + (r.dom ? ' dom' : '') + (r.view ? ' view' : ''));
  }
  return found;
}
const errorsOf = pages => pages.flatMap(p => p.errors);

/* ========================= Memory Match ========================= */
const mmView = p => p.evaluate(() => window.__mmView);
// Perfect memory player: remembers every face it has seen (from any screen) and flips pairs it knows.
async function playMemory(pages, controllerFor, maxSteps = 200) {
  const seen = {};
  let flips = 0;
  const ref = pages[0];
  const record = v => v.faces.forEach((f, i) => { if (f != null) seen[i] = f; });
  for (let step = 0; step < maxSteps; step++) {
    let v = await mmView(ref);
    if (v.phase !== 'play') return { flips, v };
    if (v.miss || v.up.length >= 2) { await ref.waitForFunction(() => { const v = window.__mmView; return v.phase !== 'play' || (!v.miss && v.up.length < 2); }, null, { timeout: 10000 }); continue; }
    record(v);
    const P = controllerFor(v);
    const open = v.faces.map((f, i) => i).filter(i => v.matched[i] === -1 && !v.up.includes(i));
    let pick;
    if (v.up.length === 1) {
      const f = v.faces[v.up[0]];
      pick = open.find(i => seen[i] === f);
      if (pick == null) pick = open.find(i => seen[i] == null);
      if (pick == null) pick = open[0];
    } else {
      const byFace = {};
      open.forEach(i => { if (seen[i] != null) (byFace[seen[i]] = byFace[seen[i]] || []).push(i); });
      const pair = Object.values(byFace).find(a => a.length >= 2);
      pick = pair ? pair[0] : open.find(i => seen[i] == null);
      if (pick == null) pick = open[0];
    }
    const seqBefore = v.seq;
    await P.click(`.mm-card[data-i="${pick}"]`);
    await ref.waitForFunction(s => window.__mmView.seq !== s, seqBefore, { timeout: 10000 });
    flips++;
  }
  return { flips, v: await mmView(ref) };
}

async function testMemory(browser) {
  // 1. Just me against the clock: best score saved on the device
  const p = await soloPage(browser, 'memory-match', 'Alexey', { options: { size: '3x4', theme: 'animals' } });
  await p.waitForSelector('[data-act=setup]');
  await shot(p, 'memory-setup');
  await p.click('[data-act=setup]');
  await p.waitForSelector('.mm-card');
  const v0 = await mmView(p);
  const hiddenAtStart = v0.faces.every(f => f == null);
  await p.click('.mm-card[data-i="0"]');
  await p.waitForFunction(() => window.__mmView.up.length === 1);
  await shot(p, 'memory-solo-play', { fit: true });
  const r1 = await playMemory([p], () => p);
  const best = await p.evaluate(() => JSON.parse(localStorage.getItem('gn.memory.best') || '{}'));
  const overText = await p.textContent('#app');
  await shot(p, 'memory-solo-over');
  check(hiddenAtStart, 'memory solo: faces visible at start');
  check(r1.v.phase === 'over' && best['3x4:animals'] && best['3x4:animals'].moves === r1.v.moves, 'memory solo: best not saved ' + JSON.stringify(best));
  check(/All found/.test(overText) && /first score|New best/.test(overText), 'memory solo: result text');
  // play again: the clock restarts and the best is shown in the lobby hint
  await p.click('.sg-bar >> text=Play again');
  await p.waitForFunction(() => window.__mmView.phase === 'play' && window.__mmView.moves === 0);
  const again = await mmView(p);
  check(again.players.length === 1 && again.faces.every(f => f == null), 'memory solo: play again');
  out.push({ test: 'memory-solo', moves: r1.v.moves, flips: r1.flips, best: best['3x4:animals'], errors: p.errors });
  await p.context().close();

  // 2. Three players taking turns on one phone, flags, 4 by 5
  const q = await soloPage(browser, 'memory-match', 'Mum', { options: { size: '4x5', theme: 'asean' } });
  await q.waitForSelector('[data-act=setup]');
  await q.click('[data-count="3"]');
  const ins = await q.$$('[data-name]');
  await ins[1].fill('Alexey'); await ins[2].fill('Mei');
  await q.click('[data-act=setup]');
  await q.waitForSelector('.mm-card');
  // a miss passes the turn, a pair keeps it
  const turns = [];
  let missPasses = true, pairKeeps = true;
  const r2 = await (async () => {
    const seen = {};
    for (let s = 0; s < 300; s++) {
      let v = await mmView(q);
      if (v.phase !== 'play') return v;
      if (v.miss) { const t = v.turn; await q.waitForFunction(() => !window.__mmView.miss); const nv = await mmView(q); if (nv.turn === t) missPasses = false; continue; }
      v.faces.forEach((f, i) => { if (f != null) seen[i] = f; });
      if (s === 14) await shot(q, 'memory-local-flags', { fit: true });
      const open = v.faces.map((f, i) => i).filter(i => v.matched[i] === -1 && !v.up.includes(i));
      let pick;
      if (v.up.length === 1) pick = open.find(i => seen[i] === v.faces[v.up[0]]) ?? open.find(i => seen[i] == null) ?? open[0];
      else {
        const by = {}; open.forEach(i => { if (seen[i] != null) (by[seen[i]] = by[seen[i]] || []).push(i); });
        const pr = Object.values(by).find(a => a.length >= 2);
        pick = pr ? pr[0] : open.find(i => seen[i] == null) ?? open[0];
      }
      const before = v;
      await q.click(`.mm-card[data-i="${pick}"]`);
      await q.waitForFunction(s => window.__mmView.seq !== s, before.seq);
      const after = await mmView(q);
      if (after.just.length && after.phase === 'play' && after.turn !== before.turn) pairKeeps = false;
      turns.push(after.turn);
    }
    return mmView(q);
  })();
  const t2 = await q.textContent('#app');
  await shot(q, 'memory-local-over');
  const total = r2.players.reduce((s, x) => s + x.score, 0);
  check(r2.phase === 'over' && total === 10, 'memory local: scores ' + JSON.stringify(r2.players));
  check(missPasses && pairKeeps && new Set(turns).size === 3, 'memory local: turn rules ' + JSON.stringify({ missPasses, pairKeeps, turns: [...new Set(turns)] }));
  check(/wins|tie/i.test(t2) && /Change players/.test(t2), 'memory local: result');
  out.push({ test: 'memory-local-3', scores: r2.players.map(x => x.name + ' ' + x.score).join(', '), missPasses, pairKeeps, errors: q.errors });
  await q.context().close();

  // 3. Online: host and two joiners share one board; the host reloads mid game
  const A = await host(browser, 'memory-match', 'Papa', { options: { size: '4x4', theme: 'space' } });
  const B = await join(browser, 'memory-match', 'Alexey', A.code);
  const C = await join(browser, 'memory-match', 'Mei', A.code);
  await startRoom(A, 3);
  await Promise.all([A, B, C].map(x => x.waitForFunction(() => window.__mmView && window.__mmView.phase === 'play')));
  const pages = [A, B, C];
  const bySeatName = { Papa: A, Alexey: B, Mei: C };
  const ctl = v => bySeatName[v.players[v.turn].name];
  // nobody sees a hidden face, and a flip out of turn is ignored
  let hiddenOk = true, outOfTurn = null, animSeen = false, reload = null;
  const v1 = await mmView(B);
  const notTurn = pages.find(x => x !== ctl(v1));
  await notTurn.evaluate(() => SGRoom.act({ type: 'flip', i: 0 }));
  await sleep(400);
  outOfTurn = (await mmView(A)).up.length === 0;
  check(outOfTurn, 'memory online: out of turn flip accepted');
  const seen = {};
  for (let s = 0; s < 200; s++) {
    let v = await mmView(A);
    if (v.phase !== 'play') break;
    for (const x of pages) { const xv = await mmView(x); xv.faces.forEach((f, i) => { if (f != null && xv.matched[i] === -1 && !xv.up.includes(i)) hiddenOk = false; }); }
    if (v.miss || v.up.length >= 2) { await A.waitForFunction(() => { const v = window.__mmView; return v.phase !== 'play' || (!v.miss && v.up.length < 2); }, null, { timeout: 10000 }); continue; }
    v.faces.forEach((f, i) => { if (f != null) seen[i] = f; });
    if (!reload && v.matched.filter(m => m !== -1).length >= 4 && v.up.length === 0) {
      const before = v;
      await reloadHost(A, '__mmView', [B, C]);
      const after = await mmView(A);
      reload = { matchedKept: JSON.stringify(after.matched) === JSON.stringify(before.matched), turnKept: after.turn === before.turn, code: (await A.textContent('.sg-bar')).includes(A.code) };
      check(reload.matchedKept && reload.turnKept && reload.code, 'memory online: reload ' + JSON.stringify(reload));
      continue;
    }
    const P = ctl(v);
    const open = v.faces.map((f, i) => i).filter(i => v.matched[i] === -1 && !v.up.includes(i));
    let pick;
    if (v.up.length === 1) pick = open.find(i => seen[i] === v.faces[v.up[0]]) ?? open.find(i => seen[i] == null) ?? open[0];
    else {
      const by = {}; open.forEach(i => { if (seen[i] != null) (by[seen[i]] = by[seen[i]] || []).push(i); });
      const pr = Object.values(by).find(a => a.length >= 2);
      pick = pr ? pr[0] : open.find(i => seen[i] == null) ?? open[0];
    }
    await P.click(`.mm-card[data-i="${pick}"]`);
    await A.waitForFunction(s => window.__mmView.seq !== s, v.seq, { timeout: 10000 });
    // the other screens turn the same card
    const other = pages.find(x => x !== P);
    if (!animSeen) {
      await other.waitForFunction(i => document.querySelector(`.mm-card[data-i="${i}"]`).classList.contains('is-up') || document.querySelector(`.mm-card[data-i="${i}"]`).classList.contains('is-done'), pick, { timeout: 5000 });
      animSeen = true;
      await other.screenshot({ path: `${OUT}/memory-online-412.png` });
      const l = await layout(other);
      check(!l.overflowX && l.fitsY, 'memory online: layout ' + JSON.stringify(l));
    }
  }
  await Promise.all(pages.map(x => x.waitForFunction(() => window.__mmView.phase === 'over', null, { timeout: 15000 })));
  const fin = await Promise.all(pages.map(mmView));
  const sums = fin.map(v => v.players.reduce((s, x) => s + x.score, 0));
  await shot(B, 'memory-online-over');
  check(sums.every(s => s === 8), 'memory online: totals ' + sums);
  check(hiddenOk, 'memory online: a hidden face reached a screen');
  check(!!reload, 'memory online: reload did not happen');
  out.push({ test: 'memory-online-3', code: A.code, scores: fin[0].players.map(x => x.name + ' ' + x.score).join(', '), hiddenOk, outOfTurn, animSeen, reload, errors: errorsOf(pages) });
  for (const x of pages) await x.context().close();
  log('memory done');
}

/* ========================= Word Rescue ========================= */
const wrView = p => p.evaluate(() => window.__wrView);
const FREQ = 'EAIORSTNLCUDPMHGBFYWKVXZJQ'.split('');
async function guessUntilDone(P, ref, opts = {}) {
  ref = ref || P;
  const pressed = [];
  for (const l of FREQ) {
    const v = await wrView(ref);
    if (v.phase !== 'guess') break;
    if (v.guessed.includes(l) || v.wrong.includes(l)) continue;
    const seq = v.seq;
    if (opts.keyboard && pressed.length % 2 === 0) await P.keyboard.press(l.toLowerCase());
    else await P.click(`.wr-key[data-key="${l}"]`);
    pressed.push(l);
    await ref.waitForFunction(s => window.__wrView.seq !== s, seq, { timeout: 8000 });
  }
  return pressed;
}

async function testWords(browser) {
  // 1. One device, word packs: guess with taps and the keyboard, the word stays out of the view until the end
  const p = await soloPage(browser, 'word-rescue', 'Alexey', { options: { source: 'pack', level: 'young' } });
  await p.waitForSelector('.wr-key');
  const v0 = await wrView(p);
  const secretFree = !('word' in v0) && /^_+$/.test(v0.mask.replace(/ /g, ''));
  const hasEmoji = !!v0.emoji;
  await p.click('.wr-key[data-key="E"]');
  await p.waitForFunction(() => window.__wrView.seq > 0 && (window.__wrView.guessed.length + window.__wrView.wrong.length) === 1);
  await shot(p, 'words-solo-young', { fit: true });
  await guessUntilDone(p, p, { keyboard: true });
  const v1 = await wrView(p);
  await shot(p, 'words-solo-reveal', { fit: true });
  check(secretFree && hasEmoji, 'words solo: secret or emoji ' + JSON.stringify({ secretFree, hasEmoji }));
  check(v1.phase === 'reveal' && !!v1.word && (v1.result === 'saved' ? v1.misses < 6 : v1.misses === 6), 'words solo: reveal ' + JSON.stringify({ phase: v1.phase, result: v1.result, misses: v1.misses }));
  // pop all six balloons on purpose with a second word: soft landing
  await p.click('[data-act=next]');
  await p.waitForFunction(() => window.__wrView.phase === 'guess' && window.__wrView.misses === 0);
  for (const l of 'QZXJVK'.split('')) {
    const v = await wrView(p);
    if (v.phase !== 'guess') break;
    if (v.guessed.includes(l)) continue;
    await p.click(`.wr-key[data-key="${l}"]`);
    await p.waitForFunction(s => window.__wrView.seq !== s, v.seq);
  }
  // then wrong whole words until the basket lands
  for (let k = 0; k < 6; k++) {
    const v = await wrView(p);
    if (v.phase !== 'guess') break;
    if (await p.$('[data-act=open-solve]')) await p.click('[data-act=open-solve]');
    await p.fill('#wr-guess', 'WRONGWORD');
    await p.click('[data-act=solve]');
    await p.waitForFunction(s => window.__wrView.seq !== s, v.seq);
  }
  const v2 = await wrView(p);
  await shot(p, 'words-solo-landed');
  check(v2.phase === 'reveal' && (v2.result === 'popped' || v2.result === 'saved') && v2.tally.saved + v2.tally.popped === 2, 'words solo: second word ' + JSON.stringify({ r: v2.result, t: v2.tally }));
  out.push({ test: 'words-solo-pack', first: v1.word + ' ' + v1.result, second: v2.word + ' ' + v2.result, misses: v2.misses, errors: p.errors });
  await p.context().close();

  // 2. Set a word for a friend on one phone
  const q = await soloPage(browser, 'word-rescue', 'Mum', { options: { source: 'player' } });
  await q.waitForSelector('[data-act=names]');
  await q.fill('#wr-n1', 'Alexey');
  await q.click('[data-act=names]');
  await q.waitForSelector('[data-act=unlock]');
  const coverFirst = !(await q.$('#wr-secret'));
  await q.click('[data-act=unlock]');
  await q.fill('#wr-secret', 'merlion');
  const masked = await q.getAttribute('#wr-secret', 'type');
  await q.fill('#wr-clue', 'Landmark');
  await shot(q, 'words-set-word');
  await q.click('[data-act=set]');
  await q.waitForSelector('[data-act=go]');
  const passLeak = await leaks('MERLION', { q }, '__wrView');
  await q.click('[data-act=go]');
  await q.waitForSelector('.wr-key');
  const guessLeak = await leaks('MERLION', { q }, '__wrView');
  for (const l of 'MZERLION'.split('')) {
    const v = await wrView(q);
    if (v.phase !== 'guess') break;
    await q.click(`.wr-key[data-key="${l}"]`);
    await q.waitForFunction(s => window.__wrView.seq !== s, v.seq);
  }
  const f1 = await wrView(q);
  check(coverFirst && masked === 'password' && !passLeak.length && !guessLeak.length, 'words friend: secrecy ' + JSON.stringify({ coverFirst, masked, passLeak, guessLeak }));
  check(f1.phase === 'reveal' && f1.result === 'saved' && f1.misses === 1 && f1.players[1].score === 1, 'words friend: round 1 ' + JSON.stringify({ r: f1.result, m: f1.misses, p: f1.players }));
  // round 2: Alexey sets, Mum guesses the whole word
  await q.click('[data-act=next]');
  await q.waitForSelector('[data-act=unlock]');
  const r2name = await q.textContent('[data-act=unlock]');
  await q.click('[data-act=unlock]');
  await q.fill('#wr-secret', 'chicken rice');
  await q.click('[data-act=set]');
  await q.click('[data-act=go]');
  await q.waitForSelector('[data-act=open-solve]');
  await q.click('.wr-key[data-key="C"]');
  await q.waitForFunction(() => window.__wrView.guessed.includes('C'));
  await shot(q, 'words-friend-guess', { fit: true });
  await q.click('[data-act=open-solve]');
  await q.fill('#wr-guess', 'chicken rice');
  await q.click('[data-act=solve]');
  await q.waitForFunction(() => window.__wrView.phase === 'reveal');
  const f2 = await wrView(q);
  check(/Alexey/.test(r2name) && f2.result === 'saved' && f2.word === 'CHICKEN RICE' && f2.players[0].score === 1, 'words friend: round 2 ' + JSON.stringify({ r2name, r: f2.result, p: f2.players }));
  out.push({ test: 'words-friend', round1: f1.result, round2: f2.result, scores: f2.players.map(x => x.name + ' ' + x.score).join(', '), errors: q.errors });
  await q.context().close();

  // 3. Online: players take turns to set; guessers take turns; the word never reaches a guesser
  const A = await host(browser, 'word-rescue', 'Papa', { options: { source: 'player', guess: 'turns', rounds: '3' } });
  const B = await join(browser, 'word-rescue', 'Alexey', A.code);
  const C = await join(browser, 'word-rescue', 'Mei', A.code);
  await startRoom(A, 3);
  const pages = { A, B, C };
  const byName = { Papa: A, Alexey: B, Mei: C };
  const words = ['PULAU UBIN', 'ORCHID', 'KAYA TOAST'];
  const leaked = [];
  let outOfTurn = null, setterBlocked = null, reload = null, rounds = 0;
  for (let r = 0; r < 3; r++) {
    await Promise.all(Object.values(pages).map(x => x.waitForFunction(r => window.__wrView && window.__wrView.phase === 'set' && window.__wrView.round === r + 1, r, { timeout: 15000 })));
    const sv = await wrView(A);
    const setterName = sv.players[sv.setter].name;
    const S = byName[setterName];
    const watchers = Object.fromEntries(Object.entries(pages).filter(([, x]) => x !== S));
    for (const [k, x] of Object.entries(watchers)) check(!(await x.$('#wr-secret')), 'words online: ' + k + ' got the setter screen');
    await S.waitForSelector('#wr-secret');
    if (r === 0) await shot(S, 'words-online-setter');
    await S.fill('#wr-secret', words[r]);
    await S.fill('#wr-clue', 'Singapore');
    await S.click('[data-act=set]');
    await Promise.all(Object.values(pages).map(x => x.waitForFunction(() => window.__wrView.phase === 'guess', null, { timeout: 10000 })));
    leaked.push(...(await leaks(words[r], watchers, '__wrView')).map(x => words[r] + ':' + x));
    const setterSees = (await wrView(S)).word === words[r];
    check(setterSees, 'words online: setter cannot see own word');
    if (r === 0) {
      // the setter cannot guess; a guesser out of turn is ignored
      const before = (await wrView(A)).seq;
      await S.evaluate(() => SGRoom.act({ type: 'letter', l: 'U' }));
      const gv = await wrView(A);
      const notTurn = Object.values(watchers).find(x => x !== byName[gv.players[gv.turn].name]);
      await notTurn.evaluate(() => SGRoom.act({ type: 'letter', l: 'A' }));
      await sleep(500);
      const after = await wrView(A);
      setterBlocked = !after.guessed.includes('U');
      outOfTurn = !after.guessed.includes('A') && after.seq === before;
      check(setterBlocked && outOfTurn, 'words online: rules ' + JSON.stringify({ setterBlocked, outOfTurn }));
      await shot(S === B ? C : B, 'words-online-guesser', { fit: true });
    }
    // guess letters, each on the screen whose turn it is
    const turnsSeen = [];
    for (const l of FREQ) {
      const v = await wrView(A);
      if (v.phase !== 'guess') break;
      if (v.guessed.includes(l) || v.wrong.includes(l)) continue;
      const P = byName[v.players[v.turn].name];
      turnsSeen.push(v.players[v.turn].name);
      await P.click(`.wr-key[data-key="${l}"]`);
      await A.waitForFunction(s => window.__wrView.seq !== s, v.seq, { timeout: 8000 });
      if (!reload && r === 1 && (await wrView(A)).phase === 'guess') {
        const before = await wrView(A);
        await reloadHost(A, '__wrView', [B, C]);
        const after = await wrView(A);
        reload = { maskKept: after.mask === before.mask, missesKept: after.misses === before.misses, turnKept: after.turn === before.turn };
        check(reload.maskKept && reload.missesKept && reload.turnKept, 'words online: reload ' + JSON.stringify(reload));
        leaked.push(...(await leaks(words[r], watchers, '__wrView')).map(x => words[r] + ':reload:' + x));
      }
    }
    const done = await wrView(A);
    check(done.phase === 'reveal', 'words online: round ' + (r + 1) + ' did not end');
    check(new Set(turnsSeen).size === 2 && !turnsSeen.includes(setterName), 'words online: turns ' + turnsSeen.join(','));
    await Promise.all(Object.values(pages).map(x => x.waitForFunction(w => window.__wrView.phase === 'reveal' && window.__wrView.word === w, words[r])));
    rounds++;
    if (r === 0) await shot(B, 'words-online-reveal');
    await A.click('[data-act=next]');
  }
  await Promise.all(Object.values(pages).map(x => x.waitForFunction(() => window.__wrView.phase === 'over', null, { timeout: 10000 })));
  const fv = await wrView(C);
  await shot(C, 'words-online-over');
  check(!leaked.length, 'words online: word leaked ' + leaked.join(', '));
  check(rounds === 3 && fv.players.some(x => x.score > 0) && !!reload, 'words online: end ' + JSON.stringify({ rounds, scores: fv.players, reload }));
  out.push({ test: 'words-online-3', code: A.code, rounds, scores: fv.players.map(x => x.name + ' ' + x.score).join(', '), setterBlocked, outOfTurn, reload, leaked, errors: errorsOf(Object.values(pages)) });
  for (const x of Object.values(pages)) await x.context().close();

  // 4. Online, anyone guesses any time, words from the pack (host guesses too and never sees the word)
  const D = await host(browser, 'word-rescue', 'Papa', { options: { source: 'pack', level: 'family', guess: 'free', rounds: '3' } });
  const E = await join(browser, 'word-rescue', 'Alexey', D.code);
  await startRoom(D, 2);
  await Promise.all([D, E].map(x => x.waitForFunction(() => window.__wrView && window.__wrView.phase === 'guess')));
  const hv = await wrView(D);
  const hostBlind = !('word' in hv);
  let k = 0;
  for (const l of FREQ) {
    const v = await wrView(D);
    if (v.phase !== 'guess') break;
    if (v.guessed.includes(l) || v.wrong.includes(l)) continue;
    const P = k++ % 3 === 0 ? D : E;   // not alternating: free play
    await P.click(`.wr-key[data-key="${l}"]`);
    await D.waitForFunction(s => window.__wrView.seq !== s, v.seq);
  }
  await E.waitForFunction(() => window.__wrView.phase === 'reveal', null, { timeout: 8000 });
  const fr = await wrView(E);
  check(hostBlind && fr.phase === 'reveal' && fr.players.reduce((s, x) => s + x.score, 0) > 0, 'words free: ' + JSON.stringify({ hostBlind, phase: fr.phase, players: fr.players }));
  out.push({ test: 'words-online-free', word: fr.word, result: fr.result, scores: fr.players.map(x => x.name + ' ' + x.score).join(', '), errors: errorsOf([D, E]) });
  for (const x of [D, E]) await x.context().close();
  log('words done');
}

/* ========================= Noughts and Crosses ========================= */
const ncView = p => p.evaluate(() => window.__ncView);
async function waitMyTurnOrOver(p) {
  await p.waitForFunction(() => { const v = window.__ncView; return v && (v.over || (v.turn === v.me && !(v.players[v.turn].bot && !v.local))); }, null, { timeout: 15000 });
  return ncView(p);
}
async function testNoughts(browser) {
  // 1. Hard computer on 3 by 3 never loses
  const p = await soloPage(browser, 'noughts-crosses', 'Alexey', { options: { size: '3', opp: 'computer', difficulty: 'hard', first: 'swap' } });
  await p.waitForSelector('.nc-cell');
  const results = [];
  for (let round = 0; round < 4; round++) {
    for (let m = 0; m < 9; m++) {
      const v = await waitMyTurnOrOver(p);
      if (v.over) break;
      const empty = v.cells.map((c, i) => c === -1 ? i : -1).filter(i => i >= 0);
      // try to win if we can, else random
      const pick = empty[Math.floor(Math.random() * empty.length)];
      await p.click(`.nc-cell >> nth=${pick}`);
      await p.waitForFunction(i => window.__ncView.cells[i] !== -1, pick);
    }
    const v = await ncView(p);
    results.push(v.winner == null ? 'draw' : v.winner === 0 ? 'human' : 'computer');
    if (round === 0) await shot(p, 'noughts-solo-hard', { fit: true });
    if (round < 3) { await p.click('.sg-bar >> text=Play again'); await p.waitForFunction(r => window.__ncView.series.round === r + 2 && !window.__ncView.over, round); }
  }
  const pill = await p.textContent('#mode-pill');
  check(!results.includes('human'), 'noughts hard: the computer lost ' + results);
  check(/Round 4/.test(pill), 'noughts: series pill ' + pill);
  // keyboard: number keys on easy
  out.push({ test: 'noughts-hard-3x3', results: results.join(' '), pill, errors: p.errors });
  await p.context().close();

  // 2. Two players on one phone, 4 by 4: crosses fill the top row
  const q = await soloPage(browser, 'noughts-crosses', 'Mum', { options: { size: '4', opp: 'friend', first: '0' } });
  await q.waitForSelector('.nc-cell');
  const seqMoves = [0, 4, 1, 5, 2, 6, 3];
  const statuses = [];
  for (const i of seqMoves) {
    statuses.push((await q.textContent('#status')).trim());
    await q.click(`.nc-cell >> nth=${i}`);
    await q.waitForFunction(i => window.__ncView.cells[i] !== -1, i);
  }
  const qv = await ncView(q);
  await shot(q, 'noughts-local-4x4', { fit: true });
  check(qv.over && qv.winner === 0 && qv.winLine.join() === '0,1,2,3', 'noughts local: 4x4 win ' + JSON.stringify({ over: qv.over, w: qv.winner, line: qv.winLine }));
  check(/Mum/.test(statuses[0]) && /Friend/.test(statuses[1]), 'noughts local: pass the phone names ' + statuses.slice(0, 2));
  // keyboard on 3 by 3 next round
  out.push({ test: 'noughts-friend-4x4', winner: qv.players[qv.winner].name, statuses: statuses.slice(0, 2), errors: q.errors });
  await q.context().close();

  // 3. Online: two phones, host reloads mid game, joiner wins; then the computer covers an empty seat
  const A = await host(browser, 'noughts-crosses', 'Papa', { options: { size: '3', first: '0' } });
  const B = await join(browser, 'noughts-crosses', 'Alexey', A.code);
  await startRoom(A, 2);
  await Promise.all([A, B].map(x => x.waitForFunction(() => window.__ncView && !window.__ncView.over)));
  // B tries to move out of turn
  await B.evaluate(() => SGRoom.act({ type: 'place', i: 4 }));
  await sleep(400);
  const outOfTurn = (await ncView(A)).cells[4] === -1;
  // Papa: 0, Alexey: 4, Papa: 8, Alexey: 2, Papa: 1, Alexey: 6 (diagonal 2,4,6 wins)
  const plan = [[A, 0], [B, 4], [A, 8], [B, 2], [A, 1], [B, 6]];
  let reload = null;
  for (let k = 0; k < plan.length; k++) {
    const [P, i] = plan[k];
    await P.waitForFunction(() => { const v = window.__ncView; return v.turn === v.me; }, null, { timeout: 10000 });
    await P.click(`.nc-cell >> nth=${i}`);
    await Promise.all([A, B].map(x => x.waitForFunction(i => window.__ncView.cells[i] !== -1, i, { timeout: 10000 })));
    if (k === 2) {
      await reloadHost(A, '__ncView', [B]);
      const v = await ncView(A);
      reload = { cells: v.cells.filter(c => c !== -1).length === 3, turn: v.turn === 1 };
      check(reload.cells && reload.turn, 'noughts online: reload ' + JSON.stringify(reload));
    }
    if (k === 3) await shot(B, 'noughts-online-412', { fit: true });
  }
  await Promise.all([A, B].map(x => x.waitForFunction(() => window.__ncView.over)));
  const va = await ncView(A), vb = await ncView(B);
  const bText = await B.textContent('#result-big');
  check(outOfTurn, 'noughts online: out of turn move accepted');
  check(va.winner === 1 && vb.winner === 1 && /You win/.test(bText), 'noughts online: result ' + JSON.stringify({ a: va.winner, b: vb.winner, bText }));
  // the joiner leaves for good: the computer plays their seat in the next round
  await A.click('.sg-bar >> text=Play again');
  await B.waitForFunction(() => !window.__ncView.over);
  await B.evaluate(() => SGRoom._testDrop());
  await B.context().setOffline(true);
  await A.waitForFunction(() => window.__ncView.players[1].bot, null, { timeout: 30000 });
  let botMoved = false;
  for (let m = 0; m < 6; m++) {
    const v = await waitMyTurnOrOver(A);
    if (v.over) break;
    const empty = v.cells.map((c, i) => c === -1 ? i : -1).filter(i => i >= 0);
    await A.click(`.nc-cell >> nth=${empty[0]}`);
    await A.waitForFunction(n => window.__ncView.cells.filter(c => c !== -1).length > n || window.__ncView.over, v.cells.filter(c => c !== -1).length);
    const w = await ncView(A);
    if (w.cells.some(c => c === 1)) botMoved = true;
  }
  await A.waitForFunction(() => window.__ncView.cells.some(c => c === 1), null, { timeout: 10000 }).then(() => { botMoved = true; }).catch(() => {});
  check(botMoved, 'noughts online: the computer did not cover the empty seat');
  out.push({ test: 'noughts-online', code: A.code, outOfTurn, reload, winner: 'Alexey', botMoved, errors: errorsOf([A]).concat(B.errors) });
  await A.context().close();
  await B.context().close().catch(() => {});
  log('noughts done');
}

/* ========================= Joke Box ========================= */
const rcView = p => p.evaluate(() => window.__rcView);
async function testJokes(browser) {
  // 1. The box on one device: no lobby, reveal, next, random, knock knock, favourites kept after a reload
  const p = await newPage(browser, { viewport: PHONE });
  await p.goto(BASE + 'joke-box/index.html');
  await p.waitForSelector('#jb-card .jb-setup, #jb-card .jb-lines');
  const noLobby = !(await p.$('.sg-overlay:not([hidden])'));
  const counts = await p.evaluate(() => Object.fromEntries(Object.entries(window.JB_JOKES).map(([k, v]) => [k, v.length])));
  const total = Object.values(counts).reduce((s, n) => s + n, 0);
  await p.click('[data-cat=jokes]');
  const hiddenFirst = !(await p.$('[data-punch]'));
  await shot(p, 'jokes-box', { fit: true });
  await p.click('[data-act=reveal]');
  const punch = await p.textContent('[data-punch]');
  await shot(p, 'jokes-box-revealed', { fit: true });
  const s1 = await p.textContent('.jb-setup');
  await p.click('#jb-next');
  const s2 = await p.textContent('.jb-setup');
  await p.keyboard.press('ArrowLeft');
  const s3 = await p.textContent('.jb-setup');
  await p.click('#jb-random');
  const s4 = await p.textContent('.jb-setup');
  await p.click('body', { position: { x: 5, y: 900 } });
  await p.keyboard.press(' ');
  const keyReveal = !!(await p.$('[data-punch]'));
  // knock knock: five lines, one tap at a time
  await p.click('[data-cat=knock]');
  let lines = 0;
  for (let k = 0; k < 4; k++) { await p.click('[data-act=reveal]'); }
  lines = await p.$$eval('.jb-line', l => l.length);
  await shot(p, 'jokes-knock');
  const navVisible = await p.evaluate(() => document.getElementById('jb-next').getBoundingClientRect().bottom <= innerHeight);
  check(navVisible, 'jokes: knock knock pushes the buttons off screen');
  // favourite it, reload, find it under Favourites
  await p.click('[data-act=fav]');
  const favText = (await p.$$eval('.jb-line', l => l.map(x => x.textContent))).join('|');
  await p.reload();
  await p.click('[data-cat=fav]');
  await p.waitForSelector('.jb-card');
  const favCount = await p.evaluate(() => JSON.parse(localStorage.getItem('gn.jokebox.favs')).length);
  for (let k = 0; k < 4; k++) await p.click('[data-act=reveal]');
  const favAgain = (await p.$$eval('.jb-line', l => l.map(x => x.textContent))).join('|');
  // the riddle judge: close spelling counts, wrong answers do not
  const judge = await p.evaluate(() => {
    const R = window.JB_JOKES.riddles, at = q => R.findIndex(r => r[0].startsWith(q));
    return {
      candel: window.__jbJudge('candel', at('I am tall')),
      sentence: window.__jbJudge('is it a towel?', at('What gets wetter')),
      months: window.__jbJudge('all of them', at('Brain teaser: how many')),
      wrong: window.__jbJudge('banana', at('What gets wetter')),
      list: window.__jbJudge('clock towel egg piano bottle candle coin map', at('What gets wetter')),
      near: window.__jbJudge('tewelz', at('What gets wetter')),
    };
  });
  check(noLobby, 'jokes: the lobby covered the box');
  check(total >= 120 && Object.keys(counts).length === 5, 'jokes: counts ' + JSON.stringify(counts));
  check(hiddenFirst && punch.length > 2 && s1 !== s2 && s3 === s1 && s4 && keyReveal, 'jokes: box flow ' + JSON.stringify({ hiddenFirst, punch, s1, s2, s3, keyReveal }));
  check(lines === 5 && favCount === 1 && favAgain === favText, 'jokes: knock and favourites ' + JSON.stringify({ lines, favCount, favAgain, favText }));
  check(judge.candel === 'yes' && judge.sentence === 'yes' && judge.months === 'yes' && judge.wrong === '' && judge.list !== 'yes' && judge.near === 'near', 'jokes: judge ' + JSON.stringify(judge));
  out.push({ test: 'jokes-box', counts, total, punch, lines, favCount, judge, errors: p.errors });
  await p.context().close();

  // 2. Riddle challenge on three phones; the host reloads mid riddle; the clock runs out once
  const A = await newPage(browser, { fast: FAST, viewport: PHONE });
  await A.goto(`${BASE}joke-box/index.html?${PEER}`);
  await A.click('#jb-rc');
  await A.fill('#sg-name', 'Papa');
  await A.selectOption('#sg-opt-count', '5');
  await A.selectOption('#sg-opt-secs', '60');
  const noSolo = !(await A.$('text=Play on one device'));
  await A.click('text=Host a room');
  await A.waitForSelector('.sg-code');
  A.code = (await A.textContent('.sg-code')).trim();
  const B = await join(browser, 'joke-box', 'Alexey', A.code);
  const C = await join(browser, 'joke-box', 'Mei', A.code);
  await startRoom(A, 3);
  const pages = { A, B, C };
  const R = await A.evaluate(() => window.JB_JOKES.riddles);
  const answerOf = q => R.find(r => r[0] === q)[1];
  const leaked = [];
  let reload = null, timedOut = false, wins = [];
  for (let k = 0; k < 5; k++) {
    await Promise.all(Object.values(pages).map(x => x.waitForFunction(k => window.__rcView && window.__rcView.phase === 'ask' && window.__rcView.qi === k, k, { timeout: 20000 })));
    const v = await rcView(B);
    const ans = answerOf(v.q).replace(/^(A|An|The|Your) /, '');
    // Some brain teasers contain their own answer ("short" in "shorter"): that is the puzzle, not a leak.
    if (ans.length > 3 && !v.q.toLowerCase().includes(ans.toLowerCase())) leaked.push(...(await leaks(ans, pages, '__rcView')).map(x => ans + ':' + x));
    if (k === 0) await shot(C, 'jokes-riddle-ask', { fit: true });
    if (k === 1) {
      // the host reloads mid riddle and the riddle carries on
      await reloadHost(A, '__rcView', [B, C]);
      const after = await rcView(A);
      reload = { same: after.q === v.q, phase: after.phase };
      check(reload.same && after.phase === 'ask', 'jokes riddle: reload ' + JSON.stringify(reload));
    }
    if (k === 2) {
      // nobody answers: the clock runs out and everyone sees the answer
      await Promise.all(Object.values(pages).map(x => x.waitForFunction(() => window.__rcView.phase === 'reveal', null, { timeout: 20000 })));
      const rv = await rcView(C);
      timedOut = rv.winner == null && !!rv.answer;
    } else {
      // a wrong guess first, then a typo of the answer from a different player each time
      const P = [B, C, A, B, C][k];
      await P.fill('#rc-guess', 'pineapple');
      await P.click('[data-act=guess]');
      await P.waitForFunction(() => window.__rcView.mine.length === 1 || window.__rcView.phase !== 'ask');
      await P.waitForTimeout(150 + 500 * FAST * 0 + 520);
      const typo = ans.length > 6 ? ans.slice(0, -2) + ans.slice(-1) : ans.toLowerCase();
      await P.fill('#rc-guess', typo);
      await P.click('[data-act=guess]');
      await Promise.all(Object.values(pages).map(x => x.waitForFunction(() => window.__rcView.phase === 'reveal', null, { timeout: 10000 })));
      const rv = await rcView(A);
      wins.push(rv.winner != null ? rv.players.find(x => x.seat === rv.winner).name : null);
    }
    if (k === 0) await shot(B, 'jokes-riddle-reveal', { fit: true });
    await A.click('[data-act=next]');
  }
  await Promise.all(Object.values(pages).map(x => x.waitForFunction(() => window.__rcView.phase === 'over', null, { timeout: 10000 })));
  const fv = await rcView(B);
  await shot(B, 'jokes-riddle-over');
  const scores = Object.fromEntries(fv.players.map(x => [x.name, x.score]));
  check(noSolo, 'jokes riddle: solo button shown');
  check(!leaked.length, 'jokes riddle: answer leaked ' + leaked.join(', '));
  check(JSON.stringify(wins) === JSON.stringify(['Alexey', 'Mei', 'Alexey', 'Mei']), 'jokes riddle: winners ' + wins);
  check(scores.Alexey === 2 && scores.Mei === 2 && scores.Papa === 0 && timedOut && !!reload, 'jokes riddle: scores ' + JSON.stringify({ scores, timedOut, reload }));
  // back to the box from the challenge
  await A.click('.sg-bar-home');
  await A.waitForSelector('#jb-card .jb-setup, #jb-card .jb-lines, #jb-card .jb-empty');
  const boxBack = await A.evaluate(() => !document.getElementById('box').hidden && !document.querySelector('.sg-overlay:not([hidden])'));
  check(boxBack, 'jokes riddle: back to the box');
  out.push({ test: 'jokes-riddle-3', code: A.code, wins, scores, timedOut, reload, leaked, boxBack, errors: errorsOf(Object.values(pages)) });
  for (const x of Object.values(pages)) await x.context().close();
  log('jokes done');
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  const t0 = Date.now();
  try {
    if (!ONLY || ONLY === 'noughts') await testNoughts(browser);
    if (!ONLY || ONLY === 'memory') await testMemory(browser);
    if (!ONLY || ONLY === 'words') await testWords(browser);
    if (!ONLY || ONLY === 'jokes') await testJokes(browser);
  } catch (e) {
    fails.push('crashed: ' + (e && e.stack || e));
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  out.filter(r => r.errors && r.errors.length).forEach(r => fails.push(r.test + ': page errors ' + r.errors.join(' | ')));
  console.error('time ' + Math.round((Date.now() - t0) / 1000) + 's');
  if (fails.length) { console.error('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.error('all pocket game checks passed');
})();
