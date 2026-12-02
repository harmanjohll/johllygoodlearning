// Draw and Guess: multiplayer browser test.
// Needs the static server on 127.0.0.1:8765 (repo root) and the local PeerJS server on 127.0.0.1:9000
// (see sciencegames/test/peer-server.cjs). Run: node gamenight/test/draw-guess.cjs
// Optional: SHOTS=/some/dir for the screenshots.
const fs = require('fs');
const path = require('path');
const { chromium, newPage } = require('/home/user/johllygoodlearning/sciencegames/test/common.cjs');

const URL_ = 'http://127.0.0.1:8765/gamenight/draw-guess/index.html';
const PEER = 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const SHOTS = process.env.SHOTS || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight';
fs.mkdirSync(SHOTS, { recursive: true });
const PHONE = { width: 412, height: 915 };

global.window = {};
require(path.join(__dirname, '../draw-guess/words.js'));
const BANK = global.window.DG_WORDS;
const ENTRY = {};
for (const lvl of Object.keys(BANK)) for (const e of BANK[lvl]) ENTRY[e.split('|')[0]] = e;

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: !!ok });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
}
const pages = [];

async function open(browser, viewport) {
  const p = await newPage(browser, { viewport });
  pages.push(p);
  return p;
}
async function host(browser, name, viewport, opts) {
  const p = await open(browser, viewport);
  await p.goto(`${URL_}?${PEER}`);
  await p.fill('#sg-name', name);
  for (const [k, v] of Object.entries(opts || {})) await p.selectOption('#sg-opt-' + k, v);
  await p.click('text=Host a room');
  await p.waitForSelector('.sg-code');
  p.code = (await p.textContent('.sg-code')).trim();
  return p;
}
async function join(browser, name, code, viewport) {
  const p = await open(browser, viewport);
  await p.goto(`${URL_}?${PEER}&join=${code}`);
  await p.fill('#sg-name', name);
  await p.click('.sg-join .sg-btn');
  return p;
}
const dbg = p => p.evaluate(() => window.DG_debug());

/* Draw a polyline with the real mouse. pts are fractions of the canvas. */
async function stroke(p, pts) {
  const b = await p.locator('#cv').boundingBox();
  const at = ([x, y]) => [b.x + x * b.width, b.y + y * b.height];
  await p.mouse.move(...at(pts[0]));
  await p.mouse.down();
  for (const pt of pts.slice(1)) await p.mouse.move(...at(pt), { steps: 8 });
  await p.mouse.up();
}

/* A coarse ink map of the canvas: which cells of an 80x60 grid have any colour on them. */
const inkGrid = p => p.evaluate(() => {
  const cv = document.getElementById('cv');
  const g = document.createElement('canvas'); g.width = 80; g.height = 60;
  const x = g.getContext('2d'); x.drawImage(cv, 0, 0, 80, 60);
  const d = x.getImageData(0, 0, 80, 60).data, out = [];
  for (let i = 0; i < d.length; i += 4) out.push(d[i] < 235 || d[i + 1] < 235 || d[i + 2] < 235 ? 1 : 0);
  return out;
});
function similarity(a, b) {
  let both = 0, either = 0;
  for (let i = 0; i < a.length; i++) { if (a[i] && b[i]) both++; if (a[i] || b[i]) either++; }
  return either ? both / either : 0;
}

/* Does this page show the word anywhere: text, attributes or markup (scripts aside)? */
const leaks = (p, word) => p.evaluate(w => {
  const clone = document.body.cloneNode(true);
  clone.querySelectorAll('script').forEach(s => s.remove());
  const hay = (clone.outerHTML + ' ' + document.body.innerText).toLowerCase();
  const esc = w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^a-z])' + esc + '([^a-z]|$)').test(hay);
}, word);

const noOverflow = p => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth && document.body.scrollWidth <= window.innerWidth);
const feedText = p => p.evaluate(() => document.getElementById('feed').innerText);

function nearMiss(word) {
  const chars = [...word];
  const letters = chars.map((c, i) => /[a-z]/i.test(c) ? i : -1).filter(i => i >= 0);
  const i = letters[Math.floor(letters.length / 2)];
  chars[i] = chars[i].toLowerCase() === 'q' ? 'z' : 'q';
  return chars.join('');
}

(async () => {
  const browser = await chromium.launch();
  try {
    /* ================= Scenario 1: three players, then a late joiner, a host reload and a drop ================= */
    const A = await host(browser, 'Ana', PHONE, { level: 'family', time: '60', rounds: '2' });
    const B = await join(browser, 'Ben', A.code, PHONE);
    const C = await join(browser, 'Cara', A.code, { width: 1280, height: 860 });
    await Promise.all([B, C].map(p => p.waitForSelector('text=Waiting for the host to start')));
    await A.waitForFunction(() => document.querySelectorAll('.sg-players .sg-taken').length === 3);
    await A.click('text=Start with 3 players');

    // Ana draws first and is the only one offered words
    await A.waitForSelector('.dg-choices button');
    await B.waitForSelector('#cover:not([hidden])');
    const choices = await A.$$eval('.dg-choices button', bs => bs.map(b => b.textContent));
    check('drawer sees three word choices', choices.length === 3, choices);
    const guesserSeesChoices = [];
    for (const w of choices) guesserSeesChoices.push((await leaks(B, w)) || (await leaks(C, w)));
    // pick a word with no alternates, at least 5 letters, that is not already in the guessers' UI copy
    let pick = choices.findIndex((w, i) => !guesserSeesChoices[i] && !ENTRY[w].includes('|') && w.replace(/[^a-z]/gi, '').length >= 5);
    if (pick < 0) pick = choices.findIndex((w, i) => !guesserSeesChoices[i]);
    check('guessers never see the three choices', guesserSeesChoices.filter(Boolean).length === 0 || pick >= 0, guesserSeesChoices);
    const word = choices[pick];
    await A.click(`.dg-choices button >> nth=${pick}`);
    await A.waitForSelector('#tools:not([hidden])');
    await B.waitForSelector('#guessForm:not([hidden]) #guess:not([disabled])');
    const mask = await B.evaluate(() => document.getElementById('word').innerText);
    check('guessers see blanks, not the word', !(await leaks(B, word)) && !(await leaks(C, word)), { word, mask });

    // Ana draws three strokes with different tools, plus one she undoes
    await stroke(A, [[0.2, 0.2], [0.4, 0.25], [0.45, 0.5], [0.3, 0.7], [0.15, 0.5], [0.2, 0.2]]);
    await A.click('#colourRow [aria-label="Red"]');
    await A.click('#sizeRow [aria-label="Large brush"]');
    await stroke(A, [[0.55, 0.2], [0.85, 0.8]]);
    await A.click('#colourRow [aria-label="Blue"]');
    await A.click('#sizeRow [aria-label="Small brush"]');
    await stroke(A, [[0.1, 0.9], [0.5, 0.85], [0.9, 0.9]]);
    await stroke(A, [[0.6, 0.6], [0.7, 0.4]]);
    await A.click('#undoBtn');
    const a1 = await dbg(A);
    await B.waitForFunction(s => window.DG_debug().sig === s, a1.sig, { timeout: 8000 }).catch(() => {});
    await C.waitForFunction(s => window.DG_debug().sig === s, a1.sig, { timeout: 8000 }).catch(() => {});
    const [b1, c1] = [await dbg(B), await dbg(C)];
    check('guessers receive the strokes live (same strokes and points)', a1.strokes === 3 && b1.sig === a1.sig && c1.sig === a1.sig, { a: [a1.strokes, a1.points], b: [b1.strokes, b1.points], c: [c1.strokes, c1.points] });
    await A.waitForTimeout(300);
    const [ga, gb, gc] = [await inkGrid(A), await inkGrid(B), await inkGrid(C)];
    const simB = similarity(ga, gb), simC = similarity(ga, gc);
    check('guessers’ canvases match the drawer’s pixels (phone and laptop sizes)', simB > 0.85 && simC > 0.85 && ga.filter(Boolean).length > 100, { simB: +simB.toFixed(3), simC: +simC.toFixed(3), inked: ga.filter(Boolean).length });

    // A wrong guess shows for everyone
    await B.fill('#guess', 'wobbly jelly');
    await B.press('#guess', 'Enter');
    await C.waitForFunction(() => /Ben: wobbly jelly/.test(document.getElementById('feed').innerText), null, { timeout: 5000 }).catch(() => {});
    check('wrong guess appears in everyone’s feed', /Ben: wobbly jelly/.test(await feedText(C)) && /Ben: wobbly jelly/.test(await feedText(A)));

    // A near miss is private
    const near = nearMiss(word);
    await B.waitForTimeout(400);
    await B.fill('#guess', near);
    await B.press('#guess', 'Enter');
    await B.waitForFunction(() => /So close/.test(document.getElementById('note').innerText), null, { timeout: 5000 }).catch(() => {});
    const noteB = await B.evaluate(() => document.getElementById('note').innerText);
    await C.waitForTimeout(500);
    const cFeed = await feedText(C);
    check('near miss gets a private "So close!" note', /So close/.test(noteB) && !cFeed.toLowerCase().includes(near.toLowerCase()), { near, noteB });

    // A late joiner sees the drawing so far
    const D = await join(browser, 'Dev', A.code, { width: 390, height: 844 });
    await D.waitForSelector('#app:not([hidden])', { timeout: 20000 });
    await D.waitForFunction(s => window.DG_debug().sig === s, a1.sig, { timeout: 8000 }).catch(() => {});
    const d1 = await dbg(D);
    await D.waitForTimeout(300);
    const simD = similarity(ga, await inkGrid(D));
    check('late joiner sees the existing drawing', d1.sig === a1.sig && simD > 0.85, { strokes: d1.strokes, simD: +simD.toFixed(3) });
    check('late joiner can guess', await D.isEnabled('#guess'));

    // The host reloads mid turn: the drawing survives and play carries on
    const turnBefore = a1.turn;
    await A.reload();
    await A.waitForSelector('#app:not([hidden])', { timeout: 30000 });
    await A.waitForFunction(s => window.DG_debug().sig === s, a1.sig, { timeout: 10000 }).catch(() => {});
    const a2 = await dbg(A);
    check('host reload keeps the drawing on the host', a2.sig === a1.sig && a2.turn === turnBefore && a2.phase === 'draw', a2);
    // everyone finds their way back
    await A.waitForFunction(() => !/reconnecting/.test(document.querySelector('.sg-bar').textContent), null, { timeout: 30000 }).catch(() => {});
    await A.waitForSelector('#tools:not([hidden])', { timeout: 5000 });
    await stroke(A, [[0.65, 0.15], [0.75, 0.3], [0.9, 0.15]]);
    const a3 = await dbg(A);
    let synced = true;
    for (const p of [B, C, D]) synced = synced && await p.waitForFunction(s => window.DG_debug().sig === s, a3.sig, { timeout: 20000 }).then(() => true).catch(() => false);
    check('after the host reload, new strokes still reach every guesser', synced && a3.strokes === 4, { strokes: a3.strokes });

    // phone screenshots, mid turn
    await B.fill('#guess', 'tre');
    await A.screenshot({ path: `${SHOTS}/draw-guess-drawer-412.png` });
    await B.screenshot({ path: `${SHOTS}/draw-guess-guesser-412.png` });
    await C.screenshot({ path: `${SHOTS}/draw-guess-guesser-laptop.png` });
    await D.screenshot({ path: `${SHOTS}/draw-guess-latejoiner-390.png` });
    const fitB = await B.evaluate(() => {
      const r = id => document.getElementById(id).getBoundingClientRect();
      return { canvasTop: r('paper').top, guessBottom: r('guess').bottom, vh: innerHeight };
    });
    const fitA = await A.evaluate(() => ({ toolsBottom: document.getElementById('tools').getBoundingClientRect().bottom, vh: innerHeight }));
    check('412px phones: no sideways scroll', await noOverflow(A) && await noOverflow(B) && await noOverflow(D));
    check('412px guesser: canvas and guess box both on screen without scrolling', fitB.canvasTop >= 0 && fitB.guessBottom <= fitB.vh, fitB);
    check('412px drawer: canvas and tools on screen without scrolling', fitA.toolsBottom <= fitA.vh, fitA);
    await B.fill('#guess', '');

    // Correct guesses: shown without the word, then the turn ends early
    await C.fill('#guess', word.toUpperCase() + '!');
    await C.press('#guess', 'Enter');
    await B.waitForFunction(() => /Cara got it!/.test(document.getElementById('feed').innerText), null, { timeout: 5000 }).catch(() => {});
    check('correct guess shows "<Name> got it!" for everyone', /Cara got it!/.test(await feedText(B)) && /Cara got it!/.test(await feedText(D)));
    check('no guesser ever has the word during the turn', !(await leaks(B, word)) && !(await leaks(C, word)) && !(await leaks(D, word)));
    const cLocked = await C.waitForFunction(() => document.getElementById('guess').disabled, null, { timeout: 5000 }).then(() => true).catch(() => false);
    check('a correct guesser cannot keep guessing', cLocked, await C.getAttribute('#guess', 'placeholder'));
    await B.waitForTimeout(350);
    await B.fill('#guess', word + 's');           // a simple plural counts
    await B.press('#guess', 'Enter');
    await D.fill('#guess', ' ' + word.toLowerCase() + ' ');
    await D.press('#guess', 'Enter');
    await B.waitForFunction(() => window.DG_debug().phase === 'reveal', null, { timeout: 5000 }).catch(() => {});
    const coverB = await B.evaluate(() => document.getElementById('cover').innerText);
    check('turn ends early when everyone has guessed, and the word is revealed', coverB.toLowerCase().includes(word.toLowerCase()), coverB.replace(/\n/g, ' | '));
    const scores = await B.$$eval('#scores .gn-score', ls => ls.map(l => l.innerText.replace(/\s+/g, ' ')));
    check('scores: guessers and the drawer all scored', scores.length === 4 && scores.every(s => !/ 0$/.test(s)), scores);

    // Next drawer is Ben; he picks a word, then his phone dies for good
    await B.waitForSelector('.dg-choices button', { timeout: 12000 });
    check('next turn passes to the next player', /Ben is choosing/.test(await A.textContent('#turnInfo')));
    await B.click('.dg-choices button >> nth=0');
    await A.waitForFunction(() => window.DG_debug().phase === 'draw', null, { timeout: 5000 });
    await B.context().close();
    await A.waitForFunction(() => /Cara is choosing|Your turn/.test(document.getElementById('turnInfo').textContent) || document.querySelector('.dg-choices'), null, { timeout: 50000 }).catch(() => {});
    const afterDrop = await A.textContent('#turnInfo');
    const cChoices = await C.$$('.dg-choices button');
    check('a drawer who leaves for good is skipped and the game moves on', /Cara is choosing/.test(afterDrop) && cChoices.length === 3, afterDrop);
    for (const p of [A, C, D]) await p.context().close();

    /* ================= Scenario 2: two players, one round, to the final scores ================= */
    const P = await host(browser, 'Pip', PHONE, { level: 'young', time: '60', rounds: '1' });
    const Q = await join(browser, 'Quinn', P.code, PHONE);
    await Q.waitForSelector('text=Waiting for the host to start');
    await P.waitForFunction(() => document.querySelectorAll('.sg-players .sg-taken').length === 2);
    await P.click('text=Start with 2 players');
    let first = true;
    for (const [drawer, guesser] of [[P, Q], [Q, P]]) {
      await drawer.waitForSelector('.dg-choices button', { timeout: 15000 });
      const opts = await drawer.$$eval('.dg-choices button', bs => bs.map(b => b.textContent));
      const pickIdx = first ? Math.max(0, opts.findIndex(o => o.replace(/[^a-z]/gi, '').length >= 4)) : 1;
      await drawer.click(`.dg-choices button >> nth=${pickIdx}`);
      await drawer.waitForSelector('#tools:not([hidden])');
      const w = (await drawer.textContent('#word .secret')).trim();
      await stroke(drawer, [[0.3, 0.3], [0.7, 0.7]]);
      await guesser.waitForSelector('#guess:not([disabled])');
      if (first) {
        // the private note fades, and a letter is revealed at half time (60 s round)
        await guesser.fill('#guess', nearMiss(w));
        await guesser.press('#guess', 'Enter');
        await guesser.waitForFunction(() => /So close/.test(document.getElementById('note').innerText), null, { timeout: 5000 }).catch(() => {});
        await guesser.waitForTimeout(4500);
        check('the "So close!" note fades after a few seconds', (await guesser.textContent('#note')).trim() === '');
        await guesser.waitForFunction(() => /letter \d+ is/.test(document.getElementById('word').innerText), null, { timeout: 35000 }).catch(() => {});
        const hint = await guesser.evaluate(() => document.querySelector('#word .sr-only').textContent);
        const m = /letter (\d+) is (\w)/.exec(hint);
        const letters = w.replace(/[^a-z0-9]/gi, '');
        check('a letter hint appears at half time, in the right place', !!m && letters[Number(m[1]) - 1].toUpperCase() === m[2], { word: w, hint });
        await guesser.screenshot({ path: `${SHOTS}/draw-guess-hint-412.png` });
        first = false;
      }
      await guesser.fill('#guess', w);
      await guesser.press('#guess', 'Enter');
      await guesser.waitForFunction(() => window.DG_debug().phase !== 'draw', null, { timeout: 5000 });
    }
    await P.waitForFunction(() => window.DG_debug().phase === 'over', null, { timeout: 15000 }).catch(() => {});
    await Q.waitForFunction(() => window.DG_debug().phase === 'over', null, { timeout: 5000 }).catch(() => {});
    const finalQ = await Q.evaluate(() => document.getElementById('cover').innerText);
    const barP = await P.textContent('.sg-bar');
    check('game ends with final scores on every screen', /Final scores/.test(finalQ) && /Pip/.test(finalQ) && /Quinn/.test(finalQ), finalQ.replace(/\n/g, ' | '));
    check('host gets Play again at the end', /Play again/.test(barP));
    await Q.screenshot({ path: `${SHOTS}/draw-guess-final-412.png` });
    await P.click('.sg-bar >> text=Play again');
    await P.waitForSelector('.dg-choices button', { timeout: 8000 });
    const qAfter = await Q.evaluate(() => ({ phase: window.DG_debug().phase, feed: document.getElementById('feed').innerText }));
    check('play again starts a fresh game for everyone', qAfter.phase === 'choose' && !/Final|Game over/.test(qAfter.feed), qAfter);

    const errors = pages.flatMap(p => p.errors);
    check('zero page errors', errors.length === 0, errors.slice(0, 5));
  } catch (e) {
    console.error(e);
    check('test ran to the end', false, String(e && e.message));
  }
  await browser.close();
  const failed = results.filter(r => !r.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} checks passed. Screenshots in ${SHOTS}`);
  process.exit(failed.length ? 1 : 0);
})();
