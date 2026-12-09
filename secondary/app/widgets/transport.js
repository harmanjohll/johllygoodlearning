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
   Loads after forces.js (Studio.fc). The numbers (a reach of 2
   cells, the dots of oxygen) are illustrative, chosen to show the
   pattern, not measured.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { rows, stageOf, stepper, arrow } = S.fc;
  const label = (x, y, t, anchor = 'middle', cls = 'halo') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const OXY = '#c2453a', POOR = '#4a6fa5';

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
})();
