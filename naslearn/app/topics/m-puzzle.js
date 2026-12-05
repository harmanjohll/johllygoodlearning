/* NasLearn · Maths · Maths puzzles (Primary 2, problem solving)
   The problem solving habits of P2 Mathematics, one lesson each: draw it (or act
   it out), look for a pattern, make a list, and guess and check. Every puzzle is
   fully stated and has one answer, with numbers to 100 and only P2 operations.
   m-story teaches bar models and m-pattern teaches number patterns and their
   rules; this topic does not repeat them.
   Widgets of its own, registered here:
     puzqueue  a queue: add children in front of and behind one child (act it out)
     puzlegs   animals with no legs: tap each one to draw its legs
     puzgrow   a growing pattern (squares, dots, tables and chairs, sticks): the
               figures, a table of numbers, and building the next figure
     puzlist   a list builder: ways to pay with coins, or outfits; the ways found
               so far, and a button that puts the list in order
     puzguess  a guess table: try a guess, and see it checked against both facts
   Colours come only from the theme tokens. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  S.css('m-puzzle', `
.puz{display:grid;gap:12px;justify-items:center;width:100%}
.puz-svg{max-width:400px}
.pic-svg .puz-t{font:700 13px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .puz-t.q{fill:var(--shu);font-size:16px}
.pic-svg .puz-t.nm{fill:var(--ink);font-size:14px}
.pic-svg .puz-me .fill{fill:var(--subj)}
.pic-svg .puz-sq{fill:var(--soft);stroke:var(--subj);stroke-width:1.6}
.pic-svg .puz-dot{fill:var(--subj)}
.pic-svg .puz-tbl{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.pic-svg .puz-ch{fill:var(--kin)}
.pic-svg .puz-st{stroke:var(--kin);stroke-width:4.5;stroke-linecap:round}
.pic-svg .puz-eye{fill:var(--paper)}
.pic-svg .puz-new{animation:puzIn .3s ease-out both}
@keyframes puzIn{from{opacity:0}}
.puz-ends{display:flex;justify-content:space-between;width:100%;max-width:400px;font:700 14px var(--text);color:var(--ink3);margin-bottom:-10px}
.puz-line{font:700 19px/1.4 var(--text);text-align:center;max-width:34ch}
.puz-line:empty{display:none}
.puz-facts{font:700 15.5px/1.4 var(--text);color:var(--ink2);text-align:center;max-width:36ch}
.puz-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px;width:100%;max-width:340px}
.puz-col{display:grid;justify-items:center;gap:4px}
.puz-col>span{font:700 15px/1.25 var(--text);color:var(--ink2);text-align:center}
.puz-col .nw-ctl,.puz-crow .nw-ctl{flex-wrap:nowrap;gap:6px}
.puz-num{font:700 24px var(--text);min-width:34px;text-align:center;font-variant-numeric:tabular-nums}
.puz-num.wide{min-width:54px}
.puz-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.puz-btn{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.puz-btn.quiet{border-color:var(--line2)}
.puz-btn:active{transform:scale(.96)}
.puz-btn:disabled{opacity:.35;pointer-events:none}
.puz.lock .puz-btn,.puz.lock .nw-step,.puz.lock button.puz-ani,.puz.lock .puz-wear button{pointer-events:none}
.puz-zoo{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.puz-ani{appearance:none;display:grid;justify-items:center;width:58px;padding:4px 2px 6px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);font:700 13px/1.2 var(--text);color:var(--ink2);cursor:pointer;touch-action:manipulation}
span.puz-ani{border-color:transparent;background:transparent;cursor:default}
.puz-ani svg{width:52px;height:52px}
button.puz-ani.on{border-color:var(--subj);background:var(--soft)}
button.puz-ani:active{transform:scale(.95)}
.puz-zoo.sm{gap:2px;min-height:58px}
.puz-zoo.sm .puz-ani{width:48px;padding:0}
.puz-zoo.sm .puz-ani svg{width:44px;height:44px}
.puz-coins{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;min-height:46px}
.puz-tray{width:100%;max-width:300px;padding:6px;border:1.5px dashed var(--line2);border-radius:12px;min-height:60px}
.puz-tray:empty::before{content:"No coins yet";color:var(--ink3);font-size:15px}
.puz-nb{white-space:nowrap}
.puz-coin{display:inline-grid;place-items:center;flex:none;width:42px;height:42px;border-radius:50%;border:2px solid var(--ink3);background:var(--paper);font:700 13px/1 var(--text);color:var(--ink);font-variant-numeric:tabular-nums}
.puz-coin.c5{width:36px;height:36px;font-size:12px}
.puz-coin.c20{width:46px;height:46px}
.puz-crows{display:grid;gap:6px;width:100%;max-width:300px}
.puz-crow{display:flex;align-items:center;justify-content:space-between;gap:10px}
.puz-crow>span{font:700 16px var(--text);color:var(--ink2)}
.puz-list{width:100%;max-width:380px;border:1.5px solid var(--line2);border-radius:12px;padding:10px 12px;background:var(--paper)}
.puz-lh{font:700 15px var(--text);color:var(--ink2);margin-bottom:6px}
.puz-list ol{margin:0;padding:0;list-style:none;display:grid;gap:4px}
.puz-list li{display:flex;align-items:center;gap:8px;min-height:44px;padding:3px 6px;border:1.5px solid transparent;border-radius:9px;font:700 15.5px/1.3 var(--text)}
.puz-list li>b{font:700 14px var(--text);color:var(--ink3);min-width:18px;flex:none}
.puz-list li .puz-coins{justify-content:flex-start;gap:4px;min-height:0}
.puz-list li .puz-coin{width:34px;height:34px;font-size:12px}
.puz-list li.gap{border:2px dashed var(--shu)}
.puz-list li.dup{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.puz-list li.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.puz-list li.none{color:var(--ink3);font-weight:400}
.puz-q{color:var(--shu);font:700 20px var(--text)}
.puz-lab{font:700 15px var(--text);color:var(--ink2);margin-bottom:-6px}
.puz-wear{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.puz-wear button{appearance:none;display:grid;justify-items:center;gap:2px;width:100px;min-height:78px;padding:6px 4px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);font:700 14px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.puz-wear button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj)}
.puz-ico{width:40px;height:34px;flex:none}
.puz-ico .puz-cl{stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.puz-pair{display:flex;align-items:center;gap:0;flex:none}
.puz-pair .puz-ico{width:30px;height:26px}
.puz-tab{width:100%;max-width:360px;border-collapse:collapse;font:700 16px var(--text);font-variant-numeric:tabular-nums}
.puz-tab th{font:700 13.5px/1.25 var(--text);color:var(--ink2);padding:4px 3px;border-bottom:1.5px solid var(--line2);text-align:center;vertical-align:bottom}
.puz-tab td{padding:8px 3px;text-align:center;border-bottom:1px solid var(--line)}
.puz-tab tr.win td{background:color-mix(in srgb,var(--ok) 13%,var(--paper))}
.puz-tab tr.new td{animation:puzIn .3s ease-out both}
.puz-tab .puz-yes{color:var(--ok)}
.puz-tab .puz-no{color:var(--shu)}
.puz-ntab{table-layout:fixed}
.puz-ntab th{text-align:left;vertical-align:middle;padding-right:8px;width:76px}
.puz-ntab td{border-left:1px solid var(--line)}
.puz-empty{font-size:15.5px;color:var(--ink3);text-align:center}
@media (prefers-reduced-motion: reduce){.pic-svg .puz-new,.puz-tab tr.new td{animation:none}}
`);

  /* ---------- helpers ---------- */
  const plural = (n, one, many) => (n === 1 ? one : many);
  const ord = (n) => { const t = n % 100; return n + (t >= 11 && t <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'); };
  const andList = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
  const motion = () => !S.reducedMotion();
  const YES = '<span class="puz-yes" aria-label="true">✓</span>', NO = '<span class="puz-no" aria-label="not true">✗</span>';
  const stepper = (key, label, aria, wide) => `<div class="puz-col"><span>${label}</span><div class="nw-ctl"><button class="nw-step" type="button" data-k="${key}" data-d="-1" aria-label="${aria}: one fewer">−</button><b class="puz-num${wide ? ' wide' : ''}" data-v="${key}"></b><button class="nw-step" type="button" data-k="${key}" data-d="1" aria-label="${aria}: one more">+</button></div></div>`;
  const live = (cfg, ctx) => !cfg.static && (!!ctx.free || !ctx.figure);
  /** A sum such as 4 + 4 + 2 = 10, kept on one line when it is short enough to fit. */
  const sumHtml = (terms, result) => { const t = `${terms.join(' + ')} = ${result}`; return terms.length <= 4 ? `<span class="puz-nb">${t}</span>` : t; };

  /* ---------- animals, drawn small (used by puzlegs and puzguess) ---------- */
  const ANI = {
    chicken: { one: 'chicken', many: 'chickens', legs: 2 },
    cat: { one: 'cat', many: 'cats', legs: 4 },
    bird: { one: 'bird', many: 'birds', legs: 2 },
  };
  function aniSvg(kind, legs, fresh) {
    let body, lg;
    if (kind === 'chicken') {
      body = '<path class="fill" d="M15 27l-8-9 2 13z"/><ellipse class="paper" cx="29" cy="33" rx="16" ry="12"/><path class="shu" d="M39 14q2-6 4-1q3-5 5 1z"/><circle class="paper" cx="44" cy="20" r="7"/><path class="kin" d="M50 18l7 3-7 3z"/><circle class="dot" cx="45" cy="19" r="1.4"/><path class="ink" d="M22 32q6 7 13 0"/>';
      lg = 'M25 45v9M33 45v9M21 54h7M29 54h7';
    } else if (kind === 'cat') {
      body = '<path class="ink" d="M12 31q-9-5-5-16"/><ellipse class="dye" cx="28" cy="34" rx="17" ry="10"/><path class="dye" d="M39 17l2-9 5 6zM48 14l5-6 1 9z"/><circle class="dye" cx="46" cy="23" r="8.5"/><circle class="puz-eye" cx="43" cy="22" r="1.5"/><circle class="puz-eye" cx="49" cy="22" r="1.5"/>';
      lg = 'M15 41v14M22 43v12M34 43v12M41 41v14';
    } else {
      body = '<path class="fill" d="M17 32l-9-3 6 8z"/><ellipse class="kin" cx="28" cy="34" rx="12" ry="9"/><circle class="kin" cx="39" cy="24" r="6.5"/><path class="paper" d="M45 23l7 2-7 2z"/><circle class="dot" cx="40" cy="23" r="1.3"/><path class="ink" d="M22 33q5 5 10 0"/>';
      lg = 'M25 42v11M31 42v11M22 53h5M28 53h5';
    }
    return `<svg class="pic-svg puz-asvg" viewBox="0 0 60 60" aria-hidden="true">${body}${legs ? `<path class="ink${fresh && motion() ? ' puz-new' : ''}" d="${lg}"/>` : ''}</svg>`;
  }
  const countNames = (list) => {
    const c = {}; list.forEach((k) => { c[k] = (c[k] || 0) + 1; });
    return andList(Object.keys(c).map((k) => `${c[k]} ${plural(c[k], ANI[k].one, ANI[k].many)}`));
  };

  /* ---------- puzlegs: draw the legs ----------
     cfg: animals ['chicken', 'chicken', 'cat'] (in the order shown), static (legs drawn), alt.
     She taps each animal to draw its legs. Marked right when every animal has its legs.
     The line of words says what she drew, never the total, so she counts it herself. */
  S.widget('puzlegs', (host, cfg, ctx) => {
    const list = cfg.animals || [];
    const on = live(cfg, ctx), marked = on && !ctx.free;
    const drawn = list.map(() => !on);
    let locked = false, said = '', fresh = -1;
    const w = el('div', 'puz');
    w.innerHTML = `<div class="puz-zoo"${on ? ' role="group" aria-label="Animals"' : ''}></div>${on ? '<div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const zoo = w.querySelector('.puz-zoo'), note = w.querySelector('.nw-note');
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    function paint() {
      zoo.innerHTML = list.map((k, i) => {
        const a = ANI[k];
        if (!on) return `<span class="puz-ani">${aniSvg(k, true)}<span>${a.one}</span></span>`;
        return `<button type="button" class="puz-ani${drawn[i] ? ' on' : ''}" data-i="${i}" aria-pressed="${drawn[i]}" aria-label="${a.one}, ${drawn[i] ? `${a.legs} legs drawn` : 'no legs yet'}" ${locked ? 'disabled' : ''}>${aniSvg(k, drawn[i], i === fresh)}<span>${a.one}</span></button>`;
      }).join('');
      if (!on) { zoo.setAttribute('role', 'img'); zoo.setAttribute('aria-label', cfg.alt || `${countNames(list)}, with their legs drawn.`); }
      fresh = -1;
    }
    if (on) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-i]'); if (!b || locked) return;
        const i = +b.dataset.i, a = ANI[list[i]];
        if (drawn[i]) { tell(`That ${a.one} has its legs already.`); return; }
        drawn[i] = true; fresh = i; S.sfx('tap'); paint();
        const left = drawn.filter((d) => !d).length;
        tell(`You drew ${a.legs} legs on a ${a.one}.${left ? '' : ' Every animal has its legs now.'}`);
        ctx.changed();
      });
    }
    paint();
    if (on) tell('Tap an animal to draw its legs.');
    return {
      speak: () => `${countNames(list)}. ${said}`,
      ready: () => !marked || drawn.some(Boolean),
      check() {
        if (!marked) return { ok: true };
        const left = drawn.filter((d) => !d).length;
        if (!left) return { ok: true };
        return { ok: false, msg: `${left} ${plural(left, 'animal still has', 'animals still have')} no legs. Tap ${plural(left, 'it', 'them')} to draw the legs.` };
      },
      retry() { tell('Tap the animals that have no legs yet.'); },
      reveal() { drawn.fill(true); paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- puzqueue: act out a queue ----------
     cfg: name ('Mei'), front and back (where the story puts her: 4 means 4th),
          before and after (a picture: the children in front of her and behind her),
          show 'none' | 'front' | 'back' | 'both' (a picture: number each child from that end),
          start [before, after] (live), alt.
     She adds children in front of and behind the named child with two steppers.
     The line says where the child is from each end; in Play it adds how many in all.
     Marked right when the child is in the place the story says, from both ends. */
  S.widget('puzqueue', (host, cfg, ctx) => {
    const on = live(cfg, ctx), marked = on && !ctx.free;
    const name = cfg.name || 'Mei', MAX = 7;
    let before = on ? (cfg.start ? cfg.start[0] : 0) : (cfg.before || 0);
    let after = on ? (cfg.start ? cfg.start[1] : 0) : (cfg.after || 0);
    const show = on ? 'none' : (cfg.show || 'none');
    let locked = false, touched = false, said = '';
    const w = el('div', 'puz');
    w.innerHTML = `<div class="puz-ends" aria-hidden="true"><span>Front</span><span>Back</span></div>
      <svg class="pic-svg puz-svg" viewBox="0 0 340 150" role="img"></svg>
      ${on ? `<div class="puz-line" aria-live="polite"></div><div class="puz-two">${stepper('b', `In front of ${esc(name)}`, `Children in front of ${esc(name)}`)}${stepper('a', `Behind ${esc(name)}`, `Children behind ${esc(name)}`)}</div><div class="nw-note" aria-live="polite"></div>` : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), line = w.querySelector('.puz-line'), note = w.querySelector('.nw-note');
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    const total = () => before + 1 + after;
    const lineText = () => `${name} is ${ord(before + 1)} from the front and ${ord(after + 1)} from the back.${marked ? '' : ` ${total()} children in all.`}`;
    function paint() {
      const n = total(), sp = Math.min(50, 312 / n), k = Math.min(0.8, sp / 62), L = (340 - n * sp) / 2;
      const top = show === 'back' || show === 'both' ? 8 : Math.floor(124 - 86 * k - 24);
      sv.setAttribute('viewBox', `0 ${top} 340 ${150 - top}`);
      let s = '<line class="ground" x1="6" y1="124" x2="334" y2="124"/>';
      for (let i = 0; i < n; i++) {
        const x = +(L + sp * (i + 0.5)).toFixed(1), me = i === before;
        s += `<g${me ? ' class="puz-me"' : ''}>${S.PERSON(x, 124, k, me ? { hair: 'long' } : {})}</g>`;
        if (show === 'front' || show === 'both') s += `<text class="puz-t" x="${x}" y="144">${i + 1}</text>`;
        if (show === 'back' || show === 'both') s += `<text class="puz-t" x="${x}" y="26">${n - i}</text>`;
        if (me) s += `<text class="puz-t nm" x="${x}" y="${(124 - 86 * k - 6).toFixed(1)}">${esc(name)}</text>`;
      }
      sv.innerHTML = s;
      sv.setAttribute('aria-label', cfg.alt || (on ? `A queue: ${before} in front of ${name} and ${after} behind.` : `A queue of children, with ${name} in it.`));
      if (line) line.textContent = lineText();
      w.querySelectorAll('[data-v]').forEach((b) => { b.textContent = b.dataset.v === 'b' ? before : after; });
      w.querySelectorAll('[data-k]').forEach((b) => {
        const v = b.dataset.k === 'b' ? before : after;
        b.disabled = locked || (+b.dataset.d < 0 ? v <= 0 : v >= MAX);
      });
    }
    if (on) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-k]'); if (!b || locked) return;
        const d = +b.dataset.d, front = b.dataset.k === 'b';
        const v = front ? before : after, nv = S.clamp(v + d, 0, MAX);
        if (nv === v) return;
        if (front) before = nv; else after = nv;
        touched = true; S.sfx('tap'); paint();
        tell(d > 0 ? `You added a child ${front ? 'in front of' : 'behind'} ${name}.` : `You took away a child ${front ? 'in front of' : 'behind'} ${name}.`);
        ctx.changed();
      });
    }
    paint();
    if (on) tell(`Use + and − to add children in front of ${name} and behind ${name}.`);
    return {
      speak: () => `${line ? line.textContent : ''} ${said}`,
      ready: () => !marked || touched,
      check() {
        if (!marked) return { ok: true };
        const f = before + 1, bk = after + 1;
        if (f === cfg.front && bk === cfg.back) return { ok: true };
        if (f !== cfg.front) return { ok: false, msg: `${name} is ${ord(f)} from the front, but the story says ${ord(cfg.front)}. Count from the front, and count ${name} too.` };
        return { ok: false, msg: `${name} is ${ord(bk)} from the back, but the story says ${ord(cfg.back)}. Count from the back, and count ${name} too.` };
      },
      retry() { tell('Change the children in front or behind, then check again.'); },
      reveal() { before = cfg.front - 1; after = cfg.back - 1; touched = true; paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- puzgrow: a growing pattern ----------
     cfg: kind 'L' (squares in an L, 1, 3, 5, …), 'plus' (dots in a plus, 5, 9, 13, …),
          'tables' (tables in a row with chairs, 4, 6, 8, …), 'sticks' (triangles in a row, 3, 5, 7, …);
          show [1, 2, 3] (the figures drawn; [] for none), counts (write the count under each),
          hide [3] (write ? under these), table { upto: 6, hide: [5, 6] } (a table of numbers),
          build 4 (live: build this figure piece by piece; 'L' and 'tables' only).
     Building: she adds and takes off pieces. Tables are drawn and she adds the chairs, which
     stop when every seat has one; squares can go past the right number.
     Marked right when the figure being built has the right number of pieces. */
  const GROW = {
    L: { one: 'square', many: 'squares', rowA: 'Figure', rowB: 'Squares', count: (n) => 2 * n - 1, w: (n) => n, h: (n) => n, label: (n) => `Figure ${n}`,
      parts(n) { const p = [[0, 0]]; for (let k = 1; k < n; k++) p.push([0, k], [k, 0]); return p; } },
    plus: { one: 'dot', many: 'dots', rowA: 'Figure', rowB: 'Dots', count: (n) => 4 * n + 1, w: (n) => 2 * n + 1, h: (n) => 2 * n + 1, label: (n) => `Figure ${n}`,
      parts(n) { const p = [[0, 0]]; for (let k = 1; k <= n; k++) p.push([0, k], [k, 0], [0, -k], [-k, 0]); return p; } },
    tables: { one: 'chair', many: 'chairs', rowA: 'Tables', rowB: 'Chairs', count: (n) => 2 * n + 2, w: (n) => n + 0.9, h: () => 1.9, label: (n) => `${n} ${plural(n, 'table', 'tables')}`,
      parts(n) { const p = [['L']]; for (let k = 0; k < n; k++) p.push(['T', k], ['B', k]); p.push(['R']); return p; } },
    sticks: { one: 'stick', many: 'sticks', rowA: 'Triangles', rowB: 'Sticks', count: (n) => 2 * n + 1, w: (n) => (n + 1) / 2, h: () => 0.87, label: (n) => `${n} ${plural(n, 'triangle', 'triangles')}`,
      parts(n) {
        const p = [['B', 0, 'B', 1], ['B', 0, 'T', 0], ['T', 0, 'B', 1]];
        for (let i = 1; i < n; i++) {
          if (i % 2) { const m = (i + 1) / 2; p.push(['T', m - 1, 'T', m], ['B', m, 'T', m]); } else { const m = i / 2; p.push(['B', m, 'B', m + 1], ['T', m, 'B', m + 1]); }
        }
        return p;
      } },
  };
  /** One figure: kind K, figure n, left x0, base line y, unit u, the first k pieces (all if k is null). */
  function drawFig(K, kind, n, x0, y, u, k, freshAt) {
    const parts = K.parts(n), upto = k == null ? parts.length : k;
    const nw = (i) => (i === freshAt && motion() ? ' puz-new' : '');
    let s = '';
    const f = (v) => +v.toFixed(1);
    if (kind === 'L') {
      parts.slice(0, upto).forEach(([c, r], i) => { s += `<rect class="puz-sq${nw(i)}" x="${f(x0 + c * u + 1)}" y="${f(y - (r + 1) * u + 1)}" width="${f(u - 2)}" height="${f(u - 2)}" rx="2"/>`; });
    } else if (kind === 'plus') {
      const cx = x0 + n * u + u / 2, cy = y - n * u - u / 2;
      parts.slice(0, upto).forEach(([c, r], i) => { s += `<circle class="puz-dot${nw(i)}" cx="${f(cx + c * u)}" cy="${f(cy - r * u)}" r="${f(u * 0.34)}"/>`; });
    } else if (kind === 'tables') {
      const tx = x0 + 0.45 * u, ty = y - 1.45 * u;
      for (let t = 0; t < n; t++) s += `<rect class="puz-tbl" x="${f(tx + t * u)}" y="${f(ty)}" width="${f(u)}" height="${f(u)}"/>`;
      parts.slice(0, upto).forEach(([side, t], i) => {
        const cls = `puz-ch${nw(i)}`;
        if (side === 'L') s += `<rect class="${cls}" x="${f(tx - 0.4 * u)}" y="${f(ty + 0.2 * u)}" width="${f(0.3 * u)}" height="${f(0.6 * u)}" rx="2"/>`;
        else if (side === 'R') s += `<rect class="${cls}" x="${f(tx + n * u + 0.1 * u)}" y="${f(ty + 0.2 * u)}" width="${f(0.3 * u)}" height="${f(0.6 * u)}" rx="2"/>`;
        else s += `<rect class="${cls}" x="${f(tx + t * u + 0.2 * u)}" y="${f(side === 'T' ? ty - 0.4 * u : ty + 1.1 * u)}" width="${f(0.6 * u)}" height="${f(0.3 * u)}" rx="2"/>`;
      });
    } else {
      const P = (e, j) => (e === 'B' ? [x0 + j * u, y] : [x0 + (j + 0.5) * u, y - 0.866 * u]);
      parts.slice(0, upto).forEach(([e1, j1, e2, j2], i) => { const [a, b] = P(e1, j1), [c, d] = P(e2, j2); s += `<line class="puz-st${nw(i)}" x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}"/>`; });
    }
    return s;
  }
  S.widget('puzgrow', (host, cfg, ctx) => {
    const kind = GROW[cfg.kind] ? cfg.kind : 'L', K = GROW[kind];
    const n = cfg.build || 0;
    const on = live(cfg, ctx) && !!n && (kind === 'L' || kind === 'tables');
    const marked = on && !ctx.free;
    const show = cfg.show || (n ? [] : [1, 2, 3]);
    const want = n ? K.count(n) : 0, cap = kind === 'tables' ? want : want + 4;
    let k = 0, locked = false, touched = false, said = '', fresh = -1;
    const w = el('div', 'puz');
    w.innerHTML = `${show.length ? '<svg class="pic-svg puz-svg" data-s="show" role="img"></svg>' : ''}${cfg.table ? '<div data-s="tab" style="width:100%;display:grid;justify-items:center"></div>' : ''}
      ${on ? `<svg class="pic-svg puz-svg" data-s="build" role="img"></svg><div class="puz-line" aria-live="polite"></div>
      <div class="puz-acts"><button class="puz-btn" type="button" data-add>Add a ${K.one}</button><button class="puz-btn quiet" type="button" data-off>Take one off</button></div><div class="nw-note" aria-live="polite"></div>` : ''}`;
    host.appendChild(w);
    const svShow = w.querySelector('[data-s="show"]'), svBuild = w.querySelector('[data-s="build"]'), tab = w.querySelector('[data-s="tab"]');
    const line = w.querySelector('.puz-line'), note = w.querySelector('.nw-note');
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    const cnt = (v) => `${v} ${plural(v, K.one, K.many)}`;

    function drawShow() {
      if (!svShow) return;
      const W = 340, pad = 6;
      let u = kind === 'sticks' ? 46 : kind === 'tables' ? 34 : 26;
      const heights = show.map(K.h), maxH = Math.max(...heights);
      u = Math.min(u, 96 / maxH);
      const slotW = (v, uu) => Math.max(K.w(v) * uu, 70) + 10;
      while (show.reduce((s, v) => s + slotW(v, u), 0) > W - 2 * pad && u > 6) u *= 0.94;
      const total = show.reduce((s, v) => s + slotW(v, u), 0);
      const base = maxH * u + 8, H = base + (cfg.counts ? 44 : 26);
      let x = (W - total) / 2, s = '';
      show.forEach((v) => {
        const sw = slotW(v, u), fw = K.w(v) * u, cx = x + sw / 2;
        s += drawFig(K, kind, v, cx - fw / 2, base, u, null, -1);
        s += `<text class="puz-t" x="${cx.toFixed(1)}" y="${(base + 18).toFixed(1)}">${K.label(v)}</text>`;
        if (cfg.counts) {
          const hid = (cfg.hide || []).includes(v);
          s += `<text class="puz-t${hid ? ' q' : ' nm'}" x="${cx.toFixed(1)}" y="${(base + 37).toFixed(1)}">${hid ? '?' : cnt(K.count(v))}</text>`;
        }
        x += sw;
      });
      svShow.setAttribute('viewBox', `0 0 ${W} ${H.toFixed(0)}`);
      svShow.innerHTML = s;
      const named = show.map((v) => `${K.label(v).toLowerCase()}${cfg.counts && !(cfg.hide || []).includes(v) ? `, ${cnt(K.count(v))}` : ''}`);
      svShow.setAttribute('aria-label', `A growing pattern of ${K.many}: ${andList(named)}.`);
    }
    function drawTab() {
      if (!tab) return;
      const t = cfg.table, cols = [];
      for (let v = 1; v <= (t.upto || 5); v++) cols.push(v);
      tab.innerHTML = `<table class="puz-tab puz-ntab"><tr><th scope="row">${K.rowA}</th>${cols.map((v) => `<td>${v}</td>`).join('')}</tr><tr><th scope="row">${K.rowB}</th>${cols.map((v) => ((t.hide || []).includes(v) ? '<td class="puz-q">?</td>' : `<td>${K.count(v)}</td>`)).join('')}</tr></table>`;
    }
    function drawBuild() {
      if (!svBuild) return;
      const u = kind === 'tables' ? Math.min(52, 300 / K.w(n)) : Math.min(28, 104 / K.h(n));
      const fw = K.w(n) * u, base = K.h(n) * u + 8, H = base + 26;
      svBuild.setAttribute('viewBox', `0 0 340 ${H.toFixed(0)}`);
      svBuild.innerHTML = drawFig(K, kind, n, (340 - fw) / 2, base, u, k, fresh) + `<text class="puz-t nm" x="170" y="${(base + 19).toFixed(1)}">${K.label(n)}</text>`;
      svBuild.setAttribute('aria-label', `${K.label(n)}, with ${cnt(k)} so far.`);
      fresh = -1;
      if (line) line.textContent = kind === 'tables' ? `${cnt(k)} at ${K.label(n)}.` : `${K.label(n)} has ${cnt(k)}.`;
      const add = w.querySelector('[data-add]'), off = w.querySelector('[data-off]');
      if (add) add.disabled = locked || k >= cap;
      if (off) off.disabled = locked || k <= 0;
    }
    if (on) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        if (ev.target.closest('[data-add]')) {
          if (k >= cap) { tell(kind === 'tables' ? 'Every seat has a chair. No more chairs fit.' : 'That is plenty of squares.'); return; }
          k++; fresh = k - 1; touched = true; S.sfx('tap'); drawBuild();
          tell(kind === 'tables' && k === cap ? 'You added a chair. Every seat has a chair now.' : `You added a ${K.one}.`);
          ctx.changed(); return;
        }
        if (ev.target.closest('[data-off]')) {
          if (k <= 0) return;
          k--; touched = true; S.sfx('tap'); drawBuild(); tell(`You took off a ${K.one}.`); ctx.changed();
        }
      });
    }
    drawShow(); drawTab(); drawBuild();
    if (on) tell(`Press “Add a ${K.one}” to build ${K.label(n).toLowerCase()}.`);
    return {
      speak: () => `${svShow ? svShow.getAttribute('aria-label') : ''} ${line ? line.textContent : ''} ${said}`,
      ready: () => !marked || touched,
      check() {
        if (!marked) return { ok: true };
        if (k === want) return { ok: true };
        if (kind === 'tables') return { ok: false, msg: `Some seats at the ${n} tables have no chair yet. Look along the top, along the bottom and at both ends.` };
        return k < want
          ? { ok: false, msg: `Figure ${n} is not finished. Each arm should be 1 square longer than in figure ${n - 1}.` }
          : { ok: false, msg: `That is too many squares. Each arm should be just 1 square longer than in figure ${n - 1}.` };
      },
      retry() { tell(kind === 'tables' ? 'Add chairs until every seat has one.' : `Compare it with figure ${n - 1}, then add or take off squares.`); },
      reveal() { k = want; touched = true; drawBuild(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); drawBuild(); },
      destroy() {},
    };
  });

  /* ---------- puzlist: find every way, and keep a list ----------
     cfg: mode 'coins' (default) or 'outfit'.
       coins:  coins [20, 10, 5] (cents, biggest first), target 30, adjust (Play: a stepper for the amount).
       outfit: a [{ name, c }] (shirts), b [{ name, c }] (shorts); c is a colour token (shu, kin, malay, ok, ink3).
       rows (a picture: the list to show, in order; null shows a ? row), head (the list's heading).
     She sets the coins (or taps a shirt and shorts) and presses “Add to my list”. A way that does
     not make the amount, or is on the list already, is not added, and the line says why.
     “Put the list in order” sorts it: the most of the biggest coin first, or by shirt.
     Marked right when every way is on the list. */
  const SHIRTS = [{ name: 'red shirt', c: 'shu' }, { name: 'yellow shirt', c: 'kin' }];
  const SHORTS = [{ name: 'blue shorts', c: 'malay' }, { name: 'green shorts', c: 'ok' }, { name: 'grey shorts', c: 'ink3' }];
  const shirtIco = (c) => `<svg class="puz-ico" viewBox="0 0 40 34" aria-hidden="true"><path class="puz-cl" style="fill:var(--${c})" d="M13 3L4 9l4 7 4-3v18h16V13l4 3 4-7-9-6q-7 5-14 0z"/></svg>`;
  const shortsIco = (c) => `<svg class="puz-ico" viewBox="0 0 40 34" aria-hidden="true"><path class="puz-cl" style="fill:var(--${c})" d="M8 5h24l3 25H24l-4-15-4 15H5z"/></svg>`;
  S.widget('puzlist', (host, cfg, ctx) => {
    const on = live(cfg, ctx), free = on && !!ctx.free, marked = on && !free;
    const coinsMode = cfg.mode !== 'outfit';
    const coins = cfg.coins || [20, 10];
    const A = cfg.a || SHIRTS, B = cfg.b || SHORTS;
    let target = cfg.target || 30;
    let pick = coinsMode ? coins.map(() => 0) : [null, null];
    let list = [], marks = {}, flash = null, locked = false, said = '';
    const key = (way) => way.join(',');
    const unkey = (k) => k.split(',').map(Number);
    function allWays() {
      if (!coinsMode) { const out = []; A.forEach((_, i) => B.forEach((__, j) => out.push([i, j]))); return out; }
      const out = [];
      const rec = (i, left, acc) => {
        if (i === coins.length - 1) { if (left % coins[i] === 0) out.push(acc.concat(left / coins[i])); return; }
        for (let c = Math.floor(left / coins[i]); c >= 0; c--) rec(i + 1, left - c * coins[i], acc.concat(c));
      };
      rec(0, target, []);
      return out;
    }
    let ALL = allWays();
    const cmp = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return coinsMode ? y[i] - x[i] : x[i] - y[i]; return 0; };
    const coinList = (way) => coins.flatMap((v, i) => Array(way[i]).fill(v));
    const wayText = (way) => (coinsMode ? coinList(way).map((v) => `${v}¢`).join(' + ') : `${A[way[0]].name} and ${B[way[1]].name}`);
    const coinChips = (way) => `<span class="puz-coins" aria-hidden="true">${coinList(way).map((v) => `<span class="puz-coin c${v}">${v}¢</span>`).join('')}</span>`;
    const rowBody = (way) => (coinsMode
      ? `${coinChips(way)}<span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${wayText(way)}</span>`
      : `<span class="puz-pair" aria-hidden="true">${shirtIco(A[way[0]].c)}${shortsIco(B[way[1]].c)}</span><span>${wayText(way)}</span>`);
    const sum = () => pick.reduce((s, c, i) => s + c * coins[i], 0);
    const word = (v) => (coinsMode ? plural(v, 'way', 'ways') : plural(v, 'outfit', 'outfits'));

    const w = el('div', 'puz');
    let pickHtml = '';
    if (on && coinsMode) {
      pickHtml = `<div class="puz-coins puz-tray" data-pick aria-hidden="true"></div><div class="puz-line" aria-live="polite"></div>
        <div class="puz-crows">${free && cfg.adjust ? '<div class="puz-crow"><span>Amount</span><div class="nw-ctl"><button class="nw-step" type="button" data-t="-5" aria-label="5 cents less">−</button><b class="puz-num wide" data-tv></b><button class="nw-step" type="button" data-t="5" aria-label="5 cents more">+</button></div></div>' : ''}
        ${coins.map((v, i) => `<div class="puz-crow"><span>${v}¢ coins</span><div class="nw-ctl"><button class="nw-step" type="button" data-c="${i}" data-d="-1" aria-label="One fewer ${v} cent coin">−</button><b class="puz-num" data-cv="${i}"></b><button class="nw-step" type="button" data-c="${i}" data-d="1" aria-label="One more ${v} cent coin">+</button></div></div>`).join('')}</div>`;
    } else if (on) {
      pickHtml = `<div class="puz-lab">Shirts</div><div class="puz-wear" role="group" aria-label="Shirts">${A.map((x, i) => `<button type="button" data-g="0" data-j="${i}" aria-pressed="false">${shirtIco(x.c)}${x.name}</button>`).join('')}</div>
        <div class="puz-lab">Shorts</div><div class="puz-wear" role="group" aria-label="Shorts">${B.map((x, i) => `<button type="button" data-g="1" data-j="${i}" aria-pressed="false">${shortsIco(x.c)}${x.name}</button>`).join('')}</div>
        <div class="puz-line" aria-live="polite"></div>`;
    }
    w.innerHTML = `${pickHtml}${on ? `<div class="puz-acts"><button class="puz-btn" type="button" data-add>Add to my list</button><button class="puz-btn quiet" type="button" data-sort>Put the list in order</button></div><div class="nw-note" aria-live="polite"></div>` : ''}
      <div class="puz-list"><div class="puz-lh"></div><ol></ol></div>`;
    host.appendChild(w);
    const line = w.querySelector('.puz-line'), note = w.querySelector('.nw-note'), lh = w.querySelector('.puz-lh'), ol = w.querySelector('ol'), pk = w.querySelector('[data-pick]');
    const tell = (t, bad) => { said = t; if (note) { note.textContent = t; note.classList.toggle('bad', !!bad); } };

    function pickLine() {
      if (coinsMode) {
        const s = sum();
        if (!s) return 'Choose some coins.';
        const cl = coinList(pick);
        return `${cl.length > 1 ? sumHtml(cl.map((v) => `${v}¢`), `${s}¢`) : `${s}¢`}.${s < target ? ` That is less than ${target}¢.` : s > target ? ` That is more than ${target}¢.` : ''}`;
      }
      if (pick[0] == null && pick[1] == null) return 'Choose a shirt and a pair of shorts.';
      if (pick[1] == null) return `The ${A[pick[0]].name}. Now choose a pair of shorts.`;
      if (pick[0] == null) return `The ${B[pick[1]].name}. Now choose a shirt.`;
      return `The ${wayText(pick)}.`;
    }
    function paint() {
      if (pk) pk.innerHTML = coinList(pick).map((v) => `<span class="puz-coin c${v}">${v}¢</span>`).join('');
      if (line) line.innerHTML = pickLine();
      w.querySelectorAll('[data-cv]').forEach((b) => { b.textContent = pick[+b.dataset.cv]; });
      w.querySelectorAll('[data-c]').forEach((b) => { const i = +b.dataset.c, v = pick[i]; b.disabled = locked || (+b.dataset.d < 0 ? v <= 0 : v >= Math.floor(target / coins[i])); });
      const tv = w.querySelector('[data-tv]'); if (tv) tv.textContent = `${target}¢`;
      w.querySelectorAll('[data-t]').forEach((b) => { b.disabled = locked || (+b.dataset.t < 0 ? target <= 5 : target >= 50); });
      w.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(pick[+b.dataset.g] === +b.dataset.j)));
      const add = w.querySelector('[data-add]'), srt = w.querySelector('[data-sort]');
      if (add) add.disabled = locked;
      if (srt) srt.disabled = locked || list.length < 2;
      // the list
      const rows = on ? list.map(unkey) : (cfg.rows || []);
      if (on) lh.textContent = `My list: ${list.length} ${word(list.length)}`;
      else lh.textContent = cfg.head || (coinsMode ? `Ways to pay ${target}¢` : 'Outfits');
      ol.innerHTML = rows.length ? rows.map((r, i) => {
        if (r == null) return `<li class="gap"><b>${i + 1}</b><span class="puz-q" aria-label="a way is missing here">?</span></li>`;
        const k = key(r);
        return `<li class="${marks[k] || ''}${flash === k ? ' dup' : ''}"><b>${i + 1}</b>${rowBody(r)}</li>`;
      }).join('') : '<li class="none">Nothing on your list yet.</li>';
      flash = null;
    }
    if (on) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const c = ev.target.closest('[data-c]');
        if (c) {
          const i = +c.dataset.c, d = +c.dataset.d, v = S.clamp(pick[i] + d, 0, Math.floor(target / coins[i]));
          if (v === pick[i]) return;
          pick[i] = v; S.sfx('tap'); paint();
          tell(d > 0 ? `You put in a ${coins[i]}¢ coin.` : `You took out a ${coins[i]}¢ coin.`);
          return;
        }
        const t = ev.target.closest('[data-t]');
        if (t) {
          target = S.clamp(target + +t.dataset.t, 5, 50); ALL = allWays();
          pick = coins.map(() => 0); list = []; marks = {}; S.sfx('tap'); paint();
          tell(`Now find every way to pay ${target}¢. Your list is empty again.`); ctx.changed(); return;
        }
        const g = ev.target.closest('[data-g]');
        if (g) {
          pick[+g.dataset.g] = +g.dataset.j; S.sfx('tap'); paint();
          tell(`You chose the ${(+g.dataset.g ? B : A)[+g.dataset.j].name}.`); return;
        }
        if (ev.target.closest('[data-add]')) {
          if (coinsMode) {
            const s = sum();
            if (!s) { tell('Choose some coins first.', true); return; }
            if (s !== target) { tell(`That makes ${s}¢, not ${target}¢. Change the coins first.`, true); return; }
          } else if (pick[0] == null || pick[1] == null) { tell('Choose a shirt and a pair of shorts first.', true); return; }
          const k = key(pick);
          if (list.includes(k)) { flash = k; S.sfx('tap'); paint(); tell(`That ${coinsMode ? 'way' : 'outfit'} is on your list already. It is marked.`, true); return; }
          list.push(k); marks = {}; S.sfx('tap'); paint();
          tell(free && list.length === ALL.length ? `Added. That is every way to pay ${target}¢: ${ALL.length} ${word(ALL.length)}.` : `Added to your list: ${wayText(pick)}.`);
          ctx.changed(); return;
        }
        if (ev.target.closest('[data-sort]')) {
          list.sort((x, y) => cmp(unkey(x), unkey(y))); S.sfx('tap'); paint();
          tell(coinsMode ? `Your list is in order now, with the most ${coins[0]}¢ coins first.` : `Your list is in order now, with the ${A[0].name} first.`);
        }
      });
    }
    paint();
    if (on) tell(coinsMode ? 'Use + and − to choose coins. Then add them to your list.' : 'Tap a shirt and a pair of shorts. Then add them to your list.');
    return {
      speak: () => `${line ? line.textContent : ''} ${lh.textContent}. ${said}`,
      ready: () => !marked || list.length > 0,
      check() {
        if (!marked) return { ok: true };
        const miss = ALL.filter((x) => !list.includes(key(x))).length;
        if (!miss) { list.forEach((k) => { marks[k] = 'right'; }); paint(); return { ok: true }; }
        const what = coinsMode ? `way on your list makes ${target}¢` : 'outfit on your list is different';
        return { ok: false, msg: `Every ${what}. ${miss === 1 ? `One more ${coinsMode ? 'way' : 'outfit'} is` : `Some more ${coinsMode ? 'ways are' : 'outfits are'}`} still missing. Put the list in order and look for a gap.` };
      },
      retry() { tell('Keep going. Find the ones that are missing.'); },
      reveal() { list = ALL.map(key); marks = {}; list.forEach((k) => { marks[k] = 'right'; }); paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- puzguess: a table of guesses ----------
     cfg: mode 'sum' (default): total 15, diff 3. Two numbers; the facts are “they add up to total”
            and “one is diff more than the other”.
          mode 'heads': heads 3, legs 10, a and b the two kinds of animal ({ one, many, legs, pic }),
            cats and birds by default.
          start [a, b] (the numbers set at the start), rows (a picture: guesses to show in the table).
     She sets a guess with two steppers and presses “Try this guess”. Each guess goes in a row
     of the table, checked against both facts; the line says what each check found.
     Marked right when a row in the table fits both facts. */
  S.widget('puzguess', (host, cfg, ctx) => {
    const on = live(cfg, ctx), marked = on && !ctx.free;
    const sumMode = cfg.mode !== 'heads';
    const A = cfg.a || { one: 'cat', many: 'cats', legs: 4, pic: 'cat' }, B = cfg.b || { one: 'bird', many: 'birds', legs: 2, pic: 'bird' };
    const MAX = sumMode ? (cfg.total || 15) : 6;
    let g = (cfg.start || (sumMode ? [7, 7] : [1, 1])).slice();
    let rows = on ? [] : (cfg.rows || []).map((r) => r.slice());
    let last = null, locked = false, said = '', fresh = -1;
    const facts = (r) => {
      if (sumMode) { const s = r[0] + r[1], d = Math.abs(r[0] - r[1]); return { s, d, f1: s === cfg.total, f2: d === cfg.diff }; }
      const h = r[0] + r[1], l = r[0] * A.legs + r[1] * B.legs; return { h, l, f1: h === cfg.heads, f2: l === cfg.legs };
    };
    const win = (r) => { const f = facts(r); return f.f1 && f.f2; };
    const same = (x, y) => (sumMode ? (x[0] === y[0] && x[1] === y[1]) || (x[0] === y[1] && x[1] === y[0]) : x[0] === y[0] && x[1] === y[1]);
    function answer() {
      if (sumMode) { const a = (cfg.total - cfg.diff) / 2; return [a, a + cfg.diff]; }
      for (let c = 0; c <= cfg.heads; c++) { const b = cfg.heads - c; if (c * A.legs + b * B.legs === cfg.legs) return [c, b]; }
      return [0, 0];
    }
    const desc = (r) => `${r[0]} ${plural(r[0], A.one, A.many)} and ${r[1]} ${plural(r[1], B.one, B.many)}`;
    function sentence(r) {
      const f = facts(r);
      if (sumMode) {
        const [x, y] = r, big = Math.max(x, y), small = Math.min(x, y);
        const first = `${sumHtml([x, y], f.s)}.`, second = x === y ? `${x} and ${y} are the same.` : `${big} is ${f.d} more than ${small}.`;
        const verdict = f.f1 && f.f2 ? 'Both facts are true.' : f.f1 ? `They add up to ${cfg.total}, but one is not ${cfg.diff} more than the other.` : f.f2 ? `One is ${cfg.diff} more than the other, but they do not add up to ${cfg.total}.` : 'Neither fact is true yet.';
        return `${first} ${second} ${verdict}`;
      }
      const legs = [...Array(r[0]).fill(A.legs), ...Array(r[1]).fill(B.legs)];
      const legText = legs.length > 1 ? `${sumHtml(legs, f.l)} legs` : `${f.l} legs`;
      const verdict = f.f1 && f.f2 ? 'Both facts are true.' : f.f1 ? 'The heads are right, but the legs are not.' : f.f2 ? 'The legs are right, but the heads are not.' : 'Neither fact is true yet.';
      return `${desc(r)}: ${f.h} ${plural(f.h, 'head', 'heads')}, and ${legText}. ${verdict}`;
    }
    const facts2 = sumMode
      ? [`Fact 1: they add up to ${cfg.total}.`, `Fact 2: one is ${cfg.diff} more than the other.`]
      : [`Fact 1: ${cfg.heads} heads.`, `Fact 2: ${cfg.legs} legs.`];
    const factsLine = facts2.join(' ');
    const w = el('div', 'puz');
    w.innerHTML = `<div class="puz-facts">${facts2.join('<br>')}</div>
      ${on ? `<div class="puz-two">${sumMode ? stepper('0', 'First number', 'First number') + stepper('1', 'Second number', 'Second number') : stepper('0', A.many.charAt(0).toUpperCase() + A.many.slice(1), A.many) + stepper('1', B.many.charAt(0).toUpperCase() + B.many.slice(1), B.many)}</div>
      ${sumMode ? '' : '<div class="puz-zoo sm" data-zoo aria-hidden="true"></div>'}
      <div class="puz-acts"><button class="puz-btn" type="button" data-try>Try this guess</button></div>
      <div class="puz-line" aria-live="polite"></div>` : ''}
      <table class="puz-tab"></table>${on ? '<div class="nw-note" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const tab = w.querySelector('table'), line = w.querySelector('.puz-line'), note = w.querySelector('.nw-note'), zoo = w.querySelector('[data-zoo]');
    const tell = (t) => { said = t; if (note) note.textContent = t; };
    function paint() {
      w.querySelectorAll('[data-v]').forEach((b) => { b.textContent = g[+b.dataset.v]; });
      w.querySelectorAll('[data-k]').forEach((b) => { const v = g[+b.dataset.k]; b.disabled = locked || (+b.dataset.d < 0 ? v <= 0 : v >= MAX); });
      const tr = w.querySelector('[data-try]'); if (tr) tr.disabled = locked;
      if (zoo) {
        const list = [...Array(g[0]).fill(A.pic || 'cat'), ...Array(g[1]).fill(B.pic || 'bird')];
        zoo.innerHTML = list.length ? list.map((k) => `<span class="puz-ani">${aniSvg(k, true)}</span>`).join('') : '<span class="puz-empty">No animals yet.</span>';
      }
      if (line) line.innerHTML = last ? sentence(last) : '';
      const head = sumMode
        ? '<tr><th scope="col">Guess</th><th scope="col">Added up</th><th scope="col">How many more</th></tr>'
        : `<tr><th scope="col">${A.many.charAt(0).toUpperCase() + A.many.slice(1)}</th><th scope="col">${B.many.charAt(0).toUpperCase() + B.many.slice(1)}</th><th scope="col">Heads</th><th scope="col">Legs</th></tr>`;
      const body = rows.length ? rows.map((r, i) => {
        const f = facts(r), cls = `${f.f1 && f.f2 ? 'win' : ''}${i === fresh && motion() ? ' new' : ''}`;
        return sumMode
          ? `<tr class="${cls}"><td>${r[0]} and ${r[1]}</td><td>${f.s} ${f.f1 ? YES : NO}</td><td>${f.d} ${f.f2 ? YES : NO}</td></tr>`
          : `<tr class="${cls}"><td>${r[0]}</td><td>${r[1]}</td><td>${f.h} ${f.f1 ? YES : NO}</td><td>${f.l} ${f.f2 ? YES : NO}</td></tr>`;
      }).join('') : `<tr><td colspan="${sumMode ? 3 : 4}" class="puz-empty">Your guesses go here.</td></tr>`;
      tab.innerHTML = `<caption class="small" style="caption-side:top;padding-bottom:4px">${on ? 'Your guesses' : 'Guesses'}</caption>${head}${body}`;
      fresh = -1;
    }
    if (on) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const b = ev.target.closest('[data-k]');
        if (b) {
          const i = +b.dataset.k, d = +b.dataset.d, v = S.clamp(g[i] + d, 0, MAX);
          if (v === g[i]) return;
          g[i] = v; S.sfx('tap'); paint();
          tell(sumMode ? `The ${i ? 'second' : 'first'} number is ${v}.` : `Your guess: ${desc(g)}.`);
          return;
        }
        if (ev.target.closest('[data-try]')) {
          if (rows.some((r) => same(r, g))) { tell('That guess is in the table already. Look at its row.'); return; }
          rows.push(g.slice()); last = g.slice(); fresh = rows.length - 1; S.sfx('tap'); paint();
          tell(win(last) ? 'Your guess fits both facts.' : 'Use what the table shows to make a better guess.');
          ctx.changed();
        }
      });
    }
    paint();
    if (on) tell(sumMode ? 'Choose two numbers, then press “Try this guess”.' : `Choose how many ${A.many} and ${B.many}, then press “Try this guess”.`);
    return {
      speak: () => `${factsLine} ${line ? line.textContent : ''} ${said}`,
      ready: () => !marked || rows.length > 0,
      check() {
        if (!marked) return { ok: true };
        if (rows.some(win)) return { ok: true };
        return { ok: false, msg: 'No guess in your table fits both facts yet. Look at your last row, and use it to make a better guess.' };
      },
      retry() { tell('Change your guess, then try it.'); },
      reveal() { const a = answer(); g = a.slice(); if (!rows.some((r) => same(r, a))) rows.push(a.slice()); last = a.slice(); paint(); tell(''); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- figures used below ---------- */
  const queue = (before, after, show, name, more) => Object.assign({ type: 'puzqueue', static: true, before, after, show: show || 'none', name: name || 'Mei' }, more || {});
  const legsFig = (animals, alt) => ({ type: 'puzlegs', static: true, animals, alt });
  const grow = (kind, show, more) => Object.assign({ type: 'puzgrow', static: true, kind, show, counts: true }, more || {});
  const coinRows = (coins, target, rows, head) => ({ type: 'puzlist', static: true, coins, target, rows, head });
  const guessRows = (more) => Object.assign({ type: 'puzguess', static: true }, more);
  const CAT = { one: 'cat', many: 'cats', legs: 4, pic: 'cat' }, BIRD = { one: 'bird', many: 'birds', legs: 2, pic: 'bird' };
  const YARD = ['chicken', 'chicken', 'chicken', 'cat', 'cat'];

  /** Keep a sum such as 7 + 8 = 15 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'lesson', 'glyph', 'answers', 'bank', 'scene', 'kind', 'mode', 'animals', 'pic', 'c']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, ' $1 ');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  window.Studio.topic(keepSums({
    id: 'm-puzzle', subject: 'maths', title: 'Maths puzzles',
    unit: 'Problem solving',
    blurb: 'Short puzzles that reward thinking. Draw it, look for a pattern, make a list, or guess and check, one small step at a time.',
    badge: { name: 'Puzzle solver', glyph: 'hill' },
    lessons: [
      {
        id: 'draw', title: 'Draw it', mins: 5,
        goal: 'Draw a picture or act it out, then count each thing once.',
        screens: [
          { type: 'widget', text: 'Children are waiting in a queue. Mei is 4th from the front and 3rd from the back.',
            ask: 'Act it out. Add children in front of Mei and behind her.',
            widget: { type: 'puzqueue', name: 'Mei', front: 4, back: 3 },
            hint: 'Count from the front, and count Mei too. She must be 4th. Then do the same from the back.',
            why: '3 children are in front of Mei, so she is 4th from the front. 2 are behind her, so she is 3rd from the back.' },
          { type: 'number', text: 'Here is the queue you made.', fig: queue(3, 2),
            ask: 'How many children are in the queue?', answer: 6,
            wrong: { 7: 'That counts Mei twice. Point at each child in the picture once as you count.', 5: 'That leaves out Mei. She is in the queue too.' },
            hint: 'Point at each child once as you count.',
            why: '3 in front, Mei, and 2 behind: 6 children. Mei is counted once.' },
          { type: 'choice', text: 'Ben did not draw the queue. He says 4 + 3 = 7 children.',
            ask: 'What did Ben do wrong?', options: ['He counted Mei twice.', 'He forgot to count Mei.', 'He counted from the wrong end.'], answer: 0,
            wrong: { 1: 'Mei is in the 4, and she is in the 3 as well. Is she left out?', 2: 'You may count from either end. Who is in both counts?' },
            hint: 'Is Mei in the 4? Is she in the 3?',
            why: 'Mei is in the 4 and in the 3. Adding counts her twice, so 7 is one too many.' },
          { type: 'say', title: 'Draw it',
            text: `A picture makes a puzzle easier. ${term('Draw it')}, then count. Mei is in both counts, but she is drawn only once.`,
            fig: queue(3, 2, 'both', 'Mei', { alt: 'A queue of 6 children. Counting from the front, Mei is 4th. Counting from the back, she is 3rd.' }) },
          { type: 'widget', text: '3 chickens and 2 cats are in a yard.',
            ask: 'Draw it. Tap each animal to draw its legs.',
            widget: { type: 'puzlegs', animals: YARD },
            hint: 'Tap every animal, the chickens and the cats.',
            why: 'A chicken has 2 legs. A cat has 4 legs.' },
          { type: 'number', text: '3 chickens and 2 cats.', fig: legsFig(YARD),
            ask: 'How many legs are there in all?', answer: 14,
            wrong: { 5: 'That counts the animals. The question asks about legs.', 10: 'That gives every animal 2 legs. Look at the cats.', 20: 'That gives every animal 4 legs. Look at the chickens.', 6: 'That is the chickens’ legs. Count the cats’ legs too.', 8: 'That is the cats’ legs. Count the chickens’ legs too.' },
            hint: 'Count the legs in the picture: the chickens first, then the cats.',
            why: 'The chickens have 2 + 2 + 2 = 6 legs. The cats have 4 + 4 = 8 legs. 6 + 8 = 14.' },
          { type: 'choice', text: 'Ali is in a queue. He is 2nd from the front and 5th from the back.',
            ask: 'How many children are in the queue?', options: ['5', '6', '7'], answer: 1, cols: true, big: true,
            wrong: { 0: 'That counts from the back only. Is there a child in front of Ali?', 2: 'That counts Ali twice. Draw the queue, and draw Ali once.' },
            hint: 'Draw it. How many children are in front of Ali? How many are behind him?',
            why: '1 child is in front of Ali and 4 are behind him. 1 + 1 + 4 = 6 children.' },
          { type: 'choice', text: '8 children are in a queue. Siti is 3rd from the front.',
            fig: queue(2, 5, 'front', 'Siti', { alt: 'A queue of 8 children, numbered 1 to 8 from the front. Siti is number 3.' }),
            ask: 'What is Siti’s place from the back?', options: ['3rd', '5th', '6th'], answer: 2, cols: true,
            wrong: { 0: '3rd is her place from the front. Count from the other end.', 1: 'That counts only the children behind Siti. Which place is Siti herself in?' },
            hint: 'Start at the back. Count 1st, 2nd, and on, until you reach Siti.',
            why: 'Counting from the back: 1st, 2nd, 3rd, 4th, 5th, and Siti is 6th.' },
          { type: 'number', text: 'There are 3 cars and 2 motorcycles. A car has 4 wheels. A motorcycle has 2 wheels.',
            ask: 'How many wheels are there in all?', answer: 16,
            wrong: { 5: 'That counts the cars and motorcycles. The question asks about wheels.', 10: 'That gives every one 2 wheels. How many wheels does a car have?', 20: 'That gives every one 4 wheels. How many wheels does a motorcycle have?', 12: 'That is the wheels on the cars. Add the motorcycles too.', 4: 'That is the wheels on the motorcycles. Add the cars too.' },
            hint: 'Draw it: 3 cars, then 2 motorcycles. Draw the wheels on each one.',
            why: 'The cars have 4 + 4 + 4 = 12 wheels. The motorcycles have 2 + 2 = 4 wheels. 12 + 4 = 16.' },
        ],
        takeaways: ['Draw what the words say, then count.', 'Mei is 4th from the front and 3rd from the back. Draw her once: there are 6 children.', 'Count what the question asks for, such as legs, not animals.'],
        say: { prompt: 'In your own words: Mei is 4th from the front and 3rd from the back. Why are there 6 children, not 7?', ref: 'Mei is in both counts, so 4 + 3 counts her twice. The picture shows 3 children in front of her and 2 behind her. With Mei, that is 6.' },
      },
      {
        id: 'pattern', title: 'Look for a pattern', mins: 5,
        goal: 'Find what a growing pattern adds each time, and use it to find a figure without drawing.',
        screens: [
          { type: 'widget', text: `Here are ${term('figures')} 1, 2 and 3 of a pattern.`,
            ask: 'Build figure 4. Add squares until it fits the pattern.',
            widget: { type: 'puzgrow', kind: 'L', show: [1, 2, 3], counts: true, build: 4 },
            hint: 'Compare figure 2 with figure 3. What changes on each arm?',
            why: 'Each figure has 1 more square on each arm. Figure 4 has 7 squares.' },
          { type: 'say', title: 'Look for a pattern',
            text: 'Count the squares: 1, 3, 5, 7. Each figure adds 2 squares, 1 on each arm. The numbers make a pattern too.',
            fig: grow('L', [1, 2, 3, 4]) },
          { type: 'number', fig: grow('L', [1, 2, 3, 4]),
            ask: 'How many squares will figure 5 have?', answer: 9,
            wrong: { 8: 'That adds 1 square. Each figure adds a square to both arms.', 10: 'That adds 3 squares. How many does each figure add?', 11: 'That adds 4 squares. How many does each figure add?', 14: 'That doubles figure 4. Each figure only adds a square to each arm.' },
            hint: 'How many squares does each new figure add? Add that to figure 4.',
            why: 'Each figure adds 2 squares: 7 + 2 = 9.' },
          { type: 'choice', text: '1 table seats 4 children. Tables can be pushed together in a row.',
            fig: grow('tables', [1, 2, 3]),
            ask: 'Each time a table is added, how many more children can sit?', options: ['1', '2', '4'], answer: 1, cols: true, big: true,
            wrong: { 0: 'Count the chairs: 4, then 6. How many more is that?', 2: 'A table on its own has 4 chairs. Where 2 tables touch, no chair fits. Count the chairs in the pictures.' },
            hint: 'Count the chairs at 1 table, then at 2 tables. How many more?',
            why: '4, 6, 8. Each new table adds 1 chair at the top and 1 at the bottom: 2 more.' },
          { type: 'widget', text: 'Now 4 tables are pushed together.',
            ask: 'Add a chair at every seat.',
            widget: { type: 'puzgrow', kind: 'tables', show: [], build: 4 },
            hint: 'Look along the top, along the bottom, and at both ends.',
            why: '4 chairs along the top, 4 along the bottom and 1 at each end: 10 chairs.' },
          { type: 'say', title: 'Make a table of numbers',
            text: 'Write the numbers in a table: 4, 6, 8, 10. Each new table adds 2 chairs. Now you can keep going without drawing.',
            fig: { type: 'puzgrow', static: true, kind: 'tables', show: [], table: { upto: 6, hide: [5, 6] } } },
          { type: 'number', text: '1 table seats 4 children. 2 tables in a row seat 6, and 3 tables seat 8.',
            ask: 'How many children can sit at 6 tables in a row?', answer: 14,
            wrong: { 24: 'That gives every table 4 chairs. Where tables touch, there are no chairs.', 12: 'That is the chairs at 5 tables. The question asks about 6 tables.', 16: 'That is the chairs at 7 tables. The question asks about 6 tables.', 10: 'That is the chairs at 4 tables. Keep counting on, up to 6 tables.' },
            hint: 'Count on in 2s from 4, once for each new table, up to 6 tables.',
            why: '4, 6, 8, 10, 12, 14. 6 tables seat 14 children.' },
          { type: 'choice', text: 'Ben makes triangles in a row with sticks.',
            fig: grow('sticks', [1, 2, 3]),
            ask: 'How many sticks does he need for 5 triangles?', options: ['9', '11', '15'], answer: 1, cols: true, big: true,
            wrong: { 0: 'That is one triangle too few. Count on to 5 triangles.', 2: 'That gives each triangle its own 3 sticks. In a row, the triangles share sticks.' },
            hint: '3, 5, 7. How many sticks does each new triangle add? Keep going to 5 triangles.',
            why: '3, 5, 7, 9, 11. Each new triangle adds 2 sticks, so 5 triangles need 11.' },
          { type: 'choice', text: 'Here is a new pattern, made of dots.',
            fig: grow('plus', [1, 2, 3]),
            ask: 'How many dots will figure 5 have?', options: ['17', '21', '25'], answer: 1, cols: true, big: true,
            wrong: { 0: 'That is one figure too few. Count on to figure 5.', 2: 'That is one figure too many. Which number belongs to figure 5?' },
            hint: 'How many dots does each figure add? Look at all 4 arms.',
            why: '5, 9, 13, 17, 21. Each figure adds 1 dot on each of the 4 arms, so 4 more each time.' },
        ],
        takeaways: ['Draw the first few figures and count each one.', 'Write the numbers in order and find what each figure adds.', 'Then keep going with the numbers, without drawing.'],
        say: { prompt: 'In your own words: 1 table seats 4, 2 tables seat 6 and 3 tables seat 8. How do you find the seats for 6 tables?', ref: 'Each new table adds 2 seats. Count on in 2s: 4, 6, 8, 10, 12, 14. So 6 tables seat 14.' },
      },
      {
        id: 'list', title: 'Make a list', mins: 5,
        goal: 'Make a list in order to find every way, with none missed and none counted twice.',
        screens: [
          { type: 'widget', text: 'Pay 30¢ using only 10¢ and 20¢ coins.',
            ask: 'Find every way. Add each way to your list.',
            widget: { type: 'puzlist', mode: 'coins', coins: [20, 10], target: 30 },
            hint: 'Try it with one 20¢ coin. Then try it with no 20¢ coins.',
            why: '20¢ + 10¢ is one way. 10¢ + 10¢ + 10¢ is another. There are 2 ways.' },
          { type: 'choice', text: 'Ken lists 3 ways to pay 30¢: 10¢ + 10¢ + 10¢, then 10¢ + 20¢, then 20¢ + 10¢.',
            ask: 'Is Ken right?', options: ['No. 10¢ + 20¢ and 20¢ + 10¢ use the same coins.', 'Yes. 10¢ + 20¢ and 20¢ + 10¢ are 2 different ways.'], answer: 0,
            wrong: { 1: 'Look at the coins in those two ways. Does Ken pay with different coins?' },
            hint: 'Look at the coins in each way, not the order they are written in.',
            why: 'One 20¢ coin and one 10¢ coin is one way, in any order. So there are 2 ways, not 3.' },
          { type: 'say', title: 'Make a list in order',
            text: `A ${term('list')} shows every way at once. Put it in order: the most 20¢ coins first, then one fewer each time. Then no way is missed.`,
            fig: coinRows([20, 10], 30, [[1, 1], [0, 3]]) },
          { type: 'widget', text: 'Now 5¢ coins can be used too.',
            ask: 'Find every way to pay 30¢ with 5¢, 10¢ and 20¢ coins.',
            widget: { type: 'puzlist', mode: 'coins', coins: [20, 10, 5], target: 30 },
            hint: 'Put your list in order. Start with one 20¢ coin, then no 20¢ coins. Each time, use one fewer 10¢ coin.',
            why: 'With one 20¢ coin there are 2 ways. With no 20¢ coins there are 4 ways. That is 6 ways in all.' },
          { type: 'choice', text: 'Mei made a list in order to pay 30¢. One way is missing.',
            fig: coinRows([20, 10, 5], 30, [[1, 1, 0], [1, 0, 2], [0, 3, 0], [0, 2, 2], null, [0, 0, 6]], 'Mei’s list'),
            ask: 'Which way did Mei miss?', options: ['10¢ + 5¢ + 5¢ + 5¢ + 5¢', '10¢ + 10¢ + 5¢ + 5¢', '5¢ + 5¢ + 5¢ + 5¢ + 5¢ + 5¢'], answer: 0,
            wrong: { 1: 'That way is on her list already. Look at the row just before the gap.', 2: 'That way is on her list already. Look at the row just after the gap.' },
            hint: 'Look at the rows with no 20¢ coin. Each one has one fewer 10¢ coin. How many 10¢ coins go in the gap?',
            why: 'In the rows with no 20¢ coin, each has one fewer 10¢ coin: 3, then 2, then 1, then none. The gap is one 10¢ coin and four 5¢ coins.' },
          { type: 'widget', text: 'Priya has 2 shirts and 3 pairs of shorts.',
            ask: 'Make every outfit. An outfit is one shirt with one pair of shorts.',
            widget: { type: 'puzlist', mode: 'outfit' },
            hint: 'Choose the red shirt. Put it with each pair of shorts in turn. Then do the same with the yellow shirt.',
            why: 'The red shirt goes with 3 pairs of shorts, and so does the yellow shirt. 3 + 3 = 6 outfits.' },
          { type: 'say', title: 'Keep one thing the same',
            text: 'Keep the red shirt, and change the shorts: 3 outfits. Then keep the yellow shirt, and change the shorts: 3 more. That makes 6.',
            fig: { type: 'puzlist', static: true, mode: 'outfit', rows: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], head: 'Priya’s outfits, in order' } },
          { type: 'number', text: 'An ice cream shop has 4 flavours and 2 kinds of cone. Ali picks one flavour and one cone.',
            ask: 'How many different ice creams can he choose from?', answer: 8,
            wrong: { 6: 'That adds 4 and 2. Make a list: keep one flavour, and change the cone.', 4: 'That counts the flavours only. Each flavour can go in either cone.', 2: 'That counts the cones only. Each cone can hold any of the flavours.', 16: 'Make a list: keep one flavour, and change the cone. How many is that for each flavour?' },
            hint: 'Keep one flavour, and change the cone. How many is that for one flavour? Then for all 4?',
            why: 'Each flavour can go in 2 kinds of cone. 2 + 2 + 2 + 2 = 8 ice creams.' },
          { type: 'number', text: 'Make 20¢ using only 5¢ and 10¢ coins.',
            ask: 'How many ways are there?', answer: 3,
            wrong: { 2: 'Make a list in order, with the most 10¢ coins first. Keep going until there are no 10¢ coins.', 4: 'Is one way on your list twice? 10¢ + 5¢ + 5¢ and 5¢ + 10¢ + 5¢ use the same coins.', 1: 'There is more than one way. Make a list in order, with the most 10¢ coins first.' },
            hint: 'Start with the most 10¢ coins. Then use one fewer each time.',
            why: '10¢ + 10¢, then 10¢ + 5¢ + 5¢, then 5¢ + 5¢ + 5¢ + 5¢. That is 3 ways.' },
        ],
        takeaways: ['A list shows every way at once.', 'Put the list in order, such as the most 20¢ coins first, so no way is missed.', 'The same coins in a different order are the same way.'],
        say: { prompt: 'In your own words: how do you find every way to pay 30¢ with 10¢ and 20¢ coins?', ref: 'Make a list in order. Start with the most 20¢ coins: 20¢ + 10¢. Then use no 20¢ coins: 10¢ + 10¢ + 10¢. That is 2 ways.' },
      },
      {
        id: 'guess', title: 'Guess and check', mins: 5,
        goal: 'Make a guess, check it against every fact, and use each check to make a better guess.',
        screens: [
          { type: 'widget', text: 'Two numbers add up to 15. One number is 3 more than the other.',
            ask: 'What are the numbers? Choose two and try them. The table checks both facts.',
            widget: { type: 'puzguess', mode: 'sum', total: 15, diff: 3 },
            hint: 'Try 7 and 8 first. Which fact is not true? Then change your numbers.',
            why: '6 + 9 = 15, and 9 is 3 more than 6. Both facts are true.' },
          { type: 'say', title: 'Guess and check',
            text: `To ${term('guess and check')}, make a guess and check it against every fact. If a fact is not true, use what you found to make a better guess.`,
            fig: guessRows({ mode: 'sum', total: 15, diff: 3, rows: [[7, 8], [5, 8], [6, 9]] }) },
          { type: 'choice', text: 'Ali guesses 7 and 8. He sees that 7 + 8 = 15, so he stops.',
            ask: 'Are 7 and 8 the numbers?', options: ['No. 8 is only 1 more than 7.', 'Yes. 7 and 8 add up to 15.'], answer: 0,
            wrong: { 1: 'The puzzle has two facts, and Ali checked one. Is one number 3 more than the other?' },
            hint: 'Check the second fact. Is one number 3 more than the other?',
            why: '7 + 8 = 15 is true, but 8 is only 1 more than 7. A guess must fit both facts.' },
          { type: 'choice', text: 'Siti guesses 5 and 8. 8 is 3 more than 5, but 5 + 8 = 13.',
            ask: 'What should she try next?', options: ['Two bigger numbers.', 'Two smaller numbers.', 'Two numbers that are the same.'], answer: 0,
            wrong: { 1: '13 is already less than 15. Would smaller numbers make it more?', 2: 'Then neither number is 3 more than the other.' },
            hint: 'Is 13 too big or too small?',
            why: '13 is less than 15, so she needs bigger numbers. 6 and 9 fit both facts.' },
          { type: 'widget', text: 'A farm has some cats and some birds. There are 3 heads and 10 legs.',
            ask: 'How many cats and how many birds are there? Try a guess.',
            widget: { type: 'puzguess', mode: 'heads', heads: 3, legs: 10, a: CAT, b: BIRD },
            hint: 'Try a guess, then count the legs. Too few legs? Swap a bird for a cat. Too many? Swap a cat for a bird.',
            why: '2 cats and 1 bird: 3 heads, and 4 + 4 + 2 = 10 legs.' },
          { type: 'choice', text: 'Mei guesses 1 cat and 2 birds. She counts 3 heads, so she says she is done.',
            fig: legsFig(['cat', 'bird', 'bird']),
            ask: 'What did Mei forget to check?', options: ['The legs.', 'The heads.', 'Nothing, she is right.'], answer: 0,
            wrong: { 1: 'She checked the heads: 1 + 2 = 3. Which fact is left?', 2: 'Count the legs in the picture. Are there 10?' },
            hint: 'The puzzle gives two facts. Which one did she check?',
            why: '1 cat and 2 birds have 4 + 2 + 2 = 8 legs, not 10. She checked only the heads.' },
          { type: 'say', title: 'A better guess',
            text: '1 cat and 2 birds have 8 legs: too few. Swap a bird for a cat. There are still 3 heads, and 2 more legs.',
            fig: guessRows({ mode: 'heads', heads: 3, legs: 10, a: CAT, b: BIRD, rows: [[1, 2], [2, 1]] }) },
          { type: 'choice', text: 'A shop has some bicycles and some tricycles, 5 in all. Together they have 12 wheels. A bicycle has 2 wheels and a tricycle has 3.',
            ask: 'How many of each are there?', options: ['3 bicycles and 2 tricycles', '2 bicycles and 3 tricycles', '4 bicycles and 1 tricycle'], answer: 0,
            wrong: { 1: 'That makes 5, but count the wheels: 2 + 2 + 3 + 3 + 3. Is that 12?', 2: 'That makes 5, but count the wheels: 2 + 2 + 2 + 2 + 3. Is that 12?' },
            hint: 'Guess, then check both facts: 5 in all, and 12 wheels.',
            why: '3 bicycles and 2 tricycles: 5 in all, and 2 + 2 + 2 + 3 + 3 = 12 wheels.' },
          { type: 'number', text: 'Two numbers add up to 20. One number is 4 more than the other.',
            ask: 'What is the bigger number?', answer: 12,
            wrong: { 10: '10 and 10 add up to 20, but neither is 4 more than the other.', 11: '11 and 9 add up to 20, but 11 is only 2 more than 9.', 13: '13 and 7 add up to 20, but 13 is 6 more than 7.', 14: '14 and 6 add up to 20, but 14 is 8 more than 6.', 16: '16 and 4 add up to 20, but 16 is 12 more than 4.', 24: '24 is more than 20 already. The two numbers together make 20.', 8: 'Read the question again. Does it ask for the bigger number or the smaller one?' },
            hint: 'Guess two numbers that add up to 20. Then check: is one 4 more than the other?',
            why: '8 + 12 = 20, and 12 is 4 more than 8. The bigger number is 12.' },
        ],
        takeaways: ['Make a guess, then check it against every fact.', 'If a fact is not true, use what you found to make a better guess.', 'Keep your guesses in a table, so you can see what changes.'],
        say: { prompt: 'In your own words: two numbers add up to 15, and one is 3 more than the other. How do you check a guess?', ref: 'Check both facts. 6 and 9 add up to 15, and 9 is 3 more than 6, so both facts are true.' },
      },
    ],
    keyIdeas: [
      { id: 'draw', text: '<b>Draw it.</b> A picture shows what the words mean. Mei is 4th from the front and 3rd from the back: draw her once, and there are 6 children.', say: 'Mei is 4th from the front and 3rd from the back. How many children are in the queue?',
        fig: queue(3, 2, 'both', 'Mei', { alt: 'A queue of 6 children. Counting from the front, Mei is 4th. Counting from the back, she is 3rd.' }) },
      { id: 'ask', text: '<b>Count what the question asks for.</b> 3 chickens and 2 cats are 5 animals, but they have 14 legs.', say: 'Why is the answer not 5 when you count the legs on 3 chickens and 2 cats?', fig: legsFig(YARD) },
      { id: 'pattern', text: '<b>Look for a pattern.</b> Draw the first few figures, write the numbers in order and see what each figure adds. Then keep going without drawing.', say: '1 table seats 4, 2 tables seat 6 and 3 tables seat 8. How many can sit at 4 tables?',
        fig: grow('tables', [1, 2, 3]) },
      { id: 'list', text: '<b>Make a list in order.</b> Start with the most of the biggest coin, then use one fewer each time. Then no way is missed.', say: 'How do you find every way to pay 30¢ with 10¢ and 20¢ coins?' },
      { id: 'same', text: '<b>The same coins in a different order</b> are the same way. 10¢ + 20¢ and 20¢ + 10¢ count once.', say: 'Are 10¢ + 20¢ and 20¢ + 10¢ two different ways? Why?' },
      { id: 'keep', text: '<b>Keep one thing the same</b> and change the other. 2 shirts, each with 3 pairs of shorts, make 3 + 3 = 6 outfits.', say: 'How many outfits can you make from 2 shirts and 3 pairs of shorts?' },
      { id: 'guess', text: '<b>Guess and check.</b> Check a guess against every fact. If one fact is not true, use it to make a better guess.', say: 'Two numbers add up to 15, and one is 3 more than the other. How do you check a guess?' },
    ],
    glossary: [
      { term: 'puzzle', def: 'A question you solve by thinking it through. Each puzzle here has one answer.' },
      { term: 'draw it', def: 'Make a picture of what the words say, then count. A picture shows things you might miss.' },
      { term: '4th from the front', def: 'Count from the front of a line: 1st, 2nd, 3rd, 4th. The child you stop at is 4th from the front.' },
      { term: 'figure', def: 'One picture in a growing pattern. Figure 1 comes first, then figure 2, then figure 3.' },
      { term: 'list', def: 'Every way, written one under another. A list in order shows if a way is missing.' },
      { term: 'guess and check', def: 'Make a guess, check it against every fact, then use what you found to make a better guess.' },
    ],
    quiz: [
      { type: 'number', lesson: 'draw', text: 'Jun is 5th from the front of a queue and 2nd from the back.', ask: 'How many children are in the queue?', answer: 6,
        why: 'Draw it: 4 children, then Jun, then 1 more child. That is 6 children. Jun is counted once.' },
      { type: 'number', lesson: 'draw', text: 'There are 2 dogs and 4 ducks on a farm. A dog has 4 legs and a duck has 2 legs.', ask: 'How many legs are there in all?', answer: 16,
        why: 'The dogs have 4 + 4 = 8 legs. The ducks have 2 + 2 + 2 + 2 = 8 legs. 8 + 8 = 16.' },
      { type: 'number', lesson: 'pattern', text: 'In a growing pattern, figure 1 has 2 dots, figure 2 has 5 dots and figure 3 has 8 dots.', ask: 'The pattern goes on in the same way. How many dots does figure 5 have?', answer: 14,
        why: '2, 5, 8, 11, 14. Each figure has 3 more dots than the one before.' },
      { type: 'choice', lesson: 'pattern', text: '1 table seats 4 children. 2 tables pushed together in a row seat 6, and 3 tables seat 8.', ask: 'How many children can sit at 5 tables in a row?', options: ['10', '12', '20'], answer: 1, cols: true, big: true,
        why: '4, 6, 8, 10, 12. Each new table adds 2 seats, so 5 tables seat 12.' },
      { type: 'number', lesson: 'list', text: 'Pay 40¢ using only 10¢ and 20¢ coins.', ask: 'How many different ways are there?', answer: 3,
        why: '20¢ + 20¢, then 20¢ + 10¢ + 10¢, then 10¢ + 10¢ + 10¢ + 10¢. That is 3 ways.' },
      { type: 'number', lesson: 'list', text: 'Ali has 3 caps and 2 bags. He takes one cap and one bag.', ask: 'How many different ways can he choose?', answer: 6,
        why: 'Each cap can go with 2 bags. 2 + 2 + 2 = 6 ways.' },
      { type: 'choice', lesson: 'guess', text: 'Two numbers add up to 12. One number is 2 more than the other.', ask: 'What are the two numbers?', options: ['5 and 7', '6 and 6', '4 and 8', '3 and 9'], answer: 0, cols: true,
        why: '5 + 7 = 12, and 7 is 2 more than 5. Both facts are true.' },
      { type: 'choice', lesson: 'guess', text: 'A farm has some hens and some cows. There are 4 heads and 10 legs. A hen has 2 legs and a cow has 4.', ask: 'How many cows are there?', options: ['1', '2', '3'], answer: 0, cols: true, big: true,
        why: '3 hens and 1 cow: 4 heads, and 2 + 2 + 2 + 4 = 10 legs.' },
    ],
    explain: [
      { q: 'Mei is 4th from the front of a queue and 3rd from the back. Ben says there are 7 children, because 4 + 3 = 7. Is he right? Tell me why.',
        points: ['No, there are 6 children.', 'Mei is in the 4 and in the 3, so adding counts her twice.', 'Drawing the queue shows 3 children in front of Mei and 2 behind her.', '3 + 1 + 2 = 6.'],
        model: 'Ben is not right. Mei is counted in the 4 and again in the 3, so 4 + 3 counts her twice. If you draw the queue, there are 3 children in front of Mei and 2 behind her. With Mei, that is 6 children.' },
      { q: 'A farm has cats and birds, with 3 heads and 10 legs. Ali guesses 1 cat and 2 birds, because that makes 3 heads. Is he right? Tell me why.',
        points: ['No, his guess is not right.', 'He checked only the heads.', '1 cat and 2 birds have 4 + 2 + 2 = 8 legs, not 10.', 'A guess must fit every fact. 2 cats and 1 bird have 3 heads and 10 legs.'],
        model: 'Ali is not right. 1 cat and 2 birds do make 3 heads, but they have only 4 + 2 + 2 = 8 legs. A guess must fit both facts. 2 cats and 1 bird have 3 heads and 4 + 4 + 2 = 10 legs.' },
    ],
    simulate: [
      { title: 'Every way to pay', intro: 'Choose an amount. Then find every way to pay it with 5¢, 10¢ and 20¢ coins. Put your list in order to spot a gap.',
        widget: { type: 'puzlist', mode: 'coins', coins: [20, 10, 5], target: 25, adjust: true },
        prompts: ['Find every way to pay 25¢.', 'Which amount has only 1 way? Try 5¢.', 'Find every way to pay 40¢. Put your list in order. Is anything missing?'] },
      { title: 'Cats and birds', intro: 'A farm has cats and birds, with 5 heads and 14 legs. Try guesses. The table checks both facts.',
        widget: { type: 'puzguess', mode: 'heads', heads: 5, legs: 14, a: CAT, b: BIRD, start: [0, 5] },
        prompts: ['How many cats and how many birds are there?', 'What happens to the legs when you swap a bird for a cat?', 'Try 5 cats. Which fact is not true?'] },
      { title: 'Puzzle practice', intro: 'Draw it, look for a pattern, make a list, or guess and check.',
        screens: [
          { type: 'widget', text: 'Lin is 1st from the front of a queue and 4th from the back.', ask: 'Build the queue.',
            widget: { type: 'puzqueue', name: 'Lin', front: 1, back: 4 },
            hint: 'Nobody is in front of Lin. How many are behind her?', why: 'Nobody is in front of Lin, and 3 children are behind her.' },
          { type: 'number', text: 'Sam is 6th from the front of a queue and 6th from the back.', ask: 'How many children are in the queue?', answer: 11,
            hint: 'Draw it. How many are in front of Sam? How many are behind him?', why: '5 in front, Sam, and 5 behind: 11 children.' },
          { type: 'number', text: 'There are 3 tricycles and 1 bicycle. A tricycle has 3 wheels and a bicycle has 2.', ask: 'How many wheels are there in all?', answer: 11,
            hint: 'Draw the wheels on each one, then count.', why: '3 + 3 + 3 = 9 wheels on the tricycles, and 2 on the bicycle. 9 + 2 = 11.' },
          { type: 'number', text: 'Figure 1 has 1 square, figure 2 has 4 squares and figure 3 has 7 squares. The pattern goes on.', ask: 'How many squares does figure 5 have?', answer: 13,
            hint: 'How many squares does each figure add?', why: '1, 4, 7, 10, 13. Each figure adds 3 squares.' },
          { type: 'number', text: 'Make 25¢ using only 5¢ and 10¢ coins.', ask: 'How many ways are there?', answer: 3,
            hint: 'Start with the most 10¢ coins, then use one fewer each time.', why: '10¢ + 10¢ + 5¢, then 10¢ + 5¢ + 5¢ + 5¢, then five 5¢ coins. That is 3 ways.' },
          { type: 'number', text: 'Make 2 digit numbers with the digits 3, 5 and 8. Use a digit only once in each number.', ask: 'How many different numbers can you make?', answer: 6,
            hint: 'Make a list in order. Start with the numbers that begin with 3.', why: '35, 38, 53, 58, 83 and 85. That is 6 numbers.' },
          { type: 'choice', text: 'Two numbers add up to 16. One number is 6 more than the other.', ask: 'What are the two numbers?', options: ['5 and 11', '8 and 8', '6 and 10', '4 and 12'], answer: 0, cols: true,
            hint: 'Check both facts for each pair.', why: '5 + 11 = 16, and 11 is 6 more than 5.' },
          { type: 'number', text: 'Ducks and goats are in a field. There are 4 heads and 12 legs. A duck has 2 legs and a goat has 4.', ask: 'How many goats are there?', answer: 2,
            hint: 'Guess, then check the heads and the legs.', why: '2 ducks and 2 goats: 4 heads, and 2 + 2 + 4 + 4 = 12 legs.' },
        ] },
    ],
  }));
})();
