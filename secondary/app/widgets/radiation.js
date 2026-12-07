/* =========================================================
   Secondary Studio: radiation widgets (physics: heat transfer)
   cans   cans of hot water with different surfaces, left to cool,
          or cans of water at room temperature left in sunlight,
          with a graph of temperature against time.

   Model, per can: 330 g of water in a can (1500 J for each °C),
   surface 0.03 m², lid on, in still air at 30 °C. Each second it
   loses heat to the air by conduction and convection, 5 W per m²
   for each °C above the air, the same whatever the surface, and by
   radiation, εσA(T⁴ − Tair⁴) in kelvin, where ε depends on the
   surface: dull black 0.95, dull silver 0.3, shiny silver 0.05.
   In sunlight each can also takes in 6.4 W (800 W per m² on the
   side it shows the Sun) times the fraction its surface absorbs:
   dull black 0.95, dull silver 0.4, shiny silver 0.1, white 0.25.
   Steps of 5 s. From 80 °C, 30 minutes leaves dull black at 62 °C,
   dull silver at 68 °C and shiny silver at 71 °C; an hour in
   sunlight takes them from 30 °C to 40, 35 and 31 °C.
   Flagged: white paint absorbs little sunlight but emits infrared
   about as well as black paint, so white is offered only in
   sunlight, where the textbook statement about it holds.
   Uses the helpers forces.js shares as Studio.fc.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, stageOf, stepper } = S.fc;
  /** Keep a number with its unit on one line. */
  const nb = (t) => String(t).replace(/(\d) (°C|K|cm|s|min|W)(?![a-z])/g, '$1 $2');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const btnRow = (w, html) => { const b = el('div', 'fc-btns', html); w.appendChild(b); return b; };

  const SURF = {
    black: { name: 'dull black', e: 0.95, a: 0.95 },
    dull: { name: 'dull silver', e: 0.3, a: 0.4 },
    shiny: { name: 'shiny silver', e: 0.05, a: 0.1 },
    white: { name: 'white', e: 0.9, a: 0.25, sunOnly: true },
  };
  const CAN = { C: 1500, A: 0.03, H: 5, SIG: 5.67e-8, AIR: 30, SUN: 6.4, DT: 5 };
  /** A can's temperature every 10 s, from t0 °C for mins minutes. */
  function series(s, t0, mins, sun) {
    const out = [t0], n = Math.round((mins * 60) / CAN.DT), Ta = CAN.AIR + 273;
    let T = t0 + 273;
    for (let i = 1; i <= n; i++) {
      const P = (sun ? CAN.SUN * SURF[s].a : 0) - SURF[s].e * CAN.SIG * CAN.A * (T ** 4 - Ta ** 4) - CAN.H * CAN.A * (T - Ta);
      T += (P / CAN.C) * CAN.DT;
      if (i % 2 === 0) out.push(T - 273);
    }
    return out;
  }
  S.CANS = { SURF, CAN, series };
  /** The temperature of a can after mins minutes. */
  S.canTemp = (s, t0, mins, sun) => { const a = series(s, t0, mins, !!sun); return a[a.length - 1]; };

  S.css('radiation', `
.fc-svg .rd-can{stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.fc-svg .rd-black{fill:light-dark(color-mix(in srgb,var(--ink) 90%,var(--paper)),var(--on))}
.fc-svg .rd-dull{fill:light-dark(color-mix(in srgb,var(--ink) 34%,var(--paper)),color-mix(in srgb,var(--ink) 52%,var(--paper)))}
.fc-svg .rd-shiny{fill:light-dark(color-mix(in srgb,var(--ink) 9%,var(--paper)),color-mix(in srgb,var(--ink) 80%,var(--paper)))}
.fc-svg .rd-white{fill:light-dark(var(--paper),var(--ink))}
.fc-svg .rd-band{fill:light-dark(color-mix(in srgb,var(--ink) 30%,var(--paper)),color-mix(in srgb,var(--ink) 52%,var(--paper)))}
.fc-svg .rd-glint{fill:light-dark(var(--paper),var(--ink))}
.fc-svg .rd-lid{fill:var(--bg2);stroke:var(--ink2);stroke-width:1.1}
.fc-svg text.rd-on-dark{font:500 12.5px var(--mono);fill:light-dark(var(--paper),var(--ink))}
.fc-svg text.rd-on-light{font:500 12.5px var(--mono);fill:light-dark(var(--ink),var(--on))}
.fc-svg .rd-ray{fill:none;stroke:var(--shu);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .rd-rayh{fill:var(--shu)}
.fc-svg .rd-sun{fill:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke:var(--shu);stroke-width:1}
.fc-svg .rd-ax{fill:none;stroke:var(--ink3);stroke-width:1}
.fc-svg .rd-grid{stroke:var(--line);stroke-width:.8}
.fc-svg .rd-ln{fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.fc-svg .rd-ln.d1{stroke-dasharray:7 4;stroke-linecap:butt}
.fc-svg .rd-ln.d2{stroke-dasharray:.5 4.5;stroke-width:2.8}
.fc-svg text.rd-tick{font:500 11px var(--mono);fill:var(--ink3)}
`);

  /* ---------- cans: which surfaces give out and take in radiation fastest ---------- */
  const POS = { 1: ['middle'], 2: ['left', 'right'], 3: ['left', 'middle', 'right'] };
  /** A wavy ray from (x1, y1) to (x2, y2), ending in an arrowhead. */
  function wave(x1, y1, x2, y2, op) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, n = Math.max(2, Math.round((L - 6) / 6));
    let d = `M${f(x1)} ${f(y1)}`;
    for (let i = 1; i <= n; i++) {
      const s = ((L - 6) * i) / n, sm = ((L - 6) * (i - 0.5)) / n, k = i % 2 ? 3 : -3;
      d += `Q${f(x1 + ux * sm + px * k)} ${f(y1 + uy * sm + py * k)} ${f(x1 + ux * s)} ${f(y1 + uy * s)}`;
    }
    const bx = x2 - ux * 6, by = y2 - uy * 6;
    return `<g style="opacity:${f(op)}"><path class="rd-ray" d="${d}"/><path class="rd-rayh" d="M${f(x2)} ${f(y2)}L${f(bx + px * 4)} ${f(by + py * 4)}L${f(bx - px * 4)} ${f(by - py * 4)}Z"/></g>`;
  }
  S.widget('cans', (host, cfg, ctx) => {
    const sun = cfg.mode === 'sun';
    const W = 340, H = 304, GX0 = 48, GX1 = 318, GY0 = 182, GY1 = 274; // the graph's plot area
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const mins = cfg.mins || (sun ? 60 : 30), tEnd = mins * 60, start0 = sun ? CAN.AIR : 80;
    let cans = (cfg.cans || ['black', 'dull', 'shiny']).slice(0, 3).map((c) => (typeof c === 'string' ? { s: c, t0: start0 } : { s: c.s, t0: c.t0 == null ? start0 : c.t0 }));
    const edit = !fixed && (cfg.edit || (ctx.free && cfg.edit !== false));
    const surfs = Object.keys(SURF).filter((k) => sun || !SURF[k].sunOnly);
    let sel = 0, t = 0, ser = null, raf = 0, running = false, frozen = fixed, said = '';
    const motion = !S.reducedMotion();
    const pos = () => POS[cans.length];
    const temp = (i) => (ser ? ser[i][Math.min(ser[i].length - 1, Math.floor(t / 10))] : cans[i].t0);
    const done = () => !!ser && t >= tEnd;
    const dup = () => new Set(cans.map((c) => c.s)).size < cans.length;
    const label = (i) => (dup() ? `${cap(pos()[i])}: ${SURF[cans[i].s].name}` : cap(SURF[cans[i].s].name));
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, sun ? 'Cans of water in sunlight' : 'Cans of hot water cooling');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let which = null, kinds = null, st = null, btns = null;
    if (!fixed) {
      if (edit) {
        if (cans.length > 1) {
          which = el('div', 'fc-chips', pos().map((p, i) => `<button class="fc-chip" type="button" data-c="${i}">${cap(p)} can</button>`).join(''));
          w.appendChild(which);
          which.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || frozen || running) return; sel = +b.dataset.c; if (st) st.set(cans[sel].t0); paint(); });
        }
        kinds = el('div', 'fc-chips', surfs.map((k) => `<button class="fc-chip" type="button" data-s="${k}">${cap(SURF[k].name)}</button>`).join(''));
        w.appendChild(kinds);
        kinds.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen || running || cans[sel].s === b.dataset.s) return; cans[sel].s = b.dataset.s; reset(`The ${cans.length > 1 ? pos()[sel] + ' ' : ''}can is now ${SURF[b.dataset.s].name}.`); });
        if (!sun) st = stepper(w, { label: 'Starts at', fmt: (v) => nb(`${v} °C`), min: 40, max: 90, step: 10, value: cans[sel].t0, minus: 'Start this can cooler', plus: 'Start this can hotter', onChange: (v) => { cans[sel].t0 = v; reset(''); } });
      }
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Start the clock</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen || running) return; if (done()) { reset(''); return; } run(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function reset(msg) { cancelAnimationFrame(raf); running = false; ser = null; t = 0; said = msg; paint(); ctx.changed(); }
    function compute() { ser = cans.map((c) => series(c.s, c.t0, mins, sun)); }
    function run() {
      cancelAnimationFrame(raf); compute(); t = 0; said = '';
      if (!motion) { t = tEnd; finish(); return; }
      running = true; ctx.changed();
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; t = Math.min(tEnd, ((now - t0) / 6000) * tEnd); paint(); if (t < tEnd) raf = requestAnimationFrame(step); else finish(); };
      raf = requestAnimationFrame(step);
    }
    function finish() { running = false; t = tEnd; said = verdict(); paint(); ctx.changed(); }
    const R = Math.round;
    /** What the run showed, in words. */
    function verdict() {
      const fin = cans.map((c, i) => ({ s: c.s, t0: c.t0, i, T: ser[i][ser[i].length - 1] }));
      const name = (c) => SURF[c.s].name;
      if (fin.length === 1) {
        const c = fin[0], k = Math.min(60, ser[0].length - 1);
        return sun
          ? `In ${mins} minutes of sunlight the ${name(c)} can warmed from ${c.t0} °C to ${R(c.T)} °C.`
          : `In ${mins} minutes the ${name(c)} can cooled from ${c.t0} °C to ${R(c.T)} °C, ${R(c.t0 - ser[0][k])} °C of it in the first ${k / 6} minutes, while it was hottest.`;
      }
      const sameStart = fin.every((c) => c.t0 === fin[0].t0), sameSurf = fin.every((c) => c.s === fin[0].s);
      if (!sameStart && !sameSurf) return 'These cans differ in two ways, their surface and their starting temperature, so the results cannot show which one made the difference. Change one thing at a time.';
      if (sameStart && sameSurf) return `Every can was ${name(fin[0])} and started at ${fin[0].t0} °C, so they all ended at ${R(fin[0].T)} °C. Give them different surfaces to compare.`;
      if (sameSurf) {
        const k = Math.min(60, ser[0].length - 1), drop = (c) => R(c.t0 - ser[c.i][k]);
        const hot = fin.reduce((a, c) => (c.t0 > a.t0 ? c : a)), cold = fin.reduce((a, c) => (c.t0 < a.t0 ? c : a));
        return `In the first ${k / 6} minutes the can that started at ${hot.t0} °C fell ${drop(hot)} °C, but the one that started at ${cold.t0} °C fell only ${drop(cold)} °C. The hotter a surface is, the faster it gives out heat.`;
      }
      const hi = fin.reduce((a, c) => (c.T > a.T ? c : a)), lo = fin.reduce((a, c) => (c.T < a.T ? c : a));
      if (sun) return `After ${mins} minutes in sunlight the ${name(hi)} can had warmed most, to ${R(hi.T)} °C, and the ${name(lo)} can least, to ${R(lo.T)} °C. The ${name(hi)} surface absorbs much of the radiation that falls on it; the ${name(lo)} surface reflects most of it away.`;
      return `All started at ${fin[0].t0} °C. After ${mins} minutes the ${name(lo)} can was coolest, at ${R(lo.T)} °C, and the ${name(hi)} can warmest, at ${R(hi.T)} °C. Each lost the same heat to the air by conduction and convection; the difference is radiation, which a ${name(lo)} surface gives out fastest.`;
    }
    const cx = (i) => (cans.length === 1 ? 170 : cans.length === 2 ? [110, 230][i] : [70, 170, 270][i]);
    /** How strongly a can radiates (or, in sunlight, takes in), from 0 to 1. */
    function power(i) {
      const c = cans[i], T = temp(i) + 273, Ta = CAN.AIR + 273;
      return sun ? SURF[c.s].a : Math.min(1, (SURF[c.s].e * (T ** 4 - Ta ** 4)) / (0.95 * (363 ** 4 - Ta ** 4)) * 1.6);
    }
    function canSvg(i) {
      const c = cans[i], x = cx(i), L = x - 25, Tn = temp(i), on = c.s === 'black' ? 'rd-on-dark' : 'rd-on-light';
      let g = `<path class="rd-can rd-${c.s}" d="M${L} 56V126A25 6 0 0 0 ${L + 50} 126V56"/>`;
      if (c.s === 'shiny') g += `<rect class="rd-band" x="${L + 7}" y="57" width="5" height="73"/><rect class="rd-glint" x="${L + 15}" y="57" width="4" height="74"/><rect class="rd-band" x="${L + 37}" y="57" width="3" height="73"/>`;
      g += `<ellipse class="rd-can rd-${c.s}" cx="${x}" cy="56" rx="25" ry="6"/>`;
      g += `<rect class="rd-lid" x="${x - 16}" y="47" width="32" height="7" rx="2"/>`;
      g += `<text class="${on}" x="${x}" y="96" text-anchor="middle">${R(Tn)}°</text>`;
      if (edit && cans.length > 1 && i === sel) g += `<path class="rd-ax" d="M${L - 6} 140H${L + 56}" style="stroke:var(--ink);stroke-width:2"/>`;
      g += `<text x="${x}" y="152" text-anchor="middle">${SURF[c.s].name}</text>`;
      g += `<line class="rd-ln d${i}" x1="${x - 16}" y1="162" x2="${x + 16}" y2="162"/>`;
      if (t > 0 && ser) {
        const p = power(i);
        if (sun) {
          g += wave(x - 8, 6, x - 8, 42, 1);
          if (p < 0.9) g += wave(x + 6, 44, x + 20, 12, (1 - p) * 0.95);
        } else if (p > 0.02) {
          const op = 0.25 + 0.75 * p, len = 6 + 12 * p;
          [74, 106].forEach((y) => { g += wave(L - 2, y, L - 2 - len - 6, y, op) + wave(L + 52, y, L + 52 + len + 6, y, op); });
        }
      }
      return g;
    }
    function graph() {
      const lo = CAN.AIR, hi = sun ? 45 : Math.max(50, Math.ceil(Math.max(...cans.map((c) => c.t0)) / 10) * 10), dv = sun ? 5 : 10;
      const X = (s) => GX0 + ((GX1 - GX0) * s) / tEnd, Y = (v) => GY1 - ((GY1 - GY0) * (v - lo)) / (hi - lo);
      let g = '';
      for (let v = lo; v <= hi + 1e-9; v += dv) g += `<line class="rd-grid" x1="${GX0}" y1="${f(Y(v))}" x2="${GX1}" y2="${f(Y(v))}"/><text class="rd-tick" x="${GX0 - 6}" y="${f(Y(v) + 4)}" text-anchor="end">${v}</text>`;
      const dm = mins <= 20 ? 5 : mins <= 40 ? 10 : 15;
      for (let m = 0; m <= mins; m += dm) g += `<text class="rd-tick" x="${f(X(m * 60))}" y="${GY1 + 14}" text-anchor="middle">${m}</text>`;
      g += `<path class="rd-ax" d="M${GX0} ${GY0 - 6}V${GY1}H${GX1}"/>`;
      g += `<text x="${GX0 - 6}" y="${GY0 - 10}" text-anchor="end">°C</text><text x="${GX1}" y="${H - 2}" text-anchor="end">time in minutes</text>`;
      if (ser) {
        const k = Math.floor(t / 10);
        ser.forEach((a, i) => {
          if (k < 1) return;
          let d = '';
          for (let j = 0; j <= Math.min(k, a.length - 1); j++) d += `${j ? 'L' : 'M'}${f(X(j * 10))} ${f(Y(Math.max(lo, Math.min(hi, a[j]))))}`;
          g += `<path class="rd-ln d${i}" d="${d}"/>`;
        });
      }
      return g;
    }
    function svg() {
      let g = '';
      if (sun) { const lx = cans.length > 1 ? (cx(0) + cx(1)) / 2 + 4 : 60; g += `<circle class="rd-sun" cx="${lx - 30}" cy="16" r="6"/><text x="${lx - 20}" y="20">sunlight</text>`; }
      for (let i = 0; i < cans.length; i++) g += canSvg(i);
      return g + graph();
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const desc = cans.map((c, i) => `${SURF[c.s].name} at ${R(temp(i))} degrees Celsius`).join(', ');
      stage.svg.setAttribute('aria-label', `${sun ? 'Cans of water in sunlight' : 'Cans of hot water cooling'}, after ${R(t / 60)} minutes: ${desc}.`);
      const r = cans.map((c, i) => {
        const Tn = R(temp(i)), d = Tn - c.t0;
        return [label(i), nb(t > 0 ? `${Tn} °C, ${d >= 0 ? 'rose' : 'fell'} ${Math.abs(d)} °C` : `${Tn} °C`)];
      });
      r.push(['Time', nb(`${R(t / 60)} min`)]);
      read.innerHTML = rows(r);
      if (which) which.querySelectorAll('[data-c]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.c === sel)); b.disabled = frozen || running; });
      if (kinds) kinds.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === cans[sel].s)); b.disabled = frozen || running; });
      if (st) st.lock(frozen || running);
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = done() ? 'Start again' : 'Start the clock'; b.disabled = frozen || running; }
      const idle = sun ? `Each can holds the same water at ${CAN.AIR} °C, with a lid on. Start the clock to leave them in sunlight for ${mins} minutes.` : `Each can holds the same amount of hot water, with a lid on, in still air at ${CAN.AIR} °C. Start the clock to watch them cool for ${mins} minutes.`;
      note.textContent = nb(said || (running ? 'Watch the graph.' : idle));
    }
    if (cfg.at === 'end') { compute(); t = tEnd; if (!fixed) said = verdict(); }
    paint();
    const fair = goal && goal.fair;
    return {
      ready() { return !goal || done(); },
      check() {
        if (!fair) return { ok: true };
        const sameStart = cans.every((c) => c.t0 === cans[0].t0), sameSurf = cans.every((c) => c.s === cans[0].s);
        if (fair === 'surface') {
          if (!sameStart) return { ok: false, msg: 'The cans start at different temperatures, so a difference at the end could come from that, not from the surface. Start them all at the same temperature.' };
          if (sameSurf) return { ok: false, msg: 'Every can has the same surface, so this cannot show whether the surface matters. Give them different surfaces.' };
          return { ok: true };
        }
        if (!sameSurf) return { ok: false, msg: 'The cans have different surfaces, so a difference at the end could come from that, not from the starting temperature. Give them all the same surface.' };
        if (sameStart) return { ok: false, msg: 'Every can starts at the same temperature, so this cannot show whether the starting temperature matters. Start them at different temperatures.' };
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        cancelAnimationFrame(raf); running = false;
        if (fair === 'surface') { const top = Math.max(...cans.map((c) => c.t0)), same = cans.every((c) => c.s === cans[0].s); cans = cans.map((c, i) => ({ s: same ? ['black', 'shiny', 'dull'][i] : c.s, t0: top })); }
        else if (fair === 'start') { const s0 = cans[0].s; cans = cans.map((c, i) => ({ s: s0, t0: [80, 50, 60][i] })); }
        if (st) st.set(cans[sel].t0);
        compute(); finish();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
