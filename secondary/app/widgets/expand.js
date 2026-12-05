/* =========================================================
   Secondary Studio: expansion widgets (physics: heat transfer)
   ballring  a brass ball that only just passes through a brass ring
             at room temperature. Heat or ice the ball and the ring,
             then try to pass the ball through. The readout gives the
             sizes, and the ball's mass and density.
   bimetal   a strip of brass and iron riveted together, clamped at
             one end. Heat it or cool it and it bends. As a fire
             alarm, its free end sits below a contact: bend it up to
             touch and the bell rings.

   Model: brass grows by 19 millionths of its length for each °C,
   iron by 12 millionths. Room is 30 °C, iced water 0 °C, a flame
   330 °C. The ball is 25.00 mm across at room temperature and the
   hole 25.01 mm, so at the same temperature the ball always fits,
   but heating the ball, or icing the ring, alone makes it stick.
   The ball is 69.5 g of brass at 8.50 g/cm³; heated, its volume
   grows by three times 19 millionths for each °C, so its density
   falls to 8.36 g/cm³ while its mass stays the same. Sizes on the
   drawings are exaggerated, and the drawings say so. The strip is
   10 cm long; heated by 300 °C, brass gains 0.57 mm and iron 0.36 mm.
   Uses the helpers forces.js shares as Studio.fc.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const { f, rows, stageOf } = S.fc;
  const nb = (t) => String(t).replace(/(\d) (°C|mm|cm|g)(?![a-z])/g, '$1 $2');
  const btnRow = (w, html) => { const b = el('div', 'fc-btns', html); w.appendChild(b); return b; };
  const warm = (u, base) => `color-mix(in srgb,var(--shu) ${Math.round(clamp(u, 0, 1) * 72)}%,${base})`;
  const BRASS = 'color-mix(in srgb,var(--chemistry) 45%,var(--paper))', IRON = 'color-mix(in srgb,var(--ink) 40%,var(--paper))', ICE = 'color-mix(in srgb,var(--physics) 35%,var(--paper))';
  const EXP = { brass: 19e-6, iron: 12e-6, room: 30, temp: { iced: 0, room: 30, hot: 330 } };
  const STATE = { iced: 'iced', room: 'room', hot: 'heated' };

  S.css('expand', `
.fc-svg .ex-metal{stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.fc-svg .ex-hole{fill:var(--paper);stroke:var(--ink2);stroke-width:1}
.fc-svg .ex-stand{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round}
.fc-svg .ex-chain{fill:none;stroke:var(--ink2);stroke-width:1.2;stroke-dasharray:3 2}
.fc-svg .ex-flame{fill:var(--shu);opacity:.85}
.fc-svg .ex-flame2{fill:color-mix(in srgb,var(--shu) 35%,var(--paper))}
.fc-svg .ex-ice{fill:${ICE};stroke:var(--physics);stroke-width:1}
.fc-svg .ex-clamp{fill:var(--bg2);stroke:var(--ink2);stroke-width:1.2}
.fc-svg .ex-wire{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.fc-svg .ex-contact{fill:var(--ink2)}
.fc-svg .ex-bell{fill:color-mix(in srgb,var(--chemistry) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.fc-svg .ex-ringing{fill:none;stroke:var(--shu);stroke-width:1.8;stroke-linecap:round}
.fc-svg .ex-cell{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
`);
  const flame = (x, y, s = 1) => `<path class="ex-flame" d="M${x} ${y}C${x - 9 * s} ${y - 10 * s} ${x - 4 * s} ${y - 20 * s} ${x} ${y - 30 * s}C${x + 4 * s} ${y - 20 * s} ${x + 9 * s} ${y - 10 * s} ${x} ${y}Z"/><path class="ex-flame2" d="M${x} ${y}C${x - 4 * s} ${y - 6 * s} ${x - 2 * s} ${y - 12 * s} ${x} ${y - 17 * s}C${x + 2 * s} ${y - 12 * s} ${x + 4 * s} ${y - 6 * s} ${x} ${y}Z"/>`;

  /* ---------- ballring: the ball and ring ---------- */
  const BR = { ball: 25.0, hole: 25.01, mass: 69.5, rho: 8.5 };
  const size = (d0, st) => d0 * (1 + EXP.brass * (EXP.temp[st] - EXP.room));
  S.ballFits = (ball, ring) => size(BR.ball, ball) < size(BR.hole, ring);
  S.widget('ballring', (host, cfg, ctx) => {
    const W = 340, H = 256, RX = 170, RY = 146, Y_TOP = 60, Y_BOT = 218;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    const st = { ball: cfg.ball || 'room', ring: cfg.ring || 'room' };
    const vary = fixed ? [] : (cfg.vary || ['ball', 'ring']);
    let tried = null, y = 0, raf = 0, moving = false, frozen = fixed, said = '';
    const motion = !S.reducedMotion();
    const db = () => size(BR.ball, st.ball), dh = () => size(BR.hole, st.ring), fits = () => db() < dh();
    const rho = () => BR.rho / (1 + 3 * EXP.brass * (EXP.temp[st.ball] - EXP.room));
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, 'A brass ball and a brass ring');
    const read = el('div', 'fc-read'); w.appendChild(read);
    const rowsEl = [];
    let btns = null;
    if (!fixed) {
      vary.forEach((k) => {
        const r = el('div', 'fc-chips', `<span class="ex-lab">${k === 'ball' ? 'Ball' : 'Ring'}</span>` + Object.keys(STATE).map((s) => `<button class="fc-chip" type="button" data-o="${k}" data-s="${s}">${{ iced: 'Iced', room: 'Room', hot: 'Heated' }[s]}</button>`).join(''));
        w.appendChild(r); rowsEl.push(r);
        r.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen || moving) return; if (st[k] === b.dataset.s) return; st[k] = b.dataset.s; tried = null; y = 0; said = { iced: `The ${k} has been cooled in iced water, to 0 °C.`, room: `The ${k} is back at room temperature, 30 °C.`, hot: `The ${k} has been heated in a flame, to about 330 °C.` }[b.dataset.s]; paint(); ctx.changed(); });
      });
      btns = btnRow(w, '<button class="btn small" type="button" data-b="go">Try to pass it through</button>');
      btns.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b || frozen || moving) return; if (tried) { tried = null; y = 0; said = ''; paint(); ctx.changed(); return; } go(); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    /** How far the ball travels, from 0 (held up) to 1 (through): a stuck ball rests on the rim. */
    const end = () => (fits() ? 1 : (RY - 0.8 * px(db()) / 2 - Y_TOP) / (Y_BOT - Y_TOP));
    function go() {
      cancelAnimationFrame(raf);
      const done = () => { moving = false; tried = { ...st, fits: fits() }; y = end(); said = verdict(); paint(); ctx.changed(); };
      if (!motion) { done(); return; }
      moving = true; ctx.changed();
      const t0 = performance.now(), dur = 1300;
      const step = (now) => { if (!host.isConnected) return; y = Math.min(1, (now - t0) / dur) * end(); paint(); if (y < end()) raf = requestAnimationFrame(step); else done(); };
      raf = requestAnimationFrame(step);
    }
    function verdict() {
      const B = st.ball, Rg = st.ring;
      if (fits()) {
        if (B === Rg) return B === 'room' ? 'It slips through, but only just: at room temperature the hole is a hundredth of a millimetre wider than the ball.' : `Both are ${STATE[B]}, so both changed size by the same fraction, and the ball still slips through.`;
        if (EXP.temp[Rg] > EXP.temp[B]) return `It goes through easily. The ${STATE[Rg]} ring expanded, and its hole grew with it, as if the hole were made of brass too.`;
        return `It goes through easily. The ${STATE[B]} ball contracted, so it is now smaller than the hole.`;
      }
      if (EXP.temp[B] > EXP.temp[Rg]) return `It sticks on top of the ring. The ${STATE[B]} ball expanded and is now wider than the hole. Its particles vibrate more and move a little further apart; there are no more of them, and they are no bigger.`;
      return `It sticks on top of the ring. The ${STATE[Rg]} ring contracted, and its hole shrank with it, until it was narrower than the ball.`;
    }
    const px = (d) => 56 + (d - 25) * 200; // exaggerated: 1 mm extra would be 200 px
    const fill = (s) => (s === 'hot' ? warm(0.8, BRASS) : s === 'iced' ? `color-mix(in srgb,var(--physics) 30%,${BRASS})` : BRASS);
    function svg() {
      const bd = px(db()), hd = px(dh()), rt = 12;
      let g = '';
      // stand
      g += `<path class="ex-stand" d="M${RX + hd / 2 + rt + 4} ${RY}H${W - 26}V${H - 10}M${W - 50} ${H - 10}H${W - 4}"/>`;
      // ring, far half
      g += `<path class="ex-metal" d="M${f(RX - hd / 2 - rt)} ${RY}A${f(hd / 2 + rt)} ${f((hd / 2 + rt) * 0.28)} 0 0 1 ${f(RX + hd / 2 + rt)} ${RY}H${f(RX + hd / 2)}A${f(hd / 2)} ${f(hd / 2 * 0.28)} 0 0 0 ${f(RX - hd / 2)} ${RY}Z" style="fill:${fill(st.ring)}"/>`;
      // ball on its chain
      const by = Y_TOP + y * (Y_BOT - Y_TOP);
      g += `<path class="ex-chain" d="M${RX} 0V${f(by - bd / 2)}"/>`;
      g += `<circle class="ex-metal" cx="${RX}" cy="${f(by)}" r="${f(bd / 2)}" style="fill:${fill(st.ball)}"/>`;
      // ring, near half (drawn over the ball when the ball is inside it)
      g += `<path class="ex-metal" d="M${f(RX - hd / 2 - rt)} ${RY}A${f(hd / 2 + rt)} ${f((hd / 2 + rt) * 0.28)} 0 0 0 ${f(RX + hd / 2 + rt)} ${RY}H${f(RX + hd / 2)}A${f(hd / 2)} ${f(hd / 2 * 0.28)} 0 0 1 ${f(RX - hd / 2)} ${RY}Z" style="fill:${fill(st.ring)}"/>`;
      if (st.ball !== 'room' && !y) g += `<text x="${RX - bd / 2 - 10}" y="${Y_TOP + 4}" text-anchor="end">ball ${STATE[st.ball]}</text>`;
      if (st.ring !== 'room') g += `<text x="${RX - hd / 2 - rt - 8}" y="${RY + 22}" text-anchor="end">ring ${STATE[st.ring]}</text>`;
      g += `<text x="10" y="${H - 8}" style="font-size:11px">sizes exaggerated</text>`;
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      stage.svg.setAttribute('aria-label', `A ${STATE[st.ball]} brass ball, ${db().toFixed(2)} millimetres across, above a ${STATE[st.ring]} brass ring whose hole is ${dh().toFixed(2)} millimetres across.${tried ? (tried.fits ? ' The ball went through.' : ' The ball is stuck on the ring.') : ''}`);
      const r = [['Ball', nb(`${db().toFixed(2)} mm across`)], ['Hole in the ring', nb(`${dh().toFixed(2)} mm across`)], ['Ball’s mass', nb(`${BR.mass} g`)], ['Ball’s density', nb(`${rho().toFixed(2)} g/cm³`)]];
      if (tried) r.push(['Result', tried.fits ? 'goes through' : 'stuck on top', true]);
      read.innerHTML = rows(r);
      rowsEl.forEach((row) => row.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(st[b.dataset.o] === b.dataset.s)); b.disabled = frozen || moving; }));
      if (btns) { const b = btns.querySelector('[data-b]'); b.textContent = tried ? 'Lift it back up' : 'Try to pass it through'; b.disabled = frozen || moving; }
      note.textContent = nb(said || (vary.length ? 'Heat or ice the ball and the ring, then try to pass the ball through.' : 'Try to pass the ball through the ring.'));
    }
    paint();
    const want = goal && (goal.through ? 'through' : goal.stuck ? 'stuck' : null);
    return {
      ready() { return !goal || !!tried; },
      check() {
        if (!want) return { ok: true };
        if (!tried) return { ok: false, msg: 'Try to pass the ball through first.' };
        if (want === 'through') return tried.fits ? { ok: true } : { ok: false, msg: `The ball is still wider than the hole: ${db().toFixed(2)} mm against ${dh().toFixed(2)} mm. Make the ball smaller, or the hole bigger.` };
        return !tried.fits ? { ok: true } : { ok: false, msg: `The ball went through: ${db().toFixed(2)} mm against a hole of ${dh().toFixed(2)} mm. Make the ball bigger, or the hole smaller.` };
      },
      retry() { said = ''; paint(); },
      reveal() {
        cancelAnimationFrame(raf); moving = false;
        if (want === 'through') { if (!fits()) { if (vary.includes('ring')) st.ring = 'hot'; else st.ball = st.ring; } }
        else if (want === 'stuck') { if (fits()) { if (vary.includes('ball')) { st.ball = 'hot'; st.ring = 'room'; } else st.ring = 'iced'; } }
        tried = { ...st, fits: fits() }; y = end(); said = verdict(); paint();
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- bimetal: a bimetallic strip, and a fire alarm ---------- */
  S.widget('bimetal', (host, cfg, ctx) => {
    const alarm = cfg.device === 'alarm';
    const W = 340, H = alarm ? 212 : 200, X0 = 46, Y0 = alarm ? 112 : 96, L = 230, TH = 7;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null, fixed = !!cfg.static;
    let top = cfg.top || 'brass', temp = cfg.temp || 'room', shown = EXP.temp[temp], raf = 0, moving = false, frozen = fixed, said = '', seen = new Set();
    const canFlip = !fixed && cfg.flip !== false && (cfg.flip || alarm || ctx.free || (goal && goal.bend));
    const temps = alarm ? ['room', 'hot'] : (cfg.temps || ['iced', 'room', 'hot']);
    const motion = !S.reducedMotion();
    const other = (m) => (m === 'brass' ? 'iron' : 'brass');
    /** Curvature (up is positive) at temperature T: the layer that grows more goes on the outside. */
    const CONTACT = 34; // the alarm contact sits this far above the tip's resting place
    const rise = (k) => (Math.abs(k) < 1e-9 ? 0 : (1 - Math.cos(k * L)) / k);
    const kFree = (T) => (top === 'brass' ? -1 : 1) * (T - EXP.room) * 6.7e-6; // exaggerated: 300 °C lifts the tip about 52 px
    /** Curvature as drawn: in the alarm, the contact stops the tip. */
    const kap = (T) => { const k = kFree(T); if (!alarm || rise(k) <= CONTACT) return k; let lo = 0, hi = k; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (rise(m) > CONTACT) hi = m; else lo = m; } return lo; };
    const tipUp = (T) => rise(kFree(T));
    const touching = () => alarm && tipUp(shown) >= CONTACT;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const stage = stageOf(w, W, H, alarm ? 'A fire alarm made with a bimetallic strip' : 'A bimetallic strip of brass and iron');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let order = null, tchips = null;
    if (!fixed) {
      if (canFlip) {
        order = el('div', 'fc-chips', ['brass', 'iron'].map((m) => `<button class="fc-chip" type="button" data-t="${m}">${m === 'brass' ? 'Brass on top' : 'Iron on top'}</button>`).join(''));
        w.appendChild(order);
        order.addEventListener('click', (ev) => { const b = ev.target.closest('[data-t]'); if (!b || frozen || moving || top === b.dataset.t) return; top = b.dataset.t; said = `The strip is turned over: ${top} on top, ${other(top)} underneath.`; setTemp('room', true); });
      }
      tchips = el('div', 'fc-chips', temps.map((s) => `<button class="fc-chip" type="button" data-s="${s}">${alarm ? { room: 'No fire', hot: 'Fire below' }[s] : { iced: 'Cool it in ice', room: 'Room temperature', hot: 'Heat it' }[s]}</button>`).join(''));
      w.appendChild(tchips);
      tchips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (!b || frozen || moving || temp === b.dataset.s) return; said = ''; setTemp(b.dataset.s); });
    }
    const note = el('div', 'nw-note'); if (!fixed) w.appendChild(note);
    function setTemp(s, instant) {
      cancelAnimationFrame(raf); temp = s;
      const to = EXP.temp[s], from = shown;
      const done = () => { moving = false; shown = to; if (s !== 'room') seen.add(`${top}:${s}`); if (!said) said = verdict(); paint(); ctx.changed(); };
      if (!motion || instant) { done(); return; }
      moving = true; const t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; const u = Math.min(1, (now - t0) / 1100); shown = from + (to - from) * u; paint(); if (u < 1) raf = requestAnimationFrame(step); else done(); };
      raf = requestAnimationFrame(step);
    }
    const gain = (m) => 100 * EXP[m] * (EXP.temp[temp] - EXP.room); // mm, on a 10 cm strip
    function verdict() {
      if (temp === 'room') return `At room temperature the two metals are the same length, so the strip is straight.`;
      const up = tipUp(EXP.temp[temp]) > 0, hot = temp === 'hot';
      const base = hot ? `Brass expands more than iron, so the brass side became longer and the strip bent ${up ? 'upwards' : 'downwards'}, with the brass on the outside of the curve.` : `Brass contracts more than iron, so the brass side became shorter and the strip bent ${up ? 'upwards' : 'downwards'}, with the brass on the inside of the curve.`;
      if (!alarm) return base;
      return touching() ? `${base} Its tip pressed against the contact and completed the circuit: the bell rings.` : `${base} Its tip moved away from the contact, so the circuit stays broken and the bell is silent.`;
    }
    /** The strip's centre line from the clamp, as points. */
    function line(T) {
      const k = kap(T), pts = [];
      for (let i = 0; i <= 24; i++) { const s = (L * i) / 24; pts.push(Math.abs(k) < 1e-9 ? [X0 + s, Y0, 0] : [X0 + Math.sin(k * s) / k, Y0 - (1 - Math.cos(k * s)) / k, k * s]); }
      return pts;
    }
    function band(pts, off) { // a layer between offsets off and off + TH/2 above the centre line (negative is below)
      const A = pts.map(([x, y, a]) => [x - Math.sin(a) * off, y - Math.cos(a) * off]), B = pts.map(([x, y, a]) => [x - Math.sin(a) * (off + TH / 2), y - Math.cos(a) * (off + TH / 2)]);
      return 'M' + A.map((p) => p.map(f).join(' ')).join('L') + 'L' + B.reverse().map((p) => p.map(f).join(' ')).join('L') + 'Z';
    }
    function svg() {
      const pts = line(shown), tip = pts[pts.length - 1];
      let g = `<rect class="ex-clamp" x="${X0 - 30}" y="${Y0 - 22}" width="32" height="44" rx="3"/>`;
      const col = (m) => (m === 'brass' ? BRASS : IRON);
      const hotU = clamp((shown - EXP.room) / 300, 0, 1);
      g += `<path class="ex-metal" d="${band(pts, 0)}" style="fill:${hotU > 0.05 ? warm(hotU * 0.7, col(top)) : col(top)}"/>`;
      g += `<path class="ex-metal" d="${band(pts, -TH / 2)}" style="fill:${hotU > 0.05 ? warm(hotU * 0.7, col(other(top))) : col(other(top))}"/>`;
      g += `<text x="${X0 + 8}" y="${Y0 - 14}">${top}</text><text x="${X0 + 8}" y="${Y0 + 22}">${other(top)}</text>`;
      if (temp === 'hot') [0.35, 0.6, 0.85].forEach((u) => { g += flame(X0 + L * u, H - 14, 0.8); });
      if (temp === 'iced') g += `<rect class="ex-ice" x="${X0 + 40}" y="${H - 34}" width="${L - 60}" height="22" rx="4"/><text x="${X0 + L / 2 + 10}" y="${H - 18}" text-anchor="middle">iced water</text>`;
      if (alarm) {
        const cx = X0 + L - 4, cy = Y0 - CONTACT - TH / 2 - 4;
        g += `<rect class="ex-contact" x="${cx - 7}" y="${cy - 6}" width="14" height="6" rx="1"/>`;
        // circuit: clamp to cell to bell to contact
        g += `<path class="ex-wire" d="M${X0 - 14} ${Y0 - 22}V26H130M160 26H232M268 26H${cx}V${cy - 6}"/>`;
        g += `<rect class="ex-cell" x="130" y="18" width="30" height="16" rx="2"/><text x="145" y="14" text-anchor="middle">cell</text>`;
        g += `<path class="ex-bell" d="M236 36Q236 14 250 14Q264 14 264 36Z"/><text x="250" y="52" text-anchor="middle">bell</text>`;
        if (touching()) g += `<path class="ex-ringing" d="M228 18q-6 6 0 14M222 14q-10 10 0 22M272 18q6 6 0 14M278 14q10 10 0 22"/>`;
        g += `<text x="${cx + 12}" y="${cy}" >contact</text>`;
      }
      g += `<circle cx="${f(tip[0])}" cy="${f(tip[1])}" r="0"/>`;
      if (!alarm) g += `<text x="${W - 6}" y="14" text-anchor="end" style="font-size:11px">bending exaggerated</text>`;
      return g;
    }
    function paint() {
      stage.svg.innerHTML = svg();
      const up = tipUp(shown);
      stage.svg.setAttribute('aria-label', `A bimetallic strip with ${top} on top and ${other(top)} underneath, ${{ iced: 'cooled in ice', room: 'at room temperature', hot: 'heated' }[temp]}. ${Math.abs(up) < 1 ? 'It is straight.' : up > 0 ? 'It bends upwards.' : 'It bends downwards.'}${alarm ? (touching() ? ' The bell rings.' : ' The bell is silent.') : ''}`);
      const r = [['Strip', `${top} on top`, true], ['Temperature', nb(`${EXP.temp[temp]} °C`)]];
      if (temp !== 'room') { const v = temp === 'hot' ? 'grew' : 'shrank'; r.push([`Brass ${v} by`, nb(`${Math.abs(gain('brass')).toFixed(2)} mm`)], [`Iron ${v} by`, nb(`${Math.abs(gain('iron')).toFixed(2)} mm`)]); }
      if (alarm) r.push(['Bell', touching() ? 'ringing' : 'silent', true]);
      read.innerHTML = rows(r);
      if (order) order.querySelectorAll('[data-t]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.t === top)); b.disabled = frozen || moving; });
      if (tchips) tchips.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === temp)); b.disabled = frozen || moving; });
      note.textContent = nb(said || (alarm ? 'A fire alarm: the strip’s tip sits just below a contact. Start a fire below it.' : 'A strip of brass and iron, riveted together along their length and clamped at one end.'));
    }
    paint();
    return {
      ready() { return !goal || (!moving && temp !== 'room') || (goal.both && seen.size > 0); },
      check() {
        if (!goal) return { ok: true };
        if (goal.both) { const k = ['hot', 'iced'].filter((s) => ![...seen].some((x) => x.endsWith(':' + s))); return k.length ? { ok: false, msg: `Now ${k[0] === 'hot' ? 'heat it' : 'cool it in ice'}, and compare.` } : { ok: true }; }
        if (goal.ring) {
          if (temp !== 'hot') return { ok: false, msg: 'Start the fire.' };
          return touching() ? { ok: true } : { ok: false, msg: 'Heated, the strip bent away from the contact. The metal that expands more ends up on the outside of the curve. Which metal must be underneath for the strip to bend up?' };
        }
        if (goal.bend) {
          const up = tipUp(EXP.temp[temp]) > 0;
          return (goal.bend === 'up') === up ? { ok: true } : { ok: false, msg: `It bent ${up ? 'up' : 'down'}. The brass side grows more when heated and shrinks more when cooled. How could you make it bend the other way?` };
        }
        return { ok: true };
      },
      retry() { said = ''; paint(); },
      reveal() {
        cancelAnimationFrame(raf); moving = false; said = '';
        if (goal && goal.ring) { top = 'iron'; setTemp('hot', true); return; }
        if (goal && goal.bend) { top = goal.bend === 'up' ? 'iron' : 'brass'; setTemp('hot', true); return; }
        if (goal && goal.both) { seen.add(`${top}:iced`); seen.add(`${top}:hot`); }
        setTemp('hot', true);
      },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
})();
