/* =========================================================
   Secondary Studio: interactives for atoms and molecules
   (Lower Sec Chemistry, LSS section 8)
   zoom       zoom in ten times at each step, from a grain of
              sand (1 mm) to an atom (0.000 000 1 mm), with a
              scale bar and the size of each thing
   atombuild  build an atom from protons, neutrons and electrons:
              the element follows the number of protons, the
              overall charge follows protons against electrons,
              and almost all the mass sits in the nucleus. A
              figure, free play, or a task (make it neutral; make
              a given element)
   molkit     a molecule kit with carbon, hydrogen, oxygen and
              nitrogen atoms: a set that matches one of the kit's
              molecules is drawn joined, with its formula and name;
              any other set lies as separate atoms. A figure, free
              play, or a task (build a given formula)
   Each follows the contract in AUTHORING.md. Class prefix: at-
   Sizes in the zoom are typical, to the nearest power of ten.
   Masses: a proton and a neutron about 1 unit each, an electron
   about 1/1840 of a unit. The atom builder draws electrons
   moving around the nucleus but not in shells: arranging them
   in shells belongs to Upper Secondary Chemistry. Molecules are
   drawn space filling (atoms that touch are chemically joined,
   as in the particle boxes), so no bonds or double bonds appear.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f = (v) => Math.round(v * 10) / 10;
  const rows = (list) => list.map(([k, v, word]) => `<span>${k}</span><b${word ? ' class="w"' : ''}>${v}</b>`).join('');
  const minus = (v) => (v < 0 ? '−' + Math.abs(v) : v > 0 ? '+' + v : '0');
  /** A small seeded source of random numbers, so a drawing is the same every time. */
  const rng = (seed) => { let s = 7; for (const ch of String(seed)) s = (Math.imul(s, 31) + ch.charCodeAt(0)) >>> 0; s = s || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  const GOLD = Math.PI * (3 - Math.sqrt(5));
  /** Digits in a formula as subscripts: HTML, and plain text for screen readers. */
  const fHTML = (s) => s.replace(/(\d+)/g, '<sub>$1</sub>');
  const fText = (s) => s.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  /** Group the digits of a decimal in threes, as 0.000 000 1 or 1 000 000. */
  const grp = (s) => { const [a, b] = String(s).split('.'); const A = a.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return b ? `${A}.${b.replace(/(\d{3})(?=\d)/g, '$1 ')}` : A; };
  function stageOf(w, W, H, aria) {
    const st = el('div', 'at-stage', `<svg class="at-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}"></svg>`);
    w.appendChild(st);
    return { st, svg: st.querySelector('svg') };
  }

  S.css('atoms', `
.at{width:100%;gap:10px}
.at-stage{position:relative;width:100%;max-width:520px;line-height:0}
.at-svg{width:100%;height:auto}
.at-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.at-svg text.key{font:600 13.5px var(--text);fill:var(--ink)}
.at-svg text.num{font:500 13px var(--mono);fill:var(--ink)}
.at-svg text.key,.at-svg text.num,.at-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.at-svg .line{stroke:var(--ink2);stroke-width:1.4;fill:none}
.at-svg .bar{stroke:var(--ink);stroke-width:2;fill:none;stroke-linecap:square}
.at-svg .ring{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-dasharray:3 3}
.at-svg .sand{fill:color-mix(in srgb,var(--shu) 18%,color-mix(in srgb,var(--ink) 14%,var(--paper)));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.at-svg .hair{fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.at-svg .scale{fill:none;stroke:color-mix(in srgb,var(--ink) 55%,var(--paper));stroke-width:1.1}
.at-svg .rbc{fill:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.at-svg .rbc2{fill:color-mix(in srgb,var(--shu) 32%,var(--paper));stroke:none}
.at-svg .life{fill:color-mix(in srgb,var(--biology) 26%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.at-svg .life2{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-linecap:round}
.at-svg .bead{fill:color-mix(in srgb,var(--chemistry) 34%,var(--paper));stroke:var(--ink2);stroke-width:1.1}
.at-svg .cloud{fill:color-mix(in srgb,var(--physics) 10%,var(--paper));stroke:color-mix(in srgb,var(--physics) 40%,var(--paper));stroke-width:1;stroke-dasharray:2 3}
.at-svg .p{fill:var(--shu);stroke:var(--ink);stroke-width:1}
.at-svg .n{fill:var(--paper);stroke:var(--ink);stroke-width:1}
.at-svg .e{fill:var(--physics);stroke:var(--ink);stroke-width:.8}
.at-svg .nuc{fill:var(--ink)}
.at-svg text.sg{font:700 9px var(--text);fill:var(--paper);text-anchor:middle;dominant-baseline:central}
.at-svg .aC{fill:color-mix(in srgb,var(--ink) 80%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.at-svg .aH{fill:var(--paper);stroke:var(--ink);stroke-width:1.2}
.at-svg .aO{fill:var(--shu);stroke:var(--ink);stroke-width:1.2}
.at-svg .aN{fill:var(--physics);stroke:var(--ink);stroke-width:1.2}
.at-svg text.as{font:600 12.5px var(--text);text-anchor:middle;dominant-baseline:central}
.at-svg text.as.lt{fill:var(--paper)}
.at-svg text.as.dk{fill:var(--ink)}
.at-spin{transform-box:view-box;animation:at-spin linear infinite}
@keyframes at-spin{to{transform:rotate(360deg)}}
.at-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.at-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.at-read b.w{font:600 15px var(--text)}
.at-read sub{font-size:.72em}
.at-pal{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;width:100%;max-width:520px}
.at-pk{display:flex;align-items:center;justify-content:space-between;gap:4px;border:1px solid var(--line);border-radius:12px;padding:4px;background:var(--paper)}
.at-pk .nw-step{flex:none}
.at-pk .t{flex:1 1 auto;min-width:0;font-size:13.5px;color:var(--ink2);text-align:center;line-height:1.25}
.at-pk .c{display:flex;align-items:center;justify-content:center;gap:5px;font:500 17px var(--mono);color:var(--ink)}
.at-pk svg{width:16px;height:16px;flex:none}
.at-lab{font-size:15px;color:var(--ink2);min-width:96px;text-align:center}
`);

  /* ---------- zoom: from a grain of sand to an atom ---------- */
  const ZOOM = [
    { mm: '1', name: 'A grain of sand', note: 'A grain of sand, about 1 mm across. Press + to zoom in ten times.' },
    { mm: '0.1', name: 'The width of a hair', note: 'A hair, about 0.1 mm wide: ten times smaller than the grain of sand.' },
    { mm: '0.01', name: 'A red blood cell', note: 'A red blood cell, a little under 0.01 mm across. Your blood holds billions of them.' },
    { mm: '0.001', name: 'A bacterium', note: 'A bacterium, about 0.001 mm across. It is still a whole living cell.' },
    { mm: '0.0001', name: 'A virus', note: 'A virus, about 0.0001 mm across: too small to see with the light microscope in a school lab.' },
    { mm: '0.00001', name: 'A protein molecule', note: 'A protein molecule, about 0.00001 mm across, built from thousands of atoms.' },
    { mm: '0.000001', name: 'A sugar molecule', note: 'A sugar molecule, about 0.000001 mm across: a few dozen atoms joined together.' },
    { mm: '0.0000001', name: 'An atom', note: 'An atom, about 0.0000001 mm across. The nucleus at its centre is far smaller still.' },
  ];
  const CX = 150, CY = 96; // centre of the main drawing; the scale bar is 120 px long
  function zoomArt(k) {
    const R = rng('zoom' + k);
    if (k === 0) {
      const pts = []; for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2, r = 52 + R() * 14; pts.push(`${f(CX + r * Math.cos(a))} ${f(CY + r * 0.86 * Math.sin(a))}`); }
      return `<path class="sand" d="M${pts.join('L')}Z"/>`;
    }
    if (k === 1) {
      let h = `<path class="hair" d="M${CX - 82} -4L${CX + 28} -4L${CX + 52} 214L${CX - 58} 214Z"/>`;
      for (let y = 10; y < 210; y += 26) { const x0 = CX - 80 + (y / 218) * 24, x1 = x0 + 110; h += `<path class="scale" d="M${f(x0 + 2)} ${y + 8}Q${f((x0 + x1) / 2)} ${y - 6} ${f(x1 - 2)} ${y + 8}"/>`; }
      return h;
    }
    if (k === 2) return `<circle class="rbc" cx="${CX}" cy="${CY}" r="50"/><circle class="rbc2" cx="${CX}" cy="${CY}" r="26"/>`;
    if (k === 3) {
      let h = `<rect class="life" x="${CX - 96}" y="${CY - 34}" width="192" height="68" rx="34"/>`;
      h += `<path class="life2" d="M${CX + 96} ${CY}q14 -10 26 0t26 0M${CX - 96} ${CY + 6}q-12 12 -24 4t-22 8"/>`;
      return h;
    }
    if (k === 4) {
      let h = '';
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); h += `<line class="life2" x1="${f(CX + 50 * c)}" y1="${f(CY + 50 * s)}" x2="${f(CX + 62 * c)}" y2="${f(CY + 62 * s)}"/><circle class="life" cx="${f(CX + 64 * c)}" cy="${f(CY + 64 * s)}" r="4"/>`; }
      return h + `<circle class="life" cx="${CX}" cy="${CY}" r="50"/>`;
    }
    if (k === 5) {
      // a long chain of beads folded back and forth into a rough ball
      const beads = [];
      for (let row = 0; row < 7; row++) {
        const dy = -45 + row * 15, half = Math.sqrt(Math.max(0, 52 * 52 - dy * dy)) - 6, m = Math.max(1, Math.round((2 * half) / 15));
        for (let i = 0; i <= m; i++) { const t = row % 2 ? 1 - i / m : i / m; beads.push([CX - half + 2 * half * t + (R() - 0.5) * 4, CY + dy + (R() - 0.5) * 4]); }
      }
      let h = `<path class="line" d="M${beads.map(([bx, by]) => `${f(bx)} ${f(by)}`).join('L')}"/>`;
      beads.forEach(([bx, by]) => { h += `<circle class="bead" cx="${f(bx)}" cy="${f(by)}" r="7.5"/>`; });
      return h;
    }
    if (k === 6) {
      // a ring of five carbon atoms and one oxygen atom, with oxygen atoms (and their hydrogen) around it
      let h = '';
      const ring = [...Array(6)].map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [CX + 36 * Math.cos(a), CY + 36 * Math.sin(a), a]; });
      ring.forEach(([x, y, a], i) => { if (i === 0) return; const ox = x + 34 * Math.cos(a), oy = y + 34 * Math.sin(a); h += `<circle class="aH" cx="${f(ox + 18 * Math.cos(a + 0.9))}" cy="${f(oy + 18 * Math.sin(a + 0.9))}" r="8"/><circle class="aO" cx="${f(ox)}" cy="${f(oy)}" r="14"/>`; });
      ring.forEach(([x, y], i) => { h += `<circle class="${i === 0 ? 'aO' : 'aC'}" cx="${f(x)}" cy="${f(y)}" r="${i === 0 ? 14 : 15.5}"/>`; });
      return h;
    }
    let h = `<circle class="cloud" cx="${CX}" cy="${CY}" r="56"/>`;
    for (let i = 0; i < 6; i++) { const a = i * GOLD * 2 + 0.4, r = 26 + 26 * R(); h += `<circle class="e" cx="${f(CX + r * Math.cos(a))}" cy="${f(CY + r * Math.sin(a))}" r="2.6"/>`; }
    return h + `<circle class="nuc" cx="${CX}" cy="${CY}" r="1.6"/>`;
  }
  /** The next, ten times smaller thing, drawn tiny inside a dashed ring. */
  function zoomMini(k, x, y) {
    let h = `<circle class="ring" cx="${x}" cy="${y}" r="17"/>`;
    if (k === 1) h += `<path class="hair" d="M${x - 9} ${y - 11}L${x + 2} ${y - 11}L${x + 5} ${y + 11}L${x - 6} ${y + 11}Z" style="stroke-width:.8"/>`;
    else if (k === 2) h += `<circle class="rbc" cx="${x}" cy="${y}" r="5" style="stroke-width:.8"/>`;
    else if (k === 3) h += `<rect class="life" x="${x - 9.5}" y="${y - 3.5}" width="19" height="7" rx="3.5" style="stroke-width:.8"/>`;
    else if (k === 4) h += `<circle class="life" cx="${x}" cy="${y}" r="5" style="stroke-width:.8"/>`;
    else if (k === 5) h += `<circle class="bead" cx="${x}" cy="${y}" r="5" style="stroke-width:.8"/>`;
    else if (k === 6) h += `<circle class="aC" cx="${x}" cy="${y}" r="4.5" style="stroke-width:.8"/>`;
    else if (k === 7) h += `<circle class="cloud" cx="${x}" cy="${y}" r="5" style="stroke-width:.8"/>`;
    return h;
  }

  S.widget('zoom', (host, cfg, ctx) => {
    const W = 340, H = 214, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    let k = clamp(cfg.start || 0, 0, ZOOM.length - 1), frozen = fixed, moved = false;
    const w = el('div', 'nw at'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A zoom');
    const read = el('div', 'at-read'); w.appendChild(read);
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw-ctl', `<button class="nw-step" type="button" data-d="-1" aria-label="Zoom out ten times">−</button><span class="at-lab" data-l aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Zoom in ten times">+</button>`);
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-d]'); if (!b || frozen) return;
        const j = clamp(k + +b.dataset.d, 0, ZOOM.length - 1); if (j === k) return;
        k = j; moved = true; draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const Z = ZOOM[k];
      let h = zoomArt(k);
      if (k < ZOOM.length - 1) h += zoomMini(k + 1, 292, 46);
      h += `<text class="key" x="16" y="22">${Z.name}</text>`;
      h += `<line class="bar" x1="200" y1="196" x2="320" y2="196"/><line class="bar" x1="200" y1="190" x2="200" y2="202"/><line class="bar" x1="320" y1="190" x2="320" y2="202"/>`;
      h += `<text class="num" x="260" y="184" text-anchor="middle">${grp(Z.mm)} mm</text>`;
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', `${Z.name}, drawn beside a scale bar of ${Z.mm} millimetres.${k < ZOOM.length - 1 ? ' A dashed ring marks the next thing, ten times smaller.' : ''}`);
      read.innerHTML = rows([['This is', Z.name.replace(/^(A|An|The) /, (m) => m.toLowerCase()), true], ['Scale bar', `${grp(Z.mm)} mm`], ['Magnified', k ? `${grp(String(10 ** k))} times` : 'not yet', !k]]);
      if (ctl) {
        ctl.querySelector('[data-l]').textContent = `Step ${k + 1} of ${ZOOM.length}`;
        ctl.querySelectorAll('[data-d]').forEach((b) => { b.disabled = frozen || (+b.dataset.d < 0 ? k === 0 : k === ZOOM.length - 1); });
      }
      note.classList.remove('bad');
      note.textContent = Z.note + (k > 0 && k < ZOOM.length - 1 ? ' The dashed ring holds the next thing, ten times smaller.' : '');
    }
    draw();
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal || goal.to == null) return { ok: true };
        return k === goal.to ? { ok: true } : { ok: false, msg: k < goal.to ? 'Keep zooming in.' : 'You have gone past it. Zoom out.' };
      },
      retry() {},
      reveal() { if (goal && goal.to != null) k = goal.to; moved = true; draw(); },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });

  /* ---------- atombuild: protons, neutrons and electrons ---------- */
  const ELEM = [null, ['H', 'hydrogen'], ['He', 'helium'], ['Li', 'lithium'], ['Be', 'beryllium'], ['B', 'boron'], ['C', 'carbon'], ['N', 'nitrogen'], ['O', 'oxygen'], ['F', 'fluorine'], ['Ne', 'neon'],
    ['Na', 'sodium'], ['Mg', 'magnesium'], ['Al', 'aluminium'], ['Si', 'silicon'], ['P', 'phosphorus'], ['S', 'sulfur'], ['Cl', 'chlorine'], ['Ar', 'argon'], ['K', 'potassium'], ['Ca', 'calcium']];
  const Zof = (x) => (typeof x === 'number' ? x : ELEM.findIndex((e) => e && e[0] === x));
  const nameOf = (p) => (ELEM[p] ? ELEM[p][1] : 'no element');
  const PMAX = 20, NMAX = 24, EMAX = 20, EMASS = 1 / 1840;

  S.widget('atombuild', (host, cfg, ctx) => {
    const W = 340, H = 220, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const start = { p: clamp(cfg.p || 6, 1, PMAX), n: clamp(cfg.n != null ? cfg.n : cfg.p || 6, 0, NMAX), e: clamp(cfg.e != null ? cfg.e : cfg.p || 6, 0, EMAX) };
    let { p, n, e } = start, frozen = fixed, moved = false, said = '';
    const motion = !S.reducedMotion() && !fixed;
    const w = el('div', 'nw at'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'An atom');
    const read = el('div', 'at-read'); w.appendChild(read);
    let pal = null;
    const SW = {
      p: '<circle class="p" cx="15" cy="15" r="9"/><text class="sg" x="15" y="15.5">+</text>',
      n: '<circle class="n" cx="15" cy="15" r="9"/>',
      e: '<circle class="e" cx="15" cy="15" r="5"/>',
    };
    const LAB = { p: 'Protons', n: 'Neutrons', e: 'Electrons' };
    if (!fixed) {
      pal = el('div', 'at-pal');
      pal.innerHTML = ['p', 'n', 'e'].map((q) => `<div class="at-pk"><button class="nw-step" type="button" data-q="${q}" data-d="-1" aria-label="One fewer ${LAB[q].toLowerCase().slice(0, -1)}">−</button><span class="t">${LAB[q]}<span class="c"><svg class="at-svg" viewBox="0 0 30 30" aria-hidden="true">${SW[q]}</svg><span data-c="${q}"></span></span></span><button class="nw-step" type="button" data-q="${q}" data-d="1" aria-label="One more ${LAB[q].toLowerCase().slice(0, -1)}">+</button></div>`).join('');
      w.appendChild(pal);
      pal.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-q]'); if (!b || frozen) return;
        const q = b.dataset.q, d = +b.dataset.d;
        if (q === 'p') { const v = clamp(p + d, 1, PMAX); if (v === p) return; p = v; }
        else if (q === 'n') { const v = clamp(n + d, 0, NMAX); if (v === n) return; n = v; }
        else { const v = clamp(e + d, 0, EMAX); if (v === e) return; e = v; }
        said = q; moved = true; draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const cx = 170, cy = 98, N = p + n, rr = N > 26 ? 5 : 6, sp = rr * 1.9;
      // shuffle protons and neutrons into the nucleus the same way every time for the same counts
      const R = rng(`nuc${p}.${n}`), kinds = [...Array(p).fill('p'), ...Array(n).fill('n')];
      for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
      let h = `<circle class="cloud" cx="${cx}" cy="${cy}" r="94"/>`;
      kinds.forEach((q, i) => {
        const r = (sp / 2) * Math.sqrt(i + 0.5) * 1.05, a = i * GOLD, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        h += `<circle class="${q}" cx="${f(x)}" cy="${f(y)}" r="${rr}"/>`;
        if (q === 'p') h += `<text class="sg" x="${f(x)}" y="${f(y + 0.5)}" style="font-size:${rr + 3}px">+</text>`;
      });
      const RE = rng('el' + e);
      for (let i = 0; i < e; i++) {
        const r = 52 + (i % 4) * 10 + RE() * 6, a = i * GOLD + RE() * 0.3, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        const dot = `<circle class="e" cx="${f(x)}" cy="${f(y)}" r="4.2"/>`;
        h += motion ? `<g class="at-spin" style="transform-origin:${cx}px ${cy}px;animation-duration:${f(14 + (i % 5) * 3 + RE() * 4)}s">${dot}</g>` : dot;
      }
      h += `<circle class="p" cx="18" cy="210" r="5"/><text x="27" y="214">proton +</text><circle class="n" cx="98" cy="210" r="5"/><text x="107" y="214">neutron</text><circle class="e" cx="170" cy="210" r="3.6"/><text x="178" y="214">electron −</text><text x="326" y="214" text-anchor="end">not to scale</text>`;
      stage.svg.innerHTML = h;
      const chg = p - e, nm = nameOf(p), pct = (100 * N) / (N + e * EMASS);
      stage.svg.setAttribute('aria-label', `An atom of ${nm}: a nucleus of ${p} proton${p === 1 ? '' : 's'} and ${n} neutron${n === 1 ? '' : 's'}, with ${e} electron${e === 1 ? '' : 's'} moving around it.`);
      read.innerHTML = rows([['Element', `${nm.replace(/^./, (c) => c.toUpperCase())} (${ELEM[p][0]})`, true], ['Overall charge', chg === 0 ? 'none: neutral' : minus(chg), chg === 0], ['Mass in the nucleus', `${pct.toFixed(2)}%`]]);
      if (pal) {
        pal.querySelector('[data-c="p"]').textContent = String(p);
        pal.querySelector('[data-c="n"]').textContent = String(n);
        pal.querySelector('[data-c="e"]').textContent = String(e);
        pal.querySelectorAll('button[data-q]').forEach((b) => {
          const q = b.dataset.q, d = +b.dataset.d, v = { p, n, e }[q], lo = q === 'p' ? 1 : 0, hi = { p: PMAX, n: NMAX, e: EMAX }[q];
          b.disabled = frozen || (d < 0 ? v <= lo : v >= hi);
        });
      }
      note.classList.remove('bad');
      const ch = chg === 0 ? `${e} electrons and ${p} protons: the charges cancel, so the atom is neutral.` : `${e} electron${e === 1 ? '' : 's'} and ${p} proton${p === 1 ? '' : 's'}: an overall charge of ${minus(chg)}, so it is not neutral.`;
      if (said === 'p') note.textContent = `${p} proton${p === 1 ? '' : 's'}, so this is ${nm}. The number of protons decides the element. ${chg === 0 ? 'It is neutral.' : `Overall charge ${minus(chg)}.`}`;
      else if (said === 'n') note.textContent = `${n} neutron${n === 1 ? '' : 's'}. Still ${nm}: a neutron adds mass but no charge.`;
      else if (said === 'e') note.textContent = ch;
      else note.textContent = `${nm.replace(/^./, (c) => c.toUpperCase())}: ${p} proton${p === 1 ? '' : 's'}, ${n} neutron${n === 1 ? '' : 's'} and ${e} electron${e === 1 ? '' : 's'}.${fixed ? '' : ' Change any of them.'}`;
    }
    draw();
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal) return { ok: true };
        const tp = goal.el != null ? Zof(goal.el) : null;
        if (tp && p !== tp) return { ok: false, msg: `${p} proton${p === 1 ? '' : 's'} makes ${nameOf(p)}, not ${nameOf(tp)}. The number of protons decides the element.` };
        if (goal.neutral && e !== p) return { ok: false, msg: `${p} protons and ${e} electrons leave an overall charge of ${minus(p - e)}. A neutral atom has as many electrons as protons.` };
        return { ok: true };
      },
      retry() {},
      reveal() { const tp = goal && goal.el != null ? Zof(goal.el) : null; if (tp) p = tp; if (goal && goal.neutral) e = p; said = ''; moved = true; draw(); },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });
  S.elements = ELEM;

  /* ---------- molkit: a molecule kit ---------- */
  const RAD = { H: 9, C: 15, N: 14, O: 13.5 };
  const ANAME = { C: 'carbon', H: 'hydrogen', O: 'oxygen', N: 'nitrogen' };
  const d = (a, b) => 0.85 * (RAD[a] + RAD[b]);
  const at = (x0, y0, ang, len) => [x0 + len * Math.cos((ang * Math.PI) / 180), y0 + len * Math.sin((ang * Math.PI) / 180)];
  /** Each molecule in the kit: its formula as usually written, its name, and its atoms [element, x, y], back to front. */
  const MOLS = (() => {
    const out = {}, put = (fm, name, atoms) => { out[fm] = { fm, name, atoms }; };
    put('H2', 'hydrogen', [['H', -d('H', 'H') / 2, 0], ['H', d('H', 'H') / 2, 0]]);
    put('O2', 'oxygen', [['O', -d('O', 'O') / 2, 0], ['O', d('O', 'O') / 2, 0]]);
    put('N2', 'nitrogen', [['N', -d('N', 'N') / 2, 0], ['N', d('N', 'N') / 2, 0]]);
    put('O3', 'ozone', [['O', ...at(0, -6, 121, d('O', 'O'))], ['O', ...at(0, -6, 59, d('O', 'O'))], ['O', 0, -6]]);
    put('CO', 'carbon monoxide', [['C', -d('C', 'O') / 2, 0], ['O', d('C', 'O') / 2, 0]]);
    put('CO2', 'carbon dioxide', [['O', -d('C', 'O'), 0], ['O', d('C', 'O'), 0], ['C', 0, 0]]);
    put('H2O', 'water', [['H', ...at(0, -5, 142, d('O', 'H'))], ['H', ...at(0, -5, 38, d('O', 'H'))], ['O', 0, -5]]);
    put('NH3', 'ammonia', [['H', ...at(0, -3, 90, d('N', 'H'))], ['H', ...at(0, -3, 205, d('N', 'H'))], ['H', ...at(0, -3, 335, d('N', 'H'))], ['N', 0, -3]]);
    put('CH4', 'methane', [45, 135, 225, 315].map((a) => ['H', ...at(0, 0, a, d('C', 'H'))]).concat([['C', 0, 0]]));
    { const o1 = [-d('O', 'O') / 2, 0], o2 = [d('O', 'O') / 2, 0];
      put('H2O2', 'hydrogen peroxide', [['H', ...at(o1[0], o1[1], 240, d('O', 'H'))], ['H', ...at(o2[0], o2[1], 60, d('O', 'H'))], ['O', ...o1], ['O', ...o2]]); }
    { const c1 = [-d('C', 'C') / 2, 0], c2 = [d('C', 'C') / 2, 0], hs = [];
      [180, 115, 245].forEach((a) => hs.push(['H', ...at(c1[0], c1[1], a, d('C', 'H'))]));
      [0, 65, 295].forEach((a) => hs.push(['H', ...at(c2[0], c2[1], a, d('C', 'H'))]));
      put('C2H6', 'ethane', hs.concat([['C', ...c1], ['C', ...c2]])); }
    Object.values(out).forEach((m) => { const c = { C: 0, H: 0, O: 0, N: 0 }; m.atoms.forEach(([e]) => { c[e]++; }); m.count = c; });
    return out;
  })();
  /** The counts written out as a formula would show them: a formula string like 'CO2'. */
  const countsKey = (c) => ['C', 'H', 'N', 'O'].map((e) => `${e}${c[e] || 0}`).join('');
  const BYCOUNT = {}; Object.values(MOLS).forEach((m) => { BYCOUNT[countsKey(m.count)] = m; });
  const countsOf = (fm) => { const c = { C: 0, H: 0, O: 0, N: 0 }; String(fm).replace(/([A-Z][a-z]?)(\d*)/g, (_, e, k) => { c[e] = (c[e] || 0) + (k ? +k : 1); return ''; }); return c; };
  const atomSVG = (e, x, y, s, small) => `<circle class="a${e}" cx="${f(x)}" cy="${f(y)}" r="${f(RAD[e] * s)}"/>${small ? '' : `<text class="as ${e === 'H' ? 'dk' : 'lt'}" x="${f(x)}" y="${f(y + 0.5)}">${e}</text>`}`;
  const listOf = (c) => ['C', 'H', 'O', 'N'].filter((e) => c[e]).map((e) => `${c[e]} ${ANAME[e]} atom${c[e] === 1 ? '' : 's'}`);
  const andList = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);

  S.widget('molkit', (host, cfg, ctx) => {
    const W = 340, H = 170, goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const kinds = (cfg.atoms || ['C', 'H', 'O', 'N']).filter((e) => RAD[e]), MAX = { C: 2, H: 8, O: 3, N: 2 };
    const fixed = !!cfg.static || !!cfg.show;
    let c = cfg.show ? countsOf(cfg.show) : { C: 0, H: 0, O: 0, N: 0, ...(cfg.start ? countsOf(cfg.start) : {}) }, frozen = fixed;
    const w = el('div', 'nw at'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A molecule kit');
    const read = cfg.show ? null : el('div', 'at-read'); if (read) w.appendChild(read);
    let pal = null;
    if (!fixed) {
      pal = el('div', 'at-pal');
      pal.innerHTML = kinds.map((e) => `<div class="at-pk"><button class="nw-step" type="button" data-e="${e}" data-d="-1" aria-label="Take away one ${ANAME[e]} atom">−</button><span class="t">${ANAME[e].replace(/^./, (x) => x.toUpperCase())}<span class="c"><svg class="at-svg" viewBox="0 0 30 30" aria-hidden="true">${atomSVG(e, 15, 15, 0.9, true)}</svg><span data-c="${e}"></span></span></span><button class="nw-step" type="button" data-e="${e}" data-d="1" aria-label="Add one ${ANAME[e]} atom">+</button></div>`).join('');
      w.appendChild(pal);
      pal.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-e]'); if (!b || frozen) return;
        const e = b.dataset.e, v = clamp(c[e] + +b.dataset.d, 0, MAX[e]); if (v === c[e]) return;
        c[e] = v; draw(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); if (!cfg.show) w.appendChild(note);
    const total = () => c.C + c.H + c.O + c.N;
    const match = () => BYCOUNT[countsKey(c)] || null;
    function draw() {
      const m = match(), n = total();
      let h = '';
      if (m) {
        const s = 1.9, xs = m.atoms.map(([e, x]) => [x - RAD[e], x + RAD[e]]).flat(), ys = m.atoms.map(([e, , y]) => [y - RAD[e], y + RAD[e]]).flat();
        const ox = 170 - s * (Math.min(...xs) + Math.max(...xs)) / 2, oy = 78 - s * (Math.min(...ys) + Math.max(...ys)) / 2;
        m.atoms.forEach(([e, x, y]) => { h += atomSVG(e, ox + s * x, oy + s * y, s); });
      } else if (n) {
        // separate atoms, in a row (or two), not touching
        const list = []; ['C', 'O', 'N', 'H'].forEach((e) => { for (let i = 0; i < c[e]; i++) list.push(e); });
        const per = Math.min(list.length, 8), rowsN = Math.ceil(list.length / per), gap = 40;
        list.forEach((e, i) => { const r = Math.floor(i / per), k = i % per, inRow = Math.min(per, list.length - r * per); h += atomSVG(e, 170 - ((inRow - 1) * gap) / 2 + k * gap, 78 - ((rowsN - 1) * 44) / 2 + r * 44, 1.15); });
      } else h += `<text x="170" y="82" text-anchor="middle">Add atoms with the + buttons.</text>`;
      if (n) h += `<text x="170" y="162" text-anchor="middle">${m ? 'Atoms drawn touching are chemically combined.' : 'Separate atoms: not combined into a molecule.'}</text>`;
      stage.svg.innerHTML = h;
      stage.svg.setAttribute('aria-label', m ? `A molecule of ${m.name}, ${fText(m.fm)}: ${andList(listOf(c))} chemically combined.` : n ? `Separate atoms: ${andList(listOf(c))}, not combined.` : 'No atoms yet.');
      const els = ['C', 'H', 'O', 'N'].filter((e) => c[e]).length;
      const list = [['Atoms', String(n)], ['Elements in it', String(els)]];
      list.push(['Formula', m ? fHTML(m.fm) : 'not one molecule', true]);
      if (m && !(goal && goal.hide)) list.push(['Name', m.name, true]);
      if (read) read.innerHTML = rows(list);
      if (pal) {
        kinds.forEach((e) => { pal.querySelector(`[data-c="${e}"]`).textContent = String(c[e]); });
        pal.querySelectorAll('button[data-e]').forEach((b) => { const e = b.dataset.e; b.disabled = frozen || (+b.dataset.d < 0 ? c[e] === 0 : c[e] >= MAX[e]); });
      }
      note.classList.remove('bad');
      if (!n) note.innerHTML = goal && goal.formula ? `Build ${fHTML(goal.formula)} from single atoms.` : 'Add atoms. A set that makes a molecule in this kit joins up.';
      else if (m) note.innerHTML = `${andList(listOf(c)).replace(/^./, (x) => x.toUpperCase())}, chemically combined: one molecule of ${m.name}, ${fHTML(m.fm)}. ${els === 1 ? 'Every atom belongs to one element, so this is an element.' : `It has ${els} elements combined, so this is a compound.`}`;
      else note.textContent = `${andList(listOf(c)).replace(/^./, (x) => x.toUpperCase())}. No molecule in this kit has exactly these atoms.`;
    }
    draw();
    return {
      ready: () => total() > 0,
      check() {
        if (!goal || !goal.formula) return { ok: true };
        const want = MOLS[goal.formula] || { fm: goal.formula, count: countsOf(goal.formula) }, m = match();
        if (m && m.fm === want.fm) return { ok: true };
        const tell = `${fText(want.fm)} has ${andList(listOf(want.count))}.`;
        if (m) return { ok: false, msg: `That is ${m.name}, ${fText(m.fm)}. ${tell}` };
        return { ok: false, msg: `Count again: ${tell} The small number after a symbol counts the atoms of that element; no number means one.` };
      },
      retry() {},
      reveal() { if (goal && goal.formula) c = { C: 0, H: 0, O: 0, N: 0, ...countsOf(goal.formula) }; draw(); },
      lock(on) { frozen = on || fixed; draw(); },
    };
  });
  S.molecules = MOLS;
  /** Shared with change.js: atom radii, names and the drawing of one atom. */
  S.atomArt = { RAD, ANAME, atomSVG, fText, fHTML };
})();
