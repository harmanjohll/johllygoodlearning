// Does the right option give itself away by its length? Until v119 the right answer was the longest option in 68 of
// every 100 worded questions (chance is 26), so picking the longest was a way to score without knowing anything.
// Two checks: over the studio, the right option is the longest no more often than chance allows; and in no single
// question is it the longest by more than a quarter (and more than 8 characters). Questions whose options are numbers
// or single words are left out: length says nothing there. A guess (guess: true) is never marked, so it is left out too.
// usage: node cuetest.cjs [topic|bridges] [--list] [--json=FILE]
const { chromium } = require('playwright');
const fs = require('fs');
const args = process.argv.slice(2), only = args.find((a) => !a.startsWith('--')), LIST = args.includes('--list');
const json = (args.find((a) => a.startsWith('--json=')) || '').slice(7);
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(URL); await p.waitForSelector('.hm-hello');
  const items = await p.evaluate(() => {
    const S = window.Studio, out = [];
    const txt = (x) => { const d = document.createElement('div'); d.innerHTML = Array.isArray(x) ? x.join(' ') : x || ''; return d.textContent.replace(/\s+/g, ' ').trim(); };
    const add = (id, where, i, s) => {
      if (s.guess || !s.options) return;
      const o = s.options.map(txt), l = o.map((x) => x.length);
      if (Math.max(...l) < 15) return;
      if (s.type === 'choice' && typeof s.answer === 'number') {
        const top = Math.max(...l.filter((_, k) => k !== s.answer));
        out.push({ id, where, i, type: 'choice', text: txt(s.text), ask: txt(s.ask), o, a: s.answer, l, longest: l[s.answer] > top, ratio: l[s.answer] / top, gap: l[s.answer] - top, wrong: s.wrong && !Array.isArray(s.wrong) ? Object.fromEntries(Object.entries(s.wrong).map(([k, v]) => [k, txt(v)])) : s.wrong ? s.wrong.map(txt) : null, raw: s.options });
      } else if (s.type === 'multi' && s.answers) {
        const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, R = l.filter((_, k) => s.answers.includes(k)), W = l.filter((_, k) => !s.answers.includes(k));
        if (R.length && W.length) out.push({ id, where, i, type: 'multi', text: txt(s.text), ask: txt(s.ask), o, a: s.answers, l, ratio: mean(R) / mean(W), gap: mean(R) - mean(W), raw: s.options });
      }
    };
    Object.values(S.TOPICS).forEach((T) => { T.lessons.forEach((L) => L.screens.forEach((s, i) => add(T.id, L.id, i, s))); (T.quiz || []).forEach((s, i) => add(T.id, 'quiz', i, s)); (T.paper || []).forEach((q) => q.parts.forEach((s, i) => add(T.id, 'paper', i, s))); });
    (S.BRIDGES || []).forEach((s, i) => add('bridges', s.id, i, s));
    return out;
  });
  await b.close();
  const sel = items.filter((x) => !only || x.id === only), ch = sel.filter((x) => x.type === 'choice'), mu = sel.filter((x) => x.type === 'multi');
  const cue = (x) => x.longest && x.ratio > 1.25 && x.gap > 8;
  const pct = (a, n) => (n ? Math.round(100 * a / n) : 0);
  const groups = {};
  ch.forEach((x) => { const g = groups[x.id] = groups[x.id] || { n: 0, hit: 0, cue: 0, c: 0 }; g.n++; g.c += 1 / x.o.length; if (x.longest) g.hit++; if (cue(x)) g.cue++; });
  const T = Object.values(groups).reduce((a, g) => ({ n: a.n + g.n, hit: a.hit + g.hit, cue: a.cue + g.cue, c: a.c + g.c }), { n: 0, hit: 0, cue: 0, c: 0 });
  Object.entries(groups).forEach(([k, g]) => console.log(k.padEnd(10), `longest is right ${String(g.hit).padStart(3)} of ${String(g.n).padEnd(3)} ${String(pct(g.hit, g.n)).padStart(3)}% (chance ${pct(g.c, g.n)}%), far longer: ${g.cue}`));
  console.log(`all: longest is right ${T.hit} of ${T.n}, ${pct(T.hit, T.n)}% (chance ${pct(T.c, T.n)}%); far longer in ${T.cue}`);
  const mbad = mu.filter((x) => x.ratio > 1.35 && x.gap > 8);
  console.log(`choose more than one: ${mu.length} questions, right options longer on average by over 35% in ${mbad.length}`);
  if (LIST) ch.filter(cue).forEach((x) => console.log(`${x.id}/${x.where}/${x.i} ${x.l.join('/')} right ${x.a}: ${x.ask}`));
  if (LIST) mbad.forEach((x) => console.log(`${x.id}/${x.where}/${x.i} multi ${x.l.join('/')} right ${x.a}: ${x.ask}`));
  if (json) fs.writeFileSync(json, JSON.stringify(sel));
  const bad = T.cue > 0 || mbad.length > 0 || T.hit > T.c + 0.08 * T.n;
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('CUETEST FAILED', e.message); process.exit(1); });
