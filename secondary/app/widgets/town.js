/* =========================================================
   Secondary Studio: more interactives for History, Unit 2, A port city
   under the British (Lower Secondary): life in the town
   spread    how cholera went round a town of the 19th century: a ship,
             sick people, the river and wells, food and drink; choose
             measures and see which arrow each one cuts, if any
   street    Telok Ayer Street from the sea in 1824, 1830, 1842 and
             1885: tap a place of worship to read who built it and why,
             and watch the bay being filled
   Each follows the contract in AUTHORING.md. Class prefix: tn-
   The facts behind every label are cited in the topic file that uses
   them (topics/h-port.js). Drawn with Studio.clipKit.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;

  S.css('town', `
.tn-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.tn-w>*{min-width:0}
.tn-stage{width:100%;border-radius:10px;overflow:hidden;border:1.5px solid var(--line2);background:var(--paper)}
.tn-svg .way{fill:none;stroke:var(--shu);stroke-width:3;stroke-linecap:round;stroke-dasharray:1 9;animation:tnflow 1.1s linear infinite}
.tn-svg .way.off{stroke:var(--line2);stroke-width:2;stroke-dasharray:none;animation:none}
.tn-svg .way.done{stroke-dasharray:1 9;animation:none;opacity:.45}
.tn-svg .tip{fill:var(--shu)}
.tn-svg .tip.off{fill:var(--line2)}
.tn-svg .bar{stroke:var(--subj);stroke-width:5;stroke-linecap:round}
.tn-svg .new{fill:var(--bg2);stroke:var(--line2);stroke-width:1.2}
.tn-svg .hot{cursor:pointer}
.tn-svg .ring{fill:none;stroke:var(--subj);stroke-width:2;stroke-dasharray:3 4}
@keyframes tnflow{to{stroke-dashoffset:-10}}
@media (prefers-reduced-motion:reduce){.tn-svg .way{animation:none}}
.tn-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.tn-opt{appearance:none;display:grid;gap:2px;align-content:start;text-align:left;min-height:62px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:600 15px/1.3 var(--text);color:var(--ink);cursor:pointer}
.tn-opt span{font:400 13px/1.35 var(--text);color:var(--ink2)}
.tn-opt[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.tn-opt:disabled{cursor:default}
.tn-note{font:500 15px/1.5 var(--text);color:var(--ink2);text-align:center;min-height:45px;max-width:520px}
.tn-card{width:100%;border:1.5px solid var(--line2);border-radius:12px;padding:12px 14px;display:grid;gap:6px;min-height:150px;align-content:start}
.tn-card h4{margin:0;font:600 17px/1.3 var(--display)}
.tn-card dl{margin:0;display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 8px;font-size:15px;line-height:1.45}
.tn-card dt{font-weight:600;color:var(--ink2)}
.tn-card dd{margin:0}
.tn-card p{margin:0;font-size:15px;line-height:1.45;color:var(--ink2)}
.tn-years button{padding:0 12px}
.tn-pick button:disabled{opacity:.45;cursor:default}
`);

  /* ---------- spread: how cholera goes round a town ---------- */
  // Three arrows make the circle (people to river, river to food and drink, food and drink to people); a fourth comes in by ship.
  const WAYS = {
    in: { d: 'M98 50C116 39 138 38 158 48', tip: [165, 51, 24], cut: [128, 41, 90] },
    waste: { d: 'M232 52C268 56 290 78 293 108', tip: [293.5, 116, 86], cut: [274, 71, 128] },
    drink: { d: 'M256 166C226 186 188 188 156 176', tip: [148, 172, 202], cut: [208, 183, 92] },
    ill: { d: 'M108 128C108 100 132 78 160 70', tip: [168, 67, -20], cut: [122, 95, 35] },
  };
  const MEASURES = [
    { id: 'ship', cuts: 'in', name: 'Hold ships with sickness aboard', sub: 'quarantine, ordered in 1868' },
    { id: 'sewer', cuts: 'waste', name: 'Carry waste away in sewers', sub: 'none here as late as 1889' },
    { id: 'pipe', cuts: 'drink', name: 'Bring clean water in pipes', sub: 'from the new reservoir, 1877' },
    { id: 'smell', cuts: null, name: 'Keep away from bad smells', sub: 'common advice at the time' },
  ];
  const LOOP = ['waste', 'drink', 'ill'];
  /** What happens to a town, given the measures taken and whether the ship has landed: exported for the tests. */
  function spreadOf(on, landed) {
    const kept = !landed && on.includes('ship'), cut = LOOP.filter((k) => on.some((m) => (MEASURES.find((q) => q.id === m) || {}).cuts === k));
    return { kept, cut, round: !kept && !cut.length };
  }
  S.spreadOf = spreadOf;
  function spreadSay(on, landed) {
    const r = spreadOf(on, landed);
    if (r.kept) return 'The sick are nursed away from the town. This ship brings no cholera ashore, unless someone carries it without knowing.';
    if (r.cut.length === 2) return 'The circle is cut in two places. Even if one measure fails somewhere, the other still holds.';
    if (r.cut[0] === 'waste') return 'Waste no longer reaches the river and wells, so the water stays clean. The circle is cut.';
    if (r.cut[0] === 'drink') return 'People drink clean water from far away. The river is still foul, but it is not in their cups. The circle is cut.';
    if (on.includes('smell') && on.includes('ship')) return 'The next ship is held and the air is sweeter. The sickness still goes round, in the water.';
    if (on.includes('smell')) return 'The air is sweeter. The water is as foul as before, and the sickness still goes round.';
    if (on.includes('ship')) return 'The next ship is held. This one has landed, and its sickness is already in the town.';
    return 'Each sick person’s waste fouls the water, and the water makes others sick. Round it goes.';
  }
  // cfg: mode: 'explore' | 'stop' (find the two measures that still cut the circle once the ship has landed), landed, on [measure ids], static.
  S.widget('spread', (host, cfg, ctx) => {
    const K = S.clipKit, mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let on = (cfg.on || []).slice(), landed = mode === 'stop' ? true : cfg.landed !== false, done = false;
    const w = el('div', 'tn-w'); host.appendChild(w);
    const when = el('div', 'hs-pick'), stage = el('div', 'tn-stage'), nt = el('div', 'tn-note'), opts = el('div', 'tn-opts');
    nt.setAttribute('aria-live', 'polite');
    if (mode === 'explore') w.appendChild(when);
    w.appendChild(stage); w.appendChild(nt);
    if (mode !== 'show') w.appendChild(opts);
    w.appendChild(el('div', 'hs-cap', 'A diagram of how cholera spreads, not a map.'));
    const way = (k, r) => {
      const W = WAYS[k], cutBy = MEASURES.find((m) => m.cuts === k && on.includes(m.id));
      const gone = k === 'in' ? (r.kept ? 'off' : landed ? 'done' : '') : r.round ? '' : 'off';
      const bar = cutBy ? `<path class="bar" d="M-9 0H9" transform="translate(${W.cut[0]} ${W.cut[1]}) rotate(${W.cut[2]})"/>` : '';
      return `<path class="way ${gone}" d="${W.d}"/><path class="tip ${gone === 'off' ? 'off' : ''}" d="M-5 -6L6 0L-5 6Z" transform="translate(${W.tip[0]} ${W.tip[1]}) rotate(${W.tip[2]})"${gone === 'done' ? ' opacity=".45"' : ''}/>${bar}`;
    };
    function draw() {
      const r = spreadOf(on, landed), ill = r.round;
      let g = K.bg(212, null) + '<rect class="sea" x="0" y="58" width="104" height="22"/>';
      // the ship
      g += '<g transform="translate(54 64) scale(.72)"><path class="pap" d="M-40 -11H42L34 1Q0 7 -34 1Z"/><rect class="pap" x="-16" y="-20" width="34" height="9"/><rect class="sub" x="-3" y="-36" width="9" height="16"/><path class="ink" d="M-26 -11V-36M28 -11V-36"/></g>' + K.text(56, 96, landed ? 'A ship has landed' : 'A ship comes in', 'lab', 'middle');
      // the people of the town
      for (let i = 0; i < 4; i++) g += K.person(176 + i * 15, 68 + (i % 2) * 2, 0.95, { bow: ill && i !== 3, robe: i % 2 ? true : false });
      g += K.text(200, 88, ill ? 'People fall sick' : 'People stay well', 'lab');
      // the river and a well
      g += '<path class="sea" d="M250 150Q272 140 292 148T336 144V170Q314 176 292 170T250 172Z"/><path class="wv" d="M262 158q4 -3 8 0t8 0M302 156q4 -3 8 0t8 0"/><path class="pap" d="M284 143V130H304V143Z"/><path class="ink" d="M286 130V119M302 130V119M282 119H306M294 119V127"/>' + K.text(290, 190, 'River and wells', 'lab');
      // food and drink
      g += '<path class="pap" d="M84 156H122Q120 172 103 172Q86 172 84 156Z"/><path class="thin" d="M88 154q3 -7 8 -4q4 -6 9 -1q6 -5 9 5"/><path class="pap" d="M128 152H144L141 172H131Z"/><path class="thin" d="M129.5 158H142.5"/>' + K.text(112, 190, 'Food and drink', 'lab');
      g += way('in', r) + LOOP.map((k) => way(k, r)).join('');
      const taken = MEASURES.filter((m) => on.includes(m.id)).map((m) => m.name.toLowerCase());
      stage.innerHTML = `<svg class="clp-svg tn-svg" viewBox="0 0 340 204" role="img" aria-label="How cholera goes round a town: from sick people to the river and wells, to food and drink, and back to people. ${taken.length ? `Measures taken: ${taken.join('; ')}. ` : ''}${r.kept ? 'The sickness does not come ashore.' : r.round ? 'The sickness goes round.' : 'The circle is cut.'}">${g}</svg>`;
    }
    function paint() {
      draw();
      nt.textContent = spreadSay(on, landed);
      when.innerHTML = [[0, 'Before the ship lands'], [1, 'After it has landed']].map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${landed === !!v}">${t}</button>`).join('');
      opts.innerHTML = MEASURES.map((m) => `<button type="button" class="tn-opt" data-m="${m.id}" aria-pressed="${on.includes(m.id)}"${done ? ' disabled' : ''}>${m.name}<span>${m.sub}</span></button>`).join('');
    }
    when.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-v]'); if (!b) return;
      landed = b.dataset.v === '1'; paint(); ctx.changed();
      const nb = when.querySelector(`[data-v="${landed ? 1 : 0}"]`); if (nb) nb.focus({ preventScroll: true });
    });
    opts.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-m]'); if (!b || done) return;
      const id = b.dataset.m; on = on.includes(id) ? on.filter((q) => q !== id) : on.concat(id);
      paint(); ctx.changed();
      const nb = opts.querySelector(`[data-m="${id}"]`); if (nb) nb.focus({ preventScroll: true });
    });
    paint();
    return {
      ready: () => mode !== 'stop' || on.length > 0,
      check() {
        if (mode !== 'stop') return { ok: true };
        if (on.includes('smell')) return { ok: false, msg: 'Take away the smell, and what is left in the water? One of your measures cuts no arrow.' };
        if (on.includes('ship')) return { ok: false, msg: 'Holding ships helps before one lands. This ship has landed, so which arrows are still at work?' };
        if (on.length < 2) return { ok: false, msg: 'That does cut the circle. One other measure would cut it in a second place.' };
        return { ok: true };
      },
      retry() { done = false; paint(); },
      reveal() { if (mode === 'stop') on = ['sewer', 'pipe']; done = true; paint(); },
      lock(v) { if (mode === 'stop') { done = !!v; paint(); } },
    };
  });

  /* ---------- street: Telok Ayer Street and its bay ---------- */
  // Seen from the sea, in the order of the street (left is the south end); the spaces between are not to scale.
  const G = 108; // the ground line
  const temple = (x, s, big) => `<g transform="translate(${x} ${G}) scale(${s})"><path class="pap" d="M-34 0V-25H34V0Z"/><path class="ink" d="M-22 0V-25M-8 0V-25M8 0V-25M22 0V-25"/><rect class="dark" x="-7" y="-19" width="14" height="19" opacity=".35"/><path class="sub" d="M-41 -24Q-20 -28 0 -28Q20 -28 41 -24L46 -36Q24 -38 0 -38Q-24 -38 -46 -36Z"/>${big ? '<path class="pap" d="M-18 -38V-44H18V-38Z"/><path class="sub" d="M-24 -43Q-12 -46 0 -46Q12 -46 24 -43L29 -55Q14 -56 0 -56Q-14 -56 -29 -55Z"/>' : ''}</g>`;
  const minaret = (x, h, w) => { let g = `<rect class="pap" x="${x - w / 2}" y="${-h}" width="${w}" height="${h}"/>`; for (let y = 8; y < h - 3; y += 8) g += `<path class="thin" d="M${x - w / 2} ${-y}h${w}"/>`; return `${g}<path class="subs" d="M${x - w / 2 - 0.5} ${-h}Q${x - w / 2 - 2} ${-h - 7} ${x} ${-h - 11}Q${x + w / 2 + 2} ${-h - 7} ${x + w / 2 + 0.5} ${-h}Z"/><path class="ink" d="M${x} ${-h - 11}v-4"/>`; };
  const arches = (xs, w, h) => xs.map((x) => `<path class="dark" d="M${x - w / 2} 0V${-h}Q${x} ${-h - w * 0.8} ${x + w / 2} ${-h}V0Z" opacity=".35"/>`).join('');
  const DRAW = {
    abrar: (y) => (y < 1885 ? `<g transform="translate(44 ${G})"><path class="pap" d="M-17 0V-18H17V0Z"/><path class="thin" d="M-17 -6H17M-17 -12H17M-10 0V-18M10 0V-18"/><rect class="dark" x="-5" y="-13" width="10" height="13" opacity=".35"/><path class="subs" d="M-24 -17L0 -33L24 -17Z"/></g>`
      : `<g transform="translate(44 ${G})"><rect class="pap" x="-20" y="-27" width="40" height="27"/><path class="thin" d="M-20 -21H20"/>${arches([-11, 0, 11], 7, 11)}${minaret(-23, 40, 8)}${minaret(23, 40, 8)}</g>`),
    thk: (y) => (y < 1842 ? temple(132, 0.55) : temple(132, 0.95, true)),
    nagore: () => `<g transform="translate(217 ${G})"><rect class="pap" x="-26" y="-30" width="52" height="30"/><path class="thin" d="M-26 -23H26"/>${arches([-14, 0, 14], 8, 13)}<path class="pap" d="M-26 -30V-37H26V-30"/><path class="thin" d="M-18 -30V-37M-9 -30V-37M0 -30V-37M9 -30V-37M18 -30V-37"/>${minaret(-29, 44, 7)}${minaret(29, 44, 7)}</g>`,
    ftc: () => temple(299, 0.62),
  };
  const PLACES = {
    abrar: { x: 44, from: 1830, name: 'Al Abrar Mosque', l: ['Al Abrar', 'Mosque'], who: 'Chulias: Tamil Muslims from south India, many of them traders.', when: 'From 1827, as a hut of wood and mud. It was rebuilt in brick between 1850 and 1855.', why: 'A place to pray together, near where they landed and worked. An Indian Muslim merchant gave the land.' },
    thk: { x: 132, from: 1824, name: 'Thian Hock Keng', l: ['Thian Hock', 'Keng'], who: 'Hokkien people from Fujian, in south China.', when: 'A small prayer house from about 1821. The great temple was built from 1839 to 1842.', why: 'To thank Mazu, goddess of the sea, for a safe crossing. Tan Tock Seng gave the most, 3,074 Spanish dollars.' },
    nagore: { x: 217, from: 1830, name: 'Nagore Dargah', l: ['Nagore', 'Dargah'], who: 'Chulias again, from the coast of south India.', when: 'Between 1828 and 1830.', why: 'To honour Shahul Hamid, a holy man buried at Nagore, a port on the coast they had left.' },
    ftc: { x: 299, from: 1824, name: 'Fuk Tak Chi', l: ['Fuk Tak', 'Chi'], who: 'Cantonese and Hakka people from Guangdong, in south China.', when: 'A simple shrine by 1824, rebuilt in brick in 1825.', why: 'To thank Tua Pek Kong for a safe crossing. It also looked after burial grounds for its people.' },
  };
  const PIDS = ['abrar', 'thk', 'nagore', 'ftc'], YEARS = [1824, 1830, 1842, 1885];
  const YSAY = {
    1824: 'Two small shrines face the water. New arrivals land on the beach in front of them.',
    1830: 'Two Muslim places of worship now stand on the same shore, built by people from south India.',
    1842: 'The prayer house has become a great temple. The bay still comes up to the street.',
    1885: 'The bay in front has been filled in with earth from nearby hills, between 1878 and 1885. New streets cover it, and the sea is now some way off.',
  };
  // cfg: mode: 'explore' | 'tour' (ready once all four places have been opened), year (1824, 1830, 1842 or 1885), on (a place id), static.
  S.widget('street', (host, cfg, ctx) => {
    const K = S.clipKit, mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let year = cfg.year || 1824, sel = cfg.on || null;
    const seen = new Set(sel ? [sel] : []);
    const w = el('div', 'tn-w'); host.appendChild(w);
    const years = el('div', 'hs-pick tn-years'), stage = el('div', 'tn-stage'), nt = el('div', 'tn-note'), pick = el('div', 'hs-pick tn-pick'), card = el('div', 'tn-card'), cap = el('div', 'hs-cap');
    nt.setAttribute('aria-live', 'polite'); card.setAttribute('aria-live', 'polite');
    if (mode !== 'show') w.appendChild(years);
    w.appendChild(stage); w.appendChild(nt);
    if (mode !== 'show') { w.appendChild(pick); w.appendChild(card); }
    w.appendChild(cap);
    const there = (k) => PLACES[k].from <= year;
    function draw() {
      let g = K.bg(178, null) + `<path class="land" d="M-2 ${G}H342V${G + 14}H-2Z"/>`;
      if (year === 1885) {
        g += `<rect class="new" x="-2" y="${G + 14}" width="344" height="42"/>`;
        [G + 21, G + 31, G + 41, G + 50].forEach((y) => { g += `<path class="gl" d="M0 ${y}H340"/>`; });
        g += K.text(170, G + 38, 'new land, new streets', 'lab2') + `<rect class="sea" y="${G + 56}" width="340" height="16"/>` + '<path class="wv" d="M40 172q3.5 -2.6 7 0t7 0M150 173q3.5 -2.6 7 0t7 0M262 172q3.5 -2.6 7 0t7 0"/>';
      } else {
        g += `<rect class="sea" y="${G + 14}" width="340" height="60"/><path class="wv" d="M16 142q3.5 -2.6 7 0t7 0M128 136q3.5 -2.6 7 0t7 0M196 158q3.5 -2.6 7 0t7 0M300 146q3.5 -2.6 7 0t7 0M92 168q3.5 -2.6 7 0t7 0"/>`;
        g += K.junk(256, 158, 0.72, -1) + K.boat(62, 156, 0.95, 1, { crew: 3 }) + [78, 256, 264].map((x, i) => K.person(x, G + 11, 0.62, { step: i })).join('');
      }
      if (!there('abrar')) g += K.tree(40, G, 0.8) + K.tree(66, G, 0.6);
      if (!there('nagore')) g += K.tree(214, G, 0.85);
      PIDS.forEach((k) => {
        if (!there(k)) return;
        const P = PLACES[k];
        g += `<g class="hot" data-k="${k}">${DRAW[k](year)}<rect x="${P.x - 38}" y="14" width="76" height="98" fill="transparent"/>${k === sel ? `<ellipse class="ring" cx="${P.x}" cy="${G + 4}" rx="37" ry="7"/>` : ''}`
          + P.l.map((t, i) => K.text(P.x, 17 + i * 15, t, k === sel ? 'lab k' : 'lab')).join('') + '</g>';
      });
      stage.innerHTML = `<svg class="clp-svg tn-svg" viewBox="0 0 340 178" role="img" aria-label="Telok Ayer Street in ${year}, seen from the sea: ${PIDS.filter(there).map((k) => PLACES[k].name).join(', ')}. ${YSAY[year]}">${g}</svg>`;
    }
    function paint() {
      draw();
      years.innerHTML = YEARS.map((y) => `<button type="button" data-y="${y}" aria-pressed="${y === year}">${y}</button>`).join('');
      pick.innerHTML = PIDS.map((k) => `<button type="button" data-k="${k}" aria-pressed="${k === sel}"${there(k) ? '' : ' disabled'}>${PLACES[k].name}</button>`).join('');
      nt.textContent = YSAY[year];
      const P = sel && PLACES[sel];
      card.innerHTML = P ? `<h4>${P.name}</h4><dl><dt>Who</dt><dd>${P.who}</dd><dt>When</dt><dd>${P.when}</dd><dt>Why</dt><dd>${P.why}</dd></dl>` : '<h4>Who built these?</h4><p>Tap a place in the picture, or its name. Two of the four are not there yet in 1824.</p>';
      cap.textContent = mode === 'tour' && seen.size < PIDS.length ? `${seen.size} of ${PIDS.length} places opened` : 'Seen from the sea. A drawing, not to scale.';
    }
    const choose = (k) => {
      if (mode === 'show' || !PLACES[k] || !there(k)) return;
      sel = k; seen.add(k); paint(); ctx.changed();
      const nb = pick.querySelector(`[data-k="${k}"]`); if (nb) nb.focus({ preventScroll: true });
    };
    years.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-y]'); if (!b) return;
      year = +b.dataset.y; if (sel && !there(sel)) sel = null;
      paint(); ctx.changed();
      const nb = years.querySelector(`[data-y="${year}"]`); if (nb) nb.focus({ preventScroll: true });
    });
    stage.addEventListener('click', (ev) => { const h = ev.target.closest('[data-k]'); if (h) choose(h.dataset.k); });
    pick.addEventListener('click', (ev) => { const h = ev.target.closest('[data-k]'); if (h) choose(h.dataset.k); });
    paint();
    return {
      ready: () => mode !== 'tour' || seen.size === PIDS.length,
      check: () => ({ ok: true }),
      reveal() { PIDS.forEach((k) => seen.add(k)); year = year === 1885 ? 1885 : 1842; paint(); },
    };
  });
})();
