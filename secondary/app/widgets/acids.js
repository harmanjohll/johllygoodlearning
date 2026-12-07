/* =========================================================
   Secondary Studio · widgets/acids.js
   How acids react (Lower Secondary Science topic 11).
   neutralise: sodium hydroxide from a burette into acid with
               Universal Indicator, until it is neutral; then
               a little evaporated to show the salt.
   acidmix:    a solid dropped into dilute hydrochloric acid,
               and the gas tested with a lighted splint or
               limewater.
   Loads after change.js (Studio.INDICATORS) and forces.js
   (Studio.fc). The neutralisation follows a real strong acid and
   strong alkali, so the colour changes in one drop at the end.
   The gas tests are Sec 3 and 4 qualitative analysis; here they
   only name the gas, as Lower Secondary practical books do.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, cap, stageOf } = S.fc;
  const { UI, strength } = S.INDICATORS;
  const label = (x, y, t, anchor = 'middle') => `<text class="halo" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const flame = (x, y, s = 1) => `<path d="M${x} ${f(y - 22 * s)}C${f(x + 9 * s)} ${f(y - 10 * s)} ${f(x + 7 * s)} ${y} ${x} ${y}C${f(x - 7 * s)} ${y} ${f(x - 9 * s)} ${f(y - 10 * s)} ${x} ${f(y - 22 * s)}Z" style="fill:#e2602a;stroke:none"/><path d="M${x} ${f(y - 12 * s)}C${f(x + 4 * s)} ${f(y - 6 * s)} ${f(x + 3.5 * s)} ${f(y - 1)} ${x} ${f(y - 1)}C${f(x - 3.5 * s)} ${f(y - 1)} ${f(x - 4 * s)} ${f(y - 6 * s)} ${x} ${f(y - 12 * s)}Z" style="fill:#f3c34a;stroke:none"/>`;

  S.css('acids', `
.fc-svg .acburette{fill:color-mix(in srgb,var(--physics) 5%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.fc-svg .actile{fill:#fbfaf6;stroke:var(--line2);stroke-width:1}
.fc-svg .actick{stroke:var(--ink3);stroke-width:1}
.fc-svg .acsplint{stroke:#a07a4a;stroke-width:4;stroke-linecap:round}
.fc-svg .acsmoke{fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-linecap:round;stroke-dasharray:2 3}
.fc-svg .acpop{fill:#fff3c8;stroke:#e2602a;stroke-width:1.4;stroke-linejoin:round}
.fc-svg .acbung{fill:color-mix(in srgb,var(--ink) 60%,var(--paper));stroke:var(--ink);stroke-width:1}
.fc-svg .acpipe{fill:none;stroke:var(--ink2);stroke-width:4.5;stroke-linejoin:round;stroke-linecap:round}
.fc-svg .acpipein{fill:none;stroke:var(--paper);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.fc-svg text.acnum{font:500 10.5px var(--mono);fill:var(--ink3)}
`);

  /* ---------- neutralise: alkali into acid, a drop at a time near the end ---------- */
  const DROP = 0.05, EQ = 367; // 367 drops = 18.35 cm³ of alkali neutralises the 20.0 cm³ of acid
  /** The colour number Universal Indicator shows after a given number of drops (a strong acid and a strong alkali). */
  function uiAt(drops) {
    if (drops === EQ) return 7;
    const V = 20 + drops * DROP, c = (Math.abs(EQ - drops) * DROP * 0.1) / V;
    const ph = drops < EQ ? -Math.log10(c) : 14 + Math.log10(c);
    return Math.max(1, Math.min(13, Math.round(ph)));
  }
  const cm3 = (drops) => (drops * DROP).toFixed(2);
  S.neutralAt = uiAt;

  S.widget('neutralise', (host, cfg, ctx) => {
    const W = 340, H = 224, fixed = !!cfg.static, MAX = 800;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const start = () => (cfg.added == null ? 0 : cfg.added === 'end' ? EQ : Math.round(cfg.added / DROP));
    let drops = start(), evap = !!cfg.evaporated && start() === EQ, frozen = fixed, last = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A burette over a flask of acid');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-chips'); w.appendChild(btns);
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        if (b.dataset.add) { drops = Math.min(MAX, drops + +b.dataset.add); last = b.dataset.add; }
        else if (b.dataset.ev != null) { evap = true; last = 'ev'; }
        else if (b.dataset.r != null) { drops = 0; evap = false; last = ''; }
        paint(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function art() {
      const p = uiAt(drops), col = UI[p][1], by = 214, bx = 236;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      // the stand and the burette, 0 cm³ at the top, 50 cm³ at the bottom
      const t0 = 10, t1 = 112, per = (t1 - t0 - 8) / 50;
      h += `<rect class="metal" x="292" y="10" width="6" height="${by - 14}" rx="2"/><rect class="metal" x="276" y="${by - 6}" width="44" height="6" rx="2"/><rect class="metal" x="${bx + 8}" y="56" width="${292 - bx - 8}" height="5" rx="2"/>`;
      h += `<rect class="acburette" x="${bx - 7}" y="${t0}" width="14" height="${t1 - t0}" rx="2"/>`;
      const lvl = t0 + 4 + Math.min(50, drops * DROP) * per;
      h += `<rect class="chwater" x="${bx - 5.5}" y="${f(lvl)}" width="11" height="${f(t1 - 1.5 - lvl)}"/>`;
      for (let v = 0; v <= 50; v += 5) { const y = t0 + 4 + v * per; h += `<line class="actick" x1="${bx - 7}" y1="${f(y)}" x2="${bx - (v % 10 ? 3 : 1)}" y2="${f(y)}"/>`; if (v % 10 === 0) h += `<text class="acnum" x="${bx - 10}" y="${f(y + 3.5)}" text-anchor="end">${v}</text>`; }
      h += `<path class="chline" d="M${bx - 3} ${t1}V${t1 + 8}H${bx + 3}V${t1}"/><rect class="metal" x="${bx - 9}" y="${t1 + 2}" width="18" height="5" rx="1.5"/><path class="chline" d="M${bx - 1.5} ${t1 + 8}V${t1 + 18}H${bx + 1.5}V${t1 + 8}"/>`;
      if (!evap) h += `<circle cx="${bx}" cy="${t1 + 21}" r="1.8" class="chwater" style="stroke:var(--ink3);stroke-width:.6"/>`;
      // the flask on a white tile
      const top = 138, pan = by - 4, nw = 9, bw = 44, vol = 20 + drops * DROP;
      h += `<rect class="actile" x="${bx - 56}" y="${pan}" width="112" height="4" rx="1"/>`;
      h += `<path class="chglass" d="M${bx - nw} ${top}V${top + 18}L${bx - bw} ${pan - 4}Q${bx - bw} ${pan} ${bx - bw + 4} ${pan}H${bx + bw - 4}Q${bx + bw} ${pan} ${bx + bw} ${pan - 4}L${bx + nw} ${top + 18}V${top}"/>`;
      const lv = pan - 12 - Math.min(1, (vol - 20) / 40) * 24, slope = (bw - nw) / (pan - 4 - top - 18), xl = bx - nw - (lv - top - 18) * slope;
      h += `<path d="M${f(xl)} ${f(lv)}H${f(2 * bx - xl)}L${bx + bw - 1.5} ${pan - 4}Q${bx + bw - 1.5} ${pan - 1.5} ${bx + bw - 5} ${pan - 1.5}H${bx - bw + 5}Q${bx - bw + 1.5} ${pan - 1.5} ${bx - bw + 1.5} ${pan - 4}Z" style="fill:${col};stroke:none;opacity:.9"/>`;
      if (!evap) {
        h += label(bx - 34, 30, 'dilute sodium', 'end') + label(bx - 34, 44, 'hydroxide', 'end');
        h += label(bx - 52, 172, 'dilute hydrochloric acid', 'end') + label(bx - 52, 186, 'and Universal Indicator', 'end');
      } else {
        // an evaporating dish of the neutral solution, dried, beside the flask
        const dx = 84, dy = by - 26;
        h += `<rect class="metal" x="${dx - 34}" y="${dy + 10}" width="68" height="4" rx="1.5"/><path class="chline" d="M${dx - 28} ${dy + 14}L${dx - 34} ${by}M${dx + 28} ${dy + 14}L${dx + 34} ${by}"/>`;
        h += `<path class="chglass" d="M${dx - 30} ${dy - 4}Q${dx} ${dy + 18} ${dx + 30} ${dy - 4}" style="fill:color-mix(in srgb,var(--ink) 5%,var(--paper))"/>`;
        for (let i = 0; i < 9; i++) { const xx = dx - 16 + (i % 5) * 8 + (i > 4 ? 4 : 0), yy = dy + (i > 4 ? 0 : 4); h += `<rect class="chxtal" x="${xx - 2.5}" y="${yy - 2.5}" width="5" height="5" transform="rotate(${(i * 29) % 90} ${xx} ${yy})"/>`; }
        h += label(dx, dy - 22, 'white crystals');
      }
      return h;
    }
    function paint() {
      const p = uiAt(drops), colour = UI[p][0];
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', `A burette of dilute sodium hydroxide over a flask of dilute hydrochloric acid with Universal Indicator. ${cm3(drops)} cubic centimetres added; the flask is ${colour}, ${strength(p)}.${evap ? ' A little of the solution has been evaporated in a dish, leaving white crystals.' : ''}`);
      read.innerHTML = rows([['Sodium hydroxide added', `${cm3(drops)} cm³`], ['Universal Indicator', `${colour}: ${strength(p)}`, true]]);
      if (btns) {
        const full = drops >= MAX;
        btns.innerHTML = evap ? '<button class="fc-chip" type="button" data-r>Start again</button>'
          : `<button class="fc-chip" type="button" data-add="100"${full ? ' disabled' : ''}>Add 5 cm³</button><button class="fc-chip" type="button" data-add="20"${full ? ' disabled' : ''}>Add 1 cm³</button><button class="fc-chip" type="button" data-add="1"${full ? ' disabled' : ''}>Add one drop</button>${drops === EQ ? '<button class="fc-chip" type="button" data-ev>Evaporate a little</button>' : ''}${drops ? '<button class="fc-chip" type="button" data-r>Start again</button>' : ''}`;
        if (frozen) btns.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      }
      note.classList.remove('bad');
      const C = cap(colour);
      if (evap) note.textContent = 'Evaporated, the neutral solution leaves white crystals of sodium chloride: common salt. The rest was water.';
      else if (!drops) note.textContent = fixed ? `${C}: the acid on its own.` : 'The flask holds 20.0 cm³ of dilute hydrochloric acid with a few drops of Universal Indicator. Add the alkali and watch the colour.';
      else if (drops === EQ) note.textContent = `${C}: neutral. The acid and the alkali have reacted completely, and the flask now holds a salt dissolved in water.`;
      else if (drops > EQ) note.textContent = `${C}: ${strength(p)}. There is now more alkali than the acid can react with.${fixed ? '' : ' Start again, and add one drop at a time near the end.'}`;
      else if (p >= 3) note.textContent = `${C}: still acidic, but close now.${fixed ? '' : ' Near the end, add one drop at a time.'}`;
      else note.textContent = `${C}: ${strength(p)}. The alkali reacts with the acid as it goes in, but there is still plenty of acid.`;
    }
    paint();
    return {
      ready: () => !goal || drops > 0,
      check() {
        if (!goal) return { ok: true };
        const p = uiAt(drops), colour = UI[p][0];
        if (drops < EQ) return { ok: false, msg: `It is still ${colour}, so there is acid left. Keep adding, and near the end add one drop at a time.` };
        if (drops > EQ) return { ok: false, msg: `It went ${colour}: too much alkali, so the solution is now alkaline. Start again, and add one drop at a time once it turns orange.` };
        return { ok: true };
      },
      retry() { drops = 0; evap = false; last = ''; paint(); },
      reveal() { drops = EQ; evap = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- acidmix: a solid in acid, and a test for the gas ---------- */
  const SOLIDS = {
    mg: { name: 'magnesium ribbon', short: 'Magnesium', metal: true, gas: 'hydrogen', rate: 3, word: 'magnesium + hydrochloric acid → magnesium chloride + hydrogen' },
    zn: { name: 'zinc granules', short: 'Zinc', metal: true, gas: 'hydrogen', rate: 2, word: 'zinc + hydrochloric acid → zinc chloride + hydrogen' },
    cu: { name: 'copper turnings', short: 'Copper', metal: true, gas: null, rate: 0, word: null },
    marble: { name: 'marble chips', short: 'Marble chips', metal: false, gas: 'carbon dioxide', rate: 2, word: 'calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide' },
    soda: { name: 'baking soda', short: 'Baking soda', metal: false, gas: 'carbon dioxide', rate: 3, word: 'sodium hydrogencarbonate + hydrochloric acid → sodium chloride + water + carbon dioxide' },
  };
  const GTESTS = {
    splint: { name: 'Lighted splint', res: (g) => (g === 'hydrogen' ? 'goes out with a squeaky pop' : g ? 'goes out' : 'keeps burning') },
    lime: { name: 'Limewater', res: (g) => (g === 'carbon dioxide' ? 'turns chalky' : g ? 'stays clear' : 'stays clear: no gas bubbles through') },
  };
  const proves = (g) => (g === 'hydrogen' ? 'splint' : g === 'carbon dioxide' ? 'lime' : null);
  S.ACIDMIX = { SOLIDS, GTESTS, proves };

  S.widget('acidmix', (host, cfg, ctx) => {
    const W = 340, H = 240, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const solids = cfg.solids || (ctx.free ? Object.keys(SOLIDS) : ['mg', 'marble']);
    const tests = cfg.tests || ['splint', 'lime'];
    const done = {}; solids.forEach((s) => { done[s] = []; });
    if (cfg.done) Object.entries(cfg.done).forEach(([s, list]) => { if (done[s]) done[s] = list.slice(); });
    let sel = cfg.sel || (solids.length === 1 ? solids[0] : null), test = cfg.test || null, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A test tube of acid');
    const eq = el('div', 'ch-eq'); w.appendChild(eq);
    const read = el('div', 'fc-read'); w.appendChild(read);
    let solc = null, testc = null;
    if (!fixed) {
      if (solids.length > 1) {
        w.appendChild(el('div', 'ch-lab', 'Drop into the acid'));
        solc = el('div', 'fc-chips', solids.map((s) => `<button class="fc-chip" type="button" data-s="${s}">${SOLIDS[s].short}</button>`).join('')); w.appendChild(solc);
        solc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen) return; sel = b.dataset.s; test = null; paint(); ctx.changed(); });
      }
      w.appendChild(el('div', 'ch-lab', 'Test the gas with'));
      testc = el('div', 'fc-chips', tests.map((t) => `<button class="fc-chip" type="button" data-t="${t}">${GTESTS[t].name}</button>`).join('')); w.appendChild(testc);
      testc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-t]'); if (!b || frozen || !sel) return; test = b.dataset.t; if (!done[sel].includes(test)) done[sel].push(test); paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function solidArt(s, cx, by) {
      if (s === 'mg') return `<path d="M${cx - 8} ${by - 4}l4 -7 4 7 4 -7 4 7" style="fill:none;stroke:#8b8d92;stroke-width:2.4;stroke-linejoin:round"/>`;
      if (s === 'zn') return [[-6, -4], [1, -3], [6, -5], [-2, -9], [4, -10]].map(([x, y]) => `<circle cx="${cx + x}" cy="${by + y}" r="3" style="fill:#a9adb3;stroke:var(--ink2);stroke-width:.7"/>`).join('');
      if (s === 'cu') return `<path d="M${cx - 8} ${by - 4}c3 -6 6 2 8 -4s5 2 8 -3M${cx - 6} ${by - 9}c3 -4 5 1 9 -3" style="fill:none;stroke:#b8733a;stroke-width:2;stroke-linecap:round"/>`;
      if (s === 'marble') return [[-6, -4], [2, -4], [-2, -10], [6, -9]].map(([x, y]) => `<rect x="${cx + x - 3}" y="${by + y - 3}" width="6.5" height="5.5" rx="1.5" style="fill:#e8e4da;stroke:var(--ink2);stroke-width:.8"/>`).join('');
      return `<path d="M${cx - 9} ${by - 2}Q${cx} ${by - 13} ${cx + 9} ${by - 2}Z" style="fill:#f4f2ec;stroke:var(--ink2);stroke-width:.8"/>`;
    }
    function art() {
      const by = 216, ax = 110, top = 74, bot = 188;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      // a stand and clamp holding the tube of acid
      h += `<rect class="metal" x="30" y="56" width="6" height="${by - 60}" rx="2"/><rect class="metal" x="16" y="${by - 6}" width="44" height="6" rx="2"/><rect class="metal" x="36" y="104" width="${ax - 50}" height="5" rx="2"/><rect class="metal" x="${ax - 16}" y="100" width="6" height="13" rx="2"/>`;
      h += `<path class="chglass" d="M${ax - 12} ${top}V${bot - 12}A12 12 0 0 0 ${ax + 12} ${bot - 12}V${top}"/>`;
      h += `<path class="chwater" d="M${ax - 10.5} ${top + 52}V${bot - 12}A10.5 10.5 0 0 0 ${ax + 10.5} ${bot - 12}V${top + 52}Z"/>`;
      const S0 = sel ? SOLIDS[sel] : null, g = S0 ? S0.gas : null;
      if (S0) {
        h += solidArt(sel, ax, bot - 2);
        const n = S0.rate === 3 ? 14 : S0.rate === 2 ? 8 : 0;
        for (let i = 0; i < n; i++) h += `<circle class="chbub" cx="${f(ax - 7 + ((i * 7) % 14))}" cy="${f(bot - 16 - ((i * 23) % 44))}" r="${1.6 + (i % 3) * 0.5}"/>`;
        if (sel === 'soda') for (let i = 0; i < 6; i++) h += `<circle class="chbub" cx="${f(ax - 8 + i * 3.2)}" cy="${f(top + 48 - (i % 2) * 4)}" r="2.4"/>`;
        h += label(ax, by + 18, `acid and ${S0.name}`);
      } else h += label(ax, by + 18, 'dilute hydrochloric acid');
      if (S0 && test === 'splint') {
        const tx = ax + 4, ty = top - 4;
        h += `<line class="acsplint" x1="${tx + 96}" y1="${ty - 30}" x2="${tx}" y2="${ty}"/>`;
        if (g === 'hydrogen') h += `<path class="acpop" d="M${tx} ${ty - 22}l5 12 12 -4 -8 10 10 8 -13 1 1 13 -8 -10 -8 10 1 -13 -13 -1 10 -8 -8 -10 12 4Z"/>${label(tx + 24, ty - 24, 'pop!', 'start')}`;
        else if (g) h += `<path class="acsmoke" d="M${tx} ${ty - 4}c-6 -8 6 -12 0 -20s6 -12 0 -18"/>${label(tx + 30, ty + 16, 'the flame goes out', 'start')}`;
        else h += flame(tx, ty + 2, 0.8) + label(tx + 30, ty + 16, 'still burning', 'start');
        h += label(tx + 110, ty - 40, 'lighted splint', 'start');
      }
      if (S0 && test === 'lime') {
        const bx = 252, bbot = by - 8, btop = bbot - 92;
        h += `<rect class="acbung" x="${ax - 13}" y="${top - 8}" width="26" height="12" rx="2"/>`;
        h += `<path class="acpipe" d="M${ax} ${top - 6}V${top - 26}H${bx}V${bbot - 22}"/><path class="acpipein" d="M${ax} ${top - 6}V${top - 26}H${bx}V${bbot - 22}"/>`;
        h += `<path class="chglass" d="M${bx - 12} ${btop}V${bbot - 12}A12 12 0 0 0 ${bx + 12} ${bbot - 12}V${btop}"/>`;
        const chalky = g === 'carbon dioxide';
        h += `<path d="M${bx - 10.5} ${btop + 26}V${bbot - 12}A10.5 10.5 0 0 0 ${bx + 10.5} ${bbot - 12}V${btop + 26}Z" ${chalky ? 'style="fill:#f3f1ea;stroke:none"' : 'class="chwater"'}/>`;
        if (chalky) for (let i = 0; i < 22; i++) h += `<circle cx="${f(bx - 8 + ((i * 7.3) % 16))}" cy="${f(btop + 30 + ((i * 13.7) % (bbot - btop - 36)))}" r="1.1" style="fill:#b9b3a6"/>`;
        if (g) for (let i = 0; i < 6; i++) h += `<circle class="chbub" cx="${f(bx - 4 + (i % 2) * 7)}" cy="${f(bbot - 24 - i * 9)}" r="1.8"/>`;
        h += `<rect class="metal" x="${bx - 22}" y="${by - 6}" width="44" height="6" rx="2"/>`;
        h += label(bx + 18, btop + 10, 'limewater', 'start') + label(bx + 18, btop + 24, chalky ? 'chalky' : 'clear', 'start');
      }
      return h;
    }
    function paint() {
      const S0 = sel ? SOLIDS[sel] : null, g = S0 ? S0.gas : null;
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', !S0 ? 'A test tube of dilute hydrochloric acid in a clamp.' : `${cap(S0.name)} in dilute hydrochloric acid: ${S0.rate ? (S0.rate === 3 ? 'fizzing fast' : 'bubbling steadily') : 'nothing happens'}.${test ? ` ${GTESTS[test].name}: it ${GTESTS[test].res(g)}.` : ''}`);
      eq.textContent = S0 && S0.word && done[sel].includes(proves(g)) ? S0.word : '';
      eq.style.display = eq.textContent ? '' : 'none';
      const list = [['Added to the acid', S0 ? cap(S0.name) : 'nothing yet', true]];
      if (S0) { list.push(['Bubbles', S0.rate === 3 ? 'many, fast' : S0.rate === 2 ? 'steady' : 'none', true]); done[sel].forEach((t) => list.push([GTESTS[t].name, GTESTS[t].res(g), true])); }
      read.innerHTML = rows(list);
      if (solc) solc.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === sel)); b.disabled = frozen; });
      if (testc) testc.querySelectorAll('[data-t]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.t === test)); b.disabled = frozen || !sel; });
      note.classList.remove('bad');
      if (!S0) note.textContent = fixed ? 'Dilute hydrochloric acid.' : 'Choose something to drop into the acid.';
      else if (!test) note.textContent = !S0.rate ? `Nothing happens: no bubbles. ${fixed ? '' : 'Test the tube anyway, to be sure.'}`.trim() : `${S0.rate === 3 ? 'It fizzes hard' : 'Bubbles rise steadily'}: a gas is forming. ${fixed ? '' : 'Test it.'}`.trim();
      else {
        const r = GTESTS[test].res(g);
        if (test === 'splint') note.textContent = g === 'hydrogen' ? 'The lighted splint goes out with a squeaky pop: the gas is hydrogen.' : g ? 'The lighted splint goes out, with no pop. So the gas is not hydrogen, and it does not let things burn.' : 'The splint keeps burning: no gas has formed.';
        else note.textContent = g === 'carbon dioxide' ? 'The gas bubbles through the limewater and turns it chalky: the gas is carbon dioxide.' : g ? 'The gas bubbles through, but the limewater stays clear. So the gas is not carbon dioxide.' : `The limewater ${r}.`;
      }
    }
    paint();
    return {
      ready: () => !goal || (!!sel && done[sel].length > 0),
      check() {
        if (!goal) return { ok: true };
        if (goal.confirm) {
          const s = goal.confirm, need = proves(SOLIDS[s].gas);
          if (!done[s] || !done[s].length) return { ok: false, msg: `Drop the ${SOLIDS[s].name} into the acid, then test the gas.` };
          if (!done[s].includes(need)) return { ok: false, msg: `That test only shows what the gas is not. Which test gives a result for the gas from the ${SOLIDS[s].name}?` };
          return { ok: true };
        }
        if (goal.each) {
          const miss = goal.each.find((s) => !done[s] || !done[s].length);
          if (miss) return { ok: false, msg: `The ${SOLIDS[miss].name} has not been tested yet.` };
        }
        return { ok: true };
      },
      retry() { solids.forEach((s) => { done[s] = []; }); sel = solids.length === 1 ? solids[0] : null; test = null; paint(); },
      reveal() {
        const s = goal && goal.confirm ? goal.confirm : sel || solids[0];
        sel = s; test = proves(SOLIDS[s].gas) || tests[0]; if (!done[s].includes(test)) done[s].push(test);
        if (goal && goal.each) goal.each.forEach((x) => { const t = proves(SOLIDS[x].gas) || tests[0]; if (!done[x].includes(t)) done[x].push(t); });
        paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });
})();
