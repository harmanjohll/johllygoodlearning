// Walk an investigation screen by screen with real clicks where it matters (rig controls, plotting).
// usage: node walkinv.cjs <topic> <invId> [width] [shots=1|0] [wrongEvery=3] [--dark]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const DARK = process.argv.includes('--dark');
const [topic, inv, widthArg, shotsArg, wrongArg] = args;
const W = +(widthArg || 390), SHOTS = shotsArg !== '0', WRONG = +(wrongArg || 3);
const out = path.join(__dirname, 'shots', 'inv');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 800 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  // a follow up compares with the readings of the investigation it follows: take those first, on that investigation's own rig
  await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
  await p.evaluate(([t, i]) => { const f = Studio.inq.findInv(t, i); if (!f.base) return; const run = f.base.screens.find((s) => s.type === 'run'); const box = document.createElement('div'); const rig = Studio.rigs[run.rig.type](box, run.rig, { lab: {}, changed() {}, free: false }); const data = (run.auto || []).map((x) => rig.at(x)); if (rig.destroy) rig.destroy(); localStorage.setItem('jgl.sec', JSON.stringify({ inquiry: { [`${t}/${f.base.id}`]: { done: new Date().toISOString(), data } } })); }, [topic, inv]);
  await p.goto('about:blank');
  await p.goto(`http://localhost:8780/secondary/index.html#/i/${topic}/${inv}`);
  await p.waitForSelector('.ls-screen', { timeout: 8000 });
  const n = await p.evaluate(([t, i]) => Studio.inq.findInv(t, i).inv.screens.length, [topic, inv]);
  const issues = [], log = [];
  const tag = DARK ? '-dark' : '';
  const scan = async (label) => {
    const r = await p.evaluate(() => {
      const txt = document.body.innerText;
      const dash = [...txt.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0].replace(/\n/g, ' ')).slice(0, 4);
      const over = document.documentElement.scrollWidth > window.innerWidth + 1;
      const wide = []; if (over) document.querySelectorAll('body *').forEach((e) => { const r2 = e.getBoundingClientRect(); if (r2.right > window.innerWidth + 1 && r2.width > 0) wide.push(e.className || e.tagName); });
      return { dash, over, wide: wide.slice(0, 5) };
    });
    if (r.dash.length) issues.push(`${label}: dash in text: ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${label}: horizontal overflow: ${r.wide.join(' | ')}`);
  };
  const cur = () => p.evaluate(([t, i]) => { const k = +document.querySelector('.ls-count').textContent.split('/')[0] - 1; const sc = Studio.inq.findInv(t, i).inv.screens[k]; return { k, type: sc.type || 'say', inside: sc.rig && sc.rig.inside, answer: typeof sc.answer === 'function' ? sc.answer(Studio._now.lab) : sc.answer, answers: sc.answers, options: sc.options && sc.options.length, rig: sc.rig && sc.rig.type, auto: sc.auto, need: sc.need, guess: !!sc.guess }; }, [topic, inv]);
  const click = (sel) => p.click(sel);
  const main = () => p.$('.ls-acts .btn.main');

  const STEPOF = { rodrig: (x) => x + 30 }; // rigs whose stepper shows something other than x: the rod's water temperature, not its rise
  async function setStep(k, x) { // walk the k-th stepper on the rig to x, using its displayed value
    for (let guard = 0; guard < 80; guard++) {
      const v = await p.evaluate((k) => { const el = document.querySelectorAll('.rg-ctl .val')[k]; if (!el) return NaN; const t = el.textContent.replace(/\s/g, ''); if (t.startsWith('×')) return [40, 100, 400].indexOf(+t.slice(1)); const h = t.includes('½'), n = parseFloat(t.replace('½', '').replace(/^[^\d.]+/, '')); return (isNaN(n) ? 0 : n) + (h ? 0.5 : 0); }, k);
      if (Math.abs(v - x) < 1e-6) return;
      const ctl = (await p.$$('.rg-ctl'))[k];
      const bigs = await ctl.$$('.nw-step');
      let used = false;
      for (const bb of bigs) { const d = +(await bb.getAttribute('data-d')), by = Math.abs(+(await bb.getAttribute('data-by')) || d); if (Math.abs(d) > 1 && Math.sign(d) === Math.sign(x - v) && Math.abs(x - v) >= by - 1e-6 && !(await bb.isDisabled())) { await bb.click(); used = true; break; } }
      if (!used) await (await ctl.$(`.nw-step[data-d="${v < x ? 1 : -1}"]`)).click();
    }
  }
  async function doRun(info, wrong) {
    // real clicks: step the rig through values, run it if it needs running, record
    const rec = '.iq-rec [data-rec]';
    if (info.rig === 'tasterig') { // set the syrup, add water until the taste matches, record; when wrong, try a jug that is too sweet first, then bunch the readings at the start
      const k = info.auto[0][1] / info.auto[0][0];
      const items = wrong ? [1, 2, 3, 4, 5].slice(0, info.need).map((v) => [v, v * k]) : info.auto;
      let tried = false;
      for (const [v, wv] of items) {
        await setStep(0, v);
        if (wrong && !tried) { tried = true; await setStep(1, wv - 1); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('too sweet: ' + st); if (!/bad/.test(st)) issues.push('tasterig: a jug that does not match was recorded'); }
        await setStep(1, wv); await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'coolrig' || info.rig === 'foldrig' || info.rig === 'warmrig' || info.rig === 'salerig' || info.rig === 'rustrig' || info.rig === 'woodrig' || info.rig === 'litterrig' || info.rig === 'duckrig' || info.rig === 'coilrig' || info.rig === 'eggrig' || info.rig === 'tuberig' || info.rig === 'jellyrig' || info.rig === 'raisinrig' || info.rig === 'combirig' || info.rig === 'poprig' || info.rig === 'rainrig' || info.rig === 'askrig') { // record, then wait a minute, from wherever the clock stands; when wrong, stop after `need` readings, short of the end
      if (info.rig === 'askrig' && await p.$eval(rec, (e) => e.disabled)) await p.click('.rg-ctl [data-go]'); // nobody has been asked yet
      for (let n = 0; n < 12; n++) {
        await p.waitForFunction(() => { const b = document.querySelector('.iq-rec [data-rec]'); return b && !b.disabled; }, null, { timeout: 8000 });
        await p.click(rec); await p.waitForTimeout(30);
        if (wrong && n + 1 >= info.need) break;
        const more = !wrong && n >= 3 && await p.$('.rg-ctl [data-more]:not([disabled])'); // askrig: four small groups, then twenty at a time
        if (more) { await more.click(); continue; }
        if (await p.$eval('.rg-ctl [data-go]', (e) => e.disabled)) break;
        await p.click('.rg-ctl [data-go]');
      }
      return;
    }
    if (info.rig === 'paxrig') { // set the lit candle, line up the unlit one, record; when wrong, try one with parallax first
      let tried = false;
      for (const u of wrong ? [4, 6, 8, 10, 12, 14].slice(0, info.need) : info.auto) {
        await setStep(0, u);
        if (wrong && !tried) { tried = true; await setStep(1, u + 3); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('parallax: ' + st); if (!/bad/.test(st)) issues.push('paxrig: a reading with parallax was recorded'); }
        await setStep(1, u); await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'measrig') { // pick each cell, read its length, record; when wrong, misread one, and skip cell 6
      let tried = false;
      for (const c of wrong ? [1, 2, 3, 4, 5, 7, 8, 9] : info.auto) {
        await setStep(0, c);
        const t = await p.evaluate((c) => Studio.msTrue(c), c);
        if (wrong && !tried) { tried = true; await setStep(1, +(t + 0.03).toFixed(2)); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('misread: ' + st); if (!/bad/.test(st)) issues.push('measrig: a misread was recorded'); }
        await setStep(1, t); await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'scoperig') { // choose the slide and magnification, count, record; when wrong, leave out a magnification and try a miscount
      const items = wrong ? [['onion', 40], ['onion', 100], ['leaf', 100], ['leaf', 400]] : info.auto;
      let tried = false;
      for (const [id, m] of items) {
        await p.click(`.rg .seg [data-spec="${id}"]`);
        await setStep(0, [40, 100, 400].indexOf(m));
        const t = await p.evaluate(([id, m]) => Math.round(Studio.scTrue(id, m) * 2) / 2, [id, m]);
        if (wrong && !tried) { tried = true; await setStep(1, t + 3); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('miscount: ' + st); if (!/bad/.test(st)) issues.push('scoperig: a miscount was recorded'); }
        await setStep(1, t);
        await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'solrig') { // set the temperature, add solute 50 g at a time until some stays undissolved, record; when wrong, five readings only 10 °C apart
      for (const x of wrong ? [0, 10, 20, 30, 40].slice(0, info.need) : info.auto) {
        await setStep(0, x);
        for (let g = 0; g < 6 && (await p.$eval(rec, (e) => e.disabled)); g++) await p.click('.rg-ctl [data-g="50"]');
        await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'eyerig') { // judge ten pictures at each difference, missing more of them the closer the two parts are; when wrong, only the easy ones
      for (const x of wrong ? [3, 5, 8, 2, 8].slice(0, info.need - 1) : info.auto) {
        await setStep(0, x); await p.click('.rg-ctl [data-go]');
        for (let q = 0; q < 10; q++) {
          const big = await p.evaluate(() => Studio.estimate.shown());
          const miss = await p.evaluate(([x, q]) => Studio._now.sc.rig.form === 'bar' ? x === 1 && q === 4 : q < ({ 1: 4, 2: 3, 3: 2, 5: 1 }[x] || 0), [x, q]);
          await p.click(`.es-two [data-pick="${miss ? (big === 'A' ? 'B' : 'A') : big}"]`);
        }
        await p.click(rec); await p.waitForTimeout(30);
      }
      return;
    }
    if (info.rig === 'pegrig') { // stretch the band peg by peg and close it; when wrong, first a shape with the wrong number inside, then shapes that touch about as many pegs as each other
      const make = async (I, x) => { const pts = await p.evaluate(([I, x]) => Studio.mensrigs.EX[I][x], [I, x]); for (const q of pts.concat([pts[0]])) await p.click(`.iq-rig [data-x="${q[0]}"][data-y="${q[1]}"] .mr-hit`); };
      if (wrong) { await make(info.inside ? 0 : 2, 8); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('wrong number inside: ' + st); if (!/bad/.test(st)) issues.push('pegrig: a shape with the wrong number of pegs inside was recorded'); }
      for (const x of wrong ? [4, 5, 6, 7, 8, 8].slice(0, info.need + 1) : info.auto) { await make(info.inside, x); await p.click(rec); await p.waitForTimeout(30); }
      return;
    }
    const pairs = Array.isArray(info.auto[0]);
    if (wrong && info.rig === 'bowrig') { // the lighthouse never moves: six first angles, all from 2 km
      for (const a of [30, 35, 40, 45, 50, 20].slice(0, info.need)) { await setStep(0, a); await p.click('.rg-ctl [data-go]'); await p.waitForFunction(() => !document.querySelector('.iq-rec [data-rec]').disabled, null, { timeout: 8000 }); await p.click(rec); await p.waitForTimeout(30); }
      return;
    }
    if (wrong && ['wheelrig', 'crowdrig', 'growthrig'].includes(info.rig)) { // a reading that does not match (a wheel short of the flag, too few men, no newcomers) is refused; then one too few
      await setStep(0, info.auto[1][0]); await p.click(rec); const st = await p.$eval('.iq-status', (e) => e.className + ' ' + e.textContent); log.push('no match: ' + st); if (!/bad/.test(st)) issues.push(`${info.rig}: a reading that does not match was recorded`);
      for (const pr of info.auto.slice(0, info.need - 1)) { await setStep(0, pr[0]); await setStep(1, pr[1]); await p.click(rec); await p.waitForTimeout(30); }
      return;
    }
    if (wrong && pairs) { // only pairs that share a prime: not every kind
      for (const pr of [[12, 18], [12, 20], [12, 22], [12, 24], [14, 18], [16, 18]].slice(0, info.need)) { await setStep(0, pr[0]); await setStep(1, pr[1]); await p.click(rec); await p.waitForTimeout(30); }
      return;
    }
    if (wrong) { // record the same small region only: press record, step once, record ... (too narrow a spread); where the run needs every value, one short
      const nw = info.auto && info.need >= info.auto.length ? info.need - 1 : info.need;
      for (let z = 0; z < nw; z++) {
        const go = await p.$('.rg-ctl [data-go]'); if (go) { await go.click(); await p.waitForTimeout(60); }
        const rb = await p.$(rec); if (rb) await rb.click({ timeout: 5000 }).catch(() => {});
        const plus = await p.$('.rg-ctl .nw-step[data-d="1"]'); if (plus && !(await plus.isDisabled())) await plus.click();
        await p.waitForTimeout(40);
      }
      return;
    }
    for (const x of info.auto) {
      if (pairs) { await setStep(0, x[0]); await setStep(1, x[1]); }
      else await setStep(0, STEPOF[info.rig] ? STEPOF[info.rig](x) : x);
      const go = await p.$('.rg-ctl [data-go]');
      if (go) { const t = await go.textContent(); if (/refill|fresh/i.test(t)) { await go.click(); } await p.click('.rg-ctl [data-go]'); }
      await p.waitForFunction(() => { const b = document.querySelector('.iq-rec [data-rec]'); return b && !b.disabled; }, null, { timeout: 8000 });
      await p.click(rec); await p.waitForTimeout(30);
    }
  }
  async function doPlot(wrong) {
    // tap the graph paper at each point's position; first try a deliberately wrong place if asked
    const pts = await p.evaluate(([t, i]) => { const inv = Studio.inq.findInv(t, i).inv; return { V: inv.vars, d: Studio.inq.sorted(Studio._now.lab, Studio._now.sc.set) }; }, [topic, inv]);
    const { V, d } = pts;
    const GW = 340, GH = 262, GL = 48, GR = 16, GT = 30, GB = 42;
    const X = (v) => GL + (v - V.x.min) / (V.x.max - V.x.min) * (GW - GL - GR);
    const Y = (v) => GH - GB - (v - V.y.min) / (V.y.max - V.y.min) * (GH - GT - GB);
    const tap = async (vx, vy) => { const box = await (await p.$('.iq-plot .stage svg')).boundingBox(); await p.mouse.click(box.x + X(vx) / GW * box.width, box.y + Y(vy) / GH * box.height); await p.waitForTimeout(30); };
    if (wrong && d.length) { await tap(d[0].x, Math.min(V.y.max, d[0].y + 3 * V.y.minor)); const note = await p.$eval('.iq-plot .iq-status', (e) => e.className + ' ' + e.textContent); log.push('wrong plot note: ' + note); if (!/bad/.test(note)) issues.push('plot: a wrong tap was accepted'); }
    for (const pt of d) await tap(pt.x, pt.y);
  }
  async function doFit() {
    // drag each end of the ruler, with the mouse, to the least squares line
    const d = await p.evaluate(([t, i]) => { const inv = Studio.inq.findInv(t, i).inv; const pts = Studio.inq.sorted(Studio._now.lab, Studio._now.sc.set); const xs = pts.map((q) => q.x); return { V: inv.vars, b: Studio.inq.lsq(pts), xa: Math.min(...xs), xb: Math.max(...xs) }; }, [topic, inv]);
    const GH = 262, GT = 30, GB = 42;
    const Y = (v) => GH - GB - (v - d.V.y.min) / (d.V.y.max - d.V.y.min) * (GH - GT - GB);
    for (const [k, x] of [['a', d.xa], ['b', d.xb]]) {
      const bb = await (await p.$(`.iq-fit [data-h="${k}"] .dot`)).boundingBox();
      const box = await (await p.$('.iq-fit .stage svg')).boundingBox();
      const ty = box.y + Y(d.b.m * x + d.b.c) / GH * box.height;
      await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down();
      await p.mouse.move(bb.x + bb.width / 2, ty, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(40);
    }
    log.push('fit note: ' + await p.$eval('.iq-fit .iq-status', (e) => e.textContent));
  }
  for (let i = 0; i < n; i++) {
    await p.waitForFunction((k) => document.querySelector('.ls-count') && document.querySelector('.ls-count').textContent.startsWith(String(k + 1) + ' '), i, { timeout: 8000 });
    await p.waitForTimeout(100);
    await scan(`screen ${i + 1}`);
    if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${inv}${tag}-${String(i + 1).padStart(2, '0')}a.png`), fullPage: true });
    let label = await (await main()).textContent();
    if (label === 'Continue' || label === 'Finish') { await (await main()).click(); continue; }
    const info = await cur();
    const tryWrong = WRONG && i % WRONG === 1 && ['choice', 'number', 'aim', 'sort', 'fill', 'trend', 'verdict', 'run', 'multi', 'pick', 'fitline', 'widget'].includes(info.type) && info.rig !== 'rainrig' && !info.guess; // a guess is never wrong; rainrig: the weather sets the values, so its first few readings are always a fair spread
    const solve = async (wrong) => {
      const c = '.ls-ctl';
      if (info.type === 'choice' || info.type === 'trend' || info.type === 'predict') { const k = info.type === 'predict' ? (wrong ? 0 : 1) : wrong ? (info.answer + 1) % info.options : info.answer; await p.click(`${c} .q-opt[data-i="${k}"]`); return; }
      if (info.type === 'verdict') { const want = await p.evaluate(() => { const l = Studio._now.lab; const sc = Studio._now.sc; return l.predict != null && ((typeof sc.truth === 'function' ? sc.truth(l) : sc.truth) || []).includes(l.predict) ? 0 : 1; }); await p.click(`${c} .q-opt[data-i="${wrong ? 1 - want : want}"]`); return; }
      if (info.type === 'number' || info.type === 'aim') { await p.fill(`${c} input`, String(wrong ? info.answer + Math.max(7, Math.round(Math.abs(info.answer) * 0.1)) : info.answer)); return; } // wrong: off by 7, or by a tenth for big answers
      if (info.type === 'sort') { await p.evaluate(([wrong]) => { const sc = Studio._now.sc; document.querySelectorAll('.ls-ctl .q-sortrow').forEach((r, ri) => { const it = sc.items[+r.dataset.i]; const k = wrong && ri === 0 ? (it[1] + 1) % sc.bins.length : it[1]; r.querySelector(`[data-b="${k}"]`).click(); }); }, [wrong]); return; }
      if (info.type === 'fill') { await p.evaluate(([wrong]) => { const sc = Studio._now.sc; const c = document.querySelector('.ls-ctl'); [...c.querySelectorAll('.q-slot.filled')].forEach((x) => x.click()); c.querySelector('.q-slot[data-k="0"]').click(); const used = []; sc.answers.forEach((a, k) => { const want = String(Array.isArray(a) ? a[0] : a); let idx = sc.bank.findIndex((v, bi) => String(v) === want && !used.includes(bi)); if (wrong && k === 0) idx = sc.bank.findIndex((v, bi) => !sc.answers.flat().map(String).includes(String(v)) && !used.includes(bi)); used.push(idx); c.querySelector(`.q-chip[data-i="${idx}"]`).click(); }); }, [wrong]); return; }
      if (info.type === 'multi' || info.type === 'pick') { await p.evaluate(([wrong]) => { const sc = Studio._now.sc; const lab = Studio._now.lab; const c = document.querySelector('.ls-ctl'); c.querySelectorAll('.q-opt[aria-pressed=true]').forEach((x) => x.click()); let ans = sc.answers; if (sc.type === 'pick') { const rows = Studio.inq.sorted(lab); ans = rows.map((r, k) => (sc.rule(r) ? k : -1)).filter((k) => k !== -1); } (wrong ? ans.slice(0, 1) : ans).forEach((k) => c.querySelector(`.q-opt[data-i="${k}"]`).click()); }, [wrong]); return; }
      if (info.type === 'run') { await doRun(info, wrong); return; }
      if (info.type === 'plot') { await doPlot(wrong); return; }
      if (info.type === 'fitline') { if (!wrong) await doFit(); return; } // wrong: leave the ruler flat, as it starts
      if (info.type === 'widget') { // tilemix: the full turn; when wrong, four squares, which are all one kind
        await p.evaluate(() => { const b = document.querySelector('.ls-screen [data-clear]'); if (b && !b.disabled) b.click(); });
        for (const n of wrong ? [4, 4, 4, 4] : [3, 6, 3, 6]) await p.click(`.ls-screen .gr-kinds [data-n="${n}"]`);
        return;
      }
      if (info.type === 'write') { await p.fill(`${c} textarea`, 'As the card moves away the shadow gets smaller, because light travels in straight lines and the card blocks fewer rays.'); return; }
      if (info.type === 'next') { await p.click(`${c} .iq-chip`); return; }
    };
    if (tryWrong) {
      await solve(true);
      const m = await main();
      if (!(await m.isDisabled())) {
        await m.click(); await p.waitForTimeout(80);
        const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText).catch(() => '');
        log.push(`screen ${i + 1} wrong (${info.type}): ${fb.replace(/\n/g, ' ').slice(0, 140)}`);
        if (!/Not yet|Correct/.test(fb)) issues.push(`screen ${i + 1} (${info.type}): no feedback after a wrong answer: "${fb}"`);
        await scan(`screen ${i + 1} wrong`);
        if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${inv}${tag}-${String(i + 1).padStart(2, '0')}b-wrong.png`), fullPage: true });
        if ((await (await main()).textContent()) === 'Try again') await (await main()).click();
        else if (/Correct/.test(fb)) { issues.push(`screen ${i + 1} (${info.type}): a deliberately wrong answer was accepted`); await (await main()).click(); continue; }
      } else log.push(`screen ${i + 1} wrong (${info.type}): Check stayed disabled`);
    }
    if (info.type === 'run' && tryWrong) { // keep the narrow readings, top up properly
      await doRun(info, false);
    } else await solve(false);
    await p.waitForTimeout(60);
    if (await (await main()).isDisabled()) { issues.push(`screen ${i + 1} (${info.type}): Check still disabled after solving`); if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${inv}${tag}-${String(i + 1).padStart(2, '0')}-STUCK.png`), fullPage: true }); break; }
    await (await main()).click(); await p.waitForTimeout(100);
    const fb = await p.$eval('.ls-fbwrap', (e) => e.innerText).catch(() => '');
    log.push(`screen ${i + 1} (${info.type}): ${fb.replace(/\n/g, ' ').slice(0, 160)}`);
    if (!/Correct|Noted|noted|Saved|Plotted|guess/.test(fb)) {
      issues.push(`screen ${i + 1} (${info.type}): answer not accepted: "${fb.slice(0, 120)}"`);
      for (let z = 0; z < 4; z++) { const sm = await p.$('.ls-acts .btn.quiet'); if (sm) { await sm.click(); break; } const m = await main(); if ((await m.textContent()) === 'Try again') { await m.click(); await p.waitForTimeout(40); const m2 = await main(); if (!(await m2.isDisabled())) await m2.click(); } }
    }
    await scan(`screen ${i + 1} answered`);
    if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${inv}${tag}-${String(i + 1).padStart(2, '0')}c.png`), fullPage: true });
    await (await main()).click();
  }
  await p.waitForTimeout(500);
  await scan('end');
  if (SHOTS) await p.screenshot({ path: path.join(out, `${topic}-${inv}${tag}-end.png`), fullPage: true });
  const endText = await p.$eval('.ls-screen', (e) => e.innerText.slice(0, 200)).catch(() => 'NO END SCREEN');
  const stored = await p.evaluate(([t, i]) => { const d = JSON.parse(localStorage.getItem('jgl.sec') || '{}'); return { rec: d.inquiry && d.inquiry[`${t}/${i}`] ? Object.keys(d.inquiry[`${t}/${i}`]) : null, book: d.notebook && d.notebook.list ? d.notebook.list.length : 0 }; }, [topic, inv]);
  console.log(JSON.stringify({ topic, inv, screens: n, end: endText.replace(/\n+/g, ' / '), stored, issues, errs, log }, null, 1));
  await b.close();
})().catch((e) => { console.error('WALK FAILED', e.message); process.exit(1); });
