/* =========================================================
   Secondary Studio: interactives for elements, compounds and
   mixtures (Lower Sec Chemistry)
   pbox        particle boxes. Each circle is a particle of an
               element, one shade for each element; circles drawn
               touching are chemically joined. A figure of one or
               more labelled boxes, or a task: build a box that is an
               element, a compound or a mixture
   ptable      the Periodic Table, periods 1 to 4: metals to the left
               of the staircase line, nonmetals to the right; chips
               pick out an element and say what it is like
   ironsulfur  iron filings and sulfur: stir, bring a magnet, heat.
               The mixture can be separated with a magnet; iron
               sulfide, formed on heating, cannot
   dissolve    a sugar cube dropped into water on a balance, timed,
               with a close up of the particles. The mass never changes
   saturate    add salt or potassium nitrate to 100 g of water until
               no more dissolves, at 20 to 80 °C
   Each follows the contract in AUTHORING.md. Class prefix: mz-
   The dissolving times are modelled, not measured: about 4 minutes
   for a 4 g cube in still water at 20 °C; granules take 0.3 of the
   time and icing sugar 0.12; stirring takes a quarter of the time;
   each 20 °C warmer halves it. The solubilities are standard data
   in grams per 100 g of water.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f = (v) => Math.round(v * 10) / 10;
  const num = (v, dp = 1) => { const r = +v.toFixed(dp); return (r < 0 ? '−' : '') + Math.abs(r).toFixed(dp); };
  const rows = (list) => list.map(([k, v]) => `<span>${k}</span><b>${v}</b>`).join('');
  const tint = (c, k = 72) => `color-mix(in srgb,${c} ${k}%,var(--paper))`;
  const chips = (list, cur, attr, aria) => `<div class="mz-chips" role="group" aria-label="${aria}">${list.map(([k, t]) => `<button class="mz-chip" type="button" data-${attr}="${k}" aria-pressed="${k === cur}">${t}</button>`).join('')}</div>`;
  /** A small seeded source of random numbers, so a drawing is the same every time. */
  const rng = (seed) => { let s = 7; for (const ch of String(seed)) s = (Math.imul(s, 31) + ch.charCodeAt(0)) >>> 0; s = s || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  const word = (n) => ['no', 'one', 'two', 'three', 'four', 'five', 'six'][n] || String(n);
  let uidN = 0;

  S.css('mixtures', `
.mz{width:100%;gap:10px}
.mz-stage{position:relative;width:100%;max-width:520px;line-height:0}
.mz-svg{width:100%;height:auto}
.mz-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.mz-svg text.key{font:600 13px var(--text);fill:var(--ink)}
.mz-svg text.big{font:600 15px var(--text);fill:var(--ink)}
.mz-svg text.sym{font:600 13.5px var(--text);fill:var(--ink);letter-spacing:-.2px}
.mz-svg text.leg{font:500 13.5px var(--text);fill:var(--ink2)}
.mz-svg text.num{font:500 13px var(--mono);fill:var(--ink)}
.mz-svg text.key,.mz-svg text.num,.mz-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.mz-svg .box{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.mz-svg .pa{fill:var(--subj);stroke:var(--ink);stroke-width:1.2}
.mz-svg .pb{fill:var(--paper);stroke:var(--ink);stroke-width:1.2}
.mz-svg .pc{fill:color-mix(in srgb,var(--ink) 52%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.mz-svg .glass{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.mz-svg .liq{fill:color-mix(in srgb,var(--physics) 13%,var(--paper))}
.mz-svg .body{fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.mz-svg .pan{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.mz-svg .lcd{fill:var(--paper);stroke:var(--ink3);stroke-width:1}
.mz-svg text.lcdt{font:500 19px var(--mono);fill:var(--ink)}
.mz-svg .line{stroke:var(--ink2);stroke-width:1.4;fill:none}
.mz-svg .faint{stroke:var(--ink3);stroke-width:1;fill:none;stroke-dasharray:3 3}
.mz-svg .bench{stroke:var(--line2);stroke-width:2}
.mz-svg .metal{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--line2);stroke-width:1}
.mz-svg .nonmetal{fill:var(--paper);stroke:var(--line2);stroke-width:1}
.mz-svg .stair{fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}
.mz-svg .ring{fill:none;stroke:var(--shu);stroke-width:2.6}
.mz-svg .magnet{fill:var(--shu);stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.mz-svg .pole{fill:color-mix(in srgb,var(--ink) 22%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.mz-svg .filing{stroke:#6f7176;stroke-width:1.6;stroke-linecap:round}
.mz-svg .rod{stroke:var(--ink2);stroke-width:3;stroke-linecap:round}
.mz-svg .swirl{fill:none;stroke:var(--subj);stroke-width:1.6;stroke-dasharray:4 3}
.mz-svg .crys{fill:var(--paper);stroke:var(--ink2);stroke-width:1.1}
.mz-svg .merc{fill:var(--shu)}
.mz-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.mz-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.mz-read b.w{font:600 15px var(--text)}
.mz-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mz-chip{appearance:none;font:600 14.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:10px;min-height:44px;padding:5px 12px;cursor:pointer;line-height:1.2}
.mz-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.mz-chip:disabled{opacity:.4;cursor:default}
.mz-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mz-pal{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;width:100%;max-width:520px}
.mz-pk{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);border-radius:12px;padding:4px 6px;background:var(--paper)}
.mz-pk svg{width:52px;height:32px;flex:none}
.mz-pk .c{font:500 17px var(--mono);min-width:24px;text-align:center;color:var(--ink)}
.mz-lab{font-size:15px;color:var(--ink2);min-width:70px;text-align:center}
.mz-log{list-style:none;margin:0;padding:0;font-size:14.5px;color:var(--ink2);display:grid;gap:2px;text-align:center}
.mz-log b{font:500 15px var(--mono);color:var(--ink)}
`);

  /** An SVG in a positioned box. */
  function stageOf(w, W, H, aria) {
    const st = el('div', 'mz-stage', `<svg class="mz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}"></svg>`);
    w.appendChild(st);
    return { st, svg: st.querySelector('svg') };
  }

  /* ---------- pbox: particle boxes ---------- */
  // Letters are elements: a is shaded in the subject colour, b is white, c is grey. A kind with one
  // letter is a particle of an element; letters drawn touching are chemically joined.
  const KIND = {
    a: { at: [['a', 0, 0]], add: 'a shaded particle on its own: one element', say: (n) => `${n} shaded particle${n === 1 ? '' : 's'} on ${n === 1 ? 'its' : 'their'} own` },
    b: { at: [['b', 0, 0]], add: 'a white particle on its own: one element', say: (n) => `${n} white particle${n === 1 ? '' : 's'} on ${n === 1 ? 'its' : 'their'} own` },
    c: { at: [['c', 0, 0]], add: 'a grey particle on its own: one element', say: (n) => `${n} grey particle${n === 1 ? '' : 's'} on ${n === 1 ? 'its' : 'their'} own` },
    a2: { at: [['a', -0.84, 0], ['a', 0.84, 0]], add: 'two shaded particles joined. They belong to the same element, so this is still one element', say: (n) => `${n} joined pair${n === 1 ? '' : 's'} of shaded particles` },
    b2: { at: [['b', -0.84, 0], ['b', 0.84, 0]], add: 'two white particles joined. They belong to the same element, so this is still one element', say: (n) => `${n} joined pair${n === 1 ? '' : 's'} of white particles` },
    c2: { at: [['c', -0.84, 0], ['c', 0.84, 0]], add: 'two grey particles joined. They belong to the same element, so this is still one element', say: (n) => `${n} joined pair${n === 1 ? '' : 's'} of grey particles` },
    ab: { at: [['a', -0.84, 0], ['b', 0.84, 0]], add: 'a shaded and a white particle, chemically joined: two elements combined, a compound', say: (n) => `${n} joined pair${n === 1 ? '' : 's'}, each one shaded and one white` },
    ac: { at: [['a', -0.84, 0], ['c', 0.84, 0]], add: 'a shaded and a grey particle, chemically joined: two elements combined, a compound', say: (n) => `${n} joined pair${n === 1 ? '' : 's'}, each one shaded and one grey` },
    bc: { at: [['b', -0.84, 0], ['c', 0.84, 0]], add: 'a white and a grey particle, chemically joined: two elements combined, a compound', say: (n) => `${n} joined pair${n === 1 ? '' : 's'}, each one white and one grey` },
    ab2: { at: [['b', -1.3, 0.75], ['b', 1.3, 0.75], ['a', 0, 0]], add: 'a shaded particle joined to two white ones: two elements combined, a compound', say: (n) => `${n} joined group${n === 1 ? '' : 's'} of one shaded and two white particles` },
    cb2: { at: [['b', -1.3, 0.75], ['b', 1.3, 0.75], ['c', 0, 0]], add: 'a grey particle joined to two white ones: two elements combined, a compound', say: (n) => `${n} joined group${n === 1 ? '' : 's'} of one grey and two white particles` },
  };
  const elemsOf = (k) => [...new Set(KIND[k].at.map((p) => p[0]))];
  const isEl = (k) => elemsOf(k).length === 1;
  function partSVG(k, x, y, r, ang) {
    const c = Math.cos(ang), s = Math.sin(ang);
    return KIND[k].at.map(([e, dx, dy]) => `<circle class="p${e}" cx="${f(x + (dx * c - dy * s) * r)}" cy="${f(y + (dx * s + dy * c) * r)}" r="${r}"/>`).join('');
  }
  function classify(parts) {
    const ks = Object.keys(parts).filter((k) => parts[k] > 0);
    if (!ks.length) return { kind: 'empty', ks, els: 0, cps: 0 };
    const els = ks.filter(isEl).length, cps = ks.length - els;
    return { kind: ks.length === 1 ? (els ? 'element' : 'compound') : 'mixture', ks, els, cps };
  }
  function describe(c) {
    if (c.kind === 'empty') return 'an empty box';
    if (c.kind === 'element') return 'one element';
    if (c.kind === 'compound') return 'one compound';
    const bits = [];
    if (c.els) bits.push(c.els === 1 ? 'an element' : `${word(c.els)} elements`);
    if (c.cps) bits.push(c.cps === 1 ? 'a compound' : `${word(c.cps)} compounds`);
    return `a mixture of ${bits.join(' and ')}`;
  }
  /** Slots in a grid, shuffled by a seed, so a mixture looks mixed and a drawing never changes. */
  function slotsIn(bx, by, bw, bh, r, seed) {
    const cell = 4.5 * r, cols = Math.max(1, Math.floor(bw / cell)), rn = Math.max(1, Math.floor(bh / cell)), R = rng(seed), out = [];
    for (let j = 0; j < rn; j++) for (let i = 0; i < cols; i++) out.push([bx + (bw - cols * cell) / 2 + (i + 0.5) * cell, by + (bh - rn * cell) / 2 + (j + 0.5) * cell]);
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out.map(([x, y]) => ({ x: x + (R() - 0.5) * 0.2 * cell, y: y + (R() - 0.5) * 0.2 * cell, a: Math.floor(R() * 6) * Math.PI / 6 }));
  }
  const seqOf = (parts) => { const s = []; Object.keys(parts).forEach((k) => { for (let i = 0; i < (parts[k] || 0); i++) s.push(k); }); return s; };
  const ariaOf = (parts) => { const ks = Object.keys(parts).filter((k) => parts[k] > 0 && KIND[k]); return ks.length ? ks.map((k) => KIND[k].say(parts[k])).join(', and ') : 'nothing'; };

  S.widget('pbox', (host, cfg, ctx) => {
    const w = el('div', 'nw mz'); host.appendChild(w);
    // A figure of several labelled boxes.
    if (cfg.boxes) {
      const n = cfg.boxes.length, cols = n === 3 ? 3 : Math.min(n, 2), rb = Math.ceil(n / cols), W = 340, gap = 12;
      const bw = (W - (cols - 1) * gap) / cols, bh = cols === 3 ? 104 : 118, r = cols === 3 ? 6.5 : 8, H = rb * (bh + 26) + 2;
      const stage = stageOf(w, W, H, cfg.boxes.map((b) => `Box ${b.label}: ${ariaOf(b.parts)}`).join('. '));
      let h = '';
      cfg.boxes.forEach((b, i) => {
        const cx = i % cols, cy = Math.floor(i / cols), lastRow = cy === rb - 1, inRow = lastRow ? n - cy * cols : cols;
        const x = (W - (inRow * bw + (inRow - 1) * gap)) / 2 + cx * (bw + gap), y = 2 + cy * (bh + 26);
        h += `<rect class="box" x="${f(x)}" y="${f(y)}" width="${f(bw)}" height="${bh}" rx="6"/>`;
        const sl = slotsIn(x + 4, y + 4, bw - 8, bh - 8, r, b.label + JSON.stringify(b.parts));
        seqOf(b.parts).slice(0, sl.length).forEach((k, j) => { h += partSVG(k, sl[j].x, sl[j].y, r, sl[j].a); });
        h += `<text class="key" x="${f(x + bw / 2)}" y="${f(y + bh + 18)}" text-anchor="middle">${b.label}</text>`;
      });
      stage.svg.innerHTML = h;
      if (cfg.note) w.appendChild(el('div', 'nw-note', cfg.note));
      return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
    }
    // One box: a figure, or a box he fills.
    const W = 340, H = 168, r = 10, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static || !cfg.kinds;
    const kinds = (cfg.kinds || []).filter((k) => KIND[k]), max = cfg.max || 12;
    const SL = slotsIn(24, 10, 292, 148, r, cfg.seed || 'box');
    let seq = seqOf(cfg.parts || {}), frozen = fixed, said = '';
    const stage = stageOf(w, W, H, 'A box of particles');
    const read = el('div', 'mz-read'); w.appendChild(read);
    let pal = null;
    if (!fixed) {
      pal = el('div', 'mz-pal');
      pal.innerHTML = kinds.map((k) => `<div class="mz-pk"><svg class="mz-svg" viewBox="0 0 52 32" aria-hidden="true">${partSVG(k, 26, k.length === 3 ? 13 : 16, 7, 0)}</svg><button class="nw-step" type="button" data-k="${k}" data-d="-1" aria-label="Take out one: ${KIND[k].add.split(':')[0].split('.')[0]}">−</button><span class="c" data-c="${k}">0</span><button class="nw-step" type="button" data-k="${k}" data-d="1" aria-label="Add one: ${KIND[k].add.split(':')[0].split('.')[0]}">+</button></div>`).join('');
      w.appendChild(pal);
      pal.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-k]'); if (!b || frozen) return;
        const k = b.dataset.k;
        if (+b.dataset.d > 0) { if (seq.length >= max) { said = 'full'; draw(); return; } seq.push(k); said = 'add:' + k; }
        else { const i = seq.lastIndexOf(k); if (i < 0) return; seq.splice(i, 1); said = 'out:' + k; }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const parts = () => { const p = {}; seq.forEach((k) => { p[k] = (p[k] || 0) + 1; }); return p; };
    function draw() {
      const p = parts(), c = classify(p);
      let h = `<rect class="box" x="18" y="4" width="304" height="160" rx="8"/>`;
      seq.slice(0, SL.length).forEach((k, j) => { h += partSVG(k, SL[j].x, SL[j].y, r, SL[j].a); });
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', `A box holding ${ariaOf(p)}`);
      const list = [['Particles', String(seq.length)], ['Kinds of particle', String(c.ks.length)]];
      if (!goal) list.push(['What it is', `<span style="font:600 15px var(--text)">${describe(c)}</span>`]);
      read.innerHTML = rows(list);
      if (pal) {
        kinds.forEach((k) => { pal.querySelector(`[data-c="${k}"]`).textContent = String(p[k] || 0); });
        pal.querySelectorAll('button[data-k]').forEach((b) => { b.disabled = frozen || (+b.dataset.d < 0 ? !p[b.dataset.k] : seq.length >= max); });
      }
      note.classList.remove('bad');
      if (said.startsWith('add:')) note.textContent = `Added ${KIND[said.slice(4)].add}.`;
      else if (said.startsWith('out:')) note.textContent = seq.length ? 'One taken out.' : 'The box is empty.';
      else if (said === 'full') note.textContent = `The box holds ${max} at most.`;
      else note.textContent = fixed ? '' : 'Each circle is a particle of an element. Circles drawn touching are chemically joined.';
    }
    draw();
    const target = () => (goal.kind === 'mixture' ? { kind: 'mixture', els: (goal.of || []).filter((x) => x === 'element').length, cps: (goal.of || []).filter((x) => x === 'compound').length } : { kind: goal.kind, els: 0, cps: 0 });
    return {
      ready: () => seq.length > 0,
      check() {
        if (!goal) return { ok: true };
        const c = classify(parts()), t = target(), min = goal.min || 1;
        if (seq.length < min) return { ok: false, msg: `Use at least ${min} particles. There ${seq.length === 1 ? 'is' : 'are'} ${seq.length} so far.` };
        if (c.kind === t.kind && (t.kind !== 'mixture' || !goal.of || (c.els === t.els && c.cps === t.cps))) return { ok: true };
        if (t.kind === 'element') return { ok: false, msg: c.kind === 'compound' ? 'Each particle here has two elements joined, so this is a compound. An element has particles of one element only.' : 'There is more than one kind of particle here, so this is a mixture. An element is one substance.' };
        if (t.kind === 'compound') {
          if (c.kind === 'element') return { ok: false, msg: 'Every particle here belongs to one element. A compound needs two or more elements, chemically joined.' };
          return { ok: false, msg: c.cps ? 'There is more than one kind of particle here, so this is a mixture. A compound is one substance: every particle the same.' : 'These elements sit side by side but are not joined, so they are only mixed. In a compound the elements are chemically joined.' };
        }
        if (c.kind !== 'mixture') return { ok: false, msg: `Every particle here is the same, so this is ${describe(c)}. A mixture has two or more different substances in it.` };
        return { ok: false, msg: `This is ${describe(c)}. You need ${describe(t)}.` };
      },
      retry() {},
      reveal() {
        if (!goal) return;
        const t = target(), min = Math.max(goal.min || 1, 4), singles = kinds.filter(isEl), multis = kinds.filter((k) => !isEl(k));
        const pick = t.kind === 'element' ? [singles[0] || multis[0]] : t.kind === 'compound' ? [multis[0]] : [...singles.slice(0, t.els), ...multis.slice(0, t.cps)];
        seq = [];
        for (let i = 0; seq.length < Math.min(max, Math.max(min, pick.length * 3)); i++) seq.push(pick[i % pick.length]);
        said = ''; draw();
      },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });
  S.particleBox = { classify, describe, KIND };

  /* ---------- ptable: the Periodic Table, periods 1 to 4 ---------- */
  // [symbol, period, column, name]. The nonmetals are those to the right of the staircase line, and hydrogen.
  const PT = [['H', 1, 1, 'hydrogen'], ['He', 1, 18, 'helium'],
    ['Li', 2, 1, 'lithium'], ['Be', 2, 2, 'beryllium'], ['B', 2, 13, 'boron'], ['C', 2, 14, 'carbon'], ['N', 2, 15, 'nitrogen'], ['O', 2, 16, 'oxygen'], ['F', 2, 17, 'fluorine'], ['Ne', 2, 18, 'neon'],
    ['Na', 3, 1, 'sodium'], ['Mg', 3, 2, 'magnesium'], ['Al', 3, 13, 'aluminium'], ['Si', 3, 14, 'silicon'], ['P', 3, 15, 'phosphorus'], ['S', 3, 16, 'sulfur'], ['Cl', 3, 17, 'chlorine'], ['Ar', 3, 18, 'argon'],
    ['K', 4, 1, 'potassium'], ['Ca', 4, 2, 'calcium'], ['Sc', 4, 3, 'scandium'], ['Ti', 4, 4, 'titanium'], ['V', 4, 5, 'vanadium'], ['Cr', 4, 6, 'chromium'], ['Mn', 4, 7, 'manganese'], ['Fe', 4, 8, 'iron'], ['Co', 4, 9, 'cobalt'], ['Ni', 4, 10, 'nickel'], ['Cu', 4, 11, 'copper'], ['Zn', 4, 12, 'zinc'], ['Ga', 4, 13, 'gallium'], ['Ge', 4, 14, 'germanium'], ['As', 4, 15, 'arsenic'], ['Se', 4, 16, 'selenium'], ['Br', 4, 17, 'bromine'], ['Kr', 4, 18, 'krypton']];
  const NONMETAL = new Set(['H', 'He', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Si', 'P', 'S', 'Cl', 'Ar', 'As', 'Se', 'Br', 'Kr']);
  const FACT = {
    H: 'a nonmetal, placed on the left. The lightest element: a colourless gas that burns.',
    He: 'a nonmetal: an unreactive gas, lighter than air, used to fill balloons.',
    C: 'a nonmetal. Diamond and graphite are both made of carbon alone.',
    O: 'a nonmetal: a colourless gas that living things need to respire and that fuels need to burn.',
    Na: 'a metal, soft enough to cut with a knife, that reacts violently with water.',
    Mg: 'a metal that burns with a dazzling white flame.',
    Al: 'a light metal that conducts electricity, used for drink cans and aircraft.',
    S: 'a nonmetal: a yellow solid that does not conduct electricity.',
    Cl: 'a nonmetal: a poisonous, greenish yellow gas.',
    Fe: 'a metal, attracted by a magnet; most steel is mainly iron.',
    Cu: 'a metal that conducts electricity very well, used for electrical wires.',
    Zn: 'a metal, used to coat iron and steel so that they do not rust.',
  };
  S.widget('ptable', (host, cfg, ctx) => {
    const cw = 19.6, ch = 26, x0 = 3, y0 = 3, W = 359, H = 158;
    const picks = (cfg.pick === false || cfg.static) ? [] : (cfg.pick || ['H', 'He', 'C', 'O', 'Na', 'Al', 'S', 'Cl', 'Fe', 'Cu']).filter((s) => FACT[s]);
    let cur = null;
    const w = el('div', 'nw mz'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'The Periodic Table, periods 1 to 4. The metals are shaded, to the left of a staircase line; the nonmetals are on the right, with hydrogen on the left');
    let ctl = null;
    if (picks.length) { ctl = el('div', 'nw'); ctl.innerHTML = chips(picks.map((s) => [s, PT.find((e) => e[0] === s)[3].replace(/^./, (c) => c.toUpperCase())]), null, 'el', 'Choose an element'); w.appendChild(ctl); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const X = (c) => x0 + c * cw, Y = (r) => y0 + r * ch;
    function draw() {
      let h = '';
      PT.forEach(([s, p, c]) => { h += `<rect class="${NONMETAL.has(s) ? 'nonmetal' : 'metal'}" x="${X(c - 1) + 0.6}" y="${Y(p - 1) + 0.6}" width="${cw - 1.2}" height="${ch - 1.2}" rx="2"/><text class="sym" x="${X(c - 1) + cw / 2}" y="${Y(p - 1) + 18}" text-anchor="middle">${s}</text>`; });
      h += `<path class="stair" d="M${X(12)} ${Y(1)}V${Y(2)}H${X(13)}V${Y(3)}H${X(14)}V${Y(4)}"/>`;
      (cfg.mark || []).concat(cur ? [cur] : []).forEach((s) => { const e = PT.find((q) => q[0] === s); if (e) h += `<rect class="ring" x="${X(e[2] - 1) - 0.5}" y="${Y(e[1] - 1) - 0.5}" width="${cw + 1}" height="${ch + 1}" rx="3"/>`; });
      const ly = Y(4) + 20;
      h += `<rect class="metal" x="${X(0)}" y="${ly}" width="16" height="16" rx="2"/><text class="leg" x="${X(0) + 22}" y="${ly + 13}">metals</text>`;
      h += `<rect class="nonmetal" x="${X(5)}" y="${ly}" width="16" height="16" rx="2"/><text class="leg" x="${X(5) + 22}" y="${ly + 13}">nonmetals</text>`;
      h += `<path class="stair" d="M${X(10)} ${ly}v8h10v8"/><text class="leg" x="${X(10) + 18}" y="${ly + 13}">the staircase line</text>`;
      stage.svg.innerHTML = h;
      if (ctl) ctl.querySelectorAll('[data-el]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.el === cur)));
      if (cur) { const e = PT.find((q) => q[0] === cur); note.textContent = `${e[3].replace(/^./, (c) => c.toUpperCase())} (${e[0]}): ${FACT[cur]}`; }
      else note.textContent = picks.length ? 'Choose an element to find it on the table.' : (cfg.note || '');
    }
    if (ctl) ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-el]'); if (!b) return; cur = b.dataset.el; draw(); ctx.changed(); });
    draw();
    return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} };
  });
  S.ptable = { PT, NONMETAL };

  /* ---------- ironsulfur: a mixture and a compound of iron and sulfur ---------- */
  const SULF = '#d6b02c', IRON = '#74767b', FES = '#2b2927', GLOW = '#e2602a';
  const MOUND = 'M94 121C110 101 190 101 206 121Q150 129 94 121Z';
  const MOUND_L = 'M96 121C104 104 140 104 147 121Q122 125 96 121Z', MOUND_R = 'M153 121C160 104 196 104 204 121Q178 125 153 121Z';
  const LUMPY = 'M96 121C102 109 116 112 126 105C140 99 160 103 172 102C186 103 198 111 204 121Q150 129 96 121Z';
  S.widget('ironsulfur', (host, cfg, ctx) => {
    const W = 340, H = 202, start = cfg.start || 'apart', goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const uid = 'mz' + (++uidN);
    let st = start, mag = !!cfg.magnet, glow = null, raf = 0, said = cfg.magnet ? 'mag' : '', frozen = fixed;
    if (mag && (st === 'apart' || st === 'mixed')) st = 'separated';
    const w = el('div', 'nw mz'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'Iron filings and sulfur in an evaporating dish, with a magnet');
    const read = el('div', 'mz-read'); w.appendChild(read);
    let ctl = null;
    if (!fixed) {
      const acts = cfg.actions || ['stir', 'mag', 'heat', 'reset'];
      const B = { stir: '<button class="btn small" type="button" data-a="stir">Stir together</button>', mag: '<button class="btn small" type="button" data-a="mag">Bring the magnet</button>', heat: '<button class="btn small" type="button" data-a="heat">Heat strongly</button>', reset: '<button class="btn small quiet" type="button" data-a="reset">Start again</button>' };
      ctl = el('div', 'mz-btns', acts.filter((a) => B[a]).map((a) => B[a]).join(''));
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-a]'); if (!b || frozen || glow != null) return;
        const a = b.dataset.a;
        if (a === 'stir') { mag = false; st = 'mixed'; said = 'stir'; }
        else if (a === 'mag') {
          mag = !mag;
          if (mag && (st === 'apart' || st === 'mixed')) { st = 'separated'; said = 'pull'; }
          else said = mag ? 'mag' : 'away';
        } else if (a === 'heat') { heat(); return; }
        else if (a === 'reset') { st = start; mag = false; said = ''; }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function specks(n) {
      const R = rng('iron'); let h = '';
      for (let i = 0; i < n; i++) { const x = 104 + R() * 92, t = (x - 94) / 112, top = 121 - 30 * Math.sin(Math.PI * t) * 0.62, y = top + 3 + R() * (119 - top - 3), a = R() * Math.PI; h += `<line class="filing" x1="${f(x)}" y1="${f(y)}" x2="${f(x + 3.4 * Math.cos(a))}" y2="${f(y + 3.4 * Math.sin(a))}"/>`; }
      return h;
    }
    function magnetSVG(x, yb, iron) {
      let h = `<path class="magnet" d="M${x - 25} ${yb}V${yb - 32}A25 25 0 0 1 ${x + 25} ${yb - 32}V${yb}H${x + 11}V${yb - 32}A11 11 0 0 0 ${x - 11} ${yb - 32}V${yb}Z"/>`;
      h += `<rect class="pole" x="${x - 25}" y="${yb - 9}" width="14" height="9"/><rect class="pole" x="${x + 11}" y="${yb - 9}" width="14" height="9"/>`;
      if (iron) { const R = rng('bristle'); [x - 18, x + 18].forEach((cx) => { for (let i = 0; i < 9; i++) { const xx = cx - 7 + R() * 14, len = 4 + R() * 7; h += `<line class="filing" x1="${f(xx)}" y1="${yb}" x2="${f(xx + (R() - 0.5) * 4)}" y2="${f(yb + len)}"/>`; } }); }
      return h;
    }
    function draw() {
      let h = `<line class="bench" x1="10" y1="196" x2="330" y2="196"/>`;
      if (glow != null) h += `<path d="M150 150C139 166 143 180 150 186C157 180 161 166 150 150Z" style="fill:${tint(GLOW, 75)};stroke:var(--shu);stroke-width:1.2"/><rect class="body" x="142" y="186" width="16" height="10" rx="2"/>`;
      // the evaporating dish, drawn at 1.35 times its size about the middle of its rim
      h += `<g transform="translate(150 100) scale(1.35) translate(-150 -117)"><path class="pan" d="M78 117Q150 186 222 117Z"/>`;
      if (st === 'apart') h += `<path d="${MOUND_L}" style="fill:${tint(IRON, 80)};stroke:var(--ink2);stroke-width:1"/>${specks(0)}<path d="${MOUND_R}" style="fill:${tint(SULF, 88)};stroke:var(--ink2);stroke-width:1"/>`;
      else if (st === 'mixed') h += `<path d="${MOUND}" style="fill:${tint(SULF, 80)};stroke:var(--ink2);stroke-width:1"/>${specks(46)}`;
      else if (st === 'separated') h += `<path d="${MOUND}" style="fill:${tint(SULF, 88)};stroke:var(--ink2);stroke-width:1"/>`;
      else h += `<path d="${LUMPY}" style="fill:${FES};stroke:var(--ink);stroke-width:1.2"/>`;
      if (glow != null) {
        const front = 94 + glow * 124;
        h += `<clipPath id="${uid}"><path d="${MOUND}"/></clipPath><g clip-path="url(#${uid})"><rect x="90" y="96" width="${f(Math.max(0, front - 90))}" height="34" style="fill:${GLOW}"/><rect x="90" y="96" width="${f(Math.max(0, front - 150))}" height="34" style="fill:${FES}"/></g>`;
      }
      h += `<ellipse cx="150" cy="117" rx="72" ry="6" style="fill:none;stroke:var(--ink2);stroke-width:1.2"/></g>`;
      if (st === 'apart') h += `<text class="key" x="110" y="168" text-anchor="middle">iron filings</text><text class="key" x="194" y="168" text-anchor="middle">sulfur</text>`;
      if (st === 'compound' && glow == null) h += `<text class="key" x="150" y="168" text-anchor="middle">iron sulfide</text>`;
      // the magnet: over the dish, or resting on the right
      h += mag ? magnetSVG(150, 72, st === 'separated') : magnetSVG(290, 150, st === 'separated');
      stage.svg.innerHTML = h;
      const what = { apart: 'iron and sulfur, side by side', mixed: 'a mixture of iron and sulfur', separated: 'sulfur only', compound: 'iron sulfide' }[st];
      read.innerHTML = rows([['In the dish', `<span style="font:600 15px var(--text)">${what}</span>`], ['On the magnet', `<span style="font:600 15px var(--text)">${st === 'separated' ? 'iron filings' : 'nothing'}</span>`]]);
      stage.svg.setAttribute('aria-label', `An evaporating dish holding ${what}. ${mag ? 'A magnet is held over it.' : 'A magnet rests beside it.'}${st === 'separated' ? ' Iron filings cling to the magnet.' : ''}`);
      if (ctl) {
        const q = (a) => ctl.querySelector(`[data-a="${a}"]`) || {};
        q('stir').disabled = frozen || glow != null || st === 'mixed' || st === 'compound';
        q('mag').textContent = mag ? 'Take the magnet away' : 'Bring the magnet';
        q('mag').disabled = frozen || glow != null;
        q('heat').disabled = frozen || glow != null || st !== 'mixed' || mag;
        q('reset').disabled = frozen || glow != null || (st === start && !mag);
      }
      const N = {
        '': { apart: 'Grey iron filings and yellow sulfur powder, side by side in a dish.', mixed: 'Iron filings and sulfur powder, stirred together.', separated: 'The iron filings are on the magnet; the sulfur is in the dish.', compound: 'Iron sulfide: a black solid.' }[st],
        stir: 'Stirred together. You can still see grey specks of iron among the yellow sulfur: nothing new has formed.',
        pull: 'The magnet pulls the iron filings out, and the yellow sulfur is left behind. In a mixture, each substance keeps its own properties.',
        away: st === 'separated' ? 'The iron filings stay on the magnet. Stir them back in to make the mixture again.' : st === 'compound' ? 'The iron sulfide stays in the dish.' : 'The magnet is put down.',
        mag: st === 'compound' ? 'Nothing is pulled out. The iron is chemically combined with the sulfur: iron sulfide is a new substance, and it is not attracted by the magnet.' : 'The magnet is over the dish.',
        glow: 'Heated strongly, the mixture glows red, and the glow spreads right through it.',
        made: 'A black solid is left: iron sulfide, a compound of iron and sulfur. It looks like neither element.',
      };
      note.textContent = N[said] || N[''];
    }
    function heat() {
      said = 'glow'; glow = 0; draw();
      const done = () => { glow = null; st = 'compound'; said = 'made'; draw(); ctx.changed(); };
      if (S.reducedMotion()) { done(); return; }
      const t0 = performance.now();
      const step = (t) => {
        if (!host.isConnected) { raf = 0; return; }
        glow = Math.min(1, (t - t0) / 1800); draw();
        if (glow < 1) raf = requestAnimationFrame(step); else { raf = 0; done(); }
      };
      raf = requestAnimationFrame(step);
    }
    draw();
    return {
      ready: () => !goal || st !== start || mag,
      check() {
        if (!goal) return { ok: true };
        if (goal === 'compound') {
          if (st === 'compound') return { ok: true };
          return { ok: false, msg: st === 'separated' ? 'The magnet has taken the iron out again. Mix the two, then make them combine.' : 'The iron and sulfur are only mixed. What does it take to make them combine?' };
        }
        if (goal === 'separate') {
          if (st === 'separated') return { ok: true };
          return { ok: false, msg: st === 'compound' ? 'Iron sulfide is a compound, so a magnet cannot pull the iron out of it. Start again.' : 'The iron is still in the dish. Which property of iron could you use?' };
        }
        return { ok: true };
      },
      retry() {},
      reveal() { if (raf) cancelAnimationFrame(raf); raf = 0; glow = null; if (goal === 'compound') { st = 'compound'; mag = false; said = 'made'; } else if (goal === 'separate') { st = 'separated'; mag = true; said = 'pull'; } draw(); },
      lock(on) { frozen = on || fixed; draw(); },
      destroy() { if (raf) cancelAnimationFrame(raf); raf = 0; },
    };
  });

  /* ---------- dissolve: how fast a sugar cube dissolves ---------- */
  const FORMS = { cube: { name: 'a sugar cube', short: 'cube', k: 1 }, granules: { name: 'granulated sugar', short: 'granules', k: 0.3 }, powder: { name: 'icing sugar', short: 'icing sugar', k: 0.12 } };
  const dissolveTime = (form, temp, stir) => Math.max(1, Math.round(240 * FORMS[form].k * (stir ? 0.25 : 1) * Math.pow(2, -(temp - 20) / 20)));
  /** The close up: closely packed particles of water, with a block of sugar particles that swap places with them as it dissolves. */
  function closeUp(cx, cy, R) {
    const d = 10.4, pts = [];
    for (let j = -6; j <= 6; j++) for (let i = -7; i <= 7; i++) { const x = cx + (i + (j % 2 ? 0.5 : 0)) * d, y = cy + j * d * 0.87; if (Math.hypot(x - cx, y - cy) < R - 6) pts.push([x, y]); }
    const seed = rng('water'), home = [cx - 14, cy + R - 20];
    const order = pts.map((p, i) => i).sort((a, b) => Math.hypot(pts[a][0] - home[0], pts[a][1] - home[1]) - Math.hypot(pts[b][0] - home[0], pts[b][1] - home[1]));
    const sugar = order.slice(0, 12), far = order.slice(30).filter(() => seed() < 0.5).slice(0, 12);
    while (far.length < 12) far.push(order[order.length - 1 - far.length]);
    const jit = pts.map(() => [(seed() - 0.5) * 2.6, (seed() - 0.5) * 2.6]);
    // sugar k moves to far[k]'s place; that water particle moves into the sugar's place. The top of the block leaves first.
    const leave = sugar.map((s, k) => k).sort((a, b) => pts[sugar[a]][1] - pts[sugar[b]][1]);
    return (p) => {
      const pos = pts.map((q, i) => [q[0] + jit[i][0], q[1] + jit[i][1]]);
      const isSugar = new Set();
      leave.forEach((k, rank) => {
        const t0 = rank / 12 * 0.8, q = clamp((p - t0) / 0.2, 0, 1), e = q * q * (3 - 2 * q);
        const a = sugar[k], b = far[k], A = pts[a], B = [pts[b][0] + jit[b][0], pts[b][1] + jit[b][1]];
        pos[a] = [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e];
        pos[b] = [B[0] + (A[0] - B[0]) * e, B[1] + (A[1] - B[1]) * e];
        isSugar.add(a);
      });
      let h = '';
      pos.forEach((q, i) => { if (!isSugar.has(i)) h += `<circle class="pb" cx="${f(q[0])}" cy="${f(q[1])}" r="4.5"/>`; });
      isSugar.forEach((i) => { h += `<circle class="pa" cx="${f(pos[i][0])}" cy="${f(pos[i][1])}" r="4.5"/>`; });
      return h;
    };
  }
  S.widget('dissolve', (host, cfg, ctx) => {
    const W = 340, H = 236, uid = 'mz' + (++uidN);
    const forms = (cfg.forms || ['cube', 'granules', 'powder']).filter((k) => FORMS[k]), temps = cfg.temps || [20, 40, 60, 80];
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static, mass = 4;
    let form = forms.includes(cfg.form) ? cfg.form : forms[0], temp = temps.includes(cfg.temp) ? cfg.temp : temps[0], stir = !!cfg.stir;
    let phase = cfg.done ? 'done' : 'ready', p = cfg.done ? 1 : 0, t = 0, last = cfg.done ? dissolveTime(form, temp, stir) : null, raf = 0, frozen = fixed, said = '';
    const log = [];
    const zoom = closeUp(270, 92, 60);
    const w = el('div', 'nw mz'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A beaker of water and a dish of sugar on a balance, with a close up of the particles');
    const read = el('div', 'mz-read'); w.appendChild(read);
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw');
      ctl.innerHTML = (forms.length > 1 ? chips(forms.map((k) => [k, FORMS[k].short.replace(/^./, (c) => c.toUpperCase())]), form, 'form', 'Sugar') : '') +
        `<div class="nw-ctl">${temps.length > 1 ? `<button class="nw-step" type="button" data-t="-1" aria-label="Cooler water">−</button><span class="mz-lab" data-tl></span><button class="nw-step" type="button" data-t="1" aria-label="Warmer water">+</button>` : ''}<button class="mz-chip" type="button" data-stir aria-pressed="${stir}">Stir</button></div>` +
        '<div class="mz-btns"><button class="btn subj" type="button" data-go>Drop it in</button></div>';
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen || phase === 'run') return;
        if (b.dataset.form) { if (b.dataset.form === form) return; form = b.dataset.form; reset(); }
        else if (b.dataset.t) { const i = clamp(temps.indexOf(temp) + +b.dataset.t, 0, temps.length - 1); if (temps[i] === temp) return; temp = temps[i]; reset(); }
        else if (b.hasAttribute('data-stir')) { stir = !stir; reset(); }
        else if (b.hasAttribute('data-go')) { if (phase === 'done') { reset(); said = 'again'; draw(); ctx.changed(); return; } run(); return; }
        said = 'set'; draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const logBox = el('ul', 'mz-log'); w.appendChild(logBox);
    function reset() { if (raf) cancelAnimationFrame(raf); raf = 0; phase = 'ready'; p = 0; t = 0; }
    function sugarSVG() {
      // before the drop: on the dish; after: at the bottom of the beaker, shrinking as it dissolves
      const left = 1 - p, inB = phase !== 'ready';
      const bx = inB ? 100 : 182, by = inB ? 160 : 160;
      if (left <= 0.001) return '';
      if (form === 'cube') { const s = 15 * Math.cbrt(left); return `<rect class="crys" x="${f(bx - s / 2)}" y="${f(by - s)}" width="${f(s)}" height="${f(s)}" rx="1"/>`; }
      const R = rng(form), n = form === 'granules' ? 16 : 34, sz = (form === 'granules' ? 3.6 : 1.8) * Math.cbrt(left);
      let h = '';
      for (let i = 0; i < n; i++) { const x = bx - 16 + R() * 32, y = by - 1 - R() * 4 - (form === 'granules' ? R() * 3 : 0); h += `<rect class="crys" x="${f(x)}" y="${f(y - sz)}" width="${f(sz)}" height="${f(sz)}"/>`; }
      return h;
    }
    function draw() {
      let h = '';
      // balance
      h += `<rect class="body" x="22" y="186" width="204" height="44" rx="9"/><rect class="pan" x="36" y="174" width="176" height="10" rx="3"/>`;
      h += `<rect class="lcd" x="74" y="194" width="100" height="28" rx="5"/><text class="lcdt" x="166" y="215" text-anchor="end">${num(100 + mass)} g</text>`;
      // beaker of water
      h += `<rect class="liq" x="52" y="96" width="96" height="77"/>`;
      if (stir && phase !== 'ready') h += `<line class="rod" x1="124" y1="62" x2="104" y2="166"/><path class="swirl" d="M66 146C74 130 126 130 134 146"/><path d="M134 146l-7 -2.5M134 146l1.5 -7" style="fill:none;stroke:var(--subj);stroke-width:1.6;stroke-linecap:round"/>`;
      h += sugarSVG();
      h += `<path class="glass" d="M50 64V174H150V64M44 62H52M148 62H156"/>`;
      // the dish the sugar waits on
      h += `<path class="pan" d="M164 162Q182 176 200 162Z"/>`;
      // the close up
      h += `<line class="faint" x1="104" y1="150" x2="${f(270 - 60 * Math.cos(0.6))}" y2="${f(92 + 60 * Math.sin(0.6))}"/><line class="faint" x1="104" y1="150" x2="270" y2="152"/>`;
      h += `<clipPath id="${uid}"><circle cx="270" cy="92" r="58"/></clipPath><circle cx="270" cy="92" r="60" class="liq" style="stroke:var(--ink2);stroke-width:1.6"/><g clip-path="url(#${uid})">${zoom(phase === 'ready' ? 0 : p)}</g>`;
      h += `<text x="270" y="170" text-anchor="middle">particles, magnified</text>`;
      h += `<text class="num" x="100" y="50" text-anchor="middle">${phase === 'ready' ? '' : `${Math.round(t)} s`}</text>`;
      stage.svg.innerHTML = h;
      const fmName = FORMS[form].name;
      read.innerHTML = rows([['Sugar', `<span style="font:600 15px var(--text)">${mass} g, ${FORMS[form].short}</span>`], ['Water', `100 cm³ at ${temp} °C`], ['Stirring', `<span style="font:600 15px var(--text)">${stir ? 'stirred' : 'not stirred'}</span>`],
        ['Time to dissolve', phase === 'done' ? `${last} s` : phase === 'run' ? `${Math.round(t)} s` : `<span style="font:600 15px var(--text)">not timed yet</span>`], ['On the balance', `${num(100 + mass)} g`]]);
      if (ctl) {
        ctl.querySelectorAll('[data-form]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.form === form)); b.disabled = frozen || phase === 'run'; });
        const tl = ctl.querySelector('[data-tl]'); if (tl) tl.textContent = `${temp} °C`;
        ctl.querySelectorAll('[data-t]').forEach((b) => { b.disabled = frozen || phase === 'run' || (+b.dataset.t < 0 ? temp === temps[0] : temp === temps[temps.length - 1]); });
        const sb = ctl.querySelector('[data-stir]'); sb.setAttribute('aria-pressed', String(stir)); sb.disabled = frozen || phase === 'run';
        const go = ctl.querySelector('[data-go]'); go.textContent = phase === 'done' ? 'Start again' : 'Drop it in'; go.disabled = frozen || phase === 'run';
      }
      note.textContent = phase === 'run' ? 'Dissolving. The particles of sugar break away and spread out among the particles of water.'
        : phase === 'done' ? `All the sugar has dissolved, in ${last} s. The balance still reads ${num(100 + mass)} g: the sugar is still there, spread out as particles too small to see.`
          : said === 'set' || said === 'again' ? `Ready: ${fmName} into water at ${temp} °C, ${stir ? 'stirred' : 'not stirred'}.`
            : `${mass} g of sugar, ${FORMS[form].short === 'cube' ? 'a cube' : FORMS[form].short}, waits on the dish beside 100 cm³ of water. Both are on the balance.`;
      logBox.innerHTML = log.length > 1 ? `<li>Your runs</li>${log.slice(-4).map((r) => `<li>${r.form}, ${r.temp} °C, ${r.stir ? 'stirred' : 'still'}: <b>${r.t} s</b></li>`).join('')}` : '';
      stage.svg.setAttribute('aria-label', phase === 'done' ? `The sugar has dissolved in the water. The balance reads ${num(100 + mass)} g. In the close up, sugar particles are spread out among the water particles.` : `A beaker of water at ${temp} °C and ${mass} g of sugar on a balance reading ${num(100 + mass)} g. In the close up, the sugar particles are packed together in a block.`);
    }
    function finish() { phase = 'done'; p = 1; last = dissolveTime(form, temp, stir); t = last; log.push({ form: FORMS[form].short, temp, stir, t: last }); draw(); ctx.changed(); }
    function run() {
      const T = dissolveTime(form, temp, stir);
      phase = 'run'; p = 0; t = 0; draw();
      if (S.reducedMotion()) { finish(); return; }
      const D = clamp(T / 60, 0.9, 3.2) * 1000, t0 = performance.now();
      const step = (now) => {
        if (!host.isConnected) { raf = 0; return; }
        p = Math.min(1, (now - t0) / D); t = p * T; draw();
        if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; finish(); }
      };
      raf = requestAnimationFrame(step);
    }
    draw();
    return {
      ready: () => !goal || last != null,
      check() {
        if (!goal) return { ok: true };
        if (last == null) return { ok: false, msg: 'Drop the sugar in and time it first.' };
        if (goal.under && last < goal.under) return { ok: true };
        return { ok: false, msg: `That took ${last} s. Change something else as well, and time it again.` };
      },
      retry() {},
      reveal() { reset(); stir = true; temp = temps[temps.length - 1]; if (forms.includes('powder') && !goal) form = 'powder'; finish(); },
      lock(on) { frozen = on || fixed; draw(); },
      destroy() { if (raf) cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.dissolveTime = dissolveTime;

  /* ---------- saturate: how much dissolves in 100 g of water ---------- */
  // Solubility in grams per 100 g of water (standard data).
  const SOLU = {
    salt: { name: 'salt (sodium chloride)', short: 'salt', at: { 20: 36.0, 40: 36.6, 60: 37.3, 80: 38.4 } },
    kno3: { name: 'potassium nitrate', short: 'potassium nitrate', at: { 20: 31.6, 40: 63.9, 60: 110, 80: 169 } },
  };
  S.widget('saturate', (host, cfg, ctx) => {
    const W = 340, H = 214, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const sols = (cfg.solutes || ['salt', 'kno3']).filter((k) => SOLU[k]), temps = (cfg.temps || [20, 40, 60, 80]).filter((tt) => SOLU[sols[0]].at[tt] != null);
    let sol = sols.includes(cfg.solute) ? cfg.solute : sols[0], temp = temps.includes(cfg.temp) ? cfg.temp : temps[0], added = cfg.added || 0, frozen = fixed, said = '', was = null;
    const w = el('div', 'nw mz'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A beaker holding 100 g of water, with a thermometer');
    const read = el('div', 'mz-read'); w.appendChild(read);
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw');
      ctl.innerHTML = (sols.length > 1 ? chips(sols.map((k) => [k, SOLU[k].short.replace(/^./, (c) => c.toUpperCase())]), sol, 'sol', 'What to dissolve') : '') +
        (temps.length > 1 ? `<div class="nw-ctl"><button class="nw-step" type="button" data-t="-1" aria-label="Cool the water">−</button><span class="mz-lab" data-tl></span><button class="nw-step" type="button" data-t="1" aria-label="Warm the water">+</button></div>` : '') +
        '<div class="mz-btns"><button class="btn" type="button" data-add="1">Add 1 g</button><button class="btn" type="button" data-add="10">Add 10 g</button><button class="btn small quiet" type="button" data-reset>Start again</button></div>';
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        was = Math.min(added, cap());
        if (b.dataset.sol) { if (b.dataset.sol === sol) return; sol = b.dataset.sol; added = 0; said = 'sol'; }
        else if (b.dataset.t) { const i = clamp(temps.indexOf(temp) + +b.dataset.t, 0, temps.length - 1); if (temps[i] === temp) return; said = temps[i] > temp ? 'warm' : 'cool'; temp = temps[i]; }
        else if (b.dataset.add) { if (added >= 250) return; added = Math.min(250, added + +b.dataset.add); said = 'add'; }
        else if (b.hasAttribute('data-reset')) { added = 0; said = 'reset'; }
        draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const cap = () => SOLU[sol].at[temp];
    function draw() {
      const c = cap(), dis = Math.min(added, c), und = Math.max(0, added - c);
      let h = `<line class="bench" x1="20" y1="196" x2="320" y2="196"/>`;
      h += `<rect class="liq" x="92" y="96" width="136" height="98"/>`;
      if (und > 0) {
        const hh = Math.min(34, 5 + 3.2 * Math.sqrt(und)), R = rng('heap' + sol);
        h += `<path class="crys" d="M${f(160 - 30 - hh)} 193Q160 ${f(193 - 2 * hh)} ${f(160 + 30 + hh)} 193Z"/>`;
        for (let i = 0; i < 10; i++) { const x = 160 + (R() - 0.5) * (40 + hh), y = 191 - R() * hh * 0.6; h += `<rect class="crys" x="${f(x)}" y="${f(y)}" width="3" height="3"/>`; }
      }
      // thermometer
      const ty = (v) => 168 - (v / 100) * 120;
      h += `<rect x="204" y="40" width="10" height="140" rx="5" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.2"/><circle class="merc" cx="209" cy="180" r="7"/><rect class="merc" x="206.5" y="${f(ty(temp))}" width="5" height="${f(180 - ty(temp))}"/>`;
      h += `<text class="num" x="240" y="${f(ty(temp) + 4)}">${temp} °C</text>`;
      h += `<path class="glass" d="M90 56V194H230V56M84 54H92M228 54H236"/>`;
      h += `<text x="160" y="212" text-anchor="middle">100 g of water</text>`;
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', `A beaker holding 100 g of water at ${temp} °C. ${added ? `${num(added, 0)} g of ${SOLU[sol].short} has been added; ${und > 0 ? `${num(und)} g lies undissolved at the bottom` : 'all of it has dissolved'}.` : 'Nothing has been added yet.'}`);
      read.innerHTML = rows([['Dissolving', `<span style="font:600 15px var(--text)">${SOLU[sol].short}</span>`], ['Water', `100 g at ${temp} °C`], ['Added', `${num(added)} g`], ['Dissolved', `${num(dis)} g`], ['Left at the bottom', `${num(und)} g`]]);
      if (ctl) {
        ctl.querySelectorAll('[data-sol]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.sol === sol)); b.disabled = frozen; });
        const tl = ctl.querySelector('[data-tl]'); if (tl) tl.textContent = `${temp} °C`;
        ctl.querySelectorAll('[data-t]').forEach((b) => { b.disabled = frozen || (+b.dataset.t < 0 ? temp === temps[0] : temp === temps[temps.length - 1]); });
        ctl.querySelectorAll('[data-add]').forEach((b) => { b.disabled = frozen || added >= 250; });
        ctl.querySelector('[data-reset]').disabled = frozen || added === 0;
      }
      note.classList.remove('bad');
      const nm = SOLU[sol].short;
      if (said === 'add') note.textContent = und > 0 ? `No more dissolves: the solution is saturated. ${num(und)} g stays at the bottom, however long you stir.` : `${num(added)} g added and stirred. All of it has dissolved.`;
      else if (said === 'warm') note.textContent = added && was < added ? (dis - was >= 2 ? `Warmed to ${temp} °C: more dissolves, ${num(dis)} g in all.` : `Warmed to ${temp} °C: hardly any more dissolves, ${num(dis)} g in all.`) : `Warmed to ${temp} °C.`;
      else if (said === 'cool') note.textContent = added && was > dis ? `Cooled to ${temp} °C: the water can hold only ${num(c)} g, so ${num(was - dis)} g comes back out as solid.` : `Cooled to ${temp} °C.`;
      else if (said === 'sol' || said === 'reset') note.textContent = `Fresh water. Add ${nm} a little at a time, stirring.`;
      else note.textContent = added ? (und > 0 ? `The solution is saturated: ${num(und)} g stays at the bottom.` : `${num(added)} g of ${nm} has dissolved.`) : `100 g of water at ${temp} °C. Add ${nm} a little at a time, stirring.`;
    }
    draw();
    return {
      ready: () => !goal || added > 0,
      check() {
        if (!goal) return { ok: true };
        const und = added - cap();
        if (und <= 0) return { ok: false, msg: `All ${num(added)} g has dissolved, so the solution is not saturated yet.` };
        if (goal.most != null && und > goal.most) return { ok: false, msg: `${num(und)} g sits at the bottom. It is saturated, but start again and use less: stop as soon as a little stays undissolved.` };
        return { ok: true };
      },
      retry() {},
      reveal() { if (goal && goal.solute && SOLU[goal.solute]) sol = goal.solute; if (goal && goal.temp && temps.includes(goal.temp)) temp = goal.temp; added = Math.floor(cap()) + 1; said = 'add'; draw(); },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });
  S.solubility = SOLU;
})();
