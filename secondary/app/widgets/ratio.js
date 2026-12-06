/* =========================================================
   Secondary Studio: interactives for ratio and percentage (Sec 1)
   mix    a glass of cordial: cups of syrup and cups of water, with
          the ratio, its simplest form and the syrup's share; beside
          a recipe glass, the same strength shows as the same colour
   share  a comparison bar model: one bar of units for each person,
          with the total, one part or a difference known; he taps the
          units that stand for what is known, then one unit and every
          part are worked out
   pct    two bars against a percentage scale: one quantity as a
          percentage of another, including more than 100%
   pchange  a value before (100%) and after a percentage increase or
          decrease; he sets the percentage, or works back to the value before
   Each follows the contract in AUTHORING.md. Class prefix: rt-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const MINUS = '−';
  /** A number as he would write it: halves as ½, otherwise up to two decimal places. */
  const nf = (v) => { const r = Math.round(v * 100) / 100; const w = Math.floor(r), h = Math.abs(r - w - 0.5) < 1e-9; return h ? `${w || ''}½` : String(r); };
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const m = (s) => `<span class="m">${s}</span>`;
  /** Whole numbers in the same ratio as a and b (halves allowed), in simplest form. */
  function simplest(a, b) { let p = Math.round(a * 2), q = Math.round(b * 2); const g = gcd(p, q) || 1; return [p / g, q / g]; }
  /** A number to two decimal places at most, never as a half: for percentages. */
  const nd = (v) => String(Math.round(v * 100) / 100);
  S.ratio = { gcd, simplest, nf, nd };

  S.css('ratio', `
.rt-svg{width:100%;max-width:440px;height:auto;display:block}
.rt-svg text{font:500 13px var(--text);fill:var(--ink2)}
.rt-svg .rt-glass{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.rt-svg .rt-sy{fill:var(--shu)}
.rt-svg .rt-wa{fill:color-mix(in srgb,var(--physics) 26%,var(--paper));stroke:color-mix(in srgb,var(--physics) 40%,var(--paper));stroke-width:.8}
.rt-svg .rt-lab{font:500 14px var(--text);fill:var(--ink)}
.rt-svg .rt-rat{font:500 15px var(--math);fill:var(--ink)}
.rt-rows{display:grid;gap:6px;width:100%;justify-items:center}
.rt-var{display:flex;align-items:center;gap:10px;justify-content:center}
.rt-var .rt-val{min-width:150px;text-align:center;font:500 16px var(--text)}
.rt-out{font:500 18px var(--math);text-align:center;line-height:1.5;min-height:27px}
.rt-hid .rt-out:empty,.rt-hid .nw-note:empty{display:none}
.rt-svg .rt-u{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4;cursor:pointer}
.rt-svg .rt-u.k1{fill:color-mix(in srgb,var(--subj) 14%,var(--paper))}
.rt-svg .rt-u.k2{fill:color-mix(in srgb,var(--shu) 14%,var(--paper))}
.rt-svg .rt-u.on{fill:var(--subj);stroke:var(--subj)}
.rt-svg .rt-u.bad{fill:color-mix(in srgb,var(--shu) 30%,var(--paper));stroke:var(--shu)}
.rt-svg .rt-u.miss{stroke:var(--ok);stroke-dasharray:4 3;stroke-width:2}
.rt-svg g[role=button]:focus-visible .rt-u{stroke:var(--ink);stroke-width:3}
.rt-svg g[role=button]:focus{outline:none}
.rt-svg .rt-uv{font:500 13px var(--math);fill:var(--ink);text-anchor:middle;pointer-events:none}
.rt-svg .rt-u.on+.rt-uv{fill:var(--on)}
.rt-svg .rt-br{fill:none;stroke:var(--ink2);stroke-width:1.5}
.rt-svg .rt-bk{font:500 14px var(--math);fill:var(--ink)}
.rt-svg .rt-bar{stroke:var(--ink2);stroke-width:1.2}
.rt-svg .rt-bar.b{fill:color-mix(in srgb,var(--ink) 10%,var(--paper))}
.rt-svg .rt-bar.a{fill:var(--subj)}
.rt-svg .rt-tk{stroke:var(--ink3);stroke-width:1}
.rt-svg .rt-tl{font:500 12px var(--mono);fill:var(--ink2);text-anchor:middle}
.rt-svg .rt-hund{stroke:var(--ink);stroke-width:1.6;stroke-dasharray:4 3}
.rt-svg .rt-bar.rt-keep{fill:color-mix(in srgb,var(--subj) 32%,var(--paper))}
.rt-svg .rt-gone{fill:none;stroke:var(--shu);stroke-width:1.6;stroke-dasharray:5 3}
.rt-svg .rt-ch{font:500 15px var(--math);fill:var(--ink)}
`);

  function stepper(label, lo, hi, step, val, show, onSet, words) {
    const [less, more] = words || ['Fewer', 'More'];
    const box = el('div', 'rt-var');
    box.innerHTML = `<button class="nw-step" type="button" data-d="-1" aria-label="${less} ${label}">${MINUS}</button><span class="rt-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${more} ${label}">+</button>`;
    const out = box.querySelector('.rt-val');
    const set = (v) => { val = clamp(Math.round(v / step) * step, lo, hi); out.innerHTML = show(val); box.querySelector('[data-d="-1"]').disabled = val <= lo + 1e-9; box.querySelector('[data-d="1"]').disabled = val >= hi - 1e-9; };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || b.disabled) return; set(val + (+b.dataset.d) * step); onSet(val); });
    set(val);
    return { box, get: () => val, set, lock(on) { box.querySelectorAll('button').forEach((b) => { b.disabled = on || (b.dataset.d === '-1' ? val <= lo + 1e-9 : val >= hi - 1e-9); }); } };
  }

  /* ---------- mix: cups of syrup and water ---------- */
  // cfg.s, cfg.w (cups, default 2 and 3), cfg.max (12 of each), cfg.half (steps of half a cup), cfg.ref: [a, b], a recipe glass
  // beside his, cfg.refName ('the recipe'), cfg.name (a label under his glass; 'Yours' beside a recipe). Task: goal { same: [a, b], total, differ } (the same strength as a : b, with total cups
  // in all if given; differ: not a : b itself). cfg.hide: no ratio lines (for a question about them). cfg.static.
  S.widget('mix', (host, cfg, ctx) => {
    const step = cfg.half ? 0.5 : 1, max = cfg.max || 12, ref = cfg.ref || null, refName = cfg.refName || 'the recipe';
    let s = cfg.s == null ? 2 : cfg.s, w = cfg.w == null ? 3 : cfg.w;
    const box = el('div', cfg.hide ? 'nw rt-hid' : 'nw');
    box.innerHTML = '<svg class="rt-svg" viewBox="0 0 340 214" role="img"></svg><div class="rt-out"></div><div class="nw-note"></div><div class="rt-rows"></div>';
    host.appendChild(box);
    const svg = box.querySelector('svg'), out = box.querySelector('.rt-out'), note = box.querySelector('.nw-note'), rows = box.querySelector('.rt-rows');
    const share = (a, b) => a / (a + b);
    const colour = (a, b) => `color-mix(in srgb,var(--shu) ${Math.round(12 + 76 * share(a, b))}%,var(--paper))`;
    function glass(cx, a, b, label) {
      const top = 76, bot = 184, wt = 54, wb = 42, tot = a + b, lvl = bot - (bot - top - 6) * (0.22 + 0.74 * Math.min(1, tot / (2 * max)));
      const xl = (y) => cx - wb - (wt - wb) * (bot - y) / (bot - top), xr = (y) => cx + wb + (wt - wb) * (bot - y) / (bot - top);
      let g = `<path d="M${xl(lvl)} ${lvl}L${cx - wb} ${bot}L${cx + wb} ${bot}L${xr(lvl)} ${lvl}Z" style="fill:${colour(a, b)}"/>`;
      g += `<path class="rt-glass" d="M${cx - wt} ${top}L${cx - wb} ${bot}L${cx + wb} ${bot}L${cx + wt} ${top}"/>`;
      // the cups, as squares: syrup first, then water, twelve to a row
      const halves = Math.round(a * 2), halvesW = Math.round(b * 2), sz = 10, gap = 1.6;
      const units = []; for (let k = 0; k < Math.floor(halves / 2); k++) units.push(['rt-sy', 1]); if (halves % 2) units.push(['rt-sy', 0.5]);
      for (let k = 0; k < Math.floor(halvesW / 2); k++) units.push(['rt-wa', 1]); if (halvesW % 2) units.push(['rt-wa', 0.5]);
      const perRow = 12, rowsN = Math.ceil(units.length / perRow);
      units.forEach(([c, f], k) => { const r = Math.floor(k / perRow), j = k % perRow, n = Math.min(perRow, units.length - r * perRow); const x0 = cx - (n * (sz + gap) - gap) / 2 + j * (sz + gap), y0 = 66 - (rowsN - r) * (sz + gap); g += `<rect class="${c}" x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${(sz * f).toFixed(1)}" height="${sz}" rx="1.5"/>`; });
      g += `<text class="rt-lab" x="${cx}" y="202" text-anchor="middle">${label}</text>`;
      return g;
    }
    const ratioStr = (a, b) => `${nf(a)} : ${nf(b)}`;
    function draw() {
      const two = !!ref, cx = two ? 92 : 170;
      let g = glass(cx, s, w, cfg.name || (two ? 'Yours' : ''));
      if (two) g += glass(250, ref[0], ref[1], `${refName[0].toUpperCase()}${refName.slice(1)}, ${ratioStr(ref[0], ref[1])}`);
      g += `<rect class="rt-sy" x="8" y="6" width="10" height="10" rx="1.5"/><text x="23" y="15">a cup of syrup</text><rect class="rt-wa" x="128" y="6" width="10" height="10" rx="1.5"/><text x="143" y="15">a cup of water</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A glass of cordial made with ${nf(s)} cups of syrup and ${nf(w)} cups of water${two ? `, beside ${refName}, ${nf(ref[0])} cups of syrup and ${nf(ref[1])} cups of water` : ''}.`);
      const [p, q] = simplest(s, w);
      if (cfg.hide) { out.innerHTML = ''; note.textContent = ''; }
      else {
        const whole = Number.isInteger(s) && Number.isInteger(w);
        out.innerHTML = `${m(`syrup : water = ${ratioStr(s, w)}`)}${(p !== s || q !== w) ? ` <span class="al-nb">${m(`= ${p} : ${q}`)}</span>` : ''}`;
        const g2 = whole ? gcd(s, w) : 0, t = p + q;
        note.innerHTML = `${!whole ? `With halves, double both first: ${m(`${ratioStr(s, w)} = ${nf(s * 2)} : ${nf(w * 2)}`)}${(p !== s * 2) ? `, then divide both by ${gcd(s * 2, w * 2)}` : ''}. ` : g2 > 1 ? `Both divide by ${g2}, so in its simplest form it is ${p} : ${q}. ` : 'Already in its simplest form. '}Syrup is ${fr(p, t)} of the drink.${ref ? ` ${cmp()}` : ''}`;
      }
      note.classList.remove('bad');
    }
    function cmp() {
      const a = share(s, w), b = share(ref[0], ref[1]);
      return Math.abs(a - b) < 1e-9 ? `The same strength as ${refName}.` : a > b ? `Stronger than ${refName}: more syrup for each cup of water.` : `Weaker than ${refName}: less syrup for each cup of water.`;
    }
    let st1 = null, st2 = null;
    if (!cfg.static && cfg.vary !== false) {
      const cups = (v) => `${nf(v)} cup${v === 1 ? '' : 's'}`;
      st1 = stepper('cups of syrup', step, max, step, s, (v) => `${cups(v)} of syrup`, (v) => { s = v; draw(); ctx.changed(); });
      st2 = stepper('cups of water', step, max, step, w, (v) => `${cups(v)} of water`, (v) => { w = v; draw(); ctx.changed(); });
      rows.append(st1.box, st2.box);
    }
    draw();
    const G = cfg.goal || null;
    const solved = () => {
      if (!G || !G.same) return true;
      const [a, b] = G.same, same = Math.abs(s * b - w * a) < 1e-9;
      return same && (!G.total || Math.abs(s + w - G.total) < 1e-9) && (!G.differ || !(Math.abs(s - a) < 1e-9 && Math.abs(w - b) < 1e-9));
    };
    return {
      ready: () => true,
      check() {
        const ok = solved();
        if (ok || !G) return { ok: true };
        const [a, b] = G.same, d = share(s, w) - share(a, b);
        const msg = Math.abs(d) > 1e-9 ? `${d > 0 ? 'Stronger' : 'Weaker'} than ${nf(a)} : ${nf(b)}: ${d > 0 ? 'too much syrup' : 'too little syrup'} for each cup of water.`
          : G.total && Math.abs(s + w - G.total) > 1e-9 ? `The right strength, but ${nf(s + w)} cups in all, not ${G.total}.` : `That is ${nf(a)} : ${nf(b)} itself. Make the same strength with a different number of cups.`;
        note.textContent = msg; note.classList.add('bad');
        return { ok: false, msg };
      },
      retry() { draw(); },
      reveal() {
        if (G && G.same) { const [a, b] = G.same; const k = G.total ? G.total / (a + b) : (2 * Math.max(a, b) <= max ? 2 : 1); s = a * k; w = b * k; if (st1) { st1.set(s); st2.set(w); } }
        draw();
      },
      lock(on) { if (st1) { st1.lock(on); st2.lock(on); } },
    };
  });

  /* ---------- share: a comparison bar model ---------- */
  // cfg.parts: [3, 5] (or three), cfg.names, cfg.known: { what: 'total' | 'diff' | index, value, of: [i, j] for a difference }
  // (a difference is how many more j has than i; for two bars it defaults to the smaller and the larger), cfg.money ($ before
  // each value) or cfg.unit (' g' after it). Task: cfg.pick, he taps the units that stand for the known value; then one unit and
  // every part are worked out. Without pick (a figure, or the Simulate tab) the working shows at once, unless cfg.hide.
  S.widget('share', (host, cfg, ctx) => {
    const parts = cfg.parts || [3, 5], names = cfg.names || parts.map((_, k) => 'ABC'[k]), K = cfg.known || { what: 'total', value: 64 };
    const f = (v) => { if (!cfg.money) return `${nf(v)}${cfg.unit || ''}`; const r = Math.round(v * 100) / 100; return `$${Number.isInteger(r) ? r : r.toFixed(2)}`; };
    const pick = !!cfg.pick && !ctx.figure && !ctx.free && !cfg.static;
    const of = K.what === 'diff' ? (K.of || (parts[0] <= parts[1] ? [0, 1] : [1, 0])) : null;
    const target = new Set();
    parts.forEach((n, b) => { for (let u = 0; u < n; u++) {
      if (K.what === 'total' || (typeof K.what === 'number' && K.what === b) || (of && b === of[1] && u >= parts[of[0]])) target.add(`${b}:${u}`);
    } });
    const units = target.size, one = K.value / units;
    let picked = new Set(), solved = !pick && !cfg.hide, marked = false;
    const box = el('div', 'nw');
    box.innerHTML = '<svg class="rt-svg" role="group"></svg><div class="rt-out"></div><div class="nw-note"></div>';
    host.appendChild(box);
    const svg = box.querySelector('svg'), out = box.querySelector('.rt-out'), note = box.querySelector('.nw-note');
    const maxP = Math.max(...parts), L = Math.round(Math.max(40, 16 + 7.6 * Math.max(...names.map((n) => n.length)))), U = Math.min(40, Math.floor((340 - L - 70) / maxP)), RH = 34, GAP = K.what === 'total' ? 22 : 30, TOP = 36;
    const H = TOP + parts.length * (RH + GAP) + (K.what === 'total' ? 10 : 0);
    svg.setAttribute('viewBox', `0 0 340 ${H}`);
    const what = () => (K.what === 'total' ? `${f(K.value)} in all` : of ? `${names[of[1]]} has ${f(K.value)} more than ${names[of[0]]}` : `${names[K.what]} has ${f(K.value)}`);
    function draw() {
      let g = '';
      parts.forEach((n, b) => {
        const y = TOP + b * (RH + GAP);
        g += `<text class="rt-lab" x="${L - 8}" y="${y + RH / 2 + 5}" text-anchor="end">${names[b]}</text>`;
        for (let u = 0; u < n; u++) {
          const key = `${b}:${u}`, x = L + u * U;
          const cls = `rt-u k${b % 3}${picked.has(key) ? ' on' : ''}${marked && picked.has(key) && !target.has(key) ? ' bad' : ''}${marked && !picked.has(key) && target.has(key) ? ' miss' : ''}`;
          const inner = `<rect class="${cls}" x="${x}" y="${y}" width="${U}" height="${RH}"/>${solved ? `<text class="rt-uv" x="${x + U / 2}" y="${y + RH / 2 + 5}">${U >= 34 ? nf(one) : ''}</text>` : ''}`;
          g += pick && !solved ? `<g role="button" tabindex="0" data-k="${key}" aria-pressed="${picked.has(key)}" aria-label="${names[b]}, unit ${u + 1} of ${n}">${inner}</g>` : inner;
        }
        if (solved) g += `<text class="rt-bk" x="${L + n * U + 8}" y="${y + RH / 2 + 5}">${f(n * one)}</text>`;
      });
      // the known value, bracketed
      if (K.what === 'total') { const x = L + maxP * U + (solved ? 62 : 14), y0 = TOP, y1 = TOP + parts.length * (RH + GAP) - GAP; if (!solved) g += `<path class="rt-br" d="M${x - 6} ${y0}h6v${y1 - y0}h-6"/><text class="rt-bk" x="${x + 6}" y="${(y0 + y1) / 2 + 5}">${f(K.value)}</text>`; g += `<text x="${L}" y="${H - 4}">Together: ${f(K.value)}</text>`; }
      else { const b = of ? of[1] : K.what, y = TOP + b * (RH + GAP) - 6, x0 = L + (of ? parts[of[0]] : 0) * U, x1 = L + parts[b] * U; g += `<path class="rt-br" d="M${x0} ${y + 4}v-6h${x1 - x0}v6"/><text class="rt-bk" x="${(x0 + x1) / 2}" y="${y - 6}" text-anchor="middle">${of ? `${f(K.value)} more` : f(K.value)}</text>`; }
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A bar model: ${parts.map((n, b) => `${names[b]} ${n} unit${n === 1 ? '' : 's'}`).join(', ')}. ${what()}.`);
      out.innerHTML = m(`${names.join(' : ')} = ${parts.join(' : ')}`);
      if (solved) note.innerHTML = `${m(`${units} unit${units === 1 ? '' : 's'} = ${f(K.value)}`)}, so ${m(`1 unit = ${f(K.value)} ÷ ${units} = ${f(one)}`)}. ${parts.map((n, b) => `${names[b]}: ${m(`${n} × ${f(one)} = ${f(n * one)}`)}`).join('; ')}.`;
      else if (pick) note.textContent = picked.size ? `${picked.size} unit${picked.size === 1 ? '' : 's'} chosen.` : `Tap each unit that stands for: ${what()}.`;
      else note.textContent = '';
      note.classList.toggle('bad', marked && !solved);
    }
    const toggle = (g) => { if (!g || !pick || solved) return; const k = g.dataset.k; if (picked.has(k)) picked.delete(k); else picked.add(k); marked = false; draw(); ctx.changed(); const n = svg.querySelector(`[data-k="${k}"]`); if (n) n.focus(); };
    svg.addEventListener('click', (ev) => toggle(ev.target.closest('[role=button]')));
    svg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(ev.target.closest('[role=button]')); } });
    draw();
    const right = () => picked.size === target.size && [...target].every((k) => picked.has(k));
    return {
      ready: () => !pick || picked.size > 0,
      check() {
        if (!pick) return { ok: true };
        if (right()) { solved = true; marked = false; draw(); return { ok: true }; }
        marked = true; draw();
        const extra = [...picked].filter((k) => !target.has(k)).length, missing = [...target].filter((k) => !picked.has(k)).length;
        const msg = extra && missing ? 'Some of those units do not stand for it, and some that do are not chosen.' : extra ? `Too many: ${extra} of the units you chose ${extra === 1 ? 'does' : 'do'} not stand for it.` : `Not all of it: ${missing} more unit${missing === 1 ? '' : 's'} belong${missing === 1 ? 's' : ''} to it.`;
        return { ok: false, msg };
      },
      retry() { picked = new Set([...picked].filter((k) => target.has(k))); marked = false; draw(); },
      reveal() { picked = new Set(target); solved = true; marked = false; draw(); },
    };
  });

  /* ---------- pct: one quantity as a percentage of another ---------- */
  // cfg.a, cfg.b (b is 100%), cfg.aName, cfg.bName (as written in a sentence, 'last year'; capitalised where they start one), cfg.vary: ['a', 'b'], cfg.max (60), cfg.step (1), cfg.hide (no percentage
  // shown, for a question about it). Task: goal { pct } (make a that percentage of b). cfg.static.
  S.widget('pct', (host, cfg, ctx) => {
    let a = cfg.a == null ? 18 : cfg.a, b = cfg.b == null ? 24 : cfg.b;
    const max = cfg.max || 60, step = cfg.step || 1, aName = cfg.aName || 'A', bName = cfg.bName || 'B', u = cfg.unit || '';
    const cap = (t) => t[0].toUpperCase() + t.slice(1);
    const box = el('div', 'nw');
    box.innerHTML = '<svg class="rt-svg" viewBox="0 0 340 172" role="img"></svg><div class="rt-out"></div><div class="nw-note"></div><div class="rt-rows"></div>';
    host.appendChild(box);
    const svg = box.querySelector('svg'), out = box.querySelector('.rt-out'), note = box.querySelector('.nw-note'), rows = box.querySelector('.rt-rows');
    const pc = () => (a / b) * 100;
    function draw() {
      const X0 = 20, X1 = 320, top = (steppers.length ? max : Math.max(a, b, max * 0.5)) * 1.08, X = (v) => X0 + (X1 - X0) * v / top;
      let g = '';
      g += `<text class="rt-lab" x="${X0}" y="20">${cap(bName)}: ${nf(b)}${u}</text><rect class="rt-bar b" x="${X0}" y="28" width="${(X(b) - X0).toFixed(1)}" height="26" rx="3"/>`;
      g += `<text class="rt-lab" x="${X0}" y="80">${cap(aName)}: ${nf(a)}${u}</text><rect class="rt-bar a" x="${X0}" y="88" width="${Math.max(0, X(a) - X0).toFixed(1)}" height="26" rx="3"/>`;
      // the percentage scale, in quarters of b
      g += `<line class="rt-tk" x1="${X0}" y1="132" x2="${X1}" y2="132"/>`;
      for (let k = 0; k * b / 4 <= top + 1e-9; k++) { const x = X(k * b / 4); g += `<line class="rt-tk" x1="${x}" y1="128" x2="${x}" y2="${k % 4 ? 136 : 140}"/>`; if (k % 2 === 0 && (k * 25) <= 400) g += `<text class="rt-tl" x="${x}" y="156">${k * 25}%</text>`; }
      g += `<line class="rt-hund" x1="${X(b)}" y1="24" x2="${X(b)}" y2="140"/>`;
      if (!cfg.hide) g += `<line class="rt-tk" x1="${X(a)}" y1="86" x2="${X(a)}" y2="140" style="stroke:var(--subj);stroke-width:1.6"/>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Two bars: ${cap(bName)}, ${nf(b)}${u}, which is 100%, and ${aName}, ${nf(a)}${u}${cfg.hide ? '' : `, which is ${nd(pc())}% of it`}.`);
      if (cfg.hide) { out.innerHTML = m(`${fr(nf(a), nf(b))} × 100% = ?`); note.textContent = ''; }
      else {
        out.innerHTML = `${m(`${fr(nd(a), nd(b))} × 100%`)} <span class="al-nb">${m(`= ${nd(pc())}%`)}</span>`;
        note.textContent = `${cap(aName)} is ${nd(pc())}% of ${bName}${pc() > 100 + 1e-9 ? ': more than the whole of it' : Math.abs(pc() - 100) < 1e-9 ? ': exactly the same amount' : ''}.`;
      }
      note.classList.remove('bad');
    }
    const steppers = [];
    if (!cfg.static && cfg.vary && cfg.vary.length) cfg.vary.forEach((v) => {
      const s = stepper(v === 'a' ? aName : bName, step, max, step, v === 'a' ? a : b, (val) => `${cap(v === 'a' ? aName : bName)}: ${nf(val)}${u}`, (val) => { if (v === 'a') a = val; else b = val; draw(); ctx.changed(); }, ['Lower', 'Raise']);
      steppers.push([v, s]); rows.appendChild(s.box);
    });
    draw();
    const G = cfg.goal || null;
    return {
      ready: () => true,
      check() {
        if (!G || G.pct == null) return { ok: true };
        if (Math.abs(pc() - G.pct) < 1e-6) return { ok: true };
        const msg = `${cap(aName)} is ${nd(pc())}% of ${bName}: ${pc() < G.pct ? 'too small' : 'too big'} for ${G.pct}%.`;
        note.textContent = msg; note.classList.add('bad');
        return { ok: false, msg };
      },
      retry() { draw(); },
      reveal() { if (G && G.pct != null) { a = b * G.pct / 100; steppers.forEach(([v, s]) => { if (v === 'a') s.set(a); }); } draw(); },
      lock(on) { steppers.forEach(([, s]) => s.lock(on)); },
    };
  });

  /* ---------- pchange: up or down by a percentage ---------- */
  // cfg.base (80), cfg.pct (15), cfg.dir ('up' | 'down'), cfg.money or cfg.unit, cfg.vary ('pct' | 'base', one stepper),
  // cfg.step (1 for pct, 5 for base), cfg.range ([lo, hi] for the stepper; pct 0 to 40, base 20 to 200), cfg.hide ('new' | 'pct',
  // left as a question). Task: goal { value } (make the value after the change this) or goal { base } (find the value before).
  // The value before is always 100%; ticks mark each 10% of it. cfg.static.
  S.widget('pchange', (host, cfg, ctx) => {
    let base = cfg.base == null ? 80 : cfg.base, p = cfg.pct == null ? 15 : cfg.pct;
    const up = cfg.dir !== 'down', vary = cfg.static ? null : cfg.vary || null, H = cfg.hide || null;
    const range = cfg.range || (vary === 'base' ? [20, 200] : [0, up ? 40 : 60]), step = cfg.step || (vary === 'base' ? 5 : 1);
    const f = (v) => { const r = Math.round(v * 100) / 100; if (cfg.money) return `$${Number.isInteger(r) ? r : r.toFixed(2)}`; return `${r}${cfg.unit || ''}`; };
    const after = () => base * (up ? 100 + p : 100 - p) / 100;
    const box = el('div', 'nw');
    box.innerHTML = '<svg class="rt-svg" viewBox="0 0 340 170" role="img"></svg><div class="rt-out"></div><div class="nw-note"></div><div class="rt-rows"></div>';
    host.appendChild(box);
    const svg = box.querySelector('svg'), out = box.querySelector('.rt-out'), note = box.querySelector('.nw-note'), rows = box.querySelector('.rt-rows');
    // a fixed scale while he steps, so the bar he is not changing stays still
    const top = () => {
      if (vary === 'pct') return base * (up ? 1 + range[1] / 100 : 1);
      if (vary === 'base') return range[1] * (up ? 1 + p / 100 : 1);
      return Math.max(base, after());
    };
    function draw() {
      const X0 = 20, X1 = 316, T = top() * 1.04, X = (v) => X0 + (X1 - X0) * v / T, nv = after(), pa = up ? 100 + p : 100 - p;
      let g = '';
      g += `<text class="rt-lab" x="${X0}" y="20">Before: ${f(base)}, 100%</text><rect class="rt-bar b" x="${X0}" y="28" width="${(X(base) - X0).toFixed(1)}" height="26" rx="3"/>`;
      for (let k = 1; k * base / 10 < base - 1e-9; k++) { const x = X(k * base / 10); g += `<line class="rt-tk" x1="${x.toFixed(1)}" y1="${k % 5 ? 46 : 40}" x2="${x.toFixed(1)}" y2="54"/>`; }
      const shown = H === 'new' ? 'After: ?' : `After: ${f(nv)}${H === 'pct' ? '' : `, ${pa}%`}`;
      g += `<text class="rt-lab" x="${X0}" y="88">${shown}</text>`;
      const keep = Math.min(base, nv);
      g += `<rect class="rt-bar rt-keep" x="${X0}" y="96" width="${Math.max(0, X(keep) - X0).toFixed(1)}" height="26" rx="3"/>`;
      if (p > 1e-9) {
        const x0 = X(keep), x1 = X(Math.max(base, nv)), mid = (x0 + x1) / 2;
        g += up ? `<rect class="rt-bar a" x="${x0.toFixed(1)}" y="96" width="${(x1 - x0).toFixed(1)}" height="26" rx="3"/>` : `<rect class="rt-gone" x="${x0.toFixed(1)}" y="96" width="${(x1 - x0).toFixed(1)}" height="26" rx="3"/>`;
        if (H !== 'pct') g += `<text class="rt-ch" x="${Math.min(316, Math.max(40, mid)).toFixed(1)}" y="140" text-anchor="middle">${up ? '+' : MINUS}${p}%</text>`;
      }
      g += `<line class="rt-hund" x1="${X(base).toFixed(1)}" y1="24" x2="${X(base).toFixed(1)}" y2="128"/>`;
      g += `<text class="rt-tl" x="${X(base).toFixed(1)}" y="160">100%</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Two bars. Before: ${f(base)}, which is 100%. After ${up ? 'an increase' : 'a decrease'}${H === 'pct' ? '' : ` of ${p}%`}: ${H === 'new' ? 'not shown' : f(nv)}.`);
      const pct = H === 'pct' ? '?' : `${pa}%`;
      out.innerHTML = m(`${f(base)} × ${pct} = ${H === 'new' ? '?' : f(nv)}`);
      if (H) note.textContent = '';
      else note.textContent = p > 1e-9 ? `${up ? 'An increase' : 'A decrease'} of ${p}% of ${f(base)}, which is ${f(Math.abs(nv - base))}. ${vary === 'base' ? `So ${f(nv)} is ${pa}% of the value before.` : ''}`.trim() : 'No change yet: the value after is the whole of the value before, 100%.';
      note.classList.remove('bad');
    }
    let st = null;
    if (vary) {
      const show = vary === 'pct' ? (v) => `${v}% ${up ? 'increase' : 'decrease'}` : (v) => `Before: ${f(v)}`;
      st = stepper(vary === 'pct' ? `the percentage ${up ? 'increase' : 'decrease'}` : 'the value before', range[0], range[1], step, vary === 'pct' ? p : base, show,
        (v) => { if (vary === 'pct') p = v; else base = v; draw(); ctx.changed(); }, ['Lower', 'Raise']);
      rows.appendChild(st.box);
    }
    draw();
    const G = cfg.goal || null;
    return {
      ready: () => true,
      check() {
        if (!G) return { ok: true };
        if (G.value != null) {
          const v = after(); if (Math.abs(v - G.value) < 1e-6) return { ok: true };
          const msg = `After ${up ? 'an increase' : 'a decrease'} of ${p}%, it is ${f(v)}: too ${v > G.value ? 'high' : 'low'} for ${f(G.value)}.`;
          note.textContent = msg; note.classList.add('bad'); return { ok: false, msg };
        }
        if (G.base != null) {
          if (Math.abs(base - G.base) < 1e-6) return { ok: true };
          const msg = `Starting from ${f(base)}, ${up ? 'an increase' : 'a decrease'} of ${p}% gives ${f(after())}: too ${base > G.base ? 'high' : 'low'}.`;
          note.textContent = msg; note.classList.add('bad'); return { ok: false, msg };
        }
        return { ok: true };
      },
      retry() { draw(); },
      reveal() {
        if (G && G.value != null) { p = Math.round(Math.abs(G.value / base - 1) * 10000) / 100; if (st) st.set(p); }
        if (G && G.base != null) { base = G.base; if (st) st.set(base); }
        draw();
      },
      lock(on) { if (st) st.lock(on); },
    };
  });
})();
