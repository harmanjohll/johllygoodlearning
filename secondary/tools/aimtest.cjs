// Use it, then test it: on every aim screen, three wrong answers (the reading's message, then each hint), then Show me.
// usage: node aimtest.cjs [width] [--dark]
const { chromium } = require('playwright');
(async () => {
  const W = +process.argv[2] || 390, dark = process.argv.includes('--dark');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' })).newPage();
  const errs = [], issues = [], seen = {};
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
  // every aim screen in every investigation and follow up, with the readings its investigation would have
  const list = await p.evaluate(() => Studio.inq.every().flatMap((e) => e.inv.screens.map((sc, i) => (sc.type === 'aim' ? { tid: e.tid, iid: e.inv.id, i, wrong: sc.wrongs || null } : null)).filter(Boolean)));
  const fb = () => p.$eval('.ls-fbwrap', (e) => e.innerText.replace(/\n+/g, ' / ')).catch(() => '');
  const main = () => p.$('.ls-acts .btn.main');
  for (const a of list) {
    const key = `${a.tid}/${a.iid}#${a.i + 1}`;
    await p.goto('http://localhost:8780/secondary/index.html#/');
    await p.evaluate(([t, i, k]) => {
      const f = Studio.inq.findInv(t, i); const run = f.inv.screens.find((s) => s.type === 'run');
      const box = document.createElement('div'); const rig = Studio.rigs[run.rig.type](box, run.rig, { lab: {}, changed() {}, free: false });
      const data = (run.auto || []).map((x) => rig.at(x)); if (rig.destroy) rig.destroy();
      localStorage.setItem('jgl.sec', JSON.stringify({ inquiry: { [`draft:${t}/${i}`]: { i: k, lab: { data, predict: 0, predictText: '' } } } }));
    }, [a.tid, a.iid, a.i]);
    await p.goto('about:blank'); await p.goto(`http://localhost:8780/secondary/index.html#/i/${a.tid}/${a.iid}`);
    await p.waitForSelector('.ls-ctl input', { timeout: 8000 });
    const info = await p.evaluate(() => { const sc = Studio._now.sc; const lab = Studio._now.lab; const ans = typeof sc.answer === 'function' ? sc.answer(lab) : sc.answer; return { ans, btn: document.querySelector('.ls-acts .btn.main').textContent, range: sc.range, whole: !!sc.whole }; });
    if (info.btn !== 'Test it') issues.push(`${key}: button reads ${info.btn}`);
    const hidden = await p.evaluate(() => [...document.querySelectorAll('.iq.aim .rg-ctl, .iq.aim .rg-small')].every((e) => !e.offsetParent));
    if (!hidden) issues.push(`${key}: rig controls visible`);
    // three different wrong numbers inside the range, chosen far from the answer
    const [lo, hi] = info.range;
    const d = Math.max(3, (hi - lo) * 0.08) * (info.ans < 1 ? 0.1 : 1);
    let tries = [info.ans + (info.ans + d <= hi ? d : -d), info.ans + (info.ans - d >= lo ? -d : d) * 0.7, hi + 1];
    if (info.whole) tries = tries.map(Math.round).concat([info.ans + 0.5]).slice(1);
    const msgs = [];
    for (const v of tries) {
      await p.fill('.ls-ctl input', String(+v.toFixed(2)));
      await (await main()).click(); await p.waitForTimeout(120);
      msgs.push(await fb());
      const again = await p.$('.ls-acts .btn.main'); if (again && (await again.textContent()) === 'Try again') { await again.click(); await p.waitForTimeout(60); }
    }
    if (msgs.some((m) => !/^Not yet\./.test(m))) issues.push(`${key}: a wrong answer was not refused: ${JSON.stringify(msgs)}`);
    if (msgs.some((m) => new RegExp(`\\b${String(info.ans).replace('.', '\\.')}\\b`).test(m.replace(/^Not yet\. \/ /, '').replace(/Set to [^,]+,/, '')))) issues.push(`${key}: a miss message gives the answer away: ${JSON.stringify(msgs)}`);
    // Show me
    await p.fill('.ls-ctl input', String(+(tries[0]).toFixed(2))); await (await main()).click(); await p.waitForTimeout(100);
    const show = await p.$('.ls-acts .btn.quiet');
    if (show) { await show.click(); await p.waitForTimeout(120); }
    const after = await p.evaluate(() => ({ v: document.querySelector('.ls-ctl input').value, status: document.querySelector('.iq.aim .iq-status').textContent }));
    if (String(after.v).replace('−', '-') !== String(info.ans)) issues.push(`${key}: Show me left ${after.v}`); // Show me writes a negative answer with a true minus
    const over = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (over) issues.push(`${key}: horizontal overflow`);
    const dash = await p.evaluate(() => [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 2));
    if (dash.length) issues.push(`${key}: dash: ${JSON.stringify(dash)}`);
    seen[key] = { ans: info.ans, msgs: msgs.map((m) => m.slice(0, 220)), show: after.status };
  }
  console.log(JSON.stringify({ W, dark, n: list.length, seen, issues, errs }, null, 1));
  await b.close();
})();
