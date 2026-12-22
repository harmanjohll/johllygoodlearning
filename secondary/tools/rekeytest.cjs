// A reworded quiz question keeps its place in his review schedule: seed a schedule under each question's old key,
// check that the daily mix finds it, that answering moves on from it (and does not start again), and that a record
// under the new key wins once there is one. Also: every key listed in app/rekey.js belongs to a question that exists.
// usage: node rekeytest.cjs
const { chromium } = require('playwright');
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL); await p.waitForSelector('.hm-hello');
  const r = await p.evaluate(() => {
    const S = window.Studio, bad = [], map = S.REKEY, live = {};
    Object.values(S.TOPICS).forEach((T) => (T.quiz || []).forEach((q) => { live[S.review.keyOf(T.id, q)] = [T.id, q.lesson]; }));
    const keys = Object.keys(map);
    keys.filter((k) => !live[k]).forEach((k) => bad.push(`${k} is not a question's key`));
    keys.forEach((k) => map[k].filter((o) => live[o]).forEach((o) => bad.push(`${o} is still in use, yet listed as old`)));
    const store = S.store, day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return S.progress.iso(d); };
    const done = Date.now() - 20 * 864e5;
    keys.forEach((k) => { if (live[k]) store.set('lessons', S.progress.key(...live[k]), { done, first: 5, of: 5 }); });
    keys.forEach((k) => store.set('review', map[k][0], { s: 3, gap: 8, due: day(-1), seen: 4, ok: true, last: day(-9), miss: 0 }));
    const pool = S.review.pool().filter((e) => map[e.key]);
    pool.filter((e) => !e.rec || e.rec.s !== 3).forEach((e) => bad.push(`${e.key}: the old schedule was not found`));
    const e = pool[0], n = e ? S.review.step(e, true) : null;
    if (!n || n.s !== 4 || n.seen !== 5) bad.push(`answering did not move on from the old schedule: ${JSON.stringify(n)}`);
    const again = e && S.review.pool().find((x) => x.key === e.key);
    if (!again || again.rec.s !== 4) bad.push('the new record does not win over the old one');
    return { listed: keys.length, inPool: pool.length, bad };
  });
  await b.close();
  const bad = r.bad.concat(errs, r.inPool !== r.listed ? [`${r.listed} listed but ${r.inPool} in the pool`] : []);
  console.log(`rekey: ${r.listed} reworded questions, ${r.inPool} found with their old schedule`); bad.slice(0, 10).forEach((x) => console.log('  ', x));
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error('REKEYTEST FAILED', e.message); process.exit(1); });
