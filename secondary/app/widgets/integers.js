/* =========================================================
   Secondary Studio: interactives for integers and the real numbers
   (Sec 1, N1.3 to N1.7)
   numline   a number line: marked points, tap to place numbers,
             or hop along it from a start to reach a target
   counters  +1 and −1 counters, with zero pairs, to add and take away
   rounder   a number on a zoomed line between the two values it could
             round to, with the halfway mark
   Each follows the contract in AUTHORING.md. Loads after number.js,
   whose small helpers (.nw, .nw-line, .nw-note, .nw-ctl, .nw-step) it uses.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const MINUS = '−';
  /** A number with a true minus sign, quarters and halves as decimals, no trailing zeros. */
  const sn = (v) => { const r = Math.round(v * 1000) / 1000; return (r < 0 ? MINUS : '') + String(Math.abs(r)); };
  /** A number in brackets when negative, for writing it after an operation sign. */
  const br = (v) => (v < 0 ? `(${sn(v)})` : sn(v));
  const near = (a, b) => Math.abs(a - b) < 1e-9;

  S.css('integers', `
.iw-svg{width:100%;max-width:520px;height:auto;touch-action:manipulation;overflow:visible}
.iw-svg .ax{stroke:var(--ink2);stroke-width:1.4}
.iw-svg .tk{stroke:var(--ink3);stroke-width:1.1}
.iw-svg .tk.z{stroke:var(--ink);stroke-width:1.8}
.iw-svg .lb{font:500 12.5px var(--mono);fill:var(--ink2);text-anchor:middle}
.iw-svg .lb.z{fill:var(--ink);font-weight:600}
.iw-svg .pt{fill:var(--subj)}
.iw-svg .pt.bad{fill:var(--shu)}
.iw-svg .pt.ok{fill:var(--ok)}
.iw-svg .pl{font:600 13px var(--mono);fill:var(--ink);text-anchor:middle}
.iw-svg .cur{stroke:var(--subj);stroke-width:2;stroke-dasharray:3 3}
.iw-svg .arc{fill:none;stroke:var(--subj);stroke-width:2}
.iw-svg .arc.dn{stroke:var(--shu)}
.iw-svg .al{font:600 12.5px var(--mono);fill:var(--subj);text-anchor:middle}
.iw-svg .al.dn{fill:var(--shu)}
.iw-svg .me{fill:var(--ink)}
.iw-svg .hit{fill:transparent;cursor:pointer}
.iw-svg:focus-visible{outline:2px solid var(--subj);outline-offset:4px;border-radius:6px}
.iw-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.iw-val{font:600 18px var(--mono);min-width:64px;text-align:center}
.iw-b{appearance:none;min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--text);color:var(--ink);cursor:pointer}
.iw-b.go{background:var(--subj);border-color:var(--subj);color:var(--on)}
.iw-b:disabled{opacity:.4;cursor:default}
.iw-btns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.iw-btns .iw-b{padding:0 6px;font-size:14px;line-height:1.15;border-radius:12px}
.iw-cn .p{fill:var(--subj)}
.iw-cn .pt2{font:700 15px var(--mono);fill:var(--on);text-anchor:middle;dominant-baseline:central}
.iw-cn .n{fill:var(--paper);stroke:var(--shu);stroke-width:2}
.iw-cn .nt{font:700 17px var(--mono);fill:var(--shu);text-anchor:middle;dominant-baseline:central}
.iw-cn .zp{fill:var(--soft);stroke:var(--line2);stroke-width:1}
.iw-cn .gone{opacity:.28}
.iw-cn .rl{font:500 12.5px var(--text);fill:var(--ink2)}
.iw-rd .end{font:600 14px var(--mono);fill:var(--ink);text-anchor:middle}
.iw-rd .half{font:500 11.5px var(--mono);fill:var(--ink3);text-anchor:middle}
.iw-rd .hm{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:3 3}
.iw-rd .vl{font:600 13px var(--mono);fill:var(--subj);text-anchor:middle}
.iw-rd .va{fill:none;stroke:var(--subj);stroke-width:2}
.iw-b[aria-pressed="true"]{background:var(--subj);border-color:var(--subj);color:var(--on)}
`);

  /* ---------- numline: a number line ---------- */
  // cfg: min (−10), max (10), every (label spacing), snap (1), points [{ v, label }] to mark,
  // mode: 'show' | 'pick' | 'hop'.
  // pick: targets [v, ...] (or [{ v, label }]), placed one by one by tapping the line or with the steppers.
  // hop: start, target, unit ('' or '°C'), words ([right, left], default ['Add', 'Take away']), maxStep (10), one (one move only),
  // moves { n, size }: exactly n moves, each of size (signed), as repeated addition for multiplying (the target follows from them).
  S.widget('numline', (host, cfg, ctx) => {
    const lo = cfg.min ?? -10, hi = cfg.max ?? 10, snap = cfg.snap || 1;
    const span = hi - lo, every = cfg.every || (span <= 12 ? 1 : span <= 24 ? 2 : 5);
    const W = 340, pad = 18, u = (W - 2 * pad) / span;
    const X = (v) => pad + (v - lo) * u;
    const mode = cfg.static ? 'show' : cfg.mode || 'show';
    const Y = mode === 'hop' ? 66 : 42, VH = mode === 'hop' ? 118 : 82;
    const unit = cfg.unit ? (cfg.unit === '°C' ? ' °C' : ' ' + cfg.unit) : '';
    const targets = (cfg.targets || []).map((t) => (typeof t === 'object' ? t : { v: t, label: sn(t) }));
    let placed = [], wrong = null, cur = mode === 'pick' ? 0 : null;
    let pos = cfg.start ?? 0, moves = [], size = 1;
    const words = cfg.words || ['Add', 'Take away'];
    const maxStep = cfg.maxStep || 10;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="nw-line iw-head"></div><svg class="iw-svg" viewBox="0 0 ${W} ${VH}" ${mode === 'pick' ? 'tabindex="0" role="application"' : 'role="img"'}></svg><div class="iw-ctl"></div><div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.iw-head'), ctl = w.querySelector('.iw-ctl'), note = w.querySelector('.nw-note');

    function axis() {
      let s = `<line class="ax" x1="${pad - 8}" y1="${Y}" x2="${W - pad + 8}" y2="${Y}"/><path class="ax" d="M${W - pad + 8} ${Y}l-6 -4M${W - pad + 8} ${Y}l-6 4M${pad - 8} ${Y}l6 -4M${pad - 8} ${Y}l6 4" fill="none"/>`;
      // a tick for every whole number, unless they would crowd closer than 8 px: then a fifth of the label spacing
      const minor = snap < 1 ? snap : u >= 8 || every % 5 ? 1 : every / 5;
      for (let k = 0; k <= Math.round(span / minor); k++) {
        const v = lo + k * minor, whole = near(v, Math.round(v));
        const z = near(v, 0), big = whole && near(((Math.round(v) - lo) % every + every) % every, 0);
        s += `<line class="tk${z ? ' z' : ''}" x1="${X(v)}" y1="${Y - (whole ? 7 : 4)}" x2="${X(v)}" y2="${Y + (whole ? 7 : 4)}"/>`;
        if (big || z) s += `<text class="lb${z ? ' z' : ''}" x="${X(v)}" y="${Y + 24}">${sn(Math.round(v))}</text>`;
      }
      return s;
    }
    const dot = (v, label, cls) => `<circle class="pt ${cls || ''}" cx="${X(v)}" cy="${Y}" r="6.5"/>${label != null ? `<text class="pl" x="${X(v)}" y="${Y - 16}">${label}</text>` : ''}`;
    function hopArc(a, b, k) {
      const r = Math.abs(X(b) - X(a)) / 2, up = b >= a, mid = (X(a) + X(b)) / 2, hgt = Math.min(34, 10 + r * 0.5) + k * 4;
      const d = b - a;
      return `<path class="arc${up ? '' : ' dn'}" d="M${X(a)} ${Y - 8}Q${mid} ${Y - 8 - 2 * hgt} ${X(b)} ${Y - 8}"/><path class="arc${up ? '' : ' dn'}" d="M${X(b)} ${Y - 8}l${up ? -7 : 7} -4M${X(b)} ${Y - 8}l${up ? -5 : 5} -8"/><text class="al${up ? '' : ' dn'}" x="${mid}" y="${Y - 12 - hgt}">${d > 0 ? '+' : MINUS}${sn(Math.abs(d))}</text>`;
    }

    function paint(msg, bad) {
      let s = axis();
      if (mode === 'show') (cfg.points || []).forEach((p) => { s += dot(p.v, p.label ?? sn(p.v)); });
      if (mode === 'pick') {
        placed.forEach((p, k) => { s += dot(p, targets[k].label, 'ok'); });
        if (wrong != null) s += dot(wrong, null, 'bad');
        if (cur != null && placed.length < targets.length) s += `<line class="cur" x1="${X(cur)}" y1="${Y - 20}" x2="${X(cur)}" y2="${Y + 12}"/>`;
        s += `<rect class="hit" x="0" y="${Y - 40}" width="${W}" height="80"/>`;
        const next = targets[placed.length];
        head.innerHTML = next ? `Place ${next.label}` : 'Every number is placed.';
        ctl.querySelector('.iw-val').textContent = sn(cur);
        ctl.querySelectorAll('button').forEach((b) => { b.disabled = !next; });
      }
      if (mode === 'hop') {
        let a = cfg.start ?? 0;
        moves.forEach((d, k) => { s += hopArc(a, a + d, k); a += d; });
        s += `<circle class="me" cx="${X(pos)}" cy="${Y}" r="7"/>`;
        s += `<text class="pl" x="${X(cfg.start ?? 0)}" y="${Y + 44}" style="font-weight:500;fill:var(--ink2)">start</text>`;
        head.innerHTML = moves.length ? `${sn(cfg.start ?? 0)}${moves.map((d) => (d > 0 ? ' + ' : ` ${MINUS} `) + sn(Math.abs(d))).join('')} = ${sn(pos)}${unit}` : `At ${sn(pos)}${unit}`;
        ctl.querySelector('.iw-val').textContent = sn(size);
        ctl.querySelector('[data-d="-1"]').disabled = size <= 1;
        ctl.querySelector('[data-d="1"]').disabled = size >= maxStep;
        ctl.querySelector('[data-go="1"]').disabled = pos + size > hi;
        ctl.querySelector('[data-go="-1"]').disabled = pos - size < lo;
      }
      svg.innerHTML = s;
      svg.setAttribute('aria-label', mode === 'hop' ? `Number line from ${sn(lo)} to ${sn(hi)}, at ${sn(pos)}` : `Number line from ${sn(lo)} to ${sn(hi)}`);
      if (mode === 'show') { head.remove(); ctl.remove(); if (!msg) note.remove(); }
      note.textContent = msg || '';
      note.classList.toggle('bad', !!bad);
    }

    if (mode === 'pick') {
      cur = Math.round((lo + hi) / 2 / snap) * snap;
      ctl.innerHTML = `<button class="nw-step" type="button" data-d="-1" aria-label="Move left">${MINUS}</button><span class="iw-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Move right">+</button><button class="iw-b go" type="button" data-put>Place it here</button>`;
      const put = (v) => {
        const next = targets[placed.length]; if (!next || cfg.static) return;
        cur = v;
        if (near(v, next.v)) { placed.push(next.v); wrong = null; paint(placed.length < targets.length ? `${next.label} is placed.` : 'Every number is in its place.'); ctx.changed(); return; }
        wrong = v;
        const why = near(v, -next.v) && !near(v, 0) ? `That is ${sn(v)}, on the other side of 0. ${next.v < 0 ? 'Negative numbers are to the left of 0.' : 'Positive numbers are to the right of 0.'}` : `That is ${sn(v)}. Count the steps from 0 to ${next.label}.`;
        paint(why, true);
      };
      const fromEvent = (ev) => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return S.clamp(Math.round((lo + (p.x - pad) / u) / snap) * snap, lo, hi); };
      svg.addEventListener('click', (ev) => { if (ev.target.closest('.hit')) put(fromEvent(ev)); });
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-put')) { put(cur); return; }
        cur = S.clamp(Math.round((cur + (+b.dataset.d) * snap) / snap) * snap, lo, hi); wrong = null; paint();
      });
      svg.addEventListener('keydown', (ev) => {
        if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') { ev.preventDefault(); cur = S.clamp(Math.round((cur + (ev.key === 'ArrowRight' ? snap : -snap)) / snap) * snap, lo, hi); wrong = null; paint(); }
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); put(cur); }
      });
    }
    if (mode === 'hop') {
      ctl.innerHTML = `<div class="iw-ctl"><span class="small">Move by</span><button class="nw-step" type="button" data-d="-1" aria-label="Smaller move">${MINUS}</button><span class="iw-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Bigger move">+</button></div><div class="iw-ctl"><button class="iw-b" type="button" data-go="-1">${words[1]}</button><button class="iw-b" type="button" data-go="1">${words[0]}</button></div>`;
      ctl.style.flexDirection = 'column';
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || cfg.static) return;
        if (b.dataset.d) { size = S.clamp(size + (+b.dataset.d), 1, maxStep); paint(); return; }
        if (b.dataset.go) {
          if (cfg.one && moves.length) { moves = []; pos = cfg.start ?? 0; }
          const d = (+b.dataset.go) * size; moves.push(d); pos += d;
          const start = pos - d;
          const cross = (start < 0 && pos > 0) || (start > 0 && pos < 0);
          paint(`${d > 0 ? words[0] : words[1]} ${sn(size)}: from ${sn(start)} to ${sn(pos)}${unit}${cross ? `, crossing 0 after ${sn(Math.abs(start))}` : ''}.`);
          ctx.changed();
        }
      });
    }
    paint();
    return {
      ready: () => (mode === 'pick' ? placed.length === targets.length : mode === 'hop' ? moves.length > 0 : true),
      check() {
        if (mode === 'pick') return { ok: placed.length === targets.length };
        if (mode === 'hop' && cfg.moves) {
          const { n: want, size: each } = cfg.moves, word = `${each > 0 ? '+' : MINUS}${sn(Math.abs(each))}`;
          if (!moves.every((d) => near(d, each))) return { ok: false, msg: `Every move should be ${word}. Start again and make ${want} moves of ${word}.` };
          if (moves.length !== want) return { ok: false, msg: `You made ${moves.length} move${moves.length === 1 ? '' : 's'} of ${word}. The question asks for ${want}.` };
          return { ok: true };
        }
        if (mode === 'hop') {
          const ok = near(pos, cfg.target) && (!cfg.one || moves.length === 1);
          return { ok, msg: ok ? '' : near(pos, cfg.target) ? 'You reached it, but in more than one move. Find the single move.' : `You ended at ${sn(pos)}${unit}. Read the question again: which way, and how far?` };
        }
        return { ok: true };
      },
      retry() { wrong = null; if (mode === 'hop') { moves = []; pos = cfg.start ?? 0; } paint(); },
      reveal() {
        if (mode === 'pick') { placed = targets.map((t) => t.v); wrong = null; paint('Every number is in its place.'); }
        if (mode === 'hop' && cfg.moves) { moves = new Array(cfg.moves.n).fill(cfg.moves.size); pos = (cfg.start ?? 0) + cfg.moves.n * cfg.moves.size; size = Math.abs(cfg.moves.size); paint(); }
        else if (mode === 'hop') { moves = [cfg.target - (cfg.start ?? 0)]; pos = cfg.target; size = Math.abs(moves[0]); paint(); }
      },
    };
  });

  /* ---------- counters: +1 and −1 counters, with zero pairs ---------- */
  // cfg: start (an integer) or pos and neg (counts, so zero pairs can be shown at the start), static.
  // task { op: 'add' | 'take', sign: 1 | −1, count }: work out start + or − (sign × count) with those counters only, zero pairs allowed.
  // goal { value, total }: make value with exactly total counters.
  S.widget('counters', (host, cfg, ctx) => {
    const start = cfg.start ?? 0;
    const init = () => (cfg.pos != null ? [cfg.pos, cfg.neg || 0] : start >= 0 ? [start, 0] : [0, -start]);
    let [p, n] = init(), ops = [], gone = { p: 0, n: 0 }, pairsAdded = 0, moved = false;
    const MAX = 12;
    const t = cfg.task;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="nw-line iw-head"></div><svg class="iw-svg iw-cn" role="img"></svg><div class="iw-btns"></div><div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.iw-head'), btns = w.querySelector('.iw-btns'), note = w.querySelector('.nw-note');
    const value = () => p - n;
    const startVal = () => { const [a, b] = init(); return a - b; };
    function expr() {
      let s = sn(startVal());
      ops.forEach((o) => { const v = o.sign * o.k; s += o.op === 'add' ? ` + ${br(v)}` : ` ${MINUS} ${br(v)}`; });
      return s;
    }
    function paint(msg, bad) {
      const z = Math.min(p, n), ep = p - z, en = n - z;
      const cols = z + Math.max(ep + gone.p, en + gone.n);
      const cw = Math.min(40, 322 / Math.max(cols, 1)), r = Math.min(16, cw / 2 - 2);
      const y1 = r + 8, y2 = y1 + 2 * r + 12, H = y2 + r + 10;
      let s = '', x = 170 - (cols * cw) / 2 + cw / 2;
      const pc = (cx, cy, cls) => `<g class="${cls || ''}"><circle class="p" cx="${cx}" cy="${cy}" r="${r}"/><text class="pt2" x="${cx}" y="${cy + 0.5}" style="font-size:${Math.max(11, r * 1.25)}px">+</text></g>`;
      const nc = (cx, cy, cls) => `<g class="${cls || ''}"><circle class="n" cx="${cx}" cy="${cy}" r="${r - 1}"/><text class="nt" x="${cx}" y="${cy}" style="font-size:${Math.max(12, r * 1.4)}px">${MINUS}</text></g>`;
      for (let k = 0; k < z; k++, x += cw) s += `<rect class="zp" x="${x - cw / 2 + 1}" y="${y1 - r - 4}" width="${cw - 2}" height="${y2 - y1 + 2 * r + 8}" rx="${Math.min(10, cw / 2)}"/>` + pc(x, y1) + nc(x, y2);
      const x0 = x;
      for (let k = 0; k < ep; k++) s += pc(x0 + k * cw, y1);
      for (let k = 0; k < en; k++) s += nc(x0 + k * cw, y2);
      for (let k = 0; k < gone.p; k++) s += pc(x0 + (ep + k) * cw, y1, 'gone');
      for (let k = 0; k < gone.n; k++) s += nc(x0 + (en + k) * cw, y2, 'gone');
      if (!p && !n && !gone.p && !gone.n) s += `<text class="rl" x="170" y="${(y1 + y2) / 2 + 4}" text-anchor="middle">No counters: the value is 0</text>`;
      svg.setAttribute('viewBox', `0 0 340 ${H}`);
      svg.innerHTML = s;
      svg.setAttribute('aria-label', `${p} positive and ${n} negative counters${z ? `, ${z} zero pair${z > 1 ? 's' : ''}` : ''}, worth ${sn(value())}`);
      head.innerHTML = ops.length ? `${expr()} = ${sn(value())}` : `Value ${sn(value())}`;
      const summary = `${p} positive, ${n} negative${z ? `: ${z} zero pair${z > 1 ? 's cancel' : ' cancels'}` : ''}.`;
      note.textContent = msg || summary;
      note.classList.toggle('bad', !!bad);
      if (!cfg.static) {
        btns.querySelector('[data-a="add1"]').disabled = p >= MAX;
        btns.querySelector('[data-a="addm"]').disabled = n >= MAX;
        btns.querySelector('[data-a="pair"]').disabled = p >= MAX || n >= MAX;
      }
    }
    const push = (op, sign) => { const last = ops[ops.length - 1]; if (last && last.op === op && last.sign === sign) last.k++; else ops.push({ op, sign, k: 1 }); };
    if (!cfg.static) {
      btns.innerHTML = [['add1', 'Add +1'], ['addm', `Add ${MINUS}1`], ['pair', 'Add a zero pair'], ['take1', 'Take away +1'], ['takem', `Take away ${MINUS}1`], ['reset', 'Start again']]
        .map(([a, l]) => `<button type="button" class="iw-b" data-a="${a}">${l}</button>`).join('');
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        const a = b.dataset.a; moved = true; gone = { p: 0, n: 0 };
        if (a === 'reset') { [p, n] = init(); ops = []; pairsAdded = 0; moved = false; paint('Back to the start.'); ctx.changed(); return; }
        if (a === 'add1') { p++; push('add', 1); paint(n ? 'You added +1. It makes a zero pair with a −1.' : 'You added +1: the value goes up by 1.'); }
        if (a === 'addm') { n++; push('add', -1); paint(p ? 'You added −1. It makes a zero pair with a +1.' : 'You added −1: the value goes down by 1.'); }
        if (a === 'pair') { p++; n++; pairsAdded++; paint(`You added a zero pair, a +1 and a −1 worth 0: the value stays ${sn(value())}.`); }
        if (a === 'take1') {
          if (!p) { paint('There is no +1 counter to take away. Add a zero pair first: it is worth 0, so the value does not change.', true); ctx.changed(); return; }
          p--; gone.p = 1; push('take', 1); paint(n >= p + 1 ? 'You took away +1, leaving its −1 partner behind: the value goes down by 1.' : 'You took away +1: the value goes down by 1.');
        }
        if (a === 'takem') {
          if (!n) { paint('There is no −1 counter to take away. Add a zero pair first: it is worth 0, so the value does not change.', true); ctx.changed(); return; }
          n--; gone.n = 1; push('take', -1); paint(p >= n + 1 ? 'You took away −1, leaving its +1 partner behind: the value goes up by 1.' : 'You took away −1: the value goes up by 1.');
        }
        ctx.changed();
      });
    } else btns.remove();
    paint();
    const want = () => startVal() + (t.op === 'add' ? 1 : -1) * t.sign * t.count;
    return {
      ready: () => (cfg.static ? true : moved),
      check() {
        if (t) {
          const real = ops.filter((o) => o.k);
          const right = real.length === 1 && real[0].op === t.op && real[0].sign === t.sign;
          const word = `${t.op === 'add' ? 'add' : 'take away'} ${t.count === 1 ? 'one' : t.count} ${t.sign < 0 ? MINUS : '+'}1 counter${t.count > 1 ? 's' : ''}`;
          if (!right) return { ok: false, msg: `To work this out, only ${word}, adding zero pairs whenever you need them. Start again and try that.` };
          if (real[0].k !== t.count) return { ok: false, msg: `You ${t.op === 'add' ? 'added' : 'took away'} ${real[0].k}. The question asks you to ${word}.` };
          return { ok: near(value(), want()) };
        }
        if (cfg.goal) {
          const ok = near(value(), cfg.goal.value) && p + n === cfg.goal.total;
          return { ok, msg: ok ? '' : !near(value(), cfg.goal.value) ? `Your counters are worth ${sn(value())}, not ${sn(cfg.goal.value)}.` : `Worth ${sn(value())}, but with ${p + n} counters, not ${cfg.goal.total}. A zero pair changes the count, not the value.` };
        }
        return { ok: true };
      },
      retry() { gone = { p: 0, n: 0 }; paint(); },
      reveal() {
        [p, n] = init(); ops = []; gone = { p: 0, n: 0 }; moved = true;
        if (t) {
          if (t.op === 'add') { if (t.sign > 0) p += t.count; else n += t.count; ops.push({ op: 'add', sign: t.sign, k: t.count }); }
          else { const have = t.sign > 0 ? p : n; const need = Math.max(0, t.count - have); p += need; n += need; if (t.sign > 0) p -= t.count; else n -= t.count; ops.push({ op: 'take', sign: t.sign, k: t.count }); }
        } else if (cfg.goal) {
          const v = cfg.goal.value, tot = cfg.goal.total; p = (tot + v) / 2; n = (tot - v) / 2;
        }
        paint();
      },
    };
  });

  /* ---------- rounder: a number between the two values it could round to ---------- */
  // cfg: value (a string, so the arithmetic is exact: '3.14159'), and one of dp, sf or nearest (10, 100, 1000);
  // mode: 'pick' (tap the value it rounds to) | 'free' (change the places, decimal places or significant figures); static.
  // Positive values only.
  S.widget('rounder', (host, cfg, ctx) => {
    const [ia, fa = ''] = String(cfg.value).split('.');
    const M = BigInt(ia + fa), e = -fa.length;
    const P = (k) => 10n ** BigInt(k);
    const lead = M.toString().length - 1 + e; // the first significant figure is in the 10^lead place
    const sigDigits = M.toString().replace(/0+$/, '').length;
    const free = !cfg.static && (cfg.mode === 'free' || !!ctx.free);
    const mode = cfg.static ? 'show' : free ? 'free' : 'pick';
    let kind = cfg.sf != null ? 'sf' : cfg.nearest != null ? 'nearest' : 'dp';
    let places = cfg.sf ?? cfg.dp ?? 0;
    let chosen = null, shown = mode !== 'pick';
    const grp = (a) => a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    /** N × 10^u as a decimal string, keeping the zeros that show its accuracy. */
    const fmt = (N, u) => {
      if (u >= 0) return grp((N * P(u)).toString());
      const t = N.toString().padStart(-u + 1, '0');
      return `${grp(t.slice(0, t.length + u))}.${t.slice(t.length + u)}`;
    };
    const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
    const NEAR = { 1: 'whole number', 10: 'ten', 100: 'hundred', 1000: 'thousand', 10000: 'ten thousand' };
    const maxPlaces = () => (kind === 'dp' ? Math.max(0, -e - 1) : Math.max(1, sigDigits - 1));
    function calc() {
      const u = kind === 'dp' ? -places : kind === 'sf' ? lead - places + 1 : Math.round(Math.log10(cfg.nearest));
      const k = u - e;
      if (k <= 0) return { u, exact: true };
      const q = M / P(k), r = M % P(k), up = r * 2n >= P(k);
      return { u, k, q, up, t: Number(r) / Number(P(k)), next: Number(r / P(k - 1)), lo: fmt(q, u), hi: fmt(q + 1n, u), half: fmt(q * 10n + 5n, u - 1) };
    }
    const value = fmt(M, e);
    const what = () => (kind === 'dp' && !places ? 'the nearest whole number' : kind === 'dp' ? `${places} decimal place${places === 1 ? '' : 's'}` : kind === 'sf' ? `${places} significant figure${places === 1 ? '' : 's'}` : `the nearest ${NEAR[cfg.nearest] || cfg.nearest}`);
    const placeWord = (c) => (kind === 'dp' && !places ? 'units digit' : kind === 'dp' ? `${ORD[places]} decimal place` : kind === 'sf' ? `${ORD[places]} significant figure` : `${NEAR[cfg.nearest]}s digit`);
    const w = el('div', 'nw');
    w.innerHTML = `<div class="nw-line iw-head"></div><svg class="iw-svg iw-rd" viewBox="0 0 340 104" role="img"></svg><div class="iw-ctl"></div><div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.iw-head'), ctl = w.querySelector('.iw-ctl'), note = w.querySelector('.nw-note');
    const X = (t) => 52 + t * 236, Y = 58;
    /** Keep a label of about 8 px a character inside the picture. */
    const fit = (x, str, px = 8) => { const h = (str.length * px) / 2 + 2; return Math.max(h, Math.min(340 - h, x)); };
    function reason(c) {
      return `The digit after the ${placeWord(c)} is ${c.next}, which is ${c.up ? '5 or more, so it rounds up' : 'less than 5, so it rounds down'} to ${c.up ? c.hi : c.lo}.`;
    }
    function paint(msg, bad) {
      const c = calc();
      if (c.exact) {
        svg.innerHTML = `<line class="ax" x1="${X(0)}" y1="${Y}" x2="${X(1)}" y2="${Y}"/><text class="end" x="170" y="${Y + 30}">${value}</text>`;
        head.innerHTML = `${value} to ${what()}`;
        note.textContent = `${value} needs no rounding to ${what()}: it is already exact.`;
        return;
      }
      let g = `<line class="ax" x1="${X(0) - 10}" y1="${Y}" x2="${X(1) + 10}" y2="${Y}"/>`;
      for (let i = 0; i <= 10; i++) g += i === 5 ? `<line class="hm" x1="${X(0.5)}" y1="${Y - 12}" x2="${X(0.5)}" y2="${Y + 12}"/>` : `<line class="tk${i % 10 ? '' : ' z'}" x1="${X(i / 10)}" y1="${Y - (i % 10 ? 5 : 9)}" x2="${X(i / 10)}" y2="${Y + (i % 10 ? 5 : 9)}"/>`;
      g += `<text class="end" x="${fit(X(0), c.lo, 8.6)}" y="${Y + 30}">${c.lo}</text><text class="end" x="${fit(X(1), c.hi, 8.6)}" y="${Y + 30}">${c.hi}</text><text class="half" x="${X(0.5)}" y="${Y + 28}">halfway ${c.half}</text>`;
      const vx = X(c.t);
      if (shown) {
        const tx = X(c.up ? 1 : 0), mid = (vx + tx) / 2, hgt = 16 + Math.abs(tx - vx) * 0.12;
        g += `<path class="va" d="M${vx} ${Y - 8}Q${mid} ${Y - 8 - hgt} ${tx} ${Y - 10}"/><path class="va" d="M${tx} ${Y - 10}l${c.up ? -7 : 7} -3M${tx} ${Y - 10}l${c.up ? -4 : 4} -7"/>`;
      }
      g += `<circle class="pt" cx="${vx}" cy="${Y}" r="6"/><text class="vl" x="${fit(vx, value)}" y="${shown ? 17 : Y - 16}">${value}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `${value} lies between ${c.lo} and ${c.hi}; the halfway mark is ${c.half}`);
      head.innerHTML = shown ? `${value} = ${c.up ? c.hi : c.lo} to ${what()}` : `${value} to ${what()}`;
      if (mode === 'pick') ctl.querySelectorAll('[data-c]').forEach((b) => { b.textContent = b.dataset.c === 'lo' ? c.lo : c.hi; b.setAttribute('aria-pressed', String(chosen === b.dataset.c)); });
      if (mode === 'free') {
        ctl.querySelector('.iw-val').textContent = String(places);
        ctl.querySelector('[data-d="-1"]').disabled = places <= (kind === 'dp' ? 0 : 1);
        ctl.querySelector('[data-d="1"]').disabled = places >= maxPlaces();
        ctl.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === kind)));
      }
      note.textContent = msg || (shown ? reason(c) : chosen ? '' : `Is ${value} nearer ${c.lo} or ${c.hi}?`);
      note.classList.toggle('bad', !!bad);
    }
    if (mode === 'pick') {
      ctl.innerHTML = '<button class="iw-b" type="button" data-c="lo"></button><button class="iw-b" type="button" data-c="hi"></button>';
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; chosen = b.dataset.c; paint(); ctx.changed(); });
    } else if (mode === 'free') {
      ctl.style.flexDirection = 'column';
      ctl.innerHTML = `<div class="iw-ctl"><button class="iw-b" type="button" data-k="dp">Decimal places</button><button class="iw-b" type="button" data-k="sf">Significant figures</button></div><div class="iw-ctl"><button class="nw-step" type="button" data-d="-1" aria-label="Fewer">${MINUS}</button><span class="iw-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="More">+</button></div>`;
      if (kind === 'nearest') { kind = 'sf'; places = Math.max(1, lead - Math.round(Math.log10(cfg.nearest)) + 1); }
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.k) { kind = b.dataset.k; places = S.clamp(places, kind === 'dp' ? 0 : 1, maxPlaces()); }
        if (b.dataset.d) places = S.clamp(places + (+b.dataset.d), kind === 'dp' ? 0 : 1, maxPlaces());
        paint();
      });
    } else ctl.remove();
    paint();
    return {
      ready: () => mode !== 'pick' || chosen != null,
      check() {
        if (mode !== 'pick') return { ok: true };
        const c = calc(), ok = chosen === (c.up ? 'hi' : 'lo');
        if (ok) { shown = true; paint(); return { ok }; }
        return { ok, msg: `Look at the digit after the ${placeWord(c)}. Is ${value} past the halfway mark, ${c.half}?` };
      },
      retry() { chosen = null; paint(); },
      reveal() { const c = calc(); chosen = c.up ? 'hi' : 'lo'; shown = true; paint(); },
    };
  });

  S.int = { sn, br };
})();
