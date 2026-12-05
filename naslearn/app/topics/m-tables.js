/* NasLearn · Maths · Times tables (Primary 2)
   The tables of 2, 3, 4, 5 and 10 up to × 10, each built from one she knows:
   the 2s by adding 2; the 4s as double the 2s; the 10s as tens; the 5s as half
   the 10s; the 3s by adding 3, and as the 2s with 1 more in each row. Turning an
   array round to use a table she knows; a fact one row more or one row fewer than
   a fact she knows; and the divide facts from the same fact family.
   m-times teaches equal groups, arrays, the × sign, counting in steps and sharing;
   m-mental teaches doubles. This topic does not repeat them.
   Singapore order (CLAUDE.md section 12): 3 × 4 is read as 3 rows (groups) of 4,
   so the table of 3 is 1 × 3, 2 × 3, and on to 10 × 3.
   Two widgets of its own, registered here:
     tblgrow   an array that grows a row at a time, with a running total and the fact
     tblstrip  a table strip: tap a gap, type its answer on the pad
   One scene: tblstars (seven starfish on the sand). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;

  S.css('m-tables', `
.tbl{display:grid;gap:12px;justify-items:center;width:100%}
.tbl-svg{width:100%;height:auto;max-width:360px;display:block}
.tbl-svg .tbl-band{fill:var(--soft)}
.tbl-svg .tbl-c{fill:var(--subj)}
.tbl-svg .tbl-g{fill:var(--kin)}
.tbl-svg .tbl-ring{fill:none;stroke:var(--subj);stroke-width:1.6;opacity:.6}
.tbl-svg .tbl-ph{fill:var(--line2)}
.tbl-svg .tbl-run{font:700 17px var(--text);fill:var(--ink3)}
.tbl-svg .tbl-run.last{fill:var(--ink)}
.tbl-new{animation:tblIn .28s ease-out both;transform-box:fill-box;transform-origin:center}
@keyframes tblIn{from{opacity:0;transform:scale(.3)}}
.tbl-turned{animation:tblTurn .5s cubic-bezier(.2,.8,.2,1) both;transform-box:fill-box;transform-origin:center}
@keyframes tblTurn{from{transform:rotate(-90deg)}}
.tbl-fact{display:grid;justify-items:center;gap:2px;text-align:center}
.tbl-fact:empty{display:none}
.tbl-fact .w{font:700 19px/1.35 var(--text)}
.tbl-fact .f{font:700 30px/1.2 var(--text);font-variant-numeric:tabular-nums}
.tbl-fact .s{font:700 18px/1.3 var(--text);color:var(--ink2);font-variant-numeric:tabular-nums}
.tbl-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.tbl-btn{appearance:none;font:700 17px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.tbl-btn.quiet{border-color:var(--line2)}
.tbl-btn:active{transform:scale(.96)}
.tbl-btn:disabled{opacity:.35;pointer-events:none}
.tbl-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.tbl-pick button{appearance:none;min-width:48px;min-height:46px;padding:0 8px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.tbl-pick button[aria-pressed="true"]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.tbl-pick button:active{transform:scale(.96)}
.tbl-strip{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px 6px;width:100%;max-width:400px}
.tbl-cell{display:grid;justify-items:center;align-content:start;gap:3px}
.tbl-cap{font:700 14px/1.2 var(--text);color:var(--ink2);white-space:nowrap}
.tbl-val{appearance:none;display:grid;place-items:center;width:100%;min-height:48px;padding:0 1px;border:1.5px solid var(--line2);border-radius:10px;background:var(--paper);font:700 clamp(18px,5.4vw,23px)/1 var(--text);color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.tbl-gap{border:2px dashed var(--subj);background:var(--bg);color:var(--ink3)}
button.tbl-gap{cursor:pointer;touch-action:manipulation}
button.tbl-gap:active{transform:scale(.96)}
.tbl-gap.on{border-style:solid;background:var(--soft);color:var(--ink)}
.tbl-gap.cur{border-style:solid;box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 22%,transparent)}
.tbl-val.right{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink);box-shadow:none}
.tbl-val.wrong{border:2px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));color:var(--ink);box-shadow:none}
.tbl-line{font:700 19px/1.4 var(--text);text-align:center;max-width:34ch}
.tbl-line:empty{display:none}
.tbl-pad{display:grid;grid-template-columns:repeat(3,minmax(0,72px));gap:8px;justify-content:center;width:100%}
.tbl-pad button{appearance:none;min-height:50px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font:700 23px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;padding:0}
.tbl-pad button:active{transform:scale(.96);background:var(--bg2)}
.tbl-pad button:disabled{opacity:.3;pointer-events:none}
.tbl-pad .go{background:var(--subj);border-color:var(--subj);color:var(--on)}
.tbl-pad .nx{font-size:16px;line-height:1.1}
.tbl.lock .tbl-pad{opacity:.35;pointer-events:none}
.tbl.lock .tbl-gap,.tbl.lock .tbl-btn,.tbl.lock .tbl-pick button{pointer-events:none}
`);

  /* ---------- helpers ---------- */
  const NB = ' ';
  /** A sum kept on one line: 3 × 4 = 12. */
  const fx = (a, op, b, c) => `${a}${NB}${op}${NB}${b}${c == null ? '' : `${NB}=${NB}${c}`}`;
  const plural = (n, one, many) => (n === 1 ? one : many);
  const rowsOf = (r, c) => `${r} ${plural(r, 'row', 'rows')} of ${c}`;
  const orList = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} or ${a[a.length - 1]}`);
  const motion = () => !S.reducedMotion();
  const TABLES = [2, 3, 4, 5, 10];

  /* ---------- tblgrow: an array that grows a row at a time ----------
     cfg: cols (dots in each row: the table), rows (rows at the start, default 1), max (most rows, 10),
          target (rows to make), total (the total to reach), split (a gap after this many columns),
          gold (the columns after the split are gold: the 3s as the 2s and 1 more),
          half (each row drawn as 10 with only cols coloured in: the 5s as half the 10s),
          rowSplit (a gap after this many rows; the rows after it are gold), gone (with rowSplit,
          the rows after it are empty rings: a row taken away), turn (a Turn round button),
          fixed (no Add or Take away buttons), exact { rows, cols } (the array to show, with turn),
          exactMsg, hideTotal (no totals and no fact: for a picture with a question), line: false
          (no fact), static.
     Every row shows its running total at its end; the fact is written under the array.
     In Play (ctx.free) buttons choose the table. In ctx.figure or ctx.free nothing is marked. */
  S.widget('tblgrow', (host, cfg, ctx) => {
    const free = !!ctx.free && !cfg.static;
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !ctx.free && !ctx.figure;
    const fixed = !!cfg.fixed;
    const max = cfg.max || 10;
    let cols = cfg.cols || 2, rows = cfg.rows == null ? 1 : cfg.rows;
    let touched = false, locked = false, fresh = false, turned = false, said = '';
    const W = 340, LAB = 42;
    const showRun = !cfg.hideTotal;
    const showFact = !cfg.hideTotal && cfg.line !== false;

    const w = el('div', 'tbl');
    w.innerHTML = `${free ? `<div class="tbl-pick" role="group" aria-label="Choose a table">${TABLES.map((t) => `<button type="button" data-t="${t}" aria-pressed="false">${t}s</button>`).join('')}</div>` : ''}
      <svg class="tbl-svg" viewBox="0 0 ${W} 100" role="img"></svg>
      ${showFact ? '<div class="tbl-fact" aria-live="polite"></div>' : ''}
      ${live ? `<div class="tbl-acts">${fixed ? '' : '<button class="tbl-btn quiet" type="button" data-d="-1">Take a row away</button><button class="tbl-btn" type="button" data-d="1">Add a row</button>'}${cfg.turn ? '<button class="tbl-btn" type="button" data-turn>Turn round</button>' : ''}</div><div class="nw-note" aria-live="polite"></div>` : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), factEl = w.querySelector('.tbl-fact'), note = w.querySelector('.nw-note');
    const total = () => rows * cols;
    const solidRows = () => (cfg.gone && cfg.rowSplit ? Math.min(cfg.rowSplit, rows) : rows);

    function words() {
      if (cfg.gone && cfg.rowSplit) { const k = solidRows(); return `${rowsOf(k, cols)} ${plural(k, 'makes', 'make')} ${k * cols}.`; }
      return `${rowsOf(rows, cols)} ${plural(rows, 'makes', 'make')} ${total()}.`;
    }
    function fact() {
      if (cfg.gone && cfg.rowSplit) { const k = solidRows(); return fx(k, '×', cols, k * cols); }
      return fx(rows, '×', cols, total());
    }
    function sub() {
      const t = total();
      if (cfg.gone && cfg.rowSplit && cfg.rowSplit < rows) return fx(t, '−', (rows - cfg.rowSplit) * cols, cfg.rowSplit * cols);
      if (cfg.half) return `Half of ${t * 2} is ${t}`;
      if (cfg.split && cfg.split < cols) return fx(rows * cfg.split, '+', rows * (cols - cfg.split), t);
      if (cfg.rowSplit && cfg.rowSplit < rows) return fx(cfg.rowSplit * cols, '+', (rows - cfg.rowSplit) * cols, t);
      return '';
    }

    function draw() {
      const dc = cfg.half ? cols * 2 : cols;
      const gapX = cfg.split && cfg.split < cols ? 12 : 0;
      const gapY = cfg.rowSplit && cfg.rowSplit < rows ? 12 : 0;
      const grow = live && !fixed;
      const span = cfg.turn ? Math.max(rows, cols) : dc;
      const slots = grow ? Math.max(max, rows) : cfg.turn ? Math.max(rows, cols) : rows;
      const avail = W - 12 - (showRun ? LAB : 0) - gapX;
      const cell = Math.min(32, avail / span, 260 / slots);
      const gw = dc * cell + gapX, gh = rows * cell + gapY;
      const H = Math.max(56, slots * cell + gapY + 12);
      const x0 = (W - gw - (showRun ? LAB : 0)) / 2;
      const y0 = cfg.turn ? (H - gh) / 2 : 6;
      const rowY = (r) => y0 + r * cell + (gapY && r >= cfg.rowSplit ? gapY : 0);
      const colX = (c) => x0 + c * cell + (gapX && c >= cfg.split ? gapX : 0) + cell / 2;
      let s = '';
      for (let r = 0; r < rows; r++) {
        const y = rowY(r), gone = cfg.gone && cfg.rowSplit && r >= cfg.rowSplit;
        if (!gone) s += `<rect class="tbl-band" x="${(x0 - 4).toFixed(1)}" y="${(y + 2).toFixed(1)}" width="${(gw + 8).toFixed(1)}" height="${(cell - 4).toFixed(1)}" rx="${((cell - 4) / 2).toFixed(1)}"/>`;
        const isNew = fresh && r === rows - 1 && motion();
        for (let c = 0; c < dc; c++) {
          let cls = 'tbl-c';
          if (cfg.half && c >= cols) cls = 'tbl-ring';
          else if (gone) cls = 'tbl-ring';
          else if (cfg.rowSplit && r >= cfg.rowSplit) cls = 'tbl-g';
          else if (cfg.gold && cfg.split && c >= cfg.split) cls = 'tbl-g';
          const rad = cls === 'tbl-ring' ? cell * 0.29 : cell * 0.33;
          s += `<circle class="${cls}${isNew ? ' tbl-new' : ''}" cx="${colX(c).toFixed(1)}" cy="${(y + cell / 2).toFixed(1)}" r="${rad.toFixed(1)}"/>`;
        }
        if (showRun && !gone) s += `<text class="tbl-run${r === solidRows() - 1 ? ' last' : ''}" x="${(x0 + gw + 12).toFixed(1)}" y="${(y + cell / 2 + 5).toFixed(1)}">${(r + 1) * cols}</text>`;
      }
      if (grow) {
        for (let r = rows; r < slots; r++) {
          for (let c = 0; c < dc; c++) s += `<circle class="tbl-ph" cx="${colX(c).toFixed(1)}" cy="${(y0 + r * cell + cell / 2).toFixed(1)}" r="2.4"/>`;
        }
      }
      sv.setAttribute('viewBox', `0 0 ${W} ${H.toFixed(0)}`);
      sv.innerHTML = turned && motion() ? `<g class="tbl-turned">${s}</g>` : s;
      sv.setAttribute('aria-label', showRun ? words() : `${rowsOf(rows, cfg.half ? 10 : cols)}${cfg.half ? `, with ${cols} coloured in each row` : ''}`);
    }
    function paint() {
      draw();
      if (factEl) {
        const sb = sub();
        factEl.innerHTML = `<span class="w">${words()}</span><span class="f">${fact()}</span>${sb ? `<span class="s">${sb}</span>` : ''}`;
      }
      w.querySelectorAll('[data-d]').forEach((b) => { b.disabled = locked || (+b.dataset.d < 0 ? rows <= 1 : rows >= max); });
      w.querySelectorAll('[data-t]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.t === cols)); b.disabled = locked; });
      const t = w.querySelector('[data-turn]'); if (t) t.disabled = locked;
      fresh = false; turned = false;
    }
    const tell = (t) => { said = t; if (note) note.textContent = t; };

    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const b = ev.target.closest('[data-d]');
        if (b) {
          const d = +b.dataset.d, prev = total();
          if (d > 0 && rows >= max) { tell(`That is ${max} rows. The array is full.`); return; }
          if (d < 0 && rows <= 1) return;
          rows += d; touched = true; fresh = d > 0; S.sfx('tap');
          paint();
          tell(d > 0 ? `Added a row of ${cols}: ${prev} and ${cols} more make ${total()}.` : `Took a row away: ${prev} take away ${cols} leaves ${total()}.`);
          ctx.changed(); return;
        }
        if (ev.target.closest('[data-turn]')) {
          const r0 = rows, c0 = cols;
          [rows, cols] = [cols, rows]; touched = true; turned = true; S.sfx('tap');
          paint();
          tell(`${rowsOf(r0, c0)} turned round is ${rowsOf(rows, cols)}. Still ${total()}.`);
          ctx.changed(); return;
        }
        const p = ev.target.closest('[data-t]');
        if (p) {
          cols = +p.dataset.t; touched = true; S.sfx('tap');
          paint();
          tell(`The ${cols}s: ${rowsOf(rows, cols)} ${plural(rows, 'makes', 'make')} ${total()}.`);
          ctx.changed();
        }
      });
    }
    paint();
    if (live) tell(free ? 'Choose a table, then add rows.' : fixed && cfg.turn ? 'Press Turn round to turn the array.' : 'Press Add a row to grow the array.');

    return {
      speak: () => `${showFact ? `${words()} ${sub()}` : ''} ${said}`,
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        const t = total();
        if (cfg.exact) {
          if (rows === cfg.exact.rows && cols === cfg.exact.cols) return { ok: true };
          return { ok: false, msg: cfg.exactMsg || 'Press Turn round to turn the array.' };
        }
        if (cfg.target != null) {
          if (rows === cfg.target) return { ok: true };
          if (rows < cfg.target) return { ok: false, msg: `There ${plural(rows, 'is', 'are')} ${rows} ${plural(rows, 'row', 'rows')}. Keep adding rows until there are ${cfg.target}.` };
          return { ok: false, msg: `There are ${rows} rows. That is more than ${cfg.target}. Take a row away.` };
        }
        if (cfg.total != null) {
          if (t === cfg.total) return { ok: true };
          if (t < cfg.total) return { ok: false, msg: `${t} is less than ${cfg.total}. Add another row.` };
          return { ok: false, msg: `${t} is more than ${cfg.total}. Take a row away.` };
        }
        return { ok: true };
      },
      retry() { paint(); },
      reveal() {
        if (cfg.exact) { rows = cfg.exact.rows; cols = cfg.exact.cols; }
        else if (cfg.target != null) rows = cfg.target;
        else if (cfg.total != null) rows = Math.round(cfg.total / cols);
        touched = true; paint(); tell('');
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- tblstrip: a table strip with gaps ----------
     cfg: table (the number in each row: 2, 3, 4, 5 or 10), from, to (the facts shown, 1 to 10),
          gaps [3, 7] (the facts she fills, by how many rows), turned (write 2 × 6, not 6 × 2),
          ends [0, 5] (the last digits every answer has), rule (the line of words once every gap
          is right, or in a picture), wrong { '7': 'message', '3:7': 'for the 3 × 4 gap only' },
          cols (cells in each row of the strip, default 5), static (a picture: gaps show ?).
     She taps a gap, then types its answer on the pad. Each key gives a line of words. Marked
     right when every gap holds its answer. In Play (ctx.free) buttons choose the table, and
     Check my answers marks what she has typed. */
  S.widget('tblstrip', (host, cfg, ctx) => {
    const free = !!ctx.free && !cfg.static;
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !ctx.free && !ctx.figure;
    let t = cfg.table || 2;
    const from = cfg.from || 1, to = cfg.to || 10;
    const ns = []; for (let n = from; n <= to; n++) ns.push(n);
    const gaps = (free ? [3, 4, 6, 7, 8, 9] : (cfg.gaps || [])).filter((n) => n >= from && n <= to).sort((a, b) => a - b);
    let val = {}, marks = {}, cur = gaps.length ? gaps[0] : -1, done = false, locked = false, said = '';
    const ans = (n) => n * t;
    const cap = (n) => (cfg.turned ? fx(t, '×', n) : fx(n, '×', t));
    const isGap = (n) => live && gaps.includes(n);
    const shownGap = (n) => gaps.includes(n);
    const got = (n) => (isGap(n) ? (val[n] ? +val[n] : null) : ans(n));
    const perRow = cfg.cols || Math.min(5, ns.length);

    const w = el('div', 'tbl');
    w.innerHTML = `${free ? `<div class="tbl-pick" role="group" aria-label="Choose a table">${TABLES.map((k) => `<button type="button" data-t="${k}" aria-pressed="false">${k}s</button>`).join('')}</div>` : ''}
      <div class="tbl-strip" style="--n:${perRow}" role="${live ? 'group' : 'img'}"></div>
      <div class="tbl-line" aria-live="polite"></div>
      ${live ? `<div class="nw-note" aria-live="polite"></div>
      <div class="tbl-pad" role="group" aria-label="Number pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" data-k="${d}">${d}</button>`).join('')}<button type="button" data-k="del" aria-label="Rub out">⌫</button><button type="button" data-k="0">0</button>${gaps.length > 1 ? '<button type="button" class="nx" data-k="next">Next gap</button>' : marked && ctx.submit ? '<button type="button" class="go" data-k="ok" aria-label="Check">✓</button>' : '<span></span>'}</div>` : ''}
      ${free ? '<div class="tbl-acts"><button class="tbl-btn" type="button" data-check>Check my answers</button><button class="tbl-btn quiet" type="button" data-clear>Start again</button></div>' : ''}`;
    host.appendChild(w);
    const stripEl = w.querySelector('.tbl-strip'), line = w.querySelector('.tbl-line'), note = w.querySelector('.nw-note');

    function lineText() {
      if (free) return done ? `Every answer is right. The ${t}s add ${t} each time.` : '';
      if (!cfg.rule) return '';
      if (live && !done) return '';
      return cfg.rule;
    }
    function paint() {
      stripEl.innerHTML = ns.map((n) => {
        const c = `<span class="tbl-cap">${cap(n)}</span>`;
        if (!shownGap(n)) return `<div class="tbl-cell">${c}<span class="tbl-val">${ans(n)}</span></div>`;
        if (!live) return `<div class="tbl-cell">${c}<span class="tbl-val tbl-gap">?</span></div>`;
        const v = val[n] || '';
        const cls = `tbl-val tbl-gap${v ? ' on' : ''}${n === cur && !done && !locked ? ' cur' : ''}${marks[n] ? ` ${marks[n]}` : ''}`;
        return `<div class="tbl-cell">${c}<button type="button" class="${cls}" data-g="${n}" aria-label="${cap(n)}${v ? `: ${v}` : ', empty'}">${v || '?'}</button></div>`;
      }).join('');
      if (!live) stripEl.setAttribute('aria-label', `The ${t}s: ${ns.map((n) => (shownGap(n) ? `${cap(n)} is a gap` : `${cap(n)} = ${ans(n)}`)).join(', ')}`);
      line.textContent = lineText();
      w.querySelectorAll('.tbl-pad button').forEach((b) => { b.disabled = locked || done; });
      w.querySelectorAll('[data-t]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.t === t)); });
      const ck = w.querySelector('[data-check]'); if (ck) ck.disabled = locked || done || !gaps.some((n) => val[n]);
      const cl = w.querySelector('[data-clear]'); if (cl) cl.disabled = locked || (!done && !gaps.some((n) => val[n]));
    }
    const tell = (s, bad) => { said = s; if (note) { note.textContent = s; note.classList.toggle('bad', !!bad); } };
    function stepNote(n) {
      const v = val[n];
      if (!v) return 'The gap is empty again.';
      let s = `You put ${v} for ${cap(n)}.`;
      const ripe = v.length >= String(ans(n)).length || v.length >= 3;
      const p = n > from ? got(n - 1) : null, q = n < to ? got(n + 1) : null;
      if (ripe && p != null) {
        const d = +v - p;
        s += d > 0 ? ` That is ${d} more than ${cap(n - 1)}.` : d === 0 ? ` That is the same as ${cap(n - 1)}.` : ` That is less than ${cap(n - 1)}.`;
      } else if (ripe && q != null) {
        const d = q - +v;
        s += d > 0 ? ` That is ${d} less than ${cap(n + 1)}.` : ` That is not less than ${cap(n + 1)}.`;
      }
      return s;
    }
    function press(k) {
      if (locked || done || cur < 0) return;
      if (k === 'ok') { if (ctx.submit) ctx.submit(); return; }
      if (k === 'next') {
        cur = gaps[(gaps.indexOf(cur) + 1) % gaps.length];
        S.sfx('tap'); paint(); tell(`The gap for ${cap(cur)} is ready. Type its answer.`); return;
      }
      const v = val[cur] || '';
      if (k === 'del') val[cur] = v.slice(0, -1);
      else { if (v.length >= 3) { tell('That is as many digits as a gap can hold.'); return; } val[cur] = (v === '0' ? '' : v) + k; }
      marks = {}; S.sfx('tap'); paint(); tell(stepNote(cur)); ctx.changed();
    }
    const onKey = (ev) => {
      if (!host.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (ev.target && ev.target.closest && ev.target.closest('textarea,input')) return;
      if (/^\d$/.test(ev.key)) press(ev.key); else if (ev.key === 'Backspace') press('del');
    };
    const startWords = () => (gaps.length > 1 ? 'Tap a gap, then type its answer.' : 'Type the answer for the gap.');
    const reset = () => { val = {}; marks = {}; done = false; cur = gaps.length ? gaps[0] : -1; };

    function auto(n, v) {
      const a = cfg.turned ? t : n, b = cfg.turned ? n : t;
      if (v === a + b) return `${v} is ${fx(a, '+', b)}. ${fx(a, '×', b)} means ${rowsOf(a, b)}.`;
      if (cfg.ends && !cfg.ends.includes(v % 10)) return `${v} ends in ${v % 10}. Every answer in the ${t}s ends in ${orList(cfg.ends)}.`;
      if (v % t === 0 && Math.abs(v / t - n) === 1) {
        const m = v / t;
        return cfg.turned ? `${v} is ${fx(t, '×', m)}. That is one ${m > n ? 'too many' : 'too few'} in each row.` : `${v} is ${fx(m, '×', t)}. That is one row ${m > n ? 'too many' : 'too few'}.`;
      }
      const p = n > from ? got(n - 1) : null;
      if (p != null && v <= p) return `${v} is not more than ${p}, the answer before. The answers in a table get bigger.`;
      if (p != null) return `${v} is ${v - p} more than ${p}, the answer before. In the ${t}s, each step is ${t}.`;
      return `${v} does not fit. Count on in ${t}s from an answer you can see.`;
    }

    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const g = ev.target.closest('[data-g]');
        if (g) {
          if (done) return;
          cur = +g.dataset.g; S.sfx('tap'); paint();
          tell(val[cur] ? `${stepNote(cur)} Type to change it, or rub it out.` : `The gap for ${cap(cur)} is ready. Type its answer.`);
          return;
        }
        const k = ev.target.closest('[data-k]');
        if (k) { press(k.dataset.k); return; }
        const p = ev.target.closest('[data-t]');
        if (p) { t = +p.dataset.t; reset(); S.sfx('tap'); paint(); tell(`The ${t}s. ${startWords()}`); return; }
        if (ev.target.closest('[data-clear]')) { reset(); S.sfx('tap'); paint(); tell(`Back to the start. ${startWords()}`); return; }
        if (ev.target.closest('[data-check]')) {
          const filled = gaps.filter((n) => val[n]);
          const bad = filled.filter((n) => +val[n] !== ans(n));
          marks = {}; filled.forEach((n) => { marks[n] = bad.includes(n) ? 'wrong' : 'right'; });
          S.sfx(bad.length ? 'no' : 'ok');
          if (!bad.length && filled.length === gaps.length) { done = true; paint(); tell(''); return; }
          paint();
          if (!bad.length) tell(`Every answer so far is right. ${gaps.length - filled.length} still to fill.`);
          else tell(`${bad.length} ${plural(bad.length, 'answer needs', 'answers need')} another look. ${plural(bad.length, 'It is', 'They are')} marked.`, true);
        }
      });
      if (marked) document.addEventListener('keydown', onKey);
    }
    paint();
    if (live) tell(free ? `The ${t}s. ${startWords()}` : startWords());

    return {
      speak: () => `The ${t}s: ${ns.map((n) => (got(n) == null ? 'gap' : got(n))).join(', ')}. ${line.textContent} ${said}`,
      ready: () => !live || gaps.every((n) => !!val[n]),
      check() {
        if (!marked) return { ok: true };
        const bad = gaps.filter((n) => +val[n] !== ans(n));
        marks = {}; gaps.forEach((n) => { marks[n] = bad.includes(n) ? 'wrong' : 'right'; });
        if (!bad.length) { done = true; paint(); tell(''); return { ok: true }; }
        paint();
        if (bad.length > 1) return { ok: false, msg: `${bad.length} answers need another look. They are marked.` };
        const n = bad[0], v = val[n];
        const own = cfg.wrong && (cfg.wrong[`${n}:${v}`] || cfg.wrong[v]);
        return { ok: false, msg: own || auto(n, +v) };
      },
      retry() {
        gaps.forEach((n) => { if (marks[n] === 'wrong') val[n] = ''; });
        marks = {};
        const empty = gaps.find((n) => !val[n]); cur = empty == null ? gaps[0] : empty;
        paint(); tell(startWords());
      },
      reveal() { gaps.forEach((n) => { val[n] = String(ans(n)); marks[n] = 'right'; }); done = true; paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() { document.removeEventListener('keydown', onKey); },
    };
  });

  /* ---------- tblstars: seven starfish on the sand ---------- */
  /** A starfish: five plump arms, each a curve from one valley to the next, with a few dots on each arm. */
  const starfish = (cx, cy, R, r, turn) => {
    const pt = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
    const step = (2 * Math.PI) / 5, up = turn - Math.PI / 2, tip = 2 * R - r * Math.cos(step / 2);
    let d = `M${pt(r, up - step / 2)}`, dots = '';
    for (let k = 0; k < 5; k++) {
      const a = up + k * step;
      d += `Q${pt(tip, a)} ${pt(r, a + step / 2)}`;
      [0.45, 0.72].forEach((f) => { dots += `<circle class="paper" cx="${(cx + f * R * Math.cos(a)).toFixed(1)}" cy="${(cy + f * R * Math.sin(a)).toFixed(1)}" r="1.4" stroke-width="0"/>`; });
    }
    return `<path class="dye" d="${d}z"/>${dots}`;
  };
  S.scene('tblstars', `<path class="ink" d="M14 40q14-8 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0" opacity=".55"/>
    <rect class="soft" x="10" y="58" width="320" height="102" rx="10"/><line class="ground" x1="10" y1="160" x2="330" y2="160"/>
    <circle class="kin" cx="306" cy="22" r="13"/>
    ${[[56, 88, 0.1], [128, 84, -0.15], [200, 90, 0.2], [272, 85, 0], [92, 134, -0.1], [164, 132, 0.15], [236, 135, -0.2]].map(([x, y, a]) => starfish(x, y, 22, 10, a)).join('')}`);

  /* ---------- figures used below ---------- */
  const grow = (rows, cols, more) => Object.assign({ type: 'tblgrow', rows, cols, static: true }, more || {});
  const strip = (table, more) => Object.assign({ type: 'tblstrip', table, static: true }, more || {});

  /** Keep a sum such as 3 × 4 = 12 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'mode', 'lesson', 'glyph', 'answers', 'bank', 'scene']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, ' $1 ');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-tables', subject: 'maths', title: 'Times tables',
    unit: 'Whole numbers',
    blurb: 'Build the times tables of 2, 3, 4, 5 and 10, one row at a time. Use the facts you know to find new ones, and to divide.',
    badge: { name: 'Table builder', glyph: 'blocks' },
    lessons: [
      {
        id: 'twos', title: 'The 2s, 4s and 10s', mins: 5,
        goal: 'Build the 2s up to 10 × 2, find the 4s by doubling the 2s, and see why the 10s end in 0.',
        screens: [
          { type: 'widget', text: 'Each row has 2 dots. The number at the end of a row is the total so far.', ask: 'Add rows until there are 10 rows.',
            widget: { type: 'tblgrow', cols: 2, rows: 1, target: 10 },
            hint: 'Press Add a row until every row is full of dots.',
            why: '2, 4, 6, 8, 10, 12, 14, 16, 18, 20. Each row adds 2, so 10 × 2 = 20.' },
          { type: 'say', title: 'The 2s',
            text: `The totals go up by 2 each time. They make the ${term('times table')} of 2. We call it the 2s.`,
            fig: strip(2, { rule: 'The 2s add 2 each time.' }) },
          { type: 'widget', text: 'Here are the 2s again. Two answers are missing.', ask: 'Fill in the two missing answers.',
            widget: { type: 'tblstrip', table: 2, gaps: [6, 9], rule: 'The 2s add 2 each time.' },
            hint: 'Look at the answer just before each gap. Count on 2.',
            why: '6 × 2 = 12 and 9 × 2 = 18. Each answer is 2 more than the one before.' },
          { type: 'choice', text: 'Each row of 4 is split into 2 and 2.', fig: grow(6, 4, { split: 2, hideTotal: true }),
            ask: '6 × 2 = 12. So what is 6 × 4?', options: ['24', '10', '14'], answer: 0, cols: true, big: true,
            wrong: { 1: '10 is 6 + 4. The × sign means 6 rows of 4.', 2: '14 is 12 and 2 more. But every one of the 6 rows has 2 more dots.' },
            hint: 'Look at the two halves. Each half is 6 rows of 2.',
            why: 'Each half is 6 × 2 = 12. Double 12 is 24, so 6 × 4 = 24.' },
          { type: 'say', title: 'Double the 2s',
            text: `Each row of 4 is 2 and 2. So the 4s are ${term('double')} the 2s. 6 × 2 = 12, so 6 × 4 = 12 + 12 = 24.`,
            fig: grow(6, 4, { split: 2 }) },
          { type: 'widget', text: 'Now grow the 4s. Each row is 2 and 2.', ask: 'Add rows until the total is 32.',
            widget: { type: 'tblgrow', cols: 4, rows: 1, split: 2, total: 32 },
            hint: 'Watch the number at the end of each row. Stop when it says 32.',
            why: '8 rows of 4 make 32. Each half is 8 × 2 = 16, and 16 + 16 = 32.' },
          { type: 'number', text: 'You know 7 × 2 = 14.', ask: 'What is 7 × 4?', answer: 28,
            wrong: { 11: '11 is 7 + 4. 7 × 4 means 7 rows of 4.', 16: '16 is 14 and 2 more. The 4s are double the 2s, not 2 more.', 18: '18 is 14 and 4 more. That adds one row of 4. Double all of the 14.', 24: '24 is 6 × 4. That is one row too few.', 32: '32 is 8 × 4. That is one row too many.' },
            hint: 'The 4s are double the 2s. What is 14 + 14?',
            why: 'Double 14 is 28, so 7 × 4 = 28.' },
          { type: 'widget', text: 'Now the 10s. Look at the last digit of each answer.', ask: 'Fill in the missing answers.',
            widget: { type: 'tblstrip', table: 10, gaps: [4, 7], ends: [0], rule: 'The 10s add 10 each time. Every answer ends in 0.',
              wrong: { 410: '410 writes 4 and then 10. How many tens are in 4 rows of 10?', 710: '710 writes 7 and then 10. How many tens are in 7 rows of 10?' } },
            hint: 'Count on in 10s from an answer you can see.',
            why: '4 × 10 = 40 and 7 × 10 = 70. Each answer is a number of tens, so it ends in 0.' },
          { type: 'choice', text: 'Mei says 6 × 10 = 16.', ask: 'Is she right?',
            options: ['No, it is 60', 'Yes, it is 16', 'No, it is 610'], answer: 0,
            wrong: { 1: '16 is 6 + 10. The × sign does not mean add.', 2: '610 puts 6 and 10 side by side. How many tens are in 6 rows of 10?' },
            hint: '6 × 10 means 6 rows of 10. Count in 10s.',
            why: '6 rows of 10 is 6 tens, which is 60. Mei added 10 instead.' },
        ],
        takeaways: ['Each new row adds the same number: the 2s go 2, 4, 6, 8.', 'The 4s are double the 2s: 6 × 2 = 12, so 6 × 4 = 24.', 'The 10s end in 0: 6 × 10 = 60, not 16.'],
        say: { prompt: 'In your own words: how do the 2s help you find 7 × 4?', ref: 'Each row of 4 is 2 and 2, so the 4s are double the 2s. 7 × 2 = 14, and double 14 is 28. So 7 × 4 = 28.' },
      },
      {
        id: 'fives', title: 'The 5s and the 3s', mins: 5,
        goal: 'Find the 5s from the 10s, and the 3s by adding 3 or from the 2s.',
        screens: [
          { type: 'choice', text: 'Here are 4 rows of 10. Only half of each row is coloured in.', fig: grow(4, 5, { half: true, hideTotal: true }),
            ask: 'How many dots are coloured in?', options: ['20', '40', '9'], answer: 0, cols: true, big: true,
            wrong: { 1: '40 counts every dot, the empty ones too. Count only the coloured dots.', 2: '9 is 4 + 5. There are 4 rows, with 5 coloured dots in each.' },
            hint: 'Count the coloured dots in one row. Then count in 5s.',
            why: '4 rows of 5 make 20. That is half of 40, because 5 is half of 10.' },
          { type: 'say', title: 'Half the 10s',
            text: `5 is ${term('half')} of 10, so the 5s are half the 10s. 4 × 10 = 40, so 4 × 5 is half of 40. That is 20.`,
            fig: grow(4, 5, { half: true }) },
          { type: 'number', text: 'You know 8 × 10 = 80.', ask: 'What is 8 × 5?', answer: 40,
            wrong: { 13: '13 is 8 + 5. 8 × 5 means 8 rows of 5.', 160: '160 is double 80. The 5s are half the 10s, not double.', 35: '35 is 7 × 5. That is one row too few.', 45: '45 is 9 × 5. That is one row too many.' },
            hint: 'Find half of 80. Think of 8 tens put into 2 equal groups.',
            why: '8 × 10 = 80, and half of 80 is 40. So 8 × 5 = 40.' },
          { type: 'widget', text: 'Look at the last digit of each answer in the 5s.', ask: 'Fill in the missing answers.',
            widget: { type: 'tblstrip', table: 5, gaps: [3, 6, 9], ends: [5, 0], rule: 'The 5s add 5 each time. Every answer ends in 5 or 0.' },
            hint: 'Count on 5 from the answer just before each gap.',
            why: '3 × 5 = 15, 6 × 5 = 30 and 9 × 5 = 45. Each answer ends in 5 or 0.' },
          { type: 'widget', text: 'Now the 3s. Each new row adds 3.', ask: 'Add rows until the total is 21.',
            widget: { type: 'tblgrow', cols: 3, rows: 1, total: 21 },
            hint: 'Watch the number at the end of each row. Stop when it says 21.',
            why: '3, 6, 9, 12, 15, 18, 21. 7 rows of 3 make 21, so 7 × 3 = 21.' },
          { type: 'choice', text: 'Each row of 3 is 2 dots and 1 gold dot. You know 6 × 2 = 12.', fig: grow(6, 3, { split: 2, gold: true, hideTotal: true }),
            ask: 'So what is 6 × 3?', options: ['18', '13', '9'], answer: 0, cols: true, big: true,
            wrong: { 1: '13 adds just one gold dot. There is a gold dot in every row.', 2: '9 is 6 + 3. The × sign means 6 rows of 3.' },
            hint: 'Start from 12. Then count the gold dots.',
            why: '6 rows of 2 make 12. The gold dots add 6 more, one in each row. 12 + 6 = 18, so 6 × 3 = 18.' },
          { type: 'say', title: 'The 3s from the 2s',
            text: 'A row of 3 is a row of 2 and 1 more. So 6 × 3 is 6 × 2 and 6 more: 12 + 6 = 18.',
            fig: grow(6, 3, { split: 2, gold: true }) },
          { type: 'number', text: 'Each packet has 3 stickers. Siti buys 8 packets. She knows 8 × 2 = 16.', ask: 'How many stickers does she have?', answer: 24,
            wrong: { 11: '11 is 8 + 3. Each of the 8 packets has 3 stickers.', 17: '17 adds just 1. There is 1 more sticker in each of the 8 packets.', 19: '19 is 16 and 3 more. That adds one more packet, not 1 more in each packet.', 21: '21 is 7 × 3. That is one packet too few.', 27: '27 is 9 × 3. That is one packet too many.' },
            hint: 'Start from 16. Add 1 for each of the 8 packets.',
            why: '8 × 2 = 16. One more sticker in each packet adds 8: 16 + 8 = 24. So 8 × 3 = 24.' },
          { type: 'number', text: 'A starfish has 5 arms.', fig: { type: 'pic', scene: 'tblstars', alt: 'Seven starfish on the sand' },
            ask: 'How many arms do these starfish have altogether?', answer: 35,
            wrong: { 12: '12 is 7 + 5. Each starfish has its own 5 arms.', 30: '30 is 6 × 5. Count the starfish again, one finger for each.', 40: '40 is 8 × 5. Count the starfish again, one finger for each.' },
            hint: 'Count the starfish first. Then count in 5s, once for each starfish.',
            why: 'There are 7 starfish. 5, 10, 15, 20, 25, 30, 35. 7 × 5 = 35.' },
        ],
        takeaways: ['The 5s are half the 10s: 4 × 10 = 40, so 4 × 5 = 20.', 'The 5s end in 5 or 0.', 'The 3s are the 2s and 1 more in each row: 6 × 3 = 12 + 6 = 18.'],
        say: { prompt: 'In your own words: how can 8 × 10 help you find 8 × 5?', ref: '5 is half of 10, so 8 rows of 5 is half of 8 rows of 10. 8 × 10 = 80, and half of 80 is 40. So 8 × 5 = 40.' },
      },
      {
        id: 'turn', title: 'Turn it round', mins: 5,
        goal: 'Turn an array round to find a fact in a table you know.',
        screens: [
          { type: 'widget', text: 'Here are 2 rows of 8. That is 2 × 8.', ask: 'Turn the array round. Then press Check.',
            widget: { type: 'tblgrow', rows: 2, cols: 8, fixed: true, turn: true, exact: { rows: 8, cols: 2 }, exactMsg: 'Press Turn round to turn the array.' },
            hint: 'Press the Turn round button under the dots.',
            why: 'Turned round, 2 rows of 8 is 8 rows of 2. That is the 2s: 8 × 2 = 16. So 2 × 8 = 16.' },
          { type: 'say', title: 'Turn it round',
            text: 'Turning an array round keeps the total. So 2 × 8 = 8 × 2. If a fact is hard, turn it round and use a table you know.',
            fig: grow(8, 2) },
          { type: 'widget', text: 'These are the 2s, turned round. 2 × 6 means 2 rows of 6.', ask: 'Fill in the missing answers.',
            widget: { type: 'tblstrip', table: 2, turned: true, gaps: [6, 8, 9], rule: 'Each one is a fact in the 2s, turned round.' },
            hint: 'Turn each one round. 2 × 6 is the same as 6 × 2.',
            why: '2 × 6 = 12, 2 × 8 = 16 and 2 × 9 = 18. They are the same as 6 × 2, 8 × 2 and 9 × 2.' },
          { type: 'number', text: 'You know the 10s.', ask: 'What is 10 × 7?', answer: 70,
            wrong: { 17: '17 is 10 + 7. 10 × 7 means 10 rows of 7.', 107: '107 puts 10 and 7 side by side. Turn it round: how many tens is that?' },
            hint: 'Turn it round. 10 rows of 7 is the same as 7 rows of 10.',
            why: '10 × 7 turned round is 7 × 10. 7 tens make 70, so 10 × 7 = 70.' },
          { type: 'choice', text: '5 × 6 means 5 rows of 6.', ask: 'Which fact has the same answer as 5 × 6?',
            options: ['6 × 5 = 30', '5 × 5 = 25', '5 + 6 = 11'], answer: 0,
            wrong: { 1: '5 × 5 is 5 rows of 5. But 5 × 6 has 6 in each row.', 2: '5 + 6 adds the numbers. 5 × 6 means 5 rows of 6.' },
            hint: 'Turn 5 rows of 6 round. How many rows are there now?',
            why: '5 rows of 6 turned round is 6 rows of 5. 6 × 5 = 30, so 5 × 6 = 30.' },
          { type: 'widget', text: 'Some facts in the 4s are facts you know from other tables, turned round.', ask: 'Fill in the missing answers.',
            widget: { type: 'tblstrip', table: 4, gaps: [3, 5, 10], rule: 'You knew these from the 3s, the 5s and the 10s.',
              wrong: { 104: '104 puts 10 and 4 side by side. 10 × 4 is 4 × 10 turned round: how many tens is that?' } },
            hint: 'Turn each one round. 3 × 4 is the same as 4 × 3, a fact in the 3s.',
            why: '3 × 4 = 12, 5 × 4 = 20 and 10 × 4 = 40. Turned round, they are facts in the 3s, the 5s and the 10s.' },
          { type: 'number', text: 'A box has 5 rows of chocolates, with 8 in each row.', fig: grow(5, 8, { hideTotal: true }),
            ask: 'How many chocolates are in the box?', answer: 40,
            wrong: { 13: '13 is 5 + 8. There are 5 rows, with 8 in each row.', 35: '35 is 5 rows of 7. Count the chocolates in one row again.', 45: '45 is 5 rows of 9. Count the chocolates in one row again.' },
            hint: 'Turn it round: 5 rows of 8 is the same as 8 rows of 5. Use the 5s.',
            why: '5 × 8 turned round is 8 × 5. 8 × 5 = 40, so there are 40 chocolates.' },
          { type: 'choice', text: 'Here are 3 rows of 7: 2 rows, and 1 more row in gold.', fig: grow(3, 7, { rowSplit: 2, hideTotal: true }),
            ask: '2 × 7 = 14. So what is 3 × 7?', options: ['21', '17', '10'], answer: 0, cols: true, big: true,
            wrong: { 1: '17 is 14 and 3 more. The gold row has 7 dots, not 3.', 2: '10 is 3 + 7. The × sign means 3 rows of 7.' },
            hint: 'Start from 14. Add the dots in the gold row.',
            why: '2 rows of 7 make 14, and 1 more row of 7 makes 21. So 3 × 7 = 21. Turned round, 7 × 3 = 21 is in the 3s.' },
        ],
        takeaways: ['Turning an array round keeps the total: 2 × 8 = 8 × 2.', 'If a fact is hard, turn it round and use a table you know.', '3 rows of 7 is 2 rows of 7 and 1 more row: 14 + 7 = 21.'],
        say: { prompt: 'In your own words: how can you find 2 × 9 if you know the 2s?', ref: 'Turn it round. 2 rows of 9 is the same as 9 rows of 2, and the total does not change. 9 × 2 = 18, so 2 × 9 = 18.' },
      },
      {
        id: 'help', title: 'Facts that help, and dividing', mins: 5,
        goal: 'Find a fact from one you know, and use a times fact to divide.',
        screens: [
          { type: 'widget', text: 'Here is 5 × 4 = 20.', ask: 'Add one more row of 4.',
            widget: { type: 'tblgrow', cols: 4, rows: 5, target: 6 },
            hint: 'Press Add a row just once.',
            why: 'One more row of 4 adds 4. 5 × 4 = 20, so 6 × 4 = 24.' },
          { type: 'say', title: 'Use a fact you know',
            text: '5 × 4 = 20 is easy to find. 6 × 4 is one more row of 4: 20 + 4 = 24. 4 × 4 is one row fewer: 20 − 4 = 16.',
            fig: grow(6, 4, { rowSplit: 5 }) },
          { type: 'choice', text: 'Kim says 9 × 4 = 32.', fig: grow(10, 4, { rowSplit: 9, gone: true, hideTotal: true }),
            ask: 'Use 10 × 4 = 40 to check. Is she right?', options: ['No, it is 36', 'Yes, it is 32', 'No, it is 39'], answer: 0,
            wrong: { 1: '32 is 8 × 4, one row too few. Start from 10 × 4 = 40 and take away just one row.', 2: '39 takes away just 1. One row fewer takes away a whole row of 4.' },
            hint: 'Start from 40. Take away one row of 4.',
            why: '10 × 4 = 40, and one row fewer is 40 − 4 = 36. Kim used 8 × 4 by mistake.' },
          { type: 'number', text: 'You know 5 × 5 = 25.', ask: 'What is 6 × 5?', answer: 30,
            wrong: { 26: '26 adds just 1. One more row of 5 adds 5.', 11: '11 is 6 + 5. 6 × 5 means 6 rows of 5.', 35: '35 is 7 × 5. That is two rows more than 5 × 5.', 20: '20 is 4 × 5. That is one row fewer, not one more.' },
            hint: 'Start from 25. Add one row of 5.',
            why: '6 × 5 is one more row of 5 than 5 × 5. 25 + 5 = 30.' },
          { type: 'widget', text: 'A table can help you divide. 20 ÷ 4 asks: how many rows of 4 make 20?', ask: 'Grow the 4s until the total is 20.',
            widget: { type: 'tblgrow', cols: 4, rows: 1, total: 20 },
            hint: 'Watch the number at the end of each row. Stop when it says 20.',
            why: '5 rows of 4 make 20. So 20 ÷ 4 = 5.' },
          { type: 'say', title: 'A fact family',
            text: `5 × 4 = 20 and 4 × 5 = 20. So 20 ÷ 4 = 5 and 20 ÷ 5 = 4. These four facts are a ${term('fact family')}.`,
            fig: grow(5, 4) },
          { type: 'fill', mathy: true, text: '4 × 10 = 40.', fig: grow(4, 10, { hideTotal: true }), ask: 'Fill in the fact family.',
            template: '40 ÷ 10 = {0}<br>40 ÷ 4 = {1}', bank: ['4', '10', '30', '36'], answers: ['4', '10'],
            wrong: { 30: '30 is 40 − 10. Dividing makes equal groups. It is not taking away.', 36: '36 is 40 − 4. Dividing makes equal groups. It is not taking away.', 10: '40 ÷ 10 asks how many rows of 10 make 40. Count the rows.' },
            hint: 'How many rows of 10 are there? How many dots are in each row?',
            why: '4 rows of 10 make 40. So 40 ÷ 10 = 4, and 40 ÷ 4 = 10.' },
          { type: 'number', text: 'Mrs Lim has 24 stickers. She gives 3 stickers to each child.', ask: 'How many children get stickers?', answer: 8,
            wrong: { 21: '21 is 24 − 3. That is only one child. Keep giving out 3s.', 27: '27 is 24 + 3. She is giving the stickers away.', 72: '72 is 24 × 3. Each child gets only 3 of the 24.', 7: '7 × 3 = 21. That leaves 3 stickers still to give out.', 9: '9 × 3 = 27. That is more stickers than Mrs Lim has.' },
            hint: 'How many 3s make 24? Use the 3s.',
            why: '8 × 3 = 24, so 24 ÷ 3 = 8. 8 children get stickers.' },
          { type: 'choice', ask: 'Which fact helps you find 35 ÷ 5?', options: ['7 × 5 = 35', '30 + 5 = 35', '40 − 5 = 35'], answer: 0,
            wrong: { 1: '30 + 5 = 35 is true, but it does not say how many 5s make 35.', 2: '40 − 5 = 35 is true, but it does not say how many 5s make 35.' },
            hint: 'Look for a times fact with 5 and 35 in it.',
            why: '7 rows of 5 make 35, so 35 ÷ 5 = 7.' },
        ],
        takeaways: ['Start from a fact you know: 5 × 4 = 20, so 6 × 4 = 24.', 'One row fewer: 10 × 4 = 40, so 9 × 4 = 36.', 'A times fact helps you divide: 5 × 4 = 20, so 20 ÷ 4 = 5 and 20 ÷ 5 = 4.'],
        say: { prompt: 'In your own words: you know 5 × 4 = 20. How can you find 6 × 4?', ref: '6 × 4 is one more row of 4 than 5 × 4. So add 4 to 20. 6 × 4 = 24.' },
      },
    ],
    keyIdeas: [
      { id: 'step', text: '<b>Each new row</b> adds the same number. The 3s go 3, 6, 9, 12: add 3 each time.', say: 'How do you find the next fact in the 3s?', fig: grow(4, 3) },
      { id: 'double', text: 'The <b>4s are double the 2s</b>. 6 × 2 = 12, so 6 × 4 = 12 + 12 = 24.', say: 'How do the 2s help you find 6 × 4?', fig: grow(6, 4, { split: 2 }) },
      { id: 'tens', text: 'The <b>10s end in 0</b>. 6 × 10 is 6 tens: 60, not 16.', say: 'What is 6 × 10, and why is it not 16?' },
      { id: 'half', text: 'The <b>5s are half the 10s</b>, and end in 5 or 0. 4 × 10 = 40, so 4 × 5 = 20.', say: 'How do the 10s help you find 4 × 5?', fig: grow(4, 5, { half: true }) },
      { id: 'threes', text: 'The <b>3s are the 2s and 1 more</b> in each row. 6 × 3 = 12 + 6 = 18.', say: 'How do the 2s help you find 6 × 3?' },
      { id: 'turn', text: '<b>Turn it round</b> and the total stays the same. 2 × 8 = 8 × 2 = 16.', say: 'How can you find 2 × 8 if you know the 2s?' },
      { id: 'help', text: '<b>Use a fact you know.</b> 5 × 4 = 20, so 6 × 4 = 24, and 20 ÷ 4 = 5.', say: 'You know 5 × 4 = 20. How can you find 20 ÷ 4?' },
    ],
    glossary: [
      { term: 'times table', def: 'The facts you get by counting on in the same step each time. The 4s go 4, 8, 12, 16, and on to 40.' },
      { term: 'array', def: 'Things set out in equal rows. 6 rows of 4 is an array of 24.' },
      { term: 'double', def: 'Two of the same number added together. Double 12 is 12 + 12 = 24.' },
      { term: 'half', def: 'One of 2 equal parts. Half of 40 is 20.' },
      { term: 'fact family', def: 'Times and divide facts made from the same three numbers: 5 × 4 = 20, 4 × 5 = 20, 20 ÷ 4 = 5 and 20 ÷ 5 = 4.' },
    ],
    quiz: [
      { type: 'number', lesson: 'twos', ask: '8 × 2 = 16. What is 8 × 4?', answer: 32,
        why: 'The 4s are double the 2s. Double 16 is 32, so 8 × 4 = 32.' },
      { type: 'choice', lesson: 'twos', ask: 'What is 7 × 10?', options: ['70', '17', '710'], answer: 0, cols: true, big: true,
        why: '7 rows of 10 is 7 tens, which is 70.' },
      { type: 'number', lesson: 'fives', ask: '6 × 10 = 60. What is 6 × 5?', answer: 30,
        why: 'The 5s are half the 10s. Half of 60 is 30, so 6 × 5 = 30.' },
      { type: 'number', lesson: 'fives', ask: '7 × 2 = 14. What is 7 × 3?', answer: 21,
        why: 'A row of 3 is a row of 2 and 1 more. 7 × 2 = 14, and 1 more in each of the 7 rows adds 7: 14 + 7 = 21.' },
      { type: 'choice', lesson: 'turn', ask: '9 × 5 = 45. What is 5 × 9?', options: ['45', '14', '54'], answer: 0, cols: true, big: true,
        why: 'Turning an array round keeps the total, so 5 × 9 = 9 × 5 = 45.' },
      { type: 'number', lesson: 'turn', ask: 'What is 2 × 9?', answer: 18,
        why: 'Turn it round: 2 × 9 = 9 × 2. Count in 2s nine times, or double 9: 18.' },
      { type: 'number', lesson: 'help', ask: '5 × 4 = 20. What is 4 × 4?', answer: 16,
        why: '4 × 4 is one row of 4 fewer than 5 × 4. 20 − 4 = 16.' },
      { type: 'choice', lesson: 'help', ask: '3 × 5 = 15. Which divide fact goes with it?', options: ['15 ÷ 3 = 5', '15 ÷ 3 = 12', '15 − 3 = 12'], answer: 0,
        why: '3 rows of 5 make 15. Shared into 3 rows, 15 gives 5 in each: 15 ÷ 3 = 5.' },
    ],
    explain: [
      { q: 'Ravi says 7 × 4 is double 7 × 2. Is he right? Tell me why.',
        points: ['Yes, he is right.', 'A row of 4 is a row of 2 and another row of 2.', 'So 7 rows of 4 is 7 rows of 2, two times over.', '7 × 2 = 14, and double 14 is 28, so 7 × 4 = 28.'],
        model: 'Ravi is right. Each row of 4 is 2 and 2. So 7 rows of 4 is 7 rows of 2, two times over. 7 × 2 = 14, and double 14 is 28, so 7 × 4 = 28.' },
      { q: 'Sam knows 4 × 5 = 20. He says this tells him 20 ÷ 4 too. Is he right? Tell me why.',
        points: ['Yes, he is right.', '4 × 5 = 20 means 4 rows of 5 make 20.', 'So 20 shared into 4 equal rows gives 5 in each row.', '20 ÷ 4 = 5. The facts are in the same fact family.'],
        model: 'Sam is right. 4 rows of 5 make 20. So if 20 is shared into 4 equal rows, there are 5 in each row. That means 20 ÷ 4 = 5.' },
    ],
    simulate: [
      { title: 'Grow a table', intro: 'Choose a table. Add rows and watch the total grow. You can turn the array round too.',
        widget: { type: 'tblgrow', cols: 3, rows: 4, turn: true },
        prompts: ['Choose the 4s and grow 10 rows. What is 10 × 4?', 'Grow 6 rows of 2. Then choose the 4s. What happens to the total?', 'Choose the 5s. What does every total end in?', 'Make 3 rows of 4, then turn it round. What stays the same?'] },
      { title: 'Fill a table', intro: 'Choose a table. Tap a gap and type its answer. Press Check my answers when you are ready.',
        widget: { type: 'tblstrip', table: 4 },
        prompts: ['Fill in the 4s. Is each answer 4 more than the one before?', 'Fill in the 3s. Say each fact out loud as you type it.', 'Fill in the 10s. What does every answer end in?'] },
      { title: 'Facts that help', intro: 'Use a fact you know, turn it round, or count on.',
        screens: [
          { type: 'number', ask: '6 × 2 = 12. What is 6 × 4?', answer: 24, hint: 'The 4s are double the 2s.', why: 'Double 12 is 24, so 6 × 4 = 24.' },
          { type: 'number', ask: '9 × 10 = 90. What is 9 × 5?', answer: 45, hint: 'The 5s are half the 10s.', why: 'Half of 90 is 45, so 9 × 5 = 45.' },
          { type: 'number', ask: '9 × 2 = 18. What is 9 × 3?', answer: 27, hint: 'Add 1 for each of the 9 rows.', why: '18 and 9 more is 27, so 9 × 3 = 27.' },
          { type: 'number', ask: 'What is 2 × 7?', answer: 14, hint: 'Turn it round and use the 2s.', why: '2 × 7 = 7 × 2 = 14.' },
          { type: 'number', ask: 'What is 10 × 4?', answer: 40, hint: 'Turn it round and use the 10s.', why: '10 × 4 = 4 × 10. 4 tens make 40.' },
          { type: 'number', ask: '5 × 3 = 15. What is 4 × 3?', answer: 12, hint: 'Take away one row of 3.', why: '15 take away 3 is 12, so 4 × 3 = 12.' },
          { type: 'number', ask: '4 × 3 = 12. What is 12 ÷ 3?', answer: 4, hint: 'Use the fact family of 4, 3 and 12.', why: '4 rows of 3 make 12, so 12 ÷ 3 = 4.' },
          { type: 'number', ask: '30 ÷ 3 = ?', answer: 10, hint: 'Which fact in the 3s has 30 in it?', why: '10 × 3 = 30, so 30 ÷ 3 = 10.' },
          { type: 'number', ask: '18 ÷ 2 = ?', answer: 9, hint: 'How many 2s make 18?', why: '9 × 2 = 18, so 18 ÷ 2 = 9.' },
        ] },
    ],
  }));
})();
