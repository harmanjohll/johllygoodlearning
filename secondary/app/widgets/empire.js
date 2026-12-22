/* =========================================================
   Secondary Studio: interactives for History, Unit 2, when the port
   was tied to a wider world (Lower Secondary)
   coal     plan the coal for a steamer from London to Hong Kong by the
            Suez Canal: choose where it stops, set sail, and see how
            far it gets; Singapore cannot be left out
   advance  Japan's armies from 1923 to 1941 on a map of East Asia,
            with the distance from the nearest one to Singapore, and
            what Britain was doing in the same year
   fleet    one main fleet and three seas: in each of four years, keep
            it in Europe or send it to Singapore, and read what each
            choice gives and what it costs
   Each follows the contract in AUTHORING.md. Class prefix: em-
   The facts behind every label are cited in the topic file that uses
   them (topics/h-port.js). Distances are measured by the studio along
   the routes drawn, or in a straight line, and rounded; the maps are
   simplified, and shaded land is only roughly drawn.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;

  S.css('empire', `
.em-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.em-w>*{min-width:0}
.em-svg{width:100%;height:auto;display:block;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper)}
.em-svg *{vector-effect:non-scaling-stroke}
.em-svg .sea{fill:color-mix(in srgb,var(--geography,#2E6763) 12%,var(--paper))}
.em-svg .land{fill:var(--bg2);stroke:var(--line2);stroke-width:1.1;stroke-linejoin:round}
.em-svg .held{fill:color-mix(in srgb,var(--shu) 42%,var(--paper));stroke:var(--shu);stroke-width:1.1;stroke-linejoin:round}
.em-svg .way{fill:none;stroke:var(--ink3);stroke-width:1.5;stroke-dasharray:3 4;stroke-linecap:round}
.em-svg .gone{fill:none;stroke:var(--subj);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.em-svg .st{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.em-svg .st.on{fill:var(--subj);stroke:var(--subj)}
.em-svg .st.sg{fill:var(--shu);stroke:var(--shu)}
.em-svg .nm{font:600 12px var(--text);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:3.2;stroke-linejoin:round}
.em-svg .nm.quiet{font-weight:500;fill:var(--ink2)}
.em-svg .big{font:600 18px var(--display);fill:var(--ink)}
.em-svg .far{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 4}
.em-svg .zone{fill:none;stroke:var(--line2);stroke-width:1.6}
.em-svg .zone.bad{fill:color-mix(in srgb,var(--shu) 16%,transparent);stroke:var(--shu)}
.em-svg .zone.ok{fill:color-mix(in srgb,var(--biology,#62723C) 18%,transparent);stroke:var(--biology,#62723C)}
.em-svg .hull{fill:var(--paper);stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.em-svg .stack{fill:var(--subj);stroke:var(--ink);stroke-width:1.1}
.em-svg .bar{fill:var(--paper);stroke:var(--ink2);stroke-width:1.3}
.em-svg .fill{fill:var(--subj)}
.em-svg .fill.low{fill:var(--shu)}
.em-svg .hot{cursor:pointer}
.em-note{font:500 15px/1.5 var(--text);color:var(--ink2);text-align:center;min-height:45px;max-width:520px}
.em-card{width:100%;border:1.5px solid var(--line2);border-radius:12px;padding:12px 14px;display:grid;gap:6px;align-content:start}
.em-card h4{margin:0;font:600 17px/1.3 var(--display)}
.em-card p{margin:0;font-size:15px;line-height:1.45;color:var(--ink2)}
.em-card dl{margin:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;font-size:15px;line-height:1.45}
.em-card dt{font-weight:600;color:var(--ink2)}
.em-card dd{margin:0}
.em-years button{padding:0 11px}
`);

  const f = (n) => Math.round(n * 10) / 10;
  const still = () => S.reducedMotion();
  const path = (pts, X, Y) => 'M' + pts.map(([a, b]) => `${f(X(a))} ${f(Y(b))}`).join('L') + 'Z';
  const text = (x, y, s, cls = 'nm', a = 'start') => `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${a}">${s}</text>`;
  const steam = (x, y, s = 1, dir = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s})"><path class="hull" d="M-13 -4H14L11 2Q0 4 -11 2Z"/><path class="hull" d="M-6 -8H6V-4H-6Z"/><path class="stack" d="M-1.5 -14H2.5V-8H-1.5Z"/></g>`;
  /** Where a ship is after going u (0 to 1) of the way along pts; and the line it has drawn. */
  function along(pts, u) {
    const d = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), all = d.reduce((a, b) => a + b, 0);
    let left = all * Math.max(0, Math.min(1, u)); const out = [pts[0]];
    for (let i = 0; i < d.length; i++) {
      if (left <= d[i]) { const k = d[i] ? left / d[i] : 0, p = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; out.push(p); return { p, line: out, dir: pts[i + 1][0] < pts[i][0] ? -1 : 1 }; }
      left -= d[i]; out.push(pts[i + 1]);
    }
    return { p: pts[pts.length - 1], line: out, dir: 1 };
  }
  const line = (pts, cls) => `<path class="${cls}" d="M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}"/>`;

  /* ---------- the map from Britain to China, for coal and fleet ---------- */
  const WX = (lon) => (lon + 14) * 2.5, WY = (lat) => (58 - lat) * 2.5 + 4;
  const WLAND = [
    [[-5.7, 50], [1.4, 51.2], [0.3, 53], [-1.6, 55], [-2, 57.5], [-5, 58.6], [-6, 56.5], [-3, 54.8], [-4.8, 53], [-3, 51.4]],
    [[-9.8, 51.6], [-6.2, 52.2], [-5.7, 54.6], [-8.2, 55.2], [-10, 54]],
    [[-6, 35.6], [-1, 35.3], [10, 37.2], [11, 33.5], [20, 31.2], [31.8, 31.2], [32.4, 29.8], [35.5, 24], [37.4, 20.5], [39.6, 15.4], [42.8, 11.8], [51.2, 11.8], [48, 5], [42, -1.5], [39.5, -8], [40.6, -17], [12, -17], [13.4, -8], [9.4, 1], [8.8, 4.4], [2, 6.3], [-4, 5.2], [-7.6, 4.3], [-13, 8.5], [-15, 8.5], [-15, 25], [-10, 31]],
    [[-9.3, 37], [-9.3, 43.2], [-1.8, 43.4], [-1.2, 46], [-4.6, 48.4], [1.6, 50.9], [4.5, 53], [8.4, 54], [8.6, 62], [123, 62], [123, 40.6], [121, 40.8], [117.8, 39], [122.3, 37], [119.3, 35], [121.9, 31], [119.5, 25.5], [114.2, 22.5], [110.4, 21], [106.7, 20.2], [108.8, 15.4], [109.2, 11.7], [105, 8.8], [102, 12.6], [100, 13.3], [99.4, 9.5], [102.2, 6.2], [104, 1.5], [103.2, 1.4], [100.4, 5.4], [98.4, 8.2], [97.4, 16.4], [94.4, 16], [91.6, 22.4], [87, 21.2], [80.2, 15.4], [79.8, 10.3], [77.5, 8.1], [73, 17.6], [72.6, 21.6], [67, 24.8], [57.2, 25.8], [50.4, 29.6], [48, 29.8], [51.6, 24.6], [56.4, 26], [59.6, 22.4], [55, 17.4], [43.6, 12.7], [39.2, 21], [35, 28], [34.4, 31.3], [36, 36.4], [28, 36.8], [26.4, 40], [23, 36.8], [19.6, 41.4], [13.2, 45.4], [18.2, 40.2], [15.8, 38.2], [9, 44.2], [3.2, 43.2], [-0.2, 38.8], [-2.2, 36.8], [-5.6, 36.1]],
    [[80, 9.6], [81.8, 7.4], [80.6, 6], [79.8, 7.6]],
    [[95.3, 5.6], [98, 4], [100.5, 2], [103.7, -1], [106, -3.2], [105.8, -5.8], [102.3, -4], [100.2, -1], [97.2, 2.4]],
    [[109, 1.6], [111.3, 2.6], [113, 3.2], [116.7, 7], [119, 5.2], [117.8, 1], [116.2, -4], [114.5, -4], [110.2, -2.8]],
    [[120.2, 23], [120.9, 22], [121.9, 25], [121, 25]],
    [[12.4, 37.8], [15.6, 38.2], [15, 36.7]], [[8.3, 39], [9.7, 39.2], [9.4, 42.8], [8.4, 41]],
  ];
  const world = () => `<rect class="sea" width="340" height="184"/>` + WLAND.map((p) => `<path class="land" d="${path(p, WX, WY)}"/>`).join('');
  const W2 = (pts) => pts.map(([a, b]) => [WX(a), WY(b)]);

  /* ---------- coal ---------- */
  // The stops are coaling stations of the time, in order; km is the distance from the one before.
  const STOPS = [
    { id: 'gib', name: 'Gibraltar', km: 2400, at: [-5.3, 36], dx: 4, dy: 17, via: [[0.5, 51.4], [1.4, 50.9], [-5.8, 48.8], [-9.9, 43], [-9.9, 37], [-5.3, 36]] },
    { id: 'mal', name: 'Malta', km: 1800, at: [14.5, 35.8], dx: 0, dy: -9, a: 'middle', via: [[-5.3, 36], [4, 37.6], [10.6, 37.9], [14.5, 35.8]] },
    { id: 'psd', name: 'Port Said', km: 1700, at: [32.3, 31.6], dx: 7, dy: -5, via: [[14.5, 35.8], [24, 33.8], [32.3, 31.6]] },
    { id: 'ade', name: 'Aden', km: 2600, at: [45, 12.4], dx: 0, dy: 19, a: 'middle', via: [[32.3, 31.6], [32.7, 29.5], [38.2, 20.4], [42.8, 13], [45, 12.4]] },
    { id: 'col', name: 'Colombo', km: 3900, at: [79.6, 6.8], dx: -2, dy: 19, a: 'middle', via: [[45, 12.4], [52, 12.6], [73, 8], [79.6, 6.8]] },
    { id: 'sin', name: 'Singapore', km: 2900, at: [103.9, 1.2], dx: 0, dy: 20, a: 'middle', via: [[79.6, 6.8], [80.6, 5.6], [95, 6.4], [98.6, 4.8], [101.6, 2.4], [103.9, 1.2]] },
  ];
  const END = { id: 'hkg', name: 'Hong Kong', km: 2600, at: [114.2, 22.2], via: [[103.9, 1.2], [104.8, 2], [110.4, 11], [114.2, 22.2]] };
  const LEGS = STOPS.concat(END), RANGE = 4000;
  const KM = (n) => n.toLocaleString('en');
  /**
   * The model: a steamer leaves London with coal for `range` km and fills up at each stop chosen.
   * Returns { arrived, km (gone in all), from (its last port), before (the next port it would have reached), past (km since from) }.
   */
  S.coalRun = function (stops, range = RANGE) {
    let left = range, km = 0, from = 'London', past = 0;
    for (const L of LEGS) {
      if (left < L.km) return { arrived: false, km: km + left, from, past: past + left, before: L.name };
      left -= L.km; km += L.km; past += L.km;
      if (stops.includes(L.id)) { left = range; from = L.name; past = 0; }
    }
    return { arrived: true, km, from, past, before: '' };
  };
  // cfg: mode 'explore' | 'plan' (arrive with the fewest stops), stops (chosen at the start), static.
  S.widget('coal', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    const BEST = ['gib', 'psd', 'ade', 'col', 'sin'];
    let on = (cfg.stops || []).slice(), run = null, gone = 0, raf = 0, done = false, note = '';
    const w = el('div', 'em-w'); host.appendChild(w);
    const box = el('div'); box.style.width = '100%'; w.appendChild(box);
    const pick = el('div', 'hs-pick'), row = el('div', 'hs-pick'), go = el('button', 'btn subj', 'Set sail'); go.type = 'button'; row.appendChild(go);
    const say = el('div', 'em-note'); say.setAttribute('aria-live', 'polite');
    if (mode !== 'show') { w.appendChild(pick); w.appendChild(row); }
    w.appendChild(say); w.appendChild(el('div', 'hs-cap', 'A simplified map. The coal the ship can carry is supposed; the distances are measured along the route drawn, and rounded.'));
    const total = LEGS.reduce((a, L) => a + L.km, 0);
    /** The state at `km` into the voyage: where the ship is, the line behind it, and the coal left. */
    function at(km) {
      let left = RANGE, k = km, pts = [], pos = W2([STOPS[0].via[0]])[0], dir = -1;
      for (const L of LEGS) {
        const leg = W2(L.via);
        if (k <= L.km) { const a = along(leg, L.km ? k / L.km : 1); return { p: a.p, dir: a.dir, line: pts.concat(a.line), left: left - k }; }
        k -= L.km; left -= L.km; pts = pts.concat(leg); pos = leg[leg.length - 1];
        if (on.includes(L.id)) left = RANGE;
      }
      return { p: pos, dir, line: pts, left: Math.max(0, left) };
    }
    function draw() {
      const A = at(gone), fill = Math.max(0, A.left) / RANGE;
      let g = world() + LEGS.map((L) => line(W2(L.via), 'way')).join('');
      if (gone > 0) g += line(A.line, 'gone');
      const L0 = W2([[0.5, 51.4]])[0]; g += `<circle class="st on" cx="${f(L0[0])}" cy="${f(L0[1])}" r="3.6"/>` + text(L0[0] + 17, L0[1] - 2, 'London');
      STOPS.forEach((s) => { const [x, y] = W2([s.at])[0], k = on.includes(s.id); g += `<g class="${mode === 'show' ? '' : 'hot'}" data-k="${s.id}"><circle cx="${f(x)}" cy="${f(y)}" r="20" fill="transparent"/><circle class="st${k ? ' on' : ''}" cx="${f(x)}" cy="${f(y)}" r="${k ? 5 : 4}"/>${text(x + s.dx, y + s.dy, s.name, 'nm' + (k ? '' : ' quiet'), s.a || 'start')}</g>`; });
      const [hx, hy] = W2([END.at])[0]; g += `<circle class="st sg" cx="${f(hx)}" cy="${f(hy)}" r="4"/>` + text(334, hy - 9, 'Hong Kong', 'nm', 'end');
      g += steam(A.p[0], A.p[1] - 2, 0.95, A.dir);
      g += text(8, 176, 'Coal') + `<rect class="bar" x="40" y="166" width="96" height="11" rx="3"/><rect class="fill${fill < 0.2 ? ' low' : ''}" x="41.5" y="167.5" width="${f(93 * fill)}" height="8" rx="2"/>`;
      const names = on.length ? STOPS.filter((s) => on.includes(s.id)).map((s) => s.name).join(', ') : 'none';
      box.innerHTML = `<svg class="em-svg" viewBox="0 0 340 184" role="img" aria-label="A map of the sea route from London to Hong Kong by the Suez Canal. Stops chosen for coal: ${names}. The ship has gone ${KM(Math.round(gone / 100) * 100)} km and has coal for ${KM(Math.max(0, Math.round(A.left / 100) * 100))} km more.">${g}</svg>`;
    }
    function paint() {
      pick.innerHTML = STOPS.map((s) => `<button type="button" data-k="${s.id}" aria-pressed="${on.includes(s.id)}">${s.name}</button>`).join('');
      go.textContent = run ? 'Sail again' : 'Set sail';
      say.textContent = note || `The ship can carry coal for ${KM(RANGE)} km. Hong Kong is ${KM(total)} km away. Choose where it fills up, then set sail.`;
      draw();
    }
    function finish() {
      const n = on.length;
      if (!run.arrived) note = `The coal ran out ${KM(Math.round(run.past / 100) * 100)} km after ${run.from}, before the ship could reach ${run.before}.`;
      else note = `Hong Kong, with ${n} ${n === 1 ? 'stop' : 'stops'}.` + (n > BEST.length ? ' Each stop costs time. Could one be left out?' : ' No stop here can be left out.');
      paint(); ctx.changed();
    }
    function toggle(k) {
      if (done || mode === 'show') return;
      cancelAnimationFrame(raf); on = on.includes(k) ? on.filter((x) => x !== k) : on.concat(k); run = null; gone = 0; note = ''; paint(); ctx.changed();
      const nb = pick.querySelector(`[data-k="${k}"]`); if (nb) nb.focus({ preventScroll: true });
    }
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (b) toggle(b.dataset.k); });
    box.addEventListener('click', (ev) => { const h = ev.target.closest('[data-k]'); if (h) toggle(h.dataset.k); });
    go.addEventListener('click', () => {
      if (done) return;
      cancelAnimationFrame(raf); const r = S.coalRun(on); run = r; note = '';
      if (still()) { gone = r.km; finish(); return; }
      let t0 = 0; const ms = 900 + r.km / 4.2;
      const step = (now) => { if (!w.isConnected) return; t0 = t0 || now; const u = Math.min(1, (now - t0) / ms); gone = r.km * u; if (u < 1) { draw(); raf = requestAnimationFrame(step); } else finish(); };
      gone = 0; say.textContent = 'Under way.'; raf = requestAnimationFrame(step);
    });
    paint();
    return {
      ready: () => mode !== 'plan' || !!run,
      check() {
        if (mode !== 'plan') return { ok: true };
        cancelAnimationFrame(raf); if (run) gone = run.km;
        if (run && run.arrived && on.length === BEST.length) { done = true; finish(); return { ok: true }; }
        finish();
        return { ok: false, msg: !run ? 'Set sail first.' : run.arrived ? 'You arrived, but one of these stops can be left out. Where is the way between two ports still under 4,000 km without the one in the middle?' : `The coal ran out after ${run.from}. Where on the way to the next stop could the ship fill up?` };
      },
      retry() { done = false; },
      reveal() { cancelAnimationFrame(raf); if (mode === 'plan') { on = BEST.slice(); run = S.coalRun(on); gone = run.km; done = true; finish(); } },
      lock(k) { if (mode === 'plan') done = !!k; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- advance ---------- */
  const AX = (lon) => (lon - 92) * 5, AY = (lat) => (50.5 - lat) * 5;
  const ALAND = [
    [[90, 22], [91.8, 22.2], [94.2, 18], [94.3, 16], [97.4, 16.5], [98.5, 12], [98.3, 8], [100.3, 5.5], [101.3, 3], [103.4, 1.4], [104.2, 1.6], [103.4, 4], [102.2, 6.2], [100.6, 7.3], [99.4, 9.5], [100, 13.3], [101, 12.6], [102.5, 12], [105, 8.7], [106.8, 10.4], [109.2, 11.7], [109.2, 13.5], [108, 16.2], [105.8, 19], [107, 21], [108.3, 21.6], [110, 20.4], [110.6, 21.3], [113.6, 22.2], [116.7, 23.3], [119.5, 25.5], [121.7, 28.5], [121.9, 31], [120.2, 34], [119.3, 35], [122.3, 37], [119, 37.5], [117.8, 39], [121, 40.8], [121.3, 39], [124.3, 40], [125, 38], [126.5, 37], [126.3, 34.4], [129.2, 35.2], [129.4, 37], [127.5, 39.3], [130.6, 42.4], [135, 44], [140, 50], [140, 52], [90, 52]],
    [[108.7, 19.2], [110.6, 20], [110.4, 18.7], [109.2, 18.2]],
    [[120.3, 16], [120.7, 18.5], [122.2, 18.3], [121.6, 16], [124, 13], [123.8, 12.6], [120.9, 13.7]],
    [[122, 7], [123.5, 8.6], [125.5, 9.6], [126.4, 7.3], [125.5, 5.8], [124, 7]],
    [[109, 1.6], [111.3, 2.6], [113, 3.2], [116.7, 7], [119, 5.2], [117.8, 1], [116.2, -4], [114.5, -4], [110.2, -2.8]],
    [[95.3, 5.6], [98, 4], [100.5, 2], [103.7, -1], [106, -3.2], [105.8, -5.8], [102.3, -4], [100.2, -1], [97.2, 2.4]],
    [[105.2, -6.8], [108.5, -6.7], [110.9, -6.4], [114.4, -7.7], [114.4, -8.6], [108, -7.8]],
    [[119.5, -5.5], [118.8, -2.8], [119.8, 0.4], [124.8, 1.6], [124.4, 0.4], [120.3, -0.4], [123, -0.9], [121.8, -1.9], [122.4, -4.6], [121, -2.8], [120.4, -5.4]],
  ];
  const HELD = {
    japan: [[[130, 31.3], [131.9, 33.3], [135.8, 33.5], [139.8, 35], [141, 38], [141.4, 41], [140, 40.6], [139.4, 38], [136.7, 37], [135.8, 35.5], [131, 34.4], [129.8, 33]], [[140.2, 41.7], [143.2, 42], [145.3, 43.3], [141.8, 45.4], [140.3, 43.2]]],
    colony: [[[124.3, 40], [125, 38], [126.5, 37], [126.3, 34.4], [129.2, 35.2], [129.4, 37], [127.5, 39.3], [130.6, 42.4], [128, 42], [126.5, 41.5]], [[120.2, 23], [120.9, 22], [121.9, 25], [121, 25]]],
    manchuria: [[[119.6, 40.2], [121, 40.8], [121.3, 39], [124.3, 40], [126.5, 41.5], [128, 42], [130.6, 42.4], [131.2, 45], [134.6, 48.2], [130.6, 48.8], [127.4, 50], [120, 50], [117, 48], [119.6, 44]]],
    china: [[[113.4, 40.6], [119.6, 40.2], [117.8, 39], [119, 37.5], [122.3, 37], [119.3, 35], [120.2, 34], [121.9, 31], [120.6, 30.2], [117.4, 30.6], [114, 30], [113.4, 34.6], [111.4, 36]]],
    hainan: [[[108.7, 19.2], [110.6, 20], [110.4, 18.7], [109.2, 18.2]]],
    tonkin: [[[102.4, 22.4], [105.5, 23.2], [108.1, 21.6], [107, 21], [105.8, 19], [104, 20]]],
    south: [[[105.8, 19], [108, 16.2], [109.2, 13.5], [109.2, 11.7], [106.8, 10.4], [105, 8.7], [102.5, 12], [102.5, 14.3], [105.4, 14.4], [104.8, 17.4], [102.4, 18.2], [101, 18.4], [100.6, 20.3], [102.2, 22.4], [104, 20]]],
  };
  const SGP = [103.85, 1.29];
  const TIMES = {
    1923: { held: ['japan', 'colony'], from: [120.3, 22.6], place: 'Taiwan', km: 3000, jp: 'Japan rules Korea and Taiwan. It has been Britain’s ally, but Britain has just let the alliance lapse.', uk: 'Tells Parliament of a plan for a great naval base at Sembawang, on the north of the island.' },
    1931: { held: ['japan', 'colony', 'manchuria'], from: [120.3, 22.6], place: 'Taiwan', km: 3000, jp: 'Its army seizes Manchuria, in the northeast of China.', uk: 'The base has been stopped and started for years. Now it becomes urgent.' },
    1937: { held: ['japan', 'colony', 'manchuria', 'china'], from: [120.3, 22.6], place: 'Taiwan', km: 3000, jp: 'Full war with China begins. Beijing, Shanghai and Nanjing fall that year.', uk: 'Has almost finished the naval base. Its great dock opens in February 1938, but no fleet is kept there.' },
    1940: { held: ['japan', 'colony', 'manchuria', 'china', 'hainan', 'tonkin'], from: [109.5, 18.3], place: 'Hainan', km: 2000, jp: 'It has held the island of Hainan since 1939. France has fallen to Germany, and in September Japan’s troops enter the north of French Indochina.', uk: 'Is at war with Germany and Italy, and fears invasion at home.' },
    1941: { held: ['japan', 'colony', 'manchuria', 'china', 'hainan', 'tonkin', 'south'], from: [106.7, 10.8], place: 'Saigon', km: 1100, jp: 'In July its troops enter the south of French Indochina, with its airfields and the harbour of Cam Ranh Bay.', uk: 'Stops selling oil to Japan, as the United States does. Malaya has far fewer aircraft than its commanders asked for.' },
  };
  const AY_IDS = Object.keys(TIMES);
  S.advanceKm = (y) => TIMES[y].km;
  /** The map itself, as SVG inside a 340 by 296 box: `held` shades what Japan's army had entered by that year. */
  S.advanceMap = (year) => {
    const y = String(year);
    const T = TIMES[y], sx = AX(SGP[0]), sy = AY(SGP[1]), fx = AX(T.from[0]), fy = AY(T.from[1]), indo = T.held.includes('tonkin');
    let g = '<rect class="sea" width="340" height="296"/>' + ALAND.map((p) => `<path class="land" d="${path(p, AX, AY)}"/>`).join('');
    T.held.forEach((k) => HELD[k].forEach((p) => { g += `<path class="held" d="${path(p, AX, AY)}"/>`; }));
    g += `<path class="far" d="M${f(sx)} ${f(sy)}L${f(fx)} ${f(fy)}"/><circle class="st" cx="${f(fx)}" cy="${f(fy)}" r="3.6"/><circle class="st sg" cx="${f(sx)}" cy="${f(sy)}" r="5"/>`;
    g += text(232, 62, 'Japan') + text(AX(104), AY(33), 'China') + text(AX(130.4), AY(37.4), 'Korea') + text(AX(122.8), AY(23), 'Taiwan') + text(sx - 8, sy + 18, 'Singapore', 'nm', 'middle') + text(AX(127.2), AY(12), 'Philippines', 'nm quiet');
    g += indo ? (y === '1941' ? text(fx - 9, fy - 5, T.place, 'nm', 'end') : text(fx + 10, fy + 5, T.place, 'nm')) : text(AX(105.4), AY(16), 'Indochina', 'nm quiet', 'middle');
    g += text(10, 26, y === '1941' ? 'July 1941' : y, 'big') + text(332, 268, `${T.place} to Singapore`, 'nm quiet', 'end') + text(332, 284, `about ${KM(T.km)} km`, 'nm', 'end');
    return g;
  };
  // cfg: year (shown first), mode 'explore' | 'tour' (ready once every year has been opened) | 'find' (answer: a year, wrong: { year: message }), static.
  S.widget('advance', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let y = String(cfg.year || 1923), done = false; const seen = new Set([y]);
    const w = el('div', 'em-w'); host.appendChild(w);
    const chips = el('div', 'hs-pick em-years'); if (mode !== 'show') w.appendChild(chips);
    const box = el('div'); box.style.width = '100%'; w.appendChild(box);
    const card = el('div', 'em-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cap = el('div', 'hs-cap'); w.appendChild(cap);
    function paint() {
      const T = TIMES[y], g = S.advanceMap(y);
      box.innerHTML = `<svg class="em-svg" viewBox="0 0 340 296" role="img" aria-label="A map of East Asia in ${y}. ${T.jp} The nearest of its forces to Singapore are in ${T.place}, about ${KM(T.km)} km away.">${g}</svg>`;
      chips.innerHTML = AY_IDS.map((k) => `<button type="button" data-y="${k}" aria-pressed="${k === y}">${k}</button>`).join('');
      card.innerHTML = `<dl><dt>Japan</dt><dd>${T.jp}</dd><dt>Britain</dt><dd>${T.uk}</dd></dl>`;
      cap.textContent = mode === 'tour' && seen.size < AY_IDS.length ? `${seen.size} of ${AY_IDS.length} years opened` : 'Shaded: Japan, and land its army had entered, roughly drawn.';
    }
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-y]'); if (!b || done) return; y = b.dataset.y; seen.add(y); paint(); ctx.changed(); const nb = chips.querySelector(`[data-y="${y}"]`); if (nb) nb.focus({ preventScroll: true }); });
    paint();
    return {
      ready: () => (mode === 'tour' ? seen.size === AY_IDS.length : mode === 'find' ? seen.size > 1 : true),
      check() {
        if (mode !== 'find') return { ok: true };
        if (y === String(cfg.answer)) { done = true; return { ok: true }; }
        return { ok: false, msg: (cfg.wrong || {})[y] || `In ${y} the nearest was ${TIMES[y].place}, about ${KM(TIMES[y].km)} km away.` };
      },
      retry() { done = false; },
      reveal() { AY_IDS.forEach((k) => seen.add(k)); if (mode === 'find') { y = String(cfg.answer); done = true; } paint(); },
      lock(k) { if (mode === 'find') done = !!k; },
    };
  });

  /* ---------- fleet ---------- */
  // Three seas and one main fleet. days: the planners' estimate for the fleet to reach Singapore, where one is recorded.
  const SEAS = { home: { c: [38, 24], rx: 34, ry: 20, name: 'Home waters' }, med: { c: [78, 60], rx: 48, ry: 15, name: 'Mediterranean' }, east: { c: [298, 116], rx: 34, ry: 44, name: 'Singapore' } };
  const YEARS = {
    1923: { label: '1923', title: 'Peace in Europe', bad: ['east'], who: 'Germany has lost the last war. Italy and France are friends.', days: 42,
      send: ['The fleet can go east in about 42 days, as planned.', 'Little. No strong navy in Europe threatens Britain.'],
      keep: ['Home is safe, but it was safe already.', 'If Japan attacks, Singapore must hold on alone.'] },
    1938: { label: '1938', title: 'Rivals at both ends', bad: ['home', 'med', 'east'], who: 'Germany is building up its forces again. Italy may side with it. Japan is at war in China.', days: 70,
      send: ['A strong fleet stands in Japan’s way, after about 70 days.', 'Germany and Italy see the fleet leave.'],
      keep: ['Germany and Italy are watched.', 'Japan can see that Singapore’s base has no fleet.'] },
    1939: { label: 'Late 1939', title: 'War with Germany', bad: ['home', 'east'], who: 'Germany’s navy is fairly small, and France is an ally whose fleet can watch the Mediterranean.', days: 180,
      send: ['Singapore gets its fleet, but only after about 180 days.', 'Fewer ships guard the food and arms that reach Britain by sea.'],
      keep: ['Britain and its supplies at sea are better guarded.', 'The garrison may have to hold on for half a year.'] },
    1940: { label: 'Late 1940', title: 'France has fallen', bad: ['home', 'med', 'east'], who: 'Italy has joined Germany. The French fleet no longer watches the Mediterranean.', days: 0,
      send: ['Singapore would have ships to defend it.', 'Italy’s fleet is free to join Germany’s, and Britain itself could be lost.'],
      keep: ['Germany and Italy are held back at sea.', 'No main fleet will come to Singapore. The plan of 1923 is broken.'] },
  };
  const FY = Object.keys(YEARS);
  S.fleetDays = (y) => YEARS[y].days;
  // cfg: year, mode 'explore' | 'tour' (ready once a choice has been made in every year) | 'find' (answer: a year, wrong), static.
  S.widget('fleet', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let y = String(cfg.year || 1923), pickd = {}, done = false; if (cfg.static && cfg.choice) pickd[y] = cfg.choice;
    const seen = new Set([y]);
    const w = el('div', 'em-w'); host.appendChild(w);
    const chips = el('div', 'hs-pick em-years'); if (mode !== 'show') w.appendChild(chips);
    const box = el('div'); box.style.width = '100%'; w.appendChild(box);
    const act = el('div', 'hs-pick'); if (mode === 'explore' || mode === 'tour') w.appendChild(act);
    const card = el('div', 'em-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cap = el('div', 'hs-cap'); w.appendChild(cap);
    const madeAll = () => FY.every((k) => pickd[k]);
    function paint() {
      const Y = YEARS[y], c = pickd[y], at = c === 'send' ? 'east' : 'home';
      let g = world();
      Object.entries(SEAS).forEach(([k, s]) => {
        const bad = Y.bad.includes(k), ok = bad && (k === at || (k === 'med' && at === 'home'));
        g += `<ellipse class="zone${ok ? ' ok' : bad ? ' bad' : ''}" cx="${s.c[0]}" cy="${s.c[1]}" rx="${s.rx}" ry="${s.ry}"/>`;
      });
      g += text(76, 18, 'Home waters') + text(82, 90, 'Mediterranean', 'nm', 'middle') + text(294, 176, 'Singapore', 'nm', 'middle');
      const s = W2([SGP])[0]; g += `<circle class="st sg" cx="${f(s[0])}" cy="${f(s[1])}" r="4.5"/>`;
      const P = at === 'east' ? [300, 122] : [32, 32]; g += steam(P[0], P[1], 1.05) + steam(P[0] - 14, P[1] - 12, 0.75) + steam(P[0] + 13, P[1] - 13, 0.75);
      if (Y.days || c !== 'send') g += text(186, 160, Y.days ? `about ${Y.days} days` : 'no fleet to spare', 'nm', 'middle') + text(186, 176, Y.days ? 'for the fleet to arrive' : 'for Singapore', 'nm quiet', 'middle');
      box.innerHTML = `<svg class="em-svg" viewBox="0 0 340 184" role="img" aria-label="${Y.label}. A map from Britain to Singapore. The main fleet is ${at === 'east' ? 'at Singapore' : 'in home waters'}. Under threat: ${Y.bad.map((k) => SEAS[k].name).join(', ')}. ${Y.days ? `The fleet would need about ${Y.days} days to arrive.` : 'No main fleet can be spared for Singapore.'}">${g}</svg>`;
      chips.innerHTML = FY.map((k) => `<button type="button" data-y="${k}" aria-pressed="${k === y}">${YEARS[k].label}</button>`).join('');
      act.innerHTML = [['keep', 'Keep it in Europe'], ['send', 'Send it to Singapore']].map(([k, t]) => `<button type="button" data-c="${k}" aria-pressed="${c === k}">${t}</button>`).join('');
      card.innerHTML = `<h4>${Y.title}</h4><p>${Y.who}</p>` + (c ? `<dl><dt>Gain</dt><dd>${Y[c][0]}</dd><dt>Cost</dt><dd>${Y[c][1]}</dd></dl>` : mode === 'tour' || mode === 'explore' ? '<p>Where should the main fleet be?</p>' : '');
      const n = FY.filter((k) => pickd[k]).length;
      cap.textContent = mode === 'tour' && n < FY.length ? `You have placed the fleet in ${n} of ${FY.length} years` : 'Red: a sea under threat. Green: a sea the fleet guards. Not to scale.';
    }
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-y]'); if (!b || done) return; y = b.dataset.y; seen.add(y); paint(); ctx.changed(); const nb = chips.querySelector(`[data-y="${y}"]`); if (nb) nb.focus({ preventScroll: true }); });
    act.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || done) return; pickd[y] = b.dataset.c; paint(); ctx.changed(); const nb = act.querySelector(`[data-c="${pickd[y]}"]`); if (nb) nb.focus({ preventScroll: true }); });
    paint();
    return {
      ready: () => (mode === 'tour' ? madeAll() : mode === 'find' ? seen.size > 1 : true),
      check() {
        if (mode !== 'find') return { ok: true };
        if (y === String(cfg.answer)) { done = true; return { ok: true }; }
        return { ok: false, msg: (cfg.wrong || {})[y] || `${YEARS[y].label}: ${YEARS[y].who}` };
      },
      retry() { done = false; },
      reveal() { if (mode === 'find') { y = String(cfg.answer); done = true; } else FY.forEach((k) => { pickd[k] = pickd[k] || 'keep'; }); paint(); },
      lock(k) { if (mode === 'find') done = !!k; },
    };
  });
})();
