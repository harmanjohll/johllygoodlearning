/* =========================================================
   Secondary Studio: rigs, the apparatus for investigations
   shadowrig  a lamp, a card and a screen with a ruler (Physics)
   diffrig    a drop of dye in water at a chosen temperature (Chemistry)
   agarrig    agar cubes soaked in dye, then cut open (Biology)
   factorrig  any whole number and its factor pairs (Mathematics)
   A rig shows the apparatus and its controls and gives a reading
   when asked: read() for the current setting (or null while a run
   is going), at(x) for a setting chosen by code. See inquiry.js.
   The numbers come from the physics, not from a table: shadow
   height from similar triangles, diffusion time from how fast
   particles move in water (the viscosity of water at each
   temperature), the dye in agar from a fixed depth reached in a
   fixed time. Each rig says so, and says what a real one would
   add. Class prefix: rg-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f1 = (v) => Math.round(v * 10) / 10;

  S.css('rigs', `
.rg{display:grid;gap:10px;justify-items:center;width:100%}
.rg-stage{position:relative;width:100%;max-width:520px;line-height:0}
.rg-svg{width:100%;height:auto}
.rg-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.rg-svg text.num{font:500 12px var(--mono);fill:var(--ink2)}
.rg-svg text.key{font:600 13px var(--text);fill:var(--ink)}
.rg-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.rg-svg .ray{stroke:var(--subj);stroke-width:1.1;opacity:.5}
.rg-svg .edge{stroke:var(--subj);stroke-width:2}
.rg-svg .shade{fill:color-mix(in srgb,var(--ink) 14%,transparent)}
.rg-svg .scr{stroke:var(--ink3);stroke-width:3;stroke-linecap:round}
.rg-svg .shd{stroke:var(--ink);stroke-width:6}
.rg-svg .card{stroke:var(--ink);stroke-width:6;stroke-linecap:round}
.rg-svg .lamp{fill:var(--subj)}
.rg-svg .lampr{stroke:var(--subj);stroke-width:1.6;stroke-linecap:round}
.rg-svg .tick{stroke:var(--ink3);stroke-width:1}
.rg-svg .bench{stroke:var(--line2);stroke-width:1.4}
.rg-svg .glass{fill:none;stroke:var(--ink2);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.rg-svg .water{fill:color-mix(in srgb,var(--physics) 9%,var(--paper))}
.rg-svg .wp{fill:none;stroke:var(--ink3);stroke-width:1.1}
.rg-svg .dp{fill:var(--subj)}
.rg-svg .therm{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.rg-svg .merc{fill:var(--shu)}
.rg-svg .agar{fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.rg-svg .agar2{fill:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.rg-svg .dye{fill:color-mix(in srgb,var(--subj) 72%,var(--paper))}
.rg-svg .dyeb{fill:color-mix(in srgb,var(--subj) 30%,transparent);stroke:var(--ink3);stroke-width:1.2}
.rg-svg .core{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3}
.rg-svg .dim{stroke:var(--ink2);stroke-width:1.1}
.rg-svg .knife{stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4}
.rg-svg .fl{font:500 15px var(--mono);fill:var(--ink)}
.rg-svg .fl.lone{fill:var(--shu);font-weight:600}
.rg-svg .arc{fill:none;stroke:var(--subj);stroke-width:1.8;opacity:.8}
.rg-svg .arc.lone{stroke:var(--shu);opacity:1}
.rg-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.rg-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.rg-ctl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
.rg-ctl .lab2{font-size:15px;color:var(--ink2);min-width:120px;text-align:center}
.rg-ctl .val{font:500 20px var(--mono);color:var(--ink);min-width:86px;text-align:center}
.rg-ctl .btn{min-height:44px}
.rg-range{width:min(100%,300px);accent-color:var(--subj);min-height:44px}
.rg-note{font-size:15px;color:var(--ink2);text-align:center;min-height:22px;max-width:46ch}
.rg-small{font-size:13.5px;color:var(--ink3);text-align:center;max-width:52ch}
.rg-pairs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.rg-pairs span{font:500 15px var(--mono);padding:5px 10px;border-radius:6px;border:1.5px solid var(--line2);background:var(--paper)}
.rg-pairs span.lone{border-color:var(--shu)}
`);

  function stepper(w, o) { // { label, fmt(v), min, max, step, value, onChange(v), big }
    const box = el('div', 'rg-ctl', `${o.big ? `<button class="nw-step" type="button" data-d="-${o.big}" aria-label="${o.minus} by ${o.big}">−${o.big}</button>` : ''}<button class="nw-step" type="button" data-d="-1" aria-label="${o.minus}">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${o.plus}">+</button>${o.big ? `<button class="nw-step" type="button" data-d="${o.big}" aria-label="${o.plus} by ${o.big}">+${o.big}</button>` : ''}`);
    if (o.big) box.querySelectorAll('.nw-step').forEach((b) => { if (Math.abs(+b.dataset.d) > 1) b.style.cssText = 'width:auto;padding:0 10px;border-radius:22px;font-size:16px'; });
    const lab = el('div', 'rg-small', o.label); w.appendChild(lab); w.appendChild(box);
    let v = o.value, off = false;
    const val = box.querySelector('.val');
    const paint = () => { val.textContent = o.fmt(v); box.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d; b.disabled = off || (d < 0 ? v <= o.min : v >= o.max); }); };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const nv = clamp(+(v + (+b.dataset.d) * o.step).toFixed(6), o.min, o.max); if (nv === v) return; v = nv; paint(); o.onChange(v); });
    paint();
    return { get: () => v, set(nv) { v = nv; paint(); }, lock(on) { off = on; paint(); } };
  }

  /* ---------- shadowrig: how tall is the shadow? ---------- */
  S.rig('shadowrig', (host, cfg, api) => {
    const W = 340, H = 252, lx = 22, ly = 124, sx = lx + 280, hh = 20; // 10 units to 1 cm; card 4 cm, lamp to screen 28 cm
    let d = cfg.d || 16, off = false;
    const h = (dd) => f1(4 * 28 / dd);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A lamp, a card 4 cm tall and a screen with a ruler, seen from the side"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Distance from the lamp to the card', fmt: (v) => `${v} cm`, min: 6, max: 26, step: 2, value: d, minus: 'Move the card towards the lamp', plus: 'Move the card away from the lamp', onChange: (v) => { d = v; draw(); api.changed(); } });
    const note = el('div', 'rg-small', 'Kept the same: the lamp, the card (4 cm tall) and the screen, 28 cm from the lamp. Heights are read off the ruler to the nearest 0.1 cm.'); w.appendChild(note);
    function draw() {
      const cx = lx + d * 10, sh = hh * (sx - lx) / (cx - lx);
      let g = `<line class="bench" x1="6" y1="${H - 8}" x2="${W - 6}" y2="${H - 8}"/>`;
      for (let k = -5; k <= 5; k++) { const ty = ly + k * 24, yc = ly + (ty - ly) * (cx - lx) / (sx - lx); g += Math.abs(yc - ly) <= hh ? `<line class="ray" x1="${lx}" y1="${ly}" x2="${cx}" y2="${f1(yc)}"/>` : `<line class="ray" x1="${lx}" y1="${ly}" x2="${sx}" y2="${ty}"/>`; }
      g += `<path class="shade" d="M${cx} ${ly - hh}L${sx} ${f1(ly - sh)}L${sx} ${f1(ly + sh)}L${cx} ${ly + hh}Z"/>`;
      g += `<line class="edge" x1="${lx}" y1="${ly}" x2="${sx}" y2="${f1(ly - sh)}"/><line class="edge" x1="${lx}" y1="${ly}" x2="${sx}" y2="${f1(ly + sh)}"/>`;
      g += `<line class="scr" x1="${sx}" y1="8" x2="${sx}" y2="${H - 8}"/><line class="shd" x1="${sx}" y1="${f1(ly - sh)}" x2="${sx}" y2="${f1(ly + sh)}"/>`;
      // the ruler on the screen, zero at the bottom of the shadow's range
      for (let c = 0; c <= 22; c++) { const y = H - 14 - c * 10; if (y < 6) break; g += `<line class="tick" x1="${sx + 4}" y1="${y}" x2="${sx + (c % 5 ? 9 : 14)}" y2="${y}"/>`; if (c % 5 === 0) g += `<text class="num" x="${sx + 17}" y="${y + 4}">${c}</text>`; }
      g += `<line class="card" x1="${cx}" y1="${ly - hh}" x2="${cx}" y2="${ly + hh}"/><line class="tick" x1="${cx}" y1="${ly + hh + 4}" x2="${cx}" y2="${H - 8}"/>`;
      g += `<circle class="lamp" cx="${lx}" cy="${ly}" r="7"/>`;
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g += `<line class="lampr" x1="${f1(lx + 10 * Math.cos(a))}" y1="${f1(ly + 10 * Math.sin(a))}" x2="${f1(lx + 15 * Math.cos(a))}" y2="${f1(ly + 15 * Math.sin(a))}"/>`; }
      g += `<text class="halo" x="${lx - 8}" y="${ly + 36}">lamp</text><text class="halo" x="${cx}" y="${ly - hh - 9}" text-anchor="middle">card</text><text class="halo" x="${sx - 8}" y="20" text-anchor="end">screen</text>`;
      svg.innerHTML = g;
      read.innerHTML = `<span>Lamp to card</span><b>${d} cm</b><span>Height of the shadow</span><b>${h(d).toFixed(1)} cm</b>`;
    }
    draw();
    return {
      read: () => ({ x: d, y: h(d) }),
      at: (x) => ({ x, y: h(x) }),
      lock(on) { off = on; st.lock(on); },
    };
  });

  /* ---------- diffrig: a drop of dye in water ---------- */
  // Viscosity of water in mPa s at 10, 20, ... 80 °C. Particles move more freely in runnier, warmer water.
  const ETA = { 10: 1.307, 20: 1.002, 30: 0.798, 40: 0.653, 50: 0.547, 60: 0.467, 70: 0.404, 80: 0.355 };
  const WOB = { 10: 1.02, 20: 0.97, 30: 1.03, 40: 0.98, 50: 1.01, 60: 0.99, 70: 1.02, 80: 0.98 }; // the spread of a stopwatch judgement
  const spreadTime = (T) => Math.round(300 / (1.002 / 293.15) * ETA[T] / (T + 273.15) * WOB[T]);
  S.rig('diffrig', (host, cfg, api) => {
    const W = 340, H = 236, bx0 = 60, bx1 = 250, by0 = 34, by1 = 212, r = 4.2;
    const still = S.reducedMotion();
    let T = cfg.T || 20, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const NW = 34, ND = 30;
    const wx = [], wy = [], dhx = [], dhy = [], dsx = [], dsy = [], ph = [];
    for (let i = 0; i < NW; i++) { wx.push(bx0 + 12 + rnd() * (bx1 - bx0 - 24)); wy.push(by0 + 26 + rnd() * (by1 - by0 - 36)); }
    for (let i = 0; i < ND; i++) { dhx.push(bx0 + 10 + rnd() * (bx1 - bx0 - 20)); dhy.push(by0 + 24 + rnd() * (by1 - by0 - 32)); dsx.push((bx0 + bx1) / 2 + (rnd() - 0.5) * 18); dsy.push(by0 + 30 + rnd() * 14); ph.push(rnd() * 6.28); }
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A beaker of water with a thermometer; a drop of dye spreads through it"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Temperature of the water', fmt: (v) => `${v} °C`, min: 10, max: 80, step: 10, value: T, minus: 'Cooler water', plus: 'Warmer water', onChange: (v) => { T = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Add a drop of dye</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Kept the same: 200 cm³ of water, one drop of dye, the same beaker, no stirring. The clock is sped up. The times come from how fast particles move in water at each temperature; a real beaker also has currents that stir it.'));
    const tEnd = () => spreadTime(T);
    function reset() { cancelAnimationFrame(raf); state = 'ready'; p = 0; draw(0); api.changed(); }
    function frame(now) {
      if (!host.isConnected) return;
      const dur = 1500 + tEnd() * 9; // ms on screen
      p = clamp((now - t0) / dur, 0, 1);
      draw(now / 1000);
      if (p < 1) raf = requestAnimationFrame(frame); else { state = 'done'; draw(now / 1000); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off) return;
      if (state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(0); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw(time) {
      const sp = Math.sqrt((T + 273.15) / 293.15) * (1.002 / ETA[T]) ** 0.35; // how lively the particles look
      const e = p < 1 ? 1 - (1 - p) ** 2.2 : 1;
      let g = `<path class="water" d="M${bx0} ${by0 + 14}H${bx1}V${by1 - 6}Q${bx1} ${by1} ${bx1 - 6} ${by1}H${bx0 + 6}Q${bx0} ${by1} ${bx0} ${by1 - 6}Z"/>`;
      for (let i = 0; i < NW; i++) { const a = time * 2.2 * sp + i * 1.7; g += `<circle class="wp" cx="${f1(wx[i] + Math.sin(a) * 3 * sp)}" cy="${f1(wy[i] + Math.cos(a * 1.3) * 3 * sp)}" r="${r}"/>`; }
      if (state !== 'ready') {
        for (let i = 0; i < ND; i++) {
          const a = time * 2.6 * sp + ph[i];
          const x = dsx[i] + (dhx[i] - dsx[i]) * e + Math.sin(a) * 2.6 * sp, y = dsy[i] + (dhy[i] - dsy[i]) * e + Math.cos(a * 1.2) * 2.6 * sp;
          g += `<circle class="dp" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`;
        }
      }
      g += `<path class="glass" d="M${bx0 - 6} ${by0}H${bx0}V${by1 - 6}Q${bx0} ${by1} ${bx0 + 6} ${by1}H${bx1 - 6}Q${bx1} ${by1} ${bx1} ${by1 - 6}V${by0}H${bx1 + 6}"/>`;
      // thermometer
      const tx = 288, ty0 = 30, ty1 = 196, lev = ty1 - 14 - (T / 100) * (ty1 - ty0 - 30);
      g += `<rect class="therm" x="${tx - 6}" y="${ty0}" width="12" height="${ty1 - ty0}" rx="6"/><circle class="therm" cx="${tx}" cy="${ty1}" r="10"/><circle class="merc" cx="${tx}" cy="${ty1}" r="7"/><rect class="merc" x="${tx - 2.5}" y="${f1(lev)}" width="5" height="${f1(ty1 - lev)}"/>`;
      g += `<text class="num" x="${tx + 14}" y="${f1(lev + 4)}">${T} °C</text>`;
      svg.innerHTML = g;
      const clock = Math.round(p * tEnd());
      read.innerHTML = `<span>Temperature</span><b>${T} °C</b><span>Time</span><b>${state === 'ready' ? '0 s' : `${clock} s`}</b>`;
      go.textContent = state === 'done' ? 'Empty and refill the beaker' : state === 'running' ? 'Watching the dye' : 'Add a drop of dye';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Set the temperature, then add the drop.' : state === 'running' ? 'The dye particles are spreading among the water particles.' : `The colour is even all through the water after ${tEnd()} s. Record it, or change the temperature and run it again.`;
    }
    draw(0);
    return {
      read: () => (state === 'done' ? { x: T, y: tEnd() } : null),
      at: (x) => ({ x, y: spreadTime(x) }),
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.spreadTime = spreadTime;

  /* ---------- agarrig: how far into a cube does the dye get? ---------- */
  const DEPTH = 0.35; // cm reached in 10 minutes, the same for every cube
  const core = (s) => Math.max(0, f1(s - 2 * DEPTH));
  const reached = (s) => Math.round(100 * (1 - (core(s) / s) ** 3));
  S.rig('agarrig', (host, cfg, api) => {
    const W = 340, H = 214, still = S.reducedMotion();
    let s = cfg.s || 2, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="An agar cube in a dish of dye, and the cube cut in half"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Length of each side of the cube', fmt: (v) => `${v.toFixed(1)} cm`, min: 0.5, max: 4, step: 0.5, value: s, minus: 'A smaller cube', plus: 'A bigger cube', onChange: (v) => { s = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Soak for 10 minutes, then cut</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Kept the same: the dye, its strength, the time (10 minutes) and the temperature. In this simulation the dye moves 0.35 cm into the agar in that time, the same for every cube.'));
    function reset() { cancelAnimationFrame(raf); state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) return;
      p = clamp((now - t0) / 1700, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const soak = clamp(p / 0.7, 0, 1), cut = clamp((p - 0.7) / 0.3, 0, 1);
      // left: the dish and the cube, 22 units to 1 cm
      const k = 22, a = s * k, dx = a * 0.42, dy = a * 0.3, cx = 78, base = 168;
      let g = `<path class="dyeb" d="M14 ${base - 16}H142V${base + 6}Q142 ${base + 14} 134 ${base + 14}H22Q14 ${base + 14} 14 ${base + 6}Z"/>`;
      const x0 = cx - (a + dx) / 2, y0 = base - a;
      const tint = state === 'ready' ? '' : ` style="fill:color-mix(in srgb,var(--subj) ${Math.round(18 + 54 * soak)}%,var(--paper))"`;
      g += `<path class="agar2"${tint} d="M${f1(x0 + a)} ${f1(y0)}L${f1(x0 + a + dx)} ${f1(y0 - dy)}V${f1(base - dy)}L${f1(x0 + a)} ${base}Z"/>`;
      g += `<path class="agar"${tint} d="M${f1(x0)} ${f1(y0)}L${f1(x0 + dx)} ${f1(y0 - dy)}H${f1(x0 + a + dx)}L${f1(x0 + a)} ${f1(y0)}Z"/>`;
      g += `<rect class="agar"${tint} x="${f1(x0)}" y="${f1(y0)}" width="${f1(a)}" height="${f1(a)}"/>`;
      g += `<text x="78" y="${H - 8}" text-anchor="middle">in the dye</text>`;
      // right: the cut face, 34 units to 1 cm
      const K = 30, A = s * K, fx0 = 246 - A / 2, fy0 = 100 - A / 2;
      if (cut > 0) {
        const dd = DEPTH * K * soak, c = Math.max(0, A - 2 * dd);
        g += `<g opacity="${cut.toFixed(2)}"><rect class="dye" x="${f1(fx0)}" y="${f1(fy0)}" width="${f1(A)}" height="${f1(A)}"/>${c > 0 ? `<rect class="core" x="${f1(fx0 + dd)}" y="${f1(fy0 + dd)}" width="${f1(c)}" height="${f1(c)}"/>` : ''}`;
        g += `<line class="dim" x1="${f1(fx0)}" y1="${f1(fy0 + A + 10)}" x2="${f1(fx0 + A)}" y2="${f1(fy0 + A + 10)}"/><text class="num" x="246" y="${f1(fy0 + A + 23)}" text-anchor="middle">${s.toFixed(1)} cm</text>`;
        if (c > 0 && state === 'done') g += `<text class="num halo" x="246" y="${f1(fy0 + A / 2 + 4)}" text-anchor="middle">${core(s).toFixed(1)} cm</text>`;
        g += '</g>';
        g += `<text x="246" y="${H - 8}" text-anchor="middle">cut in half</text>`;
      } else {
        g += `<rect class="agar" x="${f1(fx0)}" y="${f1(fy0)}" width="${f1(A)}" height="${f1(A)}" style="opacity:.35;stroke-dasharray:4 4"/>`;
        g += `<text x="246" y="${H - 8}" text-anchor="middle">the cut face appears here</text>`;
      }
      svg.innerHTML = g;
      const v = s ** 3, cv = core(s) ** 3;
      read.innerHTML = state === 'done'
        ? `<span>Volume of the cube</span><b>${v.toFixed(2)} cm³</b><span>Clear core, ${core(s).toFixed(1)} cm across</span><b>${cv.toFixed(2)} cm³</b><span>Volume the dye reached</span><b>${(v - cv).toFixed(2)} cm³</b><span>Share of the cube reached</span><b>${reached(s)}%</b>`
        : `<span>Side of the cube</span><b>${s.toFixed(1)} cm</b><span>Volume of the cube</span><b>${v.toFixed(2)} cm³</b>`;
      go.textContent = state === 'done' ? 'Cut a fresh cube' : state === 'running' ? 'Soaking' : 'Soak for 10 minutes, then cut';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Choose a size, then soak it.' : state === 'running' ? (cut > 0 ? 'Cutting it in half to see inside.' : 'The dye is moving into the agar from every face.') : core(s) > 0 ? `The dye has coloured a band ${DEPTH} cm deep all round. The clear core in the middle is ${core(s).toFixed(1)} cm across.` : 'The dye has reached the very centre: the whole cube is coloured.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: s, y: reached(s) } : null),
      at: (x) => ({ x, y: reached(x) }),
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.agarReached = reached;

  /* ---------- factorrig: any number and its factors ---------- */
  const factors = (n) => { const a = []; for (let k = 1; k <= n; k++) if (n % k === 0) a.push(k); return a; };
  S.rig('factorrig', (host, cfg, api) => {
    const W = 340, H = 150;
    let n = cfg.n || 12, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const st = stepper(w, { label: 'Choose a whole number from 1 to 60', fmt: (v) => String(v), min: 1, max: 60, step: 1, big: 10, value: n, minus: 'Smaller number', plus: 'Bigger number', onChange: (v) => { n = v; draw(); api.changed(); } });
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The factors of the number in order, with each factor joined to its partner"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const pairs = el('div', 'rg-pairs'); w.appendChild(pairs);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Each arc joins two factors that multiply to make the number.'));
    function draw() {
      const fs = factors(n), m = fs.length, y = 118;
      const xs = fs.map((_, k) => (m === 1 ? W / 2 : 22 + k * (W - 44) / (m - 1)));
      let g = '';
      for (let k = 0; k < Math.ceil(m / 2); k++) {
        const j = m - 1 - k;
        if (j === k) { g += `<circle class="arc lone" cx="${f1(xs[k])}" cy="${y - 26}" r="10"/>`; continue; }
        const x1 = xs[k], x2 = xs[j], rr = (x2 - x1) / 2;
        g += `<path class="arc" d="M${f1(x1)} ${y - 14}A${f1(rr)} ${f1(Math.min(rr, 92))} 0 0 1 ${f1(x2)} ${y - 14}"/>`;
      }
      const small = m > 9;
      g += fs.map((v, k) => `<text class="fl${m % 2 && k === (m - 1) / 2 ? ' lone' : ''}" x="${f1(xs[k])}" y="${y + 4}" text-anchor="middle"${small ? ' style="font-size:12px"' : ''}>${v}</text>`).join('');
      svg.innerHTML = g;
      const pr = []; for (let k = 0; k < Math.ceil(m / 2); k++) pr.push([fs[k], fs[m - 1 - k]]);
      pairs.innerHTML = pr.map(([a, b]) => `<span class="${a === b ? 'lone' : ''}">${a} × ${b}</span>`).join('');
      read.innerHTML = `<span>Number</span><b>${n}</b><span>How many factors</span><b>${m}</b>`;
    }
    draw();
    return {
      read: () => ({ x: n, y: factors(n).length, list: factors(n).join(', ') }),
      at: (x) => ({ x, y: factors(x).length, list: factors(x).join(', ') }),
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.factors = factors;
})();
