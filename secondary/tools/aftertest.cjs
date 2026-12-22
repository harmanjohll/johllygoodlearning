// A closing note belongs after the answer. Every screen with an `after` (predict, plot and voice screens) is opened on its
// own in the lesson player, and the note must not be on the page before anything has been answered; on the voice screens
// and the predictions it must be there once he has. Added when notes such as "Your prediction is saved" were found
// showing too early.
// usage: node aftertest.cjs [width]
const { chromium } = require('playwright');
const W = +(process.argv[2] || 390);
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: 844 }, reducedMotion: 'reduce' })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { try { localStorage.setItem('jgl.sec', JSON.stringify({ me: { name: 'A', openAll: true } })); } catch (e) {} });
  await p.goto(URL + '#/'); await p.waitForSelector('#view');
  const r = await p.evaluate(async () => {
    const S = window.Studio, issues = [], seen = {};
    const flat = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
    const todo = [];
    Object.values(S.TOPICS).forEach((T) => {
      (T.investigations || []).forEach((v) => (v.screens || []).forEach((s, i) => s.after && todo.push([T, `i/${T.id}/${v.id}`, i, s, v])));
      T.lessons.forEach((l) => l.screens.forEach((s, i) => s.after && todo.push([T, `l/${T.id}/${l.id}`, i, s])));
    });
    for (const [T, where, i, s, inv] of todo) {
      const host = document.createElement('div'); document.body.appendChild(host);
      const note = flat(s.after), tag = `${where} screen ${i + 1} (${s.type})`;
      try {
        const stop = S.play(host, { subject: T.subject, title: 'One screen', screens: [Object.assign({ lab: { rows: [], rows2: [], notes: {} }, inv }, s)], mode: 'lesson', onExit() {}, onDone() {} });
        seen[s.type] = (seen[s.type] || 0) + 1;
        if (host.textContent.replace(/\s+/g, ' ').includes(note)) issues.push(`${tag}: the closing note shows before the answer`);
        if (s.type === 'predict' || s.type === 'voice') {
          if (s.type === 'predict') host.querySelector('.ls-ctl button').click();
          else { const t = host.querySelector('textarea'); t.value = 'I was there and I saw it all, and this is what I would say about it.'; t.dispatchEvent(new Event('input', { bubbles: true })); host.querySelector('[data-cmp]').click(); }
          const go = host.querySelector('.ls-acts .btn.main:not(:disabled)');
          if (!go) issues.push(`${tag}: no button to answer with`);
          else { go.click(); if (!host.textContent.replace(/\s+/g, ' ').includes(note)) issues.push(`${tag}: the closing note never shows`); }
        }
        if (typeof stop === 'function') stop();
      } catch (e) { issues.push(`${tag}: ${e.message}`); }
      host.remove();
    }
    return { seen, issues };
  });
  console.log(JSON.stringify({ screens: r.seen, issues: r.issues, errs }, null, 1));
  await b.close();
})();
