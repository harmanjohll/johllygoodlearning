// Shapes across subjects, in the lab book: hidden with nothing done; with some done, his graphs grouped by shape beside
// the ones still to do; a tap on a graph opens its record. usage: node shapetest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const W = +process.argv[2] || 390, dark = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
  const out = path.join(__dirname, 'shots', 'studio'); require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' })).newPage();
  const errs = [], issues = [], seen = {};
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const tag = `${W}${dark ? '-dark' : ''}`;
  const open = async (store) => {
    await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
    await p.evaluate((d) => localStorage.setItem('jgl.sec', JSON.stringify(d)), store);
    await p.goto('about:blank'); await p.goto('http://localhost:8780/secondary/index.html#/book'); await p.waitForTimeout(350);
  };
  // 1. nothing done: no shapes section
  await open({});
  if (await p.$('.lb-shapes')) issues.push('empty: the shapes section shows with nothing done');
  // 2. every investigation with a graph done but one of them, with readings from its own rig
  await p.goto('http://localhost:8780/secondary/index.html#/'); await p.waitForSelector('#view');
  const store = await p.evaluate(() => {
    const inquiry = {}; const now = new Date().toISOString(); let skipped = null;
    Studio.inq.all().filter((e) => e.inv.shape).forEach((e) => {
      if (!skipped && e.inv.shape === 'direct') { skipped = `${e.tid}/${e.inv.id}`; return; }
      const run = e.inv.screens.find((s) => s.type === 'run'); const box = document.createElement('div');
      const rig = Studio.rigs[run.rig.type](box, run.rig, { lab: {}, changed() {}, free: false });
      inquiry[`${e.tid}/${e.inv.id}`] = { done: now, data: (run.auto || []).map((x) => rig.at(x)) }; if (rig.destroy) rig.destroy();
    });
    return { store: { inquiry }, skipped, shapes: Studio.inq.SHAPES.map((s) => s.id), tagged: Studio.inq.all().filter((e) => e.inv.shape).map((e) => `${e.inv.id}:${e.inv.shape}`) };
  });
  seen.tagged = store.tagged;
  const bad = store.tagged.filter((t) => !store.shapes.includes(t.split(':')[1])); if (bad.length) issues.push('unknown shapes: ' + bad);
  await open(store.store);
  seen.groups = await p.$$eval('.lb-shape', (gs) => gs.map((g) => ({ h: g.querySelector('h3').textContent, done: g.querySelectorAll('button.lb-th').length, todo: g.querySelectorAll('a.lb-th.todo').length, p: g.querySelector('p').textContent.slice(-60) })));
  if (seen.groups.length !== 6) issues.push(`expected 6 shape groups, got ${seen.groups.length}`);
  const todo = await p.$$eval('a.lb-th.todo', (as) => as.map((a) => a.getAttribute('href')));
  if (todo.length !== 1 || todo[0] !== `#/i/${store.skipped}`) issues.push('the one not done is not offered: ' + JSON.stringify(todo));
  if (!seen.groups.some((g) => /You have found it in/.test(g.p))) issues.push('no group says which subjects share it');
  const r = await p.evaluate(() => ({ dash: [...document.body.innerText.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0]).slice(0, 3), over: document.documentElement.scrollWidth > window.innerWidth + 1 }));
  if (r.dash.length) issues.push('dash: ' + JSON.stringify(r.dash));
  if (r.over) issues.push('horizontal overflow');
  if (SHOTS) { await p.$eval('.lb-shapes', (e) => e.scrollIntoView()); await p.screenshot({ path: path.join(out, `shapes-${tag}.png`), fullPage: true }); }
  // 3. a tap on a graph opens its record
  const first = await p.$('button.lb-th');
  const key = await first.getAttribute('data-rec');
  await first.click(); await p.waitForTimeout(250);
  const opened = await p.evaluate((k) => { const d = document.querySelector(`details.lb-rec[data-rec="${k}"]`); return d ? { open: d.open, top: Math.round(d.getBoundingClientRect().top), focus: document.activeElement === d.querySelector('summary') } : null; }, key);
  seen.opened = opened;
  if (!opened || !opened.open || opened.top > 200 || !opened.focus) issues.push('tapping a graph did not open its record: ' + JSON.stringify(opened));
  // 4. keyboard: the thumbnails are buttons, reachable with Tab
  const kb = await p.$$eval('button.lb-th', (bs) => bs.every((x) => x.tabIndex >= 0 && x.getBoundingClientRect().height >= 44));
  if (!kb) issues.push('a thumbnail is not a reachable 44px target');
  console.log(JSON.stringify({ W, dark, seen, issues, errs }));
  await b.close();
})();
