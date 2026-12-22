/* =========================================================
   Secondary Studio: interactives for mensuration in three dimensions
   (Sec 1, G5). Load after mensure.js, whose drawing pieces it uses.
   fillup     a square or a cube filled with small units: one, a row,
              a layer, the whole of it. Why 100 becomes 10 000
   slices     a prism built one slice at a time, on a cross section of
              his choice, or one whose cross section gains sides until
              it is nearly a circle
   facepick   solids turned different ways: tap the cross section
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
.so-f.none{stroke:none}
.so-f.hi{fill:color-mix(in srgb,var(--shu) calc(var(--k,20%) + 8%),var(--paper))}
.so-f.on{fill:color-mix(in srgb,var(--subj) 62%,var(--paper))}
.so-f.tap{cursor:pointer}
.so-f.tap:hover{filter:brightness(.96)}
.so-f.tap:focus{outline:none}
.so-f.tap:focus-visible{stroke:var(--shu);stroke-width:4}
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

  /* ---------- still figures ---------- */
  /**
   * sofig cfg: parts: [{ poly | round: r, axis ('z'), len, at, hi (true: its cross section is coloured), cuts }], furthest first;
   * dims: [{ a, b (corners in three dimensions), text, off | plain, dx, dy, cls }], sq: not drawn; w (240), h (150), pad, aria.
   */
  S.widget('sofig', (host, cfg) => {
    const all = []; cfg.parts.forEach((q) => { const at = q.at || [0, 0, 0]; if (q.round) all.push(at, [at[0] + 2 * q.round, at[1] + 2 * q.round, at[2]], [at[0] + 2 * q.round, at[1] + 2 * q.round, at[2] + q.len]); else faces(q.poly, q.axis || 'z', q.len, at).forEach((f) => all.push(...f.pts)); });
    const { P, k, H } = frame(all, cfg.w || 240, cfg.h || 150, cfg.pad || [30, 34]); let g = '';
    cfg.parts.forEach((q) => { const at = q.at || [0, 0, 0]; g += q.round ? tube(P, k, q.round, q.len, at, { cuts: q.cuts, front: q.hi ? 'on' : '' }) : seen(faces(q.poly, q.axis || 'z', q.len, at)).map((f) => facePath(P, f, q.hi && f.end ? 'on' : '') + (q.cuts && !f.end ? cuts(P, f, q.cuts, q.len) : '')).join(''); });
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
