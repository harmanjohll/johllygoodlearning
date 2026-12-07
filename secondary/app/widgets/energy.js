/* =========================================================
   Secondary Studio: interactives for energy (Lower Sec)
   track   a ball let go on a curved track, smooth or rough, with
           bars for its gravitational potential energy, kinetic
           energy and heat, and their total, in joules
   Each follows the contract in AUTHORING.md. Class prefix: en-
   Uses the helpers forces.js shares as Studio.fc, so it loads
   after forces.js.
   Numbers used: the ball has a mass of 0.5 kg and the pull on each
   kilogram is 10 N, so it holds 5 J of gravitational potential
   energy for each metre of height (mgh, Upper Secondary: only the
   joules are shown, never the formula). On the rough track,
   friction turns 0.2 × its weight × each metre slid into heat, and
   it comes to rest once the slope is too gentle to overcome that.
   The ball slides; rolling is ignored.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, n1, stageOf } = S.fc;
  const M = 0.5, G = 10, MU = 0.2, HALF = 1.4; // kg, N per kg, friction, half width of the bowl in m
  const hOf = (x) => (x * x) / HALF; // height of the track in m: 1.4 m at each rim
  const slope = (x) => (2 * x) / HALF;
  const gpe = (x) => M * G * hOf(x);

  S.css('energy', `
.fc-svg .en-track{fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.fc-svg .en-rough{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-dasharray:1.5 3}
.fc-svg .en-under{fill:color-mix(in srgb,var(--ink) 8%,var(--paper))}
.fc-svg .en-ball{fill:var(--subj);stroke:var(--ink);stroke-width:1.3}
.fc-svg .en-mark{stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 4}
.fc-svg .en-ghost{fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:2 3}
.en-bars{display:grid;grid-template-columns:auto 1fr auto;gap:6px 10px;align-items:center;width:100%;max-width:420px;font-size:14.5px;line-height:1.25;color:var(--ink2)}
.en-bar{height:14px;border-radius:7px;background:color-mix(in srgb,var(--ink) 8%,var(--paper));overflow:hidden}
.en-bar i{display:block;height:100%;border-radius:7px;background:var(--subj)}
.en-bar.k i{background:color-mix(in srgb,var(--subj) 55%,var(--paper))}
.en-bar.h i{background:var(--shu)}
.en-bar.t i{background:var(--ink2)}
.en-bars b{font:500 15px var(--mono);color:var(--ink);text-align:right;min-width:52px}
.en-bars .tot{font-weight:600;color:var(--ink)}
`);

  S.widget('track', (host, cfg, ctx) => {
    const W = 340, H = 200, CX = 170, BY = 176, SC = 100; // 100 units to 1 m
    const fixed = !!cfg.static;
    const tracks = !fixed && (cfg.tracks || (ctx.free && cfg.tracks !== false));
    const motion = !S.reducedMotion();
    let h0 = cfg.height || 1.2, rough = !!cfg.rough, frozen = fixed;
    let x, v, heat, E0, state, raf = 0, last = 0, passes = 0, peak = 0, said = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A ball on a curved track');
    const bars = el('div', 'en-bars'); w.appendChild(bars);
    let chips = null, hs = null, btns = null;
    if (!fixed) {
      if (tracks) {
        chips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-t="smooth">Smooth track</button><button class="fc-chip" type="button" data-t="rough">Rough track</button>');
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-t]'); if (!b || frozen) return; rough = b.dataset.t === 'rough'; reset(); said = rough ? 'The rough track rubs on the ball as it slides.' : 'The smooth track has almost no friction.'; paint(); ctx.changed(); });
      }
      hs = S.fc.stepper(w, { label: 'Let go from a height of', fmt: (val) => `${n1(val)} m`, min: 0.4, max: 1.2, step: 0.2, value: h0, minus: 'Lower', plus: 'Higher', onChange: (val) => { h0 = val; reset(); paint(); ctx.changed(); } });
      btns = el('div', 'fc-btns', '<button class="btn small" type="button" data-b="go">Let go</button><button class="btn small quiet" type="button" data-b="again">Start again</button>');
      w.appendChild(btns);
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-b]'); if (!b || frozen) return;
        if (b.dataset.b === 'again') { reset(); paint(); ctx.changed(); return; }
        if (state === 'rest') return;
        if (!motion) { leap(); paint(); ctx.changed(); return; }
        if (state === 'run') { state = 'pause'; cancelAnimationFrame(raf); } else { state = 'run'; last = 0; raf = requestAnimationFrame(tick); }
        paint(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);

    function reset() {
      cancelAnimationFrame(raf);
      x = -Math.sqrt(h0 * HALF); v = 0; heat = 0; E0 = M * G * h0; state = 'held'; passes = 0; peak = h0;
      said = `The ball is held ${n1(h0)} m up. All its energy, ${n1(E0)} J, is gravitational potential energy.`;
    }
    /** Advance the slide by dt seconds in small steps; report what happened. */
    function advance(dt) {
      const ev = [];
      let t = dt;
      while (t > 0 && state !== 'rest') {
        const d = Math.min(t, 0.002); t -= d;
        const th = Math.atan(slope(x)), sn = Math.sin(th), cs = Math.cos(th);
        if (rough && Math.abs(v) < 0.04 && Math.abs(slope(x)) <= MU) { v = 0; state = 'rest'; ev.push('rest'); break; }
        const fr = rough ? MU * G * cs * (v !== 0 ? Math.sign(v) : -Math.sign(sn)) : 0;
        const v1 = v + (-G * sn - fr) * d;
        if (v !== 0 && Math.sign(v1) !== Math.sign(v)) { ev.push('turn'); }
        const ds = ((v + v1) / 2) * d, x1 = x + ds * cs;
        if (rough) heat += MU * M * G * cs * Math.abs(ds);
        if (Math.sign(x1) !== Math.sign(x) && x !== 0) ev.push('bottom');
        x = Math.max(-HALF, Math.min(HALF, x1)); v = v1;
        const room = E0 - heat; // no higher than its energy allows: trims the overshoot of each small step
        if (gpe(x) > room) x = Math.sign(x) * Math.sqrt(Math.max(0, room) * HALF / (M * G));
      }
      return ev;
    }
    function events(ev) {
      if (ev.includes('bottom')) { passes++; if (passes === 1) said = `At the bottom it moves fastest: almost all its energy is now kinetic energy.`; }
      if (ev.includes('turn') && state !== 'rest') {
        const hNow = hOf(x);
        if (!rough) said = `It rose to ${n1(hNow)} m on the far side, the height it started from. The kinetic energy became gravitational potential energy again, and none was lost.`;
        else said = `It rose only to ${n1(hNow)} m. Friction with the rough track has turned ${n1(heat)} J into heat so far, but the total is still ${n1(E0)} J.`;
        peak = hNow;
      }
      if (ev.includes('rest')) said = `It came to rest near the bottom. All ${n1(E0)} J are still there: nearly all of it is now heat in the ball and the track.`;
    }
    function tick(t) {
      if (!host.isConnected) return;
      if (!last) last = t;
      const dt = Math.min(0.05, (t - last) / 1000) * 0.7; last = t;
      events(advance(dt));
      paint();
      if (state === 'run') raf = requestAnimationFrame(tick);
    }
    /** Without motion: jump to the next turning point, or to rest. */
    function leap() {
      if (state === 'held') state = 'pause';
      const start = Math.sign(v) || 1;
      let n = 0, ev = [];
      while (n++ < 40000 && state !== 'rest') {
        const e = advance(0.002); ev = ev.concat(e);
        if (e.includes('turn') || e.includes('rest')) break;
      }
      void start;
      if (ev.includes('bottom') && !ev.includes('turn') && !ev.includes('rest')) ev = ev.filter((k) => k !== 'bottom');
      events(ev.filter((k) => k !== 'bottom'));
    }
    if (cfg.at === 'bottom' || cfg.at === 'far') {
      reset(); state = 'pause';
      let n = 0;
      while (n++ < 40000) { const e = advance(0.002); if ((cfg.at === 'bottom' && e.includes('bottom')) || (cfg.at === 'far' && (e.includes('turn') || e.includes('rest')))) break; }
      if (cfg.at === 'bottom') x = 0;
    } else reset();

    function svg() {
      let p = '', g = '';
      for (let i = 0; i <= 56; i++) { const xm = -HALF + (2 * HALF * i) / 56; p += `${i ? 'L' : 'M'}${f(CX + xm * SC)} ${f(BY - hOf(xm) * SC)}`; }
      g += `<path class="en-under" d="${p}V${BY + 24}H${f(CX - HALF * SC)}Z"/>`;
      g += `<path class="en-track" d="${p}"/>`;
      if (rough) g += `<path class="en-rough" d="${p}" transform="translate(0 4)"/>`;
      const yS = BY - h0 * SC;
      g += `<line class="en-mark" x1="${f(CX - HALF * SC - 6)}" y1="${f(yS)}" x2="${f(CX + HALF * SC + 6)}" y2="${f(yS)}"/>`;
      g += `<text class="halo" x="${CX}" y="${f(yS - 7)}" text-anchor="middle">starting height, ${n1(h0)} m</text>`;
      if (state !== 'held') { const xs = -Math.sqrt(h0 * HALF), th0 = Math.atan(slope(xs)); g += `<circle class="en-ghost" cx="${f(CX + xs * SC - 10 * Math.sin(th0))}" cy="${f(yS - 10 * Math.cos(th0))}" r="9"/>`; }
      const th = Math.atan(slope(x));
      g += `<circle class="en-ball" cx="${f(CX + x * SC - 10 * Math.sin(th))}" cy="${f(BY - hOf(x) * SC - 10 * Math.cos(th))}" r="9"/>`;
      g += `<text x="${CX}" y="${BY + 18}" text-anchor="middle">${rough ? 'rough track' : 'smooth track'}</text>`;
      return g;
    }
    function bar(label, val, cls) {
      const pc = Math.max(0, Math.min(100, (val / 6) * 100));
      return `<span${cls === 't' ? ' class="tot"' : ''}>${label}</span><span class="en-bar ${cls}"><i style="width:${pc.toFixed(1)}%"></i></span><b>${n1(Math.max(0, val)).replace('-', '')} J</b>`;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const P = gpe(x), K = Math.max(0, E0 - heat - P), Q = E0 - P - K;
      stage.svg.setAttribute('aria-label', `A ball on a ${rough ? 'rough' : 'smooth'} curved track, let go from ${n1(h0)} m. It is now ${n1(hOf(x))} m up${state === 'rest' ? ', at rest' : ''}.`);
      bars.innerHTML = bar('Gravitational potential', P, 'g') + bar('Kinetic', K, 'k') + bar('Heat', Q, 'h') + bar('Total', P + K + Q, 't');
      if (chips) chips.querySelectorAll('[data-t]').forEach((b) => { b.setAttribute('aria-pressed', String((b.dataset.t === 'rough') === rough)); b.disabled = frozen; });
      if (btns) {
        const go = btns.querySelector('[data-b=go]');
        go.textContent = state === 'rest' ? 'At rest' : !motion ? (state === 'held' ? 'Let go' : 'To the next turning point') : state === 'run' ? 'Pause' : state === 'pause' ? 'Go on' : 'Let go';
        go.disabled = frozen || state === 'rest';
        btns.querySelector('[data-b=again]').disabled = frozen;
      }
      if (hs) hs.lock(frozen || state !== 'held');
      note.textContent = said;
      void peak;
    }
    paint();
    return {
      ready() { return true; },
      check() { return { ok: true }; },
      retry() {},
      reveal() {},
      lock(on) { frozen = on || fixed; if (on) { cancelAnimationFrame(raf); if (state === 'run') state = 'pause'; } paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
