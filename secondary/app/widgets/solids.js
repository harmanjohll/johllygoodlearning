/* =========================================================
   Secondary Studio: interactives for mensuration in three dimensions
   (Sec 1, G5). Load after mensure.js, whose drawing pieces it uses.
   fillup     a square or a cube filled with small units: one, a row,
              a layer, the whole of it. Why 100 becomes 10 000
   slices     a prism built one slice at a time, on a cross section of
              his choice, or one whose cross section gains sides until
              it is nearly a circle
   facepick   solids turned different ways: tap the cross section
   unfold     a prism, a box or a cylinder opened out into its net
   joinup     two cubes, apart or glued: which faces are hidden
   chip       a cube with a piece cut out of a corner, an edge or a face
   sofig      a still solid, with its lengths marked
   canfig     a still can, standing, empty or part full
   unitpair   two units and the number between them, both ways
   Solids are drawn with the front face to scale and the depth drawn
   back and up, shorter than it is. Lengths are in centimetres unless a
   label says otherwise. Class prefix: so-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const { esc, px, n1, seg, txt, dim, stepper, tween, read } = S.mens;

  S.css('solids', `
.so-f{fill:color-mix(in srgb,var(--subj) var(--k,20%),var(--paper));stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round}
.so-f.fine{stroke-width:.7}
.mn-svg.so-net .ln,.mn-svg.so-net .dm,.mn-svg.so-net .t{pointer-events:none}
.so-f.wet{fill:color-mix(in srgb,#3D7A9A 34%,var(--paper))}
.so-f.q{stroke:color-mix(in srgb,var(--subj) var(--k,20%),var(--paper));stroke-width:.8}
.so-f.q.on{stroke:color-mix(in srgb,var(--subj) 62%,var(--paper))}
.so-f.hi{fill:color-mix(in srgb,var(--shu) calc(var(--k,20%) + 8%),var(--paper))}
.so-f.on{fill:color-mix(in srgb,var(--subj) 62%,var(--paper))}
.so-f.tap{cursor:pointer}
.so-f.tap:hover{filter:brightness(.96)}
.so-f.tap:focus{outline:none}
.so-f.tap:focus-visible{stroke:var(--shu);stroke-width:4}
.mn-svg .so-e{stroke:var(--ink);stroke-width:1.8;stroke-linecap:round}
.mn-svg .so-l{stroke:var(--ink2);stroke-width:1;fill:none;opacity:.8}
.mn-svg .so-u{stroke:var(--ink);stroke-width:.7;fill:none;opacity:.55}
.mn-svg .so-o{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round}
.mn-svg .so-w{fill:color-mix(in srgb,#3D7A9A 34%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.mn-svg .t.so-i{font:italic 500 15px var(--math)}
.so-pair{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;max-width:330px;margin:0 auto;width:100%}
.so-pair b{font:600 22px var(--display);color:var(--ink);padding:14px 12px;border:1.5px solid var(--line2);border-radius:10px;background:var(--wash);min-width:74px;text-align:center}
.so-ar{display:grid;gap:9px}
.so-ar span{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;font:600 15px var(--mono);color:var(--ink2);gap:3px}
.so-ar svg{width:100%;height:9px;display:block}
.so-ar path{stroke:var(--ink2);stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round}
`);

  /* ---------- drawing ---------- */
  const DX = 0.42, DY = 0.3, EYE = [DX, DY, -1]; // one unit back goes this far across and up; the way towards the eye
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sarea = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
  const area = (p) => Math.abs(sarea(p));
  const AX = { z: (u, v, t) => [u, v, t], y: (u, v, t) => [u, t, v], x: (u, v, t) => [t, v, u] };
  /** The faces of a flat shape pushed len along an axis: z back, y up, x to the right. Ends first, then the sides. */
  function faces(poly, axis, len, at = [0, 0, 0]) {
    const c = sarea(poly) > 0 ? poly : poly.slice().reverse(), A = AX[axis], put = (u, v, t) => A(u, v, t).map((x, i) => x + at[i]);
    const f = [0, len].map((t, i) => ({ id: i ? 'far' : 'near', end: true, pts: c.map(([u, v]) => put(u, v, t)), n: A(0, 0, i ? 1 : -1) }));
    c.forEach((p, i) => { const q = c[(i + 1) % c.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; f.push({ id: `s${i}`, p, q, pts: [put(p[0], p[1], 0), put(q[0], q[1], 0), put(q[0], q[1], len), put(p[0], p[1], len)], n: A((q[1] - p[1]) / l, (p[0] - q[0]) / l, 0) }); });
    return f;
  }
  const mid = (f) => f.pts.reduce((s, p) => s.map((x, i) => x + p[i] / f.pts.length), [0, 0, 0]);
  /** Only the faces turned towards the eye, the furthest first; a front end is always on top. */
  const seen = (fs) => fs.filter((f) => dot(f.n, EYE) > 1e-9).sort((a, b) => (a.end && a.n[2] < 0 ? 1 : b.end && b.n[2] < 0 ? -1 : dot(mid(a), EYE) - dot(mid(b), EYE)));
  const LIGHT = [-0.28, 0.82, -0.5];
  const shade = (f) => `--k:${Math.round(33 - 22 * Math.max(0, dot(f.n, LIGHT)))}%`;
  const flat = (p) => [p[0] + DX * p[2], p[1] + DY * p[2]];
  /** Fit points into a box w by h: returns { P, k, H } for a drawing 340 wide. */
  function frame(pts, w, h, pad = [30, 34]) {
    const q = pts.map(flat), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(w / (x1 - x0), h / (y1 - y0)), H = Math.round((y1 - y0) * k + pad[0] + pad[1]), ox = (340 - (x1 - x0) * k) / 2;
    return { k, H, P: (p) => { const f = flat(p); return [ox + (f[0] - x0) * k, H - pad[1] - (f[1] - y0) * k]; } };
  }
  const line = (P, pts) => `M${pts.map((p) => P(p).map(px).join(' ')).join('L')}`;
  const facePath = (P, f, cls = '', attrs = '') => `<path class="so-f${cls ? ' ' + cls : ''}" style="${shade(f)}" d="${line(P, f.pts)}Z"${attrs}/>`;
  /** Lines across a side face at every whole unit along the solid. */
  const cuts = (P, f, n, len) => { let g = ''; for (let i = 1; i < n; i++) { const t = (i / n) * len, w = t / len, a = f.pts[0].map((x, j) => x + (f.pts[3][j] - x) * w), b = f.pts[1].map((x, j) => x + (f.pts[2][j] - x) * w); g += seg(P(a), P(b), 'so-l'); } return g; };
  const regular = (n, r) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + Math.PI / n + (i * 2 * Math.PI) / n; return [r + r * Math.cos(a), r + r * Math.sin(a)]; });
  /** A cylinder lying along z: its curved side as one shape, then its front circle. */
  function tube(P, k, r, len, at, o = {}) {
    const c = (t) => P([at[0] + r, at[1] + r, at[2] + t]), a = Math.atan2(DY, DX), rr = px(r * k), n = [-Math.sin(a), Math.cos(a)];
    const e = (t, s) => { const m = c(t); return [m[0] + s * n[0] * r * k, m[1] - s * n[1] * r * k]; }, S2 = (p) => p.map(px).join(' ');
    const side = (t0, t1, cls) => `<path class="so-f ${cls}" style="--k:27%" d="M${S2(e(t0, 1))}L${S2(e(t1, 1))}A${rr} ${rr} 0 0 1 ${S2(e(t1, -1))}L${S2(e(t0, -1))}A${rr} ${rr} 0 0 0 ${S2(e(t0, 1))}Z"/>`;
    let g = side(0, len, '');
    if (o.last && len > 1) g += side(len - 1, len, 'hi');
    if (o.cuts) for (let i = 1; i < len; i++) g += `<path class="so-l" d="M${S2(e(i, 1))}A${rr} ${rr} 0 0 1 ${S2(e(i, -1))}"/>`;
    const m = c(0); return g + `<circle class="so-f${o.front ? ' ' + o.front : ''}" style="--k:17%" cx="${px(m[0])}" cy="${px(m[1])}" r="${rr}"/>`;
  }
  /** A cylinder standing up: its curved side as one shape, then its top. */
  function pole(P, r, len, at) {
    const p = (a, y) => [at[0] + r + r * Math.cos(a), at[1] + y, at[2] + r + r * Math.sin(a)], a0 = Math.atan2(DX, 1), arc = (y, n, from, to) => Array.from({ length: n + 1 }, (_, i) => p(from + ((to - from) * i) / n, y));
    return `<path class="so-f" style="--k:26%" d="${line(P, arc(0, 40, a0 - Math.PI, a0).concat(arc(len, 40, a0, a0 - Math.PI)))}Z"/><path class="so-f" style="--k:14%" d="${line(P, arc(len, 80, 0, 2 * Math.PI))}Z"/>`;
  }
  const svgOf = (H, g, label) => `<svg class="mn-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${esc(label)}">${g}</svg>`;

  /* ---------- fillup: small units in a large one ---------- */
  // cfg: dims (2 | 3), n (10: how many along an edge), big ('1 cm'), small ('mm'), at (a stage to start at), goal (true: see every stage), static.
  S.widget('fillup', (host, cfg, ctx) => {
    const cube = cfg.dims === 3, n = cfg.n || 10, big = cfg.big || '1 cm', small = cfg.small || 'mm', still = !!cfg.static, goal = cfg.goal, sup = cube ? '³' : '²';
    const NAMES = cube ? ['One cube', 'A row', 'A layer', 'The whole cube'] : ['One square', 'A row', 'The whole square'], last = NAMES.length - 1;
    let at = cfg.at || 0, grow = 1, stop = () => {}; const went = new Set([at]), w = el('div', 'nw');
    const pts = cube ? [[0, 0, 0], [n, n, n]] : [[0, 0, 0], [n, n, 0]], F = frame(pts, 230, cube ? 236 : 200, [16, 40]), P = F.P;
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 340 ${F.H}" role="img"></svg><div class="mn-sum" aria-live="polite"></div>${still ? '' : `<div class="mn-chips">${NAMES.map((t, i) => `<button class="mn-b" type="button" data-i="${i}">${t}</button>`).join('')}</div>`}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sum = w.querySelector('.mn-sum');
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-i]'); if (!b || b.disabled) return; at = +b.dataset.i; went.add(at); stop(); grow = 0; stop = tween(host, at ? 900 : 1, (k) => { grow = k; paint(); }, () => { grow = 1; paint(); ctx.changed(); }); ctx.changed(); });
    /** A block of small units, l across, h up and d back, with every unit drawn on the faces that show. */
    function block(l, h, d) {
      const box = seen(faces([[0, 0], [l, 0], [l, h], [0, h]], 'z', d)); let g = box.map((f) => facePath(P, f)).join('');
      for (let i = 1; i < l; i++) g += `<path class="so-u" d="${line(P, [[i, 0, 0], [i, h, 0], [i, h, d]])}"/>`;
      for (let j = 1; j < h; j++) g += `<path class="so-u" d="${line(P, [[0, j, 0], [l, j, 0], [l, j, d]])}"/>`;
      for (let m = 1; m < d; m++) g += `<path class="so-u" d="${line(P, [[0, h, m], [l, h, m], [l, 0, m]])}"/>`;
      return g;
    }
    function sheet(l, h) { let g = `<path class="so-f" style="--k:24%" d="${line(P, [[0, 0, 0], [l, 0, 0], [l, h, 0], [0, h, 0]])}Z"/>`; for (let i = 1; i < l; i++) g += `<path class="so-u" d="${line(P, [[i, 0, 0], [i, h, 0]])}"/>`; for (let j = 1; j < h; j++) g += `<path class="so-u" d="${line(P, [[0, j, 0], [l, j, 0]])}"/>`; return g; }
    function paint() {
      const step = (m) => Math.max(1, Math.round(1 + (m - 1) * grow)), row = at === 0 ? 1 : at === 1 ? step(n) : n;
      let g = '';
      if (cube) {
        const back = (a, b) => `<path class="ln da" d="${line(P, [a, b])}"/>`; // the empty cube: its edges, the hidden ones too
        g += [[[0, 0, n], [n, 0, n]], [[0, 0, n], [0, n, n]], [[0, 0, n], [0, 0, 0]]].map((e) => back(...e)).join('');
        g += block(row, at === 3 ? step(n) : 1, at === 2 ? step(n) : at === 3 ? n : 1);
        g += [[[0, 0, 0], [n, 0, 0], [n, n, 0], [0, n, 0], [0, 0, 0]], [[0, n, 0], [0, n, n], [n, n, n], [n, n, 0]], [[n, n, n], [n, 0, n], [n, 0, 0]]].map((e) => `<path class="so-o" d="${line(P, e)}"/>`).join('');
      } else g += sheet(row, at === 2 ? step(n) : 1) + `<path class="so-o" d="${line(P, [[0, 0, 0], [n, 0, 0], [n, n, 0], [0, n, 0]])}Z"/>`;
      g += dim(P([0, 0, 0]), P([n, 0, 0]), `${big} = ${n} ${small}`, -16) + dim(P([0, 0, 0]), P([0, n, 0]), big, 15);
      svg.innerHTML = g;
      const facts = cube ? [`1 ${small}³`, `${n} ${small}³`, `${n} × ${n} = ${n * n} ${small}³`, `${n} × ${n} × ${n} = ${n * n * n} ${small}³`] : [`1 ${small}²`, `${n} ${small}²`, `${n} × ${n} = ${n * n} ${small}²`];
      sum.textContent = `${NAMES[at]}: ${facts[at]}`;
      svg.setAttribute('aria-label', `A ${cube ? 'cube' : 'square'} with edges of ${big}, being filled with small ${cube ? 'cubes' : 'squares'} of 1 ${small}${sup}. ${NAMES[at]}: ${facts[at]}`);
      w.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === at)));
    }
    paint();
    return {
      ready: () => !goal || went.size > 1,
      check: () => (!goal || went.size === NAMES.length ? { ok: true } : { ok: false, msg: `Go one step at a time. You have not tried: ${NAMES.filter((_, i) => !went.has(i)).map((t) => t.toLowerCase()).join(', ')}.` }),
      reveal() { stop(); if (goal) NAMES.forEach((_, i) => went.add(i)); at = last; grow = 1; paint(); },
      lock(on = true) { w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); },
      destroy() { stop(); },
    };
  });

  /* ---------- slices: a prism, one slice at a time ---------- */
  const SECS = {
    ell: { name: 'L shape', poly: [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]] },
    tri: { name: 'Triangle', poly: [[0, 0], [4, 0], [2, 3]] },
    trap: { name: 'Trapezium', poly: [[0, 0], [5, 0], [4, 3], [1, 3]] },
    circle: { name: 'Circle', r: 2 },
  };
  const SIDES = [3, 4, 5, 6, 8, 12, 16, 24, 36];
  // cfg: sec ('ell' | 'tri' | 'trap' | 'circle'), len (1), max (8), vary: any of 'len', 'sec', 'n'; reg: { r } (a regular polygon whose corners
  // are on a circle of radius r; its number of sides is the control); goal: { len } | { volume } | { near } (this close to the circle), out (false).
  S.widget('slices', (host, cfg, ctx) => {
    const still = !!cfg.static, goal = cfg.goal, reg = cfg.reg, vary = still ? [] : cfg.vary || (reg ? ['n'] : ctx.free ? ['sec', 'len'] : ['len']);
    let sec = cfg.sec || 'ell', len = cfg.len || (reg ? 6 : 1), ni = 0; const len0 = len, max = cfg.max || (reg ? len : 8), w = el('div', 'nw');
    const F = reg ? frame([[0, 0, 0], [2 * reg.r, 2 * reg.r, 0], [2 * reg.r, 2 * reg.r, max]], 250, 210, [14, 16]) : frame([[0, 0, 0], [5, 0, 0], [0, 4, 0], [5, 4, max]], 262, 200, [12, 16]), P = F.P;
    w.innerHTML = `${vary.includes('sec') ? `<div class="mn-chips">${Object.entries(SECS).map(([k, s]) => `<button class="mn-b" type="button" data-s="${k}">${s.name}</button>`).join('')}</div>` : ''}<svg class="mn-svg" viewBox="0 0 340 ${F.H}" role="img"></svg><div class="mn-read"></div><div class="mn-sum" aria-live="polite"></div><div class="mn-ctls"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), rd = w.querySelector('.mn-read'), sum = w.querySelector('.mn-sum'), box = w.querySelector('.mn-ctls'), st = {};
    if (vary.includes('len')) { st.len = stepper({ label: 'Slices', value: len, min: 1, max, fmt: (v) => String(v), onChange: (v) => { len = v; paint(); ctx.changed(); } }); box.appendChild(st.len.node); }
    if (vary.includes('n')) { st.n = stepper({ label: 'Sides', value: 0, min: 0, max: SIDES.length - 1, fmt: (i) => String(SIDES[i]), onChange: (v) => { ni = v; paint(); ctx.changed(); } }); box.appendChild(st.n.node); }
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || b.disabled) return; sec = b.dataset.s; paint(); ctx.changed(); });
    const shape = () => (reg ? { name: `${SIDES[ni]} sides`, poly: regular(SIDES[ni], reg.r) } : SECS[sec]);
    const A = () => { const s = shape(); return s.poly ? area(s.poly) : Math.PI * s.r * s.r; };
    function paint() {
      const s = shape(), fine = reg && SIDES[ni] > 8; let g = '';
      if (s.poly) {
        const fs = seen(faces(s.poly, 'z', len));
        g += fs.map((f) => {
          let h = facePath(P, f, fine && !f.end ? 'fine' : '');
          if (!f.end && !reg) { if (len > 1) { const t = (len - 1) / len, lerp = (a, b) => a.map((x, j) => x + (b[j] - x) * t); h += facePath(P, { n: f.n, pts: [lerp(f.pts[0], f.pts[3]), lerp(f.pts[1], f.pts[2]), f.pts[2], f.pts[3]] }, 'hi'); } h += cuts(P, f, len, len); }
          return h;
        }).join('');
        if (sec === 'ell' && !reg) for (let i = 1; i < 4; i++) { g += `<path class="so-u" d="${line(P, [[i, 0, 0], [i, i < 2 ? 4 : 2, 0]])}"/><path class="so-u" d="${line(P, [[0, i, 0], [i < 2 ? 4 : 2, i, 0]])}"/>`; }
      } else g += tube(P, F.k, s.r, len, [0, 0, 0], { cuts: true, last: true });
      if (reg) { const c = P([reg.r, reg.r, 0]); g += `<circle class="ln da" cx="${px(c[0])}" cy="${px(c[1])}" r="${px(reg.r * F.k)}"/>`; }
      svg.innerHTML = g;
      const a = A(), c = Math.PI * (reg ? reg.r * reg.r : 0);
      svg.setAttribute('aria-label', reg ? `A prism whose cross section has ${SIDES[ni]} equal sides, with every corner on a circle of radius ${reg.r} cm` : `A solid made of ${len} ${len === 1 ? 'slice' : 'slices'}, each 1 cm thick. Its cross section is ${/^[AEIOL]/.test(s.name) ? 'an' : 'a'} ${s.name === 'L shape' ? s.name : s.name.toLowerCase()} of ${n1(a)} cm²`);
      rd.innerHTML = reg ? read([['Cross section', `${n1(a)} cm²`], ['Circle', `${n1(c)} cm²`]]) : read([['Cross section', `${n1(a)} cm²`], ['Length', `${len} cm`]]); rd.hidden = cfg.out === false;
      sum.textContent = reg || cfg.out === false ? '' : s.poly ? `Volume: ${n1(a)} × ${len} = ${n1(a * len)} cm³` : `Volume: π × ${s.r}² × ${len} ≈ ${n1(a * len)} cm³`; sum.hidden = !sum.textContent;
      w.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === sec)));
      if (st.len) st.len.set(len); if (st.n) st.n.set(ni);
    }
    paint();
    const gap = () => Math.PI * reg.r * reg.r - A();
    return {
      ready: () => !goal || (reg ? ni > 0 : len !== len0),
      check() {
        if (!goal) return { ok: true };
        if (goal.near) return gap() <= goal.near ? { ok: true } : { ok: false, msg: `The cross section is still ${n1(gap())} cm² smaller than the circle.` };
        if (goal.len) return len === goal.len ? { ok: true } : { ok: false, msg: `It is ${len} cm long now.` };
        const v = A() * len; return Math.abs(v - goal.volume) < 1e-6 ? { ok: true } : { ok: false, msg: `Its volume is ${n1(v)} cm³.` };
      },
      reveal() { if (!goal) return; if (goal.near) ni = SIDES.findIndex((_, i) => { ni = i; return gap() <= goal.near; }); else len = goal.len || Math.round(goal.volume / A()); paint(); },
      lock(on = true) { Object.values(st).forEach((x) => x.lock(on)); w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); },
      destroy() {},
    };
  });

  /* ---------- facepick: which face is the cross section? ---------- */
  // cfg: solids: [{ poly, axis, len, name (after "A" in the label), yes, no }], goal (true: find them all).
  S.widget('facepick', (host, cfg, ctx) => {
    const list = cfg.solids, goal = cfg.goal, w = el('div', 'nw'); let i = 0, found = false, msg = ''; const done = new Set();
    const Fs = list.map((s) => frame(faces(s.poly, s.axis, s.len).reduce((a, f) => a.concat(f.pts), []), 256, 150, [14, 14])), H = Math.max(...Fs.map((f) => f.H));
    w.innerHTML = `<div class="nw-line"></div><svg class="mn-svg" viewBox="0 0 340 ${H}" role="group"></svg><div class="mn-sum" aria-live="polite"></div><div class="mn-chips"><button class="mn-b" type="button">Next solid</button></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.nw-line'), sum = w.querySelector('.mn-sum'), next = w.querySelector('.mn-b'); let off = false;
    const pick = (id) => { if (off || found) return; const s = list[i]; if (id === 'end') { found = true; done.add(i); msg = s.yes; } else msg = s.no; paint(); ctx.changed(); };
    svg.addEventListener('click', (ev) => { const f = ev.target.closest('[data-f]'); if (f) pick(f.dataset.f); });
    svg.addEventListener('keydown', (ev) => { const f = ev.target.closest('[data-f]'); if (f && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick(f.dataset.f); } });
    next.addEventListener('click', () => { if (i < list.length - 1) { i++; found = false; msg = ''; paint(); } });
    function paint() {
      const s = list[i], P0 = Fs[i].P, dy = (H - Fs[i].H) / 2, P = (p) => { const q = P0(p); return [q[0], q[1] + dy]; };
      const where = (f) => { const [x, y, z] = f.n; return Math.abs(x) > 0.9 ? 'the right hand end' : y > 0.9 ? 'the top' : z < -0.9 ? 'the front' : y > 0.3 ? 'a sloping side' : 'a side'; };
      svg.innerHTML = seen(faces(s.poly, s.axis, s.len)).map((f) => facePath(P, f, `${found ? '' : 'tap'}${found && f.end ? 'on' : ''}`, found ? '' : ` data-f="${f.end ? 'end' : 'side'}" tabindex="0" role="button" aria-label="${where(f)}"`) + (found && !f.end ? cuts(P, f, Math.round(s.len * 2), s.len) : '')).join('');
      svg.setAttribute('aria-label', `A ${s.name}. Tap the face that is its cross section`);
      head.textContent = `${i + 1} of ${list.length}`; sum.textContent = msg; next.hidden = !(found && i < list.length - 1);
    }
    paint();
    return {
      ready: () => !goal || done.size > 0,
      check: () => (!goal || done.size === list.length ? { ok: true } : { ok: false, msg: found ? 'That one is right. Go on to the next solid.' : 'Look for a face that stays the same however far along you cut.' }),
      reveal() { list.forEach((_, k) => done.add(k)); i = list.length - 1; found = true; msg = list[i].yes; paint(); },
      lock(on = true) { off = on; next.disabled = on; svg.querySelectorAll('[data-f]').forEach((f) => { if (on) f.setAttribute('tabindex', '-1'); else f.setAttribute('tabindex', '0'); }); },
      destroy() {},
    };
  });

  /* ---------- unfold: a solid opened out flat ---------- */
  // Each net keeps one side face still, in front. The others turn about their edges into its plane, some to the right and some to
  // the left; the two ends are hinged to its top and bottom. A cylinder is the same thing with 49 narrow sides.
  const N = 49;
  const NETS = {
    tri: { name: 'Prism', what: 'triangular prism', poly: [[0, 0], [4, 0], [4, 3]], right: 1, len: 6 },
    box: { name: 'Box', what: 'box', poly: [[0, 0], [4, 0], [4, 3], [0, 3]], right: 2, len: 5 },
    can: { name: 'Cylinder', what: 'cylinder', r: 2, right: (N - 1) / 2, len: 5 },
  };
  const netEdges = (s) => (s.r ? Array.from({ length: N }, (_, i) => ({ l: (2 * Math.PI * s.r) / N, a: (2 * Math.PI * i) / N })) : s.poly.map((p, i) => { const q = s.poly[(i + 1) % s.poly.length], a = Math.atan2(q[1] - p[1], q[0] - p[0]); return { l: Math.hypot(q[0] - p[0], q[1] - p[1]), a: a < -1e-9 ? a + 2 * Math.PI : a }; }));
  /** The faces with the solid folded by t: 1 shut, 0 flat. Sides are in order from the left of the net. */
  function net(s, t) {
    const E = netEdges(s), x0 = s.r ? -E[0].l / 2 : 0, ph = (Math.PI / 2) * t, L = s.len, side = (i, p, q, a) => ({ id: `s${i}`, i, a, p, q, pts: [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], L, q[1]], [p[0], L, p[1]]], n: [Math.sin(a), 0, -Math.cos(a)] });
    const row = [side(0, [x0, 0], [x0 + E[0].l, 0], 0)];
    for (let i = 1; i <= s.right; i++) { const p = row[row.length - 1].q, a = E[i].a * t; row.push(side(i, p, [p[0] + E[i].l * Math.cos(a), p[1] + E[i].l * Math.sin(a)], a)); }
    for (let i = E.length - 1; i > s.right; i--) { const q = row[0].p, a = (E[i].a - 2 * Math.PI) * t; row.unshift(side(i, [q[0] - E[i].l * Math.cos(a), q[1] - E[i].l * Math.sin(a)], q, a)); }
    const lid = s.r ? Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36; return [s.r * Math.sin(a), s.r - s.r * Math.cos(a)]; }) : s.poly;
    const ends = [{ id: 'top', end: true, pts: lid.map(([u, v]) => [u, L + v * Math.cos(ph), v * Math.sin(ph)]), n: [0, Math.sin(ph), -Math.cos(ph)] }, { id: 'bottom', end: true, pts: lid.map(([u, v]) => [u, -v * Math.cos(ph), v * Math.sin(ph)]), n: [0, -Math.sin(ph), -Math.cos(ph)] }];
    return { row, ends };
  }
  // cfg: solid ('tri' | 'box' | 'can'), at (1 shut, 0 flat), vary: ['solid'], goal: { open } | { count }, q (true: the long side of the
  // cylinder's rectangle is marked with a question mark), letters
  // (true: r, h and 2πr in place of its lengths), static.
  S.widget('unfold', (host, cfg, ctx) => {
    const still = !!cfg.static, goal = cfg.goal, pickable = !still && (cfg.vary || (ctx.free ? ['solid'] : [])).includes('solid');
    let key = cfg.solid || 'tri', t = cfg.at == null ? 1 : cfg.at, open = t < 0.5, off = still, stop = () => {}; const got = [], w = el('div', 'nw');
    w.innerHTML = `${pickable ? `<div class="mn-chips">${Object.entries(NETS).map(([k, s]) => `<button class="mn-b" type="button" data-s="${k}">${s.name}</button>`).join('')}</div>` : ''}<svg class="mn-svg so-net" role="group"></svg><div class="mn-sum" aria-live="polite"></div>${still ? '' : '<div class="mn-chips"><button class="mn-b" type="button" data-go></button></div>'}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sum = w.querySelector('.mn-sum'), go = w.querySelector('[data-go]');
    const s = () => NETS[key], areaOf = (id) => { const S1 = s(); if (id === 'top' || id === 'bottom') return S1.r ? Math.PI * S1.r * S1.r : area(S1.poly); return S1.r ? 2 * Math.PI * S1.r * S1.len : netEdges(S1)[+id.slice(1)].l * S1.len; };
    const ids = () => (s().r ? ['s0', 'top', 'bottom'] : netEdges(s()).map((_, i) => `s${i}`).concat('top', 'bottom')), order = () => (s().r ? ids() : net(s(), 0).row.map((f) => f.id).concat('top', 'bottom')); // left to right
    const F = () => { const S1 = s(), a = net(S1, 1), b = net(S1, 0); return frame([a, b].flatMap((m) => m.row.concat(m.ends)).flatMap((f) => f.pts), 262, 236, [10, 26]); };
    let fr = F();
    const pick = (id) => { if (off || t > 0 || got.includes(id)) return; got.push(id); paint(); ctx.changed(); };
    const move = () => { const a = t, b = open ? 0 : 1; stop(); stop = tween(host, 1300, (k) => { t = a + (b - a) * k; paint(); }, () => { t = b; paint(); ctx.changed(); }); };
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'), f = ev.target.closest('[data-f]');
      if (b && b.dataset.s) { stop(); key = b.dataset.s; open = false; t = 1; got.length = 0; fr = F(); paint(); ctx.changed(); } else if (b) { open = !open; move(); } else if (f) pick(f.dataset.f);
    });
    svg.addEventListener('keydown', (ev) => { const f = ev.target.closest('[data-f]'); if (f && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); const id = f.dataset.f; pick(id); const nx = svg.querySelector('[data-f][tabindex="0"]'); if (nx) nx.focus(); } });
    const plain = (p, label, dx = 0, dy = 0, cls = '') => { const q = fr.P(p); return txt(q[0] + dx, q[1] + dy, label, cls); };
    const cm = (v) => `${n1(v)}\u00a0cm`, it = (l, v) => (cfg.letters ? l : cm(v)), ic = cfg.letters ? 'so-i' : '';
    function face(f, flatNow) {
      const front = dot(f.n, EYE) > 0, on = got.includes(f.id), tap = flatNow && !off && !on;
      const label = f.end ? (s().r ? `A circle with a radius of ${s().r} cm` : `An end face of ${n1(areaOf(f.id))} cm²`) : `A rectangle, ${f.w ? 'the curved side rolled out' : cm(f.wide)} by ${cm(s().len)}`;
      return `<path class="so-f${on ? ' on' : ''}${tap ? ' tap' : ''}" style="${front ? shade(f) : '--k:38%'}" d="${line(fr.P, f.pts)}Z"${flatNow && !still ? ` data-f="${f.id}" role="button" tabindex="${tap ? 0 : -1}" aria-label="${esc(label)}${on ? ', counted' : ''}"` : ''}/>`;
    }
    /** The curved side as narrow strips: no lines between them, only round the rim and where the surface turns out of sight. */
    function strip(f, i, row) {
      const toEye = (g) => dot(g.n, EYE) > 0, front = toEye(f), P = fr.P; let g = `<path class="so-f q${got.includes('s0') ? ' on' : ''}" style="${front ? shade(f) : '--k:38%'}" d="${line(P, f.pts)}Z"/>`;
      g += seg(P(f.pts[0]), P(f.pts[1]), 'so-e') + seg(P(f.pts[3]), P(f.pts[2]), 'so-e');
      [[i - 1, 0, 3], [i + 1, 1, 2]].forEach(([j, a, b]) => { if (!row[j] ? t < 0.98 : toEye(row[j]) !== front) g += seg(P(f.pts[a]), P(f.pts[b]), 'so-e'); }); return g;
    }
    function paint() {
      const S1 = s(), m = net(S1, t), flatNow = t === 0, P = fr.P; let g = '';
      m.row.forEach((f) => { f.wide = netEdges(S1)[f.i].l; });
      const x0 = m.row[0].p[0], x1 = m.row[m.row.length - 1].q[0], all = flatNow && S1.r ? [{ id: 's0', w: true, pts: [[x0, 0, 0], [x1, 0, 0], [x1, S1.len, 0], [x0, S1.len, 0]], n: [0, 0, -1] }, ...m.ends] : m.row.concat(m.ends);
      g += all.map((f) => ({ f, d: dot(mid(f), EYE) })).sort((a, b) => a.d - b.d).map(({ f }) => (S1.r && !f.end && !f.w ? strip(f, m.row.indexOf(f), m.row) : face(f, flatNow))).join('');
      if (flatNow) { // the lengths needed for each area
        g += dim(P([x0, 0, 0]), P([x0, S1.len, 0]), it('h', S1.len), 15, ic);
        if (S1.r) g += dim(P([x0, 0, 0]), P([x1, 0, 0]), cfg.q ? '?' : it('2πr', x1 - x0), 16, ic) + ['top', 'bottom'].map((_, i) => { const y = i ? -S1.r : S1.len + S1.r; return seg(P([0, y, 0]), P([S1.r, y, 0]), 'ln da') + plain([S1.r / 2, y, 0], it('r', S1.r), 0, -11, ic); }).join('');
        else {
          m.row.forEach((f) => { g += f.i === 0 ? plain([S1.poly[1][0] / 2, 0, 0], cm(f.wide), 0, -13) : dim(P(f.pts[0]), P(f.pts[1]), cm(f.wide), -14); });
          const e = netEdges(S1)[1].l, x = S1.poly[1][0]; g += plain([x, S1.len + e / 2, 0], cm(e), 22); [1, -1].forEach((d) => { g += S.mens.right(P([x, d > 0 ? S1.len : 0, 0]), [-1, 0], [0, -d]); });
        }
        got.forEach((id) => { const f = all.find((x) => x.id === id), c = mid(f), tri = f.end && !S1.r && S1.poly.length === 3; g += plain(tri ? [c[0] + 0.12, c[1], 0] : f.end && S1.r ? [c[0], c[1], 0] : c, `${n1(areaOf(id))}\u00a0cm²`, 0, f.end && S1.r ? 13 : 0); });
      } else if (t === 1) {
        g += dim(P([S1.r ? -S1.r : 0, 0, S1.r || 0]), P([S1.r ? -S1.r : 0, S1.len, S1.r || 0]), cm(S1.len), S1.r ? 21 : 15);
        if (S1.r) g += seg(P([0, S1.len, S1.r]), P([S1.r, S1.len, S1.r]), 'ln da') + plain([S1.r, S1.len, S1.r], cm(S1.r), 24, -8);
        else g += dim(P([0, 0, 0]), P([S1.poly[1][0], 0, 0]), cm(S1.poly[1][0]), -14) + plain([S1.poly[1][0], 0, S1.poly[2][1] / 2], cm(S1.poly[2][1]), 19, 7) + (key === 'tri' ? plain([2, S1.len, 1.5], cm(5), -13, -9) : '');
      }
      svg.setAttribute('viewBox', `0 0 340 ${fr.H}`); svg.innerHTML = g;
      const tot = got.reduce((a, id) => a + areaOf(id), 0), n = ids().length;
      sum.textContent = got.length ? `${got.map((id) => n1(areaOf(id))).join(' + ')}${got.length > 1 ? ` ${S1.r ? '≈' : '='} ${n1(tot)}` : ''}\u00a0cm²` : flatNow && !still && goal && goal.count ? 'Tap each face to count its area.' : '';
      sum.hidden = still && !sum.textContent;
      svg.setAttribute('aria-label', flatNow ? `The net of a ${S1.what}: ${S1.r ? 'a rectangle with a circle above it and a circle below it' : `${n - 2} rectangles in a row, with an end face above and below`}. ${got.length} of ${n} faces counted` : t === 1 ? `A ${S1.what}, closed` : `A ${S1.what}, part open`);
      if (go) go.textContent = S1.r ? (open ? 'Roll it up' : 'Unroll it') : open ? 'Fold it up' : 'Unfold it';
      w.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === key)));
    }
    paint();
    return {
      ready: () => !goal || (goal.count ? got.length > 0 : open),
      check() {
        if (!goal) return { ok: true };
        if (goal.count) { const n = ids().length; return got.length === n ? { ok: true } : { ok: false, msg: `You have counted ${got.length} of the ${n} faces. Tap the ones that are left.` }; }
        return open ? { ok: true } : { ok: false, msg: `It is still closed. Use the button to open it out.` };
      },
      reveal() { if (still) return; stop(); open = true; t = 0; if (goal && goal.count) { got.length = 0; got.push(...order()); } paint(); },
      lock(on = true) { off = on || still; w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); paint(); },
      destroy() { stop(); },
    };
  });

  /* ---------- joinup: two cubes, apart or glued together ---------- */
  /** A cube of edge e with every square centimetre marked. */
  function gridded(P, e, at) {
    const f = seen(faces([[0, 0], [e, 0], [e, e], [0, e]], 'z', e, at)); let g = f.map((x) => facePath(P, x)).join(''); const u = (pts) => `<path class="so-u" d="${line(P, pts.map((p) => p.map((x, i) => x + at[i])))}"/>`;
    for (let i = 1; i < e; i++) g += u([[i, 0, 0], [i, e, 0], [i, e, e]]) + u([[0, i, 0], [e, i, 0], [e, i, e]]) + u([[0, e, i], [e, e, i], [e, 0, i]]);
    return g;
  }
  // cfg: B (4) and b (2), the edges in cm; at ('apart' | 'side' | 'top'); goal (true: glue it in both places), static.
  S.widget('joinup', (host, cfg, ctx) => {
    const B = cfg.B || 4, b = cfg.b || 2, c = (B - b) / 2, GAP = 1.5, still = !!cfg.static, goal = cfg.goal, PL = [['apart', 'Apart'], ['top', 'On top'], ['side', 'At the side']], w = el('div', 'nw');
    let at = cfg.at || 'apart', where = at === 'top' ? 'top' : 'side', gap = at === 'apart' ? GAP : 0, stop = () => {}; const went = new Set([at]);
    const pos = (pl, g) => (pl === 'top' ? [c, B + g, c] : [B + g, 0, c]), box = (e, o) => faces([[0, 0], [e, 0], [e, e], [0, e]], 'z', e, o).flatMap((f) => f.pts);
    const { P, H } = frame(box(B, [0, 0, 0]).concat(box(b, pos('side', still ? gap : GAP)), still && at !== 'top' ? [] : box(b, pos('top', 0))), 260, 210, [12, 14]);
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 340 ${H}" role="img"></svg><div class="mn-read"></div><div class="mn-sum" aria-live="polite"></div>${still ? '' : `<div class="mn-chips">${PL.map(([k, t]) => `<button class="mn-b" type="button" data-p="${k}">${t}</button>`).join('')}</div>`}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), rd = w.querySelector('.mn-read'), sum = w.querySelector('.mn-sum');
    w.addEventListener('click', (ev) => { const x = ev.target.closest('[data-p]'); if (!x || x.disabled || x.dataset.p === at) return; at = x.dataset.p; went.add(at); stop(); if (at !== 'apart') where = at; const a = at === 'apart' ? (where = 'side', 0) : GAP, z = GAP - a; gap = a; stop = tween(host, 700, (k) => { gap = a + (z - a) * k; paint(); }, () => { gap = z; paint(); ctx.changed(); }); ctx.changed(); });
    function paint() {
      const p = pos(where, gap), one = 6 * B * B, two = 6 * b * b, glued = gap === 0, sa = one + two - (glued ? 2 * b * b : 0); let g = gridded(P, B, [0, 0, 0]);
      if (!glued) { const q = where === 'top' ? [[c, B, c], [c + b, B, c], [c + b, B, c + b], [c, B, c + b]] : [[B, 0, c], [B, b, c], [B, b, c + b], [B, 0, c + b]]; g += facePath(P, { n: where === 'top' ? [0, 1, 0] : [1, 0, 0], pts: q }, 'hi'); }
      svg.innerHTML = g + gridded(P, b, p);
      svg.setAttribute('aria-label', `A cube with edges of ${B} cm and a cube with edges of ${b} cm, ${glued ? `glued together with the small one ${where === 'top' ? 'on top' : 'at the side'}` : 'apart'}`);
      rd.innerHTML = read([['Volume', `${B ** 3 + b ** 3}\u00a0cm³`], ['Surface area', `${sa}\u00a0cm²`]]); rd.hidden = cfg.out === false;
      sum.textContent = cfg.out === false ? '' : glued ? `${one} + ${two} − 2 × ${b * b} = ${sa}\u00a0cm²` : `${one} + ${two} = ${sa}\u00a0cm²`; sum.hidden = !sum.textContent;
      w.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.p === at)));
    }
    paint();
    return {
      ready: () => !goal || went.size > 1,
      check: () => (!goal || (went.has('top') && went.has('side')) ? { ok: true } : { ok: false, msg: `Now glue it ${went.has('top') ? 'at the side' : 'on top'} as well, and compare.` }),
      reveal() { if (still) return; stop(); went.add('top').add('side'); at = where = 'top'; gap = 0; paint(); },
      lock(on = true) { w.querySelectorAll('.mn-b').forEach((x) => { x.disabled = on; }); },
      destroy() { stop(); },
    };
  });

  /* ---------- chip: a cube with a piece cut out ---------- */
  const CHIP = { corner: ['At a corner', 3], edge: ['On an edge', 2], face: ['In a face', 1] };
  // cfg: E (10) and s (4), the edges in cm; at ('none' | 'corner' | 'edge' | 'face' | 'through', a square hole from front to back);
  // goal (true: cut it in all three places), out (false: no numbers), dims (true: mark both lengths), static.
  S.widget('chip', (host, cfg, ctx) => {
    const E = cfg.E || 10, s = cfg.s || 4, still = !!cfg.static, goal = cfg.goal, m = (E - s) / 2, w = el('div', 'nw'); let at = cfg.at || 'none'; const went = new Set([at]);
    const { P, H } = frame([[0, 0, 0], [E, E, 0], [E, E, E]], 230, still ? 170 : 200, cfg.dims ? [12, 34] : [12, 12]);
    w.innerHTML = `<svg class="mn-svg" viewBox="0 0 340 ${H}" role="img"></svg><div class="mn-read"></div><div class="mn-sum" aria-live="polite"></div>${still ? '' : `<div class="mn-chips">${Object.entries(CHIP).map(([k, [t]]) => `<button class="mn-b" type="button" data-c="${k}">${t}</button>`).join('')}</div>`}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), rd = w.querySelector('.mn-read'), sum = w.querySelector('.mn-sum');
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || b.disabled) return; at = b.dataset.c; went.add(at); paint(); ctx.changed(); });
    function paint() {
      const x0 = at === 'corner' ? E - s : m, x1 = x0 + s, y0 = at === 'face' || at === 'through' ? m : E - s, y1 = y0 + s, d = at === 'through' ? E : s;
      const F2 = (n, pts) => ({ n, pts }), loop = (pts) => `${line(P, pts)}Z`, sheet = (n, a, b) => `<path class="so-f" fill-rule="evenodd" style="${shade({ n })}" d="${loop(a)}${b ? loop(b) : ''}"/>`;
      let g = '', fr = [[0, 0], [E, 0], [E, E], [0, E]], tp = fr, rt = fr, hole = null;
      if (at !== 'none') { // the new faces first: the solid in front of them hides what it should
        if (at !== 'through') g += facePath(P, F2([0, 0, -1], [[x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d]]), 'hi');
        g += facePath(P, F2([0, 1, 0], [[x0, y0, 0], [x1, y0, 0], [x1, y0, d], [x0, y0, d]]), 'hi') + facePath(P, F2([1, 0, 0], [[x0, y0, 0], [x0, y0, d], [x0, y1, d], [x0, y1, 0]]), 'hi');
        if (at === 'corner') { fr = [[0, 0], [E, 0], [E, y0], [x0, y0], [x0, E], [0, E]]; tp = [[0, 0], [x0, 0], [x0, s], [E, s], [E, E], [0, E]]; rt = [[0, 0], [E, 0], [E, E], [s, E], [s, y0], [0, y0]]; }
        else if (at === 'edge') { fr = [[0, 0], [E, 0], [E, E], [x1, E], [x1, y0], [x0, y0], [x0, E], [0, E]]; tp = [[0, 0], [x0, 0], [x0, s], [x1, s], [x1, 0], [E, 0], [E, E], [0, E]]; }
        else hole = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];
      }
      g += sheet([0, 1, 0], tp.map(([u, v]) => [u, E, v])) + sheet([1, 0, 0], rt.map(([u, v]) => [E, v, u])) + sheet([0, 0, -1], fr.map(([u, v]) => [u, v, 0]), hole);
      if (cfg.dims) g += dim(P([0, 0, 0]), P([E, 0, 0]), `${n1(E)}\u00a0cm`, -15) + dim(P([x0, y0, 0]), P([x1, y0, 0]), `${n1(s)}\u00a0cm`, at === 'corner' || at === 'edge' ? -14 : -13);
      svg.innerHTML = g;
      const lost = CHIP[at] ? CHIP[at][1] : 0, one = 6 * E * E, sa = at === 'through' ? one - 2 * s * s + 4 * s * E : one + (lost ? 6 - 2 * lost : 0) * s * s, vol = E ** 3 - (at === 'none' ? 0 : at === 'through' ? s * s * E : s ** 3), sq = s * s;
      svg.setAttribute('aria-label', `A cube with edges of ${E} cm${at === 'none' ? '' : at === 'through' ? `, with a square hole ${s} cm wide cut right through it from front to back` : `, with a cube of edge ${s} cm cut out ${at === 'corner' ? 'of one corner' : at === 'edge' ? 'of the middle of one edge' : 'of the middle of one face'}`}`);
      rd.innerHTML = read([['Volume', `${n1(vol)}\u00a0cm³`], ['Surface area', `${n1(sa)}\u00a0cm²`]]); rd.hidden = cfg.out === false;
      sum.textContent = cfg.out === false || still ? '' : lost ? `${one} − ${lost === 1 ? '' : `${lost} × `}${sq} + ${6 - lost} × ${sq} = ${sa}\u00a0cm²` : `6 × ${E * E} = ${one}\u00a0cm²`; sum.hidden = !sum.textContent;
      w.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === at)));
    }
    paint();
    const todo = () => Object.keys(CHIP).filter((k) => !went.has(k));
    return {
      ready: () => !goal || at !== 'none',
      check: () => (!goal || !todo().length ? { ok: true } : { ok: false, msg: `Try every place before you decide. Still to cut: ${todo().map((k) => CHIP[k][0].toLowerCase()).join(', ')}.` }),
      reveal() { if (still) return; Object.keys(CHIP).forEach((k) => went.add(k)); at = 'face'; paint(); },
      lock(on = true) { w.querySelectorAll('.mn-b').forEach((b) => { b.disabled = on; }); },
      destroy() {},
    };
  });

  /* ---------- still figures ---------- */
  /**
   * sofig cfg: parts: [{ poly | round: r, axis ('z'), len, at, hi (true: its cross section is coloured), on (side faces to colour,
   * s0, s1 and so on, anticlockwise from the first corner), cuts, bore (the radius of a hole along a round part), wet (side faces
   * that are water) }], furthest first;
   * a round part with axis 'y' stands up;
   * dims: [{ a, b (corners in three dimensions), text, off | plain, dx, dy, cls }], sq: not drawn; w (240), h (150), pad, aria.
   */
  S.widget('sofig', (host, cfg) => {
    const all = []; cfg.parts.forEach((q) => { const at = q.at || [0, 0, 0]; if (q.round && q.axis === 'y') all.push(...faces(regular(48, q.round), 'y', q.len, at).flatMap((f) => f.pts)); else if (q.round) all.push(at, [at[0] + 2 * q.round, at[1] + 2 * q.round, at[2]], [at[0] + 2 * q.round, at[1] + 2 * q.round, at[2] + q.len]); else faces(q.poly, q.axis || 'z', q.len, at).forEach((f) => all.push(...f.pts)); });
    const { P, k, H } = frame(all, cfg.w || 240, cfg.h || 150, cfg.pad || [30, 34]); let g = '';
    cfg.parts.forEach((q) => { const at = q.at || [0, 0, 0]; const m = q.bore && P([at[0] + q.round, at[1] + q.round, at[2]]);
      g += q.round && q.axis === 'y' ? pole(P, q.round, q.len, at) : q.round ? tube(P, k, q.round, q.len, at, { cuts: q.cuts, front: q.hi ? 'on' : '' }) + (m ? `<circle class="so-f" style="--k:58%" cx="${px(m[0])}" cy="${px(m[1])}" r="${px(q.bore * k)}"/>` : '') : seen(faces(q.poly, q.axis || 'z', q.len, at)).map((f) => facePath(P, f, (q.hi && f.end) || (q.on && q.on.includes(f.id)) ? 'on' : q.wet && q.wet.includes(f.id) ? 'wet' : '') + (q.cuts && !f.end ? cuts(P, f, q.cuts, q.len) : '')).join(''); });
    (cfg.dash || []).forEach(([a, b]) => { g += seg(P(a), P(b), 'ln da'); });
    (cfg.dims || []).forEach((m) => { const a = P(m.a), b = P(m.b); g += m.plain ? txt((a[0] + b[0]) / 2 + (m.dx || 0), (a[1] + b[1]) / 2 + (m.dy || 0), m.text, m.cls) : dim(a, b, m.text, m.off == null ? -15 : m.off, m.cls); });
    host.appendChild(el('div', 'nw', svgOf(H, g, cfg.aria || 'A solid with its lengths marked')));
    return { ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  // A label that is only a letter is set as one, in italics.
  // canfig cfg: r, h (to scale), rText | dText (across the top), hText, level (0 to h: water), levelText, w (150), hh (170), aria.
  S.widget('canfig', (host, cfg) => {
    const { r, h } = cfg, q = 0.27, it = (s) => (/^[a-z]$/.test(s) ? 'so-i' : ''), k = Math.min((cfg.w || 150) / (2 * r), (cfg.hh || 170) / (h + 2 * r * q)), R = r * k, e = R * q, H = Math.round(h * k + 2 * e + 34), cx = 170, y1 = H - 12 - e, y0 = y1 - h * k;
    const ring = (y, cls) => `<ellipse class="${cls}" cx="${cx}" cy="${px(y)}" rx="${px(R)}" ry="${px(e)}"/>`, side = (ya, yb, cls, st) => `<path class="${cls}"${st ? ` style="${st}"` : ''} d="M${px(cx - R)} ${px(ya)}L${px(cx - R)} ${px(yb)}A${px(R)} ${px(e)} 0 0 0 ${px(cx + R)} ${px(yb)}L${px(cx + R)} ${px(ya)}A${px(R)} ${px(e)} 0 0 ${cfg.level ? 1 : 0} ${px(cx - R)} ${px(ya)}Z"/>`;
    let g = side(y0, y1, 'so-f', '--k:24%');
    if (cfg.level) { const yl = y1 - cfg.level * k; g += side(yl, y1, 'so-w') + ring(yl, 'so-w'); }
    g += cfg.level ? `<ellipse class="so-o" cx="${cx}" cy="${px(y0)}" rx="${px(R)}" ry="${px(e)}"/><path class="so-o" d="M${px(cx - R)} ${px(y0)}L${px(cx - R)} ${px(y1)}A${px(R)} ${px(e)} 0 0 0 ${px(cx + R)} ${px(y1)}L${px(cx + R)} ${px(y0)}"/>` : `<ellipse class="so-f" style="--k:12%" cx="${cx}" cy="${px(y0)}" rx="${px(R)}" ry="${px(e)}"/>`;
    if (cfg.rText) g += seg([cx, y0], [cx + R, y0], 'ln da') + txt(cx + R / 2, y0 - (R < 45 ? e + 13 : 0), cfg.rText, it(cfg.rText));
    if (cfg.dText) g += dim([cx - R, y0 - e - 2], [cx + R, y0 - e - 2], cfg.dText, 12, it(cfg.dText));
    if (cfg.hText) g += dim([cx + R, y0], [cx + R, y1], cfg.hText, 18, it(cfg.hText));
    if (cfg.levelText) g += dim([cx - R, y1 - cfg.level * k], [cx - R, y1], cfg.levelText, -18);
    host.appendChild(el('div', 'nw', svgOf(H, g, cfg.aria || 'A cylinder with its lengths marked')));
    return { ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  // unitpair cfg: rows: [{ a: 'm²', b: 'cm²', k: '10 000' }]: a, the larger unit, into b and back.
  S.widget('unitpair', (host, cfg) => {
    const ar = (s, back) => `<span>${back ? '' : s}<svg viewBox="0 0 120 9" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${back ? 'M118 4.5H2M8 1L2 4.5L8 8' : 'M2 4.5H118M112 1L118 4.5L112 8'}"/></svg>${back ? s : ''}</span>`;
    host.appendChild(el('div', 'nw', cfg.rows.map((r) => `<div class="so-pair" role="img" aria-label="${esc(`From ${r.a} to ${r.b}, multiply by ${r.k}. From ${r.b} to ${r.a}, divide by ${r.k}`)}"><b>${r.a}</b><div class="so-ar">${ar(`× ${r.k}`)}${ar(`÷ ${r.k}`, true)}</div><b>${r.b}</b></div>`).join('')));
    return { ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

})();
