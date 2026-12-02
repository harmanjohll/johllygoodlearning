// Spot the Spy: browser tests. Needs the repo served on 127.0.0.1:8765 and the local PeerJS server on 127.0.0.1:9000
// (see sciencegames/test). Usage: node gamenight/test/spot-the-spy.cjs [solo|net]
// Screenshots go to $GN_OUT (default: gamenight/test/out). Exits non zero on any failure.
const path = require('path');
const fs = require('fs');
const OUT = process.env.GN_OUT || path.join(__dirname, 'out');
process.env.SG_OUT = OUT;
fs.mkdirSync(OUT, { recursive: true });
const { chromium, newPage } = require(path.join(__dirname, '../../sciencegames/test/common.cjs'));
const URL = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'spot-the-spy/index.html';
const PEER = process.env.SG_PEER || 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const PHONE = { width: 412, height: 915 };

const failures = [];
const lines = [];
function check(ok, msg) { (ok ? lines : failures).push((ok ? 'ok   ' : 'FAIL ') + msg); console.error((ok ? 'ok   ' : 'FAIL ') + msg); }
const view = p => p.evaluate(() => window.__stsView);
const k = (p, key) => p.click(`#screen [data-k="${key}"]`);
const screenText = p => p.evaluate(() => document.getElementById('screen').innerText);
const noOverflow = p => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
async function waitView(p, fn, arg, timeout = 15000) { await p.waitForFunction(fn, arg, { timeout }); return view(p); }

async function host(browser, name, opts = {}) {
  const p = await newPage(browser, { viewport: opts.viewport });
  await p.goto(`${URL}?${PEER}`);
  await p.fill('#sg-name', name);
  if (opts.rounds) await p.selectOption('#sg-opt-rounds', opts.rounds);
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

/* ---------------- one device: Pass the phone ---------------- */
async function soloTest(browser) {
  const S = await newPage(browser, { viewport: PHONE });
  await S.goto(URL);
  await S.fill('#sg-name', 'Mum');
  await S.click('text=Pass the phone');
  await S.waitForSelector('[data-k="name-0"]');
  await S.fill('[data-k="name-0"]', 'Mum');
  await S.fill('[data-k="name-1"]', 'Dad');
  await S.fill('[data-k="name-2"]', 'Alexey');
  await k(S, 'add');
  await S.fill('[data-k="name-3"]', 'Gran');
  await k(S, 'start');

  async function passRound(tag) {
    const seen = [];
    for (let i = 0; i < 4; i++) {
      await S.waitForSelector('[data-k="peek"]');
      const heading = await S.textContent('#screen .sts-h2');
      const before = await screenText(S);
      await k(S, 'peek');
      await S.waitForSelector('#screen .sts-card');
      const card = await S.evaluate(() => ({ spy: !!document.querySelector('.sts-card.is-spy'), place: (document.querySelector('.sts-card .sts-place') || {}).textContent || null, role: (document.querySelector('.sts-card .sts-role b') || {}).textContent || null }));
      card.heading = heading; card.hiddenBefore = !/You are the spy/.test(before) && !(card.place && before.includes(card.place));
      if (i === 0 && tag === 1) await S.screenshot({ path: `${OUT}/spot-spy-solo-peek.png` });
      seen.push(card);
      await k(S, 'pass-on');
    }
    return seen;
  }

  const r1 = await passRound(1);
  const spies = r1.map((c, i) => (c.spy ? i : -1)).filter(i => i >= 0);
  check(spies.length === 1, `solo: exactly one spy in round 1 (${spies.length})`);
  const places = new Set(r1.filter(c => !c.spy).map(c => c.place));
  check(places.size === 1, 'solo: every non spy sees the same place (' + [...places].join(', ') + ')');
  check(r1.every(c => c.hiddenBefore), 'solo: nothing secret shows on the "Pass to" screen');
  check(r1.map(c => c.heading).join('|') === 'Pass to Mum|Pass to Dad|Pass to Alexey|Pass to Gran', 'solo: passes in order: ' + r1.map(c => c.heading).join(', '));
  await S.waitForSelector('#clock');
  const talk = await screenText(S);
  check(/asks first/.test(talk) && !/You are the spy/.test(talk) && !talk.includes(r1.find(c => !c.spy).role), 'solo: discussion screen shows who asks first and no secrets');
  // the asker names who they asked
  await S.click('#screen [data-k^="ask-"]');
  await S.waitForFunction(() => /asks next/.test(document.getElementById('screen').innerText));
  check(true, 'solo: "asks next" after choosing who was asked');
  // call a vote: an innocent player calls it on the spy; hands up, everyone agrees
  const spy = spies[0];
  const caller = [0, 1, 2, 3].find(i => i !== spy);
  await k(S, 'call');
  await k(S, 'by-' + caller);
  await k(S, 'sus-' + spy);
  await S.waitForSelector('[data-k="agree"]');
  check(/clock is paused/i.test(await screenText(S)), 'solo: the clock pauses for a vote');
  await k(S, 'agree');
  let v = await waitView(S, () => window.__stsView.phase === 'reveal');
  check(v.reveal.spy === spy && v.reveal.result.how === 'caught', 'solo: vote on the spy catches them');
  check(v.players[caller].score === 2 && v.players[spy].score === 0 && v.players.filter((p, i) => i !== caller && i !== spy).every(p => p.score === 1), 'solo: scores 2 for the caller, 1 for the others, 0 for the spy');
  await S.screenshot({ path: `${OUT}/spot-solo-reveal.png`, fullPage: true });
  check(await noOverflow(S), 'solo: no horizontal overflow at 412 px');
  // round 2: final vote by on screen tally
  await k(S, 'next');
  const r2 = await passRound(2);
  const spy2 = r2.findIndex(c => c.spy);
  check(r2.filter(c => c.spy).length === 1, 'solo: exactly one spy in round 2');
  await S.waitForSelector('#clock');
  await k(S, 'final-now');
  await k(S, 'confirm-yes');
  await S.waitForSelector('[data-k="tally"]');
  const innocent = [0, 1, 2, 3].find(i => i !== spy2);
  for (let i = 0; i < 3; i++) await k(S, 'plus-' + innocent);
  await k(S, 'plus-' + spy2);
  await S.screenshot({ path: `${OUT}/spot-solo-tally.png`, fullPage: true });
  await k(S, 'tally');
  v = await waitView(S, () => window.__stsView.phase === 'reveal');
  check(v.reveal.result.how === 'finalWrong' && v.reveal.result.points[spy2] === 2, 'solo: tally accuses an innocent and the spy scores 2');
  check(S.errors.length === 0, 'solo: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- one device, Picture mode, Singapore places, 360 px ---------------- */
async function pictureTest(browser) {
  const S = await newPage(browser, { viewport: { width: 360, height: 780 } });
  await S.goto(URL);
  await S.fill('#sg-name', 'Wei');
  await S.selectOption('#sg-opt-places', 'singapore');
  await S.selectOption('#sg-opt-picture', 'on');
  await S.click('text=Pass the phone');
  await S.waitForSelector('[data-k="name-0"]');
  await S.fill('[data-k="name-1"]', 'Ah Ma');
  await S.fill('[data-k="name-2"]', 'Priya');
  await S.screenshot({ path: `${OUT}/spot-picture-names-360.png` });
  await k(S, 'start');
  let sawSpy = false;
  for (let i = 0; i < 3; i++) {
    await k(S, 'peek');
    await S.waitForSelector('#screen .sts-card');
    const spy = !!(await S.$('.sts-card.is-spy'));
    if (!i || (spy && !sawSpy)) await S.screenshot({ path: `${OUT}/spot-picture-${spy ? 'spy' : 'agent'}-360.png`, fullPage: true });
    sawSpy = sawSpy || spy;
    check(await noOverflow(S), `360 px picture mode: no horizontal overflow (${spy ? 'spy' : 'not spy'} card)`);
    await k(S, 'pass-on');
  }
  const v = await view(S);
  const sg = await S.evaluate(ids => ids.every(id => window.STS_PLACES.find(p => p.id === id).region === 'singapore'), v.list.map(p => p.id));
  check(sg && v.list.length === 20 && v.picture, 'Singapore option: 20 places, all in Singapore; picture mode on');
  await S.click('#screen [data-k="places"]');
  await S.screenshot({ path: `${OUT}/spot-picture-talk-360.png`, fullPage: true });
  check(await noOverflow(S), '360 px picture mode: no horizontal overflow on the discussion screen');
  // keyboard: Tab reaches the buttons and the focus ring is visible
  await S.keyboard.press('Tab');
  const ring = await S.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); return a.tagName + ':' + cs.outlineStyle + ':' + cs.outlineWidth; });
  check(/solid:3px/.test(ring), 'keyboard focus is visible (' + ring + ')');
  check(S.errors.length === 0, 'picture: no page errors ' + S.errors.join(' | '));
  await S.context().close();
}

/* ---------------- host plus three joiners ---------------- */
async function netTest(browser) {
  const A = await host(browser, 'Papa', { rounds: '5' });
  const B = await join(browser, 'Alexey', A.code);
  const C = await join(browser, 'Mei', A.code);
  const D = await join(browser, 'Ravi', A.code);
  const all = [A, B, C, D];
  await A.waitForFunction(() => document.querySelectorAll('.sg-seat.sg-taken').length === 4);
  await A.click('.sg-card .sg-btn >> text=Start with 4 players');

  // who is who on each screen
  async function roles(pages, round) {
    await Promise.all(pages.map(p => p.waitForFunction(r => window.__stsView && window.__stsView.round === r && window.__stsView.phase === 'talk' && document.querySelector('#screen .sts-card'), round, { timeout: 20000 })));
    const info = [];
    for (const p of pages) {
      const v = await view(p);
      info.push({ p, me: v.me, spy: !!v.secret.spy, place: v.secret.place || null, domSpy: !!(await p.$('.sts-card.is-spy')) });
    }
    const spyI = info.filter(x => x.spy);
    check(spyI.length === 1 && info.every(x => x.spy === x.domSpy), `round ${round}: exactly one spy (${spyI.map(x => x.p.label).join(', ')})`);
    const place = info.find(x => !x.spy).place;
    check(info.filter(x => !x.spy).every(x => x.place.id === place.id), `round ${round}: every non spy has the same place (${place.name})`);
    return { info, spy: spyI[0], place, byPid: Object.fromEntries(info.map(x => [x.me, x])) };
  }
  const pageOf = (R, pid) => R.byPid[pid].p;

  async function privacy(R, round) {
    const spyPage = R.spy.p;
    const spyName = spyPage.label;
    const outside = await spyPage.evaluate(() => { const c = document.getElementById('app').cloneNode(true); c.append(document.querySelector('.sg-toasts').cloneNode(true)); c.querySelectorAll('.sts-places').forEach(n => n.remove()); return c.textContent; });
    const sv = await view(spyPage);
    const svNoList = JSON.stringify({ ...sv, list: undefined, news: undefined });
    check(!outside.includes(R.place.name) && !svNoList.includes(R.place.id) && !svNoList.includes(R.place.name), `round ${round}: the spy's screen and view never contain the place (outside the full list)`);
    const spyList = await spyPage.$eval('.sts-card .sts-places', n => n.textContent);
    for (const x of R.info.filter(x => !x.spy)) {
      const v = await view(x.p);
      const txt = await x.p.evaluate(() => document.getElementById('app').textContent + document.querySelector('.sg-toasts').textContent);
      const j = JSON.stringify(v);
      const leaks = !!v.reveal || 'spy' in v || j.includes('"spy":true') || new RegExp(spyName + '\\s+(is|was) the spy', 'i').test(txt) || /You are the spy/.test(txt);
      check(!leaks, `round ${round}: ${x.p.label}'s screen and view never say who the spy is` + (leaks ? ' ' + JSON.stringify({ reveal: !!v.reveal, key: 'spy' in v, json: j.includes('"spy":true'), named: new RegExp(spyName + '\\s+(is|was) the spy', 'i').test(txt), you: /You are the spy/.test(txt) }) : ''));
      const list = await x.p.$eval('details .sts-places', n => n.textContent);
      check(list === spyList, `round ${round}: ${x.p.label} sees the same place list as the spy (nothing marks the secret)`);
    }
  }

  async function voteOn(R, caller, target) {
    const cp = pageOf(R, caller);
    await k(cp, 'call');
    await k(cp, 'sus-' + target);
    await k(cp, 'confirm-yes');
    await Promise.all(all.filter(p => !p.isClosed()).map(p => p.waitForFunction(() => window.__stsView.phase === 'vote')));
  }
  const reveal = (pages, how) => Promise.all(pages.map(p => p.waitForFunction(h => window.__stsView.phase === 'reveal' && (!h || window.__stsView.reveal.result.how === h), how, { timeout: 60000 })));

  /* ----- round 1: a vote that catches the spy ----- */
  let R = await roles(all, 1);
  await privacy(R, 1);
  for (const x of R.info.filter(x => x.p !== A)) {
    await x.p.screenshot({ path: `${OUT}/spot-${x.spy ? 'spy' : 'agent'}-412${x.spy ? '' : '-' + x.p.label}.png` });
    check(await noOverflow(x.p), `412 px: no horizontal overflow for ${x.p.label} (${x.spy ? 'spy' : 'not spy'})`);
  }
  if (R.spy.p === A) {   // the host may be the spy: take the phone size spy screenshot there

    await A.setViewportSize(PHONE);
    await A.screenshot({ path: `${OUT}/spot-spy-412.png` });
    check(await noOverflow(A), '412 px: no horizontal overflow for the host as spy');
    await A.setViewportSize({ width: 1280, height: 860 });
  }
  await A.screenshot({ path: `${OUT}/spot-host-laptop.png`, fullPage: true });
  // Hide toggle covers the card
  const hp = R.info.find(x => !x.spy && x.p !== A).p;
  await k(hp, 'hide');
  check(!(await hp.$('.sts-card .sts-place')) && /Card hidden/.test(await screenText(hp)), 'Hide covers the role card');
  await hp.screenshot({ path: `${OUT}/spot-agent-412-hidden.png` });
  await k(hp, 'hide');
  check(!!(await hp.$('.sts-card .sts-place')), 'Show brings the card back');

  const innocents = R.info.filter(x => !x.spy).map(x => x.me);
  const caller1 = innocents.find(i => pageOf(R, i) !== A) ?? innocents[0];
  await voteOn(R, caller1, R.spy.me);
  let voters = innocents.filter(i => i !== caller1);
  const midVote = await view(B);
  check(midVote.vote && !('yes' in midVote.vote) && !('no' in midVote.vote) && midVote.vote.votes === 1 && midVote.vote.eligible === 3, 'vote in progress: counts only (1 of 3), nobody\'s choice shown');
  await k(pageOf(R, voters[0]), 'vote-yes');
  await pageOf(R, voters[1]).waitForFunction(() => /2 of 3 votes in/.test(document.getElementById('screen').innerText));
  check(true, 'vote count updates to 2 of 3 on other screens');
  await pageOf(R, voters[1]).screenshot({ path: `${OUT}/spot-vote-412.png` });
  await k(pageOf(R, voters[1]), 'vote-yes');
  await reveal(all, 'caught');
  let v = await view(A);
  check(v.players[caller1].score === 2 && v.players[R.spy.me].score === 0 && innocents.filter(i => i !== caller1).every(i => v.players[i].score === 1), 'round 1: spy caught; caller 2, others 1, spy 0');
  check(/was the spy/.test(await screenText(B)), 'round 1: the reveal names the spy on every screen');
  await B.screenshot({ path: `${OUT}/spot-reveal-412.png`, fullPage: true });

  /* ----- round 2: a failed vote, then a vote that accuses an innocent ----- */
  await k(A, 'next');
  R = await roles(all, 2);
  await privacy(R, 2);
  const inn2 = R.info.filter(x => !x.spy).map(x => x.me);
  const [y, z] = inn2;
  await voteOn(R, y, z);
  const naysayer = R.info.map(x => x.me).find(i => i !== y && i !== z);
  await k(pageOf(R, naysayer), 'vote-no');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__stsView.phase === 'talk')));
  const yBtn = await pageOf(R, y).$eval('#screen [data-k="call"]', b => ({ disabled: b.disabled, text: b.textContent }));
  check(yBtn.disabled && /used/.test(yBtn.text), 'a failed vote returns to the discussion and the caller cannot call again');
  check(!(await view(B)).paused, 'the clock runs again after a failed vote');
  const victim = inn2.find(i => i !== y) ;
  await voteOn(R, R.spy.me, victim);
  for (const i of R.info.map(x => x.me).filter(i => i !== victim && i !== R.spy.me)) await k(pageOf(R, i), 'vote-yes');
  await reveal(all, 'wrong');
  v = await view(C);
  check(v.reveal.result.spyWins && v.reveal.result.points[R.spy.me] === 2, 'round 2: accusing an innocent gives the spy the win and 2 points');

  /* ----- round 3: the host reloads mid round, play continues, the spy names the place ----- */
  await k(A, 'next');
  R = await roles(all, 3);
  await privacy(R, 3);
  const hostBefore = await view(A);
  await A.waitForTimeout(1200);
  await A.reload();
  await A.waitForFunction(() => window.__stsView && window.__stsView.phase === 'talk' && document.querySelector('#screen .sts-card'), null, { timeout: 30000 });
  const hostAfter = await view(A);
  check(hostAfter.round === 3 && JSON.stringify(hostAfter.secret) === JSON.stringify(hostBefore.secret) && hostAfter.left < hostBefore.left && hostAfter.left > hostBefore.left - 60000, 'host reload: same round, same card, clock carried on');
  await A.waitForFunction(() => /4 online/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 45000 });
  check(true, 'host reload: all three joiners reconnected');
  // play continues: the current asker picks who they asked, every screen sees it
  const asker = hostAfter.asker;
  const ap = pageOf(R, asker);
  await ap.waitForSelector('#screen [data-k^="ask-"]');
  await ap.click('#screen [data-k^="ask-"]');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__stsView.asks === 1)));
  check(true, 'after the reload a question turn passes to the answerer on every screen');
  const sp = R.spy.p;
  await k(sp, 'guess-open');
  await k(sp, 'place-' + R.place.id);
  await k(sp, 'guess-yes');
  await reveal(all, 'guessRight');
  check(true, 'round 3: the spy names the place and wins');

  /* ----- round 4: final vote; a player drops for good and the vote does not wait ----- */
  await k(A, 'next');
  R = await roles(all, 4);
  await k(A, 'final-now');
  await k(A, 'confirm-yes');
  await Promise.all(all.map(p => p.waitForFunction(() => window.__stsView.phase === 'final')));
  const dPid = R.info.find(x => x.p === D).me;
  for (const x of R.info.filter(x => x.p !== D)) {
    const target = x.spy ? R.info.find(o => !o.spy && o.me !== x.me).me : (R.spy.p === D ? dPid : R.spy.me);
    await k(x.p, 'fin-' + target);
    await k(x.p, 'confirm-yes');
  }
  await A.waitForFunction(() => /3 of 4 players have voted/.test(document.getElementById('screen').innerText));
  check(true, 'final vote: counts shown (3 of 4)');
  await D.context().close();
  const t0 = Date.now();
  await reveal([A, B, C]);
  v = await view(A);
  check(['finalCaught'].includes(v.reveal.result.how) && v.players[dPid].away, `round 4: after Ravi left for good (${Math.round((Date.now() - t0) / 1000)} s) the final vote resolved without him: ${v.reveal.result.how}`);

  /* ----- round 5: Ravi is away and sits out; the spy guesses wrong; final scores ----- */
  await k(A, 'next');
  const live = [A, B, C];
  R = await roles(live, 5);
  check(!(await view(A)).players[dPid].inRound, 'round 5: the away player is not dealt in');
  const wrong = (await view(R.spy.p)).list.find(p => p.id !== R.place.id);
  await k(R.spy.p, 'guess-open');
  await k(R.spy.p, 'place-' + wrong.id);
  await k(R.spy.p, 'guess-yes');
  await reveal(live, 'guessWrong');
  check(true, 'round 5: a wrong guess means everyone else wins');
  await k(A, 'next');
  await Promise.all(live.map(p => p.waitForFunction(() => window.__stsView.phase === 'done')));
  await A.waitForSelector('.sg-bar >> text=Play again');
  const doneText = await screenText(B);
  check(/wins!|draw/.test(doneText) && /Final scores/i.test(doneText), 'after 5 rounds: final scores and Play again');
  await B.screenshot({ path: `${OUT}/spot-done-412.png`, fullPage: true });
  const errs = [...A.errors, ...B.errors, ...C.errors, ...D.errors];
  check(errs.length === 0, 'network: no page errors ' + errs.join(' | '));
  for (const p of [A, B, C]) await p.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  try {
    if (!ONLY || ONLY === 'solo') await soloTest(browser);
    if (!ONLY || ONLY === 'solo' || ONLY === 'picture') await pictureTest(browser);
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
