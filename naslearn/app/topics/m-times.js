/* NasLearn · Maths · Multiplying and dividing (Primary 2)
   Equal groups and arrays, the × sign, the tables of 2, 3, 4, 5 and 10,
   turning an array round, sharing and grouping with ÷, related facts,
   and one step story sums with simple bar models.
   Singapore order: 3 × 4 is read as 3 groups of 4 (or 3 rows of 4).
   Two widgets of its own, registered here:
     txarray  equal groups on plates, or rows of counters, with steppers
     txshare  share counters onto plates, or put them into groups */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;

  S.css('m-times', `
.tx{display:grid;gap:12px;justify-items:center;width:100%}
.tx-svg{width:100%;height:auto;max-width:360px;display:block}
.tx-svg .tx-band{fill:var(--soft)}
.tx-c{fill:var(--subj)}
.tx-dish{fill:var(--soft);stroke:var(--subj);stroke-width:1.8}
.tx-dish.odd{stroke:var(--shu)}
.tx-new{animation:txIn .26s ease-out both;transform-box:fill-box;transform-origin:center}
@keyframes txIn{from{opacity:0;transform:scale(.3)}}
.tx-turned{animation:txTurn .5s cubic-bezier(.2,.8,.2,1) both;transform-box:fill-box;transform-origin:center}
@keyframes txTurn{from{transform:rotate(-90deg)}}
.tx-line{font:700 20px/1.35 var(--text);text-align:center;min-height:28px}
.tx-sum{display:block;font:700 30px/1.2 var(--text);margin-top:4px;font-variant-numeric:tabular-nums}
.tx-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px 10px;width:100%;max-width:360px}
.tx-col .nw-ctl{flex-wrap:nowrap;gap:6px}
.tx-col{display:grid;justify-items:center;gap:4px}
.tx-lab{font:700 15px var(--text);color:var(--ink2);text-align:center}
.tx-n{font:700 24px var(--text);min-width:30px;text-align:center}
.tx-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.tx-btn{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:46px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.tx-btn.quiet{border-color:var(--line2)}
.tx-btn:active{transform:scale(.96)}
.tx-btn:disabled{opacity:.35;pointer-events:none}
.tx-pile{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-content:center;min-height:50px;width:100%;max-width:290px;padding:8px;border:1.5px dashed var(--line2);border-radius:12px}
.tx-pile i,.tx-ring i{display:block;width:16px;height:16px;border-radius:50%;background:var(--subj)}
.tx-pile:empty::before{content:attr(data-empty);color:var(--ink3);font-size:15px}
.tx-plates{display:grid;grid-template-columns:repeat(var(--p),minmax(46px,92px));gap:8px;justify-content:center;width:100%}
.tx-pl{display:grid;justify-items:center;gap:2px}
.tx-plbtn{appearance:none;display:block;width:100%;aspect-ratio:1;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;touch-action:manipulation}
.tx-plbtn svg{width:100%;height:100%;display:block}
.tx-plbtn:active{transform:scale(.95)}
.tx-plbtn:disabled{cursor:default;transform:none}
.tx-pl b{font:700 18px var(--text);min-height:24px}
.tx-groups{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;min-height:36px}
.tx-ring{display:grid;grid-template-columns:repeat(var(--n),16px);gap:5px;padding:9px 13px;border:2px solid var(--subj);border-radius:24px;background:var(--soft)}
`);

  /* ---------- helpers ---------- */
  const plural = (n, one, many) => (n === 1 ? one : many);
  /** Dots for one group: how many in each row of the little pattern. */
  function dotRows(n) {
    if (n <= 0) return [];
    const per = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : n === 9 ? 3 : n === 10 ? 5 : Math.ceil(Math.sqrt(n));
    const rows = []; let left = n;
    while (left > 0) { rows.push(Math.min(per, left)); left -= per; }
    return rows;
  }
  /** SVG circles for n dots inside a dish of radius R centred on (cx, cy). */
  function dotsIn(n, cx, cy, R, newLast) {
    const rows = dotRows(n); if (!rows.length) return '';
    const per = Math.max(...rows), hy = (rows.length - 1) / 2, hx = (per - 1) / 2;
    const s = Math.min(0.55 * R, (0.86 * R) / (Math.hypot(hx, hy) + 0.4));
    const r = Math.min(0.2 * R, s * 0.38);
    let out = '', k = 0;
    rows.forEach((m, j) => {
      for (let q = 0; q < m; q++) {
        k++;
        out += `<circle class="tx-c${newLast && k === n && !S.reducedMotion() ? ' tx-new' : ''}" cx="${(cx + (q - (m - 1) / 2) * s).toFixed(1)}" cy="${(cy + (j - hy) * s).toFixed(1)}" r="${r.toFixed(1)}"/>`;
      }
    });
    return out;
  }
  const stepper = (key, label, aria) => `<div class="tx-col"><span class="tx-lab">${label}</span><div class="nw-ctl"><button class="nw-step" type="button" data-k="${key}" data-d="-1" aria-label="${aria} one fewer">−</button><b class="tx-n" data-n="${key}"></b><button class="nw-step" type="button" data-k="${key}" data-d="1" aria-label="${aria} one more">+</button></div></div>`;

  /* ---------- txarray: equal groups, or an array ----------
     cfg: mode 'groups' | 'array' (default), rows (groups), cols (in each), max {rows, cols} (10 each),
          exact {rows, cols} (the one to make), exactMsg, target (any equal groups making this), min (smallest
          row or group, default 1), turn (a Turn round button, array only), fixed (no steppers),
          sign (show the × sentence), hideTotal (no total), line: false (no words at all),
          groups [4, 4, 3] (a picture of groups that may not be equal), static.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('txarray', (host, cfg, ctx) => {
    const groupsMode = cfg.mode === 'groups';
    const live = !cfg.static && !cfg.groups;
    const max = Object.assign({ rows: 10, cols: 10 }, cfg.max || {});
    const min = cfg.min || 1;
    let rows = cfg.rows || 1, cols = cfg.cols || 1;
    let touched = false, locked = false, turned = false, lastAdd = false;
    const W = 340;
    const words = groupsMode ? ['group', 'groups', 'Groups', 'In each group'] : ['row', 'rows', 'Rows', 'In each row'];
    const w = el('div', 'tx');
    w.innerHTML = `<svg class="tx-svg" viewBox="0 0 ${W} 100" role="img"></svg>
      ${live && !cfg.fixed ? `<div class="tx-ctl">${stepper('rows', words[2], groupsMode ? 'Groups:' : 'Rows:')}${stepper('cols', words[3], groupsMode ? 'In each group:' : 'In each row:')}</div>` : ''}
      ${live && cfg.turn && !groupsMode ? '<div class="tx-acts"><button class="tx-btn" type="button" data-turn>Turn round</button></div>' : ''}
      ${cfg.line === false ? '' : '<div class="tx-line" aria-live="polite"></div>'}
      ${live ? '<div class="nw-note"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), line = w.querySelector('.tx-line'), note = w.querySelector('.nw-note');
    const total = () => rows * cols;
    const desc = (r, c) => `${r} ${plural(r, words[0], words[1])} of ${c}`;
    const sentence = () => (cfg.hideTotal ? `${desc(rows, cols)}.` : `${desc(rows, cols)} ${rows === 1 ? 'makes' : 'make'} ${total()}.`);

    function drawArray() {
      const cell = Math.min(34, 316 / cols, 230 / rows);
      const gw = cols * cell, gh = rows * cell, H = Math.max(70, gh + 20);
      const x0 = (W - gw) / 2, y0 = (H - gh) / 2;
      let s = '';
      for (let r = 0; r < rows; r++) s += `<rect class="tx-band" x="${(x0 - 4).toFixed(1)}" y="${(y0 + r * cell + 2).toFixed(1)}" width="${(gw + 8).toFixed(1)}" height="${(cell - 4).toFixed(1)}" rx="${((cell - 4) / 2).toFixed(1)}"/>`;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const isNew = lastAdd && !S.reducedMotion() && (lastAdd === 'rows' ? r === rows - 1 : c === cols - 1);
        s += `<circle class="tx-c${isNew ? ' tx-new' : ''}" cx="${(x0 + (c + 0.5) * cell).toFixed(1)}" cy="${(y0 + (r + 0.5) * cell).toFixed(1)}" r="${(cell * 0.34).toFixed(1)}"/>`;
      }
      sv.setAttribute('viewBox', `0 0 ${W} ${H.toFixed(0)}`);
      sv.innerHTML = turned && !S.reducedMotion() ? `<g class="tx-turned">${s}</g>` : s;
    }
    function drawGroups() {
      const counts = cfg.groups || new Array(rows).fill(cols);
      const g = counts.length;
      const per = g <= 4 ? g : g <= 6 ? 3 : g <= 8 ? 4 : 5;
      const nRows = Math.ceil(g / per), gap = 10;
      const R = Math.min(44, (W - gap * (per + 1)) / per / 2);
      const H = nRows * (2 * R + gap) + gap;
      let s = '';
      counts.forEach((n, i) => {
        const row = Math.floor(i / per), col = i % per, inRow = Math.min(per, g - row * per);
        const cx = (W - (inRow * 2 * R + (inRow - 1) * gap)) / 2 + R + col * (2 * R + gap);
        const cy = gap + R + row * (2 * R + gap);
        s += `<circle class="tx-dish" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R - 1).toFixed(1)}"/>`;
        s += dotsIn(n, cx, cy, R - 1, lastAdd && (lastAdd === 'cols' || i === g - 1));
      });
      sv.setAttribute('viewBox', `0 0 ${W} ${H.toFixed(0)}`);
      sv.innerHTML = s;
      sv.setAttribute('aria-label', cfg.groups ? `${g} groups, with ${counts.slice(0, -1).join(', ')} and ${counts[g - 1]} in them` : desc(rows, cols));
    }
    function paint() {
      if (groupsMode) drawGroups(); else drawArray();
      if (!cfg.groups) sv.setAttribute('aria-label', cfg.hideTotal || cfg.line === false ? desc(rows, cols) : sentence());
      if (line) line.innerHTML = cfg.groups ? '' : `${sentence()}${cfg.sign ? `<span class="tx-sum">${rows} × ${cols}${cfg.hideTotal ? '' : ` = ${total()}`}</span>` : ''}`;
      w.querySelectorAll('[data-n]').forEach((b) => { b.textContent = b.dataset.n === 'rows' ? rows : cols; });
      w.querySelectorAll('[data-d]').forEach((b) => {
        const v = b.dataset.k === 'rows' ? rows : cols;
        b.disabled = locked || (+b.dataset.d < 0 ? v <= 1 : v >= max[b.dataset.k]);
      });
      const t = w.querySelector('[data-turn]'); if (t) t.disabled = locked;
      lastAdd = false; turned = false;
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const b = ev.target.closest('[data-d]');
        if (b) {
          const k = b.dataset.k, d = +b.dataset.d;
          if (k === 'rows') rows = S.clamp(rows + d, 1, max.rows); else cols = S.clamp(cols + d, 1, max.cols);
          touched = true; lastAdd = d > 0 ? k : false; S.sfx('tap');
          const what = k === 'rows' ? (d > 0 ? `Added a ${words[0]}` : `Took away a ${words[0]}`) : (d > 0 ? `One more in each ${words[0]}` : `One fewer in each ${words[0]}`);
          if (note) note.textContent = `${what}: now ${desc(rows, cols)}.`;
          paint(); ctx.changed(); return;
        }
        if (ev.target.closest('[data-turn]')) {
          const r0 = rows, c0 = cols;
          [rows, cols] = [cols, rows]; touched = true; turned = true; S.sfx('tap');
          if (note) note.textContent = `${desc(r0, c0)} turned round is ${desc(rows, cols)}.${cfg.hideTotal ? '' : ` Still ${total()}.`}`;
          paint(); ctx.changed();
        }
      });
    }
    paint();

    const marked = live && !ctx.figure && !ctx.free;
    function pair(t) {
      for (let r = Math.floor(Math.sqrt(t)); r >= min; r--) if (t % r === 0 && t / r <= max.cols && t / r >= min && r <= max.rows) return [r, t / r];
      return [1, t];
    }
    return {
      speak: () => (line ? line.textContent : ''),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        if (cfg.exact) {
          const e = cfg.exact;
          if (rows === e.rows && cols === e.cols) return { ok: true };
          if (cfg.exactMsg) return { ok: false, msg: cfg.exactMsg };
          if (rows !== e.rows) return { ok: false, msg: groupsMode ? `Count the groups. You need ${e.rows}; you have ${rows}.` : `Count the rows. You need ${e.rows}; you have ${rows}.` };
          return { ok: false, msg: groupsMode ? `Count one group. Each group needs ${e.cols}; yours have ${cols}.` : `Count one row. Each row needs ${e.cols}; yours have ${cols}.` };
        }
        if (cfg.target != null) {
          if (total() !== cfg.target) return { ok: false, msg: `${desc(rows, cols)} ${rows === 1 ? 'makes' : 'make'} ${total()}. You need ${cfg.target}.` };
          if (rows < min || cols < min) return { ok: false, msg: `That makes ${cfg.target}. Now use at least ${min} ${words[1]}, with at least ${min} in each.` };
          return { ok: true };
        }
        return { ok: true };
      },
      retry() { paint(); },
      reveal() {
        if (cfg.exact) { rows = cfg.exact.rows; cols = cfg.exact.cols; }
        else if (cfg.target != null) [rows, cols] = pair(cfg.target);
        touched = true; paint();
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- txshare: share onto plates, or put into groups ----------
     cfg: mode 'share' (default) | 'group', total, plates (share), size (group),
          sign (show the ÷ sentence when done), hideResult (do not say how many groups),
          adjust (steppers to change the counters and the plates or group size),
          static with done: true (a picture of the shared plates).
     Share: tap a plate to put one counter on it, or give one to each plate.
     Group: make a group at a time. In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('txshare', (host, cfg, ctx) => {
    const grouping = cfg.mode === 'group';
    const live = !cfg.static;
    let total = cfg.total || 12, plates = cfg.plates || 3, size = cfg.size || 4;
    let pile = total, on = [], groups = 0, touched = false, locked = false, last = -1;
    const reset = () => { pile = total; on = new Array(plates).fill(0); groups = 0; last = -1; };
    reset();
    if (cfg.static && cfg.done) {
      if (grouping) { groups = Math.floor(total / size); pile = total - groups * size; }
      else { const each = Math.floor(total / plates); on = on.map(() => each); pile = total - each * plates; }
    }
    const w = el('div', 'tx');
    w.innerHTML = `${live && cfg.adjust ? `<div class="tx-ctl">${stepper('total', 'Counters', 'Counters:')}${grouping ? stepper('size', 'In each group', 'In each group:') : stepper('plates', 'Plates', 'Plates:')}</div>` : ''}
      ${cfg.static ? '' : `<div class="tx-pile" data-empty="${grouping ? 'All in groups' : 'All shared'}" role="img"></div>`}
      ${grouping ? '<div class="tx-groups"></div>' : '<div class="tx-plates"></div>'}
      ${live ? `<div class="tx-acts">${grouping ? `<button class="tx-btn" type="button" data-act="group"></button>` : '<button class="tx-btn" type="button" data-act="deal">One to each plate</button>'}<button class="tx-btn quiet" type="button" data-act="reset">Start again</button></div>` : ''}
      <div class="tx-line" aria-live="polite"></div>
      ${live ? '<div class="nw-note"></div>' : ''}`;
    host.appendChild(w);
    const pileEl = w.querySelector('.tx-pile'), line = w.querySelector('.tx-line'), note = w.querySelector('.nw-note');
    const platesEl = w.querySelector('.tx-plates'), groupsEl = w.querySelector('.tx-groups');
    const equal = () => on.every((n) => n === on[0]);
    const say = (t) => { if (note) note.textContent = t; };

    function lineText() {
      if (grouping) {
        if (pile === total) return `${total} counters. Make groups of ${size}.`;
        if (pile === 0) return cfg.hideResult ? `All ${total} are in groups of ${size}. Count the groups.` : `${total} in groups of ${size} makes ${groups} ${plural(groups, 'group', 'groups')}.${cfg.sign ? `<span class="tx-sum">${total} ÷ ${size} = ${groups}</span>` : ''}`;
        if (pile < size) return `${pile} left. That is not enough for another group of ${size}.`;
        return `${pile} left to put in groups.`;
      }
      const pl = plural(plates, 'plate', 'plates');
      if (pile === total) return `${total} to share on ${plates} ${pl}.`;
      if (pile === 0 && equal()) return `${total} shared equally on ${plates} ${pl}: ${on[0]} on each.${cfg.sign ? `<span class="tx-sum">${total} ÷ ${plates} = ${on[0]}</span>` : ''}`;
      if (pile === 0) return 'All shared, but the plates do not all have the same number.';
      if (pile < plates && equal()) return `${pile} left. That is not enough for one more on every plate.`;
      return `${pile} left to share.`;
    }
    function paint() {
      if (pileEl) {
        pileEl.innerHTML = '<i></i>'.repeat(pile);
        pileEl.setAttribute('aria-label', pile ? `${pile} counters left` : pileEl.dataset.empty);
      }
      if (platesEl) {
        platesEl.style.setProperty('--p', plates);
        platesEl.innerHTML = on.map((n, i) => {
          const svg = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="tx-dish${pile === 0 && !equal() ? ' odd' : ''}" cx="50" cy="50" r="46"/>${dotsIn(n, 50, 50, 46, i === last)}</svg>`;
          return `<div class="tx-pl">${live ? `<button class="tx-plbtn" type="button" data-p="${i}" aria-label="Plate ${i + 1}: ${n} on it. Tap to put one more on." ${locked ? 'disabled' : ''}>${svg}</button>` : `<div class="tx-plbtn" role="img" aria-label="Plate ${i + 1}: ${n} on it">${svg}</div>`}<b>${n}</b></div>`;
        }).join('');
      }
      if (groupsEl) {
        groupsEl.innerHTML = Array.from({ length: groups }, () => `<div class="tx-ring" style="--n:${Math.min(size, 5)}" role="img" aria-label="A group of ${size}">${'<i></i>'.repeat(size)}</div>`).join('');
        const b = w.querySelector('[data-act="group"]');
        if (b) { b.textContent = `Make a group of ${size}`; b.disabled = locked || pile < size; }
      }
      const deal = w.querySelector('[data-act="deal"]'); if (deal) deal.disabled = locked || pile === 0;
      const rs = w.querySelector('[data-act="reset"]'); if (rs) rs.disabled = locked || pile === total;
      w.querySelectorAll('[data-n]').forEach((b) => { b.textContent = { total, plates, size }[b.dataset.n]; });
      w.querySelectorAll('[data-d]').forEach((b) => {
        const k = b.dataset.k, v = { total, plates, size }[k], hi = { total: 30, plates: 6, size: 10 }[k];
        b.disabled = locked || (+b.dataset.d < 0 ? v <= 1 : v >= hi);
      });
      line.innerHTML = lineText();
      last = -1;
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const st = ev.target.closest('[data-d]');
        if (st) {
          const k = st.dataset.k, d = +st.dataset.d;
          if (k === 'total') total = S.clamp(total + d, 1, 30);
          if (k === 'plates') plates = S.clamp(plates + d, 1, 6);
          if (k === 'size') size = S.clamp(size + d, 1, 10);
          reset(); S.sfx('tap'); say(''); paint(); ctx.changed(); return;
        }
        const p = ev.target.closest('[data-p]');
        if (p) {
          if (!pile) { say('There are none left to share.'); return; }
          const i = +p.dataset.p; on[i]++; pile--; last = i; touched = true; S.sfx('tap');
          say(`One more on plate ${i + 1}. It has ${on[i]}.`);
          paint(); ctx.changed(); return;
        }
        const a = ev.target.closest('[data-act]');
        if (!a) return;
        const act = a.dataset.act;
        if (act === 'deal') {
          let given = 0;
          for (let i = 0; i < plates && pile > 0; i++) { on[i]++; pile--; given++; }
          touched = true; S.sfx('tap');
          say(given === plates ? 'One more on each plate.' : `There were only ${given} left, so not every plate got one.`);
        } else if (act === 'group') {
          if (pile < size) return;
          pile -= size; groups++; touched = true; S.sfx('tap');
          say(cfg.hideResult ? `Made a group of ${size}.` : `Made a group of ${size}. That is ${groups} ${plural(groups, 'group', 'groups')}.`);
        } else if (act === 'reset') { reset(); S.sfx('tap'); say('Back to the start.'); }
        paint(); ctx.changed();
      });
    }
    paint();
    const marked = live && !ctx.figure && !ctx.free;
    return {
      speak: () => line.textContent,
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        if (grouping) return pile === 0 ? { ok: true } : { ok: false, msg: `${pile} ${plural(pile, 'is', 'are')} not in a group yet.` };
        if (pile > 0) return { ok: false, msg: `There ${plural(pile, 'is', 'are')} still ${pile} to share. Keep going.` };
        if (!equal()) return { ok: false, msg: 'The plates do not all have the same number. Sharing equally means every plate gets the same. Try again starts the sharing again.' };
        return { ok: true };
      },
      retry() { if (!grouping && pile === 0 && !equal()) reset(); paint(); },
      reveal() {
        if (grouping) { groups = Math.floor(total / size); pile = total - groups * size; }
        else { const each = Math.floor(total / plates); on = on.map(() => each); pile = total - each * plates; }
        touched = true; paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- the topic ---------- */
  const M = '−';
  const arr = (rows, cols, more) => Object.assign({ type: 'txarray', mode: 'array', rows, cols, static: true }, more || {});
  const grp = (rows, cols, more) => Object.assign({ type: 'txarray', mode: 'groups', rows, cols, static: true }, more || {});
  const units = (n, v, total, label) => ({ type: 'bar', kind: 'part', total, parts: Array.from({ length: n }, (_, i) => ({ v: i === 0 ? v : (v === '?' ? '' : v), w: 1, label: i === 0 ? label : '' })) });

  /** Keep a sum such as 3 × 4 = 12 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'mode', 'lesson', 'glyph', 'answers', 'bank']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, '\u00a0$1\u00a0');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-times', subject: 'maths', title: 'Multiplying and dividing',
    unit: 'Whole numbers',
    blurb: 'Make equal groups and arrays, count in 2s, 3s, 4s, 5s and 10s, and share things out equally. Use × and ÷ to write what you see.',
    badge: { name: 'Times tabler', glyph: 'three' },
    lessons: [
      {
        id: 'groups', title: 'Equal groups', mins: 5,
        goal: 'See equal groups, and say how many groups and how many in each.',
        screens: [
          { type: 'choice', text: 'Mum puts strawberries on plates.', fig: grp(3, 4, { line: false }),
            ask: 'How many strawberries are on each plate?', options: ['3', '4', '12'], answer: 1, cols: true,
            wrong: { 0: '3 is how many plates there are. Count the strawberries on one plate.', 2: '12 is all the strawberries. Count the ones on just one plate.' },
            hint: 'Look at one plate only, and count.',
            why: 'Each plate has 4 strawberries. Every plate has the same number.' },
          { type: 'say', title: 'Equal groups',
            text: `Every plate has the same number, so these are ${term('equal groups')}. There are 3 groups of 4. Count them all: 12.`,
            fig: grp(3, 4) },
          { type: 'choice', text: 'Ben puts sweets in bags.', fig: { type: 'txarray', mode: 'groups', groups: [4, 4, 3], line: false },
            ask: 'Are these equal groups?', options: ['Yes', 'No'], answer: 1, cols: true,
            wrong: { 0: 'There are 3 bags. Count the sweets in each bag. Are they all the same?' },
            hint: 'Count the sweets in each bag.',
            why: 'Two bags have 4 sweets, but one bag has only 3. The groups are not equal.' },
          { type: 'widget', text: 'Use + and − to change the groups.', ask: 'Make 4 groups of 2.',
            widget: { type: 'txarray', mode: 'groups', rows: 1, cols: 1, exact: { rows: 4, cols: 2 } },
            hint: 'First make 4 groups. Then put 2 in each group.',
            why: '4 groups, with 2 in each group. 4 groups of 2 make 8.' },
          { type: 'number', text: 'Here are 5 groups of 2.', fig: grp(5, 2, { line: false }),
            ask: 'How many are there in all?', answer: 10,
            wrong: { 7: '7 is 5 + 2. There are 5 groups, and each group has 2.', 5: '5 is how many groups there are. Count every dot.' },
            hint: 'Count in 2s: 2, 4, 6, and keep going.',
            why: '2, 4, 6, 8, 10. 5 groups of 2 make 10.' },
          { type: 'choice', fig: grp(4, 3, { line: false }),
            ask: 'Which adding sentence shows these groups?', options: ['3 + 3 + 3 + 3', '4 + 3', '4 + 4 + 4'], answer: 0,
            wrong: { 1: '4 + 3 adds the number of groups to the number in one group. Each group needs its own number.', 2: '4 + 4 + 4 would be 3 groups of 4. Count how many are in one group here.' },
            hint: 'How many are in one group? Add that number once for each group.',
            why: 'There are 4 groups of 3, so we add 3 four times: 3 + 3 + 3 + 3 = 12.' },
          { type: 'number', text: 'A tricycle has 3 wheels.', ask: 'How many wheels do 4 tricycles have?', answer: 12,
            wrong: { 7: '7 is 4 + 3. Each of the 4 tricycles has its own 3 wheels.', 9: 'That is 3 tricycles. Count one more 3.' },
            hint: 'Count in 3s, once for each tricycle.',
            why: '3, 6, 9, 12. 4 groups of 3 make 12 wheels.' },
          { type: 'widget', text: 'Now you choose the groups.', ask: 'Make 12 with equal groups.',
            widget: { type: 'txarray', mode: 'groups', rows: 1, cols: 1, target: 12, min: 2 },
            hint: 'Pick how many go in each group. Then add groups until there are 12 in all.',
            why: '12 can be 2 groups of 6, 3 groups of 4, 4 groups of 3 or 6 groups of 2. All of them make 12.' },
        ],
        takeaways: ['Equal groups have the same number in each group.', '3 groups of 4 make 12.', '4 groups of 3 is the same as 3 + 3 + 3 + 3.'],
        say: { prompt: 'In your own words: what are equal groups?', ref: 'Equal groups all have the same number in them. 3 plates with 4 strawberries on each plate are equal groups: 3 groups of 4.' },
      },
      {
        id: 'arrays', title: 'Arrays and the × sign', mins: 5,
        goal: 'Read rows of things as an array, write it with ×, and turn it round.',
        screens: [
          { type: 'choice', text: 'Chairs are set out in rows.', fig: arr(3, 5, { line: false }),
            ask: 'How many chairs are in each row?', options: ['3', '5', '15'], answer: 1, cols: true,
            wrong: { 0: '3 is how many rows there are. Count across one row.', 2: '15 is all the chairs. Count across one row only.' },
            hint: 'A row goes across. Count one row.',
            why: 'Each row has 5 chairs. Every row has the same number.' },
          { type: 'say', title: 'Arrays',
            text: `Equal rows make an ${term('array')}. 3 rows of 5 make 15. We write 3 × 5 = 15, and say “3 times 5 equals 15”.`,
            fig: arr(3, 5, { sign: true }) },
          { type: 'widget', text: `× is the sign to ${term('multiply')}. 2 × 6 means 2 rows of 6.`, ask: 'Make 2 × 6 with counters.',
            widget: { type: 'txarray', mode: 'array', rows: 1, cols: 1, sign: true, exact: { rows: 2, cols: 6 } },
            hint: 'Make the rows first. Then count across one row.',
            why: '2 rows of 6 make 12. 2 × 6 = 12.' },
          { type: 'fill', mathy: true, text: 'Write a times sentence for this array.', fig: arr(4, 3, { line: false }),
            template: '{0} × {1} = {2}', bank: ['4', '3', '12', '7'], answers: ['4', '3', '12'],
            wrong: { 7: '7 is 4 + 3. The × sign is not adding. Count all the counters.', 3: 'Start with the number of rows. How many rows go down?' },
            hint: 'Count the rows. Count one row. Then count them all.',
            why: '4 rows of 3 make 12. 4 × 3 = 12.' },
          { type: 'widget', text: 'Here are 3 rows of 4.', ask: 'Turn the array round, then press Check.',
            widget: { type: 'txarray', mode: 'array', rows: 3, cols: 4, fixed: true, turn: true, sign: true, exact: { rows: 4, cols: 3 }, exactMsg: 'Press Turn round to turn the array.' },
            hint: 'Press the Turn round button under the counters.',
            why: '3 rows of 4 became 4 rows of 3. There are still 12. 3 × 4 = 12 and 4 × 3 = 12.' },
          { type: 'say', title: 'Turn it round',
            text: 'Turning an array round does not change how many there are. 3 × 4 = 12 and 4 × 3 = 12, so 3 × 4 = 4 × 3.',
            fig: arr(4, 3, { sign: true }) },
          { type: 'choice', ask: '5 × 2 = 10. What is 2 × 5?', options: ['10', '7', '3'], answer: 0, cols: true, big: true,
            wrong: { 1: '7 is 5 + 2. The × sign is not adding. Think of 5 rows of 2.', 2: '3 is 5 − 2. Turning an array round does not take any away.' },
            hint: 'Think of an array of 5 rows of 2. Turn it round.',
            why: '2 × 5 = 10. Turning the array round keeps all 10 counters.' },
          { type: 'number', text: 'A garden has 5 rows of plants. There are 4 plants in each row.', ask: 'How many plants are there?', answer: 20,
            wrong: { 9: '9 is 5 + 4. There are 5 rows, and each row has 4.', 16: 'That is 4 rows of 4. There are 5 rows.' },
            hint: '5 rows of 4. Count in 4s, or turn it round and count in 5s.',
            why: '5 × 4 = 20. Turned round, it is 4 rows of 5: 5, 10, 15, 20.' },
          { type: 'choice', ask: 'Which is the same as 4 × 10?', options: ['10 × 4', '4 + 10', '14'], answer: 0, cols: true,
            wrong: { 1: '4 + 10 adds the numbers. 4 × 10 means 4 groups of 10.', 2: '14 is 4 + 10. 4 × 10 means 4 groups of 10, which is much more.' },
            hint: 'Think of 4 rows of 10. Which one makes the same array?',
            why: '10 × 4 is 4 × 10 turned round. Both make 40.' },
        ],
        takeaways: ['Equal rows make an array.', '3 rows of 5 is 3 × 5 = 15.', 'Turning an array round keeps the same number: 3 × 4 = 4 × 3.'],
        say: { prompt: 'In your own words: why is 3 × 4 the same as 4 × 3?', ref: '3 rows of 4 make 12. Turn the array round and it is 4 rows of 3. No counters are added or taken away, so it is still 12.' },
      },
      {
        id: 'tables', title: 'Counting in 2s, 3s, 4s, 5s and 10s', mins: 5,
        goal: 'Count in equal steps to find facts in the tables of 2, 3, 4, 5 and 10.',
        screens: [
          { type: 'widget', text: 'Hop along the line in 2s.', ask: 'Start on 0. Hop to 10.',
            widget: { type: 'numline', from: 0, to: 20, step: 1, major: 2, start: 0, target: 10, hops: [2], back: true },
            hint: 'Each hop adds 2. Keep hopping, and stop when you land on 10.',
            why: '0, 2, 4, 6, 8, 10. That is 5 hops of 2, so 5 × 2 = 10.' },
          { type: 'say', title: 'Counting in steps',
            text: `Counting in 2s gives the ${term('times table')} of 2. 5 hops of 2 land on 10, so 5 × 2 = 10.`,
            fig: { type: 'numline', static: true, from: 0, to: 20, step: 1, major: 2, jumps: { from: 0, by: 2, count: 5 } } },
          { type: 'fill', text: 'Count in 5s.', template: '5, 10, {0}, 20, {1}', bank: ['15', '25', '11', '30'], answers: ['15', '25'],
            wrong: { 11: '11 is only 1 more than 10. Counting in 5s adds 5 each time.', 30: '30 is 10 more than 20. Add just 5.' },
            hint: 'Each number is 5 more than the one before.',
            why: 'Counting in 5s: 5, 10, 15, 20, 25. The last digit goes 5, 0, 5, 0.' },
          { type: 'widget', text: 'Now hop in 4s.', ask: 'Start on 0. Hop to 20.',
            widget: { type: 'numline', from: 0, to: 40, step: 1, major: 4, start: 0, target: 20, hops: [4], back: true },
            hint: 'Each hop adds 4. Count your hops as you go.',
            why: '4, 8, 12, 16, 20. That is 5 hops of 4, so 5 × 4 = 20.' },
          { type: 'number', text: 'Count in 10s: 10, 20, 30, and on.', ask: '6 × 10 = ?', answer: 60,
            wrong: { 16: '16 is 6 + 10. 6 × 10 means 6 groups of 10.', 50: 'That is 5 tens. Count one more 10.', 70: 'That is 7 tens. Count again, six times.' },
            hint: 'Count in 10s, six times. Use a finger for each 10.',
            why: '10, 20, 30, 40, 50, 60. 6 tens make 60.' },
          { type: 'choice', fig: { type: 'numline', static: true, from: 0, to: 50, step: 5, major: 5, jumps: { from: 0, by: 5, count: 10 } },
            ask: 'In the 5 times table, what is the last digit of each number?', options: ['Always 0 or 5', 'Always 5', 'Always 0'], answer: 0,
            wrong: { 1: 'Look at 10, 20 and 30. They are in the 5 times table too.', 2: 'Look at 5, 15 and 25. They are in the 5 times table too.' },
            hint: 'Read the numbers under the line. Look at the last digit of each.',
            why: 'The 5 times table goes 5, 10, 15, 20, 25, and on. Every number ends in 5 or 0.' },
          { type: 'number', text: 'Count in 3s.', ask: '7 × 3 = ?', answer: 21,
            wrong: { 10: '10 is 7 + 3. 7 × 3 means 7 groups of 3.', 24: 'That is one 3 too many. Count 7 threes, a finger for each.', 18: 'That is one 3 too few. Count 7 threes, a finger for each.' },
            hint: 'Count 7 threes: 3, 6, 9, and keep going. Use a finger for each 3.',
            why: '3, 6, 9, 12, 15, 18, 21. 7 × 3 = 21.' },
          { type: 'number', text: 'A stool has 3 legs.', ask: 'How many legs do 6 stools have?', fig: units(6, 3, '?', '1 stool'), answer: 18,
            wrong: { 9: '9 is 6 + 3. Each of the 6 stools has its own 3 legs.', 15: 'That is 5 stools. Count one more 3.' },
            hint: 'The bar has 6 equal parts, with 3 in each. Count in 3s.',
            why: '6 × 3 = 18. Count in 3s: 3, 6, 9, 12, 15, 18.' },
          { type: 'choice', text: 'Ravi counts in 4s: 4, 8, 12, 16, 18.', ask: 'Which number is wrong?', options: ['18', '12', '16'], answer: 0, cols: true,
            wrong: { 1: '4, 8, 12: each is 4 more than the one before. Check the last step.', 2: '12 and 4 more is 16, so 16 fits. Check the last step.' },
            hint: 'Check each step. Is it 4 more each time?',
            why: 'After 16 comes 20, not 18. Ravi added 2 instead of 4.' },
        ],
        takeaways: ['Counting in equal steps gives a times table.', '5 hops of 2 land on 10, so 5 × 2 = 10.', 'Numbers in the 5 times table end in 5 or 0. Numbers in the 10 times table end in 0.'],
        say: { prompt: 'In your own words: how can you find 6 × 3?', ref: 'Count in 3s six times: 3, 6, 9, 12, 15, 18. So 6 × 3 = 18.' },
      },
      {
        id: 'divide', title: 'Sharing and grouping', mins: 5,
        goal: 'Share equally, make equal groups, and write it with ÷.',
        screens: [
          { type: 'widget', text: 'There are 12 strawberries and 3 plates.', ask: 'Share them equally. Tap a plate to put one on it.',
            widget: { type: 'txshare', mode: 'share', total: 12, plates: 3 },
            hint: 'Give one to each plate in turn, until none are left.',
            why: 'Each plate has 4. 12 shared equally on 3 plates gives 4 on each.' },
          { type: 'say', title: 'Sharing and the ÷ sign',
            text: `Sharing equally is ${term('dividing')}. We write 12 ÷ 3 = 4, and say “12 divided by 3 equals 4”.`,
            fig: { type: 'txshare', static: true, done: true, total: 12, plates: 3, sign: true } },
          { type: 'number', text: 'Dividing can also mean making groups. Put the 12 into groups of 4.',
            fig: { type: 'txshare', mode: 'group', total: 12, size: 4, hideResult: true },
            ask: 'How many groups of 4 are there?', answer: 3,
            wrong: { 4: '4 is how many are in each group. Count the groups.', 8: '8 is 12 − 4. Keep making groups of 4 until none are left.', 16: '16 is 12 + 4. Make the groups, then count them.' },
            hint: 'Press the button until all 12 are in groups. Then count the groups.',
            why: '12 in groups of 4 makes 3 groups. 12 ÷ 4 = 3.' },
          { type: 'choice', text: '15 children make teams of 5.', ask: 'What does 15 ÷ 5 tell us?',
            options: ['How many teams there are', 'How many children are in each team', 'How many children there are'], answer: 0,
            wrong: { 1: 'The story already says there are 5 in each team. What is still to find?', 2: 'The story already says there are 15 children. What is still to find?' },
            hint: 'What does the story tell you? What does it not tell you?',
            why: '15 ÷ 5 = 3. There are 3 teams of 5.' },
          { type: 'fill', mathy: true, text: 'Here are 3 rows of 4. 3 × 4 = 12.', fig: arr(3, 4, { line: false }),
            template: '12 ÷ 3 = {0}, 12 ÷ 4 = {1}', bank: ['4', '3', '9', '12'], answers: ['4', '3'],
            wrong: { 9: '9 is 12 − 3. Dividing makes equal groups. Look at the rows.', 3: '12 ÷ 3: share the 12 into 3 rows. How many are in each row?', 12: '12 is all the counters. How many are in each row?' },
            hint: 'For 12 ÷ 3, count one row. For 12 ÷ 4, count one column, going down.',
            why: '3 rows of 4 make 12, so 12 ÷ 3 = 4. 4 columns of 3 make 12, so 12 ÷ 4 = 3.' },
          { type: 'say', title: 'Related facts',
            text: `These four facts go together: 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4 and 12 ÷ 4 = 3. They are ${term('related facts')}.`,
            fig: arr(3, 4, { sign: true }) },
          { type: 'number', text: 'You know 5 × 4 = 20.', ask: '20 ÷ 5 = ?', answer: 4,
            wrong: { 15: '15 is 20 − 5. The ÷ sign means sharing into equal groups, not taking away.', 25: '25 is 20 + 5. The ÷ sign means sharing into equal groups.', 100: '100 is 20 × 5. Sharing 20 gives each group fewer than 20.' },
            hint: 'Which times fact has 5 and 20 in it?',
            why: '5 × 4 = 20, so 20 shared into 5 equal groups gives 4 in each. 20 ÷ 5 = 4.' },
          { type: 'number', text: 'Mrs Tan shares 18 stickers equally among 3 children.', ask: 'How many stickers does each child get?',
            fig: units(3, '?', 18, '1 child'), answer: 6,
            wrong: { 15: '15 is 18 − 3. Share 18 into 3 equal parts.', 21: '21 is 18 + 3. Sharing gives each child fewer than 18.', 54: '54 is 18 × 3. Sharing gives each child fewer than 18.' },
            hint: 'Which number goes 3 times to make 18? Think of 3 × ? = 18.',
            why: '3 × 6 = 18, so 18 ÷ 3 = 6. Each child gets 6 stickers.' },
          { type: 'choice', text: '30 pupils sit in rows of 5.', ask: 'How many rows are there?', options: ['6', '25', '35'], answer: 0, cols: true,
            wrong: { 1: '25 is 30 − 5. That only fills one row. Keep making rows of 5.', 2: '35 is 30 + 5. The rows share out the 30 pupils.' },
            hint: 'How many 5s make 30? Count in 5s.',
            why: '5, 10, 15, 20, 25, 30: that is 6 fives. 30 ÷ 5 = 6, so there are 6 rows.' },
        ],
        takeaways: ['Dividing is sharing equally, or making equal groups.', '12 ÷ 3 = 4: 12 shared among 3 gives 4 each.', 'Related facts go together: 3 × 4 = 12, so 12 ÷ 3 = 4 and 12 ÷ 4 = 3.'],
        say: { prompt: 'In your own words: how does 5 × 4 = 20 help you find 20 ÷ 5?', ref: '5 groups of 4 make 20. So if 20 is shared into 5 equal groups, there are 4 in each group. 20 ÷ 5 = 4.' },
      },
    ],
    keyIdeas: [
      { id: 'groups', text: '<b>Equal groups</b> have the same number in each group. 3 groups of 4 make 12.', say: 'What makes groups equal?', fig: grp(3, 4) },
      { id: 'times', text: 'The <b>×</b> sign means groups of, or rows of. 3 × 5 = 15 means 3 rows of 5 make 15.', say: 'What does 3 × 5 mean?' },
      { id: 'turn', text: '<b>Turn an array round</b> and the number stays the same: 3 × 4 = 4 × 3.', say: 'Why is 3 × 4 the same as 4 × 3?', fig: arr(3, 4, { sign: true }) },
      { id: 'tables', text: '<b>Count in equal steps</b> to find a times fact. 2, 4, 6, 8, 10 is 5 hops of 2, so 5 × 2 = 10.', say: 'How can you find 5 × 2?' },
      { id: 'divide', text: 'The <b>÷</b> sign means sharing equally, or making equal groups. 12 ÷ 3 = 4.', say: 'What does 12 ÷ 3 mean?',
        fig: { type: 'txshare', done: true, total: 12, plates: 3, sign: true } },
      { id: 'related', text: '<b>Related facts</b> go together: 3 × 4 = 12, so 12 ÷ 3 = 4 and 12 ÷ 4 = 3.', say: 'You know 5 × 4 = 20. What is 20 ÷ 5?' },
    ],
    glossary: [
      { term: 'equal groups', def: 'Groups that all have the same number. 3 plates with 4 on each plate.' },
      { term: 'multiply, ×', def: 'Put equal groups together to find how many in all. 3 × 4 = 12.' },
      { term: 'array', def: 'Things set out in equal rows. 3 rows of 4 is an array of 12.' },
      { term: 'times table', def: 'The facts you get by counting in one step. The 5 times table goes 5, 10, 15, 20, and on.' },
      { term: 'divide, ÷', def: 'Share equally, or put into equal groups. 12 ÷ 3 = 4.' },
      { term: 'related facts', def: 'Times and divide facts made from the same three numbers: 3 × 4 = 12 and 12 ÷ 4 = 3.' },
    ],
    quiz: [
      { type: 'number', lesson: 'groups', fig: grp(4, 5, { line: false }), ask: '4 groups of 5. How many in all?', answer: 20,
        why: '5, 10, 15, 20. 4 groups of 5 make 20.' },
      { type: 'choice', lesson: 'groups', ask: 'Which adding sentence shows 3 groups of 2?', options: ['2 + 2 + 2', '3 + 2', '3 + 3'], answer: 0,
        why: '3 groups of 2: add 2 three times. 2 + 2 + 2 = 6.' },
      { type: 'fill', lesson: 'arrays', mathy: true, fig: arr(2, 5, { line: false }), ask: 'Write a times sentence for this array.',
        template: '{0} × {1} = {2}', bank: ['2', '5', '10', '7'], answers: [['2', '5'], ['5', '2'], '10'],
        why: '2 rows of 5 make 10. 2 × 5 = 10, and turned round, 5 × 2 = 10.' },
      { type: 'choice', lesson: 'arrays', ask: '4 × 3 = 12. What is 3 × 4?', options: ['12', '7', '1'], answer: 0, cols: true, big: true,
        why: 'Turn the array round: 3 × 4 is still 12.' },
      { type: 'number', lesson: 'tables', ask: '8 × 5 = ?', answer: 40,
        why: 'Count in 5s eight times: 5, 10, 15, 20, 25, 30, 35, 40.' },
      { type: 'fill', lesson: 'tables', template: '3, 6, 9, {0}, 15', bank: ['10', '12', '13'], answers: ['12'],
        why: 'Counting in 3s: 9 and 3 more is 12.' },
      { type: 'number', lesson: 'divide', text: '15 buns are shared equally into 5 bags.', ask: 'How many buns are in each bag?',
        fig: units(5, '?', 15, '1 bag'), answer: 3,
        why: '3 × 5 = 15, so 15 ÷ 5 = 3. Each bag has 3 buns.' },
      { type: 'choice', lesson: 'divide', ask: '4 × 5 = 20. Which is a related fact?', options: ['20 ÷ 4 = 5', '20 ÷ 4 = 16', '5 ÷ 4 = 20'], answer: 0,
        why: '4 groups of 5 make 20, so 20 shared into 4 equal groups gives 5 in each: 20 ÷ 4 = 5.' },
    ],
    explain: [
      { q: 'Zoe says 3 × 5 and 5 × 3 give different answers, because the numbers are in a different order. Is she right? Tell me why.',
        points: ['No, both make 15.', '3 × 5 can be 3 rows of 5.', 'Turn the array round and it is 5 rows of 3.', 'Turning it round does not add or take away any.'],
        model: 'Zoe is not right. 3 rows of 5 make 15. If you turn the array round, it is 5 rows of 3, and there are still 15. So 3 × 5 = 5 × 3.' },
      { q: 'Sam shares 12 cherries on 2 plates. He puts 7 on one plate and 5 on the other. Has he shared them equally? Tell me why.',
        points: ['No, he has not.', 'Sharing equally means each plate gets the same number.', '7 and 5 are not the same.', 'Each plate should have 6, because 12 ÷ 2 = 6.'],
        model: 'No. Sharing equally means every plate gets the same number, but 7 and 5 are different. He should put 6 on each plate, because 12 ÷ 2 = 6.' },
    ],
    simulate: [
      { title: 'Build an array', intro: 'Change the rows, and how many are in each row. Turn it round and watch the number.',
        widget: { type: 'txarray', mode: 'array', rows: 3, cols: 4, turn: true, sign: true },
        prompts: ['Make 12 in as many ways as you can.', 'Make 2 rows of 5, then turn it round. What stays the same?', 'Make 10 rows of 3. What is 10 × 3?'] },
      { title: 'Share it out', intro: 'Tap a plate to put a counter on it. Change the counters and the plates.',
        widget: { type: 'txshare', mode: 'share', total: 12, plates: 4, adjust: true, sign: true },
        prompts: ['Share 12 on 4 plates. How many are on each?', 'Share 20 on 5 plates. Write it with ÷.', 'Keep 12 counters. How many plates can you use so that every plate gets the same?'] },
      { title: 'Times and divide facts', intro: 'Count in steps, or use a fact you know.',
        screens: [
          { type: 'number', ask: '7 × 2 = ?', answer: 14, hint: 'Count in 2s, seven times.', why: '2, 4, 6, 8, 10, 12, 14. 7 × 2 = 14.' },
          { type: 'number', ask: '6 × 5 = ?', answer: 30, hint: 'Count in 5s, six times.', why: '5, 10, 15, 20, 25, 30. 6 × 5 = 30.' },
          { type: 'number', ask: '9 × 10 = ?', answer: 90, hint: 'Count in 10s, nine times.', why: '9 tens make 90. 9 × 10 = 90.' },
          { type: 'number', ask: '8 × 3 = ?', answer: 24, hint: 'Count in 3s, eight times.', why: '3, 6, 9, 12, 15, 18, 21, 24. 8 × 3 = 24.' },
          { type: 'number', ask: '6 × 4 = ?', answer: 24, hint: 'Count in 4s, six times.', why: '4, 8, 12, 16, 20, 24. 6 × 4 = 24.' },
          { type: 'number', ask: '35 ÷ 5 = ?', answer: 7, hint: 'How many 5s make 35?', why: '7 × 5 = 35, so 35 ÷ 5 = 7.' },
          { type: 'number', ask: '16 ÷ 2 = ?', answer: 8, hint: 'How many 2s make 16?', why: '8 × 2 = 16, so 16 ÷ 2 = 8.' },
          { type: 'number', ask: '24 ÷ 3 = ?', answer: 8, hint: 'How many 3s make 24?', why: '8 × 3 = 24, so 24 ÷ 3 = 8.' },
        ] },
    ],
  }));
})();
