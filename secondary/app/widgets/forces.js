/* =========================================================
   Secondary Studio: interactives for forces (Lower Sec)
   puck     a puck on ice, seen from above, pushed in four directions:
            a force starts, stops, speeds up, slows down or turns a
            motion; on a rough mat, friction slows it with no push
   nmeter   a newton meter (spring balance): hang an object, read the
            force in newtons; a zero screw for a zero error
   worlds   one bag on Earth, the Moon, Mars and Jupiter: a beam
            balance gives its mass, a newton meter its weight
   door     a door seen from above: where you push, and how hard,
            decide whether it turns about its hinge
   Each follows the contract in AUTHORING.md. Class prefix: fc-
   Numbers used: each kilogram weighs about 10 N on Earth (9.8 N,
   rounded as Lower Secondary books do), 1.6 N on the Moon, 3.7 N
   on Mars and 25 N at the top of Jupiter's clouds (24.8 N). The
   door opens when force × distance from the hinge reaches
   1400 N cm; that rule (the moment of a force) is Upper Secondary,
   and the door only lets him feel it.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f = (v) => Math.round(v * 10) / 10;
  const rows = (list) => list.map(([k, v, word]) => `<span>${k}</span><b${word ? ' class="w"' : ''}>${v}</b>`).join('');
  /** One decimal place only when needed: 3.2, 35, 0.8. */
  const n1 = (v) => String(+(+v).toFixed(1));
  const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());
  /** Keep a number with its unit on one line. */
  const nb = (t) => String(t).replace(/(\d) (N|kg|cm|g)\b/g, '$1\u00a0$2');
  function stageOf(w, W, H, aria) {
    const st = el('div', 'fc-stage', `<svg class="fc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}"></svg>`);
    w.appendChild(st);
    return { st, svg: st.querySelector('svg') };
  }
  /** A labelled stepper: − value +. */
  function stepper(w, o) { // { label, fmt, min, max, step, value, minus, plus, onChange }
    const box = el('div', 'fc-step', `<span class="l">${o.label}</span><span class="r"><button class="nw-step" type="button" data-d="-1" aria-label="${o.minus}">−</button><span class="v" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${o.plus}">+</button></span>`);
    w.appendChild(box);
    let v = o.value, off = false;
    const val = box.querySelector('.v');
    const paint = () => { val.textContent = o.fmt(v); box.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d; b.disabled = off || (d < 0 ? v <= o.min + 1e-9 : v >= o.max - 1e-9); }); };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const nv = clamp(+(v + +b.dataset.d * o.step).toFixed(6), o.min, o.max); if (nv === v) return; v = nv; paint(); o.onChange(v); });
    paint();
    return { get: () => v, set(nv) { v = nv; paint(); }, lock(on) { off = on; paint(); } };
  }
  /** An arrow from (x1, y1) with its tip at (x2, y2); classes cls (shaft) and cls + 'h' (head). */
  const arrow = (x1, y1, x2, y2, cls) => {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
    return `<line class="${cls}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}"/><path class="${cls}h" d="M${f(x2 + 2 * Math.cos(a))} ${f(y2 + 2 * Math.sin(a))}L${f(bx + 6 * Math.cos(a + 1.75))} ${f(by + 6 * Math.sin(a + 1.75))}L${f(bx + 6 * Math.cos(a - 1.75))} ${f(by + 6 * Math.sin(a - 1.75))}Z"/>`;
  };
  const ARROW = (deg) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="transform:rotate(${deg}deg)"><path d="M4 12H18M13 6l6 6l-6 6" style="fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/></svg>`;

  S.css('forces', `
.fc{width:100%;gap:10px}
.fc-stage{position:relative;width:100%;max-width:520px;line-height:0}
.fc-svg{width:100%;height:auto}
.fc-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.fc-svg text.key{font:600 13.5px var(--text);fill:var(--ink)}
.fc-svg text.num{font:500 12.5px var(--mono);fill:var(--ink)}
.fc-svg text.key,.fc-svg text.num,.fc-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.fc-svg .ice{fill:color-mix(in srgb,var(--physics) 7%,var(--paper))}
.fc-svg .mat{fill:color-mix(in srgb,var(--shu) 12%,color-mix(in srgb,var(--ink) 6%,var(--paper)))}
.fc-svg .grid{stroke:color-mix(in srgb,var(--physics) 22%,var(--paper));stroke-width:1}
.fc-svg .grain{stroke:color-mix(in srgb,var(--ink) 22%,var(--paper));stroke-width:1.2;stroke-linecap:round}
.fc-svg .frame{fill:none;stroke:var(--ink2);stroke-width:1.4}
.fc-svg .puck{fill:var(--ink);stroke:var(--ink);stroke-width:1}
.fc-svg .puck2{fill:none;stroke:color-mix(in srgb,var(--paper) 45%,var(--ink));stroke-width:1.4}
.fc-svg .trail{fill:none;stroke:color-mix(in srgb,var(--ink) 35%,var(--paper));stroke-width:2;stroke-dasharray:2 5;stroke-linecap:round}
.fc-svg .vel{stroke:var(--subj);stroke-width:3;stroke-linecap:round;fill:none}
.fc-svg .velh{fill:var(--subj)}
.fc-svg .push{stroke:var(--shu);stroke-width:4;stroke-linecap:round;fill:none}
.fc-svg .pushh{fill:var(--shu)}
.fc-svg .fric{stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;fill:none}
.fc-svg .frich{fill:var(--ink)}
.fc-svg .body{fill:color-mix(in srgb,var(--ink) 7%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.fc-svg .slot{fill:var(--paper);stroke:var(--ink3);stroke-width:1}
.fc-svg .tk{stroke:var(--ink);stroke-width:1}
.fc-svg .tk.big{stroke-width:1.6}
.fc-svg .spring{fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round}
.fc-svg .ptr{fill:var(--shu);stroke:var(--ink);stroke-width:.8}
.fc-svg .hook{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round}
.fc-svg .thing{fill:var(--subj);stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .thing2{fill:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.fc-svg .metal{fill:color-mix(in srgb,var(--ink) 45%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.fc-svg .screw{fill:var(--paper);stroke:var(--ink);stroke-width:1.2}
.fc-svg .beam{stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.fc-svg .post{fill:color-mix(in srgb,var(--ink) 15%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.fc-svg .pan{fill:none;stroke:var(--ink2);stroke-width:1.6}
.fc-svg .ground{stroke:none}
.fc-svg .wall{fill:color-mix(in srgb,var(--ink) 18%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.fc-svg .door{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--ink);stroke-width:1.4}
.fc-svg .hinge{fill:var(--ink)}
.fc-svg .swing{fill:none;stroke:var(--ink3);stroke-width:1.1;stroke-dasharray:3 4}
.fc-svg .ruler{stroke:var(--ink3);stroke-width:1}
.fc-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.fc-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.fc-read b.w{font:600 15px var(--text)}
.fc-pad{display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(2,48px);gap:6px;justify-content:center}
.fc-pad button{appearance:none;width:48px;height:48px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);color:var(--shu);cursor:pointer;display:grid;place-items:center}
.fc-pad button:disabled{opacity:.35;cursor:default}
.fc-pad [data-p=up]{grid-column:2;grid-row:1}
.fc-pad [data-p=left]{grid-column:1;grid-row:2}
.fc-pad [data-p=down]{grid-column:2;grid-row:2}
.fc-pad [data-p=right]{grid-column:3;grid-row:2}
.fc-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.fc-chip{appearance:none;font:600 14.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:10px;min-height:44px;padding:5px 12px;cursor:pointer;line-height:1.2}
.fc-chip small{display:block;font:500 12.5px var(--mono);color:var(--ink2)}
.fc-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.fc-chip:disabled{opacity:.4;cursor:default}
.fc-step{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;max-width:400px;border:1px solid var(--line);border-radius:12px;padding:4px 4px 4px 12px;background:var(--paper)}
.fc-step .l{font-size:14.5px;color:var(--ink2);line-height:1.25;min-width:0}
.fc-step .r{display:flex;align-items:center;gap:6px;flex:none}
.fc-step .nw-step{flex:none}
.fc-step .v{font:500 16px var(--mono);color:var(--ink);min-width:62px;text-align:center}
.fc-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.fc-btns .btn{min-height:44px}
`);

  /* ---------- puck: forces change motion ---------- */
  const DIRS = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
  const PX = 20; // one square of the grid, in viewBox units
  /** Words for a velocity (squares a second, y down the screen). */
  function motionWords(vx, vy) {
    const s = Math.hypot(vx, vy);
    if (s < 0.05) return { s: 0, dir: '', text: 'at rest' };
    const h = Math.abs(vx) < 0.05 ? '' : vx > 0 ? 'right' : 'left', v = Math.abs(vy) < 0.05 ? '' : vy < 0 ? 'up' : 'down';
    const dir = h && v ? `${v} and to the ${h}` : h ? `to the ${h}` : v;
    return { s, dir, text: `moving ${dir} at ${n1(s)} square${Math.abs(s - 1) < 0.05 ? '' : 's'} a second` };
  }
  S.widget('puck', (host, cfg, ctx) => {
    const W = 340, H = 190, CX = 170, CY = 95, R = 12;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const v0 = cfg.v || [0, 0];
    let vx = v0[0], vy = v0[1], wx = 0, wy = 0, surface = cfg.surface || 'ice', frozen = fixed, pushed = false, last = null, lastAt = -1, said = '';
    const trail = [];
    const motion = !S.reducedMotion();
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A puck seen from above');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let pad = null, chips = null, again = null;
    if (!fixed) {
      pad = el('div', 'fc-pad', Object.keys(DIRS).map((d) => `<button type="button" data-p="${d}" aria-label="Push ${d === 'up' || d === 'down' ? d : `to the ${d}`}">${ARROW({ right: 0, down: 90, left: 180, up: 270 }[d])}</button>`).join(''));
      w.appendChild(pad);
      pad.addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (!b || frozen) return; push(b.dataset.p); });
      if (cfg.surfaces || ctx.free) {
        chips = el('div', 'fc-chips', `<button class="fc-chip" type="button" data-s="ice">Smooth ice</button><button class="fc-chip" type="button" data-s="mat">Rough mat</button>`);
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen || b.dataset.s === surface) return; surface = b.dataset.s; said = 'surface'; if (!motion && surface === 'mat' && Math.hypot(vx, vy) > 0.05) settle(); paint(); ctx.changed(); });
      }
      const bt = el('div', 'fc-btns', '<button class="btn ghost" type="button">Start again</button>'); w.appendChild(bt);
      again = bt.querySelector('button');
      again.addEventListener('click', () => { if (frozen) return; vx = v0[0]; vy = v0[1]; wx = 0; wy = 0; trail.length = 0; last = null; said = 'reset'; paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function push(d) {
      const before = motionWords(vx, vy), bx = vx, by = vy;
      vx = clamp(Math.round(vx + DIRS[d][0]), -4, 4); vy = clamp(Math.round(vy + DIRS[d][1]), -4, 4);
      const after = motionWords(vx, vy);
      last = d; lastAt = performance.now(); pushed = true;
      if (!before.s) said = after.s ? 'It started moving.' : '';
      else if (!after.s) said = 'It stopped.';
      else if ((() => { const t = Math.abs(Math.atan2(vy, vx) - Math.atan2(by, bx)); return Math.min(t, 2 * Math.PI - t) < 0.01; })()) said = after.s > before.s ? 'It sped up.' : 'It slowed down.';
      else said = `It changed direction${after.s > before.s + 0.05 ? ' and sped up' : after.s < before.s - 0.05 ? ' and slowed down' : ''}.`;
      said += ' The push changed its motion.';
      if (!motion && surface === 'mat') settle();
      paint(); ctx.changed();
    }
    /** With reduced motion there is no time to watch, so on the mat show the end: the puck slides, then stops. */
    function settle() {
      const sp = Math.hypot(vx, vy); if (sp < 0.05) return;
      vx = 0; vy = 0; said = `It slid about ${n1((sp * sp) / (2 * 0.9))} squares, then friction from the mat stopped it, with no push from you.`;
    }
    let raf = 0, t0 = 0, lastPaint = 0;
    function tick(now) {
      if (!host.isConnected) { raf = 0; return; }
      const dt = Math.min(0.05, (now - (t0 || now)) / 1000); t0 = now;
      if (surface === 'mat') {
        const s = Math.hypot(vx, vy);
        if (s > 0) {
          const ns = Math.max(0, s - 0.9 * dt);
          if (ns < 0.02) { vx = 0; vy = 0; said = 'Friction from the mat stopped it, with no push from you.'; paint(); ctx.changed(); }
          else { vx *= ns / s; vy *= ns / s; if (now - lastPaint > 150) { lastPaint = now; said = 'Friction from the mat acts against the motion, so the puck slows down.'; paint(); } }
        }
      }
      wx += vx * PX * dt; wy += vy * PX * dt;
      if (vx || vy) { trail.push([wx, wy, now]); while (trail.length && now - trail[0][2] > 2600) trail.shift(); }
      draw(now);
      raf = requestAnimationFrame(tick);
    }
    function draw(now) {
      const ox = ((-wx % PX) + PX) % PX, oy = ((-wy % PX) + PX) % PX;
      let h = `<rect class="${surface === 'mat' ? 'mat' : 'ice'}" x="0" y="0" width="${W}" height="${H}"/>`;
      if (surface === 'mat') {
        const gx = ((-wx % 28) + 28) % 28, gy = ((-wy % 22) + 22) % 22;
        for (let y = gy - 22; y < H; y += 22) for (let x = gx - 28; x < W; x += 28) { const k = (Math.round((x - gx) / 28) + Math.round((y - gy) / 22)) % 2; h += `<line class="grain" x1="${f(x + 4 + k * 8)}" y1="${f(y + 6)}" x2="${f(x + 12 + k * 8)}" y2="${f(y + 10)}"/>`; }
      } else {
        for (let x = ox; x < W; x += PX) h += `<line class="grid" x1="${f(x)}" y1="0" x2="${f(x)}" y2="${H}"/>`;
        for (let y = oy; y < H; y += PX) h += `<line class="grid" x1="0" y1="${f(y)}" x2="${W}" y2="${f(y)}"/>`;
      }
      if (trail.length > 1) h += `<polyline class="trail" points="${trail.map(([x, y]) => `${f(CX + x - wx)},${f(CY + y - wy)}`).join(' ')}"/>`;
      const s = Math.hypot(vx, vy);
      if (surface === 'mat' && s > 0.05) { const ux = -vx / s, uy = -vy / s; h += arrow(CX + ux * (R + 2), CY + uy * (R + 2), CX + ux * (R + 26), CY + uy * (R + 26), 'fric'); h += `<text class="halo" x="${f(CX + ux * (R + 44))}" y="${f(CY + uy * (R + 44) + 4)}" text-anchor="middle">friction</text>`; }
      h += `<circle class="puck" cx="${CX}" cy="${CY}" r="${R}"/><circle class="puck2" cx="${CX}" cy="${CY}" r="${R - 4}"/>`;
      if (s > 0.05) h += arrow(CX + (vx / s) * (R + 2), CY + (vy / s) * (R + 2), CX + (vx / s) * (R + 6 + s * 14), CY + (vy / s) * (R + 6 + s * 14), 'vel');
      const fresh = last && (!motion || (now || performance.now()) - lastAt < 700);
      if (fresh) { const [dx, dy] = DIRS[last]; h += arrow(CX - dx * (R + 34), CY - dy * (R + 34), CX - dx * (R + 10), CY - dy * (R + 10), 'push'); }
      h += `<rect class="frame" x="0.7" y="0.7" width="${W - 1.4}" height="${H - 1.4}" rx="6"/>`;
      h += `<text class="halo" x="10" y="${H - 10}">${surface === 'mat' ? 'rough mat' : 'smooth ice'}</text><text class="halo" x="${W - 10}" y="${H - 10}" text-anchor="end">grid: 1 square</text>`;
      stage.svg.innerHTML = h;
    }
    function paint() {
      const m = motionWords(vx, vy);
      stage.svg.setAttribute('aria-label', `A puck on ${surface === 'mat' ? 'a rough mat' : 'smooth ice'}, seen from above, ${m.text}.`);
      read.innerHTML = rows([['The puck is', m.s ? `moving ${m.dir}` : 'at rest', true], ['Speed', `${n1(m.s)} square${Math.abs(m.s - 1) < 0.05 ? '' : 's'} a second`]]);
      if (pad) pad.querySelectorAll('button').forEach((b) => { b.disabled = frozen; });
      if (chips) chips.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === surface)); b.disabled = frozen; });
      if (again) again.disabled = frozen;
      note.classList.remove('bad');
      if (said === 'surface') note.textContent = nb(surface === 'mat' ? 'A rough mat: friction acts against the motion.' : 'Smooth ice: so little friction that the puck keeps going.');
      else if (said === 'reset' || !said) note.textContent = nb(fixed ? `The puck is ${m.text}.` : `The puck is ${m.text}. Each arrow gives it one short push.`);
      else note.textContent = nb(said);
      if (!motion) draw();
    }
    paint(); draw();
    if (motion) raf = requestAnimationFrame(tick);
    const ok = () => {
      if (!goal) return true;
      if (goal.stop) return Math.hypot(vx, vy) < 0.05;
      if (goal.dir) { const [dx, dy] = DIRS[goal.dir]; return Math.abs(vx * dy) < 0.05 && Math.abs(vy * dx) < 0.05 && vx * dx + vy * dy > 0.05; }
      return true;
    };
    return {
      ready: () => !goal || pushed,
      check() {
        if (ok()) return { ok: true };
        const m = motionWords(vx, vy);
        if (goal.stop) return { ok: false, msg: `It is still ${m.text}. Push against its motion.` };
        if (!m.s) return { ok: false, msg: `It is at rest. A push ${goal.dir === 'up' || goal.dir === 'down' ? goal.dir : `to the ${goal.dir}`} would start it.` };
        return { ok: false, msg: `It is ${m.text}. Which part of that motion is not ${goal.dir === 'up' || goal.dir === 'down' ? goal.dir : `to the ${goal.dir}`}? Push against that part.` };
      },
      retry() {},
      reveal() { if (goal && goal.stop) { vx = 0; vy = 0; } else if (goal && goal.dir) { vx = 2 * DIRS[goal.dir][0]; vy = 2 * DIRS[goal.dir][1]; } pushed = true; said = ''; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });

  /* ---------- the newton meter drawing, shared by nmeter and worlds ---------- */
  const THINGS = {
    apple: { name: 'an apple', short: 'Apple', N: 1.2 },
    ball: { name: 'a football', short: 'Football', N: 4.3 },
    shoe: { name: 'a shoe', short: 'Shoe', N: 3.4 },
    book: { name: 'a book', short: 'Book', N: 6.8 },
    m100: { name: 'a 100 g mass', short: '100 g', N: 1 },
    m200: { name: 'a 200 g mass', short: '200 g', N: 2 },
    m500: { name: 'a 500 g mass', short: '500 g', N: 5 },
  };
  function thingSVG(id, x, y) { // hangs from (x, y)
    const L = `<line class="hook" x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}"/>`;
    if (id === 'apple') return L + `<path class="thing" d="M${x} ${y + 12}C${x - 6} ${y + 6} ${x - 18} ${y + 10} ${x - 16} ${y + 24}C${x - 14} ${y + 36} ${x - 4} ${y + 38} ${x} ${y + 35}C${x + 4} ${y + 38} ${x + 14} ${y + 36} ${x + 16} ${y + 24}C${x + 18} ${y + 10} ${x + 6} ${y + 6} ${x} ${y + 12}Z"/><path class="hook" d="M${x} ${y + 8}V${y + 13}"/>`;
    if (id === 'ball') return L + `<circle class="thing2" cx="${x}" cy="${y + 26}" r="18"/><path class="thing" d="M${x} ${y + 19}l6 4.5l-2.3 7h-7.4l-2.3 -7Z"/>`;
    if (id === 'shoe') return L + `<path class="thing" d="M${x - 8} ${y + 8}H${x + 4}L${x + 6} ${y + 22}C${x + 14} ${y + 24} ${x + 22} ${y + 26} ${x + 24} ${y + 34}H${x - 12}L${x - 10} ${y + 16}Z"/>`;
    if (id === 'book') return L + `<rect class="thing" x="${x - 18}" y="${y + 8}" width="36" height="28" rx="2"/><line class="hook" x1="${x - 12}" y1="${y + 14}" x2="${x + 12}" y2="${y + 14}" style="stroke:var(--on)"/>`;
    const big = id === 'm500' ? 1.3 : id === 'm200' ? 1.1 : 1; // slotted masses
    return L + `<rect class="metal" x="${f(x - 11 * big)}" y="${y + 8}" width="${f(22 * big)}" height="${f(20 * big)}" rx="3"/><text class="num" x="${x}" y="${f(y + 22 + 4 * big)}" text-anchor="middle" style="font-size:11px">${THINGS[id].short}</text>`;
  }
  /** A newton meter hanging at (x, top): length L for `max` newtons, pointer at `val`. */
  function meterSVG(x, top, L, max, val, o = {}) {
    const bw = 34, y0 = top + 16, yv = y0 + (clamp(val, 0, max) / max) * L, tick = o.tick || (max <= 10 ? 0.5 : max / 16), big = o.big || (max <= 10 ? 1 : max / 4);
    let h = `<line class="hook" x1="${x}" y1="${top - 14}" x2="${x}" y2="${top}"/><rect class="body" x="${x - bw / 2}" y="${top}" width="${bw}" height="${L + 34}" rx="5"/><rect class="slot" x="${x - 4}" y="${y0 - 4}" width="8" height="${L + 8}" rx="3"/>`;
    for (let v = 0; v <= max + 1e-9; v += tick) {
      const y = y0 + (v / max) * L, isBig = Math.abs(v / big - Math.round(v / big)) < 1e-6;
      h += `<line class="tk${isBig ? ' big' : ''}" x1="${x - bw / 2 + 2}" y1="${f(y)}" x2="${x - bw / 2 + (isBig ? 11 : 7)}" y2="${f(y)}"/>`;
      const every = o.every || big;
      if (isBig && o.labels !== false && Math.abs(v / every - Math.round(v / every)) < 1e-6) h += `<text class="num" x="${x - bw / 2 - 4}" y="${f(y + 4)}" text-anchor="end" style="font-size:11.5px">${n1(v)}</text>`;
    }
    // the spring, from the top of the slot down to the pointer
    const turns = 9, sy = y0 - 2, ey = yv - 3; let p = `M${x} ${sy}`;
    for (let i = 1; i <= turns * 2; i++) p += `L${x + (i % 2 ? 3.5 : -3.5)} ${f(sy + ((ey - sy) * i) / (turns * 2))}`;
    h += `<path class="spring" d="${p}L${x} ${f(ey)}"/><path class="ptr" d="M${x - 7} ${f(yv)}L${x + 5} ${f(yv - 4)}V${f(yv + 4)}Z"/>`;
    h += `<text x="${x + bw / 2 + 4}" y="${top + 12}" style="font-size:11.5px">N</text>`;
    if (o.screw) h += `<circle class="screw" cx="${x}" cy="${top + 7}" r="4.5"/><line class="tk" x1="${x - 3}" y1="${top + 7}" x2="${x + 3}" y2="${top + 7}"/>`;
    const hy = top + L + 34;
    h += `<line class="hook" x1="${x}" y1="${hy}" x2="${x}" y2="${hy + 10}"/><path class="hook" d="M${x} ${hy + 10}c0 6 6 6 6 1"/>`;
    return { svg: h, hookY: hy + 14, pointerY: yv };
  }

  /* ---------- nmeter: read a force in newtons ---------- */
  S.widget('nmeter', (host, cfg, ctx) => {
    const W = 340, H = 248, max = cfg.max || 10, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const list = cfg.items || ['apple', 'ball', 'shoe', 'm500'];
    let item = cfg.item === undefined ? list[0] : cfg.item, zero = cfg.zero || 0, frozen = fixed, moved = false, said = '';
    const showRead = cfg.read !== false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A newton meter');
    const read = el('div', 'fc-read'); if (showRead) w.appendChild(read);
    let chips = null, screw = null;
    if (!fixed && cfg.pick !== false) {
      chips = el('div', 'fc-chips', [...list.map((id) => `<button class="fc-chip" type="button" data-i="${id}">${THINGS[id].short}</button>`), '<button class="fc-chip" type="button" data-i="">Nothing</button>'].join(''));
      w.appendChild(chips);
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-i]'); if (!b || frozen) return; item = b.dataset.i || null; said = 'item'; moved = true; paint(); ctx.changed(); });
    }
    if (!fixed && cfg.adjust) {
      screw = stepper(w, { label: 'Zero screw', fmt: (v) => { const z = +((cfg.zero || 0) + v).toFixed(2); return `${z < 0 ? '−' : ''}${n1(Math.abs(z))} N`; }, min: -2, max: 2, step: 0.1, value: 0, minus: 'Turn the zero screw to raise the pointer', plus: 'Turn the zero screw to lower the pointer', onChange: (v) => { zero = +((cfg.zero || 0) + v).toFixed(2); said = 'zero'; moved = true; paint(); ctx.changed(); } });
      screw.set(0);
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const reading = () => +((item ? THINGS[item].N : 0) + zero).toFixed(2);
    function paint() {
      const r = reading(), L = 122, x = 190;
      const m = meterSVG(x, 30, L, max, r, { screw: !!cfg.adjust, every: max <= 10 ? 2 : undefined });
      let h = m.svg + (item ? thingSVG(item, x, m.hookY) : '');
      if (cfg.zoom !== false) { // a close up of the scale beside the pointer
        const zx = 64, zy = 96, span = 1, lo = r - span / 2;
        h += `<rect class="body" x="${zx - 44}" y="${zy - 56}" width="88" height="112" rx="8"/>`;
        for (let k = Math.ceil(lo * 10 - 1e-9); k <= Math.floor((lo + span) * 10 + 1e-9); k++) {
          if (k < 0 || k > max * 10) continue; // the scale runs from 0 to its maximum only
          const v = k / 10, y = zy - 50 + ((v - lo) / span) * 100, isBig = k % 5 === 0;
          if (Math.abs(y - zy) > 46) continue; // keep the marks inside the close up
          h += `<line class="tk${isBig ? ' big' : ''}" x1="${zx - 40}" y1="${f(y)}" x2="${zx - 40 + (isBig ? 22 : 13)}" y2="${f(y)}"/>`;
          if (isBig) h += `<text class="num" x="${zx - 12}" y="${f(y + 4)}">${n1(v)}</text>`;
        }
        h += `<path class="ptr" d="M${zx + 40} ${zy}L${zx + 14} ${zy - 7}V${zy + 7}Z"/><text x="${zx}" y="${zy + 72}" text-anchor="middle">close up</text><line class="swing" x1="${zx + 44}" y1="${zy}" x2="${x - 18}" y2="${f(m.pointerY)}"/>`;
      }
      stage.svg.innerHTML = h;
      const what = item ? THINGS[item].name : 'nothing';
      stage.svg.setAttribute('aria-label', `A newton meter${item ? ` with ${what} hanging from its hook` : ' with nothing on its hook'}${showRead ? `, reading ${n1(r)} N` : ''}.`);
      if (showRead) read.innerHTML = rows([['Hanging', item ? cap(what.replace(/^an? /, '')) : 'Nothing', true], ['Reading', `${n1(r)} N`]]);
      if (chips) chips.querySelectorAll('[data-i]').forEach((b) => { b.setAttribute('aria-pressed', String((b.dataset.i || null) === item)); b.disabled = frozen; });
      if (screw) screw.lock(frozen);
      note.classList.remove('bad');
      if (!showRead) note.textContent = '';
      else if (said === 'zero') note.textContent = nb(Math.abs(zero) < 1e-9 ? (item ? 'The pointer now starts at zero.' : 'Nothing on the hook, and the pointer is at zero: no zero error.') : `With nothing on the hook it would read ${n1(zero)} N: a zero error.`);
      else if (item) note.textContent = nb(`${cap(what)} pulls the spring down with a force of ${n1(r)} N.${zero ? ' But check the zero first.' : ''}`);
      else note.textContent = nb(zero ? `Nothing hangs from it, yet it reads ${n1(zero)} N: a zero error.` : 'Nothing hangs from it, and it reads 0 N.');
    }
    paint();
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal) return { ok: true };
        if (goal.zero && Math.abs(zero) > 1e-9) return { ok: false, msg: `With nothing on the hook it would still read ${n1(zero)} N. Keep turning the screw.` };
        return { ok: true };
      },
      retry() {},
      reveal() { if (goal && goal.zero) { zero = 0; if (screw) screw.set(-(cfg.zero || 0)); } moved = true; said = 'zero'; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
    };
  });

  /* ---------- worlds: mass and weight on four worlds ---------- */
  const WORLDS = {
    earth: { name: 'Earth', the: 'Earth', g: 10, sky: 'var(--physics)', ground: 'var(--biology)' },
    moon: { name: 'the Moon', the: 'The Moon', g: 1.6, sky: 'var(--ink)', ground: 'color-mix(in srgb,var(--ink) 25%,var(--paper))' },
    mars: { name: 'Mars', the: 'Mars', g: 3.7, sky: 'var(--chemistry)', ground: 'var(--shu)' },
    jupiter: { name: 'Jupiter', the: 'Jupiter', g: 25, sky: 'var(--chemistry)', ground: 'color-mix(in srgb,var(--chemistry) 45%,var(--paper))', note: 'Jupiter has no solid ground: this is at the top of its clouds.' },
  };
  S.widget('worlds', (host, cfg, ctx) => {
    const W = 340, H = 250, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const list = cfg.worlds || ['earth', 'moon', 'mars', 'jupiter'];
    let world = cfg.world || list[0], mass = cfg.mass || 1, frozen = fixed, moved = false, said = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A bag weighed on another world');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, ms = null;
    if (!fixed) {
      if (list.length > 1) {
        chips = el('div', 'fc-chips', list.map((id) => `<button class="fc-chip" type="button" data-w="${id}">${cap(WORLDS[id].name)}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-w]'); if (!b || frozen || b.dataset.w === world) return; world = b.dataset.w; said = 'world'; moved = true; paint(); ctx.changed(); });
      }
      if (cfg.fixMass !== true) ms = stepper(w, { label: 'Mass of the bag', fmt: (v) => `${n1(v)} kg`, min: 0.5, max: cfg.maxMass || 6, step: 0.5, value: mass, minus: 'Less in the bag', plus: 'More in the bag', onChange: (v) => { mass = v; said = 'mass'; moved = true; paint(); ctx.changed(); } });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const weight = () => +(mass * WORLDS[world].g).toFixed(2);
    function paint() {
      const Wd = WORLDS[world], N = weight(), gy = 214;
      let h = `<rect x="0" y="0" width="${W}" height="${gy}" style="fill:color-mix(in srgb,${Wd.sky} 10%,var(--paper))"/><rect class="ground" x="0" y="${gy}" width="${W}" height="${H - gy}" style="fill:color-mix(in srgb,${Wd.ground} 35%,var(--paper))"/><line x1="0" y1="${gy}" x2="${W}" y2="${gy}" style="stroke:var(--ink2);stroke-width:1.4"/>`;
      h += `<text class="key" x="${W - 12}" y="24" text-anchor="end">${cap(Wd.name)}</text>`;
      // the newton meter on a stand
      const mx = 92, top = 44, L = 104, max = 160;
      h += `<rect class="post" x="20" y="${top - 26}" width="6" height="${gy - top + 26}"/><rect class="post" x="20" y="${top - 26}" width="${mx - 18}" height="6"/>`;
      const m = meterSVG(mx, top, L, max, N, { tick: 10, big: 40 });
      h += m.svg;
      const bag = (x, y, s) => `<path class="thing" d="M${f(x - 13 * s)} ${f(y + 6)}Q${x} ${f(y - 4)} ${f(x + 13 * s)} ${f(y + 6)}L${f(x + 17 * s)} ${f(y + 30 * s)}Q${x} ${f(y + 36 * s)} ${f(x - 17 * s)} ${f(y + 30 * s)}Z"/><text x="${x}" y="${f(y + 22 * s)}" text-anchor="middle" style="fill:var(--on);font:600 11px var(--mono)">${n1(mass)} kg</text>`;
      h += `<line class="hook" x1="${mx}" y1="${m.hookY - 4}" x2="${mx}" y2="${m.hookY + 4}"/>` + bag(mx, m.hookY + 4, 1.05);
      // the beam balance: the bag against standard masses; it balances on every world
      const bx = 252, by = 120, arm = 58;
      h += `<path class="post" d="M${bx - 22} ${gy}L${bx - 6} ${by + 4}H${bx + 6}L${bx + 22} ${gy}Z"/><line class="beam" x1="${bx - arm}" y1="${by}" x2="${bx + arm}" y2="${by}"/><circle class="hinge" cx="${bx}" cy="${by}" r="3.6"/>`;
      const pan = (x) => `<line class="hook" x1="${x}" y1="${by}" x2="${x - 18}" y2="${by + 38}"/><line class="hook" x1="${x}" y1="${by}" x2="${x + 18}" y2="${by + 38}"/><path class="pan" d="M${x - 24} ${by + 38}Q${x} ${by + 50} ${x + 24} ${by + 38}Z"/>`;
      h += pan(bx - arm) + pan(bx + arm);
      h += bag(bx - arm, by + 6, 0.92);
      const kgs = Math.floor(mass), half = mass - kgs > 0.01;
      const blocks = [...Array(Math.min(kgs, 6)).fill('1 kg'), ...(half ? ['0.5'] : [])];
      blocks.forEach((t, i) => { const col = i % 3, row = Math.floor(i / 3), wdt = t === '0.5' ? 13 : 15, x = bx + arm - 22 + col * 15, y = by + 33 - row * 13 - (t === '0.5' ? 8 : 11); h += `<rect class="metal" x="${f(x)}" y="${f(y)}" width="${wdt - 1}" height="${t === '0.5' ? 8 : 11}" rx="1.5"/>`; });
      h += `<text x="${bx}" y="${by - 12}" text-anchor="middle">beam balance</text><text x="${mx + 22}" y="${top + 34}">newton</text><text x="${mx + 22}" y="${top + 49}">meter</text>`;
      if (Wd.note) h += `<text class="halo" x="${W - 8}" y="${H - 12}" text-anchor="end" style="font-size:11.5px">no solid ground: cloud tops</text>`;
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', `On ${Wd.name}, a bag balances ${n1(mass)} kg of standard masses on a beam balance, and pulls a newton meter down to ${n1(N)} N.`);
      read.innerHTML = rows([['World', cap(Wd.name), true], ['Mass, from the beam balance', `${n1(mass)} kg`], ['Weight, from the newton meter', `${n1(N)} N`]]);
      if (chips) chips.querySelectorAll('[data-w]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.w === world)); b.disabled = frozen; });
      if (ms) ms.lock(frozen);
      note.classList.remove('bad');
      if (said === 'world') note.textContent = nb(`On ${Wd.name}, ${n1(mass)} kg weighs ${n1(N)} N. The beam balance still balances ${n1(mass)} kg.${Wd.note ? ` ${Wd.note}` : ''}`);
      else if (said === 'mass') note.textContent = nb(`${n1(mass)} kg weighs ${n1(N)} N on ${Wd.name}: each kilogram is pulled with about ${n1(Wd.g)} N.`);
      else note.textContent = nb(fixed ? `On ${Wd.name}: a mass of ${n1(mass)} kg and a weight of ${n1(N)} N.` : `On ${Wd.name}: a mass of ${n1(mass)} kg and a weight of ${n1(N)} N. Change the world, or the mass.`);
    }
    paint();
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal) return { ok: true };
        if (goal.world && world !== goal.world) return { ok: false, msg: `You are on ${WORLDS[world].name}. The task is on ${WORLDS[goal.world].name}.` };
        if (goal.weight != null && Math.abs(weight() - goal.weight) > 0.01) return { ok: false, msg: `On ${WORLDS[world].name}, ${n1(mass)} kg weighs ${n1(weight())} N. You need ${n1(goal.weight)} N: ${weight() < goal.weight ? 'more' : 'less'} mass.` };
        if (goal.mass != null && Math.abs(mass - goal.mass) > 0.01) return { ok: false, msg: `The bag holds ${n1(mass)} kg. It needs ${n1(goal.mass)} kg.` };
        return { ok: true };
      },
      retry() {},
      reveal() { if (goal) { if (goal.world) world = goal.world; if (goal.weight != null) mass = +(goal.weight / WORLDS[world].g).toFixed(2); if (goal.mass != null) mass = goal.mass; if (ms) ms.set(mass); } moved = true; said = ''; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
    };
  });
  S.WORLDS = WORLDS;
  /** Shared with pressure.js and later forces files. */
  S.fc = { f, rows, n1, nb, cap, stageOf, stepper, arrow };

  /* ---------- door: the turning effect of a force ---------- */
  const NEED = 1400; // N cm: the door opens when force × distance from the hinge reaches this
  S.widget('door', (host, cfg, ctx) => {
    const W = 340, H = 252, HX = 42, HY = 176, SC = 3.2, OPEN = 40; // 3.2 units to 1 cm; the door is 80 cm wide
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const vary = cfg.vary || ['at', 'F'];
    let at = cfg.at || 40, F = cfg.F || 20, frozen = fixed, state = cfg.open ? 'open' : 'shut', tried = false, lastOk = false, ang = cfg.open ? OPEN : 0, raf = 0, said = '';
    const motion = !S.reducedMotion();
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A door seen from above');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let sa = null, sf = null, btn = null;
    if (!fixed) {
      if (vary.includes('at')) sa = stepper(w, { label: 'Where you push, from the hinge', fmt: (v) => `${v} cm`, min: 10, max: 80, step: 10, value: at, minus: 'Push nearer the hinge', plus: 'Push further from the hinge', onChange: (v) => { at = v; reset(); } });
      if (vary.includes('F')) sf = stepper(w, { label: 'How hard you push', fmt: (v) => `${v} N`, min: 10, max: 150, step: 10, value: F, minus: 'Push less hard', plus: 'Push harder', onChange: (v) => { F = v; reset(); } });
      const bt = el('div', 'fc-btns', '<button class="btn" type="button">Push</button>'); w.appendChild(bt);
      btn = bt.querySelector('button');
      btn.addEventListener('click', () => { if (frozen) return; if (state === 'open') { reset(); return; } go(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'shut'; ang = 0; said = ''; paint(); ctx.changed(); }
    function go() {
      tried = true; lastOk = F * at >= NEED - 1e-9;
      said = lastOk ? `${F} N at ${at} cm from the hinge: the door turns about its hinge and swings open.` : `${F} N at ${at} cm from the hinge: the door does not move.${goal ? '' : ' Push harder, or further from the hinge.'}`;
      if (!lastOk) { state = 'stuck'; wobble(); ctx.changed(); return; }
      state = 'opening'; ctx.changed();
      if (!motion) { ang = OPEN; state = 'open'; paint(); ctx.changed(); return; }
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) { raf = 0; return; } const p = clamp((now - t0) / 900, 0, 1); ang = OPEN * (1 - Math.pow(1 - p, 3)); paint(); if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; state = 'open'; paint(); ctx.changed(); } };
      raf = requestAnimationFrame(step);
    }
    function wobble() {
      paint();
      if (!motion) return;
      const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) { raf = 0; return; } const p = (now - t0) / 450; ang = p < 1 ? 1.4 * Math.sin(p * Math.PI * 3) * (1 - p) : 0; paint(); if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; ang = 0; paint(); } };
      raf = requestAnimationFrame(step);
    }
    function paint() {
      const a = (-ang * Math.PI) / 180, len = 80 * SC, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
      const px = HX + at * SC * dx, py = HY + at * SC * dy;
      let h = `<rect class="wall" x="0" y="${HY - 7}" width="${HX - 7}" height="14"/><rect class="wall" x="${HX + len + 7}" y="${HY - 7}" width="${W - HX - len - 7}" height="14"/>`;
      const oa = (-OPEN * Math.PI) / 180;
      h += `<path class="swing" d="M${HX + len} ${HY}A${len} ${len} 0 0 0 ${f(HX + len * Math.cos(oa))} ${f(HY + len * Math.sin(oa))}"/>`;
      // floor marks along the closed door, every 10 cm from the hinge
      for (let c = 10; c <= 80; c += 10) h += `<line class="ruler" x1="${HX + c * SC}" y1="${HY - 9}" x2="${HX + c * SC}" y2="${HY - (c % 20 === 0 ? 16 : 13)}"/>` + (c % 20 === 0 ? `<text class="num" x="${HX + c * SC}" y="${HY - 21}" text-anchor="middle" style="font-size:11px">${c} cm</text>` : '');
      // the door, a thick bar turning about the hinge
      h += `<path class="door" d="M${f(HX + nx * 4)} ${f(HY + ny * 4)}L${f(HX + len * dx + nx * 4)} ${f(HY + len * dy + ny * 4)}L${f(HX + len * dx - nx * 4)} ${f(HY + len * dy - ny * 4)}L${f(HX - nx * 4)} ${f(HY - ny * 4)}Z"/><circle class="hinge" cx="${HX}" cy="${HY}" r="5"/>`;
      h += `<text class="halo" x="${HX - 4}" y="${HY + 26}" text-anchor="middle">hinge</text>`;
      // the push: at right angles to the door, from outside the room; its length shows how hard
      const al = 12 + F * 0.32, tx = px + nx * (al + 10), ty = py + ny * (al + 10);
      h += arrow(tx, ty, px + nx * 5, py + ny * 5, 'push');
      h += `<text class="key" x="${f(tx + (tx > W - 60 ? -8 : 8))}" y="${f(ty + 4)}" text-anchor="${tx > W - 60 ? 'end' : 'start'}">${F} N</text>`;
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', `A door 80 cm wide, hinged at one end, seen from above. A push of ${F} N at ${at} cm from the hinge.${state === 'open' ? ' The door has swung open.' : state === 'stuck' ? ' The door has not moved.' : ''}`);
      read.innerHTML = rows([['Push', `${F} N`], ['Distance from the hinge', `${at} cm`], ['The door', state === 'open' || state === 'opening' ? 'swings open' : state === 'stuck' ? 'does not move' : 'shut, not yet pushed', true]]);
      if (sa) sa.lock(frozen || state === 'opening');
      if (sf) sf.lock(frozen || state === 'opening');
      if (btn) { btn.textContent = state === 'open' ? 'Close it' : 'Push'; btn.disabled = frozen || state === 'opening'; }
      note.classList.remove('bad');
      note.textContent = nb(said || (fixed ? `A push of ${F} N, ${at} cm from the hinge.` : 'Choose where to push and how hard, then press Push.'));
    }
    paint();
    const meets = () => {
      if (!goal) return true;
      if (!lastOk || state === 'shut') return false;
      if (goal.maxF != null && F > goal.maxF) return false;
      if (goal.at != null && at !== goal.at) return false;
      return true;
    };
    return {
      ready: () => !goal || (tried && state !== 'opening'),
      check() {
        if (meets()) return { ok: true };
        if (!lastOk || state === 'shut') return { ok: false, msg: `${F} N at ${at} cm does not open the door. Push harder, or further from the hinge${goal.at != null ? ' (here, only harder)' : ''}.` };
        if (goal.maxF != null && F > goal.maxF) return { ok: false, msg: `It opened, but with ${F} N. Open it with ${goal.maxF} N or less: where could you push instead?` };
        return { ok: true };
      },
      retry() {},
      reveal() { if (goal) { if (goal.at != null) at = goal.at; if (goal.maxF != null) { F = goal.maxF; at = Math.max(at, Math.ceil(NEED / F / 10) * 10); } F = Math.max(F, Math.ceil(NEED / at / 10) * 10); if (sa) sa.set(at); if (sf) sf.set(F); } tried = true; lastOk = true; state = 'open'; ang = OPEN; said = `${F} N at ${at} cm from the hinge: the door turns about its hinge and swings open.`; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.DOOR_NEED = NEED;
})();
