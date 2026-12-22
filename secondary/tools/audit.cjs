// Open every route in the studio and report any page that fails: a thrown error, a console error,
// a 404, an empty view, "This page failed to open", or a route that bounces somewhere else.
// usage: node audit.cjs [width] [--fresh] [--base=URL] [--part=1/4]   (parts can run side by side)
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const W = +(args.find((a) => /^\d+$/.test(a)) || 390);
const fresh = args.includes('--fresh');
const [part, parts] = ((args.find((a) => a.startsWith('--part=')) || '--part=1/1').slice(7)).split('/').map(Number);
const base = (args.find((a) => a.startsWith('--base=')) || '--base=http://localhost:8780/secondary/index.html').slice(7);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  let errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message.slice(0, 160)));
  p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().split('/').slice(-3).join('/')); });
  if (!fresh) await p.addInitScript(() => {
    try {
      if (!localStorage.getItem('jgl.sec')) localStorage.setItem('jgl.sec', JSON.stringify({ me: { openAll: true }, notebook: { list: [{ t: 'p-light', i: 'shadow', text: 'Does a bigger lamp make a sharper shadow?', at: '2026-12-01T10:00:00Z' }] } }));
    } catch (e) {}
  });
  await p.goto(base);
  await p.waitForTimeout(800);
  const boot = errs.splice(0);
  const routes = await p.evaluate(() => {
    const S = window.Studio, out = ['#/', '#/map', '#/book', '#/record', '#/mix'];
    const D = S.MAP || (window.Bench && window.Bench.MAP) || {};
    (D.subjects || []).forEach((s) => out.push('#/s/' + s.id));
    (D.topics || []).forEach((t) => {
      out.push('#/t/' + t.id, '#/map/' + t.id);
      const T = S.TOPICS[t.id];
      if (!T) return;
      ['learn', 'simulate', 'quiz', 'mindmap', 'ideas'].forEach((k) => out.push(`#/t/${t.id}/${k}`));
      (T.lessons || []).forEach((L) => out.push(`#/l/${t.id}/${L.id}`, `#/c/${t.id}/${L.id}`));
      if ((T.quiz || []).length) out.push('#/q/' + t.id);
      (T.paper || []).forEach((q) => out.push(`#/paper/${t.id}/${q.id}`));
      (T.investigations || []).forEach((I) => { out.push(`#/i/${t.id}/${I.id}`); (I.follow || []).forEach((F) => F && F.id && out.push(`#/i/${t.id}/${F.id}`)); });
      out.push('#/mix/slip/' + t.id);
    });
    (D.ideas || []).forEach((i) => out.push('#/map/' + i.id));
    out.push('#/p/p-light/shadow');
    return [...new Set(out)];
  }).then((all) => all.filter((r, i) => i % parts === part - 1));
  const bad = [];
  let n = 0;
  for (const r of routes) {
    errs = [];
    await p.evaluate((h) => { location.hash = h; }, r);
    await p.waitForTimeout(r.startsWith('#/map/') ? 120 : 350);
    const s = await p.evaluate(() => {
      const v = document.querySelector('#view');
      const txt = (v && v.innerText) || '';
      return { hash: location.hash, len: txt.trim().length, failed: /failed to open/i.test(txt), head: txt.trim().slice(0, 80).replace(/\n/g, ' ') };
    });
    const why = [];
    if (s.failed) why.push('failed to open: ' + s.head);
    if (s.len < 40) why.push(`near empty view (${s.len} chars)`);
    if (decodeURIComponent(s.hash) !== r && !(r === '#/' && s.hash === '')) why.push('bounced to ' + s.hash);
    if (errs.length) why.push(...[...new Set(errs)]);
    if (why.length) bad.push(`${r}: ${why.join(' | ')}`);
    n++;
  }
  console.log(JSON.stringify({ width: W, routes: n, boot: [...new Set(boot)], bad }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
