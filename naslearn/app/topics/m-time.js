/* NasLearn · Maths · Time (Primary 2, measurement)
   Telling and writing the time to 5 minutes on a clock with two hands
   (o’clock, half past, 3.25 with a dot, the Singapore school way); a.m. and
   p.m.; hours and minutes as units (h and min, 1 h = 60 min); how long
   something takes, in whole hours or in minutes within an hour.
   “Quarter past” and “quarter to” are left out: 3.15 is read as 15 minutes
   past 3. Finding a start or end time is left out too.

   One topic widget and four drawn scenes live here:
   clk-face  a clock face drawn in SVG with both hands, set with buttons
             (1 hour back or on, 5 minutes back or on; the short hand moves
             between the numbers as the minutes pass), with a line of words
             after every change. As a picture: { type: 'clk-face', h, m, static: true },
             or clocks: [{ h, m, cap }, ...] for a start and an end side by side.
   scenes    clk-twice, clk-school, clk-night, clk-day (for the pic widget). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- time helpers (a time is held as minutes after 12.00) ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');
  const mod = (a, n) => ((a % n) + n) % n;
  const tOf = (h, m) => (h % 12) * 60 + m;
  const hm = (t) => { const x = mod(t, 720), h = Math.floor(x / 60); return { h: h === 0 ? 12 : h, m: x % 60 }; };
  const fmt = (h, m) => `${h}.${pad2(m)}`;
  const nextH = (h) => (h % 12) + 1;
  const named = (h, m) => (m === 0 ? `${h} o’clock` : m === 30 ? `half past ${h}` : `${m} minutes past ${h}`);
  const spoken = (h, m) => (m === 0 ? `${h} o’clock` : m < 10 ? `${h} oh ${m}` : `${h} ${m}`);
  const longAt = (m) => (m === 0 ? 12 : m / 5);
  const handsWords = (h, m) => `${m === 0 ? `The short hand points to ${h}.` : `The short hand is between ${h} and ${nextH(h)}.`} The long hand points to ${longAt(m)}.`;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const dur = (e, minsOnly) => (minsOnly || e < 60 ? plural(e, 'minute', 'minutes') : e % 60 === 0 ? plural(e / 60, 'hour', 'hours') : `${plural(Math.floor(e / 60), 'hour', 'hours')} and ${plural(e % 60, 'minute', 'minutes')}`);
  const endDot = (s) => (/\.$/.test(s) ? s : `${s}.`);
  const apWord = (ap) => (ap === 'am' ? 'a.m.' : 'p.m.');

  /* ---------- drawing ---------- */
  const f1 = (n) => Math.round(n * 10) / 10;
  const pt = (r, a) => [f1(r * Math.sin((a * Math.PI) / 180)), f1(-r * Math.cos((a * Math.PI) / 180))];
  /** The face, centred on 0 0: rim, minute marks, numbers; o.fives adds 5, 10, 15 outside; o.mini draws 12 marks only. */
  function face(R, o) {
    let s = `<circle class="clk-rim" r="${R}"/>`;
    if (o.mini) {
      for (let k = 0; k < 12; k++) { const [x1, y1] = pt(R * 0.68, k * 30), [x2, y2] = pt(R * 0.86, k * 30); s += `<line class="clk-tk hr" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }
      return s;
    }
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, [x1, y1] = pt(R - (big ? 12 : 7), i * 6), [x2, y2] = pt(R - 3.5, i * 6);
      s += `<line class="clk-tk${big ? ' hr' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
    const ns = o.numSize || 19, nr = R - 13 - ns * 0.62;
    for (let k = 1; k <= 12; k++) { const [x, y] = pt(nr, k * 30); s += `<text class="clk-num" x="${x}" y="${y}" style="font-size:${ns}px">${k}</text>`; }
    if (o.fives) for (let k = 0; k < 12; k++) { const [x, y] = pt(R + 18, k * 30); s += `<text class="clk-five" x="${x}" y="${y}">${k * 5}</text>`; }
    return s;
  }
  /** How long the hands are: the long hand stops just short of the numbers, so they stay readable. */
  function lens(R, o) {
    if (o.mini) return { m: R * 0.8, h: R * 0.5 };
    const ns = o.numSize || 19, nr = R - 13 - ns * 0.62, m = nr - ns * 0.58 - 3;
    return { m, h: m * 0.64 };
  }
  /** The two hands. live: CSS transforms, so they turn smoothly; otherwise plain SVG rotation. */
  function hands(R, t, live, o) {
    const L = lens(R, o || {}), mini = o && o.mini;
    const ah = live ? t * 0.5 : mod(t, 720) * 0.5, am = live ? t * 6 : mod(t, 60) * 6;
    const hh = `<line x1="0" y1="${f1(R * 0.12)}" x2="0" y2="${f1(-L.h)}" stroke-width="${f1(R * (mini ? 0.11 : 0.078))}"/>`;
    const mh = `<line x1="0" y1="${f1(R * 0.15)}" x2="0" y2="${f1(-L.m)}" stroke-width="${f1(R * (mini ? 0.07 : 0.046))}"/>`;
    const g = (cls, a, inner) => (live ? `<g class="clk-hand ${cls}" style="transform:rotate(${a}deg)">${inner}</g>` : `<g class="${cls}" transform="rotate(${f1(a)})">${inner}</g>`);
    return `${g('clk-hh', ah, hh)}${g('clk-mh', am, mh)}<circle class="clk-dot" r="${f1(R * (mini ? 0.09 : 0.06))}"/>`;
  }
  /** A shaded slice from angle a0 to a1 (degrees, clockwise from 12): how far a hand has swept. */
  function wedge(r, a0, a1) {
    if (a1 < a0) [a0, a1] = [a1, a0];
    if (a1 - a0 <= 0 || a1 - a0 >= 360) return '';
    const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
    return `M0 0L${x0} ${y0}A${f1(r)} ${f1(r)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z`;
  }
  /** The sweep from time t0 to t: the long hand within an hour, the short hand for an hour or more. */
  function sweep(R, t0, t, o) {
    const e = Math.abs(t - t0), L = lens(R, o || {});
    if (e === 0 || e >= 720) return '';
    return e < 60 ? wedge(L.m + 5, t0 * 6, t * 6) : wedge(L.h + 6, t0 * 0.5, t * 0.5);
  }
  /** The sweep from one clock time forwards to another. */
  const sweepTo = (R, from, t, o) => { const a = tOf(from.h, from.m); return sweep(R, a, a + mod(t - a, 720), o); };
  /** A whole clock as an SVG string, for pictures, options and scenes. */
  function clockSVG(h, m, o) {
    const R = 96, ext = o.fives ? 128 : 102, t = tOf(h, m);
    const from = o.from ? sweepTo(R, o.from, t, o) : '';
    return `<svg class="${o.cls || 'clk-svg'}" viewBox="${-ext} ${-ext} ${2 * ext} ${2 * ext}" ${o.label ? `role="img" aria-label="${o.label}"` : 'aria-hidden="true" focusable="false"'}>${face(R, o)}${from ? `<path class="clk-wedge" d="${from}"/>` : ''}${hands(R, t, false, o)}</svg>`;
  }
  /** A small wall clock inside a drawn scene. */
  const wallClock = (cx, cy, r, h, m) => `<g class="clk-mini" transform="translate(${cx} ${cy})">${face(r, { mini: true })}${hands(r, tOf(h, m), false, { mini: true })}</g>`;
  /** A clock to put inside a choice option. */
  const opt = (h, m, k) => `${clockSVG(h, m, { cls: 'clk-opt', numSize: 22 })}<span class="clk-vh">Clock ${k}</span>`;

  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 4v6h6"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10"/></svg>',
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 4v6h-6"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/></svg>',
  };

  S.css('clk', `
.clk{display:grid;gap:10px;justify-items:center;width:100%}
.clk-svg{display:block;width:100%;max-width:250px;height:auto;overflow:visible}
.clk-live .clk-svg{max-width:228px}
.clk-rim{fill:var(--paper);stroke:var(--ink2);stroke-width:3}
.clk-tk{stroke:var(--ink3);stroke-width:1.2}
.clk-tk.hr{stroke:var(--ink2);stroke-width:2.6}
.clk-num{font-family:var(--mono);font-weight:600;fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.clk-five{font:600 15px var(--mono);fill:var(--subj);text-anchor:middle;dominant-baseline:central}
.clk-hh line{stroke:var(--ink);stroke-linecap:round}
.clk-mh line{stroke:var(--subj);stroke-linecap:round}
.clk-dot{fill:var(--ink)}
.clk-wedge{fill:color-mix(in srgb,var(--subj) 20%,transparent);stroke:var(--subj);stroke-width:1.2;stroke-opacity:.55}
.clk-live .clk-hand{transition:transform .34s cubic-bezier(.3,.7,.3,1)}
@media (prefers-reduced-motion:reduce){.clk-live .clk-hand{transition:none}}
.clk.right .clk-rim{stroke:var(--ok);stroke-width:4}
.clk.wrong .clk-rim{stroke:var(--shu);stroke-width:4}
.clk-line{font:700 20px/1.4 var(--text);text-align:center;min-height:28px;max-width:32ch}
.clk-t{font-family:var(--mono);font-weight:600;white-space:nowrap}
.clk-count{font:700 19px/1.3 var(--text);color:var(--subj);text-align:center;min-height:25px}
.clk-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:23px;max-width:40ch}
.clk-ctl{display:grid;grid-template-columns:minmax(82px,auto) minmax(0,1fr) minmax(82px,auto);gap:8px 6px;align-items:center;width:100%;max-width:340px}
.clk-lab{display:grid;justify-items:center;text-align:center;line-height:1.2}
.clk-lab b{font:700 17px var(--text);color:var(--ink);white-space:nowrap}
.clk-lab span{font-size:14px;color:var(--ink2)}
.clk-lab.mn b{color:var(--subj)}
.clk-b{appearance:none;display:flex;align-items:center;justify-content:center;gap:7px;min-height:50px;padding:0 10px;border:1.5px solid var(--subj);border-radius:12px;background:var(--paper);font:700 16px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.clk-b.hr{border-color:var(--ink2)}
.clk-b svg{width:19px;height:19px;flex:none}
.clk-b:hover{background:var(--soft)}
.clk-b:active{transform:scale(.96)}
.clk-b:disabled{opacity:.35;pointer-events:none}
.clk-b:focus-visible,.clk-ap button:focus-visible{outline:3px solid var(--subj);outline-offset:2px}
.clk-ap{display:flex;gap:8px;justify-content:center}
.clk-ap button{appearance:none;min-width:92px;min-height:48px;padding:0 14px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);font:700 18px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.clk-ap button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.clk-ap button:disabled{opacity:.45;pointer-events:none}
.clk-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:4px;width:100%;max-width:380px}
.clk-one{display:grid;justify-items:center;gap:4px;min-width:0}
.clk-one .clk-svg{max-width:150px}
.clk-cap{font:700 16px/1.3 var(--text);color:var(--ink2);text-align:center}
.clk-arrow{width:26px;height:20px;fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.clk-opt{display:block;width:100%;max-width:150px;height:auto;margin:0 auto}
.q-opts:has(.clk-opt){grid-template-columns:repeat(2,minmax(0,1fr))}
.q-opt:has(.clk-opt){flex-direction:column;justify-content:center;padding:10px 8px 12px;gap:6px}
.q-opt:has(.clk-opt):last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 5px)}
.clk-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.clk-mini .clk-rim{stroke-width:2.2}
.clk-mini .clk-tk.hr{stroke-width:1.6}
.pic-svg .clk-sky{fill:var(--fill);stroke:var(--ink2);stroke-width:2.2}
.pic-svg .clk-ray{stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .clk-div{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:4 5}
.pic-svg .clk-axis{stroke:var(--ink);stroke-width:2.6;stroke-linecap:round}
.pic-svg .clk-br{fill:none;stroke:var(--subj);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .clk-st{font:700 16px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .clk-st.s{font-size:14px;fill:var(--ink2)}
.pic-svg .clk-st.d{font-size:19px;fill:var(--subj)}
`);

  /* ---------- clk-face: a clock to read or to set ----------
     cfg: h, m (the time shown at the start), target { h, m, ap? } (the time to set; marked),
          mins (minutes per press: 5, the default, or 30; 0 for no minute buttons),
          hours (false: no hour buttons), line ('time' 3.25 | 'words' 25 minutes past 3 |
          'hands' where each hand points | 'both' | 'none'), count (true, or 'min' to say it in
          minutes only: how long since the start, with the sweep shaded), ampm (a.m. and p.m.
          buttons; ap sets one at the start), msg (the wrong message, {n} for the number the long
          hand points to), fives (5, 10, 15 round the outside).
     Picture: static: true (or as a fig), with line, fives, ap, and from { h, m } to shade a sweep.
     clocks: [{ h, m, cap }, ...] draws two clocks side by side, the second shaded from the first.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('clk-face', (host, cfg, ctx) => {
    if (cfg.clocks) {
      const w = el('div', 'clk');
      const cs = cfg.clocks;
      const one = (c, i) => `<div class="clk-one">${clockSVG(c.h, c.m, { numSize: 24, label: `${c.cap ? `${c.cap}. ` : ''}${handsWords(c.h, c.m)}`, from: i > 0 && cfg.sweep !== false ? (c.from || cs[0]) : null })}${c.cap ? `<div class="clk-cap">${c.cap}</div>` : ''}</div>`;
      w.innerHTML = cs.length === 2
        ? `<div class="clk-pair">${one(cs[0], 0)}<svg class="clk-arrow" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 10h20M15 3l7 7-7 7"/></svg>${one(cs[1], 1)}</div>`
        : `<div class="clk-pair" style="grid-template-columns:repeat(${cs.length},minmax(0,1fr))">${cs.map(one).join('')}</div>`;
      host.appendChild(w);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !free && cfg.target != null;
    const R = 96, ext = cfg.fives ? 128 : 102;
    let t = tOf(cfg.h == null ? 12 : cfg.h, cfg.m || 0);
    let t0 = t, ap = cfg.ap || null, touched = false, locked = false, restarted = false;
    const step = cfg.mins == null ? 5 : cfg.mins;
    const hourBtns = live && cfg.hours !== false, minBtns = live && step > 0;
    const lineMode = cfg.line || (live ? (free ? 'both' : 'time') : 'none');
    const count = live && cfg.count;
    const minsOnly = cfg.count === 'min';
    const tgt = cfg.target;
    const wordy = step === 0 || step === 30;
    const tname = (h, m) => (wordy ? named(h, m) : fmt(h, m));

    const w = el('div', `clk${live ? ' clk-live' : ''}`);
    /** One row of the controls: Back, what a press does, On. */
    const row = (cls, d, what, hand) => `<button type="button" class="clk-b ${cls}" data-d="${-d}" aria-label="Move the ${hand} back ${what}">${ICON.back}<span>Back</span></button><div class="clk-lab ${cls}"><b>${what}</b><span>${hand}</span></div><button type="button" class="clk-b ${cls}" data-d="${d}" aria-label="Move the ${hand} on ${what}"><span>On</span>${ICON.on}</button>`;
    const staticFrom = !live && cfg.from ? sweepTo(R, cfg.from, t, {}) : '';
    w.innerHTML = `<svg class="clk-svg" viewBox="${-ext} ${-ext} ${2 * ext} ${2 * ext}" role="img">${face(R, { fives: cfg.fives })}<path class="clk-wedge" d="${staticFrom}"/>${hands(R, t, live, {})}</svg>
      ${lineMode !== 'none' ? '<div class="clk-line" aria-live="polite"></div>' : ''}
      ${count ? '<div class="clk-count" aria-live="polite"></div>' : ''}
      ${hourBtns || minBtns ? `<div class="clk-ctl" role="group" aria-label="Move the hands">${hourBtns ? row('hr', 60, '1 hour', 'short hand') : ''}${minBtns ? row('mn', step, `${step} minutes`, 'long hand') : ''}</div>` : ''}
      ${live && cfg.ampm ? '<div class="clk-ap" role="group" aria-label="a.m. or p.m."><button type="button" data-ap="am" aria-pressed="false">a.m.</button><button type="button" data-ap="pm" aria-pressed="false">p.m.</button></div>' : ''}
      ${free && count ? '<button type="button" class="btn small" data-here>Count from here</button>' : ''}
      ${live ? '<div class="clk-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), line = w.querySelector('.clk-line'), cnt = w.querySelector('.clk-count'), note = w.querySelector('.clk-note');
    const hh = sv.querySelector('.clk-hh'), mh = sv.querySelector('.clk-mh'), wd = sv.querySelector('.clk-wedge');

    function timeHTML(h, m) {
      if (cfg.ampm && ap && h === 12 && m === 0) return `<span class="clk-t">12</span> ${ap === 'am' ? 'midnight' : 'noon'}`;
      return `<span class="clk-t">${fmt(h, m)}</span>${cfg.ampm && ap ? ` ${apWord(ap)}` : ''}`;
    }
    function lineHTML() {
      const { h, m } = hm(t);
      const pick = cfg.ampm && !ap && live ? ' Choose a.m. or p.m.' : '';
      if (lineMode === 'time') return endDot(`The clock shows ${timeHTML(h, m)}`) + pick;
      if (lineMode === 'words') return `It is ${named(h, m)}.`;
      if (lineMode === 'hands') return handsWords(h, m);
      if (lineMode === 'both') return `${endDot(`The clock shows ${timeHTML(h, m)}`)} That is ${named(h, m)}.${pick}`;
      return '';
    }
    function sayLine() {
      const { h, m } = hm(t);
      const a = cfg.ampm && ap ? ` ${apWord(ap)}` : '';
      if (lineMode === 'time' || lineMode === 'both') return `The clock shows ${spoken(h, m)}${a}.`;
      if (lineMode === 'words') return `It is ${named(h, m)}.`;
      if (lineMode === 'hands') return handsWords(h, m);
      return '';
    }
    function paint(dt) {
      if (live) {
        // A bigger move turns more slowly, so the long hand can be seen going round.
        if (dt) { const ms = S.reducedMotion() ? 0 : Math.abs(dt) <= 30 ? 320 : Math.abs(dt) <= 60 ? 700 : 950; hh.style.transitionDuration = mh.style.transitionDuration = `${ms}ms`; }
        hh.style.transform = `rotate(${t * 0.5}deg)`;
        mh.style.transform = `rotate(${t * 6}deg)`;
        wd.setAttribute('d', count ? sweep(R, t0, t, {}) : '');
      }
      const { h, m } = hm(t);
      sv.setAttribute('aria-label', `A clock. ${handsWords(h, m)}`);
      if (line) line.innerHTML = lineHTML();
      if (cnt) { const e = t - t0; cnt.textContent = e === 0 ? (restarted ? 'Counting from here.' : '') : e > 0 ? `${dur(e, minsOnly)} later.` : `${dur(-e, minsOnly)} earlier.`; }
      w.querySelectorAll('[data-ap]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.ap === ap)); b.disabled = locked; });
      w.querySelectorAll('[data-d]').forEach((b) => { b.disabled = locked; });
      const here = w.querySelector('[data-here]'); if (here) here.disabled = t === t0;
    }

    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const b = ev.target.closest('[data-d]'), a = ev.target.closest('[data-ap]'), here = ev.target.closest('[data-here]');
        let msg, dt = 0;
        if (b) {
          const d = +b.dataset.d, t1 = t;
          dt = d;
          t += d;
          const n = Math.floor(t / 720) - Math.floor(t1 / 720);
          let flip = '';
          if (ap && n % 2) {
            ap = ap === 'am' ? 'pm' : 'am';
            if (d < 0) flip = ap === 'am' ? ' That is before noon, so it is a.m. again.' : ' That is before midnight, so it is p.m. again.';
            else if (mod(t, 720) === 0) flip = ap === 'pm' ? ' It is noon. The times after noon are p.m.' : ' It is midnight. The times after midnight are a.m.';
            else flip = ap === 'pm' ? ' Noon has passed, so it is p.m. now.' : ' Midnight has passed, so it is a.m. now.';
          }
          if (Math.abs(d) === 60) msg = `The short hand moved ${d > 0 ? 'on' : 'back'} 1 hour, and the long hand went all the way round.`;
          else {
            const crossed = Math.floor(t / 60) !== Math.floor(t1 / 60);
            msg = `The long hand moved ${d > 0 ? 'on' : 'back'} ${Math.abs(d)} minutes.${crossed ? (d > 0 ? ' It reached 12, so a new hour began.' : ' It went back past 12, to the hour before.') : ''}`;
          }
          msg += flip;
        } else if (a) {
          ap = a.dataset.ap; msg = `You chose ${apWord(ap)}`;
        } else if (here) {
          t0 = t; restarted = true; msg = 'The count starts again from here.';
        } else return;
        touched = true;
        S.sfx('tap');
        w.classList.remove('right', 'wrong');
        if (note) note.textContent = msg;
        paint(dt); ctx.changed();
      });
      // Enter on a clock button presses that button, not the lesson’s Check button.
      w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.clk-b,[data-ap],[data-here]')) ev.stopPropagation(); });
    }
    paint();

    if (!live) {
      if (cfg.line === 'time' && cfg.ap && line) { const { h, m } = hm(t); line.innerHTML = `The clock shows <span class="clk-t">${fmt(h, m)}</span> ${apWord(cfg.ap)}`; }
      return { speak: sayLine, ready: () => true, check: () => ({ ok: true }) };
    }

    /** Where the target is, counted from the start when counting, else the nearest way round. */
    function targetT() {
      const T = tOf(tgt.h, tgt.m);
      if (count) return t0 + (mod(T - t0, 720) || 720);
      const d = mod(T - t, 720);
      return t + (d > 360 ? d - 720 : d);
    }
    return {
      speak: sayLine,
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        const { h, m } = hm(t), hT = tgt.h, mT = tgt.m;
        let msg;
        if (mod(t, 720) === tOf(hT, mT)) {
          if (!tgt.ap || ap === tgt.ap) { w.classList.add('right'); return { ok: true }; }
          msg = ap ? 'The hands are right. Now think: is that time before noon or after noon?' : 'The hands are right. Now choose a.m. or p.m.';
        } else if (cfg.msg) msg = cfg.msg.replace('{n}', longAt(m));
        else if (hourBtns && minBtns && m === (hT % 12) * 5 && h === longAt(mT)) msg = 'The hands are swapped. The short hand shows the hour, and the long hand shows the minutes.';
        else if (!hourBtns || !minBtns) msg = `Your clock shows ${tname(h, m)}. You need ${tname(hT, mT)}. ${t > targetT() ? 'Go back a little.' : 'Keep going.'}`;
        else if (m === mT) msg = m === 0 ? `The long hand is right. Your short hand points to ${h}. Which hour do you need?` : `The long hand is right. Your short hand is between ${h} and ${nextH(h)}, so the hour is ${h}. Which hour do you need?`;
        else if (h === hT) {
          if (mT === 0) msg = `The short hand is right. Your long hand shows ${m} minutes. At o’clock, no minutes have passed.`;
          else if (step === 30) msg = 'The short hand is right. For half past, the long hand goes halfway round.';
          else if (mT < 12 && m === mT * 5) msg = `Your long hand points to ${mT}. For the long hand, that means ${m} minutes, not ${mT}. Each number is 5 minutes.`;
          else msg = `The short hand is right. Your long hand shows ${m} minutes. You need ${mT}. Count in fives from 12.`;
        } else msg = `Your clock shows ${tname(h, m)}. You need ${tname(hT, mT)}. Set the hour with the short hand first, then the minutes with the long hand.`;
        w.classList.add('wrong');
        return { ok: false, msg };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() {
        const t1 = t;
        if (marked) { t = targetT(); if (tgt.ap) ap = tgt.ap; }
        touched = true; w.classList.remove('wrong'); if (marked) w.classList.add('right');
        if (note) note.textContent = '';
        paint(t - t1);
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const rays = (cx, cy, r1, r2) => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const [x1, y1] = pt(r1, a), [x2, y2] = pt(r2, a); return `<line class="clk-ray" x1="${f1(cx + x1)}" y1="${f1(cy + y1)}" x2="${f1(cx + x2)}" y2="${f1(cy + y2)}"/>`; }).join('');
  const moon = (cx, cy, r) => `<path class="kin" d="M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}A${f1(r * 0.55)} ${r} 0 0 1 ${cx} ${cy - r}Z"/>`;
  const stars = (pts) => pts.map(([x, y, r]) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 2}"/>`).join('');
  const table = (x) => `<rect class="dye" x="${x}" y="118" width="122" height="9" rx="2"/><path class="ink" d="M${x + 10} 127v33M${x + 112} 127v33"/>`;
  S.scene('clk-twice', `<line class="ground" x1="10" y1="160" x2="160" y2="160"/><line class="ground" x1="180" y1="160" x2="330" y2="160"/><line class="clk-div" x1="170" y1="12" x2="170" y2="164"/>
    <rect class="paper" x="20" y="22" width="76" height="60" rx="3"/>${rays(58, 54, 14, 20)}<circle class="kin" cx="58" cy="54" r="10"/><path class="ink" d="M16 82h84"/>
    ${wallClock(134, 48, 21, 7, 0)}${table(24)}
    <circle class="kin" cx="76" cy="103" r="3.5"/><circle class="kin" cx="85" cy="100" r="3.5"/><circle class="kin" cx="94" cy="103" r="3.5"/><path class="paper" d="M62 104h46q-2 14-23 14t-23-14z"/><path class="ink" d="M112 116l14-18"/>
    <rect class="clk-sky" x="190" y="22" width="76" height="60" rx="3"/>${moon(226, 52, 12)}${stars([[204, 34], [252, 70], [206, 70, 1.6], [254, 34, 1.6]])}<path class="ink" d="M186 82h84"/>
    ${wallClock(304, 48, 21, 7, 0)}${table(194)}
    <ellipse class="paper" cx="250" cy="114" rx="30" ry="6"/><path class="fill" d="M234 112q16-18 32 0z"/><circle class="shu" cx="262" cy="106" r="4"/><rect class="paper" x="290" y="98" width="14" height="20" rx="2"/>`);
  S.scene('clk-school', `${G}${rays(56, 36, 21, 28)}<circle class="kin" cx="56" cy="36" r="15"/>
    <rect class="fill" x="150" y="62" width="160" height="98"/><path class="dye" d="M140 64h180l-16-24H156z"/>
    <rect class="paper" x="166" y="82" width="30" height="24"/><rect class="paper" x="264" y="82" width="30" height="24"/><rect class="paper" x="214" y="112" width="32" height="48"/>
    ${wallClock(230, 88, 16, 1, 30)}
    ${S.PERSON(96, 160, 1)}<rect class="dye" x="104" y="106" width="16" height="24" rx="4"/>`);
  S.scene('clk-night', `${G}<rect class="clk-sky" x="30" y="20" width="88" height="64" rx="3"/>${moon(64, 50, 13)}${stars([[46, 32], [100, 34], [98, 70, 1.6], [42, 72, 1.6]])}<path class="ink" d="M26 84h96"/>
    ${wallClock(166, 50, 22, 2, 0)}
    <rect class="dye" x="190" y="94" width="12" height="62" rx="3"/><rect class="fill" x="196" y="118" width="128" height="20" rx="3"/><path class="ink" d="M208 138v20M314 138v20"/>
    <ellipse class="paper" cx="224" cy="112" rx="18" ry="7"/><circle class="paper" cx="228" cy="103" r="11"/><path class="dye" d="M217 100c1-8 6-11 11-11s10 3 11 11c-3-3-7-4-11-4s-8 1-11 4z"/><path class="ink" d="M223 104q2.5 2 5 0M231 104q2.5 2 5 0"/>
    <path class="dye" d="M238 104q40-8 86 0v16h-86z"/><text class="clk-st d" x="268" y="78">z</text><text class="clk-st d" x="282" y="64" style="font-size:15px">z</text>`);
  S.scene('clk-day', `<line class="clk-axis" x1="50" y1="100" x2="290" y2="100"/><path class="ink" d="M50 89v22M170 89v22M290 89v22"/>
    ${moon(50, 30, 11)}${rays(170, 28, 15, 21)}<circle class="kin" cx="170" cy="28" r="10"/>${moon(290, 30, 11)}
    <path class="clk-br" d="M56 78v-8h108v8M176 78v-8h108v8"/><text class="clk-st" x="110" y="60">a.m.</text><text class="clk-st" x="230" y="60">p.m.</text>
    <text class="clk-st s" x="50" y="130">midnight</text><text class="clk-st s" x="170" y="130">noon</text><text class="clk-st s" x="290" y="130">midnight</text>
    <circle class="dot" cx="120" cy="100" r="5"/><circle class="dot" cx="240" cy="100" r="5"/><text class="clk-st s" x="120" y="156">7.00 a.m.</text><text class="clk-st s" x="240" y="156">7.00 p.m.</text>`);

  /* ---------- figures used below ---------- */
  const C = (h, m, more) => Object.assign({ type: 'clk-face', h, m, static: true }, more || {});
  const two = (a, b, capA, capB) => ({ type: 'clk-face', clocks: [{ h: a[0], m: a[1], cap: capA }, { h: b[0], m: b[1], cap: capB }] });
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  window.Studio.topic({
    id: 'm-time', subject: 'maths', title: 'Time',
    unit: 'Measurement',
    blurb: 'Read the clock to 5 minutes and write times like 3.25. Use a.m. and p.m., and find how long something takes in hours or in minutes.',
    badge: { name: 'Time keeper', glyph: 'step' },
    lessons: [
      {
        id: 'hands', title: 'Reading the clock', mins: 5,
        goal: 'Tell the hour hand from the minute hand, and read o’clock and half past.',
        screens: [
          { type: 'choice', text: 'Here is a clock. It has a short hand and a long hand.', fig: C(3, 0),
            ask: 'Which number does the short hand point to?', options: ['12', '3'], answer: 1, cols: true, big: true,
            wrong: { 0: 'That is where the long hand points. Find the shorter hand.' },
            hint: 'Find the shorter hand. Follow it from the middle out to a number.',
            why: 'The short hand points to 3. The long hand points to 12.' },
          { type: 'say', title: 'Two hands',
            text: `The short hand is the ${term('hour hand')}. It shows the hour. The long hand is the ${term('minute hand')}. It shows the minutes.`,
            fig: C(3, 0) },
          { type: 'widget', text: `When the long hand points to 12, we say ${term('o’clock')}. This clock shows 2 o’clock.`,
            ask: 'Set the clock to 5 o’clock.',
            widget: { type: 'clk-face', h: 2, m: 0, mins: 0, line: 'hands', target: { h: 5, m: 0 } },
            hint: 'The long hand stays on 12. Move the short hand to the hour.',
            why: 'At 5 o’clock the short hand points to 5 and the long hand points to 12.' },
          { type: 'choice', fig: C(9, 0), ask: 'What time is it?', options: ['9 o’clock', '12 o’clock', '3 o’clock'], answer: 0,
            wrong: { 1: '12 is where the long hand points. The short hand shows the hour.', 2: '3 is on the other side of the clock. Follow the short hand from the middle.' },
            hint: 'Which hand shows the hour? Follow it to a number.',
            why: 'The short hand points to 9 and the long hand points to 12. It is 9 o’clock.' },
          { type: 'choice', text: 'Now the long hand points to 6. It has gone halfway round the clock.', fig: C(4, 30),
            ask: 'Where is the short hand?', options: ['On 4', 'Between 4 and 5', 'On 6'], answer: 1,
            wrong: { 0: 'Look closely. Is the short hand right on the 4?', 2: '6 is where the long hand points. Find the short hand.' },
            hint: 'Look at the short hand closely. Is it right on a number?',
            why: 'The short hand is halfway between 4 and 5. As the long hand goes round, the short hand moves on too.' },
          { type: 'say', title: 'Half past',
            text: `Halfway round is 30 minutes. We say ${term('half past')} 4. The short hand is halfway between 4 and 5.`,
            fig: C(4, 30) },
          { type: 'widget', ask: 'Set the clock to half past 2.',
            widget: { type: 'clk-face', h: 2, m: 0, mins: 30, line: 'hands', target: { h: 2, m: 30 } },
            hint: 'For half past, the long hand goes halfway round. Then check the short hand.',
            why: 'At half past 2 the long hand points to 6. The short hand is halfway between 2 and 3.' },
          { type: 'choice', fig: C(11, 30), ask: 'What time is it?', options: ['Half past 12', 'Half past 6', 'Half past 11'], answer: 2,
            wrong: { 0: 'The short hand is close to 12, but it has not reached it yet. Which hour has it just passed?', 1: '6 is where the long hand points. The short hand shows the hour.' },
            hint: 'Which number has the short hand just passed?',
            why: 'The long hand points to 6, so it is half past. The short hand has just passed 11, so it is half past 11.' },
          { type: 'choice', text: 'Assembly starts at half past 7.', ask: 'Which clock shows half past 7?',
            options: [opt(6, 30, 'A'), opt(7, 30, 'B'), opt(6, 35, 'C')], answer: 1,
            wrong: { 0: 'Here the short hand is between 6 and 7. That is half past 6, which comes before 7 o’clock.', 2: 'Here the long hand points to 7. For half past, where does the long hand point?' },
            hint: 'Check the long hand for half past first. Then check the short hand for the hour.',
            why: 'At half past 7 the long hand points to 6, and the short hand is halfway between 7 and 8.' },
        ],
        takeaways: ['The short hand is the hour hand. The long hand is the minute hand.', 'When the long hand points to 12, it is o’clock.', 'At half past, the long hand points to 6 and the short hand is halfway to the next number.'],
        say: { prompt: 'In your own words: how do you know a clock shows half past 4?', ref: 'The long hand points to 6, halfway round. The short hand is halfway between 4 and 5.' },
      },
      {
        id: 'five', title: 'Five minute steps', mins: 5,
        goal: 'Read and write the time to 5 minutes, like 3.25.',
        screens: [
          { type: 'widget', text: 'Each press moves the long hand on 5 minutes.', ask: 'Move the long hand to 4. Count in fives as you go.',
            widget: { type: 'clk-face', h: 3, m: 0, hours: false, line: 'none', count: true, target: { h: 3, m: 20 }, msg: 'The long hand points to {n}, not 4. Count in fives as you press: 5, 10, 15, 20.' },
            hint: 'Press once and say 5. Press again and say 10.',
            why: '5, 10, 15, 20. When the long hand points to 4, 20 minutes have passed.' },
          { type: 'say', title: 'Each number is 5 minutes',
            text: 'For the long hand, each number on the clock is 5 minutes. Count in fives from 12: 5, 10, 15, 20, and on.',
            fig: C(3, 20, { fives: true }) },
          { type: 'choice', fig: C(8, 35), ask: 'The long hand points to 7. How many minutes past 8 is it?', options: ['7', '35', '40'], answer: 1, cols: true, big: true,
            wrong: { 0: '7 is the number the long hand points to. For the long hand, each number is 5 minutes.', 2: 'Start counting at the 1, not at the 12. The 1 is 5 minutes.' },
            hint: 'Count in fives from 12, one five for each number.',
            why: '5, 10, 15, 20, 25, 30, 35. The long hand on 7 means 35 minutes past 8.' },
          { type: 'say', title: 'Writing the time',
            text: '35 minutes past 8 is written 8.35. The hour comes first, then a dot, then the minutes.',
            fig: C(8, 35, { line: 'time' }) },
          { type: 'widget', ask: 'Set the clock to 6.25.',
            widget: { type: 'clk-face', h: 6, m: 0, line: 'hands', target: { h: 6, m: 25 } },
            hint: 'How many fives make 25? Count them on the long hand.',
            why: '25 minutes is 5 fives, so the long hand points to 5. The short hand has moved just past 6.' },
          { type: 'fill', fig: C(10, 5), ask: 'Write the time.', template: 'The time is {0}.{1}', bank: ['10', '1', '05', '5'], answers: ['10', '05'],
            wrong: { 5: 'Minutes always have 2 digits after the dot. How do you write 5 minutes with 2 digits?', 1: '1 is where the long hand points. For the long hand, each number is 5 minutes. The short hand shows the hour.' },
            hint: 'The short hand shows the hour. Count the long hand in fives.',
            why: 'The short hand has just passed 10, and the long hand on 1 is 5 minutes. We write 10.05, with 2 digits for the minutes.' },
          { type: 'choice', fig: C(2, 50), ask: 'What time is it?', options: ['3.50', '2.10', '2.50'], answer: 2, cols: true, big: true,
            wrong: { 0: 'The short hand is very close to 3, but it has not reached it. Which hour has it just passed?', 1: 'The long hand points to 10. For the long hand, each number is 5 minutes. Count in fives.' },
            hint: 'Read the short hand first: which number has it just passed? Then count the long hand in fives.',
            why: 'The short hand has not reached 3 yet, so the hour is 2. The long hand on 10 is 50 minutes. It is 2.50.' },
          { type: 'number', fig: C(1, 45), ask: 'The long hand points to 9. How many minutes past 1 is it?', answer: 45, unit: 'minutes',
            wrong: { 9: '9 is the number the long hand points to. Each number is 5 minutes.', 50: 'Start counting at the 1, not at the 12.' },
            hint: 'Count in fives, one five for each number from 1 to 9.',
            why: '9 fives make 45. It is 45 minutes past 1, and we write 1.45.' },
          { type: 'choice', text: 'Ravi’s swimming lesson starts at 9.40.', ask: 'Which clock shows 9.40?',
            options: [opt(9, 20, 'A'), opt(8, 40, 'B'), opt(9, 40, 'C')], answer: 2,
            wrong: { 0: 'Here the long hand points to 4. That is 20 minutes. Count in fives until you reach 40.', 1: 'Here the short hand is between 8 and 9, so the hour is 8.' },
            hint: 'Find the clock whose long hand shows 40 minutes. Then check the short hand.',
            why: '40 minutes is 8 fives, so the long hand points to 8. The short hand is between 9 and 10.' },
        ],
        takeaways: ['For the long hand, each number is 5 minutes.', 'Count in fives from 12 to read the minutes.', 'Write the hour, a dot, then 2 digits for the minutes: 10.05.'],
        say: { prompt: 'In your own words: the long hand points to 4. Why does that mean 20 minutes?', ref: 'Each number is 5 minutes for the long hand. Counting in fives to the 4 gives 5, 10, 15, 20.' },
      },
      {
        id: 'ampm', title: 'Morning or afternoon', mins: 5,
        goal: 'Use a.m. and p.m. to tell times before noon from times after noon.',
        screens: [
          { type: 'choice', text: 'Both clocks show 7.00.',
            fig: pic('clk-twice', 'On the left, the sun is in the window and there is a bowl of cereal. On the right, the moon is in the window and there is dinner. Both clocks show 7 o’clock.'),
            ask: 'Why do the two pictures look so different?', options: ['One clock is wrong', 'One is in the morning and one is at night', 'They show different times'], answer: 1,
            wrong: { 0: 'Both clocks are right. Look at the windows. What is in the sky?', 2: 'Look at the hands again. Do they show the same time?' },
            hint: 'Look at the windows. What is in the sky in each picture?',
            why: 'The short hand goes round the clock twice each day. So 7.00 comes once in the morning and once in the evening.' },
          { type: 'say', title: 'a.m. and p.m.',
            text: `Times from ${term('midnight')} to ${term('noon')} are ${term('a.m.')} Times from noon to midnight are ${term('p.m.')}`,
            fig: pic('clk-day', 'A line for one day, from midnight to noon to midnight. The first half is a.m., with breakfast at 7.00 a.m. The second half is p.m., with dinner at 7.00 p.m.') },
          { type: 'choice', text: 'School ends at 1.30.',
            fig: pic('clk-school', 'A child walks out of school. The sun is high in the sky. The clock shows half past 1.'),
            ask: 'Is it 1.30 a.m. or 1.30 p.m.?', options: ['1.30 a.m.', '1.30 p.m.'], answer: 1, cols: true, big: true,
            wrong: { 0: '1.30 a.m. is in the middle of the night, after midnight. Is school open then?' },
            hint: 'Does school end before noon or after noon?',
            why: 'School ends after noon, in the afternoon. So it is 1.30 p.m.' },
          { type: 'sort', ask: 'Is each one a.m. or p.m.?', bins: ['a.m.', 'p.m.'],
            items: [['Wake up at 6.30', 0], ['Recess at 10.00', 0], ['Dinner at 7.30', 1], ['Bedtime at 8.30', 1], ['Breakfast at 7.00', 0], ['Football at 4.00', 1]],
            hint: 'For each one, ask: is it before noon or after noon?',
            why: 'Waking up, breakfast and recess come before noon, so they are a.m. Football, dinner and bedtime come after noon, so they are p.m.' },
          { type: 'choice', text: 'Mei’s swimming lesson is at 3.00 in the afternoon. It is still light.', fig: pic('swim', 'A child swims in a pool in the sun.'),
            ask: 'How do we write the time?', options: ['3.00 p.m.', '3.00 a.m.'], answer: 0, cols: true, big: true,
            wrong: { 1: 'It is light, but daytime is not always a.m. Times before noon are a.m. Is the afternoon before noon or after noon?' },
            hint: 'Afternoon means after noon.',
            why: 'The afternoon comes after noon, so 3.00 in the afternoon is 3.00 p.m.' },
          { type: 'order', row: true, ask: 'Put these in order through the day, earliest first.', items: ['6.30 a.m.', '11.00 a.m.', '2.15 p.m.', '8.00 p.m.'],
            hint: 'Every a.m. time comes before every p.m. time.',
            why: 'The a.m. times come first: 6.30 a.m., then 11.00 a.m. Then the p.m. times: 2.15 p.m., then 8.00 p.m.' },
          { type: 'widget', text: 'Raj’s piano lesson is at 4.15 in the afternoon.', ask: 'Set the clock to that time. Then choose a.m. or p.m.',
            widget: { type: 'clk-face', h: 1, m: 0, ampm: true, line: 'time', target: { h: 4, m: 15, ap: 'pm' } },
            hint: 'Set the hour, then count the long hand in fives. Is the afternoon before noon or after noon?',
            why: 'At 4.15 the short hand is just past 4 and the long hand points to 3. The afternoon is after noon, so it is 4.15 p.m.' },
          { type: 'choice', text: 'Nas is fast asleep. It is dark outside, and the clock shows 2.00.',
            fig: pic('clk-night', 'A child asleep in bed. The moon and stars are in the window. The clock shows 2 o’clock.'),
            ask: 'What time is it?', options: ['2.00 p.m.', '2.00 a.m.'], answer: 1, cols: true, big: true,
            wrong: { 0: '2.00 p.m. is in the afternoon, just after lunch. Look at the window.' },
            hint: 'Is it before noon or after noon? Think about when it is dark and you are asleep.',
            why: 'It is the middle of the night, after midnight and before noon. So it is 2.00 a.m.' },
          { type: 'choice', text: 'Recess is at 10.00 a.m. Lunch at home is at 2.00 p.m.', ask: 'Which comes first in the day?',
            options: ['Lunch, because 2 is smaller than 10', 'Recess, because a.m. comes before p.m.'], answer: 1,
            wrong: { 0: '2 is smaller than 10, but look at a.m. and p.m. too. Which half of the day comes first?' },
            hint: 'Look at a.m. and p.m. before you look at the numbers.',
            why: 'Every a.m. time comes before every p.m. time. 10.00 a.m. is in the morning, and 2.00 p.m. is in the afternoon.' },
        ],
        takeaways: ['Times from midnight to noon are a.m.', 'Times from noon to midnight are p.m.', 'In a day, the a.m. times come before the p.m. times.'],
        say: { prompt: 'In your own words: how do you know whether a time is a.m. or p.m.?', ref: 'If it is between midnight and noon, it is a.m. If it is between noon and midnight, it is p.m.' },
      },
      {
        id: 'long', title: 'How long does it take', mins: 5,
        goal: 'Use hours and minutes, and find how long something takes.',
        screens: [
          { type: 'widget', text: 'Each press moves the long hand on 5 minutes. Watch the short hand too.', ask: 'Keep pressing until the clock shows 4.00.',
            widget: { type: 'clk-face', h: 3, m: 0, hours: false, line: 'time', count: 'min', target: { h: 4, m: 0 } },
            hint: 'Keep going until the long hand is back on 12.',
            why: 'The long hand went all the way round: 12 fives make 60 minutes. In that time the short hand moved from 3 to 4, which is 1 hour.' },
          { type: 'say', title: 'Hours and minutes',
            text: `60 ${term('minutes')} make 1 ${term('hour')}. We write h for hours and min for minutes. 1 h = 60 min.`,
            fig: C(4, 0, { from: { h: 3, m: 0 } }) },
          { type: 'choice', ask: 'Which is longer?', options: ['50 min', '1 h'], answer: 1, cols: true, big: true,
            wrong: { 0: '50 is a bigger number than 1, but look at the units. How many minutes are in 1 hour?' },
            hint: 'Change 1 h into minutes, then compare.',
            why: '1 h is 60 min, and 60 min is longer than 50 min.' },
          { type: 'widget', text: 'A film starts at 2.00 p.m. It ends at 5.00 p.m.', ask: 'Move the clock on to 5.00. Count the hours.',
            widget: { type: 'clk-face', h: 2, m: 0, mins: 0, line: 'time', count: true, target: { h: 5, m: 0 } },
            hint: 'Each press moves the short hand on 1 hour. Count the presses.',
            why: '2.00 to 3.00 is 1 hour, to 4.00 is 2 hours, and to 5.00 is 3 hours.' },
          { type: 'number', fig: two([2, 0], [5, 0], 'Starts 2.00 p.m.', 'Ends 5.00 p.m.'), ask: 'How long is the film?', answer: 3, unit: 'h',
            wrong: { 5: '5.00 is when the film ends. Count the hours from 2.00 to 5.00.', 7: 'That adds 2 and 5. Count on from 2.00 instead.' },
            hint: 'Count on from 2.00: 3.00 is 1 hour later.',
            why: 'From 2.00 p.m. to 5.00 p.m. is 3 hours: 3 h.' },
          { type: 'widget', text: 'Mei starts reading at 4.10. She stops at 4.35.', ask: 'Move the long hand from 4.10 to 4.35. Count in fives.',
            widget: { type: 'clk-face', h: 4, m: 10, hours: false, line: 'time', count: true, target: { h: 4, m: 35 } },
            hint: 'Each press is 5 minutes. Say 5, 10, 15 as you press.',
            why: 'The long hand moved 5 numbers, from 2 to 7. 5 fives make 25 minutes.' },
          { type: 'number', fig: two([4, 10], [4, 35], 'Starts 4.10', 'Stops 4.35'), ask: 'How long did Mei read?', answer: 25, unit: 'min',
            wrong: { 35: '35 is the minutes on the clock at the end. Count on from 4.10, not from 4.00.', 5: 'The long hand moved 5 numbers. Each number is 5 minutes.', 45: 'That adds 10 and 35. Count on from 4.10 to 4.35 instead.' },
            hint: 'Count on in fives from 4.10 to 4.35.',
            why: '4.15, 4.20, 4.25, 4.30, 4.35: 5 fives, which is 25 minutes. Mei read for 25 min.' },
          { type: 'fill', ask: 'Choose h or min for each gap.', template: 'Brushing your teeth takes about 2 {0}. A school day takes about 6 {1}.', bank: ['min', 'h'], reuse: true, answers: ['min', 'h'],
            wrong: { h: '2 hours of brushing would be far too long. Which unit is for short things?', min: '6 minutes is far too short for a whole school day. Which unit is for long things?' },
            hint: 'An hour is much longer than a minute. Which one fits each gap?',
            why: 'Brushing takes a short time: about 2 min. A school day is long: about 6 h.' },
          { type: 'number', text: 'A cake goes into the oven at 3.20. It comes out at 3.55.', fig: two([3, 20], [3, 55], 'In at 3.20', 'Out at 3.55'),
            ask: 'How long is the cake in the oven?', answer: 35, unit: 'min',
            wrong: { 55: '55 is the minutes on the clock at the end. Count on from 3.20.', 7: 'The long hand moved 7 numbers. Each number is 5 minutes.', 75: 'That adds 20 and 55. Count on from 3.20 to 3.55 instead.' },
            hint: 'Count on in fives from 3.20 until you reach 3.55.',
            why: 'From 3.20 to 3.55 the long hand moves 7 numbers. 7 fives make 35, so the cake is in for 35 min.' },
        ],
        takeaways: ['1 hour is 60 minutes: 1 h = 60 min.', 'To find how long, count on from the start time to the end time.', 'Count whole hours with the short hand, and minutes in fives with the long hand.'],
        say: { prompt: 'In your own words: how do you find how long it is from 4.10 to 4.35?', ref: 'Start at 4.10 and count on in fives until 4.35: 5, 10, 15, 20, 25. It is 25 minutes.' },
      },
    ],
    keyIdeas: [
      { id: 'hands', text: 'The <b>short hand</b> shows the hour. The long hand shows the minutes.', say: 'Which hand shows the hour?', fig: C(3, 0) },
      { id: 'oclock', text: 'When the long hand points to 12, it is <b>o’clock</b>. When it points to 6, it is half past.', say: 'Where does the long hand point at half past?' },
      { id: 'fives', text: 'For the long hand, <b>each number</b> is 5 minutes. Count in fives from 12: the 4 means 20 minutes.', say: 'The long hand points to 4. How many minutes is that, and why?', fig: C(3, 20, { fives: true }) },
      { id: 'write', text: 'Write the hour, a <b>dot</b>, then 2 digits for the minutes: 3.25, or 10.05.', say: 'How do you write 5 minutes past 10?' },
      { id: 'ampm', text: 'Times from midnight to noon are <b>a.m.</b> Times from noon to midnight are p.m.', say: 'Is 3.00 in the afternoon a.m. or p.m.?' },
      { id: 'hour', text: '1 <b>hour</b> is 60 minutes: 1 h = 60 min. To find how long, count on from the start time to the end time.', say: 'How many minutes make 1 hour?' },
    ],
    glossary: [
      { term: 'hour hand', def: 'The short hand on a clock. It shows the hour.' },
      { term: 'minute hand', def: 'The long hand on a clock. It shows the minutes. For this hand, each number is 5 minutes.' },
      { term: 'o’clock', def: 'The time when the long hand points to 12. At 4 o’clock we write 4.00.' },
      { term: 'half past', def: '30 minutes after the hour. At half past 4 the long hand points to 6, and we write 4.30.' },
      { term: 'a.m. and p.m.', def: 'Times from midnight to noon are a.m. Times from noon to midnight are p.m.' },
      { term: 'hour (h), minute (min)', def: 'Units of time. 1 hour is 60 minutes: 1 h = 60 min.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'hands', fig: C(6, 0), ask: 'What time is it?', options: ['12 o’clock', '6 o’clock', 'Half past 12'], answer: 1,
        why: 'The short hand points to 6 and the long hand points to 12. It is 6 o’clock.' },
      { type: 'choice', lesson: 'hands', fig: C(9, 30), ask: 'What time is it?', options: ['Half past 10', 'Half past 6', 'Half past 9'], answer: 2,
        why: 'The long hand on 6 means half past. The short hand has just passed 9, so it is half past 9.' },
      { type: 'fill', lesson: 'five', fig: C(7, 5), ask: 'Write the time.', template: 'The time is {0}.{1}', bank: ['7', '1', '05', '5'], answers: ['7', '05'],
        why: 'The short hand has just passed 7. The long hand on 1 is 5 minutes. We write 7.05.' },
      { type: 'widget', lesson: 'five', ask: 'Set the clock to 8.25.', widget: { type: 'clk-face', h: 8, m: 0, line: 'hands', target: { h: 8, m: 25 } },
        why: '25 minutes is 5 fives, so the long hand points to 5. The short hand is just past 8.' },
      { type: 'choice', lesson: 'ampm', text: 'Ali eats dinner at 6.30.', ask: 'Which is the right time?', options: ['6.30 a.m.', '6.30 p.m.'], answer: 1, cols: true, big: true,
        why: 'Dinner is in the evening, after noon. So it is 6.30 p.m.' },
      { type: 'order', lesson: 'ampm', row: true, ask: 'Put these in order through the day, earliest first.', items: ['7.15 a.m.', '9.45 a.m.', '1.30 p.m.', '5.00 p.m.'],
        why: 'The a.m. times come before the p.m. times: 7.15 a.m., 9.45 a.m., 1.30 p.m., then 5.00 p.m.' },
      { type: 'number', lesson: 'long', text: 'A school trip starts at 9.00 a.m. and ends at 11.00 a.m.', fig: two([9, 0], [11, 0], 'Starts 9.00 a.m.', 'Ends 11.00 a.m.'),
        ask: 'How long is the trip?', answer: 2, unit: 'h',
        why: 'From 9.00 to 10.00 is 1 hour, and to 11.00 is 2 hours: 2 h.' },
      { type: 'number', lesson: 'long', text: 'Siti starts her homework at 5.15. She finishes at 5.40.', fig: two([5, 15], [5, 40], 'Starts 5.15', 'Ends 5.40'),
        ask: 'How many minutes does she take?', answer: 25, unit: 'min',
        why: 'Count on in fives from 5.15: 5.20, 5.25, 5.30, 5.35, 5.40. That is 25 minutes.' },
    ],
    explain: [
      { q: 'At 2.50 the short hand is very close to the 3. Mei says the time is 3.50. Is she right? Tell me why.', fig: C(2, 50),
        points: ['No, the time is 2.50.', 'The short hand has not reached the 3 yet.', 'It is still between 2 and 3, so the hour is 2.', 'The short hand points to the 3 only at 3 o’clock, when the long hand reaches 12.'],
        model: 'Mei is not right. The short hand is close to the 3, but it has not reached it yet. It is still between 2 and 3, so the hour is 2 and the time is 2.50. The short hand only points to the 3 at 3 o’clock.' },
      { q: 'Ben sees the long hand pointing to 4. He says it is 4 minutes past the hour. Is he right? Tell me why.', fig: C(6, 20),
        points: ['No, it is 20 minutes past the hour.', 'For the long hand, each number is 5 minutes.', 'Count in fives from 12 to the 4: 5, 10, 15, 20.'],
        model: 'Ben is not right. For the long hand, each number on the clock is 5 minutes. Counting in fives to the 4 gives 5, 10, 15, 20, so it is 20 minutes past the hour.' },
    ],
    simulate: [
      { title: 'Turn the clock', intro: 'Move the hands 1 hour or 5 minutes at a time. The words say the time.',
        widget: { type: 'clk-face', h: 3, m: 0, count: true, ampm: true, ap: 'am', line: 'both' },
        prompts: ['Press 5 minutes on until the long hand is back on 12. How far did the short hand move?', 'Set the clock to half past 7. Where is the short hand?', 'Set the clock to 2.50. Which number is the short hand closest to? What is the hour?', 'Press 1 hour on, again and again. When does a.m. change to p.m.?'] },
      { title: 'What time is it?', intro: 'Read the clock, then check.',
        screens: [
          { type: 'choice', fig: C(5, 30), ask: 'What time is it?', options: ['Half past 6', 'Half past 5'], answer: 1, cols: true, hint: 'Which number has the short hand just passed?', why: 'The long hand on 6 means half past. The short hand has just passed 5: half past 5.' },
          { type: 'fill', fig: C(3, 25), ask: 'Write the time.', template: 'The time is {0}.{1}', bank: ['3', '5', '25', '05'], answers: ['3', '25'], hint: 'Count the long hand in fives from 12.', why: 'The long hand on 5 is 25 minutes, and the short hand has just passed 3: 3.25.' },
          { type: 'choice', fig: C(12, 55), ask: 'What time is it?', options: ['1.55', '12.55', '12.11'], answer: 1, cols: true, hint: 'Has the short hand reached the 1 yet?', why: 'The short hand has not reached 1 yet, so the hour is 12. The long hand on 11 is 55 minutes: 12.55.' },
          { type: 'widget', ask: 'Set the clock to 9.10.', widget: { type: 'clk-face', h: 9, m: 0, line: 'hands', target: { h: 9, m: 10 } }, hint: 'How many fives make 10?', why: '10 minutes is 2 fives, so the long hand points to 2. The short hand is just past 9.' },
          { type: 'number', fig: C(6, 40), ask: 'How many minutes past 6 is it?', answer: 40, unit: 'minutes', hint: 'Count in fives to the number the long hand points to.', why: 'The long hand points to 8. 8 fives make 40: it is 40 minutes past 6.' },
        ] },
      { title: 'How long?', intro: 'Count on from the start to the end.',
        screens: [
          { type: 'number', text: 'A game starts at 3.00 p.m. and ends at 6.00 p.m.', fig: two([3, 0], [6, 0], 'Starts 3.00 p.m.', 'Ends 6.00 p.m.'), ask: 'How long is the game?', answer: 3, unit: 'h', hint: 'Count on in hours from 3.00.', why: '4.00, 5.00, 6.00: 3 hours.' },
          { type: 'number', text: 'Ali starts drawing at 10.05 and stops at 10.30.', fig: two([10, 5], [10, 30], 'Starts 10.05', 'Stops 10.30'), ask: 'How long does he draw?', answer: 25, unit: 'min', hint: 'Count on in fives from 10.05.', why: '10.10, 10.15, 10.20, 10.25, 10.30: 5 fives, which is 25 minutes.' },
          { type: 'choice', ask: 'Which is longer?', options: ['1 h', '45 min'], answer: 0, cols: true, big: true, hint: 'How many minutes are in 1 hour?', why: '1 h is 60 min, which is longer than 45 min.' },
          { type: 'number', text: 'Raj’s bus ride starts at 7.40 a.m. and ends at 7.55 a.m.', fig: two([7, 40], [7, 55], 'Starts 7.40 a.m.', 'Ends 7.55 a.m.'), ask: 'How long is the ride?', answer: 15, unit: 'min', hint: 'Count on in fives from 7.40.', why: '7.45, 7.50, 7.55: 3 fives, which is 15 minutes.' },
          { type: 'number', text: 'The library is open from 1.00 p.m. to 5.00 p.m.', ask: 'How many hours is it open?', answer: 4, unit: 'h', hint: 'Count on in hours from 1.00.', why: '2.00, 3.00, 4.00, 5.00: 4 hours.' },
        ] },
    ],
  });
})();
