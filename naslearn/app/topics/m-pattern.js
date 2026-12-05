/* NasLearn · Maths · Number patterns (Primary 2, numbers to 1000)
   Counting on and back in 2s, 3s, 4s, 5s, 10s and 100s from any number,
   finding the missing numbers (in the middle, at the end and at the start),
   finding the rule and saying it, patterns that go down, and odd and even numbers.
   m-1000 counts on in tens and hundreds from round numbers, and m-times counts
   in steps from 0; this topic does not repeat them.
   Three widgets of its own, registered here:
     pattrack  a number track with gaps: tap a gap, type its number on the pad
     patgrid   a number square: tap the numbers in a pattern (a figure: highlighted cells)
     patpairs  share counters into 2 groups, to see odd and even
   One scene: pathouses (house numbers in a row, one missing). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;
  const M = '−';

  S.css('m-pattern', `
.pat{display:grid;gap:12px;justify-items:center;width:100%}
.pat-track{position:relative;width:100%;max-width:420px}
.pat-track.arcs{padding-top:34px}
.pat-arcs{position:absolute;left:0;right:0;top:0;height:34px;pointer-events:none}
.pat-arc{position:absolute;bottom:0;height:17px;border:2px solid var(--shu);border-bottom:0;border-radius:50% 50% 0 0/100% 100% 0 0}
.pat-arc.blank{border-color:var(--ink3)}
.pat-arc b{position:absolute;left:50%;top:-17px;transform:translateX(-50%);font:700 13px/1 var(--text);color:var(--shu);white-space:nowrap}
.pat-arc b.q{color:var(--ink3)}
.pat-cells{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px}
.pat-cell{appearance:none;display:grid;place-items:center;min-height:52px;padding:0 1px;border:1.5px solid var(--line2);border-radius:10px;background:var(--paper);font:700 clamp(16px,4.9vw,22px)/1 var(--text);color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap;letter-spacing:-.01em}
.pat-cell.hl{background:var(--soft);border-color:var(--subj)}
.pat-gap{border:2px dashed var(--subj);background:var(--bg);color:var(--ink3)}
button.pat-gap{cursor:pointer;touch-action:manipulation}
button.pat-gap:active{transform:scale(.96)}
.pat-gap.on{border-style:solid;background:var(--soft);color:var(--ink)}
.pat-gap.cur{border-style:solid;box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 22%,transparent)}
.pat-cell.right{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink);box-shadow:none}
.pat-cell.wrong{border:2px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));color:var(--ink);box-shadow:none}
.pat-line{font:700 19px/1.4 var(--text);text-align:center;max-width:34ch}
.pat-line:empty{display:none}
.pat-pad{display:grid;grid-template-columns:repeat(3,minmax(0,72px));gap:8px;justify-content:center;width:100%}
.pat-pad button{appearance:none;min-height:50px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font:700 23px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;padding:0}
.pat-pad button:active{transform:scale(.96);background:var(--bg2)}
.pat-pad button:disabled{opacity:.3;pointer-events:none}
.pat-pad .go{background:var(--subj);border-color:var(--subj);color:var(--on)}
.pat-pad .nx{font-size:16px;line-height:1.1}
.pat.lock .pat-pad{opacity:.35;pointer-events:none}
.pat.lock .pat-gap,.pat.lock .pat-sq,.pat.lock .pat-btn{pointer-events:none}
.pat-grid{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:6px;width:100%;max-width:380px}
.pat-grid.fig{gap:3px;max-width:460px}
.pat-sq{appearance:none;display:grid;place-items:center;min-height:48px;padding:0;border:1.5px solid var(--line2);border-radius:9px;background:var(--paper);font:700 19px/1 var(--text);color:var(--ink);font-variant-numeric:tabular-nums;cursor:pointer;touch-action:manipulation}
.pat-sq:active{transform:scale(.95)}
.pat-grid.fig .pat-sq{min-height:30px;border-radius:6px;border-width:1px;font-size:clamp(11px,3.5vw,15px);cursor:default;transform:none}
.pat-sq.on{background:var(--subj);border-color:var(--subj);color:var(--on)}
.pat-sq.on.right{background:var(--ok);border-color:var(--ok)}
.pat-sq.wrong{background:color-mix(in srgb,var(--shu) 13%,var(--paper));border:2.5px solid var(--shu);color:var(--ink)}
.pat-pile{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-content:center;min-height:50px;width:100%;max-width:300px;padding:8px;border:1.5px dashed var(--line2);border-radius:12px}
.pat-pile:empty::before{content:attr(data-empty);color:var(--ink3);font-size:15px}
.pat-pile i,.pat-tray i,.pat-left i{display:block;width:18px;height:18px;border-radius:50%;background:var(--subj);flex:none}
.pat-left i{background:var(--kin)}
.pat-trays{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:340px}
.pat-tray{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 8px;border:2px solid var(--subj);border-radius:14px;background:var(--soft)}
.pat-tray small{font:700 14px var(--text);color:var(--ink2)}
.pat-tray div{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:114px;min-height:18px}
.pat-tray b{font:700 22px/1 var(--text)}
.pat-left{display:flex;align-items:center;gap:8px;font:700 16px var(--text);color:var(--ink2);min-height:24px}
.pat-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.pat-btn{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:46px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.pat-btn.quiet{border-color:var(--line2)}
.pat-btn:active{transform:scale(.96)}
.pat-btn:disabled{opacity:.35;pointer-events:none}
.pat-count{display:grid;justify-items:center;gap:4px}
.pat-count span{font:700 15px var(--text);color:var(--ink2)}
.pat-count .nw-ctl{flex-wrap:nowrap}
.pat-count b{font:700 24px var(--text);min-width:34px;text-align:center}
.pat-new{animation:patIn .26s ease-out both}
@keyframes patIn{from{opacity:0;transform:scale(.3)}}
.pic-svg .pat-num{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .pat-num.q{fill:var(--shu);font-size:17px}
`);

  /* ---------- helpers ---------- */
  const plural = (n, one, many) => (n === 1 ? one : many);
  const andList = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
  const signed = (d) => (d > 0 ? `+${d}` : d < 0 ? `${M}${-d}` : '0');
  const stepWords = (d) => (d > 0 ? `add ${d}` : d < 0 ? `take away ${-d}` : 'the same number');
  const motion = () => !S.reducedMotion();
  /** Keep the buttons of a widget from also pressing the main button when Enter is used on them. */
  const keepEnter = (w) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });

  /* ---------- pattrack: a number track with gaps ----------
     cfg: seq [47, 57, 67, 77] (the numbers in order), gaps [3] (places she fills; in a figure they show ?),
          arcs: true (a hop over each pair, with its step: +10, −10; ? next to an empty gap),
                'blank' (hops with no numbers, when she has to find the rule), or none,
          rule 'add 10 each time' (said in the line of words once every gap is right, or in a figure),
          line: false (no line of words), hl [0, 1] (cells to pick out), wrong { '107': 'message' }
          (for a number typed in a gap), static (a picture).
     She taps a gap, then types its number on the pad. Marked right when every gap holds its number. */
  S.widget('pattrack', (host, cfg, ctx) => {
    const seq = cfg.seq || [], n = seq.length;
    const gaps = (cfg.gaps || []).slice().sort((a, b) => a - b);
    const live = !cfg.static && !ctx.figure && gaps.length > 0;
    const marked = live && !ctx.free;
    const hl = cfg.hl || [];
    const val = {};
    let cur = live ? gaps[0] : -1, locked = false, done = false, marks = {}, said = '';
    const isGap = (i) => gaps.includes(i);
    const got = (i) => (isGap(i) ? (val[i] ? +val[i] : null) : seq[i]);
    // a typed number is only compared with its neighbour once it has as many digits
    const ripe = (i, j) => !isGap(i) || (!!val[i] && val[i].length >= String(got(j) == null ? seq[j] : got(j)).length);
    const listText = () => seq.map((_, i) => (got(i) == null ? '?' : got(i))).join(', ');

    const w = el('div', 'pat');
    w.innerHTML = `<div class="pat-track${cfg.arcs ? ' arcs' : ''}">${cfg.arcs ? '<div class="pat-arcs" aria-hidden="true"></div>' : ''}<div class="pat-cells" style="--n:${n}" role="${live ? 'group' : 'img'}"></div></div>
      <div class="pat-line" aria-live="polite"></div>
      ${live ? `<div class="nw-note" aria-live="polite"></div>
      <div class="pat-pad" role="group" aria-label="Number pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" data-k="${d}">${d}</button>`).join('')}<button type="button" data-k="del" aria-label="Rub out">⌫</button><button type="button" data-k="0">0</button>${gaps.length > 1 ? '<button type="button" class="nx" data-k="next">Next gap</button>' : ctx.submit ? '<button type="button" class="go" data-k="ok" aria-label="Check">✓</button>' : '<span></span>'}</div>` : ''}`;
    host.appendChild(w);
    const arcsEl = w.querySelector('.pat-arcs'), cellsEl = w.querySelector('.pat-cells'), line = w.querySelector('.pat-line'), note = w.querySelector('.nw-note');

    function lineText() {
      if (cfg.line === false || !cfg.rule) return '';
      if (live && !done) return '';
      return `${listText()}: ${cfg.rule}.`;
    }
    function paint() {
      if (arcsEl) {
        let s = '';
        for (let i = 0; i < n - 1; i++) {
          const a = got(i), b = got(i + 1);
          let lab = '';
          if (cfg.arcs !== 'blank') lab = a == null || b == null || !ripe(i, i + 1) || !ripe(i + 1, i) ? '<b class="q">?</b>' : `<b>${signed(b - a)}</b>`;
          s += `<i class="pat-arc${cfg.arcs === 'blank' ? ' blank' : ''}" style="left:calc(${(i / n).toFixed(4)} * (100% + 6px) + (100% - ${(n - 1) * 6}px) / ${2 * n} + 5px);width:calc((100% + 6px) / ${n} - 10px)">${lab}</i>`;
        }
        arcsEl.innerHTML = s;
      }
      cellsEl.innerHTML = seq.map((v, i) => {
        if (!isGap(i)) return `<span class="pat-cell${hl.includes(i) ? ' hl' : ''}">${v}</span>`;
        if (!live) return '<span class="pat-cell pat-gap">?</span>';
        const t = val[i] || '';
        const cls = `pat-cell pat-gap${t ? ' on' : ''}${i === cur && !done && !locked ? ' cur' : ''}${marks[i] ? ` ${marks[i]}` : ''}`;
        return `<button type="button" class="${cls}" data-g="${i}" aria-label="Gap ${gaps.indexOf(i) + 1}${t ? `: ${t}` : ', empty'}">${t || '?'}</button>`;
      }).join('');
      if (!live) cellsEl.setAttribute('aria-label', `A number track: ${listText().replace(/\?/g, 'a gap')}`);
      line.textContent = lineText();
      w.querySelectorAll('.pat-pad button').forEach((b) => { b.disabled = locked || done; });
    }
    const tell = (t, bad) => { said = t; if (note) { note.textContent = t; note.classList.toggle('bad', !!bad); } };
    function stepNote(i) {
      const v = val[i];
      if (!v) return 'The gap is empty again.';
      let t = `${v} is in the gap.`;
      if (cfg.arcs === true) {
        const j = i > 0 && got(i - 1) != null ? i - 1 : i < n - 1 && got(i + 1) != null ? i + 1 : -1;
        if (j !== -1 && ripe(i, j)) t += j < i ? ` From ${got(j)} to ${v}: ${stepWords(+v - got(j))}.` : ` From ${v} to ${got(j)}: ${stepWords(got(j) - +v)}.`;
      }
      return t;
    }
    function press(k) {
      if (locked || done || cur < 0) return;
      if (k === 'ok') { if (ctx.submit) ctx.submit(); return; }
      if (k === 'next') {
        cur = gaps[(gaps.indexOf(cur) + 1) % gaps.length];
        S.sfx('tap'); paint(); tell(`Gap ${gaps.indexOf(cur) + 1} is ready. Type its number.`); return;
      }
      const v = val[cur] || '';
      if (k === 'del') val[cur] = v.slice(0, -1);
      else { if (v.length >= 4) { tell('That is as many digits as a gap can hold.'); return; } val[cur] = (v === '0' ? '' : v) + k; }
      marks = {}; S.sfx('tap'); paint(); tell(stepNote(cur)); ctx.changed();
    }
    const onKey = (ev) => {
      if (!host.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (ev.target && ev.target.closest && ev.target.closest('textarea,input')) return;
      if (/^\d$/.test(ev.key)) press(ev.key); else if (ev.key === 'Backspace') press('del');
    };
    if (live) {
      w.addEventListener('click', (ev) => {
        const g = ev.target.closest('[data-g]');
        if (g) {
          if (locked || done) return;
          cur = +g.dataset.g; S.sfx('tap'); paint();
          tell(val[cur] ? `${stepNote(cur)} Type to change it, or rub it out.` : gaps.length > 1 ? `Gap ${gaps.indexOf(cur) + 1} is ready. Type its number.` : 'The gap is ready. Type its number.');
          return;
        }
        const b = ev.target.closest('[data-k]');
        if (b) press(b.dataset.k);
      });
      keepEnter(w);
      if (marked) document.addEventListener('keydown', onKey);
    }
    paint();
    if (live) tell(gaps.length > 1 ? 'Tap a gap, then type its number.' : 'Type the number for the gap.');

    function auto(i) {
      const v = +val[i], up = seq[n - 1] > seq[0];
      const prev = i > 0 ? got(i - 1) : null;
      if (prev != null && up && v < prev) return `${v} is smaller than ${prev}, but this pattern goes up.`;
      if (prev != null && !up && v > prev) return `${v} is bigger than ${prev}, but this pattern goes down.`;
      return `${v} does not fit the rule. Check the step from the number next to it.`;
    }
    return {
      speak: () => `${listText().replace(/\?/g, 'gap')}. ${line.textContent} ${said}`,
      ready: () => !live || gaps.every((i) => !!val[i]),
      check() {
        if (!marked) return { ok: true };
        const bad = gaps.filter((i) => +val[i] !== seq[i]);
        marks = {}; gaps.forEach((i) => { marks[i] = bad.includes(i) ? 'wrong' : 'right'; });
        if (!bad.length) { done = true; paint(); tell(''); return { ok: true }; }
        paint();
        const v = val[bad[0]];
        const own = cfg.wrong && cfg.wrong[v];
        if (own) return { ok: false, msg: own };
        if (bad.length > 1) return { ok: false, msg: `${bad.length} gaps need another look. Find the rule, then check each one.` };
        return { ok: false, msg: auto(bad[0]) };
      },
      retry() {
        gaps.forEach((i) => { if (marks[i] === 'wrong') val[i] = ''; });
        marks = {};
        const empty = gaps.find((i) => !val[i]); cur = empty == null ? gaps[0] : empty;
        paint(); tell(gaps.length > 1 ? 'Tap a gap, then type its number.' : 'Type the number for the gap.');
      },
      reveal() { gaps.forEach((i) => { val[i] = String(seq[i]); }); marks = {}; gaps.forEach((i) => { marks[i] = 'right'; }); done = true; paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() { document.removeEventListener('keydown', onKey); },
    };
  });

  /* ---------- patgrid: a number square ----------
     cfg: from, to (the numbers on the square), cols (5 to tap, 10 for a picture),
          pick [22, 24, 26] or start and by (the numbers in the pattern: start 48, by −5),
          pre [48] (given, already marked), down (list the marked numbers from greatest),
          rule 'add 3 each time' or done 'words' (the line of words once it is right),
          hl [67, 77] (a picture: cells picked out), static.
     She taps a number to mark it, and taps again to take the mark off. In Play (ctx.free) any
     numbers can be marked, and the line says whether they make a pattern.
     Marked right when exactly the numbers in the pattern are marked. */
  S.widget('patgrid', (host, cfg, ctx) => {
    const live = !cfg.static && (!!ctx.free || !ctx.figure);
    const free = live && !!ctx.free;
    const marked = live && !free;
    const from = cfg.from == null ? 1 : cfg.from, to = cfg.to == null ? 30 : cfg.to;
    const cols = cfg.cols || (live ? 5 : 10);
    const nums = []; for (let v = from; v <= to; v++) nums.push(v);
    const walk = () => { const out = []; for (let v = cfg.start; v >= from && v <= to && out.length < 200; v += cfg.by) out.push(v); return out; };
    const want = new Set(cfg.pick || (cfg.start != null && cfg.by ? walk() : []));
    const pre = new Set(free ? [] : cfg.pre || []);
    const hl = new Set(cfg.hl || []);
    let sel = new Set(pre), marks = {}, locked = false, done = false, said = '';
    const ordered = () => [...sel].sort((a, b) => (cfg.down ? b - a : a - b));

    const w = el('div', 'pat');
    w.innerHTML = `<div class="pat-grid${live ? '' : ' fig'}" style="--c:${cols}" role="${live ? 'group' : 'img'}"></div>
      ${live ? '<div class="pat-line" aria-live="polite"></div><div class="nw-note" aria-live="polite"></div>' : ''}
      ${free ? '<div class="pat-acts"><button class="pat-btn quiet" type="button" data-clear>Clear the marks</button></div>' : ''}`;
    host.appendChild(w);
    const grid = w.querySelector('.pat-grid'), line = w.querySelector('.pat-line'), note = w.querySelector('.nw-note');

    function describe() {
      const list = ordered();
      if (done && cfg.done) return cfg.done;
      if (!list.length) return free ? 'Tap a number to mark it.' : '';
      const s = list.join(', ');
      if (done && cfg.rule) return `${s}: ${cfg.rule}.`;
      if (list.length === 1) return `${s}.`;
      const d = list[1] - list[0];
      const same = list.every((v, k) => k === 0 || v - list[k - 1] === d);
      let t = same ? `${s}: ${stepWords(d)} each time.` : `${s}. The steps are not all the same.`;
      if (free && list.length >= 3) {
        if (list.every((v) => v % 2 === 0)) t += ' All of them are even.';
        else if (list.every((v) => v % 2 === 1)) t += ' All of them are odd.';
      }
      return t;
    }
    function paint() {
      grid.innerHTML = nums.map((v) => {
        if (!live) return `<span class="pat-sq${hl.has(v) ? ' on' : ''}">${v}</span>`;
        const on = sel.has(v);
        return `<button type="button" class="pat-sq${on ? ' on' : ''}${marks[v] ? ` ${marks[v]}` : ''}" data-v="${v}" aria-pressed="${on}" ${locked ? 'disabled' : ''}>${v}</button>`;
      }).join('');
      if (!live) grid.setAttribute('aria-label', `Numbers from ${from} to ${to}, ${cols} in each row.${hl.size ? ` Picked out: ${andList([...hl])}.` : ''}`);
      if (line) line.textContent = describe();
      const c = w.querySelector('[data-clear]'); if (c) c.disabled = locked || !sel.size;
    }
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        if (ev.target.closest('[data-clear]')) { sel = new Set(); marks = {}; S.sfx('tap'); paint(); tell('All the marks are gone.'); ctx.changed(); return; }
        const b = ev.target.closest('[data-v]'); if (!b) return;
        const v = +b.dataset.v;
        if (pre.has(v)) { tell(`${v} is given. It stays marked.`); return; }
        if (sel.has(v)) { sel.delete(v); tell(`You took the mark off ${v}.`); } else { sel.add(v); tell(`You marked ${v}.`); }
        marks = {}; done = false; S.sfx('tap'); paint(); ctx.changed();
      });
      keepEnter(w);
    }
    paint();
    if (live) tell(pre.size ? `${andList([...pre].sort((a, b) => (cfg.down ? b - a : a - b)))} ${plural(pre.size, 'is', 'are')} marked for you.` : 'Tap a number to mark it. Tap it again to take the mark off.');

    return {
      speak: () => `${line ? line.textContent : ''} ${said}`,
      ready: () => !marked || sel.size > pre.size,
      check() {
        if (!marked) return { ok: true };
        const extra = [...sel].filter((v) => !want.has(v)).sort((a, b) => a - b);
        const miss = [...want].filter((v) => !sel.has(v));
        marks = {};
        if (!extra.length && !miss.length) { sel.forEach((v) => { marks[v] = 'right'; }); done = true; paint(); tell(''); return { ok: true }; }
        extra.forEach((v) => { marks[v] = 'wrong'; });
        paint();
        if (extra.length) return { ok: false, msg: cfg.extraMsg || `${andList(extra)} ${plural(extra.length, 'is', 'are')} not in this pattern. ${plural(extra.length, 'It is', 'They are')} marked.` };
        return { ok: false, msg: cfg.missMsg || `Every number you marked fits. ${miss.length === 1 ? 'One more number' : 'Some more numbers'} in the pattern still ${plural(miss.length, 'needs', 'need')} a mark.` };
      },
      retry() { Object.keys(marks).forEach((v) => { if (marks[v] === 'wrong') sel.delete(+v); }); marks = {}; paint(); tell('Keep going.'); },
      reveal() { sel = new Set(want); marks = {}; sel.forEach((v) => { marks[v] = 'right'; }); done = true; paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- patpairs: share into 2 groups ----------
     cfg: n (the counters), adjust (Play: a stepper for n, 2 to 20), name (the line says odd or even
          at the end), static (a picture of the counters already shared).
     She presses "One to each group" until no more can be shared. Marked right when fewer than 2 are left. */
  S.widget('patpairs', (host, cfg, ctx) => {
    const live = !cfg.static && (!!ctx.free || !ctx.figure);
    const marked = live && !ctx.free && !ctx.figure;
    let n = cfg.n || 8, each = live ? 0 : Math.floor((cfg.n || 8) / 2), locked = false, fresh = false, said = '';
    const pile = () => n - 2 * each;
    const w = el('div', 'pat');
    w.innerHTML = `${live && cfg.adjust ? '<div class="pat-count"><span>Counters</span><div class="nw-ctl"><button class="nw-step" type="button" data-n="-1" aria-label="One counter fewer">−</button><b data-shown></b><button class="nw-step" type="button" data-n="1" aria-label="One more counter">+</button></div></div>' : ''}
      ${live ? '<div class="pat-pile" data-empty="None left" role="img"></div>' : ''}
      <div class="pat-trays">${[1, 2].map((k) => `<div class="pat-tray"><small>Group ${k}</small><div data-t="${k}"></div><b data-c="${k}"></b></div>`).join('')}</div>
      ${live ? '' : '<div class="pat-left"></div>'}
      <div class="pat-line" aria-live="polite"></div>
      ${live ? '<div class="pat-acts"><button class="pat-btn" type="button" data-deal>One to each group</button><button class="pat-btn quiet" type="button" data-reset>Start again</button></div><div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const pileEl = w.querySelector('.pat-pile'), line = w.querySelector('.pat-line'), note = w.querySelector('.nw-note'), leftEl = w.querySelector('.pat-left');

    function lineText() {
      const p = pile();
      if (live && each === 0) return `${n} counters to share into 2 groups.`;
      if (p >= 2) return `${each} in each group. ${p} still to share.`;
      let t = `${n} shared into 2 equal groups: ${each} in each, ${p ? 'and 1 left over' : 'none left over'}.`;
      if (cfg.name) t += ` ${n} is ${p ? 'odd' : 'even'}.`;
      return t;
    }
    function paint() {
      const p = pile();
      if (pileEl) {
        pileEl.innerHTML = p === 1 && each > 0 ? '<span class="pat-left"><i></i>1 left over</span>' : '<i></i>'.repeat(p);
        pileEl.setAttribute('aria-label', p ? `${p} ${plural(p, 'counter', 'counters')} not shared yet` : 'None left');
      }
      w.querySelectorAll('[data-t]').forEach((t) => { t.innerHTML = Array.from({ length: each }, (_, k) => `<i class="${fresh && k === each - 1 && motion() ? 'pat-new' : ''}"></i>`).join(''); });
      w.querySelectorAll('[data-c]').forEach((c) => { c.textContent = each; });
      if (leftEl) leftEl.innerHTML = pile() ? '<i></i>1 left over' : 'None left over';
      const sh = w.querySelector('[data-shown]'); if (sh) sh.textContent = n;
      w.querySelectorAll('[data-n]').forEach((b) => { b.disabled = locked || (+b.dataset.n < 0 ? n <= 2 : n >= 20); });
      const deal = w.querySelector('[data-deal]'); if (deal) deal.disabled = locked || p < 2;
      const rs = w.querySelector('[data-reset]'); if (rs) rs.disabled = locked || each === 0;
      line.textContent = lineText();
      fresh = false;
    }
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const st = ev.target.closest('[data-n]');
        if (st) { n = S.clamp(n + +st.dataset.n, 2, 20); each = 0; S.sfx('tap'); paint(); tell(`Now there are ${n} counters.`); ctx.changed(); return; }
        if (ev.target.closest('[data-deal]')) {
          if (pile() < 2) { tell('Only 1 is left. It cannot go into 2 equal groups.'); return; }
          each++; fresh = true; S.sfx('tap'); paint();
          tell(pile() >= 2 ? `One more in each group. Each group has ${each}.` : pile() === 1 ? 'Only 1 is left. It cannot go into 2 equal groups.' : 'All the counters are in the groups.');
          ctx.changed(); return;
        }
        if (ev.target.closest('[data-reset]')) { each = 0; S.sfx('tap'); paint(); tell('Back to the start.'); ctx.changed(); }
      });
      keepEnter(w);
    }
    paint();
    if (live) tell('Press “One to each group” to share.');

    return {
      speak: () => `${line.textContent} ${said}`,
      ready: () => !marked || each > 0,
      check() {
        if (!marked) return { ok: true };
        if (pile() < 2) return { ok: true };
        return { ok: false, msg: `There are still ${pile()} counters to share. Keep going.` };
      },
      retry() { paint(); },
      reveal() { each = Math.floor(n / 2); paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- pathouses: house numbers in a row ---------- */
  S.scene('pathouses', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/><circle class="kin" cx="304" cy="30" r="14"/>${[21, 23, 25, '?', 29].map((v, k) => {
    const x = 38 + k * 66;
    return `<path class="dye" d="M${x - 30} 98L${x} 68L${x + 30} 98z"/><rect class="fill" x="${x - 24}" y="98" width="48" height="62"/><rect class="paper" x="${x - 9}" y="134" width="18" height="26"/><rect class="paper" x="${x - 16}" y="105" width="32" height="22" rx="3"/><text class="pat-num${v === '?' ? ' q' : ''}" x="${x}" y="121">${v}</text>`;
  }).join('')}`);

  /* ---------- figures used below ---------- */
  const track = (seq, more) => Object.assign({ type: 'pattrack', seq }, more || {});
  const still = (seq, more) => Object.assign({ type: 'pattrack', seq, static: true }, more || {});
  const square = (from, to, hl) => ({ type: 'patgrid', static: true, cols: 10, from, to, hl });
  const pairs = (n) => ({ type: 'patpairs', static: true, n, name: true });
  const evens = (a, b) => { const out = []; for (let v = a; v <= b; v++) if (v % 2 === 0) out.push(v); return out; };

  /** Keep a sum such as 97 + 10 = 107 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'lesson', 'glyph', 'answers', 'bank', 'scene']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, ' $1 ');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-pattern', subject: 'maths', title: 'Number patterns',
    unit: 'Whole numbers',
    blurb: 'Count on and back in 2s, 5s, 10s and 100s from any number. Find the rule, fill in the missing numbers, and tell odd numbers from even ones.',
    badge: { name: 'Pattern finder', glyph: 'step' },
    lessons: [
      {
        id: 'next', title: 'What comes next?', mins: 5,
        goal: 'Count on in 2s, 5s, 10s and 100s from any number, and say what comes next.',
        screens: [
          { type: 'widget', text: 'Here is a number pattern. Each hop adds 10.', ask: 'What comes next? Type it in the gap.',
            widget: track([47, 57, 67, 77], { gaps: [3], arcs: true, rule: 'add 10 each time',
              wrong: { 68: 'That adds 1 to 67. Each hop adds 10.', 167: 'That adds 100 to 67. Each hop adds 10.', 78: 'That adds 11 to 67. Each hop adds just 10.' } }),
            hint: 'Start at 67. Count on 10 more.',
            why: '67 and 10 more is 77. The tens digit goes up by 1. The ones digit stays 7.' },
          { type: 'say', title: 'Counting on in 10s',
            text: `Counting on in 10s, only the ${term('tens digit')} changes. It goes up by 1 each time. The ones digit stays the same.`,
            fig: { type: 'pv', rows: [47, 57, 67, 77], hl: 't' } },
          { type: 'fill', mathy: true, text: 'Count on in 10s.', ask: 'Fill in the next two numbers.',
            template: '326, 336, 346, {0}, {1}', bank: ['356', '366', '347', '446'], answers: ['356', '366'],
            wrong: { 347: 'That adds 1. Each number is 10 more than the one before.', 446: 'That adds 100. Adding 10 changes a different digit.' },
            hint: 'Which digit goes up each time? Which digits stay the same?',
            why: '346, 356, 366. Counting on in 10s, only the tens digit goes up. The 3 hundreds and the 6 ones stay the same.' },
          { type: 'choice', fig: still([67, 77, 87, 97, 107], { gaps: [4], arcs: true }),
            ask: 'What comes next? 67, 77, 87, 97, …', options: ['98', '107', '197'], answer: 1, cols: true,
            wrong: { 0: '98 is only 1 more than 97. Each hop adds 10.', 2: '197 is 100 more than 97. Each hop adds only 10.' },
            hint: '97 has 9 tens. What do 9 tens and 1 more ten make?',
            why: '97 and 10 more is 107. 9 tens and 1 more ten make 10 tens, and 10 tens make a hundred. The ones digit stays 7.' },
          { type: 'say', title: 'Past a hundred',
            text: 'On this number square, counting on in 10s goes straight down. 97, 107, 117: the ones digit stays 7, and 10 tens make a new hundred.',
            fig: square(61, 120, [67, 77, 87, 97, 107, 117]) },
          { type: 'widget', text: 'Now each hop is bigger.', ask: 'Fill in the next two numbers.',
            widget: track([215, 315, 415, 515, 615], { gaps: [3, 4], arcs: true, rule: 'add 100 each time',
              wrong: { 425: 'That adds 10 to 415. Look at the hops: how much does each one add?', 416: 'That adds 1 to 415. Look at the hops: how much does each one add?', 525: 'That adds 10 to 515. Each hop adds 100.', 516: 'That adds 1 to 515. Each hop adds 100.' } }),
            hint: 'Which digit changes when you add 100?',
            why: '415, 515, 615. Adding 100, only the hundreds digit goes up. The tens and ones stay the same.' },
          { type: 'choice', text: 'Count on in 5s.',
            fig: { type: 'numline', static: true, from: 20, to: 50, step: 1, major: 5, jumps: { from: 23, by: 5, count: 3 }, marks: [23, 28, 33, 38], hideMarks: true },
            ask: 'What comes next? 23, 28, 33, 38, …', options: ['39', '43', '48'], answer: 1, cols: true,
            wrong: { 0: '39 is only 1 more than 38. Each hop adds 5.', 2: '48 is 10 more than 38. Each hop adds 5.' },
            hint: 'How far is it from 23 to 28? Add that to 38.',
            why: '38 and 5 more is 43. Counting on in 5s from 23, the ones digit goes 3, 8, 3, 8.' },
          { type: 'widget', text: 'Count on in 2s.', ask: 'Start on 35. Hop in 2s to 43.',
            widget: { type: 'numline', from: 30, to: 50, step: 1, major: 5, start: 35, target: 43, hops: [2], back: true },
            hint: 'Each hop adds 2. Say each number as you land on it.',
            why: '35, 37, 39, 41, 43. That is four hops of 2. After 39, 2 more is 41.' },
          { type: 'number', text: 'Ali has 48 stickers. He gets 10 more stickers every day.', ask: 'How many stickers does he have after 3 days?', answer: 78,
            wrong: { 51: 'That adds 3. He gets 10 stickers each day.', 58: 'That is after 1 day. He gets 10 more on each of the 3 days.', 68: 'That is after 2 days. Count one more day.', 348: 'That adds 3 hundreds. He gets 10 more each day, so count on in 10s.' },
            hint: 'Count on in 10s from 48, once for each day.',
            why: '58, 68, 78. After 3 days Ali has 78 stickers.' },
        ],
        takeaways: ['Counting on in 10s, only the tens digit goes up. The ones digit stays the same.', 'Counting on in 100s, only the hundreds digit goes up.', '97 and 10 more is 107: 10 tens make a new hundred.'],
        say: { prompt: 'In your own words: what comes after 47, 57, 67, and how do you know?', ref: 'Each number is 10 more than the one before, so the next is 77. The tens digit goes up by 1 and the ones digit stays 7.' },
      },
      {
        id: 'rule', title: 'Finding the rule', mins: 5,
        goal: 'Find the rule of a pattern, say it, and use it to fill in the missing numbers.',
        screens: [
          { type: 'choice', text: 'Here is a number pattern.', fig: still([14, 17, 20, 23, 26], { arcs: 'blank' }),
            ask: 'How much does each number go up by?', options: ['1', '3', '4'], answer: 1, cols: true, big: true,
            wrong: { 0: '1 more than 14 is 15, but the next number is 17. Count on from 14 to 17.', 2: '4 counts the 14 too. Count only the hops after 14.' },
            hint: 'Count on from 14 to 17. How many hops is that?',
            why: '14, 17, 20, 23, 26. Each number is 3 more than the one before.' },
          { type: 'say', title: 'The rule',
            text: `The ${term('rule')} says what happens each time. Here the rule is “add 3 each time”. It works for every pair of numbers.`,
            fig: still([14, 17, 20, 23, 26], { arcs: true, rule: 'add 3 each time' }) },
          { type: 'fill', text: '7, 11, 15, 19, 23', ask: 'Say the rule of this pattern.',
            template: 'The rule is {0} {1} each time.', bank: ['add', 'take away', '3', '4', '7'], answers: ['add', '4'],
            wrong: { 'take away': 'The numbers get bigger from left to right. Does the rule add or take away?', 3: '3 counts the numbers between 7 and 11. Count the hops from 7 to 11.', 7: '7 is the first number. How much more is 11 than 7?' },
            hint: 'Do the numbers get bigger or smaller? By how much each time?',
            why: '7, 11, 15, 19, 23. Each number is 4 more, so the rule is add 4 each time.' },
          { type: 'widget', text: 'Find the rule first. Then fill in the gaps.', ask: 'Fill in the missing numbers.',
            widget: track([53, 58, 63, 68, 73], { gaps: [2, 4], arcs: 'blank', rule: 'add 5 each time',
              wrong: { 59: 'That adds 1 to 58. How much more is 58 than 53?', 69: 'That adds 1 to 68. How much more is 58 than 53?', 78: 'That adds 10 to 68. How much more is 58 than 53?' } }),
            hint: 'How much more is 58 than 53? Use that step for each gap.',
            why: 'The rule is add 5 each time: 53, 58, 63, 68, 73. A gap can be in the middle or at the end.' },
          { type: 'choice', text: 'Ben sees 15, ___, 25, 30, 35. He says the rule is “add 10 each time”, because 15 to 25 is 10.',
            fig: still([15, 20, 25, 30, 35], { gaps: [1] }),
            ask: 'Is Ben right?', options: ['No. 15 and 25 are not side by side. The rule is add 5 each time.', 'Yes. 15 to 25 is 10, so the rule is add 10 each time.'], answer: 0,
            wrong: { 1: 'There is a gap between 15 and 25. Look at 25 and 30, which sit side by side.' },
            hint: 'Find two numbers that sit side by side, with no gap between them.',
            why: '25 to 30 is 5, and 30 to 35 is 5. The rule is add 5 each time, so the gap is 20.' },
          { type: 'say', title: 'Check the rule',
            text: 'To find the rule, look at two numbers that sit side by side. Then check it on the next two. A rule works every time.',
            fig: still([15, 20, 25, 30, 35], { arcs: true, rule: 'add 5 each time' }) },
          { type: 'widget', text: 'Count on in 3s: 2, 5, 8, and on.', ask: 'Tap every number in this pattern, up to 30.',
            widget: { type: 'patgrid', from: 1, to: 30, start: 2, by: 3, pre: [2, 5, 8], rule: 'add 3 each time' },
            hint: 'Count on 3 from the last number in the pattern. Keep going to the end of the square.',
            why: '2, 5, 8, 11, 14, 17, 20, 23, 26, 29. Each number is 3 more than the one before.' },
          { type: 'number', text: 'Siti counts her beads in a pattern: 9, 13, 17, 21.', ask: 'What number does she say next?', answer: 25,
            wrong: { 22: 'That adds 1. Find the rule first: how much more is 13 than 9?', 24: 'That counts 21 as one of the hops. Start counting on after 21.', 31: 'That adds 10. Find the rule first: how much more is 13 than 9?' },
            hint: 'Find the rule from 9 and 13. Then use it on 21.',
            why: 'The rule is add 4 each time. 21 and 4 more is 25.' },
          { type: 'choice', text: 'The houses on one side of a street are numbered in a pattern: 21, 23, 25, ___, 29.',
            fig: { type: 'pic', scene: 'pathouses', alt: 'Five houses in a row, numbered 21, 23, 25, a missing number, and 29.' },
            ask: 'What is the number of the missing house?', options: ['26', '27', '28'], answer: 1, cols: true,
            wrong: { 0: '26 is just 1 more than 25. What is the rule?', 2: '28 is 3 more than 25. Find the rule from 21 and 23.' },
            hint: 'Find the rule from 21 and 23. Then check that it reaches 29.',
            why: 'The rule is add 2 each time: 21, 23, 25, 27, 29.' },
        ],
        takeaways: ['The rule says what happens each time, such as “add 4 each time”.', 'Find the step from two numbers side by side, then check it on the rest.', 'Use the rule to fill a gap in the middle or at the end.'],
        say: { prompt: 'In your own words: how do you find the rule of 7, 11, 15, 19?', ref: 'Look at two numbers side by side: 11 is 4 more than 7. Check the next two: 15 is 4 more than 11. The rule is add 4 each time.' },
      },
      {
        id: 'down', title: 'Going down', mins: 5,
        goal: 'Count back in 2s, 5s, 10s and 100s, and say the rule of a pattern that goes down.',
        screens: [
          { type: 'widget', text: 'Some patterns go down.', ask: 'Start on 830. Hop back 100 at a time, to 530.',
            widget: { type: 'numline', from: 400, to: 900, step: 50, major: 100, start: 830, target: 530, hops: [100], back: true },
            hint: `Use the ${M}100 button. Watch the hundreds digit.`,
            why: '830, 730, 630, 530. Each hop takes away 100. Only the hundreds digit goes down.' },
          { type: 'say', title: 'Going down',
            text: `When the numbers get smaller, the pattern ${term('goes down')}, and the rule takes away. 830, 730, 630 is “take away 100 each time”.`,
            fig: still([830, 730, 630, 530], { arcs: true, rule: 'take away 100 each time' }) },
          { type: 'choice',
            fig: { type: 'numline', static: true, from: 50, to: 100, step: 5, major: 10, jumps: { from: 95, by: -10, count: 2 }, marks: [95, 85, 75], hideMarks: true },
            ask: 'What comes next? 95, 85, 75, …', options: ['65', '74', '85'], answer: 0, cols: true,
            wrong: { 1: '74 is only 1 less than 75. How much smaller is each number?', 2: '85 is 10 more than 75. Do these numbers get bigger or smaller?' },
            hint: 'Is the pattern going up or down? By how much each time?',
            why: 'The rule is take away 10 each time. 75 take away 10 is 65.' },
          { type: 'fill', text: '64, 59, 54, 49', ask: 'Say the rule of this pattern.',
            template: 'The rule is {0} {1} each time.', bank: ['add', 'take away', '4', '5', '10'], answers: ['take away', '5'],
            wrong: { add: 'Read the numbers from left to right. Do they get bigger or smaller?', 4: '4 counts the numbers between 59 and 64. Count the hops back from 64 to 59.', 10: 'Check 64 and 59, which sit side by side. Is that a step of 10?' },
            hint: 'Do the numbers get bigger or smaller? By how much each time?',
            why: '64, 59, 54, 49. Each number is 5 less, so the rule is take away 5 each time.' },
          { type: 'widget', text: 'Count back in 10s, past a hundred.', ask: 'Fill in the missing numbers.',
            widget: track([112, 102, 92, 82, 72], { gaps: [2, 4], arcs: true, rule: 'take away 10 each time',
              wrong: { 101: 'That takes away 1 from 102. Each hop takes away 10.', 192: '192 is bigger than 102. This pattern goes down.', 2: 'That takes away 100 from 102. Each hop takes away 10.', 81: 'That takes away 1 from 82. Each hop takes away 10.' } }),
            hint: '102 is 10 tens and 2 ones. Take away 1 ten.',
            why: '102 is 10 tens and 2 ones. Take away 1 ten, and 9 tens and 2 ones are left: 92. Then 82, 72.' },
          { type: 'choice', text: 'Count back in 2s.',
            fig: { type: 'numline', static: true, from: 40, to: 52, step: 1, major: 2, jumps: { from: 50, by: -2, count: 2 }, marks: [50, 48, 46], hideMarks: true },
            ask: 'What comes next? 50, 48, 46, …', options: ['44', '45', '48'], answer: 0, cols: true,
            wrong: { 1: '45 is only 1 less than 46. Each hop takes away 2.', 2: '48 is 2 more than 46. Is this pattern going up or down?' },
            hint: 'Each hop takes away 2. Hop back once more from 46.',
            why: '46 take away 2 is 44. The rule is take away 2 each time.' },
          { type: 'widget', text: 'Count back in 5s from 48.', ask: 'Tap every number in this pattern on the square.',
            widget: { type: 'patgrid', from: 21, to: 50, start: 48, by: -5, pre: [48], down: true, rule: 'take away 5 each time' },
            hint: 'Take away 5 from the last number in the pattern. Keep going to the top of the square.',
            why: '48, 43, 38, 33, 28, 23. Counting back in 5s, the ones digit goes 8, 3, 8, 3.' },
          { type: 'number', text: 'A box has 900 stickers. Each day, Mr Lim gives out 100 of them.', ask: 'How many stickers are left after 3 days?', answer: 600,
            wrong: { 1200: 'That adds 300. Giving stickers out makes the number go down.', 897: 'That takes away 3. He gives out 100 each day.', 870: 'That takes away 3 tens. He gives out 100 each day.', 700: 'That is after 2 days. Count back one more day.', 500: 'That is after 4 days. Count back once for each of the 3 days.' },
            hint: 'Count back in 100s from 900, once for each day.',
            why: '800, 700, 600. After 3 days, 600 stickers are left.' },
          { type: 'number', text: 'This pattern goes down: ___, 340, 330, 320.', ask: 'What is the first number?', answer: 350,
            wrong: { 310: '310 comes after 320. The gap is at the start, before 340.', 341: 'That is only 1 more than 340. Find the step first.', 440: 'That is 100 more than 340. Find the step first.', 360: 'That is 20 more than 340. Find the step first.' },
            hint: 'The first number comes just before 340. Is it bigger or smaller than 340?',
            why: 'The rule is take away 10 each time, so the number before 340 is 10 more: 350.' },
        ],
        takeaways: ['When the numbers get smaller, the pattern goes down and the rule takes away.', '830, 730, 630: take away 100 each time.', 'Counting back in 10s, 102 is followed by 92: 1 ten is taken from 10 tens.'],
        say: { prompt: 'In your own words: what is the rule for 95, 85, 75, and how do you know?', ref: 'The numbers get smaller by 10 each time, so the rule is take away 10 each time. The next number is 65.' },
      },
      {
        id: 'oddeven', title: 'Odd and even', mins: 5,
        goal: 'Tell odd and even numbers apart, by sharing into 2 groups and by looking at the ones digit.',
        screens: [
          { type: 'widget', text: 'Here are 8 counters and 2 groups.', ask: 'Press the button to give one counter to each group. Keep going.',
            widget: { type: 'patpairs', n: 8 },
            hint: 'Press “One to each group” until no more can be shared.',
            why: '8 counters make 2 equal groups of 4, with none left over.' },
          { type: 'widget', text: 'Now share 7 counters.', ask: 'Share them into 2 equal groups.',
            widget: { type: 'patpairs', n: 7 },
            hint: 'Keep pressing “One to each group” until it cannot give any more.',
            why: '7 counters make 2 groups of 3, and 1 is left over. It cannot go in a group without making the groups unequal.' },
          { type: 'say', title: 'Odd and even',
            text: `A number is ${term('even')} when it shares into 2 equal groups with none left over. A number is ${term('odd')} when 1 is left over. 8 is even. 7 is odd.`,
            fig: pairs(7) },
          { type: 'sort', text: 'Share each number into 2 equal groups in your head.', ask: 'Is each number odd or even?', bins: ['Odd', 'Even'],
            items: [['6', 1], ['9', 0], ['4', 1], ['5', 0], ['10', 1], ['3', 0]],
            hint: 'Can it be shared into 2 equal groups? Or is 1 left over?',
            why: '4, 6 and 10 share into 2 equal groups, so they are even. 3, 5 and 9 have 1 left over, so they are odd.' },
          { type: 'widget', text: 'Even numbers share into 2 equal groups.', ask: 'Tap every even number on the strip.',
            widget: { type: 'patgrid', from: 21, to: 30, pick: [22, 24, 26, 28, 30], done: '22, 24, 26, 28 and 30 are even. They are every other number.' },
            hint: 'For each number, think: can it be shared into 2 equal groups?',
            why: '22, 24, 26, 28 and 30 are even. Counting on in 2s from 22 lands on every one of them.' },
          { type: 'say', title: 'Look at the ones digit',
            text: 'Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9. Only the ones digit tells you.',
            fig: square(21, 40, evens(21, 40)) },
          { type: 'choice', text: 'Ben says 30 is odd, because 3 is odd.', fig: { type: 'pv', n: 30, hl: 'o' },
            ask: 'Is Ben right?', options: ['No. 30 ends in 0, so 30 is even.', 'Yes. 3 is odd, so 30 is odd.'], answer: 0,
            wrong: { 1: 'The 3 in 30 is in the tens place. Which digit tells you if a number is odd or even?' },
            hint: 'Look at the ones digit of 30.',
            why: 'Only the ones digit tells you. 30 ends in 0, so it is even. 30 counters share into 2 groups of 15.' },
          { type: 'choice', ask: 'Which number is even?', options: ['345', '458', '867'], answer: 1, cols: true,
            wrong: { 0: 'The 4 in 345 is in the tens place. Look at the ones digit.', 2: 'The 8 in 867 is in the hundreds place. Look at the ones digit.' },
            hint: 'Look only at the last digit of each number.',
            why: '458 ends in 8, so it is even. 345 ends in 5 and 867 ends in 7, so they are odd.' },
          { type: 'choice', text: 'Mrs Tan has 26 pupils. She puts them in pairs.', ask: 'Is one pupil left without a partner?',
            options: ['No. 26 is even, so everyone has a partner.', 'Yes. 26 is odd, so one pupil is left over.'], answer: 0,
            wrong: { 1: 'Look at the ones digit of 26. Is 6 odd or even?' },
            hint: 'A pair is a group of 2. Is 26 odd or even?',
            why: '26 ends in 6, so 26 is even. The pupils make pairs with no one left over.' },
        ],
        takeaways: ['An even number shares into 2 equal groups with none left over. An odd number has 1 left over.', 'Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.', 'Look only at the ones digit: 30 is even, even though 3 is odd.'],
        say: { prompt: 'In your own words: how can you tell if 30 is odd or even?', ref: 'Look at the ones digit. 30 ends in 0, so it is even. It shares into 2 equal groups of 15.' },
      },
    ],
    keyIdeas: [
      { id: 'step', text: 'A number pattern goes up or down by the same <b>step</b> each time. 47, 57, 67 goes up by 10 each time.', say: 'What is the step in 47, 57, 67?',
        fig: still([47, 57, 67], { arcs: true, rule: 'add 10 each time' }) },
      { id: 'tens', text: 'Counting on in 10s, only the <b>tens digit</b> changes. 97 and 10 more is 107: 10 tens make a new hundred.', say: 'What comes next: 87, 97, …?',
        fig: square(61, 120, [67, 77, 87, 97, 107, 117]) },
      { id: 'rule', text: 'The <b>rule</b> says what happens each time, such as “add 5 each time”. Find it from two numbers side by side, then check it.', say: 'How do you find the rule of a pattern?' },
      { id: 'down', text: 'When the numbers get smaller, the pattern <b>goes down</b> and the rule takes away. 830, 730, 630: take away 100 each time.', say: 'What is the rule for 830, 730, 630?',
        fig: still([830, 730, 630], { arcs: true, rule: 'take away 100 each time' }) },
      { id: 'even', text: 'An <b>even</b> number shares into 2 equal groups with none left over. An odd number has 1 left over.', say: 'What makes a number even?', fig: pairs(7) },
      { id: 'ones', text: 'To tell odd from even, look at the <b>ones digit</b>. 30 ends in 0, so 30 is even.', say: 'Is 30 odd or even? How do you know?' },
    ],
    glossary: [
      { term: 'number pattern', def: 'Numbers in an order that follows a rule. 47, 57, 67, 77 is a number pattern.' },
      { term: 'rule', def: 'What happens each time in a pattern, such as “add 10 each time” or “take away 5 each time”.' },
      { term: 'count on, count back', def: 'Count on to go up: 35, 37, 39. Count back to go down: 39, 37, 35.' },
      { term: 'even number', def: 'A number that shares into 2 equal groups with none left over. Even numbers end in 0, 2, 4, 6 or 8.' },
      { term: 'odd number', def: 'A number that has 1 left over when you share it into 2 equal groups. Odd numbers end in 1, 3, 5, 7 or 9.' },
      { term: 'ones digit', def: 'The last digit of a number. In 458, the ones digit is 8.' },
    ],
    quiz: [
      { type: 'fill', lesson: 'next', ask: 'Count on in 10s. What comes next?', template: '129, 139, 149, {0}', bank: ['150', '159', '249'], answers: ['159'],
        why: 'Counting on in 10s, the tens digit goes up by 1: 149, then 159.' },
      { type: 'choice', lesson: 'next', ask: 'What comes next? 68, 78, 88, 98, …', options: ['99', '108', '198'], answer: 1, cols: true,
        why: '98 and 10 more is 108. 9 tens and 1 more ten make a new hundred. The ones digit stays 8.' },
      { type: 'choice', lesson: 'rule', ask: 'What is the rule? 6, 10, 14, 18, 22', options: ['add 4 each time', 'add 6 each time', 'take away 4 each time'], answer: 0,
        why: 'Each number is 4 more than the one before, so the rule is add 4 each time.' },
      { type: 'number', lesson: 'rule', ask: 'A pattern goes 25, 30, ___, 40, 45. What is the missing number?', answer: 35,
        why: 'The rule is add 5 each time. 30 and 5 more is 35.' },
      { type: 'choice', lesson: 'down', ask: 'What comes next? 560, 460, 360, …', options: ['260', '350', '460'], answer: 0, cols: true,
        why: 'The rule is take away 100 each time. 360 take away 100 is 260.' },
      { type: 'fill', lesson: 'down', ask: 'Say the rule of this pattern.', template: 'The rule for 90, 85, 80, 75 is {0} 5 each time.', bank: ['add', 'take away'], answers: ['take away'],
        why: 'The numbers get smaller by 5 each time, so the rule is take away 5 each time.' },
      { type: 'choice', lesson: 'oddeven', ask: 'Which number is odd?', options: ['50', '74', '93'], answer: 2, cols: true,
        why: '93 ends in 3, so it is odd. 50 and 74 end in 0 and 4, so they are even.' },
      { type: 'choice', lesson: 'oddeven', ask: 'Is 236 odd or even?', options: ['Odd', 'Even'], answer: 1, cols: true,
        why: '236 ends in 6, so it is even.' },
    ],
    explain: [
      { q: 'Ben says 30 is an odd number, because 3 is odd. Is he right? Tell me why.',
        points: ['No, 30 is even.', 'Look at the ones digit, not the tens digit.', '30 ends in 0, and numbers that end in 0 are even.', '30 shares into 2 equal groups of 15, with none left over.'],
        model: 'Ben is not right. To tell if a number is odd or even, look at the ones digit. 30 ends in 0, so it is even. 30 things share into 2 equal groups of 15, with none left over.' },
      { q: 'Mei counts on in 10s: 77, 87, 97. She says the next number is 98. Is she right? Tell me why.',
        points: ['No, the next number is 107.', 'Counting on in 10s adds 10 each time, not 1.', '9 tens and 1 more ten make 10 tens, which is a new hundred.', 'The ones digit stays 7.'],
        model: 'Mei is not right. Counting on in 10s adds 10 each time, so the ones digit stays 7. 9 tens and 1 more ten make 10 tens, which is 1 hundred. So the next number is 107.' },
    ],
    simulate: [
      { title: 'Make a pattern', intro: 'Tap numbers on the square to mark them. The line under it says what your pattern does.',
        widget: { type: 'patgrid', from: 1, to: 50 },
        prompts: ['Mark 3, then count on in 5s. What shape do your numbers make?', 'Mark every even number. Look at their ones digits.', 'Start at 50 and count back in 4s. What is the last number you can mark?'] },
      { title: 'Odd or even?', intro: 'Choose how many counters, then share them into 2 groups.',
        widget: { type: 'patpairs', n: 9, adjust: true, name: true },
        prompts: ['Share 9. Is anything left over?', 'Try 10, 11 and 12. Which of them are even?', 'Can you find a number that leaves 2 over? Why not?'] },
      { title: 'Pattern practice', intro: 'Find the rule, then use it.',
        screens: [
          { type: 'number', ask: 'What comes next? 24, 29, 34, 39, …', answer: 44, hint: 'How much more is 29 than 24?', why: 'The rule is add 5 each time. 39 and 5 more is 44.' },
          { type: 'number', ask: 'Count back in 10s. What comes next? 125, 115, 105, …', answer: 95, hint: '105 is 10 tens and 5 ones. Take away 1 ten.', why: '105 take away 10 is 95. The rule is take away 10 each time.' },
          { type: 'number', ask: 'What comes next? 312, 412, 512, …', answer: 612, hint: 'Which digit changes each time?', why: 'The rule is add 100 each time. Only the hundreds digit goes up: 612.' },
          { type: 'fill', ask: 'Fill in the gap.', template: '16, {0}, 24, 28', bank: ['18', '20', '22'], answers: ['20'], hint: 'Find the step from 24 and 28.', why: 'The rule is add 4 each time: 16, 20, 24, 28.' },
          { type: 'choice', ask: 'What is the rule? 81, 78, 75, 72', options: ['take away 3 each time', 'add 3 each time', 'take away 2 each time'], answer: 0, hint: 'Do the numbers get bigger or smaller? By how much?', why: 'Each number is 3 less, so the rule is take away 3 each time.' },
          { type: 'choice', ask: 'Is 507 odd or even?', options: ['Odd', 'Even'], answer: 0, cols: true, hint: 'Look only at the ones digit.', why: '507 ends in 7, so it is odd.' },
          { type: 'number', ask: 'Count on in 2s. What comes next? 96, 98, 100, …', answer: 102, hint: 'Each step adds 2.', why: '100 and 2 more is 102. The rule is add 2 each time.' },
          { type: 'number', ask: 'Count on in 4s. What comes next? 13, 17, 21, …', answer: 25, hint: 'Count on 4 from 21.', why: '21 and 4 more is 25. The rule is add 4 each time.' },
        ] },
    ],
  }));
})();
