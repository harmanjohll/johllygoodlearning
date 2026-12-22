/* =========================================================
   Secondary Studio: widgets for Functions and graphs (Sec 1, N6)
   plane    a coordinate grid: points to read, points to plot, a point to move
   linefn   the line y = ax + b, with a and b on steppers, and a table of values
   gradtri  a line with a right angled triangle under it: the gradient as vertical change ÷ horizontal change
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const MINUS = '−';
  const fix = (v) => Math.round(v * 1e6) / 1e6;
  const num = (v) => { const r = Math.round(v * 100) / 100; return (r < 0 ? MINUS : '') + String(Math.abs(r)); };
  const pair = (x, y) => `(${num(x)}, ${num(y)})`;
  const it = (s) => S.alg.it(s);
  const cap = (s) => s.replace(/^([a-z])/, (c) => c.toUpperCase());

  /** y = ax + b, written the way algebra writes it (plain text, true minus signs). */
  function eqText(a, b, yv = 'y', xv = 'x') {
    let s;
    if (a === 0) s = num(b);
    else {
      s = a === 1 ? xv : a === -1 ? MINUS + xv : num(a) + xv;
      if (b > 0) s += ' + ' + num(b); else if (b < 0) s += ` ${MINUS} ` + num(-b);
    }
    return `${yv} = ${s}`;
  }
  const fromTwo = ([[x1, y1], [x2, y2]]) => { const a = (y2 - y1) / (x2 - x1); return { a: fix(a), b: fix(y1 - a * x1) }; };

  /* ---------- the frame: ranges, scales and the grid ---------- */
  function frame(cfg) {
    const x = cfg.x || [-5, 5], y = cfg.y || [-5, 5];
    const W = 340, L = 28, R = 20, T = 18, B = 26;
    const xs = x[1] - x[0], ys = y[1] - y[0], maxH = cfg.h || 300;
    let ux = (W - L - R) / xs, uy = ux;
    if (cfg.sq === false) uy = maxH / ys;
    else if (uy * ys > maxH) { ux = maxH / ys; uy = ux; }
    const w = ux * xs, h = uy * ys, left = L + (W - L - R - w) / 2, top = T;
    const gx = cfg.gx || 1, gy = cfg.gy || 1;
    const lx = cfg.lx || (xs / gx > 12 ? 2 * gx : gx), ly = cfg.ly || (ys / gy > 12 ? 2 * gy : gy);
    const F = { x, y, W, H: T + h + B, ux, uy, gx, gy, lx, ly, left, top, w, h };
    F.X = (v) => left + (v - x[0]) * ux;
    F.Y = (v) => top + (y[1] - v) * uy;
    F.ix = (px) => x[0] + (px - left) / ux;
    F.iy = (py) => y[1] - (py - top) / uy;
    F.ax = y[0] <= 0 && y[1] >= 0 ? 0 : y[0]; // the x axis sits at this y
    F.ay = x[0] <= 0 && x[1] >= 0 ? 0 : x[0]; // the y axis sits at this x
    return F;
  }
  const near = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-6;

  function gridSVG(F, cfg) {
    let g = '';
    for (let v = Math.ceil(F.x[0] / F.gx - 1e-9) * F.gx; v <= F.x[1] + 1e-9; v += F.gx) g += `<line class="gp-g" x1="${F.X(v)}" y1="${F.Y(F.y[0])}" x2="${F.X(v)}" y2="${F.Y(F.y[1])}"/>`;
    for (let v = Math.ceil(F.y[0] / F.gy - 1e-9) * F.gy; v <= F.y[1] + 1e-9; v += F.gy) g += `<line class="gp-g" x1="${F.X(F.x[0])}" y1="${F.Y(v)}" x2="${F.X(F.x[1])}" y2="${F.Y(v)}"/>`;
    const xr = F.X(F.x[1]) + 9, yt = F.Y(F.y[1]) - 9, ay = F.X(F.ay), ax = F.Y(F.ax);
    g += `<line class="gp-ax" x1="${F.X(F.x[0])}" y1="${ax}" x2="${xr}" y2="${ax}"/><path class="gp-arr" d="M${xr + 5} ${ax}l-8 -4v8z"/>`;
    g += `<line class="gp-ax" x1="${ay}" y1="${F.Y(F.y[0])}" x2="${ay}" y2="${yt}"/><path class="gp-arr" d="M${ay} ${yt - 5}l-4 8h8z"/>`;
    g += `<text class="gp-axl" x="${Math.min(xr + 2, F.W - 6)}" y="${ax + 18}">${cfg.xl || 'x'}</text><text class="gp-axl" x="${ay + 9}" y="${yt + 4}">${cfg.yl || 'y'}</text>`;
    const origin = F.ax === 0 && F.ay === 0;
    for (let v = Math.ceil(F.x[0] / F.lx - 1e-9) * F.lx; v <= F.x[1] + 1e-9; v += F.lx) {
      if (Math.abs(v) < 1e-9 && origin) continue;
      g += `<text class="gp-n" x="${F.X(v)}" y="${ax + 16}" text-anchor="middle">${num(fix(v))}</text>`;
    }
    for (let v = Math.ceil(F.y[0] / F.ly - 1e-9) * F.ly; v <= F.y[1] + 1e-9; v += F.ly) {
      if (Math.abs(v) < 1e-9 && (origin || Math.abs(F.ax) < 1e-9)) continue;
      if (Math.abs(v - F.ax) < 1e-9 && F.ay !== 0) continue;
      g += `<text class="gp-n" x="${ay - 6}" y="${F.Y(v) + 4}" text-anchor="end">${num(fix(v))}</text>`;
    }
    if (origin || (F.ax === 0 && F.ay !== 0)) g += `<text class="gp-n" x="${ay - 6}" y="${ax + 16}" text-anchor="end">0</text>`;
    return g;
  }

  /** The part of y = ax + b inside the frame, as two end points, or null. */
  function clip(F, a, b) {
    const P = [];
    const inY = (y) => y >= F.y[0] - 1e-9 && y <= F.y[1] + 1e-9, inX = (x) => x >= F.x[0] - 1e-9 && x <= F.x[1] + 1e-9;
    [F.x[0], F.x[1]].forEach((x) => { const y = a * x + b; if (inY(y)) P.push([x, y]); });
    if (a !== 0) [F.y[0], F.y[1]].forEach((y) => { const x = (y - b) / a; if (inX(x)) P.push([x, y]); });
    if (P.length < 2) return null;
    P.sort((p, q) => p[0] - q[0]);
    return [P[0], P[P.length - 1]];
  }
  function lineSVG(F, a, b, cls) {
    const c = clip(F, a, b); if (!c) return '';
    return `<line class="${cls}" x1="${F.X(c[0][0])}" y1="${F.Y(c[0][1])}" x2="${F.X(c[1][0])}" y2="${F.Y(c[1][1])}"/>`;
  }
  function dot(F, x, y, cls, name, guide) {
    let s = '';
    if (guide) {
      if (Math.abs(y - F.ax) > 1e-9) s += `<line class="gp-guide" x1="${F.X(x)}" y1="${F.Y(y)}" x2="${F.X(x)}" y2="${F.Y(F.ax)}"/>`;
      if (Math.abs(x - F.ay) > 1e-9) s += `<line class="gp-guide" x1="${F.X(x)}" y1="${F.Y(y)}" x2="${F.X(F.ay)}" y2="${F.Y(y)}"/>`;
    }
    s += `<circle class="${cls}" cx="${F.X(x)}" cy="${F.Y(y)}" r="5.5"/>`;
    if (name) {
      const right = F.X(x) < F.W - 40;
      let ty = F.Y(y) - 9;
      if (ty - 10 < F.Y(F.ax) + 17 && ty > F.Y(F.ax) - 2) ty = F.Y(y) + 21; // the label would sit on the x axis or its numbers: put it below the point
      const tx = F.X(x) + (right ? 9 : -9);
      const onY = right ? tx < F.X(F.ay) + 4 && tx > F.X(F.ay) - 14 : tx > F.X(F.ay) - 4 && tx < F.X(F.ay) + 14;
      s += `<text class="gp-pl" x="${onY ? F.X(x) - 9 : tx}" y="${ty}" text-anchor="${onY || !right ? 'end' : 'start'}">${name}</text>`;
    }
    return s;
  }
  function tableHTML(t) {
    const xs = t.x, ys = t.y;
    const td = (v) => `<td>${v == null || v === '' ? '' : typeof v === 'number' ? num(v) : v}</td>`;
    return `<table class="gp-tab"><tr><th>${t.xl || it('x')}</th>${xs.map(td).join('')}</tr><tr><th>${t.yl || it('y')}</th>${ys.map(td).join('')}</tr></table>`;
  }
  /** Where a point is, in words. */
  function where(x, y) {
    if (x === 0 && y === 0) return 'the origin';
    const across = x > 0 ? `${num(x)} to the right` : x < 0 ? `${num(-x)} to the left` : 'none across';
    const up = y > 0 ? `${num(y)} up` : y < 0 ? `${num(-y)} down` : 'none up';
    return `${across}, then ${up}`;
  }

  S.css('graphs', `
.gp-svg{width:100%;max-width:520px;display:block;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.gp-svg[tabindex]{cursor:pointer}
.gp-svg:focus{outline:none}
.gp-svg:focus-visible{outline:2px solid var(--subj);outline-offset:3px;border-radius:6px}
.gp-g{stroke:var(--line);stroke-width:.8}
.gp-ax{stroke:var(--ink2);stroke-width:1.4}
.gp-arr{fill:var(--ink2)}
.gp-n{font:400 12px var(--mono);fill:var(--ink3)}
.gp-axl{font:italic 500 16px var(--math);fill:var(--ink2)}
.gp-pt{fill:var(--subj)}
.gp-me{fill:var(--ink);stroke:var(--paper);stroke-width:1.5}
.gp-pt2{fill:var(--shu)}
.gp-me.bad{fill:var(--shu)}
.gp-pl{font:600 13px var(--text);fill:var(--ink)}
.gp-guide{stroke:var(--ink3);stroke-width:1.1;stroke-dasharray:3 3}
.gp-ln{stroke:var(--subj);stroke-width:2.6;fill:none;stroke-linecap:round}
.gp-ln2{stroke:var(--shu);stroke-width:2.6;fill:none;stroke-linecap:round}
.gp-ghost{stroke:var(--ink3);stroke-width:2.2;stroke-dasharray:8 6;fill:none}
.gp-join{stroke:var(--subj);stroke-width:2;fill:none;stroke-linecap:round}
.gp-cur{fill:none;stroke:var(--subj);stroke-width:1.6;stroke-dasharray:3 2}
.gp-key{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;font-size:17px}
.gp-key>span{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.gp-key .sw{display:inline-block;width:22px;height:3px;border-radius:2px;background:var(--subj)}
.gp-key .sw.two{background:var(--shu)}
.gp-ctl{display:grid;gap:10px;justify-items:center}
.gp-tab{border-collapse:collapse;font:500 16px var(--math);margin:0 auto}
.gp-tab th,.gp-tab td{border:1px solid var(--line2);padding:6px 9px;text-align:center;min-width:32px}
.gp-tab th{font:500 14px var(--text);background:var(--bg2);white-space:nowrap}
.gp-tab i{font-style:italic}
.gp-val{font:500 19px var(--math);min-width:96px;text-align:center}
.gp-val i{font-style:italic}
.gp .nw-note i{font-style:italic}
/* A graph that is only looked at has nothing to report, so it leaves no empty lines under itself. */
.gp .gp-svg[role="img"]+.nw-note:empty,.gp .nw-line:empty:has(+.gp-ctl:empty){display:none}
.gp-run{stroke:var(--ink);stroke-width:2}
.gp-rise{stroke:var(--shu);stroke-width:2.4}
.gp-tl{font:600 13px var(--text);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.gp-tl.r{fill:var(--shu)}
.gp-txt{font:500 16px var(--text);min-width:130px}
.gp-txt i{font-style:italic}
`);

  /** One stepper row for a letter, with its own step size. */
  function stepRow(k, lo, hi, step, val, onSet) {
    const box = el('div', 'nw-ctl gp-row');
    box.innerHTML = `<button class="nw-step" type="button" data-d="-1" aria-label="Decrease ${k}">${MINUS}</button><span class="gp-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Increase ${k}">+</button>`;
    const out = box.querySelector('.gp-val');
    const set = (v) => { val = fix(S.clamp(v, lo, hi)); out.innerHTML = `${it(k)} = ${num(val)}`; box.querySelector('[data-d="-1"]').disabled = val <= lo + 1e-9; box.querySelector('[data-d="1"]').disabled = val >= hi - 1e-9; };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || b.disabled) return; set(val + (+b.dataset.d) * step); onSet(val); });
    set(val);
    return { box, set, get: () => val };
  }

  /* ---------- plane: a coordinate grid ----------
     cfg: x: [lo, hi], y: [lo, hi] (default −5 to 5), sq: false for different scales, gx, gy (grid steps), lx, ly (label steps),
     points: [{ x, y, name, guide }] drawn, lines: [{ a, b, label, cls }] drawn, guide: true (dashed lines to the axes),
     table: { x: [...], y: [...] } shown above the grid,
     plot: [[x, y], ...] makes it a task: tap where grid lines cross to place points (tap again to remove); join: true draws the
     line through them once they are right. explore: true (or on the Simulate tab) gives one point P to move, with its coordinates in words. */
  S.widget('plane', (host, cfg, ctx) => {
    const F = frame(cfg);
    const targets = (cfg.plot || []).map((p) => [fix(p[0]), fix(p[1])]);
    const task = targets.length > 0 && !ctx.figure && !ctx.free && !cfg.static;
    const explore = !task && !cfg.static && !!(cfg.explore || ctx.free);
    const live = task || explore;
    const sx = cfg.snapX || F.gx, sy = cfg.snapY || F.gy;
    let placed = [], wrongs = new Set(), joined = false, lastOk = false, focused = false, keyed = false;
    let probe = cfg.start ? cfg.start.slice() : null;
    let cur = [F.ay, F.ax];
    const w = el('div', 'nw gp');
    const labelled = (cfg.lines || []).filter((L) => L.label || L.name); // label: an equation, set as maths; name: plain words
    const keyHTML = labelled.length ? `<div class="gp-key">${labelled.map((L) => `<span><b class="sw${L.cls === 'gp-ln2' ? ' two' : ''}"></b>${L.label ? `<span class="m">${it(L.label)}</span>` : S.esc(L.name)}</span>`).join('')}</div>` : '';
    w.innerHTML = `${cfg.table ? tableHTML(cfg.table) : ''}<svg class="gp-svg" viewBox="0 0 ${F.W} ${F.H}" ${live ? 'tabindex="0" role="group"' : 'role="img"'} aria-label="${S.esc(cfg.aria || (live ? 'A coordinate grid. Tap where two grid lines cross. Arrow keys move, Enter places a point.' : 'A coordinate grid'))}"></svg>${keyHTML}<div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), note = w.querySelector('.nw-note');
    const key = (p) => `${p[0]},${p[1]}`;
    const has = (list, p) => list.some((q) => q[0] === p[0] && q[1] === p[1]);

    function joinSVG() {
      const pts = targets.slice().sort((p, q) => p[0] - q[0]);
      if (pts.length < 2) return '';
      const L = fromTwo([pts[0], pts[pts.length - 1]]);
      const straight = pts[0][0] !== pts[pts.length - 1][0] && pts.every(([x, y]) => Math.abs(L.a * x + L.b - y) < 1e-6);
      if (straight && cfg.join !== 'points') return lineSVG(F, L.a, L.b, 'gp-join');
      return `<polyline class="gp-join" points="${pts.map(([x, y]) => `${F.X(x)},${F.Y(y)}`).join(' ')}"/>`;
    }
    function paint() {
      let s = gridSVG(F, cfg);
      (cfg.lines || []).forEach((L) => { s += lineSVG(F, L.a, L.b, L.cls || 'gp-ln'); });
      if (joined) s += joinSVG();
      (cfg.points || []).forEach((p) => { s += dot(F, p.x, p.y, p.cls || 'gp-pt', p.name, p.guide || cfg.guide); });
      placed.forEach((p) => { s += dot(F, p[0], p[1], wrongs.has(key(p)) ? 'gp-me bad' : 'gp-me', null, false); });
      if (probe) s += dot(F, probe[0], probe[1], 'gp-me', cfg.probeName || 'P', true);
      if (live && focused && keyed) s += `<rect class="gp-cur" x="${F.X(cur[0]) - 9}" y="${F.Y(cur[1]) - 9}" width="18" height="18" rx="3"/>`;
      svg.innerHTML = s;
      if (task) {
        const n = placed.length, t = targets.length;
        note.classList.toggle('bad', n > t);
        note.innerHTML = n === 0 ? (cfg.prompt || 'Tap where two grid lines cross to place a point.')
          : n > t ? `You have placed ${n} points, and ${t} ${t === 1 ? 'is' : 'are'} asked for. Tap a point to take it away.`
            : `You have placed ${placed.map((p) => pair(p[0], p[1])).join(', ')}.${n < t ? ` ${t - n} more to go.` : ''}`;
        if (joined && targets.length > 1) note.innerHTML += ' Joined up, they make the graph.';
      } else if (explore) {
        note.innerHTML = probe ? `${cfg.probeName || 'P'} is at ${pair(probe[0], probe[1])}: ${where(probe[0], probe[1])}.` : 'Tap anywhere on the grid.';
      } else note.innerHTML = cfg.note || '';
    }
    function act(p) {
      if (!p) return;
      if (task) {
        const k = placed.findIndex((q) => q[0] === p[0] && q[1] === p[1]);
        if (k >= 0) placed.splice(k, 1); else placed.push(p);
        wrongs.delete(key(p));
      } else if (explore) probe = p;
      cur = p.slice(); paint(); ctx.changed();
    }
    function toGrid(ev) {
      const m = svg.getScreenCTM(); if (!m) return null;
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const q = pt.matrixTransform(m.inverse());
      const gx = fix(Math.round(F.ix(q.x) / sx) * sx), gy = fix(Math.round(F.iy(q.y) / sy) * sy);
      if (gx < F.x[0] - 1e-9 || gx > F.x[1] + 1e-9 || gy < F.y[0] - 1e-9 || gy > F.y[1] + 1e-9) return null;
      return [gx, gy];
    }
    if (live) {
      svg.addEventListener('pointerdown', () => { keyed = false; });
      svg.addEventListener('click', (ev) => act(toGrid(ev)));
      svg.addEventListener('focus', () => { focused = true; paint(); });
      svg.addEventListener('blur', () => { focused = false; paint(); });
      svg.addEventListener('keydown', (ev) => {
        if (/^Arrow|^Enter$|^ $/.test(ev.key)) keyed = true;
        const mv = { ArrowLeft: [-sx, 0], ArrowRight: [sx, 0], ArrowUp: [0, sy], ArrowDown: [0, -sy] }[ev.key];
        if (mv) { ev.preventDefault(); cur = [fix(S.clamp(cur[0] + mv[0], F.x[0], F.x[1])), fix(S.clamp(cur[1] + mv[1], F.y[0], F.y[1]))]; paint(); note.innerHTML = `${pair(cur[0], cur[1])}. Press Enter to ${task && has(placed, cur) ? 'take this point away' : 'place a point here'}.`; }
        else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); act(cur.slice()); }
      });
    }
    paint();
    return {
      ready: () => (task ? placed.length === targets.length : true),
      check() {
        if (!task) return { ok: true };
        wrongs = new Set(placed.filter((p) => !has(targets, p)).map(key));
        const missing = targets.filter((t) => !has(placed, t));
        const ok = !wrongs.size && !missing.length;
        lastOk = ok; paint();
        if (ok) return { ok };
        const bad = placed.find((p) => !has(targets, p));
        let msg = '';
        if (bad) {
          const sw = missing.find((t) => t[0] === bad[1] && t[1] === bad[0]);
          const fx = missing.find((t) => t[0] === -bad[0] && t[1] === bad[1]);
          const fy = missing.find((t) => t[1] === -bad[1] && t[0] === bad[0]);
          if (sw) msg = `The red point is at ${pair(bad[0], bad[1])}, not ${pair(sw[0], sw[1])}. The first number says how far across, the second how far up.`;
          else if (fx) msg = `The red point is ${bad[0] > 0 ? 'right' : 'left'} of the ${it('y')} axis. For ${pair(fx[0], fx[1])}, a ${fx[0] < 0 ? 'negative' : 'positive'} first number means go ${fx[0] < 0 ? 'left' : 'right'}.`;
          else if (fy) msg = `The red point is ${bad[1] > 0 ? 'above' : 'below'} the ${it('x')} axis. For ${pair(fy[0], fy[1])}, a ${fy[1] < 0 ? 'negative' : 'positive'} second number means go ${fy[1] < 0 ? 'down' : 'up'}.`;
          else msg = `The red point, ${pair(bad[0], bad[1])}, is not one of the points asked for.`;
        }
        return { ok: false, msg };
      },
      retry() { placed = placed.filter((p) => !wrongs.has(key(p))); wrongs.clear(); paint(); ctx.changed(); },
      reveal() { placed = targets.map((p) => p.slice()); wrongs.clear(); lastOk = true; joined = !!cfg.join; paint(); },
      lock(on) { joined = !!(on && lastOk && cfg.join); paint(); },
    };
  });

  /* ---------- linefn: the line y = ax + b ----------
     cfg: a, b (start), vary: ['a', 'b'], aStep (1), bStep (1), aRange ([−4, 4]), bRange ([−5, 5]), x, y (the frame),
     table: [x values] for a table of values that follows the line, lines: [{ a, b, cls }] drawn as well,
     target: { a, b } makes it a task: match the dashed line; through: [[x, y], [x, y]] makes it a task: pass through both points. */
  S.widget('linefn', (host, cfg, ctx) => {
    const F = frame(cfg);
    const vary = cfg.static ? [] : cfg.vary || ['a', 'b'];
    const aR = cfg.aRange || [-4, 4], bR = cfg.bRange || [-5, 5];
    let a = cfg.a != null ? cfg.a : 1, b = cfg.b != null ? cfg.b : 0, touched = false;
    const isTask = !!(cfg.target || cfg.through) && !ctx.figure && !ctx.free && !cfg.static;
    const want = cfg.target || (cfg.through ? fromTwo(cfg.through) : null);
    const w = el('div', 'nw gp');
    w.innerHTML = `<svg class="gp-svg" viewBox="0 0 ${F.W} ${F.H}" role="img"></svg><div class="nw-line"></div><div class="gp-ctl"></div>${cfg.table ? '<div class="gp-tw"></div>' : ''}<div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), line = w.querySelector('.nw-line'), note = w.querySelector('.nw-note'), tw = w.querySelector('.gp-tw');
    const rows = {};
    vary.forEach((k) => {
      const r = k === 'a' ? stepRow('a', aR[0], aR[1], cfg.aStep || 1, a, (v) => { a = v; touched = true; paint(); ctx.changed(); })
        : stepRow('b', bR[0], bR[1], cfg.bStep || 1, b, (v) => { b = v; touched = true; paint(); ctx.changed(); });
      rows[k] = r; w.querySelector('.gp-ctl').appendChild(r.box);
    });
    function paint() {
      let s = gridSVG(F, cfg);
      if (cfg.target && (isTask || cfg.ghost)) s += lineSVG(F, cfg.target.a, cfg.target.b, 'gp-ghost');
      (cfg.lines || []).forEach((L) => { s += lineSVG(F, L.a, L.b, L.cls || 'gp-ln2'); });
      s += lineSVG(F, a, b, 'gp-ln');
      if (cfg.through) cfg.through.forEach(([x, y], k) => { s += dot(F, x, y, 'gp-pt', 'AB'[k], false); });
      if (cfg.mark !== false && b >= F.y[0] && b <= F.y[1]) s += `<circle class="gp-me" cx="${F.X(0)}" cy="${F.Y(b)}" r="4.5"/>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-label', `The graph of ${eqText(a, b)}`);
      line.innerHTML = `<span class="m">${it(eqText(a, b))}</span>`;
      if (tw) tw.innerHTML = tableHTML({ x: cfg.table, y: cfg.table.map((x) => fix(a * x + b)) });
      const step = a === 0 ? `${it('y')} stays the same whatever ${it('x')} is, so the line is level`
        : `each time ${it('x')} goes up by 1, ${it('y')} goes ${a > 0 ? 'up' : 'down'} by ${num(Math.abs(a))}`;
      note.innerHTML = cfg.static && cfg.note ? cfg.note : `${cap(step)}. The line crosses the ${it('y')} axis at ${pair(0, b)}.`;
    }
    paint();
    return {
      ready: () => (isTask ? touched : true),
      check() {
        if (!isTask) return { ok: true };
        const ok = Math.abs(a - want.a) < 1e-9 && Math.abs(b - want.b) < 1e-9;
        if (ok) return { ok };
        let msg;
        if (cfg.through) {
          const on = cfg.through.filter(([x, y]) => Math.abs(a * x + b - y) < 1e-9);
          msg = on.length ? `Your line passes through ${pair(on[0][0], on[0][1])}, but not through the other point.` : 'Your line passes through neither point.';
        } else if (Math.abs(b - want.b) > 1e-9) msg = `Your line crosses the ${it('y')} axis at ${pair(0, b)}. Where does the dashed line cross it?`;
        else if (Math.sign(a) !== Math.sign(want.a)) msg = `Your line ${a > 0 ? 'goes up' : a < 0 ? 'goes down' : 'stays level'} from left to right. What does the dashed line do?`;
        else msg = `Your line is ${Math.abs(a) > Math.abs(want.a) ? 'steeper' : 'less steep'} than the dashed line.`;
        return { ok: false, msg };
      },
      retry() {},
      reveal() { a = want.a; b = want.b; touched = true; if (rows.a) rows.a.set(a); if (rows.b) rows.b.set(b); paint(); },
      lock(on) { w.querySelectorAll('.gp-ctl button').forEach((x) => { x.disabled = on || x.disabled; }); if (!on) { if (rows.a) rows.a.set(a); if (rows.b) rows.b.set(b); } },
    };
  });

  /* ---------- gradtri: the gradient of a line, as the vertical change over the horizontal change ----------
     cfg: a, b (the line) or two: [[x1, y1], [x2, y2]] (the line through two points, with the triangle between them);
     x0 (where the triangle starts), run (how far across it goes), vary: ['x0', 'run'] (steppers; none when static), runMax (4),
     x, y (the frame), hide: true (no labels and no gradient: read them from the grid) or 'value' (labels, but no gradient). */
  S.widget('gradtri', (host, cfg, ctx) => {
    const F = frame(cfg);
    const L = cfg.two ? fromTwo(cfg.two) : { a: cfg.a, b: cfg.b };
    const vary = cfg.static ? [] : cfg.vary || ['x0', 'run'];
    let x0 = cfg.x0 != null ? cfg.x0 : cfg.two ? cfg.two[0][0] : 0;
    let run = cfg.run || (cfg.two ? cfg.two[1][0] - cfg.two[0][0] : 1);
    const runMax = cfg.runMax || 4;
    const yAt = (x) => fix(L.a * x + L.b);
    const fits = (s, r) => r >= 1 && r <= runMax && [s, s + r].every((x) => x >= F.x[0] - 1e-9 && x <= F.x[1] + 1e-9 && yAt(x) >= F.y[0] - 1e-9 && yAt(x) <= F.y[1] + 1e-9);
    const w = el('div', 'nw gp');
    w.innerHTML = `<svg class="gp-svg" viewBox="0 0 ${F.W} ${F.H}" role="img"></svg><div class="nw-line"></div><div class="gp-ctl"></div><div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), line = w.querySelector('.nw-line'), note = w.querySelector('.nw-note'), ctl = w.querySelector('.gp-ctl');
    const rows = {};
    const mkRow = (k, label, show) => {
      const box = el('div', 'nw-ctl gp-row');
      box.innerHTML = `<button class="nw-step" type="button" data-d="-1" aria-label="${label}, less">${MINUS}</button><span class="gp-val gp-txt" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${label}, more">+</button>`;
      box.addEventListener('click', (ev) => {
        const bt = ev.target.closest('[data-d]'); if (!bt || bt.disabled) return;
        const d = +bt.dataset.d;
        if (k === 'x0' && fits(x0 + d, run)) x0 += d;
        if (k === 'run' && fits(x0, run + d)) run += d;
        paint(); ctx.changed();
      });
      rows[k] = { box, show, label };
      ctl.appendChild(box);
    };
    if (vary.includes('x0')) mkRow('x0', 'Move the triangle', () => `start at ${it('x')} = ${num(x0)}`);
    if (vary.includes('run')) mkRow('run', 'Width of the triangle', () => `across ${num(run)}`);
    function paint() {
      const x1 = x0 + run, y0 = yAt(x0), y1 = yAt(x1), rise = fix(y1 - y0);
      let s = gridSVG(F, cfg) + lineSVG(F, L.a, L.b, 'gp-ln');
      s += `<line class="gp-run" x1="${F.X(x0)}" y1="${F.Y(y0)}" x2="${F.X(x1)}" y2="${F.Y(y0)}"/><line class="gp-rise" x1="${F.X(x1)}" y1="${F.Y(y0)}" x2="${F.X(x1)}" y2="${F.Y(y1)}"/>`;
      if (cfg.hide !== true) {
        // Keep the labels off the x axis and its numbers: a text line runs from its baseline 11 above to 2 below.
        const axY = F.Y(F.ax), hits = (b) => b + 2 > axY - 5 && b - 11 < axY + 18;
        const below = F.Y(y0) + 17, above = F.Y(y0) - 8, tall = Math.abs(F.Y(y1) - F.Y(y0)) > 30;
        let ly = rise >= 0 ? below : above;
        if (hits(ly) && tall && !hits(rise >= 0 ? above : below)) ly = rise >= 0 ? above : below;
        const lx = (F.X(x0) + F.X(x1)) / 2;
        const top = Math.min(F.Y(y0), F.Y(y1)), bot = Math.max(F.Y(y0), F.Y(y1));
        const vx = F.X(x1) + 7, mid = (top + bot) / 2 + 5;
        let vy = mid;
        if (hits(vy)) {
          const fit = [axY - 7, axY + 29].filter((b) => b - 11 >= top - 2 && b + 2 <= bot + 2);
          if (fit.length) vy = fit.sort((p, q) => Math.abs(p - mid) - Math.abs(q - mid))[0];
        }
        const right = vx < F.W - 52;
        s += `<text class="gp-tl" x="${lx}" y="${ly}" text-anchor="middle">across ${num(run)}</text>`;
        if (rise !== 0) s += `<text class="gp-tl r" x="${right ? vx : F.X(x1) - 7}" y="${vy}" text-anchor="${right ? 'start' : 'end'}">${rise > 0 ? 'up' : 'down'} ${num(Math.abs(rise))}</text>`;
      }
      s += dot(F, x0, y0, 'gp-pt', null, false) + dot(F, x1, y1, 'gp-pt', null, false);
      svg.innerHTML = s;
      svg.setAttribute('aria-label', `A straight line with a right angled triangle under it, from ${pair(x0, y0)} to ${pair(x1, y1)}`);
      line.innerHTML = cfg.hide === true ? '' : cfg.hide === 'value' ? `gradient = ${num(rise)} ÷ ${num(run)}` : `gradient = ${num(rise)} ÷ ${num(run)} = ${num(rise / run)}`;
      note.innerHTML = cfg.hide === true ? (cfg.note || '') : `From ${pair(x0, y0)} to ${pair(x1, y1)}: ${num(run)} across, ${rise > 0 ? `up ${num(rise)}` : rise < 0 ? `down ${num(-rise)}` : 'no change up or down'}.${ctx.free ? ' Move the triangle or widen it, and watch the gradient.' : ''}`;
      Object.entries(rows).forEach(([k, r]) => {
        r.box.querySelector('.gp-val').innerHTML = r.show();
        const can = (d) => (k === 'x0' ? fits(x0 + d, run) : fits(x0, run + d));
        r.box.querySelector('[data-d="-1"]').disabled = !can(-1);
        r.box.querySelector('[data-d="1"]').disabled = !can(1);
      });
    }
    paint();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
  });

  S.graphs = { eqText, num, pair, frame, tableHTML, where };
})();
