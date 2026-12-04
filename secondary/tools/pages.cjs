// Screenshot a list of routes at a width. usage: node pages.cjs <width> <name=route> ... [--dark] [--fresh] [--full]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const args = process.argv.slice(2);
const W = +args[0];
const flags = new Set(args.filter((a) => a.startsWith('--')));
const routes = args.slice(1).filter((a) => !a.startsWith('--')).map((a) => { const k = a.indexOf('='); return [a.slice(0, k), a.slice(k + 1)]; });
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 820 }, deviceScaleFactor: 1, colorScheme: flags.has('--dark') ? 'dark' : 'light' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  p.on('response', (r) => { if (r.status() === 404) errs.push('404 ' + r.url().split('/').slice(-2).join('/')); });
  if (!flags.has('--fresh')) await p.addInitScript(() => { try { if (!localStorage.getItem('jgl.sec')) localStorage.setItem('jgl.sec', JSON.stringify({ lessons: { 'm-num/primes': { done: '2026-12-03T10:00:00Z', first: 7, questions: 8, tries: 9 } }, effort: { days: { [new Date().toISOString().slice(0, 10)]: 7, [new Date(Date.now() - 864e5).toISOString().slice(0, 10)]: 6 } } })); } catch (e) {} });
  const issues = [];
  for (const [name, route] of routes) {
    await p.goto('http://localhost:8780/secondary/index.html' + route);
    await p.evaluate(() => new Promise((r) => setTimeout(r, 50)));
    if (route.startsWith('#')) { await p.reload(); }
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const txt = document.body.innerText;
      const dash = [...txt.matchAll(/.{0,24}[‐-―-].{0,24}/g)].map((m) => m[0].replace(/\n/g, ' ')).slice(0, 5);
      const over = document.documentElement.scrollWidth > window.innerWidth + 1;
      const wide = []; if (over) document.querySelectorAll('body *').forEach((e) => { const r2 = e.getBoundingClientRect(); if (r2.right > window.innerWidth + 1 && r2.width > 0) wide.push(String(e.className || e.tagName)); });
      return { dash, over, wide: wide.slice(0, 6), h: document.documentElement.scrollHeight };
    });
    if (r.dash.length) issues.push(`${name}: dash: ${JSON.stringify(r.dash)}`);
    if (r.over) issues.push(`${name}: overflow: ${r.wide.join(' | ')}`);
    await p.screenshot({ path: path.join(out, `pg-${name}-${W}${flags.has('--dark') ? '-dark' : ''}.png`), fullPage: flags.has('--full') });
  }
  console.log(JSON.stringify({ issues, errs: [...new Set(errs)] }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
