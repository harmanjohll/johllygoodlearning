/* =========================================================
   Secondary Studio: interactives for pressure (Lower Sec)
   pressblock  a brick on soft foam: turn it to change the area
               touching the foam, add masses to change the force,
               and watch the dent; pressure = force ÷ area
   straw       drinking through a straw from an open glass, or from
               a full bottle with an airtight lid: the air outside
               pushes the drink up the straw, and trapped air cannot
   tank        a tank of water on a stand with three holes at
               different depths: the deeper the hole below the
               surface, the faster its jet spurts out
   Each follows the contract in AUTHORING.md. Class prefix: pr-
   Uses the helpers forces.js shares as Studio.fc, so it loads
   after forces.js.
   Numbers used: the brick weighs 20 N (2 kg) and measures
   20 cm × 10 cm × 5 cm; each slotted mass adds 10 N. The dent is
   drawn deeper than life, 1 mm for each 0.1 N/cm², as if the foam
   squashed in proportion to the pressure. The jets follow
   Torricelli's rule (speed = √(2gh), Upper Secondary and beyond),
   so each lands 2√(depth × height of the hole above the floor)
   from the tank. The tank stands high enough that the deepest
   hole's jet always lands furthest. Only depths and landing
   distances are shown, never the rule.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, n1, cap, stageOf, stepper, arrow } = S.fc;
  /** Up to two decimal places, only when needed: 0.25, 0.6, 2. */
  const n2 = (v) => String(+(+v).toFixed(2));
  /** Keep a number with its unit on one line. */
  const nb = (t) => String(t).replace(/(\d) (mm|N|kg|cm|g)(?![a-z])/g, '$1 $2');
  let uid = 0;

  S.css('pressure', `
.fc-svg .pr-foam{fill:color-mix(in srgb,var(--shu) 16%,var(--paper));stroke:var(--ink2);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .pr-foam2{fill:color-mix(in srgb,var(--shu) 26%,var(--paper));stroke:var(--ink2);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .pr-foam3{fill:color-mix(in srgb,var(--shu) 36%,var(--paper));stroke:var(--ink2);stroke-width:1.1;stroke-linejoin:round}
.fc-svg .pr-pit{fill:color-mix(in srgb,var(--shu) 42%,var(--ink));opacity:.55}
.fc-svg .pr-b1{fill:color-mix(in srgb,var(--subj) 34%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .pr-b2{fill:color-mix(in srgb,var(--subj) 18%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .pr-b3{fill:color-mix(in srgb,var(--subj) 52%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .pr-tag{fill:var(--paper);opacity:.94}
.fc-svg .pr-mass{fill:color-mix(in srgb,var(--ink) 45%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.fc-svg .pr-glass{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.fc-svg .pr-drink{fill:color-mix(in srgb,var(--shu) 30%,var(--paper))}
.fc-svg .pr-straw{fill:color-mix(in srgb,var(--paper) 55%,transparent);stroke:var(--ink);stroke-width:1.4}
.fc-svg .pr-lid{fill:var(--ink2);stroke:var(--ink);stroke-width:1}
.fc-svg .pr-trap{fill:color-mix(in srgb,var(--ink) 6%,var(--paper))}
.fc-svg .pr-air{stroke:var(--subj);stroke-width:2.4;stroke-linecap:round;fill:none}
.fc-svg .pr-airh{fill:var(--subj)}
.fc-svg .pr-water{fill:color-mix(in srgb,var(--physics) 28%,var(--paper))}
.fc-svg .pr-wall{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.fc-svg .pr-leg{fill:color-mix(in srgb,var(--ink) 25%,var(--paper));stroke:var(--ink2);stroke-width:1}
.fc-svg .pr-floor{fill:color-mix(in srgb,var(--ink) 8%,var(--paper))}
.fc-svg .pr-fl{stroke:var(--ink2);stroke-width:1.4}
.fc-svg .pr-plug{fill:var(--ink);stroke:none}
.fc-svg .pr-jet{fill:none;stroke:color-mix(in srgb,var(--physics) 70%,var(--paper));stroke-width:3.4;stroke-linecap:round}
.fc-svg .pr-jet.run{stroke-dasharray:9 5;animation:prflow .5s linear infinite}
.fc-svg .pr-pipe{fill:none;stroke:var(--ink2);stroke-width:4;stroke-linecap:round}
.fc-svg .pr-drip{fill:none;stroke:color-mix(in srgb,var(--physics) 70%,var(--paper));stroke-width:2;stroke-dasharray:3 4}
@keyframes prflow{to{stroke-dashoffset:-14}}
`);

  /* ---------- pressblock: pressure = force ÷ area ---------- */
  const BRICK = 20, PER = 10; // N
  const FACES = {
    flat: { name: 'Lying flat', x: 20, y: 5, z: 10 }, // area touching the foam: x × z = 200 cm²
    side: { name: 'On its side', x: 20, y: 10, z: 5 }, // 100 cm²
    end: { name: 'On its end', x: 10, y: 20, z: 5 }, // 50 cm²
  };
  const areaOf = (k) => FACES[k].x * FACES[k].z;
  /** A measurement on a small paper tag, so the lines behind it do not cross it. */
  const tag = (x, y, t, anchor) => {
    const wd = t.length * 7.6 + 8, x0 = anchor === 'middle' ? x - wd / 2 : anchor === 'end' ? x - wd : x;
    const tx = anchor === 'middle' ? x : anchor === 'end' ? x - 4 : x + 4;
    return `<rect class="pr-tag" x="${f(x0)}" y="${f(y - 11.5)}" width="${f(wd)}" height="16" rx="3"/><text class="num" x="${f(tx)}" y="${f(y)}" text-anchor="${anchor}">${t}</text>`;
  };
  const times = (r) => (r === 2 ? 'twice' : r === 0.5 ? 'half' : r === 0.25 ? 'a quarter' : `${n2(r)} times`);
  const areaWords = (q) => (q === 0.5 ? 'half the area' : q === 0.25 ? 'a quarter of the area' : q === 2 ? 'twice the area' : `${n2(q)} times the area`);
  S.widget('pressblock', (host, cfg, ctx) => {
    const W = 340, H = 226, SC = 5, CX = 156, FY = 178, FX0 = 22, FX1 = 296, FH = 36, FD = 12;
    const ob = (z) => [z * SC * 0.41, -z * SC * 0.287]; // oblique depth: half scale at 35°
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const faces = cfg.faces || ['flat', 'side', 'end'];
    const maxM = cfg.maxMasses == null ? 4 : cfg.maxMasses, fixM = !!cfg.fixMasses;
    const showP = cfg.show !== false;
    let face = cfg.face || faces[0], k = cfg.masses || 0, frozen = fixed, moved = false, said = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A brick resting on soft foam');
    { // crop the empty sky: the highest the brick and its masses can reach here
      const ms0 = fixed || fixM ? [k] : [maxM];
      let top = FY - FD * SC * 0.287;
      faces.forEach((fc) => ms0.forEach((m) => { const F = FACES[fc]; top = Math.min(top, FY - F.y * SC - F.z * SC * 0.144 - (m ? 9 * m + 18 : 0)); }));
      const y0 = Math.max(0, Math.floor(top - 10));
      stage.svg.setAttribute('viewBox', `0 ${y0} ${W} ${H - y0}`);
    }
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, ms = null;
    const force = () => BRICK + PER * k, press = () => force() / areaOf(face);
    if (!fixed) {
      if (faces.length > 1) {
        chips = el('div', 'fc-chips', faces.map((id) => `<button class="fc-chip" type="button" data-f="${id}">${FACES[id].name}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-f]'); if (!b || frozen || b.dataset.f === face) return;
          const a0 = areaOf(face); face = b.dataset.f; const q = areaOf(face) / a0;
          said = `${FACES[face].name}, the same ${force()} N presses on ${areaOf(face)} cm² instead of ${a0} cm², ${areaWords(q)}, so the pressure is ${times(1 / q)} as large: the dent is ${q < 1 ? 'deeper' : 'shallower'}.`;
          moved = true; paint(); ctx.changed();
        });
      }
      if (!fixM && maxM > 0) {
        ms = stepper(w, { label: 'Masses on top, 10 N each', fmt: (v) => (v ? `${v * PER} N` : 'none'), min: 0, max: maxM, step: 1, value: k, minus: 'Take a mass off', plus: 'Add a mass',
          onChange: (v) => {
            const up = v > k; k = v;
            said = `${up ? 'Adding' : 'Taking off'} 10 N makes the force ${force()} N on the same ${areaOf(face)} cm², so the pressure ${up ? 'rises' : 'falls'}${showP ? ` to ${n2(press())} N/cm²` : ''} and the dent is ${up ? 'deeper' : 'shallower'}.`;
            moved = true; paint(); ctx.changed();
          } });
      }
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function best(max) {
      let out = null;
      const ks = fixM ? [k] : Array.from({ length: maxM + 1 }, (_, i) => i);
      faces.forEach((fc) => ks.forEach((m) => { const p = (BRICK + PER * m) / areaOf(fc); if (!out || (max ? p > out.p + 1e-9 : p < out.p - 1e-9)) out = { p, fc, m }; }));
      return out;
    }
    function svg() {
      const F = FACES[face], d = Math.min(30, press() * 16);
      const x0 = CX - (F.x * SC) / 2, x1 = CX + (F.x * SC) / 2, yb = FY + d, yt = yb - F.y * SC;
      const [bx, by] = ob(F.z), [ox, oy] = ob(FD);
      let s = '';
      s += `<path class="pr-foam2" d="M${FX0} ${FY}H${FX1}L${f(FX1 + ox)} ${f(FY + oy)}H${f(FX0 + ox)}Z"/>`;
      s += `<path class="pr-foam3" d="M${FX1} ${FY}L${f(FX1 + ox)} ${f(FY + oy)}V${f(FY + oy + FH)}L${FX1} ${FY + FH}Z"/>`;
      s += `<path class="pr-foam" d="M${FX0} ${FY}H${f(x0)}V${f(yb)}H${f(x1)}V${FY}H${FX1}V${FY + FH}H${FX0}Z"/>`;
      s += `<path class="pr-b2" d="M${f(x0)} ${f(yt)}H${f(x1)}L${f(x1 + bx)} ${f(yt + by)}H${f(x0 + bx)}Z"/>`;
      s += `<path class="pr-b3" d="M${f(x1)} ${f(yt)}L${f(x1 + bx)} ${f(yt + by)}V${f(yb + by)}L${f(x1)} ${f(yb)}Z"/>`;
      s += `<rect class="pr-b1" x="${f(x0)}" y="${f(yt)}" width="${f(x1 - x0)}" height="${f(yb - yt)}"/>`;
      if (d > 0.5) s += `<path class="pr-pit" d="M${f(x1)} ${FY}L${f(x1 + bx)} ${f(FY + by)}V${f(yb + by)}L${f(x1)} ${f(yb)}Z"/>`;
      const tx = (x0 + x1) / 2 + bx / 2, ty = yt + by / 2;
      for (let i = 0; i < k; i++) s += `<rect class="pr-mass" x="${f(tx - 15)}" y="${f(ty - 9 * (i + 1))}" width="30" height="8" rx="2.5"/>`;
      if (k) s += `<text class="halo" x="${f(tx)}" y="${f(ty - 9 * k - 6)}" text-anchor="middle">${k} × 10 N</text>`;
      s += `<text x="${FX0 + 8}" y="${FY + 24}">foam</text>`;
      s += tag(CX, Math.max(yb + 15, FY + 22), `${F.x} cm`, 'middle');
      s += tag(x0 - 6, (yt + yb) / 2 + 4, `${F.y} cm`, 'end');
      s += tag(x1 + bx + 6, yb + by - 2, `${F.z} cm`, 'start');
      return s;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      stage.svg.setAttribute('aria-label', `A brick ${FACES[face].name.toLowerCase()} on soft foam${k ? `, with ${k} masses of 10 N on top` : ''}. It presses on ${areaOf(face)} square centimetres of foam.`);
      const r = [['Force on the foam', nb(`${force()} N`)], ['Area touching the foam', nb(`${areaOf(face)} cm²`)]];
      if (showP) r.push(['Pressure', nb(`${n2(press())} N/cm²`)], ['Dent', nb(`${n1(press() * 10)} mm deep`)]);
      read.innerHTML = rows(r);
      if (chips) chips.querySelectorAll('[data-f]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.f === face)); b.disabled = frozen; });
      note.textContent = nb(said || (ms ? 'The brick weighs 20 N. Each mass on top adds 10 N.' : 'The brick weighs 20 N.'));
    }
    paint();
    return {
      ready() { return !goal || moved; },
      check() {
        if (!goal) return { ok: true };
        const p = press();
        if (goal.maxP || goal.minP) {
          const b = best(!!goal.maxP);
          if (Math.abs(p - b.p) < 1e-9) return { ok: true };
          if (face !== b.fc && areaOf(face) !== areaOf(b.fc)) return { ok: false, msg: goal.maxP ? 'That is not the deepest dent this brick can make. Which way up does it touch the least foam?' : 'That is not the shallowest dent this brick can make. Which way up does it touch the most foam?' };
          return { ok: false, msg: goal.maxP ? 'Turned the right way. Can you press harder on that area?' : 'Turned the right way. What is still adding to the force?' };
        }
        if (goal.p != null) {
          if (Math.abs(p - goal.p) < 1e-9) return { ok: true };
          return { ok: false, msg: nb(`${force()} N on ${areaOf(face)} cm² gives ${n2(p)} N/cm². You need ${n2(goal.p)} N/cm²: ${p < goal.p ? 'more force, or less area' : 'less force, or more area'}.`) };
        }
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        if (goal) {
          let b = null;
          if (goal.maxP || goal.minP) b = best(!!goal.maxP);
          else if (goal.p != null) { const ks = fixM ? [k] : Array.from({ length: maxM + 1 }, (_, i) => i); faces.forEach((fc) => ks.forEach((m) => { if (!b && Math.abs((BRICK + PER * m) / areaOf(fc) - goal.p) < 1e-9) b = { fc, m }; })); }
          if (b) { face = b.fc; k = b.m; if (ms) ms.set(k); }
        }
        moved = true;
        said = nb(`${force()} N on ${areaOf(face)} cm² gives a pressure of ${force()} ÷ ${areaOf(face)} = ${n2(press())} N/cm².`);
        paint();
      },
      lock(on) { frozen = on || fixed; if (ms) ms.lock(on); paint(); },
      destroy() {},
    };
  });

  /* ---------- straw: the air outside pushes the drink up ---------- */
  const SUCK = ['none', 'gently', 'harder', 'hard'];
  S.widget('straw', (host, cfg, ctx) => {
    const W = 340, H = 232, SX0 = 158, SX1 = 168, SBOT = 206, STOP = 30;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const lids = !fixed && (cfg.lids || (ctx.free && cfg.lids !== false));
    let lid = cfg.lid || 'open', s = cfg.suck || 0, frozen = fixed, moved = false, said = '', raf = 0;
    const motion = !S.reducedMotion();
    const surf = () => (lid === 'open' ? 126 : 106);
    const frac = () => (lid === 'open' ? [0, 0.5, 1, 1][s] : s ? 0.14 : 0);
    let lvl = frac();
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A drink and a straw');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, ss = null;
    if (!fixed) {
      if (lids) {
        chips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-l="open">Open glass</button><button class="fc-chip" type="button" data-l="sealed">Sealed bottle</button>');
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-l]'); if (!b || frozen || b.dataset.l === lid) return;
          lid = b.dataset.l;
          said = lid === 'open' ? 'The glass is open: the air around you presses on the drink.' : 'Now the bottle is full and its lid is airtight. Only a little trapped air sits above the drink.';
          if (s) said += lid === 'open' ? ' With the pressure in the straw lowered, the air outside pushes the drink up.' : ' The outside air can no longer reach the drink.';
          moved = true; go(); ctx.changed();
        });
      }
      ss = stepper(w, { label: 'How hard you suck', fmt: (v) => SUCK[v], min: 0, max: 3, step: 1, value: s, minus: 'Suck less', plus: 'Suck harder',
        onChange: (v) => {
          const up = v > s; s = v;
          if (!s) said = 'You stopped sucking. The pressure in the straw is the same as outside again, so the drink falls back.';
          else if (lid === 'sealed') said = 'You lowered the pressure in the straw, and the drink rose a little. But no outside air can reach it: as the drink leaves, the trapped air spreads out and its pressure falls, so it stops pushing the drink up.';
          else if (s === 1) said = up ? 'Sucking lowers the air pressure in the straw. The air outside, at higher pressure, pushes down on the drink and pushes it up the straw.' : 'Sucking less, the pressure in the straw rises, and the drink sinks back halfway.';
          else said = 'The pressure in the straw is lower still: the air outside pushes the drink all the way up to your mouth.';
          moved = true; go(); ctx.changed();
        } });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function go() {
      cancelAnimationFrame(raf);
      const to = frac();
      if (!motion || Math.abs(to - lvl) < 1e-3) { lvl = to; paint(); return; }
      const from = lvl, t0 = performance.now();
      const step = (t) => {
        if (!host.isConnected) return;
        const u = Math.min(1, (t - t0) / 550); lvl = from + (to - from) * (1 - (1 - u) * (1 - u));
        paint(); if (u < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    function svg() {
      const y0 = surf(), yl = y0 - lvl * (y0 - STOP - 4);
      let g = '';
      if (lid === 'open') {
        g += `<rect class="pr-drink" x="113" y="${y0}" width="98" height="${213 - y0}"/>`;
        g += `<path class="pr-glass" d="M110 92L114 214H210L214 92"/>`;
      } else {
        g += `<rect class="pr-trap" x="145" y="86" width="34" height="${y0 - 86}"/>`;
        g += `<rect class="pr-drink" x="145" y="${y0}" width="34" height="${124 - y0}"/><rect class="pr-drink" x="113" y="122" width="98" height="91" rx="9"/>`;
        g += `<path class="pr-glass" d="M144 84V120Q144 122 140 122H122Q112 122 112 132V204Q112 214 122 214H202Q212 214 212 204V132Q212 122 202 122H184Q180 122 180 120V84"/>`;
        g += `<rect class="pr-lid" x="140" y="76" width="44" height="10" rx="2"/>`;
      }
      g += `<rect class="pr-drink" x="${SX0 + 1}" y="${f(yl)}" width="${SX1 - SX0 - 2}" height="${f(SBOT - yl)}"/>`;
      g += `<rect class="pr-straw" x="${SX0}" y="${STOP}" width="${SX1 - SX0}" height="${SBOT - STOP}" rx="1.5"/>`;
      g += `<text x="${SX1 + 8}" y="${STOP + 8}">to your mouth</text>`;
      if (s && lvl < 0.99 && lid === 'open') g += `<text x="${SX0 - 8}" y="${f(Math.max(STOP + 22, Math.min(yl - 8, 60)))}" text-anchor="end">lower pressure</text>`;
      if (lid === 'open') {
        [126, 142, 194].forEach((x) => { g += arrow(x, y0 - 34, x, y0 - 3, 'pr-air'); });
        g += `<text x="222" y="${y0 - 26}">the air</text><text x="222" y="${y0 - 11}">pushes down</text>`;
      } else {
        const len = s ? 7 : 15;
        [151, 174].forEach((x) => { g += arrow(x, y0 - 3 - len, x, y0 - 2, 'pr-air'); });
        g += `<text x="188" y="100">trapped air</text>`;
        [147, 179].forEach((x) => { g += arrow(x, 50, x, 74, 'pr-air'); });
        g += `<text x="134" y="62" text-anchor="end">the air outside</text><text x="134" y="77" text-anchor="end">presses on the lid</text>`;
      }
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const fr = frac();
      const drink = fr >= 1 ? 'reaches your mouth' : !s ? 'not risen' : lid === 'open' ? 'halfway up the straw' : 'rose a little, then stopped';
      stage.svg.setAttribute('aria-label', `A straw in ${lid === 'open' ? 'an open glass' : 'a full bottle with an airtight lid'}. The drink in the straw ${drink === 'rose a little, then stopped' ? 'has risen a little and stopped' : `is ${drink === 'reaches your mouth' ? 'at your mouth' : drink === 'not risen' ? 'level with the drink around it' : drink}`}.`);
      read.innerHTML = rows([
        ['Pressure in the straw', !s ? 'the same as outside' : s === 1 ? 'a little lower' : 'lower', true],
        ['Pushing on the drink', lid === 'open' ? 'the air around you' : s ? 'trapped air, now lower' : 'trapped air', true],
        ['The drink', drink, true],
      ]);
      if (chips) chips.querySelectorAll('[data-l]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.l === lid)); b.disabled = frozen; });
      note.textContent = said || (lid === 'open' ? 'Suck on the straw and watch the drink.' : 'A full bottle with an airtight lid. Suck on the straw and watch the drink.');
    }
    paint();
    return {
      ready() { return !goal || moved; },
      check() {
        if (!goal) return { ok: true };
        if (frac() >= 1) return { ok: true };
        if (!s) return { ok: false, msg: 'You are not sucking yet.' };
        if (lid === 'sealed') return { ok: false, msg: 'The drink rose a little, then stopped. What could let the air outside push on the drink?' };
        return { ok: false, msg: 'The drink is only halfway up the straw. Lower the pressure in the straw more.' };
      },
      retry() { said = ''; paint(); },
      reveal() {
        if (lids || lid === 'open') lid = 'open';
        s = Math.max(2, s); if (ss) ss.set(s);
        said = 'With the glass open and the pressure in the straw lowered, the air outside pushes the drink up to your mouth.';
        moved = true; lvl = frac(); cancelAnimationFrame(raf); paint();
      },
      lock(on) { frozen = on || fixed; if (ss) ss.lock(on); paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- tank: water pressure rises with depth ---------- */
  const HOLES = [['A', 40], ['B', 25], ['C', 10]]; // height above the bottom of the tank, cm
  const STAND = 60, TALL = 70; // cm: the tank's bottom above the floor, and its height
  const landing = (depth, hh) => (depth > 0 ? 2 * Math.sqrt(depth * (STAND + hh)) : 0);
  S.widget('tank', (host, cfg, ctx) => {
    const W = 340, H = 246, K = 1.5, FLOOR = 222, X0 = 20, X1 = 65;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const vary = cfg.vary || ['holes', 'level'];
    let L = cfg.level == null ? 50 : cfg.level, frozen = fixed, moved = false, said = '';
    const open = new Set(cfg.open == null ? [] : cfg.open);
    const motion = !S.reducedMotion();
    const yOf = (cm) => FLOOR - cm * K, yBot = yOf(STAND);
    const depthOf = (n) => L - HOLES.find((h) => h[0] === n)[1];
    const landOf = (n) => landing(depthOf(n), HOLES.find((h) => h[0] === n)[1]);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A tank of water with three holes');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, ls = null;
    if (!fixed) {
      if (vary.includes('holes')) {
        chips = el('div', 'fc-chips', HOLES.map(([n]) => `<button class="fc-chip" type="button" data-h="${n}">Hole ${n}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-h]'); if (!b || frozen) return;
          const n = b.dataset.h;
          if (open.has(n)) { open.delete(n); said = `Hole ${n} is plugged again.`; }
          else {
            open.add(n);
            const dp = depthOf(n);
            said = dp > 0 ? `Water spurts from hole ${n}, ${dp} cm below the surface, and lands ${Math.round(landOf(n))} cm out.` : `Hole ${n} is above the water, so nothing comes out.`;
            if (dp > 0 && [...open].filter((h) => depthOf(h) > 0).length > 1) said += ' The deepest hole’s jet lands furthest.';
          }
          moved = true; paint(); ctx.changed();
        });
      }
      if (vary.includes('level')) {
        ls = stepper(w, { label: 'Depth of water in the tank', fmt: (v) => `${v} cm`, min: 0, max: TALL, step: 5, value: L, minus: 'Lower the water level', plus: 'Raise the water level',
          onChange: (v) => {
            const up = v > L; L = v;
            const jets = [...open].filter((h) => depthOf(h) > 0);
            said = `The water is ${L} cm deep now, so every hole is ${up ? 'deeper' : 'less deep'} below the surface${jets.length ? ` and its water spurts out ${up ? 'faster' : 'more slowly'}` : ''}.`;
            moved = true; paint(); ctx.changed();
          } });
      }
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function svg() {
      const ys = yOf(STAND + L), yTop = yOf(STAND + TALL);
      let s = `<rect class="pr-floor" x="0" y="${FLOOR}" width="${W}" height="${H - FLOOR}"/><line class="pr-fl" x1="0" y1="${FLOOR}" x2="${W}" y2="${FLOOR}"/>`;
      s += `<rect class="pr-leg" x="${X0 + 3}" y="${yBot}" width="5" height="${FLOOR - yBot}"/><rect class="pr-leg" x="${X1 - 8}" y="${yBot}" width="5" height="${FLOOR - yBot}"/><rect class="pr-leg" x="${X0 + 3}" y="${f((yBot + FLOOR) / 2)}" width="${X1 - X0 - 6}" height="4"/>`;
      if (L > 0) s += `<rect class="pr-water" x="${X0}" y="${f(ys)}" width="${X1 - X0}" height="${f(yBot - ys)}"/>`;
      s += `<path class="pr-pipe" d="M4 ${f(yTop - 12)}H${X0 + 14}V${f(yTop - 4)}"/>`;
      if (L > 0) s += `<line class="pr-drip" x1="${X0 + 14}" y1="${f(yTop - 2)}" x2="${X0 + 14}" y2="${f(ys)}"/>`;
      s += `<text x="${X1 + 12}" y="${f(yTop - 8)}">A tap keeps the water level steady.</text>`;
      HOLES.forEach(([n, hh]) => {
        const y = yOf(STAND + hh), dp = L - hh;
        if (open.has(n) && dp > 0) {
          const R = landing(dp, hh) * K; let d = `M${X1} ${f(y)}`;
          for (let i = 1; i <= 16; i++) { const t = i / 16; d += `L${f(X1 + R * t)} ${f(y + (FLOOR - y) * t * t)}`; }
          s += `<path class="pr-jet${motion ? ' run' : ''}" d="${d}"/>`;
        }
        if (!open.has(n)) s += `<rect class="pr-plug" x="${X1 - 1}" y="${f(y - 3)}" width="6" height="6" rx="1.5"/>`;
        s += `<text class="key" x="${X1 - 7}" y="${f(y + 4.5)}" text-anchor="end">${n}</text>`;
      });
      s += `<path class="pr-wall" d="M${X0} ${f(yTop)}V${f(yBot)}H${X1}V${f(yTop)}"/>`;
      for (let c = 0; c <= 140; c += 20) {
        const x = X1 + c * K;
        s += `<line class="pr-fl" x1="${f(x)}" y1="${FLOOR}" x2="${f(x)}" y2="${FLOOR + 5}"/><text class="num" x="${f(x)}" y="${FLOOR + 18}" text-anchor="middle">${c}</text>`;
      }
      s += `<text x="${f(X1 + 140 * K + 16)}" y="${FLOOR + 18}">cm</text>`;
      return s;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const jets = HOLES.filter(([n]) => open.has(n));
      stage.svg.setAttribute('aria-label', `A tank of water ${L} cm deep, on a stand. Holes A, B and C are 30, 45 and 60 cm below the top of the tank. ${jets.length ? `Open: ${jets.map(([n]) => `hole ${n}`).join(', ')}.` : 'All three holes are plugged.'}`);
      const r = jets.map(([n]) => { const dp = depthOf(n); return dp > 0 ? [`Hole ${n}, ${dp} cm deep`, `lands ${Math.round(landOf(n))} cm out`, true] : [`Hole ${n}`, 'above the water', true]; });
      if (!r.length) r.push(['Holes', 'all plugged', true]);
      read.innerHTML = rows(r.map(([a, b, c]) => [nb(a), nb(b), c]));
      if (chips) chips.querySelectorAll('[data-h]').forEach((b) => { b.setAttribute('aria-pressed', String(open.has(b.dataset.h))); b.disabled = frozen; });
      note.textContent = nb(said || (chips ? 'Unplug a hole to let the water out.' : 'The water level stays the same as it runs out.'));
    }
    paint();
    const target = goal && goal.reach;
    return {
      ready() { return !goal || moved; },
      check() {
        if (!target) return { ok: true };
        const n = target.hole;
        if (!open.has(n)) return { ok: false, msg: `Hole ${n} is still plugged.` };
        if (depthOf(n) <= 0) return { ok: false, msg: `Hole ${n} is above the water, so nothing comes out.` };
        const R = Math.round(landOf(n));
        if (R >= target.cm) return { ok: true };
        return { ok: false, msg: nb(`The jet from hole ${n} lands ${R} cm out. It must reach ${target.cm} cm.`) };
      },
      retry() { said = ''; paint(); },
      reveal() {
        if (target) {
          const n = target.hole; open.add(n);
          for (let v = 0; v <= TALL; v += 5) { L = v; if (depthOf(n) > 0 && Math.round(landOf(n)) >= target.cm) break; }
          if (ls) ls.set(L);
          said = nb(`With the water ${L} cm deep, hole ${n} is ${depthOf(n)} cm below the surface, and its jet lands ${Math.round(landOf(n))} cm out.`);
        }
        moved = true; paint();
      },
      lock(on) { frozen = on || fixed; if (ls) ls.lock(on); paint(); },
      destroy() {},
    };
  });
  S.TANK = { HOLES, STAND, TALL, landing };
  void cap; void uid;
})();
