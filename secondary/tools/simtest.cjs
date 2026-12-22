// The Simulate tab (Explore in History and Geography) of every topic, as he finds it: every panel draws, and has something to press,
// drag, slide or type in. A widget is mounted there with free: true and figure: true together, so one that treats every figure as
// still loses its controls there and nowhere else. No words may lie under a button, at the width a phone gives them there.
// usage: node simtest.cjs [topic ...]
const { chromium } = require('playwright');
const READ = ['h-temasek: Seven hundred years']; // a timeline to read: its prompts are the thing to do
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage(), errs = [], bad = []; let n = 0;
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404|Failed to load resource/.test(m.text()) && errs.push(m.text()));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const only = process.argv.slice(2), ids = (await p.evaluate(() => Object.keys(Studio.TOPICS))).filter((t) => !only.length || only.includes(t));
  for (const id of ids) {
    const want = await p.evaluate((id) => { location.hash = `#/t/${id}/simulate`; return (Studio.TOPICS[id].simulate || []).map((s) => s.title); }, id);
    await p.waitForFunction((t) => [...document.querySelectorAll('.panel')].filter((q) => q.querySelector('.ls-fig') && q.querySelector('.ls-fig').childNodes.length).map((q) => q.querySelector('h3').textContent).join('|') === t.join('|'), want, { timeout: 15000 }).catch(() => bad.push(`${id}: not every panel is drawn`));
    await p.waitForTimeout(120);
    const live = await p.evaluate(() => [...document.querySelectorAll('.panel')].filter((q) => q.querySelector('.ls-fig')).map((q) => [q.querySelector('h3').textContent, [...q.querySelectorAll('.ls-fig button, .ls-fig input, .ls-fig select, .ls-fig textarea, .ls-fig [tabindex="0"]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).length]));
    const under = await p.evaluate(() => [...document.querySelectorAll('.panel > .ls-fig')].flatMap((f) => {
      const w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT), words = []; let t; while ((t = w.nextNode())) if (t.textContent.trim() && !t.parentElement.closest('svg, .sr, [hidden]')) { const r = document.createRange(); r.selectNodeContents(t); words.push([t, r.getBoundingClientRect()]); }
      return [...f.querySelectorAll('button')].flatMap((b) => { const a = b.getBoundingClientRect(); return a.width ? words.filter(([t, r]) => !b.contains(t) && r.width && r.left < a.right - 3 && a.left < r.right - 3 && r.top < a.bottom - 4 && a.top < r.bottom - 4).map(([t]) => t.textContent.trim().slice(0, 24)) : []; });
    }));
    under.slice(0, 4).forEach((t) => bad.push(`${id}: "${t}" lies under a button`));
    n += live.length; live.filter(([t, k]) => !k && !READ.includes(`${id}: ${t}`)).forEach(([t]) => bad.push(`${id}: nothing to use in "${t}"`));
  }
  console.log(JSON.stringify({ topics: ids.length, panels: n, bad, errs }, null, 1)); await b.close(); process.exit(bad.length || errs.length ? 1 : 0);
})();
