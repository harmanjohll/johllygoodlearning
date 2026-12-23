/* =========================================================
   Secondary Studio: apparatus for the Geometry investigations
   polerig    a pole 1 m tall at midday, on the day the Sun stands straight
              overhead in Singapore, at places further and further north: he
              reads the angle between the pole and the sunlight. With flat:
              true it shows what a flat Earth with a near Sun would predict
   polefig    the same idea as still figures: one pole, the round Earth cut
              through its centre with parallel rays, or the flat Earth
   robotrig   a robot that moves 1 m, turns left by the angle he sets, and
              repeats until it is home. With prog: true it repeats a programme
              of moves 1 m, 2 m, 3 m and so on, always turning 90°
   robotfig   paths of the robot, still, one or several side by side
   The angle at each city is its latitude less Singapore's, and the distance
   is measured along the ground on the WGS84 ellipsoid (sources in m-geo.js).
   Angles are read to the nearest degree, as with a protractor, so the points
   scatter a little about the line. Everything else is exact.
   Loads after rigs.js (Studio.rig and the rg- classes).
   Class prefix: gr-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, NB = '\u00a0', D = Math.PI / 180;
  const f = (n) => Math.round(n * 10) / 10;
  /** 5650 as 5650, 40000 as 40 000: a space from five figures on, as in the lessons. */
  const km = (n) => (n >= 10000 ? String(n).replace(/(\d)(?=(\d{3})+$)/g, `$1${NB}`) : String(n)) + `${NB}km`;

  S.css('georigs', `
.gr-ground{stroke:var(--ink2);stroke-width:2;stroke-linecap:round}
.gr-earth{fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.8}
.gr-soil{fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:none}
.gr-pole{stroke:var(--ink);stroke-width:4.5;stroke-linecap:round}
.gr-shadow{stroke:var(--ink2);stroke-width:7;stroke-linecap:butt;opacity:.55}
.gr-ray{fill:none;stroke:var(--shu);stroke-width:1.8}
.gr-ray.far{opacity:.5}
.gr-head{fill:var(--shu)}
.gr-sun{fill:color-mix(in srgb,var(--shu) 26%,var(--paper));stroke:var(--shu);stroke-width:1.6}
.gr-in{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-dasharray:5 4}
.gr-arc{fill:none;stroke:var(--subj);stroke-width:2.6}
.gr-fan{fill:color-mix(in srgb,var(--subj) 22%,transparent);stroke:none}
.gr-scale{fill:none;stroke:var(--line2);stroke-width:1.1}
.rg-svg text.gr-a{font:600 15px var(--mono);fill:var(--ink)}
.rg-svg text.gr-a.gr-x{font:italic 500 19px var(--math)}
.rg-svg text.gr-n{font:600 14px var(--text);fill:var(--ink)}
.rg-svg text.gr-s{font:500 13px var(--text);fill:var(--ink2)}
.gr-road{stroke:var(--ink2);stroke-width:2.4;stroke-linecap:round}
.gr-dot{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.gr-dot.on{fill:var(--subj);stroke:var(--ink)}
.gr-dot.home{fill:var(--ink2)}
.gr-slice{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.gr-slice.b{fill:var(--paper)}
.gr-place{font:600 17px var(--text);color:var(--ink);text-align:center}
.gr-floor{fill:color-mix(in srgb,var(--ink) 3%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.gr-path{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
.gr-path.gr-was{opacity:.42}
.gr-bar{fill:none;stroke:var(--ink2);stroke-width:1.4}
.gr-home{fill:none;stroke:var(--shu);stroke-width:2.4}
.gr-bot{fill:var(--ink);stroke:var(--paper);stroke-width:1.4;stroke-linejoin:round}
.gr-note{font:500 15px/1.45 var(--text);color:var(--ink2);text-align:center;min-height:22px;max-width:44ch}
.gr-big{width:auto!important;padding:0 10px;border-radius:22px!important;font-size:16px!important}
`);

  /* ---------- the angle of the sunlight ---------- */
  /** Each place: its name, how far north of Singapore it lies along the ground in km, and its latitude less Singapore's. */
  const PLACES = [['Singapore', 0, 0], ['Kuala Lumpur', 210, 1.86], ['Hat Yai', 630, 5.73], ['Bangkok', 1380, 12.47], ['Vientiane', 1850, 16.7], ['Luang Prabang', 2060, 18.61], ['Kunming', 2630, 23.76], ['Chengdu', 3250, 29.38], ['Lanzhou', 3850, 34.78], ['Ulaanbaatar', 5170, 46.64], ['Irkutsk', 5650, 51]];
  const FAR = 6000, SUN = 5900, PER = 110.7; // the map's end; the height of the flat Earth's Sun, in km; km for each degree
  const placeAt = (x) => PLACES.find((p) => p[1] === x);
  const roundAngle = (x) => { const p = placeAt(x); return p ? p[2] : x / PER; };
  const flatAngle = (x) => Math.atan(x / SUN) / D;
  const poleRow = (x, flat) => { const p = placeAt(x); return { x, y: Math.round(flat ? flatAngle(x) : roundAngle(x)), list: p ? p[0] : '' }; };

  const isX = (s) => (/^[a-z]$/.test(s) ? ' gr-x' : ''); // a letter for an unknown is set in italics
  const arrow = (x, y, a) => `<path class="gr-head" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M0 0L-10 -4.2V4.2Z"/>`; // a points along the ray, in degrees clockwise from the right
  const arcD = (cx, cy, r, a, b) => `M${f(cx + r * Math.cos(a * D))} ${f(cy + r * Math.sin(a * D))}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${f(cx + r * Math.cos(b * D))} ${f(cy + r * Math.sin(b * D))}`;
  const fan = (cx, cy, r, a, b) => `<path class="gr-fan" d="M${f(cx)} ${f(cy)}L${arcD(cx, cy, r, a, b).slice(1)}Z"/><path class="gr-arc" d="${arcD(cx, cy, r, a, b)}"/>`;

  /** One pole on level ground: its foot at (px, py), h pixels tall, the sunlight leaning by a degrees and the shadow to the right. */
  function poleSVG(a, px, py, h, o = {}) {
    const top = py - h, reach = Math.tan(a * D) * h, tx = Math.sin(a * D), ty = Math.cos(a * D), up = 44;
    let g = `<path class="gr-scale" d="${arcD(px, top, 52, 90, 30)}"/>`;
    for (let t = 0; t <= 60; t += 10) { const q = (90 - t) * D; g += `<path class="gr-scale" d="M${f(px + 48 * Math.cos(q))} ${f(top + 48 * Math.sin(q))}L${f(px + 55 * Math.cos(q))} ${f(top + 55 * Math.sin(q))}"/>`; }
    g += `<path class="gr-ground" d="M${o.x0 != null ? o.x0 : px - 40} ${py}H${o.x1 != null ? o.x1 : 332}"/>`;
    if (a >= 0.5) g += `<path class="gr-shadow" d="M${px} ${py + 3.5}H${f(px + reach)}"/>${fan(px, top, 38, 90, 90 - a)}`;
    g += `<path class="gr-pole" d="M${px} ${py}V${top}"/>`;
    g += `<path class="gr-ray" d="M${f(px - tx * up)} ${f(top - ty * up)}L${f(px + reach)} ${py}"/>${arrow(px - tx * up * 0.3, top - ty * up * 0.3, 90 - a)}`;
    if (o.text !== false) g += `<text class="gr-a" x="${f(px + 70 * Math.tan(a * D) + 9)}" y="${f(top + 70)}">${o.text || `${Math.round(a)}°`}</text>`; // just beyond the ray, so no line crosses it
    return g;
  }
  /** The road north, with every place on it: a map that is a single line. */
  function roadSVG(x) {
    const X = 20, y0 = 214, Y = (v) => y0 - (v / FAR) * 188, p = placeAt(x);
    let g = `<path class="gr-road" d="M${X} ${y0}V${Y(FAR)}"/><path class="gr-ground" d="M${X - 5} ${Y(FAR) + 8}L${X} ${Y(FAR)}L${X + 5} ${Y(FAR) + 8}" fill="none"/><text class="gr-s" x="5" y="16">north</text>`;
    PLACES.forEach((q) => { if (q[1] !== x) g += `<circle class="gr-dot${q[1] ? '' : ' home'}" cx="${X}" cy="${f(Y(q[1]))}" r="4"/>`; });
    g += `<circle class="gr-dot on" cx="${X}" cy="${f(Y(x))}" r="7"/>`;
    if (x > 400) g += `<text class="gr-s" x="${X + 13}" y="${y0 + 5}">Singapore</text>`;
    g += `<text class="gr-n" x="${X + 13}" y="${f(Y(x) + 5)}">${p ? p[0] : 'here'}</text>`;
    return g;
  }
  /** The flat Earth idea to scale: the ground is a straight line, and the Sun stands SUN km above Singapore. */
  function flatSVG(x, o = {}) {
    const k = 0.0345, x0 = 42, y0 = 224, sx = x0, sy = y0 - SUN * k, X = (v) => x0 + v * k, pole = 22, a = flatAngle(x), top = y0 - pole;
    const px = X(x), reach = (pole * (px - sx)) / (top - sy), shown = o.shown || PLACES.map((p) => p[1]);
    let g = `<rect class="gr-soil" x="10" y="${y0}" width="322" height="16"/><path class="gr-ground" d="M10 ${y0}H332"/>`;
    shown.forEach((v) => { if (v !== x) g += `<path class="gr-ray far" d="M${sx} ${f(sy)}L${f(X(v))} ${y0}"/>`; });
    g += `<circle class="gr-sun" cx="${sx}" cy="${f(sy)}" r="9"/><text class="gr-s" x="${sx + 15}" y="${f(sy + 4)}">the Sun, ${SUN}${NB}km up</text>`;
    shown.forEach((v) => { if (v !== x) g += `<path class="gr-pole" style="stroke-width:3;opacity:.5" d="M${f(X(v))} ${y0}v-12"/>`; });
    if (x > 0) g += fan(px, top, 17, 90, 90 - a);
    g += `<path class="gr-pole" d="M${f(px)} ${y0}v-${pole}"/><path class="gr-ray" d="M${sx} ${f(sy)}L${f(px + reach)} ${y0}"/>`;
    if (o.text !== false) g += `<text class="gr-a halo" x="${f(px + 14)}" y="${f(top + 2)}">${Math.round(a)}°</text>`;
    const p = placeAt(x);
    g += `<text class="gr-s" x="${x0 - 30}" y="${y0 + 30}">Singapore</text>${px > 128 ? `<text class="gr-n" x="${f(px + (px > 200 ? 16 : 0))}" y="${y0 + 30}" text-anchor="${px > 200 ? 'end' : 'middle'}">${p ? p[0] : 'here'}</text>` : ''}`; // too close to Singapore to name here: the heading names it
    return g;
  }

  S.rig('polerig', (host, cfg, api) => {
    const flat = !!cfg.flat; let x = cfg.x != null ? cfg.x : 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="gr-place" aria-live="polite"></div><div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${flat ? 262 : 236}" role="img"></svg></div>`;
    const svg = w.querySelector('svg'), name = w.querySelector('.gr-place');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'How far north of Singapore'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="The next place south">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="The next place north">+</button>'); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', flat ? `Drawn to scale, apart from the poles. The Sun’s height is chosen to give the right angle at Kunming.` : `Kept the same: the day, about 24 March; the time, midday, when the shadow is shortest; and the pole, upright and 1${NB}m tall. The angle is read to the nearest degree.`));
    function draw() {
      const r = poleRow(x, flat), where = r.list || `A place ${km(x)} north`;
      svg.innerHTML = flat ? flatSVG(x) : roadSVG(x) + poleSVG(roundAngle(x), 158, 200, 104, { x0: 128 }) + `<text class="gr-s" x="332" y="222" text-anchor="end">north</text>`;
      name.textContent = where;
      svg.setAttribute('aria-label', flat ? `A flat Earth with the Sun ${SUN} km above Singapore. At ${where} the ray from the Sun makes an angle of ${r.y} degrees with the pole.` : `An upright pole at ${where} at midday. ${r.y ? `The sunlight makes an angle of ${r.y} degrees with the pole, and the shadow points north.` : 'The Sun is straight overhead, and the pole has no shadow.'}`);
      read.innerHTML = `<span>${flat ? 'Angle this idea predicts' : 'Angle between pole and sunlight'}</span><b>${r.y}°</b>`;
      ctl.querySelector('.val').textContent = km(x);
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || x <= 0; up.disabled = off || x >= PLACES[PLACES.length - 1][1];
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const d = +b.dataset.d, on = d > 0 ? PLACES.find((p) => p[1] > x) : PLACES.slice().reverse().find((p) => p[1] < x); if (!on) return; x = on[1]; draw(); api.changed(); });
    draw();
    return { read: () => poleRow(x, flat), at: (v) => poleRow(v, flat), set(v) { if (!(v >= 0 && v <= FAR)) return null; x = v; draw(); return poleRow(v, flat); }, lock(on) { off = on; draw(); }, destroy() {} };
  });

  /* Still figures. cfg.kind:
     'pole'   one pole on level ground, the sunlight leaning by a degrees. text: what to write in the angle
     'round'  the Earth cut through its centre, parallel rays from the right. a: the angle; top and mid: what to write in the
              angle at the pole and the angle at the centre (false for none); names: [on the right, further north];
              slices: true cuts the circle into 360 ÷ a equal slices; arc: a label along the ground between the two
     'flat'   the flat Earth, with the ray to the place x km north */
  S.widget('polefig', (host, cfg) => {
    const w = el('div', 'rg'); host.appendChild(w);
    let g, H = 236;
    if (cfg.kind === 'pole') { g = poleSVG(cfg.a, 96, 176, 112, { x0: 40, x1: 300, text: cfg.text }) + '<text class="gr-s" x="100" y="16">sunlight</text><text class="gr-s" x="300" y="196" text-anchor="end">shadow</text>'; H = 204; }
    else if (cfg.kind === 'flat') { g = flatSVG(cfg.x, { shown: cfg.shown, text: cfg.text }); H = 262; }
    else {
      const a = cfg.a, cx = 118, cy = 130, R = cfg.R || 84, pole = 44, c = Math.cos(a * D), s = -Math.sin(a * D), P = [cx + (R + pole) * c, cy + (R + pole) * s];
      g = '';
      if (cfg.slices) { const n = Math.round(360 / a); for (let i = 0; i < n; i++) { const p = -i * a, q = -(i + 1) * a; g += `<path class="gr-slice${i ? ' b' : ''}" d="M${cx} ${cy}L${arcD(cx, cy, R, p, q).slice(1)}Z"/>`; } g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink2)" stroke-width="1.8"/>`; }
      else g += `<circle class="gr-earth" cx="${cx}" cy="${cy}" r="${R}"/>`;
      g += `<path class="gr-in" d="M${cx} ${cy}L${f(cx + R * c)} ${f(cy + R * s)}M${cx} ${cy}H${cx + R}"/>`;
      if (cfg.mid !== false) g += fan(cx, cy, cfg.r || 26, 0, -a);
      // the ray that skims the top of the pole, and where it lands on the round ground
      const land = Math.abs(P[1] - cy) < R ? cx + Math.sqrt(R * R - (P[1] - cy) ** 2) : cx + R * c, hits = land < P[0] && Math.abs(P[1] - cy) < R;
      if (cfg.top !== false) g += fan(P[0], P[1], 25, 180, 180 - a);
      g += `<path class="gr-ray" d="M332 ${f(P[1])}H${f(hits ? land : P[0] - 34)}"/>${arrow(300, P[1], 180)}<path class="gr-ray" d="M332 ${cy}H${cx + R + pole}"/>${arrow(300, cy, 180)}`;
      g += `<path class="gr-pole" d="M${f(cx + R * c)} ${f(cy + R * s)}L${f(P[0])} ${f(P[1])}M${cx + R} ${cy}H${cx + R + pole}"/>`;
      if (cfg.mid) g += `<text class="gr-a${isX(cfg.mid)}" x="${f(cx + ((cfg.r || 26) + 9) * Math.cos(a * D / 2))}" y="${f(cy - ((cfg.r || 26) + 9) * Math.sin(a * D / 2) + 5)}">${cfg.mid}</text>`;
      if (cfg.top) g += `<text class="gr-a${isX(cfg.top)}" x="${f(P[0] - 31 * Math.cos(a * D / 2))}" y="${f(P[1] + 31 * Math.sin(a * D / 2) + 5)}" text-anchor="end">${cfg.top}</text>`;
      g += `<text class="gr-s" x="332" y="${f(P[1] - 9)}" text-anchor="end">sunlight</text>`;
      if (cfg.names) g += `<text class="gr-n" x="${cx + R + 6}" y="${cy + 21}">${S.esc(cfg.names[0])}</text><text class="gr-n" x="${f(a > 15 ? P[0] + 9 : cx + R + 6)}" y="${f(P[1] + (a > 15 ? 20 : -9))}">${S.esc(cfg.names[1])}</text>`;
      if (cfg.arc) { const m = -a / 2; g += `<text class="gr-n halo" x="${f(cx + (R + 8) * Math.cos(m * D))}" y="${f(cy + (R + 8) * Math.sin(m * D) + 5)}">${S.esc(cfg.arc)}</text>`; }
      H = cy + R + 6;
      if (P[1] - 24 < 0) { const lift = Math.ceil(24 - P[1]); g = `<g transform="translate(0 ${lift})">${g}</g>`; H += lift; }
    }
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${Math.ceil(H)}" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- the robot ---------- */
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  /** Follow the robot step by step, so that what it shows never rests on the rule he is looking for.
      lens: the moves of one round, in metres. Stops when it is home and facing as it began, or after `most` rounds. */
  function follow(turn, lens, most) {
    let x = 0, y = 0, h = 0; const pts = [[0, 0]], ends = [];
    for (let r = 1; r <= most; r++) {
      for (const L of lens) { x += L * Math.cos(h * D); y += L * Math.sin(h * D); h = (h + turn) % 360; pts.push([x, y]); }
      ends.push([x, y, h]);
      if (h === 0 && Math.hypot(x, y) < 1e-6) return { pts, ends, rounds: r, home: true };
    }
    return { pts, ends, rounds: most, home: false };
  }
  const walk = (turn) => { const w = follow(turn, [1], 360); return Object.assign(w, { moves: w.rounds, laps: (w.rounds * turn) / 360 }); };
  const ROUNDS = 8; // how long the programme is watched
  const prog = (n, turn) => follow(turn || 90, Array.from({ length: n }, (_, i) => i + 1), ROUNDS);
  const botRow = (t) => { const w = walk(t); return { x: t, y: w.moves, r: w.laps }; };
  const progRow = (n) => { const w = prog(n); return { x: n, y: w.home ? w.rounds : 0, t: n * 90, end: w.home ? `home after ${w.rounds} rounds` : `not home after ${ROUNDS}` }; };

  /** Fit a path into a box, and keep the scale while the robot walks. */
  function fitTo(pts, X, Y, W, H, pad) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys);
    const k = Math.min((W - 2 * pad) / Math.max(b - a, 1e-6), (H - 2 * pad) / Math.max(d - c, 1e-6), 150);
    const at = (p) => [X + W / 2 + (p[0] - (a + b) / 2) * k, Y + H / 2 - (p[1] - (c + d) / 2) * k];
    at.k = k; return at;
  }
  const line = (pts, P) => (pts.length > 1 ? `M${pts.map((p) => P(p).map(f).join(' ')).join('L')}` : '');
  const bot = (P, p, h) => { const [x, y] = P(p); return `<path class="gr-bot" transform="translate(${f(x)} ${f(y)}) rotate(${f(-h)})" d="M11 0L-7 7.5L-3.5 0L-7 -7.5Z"/>`; };

  S.rig('robotrig', (host, cfg, api) => {
    const P2 = !!cfg.prog, BW = 340, BH = 262, TMIN = 10, TMAX = 170, PMAX = 12;
    let v = cfg.start || (P2 ? 1 : 90), off = false, gone = 0, raf = 0; // gone: how many moves have been made
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${BW} ${BH}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', P2 ? 'Moves in the programme' : 'Turn left after every move'));
    const ctl = el('div', 'rg-ctl', `${P2 ? '' : `<button class="nw-step gr-big" type="button" data-d="-10" aria-label="10 degrees less">−10</button>`}<button class="nw-step" type="button" data-d="-1" aria-label="${P2 ? 'One move fewer' : '1 degree less'}">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${P2 ? 'One move more' : '1 degree more'}">+</button>${P2 ? '' : `<button class="nw-step gr-big" type="button" data-d="10" aria-label="10 degrees more">+10</button>`}`); w.appendChild(ctl);
    const go = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Set it off</button>'); w.appendChild(go);
    w.appendChild(el('div', 'rg-small', P2 ? `Every turn is 90° to the left. The robot is watched for ${ROUNDS} rounds of its programme, or until it is home.` : `Every move is 1${NB}m. The robot stops when it is back where it began, facing the way it faced at the start.`));
    const run = () => (P2 ? prog(v) : walk(v));
    let W = run();
    const all = () => W.pts.length - 1;
    function draw() {
      const P = fitTo(W.pts, 0, -8, BW, BH, 34), done = gone >= all(), k = Math.floor(gone), part = gone - k, turn = P2 ? 90 : v;
      const pts = W.pts.slice(0, k + 1); let here = W.pts[Math.min(k, all())]; let h = ((done ? all() : k) * turn) % 360;
      if (!done && part > 0) { const a = W.pts[k], b = W.pts[k + 1]; here = [a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part]; pts.push(here); }
      const [hx, hy] = P([0, 0]);
      let g = `<rect class="gr-floor" x="1" y="1" width="${BW - 2}" height="${BH - 2}" rx="8"/>`;
      if (P2 && pts.length > 1) { const cut = Math.floor((k - (done ? 1 : 0)) / v) * v; if (cut > 0) g += `<path class="gr-path gr-was" d="${line(pts.slice(0, cut + 1), P)}"/>`; g += `<path class="gr-path" d="${line(pts.slice(Math.max(cut, 0)), P)}"/>`; }
      else if (pts.length > 1) g += `<path class="gr-path" d="${line(pts, P)}"/>`;
      g += `<circle class="gr-home" cx="${f(hx)}" cy="${f(hy)}" r="10"/>${bot(P, here, h)}`;
      const u = P.k >= 16 ? 1 : 10; // the picture is scaled to fit, so a bar shows how long 1 m is
      g += `<path class="gr-bar" d="M12 ${BH - 16}v8h${f(P.k * u)}v-8"/><text class="gr-s" x="${f(18 + P.k * u)}" y="${BH - 9}">${u}${NB}m</text>`;
      svg.innerHTML = g;
      const moves = Math.min(k, all());
      const said = !gone ? (P2 ? `The programme: ${v === 1 ? `move 1${NB}m and turn` : `moves of 1${NB}m to ${v}${NB}m, with a turn after each`}. Then it starts again.` : 'The ring marks home.')
        : !done ? 'On its way.' : W.home ? (P2 ? `Home after ${W.rounds} rounds.` : `Home after ${W.moves} moves.`) : `Not home after ${ROUNDS} rounds. It stopped ${W.pts[all()].reduce((s, q) => Math.hypot(s, q), 0).toFixed(1)}${NB}m away.`;
      note.textContent = said;
      svg.setAttribute('aria-label', `The floor from above. ${P2 ? `A programme of ${v} ${v === 1 ? 'move' : 'moves'}, turning 90 degrees after each.` : `A turn of ${v} degrees after every move.`} ${said}`);
      read.innerHTML = P2 ? `<span>Turned in each round</span><b>${v * 90}°</b><span>Rounds finished</span><b>${gone ? (done ? W.rounds : Math.floor(moves / v)) : '…'}</b>`
        : `<span>Moves made</span><b>${gone ? moves : '…'}</b><span>Turned in all</span><b>${gone ? `${moves * v}°` : '…'}</b><span>Times round</span><b>${done ? W.laps : '…'}</b>`;
      ctl.querySelector('.val').textContent = P2 ? String(v) : `${v}°`;
      ctl.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d, lo = P2 ? 1 : TMIN, hi = P2 ? PMAX : TMAX; b.disabled = off || (d < 0 ? v <= lo : v >= hi); });
      go.querySelector('[data-go]').disabled = off || (gone > 0 && !done);
      go.querySelector('[data-go]').textContent = done ? 'Watch it again' : 'Set it off';
    }
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    function setTo(n) { stop(); v = n; W = run(); gone = 0; draw(); }
    function start() {
      stop();
      if (S.reducedMotion()) { gone = all(); draw(); api.changed(); return; }
      const T = S.clamp(all() * 130, 900, 3200), t0 = performance.now();
      const step = (t) => { if (!host.isConnected) return; const u = Math.min(1, Math.max(0, (t - t0) / T)); gone = u < 1 ? Math.max(0.001, u * all()) : all(); draw(); if (u < 1) raf = requestAnimationFrame(step); else { raf = 0; api.changed(); } };
      gone = 0.001; draw(); api.changed(); raf = requestAnimationFrame(step);
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const n = S.clamp(v + +b.dataset.d, P2 ? 1 : TMIN, P2 ? PMAX : TMAX); if (n !== v) { setTo(n); api.changed(); } });
    go.addEventListener('click', (ev) => { if (ev.target.closest('[data-go]') && !off) start(); });
    draw();
    const row = (n) => (P2 ? progRow(n) : botRow(n));
    return {
      read: () => (gone >= all() ? row(v) : null), at: row,
      set(n) { if (!Number.isInteger(n) || n < 1 || n > (P2 ? PMAX : 179)) return null; stop(); v = n; W = run(); gone = all(); draw(); return row(n); },
      lock(on) { off = on; if (on && raf) { stop(); gone = all(); } draw(); }, destroy: stop,
    };
  });

  /* Paths of the robot, still. cfg: { paths: [{ turn, n?, rounds?, name?, tip? }], h?, aria }
     n: the moves of a programme (1 m, 2 m, .. n m), otherwise every move is 1 m. rounds: how many rounds to draw.
     tip: write this inside the angle at one corner. */
  S.widget('robotfig', (host, cfg) => {
    const L = cfg.paths, gap = 8, BW = (340 - gap * (L.length - 1)) / L.length, BH = cfg.h || (L.length > 1 ? Math.min(BW, 170) : 200), named = L.some((q) => q.name), w = el('div', 'rg'); host.appendChild(w);
    let g = '';
    L.forEach((q, i) => {
      const W0 = q.n ? follow(q.turn, Array.from({ length: q.n }, (_, j) => j + 1), q.rounds || ROUNDS) : walk(q.turn), X = i * (BW + gap), P = fitTo(W0.pts, X, 0, BW, BH, q.tip ? 30 : 20), [hx, hy] = P([0, 0]);
      g += `<rect class="gr-floor" x="${f(X + 1)}" y="1" width="${f(BW - 2)}" height="${BH - 2}" rx="8"/><path class="gr-path" d="${line(W0.pts, P)}"/>`;
      if (q.n) g += `<circle class="gr-home" cx="${f(hx)}" cy="${f(hy)}" r="8"/>`;
      if (q.tip) { // the highest corner: mark the angle between its two sides
        const c = W0.pts.slice(0, -1), n = c.length, j = c.reduce((b, p, z) => (p[1] > c[b][1] + 1e-9 ? z : b), 0), v = P(c[j]), a = P(c[(j + n - 1) % n]), b = P(c[(j + 1) % n]), ang = (p) => Math.atan2(p[1] - v[1], p[0] - v[0]) / D;
        let A = ang(a), B = ang(b); if (Math.abs(B - A) > 180) { if (A < B) A += 360; else B += 360; } const m = (A + B) / 2;
        g += `${fan(v[0], v[1], 30, Math.min(A, B), Math.max(A, B))}<text class="gr-a halo${isX(q.tip)}" x="${f(v[0] - 22 * Math.cos(m * D))}" y="${f(v[1] - 16 * Math.sin(m * D) + 5)}" text-anchor="middle">${S.esc(q.tip)}</text>`;
      }
      if (q.name) g += `<text class="gr-n" x="${f(X + BW / 2)}" y="${BH + 19}" text-anchor="middle">${S.esc(q.name)}</text>`;
    });
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${f(BH + (named ? 26 : 2))}" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.georigs = { PLACES, SUN, PER, roundAngle, flatAngle, poleRow, walk, prog, follow, botRow, progRow, gcd, ROUNDS };
})();
