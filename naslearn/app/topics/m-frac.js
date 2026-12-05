/* NasLearn · Maths · Fractions (Primary 2)
   A fraction as part of a whole cut into equal parts; halves and quarters;
   reading and writing fractions with bottom numbers up to 12; the top and
   bottom numbers (numerator and denominator, named once each); comparing and
   ordering fractions with 1 on top, and fractions with the same bottom number;
   adding and taking away fractions with the same bottom number within one whole.
   Answers are never ones that would need simplifying (no 3 ninths for one third).

   Fractions are written with F(top, bottom): a stacked fraction whose digits are
   drawn by CSS, so the only text inside is the spoken form (“3 eighths”). The read
   aloud voice and the Coach therefore hear words, never a slash.

   Topic widgets, registered here:
     frc-shape  a bar or a circle cut into equal parts. Tap parts to shade them, or
                (mode 'take') to take them away; cut: true adds + and − to choose the
                number of parts. A line says what is shown (“3 of 8 equal parts
                shaded: 3 eighths”). As a figure it is a picture, also of unequal parts.
     frc-bars   bars of the same length, one above the other, for comparing. In Play,
                vary: 'parts' gives + and − for the parts of each bar.
   Scene: frc-cake (two children and a cake cut into a big and a small piece). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- writing fractions ---------- */
  const ONE = [null, 'whole', 'half', 'third', 'quarter', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
  const MANY = [null, 'wholes', 'halves', 'thirds', 'quarters', 'fifths', 'sixths', 'sevenths', 'eighths', 'ninths', 'tenths', 'elevenths', 'twelfths', 'thirteenths', 'fourteenths', 'fifteenths', 'sixteenths', 'seventeenths', 'eighteenths', 'nineteenths', 'twentieths'];
  /** The spoken form: “one half”, “3 eighths”. */
  const said = (t, b) => (t === 1 ? `one\u00a0${ONE[b]}` : `${t}\u00a0${MANY[b]}`);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /** A stacked fraction. The digits come from CSS; the text inside is what is read aloud (spoken, if given). */
  const F = (t, b, spoken) => `<frc-f data-t="${t}" data-b="${b}"><frc-s>${spoken || said(t, b)}</frc-s></frc-f>`;
  /** A fraction followed by its name in words (“3/4, 3 quarters”). The words are drawn by CSS, so the voice says them once. */
  const FW = (t, b) => `<frc-n>${F(t, b)}<frc-v data-v=", ${said(t, b)}"></frc-v></frc-n>`;
  /** A fraction to write in a fill screen: top and bottom are gaps ({0}) or fixed numbers. */
  const W = (top, bottom) => `<frc-w>${/^\{/.test(top) ? top : `<frc-d>${top}</frc-d>`}<frc-l></frc-l>${/^\{/.test(bottom) ? bottom : `<frc-d>${bottom}</frc-d>`}</frc-w>`;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const parts = (n) => (n === 1 ? 'part' : 'parts');

  S.css('m-frac', `
frc-f{display:inline-grid;grid-template-rows:auto auto;justify-items:stretch;align-items:center;vertical-align:middle;position:relative;line-height:1.06;font-variant-numeric:tabular-nums;margin:0 .14em;font-size:.96em;text-align:center}
frc-n{white-space:nowrap}
frc-v::before{content:attr(data-v)}
frc-q{display:block;font-size:1.3em;line-height:1.3;padding:2px 0}
frc-f::before{content:attr(data-t);content:attr(data-t) / "";padding:0 .2em .08em;border-bottom:.09em solid currentColor}
frc-f::after{content:attr(data-b);content:attr(data-b) / "";padding:.1em .2em 0}
frc-s{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.q-opts.big frc-f{font-size:.92em}
.q-pick frc-f,.frc-lab frc-f,.q-chip frc-f{font-size:1.08em}
frc-w{display:inline-grid;justify-items:center;align-items:center;vertical-align:middle;gap:5px;line-height:1.1;margin:0 4px}
frc-w .q-slot{margin:0;min-width:62px;min-height:52px}
frc-l{display:block;width:100%;min-width:64px;border-top:3px solid var(--ink)}
frc-d{display:block;font-weight:700;padding:0 6px}
.frc{display:grid;gap:10px;justify-items:center;width:100%}
.frc-svg{width:100%;height:auto;max-width:360px;display:block}
.frc-svg.circle{max-width:300px}
.frc-p{fill:var(--paper);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round;transition:fill .15s}
.frc-p.on{fill:color-mix(in srgb,var(--subj) 76%,var(--paper))}
.frc-p.add{fill:color-mix(in srgb,var(--kin) 80%,var(--paper))}
.frc-x{fill:none;stroke:var(--shu);stroke-width:3.2;stroke-linecap:round;opacity:0;pointer-events:none}
.frc-x.on{opacity:1}
.frc.live .frc-p.tap{cursor:pointer;touch-action:manipulation}
.frc.live .frc-p.tap:hover{stroke:var(--ink)}
.frc-p:focus{outline:none}
.frc-p:focus-visible{stroke:var(--ink);stroke-width:4.5}
.frc.lock .frc-p.tap{cursor:default}
.frc-line{font:700 20px/1.35 var(--text);text-align:center;min-height:27px;max-width:34ch}
.frc-cut{display:flex;align-items:center;justify-content:center;gap:12px}
.frc-cut b{font:700 30px var(--text);min-width:2.2em;text-align:center;font-variant-numeric:tabular-nums}
.frc-shapes .seg button{min-height:46px;min-width:76px;font-size:16px}
.frc-shapes .seg button[aria-pressed=true]{background:var(--subj)}
.frc-bars{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:10px 12px;align-items:center;width:100%;max-width:420px}
.frc-bars.nolab{grid-template-columns:minmax(0,1fr)}
.frc-lab{font:700 20px var(--text);text-align:center;min-width:2em}
.frc-bar{display:flex;height:40px;border:2px solid var(--ink2);border-radius:3px;overflow:hidden;background:var(--paper)}
.frc-seg{flex:1 1 0;min-width:0;transition:background .15s}
.frc-seg+.frc-seg{border-left:2px solid var(--ink2)}
.frc-seg.on{background:color-mix(in srgb,var(--subj) 76%,var(--paper))}
.frc-vary{display:grid;gap:6px;width:100%;max-width:360px}
.frc-vrow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.frc-vrow span{font:700 16px var(--text);color:var(--ink2);white-space:nowrap}
.frc-vrow .nw-ctl{flex-wrap:nowrap;gap:6px}
.frc-vrow b{font:700 17px var(--text);min-width:5.6em;text-align:center;white-space:nowrap}
`);

  /* ---------- drawing a bar or a circle cut into parts ---------- */
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  function geom(shape, weights) {
    const tot = weights.reduce((s, w) => s + w, 0);
    const out = [];
    if (shape === 'circle') {
      const cx = 170, cy = 92, r = 86;
      if (weights.length === 1) return { vb: '0 0 340 184', parts: [{ tag: 'circle', at: `cx="${cx}" cy="${cy}" r="${r}"`, mx: cx, my: cy, s: 18 }] };
      let a = -Math.PI / 2;
      weights.forEach((w) => {
        const b = a + (w / tot) * 2 * Math.PI, m = (a + b) / 2;
        const d = `M${cx} ${cy}L${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${f1(cx + r * Math.cos(b))} ${f1(cy + r * Math.sin(b))}Z`;
        out.push({ tag: 'path', at: `d="${d}"`, mx: cx + r * 0.62 * Math.cos(m), my: cy + r * 0.62 * Math.sin(m), s: Math.min(14, r * 0.62 * Math.sin(Math.min(Math.PI / 2, (b - a) / 2)) * 0.7) });
        a = b;
      });
      return { vb: '0 0 340 184', parts: out };
    }
    const x0 = 12, Wd = 316, y = 8, H = 76;
    let x = x0;
    weights.forEach((w) => {
      const wd = (w / tot) * Wd;
      out.push({ tag: 'rect', at: `x="${f1(x)}" y="${y}" width="${f1(wd)}" height="${H}"`, mx: x + wd / 2, my: y + H / 2, s: Math.min(16, wd * 0.32) });
      x += wd;
    });
    return { vb: '0 0 340 92', parts: out };
  }

  /* ---------- frc-shape: shade parts of a whole ----------
     cfg: shape 'bar' | 'circle', parts (equal parts, 1 to 12), cuts [weights] (a picture of parts
          that are not equal), shade (a count of the first parts, or a list of indices),
          add (a picture: this many parts after the shaded ones, in a second colour),
          mode 'take' (tap shaded parts to take them away; taken: crossed out at the start),
          fixed (the first parts are shaded at the start and stay; parts she shades use the second colour),
          target (parts shaded, or parts left after taking away), cut (+ and − for the number of parts),
          want (the number of parts the task asks for), wantMsg, more (parts must be more than this),
          revealParts, tap: false (no shading by tapping), shapes (a Bar or Circle switch, in Play),
          msgs { over, under, take }, hideName, line (false, or a fixed line), static.
     In ctx.figure (unless free) it is a picture. In ctx.free mode nothing is marked. */
  S.widget('frc-shape', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !free;
    const take = cfg.mode === 'take';
    const unequal = Array.isArray(cfg.cuts);
    const fixed = cfg.fixed || 0;
    const canTap = live && cfg.tap !== false && !unequal;
    const canCut = live && !!cfg.cut && !unequal;
    const MAXN = 12;
    let shape = cfg.shape === 'circle' ? 'circle' : 'bar';
    let n = unequal ? cfg.cuts.length : S.clamp(cfg.parts || 1, 1, MAXN);
    let on = new Set(), gone = new Set();
    let touched = false, locked = false, focusI = -1;
    (function init() {
      const sh = cfg.shade == null ? (take ? n : 0) : cfg.shade;
      if (Array.isArray(sh)) sh.forEach((i) => { if (i < n) on.add(i); });
      else range(Math.min(sh, n)).forEach((i) => on.add(i));
      range(Math.min(fixed, n)).forEach((i) => on.add(i));
      if (take && cfg.taken) [...on].sort((a, b) => a - b).slice(-cfg.taken).forEach((i) => gone.add(i));
    })();
    const addN = live ? 0 : cfg.add || 0;

    const w = el('div', `frc${live ? ' live' : ''}`);
    w.innerHTML = `${live && cfg.shapes ? '<div class="frc-shapes"><div class="seg" role="group" aria-label="Shape"><button type="button" data-shape="bar">Bar</button><button type="button" data-shape="circle">Circle</button></div></div>' : ''}
      <svg class="frc-svg" role="${canTap ? 'group' : 'img'}"></svg>
      ${canCut ? '<div class="frc-cut"><button class="nw-step" type="button" data-d="-1" aria-label="Fewer equal parts">−</button><b class="frc-n" aria-live="polite"></b><button class="nw-step" type="button" data-d="1" aria-label="More equal parts">+</button></div>' : ''}
      ${cfg.line === false ? '' : '<div class="frc-line" aria-live="polite"></div>'}
      ${live ? '<div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), line = w.querySelector('.frc-line'), note = w.querySelector('.nw-note'), nOut = w.querySelector('.frc-n');
    const say = (t) => { if (note) note.textContent = t; };
    const count = () => (take ? on.size - gone.size : on.size);

    function lineText() {
      if (cfg.line === false) return '';
      if (typeof cfg.line === 'string') return cfg.line;
      if (unequal) return `${n} parts, but they are not equal.`;
      if (n === 1) return on.size ? 'The whole is not cut. All of it is shaded.' : 'The whole is not cut yet.';
      if (take) {
        const t = gone.size, l = on.size - t;
        if (t) return `${cap(said(t, n))} taken away: ${said(l, n)} left.`;
        return live ? `${cap(said(l, n))} shaded. Tap a part to take it away.` : `${cap(said(l, n))} shaded.`;
      }
      const k = on.size;
      if (addN) return `${cap(said(k, n))} and ${said(addN, n)}: ${said(k + addN, n)}.`;
      if (fixed && k > fixed) return `${cap(said(fixed, n))} and ${said(k - fixed, n)} more: ${said(k, n)} shaded.`;
      if (k === 0) return canTap ? `${n} equal parts. None shaded yet.` : canCut ? `The ${shape} is cut into ${n} equal parts.` : `${n} equal parts.`;
      const name = cfg.hideName ? '' : k === n ? `: ${said(k, n)}, which is 1 whole` : `: ${said(k, n)}`;
      return `${k} of ${n} equal parts shaded${name}.`;
    }
    function aria(i) {
      const st = take ? (gone.has(i) ? 'taken away' : on.has(i) ? 'shaded' : 'not shaded') : on.has(i) ? 'shaded' : 'not shaded';
      return `Part ${i + 1} of ${n}, ${st}`;
    }

    function build() {
      const g = geom(shape, unequal ? cfg.cuts : new Array(n).fill(1));
      sv.setAttribute('viewBox', g.vb);
      sv.classList.toggle('circle', shape === 'circle');
      sv.innerHTML = g.parts.map((p, i) => `<${p.tag} class="frc-p${canTap ? ' tap' : ''}" data-i="${i}" ${p.at}${canTap ? ' role="button" tabindex="0"' : ''}/>`).join('')
        + g.parts.map((p, i) => `<path class="frc-x" data-x="${i}" d="M${f1(p.mx - p.s)} ${f1(p.my - p.s)}L${f1(p.mx + p.s)} ${f1(p.my + p.s)}M${f1(p.mx + p.s)} ${f1(p.my - p.s)}L${f1(p.mx - p.s)} ${f1(p.my + p.s)}"/>`).join('');
    }
    function paint() {
      sv.querySelectorAll('.frc-p').forEach((p) => {
        const i = +p.dataset.i;
        let cls = '';
        if (take) cls = on.has(i) && !gone.has(i) ? 'on' : '';
        else if (on.has(i)) cls = fixed && i >= fixed ? 'add' : 'on';
        else if (addN && i >= on.size && i < on.size + addN) cls = 'add';
        p.classList.toggle('on', cls === 'on'); p.classList.toggle('add', cls === 'add');
        if (canTap) { p.setAttribute('aria-label', aria(i)); p.setAttribute('aria-pressed', String(take ? gone.has(i) : on.has(i))); p.setAttribute('tabindex', locked ? '-1' : '0'); }
      });
      sv.querySelectorAll('.frc-x').forEach((x) => x.classList.toggle('on', gone.has(+x.dataset.x)));
      const text = lineText();
      if (line) line.textContent = text;
      if (!canTap) sv.setAttribute('aria-label', text || `A ${shape} cut into ${n} ${unequal ? 'parts that are not equal' : `equal ${parts(n)}`}`);
      else sv.setAttribute('aria-label', `A ${shape} cut into ${n} equal ${parts(n)}. Tap a part to ${take ? 'take it away' : 'shade it'}.`);
      if (nOut) { nOut.textContent = n; nOut.setAttribute('aria-label', n === 1 ? 'Not cut' : `${n} equal parts`); }
      w.querySelectorAll('[data-d]').forEach((b) => { b.disabled = locked || (+b.dataset.d < 0 ? n <= 1 : n >= MAXN); });
      w.querySelectorAll('[data-shape]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shape === shape)));
      w.classList.toggle('lock', locked);
      if (focusI >= 0) { const p = sv.querySelector(`.frc-p[data-i="${focusI}"]`); if (p) p.focus(); focusI = -1; }
    }

    function tapPart(i) {
      if (locked) return;
      if (take) {
        if (!on.has(i)) { say('That part was not shaded, so there is nothing to take away.'); return; }
        if (gone.has(i)) { gone.delete(i); say('You put a part back.'); } else { gone.add(i); say('You took a part away.'); }
      } else {
        if (i < fixed) { say('That part was shaded at the start. It stays shaded.'); return; }
        if (on.has(i)) { on.delete(i); say('You took the shading off a part.'); } else { on.add(i); say('You shaded a part.'); }
      }
      touched = true; S.sfx('tap'); paint(); ctx.changed();
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const p = ev.target.closest('.frc-p.tap');
        if (p) { tapPart(+p.dataset.i); return; }
        const st = ev.target.closest('[data-d]');
        if (st && canCut) {
          n = S.clamp(n + +st.dataset.d, 1, MAXN);
          const k = Math.max(Math.min(on.size, n), Math.min(fixed, n));
          on = new Set(range(k)); gone = new Set();
          touched = true; S.sfx('tap');
          say(n === 1 ? 'The whole is not cut now.' : `You cut it into ${n} equal parts.`);
          build(); paint(); ctx.changed(); return;
        }
        const sh = ev.target.closest('[data-shape]');
        if (sh && sh.dataset.shape !== shape) { shape = sh.dataset.shape; S.sfx('tap'); say(`Now it is a ${shape}.`); build(); paint(); }
      });
      sv.addEventListener('keydown', (ev) => {
        const p = ev.target.closest && ev.target.closest('.frc-p.tap');
        if (!p || (ev.key !== 'Enter' && ev.key !== ' ')) return;
        ev.preventDefault(); ev.stopPropagation();
        focusI = +p.dataset.i; tapPart(focusI); focusI = -1;
      });
    }
    build(); paint();

    return {
      speak: () => (line ? line.textContent : ''),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        if (canCut && cfg.want && n !== cfg.want) return { ok: false, msg: cfg.wantMsg || `It has ${n} equal ${parts(n)} now. How many does the task ask for?` };
        if (canCut && cfg.more != null && n <= cfg.more) {
          return { ok: false, msg: n === cfg.more ? `That is still ${said(1, n)}. The shaded part needs to be smaller.` : `${cap(said(1, n))} is bigger than ${said(1, cfg.more)}. Do you need more parts, or fewer?` };
        }
        if (cfg.target != null && count() !== cfg.target) {
          const k = count(), m = cfg.msgs || {};
          if (take) { const t = gone.size; return { ok: false, msg: m.take || `You took away ${t} ${parts(t)}. Look at the top number of the fraction you take away.` }; }
          if (k > cfg.target) return { ok: false, msg: m.over || `${k} parts are shaded. That is more than the top number says.` };
          return { ok: false, msg: m.under || (k === 0 ? 'Nothing is shaded yet. Tap a part to shade it.' : `${k} ${k === 1 ? 'part is' : 'parts are'} shaded. Look at the top number: how many parts do we take?`) };
        }
        return { ok: true };
      },
      retry() { paint(); },
      reveal() {
        if (canCut) n = cfg.want || cfg.revealParts || n;
        if (cfg.target != null) {
          if (take) { on = new Set(range(n)); gone = new Set(range(n).slice(cfg.target)); }
          else on = new Set(range(Math.max(cfg.target, fixed)));
        } else on = new Set(range(Math.min(on.size, n)));
        touched = true; build(); paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- frc-bars: bars of the same length, for comparing ----------
     cfg: bars [{ parts, shade (count or indices), cuts [weights] (not equal), name ('A', or words) }],
          labels: false (no fraction beside each bar), vary: 'parts' (in Play: + and − for the parts
          of each bar, one part shaded, with a line that compares the first two). A picture otherwise. */
  S.widget('frc-bars', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const vary = free && !cfg.static && cfg.vary === 'parts';
    const bars = cfg.bars.map((b) => Object.assign({}, b, vary ? { shade: 1, cuts: null } : {}));
    const nOf = (b) => (b.cuts ? b.cuts.length : b.parts);
    const shadeSet = (b) => { const s = b.shade == null ? 0 : b.shade; return new Set(Array.isArray(s) ? s : range(Math.min(s, nOf(b)))); };
    const label = (b) => (b.name != null ? b.name : cfg.labels === false || b.cuts ? '' : F(shadeSet(b).size, b.parts));
    const ariaOf = (b) => {
      const k = shadeSet(b).size, n = nOf(b);
      const what = b.cuts ? `${n} parts that are not equal` : `${n} equal ${parts(n)}`;
      return `${b.name != null ? `Bar ${b.name}: ` : ''}a bar cut into ${what}, with ${k} shaded`;
    };
    const w = el('div', 'frc');
    host.appendChild(w);
    const NAMES = ['Top bar', 'Bottom bar', 'Third bar', 'Fourth bar'], SHORT = ['Top', 'Bottom', 'Third', 'Fourth'];
    function lineText() {
      if (!vary || bars.length < 2) return '';
      const a = bars[0].parts, b = bars[1].parts;
      if (a === b) return `Both show ${said(1, a)}. The shaded parts are the same size.`;
      const lo = Math.min(a, b), hi = Math.max(a, b);
      return `${cap(said(1, lo))} is greater than ${said(1, hi)}. Fewer parts means bigger parts.`;
    }
    function paint() {
      const labs = bars.map(label), anyLab = labs.some(Boolean);
      w.innerHTML = `<div class="frc-bars${anyLab ? '' : ' nolab'}">${bars.map((b, i) => {
        const ws = b.cuts || new Array(b.parts).fill(1), on = shadeSet(b);
        return `${anyLab ? `<div class="frc-lab">${labs[i]}</div>` : ''}<div class="frc-bar" role="img" aria-label="${esc(ariaOf(b))}">${ws.map((x, k) => `<div class="frc-seg${on.has(k) ? ' on' : ''}" style="flex-grow:${x}"></div>`).join('')}</div>`;
      }).join('')}</div>
        ${vary ? `<div class="frc-vary">${bars.map((b, i) => `<div class="frc-vrow"><span>${SHORT[i] || `Bar ${i + 1}`}</span><div class="nw-ctl"><button class="nw-step" type="button" data-b="${i}" data-d="-1" aria-label="${NAMES[i]}: fewer parts" ${b.parts <= 1 ? 'disabled' : ''}>−</button><b>${b.parts === 1 ? 'Not cut' : `${b.parts} equal parts`}</b><button class="nw-step" type="button" data-b="${i}" data-d="1" aria-label="${NAMES[i]}: more parts" ${b.parts >= 12 ? 'disabled' : ''}>+</button></div></div>`).join('')}</div>
        <div class="frc-line" aria-live="polite">${lineText()}</div><div class="nw-note" aria-live="polite"></div>` : ''}`;
    }
    let lastNote = '';
    if (vary) {
      w.addEventListener('click', (ev) => {
        const st = ev.target.closest('[data-b]'); if (!st) return;
        const i = +st.dataset.b, b = bars[i];
        b.parts = S.clamp(b.parts + +st.dataset.d, 1, 12);
        lastNote = `${NAMES[i]}: ${b.parts === 1 ? 'not cut' : `cut into ${b.parts} equal parts`}.`;
        S.sfx('tap'); paint();
        w.querySelector('.nw-note').textContent = lastNote;
        const again = w.querySelector(`[data-b="${i}"][data-d="${st.dataset.d}"]`); if (again && !again.disabled) again.focus();
      });
    }
    paint();
    return { speak: () => (vary ? lineText() : ''), ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  /* ---------- scene: a cake that is not shared fairly ---------- */
  S.scene('frc-cake', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/>
    <rect class="paper" x="108" y="118" width="124" height="8" rx="2"/><path class="ink" d="M118 126v34M222 126v34"/>
    <rect class="fill" x="122" y="82" width="28" height="36" rx="3"/><rect class="fill" x="157" y="82" width="62" height="36" rx="3"/>
    <rect class="dye" x="122" y="82" width="28" height="9" rx="3"/><rect class="dye" x="157" y="82" width="62" height="9" rx="3"/>
    <circle class="shu" cx="136" cy="78" r="5"/><circle class="shu" cx="176" cy="78" r="5"/><circle class="shu" cx="200" cy="78" r="5"/>
    ${S.PERSON(62, 160, 1, { armUp2: true })}${S.PERSON(278, 160, 1, { hair: 'long' })}
    <path class="ink" d="M296 74q8-10 16 0" opacity=".7"/>`);

  /* ---------- the topic ---------- */
  const shape = (o) => Object.assign({ type: 'frc-shape', static: true }, o);
  const bars = (list, more) => Object.assign({ type: 'frc-bars', static: true, bars: list }, more || {});
  const M = '−';

  /** Keep a sum such as 2/7 + 3/7 = 5/7 on one line: non breaking spaces round the signs. */
  const SKIP = new Set(['id', 'type', 'mode', 'lesson', 'glyph', 'answers', 'bank', 'shape', 'scene']);
  const NAMES = /(\d) (?=halves|thirds|quarters|fifths|sixths|sevenths|eighths|ninths|tenths|elevenths|twelfths|equal|parts?\b|pieces?\b|slices?\b|whole)/g;
  /* A sum, or a fraction with its full stop, is one unbroken run, so a line never starts with “.” or “+”. */
  const TOK = '(?:<frc-f[^>]*>(?:(?!</frc-f>).)*</frc-f>|<frc-w>(?:(?!</frc-w>).)*</frc-w>|\\d+|\\{\\d+\\}|\\?)';
  const RUN = new RegExp(`${TOK}(?:\\u00a0(?:[×÷=+−]|_{3})\\u00a0${TOK})*[.,?:;”]*`, 'g');
  const keepSums = (v) => {
    if (typeof v === 'string') {
      return v.replace(/ ([×÷=+−]|_{3}) /g, '\u00a0$1\u00a0').replace(NAMES, '$1\u00a0')
        .replace(RUN, (m) => (/<frc-[fw]/.test(m) && /\u00a0|[.,?:;”]$/.test(m) ? `<frc-n>${m}</frc-n>` : m));
    }
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-frac', subject: 'maths', title: 'Fractions',
    unit: 'Fractions',
    blurb: 'Cut a whole into equal parts and name the parts with fractions. Compare fractions, then add and take away parts of one whole.',
    badge: { name: 'Fair sharer', glyph: 'blocks' },
    lessons: [
      {
        id: 'equal', title: 'Equal parts', mins: 5,
        goal: 'Tell equal parts from parts that are not equal, and find one half and one quarter.',
        screens: [
          { type: 'choice', text: 'Ali cuts a cake into 2 pieces: one for him and one for Mei.',
            fig: { type: 'pic', scene: 'frc-cake', alt: 'Two children and a cake cut into a big piece and a small piece' },
            ask: 'Is it a fair share?', options: ['Yes, there are 2 pieces', 'No, one piece is bigger'], answer: 1,
            wrong: { 0: 'There are 2 pieces, that is true. Now look at the size of each piece. Would Mei be happy?' },
            hint: 'Look at how big each piece is.',
            why: 'One piece is much bigger than the other. In a fair share, every piece is the same size.' },
          { type: 'say', title: 'Equal parts',
            text: `When every part is the same size, they are ${term('equal parts')}. This bar is cut into 2 equal parts.`,
            fig: shape({ parts: 2 }) },
          { type: 'choice', fig: bars([{ name: 'A', cuts: [7, 3] }, { name: 'B', parts: 2 }, { name: 'C', parts: 3 }]),
            ask: 'Which bar is cut into 2 equal parts?', options: ['A', 'B', 'C'], answer: 1, cols: true, keep: true,
            wrong: { 0: 'Bar A has 2 parts, but one part is longer. Are they the same size?', 2: 'The parts of bar C are equal. Count how many there are.' },
            hint: 'Count the parts. Then check that they are the same size.',
            why: 'Bar B has 2 parts of the same size. Bar A has 2 parts too, but they are not equal.' },
          { type: 'widget', text: 'Press + to cut the bar. Press − to take a cut away.', ask: 'Cut the bar into 4 equal parts.',
            widget: { type: 'frc-shape', cut: true, parts: 1, want: 4, tap: false },
            hint: 'Count the parts after each press.',
            why: 'The bar now has 4 equal parts, all the same size.' },
          { type: 'say', title: 'One half and one quarter',
            text: `One of 2 equal parts is ${term('one half')}. One of 4 equal parts is ${term('one quarter')}.`,
            fig: bars([{ name: 'one half', parts: 2, shade: 1 }, { name: 'one quarter', parts: 4, shade: 1 }]) },
          { type: 'widget', text: 'Tap a part to shade it. Tap it again to take the shading off.', ask: 'Shade one quarter of the circle.',
            widget: { type: 'frc-shape', shape: 'circle', parts: 4, target: 1, msgs: { over: 'Count the shaded parts. One quarter is just one of the equal parts.' } },
            hint: 'Look back at the bars. How many parts make one quarter?',
            why: 'The circle has 4 equal parts. One of them is shaded: one quarter.' },
          { type: 'choice', text: 'Ravi cuts a round cake into 4 pieces.',
            fig: shape({ shape: 'circle', cuts: [3, 2.4, 1.6, 1], shade: [3], line: false }),
            ask: 'Ravi says the shaded piece is one quarter. Is he right?', options: ['Yes', 'No'], answer: 1, cols: true, keep: true,
            wrong: { 0: 'There are 4 pieces, that is true. Are all 4 pieces the same size?' },
            hint: 'Compare the sizes of the 4 pieces.',
            why: 'The 4 pieces are not equal, so the shaded piece is not one quarter. A quarter is one of 4 equal parts.' },
          { type: 'multi', fig: bars([{ name: 'A', parts: 2, shade: [0] }, { name: 'B', cuts: [2, 1], shade: [0] }, { name: 'C', parts: 2, shade: [1] }, { name: 'D', parts: 3, shade: [0] }]),
            ask: 'Which bars have one half shaded?', options: ['A', 'B', 'C', 'D'], answers: [0, 2], cols: true, keep: true,
            hint: 'Check two things: are the parts equal, and is it one of 2 parts?',
            why: 'Bars A and C have 2 equal parts with 1 shaded. It does not matter which part. Bar B has parts that are not equal, and bar D has 3 parts.' },
          { type: 'number', text: 'Mum cuts a square cake into equal pieces. Each piece is one quarter of the cake.',
            ask: 'How many pieces are there?', answer: 4,
            wrong: { 2: '2 equal pieces would be halves. A quarter is smaller than a half.', 1: '1 piece is the whole cake, not cut at all.', 3: 'Picture the bar you cut. How many quarters filled it?' },
            hint: 'Picture the bar you cut. How many quarters filled the whole bar?',
            why: 'A quarter is one of 4 equal parts, so there are 4 pieces.' },
        ],
        takeaways: ['Equal parts are all the same size.', 'One of 2 equal parts is one half.', 'One of 4 equal parts is one quarter. If the parts are not equal, they are not quarters.'],
        say: { prompt: 'In your own words: when is a piece one quarter of a cake?', ref: 'When the cake is cut into 4 equal pieces, one piece is one quarter. If the pieces are not equal, it is not a quarter.' },
      },
      {
        id: 'name', title: 'Naming fractions', mins: 5,
        goal: 'Read and write fractions such as 3 quarters and 2 fifths, and shade them.',
        screens: [
          { type: 'choice', fig: shape({ parts: 5, shade: 2, line: false }),
            ask: 'How many equal parts is the bar cut into?', options: ['2', '3', '5'], answer: 2, cols: true,
            wrong: { 0: '2 is how many parts are shaded. Count every part.', 1: '3 is how many parts have no colour. Count every part.' },
            hint: 'Count all the parts, shaded or not.',
            why: 'The bar has 5 equal parts, and 2 of them are shaded.' },
          { type: 'say', title: 'A fraction',
            text: [`2 of 5 equal parts are shaded. We write ${F(2, 5, '2 on top and 5 at the bottom,')} and say “2 fifths”.`, `${F(2, 5)} is a ${term('fraction')}.`],
            fig: shape({ parts: 5, shade: 2 }) },
          { type: 'choice', text: `The bottom number is the ${term('denominator')}. It says how many equal parts make the whole.`,
            fig: shape({ parts: 8, shade: 3, line: false }),
            ask: `In ${F(3, 8)}, how many equal parts make the whole?`, options: ['3', '8', '11'], answer: 1, cols: true,
            wrong: { 0: '3 is the top number. It counts the parts we take.', 2: '11 adds the two numbers. Each number has its own job.' },
            hint: 'Look at the bottom number.',
            why: 'The bottom number is 8, so the whole has 8 equal parts.' },
          { type: 'choice', text: `The top number is the ${term('numerator')}. It says how many of the equal parts we take.`,
            fig: shape({ shape: 'circle', parts: 6, shade: 5, line: false }),
            ask: 'What fraction of the circle is shaded?', options: [F(5, 6), F(6, 5), F(1, 6)], answer: 0, cols: true, big: true,
            wrong: { 1: 'The numbers are swapped. The bottom number counts all the equal parts.', 2: '1 part has no colour. The top number counts the shaded parts.' },
            hint: 'Count all the equal parts for the bottom number. Count the shaded parts for the top.',
            why: `The circle has 6 equal parts, and 5 are shaded: ${FW(5, 6)}.` },
          { type: 'widget', ask: `Shade ${F(3, 4)} of the bar.`,
            widget: { type: 'frc-shape', parts: 4, target: 3 },
            hint: 'The bottom number says how many equal parts. The top number says how many to shade.',
            why: `The bar has 4 equal parts. Shading 3 of them shows ${FW(3, 4)}. Any 3 parts will do.` },
          { type: 'fill', mathy: true, text: 'Write the fraction for the shaded part.', fig: shape({ shape: 'circle', parts: 8, shade: 3, line: false }),
            template: W('{0}', '{1}'), bank: ['3', '5', '8', '11'], answers: ['3', '8'],
            wrong: { 5: '5 parts have no colour. Count the shaded parts for the top, and every part for the bottom.', 11: '11 is more parts than the circle has. Count the parts again.', 8: '8 counts every equal part. Which place is that number for?' },
            hint: 'Count the shaded parts for the top. Count all the parts for the bottom.',
            why: `3 of the 8 equal parts are shaded: ${FW(3, 8)}.` },
          { type: 'choice', text: 'A chocolate bar has 10 equal pieces. Ali eats 3 pieces.', fig: shape({ parts: 10, shade: 3, line: false }),
            ask: 'What fraction of the chocolate bar does Ali eat?', options: [F(3, 10), F(7, 10), F(3, 7)], answer: 0, cols: true, big: true,
            wrong: { 1: '7 pieces are left. The question asks what Ali eats.', 2: '7 is how many are left. The bottom number counts every piece in the whole bar.' },
            hint: 'How many pieces are in the whole bar? How many does Ali eat?',
            why: `The bar has 10 equal pieces and Ali eats 3: ${FW(3, 10)}.` },
          { type: 'widget', text: 'This pizza is cut into 8 equal slices.', ask: `Shade ${F(5, 8)} of the pizza.`,
            widget: { type: 'frc-shape', shape: 'circle', parts: 8, target: 5 },
            hint: 'The top number says how many slices to shade.',
            why: `5 of the 8 equal slices are shaded: ${FW(5, 8)}.` },
          { type: 'choice', text: 'Some of this strip is shaded.', fig: shape({ parts: 7, shade: 4, line: false }),
            ask: 'What fraction of the strip is not shaded?', options: [F(3, 7), F(4, 7), F(3, 4)], answer: 0, cols: true, big: true,
            wrong: { 1: 'That is the shaded part. Count the parts with no colour.', 2: 'The bottom number counts every equal part, shaded or not.' },
            hint: 'Count the parts with no colour. Then count every part.',
            why: `3 of the 7 equal parts have no colour: ${FW(3, 7)}.` },
        ],
        takeaways: [`A fraction such as ${F(3, 4)} names part of a whole.`, 'The bottom number says how many equal parts the whole has.', 'The top number says how many of those parts we take.'],
        say: { prompt: `In your own words: what do the two numbers in ${F(3, 8)} tell you?`, ref: `The bottom number, 8, says the whole has 8 equal parts. The top number, 3, says we take 3 of them.` },
      },
      {
        id: 'compare', title: 'Bigger or smaller', mins: 5,
        goal: 'Compare and order fractions with 1 on top, and fractions with the same bottom number.',
        screens: [
          { type: 'choice', text: 'Two bars are the same size. One is cut into 3 equal parts, the other into 5.',
            fig: bars([{ parts: 3, shade: 1 }, { parts: 5, shade: 1 }]),
            ask: 'Which shaded part is bigger?', options: [F(1, 3), F(1, 5)], answer: 0, cols: true, big: true,
            wrong: { 1: '5 is a bigger number than 3. But look at the bars: which shaded part is longer?' },
            hint: 'Look at the length of each shaded part.',
            why: `The bar cut into 3 parts has bigger parts. ${F(1, 3)} is greater than ${F(1, 5)}.` },
          { type: 'say', title: 'More parts, smaller parts',
            text: ['When the same whole is cut into more equal parts, each part is smaller.', `So ${F(1, 5)} is smaller than ${F(1, 3)}.`],
            fig: bars([2, 3, 4, 5, 6].map((p) => ({ parts: p, shade: 1 }))) },
          { type: 'choice', ask: 'Which is greater?', options: [F(1, 4), F(1, 8)], answer: 0, cols: true, big: true,
            wrong: { 1: '8 is the bigger number, but a whole cut into 8 equal parts has smaller parts than a whole cut into 4.' },
            hint: 'Picture one bar cut into 4 equal parts, and another cut into 8.',
            why: `A whole cut into 4 has bigger parts than a whole cut into 8. ${F(1, 4)} is greater than ${F(1, 8)}.` },
          { type: 'widget', text: `The bar shows ${F(1, 4)} shaded.`, ask: `Use + and − to make the shaded part smaller than ${F(1, 4)}.`,
            widget: { type: 'frc-shape', cut: true, parts: 4, shade: 1, tap: false, more: 4, revealParts: 8 },
            hint: 'Watch the shaded part each time you press a button.',
            why: 'More equal parts make each part smaller. One fifth, one sixth and one eighth are all smaller than one quarter.' },
          { type: 'order', row: true, ask: 'Put these in order, smallest first.', items: [F(1, 9), F(1, 6), F(1, 3), F(1, 2)],
            hint: 'The more equal parts, the smaller each part. Which has the most parts?',
            why: `${F(1, 9)}, ${F(1, 6)}, ${F(1, 3)}, ${F(1, 2)}. Ninths are the smallest parts here, and halves are the biggest.` },
          { type: 'choice', text: 'Now both bars have 8 equal parts.', fig: bars([{ parts: 8, shade: 3 }, { parts: 8, shade: 5 }]),
            ask: 'Which is greater?', options: [F(3, 8), F(5, 8)], answer: 1, cols: true, big: true,
            wrong: { 0: 'Both have 8 equal parts, so the parts are the same size. Which bar has more parts shaded?' },
            hint: 'The parts are the same size. Count the shaded parts.',
            why: `The parts are the same size, and 5 parts are more than 3. ${F(5, 8)} is greater than ${F(3, 8)}.` },
          { type: 'say', title: 'Same bottom number',
            text: 'When the bottom numbers are the same, the parts are the same size. The fraction with the bigger top number is greater.',
            fig: bars([{ parts: 6, shade: 2 }, { parts: 6, shade: 5 }]) },
          { type: 'choice', ask: `Which sign goes in the gap?<br>${F(4, 7)} ___ ${F(6, 7)}`, options: ['&gt;', '&lt;', '='], answer: 1, cols: true, big: true,
            wrong: { 0: `&gt; says ${F(4, 7)} is greater. Which one takes more of the 7 equal parts?`, 2: '= means they are the same. Are 4 parts and 6 parts the same?' },
            hint: 'Both have 7 equal parts. Which takes more parts?',
            why: `The parts are the same size, and 4 parts are fewer than 6. So ${F(4, 7)} &lt; ${F(6, 7)}.` },
          { type: 'choice', text: `Ali eats ${F(1, 3)} of a pizza. Mei eats ${F(1, 4)} of a pizza of the same size.`,
            ask: 'Who eats more pizza?', options: ['Ali', 'Mei'], answer: 0, cols: true,
            wrong: { 1: '4 is bigger than 3, but a pizza cut into 4 equal slices has smaller slices. Picture both pizzas.' },
            hint: 'Which pizza is cut into bigger slices?',
            why: `A pizza cut into 3 equal slices has bigger slices than one cut into 4. ${F(1, 3)} &gt; ${F(1, 4)}, so Ali eats more.` },
        ],
        takeaways: ['The more equal parts a whole is cut into, the smaller each part.', `${F(1, 3)} is greater than ${F(1, 5)}, even though 5 is greater than 3.`, `With the same bottom number, the bigger top number is greater: ${F(5, 8)} &gt; ${F(3, 8)}.`],
        say: { prompt: `In your own words: why is ${F(1, 3)} greater than ${F(1, 5)}?`, ref: 'When the same whole is cut into 5 equal parts, each part is smaller than when it is cut into 3. So one third is a bigger part than one fifth.' },
      },
      {
        id: 'addsub', title: 'Adding and taking away parts', mins: 5,
        goal: 'Add and take away fractions with the same bottom number, within one whole.',
        screens: [
          { type: 'choice', text: `Mei colours ${F(2, 7)} of a strip. Then she colours ${F(3, 7)} more.`,
            fig: shape({ parts: 7, shade: 2, add: 3, line: false }),
            ask: 'How much of the strip is coloured now?', options: [F(5, 7), F(5, 14), F(1, 7)], answer: 0, cols: true, big: true,
            wrong: { 1: 'That adds the bottom numbers too. Count the equal parts in the strip. Are there 14?', 2: 'That takes away. Mei colours more, so the coloured part grows.' },
            hint: 'Count the coloured parts in both colours. Then count all the parts.',
            why: `5 of the 7 equal parts are coloured: ${F(5, 7)}. The strip still has 7 parts.` },
          { type: 'say', title: 'Adding parts',
            text: ['2 sevenths and 3 sevenths make 5 sevenths.', `<frc-q>${F(2, 7)} + ${F(3, 7)} = ${F(5, 7)}</frc-q>`, 'Add the top numbers. The bottom number stays the same.'],
            fig: shape({ parts: 7, shade: 2, add: 3, line: false }) },
          { type: 'widget', text: `One fifth is shaded. Now show ${F(1, 5)} + ${F(2, 5)}.`, ask: 'Shade more parts to show the sum.',
            widget: { type: 'frc-shape', parts: 5, fixed: 1, target: 3, msgs: { over: 'That adds too many fifths. Look at the top number of the fraction you add.', under: 'Not enough yet. Look at the top number of the fraction you add.' } },
            hint: `The top number of ${F(2, 5)} says how many fifths to add.`,
            why: `${F(1, 5)} + ${F(2, 5)} = ${F(3, 5)}. The parts are fifths, so the answer is in fifths.` },
          { type: 'fill', mathy: true, text: 'Find the sum.', template: `${F(3, 8)} + ${F(4, 8)} = {0}`,
            bank: [F(7, 8), F(7, 16), F(1, 8)], answers: [F(7, 8)],
            wrong: { [F(7, 16)]: '16 adds the bottom numbers. Does the whole now have 16 equal parts?', [F(1, 8)]: 'That takes away. The sign says add.' },
            hint: 'The parts are eighths. Add the top numbers.',
            why: `Eighths added to eighths make eighths: ${F(3, 8)} + ${F(4, 8)} = ${F(7, 8)}.` },
          { type: 'choice', text: `A whole cut into 8 equal parts is 8 eighths. So 1 whole is ${F(8, 8)}.`,
            fig: shape({ parts: 8, shade: 8 }),
            ask: 'How many sixths make 1 whole?', options: ['1', '6', '12'], answer: 1, cols: true,
            wrong: { 0: 'One sixth is just one part. How many equal parts make the whole?', 2: '12 is more parts than a whole cut into sixths has.' },
            hint: 'Look at the bar of eighths. How many eighths fill it? Sixths work the same way.',
            why: `A whole cut into 6 equal parts has 6 sixths. ${F(6, 6)} is 1 whole.` },
          { type: 'widget', text: 'Here is 1 whole, cut into 8 equal parts.', ask: `Take away ${F(3, 8)}. Tap parts to take them away.`,
            widget: { type: 'frc-shape', parts: 8, mode: 'take', target: 5 },
            hint: `The top number of ${F(3, 8)} says how many eighths to take away.`,
            why: `1 whole is 8 eighths, so 1 ${M} ${F(3, 8)} = ${F(5, 8)}.` },
          { type: 'say', title: 'Taking away parts',
            text: ['To take away, take away the top numbers. The bottom number stays the same.', `<frc-q>${F(7, 9)} ${M} ${F(3, 9)} = ${F(4, 9)}</frc-q>`],
            fig: shape({ parts: 9, mode: 'take', shade: 7, taken: 3 }) },
          { type: 'choice', ask: `1 ${M} ${F(2, 5)} = ?`, options: [F(3, 5), F(2, 5), F(1, 5)], answer: 0, cols: true, big: true,
            wrong: { 1: 'That is the part taken away. How much is left?', 2: '1 whole is not one fifth. How many fifths make 1 whole?' },
            hint: 'How many fifths make 1 whole? Start there.',
            why: `1 whole is 5 fifths, so 1 ${M} ${F(2, 5)} = ${F(3, 5)}.` },
          { type: 'fill', mathy: true, text: `Mum cuts a cake into 12 equal slices. The family eats ${F(5, 12)} of the cake.`, ask: 'What fraction of the cake is left?',
            template: `1 ${M} ${F(5, 12)} = ${W('{0}', '12')}`, bank: ['5', '7', '17'], answers: ['7'],
            wrong: { 5: '5 twelfths is what the family eats. How much is left?', 17: '17 adds. After eating, is there more cake or less?' },
            hint: '1 whole cake is 12 twelfths.',
            why: `The whole cake is 12 twelfths. Take away 5 twelfths, and ${F(7, 12)} of the cake is left.` },
        ],
        takeaways: ['When the bottom numbers are the same, add or take away the top numbers.', `The bottom number stays the same: ${F(2, 7)} + ${F(3, 7)} = ${F(5, 7)}, not ${F(5, 14)}.`, `1 whole is 8 eighths, so 1 ${M} ${F(3, 8)} = ${F(5, 8)}.`],
        say: { prompt: `In your own words: why is ${F(2, 7)} + ${F(3, 7)} not ${F(5, 14)}?`, ref: 'The parts are all sevenths, the same size. 2 sevenths and 3 sevenths make 5 sevenths. The whole still has 7 equal parts, not 14.' },
      },
    ],
    keyIdeas: [
      { id: 'equal', text: 'A fraction is part of a whole cut into <b>equal parts</b>. If the parts are not equal, they are not halves or quarters.', say: 'When is a piece one quarter of a cake?',
        fig: bars([{ name: 'one quarter', parts: 4, shade: 1 }, { name: 'not a quarter', cuts: [0.7, 1.6, 1, 0.7], shade: [1] }]) },
      { id: 'half', text: `One of 2 equal parts is ${FW(1, 2)}. One of 4 equal parts is ${FW(1, 4)}.`, say: 'What is one half? What is one quarter?' },
      { id: 'numbers', text: `In ${F(3, 8)}, the <b>bottom number</b> says the whole has 8 equal parts. The top number says we take 3 of them.`, say: `What do the two numbers in ${F(3, 8)} tell you?`,
        fig: shape({ parts: 8, shade: 3 }) },
      { id: 'unit', text: `The <b>more parts</b> a whole is cut into, the smaller each part. ${F(1, 3)} is greater than ${F(1, 5)}.`, say: `Why is ${F(1, 3)} greater than ${F(1, 5)}?`,
        fig: bars([{ parts: 3, shade: 1 }, { parts: 5, shade: 1 }]) },
      { id: 'like', text: `When the bottom numbers are the <b>same</b>, the bigger top number is the greater fraction. ${F(5, 8)} &gt; ${F(3, 8)}.`, say: `Which is greater, ${F(3, 8)} or ${F(5, 8)}? How do you know?` },
      { id: 'add', text: `To <b>add</b> or take away fractions with the same bottom number, add or take away the top numbers. ${F(2, 7)} + ${F(3, 7)} = ${F(5, 7)}.`, say: `What is ${F(2, 7)} + ${F(3, 7)}? Why does the bottom number stay 7?` },
      { id: 'whole', text: `<b>1 whole</b> is all the equal parts: ${F(8, 8)} = 1. So 1 ${M} ${F(3, 8)} = ${F(5, 8)}.`, say: `What is 1 ${M} ${F(3, 8)}?` },
    ],
    glossary: [
      { term: 'fraction', def: `A number for part of a whole that is cut into equal parts. ${F(3, 4)} is a fraction.` },
      { term: 'equal parts', def: 'Parts that are all the same size.' },
      { term: 'one half, one quarter', def: `One of 2 equal parts is ${FW(1, 2)}. One of 4 equal parts is ${FW(1, 4)}.` },
      { term: 'top number and bottom number', def: `In ${F(3, 8)}, the bottom number, 8, is the denominator: the whole has 8 equal parts. The top number, 3, is the numerator: we take 3 of them.` },
      { term: 'whole', def: `All the equal parts together. ${F(8, 8)} is 1 whole.` },
    ],
    quiz: [
      { type: 'choice', lesson: 'equal', fig: bars([{ name: 'A', cuts: [0.7, 1.6, 1, 0.7], shade: [1] }, { name: 'B', parts: 4, shade: [2] }, { name: 'C', parts: 3, shade: [0] }]),
        ask: 'Which bar has one quarter shaded?', options: ['A', 'B', 'C'], answer: 1, cols: true, keep: true,
        why: 'Bar B has 4 equal parts with 1 shaded. The parts of bar A are not equal, and bar C has only 3 parts.' },
      { type: 'widget', lesson: 'equal', ask: 'Cut the circle into quarters.',
        widget: { type: 'frc-shape', shape: 'circle', cut: true, parts: 1, want: 4, tap: false },
        why: 'Quarters are 4 equal parts of a whole.' },
      { type: 'choice', lesson: 'name', fig: shape({ shape: 'circle', parts: 3, shade: 2, line: false }),
        ask: 'What fraction of the circle is shaded?', options: [F(2, 3), F(3, 2), F(1, 3)], answer: 0, cols: true, big: true,
        why: `2 of the 3 equal parts are shaded: ${FW(2, 3)}.` },
      { type: 'widget', lesson: 'name', ask: `Shade ${F(2, 5)} of the bar.`,
        widget: { type: 'frc-shape', parts: 5, target: 2 },
        why: `2 of the 5 equal parts are shaded: ${FW(2, 5)}.` },
      { type: 'choice', lesson: 'compare', ask: 'Which is greater?', options: [F(1, 10), F(1, 6)], answer: 1, cols: true, big: true,
        why: `A whole cut into 6 equal parts has bigger parts than one cut into 10. ${F(1, 6)} is greater.` },
      { type: 'order', lesson: 'compare', row: true, ask: 'Put these in order, greatest first.', items: [F(9, 11), F(6, 11), F(2, 11)],
        why: 'All are elevenths, so the parts are the same size. 9 parts are more than 6, and 6 are more than 2.' },
      { type: 'choice', lesson: 'addsub', ask: `${F(4, 9)} + ${F(3, 9)} = ?`, options: [F(7, 9), F(7, 18), F(1, 9)], answer: 0, cols: true, big: true,
        why: '4 ninths and 3 ninths make 7 ninths. The bottom number stays 9.' },
      { type: 'choice', lesson: 'addsub', ask: `1 ${M} ${F(3, 7)} = ?`, options: [F(4, 7), F(3, 7), F(2, 7)], answer: 0, cols: true, big: true,
        why: `1 whole is 7 sevenths. 7 sevenths ${M} 3 sevenths = 4 sevenths.` },
    ],
    explain: [
      { q: `Ali says ${F(1, 5)} is greater than ${F(1, 3)}, because 5 is greater than 3. Is he right? Tell me why.`,
        points: [`No, ${F(1, 3)} is greater.`, 'The bottom number says how many equal parts the whole is cut into.', 'Cut into 5 equal parts, each part is smaller than when it is cut into 3.', 'More parts means smaller parts.'],
        model: `Ali is not right. ${F(1, 3)} is greater. When the same whole is cut into 5 equal parts, each part is smaller than when it is cut into 3 equal parts.` },
      { q: `Mei says ${F(2, 7)} + ${F(3, 7)} = ${F(5, 14)}. Is she right? Tell me why.`,
        points: [`No, the answer is ${F(5, 7)}.`, 'Both fractions are sevenths, so the parts are the same size.', 'Add the top numbers: 2 sevenths and 3 sevenths make 5 sevenths.', 'The bottom number stays 7, because the whole still has 7 equal parts.'],
        model: `Mei is not right. The answer is ${F(5, 7)}. 2 sevenths and 3 sevenths make 5 sevenths. The whole still has 7 equal parts, so the bottom number stays 7.` },
    ],
    simulate: [
      { title: 'Cut and shade', intro: 'Press + and − to cut the shape into equal parts. Tap a part to shade it, and tap it again to take the shading off.',
        widget: { type: 'frc-shape', cut: true, parts: 4, shade: 1, shapes: true },
        prompts: ['Cut a bar into 2 parts and shade one half. Now cut it into 4. Is the shaded part bigger or smaller?', 'Shade 3 eighths. How many eighths have no colour?', 'Cut a circle into 6 parts and shade every part. What fraction is that?'] },
      { title: 'Fraction strips', intro: 'Two bars of the same size, each with one part shaded. Change the number of equal parts and watch the shaded part.',
        widget: { type: 'frc-bars', vary: 'parts', bars: [{ parts: 3, shade: 1 }, { parts: 5, shade: 1 }] },
        prompts: ['Make the top bar show one half and the bottom bar one quarter. Which shaded part is longer?', 'Make the two shaded parts the same size. What do you notice about the bottom numbers?', 'Find the smallest shaded part you can make.'] },
      { title: 'Quick practice', intro: 'Six short questions. Nothing is marked.',
        screens: [
          { type: 'widget', ask: `Shade ${F(2, 3)} of the circle.`, widget: { type: 'frc-shape', shape: 'circle', parts: 3, target: 2 },
            hint: 'The top number says how many parts to shade.', why: `2 of the 3 equal parts are shaded: ${F(2, 3)}.` },
          { type: 'choice', ask: 'Which is greater?', options: [F(2, 9), F(7, 9)], answer: 1, cols: true, big: true,
            hint: 'Both are ninths, so the parts are the same size.', why: `Same size parts, and 7 parts are more than 2. ${F(7, 9)} is greater.` },
          { type: 'choice', ask: 'Which is smaller?', options: [F(1, 12), F(1, 7)], answer: 0, cols: true, big: true,
            hint: 'Which whole is cut into more parts?', why: `A whole cut into 12 equal parts has smaller parts than one cut into 7. ${F(1, 12)} is smaller.` },
          { type: 'choice', ask: `${F(2, 6)} + ${F(3, 6)} = ?`, options: [F(5, 6), F(5, 12), F(1, 6)], answer: 0, cols: true, big: true,
            hint: 'The parts are sixths. Add the top numbers.', why: `Sixths added to sixths make sixths: ${F(2, 6)} + ${F(3, 6)} = ${F(5, 6)}.` },
          { type: 'widget', ask: `Take away ${F(4, 9)} from 1 whole.`, widget: { type: 'frc-shape', parts: 9, mode: 'take', target: 5 },
            hint: 'The top number says how many ninths to take away.', why: `1 whole is 9 ninths, so 1 ${M} ${F(4, 9)} = ${F(5, 9)}.` },
          { type: 'order', row: true, ask: 'Put these in order, smallest first.', items: [F(1, 9), F(4, 9), F(8, 9)],
            hint: 'They are all ninths. Look at the top numbers.', why: `${F(1, 9)}, ${F(4, 9)}, ${F(8, 9)}. Same size parts, so fewer parts is smaller.` },
        ] },
    ],
  }));
})();
