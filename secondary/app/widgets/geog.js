/* =========================================================
   Secondary Studio · widgets/geog.js
   Geography: water (Lower Secondary Geography, Topic 1.1).
   land:    a schematic diagram of a landscape, from the sea to a
            mountain with ice on its peak: a river from its source to
            its mouth, a lake, the soil, the bedrock and the
            groundwater held in its pores, with a magnified view of
            the pores. Three uses: find (tap each water store as it
            is named), name (name the processes of the hydrological
            cycle on its numbered arrows) and look (tap anything to
            read what it is).
   stores:  all the water on Earth as a tank of 100 litres, shared out
            by store, with a zoom into the freshwater and then into
            the lakes, swamps and rivers.
   budget:  a catchment's water budget, one month on a plan of the
            catchment or a year as rain against water out with the
            storage below; storm: an hour of rain on forest, farmland
            or concrete above a town.
   riverlife: a river and its banks in cross section at low water,
            usual flow or in flood, to tap and read or to find parts.
   wateruse: one valley's seven uses of water, to read or to name.
   wqtest:  a river sampled for dissolved oxygen at six sites, from a
            forest past farms and a town's sewage pipe to a lake, in
            the wet or dry season, with the sewage untreated or
            treated; a bar chart keeps the last readings as outlines.
            Its readings are illustrative (see topics/g-water.js).
   waterplan: an imagined island city's water plan: five strategies
            (imports, laws against pollution, saving water, reclaimed
            water, desalination), each with its water, cost, energy and
            years to build, tested in a usual year, a dry year or after
            the import agreement ends, next year or in ten years. Its
            numbers are illustrative (see topics/g-water.js).
   Also: the drawing kit for clips gains what geography needs (the
   Sun, clouds, rain, drops, fish, a bird, rice fields, a dam, a
   pylon, blocks of flats), and Studio.geo.land draws the same
   landscape inside a clip.
   The diagram is schematic, not to scale. The shares of water are
   estimates from the Wikipedia articles Water distribution on Earth
   and Fresh water (read 19 Dec 2026), rounded: about 97.5% of all
   water is salt and 2.5% fresh; of the freshwater, about 69% is ice
   and 30% groundwater, and about 0.3% is liquid on the surface, of
   which lakes hold 87%, swamps 11% and rivers 2%.
   Loads after forces.js (Studio.fc) and clip.js (Studio.clipKit).
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { rows, cap, stageOf } = S.fc;
  const K = S.clipKit;
  const f = (n) => Math.round(n * 10) / 10;
  const c01 = (x) => Math.max(0, Math.min(1, x));

  S.css('geog', `
.gg-sky{fill:var(--paper)}
.gg-sea,.gg-lake{fill:color-mix(in srgb,#4A7FA8 24%,var(--paper));stroke:color-mix(in srgb,#4A7FA8 60%,var(--paper));stroke-width:1.1}
.gg-river{fill:none;stroke:#4A7FA8;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.gg-flow{fill:none;stroke:color-mix(in srgb,#4A7FA8 45%,var(--paper));stroke-width:1.3;stroke-linecap:round}
.gg-wv{fill:none;stroke:color-mix(in srgb,#4A7FA8 55%,var(--paper));stroke-width:1.1;stroke-linecap:round}
.gg-soil{fill:color-mix(in srgb,#8B6B47 30%,var(--paper));stroke:none}
.gg-rock{fill:color-mix(in srgb,var(--ink) 11%,var(--paper));stroke:none}
.gg-gw{fill:color-mix(in srgb,#4A7FA8 20%,color-mix(in srgb,var(--ink) 9%,var(--paper)));stroke:none}
.gg-dot{fill:color-mix(in srgb,#4A7FA8 70%,var(--paper))}
.gg-edge{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.gg-wt{fill:none;stroke:#4A7FA8;stroke-width:1.2;stroke-dasharray:4 3}
.gg-ice{fill:color-mix(in srgb,#9CC3DC 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.gg-cloud{fill:var(--paper);stroke:var(--ink3);stroke-width:1.3;stroke-linejoin:round}
.gg-cloud.dk{fill:color-mix(in srgb,var(--ink) 16%,var(--paper))}
.gg-sun{fill:#E0A93B;stroke:var(--ink);stroke-width:1}
.gg-ray{stroke:#E0A93B;stroke-width:1.8;stroke-linecap:round}
.gg-rain{stroke:#4A7FA8;stroke-width:1.4;stroke-linecap:round}
.gg-drop{fill:#4A7FA8;stroke:var(--ink);stroke-width:.9}
.gg-vap{fill:none;stroke:color-mix(in srgb,#4A7FA8 70%,var(--paper));stroke-width:1.4;stroke-dasharray:1.5 3.5;stroke-linecap:round}
.gg-arrow{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gg-arrow.v{stroke-dasharray:2 4}
.gg-arrowh{fill:var(--ink)}
.gg-arrow.dim{stroke:var(--ink3)}
.gg-arrowh.dim{fill:var(--ink3)}
.gg-grain{fill:color-mix(in srgb,#8B6B47 26%,var(--paper));stroke:var(--ink2);stroke-width:1}
.gg-inset{fill:color-mix(in srgb,#4A7FA8 34%,var(--paper));stroke:var(--ink);stroke-width:1.4}
.gg-lead{fill:none;stroke:var(--ink2);stroke-width:1;stroke-dasharray:2 3}
.gg-trunk{fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round}
.gg-leaf{fill:color-mix(in srgb,var(--biology,#62723C) 34%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.gg-rice{fill:none;stroke:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink));stroke-width:1.3;stroke-linecap:round}
.gg-rice.gold{stroke:#B8892E}
.gg-dam{fill:color-mix(in srgb,var(--ink) 22%,var(--paper));stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.gg-wire{fill:none;stroke:var(--ink2);stroke-width:1}
.gg-blk{fill:var(--paper);stroke:var(--ink);stroke-width:1.2}
.gg-win{fill:color-mix(in srgb,var(--ink) 18%,var(--paper))}
.gg-win.lit{fill:#E0A93B}
.gg-fish{fill:color-mix(in srgb,var(--subj) 45%,var(--paper));stroke:var(--ink);stroke-width:1}
.gg-bird{fill:#4A7FA8;stroke:var(--ink);stroke-width:1}
.gg-beak{fill:var(--shu);stroke:var(--ink);stroke-width:.8}
.gg-hit{fill:transparent;stroke:none}
.gg-badge{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.gg-badge.on{fill:var(--subj);stroke:var(--subj)}
.gg-badge.ok{fill:color-mix(in srgb,var(--subj) 22%,var(--paper))}
.gg-badge.bad{stroke:var(--shu);stroke-width:2.2}
.gg-badget{font:600 11.5px var(--text);fill:var(--ink)}
.gg-badget.on{fill:var(--on)}
.gg-find{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linejoin:round}
.gg-pick{fill:var(--subj);opacity:.22}
.gg-tap{cursor:pointer}
.gg-tap:focus{outline:none}
.gg-tap:focus-visible .gg-badge{stroke:var(--subj);stroke-width:3}
.gg-key{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:100%;max-width:520px}
.gg-row{appearance:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 10px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px var(--text);color:var(--ink);text-align:left;cursor:pointer;min-width:0}
.gg-row .n{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1.4px solid var(--ink);font:600 12.5px var(--text)}
.gg-row .t{min-width:0;overflow-wrap:anywhere}
.gg-row .t.no{color:var(--ink3)}
.gg-row[aria-pressed=true]{border-color:var(--subj);box-shadow:inset 0 0 0 1px var(--subj);background:var(--soft)}
.gg-row[aria-pressed=true] .n{background:var(--subj);border-color:var(--subj);color:var(--on)}
.gg-row.bad{border-color:var(--shu)}
.gg-row:disabled{cursor:default}
.gg-ask{font:600 15px var(--text);color:var(--ink);text-align:center}
.gg-bar{display:grid;gap:6px;width:100%;max-width:520px}
.gg-lv{font:600 14px var(--text);color:var(--ink2);text-align:center}
@media (max-width:360px){.gg-key{grid-template-columns:minmax(0,1fr)}}
`);

  /* ---------- more for the drawing kit ---------- */
  Object.assign(K, {
    /** The Sun, rays turning slowly with t. */
    sun(x, y, r = 10, t = 0) {
      let g = '';
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 0.15; g += `<line class="gg-ray" x1="${f(x + Math.cos(a) * (r + 3))}" y1="${f(y + Math.sin(a) * (r + 3))}" x2="${f(x + Math.cos(a) * (r + 8))}" y2="${f(y + Math.sin(a) * (r + 8))}"/>`; }
      return g + `<circle class="gg-sun" cx="${x}" cy="${y}" r="${r}"/>`;
    },
    /** A cloud centred at x, y, about 66 wide at s = 1; dk: a rain cloud. */
    cloud(x, y, s = 1, dk = false, op) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})"${op != null ? ` opacity="${f(c01(op) * 100) / 100}"` : ''}><path class="gg-cloud${dk ? ' dk' : ''}" d="M-30 9Q-38 9 -36 1Q-34 -6 -25 -5Q-24 -15 -12 -15Q-6 -23 5 -18Q14 -24 21 -14Q32 -14 31 -4Q38 -1 35 6Q33 10 26 9Z"/></g>`;
    },
    /** Falling rain from x0 to x1, from y0 down to y1; op fades it. */
    rain(x0, x1, y0, y1, t, n = 7, op = 1) {
      let g = '';
      for (let i = 0; i < n; i++) {
        const x = x0 + (i + 0.5) * (x1 - x0) / n, ph = ((t * 1.3 + i * 0.37) % 1 + 1) % 1, y = y0 + ph * (y1 - y0 - 7);
        g += `<line class="gg-rain" x1="${f(x)}" y1="${f(y)}" x2="${f(x - 1.5)}" y2="${f(y + 7)}"/>`;
      }
      return op >= 1 ? g : `<g opacity="${f(c01(op) * 100) / 100}">${g}</g>`;
    },
    /** A drop of water, its centre at x, y. */
    drop(x, y, s = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="gg-drop" d="M0 -6.5C2.5 -3 4.2 -0.5 4.2 1.8A4.2 4.2 0 0 1 -4.2 1.8C-4.2 -0.5 -2.5 -3 0 -6.5Z"/></g>`; },
    /** Water vapour rising: a few wavy dotted strands from y up by h. */
    vapour(x, y, h, t, op = 1, n = 3) {
      let g = '';
      for (let i = 0; i < n; i++) {
        const x0 = x + (i - (n - 1) / 2) * 9, ph = t * 1.4 + i;
        let d = `M${f(x0 + Math.sin(ph) * 3)} ${y}`;
        for (let k = 1; k <= 6; k++) d += `L${f(x0 + Math.sin(ph + k * 1.1) * 3)} ${f(y - (h * k) / 6)}`;
        g += `<path class="gg-vap" d="${d}"/>`;
      }
      return `<g opacity="${f(c01(op) * 100) / 100}">${g}</g>`;
    },
    fish(x, y, s = 1, dir = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s})"><path class="gg-fish" d="M-8 0L-14 -5L-13 0L-14 5Z"/><ellipse class="gg-fish" cx="0" cy="0" rx="9" ry="4"/><circle cx="5" cy="-1" r=".9" class="pt"/></g>`; },
    /** A kingfisher facing right (dir −1: left); dive from 0 to 1 tips it head down. */
    bird(x, y, s = 1, dir = 1, dive = 0) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s}) rotate(${f(70 * dive)})"><path class="gg-beak" d="M6 -3L16 -1L6 1Z"/><ellipse class="gg-bird" cx="0" cy="0" rx="8" ry="5"/><circle class="gg-bird" cx="5" cy="-2" r="4"/><path class="gg-bird" d="M-6 -1L-14 3L-7 3Z"/><circle cx="6" cy="-3" r=".9" class="pt"/></g>`;
    },
    /** A rice field from x0 to x1, the water at y: rows of plants that grow (u from 0 to 1) and turn gold (gold from 0 to 1). */
    paddy(x0, x1, y, u = 1, gold = 0) {
      let g = `<rect class="gg-lake" x="${x0}" y="${y}" width="${x1 - x0}" height="6"/>`;
      const h = 4 + 10 * c01(u);
      for (let x = x0 + 6; x < x1 - 3; x += 9) g += `<path class="gg-rice${gold > 0.5 ? ' gold' : ''}" d="M${x} ${y + 3}L${f(x - 3)} ${f(y - h)}M${x} ${y + 3}L${x} ${f(y - h - 2)}M${x} ${y + 3}L${f(x + 3)} ${f(y - h)}"/>`;
      return g;
    },
    /** A dam wall across a valley, its foot at x, y, h tall (grown by u from 0 to 1). */
    dam(x, y, h, u = 1) { const t = y - h * c01(u), b = 6 + 12 * c01(u); return `<path class="gg-dam" d="M${f(x - 3 - b)} ${y}L${x - 3} ${f(t)}H${x + 3}L${x + 5} ${y}Z"/>`; },
    pylon(x, y, s = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="ink" d="M-7 0L0 -30L7 0M-4 -14H4M-9 -24H9M-5 -6L3 -18M5 -6L-3 -18" style="stroke-width:1.3"/></g>`; },
    /** n blocks of flats from x, their foot at y; lit from 0 to 1 lights their windows. */
    blocks(x, y, n = 3, lit = 0) {
      let g = '';
      for (let i = 0; i < n; i++) {
        const bx = x + i * 26, h = 46 + (i % 2) * 10;
        g += `<rect class="gg-blk" x="${bx}" y="${y - h}" width="20" height="${h}"/>`;
        for (let r = 0; r < Math.floor((h - 8) / 9); r++) for (let c = 0; c < 2; c++) g += `<rect class="gg-win${(r * 2 + c + i * 3) % 5 < lit * 5 ? ' lit' : ''}" x="${bx + 4 + c * 7}" y="${y - h + 5 + r * 9}" width="5" height="5"/>`;
      }
      return g;
    },
    /** A turbine wheel, turning with t. */
    turbine(x, y, r, t) {
      let d = '';
      for (let i = 0; i < 6; i++) { const a = t * 4 + i * Math.PI / 3; d += `M${x} ${y}L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`; }
      return `<circle class="pap" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="${d}" style="stroke-width:1.3"/>`;
    },
    /** A tree for the landscape, smaller and simpler than K.tree. */
    shrub(x, y, s = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="gg-trunk" d="M0 0V-16"/><ellipse class="gg-leaf" cx="0" cy="-22" rx="10" ry="11"/></g>`; },
  });

  /* ---------- the landscape ---------- */
  const LW = 340, LH = 230;
  // The land surface from the coast to the right edge; the lake fills the hollow from 152 to 188.
  const SURF = [[62, 150], [90, 149], [120, 147], [146, 144], [152, 140], [158, 148], [170, 151], [182, 148], [188, 139], [196, 135], [210, 128], [224, 119], [240, 106], [256, 92], [270, 80], [284, 64], [296, 50], [302, 46], [312, 53], [326, 66], [342, 76]];
  const SEAF = [[62, 150], [46, 166], [26, 180], [-2, 194]];
  const WT = [[62, 168], [110, 180], [146, 172], [158, 158], [188, 158], [210, 152], [240, 138], [270, 120], [300, 106], [342, 110]];
  const LAKE = [[152, 140], [188, 139], [182, 148], [170, 151], [158, 148]];
  const RIVER_UP = [[266, 85], [256, 92], [240, 106], [224, 119], [210, 128], [196, 135], [188, 139]];
  const RIVER_LO = [[152, 140], [146, 144], [120, 147], [90, 149], [64, 150]];
  const ICE = [[282, 66], [290, 56], [296, 50], [302, 46], [312, 53], [320, 60], [328, 67], [321, 70], [314, 66], [307, 71], [299, 66], [292, 71], [287, 67]];
  const SOIL = 12;
  const INSET = [300, 190, 26];
  const CLOUD_A = [100, 38], CLOUD_B = [266, 30];
  /** y of a polyline at x (by straight lines between its points). */
  function yAt(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1); }
    return pts[pts.length - 1][1];
  }
  const surfAt = (x) => (x < 62 ? 150 : x > 152 && x < 188 ? 140 : yAt(SURF, x));
  const pd = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  function inPoly(pts, x, y) {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function distSeg(px, py, pts) {
    let best = 1e9;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
      const u = c01(((px - ax) * dx + (py - ay) * dy) / L), qx = ax + u * dx, qy = ay + u * dy;
      best = Math.min(best, Math.hypot(px - qx, py - qy));
    }
    return best;
  }
  // The soil: a band under the land surface, left out under the lake.
  function soilPoly(a, b) {
    const top = SURF.filter(([x]) => x >= a && x <= b);
    return [...top, ...top.slice().reverse().map(([x, y]) => [x, y + SOIL])];
  }
  const SOIL_L = soilPoly(62, 152), SOIL_R = soilPoly(188, 342);
  const GW = [...WT, [342, LH + 2], [-2, LH + 2], ...SEAF.slice().reverse()];
  // Pores of the saturated rock: a fixed lattice of dots below the water table.
  let DOTS = '';
  for (let y = 160; y < LH; y += 8) for (let x = 2 + ((y / 8) % 2) * 4; x < LW; x += 8) if (y > yAt(WT, x) + 3 && (x > 62 || y > yAt(SEAF.slice().reverse().map(([a, b]) => [a, b]), x) + 3) && Math.hypot(x - INSET[0], y - INSET[1]) > INSET[2] + 3) DOTS += `M${x} ${y}h.01`;
  function insetSVG(lab) {
    const [cx, cy, r] = INSET;
    let g = `<path class="gg-lead" d="M${cx - r * 0.8} ${cy - r * 0.6}L252 156"/><circle class="gg-inset" cx="${cx}" cy="${cy}" r="${r}"/>`;
    const grains = [[-14, -13, 8], [2, -17, 7], [16, -8, 8], [-18, 4, 7], [-3, -2, 8], [13, 9, 7], [-10, 16, 7], [5, 16, 6]];
    g += `<g clip-path="none">${grains.map(([dx, dy, gr]) => `<circle class="gg-grain" cx="${cx + dx}" cy="${cy + dy}" r="${gr}"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>`;
    if (lab) g += K.text(cx - r - 4, cy + r - 2, lab, 'lab2', 'end');
    return g;
  }
  /**
   * The landscape as SVG markup: o.clouds (false: none), o.cloudA, o.cloudB (false hides one; a number scales it), o.sun,
   * o.inset (a label, or true), o.t (time, for the Sun's rays).
   */
  function land(o = {}) {
    const t = o.t || 0;
    let g = `<rect class="gg-sky" width="${LW}" height="${LH}"/>`;
    g += `<path class="gg-gw" d="${pd(GW)}Z"/>`;
    g += `<path class="gg-rock" d="${pd(SURF)}L342 ${yAt(WT, 342)}${WT.slice().reverse().map(([x, y]) => `L${x} ${y}`).join('')}Z"/>`;
    g += `<path class="gg-dot" d="${DOTS}" style="stroke:color-mix(in srgb,#4A7FA8 70%,var(--paper));stroke-width:2.4;stroke-linecap:round"/>`;
    g += `<path class="gg-soil" d="${pd(SOIL_L)}Z"/><path class="gg-soil" d="${pd(SOIL_R)}Z"/>`;
    g += `<path class="gg-wt" d="${pd(WT)}"/>`;
    g += `<path class="gg-sea" d="M-2 150H62${SEAF.slice(1).map(([x, y]) => `L${x} ${y}`).join('')}Z"/>`;
    g += `<path class="gg-lake" d="${pd(LAKE)}Z"/>`;
    g += `<path class="gg-edge" d="${pd(SEAF.slice().reverse())}${SURF.slice(1).map(([x, y]) => `L${x} ${y}`).join('')}"/>`;
    g += `<path class="gg-ice" d="${pd(ICE)}Z"/>`;
    g += `<path class="gg-river" d="${pd(RIVER_UP)}"/><path class="gg-river" d="${pd(RIVER_LO)}"/>`;
    g += K.shrub(204, 132, 0.62) + K.shrub(217, 123, 0.7) + K.shrub(100, 149, 0.6);
    if (o.inset) g += insetSVG(o.inset === true ? '' : o.inset);
    if (o.sun !== false) g += K.sun(24, 22, 9, t);
    if (o.clouds !== false) {
      if (o.cloudA !== false) g += K.cloud(CLOUD_A[0], CLOUD_A[1], typeof o.cloudA === 'number' ? o.cloudA : 1, false, o.cloudAOp);
      if (o.cloudB !== false) g += K.cloud(CLOUD_B[0], CLOUD_B[1], typeof o.cloudB === 'number' ? o.cloudB : 1.05, true, o.cloudBOp);
    }
    return g;
  }

  /* ---------- the processes of the hydrological cycle ---------- */
  const PROC = {
    evaporation: { name: 'evaporation', def: 'Heated by the Sun, liquid water changes into water vapour, a gas, and rises into the air. Most evaporates from the oceans.' },
    condensation: { name: 'condensation', def: 'As water vapour rises, it cools and changes back into tiny droplets of liquid water. Countless droplets together make a cloud.' },
    precipitation: { name: 'precipitation', def: 'Droplets in a cloud join and grow until they are heavy enough to fall: rain, or on cold peaks, snow and hail.' },
    transpiration: { name: 'transpiration', def: 'Plants take up water through their roots and lose water vapour from their leaves into the air.' },
    runoff: { name: 'surface runoff', def: 'Water flowing over the surface of the land, downhill into rivers, lakes and the sea.' },
    infiltration: { name: 'infiltration', def: 'Water soaking into the soil from the surface.' },
    percolation: { name: 'percolation', def: 'Water sinking deeper, from the soil down through the pores and cracks of the bedrock below.' },
    gwflow: { name: 'groundwater flow', def: 'Groundwater moving slowly through the pores of the rock, towards rivers, lakes and the sea.' },
  };
  const PORDER = ['evaporation', 'condensation', 'precipitation', 'transpiration', 'runoff', 'infiltration', 'percolation', 'gwflow'];
  // Each process: its arrow (pts; v: dashed, as vapour) and where its number sits.
  const PARROW = {
    evaporation: { pts: [[30, 146], [48, 98], [66, 54]], v: true, badge: [60, 112] },
    condensation: { pts: null, badge: [142, 32] },
    precipitation: { pts: [[242, 46], [242, 98]], badge: [224, 58] },
    transpiration: { pts: [[211, 100], [214, 62]], v: true, badge: [194, 86] },
    runoff: { pts: [[276, 64], [262, 79], [248, 90]], badge: [290, 90] },
    infiltration: { pts: [[110, 138], [110, 155]], badge: [126, 130] },
    percolation: { pts: [[110, 160], [110, 180]], badge: [126, 172] },
    gwflow: { pts: [[238, 178], [160, 186], [72, 194]], badge: [160, 205] },
  };
  function arrowSVG(pts, v, dim) {
    if (!pts) return '';
    const n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1], a = Math.atan2(y2 - y1, x2 - x1);
    const bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
    const body = pts.slice(0, n - 1).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('') + `L${f(bx)} ${f(by)}`;
    return `<path class="gg-arrow${v ? ' v' : ''}${dim ? ' dim' : ''}" d="${body}"/><path class="gg-arrowh${dim ? ' dim' : ''}" d="M${f(x2)} ${f(y2)}L${f(bx + 5 * Math.cos(a + 1.6))} ${f(by + 5 * Math.sin(a + 1.6))}L${f(bx + 5 * Math.cos(a - 1.6))} ${f(by + 5 * Math.sin(a - 1.6))}Z"/>`;
  }

  /* ---------- the stores ---------- */
  const STORE = {
    ocean: { name: 'the ocean', def: 'Salt water. The oceans and seas hold about 97% of all the water on Earth.' },
    glacier: { name: 'a glacier', def: 'A mass of ice on a cold peak or near the Poles, built up from snow over many years. Ice holds most of Earth’s freshwater.' },
    lake: { name: 'a lake', def: 'A large body of water held in a hollow in the land. Most lakes hold freshwater.' },
    river: { name: 'the river', def: 'Freshwater flowing in a channel, downhill from its source to its mouth.' },
    source: { name: 'the river source', def: 'Where a river begins, high in the hills: here, where water from springs and melting ice gathers.' },
    mouth: { name: 'the river mouth', def: 'Where a river ends, flowing into the sea or a lake.' },
    soil: { name: 'the soil', def: 'The soil holds soil moisture: water in the spaces between its particles, which plants take up through their roots.' },
    groundwater: { name: 'groundwater', def: 'Water below the ground, filling the pores and cracks of the bedrock below the water table, the dashed line.' },
    bedrock: { name: 'the bedrock', def: 'The solid rock under the soil. Below the water table, its pores and cracks are full of water: groundwater.' },
    pore: { name: 'a pore', def: 'A tiny space between the grains of a rock or soil. Groundwater fills the pores below the water table. This circle is magnified.' },
    cloud: { name: 'a cloud', def: 'Tiny droplets of liquid water, or ice crystals, held up in the air. A cloud is not water vapour, which cannot be seen.' },
    air: { name: 'the air', def: 'The air holds water vapour, water as a gas. It cannot be seen.' },
  };
  function classify(x, y) {
    if (Math.hypot(x - INSET[0], y - INSET[1]) <= INSET[2] + 2) return 'pore';
    if (Math.hypot(x - 266, y - 85) <= 11) return 'source';
    if (Math.hypot(x - 64, y - 150) <= 11) return 'mouth';
    if (distSeg(x, y, RIVER_UP) <= 6 || distSeg(x, y, RIVER_LO) <= 6) return 'river';
    if (inPoly(LAKE, x, y) || distSeg(x, y, LAKE.concat([LAKE[0]])) <= 4) return 'lake';
    if (inPoly(ICE, x, y) || distSeg(x, y, ICE.concat([ICE[0]])) <= 4) return 'glacier';
    if (Math.hypot((x - CLOUD_A[0]) / 38, (y - CLOUD_A[1]) / 18) <= 1 || Math.hypot((x - CLOUD_B[0]) / 40, (y - CLOUD_B[1]) / 19) <= 1) return 'cloud';
    if (x < 62 && y >= 150) return y < yAt(SEAF.slice().reverse(), x) ? 'ocean' : 'groundwater';
    const sy = surfAt(x);
    if (y < sy) return 'air';
    if (x > 152 && x < 188) return y > yAt(WT, x) ? 'groundwater' : 'bedrock';
    if (y <= sy + SOIL + 5) return 'soil';
    return y > yAt(WT, x) ? 'groundwater' : 'bedrock';
  }
  // Where a found store is ringed.
  const RING = {
    ocean: `<path class="gg-find" d="M2 152H58L44 166L26 178L4 188Z"/>`, glacier: `<path class="gg-find" d="${pd(ICE)}Z"/>`, lake: `<path class="gg-find" d="${pd(LAKE)}Z"/>`,
    river: `<path class="gg-find" d="${pd(RIVER_UP)}"/><path class="gg-find" d="${pd(RIVER_LO)}"/>`,
    source: '<circle class="gg-find" cx="266" cy="85" r="7"/>', mouth: '<circle class="gg-find" cx="64" cy="150" r="7"/>',
    soil: `<path class="gg-find" d="${pd(SOIL_L)}Z"/><path class="gg-find" d="${pd(SOIL_R)}Z"/>`,
    groundwater: `<path class="gg-find" d="${pd(WT)}"/>`, bedrock: `<path class="gg-find" d="${pd(SURF.slice(9))}"/>`,
    pore: `<circle class="gg-find" cx="${INSET[0]}" cy="${INSET[1]}" r="${INSET[2] + 3}"/>`,
    cloud: `<ellipse class="gg-find" cx="${CLOUD_A[0]}" cy="${CLOUD_A[1] - 2}" rx="38" ry="17"/><ellipse class="gg-find" cx="${CLOUD_B[0]}" cy="${CLOUD_B[1] - 2}" rx="40" ry="18"/>`,
    air: '',
  };
  // For keyboard users: one focusable mark for each store, at a point inside it.
  const SPOT = { ocean: [24, 160], glacier: [304, 58], lake: [170, 144], river: [233, 113], source: [266, 85], mouth: [64, 150], soil: [124, 154], groundwater: [200, 200], bedrock: [280, 96], pore: [300, 190], cloud: [100, 34], air: [170, 90] };

  S.geo = { land, LW, LH, PROC, PORDER, PARROW, STORE, arrowSVG, classify, surfAt, RIVER_UP, RIVER_LO, SURF, WT, LAKE, SEAF, CLOUD_A, CLOUD_B, INSET };

  /*
   * land: cfg.goal { finds: [store ids, in order] } or { name: [process ids] }; cfg.show: 'stores' | 'cycle' (look mode);
   * cfg.given: [process ids already named]; cfg.static.
   */
  S.widget('land', (host, cfg, ctx) => {
    const fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const mode = goal ? (goal.finds ? 'find' : 'name') : 'look';
    const show = mode === 'name' ? 'cycle' : mode === 'find' ? 'stores' : cfg.show || 'both';
    const procs = mode === 'name' ? PORDER.filter((p) => goal.name.includes(p) || (cfg.given || []).includes(p)) : show === 'stores' ? [] : PORDER;
    const toName = mode === 'name' ? procs.filter((p) => goal.name.includes(p)) : [];
    let frozen = fixed, k = 0, found = [], pick = null, sel = toName[0] || null, msg = '', bad = false;
    const asg = {}; (cfg.given || []).forEach((p) => { asg[p] = p; });
    const wrongSet = new Set();
    const w = el('div', 'nw fc'); host.appendChild(w);
    const ask = mode === 'find' ? el('div', 'gg-ask') : null;
    if (ask) w.appendChild(ask);
    const { svg } = stageOf(w, LW, LH, 'A schematic diagram of water on the land');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const key = show !== 'stores' ? el('div', 'gg-key') : null;
    if (key) w.appendChild(key);
    const chips = mode === 'name' ? el('div', 'fc-chips') : null;
    if (chips) w.appendChild(chips);
    const note = el('div', 'nw-note'); w.appendChild(note);
    const num = (p) => procs.indexOf(p) + 1;
    function tapStore(id) {
      if (frozen) return;
      msg = ''; bad = false;
      if (mode === 'find') {
        const want = goal.finds[k];
        if (!want) return;
        if (id === want || (want === 'groundwater' && id === 'pore')) { found.push(want); k++; pick = null; }
        else { pick = id; bad = true; msg = (goal.wrong && goal.wrong[want] && goal.wrong[want][id]) || `That is ${STORE[id].name}. ${STORE[id].def}`; }
      } else pick = id;
      paint(); ctx.changed();
    }
    function tapProc(p) {
      if (frozen && mode === 'name') return;
      if (mode === 'name') { if (!toName.includes(p)) return; sel = p; }
      else pick = 'p:' + p;
      msg = ''; bad = false; paint();
    }
    function point(ev) {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const m = svg.getScreenCTM(); if (!m) return null;
      const q = pt.matrixTransform(m.inverse()); return [q.x, q.y];
    }
    svg.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-proc]');
      if (b) { tapProc(b.dataset.proc); return; }
      const s = ev.target.closest('[data-store]');
      if (s && ev.detail === 0) { tapStore(s.dataset.store); return; }
      if (show === 'cycle') return;
      const q = point(ev); if (!q) return;
      tapStore(classify(q[0], q[1]));
    });
    svg.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const b = ev.target.closest('[data-proc]'), s = ev.target.closest('[data-store]');
      if (b) { ev.preventDefault(); tapProc(b.dataset.proc); } else if (s) { ev.preventDefault(); tapStore(s.dataset.store); }
    });
    if (key) key.addEventListener('click', (ev) => { const r = ev.target.closest('[data-row]'); if (r && !r.disabled) tapProc(r.dataset.row); });
    if (chips) chips.addEventListener('click', (ev) => {
      const c = ev.target.closest('[data-name]'); if (!c || frozen || !sel) return;
      const nm = c.dataset.name;
      Object.keys(asg).forEach((p) => { if (asg[p] === nm && toName.includes(p)) delete asg[p]; });
      asg[sel] = nm; wrongSet.delete(sel);
      const next = toName.find((p) => !asg[p]);
      sel = next || sel; msg = ''; bad = false;
      paint(); ctx.changed();
    });
    function paint() {
      let h = land({ inset: show === 'cycle' ? false : mode === 'look' ? 'magnified' : 'magnified' });
      if (show !== 'stores') {
        procs.forEach((p) => {
          const A = PARROW[p];
          h += arrowSVG(A.pts, A.v);
        });
        procs.forEach((p) => {
          const [bx, by] = PARROW[p].badge, n = num(p);
          const on = mode === 'name' ? sel === p : pick === 'p:' + p;
          const cls = on ? ' on' : mode === 'name' && wrongSet.has(p) ? ' bad' : mode === 'name' && asg[p] ? ' ok' : '';
          const canTap = mode !== 'name' || toName.includes(p);
          h += `<g class="gg-tap" data-proc="${p}"${canTap && !(frozen && mode === 'name') ? ' tabindex="0" role="button"' : ''} aria-label="Arrow ${n}${asg[p] || mode === 'look' ? `, ${PROC[p].name}` : ''}"><circle class="gg-hit" cx="${bx}" cy="${by}" r="17"/><circle class="gg-badge${cls}" cx="${bx}" cy="${by}" r="9"/><text class="gg-badget${on ? ' on' : ''}" x="${bx}" y="${by + 4}" text-anchor="middle">${n}</text></g>`;
        });
      }
      if (show !== 'cycle') {
        found.forEach((id) => { h += RING[id] || ''; });
        if (mode === 'look' && pick && !pick.startsWith('p:')) h += RING[pick] || '';
        // Keyboard marks: invisible, focusable, one for each store.
        Object.keys(SPOT).forEach((id) => { if (mode === 'find' && id === 'air') return; const [x, y] = SPOT[id]; h += `<g class="gg-tap" data-store="${id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${cap(STORE[id].name)}"><circle class="gg-hit" cx="${x}" cy="${y}" r="4"/></g>`; });
      }
      svg.innerHTML = h;
      svg.setAttribute('aria-label', mode === 'find' ? `A schematic diagram of a landscape with its water stores. ${found.length} of ${goal.finds.length} found.` : mode === 'name' ? `A schematic diagram of the hydrological cycle, with ${procs.length} numbered arrows.` : 'A schematic diagram of a landscape, with its water stores and the hydrological cycle.');
      if (ask) ask.textContent = k < goal.finds.length ? `Tap ${STORE[goal.finds[k]].name}.` : 'All found.';
      if (mode === 'find') read.innerHTML = rows([['Found', `${found.length} of ${goal.finds.length}`], ['Last found', found.length ? STORE[found[found.length - 1]].name : 'none yet', true]]);
      else if (mode === 'name') read.innerHTML = rows([['Arrow', sel ? String(num(sel)) : 'none'], ['Named', `${toName.filter((p) => asg[p]).length} of ${toName.length}`]]);
      else if (pick) { const d = pick.startsWith('p:') ? PROC[pick.slice(2)] : STORE[pick]; read.innerHTML = `<span>${cap(d.name)}</span><b class="w" style="text-align:left;white-space:normal;font-weight:500">${d.def}</b>`; }
      else read.innerHTML = rows([['Tap', show === 'cycle' ? 'a number' : 'anything', true]]);
      if (key) {
        key.innerHTML = procs.map((p) => {
          const named = mode === 'name' ? asg[p] : PROC[p].name;
          const on = mode === 'name' ? sel === p : pick === 'p:' + p;
          const lock = mode === 'name' && (!toName.includes(p) || frozen);
          return `<button class="gg-row${mode === 'name' && wrongSet.has(p) ? ' bad' : ''}" type="button" data-row="${p}" aria-pressed="${on}"${lock ? ' disabled' : ''}><span class="n">${num(p)}</span><span class="t${named ? '' : ' no'}">${named ? (mode === 'name' ? PROC[named].name : named) : 'not named yet'}</span></button>`;
        }).join('');
      }
      if (chips) {
        const names = goal.choices || toName;
        chips.innerHTML = names.map((nm) => `<button class="fc-chip" type="button" data-name="${nm}"${frozen || !sel ? ' disabled' : ''} aria-pressed="${sel && asg[sel] === nm}">${PROC[nm].name}</button>`).join('');
      }
      note.classList.toggle('bad', bad);
      note.textContent = msg || (mode === 'find' ? (k < goal.finds.length ? '' : 'Every store found.') : mode === 'name' ? (sel ? `Choose the process for arrow ${num(sel)}.` : '') : (pick ? '' : show === 'cycle' ? 'Tap a number to read its process.' : 'Tap a store or a number to read what it is.'));
    }
    paint();
    return {
      ready: () => (mode === 'find' ? k >= goal.finds.length : mode === 'name' ? toName.every((p) => asg[p]) : true),
      check() {
        if (mode === 'find') return k >= goal.finds.length ? { ok: true } : { ok: false, msg: 'Find every store first.' };
        if (mode === 'name') {
          const wrong = toName.filter((p) => asg[p] !== p);
          wrong.forEach((p) => wrongSet.add(p));
          paint();
          if (!wrong.length) return { ok: true };
          const first = wrong[0];
          return { ok: false, msg: `${wrong.length === 1 ? 'Arrow' : 'Arrows'} ${wrong.map(num).join(', ').replace(/, (\d+)$/, ' and $1')} ${wrong.length === 1 ? 'is' : 'are'} not right. ${(goal.hints && goal.hints[first]) || `Look at arrow ${num(first)}: where does the water start, and where does it go?`}` };
        }
        return { ok: true };
      },
      retry() { frozen = false; if (mode === 'name') { toName.forEach((p) => { if (wrongSet.has(p)) delete asg[p]; }); sel = toName.find((p) => !asg[p]) || toName[0]; } if (mode === 'find') pick = null; msg = ''; bad = false; paint(); },
      reveal() { if (mode === 'find') { found = goal.finds.slice(); k = found.length; } if (mode === 'name') { toName.forEach((p) => { asg[p] = p; }); wrongSet.clear(); } msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- stores: all of Earth's water, as 100 litres ---------- */
  // Shares are estimates, rounded (see the header).
  const LEVELS = [
    { title: 'All the water on Earth, as a tank of 100 litres', total: '100 litres', parts: [
      { id: 'salt', s: 'Salt water', name: 'Salt water: oceans and seas', amt: '97.5 litres', pc: 97.5 },
      { id: 'fresh', s: 'Freshwater', name: 'Freshwater', amt: '2.5 litres', pc: 2.5, zoom: 1 },
    ] },
    { title: 'The 2.5 litres of freshwater', total: '2.5 litres', parts: [
      { id: 'ice', s: 'Ice', name: 'Ice: glaciers, ice sheets and snow', amt: 'about 1.7 litres', pc: 69 },
      { id: 'gw', s: 'Groundwater', name: 'Groundwater', amt: 'about 0.75 litres', pc: 30 },
      { id: 'rest', s: 'Everything else', name: 'Lakes, swamps, rivers, soil, the air, living things and ice in the ground', amt: 'about 30 ml', pc: 1, zoom: 2 },
    ] },
    { title: 'Of that, the liquid freshwater on the surface', total: 'about 7.5 ml, a teaspoon and a half', parts: [
      { id: 'lakes', s: 'Lakes', name: 'Lakes', amt: 'about 6.5 ml', pc: 87 },
      { id: 'swamps', s: 'Swamps', name: 'Swamps', amt: 'about 0.8 ml', pc: 11 },
      { id: 'rivers', s: 'Rivers', name: 'Rivers', amt: 'about 0.15 ml, three drops', pc: 2 },
    ] },
  ];
  const PFILL = { salt: 'color-mix(in srgb,#4A7FA8 34%,var(--paper))', fresh: 'color-mix(in srgb,#4A7FA8 72%,var(--paper))', ice: 'color-mix(in srgb,#9CC3DC 42%,var(--paper))', gw: 'color-mix(in srgb,#4A7FA8 22%,color-mix(in srgb,var(--ink) 14%,var(--paper)))', rest: 'color-mix(in srgb,#4A7FA8 72%,var(--paper))', lakes: 'color-mix(in srgb,#4A7FA8 45%,var(--paper))', swamps: 'color-mix(in srgb,var(--biology,#62723C) 40%,var(--paper))', rivers: '#4A7FA8' };
  S.widget('stores', (host, cfg, ctx) => {
    const W = 340, H = 196, fixed = !!cfg.static;
    let lv = cfg.level || 0, pick = null, frozen = fixed;
    const deepest = { v: lv };
    const w = el('div', 'nw fc'); host.appendChild(w);
    const head = el('div', 'gg-lv'); w.appendChild(head);
    const { svg } = stageOf(w, W, H, 'Earth’s water shared out by store');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const bt = el('div', 'fc-btns', '<button class="btn quiet small" type="button" data-z="-1">Zoom out</button><button class="btn small" type="button" data-z="1">Zoom in</button>'); w.appendChild(bt);
    const note = el('div', 'nw-note'); w.appendChild(note);
    bt.addEventListener('click', (ev) => { const b = ev.target.closest('[data-z]'); if (!b || b.disabled || frozen) return; lv = Math.max(0, Math.min(2, lv + +b.dataset.z)); deepest.v = Math.max(deepest.v, lv); pick = null; paint(); ctx.changed(); });
    svg.addEventListener('click', (ev) => { const g = ev.target.closest('[data-part]'); if (g) { pick = g.dataset.part; paint(); } });
    svg.addEventListener('keydown', (ev) => { const g = ev.target.closest('[data-part]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick = g.dataset.part; paint(); } });
    function paint() {
      const L = LEVELS[lv];
      head.textContent = L.title;
      // A stacked bar, 300 wide, each part at least 6 wide so it can be seen, with its share written under it.
      const X0 = 20, BW = 300, Y = 26, BH = 56;
      const minW = 7;
      let small = 0, bigSum = 0; L.parts.forEach((p) => { if (p.pc / 100 * BW < minW) small += minW; else bigSum += p.pc; });
      let x = X0, h = '';
      const lab = [];
      L.parts.forEach((p, i) => {
        const wd = p.pc / 100 * BW < minW ? minW : (p.pc / bigSum) * (BW - small);
        const on = pick === p.id;
        h += `<g class="gg-tap" data-part="${p.id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${p.name}: ${p.amt}"><rect x="${f(x)}" y="${Y}" width="${f(wd)}" height="${BH}" style="fill:${PFILL[p.id]};stroke:var(--ink);stroke-width:${on ? 2.6 : 1.2}"/>${p.zoom ? `<rect x="${f(x - 3)}" y="${Y - 3}" width="${f(wd + 6)}" height="${BH + 6}" class="gg-find"/>` : ''}</g>`;
        lab.push([x + wd / 2, p, i, wd]);
        x += wd;
      });
      // Labels under the bar, each on its own line, with a leader to its part.
      lab.forEach(([cx, p, i]) => {
        const ly = Y + BH + 26 + i * 37;
        h += `<path class="gg-lead" d="M${f(cx)} ${Y + BH}V${ly - 14}"/>`;
        const anchor = cx < 120 ? 'start' : cx > 220 ? 'end' : 'middle';
        const tx = anchor === 'start' ? Math.max(4, cx - 6) : anchor === 'end' ? Math.min(W - 4, cx + 6) : cx;
        h += `<text class="key" x="${f(tx)}" y="${ly}" text-anchor="${anchor}">${p.s}</text><text class="halo" x="${f(tx)}" y="${ly + 17}" text-anchor="${anchor}">${p.pc}%, ${p.amt}</text>`;
      });
      h += `<text class="halo" x="${X0}" y="16">${L.total}</text>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${Y + BH + 26 + (L.parts.length - 1) * 37 + 26}`);
      svg.innerHTML = h;
      const P = pick ? L.parts.find((p) => p.id === pick) : null;
      read.innerHTML = P ? `<span>${P.name}</span><b>${P.amt}</b>` : rows([['Tap a part', 'to read it', true]]);
      bt.querySelector('[data-z="-1"]').disabled = frozen || lv === 0;
      bt.querySelector('[data-z="1"]').disabled = frozen || lv === 2;
      bt.querySelector('[data-z="1"]').textContent = lv === 0 ? 'Zoom into the freshwater' : lv === 1 ? 'Zoom into lakes, swamps and rivers' : 'Zoom in';
      note.textContent = lv === 0 ? 'The ringed part is the freshwater. Zoom in to share it out.' : lv === 1 ? 'Most freshwater is frozen or underground. The ringed part holds the rest.' : 'A teaspoon and a half in every 100 litres, and the rivers about three drops. The rest of the 30 ml is in the soil, the air and living things, or frozen in the ground.';
    }
    paint();
    return {
      ready: () => !cfg.goal || deepest.v >= (cfg.goal.level || 0),
      check: () => (!cfg.goal || deepest.v >= (cfg.goal.level || 0) ? { ok: true } : { ok: false, msg: 'Zoom in further first.' }),
      retry() { frozen = false; paint(); },
      reveal() { lv = cfg.goal ? cfg.goal.level || 0 : lv; deepest.v = Math.max(deepest.v, lv); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- budget: a catchment's water budget ---------- */
  // An imagined catchment with a wet season and a dry season, in mm of water spread over the whole catchment. The numbers are
  // illustrative, chosen so that the pattern is clear (see the topic file).
  const MON = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const YEARS = {
    usual: { rain: [220, 160, 120, 80, 50, 30, 20, 30, 60, 120, 200, 250], out: [120, 115, 115, 110, 105, 100, 95, 95, 100, 105, 115, 120] },
    dry: { rain: [200, 140, 90, 50, 30, 15, 10, 15, 40, 80, 180, 240], out: [120, 115, 110, 100, 95, 85, 80, 80, 85, 95, 110, 120] },
  };
  const B_START = 300, B_LOW = 100;
  /** The year's figures: rain, out, net change and the storage at the end of each month. */
  function yearOf(id) {
    const Y = YEARS[id] || YEARS.usual;
    let s = B_START;
    const net = Y.rain.map((r, i) => r - Y.out[i]);
    const store = net.map((n) => (s += n));
    return { rain: Y.rain, out: Y.out, net, store };
  }
  const sgn = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
  S.css('geog-budget', `
.gg-in{fill:color-mix(in srgb,#4A7FA8 50%,var(--paper));stroke:var(--ink);stroke-width:1}
.gg-in.plus{fill:color-mix(in srgb,#4A7FA8 78%,var(--paper))}
.gg-in.minus{fill:color-mix(in srgb,#C08A3E 40%,var(--paper))}
.gg-out{fill:var(--ink);stroke:var(--paper);stroke-width:1.4}
.gg-outl{fill:none;stroke:var(--ink);stroke-width:1.3}
.gg-st{fill:none;stroke:#4A7FA8;stroke-width:2.4;stroke-linejoin:round}
.gg-stp{fill:var(--paper);stroke:#4A7FA8;stroke-width:1.6}
.gg-low{stroke:var(--shu);stroke-width:1.3;stroke-dasharray:5 4}
.gg-ax{stroke:var(--line2);stroke-width:1}
.gg-col{fill:transparent}
.gg-col.on{fill:var(--subj);opacity:.12}
.gg-mk{fill:var(--subj);stroke:none}
.gg-mk.bad{fill:var(--shu)}
.gg-catch{fill:color-mix(in srgb,#8B6B47 16%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-dasharray:6 4}
.gg-tank{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.gg-tankw{fill:color-mix(in srgb,#4A7FA8 45%,var(--paper))}
.gg-thick{fill:none;stroke:var(--ink);stroke-linecap:round}
.gg-flood{fill:color-mix(in srgb,#4A7FA8 42%,var(--paper));stroke:#4A7FA8;stroke-width:1.2}
.gg-conc{fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.gg-field{fill:color-mix(in srgb,#8B6B47 34%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.gg-tap:focus-visible .gg-hit{stroke:var(--subj);stroke-width:2.4}
.gg-roof{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.gg-forest{fill:color-mix(in srgb,#8B6B47 26%,var(--paper));stroke:var(--ink);stroke-width:1.2}
`);
  /*
   * budget: cfg.mode 'month' (one month on a schematic catchment: a rain stepper, fixed outputs cfg.et and cfg.river, and the
   * storage) with goal { net: number }; or 'year' (cfg.year 'usual' | 'dry': rain and outputs month by month, and the storage)
   * with goal { pick: 'deficit' | 'surplus' | 'low' } (tap every such month). cfg.shade colours surplus and deficit months
   * when there is no goal; cfg.choose adds chips to switch between the two years.
   */
  S.widget('budget', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    let frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    if ((cfg.mode || 'year') === 'month') return monthMode();
    return yearMode();

    function monthMode() {
      const et = cfg.et == null ? 50 : cfg.et, rv = cfg.river == null ? 70 : cfg.river;
      let rain = cfg.rain == null ? 60 : cfg.rain;
      const { svg } = stageOf(w, 340, 236, 'A schematic diagram of a catchment, with the water coming in and going out');
      const read = el('div', 'fc-read'); w.appendChild(read);
      const st = S.fc.stepper(w, { label: 'Rain this month', fmt: (v) => `${v} mm`, min: 0, max: 300, step: 10, value: rain, minus: 'Less rain', plus: 'More rain', onChange: (v) => { rain = v; paint(); ctx.changed(); } });
      if (fixed) { st.lock(true); const sb = w.querySelector('.fc-step'); if (sb) sb.style.display = 'none'; }
      const note = el('div', 'nw-note'); w.appendChild(note);
      const thick = (v) => f(1.4 + v / 40);
      function paint() {
        const net = rain - et - rv;
        let h = '<rect class="gg-sky" width="340" height="236"/>';
        h += '<path class="gg-catch" d="M70 66C100 34 200 30 250 62C282 86 280 150 220 178C190 192 166 198 156 208H146C128 198 96 184 70 162C46 140 44 96 70 66Z"/>';
        h += '<path class="gg-river" style="stroke-width:2.4" d="M151 208C156 186 148 164 156 144C164 122 150 100 166 74M100 96C118 108 136 116 154 128M236 86C212 104 190 120 160 140M86 150C108 160 130 170 152 178"/>';
        // Input: rain from a cloud.
        h += K.cloud(70, 24, 0.8, true) + (rain ? K.rain(52, 88, 34, 58, 0.3, Math.max(2, Math.round(rain / 30)), 1) : '');
        h += `<path class="gg-thick" style="stroke-width:${thick(rain)}" d="M101.6 42L108 84"/><path class="gg-arrowh" d="M101.4 80L108.5 92L114.2 79Z"/>`;
        h += `<text class="key" x="120" y="30">in: ${rain} mm</text>`;
        // Output: evaporation and transpiration.
        h += K.vapour(214, 100, 52, 0, 1, 3);
        h += `<path class="gg-thick" style="stroke-width:${thick(et)};stroke-dasharray:2 5" d="M232 104L246 46"/><path class="gg-arrowh" d="M240.6 48L248.3 36L252.4 50.6Z"/>`;
        h += `<text class="key" x="262" y="36">out: ${et} mm</text>`;
        // Output: the river flowing out.
        h += `<path class="gg-thick" style="stroke-width:${thick(rv)}" d="M151 204V222"/><path class="gg-arrowh" d="M144 219L151 232L158 219Z"/>`;
        h += `<text class="key" x="164" y="226">out: ${rv} mm</text>`;
        h += `<text class="halo" x="114" y="122" text-anchor="middle" style="font-style:italic">the catchment</text>`;
        // Storage: a gauge on the right, from a start level, rising or falling by the net change.
        const top = 74, bot = 194, sc = 120 / 400, lv0 = 200, lv = Math.max(0, Math.min(400, lv0 + net));
        h += `<rect class="gg-tank" x="292" y="${top}" width="32" height="${bot - top}" rx="3"/>`;
        h += `<rect class="gg-tankw" x="293.5" y="${f(bot - lv * sc)}" width="29" height="${f(lv * sc - 1.5)}"/>`;
        h += `<path class="gg-low" style="stroke:var(--ink3)" d="M286 ${f(bot - lv0 * sc)}H330"/>`;
        h += `<text class="halo" x="308" y="212" text-anchor="middle">storage</text><text class="key" x="308" y="64" text-anchor="middle">${sgn(net)} mm</text>`;
        svg.innerHTML = h;
        read.innerHTML = rows([['Rain, in', `${rain} mm`], ['Evaporation and transpiration, out', `${et} mm`], ['River flow, out', `${rv} mm`], ['Net change in storage', `${sgn(net)} mm`, true]]);
        note.classList.remove('bad');
        note.textContent = net > 0 ? 'More comes in than goes out: a surplus, so the storage rises.' : net < 0 ? 'More goes out than comes in: a deficit, so the storage falls.' : 'In and out are equal: the storage stays the same.';
      }
      paint();
      return {
        ready: () => true,
        check() {
          if (!goal || goal.net == null) return { ok: true };
          const net = rain - et - rv;
          if (net === goal.net) return { ok: true };
          return { ok: false, msg: `The storage ${net > goal.net ? 'still rises' : 'falls'} by ${Math.abs(net - goal.net)} mm. The rain in must equal everything that goes out: ${et} + ${rv}.` };
        },
        retry() { frozen = false; st.lock(false); paint(); },
        reveal() { rain = goal && goal.net != null ? et + rv + goal.net : rain; st.set(rain); paint(); },
        lock(on) { frozen = on || fixed; st.lock(frozen); },
        destroy() {},
      };
    }

    function yearMode() {
      let yid = cfg.year === 'dry' ? 'dry' : 'usual', Y = yearOf(yid);
      const pickMode = goal && goal.pick;
      const want = new Set();
      if (pickMode) Y.net.forEach((n, i) => { if ((goal.pick === 'deficit' && n < 0) || (goal.pick === 'surplus' && n > 0) || (goal.pick === 'low' && Y.store[i] < B_LOW)) want.add(i); });
      const marked = new Set(), wrong = new Set();
      let sel = cfg.month == null ? null : cfg.month;
      const shade = !pickMode && cfg.shade !== false;
      const { svg } = stageOf(w, 340, 262, cfg.year === 'dry' ? 'Water in and out of the catchment each month in a dry year, and its storage' : 'Water in and out of the catchment each month, and its storage');
      const read = el('div', 'fc-read'); w.appendChild(read);
      const note = el('div', 'nw-note'); w.appendChild(note);
      // Free play may switch between the two years.
      const yc = !pickMode && cfg.choose ? el('div', 'fc-chips') : null;
      if (yc) {
        w.insertBefore(yc, note);
        yc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-year]'); if (!b || frozen) return; yid = b.dataset.year; Y = yearOf(yid); paint(); ctx.changed(); });
      }
      const X0 = 44, CW = 24, Y0 = 130, YS = 104 / 300, SY0 = 248, SS = 64 / 500;
      const cx = (i) => X0 + CW * i + CW / 2;
      function tap(i) {
        if (frozen) return;
        sel = i;
        if (pickMode) { if (marked.has(i)) marked.delete(i); else marked.add(i); wrong.delete(i); }
        paint(); ctx.changed();
      }
      svg.addEventListener('click', (ev) => { const g = ev.target.closest('[data-m]'); if (g) tap(+g.dataset.m); });
      svg.addEventListener('keydown', (ev) => { const g = ev.target.closest('[data-m]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); const i = +g.dataset.m; tap(i); const n = svg.querySelector(`[data-m="${i}"]`); if (n) n.focus(); } });
      function paint() {
        let h = '<rect class="gg-sky" width="340" height="262"/>';
        h += `<text class="halo" x="4" y="12">Rain in (bars) and water out (dots), mm</text>`;
        [0, 100, 200, 300].forEach((v) => { const y = f(Y0 - v * YS); h += `<path class="gg-ax" d="M${X0} ${y}H${X0 + CW * 12}"/><text class="num" x="${X0 - 5}" y="${f(+y + 4)}" text-anchor="end">${v}</text>`; });
        for (let i = 0; i < 12; i++) {
          const on = sel === i || marked.has(i);
          h += `<rect class="gg-col${on ? ' on' : ''}" x="${X0 + CW * i}" y="16" width="${CW}" height="${SY0 - 10}"/>`;
          const r = Y.rain[i], cls = shade ? (Y.net[i] > 0 ? ' plus' : Y.net[i] < 0 ? ' minus' : '') : '';
          h += `<rect class="gg-in${cls}" x="${f(cx(i) - 7)}" y="${f(Y0 - r * YS)}" width="14" height="${f(r * YS)}"/>`;
        }
        h += `<path class="gg-outl" d="${Y.out.map((o, i) => `${i ? 'L' : 'M'}${f(cx(i))} ${f(Y0 - o * YS)}`).join('')}"/>`;
        Y.out.forEach((o, i) => { h += `<circle class="gg-out" cx="${f(cx(i))}" cy="${f(Y0 - o * YS)}" r="3.6"/>`; });
        MON.forEach((m, i) => { h += `<text class="${marked.has(i) || sel === i ? 'key' : 'num'}" x="${f(cx(i))}" y="145" text-anchor="middle">${m}</text>`; if (marked.has(i)) h += `<circle class="gg-mk${wrong.has(i) ? ' bad' : ''}" cx="${f(cx(i))}" cy="153" r="3"/>`; });
        // Storage at the end of each month.
        h += `<text class="halo" x="4" y="172">Storage at the end of each month, mm</text>`;
        [0, 250, 500].forEach((v) => { const y = f(SY0 - v * SS); h += `<path class="gg-ax" d="M${X0} ${y}H${X0 + CW * 12}"/><text class="num" x="${X0 - 5}" y="${f(+y + 4)}" text-anchor="end">${v}</text>`; });
        h += `<path class="gg-low" d="M${X0} ${f(SY0 - B_LOW * SS)}H${X0 + CW * 12}"/><text class="halo" x="${X0 + 4}" y="${f(SY0 - B_LOW * SS - 4)}" style="fill:var(--shu)">low</text>`;
        const pts = [[X0, B_START], ...Y.store.map((s, i) => [X0 + CW * (i + 1), s])];
        h += `<path class="gg-st" d="${pts.map(([x, s], i) => `${i ? 'L' : 'M'}${f(x)} ${f(SY0 - Math.max(0, s) * SS)}`).join('')}"/>`;
        pts.slice(1).forEach(([x, s]) => { h += `<circle class="gg-stp" cx="${f(x)}" cy="${f(SY0 - Math.max(0, s) * SS)}" r="2.6"/>`; });
        for (let i = 0; i < 12; i++) h += `<g class="gg-tap" data-m="${i}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${MONTH[i]}${pickMode ? (marked.has(i) ? ', marked' : '') : ''}"><rect class="gg-hit" x="${X0 + CW * i}" y="16" width="${CW}" height="${SY0 - 10}"/></g>`;
        svg.innerHTML = h;
        svg.setAttribute('aria-label', yid === 'dry' ? 'Water in and out of the catchment each month in a dry year, and its storage' : 'Water in and out of the catchment each month, and its storage');
        if (yc) yc.innerHTML = [['usual', 'A usual year'], ['dry', 'A dry year']].map(([k, t]) => `<button class="fc-chip" type="button" data-year="${k}" aria-pressed="${k === yid}"${frozen ? ' disabled' : ''}>${t}</button>`).join('');
        if (sel == null) read.innerHTML = rows([['Tap a month', 'to read it', true]]);
        else {
          const r = Y.rain[sel], o = Y.out[sel], n = Y.net[sel];
          read.innerHTML = rows(pickMode
            ? [['Month', MONTH[sel]], ['Rain in', `${r} mm`], ['Water out', `${o} mm`], ['Storage at its end', `${Y.store[sel]} mm`, true]]
            : [['Month', MONTH[sel]], ['Rain in', `${r} mm`], ['Water out', `${o} mm`], ['Net change', `${sgn(n)} mm, ${n > 0 ? 'a surplus' : n < 0 ? 'a deficit' : 'neither'}`], ['Storage at its end', `${Y.store[sel]} mm`, true]]);
        }
        note.classList.remove('bad');
        note.textContent = pickMode ? `${marked.size} ${marked.size === 1 ? 'month' : 'months'} marked. Tap a month again to unmark it.` : shade ? 'Dark bars: a surplus. Pale bars: a deficit. The dashed line is where wells and streams run low.' : 'The dashed line is where wells and streams run low.';
      }
      paint();
      const what = { deficit: 'Compare each bar with its dot: is more going out than coming in?', surplus: 'Compare each bar with its dot: is more coming in than going out?', low: 'Look at the storage line: which month ends below the dashed line?' };
      return {
        ready: () => !pickMode || marked.size > 0,
        check() {
          if (!pickMode) return { ok: true };
          const extra = [...marked].filter((i) => !want.has(i)), miss = [...want].filter((i) => !marked.has(i));
          extra.forEach((i) => wrong.add(i));
          paint();
          if (!extra.length && !miss.length) return { ok: true };
          const parts = [];
          if (extra.length) parts.push(`${extra.length === 1 ? '1 month you marked does' : `${extra.length} months you marked do`} not belong`);
          if (miss.length) parts.push(`${miss.length === 1 ? '1 month is' : `${miss.length} months are`} missing`);
          return { ok: false, msg: `${cap(parts.join(', and '))}. ${what[goal.pick]}` };
        },
        retry() { frozen = false; wrong.forEach((i) => marked.delete(i)); wrong.clear(); paint(); },
        reveal() { marked.clear(); want.forEach((i) => marked.add(i)); wrong.clear(); paint(); },
        lock(on) { frozen = on || fixed; paint(); },
        destroy() {},
      };
    }
  });

  /* ---------- storm: one hour of rain on different ground ---------- */
  // Illustrative: the share of the rain that runs off at once is 0.15 on forest, 0.4 on farmland and 0.85 on concrete, and the
  // river rises 1.15 px for each mm that runs off; it leaves its banks above about 30 mm (see the topic file).
  const RAINS = { light: ['Light rain', 10], heavy: ['Heavy rain', 40], vheavy: ['Very heavy rain', 80] };
  const GROUNDS = { forest: ['Forest', 0.15], farm: ['Farmland', 0.4], concrete: ['Concrete', 0.85] };
  /** A small house on the floodplain, its foot at x, y. */
  const house = (x, y) => `<rect class="gg-blk" x="${x - 9}" y="${y - 14}" width="18" height="14"/><path class="gg-roof" d="M${x - 12} ${y - 13}L${x} ${y - 23}L${x + 12} ${y - 13}Z"/><rect class="gg-win" x="${x - 3}" y="${y - 9}" width="6" height="9"/>`;
  S.widget('storm', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    let frozen = fixed, rain = cfg.rain || (goal && goal.rain) || 'light', ground = cfg.ground || 'farm', msg = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, 340, 210, 'A river and a town after an hour of rain');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const rc = el('div', 'fc-chips'); w.appendChild(rc);
    const gc = el('div', 'fc-chips'); w.appendChild(gc);
    const note = el('div', 'nw-note'); w.appendChild(note);
    const runoff = () => Math.round(RAINS[rain][1] * GROUNDS[ground][1]);
    const floods = () => runoff() > 30;
    rc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-rain]'); if (!b || frozen) return; rain = b.dataset.rain; paint(); ctx.changed(); });
    gc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-ground]'); if (!b || frozen) return; ground = b.dataset.ground; paint(); ctx.changed(); });
    function paint() {
      const R = runoff(), lvl = 6 + R * 1.15, bank = 150, bed = 190, wy = f(bed - lvl), over = lvl > bed - bank;
      let h = '<rect class="gg-sky" width="340" height="210"/>';
      h += K.cloud(70, 22, 1, true) + K.cloud(250, 20, 0.9, true);
      const n = { light: 4, heavy: 9, vheavy: 15 }[rain];
      h += K.rain(20, 320, 34, 96, 0.35, n, 1);
      // The slope of the catchment on the left, the channel, the floodplain and the town on the right.
      const gcls = { forest: 'gg-forest', farm: 'gg-field', concrete: 'gg-conc' }[ground];
      h += `<path class="${gcls}" d="M-2 212V84L136 150L142 150L152 ${bed}H190L198 150H272L342 112V212Z"/>`;
      if (ground === 'forest') [[18, 94], [44, 106], [70, 118], [96, 130], [120, 142]].forEach(([x, y]) => { h += K.shrub(x, y, 0.85); });
      if (ground === 'farm') h += `<path class="gg-rice" d="${[14, 34, 54, 74, 94, 114].map((x) => { const y = 84 + (x / 138) * 66; return `M${x} ${f(y)}v-7M${x + 4} ${f(y + 2)}v-6`; }).join('')}"/>`;
      if (ground === 'concrete') h += K.blocks(20, 100, 2, 0) + K.blocks(76, 126, 1, 0);
      // The town on the floodplain.
      h += house(214, 150) + house(238, 150) + K.blocks(254, 150, 1, 0);
      // The water: in the channel, or over the banks onto the floodplain.
      if (!over) h += `<path class="gg-lake" d="M${f(152 - (lvl / 40) * 10)} ${wy}H${f(190 + (lvl / 40) * 8)}L190 ${bed}H152Z"/>`;
      else {
        const top = f(bank - Math.min(16, lvl - (bed - bank)));
        h += `<path class="gg-flood" d="M${f(136 - (bank - top) * 2.1)} ${top}H${f(272 + (bank - top) * 1)}L272 150H198L190 ${bed}H152L142 150H136Z"/>`;
      }
      h += `<text class="halo" x="171" y="204" text-anchor="middle">the river</text><text class="halo" x="240" y="104" text-anchor="middle">the town</text>`;
      svg.innerHTML = h;
      read.innerHTML = rows([['Rain in an hour', `${RAINS[rain][1]} mm`], ['Runs off at once', `${R} mm`], ['The river', over ? 'over its banks' : 'within its banks', true]]);
      rc.innerHTML = Object.keys(RAINS).map((k) => `<button class="fc-chip" type="button" data-rain="${k}" aria-pressed="${k === rain}"${frozen ? ' disabled' : ''}>${RAINS[k][0]}</button>`).join('');
      gc.innerHTML = Object.keys(GROUNDS).map((k) => `<button class="fc-chip" type="button" data-ground="${k}" aria-pressed="${k === ground}"${frozen ? ' disabled' : ''}>${GROUNDS[k][0]}</button>`).join('');
      note.classList.toggle('bad', !!msg);
      note.textContent = msg || (over ? 'More water arrives than the channel can carry, so it spills onto the floodplain: a flood.' : 'The channel carries all the water that runs off.');
      msg = '';
    }
    paint();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        if (goal.rain && rain !== goal.rain) return { ok: false, msg: `Set the rain to ${RAINS[goal.rain][0].toLowerCase()} first.` };
        if (goal.flood != null && floods() !== goal.flood) return { ok: false, msg: goal.flood ? 'The river is still within its banks. Which ground lets the least water soak in?' : 'The river is over its banks. Which ground lets the most water soak in?' };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal) { if (goal.rain) rain = goal.rain; const g = Object.keys(GROUNDS).find((k) => { const was = ground; ground = k; const okk = goal.flood == null || floods() === goal.flood; ground = was; return okk; }); if (g) ground = g; } paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- riverlife: a river ecosystem in cross section ---------- */
  S.css('geog-life', `
.gg-kit .ink{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.gg-kit .thin{fill:none;stroke:var(--ink2);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.gg-kit .pap{fill:var(--paper);stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.gg-kit .subs{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.gg-kit .sub{fill:var(--subj);stroke:var(--ink);stroke-width:1.2}
.gg-kit .leaf{fill:color-mix(in srgb,var(--biology,#62723C) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.gg-kit .dark{fill:color-mix(in srgb,var(--ink) 55%,var(--paper))}
.gg-kit .pt{fill:var(--ink)}
.gg-bank{fill:color-mix(in srgb,#8B6B47 28%,var(--paper));stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.gg-water{fill:color-mix(in srgb,#4A7FA8 28%,var(--paper))}
.gg-surf{fill:none;stroke:#4A7FA8;stroke-width:1.6;stroke-linecap:round}
.gg-silt{fill:none;stroke:color-mix(in srgb,#8B6B47 80%,var(--ink));stroke-width:3.4;stroke-linecap:round}
.gg-weed{fill:none;stroke:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink));stroke-width:1.8;stroke-linecap:round}
.gg-stone{fill:color-mix(in srgb,var(--ink) 22%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.gg-larva{fill:color-mix(in srgb,#C08A3E 60%,var(--paper));stroke:var(--ink);stroke-width:.9}
.gg-dleaf{fill:color-mix(in srgb,#B8892E 50%,var(--paper));stroke:var(--ink);stroke-width:1}
.gg-root{fill:none;stroke:color-mix(in srgb,var(--ink) 55%,var(--paper));stroke-width:1.1;stroke-linecap:round}
.gg-egg{fill:color-mix(in srgb,#E0A93B 60%,var(--paper));stroke:var(--ink);stroke-width:.6}
.gg-ring{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
.gg-pipe{fill:none;stroke:var(--ink2);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.gg-kayak{fill:color-mix(in srgb,#C08A3E 55%,var(--paper));stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.gg-cow{fill:var(--paper);stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.gg-patch{fill:color-mix(in srgb,var(--ink) 55%,var(--paper))}
.gg-tag{font:600 11px var(--text);fill:var(--ink)}
`);
  // The valley in cross section: a floodplain either side, the banks, and the channel's bed from x 116 to 224.
  const RW = 340, RH = 212;
  const BANK_L = [[-2, 96], [20, 108], [94, 118], [116, 170]], BANK_R = [[224, 170], [246, 118], [318, 110], [342, 96]];
  const bedY = (x) => { const u = c01((x - 116) / 108); return 170 + 72 * u * (1 - u); };
  const groundAt = (x) => (x < 116 ? yAt(BANK_L, x) : x <= 224 ? bedY(x) : yAt(BANK_R, x));
  const GROUND = `M-2 96L20 108L94 118L116 170Q170 206 224 170L246 118L318 110L342 96V${RH + 2}H-2Z`;
  const RLEV = {
    low: { name: 'Low water', y: 172, note: 'A long dry spell. The river shrinks to shallow, slow pools; still water warms in the sun and mixes little with the air, so it holds less oxygen, and the fish crowd into what is left.' },
    usual: { name: 'Usual flow', y: 132, note: 'The river flows within its banks: moving water, shaded and cool, with oxygen and minerals dissolved in it all year round.' },
    flood: { name: 'In flood', y: 100, note: 'The river spreads over its floodplain. Fish swim into the flooded shallows to feed and lay their eggs, and as the water falls it leaves silt rich in nutrients on the land.' },
  };
  const RLORDER = ['low', 'usual', 'flood'];
  /** Where the water at level y meets the ground, either side of the channel. */
  function shoreX(y) {
    let a = 170, b = 170;
    while (a > -2 && groundAt(a) > y) a -= 0.5;
    while (b < 342 && groundAt(b) > y) b += 0.5;
    return [a, b];
  }
  const FISH = {
    low: [[150, 178, 0.65, 1], [166, 175, 0.6, -1], [192, 176, 0.65, -1]],
    usual: [[150, 150, 0.9, 1], [190, 156, 0.85, -1]],
    flood: [[166, 146, 0.9, 1], [46, 105, 0.6, 1], [296, 106, 0.6, -1]],
  };
  const PART = {
    water: { name: 'the flowing water', def: 'Moving water mixes with the air at its surface, so oxygen dissolves in it, and it carries dissolved minerals downstream. Everything living in the river takes in one or both.' },
    plants: { name: 'water plants and algae', def: 'The producers. They make food by photosynthesis, using light, carbon dioxide and the minerals dissolved in the water, and by day they give out oxygen into it. They also shelter small animals.' },
    leaves: { name: 'fallen leaves', def: 'Food from the land. Leaves from the trees on the banks fall in, are softened by bacteria and fungi, and are eaten by insect larvae.' },
    larvae: { name: 'insect larvae', def: 'The young of insects such as mayflies, living under the stones. They eat algae and dead leaves, the current brings them food and oxygen, and fish eat them.' },
    fish: { name: 'fish', def: 'Fish take in oxygen dissolved in the water through their gills, and eat insect larvae. Many lay their eggs in shallow water when the river floods.',
      low: 'Fish take in oxygen dissolved in the water through their gills. Here they are crowded into a shallow pool, where the warm, still water holds less oxygen, and herons and kingfishers catch them easily.',
      flood: 'Fish take in oxygen dissolved in the water through their gills. In a flood many swim out into the flooded shallows over the floodplain to feed and lay their eggs.' },
    bird: { name: 'a kingfisher', def: 'A predator that lives on land but dives into the river for fish. The river’s food chain reaches beyond the water.' },
    trees: { name: 'trees on the banks', def: 'Their roots hold the soil of the banks together, their shade keeps the water cool, and their leaves fall in as food. Cool water holds more oxygen than warm water.' },
    plain: { name: 'the floodplain', def: 'The flat land beside the river, which the river covers when it floods. Each flood leaves a layer of silt rich in nutrients, so its soil is fertile.',
      flood: 'The flat land beside the river, now under the flood. As the water falls it will leave a layer of silt rich in nutrients, so the soil of a floodplain is fertile.' },
  };
  const partDef = (id, lv) => PART[id][lv] || PART[id].def;
  // Tap areas for each part (fish depend on the level); keyboard marks sit at the first.
  const HITS = {
    trees: [[72, 76, 22], [268, 76, 22]], bird: [[234, 90, 13]], plants: [[136, 166, 14]], larvae: [[181, 185, 10]], leaves: [[206, 178, 12]],
  };
  S.widget('riverlife', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    const finds = goal && goal.finds ? goal.finds : [];
    let frozen = fixed, level = cfg.level || 'usual', pick = null, k = 0, msg = '', bad = false;
    const found = [];
    const w = el('div', 'nw fc'); host.appendChild(w);
    const ask = goal ? el('div', 'gg-ask') : null;
    if (ask) w.appendChild(ask);
    const { svg } = stageOf(w, RW, RH, 'A river and its banks in cross section, with what lives in and beside it');
    svg.classList.add('gg-kit');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const chips = el('div', 'fc-chips'); w.appendChild(chips);
    if (fixed || cfg.chips === false) chips.style.display = 'none';
    const note = el('div', 'nw-note'); w.appendChild(note);
    const levelOk = () => !goal || !goal.level || level === goal.level;
    function hitsOf(id) {
      if (id === 'fish') return FISH[level].map(([x, y]) => [x, y, 11]);
      if (id === 'water') return [level === 'low' ? [218, 173, 4] : level === 'flood' ? [112, 108, 4] : [214, 142, 4]];
      if (id === 'plain') return [[40, 118, 4]];
      return HITS[id];
    }
    function classify(x, y) {
      for (const id of ['bird', 'trees', 'fish', 'plants', 'larvae', 'leaves']) if (hitsOf(id).some(([hx, hy, r]) => Math.hypot(x - hx, y - hy) <= Math.max(r, 11))) return id;
      const g = groundAt(x), L = RLEV[level].y;
      if (y > L && y < g) return 'water';
      if ((x < 100 || x > 240) && y >= g - 4 && y < g + 22) return 'plain';
      return null;
    }
    function tap(id) {
      if (frozen || !id) return;
      msg = ''; bad = false; pick = id;
      if (finds.length && k < finds.length && levelOk()) {
        const want = finds[k];
        if (id === want.id) { found.push(id); k++; }
        else { bad = true; msg = (want.wrong && want.wrong[id]) || `That is ${PART[id].name}. ${want.hint || 'Read the question again.'}`; }
      }
      paint(); ctx.changed();
    }
    function point(ev) {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const m = svg.getScreenCTM(); if (!m) return null;
      const q = pt.matrixTransform(m.inverse()); return [q.x, q.y];
    }
    svg.addEventListener('click', (ev) => {
      const g = ev.target.closest('[data-part]');
      if (g) { tap(g.dataset.part); return; }
      const q = point(ev); if (q) tap(classify(q[0], q[1]));
    });
    svg.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const g = ev.target.closest('[data-part]'); if (!g) return;
      ev.preventDefault(); const id = g.dataset.part; tap(id);
      const n = svg.querySelector(`[data-part="${id}"]`); if (n) n.focus();
    });
    chips.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-level]'); if (!b || frozen) return;
      level = b.dataset.level; msg = ''; bad = false; paint(); ctx.changed();
    });
    function ring(id) {
      const L = RLEV[level].y;
      if (id === 'water') { const [a, b] = shoreX(L); return `<path class="gg-ring" d="M${f(a)} ${f(L)}H${f(b)}"/>`; }
      if (id === 'plain') return '<path class="gg-ring" d="M20 112L92 122M248 122L318 114"/>';
      return hitsOf(id).map(([x, y, r]) => `<circle class="gg-ring" cx="${x}" cy="${y}" r="${Math.max(r, 10)}"/>`).join('');
    }
    function paint() {
      const L = RLEV[level].y, [xa, xb] = shoreX(L);
      let h = `<rect class="gg-sky" width="${RW}" height="${RH}"/>` + K.sun(30, 26, 10, 0);
      h += `<rect class="gg-water" x="-2" y="${L}" width="${RW + 4}" height="${RH - L + 2}"/>`;
      h += `<path class="gg-bank" d="${GROUND}"/>`;
      h += `<path class="gg-surf" d="M${f(xa)} ${L}H${f(xb)}"/>`;
      if (level !== 'low') for (let x = xa + 14; x < xb - 14; x += 38) h += `<path class="gg-wv" d="M${f(x)} ${L + 6}q3 -2 6 0t6 0"/>`;
      if (level === 'flood') h += '<path class="gg-silt" d="M22 110.5L92 120.5M248 120.5L316 113" style="opacity:.55"/>';
      // Roots in the banks, then the trees, a branch and the kingfisher on it.
      h += '<path class="gg-root" d="M72 116l-8 12M72 116l2 15M72 116l9 11M268 116l-9 12M268 116l1 15M268 116l10 10"/>';
      h += K.tree(72, 115, 0.95) + K.tree(268, 115.6, 0.95);
      h += '<path class="ink" d="M268 100L240 95" style="stroke-width:1.8"/>' + K.bird(236, 90, 0.9, -1);
      // The bed: water plants and algae, stones with larvae, fallen leaves.
      h += [[126, 24], [132, 30], [138, 22], [144, 17]].map(([x, t]) => { const y = bedY(x); return `<path class="gg-weed" d="M${x} ${f(y)}q-4 ${f(-t / 3)} 0 ${f(-t * 0.6)}t0 ${f(-t * 0.4)}"/>`; }).join('');
      h += '<ellipse class="gg-stone" cx="166" cy="186" rx="7" ry="4"/><ellipse class="gg-stone" cx="183" cy="186" rx="6" ry="3.6"/>';
      h += '<ellipse class="gg-larva" cx="174.5" cy="183" rx="3.6" ry="1.6"/><ellipse class="gg-larva" cx="189" cy="183.4" rx="3.2" ry="1.5"/>';
      h += '<ellipse class="gg-dleaf" cx="202" cy="180" rx="5" ry="2.2" transform="rotate(-18 202 180)"/><ellipse class="gg-dleaf" cx="210" cy="177" rx="4.6" ry="2" transform="rotate(-30 210 177)"/>';
      if (level !== 'low') h += `<ellipse class="gg-dleaf" cx="${f(xb - 16)}" cy="${L - 0.5}" rx="5" ry="1.8"/>`;
      FISH[level].forEach(([x, y, s, d]) => { h += K.fish(x, y, s, d); });
      if (level === 'flood') h += [[58, 111], [62, 112], [60, 109.6], [64, 110], [56, 109]].map(([x, y]) => `<circle class="gg-egg" cx="${x}" cy="${y}" r="1.6"/>`).join('');
      h += `<text class="halo" x="46" y="138" text-anchor="middle">floodplain</text><text class="halo" x="294" y="132" text-anchor="middle">floodplain</text>`;
      found.forEach((id) => { h += ring(id); });
      if (pick && !found.includes(pick)) h += ring(pick).replace(/gg-ring/g, `gg-ring" style="stroke:${bad ? 'var(--shu)' : 'var(--subj)'};stroke-dasharray:3 3`);
      // Keyboard marks: one focusable mark for each part.
      Object.keys(PART).forEach((id) => {
        const hs = hitsOf(id), [x, y, r] = hs[0];
        h += `<g class="gg-tap" data-part="${id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${cap(PART[id].name)}">${hs.map(([hx, hy, hr], i) => `<circle class="gg-hit" cx="${hx}" cy="${hy}" r="${i ? hr : r}"/>`).join('')}</g>`;
      });
      svg.innerHTML = h;
      chips.innerHTML = RLORDER.map((lv) => `<button class="fc-chip" type="button" data-level="${lv}" aria-pressed="${lv === level}"${frozen ? ' disabled' : ''}>${RLEV[lv].name}</button>`).join('');
      read.innerHTML = rows([['The river', RLEV[level].name], ['Tapped', pick ? cap(PART[pick].name) : 'nothing yet', true]]);
      if (ask) {
        ask.textContent = !levelOk() ? `Set the river: ${RLEV[goal.level].name.toLowerCase()}.` : k < finds.length ? finds[k].ask : finds.length ? 'All found.' : 'Done. Check it.';
      }
      note.classList.toggle('bad', bad);
      note.textContent = msg || (pick ? partDef(pick, level) : RLEV[level].note);
    }
    paint();
    return {
      ready: () => levelOk() && k >= finds.length,
      check() {
        if (!goal) return { ok: true };
        if (!levelOk()) return { ok: false, msg: `Set the river to ${RLEV[goal.level].name.toLowerCase()} with the buttons below it.` };
        if (k < finds.length) return { ok: false, msg: finds[k].ask };
        return { ok: true };
      },
      retry() { frozen = false; msg = ''; bad = false; paint(); },
      reveal() { if (goal && goal.level) level = goal.level; while (k < finds.length) { found.push(finds[k].id); k++; } pick = finds.length ? finds[finds.length - 1].id : null; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- wateruse: one river, four kinds of use ---------- */
  const KINDS = { domestic: 'Domestic', recreational: 'Recreational', agricultural: 'Agricultural', industrial: 'Industrial' };
  const KORDER = ['domestic', 'recreational', 'agricultural', 'industrial'];
  const USES = [
    { id: 'home', kind: 'domestic', name: 'Homes', see: 'Flats in the town, where families drink, cook, wash and flush.', def: 'Drinking, cooking, washing and flushing in the home: domestic use.', b: [46, 32], hit: [44, 74, 26] },
    { id: 'fab', kind: 'industrial', name: 'A chip factory', see: 'A factory that makes computer chips on thin discs of silicon, called wafers, piped water from the river.', def: 'Ultra clean water rinses the silicon wafers on which computer chips are made: an industrial use, water as a cleaning agent in wafer fabrication.', b: [140, 58], hit: [140, 86, 22] },
    { id: 'dam', kind: 'industrial', name: 'A dam’s turbines', see: 'Water from the lake falls through a pipe in the dam and turns turbines in the power station below.', def: 'Falling water turns turbines that drive generators: hydropower, an industrial use. The water flows on down the river.', b: [228, 88], hit: [262, 100, 20] },
    { id: 'kayak', kind: 'recreational', name: 'A kayak', see: 'Someone paddling a kayak on the river for fun.', def: 'Kayaking, a water sport: recreational use. It needs the water to be there, clean and safe, but takes none away.', b: [164, 126], hit: [120, 126, 20] },
    { id: 'angler', kind: 'recreational', name: 'An angler', see: 'Someone fishing from the bank on a day off.', def: 'Fishing for leisure: recreational use.', b: [254, 140], hit: [226, 140, 18] },
    { id: 'rice', kind: 'agricultural', name: 'Rice fields', see: 'Fields of rice standing in water, fed by a channel from the river.', def: 'Wet rice grows standing in water for months: agricultural use.', b: [166, 178], hit: [80, 182, 30] },
    { id: 'cattle', kind: 'agricultural', name: 'Cattle', see: 'Cattle drinking at a trough filled from the river.', def: 'Rearing livestock: animals need water to drink, and their pens are washed: agricultural use.', b: [282, 182], hit: [226, 200, 26] },
  ];
  const cow = (x, y, d = 1) => `<g transform="translate(${x} ${y}) scale(${d} 1)"><path class="ink" d="M-8 -7V0M-4 -7V0M6 -7V0M10 -7V0M13 -13Q17 -9 15 -4" style="stroke-width:1.4"/><ellipse class="gg-cow" cx="1" cy="-12" rx="13" ry="7"/><ellipse class="gg-patch" cx="4" cy="-13" rx="4" ry="3"/><ellipse class="gg-cow" cx="-15" cy="-11" rx="5" ry="4.2"/><path class="ink" d="M-17 -15l-2 -4M-13 -15l1 -4" style="stroke-width:1.2"/><circle class="pt" cx="-17" cy="-12" r=".8"/></g>`;
  function useScene() {
    let h = '<rect class="gg-sky" width="340" height="230"/>' + K.sun(306, 20, 9, 0);
    // The hills, and the lake behind the dam.
    h += '<path class="gg-bank" d="M176 102L214 80L250 62L292 52L342 48V104H176Z"/>';
    h += '<path class="gg-water" d="M284 62H342V104H284Z"/><path class="gg-surf" d="M284 62H342"/>';
    h += '<rect class="gg-bank" x="-2" y="100" width="344" height="132"/>';
    // The river, flowing from the dam's foot to the left.
    h += '<path class="gg-water" d="M-2 118H268L274 140H-2Z"/><path class="gg-surf" d="M-2 118H268"/><path class="gg-surf" d="M-2 140H274" style="stroke:var(--ink);stroke-width:1.2"/>';
    for (let x = 18; x < 250; x += 46) h += `<path class="gg-wv" d="M${x} 128q3 -2 6 0t6 0"/>`;
    h += K.dam(286, 118, 58);
    h += '<path class="gg-pipe" d="M290 92L268 110"/><rect class="gg-blk" x="246" y="102" width="22" height="16"/>' + K.turbine(257, 110, 5, 0.2);
    // The town and the chip factory, with its pipe from the river.
    h += K.blocks(8, 100, 3, 0);
    h += '<path class="gg-pipe" d="M150 100V119"/><rect class="gg-blk" x="102" y="74" width="78" height="26"/><path class="ink" d="M102 74H180" style="stroke-width:2.4"/>';
    for (let x = 110; x < 174; x += 12) h += `<rect class="gg-win" x="${x}" y="82" width="7" height="6"/>`;
    h += '<rect class="gg-win" x="134" y="90" width="10" height="10"/>';
    // The kayak and the angler.
    h += K.person(119, 128, 0.75, { sit: true, arms: 'out' }) + '<path class="gg-kayak" d="M94 127H146Q136 134 120 134Q104 134 94 127Z"/>';
    h += '<path class="ink" d="M104 112L136 129" style="stroke-width:1.3"/><ellipse class="pap" cx="103" cy="111.5" rx="3" ry="1.6" transform="rotate(28 103 111.5)"/><ellipse class="pap" cx="137" cy="129.5" rx="3" ry="1.6" transform="rotate(28 137 129.5)"/>';
    h += K.person(232, 156, 0.9, { arms: 'point', face: -1 }) + '<path class="thin" d="M222 137L200 112L198 130"/>';
    // Rice fields fed by a channel, and cattle at a trough.
    h += '<path class="gg-river" style="stroke-width:2" d="M64 140V194"/>';
    h += K.paddy(10, 150, 168, 1, 0) + K.paddy(10, 150, 198, 0.8, 0);
    h += '<rect class="gg-blk" x="180" y="196" width="30" height="8"/><rect class="gg-water" x="181.5" y="197" width="27" height="3"/>';
    h += cow(226, 206, 1) + cow(262, 210, 1);
    return h;
  }
  S.widget('wateruse', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const naming = !!(goal && goal.name);
    const fixed = !!cfg.static;
    let frozen = fixed, sel = naming ? USES[0].id : cfg.pick || null, msg = '', bad = false;
    const asg = {}, wrongSet = new Set();
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, 340, 230, 'A river and the people who use its water: homes, a chip factory, a dam, a kayak, an angler, rice fields and cattle');
    svg.classList.add('gg-kit');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const chips = naming ? el('div', 'fc-chips') : null;
    if (chips) w.appendChild(chips);
    const key = naming ? el('div', 'gg-key') : null;
    if (key) w.appendChild(key);
    const note = el('div', 'nw-note'); w.appendChild(note);
    const U = (id) => USES.find((u) => u.id === id);
    function tap(id) {
      if (frozen && naming) return;
      sel = id; msg = ''; bad = false; paint(); ctx.changed();
    }
    svg.addEventListener('click', (ev) => { const g = ev.target.closest('[data-use]'); if (g) tap(g.dataset.use); });
    svg.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const g = ev.target.closest('[data-use]'); if (!g) return;
      ev.preventDefault(); const id = g.dataset.use; tap(id);
      const n = svg.querySelector(`[data-use="${id}"]`); if (n) n.focus();
    });
    if (key) key.addEventListener('click', (ev) => { const r = ev.target.closest('[data-row]'); if (r && !r.disabled) tap(r.dataset.row); });
    if (chips) chips.addEventListener('click', (ev) => {
      const c = ev.target.closest('[data-kind]'); if (!c || frozen || !sel) return;
      asg[sel] = c.dataset.kind; wrongSet.delete(sel);
      const next = USES.find((u) => !asg[u.id]);
      if (next) sel = next.id;
      msg = ''; bad = false; paint(); ctx.changed();
    });
    function paint() {
      let h = useScene();
      USES.forEach((u, i) => {
        const [bx, by] = u.b, [hx, hy, hr] = u.hit;
        const cls = sel === u.id ? ' on' : wrongSet.has(u.id) ? ' bad' : asg[u.id] ? ' ok' : '';
        const lab = `${i + 1}, ${u.name}${naming ? (asg[u.id] ? `, named ${KINDS[asg[u.id]].toLowerCase()}` : ', not named yet') : ''}`;
        h += `<g class="gg-tap" data-use="${u.id}" tabindex="${frozen && naming ? -1 : 0}" role="button" aria-label="${lab}"><circle class="gg-hit" cx="${hx}" cy="${hy}" r="${hr}"/><circle class="gg-hit" cx="${bx}" cy="${by}" r="16"/><circle class="gg-badge${cls}" cx="${bx}" cy="${by}" r="9"/><text class="gg-badget${sel === u.id ? ' on' : ''}" x="${bx}" y="${by + 4}" text-anchor="middle">${i + 1}</text></g>`;
      });
      svg.innerHTML = h;
      const u = sel ? U(sel) : null, n = u ? USES.indexOf(u) + 1 : 0;
      if (naming) {
        read.innerHTML = rows([['Use', u ? `${n}. ${u.name}` : 'none'], ['Named as', u && asg[u.id] ? KINDS[asg[u.id]] : 'not yet', true]]);
        chips.innerHTML = KORDER.map((kd) => `<button class="fc-chip" type="button" data-kind="${kd}" aria-pressed="${!!(u && asg[u.id] === kd)}"${frozen ? ' disabled' : ''}>${KINDS[kd]}</button>`).join('');
        key.innerHTML = USES.map((x, i) => `<button class="gg-row${wrongSet.has(x.id) ? ' bad' : ''}" type="button" data-row="${x.id}" aria-pressed="${sel === x.id}"${frozen ? ' disabled' : ''}><span class="n">${i + 1}</span><span class="t${asg[x.id] ? '' : ' no'}">${asg[x.id] ? KINDS[asg[x.id]] : x.name}</span></button>`).join('');
      } else read.innerHTML = rows(u ? [['Use', u.name], ['Kind', KINDS[u.kind], true]] : [['Tap a number', 'to read it', true]]);
      note.classList.toggle('bad', bad);
      note.textContent = msg || (u ? (naming && !frozen ? u.see : u.def) : 'One river, used in four kinds of way. Tap a number.');
    }
    paint();
    return {
      ready: () => !naming || USES.every((x) => asg[x.id]),
      check() {
        if (!naming) return { ok: true };
        USES.forEach((x) => { if (asg[x.id] !== x.kind) wrongSet.add(x.id); });
        const nw = wrongSet.size;
        sel = null; paint();
        if (!nw) return { ok: true };
        return { ok: false, msg: `${nw === 1 ? '1 is' : `${nw} are`} not right yet, ringed in red. For each, ask where the water goes: into a home, into leisure, into growing food or rearing animals, or into making goods and energy.` };
      },
      retry() { frozen = false; wrongSet.forEach((id) => delete asg[id]); const first = USES.find((x) => !asg[x.id]); sel = first ? first.id : null; wrongSet.clear(); paint(); },
      reveal() { USES.forEach((x) => { asg[x.id] = x.kind; }); wrongSet.clear(); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- wqtest: a river sampled for dissolved oxygen ---------- */
  S.css('geog-wq', `
.gg-mapl{fill:color-mix(in srgb,var(--biology,#62723C) 8%,var(--paper))}
.gg-rvb{fill:none;stroke:color-mix(in srgb,#4A7FA8 70%,var(--ink));stroke-width:11;stroke-linecap:round;stroke-linejoin:round}
.gg-rvf{fill:none;stroke:color-mix(in srgb,#4A7FA8 30%,var(--paper));stroke-width:8.6;stroke-linecap:round;stroke-linejoin:round}
.gg-field{fill:color-mix(in srgb,var(--biology,#62723C) 20%,var(--paper));stroke:var(--ink2);stroke-width:1}
.gg-badge.low{fill:color-mix(in srgb,var(--shu) 26%,var(--paper));stroke:var(--shu);stroke-width:1.8}
.gg-badge.low.on{fill:var(--shu);stroke:var(--shu)}
.gg-badge.good{fill:color-mix(in srgb,var(--subj) 26%,var(--paper))}
.gg-bar1{fill:var(--subj)}
.gg-bar1.low{fill:var(--shu)}
.gg-bar1.sel{stroke:var(--ink);stroke-width:1.6}
.gg-prev{fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-dasharray:3 2}
.gg-gl{stroke:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke-width:1}
.gg-ax{fill:none;stroke:var(--ink2);stroke-width:1.2}
.gg-five{stroke:var(--ink);stroke-width:1.4;stroke-dasharray:5 4}
`);
  const WQ_SITES = [
    { id: 'A', at: [58, 44], name: 'in the forest', see: 'A stream among the trees, upstream of the farms and the town.' },
    { id: 'B', at: [128, 95], name: 'below the farms', see: 'The river just after a ditch from the rice fields joins it.' },
    { id: 'C', at: [208, 126], name: 'below the town’s pipe', see: 'Just downstream of the pipe that carries the town’s sewage into the river.' },
    { id: 'D', at: [234, 156], name: '2 km further on', see: 'Two kilometres downstream of the pipe, where the river runs slow and deep.' },
    { id: 'E', at: [264, 178], name: 'below the rapids', see: 'Just after the river tumbles over rocks at the rapids.' },
    { id: 'F', at: [292, 194], name: 'at the lake', see: 'Where the river flows into the lake the town draws its water from.' },
  ];
  // Dissolved oxygen in mg/L: [season][treated][site], and the water as it looks. An illustrative model.
  const WQ_DO = {
    wet: { 0: { A: 8.1, B: 7.2, C: 2.6, D: 3.4, E: 5.6, F: 6.3 }, 1: { A: 8.1, B: 7.2, C: 6.6, D: 6.8, E: 7.3, F: 7.0 } },
    dry: { 0: { A: 7.6, B: 6.4, C: 1.4, D: 2.1, E: 4.3, F: 5.2 }, 1: { A: 7.6, B: 6.4, C: 5.6, D: 5.8, E: 6.6, F: 6.3 } },
  };
  const WQ_T = { A: 25, B: 27, C: 28, D: 28, E: 27, F: 28 };
  const WQ_LOOK = {
    0: { A: 'clear', B: 'clear, a little green', C: 'murky grey, smells of sewage', D: 'cloudy', E: 'slightly cloudy', F: 'clear' },
    1: { A: 'clear', B: 'clear, a little green', C: 'slightly cloudy', D: 'clear', E: 'clear', F: 'clear' },
  };
  const WQ_PATH = [[4, 30], [34, 36], [58, 44], [84, 64], [104, 86], [128, 95], [152, 98], [176, 104], [196, 114], [208, 126], [220, 142], [234, 156], [248, 166], [264, 178], [278, 187], [292, 194], [310, 201]];
  /** A smooth path through the points (Catmull Rom as cubic Béziers). */
  function smooth(P) {
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  }
  const WQ_RIVER = smooth(WQ_PATH);
  function wqMap() {
    let h = '<rect class="gg-mapl" width="340" height="226"/>';
    // The forest upstream.
    [[14, 12], [30, 16], [46, 12], [76, 20], [92, 30], [16, 58], [30, 66], [22, 82], [42, 76], [56, 88], [72, 92], [8, 96]].forEach(([x, y]) => { h += `<circle class="gg-leaf" cx="${x}" cy="${y}" r="6.5"/>`; });
    // The farms, with a ditch to the river.
    h += '<path class="gg-flow" style="stroke-width:2.2" d="M121 118V100"/>';
    [[86, 118, 32, 20], [124, 118, 34, 20], [86, 142, 72, 22]].forEach(([x, y, w, hh]) => {
      h += `<rect class="gg-field" x="${x}" y="${y}" width="${w}" height="${hh}"/>`;
      for (let yy = y + 5; yy < y + hh - 2; yy += 5) h += `<path class="gg-rice" d="M${x + 4} ${yy}H${x + w - 4}" style="stroke-dasharray:2 3"/>`;
    });
    // The town, and its sewage pipe.
    [[150, 36, 22, 16], [178, 34, 26, 18], [210, 38, 20, 14], [154, 58, 18, 22], [176, 60, 30, 14], [212, 58, 24, 20], [180, 78, 20, 10]].forEach(([x, y, w, hh]) => { h += `<rect class="gg-blk" x="${x}" y="${y}" width="${w}" height="${hh}"/>`; });
    h += '<path class="gg-pipe" d="M190 88L197 110"/>';
    // The lake, the river, and the rapids.
    h += '<ellipse class="gg-lake" cx="326" cy="210" rx="42" ry="24"/>';
    h += `<path class="gg-rvb" d="${WQ_RIVER}"/><path class="gg-rvf" d="${WQ_RIVER}"/>`;
    h += '<path class="thin" style="stroke-width:1.5" d="M244 161l3 4l3 -4M250 165l3 4l3 -4"/>';
    h += '<path class="gg-arrowh" d="M96 78l-6 -1l3 -5Z"/>';
    // Labels and a north arrow.
    h += '<text class="halo" x="34" y="112" text-anchor="middle">forest</text><text class="halo" x="122" y="180" text-anchor="middle">farms</text>';
    h += '<text class="halo" x="194" y="24" text-anchor="middle">town</text><text class="halo" x="240" y="106" text-anchor="middle">sewage pipe</text>';
    h += '<text class="halo" x="286" y="162" text-anchor="middle">rapids</text><text class="halo" x="318" y="222" text-anchor="middle">lake</text>';
    h += '<path class="gg-arrow" d="M324 30V12"/><path class="gg-arrowh" d="M324 8l-4 7h8Z"/><text class="halo" x="324" y="44" text-anchor="middle">N</text>';
    return h;
  }
  const fishAt = (v) => (v >= 6 ? 'many' : v >= 5 ? 'some' : v >= 3 ? 'a few, gasping at the surface' : 'none seen');
  S.widget('wqtest', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    let frozen = fixed, season = cfg.season || 'wet', treat = cfg.treat ? 1 : 0, sel = null, msg = '', prev = null;
    const tested = new Set(cfg.tested ? WQ_SITES.map((s) => s.id) : []);
    const showTreat = !!cfg.treatable || !!(goal && goal.treat != null);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const ask = goal ? el('div', 'gg-ask') : null;
    if (ask) w.appendChild(ask);
    const map = stageOf(w, 340, 226, 'A map of a river from a forest, past farms and a town, to a lake, with six sampling sites lettered A to F').svg;
    map.classList.add('gg-kit');
    const chart = stageOf(w, 340, 150, 'A bar chart of the dissolved oxygen at each site tested').svg;
    const read = el('div', 'fc-read'); w.appendChild(read);
    const chips = el('div', 'fc-chips'); w.appendChild(chips);
    const chips2 = el('div', 'fc-chips'); w.appendChild(chips2);
    if (fixed || cfg.chips === false) chips.style.display = 'none';
    if (fixed || cfg.chips === false || !showTreat) chips2.style.display = 'none';
    const note = el('div', 'nw-note'); w.appendChild(note);
    const doAt = (id) => WQ_DO[season][treat][id];
    const condName = (s, t) => `${s === 'wet' ? 'wet season' : 'dry season'}${showTreat ? (t ? ', sewage treated' : ', sewage untreated') : ''}`;
    const condOk = () => !goal || ((!goal.season || season === goal.season) && (goal.treat == null || treat === (goal.treat ? 1 : 0)));
    function test(id) {
      if (frozen || !id) return;
      tested.add(id); sel = id; msg = ''; paint(); ctx.changed();
    }
    map.addEventListener('click', (ev) => { const g = ev.target.closest('[data-site]'); if (g) test(g.dataset.site); });
    map.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const g = ev.target.closest('[data-site]'); if (!g) return;
      ev.preventDefault(); const id = g.dataset.site; test(id);
      const n = map.querySelector(`[data-site="${id}"]`); if (n) n.focus();
    });
    function change(s, t) {
      if (frozen || (s === season && t === treat)) return;
      if (tested.size) prev = { name: condName(season, treat), v: Object.fromEntries([...tested].map((id) => [id, doAt(id)])) };
      season = s; treat = t; tested.clear(); sel = null;
      msg = prev ? 'The river has changed, so the readings must be taken again. The last ones stay on the chart as outlines.' : '';
      paint(); ctx.changed();
    }
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-season]'); if (b) change(b.dataset.season, treat); });
    chips2.addEventListener('click', (ev) => { const b = ev.target.closest('[data-treat]'); if (b) change(season, +b.dataset.treat); });
    function paint() {
      let h = wqMap();
      WQ_SITES.forEach((s) => {
        const [x, y] = s.at, v = tested.has(s.id) ? doAt(s.id) : null;
        const cls = (v == null ? '' : v < 5 ? ' low' : ' good') + (sel === s.id ? ' on' : '');
        const lab = `Site ${s.id}, ${s.name}${v == null ? ', not tested' : `, ${v.toFixed(1)} milligrams of oxygen in each litre`}`;
        h += `<g class="gg-tap" data-site="${s.id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${lab}"><circle class="gg-hit" cx="${x}" cy="${y}" r="15"/><circle class="gg-badge${cls}" cx="${x}" cy="${y}" r="9"/><text class="gg-badget${sel === s.id ? ' on' : ''}" x="${x}" y="${y + 4}" text-anchor="middle">${s.id}</text></g>`;
      });
      map.innerHTML = h;
      // The chart: 0 to 10 mg/L from y 124 up to y 24.
      const Y = (v) => 124 - v * 10;
      let c = '<text x="40" y="13">Oxygen, mg/L</text>';
      if (prev) c += `<text x="336" y="13" text-anchor="end">outlines: ${prev.name}</text>`;
      for (let v = 0; v <= 10; v += 2) c += `<line class="gg-gl" x1="40" y1="${Y(v)}" x2="286" y2="${Y(v)}"/><text class="num" x="34" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
      c += `<line class="gg-five" x1="40" y1="${Y(5)}" x2="286" y2="${Y(5)}"/><text x="313" y="${Y(5) - 5}" text-anchor="middle">most fish</text><text x="313" y="${Y(5) + 14}" text-anchor="middle">need 5</text>`;
      WQ_SITES.forEach((s, i) => {
        const cx = 63 + i * 42, v = tested.has(s.id) ? doAt(s.id) : null, pv = prev && prev.v[s.id];
        if (v != null) c += `<rect class="gg-bar1${v < 5 ? ' low' : ''}${sel === s.id ? ' sel' : ''}" x="${cx - 12}" y="${Y(v)}" width="24" height="${f(v * 10)}"/>`;
        if (pv != null) c += `<rect class="gg-prev" x="${cx - 12}" y="${Y(pv)}" width="24" height="${f(pv * 10)}"/>`;
        if (v != null) c += `<text class="num halo" x="${cx}" y="${Y(Math.max(v, pv || 0)) - 4}" text-anchor="middle">${v.toFixed(1)}</text>`;
        c += `<text class="key" x="${cx}" y="142" text-anchor="middle"${v == null ? ' style="fill:var(--ink3)"' : ''}>${s.id}</text>`;
      });
      c += '<path class="gg-ax" d="M40 20V124H286"/>';
      chart.innerHTML = c;
      const s = sel ? WQ_SITES.find((x) => x.id === sel) : null;
      if (s) {
        const v = doAt(s.id);
        read.innerHTML = rows([['Site', `${s.id}, ${s.name}`, true], ['Oxygen', `${v.toFixed(1)} mg/L`], ['Water', `${cap(WQ_LOOK[treat][s.id])}, ${WQ_T[s.id] + (season === 'dry' ? 2 : 0)} °C`, true], ['Fish', cap(fishAt(v)), true]]);
      } else read.innerHTML = rows([['Tested', `${tested.size} of 6 sites`, true], ['Season', season === 'wet' ? 'Wet' : 'Dry', true]]);
      chips.innerHTML = ['wet', 'dry'].map((x) => `<button class="fc-chip" type="button" data-season="${x}" aria-pressed="${x === season}"${frozen ? ' disabled' : ''}>${x === 'wet' ? 'Wet season' : 'Dry season'}</button>`).join('');
      chips2.innerHTML = [0, 1].map((x) => `<button class="fc-chip" type="button" data-treat="${x}" aria-pressed="${x === treat}"${frozen ? ' disabled' : ''}>${x ? 'Treated sewage' : 'Untreated sewage'}</button>`).join('');
      if (ask) {
        const left = 6 - tested.size;
        ask.textContent = !condOk() ? (goal.season && season !== goal.season ? `Switch to the ${goal.season} season.` : goal.treat ? 'Switch to treated sewage.' : 'Switch to untreated sewage.')
          : left ? `Tap each site to test it: ${left} still to go.` : 'All six sites tested.';
      }
      note.textContent = msg || (s ? s.see : 'Tap a lettered site to test the water there for dissolved oxygen.');
    }
    paint();
    return {
      ready: () => condOk() && (!goal || !goal.test || tested.size === 6),
      check() {
        if (!goal) return { ok: true };
        if (!condOk()) return { ok: false, msg: goal.season && season !== goal.season ? `Switch to the ${goal.season} season with the buttons below the chart, then test the sites again.` : `Switch to ${goal.treat ? 'treated' : 'untreated'} sewage with the buttons below the chart, then test the sites again.` };
        if (goal.test && tested.size < 6) return { ok: false, msg: `${6 - tested.size} of the six sites still to test. Tap each letter on the map.` };
        return { ok: true };
      },
      retry() { frozen = false; msg = ''; paint(); },
      reveal() { if (goal && goal.season) season = goal.season; if (goal && goal.treat != null) treat = goal.treat ? 1 : 0; WQ_SITES.forEach((x) => tested.add(x.id)); sel = null; msg = ''; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- waterplan: an imagined island city's water plan ---------- */
  S.css('geog-wp', `
.gg-plan{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;width:100%;max-width:520px}
.gg-plan .gg-row{flex-wrap:wrap;padding:6px 10px}
.gg-plan .gg-row .t{flex:1;font-weight:600}
.gg-plan .gg-row .d{flex-basis:100%;padding-left:32px;font:400 13px/1.35 var(--text);color:var(--ink2)}
.gg-plan .gg-row .n{font-size:13px}
.gg-dem{fill:color-mix(in srgb,var(--ink) 16%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.gg-saved{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-dasharray:4 3}
.gg-short{fill:color-mix(in srgb,var(--shu) 14%,var(--paper));stroke:var(--shu);stroke-width:1.4;stroke-dasharray:4 3}
.gg-seg{stroke:var(--paper);stroke-width:1.2}
text.gg-shortt{fill:var(--shu);font-weight:600}
`);
  const WP = [
    { id: 'import', name: 'Import by agreement', short: 'Imports', kind: 'Import', add: 160, cost: 1, energy: 1, ready: 0, fill: '#A07A2C', dep: 'another country', note: 'water piped from a neighbouring country' },
    { id: 'clean', name: 'Laws against pollution', short: 'Cleaned up', kind: 'Quality', add: 40, cost: 1, energy: 1, ready: 5, fill: '#7C8A45', dep: 'rain', note: 'polluted rivers made fit to use again' },
    { id: 'save', name: 'Save water', short: 'Saved', kind: 'Consumption', save: 60, cost: 1, energy: 0, ready: 1, dep: 'people', note: 'efficiency labels, a conservation tax, campaigns' },
    { id: 'reclaim', name: 'Reclaimed water', short: 'Reclaimed', kind: 'Technology', add: 120, cost: 2, energy: 2, ready: 3, fill: '#2E6763', dep: '', note: 'used water treated until it is fit to drink' },
    { id: 'desal', name: 'Desalination', short: 'Desalination', kind: 'Technology', add: 120, cost: 3, energy: 3, ready: 3, fill: '#55677A', dep: '', note: 'fresh water made from seawater' },
  ];
  const WP_DEMAND = 400, WP_RAIN = { usual: 160, dry: 80, cut: 160 };
  const WP_SCEN = { usual: 'a usual year', dry: 'a dry year', cut: 'a year after the import agreement ends' };
  const WP_COST = ['none', 'low', 'medium', 'high'];
  /** Supply, demand and cost for a set of strategies in a scenario, now or in ten years. */
  function wpSum(on, scen, time) {
    const live = (s) => on.has(s.id) && (time !== 'next' || s.ready <= 1);
    const parts = [{ id: 'rain', short: 'Catchments', v: WP_RAIN[scen], fill: '#4A7FA8' }];
    let saved = 0, cost = 0, energy = 0;
    const deps = new Set(['rain']);
    WP.forEach((s) => {
      if (!on.has(s.id)) return;
      cost += s.cost;
      if (!live(s)) return;
      if (s.save) { saved += s.save; deps.add('people'); return; }
      const v = s.id === 'import' && scen === 'cut' ? 0 : s.add;
      if (v) { parts.push({ id: s.id, short: s.short, v, fill: s.fill }); energy = Math.max(energy, s.energy); if (s.dep) deps.add(s.dep); }
    });
    const supply = parts.reduce((a, x) => a + x.v, 0), demand = WP_DEMAND - saved;
    return { parts, supply, demand, saved, cost, energy, deps: [...deps] };
  }
  S.widget('waterplan', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    let frozen = fixed, scen = cfg.scen || 'usual', time = cfg.time || 'ten', msg = '';
    const on = new Set(cfg.pick || []);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const ask = goal ? el('div', 'gg-ask') : null;
    if (ask) w.appendChild(ask);
    const svg = stageOf(w, 340, 206, 'A bar chart of the city’s water supply, by source, beside its demand, in million litres a day').svg;
    const read = el('div', 'fc-read'); w.appendChild(read);
    const chips = el('div', 'fc-chips'); w.appendChild(chips);
    const chips2 = el('div', 'fc-chips'); w.appendChild(chips2);
    if (fixed || cfg.chips === false || cfg.fixScen) chips.style.display = 'none';
    if (fixed || cfg.chips === false || cfg.fixTime) chips2.style.display = 'none';
    const plan = el('div', 'gg-plan'); w.appendChild(plan);
    const note = el('div', 'nw-note'); w.appendChild(note);
    const sum = () => wpSum(on, scen, time);
    const meets = (r) => r.supply >= r.demand;
    const inBudget = (r) => !goal || !goal.budget || r.cost <= goal.budget;
    plan.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-strat]'); if (!b || frozen) return;
      const id = b.dataset.strat;
      if (on.has(id)) on.delete(id); else on.add(id);
      msg = ''; paint(); ctx.changed();
      const n = plan.querySelector(`[data-strat="${id}"]`); if (n) n.focus({ preventScroll: true });
    });
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-scen]'); if (!b || frozen) return; scen = b.dataset.scen; msg = ''; paint(); ctx.changed(); });
    chips2.addEventListener('click', (ev) => { const b = ev.target.closest('[data-time]'); if (!b || frozen) return; time = b.dataset.time; msg = ''; paint(); ctx.changed(); });
    function detail(s) {
      const gain = s.save ? `−${s.save} of demand` : s.id === 'import' && scen === 'cut' ? 'none: the agreement has ended' : `+${s.add}`;
      const when = s.ready ? `ready in ${s.ready} year${s.ready > 1 ? 's' : ''}` : 'ready now';
      return `${s.kind}: ${s.note}. ${gain}, cost ${s.cost} (${WP_COST[s.cost]}), ${when}.`;
    }
    function paint() {
      const r = sum();
      const Y = (v) => 186 - v * 0.25;
      let h = '<text x="4" y="12">Million litres a day</text>';
      for (let v = 0; v <= 600; v += 100) h += `<line class="gg-gl" x1="40" y1="${Y(v)}" x2="206" y2="${Y(v)}"/><text class="num" x="34" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
      let base = 0;
      r.parts.forEach((x) => { h += `<rect class="gg-seg" x="58" y="${Y(base + x.v)}" width="62" height="${f(x.v * 0.25)}" style="fill:${x.fill}"/>`; base += x.v; });
      if (!meets(r)) h += `<rect class="gg-short" x="58" y="${Y(r.demand)}" width="62" height="${f((r.demand - r.supply) * 0.25)}"/><text class="gg-shortt halo" x="89" y="${Y(r.demand) - 5}" text-anchor="middle">short ${r.demand - r.supply}</text>`;
      else h += `<text class="num" x="89" y="${Y(r.supply) - 5}" text-anchor="middle">${r.supply}</text>`;
      h += `<rect class="gg-dem" x="138" y="${Y(r.demand)}" width="62" height="${f(r.demand * 0.25)}"/>`;
      if (r.saved) h += `<rect class="gg-saved" x="138" y="${Y(WP_DEMAND)}" width="62" height="${f(r.saved * 0.25)}"/><text x="169" y="${Y(WP_DEMAND) + r.saved * 0.125 + 4}" text-anchor="middle">saved</text>`;
      h += `<text class="num" x="169" y="${Y(WP_DEMAND) - 5}" text-anchor="middle">${r.demand}</text>`;
      h += '<path class="gg-ax" d="M40 32V186H206"/>';
      h += '<text class="key" x="89" y="201" text-anchor="middle">Supply</text><text class="key" x="169" y="201" text-anchor="middle">Demand</text>';
      // The key, top first, as the column is stacked.
      const later = WP.filter((s) => on.has(s.id) && time === 'next' && s.ready > 1 && !s.save);
      const keys = r.parts.slice().reverse().map((x) => [x.fill, `${x.short} ${x.v}`]).concat(later.map((s) => [null, `${s.short}: later`]));
      keys.forEach(([fill, s], i) => {
        const y = 44 + i * 18;
        h += fill ? `<rect x="216" y="${y - 9}" width="10" height="10" style="fill:${fill}"/>` : `<rect class="gg-saved" x="216" y="${y - 9}" width="10" height="10"/>`;
        h += `<text x="231" y="${y}">${s}</text>`;
      });
      svg.innerHTML = h;
      const depTxt = r.deps.map((d) => d === 'rain' ? 'the rain' : d === 'people' ? 'households' : d).join(', ');
      read.innerHTML = rows([
        ['Supply', `${r.supply} for a demand of ${r.demand}`, true],
        [meets(r) ? 'Spare' : 'Short', `${Math.abs(r.supply - r.demand)} million litres a day`, true],
        ['Cost', goal && goal.budget ? `${r.cost} of a budget of ${goal.budget}` : `${r.cost}`, true],
        ['Energy', WP_COST[r.energy] === 'none' ? 'low' : WP_COST[r.energy], true],
        ['Relies on', cap(depTxt), true],
      ]);
      chips.innerHTML = ['usual', 'dry', 'cut'].map((x) => `<button class="fc-chip" type="button" data-scen="${x}" aria-pressed="${x === scen}"${frozen ? ' disabled' : ''}>${x === 'usual' ? 'Usual year' : x === 'dry' ? 'Dry year' : 'Imports end'}</button>`).join('');
      chips2.innerHTML = ['next', 'ten'].map((x) => `<button class="fc-chip" type="button" data-time="${x}" aria-pressed="${x === time}"${frozen ? ' disabled' : ''}>${x === 'next' ? 'Next year' : 'In ten years'}</button>`).join('');
      plan.innerHTML = WP.map((s) => `<button class="gg-row" type="button" data-strat="${s.id}" aria-pressed="${on.has(s.id)}"${frozen ? ' disabled' : ''}><span class="n" aria-hidden="true">${on.has(s.id) ? '✓' : ''}</span><span class="t">${s.name}</span><span class="d">${detail(s)}</span></button>`).join('');
      if (ask) {
        const b = goal.budget ? `, for a cost of ${goal.budget} or less` : '';
        ask.textContent = !meets(r) ? `Choose strategies until the supply meets the demand${b}.` : !inBudget(r) ? 'The supply meets the demand, but over budget.' : 'The supply meets the demand.';
      }
      note.textContent = msg || `The city in ${WP_SCEN[scen]}${time === 'next' ? ', next year' : ', in ten years'}. Tap a strategy to add it to the plan, or tap it again to take it out.`;
    }
    /** The cheapest plan that meets the demand within the budget, with the fewest strategies. */
    function best() {
      let top = null;
      for (let m = 0; m < 1 << WP.length; m++) {
        const set = new Set(WP.filter((s, i) => m & (1 << i)).map((s) => s.id));
        const r = wpSum(set, scen, time);
        if (!meets(r) || (goal && goal.budget && r.cost > goal.budget)) continue;
        if (!top || r.cost < top.cost || (r.cost === top.cost && set.size < top.set.size)) top = { set, cost: r.cost };
      }
      return top && top.set;
    }
    paint();
    return {
      ready: () => !goal || on.size > 0,
      check() {
        if (!goal) return { ok: true };
        const r = sum();
        if (!meets(r)) return { ok: false, msg: `The city is still short by ${r.demand - r.supply} million litres a day in ${WP_SCEN[scen]}. Which strategy would add water, or cut the demand?` };
        if (!inBudget(r)) return { ok: false, msg: `That meets the demand, but it costs ${r.cost} against a budget of ${goal.budget}. Which strategy could you swap for a cheaper one?` };
        return { ok: true };
      },
      retry() { frozen = false; msg = ''; paint(); },
      reveal() { const s = best(); if (s) { on.clear(); s.forEach((id) => on.add(id)); } msg = ''; paint(); },
      lock(x) { frozen = x || fixed; paint(); },
      destroy() {},
    };
  });
  S.geoPlan = { WP, wpSum, WP_DEMAND, WP_RAIN };
})();
