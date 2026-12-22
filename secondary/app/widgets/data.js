/* =========================================================
   Secondary Studio: interactives for data (Sec 1, S1)
   tallyup    answers in people's own words, sorted one by one into
              groups; the tallies and the frequency table grow as he goes
   chart      one set of data as a bar graph, a pictogram or a line
              graph: to read, to build from its table by dragging, to
              read between the points, or to turn from one form into
              another
   Every scale is drawn true, and shows the number it starts at. Each
   follows the contract in AUTHORING.md.
   Class prefix: da-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, clamp = S.clamp, esc = S.esc;
  const px = (n) => +n.toFixed(2);
  const nm = (v) => { const x = Math.round(v * 100) / 100, s = String(Math.abs(x)); return (x < 0 ? '−' : '') + (Math.abs(x) >= 10000 ? s.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : s); };

  S.css('data', `
.da-raw{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:420px}
.da-raw li{font:500 14px/1.3 var(--text);color:var(--ink);padding:5px 10px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper)}
.da-raw li.on{border-color:var(--subj);box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent);font-weight:600}
.da-raw li.done{color:var(--ink3);border-color:transparent;background:transparent;text-decoration:line-through}
.da-groups{display:grid;gap:8px;width:100%;max-width:420px}
.da-g{appearance:none;display:grid;grid-template-columns:minmax(86px,auto) 1fr 34px;align-items:center;gap:10px;min-height:48px;padding:4px 14px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);font:500 16px var(--text);color:var(--ink);text-align:left}
button.da-g{cursor:pointer}
button.da-g:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
button.da-g:disabled{cursor:default}
.da-g b{font:600 17px var(--mono);text-align:right}
.da-g svg{height:22px;display:block;overflow:visible}
.da-g path{stroke:var(--subj);stroke-width:2;stroke-linecap:round;fill:none}
.da-g.tot{border-color:transparent;border-top-color:var(--line2);border-radius:0;background:transparent;min-height:36px;color:var(--ink2)}
.da-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.da-b{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px var(--text);color:var(--ink);cursor:pointer}
.da-b[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.da-b:disabled{opacity:.4;cursor:default}
.da-b:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.da-svg{width:100%;max-width:520px;height:auto;display:block;overflow:visible}
.da-svg .n{stroke:var(--line);stroke-width:.6}
.da-svg .g{stroke:var(--line2);stroke-width:.9}
.da-svg .a{fill:none;stroke:var(--ink2);stroke-width:1.4}
.da-svg .t{font:400 12px var(--mono);fill:var(--ink2)}
.da-svg .l{font:500 13px var(--text);fill:var(--ink)}
.da-svg .c{font:500 13px var(--text);fill:var(--ink);text-anchor:middle}
.da-svg .v{font:600 13px var(--mono);fill:var(--ink);text-anchor:middle;paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.da-svg .k{font:600 13px var(--text);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.da-svg .b0{fill:var(--subj)}
.da-svg .b1{fill:color-mix(in srgb,var(--subj) 26%,var(--paper));stroke:var(--subj);stroke-width:1.4}
.da-svg .dim{opacity:.36}
.da-svg .s{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.da-svg .s0{stroke:var(--subj)}
.da-svg .s1{stroke:var(--shu);stroke-dasharray:7 4}
.da-svg .d{stroke:var(--paper);stroke-width:1.6}
.da-svg .d0{fill:var(--subj)}.da-svg .d1{fill:var(--shu)}
.da-svg .h{fill:var(--paper);stroke:var(--subj);stroke-width:2.4}
.da-svg .p{stroke:var(--shu);stroke-width:1.4;stroke-dasharray:4 4;fill:none}
.da-svg .pd{fill:var(--shu);stroke:var(--paper);stroke-width:1.8}
.da-svg .hit{fill:transparent;cursor:ns-resize;touch-action:none;outline:none}
.da-svg .hit:focus-visible{stroke:var(--ink);stroke-width:2;stroke-dasharray:3 3}
.da-svg .hit.x{cursor:ew-resize}
.da-lg{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font:500 14px var(--text);color:var(--ink)}
.da-lg span{display:inline-flex;align-items:center;gap:7px}
.da-lg i{width:15px;height:15px;border-radius:3px;background:var(--subj)}
.da-lg i.q1{background:color-mix(in srgb,var(--subj) 26%,var(--paper));box-shadow:inset 0 0 0 1.4px var(--subj)}
.da-tab{border-collapse:collapse;font:500 15px var(--text);color:var(--ink);max-width:100%}
.da-tab th,.da-tab td{border:1px solid var(--line2);padding:6px 9px;text-align:center;font-weight:500}
.da-tab td{font:600 15px var(--mono)}
.da-tab .row{font-weight:600;color:var(--ink2);text-align:left}
.da-pict{display:grid;gap:4px;width:100%;max-width:440px}
.da-row{display:grid;grid-template-columns:62px 1fr auto;align-items:center;gap:10px;min-height:40px;border-bottom:1px solid var(--line)}
.da-row>b{font:500 15px var(--text);color:var(--ink)}
.da-ic{display:flex;flex-wrap:nowrap;align-items:center;gap:4px;min-height:32px;min-width:0}
.da-ic svg{display:block;flex:none;color:var(--subj)}
.da-pm{display:inline-flex;gap:6px}
.da-key{display:flex;align-items:center;gap:8px;justify-content:center;font:500 15px var(--text);color:var(--ink2);min-height:32px}
.da-key svg{color:var(--subj)}
.da-read{font:500 16px var(--text);color:var(--ink);text-align:center;min-height:24px;line-height:1.45}
.da-read b{font:600 16px var(--mono)}
`);

  /* ---------- tallyup: answers sorted into groups ---------- */
  /** Tally marks for n, crossed in fives. */
  function tally(n) {
    let d = '', x = 2; for (let i = 0; i < n; i++) { const k = i % 5; if (k < 4) d += `M${x + k * 5.5} 2V20`; else { d += `M${x - 3} 17L${x + 20} 5`; x += 30; } }
    const w = Math.max(10, Math.floor(n / 5) * 30 + (n % 5) * 5.5 + 4);
    return n ? `<svg viewBox="0 0 ${w} 22" width="${w}" aria-hidden="true"><path d="${d}"/></svg>` : '<span></span>';
  }
  // cfg: items: [{ t: the answer, g: [its group in each sort], no: what to say when it goes elsewhere }],
  // sorts: [{ name, groups: [...] }], by (0): which sort; done: already sorted; static. In free play he may change the sort.
  S.widget('tallyup', (host, cfg, ctx) => {
    const still = !!cfg.static, items = cfg.items; let by = cfg.by || 0, put = items.map((q) => (cfg.done ? q.g[by] : null)), msg = '', off = false;
    const w = el('div', 'nw'); host.appendChild(w);
    w.innerHTML = '<div class="da-chips"></div><ul class="da-raw"></ul><p class="nw-note" role="status"></p><div class="da-groups"></div>';
    const chips = w.querySelector('.da-chips'), raw = w.querySelector('.da-raw'), note = w.querySelector('.nw-note'), box = w.querySelector('.da-groups');
    const at = () => put.findIndex((x) => x === null), sort = () => cfg.sorts[by], left = () => put.filter((x) => x === null).length;
    const start = (k) => { by = k; put = items.map(() => null); msg = ''; build(); ctx.changed(); };
    function build() {
      chips.hidden = !ctx.free || cfg.sorts.length < 2; if (!chips.hidden) { chips.innerHTML = cfg.sorts.map((q, i) => `<button type="button" class="da-b" data-k="${i}" aria-pressed="${i === by}">${esc(q.name)}</button>`).join('') + '<button type="button" class="da-b" data-k="again">Start again</button>'; }
      box.innerHTML = sort().groups.map((n, i) => `<${still ? 'div' : 'button type="button"'} class="da-g" data-g="${i}"><span>${esc(n)}</span><span class="tl"></span><b></b></${still ? 'div' : 'button'}>`).join('') + '<div class="da-g tot"><span>Total</span><span></span><b></b></div>';
      paint();
    }
    function paint() {
      const k = at(); raw.hidden = still && cfg.done; note.hidden = still;
      raw.innerHTML = items.map((q, i) => `<li class="${put[i] !== null ? 'done' : i === k && !still ? 'on' : ''}">${esc(q.t)}</li>`).join('');
      box.querySelectorAll('[data-g]').forEach((b) => { const n = put.filter((x) => x === +b.dataset.g).length; b.querySelector('.tl').innerHTML = tally(n); b.querySelector('b').textContent = n; if (!still) { b.disabled = off || k < 0; b.setAttribute('aria-label', `${sort().groups[b.dataset.g]}, ${n} so far`); } });
      box.querySelector('.tot b').textContent = put.length - left();
      note.classList.toggle('bad', !!msg); note.textContent = msg || (k < 0 ? 'Every answer has a group.' : `Next: ${items[k].t}`);
    }
    w.addEventListener('click', (ev) => {
      const c = ev.target.closest('[data-k]'); if (c) { start(c.dataset.k === 'again' ? by : +c.dataset.k); return; }
      const b = ev.target.closest('button[data-g]'), k = at(); if (!b || off || still || k < 0) return;
      const q = items[k]; if (+b.dataset.g === q.g[by]) { put[k] = q.g[by]; msg = ''; } else msg = Array.isArray(q.no) ? q.no[by] : q.no || `${q.t} belongs in another group.`;
      paint(); ctx.changed();
    });
    build();
    return {
      ready: () => still || at() < 0, check: () => (still || at() < 0 ? { ok: true } : { ok: false, msg: `${left()} of the ${items.length} answers are still waiting for a group.` }),
      retry() {}, reveal() { if (still) return; put = items.map((q) => q.g[by]); msg = ''; paint(); }, lock(on) { off = !!on; paint(); }, destroy() {},
    };
  });

  /* ---------- symbols for pictograms: 24 by 28, filled with currentColor ---------- */
  const ICON = {
    person: '<circle cx="12" cy="6.4" r="4.6"/><path d="M3.6 27V19.6A8.4 7.2 0 0 1 20.4 19.6V27Z"/>',
    book: '<path d="M2 5.5Q7 3 11.2 5.6V25Q7 22.6 2 24.8Z"/><path d="M22 5.5Q17 3 12.8 5.6V25Q17 22.6 22 24.8Z"/>',
    bus: '<path d="M3 5.5Q3 3 5.5 3H18.5Q21 3 21 5.5V22H3Z"/><circle cx="7.5" cy="23.6" r="2.6"/><circle cx="16.5" cy="23.6" r="2.6"/><path style="fill:var(--paper)" d="M5.4 6.4H18.6V13H5.4Z"/>',
    bike: '<g style="fill:none;stroke:currentColor;stroke-width:2"><circle cx="5.6" cy="19.4" r="4.4"/><circle cx="18.4" cy="19.4" r="4.4"/><path d="M5.6 19.4L9.4 11.6H16L18.4 19.4M9.4 11.6L12.4 19.4H5.6M12.4 19.4L16 11.6L15 8.6H18M7.6 9.6H11"/></g>',
    tree: '<path d="M12 1.5L21 14H16.6L22 21.5H2L7.4 14H3Z"/><path d="M10.2 21.5H13.8V27H10.2Z"/>',
  };
  /** One symbol, h high, the first f of its width drawn. */
  const symbol = (id, h, f = 1) => `<svg viewBox="0 0 ${px(24 * f)} 28" width="${px((24 * f * h) / 28)}" height="${px(h)}" fill="currentColor" aria-hidden="true">${ICON[id]}</svg>`;

  /* ---------- chart: a bar graph, a pictogram or a line graph ---------- */
  // cfg: kind: 'bar' | 'pict' | 'line'; cats: [names]; vals: [numbers], or sets: [{ name, vals }] for two sets side by side;
  // y: { label, from (0), to, step, minor }, x: a name under the axis, initials: true shows only the first letter of each name (months),
  // key: { each, icon, of: 'pupils', part (0.5): the smallest piece of a symbol }, sizes: [scale of each row's symbols];
  // values: true writes each value on its bar or point; hi: [indices] the rest are faded; h (180);
  // build: true: he starts from `start` (all at the bottom) and makes it match vals, shown as a table; snap (1);
  // probe: true: a line to slide along a line graph, which says what is measured and what is estimated; with find: 30 it is a task,
  // to stop where the line reaches 30; at: where the slider starts;
  // vary: ['kind'] buttons that change the form (kinds: which ones); static.
  const NAME = { bar: 'Bar graph', pict: 'Pictogram', line: 'Line graph' };
  S.widget('chart', (host, cfg, ctx) => {
    const still = !!cfg.static, sets = cfg.sets || [{ name: '', vals: cfg.vals }], n = cfg.cats.length, Y = Object.assign({ from: 0, minor: 0 }, cfg.y), key = Object.assign({ each: 1, icon: 'person', of: '', part: 0.5 }, cfg.key);
    const goal = cfg.build && !still, seek = cfg.probe && !still && !ctx.free && cfg.find !== undefined, edit = goal || (ctx.free && !cfg.probe && !still), snap = cfg.snap || Y.minor || 1, base = Y.from;
    let kind = cfg.kind || 'bar', off = false, at = cfg.at || 0, slid = false;
    const here = () => { const i = Math.min(n - 2, Math.floor(at)), a = sets[0].vals; return a[i] + (a[i + 1] - a[i]) * (at - i); };
    let v = sets.map((s) => (goal ? (cfg.start ? cfg.start.slice() : s.vals.map(() => base)) : s.vals.slice()));
    const w = el('div', 'nw'); host.appendChild(w);
    const kinds = cfg.vary && cfg.vary.includes('kind') && !still ? cfg.kinds || Object.keys(NAME) : [];
    w.innerHTML = `${kinds.length ? `<div class="da-chips">${kinds.map((k) => `<button type="button" class="da-b" data-kind="${k}">${NAME[k]}</button>`).join('')}</div>` : ''}<div class="da-top"></div><div class="da-body nw" style="width:100%"></div><p class="da-read" aria-live="polite"></p>`;
    const top = w.querySelector('.da-top'), body = w.querySelector('.da-body'), rd = w.querySelector('.da-read');
    if (goal && cfg.table !== false) top.innerHTML = `<table class="da-tab"><tr>${cfg.cats.map((c) => `<th>${esc(c)}</th>`).join('')}</tr><tr>${sets[0].vals.map((x) => `<td>${nm(x)}</td>`).join('')}</tr></table>`;
    else if (sets.length > 1 && kind === 'bar') top.innerHTML = `<div class="da-lg">${sets.map((s, i) => `<span><i class="q${i}"></i>${esc(s.name)}</span>`).join('')}</div>`;
    top.hidden = !top.innerHTML;

    /* the graph paper: places along and up the page */
    const H = cfg.h || 180, W = 340, L = Math.max(26, 12 + 7.3 * Math.max(...[Y.from, Y.to].map((x) => nm(x).length))), R = 12, T = edit && !goal ? 44 : 30, two = cfg.cats.some((c) => c.includes('|')), B = (edit ? 29 : 24) + (two ? 15 : 0) + (cfg.x ? 16 : 0);
    const yy = (a) => T + H - ((a - Y.from) / (Y.to - Y.from)) * H, slot = (W - L - R) / n;
    const xx = (i) => L + slot * (i + 0.5), low = edit ? 22 : 17;
    const steps = (s) => { const o = []; for (let a = Y.from; a <= Y.to + 1e-9; a += s) o.push(+a.toFixed(6)); return o; };
    function paper() {
      let g = ''; if (Y.minor) steps(Y.minor).forEach((a) => { g += `<line class="n" x1="${L}" x2="${W - R}" y1="${px(yy(a))}" y2="${px(yy(a))}"/>`; });
      steps(Y.step).forEach((a) => { g += `<line class="g" x1="${L}" x2="${W - R}" y1="${px(yy(a))}" y2="${px(yy(a))}"/><text class="t" x="${L - 6}" y="${px(yy(a) + 4)}" text-anchor="end">${nm(a)}</text>`; });
      g += `<path class="a" d="M${L} ${T}V${T + H}H${W - R}"/><text class="l" x="2" y="${edit && !goal ? 14 : T - 14}">${esc(Y.label)}</text>`;
      cfg.cats.forEach((c, i) => { (cfg.initials ? [c[0]] : c.split('|')).forEach((q, j) => { g += `<text class="c" x="${px(xx(i))}" y="${T + H + low + j * 15}">${esc(q)}</text>`; }); });
      if (cfg.x) g += `<text class="l" x="${W - R}" y="${T + H + B - 5}" text-anchor="end">${esc(cfg.x)}</text>`;
      return g;
    }
    function marks() {
      let g = ''; const m = sets.length, faded = (i) => (cfg.hi && !cfg.hi.includes(i) ? ' dim' : '');
      if (kind === 'bar') {
        const bw = Math.min(m > 1 ? 24 : 46, (slot * (m > 1 ? 0.76 : 0.6)) / m);
        v.forEach((q, s) => q.forEach((a, i) => { const x = xx(i) + (s - m / 2) * (bw + (m > 1 ? 1.5 : 0)) + (m > 1 ? 0.75 : 0), y = yy(a), r = Math.min(3, T + H - y, bw / 2); if (a > Y.from) g += `<path class="b${s}${faded(i)}" d="M${px(x)} ${T + H}V${px(y + r)}Q${px(x)} ${px(y)} ${px(x + r)} ${px(y)}H${px(x + bw - r)}Q${px(x + bw)} ${px(y)} ${px(x + bw)} ${px(y + r)}V${T + H}Z"/>`; if (cfg.values || (ctx.free && edit)) g += `<text class="v" x="${px(x + bw / 2)}" y="${px(y - (edit ? 12 : 7))}">${nm(a)}</text>`; if (edit) g += `<circle class="h" cx="${px(x + bw / 2)}" cy="${px(y)}" r="7"/>`; }));
      } else {
        v.forEach((q, s) => { g += `<path class="s s${s}" d="M${q.map((a, i) => `${px(xx(i))} ${px(yy(a))}`).join('L')}"/>`; });
        v.forEach((q, s) => { q.forEach((a, i) => { const p = [xx(i), yy(a)], up = i === 0 || i === n - 1 ? 1 : a >= (q[i - 1] + q[i + 1]) / 2; g += edit ? `<circle class="h" cx="${px(p[0])}" cy="${px(p[1])}" r="7"/>` : `<circle class="d d${s}" cx="${px(p[0])}" cy="${px(p[1])}" r="4.6"/>`; if (cfg.values || (ctx.free && edit)) g += `<text class="v" x="${px(clamp(p[0], L + 14, W - R - 12))}" y="${px(p[1] + (up ? -12 : 21))}">${nm(a)}</text>`; }); const z = sets[s].tag; if (sets[s].name && z) g += `<text class="k" x="${px(xx(z[0]))}" y="${px(yy(z[1]))}" text-anchor="middle">${esc(sets[s].name)}</text>`; });
        if (cfg.probe && !still) { const i = Math.min(n - 2, Math.floor(at)), f = at - i, x = xx(i) + (xx(i + 1) - xx(i)) * f, a = v[0][i] + (v[0][i + 1] - v[0][i]) * f; g += `<path class="p" d="M${px(x)} ${T + H}V${px(yy(a))}H${L}"/><circle class="pd" cx="${px(x)}" cy="${px(yy(a))}" r="7"/>`; }
      }
      return g;
    }
    const name = (i) => cfg.cats[i].replace('|', ' '), said = () => sets.map((s, k) => `${s.name ? `${s.name}: ` : ''}${v[k].map((a, i) => `${name(i)} ${nm(a)}`).join(', ')}`).join('. ');
    const draw = () => { const f = body.querySelector('.fg'); if (f) f.innerHTML = marks(); const g = body.querySelector('svg.da-svg'); if (g) g.setAttribute('aria-label', `${NAME[kind]}. ${Y.label}. ${said()}`); body.querySelectorAll('[data-i]').forEach((h) => { if (h.getAttribute('role') === 'slider') { const a = v[0][+h.dataset.i]; h.setAttribute('aria-valuenow', a); h.setAttribute('aria-valuetext', nm(a)); } }); tell(); };
    const set = (i, a) => { a = clamp(+(Math.round((a - base) / snap) * snap + base).toFixed(4), Y.from, Y.to); if (a === v[0][i]) return; v[0][i] = a; if (kind === 'pict') rows(); draw(); ctx.changed(); };
    const slide = () => { slid = true; draw(); ctx.changed(); };
    function graph() {
      body.innerHTML = `<svg class="da-svg" viewBox="0 0 ${W} ${T + H + B}" role="${edit || cfg.probe ? 'group' : 'img'}">${paper()}<g class="fg"></g>${edit ? cfg.cats.map((c, i) => `<rect class="hit" data-i="${i}" tabindex="0" role="slider" aria-label="${esc(name(i))}" aria-valuemin="${Y.from}" aria-valuemax="${Y.to}" x="${px(xx(i) - slot / 2)}" y="${T - 8}" width="${px(slot)}" height="${H + 16}" rx="6"/>`).join('') : cfg.probe && !still ? `<rect class="hit x" data-p="1" tabindex="0" role="slider" aria-label="Slide along the graph" aria-valuemin="0" aria-valuemax="${n - 1}" x="${L}" y="${T}" width="${W - L - R}" height="${H}"/>` : ''}</svg>`;
      const svg = body.firstChild; let on = null, i = 0;
      const go = (ev) => { const r = svg.getBoundingClientRect(), k = W / r.width; if (cfg.probe) { const x = (ev.clientX - r.left) * k; at = clamp(Math.round(((x - xx(0)) / (xx(n - 1) - xx(0))) * (n - 1) * 4) / 4, 0, n - 1); slide(); } else set(i, Y.from + ((T + H - (ev.clientY - r.top) * k) / H) * (Y.to - Y.from)); };
      svg.addEventListener('pointerdown', (ev) => { const h = ev.target.closest('.hit'); if (!h || off) return; i = +h.dataset.i || 0; on = ev.pointerId; try { h.setPointerCapture(on); } catch (_) {} h.focus({ preventScroll: true }); ev.preventDefault(); go(ev); });
      svg.addEventListener('pointermove', (ev) => { if (on === ev.pointerId) go(ev); });
      const end = () => { on = null; }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
      svg.addEventListener('keydown', (ev) => { const h = ev.target.closest('.hit'), d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key]; if (!h || !d || off) return; ev.preventDefault(); if (cfg.probe) { at = clamp(at + d * 0.25, 0, n - 1); slide(); } else set(+h.dataset.i, v[0][+h.dataset.i] + d * snap); });
    }
    /** The rows of a pictogram: whole symbols, then a piece of one. */
    function rows() {
      const room = edit ? 150 : 216, sz = (i) => 28 * ((cfg.sizes || [])[i] || 1), most = Math.max(...v[0].map((a, i) => ((a / key.each) * (sz(i) * 24)) / 28 + Math.ceil(a / key.each) * 4), 1), q = Math.min(1, room / most), h = (i) => sz(i) * q, st = key.part * key.each;
      const keep = document.activeElement && body.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') : null;
      body.innerHTML = `<div class="da-pict">${v[0].map((a, i) => { const k = a / key.each, f = k - Math.floor(k + 1e-9); return `<div class="da-row" data-i="${i}"${edit ? '' : ` role="img" aria-label="${esc(name(i))}: ${nm(k)} symbols"`}><b>${esc(name(i))}</b><span class="da-ic">${symbol(key.icon2 && key.icon2[i] ? key.icon2[i] : key.icon, h(i)).repeat(Math.floor(k + 1e-9))}${f > 0.01 ? symbol(key.icon2 && key.icon2[i] ? key.icon2[i] : key.icon, h(i), f) : ''}</span>${edit ? `<span class="da-pm"><button type="button" class="nw-step" data-d="-1" aria-label="${esc(name(i))}: less"${off || a - st < Y.from ? ' disabled' : ''}>−</button><button type="button" class="nw-step" data-d="1" aria-label="${esc(name(i))}: more"${off || a + st > Math.max(Y.to, sets[0].vals[i]) ? ' disabled' : ''}>+</button></span>` : ''}</div>`; }).join('')}</div><p class="da-key">${key.icon2 ? 'Each symbol' : symbol(key.icon, 26)} stands for ${key.each} ${esc(key.of)}</p>`;
      if (keep) { const b = [...body.querySelectorAll('[aria-label]')].find((x) => x.getAttribute('aria-label') === keep); if (b && !b.disabled) b.focus({ preventScroll: true }); }
    }
    body.addEventListener('click', (ev) => { const b = ev.target.closest('.da-pm [data-d]'); if (!b || off || kind !== 'pict') return; const i = +b.closest('[data-i]').dataset.i, st = key.part * key.each, a = v[0][i], d = +b.dataset.d; v[0][i] = clamp(d > 0 ? (Math.floor(a / st + 1e-9) + 1) * st : (Math.ceil(a / st - 1e-9) - 1) * st, 0, Y.to); rows(); tell(); ctx.changed(); });
    function tell() {
      let s = '';
      if (cfg.probe && !still) { const i = Math.min(n - 1, Math.floor(at + 1e-9)), f = at - i, a = f ? v[0][i] + (v[0][i + 1] - v[0][i]) * f : v[0][i], u = cfg.unit ? `\u00a0${cfg.unit}` : ''; s = f ? `Between ${esc(name(i))} and ${esc(name(i + 1))}: about <b>${nm(Math.round(a * 10) / 10)}</b>${u}, an estimate` : `${esc(name(i))}: <b>${nm(a)}</b>${u}, measured`; const h = body.querySelector('[data-p]'); if (h) { h.setAttribute('aria-valuenow', at); h.setAttribute('aria-valuetext', s.replace(/<[^>]+>/g, '')); } }
      else if (ctx.free && edit && kind === 'pict') { const odd = v[0].findIndex((a) => Math.abs((a / st2()) - Math.round(a / st2())) > 1e-6); s = odd < 0 ? `Total: <b>${nm(v[0].reduce((a, b) => a + b, 0))}</b>` : `${esc(name(odd))}: ${nm(v[0][odd])} ÷ ${key.each} = <b>${nm(v[0][odd] / key.each)}</b> symbols. Could anyone read that piece?`; }
      else if (ctx.free && edit) s = `Total: <b>${nm(v[0].reduce((a, b) => a + b, 0))}</b>`;
      rd.innerHTML = s; rd.hidden = !s;
    }
    const st2 = () => key.part * key.each;
    function build() { w.querySelectorAll('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind))); if (kind === 'pict') { rows(); tell(); } else { graph(); draw(); } }
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-kind]'); if (!b || off) return; kind = b.dataset.kind; build(); ctx.changed(); });
    build();
    return {
      ready: () => (seek ? slid : !goal || v[0].some((a, i) => a !== (cfg.start ? cfg.start[i] : base))),
      check() {
        if (seek) { const a = here(); return Math.abs(a - cfg.find) < 0.01 ? { ok: true } : { ok: false, msg: `Here the line reads ${nm(Math.round(a * 10) / 10)}${cfg.unit ? `\u00a0${cfg.unit}` : ''}. Go ${cfg.find}${cfg.unit ? `\u00a0${cfg.unit}` : ''} up the side first, then straight across to the line.` }; }
        if (!goal) return { ok: true };
        const i = v[0].findIndex((a, k) => Math.abs(a - sets[0].vals[k]) > 1e-6); if (i < 0) return { ok: true };
        const lo = v[0][i] < sets[0].vals[i], many = v[0].filter((a, k) => Math.abs(a - sets[0].vals[k]) > 1e-6).length > 1 ? ' Then check the others.' : '';
        return { ok: false, msg: kind === 'pict' ? `${name(i)} shows ${nm(v[0][i])} ${key.of}: too ${lo ? 'few' : 'many'}.${many}` : `${name(i)} is too ${lo ? 'low' : 'high'}. Count the lines up from ${nm(Math.floor(sets[0].vals[i] / Y.step) * Y.step)}.${many}` };
      },
      retry() {}, reveal() { if (seek) { for (at = 0; at < n - 1 && Math.abs(here() - cfg.find) > 0.01;) at += 0.25; slide(); } if (!goal) return; v = sets.map((s) => s.vals.slice()); if (kind === 'pict') { rows(); tell(); } else draw(); },
      lock(on) { off = !!on; if (kind === 'pict' && edit) rows(); body.querySelectorAll('.hit').forEach((h) => { h.style.display = on ? 'none' : ''; }); }, destroy() {},
    };
  });

  S.chartKit = { tally, symbol, nm };
})();
