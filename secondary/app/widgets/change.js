/* =========================================================
   Secondary Studio · widgets/change.js
   Chemical changes (Lower Secondary Science topic 11).
   changes:   one thing changed two ways; then try to get it back.
   regroup:   a reaction as atoms rearranged, none made or lost.
   massflask: the total mass on a balance, open or sealed.
   indicator: litmus, Universal Indicator and plant extracts.
   Loads after atoms.js (Studio.atomArt, Studio.molecules) and
   forces.js (Studio.fc). Indicator colours are fixed colours, as
   dyes are in mixtures.js: they are what the eye sees, in either
   theme. The masses in massflask are chosen to read clearly.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, cap, stageOf } = S.fc;
  const A = S.atomArt;
  const andList = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
  const g2 = (v) => v.toFixed(2);

  S.css('change', `
.ch-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;max-width:520px}
.ch-lab{width:100%;text-align:center;font-size:13px;color:var(--ink3);margin-bottom:-2px}
.fc-svg .chglass{fill:color-mix(in srgb,var(--physics) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.fc-svg .chwater{fill:color-mix(in srgb,var(--physics) 18%,var(--paper));stroke:none}
.fc-svg .chline{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .chfaint{fill:none;stroke:var(--ink3);stroke-width:1.1;stroke-dasharray:3 3}
.fc-svg .chbench{stroke:var(--ink2);stroke-width:1.4}
.fc-svg .chwax{fill:color-mix(in srgb,var(--shu) 9%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.fc-svg .chliq{fill:color-mix(in srgb,var(--shu) 16%,color-mix(in srgb,var(--paper) 70%,transparent));stroke:var(--ink2);stroke-width:1.1}
.fc-svg .chice{fill:color-mix(in srgb,var(--physics) 22%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.fc-svg .chxtal{fill:var(--paper);stroke:var(--ink2);stroke-width:1}
.fc-svg .chbub{fill:var(--paper);stroke:var(--ink2);stroke-width:1}
.fc-svg .chsteam{fill:none;stroke:var(--ink3);stroke-width:1.4;stroke-linecap:round}
.fc-svg .chup{fill:none;stroke:var(--ink3);stroke-width:1.3;stroke-linecap:round}
.fc-svg .chsel{fill:none;stroke:var(--subj);stroke-width:2.4}
.fc-svg .chbox{fill:color-mix(in srgb,var(--ink) 3%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.fc-svg .chdisp{fill:color-mix(in srgb,var(--ink) 82%,var(--paper))}
.fc-svg text.chlcd{font:500 15px var(--mono);fill:var(--paper)}
.fc-svg .chstop{fill:color-mix(in srgb,var(--ink) 65%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.fc-svg text.sm{font-size:11.5px}
.ch-eq{font:500 15.5px var(--text);color:var(--ink);text-align:center;line-height:1.4;max-width:520px}
.ch-tab{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:2px 10px;align-items:baseline;font-size:14px;color:var(--ink2);width:100%;max-width:360px}
.ch-tab b{font:500 16px var(--mono);color:var(--ink);text-align:center}
.ch-tab i{font-style:normal;font-size:12.5px;color:var(--ink3);text-align:center;line-height:1.2}
`);

  /* drawing helpers, in the 340 unit wide stage */
  const flame = (x, y, s = 1) => `<path d="M${x} ${f(y - 30 * s)}C${f(x + 12 * s)} ${f(y - 14 * s)} ${f(x + 10 * s)} ${y} ${x} ${y}C${f(x - 10 * s)} ${y} ${f(x - 12 * s)} ${f(y - 14 * s)} ${x} ${f(y - 30 * s)}Z" style="fill:#e2602a;stroke:none"/><path d="M${x} ${f(y - 17 * s)}C${f(x + 6 * s)} ${f(y - 8 * s)} ${f(x + 5 * s)} ${f(y - 1)} ${x} ${f(y - 1)}C${f(x - 5 * s)} ${f(y - 1)} ${f(x - 6 * s)} ${f(y - 8 * s)} ${x} ${f(y - 17 * s)}Z" style="fill:#f3c34a;stroke:none"/>`;
  const burner = (x, y, tube = 30, s = 0.9) => `<rect class="metal" x="${x - 7}" y="${y - tube}" width="14" height="${tube}" rx="2"/><rect class="metal" x="${x - 16}" y="${y - 5}" width="32" height="5" rx="2"/>${flame(x, y - tube, s)}`;
  const steam = (x, y) => [0, 12, 24].map((d) => `<path class="chsteam" d="M${x - 12 + d} ${y}c-5 -6 5 -10 0 -16s5 -10 0 -16"/>`).join('');
  const beaker = (x, y, w, h) => `<path class="chglass" d="M${x} ${y}V${y + h - 4}Q${x} ${y + h} ${x + 4} ${y + h}H${x + w - 4}Q${x + w} ${y + h} ${x + w} ${y + h - 4}V${y}"/>`;
  const water = (x, y, w, h, lvl, cls = 'chwater', style = '') => `<rect class="${cls}" x="${x + 1.5}" y="${y + lvl}" width="${w - 3}" height="${h - lvl - 1.5}" rx="3"${style ? ` style="${style}"` : ''}/>`;
  const xtals = (cx, cy, n, spread = 22) => { let h = ''; for (let i = 0; i < n; i++) { const a = i * 2.39996, r = spread * Math.sqrt((i + 0.5) / n); h += `<rect class="chxtal" x="${f(cx + r * Math.cos(a) - 2.5)}" y="${f(cy - Math.abs(r * Math.sin(a)) * 0.5 - 2.5)}" width="5" height="5" transform="rotate(${(i * 37) % 90} ${f(cx + r * Math.cos(a))} ${f(cy - Math.abs(r * Math.sin(a)) * 0.5)})"/>`; } return h; };
  const label = (x, y, t, anchor = 'middle') => `<text class="halo" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;

  /* ---------- changes: physical or chemical, and can you get it back? ---------- */
  const ITEMS = {
    candle: { name: 'candle wax', acts: {
      melt: { label: 'Warm it gently', kind: 'physical', undo: 'Let it cool', now: 'liquid wax', back: 'solid wax', obs: 'The wax melts into a clear liquid.', undone: 'Cooled, the liquid sets into solid wax again: the same substance, in a new shape.' },
      burn: { label: 'Light the wick', kind: 'chemical', undo: 'Blow it out', now: 'a shorter candle', back: 'a shorter candle', obs: 'The wax burns with a yellow flame, giving out heat and light, and the candle gets shorter.', undone: 'Blown out, the candle is still shorter. The wax that burned became carbon dioxide and water vapour, which went into the air.', made: 'carbon dioxide and water', word: 'wax + oxygen → carbon dioxide + water' },
    } },
    sugar: { name: 'sugar', acts: {
      dissolve: { label: 'Stir it into water', kind: 'physical', undo: 'Evaporate the water', now: 'a clear sugar solution', back: 'sugar crystals', obs: 'The sugar dissolves: the crystals disappear into a clear solution that tastes sweet.', undone: 'With the water evaporated, sugar crystals are left: the sugar was there all along.' },
      heat: { label: 'Heat it strongly', kind: 'chemical', undo: 'Let it cool', now: 'a black solid, and steam', back: 'a hard black solid', obs: 'The sugar melts, turns brown, then black, and gives off steam.', undone: 'Cooled, it is a hard black solid that does not taste sweet or dissolve like sugar: it is carbon. The steam was water.', made: 'carbon and water', word: 'sugar → carbon + water' },
    } },
    ice: { name: 'ice', acts: {
      melt: { label: 'Leave it in the room', kind: 'physical', undo: 'Freeze it', now: 'liquid water', back: 'ice', obs: 'The ice melts into liquid water.', undone: 'Frozen, the water is ice again.' },
      boil: { label: 'Heat it until it boils', kind: 'physical', undo: 'Cool the steam', now: 'steam', back: 'drops of water', obs: 'The ice melts, then the water boils: big bubbles of water vapour rise and escape as steam.', undone: 'On a cold tile, the steam condenses into drops of liquid water: still water.' },
    } },
    nail: { name: 'iron nail', acts: {
      bend: { label: 'Bend it', kind: 'physical', undo: 'Bend it back', now: 'a bent iron nail', back: 'a straight iron nail', obs: 'The nail bends. It is still shiny grey iron.', undone: 'Straightened, it is the same iron nail.' },
      rust: { label: 'Leave it in damp air', kind: 'chemical', undo: 'Dry it and scrape it', now: 'a nail coated in rust', back: 'brown crumbs of rust', obs: 'Over a few weeks, a brown, flaky coat forms on the nail: rust.', undone: 'Dried, the rust stays brown and flaky, and crumbles when scraped. It is not iron any more.', made: 'rust', word: 'iron + oxygen + water → rust' },
    } },
  };
  S.CHANGES = ITEMS;

  function changeArt(item, act, undone, k) {
    // k: how far a running change has gone, 0 to 1
    const by = 176;
    let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
    if (item === 'candle') {
      const holder = `<rect class="metal" x="138" y="${by - 8}" width="64" height="8" rx="3"/>`;
      if (act === 'melt') {
        if (!undone) h += `<rect class="post" x="104" y="${by - 14}" width="132" height="14" rx="3"/>${label(170, by - 3.5, '<tspan style="font-size:11px">hot plate</tspan>')}`;
        const dy = undone ? by : by - 14;
        h += `<path class="chline" d="M118 ${dy - 20}L124 ${dy}H216L222 ${dy - 20}"/>`;
        h += undone ? `<rect class="chwax" x="125" y="${dy - 13}" width="90" height="12" rx="3"/>${label(170, dy - 30, 'solid wax')}`
          : `<rect class="chwax" x="${f(158 - 33 * k)}" y="${f(dy - 12 - 80 * (1 - k))}" width="${f(24 + 66 * k)}" height="${f(11 + 80 * (1 - k))}" rx="${f(3 - 2 * k)}" style="opacity:${f(1 - 0.35 * k)}"/>${k > 0.6 ? label(170, dy - 34, 'liquid wax') : ''}`;
      } else {
        const tall = 92, short = 56, hgt = act === 'burn' ? (undone ? short : tall - (tall - short) * k) : tall;
        const top = by - 8 - hgt;
        h += holder + `<rect class="chwax" x="158" y="${f(top)}" width="24" height="${f(hgt)}" rx="2"/><line x1="170" y1="${f(top)}" x2="170" y2="${f(top - 9)}" style="stroke:${act === 'burn' ? '#2b2927' : 'var(--ink2)'};stroke-width:1.6"/>`;
        if (act === 'burn' && !undone) {
          h += flame(170, top - 6, 1);
          h += `<path class="chup" d="M140 ${f(top - 14)}v-34m-4 6 4 -6 4 6M200 ${f(top - 14)}v-34m-4 6 4 -6 4 6"/>`;
          h += label(134, f(top - 36), 'carbon dioxide', 'end') + label(206, f(top - 36), 'water vapour', 'start');
        }
        if (act === 'burn' && undone) h += `<rect class="chfaint" x="158" y="${by - 8 - tall}" width="24" height="${tall - short}"/>${label(196, by - 8 - tall + 14, 'the top was here', 'start')}`;
      }
    } else if (item === 'sugar') {
      if (!act) h += `<path class="chline" d="M135 ${by - 12}Q170 ${by + 2} 205 ${by - 12}"/>${xtals(170, by - 12, 26, 24)}${label(170, by - 40, 'sugar')}`;
      else if (act === 'dissolve' && !undone) {
        const left = Math.round(26 * (1 - k));
        h += beaker(125, 64, 90, by - 64) + water(125, 64, 90, by - 64, 36) + xtals(170, by - 8, left, 22) + `<line class="chline" x1="150" y1="52" x2="186" y2="${by - 10}"/>`;
        h += label(170, 40, k > 0.9 ? 'clear sugar solution' : 'stirring');
      } else if (act === 'dissolve') {
        h += `<path class="chglass" d="M120 ${by - 30}Q170 ${by + 10} 220 ${by - 30}Z"/>${xtals(170, by - 14, 22, 26)}${label(170, by - 44, 'sugar crystals')}`;
      } else {
        const cy = undone ? by - 4 : 112;
        if (!undone) h += `<path class="chline" d="M126 ${cy + 8}L140 ${by}M214 ${cy + 8}L200 ${by}M128 ${cy + 8}H212"/>${burner(170, by, 26)}`;
        h += `<path class="chglass" d="M140 ${cy - 22}L146 ${cy}H194L200 ${cy - 22}"/>`;
        const col = undone || k > 0.6 ? '#2b2927' : k > 0.25 ? '#8a5a2b' : 'var(--paper)';
        h += `<path d="M146 ${cy - 2}Q170 ${cy - 16} 194 ${cy - 2}Z" style="fill:${col};stroke:var(--ink2);stroke-width:1"/>`;
        if (!undone && k > 0.2) h += steam(170, cy - 30) + label(214, cy - 52, 'steam', 'start');
        h += label(170, undone ? cy - 32 : cy + 40 > by - 40 ? 28 : cy + 40, undone ? 'black solid' : k > 0.6 ? 'black, and steaming' : k > 0.25 ? 'brown, and bubbling' : 'melting');
      }
    } else if (item === 'ice') {
      const bx = 125, bw = 90, top = 70;
      if (act === 'boil' && !undone) h += `<path class="chline" d="M122 ${by - 40}L134 ${by}M218 ${by - 40}L206 ${by}M120 ${by - 40}H220"/>${burner(170, by, 14, 0.85)}`;
      const base = act === 'boil' && !undone ? by - 40 : by;
      const cube = (x, y) => `<rect class="chice" x="${x}" y="${y}" width="22" height="22" rx="4"/>`;
      if (act === 'boil' && undone) {
        h += beaker(bx, top, bw, base - top) + `<rect class="metal" x="110" y="44" width="120" height="8" rx="2"/>${[130, 150, 172, 194, 212].map((x, i) => `<path d="M${x} 52q3 ${6 + (i % 2) * 3} 0 ${9 + (i % 2) * 3}q-3 -3 0 -${9 + (i % 2) * 3}" class="chwater" style="stroke:var(--ink2);stroke-width:.8"/>`).join('')}${label(170, 36, 'cold tile: drops of water')}`;
      } else {
        h += beaker(bx, top, bw, base - top);
        if (!act || (act === 'melt' && undone)) h += (act ? water(bx, top, bw, base - top, base - top - 24, 'chice') : '') + (act ? label(170, top - 8, 'ice again') : cube(140, base - 24) + cube(166, base - 26) + cube(152, base - 46) + label(170, top - 8, 'ice'));
        else if (act === 'melt') { const lvl = base - top - 24 * k; h += water(bx, top, bw, base - top, lvl); if (k < 0.95) h += cube(152, base - 24); h += label(170, top - 8, k > 0.9 ? 'liquid water' : 'melting'); }
        else {
          h += water(bx, top, bw, base - top, base - top - 26 * (1 - 0.5 * k));
          if (k > 0.3) { [140, 160, 182, 200].forEach((x, i) => { h += `<circle class="chbub" cx="${x}" cy="${f(base - 8 - ((k * 60 + i * 9) % 18))}" r="${3 + (i % 2)}"/>`; }); h += steam(170, top - 6) + label(214, top - 30, 'steam', 'start'); }
          h += label(126, top - 30, k > 0.3 ? 'boiling' : 'melting', 'end');
        }
      }
    } else if (item === 'nail') {
      const y = 120, bent = act === 'bend' && !undone, rusty = act === 'rust';
      const d = bent ? `M90 ${y}H${f(170 - 10 * k)}L${f(250 - 30 * k)} ${f(y + 44 * k)}` : `M90 ${y}H250`;
      h += `<path d="${d}" style="fill:none;stroke:${rusty && (undone || k > 0.5) ? '#9a4a22' : '#74767b'};stroke-width:${rusty ? 9 : 8};stroke-linecap:round;stroke-linejoin:round"/><rect x="82" y="${y - 12}" width="8" height="24" rx="2" style="fill:${rusty && (undone || k > 0.5) ? '#9a4a22' : '#74767b'}"/>`;
      if (rusty && k > 0.2) for (let i = 0; i < 14; i++) h += `<circle cx="${96 + i * 11}" cy="${y + ((i * 7) % 9) - 4}" r="${1.6 + (i % 3) * 0.6}" style="fill:#b5652e;opacity:${f(Math.min(1, k * 1.4))}"/>`;
      if (rusty && undone) for (let i = 0; i < 9; i++) h += `<circle cx="${110 + i * 15}" cy="${by - 3 - (i % 2) * 2}" r="${1.8 + (i % 3) * 0.7}" style="fill:#9a4a22"/>`;
      h += label(170, y - 22, !act ? 'iron nail' : act === 'bend' ? (undone ? 'straight again' : 'bent') : undone ? 'rust crumbles off' : k > 0.5 ? 'brown, flaky rust' : 'a few days in damp air');
    }
    return h;
  }

  S.widget('changes', (host, cfg, ctx) => {
    const W = 340, H = 196, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const items = cfg.items || (ctx.free ? Object.keys(ITEMS) : [cfg.item || 'candle']);
    let item = cfg.item && items.includes(cfg.item) ? cfg.item : items[0], act = cfg.done || null, undone = !!cfg.undone, k = act ? 1 : 0, raf = 0, frozen = fixed, said = '', tried = [];
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A change to a substance');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed) {
      if (items.length > 1) {
        chips = el('div', 'fc-chips', items.map((id) => `<button class="fc-chip" type="button" data-i="${id}">${cap(ITEMS[id].name)}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-i]'); if (!b || frozen || b.dataset.i === item) return; item = b.dataset.i; reset(); });
      }
      btns = el('div', 'fc-chips'); w.appendChild(btns);
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen) return;
        if (b.dataset.a) { act = b.dataset.a; undone = false; tried.push(`${item}:${act}`); said = 'act'; run(); }
        else if (b.dataset.u != null) { undone = true; said = 'undo'; paint(); ctx.changed(); }
        else if (b.dataset.r != null) reset();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function reset() { cancelAnimationFrame(raf); raf = 0; act = null; undone = false; k = 0; said = ''; paint(); ctx.changed(); }
    function run() {
      cancelAnimationFrame(raf); k = 0;
      if (S.reducedMotion()) { k = 1; paint(); ctx.changed(); return; }
      const t0 = performance.now(), D = 1600;
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / D); paint(); if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; ctx.changed(); } };
      raf = requestAnimationFrame(step); paint();
    }
    function paint() {
      const I = ITEMS[item], a = act ? I.acts[act] : null;
      stage.svg.innerHTML = changeArt(item, act, undone, k);
      stage.svg.setAttribute('aria-label', !a ? `${cap(I.name)}, before any change.` : undone ? `${cap(I.name)}: ${a.label.toLowerCase()}, then ${a.undo.toLowerCase()}. Now: ${a.back}.` : `${cap(I.name)}: ${a.label.toLowerCase()}. Now: ${a.now}.`);
      const list = [['Started as', cap(I.name), true]];
      if (a) list.push(['Now', cap(undone ? a.back : a.now), true]);
      if (a && undone && !cfg.hide) list.push(['New substance', a.made ? `yes: ${a.made}` : 'no', true]);
      read.innerHTML = rows(list);
      if (chips) chips.querySelectorAll('[data-i]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.i === item)); b.disabled = frozen || !!raf; });
      if (btns) {
        const running = !!raf;
        btns.innerHTML = !a ? Object.entries(I.acts).map(([id, x]) => `<button class="fc-chip" type="button" data-a="${id}">${x.label}</button>`).join('')
          : `${undone ? '' : `<button class="fc-chip" type="button" data-u>${a.undo}</button>`}<button class="fc-chip" type="button" data-r>Start again</button>`;
        btns.querySelectorAll('button').forEach((b) => { b.disabled = frozen || running; });
      }
      note.classList.remove('bad');
      if (!a) note.textContent = fixed ? `${cap(I.name)}, before any change.` : `Choose what to do to the ${I.name}.`;
      else if (raf) note.textContent = a.obs;
      else if (!undone) note.textContent = `${a.obs}${fixed ? '' : ` Now try to get the ${I.name} back.`}`;
      else note.textContent = a.undone + (ctx.free && a.word ? ` Word equation: ${a.word}.` : '');
    }
    paint();
    return {
      ready: () => !goal || (!!act && !raf),
      check() {
        if (!goal) return { ok: true };
        const I = ITEMS[item], a = act ? I.acts[act] : null;
        if (goal.item && item !== goal.item) return { ok: false, msg: `That was the ${I.name}. The task is about the ${ITEMS[goal.item].name}.` };
        if (!a) return { ok: false, msg: 'Choose a change first.' };
        if (goal.kind && a.kind !== goal.kind) return { ok: false, msg: a.kind === 'physical' ? `${a.label}: the ${I.name} can be got back, so no new substance formed. Try the other change.` : `${a.label}: that formed a new substance, ${a.made}. Try the other change.` };
        return { ok: true };
      },
      retry() { reset(); },
      reveal() {
        if (goal) { if (goal.item) item = goal.item; const e = Object.entries(ITEMS[item].acts).find(([, x]) => !goal.kind || x.kind === goal.kind); act = e[0]; }
        undone = false; k = 1; cancelAnimationFrame(raf); raf = 0; said = 'act'; paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- regroup: a reaction as atoms rearranged ---------- */
  const RX = {
    water: { word: 'hydrogen + oxygen → water', start: [['H2', 2], ['O2', 1]], make: ['H2O'], ans: { H2O: 2 } },
    methane: { word: 'methane + oxygen → carbon dioxide + water', start: [['CH4', 1], ['O2', 2]], make: ['CO2', 'H2O'], ans: { CO2: 1, H2O: 2 } },
    carbon: { word: 'carbon + oxygen → carbon dioxide', start: [['C', 1], ['O2', 1]], make: ['CO2'], ans: { CO2: 1 } },
    peroxide: { word: 'hydrogen peroxide → water + oxygen', start: [['H2O2', 2]], make: ['H2O', 'O2'], ans: { H2O: 2, O2: 1 } },
  };
  S.REGROUP = RX;
  const molOf = (fm) => (fm === 'C' ? { fm: 'C', name: 'carbon', atoms: [['C', 0, 0]], count: { C: 1, H: 0, O: 0, N: 0 } } : S.molecules[fm]);
  const EL = ['C', 'H', 'O', 'N'];
  const countList = (c) => EL.filter((e) => c[e]).map((e) => `${c[e]} ${A.ANAME[e]}`);
  const tally = (ids, atoms) => { const c = { C: 0, H: 0, O: 0, N: 0 }; ids.forEach((id) => { c[atoms[id].e]++; }); return c; };

  S.widget('regroup', (host, cfg, ctx) => {
    const W = 340, H = 238, SC = 1.12, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const keys = cfg.rxs ? (cfg.rxs === true ? Object.keys(RX) : cfg.rxs) : ctx.free ? Object.keys(RX) : null;
    let key = cfg.rx || 'water', R, atoms, reac, loose, prods, phase, raf = 0, frozen = fixed, said = '', bad = '';
    const w = el('div', 'nw fc'); host.appendChild(w);
    const st = el('div', 'fc-stage', `<svg class="fc-svg at-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Atoms in a reaction"></svg>`); w.appendChild(st);
    const svg = st.querySelector('svg');
    const eq = el('div', 'ch-eq'); w.appendChild(eq);
    const read = el('div', 'ch-tab'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed) {
      if (keys && keys.length > 1) {
        chips = el('div', 'fc-chips', keys.map((id) => `<button class="fc-chip" type="button" data-k="${id}">${cap(RX[id].word.split(' → ')[0])}</button>`).join(''));
        w.appendChild(chips);
        chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (!b || frozen || b.dataset.k === key) return; key = b.dataset.k; setup(); paint(); ctx.changed(); });
      }
      btns = el('div', 'fc-chips'); w.appendChild(btns);
      btns.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || frozen || raf) return;
        if (b.dataset.go != null) { phase = 'apart'; loose = reac.flat(); reac = []; said = 'apart'; bad = ''; move(); }
        else if (b.dataset.m) make(b.dataset.m);
        else if (b.dataset.r != null) { setup(); paint(); ctx.changed(); }
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function setup() {
      cancelAnimationFrame(raf); raf = 0;
      R = RX[key]; atoms = []; reac = []; loose = []; prods = []; phase = 'start'; said = ''; bad = '';
      R.start.forEach(([fm, n]) => { for (let i = 0; i < n; i++) { const ids = molOf(fm).atoms.map(([e]) => { atoms.push({ id: atoms.length, e, x: 0, y: 0, s: SC }); return atoms.length - 1; }); reac.push(ids); } });
      place(true);
    }
    /** Molecules (each a list of atom ids) flowed into rows inside a box. */
    function flow(groups, box, out) {
      for (const sc of [SC, 1, 0.9, 0.8, 0.7]) if (flowAt(groups, box, out, sc) || sc === 0.7) return;
    }
    function flowAt(groups, box, out, SC) {
      const items = groups.map((ids) => {
        const fm = ids.fm || null, m = fm ? molOf(fm) : null;
        const pos = m ? m.atoms.map(([e, x, y]) => [e, x, y]) : ids.map((id, i) => [atoms[id].e, 0, 0]);
        const xs = pos.map(([e, x]) => [x - A.RAD[e], x + A.RAD[e]]).flat(), ys = pos.map(([e, , y]) => [y - A.RAD[e], y + A.RAD[e]]).flat();
        return { ids, pos, w: (Math.max(...xs) - Math.min(...xs)) * SC, h: (Math.max(...ys) - Math.min(...ys)) * SC, x0: Math.min(...xs), y0: Math.min(...ys) };
      });
      const rowsL = []; let cur = [], cw = 0;
      items.forEach((it) => { if (cur.length && cw + 10 + it.w > box.w - 12) { rowsL.push(cur); cur = []; cw = 0; } cur.push(it); cw += (cur.length > 1 ? 10 : 0) + it.w; });
      if (cur.length) rowsL.push(cur);
      const rh = rowsL.map((r) => Math.max(...r.map((it) => it.h)));
      let y = box.y + (box.h - (rh.reduce((a, b) => a + b, 0) + 8 * (rowsL.length - 1))) / 2;
      const total = rh.reduce((a, b) => a + b, 0) + 8 * (rowsL.length - 1);
      if (total > box.h && SC > 0.7) return false;
      rowsL.forEach((r, ri) => {
        const tw = r.reduce((a, it) => a + it.w, 0) + 10 * (r.length - 1);
        let x = box.x + (box.w - tw) / 2;
        r.forEach((it) => { it.pos.forEach(([e, px, py], i) => { out[it.ids[i]] = [x + (px - it.x0) * SC, y + (rh[ri] - it.h) / 2 + (py - it.y0) * SC, SC]; }); x += it.w + 10; });
        y += rh[ri] + 8;
      });
      return true;
    }
    function targets() {
      const out = {};
      flow(reac.map((ids, i) => Object.assign(ids.slice(), { fm: R.start.flatMap(([fm, n]) => Array(n).fill(fm))[i] })), { x: 8, y: 26, w: 158, h: 118 }, out);
      flow(prods.map((p) => Object.assign(p.ids.slice(), { fm: p.fm })), { x: 174, y: 26, w: 158, h: 118 }, out);
      const gap = Math.min(34, 300 / Math.max(1, loose.length));
      loose.forEach((id, i) => { out[id] = [170 - ((loose.length - 1) * gap) / 2 + i * gap, 200, SC]; });
      return out;
    }
    function place() { const t = targets(); atoms.forEach((a) => { [a.x, a.y, a.s] = t[a.id]; }); }
    function move() {
      const t = targets(), from = atoms.map((a) => [a.x, a.y, a.s]);
      if (S.reducedMotion()) { place(); paint(); ctx.changed(); return; }
      const t0 = performance.now(), D = 520;
      const step = (now) => {
        if (!host.isConnected) return;
        const p = Math.min(1, (now - t0) / D), e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        atoms.forEach((a, i) => { a.x = from[i][0] + (t[a.id][0] - from[i][0]) * e; a.y = from[i][1] + (t[a.id][1] - from[i][1]) * e; a.s = from[i][2] + (t[a.id][2] - from[i][2]) * e; });
        paint();
        if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; paint(); ctx.changed(); }
      };
      raf = requestAnimationFrame(step); paint();
    }
    function make(fm) {
      const m = molOf(fm), need = m.count, have = tally(loose, atoms);
      const short = EL.filter((e) => need[e] > have[e]);
      if (short.length) {
        const atomsOf = (c) => EL.filter((e) => c[e]).map((e) => `${c[e]} ${A.ANAME[e]} atom${c[e] === 1 ? '' : 's'}`);
        bad = `Not enough loose atoms for ${m.name}: it needs ${andList(atomsOf(need))}, and ${andList(short.map((e) => (have[e] ? `only ${have[e]} ${A.ANAME[e]} atom${have[e] === 1 ? ' is' : 's are'}` : `no ${A.ANAME[e]} atoms are`)))} left.`;
        paint(); return;
      }
      const ids = m.atoms.map(([e]) => { const i = loose.findIndex((id) => atoms[id].e === e); return loose.splice(i, 1)[0]; });
      prods.push({ fm, ids }); said = fm; bad = ''; move();
    }
    const stuck = () => loose.length && R.make.every((fm) => EL.some((e) => molOf(fm).count[e] > tally(loose, atoms)[e]));
    function paint() {
      const start = tally(atoms.map((a) => a.id), atoms), inP = tally(prods.flatMap((p) => p.ids), atoms), lz = tally(loose, atoms);
      let h = `<rect class="chbox" x="6" y="6" width="162" height="142" rx="10"/><rect class="chbox" x="172" y="6" width="162" height="142" rx="10"/><rect class="chbox" x="6" y="156" width="328" height="76" rx="10"/>`;
      h += `<text x="14" y="21">Reactants</text><text x="180" y="21">Products</text><text x="14" y="171">Loose atoms</text>`;
      if (phase === 'start') h += `<text x="253" y="82" text-anchor="middle" class="sm">built from the</text><text x="253" y="98" text-anchor="middle" class="sm">same atoms</text>`;
      if (phase === 'apart' && !loose.length && !raf) h += `<text x="170" y="204" text-anchor="middle" class="sm">none: every atom is in a product</text>`;
      const order = reac.flat().concat(loose, prods.flatMap((p) => p.ids));
      order.forEach((id) => { const a = atoms[id]; h += A.atomSVG(a.e, a.x, a.y, a.s); });
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `${R.word}. Reactants: ${reac.length ? andList(R.start.map(([fm, n]) => `${n} ${molOf(fm).name} ${fm === 'C' ? 'atom' : 'molecule'}${n === 1 ? '' : 's'}`)) : 'none left'}. Loose: ${loose.length ? andList(countList(lz)) + ' atoms' : 'none'}. Products: ${prods.length ? andList(prods.map((p) => molOf(p.fm).name)) : 'none yet'}.`);
      eq.textContent = R.word;
      const els = EL.filter((e) => start[e]);
      read.innerHTML = '<span></span><i>at the start</i><i>loose</i><i>in products</i>' + els.map((e) => `<span>${cap(A.ANAME[e])} atoms</span><b>${start[e]}</b><b>${phase === 'apart' ? lz[e] : 0}</b><b>${inP[e]}</b>`).join('');
      if (chips) chips.querySelectorAll('[data-k]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.k === key)); b.disabled = frozen || !!raf; });
      if (btns) {
        btns.innerHTML = phase === 'start' ? '<button class="fc-chip" type="button" data-go>Break the molecules apart</button>'
          : R.make.map((fm) => `<button class="fc-chip" type="button" data-m="${fm}">Make ${molOf(fm).name}</button>`).join('') + '<button class="fc-chip" type="button" data-r>Start again</button>';
        btns.querySelectorAll('button').forEach((b) => { b.disabled = frozen || !!raf || (b.dataset.m && !loose.length); });
      }
      note.classList.toggle('bad', !!bad);
      if (bad) note.textContent = bad + (stuck() ? ' No product can use the atoms that are left. Start again and build in another order.' : '');
      else if (phase === 'start') note.textContent = fixed ? `${R.word}.` : 'Break the molecules apart to free their atoms.';
      else if (!prods.length) note.textContent = 'Every bond in the reactants is broken: the atoms are loose. Build the products from them.';
      else if (!loose.length) note.textContent = `Every atom is used and none is left over: the same ${andList(countList(start))} atoms as at the start, rearranged into new substances.`;
      else if (stuck()) note.textContent = `${andList(countList(lz))} atoms are left, and no product can use them. Start again and build in another order.`;
      else { const m = molOf(said); note.textContent = `One molecule of ${m.name}: ${andList(EL.filter((e) => m.count[e]).map((e) => `${m.count[e]} ${A.ANAME[e]} atom${m.count[e] === 1 ? '' : 's'}`))}. Still loose: ${andList(countList(lz))}.`; }
    }
    setup(); paint();
    return {
      ready: () => !goal || (phase === 'apart' && prods.length > 0 && !raf),
      check() {
        if (!goal) return { ok: true };
        if (phase === 'start') return { ok: false, msg: 'Break the molecules apart first.' };
        if (loose.length) return { ok: false, msg: `${andList(countList(tally(loose, atoms)))} atom${loose.length === 1 ? ' is' : 's are'} still loose. Every atom must end up in a product.` };
        return { ok: true };
      },
      retry() { setup(); paint(); },
      reveal() {
        setup(); phase = 'apart'; loose = reac.flat(); reac = [];
        Object.entries(R.ans).forEach(([fm, n]) => { for (let i = 0; i < n; i++) { const m = molOf(fm); prods.push({ fm, ids: m.atoms.map(([e]) => { const j = loose.findIndex((id) => atoms[id].e === e); return loose.splice(j, 1)[0]; }) }); } });
        said = R.make[R.make.length - 1]; place(); paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- massflask: the total mass, open or sealed ---------- */
  const MRX = {
    fizz: { name: 'Marble chips and acid', short: 'Marble chips and acid', word: 'calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide', m0: 152.4, dm: -0.88, sealable: true },
    precip: { name: 'Two solutions mixed', short: 'Two solutions', word: 'copper sulfate + sodium hydroxide → copper hydroxide + sodium sulfate', m0: 148.6, dm: 0, sealable: true },
    burn: { name: 'Magnesium heated in air', short: 'Magnesium in air', word: 'magnesium + oxygen → magnesium oxide', m0: 24.86, dm: 0.16, sealable: false },
  };
  S.MASSFLASK = MRX;

  S.widget('massflask', (host, cfg, ctx) => {
    const W = 340, H = 214, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const keys = cfg.rxs ? (cfg.rxs === true ? Object.keys(MRX) : cfg.rxs) : ctx.free ? Object.keys(MRX) : null;
    let key = cfg.rx || 'fizz', lid = cfg.lid || 'open', phase = cfg.at === 'end' ? 'after' : 'before', k = phase === 'after' ? 1 : 0, raf = 0, frozen = fixed;
    const lidsOn = () => (cfg.lids || ctx.free) && MRX[key].sealable;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A reaction on a balance');
    const eq = el('div', 'ch-eq'); w.appendChild(eq);
    const read = el('div', 'fc-read'); w.appendChild(read);
    let rxc = null, lidc = null, btns = null;
    if (!fixed) {
      if (keys && keys.length > 1) { rxc = el('div', 'fc-chips', keys.map((id) => `<button class="fc-chip" type="button" data-k="${id}">${MRX[id].short}</button>`).join('')); w.appendChild(rxc); }
      lidc = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-l="open">Open flask</button><button class="fc-chip" type="button" data-l="sealed">Stopper in</button>'); w.appendChild(lidc);
      btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns);
      if (rxc) rxc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (!b || frozen || raf || b.dataset.k === key) return; key = b.dataset.k; reset(); });
      lidc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-l]'); if (!b || frozen || raf || b.dataset.l === lid) return; lid = b.dataset.l; reset(); });
      btns.querySelector('button').addEventListener('click', () => { if (frozen || raf) return; if (phase === 'after') reset(); else run(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const sealed = () => lid === 'sealed' && MRX[key].sealable;
    const dmEff = () => (key === 'fizz' && sealed() ? 0 : MRX[key].dm);
    function reset() { cancelAnimationFrame(raf); raf = 0; phase = 'before'; k = 0; paint(); ctx.changed(); }
    function run() {
      phase = 'running'; k = 0;
      if (S.reducedMotion()) { k = 1; phase = 'after'; paint(); ctx.changed(); return; }
      const t0 = performance.now(), D = key === 'burn' ? 3600 : 3000;
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / D); paint(); if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; phase = 'after'; paint(); ctx.changed(); } };
      raf = requestAnimationFrame(step); paint();
    }
    function mass() {
      const R = MRX[key];
      if (key === 'burn') { if (phase === 'running' && k > 0.15 && k < 0.85) return null; return R.m0 + (phase === 'before' || (phase === 'running' && k <= 0.15) ? 0 : R.dm); }
      const p = phase === 'before' ? 0 : phase === 'after' ? 1 : Math.min(1, k * 1.25);
      return R.m0 + dmEff() * p;
    }
    function art() {
      const R = MRX[key], m = mass(), by = 196;
      let h = `<line class="chbench" x1="10" y1="${by}" x2="330" y2="${by}"/>`;
      // the balance
      h += `<rect class="post" x="96" y="${by - 22}" width="148" height="22" rx="4"/><rect class="metal" x="108" y="${by - 28}" width="124" height="6" rx="2"/><rect class="chdisp" x="136" y="${by - 18}" width="68" height="15" rx="2"/>`;
      h += `<text class="chlcd" x="200" y="${by - 6}" text-anchor="end">${m == null ? '0.00' : g2(m)}</text><text x="210" y="${by - 6}" class="sm">g</text>`;
      const pan = by - 28;
      if (key === 'burn') {
        const off = phase === 'running' && k > 0.15 && k < 0.85;
        const cx = off ? 64 : 170, cy = off ? 134 : pan;
        if (off) h += `<path class="chline" d="M40 ${cy + 4}L30 ${by}M88 ${cy + 4}L98 ${by}M36 ${cy + 4}H92"/>${burner(64, by)}`;
        const done = phase === 'after' || (phase === 'running' && k >= 0.5);
        h += `<path class="chglass" d="M${cx - 24} ${cy - 30}L${cx - 18} ${cy}H${cx + 18}L${cx + 24} ${cy - 30}Z" style="fill:color-mix(in srgb,var(--ink) 6%,var(--paper))"/>`;
        h += done ? `<path d="M${cx - 17} ${cy - 3}Q${cx} ${cy - 13} ${cx + 17} ${cy - 3}Z" style="fill:#f4f2ec;stroke:var(--ink2);stroke-width:1"/>` : `<path d="M${cx - 14} ${cy - 6}l5 -6 5 6 5 -6 5 6 5 -6 4 5" style="fill:none;stroke:#8b8d92;stroke-width:2.2;stroke-linejoin:round"/>`;
        h += `<rect class="metal" x="${cx - 27}" y="${cy - (off ? 44 : 36)}" width="54" height="5" rx="2"/>`;
        if (off && k > 0.3 && k < 0.7) h += `<circle cx="${cx}" cy="${cy - 18}" r="16" style="fill:#fffbe8;opacity:.85"/>`;
        h += label(off ? 64 : 170, off ? 62 : pan - 52, done ? 'white powder' : 'magnesium ribbon');
        if (off) h += label(250, 100, 'heated, lid lifted', 'middle') + label(250, 116, 'now and then', 'middle');
      } else {
        const nx = 170, top = 70, bw = 54;
        h += `<path class="chglass" d="M${nx - 11} ${top}V${top + 30}L${nx - bw} ${pan - 4}Q${nx - bw} ${pan} ${nx - bw + 4} ${pan}H${nx + bw - 4}Q${nx + bw} ${pan} ${nx + bw} ${pan - 4}L${nx + 11} ${top + 30}V${top}"/>`;
        const lvl = pan - 30, xl = nx - 11 - (bw - 11) * ((lvl - top - 30) / (pan - 4 - top - 30));
        const mixed = phase !== 'before', cloudy = key === 'precip' && mixed;
        const liq = key === 'precip' ? (mixed ? `fill:color-mix(in srgb,#5b8fd0 ${f(40 - 18 * k)}%,var(--paper))` : 'fill:color-mix(in srgb,#3a6fc4 40%,var(--paper))') : '';
        h += `<path class="chwater" d="M${f(xl)} ${lvl}H${f(2 * nx - xl)}L${nx + bw - 1.5} ${pan - 4}Q${nx + bw - 1.5} ${pan - 1.5} ${nx + bw - 5} ${pan - 1.5}H${nx - bw + 5}Q${nx - bw + 1.5} ${pan - 1.5} ${nx - bw + 1.5} ${pan - 4}Z"${liq ? ` style="${liq}"` : ''}/>`;
        if (cloudy) for (let i = 0; i < 16; i++) h += `<circle cx="${f(nx - 40 + ((i * 23) % 80))}" cy="${f(pan - 6 - ((i * 13) % 20) * Math.max(0.2, 1 - k))}" r="2.4" style="fill:#7fb2e8;stroke:#3a6fc4;stroke-width:.6"/>`;
        // the small tube inside: upright before, tipped once mixed
        if (!mixed) {
          h += `<rect class="chglass" x="${nx - 7}" y="${pan - 60}" width="14" height="54" rx="6"/>`;
          h += key === 'fizz' ? [0, 1, 2, 3].map((i) => `<rect x="${nx - 5.5 + (i % 2) * 5.5}" y="${pan - 18 - Math.floor(i / 2) * 7}" width="5.5" height="5" rx="1.5" style="fill:#e8e4da;stroke:var(--ink2);stroke-width:.8"/>`).join('') + label(nx + 62, pan - 44, 'marble chips', 'start')
            : `<rect x="${nx - 5.5}" y="${pan - 32}" width="11" height="24" rx="4" class="chwater"/>${label(nx + 62, pan - 44, 'sodium hydroxide', 'start')}`;
          h += label(nx - 62, pan - 44, key === 'fizz' ? 'acid' : 'copper sulfate', 'end');
        } else {
          h += `<rect class="chglass" x="${nx + 8}" y="${pan - 30}" width="14" height="44" rx="6" transform="rotate(62 ${nx + 15} ${pan - 8})"/>`;
          if (key === 'fizz') {
            const left = phase === 'after' ? 0 : Math.max(0, 4 - Math.floor(k * 5));
            for (let i = 0; i < left; i++) h += `<rect x="${nx - 24 + i * 9}" y="${pan - 9}" width="6" height="5" rx="1.5" style="fill:#e8e4da;stroke:var(--ink2);stroke-width:.8"/>`;
            if (phase === 'running') {
              for (let i = 0; i < 9; i++) { const yy = pan - 8 - ((k * 220 + i * 17) % (pan - lvl - 4)); h += `<circle class="chbub" cx="${nx - 30 + ((i * 19) % 60)}" cy="${f(yy)}" r="${2 + (i % 3) * 0.6}"/>`; }
              if (!sealed()) { for (let i = 0; i < 4; i++) { const yy = top + 20 - ((k * 160 + i * 14) % 56); h += `<circle class="chbub" cx="${nx - 4 + (i % 2) * 8}" cy="${f(yy)}" r="2.2"/>`; } }
            }
          }
          if (key === 'precip' && phase !== 'running') h += label(nx - 58, pan - 10, 'blue solid', 'end');
        }
        if (sealed()) h += `<path class="chstop" d="M${nx - 13} ${top - 12}H${nx + 13}L${nx + 11} ${top + 8}H${nx - 11}Z"/>`;
        if (key === 'fizz' && phase !== 'before') h += label(nx, top - 22, sealed() ? 'carbon dioxide trapped' : 'carbon dioxide escapes');
      }
      return h;
    }
    function paint() {
      const R = MRX[key], m = mass();
      stage.svg.innerHTML = art();
      stage.svg.setAttribute('aria-label', `${R.name}${R.sealable ? (sealed() ? ', in a flask with a stopper' : ', in an open flask') : ''}, on a balance reading ${m == null ? 'nothing while it is being heated' : `${g2(m)} g`}.`);
      eq.textContent = R.word;
      const list = [['Mass at the start', `${g2(R.m0)} g`]];
      if (phase !== 'before') list.push(['Mass now', m == null ? 'being heated' : `${g2(m)} g`]);
      if (phase === 'after') { const d = +dmEff().toFixed(2); list.push(['Change', d === 0 ? 'none' : `${g2(Math.abs(d))} g ${d < 0 ? 'less' : 'more'}`, true]); }
      read.innerHTML = rows(list);
      if (rxc) rxc.querySelectorAll('[data-k]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.k === key)); b.disabled = frozen || !!raf; });
      if (lidc) { lidc.style.display = lidsOn() ? '' : 'none'; lidc.querySelectorAll('[data-l]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.l === lid)); b.disabled = frozen || !!raf; }); }
      if (btns) { const b = btns.querySelector('button'); b.textContent = phase === 'after' ? 'Start again' : key === 'burn' ? 'Heat it, then weigh it' : 'Tip the tube to mix them'; b.disabled = frozen || !!raf; }
      note.classList.remove('bad');
      if (phase === 'before') note.textContent = fixed ? R.name + '.' : key === 'burn' ? 'The crucible, its lid and the magnesium are weighed. Heat it, then weigh it again.' : `Everything is on the balance${R.sealable ? (sealed() ? ', with a stopper in the flask' : ', in an open flask') : ''}. Mix them and watch the reading.`;
      else if (phase === 'running') note.textContent = key === 'burn' ? 'The magnesium burns with a very bright white light.' : key === 'fizz' ? 'The marble chips fizz as the acid reacts with them.' : 'A blue solid appears where the two solutions meet.';
      else if (key === 'fizz') note.textContent = sealed() ? `The stopper kept the carbon dioxide in. The total stayed at ${g2(R.m0)} g: the atoms were rearranged, and none left the flask.` : `The carbon dioxide bubbled out of the open flask. The total fell by 0.88 g: the gas took its mass into the air.`;
      else if (key === 'precip') note.textContent = `A pale blue solid formed. No gas formed, so nothing could escape, and the total stayed at ${g2(R.m0)} g.`;
      else note.textContent = 'The magnesium became a white powder. The total rose by 0.16 g: oxygen from the air joined the magnesium.';
    }
    paint();
    return {
      ready: () => !goal || phase === 'after',
      check() {
        if (!goal) return { ok: true };
        if (goal.rx && key !== goal.rx) return { ok: false, msg: `That run was ${MRX[key].name.toLowerCase()}. The task is about ${MRX[goal.rx].name.toLowerCase()}.` };
        const d = dmEff(), got = d === 0 ? 'same' : d < 0 ? 'less' : 'more';
        if (goal.show && got !== goal.show) return { ok: false, msg: got === 'less' ? 'The total fell: the gas escaped from the open flask, so not everything that reacted was weighed. How could you keep it in?' : got === 'same' ? 'The total stayed the same this time. The task needs a run where it changes.' : 'The total rose.' };
        return { ok: true };
      },
      retry() { reset(); },
      reveal() { if (goal) { if (goal.rx) key = goal.rx; if (goal.show === 'same' && key === 'fizz') lid = 'sealed'; if (goal.show === 'less') lid = 'open'; } cancelAnimationFrame(raf); raf = 0; phase = 'after'; k = 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- indicator: litmus, Universal Indicator and plant extracts ---------- */
  const SOLS = {
    hcl: ['dilute hydrochloric acid', 'hydrochloric acid', 1],
    lemon: ['lemon juice', 'lemon juice', 2],
    vinegar: ['vinegar', 'vinegar', 3],
    water: ['distilled water', 'distilled water', 7],
    salt: ['salt solution', 'salt solution', 7],
    sugar: ['sugar solution', 'sugar solution', 7],
    soda: ['baking soda solution', 'baking soda', 8],
    antacid: ['antacid in water', 'antacid', 9],
    soap: ['soap solution', 'soap solution', 10],
    ammonia: ['ammonia solution', 'ammonia', 11],
    naoh: ['dilute sodium hydroxide', 'sodium hydroxide', 13],
  };
  const LIT = { red: '#c4453f', blue: '#3f63b3' };
  const UI = { 1: ['red', '#d8342a'], 2: ['red', '#e2472c'], 3: ['orange', '#ef7d2d'], 4: ['orange', '#f2a032'], 5: ['yellow', '#efcf3a'], 6: ['yellow', '#d3d03c'], 7: ['green', '#4fa83e'], 8: ['blue green', '#2f9a7a'], 9: ['blue', '#2b84b4'], 10: ['blue', '#2c5fae'], 11: ['dark blue', '#34449e'], 12: ['violet', '#55389c'], 13: ['violet', '#682f90'], 14: ['violet', '#5a2878'] };
  const strength = (p) => (p <= 3 ? 'strongly acidic' : p <= 6 ? 'weakly acidic' : p === 7 ? 'neutral' : p <= 10 ? 'weakly alkaline' : 'strongly alkaline');
  const PEA = (p) => (p <= 3 ? ['pink', '#d0428f'] : p <= 6 ? ['purple', '#7a4bb0'] : p === 7 ? ['blue', '#3557c0'] : p <= 10 ? ['blue green', '#2f8a8a'] : ['green', '#5f9a35']);
  const CAB = (p) => (p <= 2 ? ['red', '#c8233f'] : p <= 4 ? ['pink', '#d0507e'] : p <= 6 ? ['violet', '#9a4a9a'] : p === 7 ? ['purple', '#6b4a9e'] : p <= 9 ? ['blue', '#3d5fb0'] : p <= 12 ? ['green', '#3f9a5e'] : ['yellow', '#c9b52f']);
  const TESTS = {
    blue: { name: 'Blue litmus', paper: true, res: (p) => (p < 7 ? ['red', LIT.red, 'turns red'] : ['blue', LIT.blue, 'stays blue']) },
    red: { name: 'Red litmus', paper: true, res: (p) => (p > 7 ? ['blue', LIT.blue, 'turns blue'] : ['red', LIT.red, 'stays red']) },
    ui: { name: 'Universal Indicator', res: (p) => [UI[p][0], UI[p][1], `${UI[p][0]}: ${strength(p)}`] },
    pea: { name: 'Butterfly pea', res: (p) => { const r = PEA(p); return [r[0], r[1], `turns ${r[0]}`]; } },
    cabbage: { name: 'Red cabbage', res: (p) => { const r = CAB(p); return [r[0], r[1], `turns ${r[0]}`]; } },
  };
  S.INDICATORS = { SOLS, TESTS, UI, strength };

  S.widget('indicator', (host, cfg, ctx) => {
    const fixed = !!cfg.static || !!cfg.chartOnly;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const sols = (cfg.sols || (ctx.free ? ['hcl', 'lemon', 'water', 'soda', 'soap', 'naoh'] : ['lemon', 'vinegar', 'water', 'salt', 'soap', 'soda'])).slice(0, 6);
    const tests = cfg.tests || (ctx.free ? Object.keys(TESTS) : ['blue', 'red']);
    const res = {}; sols.forEach((s) => { res[s] = { liq: null, done: [] }; });
    if (cfg.done) Object.entries(cfg.done).forEach(([s, list]) => { if (res[s]) list.forEach((t) => apply(s, t)); });
    let sel = cfg.sel || sols[0], frozen = fixed, last = '';
    const chartOn = () => cfg.chartOnly || cfg.chart || tests.includes('ui') || sols.some((s) => res[s].liq === 'ui');
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, 340, 200, 'Test tubes of solutions');
    const read = el('div', 'fc-read'); if (!cfg.chartOnly) w.appendChild(read);
    let solc = null, testc = null;
    if (!fixed) {
      w.appendChild(el('div', 'ch-lab', 'Solution'));
      solc = el('div', 'fc-chips', sols.map((s) => `<button class="fc-chip" type="button" data-s="${s}">${cap(SOLS[s][1])}</button>`).join('')); w.appendChild(solc);
      w.appendChild(el('div', 'ch-lab', 'Test it with'));
      testc = el('div', 'fc-chips', tests.map((t) => `<button class="fc-chip" type="button" data-t="${t}">${TESTS[t].name}</button>`).join('')); w.appendChild(testc);
      solc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen) return; sel = b.dataset.s; last = ''; paint(); });
      testc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-t]'); if (!b || frozen) return; apply(sel, b.dataset.t); last = b.dataset.t; paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); if (!cfg.chartOnly) w.appendChild(note);
    function apply(s, t) { const r = res[s]; if (!r.done.includes(t)) r.done.push(t); if (!TESTS[t].paper) r.liq = t; }
    function chart(y0) {
      const x0 = 16, cw = 22;
      let h = `<text x="${x0}" y="${y0 - 6}" class="sm">Universal Indicator colour chart</text>`;
      for (let p = 1; p <= 14; p++) h += `<rect x="${x0 + (p - 1) * cw}" y="${y0}" width="${cw}" height="16" style="fill:${UI[p][1]};stroke:var(--paper);stroke-width:1"/><text x="${x0 + (p - 0.5) * cw}" y="${y0 + 30}" text-anchor="middle" class="sm">${p}</text>`;
      h += `<text x="${x0 + 3 * cw}" y="${y0 + 46}" text-anchor="middle" class="sm">acidic</text><text x="${x0 + 6.5 * cw}" y="${y0 + 46}" text-anchor="middle" class="sm">neutral</text><text x="${x0 + 11 * cw}" y="${y0 + 46}" text-anchor="middle" class="sm">alkaline</text>`;
      return h;
    }
    function paint() {
      let h = '', Hh;
      if (cfg.chartOnly) { h = chart(26); Hh = 80; }
      else {
        const n = sols.length, sp = 340 / n, top = 14, th = 84;
        sols.forEach((s, i) => {
          const cx = sp * (i + 0.5), r = res[s], p = SOLS[s][2];
          const col = r.liq ? TESTS[r.liq].res(p)[1] : null;
          h += `<path class="chglass" d="M${f(cx - 12)} ${top}V${top + th - 12}A12 12 0 0 0 ${f(cx + 12)} ${top + th - 12}V${top}"/>`;
          h += `<path d="M${f(cx - 10.5)} ${top + 30}V${top + th - 12}A10.5 10.5 0 0 0 ${f(cx + 10.5)} ${top + th - 12}V${top + 30}Z" ${col ? `style="fill:${col};stroke:none"` : 'class="chwater"'}/>`;
          if (s === sel && !fixed) h += `<rect class="chsel" x="${f(cx - sp / 2 + 3)}" y="4" width="${f(sp - 6)}" height="${top + th + 58}" rx="10"/>`;
          ['blue', 'red'].forEach((t, j) => { if (r.done.includes(t)) { const c = TESTS[t].res(p)[1]; h += `<rect x="${f(cx - 15 + j * 16)}" y="${top + th + 8}" width="14" height="18" rx="2" style="fill:${c};stroke:var(--ink2);stroke-width:.8"/>`; } });
          const words = SOLS[s][1].split(' '), l1 = words.length > 1 ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : words[0], l2 = words.length > 1 ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';
          const room = sp - 6, fit = (t) => (t.length * 5.6 > room ? ` textLength="${f(room)}" lengthAdjust="spacingAndGlyphs"` : '');
          const half = Math.min(room, Math.max(l1.length, l2.length) * 5.6) / 2 + 2, lx = Math.max(half, Math.min(340 - half, cx));
          h += `<text x="${f(lx)}" y="${top + th + 40}" text-anchor="middle" class="sm"${fit(l1)}>${l1}</text>${l2 ? `<text x="${f(lx)}" y="${top + th + 53}" text-anchor="middle" class="sm"${fit(l2)}>${l2}</text>` : ''}`;
        });
        Hh = top + th + 66;
        if (sols.some((s) => res[s].done.some((t) => TESTS[t].paper))) { h += `<text x="170" y="${Hh + 12}" text-anchor="middle" class="sm">litmus papers: blue on the left, red on the right</text>`; Hh += 18; }
        if (chartOn()) { h += chart(Hh + 22); Hh += 74; }
        else Hh += 4;
      }
      stage.svg.setAttribute('viewBox', `0 0 340 ${Hh}`);
      stage.svg.innerHTML = h;
      const desc = sols.map((s) => { const r = res[s], p = SOLS[s][2]; return r.done.length ? `${SOLS[s][0]}: ${r.done.map((t) => `${TESTS[t].name} ${TESTS[t].res(p)[2]}`).join(', ')}` : `${SOLS[s][0]}: not tested`; });
      stage.svg.setAttribute('aria-label', cfg.chartOnly ? 'The Universal Indicator colour chart: red at 1, through orange and yellow to green at 7, then blue and violet up to 14. Below 7 is acidic, 7 neutral, above 7 alkaline.' : desc.join('. ') + '.');
      if (!cfg.chartOnly) {
        const r = res[sel], p = SOLS[sel][2];
        const list = [[cap(SOLS[sel][0]), r.done.length ? '' : 'not tested yet', true]].concat(r.done.map((t) => [TESTS[t].name, TESTS[t].res(p)[2], true]));
        read.innerHTML = rows(list);
        if (solc) solc.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === sel)); b.disabled = frozen; });
        if (testc) testc.querySelectorAll('[data-t]').forEach((b) => { b.disabled = frozen; });
        note.classList.remove('bad');
        if (last) {
          const T = TESTS[last], x = T.res(p);
          const N = cap(SOLS[sel][0]);
          note.textContent = last === 'blue' ? (p < 7 ? `${N} turns blue litmus red.` : `${N} leaves blue litmus blue.`) : last === 'red' ? (p > 7 ? `${N} turns red litmus blue.` : `${N} leaves red litmus red.`) : last === 'ui' ? `With Universal Indicator, ${SOLS[sel][0]} turns ${x[0]}: ${strength(p)}.` : `With ${last === 'pea' ? 'butterfly pea' : 'red cabbage'} extract, ${SOLS[sel][0]} turns ${x[0]}.`;
        } else note.textContent = fixed ? '' : `Choose a solution, then a test. ${tests.length > 1 ? 'Each test uses a fresh sample.' : ''}`.trim();
      }
    }
    paint();
    return {
      ready: () => !goal || sols.some((s) => res[s].done.length),
      check() {
        if (!goal || !goal.each) return { ok: true };
        const miss = sols.filter((s) => goal.each.some((t) => !res[s].done.includes(t)));
        if (miss.length) return { ok: false, msg: `Not yet tested with ${andList(goal.each.map((t) => TESTS[t].name))}: ${andList(miss.map((s) => SOLS[s][0]))}.` };
        return { ok: true };
      },
      retry() {},
      reveal() { if (goal && goal.each) sols.forEach((s) => goal.each.forEach((t) => apply(s, t))); last = ''; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
    };
  });
})();
