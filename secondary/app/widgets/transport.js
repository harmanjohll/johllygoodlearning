/* =========================================================
   Secondary Studio · widgets/transport.js
   Transport systems in living things (Lower Secondary Science
   topic 15).
   reach:     a body drawn as a block of cells, 12 long and 2 to 10
              thick, in water full of oxygen. Oxygen diffuses in
              from the surface, but in the time the cells need it,
              it reaches only cells within 2 of the surface (or of a
              blood vessel) before the cells on the way use it up.
              Blood vessels carry it deep into a thick body.
   bloodloop: the heart, the lungs and the body organs joined by
              arteries, veins and capillaries, drawn as a schematic,
              not as anatomy. Follow the blood once round, or name
              each vessel from the way its blood flows.
   capillary: a capillary beside muscle cells. Oxygen and digested
              food diffuse out of the blood into the cells, and
              carbon dioxide diffuses in; a working muscle takes in
              more; with the blood supply blocked, nothing new
              arrives and the cells run short.
   celery:    a stalk of celery stood in red dye for 0 to 6 hours,
              then cut across low down, halfway, near the top or at
              a leaf. The dye shows only in the xylem, as small spots
              near the edge, and in the veins of a leaf once it has
              risen that far (5 cm an hour, illustrative).
   plant:     a young tree. Show the xylem (water and mineral salts
              up from the roots) or the phloem (food from the leaves
              to every part); or give it a fault (salty soil, a
              fungus in the xylem, a ring of bark removed) and wait a
              few weeks to see what fails.
   roothair:  a root hair cell in soil water, after rain or after
              the sea has flooded the field. Water moves through the
              membrane by osmosis, into the cell from dilute soil
              water, out of it into very salty soil water.
   Loads after forces.js (Studio.fc). The numbers (a reach of 2
   cells, the dots of oxygen) are illustrative, chosen to show the
   pattern, not measured. So are the dye's rate and the dots of
   water in the root hair cell.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { rows, stageOf, stepper, arrow } = S.fc;
  const label = (x, y, t, anchor = 'middle', cls = 'halo') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const OXY = '#c2453a', POOR = '#4a6fa5', DYE = '#c2453a', WATER = '#3b82c4', FOOD = '#d08a2a', SOIL = '#8a6a4a';

  S.css('transport', `
.fc-svg .trwater{fill:color-mix(in srgb,${POOR} 9%,var(--paper));stroke:var(--line2);stroke-width:1}
.fc-svg .trcell{fill:color-mix(in srgb,var(--subj) 10%,var(--paper));stroke:color-mix(in srgb,var(--subj) 45%,var(--paper));stroke-width:1}
.fc-svg .trcell.ok{fill:color-mix(in srgb,${OXY} 30%,var(--paper));stroke:color-mix(in srgb,${OXY} 55%,var(--paper))}
.fc-svg .trcell.short{fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:color-mix(in srgb,var(--ink) 45%,var(--paper))}
.fc-svg .trbody{fill:none;stroke:var(--subj);stroke-width:2}
.fc-svg .trves{fill:none;stroke:${OXY};stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .trox{fill:${OXY};opacity:.75}
.fc-svg .trheart{fill:color-mix(in srgb,${OXY} 16%,var(--paper));stroke:${OXY};stroke-width:2}
.fc-svg .trrich{fill:none;stroke:${OXY};stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .trpoor{fill:none;stroke:${POOR};stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .trcap{fill:none;stroke-width:2;stroke-linecap:round}
.fc-svg .trorgan{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.fc-svg .trhit{fill:none;stroke:transparent;stroke-width:24;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .trtap{cursor:pointer}
.fc-svg .trtap:focus{outline:none}
.fc-svg .trtap .trring{fill:none;stroke:none}
.fc-svg .trtap:focus-visible .trring,.fc-svg .trtap.sel .trring{stroke:var(--subj);stroke-width:2;stroke-dasharray:3 3}
.fc-svg .trtag{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.fc-svg .trtag.sel{stroke:var(--subj);stroke-width:2.2}
.fc-svg text.trtagt{font:700 12px var(--text);fill:var(--ink)}
.fc-svg text.trtagn{font:600 11.5px var(--text);fill:var(--subj)}
.fc-svg .trarr{fill:var(--ink2)}
.fc-svg .trdot{fill:var(--subj);stroke:var(--paper);stroke-width:2}
.fc-svg .trglow{fill:none;stroke:var(--subj);stroke-width:14;stroke-linecap:round;stroke-linejoin:round;opacity:.22}
.fc-svg .trtube{fill:color-mix(in srgb,${OXY} 8%,var(--paper));stroke:${OXY};stroke-width:2}
.fc-svg .trmus{fill:color-mix(in srgb,var(--subj) 12%,var(--paper));stroke:color-mix(in srgb,var(--subj) 55%,var(--paper));stroke-width:1.4}
.fc-svg .tro2{fill:${OXY}}
.fc-svg .trco2{fill:#7d8a96;stroke:#56616b;stroke-width:1}
.fc-svg .trglu{fill:#e2b04a;stroke:#9a7426;stroke-width:1}
.fc-svg .trplug{fill:color-mix(in srgb,var(--ink) 70%,var(--paper))}
.fc-svg .trnet{stroke:var(--ink);stroke-width:2;stroke-linecap:round;fill:none}
.fc-svg .trneth{fill:var(--ink)}
.fc-svg .trbeaker{fill:none;stroke:var(--ink2);stroke-width:1.6}
.fc-svg .trdye{fill:color-mix(in srgb,${DYE} 55%,var(--paper))}
.fc-svg .trstalk{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:color-mix(in srgb,var(--subj) 70%,var(--paper));stroke-width:1.4}
.fc-svg .trleaf{fill:color-mix(in srgb,var(--subj) 45%,var(--paper));stroke:var(--subj);stroke-width:1.2}
.fc-svg .trleaf.wilt{fill:color-mix(in srgb,#b8a040 45%,var(--paper));stroke:#8f7a2c}
.fc-svg .trvein{fill:none;stroke:color-mix(in srgb,var(--subj) 70%,var(--paper));stroke-width:1.4;stroke-linecap:round}
.fc-svg .trvein.dyed{stroke:${DYE};stroke-width:2}
.fc-svg .trstreak{stroke:${DYE};stroke-width:2.2;stroke-linecap:round;opacity:.85}
.fc-svg .trcut{stroke:var(--ink);stroke-width:1.6;stroke-dasharray:4 3}
.fc-svg .trpanel{fill:color-mix(in srgb,var(--ink) 3%,var(--paper));stroke:var(--line2);stroke-width:1}
.fc-svg .trsect{fill:color-mix(in srgb,var(--subj) 16%,var(--paper));stroke:color-mix(in srgb,var(--subj) 70%,var(--paper));stroke-width:1.6}
.fc-svg .trbund{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:color-mix(in srgb,var(--subj) 60%,var(--paper));stroke-width:1}
.fc-svg .trxyl{fill:color-mix(in srgb,var(--subj) 50%,var(--paper))}
.fc-svg .trxyl.dyed{fill:${DYE}}
.fc-svg .trlead{stroke:var(--ink2);stroke-width:1}
.fc-svg .trsoil{fill:color-mix(in srgb,${SOIL} 22%,var(--paper))}
.fc-svg .trsoil.salt{fill:color-mix(in srgb,${SOIL} 12%,var(--paper))}
.fc-svg .trsaltdot{fill:var(--paper);stroke:var(--ink2);stroke-width:.8}
.fc-svg .trtrunk{fill:color-mix(in srgb,${SOIL} 55%,var(--paper));stroke:${SOIL};stroke-width:1.2}
.fc-svg .trwood{fill:color-mix(in srgb,#e3c58f 70%,var(--paper));stroke:${SOIL};stroke-width:1}
.fc-svg .trroot{fill:none;stroke:${SOIL};stroke-width:3;stroke-linecap:round}
.fc-svg .trroot.starve{stroke:color-mix(in srgb,var(--ink) 35%,var(--paper));stroke-dasharray:5 3}
.fc-svg .trfungus{stroke:#3c3a33;stroke-width:3;stroke-linecap:round;opacity:.75}
.fc-svg .trfruit{fill:color-mix(in srgb,${FOOD} 60%,var(--paper));stroke:${FOOD};stroke-width:1.2}
.fc-svg .trxy{stroke:${WATER};stroke-width:2.6;stroke-linecap:round;fill:none}
.fc-svg .trxyh{fill:${WATER}}
.fc-svg .trph{stroke:${FOOD};stroke-width:2.6;stroke-linecap:round;fill:none}
.fc-svg .trphh{fill:${FOOD}}
.fc-svg .trsw{fill:color-mix(in srgb,${WATER} 10%,var(--paper))}
.fc-svg .trgrain{fill:color-mix(in srgb,${SOIL} 45%,var(--paper));stroke:${SOIL};stroke-width:1}
.fc-svg .trwall{fill:color-mix(in srgb,var(--subj) 10%,var(--paper));stroke:var(--subj);stroke-width:3}
.fc-svg .trmem{fill:color-mix(in srgb,var(--subj) 20%,var(--paper));stroke:color-mix(in srgb,var(--subj) 75%,var(--paper));stroke-width:1.2;stroke-dasharray:3 2}
.fc-svg .trh2o{fill:${WATER}}
.fc-svg .trsol{fill:#c79a3c;stroke:#8a6a24;stroke-width:.8}
.tr-key{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-size:13.5px;color:var(--ink2);line-height:1.3}
.tr-key i{display:inline-block;width:18px;height:4px;border-radius:2px;vertical-align:middle;margin-right:5px}
.tr-key i.dot{width:9px;height:9px;border-radius:50%}
`);

  /* ---------- reach: oxygen diffusing into a body, with and without blood vessels ---------- */
  const RCH = { w: 12, reach: 2, vcols: [4, 8] }; // a cell is supplied if it is within `reach` cells of the surface or a vessel
  function reachDepth(t, vessel) {
    const out = [];
    for (let r = 0; r < t; r++) for (let c = 0; c < RCH.w; c++) {
      let d = Math.min(r + 1, t - r, c + 1, RCH.w - c);
      if (vessel) {
        const mid = t / 2;
        d = Math.min(d, r < mid ? mid - r : r - mid + 1);
        RCH.vcols.forEach((b) => { d = Math.min(d, c < b ? b - c : c - b + 1); });
      }
      out.push({ r, c, d });
    }
    return out;
  }
  S.reachShare = (t, vessel) => { const cs = reachDepth(t, vessel); return { n: cs.length, ok: cs.filter((x) => x.d <= RCH.reach).length }; };

  S.widget('reach', (host, cfg, ctx) => {
    const W = 340, H = 300, s = 22, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const free = ctx.free;
    let t = cfg.t || 10, vessel = !!cfg.vessel, ran = cfg.at === 'end', k = ran ? 1 : 0, running = false, raf = 0, frozen = fixed;
    const tCtl = !fixed && (cfg.tCtl != null ? cfg.tCtl : free);
    const vCtl = !fixed && (cfg.vesselCtl != null ? cfg.vesselCtl : free);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A body made of cells, in water');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let step = null, chips = null, btns = null;
    if (tCtl) step = stepper(w, { label: 'Thickness of the body', fmt: (v) => `${v} cells`, min: 2, max: 10, step: 2, value: t, minus: 'Thinner', plus: 'Thicker', onChange: (v) => { t = v; ran = false; k = 0; paint(); ctx.changed(); } });
    if (vCtl) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b || frozen || running) return; vessel = b.dataset.v === '1'; ran = false; k = 0; paint(); ctx.changed(); });
    }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Let the oxygen diffuse in</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
      btns.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || frozen || running) return;
        if (b.hasAttribute('data-r')) { ran = false; k = 0; paint(); ctx.changed(); return; }
        if (ran) return;
        if (S.reducedMotion()) { ran = true; k = 1; paint(); ctx.changed(); return; }
        running = true; const t0 = performance.now();
        const go = (now) => { if (!host.isConnected) return; k = Math.min(1, (now - t0) / 1500); paint(); if (k < 1) raf = requestAnimationFrame(go); else { running = false; ran = true; paint(); ctx.changed(); } };
        paint(); raf = requestAnimationFrame(go);
      });
    }
    const key = el('div', 'tr-key', `<span><i class="dot" style="background:color-mix(in srgb,${OXY} 45%,var(--paper))"></i>gets enough oxygen</span><span><i class="dot" style="background:color-mix(in srgb,var(--ink) 35%,var(--paper))"></i>short of oxygen</span><span><i style="background:${OXY}"></i>blood vessel, to and from the heart</span>`);
    w.appendChild(key);
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || free) w.appendChild(el('div', 'rg-small', 'A model: each square is a cell, far larger than life. In the time a cell needs it, oxygen diffuses only about two cells deep before the cells on the way use it up.'));
    function paint() {
      const cells = reachDepth(t, vessel), bw = RCH.w * s, bh = t * s, x0 = (W - bw) / 2, y0 = 44 + (10 * s - bh) / 2;
      let h = `<rect class="trwater" x="6" y="30" width="${W - 12}" height="${H - 40}" rx="10"/>`;
      h += label(W / 2, 20, 'water around the body, rich in oxygen');
      // oxygen in the water: a fixed scatter of small dots outside the body
      for (let i = 0; i < 46; i++) {
        const x = 14 + ((i * 73) % 312), y = 38 + ((i * 131) % 248);
        if (x > x0 - 6 && x < x0 + bw + 6 && y > y0 - 6 && y < y0 + bh + 6) continue;
        h += `<circle class="trox" cx="${x}" cy="${y}" r="2.6"/>`;
      }
      const show = (d) => (ran ? (d <= RCH.reach ? 'ok' : 'short') : k <= 0 ? '' : d <= 1 && k > 0.15 ? 'ok' : d <= 2 && k > 0.55 ? 'ok' : '');
      cells.forEach(({ r, c, d }) => { h += `<rect class="trcell ${show(d)}" x="${x0 + c * s + 1}" y="${y0 + r * s + 1}" width="${s - 2}" height="${s - 2}" rx="3"/>`; });
      h += `<rect class="trbody" x="${x0}" y="${y0}" width="${bw}" height="${bh}" rx="5"/>`;
      if (vessel) {
        const ym = y0 + bh / 2;
        let p = `M6 ${ym}H${x0 + bw - 6}`;
        RCH.vcols.forEach((b) => { const x = x0 + b * s; p += `M${x} ${y0 + 4}V${y0 + bh - 4}`; });
        h += `<path class="trves" d="${p}"/>`;
      }
      svg.innerHTML = h;
      const { n, ok } = S.reachShare(t, vessel);
      svg.setAttribute('aria-label', `A body ${RCH.w} cells long and ${t} cells thick in water${vessel ? ', with blood vessels running through it' : ''}.${ran ? ` ${ok} of its ${n} cells get enough oxygen.` : ''}`);
      read.innerHTML = rows([['Body', `${RCH.w} cells long, ${t} thick`, true], ['Cells', `${n}`], ['Get enough oxygen', ran ? `${ok} of ${n} (${Math.round((ok / n) * 100)}%)` : running ? 'diffusing' : '?'], ['Transport system', vessel ? 'blood vessels' : 'none', true]]);
      if (chips) chips.innerHTML = `<button class="fc-chip" type="button" data-v="0" aria-pressed="${!vessel}"${frozen || running ? ' disabled' : ''}>No transport system</button><button class="fc-chip" type="button" data-v="1" aria-pressed="${vessel}"${frozen || running ? ' disabled' : ''}>Add blood vessels</button>`;
      if (step) step.lock(frozen || running);
      if (btns) {
        const go = btns.querySelector('[data-go]'), r = btns.querySelector('[data-r]');
        go.disabled = frozen || running || ran; r.disabled = frozen || running || !ran;
        go.textContent = running ? 'Diffusing' : 'Let the oxygen diffuse in';
      }
      note.classList.remove('bad');
      const short = n - ok;
      note.textContent = running ? 'Oxygen diffuses in from the water.' : !ran ? 'Oxygen is all around the body. Let it diffuse in.' : short === 0 ? (vessel ? 'Every cell is close to the surface or to a blood vessel, so oxygen diffuses the last short way to all of them.' : 'Every cell is close enough to the surface for oxygen to diffuse to it in time.') : `${short} cells deep inside are short of oxygen: they are too far from the surface for diffusion to reach them in time.`;
    }
    paint();
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Let the oxygen diffuse in first.' };
        if (goal && goal.t && t !== goal.t) return { ok: false, msg: `Make the body ${goal.t} cells thick, then let the oxygen diffuse in.` };
        if (goal && goal.all && S.reachShare(t, vessel).ok < S.reachShare(t, vessel).n) return { ok: false, msg: 'The cells in the middle are still short of oxygen. What could carry oxygen deep into the body, close to every cell?' };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cancelAnimationFrame(raf); running = false; if (goal && goal.t) { t = goal.t; if (step) step.set(t); } if (goal && goal.all) vessel = true; ran = true; k = 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- bloodloop: heart, lungs and body organs, joined by blood vessels ---------- */
  const VES = {
    toBody: { kind: 'artery', rich: true, d: 'M130 160H86V258H104', mid: [86, 212], tag: [44, 212], arrows: [[86, 186, 90], [86, 236, 90]] },
    capBody: { kind: 'capillaries', mid: [170, 258], tag: [170, 214], arrows: [[170, 274, 0]] },
    fromBody: { kind: 'vein', rich: false, d: 'M236 258H254V160H210', mid: [254, 212], tag: [296, 212], arrows: [[254, 236, -90], [254, 186, -90]] },
    toLungs: { kind: 'artery', rich: false, d: 'M210 136H286V44H236', mid: [286, 92], tag: [244, 80], arrows: [[286, 114, -90], [286, 66, -90]] },
    capLungs: { kind: 'capillaries', mid: [170, 44], tag: [170, 104], arrows: [[170, 28, 180]] },
    fromLungs: { kind: 'vein', rich: true, d: 'M104 44H54V136H130', mid: [54, 92], tag: [96, 80], arrows: [[54, 66, 90], [54, 114, 90]] },
  };
  const VORDER = ['toBody', 'capBody', 'fromBody', 'toLungs', 'capLungs', 'fromLungs'];
  const LETTERS = { toBody: 'P', capBody: 'Q', fromBody: 'R', toLungs: 'S', capLungs: 'T', fromLungs: 'U' };
  const STAGES = [
    { at: 'heart', say: 'The heart pumps the blood out, to the body organs.' },
    { at: 'toBody', say: 'An artery carries the blood away from the heart, to the body organs. It is rich in oxygen.' },
    { at: 'capBody', say: 'In the capillaries of the organs, oxygen and digested food pass out of the blood into the cells, and carbon dioxide passes into the blood.' },
    { at: 'fromBody', say: 'A vein carries the blood back towards the heart. It is now poor in oxygen.' },
    { at: 'heart', say: 'The heart pumps the blood out again, this time to the lungs.' },
    { at: 'toLungs', say: 'An artery carries the blood away from the heart, to the lungs, although it is poor in oxygen.' },
    { at: 'capLungs', say: 'In the capillaries of the lungs, oxygen passes into the blood and carbon dioxide passes out.' },
    { at: 'fromLungs', say: 'A vein carries the blood, rich in oxygen again, back towards the heart.' },
    { at: 'heart', say: 'Back at the heart. The blood has been to the body organs and to the lungs, and through the heart twice.' },
  ];
  S.BLOODLOOP = { VES, STAGES, LETTERS };
  const KIND_NAME = { artery: 'Artery', vein: 'Vein', capillaries: 'Capillaries' };
  let trN = 0;

  S.widget('bloodloop', (host, cfg, ctx) => {
    const W = 340, H = 300, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const mode = cfg.mode || (goal && goal.name ? 'name' : 'follow');
    let stage = cfg.stage || 0, names = {}, sel = null, frozen = fixed, wrongAt = null;
    if (mode === 'look') VORDER.forEach((v) => { names[v] = VES[v].kind; });
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'The heart, the lungs and the body organs, joined by blood vessels');
    const read = el('div', 'fc-read'); if (mode === 'follow') w.appendChild(read);
    let chips = null, btns = null;
    if (mode === 'name' && !fixed) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b || frozen || !sel) return; names[sel] = b.dataset.k; wrongAt = null; const nx = VORDER.find((v) => !names[v]); sel = nx || sel; paint(); ctx.changed(); });
    }
    if (mode === 'follow' && !fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Move the blood on</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
      btns.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || frozen) return; if (b.hasAttribute('data-r')) stage = 0; else if (stage < STAGES.length - 1) stage++; paint(); ctx.changed(); });
    }
    w.appendChild(el('div', 'tr-key', `<span><i style="background:${OXY}"></i>blood rich in oxygen</span><span><i style="background:${POOR}"></i>blood poor in oxygen</span>`));
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A plan, not a picture of the body: the heart is drawn as one box, and each vessel stands for many.'));
    svg.addEventListener('click', (e) => { const g = e.target.closest('[data-v]'); if (!g || frozen || mode !== 'name') return; sel = g.dataset.v; paint(); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('[data-v]'); if (!g || frozen || mode !== 'name' || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); sel = g.dataset.v; paint(); });
    const tri = (x, y, deg) => `<path class="trarr" transform="translate(${x} ${y}) rotate(${deg})" d="M5 0L-4 -4.5L-4 4.5Z"/>`;
    function capBed(y) {
      // capillaries: thin vessels between the two ends, coloured from the blood rich in oxygen (left) to the blood poor in it (right)
      const id = `trg${++trN}`;
      let h = `<rect class="trorgan" x="98" y="${y - 20}" width="144" height="40" rx="12"/>`;
      h += `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${OXY}"/><stop offset="1" stop-color="${POOR}"/></linearGradient></defs>`;
      [-12, -4, 4, 12].forEach((dy) => { h += `<path class="trcap" style="stroke:url(#${id})" d="M104 ${y}C130 ${y + dy * 1.4} 150 ${y - dy} 170 ${y + dy * 0.6}S218 ${y - dy * 1.2} 236 ${y}"/>`; });
      return h;
    }
    function paint() {
      const cur = mode === 'follow' ? STAGES[stage].at : null;
      let h = '';
      h += capBed(44) + capBed(258);
      h += label(170, 14, 'lungs', 'middle', 'key') + label(170, 296, 'body organs: gut, muscles, brain', 'middle', 'key');
      VORDER.forEach((v) => {
        const V = VES[v];
        if (V.d) h += `<path class="${V.rich ? 'trrich' : 'trpoor'}" d="${V.d}"/>`;
        V.arrows.forEach(([x, y, deg]) => { h += tri(x, y, deg); });
      });
      if (cur && cur !== 'heart') { const V = VES[cur]; h += V.d ? `<path class="trglow" d="${V.d}"/>` : `<rect class="trglow" x="104" y="${V.mid[1] - 16}" width="132" height="32" rx="12" style="fill:none"/>`; }
      h += `<rect class="trheart" x="130" y="120" width="80" height="56" rx="16"/>` + label(170, 153, 'heart', 'middle', 'key');
      if (cur) {
        const [x, y] = cur === 'heart' ? [170, 166] : VES[cur].mid;
        h += `<circle class="trdot" cx="${x}" cy="${y}" r="8"/>`;
      }
      if (mode === 'name' || mode === 'look') {
        VORDER.forEach((v) => {
          const V = VES[v], nm = names[v], on = sel === v && !frozen, ty = V.tag[1];
          const hit = V.d ? `<path class="trhit" d="${V.d}"/>` : `<rect class="trhit" x="104" y="${V.mid[1] - 14}" width="132" height="28" style="stroke-width:6"/>`;
          const txt = mode === 'look' ? KIND_NAME[nm] : nm ? `${LETTERS[v]} ${KIND_NAME[nm].toLowerCase()}` : LETTERS[v];
          const tw = mode === 'look' ? (nm === 'capillaries' ? 82 : 52) : nm ? (nm === 'capillaries' ? 96 : 64) : 24;
          const clsT = nm && mode !== 'look' ? 'trtagn' : 'trtagt';
          const tx = Math.min(W - tw / 2 - 6, Math.max(tw / 2 + 6, V.tag[0])); // a long name stays inside the drawing
          h += `<g class="trtap${on ? ' sel' : ''}" data-v="${v}"${mode === 'name' && !fixed ? ` tabindex="0" role="button" aria-label="Vessel ${LETTERS[v]}${nm ? `, named ${KIND_NAME[nm].toLowerCase()}` : ''}"` : ''}>${mode === 'name' ? hit : ''}<rect class="trtag${on ? ' sel' : ''}" x="${tx - tw / 2}" y="${ty - 11}" width="${tw}" height="22" rx="11"/><text class="${clsT}" x="${tx}" y="${ty + 4.5}" text-anchor="middle">${txt}</text><rect class="trring" x="${tx - tw / 2 - 4}" y="${ty - 15}" width="${tw + 8}" height="30" rx="14"/></g>`;
        });
      }
      svg.innerHTML = h;
      if (mode === 'follow') {
        const st = STAGES[stage], V = st.at === 'heart' ? null : VES[st.at];
        read.innerHTML = rows([['Where', st.at === 'heart' ? 'the heart' : { toBody: 'on the way to the body organs', capBody: 'in the body organs', fromBody: 'on the way back from the body organs', toLungs: 'on the way to the lungs', capLungs: 'in the lungs', fromLungs: 'on the way back from the lungs' }[st.at], true], ['Vessel', V ? KIND_NAME[V.kind].toLowerCase() : 'none', true], ['Blood', st.at === 'heart' ? (stage === 4 ? 'poor in oxygen' : 'rich in oxygen') : st.at === 'capBody' ? 'giving up oxygen' : st.at === 'capLungs' ? 'taking in oxygen' : V.rich ? 'rich in oxygen' : 'poor in oxygen', true], ['Flowing', !V ? 'through the heart' : V.kind === 'capillaries' ? (st.at === 'capBody' ? 'through the organs' : 'through the lungs') : V.kind === 'artery' ? 'away from the heart' : 'towards the heart', true]]);
        svg.setAttribute('aria-label', `The heart, the lungs and the body organs, joined by blood vessels. The blood is ${st.at === 'heart' ? 'at the heart' : 'in the vessel ' + LETTERS[st.at]}.`);
        note.textContent = st.say;
        note.classList.remove('bad');
        if (btns) { const go = btns.querySelector('[data-go]'), r = btns.querySelector('[data-r]'); go.disabled = frozen || stage >= STAGES.length - 1; r.disabled = frozen || stage === 0; }
      } else {
        svg.setAttribute('aria-label', `The heart, the lungs and the body organs, joined by six blood vessels lettered P to U. ${VORDER.map((v) => `${LETTERS[v]} ${v.startsWith('cap') ? 'runs through the ' + (v === 'capBody' ? 'body organs' : 'lungs') : (VES[v].d.startsWith('M130') || VES[v].d.startsWith('M210') ? 'leaves the heart' : 'returns to the heart')}${names[v] && mode === 'name' ? ', named ' + KIND_NAME[names[v]].toLowerCase() : ''}`).join('; ')}.`);
        if (mode === 'name') {
          const done = VORDER.filter((v) => names[v]).length;
          if (chips) chips.innerHTML = sel ? `<span class="ck-lab">${LETTERS[sel]} is:</span>` + ['artery', 'vein', 'capillaries'].map((kk) => `<button class="fc-chip" type="button" data-k="${kk}" aria-pressed="${names[sel] === kk}"${frozen ? ' disabled' : ''}>${KIND_NAME[kk]}</button>`).join('') : `<span class="ck-lab">${VORDER.every((v) => names[v]) ? 'Tap a vessel to change its name.' : 'Tap a vessel to name it.'}</span>`;
          if (!wrongAt) { note.classList.remove('bad'); note.textContent = done === 6 ? 'Every vessel is named. Check them.' : sel ? `Follow the arrows on ${LETTERS[sel]}: which way does its blood flow?` : 'Tap a lettered vessel, then name it.'; }
        } else { note.textContent = 'Arteries carry blood away from the heart; veins carry it back; capillaries run through the organs.'; }
      }
    }
    paint();
    function firstWrong() { return VORDER.find((v) => names[v] && names[v] !== VES[v].kind); }
    return {
      ready: () => !goal || (goal.lap ? stage >= STAGES.length - 1 : goal.name ? VORDER.every((v) => names[v]) : true),
      check() {
        if (goal && goal.lap && stage < STAGES.length - 1) return { ok: false, msg: 'Keep moving the blood on until it is back at the heart.' };
        if (goal && goal.name) {
          const v = firstWrong();
          if (v) {
            wrongAt = v; sel = v; const V = VES[v], L = LETTERS[v], ch = names[v];
            const msg = V.kind === 'capillaries' ? `${L} runs through the organs themselves, where substances pass between the blood and the cells. What are those tiny vessels called?` : ch === 'capillaries' ? `${L} joins the heart to the ${v.includes('Lungs') ? 'lungs' : 'body organs'}; capillaries are the tiny vessels inside the organs. Follow its arrows.` : V.kind === 'artery' ? `Follow the arrows on ${L}: its blood flows away from the heart. Which vessels carry blood that way?` : `Follow the arrows on ${L}: its blood flows towards the heart. Which vessels carry blood that way?`;
            paint(); note.classList.add('bad'); note.textContent = msg;
            return { ok: false, msg };
          }
        }
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal && goal.lap) stage = STAGES.length - 1; if (goal && goal.name) { VORDER.forEach((v) => { names[v] = VES[v].kind; }); sel = null; wrongAt = null; } paint(); },
      lock(on) { frozen = on || fixed; if (on) sel = null; paint(); },
      destroy() {},
    };
  });

  /* ---------- capillary: diffusion between the blood and muscle cells ---------- */
  // Dots of each substance, illustrative. Arriving blood carries 10 of oxygen, 6 of digested food and 2 of carbon dioxide.
  const CAP = {
    rest: { o: [10, 7], g: [6, 4], c: [2, 5], cellO: 4, cellC: 6 },
    work: { o: [10, 4], g: [6, 2], c: [2, 8], cellO: 1, cellC: 9 },
  };
  S.CAPILLARY = CAP;

  S.widget('capillary', (host, cfg, ctx) => {
    const W = 340, H = 236, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const free = ctx.free;
    let act = cfg.act || 'rest', flow = cfg.flow !== false, ran = cfg.at === 'end', k = ran ? 1 : 0, running = false, raf = 0, frozen = fixed;
    const ctl = fixed ? [] : cfg.ctl || (free ? ['act', 'flow'] : []);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A capillary beside muscle cells');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let achips = null, fchips = null, btns = null;
    const reset = () => { ran = false; k = 0; paint(); ctx.changed(); };
    if (ctl.includes('act')) { achips = el('div', 'fc-chips'); w.appendChild(achips); achips.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || frozen || running) return; act = b.dataset.a; reset(); }); }
    if (ctl.includes('flow')) { fchips = el('div', 'fc-chips'); w.appendChild(fchips); fchips.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b || frozen || running) return; flow = b.dataset.f === '1'; reset(); }); }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Watch for a minute</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
      btns.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || frozen || running) return;
        if (b.hasAttribute('data-r')) { reset(); return; }
        if (ran) return;
        if (S.reducedMotion()) { ran = true; k = 1; paint(); ctx.changed(); return; }
        running = true; const t0 = performance.now();
        const go = (now) => { if (!host.isConnected) return; k = Math.min(1, (now - t0) / 1800); paint(); if (k < 1) raf = requestAnimationFrame(go); else { running = false; ran = true; paint(); ctx.changed(); } };
        paint(); raf = requestAnimationFrame(go);
      });
    }
    w.appendChild(el('div', 'tr-key', `<span><i class="dot" style="background:${OXY}"></i>oxygen</span><span><i class="dot" style="background:#e2b04a"></i>digested food (glucose)</span><span><i class="dot" style="background:#7d8a96"></i>carbon dioxide</span>`));
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || free) w.appendChild(el('div', 'rg-small', 'A model: each dot stands for a share of a substance, and the numbers are illustrative. The cells are drawn far larger than life.'));
    // fixed positions: blood on the left half (arriving) and the right half (leaving); cells below
    const grid = (cols, rws, x0, x1, y0, y1, seed) => {
      let sd = seed; const r = () => { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
      const dx = (x1 - x0) / cols, dy = (y1 - y0) / rws, out = [];
      for (let j = 0; j < rws; j++) for (let i = 0; i < cols; i++) out.push([x0 + (i + 0.5) * dx + (r() - 0.5) * dx * 0.4, y0 + (j + 0.5) * dy + (r() - 0.5) * dy * 0.3]);
      for (let i = out.length - 1; i > 0; i--) { const q = Math.floor(r() * (i + 1)); [out[i], out[q]] = [out[q], out[i]]; }
      return out;
    };
    const leftPos = grid(14, 2, 28, 156, 48, 76, 3), rightPos = grid(14, 2, 184, 312, 48, 76, 5);
    const perCell = [0, 1, 2, 3].map((c) => grid(3, 2, 22 + c * 79, 84 + c * 79, 126, 182, 9 + c)); // 6 places in each of the 4 cells
    const cellPos = [0, 1, 2, 3, 4, 5].flatMap((j) => perCell.map((g) => g[j])); // dealt round the cells, so each substance is shared among them
    const hex = (x, y, cls) => `<polygon class="${cls}" points="${[0, 1, 2, 3, 4, 5].map((a) => `${(x + 4.6 * Math.cos(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)},${(y + 4.6 * Math.sin(Math.PI / 3 * a + Math.PI / 6)).toFixed(1)}`).join(' ')}"/>`;
    const dot = (kind, x, y) => (kind === 'g' ? hex(x, y, 'trglu') : `<circle class="${kind === 'o' ? 'tro2' : 'trco2'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6"/>`);
    function state() {
      const m = CAP[act];
      if (flow) return { inO: m.o[0], outO: m.o[1], inG: m.g[0], outG: m.g[1], inC: m.c[0], outC: m.c[1], cellO: m.cellO, cellC: m.cellC, passO: m.o[0] - m.o[1], passG: m.g[0] - m.g[1], passC: m.c[1] - m.c[0] };
      // blocked: the blood in the capillary is not replaced; its oxygen falls to the cells' level, then the cells use the rest
      return { inO: 0, outO: 1, inG: 0, outG: 1, inC: 0, outC: m.c[1] + 3, cellO: 0, cellC: m.cellC + 3, passO: 9, passG: 5, passC: 3 };
    }
    function paint() {
      const st = state(), m = CAP[act];
      const before = { lo: 10, ro: 10, lg: 6, rg: 6, lc: 2, rc: 2, co: m.cellO, cc: m.cellC };
      const after = flow ? { lo: st.inO, ro: st.outO, lg: st.inG, rg: st.outG, lc: st.inC, rc: st.outC, co: st.cellO, cc: st.cellC } : { lo: 0, ro: 1, lg: 0, rg: 1, lc: 0, rc: st.outC, co: 0, cc: st.cellC };
      const cur = (key) => Math.round(before[key] + (after[key] - before[key]) * (ran ? 1 : k));
      let h = `<rect class="trtube" x="10" y="40" width="320" height="44" rx="22"/>`;
      h += label(14, 30, flow ? 'capillary' : 'capillary, its blood supply blocked', 'start');
      if (flow) h += label(244, 30, 'blood flows', 'end') + arrow(250, 26, 290, 26, 'trnet');
      else h += `<rect class="trplug" x="10" y="40" width="16" height="44" rx="8"/>`;
      [0, 1, 2, 3].forEach((i) => { h += `<rect class="trmus" x="${16 + i * 79}" y="112" width="73" height="82" rx="14"/>`; });
      h += label(170, 214, act === 'work' ? 'muscle cells, working hard' : 'muscle cells, resting', 'middle');
      // blood: left half shows what arrives, right half what leaves
      const put = (n, pos, kind, off) => { let s = ''; for (let i = 0; i < n; i++) { const [x, y] = pos[(i + off) % pos.length]; s += dot(kind, x, y); } return s; };
      h += put(cur('lo'), leftPos, 'o', 0) + put(cur('lg'), leftPos, 'g', 10) + put(cur('lc'), leftPos, 'c', 16);
      h += put(cur('ro'), rightPos, 'o', 0) + put(cur('rg'), rightPos, 'g', 10) + put(cur('rc'), rightPos, 'c', 16);
      h += put(cur('co'), cellPos, 'o', 0) + put(cur('cc'), cellPos, 'c', 6);
      if (ran || running) {
        h += arrow(118, 88, 118, 120, 'trnet') + label(112, 106, 'oxygen, food', 'end');
        h += arrow(232, 120, 232, 88, 'trnet') + label(238, 106, 'carbon dioxide', 'start');
      }
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `A capillary beside ${act === 'work' ? 'working' : 'resting'} muscle cells, ${flow ? 'with blood flowing' : 'with its blood supply blocked'}.${ran ? ` ${st.passO} dots of oxygen passed into the cells${flow ? ' in the minute' : ' before the blood ran out of it'}.` : ''}`);
      read.innerHTML = rows(flow
        ? [['Oxygen in the blood', ran ? `${st.inO} arriving, ${st.outO} leaving` : `${st.inO} arriving`], ['Into the cells each minute', ran ? `${st.passO} oxygen, ${st.passG} food` : '?'], ['Into the blood each minute', ran ? `${st.passC} carbon dioxide` : '?'], ['Oxygen in the cells', ran ? `${st.cellO}` : `${m.cellO}`]]
        : [['Oxygen in the blood', ran ? 'none arriving, 1 left' : 'none arriving'], ['Into the cells', ran ? `${st.passO} oxygen, then none` : '?'], ['Into the blood', ran ? `${st.passC} carbon dioxide` : '?'], ['Oxygen in the cells', ran ? 'none left' : `${m.cellO}`]]);
      if (achips) achips.innerHTML = `<span class="ck-lab">Muscle:</span><button class="fc-chip" type="button" data-a="rest" aria-pressed="${act === 'rest'}"${frozen || running ? ' disabled' : ''}>Resting</button><button class="fc-chip" type="button" data-a="work" aria-pressed="${act === 'work'}"${frozen || running ? ' disabled' : ''}>Working hard</button>`;
      if (fchips) fchips.innerHTML = `<span class="ck-lab">Blood:</span><button class="fc-chip" type="button" data-f="1" aria-pressed="${flow}"${frozen || running ? ' disabled' : ''}>Flowing</button><button class="fc-chip" type="button" data-f="0" aria-pressed="${!flow}"${frozen || running ? ' disabled' : ''}>Blocked</button>`;
      if (btns) { const go = btns.querySelector('[data-go]'), r = btns.querySelector('[data-r]'); go.disabled = frozen || running || ran; r.disabled = frozen || running || !ran; go.textContent = running ? 'Watching' : 'Watch for a minute'; }
      note.classList.remove('bad');
      note.textContent = running ? 'A minute passes.' : !ran ? (flow ? 'Blood rich in oxygen and digested food flows past the cells. Watch for a minute.' : 'No fresh blood can reach this capillary. Watch for a minute.')
        : !flow ? 'At first oxygen diffused in from the blood already in the capillary. With no fresh blood arriving, it soon ran low, and the cells, still respiring, used up what they had.'
        : act === 'work' ? 'Working cells use oxygen faster, so it stays low inside them. The difference from the blood is greater, so more oxygen diffuses in each minute.'
        : 'Oxygen and digested food diffused from the blood, where they are more concentrated, into the cells. Carbon dioxide diffused the other way.';
    }
    paint();
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Watch for a minute first.' };
        if (goal && goal.more) {
          if (!flow) return { ok: false, msg: 'With the blood blocked, no fresh oxygen arrives at all. Let it flow.' };
          if (act !== 'work') return { ok: false, msg: `Only ${CAP.rest.o[0] - CAP.rest.o[1]} dots of oxygen passed in. What would make the cells use oxygen faster, so that less is left inside them?` };
        }
        if (goal && goal.stop && flow) return { ok: false, msg: 'Block the blood supply, then watch for a minute.' };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cancelAnimationFrame(raf); running = false; if (goal && goal.more) { act = 'work'; flow = true; } if (goal && goal.stop) flow = false; ran = true; k = 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  /* ---------- celery: a stalk in red dye, cut across to find the xylem ---------- */
  const CEL = { rate: 5, leafAt: 20, cuts: { low: 3, mid: 10, top: 17, leaf: 20 }, names: { low: 'near the bottom', mid: 'halfway up', top: 'near the top', leaf: 'a leaf' }, chip: { low: 'Near the bottom', mid: 'Halfway up', top: 'Near the top', leaf: 'A leaf' } };
  S.CELERY = CEL;
  S.widget('celery', (host, cfg, ctx) => {
    const W = 340, H = 300, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const free = ctx.free;
    let t = cfg.t || 0, cut = cfg.cut || null, frozen = fixed;
    const cuts = cfg.cuts || ['low', 'mid', 'top', 'leaf'];
    const tCtl = !fixed && (cfg.tCtl != null ? cfg.tCtl : true);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A stalk of celery in red dye');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let step = null, chips = null;
    if (tCtl) step = stepper(w, { label: 'Time in the dye', fmt: (v) => (v === 1 ? '1 hour' : `${v} hours`), min: 0, max: 6, step: 1, value: t, minus: 'Less time', plus: 'More time', onChange: (v) => { t = v; cut = null; paint(); ctx.changed(); } });
    if (!fixed) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b || frozen) return; cut = b.dataset.c; paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || free) w.appendChild(el('div', 'rg-small', 'Changing the time stands a fresh stalk in the dye. How fast the dye rises, 5 cm an hour, is illustrative: it depends on the stalk, the light and the warmth.'));
    const rise = () => Math.min(25, CEL.rate * t);
    const dyedAt = (c) => c && rise() >= CEL.cuts[c];
    const Y = (cm) => 284 - cm * 10; // the stalk: 10 px for each cm, its base at y 284
    function paint() {
      const h = rise(), d = dyedAt(cut);
      let g = '';
      // beaker of dye, stalk and leaves
      g += `<rect class="trdye" x="26" y="236" width="108" height="52" rx="4"/><path class="trbeaker" d="M24 212V290H136V212"/>`;
      g += label(100, 206, 'red dye', 'start');
      g += `<rect class="trstalk" x="66" y="${Y(20)}" width="28" height="${Y(0) - Y(20)}" rx="8"/>`;
      if (h > 0) g += `<line class="trstreak" x1="73" y1="${Y(0)}" x2="73" y2="${Y(Math.min(h, 20))}"/><line class="trstreak" x1="87" y1="${Y(0)}" x2="87" y2="${Y(Math.min(h, 20))}"/>`;
      const lf = (cx, cy, rot) => `<g transform="rotate(${rot} ${cx} ${Y(20)})"><path class="trleaf" d="M${cx} ${Y(20)}C${cx - 16} ${cy + 18} ${cx - 14} ${cy - 6} ${cx} ${cy - 16}C${cx + 14} ${cy - 6} ${cx + 16} ${cy + 18} ${cx} ${Y(20)}Z"/><path class="trvein${h >= CEL.leafAt ? ' dyed' : ''}" d="M${cx} ${Y(20)}V${cy - 10}M${cx} ${cy + 8}l-7 -8M${cx} ${cy + 8}l7 -8M${cx} ${cy - 2}l-5 -6M${cx} ${cy - 2}l5 -6"/></g>`;
      g += lf(80, 48, -38) + lf(80, 40, 0) + lf(80, 48, 38);
      if (cut) {
        const y = cut === 'leaf' ? 52 : Y(CEL.cuts[cut]);
        g += cut === 'leaf' ? `<line class="trcut" x1="96" y1="${y}" x2="124" y2="${y}"/>` : `<line class="trcut" x1="56" y1="${y}" x2="104" y2="${y}"/>`;
        g += label(cut === 'leaf' ? 128 : 108, y + 4, 'cut', 'start');
      }
      // what the cut shows
      g += `<rect class="trpanel" x="164" y="36" width="170" height="232" rx="10"/>`;
      g += label(249, 26, !cut ? 'not cut yet' : cut === 'leaf' ? 'the cut leaf' : 'the cut stalk, end on', 'middle', 'key');
      if (cut && cut !== 'leaf') {
        g += `<path class="trsect" d="M190 182C186 120 214 96 250 96C286 96 314 120 310 182C290 170 270 166 250 166C230 166 210 170 190 182Z"/>`;
        [155, 135, 115, 90, 65, 45, 25].forEach((a) => {
          const r = (a * Math.PI) / 180, x = 250 + 47 * Math.cos(r), y = 182 - 70 * Math.sin(r), xi = 250 + 40 * Math.cos(r), yi = 182 - 60 * Math.sin(r);
          g += `<ellipse class="trbund" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.5" ry="8" transform="rotate(${(90 - a).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/><circle class="trxyl${d ? ' dyed' : ''}" cx="${xi.toFixed(1)}" cy="${yi.toFixed(1)}" r="3.6"/>`;
        });
        if (d) {
          const r = (25 * Math.PI) / 180, xi = 250 + 40 * Math.cos(r), yi = 182 - 60 * Math.sin(r);
          g += `<line class="trlead" x1="${xi.toFixed(1)}" y1="${(yi + 5).toFixed(1)}" x2="300" y2="208"/>` + label(300, 222, 'xylem', 'middle');
          g += label(222, 222, 'the rest stays pale', 'middle');
        } else g += label(249, 222, 'no dye this high', 'middle');
      } else if (cut === 'leaf') {
        g += `<path class="trleaf" d="M249 64C300 92 306 172 249 222C192 172 198 92 249 64Z"/>`;
        let v = 'M249 72V216';
        [98, 124, 150, 176, 198].forEach((y, i) => { const dx = 36 - Math.abs(i - 1.5) * 6; v += `M249 ${y + 10}L${249 - dx} ${y - 6}M249 ${y + 10}L${249 + dx} ${y - 6}`; });
        g += `<path class="trvein${d ? ' dyed' : ''}" d="${v}"/>`;
        g += label(249, 246, d ? 'the veins are red' : 'no dye in the leaf yet', 'middle');
      } else g += label(249, 154, 'Choose where to cut.', 'middle');
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A stalk of celery that has stood in red dye for ${t === 1 ? '1 hour' : t + ' hours'}.${h ? ` Red streaks run ${h >= 20 ? 'up the stalk into the leaves' : h + ' cm up it'}.` : ''}${cut ? ` It is cut ${CEL.names[cut]}: ${d ? (cut === 'leaf' ? 'the veins of the leaf are red' : 'red shows only in small spots near the edge') : 'no red shows'}.` : ''}`);
      read.innerHTML = rows([['In the dye', t === 1 ? '1 hour' : `${t} hours`], ['Dye has risen', h === 0 ? 'not yet' : h >= CEL.leafAt ? 'up into the leaves' : `${h} cm up the stalk`, true], ['Cut', cut ? (cut === 'leaf' ? 'a leaf' : `${CEL.names[cut]}, ${CEL.cuts[cut]} cm up`) : 'not yet', true], ['Red seen', !cut ? '?' : d ? (cut === 'leaf' ? 'in the veins' : 'in small spots near the edge') : 'none', true]]);
      if (step) step.lock(frozen);
      if (chips) chips.innerHTML = '<span class="ck-lab">Cut:</span>' + cuts.map((c) => `<button class="fc-chip" type="button" data-c="${c}" aria-pressed="${cut === c}"${frozen ? ' disabled' : ''}>${CEL.chip[c]}</button>`).join('');
      note.classList.remove('bad');
      note.textContent = !cut ? (t === 0 ? 'The stalk has just been stood in the dye. Leave it for a while, then cut across it.' : 'Choose where to cut across the stalk.')
        : cut === 'leaf' ? (d ? 'The veins of the leaf are red: the xylem runs on into the leaves.' : 'The leaf is still green: the dye has not reached it yet.')
        : d ? 'The dye shows only in small spots near the edge, in the xylem. The rest of the stalk is pale.'
        : t === 0 ? 'No dye has gone up yet.' : 'No dye has reached this far up yet.';
    }
    paint();
    return {
      ready: () => !goal || !!cut,
      check() {
        if (goal && goal.see) {
          if (!cut) return { ok: false, msg: 'Cut across the stalk to see inside.' };
          if (!dyedAt(cut)) return { ok: false, msg: t === 0 ? 'The stalk has only just gone into the dye. Leave it for a while first.' : 'The dye has not risen this far yet. Cut lower down, or leave it longer.' };
        }
        if (goal && goal.leaf) {
          if (cut !== 'leaf') return { ok: false, msg: 'Now cut a leaf, to see whether the dye has reached it.' };
          if (!dyedAt('leaf')) return { ok: false, msg: 'The dye has not reached the leaves yet. Leave a fresh stalk in the dye for longer.' };
        }
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal && goal.see) { t = Math.max(t, 2); cut = 'low'; } if (goal && goal.leaf) { t = Math.max(t, 4); cut = 'leaf'; } if (step) step.set(t); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- plant: a young tree, its xylem and phloem, and what fails ---------- */
  const FAULT = {
    none: { chip: 'Healthy', wilt: false },
    salty: { chip: 'Salty soil', wilt: true },
    xylem: { chip: 'Fungus in the xylem', wilt: true },
    ring: { chip: 'Bark ringed', wilt: false },
  };
  S.PLANT = { FAULT };
  S.widget('plant', (host, cfg, ctx) => {
    const W = 340, H = 320, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const free = ctx.free;
    const mode = cfg.mode || 'flow';
    const faults = cfg.faults || ['none', 'salty', 'xylem', 'ring'];
    let pick = cfg.pick || null, fault = cfg.fault || 'none', waited = cfg.at === 'end', frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A young tree');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed) {
      chips = el('div', 'fc-chips'); w.appendChild(chips);
      chips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-k]'); if (!b || frozen) return;
        if (mode === 'flow') pick = b.dataset.k; else { fault = b.dataset.k; waited = false; }
        paint(); ctx.changed();
      });
      if (mode === 'fault') {
        btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Wait a few weeks</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
        btns.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || frozen) return; waited = !b.hasAttribute('data-r'); paint(); ctx.changed(); });
      }
    }
    if (mode === 'flow') w.appendChild(el('div', 'tr-key', `<span><i style="background:${WATER}"></i>xylem: water and mineral salts</span><span><i style="background:${FOOD}"></i>phloem: food</span>`));
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || free) w.appendChild(el('div', 'rg-small', mode === 'flow' ? 'A plan, not a picture of the tubes: in a real stem the xylem and phloem run side by side in bundles, the phloem in the bark of a tree and the xylem in the wood.' : 'The phloem of a tree lies in its bark, and the xylem in the wood beneath. The changes are drawn larger than life.'));
    const LEAVES = [[98, 96, -50], [120, 76, -20], [244, 90, 50], [220, 72, 20], [170, 54, 0]]; // x, y of each leaf's base, and its tilt
    function paint() {
      const st = FAULT[fault], wilt = mode === 'fault' && waited && st.wilt, ringed = mode === 'fault' && fault === 'ring';
      let g = '';
      g += `<rect class="trsoil${mode === 'fault' && fault === 'salty' ? ' salt' : ''}" x="4" y="230" width="${W - 8}" height="86" rx="6"/>`;
      if (mode === 'fault' && fault === 'salty') for (let i = 0; i < 26; i++) g += `<rect class="trsaltdot" x="${12 + ((i * 53) % 310)}" y="${238 + ((i * 29) % 70)}" width="4" height="4"/>`;
      const starve = ringed && waited;
      g += `<path class="trroot${starve ? ' starve' : ''}" d="M170 232C166 252 150 266 132 290M170 232V302M170 232C176 252 192 264 210 288M150 262L128 268M190 262L214 266M170 276L154 296M170 276L186 296"/>`;
      // trunk, branches
      g += `<path class="trtrunk" d="M161 232V140L108 98L114 92L164 128V70H176V122L226 86L232 92L179 136V232Z"/>`;
      if (ringed) {
        g += `<rect class="trwood" x="164" y="178" width="12" height="12"/>`;
        if (waited) g += `<ellipse class="trtrunk" cx="170" cy="170" rx="13" ry="10"/>`;
      }
      if (mode === 'fault' && fault === 'xylem') g += `<path class="trfungus" d="M168 226V196M172 188V160M169 152V134"/>`;
      // leaves, fruit
      LEAVES.forEach(([x, y, tilt]) => {
        const rot = wilt ? (tilt < 0 ? tilt - 95 : tilt > 0 ? tilt + 95 : 125) : tilt; // a wilting leaf hangs down
        g += `<g transform="rotate(${rot} ${x} ${y})"><path class="trleaf${wilt ? ' wilt' : ''}" d="M${x} ${y}C${x - 15} ${y - 8} ${x - 12} ${y - 30} ${x} ${y - 40}C${x + 12} ${y - 30} ${x + 15} ${y - 8} ${x} ${y}Z"/><path class="trvein" d="M${x} ${y - 2}V${y - 34}"/></g>`;
      });
      g += `<path class="trvein" d="M212 94V108"/><ellipse class="trfruit" cx="212" cy="118" rx="8" ry="10"/>`;
      if (mode === 'flow' && pick) {
        const A = pick === 'xylem'
          ? [[132, 288, 156, 254], [170, 300, 170, 262], [208, 286, 184, 254], [166, 224, 166, 186], [166, 178, 166, 146], [158, 132, 124, 104], [178, 128, 214, 100], [170, 122, 170, 84], [204, 98, 211, 106]]
          : [[118, 100, 152, 130], [222, 94, 188, 124], [175, 144, 175, 180], [175, 190, 175, 224], [180, 250, 202, 280], [170, 258, 170, 294], [160, 250, 140, 280], [176, 114, 176, 82], [224, 98, 216, 110]];
        A.forEach(([a, b, c, d]) => { g += arrow(a, b, c, d, pick === 'xylem' ? 'trxy' : 'trph'); });
        g += label(170, 18, pick === 'xylem' ? 'xylem: water and mineral salts, up from the roots' : 'phloem: food, from the leaves to every part', 'middle', 'key');
      }
      g += label(46, 120, 'leaves', 'middle') + label(226, 140, 'fruit', 'start') + label(226, 306, 'roots', 'start') + label(110, 200, 'trunk', 'middle');
      if (ringed) g += label(186, 188, waited ? 'swollen above the ring' : 'a ring of bark removed', 'start');
      if (mode === 'fault' && fault === 'xylem') g += label(184, 214, 'fungus in the wood', 'start');
      if (mode === 'fault' && fault === 'salty') g += label(18, 246, 'very salty soil', 'start');
      svg.innerHTML = g;
      if (mode === 'flow') {
        svg.setAttribute('aria-label', `A young tree.${pick ? ` Arrows show the ${pick}: ${pick === 'xylem' ? 'water and mineral salts carried up from the roots to the leaves and every other part' : 'food carried from the leaves down to the roots and up to the fruit and the growing tip'}.` : ''}`);
        read.innerHTML = rows(pick ? [['Tubes', pick, true], ['Carry', pick === 'xylem' ? 'water and mineral salts' : 'food (sugars)', true], ['From', pick === 'xylem' ? 'the roots' : 'the leaves', true], ['To', pick === 'xylem' ? 'the leaves and every other part' : 'the roots, fruits and growing tips', true]] : [['Tubes', 'none shown yet', true]]);
        if (chips) chips.innerHTML = '<span class="ck-lab">Show:</span>' + ['xylem', 'phloem'].map((k) => `<button class="fc-chip" type="button" data-k="${k}" aria-pressed="${pick === k}"${frozen ? ' disabled' : ''}>The ${k}</button>`).join('');
        note.classList.remove('bad');
        note.textContent = !pick ? 'Choose which tubes to show.' : pick === 'xylem' ? 'The xylem carries water and mineral salts from the roots up to the leaves and every other part.' : 'The phloem carries food made in the leaves to the other parts of the plant: down to the roots, and up to the fruit and the growing tip.';
      } else {
        svg.setAttribute('aria-label', `A young tree, ${fault === 'none' ? 'healthy' : fault === 'salty' ? 'in very salty soil' : fault === 'xylem' ? 'with a fungus growing in its xylem' : 'with a ring of bark removed from its trunk'}${waited ? ', a few weeks later' : ''}. Its leaves are ${wilt ? 'wilting' : 'fresh'}${starve ? ', its roots are short of food, and the bark just above the ring has swollen' : ''}.`);
        const R = [['Soil', fault === 'salty' ? 'wet, but very salty' : 'wet with fresh water', true], ['Leaves', wilt ? 'wilting' : 'fresh', true], ['Roots', !waited ? 'healthy' : fault === 'ring' ? 'short of food' : fault === 'salty' ? 'losing water' : 'healthy', true]];
        if (fault === 'ring') R.push(['Bark above the ring', waited ? 'swollen with food' : 'as before', true]);
        read.innerHTML = rows(R);
        if (chips) chips.innerHTML = faults.map((k) => `<button class="fc-chip" type="button" data-k="${k}" aria-pressed="${fault === k}"${frozen ? ' disabled' : ''}>${FAULT[k].chip}</button>`).join('');
        if (btns) { btns.querySelector('[data-go]').disabled = frozen || waited; btns.querySelector('[data-r]').disabled = frozen || !waited; }
        note.classList.remove('bad');
        note.textContent = !waited ? (fault === 'none' ? 'A healthy young tree in wet soil. Choose a fault, or wait and watch.' : fault === 'salty' ? 'The soil is wet, but very salty. Wait a few weeks.' : fault === 'xylem' ? 'A fungus is growing inside the xylem of the trunk. Wait a few weeks.' : 'A ring of bark, with the phloem in it, has been cut from the trunk. The wood beneath is left. Wait a few weeks.')
          : fault === 'none' ? 'The tree is still healthy, its leaves fresh.'
          : fault === 'salty' ? 'The leaves wilt. The soil water is more concentrated than the sap in the root cells, so water leaves the roots by osmosis instead of entering them.'
          : fault === 'xylem' ? 'The leaves wilt, though the soil is wet: the fungus blocks the xylem, so water from the roots cannot reach them.'
          : 'The bark just above the ring has swollen with food that the phloem carried down and could take no further. The roots below are cut off from food. The leaves stay fresh, since the xylem in the wood still carries water up. Over months, the roots die, and then the tree.';
      }
    }
    paint();
    return {
      ready: () => !goal || (mode === 'flow' ? !!pick : waited),
      check() {
        if (goal && goal.pick) {
          if (!pick) return { ok: false, msg: 'Choose which tubes to show.' };
          if (pick !== goal.pick) return { ok: false, msg: goal.pick === 'phloem' ? 'The xylem carries water and mineral salts up from the roots. Which tubes carry food from the leaves?' : 'The phloem carries food from the leaves. Which tubes carry water up from the roots?' };
        }
        if (goal && goal.fault) {
          if (fault !== goal.fault && goal.fault === 'ring') return { ok: false, msg: 'Remove a ring of bark first, then wait a few weeks.' };
          if (!waited) return { ok: false, msg: fault === 'none' ? 'Choose a fault, then wait a few weeks.' : 'Now wait a few weeks.' };
          if (fault !== goal.fault) {
            const msg = fault === 'none' ? 'This tree is healthy: its leaves stay fresh. Try a fault.' : fault === 'salty' ? 'Its leaves wilt, but this soil is salty, not fresh. Which fault makes the leaves wilt in soil wet with fresh water?' : 'With only the bark ringed, the leaves stay fresh: the xylem in the wood still carries water up. Try another fault.';
            return { ok: false, msg };
          }
        }
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (goal && goal.pick) pick = goal.pick; if (goal && goal.fault) { fault = goal.fault; waited = true; } paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- roothair: osmosis into, or out of, a root hair cell ---------- */
  const RH = { rain: { w: 22, s: 2, move: 5 }, sea: { w: 14, s: 12, move: -4 }, cell: { w: 14, s: 8 } };
  S.ROOTHAIR = RH;
  S.widget('roothair', (host, cfg, ctx) => {
    const W = 340, H = 250, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const free = ctx.free;
    let soil = cfg.soil || 'rain', ran = cfg.at === 'end', k = ran ? 1 : 0, running = false, raf = 0, frozen = fixed;
    const soilCtl = !fixed && (cfg.soilCtl != null ? cfg.soilCtl : true);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A root hair cell in soil water');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    const reset = () => { ran = false; k = 0; paint(); ctx.changed(); };
    if (soilCtl) { chips = el('div', 'fc-chips'); w.appendChild(chips); chips.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b || frozen || running) return; soil = b.dataset.s; reset(); }); }
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn" type="button" data-go>Wait an hour</button><button class="btn quiet small" type="button" data-r>Start again</button>'); w.appendChild(btns);
      btns.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || frozen || running) return;
        if (b.hasAttribute('data-r')) { reset(); return; }
        if (ran) return;
        if (S.reducedMotion()) { ran = true; k = 1; paint(); ctx.changed(); return; }
        running = true; const t0 = performance.now();
        const go = (now) => { if (!host.isConnected) return; k = Math.min(1, (now - t0) / 1600); paint(); if (k < 1) raf = requestAnimationFrame(go); else { running = false; ran = true; paint(); ctx.changed(); } };
        paint(); raf = requestAnimationFrame(go);
      });
    }
    w.appendChild(el('div', 'tr-key', `<span><i class="dot" style="background:${WATER}"></i>water</span><span><i class="dot" style="background:#c79a3c"></i>dissolved substances</span>`));
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || free) w.appendChild(el('div', 'rg-small', 'A model: each dot stands for a great many particles, and the cell is drawn far larger than life. The membrane lets water through but holds back many dissolved substances.'));
    // fixed places: soil water around the grains, the cell sap inside the cell and its hair
    const pr = (seed) => { let sd = seed; return () => { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; }; };
    const GRAINS = [[34, 62, 20], [92, 54, 17], [150, 66, 19], [52, 168, 21], [118, 178, 18], [186, 170, 16], [26, 116, 12], [200, 82, 13]];
    const inGrain = (x, y) => GRAINS.some(([gx, gy, r]) => (x - gx) ** 2 + (y - gy) ** 2 < (r + 6) ** 2);
    const inHair = (x, y) => y > 104 && y < 136 && x > 80;
    const soilPos = (() => { const r = pr(11), out = []; while (out.length < 40) { const x = 14 + r() * 206, y = 38 + r() * 186; if (!inGrain(x, y) && !inHair(x, y) && !out.some(([a, b]) => (a - x) ** 2 + (b - y) ** 2 < 120)) out.push([x, y]); } return out; })();
    const cellPos = (() => { const r = pr(7), out = []; while (out.length < 32) { const x = r() < 0.25 ? 100 + r() * 130 : 244 + r() * 76, y = x < 236 ? 113 + r() * 14 : 68 + r() * 124; if (!out.some(([a, b]) => (a - x) ** 2 + (b - y) ** 2 < 90)) out.push([x, y]); } return out; })();
    // the dots that cross: from soil places nearest the hair to cell places in the hair, or the reverse
    const nearHair = soilPos.map((p, i) => [i, Math.abs(p[1] - 120) + Math.max(0, 90 - p[0]) * 0.2]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
    function paint() {
      const S0 = RH[soil], C0 = RH.cell, mv = S0.move, n = Math.abs(mv), kk = ran ? 1 : k;
      let g = `<rect class="trsw" x="6" y="30" width="232" height="206" rx="10"/>`;
      GRAINS.forEach(([x, y, r]) => { g += `<path class="trgrain" d="M${x - r} ${y}C${x - r} ${y - r * 0.8} ${x - r * 0.3} ${y - r} ${x + r * 0.2} ${y - r}C${x + r} ${y - r * 0.9} ${x + r} ${y + r * 0.6} ${x + r * 0.3} ${y + r}C${x - r * 0.5} ${y + r * 1.05} ${x - r} ${y + r * 0.6} ${x - r} ${y}Z"/>`; });
      const shrink = soil === 'sea' ? 6 * kk : 0;
      g += `<path class="trwall" d="M236 58H322Q332 58 332 68V194Q332 204 322 204H246Q236 204 236 194V134H96Q84 134 84 120Q84 106 96 106H236Z"/>`;
      g += `<path class="trmem" d="M${240 + shrink} ${62 + shrink}H${318 - shrink}Q${328 - shrink} ${62 + shrink} ${328 - shrink} ${72 + shrink}V${190 - shrink}Q${328 - shrink} ${200 - shrink} ${318 - shrink} ${200 - shrink}H${250 + shrink}Q${240 + shrink} ${200 - shrink} ${240 + shrink} ${190 - shrink}V${130 - shrink * 0.3}H${98 + shrink * 2}Q${89 + shrink * 2} ${130 - shrink * 0.3} ${89 + shrink * 2} 120Q${89 + shrink * 2} ${110 + shrink * 0.3} ${98 + shrink * 2} ${110 + shrink * 0.3}H${240 + shrink}Z"/>`;
      // dots: soil water and cell sap, with the crossing water
      const sw = S0.w - (mv > 0 ? n : 0), cw = C0.w - (mv < 0 ? n : 0);
      const used = new Set(nearHair.slice(0, n));
      let si = 0;
      const soilFree = soilPos.map((p, i) => i).filter((i) => !used.has(i));
      for (let i = 0; i < sw; i++) { const [x, y] = soilPos[soilFree[si++]]; g += `<circle class="trh2o" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`; }
      for (let i = 0; i < S0.s; i++) { const [x, y] = soilPos[soilFree[si++]]; g += `<circle class="trsol" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2"/>`; }
      const cellFree = cellPos.slice(n);
      for (let i = 0; i < cw; i++) { const [x, y] = cellFree[i]; g += `<circle class="trh2o" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`; }
      for (let i = 0; i < C0.s; i++) { const [x, y] = cellFree[cw + i]; g += `<circle class="trsol" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2"/>`; }
      for (let i = 0; i < n; i++) {
        const a = soilPos[nearHair[i]], b = cellPos[i], [p, q] = mv > 0 ? [a, b] : [b, a];
        const x = p[0] + (q[0] - p[0]) * kk, y = p[1] + (q[1] - p[1]) * kk;
        g += `<circle class="trh2o" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`;
      }
      if (ran) g += mv > 0 ? arrow(150, 92, 150, 108, 'trnet') + label(150, 86, 'water moves in', 'middle') : arrow(150, 108, 150, 92, 'trnet') + label(150, 86, 'water moves out', 'middle');
      g += label(22, 22, soil === 'rain' ? 'soil water after rain' : 'soil water after the sea flooded in', 'start') + label(284, 48, 'root hair cell', 'middle') + label(284, 222, 'cell sap inside', 'middle');
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A root hair cell reaching between soil particles, in soil water ${soil === 'rain' ? 'after rain, with few dissolved substances' : 'made very salty by the sea'}.${ran ? ` ${n} dots of water moved ${mv > 0 ? 'into' : 'out of'} the cell.` : ''}`);
      read.innerHTML = rows([['Soil water', soil === 'rain' ? 'dilute, after rain' : 'very salty', true], ['Dissolved substances', soil === 'rain' ? 'more in the cell sap' : 'more in the soil water', true], ['Water moves', ran ? `${mv > 0 ? 'into' : 'out of'} the cell` : running ? 'moving' : '?', true], ['The plant', ran ? (mv > 0 ? 'stays firm' : 'wilts') : '?', true]]);
      if (chips) chips.innerHTML = '<span class="ck-lab">Soil water:</span>' + [['rain', 'After rain'], ['sea', 'Flooded by the sea']].map(([s2, t2]) => `<button class="fc-chip" type="button" data-s="${s2}" aria-pressed="${soil === s2}"${frozen || running ? ' disabled' : ''}>${t2}</button>`).join('');
      if (btns) { const go = btns.querySelector('[data-go]'), r = btns.querySelector('[data-r]'); go.disabled = frozen || running || ran; r.disabled = frozen || running || !ran; go.textContent = running ? 'Waiting' : 'Wait an hour'; }
      note.classList.remove('bad');
      note.textContent = running ? 'An hour passes.' : !ran ? (soil === 'rain' ? 'The soil water after rain is dilute. Wait an hour, and watch the water.' : 'The sea has made the soil water very salty. Wait an hour, and watch the water.')
        : mv > 0 ? 'Water moved into the root hair cell through its membrane, from the dilute soil water into the more concentrated cell sap. This is osmosis.'
        : 'Water moved out of the root hair cell into the soil water, which is now more concentrated than the cell sap. The cells lose water, and the plant wilts.';
    }
    paint();
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Wait an hour first.' };
        if (goal && goal.into && soil !== 'rain') return { ok: false, msg: 'Water moved out of the cell, into the salty soil water. In which soil water would water move in?' };
        if (goal && goal.out && soil !== 'sea') return { ok: false, msg: 'Water moved into the cell here. In which soil water would it move out?' };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { cancelAnimationFrame(raf); running = false; if (goal && goal.into) soil = 'rain'; if (goal && goal.out) soil = 'sea'; ran = true; k = 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
