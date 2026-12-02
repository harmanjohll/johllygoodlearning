// Story Chain browser tests. Needs the repo on 127.0.0.1:8765 and the PeerJS server on 127.0.0.1:9000.
// Run: node gamenight/test/story-chain.cjs
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, PEER, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'story-chain/index.html';
const PHONE = { width: 412, height: 915 };
const out = [], fails = [];
const check = (c, m) => { if (!c) { fails.push(m); console.error('  FAIL ' + m); } };
const view = p => p.evaluate(() => window.__storyView || null);
const waitPhase = (p, ph, timeout = 20000) => p.waitForFunction(ph => document.getElementById('app').dataset.phase === ph, ph, { timeout });
const layout = p => p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth }));
const lineFor = (who, n, twist) => `${who} line ${n} with a ${twist || 'banana'} in it.`;

// none of these texts may appear in the page (scripts aside) or in the view this seat received
async function leaks(p, texts, domOnly) {
  return p.evaluate(([texts, domOnly]) => {
    const body = document.body.cloneNode(true);
    body.querySelectorAll('script').forEach(s => s.remove());
    const html = body.outerHTML, v = JSON.stringify(window.__storyView || {});
    return texts.filter(t => html.includes(t) || (!domOnly && v.includes(t)));
  }, [texts, !!domOnly]);
}

(async () => {
  const browser = await chromium.launch();

  /* ===== 1. One device, three players, twist words on ===== */
  {
    const p = await newPage(browser, { viewport: PHONE });
    await p.goto(URL);
    await p.fill('#sg-name', 'Mum');
    await p.selectOption('#sg-opt-rounds', '2');
    await p.selectOption('#sg-opt-twists', 'on');
    await p.click('text=Play on one device');
    await waitPhase(p, 'setup');
    const ins = await p.$$('[data-name]');
    await ins[0].fill('Mum'); await ins[1].fill('Alexey'); await ins[2].fill('Mei');
    await p.click('[data-act=setup]');
    const passTo = [], written = [];
    let hiddenOnPass = true, prevOk = true, twistEnforced = false;
    for (let t = 0; t < 6; t++) {
      await p.waitForSelector('[data-act=take]');
      passTo.push((await p.textContent('#pass-h')).trim());
      if (await p.$('[data-prev]')) hiddenOnPass = false;
      if (written.length && (await leaks(p, written, true)).length) hiddenOnPass = false;   // one shared phone: the view holds the latest line, the screen must not
      await p.click('[data-act=take]');
      await p.waitForSelector('#line');
      const v = await view(p);
      if (t > 0 && v.prev !== written[written.length - 1]) prevOk = false;
      if (t === 0) await p.screenshot({ path: `${OUT}/story-solo-write.png` });
      if (t === 0) {   // without the twist word the line is refused
        await p.fill('#line', 'Nothing special happened.');
        await p.click('[data-act=send]');
        await p.waitForTimeout(300);
        twistEnforced = (await view(p)).count === 0 && !!(await p.$('#line'));
      }
      const txt = lineFor(passTo[t], t, v.twist);
      await p.fill('#line', txt);
      await p.press('#line', 'Enter');
      written.push(txt);
      if (t < 5) await p.waitForFunction(n => window.__storyView.count === n, t + 1);
    }
    await waitPhase(p, 'reveal');
    await p.click('[data-act=more]');
    await p.screenshot({ path: `${OUT}/story-solo-reveal.png` });
    await p.click('[data-act=all]');
    await p.waitForSelector('[data-act=read]');
    const items = await p.$$eval('.sc-story li', l => l.map(x => x.textContent));
    const allShown = written.every((w, i) => items[i + 1] && items[i + 1].includes(w) && items[i + 1].includes(passTo[i]));
    await p.click('[data-act=read]');
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${OUT}/story-solo-story.png`, fullPage: true });
    const r = { test: 'solo', passTo: passTo.join(' '), hiddenOnPass, prevOk, twistEnforced, allShown, marks: await p.$$eval('.sc-story mark', m => m.length), overflow: (await layout(p)).overflowX, errors: p.errors };
    check(passTo.join() === 'Mum,Alexey,Mei,Mum,Alexey,Mei', 'solo: rotation');
    check(hiddenOnPass && prevOk && twistEnforced && allShown && r.marks === 6 && !r.overflow, 'solo: ' + JSON.stringify(r));
    out.push(r);
    await p.context().close();
  }

  /* ===== 2. Host plus two joiners, no twists; secrets stay hidden; host reload mid game ===== */
  {
    const A = await newPage(browser, { viewport: PHONE });
    await A.goto(`${URL}?${PEER}`);
    await A.fill('#sg-name', 'Papa');
    await A.selectOption('#sg-opt-twists', 'off');
    await A.click('text=Host a room');
    await A.waitForSelector('.sg-code');
    const code = (await A.textContent('.sg-code')).trim();
    const join = async name => { const p = await newPage(browser, { viewport: PHONE }); await p.goto(`${URL}?${PEER}&join=${code}`); await p.fill('#sg-name', name); await p.click('.sg-join .sg-btn'); await p.waitForSelector('text=Waiting for the host to start'); return p; };
    const B = await join('Alexey'), C = await join('Mei');
    await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 3);
    await A.click('.sg-card .sg-btn >> text=Start with 3 players');
    const pages = { A, B, C };
    await Promise.all(Object.values(pages).map(p => waitPhase(p, 'write')));
    const written = [];
    const leaked = [];
    let starter = null, forged = null, reload = null, shots = false;
    for (let t = 0; t < 6; t++) {
      let k = null;
      await A.waitForFunction(n => window.__storyView && window.__storyView.turn === n, t);
      for (const [key, p] of Object.entries(pages)) {
        await p.waitForFunction(n => window.__storyView && (window.__storyView.turn === n || window.__storyView.phase !== 'write'), t);
        if (await p.evaluate(() => document.getElementById('app').dataset.role === 'writer')) k = key;
      }
      const P = pages[k];
      const v = await view(P);
      if (t === 0) starter = v.prev;
      else check(v.prev === written[written.length - 1], 'online: writer saw the wrong previous line');
      // writer must not get anything older than the latest line; others get nothing at all
      const older = [starter].concat(written).slice(0, -1).filter(Boolean);
      if (t > 0) leaked.push(...(await leaks(P, older)).map(x => k + ' writer: ' + x));
      for (const [key, p] of Object.entries(pages)) if (key !== k) leaked.push(...(await leaks(p, [starter].concat(written))).map(x => key + ': ' + x));
      if (!shots && k !== 'A') {
        const other = Object.entries(pages).find(([x]) => x !== k)[1];
        await P.screenshot({ path: `${OUT}/story-online-writer.png` });
        await other.screenshot({ path: `${OUT}/story-online-waiting.png` });
        const wt = await other.textContent('#app');
        shots = { waitingText: /is writing/.test(wt) && new RegExp(t + ' lines? so far|just beginning').test(wt) };
        check(shots.waitingText, 'online: waiting screen text ' + wt.slice(0, 80));
      }
      if (!forged) {   // a non writer tries to add a line
        const g = Object.keys(pages).find(x => x !== k && x !== 'A');
        await pages[g].evaluate(n => SGRoom.act({ type: 'line', turn: n, text: 'Forged line here.' }), t);
        await A.waitForTimeout(400);
        forged = { ignored: (await view(A)).count === t };
        check(forged.ignored, 'online: forged line accepted');
      }
      if (t === 3 && !reload) {   // host reloads mid game
        await A.reload();
        await waitPhase(A, 'write', 30000);
        await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
        await P.waitForFunction(() => !/Reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 });
        reload = { turn: (await view(A)).turn, count: (await view(A)).count };
        check(reload.turn === 3 && reload.count === 3, 'online: reload lost state ' + JSON.stringify(reload));
        if (k === 'A') await A.waitForSelector('#line');
      }
      const txt = lineFor(k, t);
      await P.fill('#line', txt);
      await P.click('[data-act=send]');
      written.push(txt);
      await A.waitForFunction(n => window.__storyView.count === n, t + 1, { timeout: 15000 });
    }
    await Promise.all(Object.values(pages).map(p => waitPhase(p, 'reveal')));
    await B.click('[data-act=all]');
    await Promise.all(Object.values(pages).map(p => p.waitForSelector('[data-act=copy]')));
    const cv = await view(C);
    await C.waitForTimeout(500);
    await C.screenshot({ path: `${OUT}/story-online-story.png`, fullPage: true });
    const r = { test: 'online', code, leaked, forged, reload, shots, revealOk: cv.lines.map(l => l.text).join('|') === written.join('|') && cv.starter === starter, overflow: (await layout(B)).overflowX, playAgain: /Play again/.test(await A.textContent('.sg-bar')), errors: Object.values(pages).flatMap(p => p.errors) };
    check(!leaked.length, 'online: hidden lines leaked ' + leaked.join(', '));
    check(r.revealOk && !r.overflow && r.playAgain && reload, 'online: ' + JSON.stringify(r));
    out.push(r);
    for (const p of Object.values(pages)) await p.context().close();
  }

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  out.filter(r => r.errors.length).forEach(r => fails.push(r.test + ': page errors ' + r.errors.join(' | ')));
  if (fails.length) { console.error('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.error('all story chain checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
