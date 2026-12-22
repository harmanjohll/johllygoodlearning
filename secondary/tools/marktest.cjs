// Is a right answer ever marked wrong? (The fault Alexey found, December 2026.)
//  1. Every number question in the studio, in every reasonable way of typing its answer: with its unit, its symbol, a
//     unit written in words, commas, spaces, any kind of dash, a mixed number, a trailing zero. All must be accepted, a
//     wrong number must still be refused, and what cannot be read must ask, never mark.
//  2. Every question of every kind accepts the answer it shows, and no two of its options read the same.
//  3. The player itself, with real keys: one press of Enter does one thing, an unreadable entry uses no try and leaves
//     no miss, a double tap never carries off the message, and a miss says what he had typed.
// usage: node marktest.cjs [base]
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8780/secondary/index.html';
(async () => {
  const b = await chromium.launch();
  const issues = [], errs = [];
  const open = async (fingers) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    if (fingers) await ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); }); // the guard against a double tap stands down for tests
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await p.goto(base + '#/'); await p.waitForFunction(() => window.__started);
    return p;
  };
  const p = await open(false);

  /* 1 and 2: every question, mounted as the player mounts it */
  const r = await p.evaluate(async () => {
    const S = Studio, T = S.screenTypes, bad = [], n = { numbers: 0, typed: 0, others: 0 };
    const host = document.createElement('div'); host.style.cssText = 'width:358px'; document.body.appendChild(host);
    const plain = (h) => { const d = document.createElement('div'); d.innerHTML = String(h == null ? '' : h).replace(/<sup>/g, '^').replace(/<\/sup>/g, ''); return d.textContent.replace(/\s+/g, ' ').trim(); };
    const WORDS = { '°': ['degrees', 'deg'], '°C': ['C', 'degrees Celsius'], '%': ['percent'], cm: ['centimetres'], mm: ['millimetres'], m: ['metres'], km: ['kilometres'], 'cm²': ['cm2', 'cm^2', 'sq cm'], 'm²': ['m2', 'sq m'], 'cm³': ['cm3', 'cm^3', 'ml'], 'm³': ['m3'], g: ['grams'], kg: ['kilograms'], s: ['seconds', 'sec'], min: ['mins', 'minutes'], minutes: ['min'], h: ['hours', 'hr'], hours: ['h'], 'km/h': ['kmh', 'kph'], 'm/s': ['metres per second'], litres: ['L', 'l'], L: ['litres'], N: ['newtons'], J: ['joules'], A: ['amps'], V: ['volts'], W: ['watts'], 'Ω': ['ohms'], times: ['×', 'x'], days: ['day'], years: ['yrs'], cents: ['¢'], dollars: ['dollars'] };
    const forms = (v, unit) => {
      const t = String(+(+v).toPrecision(10)), a = Math.abs(v), neg = v < 0, out = [t, ` ${t} `, `${t}.`.replace(/(\.\d+)\.$/, '$10'), `x = ${t}`, `about ${t}`, `The answer is ${t}`];
      const [whole, frac] = String(+a.toPrecision(10)).split('.');
      if (/e/.test(whole)) return out;
      if (whole.length > 3) { const g = whole.replace(/\B(?=(\d{3})+$)/g, ','); out.push((neg ? '-' : '') + g + (frac ? `.${frac}` : ''), (neg ? '-' : '') + g.replace(/,/g, ' ') + (frac ? `.${frac}` : '')); }
      if (neg) ['−', '–', '—', '- ', 'minus ', 'negative '].forEach((d) => out.push(d + t.slice(1))); else out.push(`+${t}`);
      if (!frac) out.push(`${t}.0`); else out.push(`${t}0`);
      if (whole === '0' && frac) out.push(`${neg ? '-' : ''}.${frac}`);
      if (frac && frac.length <= 3) { let top = +frac, bot = 10 ** frac.length; const g = (x, y) => (y ? g(y, x % y) : x), k = g(top, bot); top /= k; bot /= k; const s = neg ? '−' : ''; if (+whole) { out.push(`${s}${whole} ${top}/${bot}`); if (top === 1 && bot === 2) out.push(`${s}${whole}½`); } out.push(`${s}${+whole * bot + top}/${bot}`); }
      if (unit) { const u = plain(unit); [u].concat(WORDS[u] || []).forEach((w) => out.push(`${t} ${w}`, `${t}${/^[a-z]{3,}/i.test(w) ? ' ' : ''}${w}`)); if (u === 'dollars') out.push(`$${t}`, `$ ${t}`, `S$${t}`); }
      else out.push(`${t} altogether`);
      return out;
    };
    const mount = (sc, lab) => { host.innerHTML = ''; return T[sc.type](host, sc, { lab: lab || {}, changed() {}, submit() {}, quiz: false, subject: 'maths' }); };
    function number(sc, where) {
      n.numbers++;
      const v = sc.answer, seen = new Set();
      forms(v, sc.unit).forEach((f) => {
        if (seen.has(f)) return; seen.add(f); n.typed++;
        const c = mount(sc), inp = host.querySelector('input'); inp.value = f;
        const k = c.ready() ? c.check() : { ok: false, msg: 'not ready' };
        if (!k.ok) bad.push(`${where}: "${f}" is refused, though the answer is ${v}${sc.unit ? ' ' + plain(sc.unit) : ''}${k.retype ? ` (asks: ${k.msg})` : ''}`);
      });
      const tol = sc.tol || 0, off = Math.max(tol * 2.5, Math.abs(v) * 0.07, 0.0001), wrong = [v + off, v - off, v === 0 ? 5 : -v].map((x) => +x.toPrecision(6)).filter((x) => Math.abs(x - v) > tol + 1e-9);
      wrong.forEach((w) => { const c = mount(sc); host.querySelector('input').value = String(w); if (c.check().ok) bad.push(`${where}: ${w} is accepted, though the answer is ${v}`); });
      ['', 'abc', '2,5', '3 × 4', '5 to 7'].forEach((w) => { const c = mount(sc); host.querySelector('input').value = w; if (!c.ready()) return; const k = c.check(); if (!k.retype || k.ok || !k.msg) bad.push(`${where}: "${w}" is marked instead of asked about`); });
      if (sc.unit && plain(sc.unit) !== 'km' && plain(sc.unit) !== 'kg') ['km', 'kg'].forEach((u) => { const c = mount(sc); host.querySelector('input').value = `${v} ${u}`; const k = c.check(); if (!k.retype) bad.push(`${where}: "${v} ${u}" is marked, though the box is in ${plain(sc.unit)}`); });
    }
    const tick = () => new Promise((f) => setTimeout(f, 0));
    async function one(sc, where) {
      const type = sc.type; if (!type || type === 'say' || sc.open || sc.guess || !T[type]) return;
      if (type === 'number') return number(sc, where);
      n.others++;
      let c = mount(sc);
      if (c.reveal) { c.reveal(); await tick(); }
      if (type === 'choice' || type === 'multi') {
        c = mount(sc); (type === 'choice' ? [sc.answer] : sc.answers).forEach((i) => { const o = host.querySelector(`[data-i="${i}"]`); if (o) o.click(); });
        const o = sc.options.map(String); o.forEach((x, i) => { if (o.indexOf(x) !== i) bad.push(`${where}: two options read "${x}"`); });
      }
      const k = c.check(); if (!k || !k.ok) bad.push(`${where} (${type}): the answer it shows is not accepted`);
      // the same thing another way: every set in also must be accepted too
      for (const set of sc.also || []) { c = mount(sc); set.forEach((w) => { const i = sc.bank.findIndex((x, j) => String(x) === String(w) && !host.querySelector(`.q-chip[data-i="${j}"]`).disabled); host.querySelector(`.q-chip[data-i="${i}"]`).click(); }); if (!c.check().ok) bad.push(`${where}: ${JSON.stringify(set)} is refused`); }
      if (c.destroy) try { c.destroy(); } catch (e) {}
    }
    for (const [tid, t] of Object.entries(S.TOPICS)) {
      for (const l of t.lessons) for (let i = 0; i < l.screens.length; i++) await one(l.screens[i], `${tid} ${l.id} ${i + 1}`);
      for (let i = 0; i < (t.quiz || []).length; i++) { await one(t.quiz[i], `${tid} quiz ${i + 1}`); if (t.quiz[i].redraw) for (let d = 0; d < 25; d++) await one(S.fresh(t.quiz[i]), `${tid} quiz ${i + 1}, drawn afresh`); }
      for (const q of t.paper || []) for (let i = 0; i < q.parts.length; i++) if (q.parts[i].type !== 'write') await one(q.parts[i], `${tid} paper ${q.id} ${i + 1}`);
      for (const inv of t.investigations || []) for (let i = 0; i < inv.screens.length; i++) if (inv.screens[i].type === 'number' && typeof inv.screens[i].answer === 'number') await one(inv.screens[i], `${tid} inv:${inv.id} ${i + 1}`);
    }
    for (const x of S.BRIDGES) await one(x, `bridge ${x.id}`);
    host.remove(); return { n, bad: [...new Set(bad)] };
  });
  issues.push(...r.bad);

  /* 3: the player, with real keys and taps */
  const see = (q) => q.evaluate(() => ({ fb: (document.querySelector('.ls-fbwrap') || {}).innerText || '', main: (document.querySelector('.ls-acts .btn.main') || {}).textContent || '', val: (document.querySelector('.ls-ctl input') || {}).value, mark: window.__marks.slice(), foc: document.activeElement && document.activeElement.tagName, dis: (document.querySelector('.ls-acts .btn.main') || {}).disabled }));
  const play = (q, quiz) => q.evaluate((quiz) => {
    window.__marks = []; const view = document.querySelector('#view');
    const num = (a, u, x) => Object.assign({ type: 'number', title: 'A number', ask: 'Type it.', answer: a, unit: u, why: 'The reason.', hint: 'A hint.' }, x);
    Studio.play(view, { subject: 'maths', title: 'Marking', mode: quiz ? 'quiz' : 'lesson', screens: [num(45, '°'), num(12, 'cm'), num(-3), num(7), num(8)], onExit() {}, onDone() {}, onMark: (ok, i) => window.__marks.push([i, ok]) });
  }, quiz);
  const expect = (c, m, more) => { if (!c) issues.push(`${m}: ${JSON.stringify(more)}`); };
  const main = (q) => q.click('.ls-acts .btn.main');
  for (const quiz of [false, true]) {
    const k = quiz ? 'quiz' : 'lesson';
    await play(p, quiz);
    await p.fill('.ls-ctl input', '45°'); await p.press('.ls-ctl input', 'Enter');
    let s = await see(p); expect(/Correct/.test(s.fb) && /reason/.test(s.fb) && s.val === '45°' && s.mark.length === 1 && s.mark[0][1], `${k}: 45° then Enter must be marked right and stay on screen`, s);
    await main(p);
    await p.fill('.ls-ctl input', '12 m'); await p.press('.ls-ctl input', 'Enter');
    s = await see(p); expect(/Not marked yet/.test(s.fb) && /in cm/.test(s.fb) && s.mark.length === 1 && s.foc === 'INPUT' && s.val === '12 m', `${k}: a different unit must be asked about, and use no try`, s);
    await p.press('.ls-ctl input', 'Backspace'); s = await see(p); expect(!/Not marked/.test(s.fb), `${k}: the note must clear as he types`, s);
    await p.fill('.ls-ctl input', '12 cm'); await p.press('.ls-ctl input', 'Enter');
    s = await see(p); expect(/Correct/.test(s.fb) && s.mark.length === 2 && s.mark[1][1], `${k}: after being asked, the right answer must count as first time right`, s);
    await main(p);
    await p.fill('.ls-ctl input', '3'); await p.press('.ls-ctl input', 'Enter');
    s = await see(p);
    if (quiz) expect(/Not this time/.test(s.fb) && /You typed 3\. The answer is −3\./.test(s.fb) && /reason/.test(s.fb), 'quiz: a miss must say what he typed, the answer and the reason', s);
    else {
      expect(/Not yet/.test(s.fb) && /hint/.test(s.fb) && s.main === 'Try again', 'lesson: a miss must stay, with its hint', s);
      await main(p); await p.fill('.ls-ctl input', '4'); await main(p); await p.click('.ls-acts .btn.quiet');
      s = await see(p); expect(/You typed 4\. The answer is −3\./.test(s.fb) && s.val === '−3', 'lesson: Show me must say what he typed', s);
    }
    await main(p);
    // the key held down, so it repeats
    await p.fill('.ls-ctl input', '7'); await p.focus('.ls-ctl input'); await p.keyboard.down('Enter'); await p.keyboard.down('Enter'); await p.keyboard.down('Enter'); await p.keyboard.up('Enter');
    s = await see(p); expect(/Correct/.test(s.fb) && s.val === '7', `${k}: a held Enter key must not run on`, s);
    await main(p);
    await p.click('.q-sign', { force: true, timeout: 800 }).catch(() => {}); // shown only on touch screens
  }
  const f = await open(true); // with fingers: a double tap on Check
  await play(f, true);
  await f.fill('.ls-ctl input', '44'); const box = await (await f.$('.ls-acts .btn.main')).boundingBox();
  await f.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2, { delay: 40 });
  let s = await see(f); expect(/Not this time/.test(s.fb) && s.mark.length === 1, 'a double tap on Check must leave the message up', s);
  await f.waitForTimeout(500); await f.click('.ls-acts .btn.main'); s = await see(f); expect(s.val === '' && !s.fb, 'a tap a moment later must go on', s);

  console.log(JSON.stringify({ checked: r.n, issues, errs }, null, 1));
  await b.close();
  process.exit(issues.length || errs.length ? 1 : 0);
})();
