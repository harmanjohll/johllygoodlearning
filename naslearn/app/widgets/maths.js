/* =========================================================
   NasLearn: interactives for Primary 2 Maths
   blocks    hundreds, tens and ones; add, take away and swap
   pv        a place value chart (figure)
   numline   a number line: place a number, or hop along it
   addcol    a column sum (add or take away) on a keypad
   bar       a bar model (figure): part and whole, or compare
   Each follows the contract in AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const NAME = { h: ['hundred', 'hundreds'], t: ['ten', 'tens'], o: ['one', 'ones'] };
  const VAL = { h: 100, t: 10, o: 1 };
  const nm = (k, n) => NAME[k][n === 1 ? 0 : 1];
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const digits = (n) => ({ h: Math.floor(n / 100), t: Math.floor((n % 100) / 10), o: n % 10 });
  const SVGNS = 'http://www.w3.org/2000/svg';

  S.css('maths', `
.nw{display:grid;gap:12px;justify-items:center}
.nw-line{font:700 21px var(--text);text-align:center;min-height:30px}
.nw-note{font-size:16.5px;color:var(--ink2);text-align:center;min-height:24px;max-width:46ch}
.nw-note.bad{color:var(--shu)}
.nw-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.nw-step{appearance:none;width:46px;height:46px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);font:700 24px/1 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;display:grid;place-items:center;padding:0}
.nw-step:active{transform:scale(.94)}
.nw-step:disabled{opacity:.3;pointer-events:none}
.bk-svg{width:100%;height:auto}
.bk-svg .hd{font:700 13px var(--text);fill:var(--ink2);text-anchor:middle}
.bk-svg .sep{stroke:var(--line);stroke-width:1;stroke-dasharray:3 4}
.bk-svg .blk{fill:var(--soft);stroke:var(--subj);stroke-width:1.4}
.bk-svg .grid{stroke:var(--subj);stroke-width:.5;opacity:.45}
.bk-svg .new{animation:bkIn .3s ease-out both}
@keyframes bkIn{from{opacity:0;transform:translateY(-6px)}}
.bk-ctl{display:grid;width:100%;gap:4px}
.bk-col{display:grid;justify-items:center}
.bk-n{font:700 22px var(--text);min-width:30px;text-align:center}
.bk-trade{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.bk-trade button{appearance:none;font:700 15.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:44px;padding:0 12px;cursor:pointer}
.bk-trade button:disabled{opacity:.3;pointer-events:none;border-color:var(--line2)}
.bk-sum b{font-size:32px;display:block;line-height:1.1;margin-top:2px}
@media(max-width:520px){.bk-col .nw-ctl{flex-direction:column-reverse;gap:4px;flex-wrap:nowrap}}
.nw-arrows{flex-wrap:nowrap;width:100%;max-width:360px}
.nw-arrows .small{flex:1;text-align:center;line-height:1.3}
.pv{display:grid;width:100%;max-width:340px;border:1.5px solid var(--line2);border-radius:10px;overflow:hidden}
.pv>div{display:grid;place-items:center;padding:6px 4px;border-left:1px solid var(--line)}
.pv>div:nth-child(1),.pv>div.c0{border-left:0}
.pv .ph{font:700 14px var(--text);color:var(--ink2);background:var(--bg2)}
.pv .pd{font:700 40px var(--text);min-height:62px}
.pv .pd.sm{font-size:32px;min-height:50px;border-top:1px solid var(--line)}
.pv .pd.hl.sm{border-top-color:color-mix(in srgb,var(--on) 30%,transparent)}
.pv .pval{font:700 17px var(--text);color:var(--ink2);border-top:1px solid var(--line)}
.pv .hl{background:var(--subj);color:var(--on)}
.pv .ph.hl{color:var(--on)}
.nl-svg{width:100%;height:auto;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}
.nl-svg.static{touch-action:auto;cursor:default}
.nl-svg .axis{stroke:var(--ink);stroke-width:2;stroke-linecap:round}
.nl-svg .tick{stroke:var(--ink3);stroke-width:1.2}
.nl-svg .tick.major{stroke:var(--ink);stroke-width:1.8}
.nl-svg text{font:700 13px var(--text);fill:var(--ink2);text-anchor:middle}
.nl-svg .pin{fill:var(--subj)}
.nl-svg .pinline{stroke:var(--subj);stroke-width:2.4}
.nl-svg .bubble{fill:var(--subj)}
.nl-svg .bubble-t{fill:var(--on);font-size:14px}
.nl-svg .arc{fill:none;stroke:var(--shu);stroke-width:1.8}
.nl-svg .arc-t{fill:var(--shu);font-size:12px}
.nl-svg .mark{fill:var(--ink)}
.nl-svg .mark-t{fill:var(--ink);font-size:14px}
.nl-svg .right{fill:var(--ok)}
.nl-hops{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.nl-hops button{appearance:none;min-width:70px;min-height:48px;border-radius:12px;border:1.5px solid var(--subj);background:var(--paper);font:700 19px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.nl-hops button.back{border-color:var(--line2)}
.nl-hops button:active{transform:scale(.95)}
.ac{display:grid;gap:14px;justify-items:center}
.ac-grid{display:grid;gap:4px 6px;align-items:center;justify-items:center;font:700 34px var(--text);font-variant-numeric:tabular-nums}
.ac-grid .h{font-size:13px;color:var(--ink3);align-self:end}
.ac-grid .op{font-size:30px;color:var(--ink2)}
.ac-carry{appearance:none;width:32px;height:28px;border-radius:7px;border:1.5px dashed var(--line2);background:transparent;font:700 17px var(--text);color:var(--shu);cursor:pointer;padding:0}
.ac-carry.on{border-style:solid;border-color:var(--shu)}
.ac-top{appearance:none;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer;width:46px;height:50px;border-radius:8px;position:relative;padding:0}
.ac-top.can:hover{background:var(--soft)}
.ac-top.cut::after{content:"";position:absolute;left:8px;right:8px;top:50%;border-top:3px solid var(--shu);transform:rotate(-20deg)}
.ac-top .was{position:absolute;top:-16px;right:-6px;font-size:17px;color:var(--shu)}
.ac-rule{grid-column:1/-1;width:100%;border-top:2.5px solid var(--ink);margin:2px 0}
.ac-cell{appearance:none;width:50px;height:58px;border-radius:10px;border:2px solid var(--line2);background:var(--paper);font:inherit;color:var(--ink);cursor:pointer;padding:0}
.ac-cell.cur{border-color:var(--subj);box-shadow:0 0 0 3px var(--soft)}
.ac-cell.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper))}
.ac-cell.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.ac .q-pad{grid-template-columns:repeat(5,minmax(0,58px))}
.bar-svg{width:100%;height:auto}
.bar-svg .bar{fill:var(--soft);stroke:var(--subj);stroke-width:1.6}
.bar-svg .bar.b2{fill:color-mix(in srgb,var(--subj) 28%,var(--paper))}
.bar-svg .bar.unk{fill:var(--paper);stroke-dasharray:5 4}
.bar-svg text{font:700 15px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.bar-svg .lab{font-size:14px;fill:var(--ink2);text-anchor:start}
.bar-svg .brace{fill:none;stroke:var(--ink2);stroke-width:1.5}
.bar-svg .q{fill:var(--shu)}
`);

  const svg = (tag, attrs, parent) => { const n = document.createElementNS(SVGNS, tag); Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (parent) parent.appendChild(n); return n; };

  /* ---------- blocks: hundreds, tens and ones ----------
     cfg: target, start {h,t,o}, cols ['h','t','o'], max, trade (true|'up'|'down'),
          exact {h,t,o} (the form that must be shown), hideNum, hideSum, static */
  S.widget('blocks', (host, cfg, ctx) => {
    const cols = cfg.cols || ['h', 't', 'o'];
    const max = Object.assign({ h: 9, t: 9, o: 9 }, cfg.trade ? { t: 19, o: 19 } : {}, cfg.max || {});
    const c = Object.assign({ h: 0, t: 0, o: 0 }, cfg.start || {});
    const live = !cfg.static;
    const w = el('div', 'nw bk');
    w.innerHTML = `<svg class="bk-svg" viewBox="0 0 340 180" role="img"></svg>
      ${live ? `<div class="bk-ctl" style="grid-template-columns:repeat(${cols.length},minmax(0,1fr))">${cols.map((k) => `<div class="bk-col"><div class="nw-ctl"><button class="nw-step" type="button" data-k="${k}" data-d="-1" aria-label="Take away one ${NAME[k][0]}">−</button><b class="bk-n" data-n="${k}"></b><button class="nw-step" type="button" data-k="${k}" data-d="1" aria-label="Add one ${NAME[k][0]}">+</button></div></div>`).join('')}</div>` : ''}
      ${live && cfg.trade ? '<div class="bk-trade"></div>' : ''}
      ${cfg.hideSum ? '' : '<div class="nw-line bk-sum" aria-live="polite"></div>'}
      ${live ? '<div class="nw-note"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), sum = w.querySelector('.bk-sum'), note = w.querySelector('.nw-note'), trade = w.querySelector('.bk-trade');
    const value = () => c.h * 100 + c.t * 10 + c.o;
    let lastAdded = null, touched = false;

    function layout(k, n, colW) {
      // returns [{x,y,w,h,kind}] relative to the column, plus height
      const out = []; let hgt = 0;
      if (k === 'h') { const s = 32, g = 5, per = Math.max(1, Math.floor((colW - 4) / (s + g))); for (let i = 0; i < n; i++) { const r = Math.floor(i / per), q = i % per; out.push({ x: q * (s + g), y: r * (s + g), w: s, h: s }); } hgt = Math.ceil(n / per) * (s + g); out.rowW = Math.min(n, per) * (s + g) - g; }
      if (k === 't') { const wd = 12, ht = 64, g = 4, per = Math.min(10, Math.max(1, Math.floor((colW - 4) / (wd + g)))); for (let i = 0; i < n; i++) { const r = Math.floor(i / per), q = i % per; out.push({ x: q * (wd + g), y: r * (ht + 8), w: wd, h: ht }); } hgt = Math.ceil(n / per) * (ht + 8); out.rowW = Math.min(n, per) * (wd + g) - g; }
      if (k === 'o') { const s = 14, g = 4, per = 5; for (let i = 0; i < n; i++) { const frame = Math.floor(i / 10), j = i % 10, r = frame * 2 + Math.floor(j / per), q = j % per; out.push({ x: q * (s + g), y: r * (s + g) + frame * 8, w: s, h: s }); } hgt = Math.ceil(n / per) * (s + g) + Math.floor(Math.max(0, n - 1) / 10) * 8; out.rowW = Math.min(n, per) * (s + g) - g; }
      out.hgt = hgt; return out;
    }
    function paint() {
      const colW = 340 / cols.length;
      const lays = cols.map((k) => layout(k, c[k], colW));
      const H = Math.max(150, 30 + Math.max(...lays.map((l) => l.hgt)) + 10);
      sv.setAttribute('viewBox', `0 0 340 ${H}`);
      sv.innerHTML = '';
      cols.forEach((k, i) => {
        const x0 = i * colW;
        if (i) svg('line', { class: 'sep', x1: x0, y1: 4, x2: x0, y2: H - 4 }, sv);
        svg('text', { class: 'hd', x: x0 + colW / 2, y: 16 }, sv).textContent = cap(NAME[k][1]);
        const L = lays[i], off = x0 + (colW - Math.max(0, L.rowW)) / 2;
        L.forEach((b, n) => {
          const g = svg('g', { class: lastAdded === k && n === c[k] - 1 && !S.reducedMotion() ? 'new' : '' }, sv);
          svg('rect', { class: 'blk', x: off + b.x, y: 30 + b.y, width: b.w, height: b.h, rx: k === 'o' ? 2.5 : 1.5 }, g);
          if (k === 'h') for (let q = 1; q < 10; q++) { const a = b.w * q / 10; svg('line', { class: 'grid', x1: off + b.x + a, y1: 30 + b.y, x2: off + b.x + a, y2: 30 + b.y + b.h }, g); svg('line', { class: 'grid', x1: off + b.x, y1: 30 + b.y + a, x2: off + b.x + b.w, y2: 30 + b.y + a }, g); }
          if (k === 't') for (let q = 1; q < 10; q++) { const a = b.h * q / 10; svg('line', { class: 'grid', x1: off + b.x, y1: 30 + b.y + a, x2: off + b.x + b.w, y2: 30 + b.y + a }, g); }
        });
      });
      const parts = cols.map((k) => `${c[k]} ${nm(k, c[k])}`);
      const words = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
      sv.setAttribute('aria-label', words);
      if (sum) sum.innerHTML = cfg.hideNum ? words : `${words}<b>${value()}</b>`;
      w.querySelectorAll('[data-n]').forEach((b) => { b.textContent = c[b.dataset.n]; });
      w.querySelectorAll('[data-d]').forEach((b) => { const k = b.dataset.k; b.disabled = +b.dataset.d < 0 ? c[k] <= 0 : c[k] >= max[k]; });
      if (trade) {
        const can = [];
        const up = cfg.trade === true || cfg.trade === 'up', down = cfg.trade === true || cfg.trade === 'down';
        if (cols.includes('o') && cols.includes('t')) { if (up) can.push(['o', 't', 'Swap 10 ones for 1 ten', c.o >= 10]); if (down) can.push(['t', 'o', 'Swap 1 ten for 10 ones', c.t >= 1 && c.o + 10 <= max.o]); }
        if (cols.includes('t') && cols.includes('h')) { if (up) can.push(['t', 'h', 'Swap 10 tens for 1 hundred', c.t >= 10]); if (down) can.push(['h', 't', 'Swap 1 hundred for 10 tens', c.h >= 1 && c.t + 10 <= max.t]); }
        trade.innerHTML = can.map(([a, b, label, ok]) => `<button type="button" data-from="${a}" data-to="${b}" ${ok ? '' : 'disabled'}>${label}</button>`).join('');
      }
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-d]');
        if (b) {
          const k = b.dataset.k, d = +b.dataset.d, before = value();
          c[k] = S.clamp(c[k] + d, 0, max[k]); lastAdded = d > 0 ? k : null; touched = true;
          S.sfx('tap');
          if (note) { note.classList.remove('bad'); note.textContent = `${d > 0 ? 'Added' : 'Took away'} 1 ${NAME[k][0]}: ${before} becomes ${value()}, ${VAL[k]} ${d > 0 ? 'more' : 'less'}.`; }
          paint(); ctx.changed(); return;
        }
        const t = ev.target.closest('[data-from]');
        if (t) {
          const a = t.dataset.from, z = t.dataset.to, upSwap = VAL[z] > VAL[a];
          if (upSwap) { c[a] -= 10; c[z] += 1; } else { c[a] -= 1; c[z] += 10; }
          lastAdded = null; touched = true; S.sfx('tap');
          if (note) { note.classList.remove('bad'); note.textContent = upSwap ? `10 ${NAME[a][1]} became 1 ${NAME[z][0]}. The number is still ${value()}.` : `1 ${NAME[a][0]} became 10 ${NAME[z][1]}. The number is still ${value()}.`; }
          paint(); ctx.changed();
        }
      });
    }
    paint();
    const target = cfg.target;
    return {
      speak: () => (cfg.hideNum ? '' : ''),
      ready: () => touched || value() > 0,
      check() {
        const v = value();
        if (cfg.exact) {
          const ok = cols.every((k) => c[k] === (cfg.exact[k] || 0));
          if (ok) return { ok };
          if (target != null && v !== target) return { ok: false, msg: `That makes ${v}. You need ${target}.` };
          return { ok: false, msg: cfg.exactMsg || 'That is the right number. Now swap, so that no place has more than 9.' };
        }
        if (v === target) return { ok: true };
        const d = digits(target);
        const k = cols.find((q) => c[q] !== d[q]);
        return { ok: false, msg: k ? `Count the ${NAME[k][1]}. ${target} has ${d[k]} ${nm(k, d[k])}; you have ${c[k]}.` : `That makes ${v}. You need ${target}.` };
      },
      retry() {},
      reveal() { const d = cfg.exact || digits(target); cols.forEach((k) => { c[k] = d[k] || 0; }); lastAdded = null; paint(); },
    };
  });

  /* ---------- pv: a place value chart ----------
     cfg: n (or rows: [n, n, ...] to line numbers up), cols, hl ('h'|'t'|'o' or a list),
          values (show what each digit is worth), hideDigits */
  S.widget('pv', (host, cfg) => {
    const rows = cfg.rows || [cfg.n];
    const top = Math.max(...rows);
    const cols = cfg.cols || (top >= 100 ? ['h', 't', 'o'] : ['t', 'o']);
    const hl = [].concat(cfg.hl || []);
    const box = el('div', 'pv');
    box.style.gridTemplateColumns = `repeat(${cols.length},minmax(0,1fr))`;
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', rows.map((n) => { const d = digits(n); return cols.map((k) => `${d[k]} ${nm(k, d[k])}`).join(', '); }).join('; then '));
    let h = cols.map((k, i) => `<div class="ph c${i} ${hl.includes(k) ? 'hl' : ''}">${cap(NAME[k][1])}</div>`).join('');
    rows.forEach((n) => { const d = digits(n); h += cols.map((k, i) => `<div class="pd c${i} ${hl.includes(k) ? 'hl' : ''}${rows.length > 1 ? ' sm' : ''}">${cfg.hideDigits ? '' : d[k]}</div>`).join(''); });
    if (cfg.values && rows.length === 1) { const d = digits(rows[0]); h += cols.map((k, i) => `<div class="pval c${i}">${d[k] * VAL[k]}</div>`).join(''); }
    box.innerHTML = h;
    const w = el('div', 'nw'); w.appendChild(box); host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- numline: a number line ----------
     cfg: from, to, step (gap between ticks), major (label every), target, start, tol,
          hops [10, 100] (hop buttons), back (also hop backwards),
          jumps { from, by, count } (arcs, for a pattern), marks [values], hideMarks (no labels on marks) */
  S.widget('numline', (host, cfg, ctx) => {
    const from = cfg.from == null ? 0 : cfg.from, to = cfg.to == null ? 100 : cfg.to;
    const step = cfg.step || 10, major = cfg.major || step * 5;
    const hopMode = !!cfg.hops;
    const placeMode = !hopMode && cfg.target != null && !ctx.figure && !ctx.free;
    const freeMode = !hopMode && !placeMode && !cfg.static;
    let v = cfg.start != null ? cfg.start : placeMode ? null : freeMode ? from : null;
    const hops = [];
    const X = (val) => 22 + ((val - from) / (to - from)) * 296;
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="nl-svg ${cfg.static || hopMode ? 'static' : ''}" viewBox="0 0 340 112" role="img"></svg>
      ${hopMode ? `<div class="nl-hops">${cfg.back ? cfg.hops.slice().reverse().map((h) => `<button type="button" class="back" data-hop="${-h}">−${h}</button>`).join('') : ''}${cfg.hops.map((h) => `<button type="button" data-hop="${h}">+${h}</button>`).join('')}</div>` : ''}
      ${placeMode || freeMode ? '<div class="nw-ctl nw-arrows"><button class="nw-step" type="button" data-mv="-1" aria-label="Move left">‹</button><span class="small">Tap the line, or use the arrows</span><button class="nw-step" type="button" data-mv="1" aria-label="Move right">›</button></div>' : ''}
      ${cfg.static ? '' : '<div class="nw-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), note = w.querySelector('.nw-note');
    let revealed = false;
    function paint(mark) {
      sv.innerHTML = '';
      const Y = 74;
      svg('line', { class: 'axis', x1: 12, y1: Y, x2: 328, y2: Y }, sv);
      for (let val = from; val <= to + 1e-9; val += step) {
        const isMajor = Math.abs((val - from) % major) < 1e-9 || Math.abs(val % major) < 1e-9;
        svg('line', { class: `tick ${isMajor ? 'major' : ''}`, x1: X(val), y1: Y - (isMajor ? 9 : 5), x2: X(val), y2: Y + (isMajor ? 9 : 5) }, sv);
        if (isMajor && !(cfg.hideLabels || []).includes(val)) svg('text', { x: X(val), y: Y + 26 }, sv).textContent = val;
      }
      if (cfg.jumps) {
        const j = cfg.jumps;
        for (let k = 0; k < j.count; k++) {
          const a = X(j.from + k * j.by), b = X(j.from + (k + 1) * j.by), mid = (a + b) / 2, top = Y - 26;
          svg('path', { class: 'arc', d: `M${a} ${Y - 4} Q${mid} ${top - 10} ${b} ${Y - 4}` }, sv);
          svg('text', { class: 'arc-t', x: mid, y: top - 10 }, sv).textContent = `${j.by > 0 ? '+' : '−'}${Math.abs(j.by)}`;
        }
      }
      (cfg.marks || []).forEach((m) => { svg('circle', { class: 'mark', cx: X(m), cy: Y, r: 5.5 }, sv); if (!cfg.hideMarks) svg('text', { class: 'mark-t', x: X(m), y: Y - 14 }, sv).textContent = m; });
      hops.slice(-6).forEach(([a, b]) => {
        const xa = X(a), xb = X(b), mid = (xa + xb) / 2;
        svg('path', { class: 'arc', d: `M${xa} ${Y - 4} Q${mid} ${Y - 40} ${xb} ${Y - 4}` }, sv);
      });
      if (v != null) {
        const x = X(v);
        svg('line', { class: 'pinline', x1: x, y1: Y - 30, x2: x, y2: Y }, sv);
        svg('circle', { class: `pin ${mark === 'ok' ? 'right' : ''}`, cx: x, cy: Y - 32, r: 7 }, sv);
        if (!placeMode || revealed || mark) {
          const t = String(v), bw = 12 + t.length * 9;
          svg('rect', { class: 'bubble', x: S.clamp(x - bw / 2, 2, 338 - bw), y: 6, width: bw, height: 22, rx: 6 }, sv);
          svg('text', { class: 'bubble-t', x: S.clamp(x, 2 + bw / 2, 338 - bw / 2), y: 22 }, sv).textContent = t;
        }
      }
      sv.setAttribute('aria-label', `A number line from ${from} to ${to}${v != null && !placeMode ? `, the marker is on ${v}` : ''}`);
    }
    const snap = (val) => S.clamp(Math.round((val - from) / step) * step + from, from, to);
    if (placeMode || freeMode) {
      let down = false;
      const toVal = (ev) => { const r = sv.getBoundingClientRect(); const x = ((ev.clientX - r.left) / r.width) * 340; return snap(from + ((x - 22) / 296) * (to - from)); };
      sv.addEventListener('pointerdown', (ev) => { down = true; sv.setPointerCapture && sv.setPointerCapture(ev.pointerId); v = toVal(ev); S.sfx('tap'); paint(); say(); ctx.changed(); });
      sv.addEventListener('pointermove', (ev) => { if (!down) return; const nv = toVal(ev); if (nv !== v) { v = nv; paint(); say(); } });
      sv.addEventListener('pointerup', () => { down = false; ctx.changed(); });
      sv.addEventListener('pointercancel', () => { down = false; });
      w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-mv]'); if (!b) return; v = snap((v == null ? from + (to - from) / 2 : v) + (+b.dataset.mv) * step); S.sfx('tap'); paint(); say(); ctx.changed(); });
    }
    if (hopMode) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-hop]'); if (!b) return;
        const d = +b.dataset.hop, nv = v + d;
        if (nv < from || nv > to) { if (note) { note.textContent = `That hop goes off the line.`; note.classList.add('bad'); } return; }
        hops.push([v, nv]); v = nv; S.sfx('tap'); paint();
        if (note) { note.classList.remove('bad'); note.textContent = `Hop ${d > 0 ? '+' : '−'}${Math.abs(d)}: now on ${v}.`; }
        ctx.changed();
      });
    }
    function say() { if (!note) return; note.classList.remove('bad'); note.textContent = placeMode ? 'Marker down. Press Check when it is where you want it.' : `The marker is on ${v}.`; }
    paint();
    if (note && hopMode) note.textContent = `Start on ${v}.`;
    return {
      ready: () => v != null && (!hopMode || hops.length > 0),
      check() {
        const ok = v != null && Math.abs(v - cfg.target) <= (cfg.tol || 0);
        paint(ok ? 'ok' : 'no');
        if (ok) return { ok };
        if (hopMode) { const diff = cfg.target - v; return { ok: false, msg: `You are on ${v}. You need ${cfg.target}, which is ${Math.abs(diff)} ${diff > 0 ? 'more' : 'less'}.` }; }
        return { ok: false, msg: `Your marker is on ${v}. ${cfg.target} is further ${v < cfg.target ? 'right' : 'left'}.` };
      },
      retry() { paint(); },
      reveal() { revealed = true; if (hopMode) { hops.length = 0; hops.push([cfg.start, cfg.target]); } v = cfg.target; paint('ok'); },
    };
  });

  /* ---------- addcol: a column sum ----------
     cfg: a, b, op ('+' or '−'). Answer digits are typed on a keypad, ones first.
     Adding: tap the small box above a column to carry 1. Taking away: tap a top digit to regroup it. */
  S.widget('addcol', (host, cfg, ctx) => {
    const a = cfg.a, b = cfg.b, add = cfg.op !== '−';
    const ans = add ? a + b : a - b;
    const width = Math.max(String(a).length, String(b).length, String(ans).length);
    const keys = ['h', 't', 'o'].slice(3 - Math.min(3, width));
    if (width === 4) keys.unshift('th');
    const dA = String(a).padStart(width, ' ').split(''), dB = String(b).padStart(width, ' ').split('');
    const want = String(ans).padStart(width, ' ').split('');
    const cells = new Array(width).fill('');
    const live = !cfg.static;
    let cur = width - 1;
    const carry = new Array(width).fill(false);       // adding: carry into column i
    const cut = new Array(width).fill(false);         // taking away: column i gave 1 to the next
    const head = { th: 'Th', h: 'H', t: 'T', o: 'O' };
    const w = el('div', 'ac');
    w.innerHTML = `<div class="ac-grid" style="grid-template-columns:34px repeat(${width},52px)"></div>
      ${live ? `<div class="q-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => `<button type="button" data-d="${d}">${d}</button>`).join('')}</div><div class="nw-ctl"><button class="btn small" type="button" data-del>Rub out</button></div>` : ''}
      <div class="nw-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const grid = w.querySelector('.ac-grid'), note = w.querySelector('.nw-note');
    const topVal = (i) => { const base = +dA[i] || 0; let v = base; if (cut[i]) v -= 1; if (i > 0 && cut[i - 1]) v += 10; return v; };
    const placeName = (i, one) => (one ? ['thousand', 'hundred', 'ten', 'one'] : ['thousands', 'hundreds', 'tens', 'ones'])[4 - width + i];
    function paint(marks) {
      let h = '<span></span>' + keys.map((k) => `<span class="h">${head[k]}</span>`).join('');
      if (add) h += '<span></span>' + dA.map((_, i) => {
        if (i === width - 1) return '<span></span>';
        if (live) return `<button type="button" class="ac-carry ${carry[i] ? 'on' : ''}" data-carry="${i}" aria-label="Carry 1 into the ${placeName(i)} column">${carry[i] ? '1' : ''}</button>`;
        return carry[i] ? '<span class="ac-carry on">1</span>' : '<span></span>';
      }).join('');
      h += '<span></span>' + dA.map((d, i) => {
        if (add || !live || d === ' ') return `<span>${d === ' ' ? '' : d}</span>`;
        const can = i < width - 1 && topVal(i) > 0 && !cut[i];
        const changed = cut[i] || (i > 0 && cut[i - 1]);
        return `<button type="button" class="ac-top ${can ? 'can' : ''} ${changed ? 'cut' : ''}" data-top="${i}" aria-label="${d}${can ? ', tap to regroup' : ''}">${d}${changed ? `<span class="was">${topVal(i)}</span>` : ''}</button>`;
      }).join('');
      h += `<span class="op">${add ? '+' : '−'}</span>` + dB.map((d) => `<span>${d === ' ' ? '' : d}</span>`).join('');
      h += '<span class="ac-rule"></span>';
      h += '<span></span>' + cells.map((d, i) => `<button type="button" class="ac-cell ${i === cur && live ? 'cur' : ''} ${marks ? marks[i] : ''}" data-cell="${i}" aria-label="Answer, ${placeName(i)} column">${d}</button>`).join('');
      grid.innerHTML = h;
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        const pad = ev.target.closest('[data-d]'); const cell = ev.target.closest('[data-cell]'); const ca = ev.target.closest('[data-carry]'); const tp = ev.target.closest('[data-top]'); const del = ev.target.closest('[data-del]');
        if (pad && cur >= 0) { cells[cur] = pad.dataset.d; S.sfx('tap'); if (cur > 0) cur -= 1; paint(); ctx.changed(); return; }
        if (del) { const k = cells[cur] ? cur : Math.min(width - 1, cur + 1); cells[k] = ''; cur = k; paint(); ctx.changed(); return; }
        if (cell) { cur = +cell.dataset.cell; paint(); return; }
        if (ca) { const i = +ca.dataset.carry; carry[i] = !carry[i]; S.sfx('tap'); paint(); note.textContent = carry[i] ? `You carried 1 into the ${placeName(i)} column.` : ''; return; }
        if (tp) { const i = +tp.dataset.top; if (i < width - 1 && topVal(i) > 0 && !cut[i]) { cut[i] = true; S.sfx('tap'); paint(); note.textContent = `1 ${placeName(i, true)} became 10 ${placeName(i + 1)}.`; } }
      });
    }
    const onKey = (ev) => { if (!host.isConnected) { document.removeEventListener('keydown', onKey); return; } if (/^\d$/.test(ev.key) && live && !w.closest('.locked')) { const b = w.querySelector(`[data-d="${ev.key}"]`); if (b) b.click(); } };
    document.addEventListener('keydown', onKey);
    paint();
    // the column the child should look at, as a sentence
    function columnMsg(i) {
      const place = ['thousands', 'hundreds', 'tens', 'ones'][4 - width + i];
      const x = +dA[i] || 0, y = +dB[i] || 0;
      if (add) {
        const inC = i + 1 < width && Math.floor(((+dA.slice(i + 1).join('') || 0) + (+dB.slice(i + 1).join('') || 0)) / Math.pow(10, width - 1 - i)) > 0 ? 1 : 0;
        const s = x + y + inC;
        return `Look at the ${place}: ${x} + ${y}${inC ? ' + 1 carried' : ''} = ${s}.${s >= 10 ? ` Write ${s % 10} and carry 1 to the next column.` : ''}`;
      }
      const lowA = +dA.slice(i + 1).join('') || 0, lowB = +dB.slice(i + 1).join('') || 0;
      const lent = i + 1 < width && lowA < lowB ? 1 : 0;
      const top = x - lent;
      if (top < y) return `Look at the ${place}: ${top} take away ${y} cannot be done. Regroup 1 from the column on the left: ${top + 10} − ${y} = ${top + 10 - y}.`;
      return `Look at the ${place}: ${top} − ${y} = ${top - y}.${lent ? ' Remember this column gave 1 away.' : ''}`;
    }
    return {
      ready: () => cells.every((d, i) => d !== '' || want[i] === ' '),
      check() {
        const marks = cells.map((d, i) => ((want[i] === ' ' ? d === '' || d === '0' : d === want[i]) ? 'right' : 'wrong'));
        paint(marks);
        const bad = marks.lastIndexOf('wrong');
        return { ok: bad === -1, msg: bad === -1 ? '' : columnMsg(bad) };
      },
      retry() { cells.forEach((d, i) => { if (!(want[i] === ' ' ? d === '' : d === want[i])) cells[i] = ''; }); const k = cells.lastIndexOf(''); cur = k === -1 ? 0 : k; paint(); },
      reveal() {
        want.forEach((d, i) => { cells[i] = d === ' ' ? '' : d; });
        if (add) { let c = 0; for (let i = width - 1; i > 0; i--) { const s = (+dA[i] || 0) + (+dB[i] || 0) + c; c = s >= 10 ? 1 : 0; carry[i - 1] = !!c; } }
        else { for (let i = width - 1; i > 0; i--) { if (topVal(i) < (+dB[i] || 0)) cut[i - 1] = true; } }
        cur = -1; paint(cells.map(() => 'right'));
      },
      destroy() { document.removeEventListener('keydown', onKey); },
    };
  });

  /* ---------- bar: a bar model ----------
     cfg: kind 'part' | 'compare'
       part:    parts [{ v, w, label? }], total ('?' or a number), unknown index (optional)
       compare: bars [{ name, v, w }], diff (label for the difference, '?' or a number) */
  S.widget('bar', (host, cfg) => {
    const box = el('div', 'nw');
    const W = 340, left = cfg.kind === 'compare' ? 70 : 14, right = 326;
    const labelled = cfg.kind !== 'compare' && cfg.parts.some((p) => p.label);
    const n = svg('svg', { class: 'bar-svg', viewBox: `0 0 ${W} ${cfg.kind === 'compare' ? 134 : labelled ? 120 : 98}`, role: 'img' });
    box.appendChild(n); host.appendChild(box);
    if (cfg.kind === 'compare') {
      const maxW = Math.max(...cfg.bars.map((b) => b.w));
      const sc = (right - left) / maxW;
      cfg.bars.forEach((b, i) => {
        const y = 22 + i * 52;
        svg('text', { class: 'lab', x: 4, y: y + 17 }, n).textContent = b.name;
        svg('rect', { class: `bar ${i ? 'b2' : ''} ${b.v === '?' ? 'unk' : ''}`, x: left, y, width: b.w * sc, height: 34, rx: 4 }, n);
        svg('text', { class: b.v === '?' ? 'q' : '', x: left + (b.w * sc) / 2, y: y + 17 }, n).textContent = b.v;
      });
      if (cfg.diff != null) {
        const short = Math.min(...cfg.bars.map((b) => b.w)) * sc + left, long = maxW * sc + left;
        const y = 22 + 52 * (cfg.bars.findIndex((b) => b.w === Math.min(...cfg.bars.map((q) => q.w)))) + 17;
        svg('rect', { class: 'bar unk', x: short, y: y - 17, width: long - short, height: 34, rx: 4 }, n);
        svg('text', { class: String(cfg.diff) === '?' ? 'q' : '', x: (short + long) / 2, y }, n).textContent = cfg.diff;
      }
      n.setAttribute('aria-label', cfg.bars.map((b) => `${b.name}: ${b.v === '?' ? 'unknown' : b.v}`).join(', '));
    } else {
      const sum = cfg.parts.reduce((s, p) => s + p.w, 0), sc = (right - left) / sum;
      let x = left;
      const y = 50;
      cfg.parts.forEach((p) => {
        const wd = p.w * sc;
        svg('rect', { class: `bar ${p.v === '?' ? 'unk' : ''}`, x, y, width: wd, height: 38, rx: 3 }, n);
        svg('text', { class: p.v === '?' ? 'q' : '', x: x + wd / 2, y: y + 19 }, n).textContent = p.v;
        if (p.label) svg('text', { class: 'lab', x: x + 4, y: y + 52, 'text-anchor': 'start' }, n).textContent = p.label;
        x += wd;
      });
      svg('path', { class: 'brace', d: `M${left} 40 Q${left} 30 ${left + 10} 30 L${(left + right) / 2 - 10} 30 Q${(left + right) / 2} 30 ${(left + right) / 2} 20 Q${(left + right) / 2} 30 ${(left + right) / 2 + 10} 30 L${right - 10} 30 Q${right} 30 ${right} 40` }, n);
      svg('text', { class: String(cfg.total) === '?' ? 'q' : '', x: (left + right) / 2, y: 10 }, n).textContent = cfg.total;
      n.setAttribute('aria-label', `A bar of ${cfg.total === '?' ? 'an unknown total' : cfg.total}, in parts: ${cfg.parts.map((p) => (p.v === '?' ? 'unknown' : p.v)).join(' and ')}`);
    }
    return { ready: () => true, check: () => ({ ok: true }) };
  });
})();
