/* =========================================================
   Secondary Studio · widgets/forest.js
   Geography: tropical rainforests and mangroves (Lower Secondary
   Geography, Topic 1.2).
   layers:  a slice through a rainforest, 0 to 55 m above the ground. A
            climber goes up a rope: the layer, the light that reaches
            it and what lives there. Free, or as a task (visit all
            three layers, or stop in the one asked for).
   shore:   a slice through a mangrove from the sea to dry land, at low
            and high tide, with its three zones. Look (tap a zone), or
            plant three trees in their zones from what each can stand.
   climes:  a world map with six places, and a climograph for each.
            Look, read one place's graph, or judge where a tropical
            rainforest could grow.
   fmap:    the same map with where the two forests grow, as layers.
   coast:   a plan of an imagined coast with four spots: find the one
            that would suit a mangrove.
   roots:   the four aerial roots of a mangrove, drawn: find each, or
            tap to read.
   buttress: the foot of a tall tree and the soil under it (a figure).
   build:   fit a leaf and roots to a tree in the rainforest or on the
            mud, and see how it copes.
   Studio.forest holds the drawings, so the clips use the same ones.
   The land outline is Natural Earth's (public domain, 1:110 million),
   simplified, on an equal area projection (cylindrical, true at 37.5
   degrees). The climate figures and the facts are cited in
   topics/g-forest.js, and so is what is illustrative.
   Loads after forces.js, clip.js and geog.js (it uses their kits).
   Class prefix: rf-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const K = S.clipKit;
  const f = (n) => Math.round(n * 10) / 10;
  const c01 = (x) => Math.max(0, Math.min(1, x));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('forest', `
.rf-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.rf-w>*{min-width:0}
.rf-stage{width:100%;border:1.5px solid var(--line2);border-radius:10px;overflow:hidden;background:var(--paper)}
.rf-stage .clp-svg{touch-action:manipulation}
.rf-w .hs-pick button{min-width:46px}
.rf-ask{font:600 15px/1.45 var(--text);color:var(--ink);text-align:center}
.rf-trunk{fill:color-mix(in srgb,#8B6B47 46%,var(--paper));stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.rf-leaf{fill:color-mix(in srgb,var(--biology,#62723C) 40%,var(--paper));stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.rf-leaf.b{fill:color-mix(in srgb,var(--biology,#62723C) 58%,var(--paper))}
.rf-leaf.c{fill:color-mix(in srgb,var(--biology,#62723C) 24%,var(--paper))}
.rf-fern{fill:none;stroke:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink));stroke-width:1.4;stroke-linecap:round}
.rf-root{fill:none;stroke:var(--ink);stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round}
.rf-root.i{stroke:color-mix(in srgb,#8B6B47 46%,var(--paper));stroke-width:2.2}
.rf-soil{fill:color-mix(in srgb,#8B6B47 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.rf-mud{fill:color-mix(in srgb,#6B5B4B 40%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.rf-water{fill:color-mix(in srgb,#4A7FA8 46%,transparent);stroke:color-mix(in srgb,#4A7FA8 80%,var(--paper));stroke-width:1.2}
.rf-shade{fill:var(--ink);opacity:.1}
.rf-axis{stroke:var(--ink2);stroke-width:1.1;fill:none}
.rf-tick{font:500 12px var(--text);fill:var(--ink2)}
.rf-div{fill:none;stroke:var(--ink2);stroke-width:1.1;stroke-dasharray:3 4}
.rf-rope{fill:none;stroke:var(--shu);stroke-width:1.6}
.rf-band{fill:var(--subj);opacity:.16}
.rf-land{fill:var(--bg2);stroke:var(--line2);stroke-width:.8;stroke-linejoin:round}
.rf-ocean{fill:color-mix(in srgb,var(--geography,#2E6763) 10%,var(--paper))}
.rf-lat{stroke:var(--ink2);stroke-width:1;stroke-dasharray:4 3;fill:none}
.rf-lat.eq{stroke-dasharray:none}
.rf-rain{fill:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink));stroke:none}
.rf-mang{fill:var(--shu);stroke:var(--paper);stroke-width:.9}
.rf-pin{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.rf-pin.on{fill:var(--subj);stroke:var(--subj)}
.rf-pin.y{fill:color-mix(in srgb,var(--biology,#62723C) 45%,var(--paper))}
.rf-pin.n{fill:color-mix(in srgb,var(--ink) 14%,var(--paper))}
.rf-pin.bad{stroke:var(--shu);stroke-width:2.6}
.rf-pint{font:600 12px var(--text);fill:var(--ink);text-anchor:middle}
.rf-pint.on{fill:var(--on)}
.rf-tap{cursor:pointer}
.rf-hit{fill:transparent;stroke:none}
.rf-tap:focus{outline:none}
.rf-tap:focus-visible .rf-pin,.rf-tap:focus-visible .rf-ring{stroke:var(--subj);stroke-width:3}
.rf-bar{fill:color-mix(in srgb,#4A7FA8 62%,var(--paper));stroke:none}
.rf-bar.on{fill:#4A7FA8;stroke:var(--ink);stroke-width:1.2}
.rf-temp{fill:none;stroke:var(--shu);stroke-width:2.2;stroke-linejoin:round}
.rf-dot{fill:var(--shu);stroke:var(--paper);stroke-width:1}
.rf-dot.on{stroke:var(--ink);stroke-width:1.4}
.rf-grid{stroke:var(--line);stroke-width:1;fill:none}
.rf-ring{fill:none;stroke:transparent;stroke-width:2}
.rf-ring.on{stroke:var(--subj);stroke-width:2.6}
.rf-ring.bad{stroke:var(--shu);stroke-width:2.6}
.rf-panel{fill:var(--paper);stroke:var(--line2);stroke-width:1.2}
.rf-card{width:100%;border:1.5px solid var(--line2);border-radius:12px;padding:11px 14px;display:grid;gap:4px;align-content:start}
.rf-card h4{margin:0;font:600 17px/1.3 var(--display);color:var(--ink)}
.rf-card p{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}
.rf-card .k{font:500 14px/1.45 var(--text);color:var(--ink2)}
.rf-slide{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;font:500 14px var(--text);color:var(--ink2)}
.rf-slide input{width:100%;min-width:0;height:44px;margin:0;accent-color:var(--subj)}
.rf-rows{width:100%;display:grid;gap:8px}
.rf-row{border:1.5px solid var(--line2);border-radius:12px;padding:10px 12px;display:grid;gap:7px}
.rf-row.bad{border-color:var(--shu)}
.rf-row p{margin:0;font-size:15px;line-height:1.45;color:var(--ink)}
.rf-row p b{font-weight:600}
.rf-row p span{color:var(--ink2)}
.rf-segs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}
.rf-segs button,.rf-opt{appearance:none;min-height:44px;padding:5px 8px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px/1.3 var(--text);color:var(--ink);cursor:pointer;min-width:0;overflow-wrap:anywhere}
.rf-segs button[aria-pressed=true],.rf-opt[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.rf-segs button:disabled,.rf-opt:disabled{cursor:default}
.rf-set{width:100%;display:grid;gap:6px}
.rf-set .lb{font:600 14px var(--text);color:var(--ink2)}
.rf-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.rf-opt{text-align:left;padding:7px 12px}
.rf-out{list-style:none;margin:0;padding:0;width:100%;display:grid;border-top:1px solid var(--line)}
.rf-out li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;padding:9px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.45}
.rf-out .m{font:700 15px/1.45 var(--text);text-align:center}
.rf-out .m.ok{color:var(--subj)}
.rf-out .m.no{color:var(--shu)}
.rf-key{display:flex;gap:6px 16px;flex-wrap:wrap;justify-content:center;font:500 14px var(--text);color:var(--ink2)}
.rf-key i{display:inline-block;width:14px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.rf-key i.l{height:3px;border-radius:2px;vertical-align:4px}
.rf-key i.o{border-radius:50%;width:11px;height:11px}
`);

  /* ---------- drawings ---------- */
  // A crown of leaves: a rounded, lumpy outline, flatter below.
  function blob(cx, cy, rx, ry, n = 9, seed = 0) {
    const P = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (Math.sin(a) > 0 ? 0.72 : 1)];
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, [x, y] = P(a, 0.92);
      if (!i) { d = `M${f(x)} ${f(y)}`; continue; }
      const [qx, qy] = P(a - Math.PI / n, 1.2 + 0.09 * Math.sin(seed * 3.1 + i * 2.3));
      d += `Q${f(qx)} ${f(qy)} ${f(x)} ${f(y)}`;
    }
    return d + 'Z';
  }
  const leafy = (cx, cy, rx, ry, cls = '', n, seed) => `<path class="rf-leaf ${cls}" d="${blob(cx, cy, rx, ry, n, seed)}"/>`;
  /** A rainforest tree: foot at x, g; h tall; its crown rx wide and ry deep; o.w trunk width, o.butt buttress roots. */
  function rtree(x, g, h, rx, ry, o = {}) {
    const w = o.w || 4, top = g - h + ry * 1.3;
    let s = '';
    if (o.butt) s += `<path class="rf-trunk" d="M${f(x - w / 2)} ${f(g - 30)}Q${f(x - w)} ${f(g - 10)} ${f(x - w * 2.6)} ${g}H${f(x + w * 2.6)}Q${f(x + w)} ${f(g - 10)} ${f(x + w / 2)} ${f(g - 30)}Z"/><path class="thin" d="M${f(x)} ${f(g - 20)}V${g}"/>`;
    s += `<path class="rf-trunk" d="M${f(x - w / 2)} ${f(o.butt ? g - 22 : g)}L${f(x - w * 0.36)} ${f(top)}H${f(x + w * 0.36)}L${f(x + w / 2)} ${f(o.butt ? g - 22 : g)}${o.butt ? '' : 'Z'}"/>`;
    s += `<path class="ink" d="M${f(x)} ${f(top + 3)}L${f(x - rx * 0.5)} ${f(g - h + ry * 0.9)}M${f(x)} ${f(top)}L${f(x + rx * 0.5)} ${f(g - h + ry * 0.8)}" style="stroke-width:1.2"/>`;
    return s + leafy(x, g - h + ry, rx, ry, o.cls || '', o.n || 9, o.seed == null ? x : o.seed);
  }
  const fern = (x, y, s = 1) => `<path class="rf-fern" d="M${f(x)} ${f(y)}q${f(-5 * s)} ${f(-8 * s)} ${f(-10 * s)} ${f(-6 * s)}M${f(x)} ${f(y)}q${f(-2 * s)} ${f(-11 * s)} ${f(-5 * s)} ${f(-13 * s)}M${f(x)} ${f(y)}q${f(2 * s)} ${f(-11 * s)} ${f(5 * s)} ${f(-13 * s)}M${f(x)} ${f(y)}q${f(5 * s)} ${f(-8 * s)} ${f(10 * s)} ${f(-6 * s)}"/>`;

  /* the rainforest, in section: 3.3 units to the metre */
  const LH = 236, G0 = 214, U = 3.3;
  const yAt = (m) => G0 - m * U;
  /** o.labels: names of the layers to write (array of ids); o.t; o.hi: a layer id to shade; o.bare: no axis; o.op, o.cut (0 to 1 felled). */
  const LAYER = {
    under: { name: 'Undergrowth', a: 0, b: 20 },
    canopy: { name: 'Canopy', a: 20, b: 42 },
    emergent: { name: 'Emergent layer', a: 42, b: 55 },
  };
  const layerAt = (m) => (m >= 42 ? 'emergent' : m >= 20 ? 'canopy' : 'under');
  function rainforest(o = {}) {
    let g = `<rect class="sky" width="340" height="${LH}"/>`;
    g += K.sun ? K.sun(o.bare ? 26 : 320, 20, 9, o.t || 0) : '';
    if (o.hi) { const L = LAYER[o.hi]; g += `<rect class="rf-band" x="0" y="${f(yAt(L.b))}" width="340" height="${f((L.b - L.a) * U)}"/>`; }
    // the giants, standing behind the canopy
    g += rtree(96, G0, 52 * U, 33, 20, { w: 8, butt: true, cls: 'c', n: 9, seed: 2 });
    g += rtree(262, G0, 54 * U, 35, 21, { w: 8, butt: true, cls: 'c', n: 9, seed: 5 });
    // the canopy, crown against crown
    [[52, 36, 27, 17, 1], [140, 38, 30, 18, 4], [184, 36, 28, 17, 7], [226, 37, 26, 17, 3], [304, 37, 31, 18, 8], [8, 37, 27, 17, 6]].forEach(([x, h, rx, ry, sd]) => { g += rtree(x, G0, h * U, rx, ry, { w: 5, cls: sd % 2 ? '' : 'b', seed: sd }); });
    g += leafy(118, yAt(29), 21, 12, 'b', 8, 9) + leafy(278, yAt(29), 22, 12, '', 8, 11) + leafy(28, yAt(28), 22, 12, '', 8, 12) + leafy(206, yAt(28), 19, 11, '', 8, 13);
    // under the roof: shade, young trees, shrubs and ferns
    g += `<rect class="rf-shade" x="0" y="${f(yAt(22))}" width="340" height="${f(22 * U)}"/>`;
    [[72, 11, 11, 8], [164, 14, 11, 9], [242, 9, 10, 7], [322, 12, 11, 8]].forEach(([x, h, rx, ry], i) => { g += rtree(x, G0, h * U, rx, ry, { w: 2.4, cls: 'b', n: 7, seed: i }); });
    [30, 120, 146, 204, 286].forEach((x, i) => { g += fern(x, G0, 0.8 + (i % 3) * 0.15); });
    g += `<path class="rf-soil" d="M-2 ${G0}H342V${LH + 2}H-2Z"/>`;
    if (!o.bare) {
      g += `<path class="rf-axis" d="M24 ${f(yAt(55))}V${G0}M20 ${G0}H24${[10, 20, 30, 40, 50].map((m) => `M20 ${f(yAt(m))}H24`).join('')}"/>`;
      g += [0, 10, 20, 30, 40, 50].map((m) => `<text class="rf-tick halo" x="17" y="${f(yAt(m) + 4)}" text-anchor="end">${m}</text>`).join('') + `<text class="rf-tick halo" x="4" y="15">metres</text>`;
    }
    (o.labels || []).forEach((id) => { const y = { emergent: yAt(48), canopy: yAt(33), under: yAt(7) }[id]; g += K.text(o.labx || 163, y, LAYER[id].name, 'lab'); });
    return g;
  }

  /* the mangrove, in section */
  const MH = 226;
  const MUD = [[-2, 196], [40, 188], [92, 180], [150, 170], [212, 158], [262, 147], [306, 133], [342, 118]];
  const line = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const mud = (x) => line(MUD, x);
  const LOW = 187, HIGH = 156, TOP = 137;
  /** One mangrove tree on the ground gy(x), its foot at x: kind pencil | cone | prop | knee; s size. */
  function mtree(kind, x, gy, s = 1, o = {}) {
    const y = gy(x), at = (dx, dy = 0) => `${f(x + dx * s)} ${f(gy(x + dx * s) + dy * s)}`, L = (dx, dy) => `${f(x + dx * s)} ${f(y + dy * s)}`;
    let g = '';
    if (kind === 'pencil') [-34, -28, -22, -16, -10, 10, 16, 22, 28, 34].forEach((dx, i) => { const h = 8 + (i * 5) % 4; g += `<path class="rf-trunk" d="M${at(dx - 1.3, 1)}L${at(dx, -h)}L${at(dx + 1.3, 1)}Z"/>`; });
    if (kind === 'cone') [-32, -21, -11, 12, 22, 33].forEach((dx, i) => { const h = 9 + (i * 7) % 4; g += `<path class="rf-trunk" d="M${at(dx - 4, 1)}Q${at(dx - 1.5, -h * 0.8)} ${at(dx, -h)}Q${at(dx + 1.5, -h * 0.8)} ${at(dx + 4, 1)}Z"/>`; });
    if (kind === 'knee') [-31, -19, 14, 27].forEach((dx) => { const d = `M${at(dx - 5, 2)}Q${at(dx - 3, -10)} ${at(dx, -10)}Q${at(dx + 3, -10)} ${at(dx + 5, 2)}`; g += `<path class="rf-root" d="${d}"/><path class="rf-root i" d="${d}"/>`; });
    if (kind === 'prop') [[-30, -26], [-20, -32], [-10, -24], [11, -26], [21, -33], [31, -25]].forEach(([dx, h]) => { const d = `M${L(0, h)}Q${L(dx * 0.85, h * 0.9)} ${at(dx, 2)}`; g += `<path class="rf-root" d="${d}"/><path class="rf-root i" d="${d}"/>`; });
    const foot = kind === 'prop' ? -14 : 1, w = 3.4;
    g += `<path class="rf-trunk" d="M${L(-w, foot)}L${L(-w * 0.7, -56)}H${f(x + w * 0.7 * s)}L${L(w, foot)}${foot > 0 ? 'Z' : ''}"/>`;
    if (o.bare) return g;
    const c = { pencil: 'c', cone: '', prop: 'b', knee: '' }[kind];
    return g + leafy(x - 13 * s, y - 60 * s, 19 * s, 12 * s, c, 8, 1) + leafy(x + 14 * s, y - 62 * s, 19 * s, 12 * s, c, 8, 3) + leafy(x, y - 74 * s, 23 * s, 14 * s, c, 9, 5);
  }
  const ZX = { coast: [34, 122], middle: [122, 214], inland: [214, 300] };
  /** o.level: the water's surface (y); o.trees: { coast, middle, inland } kinds (arrays); o.lines, o.names, o.hi, o.t. */
  function shoreline(o = {}) {
    const lv = o.level == null ? LOW : o.level, T = o.trees || { coast: ['pencil', 'cone'], middle: ['prop', 'prop'], inland: ['knee', 'knee'] };
    let g = `<rect class="sky" width="340" height="${MH}"/>`;
    if (o.hi) { const [a, b] = ZX[o.hi]; g += `<rect class="rf-band" x="${a}" y="0" width="${b - a}" height="${MH}"/>`; }
    if (o.lines) g += `<path class="rf-div" d="M122 22V${f(mud(122))}M214 22V${f(mud(214))}M300 22V${f(mud(300))}"/>`;
    Object.keys(ZX).forEach((z) => { const [a, b] = ZX[z], k = T[z] || []; k.forEach((q, i) => { g += mtree(q, a + ((b - a) * (i + 0.5)) / k.length, mud, k.length > 1 ? 0.72 : 1); }); });
    g += leafy(326, 96, 17, 13, 'b', 8, 2) + `<path class="ink" d="M326 ${f(mud(326))}V104"/>`;
    g += `<path class="rf-mud" d="M${MUD.map((q) => q.join(' ')).join('L')}V${MH + 2}H-2Z"/>`;
    // the water lies over the mud and the roots, as far up as its level reaches
    let xe = 0; while (xe < 340 && mud(xe) > lv) xe += 1;
    if (xe > 2) {
      const bed = MUD.filter(([x]) => x < xe).reverse().map(([x, y]) => `L${x} ${y}`).join('');
      g += `<path class="rf-water" d="M-2 ${f(lv)}H${xe}${bed}Z"/>`;
      if (o.t != null) g += K.waves(o.t, lv - 4, lv + 9, 2, Math.max(20, xe - 8)).replace(/class="wv"/g, 'class="gg-wv"');
    }
    if (o.names) [['coast', 'coastal zone'], ['middle', 'middle zone'], ['inland', 'inland zone']].forEach(([z, n]) => { const [a, b] = ZX[z]; g += K.text((a + b) / 2, 218, n, 'lab'); });
    return g;
  }

  /* the world, 64 N to 40 S, 120 W to 160 E */
  const LAND = 'M206 125l1 4l0 1l-1-1l0 2l-3 15l-2 1l-2-1l-1-6l2-3l-1-5l1-2l2-1l2-2l1-5zM320 126l0 1l1-1l1 2l1 7l3 3l1 3l2 0l0 2l3 5l0 3l-1 6l-3 7l0 3l-2 0l-3 2l-1-1l0-1l-2 2l-4-2l-1-2l-2-1l1-2l-1 1l-1 0l1-2l0-2l-2 4l-1-1l-1-3l-4-2l-6 1l-2 1l-1 2l-5 0l-2 2l-2 0l-2-2l1-3l-1-5l-2-5l1 1l-1-2l1 1l-1-3l1-5l0 2l1-2l2-2l5-1l2-3l1-3l1 1l0-1l0-1l1 0l1-3l2-1l2 2l1 0l0-1l1-4l3 0l0-1l-1-1l4 2l1-1l1 1l-1 2l-1 3l6 5l1-1l1-4l0-7l1-1l0 1zM297 119l-1 0l0-2l3-1l1-1l-2 2zM278 112l2 1l0-1l2 1l1 1l3 1l-1 1l-5-1l-6-2l0-2l2 0zM330 110l-2 2l-2-2l2 0l0-1l0 1l1 0l1-1l0-2zM309 102l0 3l1 1l1-2l2-1l1 0l7 4l2 3l2 1l0 1l-1 0l0 2l2 3l1 0l0 1l2 1l-1 1l-3-1l-2-4l-2-1l-1 1l0 2l-1 0l-2 0l-1-2l-1 0l-2 1l1-3l-1-3l-5-4l-1 1l-1-2l2-1l-2 0l-2-3l2-1l2 1zM298 97l-1 2l-1 0l-4 0l-1 1l2 2l0-1l2 0l-2 2l2 7l-1 0l1-2l-1 1l-1-1l0-4l-1 1l0 5l-1 0l0-4l-1-1l1-7l2-1l2 1l1 0l2-2zM302 97l0 2l-1 0l0 1l1 1l-1-1l0-4l0-1zM274 111l-1 0l-3-4l-4-8l-1-3l-3-6l-1-1l3 0l4 6l1 0l3 4l-1 2l1 0l1 3l1 0l1 1zM289 96l1 2l-1 0l-1 3l-1 1l0 5l0-1l-2 1l0-1l-2-1l-1 1l-1-1l-1 0l-2-6l1-4l1 1l1 0l0-2l2-1l5-7l1 2l1 1l-2 4zM299 83l0 3l0 1l0-2l-1 1l0 3l-1-2l0-2l-1-1l-1 1l-1 1l0-2l2-1l0 1l1-2l1 0l0-1l1 1zM244 87l-1 1l0-2l0-6l2 5zM293 64l1 1l0-1l0 3l-1 2l1 3l2 1l0 2l-1-1l0-1l0 1l-1-1l-2 0l1-1l-1-1l0 1l0-1l-1-3l1 1l0-5zM58 62l2 0l2 1l1 1l-1 1l-2-1l-1 2l-1-1l-2 0l-1 0l0-1l3 0l-1-2zM280 64l-1 1l-1-1l0-2l2-1zM49 57l2 0l3 3l2 1l-1 1l-4 0l1-1l-1-1l-1-1l-5-2l-1 1l-1 0l1-1l2-1zM293 57l-1 1l0-2l0-3l1-1l1 1zM165 31l-1 2l-1 0l-2-1l0-1zM157 27l1 1l-1 2l-1 0l0-3zM317 33l-1 3l-4 1l-1 1l-1 0l0-1l-5 1l1 1l-2 3l0-2l-1-1l4-4l3 0l2-3l1 1l2-2l1-4l1-1l1 2zM320 22l2 0l0 2l-1 0l-1 1l-2-1l-1 2l-1 0l-1-1l1-2l1 0l1-3zM78 14l-1 1l1-1l0 1l3 1l-1 1l1-1l1 2l-1 1l-1 0l0-1l-2 1l1-1l-2 0l-3 0l0-1l2-3l2-1zM320 14l1 2l-1 0l-1 1l1 2l0 1l-1-1l-1 1l0-4l0-2l0-2l0-1l1-1l-1 0l1 0zM137 12l-3 0l1-1l-1-1l2-1l2 0l1 0zM142 5l-1 1l2 0l-1 2l1 0l3 3l2 0l-1 1l0 1l-8 2l0-1l3-1l-3-1l2 0l-1-2l2 1l0-1l-2-1l0-1l-1 0l-1-1l2-2zM344 5l-2 0l2 1l0 2l-1 0l-1 0l1 1l-3 1l0 1l-2 0l0 1l-2 1l-2-5l1-1l1-1l2 0l6-3l0-1l-4 1l-1-1l-3 0l-3 2l1 0l-5 1l0-1l-1 0l-10 1l-8 4l3 1l3 0l1 1l0 1l-1 1l0 4l-2 2l-5 4l-1 1l-2 0l-2 1l-1 2l-2 2l-1 0l2 1l1 3l-1 3l-3 1l0-4l1 0l-1-1l-2-1l1-2l-1-1l-4 2l1-2l-1-1l-5 3l3 3l1-2l2 1l0 1l-1 0l-3 3l2 1l2 4l0 2l-1 0l1 1l-1 3l-3 6l-4 4l-2 1l0-1l-4 2l0 2l-1 0l0-2l-2-1l-3 4l0 1l4 7l0 4l0 3l-5 6l0-3l-2-1l-1-3l-2-1l0-1l-1 0l-1 8l1 0l1 3l3 4l1 8l-1 0l-2-3l-2-7l-2-4l0 1l1-7l-2-10l-2 2l-2 0l0-4l-3-8l-1 0l-1 1l-1 0l-3 1l0 2l-2 1l-3 5l0 1l-3 1l0 10l-1 1l0 2l-1 0l-1 2l-1-2l-4-13l-1-10l-2 1l-1 0l-1-2l0-1l0-1l-2-2l-2-2l-6 0l-5-1l-1-2l-2 1l-4-2l-1-4l-3 0l1 4l2 2l0 3l1-2l1 3l2 0l3-4l1 4l2 1l1 2l-1 4l-1 0l0 2l-3 3l0 1l-4 1l0 2l-3 1l-1 2l-4 1l-1 1l-1 0l-1-8l-5-8l-1-4l-1-1l-3-7l0-2l-1 3l-2-4l4 11l0 1l1 2l1 6l1 1l1 4l5 6l0 1l0 1l2 2l8-3l0 3l-4 12l-9 13l-2 4l0 4l1 1l-1 3l2 4l0 7l-1 4l-3 2l-3 4l1 4l0 4l-4 2l1 1l-1 5l-5 6l-3 2l-4 0l-2 1l-1 0l-2-1l0-4l-4-7l-1-9l-3-7l0-5l2-7l0-2l-2-11l-4-8l2-8l-1-1l-1-2l-3 1l-2-4l-3 1l-5 2l-3-1l-3 2l-2-1l-4-5l-3-7l-2-2l-1-3l-1-2l2-2l0-4l-1-7l3-8l2-3l2 0l2-3l0-2l0-2l3-3l2-2l4 1l4-3l9 0l1-1l1 0l0 1l1 0l0 1l0 1l-1 3l6 2l1 2l4 2l1-2l0-2l2-1l4 2l5 2l2-1l2 1l0-1l2 0l1 0l1-5l1-4l-2 0l-1 1l-2 0l-1-1l-2 1l-3-1l-1-2l0-1l-1-1l2-1l2 0l0-1l3 0l2-2l2 0l4 2l3 0l1-2l0-1l-6-3l2-1l-1-1l2-1l-5 1l0 1l2 1l-3 1l-1 0l0-1l-1 0l1-1l-3-1l-1 2l-1 0l-2 4l2 2l-2 0l-1 1l-1-1l-1 0l-1 0l0 1l-2 0l2 4l-1-1l0 3l-1 0l-1-1l-1-2l-2-3l0-2l-4-3l-1-2l-1 0l0-1l-1 0l-1 1l0 1l3 3l1 0l0 1l3 2l0 1l-2-1l0 1l1 0l-1 1l-1 1l0-1l-1-2l-4-2l-2-2l0-1l-1-1l-3 2l-5 0l0 2l-2 1l-2 2l1 1l-3 3l-3 0l-1 1l-1-1l-3 0l0-2l-1-1l1-3l-1-3l2-1l7 0l1 0l0-3l-2-2l-2-1l0-1l4 0l-1-1l2 0l2 0l1-1l2-1l1-2l5-1l0-2l0-1l3-1l-1 1l1 0l-2 1l2 2l2-1l2 1l4-1l3 0l2 0l-1-2l1-1l1 0l2 1l0-2l-1-1l7 0l-1-1l-7 1l-1-1l-1-2l2-1l-2 0l-4 1l0 1l2 2l-3 1l-1 3l-4 0l-3-4l-2 1l-3 0l-1-3l5-2l187 0zM205 26l2 2l-1 0l-1 2l0 2l4 1l2 0l0-3l-1-1l1-1l-1 0l0-1l2 0l-1-2l-1 1l0 1l-1-3l-1 0l-1-2l1 0l0-1l2 0l0-2l-2-1l-4 2l-2 2zM36 0l-5 3l0 2l2 0l1 2l1-1l7 2l4 1l0 2l3 2l1-1l-1-3l4-2l-1-1l-2-1l2-1l-1-3l1 0l4 0l5 2l1 2l2 0l3-2l4 4l5 2l2 2l0 1l-5 2l-8 0l-6 5l3-2l5-1l1 0l-1 1l0 3l2 0l2 0l1-2l1 2l-7 3l-1 0l0-1l2-1l-3 0l-3 2l-1 1l0 1l1 1l-5 1l2 0l-2 0l-1 3l-1-1l1 2l-1 1l-1-2l0 1l-1 0l1 0l1 4l-4 3l-3 4l2 7l-1 3l-1 0l-1-1l-2-7l-2 1l-1-2l-4 1l0 1l-4-1l-2 1l-4 4l1 2l-1 6l2 7l2 1l4-1l0-1l1-3l2-1l2 0l-1 6l-1-1l0 4l0 1l5 0l1 1l0 8l2 4l1 0l2-1l3 2l2-2l1-3l2 0l2-2l-1 1l1 5l0-2l0-2l2 0l0-2l2 3l2 0l2 1l1-1l3 0l-1 0l0 1l2 1l0 2l2 1l1 2l1 2l4 0l3 3l1 5l1 0l-1 3l1 1l2 0l0 2l1-2l3 2l1 3l1-1l2 1l2 0l4 4l1 0l2 4l-1 4l-4 7l-1 9l-2 8l-1 1l-4 1l-3 3l-1 2l-1 4l-6 10l-1 1l-2 0l-2-2l0 1l1 1l0 1l1 1l-1 3l-2 0l-4 1l0 1l-14 0l1-1l-1-3l1 0l2-7l0-6l1-2l1-14l-1-3l-1-2l-6-5l-4-14l-2-2l0-1l0-2l2-4l-1 1l-1-1l0-3l1-3l2-1l0-3l2-2l-1-9l-2-1l-1 2l1 1l-2 0l0-1l-3-1l-1-3l-1 1l0-1l0-2l-3-3l0-1l-1 0l-3-1l-4-4l-3 1l-8-5l-2-3l0-3l-1-2l-4-5l0-2l-2-2l-2-2l-1-4l-2-1l0 3l4 6l1 4l2 2l-1 0l-3-3l0-2l-3-3l1 0l0-2l-2-1l-2-6l-1-2l-3 0l-3-6l0-14l1 1l-1-2l0-16zM67 0l0 1l-5-1l3 1l-3 0l-5-1zM96 0l-2 1l0 1l-1 2l-2 0l-4-1l-4-3z';
  const WH = 171, PX = (lo) => (lo + 120) * (340 / 280), PY = (la) => 99.35 - 110.538 * Math.sin((la * Math.PI) / 180);
  const poly = (pts) => 'M' + pts.map(([lo, la]) => `${f(PX(lo))} ${f(PY(la))}`).join('L') + 'Z';
  // Where tropical rainforest grows, drawn roughly and cut to the land.
  const RAIN = [
    [[-91, 17.5], [-87, 16], [-83, 15.5], [-82, 10], [-77.5, 9.5], [-77, 7], [-80, 7], [-84, 8.5], [-86, 12], [-92, 15.5]],
    [[-79.5, 1.5], [-77.5, 7], [-76, 7.5], [-75, 4], [-70, 5.5], [-64, 6.5], [-60, 8.5], [-54, 6.5], [-50, 2], [-46, -1], [-47, -5], [-52, -8], [-57, -11], [-63, -12.5], [-69, -14], [-74, -12], [-78, -6], [-80.5, -1]],
    [[-38.5, -13], [-41, -15], [-42, -20], [-46, -23.3], [-44, -24], [-38, -18]],
    [[-13.5, 9.5], [-9, 8], [-4, 6.8], [-2, 6], [-2, 4], [-9, 3.8], [-14, 8]],
    [[4.5, 7], [9, 6.5], [14, 4], [22, 4], [29, 3], [30, 0], [28.5, -4], [22, -5], [15, -4.5], [11.5, -5], [8, 0], [8, 3.5]],
    [[50.5, -13], [50.5, -17], [48.5, -24], [46.8, -24.5], [48, -18], [49, -14.5]],
    [[74, 15.5], [75.6, 12.5], [77.6, 8], [76, 8], [74, 12.5]],
    [[79.5, 7.8], [80.8, 7.4], [81, 6], [79.5, 5.6]],
    [[92, 22], [94.6, 20], [96, 17], [98.5, 15.5], [99.5, 11], [101, 7], [103.5, 5.5], [105, 1.5], [110, 3], [116, 8], [119, 12], [120.5, 18.5], [123.5, 18.5], [127.5, 9], [126, 3], [132, 1], [142, -2], [152, -4], [152, -11.5], [146, -9.5], [141, -7.5], [136, -5.5], [130, -5], [124, -6], [116, -5], [109, -8.3], [104.5, -7.5], [98, -1], [94.5, 6], [97.5, 8], [97, 14], [93.5, 17]],
    [[142.6, -10.5], [143.8, -14], [146.6, -18.5], [145.2, -18.6], [142.4, -13]],
  ];
  // Stretches of coast with mangroves: [longitude, latitude].
  const MANG = [[-81, 25.3], [-109, 25], [-91.5, 18.6], [-88, 17], [-83.3, 12], [-78, 8], [-77.4, 3], [-80, -3], [-61, 9], [-56, 6], [-50, 0.8], [-45, -2], [-35.2, -7], [-39, -14.5], [-46, -24], [-16.6, 13.5], [-14.5, 10.4], [-12.6, 7.6], [6.3, 4.4], [9.4, 3.6], [9.4, -0.3], [12.6, -6.4], [40.3, -2.8], [39.4, -7.8], [36.8, -18], [44.4, -19], [45.6, -15.8], [55, 26.2], [67.4, 23.8], [70.4, 22.4], [82.2, 16.5], [89, 21.8], [94.6, 16.2], [98.4, 12], [100.5, 5.2], [103.6, 1.3], [105.9, -3], [109.4, 0.4], [117.4, 3.6], [116.6, -1.6], [106.8, 9.4], [123.4, 8], [120.6, -4], [133.6, -2.6], [138.4, -7.8], [144.4, -7.7], [131, -12], [136.6, -12.4], [141.4, -15], [146, -18.6], [153, -27], [123.6, -17], [110, 20.2]];
  let clipNo = 0;
  /** o.rain, o.mang: show where each grows; o.names: write the lines' names. */
  function world(o = {}) {
    const id = `rf-clip-${++clipNo}`;
    let g = `<rect class="rf-ocean" width="340" height="${WH}"/><path class="rf-land" d="${LAND}"/>`;
    if (o.rain) g += `<clipPath id="${id}"><path d="${LAND}"/></clipPath><g clip-path="url(#${id})">${RAIN.map((q) => `<path class="rf-rain" d="${poly(q)}"/>`).join('')}</g>`;
    g += `<path class="rf-lat" d="M0 ${f(PY(23.44))}H340M0 ${f(PY(-23.44))}H340"/><path class="rf-lat eq" d="M0 ${f(PY(0))}H340"/>`;
    if (o.mang) g += MANG.map(([lo, la]) => `<circle class="rf-mang" cx="${f(PX(lo))}" cy="${f(PY(la))}" r="2.7"/>`).join('');
    if (o.names !== false) g += `<text class="rf-tick halo" x="3" y="${f(PY(23.44) - 4)}">23½° N</text><text class="rf-tick halo" x="3" y="${f(PY(0) - 4)}">0°</text><text class="rf-tick halo" x="3" y="${f(PY(-23.44) - 4)}">23½° S</text>`
      + K.text(PX(-28), PY(23.44) - 4, 'Tropic of Cancer', 'lab') + K.text(PX(-19), PY(0) - 4, 'Equator', 'lab') + K.text(PX(76), PY(-23.44) + 14, 'Tropic of Capricorn', 'lab');
    return g;
  }

  /* leaves, drawn large */
  function leafBig(kind, cx, cy, r, o = {}) {
    let g = `<circle class="rf-panel" cx="${cx}" cy="${cy}" r="${r}" style="stroke:var(--ink)"/>`;
    const s = r / 40, P = (x, y) => `${f(cx + x * s)} ${f(cy + y * s)}`;
    if (kind === 'thin') g += `<path class="rf-leaf c" d="M${P(0, -18)}Q${P(9, -4)} ${P(0, 14)}Q${P(-9, -4)} ${P(0, -18)}Z"/><path class="thin" d="M${P(0, -26)}V${f(cy + 12 * s)}"/>`;
    if (kind === 'drip') g += `<path class="rf-leaf b" d="M${P(0, -27)}C${P(22, -24)} ${P(24, 4)} ${P(5, 15)}Q${P(1.6, 18)} ${P(0, 31)}Q${P(-1.6, 18)} ${P(-5, 15)}C${P(-24, 4)} ${P(-22, -24)} ${P(0, -27)}Z"/><path class="thin" d="M${P(0, -34)}V${f(cy + 26 * s)}M${P(0, -14)}L${P(12, -20)}M${P(0, -14)}L${P(-12, -20)}M${P(0, -2)}L${P(15, -9)}M${P(0, -2)}L${P(-15, -9)}M${P(0, 9)}L${P(10, 3)}M${P(0, 9)}L${P(-10, 3)}"/>${K.drop ? K.drop(cx, cy + (31 + 6 * ((o.t || 0) % 1)) * s, 0.8 * s) : ''}`;
    if (kind === 'salt') {
      g += `<path class="rf-leaf" d="M${P(0, -27)}C${P(18, -20)} ${P(18, 14)} ${P(0, 27)}C${P(-18, 14)} ${P(-18, -20)} ${P(0, -27)}Z"/><path class="thin" d="M${P(0, -34)}V${f(cy + 24 * s)}"/>`;
      [[-7, -12], [6, -15], [8, -3], [-9, 0], [-5, 9], [6, 8], [2, 17], [-3, -20], [10, 4], [-10, -6]].forEach(([x, y]) => { g += `<rect class="pap" x="${f(cx + x * s - 1.8)}" y="${f(cy + y * s - 1.8)}" width="3.6" height="3.6" style="stroke-width:.9"/>`; });
    }
    return g;
  }

  S.forest = { rainforest, shoreline, world, mtree, rtree, leafy, fern, leafBig, mud, LAYER, layerAt, LOW, HIGH, TOP, ZX, LH, MH, WH, G0, U, yAt, PX, PY };

  /* ---------- shared bits ---------- */
  function stage(w, W, H) {
    const box = el('div', 'rf-stage'); w.appendChild(box);
    box.innerHTML = `<svg class="clp-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`;
    return box.querySelector('svg');
  }
  const chipRow = (list, on, dis) => list.map(([id, name]) => `<button type="button" data-c="${id}" aria-pressed="${id === on}"${dis ? ' disabled' : ''}>${name}</button>`).join('');
  const refocus = (host, sel) => { const n = host.querySelector(sel); if (n) n.focus({ preventScroll: true }); };
  const keyTap = (svg, sel, go) => svg.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const t = ev.target.closest(sel); if (t) { ev.preventDefault(); go(t); } });

  /* ---------- layers ---------- */
  // Light: about 2% reaches the floor and 5% the undergrowth (see the topic file); in between it is drawn as a smooth curve.
  const light = (m) => (m >= 42 ? 100 : m >= 20 ? 5 + 95 * Math.pow((m - 20) / 22, 2) : 2 + 3 * (m / 20));
  const LIFE = {
    floor: 'The forest floor, at the foot of the undergrowth. It is dim, damp and still. Fallen leaves rot quickly in the warmth, and few plants can grow.',
    under: 'Ferns, shrubs, and young trees waiting for a gap in the roof above. Many have large leaves, to catch the little light there is.',
    canopy: 'Crowns pressed together into a roof of leaves. Most of the forest’s animals live here, and ferns and orchids grow on the branches.',
    emergent: 'A few giants stand above the roof, in full sun and in the wind.',
  };
  // cfg.goal: { visit: true } or { stop: 'canopy' }; cfg.start: metres.
  S.widget('layers', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let m = cfg.start || 0, done = false;
    const seen = new Set([layerAt(m)]);
    const w = el('div', 'rf-w'); host.appendChild(w);
    const svg = stage(w, 340, LH);
    const sl = el('label', 'rf-slide'); sl.innerHTML = `<span>Climb</span><input type="range" min="0" max="55" step="1" value="${m}" aria-label="Height above the ground, in metres"><span class="v"></span>`;
    const inp = sl.querySelector('input'); w.appendChild(sl);
    const card = el('div', 'rf-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cp = el('div', 'hs-cap'); w.appendChild(cp);
    function paint() {
      const L = layerAt(m), pc = Math.max(1, Math.round(light(m))), y = yAt(m);
      let g = rainforest({ hi: L, labels: [...seen], labx: 163 });
      g += `<path class="rf-rope" d="M213 ${f(yAt(55))}V${G0}"/>${K.person(213, Math.min(G0, y + 6), 0.8, { arms: 'up' })}`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A slice through a tropical rainforest. The climber is ${m} metres up, in the ${L === 'emergent' ? 'emergent layer' : LAYER[L].name.toLowerCase()}.`);
      sl.querySelector('.v').textContent = `${m} m`;
      card.innerHTML = `<h4>${LAYER[L].name}</h4><p class="k">Light: ${pc >= 99 ? 'full sunlight' : `about ${pc >= 10 ? Math.round(pc / 5) * 5 : pc}% of the sunlight above the forest`}</p><p>${m <= 2 ? LIFE.floor : LIFE[L]}</p>`;
      cp.textContent = goal && goal.visit && seen.size < 3 ? `${seen.size} of 3 layers reached` : 'A drawing, not one real forest. Heights and light are typical values.';
    }
    inp.addEventListener('input', () => { if (done) { inp.value = m; return; } m = +inp.value; seen.add(layerAt(m)); paint(); ctx.changed(); });
    paint();
    return {
      ready: () => (goal && goal.visit ? seen.size === 3 : true),
      check() {
        if (!goal || goal.visit) return { ok: true };
        if (layerAt(m) === goal.stop) { done = true; return { ok: true }; }
        return { ok: false, msg: `At ${m} m the climber is in the ${LAYER[layerAt(m)].name.toLowerCase()}, where about ${Math.max(1, Math.round(light(m)))}% of the light arrives. ${goal.hint || ''}` };
      },
      retry() { done = false; },
      reveal() { if (goal && goal.visit) Object.keys(LAYER).forEach((k) => seen.add(k)); if (goal && goal.stop) m = Math.round((LAYER[goal.stop].a + LAYER[goal.stop].b) / 2); inp.value = m; paint(); },
      lock(on) { done = !!on; inp.disabled = !!on; },
    };
  });

  /* ---------- shore ---------- */
  const TIDE = { low: LOW, high: HIGH, top: TOP }, TWORD = { low: 'low tide', high: 'high tide', top: 'the highest tide' };
  const ZONES = [['coast', 'Coastal'], ['middle', 'Middle'], ['inland', 'Inland']];
  const ZTEXT = {
    coast: { t: 'Coastal zone', trees: 'Avicennia and Sonneratia', x: 'The first ground the tide covers and the last it leaves. The water is the saltiest and the mud the softest. Trees here have short roots standing up out of the mud, like pencils or cones.' },
    middle: { t: 'Middle zone', trees: 'Rhizophora', x: 'Flooded by each high tide. The trees stand on prop roots, which arch out from the trunk and hold it up in the mud.' },
    inland: { t: 'Inland zone', trees: 'Bruguiera', x: 'The highest and firmest ground, reached only by the highest tides, so less salt water comes here. Some roots rise and bend back into the mud, like knees.' },
  };
  const PLANTS = [
    { id: 'knee', name: 'Bruguiera', fact: 'Stands less salt than Avicennia, and often grows behind it.', home: 'inland', no: { coast: 'Bruguiera stands less salt than Avicennia. The coastal zone is where the water is saltiest.', middle: 'Which zone is left for a tree that must be flooded every day? Bruguiera stands less salt, so it can go farther back.' } },
    { id: 'pencil', name: 'Avicennia', fact: 'Among the best at standing salt, and often the first tree to grow on newly laid mud.', home: 'coast', no: { middle: 'New mud is laid down at the edge of the sea. Which zone is that?', inland: 'Ground far from the sea is old and firm. New mud is laid down at the edge of the sea.' } },
    { id: 'prop', name: 'Rhizophora', fact: 'Grows on mud flooded every day, held up by prop roots.', home: 'middle', no: { coast: 'Another of these trees stands more salt and is the first to grow on new mud. It takes the zone nearest the sea.', inland: 'Only the highest tides reach the inland zone. Rhizophora grows where the mud is flooded every day.' } },
  ];
  // cfg.goal: { visit: true } (open every zone, and see both tides) or { plant: true }.
  S.widget('shore', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, planting = !!(goal && goal.plant);
    let tide = cfg.tide || 'low', lv = TIDE[tide], zone = null, frozen = false, raf = 0;
    const put = {}, bad = new Set(), seen = new Set(), tides = new Set([tide]);
    const w = el('div', 'rf-w'); host.appendChild(w);
    const svg = stage(w, 340, MH);
    const tb = el('div', 'hs-pick'); tb.setAttribute('role', 'group'); tb.setAttribute('aria-label', 'The tide'); w.appendChild(tb);
    const list = planting ? el('div', 'rf-rows') : null, card = planting ? null : el('div', 'rf-card'), zb = planting ? null : el('div', 'hs-pick');
    if (zb) { zb.setAttribute('role', 'group'); zb.setAttribute('aria-label', 'The zones'); w.appendChild(zb); }
    if (card) { card.setAttribute('aria-live', 'polite'); w.appendChild(card); }
    if (list) w.appendChild(list);
    const cp = el('div', 'hs-cap'); w.appendChild(cp);
    function draw() {
      const T = planting ? {} : null;
      if (planting) PLANTS.forEach((q) => { if (put[q.id]) (T[put[q.id]] = T[put[q.id]] || []).push(q.id); });
      let g = shoreline({ level: lv, lines: true, names: true, hi: planting ? null : zone, trees: T });
      g += K.text(18, lv - 6 < 20 ? 20 : lv - 6, 'sea', 'lab2');
      if (!planting) g += ZONES.map(([z, n]) => `<g class="rf-tap" data-z="${z}" tabindex="0" role="button" aria-label="${n} zone"><rect class="rf-hit" x="${ZX[z][0]}" y="20" width="${ZX[z][1] - ZX[z][0]}" height="200"/><rect class="rf-ring" x="${ZX[z][0] + 2}" y="22" width="${ZX[z][1] - ZX[z][0] - 4}" height="180" rx="6"/></g>`).join('');
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A slice through a mangrove from the sea to dry land, at ${TWORD[tide]}, with its coastal, middle and inland zones.`);
    }
    function paint() {
      draw();
      tb.innerHTML = chipRow([['low', 'Low tide'], ['high', 'High tide'], ['top', 'Highest tide']], tide);
      if (planting) {
        list.innerHTML = PLANTS.map((q) => `<div class="rf-row${bad.has(q.id) ? ' bad' : ''}"><p><b>${q.name}.</b> <span>${q.fact}</span></p><div class="rf-segs" role="group" aria-label="Zone for ${q.name}">${ZONES.map(([z, n]) => `<button type="button" data-p="${q.id}" data-to="${z}" aria-pressed="${put[q.id] === z}"${frozen ? ' disabled' : ''}>${n}</button>`).join('')}</div></div>`).join('');
        cp.textContent = 'A drawing. On a real shore the zones overlap.';
      } else {
        zb.innerHTML = chipRow(ZONES, zone);
        const Z = zone && ZTEXT[zone];
        card.innerHTML = Z ? `<h4>${Z.t}</h4><p class="k">Trees: ${Z.trees}</p><p>${Z.x}</p>` : '<h4>From the sea to dry land</h4><p>Change the tide, then tap a zone.</p>';
        cp.textContent = goal && (seen.size < 3 || tides.size < 2) ? `${seen.size} of 3 zones opened${tides.size < 2 ? '. Change the tide too.' : ''}` : 'A drawing. On a real shore the zones overlap.';
      }
    }
    function setTide(id) {
      if (id === tide) return;
      tide = id; tides.add(id); cancelAnimationFrame(raf);
      const a = lv, b = TIDE[id];
      if (S.reducedMotion()) lv = b;
      else { let t0 = 0; const run = (now) => { if (!w.isConnected) return; t0 = t0 || now; const u = Math.min(1, (now - t0) / 1400); lv = K.lerp(a, b, K.ease(u)); draw(); if (u < 1) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run); }
      paint(); refocus(tb, `[data-c="${id}"]`); ctx.changed();
    }
    function open(z) { zone = z; seen.add(z); paint(); ctx.changed(); }
    tb.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (b) setTide(b.dataset.c); });
    if (zb) zb.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (b) { open(b.dataset.c); refocus(zb, `[data-c="${zone}"]`); } });
    svg.addEventListener('click', (ev) => { const b = ev.target.closest('[data-z]'); if (b) open(b.dataset.z); });
    keyTap(svg, '[data-z]', (t) => { open(t.dataset.z); refocus(svg, `[data-z="${zone}"]`); });
    if (list) list.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-p]'); if (!b || frozen) return;
      put[b.dataset.p] = b.dataset.to; bad.delete(b.dataset.p); paint(); refocus(list, `[data-p="${b.dataset.p}"][data-to="${b.dataset.to}"]`); ctx.changed();
    });
    paint();
    return {
      ready: () => (planting ? PLANTS.every((q) => put[q.id]) : goal && goal.visit ? seen.size === 3 && tides.size > 1 : true),
      check() {
        if (!planting) return { ok: true };
        const no = PLANTS.filter((q) => put[q.id] !== q.home);
        no.forEach((q) => bad.add(q.id)); paint();
        return no.length ? { ok: false, msg: no[0].no[put[no[0].id]] } : { ok: true };
      },
      retry() { frozen = false; bad.clear(); paint(); },
      reveal() { if (planting) { PLANTS.forEach((q) => { put[q.id] = q.home; }); bad.clear(); } else { ZONES.forEach(([z]) => seen.add(z)); tides.add('low'); tides.add('high'); } paint(); },
      lock(on) { frozen = !!on; if (planting) paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- climes: a map and its climographs ---------- */
  // Monthly means of temperature (degrees C) and rainfall (mm); sources in the topic file.
  const PLACES = {
    sin: { k: 'A', name: 'Singapore', lo: 103.8, la: 1.35, dx: 0, dy: 0, T: [26.8, 27.3, 27.8, 28.2, 28.6, 28.5, 28.2, 28.1, 28.0, 27.9, 27.2, 26.8], R: [221.6, 105.1, 151.7, 164.3, 164.3, 135.3, 146.6, 146.9, 124.9, 168.3, 252.3, 331.9], yes: true },
    man: { k: 'B', name: 'Manaus, Brazil', lo: -60, la: -3.1, T: [26.6, 26.6, 26.6, 26.7, 27.0, 27.3, 27.5, 28.2, 28.6, 28.5, 28.0, 27.2], R: [305.6, 296.8, 320.9, 331.0, 233.3, 117.2, 67.1, 56.1, 79.0, 113.9, 188.0, 253.5], yes: true },
    cai: { k: 'C', name: 'Cairo, Egypt', lo: 31.2, la: 30, T: [14.4, 15.6, 18.3, 21.8, 25.6, 28.2, 29.1, 29.2, 27.6, 24.6, 20.0, 15.9], R: [4.8, 3.8, 6.3, 1.3, 0.2, 0, 0, 0, 0, 0.7, 4.3, 3.4], no: 'Cairo is hot enough in summer. Now add up its rain bars.' },
    kis: { k: 'D', name: 'Kisangani, DR Congo', lo: 25.2, la: 0.5, T: [26, 26, 26, 26, 26, 25.5, 24, 24, 24.5, 25, 24.5, 25], R: [53, 84, 178, 158, 137, 114, 132, 165, 183, 218, 198, 84], yes: true },
    lon: { k: 'E', name: 'London, UK', lo: -0.1, la: 51.5, T: [5.6, 5.8, 7.9, 10.5, 13.7, 16.8, 19.0, 18.7, 15.9, 12.3, 8.4, 5.9], R: [58.8, 45.0, 38.8, 42.3, 45.9, 47.3, 45.8, 52.8, 49.6, 65.1, 66.6, 57.1], no: 'London has some rain in every month. Now look at its temperature line, and at the year’s total.' },
    mum: { k: 'F', name: 'Mumbai, India', lo: 72.9, la: 19.1, T: [24.6, 25.3, 27.6, 28.8, 30.2, 29.3, 27.9, 27.8, 27.9, 29.0, 28.0, 25.8], R: [0.2, 0.2, 0.1, 0.1, 7.3, 526.3, 919.9, 560.8, 383.5, 91.3, 11.0, 1.6], no: 'Mumbai’s total is high. Now look at when the rain falls: what would a tree drink from December to April?' },
  };
  const PID = Object.keys(PLACES), MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const group = (n) => String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1,');
  const stats = (P) => ({ rain: Math.round(sum(P.R) / 10) * 10, mean: Math.round((sum(P.T) / 12) * 10) / 10 });
  const CH = 176, X0 = 32, BW = 23, Y0 = 146, YH = 120;
  function climograph(P, on) {
    let g = `<rect class="sky" width="340" height="${CH}"/>`;
    for (let i = 0; i <= 4; i++) { const y = Y0 - (YH * i) / 4; g += `<path class="rf-grid" d="M${X0} ${y}H${X0 + 276}"/><text class="rf-tick" x="${X0 - 5}" y="${y + 4}" text-anchor="end">${i * 10}</text><text class="rf-tick" x="${X0 + 280}" y="${y + 4}">${i * 250}</text>`; }
    g += `<text class="rf-tick" x="4" y="13">°C</text><text class="rf-tick" x="336" y="13" text-anchor="end">mm of rain</text>`;
    P.R.forEach((r, i) => { const h = (YH * r) / 1000; g += `<rect class="rf-bar${i === on ? ' on' : ''}" x="${X0 + i * BW + 3.5}" y="${f(Y0 - h)}" width="${BW - 7}" height="${f(Math.max(h, r > 0 ? 0.8 : 0))}"/>`; });
    const TY = (t) => Y0 - (YH * t) / 40, TX = (i) => X0 + (i + 0.5) * BW;
    g += `<path class="rf-temp" d="${P.T.map((t, i) => `${i ? 'L' : 'M'}${f(TX(i))} ${f(TY(t))}`).join('')}"/>` + P.T.map((t, i) => `<circle class="rf-dot${i === on ? ' on' : ''}" cx="${f(TX(i))}" cy="${f(TY(t))}" r="${i === on ? 4.4 : 2.8}"/>`).join('');
    g += `<path class="rf-axis" d="M${X0} ${Y0}H${X0 + 276}"/>` + MON.map((m, i) => `<text class="rf-tick" x="${f(TX(i))}" y="${Y0 + 16}" text-anchor="middle">${m[0]}</text>`).join('');
    g += MON.map((m, i) => `<rect class="rf-hit rf-tap" data-m="${i}" x="${X0 + i * BW}" y="16" width="${BW}" height="${CH - 18}"/>`).join('');
    return g;
  }
  // cfg.place: one place's graph with no map; cfg.data: { name, T, R }, any other place's graph, from its own twelve means; cfg.goal: { judge: true }; cfg.on: the place shown first.
  S.widget('climes', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, judge = !!(goal && goal.judge);
    const one = cfg.data ? '*' : cfg.place || null, at0 = (id) => (id === '*' ? cfg.data : PLACES[id]);
    let at = one || cfg.on || 'sin', month = null, frozen = false;
    const say = {}, bad = new Set();
    const w = el('div', 'rf-w'); host.appendChild(w);
    const map = one ? null : stage(w, 340, WH);
    const pick = one ? null : el('div', 'hs-pick'); if (pick) { pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'Places'); w.appendChild(pick); }
    const ttl = el('div', 'rf-ask'); w.appendChild(ttl);
    const gr = stage(w, 340, CH);
    const key = el('div', 'rf-key', '<span><i class="l" style="background:var(--shu)"></i>Mean temperature</span><span><i style="background:color-mix(in srgb,#4A7FA8 62%,var(--paper))"></i>Rainfall</span>'); w.appendChild(key);
    const read = el('div', 'hs-note'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    const yn = judge ? el('div', 'rf-segs') : null; if (yn) { yn.style.width = '100%'; w.appendChild(yn); }
    const cp = el('div', 'hs-cap'); w.appendChild(cp);
    function paint() {
      const P = at0(at), st = stats(P);
      if (map) {
        let g = world({ names: true });
        PID.forEach((id) => { const q = PLACES[id], x = PX(q.lo), y = PY(q.la), cls = `${id === at ? ' on' : say[id] == null ? '' : say[id] ? ' y' : ' n'}${bad.has(id) ? ' bad' : ''}`; g += `<g class="rf-tap" data-at="${id}" tabindex="0" role="button" aria-label="${q.k}, ${q.name}"><circle class="rf-hit" cx="${f(x)}" cy="${f(Math.max(17, y))}" r="17"/><circle class="rf-pin${cls}" cx="${f(x)}" cy="${f(y)}" r="8.5"/><text class="rf-pint${id === at ? ' on' : ''}" x="${f(x)}" y="${f(y + 4.2)}">${q.k}</text></g>`; });
        map.innerHTML = g; map.setAttribute('aria-label', `A world map with six places marked. Chosen: ${P.name}.`);
        pick.innerHTML = PID.map((id) => `<button type="button" data-c="${id}" aria-pressed="${id === at}" aria-label="${PLACES[id].k}, ${PLACES[id].name}${say[id] == null ? '' : say[id] ? ', judged yes' : ', judged no'}">${PLACES[id].k}</button>`).join('');
      }
      ttl.textContent = `${one ? '' : P.k + '. '}${P.name}`;
      gr.innerHTML = climograph(P, month);
      gr.setAttribute('aria-label', `Climograph of ${P.name}. Rainfall for the year about ${group(st.rain)} millimetres; mean temperature ${st.mean} degrees.`);
      read.textContent = month == null ? `The year: about ${group(st.rain)} mm of rain, mean temperature ${st.mean} °C. Tap a month to read it.` : `${MON[month]}: ${P.T[month]} °C and ${Math.round(P.R[month])} mm of rain.`;
      if (yn) yn.innerHTML = [['1', 'Could grow here'], ['0', 'Could not']].map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${say[at] != null && +say[at] === +v}"${frozen ? ' disabled' : ''}>${n}</button>`).join('');
      cp.textContent = judge && Object.keys(say).length < PID.length ? `${Object.keys(say).length} of 6 places judged` : 'Averages over many years.';
    }
    const go = (id) => { at = id; month = null; paint(); ctx.changed(); };
    if (map) { map.addEventListener('click', (ev) => { const t = ev.target.closest('[data-at]'); if (t) go(t.dataset.at); }); keyTap(map, '[data-at]', (t) => { go(t.dataset.at); refocus(map, `[data-at="${at}"]`); }); }
    if (pick) pick.addEventListener('click', (ev) => { const t = ev.target.closest('[data-c]'); if (t) { go(t.dataset.c); refocus(pick, `[data-c="${at}"]`); } });
    gr.addEventListener('click', (ev) => { const t = ev.target.closest('[data-m]'); if (t) { month = month === +t.dataset.m ? null : +t.dataset.m; paint(); } });
    if (yn) yn.addEventListener('click', (ev) => { const t = ev.target.closest('[data-v]'); if (!t || frozen) return; say[at] = t.dataset.v === '1'; bad.delete(at); paint(); refocus(yn, `[data-v="${t.dataset.v}"]`); ctx.changed(); });
    paint();
    return {
      ready: () => !judge || PID.every((id) => say[id] != null),
      check() {
        if (!judge) return { ok: true };
        const no = PID.filter((id) => say[id] !== !!PLACES[id].yes);
        no.forEach((id) => bad.add(id));
        if (!no.length) { paint(); return { ok: true }; }
        at = no[0]; month = null; paint();
        const P = PLACES[at];
        return { ok: false, msg: P.yes ? `${P.name} has a mean temperature of ${stats(P).mean} °C and about ${group(stats(P).rain)} mm of rain. Compare that with the two conditions.` : P.no };
      },
      retry() { frozen = false; bad.clear(); paint(); },
      reveal() { if (judge) PID.forEach((id) => { say[id] = !!PLACES[id].yes; }); bad.clear(); paint(); },
      lock(on) { frozen = !!on; paint(); },
    };
  });

  /* ---------- fmap: where the two forests grow ---------- */
  // cfg.show: 'rain' | 'mang' | 'both'; cfg.goal: { visit: true } (both maps seen).
  S.widget('fmap', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let show = cfg.show || 'rain';
    const seen = new Set([show]);
    const w = el('div', 'rf-w'); host.appendChild(w);
    const svg = stage(w, 340, WH);
    const key = el('div', 'rf-key'); w.appendChild(key);
    const ch = el('div', 'hs-pick'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'What to show'); if (!cfg.static) w.appendChild(ch);
    const cp = el('div', 'hs-cap'); w.appendChild(cp);
    function paint() {
      const r = show !== 'mang', m = show !== 'rain';
      svg.innerHTML = world({ rain: r, mang: m });
      svg.setAttribute('aria-label', `A world map from 64 degrees north to 40 degrees south, with the Equator and the two tropics, showing ${r && m ? 'tropical rainforests and mangroves' : r ? 'tropical rainforests: Central and South America, West and Central Africa, Madagascar, and Southeast Asia to New Guinea' : 'mangroves: on coasts and river mouths, mostly between the two tropics'}.`);
      key.innerHTML = (r ? '<span><i style="background:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink))"></i>Tropical rainforest</span>' : '') + (m ? '<span><i class="o" style="background:var(--shu)"></i>A stretch of coast with mangroves</span>' : '');
      ch.innerHTML = chipRow([['rain', 'Rainforest'], ['mang', 'Mangroves'], ['both', 'Both']], show);
      cp.textContent = goal && !(seen.has('both') || seen.size > 1) ? 'Look at the mangroves too.' : 'Simplified. The forests are drawn roughly, and only some mangrove coasts are marked.';
    }
    ch.addEventListener('click', (ev) => { const t = ev.target.closest('[data-c]'); if (!t) return; show = t.dataset.c; seen.add(show); paint(); refocus(ch, `[data-c="${show}"]`); ctx.changed(); });
    paint();
    return { ready: () => !goal || seen.has('both') || seen.size > 1, check: () => ({ ok: true }), reveal() { seen.add('both'); show = 'both'; paint(); } };
  });

  /* ---------- coast: which spot would suit a mangrove ---------- */
  const SPOTS = {
    a: { k: 'A', x: 62, y: 128, name: 'An open beach', t: 'It faces the open sea. Waves break on it all day, and carry fine mud away.' },
    b: { k: 'B', x: 128, y: 62, name: 'A rocky headland', t: 'Bare rock, with deep water at its foot. Nothing settles here.' },
    c: { k: 'C', x: 218, y: 98, name: 'The river mouth, in a bay', t: 'Quiet water behind the headland. The river slows down here and drops its mud. Tides bring in salt water twice a day.' },
    d: { k: 'D', x: 296, y: 40, name: 'The riverbank, far inland', t: 'Mud and quiet water, but the tide does not reach this far. The water is fresh, and other trees fill the banks.' },
  };
  function bay(t = 0) {
    // land above and to the right; the sea below and to the left; a headland shelters the bay from the waves
    let g = '<rect class="rf-ocean" width="340" height="190"/>';
    for (let i = 0; i < 4; i++) { const u = ((t * 0.25 + i / 4) % 1), x = 6 + u * 34, y = 184 - u * 26 - i * 0; g += `<path class="gg-wv" d="M${f(x)} ${f(y)}q14 -10 30 -14" style="opacity:${f(1 - Math.abs(u - 0.5))}"/>`; }
    g += '<path class="rf-land" style="stroke:var(--ink2);stroke-width:1.3" d="M-2 -2H342V128Q318 132 292 126Q268 132 252 122L240 116Q226 108 212 112Q196 112 186 98Q176 84 164 86Q152 92 140 84Q122 74 112 82Q96 98 78 116Q54 136 26 142Q10 146 -2 150Z"/>';
    g += '<path d="M332 -4Q310 24 288 44Q262 66 240 84Q226 94 222 118" style="fill:none;stroke:color-mix(in srgb,#4A7FA8 60%,var(--paper));stroke-width:9;stroke-linecap:round"/>';
    g += '<path d="M190 104Q206 120 224 120Q246 124 262 128" style="fill:none;stroke:color-mix(in srgb,#6B5B4B 46%,var(--paper));stroke-width:9;stroke-linecap:round"/>';
    g += '<path class="ink" d="M96 100L104 92L112 100M112 88L121 79L130 90M136 92L144 84L152 94" style="stroke-width:1.2"/>';
    g += K.text(58, 178, 'waves from the open sea', 'lab2', 'start') + K.text(228, 148, 'mud', 'lab2') + K.text(262, 92, 'river', 'lab2', 'start') + K.text(52, 34, 'land', 'lab2');
    return g;
  }
  S.widget('coast', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let at = null, frozen = false, bad = false;
    const w = el('div', 'rf-w'); host.appendChild(w);
    const svg = stage(w, 340, 190);
    const ch = el('div', 'hs-pick'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Spots on the coast'); w.appendChild(ch);
    const card = el('div', 'rf-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cp = el('div', 'hs-cap', 'An imagined coast in the tropics, seen from above. The sea is warm all year.'); w.appendChild(cp);
    function paint() {
      svg.innerHTML = bay() + Object.entries(SPOTS).map(([id, q]) => `<g class="rf-tap" data-at="${id}" tabindex="0" role="button" aria-label="Spot ${q.k}, ${q.name}"><circle class="rf-hit" cx="${q.x}" cy="${q.y}" r="20"/><circle class="rf-pin${id === at ? ' on' : ''}${id === at && bad ? ' bad' : ''}" cx="${q.x}" cy="${q.y}" r="10.5"/><text class="rf-pint${id === at ? ' on' : ''}" x="${q.x}" y="${q.y + 4.2}">${q.k}</text></g>`).join('');
      svg.setAttribute('aria-label', `A plan of an imagined tropical coast with four spots marked.${at ? ` Chosen: ${SPOTS[at].k}, ${SPOTS[at].name}.` : ''}`);
      ch.innerHTML = chipRow(Object.entries(SPOTS).map(([id, q]) => [id, `Spot ${q.k}`]), at, frozen);
      card.innerHTML = at ? `<h4>${SPOTS[at].k}. ${SPOTS[at].name}</h4><p>${SPOTS[at].t}</p>` : '<h4>Four spots on one coast</h4><p>Tap each spot to read what it is like.</p>';
    }
    const go = (id) => { if (frozen) return; at = id; bad = false; paint(); ctx.changed(); };
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-at]'); if (t) go(t.dataset.at); });
    keyTap(svg, '[data-at]', (t) => { go(t.dataset.at); refocus(svg, `[data-at="${at}"]`); });
    ch.addEventListener('click', (ev) => { const t = ev.target.closest('[data-c]'); if (t) { go(t.dataset.c); refocus(ch, `[data-c="${at}"]`); } });
    paint();
    return {
      ready: () => !goal || !!at,
      check() { if (!goal || at === goal.find) return { ok: true }; bad = true; paint(); return { ok: false, msg: (goal.wrong || {})[at] || SPOTS[at].t }; },
      retry() { frozen = false; bad = false; paint(); },
      reveal() { if (goal) at = goal.find; bad = false; paint(); },
      lock(on) { if (goal) { frozen = !!on; paint(); } },
    };
  });

  /* ---------- roots ---------- */
  const ROOTS = {
    knee: { name: 'knee bend roots', tree: 'Bruguiera', t: 'A root rises out of the mud, bends, and goes back down, like a bent knee.' },
    pencil: { name: 'pencil roots', tree: 'Avicennia', t: 'Many thin roots stand straight up out of the mud, like pencils.' },
    prop: { name: 'prop roots', tree: 'Rhizophora', t: 'Roots grow out from the trunk and arch down into the mud, like props holding up a wall.' },
    cone: { name: 'cone roots', tree: 'Sonneratia', t: 'Thicker roots stand up out of the mud, wide at the foot and narrow at the tip, like cones.' },
  };
  const RORDER = ['knee', 'pencil', 'prop', 'cone'];
  // cfg.goal: { finds: [ids, in order] }
  S.widget('aerial', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let k = 0, at = null, bad = false, frozen = false;
    const w = el('div', 'rf-w'); host.appendChild(w);
    const ask = goal ? el('div', 'rf-ask') : null; if (ask) { ask.setAttribute('aria-live', 'polite'); w.appendChild(ask); }
    const svg = stage(w, 340, 250);
    const card = el('div', 'rf-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const found = () => (goal ? goal.finds.slice(0, k) : []);
    function paint() {
      let g = '<rect class="sky" width="340" height="250"/>';
      RORDER.forEach((id, i) => {
        const x = 8 + (i % 2) * 164, y = 8 + Math.floor(i / 2) * 119, cx = x + 80, gy = () => y + 92, ok = found().includes(id);
        g += `<g class="rf-tap" data-at="${id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="Drawing ${i + 1}: ${ROOTS[id].t}"><rect class="rf-panel" x="${x}" y="${y}" width="160" height="115" rx="8"/>${mtree(id, cx, gy, 1.3, { bare: true })}<path class="rf-mud" d="M${x + 1} ${y + 92}H${x + 159}V${y + 107}Q${x + 159} ${y + 114} ${x + 152} ${y + 114}H${x + 8}Q${x + 1} ${y + 114} ${x + 1} ${y + 107}Z"/><rect class="rf-ring${id === at ? (bad ? ' bad' : ' on') : ''}" x="${x}" y="${y}" width="160" height="115" rx="8"/>${ok || (!goal && id === at) ? K.text(cx, y + 108, cap(ROOTS[id].name), 'lab') : `<text class="rf-tick halo" x="${x + 10}" y="${y + 18}">${i + 1}</text>`}</g>`;
      });
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Four drawings of the roots of mangrove trees at low tide.${goal ? ` ${k} of ${goal.finds.length} found.` : ''}`);
      if (ask) ask.textContent = k < goal.finds.length ? `Tap the ${ROOTS[goal.finds[k]].name}.` : 'All four found.';
      card.innerHTML = at ? `<h4>${cap(ROOTS[at].name)}</h4><p class="k">On ${ROOTS[at].tree} trees</p><p>${bad ? 'Not the one asked for. ' : ''}${ROOTS[at].t}</p>` : '<h4>Four kinds of root</h4><p>All four are aerial roots: part of each stands in the air at low tide.</p>';
    }
    function go(id) {
      if (frozen) return;
      at = id; bad = false;
      if (goal && k < goal.finds.length) { if (id === goal.finds[k]) k += 1; else if (!found().includes(id)) bad = true; }
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-at]'); if (t) go(t.dataset.at); });
    keyTap(svg, '[data-at]', (t) => { go(t.dataset.at); refocus(svg, `[data-at="${at}"]`); });
    paint();
    return {
      ready: () => !goal || k >= goal.finds.length,
      check: () => ({ ok: !goal || k >= goal.finds.length, msg: 'Find all four first.' }),
      retry() { frozen = false; bad = false; paint(); },
      reveal() { if (goal) k = goal.finds.length; at = null; bad = false; paint(); },
      lock(on) { frozen = !!on; paint(); },
    };
  });

  /* ---------- buttress: the foot of a tall tree and the soil under it ---------- */
  S.widget('buttress', (host) => {
    const w = el('div', 'rf-w'); host.appendChild(w);
    const svg = stage(w, 340, 210), G = 142;
    let g = `<rect class="sky" width="340" height="210"/>` + leafy(-6, 4, 60, 22, 'b', 9, 1) + leafy(346, 8, 62, 24, '', 9, 3);
    g += `<path class="rf-soil" d="M-2 ${G}H342V212H-2Z"/><rect x="0" y="${G}" width="340" height="20" style="fill:color-mix(in srgb,#6B4A2B 62%,var(--paper))"/>`;
    g += `<path class="rf-root i" d="M96 ${G + 3}Q60 ${G + 13} 14 ${G + 12}M118 ${G + 4}Q90 ${G + 17} 50 ${G + 18}M244 ${G + 3}Q280 ${G + 13} 326 ${G + 12}M222 ${G + 4}Q250 ${G + 17} 290 ${G + 18}M170 ${G}V${G + 34}" style="stroke:var(--ink);stroke-width:3"/>`;
    g += `<path class="rf-trunk" d="M150 -4V44Q146 104 92 ${G + 3}H248Q194 104 190 44V-4Z"/><path class="thin" d="M170 60Q168 110 150 ${G}M162 30Q154 100 118 ${G}M178 30Q186 100 222 ${G}"/>`;
    [[30, 8], [66, -14], [276, 12], [306, -10], [128, 20], [214, -18]].forEach(([x, a]) => { g += `<ellipse cx="${x}" cy="${G - 2}" rx="7" ry="2.6" transform="rotate(${a} ${x} ${G - 2})" style="fill:#B4703A;stroke:var(--ink);stroke-width:.8"/>`; });
    g += K.text(292, 84, 'buttress root', 'lab') + `<path class="thin" d="M250 82L214 94"/>` + `<path class="thin" d="M262 ${G + 38}L254 ${G + 20}"/>` + K.text(332, G + 50, 'rich, thin top layer', 'lab', 'end') + K.text(12, G + 50, 'poorer soil', 'lab2', 'start');
    svg.innerHTML = g;
    svg.setAttribute('aria-label', 'The foot of a tall rainforest tree. Buttress roots spread out from the trunk like walls, and thinner roots run sideways through a thin, dark layer at the top of the soil. Dead leaves lie on the ground.');
    w.appendChild(el('div', 'hs-cap', 'A drawing, not to scale.'));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- build: fit a tree to its place ---------- */
  const LEAVES = { thin: 'Small, soft leaves', drip: 'Broad, waxy leaves with drip tips', salt: 'Leaves that secrete salt' };
  const FEET = { plain: 'Short roots, all in the ground', butt: 'Buttress roots', pencil: 'Pencil roots', prop: 'Prop roots that keep salt out' };
  const SITES = {
    rain: {
      leaf: ['thin', 'drip', 'salt'], root: ['plain', 'butt', 'pencil'], name: 'In the rainforest',
      tests: [
        { q: 'Heavy rain all year', on: 'leaf', ok: { drip: 'The waxy surface sheds the water, and it drips off the pointed tip. The leaf dries quickly.' }, no: { thin: 'Water lies on the soft leaf. What shape and surface would shed it?', salt: 'These let salt out, but there is no salt here. The rain still lies on them.' } },
        { q: 'Dim light under the canopy', on: 'leaf', ok: { drip: 'The broad surface catches more of the little light there is.', salt: 'These are wide enough to catch some light.' }, no: { thin: 'A small leaf catches too little of the dim light.' } },
        { q: 'A tall trunk in thin soil', on: 'root', ok: { butt: 'Wide walls of wood hold the trunk up, and spread through the top of the soil where the nutrients are.' }, no: { plain: 'Short roots cannot hold a trunk 40 m tall in shallow soil.', pencil: 'Pencil roots stand up out of mud to take in air. They do not hold up a trunk 40 m tall.' } },
      ],
    },
    mud: {
      leaf: ['drip', 'salt'], root: ['plain', 'butt', 'pencil', 'prop'], name: 'On the mud, by the sea',
      tests: [
        { q: 'Soft mud, tides and waves', on: 'root', ok: { prop: 'The arching roots stand wide and hold the tree up.', pencil: 'The roots spread out wide under the mud and hold the tree.' }, no: { plain: 'The tree leans over in the soft mud.', butt: 'Heavy walls of wood stand well on firm soil. In soft mud they sink.' } },
        { q: 'Mud with almost no oxygen', on: 'root', ok: { prop: 'Part of each root is in the air, and takes in oxygen there.', pencil: 'The roots stand up out of the mud and take in oxygen at low tide.' }, no: { plain: 'Every root is buried. There is no oxygen for them.', butt: 'The feeding roots are buried in mud with almost no oxygen.' } },
        { q: 'Salt water at every tide', on: 'both', test: (l, r) => l === 'salt' || r === 'prop', ok: { any: (l, r) => (r === 'prop' ? 'The roots keep most of the salt out.' + (l === 'salt' ? ' The leaves let out the rest.' : '') : 'Salt comes in with the water, and the leaves let it out.') }, no: { any: 'Salt comes in with the water and builds up. Something must keep it out, or let it out.' } },
      ],
    },
  };
  function plantPic(site, leaf, root, t = 0) {
    let g = '<rect class="sky" width="340" height="212"/>';
    if (site === 'rain') {
      const G = 176;
      g += K.cloud ? K.cloud(92, 27, 0.95, true) : '';
      g += K.rain ? K.rain(20, 180, 34, G, t, 9, 0.8) : '';
      if (root === 'pencil') g += mtree('pencil', 100, () => G, 1.1, { bare: true });
      if (root === 'butt') g += rtree(100, G, 132, 46, 22, { w: 12, butt: true, cls: 'b', seed: 3 });
      else g += rtree(100, G, root === 'plain' ? 132 : 132, 46, 22, { w: 9, cls: 'b', seed: 3 });
      g += `<path class="rf-soil" d="M-2 ${G}H342V214H-2Z"/>`;
      if (root === 'plain') g += `<path class="rf-root i" d="M97 ${G}Q92 ${G + 9} 80 ${G + 13}M100 ${G}V${G + 15}M103 ${G}Q108 ${G + 9} 120 ${G + 13}" style="stroke:var(--ink)"/>`;
      if (root === 'butt') g += `<path class="rf-root i" d="M74 ${G + 2}Q50 ${G + 9} 22 ${G + 9}M126 ${G + 2}Q150 ${G + 9} 178 ${G + 9}" style="stroke:var(--ink)"/>`;
      g += K.text(230, 205, 'thin, wet soil', 'lab2');
    } else {
      const G = 166, k = root === 'butt' || root === 'plain' || !root ? null : root;
      const lean = root === 'plain' || root === 'butt' ? ` transform="rotate(${root === 'plain' ? 9 : 5} 100 ${G})"` : '';
      g += `<g${lean}>`;
      if (k) g += mtree(k, 100, () => G, 1.45);
      else g += rtree(100, G, 118, 44, 22, { w: root === 'butt' ? 11 : 8, butt: root === 'butt', seed: 3 });
      g += '</g>';
      g += `<path class="rf-mud" d="M-2 ${G}H342V214H-2Z"/><path class="rf-water" d="M-2 ${G - 5 + 1.5 * Math.sin(t)}H342V${G}H-2Z"/>`;
      if (root === 'plain') g += `<path class="rf-root i" d="M97 ${G}Q92 ${G + 9} 80 ${G + 13}M100 ${G}V${G + 15}M103 ${G}Q108 ${G + 9} 120 ${G + 13}" style="stroke:var(--ink)"/>`;
      if (root === 'pencil') g += `<path class="rf-root i" d="M96 ${G}Q92 ${G + 8} 80 ${G + 9}H46M104 ${G}Q108 ${G + 8} 120 ${G + 9}H154${[-34, -28, -22, -16, -10, 10, 16, 22, 28, 34].map((d) => `M${f(100 + d * 1.45)} ${G + 9}V${G}`).join('')}" style="stroke:var(--ink);stroke-width:1.6"/>`;
      g += K.text(230, 200, 'soft, salty mud', 'lab2');
    }
    if (leaf) g += leafBig(leaf, 264, 84, 50, { t }) + K.text(264, 24, 'a leaf, magnified', 'lab2');
    return g;
  }
  // cfg.site: 'rain' | 'mud' (or cfg.choose: true, both to try); cfg.goal: { fit: true }.
  S.widget('build', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let site = cfg.site || 'rain', leaf = cfg.leaf || null, root = cfg.root || null, frozen = false, shown = !goal;
    const w = el('div', 'rf-w'); host.appendChild(w);
    const sb = cfg.choose ? el('div', 'hs-pick') : null; if (sb) { sb.setAttribute('role', 'group'); sb.setAttribute('aria-label', 'Place'); w.appendChild(sb); }
    const svg = stage(w, 340, 212);
    const lv = el('div', 'rf-set'), rt = el('div', 'rf-set'), out = el('ul', 'rf-out'); out.setAttribute('aria-live', 'polite');
    w.appendChild(lv); w.appendChild(rt); w.appendChild(out);
    function results() {
      return SITES[site].tests.map((q) => {
        const part = q.on === 'leaf' ? leaf : q.on === 'root' ? root : 'any';
        const ok = q.test ? q.test(leaf, root) : !!q.ok[part], m = (ok ? q.ok : q.no)[part];
        return { q: q.q, ok, m: typeof m === 'function' ? m(leaf, root) : m };
      });
    }
    function paint() {
      const Z = SITES[site];
      if (sb) sb.innerHTML = chipRow([['rain', 'Rainforest'], ['mud', 'Mangrove']], site);
      svg.innerHTML = plantPic(site, leaf, root);
      svg.setAttribute('aria-label', `A tree ${site === 'rain' ? 'in the rainforest' : 'on the mud by the sea'}${leaf ? `, with ${LEAVES[leaf].toLowerCase()}` : ''}${root ? `, and ${FEET[root].toLowerCase()}` : ''}.`);
      lv.innerHTML = `<span class="lb">Its leaves</span><div class="rf-opts" role="group" aria-label="Leaves">${Z.leaf.map((id) => `<button type="button" class="rf-opt" data-l="${id}" aria-pressed="${id === leaf}"${frozen ? ' disabled' : ''}>${LEAVES[id]}</button>`).join('')}</div>`;
      rt.innerHTML = `<span class="lb">Its roots</span><div class="rf-opts" role="group" aria-label="Roots">${Z.root.map((id) => `<button type="button" class="rf-opt" data-r="${id}" aria-pressed="${id === root}"${frozen ? ' disabled' : ''}>${FEET[id]}</button>`).join('')}</div>`;
      const go = shown && leaf && root;
      out.hidden = !go;
      out.innerHTML = go ? results().map((r) => `<li><span class="m ${r.ok ? 'ok' : 'no'}" aria-label="${r.ok ? 'copes' : 'does not cope'}">${r.ok ? '✓' : '✗'}</span><span><b>${r.q}.</b> ${r.m}</span></li>`).join('') : '';
    }
    const pick = (kind, id) => { if (frozen) return; if (kind === 'l') leaf = id; else root = id; if (goal) shown = false; paint(); refocus(w, `[data-${kind}="${id}"]`); ctx.changed(); };
    lv.addEventListener('click', (ev) => { const t = ev.target.closest('[data-l]'); if (t) pick('l', t.dataset.l); });
    rt.addEventListener('click', (ev) => { const t = ev.target.closest('[data-r]'); if (t) pick('r', t.dataset.r); });
    if (sb) sb.addEventListener('click', (ev) => { const t = ev.target.closest('[data-c]'); if (!t || t.dataset.c === site) return; site = t.dataset.c; leaf = null; root = null; paint(); refocus(sb, `[data-c="${site}"]`); });
    paint();
    return {
      ready: () => !goal || !!(leaf && root),
      check() {
        if (!goal) return { ok: true };
        shown = true; paint();
        const no = results().filter((r) => !r.ok);
        return no.length ? { ok: false, msg: `${no.length === 1 ? 'One thing' : no.length === 2 ? 'Two things' : 'Three things'} this tree cannot cope with yet, marked with a cross above.` } : { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal) { leaf = site === 'rain' ? 'drip' : 'salt'; root = site === 'rain' ? 'butt' : 'pencil'; shown = true; } paint(); },
      lock(on) { if (goal) { frozen = !!on; paint(); } },
    };
  });
})();
