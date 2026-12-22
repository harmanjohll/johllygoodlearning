// Keep his review schedule when quiz questions are reworded. A question's key in the daily mix is a hash of its wording,
// so new wording means a new key. This compares the quiz bank of an older build with the one on disk, question by
// question, and writes app/rekey.js: new key -> the keys that question had before, newest first.
// usage: node rekey.cjs <base URL of the older build, e.g. http://localhost:8781/secondary/index.html>
// Run it whenever a quiz question's text, ask or options change (serve the last released version with git worktree).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const NEW = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html', OLD = process.argv[2];
if (!OLD) { console.error('usage: node rekey.cjs <URL of the older build>'); process.exit(2); }
(async () => {
  const b = await chromium.launch();
  const read = async (url) => {
    const p = await b.newPage(); await p.goto(url); await p.waitForSelector('.hm-hello');
    const r = await p.evaluate(() => { const S = window.Studio, o = {}; Object.values(S.TOPICS).forEach((T) => { o[T.id] = (T.quiz || []).map((q) => S.review.keyOf(T.id, q)); }); return { keys: o, map: S.REKEY || {} }; });
    await p.close(); return r;
  };
  const was = await read(OLD), now = await read(NEW); await b.close();
  const map = {}; let n = 0, stop = false;
  const live = new Set(Object.values(now.keys).flat());
  Object.entries(now.map).forEach(([k, v]) => { if (live.has(k)) map[k] = v; });
  Object.entries(now.keys).forEach(([tid, ks]) => {
    const o = was.keys[tid]; if (!o) return;
    if (o.length > ks.length) { console.error(`${tid}: the quiz has fewer questions than before (${o.length} to ${ks.length}); match them by hand`); stop = true; return; }
    ks.forEach((k, i) => {
      if (i >= o.length || o[i] === k) return;
      if (o.includes(k)) { console.error(`${tid} question ${i}: the bank was reordered; match it by hand`); stop = true; return; }
      if (o[i].split(':')[1] !== k.split(':')[1]) { console.error(`${tid} question ${i}: it now belongs to another lesson; match it by hand`); stop = true; return; }
      map[k] = [...new Set([o[i], ...(was.map[o[i]] || []), ...(map[k] || [])])].filter((x) => x !== k); n++;
    });
  });
  if (stop) process.exit(1);
  const rows = Object.keys(map).sort().map((k) => `    '${k}': [${map[k].map((x) => `'${x}'`).join(', ')}],`);
  fs.writeFileSync(path.join(__dirname, '..', 'app', 'rekey.js'), `/* =========================================================
   Secondary Studio: the earlier keys of reworded quiz questions
   Written by tools/rekey.cjs; do not edit by hand. Each line is
   a question's key today and the keys it had before, so that
   app/review.js can find the schedule he built up under the old
   wording.
   ========================================================= */
(function () {
  'use strict';
  window.Studio.REKEY = {
${rows.join('\n')}
  };
})();
`);
  console.log(`rekey: ${n} questions reworded since the older build, ${rows.length} in app/rekey.js`);
})().catch((e) => { console.error('REKEY FAILED', e.message); process.exit(1); });
