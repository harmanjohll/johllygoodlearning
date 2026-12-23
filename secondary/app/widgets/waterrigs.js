/* =========================================================
   Secondary Studio: the apparatus for the Water investigations
   nightrig   one spot in a pond, read by an oxygen meter at any hour of the day
              or night; the pond is green with algae, or clear
   pondpic    the same pond at one or two hours, as a still figure with no numbers
   showerrig  a shower caught in a tub for a chosen number of seconds, under an
              ordinary head or a water saving one
   damrig     Cape Town's dams, week by week, from the city's own statements
   damfig     the same dams in one week, as a still figure
   The readings of the pond and the shower are modelled, and each rig says so in its
   small print. The dam levels are the city's own, cited in topics/g-water.js.
   Loads after rigs.js (Studio.rig and the rg- classes), clip.js (its
   drawings) and geog.js (the Sun, the fish and the gg- colours).
   Class prefix: wr-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, K = S.clipKit;
  const f = (n) => Math.round(n * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // a fixed scatter from 0 to 1: the same every time it is asked for
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

  S.css('waterrigs', `
.wr-day{fill:color-mix(in srgb,#7FB2D6 26%,var(--paper))}
.wr-night{fill:color-mix(in srgb,#22304A 84%,var(--paper))}
.wr-moon{fill:#EFE6CF;stroke:color-mix(in srgb,#22304A 60%,#EFE6CF);stroke-width:.8}
.wr-star{fill:#EFE6CF}
.wr-water{stroke:color-mix(in srgb,#4A7FA8 60%,var(--ink2));stroke-width:1.3;stroke-linejoin:round}
.wr-water.green{fill:color-mix(in srgb,#6E8B3D 40%,var(--paper))}
.wr-water.clear{fill:color-mix(in srgb,#4A7FA8 22%,var(--paper))}
.wr-dark{fill:#22304A}
.wr-alga{fill:color-mix(in srgb,#55722A 88%,var(--ink))}
.wr-wood{fill:color-mix(in srgb,#8B6B47 48%,var(--paper));stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.wr-cable{fill:none;stroke:var(--ink);stroke-width:1.3}
.wr-probe{fill:var(--shu);stroke:var(--ink);stroke-width:1}
.wr-lcd{fill:var(--paper);stroke:var(--ink2);stroke-width:1.3}
.rg-svg .wr-lcdt{font:500 15px var(--mono);fill:var(--ink)}
.rg-svg .wr-s{font:500 12px var(--text);fill:var(--ink2)}
.rg-svg .wr-k{font:600 12px var(--text);fill:var(--ink)}
.rg-svg .wr-sn{font:600 12px var(--text);fill:#F2EBDB}
.wr-bar{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.wr-now{fill:var(--shu);stroke:var(--paper);stroke-width:1}
.wr-step{width:auto;min-width:50px;padding:0 10px;border-radius:22px;font-size:16px}
.wr-two{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:520px}
.wr-two figure{margin:0;display:grid;gap:6px}
.wr-two figcaption{font:500 15px/1.35 var(--text);color:var(--ink2);text-align:center}
.wr-pic{width:100%;height:auto;display:block;border-radius:8px}
.wr-tile{fill:none;stroke:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke-width:1}
.wr-pipe{fill:none;stroke:var(--ink2);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.wr-head{fill:color-mix(in srgb,var(--ink) 24%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.wr-jet{fill:none;stroke:color-mix(in srgb,#4A7FA8 78%,var(--paper));stroke-width:1.6;stroke-linecap:round;stroke-dasharray:7 5}
.wr-fill{fill:color-mix(in srgb,#4A7FA8 30%,var(--paper))}
.wr-top{stroke:#4A7FA8;stroke-width:1.6}
.wr-tub{fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.wr-tk{stroke:var(--ink2);stroke-width:1.1}
.wr-floor{stroke:var(--line2);stroke-width:1.6}
.wr-table{fill:color-mix(in srgb,var(--ink) 13%,var(--paper));stroke:var(--ink3);stroke-width:1.1;stroke-linejoin:round}
.wr-dry{fill:none;stroke:color-mix(in srgb,#C9A66B 70%,var(--paper));stroke-width:5;stroke-linecap:round}
.wr-full{fill:none;stroke:var(--ink3);stroke-width:1.1;stroke-dasharray:3 4}
.wr-zero{fill:none;stroke:var(--shu);stroke-width:1.8;stroke-dasharray:6 4}
.rg-svg .wr-hl{paint-order:stroke;stroke:var(--paper);stroke-width:3.2;stroke-linejoin:round}
`);

  /* ---------- the oxygen in a pond, hour by hour ---------- */
  // Oxygen changes at the rate  P × sin(π(t − 7)/12) by day, from 7 am to 7 pm, − R day and night, + k(Os − O): what the algae
  // make in the light, what everything living uses, and the slow exchange with the air, which on its own would bring the
  // water to Os. Os is 7.6 mg/L, about what fresh water at 30 °C can hold. Followed until every day is like the last.
  // P, R and k are illustrative: they give the green pond the wide swing that such ponds are known for (about 1 mg/L just
  // after sunrise, about 12 late in the afternoon) and the clear pond a narrow one (about 6 to 8).
  const POND = { green: { P: 2.9, R: 1.05, k: 0.09 }, clear: { P: 0.6, R: 0.25, k: 0.1 } };
  const OS = 7.6, cache = {};
  function track(kind) { // one settled day, in tenths of an hour: 0 to 240
    if (cache[kind]) return cache[kind];
    const { P, R, k } = POND[kind]; let o = OS, out = [];
    const dt = 0.02;
    for (let d = 0; d < 8; d++) {
      out = [];
      for (let i = 0; i < 1200; i++) {
        if (i % 5 === 0) out.push(o);
        const t = i * dt, sun = t > 7 && t < 19 ? Math.sin(Math.PI * (t - 7) / 12) : 0;
        o += dt * (P * sun - R + k * (OS - o));
      }
    }
    out.push(out[0]);
    return (cache[kind] = out);
  }
  /** Dissolved oxygen in mg/L at hour t, from 0 to 24, unrounded. */
  function oxygen(kind, t) { const a = track(kind), u = clamp(t, 0, 24) * 10, i = Math.min(239, Math.floor(u)); return a[i] + (a[i + 1] - a[i]) * (u - i); }
  const pondRow = (kind, t) => ({ x: t, y: Math.round(oxygen(kind, t) * 10) / 10 });
  /** 15 → "3 pm". */
  const clock = (h) => (h % 24 === 0 ? 'midnight' : h === 12 ? 'noon' : `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`);
  const h24 = (h) => `${String(h).padStart(2, '0')}:00`;
  const fishSay = (o) => (o >= 5 ? 'swimming at every depth' : o >= 3 ? 'slow, and higher up' : 'gulping at the surface');

  /* ---------- the pond ---------- */
  const FISH = [[128, 140, 1], [166, 160, -1], [206, 134, 1], [240, 152, -1], [160, 118, 1]];
  const TOPS = [[118, 99, 1], [148, 100, -1], [182, 99, 1], [214, 100, 1], [246, 99, -1]];
  const POOL = 'M40 90Q58 176 118 184H224Q286 176 304 90Z';
  /** The pond in section at hour t: the sky, the banks, the water, the fish. meter: with the jetty and the meter's cable. */
  function pond(kind, t, o, meter) {
    const dawn = clamp((t - 6.4) / 1, 0, 1), dusk = clamp((t - 18.6) / 1, 0, 1), dark = 1 - dawn + dusk; // 1 in the night, 0 by day
    let g = '<rect class="wr-day" x="0" y="0" width="340" height="94"/>';
    if (dark > 0) g += `<rect class="wr-night" x="0" y="0" width="340" height="94" opacity="${f(dark * 10) / 10}"/>`;
    if (dark > 0.6) [[104, 14], [132, 34], [168, 10], [203, 28], [236, 12], [92, 52], [246, 50]].forEach(([x, y]) => { g += `<circle class="wr-star" cx="${x}" cy="${y}" r="1"/>`; });
    const arc = (u) => [98 + 144 * u, 66 - 42 * Math.sin(Math.PI * u)];
    if (t >= 7 && t <= 19) { const [x, y] = arc((t - 7) / 12); g += K.sun(f(x), f(y), 9, 0); } else { const [x, y] = arc(((t + 5) % 24) / 12); g += `<circle class="wr-moon" cx="${f(x)}" cy="${f(y)}" r="8"/>`; }
    // the banks, the bed and the water
    g += '<path class="gg-soil" d="M0 78Q24 76 42 90L300 90Q318 76 340 78V204H0Z"/><path class="gg-edge" d="M0 78Q24 76 42 90M302 90Q318 76 340 78"/>';
    g += `<path class="wr-water ${kind}" d="${POOL}"/>`;
    const inPool = (x, y) => { const s = (y - 90) / 94, l = 40 + 78 * s * s + 8 * s, r = 304 - 80 * s * s - 8 * s; return x > l + 5 && x < r - 5; };
    let n = 0; const want = kind === 'green' ? 74 : 5;
    for (let i = 1; i < 260 && n < want; i++) { const x = 46 + 252 * hsh(i, 3), y = 95 + 84 * Math.pow(hsh(i, 8), 1.5); if (!inPool(x, y)) continue; n++; g += `<circle class="wr-alga" cx="${f(x)}" cy="${f(y)}" r="${f(1.1 + 0.7 * hsh(i, 5))}"/>`; }
    // fish: spread out when there is oxygen, up at the surface when there is little
    const up = clamp((4.6 - o) / 2.2, 0, 1);
    FISH.forEach(([x, y, d], i) => { const [a, b, e] = TOPS[i], fx = x + (a - x) * up, fy = y + (b - y) * up, dir = up > 0.5 ? e : d; g += `<g transform="rotate(${f(-24 * up * dir)} ${f(fx)} ${f(fy)})">${K.fish(f(fx), f(fy), 1, dir)}</g>`; });
    if (dark > 0) g += `<path class="wr-dark" d="M0 78Q24 76 42 90L300 90Q318 76 340 78V204H0Z" opacity="${f(dark * 3.4) / 10}" style="pointer-events:none"/>`;
    if (meter) {
      g += '<path class="wr-wood" d="M8 78H88V84H8Z"/><path class="wr-wood" d="M66 84H71V126H66Z"/>' + K.person(15, 78, 1.05);
      g += '<path class="wr-cable" d="M84 80V129"/><rect class="wr-probe" x="80.5" y="128" width="7" height="14" rx="3"/>';
    }
    return g;
  }
  const lcd = (x, w, t, lab, lit) => `<rect class="wr-lcd" x="${x}" y="8" width="${w}" height="24" rx="4"/><text class="wr-lcdt" x="${x + w / 2}" y="25.5" text-anchor="middle">${t}</text><text class="${lit ? 'wr-sn' : 'wr-k'}" x="${x + w / 2}" y="46" text-anchor="middle">${lab}</text>`;
  /** The day from midnight to midnight, dark hours tinted, with a pointer at hour t. */
  function dayBar(t) {
    const X = (h) => 26 + h * 12, y = 220;
    let g = `<rect class="wr-bar" x="${X(0)}" y="${y}" width="288" height="16"/><rect class="wr-night" x="${X(0)}" y="${y}" width="84" height="16"/><rect class="wr-night" x="${X(19)}" y="${y}" width="60" height="16"/>`;
    g += `<text class="wr-sn" x="${X(3.5)}" y="${y + 12.5}" text-anchor="middle">night</text><text class="wr-k" x="${X(13)}" y="${y + 12.5}" text-anchor="middle">daylight</text><text class="wr-sn" x="${X(21.5)}" y="${y + 12.5}" text-anchor="middle">night</text>`;
    for (let h = 0; h <= 24; h += 4) g += `<line class="wr-tk" x1="${X(h)}" y1="${y + 16}" x2="${X(h)}" y2="${y + 20}"/><text class="num" x="${X(h)}" y="${y + 32}" text-anchor="middle">${h}</text>`;
    return g + `<path class="wr-now" d="M${f(X(t))} ${y + 1}l-6 -10h12z"/>`;
  }

  S.rig('nightrig', (host, cfg, api) => {
    const kind = cfg.pond === 'clear' ? 'clear' : 'green', still = S.reducedMotion();
    let x = cfg.at != null ? cfg.at : 15, shown = x, raf = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 340 256" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    const btn = (d, t, a) => `<button class="nw-step${t.length > 1 ? ' wr-step' : ''}" type="button" data-d="${d}"${t.length > 1 ? ` data-by="${Math.abs(d)}"` : ''} aria-label="${a}">${t}</button>`;
    const ctl = el('div', 'rg-ctl', `${btn(-3, '−3 h', 'Three hours earlier')}${btn(-1, '−', 'One hour earlier')}<span class="val" aria-live="polite"></span>${btn(1, '+', 'One hour later')}${btn(3, '+3 h', 'Three hours later')}`);
    w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', `An imagined ${kind === 'green' ? 'green pond' : 'clear pond'}, read at one spot and one depth, on a fine day like the days before it. Modelled, not measured.`));
    const scene = (t) => { svg.innerHTML = pond(kind, t, oxygen(kind, t), true) + lcd(8, 66, h24(x), 'clock', x < 7 || x >= 19) + lcd(240, 92, `${pondRow(kind, x).y.toFixed(1)} mg/L`, 'oxygen', x < 7 || x >= 19) + dayBar(t); };
    function draw() {
      const r = pondRow(kind, x);
      ctl.querySelector('.val').textContent = h24(x);
      ctl.querySelectorAll('[data-d]').forEach((b) => { b.disabled = off || (+b.dataset.d < 0 ? x <= 0 : x >= 23); });
      svg.setAttribute('aria-label', `A ${kind === 'green' ? 'pond green with algae' : 'clear pond'} at ${clock(x)}. A meter on a jetty reads ${r.y.toFixed(1)} milligrams of oxygen in each litre. The fish are ${fishSay(r.y)}.`);
      read.innerHTML = `<span>Time</span><b>${clock(x)}</b><span>Dissolved oxygen</span><b>${r.y.toFixed(1)} mg/L</b><span>Fish</span><b style="font-family:var(--text);font-size:15px">${fishSay(r.y)}</b>`;
    }
    function move() {
      cancelAnimationFrame(raf);
      if (still) { shown = x; scene(x); return; }
      const a = shown, t0 = performance.now(), D = 260 + 40 * Math.abs(x - a);
      const step = (now) => {
        if (!host.isConnected) { raf = 0; return; }
        const p = clamp((now - t0) / D, 0, 1); shown = a + (x - a) * p; scene(shown);
        if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; shown = x; scene(x); }
      };
      raf = requestAnimationFrame(step);
    }
    ctl.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-d]'); if (!b || off) return;
      const nv = clamp(x + +b.dataset.d, 0, 23); if (nv === x) return;
      x = nv; draw(); move(); api.changed();
    });
    scene(x); draw();
    return {
      read: () => pondRow(kind, x),
      at: (v) => pondRow(kind, v),
      set(v) { if (!(v >= 0 && v <= 23) || !Number.isInteger(v)) return null; cancelAnimationFrame(raf); x = shown = v; scene(x); draw(); return pondRow(kind, x); },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* pondpic: { pond, at: [hours], caps: [captions] }, no numbers shown */
  S.widget('pondpic', (host, cfg) => {
    const kind = cfg.pond === 'clear' ? 'clear' : 'green', at = [].concat(cfg.at || 15);
    host.appendChild(el('div', 'wr-two', at.map((h, i) => {
      const o = oxygen(kind, h);
      return `<figure><svg class="wr-pic rg-svg clp-svg" viewBox="34 0 276 196" role="img" aria-label="A ${kind === 'green' ? 'green' : 'clear'} pond at ${clock(h)}. The fish are ${fishSay(o)}.">${pond(kind, h, o, false)}</svg><figcaption>${(cfg.caps || [])[i] || clock(h)}</figcaption></figure>`;
    }).join('')));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- showerrig: a shower caught in a tub, against a stopwatch ---------- */
  // Litres caught = flow × seconds ÷ 60: 9 litres a minute from an ordinary head, 6 from a water saving one, in round numbers.
  // The tub is read by eye to 0.1 L, so each reading carries a small fixed error of up to 0.1 L. Modelled, not measured.
  const FLOW = { old: 9, new: 6 };
  const SPILL = { old: { 10: 0.1, 20: -0.1, 25: 0.1, 35: -0.1, 40: 0.1, 50: -0.1 }, new: { 10: -0.1, 15: 0.1, 25: -0.1, 30: 0.1, 45: -0.1, 55: 0.1 } };
  const caught = (head, s) => Math.round((FLOW[head] * s / 60 + (SPILL[head][s] || 0)) * 10 + 1e-6) / 10;
  const showerRow = (head, s) => ({ x: s, y: caught(head, s) });

  S.rig('showerrig', (host, cfg, api) => {
    const head = cfg.head === 'new' ? 'new' : 'old', still = S.reducedMotion();
    const T = 104, B = 216, L = 104, R = 214, Y = (v) => B - (v / 10) * (B - T - 4); // the tub, marked to 10 litres
    let x = cfg.at || 20, state = 'ready', p = 0, raf = 0, t0 = 0, D = 1000, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 236" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'How long to catch the water'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" data-by="5" aria-label="Five seconds less">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" data-by="5" aria-label="Five seconds more">+</button>');
    w.appendChild(ctl);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go></button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    w.appendChild(el('div', 'rg-small', 'The tap is turned to the same mark every time. The tub is read by eye to the nearest 0.1 L, so each reading carries a small error. Modelled, not measured.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const nv = clamp(x + 5 * +b.dataset.d, 5, 60); if (nv === x) return; x = nv; reset(); });
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / D, 0, 1); draw(now);
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      D = 700 + 26 * x; t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw(now) {
      const run = state === 'running', done = state === 'done', v = done ? caught(head, x) : run ? FLOW[head] * x * p / 60 : 0, y = Y(v);
      let g = '';
      for (let k = 24; k < 216; k += 32) g += `<path class="wr-tile" d="M4 ${k}H336"/>`;
      for (let k = 20; k < 340; k += 40) g += `<path class="wr-tile" d="M${k} 0V216"/>`;
      g += '<path class="wr-floor" d="M4 217H336"/>';
      // the pipe, the tap and the head
      g += '<path class="wr-pipe" d="M34 100V22H159V32"/><circle class="wr-head" cx="34" cy="104" r="11"/><path class="wr-cable" d="M34 104l7 -7" style="stroke-width:2.4"/>';
      const hw = head === 'new' ? 17 : 24, jets = head === 'new' ? 5 : 8;
      g += `<path class="wr-head" d="M153 32H165L${159 + hw} 46H${159 - hw}Z"/>`;
      if (run) for (let j = 0; j < jets; j++) { const jx = 159 + (j - (jets - 1) / 2) * (2 * hw - 8) / (jets - 1); g += `<path class="wr-jet" d="M${f(jx)} 50L${f(159 + (jx - 159) * 1.45)} ${f(y - 1)}" style="stroke-dashoffset:${f(-((now || 0) / 14 + j * 5) % 12)}"/>`; }
      // the tub, its water and its marks
      if (v > 0.02) g += `<rect class="wr-fill" x="${L + 1}" y="${f(y)}" width="${R - L - 2}" height="${f(B - y)}"/><line class="wr-top" x1="${L + 1}" y1="${f(y)}" x2="${R - 1}" y2="${f(y)}"/>`;
      g += `<path class="wr-tub" d="M${L} ${T - 8}V${B}H${R}V${T - 8}"/>`;
      for (let k = 0; k <= 20; k++) { const u = k / 2, yy = f(Y(u)), big = k % 2 === 0; g += `<line class="wr-tk" x1="${R}" y1="${yy}" x2="${R + (big ? 9 : 5)}" y2="${yy}"/>`; if (k % 4 === 0) g += `<text class="num" x="${R + 13}" y="${f(Y(u) + 4)}">${u}</text>`; }
      g += `<text class="wr-s" x="${R + 34}" y="${f(Y(10) + 4)}">litres</text>`;
      // the stopwatch
      g += `<rect class="wr-lcd" x="252" y="22" width="76" height="26" rx="4"/><text class="wr-lcdt" x="290" y="40.5" text-anchor="middle">${done ? x : run ? Math.floor(x * p) : 0} s</text><text class="wr-k halo" x="290" y="64" text-anchor="middle">stopwatch</text>`;
      svg.innerHTML = g;
      const name = head === 'new' ? 'a water saving shower head' : 'an ordinary shower head';
      svg.setAttribute('aria-label', done ? `A tub under ${name}. After ${x} seconds it holds ${v.toFixed(1)} litres.` : run ? `Water is falling from ${name} into a tub.` : `An empty tub under ${name}, and a stopwatch at 0.`);
      ctl.querySelector('.val').textContent = `${x} s`;
      ctl.querySelectorAll('[data-d]').forEach((b) => { b.disabled = off || run || (+b.dataset.d < 0 ? x <= 5 : x >= 60); });
      read.innerHTML = `<span>Time</span><b>${x} s</b><span>Water caught</span><b>${done ? `${v.toFixed(1)} L` : run ? '…' : '?'}</b>`;
      go.textContent = run ? 'Running' : done ? 'Empty the tub' : 'Turn on the shower';
      go.disabled = off || run;
    }
    draw();
    return {
      read: () => (state === 'done' ? showerRow(head, x) : null),
      at: (s) => showerRow(head, s),
      set(s) { if (!(s >= 5 && s <= 60)) return null; cancelAnimationFrame(raf); raf = 0; x = Math.round(s); state = 'done'; p = 1; draw(); return showerRow(head, x); },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- damrig: the city of Cape Town's own weekly statements on its dams ---------- */
  // Every level is from a statement on www.capetown.gov.za (media and news), read 23 Dec 2026: the date it carries, the level,
  // and the fall it gives for the week. from: no statement was found for that week, so the level is worked back from the
  // fall in the next one (29.7 + 1.3, 23.6 + 0.4, 22.2 + 0.5). Neither way was found for week 3. x: weeks after 5 December 2017.
  const DAMS = [
    { x: 0, d: '5 December 2017', y: 35.1, by: 1.0 }, { x: 1, d: '12 December 2017', y: 34.2, by: 0.9 },
    { x: 2, d: '19 December 2017', y: 33.0, by: 1.1 }, { x: 3, d: 'about 26 December 2017' },
    { x: 4, d: 'about 2 January 2018', y: 31.0, from: '29.7 + 1.3' }, { x: 5, d: '9 January 2018', y: 29.7, by: 1.3 },
    { x: 6, d: '16 January 2018', y: 28.7, by: 1.0 }, { x: 7, d: '23 January 2018', y: 27.2, by: 1.4 },
    { x: 8, d: '30 January 2018', y: 26.3, by: 0.9 }, { x: 9, d: '5 February 2018', y: 25.5, by: 0.8 },
    { x: 10, d: '13 February 2018', y: 24.9, by: 0.6 }, { x: 11, d: '20 February 2018', y: 24.4, by: 0.5 },
    { x: 12, d: 'about 27 February 2018', y: 24.0, from: '23.6 + 0.4' }, { x: 13, d: '7 March 2018', y: 23.6, by: 0.4 },
    { x: 14, d: '13 March 2018', y: 23.0, by: 0.6 }, { x: 15, d: 'about 20 March 2018', y: 22.7, from: '22.2 + 0.5' },
    { x: 16, d: '27 March 2018', y: 22.2, by: 0.5 },
  ];
  const ZERO = 13.5;
  const damRow = (w) => { const q = DAMS[w]; return q && q.y != null ? { x: q.x, y: q.y, key: `w${q.x}` } : null; };
  /** The dams drawn as one: a valley, a wall marked from 0 to 100%, the city beyond it. y: the level in %, or null for unknown. */
  function dams(y) {
    const Y = (v) => 150 - 1.2 * v, L = (py) => 14 + (py - 30) * 82 / 120;
    let g = '<rect class="wr-day" x="0" y="0" width="340" height="150"/>' + K.sun(300, 24, 9, 0);
    g += '<path class="wr-table" d="M236 150L258 84Q262 76 270 76H318Q326 76 330 84L340 104V150Z"/>' + K.blocks(248, 150, 2, 0) + K.blocks(304, 150, 1, 0);
    if (y != null) g += `<path class="gg-lake" d="M${f(L(Y(y)))} ${f(Y(y))}H206V150H96Z"/>`;
    g += `<path class="gg-soil" d="M0 22L14 30L96 150H340V170H0Z"/><path class="gg-edge" d="M0 22L14 30L96 150H206M244 150H340"/>`;
    g += `<path class="wr-dry" d="M14 30L${f(L(Y(y == null ? 0 : y)))} ${f(Y(y == null ? 0 : y))}"/><path class="gg-dam" d="M206 20H222L244 150H206Z"/>`;
    for (let v = 0; v <= 100; v += 10) g += `<path class="wr-tk" d="M206 ${Y(v)}h${v % 20 ? 5 : 9}"/>${v % 20 ? '' : `<text class="num wr-hl" x="200" y="${Y(v) + 4}" text-anchor="end">${v}${v === 100 ? '%' : ''}</text>`}`;
    g += `<path class="wr-full" d="M14 30H172"/><text class="wr-s wr-hl" x="96" y="25" text-anchor="middle">full</text>`;
    g += `<path class="wr-zero" d="M${f(L(Y(ZERO)))} ${f(Y(ZERO))}H206"/><text class="wr-k wr-hl" x="133" y="147" text-anchor="middle">Day Zero, 13.5%</text>`;
    g += y == null ? '<text class="wr-lcdt wr-hl" x="136" y="92" text-anchor="middle">?</text>' : `<text class="wr-lcdt wr-hl" x="132" y="${f(Y(y) - 6)}" text-anchor="middle">${y.toFixed(1)}%</text>`;
    return g;
  }

  S.rig('damrig', (host, cfg, api) => {
    const lo = cfg.from || 0, hi = cfg.to != null ? cfg.to : 7; let x = lo, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 340 162" role="img"></svg></div>';
    const svg = w.querySelector('svg'), ctl = el('div', 'rg-ctl', '<span class="lab2" style="flex-basis:100%">Weeks after 5 December</span><button class="nw-step" type="button" data-d="-1" aria-label="The week before">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="The next week">+</button>');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', 'Levels from the City of Cape Town’s weekly statements. Its six dams are drawn here as one.'));
    const b = (t) => `<b style="font-family:var(--text);font-size:15px">${t}</b>`;
    function draw() {
      const q = DAMS[x], none = q.y == null; svg.innerHTML = dams(none ? null : q.y);
      ctl.querySelector('.val').textContent = x;
      ctl.querySelectorAll('[data-d]').forEach((e) => { e.disabled = off || (+e.dataset.d < 0 ? x <= lo : x >= hi); });
      svg.setAttribute('aria-label', none ? `The dams, ${q.d}. No level was found for this week.` : `The dams, ${q.d}, ${q.y.toFixed(1)} per cent full. The city’s Day Zero is marked at 13.5 per cent.`);
      read.innerHTML = `<span>Statement</span>${b(q.by != null ? q.d : 'none found')}<span>Dam level</span><b>${none ? '?' : `${q.y.toFixed(1)}%`}</b>`
        + (q.by != null ? `<span>In the week</span>${b(`down by ${q.by.toFixed(1)}`)}` : none ? `<span>Week</span>${b(q.d)}` : `<span>From the next one</span>${b(`${q.from} = ${q.y.toFixed(1)}`)}`);
    }
    ctl.addEventListener('click', (ev) => { const e = ev.target.closest('[data-d]'); if (!e || off) return; x = clamp(x + +e.dataset.d, lo, hi); draw(); api.changed(); });
    draw();
    return {
      read: () => damRow(x) || { bad: 'No level was found for this week, so there is nothing to record. A gap in a record is safer than a guess.' },
      at: (v) => damRow(v),
      set(v) { if (!damRow(v)) return null; x = v; draw(); return damRow(x); },
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /* damfig: { week }, the dams in one week, as a still figure */
  S.widget('damfig', (host, cfg) => {
    const q = DAMS[cfg.week || 0], w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg clp-svg" viewBox="0 0 340 162" role="img" aria-label="Cape Town’s dams drawn as one, ${q.y.toFixed(1)} per cent full on ${q.d}. A line marks 13.5 per cent.">${dams(q.y)}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.waterrigs = { oxygen, pondRow, clock, caught, FLOW, DAMS };
})();
