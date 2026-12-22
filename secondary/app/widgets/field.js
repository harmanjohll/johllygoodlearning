/* =========================================================
   Secondary Studio: fieldwork, the apparatus for the Geography investigations
   rainrig    ten rain gauges under the trees and one in the open, read after each rain
   transrig   a rope line from the sea inland through a mangrove, with a plot
              to count and a water logger to read at every 50 m
   pots       the eleven gauges after one of those rains, as a still figure
   belt3      the same walk as a still figure: the trees counted along the line
   Every reading here is modelled, and each rig says so in its small print.
   Loads after rigs.js (Studio.rig and the rg- classes), clip.js and
   forest.js (it uses their drawings).
   Class prefix: fd-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, K = S.clipKit, R = S.forest;
  const f = (n) => Math.round(n * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // a fixed scatter from 0 to 1: the same every time it is asked for
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

  S.css('field', `
.fd-tube{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.fd-wet{fill:color-mix(in srgb,#4A7FA8 62%,var(--paper));stroke:none}
.fd-drop{stroke:color-mix(in srgb,#4A7FA8 85%,var(--ink));stroke-width:1.3;stroke-linecap:round;fill:none}
.fd-grass{fill:color-mix(in srgb,var(--biology,#62723C) 20%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.rg-svg .fd-n{font:500 12px var(--mono);fill:var(--ink)}
.rg-svg .fd-s{font:500 12px var(--text);fill:var(--ink2)}
.rg-svg .fd-k{font:600 12px var(--text);fill:var(--ink)}
.fd-line{fill:none;stroke:var(--shu);stroke-width:1.8;stroke-linecap:round}
.fd-post{stroke:var(--shu);stroke-width:1.6}
.fd-here{fill:var(--shu);stroke:var(--paper);stroke-width:1.4}
.fd-box{fill:var(--paper);stroke:var(--line2);stroke-width:1.2}
.fd-plot{fill:color-mix(in srgb,#6B5B4B 16%,var(--paper));stroke:var(--shu);stroke-width:1.6}
.fd-a{fill:color-mix(in srgb,var(--history,#7E5F22) 34%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.fd-r{fill:color-mix(in srgb,var(--geography,#2E6763) 78%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.fd-b{fill:color-mix(in srgb,var(--maths,#6B4F66) 40%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.rg-svg .fd-l{font:600 11px var(--text);fill:var(--ink);text-anchor:middle}
.rg-svg .fd-l.w{fill:var(--on)}
.fd-zero{stroke:var(--line2);stroke-width:1}
.fd-now{fill:var(--shu);opacity:.13}
`);

  /* a minus and plus control with a value between them, 44 px targets */
  function stepper(w, o) {
    w.appendChild(el('div', 'rg-small', o.label));
    const box = el('div', 'rg-ctl', `<button class="nw-step" type="button" data-d="-1" aria-label="${o.minus}">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${o.plus}">+</button>`);
    w.appendChild(box);
    let v = o.value, off = false;
    const paint = () => { box.querySelector('.val').textContent = o.fmt(v); box.querySelectorAll('[data-d]').forEach((b) => { b.disabled = off || (+b.dataset.d < 0 ? v <= o.min : v >= o.max); }); };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const nv = clamp(v + +b.dataset.d * o.step, o.min, o.max); if (nv === v) return; v = nv; paint(); o.onChange(v); });
    paint();
    return { set(nv) { v = nv; paint(); }, lock(on) { off = on; paint(); } };
  }

  /* ---------- rainrig: how much of the rain gets through the leaves? ---------- */
  // Ten rains, taken as they come. Under old trees the mean of the ten gauges is about 0.9 × the rain − 2 mm: the leaves
  // hold the first 2 mm or so, and about a tenth of the rest dries off the leaves or runs down the trunks. Under young
  // trees, about 0.97 × the rain − 0.5 mm. The numbers are illustrative. Each gauge keeps its own share, from under a half to
  // over one and a half times the mean, since leaves drip onto some places and shelter others; each is read to 1 mm.
  const RAINS = [24, 6, 38, 1, 12, 52, 3, 18, 30, 45];
  const SITE = {
    old: { a: 0.9, b: 2, k: [0.4, 0.8, 1.3, 0.9, 1.15, 0.6, 1.55, 0.7, 1.2, 1.4], name: 'old rainforest' },
    young: { a: 0.97, b: 0.5, k: [0.9, 1.05, 0.95, 1.1, 1, 0.85, 1.1, 1, 1.05, 1], name: 'trees planted five years ago' },
  };
  const rainMean = (site, x) => Math.max(0, SITE[site].a * x - SITE[site].b);
  /** The ten gauges after a rain of x mm in the open. */
  function gauges(site, x) { const T = SITE[site], m = rainMean(site, x); return T.k.map((k, i) => Math.round(m * k * (1 + 0.14 * (hsh(i + 1, x + 3) - 0.5)))); }
  function rainRow(site, x) { const g = gauges(site, x), lo = Math.min(...g), hi = Math.max(...g); return { x, y: Math.round(g.reduce((a, b) => a + b, 0)) / 10, list: lo === hi ? `${lo}` : `${lo} to ${hi}`, g }; }
  const GX = (k) => 112 + k * 23.4; // the ten gauges, along the ground and again below it
  /** The eleven gauges enlarged, standing on y = B: the one in the open, then the ten. p: how full so far (0 to 1); bare: no numbers yet. */
  function tubes(site, x, B, p, bare) {
    const U = 1.12, r = rainRow(site, x); // U: units to 1 mm
    const tube = (cx, v, wd) => { const h = Math.min(86, v * U * p); return `<rect class="fd-tube" x="${f(cx - wd / 2)}" y="${B - 88}" width="${wd}" height="88" rx="3"/>${h > 0.4 ? `<rect class="fd-wet" x="${f(cx - wd / 2 + 1.2)}" y="${f(B - h - 1)}" width="${f(wd - 2.4)}" height="${f(h)}"/>` : ''}${bare ? '' : `<text class="fd-n halo" x="${f(cx)}" y="${f(Math.max(B - 78, B - h - 5))}" text-anchor="middle">${v}</text>`}`; };
    return `<path class="rf-axis" d="M20 ${B - 80 * U}V${B}${[0, 20, 40, 60, 80].map((m) => `M16 ${f(B - m * U)}H20`).join('')}"/>${[0, 20, 40, 60, 80].map((m) => `<text class="rf-tick" x="13" y="${f(B - m * U + 4)}" text-anchor="end" style="font-size:11px">${m}</text>`).join('')}`
      + tube(44, x, 26) + r.g.map((v, k) => tube(GX(k), v, 18)).join('')
      + `<text class="fd-k" x="44" y="${B + 16}" text-anchor="middle">in the open</text><text class="fd-k" x="${f((GX(0) + GX(9)) / 2)}" y="${B + 16}" text-anchor="middle">ten under the trees, in mm</text>`;
  }

  S.rig('rainrig', (host, cfg, api) => {
    const site = cfg.site === 'young' ? 'young' : 'old', W = 340, H = 272, GY = 132, still = S.reducedMotion();
    let i = 0, t = 0, raf = 0, t0 = 0, falling = false, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait for the next rain</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `A rain gauge is a tube that catches rain; the depth of water in it is the rain that fell there. One stands in a clearing. Ten stand under ${SITE[site].name}, at places chosen at random. All are read to 1 mm after each rain, then emptied. Modelled, not measured.`));
    function trees() {
      if (site === 'young') return [[110, 11, 13], [140, 13, 15], [168, 10, 13], [196, 13, 16], [226, 11, 14], [254, 14, 16], [284, 11, 14], [314, 13, 15]].map(([x, h, r], n) => R.rtree(x, GY, h * 3.3, r, r * 0.74, { w: 3, cls: n % 2 ? '' : 'c', n: 8, seed: n + 2 })).join('');
      let g = R.rtree(178, GY, 122, 32, 20, { w: 8, butt: true, cls: 'c', seed: 2 });
      [[116, 96, 28, 18, 1], [150, 90, 26, 17, 4], [214, 98, 30, 18, 7], [250, 92, 27, 17, 3], [288, 100, 31, 19, 8], [324, 94, 27, 17, 6]].forEach(([x, h, rx, ry, sd]) => { g += R.rtree(x, GY, h, rx, ry, { w: 5, cls: sd % 2 ? '' : 'b', seed: sd }); });
      return g + `<rect class="rf-shade" x="92" y="62" width="250" height="${GY - 62}"/>`;
    }
    const TREES = trees();
    function rain() {
      // drops as they fall: thick in the open, fewer and later under the leaves
      const x = RAINS[i], n = Math.round(10 + x * 1.1), top = site === 'young' ? 84 : 42;
      let d = '';
      for (let k = 0; k < n; k++) { const px = 6 + hsh(k, 1) * 328, u = (hsh(k, 2) + t * 2.6) % 1, end = px > 92 ? top : GY; const y = u * end; d += `M${f(px)} ${f(y)}v6`; }
      const thr = Math.round(n * 0.7 * clamp(rainMean(site, x) / Math.max(1, x), 0, 1));
      if (t > 0.15) for (let k = 0; k < thr; k++) { const px = 98 + hsh(k, 5) * 236, u = (hsh(k, 6) + t * 2) % 1; d += `M${f(px)} ${f(top + 22 + u * (GY - top - 28))}v4`; }
      return `<path class="fd-drop" d="${d}"/>`;
    }
    function draw() {
      const x = RAINS[i], r = rainRow(site, x);
      let g = `<rect class="sky" width="${W}" height="${GY}"/>` + TREES;
      g += `<path class="rf-soil" d="M-2 ${GY}H342V${GY + 10}H-2Z"/>`;
      const small = (cx) => `<rect class="fd-tube" x="${f(cx - 3.4)}" y="${GY - 13}" width="6.8" height="13" rx="1.6"/>`;
      g += small(44) + r.g.map((_, k) => small(GX(k))).join('');
      if (falling) g += rain();
      g += tubes(site, x, 246, falling ? clamp(t, 0, 1) : 1, falling); // the same gauges, enlarged
      svg.innerHTML = g;
      svg.setAttribute('aria-label', falling ? 'It is raining on the clearing and on the trees.' : `After rain ${i + 1}: ${x} mm in the open. Under the trees the ten gauges hold ${r.g.join(', ')} mm, a mean of ${r.y.toFixed(1)} mm.`);
      read.innerHTML = `<span>Rain</span><b>${i + 1} of ${RAINS.length}</b><span>In the open</span><b>${falling ? '…' : `${x} mm`}</b><span>Under the trees, mean of ten</span><b>${falling ? '…' : `${r.y.toFixed(1)} mm`}</b>`;
      note.textContent = falling ? 'It is raining. The gauges are filling.' : i === 0 ? 'It rained last night. Read the gauges and record them.' : i === RAINS.length - 1 ? 'That was the last rain of your fieldwork.' : 'Record it before you wait: the gauges are emptied each time.';
      go.disabled = off || falling || i >= RAINS.length - 1;
      go.textContent = i >= RAINS.length - 1 ? 'No more rain' : 'Wait for the next rain';
      again.disabled = off || falling || i === 0;
    }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      t = (now - t0) / 1700;
      if (t < 1) { draw(); raf = requestAnimationFrame(frame); return; }
      raf = 0; falling = false; draw(); api.changed();
    }
    go.addEventListener('click', () => {
      if (off || falling || i >= RAINS.length - 1) return;
      i += 1;
      if (still) { draw(); api.changed(); return; }
      falling = true; t = 0; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || falling) return; i = 0; draw(); api.changed(); });
    draw();
    return {
      read: () => (falling ? null : rainRow(site, RAINS[i])),
      at: (x) => rainRow(site, x),
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });

  /* the eleven gauges after one of the rains, as a still figure: { x: a rain in RAINS, site } */
  S.widget('pots', (host, cfg) => {
    const site = cfg.site === 'young' ? 'young' : 'old', x = cfg.x || 52, r = rainRow(site, x);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 340 122" role="img" aria-label="A rain of ${x} mm in the open. The ten gauges under the trees hold ${r.g.join(', ')} mm.">${tubes(site, x, 100, 1)}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- transrig: a walk in from the sea ---------- */
  // An imagined shore. The mud rises steeply near the sea and flattens inland, and the tide is a smooth wave, so the hours a
  // day a place spends under water fall quickly at first and then gently, from 13 hours at the edge of the sea to a little
  // over 1 hour 600 m inland. The hours at which each kind of tree is common follow the classes used for mangroves in
  // Southeast Asia (Avicennia above about 7 hours, Rhizophora between about 3 and 7, Bruguiera below about 4), and the fall
  // is close to one measured in Can Gio, Vietnam (13.4 hours at 18 m, 4.9 at 205 m, 2.0 at 450 m, 1.7 at 680 m).
  const END = 600, STEP = 50;
  const level = (x) => Math.min(0.999, -0.13 + 1.15 * (1 - Math.exp(-x / 170))); // height of the mud, as a share of half the tidal range
  const tideHours = (x) => (24 / Math.PI) * Math.acos(level(x));
  const TREES = { // counted in a plot 10 m by 10 m at each stop
    a: [6, 9, 8, 5, 3, 1, 1, 0, 0, 0, 0, 0, 0],
    r: [0, 0, 2, 6, 8, 9, 7, 5, 3, 2, 1, 0, 0],
    b: [0, 0, 0, 0, 1, 2, 4, 6, 8, 9, 8, 7, 5],
  };
  const KIND = { a: { name: 'Avicennia', root: 'pencil' }, r: { name: 'Rhizophora', root: 'prop' }, b: { name: 'Bruguiera', root: 'knee' } };
  const KS = ['a', 'r', 'b'];
  const transRow = (x) => { const k = Math.round(x / STEP); return { x, y: Math.round(tideHours(x) * 10) / 10, a: TREES.a[k], r: TREES.r[k], b: TREES.b[k] }; };
  const TX = (x) => 30 + x * 0.48; // the line, across the drawing
  const countText = (r) => KS.filter((k) => r[k]).map((k) => `${r[k]} ${KIND[k].name}`).join(', ');

  /** The shore in section with its trees. o.at: where he stands; o.seen: the stops visited. */
  function shoreSection(o = {}) {
    const top = 96, amp = 26, my = (x) => top - level(clamp((x - 30) / 0.48, -20, 660)) * amp; // the surface of the mud, by drawing x
    const hi = top - amp * 1.0;
    let g = `<rect class="sky" width="340" height="126"/>`;
    KS.forEach((k) => TREES[k].forEach((n, i) => {
      if (n < 3) return;
      const best = KS.every((q) => TREES[q][i] <= n);
      if (best) g += R.mtree(KIND[k].root, TX(i * STEP), my, 0.44);
      else if (n >= 5) g += R.mtree(KIND[k].root, TX(i * STEP) + 11, my, 0.34);
    }));
    let bed = ''; for (let x = -2; x <= 342; x += 8) bed += `${x === -2 ? 'M' : 'L'}${x} ${f(my(x))}`;
    g += `<path class="rf-water" d="M-2 ${hi}H342V${f(my(342))}${[...Array(43)].map((_, k) => { const x = 340 - k * 8; return `L${x} ${f(my(x))}`; }).join('')}L-2 ${f(my(-2))}Z" style="opacity:.42"/>`;
    g += `<path class="rf-mud" d="${bed}V128H-2Z"/>`;
    // the rope line and its posts
    let rope = ''; for (let i = 0; i <= END / STEP; i++) { const x = TX(i * STEP); g += `<path class="fd-post" d="M${x} ${f(my(x) + 1)}v-6"/>`; rope += `${i ? 'L' : 'M'}${x} ${f(my(x) - 5)}`; }
    g += `<path class="fd-line" d="${rope}"/>`;
    if (o.at != null) { const x = TX(o.at), y = my(x) - 5; g += `<path class="fd-here" d="M${f(x)} ${f(y - 2)}l-6 -11h12z"/>`; }
    g += `<text class="rf-tick halo" x="4" y="13">high tide reaches here</text><path class="fd-drop" d="M66 17V${hi - 2}" style="stroke-width:1"/>`;
    g += `<text class="fd-k halo" x="4" y="122">sea</text><text class="fd-k halo" x="336" y="122" text-anchor="end">dry land</text>`;
    return g;
  }
  /** The trees counted along the line, one row for each kind. seen: a list of distances counted. */
  function beltRows(y0, seen, at) {
    const RH = 30, U = 2.6; let g = '';
    if (at != null) g += `<rect class="fd-now" x="${f(TX(at) - 9)}" y="${y0}" width="18" height="${RH * 3 + 2}"/>`;
    KS.forEach((k, j) => {
      const base = y0 + RH * (j + 1) - 1;
      g += `<path class="fd-zero" d="M18 ${base}H330"/>`;
      seen.forEach((x) => { const n = TREES[k][x / STEP]; if (n) g += `<rect class="fd-${k}" x="${f(TX(x) - 7)}" y="${f(base - n * U)}" width="14" height="${f(n * U)}"/>`; });
      g += `<text class="fd-l" x="8" y="${base - 6}" style="font-size:13px">${k.toUpperCase()}</text>`;
    });
    for (let x = 0; x <= END; x += 100) g += `<text class="rf-tick" x="${TX(x)}" y="${y0 + RH * 3 + 14}" text-anchor="middle">${x}</text>`;
    return g + `<text class="rf-tick" x="336" y="${y0 + RH * 3 + 28}" text-anchor="end">metres from the sea</text>`;
  }
  const keyHTML = `<div class="rf-key">${KS.map((k) => `<span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="display:inline-block;vertical-align:-3px;margin-right:5px"><circle class="fd-${k}" cx="8" cy="8" r="7"/></svg>${k.toUpperCase()} ${KIND[k].name}</span>`).join('')}</div>`;

  S.rig('transrig', (host, cfg, api) => {
    const W = 340, H = 366;
    let x = 0, off = false;
    const seen = new Set([0].concat(((api.lab && api.lab.data) || []).map((r) => r.x)));
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>${keyHTML}`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Distance along the line from the sea', fmt: (v) => `${v} m`, min: 0, max: END, step: STEP, value: x, minus: 'Walk 50 m towards the sea', plus: 'Walk 50 m inland', onChange: (v) => { x = v; seen.add(v); draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'An imagined shore, with a post on the rope every 50 m. At each post you count every tree in a plot 10 m by 10 m, and a logger, left in the mud for a month, gives the mean hours a day it spent under water. Modelled on shores in Southeast Asia, not measured.'));
    function plot(x0, y0, s) { // the plot from above, one mark for each tree
      const r = transRow(x), list = KS.flatMap((k) => Array(r[k]).fill(k));
      let g = `<rect class="fd-plot" x="${x0}" y="${y0}" width="${s}" height="${s}"/>`;
      const cells = [...Array(16)].map((_, k) => k).sort((p, q) => hsh(p, x + 1) - hsh(q, x + 1));
      list.forEach((k, n) => { const c = cells[n % 16], u = s / 4, cx = x0 + u * ((c % 4) + 0.5) + (hsh(c, x + 7) - 0.5) * 3, cy = y0 + u * (Math.floor(c / 4) + 0.5) + (hsh(c, x + 9) - 0.5) * 3; g += `<circle class="fd-${k}" cx="${f(cx)}" cy="${f(cy)}" r="9"/><text class="fd-l${k === 'r' ? ' w' : ''}" x="${f(cx)}" y="${f(cy + 4)}">${k.toUpperCase()}</text>`; });
      return g + `<text class="fd-s" x="${x0 + s / 2}" y="${y0 + s + 15}" text-anchor="middle">10 m by 10 m</text>`;
    }
    function day(x0, y0, wd) { // one day at this post: two high tides
      const h = tideHours(x), X = (t) => x0 + (t / 24) * wd;
      let g = `<rect class="fd-tube" x="${x0}" y="${y0}" width="${wd}" height="24" rx="3"/>`;
      const id = `fd-c${Math.random().toString(36).slice(2, 7)}`;
      g += `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${wd}" height="24" rx="3"/></clipPath><g clip-path="url(#${id})">${[6, 18].map((m) => `<rect class="fd-wet" x="${f(X(m - h / 4))}" y="${y0}" width="${f((h / 2 / 24) * wd)}" height="24"/>`).join('')}</g><rect class="fd-tube" x="${x0}" y="${y0}" width="${wd}" height="24" rx="3" style="fill:none"/>`;
      g += [0, 6, 12, 18, 24].map((m) => `<path class="rf-axis" d="M${f(X(m))} ${y0 + 24}v4"/><text class="rf-tick" x="${f(X(m))}" y="${y0 + 40}" text-anchor="middle">${m}</text>`).join('');
      return g + `<text class="fd-k" x="${x0}" y="${y0 - 8}">One day at this post</text><text class="fd-s" x="${x0 + wd / 2}" y="${y0 + 55}" text-anchor="middle">hours; blue is under water</text>`;
    }
    function draw() {
      const r = transRow(x);
      svg.innerHTML = shoreSection({ at: x }) + beltRows(132, [...seen].sort((a, b) => a - b), x) + plot(18, 262, 84) + day(130, 284, 192);
      svg.setAttribute('aria-label', `At ${x} m from the sea: ${countText(r)} in the plot. The mud is under water for ${r.y.toFixed(1)} hours a day.`);
      read.innerHTML = `<span>From the sea</span><b>${x} m</b><span>Under water each day</span><b>${r.y.toFixed(1)} h</b>${KS.map((k) => `<span>${KIND[k].name}</span><b>${r[k]}</b>`).join('')}`;
    }
    draw();
    return {
      read: () => transRow(x),
      at: (v) => { seen.add(v); draw(); return transRow(v); },
      set(v) { if (v < 0 || v > END || v % STEP) return null; x = v; seen.add(v); st.set(v); draw(); return transRow(v); },
      lock(on) { off = on; st.lock(on); },
      destroy() {},
    };
  });

  /* the walk as a still figure: his own stops when he has some, otherwise the whole line */
  S.widget('belt3', (host, cfg, ctx) => {
    const own = ((ctx.lab && ctx.lab.data) || []).map((r) => r.x).filter((x) => x % STEP === 0 && x <= END).sort((a, b) => a - b);
    const seen = own.length ? own : [...Array(END / STEP + 1)].map((_, k) => k * STEP);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 340 124" role="img" aria-label="The number of trees of each kind in the plot at each stop: ${seen.map((x) => `${x} m, ${countText(transRow(x))}`).join('; ')}">${beltRows(4, seen)}</svg></div>${keyHTML}`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.field = { rainMean, gauges, rainRow, tideHours, transRow, RAINS };
})();
