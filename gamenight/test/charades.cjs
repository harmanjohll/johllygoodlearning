// Charades browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000
// (see sciencegames/test/README style scripts). Run: node gamenight/test/charades.cjs [solo|teams|ffa]
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'charades/index.html';
const FAST = 0.2;   // game delays and the 25 s seat grace run 5x faster
const PHONE = { width: 412, height: 915 };
const out = [];
const fails = [];
const check = (cond, msg) => { if (!cond) { fails.push(msg); console.error('  FAIL ' + msg); } };
const log = (...a) => console.error(...a);

const phase = p => p.evaluate(() => document.getElementById('app').dataset.phase || '');
const role = p => p.evaluate(() => document.getElementById('app').dataset.role || '');
const view = p => p.evaluate(() => window.__charadesView || null);
const waitPhase = (p, ph, timeout = 30000) => p.waitForFunction(ph => [].concat(ph).includes(document.getElementById('app').dataset.phase), ph, { timeout });
const word = p => p.textContent('.ch-word-text').then(t => t.trim());
const clickNext = p => p.evaluate(() => { const b = document.querySelector('[data-act=next]'); if (b) b.click(); });
const layout = p => p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth, fitsY: document.documentElement.scrollHeight <= innerHeight + 1 }));

// The word must never reach a seat that is not acting: not in its DOM (scripts aside) and not in the view it was sent.
async function leaks(w, pages) {
  const found = [];
  for (const [k, p] of Object.entries(pages)) {
    const r = await p.evaluate(w => {
      const re = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
      const body = document.body.cloneNode(true);
      body.querySelectorAll('script').forEach(s => s.remove());
      return { dom: re.test(body.outerHTML), view: JSON.stringify(window.__charadesView || {}).includes(JSON.stringify(w)) };
    }, w);
    if (r.dom || r.view) found.push(k + (r.dom ? ' dom' : '') + (r.view ? ' view' : ''));
  }
  return found;
}

async function host(browser, name, opts) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport });
  await p.goto(`${URL}?${PEER}`);
  await p.fill('#sg-name', name);
  for (const [k, v] of Object.entries(opts.options || {})) await p.selectOption('#sg-opt-' + k, v);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, name, code, opts = {}) {
  const p = await newPage(browser, { fast: FAST, viewport: opts.viewport || PHONE });
  await p.goto(`${URL}?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  if (opts.late) await p.waitForSelector('#app[data-phase]', { timeout: 20000 });
  else await p.waitForSelector('text=Waiting for the host to start');
  return p;
}
async function findActor(pages, timeout = 30000) {
  const until = Date.now() + timeout;
  while (Date.now() < until) {
    for (const [k, p] of Object.entries(pages)) {
      if (await p.evaluate(() => { const a = document.getElementById('app'); return a.dataset.phase === 'ready' && a.dataset.role === 'actor'; }).catch(() => false)) return k;
    }
    if (await phase(Object.values(pages)[0]) === 'over') return null;
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error('no actor found');
}
const totalScore = v => v.mode === 'teams' ? v.teams[0].score + v.teams[1].score : v.players.reduce((s, p) => s + p.score, 0);

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];

  /* ===== 1. One device: everyone for themselves, Young words, then two teams ===== */
  if (!ONLY || ONLY === 'solo') {
    const p = await newPage(browser, { fast: FAST, viewport: PHONE });
    await p.goto(URL);
    await p.fill('#sg-name', 'Mum');
    await p.selectOption('#sg-opt-mode', 'ffa');
    await p.selectOption('#sg-opt-level', 'young');
    await p.selectOption('#sg-opt-secs', '45');
    await p.selectOption('#sg-opt-turns', '1');
    await p.click('text=Play on one device');
    await waitPhase(p, 'setup');
    const ins = await p.$$('[data-name]');
    await ins[0].fill('Mum'); await ins[1].fill('Alexey'); await ins[2].fill('Mei');
    await p.click('[data-act=setup]');
    const seen = [], passTo = [];
    let hiddenBeforeTap = true, allEmoji = true, pickWorked = false, timerEnded = false, skipsDown = false;
    for (let t = 0; t < 3; t++) {
      await p.waitForSelector('[data-act=confirm]', { timeout: 20000 });
      passTo.push((await p.textContent('.ch-hero .gn-big')).trim());
      if (await p.$('.ch-word-text')) hiddenBeforeTap = false;
      await p.click('[data-act=confirm]');
      if (await p.$('.ch-word-text')) hiddenBeforeTap = false;
      await p.click('[data-act=start]');
      await p.waitForSelector('.ch-word-text');
      const w1 = await word(p); seen.push(w1);
      if (!(await p.$('.ch-card .gn-emoji'))) allEmoji = false;
      if (t === 0) await p.screenshot({ path: `${OUT}/charades-solo-actor.png` });
      await p.click('[data-act=got]');
      await p.waitForSelector('[data-act=guessed]');
      await p.click('[data-act=guessed] >> nth=0');
      await p.waitForFunction(w => document.querySelector('.ch-word-text') && document.querySelector('.ch-word-text').textContent.trim() !== w, w1);
      pickWorked = true;
      const w2 = await word(p); seen.push(w2);
      await p.click('[data-act=skip]');
      await p.waitForFunction(w => document.querySelector('.ch-word-text').textContent.trim() !== w, w2);
      skipsDown = skipsDown || /2 left/.test(await p.textContent('[data-act=skip]'));
      seen.push(await word(p));
      if (t === 0) { await waitPhase(p, 'reveal', 20000); timerEnded = true; }   // let the clock run out once
      else await p.click('[data-act=endTurn]');
      await waitPhase(p, ['reveal']);
      if (t === 0) await p.screenshot({ path: `${OUT}/charades-solo-reveal.png` });
      await clickNext(p);
    }
    await waitPhase(p, 'over');
    const v = await view(p);
    const overText = await p.textContent('#app');
    await p.screenshot({ path: `${OUT}/charades-solo-over.png` });
    const r1 = {
      test: 'solo-ffa', passTo, words: seen.length, unique: new Set(seen).size, hiddenBeforeTap, allEmoji, pickWorked, skipsDown, timerEnded,
      scores: v.players.map(x => x.name + ' ' + x.score), bestActor: /Best actor/.test(overText), playAgain: /Play again/.test(await p.textContent('.sg-bar')),
      errors: p.errors,
    };
    check(r1.unique === r1.words, 'solo: a word repeated');
    check(JSON.stringify(passTo) === JSON.stringify(['Mum', 'Alexey', 'Mei']), 'solo: rotation ' + passTo);
    check(hiddenBeforeTap && allEmoji && pickWorked && skipsDown && timerEnded && r1.bestActor && r1.playAgain, 'solo: flow ' + JSON.stringify(r1));
    check(totalScore(v) === 6, 'solo: each got it scores actor and guesser');
    out.push(r1);
    await p.context().close();

    // two teams on one device: team names, alternating passes, a draw
    const q = await newPage(browser, { fast: FAST, viewport: { width: 360, height: 640 } });
    await q.goto(URL);
    await q.fill('#sg-name', 'Dad');
    await q.selectOption('#sg-opt-mode', 'teams');
    await q.selectOption('#sg-opt-level', 'family');
    await q.selectOption('#sg-opt-cat', 'animals');
    await q.click('text=Play on one device');
    await waitPhase(q, 'setup');
    await q.fill('#team0', 'Lions'); await q.fill('#team1', 'Owls');
    await q.selectOption('#perteam', '2');
    await q.click('[data-act=setup]');
    const passes = [], cats = [], tw = [];
    let fit360 = true;
    for (let t = 0; t < 4; t++) {
      await q.waitForSelector('[data-act=confirm]', { timeout: 20000 });
      passes.push((await q.textContent('.ch-hero .gn-big')).trim());
      await q.click('[data-act=confirm]');
      await q.click('[data-act=start]');
      await q.waitForSelector('.ch-word-text');
      const l = await layout(q); if (l.overflowX || !l.fitsY) fit360 = false;
      if (t === 0) await q.screenshot({ path: `${OUT}/charades-solo-teams-360.png` });
      for (let g = 0; g < 2; g++) {
        const w = await word(q); tw.push(w);
        cats.push((await q.textContent('.ch-top .gn-pill')).trim());
        await q.click('[data-act=got]');
        await q.waitForFunction(w => { const e = document.querySelector('.ch-word-text'); return !e || e.textContent.trim() !== w; }, w);
      }
      // hide and show the word with a tap
      await q.click('[data-act=toggleHide]');
      const hidden = !(await q.$('.ch-word-text'));
      await q.click('[data-act=toggleHide]');
      if (!hidden) fit360 = 'hide failed';
      await q.click('[data-act=endTurn]');
      await waitPhase(q, 'reveal');
      await clickNext(q);
    }
    await waitPhase(q, 'over');
    const qv = await view(q);
    const r2 = { test: 'solo-teams', passes, teams: qv.teams, allAnimals: cats.every(c => /Animals/.test(c)), unique: new Set(tw).size === tw.length, fit360, draw: /draw/.test(await q.textContent('#app')), errors: q.errors };
    check(JSON.stringify(passes) === JSON.stringify(['Lions', 'Owls', 'Lions', 'Owls'].map(x => 'Team ' + x)), 'solo teams: passes ' + passes);
    check(qv.teams[0].score === 4 && qv.teams[1].score === 4 && r2.draw, 'solo teams: scores');
    check(r2.allAnimals && r2.unique && fit360 === true, 'solo teams: ' + JSON.stringify(r2));
    out.push(r2);
    await q.context().close();
    log('solo done');
  }

  /* ===== 2. Host and two joiners in teams; a late joiner; a host reload mid turn ===== */
  if (!ONLY || ONLY === 'teams') {
    const A = await host(browser, 'Papa', { viewport: { width: 1280, height: 860 }, options: { mode: 'teams', level: 'family', secs: '90', turns: '1' } });
    const B = await join(browser, 'Alexey', A.code);
    const C = await join(browser, 'Mei', A.code);
    await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
    await A.click('.sg-card .sg-btn >> text=Start with 3 players');
    await Promise.all([A, B, C].map(p => waitPhase(p, 'lineup')));
    await A.click('[data-act=reshuffle]');
    await B.waitForTimeout(300);
    await B.screenshot({ path: `${OUT}/charades-lineup-412.png` });
    const lv = await view(B);
    const sizes = [0, 1].map(t => lv.players.filter(x => x.team === t).length).sort();
    check(sizes.join() === '1,2', 'teams: balanced 2 v 1 ' + sizes);
    await A.click('[data-act=begin]');

    const pages = { A, B, C };
    const actors = [], leaked = [];
    let forged = null, scored = 0, skipped = 0, timerEnd = false, shots = false, late = null, reload = null, revealSeenByAll = true;
    for (let turn = 0; turn < 12; turn++) {
      const k = await findActor(pages);
      if (!k) break;
      const P = pages[k];
      const others = Object.fromEntries(Object.entries(pages).filter(([x]) => x !== k));
      const v0 = await view(P);
      actors.push({ k, name: v0.actor.name, team: v0.actor.team });
      if (k === 'B' && !shots) await B.screenshot({ path: `${OUT}/charades-ready-412.png` });
      // a guesser cannot start someone else's turn
      const g = Object.keys(others).find(x => x !== 'A');
      if (g) { await pages[g].evaluate(t => SGRoom.act({ type: 'start', turn: t }), v0.turnNo); await A.waitForTimeout(300); check(await phase(P) === 'ready', 'teams: a guesser started the turn'); }
      await P.click('[data-act=start]');
      await P.waitForSelector('.ch-word-text');
      await Promise.all(Object.values(others).map(p => waitPhase(p, 'acting')));
      let w = await word(P);
      leaked.push(...(await leaks(w, others)).map(x => w + ':' + x));
      if (k === 'B' && !shots) {
        await B.screenshot({ path: `${OUT}/charades-actor-412.png` });
        await C.screenshot({ path: `${OUT}/charades-guesser-412.png` });
        shots = { actor: await layout(B), guesser: await layout(C) };
        check(!shots.actor.overflowX && !shots.guesser.overflowX, 'teams: horizontal overflow at 412');
        check(shots.actor.fitsY && shots.guesser.fitsY, 'teams: turn screens scroll at 412x915');
      }
      // forged Got it and Skip from a guesser that is not the host: ignored
      if (!forged && g) {
        const before = totalScore(await view(A));
        await pages[g].evaluate(() => { for (let s = 0; s < 80; s++) { SGRoom.act({ type: 'got', seq: s }); SGRoom.act({ type: 'skip', seq: s }); SGRoom.act({ type: 'next' }); } });
        await A.waitForTimeout(600);
        forged = { scoreUnchanged: totalScore(await view(A)) === before, wordUnchanged: (await word(P)) === w };
        check(forged.scoreUnchanged && forged.wordUnchanged, 'teams: forged actions changed the game');
      }
      // the host's tab reloads mid turn while a joiner acts; play carries on
      if (!reload && late && k !== 'A') {
        const vA = await view(A);
        await A.reload();
        await waitPhase(A, 'acting', 40000);
        const n = Object.keys(pages).length;
        await A.waitForFunction(n => new RegExp(n + ' online').test(document.querySelector('.sg-bar').textContent), n, { timeout: 40000 });
        await P.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
        const stillWord = (await word(P)) === w;
        const before = totalScore(await view(A));
        await P.click('[data-act=got]');
        await A.waitForFunction(b => { const v = window.__charadesView; return v && (v.teams[0].score + v.teams[1].score) === b + 1; }, before, { timeout: 10000 });
        scored++;
        w = await word(P);
        reload = { code: (await A.textContent('.sg-bar')).includes(A.code), stillWord, scoredAfter: true, turnKept: (await view(A)).turnNo === vA.turnNo };
        check(reload.code && reload.stillWord && reload.turnKept, 'teams: host reload ' + JSON.stringify(reload));
        leaked.push(...(await leaks(w, others)).map(x => w + ':' + x));
      }
      // Got it: the actor's team scores
      const team = v0.actor.team;
      const before = (await view(A)).teams[team].score;
      await P.click('[data-act=got]');
      await Promise.all(Object.values(pages).map(p => p.waitForFunction(([t, b]) => window.__charadesView.teams[t].score === b + 1, [team, before], { timeout: 10000 })));
      scored++;
      await P.waitForFunction(w => document.querySelector('.ch-word-text').textContent.trim() !== w, w);
      w = await word(P);
      leaked.push(...(await leaks(w, others)).map(x => w + ':' + x));
      // Skip
      await P.click('[data-act=skip]');
      await P.waitForFunction(w => document.querySelector('.ch-word-text').textContent.trim() !== w, w);
      if (/2 left/.test(await P.textContent('[data-act=skip]'))) skipped++;
      w = await word(P);
      leaked.push(...(await leaks(w, others)).map(x => w + ':' + x));
      // end the turn: the clock runs out on the first turn, the host ends the rest
      if (turn === 0) { await Promise.all(Object.values(pages).map(p => waitPhase(p, 'reveal', 40000))); timerEnd = true; }
      else if (k === 'A') await A.evaluate(() => SGRoom.act({ type: 'endTurn' }));
      else await A.click('[data-act=endTurn]');
      await Promise.all(Object.values(pages).map(p => waitPhase(p, ['reveal', 'ready', 'over'])));
      for (const p of Object.values(pages)) {
        const rv = await view(p);
        if (rv.phase === 'reveal' && (!rv.reveal.word || rv.reveal.word.w !== w)) revealSeenByAll = false;
      }
      // a late joiner arrives after the second turn
      if (turn === 1 && !late) {
        const D = await join(browser, 'Tun', A.code, { late: true });
        pages.D = D;
        const dv = await view(D);
        late = { joinedPhase: dv.phase, team: dv.players.find(x => x.name === 'Tun').team };
      }
    }
    await Promise.all(Object.values(pages).map(p => waitPhase(p, 'over', 30000)));
    const fv = await view(B);
    const overText = await B.textContent('#app');
    await B.screenshot({ path: `${OUT}/charades-over-412.png` });
    const alternates = actors.every((a, i) => i === 0 || a.team !== actors[i - 1].team);
    const everyone = ['Papa', 'Alexey', 'Mei', 'Tun'].every(n => actors.some(a => a.name === n));
    const r = {
      test: 'teams-3-plus-late', code: A.code, actors: actors.map(a => a.name + '/' + a.team).join(' '), alternates, everyone,
      lateActed: actors.some(a => a.name === 'Tun'), late, reload, forged, scored, skipped, timerEnd, revealSeenByAll, leaked,
      finalTeams: fv.teams, bestActor: /Best actor/.test(overText), hostPlayAgain: /Play again/.test(await A.textContent('.sg-bar')), shots,
      errors: Object.values(pages).flatMap(p => p.errors),
    };
    check(alternates, 'teams: actors did not alternate teams ' + r.actors);
    check(everyone && r.lateActed, 'teams: not everyone acted ' + r.actors);
    check(!leaked.length, 'teams: word leaked to ' + leaked.join(', '));
    check(fv.teams[0].score + fv.teams[1].score === scored, 'teams: final score ' + JSON.stringify(fv.teams) + ' vs ' + scored);
    check(r.bestActor && r.hostPlayAgain && timerEnd && revealSeenByAll && skipped === actors.length && reload, 'teams: ' + JSON.stringify({ bestActor: r.bestActor, playAgain: r.hostPlayAgain, timerEnd, revealSeenByAll, skipped, reload: !!reload }));
    out.push(r);
    for (const p of Object.values(pages)) await p.context().close();
    log('teams done');
  }

  /* ===== 3. Everyone for themselves online: pick the guesser; the actor drops for good ===== */
  if (!ONLY || ONLY === 'ffa') {
    const A = await host(browser, 'Papa', { viewport: PHONE, options: { mode: 'ffa', level: 'tricky', secs: '90', turns: '1' } });
    const B = await join(browser, 'Alexey', A.code);
    const C = await join(browser, 'Mei', A.code);
    await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
    await A.click('.sg-card .sg-btn >> text=Start with 3 players');
    const pages = { A, B, C };
    const order = [];
    let pick = null, dropped = null;
    for (let turn = 0; turn < 6; turn++) {
      const k = await findActor(pages);
      if (!k) break;
      const P = pages[k];
      order.push(k);
      const others = Object.fromEntries(Object.entries(pages).filter(([x]) => x !== k));
      await P.click('[data-act=start]');
      await P.waitForSelector('.ch-word-text');
      const w = await word(P);
      const lk = await leaks(w, others);
      check(!lk.length, 'ffa: word leaked to ' + lk);
      if (!pick) {
        await P.click('[data-act=got]');
        await P.waitForSelector('[data-act=guessed]');
        const names = await P.$$eval('[data-act=guessed]', b => b.map(x => x.textContent.trim()));
        const guesser = names[0];
        await P.click('[data-act=guessed] >> nth=0');
        await A.waitForFunction(g => window.__charadesView.players.find(p => p.name === g).score === 1, guesser, { timeout: 10000 });
        const v = await view(A);
        const me = v.players.find(p => p.id === v.actor.id);
        pick = { names, guesser, actorScore: me.score, guesserScore: v.players.find(p => p.name === guesser).score };
        check(pick.names.length === 2 && pick.actorScore === 1 && pick.guesserScore === 1, 'ffa: guessed scoring ' + JSON.stringify(pick));
      }
      if (!dropped && k !== 'A') {
        // the actor's phone goes away for good: after the grace period the turn ends and play moves on
        await P.evaluate(() => SGRoom._testDrop());
        await P.context().setOffline(true);
        await A.waitForFunction(() => window.__charadesView.phase === 'reveal', null, { timeout: 30000 });
        const rv = await view(A);
        dropped = { who: k, reason: rv.reveal.reason, next: rv.nextName };
        await P.context().close();
        delete pages[k];
        await clickNext(A);
        continue;
      }
      if (k === 'A') await A.evaluate(() => SGRoom.act({ type: 'endTurn' })); else await A.click('[data-act=endTurn]');
      await waitPhase(A, ['reveal', 'over']);
      await clickNext(A);
    }
    await waitPhase(A, 'over', 20000);
    const overText = await A.textContent('#app');
    const r = { test: 'ffa-drop', order: order.join(' '), pick, dropped, unique: new Set(order).size === order.length, sharpest: /Sharpest guesser/.test(overText), errors: Object.values(pages).flatMap(p => p.errors) };
    check(dropped && dropped.reason === 'left', 'ffa: dropped actor ' + JSON.stringify(dropped));
    check(r.unique && order.length === 3 && r.sharpest, 'ffa: ' + JSON.stringify(r));
    out.push(r);
    for (const p of Object.values(pages)) await p.context().close();
    log('ffa done');
  }

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  const errs = out.filter(r => r.errors && r.errors.length);
  errs.forEach(r => fails.push(r.test + ': page errors ' + r.errors.join(' | ')));
  if (fails.length) { console.error('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.error('all charades checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
