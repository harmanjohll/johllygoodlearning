/* =========================================================
   Secondary Studio: interactives for mensuration (Sec 1, G5)
   slant      a parallelogram on centimetre squares: push its top along,
              or cut off one end and slide it across to make a rectangle.
              With `hinge`, the sides keep their length and it sags
   trapz      a trapezium, and a copy of it turned round to make a
              parallelogram; shrink the top side and it is a triangle
   cutup      an L shape, its area worked out in three ways
   bite       a rectangle with a bite out of a corner or a side: what
              happens to the area and to the perimeter
   mfig       a still figure to scale: straight sides and arcs, shaded
              or cut away, with its lengths marked
   Lengths are in centimetres unless a label says otherwise, and y goes
   up. Each follows the contract in AUTHORING.md. Class prefix: mn-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, clamp = S.clamp;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const px = (n) => +n.toFixed(2);
  const n1 = (v) => { const x = Math.round(v * 10) / 10; return Number.isInteger(x) ? String(x) : x.toFixed(1); };

  S.css('mensure', `
.mn-svg{width:100%;max-width:520px;height:auto;display:block;overflow:visible;touch-action:manipulation}
.mn-svg .gr{stroke:var(--line2);stroke-width:.8;opacity:.75}
.mn-svg .sh{fill:color-mix(in srgb,var(--subj) 17%,transparent);stroke:none}
.mn-svg .sh.b{fill:color-mix(in srgb,var(--shu) 17%,transparent)}
.mn-svg .sh.c{fill:color-mix(in srgb,var(--ink3) 20%,transparent)}
.mn-svg .cut{fill:var(--paper);stroke:none}
.mn-svg .ln{fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.mn-svg .ln.da{stroke:var(--ink3);stroke-width:1.5;stroke-dasharray:5 4}
.mn-svg .ln.hi{stroke:var(--shu);stroke-width:3}
.mn-svg .ln.th{stroke:var(--ink2);stroke-width:1.3}
.mn-svg .dm{stroke:var(--ink2);stroke-width:1.1;fill:none}
.mn-svg .t{font:500 13px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round;pointer-events:none}
.mn-svg .t.h{fill:var(--shu)}
.mn-svg .t.x{font:italic 500 18px var(--math)}
.mn-svg .pa{stroke:var(--ink);stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
.mn-svg .hd{fill:var(--subj);stroke:var(--paper);stroke-width:2.5}
.mn-svg .hit{fill:transparent;cursor:grab;touch-action:none}
.mn-svg .ci{fill:color-mix(in srgb,#7A5C3E 26%,var(--paper));stroke:var(--ink);stroke-width:1.6}
.mn-read{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 20px;font:500 15px var(--text);color:var(--ink2);min-height:23px}
.mn-read b{font:600 16px var(--mono);color:var(--ink);margin-left:5px}
.mn-sum{font:500 16px var(--text);color:var(--ink);text-align:center;line-height:1.5;min-height:24px}
.mn-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mn-b{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--text);color:var(--ink);cursor:pointer}
.mn-b[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.mn-b:disabled{opacity:.4;cursor:default}
.mn-b:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.mn-st{display:inline-flex;align-items:center;gap:7px}
.mn-st output{font:600 16px var(--mono);min-width:58px;text-align:center}
.mn-ctls{display:grid;gap:8px;justify-items:center}
`);

  /* ---------- drawing ---------- */
  const U = 24; // pixels for one centimetre on the grid
  const poly = (pts, cls) => `<path class="${cls}" d="M${pts.map((p) => p.map(px).join(' ')).join('L')}Z"/>`;
  const seg = (p, q, cls = 'ln') => `<line class="${cls}" x1="${px(p[0])}" y1="${px(p[1])}" x2="${px(q[0])}" y2="${px(q[1])}"/>`;
  const txt = (x, y, s, cls = '') => `<text class="t${cls ? ' ' + cls : ''}" x="${px(x)}" y="${px(y)}">${esc(s)}</text>`;
  /** Centimetre squares: c across and r up, from the bottom left corner [x, y]. */
  function grid(x, y, c, r) { let g = ''; for (let i = 0; i <= c; i++) g += seg([x + i * U, y], [x + i * U, y - r * U], 'gr'); for (let j = 0; j <= r; j++) g += seg([x, y - j * U], [x + c * U, y - j * U], 'gr'); return g; }
  /** The little square of a right angle at p, along the directions u and v (each a sign pair). */
  const right = (p, u, v, r = 8) => `<path class="dm" d="M${px(p[0] + u[0] * r)} ${px(p[1] + u[1] * r)}L${px(p[0] + (u[0] + v[0]) * r)} ${px(p[1] + (u[1] + v[1]) * r)}L${px(p[0] + v[0] * r)} ${px(p[1] + v[1] * r)}"/>`;
  /** An arrowhead halfway along a side: parallel sides carry the same number. */
  function arrow(p, q, n = 1, k = 0.5) {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]); let g = '';
    for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 6 + 3, c = [p[0] + (q[0] - p[0]) * k + o * Math.cos(a), p[1] + (q[1] - p[1]) * k + o * Math.sin(a)]; g += `<path class="pa" d="M${px(c[0] + 9 * Math.cos(a + 2.62))} ${px(c[1] + 9 * Math.sin(a + 2.62))}L${px(c[0])} ${px(c[1])}L${px(c[0] + 9 * Math.cos(a - 2.62))} ${px(c[1] + 9 * Math.sin(a - 2.62))}"/>`; }
    return g;
  }
  /** A measured length beside p to q, off pixels to its left as you go from p to q (screen). */
  function dim(p, q, s, off = 14, cls = '') {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d], n = [u[1], -u[0]], o = (r, w) => [r[0] + n[0] * w, r[1] + n[1] * w];
    off = Math.sign(off) * Math.max(Math.abs(off), Math.abs(n[0]) * (s.length * 3.4 + 6)); // an upright length needs room for its label
    const a = o(p, off), b = o(q, off), t = Math.sign(off) * 4;
    return seg(a, b, 'dm') + seg(o(a, -t), o(a, t), 'dm') + seg(o(b, -t), o(b, t), 'dm') + txt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, s, cls);
  }

  /* ---------- controls ---------- */
  /** A minus and plus control: { label, value, min, max, step, fmt, onChange }. */
  function stepper(o) {
    const w = el('div', 'nw-ctl', `<span class="small">${o.label}</span><span class="mn-st"><button class="nw-step" type="button" data-d="-1" aria-label="${o.label}: less">−</button><output aria-live="polite"></output><button class="nw-step" type="button" data-d="1" aria-label="${o.label}: more">+</button></span>`);
    let v = o.value, off = false; const st = o.step || 1;
    const paint = () => { w.querySelector('output').textContent = o.fmt ? o.fmt(v) : `${n1(v)} cm`; w.querySelectorAll('[data-d]').forEach((b) => { b.disabled = off || (+b.dataset.d < 0 ? v <= o.min : v >= o.max); }); };
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const nv = clamp(v + +b.dataset.d * st, o.min, o.max); if (nv === v) return; v = nv; paint(); o.onChange(v); });
    paint();
    return { node: w, set(nv, lim) { v = nv; if (lim) Object.assign(o, lim); paint(); }, lock(on) { off = on; paint(); } };
  }
  /** Run fn(k) for k from 0 to 1, or straight to 1 with reduced motion. Returns a function that stops it. */
  function tween(host, ms, fn, done) {
    if (S.reducedMotion()) { fn(1); if (done) done(); return () => {}; }
    let raf = null; const t0 = performance.now();
    const go = (now) => { if (!host.isConnected) return; const k = clamp((now - t0) / ms, 0, 1); fn(k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)); if (k < 1) raf = requestAnimationFrame(go); else { raf = null; if (done) done(); } };
    raf = requestAnimationFrame(go);
    return () => { if (raf) cancelAnimationFrame(raf); raf = null; };
  }
  const read = (list) => list.map(([k, v]) => `<span>${k}<b>${v}</b></span>`).join('');

  /* ---------- slant: a parallelogram that leans ---------- */
  // cfg: b (6), h (4), lean (0): the lengths in cm; vary: any of 'lean', 'b', 'h'; hinge: the slanted sides stay h long, so leaning
  // lowers the top; cut: offer the scissors; side (false: do not show the slanted side), out (false: no readings);
  // goal: { visit: n } (n different leans) | { cut: true } | { area, leaning }, static.
  S.widget('slant', (host, cfg, ctx) => {
    const still = !!cfg.static, goal = cfg.goal, hinge = !!cfg.hinge, vary = still ? [] : cfg.vary || (ctx.free ? ['lean', 'b', 'h'] : ['lean']);
    const s0 = { b: cfg.b || 6, h: cfg.h || 4, lean: cfg.lean || 0 }; let { b, h, lean } = s0, k = cfg.at === 'cut' ? 1 : 0, stop = () => {}; const seen = new Set([lean]);
    const RM = Math.max(cfg.rows || 0, h, vary.includes('h') ? 6 : 0), CM = 13, X = 14, W = 340, H = RM * U + 58, Y = H - 34, w = el('div', 'nw');
    const maxLean = () => (hinge ? h - 1 : Math.min(5, b, CM - b));
    const top = () => (hinge ? Math.sqrt(h * h - lean * lean) : h), slope = () => (hinge ? h : Math.hypot(h, lean));
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 ${W} ${H}" role="img"></svg><div class="mn-read" aria-live="polite"></div><div class="mn-sum"></div><div class="mn-ctls"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), rd = w.querySelector('.mn-read'), sum = w.querySelector('.mn-sum'), box = w.querySelector('.mn-ctls'), st = {};
    const moved = () => { stop(); k = 0; seen.add(lean); paint(); ctx.changed(); };
    if (vary.includes('b')) { st.b = stepper({ label: 'Base', value: b, min: 2, max: 10, onChange: (v) => { b = v; lean = Math.min(lean, maxLean()); moved(); } }); box.appendChild(st.b.node); }
    if (vary.includes('h')) { st.h = stepper({ label: 'Height', value: h, min: 1, max: 6, onChange: (v) => { h = v; moved(); } }); box.appendChild(st.h.node); }
    if (vary.includes('lean')) { st.lean = stepper({ label: 'Lean', value: lean, min: 0, max: maxLean(), onChange: (v) => { lean = v; moved(); } }); box.appendChild(st.lean.node); }
    let btn = null;
    if (!still && (cfg.cut || (goal && goal.cut) || (ctx.free && !hinge))) { btn = el('button', 'mn-b', ''); btn.type = 'button'; box.appendChild(btn); btn.addEventListener('click', () => { const from = k, to = k < 0.5 ? 1 : 0; stop(); stop = tween(host, 1100, (e) => { k = from + (to - from) * e; paint(); }, () => { k = to; paint(); ctx.changed(); }); }); }
    if (vary.includes('lean')) {
      let on = null;
      svg.addEventListener('pointerdown', (ev) => { if (!ev.target.closest('.hit')) return; on = ev.pointerId; try { svg.setPointerCapture(on); } catch (_) {} ev.preventDefault(); });
      svg.addEventListener('pointermove', (ev) => { if (on === null) return; const r = svg.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width) * W, v = clamp(Math.round((x - X - U / 2) / U - b / 2), 0, maxLean()); if (v !== lean) { lean = v; moved(); } });
      const end = () => { on = null; }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    }
    function paint() {
      const t = top(), x0 = X + U / 2, P = (x, y) => [x0 + x * U, Y - y * U], sl = b * k;
      let g = grid(X + U / 2, Y, Math.floor((W - 2 * X - U / 2) / U), RM);
      const A = P(0, 0), B = P(b, 0), C = P(b + lean, t), D = P(lean, t), F = P(lean, 0);
      if (lean && (k > 0 || cfg.cut || (goal && goal.cut))) {
        g += poly([F, B, C, D], 'sh') + poly([P(sl, 0), P(lean + sl, 0), P(lean + sl, t)], 'sh b');
        g += k > 0 ? `<path class="ln" d="M${F.map(px).join(' ')}L${D.map(px).join(' ')}L${C.map(px).join(' ')}L${B.map(px).join(' ')}Z"/>${poly([P(sl, 0), P(lean + sl, 0), P(lean + sl, t)], 'ln')}` : poly([A, B, C, D], 'ln') + seg(F, D, 'ln da');
      } else g += poly([A, B, C, D], 'sh') + poly([A, B, C, D], 'ln') + (lean ? seg(F, D, 'ln da') : '');
      if (lean || k > 0) g += right(k > 0 ? F : F, [1, 0], [0, -1]);
      g += dim(k === 1 ? F : A, k === 1 ? P(b + lean, 0) : B, `${n1(b)} cm`, -15);
      const inX = lean ? F[0] : A[0]; g += txt(inX + 25 + (lean ? 0 : 2), (Y + Y - t * U) / 2, `${n1(t)} cm`);
      if (lean && k === 0 && cfg.side !== false) { const f = b <= 3 ? 0.8 : b + lean > 11.5 ? 0.2 : 0.5, m = P(b + lean * f, t * f); /* clear of the height, and of the edge */ g += txt(m[0] + 27, m[1] + (f === 0.5 ? 6 : 0), `${n1(slope())} cm`); }
      if (vary.includes('lean')) { const m = P(b / 2 + lean, t); g += `<circle class="hd" cx="${px(m[0])}" cy="${px(m[1])}" r="9"/><circle class="hit" cx="${px(m[0])}" cy="${px(m[1])}" r="23"/>`; }
      svg.innerHTML = g;
      const ar = b * t, pe = 2 * (b + slope()), nm = lean ? 'parallelogram' : 'rectangle';
      svg.setAttribute('aria-label', `A ${nm} on centimetre squares, base ${n1(b)} cm, height ${n1(t)} cm${lean ? `, slanted side ${n1(slope())} cm` : ''}${k === 1 ? '. One end has been cut off and moved across, which makes a rectangle' : ''}`);
      rd.hidden = cfg.out === false; rd.innerHTML = read([['Area', `${n1(ar)} cm²`]].concat(k ? [] : [['Perimeter', `${n1(pe)} cm`]]));
      sum.innerHTML = k === 1 ? `A rectangle: ${n1(b)} × ${n1(t)} = ${n1(ar)} cm²` : ''; sum.hidden = !sum.textContent;
      if (btn) { btn.textContent = k < 0.5 ? 'Cut off the end and slide it' : 'Put it back'; btn.disabled = !lean; }
      Object.entries(st).forEach(([n, s]) => s.set({ b, h, lean }[n], n === 'lean' ? { max: maxLean() } : null));
    }
    paint();
    return {
      ready: () => !goal || (goal.visit ? seen.size >= goal.visit : goal.cut ? k === 1 : b !== s0.b || h !== s0.h || lean !== s0.lean),
      check() {
        if (!goal) return { ok: true };
        if (goal.visit) return { ok: seen.size >= goal.visit, msg: 'Try a few more positions, and compare the readings.' };
        if (goal.cut) return k === 1 ? { ok: true } : { ok: false, msg: 'Use the button to cut off the end and slide it across.' };
        const a = b * top();
        if (Math.abs(a - goal.area) > 1e-6) return { ok: false, msg: `Its area is ${n1(a)} cm², which is ${a < goal.area ? 'too small' : 'too large'}.` };
        return goal.leaning && !lean ? { ok: false, msg: 'The area is right. Now push the top along, so that it is not a rectangle.' } : { ok: true };
      },
      reveal() {
        stop(); if (!goal) return;
        if (goal.visit) { lean = Math.min(3, maxLean()); for (let i = 0; i < goal.visit; i++) seen.add(i); } else if (goal.cut) { if (!lean) lean = 2; k = 1; }
        else { h = [5, 4, 6, 3, 2, 1].find((x) => goal.area % x === 0 && goal.area / x <= 10 && goal.area / x >= 2) || h; b = goal.area / h; lean = goal.leaning ? Math.min(2, maxLean()) : lean; }
        paint();
      },
      lock(on = true) { Object.values(st).forEach((s) => s.lock(on)); if (btn) btn.disabled = on || !lean; },
      destroy() { stop(); },
    };
  });

  /* ---------- trapz: a trapezium and its copy ---------- */
  // cfg: a (3, the top), b (7, the base), h (4), off (1: where the top starts), vary: any of 'a', 'b', 'h'; at: 'copy' (the copy in
  // place), out (false: no working); goal: { copy: true } | { a } | { area }, static.
  S.widget('trapz', (host, cfg, ctx) => {
    const still = !!cfg.static, goal = cfg.goal, vary = still ? [] : cfg.vary || (ctx.free ? ['a', 'b', 'h'] : []);
    const s0 = { a: cfg.a == null ? 3 : cfg.a, b: cfg.b || 7, h: cfg.h || 4 }; let { a, b, h } = s0, k = cfg.at === 'copy' ? 1 : 0, stop = () => {};
    const can = !still && (cfg.copy || ctx.free || (goal && goal.copy)), HM = vary.includes('h') ? 5 : h, up = can ? 34 : 24;
    const W = 340, H = HM * U + up + 40, Y = H - 36, w = el('div', 'nw'), off = () => Math.min(cfg.off == null ? 1 : cfg.off, Math.max(0, b - a));
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 ${W} ${H}" role="img"></svg><div class="nw-line"></div><div class="mn-sum" aria-live="polite"></div><div class="mn-ctls"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), sum = w.querySelector('.mn-sum'), box = w.querySelector('.mn-ctls'), st = {};
    const ch = () => { stop(); k = 0; paint(); ctx.changed(); };
    if (vary.includes('a')) { st.a = stepper({ label: 'Top side', value: a, min: 0, max: 5, onChange: (v) => { a = v; ch(); } }); box.appendChild(st.a.node); }
    if (vary.includes('b')) { st.b = stepper({ label: 'Base', value: b, min: 2, max: 7, onChange: (v) => { b = v; ch(); } }); box.appendChild(st.b.node); }
    if (vary.includes('h')) { st.h = stepper({ label: 'Height', value: h, min: 1, max: 5, onChange: (v) => { h = v; ch(); } }); box.appendChild(st.h.node); }
    let btn = null;
    if (can) { btn = el('button', 'mn-b', ''); btn.type = 'button'; box.appendChild(btn); btn.addEventListener('click', () => { const from = k, to = k < 0.5 ? 1 : 0; stop(); stop = tween(host, 1300, (e) => { k = from + (to - from) * e; paint(); }, () => { k = to; paint(); ctx.changed(); }); }); }
    const nameOf = () => (a === 0 ? 'Triangle' : a === b ? 'Parallelogram' : 'Trapezium');
    function paint() {
      const cols = 12, x0 = (W - cols * U) / 2, P = (x, y) => [x0 + x * U, Y - y * U], o = off(), lone = !can && !vary.length ? (cols - b - (k ? a + o : 0)) / 2 : 0, sh = lone;
      const T = [P(sh, 0), P(sh + b, 0), P(sh + o + a, h), P(sh + o, h)];
      let g = grid(x0, Y, cols, HM);
      g += poly(T, 'sh');
      if (k > 0) { // the copy: turned through 180° about its own middle as it moves to its place on the right
        const c0 = [(T[0][0] + T[1][0] + T[2][0] + T[3][0]) / 4, Y - (h * U) / 2], end = [T[1][0] + T[2][0] - c0[0], c0[1]], c = [c0[0] + (end[0] - c0[0]) * k, c0[1] - Math.sin(Math.PI * k) * 4], an = Math.PI * k;
        const q = T.map((p) => { const dx = p[0] - c0[0], dy = p[1] - c0[1]; return [c[0] + dx * Math.cos(an) - dy * Math.sin(an), c[1] + dx * Math.sin(an) + dy * Math.cos(an)]; });
        g += poly(q, 'sh b') + poly(q, 'ln');
        if (k === 1) { const y2 = Y - h * U; g += txt((T[2][0] + T[2][0] + b * U) / 2, y2 - 14, `${n1(b)} cm`, 'h'); if (a) g += txt(T[1][0] + (a * U) / 2, Y + 15, `${n1(a)} cm`, 'h'); }
      }
      g += poly(T, 'ln');
      if (a) g += arrow(T[3], T[2]) + arrow(T[0], T[1], 1, 0.62);
      const hx = P(sh + Math.max(o, 0.0001), 0); if (o || a === 0) g += seg(hx, P(sh + Math.max(o, 0.0001), h), 'ln da'); g += right(hx, [1, 0], [0, -1]) + txt(hx[0] + 26, Y - (h * U) / 2, `${n1(h)} cm`);
      g += txt((T[0][0] + T[1][0]) / 2, Y + 15, `${n1(b)} cm`); if (a) g += txt((T[2][0] + T[3][0]) / 2, Y - h * U - 14, `${n1(a)} cm`);
      svg.innerHTML = g;
      const ar = ((a + b) * h) / 2;
      svg.setAttribute('aria-label', `A ${nameOf().toLowerCase()} on centimetre squares: parallel sides ${n1(a)} cm and ${n1(b)} cm, height ${n1(h)} cm${k === 1 ? '. A copy of it, turned round, has joined it to make a parallelogram' : ''}`);
      head.textContent = vary.length ? nameOf() : ''; head.hidden = !head.textContent;
      sum.innerHTML = cfg.out === false ? '' : k === 1 ? `Both together: (${n1(a)} + ${n1(b)}) × ${n1(h)} = ${n1(2 * ar)} cm²<br>One of them: ${n1(ar)} cm²` : vary.length || cfg.out ? `½ × (${n1(a)} + ${n1(b)}) × ${n1(h)} = ${n1(ar)} cm²` : ''; sum.hidden = !sum.textContent;
      if (btn) btn.textContent = k < 0.5 ? 'Add a copy, turned round' : 'Take the copy away';
      Object.entries(st).forEach(([n, s]) => s.set({ a, b, h }[n], n === 'a' ? { max: Math.min(5, b) } : n === 'b' ? { min: Math.max(2, a) } : null));
    }
    paint();
    return {
      ready: () => !goal || (goal.copy ? k === 1 : a !== s0.a || b !== s0.b || h !== s0.h),
      check() {
        if (!goal) return { ok: true };
        if (goal.copy) return k === 1 ? { ok: true } : { ok: false, msg: 'Use the button to bring in the copy.' };
        if (goal.a != null) return a === goal.a ? { ok: true } : { ok: false, msg: `The top side is ${n1(a)} cm long.` };
        const ar = ((a + b) * h) / 2; return Math.abs(ar - goal.area) < 1e-6 ? { ok: true } : { ok: false, msg: `Its area is ${n1(ar)} cm².` };
      },
      reveal() {
        stop(); if (!goal) return;
        if (goal.copy) k = 1; else if (goal.a != null) a = goal.a;
        else for (let i = 0; i <= 5; i++) for (let j = Math.max(2, i + 1); j <= 7; j++) for (let m = 1; m <= 5; m++) if ((i + j) * m === 2 * goal.area && i) { a = i; b = j; h = m; }
        paint();
      },
      lock(on = true) { Object.values(st).forEach((s) => s.lock(on)); if (btn) btn.disabled = on; },
      destroy() { stop(); },
    };
  });

  /* ---------- cutup: one L shape, three ways ---------- */
  // cfg: W (9), H (6): the box around it; w (4), h (2): the corner that is missing at the top right; way: 'across' | 'down' | 'fill' |
  // '' (nothing cut yet); goal: { all: true }, static.
  const WAYS = { across: 'Cut across', down: 'Cut down', fill: 'Fill the corner' };
  S.widget('cutup', (host, cfg, ctx) => {
    const L = cfg.W || 9, T = cfg.H || 6, cw = cfg.w || 4, ch = cfg.h || 2, still = !!cfg.static, goal = cfg.goal, seen = new Set(); let way = cfg.way || '';
    const W = 340, H = T * U + 66, Y = H - 34, x0 = (W - L * U) / 2, w = el('div', 'nw'), P = (x, y) => [x0 + x * U, Y - y * U];
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 ${W} ${H}" role="img"></svg><div class="mn-sum" aria-live="polite"></div>${still ? '' : `<div class="mn-chips">${Object.entries(WAYS).map(([k, t]) => `<button class="mn-b" type="button" data-w="${k}">${t}</button>`).join('')}</div>`}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sum = w.querySelector('.mn-sum');
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-w]'); if (!b || b.disabled) return; way = b.dataset.w; seen.add(way); paint(); ctx.changed(); });
    function paint() {
      const out = [P(0, 0), P(L, 0), P(L, T - ch), P(L - cw, T - ch), P(L - cw, T), P(0, T)], box = (x1, y1, x2, y2, c) => poly([P(x1, y1), P(x2, y1), P(x2, y2), P(x1, y2)], c), lab = (x, y, s) => txt(...P(x, y), s);
      let g = grid(x0, Y, L, T), s = '';
      const area = L * T - cw * ch;
      if (way === 'across') { g += box(0, 0, L, T - ch, 'sh') + box(0, T - ch, L - cw, T, 'sh b') + seg(P(0, T - ch), P(L - cw, T - ch), 'ln da') + lab(L / 2, (T - ch) / 2, `${L} × ${T - ch}`) + lab((L - cw) / 2, T - ch / 2, `${L - cw} × ${ch}`); s = `${L} × ${T - ch} + ${L - cw} × ${ch} = ${L * (T - ch)} + ${(L - cw) * ch} = ${area} cm²`; }
      else if (way === 'down') { g += box(0, 0, L - cw, T, 'sh') + box(L - cw, 0, L, T - ch, 'sh b') + seg(P(L - cw, 0), P(L - cw, T - ch), 'ln da') + lab((L - cw) / 2, T / 2, `${L - cw} × ${T}`) + lab(L - cw / 2, (T - ch) / 2, `${cw} × ${T - ch}`); s = `${L - cw} × ${T} + ${cw} × ${T - ch} = ${(L - cw) * T} + ${cw * (T - ch)} = ${area} cm²`; }
      else if (way === 'fill') { g += poly(out, 'sh') + box(L - cw, T - ch, L, T, 'sh c') + `<path class="ln da" d="M${P(L - cw, T).map(px).join(' ')}L${P(L, T).map(px).join(' ')}L${P(L, T - ch).map(px).join(' ')}"/>` + lab(L / 2 - 0.5, (T - ch) / 2, `${L} × ${T}, less the corner`) + lab(L - cw / 2, T - ch / 2, `${cw} × ${ch}`); s = `${L} × ${T} − ${cw} × ${ch} = ${L * T} − ${cw * ch} = ${area} cm²`; }
      else g += poly(out, 'sh');
      g += poly(out, 'ln') + dim(P(0, 0), P(L, 0), `${L} cm`, -15) + dim(P(0, 0), P(0, T), `${T} cm`, 16) + dim(P(L, 0), P(L, T - ch), `${T - ch} cm`, -16) + dim(P(0, T), P(L - cw, T), `${L - cw} cm`, 14);
      svg.innerHTML = g; sum.innerHTML = s; sum.hidden = still && !s;
      svg.setAttribute('aria-label', `An L shape on centimetre squares: ${L} cm along the bottom, ${T} cm up the left, ${L - cw} cm along the top and ${T - ch} cm up the right${way ? `. ${WAYS[way]}: ${s}` : ''}`);
      w.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.w === way)));
    }
    paint();
    return {
      ready: () => !goal || seen.size > 0,
      check: () => (!goal || seen.size === 3 ? { ok: true } : { ok: false, msg: 'There is another way to do it. Try all three.' }),
      reveal() { if (goal) { Object.keys(WAYS).forEach((k) => seen.add(k)); way = 'fill'; paint(); } },
      lock(on = true) { w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); },
      destroy() {},
    };
  });

  /* ---------- bite: a bite out of a rectangle ---------- */
  // cfg: L (10), T (6): the rectangle; w (3): how wide the bite is; d (0): how deep; at: 'corner' | 'middle'; goal: { both: true }
  // (a bite tried in each place) | { peri }, static, out (false: no readings).
  S.widget('bite', (host, cfg, ctx) => {
    const L = cfg.L || 10, T = cfg.T || 6, bw = cfg.w || 3, still = !!cfg.static, goal = cfg.goal, tried = { corner: 0, middle: 0 }; let at = cfg.at || 'corner', d = cfg.d || 0; const d0 = d, at0 = at;
    const W = 340, H = T * U + 58, Y = H - 34, x0 = (W - L * U) / 2 + 8, w = el('div', 'nw'), P = (x, y) => [x0 + x * U, Y - y * U];
    w.innerHTML = `${still ? '' : `<div class="mn-chips"><button class="mn-b" type="button" data-a="corner">At a corner</button><button class="mn-b" type="button" data-a="middle">In the middle</button></div>`}<svg class="mn-svg" viewBox="0 0 ${W} ${H}" role="img"></svg><div class="mn-read" aria-live="polite"></div><div class="mn-ctls"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), rd = w.querySelector('.mn-read');
    let st = null; if (!still) { st = stepper({ label: 'Depth of the bite', value: d, min: 0, max: T - 2, onChange: (v) => { d = v; tried[at] = Math.max(tried[at], d); paint(); ctx.changed(); } }); w.querySelector('.mn-ctls').appendChild(st.node); }
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; at = b.dataset.a; tried[at] = Math.max(tried[at], d); paint(); ctx.changed(); });
    const peri = () => 2 * (L + T) + (at === 'middle' ? 2 * d : 0);
    function paint() {
      const x1 = at === 'corner' ? L - bw : (L - bw) / 2, x2 = x1 + bw;
      const out = d ? (at === 'corner' ? [P(0, 0), P(L, 0), P(L, T - d), P(x1, T - d), P(x1, T), P(0, T)] : [P(0, 0), P(L, 0), P(L, T), P(x2, T), P(x2, T - d), P(x1, T - d), P(x1, T), P(0, T)]) : [P(0, 0), P(L, 0), P(L, T), P(0, T)];
      let g = grid(x0, Y, L, T) + poly(out, 'sh') + poly(out, 'ln');
      if (d) {
        const q = (a) => a.map((p) => p.map(px).join(' ')).join('L');
        g += `<path class="ln da" d="M${q(at === 'corner' ? [P(x1, T), P(L, T), P(L, T - d)] : [P(x1, T), P(x2, T)])}"/><path class="ln hi" d="M${q(at === 'corner' ? [P(x1, T), P(x1, T - d), P(L, T - d)] : [P(x1, T), P(x1, T - d), P(x2, T - d), P(x2, T)])}"/>`;
        g += txt(...P((x1 + x2) / 2, T - d - 0.6), `${bw} cm`) + txt(P(x1, 0)[0] - 22, P(0, T - d / 2)[1], `${d} cm`);
      }
      g += dim(P(0, 0), P(L, 0), `${L} cm`, -15) + dim(P(0, 0), P(0, T), `${T} cm`, 16);
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A rectangle ${L} cm by ${T} cm${d ? `, with a bite ${bw} cm wide and ${d} cm deep taken out ${at === 'corner' ? 'of a corner' : 'of the middle of one side'}` : ''}`);
      rd.hidden = cfg.out === false; rd.innerHTML = read([['Area', `${L * T - bw * d} cm²`], ['Perimeter', `${peri()} cm`]]);
      w.querySelectorAll('[data-a]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.a === at)));
      if (st) st.set(d);
    }
    paint();
    return {
      ready: () => !goal || (goal.both ? tried.corner + tried.middle > 0 : d !== d0 || at !== at0),
      check() { if (!goal) return { ok: true }; if (goal.both) return tried.corner && tried.middle ? { ok: true } : { ok: false, msg: `Now take a bite ${tried.corner ? 'out of the middle of the side' : 'out of a corner'}, and compare.` }; return peri() === goal.peri ? { ok: true } : { ok: false, msg: `The perimeter is now ${peri()} cm.` }; },
      reveal() { if (!goal) return; if (goal.both) { tried.corner = tried.middle = 2; at = 'middle'; d = 2; } else { at = 'middle'; d = (goal.peri - 2 * (L + T)) / 2; } paint(); },
      lock(on = true) { if (st) st.lock(on); w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); },
      destroy() {},
    };
  });

  /* ---------- mfig: a still figure, to scale ---------- */
  /**
   * cfg: shapes: [{ d: [[x, y], [x, y], ['A', r, sweep, x, y, large], ...], cls: 'sh' | 'sh b' | 'cut' | 'none', line (false: no outline), open }]
   * (sweep 1 turns clockwise on the screen), dash: [[p, q]], sq: [[p, u, v]] (right angles), par: [[p, q, n]] (arrows),
   * dims: [{ a, b, text, off (pixels to the left of a to b), cls }], marks: [{ at, text, cls }], dots: [[x, y, r]], w (250), h (170), aria.
   */
  S.widget('mfig', (host, cfg) => {
    const pts = [];
    (cfg.shapes || []).forEach((s) => s.d.forEach((q) => (q[0] === 'A' ? pts.push([q[3], q[4]]) : pts.push(q))));
    (cfg.dots || []).forEach(([x, y, r]) => pts.push([x - r, y - r], [x + r, y + r]));
    (cfg.reach || []).forEach((p) => pts.push(p)); (cfg.dash || []).forEach((l) => pts.push(l[0], l[1]));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 340, k = Math.min((cfg.w || 240) / (x1 - x0), (cfg.h || 170) / (y1 - y0)), H = Math.round((y1 - y0) * k + 64), ox = (W - (x1 - x0) * k) / 2, oy = H - 32, P = (p) => [ox + (p[0] - x0) * k, oy - (p[1] - y0) * k];
    const path = (s) => s.d.map((q, i) => (q[0] === 'A' ? `A${px(q[1] * k)} ${px(q[1] * k)} 0 ${q[5] ? 1 : 0} ${q[2]} ${P([q[3], q[4]]).map(px).join(' ')}` : `${i ? 'L' : 'M'}${P(q).map(px).join(' ')}`)).join('') + (s.open ? '' : 'Z');
    let g = '';
    (cfg.shapes || []).forEach((s) => { const d = path(s); if (s.cls !== 'none') g += `<path class="${s.cls || 'sh'}" d="${d}"/>`; if (s.line !== false) g += `<path class="ln" d="${d}"/>`; });
    (cfg.dots || []).forEach(([x, y, r]) => { const p = P([x, y]); g += `<circle class="ci" cx="${px(p[0])}" cy="${px(p[1])}" r="${px(r * k)}"/>`; });
    (cfg.dash || []).forEach(([p, q]) => { g += seg(P(p), P(q), 'ln da'); });
    (cfg.sq || []).forEach(([p, u, v]) => { g += right(P(p), [u[0], -u[1]], [v[0], -v[1]]); });
    (cfg.par || []).forEach(([p, q, n, at]) => { g += arrow(P(p), P(q), n || 1, at || 0.5); });
    (cfg.dims || []).forEach((m) => { g += m.plain ? (() => { const a = P(m.a), b = P(m.b); return txt((a[0] + b[0]) / 2 + (m.dx || 0), (a[1] + b[1]) / 2 + (m.dy || 0), m.text, m.cls); })() : dim(P(m.a), P(m.b), m.text, m.off == null ? 15 : m.off, m.cls); });
    (cfg.marks || []).forEach((m) => { const p = P(m.at); g += txt(p[0] + (m.dx || 0), p[1] + (m.dy || 0), m.text, m.cls); });
    const w = el('div', 'nw', `<svg class="mn-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.aria || 'A figure with its lengths marked')}">${g}</svg>`);
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  /* What solids.js draws with too. */
  S.mens = { esc, px, n1, poly, seg, txt, right, dim, stepper, tween, read };
})();
