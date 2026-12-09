/* =========================================================
   Secondary Studio: electrical systems at work (physics)
   heater   a coil of wire in a beaker of water, joined to a battery
            and a switch: switch on for 2 minutes and read how much
            the water warms. More cells, a larger current, more heat.
   emagnet  an iron nail with a coil of insulated wire round it, over
            a dish of paper clips: switch on and it holds clips, switch
            off and they fall. More cells or more turns hold more.
   fuse     an extension cord with a fuse in its plug: plug in
            appliances and the current in the cable rises; above the
            fuse's rating the fuse's thin wire melts and breaks the
            circuit. A thick wire in place of the fuse lets the cable
            overheat instead.
   boil     a kettle of 1 litre of water at 30 °C, with a power chosen
            from its base, beside a clock: the energy each second, the
            time to boil, and the same energy converted every time.
   bill     a home's main appliances, their power and hours a day, as
            bars of kilowatt hours, with the energy used in 30 days and
            its cost; hours on steppers, filament or LED lamps.

   Models. heater: the coil is 2 Ω and the cells have no resistance of
   their own (as in circuits.js), the water is 100 g at 30 °C, and no
   heat is lost in 2 minutes, so the rise is power × time ÷ (100 g ×
   4.2 J/g °C). The rise grows faster than the current (four times for
   twice the current), which is Upper Secondary; the screens only ever
   compare larger and smaller. emagnet: the coil is 1.5 Ω, so each cell
   drives 1 A; the clips held are 3 for each ampere for each 20 turns,
   illustrative (a real electromagnet's pull grows less than this as
   its iron fills up). fuse: appliance currents are those on the
   230 V mains for typical powers, rounded; a fuse here melts as soon
   as the current is above its rating, where a real fuse takes a
   little more, for a short time. boil: 1.0 kg of water warmed by 70 °C
   needs 294 000 J (4.2 J/g °C), and no heat is lost, so the time is
   294 000 ÷ power. bill: typical powers, rounded (an air conditioner
   1000 W, a fridge 50 W on average, as it switches itself on and off, a
   television 100 W, five lamps of 60 W filament or 9 W LED, a 2200 W
   kettle for 15 minutes), and a supposed price of 30 cents a kWh.
   Uses Studio.fc (forces.js) and Studio.circuitArt (circuits.js).
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, stageOf, stepper } = S.fc;
  const nb = (t) => String(t).replace(/(\d) (V|A|Ω|°C)(?![a-z])/g, '$1\u00a0$2');
  const label = (x, y, t, anchor = 'middle', cls = 'halo') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const motion = (host, D, onStep, onEnd) => {
    if (S.reducedMotion()) { onStep(1); onEnd(); return 0; }
    const t0 = performance.now();
    let raf = 0;
    const step = (t) => { if (!host.isConnected) return; const k = Math.min(1, (t - t0) / D); onStep(k); if (k < 1) raf = requestAnimationFrame(step); else onEnd(); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };
  const cells = (n, x, y) => `<g transform="translate(${x} ${y})">${S.circuitArt.cellSVG(n)}</g><text class="ck-n" x="${f(x - (n * 6 + (n - 1) * 10) / 2 - 8)}" y="${y - 6}" text-anchor="middle" style="font-size:12px">+</text>`;
  const cw = (n) => S.circuitArt.cellHalf(n);
  // a switch on a horizontal wire from x1 to x2 at y, open or closed
  const switchH = (x1, x2, y, closed) => `<circle class="el-term" cx="${x1}" cy="${y}" r="2.6"/><circle class="el-term" cx="${x2}" cy="${y}" r="2.6"/>` + (closed ? `<line class="ck-w" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>` : `<line class="ck-w" x1="${x1}" y1="${y}" x2="${f(x2 - 3)}" y2="${y - 11}"/>`);

  S.css('elec', `
.fc-svg .el-term{fill:var(--paper);stroke:var(--ink);stroke-width:1.5}
.fc-svg .el-water{fill:color-mix(in srgb,var(--physics) 22%,var(--paper));stroke:none}
.fc-svg .el-coil{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round}
.fc-svg .el-coil.hot{stroke:color-mix(in srgb,var(--shu) 70%,var(--ink))}
.fc-svg .el-heat{fill:none;stroke:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke-width:1.4;stroke-linecap:round}
.fc-svg .el-tube{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.fc-svg .el-red{fill:var(--shu);stroke:none}
.fc-svg .el-tick{stroke:var(--ink3);stroke-width:1}
.fc-svg .el-nail{fill:#8b8d92;stroke:var(--ink2);stroke-width:1}
.fc-svg .el-turn{stroke:#b8733a;stroke-width:2;stroke-linecap:round}
.fc-svg .el-clip{fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .el-dish{fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.fc-svg .el-box{fill:var(--paper);stroke:var(--ink2);stroke-width:1.3}
.fc-svg .el-plug{fill:color-mix(in srgb,var(--ink) 7%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.fc-svg .el-pin{fill:#b9a04a;stroke:var(--ink2);stroke-width:.8}
.fc-svg .el-fuse{fill:color-mix(in srgb,var(--ink) 4%,var(--paper));stroke:var(--ink);stroke-width:1.3}
.fc-svg .el-fw{fill:none;stroke:var(--ink);stroke-width:1}
.fc-svg .el-cable{fill:none;stroke:var(--ink2);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .el-cable.warm{stroke:color-mix(in srgb,var(--shu) 55%,var(--ink2))}
.fc-svg .el-cable.hot{stroke:var(--shu)}
.fc-svg .el-tag{fill:var(--paper);stroke:var(--ink3);stroke-width:1.1}
.fc-svg .el-tag.on{stroke:var(--subj);stroke-width:1.6}
.fc-svg text.el-t{font:500 10.5px var(--text);fill:var(--ink)}
.fc-svg text.el-t.off{fill:var(--ink3)}
.fc-svg text.el-r{font:500 11px var(--mono);fill:var(--ink2)}
`);

  /* ---------- heater: the heating effect ---------- */
  const COIL = 2, MASS = 100, C = 4.2, T0 = 30, SECS = 120;
  const heatRise = (n) => { const I = 1.5 * n / COIL; return I * I * COIL * SECS / (MASS * C); };
  S.heatRise = heatRise;
  S.widget('heater', (host, cfg, ctx) => {
    const W = 340, H = 236, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let n = cfg.cells || 2, k = cfg.at === 'end' ? 1 : 0, on = false, stop = 0, frozen = fixed;
    const runs = {};
    if (k === 1) runs[n] = heatRise(n);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A coil of wire in a beaker of water, joined to a battery and a switch');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let cstep = null, btns = null;
    const lo = (cfg.cellsCtl || [1, 4])[0], hi = (cfg.cellsCtl || [1, 4])[1];
    if (!fixed && cfg.cellsCtl !== false) cstep = stepper(w, { label: 'Cells in the battery', fmt: (v) => String(v), min: lo, max: hi, step: 1, value: n, minus: 'One cell fewer', plus: 'One more cell', onChange: (v) => { n = v; k = 0; paint(); ctx.changed(); } });
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen || on) return;
        if (k >= 1) { k = 0; paint(); ctx.changed(); return; }
        on = true; paint();
        stop = motion(host, 2400, (v) => { k = v; paint(); }, () => { on = false; k = 1; runs[n] = heatRise(n); paint(); ctx.changed(); });
      });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const temp = () => T0 + heatRise(n) * k;
    function art() {
      const by = 226, bx1 = 84, bx2 = 252, btop = 112, lvl = 132;
      const I = 1.5 * n / COIL, live = on;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      h += `<rect class="el-water" x="${bx1 + 1.5}" y="${lvl}" width="${bx2 - bx1 - 3}" height="${by - 3.5 - lvl}" rx="3"/>`;
      h += `<path class="chglass" d="M${bx1} ${btop}V${by - 6}Q${bx1} ${by - 2} ${bx1 + 4} ${by - 2}H${bx2 - 4}Q${bx2} ${by - 2} ${bx2} ${by - 6}V${btop}"/>`;
      // the battery and switch on the top wire, the leads down into the water
      const L = 104, R = 178, top = 40, bx = 108, sw1 = 150, sw2 = 170;
      h += `<path class="ck-w" d="M${L} 196V76H64V${top}H${f(bx - cw(n))}M${f(bx + cw(n))} ${top}H${sw1}M${sw2} ${top}H${R}V196"/>`;
      h += cells(n, bx, top) + switchH(sw1, sw2, top, live);
      h += label(bx, top - 20, `${(1.5 * n).toFixed(1)} V`, 'middle', 'ck-r');
      // the coil, a helix between the two leads
      let d = '';
      for (let i = 0; i <= 140; i++) { const t = i / 140, x = L + 4 + (R - L - 8) * t + 4 * Math.cos(2 * Math.PI * 7 * t), y = 192 + 9 * Math.sin(2 * Math.PI * 7 * t); d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; }
      h += `<path class="ck-w" d="M${L} 196V192H${L + 4}M${R} 196V192H${R - 4}"/><path class="el-coil${live ? ' hot' : ''}" d="${d}"/>`;
      if (live) for (let i = 0; i < 4; i++) { const x = L + 14 + i * 18, y0 = 176 - ((k * 60 + i * 7) % 26); h += `<path class="el-heat" d="M${x} ${f(y0)}q4 -4 0 -8q-4 -4 0 -8"/>`; }
      h += label((L + R) / 2, 218, 'coil of wire');
      // the thermometer
      const tx = 226, yT = (T) => 194 - (T - 25) * 6.2, T = temp();
      h += `<rect class="el-tube" x="${tx - 4}" y="64" width="8" height="140" rx="4"/><circle class="el-red" cx="${tx}" cy="206" r="7"/><rect class="el-red" x="${tx - 1.8}" y="${f(yT(T))}" width="3.6" height="${f(206 - yT(T))}"/>`;
      for (let t = 25; t <= 40; t += 5) h += `<line class="el-tick" x1="${tx + 4}" y1="${f(yT(t))}" x2="${tx + 9}" y2="${f(yT(t))}"/>`;
      h += `<path class="el-tick" d="M${tx + 9} ${f(yT(T))}H${bx2 + 6}"/>` + label(bx2 + 9, f(yT(T) + 4), nb(`${T.toFixed(1)} °C`), 'start', 'ck-r');
      h += label(tx, 56, 'thermometer');
      if (live || k >= 1) h += label(L - 6, 100, nb(`${I.toFixed(2)} A`), 'end', 'ck-r');
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      const I = 1.5 * n / COIL, T = temp();
      stage.svg.setAttribute('aria-label', `A coil of wire in 100 g of water, joined to a battery of ${n} cell${n > 1 ? 's' : ''} and a switch, which is ${on ? 'closed' : 'open'}. The water is at ${T.toFixed(1)} degrees Celsius.`);
      const r = [[n > 1 ? 'Battery' : 'Cell', nb(`${(1.5 * n).toFixed(1)} V`)], ['Current in the coil', on || k >= 1 ? nb(`${I.toFixed(2)} A`) : nb('0 A')], ['Water', nb(`${T.toFixed(1)} °C`)]];
      Object.keys(runs).sort().forEach((c) => r.push([`Rise in 2 minutes, ${c} cell${c > 1 ? 's' : ''}`, nb(`${runs[c].toFixed(1)} °C`)]));
      read.innerHTML = rows(r);
      if (btns) { const b = btns.querySelector('button'); b.textContent = on ? 'Two minutes pass' : k >= 1 ? 'Pour in fresh water' : 'Switch on for 2 minutes'; b.disabled = frozen || on; }
      if (cstep) cstep.lock(frozen || on);
      note.classList.remove('bad');
      note.textContent = nb(on ? 'The current flows through the coil, and the coil heats the water.'
        : k >= 1 ? `In 2 minutes the water warmed from 30.0 °C to ${T.toFixed(1)} °C, a rise of ${heatRise(n).toFixed(1)} °C, with ${I.toFixed(2)} A in the coil. The switch is open again.`
        : 'Fresh water at 30.0 °C. Choose the battery, then switch on.');
    }
    paint();
    const want = goal && goal.rise;
    return {
      ready: () => !goal || Object.keys(runs).length > 0,
      check() {
        if (!goal) return { ok: true };
        if (!Object.keys(runs).length) return { ok: false, msg: 'Switch on for 2 minutes first.' };
        const best = Math.max(...Object.values(runs));
        if (want && !(best >= want)) return { ok: false, msg: nb(`The water warmed by only ${best.toFixed(1)} °C. What would make a larger current flow in the coil?`) };
        if (goal.compare && Object.keys(runs).length < goal.compare) return { ok: false, msg: 'Now try a different battery, starting again with fresh water, and compare.' };
        return { ok: true };
      },
      retry() { if (stop) stop(); on = false; k = 0; paint(); },
      reveal() { if (stop) stop(); on = false; n = cfg.solution || hi; if (cstep) cstep.set(n); k = 1; runs[n] = heatRise(n); paint(); },
      lock(v) { frozen = v || fixed; paint(); },
      destroy() { if (stop) stop(); },
      get state() { return { n, k, runs: { ...runs } }; },
    };
  });

  /* ---------- emagnet: the magnetic effect ---------- */
  const MAXC = 18;
  const clipsFor = (n, turns) => Math.min(MAXC, Math.round(3 * n * turns / 20));
  S.clipsFor = clipsFor;
  S.widget('emagnet', (host, cfg, ctx) => {
    const W = 340, H = 240, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let n = cfg.cells || 1, turns = cfg.turns || 20, on = !!cfg.on, frozen = fixed, held = 0, best = 0, dropped = false, said = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'An electromagnet over a dish of paper clips');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let cstep = null, chips = null, btns = null;
    if (!fixed && cfg.cellsCtl !== false) { const [lo, hi] = cfg.cellsCtl || [1, 3]; cstep = stepper(w, { label: 'Cells in the battery', fmt: (v) => String(v), min: lo, max: hi, step: 1, value: n, minus: 'One cell fewer', plus: 'One more cell', onChange: (v) => { n = v; said = ''; after(); } }); }
    if (!fixed && cfg.turnsCtl) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-t]'); if (!b || frozen) return; turns = +b.dataset.t; said = `The coil now has ${turns} turns.`; after(); });
    }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen) return;
        on = !on;
        if (!on && held > 0) dropped = true;
        said = on ? '' : held > 0 ? 'The clips fall back into the dish: with no current, the nail is no longer a magnet.' : '';
        after();
      });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function after() { held = on ? clipsFor(n, turns) : 0; best = Math.max(best, held); paint(); ctx.changed(); }
    const clip = (x, y, a = 0) => `<path class="el-clip" transform="translate(${f(x)} ${f(y)}) rotate(${a})" d="M-5 -2H4A2 2 0 0 1 4 2H-4A1.4 1.4 0 0 1 -4 -0.8H3"/>`;
    function art() {
      const top = 40, nx = 170, ny0 = 64, ny1 = 148;
      let h = '';
      // the circuit: battery and switch on the top wire, leads down to the coil
      const bx = 130, sw1 = 204, sw2 = 224;
      h += `<path class="ck-w" d="M${nx - 8} 80H86V${top}H${f(bx - cw(n))}M${f(bx + cw(n))} ${top}H${sw1}M${sw2} ${top}H254V136H${nx + 8}"/>`;
      h += cells(n, bx, top) + switchH(sw1, sw2, top, on);
      h += label(bx, top - 20, nb(`${(1.5 * n).toFixed(1)} V`), 'middle', 'ck-r');
      // the nail and its coil
      h += `<rect class="el-nail" x="${nx - 9}" y="${ny0 - 6}" width="18" height="6" rx="1"/><path class="el-nail" d="M${nx - 4} ${ny0}H${nx + 4}V${ny1}L${nx} ${ny1 + 9}L${nx - 4} ${ny1}Z"/>`;
      const shown = turns / 2;
      for (let i = 0; i < shown; i++) { const y = 82 + (54 * i) / Math.max(1, shown - 1); h += `<line class="el-turn" x1="${nx - 8}" y1="${f(y + 1.5)}" x2="${nx + 8}" y2="${f(y - 1.5)}"/>`; }
      h += label(nx - 16, 114, 'iron nail', 'end') + label(nx + 16, 114, `${turns} turns`, 'start');
      // the dish and the clips
      h += `<ellipse class="el-dish" cx="${nx}" cy="226" rx="66" ry="8"/>`;
      const inDish = MAXC - held;
      for (let i = 0; i < inDish; i++) { const x = nx - 50 + ((i * 37) % 100), y = 224 + ((i * 5) % 5) - 2; h += clip(x, y, (i * 47) % 60 - 30); }
      for (let i = 0; i < held; i++) { const r = Math.floor(i / 4), c = i % 4; h += clip(nx - 18 + c * 12, ny1 + 13 + r * 10, r % 2 ? 12 : -12); }
      h += label(nx + 74, 230, 'paper clips', 'start');
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', `An iron nail with a coil of ${turns} turns, joined to a battery of ${n} cell${n > 1 ? 's' : ''} and a switch, which is ${on ? 'closed' : 'open'}. It holds ${held} paper clip${held === 1 ? '' : 's'}.`);
      read.innerHTML = rows([[n > 1 ? 'Battery' : 'Cell', nb(`${(1.5 * n).toFixed(1)} V`)], ['Current in the coil', nb(on ? `${n.toFixed(2)} A` : '0 A')], ['Turns in the coil', String(turns)], ['Clips held', String(held)]]);
      if (chips) chips.innerHTML = [20, 40].map((t) => `<button class="fc-chip" type="button" data-t="${t}" aria-pressed="${turns === t}"${frozen ? ' disabled' : ''}>${t} turns</button>`).join('');
      if (btns) { const b = btns.querySelector('button'); b.textContent = on ? 'Switch off' : 'Switch on'; b.disabled = frozen; }
      if (cstep) cstep.lock(frozen);
      note.classList.remove('bad');
      note.textContent = said ? `${said}${on ? ` It holds ${held} clip${held === 1 ? '' : 's'}.` : ''}` : on ? `The current makes the nail a magnet: it holds ${held} paper clip${held === 1 ? '' : 's'}.` : 'The switch is open. The nail holds no clips.';
    }
    after();
    return {
      ready: () => !goal || best > 0,
      check() {
        if (!goal) return { ok: true };
        if (!best) return { ok: false, msg: 'Switch on the current first.' };
        if (goal.clips && best < goal.clips) return { ok: false, msg: `The electromagnet held ${best} clips at most. What could make it stronger?` };
        if (goal.drop && !dropped) return { ok: false, msg: 'Now switch off. What happens to the clips?' };
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() { const s = cfg.solution || {}; n = s.cells || 3; turns = s.turns || turns; if (cstep) cstep.set(n); on = true; after(); if (goal && goal.drop) { on = false; dropped = true; said = 'The clips fall back into the dish: with no current, the nail is no longer a magnet.'; held = 0; paint(); } },
      lock(v) { frozen = v || fixed; paint(); },
      destroy() {},
      get state() { return { n, turns, on, held, best, dropped }; },
    };
  });

  /* ---------- fuse: overloading and the fuse ---------- */
  const APPL = {
    kettle: { name: 'kettle', I: 9.6 },
    dryer: { name: 'hair dryer', I: 6.5 },
    iron: { name: 'iron', I: 4.3 },
    cooker: { name: 'rice cooker', I: 3.0 },
    tv: { name: 'television', I: 0.4 },
    fan: { name: 'fan', I: 0.3 },
    charger: { name: 'phone charger', I: 0.1 },
  };
  S.APPLIANCES = APPL;
  const sumI = (list) => Math.round(list.reduce((s, a) => s + APPL[a].I, 0) * 10) / 10;
  const fuseName = (r) => (r == null ? 'none fitted' : r === 'wire' ? 'a thick wire' : `${r} A`);
  S.widget('fuse', (host, cfg, ctx) => {
    const W = 340, H = 240, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const offer = cfg.offer || ['kettle', 'dryer', 'cooker', 'tv', 'fan'];
    const fuses = cfg.fuses || null, cord = cfg.cord || 13, slots = 3;
    let plugged = (cfg.plugged || []).slice(), rating = cfg.fuse === undefined ? 13 : cfg.fuse, blown = false, frozen = fixed, said = '', tried = false, everBlown = false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'An extension cord with a fuse in its plug');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let achips = null, fchips = null, btns = null;
    if (!fixed && cfg.offer !== false) {
      achips = el('div', 'fc-chips'); w.appendChild(achips);
      achips.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-a]'); if (!b || frozen) return;
        const a = b.dataset.a, i = plugged.indexOf(a);
        if (i >= 0) { plugged.splice(i, 1); said = `The ${APPL[a].name} is unplugged.`; }
        else if (plugged.length >= slots) { said = 'All three sockets are in use. Unplug something first.'; paint(); return; }
        else { plugged.push(a); said = `The ${APPL[a].name} is plugged in and switched on.`; }
        tried = true; settle();
      });
    }
    if (!fixed && fuses) {
      fchips = el('div', 'fc-chips'); w.appendChild(fchips);
      fchips.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-f]'); if (!b || frozen) return;
        rating = b.dataset.f === 'wire' ? 'wire' : +b.dataset.f; blown = false; tried = true; said = `A ${fuseName(rating)} ${rating === 'wire' ? 'is put in place of the fuse' : 'fuse is fitted'}.`; settle();
      });
    }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button">Fit a new fuse</button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => { if (frozen || !blown) return; blown = false; said = `A new ${fuseName(rating)} fuse is fitted.`; settle(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const load = () => sumI(plugged);
    const current = () => (blown || rating == null ? 0 : load());
    function settle() {
      if (!blown && typeof rating === 'number' && load() > rating + 1e-9) { blown = true; everBlown = true; }
      paint(); ctx.changed();
    }
    const heat = () => (rating === 'wire' && !blown ? (load() > cord ? 'hot' : load() > cord * 0.8 ? 'warm' : '') : '');
    function art() {
      let h = '';
      // the wall socket and the plug, cut open to show the fuse
      h += `<rect class="el-box" x="8" y="80" width="26" height="60" rx="3"/>`;
      h += `<rect class="el-pin" x="34" y="96" width="10" height="4"/><rect class="el-pin" x="34" y="120" width="10" height="4"/><rect class="el-pin" x="34" y="108" width="10" height="4"/>`;
      h += `<rect class="el-plug" x="44" y="84" width="66" height="52" rx="6"/>`;
      const fx1 = 56, fx2 = 98, fy = 110;
      if (rating === 'wire') h += `<line style="stroke:var(--ink);stroke-width:3.4;stroke-linecap:round" x1="${fx1}" y1="${fy}" x2="${fx2}" y2="${fy}"/>`;
      else if (rating != null) {
        h += `<rect class="el-fuse" x="${fx1}" y="${fy - 7}" width="${fx2 - fx1}" height="14" rx="3"/><rect class="el-pin" x="${fx1 - 3}" y="${fy - 7}" width="6" height="14" rx="1.5"/><rect class="el-pin" x="${fx2 - 3}" y="${fy - 7}" width="6" height="14" rx="1.5"/>`;
        h += blown ? `<path class="el-fw" d="M${fx1 + 4} ${fy}H${(fx1 + fx2) / 2 - 5}M${(fx1 + fx2) / 2 + 5} ${fy}H${fx2 - 4}"/><circle cx="${(fx1 + fx2) / 2 - 5}" cy="${fy}" r="1.6" style="fill:var(--ink)"/><circle cx="${(fx1 + fx2) / 2 + 5}" cy="${fy}" r="1.6" style="fill:var(--ink)"/>` : `<line class="el-fw" x1="${fx1 + 4}" y1="${fy}" x2="${fx2 - 4}" y2="${fy}"/>`;
      }
      h += label(77, 74, 'the plug, cut open');
      const fl = rating === 'wire' ? ['a thick wire,', 'no fuse'] : rating == null ? ['no fuse'] : [nb(`${rating} A fuse`)].concat(blown ? ['melted'] : []);
      fl.forEach((t, i) => { h += label(77, 154 + i * 13, t); });
      // the cable to the extension, and the sockets
      const hc = heat();
      h += `<path class="el-cable${hc ? ' ' + hc : ''}" d="M110 110C150 110 122 196 152 196"/>`;
      if (hc === 'hot') for (let i = 0; i < 3; i++) h += `<path class="el-heat" d="M${142 + i * 2} ${170 - i * 22}q4 -4 0 -8q-4 -4 0 -8"/>`;
      h += `<rect class="el-plug" x="152" y="182" width="182" height="28" rx="6"/>`;
      const xs = [184, 244, 304];
      xs.forEach((x, i) => {
        const a = plugged[i];
        h += `<circle cx="${x}" cy="196" r="9" style="fill:var(--paper);stroke:var(--ink3);stroke-width:1"/>`;
        if (a) {
          const live = current() > 0;
          h += `<rect class="el-plug" x="${x - 8}" y="186" width="16" height="20" rx="3"/><path class="ck-w" d="M${x} 186V150"/>`;
          h += `<rect class="el-tag${live ? ' on' : ''}" x="${x - 28}" y="110" width="56" height="40" rx="6"/>`;
          const nm = APPL[a].name.split(' ');
          if (nm.length > 1) h += `<text class="el-t${live ? '' : ' off'}" x="${x}" y="121" text-anchor="middle">${nm[0]}</text><text class="el-t${live ? '' : ' off'}" x="${x}" y="132" text-anchor="middle">${nm.slice(1).join(' ')}</text>`;
          else h += `<text class="el-t${live ? '' : ' off'}" x="${x}" y="130" text-anchor="middle">${APPL[a].name}</text>`;
          h += `<text class="el-r" x="${x}" y="${nm.length > 1 ? 145.5 : 144}" text-anchor="middle">${live ? nb(`${APPL[a].I.toFixed(1)} A`) : 'off'}</text>`;
        }
      });
      h += label(243, 230, nb(`${current().toFixed(1)} A in the cable`), 'middle', 'ck-r');
      return h;
    }
    function verdict() {
      if (rating == null) return 'No fuse is fitted, so the circuit is broken and nothing works.';
      if (blown) return nb(`The appliances take ${load().toFixed(1)} A, more than the fuse's ${rating} A, so its thin wire melted and broke the circuit. Everything is off, and the cable is safe.`);
      if (rating === 'wire' && load() > cord) return nb(`Nothing breaks the circuit: ${load().toFixed(1)} A flows in a cable made for ${cord} A, and the cable overheats. This is how many electrical fires start.`);
      if (!plugged.length) return nb(`Nothing is plugged in, so no current flows. The cable is made for up to ${cord} A.`);
      return nb(`Each appliance is a branch in parallel, so the current in the cable is their total: ${load().toFixed(1)} A.`);
    }
    function paint() {
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', `An extension cord with three sockets, its plug holding ${rating === 'wire' ? 'a thick wire in place of a fuse' : rating == null ? 'no fuse' : `a ${rating} amp fuse${blown ? ', melted' : ''}`}. Plugged in: ${plugged.map((a) => APPL[a].name).join(', ') || 'nothing'}. ${verdict()}`);
      const r = [['Current in the cable', nb(`${current().toFixed(1)} A`)], ['Fuse', blown ? nb(`${rating} A, melted`) : nb(fuseName(rating))], ['Cable made for', nb(`${cord} A`)]];
      if (heat() === 'hot') r.push(['Cable', 'overheating', true]);
      read.innerHTML = rows(r);
      if (achips) achips.innerHTML = offer.map((a) => `<button class="fc-chip" type="button" data-a="${a}" aria-pressed="${plugged.includes(a)}"${frozen ? ' disabled' : ''}>${APPL[a].name}</button>`).join('');
      if (fchips) fchips.innerHTML = `<span class="ck-lab">Fuse:</span>` + fuses.map((x) => `<button class="fc-chip" type="button" data-f="${x}" aria-pressed="${rating === x}"${frozen ? ' disabled' : ''}>${x === 'wire' ? 'a thick wire' : nb(`${x} A`)}</button>`).join('');
      if (btns) { const b = btns.querySelector('button'); b.disabled = frozen || !blown; b.hidden = !blown; }
      note.classList.toggle('bad', blown || heat() === 'hot');
      note.textContent = said ? `${said} ${verdict()}` : verdict();
    }
    if (typeof rating === 'number' && load() > rating) blown = true;
    paint();
    return {
      ready: () => !goal || tried,
      check() {
        if (!goal) return { ok: true };
        if (goal.blow && !everBlown) return { ok: false, msg: nb(`The current is ${load().toFixed(1)} A, below the fuse's ${rating} A. What happens to the current with each appliance plugged in?`) };
        if (goal.fuse != null) {
          if (rating == null) return { ok: false, msg: 'Choose a fuse to fit.' };
          if (blown) return { ok: false, msg: nb(`The fuse melted: ${rating} A is less than the ${load().toFixed(1)} A the appliances take in normal use.`) };
          if (rating === 'wire') return { ok: false, msg: 'Everything works, but nothing would break the circuit if the current became too large. Which fuse protects the cable?' };
          if (rating !== goal.fuse) return { ok: false, msg: nb(`Everything works, but the current would have to rise above ${rating} A before this fuse melted, more than this thin cord is made for. Which fuse is just above the normal current?`) };
        }
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        const s = cfg.solution || {};
        if (s.plugged) plugged = s.plugged.slice();
        if (s.fuse !== undefined) rating = s.fuse;
        blown = false; tried = true; said = '';
        if (typeof rating === 'number' && load() > rating) { blown = true; everBlown = true; }
        paint();
      },
      lock(v) { frozen = v || fixed; paint(); },
      destroy() {},
      get state() { return { plugged: plugged.slice(), rating, blown, load: load() }; },
    };
  });
  /* ---------- boil: power is the energy converted each second ---------- */
  const BOIL_J = 1000 * 4.2 * 70; // 1.0 kg of water from 30 °C to 100 °C, no heat lost: 294 000 J
  const boilSecs = (P) => BOIL_J / P;
  S.boilSecs = boilSecs;
  const minsec = (t) => { const s = Math.round(t), m = Math.floor(s / 60); return m ? `${m} min ${s % 60} s` : `${s} s`; };
  const joules = (j) => { const r = Math.round(j); return `${r >= 10000 ? r.toLocaleString('en-GB').replace(/,/g, '\u202f') : r}\u00a0J`; };
  S.widget('boil', (host, cfg, ctx) => {
    const W = 340, H = 220, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const powers = cfg.powers || [1000, 1500, 2200];
    let P = cfg.power || powers[0], k = cfg.at === 'end' ? 1 : 0, on = false, stop = 0, frozen = fixed;
    const runs = {};
    if (k === 1) runs[P] = boilSecs(P);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A kettle of water beside a clock');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed && powers.length > 1) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (!b || frozen || on) return; P = +b.dataset.p; k = 0; paint(); ctx.changed(); });
    }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen || on) return;
        if (k >= 1) { k = 0; paint(); ctx.changed(); return; }
        on = true; paint();
        // a kettle with less power takes longer in real time too
        stop = motion(host, 600 + boilSecs(P) * 9, (v) => { k = v; paint(); }, () => { on = false; k = 1; runs[P] = boilSecs(P); paint(); ctx.changed(); });
      });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const t = () => boilSecs(P) * k;
    function art() {
      let h = `<line class="chbench" x1="10" y1="206" x2="330" y2="206"/>`;
      // the kettle: body, spout, handle, lid, base
      const lvl = 112;
      h += `<path class="chglass" d="M70 82H166L180 196H56Z"/><path class="el-water" d="M67 ${lvl}H169L176.5 193H59.5Z"/><path class="chglass" d="M64 120L34 96L38 92L66 108"/><path class="chglass" d="M170 92C204 92 210 168 178 180"/><rect class="el-box" x="96" y="72" width="44" height="10" rx="3"/><rect class="el-plug" x="50" y="196" width="136" height="10" rx="2"/>`;
      if (on || k >= 1) for (let i = 0; i < 3; i++) { const x = 100 + i * 18, a = k >= 1 ? 1 : 0.35 + 0.65 * k; h += `<path class="el-heat" style="opacity:${f(a)}" d="M${x} 64q4 -4 0 -8q-4 -4 0 -8q4 -4 0 -8"/>`; }
      if (on) for (let i = 0; i < 6; i++) { const x = 72 + i * 18, y = 186 - ((k * 300 + i * 23) % 60); h += `<circle cx="${x}" cy="${f(y)}" r="2" style="fill:var(--paper);stroke:var(--ink3);stroke-width:.8"/>`; }
      h += label(118, 150, nb(`${P} W`), 'middle', 'ck-r');
      const T = 30 + 70 * k;
      h += label(118, 168, nb(`${T.toFixed(0)} °C`), 'middle', 'ck-r');
      // the clock: one turn is 5 minutes
      const cx = 262, cy = 112, r = 56;
      h += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.4"/>`;
      for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI, r1 = i % 2 ? r - 5 : r - 9; h += `<line class="el-tick" x1="${f(cx + r1 * Math.sin(a))}" y1="${f(cy - r1 * Math.cos(a))}" x2="${f(cx + (r - 1) * Math.sin(a))}" y2="${f(cy - (r - 1) * Math.cos(a))}"/>`; }
      [0, 1, 2, 3, 4].forEach((m) => { const a = (m / 5) * 2 * Math.PI; h += `<text class="ck-n" x="${f(cx + (r - 19) * Math.sin(a))}" y="${f(cy - (r - 19) * Math.cos(a) + 4)}" text-anchor="middle" style="font-size:10px">${m}</text>`; });
      const ang = (t() / 300) * 2 * Math.PI;
      if (t() > 0) h += `<path d="M${cx} ${cy}V${cy - r + 3}A${r - 3} ${r - 3} 0 ${ang > Math.PI ? 1 : 0} 1 ${f(cx + (r - 3) * Math.sin(ang))} ${f(cy - (r - 3) * Math.cos(ang))}Z" style="fill:color-mix(in srgb,var(--subj) 16%,transparent);stroke:none"/>`;
      h += `<line x1="${cx}" y1="${cy}" x2="${f(cx + (r - 12) * Math.sin(ang))}" y2="${f(cy - (r - 12) * Math.cos(ang))}" style="stroke:var(--ink);stroke-width:2;stroke-linecap:round"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:var(--ink)"/>`;
      h += label(cx, cy + r + 18, 'minutes');
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      const T = 30 + 70 * k;
      stage.svg.setAttribute('aria-label', `A ${P} watt kettle holding 1 litre of water at ${T.toFixed(0)} degrees Celsius, and a clock showing ${Math.round(t())} seconds.`);
      const r = [['Power of the kettle', nb(`${P} W`)], ['Energy converted each second', joules(on || k >= 1 ? P : 0)], ['Time', minsec(t())], ['Water', nb(`${T.toFixed(0)} °C`)], ['Energy converted so far', joules(P * t())]];
      Object.keys(runs).map(Number).sort((a, b) => a - b).forEach((p) => r.push([nb(`Time to boil at ${p} W`), minsec(runs[p])]));
      read.innerHTML = rows(r);
      if (chips) chips.innerHTML = powers.map((p) => `<button class="fc-chip" type="button" data-p="${p}" aria-pressed="${P === p}"${frozen || on ? ' disabled' : ''}>${nb(`${p} W`)}</button>`).join('');
      if (btns) { const b = btns.querySelector('button'); b.textContent = on ? 'Heating' : k >= 1 ? 'Pour in fresh water' : 'Switch on'; b.disabled = frozen || on; }
      note.classList.remove('bad');
      note.textContent = nb(on ? `The kettle converts ${P} J of electrical energy into heat every second.`
        : k >= 1 ? `It boiled in ${minsec(t())}, after converting about 294 000 J. Every kettle needs that much energy to boil this water.`.replace('294 000', '294\u202f000')
        : 'One litre of water at 30 °C. Choose a kettle, then switch on.');
    }
    paint();
    return {
      ready: () => !goal || Object.keys(runs).length > 0,
      check() {
        if (!goal) return { ok: true };
        const ps = Object.keys(runs).map(Number);
        if (!ps.length) return { ok: false, msg: 'Switch on and time it first.' };
        if (goal.within && !ps.some((p) => runs[p] <= goal.within)) { const p = Math.max(...ps); return { ok: false, msg: nb(`At ${p} W the water took ${minsec(runs[p])} to boil, longer than ${minsec(goal.within)}. Which kettle converts energy faster?`) }; }
        if (goal.compare && ps.length < goal.compare) return { ok: false, msg: 'Now time a kettle of a different power, with fresh water, and compare.' };
        return { ok: true };
      },
      retry() { if (stop) stop(); on = false; k = 0; paint(); },
      reveal() { if (stop) stop(); on = false; P = cfg.solution || powers[powers.length - 1]; k = 1; runs[P] = boilSecs(P); paint(); },
      lock(v) { frozen = v || fixed; paint(); },
      destroy() { if (stop) stop(); },
      get state() { return { P, k, runs: { ...runs } }; },
    };
  });

  /* ---------- bill: kilowatt hours and the cost ---------- */
  const HOME = [
    { id: 'ac', name: 'air conditioner', W: 1000, h: 8, max: 12 },
    { id: 'fridge', name: 'fridge', W: 50, h: 24, fixed: true },
    { id: 'tv', name: 'television', W: 100, h: 4, max: 8 },
    { id: 'lamps', name: 'five lamps', W: 300, h: 5, max: 8 },
    { id: 'kettle', name: 'kettle', W: 2200, h: 0.25, fixed: true },
  ];
  const LAMP = { filament: { W: 60, name: 'filament' }, led: { W: 9, name: 'LED' } };
  S.HOME = HOME;
  const kwh2 = (v) => { const t = String(+v.toFixed(3)); return t.includes('.') ? t : t + '.0'; };
  S.widget('bill', (host, cfg, ctx) => {
    const W = 340, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const tariff = cfg.tariff || 30, days = cfg.days || 30;
    const hours = {}; HOME.forEach((a) => { hours[a.id] = (cfg.hours && cfg.hours[a.id] != null) ? cfg.hours[a.id] : a.h; });
    let lamp = cfg.lamp || 'filament', frozen = fixed, said = '', tried = false;
    const H = 34 + HOME.length * 30;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'The energy each appliance uses in a day');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const steps = {};
    let lchips = null;
    if (!fixed) {
      (cfg.ctl || ['ac', 'tv', 'lamps']).forEach((id) => {
        const a = HOME.find((x) => x.id === id);
        steps[id] = stepper(w, { label: `${a.id === 'lamps' ? 'Lamps' : a.name[0].toUpperCase() + a.name.slice(1)}, hours a day`, fmt: (v) => `${v} h`, min: 0, max: a.max, step: 1, value: hours[id], minus: `${a.name[0].toUpperCase() + a.name.slice(1)}, one hour less`, plus: `${a.name[0].toUpperCase() + a.name.slice(1)}, one hour more`, onChange: (v) => { hours[id] = v; tried = true; said = ''; paint(); ctx.changed(); } });
      });
      if (cfg.lampCtl !== false) {
        lchips = el('div', 'fc-chips'); w.appendChild(lchips);
        lchips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-l]'); if (!b || frozen) return; lamp = b.dataset.l; tried = true; said = lamp === 'led' ? 'LED lamps give the same light with 9 W each in place of 60 W.' : 'Filament lamps take 60 W each.'; paint(); ctx.changed(); });
      }
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const watts = (a) => (a.id === 'lamps' ? 5 * LAMP[lamp].W : a.W);
    const day = (a) => (watts(a) / 1000) * hours[a.id];
    const total = () => HOME.reduce((s, a) => s + day(a), 0);
    const month = () => total() * days;
    const cents = () => Math.round(month() * tariff + 1e-9);
    const dollars = (c) => `$${(c / 100).toFixed(2)}`;
    const nameOf = (a) => (a.id === 'lamps' ? `five ${LAMP[lamp].name} lamps` : a.name);
    function art() {
      const x0 = 126, span = 142, max = 12;
      let h = label(8, 16, 'Energy used each day', 'start', 'el-t');
      HOME.forEach((a, i) => {
        const y = 34 + i * 30, v = day(a), bw = Math.max(v > 0 ? 1.5 : 0, (span * Math.min(v, max)) / max);
        h += `<text class="el-t" x="8" y="${y + 4}">${nameOf(a)}</text>`;
        h += `<text class="el-t off" x="8" y="${y + 16}" style="font-size:9.5px">${nb(`${watts(a)} W × ${a.id === 'kettle' ? '¼' : hours[a.id]} h`)}</text>`;
        h += `<line class="el-tick" x1="${x0}" y1="${y - 6}" x2="${x0}" y2="${y + 18}"/>`;
        h += `<rect x="${x0}" y="${y}" width="${f(bw)}" height="12" rx="2" style="fill:color-mix(in srgb,var(--subj) ${a.fixed ? 40 : 75}%,var(--paper))"/>`;
        h += `<text class="el-r" x="${f(x0 + bw + 6)}" y="${y + 10}">${nb(`${kwh2(v)} kWh`)}</text>`;
      });
      return h;
    }
    function biggest() { return HOME.slice().sort((a, b) => day(b) - day(a))[0]; }
    function paint() {
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', `Energy used each day: ${HOME.map((a) => `${nameOf(a)}, ${kwh2(day(a))} kilowatt hours`).join('; ')}.`);
      read.innerHTML = rows([['Energy used each day', nb(`${kwh2(total())} kWh`)], [`Energy used in ${days} days`, nb(`${kwh2(month())} kWh`)], [`Cost at ${tariff} cents a kWh`, dollars(cents())]]);
      if (lchips) lchips.innerHTML = ['filament', 'led'].map((l) => `<button class="fc-chip" type="button" data-l="${l}" aria-pressed="${lamp === l}"${frozen ? ' disabled' : ''}>${LAMP[l].name} lamps, ${nb(`${LAMP[l].W} W`)}</button>`).join('');
      Object.values(steps).forEach((s) => s.lock(frozen));
      const big = biggest();
      note.textContent = nb(`${said ? said + ' ' : ''}The ${nameOf(big)} ${big.id === 'lamps' ? 'use' : 'uses'} the most energy: ${kwh2(day(big))} kWh a day. In ${days} days the home uses ${kwh2(month())} kWh, which costs ${dollars(cents())}.`);
    }
    paint();
    return {
      ready: () => !goal || tried,
      check() {
        if (!goal) return { ok: true };
        if (goal.under != null && cents() >= goal.under * 100) { const big = biggest(); return { ok: false, msg: nb(`The bill is ${dollars(cents())}. The ${nameOf(big)} ${big.id === 'lamps' ? 'use' : 'uses'} the most energy, ${kwh2(day(big))} kWh a day. What could change?`) }; }
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        const s = cfg.solution || {};
        Object.entries(s.hours || {}).forEach(([id, v]) => { hours[id] = v; if (steps[id]) steps[id].set(v); });
        if (s.lamp) lamp = s.lamp;
        tried = true; said = ''; paint();
      },
      lock(v) { frozen = v || fixed; paint(); },
      destroy() {},
      get state() { return { hours: { ...hours }, lamp, cents: cents(), kwhDay: total() }; },
    };
  });
})();
