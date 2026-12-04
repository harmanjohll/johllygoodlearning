/* =========================================================
   Secondary Studio: interactives for the particulate nature
   of matter (Lower Secondary Science, section 7)
   particles  a container of particles as a solid, a liquid or
              a gas; heat it, cool it, push a piston, change
              the container
   speck      a visible speck knocked about by particles that
              are too small to see (Brownian motion)
   diffuse    two regions and a partition; live counts and the
              net movement
   expand     a bar, a liquid column or a gas on a balance,
              heated and cooled
   Each follows the contract in AUTHORING.md. The science that
   is drawn: particles never change size, none is ever added
   or lost, and the particles of a liquid stay close together.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const TAU = Math.PI * 2;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('particles', `
.pt{display:grid;gap:10px;justify-items:center;width:100%}
.pt-stage{position:relative;width:100%;max-width:520px}
.pt-stage canvas{position:absolute;inset:0;width:100%;height:100%}
.pt-row{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:520px}
.pt-row.wrap{flex-wrap:wrap}
.pt-btn{appearance:none;flex:none;min-height:44px;min-width:60px;padding:0 13px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);font:600 15px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.pt-btn:hover{border-color:var(--ink3)}
.pt-btn:disabled{opacity:.35;cursor:default}
.pt-btn[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.pt-btn.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 12%,var(--paper));color:var(--ink)}
.pt-btn.right{background:var(--ok);border-color:var(--ok);color:var(--on)}
.pt-btn.num{min-width:48px;font:500 17px var(--mono)}
.pt-seg button{min-height:44px;padding:0 16px}
.pt-seg button[aria-pressed=true]{background:var(--subj)}
.pt-gauge{flex:1;display:grid;gap:4px;align-content:center}
.pt-cells{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;height:12px}
.pt-cells i{border-radius:3px;background:var(--line)}
.pt-cells i.on{background:var(--subj)}
.pt-marks{position:relative;height:16px;font-size:12.5px;line-height:16px;color:var(--ink3)}
.pt-marks span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.pt-read{flex:1;text-align:center;font-size:13.5px;line-height:1.3;color:var(--ink2)}
.pt-read b{display:block;font:500 18px var(--mono);color:var(--ink)}
.pt-say{font-size:15px;line-height:1.45;color:var(--ink2);text-align:center;min-height:65px;max-width:46ch}
.pt-say b{font-weight:600;color:var(--ink)}
.pt-counts{display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:520px;text-align:center;font-size:13.5px;color:var(--ink2);row-gap:2px}
.pt-counts b{font:500 16px var(--mono);color:var(--ink)}
.pt-tiles{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;width:100%;max-width:520px}
.pt-tiles div{border:1px solid var(--line);border-radius:8px;padding:6px 4px;text-align:center;font-size:13px;line-height:1.3;color:var(--ink2);background:var(--bg)}
.pt-tiles b{display:block;font:500 15px var(--mono);color:var(--ink)}
.pt-lab{font-size:14.5px;color:var(--ink2);text-align:center}
`);

  /* ---------- shared pieces ---------- */

  /** Seeded random numbers, so a still picture is the same every time. */
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /** Equal discs of equal mass: push overlapping pairs apart and exchange the approach speed. */
  function collide(x, y, vx, vy, n, d) {
    const d2 = d * d;
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const dx = x[j] - x[i]; if (dx >= d || dx <= -d) continue;
        const dy = y[j] - y[i]; if (dy >= d || dy <= -d) continue;
        const q = dx * dx + dy * dy; if (q >= d2) continue;
        let nx = 1, ny = 0, gap = d;
        if (q > 1e-6) { const s = Math.sqrt(q); nx = dx / s; ny = dy / s; gap = d - s; }
        const push = gap / 2;
        x[i] -= nx * push; y[i] -= ny * push; x[j] += nx * push; y[j] += ny * push;
        const vn = (vx[j] - vx[i]) * nx + (vy[j] - vy[i]) * ny;
        if (vn < 0) { vx[i] += vn * nx; vy[i] += vn * ny; vx[j] -= vn * nx; vy[j] -= vn * ny; }
      }
    }
  }

  /** A press steps once; holding the button down repeats the step. Returns a function that stops any repeat. */
  function hold(btn, fn) {
    let t1 = 0, t2 = 0, fired = false;
    const stop = () => { clearTimeout(t1); clearInterval(t2); t1 = t2 = 0; };
    btn.addEventListener('pointerdown', (ev) => {
      if (ev.button) return;
      fired = false; stop();
      t1 = setTimeout(() => { fired = true; fn(); t2 = setInterval(() => { if (btn.disabled || !btn.isConnected || btn.closest('.locked')) { stop(); return; } fn(); }, 280); }, 430);
    });
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((e) => btn.addEventListener(e, stop));
    btn.addEventListener('click', () => { if (fired) { fired = false; return; } fn(); });
    return stop;
  }

  /** Enter on a button inside a widget should press that button only, not also the Check button. */
  const ownKeys = (w) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });

  const COLS = ['subj', 'ink', 'ink2', 'ink3', 'line', 'line2', 'paper', 'bg', 'bg2', 'shu', 'ok', 'on'];
  /**
   * A canvas that sizes itself, follows the theme and runs one animation loop.
   * The world is W by H units whatever the size on screen. With still set, nothing
   * animates: the widget advances its model itself and calls paint().
   */
  function stage(W, H, label, still) {
    const wrap = el('div', 'pt-stage'); wrap.style.aspectRatio = `${W} / ${H}`;
    const cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label);
    wrap.appendChild(cv);
    const g = cv.getContext('2d'), col = {};
    let step = null, draw = null, raf = 0, on = false, want = false, seen = true, last = 0, dead = false;
    const tint = () => { COLS.forEach((k) => { col[k] = S.color('--' + k, wrap); }); col.font = getComputedStyle(wrap).fontFamily || 'sans-serif'; };
    function paint() {
      if (dead || !cv.width || !draw) return;
      if (!col.subj) { if (!wrap.isConnected) return; tint(); }
      g.clearRect(0, 0, W, H); draw(g, col);
    }
    function size() {
      const w = wrap.clientWidth; if (!w || dead) return;
      const k = Math.min(window.devicePixelRatio || 1, 3), pw = Math.round(w * k), ph = Math.round((w * H / W) * k);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
      g.setTransform(pw / W, 0, 0, pw / W, 0, 0);
      paint();
    }
    function frame(t) {
      raf = 0; if (!on) return;
      if (!wrap.isConnected) { on = false; return; }
      const dt = clamp((t - last) / 1000, 0.001, 0.034); last = t;
      if (step) step(dt);
      paint();
      raf = requestAnimationFrame(frame);
    }
    const go = () => { if (on || dead || still || !want || !seen) return; on = true; last = performance.now(); raf = requestAnimationFrame(frame); };
    const halt = () => { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null;
    if (ro) ro.observe(wrap); else requestAnimationFrame(size);
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; if (seen) go(); else halt(); }) : null;
    if (io) io.observe(wrap);
    const offTheme = S.onTheme(() => { if (wrap.isConnected) { tint(); paint(); } });
    return {
      wrap, col, still,
      run(stepFn, drawFn) { step = stepFn; draw = drawFn; },
      play() { want = true; go(); },
      paint,
      destroy() { dead = true; halt(); if (ro) ro.disconnect(); if (io) io.disconnect(); offTheme(); },
    };
  }

  /** Cool and Heat buttons either side of a row of cells, one cell for each step of temperature. */
  function heatRow(lo, hi, marks, onStep) {
    const n = hi - lo + 1;
    const row = el('div', 'pt-row');
    const labels = marks ? [[4, 'melts'], [8, 'boils']].filter(([b]) => b > lo && b <= hi).map(([b, t]) => `<span style="left:${((b - lo) / n) * 100}%">${t}</span>`).join('') : '';
    row.innerHTML = `<button type="button" class="pt-btn" data-d="-1">Cool</button><div class="pt-gauge" role="img"><div class="pt-cells">${'<i></i>'.repeat(n)}</div>${labels ? `<div class="pt-marks">${labels}</div>` : ''}</div><button type="button" class="pt-btn" data-d="1">Heat</button>`;
    const cells = [...row.querySelectorAll('.pt-cells i')], gauge = row.querySelector('.pt-gauge'), cool = row.querySelector('[data-d="-1"]'), heat = row.querySelector('[data-d="1"]');
    const stops = [hold(cool, () => onStep(-1)), hold(heat, () => onStep(1))];
    return {
      row,
      set(L) { cells.forEach((c, k) => c.classList.toggle('on', lo + k <= L)); cool.disabled = L <= lo; heat.disabled = L >= hi; gauge.setAttribute('aria-label', `Temperature: step ${L - lo + 1} of ${n}`); },
      stop() { stops.forEach((f) => f()); },
    };
  }

  /* ---------- the model of matter shared by particles and expand ----------
     Twelve steps of temperature: 0 to 3 solid, 4 to 7 liquid, 8 to 11 gas.
     Solid: each particle is held to a lattice site by a spring and shaken at random,
     so it vibrates about a fixed position. Liquid: close, disordered discs that
     jostle past one another below a surface. Gas: free flight and elastic collisions.
     Heating only changes the energy and, slightly, the spacing. */
  function matter(o) {
    const N = o.n, r = o.r, d = 2 * r, cols = o.cols || 8, swell = o.swell || 1;
    const rnd = rng(o.seed || 11), sym = () => (rnd() - 0.5) * 3.4641;   // mean 0, variance 1
    const F = () => new Float32Array(N);
    const x = F(), y = F(), vx = F(), vy = F(), hx = F(), hy = F(), colf = F(), calm = F(), due = F();
    const row = new Int16Array(N), ph = new Uint8Array(N);
    const box = { x0: o.x0, x1: o.x1, top: o.top, bot: o.bot }, aim = { x0: o.x0, x1: o.x1, top: o.top };
    const area = N * Math.PI * r * r;
    const M = { N, r, x, y, vx, vy, hx, hy, ph, box, aim, level: 0, phase: 0, t: 0 };
    const lat = (L) => r * (2.2 + 0.04 * swell * clamp(L, 0, 3));       // spacing of the lattice
    const amp = (L) => r * (0.06 + 0.024 * clamp(L, 0, 3));             // size of the vibration
    const phi = (L) => 0.67 - 0.012 * swell * clamp(L - 4, 0, 3);       // how closely the liquid packs
    const vl = (L) => 30 + 7 * clamp(L - 4, 0, 3);
    const vg = (L) => 92 + 20 * clamp(L - 8, 0, 3);
    M.amp = () => amp(M.level);
    M.phaseOf = (L) => (L < 4 ? 0 : L < 8 ? 1 : 2);
    M.surf = () => box.bot - area / (phi(M.level) * (box.x1 - box.x0));

    function homes() {
      const a = lat(M.level), cx = (box.x0 + box.x1) / 2;
      for (let i = 0; i < N; i++) { hx[i] = cx + colf[i] * a; hy[i] = box.bot - r - 1 - row[i] * a * 0.866; }
    }
    /* the solid as it starts: a block with a shape of its own */
    function block() {
      for (let i = 0; i < N; i++) { row[i] = (i / cols) | 0; colf[i] = (i % cols) - (cols - 1) / 2 + (row[i] % 2 ? 0.25 : -0.25); }
      homes();
    }
    /* a liquid that freezes sets where it lies: each particle takes the nearest site, row by row from the bottom */
    function slab() {
      const a = lat(M.level), nc = Math.max(1, Math.floor((box.x1 - box.x0 - d - 2) / a + 0.5));
      const order = Array.from({ length: N }, (_, i) => i).sort((p, q) => y[q] - y[p]);
      for (let k = 0, q = 0; k < N; k += nc, q++) {
        const part = order.slice(k, k + nc).sort((p, s) => x[p] - x[s]);
        const first = Math.floor((nc - part.length) / 2);
        part.forEach((i, j) => { row[i] = q; colf[i] = first + j - (nc - 1) / 2 + (q % 2 ? 0.25 : -0.25); calm[i] = 0.9; });
      }
      homes();
    }
    function walls(ceil) {
      const xa = box.x0 + r, xb = box.x1 - r, ya = (ceil == null ? box.top : ceil) + r, yb = box.bot - r;
      for (let i = 0; i < N; i++) {
        if (x[i] < xa) { x[i] = xa; if (vx[i] < 0) vx[i] = -vx[i]; } else if (x[i] > xb) { x[i] = xb; if (vx[i] > 0) vx[i] = -vx[i]; }
        if (y[i] < ya) { y[i] = ya; if (vy[i] < 0) vy[i] = -vy[i]; } else if (y[i] > yb) { y[i] = yb; if (vy[i] > 0) vy[i] = -vy[i]; }
      }
    }

    /** Set the particles down directly in one state, with no change of state shown. */
    M.place = (p) => {
      M.phase = p; due.fill(0); calm.fill(0);
      const w = box.x1 - box.x0 - d;
      if (p === 0) {
        block();
        for (let i = 0; i < N; i++) { x[i] = hx[i]; y[i] = hy[i]; vx[i] = sym() * 14; vy[i] = sym() * 14; ph[i] = 0; }
      } else if (p === 1) {
        const top = M.surf();
        for (let i = 0; i < N; i++) { x[i] = box.x0 + r + rnd() * w; y[i] = top + r + rnd() * Math.max(1, box.bot - top - d); vx[i] = 0; vy[i] = 0; ph[i] = 1; }
        for (let k = 0; k < 180; k++) { collide(x, y, vx, vy, N, d); walls(top); }
        const s = vl(M.level);
        for (let i = 0; i < N; i++) { vx[i] = sym() * s; vy[i] = sym() * s; }
      } else {
        for (let i = 0; i < N; i++) {
          let tries = 0, bad = true;
          while (bad && tries++ < 80) {
            x[i] = box.x0 + r + rnd() * w; y[i] = box.top + r + rnd() * (box.bot - box.top - d); bad = false;
            for (let j = 0; j < i; j++) { const dx = x[j] - x[i], dy = y[j] - y[i]; if (dx * dx + dy * dy < d * d * 1.4) { bad = true; break; } }
          }
          const a = rnd() * TAU, s = vg(M.level) * (0.7 + 0.6 * rnd());
          vx[i] = Math.cos(a) * s; vy[i] = Math.sin(a) * s; ph[i] = 2;
        }
      }
    };

    /** Change the temperature by steps. A change of state is not instant: particles change over one by one. */
    M.setLevel = (L) => {
      const was = M.phase, p = M.phaseOf(L);
      M.level = L; M.phase = p;
      if (p === was) { if (p === 0) homes(); return; }
      let top = 0, lo = 1e9, hi = -1e9;
      for (let i = 0; i < N; i++) if (ph[i] === 0) { if (row[i] > top) top = row[i]; if (colf[i] < lo) lo = colf[i]; if (colf[i] > hi) hi = colf[i]; }
      const depth = (i) => Math.min(top - row[i], colf[i] - lo, hi - colf[i]);   // how far inside the solid
      const waits = new Float32Array(N);
      for (let i = 0; i < N; i++) if (ph[i] === 0 && p === 1) waits[i] = 0.12 + 0.3 * depth(i) + 0.25 * rnd();   // melt from the outside in
      if (p === 0) slab();
      for (let i = 0; i < N; i++) {
        const f = ph[i];
        if (f === p) { due[i] = 0; continue; }
        due[i] = M.t + (f === 0 && p === 1 ? waits[i] : p === 2 ? 1.3 * rnd() : p === 0 ? 0.05 + 0.14 * row[i] + 0.2 * rnd() : 0.9 * rnd());
      }
    };
    function turn(i, p) {
      const from = ph[i]; ph[i] = p;
      if (p === 2 && from !== 2) { const a = -Math.PI * (0.15 + 0.7 * rnd()), s = vg(M.level); vx[i] = Math.cos(a) * s; vy[i] = Math.sin(a) * s; }
      if (p === 0) calm[i] = 0.9;
    }

    function sub(h) {
      M.t += h;
      const wsp = 150 * h;
      box.top += clamp(aim.top - box.top, -wsp, wsp); box.x0 += clamp(aim.x0 - box.x0, -wsp, wsp); box.x1 += clamp(aim.x1 - box.x1, -wsp, wsp);
      const L = M.level, top = M.surf(), sl = vl(L);
      const kS = 620, gS = 7, nS = amp(L) * Math.sqrt(2 * gS * kS * h), gL = 2.6, nL = sl * Math.sqrt(2 * gL * h), fast = 9 * sl * sl;
      let ke = 0, ng = 0;
      for (let i = 0; i < N; i++) {
        if (due[i] && M.t >= due[i]) { due[i] = 0; turn(i, M.phase); }
        const p = ph[i];
        if (p === 0) {
          if (calm[i] > 0) { calm[i] -= h; vx[i] += (-260 * (x[i] - hx[i]) - 30 * vx[i]) * h; vy[i] += (-260 * (y[i] - hy[i]) - 30 * vy[i]) * h; }
          else { vx[i] += (-kS * (x[i] - hx[i]) - gS * vx[i]) * h + nS * sym(); vy[i] += (-kS * (y[i] - hy[i]) - gS * vy[i]) * h + nS * sym(); }
        } else if (p === 1) {
          const gam = vx[i] * vx[i] + vy[i] * vy[i] > fast ? 9 : gL;
          vx[i] += -gam * vx[i] * h + nL * sym(); vy[i] += -gam * vy[i] * h + nL * sym();
          if (y[i] < top + r) vy[i] += 900 * h;   // the surface: what holds a liquid together
        } else { ke += vx[i] * vx[i] + vy[i] * vy[i]; ng++; }
        const q = vx[i] * vx[i] + vy[i] * vy[i];
        if (q > 176400) { const k = 420 / Math.sqrt(q); vx[i] *= k; vy[i] *= k; }
        x[i] += vx[i] * h; y[i] += vy[i] * h;
      }
      collide(x, y, vx, vy, N, d);
      walls();
      if (ng) {   // keep the gas at the speed that goes with this temperature
        const want = vg(L), f = Math.min(3, Math.sqrt((ng * want * want) / Math.max(ke, 1))), k = 1 + (f - 1) * Math.min(1, 5 * h);
        for (let i = 0; i < N; i++) if (ph[i] === 2) { vx[i] *= k; vy[i] *= k; }
      }
    }
    M.step = (dt) => { sub(dt / 2); sub(dt / 2); };
    /** Run the model forward without drawing: used for still pictures. */
    M.relax = (sec) => { for (let k = 0, n = Math.round(sec * 60); k < n; k++) M.step(1 / 60); };
    /** The lowest the lid can go: a gas can be squeezed, a liquid or a solid cannot. */
    M.maxTop = () => {
      if (M.phase === 2) return box.bot - area / (0.36 * (box.x1 - box.x0));
      if (M.phase === 1) return M.surf() - 1.5;
      let top = box.bot; for (let i = 0; i < N; i++) if (hy[i] < top) top = hy[i];
      return top - r - 2;
    };
    return M;
  }

  /** Draw the particles. In a still picture, marks stand in for the motion. */
  function dots(g, c, M, cues) {
    const { x, y, vx, vy, ph, N, r } = M;
    if (cues) {
      g.save(); g.strokeStyle = c.subj; g.fillStyle = c.subj; g.lineWidth = 2; g.lineCap = 'round';
      const a = M.amp() * 1.9;
      for (let i = 0; i < N; i++) {
        const s = Math.hypot(vx[i], vy[i]) || 1, ux = vx[i] / s, uy = vy[i] / s;
        if (ph[i] === 0) {   // a blur either side: vibration about a fixed position
          g.globalAlpha = 0.22;
          g.beginPath(); g.arc(M.hx[i] + ux * a, M.hy[i] + uy * a, r, 0, TAU); g.arc(M.hx[i] - ux * a, M.hy[i] - uy * a, r, 0, TAU); g.fill();
        } else {             // a tail behind: the longer the tail, the faster the particle
          const len = clamp(s * 0.1, 3, 15);
          g.globalAlpha = 0.5;
          g.beginPath(); g.moveTo(x[i] - ux * (r + 1.5), y[i] - uy * (r + 1.5)); g.lineTo(x[i] - ux * (r + 1.5 + len), y[i] - uy * (r + 1.5 + len)); g.stroke();
        }
      }
      g.restore();
    }
    g.fillStyle = c.subj; g.beginPath();
    for (let i = 0; i < N; i++) { g.moveTo(x[i] + r, y[i]); g.arc(x[i], y[i], r, 0, TAU); }
    g.fill();
  }

  const NAMES = ['solid', 'liquid', 'gas'];
  const WORDS = [
    'The particles are closely packed in an orderly arrangement. Each one vibrates about a fixed position.',
    'The particles are closely packed but not in an orderly arrangement. They slide past one another.',
    'The particles are far apart. They move quickly and randomly in all directions.',
  ];

  /* ---------- particles: one substance as a solid, a liquid or a gas ----------
     cfg: state 'solid' | 'liquid' | 'gas', or level 0 to 11
          pick    a Solid, Liquid, Gas selector
          heat    Cool and Heat buttons; range [lo, hi] limits them
          piston  Push in and Pull out
          shape   a button that changes the container (do not combine with heat)
          words   false hides the line of words
          goal    { state: 'liquid' } or { volume: 0.5 } */
  S.widget('particles', (host, cfg, ctx) => {
    const W = 320, H = 180, N = cfg.n || 64, r = cfg.r || 6;
    const free = !!(ctx.figure || ctx.free), fixed = !!cfg.static, still = fixed || S.reducedMotion();
    const goal = free || fixed ? null : cfg.goal || null;
    const FIRST = { solid: 2, liquid: 5, gas: 9 };
    const lo = cfg.range ? cfg.range[0] : 0, hi = cfg.range ? cfg.range[1] : 11;
    const top0 = cfg.piston ? 12 : 4, WIDE = [4, W - 4], NARROW = [W / 2 - 80, W / 2 + 80];
    const M = matter({ n: N, r, x0: WIDE[0], x1: WIDE[1], top: top0, bot: H - 4, seed: cfg.seed || 11, cols: cfg.cols || 8 });
    M.level = cfg.level != null ? cfg.level : FIRST[cfg.state] != null ? FIRST[cfg.state] : 2;
    M.place(M.phaseOf(M.level)); M.relax(0.7);
    let touched = false, narrow = false, push = 0, last = null;
    const span = M.box.bot - top0;

    const w = el('div', 'pt');
    const st = stage(W, H, 'A model of the particles of one substance in a container', still);
    let seg = null, heat = null, read = null, pin = null, pout = null, shapeBtn = null;
    const stops = [];
    if (cfg.pick && !fixed) {
      seg = el('div', 'seg pt-seg', NAMES.map((s) => `<button type="button" data-s="${s}" aria-pressed="false">${cap(s)}</button>`).join(''));
      seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'State');
      w.appendChild(seg);
    }
    w.appendChild(st.wrap);
    if (cfg.heat && !fixed) { heat = heatRow(lo, hi, !goal && cfg.marks !== false, (dv) => setLevel(M.level + dv)); w.appendChild(heat.row); }
    if (cfg.piston && !fixed) {
      const row = el('div', 'pt-row', '<button type="button" class="pt-btn" data-p="-1">Pull out</button><span class="pt-read"></span><button type="button" class="pt-btn" data-p="1">Push in</button>');
      read = row.querySelector('.pt-read'); pout = row.querySelector('[data-p="-1"]'); pin = row.querySelector('[data-p="1"]');
      stops.push(hold(pout, () => setPush(push - 1)), hold(pin, () => setPush(push + 1)));
      w.appendChild(row);
    }
    if (cfg.shape && !fixed) {
      const row = el('div', 'pt-row', '<button type="button" class="pt-btn" data-shape></button>');
      shapeBtn = row.querySelector('button');
      shapeBtn.addEventListener('click', () => {
        narrow = !narrow; [M.aim.x0, M.aim.x1] = narrow ? NARROW : WIDE;
        last = { kind: 'shape' }; touched = true; refresh(); ctx.changed(); settle(2.2);
      });
      w.appendChild(row);
    }
    const say = el('div', 'pt-say'); say.setAttribute('aria-live', 'polite');
    if (cfg.words === false || (fixed && cfg.words !== true)) say.hidden = true;
    w.appendChild(say); host.appendChild(w); ownKeys(w);

    const settle = (sec) => { if (still) { for (let k = 0, n = Math.round(sec * 60); k < n; k++) tick(1 / 60); st.paint(); } };
    const pushMax = () => (M.phase === 2 ? 6 : 10);
    const volume = () => (M.phase === 2 ? Math.round(((M.box.bot - (top0 + (push / 10) * span)) / span) * 100) : 100);
    function lidAim() { return Math.min(top0 + (push / 10) * span, M.maxTop()); }
    function tick(dt) { if (cfg.piston) M.aim.top = lidAim(); M.step(dt); }

    function setLevel(L) {
      L = clamp(L, lo, hi); if (L === M.level) return;
      const up = L > M.level, was = M.phase;
      M.setLevel(L); touched = true;
      if (M.phase === 2) push = Math.min(push, 6);
      last = { kind: 'heat', up, was };
      refresh(); ctx.changed(); settle(M.phase !== was ? 2.8 : 0.8);
    }
    function setPush(p) {
      p = clamp(p, 0, pushMax());
      const blocked = M.phase !== 2 && top0 + (p / 10) * span > M.maxTop() + 0.5;
      const was = push;
      if (blocked) { while (p > 0 && top0 + ((p - 1) / 10) * span > M.maxTop() + 0.5) p--; }
      push = p; touched = true;
      last = { kind: 'piston', inwards: p > was || (blocked && p >= was), blocked, end: p >= pushMax() };
      refresh(); ctx.changed(); settle(1.6);
    }
    function setState(s) {
      M.level = FIRST[s]; M.place(M.phaseOf(M.level)); M.relax(0.7);
      if (M.phase === 2) push = Math.min(push, 6);
      if (cfg.piston) { M.aim.top = lidAim(); if (M.aim.top < M.box.top) M.box.top = M.aim.top; }
      last = null; touched = true; refresh(); ctx.changed(); settle(0.4);
    }
    if (seg) seg.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (b) setState(b.dataset.s); });

    const CHANGE = {
      '01': ['Melting. ', 'The particles have enough energy to break away from their fixed positions. They are still closely packed, and now slide past one another', ': a liquid.'],
      '12': ['Boiling. ', 'The particles have enough energy to move far apart. They move quickly and randomly in all directions', ': a gas.'],
      '21': ['Condensing. ', 'The particles have lost energy. They are closely packed again, and slide past one another', ': a liquid.'],
      '10': ['Freezing. ', 'The particles have lost energy. Each one has settled into a fixed position and vibrates there', ': a solid.'],
    };
    const HOT = ['each one vibrates more vigorously about its fixed position', 'they slide past one another faster', 'they move even faster'];
    const COLD = ['each one vibrates less about its fixed position', 'they slide past one another more slowly', 'they move more slowly'];
    function words() {
      const p = M.phase, name = NAMES[p];
      if (last && last.kind === 'heat') {
        const ch = CHANGE[`${last.was}${p}`];
        if (p !== last.was && ch) return goal ? `${ch[1]}.` : `<b>${ch[0]}</b>${ch[1]}${ch[2]}`;
        if (p === last.was) return last.up ? `Hotter. The particles have more energy, so ${HOT[p]}.` : `Cooler. The particles have less energy, so ${COLD[p]}.`;
      }
      if (last && last.kind === 'piston') {
        if (p === 2) return last.inwards ? `The gas now takes up ${volume()}% of its starting volume. Its particles were far apart, so there was empty space to push them into.${last.end ? ' The piston goes no further in this model.' : ''}` : `The gas now takes up ${volume()}% of its starting volume. Its particles spread out again to fill all the space.`;
        if (last.blocked) return `The piston has reached the ${name} and stops. The particles are already closely packed, so there is almost no empty space to push them into.`;
        return last.inwards ? `The piston has not reached the ${name} yet. Keep pushing.` : `The piston moves away. The ${name} takes up the same volume as before.`;
      }
      if (last && last.kind === 'shape') {
        return ['The solid keeps its own shape. Each particle stays in its fixed position.', 'The liquid takes the shape of the container. Its particles slide past one another but stay closely packed, so its volume is the same.', 'The gas spreads to fill the whole container. Its particles move freely in all directions, so it has no fixed shape and no fixed volume.'][p];
      }
      return `${goal && goal.state ? '' : `<b>${cap(name)}.</b> `}${WORDS[p]}`;
    }
    function refresh() {
      if (seg) seg.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === NAMES[M.phase])));
      if (heat) heat.set(M.level);
      if (read) { read.innerHTML = `Volume of the ${NAMES[M.phase]}<b>${volume()}%</b>`; pout.disabled = push <= 0; pin.disabled = push >= pushMax(); }
      if (shapeBtn) shapeBtn.textContent = narrow ? 'Use the wide container' : 'Use a narrow container';
      say.innerHTML = words();
    }

    st.run(tick, (g, c) => {
      const b = M.box;
      g.lineJoin = 'round'; g.lineWidth = 2; g.strokeStyle = c.ink3;
      g.beginPath();
      if (cfg.piston) { g.moveTo(b.x0 - 1, 1); g.lineTo(b.x0 - 1, b.bot + 1); g.lineTo(b.x1 + 1, b.bot + 1); g.lineTo(b.x1 + 1, 1); }
      else g.rect(b.x0 - 1, b.top - 1, b.x1 - b.x0 + 2, b.bot - b.top + 2);
      g.stroke();
      if (cfg.piston) { g.fillStyle = c.ink3; g.fillRect(b.x0, b.top - 7, b.x1 - b.x0, 7); g.fillRect((b.x0 + b.x1) / 2 - 3, 0, 6, Math.max(0, b.top - 7)); }
      dots(g, c, M, still);
    });
    refresh(); st.play();

    const NEED = ['each particle stays in a fixed position', 'the particles are closely packed but free to slide past one another', 'the particles are far apart'];
    const IS = ['This is still a solid: each particle is vibrating about a fixed position.', 'This is a liquid: the particles are closely packed and slide past one another.', 'This is a gas: the particles are far apart and move in all directions.'];
    return {
      ready: () => !goal || touched,
      check() {
        if (!goal) return { ok: true };
        if (goal.volume) { const v = volume(), ok = M.phase === 2 && v <= goal.volume * 100 + 0.5; return { ok, msg: ok ? '' : `The gas still takes up ${v}% of its starting volume. Push the piston further in.` }; }
        const want = NAMES.indexOf(goal.state), p = M.phase;
        return { ok: p === want, msg: p === want ? '' : `${IS[p]} ${p < want ? 'Keep heating' : 'Cool it'} until ${NEED[want]}.` };
      },
      retry() {},
      reveal() {
        touched = true;
        if (goal && goal.volume) { if (M.phase !== 2) setState('gas'); push = Math.max(push, Math.ceil((1 - goal.volume) * 10)); last = { kind: 'piston', inwards: true }; refresh(); settle(1.6); }
        else if (goal && goal.state && NAMES[M.phase] !== goal.state) { const was = M.phase, L = FIRST[goal.state]; M.setLevel(L); last = { kind: 'heat', up: M.phase > was, was }; refresh(); settle(2.8); }
      },
      lock(on) { if (on) { stops.forEach((f) => f()); if (heat) heat.stop(); } },
      destroy() { stops.forEach((f) => f()); if (heat) heat.stop(); st.destroy(); },
    };
  });

  /* ---------- speck: Brownian motion ----------
     A speck large enough to see, among particles too small to see. The speck is much
     heavier, so each hit only nudges it. cfg: model (particles shown at the start),
     toggle false (no button), restart false, goal 'model'. */
  S.widget('speck', (host, cfg, ctx) => {
    const W = 320, H = 170, n = cfg.n || 60, rs = 3, R = 11, MASS = 12, V = 140, pad = 5;
    const free = !!(ctx.figure || ctx.free), fixed = !!cfg.static, still = fixed || S.reducedMotion();
    const goal = free || fixed ? null : cfg.goal || null;
    const rnd = rng(cfg.seed || 5);
    const x = new Float32Array(n), y = new Float32Array(n), vx = new Float32Array(n), vy = new Float32Array(n);
    let X = W / 2, Y = H / 2, VX = 0, VY = 0, trail = [], acc = 0, model = !!cfg.model, touched = false, runs = 0;
    for (let i = 0; i < n; i++) {
      do { x[i] = pad + rs + rnd() * (W - 2 * pad - 2 * rs); y[i] = pad + rs + rnd() * (H - 2 * pad - 2 * rs); } while (Math.hypot(x[i] - X, y[i] - Y) < R + rs + 3);
      const a = rnd() * TAU; vx[i] = Math.cos(a) * V; vy[i] = Math.sin(a) * V;
    }
    function sub(h) {
      let ke = 0;
      for (let i = 0; i < n; i++) {
        x[i] += vx[i] * h; y[i] += vy[i] * h; ke += vx[i] * vx[i] + vy[i] * vy[i];
        if (x[i] < pad + rs) { x[i] = pad + rs; vx[i] = Math.abs(vx[i]); } else if (x[i] > W - pad - rs) { x[i] = W - pad - rs; vx[i] = -Math.abs(vx[i]); }
        if (y[i] < pad + rs) { y[i] = pad + rs; vy[i] = Math.abs(vy[i]); } else if (y[i] > H - pad - rs) { y[i] = H - pad - rs; vy[i] = -Math.abs(vy[i]); }
      }
      X += VX * h; Y += VY * h;
      if (X < pad + R) { X = pad + R; VX = Math.abs(VX); } else if (X > W - pad - R) { X = W - pad - R; VX = -Math.abs(VX); }
      if (Y < pad + R) { Y = pad + R; VY = Math.abs(VY); } else if (Y > H - pad - R) { Y = H - pad - R; VY = -Math.abs(VY); }
      collide(x, y, vx, vy, n, 2 * rs);
      const D = R + rs;
      for (let i = 0; i < n; i++) {   // a light particle strikes the heavy speck
        const dx = x[i] - X, dy = y[i] - Y, q = dx * dx + dy * dy;
        if (q >= D * D || q < 1e-6) continue;
        const s = Math.sqrt(q), nx = dx / s, ny = dy / s;
        x[i] = X + nx * D; y[i] = Y + ny * D;
        const vn = (vx[i] - VX) * nx + (vy[i] - VY) * ny;
        if (vn < 0) { const a = ((2 * MASS) / (MASS + 1)) * vn, b = (2 / (MASS + 1)) * vn; vx[i] -= a * nx; vy[i] -= a * ny; VX += b * nx; VY += b * ny; }
      }
      const f = Math.min(3, Math.sqrt((n * V * V) / Math.max(ke, 1))), k = 1 + (f - 1) * Math.min(1, 4 * h);
      for (let i = 0; i < n; i++) { vx[i] *= k; vy[i] *= k; }
    }
    function tick(dt) {
      sub(dt / 2); sub(dt / 2);
      acc += dt; if (acc >= 0.05) { acc = 0; trail.push(X, Y); if (trail.length > 1000) trail.splice(0, 2); }
    }
    const settle = (sec) => { if (still) { for (let k = 0, m = Math.round(sec * 60); k < m; k++) tick(1 / 60); st.paint(); } };

    const w = el('div', 'pt');
    const st = stage(W, H, 'A speck seen through a microscope, and the path it has taken', still);
    w.appendChild(st.wrap);
    let tog = null, again = null;
    if (!fixed && (cfg.toggle !== false || cfg.restart !== false)) {
      const row = el('div', 'pt-row wrap', `${cfg.toggle !== false ? '<button type="button" class="pt-btn" data-tog></button>' : ''}${cfg.restart !== false ? '<button type="button" class="pt-btn" data-again>Start again</button>' : ''}`);
      tog = row.querySelector('[data-tog]'); again = row.querySelector('[data-again]');
      if (tog) tog.addEventListener('click', () => { model = !model; touched = true; refresh(); ctx.changed(); st.paint(); });
      if (again) again.addEventListener('click', () => { X = W / 2; Y = H / 2; VX = 0; VY = 0; trail = [X, Y]; runs++; refresh(); ctx.changed(); settle(9); st.paint(); });
      w.appendChild(row);
    }
    const say = el('div', 'pt-say'); say.setAttribute('aria-live', 'polite');
    if (cfg.words === false || (fixed && cfg.words !== true)) say.hidden = true;
    w.appendChild(say); host.appendChild(w); ownKeys(w);
    function refresh() {
      if (tog) { tog.textContent = model ? 'Hide the particles' : 'Show the particles'; tog.setAttribute('aria-pressed', String(model)); }
      say.textContent = model
        ? 'The model adds what cannot be seen: particles of air moving at random. Each hit nudges the speck, and the hits never quite balance.'
        : runs ? `Run ${runs + 1}. The speck started from the centre again. Compare this path with the last one.` : 'This is all that a microscope shows: a speck that never stops jiggling. The thin line is the path it has taken.';
    }
    st.run(tick, (g, c) => {
      g.lineWidth = 2; g.strokeStyle = c.line2; g.strokeRect(pad - 1, pad - 1, W - 2 * pad + 2, H - 2 * pad + 2);
      if (trail.length > 3) {
        g.lineWidth = 1.3; g.lineJoin = 'round'; g.strokeStyle = c.ink2; g.globalAlpha = 0.75;
        g.beginPath(); g.moveTo(trail[0], trail[1]); for (let k = 2; k < trail.length; k += 2) g.lineTo(trail[k], trail[k + 1]); g.lineTo(X, Y); g.stroke(); g.globalAlpha = 1;
      }
      if (model) {
        if (still) {
          g.strokeStyle = c.ink3; g.lineWidth = 1.4; g.lineCap = 'round'; g.globalAlpha = 0.55; g.beginPath();
          for (let i = 0; i < n; i++) { const s = Math.hypot(vx[i], vy[i]) || 1; g.moveTo(x[i], y[i]); g.lineTo(x[i] - (vx[i] / s) * 10, y[i] - (vy[i] / s) * 10); }
          g.stroke(); g.globalAlpha = 1;
        }
        g.fillStyle = c.ink3; g.beginPath();
        for (let i = 0; i < n; i++) { g.moveTo(x[i] + rs, y[i]); g.arc(x[i], y[i], rs, 0, TAU); }
        g.fill();
      }
      g.fillStyle = c.subj; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.fill();
    });
    trail = [X, Y];
    refresh(); settle(9); st.play();
    return {
      ready: () => !goal || touched,
      check() { const ok = !goal || model; return { ok, msg: ok ? '' : 'The particles are still hidden. Switch them on to see what the model adds.' }; },
      retry() {},
      reveal() { model = true; touched = true; refresh(); st.paint(); },
      destroy() { st.destroy(); },
    };
  });

  /* ---------- diffuse: a partition between two regions ----------
     Filled particles are the substance being followed; open ones are a second gas
     that fills the rest of the space. cfg: left [filled, open], right [filled, open],
     mixed (start evenly spread, no partition), tag (mark one particle),
     goal 'predict' with side 'left' | 'right' and options [..]. */
  S.widget('diffuse', (host, cfg, ctx) => {
    const W = 320, H = 150, r = 5.5, d = 2 * r, V = cfg.speed || 85, mid = W / 2, pad = 4, half = 1.5;
    const Lc = cfg.left || [20, 0], Rc = cfg.right || [0, 20];
    const nA = Lc[0] + Rc[0], N = nA + Lc[1] + Rc[1];
    const free = !!(ctx.figure || ctx.free), fixed = !!cfg.static, still = fixed || S.reducedMotion();
    const goal = free || fixed ? null : cfg.goal || null;
    const sideK = cfg.side === 'left' ? 0 : 1, expect = Math.round(nA / 2), start = sideK ? Rc[0] : Lc[0];
    const a0 = Math.min(start, nA - start), a1 = Math.max(start, nA - start);
    const opts = cfg.options || [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(a0 + (a1 - a0) * f));
    const even = () => Math.abs(countLeft() - nA / 2) <= Math.max(1.5, nA * 0.1);
    const x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N), was = new Uint8Array(N);
    let rnd = rng(cfg.seed || 3), wall = true, lift = 0, since = 0, toR = 0, toL = 0, settled = false, evenFor = 0, pred = null, shownAt = 0, trail = [], runs = 0;

    function setUp() {
      wall = !cfg.mixed; lift = wall ? 0 : 1; since = 0; toR = 0; toL = 0; evenFor = 0; settled = !!cfg.mixed; trail = [];
      const sides = [];
      [Lc[0], Rc[0], Lc[1], Rc[1]].forEach((c, k) => { for (let j = 0; j < c; j++) sides.push(k % 2); });
      for (let i = 0; i < N; i++) {
        const s = cfg.mixed ? (rnd() < 0.5 ? 0 : 1) : sides[i];
        const xa = s ? mid + half + r : pad + r, xb = s ? W - pad - r : mid - half - r;
        let tries = 0, bad = true;
        while (bad && tries++ < 120) {
          x[i] = xa + rnd() * (xb - xa); y[i] = pad + r + rnd() * (H - 2 * pad - d); bad = false;
          for (let j = 0; j < i; j++) { const dx = x[j] - x[i], dy = y[j] - y[i]; if (dx * dx + dy * dy < d * d * 1.2) { bad = true; break; } }
        }
        const a = rnd() * TAU, sp = V * (0.7 + 0.6 * rnd()); vx[i] = Math.cos(a) * sp; vy[i] = Math.sin(a) * sp; was[i] = x[i] < mid ? 0 : 1;
      }
    }
    function countLeft() { let c = 0; for (let i = 0; i < nA; i++) if (x[i] < mid) c++; return c; }
    function sub(h) {
      let ke = 0;
      for (let i = 0; i < N; i++) { x[i] += vx[i] * h; y[i] += vy[i] * h; ke += vx[i] * vx[i] + vy[i] * vy[i]; }
      collide(x, y, vx, vy, N, d);
      for (let i = 0; i < N; i++) {
        if (x[i] < pad + r) { x[i] = pad + r; vx[i] = Math.abs(vx[i]); } else if (x[i] > W - pad - r) { x[i] = W - pad - r; vx[i] = -Math.abs(vx[i]); }
        if (y[i] < pad + r) { y[i] = pad + r; vy[i] = Math.abs(vy[i]); } else if (y[i] > H - pad - r) { y[i] = H - pad - r; vy[i] = -Math.abs(vy[i]); }
        if (wall) {
          if (was[i] === 0 && x[i] > mid - half - r) { x[i] = mid - half - r; vx[i] = -Math.abs(vx[i]); } else if (was[i] === 1 && x[i] < mid + half + r) { x[i] = mid + half + r; vx[i] = Math.abs(vx[i]); }
        } else {
          const now = x[i] < mid ? 0 : 1;
          if (now !== was[i]) { if (i < nA) { if (now) toR++; else toL++; } was[i] = now; }
        }
      }
      const f = Math.min(3, Math.sqrt((N * V * V) / Math.max(ke, 1))), k = 1 + (f - 1) * Math.min(1, 4 * h);
      for (let i = 0; i < N; i++) { vx[i] *= k; vy[i] *= k; }
    }
    function tick(dt) {
      sub(dt / 2); sub(dt / 2);
      if (!wall) {
        since += dt; lift = Math.min(1, lift + dt * 3);
        evenFor = even() ? evenFor + dt : 0;
        if (!settled && since > 3 && evenFor > 1.5) settled = true;
      }
      if (cfg.tag) { trail.push(x[0], y[0]); if (trail.length > 240) trail.splice(0, 2); }
      shownAt += dt; if (shownAt > 0.12) { shownAt = 0; refresh(); }
    }
    const settle = (sec) => { if (still) { for (let k = 0, m = Math.round(sec * 60); k < m; k++) tick(1 / 60); refresh(); st.paint(); } };

    const w = el('div', 'pt');
    const st = stage(W, H, 'Two kinds of gas particle in a box with a partition down the middle', still);
    w.appendChild(st.wrap);
    const counts = el('div', 'pt-counts', '<span><b data-l></b> on the left</span><span><b data-r></b> on the right</span><span><b data-tr></b> crossed to the right</span><span><b data-tl></b> crossed to the left</span>');
    w.appendChild(counts);
    const out = { l: counts.querySelector('[data-l]'), r: counts.querySelector('[data-r]'), tr: counts.querySelector('[data-tr]'), tl: counts.querySelector('[data-tl]') };
    let go = null, chips = null;
    if (goal === 'predict') {
      w.appendChild(el('div', 'pt-lab', `Your prediction for the ${sideK ? 'right' : 'left'}`));
      chips = el('div', 'pt-row wrap', opts.map((v) => `<button type="button" class="pt-btn num" data-v="${v}" aria-pressed="false">${v}</button>`).join(''));
      chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Your prediction');
      chips.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-v]'); if (!b) return;
        pred = +b.dataset.v; chips.querySelectorAll('[data-v]').forEach((c) => { c.setAttribute('aria-pressed', String(c === b)); c.classList.remove('wrong', 'right'); });
        ctx.changed();
      });
      w.appendChild(chips);
    } else if (!fixed && !cfg.mixed) {
      const row = el('div', 'pt-row', '<button type="button" class="pt-btn" data-go></button>');
      go = row.querySelector('button');
      go.addEventListener('click', () => {
        if (wall) { remove(); settle(1.5); } else if (still && !settled) settle(3); else { rnd = rng((cfg.seed || 3) + ++runs * 17); setUp(); refresh(true); st.paint(); }
        ctx.changed();
      });
      w.appendChild(row);
    }
    const say = el('div', 'pt-say'); say.setAttribute('aria-live', 'polite');
    if (cfg.words === false || (fixed && cfg.words !== true)) say.hidden = true;
    w.appendChild(say); host.appendChild(w); ownKeys(w);

    function remove() { if (!wall) return; wall = false; since = 0; evenFor = 0; refresh(true); }
    let lastSay = '';
    function refresh() {
      const l = countLeft();
      const set = (node, v) => { const t = String(v); if (node.textContent !== t) node.textContent = t; };
      set(out.l, l); set(out.r, nA - l); set(out.tr, toR); set(out.tl, toL);
      if (go) { const t = wall ? 'Remove the partition' : still && !settled ? 'Let more time pass' : 'Start again'; if (go.textContent !== t) go.textContent = t; }
      let t;
      const more = Lc[0] === Rc[0] ? '' : Lc[0] > Rc[0] ? 'left' : 'right';
      if (wall) t = `The filled particles are a coloured gas. The open ones are air. The counts are for the coloured gas${more ? `, which is more concentrated on the ${more}` : ''}.`;
      else if (settled) t = 'The coloured particles are evenly spread. They are still moving and still crossing, about as many each way, so there is no net movement.';
      else if (toR + toL < 3) t = 'The partition is gone. Every particle keeps moving at random.';
      else if (toR !== toL) t = `More coloured particles have crossed to the ${toR > toL ? 'right' : 'left'} than to the ${toR > toL ? 'left' : 'right'}. That is a net movement from the region of higher concentration to the region of lower concentration.`;
      else t = 'Coloured particles are crossing both ways.';
      if (t !== lastSay) { lastSay = t; say.textContent = t; }
    }

    st.run(tick, (g, c) => {
      g.lineWidth = 2; g.strokeStyle = c.ink3; g.strokeRect(pad - 1, pad - 1, W - 2 * pad + 2, H - 2 * pad + 2);
      g.strokeStyle = c.line2; g.lineWidth = 1.2; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(mid, pad + 2); g.lineTo(mid, H - pad - 2); g.stroke(); g.setLineDash([]);
      if (lift < 1) { g.fillStyle = c.ink2; g.fillRect(mid - half, pad, 2 * half, (H - 2 * pad) * (1 - lift)); }
      if (cfg.tag && trail.length > 3) {
        g.strokeStyle = c.shu; g.lineWidth = 1.4; g.globalAlpha = 0.6; g.lineJoin = 'round';
        g.beginPath(); g.moveTo(trail[0], trail[1]); for (let k = 2; k < trail.length; k += 2) g.lineTo(trail[k], trail[k + 1]); g.stroke(); g.globalAlpha = 1;
      }
      if (still && (!wall || cfg.mixed)) {
        g.lineWidth = 1.6; g.lineCap = 'round'; g.globalAlpha = 0.5; g.strokeStyle = c.subj; g.beginPath();
        for (let i = 0; i < nA; i++) { const s = Math.hypot(vx[i], vy[i]) || 1; g.moveTo(x[i] - (vx[i] / s) * (r + 1), y[i] - (vy[i] / s) * (r + 1)); g.lineTo(x[i] - (vx[i] / s) * (r + 9), y[i] - (vy[i] / s) * (r + 9)); }
        g.stroke(); g.globalAlpha = 1;
      }
      g.lineWidth = 1.5; g.strokeStyle = c.ink3; g.fillStyle = c.paper; g.beginPath();
      for (let i = nA; i < N; i++) { g.moveTo(x[i] + r - 0.75, y[i]); g.arc(x[i], y[i], r - 0.75, 0, TAU); }
      g.fill(); g.stroke();
      g.fillStyle = c.subj; g.beginPath();
      for (let i = cfg.tag ? 1 : 0; i < nA; i++) { g.moveTo(x[i] + r, y[i]); g.arc(x[i], y[i], r, 0, TAU); }
      g.fill();
      if (cfg.tag) { g.fillStyle = c.shu; g.beginPath(); g.arc(x[0], y[0], r, 0, TAU); g.fill(); g.strokeStyle = c.shu; g.lineWidth = 1.5; g.beginPath(); g.arc(x[0], y[0], r + 3.5, 0, TAU); g.stroke(); }
    });
    setUp(); if (cfg.mixed) { for (let k = 0; k < 240; k++) { sub(1 / 120); sub(1 / 120); } toR = 0; toL = 0; }
    refresh(); st.play();

    return {
      ready: () => goal !== 'predict' || pred != null,
      check() {
        if (goal !== 'predict') return { ok: true };
        const ok = pred === expect, b = chips.querySelector(`[data-v="${pred}"]`);
        if (b) b.classList.add(ok ? 'right' : 'wrong');
        if (wall) { remove(); settle(14); }
        let msg = '';
        if (!ok) {
          if (pred === start) msg = 'That would mean no net movement at all. But more coloured particles start on one side, so more cross from that side than cross back. Watch the counts.';
          else if (pred === nA - start && start !== expect) msg = 'That would swap the two sides over. Once the sides are equal, as many particles cross one way as the other. Watch where the counts settle.';
          else msg = 'Watch where the counts settle. The net movement goes on only while one side has a higher concentration than the other.';
        }
        return { ok, msg };
      },
      retry() { if (chips) chips.querySelectorAll('.wrong').forEach((c) => { c.classList.remove('wrong'); c.setAttribute('aria-pressed', 'false'); }); pred = null; },
      reveal() {
        if (goal !== 'predict') return;
        pred = expect; chips.querySelectorAll('[data-v]').forEach((c) => { const hit = +c.dataset.v === expect; c.classList.remove('wrong'); c.classList.toggle('right', hit); c.setAttribute('aria-pressed', String(hit)); });
        if (wall) { remove(); settle(14); }
      },
      destroy() { st.destroy(); },
    };
  });

  /* ---------- expand: heating and cooling on a balance ----------
     cfg: kind 'solid' (a bar) | 'liquid' (a column in a narrow tube) | 'gas' (under a
     piston that is free to move); view 'particles' | 'bulk' | 'toggle' (solid only);
     goal 'shorter' | 'longer'. The change in size is exaggerated so that it can be seen.
     The number of particles and the balance reading never change. */
  S.widget('expand', (host, cfg, ctx) => {
    const kind = cfg.kind || 'solid';
    const free = !!(ctx.figure || ctx.free), fixed = !!cfg.static, still = fixed || S.reducedMotion();
    const goal = free || fixed ? null : cfg.goal || null;
    const LV = { solid: [0, 4, 1], liquid: [4, 7, 5], gas: [8, 11, 9] }[kind], lo = LV[0], hi = LV[1], first = LV[2];
    const WHAT = { solid: ['bar', 'Length', 'longer', 'shorter'], liquid: ['liquid', 'Level', 'higher', 'lower'], gas: ['gas', 'Volume', 'larger', 'smaller'] }[kind];
    const mass = cfg.mass || '250.0 g';
    let level = cfg.level != null ? cfg.level : first, touched = false, view = cfg.view !== 'bulk', lastUp = null;
    const W = 320, H = kind === 'solid' ? 112 : 164, base = H - 14;
    const rnd = rng(cfg.seed || 9);

    /* the bar: a lattice drawn directly. Each particle vibrates about its own site. */
    const r = 6.5, cols = 12, rows = 4, nBar = cols * rows, x0 = 30;
    const spacing = (L) => r * (2.3 + 0.09 * L), ampOf = (L) => r * (0.1 + 0.03 * L), lengthOf = (a) => (cols - 0.5) * a + 2 * r;
    const f1 = [], f2 = [], p1 = [], p2 = [], p3 = [], p4 = [];
    for (let i = 0; i < nBar; i++) { f1.push(22 + 12 * rnd()); f2.push(22 + 12 * rnd()); p1.push(rnd() * TAU); p2.push(rnd() * TAU); p3.push(rnd() * TAU); p4.push(rnd() * TAU); }
    let aNow = spacing(level), ampNow = ampOf(level), tt = 0;

    /* the liquid and the gas use the shared model */
    let M = null;
    const lidFor = (L) => base - (58 + 24 * (L - 8));
    if (kind === 'liquid') M = matter({ n: 40, r: 6, x0: 124, x1: 196, top: 6, bot: base, swell: 2.2, seed: cfg.seed || 21 });
    if (kind === 'gas') M = matter({ n: 16, r: 6, x0: 100, x1: 220, top: lidFor(level), bot: base, seed: cfg.seed || 23 });
    let mark = 0;
    if (M) { M.level = first; mark = kind === 'liquid' ? M.surf() : lidFor(first); M.level = level; M.place(M.phaseOf(level)); M.relax(0.8); }
    const count = M ? M.N : nBar;

    function tick(dt) {
      tt += dt;
      if (M) { if (kind === 'gas') M.aim.top = lidFor(level); M.step(dt); }
      else { const k = Math.min(1, dt * 5); aNow += (spacing(level) - aNow) * k; ampNow += (ampOf(level) - ampNow) * k; }
    }
    const settle = (sec) => { if (still) { for (let k = 0, m = Math.round(sec * 60); k < m; k++) tick(1 / 60); st.paint(); } };

    const w = el('div', 'pt');
    const st = stage(W, H, `A ${WHAT[0]} on a balance, shown as particles`, still);
    w.appendChild(st.wrap);
    const tiles = el('div', 'pt-tiles', `<div>${WHAT[1]}<b data-size></b></div><div data-pt>Particles<b>${count}</b></div><div>Balance<b>${mass}</b></div>`);
    w.appendChild(tiles);
    const sizeOut = tiles.querySelector('[data-size]'), ptTile = tiles.querySelector('[data-pt]');
    let heat = null, tog = null;
    if (!fixed) {
      heat = heatRow(lo, hi, false, (dv) => setLevel(level + dv)); w.appendChild(heat.row);
      if (cfg.view === 'toggle') {
        const row = el('div', 'pt-row', '<button type="button" class="pt-btn" data-tog></button>'); tog = row.querySelector('button');
        tog.addEventListener('click', () => { view = !view; refresh(); ctx.changed(); st.paint(); });
        w.appendChild(row);
      }
    }
    const say = el('div', 'pt-say'); say.setAttribute('aria-live', 'polite');
    if (cfg.words === false || (fixed && cfg.words !== true)) say.hidden = true;
    w.appendChild(say); host.appendChild(w); ownKeys(w);

    function setLevel(L) {
      L = clamp(L, lo, hi); if (L === level) return;
      lastUp = L > level; level = L; touched = true;
      if (M) M.setLevel(L);
      refresh(); ctx.changed(); settle(1.6);
    }
    const SAME = 'The same particles, the same size, the same mass.';
    function words() {
      if (lastUp == null) return kind === 'solid' ? 'A metal bar on a balance, with its left end against a stop. The dashed line marks where its right end is at the start.' : kind === 'liquid' ? 'A liquid in a narrow tube on a balance. The dashed line marks its level at the start.' : 'A gas on a balance, under a piston that is free to move. The dashed line marks where the piston is at the start.';
      if (kind === 'solid' && !view) return `${lastUp ? 'Hotter' : 'Cooler'}. The bar is ${lastUp ? 'longer' : 'shorter'} than it was. The balance reading has not changed.`;
      if (kind === 'solid') return lastUp ? `Hotter. The particles vibrate more vigorously and move slightly further apart, so the bar is longer. ${SAME}` : `Cooler. The particles vibrate less and move slightly closer together, so the bar is shorter. ${SAME}`;
      if (kind === 'liquid') return lastUp ? `Hotter. The particles move faster and slightly further apart, so the liquid takes up more space and its level rises. ${SAME}` : `Cooler. The particles move more slowly and slightly closer together, so the liquid takes up less space and its level falls. ${SAME}`;
      return lastUp ? `Hotter. The particles move faster and further apart, so the gas takes up more space and lifts the piston. ${SAME}` : `Cooler. The particles move more slowly and closer together, so the gas takes up less space and the piston sinks. ${SAME}`;
    }
    function refresh() {
      sizeOut.textContent = level === first ? 'as at the start' : level > first ? WHAT[2] : WHAT[3];
      ptTile.hidden = kind === 'solid' && !view;
      if (heat) heat.set(level);
      if (tog) tog.textContent = view ? 'Hide the particles' : 'Show the particles';
      say.textContent = words();
    }

    st.run(tick, (g, c) => {
      g.fillStyle = c.ink3; g.fillRect(14, base + 1, W - 28, 4); g.fillRect(W / 2 - 26, base + 5, 52, 5);   // the pan of the balance
      g.strokeStyle = c.ink2; g.lineWidth = 1.4; g.setLineDash([4, 4]);
      if (kind === 'solid') {
        const xs = x0 + lengthOf(spacing(first));
        g.beginPath(); g.moveTo(xs, 6); g.lineTo(xs, base); g.stroke(); g.setLineDash([]);
        g.fillStyle = c.ink3; g.fillRect(x0 - 9, base - 66, 8, 66);   // the stop
        if (!view) {
          const hgt = (rows - 1) * aNow * 0.866 + 2 * r;
          g.fillStyle = c.subj; g.beginPath(); g.roundRect ? g.roundRect(x0, base - hgt, lengthOf(aNow), hgt, 5) : g.rect(x0, base - hgt, lengthOf(aNow), hgt); g.fill();
          return;
        }
        const px = [], py = [];
        for (let i = 0; i < nBar; i++) {
          const row = (i / cols) | 0, colN = i % cols;
          px.push(x0 + r + (colN + (row % 2 ? 0.5 : 0)) * aNow); py.push(base - r - row * aNow * 0.866);
        }
        if (still) {
          g.fillStyle = c.subj; g.globalAlpha = 0.22; g.beginPath();
          for (let i = 0; i < nBar; i++) { const a = p1[i], k = ampNow * 2; g.moveTo(px[i] + Math.cos(a) * k + r, py[i] + Math.sin(a) * k); g.arc(px[i] + Math.cos(a) * k, py[i] + Math.sin(a) * k, r, 0, TAU); g.moveTo(px[i] - Math.cos(a) * k + r, py[i] - Math.sin(a) * k); g.arc(px[i] - Math.cos(a) * k, py[i] - Math.sin(a) * k, r, 0, TAU); }
          g.fill(); g.globalAlpha = 1;
        }
        g.fillStyle = c.subj; g.beginPath();
        for (let i = 0; i < nBar; i++) {
          const jx = still ? 0 : ampNow * (0.75 * Math.sin(f1[i] * tt + p1[i]) + 0.25 * Math.sin(2.3 * f1[i] * tt + p2[i]));
          const jy = still ? 0 : ampNow * (0.75 * Math.sin(f2[i] * tt + p3[i]) + 0.25 * Math.sin(1.9 * f2[i] * tt + p4[i]));
          g.moveTo(px[i] + jx + r, py[i] + jy); g.arc(px[i] + jx, py[i] + jy, r, 0, TAU);
        }
        g.fill();
        return;
      }
      const b = M.box;
      g.beginPath(); g.moveTo(b.x0 - 16, mark); g.lineTo(b.x1 + 16, mark); g.stroke(); g.setLineDash([]);
      g.strokeStyle = c.ink3; g.lineWidth = 2; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(b.x0 - 1, 4); g.lineTo(b.x0 - 1, b.bot + 1); g.lineTo(b.x1 + 1, b.bot + 1); g.lineTo(b.x1 + 1, 4); g.stroke();
      if (kind === 'gas') { g.fillStyle = c.ink3; g.fillRect(b.x0, b.top - 7, b.x1 - b.x0, 7); }
      dots(g, c, M, still);
    });
    refresh(); st.play();

    return {
      ready: () => !goal || touched,
      check() {
        if (!goal) return { ok: true };
        const want = goal === 'shorter' ? -1 : 1, now = Math.sign(level - first), ok = now === want;
        const verb = want < 0 ? 'contract' : 'expand', did = now < 0 ? 'contracted' : 'expanded';
        return { ok, msg: ok ? '' : now === 0 ? `The ${WHAT[0]} is the same size as at the start. To make it ${verb}, its particles must ${want < 0 ? 'lose' : 'gain'} energy.` : `The ${WHAT[0]} is now ${now > 0 ? WHAT[2] : WHAT[3]} than at the start, so it has ${did}. To make it ${verb}, its particles must ${want < 0 ? 'lose' : 'gain'} energy.` };
      },
      retry() {},
      reveal() { if (!goal) return; const L = goal === 'shorter' ? lo : hi; touched = true; if (Math.sign(level - first) !== (goal === 'shorter' ? -1 : 1)) { lastUp = L > level; level = L; if (M) M.setLevel(L); refresh(); settle(1.6); } },
      lock(on) { if (on && heat) heat.stop(); },
      destroy() { if (heat) heat.stop(); st.destroy(); },
    };
  });
})();
