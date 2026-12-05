/* =========================================================
   Secondary Studio: interactives for measurement (Lower Sec)
   ruler     an object against a ruler that slides: read both ends
   cylinder  a close up of a measuring cylinder: the meniscus, the
             eye and parallax, and a solid lowered in (displacement)
   ebalance  an electronic balance with a Zero button: zero error,
             and weighing a liquid in a beaker on its own
   readings  repeated readings on a number line: accuracy and precision
   eureka    a displacement can: the water a solid pushes out,
             collected in a measuring cylinder
   densblocks  1 cm³ cubes of a material on a balance: density
   floattank   drop an object into a liquid: sink or float
   column      liquids that do not mix settle in layers by density
   Each follows the contract in AUTHORING.md. Class prefix: ms-
   Parallax is computed, not sketched: the reading is where the
   line from the eye to the bottom of the meniscus crosses the
   scale on the near wall of the cylinder.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f = (v) => Math.round(v * 10) / 10;
  const pt = (x, y) => `${f(x)} ${f(y)}`;
  /** A number with a fixed number of decimals and a true minus sign; never −0.0. */
  const num = (v, dp = 1) => { const r = +v.toFixed(dp); return (r < 0 ? '−' : '') + Math.abs(r).toFixed(dp); };
  const trim = (v) => String(+v.toFixed(2)).replace('-', '−');
  const seg = (x1, y1, x2, y2, cls) => `<line class="${cls}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  const label = (x, y, t, cls = '', anchor = 'middle') => `<text${cls ? ` class="${cls}"` : ''} x="${f(x)}" y="${f(y)}" text-anchor="${anchor}">${t}</text>`;
  const rows = (list) => list.map(([k, v]) => `<span>${k}</span><b>${v}</b>`).join('');
  const eyeAt = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><path class="eye" d="M-13 0Q0 -11 13 0Q0 11 -13 0Z"/><circle class="iris" cx="4" cy="0" r="4.4"/></g>`;

  S.css('measure', `
.ms{width:100%;gap:10px}
.ms-stage{position:relative;width:100%;max-width:520px;line-height:0}
.ms-svg{width:100%;height:auto}
.ms-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.ms-svg text.num{font:500 12.5px var(--mono);fill:var(--ink)}
.ms-svg text.key{font:600 13px var(--text);fill:var(--ink)}
.ms-svg text.num,.ms-svg text.key,.ms-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.ms-svg .rule{fill:color-mix(in srgb,var(--subj) 9%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.ms-svg .tk{stroke:var(--ink);stroke-width:1}
.ms-svg .tk.big{stroke-width:1.5}
.ms-svg .obj{fill:var(--subj);stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.ms-svg .obj2{fill:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round}
.ms-svg .tip{fill:var(--ink)}
.ms-svg .end{fill:var(--shu)}
.ms-svg .guide{stroke:var(--shu);stroke-width:1.3;stroke-dasharray:4 3}
.ms-svg .glass{fill:none;stroke:var(--ink2);stroke-width:2.2}
.ms-svg .liq{fill:color-mix(in srgb,var(--subj) 20%,var(--paper))}
.ms-svg .surf{fill:none;stroke:var(--subj);stroke-width:2}
.ms-svg .was{stroke:var(--ink3);stroke-width:1.3;stroke-dasharray:3 4}
.ms-svg .sight{stroke:var(--shu);stroke-width:1.6;stroke-dasharray:5 4}
.ms-svg .hit{fill:var(--shu)}
.ms-svg .eye{fill:var(--paper);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}
.ms-svg .iris{fill:var(--ink)}
.ms-svg .thread{stroke:var(--ink2);stroke-width:1.2}
.ms-svg .stone{fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.ms-svg .body{fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.ms-svg .pan{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.ms-svg .lcd{fill:var(--paper);stroke:var(--ink3);stroke-width:1}
.ms-svg text.lcdt{font:500 20px var(--mono);fill:var(--ink)}
.ms-svg .btnz{fill:var(--paper);stroke:var(--ink3);stroke-width:1.2}
.ms-svg .block{fill:var(--subj);stroke:var(--ink);stroke-width:1.3}
.ms-svg .blockt{fill:color-mix(in srgb,var(--subj) 60%,var(--paper));stroke:var(--ink);stroke-width:1.3}
.ms-svg .line{stroke:var(--ink2);stroke-width:1.4}
.ms-svg .true{stroke:var(--ok);stroke-width:2;stroke-dasharray:5 4}
.ms-svg text.truet{fill:var(--ok);font-weight:600}
.ms-svg .dot{fill:var(--subj);stroke:var(--paper);stroke-width:1.2}
.ms-svg .dot.new{fill:var(--shu)}
.ms-svg .can{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.ms-svg .flow{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round}
.ms-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.ms-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.ms-lab{font-size:15px;color:var(--ink2);min-width:96px;text-align:center}
.ms-band{position:absolute;z-index:2;left:0;right:0;appearance:none;border:0;background:none;padding:0;cursor:grab;touch-action:none;border-radius:6px}
.ms-band:focus-visible{outline:2px solid var(--subj);outline-offset:2px}
.ms-band.drag{cursor:grabbing}
.ms-grip{position:absolute;z-index:3;width:46px;height:46px;margin:-23px 0 0 -23px;padding:0;border-radius:50%;border:2px solid var(--subj);background:color-mix(in srgb,var(--subj) 10%,transparent);cursor:grab;touch-action:none;appearance:none}
.ms-grip.drag{cursor:grabbing;background:color-mix(in srgb,var(--subj) 22%,transparent)}
.ms-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ms-btns .btn{min-height:44px}
.ms-step{appearance:none;min-width:58px;height:44px;border-radius:22px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--mono);color:var(--ink);cursor:pointer;padding:0 10px}
.ms-step:disabled{opacity:.35}
.ms-list{font:500 14.5px var(--mono);color:var(--ink2);text-align:center;line-height:1.6}
.ms-list b{color:var(--ink);font-weight:500}
.ms-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ms-chip{appearance:none;font:600 14.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:10px;min-height:44px;padding:5px 12px;cursor:pointer;line-height:1.2}
.ms-chip small{display:block;font:500 12.5px var(--mono);color:var(--ink2)}
.ms-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.ms-chip:disabled{opacity:.4;cursor:default}
.ms .nw .ms-lab{min-width:0}
`);

  /** An SVG in a positioned box, so HTML handles can sit on top of it. */
  function stageOf(w, W, H, aria) {
    const st = el('div', 'ms-stage', `<svg class="ms-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}"></svg>`);
    w.appendChild(st);
    const svg = st.querySelector('svg');
    return {
      st, svg,
      toView(ev) { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H]; },
      place(node, x, y) { node.style.left = (x / W * 100).toFixed(2) + '%'; node.style.top = (y / H * 100).toFixed(2) + '%'; },
    };
  }
  /** Pointer dragging on a node, reported in viewBox units; keys report steps. */
  function dragOn(node, stage, onMove, onKey) {
    let on = false, x0 = 0, y0 = 0;
    node.addEventListener('pointerdown', (ev) => { on = true; [x0, y0] = stage.toView(ev); node.classList.add('drag'); try { node.setPointerCapture(ev.pointerId); } catch (_) {} onMove(x0, y0, 0, 0, true); });
    node.addEventListener('pointermove', (ev) => { if (!on) return; const [x, y] = stage.toView(ev); onMove(x, y, x - x0, y - y0, false); });
    const end = () => { on = false; node.classList.remove('drag'); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => node.addEventListener(t, end));
    node.addEventListener('keydown', (ev) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (k) { ev.preventDefault(); onKey(k[0], k[1]); } });
  }

  /* ---------- ruler: read both ends of an object; slide the ruler ---------- */
  const OBJ = { pencil: 'pencil', leaf: 'leaf', key: 'key', bar: 'strip of card', screw: 'screw' };
  function drawObject(kind, xa, xb, y) {
    const L = xb - xa;
    if (kind === 'leaf') {
      const m = y + 10;
      return `<path class="obj" d="M${pt(xa, m)}C${pt(xa + L * 0.3, m - 24)} ${pt(xa + L * 0.75, m - 20)} ${pt(xb, m)}C${pt(xa + L * 0.75, m + 20)} ${pt(xa + L * 0.3, m + 24)} ${pt(xa, m)}Z"/>${seg(xa, m, xb - 3, m, 'tk')}`;
    }
    if (kind === 'key') {
      const m = y + 10, r = 13;
      return `<circle class="obj" cx="${f(xa + r)}" cy="${f(m)}" r="${r}"/><circle class="obj2" cx="${f(xa + r)}" cy="${f(m)}" r="4.5"/><path class="obj" d="M${pt(xa + 2 * r - 1, m - 4)}H${f(xb)}V${f(m + 4)}H${f(xb - 6)}V${f(m + 9)}H${f(xb - 12)}V${f(m + 4)}H${f(xb - 18)}V${f(m + 10)}H${f(xb - 24)}V${f(m + 4)}H${f(xa + 2 * r - 1)}Z"/>`;
    }
    if (kind === 'bar') return `<rect class="obj2" x="${f(xa)}" y="${f(y + 2)}" width="${f(L)}" height="16"/>`;
    if (kind === 'screw') {
      const m = y + 10;
      let th = '';
      for (let x = xa + 16; x < xb - 10; x += 6) th += seg(x, m - 6, x + 3, m + 6, 'tk');
      return `<rect class="obj" x="${f(xa)}" y="${f(m - 12)}" width="8" height="24" rx="2"/><path class="obj2" d="M${pt(xa + 8, m - 6)}H${f(xb - 10)}L${pt(xb, m)}L${pt(xb - 10, m + 6)}H${f(xa + 8)}Z"/>${th}`;
    }
    // a pencil: an end in shu, a hexagonal body, a sharpened point
    return `<rect class="end" x="${f(xa)}" y="${f(y + 1)}" width="10" height="18" rx="2"/><rect class="obj" x="${f(xa + 10)}" y="${f(y + 1)}" width="${f(L - 32)}" height="18"/>${seg(xa + 10, y + 10, xb - 22, y + 10, 'tk')}<path class="obj2" d="M${pt(xb - 22, y + 1)}L${pt(xb, y + 10)}L${pt(xb - 22, y + 19)}Z"/><path class="tip" d="M${pt(xb - 7, y + 7.2)}L${pt(xb, y + 10)}L${pt(xb - 7, y + 12.8)}Z"/>`;
  }

  S.widget('ruler', (host, cfg, ctx) => {
    const W = 340, H = 150, X0 = 14, U = 36, RY = 78; // 36 units to 1 cm on the page
    const a = cfg.from != null ? cfg.from : 1, b = cfg.to != null ? cfg.to : 8.4;
    const kind = OBJ[cfg.obj] ? cfg.obj : 'pencil', name = OBJ[kind];
    const fixed = !!cfg.static, task = !ctx.figure && !!cfg.align;
    const slide = !fixed && (cfg.slide || task || ctx.free);
    const showRead = cfg.read !== false && !fixed;
    const first = cfg.broken ? 1 : 0; // a broken ruler has lost its first centimetre
    let r0 = cfg.start != null ? cfg.start : 0, frozen = fixed, moved = false;
    const X = (cm) => X0 + cm * U;
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, `A ${name} lying along a ruler`);
    const read = el('div', 'ms-read'); if (showRead) w.appendChild(read);
    let band = null, ctl = null;
    function set(v) { if (frozen) return; v = clamp(Math.round(v * 10) / 10, -1.5, 3); if (v === r0) return; r0 = v; moved = true; draw(); ctx.changed(); }
    if (slide) {
      band = el('button', 'ms-band'); band.type = 'button';
      band.setAttribute('aria-label', 'The ruler. Drag it, or use the arrow keys, to slide it left or right one millimetre at a time');
      band.style.top = (RY / H * 100) + '%'; band.style.height = (54 / H * 100) + '%';
      stage.st.appendChild(band);
      let start = 0;
      dragOn(band, stage, (x, y, dx, dy, down) => { if (down) { start = r0; return; } set(start + dx / U); }, (dx) => set(r0 + dx * 0.1));
      ctl = el('div', 'nw-ctl', `<button class="ms-step" type="button" data-d="-1" aria-label="Slide the ruler 1 cm left">−1 cm</button><button class="ms-step" type="button" data-d="-0.1" aria-label="Slide the ruler 1 mm left">−1 mm</button><button class="ms-step" type="button" data-d="0.1" aria-label="Slide the ruler 1 mm right">+1 mm</button><button class="ms-step" type="button" data-d="1" aria-label="Slide the ruler 1 cm right">+1 cm</button>`);
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const btn = ev.target.closest('[data-d]'); if (btn) set(r0 + (+btn.dataset.d)); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const onRuler = (x) => x - r0;
    function draw() {
      // a broken ruler ends in a jagged edge a little before its first mark
      let h = first ? `<path class="rule" d="M${pt(X(r0 + 0.7), RY)}H${f(X(r0 + 12) + 7)}V${RY + 52}H${f(X(r0 + 0.7))}l-4 -9l5 -9l-5 -8l5 -9l-5 -9l4 -8Z"/>`
        : `<rect class="rule" x="${f(X(r0) - 7)}" y="${RY}" width="${f(12 * U + 14)}" height="52" rx="3"/>`;
      for (let k = first * 10; k <= 120; k++) {
        const x = X(r0 + k / 10); if (x < -2 || x > W + 2) continue;
        const big = k % 10 === 0, mid = k % 5 === 0;
        h += seg(x, RY, x, RY + (big ? 16 : mid ? 11 : 7), big ? 'tk big' : 'tk');
        if (big) h += label(x, RY + 31, String(k / 10), 'num');
      }
      h += label(W - 16, RY + 46, 'cm', '', 'middle');
      h += drawObject(kind, X(a), X(b), 34);
      h += seg(X(a), 58, X(a), RY - 1, 'guide') + seg(X(b), 58, X(b), RY - 1, 'guide');
      stage.svg.innerHTML = h;
      if (ctl) ctl.querySelectorAll('[data-d]').forEach((btn) => { const d = +btn.dataset.d; btn.disabled = frozen || (d < 0 ? r0 + d < -1.55 : r0 + d > 3.05); });
      const L = onRuler(a), R = onRuler(b), zero = Math.abs(r0 - a) < 0.05;
      read.innerHTML = rows([[`Start of the ${name}`, `${num(L)} cm`], [`End of the ${name}`, `${num(R)} cm`]]);
      if (!showRead) { note.textContent = ''; return; }
      note.classList.toggle('bad', false);
      note.innerHTML = zero ? `The ${name} starts at zero, so the reading at its end is its length: <span class="m">${num(b - a)}</span> cm.`
        : `The ${name} starts at ${num(L)} cm on the ruler, not at zero. Its length is the difference between the two readings.`;
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!task) return { ok: true };
        const ok = Math.abs(r0 - a) < 0.05;
        return { ok, msg: ok ? '' : `The ${name} starts at ${num(onRuler(a))} cm on the ruler. Which mark of the ruler should sit at its start?` };
      },
      retry() {},
      reveal() { r0 = a; draw(); },
      lock(on) { frozen = on || fixed; if (ctl) draw(); },
    };
  });

  /* ---------- the measuring cylinder, drawn as a close up ---------- */
  /** Draws part of a measuring cylinder. o: { lo, hi, div, major, level, was, eyeY, eye, stone, W, H, top, bot, xL, xR }.
      Returns the markup, the height of the bottom of the meniscus, and what an eye at eyeY reads. */
  function cylinderSVG(o) {
    const { lo, hi, div, major, level, W = 340, top = 22, bot } = o;
    const xL = o.xL || 150, xR = o.xR || 270, xC = (xL + xR) / 2, xE = o.xE || 44;
    const k = (bot - top) / (hi - lo);
    const Y = (v) => bot - (v - lo) * k;
    const ym = Y(level), dip = Math.min(8, (xR - xL) / 16);
    let h = '';
    // the liquid, with its meniscus: the surface curves up where it meets the glass
    h += `<path class="liq" d="M${pt(xL, o.H)}V${f(ym - dip)}Q${pt(xC, ym + dip)} ${pt(xR, ym - dip)}V${f(o.H)}Z"/>`;
    h += `<path class="surf" d="M${pt(xL, ym - dip)}Q${pt(xC, ym + dip)} ${pt(xR, ym - dip)}"/>`;
    if (o.was != null && Math.abs(o.was - level) > 1e-6) h += seg(xL + 4, Y(o.was), xR - 4, Y(o.was), 'was') + label(xR + 6, Y(o.was) + 4, 'before', '', 'start');
    if (o.stone) { // a stone on a thread, lowered in or held above
      const sy = o.stone.y;
      h += seg(xC, 0, xC, sy - 14, 'thread');
      h += `<path class="stone" d="M${pt(xC - 22, sy)}L${pt(xC - 14, sy - 15)}L${pt(xC + 6, sy - 17)}L${pt(xC + 21, sy - 6)}L${pt(xC + 18, sy + 12)}L${pt(xC - 4, sy + 17)}L${pt(xC - 19, sy + 10)}Z"/>`;
    }
    // the glass and the scale on its near wall
    h += seg(xL, 0, xL, o.H, 'glass') + seg(xR, 0, xR, o.H, 'glass');
    const first = Math.ceil((lo - 1e-9) / div) * div;
    for (let v = first; v <= hi + 1e-9; v += div) {
      const y = Y(v), big = Math.abs(v / major - Math.round(v / major)) < 1e-6;
      if (y < 4 || y > o.H - 4) continue;
      h += seg(xL, y, xL + (big ? 22 : 12), y, big ? 'tk big' : 'tk');
      if (big) h += label(xL - 7, y + 4.5, trim(v), 'num', 'end');
    }
    h += label(xR + 6, Math.min(o.H - 8, top + 4), 'cm³', '', 'start');
    let reading = level, yc = ym;
    if (o.eye) {
      const ey = o.eyeY;
      yc = ey + (ym - ey) * (xL - xE) / (xC - xE); // where the line of sight crosses the scale
      reading = lo + (bot - yc) / k;
      h += seg(xE + 12, ey, xC, ym, 'sight') + `<circle class="hit" cx="${xL}" cy="${f(yc)}" r="3.6"/>`;
      h += eyeAt(xE, ey);
    }
    return { h, ym, Y, k, reading, yc };
  }
  /** A view of the scale that shows every level in the list, with some room above and below. */
  function viewFor(levels, div, span) {
    const mn = Math.min(...levels), mx = Math.max(...levels);
    const need = Math.max(span || 0, mx - mn + 8 * div);
    const lo = Math.max(0, Math.floor((mn - (need - (mx - mn)) / 2) / div) * div);
    return [lo, lo + Math.ceil(need / div) * div];
  }

  S.widget('cylinder', (host, cfg, ctx) => {
    const W = 340, H = 300, top = 26, bot = 282;
    const div = cfg.div || 2, major = cfg.major || 10, unit = 'cm³';
    const fixed = !!cfg.static, task = !ctx.figure && cfg.goal === 'level';
    const level0 = cfg.level != null ? cfg.level : 46;
    const drop = cfg.drop || null;
    const [lo, hi] = cfg.view || viewFor(drop ? [level0, level0 + drop.vol] : [level0], div, cfg.span || 12 * div);
    const showEye = cfg.eye !== false && cfg.eye != null;
    const moveEye = showEye && !fixed && (cfg.eyeCtl || task || ctx.free);
    const showRead = cfg.read != null ? !!cfg.read : moveEye;
    const k = (bot - top) / (hi - lo), Y = (v) => bot - (v - lo) * k;
    let inside = !!(drop && cfg.inside), level = inside ? level0 + drop.vol : level0, frozen = fixed, raf = 0, said = '';
    const offs = { above: -84, below: 84, level: 0 };
    let eyeY = Y(level0) + (typeof cfg.eye === 'number' ? cfg.eye : (offs[cfg.eye] || 0));
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, drop ? `A close up of a measuring cylinder of water, with ${drop.name} on a thread above it` : 'A close up of the scale of a measuring cylinder, with the liquid surface curved at the edges');
    const read = el('div', 'ms-read'); if (showRead) w.appendChild(read);
    let grip = null, ctl = null, dropBtn = null;
    function setEye(v) { if (frozen) return; v = clamp(v, top - 6, bot + 6); if (Math.abs(v - eyeY) < 0.01) return; eyeY = v; said = ''; draw(); ctx.changed(); }
    if (moveEye) {
      grip = el('button', 'ms-grip'); grip.type = 'button'; grip.setAttribute('aria-label', 'Your eye. Drag it, or use the arrow keys, to move it up or down');
      stage.st.appendChild(grip);
      dragOn(grip, stage, (x, y) => setEye(Math.round(y / 6) * 6 + (Y(level) % 6)), (dx, dy) => setEye(eyeY + dy * 12));
      ctl = el('div', 'nw-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Move your eye up">↑</button><span class="ms-lab">Move your eye</span><button class="nw-step" type="button" data-d="1" aria-label="Move your eye down">↓</button>');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const btn = ev.target.closest('[data-d]'); if (btn) { const ym = Y(level), d = +btn.dataset.d; const nxt = eyeY + d * 12; setEye(Math.abs(nxt - ym) < 6 ? ym : nxt); } });
    }
    if (drop && !fixed) {
      const row = el('div', 'ms-btns', `<button class="btn" type="button" data-drop>Lower ${drop.name} in</button>`); w.appendChild(row);
      dropBtn = row.querySelector('[data-drop]');
      dropBtn.addEventListener('click', () => { if (frozen) return; inside = !inside; said = inside ? 'in' : 'out'; animate(inside ? level0 + drop.vol : level0); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function animate(to) {
      cancelAnimationFrame(raf);
      const from = level, t0 = performance.now(), dur = S.reducedMotion() ? 0 : 700;
      const step = (t) => {
        if (!host.isConnected) return;
        const p = dur ? Math.min(1, (t - t0) / dur) : 1, e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        level = from + (to - from) * e; draw();
        if (p < 1) raf = requestAnimationFrame(step); else { level = to; draw(); }
      };
      if (dur) raf = requestAnimationFrame(step); else step(t0);
    }
    function draw() {
      const stoneY = drop ? (inside ? Math.min(bot - 26, Y(level0) + 60) : top + 6) : 0;
      const o = cylinderSVG({ lo, hi, div, major, level, was: drop && inside && Math.abs(level - level0 - drop.vol) < 1e-6 ? level0 : null, eye: showEye, eyeY, stone: drop ? { y: stoneY } : null, W, H, top, bot });
      stage.svg.innerHTML = o.h;
      if (grip) stage.place(grip, 44, eyeY);
      const ym = o.ym, lev = Math.abs(eyeY - ym) < 4;
      const r = Math.round(o.reading / (div / 2)) * (div / 2);
      read.innerHTML = rows(showEye ? [['Your eye lines up with', `${trim(r)} ${unit}`]] : [['Volume', `${trim(level)} ${unit}`]]);
      if (dropBtn) dropBtn.textContent = inside ? `Lift ${drop.name} out` : `Lower ${drop.name} in`;
      if (said === 'in') note.textContent = `${cap(drop.name)} pushes water aside, and the level rises.`;
      else if (said === 'out') note.textContent = 'The level falls back to where it started.';
      else if (!showEye || !moveEye) note.textContent = !drop ? '' : fixed ? (inside ? `${cap(drop.name)} has displaced its own volume of water, and the level has risen.` : '') : 'Read the level before you lower it in.';
      else note.textContent = lev ? 'Your eye is level with the bottom of the meniscus: the line of sight meets the scale at the true volume.'
        : eyeY < ym ? 'Your eye is above the liquid: the line of sight meets the scale above the true volume.'
          : 'Your eye is below the liquid: the line of sight meets the scale below the true volume.';
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!task) return { ok: true };
        const ym = Y(level), ok = Math.abs(eyeY - ym) < 4;
        const r = Math.round(cylinderSVG({ lo, hi, div, major, level, eye: true, eyeY, W, H, top, bot }).reading / (div / 2)) * (div / 2);
        return { ok, msg: ok ? '' : `From there your eye lines up the bottom of the meniscus with ${trim(r)} ${unit}. Is your eye ${eyeY < ym ? 'above' : 'below'} the surface, or level with it?` };
      },
      retry() {},
      reveal() { if (task) { eyeY = Y(level); said = ''; draw(); } },
      lock(on) { frozen = on || fixed; if (dropBtn) dropBtn.disabled = frozen; if (ctl) ctl.querySelectorAll('button').forEach((x) => { x.disabled = frozen; }); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- balance: zero error, and weighing a liquid on its own ---------- */
  S.widget('ebalance', (host, cfg, ctx) => {
    const W = 340, H = 190;
    const items = cfg.items || [{ id: 'block', name: 'the block', m: 50 }];
    const zeroErr = cfg.zero || 0, goal = !ctx.figure && cfg.goal ? cfg.goal : null;
    const fixed = !!cfg.static;
    const on = new Set(cfg.on || []);
    let tare = 0, frozen = fixed, said = cfg.zero ? 'err' : '';
    const total = () => items.filter((it) => on.has(it.id)).reduce((s, it) => s + it.m, 0);
    const shown = () => total() + zeroErr - tare;
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'An electronic balance with a digital display and a Zero button');
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'ms-btns'); w.appendChild(ctl);
      ctl.innerHTML = items.map((it) => `<button class="btn" type="button" data-it="${it.id}"></button>`).join('') + '<button class="btn" type="button" data-zero>Zero</button>';
      ctl.addEventListener('click', (ev) => {
        if (frozen) return;
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.zero != null) { tare = total() + zeroErr; said = 'zero'; }
        else {
          const it = items.find((x) => x.id === b.dataset.it);
          if (on.has(it.id)) { on.delete(it.id); items.filter((x) => x.needs === it.id).forEach((x) => on.delete(x.id)); said = 'off:' + it.id; }
          else { on.add(it.id); said = 'on:' + it.id; }
        }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const v = shown();
      let h = `<rect class="body" x="60" y="118" width="220" height="56" rx="10"/><rect class="pan" x="88" y="104" width="164" height="12" rx="4"/>${seg(170, 116, 170, 118, 'line')}`;
      h += `<rect class="lcd" x="120" y="128" width="120" height="34" rx="5"/><text class="lcdt" x="232" y="152" text-anchor="end">${num(v)} g</text>`;
      h += `<rect class="btnz" x="248" y="134" width="24" height="22" rx="4"/>${label(260, 170, 'zero', '', 'middle')}`;
      const beaker = items.find((x) => x.id === 'beaker');
      if (beaker && on.has('beaker')) {
        const water = items.find((x) => x.needs === 'beaker');
        if (water && on.has(water.id)) h += `<path class="liq" d="M${pt(133, 60)}L${pt(207, 60)}L${pt(205, 101)}L${pt(135, 101)}Z"/>`;
        h += `<path class="glass" d="M${pt(128, 30)}L${pt(132, 34)}L${pt(136, 102)}H204L${pt(208, 34)}L${pt(212, 30)}" style="fill:none"/>`;
      }
      items.forEach((it, i) => {
        if (it.id === 'beaker' || it.needs || !on.has(it.id)) return;
        const x = 146 + i * 6; // a block of metal
        h += `<path class="blockt" d="M${pt(x, 68)}L${pt(x + 12, 58)}H${f(x + 60)}L${pt(x + 48, 68)}Z"/><path class="block" d="M${pt(x + 48, 68)}L${pt(x + 60, 58)}V92L${pt(x + 48, 104)}Z" style="opacity:.75"/><rect class="block" x="${x}" y="68" width="48" height="36"/>`;
      });
      stage.svg.innerHTML = h;
      if (ctl) ctl.querySelectorAll('[data-it]').forEach((b) => {
        const it = items.find((x) => x.id === b.dataset.it), isOn = on.has(it.id);
        b.textContent = it.needs ? (isOn ? `Pour out ${it.name}` : `Pour in ${it.name}`) : (isOn ? `Take off ${it.name}` : `Put on ${it.name}`);
        b.disabled = frozen || (!!it.needs && !on.has(it.needs));
      });
      if (ctl) ctl.querySelector('[data-zero]').disabled = frozen;
      const nothing = on.size === 0;
      let t = '';
      if (said === 'zero') t = nothing ? 'Zeroed with nothing on the pan: it now reads 0.0 g, so it will show only what you put on.' : `Zeroed with ${items.filter((x) => on.has(x.id)).map((x) => x.name).join(' and ')} on the pan: it now reads 0.0 g, so it will show only what you add.`;
      else if (said === 'err' && nothing) t = `Nothing is on the pan, yet it reads ${num(zeroErr)} g. That is a zero error.`;
      else if (said.startsWith('on:')) { const it = items.find((x) => x.id === said.slice(3)); t = `With ${it.name} ${it.needs ? 'in the beaker' : 'on the pan'}, it reads ${num(v)} g.`; }
      else if (said.startsWith('off:')) t = nothing ? `With nothing on the pan, it reads ${num(v)} g.` : `It reads ${num(v)} g.`;
      else t = nothing ? `With nothing on the pan, it reads ${num(v)} g.` : `It reads ${num(v)} g.`;
      note.textContent = t;
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        const v = shown(), same = goal.on.length === on.size && goal.on.every((id) => on.has(id));
        const ok = same && Math.abs(v - goal.val) < 0.05;
        if (ok) return { ok };
        const want = items.filter((x) => goal.on.includes(x.id) && !on.has(x.id));
        if (want.length) return { ok, msg: `${cap(want.map((x) => x.name).join(' and '))} must be on the balance when you read it.` };
        const extra = [];
        if (tare === 0 && zeroErr) extra.push(`it read ${num(zeroErr)} g with nothing on the pan`);
        const counted = items.filter((x) => on.has(x.id) && !(goal.of || []).includes(x.id) && tare < x.m + zeroErr - 0.01);
        if (counted.length) extra.push(`that includes ${counted.map((x) => x.name).join(' and ')}`);
        return { ok, msg: `It reads ${num(v)} g, but ${extra.join(', and ') || 'that is not the mass you want'}. When should you press Zero?` };
      },
      retry() {},
      reveal() { if (!goal) return; on.clear(); goal.on.forEach((id) => on.add(id)); tare = total() + zeroErr - goal.val; said = ''; draw(); },
      lock(o) { frozen = o || fixed; draw(); },
    };
  });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- dots: repeated readings, the true value and the spread ---------- */
  S.widget('readings', (host, cfg, ctx) => {
    const sets = cfg.sets || [], unit = cfg.unit || 'g', dp = cfg.dp != null ? cfg.dp : 1;
    const truth = cfg.truth, fixed = !!cfg.static, step = !fixed && cfg.step !== false;
    const maxN = Math.max(...sets.map((s) => s.vals.length));
    let n = step ? 1 : maxN;
    const all = sets.flatMap((s) => s.vals).concat(truth != null ? [truth] : []);
    const [lo, hi] = cfg.range || [Math.floor(Math.min(...all) - 1), Math.ceil(Math.max(...all) + 1)];
    const W = 340, rowH = 74, H = 30 + sets.length * rowH, xa = 24, xb = 316;
    const X = (v) => xa + (v - lo) / (hi - lo) * (xb - xa);
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, `Repeated readings from ${sets.map((s) => s.name).join(' and ')} on number lines${truth != null ? ', with the true value marked' : ''}`);
    let btn = null;
    if (step) {
      const row = el('div', 'ms-btns', '<button class="btn" type="button" data-more>Measure again</button>'); w.appendChild(row);
      btn = row.querySelector('[data-more]');
      btn.addEventListener('click', () => { if (n < maxN) { n++; draw(); ctx.changed(); } });
    }
    const list = el('div', 'ms-list'); w.appendChild(list);
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      let h = '';
      if (truth != null) h += seg(X(truth), 14, X(truth), H - 8, 'true') + label(X(truth), 11, `true value ${num(truth, dp)} ${unit}`, 'truet halo');
      sets.forEach((s, i) => {
        const y = 30 + i * rowH + 36;
        h += label(xa, y - 22, s.name, 'key', 'start') + seg(xa, y, xb, y, 'line');
        const span = hi - lo, stepT = span > 12 ? 5 : span > 5 ? 1 : 0.5;
        for (let v = Math.ceil(lo / stepT) * stepT; v <= hi + 1e-9; v += stepT) h += seg(X(v), y, X(v), y + 5, 'tk') + label(X(v), y + 19, trim(v), 'num');
        const seen = {};
        s.vals.slice(0, n).forEach((v, j) => { const key = v.toFixed(dp); seen[key] = (seen[key] || 0) + 1; h += `<circle class="dot${j === n - 1 && step && n > 1 ? ' new' : ''}" cx="${f(X(v))}" cy="${f(y - 7 - (seen[key] - 1) * 10)}" r="5"/>`; });
      });
      stage.svg.innerHTML = h;
      list.innerHTML = sets.map((s) => `${S.esc(s.name)}: <b>${s.vals.slice(0, n).map((v) => num(v, dp)).join(', ')}</b> ${unit}`).join('<br>');
      if (btn) btn.disabled = n >= maxN;
      note.textContent = n < maxN ? `${n} of ${maxN} readings each. Measure again to see how the readings spread.` : `All ${maxN} readings each. Compare how close each set lies to the true value, and how close the readings lie to each other.`;
    }
    draw();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() { n = maxN; draw(); } };
  });

  /* ---------- eureka: a displacement can and the water it pushes out ---------- */
  S.widget('eureka', (host, cfg, ctx) => {
    const vol = cfg.vol || 36, name = cfg.name || 'the stone', div = cfg.div || 1, major = cfg.major || 5;
    const fixed = !!cfg.static;
    let inside = !!cfg.inside, p = inside ? 1 : 0, frozen = fixed, raf = 0;
    const [lo, hi] = cfg.view || viewFor([vol], div, 16 * div);
    const W = 340, H = 168, H2 = 220;
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, `A displacement can filled to its spout, with ${name} on a thread above it and a measuring cylinder under the spout`);
    const cap2 = el('div', 'nw-note', 'Close up of the measuring cylinder under the spout'); w.appendChild(cap2);
    const stage2 = stageOf(w, W, H2, 'A close up of the scale of the measuring cylinder that collects the water');
    let btn = null;
    if (!fixed) {
      const row = el('div', 'ms-btns', `<button class="btn" type="button" data-drop>Lower ${name} in</button>`); w.appendChild(row);
      btn = row.querySelector('[data-drop]');
      btn.addEventListener('click', () => { if (frozen || inside) return; inside = true; run(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function run() {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), dur = S.reducedMotion() ? 0 : 1400;
      const tick = (t) => { if (!host.isConnected) return; p = dur ? Math.min(1, (t - t0) / dur) : 1; draw(); if (p < 1) raf = requestAnimationFrame(tick); };
      if (dur) raf = requestAnimationFrame(tick); else tick(t0);
    }
    function draw() {
      // the can: water up to the spout; the stone goes down, the water pours out of the spout
      const sink = Math.min(1, p / 0.45), pour = clamp((p - 0.25) / 0.75, 0, 1);
      const sy = 22 + sink * 92;
      let h = `<path class="liq" d="M${pt(62, 58)}H${f(158)}V150H62Z"/>`;
      h += seg(110, 0, 110, sy - 14, 'thread');
      h += `<path class="stone" d="M${pt(88, sy)}L${pt(96, sy - 15)}L${pt(116, sy - 17)}L${pt(131, sy - 6)}L${pt(128, sy + 12)}L${pt(106, sy + 17)}L${pt(91, sy + 10)}Z"/>`;
      h += `<path class="can" d="M60 30V152H160V62L196 76"/><path class="can" d="M160 30V54L198 70"/>`;
      if (pour > 0 && pour < 1) h += `<path class="flow" d="M197 74Q214 80 232 ${f(96 + 20 * pour)}"/>`;
      // a small measuring cylinder under the spout
      const fill = 150 - 56 * pour * (vol / (hi || vol));
      h += `<path class="liq" d="M${pt(222, fill)}H254V150H222Z"/><path class="can" d="M220 92V152H256V92"/><path class="can" d="M214 92h12M250 92h12"/>`;
      h += label(110, 166, 'displacement can', 'halo') + label(262, 132, 'measuring', '', 'start') + label(262, 146, 'cylinder', '', 'start');
      stage.svg.innerHTML = h;
      const o = cylinderSVG({ lo, hi, div, major, level: Math.max(0, vol * pour), W, H: H2, top: 18, bot: 206 });
      stage2.svg.innerHTML = vol * pour < lo ? o.h.replace(/<path class="liq"[^>]*\/>/, '').replace(/<path class="surf"[^>]*\/>/, '') : o.h;
      if (btn) { btn.disabled = frozen || inside; btn.textContent = inside ? `${cap(name)} is in the can` : `Lower ${name} in`; }
      note.textContent = !inside ? 'The can is filled until water just runs out of the spout, and then it stops.' : p < 1 ? 'Water runs out of the spout as the solid goes in.' : `The water stops running. The water ${name} pushed out of the can is in the measuring cylinder.`;
    }
    draw();
    return {
      ready: () => true, check: () => ({ ok: true }), retry() {},
      reveal() { inside = true; p = 1; draw(); },
      lock(on) { frozen = on || fixed; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- density: materials, objects and liquids ---------- */
  // Typical densities in g/cm³: pine 0.5, aluminium 2.7, iron 7.9, gold 19.3.
  const MATS = {
    wood: { name: 'pine wood', d: 0.5, c: '#C9A06A' }, aluminium: { name: 'aluminium', d: 2.7, c: '#AEB6BD' },
    iron: { name: 'iron', d: 7.9, c: '#6A7075' }, gold: { name: 'gold', d: 19.3, c: '#D3A92E' },
  };
  const tint = (c, k = 72) => `color-mix(in srgb,${c} ${k}%,var(--paper))`;
  // Things to drop in a liquid: mass in g, volume in cm³; the density is worked out from them.
  const THINGS = {
    block: { name: 'wooden block', m: 400, v: 800, c: '#C9A06A', shape: 'box' },
    brick: { name: 'brick', m: 2400, v: 1200, c: '#B5654A', shape: 'brick' },
    candle: { name: 'candle', m: 90, v: 100, c: '#E3D6B0', shape: 'candle' },
    eraser: { name: 'rubber eraser', m: 12, v: 10, c: '#D9826B', shape: 'soap' },
    cork: { name: 'cork', m: 6, v: 25, c: '#B98B57', shape: 'cork' },
    marble: { name: 'glass marble', m: 5, v: 2, c: '#7FB3B0', shape: 'ball' },
    ball: { name: 'steel ball', m: 3.9, v: 0.5, c: '#7C8288', shape: 'ball' },
    egg: { name: 'egg', m: 60, v: 58, c: '#E6D2AE', shape: 'egg' },
    bead: { name: 'plastic bead', m: 1.1, v: 1, c: '#4F8A9C', shape: 'ball' },
    ice: { name: 'ice cube', m: 9.2, v: 10, c: '#CFE3EA', shape: 'box' },
    nut: { name: 'steel nut', m: 7.8, v: 1, c: '#7C8288', shape: 'nut' },
  };
  const LIQ = {
    water: { name: 'water', d: 1, c: '#7FA9C9' }, salt: { name: 'very salty water', d: 1.2, c: '#8FB0C4' },
    oil: { name: 'cooking oil', d: 0.92, c: '#D8B73E' }, alcohol: { name: 'alcohol', d: 0.79, c: '#B4CADB' },
    honey: { name: 'honey', d: 1.4, c: '#B9761E' },
  };
  const dOf = (t) => t.m / t.v;
  const dens = (v) => v.toFixed(2); // densities in g/cm³ to two places
  /** One object, centred on (x, y), about s across. */
  function thing(t, x, y, s) {
    const st = `style="fill:${tint(t.c, 80)};stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round"`;
    switch (t.shape) {
      case 'box': return `<rect x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${f(s)}" height="${f(s)}" rx="${t.c === THINGS.ice.c ? 4 : 1}" ${st}/>`;
      case 'brick': return `<rect x="${f(x - s * 0.62)}" y="${f(y - s * 0.32)}" width="${f(s * 1.24)}" height="${f(s * 0.64)}" rx="1" ${st}/>`;
      case 'candle': return `<rect x="${f(x - s * 0.2)}" y="${f(y - s / 2)}" width="${f(s * 0.4)}" height="${f(s)}" rx="2" ${st}/>${seg(x, y - s / 2, x, y - s / 2 - 5, 'line')}`;
      case 'soap': return `<rect x="${f(x - s * 0.6)}" y="${f(y - s * 0.32)}" width="${f(s * 1.2)}" height="${f(s * 0.64)}" rx="4" ${st}/>`;
      case 'cork': return `<path d="M${pt(x - s * 0.42, y - s * 0.4)}H${f(x + s * 0.42)}L${pt(x + s * 0.32, y + s * 0.4)}H${f(x - s * 0.32)}Z" ${st}/>`;
      case 'egg': return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s * 0.38)}" ry="${f(s * 0.5)}" ${st}/>`;
      case 'nut': {
        let d = ''; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; d += (k ? 'L' : 'M') + pt(x + s / 2 * Math.cos(a), y + s / 2 * Math.sin(a)); }
        return `<path d="${d}Z" ${st}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.2)}" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.1"/>`;
      }
      default: return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s / 2)}" ${st}/>`;
    }
  }
  /** A row of toggle buttons; the one pressed is cur. */
  const chips = (list, cur, attr, aria) => `<div class="ms-chips" role="group" aria-label="${aria}">${list.map(([k, t]) => `<button class="ms-chip" type="button" data-${attr}="${k}" aria-pressed="${k === cur}">${t}</button>`).join('')}</div>`;

  /* ---------- densblocks: 1 cm³ cubes of a material on a balance ---------- */
  S.widget('densblocks', (host, cfg, ctx) => {
    const W = 340, H = 180, max = cfg.max || 8;
    const mats = (cfg.mats || ['wood', 'aluminium', 'iron']).filter((k) => MATS[k]);
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static, ratio = cfg.ratio !== false;
    let mat = mats.includes(cfg.mat) ? cfg.mat : mats[0], n = clamp(cfg.n || 1, 1, max), frozen = fixed, said = '';
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'Cubes of one material, each 1 cm on every side, on an electronic balance');
    const read = el('div', 'ms-read'); w.appendChild(read);
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw');
      ctl.innerHTML = (mats.length > 1 ? chips(mats.map((k) => [k, MATS[k].name]), mat, 'mat', 'Material') : '') +
        '<div class="nw-ctl"><button class="nw-step" type="button" data-n="-1" aria-label="Take a cube off">−</button><span class="ms-lab">cubes</span><button class="nw-step" type="button" data-n="1" aria-label="Add a cube">+</button></div>';
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        if (b.dataset.mat) { if (b.dataset.mat === mat) return; mat = b.dataset.mat; said = 'mat'; }
        else { const v = clamp(n + +b.dataset.n, 1, max); if (v === n) return; said = v > n ? 'more' : 'less'; n = v; }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const M = MATS[mat], mass = n * M.d, s = 26, x0 = 170 - 2 * s;
      let h = `<rect class="body" x="60" y="118" width="220" height="52" rx="10"/><rect class="pan" x="84" y="104" width="172" height="12" rx="4"/>${seg(170, 116, 170, 118, 'line')}`;
      h += `<rect class="lcd" x="110" y="127" width="120" height="32" rx="5"/><text class="lcdt" x="222" y="150" text-anchor="end">${num(mass)} g</text>`;
      for (let i = 0; i < n; i++) {
        const x = x0 + (i % 4) * s, y = 104 - (Math.floor(i / 4) + 1) * s;
        h += `<path d="M${pt(x, y)}l6 -6h${s}l-6 6Z" style="fill:${tint(M.c, 50)};stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round"/>` +
          `<path d="M${pt(x + s, y)}l6 -6v${s}l-6 6Z" style="fill:${tint(M.c, 96)};stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round"/>` +
          `<rect x="${x}" y="${y}" width="${s}" height="${s}" style="fill:${tint(M.c, 76)};stroke:var(--ink);stroke-width:1.1"/>`;
      }
      stage.svg.innerHTML = h;
      const list = [['Material', M.name], ['Volume', `${n} cm³`], ['Mass', `${num(mass)} g`]];
      if (ratio) list.push(['Mass ÷ volume', `${num(M.d)} g/cm³`]);
      read.innerHTML = rows(list);
      if (ctl) {
        ctl.querySelectorAll('[data-mat]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.mat === mat)); b.disabled = frozen; });
        ctl.querySelector('[data-n="-1"]').disabled = frozen || n <= 1; ctl.querySelector('[data-n="1"]').disabled = frozen || n >= max;
      }
      note.textContent = said === 'more' ? `One more cube: 1 cm³ more volume and ${num(M.d)} g more mass.`
        : said === 'less' ? `One cube fewer: 1 cm³ less volume and ${num(M.d)} g less mass.`
          : said === 'mat' ? `The same ${n} cm³, now of ${M.name}, has a mass of ${num(mass)} g.` : 'Each cube is 1 cm on every side: a volume of 1 cm³.';
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        const mass = n * MATS[mat].d;
        if (Math.abs(mass - goal.mass) < 0.01) return { ok: true };
        return { ok: false, msg: `That is ${num(mass)} g. Each cube of ${MATS[mat].name} adds ${num(MATS[mat].d)} g.` };
      },
      retry() {},
      reveal() {
        if (!goal) return;
        const k = mats.find((x) => { const c = goal.mass / MATS[x].d; return Math.abs(c - Math.round(c)) < 0.001 && c >= 1 && c <= max; });
        if (k) { mat = k; n = Math.round(goal.mass / MATS[k].d); said = 'mat'; draw(); }
      },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });

  /* ---------- floattank: drop an object into a liquid ---------- */
  S.widget('floattank', (host, cfg, ctx) => {
    const W = 340, H = 216, x0 = 70, x1 = 270, top = 22, surf = 92, bot = 204;
    const things = (cfg.things || ['block', 'brick', 'candle', 'eraser', 'cork', 'marble', 'ball']).filter((k) => THINGS[k]);
    const liqs = (cfg.liquids || ['water']).filter((k) => LIQ[k]);
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static, show = cfg.show !== false;
    let liq = liqs.includes(cfg.liquid) ? cfg.liquid : liqs[0], cur = THINGS[cfg.start] ? cfg.start : null, p = 1, raf = 0, frozen = fixed;
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A tank of liquid that things can be dropped into');
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw');
      ctl.innerHTML = (liqs.length > 1 ? chips(liqs.map((k) => [k, cap(LIQ[k].name)]), liq, 'liq', 'Liquid in the tank') : '') +
        chips(things.map((k) => [k, `${cap(THINGS[k].name)}<small>${trim(THINGS[k].m)} g, ${trim(THINGS[k].v)} cm³</small>`]), cur, 'thing', 'Drop in');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        if (b.dataset.liq) { if (b.dataset.liq === liq) return; liq = b.dataset.liq; if (cur) drop(); else draw(); }
        else { cur = b.dataset.thing; drop(); }
        ctx.changed();
      });
    }
    const read = el('div', 'ms-read'); w.appendChild(read);
    const note = el('div', 'nw-note'); w.appendChild(note);
    /** Where the object comes to rest, and how big it is drawn. */
    function rest(t) {
      const s = clamp(9 * Math.cbrt(t.v), 14, 62), d = dOf(t), L = LIQ[liq].d, h = t.shape === 'brick' || t.shape === 'soap' ? s * 0.64 : s;
      if (d < L) return { s, h, y: surf - h / 2 + h * (d / L), floats: true, frac: d / L };
      return { s, h, y: bot - h / 2 - 1.5, floats: false, frac: 1 };
    }
    function drop() {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), dur = S.reducedMotion() ? 0 : 900;
      const tick = (now) => { if (!host.isConnected) return; p = dur ? Math.min(1, (now - t0) / dur) : 1; draw(); if (p < 1) raf = requestAnimationFrame(tick); };
      p = 0; if (dur) raf = requestAnimationFrame(tick); else tick(t0);
    }
    const floatsNow = () => cur && rest(THINGS[cur]).floats;
    function draw() {
      const L = LIQ[liq];
      let h = `<rect x="${x0}" y="${surf}" width="${x1 - x0}" height="${bot - surf}" style="fill:${tint(L.c, 40)}"/>`;
      if (cur) {
        const t = THINGS[cur], r = rest(t), y0 = r.h / 2 + 4, e = 1 - Math.pow(1 - p, 3);
        h += thing(t, 170, y0 + (r.y - y0) * e, r.s);
      }
      h += seg(x0, surf, x1, surf, 'surf') + `<path class="can" d="M${x0} ${top}V${bot}H${x1}V${top}"/>` + label(x1 - 8, bot - 10, L.name, 'halo', 'end');
      stage.svg.innerHTML = h;
      if (ctl) ctl.querySelectorAll('[data-liq],[data-thing]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.liq ? b.dataset.liq === liq : b.dataset.thing === cur)); b.disabled = frozen; });
      const list = [];
      if (show && cur && p >= 1) list.push([`Density of the ${THINGS[cur].name}`, `${dens(dOf(THINGS[cur]))} g/cm³`]);
      if (show) list.push([`Density of the ${L.name}`, `${dens(L.d)} g/cm³`]);
      read.innerHTML = rows(list);
      if (!cur) note.textContent = fixed ? '' : 'Choose something to drop in.';
      else if (p < 1) note.textContent = '';
      else {
        const t = THINGS[cur], r = rest(t), tenths = Math.round(r.frac * 10);
        note.textContent = !r.floats ? `The ${t.name} sinks to the bottom.` : r.frac > 0.95 ? `The ${t.name} only just floats: almost all of it is under the surface.` : `The ${t.name} floats, with about ${tenths} tenths of it under the surface.`;
      }
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        const t = THINGS[goal.thing];
        if (cur !== goal.thing) return { ok: false, msg: `Drop the ${t.name} in.` };
        if (!!floatsNow() === !!goal.floats) return { ok: true };
        return { ok: false, msg: `The ${t.name} ${floatsNow() ? 'floats' : 'sinks'} in ${LIQ[liq].name}. Compare its density with the liquid’s.` };
      },
      retry() {},
      reveal() {
        if (!goal) return;
        const t = THINGS[goal.thing], k = liqs.find((x) => (dOf(t) < LIQ[x].d) === !!goal.floats);
        if (k) liq = k; cur = goal.thing; cancelAnimationFrame(raf); p = 1; draw();
      },
      lock(on) { frozen = on || fixed; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- column: liquids that do not mix settle in layers ---------- */
  S.widget('column', (host, cfg, ctx) => {
    const W = 340, H = 290, x0 = 36, x1 = 146, bot = 276, lay = 72;
    const liqs = (cfg.liquids || ['oil', 'water', 'honey']).filter((k) => LIQ[k]);
    const things = (cfg.things || ['cork', 'bead', 'nut']).filter((k) => THINGS[k]);
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const poured = (cfg.poured || []).filter((k) => liqs.includes(k)), dropped = (cfg.dropped || []).filter((k) => things.includes(k));
    let frozen = fixed, said = '';
    const w = el('div', 'nw ms'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A tall glass cylinder; liquids poured in settle in layers');
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw');
      ctl.innerHTML = `<div class="ms-lab">Pour in</div>${chips(liqs.map((k) => [k, cap(LIQ[k].name)]), null, 'liq', 'Pour in')}<div class="ms-lab">Drop in</div>${chips(things.map((k) => [k, cap(THINGS[k].name)]), null, 'thing', 'Drop in')}<button class="btn small quiet" type="button" data-empty>Empty it</button>`;
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        if (b.dataset.empty != null) { poured.length = 0; dropped.length = 0; said = 'empty'; }
        else if (b.dataset.liq) { if (poured.includes(b.dataset.liq)) return; poured.push(b.dataset.liq); said = 'liq:' + b.dataset.liq; }
        else { if (dropped.includes(b.dataset.thing)) return; dropped.push(b.dataset.thing); said = 'thing:' + b.dataset.thing; }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const layers = () => poured.slice().sort((a, b) => LIQ[b].d - LIQ[a].d); // the densest at the bottom, index 0
    /** Where an object rests: it sinks through every layer less dense than itself. */
    function rest(k) {
      const t = THINGS[k], d = dOf(t), L = layers(), s = 22;
      const n = L.filter((x) => LIQ[x].d > d).length; // the layers denser than it, all at the bottom
      if (!L.length || !n) return { y: bot - s / 2 - 1.5, s, on: null, under: null, n };
      const yb = bot - n * lay, below = LIQ[L[n - 1]], above = n < L.length ? LIQ[L[n]] : null;
      const frac = above ? (d - above.d) / (below.d - above.d) : d / below.d; // the part of it in the denser liquid
      return { y: yb - s / 2 + s * frac, s, on: L[n - 1], under: above ? L[n] : null, n };
    }
    function draw() {
      const L = layers();
      let h = '';
      L.forEach((k, j) => {
        const y = bot - (j + 1) * lay;
        h += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${lay}" style="fill:${tint(LIQ[k].c, 46)}"/>${seg(x0, y, x1, y, 'surf')}`;
        h += label(x1 + 12, y + lay / 2 - 3, LIQ[k].name, 'key', 'start') + label(x1 + 12, y + lay / 2 + 14, `${dens(LIQ[k].d)} g/cm³`, 'num', 'start');
      });
      dropped.forEach((k, i) => { const r = rest(k); h += thing(THINGS[k], x0 + 25 + i * 30, r.y, r.s); });
      h += `<path class="can" d="M${x0} 16V${bot}H${x1}V16"/>`;
      stage.svg.innerHTML = h;
      if (ctl) {
        ctl.querySelectorAll('[data-liq]').forEach((b) => { b.disabled = frozen || poured.includes(b.dataset.liq); });
        ctl.querySelectorAll('[data-thing]').forEach((b) => { b.disabled = frozen || dropped.includes(b.dataset.thing); });
        ctl.querySelector('[data-empty]').disabled = frozen || !(poured.length || dropped.length);
      }
      let t = '';
      if (said.startsWith('liq:')) {
        const k = said.slice(4), j = L.indexOf(k), nm = LIQ[k].name;
        t = L.length === 1 ? `The ${nm} settles at the bottom.` : j === L.length - 1 ? `The ${nm} stays on top of the ${LIQ[L[j - 1]].name}.`
          : j === 0 ? `The ${nm} sinks to the bottom, under the ${LIQ[L[1]].name}.` : `The ${nm} sinks below the ${LIQ[L[j + 1]].name} and stays on the ${LIQ[L[j - 1]].name}.`;
      } else if (said.startsWith('thing:')) {
        const k = said.slice(6), r = rest(k), nm = THINGS[k].name;
        t = !L.length ? `The ${nm} lies on the bottom of the empty cylinder.` : !r.on ? `The ${nm} sinks through every layer to the bottom.`
          : r.under ? `The ${nm} sinks through the ${LIQ[r.under].name} and floats on the ${LIQ[r.on].name}.` : `The ${nm} floats on top of the ${LIQ[r.on].name}.`;
      } else t = fixed ? '' : 'Pour the liquids in, in any order you like.';
      note.textContent = t;
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        const nm = THINGS[goal.thing].name;
        if (!dropped.includes(goal.thing)) return { ok: false, msg: `Drop the ${nm} in.` };
        const r = rest(goal.thing);
        if (r.on && r.under) return { ok: true };
        if (!poured.length) return { ok: false, msg: `The ${nm} lies on the bottom of an empty cylinder. Pour some liquids in.` };
        if (!r.on) return { ok: false, msg: `The ${nm} sinks to the bottom: every liquid in the cylinder is less dense than it.` };
        return { ok: false, msg: `The ${nm} floats on top. To rest in the middle, it needs a less dense liquid above it.` };
      },
      retry() {},
      reveal() {
        if (!goal) return;
        poured.length = 0; liqs.forEach((k) => poured.push(k)); if (!dropped.includes(goal.thing)) dropped.push(goal.thing); said = 'thing:' + goal.thing; draw();
      },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });

  S.meas = { cylinderSVG, viewFor };
})();
