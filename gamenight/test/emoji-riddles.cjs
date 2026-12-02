// Emoji Riddles browser test. Needs the repo on 127.0.0.1:8765 and the PeerJS server on 127.0.0.1:9000.
// Run: node gamenight/test/emoji-riddles.cjs
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'emoji-riddles/index.html';
const PHONE = { width: 412, height: 915 };
const fails = [];
const check = (c, m) => { if (!c) { fails.push(m); console.error('  FAIL ' + m); } else console.error('  ok   ' + m); };
const view = p => p.evaluate(() => window.__erView || null);
const waitPhase = (p, ph, t = 20000) => p.waitForFunction(ph => [].concat(ph).includes(document.getElementById('app').dataset.phase), ph, { timeout: t });
const overflow = p => p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const guess = async (p, text) => { await p.fill('#guess', text); await p.press('#guess', 'Enter'); };

(async () => {
  const browser = await chromium.launch();
  const pages = [];
  try {
    /* ---- 0. the fuzzy checker and the data ---- */
    const p = await newPage(browser, { viewport: PHONE }); pages.push(p);
    await p.goto(URL);
    const unit = await p.evaluate(() => {
      const c = window.__erCheck, D = window.EMOJI_RIDDLES;
      const n = Object.values(D.puzzles).reduce((s, a) => s + a.length, 0);
      const young2 = D.puzzles.young.every(z => [...new Intl.Segmenter().segment(z[0])].length === 2);
      return { n, young2, a: c('The Chicken-Rice!', ['chicken rice']), b: c('chiken rice', ['chicken rice']), c: c('chicken', ['chicken rice']),
        d: c('raining cats & dogs', ['raining cats and dogs']), e: c('pizza', ['chicken rice']), f: c('vet', ['vet']), g: c('bet', ['vet']), h: c('a lion city', ['lion city']) };
    });
    check(unit.n >= 120, 'at least 120 puzzles (' + unit.n + ')');
    check(unit.young2, 'every Young puzzle has 2 emoji');
    check(unit.a === 'yes' && unit.b === 'yes' && unit.d === 'yes' && unit.f === 'yes' && unit.h === 'yes', 'fuzzy accepts case, punctuation, typos, "a/the", &');
    check(unit.c === 'close' && unit.e === 'no' && unit.g === 'close', 'partial is "close", wrong is "no"');

    /* ---- 1. one device: pass the phone with two players ---- */
    await p.fill('#sg-name', 'Mum');
    await p.selectOption('#sg-opt-pack', 'food');
    await p.click('text=Play on one device');
    await waitPhase(p, 'setup');
    await p.click('[data-act=addName]');
    const ins = await p.$$('[data-name]');
    await ins[0].fill('Mum'); await ins[1].fill('Alexey');
    await p.click('[data-act=setup]');
    await waitPhase(p, 'play');
    let v = await view(p);
    check(v.count === 10 && !v.answer && v.turn === 0, 'local game starts hidden, Mum first');
    await p.screenshot({ path: `${OUT}/emoji-riddles-solo-play.png` });
    await p.click('[data-act=hint]');
    v = await view(p);
    check(v.hint && v.hint.every(w => w[0] && !w[1]), 'hint shows first letters only');
    await guess(p, 'zzzz');
    await p.waitForFunction(() => window.__erView.fb && window.__erView.fb.kind === 'no');
    // find the answer through the reveal of a later puzzle; here use the page's data to type a typo'd answer
    const ans = await p.evaluate(() => { const v = window.__erView; return Object.values(window.EMOJI_RIDDLES.puzzles).flat().find(z => z[0] === v.emoji)[1]; });
    const typo = ans.length > 6 ? ans.slice(0, 2) + ans.slice(3) : ans;
    await guess(p, typo.toUpperCase());
    await p.waitForFunction(() => window.__erView.solved);
    v = await view(p);
    check(v.players[0].score === 1 && v.streak === 1 && v.answer === ans, 'typo answer accepted with hint: +1, streak 1');
    await p.screenshot({ path: `${OUT}/emoji-riddles-solo-solved.png` });
    await p.click('[data-act=next]');
    await p.waitForFunction(() => window.__erView.i === 1);
    check((await view(p)).turn === 1, 'turn passes to Alexey');
    await p.click('[data-act=reveal]');
    v = await view(p);
    check(v.revealed && v.streak === 0 && v.answer, 'reveal shows answer, resets streak');
    for (let k = 2; k <= 10; k++) {
      await p.click('[data-act=next]');
      if (k < 10) {
        await p.waitForFunction(k => window.__erView.i === k, k);
        const a = await p.evaluate(() => { const v = window.__erView; return Object.values(window.EMOJI_RIDDLES.puzzles).flat().find(z => z[0] === v.emoji)[1]; });
        await guess(p, a); await p.waitForFunction(() => window.__erView.solved);
      }
    }
    await waitPhase(p, 'over');
    v = await view(p);
    check(v.players[1].score >= 8 && v.best >= 4, 'local game ends with scores and best streak');
    check(!(await overflow(p)), 'local: no horizontal overflow');
    await p.screenshot({ path: `${OUT}/emoji-riddles-solo-over.png` });

    /* ---- 2. online race: host + 2 joiners ---- */
    const h = await newPage(browser, { viewport: PHONE }); pages.push(h);
    await h.goto(`${URL}?${PEER}`);
    await h.fill('#sg-name', 'Dad');
    await h.selectOption('#sg-opt-pack', 'young');
    await h.selectOption('#sg-opt-secs', '60');
    await h.click('text=Host a room');
    await h.waitForSelector('.sg-code');
    const code = (await h.textContent('.sg-code')).trim();
    const joiners = [];
    for (const name of ['Mei', 'Alexey']) {
      const j = await newPage(browser, { viewport: PHONE }); pages.push(j); joiners.push(j);
      await j.goto(`${URL}?${PEER}&join=${code}`);
      await j.fill('#sg-name', name);
      await j.click('.sg-join .sg-btn');
      await j.waitForSelector('text=Waiting for the host to start');
    }
    await h.click('text=Start');
    await waitPhase(h, 'play');
    for (const j of joiners) await waitPhase(j, 'play');
    const realAns = await h.evaluate(() => { const v = window.__erView; return Object.values(window.EMOJI_RIDDLES.puzzles).flat().find(z => z[0] === v.emoji); });
    const leak = async () => { const out = []; for (const [k, pg] of [['host', h], ['mei', joiners[0]], ['alexey', joiners[1]]]) {
      const r = await pg.evaluate(a => { const v = JSON.stringify(window.__erView || {}); return v.includes('"answer"') || v.toLowerCase().includes(JSON.stringify(a)); }, realAns[1]);
      if (r) out.push(k); } return out; };
    check((await leak()).length === 0, 'answer not in any view before the reveal');
    await joiners[0].screenshot({ path: `${OUT}/emoji-riddles-online-joiner.png` });
    await guess(joiners[1], realAns[1] + '!');
    await joiners[1].waitForFunction(() => window.__erView.solvedMe);
    check((await leak()).filter(k => k !== 'alexey').length === 0, 'still hidden from others after one correct guess');
    await guess(joiners[0], 'qqqq');
    await joiners[0].waitForFunction(() => window.__erView.fb);
    await guess(h, realAns[1]);
    await h.waitForFunction(() => window.__erView.solvedMe);
    // reload the host mid question
    await h.reload();
    await h.waitForFunction(() => window.__erView && window.__erView.phase === 'play', null, { timeout: 20000 });
    v = await view(h);
    check(v.players.find(x => x.name === 'Alexey').score === 3 && v.players.find(x => x.name === 'Dad').score === 2, 'scores 3 then 2 survive host reload');
    // the joiner reconnects to the reloaded host; retry the guess until it lands
    for (let k = 0; k < 20; k++) {
      await guess(joiners[0], realAns[1]).catch(() => {});
      if (await joiners[0].waitForFunction(() => window.__erView.phase === 'reveal' || window.__erView.solvedMe, null, { timeout: 1500 }).then(() => true, () => false)) break;
    }
    await waitPhase(h, 'reveal');
    await waitPhase(joiners[0], 'reveal');
    v = await view(joiners[0]);
    check(v.answer === realAns[1] && v.solvers.length === 3 && v.players.find(x => x.name === 'Mei').score === 1, 'all solved: early reveal, Mei +1');
    await joiners[0].screenshot({ path: `${OUT}/emoji-riddles-online-reveal.png` });
    await h.click('[data-act=skipReveal]');
    await joiners[1].waitForFunction(() => window.__erView.i === 1 && window.__erView.phase === 'play');
    check(!(await view(joiners[1])).answer, 'next puzzle reaches joiners hidden');
    for (const pg of [h, ...joiners]) check(!(await overflow(pg)), 'online: no horizontal overflow');
    const errs = pages.flatMap(pg => pg.errors);
    check(errs.length === 0, 'zero page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  } catch (e) { fails.push('exception: ' + e.message); console.error(e); }
  await browser.close();
  console.error(fails.length ? `\n${fails.length} FAILED` : '\nALL PASSED');
  process.exit(fails.length ? 1 : 0);
})();
