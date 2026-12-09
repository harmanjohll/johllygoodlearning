/* =========================================================
   Secondary Studio · widgets/digest.js
   The human digestive system (Lower Secondary Science topic 14).
   gutwall: a model gut: a tube whose wall has tiny holes, standing
            in water for the blood. Large food molecules stay in;
            once a digestive juice breaks them into small ones,
            those spread out through the wall.
   gutmap:  the gut from mouth to anus, in a body outline: tap the
            parts in the order food passes, find a part by its
            job, or tap any part to read what it does.
   enzymes: starch, a protein and a fat, each a chain of smaller
            units, with a carbohydrase, a protease and a lipase:
            each class breaks down only its own kind of molecule.
   mealtrack: a meal of rice, chicken and vegetables followed from
            the mouth to the large intestine, as bars: what is still
            to digest, the fibre, the water, and what has reached
            the blood.
   sugarcurve: sugar in the blood for four hours after a meal, for
            three meals, with and without diabetes, and with a walk
            after eating.
   Loads after forces.js (Studio.fc). The molecules are drawn as
   beads, not to scale; the numbers that pass through the wall are
   illustrative.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { rows, cap, stageOf } = S.fc;
  const label = (x, y, t, anchor = 'middle', cls = 'halo') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  /** A fixed scatter, so the drawing is the same each time; points keep at least gap apart where they can. */
  function scatter(n, x0, x1, y0, y1, seed, gap = 0, keep = []) {
    let s = seed;
    const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const pts = [];
    for (let i = 0; i < n; i++) {
      let q, tries = 0;
      do { q = [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)]; tries++; } while (gap && tries < 60 && pts.concat(keep).some(([a, b]) => Math.hypot(a - q[0], b - q[1]) < gap));
      pts.push(q);
    }
    return pts;
  }

  S.css('digest', `
.fc-svg .dgwater{fill:color-mix(in srgb,#c2604f 10%,var(--paper));stroke:var(--ink3);stroke-width:1.2}
.fc-svg .dgtube{fill:color-mix(in srgb,var(--ink) 4%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-dasharray:7 4}
.fc-svg .dgst{fill:#e2b04a;stroke:#9a7426;stroke-width:1}
.fc-svg .dgpr{fill:#c9705f;stroke:#8a4335;stroke-width:1}
.fc-svg .dgpr.b{fill:#7f9bc4;stroke:#46628b}
.fc-svg .dgpr.c{fill:#8fb36a;stroke:#56763a}
.fc-svg .dgpr.d{fill:#b48ac0;stroke:#76507f}
.fc-svg .dgfat{fill:#efd98a;stroke:#a08a38;stroke-width:1.2}
.fc-svg .dgtail{fill:none;stroke:#a08a38;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .dgbond{stroke:var(--ink2);stroke-width:2}
.fc-svg .dgbody{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--line2);stroke-width:1.4}
.fc-svg .dggut{fill:none;stroke:#c98a6b;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .dggut.dk{stroke:#9a5b45}
.fc-svg .dggutf{fill:color-mix(in srgb,#c98a6b 34%,var(--paper));stroke:#9a5b45;stroke-width:1.6}
.fc-svg .dgtap{cursor:pointer}
.fc-svg .dgtap:focus{outline:none}
.fc-svg .dghit{fill:none;stroke:transparent;stroke-width:22;stroke-linecap:round}
.fc-svg .dgtap .dgring{fill:none;stroke:none}
.fc-svg .dgtap.on .dggut{stroke:var(--subj)}
.fc-svg .dgtap.on .dggutf{stroke:var(--subj);stroke-width:3}
.fc-svg .dgtap:focus-visible .dgring,.fc-svg .dgtap.on .dgring{stroke:var(--subj);stroke-width:2;stroke-dasharray:3 3}
.fc-svg .dgtap.on text.dgname{fill:var(--subj);font-weight:700}
.fc-svg text.dgname{font:600 12.5px var(--text);fill:var(--ink)}
.fc-svg .dglead{stroke:var(--ink3);stroke-width:1}
.fc-svg .dgbadge{fill:var(--subj);stroke:var(--paper);stroke-width:1.5}
.fc-svg text.dgbadget{font:700 11px var(--text);fill:var(--paper)}
.fc-svg .dgenz{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--subj);stroke-width:1.6}
.fc-svg .dgline{stroke:var(--line2);stroke-width:3;stroke-linecap:round}
.fc-svg .dgdot{fill:var(--paper);stroke:var(--line2);stroke-width:2}
.fc-svg .dgdot.past{fill:color-mix(in srgb,var(--subj) 35%,var(--paper));stroke:var(--subj)}
.fc-svg .dgdot.on{fill:var(--subj);stroke:var(--subj)}
.fc-svg .dgaxis{stroke:var(--ink3);stroke-width:1.2}
.fc-svg .dgsep{stroke:var(--line2);stroke-width:1;stroke-dasharray:3 3}
.fc-svg .dgbar{stroke-width:1.2}
.fc-svg .dgbar.dgfib{fill:#9fb07a;stroke:#62723c}
.fc-svg .dgbar.dgwat{fill:#8fb4cf;stroke:#4f7896}
.fc-svg .dgbar.dgabs{fill:#c2604f;stroke:#8a3b2e}
.fc-svg text.dgval{font:600 12px var(--mono);fill:var(--ink)}
.fc-svg text.dgcap{font:500 11.5px var(--text);fill:var(--ink2)}
.fc-svg text.dgcap.on{fill:var(--subj);font-weight:700}
.fc-svg .dgband{fill:color-mix(in srgb,var(--subj) 14%,transparent);stroke:none}
.fc-svg .dgcurve{fill:none;stroke:var(--ink3);stroke-width:1.6;stroke-dasharray:5 4;opacity:.7}
.fc-svg .dgcurve.on{stroke:var(--subj);stroke-width:2.6;stroke-dasharray:none;opacity:1}
.fc-svg .dgcurve.db.on{stroke:#b5412d}
.fc-svg text.dgcap.on.db{fill:#b5412d}
`);

  /* ---------- gutwall: a model gut, a tube with tiny holes in water ---------- */
  // 3 starch molecules of 6 units and 2 proteins of 5: 28 small molecules once digested. After the wait, small molecules have
  // spread out through the wall until about half are outside; large molecules never pass. Illustrative.
  const GW = { starch: 3, slen: 6, protein: 2, plen: 5 };
  const GW_N = GW.starch * GW.slen + GW.protein * GW.plen; // 28
  const GW_OUT = 14;

  S.widget('gutwall', (host, cfg, ctx) => {
    const W = 340, H = 236, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let digested = cfg.at === 'end' || !!cfg.digested, waited = cfg.at === 'end', k = waited ? 1 : 0, running = false, raf = 0, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A model gut in water');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn quiet" type="button" data-j>Add the digestive juice</button><button class="btn" type="button" data-w>Wait 30 minutes</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A model, not a real gut: the tube’s wall has holes too small for large molecules. The molecules are drawn as beads, far larger than life.'));
    const units = []; // each small unit: kind, its place in its chain, and where it ends up
    for (let i = 0; i < GW.starch; i++) for (let j = 0; j < GW.slen; j++) units.push({ kind: 'st', chain: i, j, n: GW.slen });
    for (let i = 0; i < GW.protein; i++) for (let j = 0; j < GW.plen; j++) units.push({ kind: 'pr', chain: GW.starch + i, j, n: GW.plen, c: ['', 'b', 'c', 'd'][(i * 2 + j) % 4] });
    const inPos = scatter(GW_N, 124, 216, 66, 190, 7, 15);
    const left = scatter(GW_N / 2, 30, 98, 48, 198, 11, 15), right = scatter(GW_N / 2, 242, 310, 48, 210, 13, 15);
    const outPos = Array.from({ length: GW_N }, (_, i) => (i % 2 ? right : left)[i >> 1]);
    const goesOut = new Set(units.map((_, i) => i).filter((i) => (i * 7) % GW_N < GW_OUT)); // a fixed half
    function chainXY(u) { const y = 72 + u.chain * 26, x0 = 170 - ((u.n - 1) * 14) / 2; return [x0 + u.j * 14, y]; }
    function bead(kind, x, y, c) {
      return kind === 'st' ? `<polygon class="dgst" points="${[0, 1, 2, 3, 4, 5].map((a) => `${(x + 6.5 * Math.cos(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)},${(y + 6.5 * Math.sin(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)}`).join(' ')}"/>` : `<circle class="dgpr ${c || ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5"/>`;
    }
    if (btns) btns.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || frozen || running) return;
      if (b.hasAttribute('data-j')) { if (digested) return; digested = true; waited = false; k = 0; paint(); ctx.changed(); return; }
      if (b.hasAttribute('data-r')) { digested = false; waited = false; k = 0; paint(); ctx.changed(); return; }
      if (waited) return;
      if (S.reducedMotion()) { waited = true; k = 1; paint(); ctx.changed(); return; }
      running = true; const t0 = performance.now();
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / 1600); paint(); if (k < 1) raf = requestAnimationFrame(step); else { running = false; waited = true; paint(); ctx.changed(); } };
      paint(); raf = requestAnimationFrame(step);
    });
    function paint() {
      let h = `<rect class="dgwater" x="16" y="34" width="308" height="190" rx="10"/>`;
      h += `<rect class="dgtube" x="112" y="54" width="116" height="148" rx="14"/>`;
      h += label(170, 22, 'model gut wall, with tiny holes', 'middle') + label(26, 216, 'water: the blood side', 'start');
      const wiggle = running && !digested ? Math.sin(k * 18) * 1.5 : 0;
      if (!digested) {
        for (let c = 0; c < GW.starch + GW.protein; c++) {
          const us = units.filter((u) => u.chain === c);
          const [xa, y] = chainXY(us[0]), [xb] = chainXY(us[us.length - 1]);
          h += `<line class="dgbond" x1="${xa}" y1="${y + wiggle}" x2="${xb}" y2="${y + wiggle}"/>`;
          us.forEach((u) => { const [x, yy] = chainXY(u); h += bead(u.kind, x, yy + wiggle, u.c); });
        }
      } else {
        units.forEach((u, i) => {
          const [x0, y0] = inPos[i], [x1, y1] = outPos[i];
          const t = goesOut.has(i) ? k : 0;
          h += bead(u.kind, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, u.c);
        });
      }
      svg.innerHTML = h;
      const out = digested ? Math.round(GW_OUT * k) : 0;
      svg.setAttribute('aria-label', digested ? `The food molecules have been broken into ${GW_N} small molecules${waited ? `, and ${GW_OUT} of them have passed through the wall into the water` : ', all still inside the tube'}.` : `${GW.starch + GW.protein} large food molecules, chains of small units, inside the tube${waited ? ': after the wait, none has passed through the wall' : ''}.`);
      read.innerHTML = rows([['Inside the tube', digested ? `${GW_N - out} small molecules` : `${GW.starch + GW.protein} large molecules`, true], ['In the water', digested ? `${out} small molecules` : 'none', true], ['Time', waited ? '30 minutes' : running ? 'waiting' : '0 minutes']]);
      if (btns) {
        const j = btns.querySelector('[data-j]'), wt = btns.querySelector('[data-w]'), r = btns.querySelector('[data-r]');
        j.disabled = frozen || running || digested; wt.disabled = frozen || running || waited; r.disabled = frozen || running || (!digested && !waited);
        wt.textContent = running ? 'Waiting' : 'Wait 30 minutes';
      }
      note.classList.remove('bad');
      note.textContent = running ? 'Thirty minutes pass.' : waited ? (digested ? 'The small molecules spread out through the holes into the water, until there are about as many outside as inside.' : 'Nothing has passed through the wall: the large molecules are too big for its holes.') : digested ? 'The juice has broken each large molecule into small ones. Now wait.' : 'Large food molecules are in the tube. Wait, or add the digestive juice first.';
    }
    paint();
    return {
      ready: () => !goal || waited,
      check() {
        if (!waited) return { ok: false, msg: 'Wait first, and watch which molecules pass through the wall.' };
        if (goal && goal.out && !digested) return { ok: false, msg: 'Nothing passed through: the large molecules are too big for the holes. What could make them small enough?' };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cancelAnimationFrame(raf); running = false; digested = true; waited = true; k = 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- gutmap: the gut, mouth to anus ---------- */
  const PARTS = {
    mouth: { name: 'mouth', job: 'Teeth chew the food into small pieces. Saliva moistens it and begins to digest starch.' },
    gullet: { name: 'gullet', job: 'Muscles in its wall squeeze the food down to the stomach.' },
    stomach: { name: 'stomach', job: 'Its muscular walls churn the food with an acidic digestive juice, and proteins begin to be digested.' },
    small: { name: 'small intestine', job: 'Digestion is completed here, and digested food passes through its long, folded wall into the blood.' },
    large: { name: 'large intestine', job: 'Water is absorbed from the undigested food that is left. Many bacteria live here.' },
    rectum: { name: 'rectum', job: 'It stores the faeces, the undigested remains, for a while.' },
    anus: { name: 'anus', job: 'The faeces leave the body through it.' },
  };
  const ORDER = ['mouth', 'gullet', 'stomach', 'small', 'large', 'rectum', 'anus'];
  S.GUT = { PARTS, ORDER };
  // shapes: the drawn part, a wide invisible stroke to tap, the label and its leader, and where an order badge sits
  const GUTD = {
    mouth: { d: 'M159 53Q170 61 181 53', w: 3, hit: 'M158 54H182', lab: [14, 56, 'start'], lead: 'M54 52H150', badge: [196, 48] },
    gullet: { d: 'M170 66V100Q171 116 184 126', w: 7, hit: 'M170 66V100Q171 116 184 126', lab: [14, 104, 'start'], lead: 'M56 100H166', badge: [150, 92] },
    stomach: { fill: 'M184 122C200 112 224 120 224 140C224 164 204 178 184 172C171 168 167 158 176 152C186 146 190 138 184 130Z', hit: 'M196 134L206 152', lab: [326, 140, 'end'], lead: 'M276 136H226', badge: [232, 118] },
    small: { d: 'M180 170Q177 190 168 198L204 198Q212 198 212 205Q212 212 204 212L154 212Q146 212 146 219Q146 226 154 226L204 226Q212 226 212 233Q212 240 204 240L154 240Q146 240 146 247Q146 254 138 256', w: 6, hit: 'M150 205H208M150 233H208M150 247H170', lab: [14, 232, 'start'], lead: 'M102 228H144', badge: [178, 260] },
    large: { d: 'M136 262L132 196Q132 184 144 184L214 184Q226 184 226 196L226 254Q226 268 210 269L184 270', w: 11, hit: 'M134 258V196M146 184H214M226 196V254', lab: [14, 190, 'start'], lead: 'M102 186H126', badge: [242, 222] },
    rectum: { d: 'M184 270Q171 272 170 282V294', w: 9, hit: 'M178 271Q171 274 170 284V292', lab: [326, 284, 'end'], lead: 'M282 280H178', badge: [154, 282] },
    anus: { dot: [170, 300], hit: 'M164 301H176', lab: [326, 308, 'end'], lead: 'M296 304H176', badge: [150, 306] },
  };

  S.widget('gutmap', (host, cfg, ctx) => {
    const W = 340, H = 326, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const mode = goal ? (goal.order ? 'order' : 'find') : 'look';
    let path = cfg.at === 'end' && mode === 'order' ? ORDER.slice() : [], pick = cfg.on || null, frozen = fixed, msg = '', bad = false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'The human digestive system');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed && mode === 'order') { btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button">Start again</button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (btns) btns.querySelector('button').addEventListener('click', () => { if (frozen) return; path = []; msg = ''; bad = false; paint(); ctx.changed(); });
    function tap(id) {
      if (frozen || !PARTS[id]) return;
      bad = false; msg = '';
      if (mode === 'order') {
        if (path.length >= ORDER.length || path.includes(id)) return;
        const want = ORDER[path.length];
        if (id === want) path.push(id);
        else { bad = true; msg = path.length ? `Not the ${PARTS[id].name}. Where does food go straight after the ${PARTS[path[path.length - 1]].name}?` : 'Where does food enter the body?'; }
      } else pick = id;
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (e) => { const g = e.target.closest('[data-p]'); if (g) tap(g.dataset.p); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('[data-p]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g.dataset.p); } });
    function paint() {
      let h = '<circle class="dgbody" cx="170" cy="40" r="27"/><rect class="dgbody" x="160" y="64" width="20" height="18" style="stroke:none"/><path class="dgbody" d="M110 88Q170 74 230 88L240 300Q170 318 100 300Z"/>';
      ORDER.forEach((id) => {
        const g = GUTD[id], on = mode === 'order' ? path.includes(id) : pick === id;
        let shape = '';
        if (g.fill) shape = `<path class="dggutf" d="${g.fill}"/>`;
        else if (g.dot) shape = `<circle class="dggutf" cx="${g.dot[0]}" cy="${g.dot[1]}" r="4.5"/>`;
        else shape = `<path class="dggut${id === 'large' || id === 'rectum' ? ' dk' : ''}" d="${g.d}" style="stroke-width:${g.w}"/>`;
        const [lx, ly, la] = g.lab;
        h += `<g class="dgtap${on ? ' on' : ''}" data-p="${id}" tabindex="${frozen ? -1 : 0}" role="button" aria-label="${cap(PARTS[id].name)}" aria-pressed="${on ? 'true' : 'false'}">`
          + `<path class="dglead" d="${g.lead}"/>${shape}<path class="dghit" d="${g.hit}"/>`
          + `<text class="dgname" x="${lx}" y="${ly}" text-anchor="${la}">${PARTS[id].name}</text></g>`;
      });
      if (mode === 'order') path.forEach((id, i) => { const [bx, by] = GUTD[id].badge; h += `<circle class="dgbadge" cx="${bx}" cy="${by}" r="9"/><text class="dgbadget" x="${bx}" y="${by + 4}" text-anchor="middle">${i + 1}</text>`; });
      svg.innerHTML = h;
      svg.setAttribute('aria-label', mode === 'order' ? `The digestive system. Parts tapped in order: ${path.length ? path.map((p) => PARTS[p].name).join(', ') : 'none yet'}.` : `The digestive system, from the mouth to the anus.${pick ? ` The ${PARTS[pick].name} is chosen.` : ''}`);
      if (mode === 'order') read.innerHTML = rows([['Parts in order', `${path.length} of ${ORDER.length}`], ['Last part', path.length ? PARTS[path[path.length - 1]].name : 'none yet', true]]);
      else if (mode === 'find') read.innerHTML = rows([['Your choice', pick ? PARTS[pick].name : 'none yet', true]]);
      else read.innerHTML = pick ? `<span>${cap(PARTS[pick].name)}</span><b class="w" style="text-align:left;white-space:normal;font-weight:500">${PARTS[pick].job}</b>` : rows([['Part', 'tap one', true]]);
      if (btns) btns.querySelector('button').disabled = frozen || !path.length;
      note.classList.toggle('bad', bad);
      note.textContent = msg || (mode === 'order' ? (path.length === ORDER.length ? 'Mouth to anus: one long tube, about nine metres in an adult.' : path.length ? 'Tap the next part.' : 'Tap the part where food enters, then each part in turn.') : mode === 'find' ? (pick ? `You chose the ${PARTS[pick].name}.` : 'Tap a part.') : pick ? '' : 'Tap any part to read what it does.');
    }
    paint();
    return {
      ready: () => (mode === 'order' ? path.length === ORDER.length : mode === 'find' ? !!pick : true),
      check() {
        if (mode === 'order') return path.length === ORDER.length ? { ok: true } : { ok: false, msg: 'Tap every part, in order.' };
        if (mode === 'find') {
          if (!pick) return { ok: false, msg: 'Tap a part first.' };
          if (pick === goal.find) return { ok: true };
          return { ok: false, msg: (goal.wrong && goal.wrong[pick]) || `Not the ${PARTS[pick].name}: ${PARTS[pick].job.replace(/^./, (c) => c.toLowerCase())}` };
        }
        return { ok: true };
      },
      retry() { frozen = false; if (mode === 'find') pick = null; paint(); },
      reveal() { if (mode === 'order') path = ORDER.slice(); else if (goal) pick = goal.find; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- enzymes: three classes, three kinds of food molecule ---------- */
  const FOODS = {
    starch: { name: 'starch', enz: 'carbohydrase', into: 'sugars', in: 'rice and bread' },
    protein: { name: 'a protein', enz: 'protease', into: 'amino acids', in: 'egg white and meat' },
    fat: { name: 'a fat', enz: 'lipase', into: 'fatty acids and glycerol', in: 'butter and oil' },
  };
  const ENZ = { carbohydrase: { name: 'carbohydrase', on: 'carbohydrates such as starch' }, protease: { name: 'protease', on: 'proteins' }, lipase: { name: 'lipase', on: 'fats' } };
  S.ENZYMES = { FOODS, ENZ };

  S.widget('enzymes', (host, cfg, ctx) => {
    const W = 340, H = 200, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const need = goal ? (goal.all ? Object.keys(FOODS) : [goal.food]) : [];
    let food = cfg.food || (need[0] || 'starch'), enz = cfg.enz || null, done = new Set(cfg.done || []), frozen = fixed, msg = '', bad = false, k = 1, raf = 0;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A food molecule and an enzyme');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let fchips = null, echips = null, btns = null;
    if (!fixed) {
      fchips = el('div', 'fc-chips', Object.keys(FOODS).map((id) => `<button class="fc-chip" type="button" data-f="${id}" aria-pressed="false">${cap(id)}<small>in ${FOODS[id].in}</small></button>`).join('')); w.appendChild(fchips);
      echips = el('div', 'fc-chips', Object.keys(ENZ).map((id) => `<button class="fc-chip" type="button" data-e="${id}" aria-pressed="false">${cap(id)}</button>`).join('')); w.appendChild(echips);
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Add the enzyme</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'The molecules are drawn as beads, far larger than life and much shorter: a real starch molecule is a chain of thousands of sugar units.'));
    if (fchips) fchips.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b || frozen) return; food = b.dataset.f; msg = ''; bad = false; paint(); ctx.changed(); });
    if (echips) echips.addEventListener('click', (e) => { const b = e.target.closest('[data-e]'); if (!b || frozen) return; enz = b.dataset.e; msg = ''; bad = false; paint(); ctx.changed(); });
    if (btns) btns.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || frozen) return;
      if (b.hasAttribute('data-r')) { done = new Set(); enz = null; msg = ''; bad = false; paint(); ctx.changed(); return; }
      if (!enz) { bad = true; msg = 'Choose an enzyme first.'; paint(); return; }
      if (done.has(food)) return;
      if (FOODS[food].enz !== enz) { bad = true; msg = `No change. A ${enz} breaks down only ${ENZ[enz].on}, so ${FOODS[food].name} stays whole.`; paint(); ctx.changed(); return; }
      done.add(food); bad = false; msg = `The ${enz} breaks ${FOODS[food].name} into ${FOODS[food].into}: small molecules that can be absorbed.`;
      if (S.reducedMotion()) { k = 1; paint(); ctx.changed(); return; }
      const t0 = performance.now(); k = 0;
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / 700); paint(); if (k < 1) raf = requestAnimationFrame(step); };
      paint(); ctx.changed(); raf = requestAnimationFrame(step);
    });
    function drawFood(id, split) {
      const s = split ? k : 0, y = 104;
      let h = '';
      if (id === 'starch') {
        const n = 8, gap = 26 + s * 10, x0 = 170 - ((n - 1) * gap) / 2;
        if (!split) h += `<line class="dgbond" x1="${x0}" y1="${y}" x2="${x0 + (n - 1) * gap}" y2="${y}"/>`;
        for (let i = 0; i < n; i++) { const x = x0 + i * gap, yy = y + (split ? Math.sin(i * 1.7) * 14 * s : 0); h += `<polygon class="dgst" points="${[0, 1, 2, 3, 4, 5].map((a) => `${(x + 11 * Math.cos(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)},${(yy + 11 * Math.sin(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)}`).join(' ')}"/>`; }
        h += label(170, 160, split ? 'sugars: small, soluble molecules' : 'starch: a chain of sugar units');
      } else if (id === 'protein') {
        const n = 8, gap = 26 + s * 10, x0 = 170 - ((n - 1) * gap) / 2, cls = ['', 'b', 'c', 'd', 'b', '', 'd', 'c'];
        if (!split) h += `<line class="dgbond" x1="${x0}" y1="${y}" x2="${x0 + (n - 1) * gap}" y2="${y}"/>`;
        for (let i = 0; i < n; i++) { const x = x0 + i * gap, yy = y + (split ? Math.cos(i * 1.9) * 14 * s : 0); h += `<circle class="dgpr ${cls[i]}" cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="10"/>`; }
        h += label(170, 160, split ? 'amino acids: small, soluble molecules' : 'a protein: a chain of amino acids of different kinds');
      } else {
        const gx = 118 - s * 22, ty = [78, 104, 130];
        h += `<rect class="dgfat" x="${gx}" y="64" width="34" height="80" rx="6"/>` + label(gx + 17, 58, 'glycerol', 'middle');
        ty.forEach((yy, i) => {
          const x0 = gx + 34 + s * (26 + i * 6), yo = yy + (split ? (i - 1) * 6 * s : 0);
          let d = `M${x0.toFixed(1)} ${yo.toFixed(1)}`;
          for (let j = 1; j <= 8; j++) d += `L${(x0 + j * 16).toFixed(1)} ${(yo + (j % 2 ? -6 : 6)).toFixed(1)}`;
          h += `<path class="dgtail" d="${d}"/>`;
        });
        h += label(170, 172, split ? 'fatty acids and glycerol: small molecules' : 'a fat: glycerol joined to three fatty acids');
      }
      return h;
    }
    function paint() {
      const split = done.has(food);
      let h = drawFood(food, split);
      if (enz) h += `<g transform="translate(298 30)"><path class="dgenz" d="M-26 -12H18Q26 -12 26 -4V4Q26 12 18 12H-26L-14 0Z"/></g>` + label(300, 54, enz, 'middle');
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `${cap(FOODS[food].name)}${split ? `, broken down into ${FOODS[food].into}` : ', whole'}${enz ? `, with ${enz} added` : ''}.`);
      read.innerHTML = rows([['Food molecule', FOODS[food].name, true], ['Enzyme', enz || 'none chosen', true], ['Broken down', `${done.size} of 3`]]);
      if (fchips) fchips.querySelectorAll('[data-f]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.f === food ? 'true' : 'false'); b.disabled = frozen; });
      if (echips) echips.querySelectorAll('[data-e]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.e === enz ? 'true' : 'false'); b.disabled = frozen; });
      if (btns) { btns.querySelector('[data-go]').disabled = frozen || split; btns.querySelector('[data-r]').disabled = frozen || (!done.size && !enz); }
      note.classList.toggle('bad', bad);
      note.textContent = msg || (split ? `${cap(FOODS[food].name)} has been broken down. Choose another food molecule.` : 'Choose a food molecule and an enzyme, then add the enzyme.');
    }
    paint();
    return {
      ready: () => !goal || done.size > 0,
      check() {
        if (!goal) return { ok: true };
        const left = need.filter((id) => !done.has(id));
        return left.length ? { ok: false, msg: `Not yet: ${left.map((id) => FOODS[id].name).join(' and ')} ${left.length > 1 ? 'are' : 'is'} still whole.` } : { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cancelAnimationFrame(raf); need.forEach((id) => done.add(id)); food = need[need.length - 1] || food; enz = FOODS[food].enz; k = 1; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- mealtrack: one meal, followed through the gut as bars ---------- */
  // Illustrative shares of a meal of rice, chicken and vegetables still in the gut as it leaves each part. Saliva starts on the
  // starch, the stomach on the proteins, and the small intestine finishes all three and absorbs them; human enzymes cannot digest
  // fibre, though bacteria in the large intestine break down a little. Water: most is absorbed in the small intestine, most of the
  // rest in the large intestine. Times are rough and vary from person to person.
  const STOPS = [
    { id: 'mouth', place: 'mouth', name: 'Leaving the mouth', time: 'about a minute', st: 90, pr: 100, fat: 100, fib: 100, water: 70, abs: 0,
      say: 'Chewed and moistened. Saliva has begun breaking the starch into sugar.' },
    { id: 'stomach', place: 'stomach', name: 'Leaving the stomach', time: 'about 3 hours', st: 90, pr: 70, fat: 100, fib: 100, water: 100, abs: 0,
      say: 'Churned with the stomach’s acidic juice, which adds water. Proteins have begun to be digested.' },
    { id: 'small', place: 'small intestine', name: 'Leaving the small intestine', time: 'about 8 hours', st: 0, pr: 0, fat: 0, fib: 100, water: 20, abs: 100,
      say: 'The starch, proteins and fats are all digested, and the small molecules have passed into the blood. Most of the water has been absorbed too. The fibre is left.' },
    { id: 'large', place: 'large intestine', name: 'Leaving the large intestine', time: 'a day or more', st: 0, pr: 0, fat: 0, fib: 85, water: 5, abs: 100,
      say: 'Most of the water left has been taken back, and bacteria have broken down a little of the fibre. What remains is faeces, stored in the rectum.' },
  ];
  S.MEALTRACK = STOPS;

  S.widget('mealtrack', (host, cfg, ctx) => {
    const W = 340, H = 268, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const start = Math.max(0, STOPS.findIndex((s) => s.id === (cfg.at || 'mouth')));
    let i = start, moved = false, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A meal followed through the gut');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button" data-b>Back</button><button class="btn" type="button" data-n>Move it on</button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A meal of rice, chicken and vegetables. The shares and times are typical, not measured; they vary from meal to meal and person to person.'));
    if (btns) btns.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || frozen) return;
      const d = b.hasAttribute('data-n') ? 1 : -1;
      if (i + d < 0 || i + d >= STOPS.length) return;
      i += d; moved = true; paint(); ctx.changed();
    });
    const COLS = [['st', 'starch', 'dgst'], ['pr', 'protein', 'dgpr'], ['fat', 'fat', 'dgfat'], ['fib', 'fibre', 'dgfib'], ['water', 'water', 'dgwat'], ['abs', 'blood', 'dgabs']];
    function paint() {
      const s = STOPS[i];
      const xs = [44, 124, 214, 300];
      let h = `<line x1="${xs[0]}" y1="30" x2="${xs[3]}" y2="30" class="dgline"/>`;
      STOPS.forEach((t, j) => {
        const two = t.place.split(' ');
        h += `<circle cx="${xs[j]}" cy="30" r="${j === i ? 9 : 6}" class="${j === i ? 'dgdot on' : j < i ? 'dgdot past' : 'dgdot'}"/>`;
        h += two.length > 1 ? label(xs[j], 54, two[0]) + label(xs[j], 67, two[1]) : label(xs[j], 54, t.place);
      });
      // bars: a baseline at y 236, full height 120
      const base = 236, full = 120, bw = 34;
      h += `<line x1="16" y1="${base}" x2="324" y2="${base}" class="dgaxis"/>`;
      h += `<line x1="276" y1="96" x2="276" y2="${base + 26}" class="dgsep"/>`;
      COLS.forEach(([k, name, cls], j) => {
        const x = 40 + j * 46 + (j === 5 ? 12 : 0), v = s[k], hh = full * v / 100;
        h += `<rect class="dgbar ${cls}" x="${x - bw / 2}" y="${(base - hh).toFixed(1)}" width="${bw}" height="${hh.toFixed(1)}" rx="3"/>`;
        if (k !== 'water') h += `<text class="dgval" x="${x}" y="${(base - hh - 6).toFixed(1)}" text-anchor="middle">${v}%</text>`;
        h += label(x, base + 16, name);
      });
      h += label(150, 92, 'still in the gut', 'middle', 'dgcap') + label(310, 92, 'absorbed', 'end', 'dgcap');
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `${s.name}: starch ${s.st}%, protein ${s.pr}%, fat ${s.fat}% and fibre ${s.fib}% of what was eaten still in the gut; ${s.abs}% of the digested food absorbed into the blood.`);
      read.innerHTML = rows([['Where the meal is', s.name.replace('Leaving', 'leaving'), true], ['Time since eating', s.time, true]]);
      if (btns) { btns.querySelector('[data-b]').disabled = frozen || i === 0; btns.querySelector('[data-n]').disabled = frozen || i === STOPS.length - 1; }
      note.classList.remove('bad');
      note.textContent = s.say;
    }
    paint();
    return {
      ready: () => !goal || moved,
      check() {
        if (!goal) return { ok: true };
        const want = STOPS.findIndex((s) => s.id === goal.stop);
        if (i === want) return { ok: true };
        const s = STOPS[i];
        if (i < want) {
          const left = [['st', 'starch'], ['pr', 'protein'], ['fat', 'fat']].filter(([k]) => s[k] > 0).map(([, n]) => n);
          return { ok: false, msg: left.length ? `Not yet: some ${left.join(', ').replace(/, ([^,]*)$/, ' and $1')} is still to be digested here.` : 'Not yet.' };
        }
        return { ok: false, msg: (goal.late && goal.late[s.id]) || 'Nothing is left to digest here, but it was all gone one part earlier. Go back.' };
      },
      retry() { frozen = false; paint(); },
      reveal() { i = Math.max(0, STOPS.findIndex((s) => s.id === goal?.stop)); moved = true; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- sugarcurve: sugar in the blood after a meal ---------- */
  // An illustrative model, not data: level = base + A (t / tp) e^(1 − t / tp), in arbitrary units with the healthy range from 4 to 8.
  // A sweet drink's sugar needs no digesting, so it rises fastest and highest; white rice's starch is digested quickly; brown rice
  // and vegetables, with more fibre, release their sugar slowly. With diabetes the level starts above the healthy range, rises
  // higher and falls slowly. A walk after the meal lowers the rise, as working muscles use sugar in respiration.
  const MEALS = { drink: { name: 'a sweet drink', short: 'Sweet drink', A: 4.4, tp: 0.5 }, white: { name: 'white rice', short: 'White rice', A: 3.2, tp: 0.75 }, brown: { name: 'brown rice and vegetables', short: 'Brown rice and vegetables', A: 2.2, tp: 1 } };
  const BAND = [4, 8], BASE = { healthy: 5, diabetes: 8.6 };
  function sugar(meal, who, walk, t) {
    const m = MEALS[meal]; let A = m.A, tp = m.tp;
    if (who === 'diabetes') { A *= 1.7; tp *= 1.8; }
    if (walk) A *= 0.75;
    return BASE[who] + A * (t / tp) * Math.exp(1 - t / tp);
  }
  function runStats(r) {
    let peak = 0, tPeak = 0;
    for (let t = 0; t <= 4.0001; t += 0.01) { const v = sugar(r.meal, r.who, r.walk, t); if (v > peak) { peak = v; tPeak = t; } }
    const start = sugar(r.meal, r.who, r.walk, 0);
    let back = null;
    if (peak > BAND[1]) for (let t = tPeak; t <= 4.0001; t += 0.01) if (sugar(r.meal, r.who, r.walk, t) <= BAND[1]) { back = t; break; }
    return { peak, tPeak, above: peak > BAND[1], startAbove: start > BAND[1], back };
  }
  S.sugarLevel = sugar; S.sugarStats = runStats;

  S.widget('sugarcurve', (host, cfg, ctx) => {
    const W = 340, H = 246, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let meal = cfg.meal || 'drink', who = cfg.who || 'healthy', walk = !!cfg.walk, runs = (cfg.runs || []).map((r) => ({ ...r })), k = 1, raf = 0, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'Sugar in the blood after a meal');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let mchips = null, wchips = null, xchips = null, btns = null;
    if (!fixed) {
      mchips = el('div', 'fc-chips', Object.keys(MEALS).map((id) => `<button class="fc-chip" type="button" data-m="${id}" aria-pressed="false">${MEALS[id].short}</button>`).join('')); w.appendChild(mchips);
      if (cfg.whoCtl !== false) { wchips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-p="healthy" aria-pressed="false">No diabetes</button><button class="fc-chip" type="button" data-p="diabetes" aria-pressed="false">Diabetes</button>'); w.appendChild(wchips); }
      if (cfg.walkCtl !== false) { xchips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-x aria-pressed="false">A 20 minute walk after eating</button>'); w.appendChild(xchips); }
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Eat the meal</button><button class="btn quiet small" type="button" data-c>Clear the graph</button>'); w.appendChild(btns);
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A model, not one person’s readings: the curves show the usual pattern. Real levels vary from person to person and meal to meal.'));
    const same = (a, b) => a.meal === b.meal && a.who === b.who && !!a.walk === !!b.walk;
    if (mchips) mchips.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b || frozen) return; meal = b.dataset.m; paint(); });
    if (wchips) wchips.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b || frozen) return; who = b.dataset.p; paint(); });
    if (xchips) xchips.addEventListener('click', (e) => { if (!e.target.closest('[data-x]') || frozen) return; walk = !walk; paint(); });
    if (btns) btns.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || frozen) return;
      if (b.hasAttribute('data-c')) { runs = []; paint(); ctx.changed(); return; }
      const r = { meal, who, walk };
      runs = runs.filter((x) => !same(x, r)).concat([r]).slice(-4);
      if (S.reducedMotion()) { k = 1; paint(); ctx.changed(); return; }
      const t0 = performance.now(); k = 0;
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / 900); paint(); if (k < 1) raf = requestAnimationFrame(step); };
      paint(); ctx.changed(); raf = requestAnimationFrame(step);
    });
    const X0 = 40, X1 = 324, Y0 = 204, Y1 = 30, YMIN = 2;
    let YMAX = 11; // the scale opens out to 17 once a curve for diabetes is drawn
    const px = (t) => X0 + (X1 - X0) * t / 4, py = (v) => Y0 - (Y0 - Y1) * (Math.min(YMAX, v) - YMIN) / (YMAX - YMIN);
    function curve(r, upto) {
      let d = '';
      for (let t = 0; t <= upto + 1e-9; t += 0.04) d += `${d ? 'L' : 'M'}${px(t).toFixed(1)} ${py(sugar(r.meal, r.who, r.walk, t)).toFixed(1)}`;
      return d;
    }
    function fmtBack(st) {
      if (st.startAbove || (st.above && st.back == null)) return 'not within 4 hours';
      if (!st.above) return 'never left it';
      const m = Math.round(st.back * 60 / 15) * 15, hr = Math.floor(m / 60), mn = m % 60;
      return `after about ${hr ? `${hr} hour${hr > 1 ? 's' : ''}` : ''}${hr && mn ? ' ' : ''}${mn ? `${mn} minutes` : ''}`;
    }
    function paint() {
      YMAX = runs.some((r) => r.who === 'diabetes') ? 17 : 11;
      let h = `<rect class="dgband" x="${X0}" y="${py(BAND[1]).toFixed(1)}" width="${X1 - X0}" height="${(py(BAND[0]) - py(BAND[1])).toFixed(1)}"/>`;
      h += label(X0 + 6, py(BAND[0]) - 5, 'healthy range', 'start', 'dgcap');
      h += `<line class="dgaxis" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/><line class="dgaxis" x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 8}"/>`;
      [0, 1, 2, 3, 4].forEach((t) => { h += `<line class="dgaxis" x1="${px(t)}" y1="${Y0}" x2="${px(t)}" y2="${Y0 + 4}"/>` + label(px(t), Y0 + 16, String(t)); });
      h += label((X0 + X1) / 2, Y0 + 30, 'hours after eating') + label(X0 - 4, 14, 'sugar in the blood', 'start');
      const last = runs[runs.length - 1];
      runs.forEach((r, j) => {
        const isLast = j === runs.length - 1;
        h += `<path class="dgcurve${isLast ? ' on' : ''}${r.who === 'diabetes' ? ' db' : ''}" d="${curve(r, isLast ? 4 * k : 4)}"/>`;
      });
      if (last && k >= 1) {
        const st = runStats(last);
        const txt = `${MEALS[last.meal].short.toLowerCase()}${last.who === 'diabetes' ? ', diabetes' : ''}${last.walk ? ', walk' : ''}`;
        const lx = px(st.tPeak) + 8, ly = Math.max(Y1, py(st.peak) - 6), fits = lx + txt.length * 6 <= X1;
        h += label(fits ? lx : X1 - 4, ly, txt, fits ? 'start' : 'end', `dgcap on${last.who === 'diabetes' ? ' db' : ''}`);
      }
      svg.innerHTML = h;
      const st = last ? runStats(last) : null;
      svg.setAttribute('aria-label', last ? `Sugar in the blood after ${MEALS[last.meal].name}${last.who === 'diabetes' ? ', for a person with diabetes' : ''}${last.walk ? ', with a walk after eating' : ''}: its highest level is ${st.above ? 'above' : 'within'} the healthy range.` : 'An empty graph of sugar in the blood against hours after eating, with the healthy range shaded.');
      read.innerHTML = last ? rows([['Highest level', st.above ? 'above the range' : 'within the range', true], ['Back in the range', fmtBack(st), true]]) : rows([['Highest level', 'eat a meal first', true]]);
      if (mchips) mchips.querySelectorAll('[data-m]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.m === meal ? 'true' : 'false'); b.disabled = frozen; });
      if (wchips) wchips.querySelectorAll('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.p === who ? 'true' : 'false'); b.disabled = frozen; });
      if (xchips) { const b = xchips.querySelector('[data-x]'); b.setAttribute('aria-pressed', walk ? 'true' : 'false'); b.disabled = frozen; }
      if (btns) { btns.querySelector('[data-go]').disabled = frozen; btns.querySelector('[data-c]').disabled = frozen || !runs.length; }
      note.classList.remove('bad');
      if (!last) note.textContent = 'Choose a meal, then eat it.';
      else if (last.who === 'diabetes') note.textContent = st.peak > 14 ? 'The level starts above the healthy range, shoots up and is still high four hours later: the body cannot bring it back down well.' : 'The level starts above the healthy range, rises further and falls only slowly.';
      else if (last.meal === 'drink') note.textContent = 'The sugar in the drink needs no digesting, so it is absorbed almost at once: the level shoots up, then the body brings it back down.';
      else if (last.meal === 'white') note.textContent = 'The starch in white rice is digested quickly into sugar, so the level rises fast, a little above the healthy range.';
      else note.textContent = 'The fibre in brown rice and vegetables slows digestion, so the sugar enters the blood gradually and the level stays in the healthy range.';
      if (last && last.walk && last.who === 'healthy') note.textContent += ' The walk lowered the rise: working muscles use sugar in respiration.';
    }
    paint();
    const done = (r) => runs.some((x) => same(x, r));
    return {
      ready: () => !goal || runs.length > 0,
      check() {
        if (!goal) return { ok: true };
        if (!runs.length) return { ok: false, msg: 'Eat a meal first.' };
        if (goal.within) {
          if (runs.some((r) => r.who === 'healthy' && !r.walk && !runStats(r).above)) return { ok: true };
          const last = runs[runs.length - 1];
          if (last.walk) return { ok: false, msg: 'Without the walk this time: which meal on its own keeps the level in the range?' };
          if (last.who === 'diabetes') return { ok: false, msg: 'Try it for a person without diabetes first.' };
          return { ok: false, msg: last.meal === 'drink' ? 'The drink’s sugar is absorbed almost at once. Which meal releases its sugar slowly?' : 'Closer, but still a little above the range. Which meal has more fibre?' };
        }
        if (goal.compare) {
          const m = goal.compare;
          if (done({ meal: m, who: 'healthy', walk: false }) && done({ meal: m, who: 'diabetes', walk: false })) return { ok: true };
          return { ok: false, msg: `Give ${MEALS[m].name} to a person with diabetes and to one without, with no walk, and compare the curves.` };
        }
        if (goal.walk) {
          const ok = runs.some((r) => r.walk && done({ meal: r.meal, who: r.who, walk: false }));
          return ok ? { ok: true } : { ok: false, msg: 'Eat the same meal twice, once with the walk and once without, so the walk is the only thing that changes.' };
        }
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() {
        cancelAnimationFrame(raf); k = 1;
        if (goal && goal.within) { meal = 'brown'; who = 'healthy'; walk = false; runs = [{ meal, who, walk }]; }
        else if (goal && goal.compare) { meal = goal.compare; walk = false; runs = [{ meal, who: 'healthy', walk: false }, { meal, who: 'diabetes', walk: false }]; who = 'diabetes'; }
        else if (goal && goal.walk) { meal = 'white'; who = 'healthy'; runs = [{ meal, who, walk: false }, { meal, who, walk: true }]; walk = true; }
        paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
