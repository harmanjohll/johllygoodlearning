/* =========================================================
   Secondary Studio: interactives for heat transfer (Lower Sec)
   mixheat  a hot (or cold) metal block lowered into water: heat
            flows from the hotter to the cooler until both are at
            the same temperature, read in °C and in kelvin
   rods     rods of copper, aluminium, iron and glass held in
            boiling water, with wax beads along each: the beads
            melt and fall first along the best conductor
   vibes    inside a rod: particles at the heated end vibrate more
            vigorously and pass the vibration along, quickly in a
            metal and slowly in a nonmetal
   convect  a beaker of water heated at one spot, with a crystal of
            dye, or a room with a heater or an air conditioner
            placed low or high: a convection current forms, or the
            warm (or cool) air stays where it is
   Each follows the contract in AUTHORING.md. Class prefix: ht-
   Uses the helpers forces.js shares as Studio.fc, so it loads
   after forces.js.
   Numbers used: the water in mixheat takes three times as much heat
   as the block for each degree (an Upper Secondary idea, heat
   capacity, never named), so the final temperature is
   (block + 3 × water) ÷ 4 and both approach it with a time constant
   of 22 s. Kelvin is shown as °C + 273 beside each reading; the
   syllabus asks only that the kelvin is the SI unit, so the
   conversion is shown, never asked. The rods follow the heating of
   a long rod whose end is held at 100 °C in a 30 °C room, with the
   real thermal diffusivities of each material (copper 1.11,
   aluminium 0.97, iron 0.23, glass 0.0034 cm²/s), ignoring the heat
   lost from the sides; the wax melts at 60 °C. Real beads fall
   later than this, but in the same order. The convection drawings
   show the pattern, not a measured flow.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const { f, rows, n1, stageOf, stepper, arrow } = S.fc;
  /** Keep a number with its unit on one line. */
  const nb = (t) => String(t).replace(/(\d) (°C|K|cm|s)(?![a-z])/g, '$1 $2');
  /** The complementary error function (Abramowitz and Stegun 7.1.26). */
  function erfc(x) {
    if (x < 0) return 2 - erfc(-x);
    const t = 1 / (1 + 0.3275911 * x);
    return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x);
  }
  /** z with erfc(z) = v, by halving. */
  function ierfc(v) { let lo = 0, hi = 4; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (erfc(m) > v) lo = m; else hi = m; } return (lo + hi) / 2; }
  /** A fill that warms from the base colour towards shu as u goes from 0 to 1. */
  const warm = (u, base) => `color-mix(in srgb,var(--shu) ${Math.round(clamp(u, 0, 1) * 72)}%,${base})`;
  const PAPER = 'var(--paper)', METAL = 'color-mix(in srgb,var(--ink) 30%,var(--paper))', GLASSY = 'color-mix(in srgb,var(--physics) 16%,var(--paper))', WATER = 'color-mix(in srgb,var(--physics) 22%,var(--paper))';
  const btnRow = (w, html) => { const b = el('div', 'fc-btns', html); w.appendChild(b); return b; };

  S.css('heat', `
.fc-svg .ht-glass{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.fc-svg .ht-thread{stroke:var(--ink2);stroke-width:1.2}
.fc-svg .ht-block{stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .ht-tube{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.fc-svg .ht-col{fill:var(--shu)}
.fc-svg .ht-tk{stroke:var(--ink3);stroke-width:1}
.fc-svg .ht-heat{stroke:var(--shu);stroke-width:2.6;stroke-linecap:round;fill:none}
.fc-svg .ht-heath{fill:var(--shu)}
.fc-svg .ht-tank{fill:color-mix(in srgb,var(--shu) 16%,color-mix(in srgb,var(--physics) 18%,var(--paper)));stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.fc-svg .ht-rod{stroke:var(--ink);stroke-width:1}
.fc-svg .ht-wax{fill:var(--bg2);stroke:var(--ink2);stroke-width:1.1}
.fc-svg .ht-wax.gone{opacity:.4}
.fc-svg .ht-bench{stroke:var(--line2);stroke-width:1.2}
.fc-svg .ht-pt{fill:color-mix(in srgb,var(--ink) 42%,var(--paper));stroke:var(--ink);stroke-width:.8}
.fc-svg .ht-halo{fill:none;stroke:var(--shu);stroke-width:1.1;opacity:.7}
.fc-svg .ht-hot{fill:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.fc-svg .ht-flame{fill:var(--shu);opacity:.85}
.fc-svg .ht-flame2{fill:color-mix(in srgb,var(--shu) 35%,var(--paper))}
.fc-svg .ht-water{fill:${WATER}}
.fc-svg .ht-dye{fill:none;stroke:color-mix(in srgb,var(--maths) 70%,var(--paper));stroke-width:10;stroke-linecap:round;stroke-linejoin:round;opacity:.6}
.fc-svg .ht-blob{fill:color-mix(in srgb,var(--maths) 70%,var(--paper));opacity:.55}
.fc-svg .ht-xtal{fill:var(--maths);stroke:var(--ink);stroke-width:.8}
.fc-svg .ht-flow{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-dasharray:2 10;stroke-linecap:round}
.fc-svg .ht-flow.run{animation:htflow .9s linear infinite}
.fc-svg .ht-arrh{fill:var(--ink)}
.fc-svg .ht-room{fill:var(--paper);stroke:var(--ink2);stroke-width:2}
.fc-svg .ht-warmair{fill:color-mix(in srgb,var(--shu) 24%,var(--paper))}
.fc-svg .ht-coolair{fill:color-mix(in srgb,var(--physics) 26%,var(--paper))}
.fc-svg .ht-air{fill:none;stroke:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke-width:8;stroke-linecap:round;stroke-linejoin:round;opacity:.55}
.fc-svg .ht-heater{fill:color-mix(in srgb,var(--shu) 60%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.fc-svg .ht-ac{fill:color-mix(in srgb,var(--physics) 45%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.fc-svg .ht-slat{stroke:var(--ink);stroke-width:1}
@keyframes htflow{to{stroke-dashoffset:-12}}
`);

  /* ---------- mixheat: heat flows from hotter to cooler ---------- */
  const MIX = { CB: 1, CW: 3, TAU: 22, TEND: 150 };
  const kOf = (c) => Math.round(c) + 273;
  S.widget('mixheat', (host, cfg, ctx) => {
    const W = 340, H = 236, TX = [40, 300], TY0 = 196, TK = 1.5; // thermometers: 0 °C at TY0, 1.5 px a degree
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const vary = fixed ? [] : (cfg.vary || ['block', 'water']);
    let tb0 = cfg.block == null ? 80 : cfg.block, tw0 = cfg.water == null ? 20 : cfg.water;
    let inWater = cfg.at === 'end' || cfg.at === 'in', t = cfg.at === 'end' ? MIX.TEND : 0, done = cfg.at === 'end', raf = 0, frozen = fixed, said = '', last = done ? { tb0, tw0 } : null;
    const motion = !S.reducedMotion();
    const tf = () => (MIX.CB * tb0 + MIX.CW * tw0) / (MIX.CB + MIX.CW);
    const tb = () => (inWater ? tf() + (tb0 - tf()) * Math.exp(-t / MIX.TAU) : tb0);
    const tw = () => (inWater ? tf() + (tw0 - tf()) * Math.exp(-t / MIX.TAU) : tw0);
    /** The two readings as shown: within a degree of each other, both read the same. */
    const shown = () => { const B = tb(), Wt = tw(); if (Math.abs(B - Wt) < 1) { const v = Math.round(tf()); return [v, v]; } return [Math.round(B), Math.round(Wt)]; };
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A metal block and a beaker of water');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let sb = null, sw = null, btns = null;
    if (!fixed) {
      if (vary.includes('block')) sb = stepper(w, { label: 'Block', fmt: (v) => nb(`${v} °C`), min: 0, max: 100, step: 10, value: tb0, minus: 'A colder block', plus: 'A hotter block', onChange: (v) => { tb0 = v; said = ''; paint(); } });
      if (vary.includes('water')) sw = stepper(w, { label: 'Water', fmt: (v) => nb(`${v} °C`), min: 0, max: 100, step: 10, value: tw0, minus: 'Colder water', plus: 'Hotter water', onChange: (v) => { tw0 = v; said = ''; paint(); } });
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Lower it in</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen) return; if (inWater) lift(); else run(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function lift() { cancelAnimationFrame(raf); inWater = false; t = 0; done = false; said = sb || sw ? 'The block is lifted out, back at its starting temperature. Set the temperatures and lower it in again.' : 'The block is lifted out, back at its starting temperature.'; paint(); ctx.changed(); }
    function run() {
      cancelAnimationFrame(raf); inWater = true; t = 0; done = false; said = ''; last = { tb0, tw0 }; ctx.changed();
      if (!motion) { t = MIX.TEND; finish(); return; }
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; t = Math.min(MIX.TEND, ((now - t0) / 1000) * 25); paint(); if (t < MIX.TEND) raf = requestAnimationFrame(step); else finish(); };
      raf = requestAnimationFrame(step);
    }
    function finish() {
      done = true; const e = Math.round(tf());
      if (tb0 === tw0) said = `Both started at ${tb0} °C, so no heat flowed either way, and nothing changed.`;
      else {
        const [hot, cold, dh, dc] = tb0 > tw0 ? ['block', 'water', tb0 - e, e - tw0] : ['water', 'block', tw0 - e, e - tb0];
        said = `Heat flowed from the hotter ${hot} into the cooler ${cold} until both were at ${e} °C; then no more heat flowed. The ${hot} cooled by ${dh} °C and the ${cold} warmed by ${dc} °C${tb0 > tw0 ? ': there is far more water than block to warm' : ': the block is small, and the water around it changed far less'}.`;
      }
      paint(); ctx.changed();
    }
    function thermo(x, c, label) {
      let g = `<rect class="ht-tube" x="${x - 5}" y="${TY0 - 100 * TK - 8}" width="10" height="${100 * TK + 12}" rx="5"/><circle class="ht-col" cx="${x}" cy="${TY0 + 10}" r="8"/>`;
      g += `<rect class="ht-col" x="${x - 2.5}" y="${f(TY0 - c * TK)}" width="5" height="${f(c * TK + 8)}"/>`;
      for (let d = 0; d <= 100; d += 20) g += `<line class="ht-tk" x1="${x + 6}" y1="${TY0 - d * TK}" x2="${x + 11}" y2="${TY0 - d * TK}"/>`;
      g += `<text x="${x}" y="${H - 6}" text-anchor="middle">${label}</text>`;
      g += `<text class="num" x="${x + (x < 170 ? 14 : -14)}" y="${f(TY0 - c * TK + 4)}" text-anchor="${x < 170 ? 'start' : 'end'}">${Math.round(c)}°</text>`;
      return g;
    }
    function svg() {
      const B = tb(), Wt = tw();
      let g = '';
      // beaker and water
      g += `<rect x="112" y="118" width="116" height="88" style="fill:${warm(Math.max(0, Wt - 20) / 100, WATER)}"/>`;
      g += `<path class="ht-glass" d="M108 96V208H232V96"/>`;
      // block on its thread
      const by = inWater ? 150 : 52;
      g += `<line class="ht-thread" x1="170" y1="8" x2="170" y2="${by}"/>`;
      g += `<rect class="ht-block" x="150" y="${by}" width="40" height="32" rx="3" style="fill:${warm(B / 100, METAL)}"/>`;
      if (inWater && Math.abs(B - Wt) >= 1) {
        const out = B > Wt, len = 6 + 14 * Math.min(1, Math.abs(B - Wt) / Math.max(1, Math.abs(tb0 - tw0)));
        [[150, 166, -1, 0], [190, 166, 1, 0], [170, 182, 0, 1]].forEach(([x, y, dx, dy]) => {
          const a = out ? [x + dx * 3, y + dy * 3, x + dx * (3 + len), y + dy * (3 + len)] : [x + dx * (3 + len + 2), y + dy * (3 + len + 2), x + dx * 3, y + dy * 3];
          g += arrow(a[0], a[1], a[2], a[3], 'ht-heat');
        });
        g += `<text class="key" x="${out ? 206 : 120}" y="144" text-anchor="${out ? 'start' : 'end'}">heat</text>`;
      }
      if (!inWater) g += `<text x="200" y="74">block</text>`;
      g += `<text x="114" y="112">water</text>`;
      const [sB, sW] = shown();
      g += thermo(TX[0], sB, 'block') + thermo(TX[1], sW, 'water');
      return g;
    }
    function flowWords() {
      if (!inWater) return 'none yet: not touching';
      const B = tb(), Wt = tw();
      if (Math.abs(B - Wt) < 1) return 'none: the same temperature';
      return B > Wt ? 'from the block into the water' : 'from the water into the block';
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const [B, Wt] = shown();
      stage.svg.setAttribute('aria-label', `A metal block at ${B} degrees Celsius ${inWater ? 'in' : 'hanging above'} a beaker of water at ${Wt} degrees Celsius.`);
      const r = [['Block', nb(`${B} °C (${kOf(B)} K)`)], ['Water', nb(`${Wt} °C (${kOf(Wt)} K)`)], ['Heat flows', flowWords(), true]];
      if (inWater) r.push(['Time in the water', nb(`${Math.round(t)} s`)]);
      read.innerHTML = rows(r);
      if (sb) sb.lock(frozen || inWater); if (sw) sw.lock(frozen || inWater);
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = inWater ? 'Lift it out' : 'Lower it in'; b.disabled = frozen || (inWater && !done); }
      note.textContent = nb(said || (inWater ? 'Watch both thermometers.' : sb || sw ? 'Set the temperatures, then lower the block into the water.' : 'Lower the block into the water.'));
    }
    paint();
    const wantInto = goal && goal.into;
    return {
      ready() { return !goal || (done && !!last); },
      check() {
        if (!wantInto) return { ok: true };
        if (!last) return { ok: false, msg: 'Lower the block into the water first.' };
        const into = last.tb0 < last.tw0 ? 'block' : last.tb0 > last.tw0 ? 'water' : '';
        if (into === wantInto) return { ok: true };
        if (!into) return { ok: false, msg: 'The block and the water started at the same temperature, so no heat flowed at all.' };
        return { ok: false, msg: `Heat flowed into the ${into}, because the ${into === 'water' ? 'block' : 'water'} was hotter. For heat to flow into the ${wantInto}, which must be hotter?` };
      },
      retry() { said = ''; paint(); },
      reveal() {
        if (wantInto === 'block') { if (tb0 >= tw0) { tb0 = 20; tw0 = 60; } }
        else if (wantInto === 'water') { if (tb0 <= tw0) { tb0 = 80; tw0 = 20; } }
        if (sb) sb.set(tb0); if (sw) sw.set(tw0);
        cancelAnimationFrame(raf); inWater = true; last = { tb0, tw0 }; t = MIX.TEND; finish();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- rods: which material conducts best? ---------- */
  const RODS = {
    copper: { name: 'copper', D: 1.11, base: METAL },
    aluminium: { name: 'aluminium', D: 0.97, base: METAL },
    iron: { name: 'iron', D: 0.23, base: METAL },
    glass: { name: 'glass', D: 0.0034, base: GLASSY },
    wood: { name: 'wood', D: 0.0012, base: 'color-mix(in srgb,var(--shu) 22%,color-mix(in srgb,var(--ink) 18%,var(--paper)))' },
  };
  const ROD = { TH: 100, TA: 30, WAX: 60, BEADS: [2, 4, 6, 8], TMAX: 300 };
  const ZW = ierfc((ROD.WAX - ROD.TA) / (ROD.TH - ROD.TA));
  /** Seconds until the wax x cm along a rod of this material melts. */
  const meltAt = (mat, x) => (x * x) / (4 * ZW * ZW * RODS[mat].D);
  const rodT = (mat, x, t) => (t <= 0 ? ROD.TA : ROD.TA + (ROD.TH - ROD.TA) * erfc(x / (2 * Math.sqrt(RODS[mat].D * t))));
  S.rodMelt = meltAt;
  S.widget('rods', (host, cfg, ctx) => {
    const mats = (cfg.mats || ['copper', 'aluminium', 'iron', 'glass']).filter((m) => RODS[m]);
    const W = 340, X0 = 62, PX = 25.5, GAP = 50, Y0 = 44, H = Y0 + mats.length * GAP + 4;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    let t = cfg.t || 0, raf = 0, frozen = fixed, said = '', running = false;
    const motion = !S.reducedMotion();
    const fallen = (m, tt = t) => ROD.BEADS.filter((x) => meltAt(m, x) <= tt).length;
    const allAt = () => Math.min(...mats.map((m) => meltAt(m, ROD.BEADS[ROD.BEADS.length - 1])));
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'Rods held in boiling water, with wax beads along each');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Start heating</button>');
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-b]'); if (!b || frozen) return;
        if (running) { jump(ROD.TMAX); return; }
        if (t >= ROD.TMAX) { cancelAnimationFrame(raf); t = 0; said = 'The rods are cool again, with new beads. Start heating when you are ready.'; paint(); ctx.changed(); return; }
        go();
      });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function events(a, b) {
      const ev = [];
      mats.forEach((m) => ROD.BEADS.forEach((x) => { const tm = meltAt(m, x); if (tm > a && tm <= b) ev.push([tm, m, x]); }));
      return ev.sort((p, q) => p[0] - q[0]);
    }
    function summary() {
      const parts = mats.map((m) => { const n = fallen(m, ROD.TMAX); return n === 4 ? `${m}, all four (the last at ${Math.round(meltAt(m, 8))} s)` : n ? `${m}, ${n} of four` : `${m}, none`; });
      return `After 5 minutes, the beads that fell: ${parts.join('; ')}.`;
    }
    function jump(to) {
      cancelAnimationFrame(raf); running = false;
      const ev = events(t, to); t = to;
      if (t >= ROD.TMAX) said = summary();
      else if (ev.length) { const [tm, m, x] = ev[ev.length - 1]; said = `At ${Math.round(tm)} s, the bead ${x} cm along the ${m} rod melted and fell.`; }
      paint(); ctx.changed();
    }
    function go() {
      cancelAnimationFrame(raf); t = 0; said = '';
      if (!motion) { jump(ROD.TMAX); return; }
      running = true; ctx.changed();
      const t0 = performance.now();
      const step = (now) => {
        if (!host.isConnected) return;
        const nt = Math.min(ROD.TMAX, ((now - t0) / 1000) * 25), ev = events(t, nt);
        t = nt;
        if (ev.length) { const [tm, m, x] = ev[ev.length - 1]; said = `At ${Math.round(tm)} s, the bead ${x} cm along the ${m} rod melted and fell.`; }
        if (t >= ROD.TMAX) { running = false; said = summary(); paint(); ctx.changed(); return; }
        paint(); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    function svg() {
      let g = `<path class="ht-tank" d="M8 ${Y0 - 24}H${X0 - 4}V${H - 6}H8Z"/>`;
      g += `<text x="8" y="${Y0 - 30}">boiling water</text>`;
      mats.forEach((m, i) => {
        const y = Y0 + i * GAP, R = RODS[m];
        for (let k = 0; k < 20; k++) {
          const xm = (k + 0.5) * 0.5, u = (rodT(m, xm, t) - ROD.TA) / (ROD.TH - ROD.TA);
          g += `<rect x="${f(X0 + k * PX / 2)}" y="${y - 4}" width="${f(PX / 2 + 0.4)}" height="8" style="fill:${warm(u, R.base)}"/>`;
        }
        g += `<rect class="ht-rod" x="${X0 - 14}" y="${y - 4}" width="${f(14 + 10 * PX)}" height="8" rx="2" style="fill:none"/>`;
        g += `<text x="${X0 + 10 * PX}" y="${y - 9}" text-anchor="end">${R.name}</text>`;
        g += `<line class="ht-bench" x1="${X0}" y1="${y + 30}" x2="${X0 + 10 * PX}" y2="${y + 30}"/>`;
        ROD.BEADS.forEach((x) => {
          const gone = meltAt(m, x) <= t, cx = X0 + x * PX;
          g += gone ? `<ellipse class="ht-wax gone" cx="${cx}" cy="${y + 27}" rx="6" ry="3"/>` : `<circle class="ht-wax" cx="${cx}" cy="${y + 9}" r="5.5"/>`;
        });
      });
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      stage.svg.setAttribute('aria-label', `Rods of ${mats.join(', ')} held in boiling water, with four wax beads along each. ${mats.map((m) => `${m}: ${fallen(m)} beads fallen`).join('. ')}.`);
      read.innerHTML = rows([['Time heated', nb(`${Math.round(t)} s`)], ...mats.map((m) => [RODS[m].name, `${fallen(m)} of 4 beads fallen`, true])]);
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = running ? 'Skip to 5 minutes' : t >= ROD.TMAX ? 'Start again' : 'Start heating'; b.disabled = frozen; }
      note.textContent = nb(said || (t ? 'Heating.' : 'The beads are stuck on with wax, which melts at 60 °C. Start heating and watch which beads fall first.'));
    }
    paint();
    return {
      ready() { return !goal || (!running && t >= allAt()); },
      check() {
        if (!goal) return { ok: true };
        return mats.some((m) => fallen(m) === 4) ? { ok: true } : { ok: false, msg: 'No rod has dropped all four beads yet. Keep heating.' };
      },
      retry() { said = ''; paint(); },
      reveal() { if (t < ROD.TMAX) jump(ROD.TMAX); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- vibes: how conduction passes energy along ---------- */
  const VIBE = { metal: { name: 'a metal', D: 3.0 }, nonmetal: { name: 'a nonmetal', D: 0.12 } }; // columns² a second
  const VT = 10; // seconds of heating
  S.widget('vibes', (host, cfg, ctx) => {
    const W = 340, H = 178, NC = 10, NR = 3, X0 = 70, DX = 26, Y0 = 62, DY = 27, R = 8;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const pick = !fixed && (cfg.mats || (ctx.free && cfg.mats !== false));
    let mat = cfg.mat || 'metal', t = cfg.t == null ? 0 : cfg.t, raf = 0, jig = 0, frozen = fixed, said = '', running = false;
    const ran = new Set();
    const motion = !S.reducedMotion();
    const colT = (j, tt = t) => (tt <= 0 ? ROD.TA : ROD.TA + (ROD.TH - ROD.TA) * erfc((j + 0.5) / (2 * Math.sqrt(VIBE[mat].D * tt))));
    const amp = (j) => 0.5 + 4.2 * (colT(j) - ROD.TA) / (ROD.TH - ROD.TA);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'The particles inside a rod');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed) {
      if (pick) {
        chips = el('div', 'fc-chips', Object.keys(VIBE).map((k) => `<button class="fc-chip" type="button" data-m="${k}">${k === 'metal' ? 'Metal' : 'Nonmetal'}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-m]'); if (!b || frozen || running || b.dataset.m === mat) return; mat = b.dataset.m; t = 0; said = `Now the rod is ${VIBE[mat].name}, cool all along. Heat its left end.`; paint(); ctx.changed(); });
      }
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Heat the left end</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen || running) return; if (t >= VT) { t = 0; said = ''; paint(); ctx.changed(); return; } go(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function finish() {
      running = false; ran.add(mat);
      const far = Math.round(colT(NC - 1));
      said = mat === 'metal'
        ? `The particles at the heated end vibrate more vigorously and knock into their neighbours, which vibrate more vigorously too. In ${VT} s the vibration has been passed all the way along: the far end is at ${far} °C.`
        : `The particles at the heated end vibrate more vigorously, but in ${VT} s the vibration has been passed only a short way along: the far end is still at ${far} °C.`;
      paint(); ctx.changed();
    }
    function go() {
      cancelAnimationFrame(raf); t = 0; said = '';
      if (!motion) { t = VT; finish(); return; }
      running = true; ctx.changed();
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; t = Math.min(VT, ((now - t0) / 1000) * 2); if (t >= VT) { finish(); jiggle(); return; } paint(); raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    /** Keep the particles vibrating while the widget is on screen. */
    function jiggle() {
      if (!motion || jig) return;
      const step = () => { if (!host.isConnected) { jig = 0; return; } if (!running) paint(); jig = requestAnimationFrame(step); };
      jig = requestAnimationFrame(step);
    }
    function svg() {
      const now = motion ? performance.now() / 1000 : 0;
      let g = `<rect class="ht-hot" x="10" y="${Y0 - 22}" width="34" height="${DY * (NR - 1) + 44}" rx="4"/>`;
      g += `<text x="27" y="${Y0 - 30}" text-anchor="middle">heated</text>`;
      g += `<text x="${X0 + (NC - 1) * DX}" y="${Y0 - 30}" text-anchor="end">far end</text>`;
      for (let j = 0; j < NC; j++) {
        const a = amp(j);
        for (let i = 0; i < NR; i++) {
          const ph = (i * 7 + j * 3) % 11;
          const dx = motion ? a * Math.sin(now * 23 + ph) : 0, dy = motion ? a * Math.cos(now * 19 + ph * 1.7) : 0;
          const cx = X0 + j * DX, cy = Y0 + i * DY;
          if (a > 1.2) g += `<circle class="ht-halo" cx="${cx}" cy="${cy}" r="${f(R + a)}"/>`;
          g += `<circle class="ht-pt" cx="${f(cx + dx)}" cy="${f(cy + dy)}" r="${R}" style="fill:${warm((a - 0.5) / 4.2, 'color-mix(in srgb,var(--ink) 30%,var(--paper))')}"/>`;
        }
      }
      g += `<text x="${X0 - 12}" y="${H - 8}">a ring shows a particle vibrating more vigorously</text>`;
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      stage.svg.setAttribute('aria-label', `The particles inside a rod of ${VIBE[mat].name}, heated at the left end for ${Math.round(t)} seconds. The far end is at ${Math.round(colT(NC - 1))} degrees Celsius.`);
      read.innerHTML = rows([['The rod', VIBE[mat].name, true], ['Time heated', nb(`${n1(t)} s`)], ['Far end', nb(`${Math.round(colT(NC - 1))} °C`)]]);
      if (chips) chips.querySelectorAll('[data-m]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.m === mat)); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = t >= VT ? 'Cool it and start again' : 'Heat the left end'; b.disabled = frozen || running; }
      note.textContent = nb(said || (t ? 'Heating.' : `A rod of ${VIBE[mat].name}, cool all along. Its particles vibrate a little, in fixed positions.`));
    }
    paint();
    if (t > 0) jiggle();
    return {
      ready() { return !goal || (!running && (goal.both ? ran.size === 2 : ran.size > 0)); },
      check() {
        if (!goal) return { ok: true };
        if (goal.both && ran.size < 2) return { ok: false, msg: 'Now heat the other material for the same time.' };
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        cancelAnimationFrame(raf); running = false;
        if (goal && goal.both) { ran.add('metal'); ran.add('nonmetal'); }
        t = VT; finish(); jiggle();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); cancelAnimationFrame(jig); jig = 0; },
    };
  });

  /* ---------- convect: convection currents in water and in a room ---------- */
  const SPOTS = { left: 'the left corner', mid: 'the middle', right: 'the right corner', none: 'not at all' };
  const SPOT_X = { left: 84, mid: 170, right: 256, none: 170 };
  /** A loop round a box, as a path: up the side at xs, across the top, down the far side, back along the bottom. */
  function loop(xs, xf, yt, yb, r, upFirst) {
    const s = Math.sign(xf - xs);
    const up = `M${xs} ${yb}V${yt + r}Q${xs} ${yt} ${xs + s * r} ${yt}H${xf - s * r}Q${xf} ${yt} ${xf} ${yt + r}V${yb - r}Q${xf} ${yb} ${xf - s * r} ${yb}H${xs + s * r}Q${xs} ${yb} ${xs} ${yb - r}`;
    if (upFirst) return up;
    return `M${xs} ${yt}V${yb - r}Q${xs} ${yb} ${xs + s * r} ${yb}H${xf - s * r}Q${xf} ${yb} ${xf} ${yb - r}V${yt + r}Q${xf} ${yt} ${xf - s * r} ${yt}H${xs + s * r}Q${xs} ${yt} ${xs} ${yt + r}`;
  }
  const head = (x, y, dir) => { const d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], p = [-d[1], d[0]]; return `<path class="ht-arrh" d="M${f(x + d[0] * 6)} ${f(y + d[1] * 6)}L${f(x - d[0] * 4 + p[0] * 5)} ${f(y - d[1] * 4 + p[1] * 5)}L${f(x - d[0] * 4 - p[0] * 5)} ${f(y - d[1] * 4 - p[1] * 5)}Z"/>`; };
  S.widget('convect', (host, cfg, ctx) => {
    const room = cfg.fluid === 'room';
    const W = 340, H = room ? 230 : 236;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    let spot = cfg.heat || 'left', dev = cfg.device || 'heater', place = cfg.place || 'low';
    let p = cfg.at === 'end' ? 1 : 0, on = cfg.at === 'end', raf = 0, frozen = fixed, said = '', done = cfg.at === 'end';
    const motion = !S.reducedMotion();
    const spots = !fixed && !room && (cfg.spots || (ctx.free && cfg.spots !== false) || (goal && goal.rise));
    const places = !fixed && room && cfg.places !== false;
    const devices = !fixed && room && (cfg.devices || (ctx.free && cfg.devices !== false));
    const circulates = () => (room ? (dev === 'heater') === (place === 'low') : spot !== 'none');
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, room ? 'A room seen from the side' : 'A beaker of water with a crystal of dye');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const rowsOf = [];
    if (devices) rowsOf.push(['d', [['heater', 'Heater'], ['cooler', 'Air conditioner']]]);
    if (places) rowsOf.push(['p', [['low', 'Low, near the floor'], ['high', 'High, near the ceiling']]]);
    if (spots) rowsOf.push(['s', [['left', 'Left corner'], ['mid', 'Middle'], ['right', 'Right corner'], ['none', 'No flame']]]);
    const chipEls = rowsOf.map(([k, list]) => {
      const c = el('div', 'fc-chips', list.map(([v, label]) => `<button class="fc-chip" type="button" data-${k}="${v}">${label}</button>`).join(''));
      w.appendChild(c);
      c.addEventListener('click', (ev) => {
        const b = ev.target.closest(`[data-${k}]`); if (!b || frozen) return;
        const v = b.dataset[k];
        if (k === 'd') { if (v === dev) return; dev = v; }
        if (k === 'p') { if (v === place) return; place = v; }
        if (k === 's') { if (v === spot) return; spot = v; }
        cancelAnimationFrame(raf); on = false; done = false; p = 0;
        said = room ? `The ${devName()} is now ${place === 'low' ? 'low, near the floor' : 'high, near the ceiling'}. Switch it on.` : spot === 'none' ? 'No flame now. Watch the dye.' : `The flame is now under ${SPOTS[spot]}. Light it and watch the dye.`;
        paint(); ctx.changed();
      });
      return [k, c];
    });
    let btns = null;
    if (!fixed) {
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go"></button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen) return; if (on && done) { on = false; done = false; p = 0; said = ''; paint(); ctx.changed(); return; } if (!on) go(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const devName = () => (dev === 'heater' ? 'heater' : 'air conditioner');
    function finish() {
      done = true; p = 1;
      if (room) {
        if (dev === 'heater') said = place === 'low'
          ? 'The air beside the heater warms, expands and becomes less dense, so it rises. Cooler, denser air sinks on the far side and flows back along the floor to be warmed: a convection current warms the whole room.'
          : 'The warmed air is already at the top. Being less dense, it stays there, so no current forms: the ceiling is warm and the floor stays cold.';
        else said = place === 'high'
          ? 'The air beside the air conditioner cools, contracts and becomes denser, so it sinks. Warmer air rises on the far side to take its place: a convection current cools the whole room.'
          : 'The cooled air is already at the bottom. Being denser, it stays there, so no current forms: the floor is cool and the top of the room stays hot.';
      } else said = spot === 'none'
        ? 'With no flame, the dye only spreads slowly from the crystal. No current carries it round.'
        : spot === 'mid'
          ? 'The water above the flame warms, expands and becomes less dense, so it rises, carrying the dye. It spreads across the top, cools, and sinks down both sides: two convection currents.'
          : `The water above the flame warms, expands and becomes less dense, so it rises up the ${spot} side, carrying the dye. It crosses the top, cools, sinks down the far side and comes back along the bottom: a convection current.`;
      paint(); ctx.changed();
    }
    function go() {
      cancelAnimationFrame(raf); on = true; done = false; p = 0; said = ''; ctx.changed();
      if (!motion) { finish(); return; }
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; p = Math.min(1, (now - t0) / 4500); if (p >= 1) { finish(); return; } paint(); raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    function svgWater() {
      let g = `<rect class="ht-water" x="58" y="58" width="224" height="140"/><path class="ht-glass" d="M56 36V200H284V36"/>`;
      const hx = SPOT_X[spot];
      if (spot !== 'none') g += `<path class="ht-flame2" d="M${hx - 11} 228Q${hx - 12} 214 ${hx} 204Q${hx + 12} 214 ${hx + 11} 228Z"/><path class="ht-flame" d="M${hx - 6} 228Q${hx - 6} 219 ${hx} 212Q${hx + 6} 219 ${hx + 6} 228Z"/>`;
      const XL = 80, XR = 260, YT = 74, YB = 186, RR = 16, run = on && motion && done ? ' run' : '';
      const paths = spot === 'none' ? [] : spot === 'mid' ? [loop(170, XL, YT, YB, RR, true), loop(170, XR, YT, YB, RR, true)] : spot === 'left' ? [loop(XL, XR, YT, YB, RR, true)] : [loop(XR, XL, YT, YB, RR, true)];
      if (on) {
        if (spot === 'none') g += `<ellipse class="ht-blob" cx="170" cy="190" rx="${f(8 + 18 * p)}" ry="${f(4 + 7 * p)}"/>`;
        paths.forEach((d) => { g += `<path class="ht-dye" d="${d}" pathLength="100" stroke-dasharray="${f(p * 100)} 200"/>`; });
        if (done) {
          paths.forEach((d) => { g += `<path class="ht-flow${run}" d="${d}"/>`; });
          const heads = spot === 'mid' ? [[170, 120, 'up'], [XL, 130, 'down'], [XR, 130, 'down'], [125, YT, 'left'], [215, YT, 'right'], [125, YB, 'right'], [215, YB, 'left']]
            : spot === 'left' ? [[XL, 130, 'up'], [170, YT, 'right'], [XR, 130, 'down'], [170, YB, 'left']] : [[XR, 130, 'up'], [170, YT, 'left'], [XL, 130, 'down'], [170, YB, 'right']];
          if (spot !== 'none') heads.forEach(([x, y, dir]) => { g += head(x, y, dir); });
          if (spot === 'left' || spot === 'right') {
            const L = spot === 'left';
            g += `<text class="halo" x="${L ? 92 : 248}" y="122" text-anchor="${L ? 'start' : 'end'}">warmer water</text><text class="halo" x="${L ? 92 : 248}" y="137" text-anchor="${L ? 'start' : 'end'}">rises</text>`;
            g += `<text class="halo" x="${L ? 248 : 92}" y="122" text-anchor="${L ? 'end' : 'start'}">cooler water</text><text class="halo" x="${L ? 248 : 92}" y="137" text-anchor="${L ? 'end' : 'start'}">sinks</text>`;
          } else if (spot === 'mid') {
            g += `<text class="halo" x="180" y="152">rises</text><text class="halo" x="92" y="152">sinks</text><text class="halo" x="248" y="152" text-anchor="end">sinks</text>`;
          }
        }
      }
      g += `<rect class="ht-xtal" x="${hx - 4}" y="191" width="8" height="6" rx="1"/>`;
      g += `<text x="170" y="28" text-anchor="middle">water</text>`;
      return g;
    }
    function svgRoom() {
      const X0 = 30, X1 = 310, YT = 26, YB = 204, low = place === 'low';
      let g = `<rect class="ht-room" x="${X0}" y="${YT}" width="${X1 - X0}" height="${YB - YT}"/>`;
      const hot = dev === 'heater', loops = circulates();
      if (on) {
        if (loops) g += `<rect class="${hot ? 'ht-warmair' : 'ht-coolair'}" x="${X0 + 1}" y="${YT + 1}" width="${X1 - X0 - 2}" height="${YB - YT - 2}" style="opacity:${f(0.15 + 0.6 * p)}"/>`;
        else if (hot) g += `<rect class="ht-warmair" x="${X0 + 1}" y="${YT + 1}" width="${X1 - X0 - 2}" height="${f(20 + 46 * p)}"/>`;
        else g += `<rect class="ht-coolair" x="${X0 + 1}" y="${f(YB - 21 - 46 * p)}" width="${X1 - X0 - 2}" height="${f(20 + 46 * p)}"/>`;
      }
      const dy = low ? YB - 30 : YT + 4;
      g += `<rect class="${hot ? 'ht-heater' : 'ht-ac'}" x="${X0 + 3}" y="${dy}" width="34" height="26" rx="3"/>`;
      for (let k = 1; k < 4; k++) g += `<line class="ht-slat" x1="${X0 + 7}" y1="${dy + k * 6.5}" x2="${X0 + 33}" y2="${dy + k * 6.5}"/>`;
      g += `<text x="${X0 + 3}" y="${low ? YB + 17 : YT - 7}">${hot ? 'heater' : 'air conditioner'}</text>`;
      const XL = 80, XR = 278, LT = 48, LB = 178, RR = 18;
      if (on && loops) {
        const d = hot ? loop(XL, XR, LT, LB, RR, true) : loop(XL, XR, LT, LB, RR, false);
        g += `<path class="ht-air" d="${d}" pathLength="100" stroke-dasharray="${f(p * 100)} 200"/>`;
        if (done) {
          g += `<path class="ht-flow${motion ? ' run' : ''}" d="${d}"/>`;
          (hot ? [[XL, 113, 'up'], [180, LT, 'right'], [XR, 113, 'down'], [180, LB, 'left']] : [[XL, 113, 'down'], [180, LB, 'right'], [XR, 113, 'up'], [180, LT, 'left']]).forEach(([x, y, dir]) => { g += head(x, y, dir); });
          g += `<text class="halo" x="${XL + 12}" y="118">${hot ? 'warm air rises' : 'cool air sinks'}</text><text class="halo" x="${XR - 12}" y="118" text-anchor="end">${hot ? 'cooler air sinks' : 'warmer air rises'}</text>`;
        }
      } else if (on && done) {
        g += hot ? `<text class="halo" x="${X1 - 10}" y="${YT + 40}" text-anchor="end">warm air stays up here</text><text class="halo" x="${X1 - 10}" y="${YB - 12}" text-anchor="end">still cold down here</text>`
          : `<text class="halo" x="${X1 - 10}" y="${YT + 22}" text-anchor="end">still hot up here</text><text class="halo" x="${X1 - 10}" y="${YB - 32}" text-anchor="end">cool air stays down here</text>`;
      }
      g += `<line class="ht-bench" x1="${X0 - 10}" y1="${YB}" x2="${X1 + 10}" y2="${YB}"/>`;
      return g;
    }
    function dyeWords() {
      if (!on) return room ? (dev === 'heater' ? 'cold all through' : 'hot all through') : 'a crystal at the bottom';
      if (!done) return room ? 'changing' : 'moving';
      if (room) return circulates() ? (dev === 'heater' ? 'warmed all through' : 'cooled all through') : dev === 'heater' ? 'warm at the ceiling, cold at the floor' : 'cool at the floor, hot higher up';
      return spot === 'none' ? 'spreads slowly where it is' : spot === 'mid' ? 'rises in the middle, sinks at both sides' : `rises on the ${spot}, sinks on the ${spot === 'left' ? 'right' : 'left'}`;
    }
    function paint() {
      stage.svg.innerHTML = room ? svgRoom() : svgWater();
      stage.svg.setAttribute('aria-label', room ? `A room seen from the side, with ${dev === 'heater' ? 'a heater' : 'an air conditioner'} ${place === 'low' ? 'low, near the floor' : 'high, near the ceiling'}${on ? ', switched on' : ''}. The room: ${dyeWords()}.` : `A beaker of water with a crystal of purple dye at the bottom, heated at ${SPOTS[spot]}. The dye: ${dyeWords()}.`);
      read.innerHTML = rows(room ? [[cap(devName()), place === 'low' ? 'low, near the floor' : 'high, near the ceiling', true], ['The room', dyeWords(), true]] : [['Heated at', SPOTS[spot], true], ['The dye', dyeWords(), true]]);
      chipEls.forEach(([k, c]) => c.querySelectorAll(`[data-${k}]`).forEach((b) => { const cur = k === 'd' ? dev : k === 'p' ? place : spot; b.setAttribute('aria-pressed', String(b.dataset[k] === cur)); b.disabled = frozen; }));
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = on && done ? (room ? 'Switch it off' : 'Start again') : room ? 'Switch it on' : spot === 'none' ? 'Watch the dye' : 'Light the flame'; b.disabled = frozen || (on && !done); }
      note.textContent = said || (on ? 'Watch.' : room ? `A ${dev === 'heater' ? 'cold room in a country with winters' : 'hot room on a Singapore afternoon'}. Switch the ${devName()} on.` : 'A crystal of purple dye lies at the bottom of the water.');
    }
    const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());
    paint();
    return {
      ready() { return !goal || done; },
      check() {
        if (!goal) return { ok: true };
        if (goal.rise) {
          if (spot === goal.rise) return { ok: true };
          if (spot === 'none') return { ok: false, msg: 'With no flame, the dye barely moves.' };
          return { ok: false, msg: `The dye rose above the flame, under ${SPOTS[spot]}. Where must the flame be for it to rise ${goal.rise === 'mid' ? 'in the middle' : `on the ${goal.rise}`}?` };
        }
        if (goal.warm) return circulates() && dev === 'heater' ? { ok: true } : { ok: false, msg: 'The warm air stayed at the ceiling, and the floor is still cold. Where must the air be warmed, so that it rises through the room?' };
        if (goal.cool) return circulates() && dev === 'cooler' ? { ok: true } : { ok: false, msg: 'The cool air stayed near the floor, and the top of the room is still hot. Cool air sinks: where should it start?' };
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        if (goal && goal.rise) spot = goal.rise;
        if (goal && goal.warm) { dev = 'heater'; place = 'low'; }
        if (goal && goal.cool) { dev = 'cooler'; place = 'high'; }
        cancelAnimationFrame(raf); on = true; finish();
      },
      lock(on2) { frozen = on2 || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
