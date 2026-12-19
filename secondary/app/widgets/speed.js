/* =========================================================
   Secondary Studio: interactives for rate and speed (Sec 1, N4)
   race   runners along a straight track at their own speeds, with
          a mark where each one is after every second, so a constant
          speed shows as evenly spaced marks; one runner's speed can be
          set, and the race is run against a clock
   trip   a journey in stages drawn as a graph of distance against
          time, with a table of each stage's distance, time and speed,
          and the average speed for the whole trip (a dashed line from
          start to finish); one stage's time or distance can be set
   dnl    a double number line: two scales of one quantity in two
          units (km/h over m/s), lined up so a pointer reads both
   Each follows the contract in AUTHORING.md. Class prefix: sp-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const MINUS = '−';
  /** A number to two decimal places at most, with no trailing zeros. */
  const n2 = (v) => String(Math.round(v * 100) / 100);
  /** A time on a stopwatch: one decimal place. */
  const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
  /** An hour of the day as it is said: 9 am, 9.30 am, noon, 1 pm. */
  const clock = (h) => { const m = Math.round((h % 1) * 60), H = Math.floor(h) % 24, h12 = H % 12 || 12; return H === 12 && !m ? 'noon' : `${h12}${m ? '.' + String(m).padStart(2, '0') : ''} ${H < 12 ? 'am' : 'pm'}`; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  S.css('speed', `
.sp-svg{width:100%;max-width:520px;height:auto;display:block;overflow:visible;touch-action:manipulation}
.sp-svg .tr{stroke:var(--line2);stroke-width:8;stroke-linecap:round}
.sp-svg .fin{stroke:var(--ink2);stroke-width:1.6;stroke-dasharray:4 3}
.sp-svg .tk{stroke:var(--ink3);stroke-width:1.1}
.sp-svg .lb{font:500 12px var(--mono);fill:var(--ink2);text-anchor:middle}
.sp-svg .nm{font:500 13px var(--text);fill:var(--ink)}
.sp-svg .rn{fill:var(--subj)}
.sp-svg .rn.b{fill:var(--shu)}
.sp-svg .ri{font:700 11px var(--text);fill:var(--on);text-anchor:middle;dominant-baseline:central}
.sp-svg .mk{fill:var(--ink)}
.sp-svg .gr{stroke:var(--line);stroke-width:1}
.sp-svg .gr.mi{stroke-dasharray:2 3}
.sp-svg .ax{stroke:var(--ink2);stroke-width:1.4}
.sp-svg .seg{fill:none;stroke:var(--subj);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.sp-svg .jt{fill:var(--subj)}
.sp-svg .sl{font:700 13px var(--text);fill:var(--subj);text-anchor:middle}
.sp-svg .avg{stroke:var(--shu);stroke-width:2;stroke-dasharray:6 4}
.sp-svg .al{font:500 12px var(--text);fill:var(--ink2)}
.sp-svg .ptr{stroke:var(--subj);stroke-width:2.4}
.sp-svg .pd{fill:var(--subj)}
.sp-svg .hit{fill:transparent;cursor:pointer}
.sp-svg:focus-visible{outline:2px solid var(--subj);outline-offset:4px;border-radius:6px}
.sp-head{font:500 17px var(--math);text-align:center;min-height:26px}
.sp-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.sp-val{font:600 17px var(--mono);min-width:80px;text-align:center}
.sp-st{display:inline-flex;align-items:center;gap:8px}
.sp-b{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--text);color:var(--ink);cursor:pointer}
.sp-b.go{background:var(--subj);border-color:var(--subj);color:var(--on)}
.sp-b:disabled{opacity:.4;cursor:default}
.sp-out{font:500 15px var(--text);color:var(--ink2);text-align:center;line-height:1.5}
.sp-tb{border-collapse:collapse;font:500 14px var(--text);margin:0 auto}
.sp-tb th{font-weight:600;color:var(--ink2);padding:4px 6px;white-space:nowrap;text-align:right;border-bottom:1px solid var(--line2)}
.sp-tb th:first-child,.sp-tb td:first-child{text-align:left}
.sp-tb td{padding:4px 6px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.sp-tb tr.tot td{border-top:1px solid var(--line2);font-weight:600;color:var(--ink)}
`);

  /** A stepper: − value +. Returns the element; set(text, lo, hi) updates it. */
  function stepper(label, onStep) {
    const w = el('div', 'sp-ctl');
    w.innerHTML = `<span class="small">${label}</span><span class="sp-st"><button class="nw-step" type="button" data-d="-1" aria-label="Less">${MINUS}</button><span class="sp-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="More">+</button></span>`;
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b && !b.disabled) onStep(+b.dataset.d); });
    w.set = (text, atLo, atHi) => { w.querySelector('.sp-val').textContent = text; w.querySelector('[data-d="-1"]').disabled = !!atLo; w.querySelector('[data-d="1"]').disabled = !!atHi; };
    return w;
  }

  /* ---------- race: runners at constant (or changing) speeds, marked every second ---------- */
  // cfg: length (100), unit ('m'), runners: [{ name, speed (m/s), a (speeding up, m/s each second; 0), ctl: { min, max, step } }],
  // every (1, seconds between marks), marks (true), hideSpeed, goal: { beat: name } | { finish: seconds }, static, at ('end' | seconds).
  S.widget('race', (host, cfg, ctx) => {
    const L = cfg.length || 100, unit = cfg.unit || 'm', every = cfg.every || 1;
    const R = (cfg.runners || []).map((r) => Object.assign({ a: 0 }, r));
    if (!cfg.static && ctx.free && !R.some((r) => r.ctl) && R.length) R[R.length - 1].ctl = { min: 1, max: 12, step: 0.5 };
    const me = cfg.static ? null : R.find((r) => r.ctl);
    const pos = (r, t) => Math.min(L, r.speed * t + 0.5 * r.a * t * t);
    const finish = (r) => (r.a ? (-r.speed + Math.sqrt(r.speed * r.speed + 2 * r.a * L)) / r.a : L / r.speed);
    const end = () => Math.max(...R.map(finish));
    let t = cfg.static ? (cfg.at == null || cfg.at === 'end' ? end() : cfg.at) : 0, raf = null, ran = !!cfg.static;
    const X0 = 34, X1 = 314, X = (d) => X0 + (d / L) * (X1 - X0), laneY = (i) => 34 + i * 42;
    const H = laneY(R.length - 1) + 46;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="sp-head" aria-live="off"></div><svg class="sp-svg" viewBox="0 0 340 ${H}" role="img"></svg><div class="sp-out" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.sp-head'), out = w.querySelector('.sp-out');
    let st = null, go = null;
    if (me) {
      st = stepper(`${esc(me.name)}’s speed`, (d) => { me.speed = S.clamp(Math.round((me.speed + d * me.ctl.step) * 100) / 100, me.ctl.min, me.ctl.max); stop(); t = 0; ran = false; paint(); ctx.changed(); });
      w.appendChild(st);
    }
    if (!cfg.static) {
      const c = el('div', 'sp-ctl'); c.innerHTML = '<button class="sp-b go" type="button">Start the race</button>'; w.appendChild(c);
      go = c.querySelector('button'); go.addEventListener('click', run);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function run() {
      stop(); const T = end();
      if (S.reducedMotion()) { t = T; ran = true; paint(); ctx.changed(); return; }
      const k = Math.max(1, T / 5), t0 = performance.now(); t = 0; ran = false;
      const step = (now) => { t = Math.min(T, ((now - t0) / 1000) * k); paint(); if (t < T) raf = requestAnimationFrame(step); else { raf = null; ran = true; paint(); ctx.changed(); } };
      raf = requestAnimationFrame(step);
    }
    function paint() {
      let g = `<line class="fin" x1="${X1}" y1="${laneY(0) - 20}" x2="${X1}" y2="${laneY(R.length - 1) + 14}"/>`;
      R.forEach((r, i) => {
        const y = laneY(i), ft = finish(r);
        g += `<line class="tr" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/>`;
        g += `<text class="nm" x="${X0 - 4}" y="${y - 14}">${esc(r.name)}${cfg.hideSpeed ? '' : ` · ${n2(r.speed)} ${unit}/s${r.a ? ' at the start, speeding up' : ''}`}</text>`;
        if (cfg.marks !== false) for (let s = every; s <= Math.min(t, ft) + 1e-9; s += every) g += `<circle class="mk" cx="${X(pos(r, s)).toFixed(1)}" cy="${y}" r="2.6"/>`;
        g += `<circle class="rn${i % 2 ? ' b' : ''}" cx="${X(pos(r, t)).toFixed(1)}" cy="${y}" r="9"/><text class="ri" x="${X(pos(r, t)).toFixed(1)}" y="${y}">${esc(r.name[0])}</text>`;
      });
      const yb = laneY(R.length - 1) + 22;
      for (let j = 0; j <= 10; j++) g += `<line class="tk" x1="${X((L * j) / 10)}" y1="${yb - 4}" x2="${X((L * j) / 10)}" y2="${yb + 2}"/>`;
      [0, L / 2, L].forEach((d) => { g += `<text class="lb" x="${X(d)}" y="${yb + 16}">${n2(d)} ${unit}</text>`; });
      svg.innerHTML = g;
      svg.setAttribute('aria-label', R.map((r) => `${r.name}, ${n2(pos(r, t))} ${unit} along the track`).join('; ') + (cfg.marks !== false ? `. A dot marks each runner every ${every === 1 ? 'second' : `${every} seconds`}.` : ''));
      head.textContent = `Time ${f1(Math.min(t, end()))} s`;
      if (st) st.set(`${n2(me.speed)} ${unit}/s`, me.speed <= me.ctl.min, me.speed >= me.ctl.max);
      if (go) go.textContent = ran ? 'Run it again' : 'Start the race';
      out.innerHTML = ran || t > 0 ? R.filter((r) => t >= finish(r) - 1e-9).sort((p, q) => finish(p) - finish(q)).map((r) => `${esc(r.name)}: ${n2(L)} ${unit} in ${f1(finish(r))} s`).join('<br>') : cfg.goal ? 'Set the speed, then start the race.' : '';
    }
    paint();
    const solved = () => {
      const g = cfg.goal, tm = finish(me);
      if (g.beat) return tm < finish(R.find((r) => r.name === g.beat)) - 1e-9;
      if (g.finish) return tm <= g.finish + 1e-9;
      return true;
    };
    return {
      ready: () => !cfg.goal || ran,
      check() {
        if (!cfg.goal || !me) return { ok: true };
        if (!ran) return { ok: false, msg: 'Start the race and watch it to the finish.' };
        const ok = solved(), tm = finish(me);
        if (ok) return { ok };
        if (cfg.goal.beat) { const o = R.find((r) => r.name === cfg.goal.beat); return { ok, msg: `${me.name} took ${f1(tm)} s and ${o.name} ${f1(finish(o))} s. To cover the same ${n2(L)} ${unit} in less time, what has to change?` }; }
        return { ok, msg: `${me.name} took ${f1(tm)} s, more than ${n2(cfg.goal.finish)} s. What speed covers ${n2(L)} ${unit} in ${n2(cfg.goal.finish)} s?` };
      },
      retry() { stop(); t = 0; ran = false; paint(); },
      reveal() {
        if (me && cfg.goal) { for (let v = me.ctl.min; v <= me.ctl.max + 1e-9; v = Math.round((v + me.ctl.step) * 100) / 100) { me.speed = v; if (solved()) break; } }
        stop(); t = end(); ran = true; paint();
      },
      destroy: stop,
    };
  });

  /* ---------- trip: a journey in stages, as a travel graph and a table ---------- */
  // cfg: stages: [{ d, t, name }] (a negative d is a stage back towards the start), du ('km'), tu ('h'), dmax, tmax, dmajor,
  // tmajor, tminor (grid lines without numbers), clock (the hour of day at the start: the time axis reads 9 am, 10 am, noon),
  // ylabel, avg (true: the dashed line and the number; 'line': the line, the number once checked; false; no line is drawn
  // for a journey that comes back), speeds (true), table (true), edit: { stage, field: 't' | 'd', min, max, step },
  // goal: { avg }, static.
  S.widget('trip', (host, cfg, ctx) => {
    const du = cfg.du || 'km', tu = cfg.tu || 'h', su = cfg.su || `${du}/${tu}`;
    const st = cfg.stages.map((s, i) => ({ d: s.d, t: s.t, name: s.name || String.fromCharCode(65 + i) }));
    const ed = !cfg.static && cfg.edit ? cfg.edit : null;
    let shown = cfg.avg === true;
    // D is the distance travelled (stages back count too); the graph plots the distance from the start.
    const D = () => st.reduce((a, s) => a + Math.abs(s.d), 0), T = () => st.reduce((a, s) => a + s.t, 0);
    const back = st.some((s) => s.d < 0), line = !!cfg.avg && !back;
    const far = () => { let c = 0, m = 0; st.forEach((s) => { c += s.d; m = Math.max(m, c); }); return m; };
    const tmax = cfg.tmax || Math.ceil(T()), dmax = cfg.dmax || Math.ceil(far() / 10) * 10;
    const tmaj = cfg.tmajor || (tmax <= 3 ? 0.5 : tmax <= 6 ? 1 : 2), dmaj = cfg.dmajor || dmax / 5;
    const XL = 52, XR = 322, YT = 30, YB = 204;
    const X = (t) => XL + (t / tmax) * (XR - XL), Y = (d) => YB - (d / dmax) * (YB - YT);
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="sp-svg" viewBox="0 0 340 248" role="img"></svg><div class="sp-tw"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), tw = w.querySelector('.sp-tw');
    let sp = null;
    if (ed) {
      const s = st[ed.stage];
      sp = stepper(`${ed.field === 't' ? 'Time' : 'Distance'} for stage ${s.name}`, (k) => { s[ed.field] = S.clamp(Math.round((s[ed.field] + k * ed.step) * 1000) / 1000, ed.min, ed.max); if (cfg.avg !== true) shown = false; paint(); ctx.changed(); });
      w.appendChild(sp);
    }
    const note = el('div', 'nw-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    function paint(msg, bad) {
      let g = '';
      if (cfg.tminor) for (let t = 0; t <= tmax + 1e-9; t += cfg.tminor) g += `<line class="gr mi" x1="${X(t)}" y1="${YT}" x2="${X(t)}" y2="${YB}"/>`;
      for (let t = 0; t <= tmax + 1e-9; t += tmaj) g += `<line class="gr" x1="${X(t)}" y1="${YT}" x2="${X(t)}" y2="${YB}"/><text class="lb" x="${cfg.clock != null && t < 1e-9 ? XL - 4 : X(t)}" y="${YB + 16}"${cfg.clock != null && t < 1e-9 ? ' style="text-anchor:start"' : ''}>${cfg.clock != null ? clock(cfg.clock + t) : n2(t)}</text>`; // a clock time at the origin starts there, clear of the 0 beside it
      for (let d = 0; d <= dmax + 1e-9; d += dmaj) g += `<line class="gr" x1="${XL}" y1="${Y(d)}" x2="${XR}" y2="${Y(d)}"/><text class="lb" x="${XL - 8}" y="${Y(d) + 4}" style="text-anchor:end">${n2(d)}</text>`;
      g += `<line class="ax" x1="${XL}" y1="${YB}" x2="${XR}" y2="${YB}"/><line class="ax" x1="${XL}" y1="${YB}" x2="${XL}" y2="${YT}"/>`;
      g += `<text class="al" x="${(XL + XR) / 2}" y="${YB + 36}" style="text-anchor:middle">${cfg.clock != null ? 'time of day' : `time (${tu})`}</text><text class="al" x="4" y="15">${esc(cfg.ylabel || (back ? `distance from the start (${du})` : `distance (${du})`))}</text>`;
      if (line) g += `<line class="avg" x1="${X(0)}" y1="${Y(0)}" x2="${X(T())}" y2="${Y(D())}"/>`;
      let tt = 0, dd = 0, path = `M${X(0)} ${Y(0)}`, joints = '', labels = '';
      st.forEach((s) => {
        const x0 = X(tt), y0 = Y(dd); tt += s.t; dd += s.d; const x1 = X(tt), y1 = Y(dd);
        path += `L${x1.toFixed(1)} ${y1.toFixed(1)}`; joints += `<circle class="jt" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.5"/>`;
        // The label sits off the middle of its stage, on the side away from the dashed line.
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, len = Math.hypot(x1 - x0, y1 - y0) || 1;
        let nx = (y1 - y0) / len, ny = -(x1 - x0) / len; // a normal pointing up and to the left
        const ya = Y(D() * (tt - s.t / 2) / T());
        if (line && my > ya + 0.5) { nx = -nx; ny = -ny; }
        labels += `<text class="sl" x="${(mx + nx * 12).toFixed(1)}" y="${(my + ny * 12 + 4.5).toFixed(1)}">${s.name}</text>`;
      });
      g += `<path class="seg" d="${path}"/>${joints}${labels}`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A graph of distance against time in ${st.length} stages: ` + st.map((s) => `stage ${s.name}, ${n2(Math.abs(s.d))} ${du}${s.d < 0 ? ' back towards the start' : ''} in ${n2(s.t)} ${tu}`).join('; ') + (line ? '. A dashed line joins the start to the finish.' : ''));
      const sv = (s) => (s.t ? n2(Math.abs(s.d) / s.t) : '0');
      tw.innerHTML = cfg.table === false ? '' : `<table class="sp-tb"><tr><th>Stage</th><th>Distance</th><th>Time</th>${cfg.speeds === false ? '' : '<th>Speed</th>'}</tr>${st.map((s) => `<tr><td>${s.name}${s.d < 0 ? ' back' : ''}</td><td>${n2(Math.abs(s.d))} ${du}</td><td>${n2(s.t)} ${tu}</td>${cfg.speeds === false ? '' : `<td>${sv(s)} ${su}</td>`}</tr>`).join('')}<tr class="tot"><td>Whole trip</td><td>${n2(D())} ${du}</td><td>${n2(T())} ${tu}</td>${cfg.speeds === false ? '' : `<td>${shown ? `${n2(D() / T())} ${su}` : '?'}</td>`}</tr></table>`;
      if (sp) { const s = st[ed.stage]; sp.set(`${n2(s[ed.field])} ${ed.field === 't' ? tu : du}`, s[ed.field] <= ed.min + 1e-9, s[ed.field] >= ed.max - 1e-9); }
      note.textContent = msg || (shown && (cfg.avg || cfg.goal) ? `Average speed = total distance ÷ total time = ${n2(D())} ÷ ${n2(T())} = ${n2(D() / T())} ${su}.${line ? ' It is the gradient of the dashed line.' : ''}` : line && cfg.avg === 'line' ? 'The dashed line joins the start to the finish.' : '');
      note.classList.toggle('bad', !!bad);
    }
    paint();
    const ok = () => Math.abs(D() / T() - cfg.goal.avg) < 1e-6;
    return {
      ready: () => true,
      check() {
        if (!cfg.goal) return { ok: true };
        if (ok()) { shown = true; paint(); return { ok: true }; }
        const a = D() / T(), fast = a > cfg.goal.avg;
        return { ok: false, msg: `The average speed is now ${n2(a)} ${su}: ${n2(D())} ${du} in ${n2(T())} ${tu}. ${ed && ed.field === 'd' ? (fast ? 'That is too fast. Does the stage need more distance or less?' : 'That is too slow. Does the stage need more distance or less?') : fast ? 'That is too fast. Does the trip need more time or less?' : 'That is too slow. Does the trip need more time or less?'}` };
      },
      retry() {},
      reveal() {
        if (cfg.goal && ed) { const s = st[ed.stage]; s[ed.field] = ed.field === 't' ? D() / cfg.goal.avg - (T() - s.t) : cfg.goal.avg * T() - (D() - s.d); s[ed.field] = Math.round(s[ed.field] * 1000) / 1000; }
        shown = true; paint();
      },
    };
  });

  /* ---------- dnl: a double number line, one quantity in two units ---------- */
  // cfg: a: { unit: 'km/h' } (the top scale), b: { unit: 'm/s', max: 40, major: 10 } (the bottom scale), k (a = k × b; 3.6),
  // v (the pointer, in b units; 0), step (in b units; 1), stepA (a step in a units instead), hide ('a' | 'b': its value shows
  // as ? until checked), goal: { a } | { b }, pointer (true; false draws the scales only), static.
  S.widget('dnl', (host, cfg, ctx) => {
    const A = cfg.a, B = cfg.b, k = cfg.k;
    const bmax = B.max, major = B.major || bmax / 4, step = cfg.stepA ? cfg.stepA / k : cfg.step || 1;
    let v = cfg.v || 0, shown = !cfg.hide;
    const set = !cfg.static && cfg.pointer !== false;
    const X0 = 40, X1 = 296, X = (b) => X0 + (b / bmax) * (X1 - X0), YA = 44, YB = 92;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="sp-head"></div><svg class="sp-svg" viewBox="0 0 340 122" role="img"${set ? ' tabindex="0"' : ''}></svg>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), head = w.querySelector('.sp-head');
    let sp = null;
    if (set) {
      sp = stepper('Move the pointer', (d) => { v = S.clamp(Math.round((v + d * step) * 1e6) / 1e6, 0, bmax); if (cfg.hide) shown = false; paint(); ctx.changed(); });
      w.appendChild(sp);
      svg.addEventListener('click', (ev) => {
        const r = svg.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width) * 340;
        v = S.clamp(Math.round(((x - X0) / (X1 - X0)) * bmax / step) * step, 0, bmax); v = Math.round(v * 1e6) / 1e6; if (cfg.hide) shown = false; paint(); ctx.changed();
      });
      svg.addEventListener('keydown', (ev) => { if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return; ev.preventDefault(); v = S.clamp(Math.round((v + (ev.key === 'ArrowRight' ? step : -step)) * 1e6) / 1e6, 0, bmax); if (cfg.hide) shown = false; paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const av = () => Math.round(v * k * 1e6) / 1e6;
    function paint(msg, bad) {
      let g = `<line class="ax" x1="${X0}" y1="${YA}" x2="${X1}" y2="${YA}"/><line class="ax" x1="${X0}" y1="${YB}" x2="${X1}" y2="${YB}"/>`;
      for (let b = 0; b <= bmax + 1e-9; b += major / 2) {
        const big = Math.abs(b / major - Math.round(b / major)) < 1e-9;
        g += `<line class="tk" x1="${X(b)}" y1="${YA - (big ? 6 : 3)}" x2="${X(b)}" y2="${YA + (big ? 6 : 3)}"/><line class="tk" x1="${X(b)}" y1="${YB - (big ? 6 : 3)}" x2="${X(b)}" y2="${YB + (big ? 6 : 3)}"/>`;
        if (big) g += `<text class="lb" x="${X(b)}" y="${YA - 12}">${n2(b * k)}</text><text class="lb" x="${X(b)}" y="${YB + 20}">${n2(b)}</text>`;
      }
      g += `<text class="al" x="${X1 + 8}" y="${YA + 4}">${esc(A.unit)}</text><text class="al" x="${X1 + 8}" y="${YB + 4}">${esc(B.unit)}</text>`;
      if (cfg.pointer !== false) g += `<line class="ptr" x1="${X(v)}" y1="${YA - 4}" x2="${X(v)}" y2="${YB + 4}"/><circle class="pd" cx="${X(v)}" cy="${YA}" r="4.5"/><circle class="pd" cx="${X(v)}" cy="${YB}" r="4.5"/>`;
      if (set) g += `<rect class="hit" x="${X0 - 10}" y="${YA - 26}" width="${X1 - X0 + 20}" height="${YB - YA + 52}"/>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Two scales lined up: ${A.unit} above and ${B.unit} below, with ${n2(bmax * k)} ${A.unit} over ${n2(bmax)} ${B.unit}` + (cfg.pointer !== false ? `. The pointer is at ${cfg.hide === 'a' && !shown ? 'a value to read' : `${n2(av())} ${A.unit}`} and ${cfg.hide === 'b' && !shown ? 'a value to read' : `${n2(v)} ${B.unit}`}.` : '.'));
      const sa = cfg.hide === 'a' && !shown ? '?' : n2(av()), sb = cfg.hide === 'b' && !shown ? '?' : n2(v);
      head.innerHTML = cfg.pointer === false ? `speed in ${esc(A.unit)} = speed in ${esc(B.unit)} × ${n2(k)}` : `${sa} ${esc(A.unit)} = ${sb} ${esc(B.unit)}`;
      if (sp) sp.set(cfg.stepA ? `${n2(av())} ${A.unit}` : `${n2(v)} ${B.unit}`, v <= 1e-9, v >= bmax - 1e-9);
      note.textContent = msg || (cfg.pointer === false ? '' : `To go from ${B.unit} to ${A.unit}, multiply by ${n2(k)}; to go back, divide by ${n2(k)}.`);
      note.classList.toggle('bad', !!bad);
    }
    paint();
    const solved = () => (cfg.goal.a != null ? Math.abs(av() - cfg.goal.a) < 1e-6 : Math.abs(v - cfg.goal.b) < 1e-6);
    return {
      ready: () => true,
      check() {
        if (!cfg.goal) return { ok: true };
        if (solved()) { shown = true; paint(); return { ok: true }; }
        const want = cfg.goal.a != null ? `${n2(cfg.goal.a)} ${A.unit}` : `${n2(cfg.goal.b)} ${B.unit}`;
        return { ok: false, msg: `The pointer is at ${cfg.goal.a != null ? `${n2(av())} ${A.unit}` : `${n2(v)} ${B.unit}`}. Move it to ${want}, using the scale it is on.` };
      },
      retry() {},
      reveal() { if (cfg.goal) v = cfg.goal.a != null ? cfg.goal.a / k : cfg.goal.b; shown = true; paint(); },
    };
  });

  S.speed = { n2, f1 };
})();
