/* =========================================================
   Secondary Studio: apparatus for the Mensuration investigations
   pegrig     a board of pegs 1 cm apart and one rubber band: he stretches it
              into any shape he likes, and the board counts the pegs on its
              edge and inside, and gives its area
   pegfig     shapes on a pegboard as still figures, with a hole or cut into
              triangles if asked
   tinfig     tins as still figures: one with its metal laid out flat, or a
              row of them
   tinrig     a tin that always holds 330 cm³, beside its metal laid out flat
              to the same scale, with a lid or without one
   leafrig    a leaf on squared paper: he chooses the side of the squares, and
              the ones wholly inside and the ones its edge crosses are counted
   leaffig    a leaf, or a circle, on squared paper, still
   bagrig     a jar hidden in a bag: he pours in water and reads its depth from
              a stick
   jarfig     jars seen from the side, still
   Nothing here is modelled with scatter: areas and volumes are worked out
   exactly and then rounded for the screen. A depth is read from the stick to
   the nearest 0.1 cm.
   Loads after rigs.js (Studio.rig and the rg- classes) and mensure.js.
   Class prefix: mr-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, { dim } = S.mens;
  const f = (n) => Math.round(n * 10) / 10, NB = '\u00a0';

  S.css('mensrigs', `
.mr-board{fill:color-mix(in srgb,var(--ink) 4%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.mr-in{fill:color-mix(in srgb,var(--subj) 24%,var(--paper));stroke:none}
.mr-band{fill:none;stroke:var(--subj);stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round}
.mr-band.open{opacity:.85}
.mr-p{fill:var(--line2)}
.mr-p.pl{fill:var(--ink2)}
.mr-p.on{fill:var(--ink)}
.mr-p.in{fill:var(--paper);stroke:var(--ink);stroke-width:2}
.mr-first{fill:none;stroke:var(--shu);stroke-width:2.2}
.mr-hit{fill:transparent}
.mr-peg{cursor:pointer;outline:none;touch-action:manipulation}
.mr-peg:focus-visible .mr-hit{stroke:var(--ink);stroke-width:2}
.mr-off .mr-peg{cursor:default}
.mr-tri{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.mr-note{font:500 15px/1.45 var(--text);color:var(--ink2);text-align:center;min-height:22px;max-width:44ch}
.mr-note.bad{color:var(--shu)}
.mr-t{font:600 14px var(--text);fill:var(--ink);text-anchor:middle}
.mr-end{fill:color-mix(in srgb,var(--subj) 62%,var(--paper));stroke:var(--ink);stroke-width:1.5}
.mr-side{fill:color-mix(in srgb,var(--subj) 20%,var(--paper));stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}
.mr-hole{fill:color-mix(in srgb,var(--ink) 20%,var(--paper));stroke:var(--ink);stroke-width:1.5}
.mr-key{display:flex;gap:18px;justify-content:center;font:500 14px var(--text);color:var(--ink2)}
.mr-key span{display:inline-flex;align-items:center;gap:7px}
.mr-key i{width:15px;height:15px;border-radius:3px;border:1.3px solid var(--ink)}
.mr-key .e{background:color-mix(in srgb,var(--subj) 62%,var(--paper))}
.mr-key .s{background:color-mix(in srgb,var(--subj) 20%,var(--paper))}
.mr-sheet{fill:var(--paper);stroke:var(--line2);stroke-width:1.2}
.mr-grid{fill:none;stroke:var(--line2)}
.mr-crossed{fill:color-mix(in srgb,var(--subj) 20%,var(--paper));stroke:none}
.mr-whole{fill:color-mix(in srgb,var(--subj) 62%,var(--paper));stroke:none}
.mr-leaf{fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round}
.mr-leaf.solid{fill:color-mix(in srgb,var(--subj) 24%,var(--paper))}
.mr-rib{fill:none;stroke:var(--ink2);stroke-width:1.1;stroke-linecap:round;opacity:.7}
.mr-bag{fill:color-mix(in srgb,var(--ink) 14%,var(--paper));stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.mr-fold{fill:none;stroke:var(--ink3);stroke-width:1;opacity:.7}
.rg-svg text.mr-q{font:600 46px var(--display);fill:var(--ink2);text-anchor:middle}
.mr-stick{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.mr-wet{fill:color-mix(in srgb,var(--physics) 52%,var(--paper))}
.mr-mark{stroke:var(--ink2);stroke-width:1.1}
.mr-n{font:500 12.5px var(--mono);fill:var(--ink2)}
.mr-jar{fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
.mr-bench{stroke:var(--line2);stroke-width:1.4}
`);

  /* ---------- shapes whose corners are pegs, in whole centimetres ---------- */
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const onSeg = (a, b, p) => turn(a, b, p) === 0 && Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]);
  const meet = (a, b, c, d) => onSeg(a, b, c) || onSeg(a, b, d) || onSeg(c, d, a) || onSeg(c, d, b) || (Math.sign(turn(a, b, c)) !== Math.sign(turn(a, b, d)) && Math.sign(turn(c, d, a)) !== Math.sign(turn(c, d, b)));
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];
  const areaOf = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  /** Every peg that a band touches, corners and pegs passed along a side; open leaves out the closing side. */
  function edgeOf(p, open) {
    const out = [];
    p.forEach((a, i) => { if (open && i === p.length - 1) return; const b = p[(i + 1) % p.length], n = gcd(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) || 1; for (let k = 0; k < n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
    if (open && p.length) out.push(p[p.length - 1]);
    return out;
  }
  /** Pegs strictly inside, counted one by one, so that the count never rests on the rule he is looking for. */
  function insideOf(p) {
    const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), edge = edgeOf(p), out = [];
    for (let x = Math.min(...xs); x <= Math.max(...xs); x++) for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      if (edge.some((e) => same(e, [x, y]))) continue;
      let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; }
      if (c) out.push([x, y]);
    }
    return out;
  }
  const count = (p) => ({ edge: edgeOf(p).length, inside: insideOf(p).length, area: areaOf(p) });
  /** Can the band go on from the last peg to q? closing: q is the first peg. */
  function canGo(path, q, closing) {
    const n = path.length, a = path[n - 1];
    for (let i = 0; i < n - 1; i++) {
      const c = path[i], d = path[i + 1];
      if (i === n - 2) { if (onSeg(c, a, q) || onSeg(a, q, c)) return false; continue; } // straight back along the side before
      if (closing && i === 0) { if (onSeg(q, d, a) || onSeg(a, q, d)) return false; continue; }
      if (meet(a, q, c, d)) return false;
    }
    return true;
  }
  /** One shape for each number of pegs on the edge, with 0, 2 or 3 inside: for Show me and for the shape he works out. */
  const EX = {
    0: { 3: [[3, 2], [2, 3], [3, 3]], 4: [[2, 3], [3, 3], [3, 2], [2, 2]], 5: [[3, 2], [3, 3], [2, 3], [1, 2]], 6: [[4, 3], [4, 2], [2, 2], [2, 3]], 7: [[2, 1], [2, 4], [3, 4], [3, 2]], 8: [[4, 2], [1, 2], [1, 3], [4, 3]], 9: [[0, 3], [0, 2], [4, 2], [3, 3]], 10: [[5, 2], [1, 2], [1, 3], [5, 3]], 11: [[0, 3], [0, 2], [4, 2], [5, 3]], 12: [[2, 0], [2, 5], [3, 5], [3, 0]], 13: [[0, 3], [4, 3], [5, 2], [5, 4], [0, 4]], 14: [[3, 0], [3, 4], [1, 5], [4, 5], [4, 0]] },
    2: { 3: [[1, 1], [3, 2], [2, 4]], 4: [[1, 2], [4, 3], [1, 4]], 5: [[1, 2], [4, 3], [3, 1], [1, 1]], 6: [[1, 4], [2, 2], [3, 2], [4, 4]], 7: [[1, 1], [1, 3], [4, 3], [4, 2]], 8: [[4, 1], [4, 4], [2, 3], [2, 1]], 9: [[3, 4], [4, 4], [4, 1], [2, 1], [2, 3]], 10: [[4, 3], [1, 3], [1, 1], [4, 1]], 11: [[2, 4], [4, 4], [4, 1], [1, 1], [2, 2]], 12: [[3, 5], [1, 5], [1, 2], [2, 2], [3, 0]], 13: [[3, 3], [0, 4], [5, 4], [5, 1], [3, 1]], 14: [[3, 2], [1, 0], [1, 4], [5, 4], [5, 3], [3, 3]] },
    3: { 3: [[2, 4], [4, 3], [1, 1]], 4: [[4, 3], [1, 4], [2, 1]], 5: [[2, 4], [1, 1], [4, 1]], 6: [[3, 1], [4, 3], [4, 4], [1, 4]], 7: [[3, 4], [4, 4], [4, 1], [1, 2]], 8: [[1, 1], [1, 4], [4, 4], [4, 3]], 9: [[4, 1], [3, 3], [2, 4], [1, 4], [1, 1]], 10: [[1, 4], [1, 2], [2, 2], [4, 1], [4, 4]], 11: [[4, 5], [4, 1], [1, 1], [1, 2]], 12: [[5, 4], [1, 4], [1, 2], [5, 2]], 13: [[1, 0], [2, 1], [5, 1], [5, 3], [1, 3]], 14: [[4, 2], [5, 3], [0, 3], [0, 1], [5, 1]] },
  };

  /* ---------- pegrig: any shape he likes, on pegs 1 cm apart ---------- */
  const N = 6, GAP = 54, X0 = 35, Y0 = 18, MOST = 14;
  const at = (p) => [X0 + p[0] * GAP, Y0 + (N - 1 - p[1]) * GAP];
  const pathD = (p, close) => `M${p.map((q) => at(q).join(' ')).join('L')}${close ? 'Z' : ''}`;
  const pegs = (n) => (n === 1 ? '1 peg' : n ? `${n} pegs` : 'no pegs');
  S.rig('pegrig', (host, cfg, api) => {
    const want = cfg.inside;
    let path = [], closed = false, off = false, cur = [2, 2], note = '', bad = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${Y0 * 2 + GAP * (N - 1)}" role="group" aria-label="A board of ${N} rows of ${N} pegs, 1${NB}cm apart. Move with the arrow keys, and press Enter to hook the band on a peg."></svg></div>`;
    const svg = w.querySelector('svg');
    const say = el('div', 'mr-note'); say.setAttribute('aria-live', 'polite'); w.appendChild(say);
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    const ctl = el('div', 'rg-ctl', '<button class="btn" type="button" data-undo>Undo</button><button class="btn" type="button" data-new>Start again</button>'); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', `The pegs are 1${NB}cm apart. The board works out each area by cutting the shape into triangles.`));
    function draw() {
      const had = svg.contains(document.activeElement), edge = path.length ? edgeOf(path, !closed) : [], ins = closed ? insideOf(path) : [];
      let g = `<rect class="mr-board" x="4" y="1" width="332" height="${Y0 * 2 + GAP * (N - 1) - 2}" rx="10"/>`;
      if (closed) g += `<path class="mr-in" d="${pathD(path, true)}"/>`;
      if (path.length > 1) g += `<path class="mr-band${closed ? '' : ' open'}" d="${pathD(path, closed)}"/>`;
      for (let y = N - 1; y >= 0; y--) for (let x = 0; x < N; x++) {
        const [px, py] = at([x, y]), on = edge.some((e) => same(e, [x, y])), inn = ins.some((e) => same(e, [x, y])), first = !closed && path.length && same(path[0], [x, y]);
        g += `<g class="mr-peg" data-x="${x}" data-y="${y}" role="button" tabindex="${!off && same(cur, [x, y]) ? 0 : -1}" aria-label="Peg ${x + 1} across, ${y + 1} up${on ? ', touched by the band' : inn ? ', inside the shape' : ''}${first ? ', where the band began' : ''}"><circle class="mr-hit" cx="${px}" cy="${py}" r="26"/>${first ? `<circle class="mr-first" cx="${px}" cy="${py}" r="11"/>` : ''}<circle class="mr-p${on ? ' on' : inn ? ' in' : ''}" cx="${px}" cy="${py}" r="${on || inn ? 6.5 : 4.5}"/></g>`;
      }
      svg.innerHTML = g; svg.classList.toggle('mr-off', off);
      if (had) { const b = svg.querySelector(`[data-x="${cur[0]}"][data-y="${cur[1]}"]`); if (b) b.focus(); }
      const c = closed ? count(path) : null;
      say.classList.toggle('bad', bad);
      say.textContent = note || (off && !closed ? '' : closed ? 'Tap any peg to begin another shape.' : !path.length ? 'Tap a peg to hook the band on it.' : path.length < 3 ? 'Now tap the next corner of your shape.' : 'Add another corner, or tap the first peg to close the shape.');
      read.innerHTML = `<span>Pegs on the edge</span><b>${c ? c.edge : '…'}</b><span>Pegs inside</span><b>${c ? c.inside : '…'}</b><span>Area</span><b>${c ? `${c.area}${NB}cm²` : '…'}</b>`;
      ctl.querySelector('[data-undo]').disabled = off || !path.length; ctl.querySelector('[data-new]').disabled = off || !path.length;
    }
    function tap(q) {
      if (off) return;
      cur = q; note = ''; bad = false;
      if (closed) { path = []; closed = false; }
      const n = path.length, a = path[n - 1];
      const no = (m) => { note = m; bad = true; };
      if (!n) path = [q];
      else if (same(a, q)) no('The band is already on that peg. Tap a different one.');
      else if (same(path[0], q)) {
        if (n < 3) no('A shape needs at least three corners.');
        else if (!canGo(path, q, true)) no('The band would cross or touch itself on the way back. Undo a corner, or add another.');
        else if (!areaOf(path)) no('That is a straight line, with nothing inside it. Add a corner somewhere else.');
        else closed = true;
      } else if (!canGo(path, q)) no('The band would cross or touch itself. Choose another peg.');
      else path = path.concat([q]);
      draw(); api.changed();
    }
    svg.addEventListener('click', (ev) => { const b = ev.target.closest('.mr-peg'); if (b) tap([+b.dataset.x, +b.dataset.y]); });
    svg.addEventListener('keydown', (ev) => {
      const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
      if (k) { ev.preventDefault(); cur = [S.clamp(cur[0] + k[0], 0, N - 1), S.clamp(cur[1] + k[1], 0, N - 1)]; draw(); }
      else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); tap(cur); }
    });
    ctl.querySelector('[data-undo]').addEventListener('click', () => { note = ''; bad = false; if (closed) closed = false; else path = path.slice(0, -1); draw(); api.changed(); });
    ctl.querySelector('[data-new]').addEventListener('click', () => { note = ''; bad = false; path = []; closed = false; draw(); api.changed(); });
    draw();
    return {
      read() {
        if (!closed) return null;
        const c = count(path), row = { x: c.edge, y: c.area, inside: c.inside };
        if (want != null && c.inside !== want) row.bad = `This shape has ${pegs(c.inside)} inside, and here every shape has ${want ? `exactly ${want}` : 'none'}. Then only the edge changes.`;
        else if (c.edge > MOST) row.bad = `The graph has room for ${MOST} pegs on the edge, and this shape touches ${c.edge}. Make a smaller one.`;
        return row;
      },
      at: (x) => ({ x, y: x / 2 + (want || 0) - 1, inside: want || 0 }),
      set(v) { const p = (EX[want || 0] || {})[v]; if (!p) return null; path = p.map((q) => q.slice()); closed = true; note = `One shape with ${v} pegs on its edge and ${pegs(want || 0)} inside.`; bad = false; draw(); const c = count(path); return { x: c.edge, y: c.area, inside: c.inside }; },
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /* Shapes on a pegboard, still. cfg: { shapes: [{ pts, hole?, tris?, label?, dims? }], cols, rows, u?, plain?, aria }
     Shapes stand side by side, each on a board of its own with cols by rows spaces of at most u pixels. plain leaves
     every peg alike, so that he counts them himself. dims: [{ a, b, text, off }]. */
  S.widget('pegfig', (host, cfg) => {
    const L = cfg.shapes, C = cfg.cols, R = cfg.rows, n = L.length, pad = 13, gapX = n > 1 ? 8 : 0, u = Math.min(cfg.u || 44, ((340 - gapX * (n - 1)) / n - 2 * pad) / C), BW = C * u + 2 * pad, BH = R * u + 2 * pad, top = L.some((s) => s.label) ? 24 : 2, x0 = (340 - n * BW - gapX * (n - 1)) / 2;
    let g = '';
    L.forEach((s, i) => {
      const ox = x0 + i * (BW + gapX), P = (q) => [f(ox + pad + q[0] * u), f(top + pad + (R - q[1]) * u)], D = (p) => `M${p.map((q) => P(q).join(' ')).join('L')}Z`;
      const edge = edgeOf(s.pts).concat(s.hole ? edgeOf(s.hole) : []), out = s.hole ? insideOf(s.hole).concat(edgeOf(s.hole)) : [], ins = insideOf(s.pts).filter((q) => !out.some((e) => same(e, q)));
      if (s.label) g += `<text class="mr-t" x="${f(ox + BW / 2)}" y="15">${S.esc(s.label)}</text>`;
      g += `<rect class="mr-board" x="${f(ox)}" y="${top}" width="${f(BW)}" height="${f(BH)}" rx="8"/><path class="mr-in" fill-rule="evenodd" d="${D(s.pts)}${s.hole ? D(s.hole) : ''}"/>`;
      (s.tris || []).forEach((t) => { g += `<path class="mr-tri" d="${D(t)}"/>`; });
      g += `<path class="mr-band" style="stroke-width:2.8" d="${D(s.pts)}${s.hole ? D(s.hole) : ''}"/>`;
      for (let x = 0; x <= C; x++) for (let y = 0; y <= R; y++) { const [px, py] = P([x, y]), on = !cfg.plain && edge.some((e) => same(e, [x, y])), inn = !cfg.plain && ins.some((e) => same(e, [x, y])); g += `<circle class="mr-p${cfg.plain ? ' pl' : ''}${on ? ' on' : inn ? ' in' : ''}" cx="${px}" cy="${py}" r="${on || inn ? Math.min(5.5, u / 5) : cfg.plain ? 4 : 2.6}"/>`; }
      (s.dims || []).forEach((d) => { g += dim(P(d.a), P(d.b), d.text, d.off || 14); });
    });
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg mn-svg" viewBox="0 0 340 ${Math.ceil(top + BH + 2)}" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- tinrig: 330 cm³ in a tin of any shape ---------- */
  const VOL = 330, RS = [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5];
  const high = (r) => VOL / (Math.PI * r * r);
  const metal = (r, ends) => ends * Math.PI * r * r + (2 * VOL) / r;
  const standing = (r, ends, k, cx, foot) => { const h = high(r) * k, R = r * k, e = R * 0.27, y1 = foot - e, y0 = y1 - h; return `<path class="mr-side" d="M${f(cx - R)} ${f(y0)}V${f(y1)}A${f(R)} ${f(e)} 0 0 0 ${f(cx + R)} ${f(y1)}V${f(y0)}"/><ellipse class="${ends === 2 ? 'mr-end' : 'mr-hole'}" cx="${f(cx)}" cy="${f(y0)}" rx="${f(R)}" ry="${f(e)}"/>`; };
  /** The tin standing on the left, and its metal laid out flat on the right, both to one scale, in a box 340 by 196. */
  function tinSVG(r, ends) {
    const k = 4.9, h = high(r) * k, R = r * k, wide = 2 * R * Math.PI, nx = 100 + (236 - wide) / 2, ny = Math.max(6, (190 - h - 8 - 2 * R) / 2), cy = ny + h + 8 + R, mid = nx + wide / 2, disc = (x) => `<circle class="mr-end" cx="${f(x)}" cy="${f(cy)}" r="${f(R)}"/>`;
    return `${standing(r, ends, k, 50, 176)}<rect class="mr-side" x="${f(nx)}" y="${f(ny)}" width="${f(wide)}" height="${f(h)}"/>${ends === 2 ? disc(mid - R - 4) + disc(mid + R + 4) : disc(mid)}`;
  }
  S.rig('tinrig', (host, cfg, api) => {
    const ends = cfg.lid === false ? 1 : 2;
    const dp = cfg.dp || 0; // whole square centimetres for the table and the graph, one decimal place for the search
    let r = cfg.r || 2.5, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 196" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    w.appendChild(el('div', 'mr-key', `<span><i class="s"></i>the side</span><span><i class="e"></i>${ends === 2 ? 'the two ends' : 'the base'}</span>`));
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Radius'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="A smaller radius">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="A larger radius">+</button>'); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', `Kept the same: the ${ends === 2 ? `tin holds exactly ${VOL}${NB}cm³` : `cup holds exactly ${VOL}${NB}cm³ to the brim`}, and the metal has one thickness. Overlaps at the joins are left out.`));
    function draw() {
      const g = tinSVG(r, ends);
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A tin with a radius of ${r}${NB}cm and a height of ${f(high(r)).toFixed(1)}${NB}cm. Beside it, to the same scale, its side unrolled into a rectangle and ${ends === 2 ? 'its two circular ends' : 'its circular base'}.`);
      read.innerHTML = `<span>Height</span><b>${high(r).toFixed(1)}${NB}cm</b><span>Metal in all</span><b>${metal(r, ends).toFixed(dp)}${NB}cm²</b>`;
      ctl.querySelector('.val').textContent = `${r}${NB}cm`;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || r <= RS[0]; up.disabled = off || r >= RS[RS.length - 1];
    }
    const row = (v) => ({ x: v, y: +metal(v, ends).toFixed(dp), h: f(high(v)) });
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const j = RS.indexOf(r) + +b.dataset.d; if (j < 0 || j >= RS.length) return; r = RS[j]; draw(); api.changed(); });
    draw();
    return { read: () => row(r), at: row, set(v) { if (!(v >= RS[0] && v <= RS[RS.length - 1])) return null; r = v; draw(); return row(v); }, lock(on) { off = on; draw(); }, destroy() {} };
  });

  /* The same tins, still. cfg: { r } for one tin and its metal laid out flat, or { rs: [..] } for a row of tins; lid: false for cups. */
  S.widget('tinfig', (host, cfg) => {
    const ends = cfg.lid === false ? 1 : 2, w = el('div', 'rg'); host.appendChild(w);
    let g, H, say;
    if (cfg.rs) {
      const k = 4.9, gap = 26, wide = cfg.rs.reduce((t, r) => t + 2 * r * k, 0) + gap * (cfg.rs.length - 1); let x = (340 - wide) / 2;
      H = Math.ceil(Math.max(...cfg.rs.map((r) => high(r) * k + 0.54 * r * k)) + 34);
      g = cfg.rs.map((r) => { const cx = x + r * k; x += 2 * r * k + gap; return `${standing(r, ends, k, cx, H - 24)}<text class="mr-t" x="${f(cx)}" y="${H - 6}">${r}${NB}cm</text>`; }).join('');
      say = `Tins that all hold ${VOL}${NB}cm³, drawn to one scale, with a radius of ${cfg.rs.map((r) => `${r}${NB}cm`).join(', ')}. The narrower the tin, the taller it is.`;
    } else { g = tinSVG(cfg.r, ends); H = 196; say = `A tin with a radius of ${cfg.r}${NB}cm. Beside it, to the same scale, its side unrolled into a rectangle and ${ends === 2 ? 'its two circular ends' : 'its circular base'}.`; }
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${S.esc(say)}">${g}</svg></div>${cfg.rs ? '<div class="rg-small">Under each tin is its radius.</div>' : `<div class="mr-key"><span><i class="s"></i>the side</span><span><i class="e"></i>${ends === 2 ? 'the two ends' : 'the base'}</span></div>`}`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- leafrig: an area trapped between two counts of squares ---------- */
  const SHEET = { plain: [14.4, 10], lobed: [14.4, 10], circle: [12, 12] }; // the paper, in cm: large enough that no square he counts is cut off. A circle has a radius of 5 cm and its centre where grid lines cross
  /** A leaf drawn by a rule, its corners to the nearest 0.1 mm: two edges that swell from the stalk and close at the tip, and bays cut into the edge of the second. */
  function outline(kind) {
    const b = kind === 'lobed', len = b ? 12.8 : 12.2, wide = b ? 7.65 : 6.8, tilt = b ? 0.08 : 0.16, cx = 7.2, cy = b ? 4.1 : 4.3, n = b ? 90 : 60, P = [];
    const at = (t, s) => {
      const swell = Math.sin(Math.PI * Math.pow(t, 0.8)), y = s * (wide / 2) * Math.pow(swell, b ? 0.7 : 0.92) * (b ? 1 - 0.5 * (1 - Math.pow(Math.sin(4 * Math.PI * t), 2)) : s > 0 ? 1 : 0.92) + 0.35 * Math.sin(Math.PI * t), x = (t - 0.5) * len;
      return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)].map((v) => Math.round(v * 100) / 100);
    };
    for (let i = 0; i <= n; i++) P.push(at(i / n, 1)); for (let i = n - 1; i > 0; i--) P.push(at(i / n, -1));
    const rib = []; for (let i = 0; i <= 20; i++) { const t = i / 20, x = (t - 0.5) * len * 0.94, y = 0.35 * Math.sin(Math.PI * t); rib.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]); }
    return { P, rib };
  }
  const LEAF = {}, COUNTS = {}; const leafOf = (k) => LEAF[k] || (LEAF[k] = outline(k));
  /** The squares of side s that lie wholly inside, and the ones the edge passes through, each as [across, up]. */
  function squares(kind, s) {
    const key = `${kind}/${s}`; if (COUNTS[key]) return COUNTS[key];
    const whole = [], crossed = [], [W, H] = SHEET[kind], e = 1e-9;
    if (kind === 'circle') {
      const R = 5, cx = 6, cy = 6, n = Math.ceil(R / s);
      for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) { const X = [Math.min(Math.abs(i), Math.abs(i + 1)) * s, Math.max(Math.abs(i), Math.abs(i + 1)) * s], Y = [Math.min(Math.abs(j), Math.abs(j + 1)) * s, Math.max(Math.abs(j), Math.abs(j + 1)) * s], q = [cx + i * s, cy + j * s]; if (Math.hypot(X[1], Y[1]) <= R + e) whole.push(q); else if (Math.hypot(X[0], Y[0]) < R - e) crossed.push(q); }
      return (COUNTS[key] = { whole, crossed });
    }
    const p = leafOf(kind).P, on = new Set();
    p.forEach((a, i) => { // cut each short side of the outline where it meets a grid line: the middle of every piece lies in a square the edge crosses
      const b = p[(i + 1) % p.length], ts = [0, 1];
      [0, 1].forEach((k) => { const u = a[k] / s, v = b[k] / s; if (u !== v) for (let g = Math.ceil(Math.min(u, v)); g <= Math.max(u, v); g++) ts.push((g - u) / (v - u)); });
      ts.sort((x, y) => x - y);
      for (let j = 1; j < ts.length; j++) if (ts[j] - ts[j - 1] > e) { const t = (ts[j] + ts[j - 1]) / 2; on.add(`${Math.floor((a[0] + (b[0] - a[0]) * t) / s + 1e-12)},${Math.floor((a[1] + (b[1] - a[1]) * t) / s + 1e-12)}`); }
    });
    for (let j = 0; j * s < H; j++) for (let i = 0; i * s < W; i++) {
      if (on.has(`${i},${j}`)) { crossed.push([i * s, j * s]); continue; }
      const x = (i + 0.5) * s, y = (j + 0.5) * s; let c = false;
      p.forEach((a, k) => { const b = p[(k + 1) % p.length]; if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; });
      if (c) whole.push([i * s, j * s]);
    }
    return (COUNTS[key] = { whole, crossed });
  }
  const r1 = (v) => +(Math.round(v * 10 + 1e-9) / 10).toFixed(1), tenth = (v) => v.toFixed(1);
  /** What the squares say: the least and the most the area can be, in cm², to 1 decimal place, and the gap between those two numbers. */
  const trap = (kind, s) => { const q = squares(kind, s), a = s * s, n = q.whole.length, m = q.crossed.length, lo = r1(n * a), hi = r1((n + m) * a); return { x: s, n, m, lo, hi, y: r1(hi - lo) }; };
  /** The paper, its squares and the shape on it, in a box 340 wide; s = 0 leaves the squares out. */
  function paperSVG(kind, s) {
    const [W, H] = SHEET[kind], k = kind === 'circle' ? 18.5 : 23.4, ox = (340 - W * k) / 2, X = (v) => +(ox + v * k).toFixed(2), Y = (v) => +(2 + (H - v) * k).toFixed(2), D = (p) => p.map((q) => `${X(q[0])} ${Y(q[1])}`).join('L');
    let g = `<rect class="mr-sheet" x="${f(ox)}" y="2" width="${f(W * k)}" height="${f(H * k)}"/>`;
    if (s) {
      const q = squares(kind, s), d = +(s * k).toFixed(2), block = (l) => l.map((c) => `M${X(c[0])} ${Y(c[1])}h${d}v${-d}h${-d}z`).join(''), o = kind === 'circle' ? 6 % s : 0;
      let lines = ''; for (let x = o; x < W - 0.001; x += s) if (x > 0.001) lines += `M${X(x)} 2V${f(2 + H * k)}`; for (let y = o; y < H - 0.001; y += s) if (y > 0.001) lines += `M${f(ox)} ${Y(y)}H${f(ox + W * k)}`;
      g += `<path class="mr-crossed" d="${block(q.crossed)}"/><path class="mr-whole" d="${block(q.whole)}"/><path class="mr-grid" style="stroke-width:${s >= 1 ? 1 : s >= 0.5 ? 0.7 : 0.4}" d="${lines}"/>`;
    }
    if (kind === 'circle') g += `<circle class="mr-leaf" cx="${X(6)}" cy="${Y(6)}" r="${5 * k}"/>`;
    else { const l = leafOf(kind); g += `<path class="mr-leaf${s ? '' : ' solid'}" d="M${D(l.P)}Z"/>${s ? '' : `<path class="mr-rib" d="M${D(l.rib)}"/>`}`; }
    return { g, H: Math.ceil(H * k + 4) };
  }
  const SIDES = [0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.6, 2], NAMES = { plain: 'A leaf with a smooth edge', lobed: 'A leaf with bays cut into its edge', circle: `A circle with a radius of 5${NB}cm` };
  const squareKey = '<span><i class="e"></i>wholly inside</span><span><i class="s"></i>crossed by the edge</span>';
  S.rig('leafrig', (host, cfg, api) => {
    const kind = cfg.leaf || 'plain'; let s = cfg.s || 2, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${paperSVG(kind, 0).H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    w.appendChild(el('div', 'mr-key', squareKey));
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Side of each square'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Smaller squares">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Larger squares">+</button>'); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', 'Kept the same: the leaf, and where it lies on the paper. The studio counts the squares for you, one by one.'));
    function draw() {
      const t = trap(kind, s);
      svg.innerHTML = paperSVG(kind, s).g;
      svg.setAttribute('aria-label', `${NAMES[kind]} on squared paper. The squares have a side of ${s}${NB}cm. ${t.n} lie wholly inside it, and its edge crosses ${t.m}.`);
      read.innerHTML = `<span>Wholly inside</span><b>${t.n}</b><span>Crossed by the edge</span><b>${t.m}</b><span>At least</span><b>${tenth(t.lo)}${NB}cm²</b><span>At most</span><b>${tenth(t.hi)}${NB}cm²</b><span>Gap</span><b>${tenth(t.y)}${NB}cm²</b>`;
      ctl.querySelector('.val').textContent = `${s}${NB}cm`;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || s <= SIDES[0]; up.disabled = off || s >= SIDES[SIDES.length - 1];
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const j = SIDES.indexOf(s) + +b.dataset.d; if (j < 0 || j >= SIDES.length) return; s = SIDES[j]; draw(); api.changed(); });
    draw();
    return { read: () => trap(kind, s), at: (v) => trap(kind, v), set(v) { if (!(v >= SIDES[0] && v <= 2)) return null; s = v; draw(); return trap(kind, v); }, lock(on) { off = on; draw(); }, destroy() {} };
  });
  /* The same paper, still. cfg: { of: 'plain' | 'lobed' | 'circle', s: the side of a square in cm, or 0 for the shape alone } */
  S.widget('leaffig', (host, cfg) => {
    const { g, H } = paperSVG(cfg.of, cfg.s || 0), t = cfg.s ? trap(cfg.of, cfg.s) : null, w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${S.esc(`${NAMES[cfg.of]}${t ? ` on squared paper, with squares of side ${cfg.s}${NB}cm. ${t.n} lie wholly inside it, and its edge crosses ${t.m}` : ''}.`)}">${g}</svg></div>${t ? `<div class="mr-key">${squareKey}</div>` : ''}`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- bagrig: a jar nobody can see ---------- */
  /** Each jar from the bottom up: [area of the cross section in cm², the height it goes up to in cm]. */
  const JARS = { one: [[60, 17]], two: [[80, 5], [20, 17]] };
  const FULL = 600, POUR = 50;
  function depthOf(jar, v) { let y = 0; for (const [a, top] of JARS[jar]) { const room = a * (top - y); if (v <= room) return y + v / a; v -= room; y = top; } return y; }
  S.rig('bagrig', (host, cfg, api) => {
    const jar = cfg.jar || 'one'; let v = cfg.start || POUR, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 212" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Water poured in so far'));
    const ctl = el('div', 'rg-ctl', `<button class="nw-step" type="button" data-d="-1" aria-label="Take out ${POUR} cubic centimetres">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Pour in ${POUR} cubic centimetres more">+</button>`); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', `The stick goes straight down to the bottom of the jar, and comes out wet. Read it to the nearest 0.1${NB}cm.`));
    const row = (x) => ({ x, y: r1(depthOf(jar, x)) });
    function draw() {
      const y0 = 198, k = 10.4, d = row(v).y, sx = 248;
      let g = `<path class="mr-bench" d="M14 ${y0}H326"/><path class="mr-bag" d="M34 ${y0}L42 30l12 8 12 -8 12 8 12 -8 12 8 12 -8 12 8 12 -8 12 8 12 -8 12 8L180 30L188 ${y0}Z"/><path class="mr-fold" d="M41 46H181M40 58H182"/><text class="mr-q" x="111" y="142">?</text>`;
      g += `<rect class="mr-stick" x="${sx}" y="${y0 - 17 * k}" width="20" height="${17 * k}" rx="2"/>`;
      if (d > 0) g += `<rect class="mr-wet" x="${sx + 0.8}" y="${f(y0 - d * k)}" width="18.4" height="${f(d * k - 0.8)}"/><path class="mr-mark" style="stroke-width:2" d="M${sx - 7} ${f(y0 - d * k)}H${sx + 20}"/>`;
      for (let c = 0; c <= 16; c++) g += `<path class="mr-mark" d="M${sx + 20} ${f(y0 - c * k)}h${c % 2 ? 5 : 9}"/>${c % 2 ? '' : `<text class="mr-n" x="${sx + 33}" y="${f(y0 - c * k + 4)}">${c}</text>`}`;
      g += `<text class="mr-t" x="${sx - 12}" y="${f(S.clamp(y0 - d * k + 5, 24, y0 - 6))}" style="text-anchor:end">wet</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A jar hidden in a paper bag. Beside it, a stick marked in centimetres that has been dipped to the bottom of the jar. It is wet up to ${tenth(d)}${NB}cm.`);
      read.innerHTML = `<span>Depth of water</span><b>${tenth(d)}${NB}cm</b>`;
      ctl.querySelector('.val').textContent = `${v}${NB}cm³`;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || v <= 0; up.disabled = off || v >= FULL;
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; v = S.clamp(v + POUR * +b.dataset.d, 0, FULL); draw(); api.changed(); });
    draw();
    return { read: () => row(v), at: row, set(x) { if (!(x >= 0 && x <= FULL)) return null; v = x; draw(); return row(x); }, lock(on) { off = on; draw(); }, destroy() {} };
  });
  /* Jars from the side, still. cfg: { jars: [{ p: [[half its width, height], ..] from the bottom up, in cm, name?, wet? }], k?: pixels for each cm, aria } */
  S.widget('jarfig', (host, cfg) => {
    const L = cfg.jars, slot = 340 / L.length, most = Math.max(...L.flatMap((j) => j.p.map((q) => q[1]))), wide = Math.max(...L.flatMap((j) => j.p.map((q) => q[0]))), k = Math.min(cfg.k || 9, (slot - 14) / (2 * wide)), y0 = Math.ceil(most * k + 8), named = L.some((j) => j.name); let g = `<path class="mr-bench" d="M8 ${y0}H332"/>`;
    L.forEach((j, i) => {
      const cx = slot * (i + 0.5), pt = (q, s) => `${f(cx + s * q[0] * k)} ${f(y0 - q[1] * k)}`, side = (p, s) => p.map((q) => pt(q, s));
      if (j.wet) { const low = j.p.filter((q) => q[1] < j.wet), n = low.length, a = low[n - 1], b = j.p[n], r = a[0] + ((b[0] - a[0]) * (j.wet - a[1])) / (b[1] - a[1]), p = low.concat([[r, j.wet]]); g += `<path class="mr-wet" d="M${side(p, -1).join('L')}L${side(p, 1).reverse().join('L')}Z"/>`; }
      g += `<path class="mr-jar" d="M${side(j.p, -1).reverse().join('L')}L${side(j.p, 1).join('L')}"/>`;
      if (j.name) g += `<text class="mr-t" x="${f(cx)}" y="${y0 + 19}">${S.esc(j.name)}</text>`;
    });
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${y0 + (named ? 26 : 6)}" role="img" aria-label="${S.esc(cfg.aria || '')}">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.mensrigs = { EX, count, edgeOf, insideOf, areaOf, canGo, high, metal, VOL, RS, SIDES, squares, trap, leafOf, JARS, depthOf };
})();
