// Every page with a lived-in progress state (every lesson done, a schedule for every card, a record for every
// investigation, a mind map and written answers for every topic, about 360 KB), on a CPU slowed four times like a phone.
// Any page that takes over 300 ms to draw is an issue. Until v116 the saved state was parsed on every read, and the home
// page took over 5 seconds with this state. usage: node heavytest.cjs [base] [cpu=4] [fraction of lessons done=1]
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8780/secondary/index.html';
const cpu = +(process.argv[3] || 4);
const frac = +(process.argv[4] || 1);
const [part, parts] = (process.env.PART || '1/1').split('/').map(Number);   // PART=1/3 runs a third of the pages, so parts can run side by side
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(base);
  await p.waitForTimeout(600);
  const size = await p.evaluate((frac) => {
    const S = window.Studio, all = { me: { name: 'Alexey' }, lessons: {}, review: {}, inquiry: {}, mindmap: {}, explain: {}, quiz: {}, ideas: {}, effort: { days: {} }, notebook: { list: [] }, map: {} };
    const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); };
    const iso = (n) => day(n).slice(0, 10);
    let k = 0;
    const words = (n) => Array.from({ length: n }, (_, i) => ['the', 'water', 'particles', 'move', 'faster', 'because', 'energy', 'is', 'transferred'][i % 9]).join(' ');
    Object.values(S.TOPICS).forEach((T) => {
      const ls = T.lessons || [];
      ls.slice(0, Math.ceil(ls.length * frac)).forEach((L) => { all.lessons[`${T.id}/${L.id}`] = { done: day(40 - (k++ % 40)), best: 9, tries: 1, said: words(30) }; });
      (T.quiz || []).forEach((q, i) => {
        const key = S.review.keyOf(T.id, q);
        all.review[key] = { s: i % 6, gap: 4, due: iso(-(i % 9) + 3), seen: 3, ok: 2, last: iso(i % 5), miss: i % 4 === 0 ? 2 : 0 };
      });
      (T.investigations || []).forEach((I) => {
        all.inquiry[`${T.id}/${I.id}`] = { done: day(k % 30), pred: words(25), rows: Array.from({ length: 10 }, (_, j) => ({ x: j * 2.5, y: j * 1.7 + 0.3, t: day(k % 30) })), fit: { a: 1.7, b: 0.3, x1: 0, y1: 0.3, x2: 25, y2: 42.8 }, claim: words(60), evidence: words(40), reasoning: words(60), next: words(20), answers: Array.from({ length: 12 }, (_, j) => ({ i: j, v: words(8) })) };
        all.notebook.list.push({ t: T.id, i: I.id, text: words(14) + '?', at: day(k % 30) });
      });
      all.mindmap[T.id] = { at: day(3), nodes: Array.from({ length: 16 }, (_, j) => ({ id: 'n' + j, label: words(2), x: j * 30, y: j * 20 })), links: Array.from({ length: 18 }, (_, j) => ({ a: 'n' + (j % 16), b: 'n' + ((j + 3) % 16), label: words(3) })) };
      (T.explain || []).forEach((E, j) => { all.explain[`${T.id}/${j}`] = { text: words(70), at: day(j), points: [1, 0, 1] }; all.review[`write:${T.id}:${j}x`] = { s: 1, due: iso(-1), seen: 2, ok: 1, last: iso(4), miss: 1 }; });
      all.quiz[T.id] = { first: 8, questions: 12, at: day(5) };
    });
    for (let d = 0; d < 60; d++) all.effort.days[iso(d)] = 12.5;
    localStorage.setItem('jgl.sec', JSON.stringify(all));
    return JSON.stringify(all).length;
  }, frac);
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  
  await p.reload();
  await p.waitForTimeout(1500);
  const routes = await p.evaluate(() => {
    const S = window.Studio, out = ['#/', '#/map', '#/book', '#/record', '#/mix'];
    const D = S.MAP || (window.Bench && window.Bench.MAP) || {};
    (D.subjects || []).forEach((s) => out.push('#/s/' + s.id));
    (D.topics || []).forEach((t) => {
      out.push('#/t/' + t.id, '#/map/' + t.id);
      const T = S.TOPICS[t.id];
      if (!T) return;
      ['learn', 'simulate', 'quiz', 'mindmap', 'ideas'].forEach((k) => out.push(`#/t/${t.id}/${k}`));
      (T.lessons || []).forEach((L) => out.push(`#/l/${t.id}/${L.id}`));
      if ((T.quiz || []).length) out.push('#/q/' + t.id);
      (T.paper || []).forEach((q) => out.push(`#/paper/${t.id}/${q.id}`));
      (T.investigations || []).forEach((I) => { out.push(`#/i/${t.id}/${I.id}`); (I.follow || []).forEach((F) => F && F.id && out.push(`#/i/${t.id}/${F.id}`)); });
      out.push('#/mix/slip/' + t.id);
    });
    (D.ideas || []).forEach((i) => out.push('#/map/' + i.id));
    out.push('#/p/p-light/shadow');
    return [...new Set(out)];
  }).then((all) => all.filter((r, i) => i % parts === part - 1 || r === '#/'));
  
  const times = [];
  for (const r of routes) {
    const t = await p.evaluate(async (h) => {
      let n = 0, w = 0; const real = Storage.prototype.getItem, realSet = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (k === 'jgl.sec') w++; return realSet.call(this, k, v); };
      Storage.prototype.getItem = function (k) { if (k === 'jgl.sec') n++; return real.call(this, k); };
      const t0 = performance.now();
      location.hash = h;
      await new Promise((res) => setTimeout(res, 0));
      const ms = performance.now() - t0;
      Storage.prototype.getItem = real; Storage.prototype.setItem = realSet;
      return { ms: Math.round(ms), reads: n, writes: w, len: document.querySelector('#view').innerText.trim().length };
    }, r);
    times.push([t.ms, r, t.reads, t.writes]);
    await p.waitForTimeout(r.startsWith('#/map/') ? 60 : 200);
  }
  times.sort((x, y) => y[0] - x[0]);
  const issues = times.filter((t) => t[0] > 300).map((t) => `${t[1]} took ${t[0]} ms`);
  console.log(JSON.stringify({ stateKB: Math.round(size / 1024), cpu, routes: times.length, slowest: times.slice(0, 5).map((t) => `${t[1]} ${t[0]} ms`), issues, errs: errs.slice(0, 5) }, null, 1));
  await b.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
