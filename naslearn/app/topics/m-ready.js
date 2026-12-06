/* NasLearn · Maths · Ready for Primary 2 (a bridge from Primary 1)
   The Primary 1 work Primary 2 builds on, kept inside 100: numbers to 100 as
   tens and ones (counting in tens, reading and writing numerals, before and
   after, greater and smaller); number bonds to 10 and to 20; adding and
   taking away 2 digit numbers, first without regrouping, then with; one step
   story sums with a bar model.
   m-1000 (3 digit numbers), m-addsub (columns past 100) and m-mental (making a
   ten, doubles) carry on from here; this topic does not repeat them.
   Registered here:
     rdybond  a number bond: a whole and two parts; tap a part to move a counter across
     rdyeggs  a drawn scene: an egg box with 10 cups, 4 of them with eggs */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;
  const M = '−';

  S.css('m-ready', `
.rdy{display:grid;gap:10px;justify-items:center;width:100%}
.rdy-box{position:relative;width:100%;max-width:340px;aspect-ratio:340/262}
.rdy-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.rdy-svg .rdy-link{stroke:var(--ink3);stroke-width:2.5;stroke-linecap:round}
.rdy-svg .rdy-wc{fill:var(--soft);stroke:var(--subj);stroke-width:2.5}
.rdy-svg .rdy-pc{fill:var(--paper);stroke:var(--subj);stroke-width:2.5;transition:stroke .2s}
.rdy-svg.right .rdy-pc{stroke:var(--ok);stroke-width:3.5}
.rdy-svg.wrong .rdy-pc{stroke:var(--shu)}
.rdy-svg text{font:700 32px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.rdy-svg .rdy-pn{font-size:27px}
.rdy-svg .rdy-q{fill:var(--shu)}
.rdy-svg .rdy-dot{fill:var(--subj)}
.rdy-svg .rdy-new{animation:rdyIn .26s ease-out both;transform-box:fill-box;transform-origin:center}
@keyframes rdyIn{from{opacity:0;transform:scale(.3)}}
.rdy-hit{position:absolute;appearance:none;border:0;padding:0;margin:0;border-radius:50%;background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.rdy-hit:hover{background:color-mix(in srgb,var(--subj) 6%,transparent)}
.rdy-hit:active{background:color-mix(in srgb,var(--subj) 13%,transparent)}
.rdy-hit:focus-visible{outline:3px solid var(--subj);outline-offset:2px;border-radius:50%}
.rdy-hit:disabled{cursor:default;background:transparent}
.rdy-line{font:700 22px/1.35 var(--text);text-align:center;min-height:30px;font-variant-numeric:tabular-nums}
.rdy-found{font-size:15.5px;color:var(--ink2);text-align:center;max-width:36ch}
.rdy-found:empty{display:none}
.rdy-count{display:grid;justify-items:center;gap:4px}
.rdy-count span{font:700 15px var(--text);color:var(--ink2)}
.rdy-count .nw-ctl{flex-wrap:nowrap}
.rdy-count b{font:700 24px var(--text);min-width:34px;text-align:center}
`);

  /* ---------- rdybond: a number bond ----------
     A whole circle on top, joined to two part circles below. Each part shows its number
     and its counters, in rows of 5.
     cfg: whole (the number of counters, up to 20), start [a, b] (counters in the left and
          the right part), want [a, b] (the bond to make), either (the parts may be the other
          way round), msg (what to say when it is not right yet),
          parts [a, b] with '?' for a missing part, and dots (also draw the counters):
          a picture, with static or as a fig. whole may be '?' in a picture.
     She taps a part to move one counter out of it, into the other part. The line under
     the bond says it: 10 is 7 and 3. Marked right when the parts match want.
     In Play (ctx.free) a stepper changes the whole (2 to 20), nothing is marked, and the
     bonds she has made for that whole are listed. */
  const BOND = { W: 340, H: 262, whole: [170, 50, 44], parts: [[82, 186, 70], [258, 186, 70]] };
  S.widget('rdybond', (host, cfg, ctx) => {
    const live = !cfg.static && !cfg.parts && (!!ctx.free || !ctx.figure);
    const free = live && !!ctx.free;
    const marked = live && !free;
    let whole = cfg.whole == null ? 10 : cfg.whole;
    const start = cfg.start || (typeof whole === 'number' ? [whole, 0] : [0, 0]);
    let L = start[0], R = start[1];
    let touched = false, locked = false, mark = '', fresh = -1, said = '';
    const found = [];
    const pct = (v, of) => `${((v / of) * 100).toFixed(3)}%`;
    const plural = (n, one, many) => (n === 1 ? one : many);

    const w = el('div', 'rdy');
    w.innerHTML = `${free ? '<div class="rdy-count"><span>The whole</span><div class="nw-ctl"><button class="nw-step" type="button" data-w="-1" aria-label="One counter fewer in the whole">−</button><b data-shown></b><button class="nw-step" type="button" data-w="1" aria-label="One more counter in the whole">+</button></div></div>' : ''}
      <div class="rdy-box"><svg class="rdy-svg" viewBox="0 0 ${BOND.W} ${BOND.H}" role="img"></svg>
      ${live ? BOND.parts.map(([x, y, r], k) => `<button class="rdy-hit" type="button" data-p="${k}" style="left:${pct(x - r, BOND.W)};top:${pct(y - r, BOND.H)};width:${pct(2 * r, BOND.W)};height:${pct(2 * r, BOND.H)}"></button>`).join('') : ''}</div>
      ${live || cfg.line ? '<div class="rdy-line" aria-live="polite"></div>' : ''}
      ${free ? '<div class="rdy-found"></div>' : ''}
      ${live ? '<div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), line = w.querySelector('.rdy-line'), note = w.querySelector('.nw-note'), foundEl = w.querySelector('.rdy-found');
    const shown = () => (live ? [L, R] : (cfg.parts || [L, R]));
    const lineText = () => `${whole} is ${L} and ${R}.`;

    function dotsIn(n, cx, cy, newAt) {
      if (typeof n !== 'number' || n <= 0) return '';
      const big = (typeof whole === 'number' ? whole : n) > 10;
      const r = big ? 6 : 8, sp = 2 * r + 5, per = 5;
      const rows = Math.ceil(n / per), top = cy - 12;
      let s = '';
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / per), inRow = Math.min(per, n - row * per), col = i % per;
        const x = cx - ((inRow - 1) * sp) / 2 + col * sp, y = top + r + row * sp;
        s += `<circle class="rdy-dot${i === newAt && !S.reducedMotion() ? ' rdy-new' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
      }
      return rows ? s : '';
    }
    function paint() {
      const [wx, wy, wr] = BOND.whole, vals = shown();
      let s = BOND.parts.map(([x, y]) => `<line class="rdy-link" x1="${wx}" y1="${wy}" x2="${x}" y2="${y}"/>`).join('');
      s += `<circle class="rdy-wc" cx="${wx}" cy="${wy}" r="${wr}"/><text class="${whole === '?' ? 'rdy-q' : ''}" x="${wx}" y="${wy}">${whole}</text>`;
      BOND.parts.forEach(([x, y, r], k) => {
        const v = vals[k], showDots = live || cfg.dots;
        s += `<circle class="rdy-pc" cx="${x}" cy="${y}" r="${r}"/>`;
        s += `<text class="rdy-pn${v === '?' ? ' rdy-q' : ''}" x="${x}" y="${showDots && v !== '?' && v > 0 ? y - 34 : y}">${v}</text>`;
        if (showDots) s += dotsIn(v, x, y, fresh === k ? v - 1 : -1);
      });
      sv.innerHTML = s;
      sv.setAttribute('class', `rdy-svg${mark ? ` ${mark}` : ''}`);
      const say = (v) => (v === '?' ? 'missing' : v);
      sv.setAttribute('aria-label', `A number bond. The whole is ${say(whole)}. The parts are ${say(vals[0])} and ${say(vals[1])}.`);
      if (line) line.textContent = live ? lineText() : `${whole} is ${vals[0]} and ${vals[1]}.`;
      w.querySelectorAll('[data-p]').forEach((b) => {
        const k = +b.dataset.p, n = k ? R : L;
        b.disabled = locked;
        b.setAttribute('aria-label', `${k ? 'Right' : 'Left'} part: ${n} ${plural(n, 'counter', 'counters')}. Tap to move one to the ${k ? 'left' : 'right'} part.`);
      });
      const sh = w.querySelector('[data-shown]'); if (sh) sh.textContent = whole;
      w.querySelectorAll('[data-w]').forEach((b) => { b.disabled = locked || (+b.dataset.w < 0 ? whole <= 2 : whole >= 20); });
      if (foundEl) foundEl.textContent = found.length ? `Bonds for ${whole} you have made: ${found.join(', ')}.` : '';
      fresh = -1;
    }
    const tell = (t, bad) => { said = t; if (note) { note.textContent = t; note.classList.toggle('bad', !!bad); } };
    const keep = () => {
      if (!free) return;
      const t = `${Math.max(L, R)} and ${Math.min(L, R)}`;
      if (!found.includes(t)) found.push(t);
    };

    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const p = ev.target.closest('[data-p]');
        if (p) {
          const k = +p.dataset.p;
          if ((k ? R : L) === 0) { tell(`The ${k ? 'right' : 'left'} part is empty. Tap the ${k ? 'left' : 'right'} part to move counters ${k ? 'back' : 'across'}.`); return; }
          if (k) { R--; L++; } else { L--; R++; }
          touched = true; mark = ''; fresh = k ? 0 : 1; S.sfx('tap'); keep(); paint();
          tell(`You moved 1 counter to the ${k ? 'left' : 'right'} part.`);
          ctx.changed(); return;
        }
        const st = ev.target.closest('[data-w]');
        if (st) {
          const d = +st.dataset.w;
          if (d > 0 && whole < 20) { whole++; L++; tell(`One more counter, in the left part. The whole is now ${whole}.`); }
          else if (d < 0 && whole > 2) { whole--; if (L > 0) L--; else R--; tell(`One counter fewer. The whole is now ${whole}.`); }
          else return;
          found.length = 0; touched = true; mark = ''; S.sfx('tap'); keep(); paint(); ctx.changed();
        }
      });
      // Enter on a part moves a counter; it must not also press Check
      w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    }
    keep();
    paint();
    if (live) tell(free ? 'Tap a part to move one counter across.' : L && R ? 'Tap a part to move one of its counters across.' : `Tap the ${L ? 'left' : 'right'} part to move one counter across.`);

    const want = cfg.want || [L, R];
    return {
      speak: () => `${line ? line.textContent : ''} ${said}`,
      ready: () => !marked || touched,
      check() {
        if (!marked) return { ok: true };
        const ok = (L === want[0] && R === want[1]) || (!!cfg.either && L === want[1] && R === want[0]);
        mark = ok ? 'right' : 'wrong'; paint();
        if (ok) { tell(''); return { ok: true }; }
        if (cfg.msg) return { ok: false, msg: cfg.msg };
        if (cfg.either) return { ok: false, msg: `That shows ${lineText().replace(/\.$/, '')}. Neither part is ${want[0]} yet.` };
        return { ok: false, msg: `That shows ${lineText().replace(/\.$/, '')}. The left part has ${L > want[0] ? 'too many' : 'too few'}.` };
      },
      retry() { mark = ''; paint(); tell('Tap a part to move a counter across.'); },
      reveal() { L = want[0]; R = want[1]; touched = true; mark = 'right'; paint(); tell(''); },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- rdyeggs: an egg box with 10 cups, 4 of them with eggs ---------- */
  S.scene('rdyeggs', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/>
    <rect class="fill" x="28" y="26" width="284" height="126" rx="16"/>
    ${[0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => {
      const x = 60 + c * 55, y = 58 + r * 60;
      return `<circle class="soft" cx="${x}" cy="${y}" r="24"/><circle class="ink" cx="${x}" cy="${y}" r="24"/>${r === 0 && c < 4 ? `<ellipse class="kin" cx="${x}" cy="${y - 1}" rx="16" ry="20"/>` : ''}`;
    }).join('')).join('')}`);

  /* ---------- figures used below ---------- */
  const bond = (whole, parts, more) => Object.assign({ type: 'rdybond', whole, parts }, more || {});
  const tens = (t, o, more) => Object.assign({ type: 'blocks', static: true, cols: ['t', 'o'], start: { t, o } }, more || {});

  /** Keep a sum such as 47 + 36 = 83 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'lesson', 'glyph', 'answers', 'bank', 'scene', 'op']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, '\u00a0$1\u00a0');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-ready', subject: 'maths', title: 'Ready for Primary 2',
    unit: 'A bridge from Primary 1',
    blurb: 'Warm up for Primary 2 with numbers to 100. Tens and ones, number bonds, adding and taking away, and story sums with a bar model.',
    badge: { name: 'Steady starter', glyph: 'step' },
    lessons: [
      {
        id: 'tens', title: 'Numbers to 100', mins: 5,
        goal: 'Read, write and compare numbers to 100 as tens and ones.',
        screens: [
          { type: 'widget', text: 'Count in tens: 10, 20, 30, and on.', ask: 'Start on 0. Hop in tens to 60.',
            widget: { type: 'numline', from: 0, to: 100, step: 10, major: 10, start: 0, target: 60, hops: [10], back: true },
            hint: 'Each hop adds 10. Say the numbers as you hop: 10, 20, 30.',
            why: '10, 20, 30, 40, 50, 60. Six hops of 10 make 60.' },
          { type: 'choice', text: 'Each rod is a ten. Each small cube is a one.',
            fig: tens(6, 3, { hideNum: true, hideSum: true }),
            ask: 'How many cubes are there?', options: ['63', '36', '9'], answer: 0, cols: true, big: true,
            wrong: { 1: '36 has 3 tens, but there are 6 rods. Which digit shows the tens?', 2: '9 counts each rod as 1. Each rod is 10 cubes.' },
            hint: 'Count the rods in tens first: 10, 20, 30. Then count on the cubes.',
            why: '10, 20, 30, 40, 50, 60, then 61, 62, 63. 6 tens and 3 ones make 63.' },
          { type: 'say', title: 'Tens and ones',
            text: `63 is 6 ${term('tens')} and 3 ${term('ones')}. We write the tens digit first, then the ones digit.`,
            fig: { type: 'pv', n: 63, hl: 't' } },
          { type: 'widget', text: 'Use + and − under each place.', ask: 'Make 47 with the blocks.',
            widget: { type: 'blocks', cols: ['t', 'o'], target: 47 },
            hint: 'Which digit tells the tens? Make that many rods first.',
            why: '47 is 4 tens and 7 ones.' },
          { type: 'number', text: 'Ali puts 70 and 4 together.', ask: 'What number does he make?', answer: 74,
            wrong: { 704: '704 writes all of 70, then the 4 after it. That is a 3 digit number, but 70 and 4 is less than 100.', 47: '47 puts the 4 in the tens place. Which number gives the tens here?', 11: '11 adds 7 and 4. But 70 is 7 tens, not 7 ones.' },
            hint: 'How many tens is 70? Write the tens digit, then the ones digit.',
            why: '70 and 4 is 7 tens and 4 ones: 74. A number below 100 never has 3 digits.' },
          { type: 'choice', text: 'Numbers can be written in words.', ask: 'Which number is fourteen?', options: ['14', '41', '40'], answer: 0, cols: true, big: true,
            wrong: { 1: '41 has 4 tens: that is forty and 1. Fourteen is between 10 and 20.', 2: '40 is forty. Fourteen is between 10 and 20.' },
            hint: 'Fourteen is ten and four. How many tens is that?',
            why: 'Fourteen is 1 ten and 4 ones: 14. We hear the four first, but the ten is written first.' },
          { type: 'choice', text: `To find the ${term('greater')} number, compare the tens first.`, fig: { type: 'pv', rows: [68, 86], hl: 't' },
            ask: 'Which number is greater?', options: ['68', '86'], answer: 1, cols: true, big: true,
            wrong: { 0: '68 has 6 tens. Look at the tens digit of the other number.' },
            hint: 'Look at the tens first. Which number has more tens?',
            why: '86 has 8 tens and 68 has only 6 tens, so 86 is greater.' },
          { type: 'number', text: 'Mei lives at number 90. Her neighbour lives at the number just before 90.', ask: 'What is her neighbour’s house number?', answer: 89,
            fig: { type: 'numline', static: true, from: 80, to: 100, step: 1, major: 5, marks: [90] },
            wrong: { 80: '80 is 10 less than 90. Just before means 1 less.', 91: '91 comes just after 90. Just before means 1 less.', 99: '99 is more than 90. Just before means 1 less.' },
            hint: 'Find 90 on the line. Just before is one step to the left.',
            why: '89 comes just before 90. One less than 9 tens is 8 tens and 9 ones.' },
          { type: 'choice', text: 'Siti has 52 beads. Ravi has 25 beads.', fig: { type: 'pv', rows: [52, 25], hl: 't' },
            ask: 'Who has fewer beads?', options: ['Siti', 'Ravi'], answer: 1, cols: true, big: true,
            wrong: { 0: 'Siti’s 52 has 5 tens. Fewer means the smaller number.' },
            hint: 'Compare the tens digits. Fewer means the smaller number.',
            why: '25 has 2 tens and 52 has 5 tens. 25 is smaller, so Ravi has fewer beads.' },
        ],
        takeaways: ['63 is 6 tens and 3 ones.', 'Write the tens digit first: 70 and 4 make 74.', 'To compare, look at the tens first.'],
        say: { prompt: 'In your own words: what does 63 mean?', ref: '63 means 6 tens and 3 ones. That is 60 and 3 more.' },
      },
      {
        id: 'bonds', title: 'Number bonds', mins: 5,
        goal: 'Split a number into two parts, and find a missing part, for numbers up to 20.',
        screens: [
          { type: 'widget', text: 'Here are 10 counters, all in the left part.', ask: 'Tap the left part to move 3 counters across.',
            widget: { type: 'rdybond', whole: 10, start: [10, 0], want: [7, 3] },
            hint: 'Each tap moves one counter. Watch the number on the right part.',
            why: '10 is 7 and 3. The two parts make the whole.' },
          { type: 'say', title: 'Part, part, whole',
            text: `This is a ${term('number bond')}. The ${term('whole')} is 10. The two ${term('parts')} are 7 and 3. Together, the parts make the whole.`,
            fig: bond(10, [7, 3], { dots: true }) },
          { type: 'widget', text: 'Tap the right part to move counters back.', ask: 'Make the left part 6.',
            widget: { type: 'rdybond', whole: 10, start: [3, 7], want: [6, 4] },
            hint: 'Each tap on the right part moves one counter to the left.',
            why: '10 is 6 and 4. 6 and 4 make 10.' },
          { type: 'choice', fig: bond(10, [2, '?']),
            ask: 'What is the missing part?', options: ['8', '12', '2'], answer: 0, cols: true, big: true,
            wrong: { 1: '12 is more than the whole. A part is never bigger than the whole.', 2: '2 is the part you can see. 2 and 2 make only 4.' },
            hint: 'What goes with 2 to make 10?',
            why: '2 and 8 make 10, so the missing part is 8.' },
          { type: 'multi', ask: 'Which pairs make 10?', options: ['3 and 7', '4 and 5', '2 and 8', '6 and 3', '5 and 5'], answers: [0, 2, 4],
            hint: 'Add each pair. Does it make 10?',
            why: '3 and 7, 2 and 8, and 5 and 5 all make 10. 4 and 5 make 9, and so do 6 and 3.' },
          { type: 'widget', text: 'Now the whole is 14.', ask: 'Make one part 10.',
            widget: { type: 'rdybond', whole: 14, start: [14, 0], want: [10, 4], either: true },
            hint: 'Move counters across one at a time. Watch the numbers on the parts.',
            why: '14 is 10 and 4. A number from 11 to 19 is a ten and some more.' },
          { type: 'say', title: 'Bonds to 20',
            text: 'A bond to 10 helps with a bond to 20. 2 and 8 make 10. So 12 and 8 make 20, which is 10 more.',
            fig: bond(20, [12, 8], { dots: true }) },
          { type: 'number', fig: bond(20, [13, '?']),
            ask: 'What goes with 13 to make 20?', answer: 7,
            wrong: { 33: '33 adds 13 and 20. A part is never bigger than the whole.', 17: '13 and 17 make 30. Think of a bond to 10 for the 3 ones.', 3: '13 and 3 make only 16. Think of a bond to 10 for the 3 ones.' },
            hint: '3 and what make 10?',
            why: '3 and 7 make 10, so 13 and 7 make 20. The missing part is 7.' },
          { type: 'number', text: 'An egg box holds 10 eggs.', fig: { type: 'pic', scene: 'rdyeggs', alt: 'An egg box with 10 cups. 4 cups have eggs in them.' },
            ask: 'How many more eggs will fill the box?', answer: 6,
            wrong: { 4: '4 is the number of eggs in the box. How many cups are still empty?', 14: '14 adds 4 and 10. But the box holds only 10.', 5: 'Count the empty cups again, one at a time.' },
            hint: 'The whole is 10. One part is the eggs already in the box.',
            why: '4 and 6 make 10. 6 more eggs will fill the box.' },
        ],
        takeaways: ['A number bond shows a whole and two parts.', 'The two parts make the whole: 7 and 3 make 10.', '2 and 8 make 10, so 12 and 8 make 20.'],
        say: { prompt: 'In your own words: what is a number bond?', ref: 'A number bond splits a whole into two parts. The two parts make the whole, like 7 and 3 make 10.' },
      },
      {
        id: 'sums', title: 'Adding and subtracting to 100', mins: 5,
        goal: 'Add and take away 2 digit numbers, first without regrouping, then with.',
        screens: [
          { type: 'widget', text: `To add a small number, ${term('count on')} in ones.`, ask: 'Start on 46. Show 46 + 3.',
            widget: { type: 'numline', from: 40, to: 60, step: 1, major: 5, start: 46, target: 49, hops: [1], back: true },
            hint: 'Each hop adds 1. How many hops do you need?',
            why: '47, 48, 49. Three hops of 1, so 46 + 3 = 49.' },
          { type: 'number', text: 'When you count on, the first count is the next number. Do not count the number you start on.',
            fig: { type: 'numline', static: true, from: 50, to: 70, step: 1, major: 5, marks: [57] },
            ask: '57 + 4 = ?', answer: 61,
            wrong: { 60: '60 counts 57 as one of the 4. The first count is the number after 57.', 53: '53 counts back. Adding makes the number bigger.', 97: '97 adds 4 tens. 4 is just 4 ones.' },
            hint: 'Start on 57. The first count lands on the next number.',
            why: '58, 59, 60, 61. So 57 + 4 = 61.' },
          { type: 'widget', text: 'Here is 34. Add 25: that is 2 tens and 5 ones.', ask: 'Make 34 + 25 with the blocks.',
            widget: { type: 'blocks', cols: ['t', 'o'], start: { t: 3, o: 4 }, target: 59 },
            hint: 'Add the tens to the tens and the ones to the ones.',
            why: '3 tens and 2 tens make 5 tens. 4 ones and 5 ones make 9 ones. 34 + 25 = 59.' },
          { type: 'number', text: 'Take away ones from ones, and tens from tens.', ask: `58 ${M} 23 = ?`, answer: 35,
            wrong: { 81: '81 adds the numbers. Taking away makes a smaller number.', 38: '38 takes away only the 2 tens. Take away the 3 ones too.', 55: '55 takes away only the 3 ones. Take away the 2 tens too.' },
            hint: 'Ones first: 8 take away 3. Then do the tens.',
            why: `8 ${M} 3 = 5 ones and 5 ${M} 2 = 3 tens. 58 ${M} 23 = 35.` },
          { type: 'widget', text: '38 + 25 gives 5 tens and 13 ones. That is too many ones for one place.', ask: 'Swap so that no place has more than 9.',
            widget: { type: 'blocks', cols: ['t', 'o'], start: { t: 5, o: 13 }, trade: 'up', exact: { t: 6, o: 3 }, target: 63 },
            hint: 'Use the swap button under the blocks.',
            why: '10 ones became 1 ten. 6 tens and 3 ones make 63, so 38 + 25 = 63.' },
          { type: 'say', title: 'Regrouping',
            text: `When the ones make 10 or more, ${term('regroup')} 10 ones as 1 ten. In a column sum, write that 1 at the top of the tens.`,
            fig: tens(6, 3) },
          { type: 'widget', ask: 'Work out 47 + 36. Tap the small box to carry 1.', widget: { type: 'addcol', a: 47, b: 36, op: '+' },
            hint: 'Ones first: 7 + 6. Is that 10 or more?',
            why: '7 + 6 = 13: write 3 and carry 1 ten. 4 + 3 + 1 = 8 tens. 47 + 36 = 83.' },
          { type: 'widget', text: 'To take away, regroup when the top ones digit is too small.', ask: `Work out 61 ${M} 27. Tap the 6 to regroup.`,
            widget: { type: 'addcol', a: 61, b: 27, op: M },
            hint: '1 take away 7 cannot be done. Regroup 1 ten as 10 ones.',
            why: `Regroup: 5 tens and 11 ones. 11 ${M} 7 = 4 ones and 5 ${M} 2 = 3 tens. 61 ${M} 27 = 34.` },
          { type: 'choice', text: `Mei worked out 72 ${M} 38 and got 46.`, ask: 'What is the right answer?', options: ['34', '44', '110'], answer: 0, cols: true, big: true,
            wrong: { 1: '44 regroups the ones, but forgets that the tens gave one ten away.', 2: '110 adds the numbers. Taking away makes a smaller number.' },
            hint: 'In the ones, 2 take away 8 cannot be done. Regroup first.',
            why: `Mei took 2 from 8, the wrong way round. Regroup: 12 ${M} 8 = 4, and 6 ${M} 3 = 3. 72 ${M} 38 = 34.` },
        ],
        takeaways: ['To count on, start with the next number: 46 + 3 is 47, 48, 49.', 'When the ones make 10 or more, regroup 10 ones as 1 ten.', 'If the top ones digit is too small, regroup 1 ten as 10 ones.'],
        say: { prompt: `In your own words: how do you work out 61 ${M} 27?`, ref: `1 take away 7 cannot be done, so regroup 1 ten as 10 ones. 11 ${M} 7 = 4. The 6 tens become 5 tens, and 5 ${M} 2 = 3. The answer is 34.` },
      },
      {
        id: 'story', title: 'Story sums to 100', mins: 5,
        goal: 'Use a bar model to see whether to add or take away, then solve.',
        screens: [
          { type: 'choice', text: 'Siti has 24 red beads and 13 blue beads.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 24, w: 24, label: 'red' }, { v: 13, w: 13, label: 'blue' }], total: '?' },
            ask: 'How many beads does she have?', options: ['37', '11', '27'], answer: 0, cols: true, big: true,
            wrong: { 1: '11 takes away. The ? is over the whole bar: both parts together.', 2: '27 adds only the 3 ones of 13. Add its ten too.' },
            hint: 'The ? is over the whole bar. Put the two parts together.',
            why: '24 + 13 = 37. The two parts make the whole.' },
          { type: 'say', title: 'Part and whole',
            text: `A ${term('bar model')} shows a story. The parts make the whole. To find the whole, add the parts.`,
            fig: { type: 'bar', kind: 'part', parts: [{ v: 24, w: 24, label: 'red' }, { v: 13, w: 13, label: 'blue' }], total: 37 } },
          { type: 'number', text: 'There are 50 children in the hall. 32 are girls. The rest are boys.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 32, w: 32, label: 'girls' }, { v: '?', w: 18, label: 'boys' }], total: 50 },
            ask: 'How many boys are there?', answer: 18,
            wrong: { 82: '82 adds. The whole is 50, and a part is never bigger than the whole.', 22: '22 takes the 0 from the 2 in the ones. 0 take away 2 cannot be done, so regroup first.', 28: '28 regroups the ones, but forgets that the tens gave one ten away.' },
            hint: 'You know the whole and one part. Take the part from the whole.',
            why: `50 ${M} 32 = 18. There are 18 boys. Check: 32 + 18 = 50.` },
          { type: 'choice', text: 'Ali had 45 stickers. He gave 20 of them to his sister.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 20, w: 20, label: 'gave away' }, { v: '?', w: 25, label: 'left' }], total: 45 },
            ask: 'Which sum finds how many stickers he has left?', options: [`45 ${M} 20`, '45 + 20', `20 ${M} 45`], answer: 0,
            wrong: { 1: 'Adding gives more than he started with. He gave some away, so he has fewer.', 2: 'Start with the stickers he had at first. Then take away.' },
            hint: 'Did Ali end up with more stickers, or fewer?',
            why: `He gave some away, so he has fewer. “Left” means take away: 45 ${M} 20.` },
          { type: 'number', text: 'Ali had 45 stickers. He gave 20 away.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 20, w: 20, label: 'gave away' }, { v: '?', w: 25, label: 'left' }], total: 45 },
            ask: 'How many stickers does he have left?', answer: 25,
            wrong: { 65: '65 adds 20. He gave stickers away, so he has fewer than 45.', 20: '20 is the number he gave away. How many did he keep?' },
            hint: `Work out 45 ${M} 20. Which digit changes?`,
            why: `45 ${M} 20 = 25. Ali has 25 stickers left.` },
          { type: 'say', title: 'Comparing',
            text: 'To compare, draw one bar under the other. The difference is the extra piece on the longer bar.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Mei', v: 63, w: 63 }, { name: 'Ravi', v: 28, w: 28 }], diff: '?' } },
          { type: 'number', text: 'Mei has 63 shells. Ravi has 28 shells.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Mei', v: 63, w: 63 }, { name: 'Ravi', v: 28, w: 28 }], diff: '?' },
            ask: 'How many more shells does Mei have?', answer: 35,
            wrong: { 91: '91 adds them. “How many more” means find the difference.', 45: '45 takes 3 from 8 in the ones. 3 take away 8 cannot be done, so regroup first.' },
            hint: 'Take the smaller number from the bigger one. Check the ones.',
            why: `63 ${M} 28 = 35. Mei has 35 more shells.` },
          { type: 'number', text: 'A bus has 40 seats. 26 people sit on the bus, one in each seat.', ask: 'How many seats are empty?', answer: 14,
            wrong: { 66: '66 adds the seats and the people. The empty seats are what is left.', 26: '26 is the number of people. Take it away from the 40 seats.', 24: '24 regroups the ones, but forgets that the tens gave one ten away.' },
            hint: 'The whole is 40 seats. Take away the seats with people in them.',
            why: `40 ${M} 26 = 14. 14 seats are empty.` },
          { type: 'widget', text: 'Tom read 37 pages on Monday and 45 pages on Tuesday.', ask: 'How many pages did he read? Work it out.',
            widget: { type: 'addcol', a: 37, b: 45, op: '+' },
            hint: 'Put the two days together. Ones first: 7 + 5.',
            why: '7 + 5 = 12: write 2 and carry 1 ten. 3 + 4 + 1 = 8 tens. Tom read 82 pages.' },
        ],
        takeaways: ['In a bar model, the parts make the whole.', '“Gave away” and “left” mean take away.', 'To find how many more, take the smaller number from the bigger one.'],
        say: { prompt: 'In your own words: how do you know when a story sum needs taking away?', ref: 'When some are given away, eaten or used, there are fewer left, so I take away. If I know the whole and one part, I take the part from the whole.' },
      },
    ],
    keyIdeas: [
      { id: 'tens', text: 'A 2 digit number has <b>tens and ones</b>. 63 is 6 tens and 3 ones.', say: 'What does 63 mean?', fig: tens(6, 3) },
      { id: 'write', text: 'Write the <b>tens digit first</b>, then the ones. 70 and 4 make 74, not 704. Fourteen is 14, not 41.', say: 'How do you write 70 and 4 as one number?' },
      { id: 'bond', text: 'A <b>number bond</b> splits a whole into two parts. 7 and 3 make 10.', say: 'What is a number bond?', fig: bond(10, [7, 3], { dots: true }) },
      { id: 'count', text: 'To <b>count on</b>, start with the next number. 46 + 3: 47, 48, 49.', say: 'How do you count on to find 46 + 3?' },
      { id: 'regroup', text: '<b>Regroup</b> when you need to. 10 ones make 1 ten, and 1 ten can be swapped for 10 ones.', say: 'What do you do when the ones add up to 13?' },
      { id: 'story', text: 'In a <b>bar model</b>, the parts make the whole. “Left” means take a part away from the whole.', say: 'Mum had 50 sweets and gave some away. Do you add or take away to find how many are left?' },
    ],
    glossary: [
      { term: 'tens and ones', def: 'The two places in a 2 digit number. 63 is 6 tens and 3 ones.' },
      { term: 'number bond', def: 'A whole split into two parts. 10 is 7 and 3.' },
      { term: 'part and whole', def: 'The parts are the pieces. Put together, they make the whole.' },
      { term: 'count on', def: 'Add by counting forward, starting with the next number. 46 + 3: 47, 48, 49.' },
      { term: 'regroup', def: 'Swap 10 ones for 1 ten, or 1 ten for 10 ones.' },
      { term: 'bar model', def: 'Bars that show the numbers in a story, so you can see whether to add or take away.' },
    ],
    quiz: [
      { type: 'number', lesson: 'tens', ask: '70 and 5 make what number?', answer: 75,
        why: '70 and 5 is 7 tens and 5 ones: 75. A number below 100 never has 3 digits.' },
      { type: 'choice', lesson: 'tens', ask: 'Which number is seventeen?', options: ['17', '70', '71'], answer: 0, cols: true, big: true,
        why: 'Seventeen is 1 ten and 7 ones: 17.' },
      { type: 'choice', lesson: 'bonds', text: 'In a number bond, the whole is 10 and one part is 3.', fig: bond(10, [3, '?']),
        ask: 'What is the other part?', options: ['7', '13', '3'], answer: 0, cols: true, big: true,
        why: '3 and 7 make 10, so the other part is 7.' },
      { type: 'number', lesson: 'bonds', ask: 'What goes with 16 to make 20?', answer: 4,
        why: '6 and 4 make 10, so 16 and 4 make 20.' },
      { type: 'number', lesson: 'sums', ask: '65 + 27 = ?', answer: 92,
        why: '5 + 7 = 12: write 2 and carry 1 ten. 6 + 2 + 1 = 9 tens. 65 + 27 = 92.' },
      { type: 'choice', lesson: 'sums', ask: `83 ${M} 46 = ?`, options: ['37', '43', '129'], answer: 0, cols: true, big: true,
        why: `3 take away 6 cannot be done, so regroup: 13 ${M} 6 = 7, and 7 ${M} 4 = 3. 83 ${M} 46 = 37.` },
      { type: 'choice', lesson: 'story', text: 'Ali had 60 marbles. He lost 25 of them.', ask: 'Which sum finds how many marbles he has left?',
        options: [`60 ${M} 25`, '60 + 25', `25 ${M} 60`], answer: 0,
        why: `He lost some, so he has fewer. “Left” means take away: 60 ${M} 25.` },
      { type: 'number', lesson: 'story', text: 'There are 34 boys and 28 girls in the hall.', ask: 'How many children are there?', answer: 62,
        why: '34 + 28: 4 + 8 = 12, so write 2 and carry 1 ten. 3 + 2 + 1 = 6 tens. There are 62 children.' },
    ],
    explain: [
      { q: 'To find 38 + 4, Ben counts “38, 39, 40, 41” and writes 41. Is he right? Tell me why.',
        points: ['No, 38 + 4 is 42.', 'Ben counted 38 as one of the 4.', 'Counting on starts with the number after 38: 39, 40, 41, 42.'],
        model: 'Ben is not right. He counted 38 as one of the 4. To count on, start with the next number: 39, 40, 41, 42. So 38 + 4 = 42.' },
      { q: 'Mum had 50 sweets. She gave away 18. Siti says Mum has 68 sweets left. Is she right? Tell me why.',
        points: ['No, Mum has 32 sweets left.', 'Mum gave sweets away, so she has fewer than 50, not more.', 'Siti added, but “left” means take away.', `50 ${M} 18 = 32.`],
        model: `Siti is not right. Mum gave some sweets away, so she must have fewer than 50. Siti added, but this story needs taking away: 50 ${M} 18 = 32 sweets left.` },
    ],
    simulate: [
      { title: 'Number bond maker', intro: 'Change the whole with + and −. Tap a part to move a counter across. The line says the bond.',
        widget: { type: 'rdybond', whole: 10, start: [10, 0] },
        prompts: ['Find as many bonds for 10 as you can.', 'Make the whole 20. Show 20 is 10 and 10.', 'Make the whole 15. Can you show 15 is 10 and 5?'] },
      { title: 'Tens and ones', intro: 'Build, read and compare numbers to 100.',
        screens: [
          { type: 'widget', ask: 'Make 58 with the blocks.', widget: { type: 'blocks', cols: ['t', 'o'], target: 58 },
            hint: 'Which digit tells the tens?', why: '58 is 5 tens and 8 ones.' },
          { type: 'number', ask: '40 and 6 make what number?', answer: 46,
            hint: 'Write the tens digit, then the ones digit.', why: '40 and 6 is 4 tens and 6 ones: 46.' },
          { type: 'choice', ask: 'Which number is nineteen?', options: ['19', '91', '90'], answer: 0, cols: true,
            hint: 'Nineteen is between 10 and 20.', why: 'Nineteen is 1 ten and 9 ones: 19.' },
          { type: 'number', ask: 'What comes just after 69?', answer: 70,
            hint: '9 ones and 1 more make a new ten.', why: '69 and 1 more is 70.' },
          { type: 'number', ask: 'What comes just before 50?', answer: 49,
            hint: 'Just before means 1 less.', why: '1 less than 50 is 49.' },
          { type: 'choice', ask: 'Which number is smaller, 47 or 74?', options: ['47', '74'], answer: 0, cols: true,
            hint: 'Compare the tens digits first.', why: '47 has 4 tens and 74 has 7 tens, so 47 is smaller.' },
          { type: 'number', ask: 'What number is 9 tens and 0 ones?', answer: 90,
            hint: 'Write the tens digit, then a 0 for no ones.', why: '9 tens and 0 ones make 90.' },
        ] },
      { title: 'Sums to 100', intro: 'Count on, add and take away. Regroup when you need to.',
        screens: [
          { type: 'number', ask: '52 + 3 = ?', answer: 55, hint: 'Count on 3. The first count is the number after 52.', why: '53, 54, 55. So 52 + 3 = 55.' },
          { type: 'widget', ask: 'Work out 43 + 25.', widget: { type: 'addcol', a: 43, b: 25, op: '+' }, hint: 'Ones first, then tens.', why: '3 + 5 = 8 ones and 4 + 2 = 6 tens. 43 + 25 = 68.' },
          { type: 'widget', ask: 'Work out 29 + 34.', widget: { type: 'addcol', a: 29, b: 34, op: '+' }, hint: 'Do the ones make 10 or more?', why: '9 + 4 = 13: write 3 and carry 1. 2 + 3 + 1 = 6 tens. 29 + 34 = 63.' },
          { type: 'widget', ask: `Work out 76 ${M} 31.`, widget: { type: 'addcol', a: 76, b: 31, op: M }, hint: 'Ones first, then tens.', why: `6 ${M} 1 = 5 ones and 7 ${M} 3 = 4 tens. 76 ${M} 31 = 45.` },
          { type: 'widget', ask: `Work out 50 ${M} 17.`, widget: { type: 'addcol', a: 50, b: 17, op: M }, hint: '0 take away 7 cannot be done. Regroup a ten first.', why: `Regroup: 4 tens and 10 ones. 10 ${M} 7 = 3 and 4 ${M} 1 = 3. 50 ${M} 17 = 33.` },
          { type: 'widget', text: 'Make 20 with two parts.', ask: 'Show 20 is 15 and 5.', widget: { type: 'rdybond', whole: 20, start: [10, 10], want: [15, 5] },
            hint: 'The left part needs to grow. Tap the right part.', why: '15 and 5 make 20.' },
          { type: 'number', text: 'Ravi had 64 cards. He gave away 29.', ask: 'How many cards does he have left?', answer: 35,
            fig: { type: 'bar', kind: 'part', parts: [{ v: 29, w: 29, label: 'gave away' }, { v: '?', w: 35, label: 'left' }], total: 64 },
            hint: 'Left means take away. Regroup if the ones are too small.', why: `64 ${M} 29 = 35. Ravi has 35 cards left.` },
        ] },
    ],
  }));
})();
