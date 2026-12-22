/* =========================================================
   Secondary Studio · widgets/grove.js
   Geography: what tropical forests do, and how people use them
   (Lower Secondary Geography, Topic 1.2, Guiding Question 3).
   rainhill: the same rain on three plots of one hillside (forest,
            trees with the dead leaves raked away, bare soil), and the
            soil that each plot loses to the stream.
   airflow: a tree on the mud as a schematic diagram: four numbered
            arrows and stores to label (carbon dioxide in, oxygen out,
            carbon stored in wood, carbon stored in mud).
   belt:    a belt of mangrove from 0 to 300 m wide between the sea
            and a village, and the wave energy that gets through.
   foruse:  one land from the hills to the sea with seven uses of the
            forest, to read one by one.
   take:    a creek of mud crabs: how many to catch each year, and
            what is left after 20 years.
   Studio.grove holds the drawings, so the clips use the same ones.
   The models are illustrative, and each says so on the screen:
   - rainhill: soil lost is 3, 75 and 100, with the bare hill set at
     100. That the layer of dead leaves protects the soil more than
     the crowns do is from the sources cited in topics/g-forest.js.
   - belt: energy left = 0.25 to the power (width ÷ 200 m), so that
     200 m takes out 75 per cent, as cited there.
   - take: 1000 crabs at first; each year they grow by
     0.6 × N × (1 − N ÷ 1000), less the catch.
   Loads after forest.js (it uses its drawings and styles).
   Class prefix: gv-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const K = S.clipKit, R = S.forest;
  const f = (n) => Math.round(n * 10) / 10;
  const c01 = (x) => Math.max(0, Math.min(1, x));
  const NB = ' ';

  S.css('grove', `
.gv-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.gv-w>*{min-width:0}
.gv-litter{fill:color-mix(in srgb,#B4703A 62%,var(--paper));stroke:var(--ink2);stroke-width:.6}
.gv-under{fill:none;stroke:color-mix(in srgb,#8B6B47 60%,var(--ink));stroke-width:1.5;stroke-linecap:round}
.gv-grit{fill:color-mix(in srgb,#8B6B47 78%,var(--ink));stroke:none}
.gv-glass{fill:none;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}
.gv-rows{width:100%;display:grid;gap:8px;margin:0;padding:0;list-style:none}
.gv-rows li{display:grid;grid-template-columns:minmax(0,124px) minmax(0,1fr) 34px;gap:10px;align-items:center;font:500 14.5px/1.3 var(--text);color:var(--ink)}
.gv-rows .bar{height:16px;border-radius:4px;background:var(--bg2);overflow:hidden}
.gv-rows .bar i{display:block;height:100%;border-radius:4px;background:color-mix(in srgb,#8B6B47 78%,var(--paper))}
.gv-rows .bar.e i{background:color-mix(in srgb,#4A7FA8 72%,var(--paper))}
.gv-rows .n{font:500 14px var(--mono);text-align:right}
.gv-rows .no{color:var(--ink3)}
.gv-go{appearance:none;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid var(--subj);background:var(--subj);color:var(--on);font:600 15px var(--text);cursor:pointer}
.gv-go:disabled{opacity:.45;cursor:default}
.gv-arrow{fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gv-head{fill:var(--ink);stroke:none}
.gv-num{fill:var(--paper);stroke:var(--ink);stroke-width:1.5}
.gv-num.on{fill:var(--subj);stroke:var(--subj)}
.gv-num.ok{fill:color-mix(in srgb,var(--subj) 24%,var(--paper))}
.gv-num.bad{stroke:var(--shu);stroke-width:2.6}
.gv-numt{font:600 12px var(--text);fill:var(--ink);text-anchor:middle}
.gv-numt.on{fill:var(--on)}
.gv-tap{cursor:pointer}
.gv-tap:focus{outline:none}
.gv-tap:focus-visible .gv-num{stroke:var(--subj);stroke-width:3.2}
.gv-hit{fill:transparent;stroke:none}
.gv-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.gv-chips.six{grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.gv-chips button{appearance:none;min-height:46px;padding:5px 8px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px/1.25 var(--text);color:var(--ink);cursor:pointer;min-width:0}
.gv-chips.six button{padding:0;font:500 14.5px var(--mono)}
.gv-chips button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.gv-chips button:disabled{cursor:default}
.gv-line{fill:none;stroke:var(--subj);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}
.gv-line.old{stroke:var(--ink3);stroke-width:1.5}
.gv-line.gone{stroke:var(--shu)}
.gv-end{fill:var(--subj);stroke:var(--paper);stroke-width:1.2}
.gv-end.gone{fill:var(--shu)}
.gv-pit{fill:color-mix(in srgb,#B4703A 44%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.gv-hill{fill:color-mix(in srgb,var(--biology,#62723C) 20%,var(--paper));stroke:var(--ink2);stroke-width:1.1;stroke-linejoin:round}
.gv-ground{fill:color-mix(in srgb,var(--biology,#62723C) 11%,var(--paper));stroke:none}
.gv-roof{fill:color-mix(in srgb,#8B6B47 58%,var(--paper));stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.gv-wall{fill:var(--paper);stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.gv-post{fill:none;stroke:var(--ink);stroke-width:1.5;stroke-linecap:round}
`);

  const stage = (w, W, H, label) => { const b = el('div', 'rf-stage'); w.appendChild(b); b.innerHTML = `<svg class="clp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"></svg>`; return b.querySelector('svg'); };
  const keyTap = (svg, sel, go) => svg.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const t = ev.target.closest(sel); if (t) { ev.preventDefault(); go(t); } });
  const refocus = (host, sel) => { const n = host.querySelector(sel); if (n) n.focus({ preventScroll: true }); };
  const line = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };

  /* ---------- a hillside above a stream ---------- */
  const HH = 220;
  const SLOPE = [[-2, 92], [60, 106], [130, 136], [200, 172], [222, 188], [258, 188], [276, 170], [342, 164]];
  const gy = (x) => line(SLOPE, x);
  /** kind: 'forest' | 'raked' | 'bare'; o.t time, o.rain 0 to 1, o.wash 0 to 1 (soil on its way, and in the stream), o.jar. */
  function hillside(kind, o = {}) {
    const t = o.t || 0, wash = o.wash || 0;
    let g = `<rect class="sky" width="340" height="${HH}"/>` + K.cloud(84, 22, 1.1, true) + K.cloud(206, 18, 1, true);
    if (kind !== 'bare') {
      [[20, 78, 27, 16, 1], [68, 84, 29, 17, 4], [116, 80, 28, 16, 7], [162, 84, 28, 16, 3], [198, 70, 22, 13, 8]].forEach(([x, h, rx, ry, sd]) => { g += R.rtree(x, gy(x), h, rx, ry, { w: 5, cls: sd % 2 ? '' : 'b', seed: sd }); });
      if (kind === 'forest') [44, 92, 140, 182].forEach((x, i) => { g += R.fern(x, gy(x), 0.8 + (i % 2) * 0.2); });
    }
    g += `<path class="rf-soil" d="M${SLOPE.map((q) => q.join(' ')).join('L')}V${HH + 2}H-2Z"/>`;
    // the stream, browner as soil reaches it
    const mix = Math.round(78 * wash);
    g += `<path d="M213 181L222 188H258L267 179Z" style="fill:color-mix(in srgb,#8B6B47 ${mix}%,color-mix(in srgb,#4A7FA8 50%,var(--paper)));stroke:var(--ink2);stroke-width:1.1"/>`;
    if (kind !== 'bare') [20, 68, 116, 162, 198].forEach((x) => { const y = gy(x); g += `<path class="gv-under" d="M${x} ${f(y)}q-4 12 -13 17M${x} ${f(y)}q1 14 -1 24M${x} ${f(y)}q6 12 15 23M${x - 5} ${f(y + 9)}q-6 1 -9 -1M${x + 5} ${f(y + 11)}q7 1 10 5"/>`; });
    if (kind === 'forest') for (let i = 0; i < 40; i++) { const x = 3 + i * 5.2; if (x < 212) g += `<ellipse class="gv-litter" cx="${f(x)}" cy="${f(gy(x) - 1.6 - (i % 3) * 1.3)}" rx="4" ry="1.7" transform="rotate(${(i * 37) % 60 - 12} ${f(x)} ${f(gy(x) - 1.6)})"/>`; }
    // rain: it is caught by the crowns, then drips on
    if (o.rain) {
      const top = kind === 'bare' ? 150 : 74;
      g += `<g opacity="${f(o.rain * 10) / 10}">${K.rain(40, 128, 34, kind === 'bare' ? 96 : top, t, 7)}${K.rain(160, 246, 32, top, t + 0.4, 7)}</g>`;
      if (kind !== 'bare') for (let i = 0; i < 7; i++) { const ph = (t * 0.9 + i * 0.37) % 1, x = 14 + i * 29, y0 = gy(x) - 50; g += K.drop(x, y0 + ph * 44, 0.5); }
    }
    // soil on the move
    if (wash > 0.02 && o.rain) {
      const n = Math.round(4 + 22 * wash);
      for (let i = 0; i < n; i++) { const ph = (t * 0.32 + i * 0.377) % 1, x = 18 + ph * 206; g += `<circle class="gv-grit" cx="${f(x)}" cy="${f(gy(x) - 2 - (i % 3) * 1.6)}" r="${i % 2 ? 2 : 1.6}"/>`; }
    }
    if (kind !== 'forest' && wash > 0.3) [46, 96, 148, 190].forEach((x, i) => { const d = 7 * wash; g += `<path class="ink" d="M${x} ${f(gy(x))}l4 ${f(d)}l5 ${f(-d + 3)}" style="stroke-width:1.4;fill:none"/>`; });
    if (o.jar) {
      const h = 34 * wash;
      g += `<path d="M291 ${f(128 - 40)}H325V${128}H291Z" style="fill:color-mix(in srgb,#8B6B47 ${mix}%,color-mix(in srgb,#4A7FA8 26%,var(--paper)))"/><path class="gv-grit" d="M291 ${f(128 - h * 0.62)}H325V128H291Z"/><path class="gv-glass" d="M289 78H327M291 78V128H325V78"/>` + K.text(302, 146, 'stream water', 'lab');
    }
    return g;
  }

  const PLOTS = [
    { id: 'forest', name: 'Forest', soil: 3, say: 'The dead leaves take the blow of each drop, and the water sinks in. The stream runs almost clear.' },
    { id: 'raked', name: 'Trees, leaves raked away', soil: 75, say: 'The crowns catch the rain, but big drops fall from them onto bare soil. The stream turns brown.' },
    { id: 'bare', name: 'Bare soil', soil: 100, say: 'Nothing breaks the fall of the rain, and no roots hold the soil. It runs down in brown streams.' },
  ];
  S.widget('rainhill', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let at = cfg.plot || 'forest', run = null, frozen = false, raf = 0, wash = 0, t = 0.2;
    const seen = new Set();
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, HH, 'A hillside above a stream');
    const pick = el('div', 'rf-segs'); pick.style.width = '100%'; w.appendChild(pick);
    const go = el('button', 'gv-go', 'Let it rain'); go.type = 'button'; w.appendChild(go);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const list = el('ul', 'gv-rows'); w.appendChild(list);
    w.appendChild(el('div', 'hs-cap', 'Soil carried into the stream, with the bare plot set at 100. A model, not a measurement.'));
    const P = () => PLOTS.find((q) => q.id === at);
    const draw = () => { svg.innerHTML = hillside(at, { t, rain: run ? 1 : 0, wash, jar: true }); svg.setAttribute('aria-label', `A hillside above a stream. ${P().name}.`); };
    function paint() {
      draw();
      pick.innerHTML = PLOTS.map((q) => `<button type="button" data-p="${q.id}" aria-pressed="${q.id === at}"${frozen || run ? ' disabled' : ''}>${q.name}</button>`).join('');
      go.disabled = frozen || !!run; go.textContent = run ? 'Raining' : seen.has(at) ? 'Rain again' : 'Let it rain';
      note.textContent = run ? 'The same storm falls on each plot.' : seen.has(at) ? P().say : 'Choose a plot, then let it rain.';
      list.innerHTML = PLOTS.map((q) => `<li><span>${q.name}</span><span class="bar"><i style="width:${seen.has(q.id) ? q.soil : 0}%"></i></span><span class="n${seen.has(q.id) ? '' : ' no'}">${seen.has(q.id) ? q.soil : '?'}</span></li>`).join('');
    }
    function finish() { cancelAnimationFrame(raf); run = null; seen.add(at); wash = P().soil / 100; paint(); refocus(pick, `[data-p="${at}"]`); ctx.changed(); }
    go.addEventListener('click', () => {
      if (run || frozen) return;
      if (S.reducedMotion()) { finish(); return; }
      run = { t0: null }; wash = 0; paint();
      const step = (now) => {
        if (!run) return; if (run.t0 == null) run.t0 = now;
        const s = (now - run.t0) / 1000; t = 0.2 + s; wash = (P().soil / 100) * c01((s - 0.4) / 2);
        if (s > 2.6) { finish(); return; }
        draw(); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (!b || run || frozen) return; at = b.dataset.p; wash = seen.has(at) ? P().soil / 100 : 0; paint(); refocus(pick, `[data-p="${at}"]`); });
    paint();
    return {
      ready: () => !goal || seen.size === PLOTS.length,
      check: () => ({ ok: true }),
      retry() { frozen = false; paint(); },
      reveal() { PLOTS.forEach((q) => seen.add(q.id)); wash = P().soil / 100; paint(); },
      lock(on) { frozen = !!on; if (on && run) finish(); paint(); },
      destroy() { cancelAnimationFrame(raf); run = null; },
    };
  });

  /* ---------- a tree as a schematic diagram ---------- */
  const AH = 236;
  const FLOWS = [
    { id: 'co2', name: 'Carbon dioxide in', at: [62, 92], lab: [60, 118], see: 'An arrow from the air into the leaves.' },
    { id: 'o2', name: 'Oxygen out', at: [278, 70], lab: [284, 96], see: 'An arrow from the leaves out into the air, in daylight.' },
    { id: 'wood', name: 'Carbon stored in wood', at: [178, 142], lab: [262, 146], see: 'The trunk, the branches and the roots of the tree.' },
    { id: 'mud', name: 'Carbon stored in mud', at: [120, 212], lab: [206, 216], see: 'Dead leaves and roots, buried in mud with almost no oxygen.' },
  ];
  const FW = { co2: 'Which gas do leaves need to make food?', o2: 'Which gas do leaves give out in photosynthesis?', wood: 'Is this a gas moving, or something that stays in the tree?', mud: 'Is this above the ground, or below it?' };
  const ARR = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d) => `${f(x2 - 9 * Math.cos(a + d))} ${f(y2 - 9 * Math.sin(a + d))}`; return `<path class="gv-arrow" d="M${x1} ${y1}L${f(x2 - 5 * Math.cos(a))} ${f(y2 - 5 * Math.sin(a))}"/><path class="gv-head" d="M${x2} ${y2}L${q(0.45)}L${q(-0.45)}Z"/>`; };
  /** The diagram without its numbers. o.arrows false leaves the gases out. */
  function treeflow(o = {}) {
    let g = `<rect class="sky" width="340" height="${AH}"/>` + K.sun(30, 30, 11, o.t || 0);
    g += R.mtree('prop', 170, () => 178, 1.55);
    g += `<path class="rf-mud" d="M-2 178H342V${AH + 2}H-2Z"/>`;
    [[60, 196, 20], [88, 224, -14], [146, 200, 8], [236, 196, -20], [276, 222, 12], [306, 200, 30], [30, 220, -8]].forEach(([x, y, a]) => { g += `<ellipse class="gv-litter" cx="${x}" cy="${y}" rx="6" ry="2.6" transform="rotate(${a} ${x} ${y})"/>`; });
    if (o.arrows !== false) g += ARR(46, 40, 118, 66) + K.text(92, 36, 'sunlight', 'lab') + ARR(18, 100, 112, 84) + ARR(226, 84, 318, 58);
    return g;
  }
  S.widget('airflow', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let sel = goal ? FLOWS[0].id : null, frozen = !!cfg.static;
    const put = {}, bad = new Set();
    if (!goal) FLOWS.forEach((q) => { put[q.id] = q.id; });
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, AH, 'A mangrove tree in sunlight, with arrows for the gases and numbers for the stores of carbon');
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const chips = goal ? el('div', 'gv-chips') : null; if (chips) w.appendChild(chips);
    const N = (id) => FLOWS.findIndex((q) => q.id === id) + 1;
    const Q = (id) => FLOWS.find((q) => q.id === id);
    function paint() {
      let g = treeflow();
      FLOWS.forEach((q, i) => {
        const on = q.id === sel, cls = `${on ? ' on' : put[q.id] ? ' ok' : ''}${bad.has(q.id) ? ' bad' : ''}`, [x, y] = q.at;
        if (put[q.id]) g += K.text(q.lab[0], q.lab[1], Q(put[q.id]).name, 'lab');
        g += `<g class="gv-tap" data-q="${q.id}" tabindex="${frozen || !goal ? -1 : 0}" role="button" aria-label="${i + 1}. ${q.see}${put[q.id] ? ` Labelled ${Q(put[q.id]).name}.` : ''}"><circle class="gv-hit" cx="${x}" cy="${y}" r="22"/><circle class="gv-num${cls}" cx="${x}" cy="${y}" r="10"/><text class="gv-numt${on ? ' on' : ''}" x="${x}" y="${y + 4}">${i + 1}</text></g>`;
      });
      svg.innerHTML = g;
      if (chips) chips.innerHTML = FLOWS.slice().sort((a, b) => a.name.length - b.name.length || (a.name < b.name ? -1 : 1)).map((q) => `<button type="button" data-l="${q.id}" aria-pressed="${!!sel && put[sel] === q.id}"${frozen ? ' disabled' : ''}>${q.name}</button>`).join('');
      note.textContent = sel ? `${N(sel)}. ${Q(sel).see}` : goal ? 'All four are labelled.' : 'Gases move in and out by the leaves. The carbon stays, in the wood and in the mud.';
    }
    const choose = (id) => { if (frozen || !goal) return; sel = id; paint(); refocus(svg, `[data-q="${id}"]`); };
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-q]'); if (t) choose(t.dataset.q); });
    keyTap(svg, '[data-q]', (t) => choose(t.dataset.q));
    if (chips) chips.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-l]'); if (!b || frozen) return;
      if (!sel) sel = FLOWS[0].id;
      const l = b.dataset.l;
      Object.keys(put).forEach((k) => { if (put[k] === l) delete put[k]; });
      put[sel] = l; bad.delete(sel);
      const next = FLOWS.find((q) => !put[q.id]); sel = next ? next.id : null;
      paint(); refocus(chips, `[data-l="${l}"]`); ctx.changed();
    });
    paint();
    return {
      ready: () => !goal || FLOWS.every((q) => put[q.id]),
      check() {
        if (!goal) return { ok: true };
        const no = FLOWS.filter((q) => put[q.id] !== q.id); no.forEach((q) => bad.add(q.id));
        if (!no.length) { paint(); return { ok: true }; }
        sel = no[0].id; paint();
        return { ok: false, msg: `Look at ${N(no[0].id)} again. ${FW[no[0].id]}` };
      },
      retry() { frozen = false; bad.forEach((id) => { delete put[id]; }); bad.clear(); const n = FLOWS.find((q) => !put[q.id]); sel = n ? n.id : null; paint(); },
      reveal() { FLOWS.forEach((q) => { put[q.id] = q.id; }); bad.clear(); sel = null; paint(); },
      lock(on) { frozen = !!on; paint(); },
    };
  });

  /* ---------- a belt of mangrove between the sea and a village ---------- */
  const BH = 196, BX = 62, BU = 0.68, SEA = 104;
  const BED = [[-2, 160], [62, 150], [272, 124], [288, 112], [300, 84], [342, 82]];
  const energy = (m) => Math.pow(0.25, m / 200);
  /** m: the belt's width in metres; o.ph: the waves' phase. */
  function beltArt(m, o = {}) {
    const x1 = BX + m * BU, bed = (x) => line(BED, x), ph = o.ph || 0;
    const amp = (x) => 13 * Math.sqrt(energy(Math.max(0, Math.min(m, (x - BX) / BU)))) * c01((292 - x) / 12);
    const Y = (x) => SEA - amp(x) * (0.35 + Math.sin(x * 0.19 - ph));
    let g = `<rect class="sky" width="340" height="${BH}"/>`;
    if (m > 0) g += `<rect class="rf-band" x="${BX}" y="0" width="${f(x1 - BX)}" height="${BH}"/>`;
    for (let i = 0; BX + 13 + i * 27.2 < x1; i++) { const x = BX + 13 + i * 27.2; g += R.mtree('prop', x, bed, 0.92); }
    let d = `M-2 ${f(Y(-2))}`; for (let x = 2; x <= 292; x += 4) d += `L${x} ${f(Y(x))}`;
    g += `<path class="rf-water" d="${d}L288 112L272 124L62 150L-2 160Z"/>`;
    g += `<path class="rf-soil" d="M${BED.map((q) => q.join(' ')).join('L')}V${BH + 2}H-2Z"/>`;
    const e = energy(m);
    if (e > 0.5) g += [[293, 100], [290, 106], [296, 95]].slice(0, e > 0.8 ? 3 : 2).map(([x, y]) => `<path class="ink" d="M${x} ${y}l6 1" style="stroke-width:1.4"/>`).join('');
    g += `<path class="gv-wall" d="M309 82V66H331V82Z"/><path class="gv-roof" d="M305 67L320 54L335 67Z"/><rect class="dark" x="316" y="72" width="7" height="10" style="opacity:.6"/>`;
    g += K.text(30, 74, 'sea', 'lab') + K.text(320, 44, 'village', 'lab');
    if (m > 0) g += `<path class="gv-arrow" d="M${f(BX + 1)} 172H${f(x1 - 1)}M${f(BX + 1)} 168V176M${f(x1 - 1)} 168V176" style="stroke-width:1.5"/>`;
    return g + `<text class="lab halo" x="${f(Math.max(BX + 26, (BX + x1) / 2))}" y="190" text-anchor="middle">${m} m</text>`;
  }
  S.widget('belt', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let m = cfg.start == null ? 0 : cfg.start, moved = false, frozen = !!cfg.static;
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, BH, '');
    const sl = el('label', 'rf-slide', `<span>Width</span><input type="range" min="0" max="300" step="10" value="${m}" aria-label="Width of the mangrove belt, in metres"><span class="v"></span>`);
    const inp = sl.querySelector('input'); if (!cfg.static) w.appendChild(sl);
    const list = el('ul', 'gv-rows'); list.setAttribute('aria-live', 'polite'); w.appendChild(list);
    w.appendChild(el('div', 'hs-cap', 'A model: 200 m of mangrove takes out 75% of the energy of ordinary waves. The drawing is not to scale.'));
    const pc = () => Math.round(energy(m) * 100);
    function paint() {
      svg.innerHTML = beltArt(m); svg.setAttribute('aria-label', `Waves from the sea, a belt of mangrove ${m} metres wide, and a village behind it. ${pc()} per cent of the wave energy gets through.`);
      inp.value = m; inp.disabled = frozen; sl.querySelector('.v').textContent = `${m}${NB}m`;
      list.innerHTML = `<li><span>Wave energy at the shore</span><span class="bar e"><i style="width:${pc()}%"></i></span><span class="n">${pc()}%</span></li>`;
    }
    inp.addEventListener('input', () => { if (frozen) return; m = +inp.value; moved = true; paint(); ctx.changed(); });
    paint();
    const best = () => { let k = 0; while (energy(k) > goal.max / 100 + 1e-9) k += 10; return k; };
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal) return { ok: true };
        const b = best();
        if (m === b) return { ok: true };
        return { ok: false, msg: m < b ? `${pc()}% of the energy still reaches the shore. Is that ${goal.max}% or less?` : `${pc()}% gets through, so the village is safe enough. Could a narrower belt do it too?` };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal) m = best(); moved = true; paint(); },
      lock(on) { frozen = !!on || !!cfg.static; paint(); },
    };
  });

  /* ---------- from the hills to the sea: seven uses ---------- */
  const UH = 244;
  const KIND = { home: 'A place to live', raw: 'Raw materials', fun: 'Recreation', food: 'Food' };
  const SPOTS = [
    { id: 'walk', kind: 'fun', name: 'A walk among the crowns', at: [62, 30], text: 'Trekkers cross a hanging bridge, level with the crowns of the trees. Others camp below. Singapore has a bridge like this near MacRitchie Reservoir. It is 250 m long.' },
    { id: 'gather', kind: 'food', name: 'Hunting and gathering', at: [150, 66], text: 'A family looks for fruit, wild plants and animals to eat. Some of the Penan people of Sarawak still live by hunting and gathering in the rainforest.' },
    { id: 'mine', kind: 'raw', name: 'A bauxite mine', at: [290, 52], text: 'Bauxite is the ore that aluminium is made from. It can form in the old soils under a rainforest. To reach it, people clear the trees and dig up the ground.' },
    { id: 'timber', kind: 'raw', name: 'Timber and rattan', at: [226, 108], text: 'Tree trunks become beams, floors and furniture. Rattan, a climbing palm, is woven into chairs and baskets. Almost all of it is still cut from wild plants.' },
    { id: 'long', kind: 'home', name: 'A longhouse', at: [70, 118], text: 'Many families live side by side under one long roof, raised on posts by a river. The posts, the floor and the walls come from the forest around it.' },
    { id: 'pond', kind: 'food', name: 'Prawn ponds', at: [120, 184], text: 'Ponds dug where mangrove stood are filled by the tide, and prawns are raised in them to be sold. Raising fish, prawns or crabs like this is aquaculture.' },
    { id: 'stilt', kind: 'home', name: 'Stilt houses', at: [300, 156], text: 'Houses stand on posts over the mud, so the tide can rise and fall under the floor. Mangrove wood serves for the posts, and for cooking fuel.' },
  ];
  /** The land with no numbers on it. */
  function landUse() {
    let g = `<rect class="sky" width="340" height="${UH}"/>` + K.sun(318, 18, 9, 0);
    // hills, with the mine cut into the right one
    g += '<path class="gv-hill" d="M-2 74Q60 40 128 56Q178 34 232 56Q286 30 342 52V110H-2Z"/>';
    g += '<path class="gv-pit" d="M258 74Q290 62 326 72L318 82H266Z"/><path class="gv-pit" d="M266 82H318L310 91H275Z"/><path class="ink" d="M297 86l7 -8h7M297 86h-6" style="stroke-width:1.8;fill:none"/><rect class="dark" x="284" y="83" width="9" height="5"/>';
    [[8, 86, 34], [140, 82, 32], [172, 84, 36], [206, 86, 33], [246, 92, 30], [336, 96, 32]].forEach(([x, y, h], i) => { g += R.rtree(x, y + 10, h, 13, 9, { w: 3, cls: i % 2 ? 'b' : '', n: 8, seed: i + 2 }); });
    g += '<rect class="gv-ground" x="-2" y="96" width="344" height="80"/>';
    // two giants with the bridge
    g += R.rtree(30, 102, 72, 20, 12, { w: 5, butt: true, cls: 'c', seed: 2 }) + R.rtree(98, 102, 74, 21, 12, { w: 5, butt: true, cls: 'c', seed: 5 });
    g += '<path class="ink" d="M31 58Q64 70 97 57M31 50Q64 62 97 49" style="fill:none;stroke-width:1.5"/><path class="thin" d="M42 53V61M53 56V64M64 57V65M75 56V64M86 53V61"/>' + K.person(56, 64, 0.5) + K.person(72, 64, 0.5);
    g += '<path class="sub" d="M108 104L118 88L128 104Z"/><path class="dark" d="M115 104L118 97L121 104Z"/>';
    // the family gathering food
    g += K.person(156, 104, 0.62, { arms: 'point' }) + K.person(170, 105, 0.46) + '<path class="gv-roof" d="M141 98h9l-1.6 6h-5.8Z"/>';
    // timber and rattan
    [[210, 134], [224, 134], [238, 134], [217, 126], [231, 126]].forEach(([x, y]) => { g += `<rect class="rf-trunk" x="${x - 6}" y="${y - 7}" width="40" height="8" rx="3"/><circle class="gv-wall" cx="${x - 4}" cy="${y - 3}" r="3.6"/>`; });
    g += K.person(200, 136, 0.66, { arms: 'give' });
    // the longhouse, on posts by the river
    g += '<path class="rf-water" d="M-2 164Q70 158 128 166T236 158Q262 160 270 176H-2Z"/>';
    g += `<path class="gv-post" d="${[14, 32, 50, 68, 86, 104, 122].map((x) => `M${x} 146V160`).join('')}"/><rect class="gv-wall" x="10" y="134" width="118" height="13"/><path class="gv-roof" d="M4 135L16 121H122L134 135Z"/><path class="thin" d="${[24, 42, 60, 78, 96, 114].map((x) => `M${x} 134V147`).join('')}"/><path class="ink" d="M128 147L138 160" style="stroke-width:1.6"/>`;
    // the shore: mud, mangrove, ponds and sea
    g += `<path class="rf-mud" d="M-2 174H342V${UH + 2}H-2Z"/><path class="rf-water" d="M206 174Q216 206 196 ${UH + 2}H342V174Z"/>`;
    g += [[62, 206], [62, 226]].map(([x, y]) => `<rect class="rf-water" x="${x}" y="${y - 8}" width="58" height="14" rx="2"/><rect class="rf-water" x="${x + 64}" y="${y - 8}" width="52" height="14" rx="2"/>`).join('') + K.person(188, 214, 0.6, { arms: 'give', face: -1 });
    [[20, 210], [44, 232], [14, 238]].forEach(([x, y]) => { g += R.mtree('prop', x, () => y, 0.42); });
    // stilt houses over the water
    [[238, 0], [288, 4]].forEach(([x, dy]) => { g += `<path class="gv-post" d="M${x + 4} ${200 + dy}V${222 + dy}M${x + 16} ${200 + dy}V${222 + dy}M${x + 28} ${200 + dy}V${222 + dy}"/><rect class="gv-wall" x="${x}" y="${186 + dy}" width="33" height="14"/><path class="gv-roof" d="M${x - 5} ${187 + dy}L${x + 7} ${174 + dy}H${x + 26}L${x + 38} ${187 + dy}Z"/><rect class="dark" x="${x + 12}" y="${190 + dy}" width="7" height="10" style="opacity:.6"/>`; });
    g += '<path class="ink" d="M271 200H288" style="stroke-width:2"/>' + K.boat(262, 236, 0.6, 1, { crew: 1 });
    return g;
  }
  S.widget('foruse', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let at = null; const seen = new Set();
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, UH, 'A land from the hills to the sea, with seven ways in which people use its forests');
    const card = el('div', 'rf-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cp = el('div', 'hs-cap'); w.appendChild(cp);
    function paint() {
      let g = landUse();
      SPOTS.forEach((q, i) => {
        const on = q.id === at, [x, y] = q.at;
        g += `<g class="gv-tap" data-u="${q.id}" tabindex="0" role="button" aria-label="${i + 1}. ${q.name}${seen.has(q.id) ? ', read' : ''}"><circle class="gv-hit" cx="${x}" cy="${y}" r="24"/><circle class="gv-num${on ? ' on' : seen.has(q.id) ? ' ok' : ''}" cx="${x}" cy="${y}" r="10"/><text class="gv-numt${on ? ' on' : ''}" x="${x}" y="${y + 4}">${i + 1}</text></g>`;
      });
      svg.innerHTML = g;
      const q = SPOTS.find((z) => z.id === at);
      card.innerHTML = q ? `<h4>${SPOTS.indexOf(q) + 1}. ${q.name}</h4><p>${q.text}</p><p class="k">${KIND[q.kind]}</p>` : '<h4>One land, seven uses</h4><p>Tap a number to see who is there and what the forest gives them.</p>';
      cp.textContent = goal && seen.size < SPOTS.length ? `${seen.size} of ${SPOTS.length} read` : 'An imagined land. Real places have some of these uses, not all.';
    }
    const go = (id) => { at = id; seen.add(id); paint(); refocus(svg, `[data-u="${id}"]`); ctx.changed(); };
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-u]'); if (t) go(t.dataset.u); });
    keyTap(svg, '[data-u]', (t) => go(t.dataset.u));
    paint();
    return {
      ready: () => !goal || seen.size === SPOTS.length,
      check: () => ({ ok: true }),
      retry() {}, lock() {},
      reveal() { SPOTS.forEach((q) => seen.add(q.id)); paint(); },
    };
  });

  /* ---------- a creek of crabs ---------- */
  const TAKES = [50, 100, 150, 200, 250, 300], YEARS = 20;
  /** 20 years at a yearly catch of h: the crabs left each year, the total caught, and the year the creek is empty (or null). */
  function harvest(h) {
    let n = 1000, total = 0, empty = null; const left = [1000];
    for (let y = 1; y <= YEARS; y++) {
      const grown = n + 0.6 * n * (1 - n / 1000), c = Math.min(h, grown);
      n = grown - c; total += c; if (n < 1 && empty == null) empty = y;
      left.push(n < 1 ? 0 : n);
    }
    return { h, left, total, empty };
  }
  const THOU = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  S.widget('take', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let h = cfg.start || null, frozen = false; const tried = new Set(h ? [h] : []);
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, 214, '');
    w.appendChild(el('div', 'rf-ask', 'Crabs caught each year'));
    const chips = el('div', 'gv-chips six'); w.appendChild(chips);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    w.appendChild(el('div', 'hs-cap', 'A model of one creek, which starts with 1,000 crabs. Real creeks also have storms, disease and good years.'));
    const X = (y) => 42 + y * 14.3, Y = (n) => 180 - n * 0.146;
    const pathOf = (r) => { const pts = r.empty == null ? r.left : r.left.slice(0, r.empty + 1); return 'M' + pts.map((n, y) => `${f(X(y))} ${f(Y(n))}`).join('L'); };
    function paint() {
      let g = [0, 250, 500, 750, 1000].map((n) => `<path class="rf-grid" d="M42 ${f(Y(n))}H328"/><text class="rf-tick" x="37" y="${f(Y(n) + 4)}" text-anchor="end">${THOU(n)}</text>`).join('');
      g += [0, 5, 10, 15, 20].map((y) => `<text class="rf-tick" x="${f(X(y))}" y="196" text-anchor="middle">${y}</text>`).join('') + '<path class="rf-axis" d="M42 28V180H330"/><text class="rf-tick" x="8" y="16">crabs in the creek</text><text class="rf-tick" x="328" y="210" text-anchor="end">years</text>';
      tried.forEach((k) => { if (k !== h) g += `<path class="gv-line old" d="${pathOf(harvest(k))}"/>`; });
      const r = h ? harvest(h) : null;
      if (r) { const y = r.empty == null ? YEARS : r.empty; g += `<path class="gv-line${r.empty ? ' gone' : ''}" d="${pathOf(r)}"/><circle class="gv-end${r.empty ? ' gone' : ''}" cx="${f(X(y))}" cy="${f(Y(r.left[y]))}" r="4.4"/>`; }
      svg.innerHTML = g;
      const say = !r ? 'Choose a number, and 20 years go by.' : r.empty ? `At ${h} a year, the last crab is caught in year ${r.empty}. Caught in 20 years: ${THOU(r.total)}.` : `At ${h} a year, about ${THOU(r.left[YEARS])} crabs are left after 20 years. Caught in 20 years: ${THOU(r.total)}.`;
      note.textContent = say; svg.setAttribute('aria-label', `A graph of the crabs in the creek over 20 years. ${say}`);
      chips.innerHTML = TAKES.map((k) => `<button type="button" data-h="${k}" aria-pressed="${k === h}"${frozen ? ' disabled' : ''}>${k}</button>`).join('');
    }
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-h]'); if (!b || frozen) return; h = +b.dataset.h; tried.add(h); paint(); refocus(chips, `[data-h="${h}"]`); ctx.changed(); });
    paint();
    const best = TAKES.reduce((a, b) => (harvest(b).total > harvest(a).total ? b : a));
    return {
      ready: () => !goal || tried.size >= 3,
      check() {
        if (!goal || h === best) return { ok: true };
        const r = harvest(h);
        return { ok: false, msg: r.empty ? `The creek was empty by year ${r.empty}, so there was nothing to catch after that. The total was ${THOU(r.total)}.` : `${THOU(r.total)} crabs in 20 years, and the creek is still full of life. Could you catch more each year and still not empty it?` };
      },
      retry() { frozen = false; paint(); },
      reveal() { TAKES.forEach((k) => tried.add(k)); h = best; paint(); },
      lock(on) { frozen = !!on; paint(); },
    };
  });

  S.grove = { hillside, HH, PLOTS, treeflow, AH, FLOWS, beltArt, BH, energy, landUse, UH, SPOTS, harvest, TAKES, gy };
})();
