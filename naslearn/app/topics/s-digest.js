/* NasLearn · Science · The digestive system (Primary 3, Systems; many schools teach it at P4)
   Digestion is breaking down food into simpler substances the body can take in.
   The path of food: mouth (teeth cut and grind, saliva starts digestion), gullet
   (carries food to the stomach), stomach (churning and digestive juices), small
   intestine (digestion completed, digested food absorbed into the blood), large
   intestine (water taken in), anus (undigested food leaves the body). The organs
   work together as a system. Misconceptions met head on: digestion starts in the
   stomach, or happens only there; food goes down the windpipe; the large intestine
   digests most because it is large. The liver, pancreas and rectum are left out.
   Topic-local, all prefixed dg:
     dg-body   a friendly body outline with the digestive organs drawn inside.
               trip: true  tap the organs in order to send a piece of food along,
                           with a line of words at each step (marked in a lesson;
                           free in the Play tab, with "Send another piece").
               find: '<organ>'  tap the right organ (marked); wrong, again.
               tap: 'name' | 'job'  tap an organ to see its name, or its name and job.
                           In the Play tab, with "Show the path" and "Where
                           digestion happens".
               As a picture: static, labels (true or a list), mark, q, path,
               digest, food ('<organ>'), alt.
               Organs: mouth, gullet, stomach, small, large, anus.
     dg-steps  tap the steps to see what happens (frames). A picture; it does not mark.
   and drawn scenes (dg-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-digest', `
.dg{display:grid;gap:10px;justify-items:center;width:100%}
.dg-svg{max-width:340px}
.dg.fig .dg-svg{max-width:300px}
.dg-o{outline:none}
.dg.live .dg-o{cursor:pointer}
.dg.lock .dg-o,.dg.busy .dg-o{cursor:default}
.pic-svg .dg-hit{fill:transparent;stroke:transparent;pointer-events:all;transition:fill .15s,stroke .15s}
.pic-svg .dg-hit.dg-band{fill:none!important;pointer-events:stroke}
.dg.live:not(.lock) .dg-o:hover .dg-hit{fill:color-mix(in srgb,var(--subj) 9%,transparent);stroke:color-mix(in srgb,var(--subj) 9%,transparent)}
.dg-o:focus-visible .dg-hit{stroke:color-mix(in srgb,var(--subj) 55%,transparent)}
.pic-svg .dg-o.on .dg-hit,.pic-svg .dg-o.mark .dg-hit{fill:color-mix(in srgb,var(--subj) 26%,transparent);stroke:color-mix(in srgb,var(--subj) 26%,transparent)}
.pic-svg .dg-o.dig .dg-hit{fill:color-mix(in srgb,var(--kin) 32%,transparent);stroke:color-mix(in srgb,var(--kin) 32%,transparent)}
.pic-svg .dg-o.good .dg-hit{fill:color-mix(in srgb,var(--ok) 34%,transparent);stroke:color-mix(in srgb,var(--ok) 34%,transparent)}
.pic-svg .dg-o.bad .dg-hit{fill:color-mix(in srgb,var(--shu) 28%,transparent);stroke:color-mix(in srgb,var(--shu) 28%,transparent)}
.pic-svg .dg-skin{fill:var(--paper);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .dg-pink{fill:color-mix(in srgb,var(--shu) 36%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .dg-cheek{fill:color-mix(in srgb,var(--shu) 24%,transparent)}
.pic-svg .dg-stom{fill:color-mix(in srgb,var(--kin) 44%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .dg-mixbag{fill:color-mix(in srgb,color-mix(in srgb,var(--kin) 72%,var(--shu)) 58%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .dg-t0{fill:none;stroke:var(--ink2);stroke-linecap:round;stroke-linejoin:round}
.pic-svg .dg-t1{fill:none;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .dg-gul{stroke:color-mix(in srgb,var(--shu) 36%,var(--paper))}
.pic-svg .dg-si{stroke:color-mix(in srgb,var(--shu) 54%,var(--paper))}
.pic-svg .dg-li{stroke:color-mix(in srgb,var(--subj) 50%,var(--paper))}
.pic-svg .dg-wp{stroke:color-mix(in srgb,var(--ink3) 24%,var(--paper))}
.pic-svg .dg-end{fill:var(--ink2)}
.pic-svg .dg-fd{fill:var(--kin);stroke:var(--ink2);stroke-width:1.8}
.pic-svg .dg-fd.un{fill:var(--ink3)}
.pic-svg .dg-spoon{fill:none;stroke:var(--ink2);stroke-width:5;stroke-linecap:round}
.pic-svg .dg-path{fill:none;stroke:var(--ink);stroke-width:3.6;stroke-linecap:round;stroke-dasharray:.1 8}
.dg-food,.dg-lab,.dg-trail,.dg-spoon-g{pointer-events:none}
.dg-food{transition:opacity .5s}
.pic-svg .dg-tag rect{fill:var(--paper);stroke:var(--ink2);stroke-width:1.5}
.pic-svg .dg-tag text{font:700 14px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.pic-svg .dg-tag path{fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-linecap:round}
.dg-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.dg-tg,.dg-sp-row{display:flex;gap:8px;justify-content:center;width:100%}
.dg-tg{flex-wrap:wrap}
.dg-tg button,.dg-sp-row button{appearance:none;flex:1 1 0;max-width:180px;min-height:48px;padding:4px 8px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 16px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.dg-sp-row button{max-width:118px;font-size:16px;padding:0 3px}
.dg-tg button{flex:1 1 150px;max-width:220px}
.dg-tg button:active,.dg-sp-row button:active{transform:translateY(2px)}
.dg-tg button[aria-pressed=true],.dg-sp-row button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.dg.lock .dg-tg{opacity:.45;pointer-events:none}
.dg-sp{display:grid;gap:10px}
.dg-sp-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
.pic-svg .dg-crust{fill:color-mix(in srgb,var(--kin) 58%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .dg-crumb{fill:color-mix(in srgb,var(--kin) 26%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .dg-bit{fill:color-mix(in srgb,var(--kin) 80%,var(--ink2))}
.pic-svg .dg-apple{fill:color-mix(in srgb,var(--kin) 20%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .dg-peel{fill:none;stroke:var(--shu);stroke-width:5;stroke-linecap:round}
.pic-svg .dg-blood{fill:color-mix(in srgb,var(--shu) 55%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .dg-sibg{fill:color-mix(in srgb,var(--shu) 30%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .dg-drop{fill:var(--malay)}
.pic-svg .dg-waste{fill:color-mix(in srgb,var(--ink3) 50%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .dg-air{fill:none;stroke:var(--malay);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .dg-arrow{fill:none;stroke:var(--ink2);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .dg-ring{fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-linecap:round}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const f = (n) => Math.round(n * 10) / 10;
  const TX = 'style="font:700 15px var(--text);fill:var(--ink);text-anchor:middle"';
  const label = (x, y, s, anchor) => `<text x="${x}" y="${y}" ${anchor ? TX.replace('middle', anchor) : TX}>${s}</text>`;
  /** A tube: an ink outline with a coloured middle. */
  const tube = (d, wd, cls) => `<path class="dg-t0" d="${d}" stroke-width="${f(wd + 4.4)}"/><path class="dg-t1 ${cls}" d="${d}" stroke-width="${wd}"/>`;
  /** An arrow from x1,y1 to x2,y2 with a small head. */
  const arrow = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    const p = (da) => `${f(x2 - h * Math.cos(a + da))} ${f(y2 - h * Math.sin(a + da))}`;
    return `<path class="dg-arrow" d="M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}"/>`;
  };
  const drop = (x, y) => `<path class="dg-drop" d="M${x} ${y - 6}q5 6 0 10q-5-4 0-10z"/>`;
  /** A label in a box, with a line to the thing it names. lines: one or two words. */
  const tagAt = (x, y, lines, to) => {
    const w = Math.round(Math.max(...lines.map((s) => String(s).length)) * 8 + 16), h = lines.length > 1 ? 38 : 24;
    const edge = to ? (to[0] > x ? x + w / 2 : x - w / 2) : 0;
    return `<g class="dg-tag">${to ? `<path d="M${f(edge)} ${y}L${to[0]} ${to[1]}"/>` : ''}<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="7"/>${lines.length > 1
      ? `<text x="${x}" y="${y - 8}">${esc(lines[0])}</text><text x="${x}" y="${y + 9}">${esc(lines[1])}</text>`
      : `<text x="${x}" y="${y + 1}">${esc(lines[0])}</text>`}</g>`;
  };

  /* ---------- the body (viewBox 0 0 340 342) ---------- */
  const TORSO = 'M156 72V100C124 102 98 110 90 134C86 148 84 170 84 196V300Q84 330 114 330H226Q256 330 256 300V196C256 170 254 148 250 134C242 110 216 102 184 100V72Z';
  const HAIR = 'M137 40C138 20 152 10 170 10S202 20 203 40C196 30 184 25 170 25S144 30 137 40Z';
  const MOUTH = 'M157 60Q170 63 183 60Q181 76 170 76Q159 76 157 60Z';
  const TEETH = 'M159.6 61.3Q170 63.6 180.4 61.3L179.7 65Q170 67.2 160.3 65Z';
  const GUL = 'M170 76C170 94 171 108 172 118C173 132 180 146 194 152';
  const STOM = 'M188 150C198 136 230 134 242 152C254 170 246 196 224 204C210 209 194 206 184 198L182 192C190 194 200 192 208 186C214 180 214 170 206 164C200 160 192 160 188 150Z';
  const SI = 'M186 196C182 208 200 216 206 230C210 240 208 250 198 250Q191 242 184 250Q177 258 170 250Q163 242 156 250Q149 258 142 250Q128 250 128 259Q128 268 142 268Q149 276 156 268Q163 260 170 268Q177 276 184 268Q191 260 198 268Q212 268 212 277Q212 286 198 286Q191 278 184 286Q177 294 170 286Q163 278 156 286Q149 294 142 286C130 286 122 290 114 294';
  const LI = 'M110 306L108 230Q108 220 118 220H222Q232 220 232 230V296Q232 308 218 310H184Q170 312 170 318';
  const FACE = `<circle class="dot" cx="158" cy="42" r="2.6"/><circle class="dot" cx="182" cy="42" r="2.6"/><circle class="dg-cheek" cx="148" cy="54" r="5"/><circle class="dg-cheek" cx="192" cy="54" r="5"/><path class="ink" d="M170 46q-3 5 1 6"/>`;
  const BODY = `<path class="dg-skin" d="${TORSO}"/><circle class="dg-skin" cx="170" cy="46" r="34"/><path class="dye" d="${HAIR}"/>${FACE}`
    + tube(SI, 7, 'dg-si') + tube(LI, 16, 'dg-li') + '<ellipse class="dg-end" cx="170" cy="325" rx="7" ry="3"/>'
    + tube(GUL, 9, 'dg-gul') + `<path class="dg-stom" d="${STOM}"/><path class="dg-pink" d="${MOUTH}"/><path class="paper" d="${TEETH}" style="stroke-width:1.2"/>`;

  const ORG = {
    mouth: { tag: ['mouth'], the: 'the mouth', is: 'This is the mouth.', where: 'the part in the head',
      job: 'The teeth cut and grind the food. Saliva wets it and starts digestion.',
      trip: 'In the mouth, the teeth cut and grind the food. Saliva wets it, and digestion starts.' },
    gullet: { tag: ['gullet'], the: 'the gullet', is: 'This is the gullet.', where: 'the tube in the neck',
      job: 'It is a tube. It carries food from the mouth to the stomach.',
      trip: 'The food goes down the gullet to the stomach. No digestion happens in the gullet.' },
    stomach: { tag: ['stomach'], the: 'the stomach', is: 'This is the stomach.', where: 'the bag at the top of the belly',
      job: 'It churns the food and mixes it with digestive juices.',
      trip: 'The stomach churns the food and mixes it with digestive juices. Digestion goes on.' },
    small: { tag: ['small', 'intestine'], the: 'the small intestine', is: 'This is the small intestine.', where: 'the long, folded tube in the middle',
      job: 'Digestion is completed here. The digested food is absorbed into the blood.',
      trip: 'In the small intestine, digestion is completed. The digested food passes into the blood.' },
    large: { tag: ['large', 'intestine'], the: 'the large intestine', is: 'This is the large intestine.', where: 'the wide tube round the edge',
      job: 'It takes in water from the undigested food. It is wider than the small intestine, but shorter.',
      trip: 'Only undigested food is left. The large intestine takes in water from it.' },
    anus: { tag: ['anus'], the: 'the anus', is: 'This is the anus.', where: 'the opening at the very end',
      job: 'Undigested food leaves the body here, when you go to the toilet.',
      trip: 'The undigested food leaves the body through the anus. That is the whole trip.' },
  };
  const PATHWAY = ['mouth', 'gullet', 'stomach', 'small', 'large', 'anus'];
  const HIT_ORDER = ['large', 'small', 'gullet', 'stomach', 'mouth', 'anus'];
  const DIGEST = ['mouth', 'stomach', 'small'];
  const HIT = {
    large: `<path class="dg-hit dg-band" d="${LI}" stroke-width="56"/>`,
    small: '<rect class="dg-hit" x="122" y="240" width="96" height="58" rx="14" stroke-width="3"/>',
    gullet: `<path class="dg-hit dg-band" d="${GUL}" stroke-width="56"/>`,
    stomach: `<path class="dg-hit" d="${STOM}" stroke-width="16"/>`,
    mouth: '<circle class="dg-hit" cx="170" cy="66" r="28" stroke-width="3"/>',
    anus: '<circle class="dg-hit" cx="170" cy="322" r="28" stroke-width="3"/>',
  };
  const TAGS = {
    mouth: { x: 50, y: 66, to: [154, 66] },
    gullet: { x: 290, y: 112, to: [178, 112] },
    stomach: { x: 294, y: 166, to: [250, 170] },
    small: { x: 50, y: 270, to: [128, 270] },
    large: { x: 292, y: 256, to: [240, 256] },
    anus: { x: 56, y: 324, to: [161, 325] },
  };
  const tag = (o, lines) => tagAt(TAGS[o].x, TAGS[o].y, lines, TAGS[o].to);
  /* where the food stops, and the route it takes to get there */
  const STOP = { start: [228, 58], mouth: [170, 66], gullet: [172, 118], stomach: [226, 176], small: [170, 268], large: [232, 262], anus: [170, 320] };
  const SIZE = { start: 9, mouth: 8, gullet: 7, stomach: 7, small: 5, large: 5, anus: 4.5 };
  const R = {
    mouth: 'M228 58Q200 44 170 66',
    gullet: 'M170 66V76C170 94 171 108 172 118',
    stomach: 'M172 118C173 132 180 146 194 152C210 158 226 164 226 176',
    small: 'M226 176C226 192 200 198 186 196C182 208 200 216 206 230C210 240 208 250 198 250Q191 242 184 250Q177 258 170 250Q163 242 156 250Q149 258 142 250Q128 250 128 259Q128 268 142 268Q149 276 156 268Q163 260 170 268',
    large: 'M170 268Q177 276 184 268Q191 260 198 268Q212 268 212 277Q212 286 198 286Q191 278 184 286Q177 294 170 286Q163 278 156 286Q149 294 142 286C130 286 122 290 114 294L109 270L108 230Q108 220 118 220H222Q232 220 232 230V262',
    anus: 'M232 262V296Q232 308 218 310H184Q170 312 170 320',
    out: 'M170 320V352',
  };
  const ALL_PATH = ['gullet', 'stomach', 'small', 'large', 'anus'].map((o) => R[o]).join('');
  const SPOON = '<g class="dg-spoon-g"><path class="dg-spoon" d="M244 68L294 92"/><ellipse class="paper" cx="230" cy="65" rx="15" ry="6"/></g>';

  /* ---------- dg-body ----------
     cfg: trip (tap the organs in order; marked in a lesson, free in the Play tab);
          find '<organ>' (marked: tap the right organ), wrong { organ: 'message' }, again;
          tap 'name' | 'job' (tap to see its name, or its name and job);
          static (a picture), labels (true or a list of organs), mark '<organ>' (a glow; with q: true,
          a "?" label too), path (the dotted path of food), digest (light up where digestion happens),
          food '<organ>' (a piece of food there), alt.
     In the Play tab: tap shows the job, with "Show the path" and "Where digestion happens";
     with trip, the trip runs unmarked and ends with "Send another piece". */
  S.widget('dg-body', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const fig = !!ctx.figure;
    const trip = !!cfg.trip && !cfg.static && (free || !fig);
    const find = !free && !fig && !cfg.static && !trip ? cfg.find : null;
    const live = !cfg.static && (free || trip || !!find || !!cfg.tap);
    const mode = trip ? 'trip' : find ? 'find' : cfg.tap || 'job';
    const changed = () => { if (ctx.changed) ctx.changed(); };
    const shown = new Set(cfg.labels === true ? PATHWAY : cfg.labels || []);
    let sel = null, state = '', locked = false, busy = false, raf = 0, at = -1, done = false;
    let showPath = !!cfg.path, showDig = !!cfg.digest;
    const alt = cfg.alt || 'A body with the digestive system drawn inside: the mouth, the gullet, the stomach, the small intestine, the large intestine and the anus.';
    const toggles = free && !trip;
    const w = el('div', `dg${live ? ' live' : ' fig'}`);
    const groups = HIT_ORDER.map((o) => `<g class="dg-o" data-o="${o}"${live ? ` role="button" tabindex="0" aria-pressed="false" aria-label="${esc(cap(find ? ORG[o].where : ORG[o].the))}"` : ''}>${HIT[o]}</g>`).join('');
    w.innerHTML = `<svg class="pic-svg dg-svg" viewBox="0 0 340 342" ${live ? `role="group" aria-label="${esc(alt)} Tap a part."` : `role="img" aria-label="${esc(alt)}"`}>${BODY}<g class="dg-trail"></g><g class="dg-hits">${groups}</g><g class="dg-lab"></g>${trip ? SPOON : ''}<g class="dg-food" style="opacity:0"><circle class="dg-fd" r="8"/></g><path class="dg-route" d="" style="fill:none;stroke:none"/></svg>
      ${live ? '<div class="dg-say" aria-live="polite"></div>' : ''}
      ${toggles ? '<div class="dg-tg" role="group" aria-label="Show more"><button type="button" data-t="path" aria-pressed="false">Show the path</button><button type="button" data-t="dig" aria-pressed="false">Where digestion happens</button></div>' : ''}
      ${trip && free ? '<div class="dg-tg"><button type="button" data-again hidden>Send another piece</button></div>' : ''}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.dg-say');
    const labG = svg.querySelector('.dg-lab'), trailG = svg.querySelector('.dg-trail'), foodG = svg.querySelector('.dg-food'), food = foodG.querySelector('circle');
    const route = svg.querySelector('.dg-route'), spoon = svg.querySelector('.dg-spoon-g'), again = w.querySelector('[data-again]');
    const gs = {}; svg.querySelectorAll('.dg-o').forEach((g) => { gs[g.dataset.o] = g; });

    const place = (x, y) => foodG.setAttribute('transform', `translate(${f(x)} ${f(y)})`);
    const setFood = (o) => {
      place(STOP[o][0], STOP[o][1]);
      food.setAttribute('r', SIZE[o]);
      food.classList.toggle('un', o === 'large' || o === 'anus');
    };
    function paint() {
      HIT_ORDER.forEach((o) => {
        const g = gs[o];
        g.classList.toggle('on', sel === o && !state && mode !== 'trip');
        g.classList.toggle('good', sel === o && state === 'good');
        g.classList.toggle('bad', sel === o && state === 'bad');
        g.classList.toggle('mark', cfg.mark === o);
        g.classList.toggle('dig', showDig && DIGEST.includes(o));
        if (live) { g.setAttribute('aria-pressed', String(sel === o)); g.setAttribute('tabindex', locked ? '-1' : '0'); }
      });
      const labs = new Set(shown);
      if (sel && mode !== 'find') labs.add(sel);
      if (trip) PATHWAY.forEach((o, k) => { if (k <= at) labs.add(o); });
      let out = PATHWAY.filter((o) => labs.has(o)).map((o) => tag(o, ORG[o].tag)).join('');
      if (cfg.mark && cfg.q && !labs.has(cfg.mark)) out += tag(cfg.mark, ['?']);
      labG.innerHTML = out;
      trailG.innerHTML = showPath ? `<path class="dg-path" d="${ALL_PATH}"/>`
        : trip ? PATHWAY.slice(1, at + 1).map((o) => `<path class="dg-path" d="${R[o]}"/>`).join('') : '';
      w.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === 'path' ? showPath : showDig)));
    }
    const sayIt = (t) => { if (!say) return; say.textContent = t; if (S.pref('readAloud', false)) S.speak(t); };

    /** Move the food along a route, then call back. */
    function travel(d, then) {
      route.setAttribute('d', d);
      const L = route.getTotalLength ? route.getTotalLength() : 0;
      if (S.reducedMotion() || !L) { then(); return; }
      busy = true; w.classList.add('busy');
      const t0 = performance.now(), dur = Math.min(1500, 400 + L * 2.6);
      const step = (now) => {
        if (!w.isConnected) return;
        const k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const p = route.getPointAtLength(L * e); place(p.x, p.y);
        if (k < 1) raf = requestAnimationFrame(step);
        else { busy = false; w.classList.remove('busy'); then(); }
      };
      raf = requestAnimationFrame(step);
    }
    function flash(o) {
      const g = gs[o]; g.classList.add('bad');
      setTimeout(() => { if (sel !== o || state !== 'bad') g.classList.remove('bad'); }, 800);
    }
    function startTrip() {
      at = -1; done = false; sel = null;
      setFood('start'); foodG.style.opacity = '1';
      if (spoon) spoon.style.display = '';
      if (again) again.hidden = true;
      paint();
      if (say) say.textContent = 'Tap the parts in order to send the food along.';
    }
    function tripTap(o) {
      const k = PATHWAY.indexOf(o);
      if (k === at + 1) {
        S.sfx('tap');
        if (k === 0 && spoon) spoon.style.display = 'none';
        travel(R[o], () => {
          at = k; setFood(o); paint(); sayIt(ORG[o].trip);
          if (o !== 'anus') { changed(); return; }
          foodG.style.opacity = '0';
          travel(R.out, () => { done = true; if (again) again.hidden = false; changed(); });
        });
        return;
      }
      S.sfx('no'); flash(o);
      const cur = at >= 0 ? ORG[PATHWAY[at]] : null;
      if (at < 0) sayIt('The food has not gone in yet. Where does food go into the body?');
      else if (k === at) sayIt(`The food is already in ${cur.the}. Where does it go next?`);
      else if (k < at) sayIt(`Food only goes one way. It cannot go back to ${ORG[o].the}.`);
      else sayIt(`The food is in ${cur.the}. It cannot skip to ${ORG[o].the}. Which part comes next?`);
    }
    function pick(o) {
      if (!live || locked || busy || !ORG[o]) return;
      if (trip) { if (!done) tripTap(o); return; }
      sel = o; state = '';
      S.sfx('tap'); paint();
      sayIt(mode === 'find' ? `You chose ${ORG[o].where}.` : mode === 'name' ? ORG[o].is : `${ORG[o].is} ${ORG[o].job}`);
      changed();
    }

    if (live) {
      svg.addEventListener('click', (ev) => { const g = ev.target.closest('.dg-o'); if (g) pick(g.dataset.o); });
      // Enter or Space on an organ acts on that organ, not on the lesson's Check button.
      svg.addEventListener('keydown', (ev) => {
        const g = ev.target.closest('.dg-o');
        if (!g || (ev.key !== 'Enter' && ev.key !== ' ')) return;
        ev.preventDefault(); ev.stopPropagation(); pick(g.dataset.o);
      });
      w.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        const on = b.dataset.t === 'path' ? (showPath = !showPath) : (showDig = !showDig);
        S.sfx('tap'); paint();
        if (b.dataset.t === 'path') sayIt(on ? 'The dotted line shows the path of the food, from the mouth to the anus.' : 'The path is hidden now. Tap any part to see what it does.');
        else sayIt(on ? 'Digestion happens in the parts that light up: the mouth, the stomach and the small intestine.' : 'Tap any part to see what it does.');
      }));
      if (again) again.addEventListener('click', () => { S.sfx('tap'); startTrip(); });
      if (say) say.textContent = trip ? '' : find ? 'Tap a part of the digestive system.' : mode === 'name' ? 'Tap any part to see its name.' : 'Tap any part to see what it does.';
    }
    if (trip) startTrip();
    else if (cfg.food && STOP[cfg.food]) { setFood(cfg.food); foodG.style.opacity = '1'; }
    paint();

    return {
      speak: () => (say ? say.textContent : ''),
      ready: () => (trip && !free ? done : find ? sel != null : true),
      check() {
        if (trip && !free) {
          if (done) return { ok: true };
          return { ok: false, msg: at < 0 ? 'Tap the parts in order to send the food along.' : `The food has only reached ${ORG[PATHWAY[at]].the}. Keep sending it along.` };
        }
        if (!find) return { ok: true };
        if (sel === find) { state = 'good'; shown.add(sel); paint(); if (say) say.textContent = ORG[sel].is; return { ok: true }; }
        state = 'bad'; paint();
        return { ok: false, msg: `That is ${ORG[sel].the}. ${(cfg.wrong && cfg.wrong[sel]) || cfg.again || 'Look again at what the question asks.'}` };
      },
      retry() {
        if (!find) return;
        state = ''; sel = null; paint();
        if (say) say.textContent = 'Tap a part of the digestive system.';
      },
      reveal() {
        if (trip) {
          cancelAnimationFrame(raf); busy = false; w.classList.remove('busy');
          at = PATHWAY.length - 1; done = true; foodG.style.opacity = '0'; place(170, 360);
          if (spoon) spoon.style.display = 'none';
          if (again) again.hidden = false;
          paint(); if (say) say.textContent = ORG.anus.trip;
        } else if (find) {
          sel = find; state = 'good'; shown.add(find); paint();
          if (say) say.textContent = ORG[find].is;
        }
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- dg-steps: tap a step to see the picture for it ----------
     cfg: frames [{ label, say, svg }] (viewBox 0 0 340 172), alt. A picture to explore; it does not mark. */
  S.widget('dg-steps', (host, cfg) => {
    const fr = cfg.frames || [];
    let k = 0;
    const w = el('div', 'dg-sp');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'A picture')}"></svg><div class="dg-sp-say" aria-live="polite"></div>
      <div class="dg-sp-row" role="group" aria-label="Choose a step">${fr.map((s, i) => `<button type="button" data-k="${i}" aria-pressed="false">${esc(s.label)}</button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.dg-sp-say');
    const paint = () => {
      svg.innerHTML = fr[k].svg;
      say.textContent = `${fr[k].label}. ${fr[k].say}`;
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
    };
    w.querySelector('.dg-sp-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-k]'); if (!b) return;
      k = +b.dataset.k; S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- pictures for the steps and scenes (viewBox 0 0 340 172) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const SLICE = 'M-52 52V-6C-70-10-74-38-50-48C-32-55-16-51 0-46C16-51 32-55 50-48C74-38 70-10 52-6V52Z';
  const SLICE_IN = 'M-41 42V-13C-55-17-57-34-41-40C-27-45-13-41 0-37C13-41 27-45 41-40C57-34 55-17 41-13V42Z';
  const slice = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="dg-crust" d="${SLICE}"/><path class="dg-crumb" d="${SLICE_IN}" style="stroke:none"/>${[[-20, -12], [12, -20], [-6, 12], [22, 8], [-24, 28], [8, 30]].map(([a, b]) => `<circle class="dot" cx="${a}" cy="${b}" r="2" opacity=".3"/>`).join('')}</g>`;
  const CHUNK = 'M-10-8L8-11L12 5L-6 11Z';
  const chunk = (x, y, k, r, cls) => `<path class="${cls || 'dg-crumb'}" d="${CHUNK}" transform="translate(${x} ${y}) rotate(${r}) scale(${k})"/>`;
  /** Tiny bits in a round cloud, centred on x, y. */
  const bits = (x, y, n, spread) => Array.from({ length: n }, (_, i) => {
    const a = i * 2.3999, d = spread * Math.sqrt((i + 0.5) / n);
    return `<circle class="dg-bit" cx="${f(x + d * Math.cos(a))}" cy="${f(y + d * Math.sin(a) * 0.8)}" r="${2.4 + (i % 3) * 0.6}"/>`;
  }).join('');
  const BLOOD = (y) => `<rect class="dg-blood" x="18" y="${y}" width="304" height="32" rx="16"/>${Array.from({ length: 13 }, (_, i) => `<circle class="dg-bit" cx="${34 + i * 22.5}" cy="${y + 16 + (i % 2 ? 5 : -5)}" r="2.8"/>`).join('')}`;

  const BREAD = [
    { label: 'Bite', say: 'Ali takes a bite of bread. It is one big piece.', svg: `${G}${slice(170, 106, 1)}` },
    { label: 'Chew', say: 'His teeth break it into small pieces.',
      svg: `${G}${[[112, 120, 1.3, 10], [150, 100, 1.1, -20], [192, 124, 1.4, 30], [234, 104, 1.2, 5], [132, 146, 1, 40], [176, 148, 1.1, -10], [216, 144, 1, 20], [256, 136, 0.9, -30]].map((c) => chunk(...c)).join('')}` },
    { label: 'Inside', say: 'Inside his body, the pieces are broken down into tiny bits.',
      svg: `<ellipse class="soft" cx="170" cy="92" rx="112" ry="70"/>${bits(170, 92, 46, 92)}` },
    { label: 'Blood', say: 'The tiny bits are simple enough to pass into his blood.',
      svg: `${[[80, 44], [170, 34], [260, 46]].map(([x, y]) => `<circle class="dg-bit" cx="${x}" cy="${y}" r="3"/>${arrow(x, y + 12, x, y + 54)}`).join('')}${BLOOD(112)}${label(170, 166, 'blood')}` },
  ];

  const teeth = (top, bot) => {
    const row = (y) => [0, 1, 2, 3, 4, 5].map((i) => `<rect class="paper" x="${108 + i * 21}" y="${y}" width="19" height="22" rx="6"/>`).join('');
    return `<rect class="dg-pink" x="100" y="${top - 16}" width="140" height="16" rx="8"/>${row(top - 2)}<rect class="dg-pink" x="100" y="${bot}" width="140" height="16" rx="8"/>${row(bot - 20)}`;
  };
  const APPLE_BITS = [[130, 86, 0.8, 10], [150, 80, 0.7, -20], [170, 90, 0.85, 30], [192, 82, 0.75, 5], [212, 88, 0.8, 40], [140, 96, 0.6, -10], [184, 96, 0.6, 20]];
  const appleBits = APPLE_BITS.map((c) => chunk(...c, 'dg-apple')).join('');
  const big = (inner) => `<g transform="translate(170 86) scale(1.2) translate(-170 -86)">${inner}</g>`;
  const CHEW = [
    { label: 'Bite', say: 'Ali bites off a piece of apple.',
      svg: big(`${teeth(36, 136)}<path class="dg-apple" d="M126 102Q170 54 214 102Z"/><path class="dg-peel" d="M128 101Q170 56 212 101"/>`) },
    { label: 'Chew', say: 'His teeth cut and grind it into small pieces.', svg: big(`${teeth(50, 122)}${appleBits}`) },
    { label: 'Wet', say: 'Saliva makes the pieces soft and wet.',
      svg: big(`${teeth(50, 122)}${appleBits}${[[122, 98], [160, 74], [202, 98], [230, 80], [176, 104]].map(([x, y]) => drop(x, y)).join('')}`) },
    { label: 'Swallow', say: 'He swallows the soft, wet food. It goes down the gullet.',
      svg: `<circle class="dg-apple" cx="170" cy="70" r="24"/><path class="ink" d="M158 62q6-6 14-4" opacity=".5"/>${drop(142, 58)}${drop(200, 62)}${arrow(170, 102, 170, 140)}${label(170, 162, 'to the gullet')}` },
  ];

  /* the stomach, drawn large (the body's stomach, scaled up) */
  const stomBig = (inner) => `<g transform="translate(170 92) scale(1.45) translate(-218 -172)">${tube('M176 118C177 132 182 146 194 152', 9, 'dg-gul')}${tube('M186 196C182 206 184 214 188 222', 7, 'dg-si')}${inner}</g>`;
  const IN_BAG = [[204, 150], [222, 146], [236, 158], [242, 174], [228, 168], [238, 190], [222, 196], [206, 199], [226, 183]];
  const STOMACH = [
    { label: 'In', say: 'Chewed food comes down the gullet into the stomach.',
      svg: stomBig(`<path class="dg-stom" d="${STOM}"/>${IN_BAG.map(([x, y], i) => chunk(x, y, 0.42, i * 40)).join('')}`) },
    { label: 'Churn', say: 'The stomach squeezes and mixes the food, again and again. Digestive juices mix in.',
      svg: stomBig(`<path class="dg-stom" d="${STOM}"/>${IN_BAG.map(([x, y], i) => chunk(x, y, 0.28, i * 50)).join('')}${[[214, 156], [232, 178], [214, 194], [244, 160]].map(([x, y]) => `<path class="dg-drop" d="M${x} ${y - 4}q3.4 4 0 6.8q-3.4-2.8 0-6.8z"/>`).join('')}<path class="ink" d="M258 158q5 9 0 18M262 180q3 8-3 14M196 132q10-6 22-2M228 214q-10 4-20 0" opacity=".7"/>`) },
    { label: 'Mixed', say: 'The food is now a thick, soupy mix. It moves on into the small intestine.',
      svg: `${stomBig(`<path class="dg-mixbag" d="${STOM}"/><path class="ink" d="M212 152q8-4 16 0M222 172q8-4 16 0M206 196q8-4 16 0" opacity=".45"/>`)}${arrow(104, 136, 104, 164)}` },
  ];

  const lump = (x, y, k) => `<ellipse class="dg-waste" cx="${x}" cy="${y}" rx="${f(9 * k)}" ry="${f(7 * k)}"/>`;
  const LARGE = [
    { label: 'In', say: 'Undigested food and a lot of water come in from the small intestine.',
      svg: `${label(170, 32, 'undigested food and water')}${tube('M34 92H286', 48, 'dg-li')}${[[48, 86], [70, 100], [92, 84], [114, 98], [136, 88]].map(([x, y]) => lump(x, y, 1)).join('')}${[[58, 104], [82, 80], [104, 106], [126, 80], [148, 104], [62, 82]].map(([x, y]) => drop(x, y)).join('')}` },
    { label: 'Along', say: 'As it moves along, the large intestine takes in water from it.',
      svg: `${label(170, 22, 'water is taken in')}${tube('M34 92H286', 48, 'dg-li')}${[[140, 86], [162, 100], [184, 84], [206, 98], [228, 88]].map(([x, y]) => lump(x, y, 1)).join('')}${drop(196, 106)}${[120, 170, 220].map((x) => `${arrow(x, 62, x, 46)}${drop(x, 40)}${arrow(x + 14, 122, x + 14, 138)}${drop(x + 14, 152)}`).join('')}` },
    { label: 'Out', say: 'What is left is drier. It leaves the body through the anus.',
      svg: `${tube('M34 92H286', 48, 'dg-li')}${[[232, 92], [254, 86], [276, 96]].map(([x, y]) => lump(x, y, 1.1)).join('')}${arrow(304, 92, 332, 92)}${label(170, 150, 'it leaves through the anus')}` },
  ];

  /* ---------- scenes ---------- */
  S.scene('dg-break', `${slice(60, 86, 0.55)}${arrow(104, 88, 128, 88)}
    ${[[152, 76, 0.8, 10], [176, 70, 0.7, -20], [192, 94, 0.85, 30], [158, 102, 0.75, 40], [182, 112, 0.6, -10], [146, 92, 0.6, 15]].map((c) => chunk(...c)).join('')}
    ${arrow(214, 88, 238, 88)}${bits(284, 88, 22, 34)}
    ${label(60, 150, 'a big piece')}${label(170, 150, 'small pieces')}${label(284, 142, 'simpler')}${label(284, 160, 'substances')}`);
  S.scene('dg-mouth', CHEW[2].svg);
  S.scene('dg-cracker', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/>${S.PERSON(118, 160, 1.15, { armUp: true, hair: 'long' })}
    <g transform="translate(86 78) rotate(-12)"><rect class="dg-crust" x="-13" y="-13" width="26" height="26" rx="3"/><circle class="dot" cx="-5" cy="-5" r="1.6" opacity=".5"/><circle class="dot" cx="5" cy="-5" r="1.6" opacity=".5"/><circle class="dot" cx="-5" cy="5" r="1.6" opacity=".5"/><circle class="dot" cx="5" cy="5" r="1.6" opacity=".5"/></g>
    <path class="paper" d="M166 26h132a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14h-104l-30 18 8-18a14 14 0 0 1-20-14v-18a14 14 0 0 1 14-14z"/>${label(232, 55, 'It tastes sweet.')}`);
  S.scene('dg-neck', `<path class="dg-skin" d="M150 56V84C112 88 96 100 92 120V176H248V120C244 100 228 88 190 84V56Z"/>
    <circle class="dg-skin" cx="170" cy="34" r="28"/><path class="dye" d="M143 30C144 14 156 6 170 6S196 14 197 30C191 22 181 18 170 18S149 22 143 30Z"/>
    <circle class="dot" cx="160" cy="31" r="2.2"/><circle class="dot" cx="180" cy="31" r="2.2"/><path class="ink" d="M170 34q-3 4 1 5"/>
    <path class="dg-pink" d="M162 44Q170 46 178 44Q176 54 170 54Q164 54 162 44Z"/>
    ${tube('M163 54C162 80 157 110 150 136M150 136L136 160M150 136L162 162', 12, 'dg-wp')}
    <path class="dg-ring" d="M156 66h12M155 78h12M154 90h11M152 102h11M150 114h11M147 126h11"/>
    ${tube('M177 54C179 82 185 114 195 140', 10, 'dg-gul')}
    <path class="dg-stom" d="M190 142C202 130 230 132 238 150C242 160 242 168 240 176H198C202 166 198 156 190 142Z"/>
    <path class="dg-air" d="M104 40q8-6 14 0t14 0 12 4M156 84l4 5 4-5M154 108l4 5 4-5"/>${label(112, 28, 'air')}
    <circle class="dg-fd" cx="183" cy="98" r="7"/>${arrow(204, 82, 208, 108)}${label(226, 78, 'food')}
    ${tagAt(62, 120, ['windpipe'], [146, 120])}${tagAt(286, 120, ['gullet'], [192, 120])}`);
  S.scene('dg-absorb', `${label(170, 18, 'small intestine')}<rect class="dg-sibg" x="18" y="28" width="304" height="52" rx="26"/>
    ${Array.from({ length: 13 }, (_, i) => `<circle class="dg-bit" cx="${34 + i * 22.5}" cy="${54 + (i % 2 ? 9 : -9)}" r="2.8"/>`).join('')}
    ${[100, 170, 240].map((x) => `<circle class="dg-bit" cx="${x}" cy="94" r="2.8"/>${arrow(x, 84, x, 110)}`).join('')}
    ${BLOOD(114)}${label(170, 166, 'blood')}`);
  S.scene('dg-tubes', `${label(170, 24, 'small intestine: long and narrow')}${tube('M30 48H310', 8, 'dg-si')}
    ${tube('M38 116H112', 30, 'dg-li')}${label(140, 110, 'large intestine:', 'start')}${label(140, 130, 'short and wide', 'start')}`);

  /* ---------- figures used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const body = (o) => Object.assign({ type: 'dg-body', static: true }, o);
  const steps = (frames, alt) => ({ type: 'dg-steps', frames, alt });
  const PARTS = ['mouth', 'gullet', 'stomach', 'small intestine', 'large intestine', 'anus'];

  window.Studio.topic({
    id: 's-digest', subject: 'science', title: 'The digestive system',
    unit: 'Systems',
    blurb: 'Follow a piece of food on its trip through your body. Find out what each part does to break it down, and how the parts work together.',
    badge: { name: 'Food tracker', glyph: 'step' },
    lessons: [
      {
        id: 'what', title: 'What digestion is', mins: 5,
        goal: 'Say what digestion is, and why your body needs it.',
        screens: [
          { type: 'choice', fig: steps(BREAD, 'A piece of bread at four steps: one big piece, small pieces, tiny bits, and tiny bits going into the blood'),
            text: 'Ali eats some bread. Tap each step to see what happens to it.',
            ask: 'What happens to the bread?', options: ['It is broken down into smaller and smaller bits', 'It stays in one big piece', 'It goes into his blood as one big piece'], answer: 0,
            wrong: { 1: 'Tap Chew, then Inside. Is the bread still one big piece?', 2: 'A big piece cannot get into the blood. Tap the steps, and watch how big the bits are at the end.' },
            hint: 'Tap Bite, then tap Blood. Compare the size of the bread.',
            why: 'The bread is broken down into smaller and smaller bits. In the end, they are tiny enough to pass into his blood.' },
          { type: 'say', title: 'Digestion',
            text: [`Breaking down food into simpler substances is called ${term('digestion')}.`, 'Simpler substances are tiny enough for the body to take in and use.'],
            fig: pic('dg-break', 'A big piece of bread, then small pieces, then tiny bits: simpler substances') },
          { type: 'choice', text: 'Your body uses food to grow, and to keep you active.',
            ask: 'Why must food be digested first?', options: ['So the body can take it in and use it', 'So it tastes nicer', 'So it can stay in the stomach'], answer: 0,
            wrong: { 1: 'You taste food in your mouth, when you eat it. Think about what the body does with the food after that.', 2: 'Food does not stay in the stomach. Think about what the body needs to do with it.' },
            hint: 'Think about the tiny bits of bread. Where did they go?',
            why: 'Food must be broken down into simpler substances. Only then can the body take it in and use it to grow and stay active.' },
          { type: 'choice', fig: { type: 'dg-body', tap: 'name' },
            text: 'Food takes a long trip through your body. Tap each part to see its name.',
            ask: 'Where does the trip start and end?', options: ['It starts at the mouth and ends at the anus', 'It starts at the mouth and ends at the stomach', 'It starts at the stomach and ends at the anus'], answer: 0,
            wrong: { 1: 'The stomach is not the end. Tap the parts below it. Does the food stop there?', 2: 'Food goes in before it reaches the stomach. Tap the parts above the stomach.' },
            hint: 'Tap the part at the very top, and the part at the very bottom.',
            why: 'The trip starts at the mouth, where food goes in. It ends at the anus, where what is left leaves the body.' },
          { type: 'say', title: 'The digestive system',
            text: `These parts make up the ${term('digestive system')}. They work together to digest food. Food passes through them in order.`,
            fig: body({ labels: true, path: true, alt: 'The digestive system, with each part named and a dotted line showing the path of food from the mouth to the anus' }) },
          { type: 'order', fig: body({ labels: true }), ask: 'Put the parts in the order the food passes through them.', items: PARTS,
            hint: 'Start at the mouth. Follow the tube down the body.',
            why: 'Food goes from the mouth down the gullet to the stomach, then through the small intestine and the large intestine. What is left leaves through the anus.' },
          { type: 'widget', ask: 'Now send a piece of food on its trip. Tap the parts in order.',
            widget: { type: 'dg-body', trip: true },
            hint: 'Start where food goes in. Then follow the tube.',
            why: 'Mouth, gullet, stomach, small intestine, large intestine, anus. You sent the food along the whole digestive system.' },
          { type: 'choice', text: 'Mei says, “Digestion means eating.”', keep: true,
            ask: 'Is Mei right?', options: ['Yes. Eating and digestion are the same thing', 'No. Digestion is breaking down food after you eat it', 'No. Digestion means chewing, and nothing else'], answer: 1,
            wrong: { 0: 'Eating is putting food into your mouth. What happens to the food after that?', 2: 'Chewing is one part of it. But the bread was broken down even more, inside the body.' },
            hint: 'Think about what happened to Ali’s bread after he ate it.',
            why: 'Digestion is not eating. It is breaking down the food after you eat it, into simpler substances.' },
          { type: 'write', text: 'Siti eats a banana.', ask: 'Finish the sentence. What does digestion do to the banana?',
            starter: 'Digestion breaks the banana down into', need: [['simpler', 'simple', 'smaller', 'small', 'tiny']], min: 2,
            short: 'Add what the banana is broken down into.',
            example: 'Digestion breaks the banana down into simpler substances that her body can take in.',
            hint: 'Think about what the bread became.',
            why: 'Digestion breaks the banana down into simpler substances. Then her body can take them in and use them.' },
        ],
        takeaways: ['Digestion is breaking down food into simpler substances.', 'The body takes in the simpler substances, and uses them to grow and stay active.', 'Food passes through the parts of the digestive system in order, from the mouth to the anus.'],
        say: { prompt: 'In your own words: what is digestion?', ref: 'Digestion is breaking down food into simpler substances, so the body can take them in and use them.' },
      },
      {
        id: 'mouth', title: 'The mouth and gullet', mins: 5,
        goal: 'Tell what the teeth, saliva and gullet do, and where digestion starts.',
        screens: [
          { type: 'choice', fig: steps(CHEW, 'Inside the mouth: the teeth bite a piece of apple, grind it into small pieces, saliva wets it, and it is swallowed'),
            text: 'Ali takes a bite of apple. Tap each step to see what happens in his mouth.',
            ask: 'What do his teeth do to the apple?', options: ['They cut and grind it into small pieces', 'They make it soft and wet', 'They carry it down to his stomach'], answer: 0,
            wrong: { 1: 'Something else in the mouth makes food soft and wet. Tap Chew. What do the teeth do?', 2: 'The teeth stay in the mouth. Tap Chew, and watch what they do.' },
            hint: 'Tap Bite, then Chew. Look at the apple.',
            why: 'The teeth cut and grind the apple into small pieces. Small pieces are easier to swallow and to digest.' },
          { type: 'say', title: 'Saliva',
            text: `Your mouth makes ${term('saliva')}. Saliva makes food soft and wet. It is a ${term('digestive juice')}: it starts to break the food down.`,
            fig: pic('dg-mouth', 'Small pieces of apple between the teeth, with drops of saliva') },
          { type: 'choice', fig: pic('dg-cracker', 'A girl chewing a plain cracker. It starts to taste sweet.'),
            text: 'Mei chews a plain cracker for a long time. Slowly, it starts to taste a little sweet.',
            ask: 'What does this show?', options: ['Saliva has started to digest the cracker', 'The cracker had sugar on it', 'Her teeth made it sweet'], answer: 0,
            wrong: { 1: 'It was a plain cracker, and it did not taste sweet at first. What in her mouth changed it?', 2: 'Teeth only break food into smaller pieces. What else in her mouth works on the cracker?' },
            hint: 'What liquid in her mouth mixed with the cracker?',
            why: 'Saliva started to break the cracker down into simpler substances, and one of them tastes sweet. Digestion has started in her mouth.' },
          { type: 'choice', fig: body({ labels: true }),
            ask: 'So where does digestion start?', options: ['In the mouth', 'In the stomach', 'In the gullet'], answer: 0, cols: true,
            wrong: { 1: 'The stomach does digest food. But think about where the cracker started to taste sweet.', 2: 'The gullet only carries food. Think about where the cracker started to taste sweet.' },
            hint: 'Where was the cracker when it started to taste sweet?',
            why: 'Digestion starts in the mouth. The teeth break the food up, and saliva starts to digest it.' },
          { type: 'widget', ask: 'Which part carries food from the mouth to the stomach? Tap it.',
            widget: { type: 'dg-body', find: 'gullet', labels: ['mouth', 'stomach'],
              wrong: { small: 'That tube comes after the stomach. Look for the tube between the mouth and the stomach.', large: 'That wide tube is near the end of the trip. Look between the mouth and the stomach.', anus: 'That is the very end of the trip. Look between the mouth and the stomach.' },
              again: 'Look for the tube that joins the mouth to the stomach.' },
            hint: 'Find the mouth and the stomach. What joins them?',
            why: `This tube is the ${term('gullet')}. It carries food from the mouth down to the stomach.` },
          { type: 'say', title: 'The gullet',
            text: 'The gullet is a tube from the mouth to the stomach. It carries the food down. No digestion happens in the gullet.',
            fig: body({ labels: ['mouth', 'gullet', 'stomach'], mark: 'gullet', food: 'gullet', alt: 'A piece of food in the gullet, the tube between the mouth and the stomach' }) },
          { type: 'choice', fig: pic('dg-neck', 'Inside the neck: air goes down the windpipe, and food goes down the gullet to the stomach'),
            text: `There are two tubes in your neck: the ${term('windpipe')} and the gullet.`, keep: true,
            ask: 'Ravi says food goes down the windpipe to the stomach. Is he right?', options: ['Yes. The windpipe carries food and air', 'No. Food goes down the gullet', 'No. Food drops straight from the mouth into the stomach'], answer: 1,
            wrong: { 0: 'Look at the picture. What goes down the windpipe?', 2: 'There is a tube between the mouth and the stomach. Which tube carries the food in the picture?' },
            hint: 'Look at what goes down each tube in the picture.',
            why: 'Food goes down the gullet. The windpipe carries air. If food goes down the wrong way, you cough to push it out.' },
          { type: 'choice', text: 'Grandma has lost some teeth. She cuts her food into tiny pieces, or eats soft porridge.',
            ask: 'Why does she do this?', options: ['With fewer teeth, she cannot cut and grind food well', 'Without teeth, food cannot go down the gullet', 'Without teeth, she has no saliva'], answer: 0,
            wrong: { 1: 'Food can still go down her gullet. Think about the job teeth do.', 2: 'Losing teeth does not stop saliva. Think about the job teeth do.' },
            hint: 'What job do teeth do to food?',
            why: 'Teeth cut and grind food into small pieces. With fewer teeth, Grandma makes her food small and soft in other ways.' },
          { type: 'write', text: 'Ben eats a spoonful of rice.', ask: 'Finish the sentence. What happens to the rice in his mouth?',
            starter: 'In Ben’s mouth,', need: [['teeth', 'tooth'], ['saliva']], min: 5,
            short: 'Add what the teeth do, and what the saliva does.',
            example: 'In Ben’s mouth, the teeth cut and grind the rice, and saliva wets it and starts to digest it.',
            hint: 'Two things work on the rice in his mouth. What are they?',
            why: 'The teeth cut and grind the rice into small pieces. Saliva makes it soft and wet, and starts digestion.' },
        ],
        takeaways: ['The teeth cut and grind food into small pieces.', 'Saliva is a digestive juice. It wets food and starts digestion in the mouth.', 'The gullet carries food to the stomach. No digestion happens in it.'],
        say: { prompt: 'In your own words: what happens to food in the mouth?', ref: 'The teeth cut and grind the food into small pieces. Saliva wets it and starts to digest it.' },
      },
      {
        id: 'stomach', title: 'Stomach and small intestine', mins: 5,
        goal: 'Tell what the stomach and the small intestine do, and where digestion happens.',
        screens: [
          { type: 'choice', fig: steps(STOMACH, 'The stomach, drawn large: food comes in, the stomach squeezes and mixes it with digestive juices, and it becomes a thick mix'),
            text: 'The chewed food goes down the gullet into the stomach. Tap each step.',
            ask: 'What does the stomach do to the food?', options: ['It squeezes and mixes the food with digestive juices', 'It passes the food into the blood', 'It keeps the food, and does nothing to it'], answer: 0,
            wrong: { 1: 'That happens later, in another part. Tap Churn. What does the stomach do?', 2: 'Tap In, then Mixed. Does the food stay the same?' },
            hint: 'Tap Churn, and watch the stomach.',
            why: 'The stomach squeezes the food again and again, and mixes it with digestive juices. The food becomes a thick, soupy mix.' },
          { type: 'say', title: 'The stomach',
            text: `The ${term('stomach')} has strong walls. It squeezes and mixes the food, again and again: this is ${term('churning')}. Its digestive juices break the food down more.`,
            fig: body({ labels: ['stomach'], mark: 'stomach', alt: 'The digestive system, with the stomach lit up' }) },
          { type: 'widget', ask: 'After the stomach, the food goes into a long, folded tube. Tap it.',
            widget: { type: 'dg-body', find: 'small', labels: ['stomach'],
              wrong: { large: 'That tube is wide, and it goes round the edge. Look for the long, folded tube in the middle.', gullet: 'That tube comes before the stomach. Look below the stomach.', anus: 'That is the very end. Look for the long, folded tube in the middle.', mouth: 'Look below the stomach.' },
              again: 'Look for the long, folded tube below the stomach.' },
            hint: 'Look just below the stomach, in the middle.',
            why: `This is the ${term('small intestine')}. It is long and folded, so it fits inside your body.` },
          { type: 'choice', fig: pic('dg-absorb', 'Tiny bits of digested food pass through the wall of the small intestine into the blood'),
            text: 'In the small intestine, digestion is completed. The food is now in tiny, simple bits.',
            ask: 'Look at the picture. Where do the tiny bits go?', options: ['Into the blood', 'Out of the body', 'Back to the stomach'], answer: 0, cols: true,
            wrong: { 1: 'The body needs this digested food. Would it let it go? Follow the dots in the picture.', 2: 'Food only goes one way. Follow the dots in the picture.' },
            hint: 'Follow the tiny dots in the picture.',
            why: 'The tiny bits pass through the wall of the small intestine, into the blood.' },
          { type: 'say', title: 'Absorb',
            text: `The small intestine ${term('absorbs')} the digested food: it takes it in, as a sponge takes in water. The blood carries it round the body.`,
            fig: pic('dg-absorb', 'Tiny bits of digested food pass through the wall of the small intestine into the blood') },
          { type: 'multi', fig: body({ labels: true }),
            ask: 'In which parts does digestion happen?', options: ['The mouth', 'The gullet', 'The stomach', 'The small intestine'], answers: [0, 2, 3], cols: true,
            hint: 'Which parts have digestive juices? Which part only carries food?',
            why: 'Digestion happens in the mouth, the stomach and the small intestine. The gullet only carries food.' },
          { type: 'choice', text: 'Ravi says, “Food is digested only in the stomach.”', keep: true,
            ask: 'Is Ravi right?', options: ['Yes. Digestion happens only in the stomach', 'No. Digestion also happens in the mouth and the small intestine', 'No. Digestion happens only in the small intestine'], answer: 1,
            wrong: { 0: 'The stomach does digest food. But where did the cracker start to taste sweet?', 2: 'Digestion is completed in the small intestine. But where does it start?' },
            hint: 'Think about every part that has digestive juices.',
            why: 'Digestion starts in the mouth, goes on in the stomach, and is completed in the small intestine.' },
          { type: 'choice', fig: body({ labels: ['stomach', 'small', 'large'], food: 'stomach', alt: 'A piece of chicken in the stomach' }),
            text: 'A piece of chicken is in the stomach.',
            ask: 'Where will the digestion of the chicken be completed?', options: ['In the small intestine', 'In the large intestine', 'In the stomach'], answer: 0,
            wrong: { 1: 'The chicken reaches another part first, after the stomach. Follow the tube in the picture.', 2: 'The stomach goes on digesting, but it does not finish the job. Where does the chicken go next?' },
            hint: 'Follow the tube from the stomach in the picture.',
            why: 'The chicken goes from the stomach into the small intestine. There, its digestion is completed.' },
          { type: 'write', text: 'After lunch, the digested food from Mei’s noodles is in her small intestine.',
            ask: 'Finish the sentence. What happens to it there?',
            starter: 'In the small intestine, the digested food', need: [['blood', 'absorbed', 'absorbs', 'absorb']], min: 3,
            short: 'Add where the digested food goes.',
            example: 'In the small intestine, the digested food is absorbed into the blood.',
            hint: 'Where does the digested food go, so it can reach every part of her body?',
            why: 'The digested food is absorbed into the blood. The blood carries it all round her body.' },
        ],
        takeaways: ['The stomach churns food and mixes it with digestive juices.', 'In the small intestine, digestion is completed. The digested food is absorbed into the blood.', 'Digestion happens in the mouth, the stomach and the small intestine.'],
        say: { prompt: 'In your own words: what does the small intestine do?', ref: 'The small intestine completes digestion. It absorbs the digested food into the blood.' },
      },
      {
        id: 'large', title: 'The large intestine and the whole system', mins: 6,
        goal: 'Tell what the large intestine and the anus do, and how the parts work together.',
        screens: [
          { type: 'choice', fig: steps(LARGE, 'The large intestine, laid out straight: undigested food and water come in, water is taken in, and what is left leaves the body'),
            text: `After the small intestine, what is left moves into the ${term('large intestine')}. Tap each step.`,
            ask: 'What does the large intestine take in?', options: ['Water', 'Digested food', 'Saliva'], answer: 0, cols: true,
            wrong: { 1: 'The digested food was absorbed earlier, in the small intestine. Tap Along. What leaves the tube here?', 2: 'Saliva is made in the mouth. Tap Along. What leaves the tube here?' },
            hint: 'Tap Along. Look at the drops.',
            why: 'The large intestine takes in water from what is left, so it becomes drier.' },
          { type: 'say', title: 'Undigested food',
            text: `What is left is ${term('undigested food')}: food the body cannot digest. The large intestine takes in water from it.`,
            fig: body({ labels: ['small', 'large'], mark: 'large', alt: 'The digestive system, with the large intestine lit up' }) },
          { type: 'choice', fig: pic('dg-tubes', 'The two intestines laid out straight. The small intestine is long and narrow. The large intestine is short and wide.'),
            text: 'Here are the two intestines, laid out straight.',
            ask: 'Why is the large intestine called large?', options: ['It is wider', 'It is longer', 'It digests the most food'], answer: 0,
            wrong: { 1: 'Look at the picture. Which tube is longer?', 2: 'Its name is about its shape, not its job. Look at the picture.' },
            hint: 'Compare the two tubes in the picture.',
            why: 'It is called large because it is wider. The small intestine is narrower, but much longer.' },
          { type: 'choice', fig: body({ labels: true }), keep: true,
            ask: 'Does digestion happen in the large intestine?', options: ['Yes. It is large, so it digests the most food', 'No. Digestion is completed before the food gets there', 'Yes. It finishes what the stomach started'], answer: 1,
            wrong: { 0: '“Large” tells us how wide it is, not what it does. Where is digestion completed?', 2: 'Another part finishes what the stomach started. Look at which part comes after the stomach.' },
            hint: 'Where is digestion completed?',
            why: 'Digestion is completed in the small intestine. The large intestine takes in water. No digestion happens there.' },
          { type: 'widget', ask: 'Where does the undigested food leave the body? Tap it.',
            widget: { type: 'dg-body', find: 'anus', labels: ['large'],
              wrong: { large: 'The undigested food passes through the large intestine, but it does not leave there. Look at the very end.', small: 'Look past the large intestine, at the very end.' },
              again: 'Look at the very end of the tube.' },
            hint: 'Follow the large intestine to its end.',
            why: `This is the ${term('anus')}. Undigested food leaves the body through the anus, when you go to the toilet.` },
          { type: 'widget', ask: 'Now send a piece of food on the whole trip. Tap the parts in order.',
            widget: { type: 'dg-body', trip: true },
            hint: 'Start where food goes in.',
            why: 'Mouth, gullet, stomach, small intestine, large intestine, anus. Each part did its own job.' },
          { type: 'say', title: 'A system',
            text: `The parts work together as a ${term('system')}. Each part does its own job, and the food passes from one part to the next.`,
            fig: body({ labels: true, path: true, alt: 'The digestive system, with each part named and a dotted line showing the path of food' }) },
          { type: 'choice', text: 'Suppose a person’s small intestine could not absorb food.',
            ask: 'What would happen?', options: ['The body would not get the digested food it needs', 'Nothing. The large intestine would absorb the food instead', 'Nothing. The stomach would absorb the food instead'], answer: 0,
            wrong: { 1: 'The large intestine takes in water, not digested food. Think about the job of the small intestine.', 2: 'The stomach churns and digests food. Does it pass food into the blood?' },
            hint: 'Which part passes the digested food into the blood?',
            why: 'Only the small intestine absorbs the digested food. In a system, the parts need each other.' },
          { type: 'write', text: 'Each piece of corn has a thin skin. The body cannot digest it.',
            ask: 'Finish the sentence. Where does the corn skin go after the small intestine?',
            starter: 'After the small intestine, the corn skin', need: [['large'], ['anus']], min: 4,
            short: 'Add where it goes next, and where it leaves the body.',
            example: 'After the small intestine, the corn skin goes into the large intestine and leaves the body through the anus.',
            hint: 'Which part comes next? Where does undigested food leave?',
            why: 'The corn skin is undigested food. It passes into the large intestine, and leaves the body through the anus.' },
        ],
        takeaways: ['The large intestine takes in water from the undigested food.', 'Undigested food leaves the body through the anus.', 'The parts work together as a system. Each does its own job, in order.'],
        say: { prompt: 'In your own words: what happens to food after the small intestine?', ref: 'The undigested food goes into the large intestine, which takes in water from it. Then it leaves the body through the anus.' },
      },
    ],
    keyIdeas: [
      { id: 'digestion', text: '<b>Digestion</b> is breaking down food into simpler substances, so the body can take them in and use them.', say: 'What is digestion?' },
      { id: 'path', text: 'Food passes through the <b>mouth</b>, <b>gullet</b>, <b>stomach</b>, <b>small intestine</b> and <b>large intestine</b>. Undigested food leaves through the <b>anus</b>.', say: 'Name the parts that food passes through, in order.',
        fig: body({ labels: true, path: true, alt: 'The digestive system, with each part named and the path of food shown' }) },
      { id: 'mouth', text: 'Digestion starts in the mouth. The <b>teeth</b> cut and grind the food, and <b>saliva</b> starts to digest it.', say: 'What happens to food in the mouth?' },
      { id: 'gullet', text: 'The <b>gullet</b> carries food to the stomach. Food does not go down the windpipe, which carries air.', say: 'What does the gullet do?' },
      { id: 'stomach', text: 'The <b>stomach</b> churns the food and mixes it with <b>digestive juices</b>.', say: 'What does the stomach do?' },
      { id: 'small', text: 'In the <b>small intestine</b>, digestion is completed. The digested food is <b>absorbed</b> into the blood.', say: 'What happens in the small intestine?' },
      { id: 'large', text: 'The <b>large intestine</b> takes in water. No digestion happens in the gullet or the large intestine. The parts work together as a <b>system</b>.', say: 'What does the large intestine do?' },
    ],
    glossary: [
      { term: 'digestion', def: 'Breaking down food into simpler substances that the body can take in.' },
      { term: 'digestive juice', def: 'A liquid that helps to break down food. Saliva is one. The stomach and the small intestine have digestive juices too.' },
      { term: 'gullet', def: 'The tube that carries food from the mouth to the stomach.' },
      { term: 'small intestine', def: 'A long, folded tube. Digestion is completed here, and the digested food is absorbed into the blood.' },
      { term: 'large intestine', def: 'A wide tube that takes in water from the undigested food.' },
      { term: 'absorb', def: 'To take in, as a sponge takes in water. The small intestine absorbs digested food into the blood.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'what', ask: 'What is digestion?', options: ['Breaking down food into simpler substances', 'Putting food into your mouth', 'Food leaving the body'], answer: 0,
        why: 'Digestion is breaking down food into simpler substances that the body can take in.' },
      { type: 'order', lesson: 'what', ask: 'Put the parts in the order the food passes through them.', items: PARTS,
        why: 'Mouth, gullet, stomach, small intestine, large intestine, and out through the anus.' },
      { type: 'choice', lesson: 'mouth', ask: 'Where does digestion start?', options: ['In the mouth', 'In the stomach', 'In the small intestine'], answer: 0,
        why: 'Digestion starts in the mouth, where saliva starts to break the food down.' },
      { type: 'choice', lesson: 'mouth', ask: 'Which tube carries food from the mouth to the stomach?', options: ['The gullet', 'The windpipe', 'The large intestine'], answer: 0,
        why: 'The gullet carries food to the stomach. The windpipe carries air.' },
      { type: 'widget', lesson: 'stomach', ask: 'Tap the part where digestion is completed.',
        widget: { type: 'dg-body', find: 'small', labels: ['stomach'] },
        why: 'Digestion is completed in the small intestine. Then the digested food is absorbed into the blood.' },
      { type: 'multi', lesson: 'stomach', ask: 'In which parts does digestion happen?', options: ['The mouth', 'The stomach', 'The small intestine', 'The large intestine'], answers: [0, 1, 2], cols: true,
        why: 'Digestion happens in the mouth, the stomach and the small intestine. It does not happen in the large intestine.' },
      { type: 'choice', lesson: 'large', ask: 'What does the large intestine take in?', options: ['Water', 'Digested food', 'Saliva'], answer: 0, cols: true,
        why: 'The large intestine takes in water from the undigested food.' },
      { type: 'fill', lesson: 'large', template: 'Undigested food leaves the body through the {0}.', bank: ['anus', 'mouth', 'stomach'], answers: ['anus'],
        why: 'Undigested food passes through the large intestine, and leaves the body through the anus.' },
    ],
    explain: [
      { q: 'Ali says, “Digestion starts in the stomach.” Is he right? Tell me why.',
        points: ['No, digestion starts in the mouth.', 'The teeth break the food into small pieces, and saliva starts to digest it.', 'A plain cracker chewed for a long time starts to taste sweet.'],
        model: 'Ali is not right. Digestion starts in the mouth. The teeth cut and grind the food, and saliva, a digestive juice, starts to break it down. That is why a plain cracker starts to taste sweet if you chew it for a long time.' },
      { q: 'Mei says the large intestine digests the most food, because it is the largest. Is she right? Tell me why.',
        points: ['No, no digestion happens in the large intestine.', 'Digestion is completed in the small intestine.', 'The large intestine takes in water. It is called large because it is wider, not longer.'],
        model: 'Mei is not right. Digestion is completed in the small intestine, so no digestion happens in the large intestine. The large intestine takes in water from the undigested food. It is called large because it is wider, but the small intestine is much longer.' },
    ],
    simulate: [
      { title: 'Explore the digestive system', intro: 'Tap any part to see its name and its job. Use the buttons to see more.',
        widget: { type: 'dg-body', tap: 'job' },
        prompts: ['Tap the stomach. What does it do to the food?', 'Tap “Where digestion happens”. Which three parts light up?', 'Which tube is wider: the small intestine or the large intestine?'] },
      { title: 'Send the food along', intro: 'Tap each part in order to send a piece of food on its trip. Read what happens at each step.',
        widget: { type: 'dg-body', trip: true },
        prompts: ['Tap a part out of order. What happens?', 'In which part does the digested food pass into the blood?', 'Where is water taken in?'] },
      { title: 'Which part am I?', intro: 'Read what each part says about itself. Which part is it?',
        screens: [
          { type: 'choice', text: 'I am a tube in your neck. I carry food from the mouth to the stomach.', ask: 'Which part am I?', options: ['The gullet', 'The windpipe', 'The small intestine'], answer: 0,
            wrong: { 1: 'The windpipe is in your neck too, but it carries air.', 2: 'The small intestine comes after the stomach.' },
            hint: 'Which tube carries food, not air?', why: 'The gullet carries food from the mouth to the stomach.' },
          { type: 'choice', text: 'I squeeze and mix the food, again and again, with digestive juices.', ask: 'Which part am I?', options: ['The stomach', 'The large intestine', 'The gullet'], answer: 0,
            wrong: { 1: 'The large intestine takes in water. No digestion happens there.', 2: 'The gullet only carries food. No digestion happens there.' },
            hint: 'Which part churns the food?', why: 'The stomach churns the food and mixes it with digestive juices.' },
          { type: 'choice', text: 'Digestion is completed in me. I absorb the digested food into the blood.', ask: 'Which part am I?', options: ['The small intestine', 'The large intestine', 'The stomach'], answer: 0,
            wrong: { 1: 'The large intestine takes in water, not digested food.', 2: 'The stomach goes on digesting, but it does not finish.' },
            hint: 'Where is digestion completed?', why: 'The small intestine completes digestion and absorbs the digested food.' },
          { type: 'choice', text: 'I take in water from the undigested food.', ask: 'Which part am I?', options: ['The large intestine', 'The small intestine', 'The stomach'], answer: 0,
            wrong: { 1: 'The small intestine absorbs digested food. Which part takes in water from what is left?', 2: 'The stomach churns food. Which part takes in water from what is left?' },
            hint: 'Which part does the undigested food pass through?', why: 'The large intestine takes in water from the undigested food.' },
          { type: 'choice', text: 'My teeth cut and grind the food. My saliva starts digestion.', ask: 'Which part am I?', options: ['The mouth', 'The stomach', 'The gullet'], answer: 0,
            wrong: { 1: 'The stomach has no teeth. Where are the teeth?', 2: 'The gullet has no teeth. Where are the teeth?' },
            hint: 'Where are your teeth?', why: 'The mouth: the teeth cut and grind, and saliva starts digestion.' },
          { type: 'choice', text: 'Undigested food leaves the body through me.', ask: 'Which part am I?', options: ['The anus', 'The large intestine', 'The small intestine'], answer: 0,
            wrong: { 1: 'Undigested food passes through the large intestine, but it does not leave there.', 2: 'The small intestine comes before the large intestine.' },
            hint: 'Which part is at the very end?', why: 'Undigested food leaves the body through the anus.' },
        ] },
    ],
  });
})();
