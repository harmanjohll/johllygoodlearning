/* =========================================================
   Secondary Studio · widgets/kinds.js
   Kinds of chemical change (Lower Secondary Science topic 11).
   rusting:  iron nails in tubes with and without air and water,
             left for a week.
   heatcarb: green copper carbonate heated, the gas bubbled
             through limewater (thermal decomposition).
   plate:    an iron key and a copper strip in copper sulfate
             solution, joined to a cell (electroplating).
   Loads after acids.js and forces.js (Studio.fc). The terminals,
   anode and cathode are not shown or named: the syllabus leaves
   them out. How much each nail rusts is illustrative.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, cap, stageOf } = S.fc;
  const label = (x, y, t, anchor = 'middle') => `<text class="halo" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const flame = (x, y, s = 1) => `<path d="M${x} ${f(y - 30 * s)}C${f(x + 12 * s)} ${f(y - 14 * s)} ${f(x + 10 * s)} ${y} ${x} ${y}C${f(x - 10 * s)} ${y} ${f(x - 12 * s)} ${f(y - 14 * s)} ${x} ${f(y - 30 * s)}Z" style="fill:#e2602a;stroke:none"/><path d="M${x} ${f(y - 17 * s)}C${f(x + 6 * s)} ${f(y - 8 * s)} ${f(x + 5 * s)} ${f(y - 1)} ${x} ${f(y - 1)}C${f(x - 5 * s)} ${f(y - 1)} ${f(x - 6 * s)} ${f(y - 8 * s)} ${x} ${f(y - 17 * s)}Z" style="fill:#f3c34a;stroke:none"/>`;
  const RUST = '#9a4a22', COPPER = '#b8733a', IRON = '#8b8d92';
  const mixC = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const motion = (host, D, onStep, onEnd) => {
    if (S.reducedMotion()) { onStep(1); onEnd(); return 0; }
    const t0 = performance.now();
    let raf = 0;
    const step = (t) => { if (!host.isConnected) return; const k = Math.min(1, (t - t0) / D); onStep(k); if (k < 1) raf = requestAnimationFrame(step); else onEnd(); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };

  S.css('kinds', `
.fc-svg .kdoil{fill:#e9c862;stroke:none;opacity:.85}
.fc-svg .kdgran{fill:#f6f4ee;stroke:var(--ink2);stroke-width:.7}
.fc-svg .kdwire{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.fc-svg .kdcell{stroke:var(--ink);stroke-width:2.2}
`);

  /* ---------- rusting: what does iron need to rust? ---------- */
  const TUBES = {
    both: { l1: 'air and', l2: 'water', what: 'air and water', rust: 2 },
    dry: { l1: 'dry air,', l2: 'drying agent', what: 'dry air only', rust: 0 },
    noair: { l1: 'boiled water,', l2: 'oil on top', what: 'water with no air', rust: 0 },
    salt: { l1: 'salty water', l2: 'and air', what: 'salty water and air', rust: 3 },
    painted: { l1: 'painted nail,', l2: 'air and water', what: 'a painted nail in air and water', rust: 0 },
  };
  const RWORD = ['no rust', 'a little rust', 'rusty', 'very rusty'];
  S.RUSTING = TUBES;

  S.widget('rusting', (host, cfg, ctx) => {
    const W = 340, H = 214, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const tubes = (cfg.tubes || ['both', 'dry', 'noair']).slice(0, 4);
    let k = cfg.at === 'end' ? 1 : 0, ran = k === 1, stop = 0, frozen = fixed, running = false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'Iron nails in test tubes');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen || running) return;
        if (ran) { k = 0; ran = false; paint(); ctx.changed(); return; }
        running = true;
        stop = motion(host, 1800, (v) => { k = v; paint(); }, () => { running = false; ran = true; k = 1; paint(); ctx.changed(); });
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function art() {
      const by = 168, sp = W / tubes.length;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/><rect class="metal" x="14" y="${by - 46}" width="312" height="5" rx="2"/>`;
      tubes.forEach((id, i) => {
        const T = TUBES[id], cx = sp * (i + 0.5), top = 26, bot = by - 4;
        h += `<path class="chglass" d="M${f(cx - 13)} ${top}V${bot - 13}A13 13 0 0 0 ${f(cx + 13)} ${bot - 13}V${top}"/>`;
        const lvl = id === 'noair' ? top + 22 : top + 70;
        if (id !== 'dry') h += `<path class="chwater" d="M${f(cx - 11.5)} ${lvl}V${bot - 13}A11.5 11.5 0 0 0 ${f(cx + 11.5)} ${bot - 13}V${lvl}Z"/>`;
        if (id === 'noair') h += `<rect class="kdoil" x="${f(cx - 11.5)}" y="${lvl - 8}" width="23" height="8"/>`;
        if (id === 'dry') { for (let j = 0; j < 12; j++) h += `<rect class="kdgran" x="${f(cx - 9 + (j % 4) * 5)}" y="${f(bot - 10 - Math.floor(j / 4) * 5)}" width="4" height="4" rx="1"/>`; h += `<rect class="chstop" x="${f(cx - 15)}" y="${top - 10}" width="30" height="12" rx="2"/>`; }
        // the nail: head at the top, point near the bottom
        const n0 = id === 'dry' ? top + 18 : top + 40, n1 = id === 'dry' ? bot - 26 : bot - 12;
        const paint = id === 'painted' ? '#4f6f96' : IRON;
        h += `<rect x="${f(cx - 6)}" y="${n0 - 4}" width="12" height="4" rx="1" style="fill:${paint}"/><path d="M${f(cx - 2)} ${n0}V${n1 - 6}L${cx} ${n1}L${f(cx + 2)} ${n1 - 6}V${n0}Z" style="fill:${paint}"/>`;
        const spots = Math.round(T.rust * 6 * k);
        for (let j = 0; j < spots; j++) { const y = n0 + 4 + ((j * 37) % Math.max(1, n1 - n0 - 10)); h += `<circle cx="${f(cx + (j % 2 ? 2.4 : -2.4))}" cy="${f(y)}" r="${f(1.6 + (j % 3) * 0.5)}" style="fill:${RUST}"/>`; }
        if (T.rust === 3 && k > 0.6) h += `<ellipse cx="${cx}" cy="${bot - 6}" rx="7" ry="2.5" style="fill:${RUST};opacity:.7"/>`;
        h += `<text x="${f(cx)}" y="${by + 16}" text-anchor="middle" class="key">${String.fromCharCode(65 + i)}</text>`;
        h += `<text x="${f(cx)}" y="${by + 30}" text-anchor="middle" class="sm">${T.l1}</text><text x="${f(cx)}" y="${by + 43}" text-anchor="middle" class="sm">${T.l2}</text>`;
      });
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', tubes.map((id, i) => `Tube ${String.fromCharCode(65 + i)}: an iron nail in ${TUBES[id].what}${ran ? `, ${RWORD[TUBES[id].rust]} after a week` : ''}`).join('. ') + '.');
      read.innerHTML = rows(tubes.map((id, i) => [`${String.fromCharCode(65 + i)}: ${TUBES[id].what}`, ran ? RWORD[TUBES[id].rust] : 'not yet', true]));
      if (btns) { const b = btns.querySelector('button'); b.textContent = ran ? 'Start again' : 'Leave them for a week'; b.disabled = frozen || running; }
      note.classList.remove('bad');
      if (running) note.textContent = 'A week goes by.';
      else if (!ran) note.textContent = fixed ? 'Iron nails, each in a different tube.' : 'Iron nails, each in a different tube. Leave them for a week and look for rust.';
      else {
        const rusted = tubes.filter((id) => TUBES[id].rust), clean = tubes.filter((id) => !TUBES[id].rust);
        const L = (id) => String.fromCharCode(65 + tubes.indexOf(id));
        note.textContent = `After a week, ${rusted.length ? `${rusted.map(L).join(' and ')} rusted` : 'no nail rusted'}${clean.length ? `; ${clean.map(L).join(' and ')} did not` : ''}.${tubes.includes('salt') ? ' The nail in salty water rusted most.' : ''}`;
      }
    }
    paint();
    return {
      ready: () => !goal || ran,
      check() { if (!goal) return { ok: true }; if (!ran) return { ok: false, msg: 'Leave the nails for a week first.' }; return { ok: true }; },
      retry() { if (stop) stop(); running = false; k = 0; ran = false; paint(); },
      reveal() { if (stop) stop(); running = false; k = 1; ran = true; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { if (stop) stop(); },
    };
  });

  /* ---------- heatcarb: copper carbonate heated ---------- */
  S.widget('heatcarb', (host, cfg, ctx) => {
    const W = 340, H = 206, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let k = cfg.at === 'end' ? 1 : 0, ran = k === 1, stop = 0, frozen = fixed, running = false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A tube of green powder over a burner');
    const eq = el('div', 'ch-eq'); w.appendChild(eq);
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen || running) return;
        if (ran) { k = 0; ran = false; paint(); ctx.changed(); return; }
        running = true;
        stop = motion(host, 2400, (v) => { k = v; paint(); }, () => { running = false; ran = true; k = 1; paint(); ctx.changed(); });
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function art() {
      const by = 196, ax = 96, top = 40, bot = 128, bx = 250, btop = 92, bbot = by - 8;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      h += `<rect class="metal" x="26" y="30" width="6" height="${by - 34}" rx="2"/><rect class="metal" x="12" y="${by - 6}" width="44" height="6" rx="2"/><rect class="metal" x="32" y="70" width="${ax - 46}" height="5" rx="2"/>`;
      h += `<path class="chglass" d="M${ax - 12} ${top}V${bot - 12}A12 12 0 0 0 ${ax + 12} ${bot - 12}V${top}"/>`;
      const col = mixC('#4f9a6e', '#2a2523', Math.min(1, k * 1.15));
      h += `<path d="M${ax - 10.5} ${bot - 22}V${bot - 12}A10.5 10.5 0 0 0 ${ax + 10.5} ${bot - 12}V${bot - 22}Z" style="fill:${col};stroke:none"/>`;
      h += `<rect class="acbung" x="${ax - 13}" y="${top - 8}" width="26" height="12" rx="2" style="fill:color-mix(in srgb,var(--ink) 60%,var(--paper));stroke:var(--ink);stroke-width:1"/>`;
      h += `<path class="acpipe" d="M${ax} ${top - 6}V${top - 22}H${bx}V${bbot - 22}" style="fill:none;stroke:var(--ink2);stroke-width:4.5;stroke-linejoin:round"/><path d="M${ax} ${top - 6}V${top - 22}H${bx}V${bbot - 22}" style="fill:none;stroke:var(--paper);stroke-width:2;stroke-linejoin:round"/>`;
      h += `<path class="chglass" d="M${bx - 12} ${btop}V${bbot - 12}A12 12 0 0 0 ${bx + 12} ${bbot - 12}V${btop}"/>`;
      const chalk = Math.max(0, Math.min(1, (k - 0.3) / 0.6));
      h += `<path d="M${bx - 10.5} ${btop + 24}V${bbot - 12}A10.5 10.5 0 0 0 ${bx + 10.5} ${bbot - 12}V${btop + 24}Z" class="chwater"/>`;
      if (chalk > 0) {
        h += `<path d="M${bx - 10.5} ${btop + 24}V${bbot - 12}A10.5 10.5 0 0 0 ${bx + 10.5} ${bbot - 12}V${btop + 24}Z" style="fill:#f3f1ea;stroke:none;opacity:${f(chalk)}"/>`;
        for (let i = 0; i < Math.round(20 * chalk); i++) h += `<circle cx="${f(bx - 8 + ((i * 7.3) % 16))}" cy="${f(btop + 28 + ((i * 13.7) % (bbot - btop - 40)))}" r="1.1" style="fill:#b9b3a6"/>`;
      }
      if (running || (k > 0 && k < 1)) for (let i = 0; i < 5; i++) h += `<circle class="chbub" cx="${f(bx - 4 + (i % 2) * 7)}" cy="${f(bbot - 24 - ((i * 11 + k * 300) % 60))}" r="1.8"/>`;
      h += `<rect class="metal" x="${bx - 22}" y="${by - 6}" width="44" height="6" rx="2"/>`;
      // the burner under the tube while heating
      if (running || (k > 0 && k < 1) || (ran && cfg.at === 'heating')) h += `<rect class="metal" x="${ax - 7}" y="${by - 46}" width="14" height="46" rx="2"/><rect class="metal" x="${ax - 16}" y="${by - 5}" width="32" height="5" rx="2"/>${flame(ax, by - 46, 0.9)}`;
      else h += label(ax, by - 30, ran ? 'cooled' : 'not heated yet');
      h += label(ax + 22, bot - 34, k >= 1 ? 'black powder' : k > 0 ? 'darkening' : 'green powder', 'start');
      h += label(bx + 18, btop + 10, 'limewater', 'start') + label(bx + 18, btop + 24, chalk >= 1 ? 'chalky' : chalk > 0 ? 'turning chalky' : 'clear', 'start');
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', ran ? 'The green copper carbonate has turned black, and the gas it gave off has turned the limewater chalky.' : 'A tube of green copper carbonate, with a delivery tube into limewater.');
      eq.textContent = ran ? 'copper carbonate → copper oxide + carbon dioxide' : '';
      eq.style.display = ran ? '' : 'none';
      read.innerHTML = rows([['Powder', ran ? 'black' : k > 0 ? 'darkening' : 'green', true], ['Limewater', ran ? 'chalky' : k > 0.3 ? 'turning chalky' : 'clear', true]]);
      if (btns) { const b = btns.querySelector('button'); b.textContent = ran ? 'Start again' : 'Heat it strongly'; b.disabled = frozen || running; }
      note.classList.remove('bad');
      note.textContent = running ? 'The green powder darkens, and bubbles of gas pass into the limewater.' : ran ? 'The green copper carbonate has become black copper oxide, and the gas turned the limewater chalky: carbon dioxide. One compound broke down into two simpler substances.' : fixed ? 'Copper carbonate, a green powder.' : 'Copper carbonate is a green powder. Heat it strongly and watch the powder and the limewater.';
    }
    paint();
    return {
      ready: () => !goal || ran,
      check() { if (!goal) return { ok: true }; if (!ran) return { ok: false, msg: 'Heat the powder first.' }; return { ok: true }; },
      retry() { if (stop) stop(); running = false; k = 0; ran = false; paint(); },
      reveal() { if (stop) stop(); running = false; k = 1; ran = true; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { if (stop) stop(); },
    };
  });

  /* ---------- plate: a key coated in copper ---------- */
  S.widget('plate', (host, cfg, ctx) => {
    const W = 340, H = 214, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let k = cfg.at === 'end' ? 1 : 0, on = false, stop = 0, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'An iron key and a copper strip in copper sulfate solution');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      btns.querySelector('button').addEventListener('click', () => {
        if (frozen) return;
        if (on) { on = false; if (stop) stop(); paint(); ctx.changed(); return; }
        if (k >= 1) { k = 0; paint(); ctx.changed(); return; }
        on = true; const k0 = k;
        stop = motion(host, 3000 * (1 - k0), (v) => { k = k0 + (1 - k0) * v; paint(); }, () => { on = false; k = 1; paint(); ctx.changed(); });
        paint();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function art() {
      const by = 204, bl = 92, br = 248, btop = 96, lvl = 120;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      // the cell and switch above, wires down to a rod over the beaker
      h += `<path class="kdwire" d="M128 38H150M190 38H212V70M128 38V70"/>`;
      h += `<line class="kdcell" x1="150" y1="28" x2="150" y2="48"/><line class="kdcell" x1="158" y1="32" x2="158" y2="44"/>`;
      h += `<path class="kdwire" d="M158 38H170"/><circle cx="170" cy="38" r="2.2" style="fill:var(--ink2)"/><circle cx="190" cy="38" r="2.2" style="fill:var(--ink2)"/>`;
      h += on || k > 0 && k < 1 && on ? `<line class="kdwire" x1="170" y1="38" x2="190" y2="38"/>` : `<line class="kdwire" x1="170" y1="38" x2="187" y2="27"/>`;
      h += label(154, 18, 'cell') + label(180, 60, on ? 'switch closed' : 'switch open');
      // the beaker of blue solution
      h += `<path class="chglass" d="M${bl} ${btop}V${by - 6}Q${bl} ${by - 2} ${bl + 4} ${by - 2}H${br - 4}Q${br} ${by - 2} ${br} ${by - 6}V${btop}"/>`;
      h += `<rect x="${bl + 1.5}" y="${lvl}" width="${br - bl - 3}" height="${by - 3.5 - lvl}" rx="3" style="fill:color-mix(in srgb,#3a6fc4 34%,var(--paper));stroke:none"/>`;
      // the copper strip on the left, thinning a little
      const sw = 12 - 3 * k;
      h += `<rect x="${f(128 - sw / 2)}" y="70" width="${f(sw)}" height="110" rx="1.5" style="fill:${COPPER};stroke:var(--ink2);stroke-width:.8"/>`;
      // the iron key on the right, coated as k grows
      const kc = mixC('#9a9ca1', '#b8733a', k);
      h += `<path class="kdwire" d="M212 70V112"/>`;
      h += `<circle cx="212" cy="124" r="11" style="fill:none;stroke:${kc};stroke-width:5"/><rect x="209" y="134" width="6" height="40" rx="1.5" style="fill:${kc}"/><rect x="215" y="158" width="8" height="5" style="fill:${kc}"/><rect x="215" y="166" width="6" height="5" style="fill:${kc}"/>`;
      if (on) for (let i = 0; i < 5; i++) { const t = (k * 6 + i / 5) % 1; h += `<circle cx="${f(134 + t * 66)}" cy="${f(150 + Math.sin(t * 6 + i) * 6)}" r="1.6" style="fill:${COPPER};opacity:.8"/>`; }
      h += label(116, 66, 'copper strip', 'end') + label(232, 116, k >= 1 ? 'key, now copper' : 'iron key', 'start');
      h += label(170, by - 8, 'copper sulfate solution');
      return h;
    }
    function paint() {
      stage.svg.innerHTML = art();
      const coat = k >= 1 ? 'coated in copper' : k > 0.05 ? 'turning copper coloured' : 'shiny grey';
      stage.svg.setAttribute('aria-label', `An iron key and a copper strip in blue copper sulfate solution, joined to a cell with the switch ${on ? 'closed' : 'open'}. The key is ${coat}.`);
      read.innerHTML = rows([['Key', coat, true], ['Copper strip', k > 0.05 ? 'a little thinner' : 'as it was', true], ['Solution', 'blue', true]]);
      if (btns) { const b = btns.querySelector('button'); b.textContent = on ? 'Switch off' : k >= 1 ? 'Start again' : k > 0 ? 'Switch on again' : 'Switch on'; b.disabled = frozen; }
      note.classList.remove('bad');
      note.textContent = on ? 'With the current flowing, copper leaves the strip and coats the key.' : k >= 1 ? 'The key is coated in a thin layer of copper, and the copper strip is a little thinner. The electric current caused a chemical change: electroplating.' : k > 0 ? 'Switched off part way: the key is only partly coated.' : fixed ? 'An iron key and a copper strip in copper sulfate solution.' : 'Close the switch to pass a current through the solution, and watch the key.';
    }
    paint();
    return {
      ready: () => !goal || k > 0,
      check() { if (!goal) return { ok: true }; if (k < 1) return { ok: false, msg: k > 0 ? 'The key is only partly coated. Leave the current on longer.' : 'Switch on the current first.' }; return { ok: true }; },
      retry() { if (stop) stop(); on = false; k = 0; paint(); },
      reveal() { if (stop) stop(); on = false; k = 1; paint(); },
      lock(v) { frozen = v || fixed; if (v && on) { on = false; if (stop) stop(); } paint(); },
      destroy() { if (stop) stop(); },
    };
  });
})();
