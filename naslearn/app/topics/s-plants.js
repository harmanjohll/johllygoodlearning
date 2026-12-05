/* NasLearn · Science · Parts of a plant (Primary 3, Systems)
   The parts of a flowering plant and what each one does: roots hold the
   plant firmly in the soil and take in water and mineral salts; the stem
   holds up the leaves and flowers and carries water up from the roots and
   food from the leaves; leaves make food for the plant, using light; flowers
   make fruits, and fruits hold seeds that grow into new plants. The coloured
   water test as evidence that the stem carries water. The parts working
   together as a system. Photosynthesis (P5), pollination and seed dispersal
   are left out.
   Topic-local, all prefixed plt:
     plt-parts  a drawn flowering plant with the soil cut away. Tap a part to
                see its name (tap: 'name') or its name and function (tap: 'job',
                the default in the Play tab, with "Show water" and "Show food").
                Marked with find: '<part>' (tap the right part). As a picture:
                static, labels, mark, flow ('water' | 'food' | 'both').
     plt-days   a time lapse: tap the days to see what changed (sets: dye,
                fruit, seed). A picture; it does not mark.
   and drawn scenes (plt-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f = (n) => Math.round(n * 10) / 10;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-plants', `
.plt{display:grid;gap:10px;justify-items:center;width:100%}
.plt-svg{max-width:380px}
.plt-p{outline:none}
.plt.live .plt-p{cursor:pointer}
.plt.lock .plt-p{cursor:default}
.pic-svg .plt-hit{fill:transparent;stroke:transparent;pointer-events:all;transition:fill .15s,stroke .15s}
.plt.live:not(.lock) .plt-p:hover .plt-hit{fill:color-mix(in srgb,var(--subj) 8%,transparent);stroke:color-mix(in srgb,var(--subj) 8%,transparent)}
.plt-p:focus-visible .plt-hit{stroke:color-mix(in srgb,var(--subj) 60%,transparent)}
.pic-svg .plt-p.on .plt-hit,.pic-svg .plt-p.mark .plt-hit{fill:color-mix(in srgb,var(--subj) 26%,transparent);stroke:color-mix(in srgb,var(--subj) 26%,transparent)}
.pic-svg .plt-p.good .plt-hit{fill:color-mix(in srgb,var(--ok) 24%,transparent);stroke:color-mix(in srgb,var(--ok) 24%,transparent)}
.pic-svg .plt-p.bad .plt-hit{fill:color-mix(in srgb,var(--shu) 20%,transparent);stroke:color-mix(in srgb,var(--shu) 20%,transparent)}
.pic-svg .plt-pet{fill:color-mix(in srgb,var(--kin) 50%,var(--paper));stroke:var(--ink2);stroke-width:1.8}
.pic-svg .plt-fru{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .plt-tw0{fill:none;stroke:var(--ink2);stroke-width:7.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .plt-tw1{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .plt-root{fill:none;stroke:var(--ink2);stroke-width:2.6;stroke-linecap:round}
.pic-svg .plt-vein{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-linecap:round;opacity:.6}
.pic-svg .plt-drop{fill:var(--malay)}
.pic-svg .plt-seed{fill:color-mix(in srgb,var(--kin) 35%,var(--paper));stroke:var(--ink2);stroke-width:1.5}
.pic-svg .plt-orange{fill:color-mix(in srgb,var(--shu) 45%,var(--kin));stroke:var(--ink2);stroke-width:2}
.pic-svg .plt-yellow{fill:color-mix(in srgb,var(--kin) 55%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .plt-pink{fill:color-mix(in srgb,var(--shu) 32%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .plt-bark{fill:color-mix(in srgb,var(--kin) 40%,var(--ink3));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .plt-cat{fill:var(--kin);stroke:var(--ink2);stroke-width:1.5}
.pic-svg .plt-bite{fill:var(--paper)}
.pic-svg .plt-pipe{fill:none;stroke:var(--paper);stroke-width:6.5;stroke-linecap:round;opacity:.9}
.pic-svg .plt-wat{fill:none;stroke:var(--malay);stroke-width:4.4;stroke-linecap:round;stroke-dasharray:.1 8;animation:pltW 1.1s linear infinite}
.pic-svg .plt-food{fill:none;stroke:var(--kin);stroke-width:3;stroke-linecap:round;stroke-dasharray:4 6;animation:pltF 1.3s linear infinite}
@keyframes pltW{to{stroke-dashoffset:-16.2}}
@keyframes pltF{to{stroke-dashoffset:-20}}
.plt.still .plt-wat,.plt.still .plt-food{animation:none}
@media (prefers-reduced-motion:reduce){.plt-wat,.plt-food{animation:none}}
.plt-flow,.plt-lab{pointer-events:none}
.pic-svg .plt-tag rect{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.pic-svg .plt-tag text{font:700 16px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.pic-svg .plt-tag path{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round}
.plt-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.plt-key{display:flex;gap:18px;justify-content:center;font-size:15.5px;color:var(--ink2)}
.plt-key span{display:inline-flex;align-items:center;gap:7px}
.plt-key i{display:inline-block;width:28px;height:8px}
.plt-key .w i{background:radial-gradient(circle,var(--malay) 2.4px,transparent 2.9px) 0 50%/9px 8px repeat-x}
.plt-key .f i{background:linear-gradient(90deg,var(--kin) 4px,transparent 4px) 0 50%/10px 3px repeat-x}
.plt-tg,.plt-d-row{display:flex;gap:8px;justify-content:center;width:100%}
.plt-tg button,.plt-d-row button{appearance:none;flex:1 1 0;max-width:150px;min-height:48px;padding:0 6px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.plt-d-row button{max-width:118px}
.plt-tg button:active,.plt-d-row button:active{transform:translateY(2px)}
.plt-tg button[aria-pressed=true],.plt-d-row button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.plt-d{display:grid;gap:10px;width:100%}
.plt-d-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
`);

  /* ---------- drawing helpers (classes from the pic widget, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const TX = 'style="font:700 15px var(--text);fill:var(--ink);text-anchor:middle"';
  const label = (x, y, s) => `<text x="${x}" y="${y}" ${TX}>${s}</text>`;
  /** A leaf shape pointing along +x from its base at 0,0: length L, half width about h. */
  const leafD = (L, h) => `M0 0C${f(L * 0.25)} ${f(-h * 1.3)} ${f(L * 0.72)} ${f(-h * 1.15)} ${L} 0C${f(L * 0.72)} ${f(h * 1.15)} ${f(L * 0.25)} ${f(h * 1.3)} 0 0Z`;
  const leaf = (x, y, a, L, h, cls) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path class="${cls || 'dye'}" d="${leafD(L, h)}"/>${L >= 20 ? `<path class="plt-vein" d="M3 0H${f(L * 0.88)}"/>` : ''}</g>`;
  /** A green stalk with an ink outline. */
  const twig = (d) => `<path class="plt-tw0" d="${d}"/><path class="plt-tw1" d="${d}"/>`;
  const pot = (x, base) => { const b = base || 160; return `<path class="paper" d="M${x - 22} ${b - 32}h44l-6 32h-32z"/><rect class="paper" x="${x - 26}" y="${b - 39}" width="52" height="9" rx="2"/>`; };
  const drop = (x, y) => `<path class="plt-drop" d="M${x} ${y - 6}q5 6 0 10q-5-4 0-10z"/>`;
  /** n petals (ellipses) round a centre; extra is a class or style attribute. */
  const ring = (x, y, n, dist, rx, ry, extra, start) => Array.from({ length: n }, (_, k) => {
    const a = (start == null ? -90 : start) + (k * 360) / n, r = (a * Math.PI) / 180;
    const cx = f(x + dist * Math.cos(r)), cy = f(y + dist * Math.sin(r));
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${f(a)} ${cx} ${cy})" ${extra}/>`;
  }).join('');
  /** Diagonal lines filling a box, for shade. */
  const hatch = (x0, y0, w, h, s) => {
    let d = '';
    for (let c = x0 - h + s / 2; c < x0 + w; c += s) {
      let sx = c, sy = y0 + h, ex = c + h, ey = y0;
      if (sx < x0) { sy -= x0 - sx; sx = x0; }
      if (ex > x0 + w) { ey += ex - (x0 + w); ex = x0 + w; }
      d += `M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}`;
    }
    return d;
  };
  /** A chilli hanging down from x,y. */
  const chilli = (x, y, len, cls) => {
    const w = 4.5 + len * 0.045;
    return `<path class="${cls}" d="M${f(x - w)} ${y}C${f(x - w - 2)} ${f(y + len * 0.45)} ${f(x - w + 2)} ${f(y + len * 0.8)} ${f(x + 6)} ${f(y + len)}C${f(x + 5)} ${f(y + len * 0.7)} ${f(x + w + 2)} ${f(y + len * 0.4)} ${f(x + w)} ${y}Z"/><path class="dye" d="M${f(x - w - 3)} ${y + 2}q${f(w + 3)} -9 ${f(2 * w + 6)} 0q${f(-w - 3)} 5 ${f(-2 * w - 6)} 0z"/>`;
  };
  const SOIL = (top) => `<rect class="soft" x="20" y="${top}" width="300" height="${168 - top}" rx="4"/><line class="ground" x1="20" y1="${top}" x2="320" y2="${top}"/>`
    + [[44, 16], [78, 40], [110, 22], [128, 54], [214, 18], [236, 46], [262, 30], [292, 52], [300, 12], [60, 56]].filter(([, dy]) => top + dy < 166).map(([x, dy]) => `<circle class="dot" cx="${x}" cy="${top + dy}" r="1.8" opacity=".4"/>`).join('');

  /* ---------- plt-parts: the drawn plant ----------
     viewBox 0 0 340 240: soil from y 176, the stem at x 170, the flower at the top,
     a fruit on a branch to the right, three leaves, and the roots under the soil. */
  const PARTS = {
    root: { label: 'roots', is: 'These are the roots.', job: 'They hold the plant firmly in the soil. They take in water and mineral salts.', where: 'the part under the soil', the: 'the roots' },
    stem: { label: 'stem', is: 'This is the stem.', job: 'It holds up the leaves and flowers. It carries water and food to the other parts.', where: 'the part that stands up in the middle', the: 'the stem' },
    leaf: { label: 'leaf', is: 'This is a leaf.', job: 'Leaves make food for the plant, using light.', where: 'a flat green part', the: 'a leaf' },
    flower: { label: 'flower', is: 'This is the flower.', job: 'It makes a fruit. The fruit grows where the flower was.', where: 'the part at the very top', the: 'the flower' },
    fruit: { label: 'fruit', is: 'This is a fruit.', job: 'It holds the seeds. Seeds can grow into new plants.', where: 'the round part on a branch', the: 'a fruit' },
  };
  // drawing order: the stem's touch area sits over the leaf bases, and the fruit and flower over the stem
  const ORDER = ['root', 'leaf', 'stem', 'fruit', 'flower'];
  const LEAVES = [{ x: 167, y: 128, a: 192, L: 80, h: 15 }, { x: 173, y: 150, a: -10, L: 76, h: 14 }, { x: 167, y: 92, a: 202, L: 54, h: 11 }];
  const at = (q) => `translate(${q.x} ${q.y}) rotate(${q.a})`;
  const ROOTS = 'M170 176C170 192 168 208 170 228M170 182C156 188 140 194 120 206M146 191C138 198 134 208 132 222M170 196C160 204 152 212 148 228M170 186C186 192 202 198 222 210M200 197C208 204 212 214 214 226M170 204C178 210 186 218 190 230M128 202l-8-2M124 210l-6 6M214 206l8-2M218 214l6 6M152 220l-6 4M188 222l6 4M134 216l-6 2M210 220l6 2';
  const PLANT_SOIL = '<rect class="soft" x="6" y="176" width="328" height="60" rx="6"/><line class="ground" x1="6" y1="176" x2="334" y2="176"/>'
    + [[30, 196], [58, 222], [84, 204], [262, 196], [292, 224], [314, 202], [104, 228], [246, 230]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.8" opacity=".4"/>`).join('');
  const PART_SVG = {
    root: { hit: '<rect class="plt-hit" x="100" y="178" width="140" height="58" rx="10" stroke-width="2.5"/>', body: `<path class="plt-root" d="${ROOTS}"/>` },
    stem: { hit: '<rect class="plt-hit" x="147" y="60" width="46" height="118" rx="10" stroke-width="2.5"/>',
      body: `<path class="dye" d="M165.5 177C164 140 167 100 166.5 66H173.5C173 100 176 140 174.5 177Z"/>${twig('M172 110C192 98 218 86 244 88')}` },
    leaf: { hit: LEAVES.map((q) => `<path class="plt-hit" d="${leafD(q.L, q.h)}" transform="${at(q)}" stroke-width="20"/>`).join(''),
      body: LEAVES.map((q) => leaf(q.x, q.y, q.a, q.L, q.h)).join('') },
    fruit: { hit: '<circle class="plt-hit" cx="246" cy="103" r="25" stroke-width="2.5"/>',
      body: '<circle class="plt-fru" cx="246" cy="105" r="15"/><ellipse class="paper" cx="240" cy="99" rx="4" ry="2.6" style="stroke:none;opacity:.7"/><path class="dye" d="M235 91q11-9 22 0q-11 5-22 0z"/>' },
    flower: { hit: '<circle class="plt-hit" cx="170" cy="40" r="31" stroke-width="2.5"/>',
      body: `${ring(170, 40, 5, 12, 12, 8.5, 'class="plt-pet"')}<circle class="kin" cx="170" cy="40" r="7"/><circle class="ink" cx="170" cy="40" r="7"/>` },
  };
  const TAGS = {
    root: { x: 268, y: 214, line: 'M224 211L238 214' },
    stem: { x: 120, y: 162, line: 'M146 162L165 162' },
    leaf: { x: 50, y: 112, line: 'M76 112L90 111' },
    flower: { x: 248, y: 32, line: 'M201 37L213 33' },
    fruit: { x: 299, y: 105, line: 'M262 105L268 105' },
  };
  const tag = (p, text) => {
    const t = TAGS[p], w = Math.round(String(text).length * 9.2 + 18);
    return `<g class="plt-tag"><path d="${t.line}"/><rect x="${f(t.x - w / 2)}" y="${t.y - 13}" width="${w}" height="26" rx="7"/><text x="${t.x}" y="${t.y + 1}">${esc(text)}</text></g>`;
  };
  /* water and food, each in a pale pipe so the dots show on the green stem and leaves */
  const inLeaf = (q, d) => `<g transform="${at(q)}"><path class="plt-pipe" d="${d}"/><path class="CLS" d="${d}"/></g>`;
  const pipe = (d) => `<path class="plt-pipe" d="${d}"/><path class="CLS" d="${d}"/>`;
  const WATER = (pipe('M124 206C140 196 154 190 166 186') + pipe('M220 210C204 200 188 192 167 188') + pipe('M166.5 226V70') + pipe('M167 106C190 94 214 84 238 87')
    + LEAVES.map((q) => inLeaf(q, `M2 -3H${f(q.L * 0.7)}`)).join('')).replace(/CLS/g, 'plt-wat');
  const FOOD = (pipe('M173.5 132V70') + pipe('M173.5 132V226') + pipe('M174 113C195 102 218 93 240 96')
    + LEAVES.map((q) => inLeaf(q, `M${f(q.L * 0.7)} 3H2`)).join('')).replace(/CLS/g, 'plt-food');
  const FLOW_SAY = {
    water: 'Blue dots show water. It goes in at the roots, then up the stem to the leaves, the flower and the fruit.',
    food: 'Gold dashes show food. It is made in the leaves. The stem carries it to every part, even down to the roots.',
    both: 'Blue dots show water going up from the roots. Gold dashes show food going from the leaves to every part.',
  };

  /* cfg: tap 'name' | 'job' (tap a part to see its name, or its name and function); find '<part>' (marked:
          tap the right part), wrong { part: 'message' }, again (added after "That is the stem.");
          static (a picture), labels (true or a list of parts), mark '<part>' (a glow; with q: true, a "?" tag too),
          flow 'water' | 'food' | 'both', alt. In the Play tab: tap shows the function, with water and food buttons. */
  S.widget('plt-parts', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const find = !free && !ctx.figure && !cfg.static ? cfg.find : null;
    const live = !cfg.static && (free || !!find || !!cfg.tap);
    const tapMode = find ? 'find' : cfg.tap || 'job';
    const shown = new Set(cfg.labels === true ? ORDER : cfg.labels || []);
    let sel = null, state = '', locked = false;
    const flows = new Set(cfg.flow === 'both' ? ['water', 'food'] : cfg.flow ? [cfg.flow] : []);
    const alt = cfg.alt || 'A flowering plant with the soil cut away: roots under the soil, a stem, leaves, a flower at the top and a fruit on a branch.';
    const w = el('div', `plt${live ? ' live' : ''}${S.reducedMotion() ? ' still' : ''}`);
    const groups = ORDER.map((p) => `<g class="plt-p" data-p="${p}"${live ? ` role="button" tabindex="0" aria-pressed="false" aria-label="${esc(find ? cap(PARTS[p].where) : cap(PARTS[p].the))}"` : ''}>${PART_SVG[p].hit}${PART_SVG[p].body}</g>`).join('');
    w.innerHTML = `<svg class="pic-svg plt-svg" viewBox="0 0 340 240" ${live ? `role="group" aria-label="${esc(alt)} Tap a part."` : `role="img" aria-label="${esc(alt)}"`}>${PLANT_SOIL}${groups}<g class="plt-flow"></g><g class="plt-lab"></g></svg>
      <div class="plt-key" hidden></div>${live ? '<div class="plt-say" aria-live="polite"></div>' : ''}${free ? '<div class="plt-tg" role="group" aria-label="Show what moves"><button type="button" data-f="water" aria-pressed="false">Show water</button><button type="button" data-f="food" aria-pressed="false">Show food</button></div>' : ''}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.plt-say'), key = w.querySelector('.plt-key');
    const flowG = svg.querySelector('.plt-flow'), labG = svg.querySelector('.plt-lab');
    const gs = {}; svg.querySelectorAll('.plt-p').forEach((g) => { gs[g.dataset.p] = g; });

    function paint() {
      ORDER.forEach((p) => {
        const g = gs[p];
        g.classList.toggle('on', sel === p && !state);
        g.classList.toggle('good', sel === p && state === 'good');
        g.classList.toggle('bad', sel === p && state === 'bad');
        g.classList.toggle('mark', cfg.mark === p);
        if (live) { g.setAttribute('aria-pressed', String(sel === p)); g.setAttribute('tabindex', locked ? '-1' : '0'); }
      });
      const labs = new Set(shown);
      if (sel && tapMode !== 'find') labs.add(sel);
      let out = ORDER.filter((p) => labs.has(p)).map((p) => tag(p, PARTS[p].label)).join('');
      if (cfg.mark && cfg.q && !labs.has(cfg.mark)) out += tag(cfg.mark, '?');
      labG.innerHTML = out;
      flowG.innerHTML = (flows.has('water') ? WATER : '') + (flows.has('food') ? FOOD : '');
      key.hidden = !flows.size;
      key.innerHTML = (flows.has('water') ? '<span class="w"><i></i>water</span>' : '') + (flows.has('food') ? '<span class="f"><i></i>food</span>' : '');
      w.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(flows.has(b.dataset.f))));
    }
    const sayIt = (t) => { if (!say) return; say.textContent = t; if (S.pref('readAloud', false)) S.speak(t); };
    function pick(p) {
      if (locked || !PARTS[p]) return;
      sel = p; state = '';
      S.sfx('tap'); paint();
      const P = PARTS[p];
      sayIt(tapMode === 'find' ? `You chose ${P.where}.` : tapMode === 'name' ? P.is : `${P.is} ${P.job}`);
      ctx.changed();
    }
    if (live) {
      svg.addEventListener('click', (ev) => { const g = ev.target.closest('.plt-p'); if (g) pick(g.dataset.p); });
      // Enter or Space on a part acts on that part, not on the lesson's Check button.
      svg.addEventListener('keydown', (ev) => {
        const g = ev.target.closest('.plt-p');
        if (!g || (ev.key !== 'Enter' && ev.key !== ' ')) return;
        ev.preventDefault(); ev.stopPropagation(); pick(g.dataset.p);
      });
      w.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.f;
        if (flows.has(k)) flows.delete(k); else flows.add(k);
        S.sfx('tap'); paint();
        sayIt(flows.size === 2 ? FLOW_SAY.both : flows.size ? FLOW_SAY[[...flows][0]] : 'The water and food are hidden. Tap a part of the plant.');
      }));
      if (say) say.textContent = find ? 'Tap a part of the plant.' : 'Tap any part of the plant.';
    }
    paint();

    return {
      speak: () => (say ? say.textContent : ''),
      ready: () => !find || sel != null,
      check() {
        if (!find) return { ok: true };
        if (sel === find) { state = 'good'; shown.add(sel); paint(); if (say) say.textContent = PARTS[sel].is; return { ok: true }; }
        state = 'bad'; paint();
        return { ok: false, msg: `That is ${PARTS[sel].the}. ${(cfg.wrong && cfg.wrong[sel]) || cfg.again || 'Look again at what the question asks.'}` };
      },
      retry() { state = ''; sel = null; paint(); if (say) say.textContent = 'Tap a part of the plant.'; },
      reveal() { if (find) { sel = find; state = 'good'; shown.add(sel); paint(); if (say) say.textContent = PARTS[sel].is; } },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- time lapses for plt-days (viewBox 0 0 340 172) ---------- */
  /* a white flower in red coloured water */
  const tint = (p) => `style="fill:color-mix(in srgb,var(--shu) ${p}%,var(--paper));stroke:var(--ink2);stroke-width:1.5"`;
  const glassAt = (y) => [f(134 + ((y - 92) * 6) / 68), f(206 - ((y - 92) * 6) / 68)];
  const carnation = (x, y, p) => ring(x, y, 10, 13, 13, 6, tint(p)) + ring(x, y, 6, 6, 8, 4.5, tint(p), -60) + `<circle cx="${x}" cy="${y}" r="4" ${tint(p)}/>`;
  const dyeGlass = (p, level) => {
    const [lx, rx] = glassAt(level);
    return `${G}<path class="paper" d="M134 92L140 160H200L206 92Z" style="stroke:none"/>
      <path d="M${lx} ${level}L140 160H200L${rx} ${level}Z" style="fill:color-mix(in srgb,var(--shu) 72%,var(--paper))"/>
      ${twig('M172 156C168 124 174 84 170 50')}${leaf(171, 112, -35, 36, 8)}${leaf(171, 86, 210, 32, 7)}${carnation(170, 38, p)}
      <path class="ink" d="M134 92L140 160H200L206 92M${lx} ${level}H${rx}"/>`;
  };
  const DYE = [
    { label: 'Day 1', say: 'Mei stands a white flower in red coloured water.', svg: dyeGlass(0, 102) },
    { label: 'Day 2', say: 'The petals start to turn red. The water has gone down a little.', svg: dyeGlass(32, 111) },
    { label: 'Day 3', say: 'The petals are red now. The water has gone down even more.', svg: dyeGlass(78, 120) },
    { label: 'Cut it', say: 'Mei cuts across the stem, high above the water. Inside, there are tiny red dots.',
      svg: `${G}<g transform="translate(-48 40) scale(.75)">${dyeGlass(78, 120).replace(G, '')}</g>
        <path class="ink" d="M66 92H96" style="stroke-dasharray:4 3"/><path class="ink" d="M100 92H190" opacity=".5"/><path class="ink" d="M190 92l-8-5M190 92l-8 5" opacity=".5"/>
        <circle class="dye" cx="252" cy="88" r="52"/><circle class="paper" cx="252" cy="88" r="44"/>
        ${Array.from({ length: 9 }, (_, k) => { const a = (k * 40 * Math.PI) / 180; return `<circle class="shu" cx="${f(252 + 30 * Math.cos(a))}" cy="${f(88 + 30 * Math.sin(a))}" r="5"/>`; }).join('')}
        ${label(252, 24, 'inside the stem')}` },
  ];
  /* one flower on a chilli plant becomes a fruit */
  const BRANCH = `${twig('M40 160C42 120 46 80 60 46')}${twig('M60 46C110 30 220 30 326 52')}${leaf(98, 38, 120, 54, 13)}${leaf(132, 33, 62, 48, 12)}${leaf(244, 36, 114, 54, 13)}${leaf(298, 46, 60, 46, 11)}${twig('M170 32C172 46 170 58 170 66')}`;
  const CALYX = '<path class="dye" d="M160 70q10-10 20 0q-10 5-20 0z"/>';
  const FRUIT = [
    { label: 'Day 1', say: 'A white flower opens on Mei’s chilli plant.', svg: `${G}${BRANCH}${ring(170, 88, 5, 15, 15, 9, 'class="paper"')}<circle class="kin" cx="170" cy="88" r="6"/><circle class="ink" cx="170" cy="88" r="6"/>${CALYX}` },
    { label: 'Day 3', say: 'The petals fall off. A tiny green bump is left where the flower was.',
      svg: `${G}${BRANCH}<ellipse class="dye" cx="170" cy="77" rx="5" ry="7.5"/>${CALYX}
        <ellipse class="paper" cx="146" cy="155" rx="10" ry="5" transform="rotate(-14 146 155)"/><ellipse class="paper" cx="174" cy="156" rx="10" ry="5" transform="rotate(8 174 156)"/><ellipse class="paper" cx="200" cy="154" rx="10" ry="5" transform="rotate(-24 200 154)"/>` },
    { label: 'Day 14', say: 'The bump has grown into a small green chilli.', svg: `${G}${BRANCH}${chilli(170, 68, 44, 'dye')}` },
    { label: 'Day 50', say: 'The chilli is long and red. It is a fruit, with seeds inside.', svg: `${G}${BRANCH}${chilli(170, 68, 86, 'plt-fru')}` },
  ];
  /* a chilli seed grows into a new plant */
  const SEEDB = (x, y) => `<ellipse class="plt-seed" cx="${x}" cy="${y}" rx="9" ry="6" transform="rotate(-20 ${x} ${y})"/>`;
  const SEED = [
    { label: 'Day 1', say: 'Mei plants a seed from her chilli. She waters it.', svg: `${SOIL(100)}${SEEDB(170, 128)}${drop(158, 52)}${drop(176, 66)}${drop(164, 82)}` },
    { label: 'Day 7', say: 'A root grows down, and a shoot comes up.',
      svg: `${SOIL(100)}<path class="plt-root" d="M168 132q-2 12 -4 26M166 146l-7 5"/>${twig('M172 125C176 110 172 96 170 86')}${leaf(170, 86, -40, 16, 4)}${leaf(170, 86, 220, 16, 4)}${SEEDB(170, 128)}` },
    { label: 'Day 21', say: 'The young plant has roots, a stem and leaves.',
      svg: `${SOIL(100)}<path class="plt-root" d="M170 126q-2 18 -1 38M169 138l-14 9M169 146l12 8M169 154l-9 8"/>${twig('M170 126C171 100 169 72 170 54')}${leaf(170, 84, -20, 18, 4.5)}${leaf(170, 84, 200, 18, 4.5)}${leaf(170, 66, -35, 28, 7)}${leaf(170, 58, 215, 28, 7)}` },
    { label: 'Day 60', say: 'It is a new chilli plant. One day it will have flowers and fruits too.',
      svg: `${SOIL(100)}<path class="plt-root" d="M170 104q-2 30 0 60M170 112l-28 16M150 124l-6 14M170 122l26 14M190 132l6 12M170 136l-18 18M170 140l16 20"/>${twig('M170 104C171 76 169 46 170 18')}${twig('M170 62C182 54 196 50 210 50')}${twig('M170 48C158 40 146 36 134 36')}
        ${leaf(170, 88, 195, 40, 9)}${leaf(170, 80, -12, 40, 9)}${leaf(210, 50, -20, 30, 7)}${leaf(134, 36, 200, 30, 7)}${leaf(170, 24, -60, 26, 6)}${leaf(170, 24, 240, 26, 6)}${leaf(196, 52, 60, 24, 6)}` },
  ];
  const SETS = { dye: DYE, fruit: FRUIT, seed: SEED };

  /* ---------- plt-days: tap a day to see the picture for that day ----------
     cfg: set 'dye' | 'fruit' | 'seed' (or frames [{ label, say, svg }]), start, alt, static (one frame, no buttons).
     A picture to explore; it does not mark. */
  S.widget('plt-days', (host, cfg) => {
    const fr = cfg.frames || SETS[cfg.set] || [];
    let k = Math.max(0, Math.min(cfg.start || 0, fr.length - 1));
    const still = !!cfg.static;
    const alts = { dye: 'A white flower standing in a glass of red coloured water, on different days', fruit: 'One flower on a chilli plant, on different days', seed: 'A chilli seed in the soil, on different days' };
    const w = el('div', 'plt-d');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || alts[cfg.set] || 'A picture')}"></svg><div class="plt-d-say" aria-live="polite"></div>
      ${still ? '' : `<div class="plt-d-row" role="group" aria-label="Choose a day">${fr.map((x, i) => `<button type="button" data-k="${i}" aria-pressed="false">${esc(x.label)}</button>`).join('')}</div>`}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.plt-d-say');
    const paint = () => {
      svg.innerHTML = fr[k].svg;
      say.textContent = `${fr[k].label}. ${fr[k].say}`;
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
    };
    const row = w.querySelector('.plt-d-row');
    if (row) row.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-k]'); if (!b) return;
      k = +b.dataset.k; S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {}, lock() {}, destroy() {} };
  });

  /* ---------- scenes for the pic widget ---------- */
  const ROOTBED = (y) => `<rect class="soft" x="10" y="${y}" width="320" height="${170 - y}" rx="4"/><line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const PULLER = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)">
      <path class="ink" d="M-7 -16l-10 16M7 -16l1 16"/><path class="fill" d="M-12 -46h24l4 30h-32z"/>
      <circle class="paper" cx="0" cy="-62" r="13"/><path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>
      <circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/><path class="ink" d="M-4 -55h8"/>
      <path class="ink" d="M10 -42L37 -39M10 -36L37 -34"/><circle class="paper" cx="38" cy="-38" r="3.6"/><circle class="paper" cx="38" cy="-33" r="3.6"/></g>`;
  S.scene('plt-pull', `${ROOTBED(118)}
    <path class="plt-root" d="M206 118C206 132 204 148 206 166M206 122C190 128 172 134 148 146M166 138C158 144 154 152 152 162M206 126C222 132 240 138 266 148M244 140C252 146 256 154 258 164M206 134C196 144 186 154 178 166M206 138C216 146 226 156 234 166M150 146l-10 2M266 148l10 0M186 156l-8 6M226 158l8 6M120 150l-8 4M290 152l8 4"/>
    ${twig('M206 120C205 96 207 64 206 30')}${leaf(206, 100, -12, 48, 11)}${leaf(206, 84, 22, 42, 10)}${leaf(206, 58, -36, 38, 9)}${leaf(206, 44, 218, 34, 8)}${leaf(206, 32, -70, 26, 6)}
    ${PULLER(174, 118)}
    <path class="ink" d="M136 46q-6 4-8 10M130 40q-8 4-11 12" opacity=".5"/>`);
  S.scene('plt-perk', `${G}${pot(100)}${pot(252)}
    ${twig('M100 121C100 98 106 82 122 80C132 80 136 88 135 98')}${leaf(102, 106, 150, 30, 7, 'fill')}${leaf(110, 88, 104, 28, 6, 'fill')}${leaf(135, 98, 96, 24, 6, 'fill')}
    <g transform="rotate(22 46 74)"><path class="fill" d="M62 72l26-13 3 6-27 15z"/><path class="ink" d="M30 62q16-20 32 0"/><path class="fill" d="M24 62h40l-4 28H28z"/><rect class="paper" x="86" y="53" width="8" height="13" rx="2" transform="rotate(-26 90 60)"/></g>
    ${drop(95, 92)}${drop(100, 104)}${drop(94, 113)}
    <path class="ink" d="M156 112h40M196 112l-8-5M196 112l-8 5"/>${label(176, 100, 'later')}
    ${twig('M252 121C251 98 253 76 252 54')}${leaf(252, 104, 200, 32, 7)}${leaf(252, 92, -20, 32, 7)}${leaf(252, 74, 210, 28, 6)}${leaf(252, 62, -32, 26, 6)}`);
  S.scene('plt-broken', `${G}${pot(140)}
    ${twig('M140 121C140 100 140 80 140 62')}${leaf(140, 108, 192, 46, 10)}${leaf(140, 94, -14, 44, 10)}${leaf(140, 78, 198, 38, 9)}
    ${twig('M140 62C156 60 182 66 196 86C206 100 210 116 210 132')}
    ${leaf(158, 61, 72, 32, 7, 'fill')}${leaf(184, 72, 104, 30, 7, 'fill')}${leaf(203, 96, 38, 28, 6, 'fill')}${leaf(208, 114, 130, 26, 6, 'fill')}
    ${ring(210, 142, 5, 8, 8, 5, 'class="plt-pet"', 90)}<circle class="kin" cx="210" cy="140" r="3"/>
    <path class="ink" d="M132 57l7 4-4 3 8 3"/><path class="ink" d="M98 44L130 56" opacity=".6"/>${label(74, 42, 'broken')}`);
  S.scene('plt-dark', `${G}<rect class="paper" x="18" y="18" width="76" height="86" rx="2"/><path class="ink" d="M56 18v86M18 61h76"/><circle class="kin" cx="76" cy="39" r="10"/><rect class="fill" x="12" y="104" width="88" height="7" rx="2"/>
    <path class="ink" d="M98 44L118 56M98 70L116 78" style="stroke-dasharray:3 6" opacity=".6"/>
    ${pot(140)}${twig('M140 121C139 98 141 74 140 46')}${leaf(140, 104, 200, 34, 8)}${leaf(140, 92, -20, 34, 8)}${leaf(140, 72, 210, 30, 7)}${leaf(140, 58, -30, 28, 7)}
    <rect class="fill" x="196" y="22" width="126" height="138" rx="3"/><rect class="soft" x="206" y="32" width="106" height="122"/><path class="ink" d="${hatch(206, 32, 106, 122, 12)}" opacity=".28"/>
    <path class="paper" d="M322 22l12 6v126l-12 6z"/>
    ${pot(259, 154)}${twig('M259 115C258 102 262 92 272 88C280 86 284 92 284 100')}${leaf(260, 104, 158, 26, 6, 'paper')}${leaf(270, 90, 110, 22, 5, 'paper')}${leaf(284, 100, 92, 20, 5, 'paper')}`);
  const eaten = (x, y, a, L, h) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="dye" d="${leafD(L, h)}"/>${[[0.42, -0.95, 0.7], [0.72, 0.8, 0.62], [0.2, 0.95, 0.48], [0.62, -0.15, 0.28]].map(([u, v, r]) => `<circle class="plt-bite" cx="${f(L * u)}" cy="${f(h * v)}" r="${f(h * r)}"/>`).join('')}<path class="plt-vein" d="M3 0H${f(L * 0.88)}" style="opacity:1"/></g>`;
  const cater = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${[0, 1, 2, 3, 4].map((i) => `<circle class="plt-cat" cx="${i * 6}" cy="${i % 2 ? -1.2 : 0}" r="3.8"/>`).join('')}<circle class="dot" cx="25" cy="-1.2" r="1.1"/></g>`;
  S.scene('plt-eaten', `${G}${pot(170)}${twig('M170 121C170 96 171 64 170 30')}
    ${eaten(170, 110, 196, 62, 14)}${eaten(170, 94, -16, 60, 13)}${eaten(170, 72, 204, 50, 11)}${eaten(170, 56, -26, 46, 10)}${eaten(170, 38, 230, 30, 7)}
    ${cater(118, 106, 6)}${cater(200, 92, -18)}${cater(132, 70, 20)}`);
  const papayaD = 'M18 96C18 64 48 50 82 52C118 54 150 70 170 88C175 94 175 100 170 106C150 124 118 138 82 140C48 142 18 128 18 96Z';
  const seedsIn = (cx, cy, rx, ry, n) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = Math.sqrt((i + 0.5) / n); return `<circle class="dot" cx="${f(cx + Math.cos(a) * r * rx)}" cy="${f(cy + Math.sin(a) * r * ry)}" r="3.4"/>`; }).join('');
  S.scene('plt-fruits', `<path class="plt-yellow" d="${papayaD}"/><path class="plt-orange" d="${papayaD}" transform="translate(92 96) scale(.9) translate(-92 -96)" style="stroke-width:1.2"/>
    <path d="M44 96C44 82 62 76 86 77C110 78 130 86 140 96C130 106 110 114 86 115C62 116 44 110 44 96Z" style="fill:color-mix(in srgb,var(--shu) 22%,var(--paper))"/>${seedsIn(90, 96, 40, 15, 26)}
    <g transform="rotate(-10 258 96)"><ellipse class="dye" cx="258" cy="96" rx="64" ry="46"/><ellipse class="plt-yellow" cx="258" cy="96" rx="57" ry="40" style="stroke-width:1.2"/>
    <ellipse class="paper" cx="258" cy="96" rx="38" ry="16"/><path class="ink" d="M230 92h56M234 100h48" opacity=".35"/></g>
    ${label(94, 164, 'papaya')}${label(258, 164, 'mango')}`);
  S.scene('plt-chilli', `<path class="plt-fru" d="M64 72C120 58 220 62 306 100C230 110 130 118 64 112C52 104 52 80 64 72Z"/>
    <path class="paper" d="M74 82C130 72 210 76 270 98C210 104 130 108 74 102C66 96 66 88 74 82Z"/>
    ${[[84, 88], [92, 96], [98, 86], [106, 94], [112, 85], [120, 93], [128, 87], [136, 95], [144, 89], [90, 80], [104, 101], [124, 100]].map(([x, y], i) => `<ellipse class="plt-seed" cx="${x}" cy="${y}" rx="4.8" ry="3.4" transform="rotate(${(i * 37) % 80 - 40} ${x} ${y})"/>`).join('')}
    <path class="dye" d="M66 70q-14 22 0 44q-10-22 0-44z"/>${twig('M60 92C48 92 38 86 30 76')}
    <path class="ink" d="M126 104L150 132" opacity=".6"/>${label(164, 148, 'seeds')}`);
  S.scene('plt-tomato', `<line class="ground" x1="20" y1="150" x2="320" y2="150"/>
    <circle class="plt-fru" cx="100" cy="106" r="42"/><path class="dye" d="M84 66l16 6 16-6-6 10 10 4-14 2-6 8-6-8-14-2 10-4z"/>${twig('M100 70V56')}
    <ellipse class="paper" cx="86" cy="94" rx="8" ry="5" style="stroke:none;opacity:.6"/>
    <circle class="plt-fru" cx="240" cy="106" r="42"/><circle class="plt-pink" cx="240" cy="106" r="35"/>
    ${[0, 120, 240].map((a) => { const r = ((a - 90) * Math.PI) / 180, cx = f(240 + 18 * Math.cos(r)), cy = f(106 + 18 * Math.sin(r)); return `<ellipse cx="${cx}" cy="${cy}" rx="13" ry="10" transform="rotate(${a} ${cx} ${cy})" style="fill:color-mix(in srgb,var(--shu) 14%,var(--paper))"/>${[[-5, -2, 30], [3, -4, -20], [-2, 4, 60], [6, 2, 10]].map(([dx, dy, r2]) => `<ellipse class="plt-seed" cx="${f(+cx + dx)}" cy="${f(+cy + dy)}" rx="3" ry="2" transform="rotate(${a + r2} ${f(+cx + dx)} ${f(+cy + dy)})"/>`).join('')}`; }).join('')}
    <circle cx="240" cy="106" r="6" style="fill:color-mix(in srgb,var(--shu) 40%,var(--paper))"/>`);
  const frond = (x0, y0, cx, cy, x1, y1, n, len) => {
    let s = twig(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`);
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), u = 1 - t;
      const px = u * u * x0 + 2 * u * t * cx + t * t * x1, py = u * u * y0 + 2 * u * t * cy + t * t * y1;
      const tx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), ty = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
      const a = (Math.atan2(ty, tx) * 180) / Math.PI, l = len * (1 - 0.55 * t);
      s += leaf(px, py, a + 62, l, l * 0.3) + leaf(px, py, a - 62, l, l * 0.3);
    }
    return s;
  };
  S.scene('plt-fern', `${G}${pot(170)}${frond(170, 121, 118, 70, 74, 84, 6, 20)}${frond(170, 121, 136, 56, 116, 28, 6, 19)}${frond(170, 121, 166, 60, 174, 16, 6, 18)}${frond(170, 121, 206, 50, 228, 28, 6, 19)}${frond(170, 121, 222, 70, 266, 84, 6, 20)}`);
  const rambutan = (x, y) => `<circle class="plt-fru" cx="${x}" cy="${y}" r="6"/>${ring(x, y, 8, 7.5, 2, 0.6, 'class="ink"')}`;
  S.scene('plt-tree', `${ROOTBED(132)}
    <path class="plt-root" d="M172 132C170 146 172 158 170 170M170 136C150 144 130 150 104 158M174 136C196 144 218 150 244 158M168 140C156 152 146 160 136 170M176 140C188 152 198 160 210 170M118 154l-8 6M232 154l8 6"/>
    <path class="plt-bark" d="M156 132C162 110 164 88 162 66H182C180 88 182 110 188 132Z"/>
    <path class="dye" d="M100 76C88 56 106 34 128 40C134 18 166 10 182 26C200 12 232 22 232 44C252 50 254 78 234 86C222 98 196 96 186 88C176 98 150 98 140 88C122 96 100 92 100 76Z"/>
    ${rambutan(124, 94)}${rambutan(136, 99)}${rambutan(128, 106)}${rambutan(212, 96)}${rambutan(224, 92)}${rambutan(218, 104)}
    <path class="ink" d="M188 122L238 122" opacity=".6"/>${label(266, 127, 'trunk')}`);

  /* ---------- figures used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plant = (o) => Object.assign({ type: 'plt-parts', static: true }, o || {});
  const ALT_DARK = 'One plant by a sunny window is green and tall. One plant in a dark cupboard is pale and drooping.';
  const JOBS = ['Root', 'Stem', 'Leaf', 'Flower', 'Fruit'];

  window.Studio.topic({
    id: 's-plants', subject: 'science', title: 'Parts of a plant',
    unit: 'Systems',
    blurb: 'Find out what each part of a plant does: the roots, stem, leaves, flowers and fruits. Then see how the parts work together to keep the plant alive.',
    badge: { name: 'Plant explorer', glyph: 'hill' },
    lessons: [
      {
        id: 'parts', title: 'The parts of a plant', mins: 5,
        goal: 'Name the parts of a flowering plant, and say what a function is.',
        screens: [
          { type: 'choice', fig: { type: 'plt-parts', tap: 'name' },
            text: 'Here is a whole plant. The soil is cut away, so you can see under it. Tap each part to see its name.',
            ask: 'Which part grows under the soil?', options: ['The roots', 'The stem', 'The leaves'], answer: 0,
            wrong: { 1: 'The stem stands up above the soil. Tap the part below the soil line.', 2: 'The leaves are up in the air. Tap the part below the soil line.' },
            hint: 'Look below the line where the soil starts.',
            why: 'The roots grow under the soil. We only see them when the soil is cut away.' },
          { type: 'say', title: 'Parts of a plant',
            text: `Most plants have ${term('roots')}, a ${term('stem')} and ${term('leaves')}. Many plants also have ${term('flowers')} and ${term('fruits')}.`,
            fig: plant({ labels: true }) },
          { type: 'widget', ask: 'Tap the stem.',
            widget: { type: 'plt-parts', find: 'stem', again: 'Find the part that joins the roots to the leaves.' },
            hint: 'Find the part that joins the roots to the leaves.',
            why: 'The stem stands up from the soil. The leaves, the flower and the fruit all grow from it.' },
          { type: 'multi', fig: plant(), cols: true,
            ask: 'Which parts of this plant are above the soil?', options: ['The stem', 'The leaves', 'The flower', 'The fruit', 'The roots'], answers: [0, 1, 2, 3],
            hint: 'Look above the soil line. Which parts can you see there?',
            why: 'The stem, the leaves, the flower and the fruit grow above the soil. Only the roots are under it.' },
          { type: 'choice', fig: pic('plt-pull', 'A girl pulls hard on a plant. Under the soil, its roots spread out wide.'),
            text: 'Siti pulls hard on a plant, but it will not come out of the ground.',
            ask: 'What is holding the plant in the soil?', options: ['Its roots', 'Its leaves', 'Its stem'], answer: 0,
            wrong: { 1: 'The leaves are up in the air. Look under the soil.', 2: 'The stem is the part Siti is holding. Look under the soil.' },
            hint: 'Look under the soil. What is spread out there?',
            why: 'The roots spread out and grip the soil. They hold the plant firmly in the ground.' },
          { type: 'say', title: 'Function',
            text: `Holding the plant in the soil is a ${term('function')} of the roots. A function is the job a part does. Every part of a plant has a function.`,
            fig: plant({ mark: 'root', labels: ['root'] }) },
          { type: 'choice', text: 'Ali says, “The function of a cup is to hold a drink.”',
            ask: 'What does Ali mean by “function”?', options: ['The job it does', 'What it is made of', 'Its colour'], answer: 0,
            wrong: { 1: 'A cup can be made of glass or plastic. Holding a drink is something else. What is it?', 2: 'A cup of any colour can hold a drink. What is holding a drink?' },
            hint: 'Is holding a drink a colour, a stuff, or a job?',
            why: 'A function is the job something does. The function of a cup is to hold a drink.' },
          { type: 'choice', fig: pic('plt-tree', 'A rambutan tree with a thick trunk, leaves and red fruits. Its roots spread under the ground.'),
            text: 'A rambutan tree is a plant too. It has the same parts, but some look different.',
            ask: 'Which part of a plant is the trunk?', options: ['The stem', 'A root', 'It is not a part of the plant'], answer: 0,
            wrong: { 1: 'The trunk stands above the ground. Where do roots grow?', 2: 'Every part of the tree is part of the plant. What holds up the leaves and fruits?' },
            hint: 'What holds up the leaves and fruits?',
            why: 'The trunk is the tree’s stem. It is thick and hard, and it holds up the branches and leaves.' },
          { type: 'choice', fig: pic('plt-fern', 'A fern in a pot. It has many green leaves and no flowers.'),
            text: 'A fern has roots, a stem and leaves. It never has flowers or fruits.',
            ask: 'Is a fern a plant?', options: ['Yes, not every plant has flowers', 'No, a plant must have flowers', 'No, because it has no fruits'], answer: 0,
            wrong: { 1: 'Many plants have flowers, but not all of them. Look at the parts the fern does have.', 2: 'Fruits grow from flowers. Look at the parts the fern does have.' },
            hint: 'Look at the parts the fern does have.',
            why: 'A fern is a plant, with roots, a stem and leaves. Most plants have flowers, but some, like ferns, never do.' },
        ],
        takeaways: ['A flowering plant has roots, a stem, leaves, flowers and fruits.', 'A function is the job a part does.', 'The roots hold the plant firmly in the soil.'],
        say: { prompt: 'In your own words: name the parts of a flowering plant.', ref: 'A flowering plant has roots, a stem, leaves, flowers and fruits. Each part has a function: a job it does.' },
      },
      {
        id: 'roots', title: 'Roots and stem', mins: 5,
        goal: 'Say what the roots and the stem do, and how the coloured water test shows it.',
        screens: [
          { type: 'choice', fig: pic('plt-perk', 'A drooping plant is watered at the soil. Later, the same plant stands up straight.'),
            text: 'Mei’s plant was drooping. She poured water on the soil, not on the leaves. Later, it stood up again.',
            ask: 'How did the water get into the plant?', options: ['The roots took it in from the soil', 'The leaves soaked it up', 'The pot soaked it up'], answer: 0,
            wrong: { 1: 'Mei kept the leaves dry. Which part of the plant is in the wet soil?', 2: 'The pot is not part of the plant. Which part of the plant is in the wet soil?' },
            hint: 'Which part of the plant is in the wet soil?',
            why: 'The roots took in the water from the soil. Then the plant could stand up again.' },
          { type: 'say', title: 'Roots',
            text: `Roots take in water from the soil. They also take in ${term('mineral salts')}, which are in the water in the soil. Mineral salts help a plant grow healthy.`,
            fig: plant({ mark: 'root', flow: 'water' }) },
          { type: 'multi', fig: plant({ mark: 'root' }),
            ask: 'What are the functions of the roots?', options: ['Hold the plant firmly in the soil', 'Take in water and mineral salts', 'Make food for the plant', 'Hold up the leaves'], answers: [0, 1],
            hint: 'Roots do two jobs. Think of Siti pulling, and Mei watering.',
            why: 'Roots hold the plant firmly in the soil, and take in water and mineral salts. They do not make food.' },
          { type: 'choice', text: 'Ben says, “Roots take in food from the soil.”',
            ask: 'Is Ben right?', options: ['No. Roots take in water and mineral salts, not food', 'Yes. Soil is food for plants', 'Yes. Mineral salts are food'], answer: 0,
            wrong: { 1: 'The soil gives the plant water and mineral salts. Is that the same as food?', 2: 'Mineral salts keep a plant healthy, but they are not its food. Where is a plant’s food made?' },
            hint: 'What does the soil give the plant? Is that food?',
            why: 'Roots take in water and mineral salts, and these are not food. A plant makes its own food, in its leaves.' },
          { type: 'choice', fig: { type: 'plt-days', set: 'dye' },
            text: 'Mei stood a white flower in red coloured water. Tap the days to watch it.',
            ask: 'What happened to the petals?', options: ['They turned red', 'They stayed white', 'They fell off'], answer: 0,
            wrong: { 1: 'Tap Day 3, and look closely at the petals.', 2: 'Tap Day 3. Are the petals still there?' },
            hint: 'Tap Day 1, then Day 3. Compare the petals.',
            why: 'Day by day, the petals turned red. The water in the glass went down too.' },
          { type: 'choice', fig: { type: 'plt-days', set: 'dye', start: 2 },
            text: 'Only the bottom of the stem was in the red water. Tap “Cut it” to see inside the stem.',
            ask: 'How did the red water reach the petals?', options: ['It moved up inside the stem', 'It splashed onto the petals', 'The petals took it in from the air'], answer: 0,
            wrong: { 1: 'The water stayed in the glass, far below the petals. What joins the water to the flower?', 2: 'The red is in the water, not in the air. What joins the water to the flower?' },
            hint: 'What joins the water in the glass to the flower?',
            why: 'The red water moved up inside the stem, all the way to the petals. The red dots inside the stem show where it went.' },
          { type: 'say', title: 'The stem',
            text: `The ${term('stem')} holds up the leaves and flowers. It carries water from the roots to the other parts. It also carries food from the leaves.`,
            fig: plant({ mark: 'stem', flow: 'both' }) },
          { type: 'choice', fig: pic('plt-broken', 'A plant whose stem is broken. The top part hangs down, and its leaves droop. The leaves below the break are fresh.'),
            text: 'A storm broke the stem of Ravi’s plant. The top part did not fall off. The soil is still wet.',
            ask: 'Why do the leaves above the break droop?', options: ['Water from the roots cannot reach them', 'The soil is too wet', 'The flower is too heavy'], answer: 0,
            wrong: { 1: 'The leaves below the break are fine, in the same wet soil. What is different about the leaves above it?', 2: 'The flower was just as heavy before the storm. What does the stem carry?' },
            hint: 'What does the stem carry up from the roots?',
            why: 'The stem carries water up from the roots. No water can get past the break, so the leaves above it droop.' },
          { type: 'write', text: 'Flowers in a vase have no roots. Mei stands their stems in water.',
            ask: 'Why must the stems stand in water? Finish the sentence.',
            starter: 'The stems stand in water, because', need: [['carry', 'carries', 'up', 'flowers', 'flower', 'petals', 'leaves']], min: 3,
            short: 'Add your reason. What do the stems do with the water?',
            example: 'The stems stand in water, because the stems carry water up to the flowers.',
            hint: 'What does a stem do with water?',
            why: 'The stems carry water up to the flowers and leaves. That keeps them fresh for a few days.' },
        ],
        takeaways: ['The roots hold the plant firmly in the soil, and take in water and mineral salts.', 'The stem holds up the leaves and flowers, and carries water and food.', 'A white flower in red coloured water turns red: the stem carries water up.'],
        say: { prompt: 'In your own words: what do the roots and the stem do?', ref: 'The roots hold the plant firmly in the soil and take in water and mineral salts. The stem holds up the leaves and flowers, and carries water from the roots and food from the leaves to the other parts.' },
      },
      {
        id: 'leaves', title: 'Leaves', mins: 5,
        goal: 'Say what leaves do, and how all the parts work together as a system.',
        screens: [
          { type: 'choice', fig: pic('plt-dark', ALT_DARK),
            text: 'Ravi kept one plant by the window and one in a dark cupboard. He watered both. This is after two weeks.',
            ask: 'Why is the plant in the cupboard pale and weak?', options: ['It had no light', 'It had no water', 'The cupboard was too small'], answer: 0,
            wrong: { 1: 'Ravi watered both plants. What did only the window plant get?', 2: 'The plant fits in the cupboard. What did only the window plant get?' },
            hint: 'What did the window plant get that the other plant did not?',
            why: 'The plant in the cupboard had no light. Without light, a plant cannot make its food.' },
          { type: 'say', title: 'Leaves',
            text: `The ${term('leaves')} make food for the whole plant. They need light to do this. A plant does not get its food from the soil.`,
            fig: plant({ mark: 'leaf', flow: 'food' }) },
          { type: 'widget', ask: 'Tap a part that makes food for the plant.',
            widget: { type: 'plt-parts', find: 'leaf', again: 'Which parts spread out flat to catch the light?' },
            hint: 'Which parts spread out flat to catch the light?',
            why: 'The leaves make food for the plant, using light.' },
          { type: 'choice', text: 'Siti’s mother adds fertiliser to the soil. The packet calls it “plant food”.',
            ask: 'Does the plant get its food from the fertiliser?', options: ['No. It gives mineral salts, and the leaves make the food', 'Yes. The roots take in the food', 'Yes. Plants eat what is in the soil'], answer: 0,
            wrong: { 1: 'The roots take in water and mineral salts. Where is a plant’s food made?', 2: 'A plant has no mouth to eat with. Where is a plant’s food made?' },
            hint: 'Which part of a plant makes its food?',
            why: 'Fertiliser gives the soil more mineral salts, which help a plant grow healthy. The food is made in the leaves, using light.' },
          { type: 'choice', fig: pic('plt-eaten', 'A plant with caterpillars on it. Big bites are missing from every leaf.'),
            text: 'Caterpillars ate most of the leaves on Mei’s plant.',
            ask: 'Why might the plant die?', options: ['It cannot make enough food', 'It cannot take in water', 'Its stem cannot stand up'], answer: 0,
            wrong: { 1: 'The roots are still in the soil. Which part takes in water?', 2: 'The stem is still standing. What job do the leaves do?' },
            hint: 'What job do the leaves do for the plant?',
            why: 'The leaves make the plant’s food. With most of its leaves gone, it cannot make enough food, so it may die.' },
          { type: 'order', ask: 'How do water and food move in a plant? Put the steps in order.',
            items: ['The roots take in water from the soil', 'The stem carries the water up to the leaves', 'The leaves make food, using light', 'The stem carries the food to every part'],
            hint: 'Where does the water come into the plant?',
            why: 'Water comes in at the roots and goes up the stem. The leaves make food, and the stem carries it to every part.' },
          { type: 'say', title: 'Working together',
            text: `The parts need each other. Leaves need water from the roots, and roots need food from the leaves. Parts that work together like this make a ${term('system')}.`,
            fig: plant({ flow: 'both' }) },
          { type: 'choice', fig: pic('plt-dark', ALT_DARK),
            text: 'Ravi left the cupboard plant in the dark for a month. Its roots stopped growing too.',
            ask: 'Why did the roots stop growing?', options: ['No food came to them from the leaves', 'Roots need light to grow', 'The roots had no soil'], answer: 0,
            wrong: { 1: 'Roots grow in the dark soil all the time. What do roots get from the other parts?', 2: 'The plant is still in its pot of soil. What do roots get from the other parts?' },
            hint: 'Think about what the roots get from the other parts.',
            why: 'In the dark, the leaves could not make food. So no food went down the stem to the roots, and they stopped growing.' },
          { type: 'write', text: 'Siti says, “Leaves make the food, so a plant only needs leaves.”',
            ask: 'Why does a plant need its roots too? Finish the sentence.',
            starter: 'A plant needs its roots too, because', need: [['water', 'soil', 'hold', 'holds', 'mineral']], min: 3,
            short: 'Add your reason. What do the roots do?',
            example: 'A plant needs its roots too, because the roots take in water for the leaves.',
            hint: 'What do the roots do that the leaves cannot?',
            why: 'Only the roots take in water and mineral salts, and they hold the plant in the soil. The parts need each other.' },
        ],
        takeaways: ['The leaves make food for the plant, using light.', 'A plant does not get its food from the soil.', 'The parts work together as a system: each part needs the others.'],
        say: { prompt: 'In your own words: how do the roots, stem and leaves work together?', ref: 'The roots take in water, and the stem carries it up to the leaves. The leaves make food, using light, and the stem carries the food to every part. The parts need each other.' },
      },
      {
        id: 'flowers', title: 'Flowers, fruits and seeds', mins: 5,
        goal: 'Say what flowers, fruits and seeds do for a plant.',
        screens: [
          { type: 'choice', fig: { type: 'plt-days', set: 'fruit' },
            text: 'Mei watched one flower on her chilli plant. Tap the days to see what happened.',
            ask: 'What did the flower become?', options: ['A fruit', 'A leaf', 'A new plant'], answer: 0,
            wrong: { 1: 'Tap Day 50. Is it flat and green, like a leaf?', 2: 'There is still just one plant. Tap Day 50 and look where the flower was.' },
            hint: 'Tap Day 1, then Day 50. What grew where the flower was?',
            why: 'The petals fell off, and a chilli grew where the flower had been. A chilli is a fruit.' },
          { type: 'say', title: 'Flowers and fruits',
            text: `The ${term('flower')} makes the ${term('fruit')}. The fruit grows where the flower was. Inside the fruit are ${term('seeds')}.`,
            fig: pic('plt-chilli', 'A red chilli cut open. Many small seeds are inside.') },
          { type: 'choice', fig: pic('plt-fruits', 'A papaya and a mango, each cut open. The papaya has many small black seeds. The mango has one big seed.'),
            text: 'Ravi cut open a papaya and a mango.',
            ask: 'What is true of both fruits?', options: ['Both have many seeds', 'Both hold seeds', 'Neither has seeds'], answer: 1,
            wrong: { 0: 'Count the seeds in the mango. Is it many?', 2: 'Look in the middle of each fruit. What is there?' },
            hint: 'Look in the middle of each fruit.',
            why: 'Both fruits hold seeds. The papaya has many small seeds; the mango has one big seed.' },
          { type: 'choice', fig: { type: 'plt-days', set: 'seed' },
            text: 'Mei planted a seed from her chilli and watered it. Tap the days.',
            ask: 'What did the seed grow into?', options: ['A new chilli plant', 'A chilli', 'A flower'], answer: 0,
            wrong: { 1: 'Tap Day 60. Is it one chilli, or a whole plant with roots and leaves?', 2: 'Tap Day 60. Look for roots, a stem and leaves.' },
            hint: 'Tap the last day. Look at all its parts.',
            why: 'The seed grew into a new chilli plant, with roots, a stem and leaves.' },
          { type: 'say', title: 'Seeds',
            text: 'A seed can grow into a new plant. So flowers make fruits, fruits hold seeds, and seeds grow into new plants.' },
          { type: 'order', ask: 'Put these in order.',
            items: ['A flower opens on the plant', 'A fruit grows where the flower was', 'A seed from the fruit is planted', 'The seed grows into a new plant'],
            hint: 'Which comes first, the flower or the fruit?',
            why: 'The flower makes the fruit. The fruit holds seeds, and a seed can grow into a new plant.' },
          { type: 'widget', ask: 'Tap the part that can become a fruit.',
            widget: { type: 'plt-parts', find: 'flower', again: 'Which part does a fruit grow from?', wrong: { fruit: 'It is already a fruit. Which part does a fruit grow from?' } },
            hint: 'Which part does a fruit grow from?',
            why: 'A fruit grows where a flower was. This flower can become a fruit.' },
          { type: 'choice', fig: pic('plt-tomato', 'A tomato, and a tomato cut open with seeds inside'),
            text: 'Ben says a tomato is not a fruit, because it is not sweet.',
            ask: 'Is a tomato a fruit?', options: ['Yes, it grew from a flower and holds seeds', 'No, fruits must be sweet', 'No, fruits must grow on trees'], answer: 0,
            wrong: { 1: 'Many fruits are sweet, but that is not what makes a fruit. Look inside the tomato.', 2: 'A chilli is a fruit, and it grows on a small plant. Look inside the tomato.' },
            hint: 'What does a fruit grow from, and what does it hold?',
            why: 'A fruit grows from a flower and holds seeds. A tomato does both, so it is a fruit, even though it is not sweet.' },
          { type: 'write', text: 'Flowers look pretty, but they have a function too.',
            ask: 'Why is a flower important to a plant? Finish the sentence.',
            starter: 'A flower is important, because', need: [['fruit', 'fruits', 'seed', 'seeds']], min: 3,
            short: 'Add the job a flower does.',
            example: 'A flower is important, because it makes a fruit with seeds that grow into new plants.',
            hint: 'What grows where the flower was?',
            why: 'The flower makes the fruit, and the fruit holds seeds. The seeds can grow into new plants.' },
        ],
        takeaways: ['A flower makes a fruit. The fruit grows where the flower was.', 'A fruit holds seeds.', 'A seed can grow into a new plant.'],
        say: { prompt: 'In your own words: what do flowers, fruits and seeds do?', ref: 'Flowers make fruits. Fruits hold seeds, and seeds can grow into new plants.' },
      },
    ],
    keyIdeas: [
      { id: 'parts', text: 'A flowering plant has <b>roots</b>, a <b>stem</b>, <b>leaves</b>, <b>flowers</b> and <b>fruits</b>. Each part has a <b>function</b>: a job it does.', say: 'Name the parts of a flowering plant.',
        fig: plant({ labels: true }) },
      { id: 'roots', text: 'The <b>roots</b> hold the plant firmly in the soil. They take in water and <b>mineral salts</b>.', say: 'What are the two functions of the roots?' },
      { id: 'stem', text: 'The <b>stem</b> holds up the leaves and flowers. It carries water from the roots, and food from the leaves, to the other parts.', say: 'What does the stem carry?' },
      { id: 'test', text: 'A white flower in <b>red coloured water</b> turns red. This shows that the stem carries water up.', say: 'How can you show that the stem carries water?',
        fig: { type: 'plt-days', set: 'dye', start: 2 } },
      { id: 'leaves', text: 'The <b>leaves</b> make food for the plant, using light. A plant does not get its food from the soil.', say: 'Where does a plant get its food?' },
      { id: 'flowers', text: '<b>Flowers</b> make fruits. <b>Fruits</b> hold seeds, and <b>seeds</b> can grow into new plants.', say: 'What do flowers do for a plant?' },
      { id: 'system', text: 'The parts work together as a <b>system</b>. The leaves need water from the roots, and the roots need food from the leaves.', say: 'Why does a plant need all its parts?',
        fig: plant({ flow: 'both' }) },
    ],
    glossary: [
      { term: 'function', def: 'The job something does. A function of the roots is to hold the plant in the soil.' },
      { term: 'root', def: 'The part of a plant under the soil. Roots hold the plant firmly, and take in water and mineral salts.' },
      { term: 'mineral salts', def: 'Useful stuff in the water in the soil. Mineral salts help a plant grow healthy. They are not food.' },
      { term: 'stem', def: 'The part that holds up the leaves and flowers. It carries water and food to the other parts.' },
      { term: 'fruit', def: 'The part that grows from a flower and holds the seeds. A chilli and a papaya are fruits.' },
      { term: 'system', def: 'Parts that work together. The parts of a plant work together, and each part needs the others.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'parts', fig: plant({ mark: 'stem', q: true }), ask: 'What is the marked part called?', options: ['The stem', 'A root', 'A leaf'], answer: 0,
        why: 'The stem stands up from the soil and holds up the leaves, the flower and the fruit.' },
      { type: 'choice', lesson: 'parts', ask: 'What is the function of a part?', options: ['The job it does for the plant', 'Its name', 'Its colour'], answer: 0,
        why: 'A function is the job a part does. Holding the plant in the soil is a function of the roots.' },
      { type: 'widget', lesson: 'roots', ask: 'Tap the part that takes in water and mineral salts.', widget: { type: 'plt-parts', find: 'root' },
        why: 'The roots take in water and mineral salts from the soil.' },
      { type: 'sort', lesson: 'roots', ask: 'Is it a function of the roots or the stem?', bins: ['Roots', 'Stem'],
        items: [['holds the plant firmly in the soil', 0], ['carries water up to the leaves', 1], ['takes in mineral salts', 0], ['holds up the leaves and flowers', 1], ['takes in water from the soil', 0], ['carries food from the leaves', 1]],
        why: 'The roots hold the plant in the soil and take in water and mineral salts. The stem holds up the leaves and flowers, and carries water and food.' },
      { type: 'choice', lesson: 'roots', fig: { type: 'plt-days', set: 'dye', start: 2 }, ask: 'Mei’s white flower stood in red coloured water. What does this test show?',
        options: ['The stem carries water up to the flower', 'Petals change colour on their own', 'Flowers take in water through their petals'], answer: 0,
        why: 'The red water moved up inside the stem to the petals. This shows that the stem carries water.' },
      { type: 'choice', lesson: 'leaves', ask: 'Where does a plant get its food?', options: ['Its leaves make it, using light', 'Its roots take it from the soil', 'From the fertiliser in the soil'], answer: 0,
        why: 'The leaves make the food, using light. The roots take in water and mineral salts, which are not food.' },
      { type: 'choice', lesson: 'leaves', ask: 'Ali cuts off all the roots of a plant. What will soon happen to its leaves?', options: ['They droop, as no water comes up', 'Nothing, as leaves make their own water', 'They grow bigger'], answer: 0,
        why: 'The roots take in water, and the stem carries it to the leaves. With no roots, no water comes up, so the leaves droop.' },
      { type: 'fill', lesson: 'flowers', template: 'Flowers make {0}. Fruits hold {1}.', bank: ['fruits', 'seeds', 'roots', 'leaves'], answers: ['fruits', 'seeds'],
        why: 'Flowers make fruits, and fruits hold seeds. Seeds can grow into new plants.' },
    ],
    explain: [
      { q: 'Ben says a plant gets its food from the soil, through its roots. Is he right? Tell me why.',
        points: ['No, a plant makes its own food.', 'The leaves make the food, using light.', 'The roots take in water and mineral salts from the soil, and these are not food.'],
        model: 'Ben is not right. A plant makes its own food in its leaves, using light. The roots take in water and mineral salts from the soil. Mineral salts help the plant grow healthy, but they are not food.' },
      { q: 'Ali says a stem is just a stick that holds the plant up. Is he right? Tell me why.',
        points: ['He is only partly right: the stem does hold up the leaves and flowers.', 'The stem also carries water from the roots to the other parts.', 'It carries food from the leaves too.', 'A white flower in red coloured water turns red, which shows water moving up the stem.'],
        model: 'Ali is only partly right. The stem holds up the leaves and flowers, but it also carries water from the roots to the other parts, and food from the leaves. A white flower in red coloured water turns red, which shows the water moving up the stem.' },
    ],
    simulate: [
      { title: 'Explore a plant', intro: 'Tap any part to see its name and its function. Then show the water or the food moving.',
        widget: { type: 'plt-parts' },
        prompts: ['Find the part that takes in water.', 'Find the part that makes food.', 'Show the water. Where does it go in, and where does it go?', 'Show the food. Which parts does it reach?'] },
      { title: 'The coloured water test', intro: 'Mei stood a white flower in red coloured water. Tap the days to watch what happens.',
        widget: { type: 'plt-days', set: 'dye' },
        prompts: ['What happens to the petals each day?', 'What happens to the water in the glass?', 'Tap “Cut it”. What do the red dots inside the stem tell you?'] },
      { title: 'Which part does it?', intro: 'Read the job. Choose the part that does it.',
        screens: [
          { type: 'choice', text: 'It takes in water and mineral salts.', ask: 'Which part does this job?', options: JOBS, answer: 0, cols: true,
            hint: 'Which part is in the soil, where the water is?', why: 'The roots take in water and mineral salts from the soil.' },
          { type: 'choice', text: 'It makes food for the plant, using light.', ask: 'Which part does this job?', options: JOBS, answer: 2, cols: true,
            hint: 'Which part spreads out flat to catch the light?', why: 'The leaves make food for the plant, using light.' },
          { type: 'choice', text: 'It carries water up from the roots.', ask: 'Which part does this job?', options: JOBS, answer: 1, cols: true,
            hint: 'Which part joins the roots to the leaves?', why: 'The stem carries water up from the roots to the other parts.' },
          { type: 'choice', text: 'It makes a fruit.', ask: 'Which part does this job?', options: JOBS, answer: 3, cols: true,
            hint: 'What does a fruit grow from?', why: 'A flower makes a fruit. The fruit grows where the flower was.' },
          { type: 'choice', text: 'It holds the seeds.', ask: 'Which part does this job?', options: JOBS, answer: 4, cols: true,
            hint: 'Think of a papaya cut open.', why: 'The fruit holds the seeds.' },
          { type: 'choice', text: 'It holds the plant firmly in the soil.', ask: 'Which part does this job?', options: JOBS, answer: 0, cols: true,
            hint: 'Think of Siti pulling hard on a plant.', why: 'The roots spread out in the soil and hold the plant firmly.' },
          { type: 'choice', text: 'It holds up the leaves and flowers.', ask: 'Which part does this job?', options: JOBS, answer: 1, cols: true,
            hint: 'What do the leaves and flowers grow from?', why: 'The stem holds up the leaves and flowers.' },
        ] },
    ],
  });
})();
