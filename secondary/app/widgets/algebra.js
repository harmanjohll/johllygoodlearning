/* =========================================================
   Secondary Studio: interactives for algebra (Sec 1)
   tiles     algebra tiles: like terms, zero pairs, building an expression
   balance   a pan balance for a linear equation: do the same to both sides
   areagrid  a(kx + b) as rows of tiles: expanding and factorising
   sticks    matchstick patterns, pattern by pattern (the nth term)
   subst     choose values for the letters and watch the working
   Helpers on Studio.alg: it (italic letters), parse, collect, fmt.
   Each follows the contract in AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const MINUS = '−';

  /** Italicise the letters in a piece of algebra, leaving tags and entities alone. */
  const it = (s) => String(s).replace(/(<[^>]+>|&[a-z]+;)|([a-z])/g, (all, tag, ch) => tag || `<i>${ch}</i>`);
  /** '2x+3+x−1' to [{c:2,v:'x'},{c:3,v:''},{c:1,v:'x'},{c:−1,v:''}]. Linear terms only. */
  function parse(str) {
    const out = []; const s = String(str).replace(/\s+/g, '').replace(/−/g, '-');
    const re = /([+-]?)(\d*)([a-z]?)/g; let mt;
    while ((mt = re.exec(s)) && mt[0] !== '') {
      const sign = mt[1] === '-' ? -1 : 1, v = mt[3];
      const c = mt[2] === '' ? 1 : +mt[2];
      if (mt[2] === '' && !v) continue;
      out.push({ c: sign * c, v });
    }
    return out;
  }
  /** Collect like terms: letters in order of first appearance, the number last. */
  function collect(list) {
    const order = [], tot = {};
    list.forEach((t) => { if (!(t.v in tot)) { tot[t.v] = 0; if (t.v) order.push(t.v); } tot[t.v] += t.c; });
    const res = order.map((v) => ({ c: tot[v], v })).filter((t) => t.c !== 0);
    if (tot[''] ) res.push({ c: tot[''], v: '' });
    return res;
  }
  /** Write a list of terms as it would be written by hand, with a true minus sign. */
  function fmt(list, keepZero) {
    const ts = keepZero ? list : list.filter((t) => t.c !== 0);
    if (!ts.length) return '0';
    return ts.map((t, k) => {
      const a = Math.abs(t.c), body = t.v ? (a === 1 ? '' : a) + t.v : String(a);
      if (k === 0) return (t.c < 0 ? MINUS : '') + body;
      return (t.c < 0 ? ` ${MINUS} ` : ' + ') + body;
    }).join('');
  }
  /** A chain of equal expressions that breaks only before an equals sign. */
  const chain = (str) => String(str).split(' = ').map((q, k) => `<span class="al-nb">${k ? '= ' : ''}${it(q)}</span>`).join(' ');
  const counts = (list) => { const o = {}; collect(list).forEach((t) => { o[t.v] = t.c; }); return o; };
  const same = (a, b) => { const x = counts(a), y = counts(b); const keys = new Set([...Object.keys(x), ...Object.keys(y)]); return [...keys].every((k) => (x[k] || 0) === (y[k] || 0)); };
  S.alg = { it, chain, parse, collect, fmt, same, MINUS };

  S.css('algebra', `
.al-line{font:500 20px var(--math);text-align:center;min-height:30px;line-height:1.45}
.al-line i{font-style:italic}
.al-nb{white-space:nowrap}
.al-board{display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;align-items:flex-end;min-height:60px;width:100%;padding:6px 0}
.al-grp{display:flex;gap:4px;align-items:flex-end;flex-wrap:wrap;justify-content:center}
.al-rows{display:grid;gap:8px;width:100%;justify-items:center}
.al-row{display:flex;gap:4px;align-items:flex-end;flex-wrap:wrap;justify-content:center;min-height:24px}
.al-t{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:26px;border-radius:4px;font:italic 500 15px var(--math);color:var(--on);background:var(--subj);border:1.6px solid var(--subj);transition:opacity .25s}
.al-t.x{height:50px}
.al-t.y{height:34px;background:var(--ink2);border-color:var(--ink2);color:var(--bg)}
.al-t.n{height:24px;width:24px;background:var(--shu);border-color:var(--shu)}
.al-t.neg{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--subj) 22%,var(--paper)) 0 4px,var(--paper) 4px 8px);color:var(--subj);border-style:dashed}
.al-t.y.neg{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink2) 20%,var(--paper)) 0 4px,var(--paper) 4px 8px);color:var(--ink);border-color:var(--ink2)}
.al-t.n.neg{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--shu) 22%,var(--paper)) 0 4px,var(--paper) 4px 8px);border-color:var(--shu)}
.al-t.zero{opacity:.32}
.al-t.zero::after{content:"";position:absolute;left:-3px;right:-3px;top:50%;border-top:2px solid var(--ink)}
.al-key{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:center;font-size:13.5px;color:var(--ink2);align-items:center}
.al-key span{display:inline-flex;align-items:center;gap:6px}
.al-key .al-t{transform:scale(.7);transform-origin:center}
.al-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.al-b{appearance:none;min-height:44px;min-width:56px;padding:0 12px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);font:500 16px var(--math);cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.al-b i{font-style:italic}
.al-b.txt{font:500 15px var(--text)}
.al-b:disabled{opacity:.35;cursor:default}
.al-b[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.al-hist{list-style:none;margin:0;padding:0;display:grid;gap:4px;font:400 16px var(--math);color:var(--ink2);text-align:center}
.al-hist i{font-style:italic}
.al-hist b{font:500 13.5px var(--text);color:var(--ink3);margin-right:6px}
.bl-svg{width:100%;max-width:440px;height:auto;touch-action:manipulation}
.bl-svg .beam{stroke:var(--ink);stroke-width:5;stroke-linecap:round}
.bl-svg .post{stroke:var(--ink3);stroke-width:4;stroke-linecap:round}
.bl-svg .base{fill:var(--ink3)}
.bl-svg .str{stroke:var(--ink3);stroke-width:1.2}
.bl-svg .pan{stroke:var(--ink2);stroke-width:3;fill:none;stroke-linecap:round}
.bl-svg .bx rect:not(.hit){fill:var(--subj)}
.bl-svg .bx text,.bl-svg .wt text{font:italic 500 15px var(--math);fill:var(--on);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.bl-svg .wt text{font:500 11px var(--mono)}
.bl-svg .wt circle:not(.hit){fill:var(--shu)}
.bl-svg .hit{fill:transparent;cursor:pointer}
.bl-svg g[role=button]:focus{outline:none}
.bl-svg g[role=button]:focus-visible rect,.bl-svg g[role=button]:focus-visible circle:not(.hit){stroke:var(--ink);stroke-width:2.5}
.ag-svg{width:100%;max-width:420px;height:auto}
.ag-svg .xb{fill:var(--subj)}
.ag-svg .un{fill:var(--shu)}
.ag-svg .reg{fill:none;stroke-width:1.6;stroke-dasharray:5 4}
.ag-svg .reg.a{stroke:var(--subj)}.ag-svg .reg.b{stroke:var(--shu)}
.ag-svg text{font:500 14px var(--math);fill:var(--ink2);text-anchor:middle;dominant-baseline:central}
.ag-svg text i,.ag-svg tspan.v{font-style:italic}
.ag-svg .in{fill:var(--on);font-size:13px}
.ag-svg .brace{fill:none;stroke:var(--ink3);stroke-width:1.3}
.mstk-svg{width:100%;max-width:460px;height:auto}
.mstk-svg .st{stroke:var(--ink3);stroke-width:4.2;stroke-linecap:round}
.mstk-svg .st.g0{stroke:var(--ink)}
.mstk-svg .st.g1{stroke:var(--subj)}
.mstk-svg .st.g2{stroke:color-mix(in srgb,var(--subj) 55%,var(--paper))}
.mstk-svg .hd{fill:var(--shu)}
.mstk-tab{border-collapse:collapse;font:500 15px var(--mono);color:var(--ink)}
.mstk-tab th{font:500 13px var(--text);color:var(--ink2);text-align:left;padding:4px 10px 4px 0}
.mstk-tab td{min-width:30px;text-align:center;padding:4px 4px;border-left:1px solid var(--line)}
.mstk-tab td.now{color:var(--subj);font-weight:700}
.sb-tab{border-collapse:collapse;width:100%;max-width:420px;font-size:15.5px}
.sb-tab td{padding:7px 6px;border-bottom:1px solid var(--line);vertical-align:baseline}
.sb-tab td:last-child{text-align:right;font:500 18px var(--math);white-space:nowrap}
.sb-tab td i,.sb-lines i{font-style:italic}
.sb-tab tr:last-child td{border-bottom:none}
.sb-lines{display:grid;gap:6px;font:500 19px var(--math);text-align:center}
.sb-var{display:flex;align-items:center;gap:10px}
.sb-var .al-line{min-width:92px}
`);

  /* A round stepper pair around a label, from number.js's helpers. */
  function stepper(show, label, lo, hi, val, onSet) {
    const box = el('div', 'nw-ctl sb-var');
    box.innerHTML = `<button class="nw-step" type="button" data-d="-1" aria-label="Decrease ${label}">${MINUS}</button><span class="al-line" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Increase ${label}">+</button>`;
    const out = box.querySelector('.al-line');
    const set = (v) => { val = S.clamp(v, lo, hi); out.innerHTML = show(val); box.querySelector('[data-d="-1"]').disabled = val <= lo; box.querySelector('[data-d="1"]').disabled = val >= hi; };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b) return; set(val + (+b.dataset.d)); onSet(val); });
    set(val);
    return { box, get: () => val, set };
  }

  /* ---------- tiles: algebra tiles ---------- */
  // cfg.expr: the expression as written ('2x+3+x−1'). cfg.grouped: start grouped. cfg.noGroup: no toggle.
  // cfg.build: he adds tiles himself; cfg.start (what is there at first), cfg.target, cfg.letters (default ['x']).
  S.widget('tiles', (host, cfg, ctx) => {
    const letters = cfg.letters || ['x'];
    let terms = parse(cfg.build ? (cfg.start || '') : cfg.expr);
    let grouped = !!cfg.grouped || !!cfg.build, moved = false, last = '';
    const target = cfg.target ? parse(cfg.target) : null;
    const w = el('div', 'nw');
    const keyLetters = cfg.build ? letters : [...new Set(terms.map((t) => t.v).filter(Boolean))];
    const hasNeg = cfg.build || terms.some((t) => t.c < 0);
    w.innerHTML = `<div class="al-key">${keyLetters.map((v) => `<span><i class="al-t ${v}">${v}</i>${it(v)}</span>`).join('')}<span><i class="al-t n"></i>1</span>${hasNeg ? `<span><i class="al-t n neg"></i>${MINUS}1, and so on</span>` : ''}</div><div class="al-board" role="img"></div><div class="al-line"></div><div class="nw-note"></div><div class="al-btns"></div>`;
    host.appendChild(w);
    const board = w.querySelector('.al-board'), line = w.querySelector('.al-line'), note = w.querySelector('.nw-note'), btns = w.querySelector('.al-btns');
    const tile = (v, neg, zero) => `<i class="al-t ${v || 'n'}${neg ? ' neg' : ''}${zero ? ' zero' : ''}">${v ? (neg ? MINUS : '') + v : ''}</i>`;
    const kinds = () => { const ks = []; terms.forEach((t) => { if (!ks.includes(t.v)) ks.push(t.v); }); return ks.sort((a, b) => (a === '') - (b === '') || (a < b ? -1 : 1)); };
    function paint(msg, bad) {
      if (!grouped) {
        board.className = 'al-board';
        board.innerHTML = terms.map((t) => `<span class="al-grp">${Array(Math.abs(t.c)).fill(tile(t.v, t.c < 0)).join('')}</span>`).join('');
        line.innerHTML = it(fmt(terms, true));
      } else {
        board.className = 'al-rows';
        let pairs = 0;
        board.innerHTML = kinds().map((v) => {
          const pos = terms.filter((t) => t.v === v && t.c > 0).reduce((a, t) => a + t.c, 0), neg = terms.filter((t) => t.v === v && t.c < 0).reduce((a, t) => a - t.c, 0);
          const z = Math.min(pos, neg); pairs += z;
          return `<div class="al-row">${Array(pos - z).fill(tile(v, false)).join('')}${Array(neg - z).fill(tile(v, true)).join('')}${Array(z).fill(tile(v, false, true) + tile(v, true, true)).join('')}</div>`;
        }).join('') || '<div class="al-row small">No tiles yet</div>';
        const lk = []; kinds().forEach((v) => terms.filter((t) => t.v === v).forEach((t) => lk.push(t)));
        const simp = fmt(collect(terms));
        line.innerHTML = cfg.build ? 'Your tiles: ' + it(simp) : chain(lk.length > 1 && fmt(lk, true) !== simp ? `${fmt(lk, true)} = ${simp}` : simp);
        if (!msg) msg = pairs ? `${pairs === 1 ? 'One pair' : `${pairs} pairs`} of opposite tiles cancel: a tile and its negative make zero.` : '';
      }
      board.setAttribute('aria-label', `Tiles showing ${fmt(cfg.build ? collect(terms) : terms, !cfg.build)}`);
      note.textContent = msg || (cfg.build ? '' : grouped ? 'Like tiles are side by side.' : cfg.noGroup || cfg.static ? '' : 'Tap Group to put like tiles together.');
      note.classList.toggle('bad', !!bad);
    }
    if (cfg.build) {
      const opts = [...letters.flatMap((v) => [[v, 1], [v, -1]]), ['', 1], ['', -1]];
      btns.innerHTML = opts.map(([v, s], k) => `<button type="button" class="al-b" data-k="${k}" aria-label="Add ${s < 0 ? 'negative ' : ''}${v || 'one'}">${s < 0 ? MINUS : '+'}${it(v || '1')}</button>`).join('') + '<button type="button" class="al-b txt" data-undo aria-label="Take back the last tile">Take back</button>';
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || cfg.static) return;
        if (b.hasAttribute('data-undo')) { if (terms.length) terms.pop(); moved = true; paint('Last tile taken back.'); ctx.changed(); return; }
        const [v, s] = opts[+b.dataset.k];
        if (terms.filter((t) => t.v === v).length >= 12) { paint('That is plenty of those tiles. Take some back, or cancel them in pairs.', true); return; }
        const before = terms.filter((t) => t.v === v).reduce((a, t) => a + t.c, 0);
        terms.push({ c: s, v }); moved = true;
        const nm = (s < 0 ? MINUS : '') + (v || '1');
        paint(before && Math.sign(before) !== s ? `You added ${nm}. It cancels one of the opposite tiles.` : `You added ${nm}.`);
        ctx.changed();
      });
    } else if (!cfg.noGroup && !cfg.static) {
      btns.innerHTML = '<button type="button" class="al-b txt" aria-pressed="false">Group like tiles</button>';
      const tb = btns.firstChild;
      tb.addEventListener('click', () => { grouped = !grouped; moved = true; tb.setAttribute('aria-pressed', String(grouped)); tb.textContent = grouped ? 'Spread them out' : 'Group like tiles'; paint(); ctx.changed(); });
      if (grouped) { tb.setAttribute('aria-pressed', 'true'); tb.textContent = 'Spread them out'; }
    }
    paint();
    return {
      ready: () => (cfg.build ? moved : true),
      check() {
        if (cfg.build) { const ok = same(terms, target); return { ok, msg: ok ? '' : `Your tiles make ${fmt(collect(terms))}, not ${fmt(target)}.` }; }
        return { ok: grouped, msg: grouped ? '' : 'Group the like tiles first.' };
      },
      retry() {},
      reveal() {
        if (cfg.build) { moved = true; const have = counts(terms), want = counts(target); new Set([...Object.keys(have), ...Object.keys(want)]).forEach((v) => { const d = (want[v] || 0) - (have[v] || 0); for (let k = 0; k < Math.abs(d); k++) terms.push({ c: Math.sign(d), v }); }); }
        grouped = true; const tb = btns.querySelector('[aria-pressed]'); if (tb) { tb.setAttribute('aria-pressed', 'true'); tb.textContent = 'Spread them out'; }
        paint();
      },
    };
  });

  /* ---------- balance: ax + b = cx + d on a pan balance ---------- */
  // cfg.L = [a, b], cfg.R = [c, d], cfg.x = the solution (a whole number). Every count is a whole number, 0 or more.
  S.widget('balance', (host, cfg, ctx) => {
    const X = cfg.x;
    const start = () => ({ l: { x: cfg.L[0], n: cfg.L[1] }, r: { x: cfg.R[0], n: cfg.R[1] } });
    let st = start(), hist = [], undo = [], ang = 0, raf = 0;
    const W = 340, H = 250, PX = 170, PY = 50, HALF = 104, DROP = 110;
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="bl-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="A pan balance"></svg><div class="al-line" aria-live="polite"></div><div class="nw-note"></div><div class="al-btns" role="group" aria-label="Do the same to both sides"></div><ol class="al-hist"></ol>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), line = w.querySelector('.al-line'), note = w.querySelector('.nw-note'), btns = w.querySelector('.al-btns'), histEl = w.querySelector('.al-hist');
    const weight = (p) => p.x * X + p.n;
    const level = () => weight(st.l) === weight(st.r);
    const side = (p) => fmt([{ c: p.x, v: 'x' }, { c: p.n, v: '' }]);
    const solved = () => level() && ((st.l.x === 1 && !st.l.n && !st.r.x) || (st.r.x === 1 && !st.r.n && !st.l.x));
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    function items(p, cx, py, sideName) {
      // x boxes in rows of four, then weights in rows of six, stacked up from the pan.
      let h = ''; const bw = 24, gap = 3, rowX = 4, rowN = 6, dn = 18;
      let y = py - 3;
      const xs = p.x, ns = p.n;
      for (let k = 0; k < xs; k++) {
        const row = Math.floor(k / rowX), col = k % rowX, inRow = Math.min(rowX, xs - row * rowX);
        const x0 = cx - (inRow * (bw + gap) - gap) / 2 + col * (bw + gap);
        const yy = y - (row + 1) * (bw + gap);
        h += `<g class="bx" data-s="${sideName}" data-k="x" role="button" tabindex="0" aria-label="Take one x off the ${sideName === 'l' ? 'left' : 'right'} pan only"><rect class="hit" x="${x0 - 4}" y="${yy - 4}" width="${bw + 8}" height="${bw + 8}"/><rect x="${x0}" y="${yy}" width="${bw}" height="${bw}" rx="3"/><text x="${x0 + bw / 2}" y="${yy + bw / 2 + 1}">x</text></g>`;
      }
      y -= Math.ceil(xs / rowX) * (bw + gap);
      for (let k = 0; k < ns; k++) {
        const row = Math.floor(k / rowN), col = k % rowN, inRow = Math.min(rowN, ns - row * rowN);
        const x0 = cx - (inRow * (dn + 2) - 2) / 2 + col * (dn + 2) + dn / 2;
        const yy = y - row * (dn + 1) - dn / 2 - 1;
        h += `<g class="wt" data-s="${sideName}" data-k="n" role="button" tabindex="0" aria-label="Take 1 off the ${sideName === 'l' ? 'left' : 'right'} pan only"><circle class="hit" cx="${x0}" cy="${yy}" r="13"/><circle cx="${x0}" cy="${yy}" r="${dn / 2}"/><text x="${x0}" y="${yy + 0.5}">1</text></g>`;
      }
      return h;
    }
    function draw() {
      const a = (ang * Math.PI) / 180, dx = Math.cos(a) * HALF, dy = Math.sin(a) * HALF;
      const lx = PX - dx, ly = PY - dy, rx = PX + dx, ry = PY + dy;
      const pan = (cx, cy) => { const py = cy + DROP; return `<line class="str" x1="${cx}" y1="${cy}" x2="${cx - 56}" y2="${py}"/><line class="str" x1="${cx}" y1="${cy}" x2="${cx + 56}" y2="${py}"/><path class="pan" d="M${cx - 62} ${py}h124"/>`; };
      svg.innerHTML = `<line class="post" x1="${PX}" y1="${PY}" x2="${PX}" y2="${H - 14}"/><path class="base" d="M${PX - 30} ${H - 6}L${PX} ${H - 22}L${PX + 30} ${H - 6}Z"/>${pan(lx, ly)}${pan(rx, ry)}<line class="beam" x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}"/><circle cx="${PX}" cy="${PY}" r="5" style="fill:var(--ink)"/>${items(st.l, lx, ly + DROP, 'l')}${items(st.r, rx, ry + DROP, 'r')}`;
      svg.setAttribute('aria-label', `A pan balance: ${side(st.l)} on the left, ${side(st.r)} on the right${level() ? ', level' : ''}`);
    }
    function settle() {
      const diff = weight(st.r) - weight(st.l), goal = S.clamp(diff * 4, -12, 12);
      cancelAnimationFrame(raf);
      if (S.reducedMotion()) { ang = goal; draw(); return; }
      const from = ang, t0 = performance.now();
      const step = (t) => { if (!host.isConnected) return; const k = Math.min(1, (t - t0) / 320); ang = from + (goal - from) * (1 - (1 - k) ** 3); draw(); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    function paint(msg, bad) {
      const lv = level();
      line.innerHTML = it(`${side(st.l)} ${lv ? '=' : '≠'} ${side(st.r)}`);
      note.textContent = msg || (solved() ? `x is on its own, and the pans still balance: x = ${st.l.x ? st.r.n : st.l.n}.` : lv ? 'The pans balance.' : 'The pans do not balance.');
      note.classList.toggle('bad', !!bad || !lv);
      const ops = [];
      if (st.l.n && st.r.n) ops.push(['n', `Take 1 off each side`]);
      if (st.l.x && st.r.x) ops.push(['x', `Take one ${it('x')} off each side`]);
      const g = [st.l.x, st.l.n, st.r.x, st.r.n].filter(Boolean).reduce(gcd, 0);
      if ((st.l.x > 1 || st.r.x > 1) && g > 1) for (let k = 2; k <= g; k++) if (g % k === 0) ops.push(['d' + k, `Split each side into ${k} equal parts and keep one`]);
      btns.innerHTML = ops.map(([k, t]) => `<button type="button" class="al-b txt" data-op="${k}"><span>${t}</span></button>`).join('') + `<button type="button" class="al-b txt" data-op="undo"${undo.length ? '' : ' disabled'}>Undo</button>`;
      if (!lv) [...btns.querySelectorAll('[data-op]:not([data-op=undo])')].forEach((b) => { b.disabled = true; });
      histEl.innerHTML = hist.map((h) => `<li><b>${h.t}</b>${it(h.eq)}</li>`).join('');
      settle();
    }
    const save = () => undo.push({ st: JSON.parse(JSON.stringify(st)), hist: JSON.parse(JSON.stringify(hist)) });
    const log = (op, k, label) => {
      const eq = `${side(st.l)} = ${side(st.r)}`, h = hist[hist.length - 1];
      if (h && h.op === op && op !== 'd') { h.k += k; h.t = label(h.k); h.eq = eq; } else hist.push({ op, k, t: label(k), eq });
    };
    btns.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-op]'); if (!b || cfg.static) return;
      const op = b.dataset.op;
      if (op === 'undo') { const u = undo.pop(); if (u) { st = u.st; hist = u.hist; } paint('Undone.'); ctx.changed(); return; }
      save();
      if (op === 'n') { st.l.n--; st.r.n--; log('n', 1, (k) => `Take ${k} off each side`); paint(); }
      else if (op === 'x') { st.l.x--; st.r.x--; log('x', 1, (k) => `Take ${k === 1 ? 'x' : k + 'x'} off each side`); paint(); }
      else { const k = +op.slice(1); ['l', 'r'].forEach((s) => { st[s].x /= k; st[s].n /= k; }); log('d', k, () => `Divide each side by ${k}`); paint(); }
      ctx.changed();
    });
    const tapItem = (g) => {
      if (!g || cfg.static) return;
      save(); const s = g.dataset.s, k = g.dataset.k; st[s][k]--;
      const wsn = s === 'l' ? 'left' : 'right';
      paint(level() ? 'The pans balance again.' : `You took ${k === 'x' ? 'an x' : '1'} off the ${wsn} pan only, so the ${wsn} side rises. Whatever you do to one side, do to the other.`, !level());
      ctx.changed();
    };
    svg.addEventListener('click', (ev) => tapItem(ev.target.closest('[role=button]')));
    svg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tapItem(ev.target.closest('[role=button]')); } });
    ang = 0; paint();
    return {
      ready: () => true,
      check() { const ok = solved(); return { ok, msg: ok ? '' : !level() ? 'The pans do not balance. Undo the change you made to one side only.' : 'The pans balance, but x is not on its own yet.' }; },
      retry() {},
      reveal() {
        st = start(); hist = []; undo = [];
        const a = st.l.x, c = st.r.x;
        if (a !== c) {
          const m = Math.min(a, c); if (m) { st.l.x -= m; st.r.x -= m; hist.push({ t: `Take ${m === 1 ? 'x' : m + 'x'} off each side`, eq: `${side(st.l)} = ${side(st.r)}` }); }
          const xs = st.l.x ? 'l' : 'r', ns = xs === 'l' ? 'r' : 'l';
          const n = st[xs].n; if (n) { st[xs].n -= n; st[ns].n -= n; hist.push({ t: `Take ${n} off each side`, eq: `${side(st.l)} = ${side(st.r)}` }); }
          const k = st[xs].x; if (k > 1) { st[xs].x = 1; st[ns].n /= k; hist.push({ t: `Divide each side by ${k}`, eq: `${side(st.l)} = ${side(st.r)}` }); }
        }
        paint();
      },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- areagrid: a(kx + b) as a rows of kx + b ---------- */
  // cfg.a, cfg.k (x tiles in each row, default 1), cfg.b; cfg.vary: ['a', 'b', 'k'] gives steppers; cfg.hide: no totals (for a question about them).
  S.widget('areagrid', (host, cfg, ctx) => {
    let a = cfg.a || 3, k = cfg.k || 1, b = cfg.b == null ? 2 : cfg.b;
    const w = el('div', 'nw');
    w.innerHTML = '<svg class="ag-svg" role="img"></svg><div class="al-line"></div><div class="nw-ctl"></div>';
    host.appendChild(w);
    const svg = w.querySelector('svg'), line = w.querySelector('.al-line'), ctl = w.querySelector('.nw-ctl');
    const XW = 64, U = 21, G = 3;
    function paint() {
      const left = 34, top = 34, rowW = k * (XW + G) + b * (U + G) - G, Wd = Math.max(260, left + rowW + 16), Hd = top + a * (U + G) + 8;
      svg.setAttribute('viewBox', `0 0 ${Wd} ${Hd}`);
      let h = '';
      for (let r = 0; r < a; r++) {
        const y = top + r * (U + G);
        for (let j = 0; j < k; j++) h += `<rect class="xb" x="${left + j * (XW + G)}" y="${y}" width="${XW}" height="${U}" rx="3"/><text class="in" x="${left + j * (XW + G) + XW / 2}" y="${y + U / 2 + 1}"><tspan class="v">x</tspan></text>`;
        for (let j = 0; j < b; j++) h += `<rect class="un" x="${left + k * (XW + G) + j * (U + G)}" y="${y}" width="${U}" height="${U}" rx="3"/>`;
      }
      const xw = k * (XW + G) - G, bx = left + k * (XW + G), bw = b * (U + G) - G, hh = a * (U + G) - G;
      h += `<rect class="reg a" x="${left - 4}" y="${top - 4}" width="${xw + 8}" height="${hh + 8}" rx="6"/>`;
      if (b) h += `<rect class="reg b" x="${bx - 4}" y="${top - 4}" width="${bw + 8}" height="${hh + 8}" rx="6"/>`;
      h += `<text x="${left + xw / 2}" y="${top - 18}">${k === 1 ? '' : k}<tspan class="v">x</tspan></text>`;
      if (b) h += `<text x="${bx + bw / 2}" y="${top - 18}">${b}</text>`;
      h += `<path class="brace" d="M${left - 12} ${top}h-5v${hh}h5"/><text x="${left - 24}" y="${top + hh / 2}">${a}</text>`;
      svg.innerHTML = h;
      const kx = `${k === 1 ? '' : k}x`;
      svg.setAttribute('aria-label', `${a} rows, each of ${kx}${b ? ' and ' + b + ' ones' : ''}`);
      line.innerHTML = cfg.hide ? chain(`${a}(${kx}${b ? ' + ' + b : ''}) = ?`) : chain(`${a}(${kx}${b ? ' + ' + b : ''}) = ${a} × ${kx}${b ? ` + ${a} × ${b}` : ''} = ${a * k}x${b ? ' + ' + a * b : ''}`);
    }
    if (!cfg.static && cfg.vary) {
      const names = { a: ['rows', 1, 5, (n) => `${n} row${n === 1 ? '' : 's'}`], k: ['x tiles in each row', 1, 3, (n) => `${n} ${it('x')} tile${n === 1 ? '' : 's'}`], b: ['ones in each row', 0, 6, (n) => `${n} one${n === 1 ? '' : 's'}`] };
      cfg.vary.forEach((v) => {
        const [lab, lo, hi, show] = names[v];
        const s = stepper(show, lab, lo, hi, v === 'a' ? a : v === 'k' ? k : b, (val) => { if (v === 'a') a = val; else if (v === 'k') k = val; else b = val; paint(); ctx.changed(); });
        s.box.querySelector('.al-line').style.cssText = 'min-width:104px;font:500 16px var(--text)';
        ctl.appendChild(s.box);
      });
    }
    paint();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
  });

  /* ---------- sticks: matchstick patterns ---------- */
  // cfg.kind: 'squares' (3n + 1), 'triangles' (2n + 1), 'hexagons' (5n + 1). cfg.n: the pattern number to start on; cfg.max.
  // cfg.grow: colour the sticks by how the pattern grows. cfg.hideCount: no count (for a question about it). cfg.table: show a table of the counts seen.
  const KINDS = {
    squares: { per: 3, first: 1 },
    triangles: { per: 2, first: 1 },
    hexagons: { per: 5, first: 1 },
  };
  /** The sticks of pattern n as [x1, y1, x2, y2, group] in units of one stick; group 0 is the first stick, then 1 or 2 by step. */
  function sticksOf(kind, n) {
    const s = [];
    if (kind === 'squares') {
      s.push([0, 0, 0, 1, 0]);
      for (let k = 0; k < n; k++) { const g = 1 + (k % 2); s.push([k, 0, k + 1, 0, g], [k, 1, k + 1, 1, g], [k + 1, 0, k + 1, 1, g]); }
    } else if (kind === 'triangles') {
      const h = Math.sqrt(3) / 2;
      s.push([0, h, 0.5, 0, 0]);
      for (let k = 0; k < n; k++) {
        const g = 1 + (k % 2), x = k / 2;
        if (k % 2 === 0) s.push([x, h, x + 1, h, g], [x + 0.5, 0, x + 1, h, g]);
        else s.push([x, 0, x + 1, 0, g], [x + 0.5, h, x + 1, 0, g]);
      }
    } else {
      // hexagons side by side, sharing a vertical side
      const h = Math.sqrt(3) / 2;
      const hx = (c) => { const cx = c * 2 * h; return [[cx - h, -0.5], [cx, -1], [cx + h, -0.5], [cx + h, 0.5], [cx, 1], [cx - h, 0.5]]; };
      const p0 = hx(0); s.push([p0[5][0], p0[5][1], p0[0][0], p0[0][1], 0]);
      for (let k = 0; k < n; k++) { const p = hx(k), g = 1 + (k % 2); for (let e = 0; e < 5; e++) s.push([p[e][0], p[e][1], p[e + 1][0], p[e + 1][1], g]); }
    }
    return s;
  }
  S.alg.sticksOf = sticksOf;
  S.alg.sticksCount = (kind, n) => KINDS[kind].per * n + KINDS[kind].first;
  S.widget('sticks', (host, cfg, ctx) => {
    const kind = cfg.kind || 'squares', K = KINDS[kind], max = cfg.max || 6;
    let n = cfg.n || 1, grow = !!cfg.grow;
    const seen = new Set([n]);
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="mstk-svg" role="img"></svg><div class="nw-note"></div><div class="nw-ctl"></div><div class="al-btns"></div><div class="ms-wrap"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), note = w.querySelector('.nw-note'), ctl = w.querySelector('.nw-ctl'), btns = w.querySelector('.al-btns'), tab = w.querySelector('.ms-wrap');
    function paint() {
      const st = sticksOf(kind, n);
      const xs = st.flatMap((q) => [q[0], q[2]]), ys = st.flatMap((q) => [q[1], q[3]]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const span = Math.max(x1 - x0, 3), u = Math.min(62, 300 / span), pad = 16;
      const Wd = 340, Hd = (y1 - y0) * u + 2 * pad;
      const ox = (Wd - (x1 - x0) * u) / 2 - x0 * u, oy = pad - y0 * u;
      svg.setAttribute('viewBox', `0 0 ${Wd} ${Hd}`);
      svg.innerHTML = st.map((q) => { const [a, b, c, d, g] = q; const X1 = ox + a * u, Y1 = oy + b * u, X2 = ox + c * u, Y2 = oy + d * u; const t = 0.12; const hx = X2 - (X2 - X1) * t, hy = Y2 - (Y2 - Y1) * t; return `<line class="st${grow ? ' g' + g : ''}" x1="${X1 + (X2 - X1) * 0.06}" y1="${Y1 + (Y2 - Y1) * 0.06}" x2="${X2 - (X2 - X1) * 0.06}" y2="${Y2 - (Y2 - Y1) * 0.06}"/><circle class="hd" cx="${hx}" cy="${hy}" r="${Math.max(2.4, u * 0.065)}"/>`; }).join('');
      const c = st.length;
      svg.setAttribute('aria-label', cfg.hideCount ? `Pattern ${n} of the matchstick pattern` : `Pattern ${n}: ${c} matchsticks`);
      note.textContent = cfg.hideCount ? `Pattern ${n}` : grow ? `Pattern ${n}: ${K.first} stick to start, then ${n} lot${n > 1 ? 's' : ''} of ${K.per}. ${K.first} + ${K.per} × ${n} = ${c} matchsticks.` : `Pattern ${n}: ${c} matchsticks.`;
      if (cfg.table && !cfg.hideCount) {
        const ns = [...seen].sort((p, q) => p - q);
        tab.innerHTML = `<table class="mstk-tab"><tr><th>Pattern</th>${ns.map((v) => `<td class="${v === n ? 'now' : ''}">${v}</td>`).join('')}</tr><tr><th>Matchsticks</th>${ns.map((v) => `<td class="${v === n ? 'now' : ''}">${S.alg.sticksCount(kind, v)}</td>`).join('')}</tr></table>`;
      }
    }
    if (!cfg.static) {
      const s = stepper((v) => `Pattern ${v}`, 'the pattern number', 1, max, n, (v) => { n = v; seen.add(v); paint(); ctx.changed(); });
      s.box.querySelector('.al-line').style.cssText = 'min-width:100px;font:500 17px var(--text)';
      ctl.appendChild(s.box);
      if (cfg.growToggle) {
        btns.innerHTML = `<button type="button" class="al-b txt" aria-pressed="${grow}">Show how it grows</button>`;
        btns.firstChild.addEventListener('click', (ev) => { grow = !grow; ev.currentTarget.setAttribute('aria-pressed', String(grow)); paint(); ctx.changed(); });
      }
    }
    paint();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
  });

  /* ---------- subst: choose the values, watch the working ---------- */
  // cfg.vars: { n: [lo, hi, start] }. cfg.rows(v) returns [label, value] pairs, shown as a table; or cfg.lines(v) returns lines of algebra.
  S.widget('subst', (host, cfg, ctx) => {
    const v = {}; Object.entries(cfg.vars).forEach(([k, r]) => { v[k] = r[2] != null ? r[2] : r[0]; });
    const w = el('div', 'nw');
    w.innerHTML = '<div class="nw-ctl"></div><div class="sb-out" aria-live="polite"></div>';
    host.appendChild(w);
    const ctl = w.querySelector('.nw-ctl'), out = w.querySelector('.sb-out');
    function paint() {
      if (cfg.rows) out.innerHTML = `<table class="sb-tab">${cfg.rows(v).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
      else out.innerHTML = `<div class="sb-lines">${cfg.lines(v).map((l) => `<div>${l}</div>`).join('')}</div>`;
    }
    if (!cfg.static) Object.entries(cfg.vars).forEach(([k, r]) => { const s = stepper((val) => (cfg.show && cfg.show[k] ? cfg.show[k](val) : `${it(k)} = ${val}`), (cfg.show && cfg.show.label) || k, r[0], r[1], v[k], (val) => { v[k] = val; paint(); ctx.changed(); }); ctl.appendChild(s.box); });
    paint();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
  });
})();
