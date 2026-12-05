/* =========================================================
   Secondary Studio: keeping heat in or out (physics: heat transfer)
   flask   a vacuum flask drawn in section: take away the stopper,
           let air into the gap between the walls, or use plain
           glass instead of silvered walls, then fill it and wait
           six hours. Arrows show where the heat escapes.
   solar   a solar water heater on a roof: choose the colour of the
           pipes, a glass cover and an insulated tank, then leave
           it in the sun from 10 am to 4 pm.

   Models (illustrative, chosen to give believable numbers):
   flask: the drink follows T = Tair + (T0 − Tair)e^(−kt), with the
   air at 30 °C and k per hour the sum of four ways out: through
   the stopper 0.012 (0.35 with no stopper: convection and
   evaporation from the open top), across the gap 0 with a vacuum
   (0.15 with air: conduction and convection), across the gap by
   radiation 0.010 with silvered walls (0.07 with plain glass), and
   up the glass neck 0.008. From 90 °C, six hours leaves 80 °C with
   every part, 37 °C with no stopper, 50 °C with air in the gap and
   65 °C with plain glass.
   solar: dT/dt = 10a − U(T − 30) in °C per hour, where a is the
   fraction of sunlight the pipes absorb (black 0.95, shiny silver
   0.1) and U = 0.1 with a glass cover (0.3 without) plus 0.17 for a
   bare tank. From 30 °C at 10 am, only black pipes, a cover and an
   insulated tank pass 60 °C by 4 pm (73 °C).
   Uses the helpers forces.js shares as Studio.fc.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const { f, rows, stageOf, arrow } = S.fc;
  /** Keep a number with its unit on one line. */
  const nb = (t) => String(t).replace(/(\d) (°C|K|cm|s|min|h|W)(?![a-z])/g, '$1 $2');
  const btnRow = (w, html) => { const b = el('div', 'fc-btns', html); w.appendChild(b); return b; };
  const warm = (u, base) => `color-mix(in srgb,var(--shu) ${Math.round(clamp(u, 0, 1) * 72)}%,${base})`;
  const R = Math.round;

  S.css('insulate', `
.fc-svg .in-case{fill:color-mix(in srgb,var(--physics) 14%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.fc-svg .in-wall{fill:none;stroke:var(--ink3);stroke-width:1.6}
.fc-svg .in-wall.silver{stroke:light-dark(color-mix(in srgb,var(--ink) 40%,var(--paper)),color-mix(in srgb,var(--ink) 75%,var(--paper)));stroke-width:3.4}
.fc-svg .in-gap{fill:var(--paper)}
.fc-svg .in-air{fill:color-mix(in srgb,var(--ink) 35%,var(--paper))}
.fc-svg .in-cork{fill:color-mix(in srgb,var(--chemistry) 40%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.fc-svg .in-lead{stroke:var(--ink3);stroke-width:.9}
.fc-svg .in-heat{stroke:var(--shu);stroke-width:2.4;stroke-linecap:round;fill:none}
.fc-svg .in-heath{fill:var(--shu)}
.fc-svg .in-ray{fill:none;stroke:var(--shu);stroke-width:1.6;stroke-linecap:round}
.fc-svg .in-roof{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.fc-svg .in-panel{fill:var(--bg2);stroke:var(--ink2);stroke-width:1.2}
.fc-svg .in-pipe{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .in-pipe.black{stroke:light-dark(color-mix(in srgb,var(--ink) 88%,var(--paper)),var(--on))}
.fc-svg .in-pipe.silver{stroke:light-dark(color-mix(in srgb,var(--ink) 22%,var(--paper)),color-mix(in srgb,var(--ink) 80%,var(--paper)))}
.fc-svg .in-pipe2{fill:none;stroke:var(--ink2);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .in-glass{fill:color-mix(in srgb,var(--physics) 14%,transparent);stroke:var(--physics);stroke-width:1.6}
.fc-svg .in-tank{stroke:var(--ink2);stroke-width:1.4}
.fc-svg .in-lag{fill:none;stroke:color-mix(in srgb,var(--biology) 55%,var(--paper));stroke-width:7}
.in-opts{display:flex;flex-direction:column;gap:8px;align-items:center;width:100%}
.fc-svg .in-sun{fill:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke:var(--shu);stroke-width:1}
`);

  /** A wavy ray from (x1, y1) to (x2, y2), with an arrowhead. */
  function wave(x1, y1, x2, y2, op) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, n = Math.max(2, Math.round((L - 6) / 6));
    let d = `M${f(x1)} ${f(y1)}`;
    for (let i = 1; i <= n; i++) { const s = ((L - 6) * i) / n, sm = ((L - 6) * (i - 0.5)) / n, k = i % 2 ? 2.6 : -2.6; d += `Q${f(x1 + ux * sm + px * k)} ${f(y1 + uy * sm + py * k)} ${f(x1 + ux * s)} ${f(y1 + uy * s)}`; }
    const bx = x2 - ux * 6, by = y2 - uy * 6;
    return `<g style="opacity:${f(op)}"><path class="in-ray" d="${d}"/><path class="in-heath" d="M${f(x2)} ${f(y2)}L${f(bx + px * 4)} ${f(by + py * 4)}L${f(bx - px * 4)} ${f(by - py * 4)}Z"/></g>`;
  }

  /* ---------- flask: what each part of a vacuum flask stops ---------- */
  const FLASK = { AIR: 30, HOURS: 6, top: [0.012, 0.35], gap: [0, 0.15], rad: [0.01, 0.07], neck: 0.008 };
  const PARTS = { stopper: 'Stopper', vacuum: 'Vacuum', silver: 'Silvered walls' };
  const flaskK = (p) => FLASK.top[p.stopper ? 0 : 1] + FLASK.gap[p.vacuum ? 0 : 1] + FLASK.rad[p.silver ? 0 : 1] + FLASK.neck;
  S.flaskTemp = (p, t0, h) => FLASK.AIR + (t0 - FLASK.AIR) * Math.exp(-flaskK(p) * h);
  S.widget('flask', (host, cfg, ctx) => {
    const W = 340, H = 250, cold = !!cfg.cold, t0 = cold ? 5 : 90;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const parts = { stopper: true, vacuum: true, silver: true };
    (cfg.missing || []).forEach((k) => { parts[k] = false; });
    const edit = !fixed && cfg.parts !== false && (cfg.parts || ctx.free || (goal && goal.each));
    let h = cfg.at === 'end' ? FLASK.HOURS : 0, raf = 0, running = false, frozen = fixed, said = '';
    const tried = new Set();
    const motion = !S.reducedMotion();
    const temp = () => S.flaskTemp(parts, t0, h);
    const done = () => h >= FLASK.HOURS;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A vacuum flask, cut through');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed) {
      if (edit) {
        chips = el('div', 'fc-chips', Object.keys(PARTS).map((k) => `<button class="fc-chip" type="button" data-p="${k}">${PARTS[k]}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-p]'); if (!b || frozen || running) return;
          const k = b.dataset.p; parts[k] = !parts[k]; h = 0;
          said = parts[k] ? `The ${k === 'stopper' ? 'stopper is back in' : k === 'vacuum' ? 'gap is a vacuum again' : 'walls are silvered again'}.` : `${k === 'stopper' ? 'The stopper is out.' : k === 'vacuum' ? 'Air has been let into the gap between the walls.' : 'The walls are now plain glass, not silvered.'} Fill the flask and wait.`;
          paint(); ctx.changed();
        });
      }
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Fill it and wait 6 hours</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen || running) return; if (done()) { h = 0; said = ''; paint(); ctx.changed(); return; } run(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    const missing = () => Object.keys(PARTS).filter((k) => !parts[k]);
    function run() {
      cancelAnimationFrame(raf); h = 0; said = '';
      if (!motion) { finish(); return; }
      running = true; ctx.changed();
      const s0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; h = Math.min(FLASK.HOURS, ((now - s0) / 4000) * FLASK.HOURS); paint(); if (h < FLASK.HOURS) raf = requestAnimationFrame(step); else finish(); };
      raf = requestAnimationFrame(step);
    }
    /** The way most heat gets out (or in), in words. */
    function mainWay() {
      const c = { top: FLASK.top[parts.stopper ? 0 : 1], gap: FLASK.gap[parts.vacuum ? 0 : 1], rad: FLASK.rad[parts.silver ? 0 : 1] };
      const k = Object.keys(c).reduce((a, b) => (c[b] > c[a] ? b : a));
      if (k === 'top' && !parts.stopper) return 'through the open top, by convection';
      if (k === 'gap' && !parts.vacuum) return 'across the air between the walls, by conduction and convection';
      if (k === 'rad' && !parts.silver) return 'across the gap, by radiation';
      return 'slowly, through the stopper and up the glass neck';
    }
    function finish() {
      running = false; h = FLASK.HOURS;
      const m = missing(); m.forEach((k) => tried.add(k)); if (!m.length) tried.add('none');
      const T = R(temp()), dir = cold ? 'warmed' : 'cooled', by = Math.abs(T - t0);
      if (!m.length) said = cold ? `With every part in place, the cold drink warmed by only ${by} °C in 6 hours, to ${T} °C. The same parts that keep heat in also keep it out.` : `With every part in place, the drink cooled by only ${by} °C in 6 hours, to ${T} °C.`;
      else said = `Without ${m.map((k) => ({ stopper: 'the stopper', vacuum: 'the vacuum', silver: 'the silvering' }[k])).join(' or ')}, the drink ${dir} by ${by} °C in 6 hours, to ${T} °C. Most heat got ${cold ? 'in' : 'out'} ${mainWay()}.`;
      paint(); ctx.changed();
    }
    function heatArrow(x1, y1, x2, y2, s) { return s < 0.02 ? '' : `<g style="opacity:${f(0.35 + 0.65 * Math.min(1, s))}">${cold ? arrow(x2, y2, x1, y1, 'in-heat') : arrow(x1, y1, x2, y2, 'in-heat')}</g>`; }
    function svg() {
      const T = temp(), u = cold ? 0 : clamp((T - 30) / 60, 0, 1);
      let g = '';
      g += '<g transform="translate(-28 0)">';
      // case
      g += `<path class="in-case" d="M96 44H244V222Q244 238 228 238H112Q96 238 96 222Z"/>`;
      // gap between the walls
      g += `<path class="in-gap" d="M112 56H228V206Q228 226 208 226H132Q112 226 112 206Z"/>`;
      if (!parts.vacuum) for (let i = 0; i < 26; i++) { const side = i % 2, y = 64 + ((i * 37) % 150), x = side ? 222 + ((i * 7) % 4) : 115 + ((i * 5) % 4); g += `<circle class="in-air" cx="${x}" cy="${y}" r="1.4"/>`; }
      // drink
      g += `<path d="M124 76H216V200Q216 214 202 214H138Q124 214 124 200Z" style="fill:${cold ? 'color-mix(in srgb,var(--physics) 30%,var(--paper))' : warm(u, 'color-mix(in srgb,var(--chemistry) 18%,var(--paper))')}"/>`;
      // the two walls
      const wc = parts.silver ? 'in-wall silver' : 'in-wall';
      g += `<path class="${wc}" d="M112 56V206Q112 226 132 226H208Q228 226 228 206V56"/><path class="${wc}" d="M122 56V200Q122 216 138 216H202Q218 216 218 200V56"/>`;
      g += `<path class="in-wall" d="M112 56H122M218 56H228" style="stroke-width:1.6"/>`;
      // stopper
      if (parts.stopper) g += `<rect class="in-cork" x="120" y="36" width="100" height="26" rx="4"/>`;
      g += `<text class="num" x="170" y="150" text-anchor="middle">${R(T)}°</text>`;
      // heat on its way out (or in)
      if (h > 0) {
        const top = FLASK.top[parts.stopper ? 0 : 1], gap = FLASK.gap[parts.vacuum ? 0 : 1], rad = FLASK.rad[parts.silver ? 0 : 1], sc = (k) => k / 0.15;
        if (!parts.stopper) [146, 170, 194].forEach((x) => { g += heatArrow(x, 70, x, 22, sc(top)); });
        else g += heatArrow(170, 46, 170, 18, 0.1);
        if (!parts.vacuum) [100, 168].forEach((y) => { g += heatArrow(108, y, 80, y, sc(gap)) + heatArrow(232, y, 260, y, sc(gap)); });
        if (!parts.silver) [124, 190].forEach((y) => { g += cold ? wave(84, y + 8, 116, y + 8, 0.9) + wave(256, y + 8, 224, y + 8, 0.9) : wave(116, y + 8, 84, y + 8, 0.9) + wave(224, y + 8, 256, y + 8, 0.9); });
      }
      g += '</g>';
      // labels
      const lab = (y, ty, text, x0) => `<line class="in-lead" x1="${x0 - 28}" y1="${y}" x2="242" y2="${ty}"/><text x="246" y="${ty + 4}">${text}</text>`;
      g += lab(48, 40, parts.stopper ? 'stopper' : 'no stopper', parts.stopper ? 220 : 216);
      g += lab(120, 86, parts.silver ? 'silvered walls' : 'plain glass', 228);
      g += lab(206, 132, parts.vacuum ? 'vacuum' : 'air in the gap', 224);
      g += lab(232, 226, 'plastic case', 238);
      g += `<line class="in-lead" x1="96" y1="186" x2="46" y2="230"/><text x="40" y="244" text-anchor="middle">${cold ? 'cold drink' : 'hot drink'}</text>`;
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const T = R(temp());
      stage.svg.setAttribute('aria-label', `A vacuum flask, cut through, ${missing().length ? 'without ' + missing().join(' or ') : 'with every part'}. The drink is at ${T} degrees Celsius after ${R(h)} hours.`);
      const r = [['Drink', nb(`${T} °C`)], ['Time', nb(`${R(h * 10) / 10} h`)]];
      if (h > 0) r.push([cold ? 'Heat gets in' : 'Heat escapes', mainWay(), true]);
      read.innerHTML = rows(r);
      if (chips) chips.querySelectorAll('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', String(parts[b.dataset.p])); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = done() ? 'Empty it and start again' : 'Fill it and wait 6 hours'; b.disabled = frozen || running; }
      note.textContent = nb(said || (running ? 'Waiting.' : edit ? `Tap a part to take it away or put it back, then fill the flask with a drink at ${t0} °C.` : `Fill the flask with a drink at ${t0} °C, in a room at ${FLASK.AIR} °C.`));
    }
    paint();
    return {
      ready() { return !goal || (done() && (!goal.each || tried.size > 0)); },
      check() {
        if (!goal || !goal.each) return { ok: true };
        const left = Object.keys(PARTS).filter((k) => !tried.has(k));
        if (left.length) return { ok: false, msg: `Now try without ${left.map((k) => ({ stopper: 'the stopper', vacuum: 'the vacuum', silver: 'the silvering' }[k])).join(', or without ')}, one part at a time.` };
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        cancelAnimationFrame(raf); running = false;
        if (goal && goal.each) { Object.keys(PARTS).forEach((k) => tried.add(k)); parts.stopper = false; parts.vacuum = true; parts.silver = true; }
        finish();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- solar: design a solar water heater ---------- */
  const SOL = { AIR: 30, HOURS: 6, GAIN: 10, a: { black: 0.95, silver: 0.1 }, U: { cover: 0.1, open: 0.3, bare: 0.17 } };
  const solU = (d) => (d.cover ? SOL.U.cover : SOL.U.open) + (d.lagged ? 0 : SOL.U.bare);
  S.solarTemp = (d, hrs) => { const a = SOL.a[d.pipes], U = solU(d), Tmax = SOL.AIR + (SOL.GAIN * a) / U; return Tmax + (SOL.AIR - Tmax) * Math.exp(-U * hrs); };
  const CLOCK = (h) => { const t = 10 + h, hh = Math.floor(t), mm = R((t - hh) * 60) % 60; const H12 = hh > 12 ? hh - 12 : hh; return `${H12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${hh >= 12 ? 'pm' : 'am'}`; };
  S.widget('solar', (host, cfg, ctx) => {
    const W = 340, H = 220;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const d = { pipes: cfg.pipes || 'silver', cover: !!cfg.cover, lagged: !!cfg.lagged };
    let h = cfg.at === 'end' ? SOL.HOURS : 0, raf = 0, running = false, frozen = fixed, said = '', last = null;
    const motion = !S.reducedMotion();
    const done = () => h >= SOL.HOURS;
    const temp = () => S.solarTemp(d, h);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A solar water heater on a roof');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    const OPTS = [['pipes', [['black', 'Black pipes'], ['silver', 'Shiny pipes']]], ['cover', [[true, 'Glass cover'], [false, 'No cover']]], ['lagged', [[true, 'Insulated tank'], [false, 'Bare tank']]]];
    if (!fixed) {
      chips = el('div', 'in-opts');
      OPTS.forEach(([k, opts]) => { const row = el('div', 'fc-chips', opts.map(([v, l]) => `<button class="fc-chip" type="button" data-k="${k}" data-v="${v}">${l}</button>`).join('')); chips.appendChild(row); });
      w.appendChild(chips);
      chips.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-k]'); if (!b || frozen || running) return;
        const k = b.dataset.k, v = k === 'pipes' ? b.dataset.v : b.dataset.v === 'true';
        if (d[k] === v) return; d[k] = v; h = 0; said = ''; paint(); ctx.changed();
      });
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Leave it in the sun</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen || running) return; if (done()) { h = 0; said = ''; paint(); ctx.changed(); return; } run(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function run() {
      cancelAnimationFrame(raf); h = 0; said = '';
      if (!motion) { finish(); return; }
      running = true; ctx.changed();
      const s0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; h = Math.min(SOL.HOURS, ((now - s0) / 4000) * SOL.HOURS); paint(); if (h < SOL.HOURS) raf = requestAnimationFrame(step); else finish(); };
      raf = requestAnimationFrame(step);
    }
    function finish() {
      running = false; h = SOL.HOURS; last = { ...d, T: temp() };
      const T = R(last.T), want = goal && goal.hot;
      said = `By 4 pm the water in the tank was at ${T} °C.` + (want ? (last.T >= want ? ` Hot enough for a shower: at least ${want} °C.` : ` Not yet ${want} °C.`) : '');
      paint(); ctx.changed();
    }
    function svg() {
      const T = temp(), u = clamp((T - 30) / 45, 0, 1);
      let g = '';
      g += `<circle class="in-sun" cx="30" cy="26" r="13"/>`;
      // roof
      g += `<path class="in-roof" d="M14 206L170 110L326 206"/>`;
      // panel on the roof slope: from (40, 190) to (150, 122), 30 deep
      const P = (s, t) => [40 + 110 * s + 15 * t, 190 - 68 * s + 24 * t];
      const corners = [P(0, 0), P(1, 0), P(1, -1), P(0, -1)].map((p) => p.map(f).join(' ')).join('L');
      g += `<path class="in-panel" d="M${corners}Z"/>`;
      let zig = '';
      for (let i = 0; i <= 6; i++) { const s = 0.06 + (0.88 * i) / 6, a = P(s, -0.12), b = P(s, -0.88); zig += i ? `L${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` : `M${f(b[0])} ${f(b[1])}L${f(a[0])} ${f(a[1])}`; if (i % 2) zig += ''; }
      g += `<path class="in-pipe ${d.pipes}" d="${zig}"/>`;
      if (d.cover) { const c = [P(-0.02, -1.15), P(1.02, -1.15), P(1.02, 0.05), P(-0.02, 0.05)].map((p) => p.map(f).join(' ')).join('L'); g += `<path class="in-glass" d="M${c}Z"/>`; }
      // pipe up to the tank
      const top = P(1, -0.88);
      g += `<path class="in-pipe2" d="M${f(top[0])} ${f(top[1])}L${f(top[0] + 34)} ${f(top[1] - 20)}V74H214"/>`;
      // tank
      g += `<rect class="in-tank" x="214" y="44" width="96" height="52" rx="12" style="fill:${warm(u, 'color-mix(in srgb,var(--physics) 22%,var(--paper))')}"/>`;
      if (d.lagged) g += `<rect class="in-lag" x="209" y="39" width="106" height="62" rx="15"/>`;
      g += `<text class="num" x="262" y="75" text-anchor="middle">${R(T)}°</text>`;
      g += `<text x="262" y="${d.lagged ? 120 : 114}" text-anchor="middle">${d.lagged ? 'insulated tank' : 'bare tank'}</text>`;
      // sunlight
      if (h > 0) {
        [0.25, 0.55, 0.85].forEach((s) => { const p = P(s, -0.5); g += wave(p[0] - 30, p[1] - 70, p[0] - 4, p[1] - 10, 0.9); if (d.pipes === 'silver') g += wave(p[0] + 2, p[1] - 12, p[0] + 26, p[1] - 62, 0.75); });
      }
      g += `<text x="${f(P(0.5, 0)[0] + 8)}" y="${f(P(0.5, 0)[1] + 24)}">${d.cover ? 'panel, under glass' : 'panel'}</text>`;
      g += `<text class="num" x="52" y="31">${CLOCK(h)}</text>`;
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const T = R(temp());
      stage.svg.setAttribute('aria-label', `A solar water heater with ${d.pipes === 'black' ? 'black' : 'shiny silver'} pipes, ${d.cover ? 'a glass cover' : 'no cover'} and ${d.lagged ? 'an insulated' : 'a bare'} tank. At ${CLOCK(h)} the water is at ${T} degrees Celsius.`);
      read.innerHTML = rows([['Water in the tank', nb(`${T} °C`)], ['Time', CLOCK(h)]]);
      if (chips) chips.querySelectorAll('[data-k]').forEach((b) => { const k = b.dataset.k, v = k === 'pipes' ? b.dataset.v : b.dataset.v === 'true'; b.setAttribute('aria-pressed', String(d[k] === v)); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = done() ? 'Start a new day' : 'Leave it in the sun'; b.disabled = frozen || running; }
      note.textContent = nb(said || (running ? 'The Sun moves across the sky.' : `Choose the pipes, the cover and the tank. The water starts at ${SOL.AIR} °C at 10 am.`));
    }
    paint();
    const want = goal && goal.hot;
    return {
      ready() { return !goal || done(); },
      check() {
        if (!want) return { ok: true };
        if (last.T >= want) return { ok: true };
        const T = R(last.T);
        if (last.pipes !== 'black') return { ok: false, msg: `Only ${T} °C. Shiny pipes reflect most of the sunlight that falls on them. Which surface absorbs it best?` };
        if (!last.cover) return { ok: false, msg: `${T} °C. Out in the open, the wind and convection carry heat away from the hot pipes. What could shelter them, and still let the sunlight in?` };
        return { ok: false, msg: `${T} °C: close. The tank is hot all afternoon, so it loses heat from its surface to the air. How could you slow that down?` };
      },
      retry() { said = ''; paint(); },
      reveal() { cancelAnimationFrame(raf); d.pipes = 'black'; d.cover = true; d.lagged = true; finish(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
