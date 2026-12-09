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
})();
