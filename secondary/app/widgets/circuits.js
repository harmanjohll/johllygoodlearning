/* =========================================================
   Secondary Studio: circuit widgets (physics: electrical systems)
   circuit  a circuit diagram in the standard symbols, on one of two
            layouts: 'series', a single loop, or 'parallel', a ladder
            with two branches. Gaps can be filled from a choice of
            parts, switches opened and closed, cells added, a variable
            resistor turned, an ammeter moved along the wire and a
            voltmeter placed across any part. The meters read what the
            circuit would give, lamps glow with the power they take,
            and with `flow` dots of charge move round at a speed that
            follows the current.
   symbols  the circuit symbols, named or lettered.

   Model: each cell gives 1.5 V and has no resistance of its own. A
   lamp is a fixed 6 Ω (a real filament's resistance rises as it
   heats, and the topic file says so); wires, ammeters and closed
   switches 0 Ω; a voltmeter 1 000 000 Ω, so almost no current passes
   through it. With less than 0.5 Ω in the whole circuit it is a short
   circuit and the current is shown as very large. A lamp is lit from
   1% of the power it takes on 3.0 V (1.5 W).
   Slots: series 'tl' (top left), 'r' (right), 'br' (bottom right),
   'bl' (bottom left), 'l' (left); parallel 'm' (beside the cell),
   'a1', 'a2' (the upper branch), 'b1', 'b2' (the lower branch).
   Parts: 'wire', 'gap', 'lamp', 'blown', 'sw' (open), 'swc' (closed),
   'res:10' (a fixed resistor of 10 Ω), 'var', 'amm', 'volt'.
   Uses the helpers forces.js shares as Studio.fc.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const { f, rows, stageOf, stepper } = S.fc;
  const CELL = 1.5, LAMP = 6, VOLT = 1e6, SHORT = 0.5, PREF = 1.5;
  const nb = (t) => String(t).replace(/(\d) (V|A|Ω)(?![a-z])/g, '$1 $2');
  const sv = (v) => v.toFixed(1);

  S.css('circuits', `
.fc-svg .ck-w{fill:none;stroke:var(--ink2);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .ck-p{fill:none;stroke:var(--ink);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .ck-pf{fill:var(--paper);stroke:var(--ink);stroke-width:1.7}
.fc-svg .ck-thick{stroke:var(--ink);stroke-width:5;stroke-linecap:butt}
.fc-svg .ck-thin{stroke:var(--ink);stroke-width:1.8}
.fc-svg .ck-term{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.fc-svg .ck-jn{fill:var(--ink)}
.fc-svg .ck-glow{fill:color-mix(in srgb,var(--chemistry) 60%,var(--paper))}
.fc-svg .ck-slot{fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:4 3}
.fc-svg .ck-slot.on{stroke:var(--subj);stroke-width:2.2;stroke-dasharray:none}
.fc-svg .ck-sock{fill:var(--paper);stroke:var(--subj);stroke-width:1.8}
.fc-svg .ck-dot{fill:var(--subj)}
.fc-svg .ck-chev{fill:none;stroke:var(--subj);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .ck-hit{fill:transparent;cursor:pointer;outline:none}
.fc-svg .ck-hit:focus-visible{stroke:var(--subj);stroke-width:2}
.fc-svg text.ck-m{font:600 14px var(--text);fill:var(--ink)}
.fc-svg text.ck-r{font:500 12.5px var(--mono);fill:var(--ink)}
.fc-svg text.ck-r,.fc-svg text.ck-n{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.fc-svg text.ck-n{font:600 13px var(--text);fill:var(--ink)}
.ck-lab{font:600 13px var(--text);color:var(--ink2);align-self:center}
.ck-sym{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;width:100%;max-width:520px}
.ck-sym>div{border:1px solid var(--line);border-radius:10px;background:var(--paper);padding:6px 4px 8px;text-align:center;font:500 13.5px var(--text);color:var(--ink);line-height:1.25}
.ck-sym svg{width:100%;height:auto;display:block}
.ck-sym b{font:600 16px var(--text)}
`);

  /* ---------- parts ---------- */
  const kind = (p) => String(p).split(':')[0];
  const rval = (p) => +(String(p).split(':')[1] || 10);
  const isSw = (p) => p === 'sw' || p === 'swc';
  /** Resistance of a part, in ohms (Infinity for a break). */
  function ohms(p, varR) {
    switch (kind(p)) {
      case 'wire': case 'amm': case 'swc': return 0;
      case 'gap': case 'sw': case 'blown': return Infinity;
      case 'lamp': return LAMP;
      case 'res': return rval(p);
      case 'var': return varR;
      case 'volt': return VOLT;
      default: return 0;
    }
  }
  const NAMES = { wire: 'wire', gap: 'gap', res: 'resistor', lamp: 'lamp', blown: 'broken lamp', sw: 'switch', swc: 'switch', var: 'variable resistor', amm: 'ammeter', volt: 'voltmeter' };
  const nameOf = (p) => (kind(p) === 'res' ? `${rval(p)} Ω resistor` : NAMES[kind(p)]);
  const CHOICE = { wire: 'Wire', gap: 'Leave a gap', lamp: 'Lamp', sw: 'Switch', swc: 'Switch', var: 'Variable resistor', amm: 'Ammeter', volt: 'Voltmeter', blown: 'Broken lamp' };
  const chipOf = (p) => (kind(p) === 'res' ? `${rval(p)} Ω resistor` : CHOICE[kind(p)]);

  /* ---------- layouts ---------- */
  const LAY = {
    series: { W: 340, H: 230, X1: 60, X2: 280, Y1: 58, Y2: 182, cx: 198,
      slots: { tl: { x: 116, y: 58, o: 'h', side: 'top' }, r: { x: 280, y: 120, o: 'v', side: 'right' }, br: { x: 222, y: 182, o: 'h', side: 'bottom' }, bl: { x: 118, y: 182, o: 'h', side: 'bottom' }, l: { x: 60, y: 120, o: 'v', side: 'left' } } },
    parallel: { W: 340, H: 250, X1: 60, X2: 280, Y0: 50, YA: 128, YB: 206, cx: 206,
      slots: { m: { x: 112, y: 50, o: 'h', side: 'top' }, a1: { x: 132, y: 128, o: 'h', side: 'above' }, a2: { x: 212, y: 128, o: 'h', side: 'above' }, b1: { x: 132, y: 206, o: 'h', side: 'bottom' }, b2: { x: 212, y: 206, o: 'h', side: 'bottom' } } },
  };
  const HALF = 22;
  const cellHalf = (n) => (n * 6 + (n - 1) * 10) / 2 + 6;

  /** Solve a circuit: currents through every slot, the lamps' powers, and a function for the p.d. across a part. */
  function solve(layout, parts, cells, varR) {
    const V = CELL * cells, R = (k) => ohms(parts[k] || 'wire', varR);
    const out = { V, I: {}, short: false, total: 0 };
    if (layout === 'series') {
      const keys = Object.keys(LAY.series.slots);
      const Rt = keys.reduce((s, k) => s + R(k), 0);
      let I = 0;
      if (Rt === Infinity) I = 0; else if (Rt < SHORT) { I = Infinity; out.short = true; } else I = V / Rt;
      keys.forEach((k) => { out.I[k] = I; });
      out.total = I; out.Rt = Rt;
      const breaks = keys.filter((k) => R(k) === Infinity);
      out.vAcross = (k) => {
        if (k === 'cell') return V;
        if (I === Infinity) return 0;
        if (I > 0) return I * R(k);
        return breaks.length === 1 && breaks[0] === k ? V : 0;
      };
      out.segI = { main: I };
      return out;
    }
    const Rm = R('m'), Ra = R('a1') + R('a2'), Rb = R('b1') + R('b2');
    const par = (a, b) => (a === Infinity ? b : b === Infinity ? a : a + b === 0 ? 0 : (a * b) / (a + b));
    const Rp = Ra === Infinity && Rb === Infinity ? Infinity : par(Ra, Rb), Rt = Rm + Rp;
    let I = 0, Vp = 0, Ia = 0, Ib = 0;
    if (Rt === Infinity) { I = 0; Vp = Rm === Infinity ? 0 : (Rp === Infinity ? V : 0); }
    else if (Rt < SHORT) { I = Infinity; out.short = true; Vp = 0; }
    else { I = V / Rt; Vp = I * Rp; }
    if (I > 0) {
      if (Ra < 1e-9 && Rb < 1e-9) { Ia = Ib = I / 2; }
      else if (Ra < 1e-9) { Ib = 0; Ia = I; }
      else if (Rb < 1e-9) { Ia = 0; Ib = I; }
      else { Ia = Ra === Infinity ? 0 : Vp / Ra; Ib = Rb === Infinity ? 0 : Vp / Rb; }
    }
    out.I = { m: I, a1: Ia, a2: Ia, b1: Ib, b2: Ib };
    out.total = I; out.Rt = Rt;
    const br = (k) => (k[0] === 'a' ? ['a1', 'a2'] : ['b1', 'b2']);
    out.vAcross = (k) => {
      if (k === 'cell') return V;
      if (I === Infinity) return 0;
      if (k === 'm') return I > 0 ? I * Rm : (Rm === Infinity && Rp !== Infinity ? V : 0);
      const Ik = out.I[k];
      if (Ik > 0) return Ik * R(k);
      const b = br(k).filter((j) => R(j) === Infinity);
      return b.length === 1 && b[0] === k ? Vp : 0;
    };
    out.segI = { main: I, a: Ia, b: Ib };
    return out;
  }
  S.circuitSolve = solve;
  const lampU = (I) => (I === Infinity ? 0 : (I * I * LAMP) / PREF);
  const glowWord = (u) => (u < 0.01 ? 'off' : u < 0.12 ? 'very dim' : u < 0.45 ? 'dim' : u < 1.6 ? 'bright' : 'very bright');
  const amps = (I) => (I === Infinity ? 'very large' : `${I.toFixed(2)} A`);

  /* ---------- drawing one part, horizontal, centred on (0, 0) ---------- */
  function partSVG(p, ctx) {
    const h = HALF, t = kind(p);
    const leads = (a) => `<path class="ck-w" d="M${-h} 0H${-a}M${a} 0H${h}"/>`;
    switch (t) {
      case 'gap': return `<circle class="ck-term" cx="${-h}" cy="0" r="3"/><circle class="ck-term" cx="${h}" cy="0" r="3"/>`;
      case 'lamp': case 'blown': {
        const u = t === 'lamp' ? clamp(Math.sqrt(lampU(ctx.I)), 0, 1.3) : 0;
        let g = leads(11);
        if (u > 0.1) g += `<circle class="ck-glow" r="${f(13 + 7 * Math.min(u, 1.2))}" style="opacity:${f(0.3 + 0.55 * Math.min(u, 1))}"/>`;
        g += `<circle class="ck-pf" r="11"/>`;
        g += t === 'lamp' ? `<path class="ck-p" d="M-7.8 -7.8L7.8 7.8M-7.8 7.8L7.8 -7.8"/>` : `<path class="ck-p" d="M-7.8 -7.8L-1.5 -1.5M1.5 1.5L7.8 7.8M-7.8 7.8L7.8 -7.8"/>`;
        return g;
      }
      case 'sw': case 'swc':
        return leads(14) + `<circle class="ck-term" cx="-14" cy="0" r="2.6"/><circle class="ck-term" cx="14" cy="0" r="2.6"/>` + (t === 'swc' ? `<path class="ck-p" d="M-12 0L12 0"/>` : `<path class="ck-p" d="M-12 -1L11 -13"/>`);
      case 'res': return leads(15) + `<rect class="ck-pf" x="-15" y="-6.5" width="30" height="13"/>`;
      case 'var': return leads(15) + `<rect class="ck-pf" x="-15" y="-6.5" width="30" height="13"/><path class="ck-p" d="M-17 11L14 -9"/><path class="ck-p" d="M8 -10.5L15 -9.6L12 -3.4" />`;
      case 'amm': case 'volt': return leads(12) + `<circle class="ck-pf" r="12"/><text class="ck-m" x="0" y="5" text-anchor="middle"${ctx.rot ? ' transform="rotate(-90)"' : ''}>${t === 'amm' ? 'A' : 'V'}</text>`;
      default: return '';
    }
  }
  function cellSVG(n) {
    const w = n * 6 + (n - 1) * 10, x0 = -w / 2;
    let g = `<path class="ck-w" d="M${-cellHalf(n)} 0H${x0}M${x0 + w} 0H${cellHalf(n)}"/>`;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 16;
      g += `<line class="ck-thin" x1="${x}" y1="-14" x2="${x}" y2="14"/><line class="ck-thick" x1="${x + 6}" y1="-7" x2="${x + 6}" y2="7"/>`;
      if (i < n - 1) g += `<path class="ck-w" d="M${x + 6} 0H${x + 16}"/>`;
    }
    return g;
  }
  S.circuitArt = { cellSVG: (n) => cellSVG(n), cellHalf: (n) => cellHalf(n) };

  /* ---------- circuit ---------- */
  S.widget('circuit', (host, cfg, ctx) => {
    const layout = cfg.layout === 'parallel' ? 'parallel' : 'series', L = LAY[layout];
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const parts = {}; Object.keys(L.slots).forEach((k) => { parts[k] = (cfg.parts && cfg.parts[k]) || 'wire'; });
    const names = cfg.names || {}, hideA = cfg.hideA || [];
    let cells = cfg.cells || 2, varR = cfg.var != null ? cfg.var : 10, vAt = cfg.v || null;
    const edit = fixed ? [] : (cfg.edit || []), choices = cfg.choices || ['wire', 'gap'];
    const moveA = !fixed && !!cfg.moveA, moveV = !fixed && !!cfg.moveV, toggle = !fixed && cfg.toggle !== false;
    let sel = edit.length === 1 ? edit[0] : null, frozen = fixed, said = '', raf = 0;
    const seenA = new Set(), seenV = new Set();
    const ammAt = () => Object.keys(parts).filter((k) => parts[k] === 'amm');
    ammAt().forEach((k) => seenA.add(k)); if (vAt) seenV.add(vAt);
    const motion = !S.reducedMotion(), flow = !!cfg.flow;
    const start = solve(layout, parts, cells, varR);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, L.W, L.H, 'A circuit diagram');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, cstep = null, vstep = null;
    if (edit.length) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || frozen || !sel) return; setPart(sel, b.dataset.c); });
    }
    if (!fixed && cfg.cellsCtl) {
      const [lo, hi] = cfg.cellsCtl;
      cstep = stepper(w, { label: 'Cells in the battery', fmt: (v) => String(v), min: lo, max: hi, step: 1, value: cells, minus: 'One cell fewer', plus: 'One more cell', onChange: (v) => { cells = v; said = `${v === 1 ? 'One cell' : `${v} cells`} in series: ${sv(CELL * v)} V.`; after(); } });
    }
    const hasVar = () => Object.values(parts).includes('var');
    if (!fixed && (hasVar() || choices.includes('var'))) {
      vstep = stepper(w, { label: 'Variable resistor', fmt: (v) => `${v} Ω`, min: 0, max: cfg.varMax || 30, step: cfg.varStep || 1, value: varR, minus: 'Less resistance', plus: 'More resistance', onChange: (v) => { varR = v; said = ''; after(); } });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);

    const label = (k) => (k === 'cell' ? (cells > 1 ? 'the battery' : 'the cell') : names[k] ? `${nameOf(parts[k]).replace(/^(\d+ Ω )?/, '$1')} ${names[k]}` : `the ${nameOf(parts[k])}`);
    function setPart(k, p) {
      if (parts[k] === p) return;
      const was = parts[k]; parts[k] = p;
      if (vAt === k && (p === 'wire')) vAt = null;
      said = p === 'gap' ? `The ${nameOf(was)} is taken out, leaving a gap.` : `A ${nameOf(p)} goes in${was !== 'wire' && was !== 'gap' ? ` in place of the ${nameOf(was)}` : ''}.`;
      after();
    }
    function tap(k) {
      if (frozen) return;
      if (moveA && k !== 'cell' && parts[k] === 'wire' && ammAt().length) {
        const from = ammAt()[0]; parts[from] = 'wire'; parts[k] = 'amm'; seenA.add(k);
        said = 'The ammeter is moved: it is still in series, so all the current at that point passes through it.'; after(); return;
      }
      if (moveV && (k === 'cell' || (parts[k] !== 'wire' && parts[k] !== 'amm'))) {
        vAt = k; seenV.add(k); said = `The voltmeter is connected across ${label(k)}, in parallel with it.`; after(); return;
      }
      if (k !== 'cell' && isSw(parts[k]) && toggle) {
        parts[k] = parts[k] === 'sw' ? 'swc' : 'sw';
        said = parts[k] === 'swc' ? `The switch${names[k] ? ' ' + names[k] : ''} is closed.` : `The switch${names[k] ? ' ' + names[k] : ''} is opened, breaking the circuit there.`;
        if (edit.includes(k)) sel = k;
        after(); return;
      }
      if (edit.includes(k)) { sel = k; paint(); }
    }
    function after() { paint(); ctx.changed(); }

    /** Where a slot's label goes, and where a voltmeter across it sits. */
    const labelAt = (s) => ({ top: [s.x, s.y - 27, 'middle'], bottom: [s.x, s.y + 35, 'middle'], above: [s.x, s.y - 26, 'middle'], right: [s.x - 27, s.y + 4, 'end'], left: [s.x + 27, s.y + 4, 'start'] }[s.side]);
    const meterOff = (side) => ({ top: [0, 44], bottom: [0, -44], above: [0, 40], right: [38, 0], left: [-38, 0] }[side]);

    function wires() {
      const edges = layout === 'series'
        ? [[[L.X1, L.Y1], [L.X2, L.Y1], ['tl', 'cell']], [[L.X2, L.Y1], [L.X2, L.Y2], ['r']], [[L.X1, L.Y2], [L.X2, L.Y2], ['bl', 'br']], [[L.X1, L.Y1], [L.X1, L.Y2], ['l']]]
        : [[[L.X1, L.Y0], [L.X2, L.Y0], ['m', 'cell']], [[L.X1, L.Y0], [L.X1, L.YB], []], [[L.X2, L.Y0], [L.X2, L.YB], []], [[L.X1, L.YA], [L.X2, L.YA], ['a1', 'a2']], [[L.X1, L.YB], [L.X2, L.YB], ['b1', 'b2']]];
      let d = '';
      edges.forEach(([a, b, items]) => {
        const hor = a[1] === b[1], lo = hor ? a[0] : a[1], hi = hor ? b[0] : b[1];
        const gaps = items.map((k) => {
          if (k === 'cell') return [L.cx - cellHalf(cells), L.cx + cellHalf(cells)];
          const s = L.slots[k]; if (parts[k] === 'wire') return null;
          const c = hor ? s.x : s.y; return [c - HALF, c + HALF];
        }).filter(Boolean).sort((p, q) => p[0] - q[0]);
        let at = lo;
        gaps.concat([[hi, hi]]).forEach(([g0, g1]) => { if (g0 > at) d += hor ? `M${at} ${a[1]}H${g0}` : `M${a[0]} ${at}V${g0}`; at = Math.max(at, g1); });
      });
      let g = `<path class="ck-w" d="${d}"/>`;
      if (layout === 'parallel') g += `<circle class="ck-jn" cx="${L.X1}" cy="${L.YA}" r="3.2"/><circle class="ck-jn" cx="${L.X2}" cy="${L.YA}" r="3.2"/>`;
      return g;
    }

    function segments(sol) {
      const ch = cellHalf(cells);
      if (layout === 'series') {
        const I = sol.segI.main, P = [[L.cx - ch, L.Y1], [L.X1, L.Y1], [L.X1, L.Y2], [L.X2, L.Y2], [L.X2, L.Y1], [L.cx + ch, L.Y1]];
        return P.slice(1).map((q, i) => ({ a: P[i], b: q, I }));
      }
      const { main, a, b } = sol.segI;
      return [
        { a: [L.cx - ch, L.Y0], b: [L.X1, L.Y0], I: main }, { a: [L.X1, L.Y0], b: [L.X1, L.YA], I: main }, { a: [L.X1, L.YA], b: [L.X1, L.YB], I: b },
        { a: [L.X1, L.YA], b: [L.X2, L.YA], I: a }, { a: [L.X1, L.YB], b: [L.X2, L.YB], I: b }, { a: [L.X2, L.YB], b: [L.X2, L.YA], I: b },
        { a: [L.X2, L.YA], b: [L.X2, L.Y0], I: main }, { a: [L.X2, L.Y0], b: [L.cx + ch, L.Y0], I: main },
      ];
    }
    let segs = [];
    function drawFlow(t) {
      const g = stage.svg.querySelector('.ck-flow'); if (!g) return;
      let s = '';
      segs.forEach(({ a, b, I }) => {
        if (!(I > 1e-4)) return;
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
        const v = I === Infinity ? 150 : clamp(64 * I, 6, 150), sp = 20, off = motion ? ((t / 1000) * v) % sp : sp / 2;
        for (let d = off; d < len - 2; d += sp) s += `<circle class="ck-dot" cx="${f(a[0] + ux * d)}" cy="${f(a[1] + uy * d)}" r="2.3"/>`;
        if (len > 40) { const mx = a[0] + ux * len * 0.5, my = a[1] + uy * len * 0.5, px = -uy, py = ux; s += `<path class="ck-chev" d="M${f(mx - ux * 5 + px * 5)} ${f(my - uy * 5 + py * 5)}L${f(mx + ux * 2)} ${f(my + uy * 2)}L${f(mx - ux * 5 - px * 5)} ${f(my - uy * 5 - py * 5)}" transform="translate(${f(px * 9)} ${f(py * 9)})"/>`; }
      });
      g.innerHTML = s;
    }
    function loop(t) { if (!host.isConnected) return; drawFlow(t); raf = requestAnimationFrame(loop); }

    function svg(sol) {
      let g = wires();
      // the battery
      g += `<g transform="translate(${L.cx} ${layout === 'series' ? L.Y1 : L.Y0})">${cellSVG(cells)}</g>`;
      const cy = layout === 'series' ? L.Y1 : L.Y0, x0 = L.cx - (cells * 6 + (cells - 1) * 10) / 2;
      g += `<text class="ck-n" x="${f(x0 - 8)}" y="${cy - 6}" text-anchor="middle" style="font-size:12px">+</text>`;
      g += `<text class="ck-r" x="${L.cx}" y="${cy - 21}" text-anchor="middle">${sv(sol.V)} V</text>`;
      // parts
      Object.entries(L.slots).forEach(([k, s]) => {
        const p = parts[k], rot = s.o === 'v';
        if (p !== 'wire') g += `<g transform="translate(${s.x} ${s.y})${rot ? ' rotate(90)' : ''}">${partSVG(p, { I: sol.I[k], rot })}</g>`;
        const [lx, ly, an] = labelAt(s);
        let lab = '';
        if (kind(p) === 'res') lab = `${rval(p)} Ω`;
        else if (p === 'var') lab = `${varR} Ω`;
        else if (p === 'amm') lab = hideA.includes(k) ? '?' : amps(sol.I[k]);
        else if (p === 'volt') lab = `${sol.vAcross(k).toFixed(2)} V`;
        if (names[k] && p !== 'wire' && p !== 'gap') lab = names[k] + (lab ? `  ${lab}` : '');
        if (lab) g += `<text class="${p === 'amm' || p === 'volt' || kind(p) === 'res' || p === 'var' ? 'ck-r' : 'ck-n'}" x="${lx}" y="${ly}" text-anchor="${an}">${lab}</text>`;
        if (edit.includes(k)) { const wv = rot ? 46 : 58, hv = rot ? 58 : 46; g += `<rect class="ck-slot${sel === k ? ' on' : ''}" x="${s.x - wv / 2}" y="${s.y - hv / 2}" width="${wv}" height="${hv}" rx="8"/>`; }
        if (moveA && p === 'wire' && ammAt().length) g += `<circle class="ck-sock" cx="${s.x}" cy="${s.y}" r="5"/>`;
      });
      // the voltmeter across a part
      if (vAt) {
        const s = vAt === 'cell' ? { x: L.cx, y: cy, o: 'h', side: 'top' } : L.slots[vAt], h = vAt === 'cell' ? cellHalf(cells) : HALF;
        const [dx, dy] = meterOff(s.side), mx = s.x + dx, my = s.y + dy, e = h + 5;
        let d;
        if (s.o === 'v') d = `M${s.x} ${s.y - e}H${mx}V${my - 12}M${mx} ${my + 12}V${s.y + e}H${s.x}`;
        else d = `M${s.x - e} ${s.y}V${my}H${mx - 12}M${mx + 12} ${my}H${s.x + e}V${s.y}`;
        g += `<path class="ck-w" d="${d}"/><circle class="ck-jn" cx="${s.o === 'v' ? s.x : s.x - e}" cy="${s.o === 'v' ? s.y - e : s.y}" r="3"/><circle class="ck-jn" cx="${s.o === 'v' ? s.x : s.x + e}" cy="${s.o === 'v' ? s.y + e : s.y}" r="3"/>`;
        g += `<circle class="ck-pf" cx="${mx}" cy="${my}" r="12"/><text class="ck-m" x="${mx}" y="${my + 5}" text-anchor="middle">V</text>`;
        const vr = `${sol.vAcross(vAt).toFixed(2)} V`;
        // the reading sits below the meter where there is room inside the loop, otherwise beside its lead
        let rx = mx, ry = my + 29, ra = 'middle';
        if (s.o === 'v') { rx = s.side === 'right' ? L.W - 3 : 3; ry = s.y + e + 17; ra = s.side === 'right' ? 'end' : 'start'; }
        else if (vAt !== 'cell') {
          ry = my + 4; rx = s.x + e + 6; ra = 'start';
          if (rx + 48 > L.X2 - 6) { rx = s.x - e - 6; ra = 'end'; }
        }
        g += `<text class="ck-r" x="${rx}" y="${ry}" text-anchor="${ra}">${vr}</text>`;
      }
      g += '<g class="ck-flow"></g>';
      // tap targets
      if (!frozen) {
        const tg = [];
        Object.entries(L.slots).forEach(([k, s]) => {
          const p = parts[k];
          const live = edit.includes(k) || (toggle && isSw(p)) || (moveA && p === 'wire' && ammAt().length) || (moveV && p !== 'wire' && p !== 'amm');
          if (!live) return;
          const wv = s.o === 'v' ? 46 : 58, hv = s.o === 'v' ? 58 : 46;
          const what = moveA && p === 'wire' ? 'Move the ammeter here' : moveV && p !== 'wire' ? `Put the voltmeter across ${label(k)}` : isSw(p) && toggle ? (p === 'sw' ? 'Close the switch' : 'Open the switch') : `Choose what goes here, now ${nameOf(p)}`;
          tg.push(`<rect class="ck-hit" data-k="${k}" tabindex="0" role="button" aria-label="${what}" x="${s.x - wv / 2}" y="${s.y - hv / 2}" width="${wv}" height="${hv}" rx="8"/>`);
        });
        if (moveV) { const ch = cellHalf(cells); tg.push(`<rect class="ck-hit" data-k="cell" tabindex="0" role="button" aria-label="Put the voltmeter across ${label('cell')}" x="${L.cx - ch - 4}" y="${cy - 22}" width="${2 * ch + 8}" height="44" rx="8"/>`); }
        g += tg.join('');
      }
      return g;
    }

    function verdict(sol) {
      if (sol.short) return 'Short circuit: with almost no resistance in the circuit, a very large current flows. The wires and the battery would quickly become hot.';
      const volt = Object.keys(parts).find((k) => parts[k] === 'volt');
      if (volt && sol.total < 0.001) return 'The voltmeter is in series. Its very large resistance lets almost no current through, so nothing else works.';
      if (sol.total === 0) {
        const br = Object.keys(parts).filter((k) => ohms(parts[k], varR) === Infinity);
        return `There is a break in the circuit${br.length === 1 ? ` at the ${nameOf(parts[br[0]])}` : ''}, so no current flows anywhere in it.`;
      }
      if (layout === 'parallel') {
        const off = ['a', 'b'].filter((b) => !(sol.I[b + '1'] > 1e-4));
        if (off.length === 1) return `The ${off[0] === 'a' ? 'upper' : 'lower'} branch is broken, but current still flows through the other: ${amps(sol.total)} from the battery.`;
        return `The current from the battery, ${amps(sol.total)}, divides between the two branches and joins again.`;
      }
      return `The circuit is complete, so current flows all the way round it: ${amps(sol.total)}.`;
    }

    function paint() {
      const sol = solve(layout, parts, cells, varR);
      stage.svg.innerHTML = svg(sol);
      segs = flow ? segments(sol) : [];
      if (flow) drawFlow(performance.now());
      const lamps = Object.keys(parts).filter((k) => parts[k] === 'lamp' || parts[k] === 'blown');
      stage.svg.setAttribute('aria-label', `A circuit diagram: a battery of ${cells} cell${cells > 1 ? 's' : ''}, ${sv(sol.V)} volts, with ${Object.keys(parts).filter((k) => parts[k] !== 'wire').map((k) => (names[k] ? `${nameOf(parts[k])} ${names[k]}` : `a ${nameOf(parts[k])}`) + (isSw(parts[k]) ? (parts[k] === 'swc' ? ' closed' : ' open') : '')).join(', ') || 'only wires'}${layout === 'parallel' ? ', in a main wire and two branches' : ', in one loop'}. ${verdict(sol)}`);
      const r = [[cells > 1 ? 'Battery' : 'Cell', nb(`${sv(sol.V)} V`)]];
      const am = ammAt();
      am.forEach((k, i) => r.push([am.length > 1 ? `Ammeter ${names[k] || i + 1}` : 'Ammeter', hideA.includes(k) ? '?' : nb(amps(sol.I[k]))]));
      Object.keys(parts).filter((k) => parts[k] === 'volt').forEach((k) => r.push(['Voltmeter, in series', nb(`${sol.vAcross(k).toFixed(2)} V`)]));
      if (vAt) r.push([`Voltmeter across ${label(vAt)}`, nb(`${sol.vAcross(vAt).toFixed(2)} V`)]);
      if (lamps.length && lamps.length <= 3) lamps.forEach((k) => r.push([names[k] ? `Lamp ${names[k]}` : (lamps.length > 1 ? 'A lamp' : 'Lamp'), parts[k] === 'blown' ? 'broken' : glowWord(lampU(sol.I[k])), true]));
      if (cfg.showR && sol.Rt !== Infinity) r.push(['Resistance in the circuit', nb(`${+sol.Rt.toFixed(1)} Ω`)]);
      read.innerHTML = rows(r);
      if (chips) {
        chips.innerHTML = sel ? `<span class="ck-lab">Put in:</span>` + choices.map((c) => `<button class="fc-chip" type="button" data-c="${c}" aria-pressed="${(parts[sel] === c || (isSw(c) && isSw(parts[sel])))}"${frozen ? ' disabled' : ''}>${chipOf(c)}</button>`).join('') : '<span class="ck-lab">Tap a dashed box to choose a part for it.</span>';
      }
      if (cstep) cstep.lock(frozen);
      if (vstep) { vstep.lock(frozen); vstep.set(varR); }
      note.textContent = nb(said ? `${said} ${verdict(sol)}` : verdict(sol));
    }
    stage.svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-k]'); if (t) tap(t.dataset.k); });
    stage.svg.addEventListener('keydown', (ev) => {
      const t = ev.target.closest('[data-k]'); if (!t || (ev.key !== 'Enter' && ev.key !== ' ')) return;
      ev.preventDefault(); const k = t.dataset.k; tap(k);
      const again = stage.svg.querySelector(`[data-k="${k}"]`); if (again) again.focus();
    });
    paint();
    if (flow && motion) raf = requestAnimationFrame(loop);

    /* ---------- the task ---------- */
    const count = (t) => Object.values(parts).filter((p) => kind(p) === t || (t === 'sw' && isSw(p))).length;
    function check() {
      if (!goal) return { ok: true };
      const sol = solve(layout, parts, cells, varR);
      if (goal.need) {
        const miss = Object.entries(goal.need).filter(([t, n]) => count(t) !== n);
        if (miss.length) return { ok: false, msg: `The circuit needs ${Object.entries(goal.need).map(([t, n]) => `${n === 1 ? 'one' : n === 2 ? 'two' : n} ${t === 'sw' ? 'switch' : NAMES[t] || t}${n > 1 ? (t === 'sw' ? 'es' : 's') : ''}`).join(' and ')}.` };
      }
      const lit = (k) => parts[k] === 'lamp' && lampU(sol.I[k]) >= 0.01;
      if (goal.on) { const k = goal.on.find((j) => !lit(j)); if (k) return { ok: false, msg: `${names[k] ? `Lamp ${names[k]} is` : 'The lamp is'} still off. Is there a complete loop through it, from one end of the battery to the other?` }; }
      if (goal.off) { const k = goal.off.find((j) => lit(j)); if (k) return { ok: false, msg: `${names[k] ? `Lamp ${names[k]} is` : 'The lamp is'} still lit. Which switch is in the same path as it, and no other lamp's?` }; }
      if (goal.allOn) { const k = Object.keys(parts).find((j) => parts[j] === 'lamp' && !lit(j)); if (k) return { ok: false, msg: 'A lamp is still off. Is every part in one unbroken loop?' }; }
      if (goal.closed && Object.values(parts).some((p) => p === 'sw')) return { ok: false, msg: 'A switch is still open, so the circuit is broken there.' };
      if (goal.amps) {
        const a = goal.amps, I = sol.total;
        if (a.value != null && !(Math.abs(I - a.value) <= (a.tol || 0.005))) return { ok: false, msg: `The ammeter reads ${amps(I)}, not ${a.value.toFixed(2)} A. ${I > a.value ? 'The current is too large: what would make it smaller?' : 'The current is too small: what would make it larger?'}` };
        if (a.lt != null && !(I < a.lt - 1e-6)) return { ok: false, msg: `The current is ${amps(I)}, no smaller than before.` };
        if (a.gt != null && !(I > a.gt + 1e-6)) return { ok: false, msg: `The current is ${amps(I)}, no larger than before.` };
        if (a.min && !(I <= a.min + 1e-6)) return { ok: false, msg: `The ammeter reads ${amps(I)}. Another choice gives a smaller current.` };
      }
      if (goal.seenA && seenA.size < goal.seenA) { const n = goal.seenA - seenA.size; return { ok: false, msg: `Move the ammeter to ${n === 1 ? 'one more place' : `${n} more places`} in the circuit, and compare the readings.` }; }
      if (goal.seenV) { const miss = goal.seenV.find((t) => ![...seenV].some((k) => (t === 'cell' ? k === 'cell' : k !== 'cell' && kind(parts[k]) === t))); if (miss) return { ok: false, msg: `Now connect the voltmeter across ${miss === 'cell' ? label('cell') : `a ${NAMES[miss] || miss}`}.` }; }
      return { ok: true };
    }
    return {
      ready() { return !goal || (goal.seenA ? seenA.size > 1 : goal.seenV ? seenV.size > 0 : true); },
      check,
      retry() { said = ''; paint(); },
      reveal() {
        const s = cfg.solution || {};
        if (s.parts) Object.assign(parts, s.parts);
        if (s.cells) cells = s.cells;
        if (s.var != null) varR = s.var;
        if (s.seenA) s.seenA.forEach((k) => seenA.add(k));
        if (s.seenV) { s.seenV.forEach((k) => seenV.add(k)); vAt = s.seenV[s.seenV.length - 1]; }
        if (cstep) cstep.set(cells);
        said = ''; paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
      get state() { return { parts: { ...parts }, cells, varR, vAt, start }; },
    };
  });

  /* ---------- symbols: the circuit symbols ---------- */
  const SYM = { cell: 'cell', battery: 'battery', sw: 'open switch', swc: 'closed switch', lamp: 'lamp', res: 'fixed resistor', var: 'variable resistor', amm: 'ammeter', volt: 'voltmeter' };
  S.widget('symbols', (host, cfg) => {
    const items = cfg.items || Object.keys(SYM), letters = cfg.letters;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const g = el('div', 'ck-sym'); w.appendChild(g);
    g.innerHTML = items.map((k, i) => {
      const draw = k === 'cell' ? cellSVG(1) : k === 'battery' ? cellSVG(3) : partSVG(k === 'res' ? 'res:10' : k, { I: 0 });
      const lab = letters ? `<b>${String.fromCharCode(80 + i)}</b>` : SYM[k];
      return `<div><svg class="fc-svg" viewBox="-36 -20 72 40" role="img" aria-label="${letters ? `Symbol ${String.fromCharCode(80 + i)}` : `The symbol for ${/^[aeiou]/.test(SYM[k]) ? 'an' : 'a'} ${SYM[k]}`}"><path class="ck-w" d="M-34 0H${k === 'cell' ? -cellHalf(1) : k === 'battery' ? -cellHalf(3) : -HALF}M${k === 'cell' ? cellHalf(1) : k === 'battery' ? cellHalf(3) : HALF} 0H34"/>${draw}${k === 'cell' || k === 'battery' ? `<text class="ck-n" x="${k === 'cell' ? -11 : -21}" y="-8" text-anchor="middle" style="font-size:11px">+</text>` : ''}</svg>${lab}</div>`;
    }).join('');
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {}, lock() {}, destroy() {} };
  });
})();
