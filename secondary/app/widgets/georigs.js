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
   bowrig     a boat on a straight course past a lighthouse: he sets the first
              angle on the bow and how far the lighthouse stands from the
              path, and the boat sails until that angle has doubled
   bowfig     the same chart, still, or a river and a tree in its place
   cornerfig  a ray of light and two mirrors at a right angle (for a bridge)
   tilerig    copies of one regular polygon laid round a point until no more
              will fit
   tilemix    his own mix of regular tiles, to fill the full turn exactly
   tilefig    tiles, still: round a point, any quadrilateral, one kind of
              pentagon, or a ring of two kinds
   The angle at each city is its latitude less Singapore's, and the distance
   is measured along the ground on the WGS84 ellipsoid (sources in m-geo.js).
   Angles are read to the nearest degree, as with a protractor, so the points
   scatter a little about the line. The boat's two distances are worked out
   from where it is, not from the rule, and carry a fixed error of up to
   0.1 km. Tiles are laid one by one until the next would overlap. Everything
   else is exact.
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
.gr-mir{fill:none;stroke:var(--ink);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.gr-frame{fill:none;stroke:var(--line2);stroke-width:1.2}
.gr-run{fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.gr-sight{fill:none;stroke:var(--subj);stroke-width:2}
.gr-sight.was{opacity:.45;stroke-dasharray:5 4}
.gr-hull{fill:var(--ink);stroke:var(--paper);stroke-width:1.2;stroke-linejoin:round}
.gr-hull.was{fill:var(--ink2);opacity:.55}
.gr-tower{fill:var(--paper);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}
.gr-lamp{fill:var(--shu)}
.gr-glow{fill:color-mix(in srgb,var(--shu) 18%,transparent)}
.gr-leaf{fill:color-mix(in srgb,var(--ink) 16%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.gr-river{fill:color-mix(in srgb,var(--ink) 6%,var(--paper))}
.gr-sq,.gr-tick{fill:none;stroke:var(--ink);stroke-width:1.8}
.gr-tile{stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round;fill:color-mix(in srgb,var(--subj) 20%,var(--paper))}
.gr-tile.n4{fill:color-mix(in srgb,var(--ink) 4%,var(--paper))}
.gr-tile.n6{fill:color-mix(in srgb,var(--subj) 32%,var(--paper))}
.gr-tile.n3{fill:color-mix(in srgb,var(--ink) 12%,var(--paper))}
.gr-tile.n12{fill:color-mix(in srgb,var(--subj) 10%,var(--paper))}
.gr-tile.pick{fill:color-mix(in srgb,var(--subj) 46%,var(--paper));stroke:var(--ink);stroke-width:2}
.gr-gap{fill:color-mix(in srgb,var(--shu) 16%,transparent);stroke:var(--shu);stroke-width:1.6;stroke-dasharray:5 4;stroke-linejoin:round}
.rg-svg text.gr-gt{fill:var(--shu)}
.gr-pt{fill:var(--ink);stroke:var(--paper);stroke-width:1.4}
.gr-kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:340px}
.gr-kinds .btn{border:1.5px solid var(--line2);min-height:52px;padding:4px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;line-height:1.2;font-size:15px}
.gr-kinds small{font:500 13px var(--mono);color:var(--ink2)}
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

  /* ---------- the sailor's trick ---------- */
  const CHART = 5, A0 = 15, A1 = 75; // the first angle goes up in steps of 5°, from 15° to 75°
  /** The boat sails to the right along y = 0 and the lighthouse stands at (0, p), in km. a: the first angle on the bow.
      Both distances come from where the boat is, never from the rule he is looking for. */
  const bowAt = (a, p) => ({ x: -p / Math.tan(a * D), away: p / Math.sin(a * D) });
  const slip = (a, p) => [0, 1, 0, -1, 0, 0, 1, -1][Math.round(a / 5 + p * 3) % 8] / 10; // a crew's angles are never quite exact
  const bowRow = (a, p, fine) => {
    const s = bowAt(a, p), e = bowAt(2 * a, p), k = fine ? 100 : 10, r = (n) => Math.round(n * k) / k;
    const run = r(e.x - s.x), away = r(e.away + (fine ? 0 : slip(a, p)));
    return { x: run, y: away, a, b: 2 * a, p, s: r(s.away), key: `${a}|${p}`, list: `a first angle of ${a}°` };
  };
  /** A small boat seen from above, its bow to the right. */
  const hull = (x, y, was) => `<path class="gr-hull${was ? ' was' : ''}" transform="translate(${f(x)} ${f(y)})" d="M17 0C10 -7 1 -7.5 -13 -6.5V6.5C1 7.5 10 7 17 0Z"/>`;
  const tower = (x, y) => `<circle class="gr-glow" cx="${f(x)}" cy="${f(y)}" r="13"/><path class="gr-tower" d="M${f(x - 5)} ${f(y + 9)}L${f(x - 3)} ${f(y - 4)}H${f(x + 3)}L${f(x + 5)} ${f(y + 9)}Z"/><circle class="gr-lamp" cx="${f(x)}" cy="${f(y - 6)}" r="3.6"/>`;
  const tree = (x, y) => `<circle class="gr-leaf" cx="${f(x)}" cy="${f(y)}" r="11"/><circle class="gr-lamp" style="fill:var(--ink2)" cx="${f(x)}" cy="${f(y)}" r="2.6"/>`;

  /** The chart. o: { u: how far along the run, 0 to 1 (null: not set off), grid, first, second, top: what to write in the angles
      (false for none), sail, left: what to write along the two sides, names, ticks, foot: the point straight across, mirror, land } */
  function bowSVG(a, p, o = {}) {
    const W = 340, H = o.h || 226, s = bowAt(a, p), e = bowAt(2 * a, p), u = o.u == null ? 0 : o.u, far = o.mirror ? -e.x : Math.max(e.x, 0);
    const span = far - s.x, k = Math.min((W - 86) / span, (H - 84) / p), X = (v) => (W - span * k) / 2 - 6 + (v - s.x) * k, y0 = H - 42, Y = (v) => y0 - v * k;
    const lx = X(0), ly = Y(p), bx = X(s.x + (e.x - s.x) * u), here = Math.atan2(y0 - ly, lx - bx) / D, cls = (t) => (isX(t) || (/^\d?[a-z]$/.test(t) ? ' gr-x' : ''));
    let g = '';
    if (o.grid) { // the chart: every square is 1 km wide
      const x0 = lx - Math.ceil(lx / k) * k; for (let x = x0; x <= W; x += k) if (x >= 1) g += `<path class="gr-scale" d="M${f(x)} 1V${H - 1}"/>`;
      for (let y = y0 % k; y <= H; y += k) if (y >= 1) g += `<path class="gr-scale" d="M1 ${f(y)}H${W - 1}"/>`;
      g += `<rect class="gr-frame" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8"/>`;
    }
    if (o.land) g += `<rect class="gr-river" x="0" y="${f(ly + 14)}" width="${W}" height="${f(y0 - ly - 26)}"/><path class="gr-scale" d="M0 ${f(ly + 14)}H${W}M0 ${f(y0 - 12)}H${W}"/>`;
    g += `<path class="gr-in" d="M${f(bx)} ${y0}H${W - 8}"/>`;
    if (u > 0 || o.second != null) g += `<path class="gr-run" d="M${f(X(s.x))} ${y0}H${f(bx)}"/>`;
    const sight = (x, on) => `<path class="gr-sight${on ? '' : ' was'}" d="M${f(x)} ${y0}L${f(lx)} ${f(ly)}"/>`;
    const lab = (x, ang, t, r) => { const wide = ang > 100, q = wide ? r + 11 : Math.max(r + 6, ang < 25 ? 17 / Math.tan(ang * D) : 0); return t ? `<text class="gr-a halo${cls(t)}" x="${f(x + q * Math.cos(ang / 2 * D))}" y="${f(y0 - q * Math.sin(ang / 2 * D) + 4)}"${wide ? ' text-anchor="middle"' : ''}>${t}</text>` : ''; }; // a small angle is written further out, where there is room between its two lines
    if (u > 0) g += sight(X(s.x), !!o.both) + (o.first !== false ? fan(X(s.x), y0, 36, 0, -a) : '');
    g += sight(bx, true) + (o.second === false && u === 1 ? '' : fan(bx, y0, 30, 0, -here));
    if (o.mirror) g += `<path class="gr-in" d="M${f(lx)} ${f(ly)}L${f(X(-e.x))} ${y0}"/>`;
    if (o.foot) g += `<path class="gr-in" d="M${f(lx)} ${f(ly)}V${y0}"/><path class="gr-sq" d="M${f(lx + 11)} ${y0}v-11h-11"/>`;
    if (o.top) { const q = Math.atan2(y0 - ly, X(e.x) - lx) / D, q0 = Math.atan2(y0 - ly, X(s.x) - lx) / D, m = (q + q0) / 2; g += fan(lx, ly, 34, Math.min(q, q0), Math.max(q, q0)) + `<text class="gr-a halo${cls(o.top)}" x="${f(lx + 47 * Math.cos(m * D))}" y="${f(ly + 47 * Math.sin(m * D) + 5)}" text-anchor="middle">${o.top}</text>`; }
    g += o.land ? tree(lx, ly) : tower(lx, ly);
    if (u > 0 && !o.land) g += hull(X(s.x), y0, true);
    g += o.land ? `<circle class="gr-dot on" cx="${f(X(s.x))}" cy="${y0}" r="5"/><circle class="gr-dot on" cx="${f(bx)}" cy="${y0}" r="5"/>` : hull(bx, y0);
    if (u > 0) g += lab(X(s.x), a, o.first, 36);
    g += lab(bx, here, u === 0 ? o.first : o.second, 30);
    const mid = (x1, y1, x2, y2, t, dx, dy, an) => `<text class="gr-n halo" x="${f((x1 + x2) / 2 + dx)}" y="${f((y1 + y2) / 2 + dy)}" text-anchor="${an}">${t}</text>`;
    if (o.sail) g += mid(X(s.x), y0, bx, y0, o.sail, 0, 25, 'middle');
    if (o.left) g += o.foot ? mid(bx, y0, lx, ly, o.left, -11, 4, 'end') : mid(bx, y0, lx, ly, o.left, 12, 6, 'start');
    if (o.ticks) { const q = Math.atan2(ly - y0, lx - bx), tk = (x, y, r) => `<path class="gr-tick" d="M${f(x - 6 * Math.sin(r))} ${f(y + 6 * Math.cos(r))}L${f(x + 6 * Math.sin(r))} ${f(y - 6 * Math.cos(r))}"/>`; g += tk((X(s.x) + bx) / 2 + 4, y0, 0) + tk((bx + lx) / 2, (y0 + ly) / 2, q); }
    if (o.names) g += `<text class="gr-n" x="${f(X(s.x) - 6)}" y="${y0 + 25}" text-anchor="middle">${o.names[0]}</text><text class="gr-n" x="${f(bx)}" y="${y0 + 25}" text-anchor="middle">${o.names[1]}</text><text class="gr-n" x="${f(lx + 17)}" y="${f(ly + 1)}">${o.names[2]}</text>${o.names[3] ? `<text class="gr-n" x="${f(lx + 2)}" y="${y0 + 25}" text-anchor="middle">${o.names[3]}</text>` : ''}`;
    if (o.grid) g += `<path class="gr-bar" d="M12 ${H - 14}v6h${f(k)}v-6"/><text class="gr-s halo" x="${f(18 + k)}" y="${H - 7}">1${NB}km</text>`;
    return g;
  }

  /* cfg: { a, p, aim: true shows the distance at the first sighting too, to the nearest 0.01 km, and sets p to 2 } */
  S.rig('bowrig', (host, cfg, api) => {
    let a = cfg.a || 30, p = cfg.p || 2, off = false, u = 0, raf = 0;
    const aim = !!cfg.aim, w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 226" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const step = (label, less, more) => { w.appendChild(el('div', 'rg-small', label)); const c = el('div', 'rg-ctl', `<button class="nw-step" type="button" data-d="-1" aria-label="${less}">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${more}">+</button>`); w.appendChild(c); return c; };
    const ca = step('First angle on the bow', '5 degrees less', '5 degrees more'), cp = step('How far the lighthouse stands from the boat’s path', '1 km nearer', '1 km further out');
    const go = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Sail until it doubles</button>'); w.appendChild(go);
    w.appendChild(el('div', 'rg-small', aim ? `Each square of the chart is 1${NB}km wide.` : `Kept the same: the boat holds one straight course. Each square of the chart is 1${NB}km wide. Distances are read to the nearest 0.1${NB}km, and a crew’s angles are never quite exact.`));
    function draw() {
      const r = bowRow(a, p, aim), done = u >= 1, s = bowAt(a, p), e = bowAt(2 * a, p), x = s.x + (e.x - s.x) * u, now = Math.round(Math.atan2(p, -x) / D), dp = aim ? 2 : 1;
      svg.innerHTML = bowSVG(a, p, { grid: true, u, first: `${a}°`, second: u > 0 ? `${done ? 2 * a : now}°` : null });
      const said = !u ? 'The first angle is taken. Now sail on.' : !done ? 'Sailing on, in a straight line.' : `The angle has doubled, from ${a}° to ${2 * a}°.`;
      note.textContent = said;
      svg.setAttribute('aria-label', `A chart from above. A boat sails in a straight line that passes ${p} km from a lighthouse. ${said}`);
      read.innerHTML = `${aim ? `<span>Distance to the lighthouse at first</span><b>${done ? `${r.s.toFixed(2)}${NB}km` : '…'}</b>` : ''}<span>Distance sailed, by the log</span><b>${u ? `${(done ? r.x : (e.x - s.x) * u).toFixed(dp)}${NB}km` : '…'}</b><span>Distance to the lighthouse now, by radar</span><b>${done ? `${r.y.toFixed(dp)}${NB}km` : '…'}</b>`;
      ca.querySelector('.val').textContent = `${a}°`; cp.querySelector('.val').textContent = `${p}${NB}km`;
      const lim = (c, v, lo, hi) => { const [dn, up] = c.querySelectorAll('.nw-step'); dn.disabled = off || v <= lo; up.disabled = off || v >= hi; };
      lim(ca, a, A0, A1); lim(cp, p, 1, 3);
      const b = go.querySelector('[data-go]'); b.disabled = off || (u > 0 && !done); b.textContent = done ? 'Watch it again' : 'Sail until it doubles';
    }
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    function start() {
      stop();
      if (S.reducedMotion()) { u = 1; draw(); api.changed(); return; }
      const t0 = performance.now(), T = 1500;
      const tick = (t) => { if (!host.isConnected) return; u = S.clamp((t - t0) / T, 0.001, 1); draw(); if (u < 1) raf = requestAnimationFrame(tick); else { raf = 0; api.changed(); } };
      u = 0.001; draw(); api.changed(); raf = requestAnimationFrame(tick);
    }
    const turn = (c, fn) => c.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; stop(); fn(+b.dataset.d); u = 0; draw(); api.changed(); });
    turn(ca, (d) => { a = S.clamp(a + d * CHART, A0, A1); }); turn(cp, (d) => { p = S.clamp(p + d, 1, 3); });
    go.addEventListener('click', (ev) => { if (ev.target.closest('[data-go]') && !off) start(); });
    draw();
    const pair = (v) => (Array.isArray(v) ? v : [v, p]);
    return {
      read: () => (u >= 1 ? bowRow(a, p, aim) : null), at: (v) => bowRow(...pair(v), aim),
      set(v) { const [n, q] = pair(v); if (!(n >= 5 && n <= 85)) return null; stop(); a = n; p = q; u = 1; draw(); return bowRow(a, p, aim); },
      lock(on) { off = on; if (on && raf) { stop(); u = 1; } draw(); }, destroy: stop,
    };
  });

  /* The same chart, still. cfg: { a, p?, start: true for the first sighting only, and the labels that bowSVG takes }.
     land: a bank, a river and a tree in place of the boat, the sea and the lighthouse. */
  S.widget('bowfig', (host, cfg) => {
    const w = el('div', 'rg'), H = cfg.h || 210; host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${S.esc(cfg.aria || '')}">${bowSVG(cfg.a, cfg.p || 2, Object.assign({ both: true }, cfg, { u: cfg.start ? null : 1, h: H }))}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* Two mirrors at a right angle and one ray, true to the law of reflection. cfg: { i: the first angle of incidence, out: true draws the ray that leaves } */
  S.widget('cornerfig', (host, cfg) => {
    const i = cfg.i || 50, t = (90 - i) * D, O = [58, 186], run = 128, H = [O[0] + run, O[1]], V = [O[0], O[1] - run * Math.tan(t)], c = Math.cos(t), s = Math.sin(t), far = 134, w = el('div', 'rg'); host.appendChild(w);
    const ray = (p, q, k, a) => `<path class="gr-ray" d="M${p.map(f).join(' ')}L${q.map(f).join(' ')}"/>${arrow(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, a)}`;
    let g = `<path class="gr-mir" d="M${O[0]} 26V${O[1]}H318"/><path class="gr-in" d="M${H[0]} ${H[1]}V${H[1] - 96}"/>`;
    g += `<path class="gr-arc" d="${arcD(H[0], H[1], 40, -90, -90 + i)}"/><text class="gr-a halo" x="${f(H[0] + 60 * Math.sin(i * D / 2))}" y="${f(H[1] - 60 * Math.cos(i * D / 2) + 5)}" text-anchor="middle">${i}°</text>`;
    g += ray([H[0] + far * c, H[1] - far * s], H, 0.45, 180 - 90 + i) + ray(H, V, 0.55, 180 + 90 - i);
    g += cfg.out ? ray(V, [V[0] + far * c, V[1] - far * s], 0.55, i - 90) : `<text class="gr-a" x="${V[0] + 20}" y="${f(V[1] - 12)}" text-anchor="middle">?</text>`;
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 210" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- tiles round a point ---------- */
  const corner = (n) => 180 - 360 / n; // the interior angle of a regular polygon with n sides
  const one = (n) => Math.round(n * 10) / 10;
  const NAMES = { 3: 'equilateral triangles', 4: 'squares', 5: 'regular pentagons', 6: 'regular hexagons', 7: 'regular polygons with 7 sides', 8: 'regular octagons', 9: 'regular polygons with 9 sides', 10: 'regular decagons', 11: 'regular polygons with 11 sides', 12: 'regular polygons with 12 sides' };
  const TMAX2 = 12;
  /** How many fit is found by laying them, one after another, until the next would overlap the first. */
  function lay(n) { const c = corner(n); let k = 0; while ((k + 1) * c <= 360 + 1e-6) k++; return { n, c, k, gap: Math.max(0, 360 - k * c) }; }
  const tileRow = (n) => { const t = lay(n); return { x: n, y: one(t.c), n: t.k, g: one(t.gap) }; };
  /** A regular polygon with n sides of length 1, one corner at the origin and its first side at an angle of q degrees. */
  function poly(n, q) { const p = [[0, 0]]; for (let i = 0, h = q; i < n - 1; i++, h += 360 / n) { const l = p[p.length - 1]; p.push([l[0] + Math.cos(h * D), l[1] + Math.sin(h * D)]); } return p; }
  const shape = (pts, P, cls) => `<path class="gr-tile ${cls}" d="M${pts.map((q) => P(q).map(f).join(' ')).join('L')}Z"/>`;
  const degs = (v) => `${one(v)}°`;
  /** Tiles round a point. list: the number of sides of each, in order; shown: how many are down, the last one part way.
      all: the full list, which fixes the scale. The gap, if any, faces straight up. o: { text: false hides the angles, gap: what to write in it } */
  function roundSVG(list, o = {}) {
    const W = 340, H = o.h || 250, sum = list.reduce((s, n) => s + corner(n), 0), gap = Math.max(0, 360 - sum), full = o.fit || list;
    const place = (l, g) => { let q = 90 + g / 2; return l.map((n) => { const t = { n, q, pts: poly(n, q) }; q += corner(n); return t; }); };
    const T = place(list, o.fit ? Math.max(0, 360 - full.reduce((s, n) => s + corner(n), 0)) : gap), F = o.fit ? place(full, Math.max(0, 360 - full.reduce((s, n) => s + corner(n), 0))) : T;
    const P = fitTo(F.length ? F.flatMap((t) => t.pts).concat([[-1, -1], [1, 1]]) : [[-1.4, -1.4], [1.4, 1.4]], 0, 0, W, H, 12), [cx, cy] = P([0, 0]), shown = o.shown == null ? list.length : o.shown;
    let g = '', q0 = 90 + (o.fit ? Math.max(0, 360 - full.reduce((s, n) => s + corner(n), 0)) : gap) / 2, laid = 0;
    T.forEach((t, i) => {
      if (i >= shown) return; const part = Math.min(1, shown - i), m = (t.q + corner(t.n) / 2) * D, off = (1 - part) * 46;
      g += `<g${part < 1 ? ` opacity="${f(part)}" transform="translate(${f(off * Math.cos(m))} ${f(-off * Math.sin(m))})"` : ''}>${shape(t.pts, P, `n${t.n}`)}</g>`; laid += part === 1 ? 1 : 0;
      if (part === 1 && o.text !== false) { const c = corner(t.n), r = Math.min(P.k * 0.36, 40), R = r + 15 + (c < 80 ? 2 : 0) + 11 * Math.abs(Math.cos(m)); g += `<path class="gr-arc" d="${arcD(cx, cy, f(r), -t.q, -t.q - c)}"/>`; if (P.k > 30) g += `<text class="gr-a gr-in-t" x="${f(cx + R * Math.cos(m))}" y="${f(cy - R * Math.sin(m) + 5)}" text-anchor="middle">${degs(c)}</text>`; }
    });
    const left = 360 - T.slice(0, laid).reduce((s, t) => s + corner(t.n), 0);
    if (laid === shown && laid > 0 && left > 0.05 && o.gap !== false) { // the gap, from the last tile round to the first
      const m = (q0 - left / 2) * D, r = Math.min(P.k * 0.62, 66), wide = left > 50, R = wide ? r * 0.62 : r + 16;
      g += `<path class="gr-gap" d="M${f(cx)} ${f(cy)}L${arcD(cx, cy, f(r), -q0, -q0 + left).slice(1)}Z"/><text class="gr-a gr-gt halo" x="${f(cx + R * Math.cos(m))}" y="${f(cy - R * Math.sin(m) + 5)}" text-anchor="middle">${o.gap || degs(left)}</text>`;
    }
    return g + `<circle class="gr-pt" cx="${f(cx)}" cy="${f(cy)}" r="4"/>`;
  }

  S.rig('tilerig', (host, cfg, api) => {
    let n = cfg.n || 4, off = false, shown = 0, raf = 0;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 250" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Sides on each tile'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="One side fewer">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="One side more">+</button>'); w.appendChild(ctl);
    const go = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Lay the tiles</button>'); w.appendChild(go);
    w.appendChild(el('div', 'rg-small', 'Every tile is a regular polygon, and all of them are the same. They are laid round one point, side against side, until no more will fit.'));
    let L = lay(n);
    const all = () => Array(L.k).fill(n);
    function draw() {
      const done = shown >= L.k, name = NAMES[n] || `regular polygons with ${n} sides`;
      svg.innerHTML = roundSVG(all(), { shown: shown || 0.999, gap: done ? undefined : false });
      const said = !shown ? 'One tile is ready.' : !done ? 'Laying them round the point.' : L.gap > 0.05 ? `${L.k} fit, with a gap of ${degs(L.gap)}. One more would overlap.` : `${L.k} fit, and there is no gap.`;
      note.textContent = said;
      svg.setAttribute('aria-label', `Tiles in the shape of ${name}, laid round one point. ${said}`);
      read.innerHTML = `<span>Angle in each corner</span><b>${degs(L.c)}</b><span>Tiles round the point</span><b>${shown ? Math.floor(shown) : '…'}</b><span>Gap left</span><b>${done ? (L.gap > 0.05 ? degs(L.gap) : 'none') : '…'}</b>`;
      ctl.querySelector('.val').textContent = String(n);
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || n <= 3; up.disabled = off || n >= TMAX2;
      const b = go.querySelector('[data-go]'); b.disabled = off || (shown > 0 && !done); b.textContent = done ? 'Lay them again' : 'Lay the tiles';
    }
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    const put = (v) => { stop(); n = v; L = lay(n); };
    function start() {
      stop();
      if (S.reducedMotion()) { shown = L.k; draw(); api.changed(); return; }
      const t0 = performance.now(), T = L.k * 320;
      const tick = (t) => { if (!host.isConnected) return; shown = S.clamp(((t - t0) / T) * L.k, 0.001, L.k); draw(); if (shown < L.k) raf = requestAnimationFrame(tick); else { raf = 0; api.changed(); } };
      shown = 0.001; draw(); api.changed(); raf = requestAnimationFrame(tick);
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const v = S.clamp(n + +b.dataset.d, 3, TMAX2); if (v !== n) { put(v); shown = 0; draw(); api.changed(); } });
    go.addEventListener('click', (ev) => { if (ev.target.closest('[data-go]') && !off) start(); });
    draw();
    return {
      read: () => (shown >= L.k ? tileRow(n) : null), at: tileRow,
      set(v) { if (!Number.isInteger(v) || v < 3 || v > 60) return null; put(v); shown = L.k; draw(); return tileRow(v); },
      lock(on) { off = on; if (on && raf) { stop(); shown = L.k; } draw(); }, destroy: stop,
    };
  });

  /* Fill the full turn round a point with at least two kinds of regular tile. */
  const KINDS = [[3, 'Triangle'], [4, 'Square'], [6, 'Hexagon'], [8, 'Octagon'], [12, '12 sides']];
  S.widget('tilemix', (host, cfg, ctx) => {
    let list = (cfg.list || []).slice(), off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 250" role="img"></svg></div>';
    const svg = w.querySelector('svg'), sum = () => list.reduce((s, n) => s + corner(n), 0);
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    const note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const pick = el('div', 'gr-kinds', KINDS.map(([n, s]) => `<button class="btn quiet" type="button" data-n="${n}">${s}<small>${corner(n)}°</small></button>`).join('')); w.appendChild(pick);
    const ctl = el('div', 'rg-ctl', '<button class="btn small quiet" type="button" data-back>Take the last one off</button><button class="btn small quiet" type="button" data-clear>Start again</button>'); w.appendChild(ctl);
    function draw(say) {
      const s = sum();
      svg.innerHTML = roundSVG(list, {});
      svg.setAttribute('aria-label', list.length ? `Round one point: ${list.map((n) => KINDS.find((k) => k[0] === n)[1].toLowerCase()).join(', ')}. The angles add up to ${s} degrees.` : 'A point, with no tiles round it yet.');
      read.innerHTML = `<span>Angles so far</span><b>${s}°</b><span>Still to fill</span><b>${360 - s}°</b>`;
      note.textContent = say || (s === 360 ? 'The full turn is filled.' : list.length ? '' : 'Tap a tile to put it down.');
      pick.querySelectorAll('button').forEach((b) => { b.disabled = off; }); ctl.querySelectorAll('button').forEach((b) => { b.disabled = off || !list.length; });
    }
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-n]'); if (!b || off) return; const n = +b.dataset.n, left = 360 - sum(); if (corner(n) > left) { draw(left ? `That corner is ${corner(n)}°, and only ${left}° is left.` : 'The full turn is filled already.'); return; } list.push(n); draw(); ctx.changed(); });
    ctl.addEventListener('click', (ev) => { if (off) return; if (ev.target.closest('[data-back]')) list.pop(); else if (ev.target.closest('[data-clear]')) list = []; else return; draw(); ctx.changed(); });
    draw();
    return {
      ready: () => list.length > 0,
      check() {
        const s = sum(), msg = s < 360 ? `There is still a gap of ${360 - s}°.` : new Set(list).size < 2 ? 'That fills the turn, but every tile is the same. Use at least two kinds.' : '';
        return msg ? { ok: false, msg } : { ok: true };
      },
      retry() { draw(); }, reveal() { list = [8, 8, 4]; draw(); }, lock(on) { off = on; draw(); },
    };
  });

  /* Still figures of tiles. cfg.kind:
     'round'  tiles round one point: list, and gap or text false to hide the angles
     'quad'   a floor of one crooked quadrilateral, with the four angles that meet at one point
     'cairo'  a floor of pentagons with angles of 120°, 90°, 120°, 90° and 120°, one of them picked out
     'ring'   one pentagon with a tile named on each side: names */
  const QUAD = (() => { // angles 75°, 100°, 65° and 120° at A, B, C and D
    const A = [0, 0], B = [1.25, 0], Q = [Math.cos(75 * D), Math.sin(75 * D)], u = [Math.cos(15 * D), Math.sin(15 * D)], v = [Math.cos(80 * D), Math.sin(80 * D)], det = u[1] * v[0] - u[0] * v[1], bx = B[0] - Q[0], by = B[1] - Q[1], s = (by * v[0] - bx * v[1]) / det;
    return { pts: [A, B, [Q[0] + s * u[0], Q[1] + s * u[1]], Q], ang: [75, 100, 65, 120] };
  })();
  S.widget('tilefig', (host, cfg) => {
    const w = el('div', 'rg'), H = cfg.h || 210, W = 340; host.appendChild(w);
    let g = ''; const id = `gr${Math.random().toString(36).slice(2, 8)}`, clip = (s) => `<clipPath id="${id}"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8"/></clipPath><g clip-path="url(#${id})">${s}</g><rect class="gr-frame" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8"/>`;
    if (cfg.kind === 'round') g = roundSVG(cfg.list, { h: H, text: cfg.text, gap: cfg.gap });
    else if (cfg.kind === 'quad') {
      const { pts, ang } = QUAD, k = 62, [A, B, C, E] = pts, u = [C[0] - A[0], C[1] - A[1]], v = [E[0] - B[0], E[1] - B[1]], O = B, P = (q) => [W / 2 + (q[0] - O[0]) * k, H / 2 - (q[1] - O[1]) * k], half = pts.map((q) => [A[0] + B[0] - q[0], A[1] + B[1] - q[1]]), at = [];
      for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) [pts, half].forEach((t, z) => {
        const s = t.map((q) => [q[0] + i * u[0] + j * v[0], q[1] + i * u[1] + j * v[1]]); g += shape(s, P, z ? 'n4' : 'n8');
        s.forEach((q, c) => { if (Math.hypot(q[0] - O[0], q[1] - O[1]) < 1e-6) at.push([s, c]); });
      });
      at.forEach(([s, c]) => { // the corner of each tile that meets at the point
        const o = P(s[c]), a = P(s[(c + 1) % 4]), b = P(s[(c + 3) % 4]); let p = Math.atan2(a[1] - o[1], a[0] - o[0]) / D, q = Math.atan2(b[1] - o[1], b[0] - o[0]) / D; if (Math.abs(q - p) > 180) { if (p < q) p += 360; else q += 360; }
        const m = (p + q) / 2 * D; g += `<path class="gr-arc" d="${arcD(o[0], o[1], 20, Math.min(p, q), Math.max(p, q))}"/><text class="gr-a halo" x="${f(o[0] + 37 * Math.cos(m))}" y="${f(o[1] + 37 * Math.sin(m) + 5)}" text-anchor="middle">${ang[c]}°</text>`;
      });
      g = clip(g + `<circle class="gr-pt" cx="${W / 2}" cy="${H / 2}" r="4"/>`);
    } else if (cfg.kind === 'cairo') {
      const c = (Math.sqrt(3) - 1) / 2, h = Math.sqrt(3) / 2, k = 40, P = (q) => [W / 2 + q[0] * k, H / 2 + 12 - q[1] * k], T = [[-c, 0], [c, 0], [h, h], [0, 0.5 + h], [-h, h]];
      let on = '';
      for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) [1, -1].forEach((s) => {
        const flat = (i + j) % 2 !== 0, pts = T.map(([x, y]) => (flat ? [y * s, x] : [x, y * s])).map((q) => [q[0] + 2 * h * i, q[1] + 2 * h * j]);
        if (!i && !j && s === 1) on = shape(pts, P, 'pick');
        else g += shape(pts, P, flat ? 'n4' : 'n8');
      });
      g = clip(g + on);
    } else if (cfg.kind === 'tile') { // the pentagon of that floor, alone: tag writes in each corner, from the lower left round
      const c = (Math.sqrt(3) - 1) / 2, h = Math.sqrt(3) / 2, k = (H - 24) / 1.366, P = (q) => [W / 2 + q[0] * k, H - 10 - q[1] * k], T = [[-c, 0], [c, 0], [h, h], [0, 0.5 + h], [-h, h]];
      g = shape(T, P, 'n8'); T.forEach((q, z) => { const d = [-q[0], 0.62 - q[1]], l = Math.hypot(...d), r = z === 2 || z === 4 ? 0.3 : 0.26, t = P([q[0] + d[0] / l * r, q[1] + d[1] / l * r]); if (cfg.tag[z] === '90°') { const o = P(q), s = z === 2 ? -1 : 1, e1 = [Math.cos(30 * D) * s, -Math.sin(30 * D)], e2 = [Math.cos(60 * D) * s, Math.sin(60 * D)]; g += `<path class="gr-sq" d="M${f(o[0] + e1[0] * 13)} ${f(o[1] + e1[1] * 13)}l${f(e2[0] * 13)} ${f(e2[1] * 13)}l${f(-e1[0] * 13)} ${f(-e1[1] * 13)}"/>`; } else g += `<text class="gr-a${isX(cfg.tag[z])}" x="${f(t[0])}" y="${f(t[1] + 5)}" text-anchor="middle">${cfg.tag[z]}</text>`; });
    } else { // ring
      const p = poly(5, 0), k = 62, c = [p.reduce((s, q) => s + q[0], 0) / 5, p.reduce((s, q) => s + q[1], 0) / 5], P = (q) => [W / 2 + (q[0] - c[0]) * k, H / 2 + 6 - (q[1] - c[1]) * k];
      g = shape(p, P, 'n8'); p.forEach((q, i) => { const r = p[(i + 1) % 5], m = P([(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]), d = [m[0] - W / 2, m[1] - (H / 2 + 6)], l = Math.hypot(...d), t = cfg.names[i], x = m[0] + d[0] / l * 15, y = m[1] + d[1] / l * 15; g += `<text class="gr-n${t === '?' ? ' gr-gt' : ''}" x="${f(x)}" y="${f(y + 5)}" text-anchor="${d[0] / l > 0.3 ? 'start' : d[0] / l < -0.3 ? 'end' : 'middle'}">${t}</text>`; });
    }
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.georigs = { PLACES, SUN, PER, roundAngle, flatAngle, poleRow, walk, prog, follow, botRow, progRow, gcd, ROUNDS, bowRow, bowAt, corner, lay, tileRow, QUAD };
})();
