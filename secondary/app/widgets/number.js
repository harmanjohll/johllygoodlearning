/* =========================================================
   Secondary Studio: interactives for number work (Sec 1)
   dots      arrange n dots in rows to see its factors
   sieve     tap numbers on a grid (primes, multiples)
   ftree     split a number until every branch ends in a prime
   pairs     pair the primes two numbers share (HCF and LCM)
   hops      two step sizes along a number line (LCM)
   roots     group prime factors in twos or threes (roots)
   Each follows the contract in AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const primeFactors = (n) => { const f = []; let d = 2; while (n > 1) { if (n % d === 0) { f.push(d); n /= d; } else d++; } return f; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const times = (list) => list.join(' × ');
  S.num = { isPrime, primeFactors, gcd };

  S.css('number', `
.nw{display:grid;gap:12px;justify-items:center}
.nw-line{font:500 19px var(--math);text-align:center;min-height:28px}
.nw-note{font-size:15px;color:var(--ink2);text-align:center;min-height:22px}
.nw-note.bad{color:var(--shu)}
.nw-ctl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
.nw-step{appearance:none;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);font:500 22px var(--text);color:var(--ink);cursor:pointer}
.nw-step:disabled{opacity:.35}
.dots-grid{display:grid;gap:6px;justify-content:center;padding:6px 0;min-height:64px;width:100%}
.dots-grid i{width:100%;aspect-ratio:1;border-radius:50%;background:var(--subj)}
.dots-grid i.over{background:transparent;box-shadow:inset 0 0 0 1.6px var(--shu)}
.sv-grid{display:grid;gap:6px;width:100%}
.sv-cell{appearance:none;aspect-ratio:1;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);font:500 16px var(--mono);color:var(--ink);cursor:pointer;padding:0}
.sv-cell[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.sv-cell.off{opacity:.3;pointer-events:none;text-decoration:line-through}
.sv-cell.right{background:var(--ok);border-color:var(--ok);color:var(--on)}
.sv-cell.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 14%,var(--paper));color:var(--ink)}
.sv-cell.miss{border-color:var(--ok);border-style:dashed}
.ft-svg{width:100%;max-width:440px;height:auto}
.ft-svg line{stroke:var(--line2);stroke-width:1.5}
.ft-node circle{fill:var(--paper);stroke:var(--line2);stroke-width:1.5}
.ft-node.split circle{stroke:var(--ink3)}
.ft-node.prime circle{fill:var(--subj);stroke:var(--subj)}
.ft-node.prime text{fill:var(--on)}
.ft-node.open circle{stroke:var(--subj);stroke-dasharray:4 3;stroke-width:2;cursor:pointer}
.ft-node.open{cursor:pointer}
.ft-node.sel circle{stroke-dasharray:none;stroke-width:2.6}
.ft-node text{font:500 16px var(--mono);fill:var(--ink);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.ft-div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ft-div button{appearance:none;min-width:48px;min-height:44px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);font:500 17px var(--mono);color:var(--ink);cursor:pointer}
.ft-div button.shake,.pr-chip.shake{animation:nwShake .3s}
@keyframes nwShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.pr-venn{position:relative;width:100%;max-width:400px;display:grid;grid-template-columns:1fr .8fr 1fr;min-height:170px;align-items:center}
.pr-venn::before,.pr-venn::after{content:"";position:absolute;top:0;bottom:0;width:62%;border:1.5px solid var(--line2);border-radius:999px;pointer-events:none}
.pr-venn::before{left:0}.pr-venn::after{right:0}
.pr-zone{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-content:center;padding:14px 8px;min-height:120px}
.pr-zone.mid{padding:14px 2px}
.pr-chip{appearance:none;display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--subj);background:var(--paper);font:500 17px var(--mono);color:var(--ink);cursor:pointer;padding:0}
.pr-chip.sel{background:var(--subj);color:var(--on)}
.pr-zone.mid .pr-chip{background:var(--subj);color:var(--on);pointer-events:none}
.pr-heads{display:grid;grid-template-columns:1fr .8fr 1fr;width:100%;max-width:400px;font-size:14px;color:var(--ink2);text-align:center}
.pr-heads b{font:600 18px var(--mono);color:var(--ink);display:block}
.hp-svg{width:100%;height:auto;touch-action:manipulation}
.hp-svg .axis{stroke:var(--ink3);stroke-width:1.2}
.hp-svg .a{stroke:var(--subj);fill:none;stroke-width:1.6}
.hp-svg .b{stroke:var(--shu);fill:none;stroke-width:1.6}
.hp-svg text{font:500 12.5px var(--mono);fill:var(--ink2);text-anchor:middle}
.hp-svg .hit{fill:var(--paper);stroke:var(--line2);stroke-width:1.4;cursor:pointer}
.hp-svg .hit.sel{fill:var(--ink);stroke:var(--ink)}
.hp-svg .hit.right{fill:var(--ok);stroke:var(--ok)}
.hp-key{display:flex;gap:16px;justify-content:center;font-size:14px;color:var(--ink2)}
.hp-key i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px}
.rt-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:48px}
.rt-group{display:flex;gap:4px;padding:5px;border:1.5px solid var(--subj);border-radius:999px;background:var(--soft)}
.rt-group .pr-chip{pointer-events:none;width:34px;height:34px;font-size:15px;background:var(--subj);color:var(--on)}
`);

  /* ---------- dots: n dots in r rows ---------- */
  S.widget('dots', (host, cfg, ctx) => {
    const n = cfg.n; let r = cfg.rows || 1;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="dots-grid" role="img"></div><div class="nw-ctl"><button class="nw-step" type="button" data-d="-1" aria-label="Fewer rows">−</button><span class="nw-line"></span><button class="nw-step" type="button" data-d="1" aria-label="More rows">+</button></div><div class="nw-note"></div>`;
    host.appendChild(w);
    const grid = w.querySelector('.dots-grid'), line = w.querySelector('.nw-line'), note = w.querySelector('.nw-note');
    const maxR = cfg.maxRows || Math.min(n, 12);
    const seen = new Set();
    function paint() {
      const cols = Math.ceil(n / r), whole = n % r === 0;
      grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 14px))`; grid.style.gap = cols > 18 ? '3px' : '6px';
      let h = ''; for (let k = 0; k < r * cols; k++) h += `<i class="${k < n ? '' : 'over'}"></i>`;
      grid.innerHTML = h;
      grid.setAttribute('aria-label', `${n} dots in ${r} rows`);
      line.textContent = `${r} ${r === 1 ? 'row' : 'rows'}`;
      note.textContent = whole ? `${r} × ${cols} = ${n}. A complete rectangle, so ${r} and ${cols} are factors of ${n}.` : `${r} rows leaves ${r * cols - n} ${r * cols - n === 1 ? 'gap' : 'gaps'}. ${r} is not a factor of ${n}.`;
      note.classList.toggle('bad', !whole);
      w.querySelector('[data-d="-1"]').disabled = r <= 1; w.querySelector('[data-d="1"]').disabled = r >= maxR;
      if (whole) seen.add(r);
    }
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b) return; r = S.clamp(r + (+b.dataset.d), 1, maxR); paint(); ctx.changed(); });
    paint();
    // As a marked task: find a complete rectangle with more than one row and more than one column.
    return {
      ready: () => true,
      check() { const ok = n % r === 0 && r > 1 && r < n; return { ok, msg: ok ? '' : n % r === 0 ? 'That is a single line of dots. Find a rectangle with more than one row and more than one column.' : 'There are gaps, so that is not a complete rectangle yet.' }; },
      retry() {},
      reveal() { for (let k = 2; k < n; k++) if (n % k === 0) { r = k; break; } paint(); },
    };
  });

  /* ---------- sieve: tap numbers on a grid ---------- */
  S.widget('sieve', (host, cfg, ctx) => {
    const from = cfg.from || 1, to = cfg.to || 30, cols = cfg.cols || 6;
    const want = new Set();
    for (let v = from; v <= to; v++) {
      if (cfg.goal === 'primes' ? isPrime(v) : cfg.goal && cfg.goal.multiples ? (v % cfg.goal.multiples === 0 && v > (cfg.goal.above || 0)) : cfg.goal && cfg.goal.factorsOf ? cfg.goal.factorsOf % v === 0 : false) want.add(v);
    }
    const off = new Set(cfg.off || []);
    const w = el('div', 'nw');
    w.innerHTML = `<div class="sv-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr))"></div><div class="nw-note"></div>`;
    host.appendChild(w);
    const grid = w.querySelector('.sv-grid'), note = w.querySelector('.nw-note');
    const sel = new Set(cfg.figure && cfg.mark ? cfg.mark : []);
    for (let v = from; v <= to; v++) {
      const b = el('button', `sv-cell${off.has(v) ? ' off' : ''}`, String(v)); b.type = 'button'; b.dataset.v = v; b.setAttribute('aria-pressed', String(sel.has(v)));
      grid.appendChild(b);
    }
    grid.addEventListener('click', (ev) => {
      const b = ev.target.closest('.sv-cell'); if (!b || (cfg.figure && cfg.mark)) return;
      const v = +b.dataset.v; sel.has(v) ? sel.delete(v) : sel.add(v);
      b.setAttribute('aria-pressed', String(sel.has(v))); b.classList.remove('wrong', 'right', 'miss'); note.textContent = `${sel.size} chosen`; ctx.changed();
    });
    const cell = (v) => grid.querySelector(`[data-v="${v}"]`);
    return {
      ready: () => sel.size > 0,
      check() {
        const extra = [...sel].filter((v) => !want.has(v)), missing = [...want].filter((v) => !sel.has(v));
        extra.forEach((v) => cell(v).classList.add('wrong'));
        const ok = !extra.length && !missing.length;
        if (ok) sel.forEach((v) => cell(v).classList.add('right'));
        return { ok, msg: ok ? '' : extra.length ? `${extra.join(', ')} ${extra.length === 1 ? 'does' : 'do'} not belong.${missing.length ? ` There ${missing.length === 1 ? 'is' : 'are'} also ${missing.length} more to find.` : ''}` : `All correct so far, with ${missing.length} more to find.` };
      },
      retry() { grid.querySelectorAll('.wrong').forEach((b) => { b.classList.remove('wrong'); sel.delete(+b.dataset.v); b.setAttribute('aria-pressed', 'false'); }); },
      reveal() { grid.querySelectorAll('.sv-cell').forEach((b) => { const v = +b.dataset.v; b.classList.remove('wrong'); b.setAttribute('aria-pressed', String(want.has(v))); b.classList.toggle('right', want.has(v)); }); sel.clear(); want.forEach((v) => sel.add(v)); },
    };
  });

  /* ---------- ftree: a factor tree ---------- */
  S.widget('ftree', (host, cfg, ctx) => {
    const mk = (v) => ({ v, kids: null });
    let root = mk(cfg.n), pick = null;
    const history = [];
    const leaves = (nd, out = []) => { if (nd.kids) nd.kids.forEach((k) => leaves(k, out)); else out.push(nd); return out; };
    const split = (nd, d) => { nd.kids = [mk(d), mk(nd.v / d)]; history.push(nd); };
    (cfg.prebuilt || []).forEach((d) => { const nd = leaves(root).find((l) => !isPrime(l.v) && l.v % d === 0 && d < l.v); if (nd) split(nd, d); });
    const fixed = !!cfg.static;
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="ft-svg" role="img"></svg><div class="nw-line"></div><div class="ft-div"></div><div class="nw-note"></div>${fixed ? '' : '<div class="nw-ctl"><button class="btn small quiet" type="button" data-undo>Undo a split</button><button class="btn small quiet" type="button" data-reset>Start again</button></div>'}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), line = w.querySelector('.nw-line'), divs = w.querySelector('.ft-div'), note = w.querySelector('.nw-note');
    const DIVS = [2, 3, 4, 5, 6, 7, 9, 10, 11, 13];
    function layout() {
      const ls = leaves(root); const gap = 54, R = 20;
      const depthOf = (nd, d = 0) => (nd.kids ? Math.max(...nd.kids.map((k) => depthOf(k, d + 1))) : d);
      const maxD = depthOf(root);
      const W = Math.max(ls.length * gap, 200), H = (maxD + 1) * 62 + 12;
      ls.forEach((l, i) => { l.x = (i + 0.5) * (W / ls.length); });
      const place = (nd, d) => { nd.y = 30 + d * 62; if (nd.kids) { nd.kids.forEach((k) => place(k, d + 1)); nd.x = (nd.kids[0].x + nd.kids[1].x) / 2; } };
      place(root, 0);
      let lines = '', nodes = '';
      const draw = (nd) => {
        if (nd.kids) nd.kids.forEach((k) => { lines += `<line x1="${nd.x}" y1="${nd.y}" x2="${k.x}" y2="${k.y}"/>`; draw(k); });
        const cls = nd.kids ? 'split' : isPrime(nd.v) ? 'prime' : 'open';
        nodes += `<g class="ft-node ${cls}${nd === pick ? ' sel' : ''}" data-id="${nd.id}" transform="translate(${nd.x} ${nd.y})"${cls === 'open' && !fixed ? ` tabindex="0" role="button" aria-label="Split ${nd.v}"` : ''}><circle r="${R + (String(nd.v).length > 2 ? 4 : 0)}"/><text>${nd.v}</text></g>`;
      };
      let id = 0; const tag = (nd) => { nd.id = id++; if (nd.kids) nd.kids.forEach(tag); }; tag(root);
      draw(root);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.maxWidth = Math.min(440, W * 1.25) + 'px';
      svg.innerHTML = lines + nodes;
      svg.setAttribute('aria-label', `Factor tree for ${cfg.n}`);
    }
    const done = () => leaves(root).every((l) => isPrime(l.v));
    function paint(msg, bad) {
      const open = leaves(root).filter((l) => !isPrime(l.v));
      if (!fixed && (!pick || pick.kids || isPrime(pick.v))) pick = open[0] || null;
      layout();
      if (done()) { line.innerHTML = `${cfg.n} = ${times(leaves(root).map((l) => l.v).sort((a, b) => a - b))}`; divs.innerHTML = ''; note.textContent = fixed ? '' : 'Every branch ends in a prime.'; note.classList.remove('bad'); return; }
      line.textContent = '';
      if (fixed) { divs.innerHTML = ''; return; }
      divs.innerHTML = pick ? DIVS.filter((d) => d < pick.v).map((d) => `<button type="button" data-d="${d}" aria-label="Divide ${pick.v} by ${d}">÷ ${d}</button>`).join('') : '';
      note.textContent = msg || (pick ? `Split ${pick.v}: choose a number that divides it exactly.` : '');
      note.classList.toggle('bad', !!bad);
    }
    const byId = (nd, id) => (nd.id === id ? nd : nd.kids ? byId(nd.kids[0], id) || byId(nd.kids[1], id) : null);
    svg.addEventListener('click', (ev) => { const g = ev.target.closest('.ft-node.open'); if (!g || fixed) return; pick = byId(root, +g.dataset.id); paint(); });
    svg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { const g = ev.target.closest('.ft-node.open'); if (g) { ev.preventDefault(); pick = byId(root, +g.dataset.id); paint(); } } });
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-d]');
      if (b && pick) {
        const d = +b.dataset.d;
        if (pick.v % d !== 0) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); paint(`${d} does not divide ${pick.v} exactly. Try another.`, true); return; }
        split(pick, d); pick = null; paint(); ctx.changed(); return;
      }
      if (ev.target.closest('[data-undo]')) { const nd = history.pop(); if (nd) { nd.kids = null; pick = nd; paint(); ctx.changed(); } }
      if (ev.target.closest('[data-reset]')) { root = mk(cfg.n); history.length = 0; pick = null; paint(); ctx.changed(); }
    });
    paint();
    return {
      ready: () => done(),
      check: () => ({ ok: done() }),
      retry() {},
      reveal() { let open; while ((open = leaves(root).find((l) => !isPrime(l.v)))) split(open, primeFactors(open.v)[0]); paint(); },
    };
  });

  /* ---------- pairs: the primes two numbers share ---------- */
  S.widget('pairs', (host, cfg, ctx) => {
    const fa = primeFactors(cfg.a), fb = primeFactors(cfg.b);
    const left = fa.map((v, i) => ({ v, id: 'a' + i })), right = fb.map((v, i) => ({ v, id: 'b' + i })), mid = [];
    let sel = null;
    const w = el('div', 'nw');
    w.innerHTML = `<div class="pr-heads"><span><b>${cfg.a}</b>${times(fa)}</span><span></span><span><b>${cfg.b}</b>${times(fb)}</span></div><div class="pr-venn"><div class="pr-zone l"></div><div class="pr-zone mid"></div><div class="pr-zone r"></div></div><div class="nw-note"></div><div class="nw-line"></div>`;
    host.appendChild(w);
    const zl = w.querySelector('.l'), zm = w.querySelector('.mid'), zr = w.querySelector('.r'), note = w.querySelector('.nw-note'), line = w.querySelector('.nw-line');
    const canPair = () => left.some((x) => right.some((y) => y.v === x.v));
    if (cfg.solved || (cfg.figure && cfg.solved !== false && cfg.static)) while (canPair()) { const x = left.find((p) => right.some((y) => y.v === p.v)); const y = right.find((q) => q.v === x.v); left.splice(left.indexOf(x), 1); right.splice(right.indexOf(y), 1); mid.push(x.v); }
    function paint(msg, bad) {
      const chip = (c, side) => `<button type="button" class="pr-chip${sel && sel.id === c.id ? ' sel' : ''}" data-id="${c.id}" data-side="${side}" aria-label="${c.v} in ${side === 'l' ? cfg.a : cfg.b}">${c.v}</button>`;
      zl.innerHTML = left.map((c) => chip(c, 'l')).join(''); zr.innerHTML = right.map((c) => chip(c, 'r')).join('');
      zm.innerHTML = mid.map((v) => `<span class="pr-chip">${v}</span>`).join('');
      const finished = !canPair();
      note.textContent = msg || (finished ? (mid.length ? 'Every shared prime is in the middle.' : 'These two numbers share no prime at all.') : 'Tap a prime on the left, then the same prime on the right.');
      note.classList.toggle('bad', !!bad);
      const h = mid.reduce((a, b) => a * b, 1), l = h * left.reduce((a, c) => a * c.v, 1) * right.reduce((a, c) => a * c.v, 1);
      const show = cfg.show || 'hcf';
      line.innerHTML = finished ? [show !== 'lcm' ? `HCF = ${mid.length ? times(mid) + (mid.length > 1 ? ' = ' + h : '') : 1}` : '', show !== 'hcf' ? `LCM = ${times([...left.map((c) => c.v), ...mid, ...right.map((c) => c.v)])} = ${l}` : ''].filter(Boolean).join('<br>') : '';
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.pr-chip[data-id]'); if (!b || cfg.static) return;
      const side = b.dataset.side, list = side === 'l' ? left : right, c = list.find((x) => x.id === b.dataset.id);
      if (!sel || sel.side === side) { sel = { id: c.id, side, v: c.v }; paint(); return; }
      if (sel.v !== c.v) { paint(`${sel.v} and ${c.v} are different primes, so they do not pair.`, true); const n = w.querySelector(`[data-id="${c.id}"]`); n.classList.add('shake'); sel = null; return; }
      const other = sel.side === 'l' ? left : right;
      other.splice(other.findIndex((x) => x.id === sel.id), 1); list.splice(list.indexOf(c), 1); mid.push(c.v); mid.sort((a, b2) => a - b2); sel = null; paint(); ctx.changed();
    });
    paint();
    return {
      ready: () => true,
      check() { const ok = !canPair(); return { ok, msg: ok ? '' : 'There is still a prime that both numbers have. Pair it up.' }; },
      retry() {},
      reveal() { while (canPair()) { const x = left.find((p) => right.some((y) => y.v === p.v)); const y = right.find((q) => q.v === x.v); left.splice(left.indexOf(x), 1); right.splice(right.indexOf(y), 1); mid.push(x.v); } mid.sort((a, b) => a - b); sel = null; paint(); },
    };
  });

  /* ---------- hops: where two step sizes first meet ---------- */
  S.widget('hops', (host, cfg, ctx) => {
    const a = cfg.a, b = cfg.b, max = cfg.max || (a * b) / gcd(a, b) + Math.max(a, b);
    const lcm = (a * b) / gcd(a, b);
    const W = 340, pad = 16, y = 70, u = (W - 2 * pad) / max;
    const X = (v) => pad + v * u;
    let sel = null;
    const arcs = (step, cls, up) => { let d = ''; for (let v = 0; v + step <= max; v += step) { const r = (step * u) / 2; d += `M${X(v)} ${y}A${r} ${Math.min(r, 34)} 0 0 ${up ? 1 : 0} ${X(v + step)} ${y}`; } return `<path class="${cls}" d="${d}"/>`; };
    const marks = new Set(); for (let v = a; v <= max; v += a) marks.add(v); for (let v = b; v <= max; v += b) marks.add(v);
    const w = el('div', 'nw');
    w.innerHTML = `<div class="hp-key"><span><i style="background:var(--subj)"></i>steps of ${a}</span><span><i style="background:var(--shu)"></i>steps of ${b}</span></div><svg class="hp-svg" viewBox="0 0 ${W} 140" role="group" aria-label="Number line from 0 to ${max}"></svg><div class="nw-note"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), note = w.querySelector('.nw-note');
    function paint() {
      const sorted = [...marks].sort((p, q) => p - q);
      svg.innerHTML = `<line class="axis" x1="${pad}" y1="${y}" x2="${W - pad}" y2="${y}"/>${arcs(a, 'a', true)}${arcs(b, 'b', false)}<text x="${X(0)}" y="${y + 4}" style="font-size:10px">0</text>` +
        sorted.map((v, k) => `<g data-v="${v}" ${cfg.static ? '' : 'tabindex="0" role="button"'} aria-label="${v}"><circle cx="${X(v)}" cy="${y}" r="11.5" fill="transparent"/><circle class="hit${sel === v ? ' sel' : ''}${cfg.static && v === lcm ? ' right' : ''}" cx="${X(v)}" cy="${y}" r="7"/><text x="${X(v)}" y="${v % a === 0 && v % b !== 0 ? y - 40 : v % b === 0 && v % a !== 0 ? y + 50 : k % 2 ? y + 50 : y - 40}">${v}</text></g>`).join('');
      note.textContent = cfg.static ? `Both land on ${lcm} first.` : sel == null ? 'Tap the first number where both land.' : `You chose ${sel}.`;
    }
    const choose = (g) => { if (!g || cfg.static) return; sel = +g.dataset.v; paint(); ctx.changed(); };
    svg.addEventListener('click', (ev) => choose(ev.target.closest('[data-v]')));
    svg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choose(ev.target.closest('[data-v]')); } });
    paint();
    return {
      ready: () => sel != null,
      check() { const ok = sel === lcm; return { ok, msg: ok ? '' : sel % a === 0 && sel % b === 0 ? `Both do land on ${sel}, but they meet earlier than that.` : `Only the steps of ${sel % a === 0 ? a : b} land on ${sel}.` }; },
      retry() { sel = null; paint(); },
      reveal() { sel = lcm; paint(); svg.querySelector(`[data-v="${lcm}"] .hit`).classList.add('right'); },
    };
  });

  /* ---------- roots: group equal primes in twos (square root) or threes (cube root) ---------- */
  S.widget('roots', (host, cfg, ctx) => {
    const k = cfg.k || 2; const f = primeFactors(cfg.n);
    const loose = f.map((v, i) => ({ v, id: i })); const groups = []; let hand = [];
    const w = el('div', 'nw');
    w.innerHTML = `<div class="nw-line">${cfg.n} = ${times(f)}</div><div class="rt-row free"></div><div class="lab" style="margin:0">Groups of ${k === 2 ? 'two' : 'three'}</div><div class="rt-row made"></div><div class="nw-note"></div><div class="nw-line out"></div>`;
    host.appendChild(w);
    const free = w.querySelector('.free'), made = w.querySelector('.made'), note = w.querySelector('.nw-note'), out = w.querySelector('.out');
    const canGroup = () => { const c = {}; loose.forEach((x) => { c[x.v] = (c[x.v] || 0) + 1; }); return Object.values(c).some((n) => n >= k); };
    function paint(msg, bad) {
      free.innerHTML = loose.map((c) => `<button type="button" class="pr-chip${hand.includes(c.id) ? ' sel' : ''}" data-id="${c.id}">${c.v}</button>`).join('') || '<span class="small">None left over</span>';
      made.innerHTML = groups.map((v) => `<span class="rt-group">${Array(k).fill(`<span class="pr-chip">${v}</span>`).join('')}</span>`).join('');
      const fin = !canGroup();
      note.textContent = msg || (fin ? (loose.length ? `${times(loose.map((c) => c.v))} cannot be grouped, so ${cfg.n} is not a perfect ${k === 2 ? 'square' : 'cube'}.` : 'Every prime is in a group.') : `Tap ${k === 2 ? 'two' : 'three'} equal primes to make a group.`);
      note.classList.toggle('bad', !!bad);
      out.innerHTML = fin && !loose.length ? `${k === 2 ? '√' : '∛'}${cfg.n} = ${times(groups)}${groups.length > 1 ? ' = ' + groups.reduce((a, b) => a * b, 1) : ''}` : '';
    }
    free.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-id]'); if (!b || cfg.static) return;
      const c = loose.find((x) => x.id === +b.dataset.id);
      if (hand.includes(c.id)) { hand = hand.filter((x) => x !== c.id); paint(); return; }
      const first = hand.length ? loose.find((x) => x.id === hand[0]) : null;
      if (first && first.v !== c.v) { hand = []; paint(`A group needs equal primes: ${first.v} and ${c.v} do not match.`, true); return; }
      hand.push(c.id);
      if (hand.length === k) { hand.forEach((id) => loose.splice(loose.findIndex((x) => x.id === id), 1)); groups.push(c.v); groups.sort((a, b2) => a - b2); hand = []; ctx.changed(); }
      paint();
    });
    const finishAll = () => { hand = []; let go = true; while (go) { go = false; const c = {}; loose.forEach((x) => { (c[x.v] = c[x.v] || []).push(x); }); for (const v of Object.keys(c)) if (c[v].length >= k) { c[v].slice(0, k).forEach((x) => loose.splice(loose.indexOf(x), 1)); groups.push(+v); go = true; } } groups.sort((a, b) => a - b); };
    if (cfg.static) finishAll();
    paint();
    return {
      ready: () => true,
      check() { const ok = !canGroup(); return { ok, msg: ok ? '' : `There are still ${k === 2 ? 'two' : 'three'} equal primes you can group.` }; },
      retry() {},
      reveal() { finishAll(); paint(); },
    };
  });
})();
