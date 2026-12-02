// GeoGames Live: every mode with a host and two joiners, big screen, host reload, phone layout.
// Needs the local web server on 8765 and PeerJS server on 9000 (see sciencegames/test/README in sciencegames/README.md).
const { chromium, BASE, PEER, OUT, newPage } = require('../../sciencegames/test/common.cjs');
const LIVE = BASE.replace(/sciencegames\/$/, 'geogames/live/index.html');
const FAST = 0.25;
const out = [];

async function open(browser, name, vp) {
  const p = await newPage(browser, { fast: FAST, viewport: vp });
  await p.goto(`${LIVE}?${PEER}`);
  await p.fill('#sg-name', name);
  return p;
}
async function setOpt(p, id, v) { await p.selectOption('#sg-opt-' + id, v); }
async function room(browser, opts, n = 2) {
  const A = await open(browser, 'Papa');
  await A.click('text=Host a room');
  await A.waitForSelector('.sg-code');
  for (const [k, v] of Object.entries(opts)) await setOpt(A, k, v);
  const code = (await A.textContent('.sg-code')).trim();
  const joiners = [];
  for (let i = 0; i < n; i++) {
    const J = await open(browser, ['Tun', 'Stasha', 'Mama'][i], i === 0 ? { width: 412, height: 915 } : undefined);
    await J.fill('#sg-code', code);
    await J.click('.sg-join .sg-btn');
    await J.waitForSelector('text=Waiting for the host to start');
    joiners.push(J);
  }
  await A.waitForFunction(k => document.querySelectorAll('.sg-players .sg-taken').length === k, n + 1);
  await A.click('.sg-card .sg-btn >> text=Start');
  return [A, ...joiners];
}
// One step of play for a page: buzz if it can, then answer if its stage is live.
async function step(p, how = 'random') {
  return p.evaluate(how => {
    const st = document.querySelector('.q-stage');
    if (!st) return '';
    const buzz = document.querySelector('.lv-buzz:not(:disabled)');
    if (buzz && Math.random() < 0.5) { buzz.click(); return 'buzz'; }
    if (st.inert) return '';
    const canvas = st.querySelector('canvas');
    if (canvas && !st.querySelector('.opt')) {
      const r = canvas.getBoundingClientRect();
      const ev = (t, x, y) => canvas.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1, isPrimary: true, button: 0 }));
      const x = r.left + r.width * (0.3 + Math.random() * 0.4), y = r.top + r.height * (0.3 + Math.random() * 0.4);
      ev('pointerdown', x, y); ev('pointerup', x, y); canvas.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x, clientY: y }));
      const drop = [...st.querySelectorAll('button')].find(b => /drop|confirm|lock|submit/i.test(b.textContent) && !b.disabled);
      if (drop) drop.click();
      return 'pin';
    }
    const opts = [...st.querySelectorAll('.opt:not(:disabled), button:not(:disabled)')].filter(b => b.offsetParent);
    if (!opts.length) return '';
    opts[Math.floor(Math.random() * opts.length)].click();
    return 'answer';
  }, how);
}
const phase = p => p.evaluate(() => (document.querySelector('.lv-final') ? 'final' : document.querySelector('.lv-intro') ? 'intro' : document.querySelector('.lv-reveal') ? 'reveal' : document.querySelector('.q-stage') ? 'question' : 'none'));
const board = p => p.evaluate(() => [...document.querySelectorAll('.lv-final .lv-board .lv-row')].map(r => r.textContent).join(' | '));

async function playToEnd(pages, ms = 120000) {
  const until = Date.now() + ms;
  const acts = {};
  while (Date.now() < until) {
    const ph = await Promise.all(pages.map(phase));
    if (ph.every(x => x === 'final')) return acts;
    for (const p of pages) { const r = await step(p); if (r) acts[r] = (acts[r] || 0) + 1; }
    await pages[0].waitForTimeout(150);
  }
  throw new Error('game did not finish; phases ' + (await Promise.all(pages.map(phase))).join(','));
}

(async () => {
  const browser = await chromium.launch();
  const ONLY = process.argv[2];
  const cases = [
    ['everyone-flags', { game: 'flags', mode: 'everyone', rounds: '5' }],
    ['fastest-capitals', { game: 'capitals', mode: 'fastest', rounds: '5' }],
    ['buzzer-outline', { game: 'outline', mode: 'buzzer', rounds: '5' }],
    ['turns-odd', { game: 'odd-one-out', mode: 'turns', rounds: '5' }],
    ['everyone-globe', { game: 'globe-drop', mode: 'everyone', rounds: '5' }],
    ['grand-tour-buzzer', { game: 'grand-tour', mode: 'buzzer', rounds: '10' }],
  ];
  for (const [name, opts] of cases) {
    if (ONLY && ONLY !== name) continue;
    const pages = await room(browser, opts);
    const acts = await playToEnd(pages);
    const boards = await Promise.all(pages.map(board));
    if (name === 'buzzer-outline') await pages[1].screenshot({ path: `${OUT}/live-final-phone.png` });
    out.push({ test: name, acts, sameBoardEverywhere: boards.every(b => b === boards[0]) && !!boards[0], board: boards[0], errors: pages.flatMap(p => p.errors) });
    for (const p of pages) await p.context().close();
    console.error(name, 'done');
  }

  if (!ONLY || ONLY === 'big-screen') {
    const pages = await room(browser, { game: 'flags', mode: 'everyone', rounds: '5', screen: 'big' });
    const [A, B] = pages;
    await A.waitForFunction(() => document.querySelector('.q-stage .opt'), null, { timeout: 30000 });
    const host = await A.evaluate(() => ({ inert: document.querySelector('.q-stage').inert, big: document.body.classList.contains('lv-big'), boardRows: document.querySelectorAll('.lv-aside .lv-row').length }));
    await B.waitForTimeout(300);
    await B.screenshot({ path: `${OUT}/live-question-phone.png` });
    await A.screenshot({ path: `${OUT}/live-bigscreen.png` });
    const acts = await playToEnd(pages);
    out.push({ test: 'big-screen', host, acts, errors: pages.flatMap(p => p.errors) });
    for (const p of pages) await p.context().close();
    console.error('big-screen done');
  }

  if (!ONLY || ONLY === 'host-reload') {
    const pages = await room(browser, { game: 'flags', mode: 'everyone', rounds: '5' });
    const [A, B, C] = pages;
    await A.waitForFunction(() => /Question 2/.test(document.querySelector('.hud-progress')?.textContent || ''), null, { timeout: 60000 }).catch(() => {});
    for (const p of [B, C]) await step(p);
    await A.reload();
    await A.waitForSelector('.lv-hud', { timeout: 30000 });
    await A.waitForFunction(() => /3 online/.test(document.querySelector('.sg-bar')?.textContent || ''), null, { timeout: 45000 });
    const acts = await playToEnd(pages);
    const boards = await Promise.all(pages.map(board));
    out.push({ test: 'host-reload', acts, sameBoardEverywhere: boards.every(b => b === boards[0]) && !!boards[0], board: boards[0], errors: pages.flatMap(p => p.errors) });
    for (const p of pages) await p.context().close();
  }

  console.log(JSON.stringify(out, null, 1));
  await browser.close();
  const bad = out.filter(r => r.errors.length || r.sameBoardEverywhere === false);
  if (bad.length) { console.error('FAILED:', bad.map(r => r.test).join(', ')); process.exit(1); }
  console.error('all GeoGames Live checks passed');
})().catch(e => { console.error(e); console.log(JSON.stringify(out, null, 1)); process.exit(1); });
