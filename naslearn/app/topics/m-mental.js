/* NasLearn · Maths · Mental maths (Primary 2, mental calculation)
   Adding and taking away in the head, without the column method: making a ten
   to add ones to a 2 digit number, hopping in tens and hundreds, changing only
   one digit when no regrouping is needed, doubles and near doubles, and quick
   recall of the 2, 3, 4, 5 and 10 times tables from a fact you know.
   m-addsub teaches the column method and m-times what × means; this topic
   does not repeat them.
   Two widgets of its own, registered here:
     mntten   a ten frame and an open number line: tap counters in to make a ten
     mntdots  rows of dots (figure): doubles, near doubles, a times fact split in two */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;

  S.css('m-mental', `
.mnt{display:grid;gap:10px;justify-items:center;width:100%}
.mnt-sum{display:grid;gap:2px;justify-items:center;font:700 26px/1.3 var(--text);min-height:34px;font-variant-numeric:tabular-nums;text-align:center}
.mnt-sum span+span{color:var(--ink2)}
.mnt-svg{width:100%;height:auto;max-width:360px;display:block}
.mnt-svg text{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.mnt-svg .mnt-rod{fill:var(--soft);stroke:var(--subj);stroke-width:1.4}
.mnt-svg .mnt-seg{stroke:var(--subj);stroke-width:.5;opacity:.45}
.mnt-svg .mnt-cell{fill:var(--paper);stroke:var(--line2);stroke-width:1.2}
.mnt-svg .mnt-frame.full .mnt-cell{stroke:var(--subj);stroke-width:1.6}
.mnt-svg .mnt-frame.idle{opacity:.45}
.mnt-svg .mnt-own{fill:var(--subj)}
.mnt-svg .mnt-add{fill:var(--kin)}
.mnt-svg .mnt-axis{stroke:var(--ink);stroke-width:2;stroke-linecap:round}
.mnt-svg .mnt-tick{stroke:var(--ink);stroke-width:1.8}
.mnt-svg .mnt-arc{fill:none;stroke:var(--shu);stroke-width:1.8}
.mnt-svg .mnt-arc-t{fill:var(--shu);font-size:13px}
.mnt-svg .mnt-pin{fill:var(--subj)}
.mnt-svg .mnt-big{font-size:15px;fill:var(--ink)}
.mnt-svg .mnt-brace{fill:none;stroke:var(--ink3);stroke-width:1.5;stroke-linecap:round}
.mnt-svg .mnt-lab{font-size:18px;fill:var(--ink);text-anchor:start}
.mnt-svg .mnt-new{animation:mntIn .26s ease-out both;transform-box:fill-box;transform-origin:center}
@keyframes mntIn{from{opacity:0;transform:scale(.3)}}
.mnt-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:300px;min-height:46px}
.mnt-c{appearance:none;width:46px;height:46px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);display:grid;place-items:center;padding:0;cursor:pointer;touch-action:manipulation}
.mnt-c i{display:block;width:30px;height:30px;border-radius:50%;background:var(--kin)}
.mnt-c:active{transform:scale(.94)}
.mnt-c.gone{border-style:dashed;cursor:default}
.mnt-c.gone i{visibility:hidden}
.mnt-c:disabled{cursor:default;transform:none}
.mnt-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mnt-btn{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:10px;min-height:46px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.mnt-btn:active{transform:scale(.96)}
.mnt-btn:disabled{opacity:.35;pointer-events:none}
.mnt-ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px;width:100%;max-width:340px}
.mnt-col{display:grid;justify-items:center;gap:4px}
.mnt-col .nw-ctl{flex-wrap:nowrap;gap:6px}
.mnt-lab2{font:700 15px var(--text);color:var(--ink2);text-align:center}
.mnt-n{font:700 24px var(--text);min-width:34px;text-align:center}
`);

  /* ---------- helpers ---------- */
  const NB = ' ';
  const sumOf = (x, op, y, z) => `${x}${NB}${op}${NB}${y}${z == null ? '' : `${NB}=${NB}${z}`}`;
  const plural = (n, one, many) => (n === 1 ? one : many);
  const motion = () => !S.reducedMotion();

  /* ---------- mntten: make a ten ----------
     A 2 digit number shown as tens rods and a ten frame of its ones, with a second
     ten frame for the next ten, and an open number line under them. She taps the
     gold counters to put them in; the first ones fill the ten frame, the rest
     start the next ten, and the number line shows the two hops.
     cfg: a (the 2 digit number), b (the ones to add, 1 to 9), stop: 'ten' (marked
          right when the ten frame is just full), placed (counters already in, or
          'all'), static (a picture). In Play (ctx.free) steppers change a and b.
     Marked right when every counter is in, or with stop 'ten', when the frame is full. */
  S.widget('mntten', (host, cfg, ctx) => {
    const live = !cfg.static;
    const free = live && !!ctx.free;
    const marked = live && !ctx.figure && !ctx.free;
    let a = cfg.a || 38, b = cfg.b || 5;
    let placed = 0, locked = false, touched = false, fresh = false, said = '';
    const gaps = () => 10 - (a % 10);
    const tenAt = () => a + gaps();
    const want = () => (cfg.stop === 'ten' ? Math.min(b, gaps()) : b);
    placed = cfg.placed === 'all' ? b : Math.min(b, cfg.placed || 0);

    const stepper = (k, label) => `<div class="mnt-col"><span class="mnt-lab2">${label}</span><div class="nw-ctl"><button class="nw-step" type="button" data-k="${k}" data-d="-1" aria-label="${label}: one less">−</button><b class="mnt-n" data-n="${k}"></b><button class="nw-step" type="button" data-k="${k}" data-d="1" aria-label="${label}: one more">+</button></div></div>`;
    const w = el('div', 'mnt');
    w.innerHTML = `<div class="mnt-sum" aria-live="polite"></div>
      <svg class="mnt-svg" viewBox="0 0 340 152" role="img"></svg>
      ${live ? '<div class="mnt-tray" role="group" aria-label="Counters to add"></div><div class="mnt-acts"><button class="mnt-btn" type="button" data-out>Take one out</button></div>' : ''}
      ${free ? `<div class="mnt-ctl">${stepper('a', 'Start with')}${stepper('b', 'Add')}</div>` : ''}
      ${live ? '<div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), sumEl = w.querySelector('.mnt-sum'), tray = w.querySelector('.mnt-tray'), note = w.querySelector('.nw-note');

    function sumLines() {
      const g = gaps(), ten = tenAt(), cur = a + placed;
      if (!placed) return [sumOf(a, '+', b)];
      if (placed <= g) return [sumOf(a, '+', placed, cur)];
      return [sumOf(a, '+', g, ten), sumOf(ten, '+', placed - g, cur)];
    }
    function words() {
      const g = gaps(), ten = tenAt(), cur = a + placed, left = b - placed;
      if (!placed) return 'Tap a counter to put it in the ten frame.';
      if (!left) {
        if (b > g) return `All in. ${g} made the ten, then ${b - g} more: ${sumOf(a, '+', b, a + b)}.`;
        if (b === g) return `All in. They fill the ten frame exactly: ${sumOf(a, '+', b, a + b)}.`;
        return `All in: ${sumOf(a, '+', b, a + b)}. No new ten this time.`;
      }
      if (placed < g) return `${sumOf(a, '+', placed, cur)}. ${g - placed} more ${plural(g - placed, 'fills', 'fill')} the ten frame.`;
      if (placed === g) return `The ten frame is full: ${ten}. ${left} ${plural(left, 'counter', 'counters')} left to add.`;
      return `${sumOf(ten, '+', placed - g, cur)}. ${left} left to add.`;
    }

    function frame(x0, y0, own, add, cls, label, newAt) {
      const c = 21;
      let s = `<g class="mnt-frame ${cls}">`;
      for (let i = 0; i < 10; i++) {
        const x = x0 + (i % 5) * c, y = y0 + Math.floor(i / 5) * c;
        s += `<rect class="mnt-cell" x="${x}" y="${y}" width="${c}" height="${c}"/>`;
        if (i < own + add) s += `<circle class="${i < own ? 'mnt-own' : 'mnt-add'}${i === newAt && motion() ? ' mnt-new' : ''}" cx="${x + c / 2}" cy="${y + c / 2}" r="7.2"/>`;
      }
      s += `</g>`;
      if (label != null) s += `<text x="${x0 + 52.5}" y="${y0 + 2 * c + 17}">${label}</text>`;
      return s;
    }

    function paint() {
      const g = gaps(), ten = tenAt(), cur = a + placed, own = a % 10, tens = Math.floor(a / 10);
      const inOne = Math.min(placed, g), inTwo = Math.max(0, placed - g);
      const top = 8;
      let s = '';
      // tens rods
      const rw = 8, rg = 3, rh = 42, rodsW = tens * (rw + rg) - rg, rx0 = 52 - rodsW / 2;
      for (let i = 0; i < tens; i++) {
        const x = rx0 + i * (rw + rg);
        s += `<rect class="mnt-rod" x="${x}" y="${top}" width="${rw}" height="${rh}" rx="1.5"/>`;
        for (let q = 1; q < 10; q++) s += `<line class="mnt-seg" x1="${x}" y1="${top + (rh * q) / 10}" x2="${x + rw}" y2="${top + (rh * q) / 10}"/>`;
      }
      s += `<text x="52" y="${top + rh + 17}">${tens * 10}</text>`;
      // two ten frames: the ones of a, then the next ten
      const newOne = fresh && placed > 0 && placed <= g ? own + placed - 1 : -1;
      const newTwo = fresh && placed > g ? placed - g - 1 : -1;
      s += frame(110, top, own, inOne, own + inOne === 10 ? 'full' : '', own + inOne, newOne);
      s += frame(226, top, 0, inTwo, inTwo ? '' : 'idle', inTwo ? inTwo : null, newTwo);
      // the open number line
      const Y = 124, X = (v) => 34 + ((v - a) / b) * 272;
      s += `<line class="mnt-axis" x1="12" y1="${Y}" x2="328" y2="${Y}"/>`;
      const tick = (v, big) => `<line class="mnt-tick" x1="${X(v)}" y1="${Y - 8}" x2="${X(v)}" y2="${Y + 8}"/><text class="${big ? 'mnt-big' : ''}" x="${X(v)}" y="${Y + 24}">${v}</text>`;
      const arc = (u, v, lab) => {
        const xa = X(u), xb = X(v), h = S.clamp(18 + (xb - xa) * 0.22, 24, 50);
        return `<path class="mnt-arc" d="M${xa} ${Y - 3} Q${(xa + xb) / 2} ${Y - h} ${xb} ${Y - 3}"/><text class="mnt-arc-t" x="${(xa + xb) / 2}" y="${Y - h / 2 - 8}">${lab}</text>`;
      };
      if (placed) {
        const firstTo = Math.min(cur, ten);
        s += arc(a, firstTo, `+${firstTo - a}`);
        if (cur > ten) s += arc(ten, cur, `+${cur - ten}`);
      }
      s += tick(a);
      if (placed && cur >= ten) s += tick(ten, cur === ten);
      if (placed && cur !== ten) s += tick(cur, true);
      if (placed) s += `<circle class="mnt-pin" cx="${X(cur)}" cy="${Y}" r="5"/>`;
      // a picture of the start has nothing on the line yet: show only the frames
      sv.setAttribute('viewBox', !live && !placed ? '0 0 340 76' : '0 0 340 152');
      sv.innerHTML = !live && !placed ? s.slice(0, s.indexOf('<line class="mnt-axis"')) : s;
      sv.setAttribute('aria-label', `${tens} ${plural(tens, 'ten', 'tens')}, a ten frame with ${own + inOne} in it${inTwo ? `, and ${inTwo} in the next ten frame` : ''}. A number line from ${a}${placed ? ` to ${cur}` : ''}.`);
      sumEl.innerHTML = sumLines().map((t) => `<span>${t}</span>`).join('');
      if (tray) {
        tray.innerHTML = Array.from({ length: b }, (_, i) => (i < placed
          ? '<button class="mnt-c gone" type="button" disabled aria-label="This counter is in the ten frame"><i></i></button>'
          : `<button class="mnt-c" type="button" data-c ${locked ? 'disabled' : ''} aria-label="A counter: put it in"><i></i></button>`)).join('');
      }
      const out = w.querySelector('[data-out]'); if (out) out.disabled = locked || placed === 0;
      w.querySelectorAll('[data-n]').forEach((n) => { n.textContent = n.dataset.n === 'a' ? a : b; });
      w.querySelectorAll('[data-k]').forEach((x) => {
        const v = x.dataset.k === 'a' ? a : b, lo = x.dataset.k === 'a' ? 11 : 1, hi = x.dataset.k === 'a' ? 89 : 9;
        x.disabled = locked || (+x.dataset.d < 0 ? v <= lo : v >= hi);
      });
      fresh = false;
    }
    const tell = (t, bad) => { said = t; if (note) { note.textContent = t; note.classList.toggle('bad', !!bad); } };

    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        if (ev.target.closest('[data-c]')) {
          if (placed >= b) return;
          placed++; touched = true; fresh = true; S.sfx('tap');
          paint(); tell(words()); ctx.changed(); return;
        }
        if (ev.target.closest('[data-out]')) {
          if (!placed) return;
          placed--; touched = true; S.sfx('tap');
          paint(); tell(placed ? `Took one out. ${words()}` : 'Took one out. The counters are all back.'); ctx.changed(); return;
        }
        const st = ev.target.closest('[data-k]');
        if (st) {
          const d = +st.dataset.d;
          if (st.dataset.k === 'a') a = S.clamp(a + d, 11, 89); else b = S.clamp(b + d, 1, 9);
          placed = 0; S.sfx('tap');
          paint(); tell(`Now ${sumOf(a, '+', b)}. Tap a counter to put it in.`); ctx.changed();
        }
      });
    }
    paint();
    if (live) tell(placed ? words() : 'Tap a counter to put it in the ten frame.');

    return {
      speak: () => `${sumLines().join('. ')}. ${said}`,
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        const g = gaps();
        if (cfg.stop === 'ten') {
          if (placed === Math.min(b, g)) return { ok: true };
          if (placed < g) return { ok: false, msg: `There ${plural(g - placed, 'is', 'are')} still ${g - placed} empty ${plural(g - placed, 'space', 'spaces')} in the ten frame.` };
          return { ok: false, msg: 'That goes past the ten. Take some out, so that the ten frame is just full.' };
        }
        if (placed === b) return { ok: true };
        return { ok: false, msg: `${b - placed} ${plural(b - placed, 'counter is', 'counters are')} still to go in.` };
      },
      retry() { paint(); tell(words()); },
      reveal() { placed = want(); touched = true; paint(); tell(words()); },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- mntdots: rows of dots (a figure) ----------
     cfg: rows [7, 8] (dots in each row), odd (dots past the length of the first
          row are gold: the one more of a near double), split (a gap after this
          many rows), labels ['2 × 4 = 8', '3 × 4 = 12'] (one for each part), alt */
  S.widget('mntdots', (host, cfg) => {
    const rows = cfg.rows || [5, 5];
    const base = rows[0], cell = 28, r = 10.5;
    const maxC = Math.max(...rows), labels = cfg.labels || [];
    const split = cfg.split || 0, gapY = split ? 16 : 0;
    const dotsW = maxC * cell, labW = labels.length ? 140 : 0;
    const x0 = Math.max(6, (340 - dotsW - labW) / 2);
    let s = '', y = 6;
    const partTop = [y], partEnd = [];
    rows.forEach((n, i) => {
      if (split && i === split) { partEnd.push(y); y += gapY; partTop.push(y); }
      for (let c = 0; c < n; c++) s += `<circle class="${cfg.odd && c >= base ? 'mnt-add' : 'mnt-own'}" cx="${x0 + c * cell + cell / 2}" cy="${y + cell / 2}" r="${r}"/>`;
      y += cell;
    });
    partEnd.push(y);
    if (labels.length) {
      const bx = x0 + dotsW + 8;
      partTop.forEach((t, k) => {
        if (!labels[k]) return;
        const t0 = t + 3, t1 = partEnd[k] - 3, mid = (t0 + t1) / 2;
        s += `<path class="mnt-brace" d="M${bx} ${t0} q6 0 6 6 V${mid - 4} l5 4 l-5 4 V${t1 - 6} q0 6 -6 6"/>`;
        s += `<text class="mnt-lab" x="${bx + 18}" y="${mid + 6}">${labels[k]}</text>`;
      });
    }
    const H = y + 6;
    const box = el('div', 'mnt');
    box.innerHTML = `<svg class="mnt-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${cfg.alt || `${rows.length} rows of dots, with ${rows.join(', ')} dots`}">${s}</svg>`;
    host.appendChild(box);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- the topic ---------- */
  const M = '−';
  const ten = (a, b, more) => Object.assign({ type: 'mntten', a, b, static: true }, more || {});
  const dots = (rows, more) => Object.assign({ type: 'mntdots', rows }, more || {});

  /** Keep a sum such as 38 + 5 = 43 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'mode', 'lesson', 'glyph', 'answers', 'bank', 'stop', 'op']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, ' $1 ');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-mental', subject: 'maths', title: 'Mental maths',
    unit: 'Whole numbers',
    blurb: 'Add and take away in your head, without columns. Make a ten, hop in tens and hundreds, change just one digit, and use doubles and facts you know.',
    badge: { name: 'Quick thinker', glyph: 'plus' },
    lessons: [
      {
        id: 'ten', title: 'Make a ten', mins: 5,
        goal: 'Add a 1 digit number to a 2 digit number by making the next ten first.',
        screens: [
          { type: 'widget', text: 'Here is 38 + 5. The ten frame holds the 8 ones of 38.', ask: 'Tap the 5 gold counters to put them in.',
            widget: { type: 'mntten', a: 38, b: 5 },
            hint: 'Tap each gold counter. Watch the ten frame fill up first.',
            why: '2 counters fill the ten frame: 38 + 2 = 40. Then 3 more: 40 + 3 = 43.' },
          { type: 'say', title: 'Make a ten',
            text: `This is how to ${term('make a ten')}. Add just enough to reach 40: 38 + 2 = 40. Then add what is left: 40 + 3 = 43.`,
            fig: ten(38, 5, { placed: 'all' }) },
          { type: 'choice', fig: ten(47, 5),
            ask: '47 + 5. How many more does 47 need to make 50?', options: ['3', '5', '7'], answer: 0, cols: true,
            wrong: { 1: 'Adding all 5 goes past 50. Count the empty spaces in the ten frame.', 2: '7 is how many ones 47 has. How many spaces are still empty?' },
            hint: 'Count the empty spaces in the ten frame.',
            why: 'The ten frame has 3 empty spaces, so 47 + 3 = 50.' },
          { type: 'fill', mathy: true, text: `Split the 5 into 3 and 2. That is a ${term('number bond')}. The 3 makes 47 up to 50.`,
            ask: 'What comes next?', template: '50 + {0} = {1}', bank: ['2', '3', '52', '53'], answers: ['2', '52'],
            wrong: { 3: 'The 3 went into making 50. What is left of the 5?', 53: '53 adds 3 again. Only 2 of the 5 are left.' },
            hint: 'The 3 is used up making 50. How much of the 5 is left to add?',
            why: '5 is 3 and 2. 47 + 3 = 50, then 50 + 2 = 52.' },
          { type: 'widget', text: 'Here is 56 + 7.', ask: 'Put in just enough counters to fill the ten frame.',
            widget: { type: 'mntten', a: 56, b: 7, stop: 'ten' },
            hint: 'Count the empty spaces first. Then put in that many.',
            why: '4 counters fill the ten: 56 + 4 = 60. The other 3 make 63.' },
          { type: 'number', ask: '68 + 5 = ?', answer: 73,
            wrong: { 63: 'The ones went past 10, so there is a new ten. Start with 68 + 2.', 613: '13 ones is 1 ten and 3 ones. Can adding 5 make a number in the hundreds?', 72: 'That is one too few. Did you count 68 as one of the 5? Start counting at 69.' },
            hint: 'How many does 68 need to make 70? Then add what is left.',
            why: '68 + 2 = 70, then 70 + 3 = 73.' },
          { type: 'choice', text: 'Tom says 47 + 6 = 43.', ask: 'Is he right?',
            options: ['No, it is 53', 'Yes, because 7 + 6 = 13, so write 3', 'No, it is 413'], answer: 0,
            wrong: { 1: '13 is 1 ten and 3 ones. Where does that ten go?', 2: '413 is more than 400. Can adding 6 make that big a jump?' },
            hint: 'Make a ten first. How many does 47 need to make 50?',
            why: '47 + 3 = 50, then 50 + 3 = 53. Tom forgot that the ones made a new ten.' },
          { type: 'number', text: 'Siti has 29 shells. She finds 4 more.', ask: 'How many shells does she have now?', answer: 33,
            wrong: { 23: 'The ones went past 10. 29 needs just 1 to make 30 first.', 213: '13 ones is 1 ten and 3 ones. The ten goes with the other tens.', 32: 'That is one too few. Did you count 29 as one of the 4?' },
            hint: 'How many does 29 need to make 30?',
            why: '29 + 1 = 30, then 30 + 3 = 33. Siti has 33 shells.' },
          { type: 'choice', ask: 'Which first step makes a ten for 85 + 7?', options: ['85 + 5 = 90', '85 + 2 = 87', '80 + 7 = 87'], answer: 0,
            wrong: { 1: '87 is not a ten. Which step lands on a number that ends in 0?', 2: 'That leaves out the 5 ones in 85.' },
            hint: 'Which step lands on a number that ends in 0?',
            why: '85 + 5 = 90 makes a ten. 2 of the 7 are left: 90 + 2 = 92.' },
        ],
        takeaways: ['To add a small number, make the next ten first.', '38 + 5: first 38 + 2 = 40, then 40 + 3 = 43.', 'When the ones go past 10, the tens digit goes up by 1.'],
        say: { prompt: 'In your own words: how do you work out 38 + 5 in your head?', ref: '38 needs 2 more to make 40. 5 is 2 and 3. So 38 + 2 = 40, then 40 + 3 = 43.' },
      },
      {
        id: 'hop', title: 'Hopping in tens and hundreds', mins: 5,
        goal: 'Add and take away tens and hundreds in hops, without counting in ones.',
        screens: [
          { type: 'widget', text: 'Start on 46. Hop on in tens.', ask: 'Show 46 + 30.',
            widget: { type: 'numline', from: 40, to: 100, step: 10, major: 10, start: 46, target: 76, hops: [10], back: true },
            hint: '30 is 3 tens. How many hops of 10 is that?',
            why: '46, 56, 66, 76. Three hops of 10 add 30, so 46 + 30 = 76.' },
          { type: 'say', title: 'A hop of ten',
            text: 'Counting on in ones from 46 to 76 takes 30 counts. Three hops of 10 take just 3. Each hop of 10 adds 1 ten.',
            fig: { type: 'numline', static: true, from: 40, to: 100, step: 10, major: 10, jumps: { from: 46, by: 10, count: 3 }, marks: [46, 76], hideMarks: true } },
          { type: 'number', ask: '23 + 50 = ?', answer: 73,
            wrong: { 28: 'That adds 5 ones. 50 is 5 tens, so hop on in tens.', 63: 'That is one hop short. Did you count 23 as a hop? The first hop lands on 33.', 523: 'That puts a 5 in front. 50 is 5 tens, not 5 hundreds.' },
            hint: '50 is 5 tens. Hop on 5 tens from 23.',
            why: '33, 43, 53, 63, 73. Five hops of 10 add 50, so 23 + 50 = 73.' },
          { type: 'widget', text: 'Now hop back to take away.', ask: `Show 72 ${M} 40.`,
            widget: { type: 'numline', from: 20, to: 80, step: 10, major: 10, start: 72, target: 32, hops: [10], back: true },
            hint: '40 is 4 tens. Hop back 4 times.',
            why: `72, 62, 52, 42, 32. Four hops back of 10 take away 40, so 72 ${M} 40 = 32.` },
          { type: 'number', ask: `85 ${M} 30 = ?`, answer: 55,
            wrong: { 82: '82 takes away 3 ones. 30 is 3 tens.', 115: 'That adds 30. Taking away hops back.', 65: 'That is only 2 hops back. 30 is 3 tens.' },
            hint: 'Hop back 3 tens from 85.',
            why: `75, 65, 55. Three hops back of 10, so 85 ${M} 30 = 55.` },
          { type: 'widget', text: '300 + 456 is the same as 456 + 300. Start on the bigger number.', ask: 'Start on 456. Show 300 + 456.',
            widget: { type: 'numline', from: 400, to: 800, step: 50, major: 100, start: 456, target: 756, hops: [100], back: true },
            hint: '300 is 3 hundreds. How many hops of 100 is that?',
            why: '456, 556, 656, 756. Three hops of 100, so 300 + 456 = 756.' },
          { type: 'widget', ask: `Show 780 ${M} 200.`,
            widget: { type: 'numline', from: 500, to: 800, step: 50, major: 100, start: 780, target: 580, hops: [100], back: true },
            hint: '200 is 2 hundreds. Hop back 2 times.',
            why: `780, 680, 580. Two hops back of 100, so 780 ${M} 200 = 580.` },
          { type: 'choice', ask: 'Which is the quickest way to work out 254 + 300?', options: ['3 hops of 100', '30 hops of 10', '300 hops of 1'], answer: 0,
            wrong: { 1: '30 hops of 10 do add 300, but that is a lot of hops. Is there a bigger hop?', 2: 'That adds 300, but it would take a very long time. Is there a bigger hop?' },
            hint: 'How many hundreds are in 300?',
            why: '300 is 3 hundreds, so 3 hops of 100: 354, 454, 554.' },
          { type: 'number', text: 'Ali has 65 stickers. He buys 3 packets of stickers, with 10 stickers in each packet.', ask: 'How many stickers does he have now?', answer: 95,
            wrong: { 68: 'That adds 3 stickers. Each packet has 10.', 85: 'That is only 2 packets. He buys 3.', 395: 'That adds 3 hundreds. 3 packets of 10 is 3 tens.' },
            hint: '3 packets of 10 is 3 tens. Hop on 3 tens from 65.',
            why: '75, 85, 95. 65 + 30 = 95, so Ali has 95 stickers.' },
        ],
        takeaways: ['A hop of 10 is quicker than 10 hops of 1.', '46 + 30 is three hops of 10: 56, 66, 76.', `Hop back to take away: 780 ${M} 200 is 680, then 580.`],
        say: { prompt: 'In your own words: what is a quick way to work out 46 + 30?', ref: '30 is 3 tens, so hop on 3 tens from 46: 56, 66, 76. So 46 + 30 = 76.' },
      },
      {
        id: 'digit', title: 'Only one digit changes', mins: 5,
        goal: 'Add or take away ones, tens or hundreds by changing just the right digit.',
        screens: [
          { type: 'widget', text: 'Here is 452.', ask: 'Add 40 with the blocks.',
            widget: { type: 'blocks', start: { h: 4, t: 5, o: 2 }, target: 492 },
            hint: '40 is 4 tens. Use + under the tens.',
            why: '4 more tens: 452 becomes 492. Only the tens digit changed.' },
          { type: 'say', title: 'Only one digit changes',
            text: '40 is 4 tens, so only the tens digit changes: 5 tens become 9 tens. The hundreds and the ones stay the same.',
            fig: { type: 'pv', rows: [452, 492], hl: 't' } },
          { type: 'sort', text: 'No regrouping is needed in these sums.', ask: 'Which digit changes in each sum?', bins: ['Tens', 'Hundreds'],
            items: [['452 + 40', 0], ['452 + 400', 1], ['316 + 50', 0], ['316 + 500', 1], ['207 + 20', 0], ['207 + 200', 1]],
            hint: 'Look at what is added. Is it tens, like 40, or hundreds, like 400?',
            why: 'Adding tens changes the tens digit. Adding hundreds changes the hundreds digit.' },
          { type: 'choice', text: 'Ben says 452 + 40 = 852.', fig: { type: 'pv', rows: [452, 852], hl: 'h' },
            ask: 'What did Ben do?', options: ['He changed the hundreds digit, not the tens', 'He changed the ones digit', 'Nothing: he is right'], answer: 0,
            wrong: { 1: 'Look at the chart. Which digit is different in 852?', 2: '40 is 4 tens. Which digit should change? Is that the one Ben changed?' },
            hint: 'Look at the chart. Which digit did Ben change?',
            why: 'Ben added 4 to the hundreds, which adds 400. 40 is 4 tens, so the tens digit should change: 452 + 40 = 492.' },
          { type: 'number', ask: '452 + 300 = ?', answer: 752,
            wrong: { 482: 'That adds 3 tens. 300 is 3 hundreds.', 455: 'That adds 3 ones. 300 is 3 hundreds.' },
            hint: '300 is 3 hundreds. Which digit changes?',
            why: '300 is 3 hundreds. 4 hundreds and 3 hundreds make 7 hundreds: 752.' },
          { type: 'widget', text: 'Here is 786.', ask: `Take away 50 with the blocks.`,
            widget: { type: 'blocks', start: { h: 7, t: 8, o: 6 }, target: 736 },
            hint: '50 is 5 tens. Use − under the tens.',
            why: `5 fewer tens: 786 becomes 736. Only the tens digit changed.` },
          { type: 'number', ask: `659 ${M} 4 = ?`, answer: 655,
            wrong: { 619: 'That takes away 4 tens. 4 is just 4 ones.', 259: 'That takes away 4 hundreds. 4 is just 4 ones.', 663: 'That adds 4. Taking away makes the number smaller.' },
            hint: '4 is 4 ones. Which digit changes?',
            why: `9 ones take away 4 ones leave 5 ones. 659 ${M} 4 = 655.` },
          { type: 'fill', mathy: true, text: 'Something was added to 234.', ask: 'What was added?',
            template: '234 + {0} = 274', bank: ['4', '40', '400'], answers: ['40'],
            wrong: { 4: '234 + 4 is 238. Which digit changed from 234 to 274?', 400: '234 + 400 is 634. Which digit changed from 234 to 274?' },
            hint: 'Compare 234 and 274. Which digit is different?',
            why: 'Only the tens digit changed, from 3 to 7. That is 4 tens: 234 + 40 = 274.' },
          { type: 'number', text: 'A book has 365 pages. Siti has read 200 pages.', ask: 'How many pages are left?', answer: 165,
            wrong: { 345: 'That takes away 2 tens. 200 is 2 hundreds.', 363: 'That takes away 2 ones. 200 is 2 hundreds.', 565: 'That adds 200. The pages left means take away.' },
            hint: `Work out 365 ${M} 200. Which digit changes?`,
            why: `200 is 2 hundreds. 3 hundreds take away 2 hundreds leave 1 hundred: 365 ${M} 200 = 165.` },
        ],
        takeaways: ['When no regrouping is needed, adding or taking away tens changes only the tens digit.', 'Adding or taking away hundreds changes only the hundreds digit.', 'Match the place: 40 is 4 tens, so 452 + 40 = 492, not 852.'],
        say: { prompt: 'In your own words: why is 452 + 40 not 852?', ref: '40 is 4 tens, so only the tens digit changes: 452 + 40 = 492. 852 adds 4 hundreds instead.' },
      },
      {
        id: 'facts', title: 'Doubles and quick facts', mins: 5,
        goal: 'Know the doubles, use them for near doubles, and find a times fact from one you know.',
        screens: [
          { type: 'choice', text: 'Two rows of 6.', fig: dots([6, 6]),
            ask: '6 + 6 = ?', options: ['12', '13', '66'], answer: 0, cols: true, big: true,
            wrong: { 1: 'That is one too many. Count the dots in each row again.', 2: '66 puts the two 6s side by side. Add them: 6 and 6 more.' },
            hint: 'Count the first row, then count on along the second.',
            why: '6 and 6 more make 12. 6 + 6 = 12.' },
          { type: 'say', title: 'Doubles',
            text: `6 + 6 is a ${term('double')}: a number added to itself. Doubles are worth knowing by heart, because they help with other sums.`,
            fig: dots([8, 8], { alt: 'Two rows of 8 dots' }) },
          { type: 'fill', mathy: true, ask: 'Fill in the doubles.',
            template: '7 + 7 = {0} and 9 + 9 = {1}', bank: ['14', '18', '16', '77'], answers: ['14', '18'],
            wrong: { 77: '77 writes the 7 twice. Double 7 means 7 + 7.', 16: '16 is double 8. Check which number is doubled.' },
            hint: 'Double 7 is 7 and 7 more. Double 9 is 9 and 9 more.',
            why: '7 + 7 = 14 and 9 + 9 = 18.' },
          { type: 'choice', text: `7 + 8 is a ${term('near double')}. The second row has one more dot.`, fig: dots([7, 8], { odd: true, alt: 'A row of 7 dots, and a row of 8 dots with the last one gold' }),
            ask: '7 + 7 = 14. So what is 7 + 8?', options: ['14', '15', '16'], answer: 1, cols: true, big: true,
            wrong: { 0: '14 is 7 + 7. Look at the gold dot: there is one more.', 2: '16 is double 8. 7 is one less than 8.' },
            hint: 'Start from 7 + 7. The gold dot is one more.',
            why: '7 + 8 is one more than 7 + 7. 14 and 1 more is 15.' },
          { type: 'number', ask: '6 + 7 = ?', answer: 13,
            wrong: { 12: 'That is double 6. 7 is one more than 6.', 14: 'That is double 7. 6 is one less than 7.', 67: '67 puts the digits side by side. Add them.' },
            hint: 'Find a double you know, then one more.',
            why: 'Double 6 is 12, and one more is 13. So 6 + 7 = 13.' },
          { type: 'choice', text: 'Here are 5 rows of 4, split into 2 rows and 3 rows.',
            fig: dots([4, 4, 4, 4, 4], { split: 2, labels: ['2 × 4 = 8', '3 × 4 = 12'], alt: '5 rows of 4 dots, split into 2 rows and 3 rows' }),
            ask: 'So what is 5 × 4?', options: ['9', '12', '20'], answer: 2, cols: true, big: true,
            wrong: { 0: '9 is 5 + 4. 5 × 4 means 5 rows of 4.', 1: '12 is only the bottom 3 rows. Add the top 2 rows too.' },
            hint: 'Add the two parts: 8 and 12.',
            why: '2 rows of 4 make 8, and 3 rows of 4 make 12. 8 + 12 = 20, so 5 × 4 = 20.' },
          { type: 'say', title: 'Use a fact you know',
            text: 'You do not need to count every dot. Start from a fact you know that is close. Then add a row, or take one away.',
            fig: dots([3, 3, 3, 3, 3, 3], { split: 5, labels: ['5 × 3 = 15', '1 more row'], alt: '6 rows of 3 dots: 5 rows, then 1 more row' }) },
          { type: 'number', text: 'You know 5 × 3 = 15.', ask: 'What is 6 × 3?', answer: 18,
            fig: { type: 'numline', static: true, from: 0, to: 21, step: 1, major: 3, hideLabels: [18, 21], jumps: { from: 0, by: 3, count: 5 } },
            wrong: { 16: 'That adds 1. One more group of 3 adds 3.', 21: 'That is 7 groups of 3. 6 is just one more group than 5.', 12: 'That is one group fewer. 6 groups is one more than 5 groups.' },
            hint: 'Start from 15. One more group of 3 is one more hop.',
            why: '6 × 3 is one more group of 3 than 5 × 3. 15 + 3 = 18.' },
          { type: 'number', text: 'Socks come in pairs: 2 socks in each pair.', ask: 'How many socks are in 9 pairs?', answer: 18,
            wrong: { 11: '11 is 9 + 2. Each of the 9 pairs has 2 socks.', 16: 'That is 8 pairs. Count one more pair.', 99: '99 writes the 9 twice. Double 9 means 9 + 9.' },
            hint: '9 pairs is 9 × 2. That is the same as double 9.',
            why: '9 × 2 is double 9. 9 + 9 = 18 socks.' },
        ],
        takeaways: ['A double is a number added to itself: 7 + 7 = 14.', 'A near double is one more than a double: 7 + 8 = 15.', 'Use a fact you know: 5 × 4 is 2 × 4 and 3 × 4, so 8 + 12 = 20.'],
        say: { prompt: 'In your own words: how can 7 + 7 help you work out 7 + 8?', ref: '7 + 7 = 14, and 8 is one more than 7. So 7 + 8 is one more than 14, which is 15.' },
      },
    ],
    keyIdeas: [
      { id: 'ten', text: 'To add a small number, <b>make a ten</b> first. 38 + 5: 38 + 2 = 40, then 40 + 3 = 43.', say: 'How do you add 5 to 38 in your head?',
        fig: ten(38, 5, { placed: 'all' }) },
      { id: 'hop', text: 'A <b>hop of ten</b> is quicker than ten hops of one. 46 + 30 is three hops of 10: 56, 66, 76.', say: 'What is a quick way to add 30?' },
      { id: 'digit', text: `When no regrouping is needed, adding tens changes <b>only the tens digit</b>. 452 + 40 = 492.`, say: 'Which digit changes when you add 40 to 452?' },
      { id: 'place', text: `<b>Match the place.</b> 40 is 4 tens, so change the tens. 200 is 2 hundreds, so change the hundreds: 780 ${M} 200 = 580.`, say: 'Why is 452 + 40 not 852?' },
      { id: 'double', text: 'A <b>double</b> is a number added to itself: 7 + 7 = 14. A near double is one more: 7 + 8 = 15.', say: 'How does 7 + 7 help with 7 + 8?',
        fig: dots([7, 8], { odd: true, alt: 'A row of 7 dots, and a row of 8 dots with the last one gold' }) },
      { id: 'fact', text: '<b>Use a fact you know.</b> 5 × 4 is 2 × 4 and 3 × 4, so 8 + 12 = 20.', say: 'You know 5 × 3 = 15. How can you find 6 × 3?' },
    ],
    glossary: [
      { term: 'mental maths', def: 'Working out a sum in your head, without writing it in columns.' },
      { term: 'number bond', def: 'A number split into two parts. 5 is 2 and 3.' },
      { term: 'make a ten', def: 'Add just enough to reach the next ten, then add the rest. 38 + 2 = 40, then 40 + 3 = 43.' },
      { term: 'ten frame', def: 'A box of 10 spaces, in 2 rows of 5. When every space is full, you have a ten.' },
      { term: 'double', def: 'A number added to itself. Double 7 is 7 + 7 = 14.' },
      { term: 'near double', def: 'One more, or one less, than a double. 7 + 8 is one more than 7 + 7.' },
    ],
    quiz: [
      { type: 'number', lesson: 'ten', ask: '57 + 6 = ?', answer: 63,
        why: '57 + 3 = 60, then 60 + 3 = 63.' },
      { type: 'choice', lesson: 'ten', ask: 'How many more does 76 need to make 80?', options: ['4', '6', '10'], answer: 0, cols: true,
        why: '76 + 4 = 80. That is the first step when you make a ten.' },
      { type: 'choice', lesson: 'hop', ask: 'Which is the quickest way to work out 37 + 50?', options: ['5 hops of 10', '50 hops of 1', '5 hops of 1'], answer: 0,
        why: '50 is 5 tens, so 5 hops of 10: 47, 57, 67, 77, 87. So 37 + 50 = 87.' },
      { type: 'number', lesson: 'hop', ask: `650 ${M} 300 = ?`, answer: 350,
        why: '300 is 3 hundreds. Hop back 3 hundreds: 550, 450, 350.' },
      { type: 'choice', lesson: 'digit', ask: '432 + 50 = ?', options: ['437', '482', '932'], answer: 1, cols: true,
        why: '50 is 5 tens, so only the tens digit changes: 3 tens and 5 tens make 8 tens. 432 + 50 = 482.' },
      { type: 'number', lesson: 'digit', ask: `869 ${M} 40 = ?`, answer: 829,
        why: `40 is 4 tens. 6 tens take away 4 tens leave 2 tens, so 869 ${M} 40 = 829.` },
      { type: 'number', lesson: 'facts', ask: '8 + 9 = ?', answer: 17,
        why: '8 + 8 = 16, and 9 is one more than 8. So 8 + 9 = 17.' },
      { type: 'choice', lesson: 'facts', ask: '5 × 3 = 15. What is 6 × 3?', options: ['16', '18', '21'], answer: 1, cols: true,
        why: '6 × 3 is one more group of 3 than 5 × 3. 15 + 3 = 18.' },
    ],
    explain: [
      { q: 'Ben says 452 + 40 = 852. Is he right? Tell me why.',
        points: ['No, 452 + 40 is 492.', '40 is 4 tens, so the tens digit changes, from 5 to 9.', 'Ben changed the hundreds digit, which adds 400.'],
        model: 'Ben is not right. 40 is 4 tens, so only the tens digit should change: 5 tens and 4 tens make 9 tens, so the answer is 492. Ben changed the hundreds digit, and that adds 400, not 40.' },
      { q: 'To work out 38 + 5, Mei does 38 + 2 first. Why is that a good first step?',
        points: ['38 + 2 makes 40, a ten.', 'Adding to a ten is easy.', '5 is 2 and 3, so 3 is still left to add.', '40 + 3 = 43.'],
        model: '38 + 2 makes 40, which is a ten. 5 is 2 and 3, so after the 2 there are 3 left. Adding 3 to 40 is easy: 40 + 3 = 43.' },
    ],
    simulate: [
      { title: 'Make a ten', intro: 'Choose a sum. Tap the counters into the ten frame and watch the hops on the line.',
        widget: { type: 'mntten', a: 38, b: 5 },
        prompts: ['Try 29 + 4. How many counters make the ten?', 'Try 45 + 5. What happens to the ten frame?', 'Try 32 + 4. Is there a new ten this time?'] },
      { title: 'Sums in your head', intro: 'Make a ten, hop in tens or hundreds, or change one digit.',
        screens: [
          { type: 'number', ask: '47 + 6 = ?', answer: 53, hint: 'How many does 47 need to make 50?', why: '47 + 3 = 50, then 50 + 3 = 53.' },
          { type: 'number', ask: '59 + 3 = ?', answer: 62, hint: 'How many does 59 need to make 60?', why: '59 + 1 = 60, then 60 + 2 = 62.' },
          { type: 'number', ask: '64 + 30 = ?', answer: 94, hint: '30 is 3 tens. Hop on in tens.', why: '74, 84, 94. So 64 + 30 = 94.' },
          { type: 'number', ask: `91 ${M} 50 = ?`, answer: 41, hint: '50 is 5 tens. Hop back in tens.', why: `81, 71, 61, 51, 41. So 91 ${M} 50 = 41.` },
          { type: 'number', ask: '345 + 4 = ?', answer: 349, hint: '4 is 4 ones. Which digit changes?', why: 'Only the ones digit changes: 5 ones and 4 ones make 9 ones. 349.' },
          { type: 'number', ask: '523 + 40 = ?', answer: 563, hint: '40 is 4 tens. Which digit changes?', why: 'Only the tens digit changes: 2 tens and 4 tens make 6 tens. 563.' },
          { type: 'number', ask: `876 ${M} 300 = ?`, answer: 576, hint: '300 is 3 hundreds. Which digit changes?', why: 'Only the hundreds digit changes: 8 hundreds take away 3 hundreds leave 5 hundreds. 576.' },
          { type: 'number', ask: '200 + 437 = ?', answer: 637, hint: 'Start on 437 and add 2 hundreds.', why: '437 + 200: 4 hundreds and 2 hundreds make 6 hundreds. 637.' },
        ] },
      { title: 'Quick facts', intro: 'Use a double, or a fact you know.',
        screens: [
          { type: 'number', ask: '8 + 8 = ?', answer: 16, hint: 'Double 8 is 8 and 8 more.', why: 'Double 8: 8 + 8 = 16.' },
          { type: 'number', ask: '8 + 9 = ?', answer: 17, hint: 'Start from double 8, then one more.', why: '8 + 8 = 16, and one more is 17.' },
          { type: 'number', ask: '5 + 6 = ?', answer: 11, hint: 'Start from double 5, then one more.', why: '5 + 5 = 10, and one more is 11.' },
          { type: 'number', ask: '6 × 2 = ?', answer: 12, hint: '6 × 2 is double 6.', why: '6 × 2 is double 6: 6 + 6 = 12.' },
          { type: 'number', ask: '4 × 5 = ?', answer: 20, hint: 'Count in 5s, four times.', why: '5, 10, 15, 20. So 4 × 5 = 20.' },
          { type: 'number', ask: '7 × 10 = ?', answer: 70, hint: '7 groups of 10 is 7 tens.', why: '7 tens make 70. So 7 × 10 = 70.' },
          { type: 'number', ask: '9 × 3 = ?', answer: 27, hint: 'You know 10 × 3 = 30. Take away one group of 3.', why: `10 × 3 = 30, and one group fewer is 30 ${M} 3 = 27.` },
          { type: 'number', ask: '6 × 4 = ?', answer: 24, hint: 'You know 5 × 4 = 20. Add one more group of 4.', why: '5 × 4 = 20, and one more group of 4 is 24.' },
        ] },
    ],
  }));
})();
