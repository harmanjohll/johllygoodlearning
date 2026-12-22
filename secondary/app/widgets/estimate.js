/* =========================================================
   Secondary Studio: estimating, more apparatus for the Data investigations
   pondrig    net some fish from a pond where 80 carry a mark, and count the
              marks in the catch (mark, release, recapture)
   eyerig     his own eyes under test: ten pictures, each a pie chart or a bar
              graph with two parts marked A and B, and which one is larger
   catch      one catch, or one handful of beans, as a still figure
   twoparts   one of the pictures from eyerig, as a still figure
   The ponds are modelled, and the rig says so. A computer drew each catch by
   chance, without taking a fish twice, and one typical catch was kept for each
   size. The scores in eyerig are never modelled: they are his.
   Loads after rigs.js (Studio.rig and the rg- classes).
   Class prefix: es-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const f = (n) => Math.round(n * 10) / 10;

  S.css('estimate', `
.es-pond{fill:color-mix(in srgb,var(--subj) 15%,var(--paper));stroke:var(--line2);stroke-width:1.4}
.es-wave{fill:none;stroke:color-mix(in srgb,var(--subj) 42%,var(--paper));stroke-width:1.4;stroke-linecap:round}
.es-tray{fill:color-mix(in srgb,var(--ink) 3%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.es-f{fill:var(--paper);stroke:var(--ink3);stroke-width:1.1;stroke-linejoin:round}
.es-f.on{fill:var(--subj);stroke:var(--subj)}
.es-dot{fill:var(--paper)}
.rg-svg .es-k{font:600 13.5px var(--text);fill:var(--ink)}
.rg-svg .es-l{font:500 13px var(--text);fill:var(--ink2)}
.es-in g{animation:es-up .24s ease-out both}
@keyframes es-up{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
.es-p{fill:color-mix(in srgb,var(--ink) 13%,var(--paper));stroke:var(--paper);stroke-width:2;stroke-linejoin:round}
.es-p.on{fill:var(--subj)}
.es-base{stroke:var(--ink2);stroke-width:1.5;stroke-linecap:square}
.rg-svg .es-ab{font:600 17px var(--text);fill:var(--paper)}
.rg-svg .es-un{font:600 16px var(--text);fill:var(--ink)}
.es-two{display:flex;gap:12px;justify-content:center;width:100%}
.es-two .btn{flex:1 1 0;max-width:170px;min-height:52px}
`);

  /* ---------- a small generator, so that a picture is the same each time it is asked for ---------- */
  function seeded(text) {
    let h = 2166136261; for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffled(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

  /* ---------- pondrig: how many fish are in a pond that nobody can see into? ---------- */
  const SIZES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], MARKED = 80;
  const PONDS = {
    school: { name: 'an imagined school pond', all: 400, got: [1, 3, 4, 10, 10, 13, 15, 17, 17, 19] },
    park: { name: 'an imagined park pond', all: 800, got: [2, 3, 4, 5, 5, 6, 6, 7, 7, 12] },
  };
  /** Marked fish in a catch of n: the catch that was kept, or for any other size the number to expect. */
  const marksIn = (id, n) => { const P = PONDS[id], k = SIZES.indexOf(n); return k !== -1 ? P.got[k] : Math.round((n * MARKED) / P.all); };
  const FISH = 'M0 4.2C2.6.4 8 .4 10.4 4.2C8 8 2.6 8 0 4.2zM10 4.2L14 1.4V7z', BEAN = 'M1.2 4.4C1.2 1.6 4.4.8 6.6 1.2C9.4 1.6 11.8 2.6 11.6 5C11.4 7.6 8.6 8 7.4 7.2C6.2 6.4 5.4 6.6 4 7C2.4 7.4 1.2 6.4 1.2 4.4z';
  /** n fish in rows of 20, with k of them marked: filled in, with a pale spot. y: the top of the tray. */
  function tray(n, k, y, o = {}) {
    const rows = Math.max(o.rows || 1, Math.ceil(n / 20)), H = rows * 16 + 12, r = seeded(`tray${n}:${k}:${o.kind || ''}`), on = new Set(shuffled([...Array(n).keys()], r).slice(0, k));
    let g = `<rect class="es-tray" x="6" y="${y}" width="328" height="${H}" rx="6"/><g${o.anim ? ' class="es-in"' : ''}>`;
    for (let i = 0; i < n; i++) g += `<g${o.anim ? ` style="animation-delay:${Math.round((i * 700) / n)}ms"` : ''}><path class="es-f${on.has(i) ? ' on' : ''}" transform="translate(${f(10.5 + (i % 20) * 16)} ${y + 9 + Math.floor(i / 20) * 16})" d="${o.kind === 'bean' ? BEAN : FISH}"/>${on.has(i) ? `<circle class="es-dot" cx="${f(10.5 + (i % 20) * 16 + (o.kind === 'bean' ? 6.4 : 4.6))}" cy="${y + 13.2 + Math.floor(i / 20) * 16}" r="1.5"/>` : ''}</g>`;
    return { g: `${g}</g>`, H };
  }

  S.rig('pondrig', (host, cfg, api) => {
    const id = PONDS[cfg.pond] ? cfg.pond : 'school', P = PONDS[id], mean = !!cfg.mean, still = S.reducedMotion();
    let k = 1, n = SIZES[k], done = false, busy = false, off = false, t = 0;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 214" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Fish to net'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Net fewer fish">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Net more fish">+</button>'); w.appendChild(ctl);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Net the fish</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    w.appendChild(el('div', 'rg-small', `Kept the same: ${P.name}, its fish, and the ${MARKED} marks. ${mean ? 'The mean of a great many catches of one size.' : 'Every fish goes back before you net again. Modelled: a computer drew each catch by chance.'}`));
    function draw(anim) {
      const m = mean ? Math.round((n * MARKED) / P.all * 10) / 10 : marksIn(id, n), show = done || busy;
      let g = `<ellipse class="es-pond" cx="170" cy="46" rx="158" ry="40"/><path class="es-wave" d="M44 38q8 -6 16 0t16 0M264 34q8 -6 16 0t16 0M92 74q8 -6 16 0t16 0M206 76q8 -6 16 0t16 0"/>`;
      g += `<text class="es-k" x="170" y="44" text-anchor="middle">How many fish in all?</text><text class="es-l" x="170" y="62" text-anchor="middle">${MARKED} of them are marked</text>`;
      g += `<text class="es-l" x="170" y="108" text-anchor="middle">${show ? mean ? `A usual catch of ${n}` : `Your catch of ${n}` : 'The net is empty'}</text>`;
      g += tray(show ? n : 0, show ? Math.round(m) : 0, 116, { rows: 5, anim }).g;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `A murky pond, and a catch of ${n} fish. ${m} of them carry a mark.` : 'A murky pond, and an empty tray for the catch.');
      read.innerHTML = `<span>Fish netted</span><b>${done ? n : '…'}</b><span>${mean ? 'Marked, on average' : 'Marked fish among them'}</span><b>${done ? m : '…'}</b>`;
      ctl.querySelector('.val').textContent = n;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || busy || k <= 0; up.disabled = off || busy || k >= SIZES.length - 1;
      go.disabled = off || busy || done;
    }
    const finish = () => { busy = false; done = true; draw(); api.changed(); };
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off || busy) return; const j = k + +b.dataset.d; if (j < 0 || j >= SIZES.length) return; k = j; n = SIZES[k]; done = false; draw(); api.changed(); });
    go.addEventListener('click', () => { if (off || busy || done) return; if (still) { finish(); return; } busy = true; draw(true); api.changed(); t = setTimeout(finish, 1000); });
    draw();
    const rowOf = (v) => ({ x: v, y: mean ? Math.round((v * MARKED) / P.all * 10) / 10 : marksIn(id, v) });
    return {
      read: () => (done ? rowOf(n) : null), at: rowOf,
      set(v) { if (!Number.isInteger(v) || v < 1 || v > 100) return null; clearTimeout(t); n = v; busy = false; done = true; draw(); return rowOf(v); },
      lock(on) { off = on; draw(); }, destroy() { clearTimeout(t); },
    };
  });

  /* one catch as a still figure: { n, marked, kind: 'fish' or 'bean', title } */
  S.widget('catch', (host, cfg) => {
    const c = tray(cfg.n, cfg.marked, 24, { kind: cfg.kind }), w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${24 + c.H + 4}" role="img" aria-label="${S.esc(cfg.title)}: ${cfg.n} ${cfg.kind === 'bean' ? 'beans' : 'fish'}, of which ${cfg.marked} are marked."><text class="es-k" x="170" y="15" text-anchor="middle">${S.esc(cfg.title)}</text>${c.g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- eyerig: which of two parts is larger? ---------- */
  const DIFFS = [1, 2, 3, 5, 8], TEN = 10;
  /**
   * Ten pictures for one difference: five parts of a whole in whole percentages, A and B among them with another part
   * between them, d points apart. A is the larger in exactly five, in a mixed order, so tapping one letter all the way scores 5.
   */
  function picsOf(form, d, round) {
    const r = seeded(`${form}:${d}:${round}`), first = shuffled([1, 1, 1, 1, 1, 0, 0, 0, 0, 0], r);
    return first.map((aBig) => {
      const s = 17 + Math.floor(r() * 9), big = s + d, rest = 100 - s - big;
      const x = Math.round(rest * (0.24 + r() * 0.2)), y = Math.round(rest * (0.24 + r() * 0.2)), others = [x, y, rest - x - y];
      const ia = Math.floor(r() * 5), gap = r() < 0.5 ? 2 : 3, ib = (ia + gap) % 5, vals = Array(5).fill(0);
      vals[ia] = aBig ? big : s; vals[ib] = aBig ? s : big;
      let j = 0; for (let i = 0; i < 5; i++) if (i !== ia && i !== ib) vals[i] = others[j++];
      return { vals, a: ia, b: ib, turn: r(), big: aBig ? 'A' : 'B' };
    });
  }
  const TAU = Math.PI * 2;
  /** A pie chart 200 units tall. */
  function pieSVG(q) {
    const cx = 170, cy = 100, R = 94, at = (u, k) => [f(cx + R * k * Math.sin(u * TAU)), f(cy - R * k * Math.cos(u * TAU))]; let c = q.turn || 0, g = '', t = '';
    q.vals.forEach((v, i) => { const a = c, b = c + v / 100; c = b; const [x0, y0] = at(a, 1), [x1, y1] = at(b, 1), on = i === q.a || i === q.b;
      g += `<path class="es-p${on ? ' on' : ''}" d="M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 ${v > 50 ? 1 : 0} 1 ${x1} ${y1}z"/>`;
      if (on) { const [x, y] = at((a + b) / 2, 0.66); t += `<text class="es-ab" x="${x}" y="${f(y + 6)}" text-anchor="middle">${i === q.a ? 'A' : 'B'}</text>`; } });
    return g + t;
  }
  /** The same numbers as bars from one line, 4.4 units for each percentage point. */
  function barSVG(q) {
    let g = '';
    q.vals.forEach((v, i) => { const on = i === q.a || i === q.b, h = Math.min(178, v * 4.4), x = 40 + i * 54; g += `<path class="es-p${on ? ' on' : ''}" style="stroke:none" d="M${x} 178v${f(-h)}h44v${f(h)}z"/>`; if (on) g += `<text class="es-un" x="${x + 22}" y="197" text-anchor="middle">${i === q.a ? 'A' : 'B'}</text>`; });
    return `${g}<path class="es-base" d="M32 178H308"/>`;
  }
  const picture = (form, q) => (form === 'bar' ? barSVG(q) : pieSVG(q));
  const NAMES = { pie: ['A pie chart', 'pie charts'], bar: ['A bar graph', 'bar graphs'] };

  S.rig('eyerig', (host, cfg, api) => {
    const form = cfg.form === 'bar' ? 'bar' : 'pie';
    let k = cfg.k != null ? cfg.k : 3, d = DIFFS[k], round = 0, pics = null, i = 0, right = 0, done = false, off = false, note = '';
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 204" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    const two = el('div', 'es-two', '<button class="btn" type="button" data-pick="A">A is larger</button><button class="btn" type="button" data-pick="B">B is larger</button>'); w.appendChild(two);
    const lab = el('div', 'rg-small', 'Percentage points apart'); w.appendChild(lab);
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Closer together">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Further apart">+</button>'); w.appendChild(ctl);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Start ten pictures</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), small = el('div', 'rg-small'); w.appendChild(small);
    const busy = () => !!pics && !done;
    function draw() {
      if (busy()) { svg.innerHTML = picture(form, pics[i]); svg.setAttribute('aria-label', `${NAMES[form][0]} with two parts marked A and B. Judge by eye which is larger.`); }
      else { svg.innerHTML = `<rect class="es-tray" x="6" y="6" width="328" height="192" rx="8"/><text class="es-k" x="170" y="92" text-anchor="middle">${done ? `${right} right out of ${TEN}` : `Ten ${NAMES[form][1]}`}</text><text class="es-l" x="170" y="116" text-anchor="middle">${done ? `with A and B ${d} ${d === 1 ? 'point' : 'points'} apart` : 'Which is larger, A or B?'}</text>`; svg.setAttribute('aria-label', done ? `You were right ${right} times out of ${TEN}.` : `Ten ${NAMES[form][1]} are waiting.`); }
      read.innerHTML = busy() ? `<span>Picture</span><b>${i + 1} of ${TEN}</b>` : `<span>Right, out of ${TEN}</span><b>${done ? right : '…'}</b>`;
      two.hidden = !busy(); two.style.display = busy() ? '' : 'none';
      [lab, ctl, row].forEach((x) => { x.style.display = busy() ? 'none' : ''; });
      ctl.querySelector('.val').textContent = d;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || k <= 0; up.disabled = off || k >= DIFFS.length - 1;
      go.disabled = off; go.textContent = done ? 'Test this one again' : 'Start ten pictures';
      two.querySelectorAll('button').forEach((b) => { b.disabled = off; });
      small.textContent = note || (busy() ? 'By eye alone: no ruler and no fingers. Take as long as you like, and guess when you cannot tell.' : 'In every picture the two parts are this many percentage points apart. The score is yours, and nobody else’s.');
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const j = k + +b.dataset.d; if (j < 0 || j >= DIFFS.length) return; k = j; d = DIFFS[k]; done = false; pics = null; note = ''; draw(); api.changed(); });
    go.addEventListener('click', () => { if (off || busy()) return; round++; pics = picsOf(form, d, round); i = 0; right = 0; done = false; note = ''; draw(); api.changed(); two.firstChild.focus({ preventScroll: true }); });
    two.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-pick]'); if (!b || off || !busy()) return;
      if (b.dataset.pick === pics[i].big) right++;
      if (++i >= TEN) { done = true; draw(); api.changed(); go.focus({ preventScroll: true }); } else draw();
    });
    draw(); const shown = () => (busy() ? pics[i].big : ''); S.estimate.shown = shown; // for the tests, which have no eyes
    // Show me fills the table with made up scores, and says so: nobody can lend him a pair of eyes
    const SAMPLE = form === 'bar' ? [9, 10, 10, 10, 10] : [6, 7, 8, 9, 10];
    return {
      read: () => (done ? { x: d, y: right } : null),
      at(v) { const j = DIFFS.indexOf(v); if (j === -1) return null; note = 'The scores you did not take are made up, to show what the table looks like. Your own would be better.'; draw(); return { x: v, y: SAMPLE[j] }; },
      set() { return null; }, lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /** His scores with each form, added up over the differences he tried with both: { n, pie, bar }. */
  function both(lab) {
    const B = Object.fromEntries((lab.data2 || []).map((r) => [r.x, r.y])), P = (lab.data || []).filter((r) => B[r.x] != null);
    return { n: P.length, pie: P.reduce((a, r) => a + r.y, 0), bar: P.reduce((a, r) => a + B[r.x], 0) };
  }
  /** Straight pieces from one reading to the next, for a graph with no rule behind it. */
  function joined(rows, x) {
    const d = (rows || []).slice().sort((a, b) => a.x - b.x);
    for (let i = 1; i < d.length; i++) if (x >= d[i - 1].x - 1e-9 && x <= d[i].x + 1e-9) return d[i - 1].y + ((d[i].y - d[i - 1].y) * (x - d[i - 1].x)) / (d[i].x - d[i - 1].x);
    return NaN;
  }

  /* one picture as a still figure: { form: 'pie' or 'bar', vals: five parts of 100, a, b: which parts are A and B, turn } */
  S.widget('twoparts', (host, cfg) => {
    const w = el('div', 'rg'); host.appendChild(w); const Q = { vals: cfg.vals, a: cfg.a, b: cfg.b, turn: cfg.turn };
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 204" role="img" aria-label="${NAMES[cfg.form === 'bar' ? 'bar' : 'pie'][0]} of five parts, two of them marked A and B.">${picture(cfg.form, Q)}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /** The smallest difference from which every score is at least 9, or null: where his eyes can tell. */
  function tells(lab) { const d = (lab.data || []).slice().sort((a, b) => b.x - a.x); let at = null; for (const r of d) { if (r.y < 9) break; at = r.x; } return at; }
  /** Which prediction that supports: 1 point, 2 or 3, 5, 8 or more. */
  const band = (lab) => { const t = tells(lab); return t === 1 ? 0 : t === 2 || t === 3 ? 1 : t === 5 ? 2 : 3; };
  const says = (lab) => { const t = tells(lab); return t == null ? 'Even at 8 points apart you were right fewer than 9 times out of 10. That tells you something about slices, and nothing bad about you.' : t === 1 ? 'You were right at least 9 times out of 10 even at 1 point apart. That is a sharp pair of eyes.' : `Your score reached 9 and stayed there from ${t} points apart. Closer than that, your eyes were partly guessing, so a pie chart drawn for you should not lean on a smaller difference.`; };

  S.estimate = { SIZES, PONDS, MARKED, marksIn, DIFFS, picsOf, both, joined, tells, band, says };
})();
