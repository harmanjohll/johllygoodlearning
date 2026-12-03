// Forehead Frenzy browser tests. Needs the repo served on 127.0.0.1:8765. Run: node gamenight/test/forehead.cjs
// Playwright cannot tilt a phone, so tilt is tested with synthetic deviceorientation events.
const path = require('path');
process.env.SG_OUT = process.env.SG_OUT || '/tmp/claude-0/-home-user/1b5fb021-e680-5860-8c7e-2def2a6f330e/scratchpad/gamenight2';
const { chromium, OUT, newPage } = require(path.resolve(__dirname, '../../sciencegames/test/common.cjs'));

const BASE = (process.env.GN_BASE || 'http://127.0.0.1:8765/gamenight/') + 'forehead/index.html';
const LAND = { width: 915, height: 412 };
const PORT = { width: 412, height: 915 };
const fails = [];
const check = (cond, msg) => { if (!cond) { fails.push(msg); console.error('  FAIL ' + msg); } else console.error('  ok   ' + msg); };
const log = (...a) => console.error(...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const phase = p => p.evaluate(() => document.getElementById('app').dataset.phase);
const waitPhase = (p, ph, timeout = 20000) => p.waitForFunction(ph => [].concat(ph).includes(document.getElementById('app').dataset.phase), ph, { timeout });
const tilt = (p, beta, gamma) => p.evaluate(([beta, gamma]) => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta, gamma })), [beta, gamma]);
const NEUTRAL = [2, 88], DOWN = [168, 25], UP = [12, 25];
const word = p => p.evaluate(() => { const w = document.getElementById('word'); return w ? w.textContent : null; });
const tally = p => p.evaluate(() => window.__ff.turn.log.map(x => x.r));
// wait for the flash to end and the next word to show
const nextReady = p => p.waitForFunction(() => window.__ff.turn.phase !== 'play' || (!window.__ff.turn.locked && document.getElementById('word')), null, { timeout: 5000 });
const layout = p => p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth }));

async function setup(p, o) {
  await p.check(`input[name=mode][value=${o.mode || 'players'}]`, { force: true });
  const inputs = await p.$$('#names input');
  for (let i = 0; i < (o.names || []).length; i++) await inputs[i].fill(o.names[i]);
  await p.check(`input[name=level][value=${o.level || 'family'}]`, { force: true });
  await p.selectOption('#category', o.category || 'mix');
  await p.check(`input[name=secs][value=\"${o.secs || 30}\"]`, { force: true });
  if (o.taboo != null) await p.setChecked('#optTaboo', o.taboo);
  if (o.tilt != null) await p.setChecked('#optTilt', o.tilt);
  await p.click('#toReady');
  await waitPhase(p, 'ready');
}

(async () => {
  const browser = await chromium.launch();
  const pages = [];
  const t0 = Date.now();

  /* ===== 1. Two players on one phone, landscape. Tilt, hysteresis, taboo, keys, taps, timer end ===== */
  {
    log('1. Two players, tilt then fallback to taps');
    const p = await newPage(browser, { fast: 0.2, viewport: LAND });
    pages.push(p);
    const requests = [];
    p.on('request', r => requests.push(r.url()));
    await p.goto(BASE + '?speed=2.5');
    await p.screenshot({ path: path.join(OUT, 'forehead-setup-landscape.png') });
    await setup(p, { names: ['Alexey', 'Mum'], category: 'sports', secs: 30, taboo: true });
    check((await p.textContent('#readyName')).trim() === 'Alexey', 'Alexey is up first');
    await p.click('#startBtn');
    await waitPhase(p, 'countdown');
    await tilt(p, ...NEUTRAL);   // phone on the forehead during the countdown
    await p.screenshot({ path: path.join(OUT, 'forehead-countdown.png') });
    await waitPhase(p, 'play');
    await p.waitForTimeout(100);
    const seen = [];
    let w = await word(p); seen.push(w);
    const look = await p.evaluate(() => {
      const el = document.getElementById('word'), r = el.getBoundingClientRect();
      return { size: parseFloat(getComputedStyle(el).fontSize), w: r.width, right: r.right, vw: innerWidth, nogo: [...document.querySelectorAll('.ff-nogo .w')].map(x => x.textContent), buzz: !document.getElementById('buzzBtn').hidden };
    });
    log('   word', JSON.stringify(w), 'font', look.size, 'px, no-go', look.nogo.join(', '));
    check(look.size >= 70, `word is huge (${Math.round(look.size)} px)`);
    check(look.right <= look.vw, 'word fits on screen');
    check(look.nogo.length === 3, 'taboo twist shows 3 no-go words');
    check(look.buzz, 'Buzz button shows with the taboo twist');
    await p.screenshot({ path: path.join(OUT, 'forehead-word-taboo.png') });

    // tilt down: got it, once only while the phone stays down
    await tilt(p, ...DOWN);
    await p.waitForTimeout(20);
    await p.screenshot({ path: path.join(OUT, 'forehead-flash-got.png') });
    await tilt(p, 170, 20); await tilt(p, 175, 10);
    await nextReady(p);
    await tilt(p, ...DOWN); await tilt(p, 160, 30);
    await p.waitForTimeout(150);
    check(JSON.stringify(await tally(p)) === '["got"]', 'tilt down counts Got it once (hysteresis holds while still down)');
    // back to the forehead, then up: pass
    await tilt(p, ...NEUTRAL);
    seen.push(await word(p));
    await tilt(p, ...UP); await tilt(p, 8, 20);
    await nextReady(p);
    check(JSON.stringify(await tally(p)) === '["got","pass"]', 'back to forehead then tilt up counts Pass');
    await tilt(p, ...NEUTRAL);
    // other landscape way round (gamma negative)
    seen.push(await word(p));
    await tilt(p, -170, -25);
    await nextReady(p);
    await tilt(p, -2, -88);
    check((await tally(p)).length === 3 && (await tally(p))[2] === 'got', 'tilt down works with the phone turned the other way');
    // buzz
    seen.push(await word(p));
    await p.click('#buzzBtn');
    await nextReady(p);
    // keyboard
    seen.push(await word(p));
    await p.keyboard.press('ArrowDown'); await nextReady(p);
    seen.push(await word(p));
    await p.keyboard.press('ArrowUp'); await nextReady(p);
    seen.push(await word(p));
    await p.keyboard.press(' '); await nextReady(p);
    // taps
    seen.push(await word(p));
    await p.mouse.click(LAND.width * 0.8, LAND.height * 0.6); await nextReady(p);
    seen.push(await word(p));
    await p.mouse.click(LAND.width * 0.2, LAND.height * 0.6); await nextReady(p);
    const log1 = await tally(p);
    check(JSON.stringify(log1) === '["got","pass","got","buzz","got","pass","got","got","pass"]', 'buzz, keys and taps all count: ' + log1.join(','));
    check(new Set(seen).size === seen.length, `no repeated words (${seen.length} seen)`);
    // the clock runs out by itself
    const tickLow = await p.waitForFunction(() => document.getElementById('clock').classList.contains('is-low'), null, { timeout: 15000 }).then(() => true, () => false);
    check(tickLow, 'last 10 seconds turn the clock red');
    await waitPhase(p, 'results', 15000);
    const res = await p.evaluate(() => ({ score: document.getElementById('resScore').textContent, items: [...document.querySelectorAll('#resList li')].map(li => li.className + ':' + li.textContent), scores: [...document.querySelectorAll('#resScores .gn-score')].map(li => li.textContent) }));
    log('   results', res.score, res.items.length, 'words');
    check(res.score === '4 points', 'score is got minus buzzes (5 got, 1 buzz): ' + res.score);
    check(res.items.length === log1.length && res.items.filter(x => x.startsWith('is-got')).length === 5 && res.items.some(x => /Pass/.test(x)), 'results list each word with ticks and passes');
    await p.screenshot({ path: path.join(OUT, 'forehead-results-landscape.png') });
    check((await p.textContent('#nextBtn')).includes('Mum'), 'Next player button names Mum');

    // Mum: no orientation events at all, so it falls back to taps
    await p.click('#nextBtn');
    await waitPhase(p, 'ready');
    check((await p.textContent('#readyName')).trim() === 'Mum', 'Mum is up next');
    await p.evaluate(() => { window.__ff.tilt.sensor = false; });   // as on a laptop with no sensor
    await p.click('#startBtn');
    await waitPhase(p, 'play');
    await p.waitForFunction(() => !document.getElementById('fallbackNote').hidden, null, { timeout: 5000 }).catch(() => {});
    const fb = await p.evaluate(() => ({ note: document.getElementById('fallbackNote').hidden ? '' : document.getElementById('fallbackNote').textContent, active: window.__ff.tilt.active }));
    check(/No tilt sensor/.test(fb.note) && !fb.active, 'no orientation events in 2 s: falls back to taps and says so (' + fb.note + ')');
    await p.screenshot({ path: path.join(OUT, 'forehead-fallback.png') });
    for (let i = 0; i < 3; i++) { seen.push(await word(p)); await p.click('#zoneGot'); await nextReady(p); }
    check(new Set(seen).size === seen.length, `still no repeated words across turns (${seen.length} seen)`);
    await p.click('#endBtn');
    await waitPhase(p, 'results');
    const scores = await p.evaluate(() => window.__ff.game.players.map(x => x.name + '=' + x.score));
    check(JSON.stringify(scores) === '["Alexey=4","Mum=3"]', 'scores kept across two players: ' + scores.join(', '));

    // reload keeps the scoreboard on this device
    await p.reload();
    await p.waitForSelector('#resume:not([hidden])');
    check((await p.textContent('#resumeScores')).includes('Alexey') && (await p.textContent('#resumeScores')).includes('4'), 'reload keeps the scores');
    await p.click('#resumeBtn');
    await waitPhase(p, 'ready');
    check((await p.textContent('#readyName')).trim() === 'Alexey', 'after reload it is Alexey again');
    await p.click('#finishBtn');
    await waitPhase(p, 'final');
    check((await p.textContent('#finalTitle')).includes('Alexey wins'), 'final standings name the winner');

    const external = requests.filter(u => !u.startsWith('http://127.0.0.1') && !/fonts\.(googleapis|gstatic)\.com/.test(u));
    check(external.length === 0, 'no network needed beyond the local files and fonts' + (external.length ? ': ' + external.join(' ') : ''));
    check(!(await layout(p)).overflowX, 'no horizontal overflow in landscape');
  }

  /* ===== 2. Young level: emoji, category used up before repeats; tilt off ===== */
  {
    log('2. Young, Singapore, tilt off, run through the whole pile');
    const p = await newPage(browser, { fast: 0.2, viewport: LAND });
    pages.push(p);
    await p.goto(BASE);
    await setup(p, { level: 'young', category: 'singapore', secs: 90, tilt: false, taboo: false });
    await p.click('#startBtn');
    await waitPhase(p, 'play');
    const emo = await p.evaluate(() => { const e = document.querySelector('.ff-emoji'); return e ? { t: e.textContent, size: parseFloat(getComputedStyle(e).fontSize) } : null; });
    check(emo && emo.size >= 60, 'young words show a big emoji (' + (emo && emo.t) + ')');
    check((await p.textContent('#fallbackNote')).includes('Tap mode'), 'tilt off says tap mode');
    await p.screenshot({ path: path.join(OUT, 'forehead-young.png') });
    await tilt(p, ...NEUTRAL); await tilt(p, ...DOWN);
    await p.waitForTimeout(100);
    check((await tally(p)).length === 0, 'with Use tilt off, tilting does nothing');
    const pile = await p.evaluate(() => window.__ff.poolFor('singapore', 'young').length);
    const seen = [];
    for (let i = 0; i < pile; i++) { seen.push(await word(p)); await p.keyboard.press('ArrowRight'); await nextReady(p); }
    check(new Set(seen).size === pile, `all ${pile} Singapore words before any repeat`);
    seen.push(await word(p));
    check(seen.length === pile + 1 && !!seen[pile], 'then the pile reshuffles and carries on');
    await p.keyboard.press('Escape');
    await waitPhase(p, 'results');
    check((await p.textContent('#resDetail')).includes('shuffling'), 'results say the pile was reshuffled');
    check((await p.textContent('#nextBtn')).includes('Next: Player 2'), 'default names work without typing any');
  }

  /* ===== 3. Portrait: setup fits, turn hint shows and the countdown waits ===== */
  {
    log('3. Portrait phone');
    const p = await newPage(browser, { fast: 0.2, viewport: PORT });
    pages.push(p);
    await p.goto(BASE);
    check(!(await layout(p)).overflowX, 'setup has no horizontal overflow at 412 wide');
    await p.screenshot({ path: path.join(OUT, 'forehead-setup-portrait.png'), fullPage: true });
    await setup(p, { names: ['Team A'], mode: 'teams', category: 'mix', level: 'teen', taboo: true });
    await p.screenshot({ path: path.join(OUT, 'forehead-ready-portrait.png') });
    await p.click('#startBtn');
    await p.waitForTimeout(600);
    const st = await p.evaluate(() => ({ rotate: getComputedStyle(document.getElementById('rotate')).display, phase: document.getElementById('app').dataset.phase }));
    check(st.rotate === 'flex' && st.phase === 'countdown', 'portrait shows "Turn your phone sideways" and holds the countdown');
    await p.screenshot({ path: path.join(OUT, 'forehead-portrait-hint.png') });
    await p.setViewportSize(LAND);
    await waitPhase(p, 'play');
    check(await p.evaluate(() => getComputedStyle(document.getElementById('rotate')).display === 'none'), 'turning sideways hides the hint and the turn starts');
    const team = await p.evaluate(() => window.__ff.game.players.map(x => x.name).join(','));
    check(team === 'Team A,Team Moon', 'two team names: ' + team);
    await p.screenshot({ path: path.join(OUT, 'forehead-word-teen.png') });
  }

  for (const [i, p] of pages.entries()) check(p.errors.length === 0, `page ${i + 1} has no errors ${p.errors.join(' | ')}`);
  await browser.close();
  log(`\n${fails.length ? 'FAILED ' + fails.length : 'ALL PASSED'} in ${((Date.now() - t0) / 1000).toFixed(1)} s. Screenshots in ${OUT}`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
