/* =========================================================
   Secondary Studio: interactives for geometry (Sec 1, G1)
   geo        a figure drawn to its true angles: rays at a point, two
              parallel lines and a line across them, a triangle, or any
              shape from its points, with angles, equal sides and
              parallel sides marked the way a textbook marks them
   turn       one arm turns about a point: the size of the angle, its
              kind, and a protractor to read it by
   transv     one or two lines crossed by another: the pairs of angles,
              and what happens to them when the lines are not parallel
   triang     a triangle on a grid of dots: move its corners, then put
              its three angles side by side
   quadri     a quadrilateral on a grid of dots, named from its sides
   polylab    a polygon cut into triangles, its exterior angles brought
              together at a point, or its lines of symmetry
   compasses  a triangle built from three lengths, with a ruler and
              compasses
   Angles are in degrees, anticlockwise from the right, and y goes up.
   Each follows the contract in AUTHORING.md. Class prefix: gm-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const MINUS = '−', RAD = Math.PI / 180;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
  const mod = (a) => ((a % 360) + 360) % 360;
  const deg = (v) => `${v}°`;

  S.css('geometry', `
.gm-svg{width:100%;max-width:520px;height:auto;display:block;overflow:visible;touch-action:manipulation}
.gm-svg.drag{touch-action:none}
.gm-svg .ln{stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;fill:none}
.gm-svg .ln.da{stroke:var(--ink3);stroke-width:1.5;stroke-dasharray:5 4}
.gm-svg .ln.hi{stroke:var(--subj);stroke-width:2.6}
.gm-svg .sh{fill:var(--soft);stroke:none}
.gm-svg .tk{stroke:var(--ink);stroke-width:1.6;fill:none;stroke-linecap:round}
.gm-svg .pa{stroke:var(--ink);stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
.gm-svg .an{fill:color-mix(in srgb,var(--subj) 20%,transparent);stroke:var(--subj);stroke-width:1.6}
.gm-svg .an.b{fill:color-mix(in srgb,var(--shu) 18%,transparent);stroke:var(--shu)}
.gm-svg .an.c{fill:color-mix(in srgb,var(--ink3) 24%,transparent);stroke:var(--ink2)}
.gm-svg .an.n{fill:none;stroke:var(--ink2);stroke-width:1.4}
.gm-svg .an.f{fill:none;stroke:var(--line2);stroke-width:1.4}
.gm-svg .at{font:600 14px var(--mono);fill:var(--ink);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.gm-svg .at.x{font:italic 500 18px var(--math)}
.gm-svg .nm{font:italic 500 17px var(--math);fill:var(--ink);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.gm-svg .ln2{font:500 13px var(--text);fill:var(--ink2);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.gm-svg .dt{fill:var(--line2)}
.gm-svg .pt{fill:var(--ink)}
.gm-svg .hd{fill:var(--subj);stroke:var(--paper);stroke-width:2.5}
.gm-svg .hd.b{fill:var(--shu)}
.gm-svg .hd.c{fill:var(--ink2)}
.gm-svg .hdt{font:700 13px var(--text);fill:var(--on);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.gm-svg .hit{fill:transparent;cursor:grab}
.gm-svg .ring{fill:none;stroke:var(--ink);stroke-width:2}
.gm-svg .tap{fill:transparent;stroke:none;cursor:pointer}
.gm-svg .tap:hover{fill:color-mix(in srgb,var(--subj) 9%,transparent)}
.gm-svg .tap:focus-visible{outline:none;fill:color-mix(in srgb,var(--subj) 14%,transparent);stroke:var(--ink);stroke-width:1.5}
.gm-svg .pr{fill:color-mix(in srgb,var(--ink3) 9%,transparent);stroke:var(--ink3);stroke-width:1.2}
.gm-svg .ptk{stroke:var(--ink3);stroke-width:1}
.gm-svg .ptx{font:500 12px var(--mono);fill:var(--ink2);paint-order:stroke;stroke:var(--paper);stroke-width:3.5px;stroke-linejoin:round;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.gm-svg .sy{stroke:var(--shu);stroke-width:1.8;stroke-dasharray:7 4}
.gm-svg .no{font:600 14px var(--mono);fill:var(--ink2);text-anchor:middle;dominant-baseline:central}
.gm-svg:focus-visible{outline:2px solid var(--subj);outline-offset:4px;border-radius:6px}
.gm-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.gm-c{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--text);color:var(--ink);cursor:pointer}
.gm-c[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.gm-c:disabled{opacity:.4;cursor:default}
.gm-c:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.gm-steps{display:inline-flex;align-items:center;gap:7px}
.gm-steps .nw-step{font-size:17px}
.gm-val{font:600 17px var(--mono);min-width:64px;text-align:center}
.gm-pad{display:grid;grid-template-columns:repeat(4,44px);gap:7px}
.gm-out{font:500 15px var(--text);color:var(--ink2);text-align:center;line-height:1.5;min-height:23px}
.gm-out b{color:var(--ink);font-weight:600}
`);

  /* ---------- drawing ---------- */
  const px = (n) => +n.toFixed(2);
  /** A point at angle a (degrees, anticlockwise from the right), r from [x, y] on the screen. */
  const at = (c, a, r) => [c[0] + r * Math.cos(a * RAD), c[1] - r * Math.sin(a * RAD)];
  /** The arc of an angle from a1 anticlockwise to a2, as a filled sector or a line. */
  const arcPath = (c, r, a1, a2) => { const p = at(c, a1, r), q = at(c, a2, r), t = mod(a2 - a1); return `M${px(p[0])} ${px(p[1])}A${r} ${r} 0 ${t > 180 ? 1 : 0} 0 ${px(q[0])} ${px(q[1])}`; };
  const sector = (c, r, a1, a2, cls) => { const p = at(c, a1, r), q = at(c, a2, r), t = mod(a2 - a1); return `<path class="${cls}" d="M${px(c[0])} ${px(c[1])}L${px(p[0])} ${px(p[1])}A${r} ${r} 0 ${t > 180 ? 1 : 0} 0 ${px(q[0])} ${px(q[1])}Z"/>`; };
  const square = (c, a1, r, cls) => { const p = at(c, a1, r), q = at(c, a1 + 90, r), m = [p[0] + q[0] - c[0], p[1] + q[1] - c[1]]; return `<path class="${cls}" d="M${px(c[0])} ${px(c[1])}L${px(p[0])} ${px(p[1])}L${px(m[0])} ${px(m[1])}L${px(q[0])} ${px(q[1])}Z"/>`; };
  const line = (p, q, cls = 'ln') => `<line class="${cls}" x1="${px(p[0])}" y1="${px(p[1])}" x2="${px(q[0])}" y2="${px(q[1])}"/>`;
  const dirOf = (p, q) => mod(Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / RAD); // on the screen
  /** How far from the corner an angle's label sits, so that it fits between the arms. */
  const gap = (t, wide, r = 21) => S.clamp((wide ? 17 : 13) / Math.sin((Math.min(t, 180) / 2) * RAD) + 10, r + 17, 72);
  /** Is this label an unknown (a letter, or 2x + 10), set in italics? */
  const isX = (s) => /[a-z]/.test(s);
  const angText = (s) => (isX(s) ? `<tspan>${esc(s).replace(/(\d+|°)/g, '<tspan font-style="normal">$1</tspan>')}</tspan>` : esc(s));
  function angleMark(c, a1, a2, o = {}) {
    const t = mod(a2 - a1), cls = `an${o.cls ? ' ' + o.cls : ''}`, sq = Math.abs(t - 90) < 0.01 && !o.arc;
    let g = sq ? square(c, a1, 13, cls) : sector(c, o.r || 21, a1, a2, cls);
    if (o.text) { const p = at(c, a1 + t / 2, o.d || gap(t, o.text.length > 3, o.r)); g += `<text class="at${isX(o.text) ? ' x' : ''}" x="${px(p[0])}" y="${px(p[1])}">${angText(o.text)}</text>`; }
    return g;
  }
  /** n small strokes across the middle of a side: equal sides. */
  function ticks(p, q, n) {
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], a = dirOf(p, q); let g = '';
    for (let k = 0; k < n; k++) { const c = at(m, a, (k - (n - 1) / 2) * 5); g += line(at(c, a + 90, 6), at(c, a - 90, 6), 'tk'); }
    return g;
  }
  /** n arrowheads on a side: parallel sides. */
  function arrows(p, q, n, at_ = 0.5) {
    const a = dirOf(p, q), m = [p[0] + (q[0] - p[0]) * at_, p[1] + (q[1] - p[1]) * at_]; let g = '';
    for (let k = 0; k < n; k++) { const c = at(m, a, (k - (n - 1) / 2) * 6 + 3); const u = at(c, a + 150, 9), v = at(c, a - 150, 9); g += `<path class="pa" d="M${px(u[0])} ${px(u[1])}L${px(c[0])} ${px(c[1])}L${px(v[0])} ${px(v[1])}"/>`; }
    return g;
  }

  /* ---------- the kinds of figure ---------- */
  /** Rays from a point O. rays: [angle | { a, name }]. */
  function raysSpec(c) {
    const pts = { O: [0, 0] }, segs = [], names = {};
    c.rays.forEach((r, i) => { const a = typeof r === 'number' ? r : r.a, id = 'R' + i; pts[id] = [Math.cos(a * RAD), Math.sin(a * RAD)]; segs.push(['O', id]); names[id] = r.name || ''; });
    const as = c.rays.map((r) => mod(typeof r === 'number' ? r : r.a)).sort((p, q) => p - q);
    let best = [0, 0]; as.forEach((a, i) => { const n = i + 1 < as.length ? as[i + 1] : as[0] + 360; if (n - a > best[1] + 1e-6) best = [a, n - a]; });
    names.O = c.O || '';
    return { pts, segs, names, nameDir: { O: best[0] + best[1] / 2 }, angs: (c.marks || []).map((m) => Object.assign({ v: 'O' }, m)), unit: 112 };
  }
  /** Two parallel lines and a line across them at angle t. marks: [{ at: 'P' | 'Q', q: 'ne' | 'nw' | 'sw' | 'se', text }]. */
  const Q4 = { ne: [0, 1], nw: [1, 2], sw: [2, 3], se: [3, 4] };
  function parSpec(c) {
    const t = c.t, sk = c.skew || 0, s = 1, P = [s / Math.tan(t * RAD) / 2, s / 2], Q = [-P[0], -s / 2], L = 1.35;
    const u = [Math.cos(t * RAD), Math.sin(t * RAD)], v = [Math.cos(sk * RAD), Math.sin(sk * RAD)];
    const pts = { P, Q, A: [-L, s / 2], B: [L, s / 2], C: [Q[0] - (L + Q[0]) * v[0], Q[1] - (L + Q[0]) * v[1]], D: [Q[0] + (L - Q[0]) * v[0], Q[1] + (L - Q[0]) * v[1]], E: [P[0] + 0.5 * u[0], P[1] + 0.5 * u[1]], F: [Q[0] - 0.5 * u[0], Q[1] - 0.5 * u[1]] };
    const angs = (c.marks || []).map((m) => { const b = m.at === 'Q' ? sk : 0, d = [b, t, b + 180, t + 180, b + 360], [i, j] = Q4[m.q]; return Object.assign({ v: m.at, from: d[i], to: d[j] }, m); });
    const spec = { pts, segs: ['AB', 'CD', 'EF'], angs, names: c.names || {}, par: c.noArrows || sk ? {} : { AB: 1, CD: 1 }, parAt: 0.9, unit: 100 };
    if (c.rot) { Object.keys(pts).forEach((k) => { pts[k] = turnBy(pts[k], c.rot); }); angs.forEach((a) => { a.from += c.rot; a.to += c.rot; }); }
    return spec;
  }
  const turnBy = (p, a) => [p[0] * Math.cos(a * RAD) - p[1] * Math.sin(a * RAD), p[0] * Math.sin(a * RAD) + p[1] * Math.cos(a * RAD)];
  /** A triangle with the given angles, B at the left of the base and C at its right. ext: side BC goes on to D. */
  function triSpec(c) {
    const [A, B, C] = c.angles, n = c.names || ['A', 'B', 'C'];
    const pts = { A: [Math.sin(C * RAD) * Math.cos(B * RAD), Math.sin(C * RAD) * Math.sin(B * RAD)], B: [0, 0], C: [Math.sin(A * RAD), 0] };
    const names = c.names === false ? {} : { A: n[0], B: n[1], C: n[2] }, segs = ['AB', 'BC', 'CA'], angs = [], m = c.marks || {};
    if (c.ext) { pts.D = [pts.C[0] + 0.42 * Math.max(pts.C[0], 0.7), 0]; segs.push('CD'); if (c.names !== false) names.D = n[3] || 'D'; if (m.D) angs.push({ v: 'C', from: 'D', to: 'A', text: m.D, cls: m.Dc }); }
    const nameDir = c.ext ? { C: 270 + (c.rot || 0) } : null;
    if (m.A) angs.push({ v: 'A', from: 'B', to: 'C', text: m.A, cls: m.Ac });
    if (m.B) angs.push({ v: 'B', from: 'C', to: 'A', text: m.B, cls: m.Bc });
    if (m.C) angs.push({ v: 'C', from: 'A', to: 'B', text: m.C, cls: m.Cc });
    if (c.rot) Object.keys(pts).forEach((k) => { pts[k] = turnBy(pts[k], c.rot); });
    return { pts, segs, angs, names, nameDir, ticks: c.ticks, lens: c.lens };
  }
  const KINDS = { rays: raysSpec, par: parSpec, tri: triSpec };

  /**
   * Draw a figure. spec: { pts: { A: [x, y] }, segs: ['AB' | ['A', 'B', class]], angs: [{ v, from, to, text, cls, reflex }] (from and
   * to are points or angles), names: { A: 'A' } (true: every point by its own letter), nameDir, ticks: { AB: 1 }, par: { AB: 1 },
   * lens: { AB: '5 cm' }, fill: 'ABCD', unit (pixels for one unit, else it is fitted), w, h (the most it may take) }
   */
  function draw(spec) {
    const ks = Object.keys(spec.pts), xs = ks.map((k) => spec.pts[k][0]), ys = ks.map((k) => spec.pts[k][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 340, k = Math.min(spec.unit || 1e9, (spec.w || 262) / Math.max(x1 - x0, 1e-6), (spec.h || 190) / Math.max(y1 - y0, 1e-6)), pad = 27;
    const H = Math.max(96, Math.round((y1 - y0) * k + 2 * pad)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
    const P = {}; ks.forEach((n) => { P[n] = [ox + (spec.pts[n][0] - x0) * k, H - oy - (spec.pts[n][1] - y0) * k]; });
    const two = (s) => (Array.isArray(s) ? s : [s[0], s[1]]);
    let g = '';
    if (spec.fill) g += `<path class="sh" d="M${[...spec.fill].map((n) => P[n].map(px).join(' ')).join('L')}Z"/>`;
    (spec.angs || []).forEach((a) => {
      const c = P[a.v], d = (v) => (typeof v === 'number' ? v : dirOf(c, P[v])); let p = d(a.from), q = d(a.to);
      if (typeof a.from !== 'number' && (mod(q - p) > 180) !== !!a.reflex) [p, q] = [q, p];
      g += angleMark(c, p, q, a);
    });
    (spec.segs || []).forEach((s) => { const [a, b, cls] = two(s); g += line(P[a], P[b], `ln${cls ? ' ' + cls : ''}`); });
    Object.entries(spec.ticks || {}).forEach(([s, n]) => { g += ticks(P[s[0]], P[s[1]], n); });
    Object.entries(spec.par || {}).forEach(([s, n]) => { g += arrows(P[s[0]], P[s[1]], n, spec.parAt || 0.5); });
    const names = spec.names === true ? Object.fromEntries(ks.map((n) => [n, n])) : spec.names || {};
    const mx = ks.reduce((s, n) => s + P[n][0], 0) / ks.length, my = ks.reduce((s, n) => s + P[n][1], 0) / ks.length;
    Object.entries(names).forEach(([n, t]) => { if (!t) return; const d = spec.nameDir && spec.nameDir[n] != null ? spec.nameDir[n] : dirOf([mx, my], P[n]), p = at(P[n], d, 15); g += `<text class="nm" x="${px(p[0])}" y="${px(p[1])}">${esc(t)}</text>`; });
    Object.entries(spec.lens || {}).forEach(([s, t]) => { const p = P[s[0]], q = P[s[1]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], a = dirOf(p, q) + 90, u = at(m, a, 10), out = Math.hypot(u[0] - mx, u[1] - my) > Math.hypot(m[0] - mx, m[1] - my) ? a : a + 180, wide = Math.abs(Math.cos(out * RAD)), c = at(m, out, 13 + wide * (t.length * 3.4)); g += `<text class="ln2" x="${px(c[0])}" y="${px(c[1])}">${esc(t)}</text>`; });
    return { g, W, H, P };
  }
  const specOf = (cfg) => (KINDS[cfg.kind] ? Object.assign(KINDS[cfg.kind](cfg), cfg.more || {}) : cfg);
  S.widget('geo', (host, cfg) => {
    const d = draw(specOf(cfg)), w = el('div', 'nw');
    w.innerHTML = `<svg class="gm-svg" viewBox="0 0 ${d.W} ${d.H}" role="img" aria-label="${esc(cfg.aria || 'A geometry figure')}">${d.g}</svg>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  /* ---------- shared controls ---------- */
  /** Steppers for an angle or a length: buttons for each step, with the value between them. */
  function steps(label, list, onStep) {
    const w = el('div', 'nw-ctl'), b = (d) => `<button class="nw-step" type="button" data-d="${d}" aria-label="${d < 0 ? 'Less' : 'More'} by ${Math.abs(d)}">${list.length > 1 ? `${d < 0 ? MINUS : '+'}${Math.abs(d)}` : d < 0 ? MINUS : '+'}</button>`;
    w.innerHTML = `<span class="small">${label}</span><span class="gm-steps">${list.slice().sort((p, q) => q - p).map((d) => b(-d)).join('')}<span class="gm-val" aria-live="polite"></span>${list.slice().sort((p, q) => p - q).map((d) => b(d)).join('')}</span>`;
    w.addEventListener('click', (ev) => { const x = ev.target.closest('[data-d]'); if (x && !x.disabled) onStep(+x.dataset.d); });
    w.set = (t, ok) => { w.querySelector('.gm-val').textContent = t; w.querySelectorAll('[data-d]').forEach((x) => { x.disabled = ok ? !ok(+x.dataset.d) : false; }); };
    return w;
  }
  /** Where a pointer is, in the units of the svg. */
  const where = (svg, ev) => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal; return [((ev.clientX - r.left) / r.width) * v.width, ((ev.clientY - r.top) / r.height) * v.height]; };
  /** Drag anything marked data-h: start(id), move(id, [x, y]). */
  function drags(svg, move, start) {
    let id = null;
    svg.addEventListener('pointerdown', (ev) => { const h = ev.target.closest('[data-h]'); if (!h) return; id = h.dataset.h; try { svg.setPointerCapture(ev.pointerId); } catch (_) {} if (start) start(id); ev.preventDefault(); });
    svg.addEventListener('pointermove', (ev) => { if (id !== null) move(id, where(svg, ev)); });
    const end = () => { id = null; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  }
  /** Run fn(k) with k going from 0 to 1, or straight to 1 with reduced motion. Returns a function that stops it. */
  function tween(host, ms, fn, done) {
    if (S.reducedMotion()) { fn(1); if (done) done(); return () => {}; }
    let raf = null; const t0 = performance.now();
    const step = (now) => { if (!host.isConnected) return; const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); fn(e); if (k < 1) raf = requestAnimationFrame(step); else { raf = null; if (done) done(); } };
    raf = requestAnimationFrame(step);
    return () => { if (raf) cancelAnimationFrame(raf); raf = null; };
  }

  /* ---------- turn: one arm turning about a point ---------- */
  const kindOf = (a) => (a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : 'reflex');
  const KINDTEXT = { acute: 'An acute angle: less than 90°.', right: 'A right angle: exactly 90°.', obtuse: 'An obtuse angle: between 90° and 180°.', straight: 'A straight line: exactly 180°.', reflex: 'A reflex angle: between 180° and 360°.' };
  S.angleKind = kindOf;
  // cfg: a (the angle to start with), goal: { kind } | { size, tol (1) }, protractor, scales (true: both scales; the reading is left
  // to him), hide (no reading), names: ['A', 'O', 'B'], static.
  S.widget('turn', (host, cfg, ctx) => {
    const pr = !!cfg.protractor, still = !!cfg.static, max = pr ? 180 : 359, a0 = cfg.a == null ? 60 : cfg.a, nm = cfg.names || [];
    let a = a0;
    const W = 340, H = pr ? 192 : 250, O = pr ? [170, 162] : [170, 125], R = pr ? 142 : 100, w = el('div', 'nw');
    w.innerHTML = `<svg class="gm-svg${still ? '' : ' drag'}" viewBox="0 0 ${W} ${H}" ${still ? 'role="img"' : 'tabindex="0" role="slider" aria-label="The turning arm" aria-valuemin="0"'}></svg><div class="nw-line"></div><div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), note = w.querySelector('.nw-note');
    const hidden = () => cfg.hide || (pr && cfg.scales !== false && !ctx.free);
    const set = (v) => { v = S.clamp(Math.round(v), pr ? 0 : 1, max); if (v === a) return; a = v; paint(); ctx.changed(); };
    let st = null;
    if (!still) {
      st = steps('Turn the arm', [1, 10], (d) => set(a + d)); w.appendChild(st);
      drags(svg, (id, p) => { let v = dirOf(O, p); if (pr && v > 180) v = v > 270 ? 0 : 180; set(v); });
      svg.addEventListener('keydown', (ev) => { const d = { ArrowUp: 1, ArrowLeft: 1, ArrowDown: -1, ArrowRight: -1, PageUp: 10, PageDown: -10 }[ev.key]; if (d) { ev.preventDefault(); set(a + d); } });
    }
    function protractor() {
      let g = `<path class="pr" d="${arcPath(O, 118, 0, 180)}Z"/>`;
      for (let d = 0; d <= 180; d += 5) g += line(at(O, d, 118), at(O, d, d % 10 ? 113 : 108), 'ptk');
      return g;
    }
    function scales() {
      let g = '';
      for (let d = 0; d <= 180; d += 20) { const o = at(O, d, 97), i = at(O, d, 72); g += `<text class="ptx" x="${px(o[0])}" y="${px(o[1] - (d % 180 ? 0 : 7))}">${180 - d}</text><text class="ptx" x="${px(i[0])}" y="${px(i[1] - (d % 180 ? 0 : 7))}">${d}</text>`; }
      return g;
    }
    function paint() {
      const e = at(O, a, R), b = at(O, 0, R);
      let g = pr ? protractor() : '';
      g += a === 90 ? square(O, 0, 18, 'an') : a > 0 ? sector(O, pr ? 26 : 32, 0, a, 'an') : '';
      g += line(O, b) + line(O, e, 'ln hi') + (pr ? scales() : '') + `<circle class="pt" cx="${O[0]}" cy="${O[1]}" r="3.5"/>`;
      if (!still) g += `<circle class="hd" cx="${px(e[0])}" cy="${px(e[1])}" r="11"/><circle class="hit" data-h="arm" cx="${px(e[0])}" cy="${px(e[1])}" r="24"/>`;
      const nms = [[nm[0], at(O, 0, R + 13)], [nm[1], at(O, pr || a < 180 ? 270 : a / 2, 15)], [nm[2], at(O, a, R + (still ? 13 : 24))]];
      nms.forEach(([t, p]) => { if (t) g += `<text class="nm" x="${px(p[0])}" y="${px(p[1])}">${esc(t)}</text>`; });
      svg.innerHTML = g;
      const read = hidden() ? '' : deg(a);
      head.textContent = read; head.hidden = !read;
      note.textContent = hidden() ? '' : KINDTEXT[kindOf(a)]; note.hidden = hidden();
      svg.setAttribute('aria-label', still ? (cfg.aria || `An angle${hidden() ? '' : ` of ${a} degrees`}${pr ? ' on a protractor with two scales' : ''}`) : 'The turning arm');
      if (st) { st.set(hidden() ? '' : deg(a), (d) => a + d >= (pr ? 0 : 1) && a + d <= max); svg.setAttribute('aria-valuemax', max); svg.setAttribute('aria-valuenow', a); svg.setAttribute('aria-valuetext', hidden() ? 'the arm of the angle' : `${a} degrees, ${kindOf(a)}`); }
    }
    paint();
    const g = cfg.goal, tol = g && g.size != null ? (g.tol == null ? 1 : g.tol) : 0;
    return {
      ready: () => !g || a !== a0,
      check() {
        if (!g) return { ok: true };
        if (g.kind) return kindOf(a) === g.kind ? { ok: true } : { ok: false, msg: `The angle is now ${kindOf(a) === 'straight' ? 'exactly a straight line' : `${/^[ao]/.test(kindOf(a)) ? 'an' : 'a'} ${kindOf(a)} angle`}.` };
        if (Math.abs(a - g.size) <= tol) return { ok: true };
        if (pr && Math.abs(180 - a - g.size) <= tol) return { ok: false, msg: 'You have read the other scale. Start from the scale that is 0 on the fixed arm, and count up from there.' };
        return { ok: false, msg: `The angle is ${a < g.size ? 'too small' : 'too large'}.` };
      },
      reveal() { if (g) { a = g.size != null ? g.size : { acute: 50, right: 90, obtuse: 130, straight: 180, reflex: 250 }[g.kind]; paint(); } },
      destroy() {},
    };
  });

  /* ---------- transv: two lines and a line across them ---------- */
  const PAIRS = {
    vert: { name: 'Vertically opposite', of: { 'P-ne': 'P-sw', 'P-nw': 'P-se', 'Q-ne': 'Q-sw', 'Q-nw': 'Q-se' }, eq: true },
    corr: { name: 'Corresponding', of: { 'P-ne': 'Q-ne', 'P-nw': 'Q-nw', 'P-sw': 'Q-sw', 'P-se': 'Q-se' }, eq: true },
    alt: { name: 'Alternate', of: { 'P-sw': 'Q-ne', 'P-se': 'Q-nw' }, eq: true },
    int: { name: 'Interior', of: { 'P-sw': 'Q-nw', 'P-se': 'Q-ne' }, eq: false },
  };
  /** The angle that makes the named pair with this one, or ''. */
  const mate = (kind, id) => { const o = PAIRS[kind].of; if (o[id]) return o[id]; const k = Object.keys(o).find((x) => o[x] === id); return k || ''; };
  // cfg: lines (2; 1 for two lines that simply cross), t (65), skew (0: the lower line turned out of parallel), vary: ['t', 'skew'],
  // pair ('corr' | 'alt' | 'int' | 'vert' | null), pairs (chips to choose the kind), show ('pair' | 'all' | 'none'),
  // goal: { find: kind, from: 'P-se' }, static.
  S.widget('transv', (host, cfg, ctx) => {
    const two = cfg.lines !== 1, goal = cfg.goal, still = !!cfg.static, vary = still || goal ? [] : cfg.vary || (ctx.free ? (two ? ['t', 'skew'] : ['t']) : ['t']);
    let t = cfg.t || 65, sk = cfg.skew || 0, kind = cfg.pair || (cfg.pairs ? cfg.pairs[0] : null), nth = cfg.nth || 0, picked = null;
    const show = () => (goal ? 'one' : cfg.show || (kind ? 'pair' : 'all'));
    const W = 340, H = two ? 262 : 190, w = el('div', 'nw');
    w.innerHTML = `<div class="gm-chips"></div><svg class="gm-svg" viewBox="0 0 ${W} ${H}" role="${goal ? 'group' : 'img'}"></svg><div class="nw-line"></div><div class="gm-out" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), out = w.querySelector('.gm-out'), chips = w.querySelector('.gm-chips');
    if (cfg.pairs && !still) {
      chips.innerHTML = cfg.pairs.map((k) => `<button class="gm-c" type="button" data-k="${k}">${PAIRS[k].name}</button>`).join('');
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (!b) return; if (kind === b.dataset.k) nth++; else { kind = b.dataset.k; nth = 0; } paint(); });
    } else chips.remove();
    const st = {};
    if (vary.includes('t')) { st.t = steps(two ? 'Turn the crossing line' : 'Turn one line', [5], (d) => { t = S.clamp(t + d, 35, 145); paint(); ctx.changed(); }); w.appendChild(st.t); }
    if (vary.includes('skew')) { st.s = steps('Tilt the lower line', [2], (d) => { sk = S.clamp(sk + d, -14, 14); paint(); ctx.changed(); }); w.appendChild(st.s); }
    const h = two ? 100 : 0, C = [170, H / 2];
    const dirs = (id) => { const [c, q] = id.split('-'), b = c === 'Q' ? sk : 0, d = [b, t, b + 180, t + 180, b + 360], [i, j] = Q4[q]; return [d[i], d[j]]; };
    const size = (id) => { const [p, q] = dirs(id); return mod(q - p); };
    const cross = (id) => { const x = h / Math.tan(t * RAD) / 2; return id[0] === 'P' ? [C[0] + x, C[1] - h / 2] : [C[0] - x, C[1] + h / 2]; };
    const ALL = (two ? ['P', 'Q'] : ['P']).flatMap((c) => ['ne', 'nw', 'sw', 'se'].map((q) => `${c}-${q}`));
    const pairNow = () => { if (!kind) return []; const e = Object.entries(PAIRS[kind].of).filter(([a]) => two || a[0] === 'P'); return e[nth % e.length]; };
    function paint() {
      const P = cross('P'), Q = cross('Q'), hi = goal ? [goal.from] : pairNow(); let g = '';
      const mark = (id, cls, txt) => { const [p, q] = dirs(id), c = id[0] === 'P' ? P : Q; g += angleMark(c, p, q, { cls, text: txt, r: 22, arc: true }); };
      ALL.forEach((id) => { const on = hi.includes(id); if (on) mark(id, '', show() === 'none' ? '' : deg(size(id))); else if (show() === 'all') mark(id, 'n', deg(size(id))); });
      if (goal) ALL.forEach((id) => { if (id === goal.from) return; if (id === picked) mark(id, 'b', ''); else { const [p, q] = dirs(id); g += sector(id[0] === 'P' ? P : Q, 13, p, q, 'an f'); } });
      g += line([18, P[1]], [322, P[1]]);
      if (two) { const v = [Math.cos(sk * RAD), Math.sin(sk * RAD)], l = (Q[0] - 18) / v[0], r = (322 - Q[0]) / v[0]; g += line([Q[0] - l * v[0], Q[1] + l * v[1]], [Q[0] + r * v[0], Q[1] - r * v[1]]); if (!sk) g += arrows([18, P[1]], [322, P[1]], 1, 0.93) + arrows([18, Q[1]], [322, Q[1]], 1, 0.93); }
      g += line(at(P, t, two ? 62 : 88), at(Q, t + 180, two ? 62 : 88), 'ln hi');
      if (goal) ALL.forEach((id) => { if (id === goal.from) return; const c = id[0] === 'P' ? P : Q, [p, q] = dirs(id); g += sector(c, 47, p, q, 'tap').replace('<path', `<path tabindex="0" role="button" data-a="${id}" aria-pressed="${picked === id}" aria-label="Angle ${{ ne: 'above, right', nw: 'above, left', sw: 'below, left', se: 'below, right' }[id.slice(2)]} of the ${id[0] === 'P' ? 'upper' : 'lower'} crossing"`); });
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `${two ? `Two ${sk ? 'lines that are not parallel' : 'parallel lines'} and a line across them` : 'Two lines crossing'}${hi.length && !goal ? `. ${PAIRS[kind].name} angles marked: ${hi.map((id) => deg(size(id))).join(' and ')}` : ''}`);
      const [a, b] = hi;
      if (!goal && kind && show() !== 'none') {
        const p = size(a), q = size(b), eq = PAIRS[kind].eq;
        head.textContent = eq ? (p === q ? `${p}° = ${q}°` : `${p}° and ${q}°`) : `${p}° + ${q}° = ${p + q}°`;
        out.innerHTML = eq ? (p === q ? `${PAIRS[kind].name} angles: equal.` : `${PAIRS[kind].name} angles are not equal here: the lines are not parallel.`) : p + q === 180 ? 'Interior angles: they add up to 180°.' : 'They do not add up to 180° here: the lines are not parallel.';
      } else { head.textContent = ''; out.textContent = !goal && two && show() === 'all' && !kind ? (sk ? 'The lines are not parallel.' : 'The lines are parallel.') : ''; }
      head.hidden = !head.textContent; out.hidden = !out.textContent;
      if (st.t) st.t.set(deg(t), (d) => t + d >= 35 && t + d <= 145);
      if (st.s) st.s.set(sk === 0 ? 'parallel' : deg(Math.abs(sk)), (d) => Math.abs(sk + d) <= 14);
      chips.querySelectorAll('[data-k]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.k === kind)));
    }
    if (goal) {
      const tap = (e) => { const x = e.target.closest('[data-a]'); if (!x) return; const id = x.dataset.a, focus = document.activeElement === x; picked = id; paint(); if (focus) { const n = svg.querySelector(`[data-a="${id}"]`); if (n) n.focus({ preventScroll: true }); } ctx.changed(); };
      svg.addEventListener('click', tap);
      svg.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); tap(e); } });
    }
    paint();
    const right = goal ? mate(goal.find, goal.from) : '';
    const SAY = { vert: 'That one is vertically opposite: straight across the same crossing.', corr: 'That one is corresponding: the same position at the other crossing.', alt: 'That one is alternate: between the lines, on the other side of the crossing line.', int: 'That one is interior: between the lines, on the same side of the crossing line.' };
    return {
      ready: () => !goal || !!picked,
      check() {
        if (!goal) return { ok: true };
        if (picked === right) return { ok: true };
        const k = Object.keys(PAIRS).find((x) => mate(x, goal.from) === picked);
        return { ok: false, msg: k ? SAY[k] : picked && picked[0] === goal.from[0] ? 'That one is at the same crossing, beside the marked angle. Look at the other crossing.' : 'That angle makes no named pair with the marked one. Is it between the two lines?' };
      },
      retry() { picked = null; paint(); },
      reveal() { if (goal) { picked = right; paint(); } },
      destroy() {},
    };
  });

  /* ---------- a grid of dots with corners to move ---------- */
  const U = 20; // pixels between dots
  /** Corners on a grid of dots, to drag, or to choose with a tap and move with the arrows. */
  function corners(o) {
    const w = o.w, svg = o.svg; let sel = o.move[0];
    const pad = el('div', 'nw-ctl');
    pad.innerHTML = `<span class="small" data-r="who"></span><span class="gm-pad">${[['left', '←', -1, 0], ['right', '→', 1, 0], ['up', '↑', 0, 1], ['down', '↓', 0, -1]].map(([n, s, x, y]) => `<button class="nw-step" type="button" data-x="${x}" data-y="${y}" aria-label="Move the corner ${n}">${s}</button>`).join('')}</span>`;
    w.appendChild(pad);
    const go = (id, p) => { p = [S.clamp(p[0], o.box[0], o.box[2]), S.clamp(p[1], o.box[1], o.box[3])]; if (p[0] === o.P[id][0] && p[1] === o.P[id][1]) return; const old = o.P[id]; o.P[id] = p; if (o.ok && !o.ok()) { o.P[id] = old; return; } o.moved(); };
    drags(svg, (id, q) => go(id, [Math.round((q[0] - o.o[0]) / U), Math.round((o.o[1] - q[1]) / U)]), (id) => { sel = id; o.paint(); });
    pad.addEventListener('click', (ev) => { const b = ev.target.closest('[data-x]'); if (b) go(sel, [o.P[sel][0] + +b.dataset.x, o.P[sel][1] + +b.dataset.y]); });
    svg.addEventListener('keydown', (ev) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key]; if (d) { ev.preventDefault(); go(sel, [o.P[sel][0] + d[0], o.P[sel][1] + d[1]]); } });
    return { get sel() { return sel; }, label() { pad.querySelector('[data-r=who]').textContent = `Move ${sel}`; }, pad };
  }
  const dots = (box, o) => { let g = ''; for (let x = box[0]; x <= box[2]; x++) for (let y = box[1]; y <= box[3]; y++) g += `<circle class="dt" cx="${o[0] + x * U}" cy="${o[1] - y * U}" r="1.5"/>`; return g; };
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], dot = (u, v) => u[0] * v[0] + u[1] * v[1], cr = (u, v) => u[0] * v[1] - u[1] * v[0], len2 = (p, q) => dot(sub(p, q), sub(p, q));
  /** Whole numbers of degrees that still add up to 180: the largest remainders are rounded up. */
  function whole(list, total) {
    // equal angles stay equal: the odd one takes up the last degree (three angles of a triangle)
    if (list.length === 3) for (let i = 0; i < 3; i++) { const [a, b] = [0, 1, 2].filter((k) => k !== i); if (Math.abs(list[a] - list[b]) < 1e-9) { const v = Math.round(list[a]), o = [v, v, v]; o[i] = total - 2 * v; return o; } }
    const f = list.map(Math.floor); let left = Math.round(total - f.reduce((a, b) => a + b, 0));
    list.map((v, i) => [v - f[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, i]) => { if (left > 0) { f[i]++; left--; } });
    return f;
  }

  /* ---------- triang: a triangle whose corners can be put side by side ---------- */
  // cfg: A, B, C (dots, [x, y] with y up), move (['A', 'B', 'C']), ext (side BC goes on to D, and the angles at A and B are put
  // into the exterior angle), together (the button that puts the angles side by side), show (true: the sizes),
  // goal: { together: true } | { iso, right, obtuse, equal... }, static, at: 'end'.
  S.widget('triang', (host, cfg, ctx) => {
    const P = { A: (cfg.A || [5, 7]).slice(), B: (cfg.B || [2, 1]).slice(), C: (cfg.C || [11, 1]).slice() }, still = !!cfg.static, ext = !!cfg.ext, tog = cfg.together || ctx.free;
    const box = [0, 0, ext ? 12 : 15, 8], o = [ext ? 26 : 20, 178], W = 340, H = tog && !ext ? 276 : 206, goal = cfg.goal;
    let k = cfg.at === 'end' ? 1 : 0, stop = () => {}, done = cfg.at === 'end', moves = 0;
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="gm-svg${still ? '' : ' drag'}" viewBox="0 0 ${W} ${H}" ${still ? 'role="img"' : 'tabindex="0" role="application"'}></svg><div class="nw-line"></div><div class="gm-out" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), out = w.querySelector('.gm-out');
    const area = () => Math.abs(cr(sub(P.B, P.A), sub(P.C, P.A)));
    let ctl = null, btn = null;
    if (!still) {
      const mv = cfg.move || (ext ? ['A', 'B'] : ['A', 'B', 'C']);
      ctl = corners({ w, svg, P, box, o, move: mv, ok: () => area() >= 6 && P.A[1] > Math.max(P.B[1], P.C[1]) && P.B[0] < P.C[0] && (!ext || P.B[1] === P.C[1]), paint, moved() { stop(); k = 0; done = false; moves++; paint(); ctx.changed(); } });
      ctl.moves = mv;
    }
    if (tog && !still) {
      const c = el('div', 'nw-ctl'); btn = el('button', 'gm-c', ''); btn.type = 'button'; c.appendChild(btn); w.appendChild(c);
      btn.addEventListener('click', () => { stop(); if (done) { done = false; k = 0; paint(); ctx.changed(); return; } stop = tween(host, 1100, (e) => { k = e; paint(); }, () => { done = true; k = 1; paint(); ctx.changed(); }); });
    }
    const s = (p) => [o[0] + p[0] * U, o[1] - p[1] * U];
    const angles = () => { const a = (v, p, q) => { const x = sub(P[p], P[v]), y = sub(P[q], P[v]); return Math.atan2(Math.abs(cr(x, y)), dot(x, y)) / RAD; }; return whole([a('A', 'B', 'C'), a('B', 'A', 'C'), a('C', 'A', 'B')], 180); };
    const exact = () => { const [ab, bc, ca] = [len2(P.A, P.B), len2(P.B, P.C), len2(P.C, P.A)], m = Math.max(ab, bc, ca), r = ab + bc + ca - 2 * m; return { iso: ab === bc || bc === ca || ca === ab, right: r === 0, obtuse: r < 0, acute: r > 0 }; };
    function paint() {
      const A = s(P.A), B = s(P.B), C = s(P.C), an = angles(), big = ext ? 24 : 26; let g = still ? '' : dots(box, o);
      g += `<path class="sh" d="M${A.join(' ')}L${B.join(' ')}L${C.join(' ')}Z"/>`;
      const arm = { A: [dirOf(A, B), dirOf(A, C)], B: [dirOf(B, C), dirOf(B, A)], C: [dirOf(C, A), dirOf(C, B)] }, pt = { A, B, C }, cls = { A: '', B: ' b', C: ' c' };
      const lab = (v, i) => { const [p, q] = arm[v], t = mod(q - p), c = at(pt[v], p + t / 2, gap(t) + (still ? 0 : 3)); return cfg.show === false ? '' : `<text class="at" x="${px(c[0])}" y="${px(c[1])}">${an[i]}°</text>`; };
      ['A', 'B', 'C'].forEach((v, i) => { g += sector(pt[v], 21, arm[v][0], arm[v][1], `an${cls[v]}`) + lab(v, i); });
      if (ext) {
        const D = [322, C[1]], dv = 0, xa = dirOf(C, A); g += line(C, D);
        // the angle at B slides along BC to C; the angle at A slides down AC and turns half a turn: alternate angles
        const tb = arm.B, ta = arm.A, move = (v, a1, a2, c0, turn0, cls_) => { const c = [c0[0] + (C[0] - c0[0]) * k, c0[1] + (C[1] - c0[1]) * k]; return sector(c, big, a1 + turn0 * k, a2 + turn0 * k, `an${cls_}`); };
        if (k > 0) g += move('B', tb[0], tb[1], B, 0, ' b') + move('A', ta[0], ta[1], A, 180, '');
        else if (!done) g += sector(C, 15, dv, xa, 'an n');
        const m = at(C, xa / 2, gap(xa) + 12); if (cfg.show !== false) g += `<text class="at" x="${px(m[0])}" y="${px(m[1])}">${180 - an[2]}°</text>`;
        g += `<text class="nm" x="322" y="${C[1] + 16}">D</text>`;
      } else if (tog && k > 0) {
        // the three angles meet at a point on a line below: B, then A, then C, from the right round to the left
        const T = [170, H - 14], seq = [['B', 0], ['A', 0], ['C', 0]]; let from = 0; seq[0][1] = 0; seq[1][1] = mod(arm.B[1] - arm.B[0]); seq[2][1] = seq[1][1] + mod(arm.A[1] - arm.A[0]);
        g += line([60, T[1]], [280, T[1]], 'ln da');
        seq.forEach(([v, start]) => { const [p, q] = arm[v], t = mod(q - p); let d = mod(start - p); if (d > 180) d -= 360; const c = [pt[v][0] + (T[0] - pt[v][0]) * k, pt[v][1] + (T[1] - pt[v][1]) * k], a1 = p + d * k, r = 21 + 27 * k; g += sector(c, r, a1, a1 + t, `an${cls[v]}`); if (done) { const n = at(c, a1 + t / 2, r + 12); g += `<text class="nm" x="${px(n[0])}" y="${px(n[1])}">${v}</text>`; } from += t; });
      }
      g += `<path class="ln" d="M${A.join(' ')}L${B.join(' ')}L${C.join(' ')}Z"/>`;
      const mid = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
      ['A', 'B', 'C'].forEach((v) => {
        const c = pt[v], can = ctl && ctl.moves.includes(v);
        if (can) g += `<circle class="hd${cls[v]}" cx="${c[0]}" cy="${c[1]}" r="11"/>${ctl.sel === v ? `<circle class="ring" cx="${c[0]}" cy="${c[1]}" r="14.5"/>` : ''}<text class="hdt" x="${c[0]}" y="${c[1]}">${v}</text><circle class="hit" data-h="${v}" cx="${c[0]}" cy="${c[1]}" r="23"/>`;
        else { const n = ext && v === 'C' ? [c[0], c[1] + 16] : at(c, dirOf(mid, c), 15); g += `<text class="nm" x="${px(n[0])}" y="${px(n[1])}">${v}</text>`; }
      });
      svg.innerHTML = g;
      const e = exact();
      if (ext) { head.textContent = cfg.show === false ? '' : `${an[0]}° + ${an[1]}° = ${180 - an[2]}°`; out.textContent = done ? 'The angles at A and B fill the exterior angle at C exactly.' : ''; }
      else { head.textContent = cfg.show === false ? '' : `${an[0]}° + ${an[1]}° + ${an[2]}° = 180°`; out.textContent = done ? 'Side by side, the three angles make a straight line.' : cfg.sides || (goal && !goal.together) || ctx.free ? `${e.iso ? 'Two equal sides: isosceles' : 'Three different sides: scalene'}${e.right ? ', with a right angle' : e.obtuse ? ', with an obtuse angle' : ', with three acute angles'}.` : ''; }
      head.hidden = !head.textContent; out.hidden = !out.textContent && !tog;
      svg.setAttribute('aria-label', `Triangle ABC with angles ${an.join(', ')} degrees${done ? ', put side by side' : ''}`);
      if (ctl) ctl.label(); if (btn) btn.textContent = done ? 'Put them back' : ext ? 'Move A and B into the exterior angle' : 'Put the angles side by side';
    }
    paint();
    const met = () => { const e = exact(); return Object.entries(goal).every(([n, v]) => (n === 'together' ? done : !!e[n] === v)); };
    return {
      ready: () => !goal || (goal.together ? done : moves > 0),
      check() { if (!goal) return { ok: true }; if (met()) return { ok: true }; const e = exact(); return { ok: false, msg: goal.together ? 'Put the angles side by side first.' : goal.iso && !e.iso ? 'No two sides are equal yet. Try A straight above the middle of BC.' : goal.right && !e.right ? 'There is no right angle yet. Try A straight above B.' : goal.obtuse && !e.obtuse ? 'No angle is more than 90° yet. Try moving A far to one side.' : 'Not yet. Check each condition against the line under the triangle.' }; },
      reveal() { if (!goal) return; stop(); moves++; if (goal.together) { k = 1; done = true; } else { P.B = [2, 1]; P.C = [8, 1]; P.A = goal.iso && goal.right ? [5, 4] : goal.iso && goal.obtuse ? [5, 2] : goal.iso ? [5, 7] : goal.right ? [2, 6] : goal.obtuse ? [11, 4] : [4, 7]; } paint(); },
      destroy() { stop(); },
    };
  });

  /* ---------- quadri: a quadrilateral, named from its sides ---------- */
  /** What a quadrilateral on whole number points is: its name and what is true of it. */
  function quadOf(p) {
    const e = p.map((a, i) => sub(p[(i + 1) % 4], a)), l = e.map((v) => dot(v, v)), turnAt = e.map((v, i) => cr(v, e[(i + 1) % 4]));
    const convex = turnAt.every((x) => x > 0) || turnAt.every((x) => x < 0), par = [cr(e[0], e[2]) === 0, cr(e[1], e[3]) === 0], right = e.filter((v, i) => dot(v, e[(i + 1) % 4]) === 0).length;
    const pairs = par.filter(Boolean).length, all = l.every((x) => x === l[0]), kite = (l[0] === l[1] && l[2] === l[3]) || (l[1] === l[2] && l[3] === l[0]);
    const name = !convex ? 'none' : pairs === 2 ? (all ? (right === 4 ? 'square' : 'rhombus') : right === 4 ? 'rectangle' : 'parallelogram') : pairs === 1 ? 'trapezium' : kite ? 'kite' : 'quadrilateral';
    const equal = all ? 'all four sides equal' : l[0] === l[2] && l[1] === l[3] ? 'opposite sides equal' : kite ? 'two pairs of equal sides next to each other' : new Set(l).size < 4 ? 'two equal sides' : 'no equal sides';
    return { name, convex, pairs, right, equal, all, par, l };
  }
  S.quadOf = quadOf;
  /** Which special quadrilaterals each one also is. */
  const ALSO = { square: ['square', 'rectangle', 'rhombus', 'parallelogram', 'kite'], rectangle: ['rectangle', 'parallelogram'], rhombus: ['rhombus', 'parallelogram', 'kite'], parallelogram: ['parallelogram'], trapezium: ['trapezium'], kite: ['kite'], quadrilateral: [], none: [] };
  const cap = (s) => s[0].toUpperCase() + s.slice(1), aan = (s) => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;
  // cfg: pts: [[x, y] × 4] in order round the shape, goal: { name } (exactly that one), hide (no name), diag (diagonals too), static.
  S.widget('quadri', (host, cfg, ctx) => {
    const N = ['A', 'B', 'C', 'D'], P = {}, still = !!cfg.static, goal = cfg.goal, box = [0, 0, 15, 8], o = [20, 180], W = 340, H = 202; let moves = 0;
    (cfg.pts || [[2, 1], [10, 1], [12, 6], [4, 6]]).forEach((p, i) => { P[N[i]] = p.slice(); });
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="gm-svg${still ? '' : ' drag'}" viewBox="0 0 ${W} ${H}" ${still ? 'role="img"' : 'tabindex="0" role="application"'}></svg><div class="nw-line"></div><div class="gm-out" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), out = w.querySelector('.gm-out'), s = (p) => [o[0] + p[0] * U, o[1] - p[1] * U];
    let ctl = null;
    if (!still) ctl = corners({ w, svg, P, box, o, move: cfg.move || N, ok: () => { const l = N.map((n) => P[n].join()); return new Set(l).size === 4; }, paint, moved() { moves++; paint(); ctx.changed(); } });
    const now = () => quadOf(N.map((n) => P[n]));
    function paint() {
      const c = N.map((n) => s(P[n])), q = now(); let g = still ? '' : dots(box, o);
      g += `<path class="sh" d="M${c.map((p) => p.join(' ')).join('L')}Z"/><path class="ln" d="M${c.map((p) => p.join(' ')).join('L')}Z"/>`;
      if (cfg.diag) g += line(c[0], c[2], 'ln da') + line(c[1], c[3], 'ln da');
      if (q.convex) {
        const groups = [...new Set(q.l)].filter((v) => q.l.filter((x) => x === v).length > 1);
        c.forEach((p, i) => { const r = c[(i + 1) % 4], n = groups.indexOf(q.l[i]) + 1; if (n) g += ticks(p, r, n); });
        if (q.par[0]) g += arrows(c[0], c[1], 1, 0.7) + arrows(c[3], c[2], 1, 0.7);
        if (q.par[1]) g += arrows(c[1], c[2], 2, 0.7) + arrows(c[0], c[3], 2, 0.7);
        c.forEach((p, i) => { const a = c[(i + 3) % 4], b = c[(i + 1) % 4], u = dirOf(p, b), v = dirOf(p, a), t = mod(v - u); if (Math.abs(t - 90) < 1e-6) g += square(p, u, 13, 'an n'); else if (Math.abs(t - 270) < 1e-6) g += square(p, v, 13, 'an n'); });
      }
      const mid = [c.reduce((a, p) => a + p[0], 0) / 4, c.reduce((a, p) => a + p[1], 0) / 4];
      N.forEach((n, i) => { const p = c[i]; if (ctl) g += `<circle class="hd" cx="${p[0]}" cy="${p[1]}" r="11"/>${ctl.sel === n ? `<circle class="ring" cx="${p[0]}" cy="${p[1]}" r="14.5"/>` : ''}<text class="hdt" x="${p[0]}" y="${p[1]}">${n}</text><circle class="hit" data-h="${n}" cx="${p[0]}" cy="${p[1]}" r="23"/>`; else { const t = at(p, dirOf(mid, p), 15); g += `<text class="nm" x="${px(t[0])}" y="${px(t[1])}">${n}</text>`; } });
      svg.innerHTML = g;
      const kinds = ALSO[q.name];
      head.textContent = cfg.hide ? '' : q.name === 'none' ? 'Bent inwards, or crossing itself' : q.name === 'quadrilateral' ? 'No special name' : cap(q.name); head.hidden = !head.textContent;
      out.innerHTML = q.convex ? `Pairs of parallel sides: <b>${q.pairs}</b>. Right angles: <b>${q.right}</b>.<br>Sides: <b>${q.equal}</b>.` : 'Move a corner so that every corner points outwards.';
      svg.setAttribute('aria-label', `A quadrilateral. ${out.textContent}`);
      if (ctl) ctl.label();
      return kinds;
    }
    paint();
    const SHOW = { square: [[4, 1], [10, 1], [10, 7], [4, 7]], rectangle: [[3, 2], [12, 2], [12, 6], [3, 6]], rhombus: [[3, 1], [8, 1], [11, 5], [6, 5]], parallelogram: [[2, 1], [10, 1], [12, 6], [4, 6]], trapezium: [[2, 1], [12, 1], [9, 6], [4, 6]], kite: [[7, 0], [10, 5], [7, 7], [4, 5]] };
    return {
      ready: () => !goal || moves > 0,
      check() {
        if (!goal) return { ok: true }; const q = now(); if (q.name === goal.name) return { ok: true };
        const special = ALSO[q.name].includes(goal.name);
        return { ok: false, msg: special ? `This one is ${aan(q.name)}, which is a special ${goal.name}. Change it so that it is ${aan(goal.name)} but not ${aan(q.name)}.` : q.name === 'none' ? 'Every corner has to point outwards.' : `Look at the lines under the shape: ${q.pairs} ${q.pairs === 1 ? 'pair' : 'pairs'} of parallel sides, and ${q.equal}. Which of these has to change?` };
      },
      reveal() { if (goal) { moves++; SHOW[goal.name].forEach((p, i) => { P[N[i]] = p.slice(); }); paint(); } },
      destroy() {},
    };
  });

  /* ---------- polylab: a polygon in triangles, its exterior angles, its symmetry ---------- */
  const PNAMES = { 3: 'Triangle', 4: 'Quadrilateral', 5: 'Pentagon', 6: 'Hexagon', 7: 'Heptagon', 8: 'Octagon', 9: 'Nonagon', 10: 'Decagon', 12: '12 sided polygon' };
  const nice = (v) => String(Math.round(v * 10) / 10);
  // cfg: n (6), mode ('int' | 'ext' | 'sym'), modes (chips), vary (true: the number of sides), irr (uneven sides and angles),
  // hide (no sums), goal: { shrunk: true } | { n }, static, at: 'end' (already shrunk).
  S.widget('polylab', (host, cfg, ctx) => {
    let n = cfg.n || 6, mode = cfg.mode || 'int', k = cfg.at === 'end' ? 1 : 0, stop = () => {}; const n0 = n;
    const still = !!cfg.static, goal = cfg.goal, modes = !still && (cfg.modes || (ctx.free ? ['int', 'ext', 'sym'] : null)), vary = !still && (cfg.vary || ctx.free || (goal && goal.n));
    const W = 340, H = 256, C = [170, 128], R = 92, w = el('div', 'nw');
    w.innerHTML = `${modes ? `<div class="gm-chips">${modes.map((m) => `<button class="gm-c" type="button" data-m="${m}">${{ int: 'Triangles', ext: 'Exterior angles', sym: 'Symmetry' }[m]}</button>`).join('')}</div>` : ''}<svg class="gm-svg" viewBox="0 0 ${W} ${H}" role="img"></svg><div class="nw-line"></div><div class="gm-out" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), out = w.querySelector('.gm-out');
    if (modes) w.querySelector('.gm-chips').addEventListener('click', (ev) => { const b = ev.target.closest('[data-m]'); if (!b) return; stop(); mode = b.dataset.m; k = 0; paint(); });
    let st = null; if (vary) { st = steps('Sides', [1], (d) => { stop(); n = S.clamp(n + d, 3, 10); k = 0; paint(); ctx.changed(); }); w.appendChild(st); }
    let btn = null;
    if (!still && (mode === 'ext' || modes)) { const c = el('div', 'nw-ctl'); btn = el('button', 'gm-c', ''); btn.type = 'button'; c.appendChild(btn); w.appendChild(c); btn.addEventListener('click', () => { const to = k < 0.5 ? 1 : 0, from = k; stop(); stop = tween(host, 1400, (e) => { k = from + (to - from) * e; paint(); }, () => { k = to; paint(); ctx.changed(); }); }); }
    /** Corners, anticlockwise from the bottom right of a level base; uneven ones push some corners round the circle. */
    const pts = () => { const off = [0, 14, -9, 11, -13, 7, -6, 9, -8, 5]; return Array.from({ length: n }, (_, i) => { const a = -90 + 180 / n + (360 * i) / n + (cfg.irr ? off[i] * (6 / n) : 0); return at(C, a, R); }); };
    function paint() {
      const ext = mode === 'ext', sc = ext ? 1 - 0.955 * k : 1, p0 = pts(), p = p0.map((q) => [C[0] + (q[0] - C[0]) * sc, C[1] + (q[1] - C[1]) * sc]); let g = `<path class="sh" d="M${p.map((q) => q.map(px).join(' ')).join('L')}Z"/>`;
      const int = (n - 2) * 180, reg = !cfg.irr;
      const dirsOut = p0.map((q, i) => dirOf(q, p0[(i + 1) % n])), turns = p0.map((q, i) => mod(dirsOut[i] - dirsOut[(i + n - 1) % n]));
      if (mode === 'int') {
        for (let i = 2; i < n - 1; i++) g += line(p[0], p[i], 'ln da');
        for (let i = 1; i < n - 1; i++) { const m = [0, 1].map((j) => (p[0][j] + p[i][j] + p[i + 1][j]) / 3); g += `<text class="no" x="${px(m[0])}" y="${px(m[1])}">${i}</text>`; }
      }
      if (ext) {
        const r = 24 + 26 * k;
        p.forEach((q, i) => { const back = dirsOut[(i + n - 1) % n]; g += sector(q, r, back, back + turns[i], `an${i % 3 === 1 ? ' b' : i % 3 === 2 ? ' c' : ''}`); g += line(q, at(q, back, r + 12), 'ln da'); });
      }
      if (mode === 'sym') for (let i = 0; i < n; i++) { const a = -90 + (180 * i) / n; g += line(at(C, a, 116), at(C, a + 180, 116), 'sy'); }
      g += `<path class="ln" d="M${p.map((q) => q.map(px).join(' ')).join('L')}Z"/>`;
      svg.innerHTML = g;
      const nm = reg ? `Regular ${PNAMES[n].toLowerCase()}`.replace('Regular triangle', 'Equilateral triangle').replace('Regular quadrilateral', 'Square') : PNAMES[n];
      svg.setAttribute('aria-label', `${nm}${mode === 'int' ? `, cut from one corner into ${n - 2} ${n === 3 ? 'triangle' : 'triangles'}` : ext ? `, with its exterior angles${k > 0.5 ? ' brought together at a point' : ''}` : ', with its lines of symmetry'}`);
      if (cfg.hide && !(ext && k === 1)) { head.textContent = mode === 'int' ? '' : nm; out.textContent = ''; }
      else if (mode === 'int') { head.textContent = `${nm}: ${n - 2} ${n === 3 ? 'triangle' : 'triangles'}`; out.innerHTML = `Interior angles: ${n - 2} × 180° = <b>${int}°</b> in all${reg ? `, <b>${nice(int / n)}°</b> each` : ''}.`; }
      else if (ext) { head.textContent = k === 1 ? 'One full turn: 360°' : nm; const tt = whole(turns, 360); out.innerHTML = reg ? `Exterior angles: 360° ÷ ${n} = <b>${nice(360 / n)}°</b> each.` : `Exterior angles: ${tt.map((t) => `${t}°`).join(' + ')} = <b>360°</b>.`; }
      else { head.textContent = nm; out.innerHTML = `Lines of symmetry: <b>${n}</b>. Order of rotational symmetry: <b>${n}</b>.`; }
      head.hidden = !head.textContent; out.hidden = !out.textContent;
      if (st) st.set(String(n), (d) => n + d >= 3 && n + d <= 10);
      if (btn) { btn.parentNode.hidden = mode !== 'ext'; btn.textContent = k < 0.5 ? 'Shrink the polygon' : 'Grow it back'; }
      if (modes) w.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
    }
    paint();
    return {
      ready: () => !goal || (goal.shrunk ? k === 1 : n !== n0),
      check() { if (!goal) return { ok: true }; if (goal.shrunk) return k === 1 ? { ok: true } : { ok: false, msg: 'Shrink the polygon until it is almost a point.' }; return n === goal.n ? { ok: true } : { ok: false, msg: mode === 'int' ? `This one makes ${n - 2} triangles, so its interior angles add up to ${(n - 2) * 180}°.` : `Each exterior angle is now ${nice(360 / n)}°.` }; },
      reveal() { stop(); if (goal) { if (goal.shrunk) k = 1; else n = goal.n; paint(); } },
      destroy() { stop(); },
    };
  });

  /* ---------- compasses: a triangle from three lengths ---------- */
  // cfg: AB, AC, BC (lengths in cm to start with), vary: ['AB', 'AC', 'BC'], goal: { AB, AC, BC } | { none: true } (arcs that
  // never meet), static, at: 'end' (both arcs and the sides drawn), show ('arcs' to stop before the sides).
  S.widget('compasses', (host, cfg, ctx) => {
    const still = !!cfg.static, goal = cfg.goal, L = { AB: cfg.AB || 7, AC: cfg.AC || 4, BC: cfg.BC || 4 }, vary = still ? [] : cfg.vary || (goal && !goal.none ? ['AC', 'BC'] : ['AC', 'BC']);
    const got = { AC: cfg.at === 'end', BC: cfg.at === 'end', join: cfg.at === 'end' && cfg.show !== 'arcs' };
    const u = 29, W = 340, H = 226, y0 = 192, w = el('div', 'nw'); let stops = [];
    w.innerHTML = '<svg class="gm-svg" viewBox="0 0 340 226" role="img"></svg><div class="gm-out" aria-live="polite"></div>';
    host.appendChild(w);
    const svg = w.querySelector('svg'), out = w.querySelector('.gm-out'), prog = { AC: 1, BC: 1 };
    const pts = () => { const c = L.AB, b = L.AC, a = L.BC, x = (b * b + c * c - a * a) / (2 * c), y2 = b * b - x * x, x0 = (W - c * u) / 2; const A = [x0, y0], B = [x0 + c * u, y0]; return { A, B, x, y2, C: y2 > 1e-9 ? [x0 + x * u, y0 - Math.sqrt(y2) * u] : null }; };
    const st = {};
    const LAB = { AB: 'Base AB', AC: 'Compasses at A', BC: 'Compasses at B' };
    vary.forEach((s) => { st[s] = steps(LAB[s], [1], (d) => { L[s] = S.clamp(L[s] + d, s === 'AB' ? 3 : 2, s === 'AB' ? 9 : 8); got[s] = false; got.join = false; if (s === 'AB') { got.AC = got.BC = false; } paint(); ctx.changed(); }); w.appendChild(st[s]); });
    const acts = el('div', 'gm-chips');
    if (!still) {
      acts.innerHTML = '<button class="gm-c" type="button" data-g="AC">Draw the arc from A</button><button class="gm-c" type="button" data-g="BC">Draw the arc from B</button><button class="gm-c" type="button" data-g="join">Join the sides</button>';
      w.appendChild(acts);
      acts.addEventListener('click', (ev) => { const b = ev.target.closest('[data-g]'); if (!b || b.disabled) return; const g = b.dataset.g; got[g] = true; if (g !== 'join') { prog[g] = 0; stops.push(tween(host, 700, (e) => { prog[g] = e; paint(); })); } paint(); ctx.changed(); });
    }
    /** An arc drawn a little to each side of where C will be, or over the top of the base when the arcs never meet. */
    function arcOf(s, p) { const c = p[s[0]], r = L[s] * u; let a1, a2; if (p.C) { const m = dirOf(c, p.C); a1 = Math.max(4, m - 24); a2 = Math.min(176, m + 24); } else { a1 = s === 'AC' ? 0 : 88; a2 = s === 'AC' ? 92 : 180; } const e = a1 + (a2 - a1) * prog[s]; return e - a1 < 0.5 ? '' : `<path class="ln ${s === 'AC' ? 'hi' : 'gm-b'}" style="stroke:var(${s === 'AC' ? '--subj' : '--shu'})" d="${arcPath(c, r, a1, e)}"/>`; }
    function paint() {
      const p = pts(); let g = '';
      if (got.join && p.C) g += `<path class="sh" d="M${p.A.join(' ')}L${p.B.join(' ')}L${p.C.map(px).join(' ')}Z"/>`;
      ['AC', 'BC'].forEach((s) => { if (got[s]) g += arcOf(s, p); });
      if (got.join && p.C) g += line(p.A, p.C) + line(p.B, p.C);
      g += line(p.A, p.B) + `<circle class="pt" cx="${px(p.A[0])}" cy="${y0}" r="3.5"/><circle class="pt" cx="${px(p.B[0])}" cy="${y0}" r="3.5"/>`;
      g += `<text class="nm" x="${px(p.A[0] - 13)}" y="${y0 + 6}">A</text><text class="nm" x="${px(p.B[0] + 13)}" y="${y0 + 6}">B</text><text class="ln2" x="170" y="${y0 + 17}">${L.AB} cm</text>`;
      if (got.AC && got.BC && p.C && prog.AC === 1 && prog.BC === 1) { g += `<circle class="pt" cx="${px(p.C[0])}" cy="${px(p.C[1])}" r="3.5"/><text class="nm" x="${px(p.C[0])}" y="${px(p.C[1] - 15)}">C</text>`; if (got.join) { const lab = (q, t, d) => `<text class="ln2" x="${px((q[0] + p.C[0]) / 2 + d)}" y="${px((q[1] + p.C[1]) / 2 - 7)}">${t} cm</text>`; g += lab(p.A, L.AC, -24) + lab(p.B, L.BC, 24); } }
      svg.innerHTML = g;
      const both = got.AC && got.BC;
      out.textContent = both ? (p.C ? (got.join ? `Triangle ABC: AB ${L.AB} cm, AC ${L.AC} cm, BC ${L.BC} cm.` : `The arcs cross at C, ${L.AC} cm from A and ${L.BC} cm from B.`) : L.AC + L.BC <= L.AB ? `The arcs never cross: ${L.AC} + ${L.BC} = ${L.AC + L.BC}, ${L.AC + L.BC === L.AB ? 'exactly the length of' : 'less than'} the base.` : 'The arcs never cross: one lies inside the other.') : got.AC ? `Every point on the arc is ${L.AC} cm from A.` : got.BC ? `Every point on the arc is ${L.BC} cm from B.` : still ? '' : 'Set the compasses, then draw an arc from each end of the base.';
      out.hidden = !out.textContent;
      svg.setAttribute('aria-label', `Base AB, ${L.AB} cm. ${out.textContent}`);
      Object.keys(st).forEach((s) => st[s].set(`${L[s]} cm`, (d) => L[s] + d >= (s === 'AB' ? 3 : 2) && L[s] + d <= (s === 'AB' ? 9 : 8)));
      if (!still) { acts.querySelector('[data-g=AC]').disabled = got.AC; acts.querySelector('[data-g=BC]').disabled = got.BC; acts.querySelector('[data-g=join]').disabled = !(both && p.C) || got.join; }
    }
    paint();
    const none = () => !pts().C;
    return {
      ready: () => !goal || (goal.none ? got.AC && got.BC : got.join),
      check() {
        if (!goal) return { ok: true };
        if (goal.none) return none() ? { ok: true } : { ok: false, msg: `With ${L.AC} cm and ${L.BC} cm the arcs still cross. What would stop them reaching each other?` };
        const bad = Object.keys(goal).filter((s) => L[s] !== goal[s]); if (!bad.length) return { ok: true };
        if (L.AC === goal.BC && L.BC === goal.AC) return { ok: false, msg: 'The two lengths are swapped: C is AC from A, and BC from B.' };
        return { ok: false, msg: `Check ${bad.join(' and ')}: measure ${bad[0]} from ${bad[0][0]}.` };
      },
      retry() { got.join = false; paint(); },
      reveal() { if (!goal) return; if (goal.none) { L.AC = 2; L.BC = 3; } else Object.assign(L, goal); got.AC = got.BC = true; prog.AC = prog.BC = 1; got.join = !goal.none; paint(); },
      destroy() { stops.forEach((f) => f()); },
    };
  });

  S.geom = { draw, specOf, mate, quadOf, kindOf, whole };
})();
