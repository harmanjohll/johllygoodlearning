/* NasLearn · Maths · Volume of liquid (Primary 2, measurement)
   Volume as how much water a container has in it; comparing by pouring into
   the same jug or the same cups (a taller level is not always more); measuring
   in litres, with the ℓ sign shown once; reading a measuring jug whose marks go
   up in 1 or 2 litres, counting the steps between two numbers first; comparing
   and ordering (more, less, most, least); one and two step story sums with bar
   models. Millilitres (P3) and the word “capacity” are left out: “can hold
   when it is full” is said in plain words instead.

   Two topic widgets and two drawn scenes live here:
   vol-jug   a measuring jug drawn in SVG. Live: Pour in and Pour out buttons
             raise or lower the water a step at a time, with a line of words
             (“The jug has 3 litres of water.”) and a note after every press;
             with target it is marked, with hideLine she reads the marks herself.
             Picture: static: true (or as a fig) with level, line, steps [a, b]
             (numbers the steps between a and b); jugs: [{ name, level, ... }]
             draws a row of jugs.
   vol-pour  two containers that look different. Tap Pour under each to empty it
             into the same kind of jug (or into cups that are the same), then
             tap the one that had more or less, or Both the same. Picture:
             static: true, before pouring, or poured: true; arrow: true draws a
             before and after.
   scenes    vol-carton (a 1 litre carton beside a jug), vol-tank (small jugs
             and a fish tank). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const M = '−';
  let UID = 0;
  const lit = (n) => `${n} ${n === 1 ? 'litre' : 'litres'}`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const r1 = (n) => Math.round(n * 10) / 10;
  const defLabel = (max, step) => (step === 1 ? (max <= 6 ? 1 : max <= 10 ? 2 : 5) : step * 5);

  /* ---------- the measuring jug (viewBox 0 0 160 214, or 0 0 160 164 when short; 0 litres at the bottom, the scale top at y 44) ---------- */
  const J = { top: 44, bot: 206, sbot: 156 };
  const jugD = (b) => `M36 14H122V${b - 8}Q122 ${b} 114 ${b}H34Q26 ${b} 26 ${b - 8}V28L13 9Z`;
  const handle = (b) => { const s = b - 140; return `<path class="vol-ol" d="M122 46h12a18 18 0 0 1 18 18v${s}a18 18 0 0 1 -18 18h-12"/><path class="vol-ol" d="M122 58h9a9 9 0 0 1 9 9v${s - 6}a9 9 0 0 1 -9 9h-9"/>`; };
  const isMul = (v, k) => Math.abs(v / k - Math.round(v / k)) < 1e-9;

  /** A jug as an SVG string. o: max, step, label (number every), level, numbers (false: marks only),
      unit ('ℓ' writes 4ℓ on the scale), steps [a, b] (count the steps from a to b), short (a lower jug). */
  function jugSVG(o, aria) {
    const id = `volj${++UID}`, bot = o.short ? J.sbot : J.bot, H = bot - J.top, D = jugD(bot);
    const max = o.max || 10, step = o.step || 1, label = o.label || defLabel(max, step), nums = o.numbers !== false;
    const jy = (v) => r1(bot - (H * v) / max);
    const f = Math.max(0, Math.min(1, (o.level || 0) / max));
    let marks = '';
    for (let v = step; v <= max + 1e-9; v += step) {
      const y = jy(v), mj = nums && isMul(v, label);
      marks += `<line class="vol-tk${mj ? ' mj' : ''}" x1="27" y1="${y}" x2="${mj ? 52 : 40}" y2="${y}"/>`;
      if (mj) marks += `<text class="vol-num" x="57" y="${y}">${v}${o.unit === 'ℓ' ? 'ℓ' : ''}</text>`;
    }
    if (nums && o.unit !== 'ℓ') marks += `<text class="vol-cap" x="57" y="${J.top - 17}">litres</text>`;
    if (o.steps) {
      const [a, b] = o.steps, n = Math.round((b - a) / step);
      for (let k = 1; k <= n; k++) marks += `<text class="vol-sc" x="102" y="${jy(a + (k - 0.5) * step)}">${k}</text>`;
      marks += `<path class="vol-br" d="M111 ${jy(a)}h5V${jy(b)}h-5"/>`;
    }
    return `<svg class="vol-jug${o.short ? ' short' : ''}" viewBox="0 0 160 ${bot + 8}" data-h="${H}" data-bot="${bot}" role="img" aria-label="${esc(aria || 'A measuring jug.')}"><defs><clipPath id="${id}"><path d="${D}"/></clipPath></defs>`
      + `<path class="vol-body" d="${D}"/><g clip-path="url(#${id})"><rect class="vol-w" x="10" y="${J.top}" width="120" height="${H}" style="transform:scaleY(${f})"/>`
      + `<line class="vol-surf${f ? '' : ' none'}" x1="10" y1="${bot}" x2="130" y2="${bot}" style="transform:translateY(${-r1(H * f)}px)"/></g>`
      + `${marks}<path class="vol-glass" d="${D}"/>${handle(bot)}<line class="vol-stream" x1="96" y1="0" x2="96" y2="${r1(bot - H * f)}"/></svg>`;
  }
  /** Move the water in a drawn jug or container to a fraction f of full. */
  function setWater(svg, f) {
    const H = +svg.getAttribute('data-h'), bot = +svg.getAttribute('data-bot');
    const w = svg.querySelector('.vol-w'), s = svg.querySelector('.vol-surf'), st = svg.querySelector('.vol-stream');
    if (w) w.style.transform = `scaleY(${f})`;
    if (s) { s.style.transform = `translateY(${-r1(H * f)}px)`; s.classList.toggle('none', !f); }
    if (st) st.setAttribute('y2', r1(bot - H * f));
  }

  /* ---------- containers (viewBox 0 0 120 128, the bottom inside at y 124) ---------- */
  const BOX = {
    bottle: { d: 'M52 6h16v12q0 6 6 10q10 7 10 18v70q0 8 -8 8h-32q-8 0 -8 -8v-70q0 -11 10 -18q6 -4 6 -10z', top: 18, x: '<rect class="vol-lid" x="49" y="1" width="22" height="7" rx="2"/>' },
    glass: { d: 'M40 24h40l-4 94q-.4 6 -6.4 6h-19.2q-6 0 -6.4 -6z', top: 24 },
    bowl: { d: 'M4 72h112q0 52 -56 52q-56 0 -56 -52z', top: 72 },
    tub: { d: 'M6 64h108l-9 54q-1 6 -7 6h-76q-6 0 -7 -6z', top: 64 },
    pot: { d: 'M18 56h84v60q0 8 -8 8h-68q-8 0 -8 -8z', top: 56, x: '<path class="vol-ol" d="M18 64h-11v9h11M102 64h11v9h-11"/>' },
    pail: { d: 'M22 42h76l-8 82h-60z', top: 42, x: '<path class="vol-ol" d="M23 44q37 -46 74 0"/>' },
    tank: { d: 'M6 48h108v76h-108z', top: 48 },
  };
  function boxSVG(kind, f, aria) {
    const k = BOX[kind] || BOX.glass, id = `volb${++UID}`, H = 124 - k.top;
    return `<svg class="vol-box" viewBox="0 0 120 128" data-h="${H}" data-bot="124" ${aria ? `role="img" aria-label="${esc(aria)}"` : 'aria-hidden="true" focusable="false"'}><defs><clipPath id="${id}"><path d="${k.d}"/></clipPath></defs>`
      + `<path class="vol-body" d="${k.d}"/><g clip-path="url(#${id})"><rect class="vol-w" x="0" y="${k.top}" width="120" height="${H}" style="transform:scaleY(${f})"/>`
      + `<line class="vol-surf${f ? '' : ' none'}" x1="0" y1="124" x2="120" y2="124" style="transform:translateY(${-r1(H * f)}px)"/></g><path class="vol-glass" d="${k.d}"/>${k.x || ''}</svg>`;
  }
  const CUP = '<svg class="vol-cup" viewBox="0 0 30 32" aria-hidden="true" focusable="false"><path class="vol-cupw" d="M5.2 9h19.6l-2.4 18q-.4 3 -3.4 3h-8q-3 0 -3.4 -3z"/><path class="vol-glass" d="M4 4h22l-3 23q-.4 3 -3.4 3h-9.2q-3 0 -3.4 -3z"/></svg>';
  const MUG = '<svg class="vol-cup big" viewBox="0 0 44 40" aria-hidden="true" focusable="false"><rect class="vol-cupw" x="6.2" y="9" width="25.6" height="26.8" rx="3"/><path class="vol-glass" d="M5 4h28v29q0 4 -4 4h-20q-4 0 -4 -4z"/><path class="vol-ol" d="M33 12h3a5 5 0 0 1 5 5v6a5 5 0 0 1 -5 5h-3"/></svg>';
  const ARROW = '<svg class="vol-arrow" viewBox="0 0 30 20" aria-hidden="true" focusable="false"><path d="M2 10h24M18 3l8 7-8 7"/></svg>';
  const cupWord = (it, n) => (it.cup === 'big' ? (n === 1 ? 'mug' : 'mugs') : (n === 1 ? 'cup' : 'cups'));

  S.css('vol', `
.vol{display:grid;gap:10px;justify-items:center;width:100%}
.vol-jug{display:block;width:100%;max-width:170px;height:auto;overflow:visible}
.vol-live .vol-jug{max-width:178px}
.vol-body{fill:var(--paper)}
.vol-glass{fill:none;stroke:var(--ink2);stroke-width:2.4;stroke-linejoin:round}
.vol-ol{fill:none;stroke:var(--ink2);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.vol-lid{fill:var(--subj);stroke:var(--ink2);stroke-width:2}
.vol-w{fill:color-mix(in srgb,var(--subj) 36%,var(--paper));transform-box:fill-box;transform-origin:50% 100%;transition:transform .55s cubic-bezier(.3,.7,.3,1)}
.vol-surf{stroke:var(--subj);stroke-width:2.6;transition:transform .55s cubic-bezier(.3,.7,.3,1),opacity .2s}
.vol-surf.none{opacity:0}
.vol-tk{stroke:var(--ink2);stroke-width:1.6}
.vol-tk.mj{stroke:var(--ink);stroke-width:2.4}
.vol-num{font:700 17px var(--text);fill:var(--ink);dominant-baseline:central;paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.vol-cap{font:700 13px var(--text);fill:var(--ink3);dominant-baseline:central}
.vol-sc{font:700 13px var(--text);fill:var(--subj);text-anchor:middle;dominant-baseline:central}
.vol-br{fill:none;stroke:var(--subj);stroke-width:2;stroke-linejoin:round}
.vol-stream{stroke:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke-width:7;stroke-linecap:round;opacity:0}
.vol-jug.pouring .vol-stream{animation:volPour .6s ease-out}
@keyframes volPour{0%,45%{opacity:.9}100%{opacity:0}}
.vol-live.right .vol-glass{stroke:var(--ok);stroke-width:3.2}
.vol-live.wrong .vol-glass{stroke:var(--shu);stroke-width:3.2}
.vol-line{font:700 20px/1.4 var(--text);text-align:center;min-height:28px;max-width:34ch}
.vol-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:23px;max-width:40ch}
.vol-ctl{display:grid;grid-template-columns:repeat(2,minmax(0,150px));gap:10px;justify-content:center;width:100%}
.vol-b{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:4px 12px;border:1.5px solid var(--subj);border-radius:12px;background:var(--paper);font:700 16px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.vol-b b{font-size:26px;line-height:1;color:var(--subj)}
.vol-b span{display:grid;text-align:left;line-height:1.2}
.vol-b small{font-size:14.5px;font-weight:400;color:var(--ink2)}
.vol-b:hover{background:var(--soft)}
.vol-b:active{transform:scale(.96)}
.vol-b:disabled{opacity:.38;pointer-events:none}
.vol-b:focus-visible,.vol-chip:focus-visible{outline:3px solid var(--subj);outline-offset:2px}
.vol-row{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px;width:100%;max-width:420px}
.vol-one{display:grid;justify-items:center;gap:4px;min-width:0}
.vol-row .vol-jug{max-width:140px}
.vol-row .vol-num{font-size:21px}
.vol-row .vol-cap{font-size:15px}
.vol-name{font:700 16px/1.3 var(--text);color:var(--ink2);text-align:center}
.vol-cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px;width:100%;max-width:400px;align-items:start}
.vol-cols.arrow{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center}
.vol-col{display:grid;justify-items:center;gap:6px;min-width:0}
.vol-box{display:block;width:100%;max-width:112px;height:auto;overflow:visible}
.vol-pour .vol-box{max-width:100px}
.vol-pour .vol-jug{max-width:112px}
.vol-pour .vol-line{font-size:17.5px;max-width:36ch}
.vol-pour .vol-num{font-size:21px}
.vol-pour .vol-cap{font-size:15px}
.vol-arrow{width:28px;height:20px;fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.vol-pb{width:100%;max-width:160px;padding:0 8px;min-height:48px}
.vol-meas{display:grid;justify-items:center;width:100%}
.vol-cups{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:flex-start;width:100%;max-width:150px;min-height:76px}
.vol-cups.empty{border:2px dashed var(--line2);border-radius:12px;align-items:center;align-content:center}
.vol-cups.empty span{font-size:14.5px;color:var(--ink3);animation:none}
.vol-cups span{display:block;animation:volIn .3s ease-out both;animation-delay:calc(var(--k) * 90ms)}
@keyframes volIn{from{opacity:0;transform:translateY(-8px)}}
.vol-cup{display:block;width:30px;height:32px}
.vol-cup.big{width:44px;height:40px}
.vol-cupw{fill:color-mix(in srgb,var(--subj) 36%,var(--paper))}
.vol-pick{display:grid;gap:6px;justify-items:center;width:100%}
.vol-plab{font:700 17px var(--text);color:var(--ink2);text-align:center}
.vol-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.vol-chip{appearance:none;min-height:48px;padding:0 16px;border:1.5px solid var(--line2);border-radius:999px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.vol-chip:hover{background:var(--bg2)}
.vol-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.vol-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.vol-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.vol-chip:disabled{opacity:.4;pointer-events:none}
.vol.lock .vol-b,.vol.lock .vol-chip,.vol.lock .vol-again{pointer-events:none}
@media (prefers-reduced-motion:reduce){.vol-w,.vol-surf{transition:none}.vol-cups span{animation:none}}
.pic-svg .vol-scw{fill:color-mix(in srgb,var(--subj) 36%,var(--paper))}
.pic-svg .vol-scs{stroke:var(--subj);stroke-width:2.4}
.pic-svg .vol-sct{stroke:var(--ink2);stroke-width:1.8}
.pic-svg .vol-st{font:700 15px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.pic-svg .vol-st.on{fill:var(--on)}
.pic-svg .vol-st.sm{font-size:13px;text-anchor:start;paint-order:stroke;stroke:var(--paper);stroke-width:3px;stroke-linejoin:round}
`);

  /* ---------- vol-jug: fill a measuring jug, or read one ----------
     cfg: max (litres at the top mark, default 10), step (litres a mark, 1 or 2), label (a number
          every so many litres), unit ('ℓ'), numbers (false: marks only), level (water at the start),
          by (litres a press, default step), target (litres to fill to: marked), hideLine (do not
          say how much is in the jug: she reads the marks), msg (the wrong message).
     Picture: static: true (or as a fig), with level, line (say how much), steps [a, b].
     jugs: [{ name, level, max?, step?, label?, unit? }] draws a row of jugs (a picture).
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('vol-jug', (host, cfg, ctx) => {
    if (cfg.jugs) {
      const w = el('div', 'vol');
      w.innerHTML = `<div class="vol-row" style="--n:${cfg.jugs.length}">${cfg.jugs.map((j) => {
        const o = Object.assign({}, cfg, j);
        return `<div class="vol-one">${jugSVG(o, `${j.name || 'A jug'}.${o.line ? ` It has ${lit(o.level || 0)} of water.` : ''}`)}${j.name ? `<div class="vol-name">${esc(j.name)}</div>` : ''}</div>`;
      }).join('')}</div>`;
      host.appendChild(w);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const max = cfg.max || 10, step = cfg.step || 1, by = cfg.by || step, label = cfg.label || defLabel(max, step);
    const marked = live && !free && cfg.target != null, T = cfg.target;
    const showLine = live ? !cfg.hideLine : !!cfg.line;
    let L = cfg.level || 0, touched = false, locked = false;
    const lineText = () => (L === 0 ? 'The jug is empty.' : `The jug has ${lit(L)} of water.${L >= max ? ' It is full.' : ''}`);
    const aria = live ? `A measuring jug marked from 0 to ${lit(max)}.` : `A measuring jug marked in litres.${showLine ? ` ${lineText()}` : ' Read how much water is in it.'}`;
    const w = el('div', `vol${live ? ' vol-live' : ''}`);
    w.innerHTML = jugSVG(Object.assign({}, cfg, { level: L, label }), aria)
      + (showLine ? `<div class="vol-line" aria-live="polite">${lineText()}</div>` : '')
      + (live ? `<div class="vol-ctl" role="group" aria-label="Pour water"><button type="button" class="vol-b" data-d="${-by}"><b aria-hidden="true">${M}</b><span>Pour out<small>${lit(by)}</small></span></button><button type="button" class="vol-b" data-d="${by}"><b aria-hidden="true">+</b><span>Pour in<small>${lit(by)}</small></span></button></div><div class="vol-note" aria-live="polite"></div>` : '');
    host.appendChild(w);
    if (!live) return { speak: () => (showLine ? lineText() : ''), ready: () => true, check: () => ({ ok: true }) };

    const sv = w.querySelector('.vol-jug'), line = w.querySelector('.vol-line'), note = w.querySelector('.vol-note');
    function paint(pourIn) {
      setWater(sv, L / max);
      if (line) line.textContent = lineText();
      w.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d; b.disabled = locked || (d > 0 ? L + d > max : L + d < 0); });
      if (pourIn && !S.reducedMotion()) { sv.classList.remove('pouring'); void sv.getBoundingClientRect(); sv.classList.add('pouring'); }
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-d]');
      if (!b || locked) return;
      const d = +b.dataset.d;
      if (L + d > max || L + d < 0) return;
      L += d; touched = true;
      let msg = d > 0 ? `You poured in ${lit(d)}.` : `You poured out ${lit(-d)}.`;
      if (L >= max) msg += ' The jug is full. It cannot hold any more.';
      else if (L === 0) msg += ' The jug is empty now.';
      note.textContent = msg;
      S.sfx('tap');
      w.classList.remove('right', 'wrong');
      paint(d > 0); ctx.changed();
      if (b.disabled) { const o = w.querySelector('[data-d]:not(:disabled)'); if (o) o.focus({ preventScroll: true }); }
    });
    // Enter on a pour button presses that button, not the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.vol-b')) ev.stopPropagation(); });
    paint();

    return {
      speak: () => (showLine ? lineText() : 'Use the buttons to pour water in or out. Then read the marks on the jug.'),
      ready: () => (marked ? touched : true),
      check() {
        if (!marked) return { ok: true };
        if (L === T) { w.classList.add('right'); return { ok: true }; }
        let msg = cfg.msg;
        if (!msg && showLine) msg = L > T ? `The jug has ${lit(L)}. That is more than ${lit(T)}, so pour some out.` : `The jug has ${lit(L)}. That is less than ${lit(T)}, so pour in some more.`;
        if (!msg) msg = `${L > T ? 'There is too much water.' : 'There is not enough water yet.'} ${label === step ? 'Read the number beside the top of the water.' : 'Count the steps between two numbers to find what each step is worth.'}`;
        w.classList.add('wrong');
        return { ok: false, msg };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() { if (marked) L = T; touched = true; note.textContent = ''; paint(); w.classList.remove('wrong'); if (marked) w.classList.add('right'); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- vol-pour: pour two containers into the same jugs (or cups) and compare ----------
     cfg: items [{ kind, name, v, fill, cup }]
            kind: bottle, glass, bowl, tub, pot, pail, tank; name as said in a sentence ('the bottle');
            v: litres (or cups); fill: how full it looks, 0 to 1; cup: 'big' for mugs.
          into ('jug', the default, or 'cups'), numbers (false: jugs with marks only), max, step, label,
          pick ('more' | 'less': marked; the answer is worked out from v), same (false: no Both the same),
          wrong { 0: '…', 1: '…', same: '…' }.
     Picture: static: true (or as a fig): the containers before pouring; poured: true shows them
     poured; arrow: true draws an arrow between two containers (a before and after).
     ctx.free: pour and fill again, nothing marked. */
  S.widget('vol-pour', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const items = cfg.items || [];
    const cups = cfg.into === 'cups', nums = cfg.numbers !== false;
    const jo = { max: cfg.max || 10, step: cfg.step || 1, label: cfg.label, numbers: nums, short: true };
    const marked = live && !free && !!cfg.pick;
    const vs = items.map((it) => it.v);
    const want = !cfg.pick ? null : vs.every((v) => v === vs[0]) ? 'same' : String(vs.indexOf(cfg.pick === 'less' ? Math.min(...vs) : Math.max(...vs)));
    const showMeas = live || !!cfg.poured;
    const fillOf = (it) => (it.fill == null ? 0.6 : it.fill);
    let poured = items.map(() => !live && !!cfg.poured), pick = null, locked = false;

    const cupsHTML = (it, on) => (on
      ? `<div class="vol-cups" role="img" aria-label="${it.v} ${cupWord(it, it.v)} of water">${Array.from({ length: it.v }, (_, k) => `<span style="--k:${k}">${it.cup === 'big' ? MUG : CUP}</span>`).join('')}</div>`
      : `<div class="vol-cups empty"><span>${cap(cupWord(it, 2))} go here</span></div>`);
    const jugAria = (it, on) => (on && nums ? `A jug with ${lit(it.v)} of water.` : on ? 'A jug with the water poured in.' : 'An empty jug.');
    const meas = (it, i) => (cups ? cupsHTML(it, poured[i]) : jugSVG(Object.assign({}, jo, { level: poured[i] ? it.v : 0 }), jugAria(it, poured[i])));
    const col = (it, i) => `<div class="vol-col">
        <div class="vol-name">${esc(cap(it.name))}</div>
        ${boxSVG(it.kind, poured[i] ? 0 : fillOf(it), cap(it.name))}
        ${live ? `<button type="button" class="vol-b vol-pb" data-pour="${i}">Pour ${esc(it.name)}</button>` : ''}
        ${showMeas ? `<div class="vol-meas">${meas(it, i)}</div>` : ''}
      </div>`;
    const cols = items.map(col);
    const w = el('div', 'vol vol-pour');
    w.innerHTML = `<div class="vol-cols${cfg.arrow ? ' arrow' : ''}" style="--n:${items.length}">${cfg.arrow && cols.length === 2 ? cols[0] + ARROW + cols[1] : cols.join('')}</div>`
      + (live ? `<div class="vol-line" aria-live="polite">${cups ? 'Tap Pour to pour each one into cups.' : 'Tap Pour to pour each one into a jug.'}</div>` : '')
      + (marked ? `<div class="vol-pick" role="group" aria-label="Choose your answer"><div class="vol-plab"></div><div class="vol-chips">${items.map((it, i) => `<button type="button" class="vol-chip" data-pick="${i}" aria-pressed="false">${esc(cap(it.name))}</button>`).join('')}${cfg.same !== false ? '<button type="button" class="vol-chip" data-pick="same" aria-pressed="false">Both the same</button>' : ''}</div></div>` : '')
      + (free ? '<button type="button" class="btn vol-again" hidden>Fill them again</button>' : '');
    host.appendChild(w);
    if (!live) return { speak: () => '', ready: () => true, check: () => ({ ok: true }) };

    const colEls = [...w.querySelectorAll('.vol-col')], line = w.querySelector('.vol-line'), plab = w.querySelector('.vol-plab'), again = w.querySelector('.vol-again');
    const question = cfg.pick === 'less' ? 'Which had less water?' : 'Which had more water?';
    /** What the jugs or cups show once both are poured. */
    const summary = (last) => (cups ? items.map((it) => `${cap(it.name)} filled ${it.v} ${cupWord(it, it.v)}.`).join(' ')
      : nums ? items.map((it) => `${cap(it.name)} had ${lit(it.v)}.`).join(' ')
        : `${last ? `You poured ${last.name} into a jug. ` : ''}Now compare the two jugs.`);
    function show(i) {
      const it = items[i], c = colEls[i];
      setWater(c.querySelector('.vol-box'), poured[i] ? 0 : fillOf(it));
      if (cups) c.querySelector('.vol-meas').innerHTML = cupsHTML(it, poured[i]);
      else {
        const j = c.querySelector('.vol-jug');
        setWater(j, poured[i] ? it.v / jo.max : 0);
        j.setAttribute('aria-label', jugAria(it, poured[i]));
      }
    }
    function paint() {
      const all = poured.every(Boolean);
      w.querySelectorAll('[data-pour]').forEach((b) => { const i = +b.dataset.pour; b.disabled = poured[i]; b.textContent = poured[i] ? 'Poured' : `Pour ${items[i].name}`; });
      if (plab) plab.textContent = all ? question : 'Pour both, then choose.';
      w.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = !all; b.setAttribute('aria-pressed', String(b.dataset.pick === pick)); });
      if (again) again.hidden = !poured.some(Boolean);
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const p = ev.target.closest('[data-pour]'), c = ev.target.closest('[data-pick]'), a = ev.target.closest('.vol-again');
      if (p) {
        const i = +p.dataset.pour, it = items[i];
        if (poured[i]) return;
        poured[i] = true; show(i);
        line.textContent = poured.every(Boolean) ? summary(it) : cups ? `You poured ${it.name} into ${cupWord(it, 2)}. It filled ${it.v} ${cupWord(it, it.v)}.` : nums ? `You poured ${it.name} into a jug. It had ${lit(it.v)} of water.` : `You poured ${it.name} into a jug.`;
        const n = w.querySelector('[data-pour]:not(:disabled)');
        if (n && n !== p) requestAnimationFrame(() => n.focus({ preventScroll: true }));
      } else if (c) {
        if (!poured.every(Boolean)) return;
        pick = c.dataset.pick;
        w.querySelectorAll('[data-pick]').forEach((b) => b.classList.remove('wrong', 'right'));
        line.textContent = pick === 'same' ? 'You chose both the same.' : `You chose ${items[+pick].name}.`;
      } else if (a) {
        poured = items.map(() => false); pick = null;
        items.forEach((_, i) => show(i));
        line.textContent = 'They are full of water again.';
      } else return;
      S.sfx('tap');
      paint(); ctx.changed();
    });
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.vol-b,.vol-chip,.vol-again')) ev.stopPropagation(); });
    paint();

    function defaultMsg(p) {
      if (p === 'same') return cups ? 'Count the cups again. Did both fill the same number?' : 'Look at the two jugs again. Is the water at the same height in both?';
      if (want === 'same') return cups ? 'Count the cups for each one. Is one really more?' : 'Look at the two jugs. Is one really higher than the other?';
      if (cups) return `Count the cups each one filled. Which filled ${cfg.pick === 'less' ? 'fewer' : 'more'} cups?`;
      return `Look at the jugs, not at how full the containers looked. Which jug has ${cfg.pick === 'less' ? 'less' : 'more'} water?`;
    }
    return {
      speak: () => `${line.textContent} ${plab ? plab.textContent : ''}`.trim(),
      ready: () => (marked ? poured.every(Boolean) && pick != null : true),
      check() {
        if (!marked) return { ok: true };
        const b = w.querySelector(`[data-pick="${pick}"]`);
        if (pick === want) { if (b) b.classList.add('right'); return { ok: true }; }
        if (b) b.classList.add('wrong');
        return { ok: false, msg: (cfg.wrong && cfg.wrong[pick]) || defaultMsg(pick) };
      },
      retry() { const b = w.querySelector('.vol-chip.wrong'); if (b) { b.classList.remove('wrong'); pick = null; } paint(); },
      reveal() {
        poured = items.map(() => true); items.forEach((_, i) => show(i));
        line.textContent = summary();
        if (marked) pick = want;
        paint();
        w.querySelectorAll('[data-pick]').forEach((b) => { b.classList.remove('wrong'); b.classList.toggle('right', b.dataset.pick === want); b.setAttribute('aria-pressed', 'false'); });
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- drawn scenes ---------- */
  const smallJug = (x, y) => `<path class="paper" d="M${x} ${y - 42}h30v38q0 4 -4 4h-22q-4 0 -4 -4z"/><path class="vol-scw" d="M${x + 1.2} ${y - 36}h27.6v32q0 2.8 -2.8 2.8h-22q-2.8 0 -2.8 -2.8z"/><path class="vol-scs" d="M${x + 1.2} ${y - 36}h27.6"/><path class="ink" d="M${x} ${y - 42}h30v38q0 4 -4 4h-22q-4 0 -4 -4z"/><path class="ink" d="M${x + 30} ${y - 34}h4a5 5 0 0 1 5 5v12a5 5 0 0 1 -5 5h-4"/>`;
  S.scene('vol-carton', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/>
      <path class="paper" d="M70 64h70v96h-70z"/><path class="fill" d="M70 64l14 -26h42l14 26z"/><rect class="fill" x="82" y="30" width="46" height="9" rx="2"/>
      <rect class="dye" x="70" y="98" width="70" height="30"/><text class="vol-st on" x="105" y="113">1 litre</text><text class="vol-st" x="105" y="81">milk</text>
      <path class="ink" d="M164 106h34M188 97l10 9-10 9"/>
      <path class="paper" d="M228 40h56v116q0 4 -4 4h-48q-4 0 -4 -4z"/>
      <path class="vol-scw" d="M229.2 136h53.6v20q0 2.8 -2.8 2.8h-48q-2.8 0 -2.8 -2.8z"/><path class="vol-scs" d="M229.2 136h53.6"/>
      ${[136, 112, 88, 64].map((y, k) => `<line class="vol-sct" x1="228" y1="${y}" x2="240" y2="${y}"/><text class="vol-st sm" x="244" y="${y}">${k + 1}</text>`).join('')}
      <path class="ink" d="M228 40h56v116q0 4 -4 4h-48q-4 0 -4 -4z"/><path class="ink" d="M284 58h8a9 9 0 0 1 9 9v42a9 9 0 0 1 -9 9h-8"/>`);
  S.scene('vol-tank', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/><line class="ground" x1="14" y1="96" x2="170" y2="96"/>
      ${[22, 72, 122].map((x) => smallJug(x, 96) + smallJug(x, 160)).join('')}
      <rect class="paper" x="196" y="78" width="128" height="82"/><rect class="vol-scw" x="197.2" y="112" width="125.6" height="46.8"/><path class="vol-scs" d="M197.2 112h125.6"/>
      <path class="dye" d="M262 136q13 -10 26 0q-13 10 -26 0z"/><path class="dye" d="M263 136l-10 -7v14z"/><circle class="dot" cx="281" cy="134" r="1.8"/>
      <rect class="ink" x="196" y="78" width="128" height="82"/>`);

  /* ---------- figures used below ---------- */
  const jug = (level, o) => Object.assign({ type: 'vol-jug', static: true, level }, o || {});
  const jugs = (list, o) => Object.assign({ type: 'vol-jug', jugs: list.map(([name, level]) => ({ name, level })) }, o || {});
  const pair = (a, b, o) => Object.assign({ type: 'vol-pour', static: true, items: [a, b] }, o || {});

  window.Studio.topic({
    id: 'm-vol', subject: 'maths', title: 'Volume of liquid',
    unit: 'Measurement',
    blurb: 'Pour to find out which container has more water, and measure it in litres. Read the marks on a jug, compare volumes and solve story sums.',
    badge: { name: 'Water pourer', glyph: 'fix' },
    lessons: [
      {
        id: 'water', title: 'How much water?', mins: 5,
        goal: 'Find out which container has more water, by pouring into the same jug or the same cups.',
        screens: [
          { type: 'widget', text: 'Here are a tall bottle and a wide bowl. Both have water in them.',
            ask: 'Pour each one into a jug. Then tap the one that had more water.',
            widget: { type: 'vol-pour', items: [{ kind: 'bottle', name: 'the bottle', v: 3, fill: 0.84 }, { kind: 'bowl', name: 'the bowl', v: 5, fill: 0.62 }], numbers: false, max: 6, pick: 'more',
              wrong: { 0: 'The bottle looked fuller. Now look at the jugs. In which jug is the water higher?' } },
            hint: 'After you pour, look at the two jugs. In which jug is the water higher?',
            why: 'The jugs are the same, and the bowl’s water came up higher. So the bowl had more water. The bottle only looked fuller because it is tall and thin.' },
          { type: 'say', title: 'Volume',
            text: `The amount of water in a container is its ${term('volume')}. To compare volumes, pour them into containers that are the same.`,
            fig: pair({ kind: 'bottle', name: 'the bottle', v: 3 }, { kind: 'bowl', name: 'the bowl', v: 5 }, { poured: true, numbers: false, max: 6 }) },
          { type: 'choice', text: 'Mei has a glass of water. Ravi has a pot of water.',
            fig: pair({ kind: 'glass', name: 'Mei’s glass', fill: 0.88 }, { kind: 'pot', name: 'Ravi’s pot', fill: 0.42 }),
            ask: 'Who has more water?',
            options: ['Mei, because her water is higher', 'Ravi, because his pot is wider', 'We cannot tell until we pour them into the same jug'], answer: 2,
            wrong: { 0: 'High water in a thin glass can still be only a little water. Is it high because there is a lot, or because the glass is thin?', 1: 'A wide pot can still have only a little water in it. Can you be sure just by looking?' },
            hint: 'Think about the bottle and the bowl. Did the higher water turn out to be more?',
            why: 'A glass and a pot are different shapes, so looking is not enough. Pour both into the same jug, then compare.' },
          { type: 'widget', text: 'There is no jug here. We can use cups that are all the same size.',
            ask: 'Pour each one into cups. Then tap the one that had less water.',
            widget: { type: 'vol-pour', into: 'cups', items: [{ kind: 'pail', name: 'the pail', v: 6, fill: 0.55 }, { kind: 'pot', name: 'the pot', v: 4, fill: 0.82 }], pick: 'less',
              wrong: { 0: 'The pail looked less full. Count the cups each one filled. Which filled fewer?' } },
            hint: 'Count the cups each one filled.',
            why: 'The pot filled 4 cups and the pail filled 6 cups. 4 cups is less than 6 cups, so the pot had less water.' },
          { type: 'number',
            fig: pair({ kind: 'pail', name: 'the pail', v: 6 }, { kind: 'pot', name: 'the pot', v: 4 }, { poured: true, into: 'cups' }),
            ask: 'How many more cups of water did the pail fill than the pot?', answer: 2, unit: 'cups',
            wrong: { 10: 'That is both together. How many more means find the difference.', 6: 'That is how many cups the pail filled. Compare it with the pot’s cups.', 4: 'That is how many cups the pot filled. Compare it with the pail’s cups.' },
            hint: 'Count each set of cups. Then take the smaller number from the bigger one.',
            why: 'The pail filled 6 cups and the pot filled 4 cups. 6 − 4 = 2, so the pail had 2 more cups of water.' },
          { type: 'choice', text: 'Siti pours all the water from the glass into a wide tub. None is spilt.',
            fig: pair({ kind: 'glass', name: 'Before', fill: 0.86 }, { kind: 'tub', name: 'After', fill: 0.3 }, { arrow: true }),
            ask: 'Is there more water, less water or the same amount now?',
            options: ['Less water, because it is lower now', 'More water, because the tub is bigger', 'The same amount of water'], answer: 2,
            wrong: { 0: 'The water looks lower because the tub is wide. Did any water go away?', 1: 'A bigger tub does not make more water. Was any water added?' },
            hint: 'Was any water added or taken away?',
            why: 'No water was added or taken away, so the volume stays the same. It only looks lower because the tub is wide.' },
          { type: 'choice', text: 'Three bottles were each poured into jugs that are the same.',
            fig: jugs([['Bottle A', 3], ['Bottle B', 5], ['Bottle C', 2]], { numbers: false, max: 6 }),
            ask: 'Which bottle had the most water?', options: ['Bottle A', 'Bottle B', 'Bottle C'], answer: 1, keep: true, cols: true,
            wrong: { 0: 'Bottle A’s jug has some water. Look along the row: is there a jug with higher water?', 2: 'Bottle C’s jug has the lowest water. That shows the least, not the most.' },
            hint: 'The jugs are all the same. Find the jug where the water is highest.',
            why: 'The jugs are the same, so the highest water shows the most. Bottle B had the most water.' },
          { type: 'widget', text: 'Now a tall glass and a wide tub.',
            ask: 'Pour each one into a jug. Which had more water?',
            widget: { type: 'vol-pour', items: [{ kind: 'glass', name: 'the glass', v: 4, fill: 0.9 }, { kind: 'tub', name: 'the tub', v: 4, fill: 0.5 }], numbers: false, max: 6, pick: 'more' },
            hint: 'After you pour, look at the two jugs side by side.',
            why: 'The water reached the same mark in both jugs. The glass and the tub had the same volume of water, even though they looked different.' },
        ],
        takeaways: ['Volume is how much water a container has in it.', 'To compare volumes, pour them into the same jug or into cups that are the same.', 'Higher water does not always mean more water.'],
        say: { prompt: 'In your own words: how can you find out which of two bottles has more water?', ref: 'Pour each bottle into the same kind of jug, or into cups that are the same size. The one that fills more has more water.' },
      },
      {
        id: 'litres', title: 'Litres', mins: 5,
        goal: 'Measure volume in litres, and read a jug where every mark has a number.',
        screens: [
          { type: 'widget', text: 'This jug has marks on its side. Each press pours in 1 litre of water.',
            ask: 'Fill the jug to 3 litres.',
            widget: { type: 'vol-jug', max: 5, step: 1, label: 1, target: 3 },
            hint: 'Press Pour in, and watch the words under the jug.',
            why: 'Each press pours in 1 litre. After 3 presses the water is at the 3 mark: 3 litres.' },
          { type: 'say', title: 'Litres',
            text: [`We measure volume in ${term('litres')}. A big carton of milk holds 1 litre.`, 'Litres can be written as a curly ℓ, like this: 4ℓ.'],
            fig: { type: 'pic', scene: 'vol-carton', alt: 'A carton of milk that holds 1 litre, and a jug with 1 litre of water in it.' } },
          { type: 'choice', fig: jug(2, { max: 5, label: 1 }),
            ask: 'How much water is in this jug?', options: ['2 litres', '3 litres', '5 litres'], answer: 0, cols: true,
            wrong: { 1: 'Did you count the bottom of the jug as a mark? The bottom is 0. Count up the marks from there.', 2: '5 litres is the top mark. Look at where the water stops.' },
            hint: 'Find the top of the water. Which number is beside it?',
            why: 'The top of the water is level with the 2 mark, so the jug has 2 litres of water.' },
          { type: 'widget', text: 'This time the jug will not tell you how much. Read the marks yourself.',
            ask: 'Fill the jug to 4 litres.',
            widget: { type: 'vol-jug', max: 5, step: 1, label: 1, target: 4, hideLine: true },
            hint: 'Look at the numbers beside the marks. Stop when the water reaches the right one.',
            why: 'The water is level with the 4 mark, so the jug has 4 litres.' },
          { type: 'number', text: 'Ben fills a fish tank. He pours in all of these 1 litre jugs of water.',
            fig: { type: 'pic', scene: 'vol-tank', alt: 'Small jugs full of water, on a shelf and on the floor, next to a fish tank.' },
            ask: 'How many litres of water does he pour in?', answer: 6, unit: 'litres',
            wrong: { 1: 'That is one jug. Count all the jugs he pours in.', 3: 'Count the jugs on the shelf and the jugs on the floor.' },
            hint: 'Each full jug is 1 litre. Count the jugs.',
            why: 'There are 6 jugs, and each holds 1 litre. 6 jugs of 1 litre make 6 litres.' },
          { type: 'choice', ask: 'Which of these can hold more than 1 litre of water?', options: ['A bathtub', 'A cup', 'A spoon'], answer: 0,
            wrong: { 1: 'A cup holds much less than a big carton of milk.', 2: 'A spoon holds only a tiny bit of water.' },
            hint: 'Think of a big carton of milk. Which one holds more than that?',
            why: 'A bathtub holds a lot of water, far more than a big carton of milk.' },
          { type: 'choice', ask: 'Which is the short way to write 6 litres?', options: ['6 cm', '6ℓ', '6 kg'], answer: 1, cols: true, big: true,
            wrong: { 0: 'cm is short for centimetres. We use it for length, like how long a pencil is.', 2: 'kg is short for kilograms. We use it for mass, like how heavy a bag of rice is.' },
            hint: 'Which sign stands for litres?',
            why: 'ℓ is short for litres, so 6 litres is written 6ℓ.' },
          { type: 'number', text: 'Raj pours these two jugs of water into a pot.',
            fig: jugs([['Jug A', 3], ['Jug B', 2]], { max: 5, label: 1 }),
            ask: 'How many litres of water are in the pot now?', answer: 5, unit: 'litres',
            wrong: { 1: 'That is the difference. Both jugs go into the pot, so put them together.', 3: 'That is only Jug A. Jug B goes into the pot too.', 2: 'That is only Jug B. Jug A goes into the pot too.' },
            hint: 'Read each jug. Then put the two amounts together.',
            why: 'Jug A has 3 litres and Jug B has 2 litres. 3 + 2 = 5, so the pot has 5 litres.' },
        ],
        takeaways: ['We measure volume in litres.', 'A big carton of milk holds 1 litre.', 'Litres can be written ℓ for short: 4 litres is 4ℓ.'],
        say: { prompt: 'In your own words: how do you read how much water is in a jug?', ref: 'Look at the top of the water. Read the number at that mark. That is how many litres there are.' },
      },
      {
        id: 'read', title: 'Reading the jug', mins: 5,
        goal: 'Read a jug that shows only some numbers, by counting the steps between them.',
        screens: [
          { type: 'choice', text: 'This jug only has numbers at 5 and 10.', fig: jug(0, { max: 10, label: 5 }),
            ask: 'Count the steps from the bottom up to the 5. What is each step worth?', options: ['1 litre', '2 litres', '5 litres'], answer: 0, cols: true,
            wrong: { 1: 'Count the steps again, one at a time, from the bottom up to the 5.', 2: '5 is the number at that mark. How many steps does it take to get there?' },
            hint: 'Count the gaps between the marks, from the bottom up to the 5.',
            why: 'There are 5 steps from 0 to 5. 5 litres in 5 steps means each step is 1 litre.' },
          { type: 'say', title: 'Count the steps first',
            text: `Some jugs do not show every number. First count the ${term('steps')} between two numbers. Then you know what each step is worth.`,
            fig: jug(0, { max: 10, label: 5, steps: [5, 10] }) },
          { type: 'choice', fig: jug(7, { max: 10, label: 5 }),
            ask: 'How much water is in this jug?', options: ['7 litres', '6 litres', '2 litres'], answer: 0, cols: true,
            wrong: { 1: 'Did you count the 5 mark as one of the steps? Start at 5, then count each step above it.', 2: 'That counts only the steps above the 5. Start from 5 and count on.' },
            hint: 'Start at the 5. Count on 1 litre for each step, up to the top of the water.',
            why: 'The water is 2 steps above the 5. Count on: 6, 7. The jug has 7 litres.' },
          { type: 'widget', ask: 'Fill the jug to 8 litres.',
            widget: { type: 'vol-jug', max: 10, step: 1, label: 5, target: 8, hideLine: true },
            hint: 'Find the 5 first. How many steps above it is 8?',
            why: '8 is 3 steps above the 5: 6, 7, 8.' },
          { type: 'choice', text: 'Here is a bigger jug. It has numbers at 10 and 20.', fig: jug(0, { max: 20, step: 2, label: 10 }),
            ask: 'Count the steps from the bottom up to the 10. What is each step worth?', options: ['2 litres', '1 litre', '10 litres'], answer: 0, cols: true,
            wrong: { 1: 'If each step were 1 litre, it would take 10 steps to reach 10. Count the steps.', 2: '10 is the number at that mark. How many steps does it take to get there?' },
            hint: 'There are fewer than 10 steps from the bottom to the 10. Count them.',
            why: 'There are 5 steps from 0 to 10. Count in twos: 2, 4, 6, 8, 10. Each step is 2 litres.' },
          { type: 'number', fig: jug(14, { max: 20, step: 2, label: 10 }),
            ask: 'How many litres of water are in this jug?', answer: 14, unit: 'litres',
            wrong: { 12: 'From 10, you counted 1 litre for each step. Each step here is 2 litres.', 2: 'That counts only the steps above 10. Start at 10 and count on.', 4: 'That counts only the litres above 10. Start at 10 and count on.' },
            hint: 'Start at 10. Count on 2 litres for each step.',
            why: 'The water is 2 steps above 10. Count on in twos: 12, 14. The jug has 14 litres.' },
          { type: 'widget', text: 'This jug pours 2 litres with each press.', ask: 'Fill the jug to 16 litres.',
            widget: { type: 'vol-jug', max: 20, step: 2, label: 10, target: 16, hideLine: true },
            hint: 'Find the 10. Count on in twos, one step at a time.',
            why: '16 is 3 steps above 10: 12, 14, 16.' },
          { type: 'choice', text: 'Jug A and Jug B have different marks.',
            fig: { type: 'vol-jug', jugs: [{ name: 'Jug A', level: 6, max: 10, step: 1, label: 5 }, { name: 'Jug B', level: 6, max: 20, step: 2, label: 10 }] },
            ask: 'Which jug has more water?', options: ['Jug A', 'Jug B', 'Both have the same amount'], answer: 2, keep: true,
            wrong: { 0: 'Jug A’s water looks higher. But read each jug’s numbers. How many litres does each one have?', 1: 'Jug B’s marks go up in twos. Read how many litres each jug has.' },
            hint: 'Count the steps on each jug first. Then read how many litres each one has.',
            why: 'Jug A has 6 litres. Jug B goes up in twos: 2, 4, 6, so it has 6 litres too. Both have the same amount.' },
        ],
        takeaways: ['Some jugs do not show every number.', 'Count the steps between two numbers first, to find what each step is worth.', 'Then count on from a number to the top of the water.'],
        say: { prompt: 'In your own words: a jug shows only 10 and 20. How do you read it?', ref: 'Count the steps between 10 and 20 to find what each step is worth. Then count on from 10 up to the top of the water.' },
      },
      {
        id: 'compare', title: 'Comparing and story sums', mins: 5,
        goal: 'Compare volumes in litres, and solve story sums about litres with bar models.',
        screens: [
          { type: 'choice', fig: jugs([['Jug A', 6], ['Jug B', 9], ['Jug C', 4]], { max: 10, label: 2 }),
            ask: 'Which jug has the most water?', options: ['Jug A', 'Jug B', 'Jug C'], answer: 1, keep: true, cols: true,
            wrong: { 0: 'Jug A has 6 litres. Is there a jug with more?', 2: 'Jug C has the least water. Look for the most.' },
            hint: 'Read each jug. Which number is the biggest?',
            why: 'Jug A has 6 litres, Jug B has 9 litres and Jug C has 4 litres. 9 is the biggest, so Jug B has the most.' },
          { type: 'say', title: 'Most and least',
            text: `Read each volume in litres, then compare the numbers. The biggest number is the ${term('most')} water. The smallest is the ${term('least')}.`,
            fig: jugs([['Jug A', 6], ['Jug B', 9], ['Jug C', 4]], { max: 10, label: 2 }) },
          { type: 'order', row: true, fig: jugs([['Jug A', 7], ['Jug B', 3], ['Jug C', 10]], { max: 10, label: 2 }),
            ask: 'Put the jugs in order, from the least water to the most.', items: ['Jug B', 'Jug A', 'Jug C'],
            hint: 'Read each jug first. Start with the smallest number.',
            why: 'Jug B has 3 litres, Jug A has 7 litres and Jug C has 10 litres. In order: 3, 7, 10.' },
          { type: 'widget', text: 'The bottle looks full. The tub does not.',
            ask: 'Pour each one into a jug. Which had less water?',
            widget: { type: 'vol-pour', items: [{ kind: 'bottle', name: 'the bottle', v: 4, fill: 0.9 }, { kind: 'tub', name: 'the tub', v: 7, fill: 0.42 }], max: 10, label: 2, pick: 'less',
              wrong: { 1: 'The tub looked less full. Read the litres in each jug after pouring. Which is the smaller number?' } },
            hint: 'Read the litres in each jug after you pour.',
            why: 'The bottle had 4 litres and the tub had 7 litres. 4 is less than 7, so the bottle had less, even though it looked full.' },
          { type: 'number', text: 'A pail has 6 litres of water. Dad pours in 3 more litres.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 6, w: 6, label: 'in the pail' }, { v: 3, w: 3, label: 'poured in' }], total: '?' },
            ask: 'How many litres of water are in the pail now?', answer: 9, unit: 'litres',
            wrong: { 3: 'Dad pours water in, so there is more water now, not less.', 6: 'That is the water before Dad pours. Add the water he pours in.' },
            hint: 'Water is added. Put the two parts together.',
            why: '6 + 3 = 9. There are 9 litres of water in the pail now.' },
          { type: 'number', text: 'A fish tank holds 15 litres of water. A pail holds 9 litres.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Tank', v: 15, w: 15 }, { name: 'Pail', v: 9, w: 9 }], diff: '?' },
            ask: 'How many more litres does the tank hold than the pail?', answer: 6, unit: 'litres',
            wrong: { 24: 'That is both together. How many more means find the difference.' },
            hint: 'Take the smaller volume away from the bigger one.',
            why: '15 − 9 = 6. The tank holds 6 litres more than the pail.' },
          { type: 'number', text: 'A pot can hold 8 litres of water when it is full. It has 5 litres in it now.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 5, w: 5, label: 'water now' }, { v: '?', w: 3, label: 'more' }], total: 8 },
            ask: 'How many more litres of water can the pot hold?', answer: 3, unit: 'litres',
            wrong: { 13: 'That adds them. The pot can hold only 8 litres in all.', 8: 'That is how much the full pot holds. Some water is in it already.' },
            hint: 'The full pot is the whole bar. Take away the water already in it.',
            why: '8 − 5 = 3. The pot can hold 3 more litres of water.' },
          { type: 'number', text: 'Mum had 12 litres of water. She used 4 litres to cook and 3 litres to wash the floor.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: 4, w: 4, label: 'cook' }, { v: 3, w: 3, label: 'floor' }, { v: '?', w: 5, label: 'left' }], total: 12 },
            ask: 'How many litres of water are left?', answer: 5, unit: 'litres',
            wrong: { 8: 'That only takes away the water for cooking. She used water for the floor too.', 9: 'That only takes away the water for the floor. She used water for cooking too.', 19: 'Water was used, so there is less left, not more.', 7: 'That is how much she used. The question asks how much is left.' },
            hint: 'First find how much water she used in all.',
            hint2: '4 + 3 = 7. Now work out 12 − 7.',
            why: 'She used 4 + 3 = 7 litres. 12 − 7 = 5, so 5 litres are left.' },
          { type: 'choice', text: 'Jar A has 7 litres of juice. Jar B has 3 litres less than Jar A.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Jar A', v: 7, w: 7 }, { name: 'Jar B', v: '?', w: 4 }], diff: 3 },
            ask: 'How many litres of juice does Jar B have?', options: ['4 litres', '10 litres', '3 litres'], answer: 0, cols: true,
            wrong: { 1: 'Jar B has less than Jar A, so its number must be smaller than 7.', 2: '3 litres is how much less Jar B has. Start with Jar A’s 7 litres.' },
            hint: 'Less means take away. Start with Jar A’s 7 litres.',
            why: 'Jar B has less, so take away: 7 − 3 = 4. Jar B has 4 litres of juice.' },
        ],
        takeaways: ['To compare volumes, read each one in litres, then compare the numbers.', 'In a story sum, add when water is put in, and take away when water is used.', 'To find how many more, take the smaller volume from the bigger one.'],
        say: { prompt: 'In your own words: how do you find how many more litres one tank holds than another?', ref: 'Take the smaller number of litres away from the bigger number. The answer is how many more litres.' },
      },
    ],
    keyIdeas: [
      { id: 'volume', text: '<b>Volume</b> is how much water, or any other liquid, a container has in it.', say: 'What is volume?' },
      { id: 'same', text: 'To <b>compare</b> volumes, pour them into containers that are the same, like the same kind of jug or the same cups.', say: 'How can you find out which of two bottles has more water?',
        fig: pair({ kind: 'bottle', name: 'the bottle', v: 3 }, { kind: 'bowl', name: 'the bowl', v: 5 }, { poured: true, numbers: false, max: 6 }) },
      { id: 'look', text: 'Higher water does <b>not</b> always mean more water. A tall, thin bottle can look full with only a little water in it.', say: 'Does higher water always mean more water? Why not?' },
      { id: 'litre', text: 'We measure volume in <b>litres</b>. A big carton of milk holds 1 litre. 4 litres can be written 4ℓ.', say: 'What do we measure volume in?' },
      { id: 'steps', text: 'To read a jug, <b>count the steps</b> between two numbers first. Then count on to the top of the water.', say: 'How do you read a jug that does not show every number?',
        fig: jug(14, { max: 20, step: 2, label: 10, steps: [10, 20] }) },
      { id: 'story', text: 'In a story sum, <b>add</b> when water is poured in, and <b>take away</b> when water is used or poured out.', say: 'A tank has 10 litres and 3 litres are used. How do you find what is left?' },
    ],
    glossary: [
      { term: 'volume', def: 'How much water, or any other liquid, a container has in it.' },
      { term: 'litre, ℓ', def: 'A unit for measuring volume. A big carton of milk holds 1 litre. 4 litres is written 4ℓ for short.' },
      { term: 'measuring jug', def: 'A jug with marks and numbers on its side, to measure how much liquid is in it.' },
      { term: 'step', def: 'The gap from one mark to the next on a jug. Count the steps between two numbers to find what each step is worth.' },
      { term: 'most, least', def: 'The most is the biggest amount. The least is the smallest amount.' },
      { term: 'container', def: 'Something that holds things, like a bottle, a cup, a pot or a pail.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'water', text: 'Ali has a tall bottle of water. Mei has a wide tub of water.',
        fig: pair({ kind: 'bottle', name: 'Ali’s bottle', fill: 0.86 }, { kind: 'tub', name: 'Mei’s tub', fill: 0.4 }),
        ask: 'Who has more water?', options: ['Ali, because his water is higher', 'Mei, because her tub is wider', 'We cannot tell until we pour them into the same jug'], answer: 2,
        why: 'Different shapes can fool your eyes. Pour both into the same jug, then compare.' },
      { type: 'choice', lesson: 'water', text: 'Tom pours all the water from a wide bowl into a tall glass. None is spilt.',
        fig: pair({ kind: 'bowl', name: 'Before', fill: 0.5 }, { kind: 'glass', name: 'After', fill: 0.8 }, { arrow: true }),
        ask: 'The water looks higher now. Is there more water?', options: ['Yes, because the water is higher', 'No, it is the same amount of water', 'No, there is less, because the glass is thin'], answer: 1,
        why: 'No water was added or taken away, so the volume is the same. It looks higher because the glass is thin.' },
      { type: 'choice', lesson: 'litres', ask: 'Which is the short way to write 9 litres?', options: ['9 kg', '9ℓ', '9 cm'], answer: 1, cols: true, big: true,
        why: 'ℓ is short for litres, so 9 litres is written 9ℓ.' },
      { type: 'number', lesson: 'litres', fig: jug(4, { max: 5, label: 1 }), ask: 'How many litres of water are in this jug?', answer: 4, unit: 'litres',
        why: 'The top of the water is level with the 4 mark: 4 litres.' },
      { type: 'number', lesson: 'read', fig: jug(9, { max: 10, label: 5 }), ask: 'How many litres of water are in this jug?', answer: 9, unit: 'litres',
        why: 'Each step is 1 litre. The water is 4 steps above the 5: 6, 7, 8, 9.' },
      { type: 'number', lesson: 'read', fig: jug(8, { max: 20, step: 2, label: 10 }), ask: 'How many litres of water are in this jug?', answer: 8, unit: 'litres',
        why: 'There are 5 steps from 0 to 10, so each step is 2 litres. Count in twos: 2, 4, 6, 8.' },
      { type: 'choice', lesson: 'compare', fig: jugs([['Jug A', 5], ['Jug B', 2], ['Jug C', 8]], { max: 10, label: 2 }),
        ask: 'Which jug has the least water?', options: ['Jug A', 'Jug B', 'Jug C'], answer: 1, keep: true, cols: true,
        why: 'Jug A has 5 litres, Jug B has 2 litres and Jug C has 8 litres. 2 is the smallest, so Jug B has the least.' },
      { type: 'number', lesson: 'compare', text: 'A tank has 18 litres of water. Dad uses 7 litres to wash the car.', ask: 'How many litres of water are left in the tank?', answer: 11, unit: 'litres',
        why: 'Water is used, so take away: 18 − 7 = 11. There are 11 litres left.' },
    ],
    explain: [
      { q: 'Ali says his tall glass has more water than Mei’s wide bowl, because his water is higher. Is he right? Tell me why.',
        points: ['We cannot tell just by looking at how high the water is.', 'A tall, thin glass can look full with only a little water.', 'Pour both into the same jug, or into cups of the same size, and compare.'],
        model: 'We cannot tell if Ali is right. Higher water does not always mean more water, because his glass is thin and Mei’s bowl is wide. To find out, pour both into the same kind of jug and see which one has more.' },
      { q: 'A jug has numbers only at 10 and 20, with 5 steps between them. Ravi says each step is 1 litre. Is he right? Tell me why.',
        points: ['No, each step is 2 litres.', 'From 10 to 20 is 10 litres, but there are only 5 steps.', 'Counting in twos, 5 steps make 10: 12, 14, 16, 18, 20.'],
        model: 'Ravi is not right. From 10 to 20 there are 10 litres but only 5 steps. Counting in twos, 12, 14, 16, 18, 20 is 5 steps, so each step is 2 litres.' },
    ],
    simulate: [
      { title: 'Fill the jug', intro: 'Pour water in and out, 1 litre at a time. The words tell you how much is in the jug.',
        widget: { type: 'vol-jug', max: 10, step: 1, label: 2, level: 0 },
        prompts: ['Fill the jug to 7 litres. How many times did you pour?', 'Fill the jug to the top. How many litres does it hold when it is full?', 'Start at 10 litres and pour out 4 litres. How much is left?'] },
      { title: 'Pour and compare', intro: 'Pour the bottle and the bowl into jugs that are the same. Then fill them again.',
        widget: { type: 'vol-pour', items: [{ kind: 'bottle', name: 'the bottle', v: 4, fill: 0.86 }, { kind: 'bowl', name: 'the bowl', v: 6, fill: 0.58 }], max: 10, label: 2 },
        prompts: ['Before you pour: which one looks as if it has more water?', 'Pour both. Which one really had more?', 'How many more litres did it have?'] },
      { title: 'Read the jug', intro: 'Count the steps between two numbers first. Then read the water.',
        screens: [
          { type: 'number', fig: jug(3, { max: 5, label: 1 }), ask: 'How many litres of water are in the jug?', answer: 3, unit: 'litres',
            hint: 'Read the number beside the top of the water.', why: 'The water is at the 3 mark: 3 litres.' },
          { type: 'number', fig: jug(4, { max: 10, label: 5 }), ask: 'How many litres of water are in the jug?', answer: 4, unit: 'litres',
            hint: 'Each step is 1 litre. Count up from the bottom.', why: 'The water is 1 step below the 5, so it is 4 litres.' },
          { type: 'number', fig: jug(9, { max: 10, label: 2 }), ask: 'How many litres of water are in the jug?', answer: 9, unit: 'litres',
            hint: 'Find the 8. How many steps above it is the water?', why: 'Each step is 1 litre. The water is 1 step above the 8: 9 litres.' },
          { type: 'number', fig: jug(18, { max: 20, step: 2, label: 10 }), ask: 'How many litres of water are in the jug?', answer: 18, unit: 'litres',
            hint: 'Each step is 2 litres. Count on from 10.', why: 'Count on in twos from 10: 12, 14, 16, 18.' },
          { type: 'number', fig: jug(6, { max: 20, step: 2, label: 10 }), ask: 'How many litres of water are in the jug?', answer: 6, unit: 'litres',
            hint: 'Each step is 2 litres. Count up from the bottom in twos.', why: 'Count in twos: 2, 4, 6. The jug has 6 litres.' },
        ] },
    ],
  });
})();
