/* =========================================================
   Secondary Studio · widgets/clearing.js
   Geography: clearing the forests, and looking after them
   (Lower Secondary Geography, Topic 1.2, Guiding Questions 3 and 4).
   airs:       the same Earth under three kinds of air (no greenhouse
               gases, a natural amount, extra), as a schematic diagram
               of sunlight in and heat out, with the mean temperature.
   effects:    a forest cleared on a hillside, as a flow diagram with
               three chains (soil, air, life) and six boxes to fill.
   bizone:     a biosphere reserve on a river mouth: six things to
               place in its core, buffer or transition zone.
   felling:    a plot of forest from above with 13 trees, a stream and
               three rules of controlled logging: mark what may go.
   forestplan: an imagined island's forest as 100 squares, four
               strategies with costs, and the forest after 5, 15 and
               30 years.
   Studio.clearing holds the drawings and the models.
   What is a model, and says so on the screen:
   - airs: −18 °C with no greenhouse gases and about 15 °C as it is
     are from the sources cited in topics/g-forest.js. For extra gas
     no figure is given, only "higher". The number of arrows and dots
     is illustrative.
   - forestplan: 60 squares of old forest, 2 cleared a year. A
     national park keeps 30 squares safe. Controlled logging cuts the
     clearing outside it to half a square a year, and a few big trees
     are taken from 1 square a year. Replanting adds 2 squares of
     young forest a year, on 20 bare squares. Public education halves
     the clearing after ten years. All of it is invented for teaching.
   - The rules in felling are of the kind used in controlled logging
     (a least width of trunk, a strip kept beside streams, some trees
     kept for wildlife); the numbers are for this imagined plot.
   Loads after grove.js (it uses the drawings and styles of forest.js
   and grove.js).
   Class prefix: clr-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const K = S.clipKit, R = S.forest;
  const f = (n) => Math.round(n * 10) / 10;
  const NB = ' ';

  S.css('clearing', `
.clr-gas{fill:color-mix(in srgb,var(--ink) 58%,var(--paper));stroke:none}
.clr-sunl{fill:none;stroke:#C98A1E;stroke-width:4;stroke-linecap:round}
.clr-sunh{fill:#C98A1E;stroke:none}
.clr-heat{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.clr-heath{fill:var(--shu);stroke:none}
.clr-tube{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.clr-merc{fill:var(--shu);stroke:none}
.clr-flow{width:100%;display:grid;gap:0;justify-items:stretch}
.clr-root{justify-self:center;border:1.5px solid var(--subj);background:var(--soft);border-radius:10px;padding:8px 14px;font:600 14.5px/1.3 var(--text);text-align:center}
.clr-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.clr-col{display:grid;grid-template-rows:auto minmax(82px,auto) auto minmax(82px,auto) auto minmax(82px,auto);justify-items:stretch}
.clr-box{appearance:none;display:grid;place-items:center;min-height:82px;padding:7px 6px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14px/1.25 var(--text);color:var(--ink);text-align:center;min-width:0;overflow-wrap:break-word}
button.clr-box{cursor:pointer;border-style:dashed;border-color:var(--ink3)}
button.clr-box.has{border-style:solid;border-color:var(--line2)}
button.clr-box[aria-pressed=true]{border-style:solid;border-color:var(--subj);box-shadow:inset 0 0 0 1px var(--subj)}
button.clr-box.bad{border-style:solid;border-color:var(--shu)}
button.clr-box:disabled{cursor:default}
.clr-box i{font:600 16px var(--mono);font-style:normal;color:var(--ink2)}
.clr-down{justify-self:center;width:14px;height:22px}
.clr-down path{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.clr-zone{stroke:var(--ink2);stroke-width:1.3;stroke-linejoin:round}
.clr-zone.t{fill:color-mix(in srgb,#B4703A 20%,var(--paper))}
.clr-zone.b{fill:color-mix(in srgb,var(--biology,#62723C) 24%,var(--paper))}
.clr-zone.c{fill:color-mix(in srgb,var(--biology,#62723C) 52%,var(--paper))}
.clr-tap{cursor:pointer}
.clr-tap:focus{outline:none}
.clr-tap:focus-visible .clr-zone,.clr-tap:focus-visible .clr-crown{stroke:var(--subj);stroke-width:3.2}
.clr-chip{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
.clr-chip.bad{stroke:var(--shu);stroke-width:2.6}
.clr-chip.on{fill:var(--subj);stroke:var(--subj)}
.clr-chipt{font:600 12px var(--text);fill:var(--ink);text-anchor:middle}
.clr-chipt.on{fill:var(--on)}
.clr-list{width:100%;display:grid;gap:7px;margin:0;padding:0;list-style:none}
.clr-list button{appearance:none;width:100%;display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:9px;align-items:center;min-height:44px;padding:6px 11px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px/1.3 var(--text);color:var(--ink);text-align:left;cursor:pointer}
.clr-list button .n{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;border:1.4px solid var(--ink);font:600 12.5px var(--text)}
.clr-list button .z{font:600 13.5px var(--text);color:var(--ink2)}
.clr-list button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.clr-list button[aria-pressed=true] .n{background:var(--subj);border-color:var(--subj);color:var(--on)}
.clr-list button.bad{border-color:var(--shu)}
.clr-list button:disabled{cursor:default}
.clr-defs{width:100%;margin:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 11px;font:400 14.5px/1.35 var(--text);color:var(--ink2)}
.clr-defs dt{font-weight:600;color:var(--ink)}
.clr-defs dd{margin:0}
.clr-rules{width:100%;margin:0;padding-left:22px;display:grid;gap:3px;font:400 14.5px/1.4 var(--text);color:var(--ink)}
.clr-floor{fill:color-mix(in srgb,var(--biology,#62723C) 13%,var(--paper));stroke:none}
.clr-crown{fill:color-mix(in srgb,var(--biology,#62723C) 42%,var(--paper));stroke:var(--ink);stroke-width:1.1}
.clr-crown.off{fill:color-mix(in srgb,#B4703A 24%,var(--paper));stroke-dasharray:3 3}
.clr-cut{fill:none;stroke:var(--shu);stroke-width:3}
.clr-strip{fill:color-mix(in srgb,#4A7FA8 14%,transparent);stroke:color-mix(in srgb,#4A7FA8 80%,var(--ink));stroke-width:1.1;stroke-dasharray:4 4}
.clr-num{font:600 13px var(--mono);fill:var(--ink);text-anchor:middle;paint-order:stroke;stroke:color-mix(in srgb,var(--biology,#62723C) 30%,var(--paper));stroke-width:2.4px;stroke-linejoin:round}
.clr-num.cut{stroke:var(--paper);stroke-width:7px}
.clr-nest{fill:var(--ink);stroke:var(--paper);stroke-width:1}
.clr-sq{stroke:var(--paper);stroke-width:1.4}
.clr-sq.old{fill:color-mix(in srgb,var(--biology,#62723C) 78%,var(--ink))}
.clr-sq.care{fill:color-mix(in srgb,var(--biology,#62723C) 58%,var(--paper))}
.clr-sq.young{fill:color-mix(in srgb,var(--biology,#62723C) 22%,var(--paper))}
.clr-sq.bare{fill:color-mix(in srgb,#B4703A 42%,var(--paper))}
.clr-sq.farm{fill:color-mix(in srgb,#C98A1E 26%,var(--paper))}
.clr-park{fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round}
.clr-tufts{fill:none;stroke:color-mix(in srgb,var(--biology,#62723C) 85%,var(--ink));stroke-width:1.3;stroke-linecap:round}
.clr-goals{width:100%;display:grid;gap:5px;margin:0;padding:0;list-style:none}
.clr-goals li{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:8px;align-items:center;font:500 14.5px/1.3 var(--text);color:var(--ink)}
.clr-goals li.plain{grid-template-columns:minmax(0,1fr) auto}
.clr-goals .m{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--ink3);display:grid;place-items:center;font:600 11.5px var(--text)}
.clr-goals .y .m{background:var(--subj);border-color:var(--subj);color:var(--on)}
.clr-goals .v{font:500 14px var(--mono);text-align:right}
.clr-segs{width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.clr-segs button{appearance:none;min-height:44px;padding:4px 6px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px/1.2 var(--text);color:var(--ink);cursor:pointer}
.clr-segs button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.clr-segs button:disabled{cursor:default}
.clr-list.plan button{grid-template-columns:24px minmax(0,1fr)}
.clr-list.plan .d{display:block;font:400 13.5px/1.35 var(--text);color:var(--ink2)}
`);

  const stage = (w, W, H, label) => { const b = el('div', 'rf-stage'); w.appendChild(b); b.innerHTML = `<svg class="clp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"></svg>`; return b.querySelector('svg'); };
  const keyTap = (svg, sel, go) => svg.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const t = ev.target.closest(sel); if (t) { ev.preventDefault(); go(t); } });
  const refocus = (host, sel) => { const n = host.querySelector(sel); if (n) n.focus({ preventScroll: true }); };
  const head = (x, y, a, cls, r = 8) => { const q = (d) => `${f(x - r * Math.cos(a + d))} ${f(y - r * Math.sin(a + d))}`; return `<path class="${cls}" d="M${f(x)} ${f(y)}L${q(0.5)}L${q(-0.5)}Z"/>`; };

  /* ---------- three kinds of air ---------- */
  const EH = 232, GND = 192;
  const AIRS = [
    { id: 'none', name: 'No greenhouse gases', out: 5, dots: 0, temp: `−18${NB}°C`, lvl: 0.16, say: `All the heat that the ground gives off goes straight out to space. The mean temperature would be about −18${NB}°C, far below freezing.` },
    { id: 'usual', name: 'A natural amount', out: 3, dots: 16, temp: `15${NB}°C`, lvl: 0.62, say: `The gases take in some of the heat and send part of it back down. The mean temperature is about 15${NB}°C, warm enough for liquid water and for life.` },
    { id: 'extra', name: 'Extra, added by people', out: 1, dots: 40, temp: 'higher', lvl: 0.84, say: 'With more gas in the way, more of the heat comes back down. The Earth grows warmer.' },
  ];
  function airArt(a) {
    let g = `<rect class="sky" width="340" height="${EH}"/>` + K.sun(24, 26, 12, 0);
    if (a.dots) g += `<rect x="0" y="66" width="290" height="38" style="fill:var(--ink);opacity:${a.dots > 20 ? 0.09 : 0.045}"/>`;
    for (let i = 0; i < a.dots; i++) g += `<circle class="clr-gas" cx="${f(8 + ((i * 61.8) % 276))}" cy="${f(71 + ((i * 37) % 29))}" r="2.3"/>`;
    // sunlight comes in through any of the three
    [[58, 24, 32], [84, 20, 60]].forEach(([x, y, x2]) => { const A = Math.atan2(GND - 8 - y, x2 - x); g += `<path class="clr-sunl" d="M${x} ${y}L${f(x2 - 6 * Math.cos(A))} ${f(GND - 8 - 6 * Math.sin(A))}"/>` + head(x2, GND - 8, A, 'clr-sunh', 13); });
    // five equal shares of heat leave the ground; some are sent back
    for (let i = 0; i < 5; i++) {
      const x = 108 + i * 38, out = i < a.out;
      if (out) g += `<path class="clr-heat" d="M${x} ${GND - 6}V24"/>` + head(x, 14, -Math.PI / 2, 'clr-heath', 11);
      else g += `<path class="clr-heat" d="M${x} ${GND - 6}V98Q${x} 84 ${x + 8} 84Q${x + 16} 84 ${x + 16} 98V${GND - 14}"/>` + head(x + 16, GND - 6, Math.PI / 2, 'clr-heath', 11);
    }
    g += `<path class="rf-soil" d="M-2 ${GND + 6}Q170 ${GND - 8} 342 ${GND + 6}V${EH + 2}H-2Z"/>`;
    g += K.text(116, 220, 'the ground, warmed by the Sun', 'lab') + K.text(196, 128, 'heat', 'lab') + K.text(34, 128, 'sunlight', 'lab');
    if (a.dots) g += K.text(54, 60, 'greenhouse gases', 'lab');
    const top = 44, bot = 168, y = bot - a.lvl * (bot - top);
    g += `<rect x="290" y="0" width="50" height="${EH}" style="fill:var(--paper)"/><path class="clr-tube" d="M309 ${bot}V${top}a7 7 0 0 1 14 0V${bot}a12 12 0 1 1 -14 0Z"/><path class="clr-merc" d="M312.5 ${f(y)}H319.5V172H312.5Z"/><circle class="clr-merc" cx="316" cy="178" r="8.6"/>`;
    return g + K.text(315, 212, a.temp, 'lab') + K.text(315, 22, 'mean', 'lab2');
  }
  S.widget('airs', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let at = cfg.at || 'none', frozen = false; const seen = new Set([at]);
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, EH, '');
    const pick = el('div', 'rf-segs'); pick.style.width = '100%'; if (!cfg.static) w.appendChild(pick);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    w.appendChild(el('div', 'hs-cap', 'A schematic diagram, not to scale. In fact the gases are spread all through the air.'));
    function paint() {
      const a = AIRS.find((q) => q.id === at);
      svg.innerHTML = airArt(a); svg.setAttribute('aria-label', `Sunlight warms the ground, and the ground gives off heat. ${a.name}: of five arrows of heat, ${a.out} ${a.out === 1 ? 'goes' : 'go'} out to space and ${5 - a.out} come back down. Mean temperature: ${a.temp}.`);
      pick.innerHTML = AIRS.map((q) => `<button type="button" data-a="${q.id}" aria-pressed="${q.id === at}"${frozen ? ' disabled' : ''}>${q.name}</button>`).join('');
      note.textContent = a.say;
    }
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (!b || frozen) return; at = b.dataset.a; seen.add(at); paint(); refocus(pick, `[data-a="${at}"]`); ctx.changed(); });
    paint();
    return {
      ready: () => !goal || seen.size === AIRS.length,
      check: () => ({ ok: true }),
      retry() { frozen = false; paint(); },
      reveal() { AIRS.forEach((q) => seen.add(q.id)); paint(); },
      lock(on) { frozen = !!on; paint(); },
    };
  });

  /* ---------- what follows from what: three chains ---------- */
  const CHAINS = [
    { id: 'soil', first: 'Nothing covers or holds the soil', next: ['Rain washes soil down the hill', 'Mud fills the river, and it floods more'] },
    { id: 'air', first: 'Burnt wood gives off its carbon', next: ['The air holds more carbon dioxide', 'More heat is kept near the ground'] },
    { id: 'life', first: 'Homes at every height are gone', next: ['Fewer kinds of animals are left', 'Fewer seeds are carried to new places'] },
  ];
  const BOXES = [0, 1].flatMap((r) => CHAINS.map((c) => ({ id: `${c.id}${r}`, text: c.next[r], over: r ? c.next[0] : c.first, chain: c.id })));
  const DOWN = '<svg class="clr-down" viewBox="0 0 14 22" aria-hidden="true"><path d="M7 2V19M2.5 14.5L7 19L11.5 14.5"/></svg>';
  S.widget('effects', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let sel = goal ? BOXES[0].id : null, frozen = !!cfg.static;
    const put = {}, bad = new Set();
    if (!goal) BOXES.forEach((b) => { put[b.id] = b.id; });
    const w = el('div', 'gv-w'); host.appendChild(w);
    const flow = el('div', 'clr-flow'); w.appendChild(flow);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const chips = goal ? el('div', 'gv-chips') : null; if (chips) w.appendChild(chips);
    const N = (id) => BOXES.findIndex((b) => b.id === id) + 1, T = (id) => BOXES.find((b) => b.id === id);
    const cell = (id) => goal
      ? `<button type="button" class="clr-box${put[id] ? ' has' : ''}${bad.has(id) ? ' bad' : ''}" data-b="${id}" aria-pressed="${id === sel}"${frozen ? ' disabled' : ''} aria-label="Box ${N(id)}${put[id] ? `: ${T(put[id]).text}` : ', empty'}">${put[id] ? T(put[id]).text : `<i>${N(id)}</i>`}</button>`
      : `<div class="clr-box">${T(id).text}</div>`;
    function paint() {
      flow.innerHTML = `<div class="clr-root">A forest on a hillside is cut down and burnt</div><div class="clr-cols">${CHAINS.map((c) => `<div class="clr-col">${DOWN}<div class="clr-box">${c.first}</div>${DOWN}${cell(`${c.id}0`)}${DOWN}${cell(`${c.id}1`)}</div>`).join('')}</div>`;
      if (chips) chips.innerHTML = BOXES.slice().sort((a, b) => (a.text < b.text ? -1 : 1)).map((b) => `<button type="button" data-l="${b.id}" aria-pressed="${!!sel && put[sel] === b.id}"${frozen ? ' disabled' : ''}>${b.text}</button>`).join('');
      note.textContent = !goal ? 'Read each chain from the top. Each box brings about the one below it.' : sel ? `Box ${N(sel)}. What does the box above it lead to?` : 'All six boxes are filled.';
    }
    flow.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen) return; sel = b.dataset.b; paint(); refocus(flow, `[data-b="${sel}"]`); });
    if (chips) chips.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-l]'); if (!b || frozen) return;
      if (!sel) sel = BOXES[0].id;
      const l = b.dataset.l;
      Object.keys(put).forEach((k) => { if (put[k] === l) delete put[k]; });
      put[sel] = l; bad.delete(sel);
      const nx = BOXES.find((q) => !put[q.id]); sel = nx ? nx.id : null;
      paint(); refocus(chips, `[data-l="${l}"]`); ctx.changed();
    });
    paint();
    return {
      ready: () => !goal || BOXES.every((b) => put[b.id]),
      check() {
        if (!goal) return { ok: true };
        const no = BOXES.filter((b) => put[b.id] !== b.id); no.forEach((b) => bad.add(b.id));
        if (!no.length) { paint(); return { ok: true }; }
        const b = no[0], got = T(put[b.id]); sel = b.id; paint();
        return { ok: false, msg: got.chain === b.chain ? `Box ${N(b.id)}: that belongs in this chain, but does something have to happen before it?` : `Box ${N(b.id)}: the box above says “${b.over}”. Does that bring about “${got.text}”?` };
      },
      retry() { frozen = false; bad.forEach((id) => { delete put[id]; }); bad.clear(); const n = BOXES.find((b) => !put[b.id]); sel = n ? n.id : null; paint(); },
      reveal() { BOXES.forEach((b) => { put[b.id] = b.id; }); bad.clear(); sel = null; paint(); },
      lock(on) { frozen = !!on || !!cfg.static; paint(); },
    };
  });

  /* ---------- a biosphere reserve and its three zones ---------- */
  const ZH = 226;
  const ZONES = [
    { id: 't', name: 'Transition zone', short: 'Transition', def: 'people live and work here, with care', d: 'M20 96Q14 40 74 18Q150 -4 236 14Q318 30 326 104Q332 176 262 204Q170 228 88 210Q26 190 20 96Z', lab: [70, 46], slots: [[52, 82], [52, 132], [92, 184], [176, 206], [286, 82], [286, 150]] },
    { id: 'b', name: 'Buffer zone', short: 'Buffer', def: 'study, teaching and visits that do little harm', d: 'M80 108Q76 62 128 48Q190 34 236 56Q274 78 268 122Q260 164 206 174Q134 184 100 160Q82 142 80 108Z', lab: [174, 60], slots: [[102, 92], [102, 134], [134, 162], [182, 166], [230, 156], [250, 98]] },
    { id: 'c', name: 'Core', short: 'Core', def: 'strictly protected and left alone', d: 'M128 112Q126 82 164 76Q212 72 228 102Q236 134 200 146Q150 152 134 134Q128 124 128 112Z', lab: [180, 95], slots: [[150, 116], [178, 116], [206, 116], [150, 138], [178, 138], [206, 138]] },
  ];
  const PLACE = [
    { t: 'The oldest trees, with nests in them', z: 'c' },
    { t: 'A boardwalk for school visits', z: 'b' },
    { t: 'Homes, a school and a market', z: 't' },
    { t: 'A small hut for scientists', z: 'b' },
    { t: 'Fish ponds and salt farms', z: 't' },
    { t: 'Mudbanks where crocodiles breed', z: 'c' },
  ];
  const ZW = {
    c: 'This cannot stand people coming and going. Which zone keeps them out?',
    b: 'People come here to learn, and then go home. Is that living here, or keeping everyone out?',
    t: 'People live from this every day. In which zone may they do that?',
  };
  S.widget('bizone', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let sel = goal ? 0 : null, frozen = !!cfg.static;
    const put = PLACE.map((q) => (goal ? null : q.z)), bad = new Set();
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, ZH, 'A plan of an imagined biosphere reserve: a core in the middle, a buffer zone round it, and a transition zone round that');
    const defs = el('dl', 'clr-defs', ZONES.slice().reverse().map((z) => `<dt>${z.name}</dt><dd>${z.def}</dd>`).join('')); w.appendChild(defs);
    const ask = goal ? el('div', 'rf-ask') : null; if (ask) { ask.setAttribute('aria-live', 'polite'); w.appendChild(ask); }
    const list = el('ul', 'clr-list'); w.appendChild(list);
    const Z = (id) => ZONES.find((z) => z.id === id);
    function paint() {
      let g = `<rect class="clr-floor" width="340" height="${ZH}"/>`;
      ZONES.forEach((z) => { g += `<g class="clr-tap" data-z="${z.id}" tabindex="${goal && !frozen ? 0 : -1}" role="button" aria-label="${z.name}"><path class="clr-zone ${z.id}" d="${z.d}"/></g>`; });
      g += '<path class="rf-water" d="M186 -4Q172 34 118 66Q60 98 78 150Q92 190 60 232H92Q122 190 104 152Q88 112 134 84Q196 46 208 -4Z" style="opacity:.55;pointer-events:none"/>';
      ZONES.forEach((z) => { g += `<g style="pointer-events:none">${K.text(z.lab[0], z.lab[1], z.short, 'lab')}</g>`; });
      const used = { t: 0, b: 0, c: 0 };
      put.forEach((z, i) => { if (!z) return; const [x, y] = Z(z).slots[used[z]++]; g += `<g style="pointer-events:none"><circle class="clr-chip${bad.has(i) ? ' bad' : i === sel ? ' on' : ''}" cx="${x}" cy="${y}" r="9.5"/><text class="clr-chipt${i === sel && !bad.has(i) ? ' on' : ''}" x="${x}" y="${y + 4}">${i + 1}</text></g>`; });
      svg.innerHTML = g;
      list.innerHTML = PLACE.map((q, i) => `<li><button type="button" data-i="${i}" class="${bad.has(i) ? 'bad' : ''}" aria-pressed="${i === sel}"${frozen || !goal ? ' disabled' : ''}><span class="n">${i + 1}</span><span>${q.t}</span><span class="z">${put[i] ? Z(put[i]).short : ''}</span></button></li>`).join('');
      if (ask) ask.textContent = sel != null ? `Number ${sel + 1}: tap its zone on the plan.` : 'All six are placed.';
    }
    const place = (z) => {
      if (frozen || !goal) return;
      const i = sel == null ? 0 : sel;
      put[i] = z; bad.delete(i);
      const n = put.findIndex((q) => !q); sel = n < 0 ? null : n;
      paint(); refocus(svg, `[data-z="${z}"]`); ctx.changed();
    };
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-z]'); if (t) place(t.dataset.z); });
    keyTap(svg, '[data-z]', (t) => place(t.dataset.z));
    list.addEventListener('click', (ev) => { const b = ev.target.closest('[data-i]'); if (!b || frozen || !goal) return; sel = +b.dataset.i; paint(); refocus(list, `[data-i="${sel}"]`); });
    paint();
    return {
      ready: () => !goal || put.every(Boolean),
      check() {
        if (!goal) return { ok: true };
        const no = PLACE.map((q, i) => i).filter((i) => put[i] !== PLACE[i].z); no.forEach((i) => bad.add(i));
        if (!no.length) { sel = null; paint(); return { ok: true }; }
        sel = no[0]; paint();
        return { ok: false, msg: `Number ${no[0] + 1}, ${PLACE[no[0]].t[0].toLowerCase()}${PLACE[no[0]].t.slice(1)}. ${ZW[PLACE[no[0]].z]}` };
      },
      retry() { frozen = false; bad.forEach((i) => { put[i] = null; }); bad.clear(); const n = put.findIndex((q) => !q); sel = n < 0 ? null : n; paint(); },
      reveal() { PLACE.forEach((q, i) => { put[i] = q.z; }); bad.clear(); sel = null; paint(); },
      lock(on) { frozen = !!on || !!cfg.static; paint(); },
    };
  });

  /* ---------- controlled logging: which trees may go? ---------- */
  const LH = 246, LEAST = 60;
  const BROOK = [[-4, 178], [60, 172], [128, 160], [200, 142], [270, 126], [344, 118]];
  const brookY = (x) => { for (let i = 1; i < BROOK.length; i++) if (x <= BROOK[i][0]) { const a = BROOK[i - 1], b = BROOK[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return BROOK[BROOK.length - 1][1]; };
  const STRIP = 30;
  // x, y: the trunk; d: its width in cm
  const TREES = [
    { x: 36, y: 44, d: 72 }, { x: 92, y: 34, d: 44 }, { x: 150, y: 54, d: 95, nest: true }, { x: 214, y: 32, d: 58 }, { x: 298, y: 48, d: 66 },
    { x: 40, y: 104, d: 38 }, { x: 112, y: 143, d: 81 }, { x: 204, y: 90, d: 52 }, { x: 270, y: 108, d: 77 },
    { x: 42, y: 216, d: 59 }, { x: 122, y: 212, d: 88 }, { x: 212, y: 200, d: 70, nest: true }, { x: 296, y: 206, d: 35 },
  ];
  const nearBrook = (q) => Math.abs(q.y - brookY(q.x)) < STRIP;
  const mayFell = (q) => q.d >= LEAST && !q.nest && !nearBrook(q);
  const crownR = (d) => 9 + d * 0.21;
  S.widget('felling', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let frozen = !!cfg.static, done = false; const cut = new Set();
    if (cfg.static) TREES.forEach((q, i) => { if (mayFell(q)) cut.add(i); });
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, LH, 'A plot of forest seen from above, with 13 trees and a stream');
    w.appendChild(el('ol', 'clr-rules', `<li>Fell no trunk narrower than ${LEAST}${NB}cm.</li><li>Fell nothing inside the strip beside the stream.</li><li>Keep every tree with a nest in it.</li>`));
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    w.appendChild(el('div', 'hs-cap', 'An imagined plot, seen from above. Each number is the width of a trunk in centimetres.'));
    function paint() {
      const line = (dy) => BROOK.map(([x, y]) => `${x} ${y + dy}`).join('L'), back = (dy) => BROOK.slice().reverse().map(([x, y]) => `${x} ${y + dy}`).join('L');
      let g = `<rect class="clr-floor" width="340" height="${LH}"/><path class="clr-strip" d="M${line(-STRIP)}L${back(STRIP)}Z"/><path class="rf-water" d="M${line(-6)}L${back(6)}Z"/>`;
      TREES.forEach((q, i) => {
        const r = crownR(q.d), on = cut.has(i);
        g += `<g class="clr-tap" data-t="${i}" tabindex="${frozen ? -1 : 0}" role="button" aria-pressed="${on}" aria-label="Trunk ${q.d} centimetres wide${q.nest ? ', with a nest' : ''}${nearBrook(q) ? ', beside the stream' : ''}${on ? '. Marked to fell' : ''}"><circle cx="${q.x}" cy="${q.y}" r="23" style="fill:transparent"/><circle class="clr-crown${on ? ' off' : ''}" cx="${q.x}" cy="${q.y}" r="${f(r)}"/>${q.nest ? `<path class="clr-nest" d="M${q.x - 8} ${q.y - 12}q8 9 16 0q-1 -3 -4 -2q-4 -4 -8 0q-3 -1 -4 2Z"/>` : ''}${on ? `<path class="clr-cut" d="M${f(q.x - r * 0.72)} ${f(q.y - r * 0.72)}L${f(q.x + r * 0.72)} ${f(q.y + r * 0.72)}M${f(q.x - r * 0.72)} ${f(q.y + r * 0.72)}L${f(q.x + r * 0.72)} ${f(q.y - r * 0.72)}"/>` : ''}<text class="clr-num${on ? ' cut' : ''}" x="${q.x}" y="${q.y + (q.nest ? 12 : 4.5)}">${q.d}</text></g>`;
      });
      svg.innerHTML = g + K.text(322, 146, 'strip', 'lab2') + `<path class="clr-nest" d="M252 236q8 9 16 0q-1 -3 -4 -2q-4 -4 -8 0q-3 -1 -4 2Z"/>` + K.text(276, 241, 'a nest', 'lab2', 'start');
      const n = cut.size;
      note.textContent = done ? `${n} of the ${TREES.length} trees go. The other ${TREES.length - n} stand, and the younger ones among them will be ready some decades from now.` : n ? `${n} marked to fell. Tap a tree again to take the mark off.` : 'Tap a tree to mark it for felling.';
    }
    const tog = (i) => { if (frozen) return; if (cut.has(i)) cut.delete(i); else cut.add(i); paint(); refocus(svg, `[data-t="${i}"]`); ctx.changed(); };
    svg.addEventListener('click', (ev) => { const t = ev.target.closest('[data-t]'); if (t) tog(+t.dataset.t); });
    keyTap(svg, '[data-t]', (t) => tog(+t.dataset.t));
    if (cfg.static) done = true;
    paint();
    return {
      ready: () => !goal || cut.size > 0,
      check() {
        if (!goal) return { ok: true };
        const no = [...cut].sort((a, b) => a - b).map((i) => TREES[i]).find((q) => !mayFell(q));
        if (no) return { ok: false, msg: `Look at the tree of ${no.d}${NB}cm again. ${no.d < LEAST ? 'Is it wide enough for rule 1?' : no.nest ? 'What does rule 3 say about it?' : 'Where does it stand?'}` };
        const left = TREES.filter((q, i) => mayFell(q) && !cut.has(i)).length;
        if (left) return { ok: false, msg: `Every tree you marked may go. ${left === 1 ? 'One more tree passes' : `${left} more trees pass`} all three rules. Go down the plot and test each one.` };
        done = true; paint(); return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cut.clear(); TREES.forEach((q, i) => { if (mayFell(q)) cut.add(i); }); done = true; paint(); },
      lock(on) { frozen = !!on || !!cfg.static; paint(); },
    };
  });

  /* ---------- a forest plan for 30 years ---------- */
  const PLANS = [
    { id: 'park', name: 'A national park', cost: 2, does: 'keeps 30 squares of old forest safe, from the first year' },
    { id: 'log', name: 'Controlled logging', cost: 1, does: 'outside any park, takes only a few big trees and slows the clearing' },
    { id: 'plant', name: 'Reforestation', cost: 2, does: 'plants 20 bare squares over ten years; the trees take decades to grow' },
    { id: 'teach', name: 'Guided walks and school visits', cost: 1, does: 'changes nothing at first; after ten years people clear less' },
  ];
  const YEARS = [0, 5, 15, 30];
  /** The island's forest, in squares, after y years of the plan `on` (a Set of ids). */
  function planAt(on, y) {
    const rate = on.has('log') ? 0.5 : 2, after = on.has('teach') ? 0.5 : 1;
    const out = on.has('park') ? 30 : 60;
    const gone = Math.min(out, rate * Math.min(y, 10) + rate * after * Math.max(0, y - 10));
    const cleared = Math.round(gone), left = out - cleared;
    const care = on.has('log') ? Math.min(left, y) : 0;
    const young = on.has('plant') ? Math.min(20, 2 * y) : 0;
    const old = 60 - out + left - care;
    return { old, care, young, forest: old + care + young, cleared, wood: on.has('log') || (left > 0), bare: 20 - young + cleared };
  }
  const costOf = (on) => PLANS.reduce((a, q) => a + (on.has(q.id) ? q.cost : 0), 0);
  const GOALS = { forest: 65, old: 25, budget: 5 };
  const passes = (on) => { const r = planAt(on, 30); return { forest: r.forest >= GOALS.forest, old: r.old >= GOALS.old, wood: r.wood }; };
  // The 100 squares: six rows of old forest above, then two of bare land, then two of farms and homes. Clearing works up from the bare land.
  function planArt(on, y) {
    const r = planAt(on, y), Q = 20, X0 = 6, Y0 = 6; let g = '<rect class="sky" width="340" height="212"/>';
    for (let i = 0; i < 100; i++) {
      const row = Math.floor(i / 10), col = i % 10, x = X0 + col * Q, yy = Y0 + row * Q;
      let c = 'farm', young = 0;
      if (row < 6) { const k = (5 - row) * 10 + (row % 2 ? col : 9 - col); c = k < r.cleared ? 'bare' : k < r.cleared + r.care ? 'care' : 'old'; } // k: the order of clearing
      else if (row < 8) { const k = (row - 6) * 10 + col; c = k < r.young ? 'young' : 'bare'; young = k < r.young ? Math.min(1, 0.3 + (y - k / 2) / 32) : 0; }
      g += `<rect class="clr-sq ${c}" x="${x}" y="${yy}" width="${Q}" height="${Q}"/>`;
      if (young) { const h = 14 * young; g += `<path class="clr-tufts" d="M${x + 6} ${yy + 17}V${f(yy + 17 - h)}M${x + 14} ${yy + 17}V${f(yy + 17 - h * 0.86)}"/>`; }
    }
    if (on.has('park')) g += `<rect class="clr-park" x="${X0}" y="${Y0}" width="${10 * Q}" height="${3 * Q}"/>`;
    const key = [['old', 'Old forest', r.old], ['care', 'Logged with care', r.care], ['young', 'Young forest', r.young], ['bare', 'Bare land', r.bare], ['farm', 'Farms, homes', 20]];
    key.forEach(([c, t, n], i) => { const y0 = 22 + i * 36; g += `<rect class="clr-sq ${c}" x="215" y="${y0 - 10}" width="13" height="13"/>` + K.text(233, y0 + 1, t, 'lab', 'start') + `<text class="rf-tick" x="233" y="${y0 + 16}">${n} ${n === 1 ? 'square' : 'squares'}</text>`; });
    if (on.has('park')) g += `<rect class="clr-park" x="215" y="191" width="13" height="13"/>` + K.text(233, 202, 'National park', 'lab', 'start');
    return g;
  }
  S.widget('forestplan', (host, cfg, ctx) => {
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let y = cfg.year == null ? 30 : cfg.year, frozen = !!cfg.static; const on = new Set(cfg.pick || []), seen = new Set();
    const w = el('div', 'gv-w'); host.appendChild(w);
    const svg = stage(w, 340, 212, '');
    const segs = el('div', 'clr-segs'); if (!cfg.static) w.appendChild(segs);
    const goals = el('ul', 'clr-goals'); goals.setAttribute('aria-live', 'polite'); w.appendChild(goals);
    const list = el('ul', 'clr-list plan'); if (!cfg.static) w.appendChild(list);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    w.appendChild(el('div', 'hs-cap', 'A model of an imagined island. The numbers are made up, to compare the strategies.'));
    const WHEN = (v) => (v ? `${v} years` : 'Now');
    function paint() {
      const r = planAt(on, y), p = passes(on), z = planAt(on, 30), cost = costOf(on);
      svg.innerHTML = planArt(on, y); svg.setAttribute('aria-label', `The island ${y ? `after ${y} years` : 'now'}: old forest ${r.old}, logged with care ${r.care}, young forest ${r.young}, bare land ${r.bare}, farms and homes 20, of 100 squares.`);
      segs.innerHTML = YEARS.map((v) => `<button type="button" data-y="${v}" aria-pressed="${v === y}"${frozen ? ' disabled' : ''}>${WHEN(v)}</button>`).join('');
      const row = (ok, t, v) => `<li class="${ok ? 'y' : ''}"><span class="m" aria-hidden="true">${ok ? '✓' : ''}</span><span>${t}</span><span class="v">${v}</span></li>`;
      goals.innerHTML = goal
        ? row(p.forest, `In 30 years, ${GOALS.forest} squares of forest or more`, z.forest) + row(p.old, `Of those, ${GOALS.old} or more never logged`, z.old) + row(p.wood, 'Wood still being sold in year 30', z.wood ? 'yes' : 'no') + row(cost <= GOALS.budget, `Cost, from a budget of ${GOALS.budget}`, cost)
        : [[`Forest of any kind, ${y ? `after ${y} years` : 'now'}`, r.forest], ['Wood being sold', r.wood ? 'yes' : 'no'], ['Cost of the plan', cost]].map(([t, v]) => `<li class="plain"><span>${t}</span><span class="v">${v}</span></li>`).join('');
      list.innerHTML = PLANS.map((q) => `<li><button type="button" data-s="${q.id}" aria-pressed="${on.has(q.id)}"${frozen ? ' disabled' : ''}><span class="n" aria-hidden="true">${on.has(q.id) ? '✓' : ''}</span><span>${q.name}, cost ${q.cost}<span class="d">${q.does[0].toUpperCase()}${q.does.slice(1)}.</span></span></button></li>`).join('');
      note.textContent = !on.size ? 'With no plan, 2 squares are cleared each year.' : goal && !(seen.has(5) && seen.has(30)) ? `Now look at your plan after ${seen.has(5) ? '30 years' : '5 years'}, with the buttons under the island.` : y === 5 && on.has('plant') ? 'After 5 years the new trees are still small. Little else looks different yet.' : `After ${y ? `${y} years` : 'no time at all'}: ${r.forest} squares of forest, ${r.old} of them old and never logged.`;
    }
    const looked = () => { if (on.size) seen.add(y); };
    segs.addEventListener('click', (ev) => { const b = ev.target.closest('[data-y]'); if (!b || frozen) return; y = +b.dataset.y; looked(); paint(); refocus(segs, `[data-y="${y}"]`); ctx.changed(); });
    list.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen) return; const id = b.dataset.s; if (on.has(id)) on.delete(id); else on.add(id); looked(); paint(); refocus(list, `[data-s="${id}"]`); ctx.changed(); });
    paint();
    /** Every plan that meets all the goals within the budget. */
    const best = () => { for (let m = 0; m < 1 << PLANS.length; m++) { const s = new Set(PLANS.filter((q, i) => m & (1 << i)).map((q) => q.id)), p = passes(s); if (p.forest && p.old && p.wood && costOf(s) <= GOALS.budget) return s; } return new Set(); };
    return {
      ready: () => !goal || (on.size > 0 && seen.has(5) && seen.has(30)),
      check() {
        if (!goal) return { ok: true };
        const p = passes(on), z = planAt(on, 30);
        if (costOf(on) > GOALS.budget) return { ok: false, msg: `That costs ${costOf(on)}, and there are only ${GOALS.budget} to spend. Which strategy adds least to these three goals?` };
        if (!p.old) return { ok: false, msg: `Only ${z.old} squares are left that were never logged. Which strategy keeps the oldest forest safe?` };
        if (!p.wood) return { ok: false, msg: 'There is no wood to sell in year 30. Which strategy lets people go on cutting a few trees each year?' };
        if (!p.forest) return { ok: false, msg: `There are ${z.forest} squares of forest in year 30, and the goal is ${GOALS.forest}. Some land is already bare. What could be done with it?` };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { on.clear(); best().forEach((id) => on.add(id)); y = 30; [5, 30].forEach((v) => seen.add(v)); paint(); },
      lock(x) { frozen = !!x || !!cfg.static; paint(); },
    };
  });

  S.clearing = { AIRS, airArt, EH, CHAINS, BOXES, ZONES, PLACE, TREES, mayFell, PLANS, planAt, planArt, costOf, passes, GOALS };
})();
