/* =========================================================
   Secondary Studio test bench: FADE
   Mathematics, completing the square.
   Backward fading worked examples (Renkl and Atkinson), with
   the area model and the graph beside the algebra. Steps the
   student needed shown come back worked once, then fade again.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;
  const ID = 'fade';
  const MINUS = '−';
  const FSLASH = '⁄';

  /* ---------- problems and the fading schedule ---------- */
  const PROBLEMS = [
    { a: 1, b: 6, c: 5, label: 'Worked example' },
    { a: 1, b: -8, c: 3, label: 'The last step is yours' },
    { a: 1, b: 4, c: -7, label: 'The last two steps are yours' },
    { a: 1, b: 10, c: 21, label: 'All four steps are yours' },
    { a: 1, b: 5, c: 1, label: 'Stretch: fractions' },
    { a: 2, b: 12, c: 7, label: 'Stretch, A Maths: a leading 2' },
  ];
  const SCHEDULE = [[], ['d'], ['c', 'd'], ['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd']];
  const STEPS = ['a', 'b', 'c', 'd'];

  function derive(P, i) {
    const inner = P.b / P.a;          // coefficient of x once the leading number is taken out
    const p = inner / 2;              // the number in the bracket
    const p2 = p * p;
    const q = P.c - P.a * p2;         // the number outside the bracket
    return Object.assign({ i, inner, p, p2, q, x0: -p }, P);
  }

  /* ---------- numbers ---------- */
  function frac(v) {
    for (let d = 1; d <= 12; d++) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-9) return [Math.round(n), d]; }
    return [v, 1];
  }
  const near = (x, y) => Math.abs(x - y) < 1e-9;
  /** unsigned ascii token: 3, or {5/2} for a stacked fraction */
  function asc(v) { const [n, d] = frac(Math.abs(v)); return d === 1 ? String(n) : `{${n}/${d}}`; }
  /** signed value: -4, {5/2} */
  const val = (v) => (v < 0 ? '-' : '') + asc(v);
  /** joining term: " + 3", " - 4" */
  const sgn = (v) => (v < 0 ? ' - ' : ' + ') + asc(v);
  /** plain text with the true minus and the fraction slash, for SVG labels */
  function txt(v) { const [n, d] = frac(Math.abs(v)); return (v < 0 ? MINUS : '') + (d === 1 ? String(n) : n + FSLASH + d); }
  const xco = (k) => (Math.abs(k) === 1 ? 'x' : asc(k) + 'x');
  const term = (k) => (k < 0 ? '-' : '') + xco(k);
  const xterm = (k) => (k < 0 ? ' - ' : ' + ') + xco(k);
  const lead = (a) => (a === 1 ? '' : String(a));
  const poly = (P) => `${lead(P.a)}x^2${xterm(P.b)}${sgn(P.c)}`;
  const innerPoly = (P) => `x^2${xterm(P.inner)}`;
  const br = (p) => `(x${sgn(p)})`;

  /** Accepts 3, +3, -4, −4, - 4, 5/2, -(5/2), 2.5, .5 ; null when it is not a number. */
  function parseNum(raw) {
    let s = String(raw || '').trim().replace(/[−–—]/g, '-').replace(/\s+/g, '');
    if (!s) return null;
    let sign = 1;
    while (s[0] === '+' || s[0] === '-') { if (s[0] === '-') sign = -sign; s = s.slice(1); }
    s = s.replace(/^\((.*)\)$/, '$1');
    const m = s.match(/^(\d+(?:\.\d+)?|\.\d+)(?:\/(\d+(?:\.\d+)?))?$/);
    if (!m) return null;
    let v = parseFloat(m[1]);
    if (m[2]) { const d = parseFloat(m[2]); if (!d) return null; v /= d; }
    return sign * v;
  }

  /* ---------- typesetting ---------- */
  /** Tiny typesetter. Letters italic (from .math), digits and operators upright,
      ^2 as a real superscript, {n/d} as a stacked fraction, - as the true minus.
      Spaces do not break except before "=". */
  function M(src) {
    let out = '';
    const long = src.length > 26;
    for (let i = 0; i < src.length;) {
      const ch = src[i];
      if (ch === '^') { let j = i + 1, s = ''; while (j < src.length && /\d/.test(src[j])) s += src[j++]; out += `<sup class="up">${s}</sup>`; i = j; continue; }
      if (ch === '{') { const j = src.indexOf('}', i); const [n, d] = src.slice(i + 1, j).split('/'); out += `<span class="fd-frac up"><span>${n}</span><span>${d}</span></span>`; i = j + 1; continue; }
      if (ch === ' ') { let j = i; while (src[j] === ' ') j++; out += src[j] === '=' && long ? ' ' : '&nbsp;'; i = j; continue; }
      if (ch === '-') { out += `<span class="up">${MINUS}</span>`; i++; continue; }
      if (/[a-z]/i.test(ch)) { out += ch; i++; continue; }
      out += `<span class="up">${B.esc(ch)}</span>`; i++;
    }
    return `<span class="math">${out}</span>`;
  }
  /** Same idea for SVG text: tspans, fraction slash instead of stacking. */
  function svgText(str) {
    let out = '';
    for (let i = 0; i < str.length;) {
      const ch = str[i];
      if (ch === '^') { let j = i + 1, s = ''; while (j < str.length && /\d/.test(str[j])) s += str[j++]; out += `<tspan class="up" baseline-shift="super" font-size="70%">${s}</tspan>`; i = j; continue; }
      if (/[a-z]/i.test(ch)) { out += ch; i++; continue; }
      let j = i, s = '';
      while (j < str.length && !/[a-z^]/i.test(str[j])) s += str[j++];
      out += `<tspan class="up">${B.esc(s.replace(/-/g, MINUS))}</tspan>`; i = j;
    }
    return out;
  }
  const lab = (str, x, y, cls, anchor) => `<text class="fd-m ${cls || ''}" x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${svgText(str)}</text>`;
  const note = (str, x, y, cls, anchor) => `<text class="fd-t ${cls || ''}" x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${B.esc(str)}</text>`;

  /* ---------- the four steps of one problem ---------- */
  function stepDef(P, s) {
    const ip = innerPoly(P);
    if (s === 'a') {
      if (P.a === 1) return {
        title: `Halve the coefficient of ${M('x')}`,
        lines: [[{ t: 'Half of ' }, { m: val(P.b) }, { t: ' is ' }, { i: 0 }]],
        inputs: [{ e: P.p, kind: 'plain', label: 'Half of the coefficient of x' }],
        reason: `${M(br(P.p) + '^2')} has a middle term of ${M(term(P.b))}, so the number in the bracket is half of ${M(val(P.b))}.`,
      };
      return {
        title: `Take out the ${P.a}, then halve`,
        lines: [[{ m: `${poly(P)} = ${P.a}(${ip})${sgn(P.c)}` }], [{ t: 'Half of ' }, { m: val(P.inner) }, { t: ' is ' }, { i: 0 }]],
        inputs: [{ e: P.p, kind: 'plain', label: 'Half of the coefficient of x inside the bracket' }],
        reason: `Taking the ${P.a} out of the ${M('x')} terms leaves ${M('x^2')} on its own inside the bracket, where the method works exactly as before.`,
      };
    }
    if (s === 'b') return {
      title: `Write ${M(ip)} as a square, minus the extra`,
      lines: [[{ m: `${ip} = (x` }, { i: 0 }, { m: ')^2 - ' }, { i: 1 }]],
      inputs: [
        { e: P.p, kind: 'signed', label: 'The number in the bracket, with its sign' },
        { e: P.p2, kind: 'plain', label: 'The extra amount to take away' },
      ],
      reason: `${M(br(P.p) + '^2 = ' + ip + ' + ' + asc(P.p2))}, which is ${M(asc(P.p2))} more than ${M(ip)}, so take ${M(asc(P.p2))} away.`,
    };
    if (s === 'c') {
      if (P.a === 1) return {
        title: 'Bring in the constant',
        lines: [[{ m: `${poly(P)} = ${br(P.p)}^2 - ${asc(P.p2)}${sgn(P.c)}` }], [{ m: `= ${br(P.p)}^2` }, { i: 0 }]],
        inputs: [{ e: P.q, kind: 'signed', label: 'The number outside the bracket, with its sign' }],
        reason: `Only the numbers outside the bracket combine: ${M('-' + asc(P.p2) + sgn(P.c) + ' = ' + val(P.q))}.`,
      };
      return {
        title: 'Multiply back, then bring in the constant',
        lines: [
          [{ m: `${poly(P)} = ${P.a}[${br(P.p)}^2 - ${asc(P.p2)}]${sgn(P.c)}` }],
          [{ m: `= ${P.a}${br(P.p)}^2 - ${asc(P.a * P.p2)}${sgn(P.c)}` }],
          [{ m: `= ${P.a}${br(P.p)}^2` }, { i: 0 }],
        ],
        inputs: [{ e: P.q, kind: 'signed', label: 'The number outside the bracket, with its sign' }],
        reason: `The ${P.a} multiplies the ${M('-' + asc(P.p2))} as well: ${M(`${P.a} × (-${asc(P.p2)})${sgn(P.c)} = ${val(P.q)}`)}.`,
      };
    }
    const sq = `${lead(P.a)}${br(P.p)}^2`;
    return {
      title: 'Read off the turning point',
      lines: [[{ t: 'Turning point ' }, { m: '(' }, { i: 0 }, { m: ', ' }, { i: 1 }, { m: ')' }], [{ t: 'It is a ' }, { ch: true }, { t: ' point.' }]],
      inputs: [
        { e: P.x0, kind: 'plain', label: 'x coordinate of the turning point' },
        { e: P.q, kind: 'plain', label: 'y coordinate of the turning point' },
      ],
      reason: `${M(sq)} is never negative, so ${M('y')} is least when ${M('x' + sgn(P.p) + ' = 0')}, that is ${M('x = ' + val(P.x0))}; then ${M('y = ' + val(P.q))}.`,
    };
  }

  const setInner = (spec) => (spec.kind === 'signed' ? M(sgn(spec.e)) : M(val(spec.e)));
  const settledHTML = (spec, shown) => `<span class="fd-set${shown ? ' shown' : ''}">${setInner(spec)}</span>`;
  function renderParts(parts, mode, def) {
    return parts.map((pt) => {
      if (pt.t != null) return B.esc(pt.t);
      if (pt.m != null) return M(pt.m);
      if (pt.i != null) {
        const spec = def.inputs[pt.i];
        if (mode === 'worked') return settledHTML(spec);
        return `<input class="field num fd-in" data-i="${pt.i}" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="${B.esc(spec.label)}">`;
      }
      if (pt.ch) {
        if (mode === 'worked') return '<span class="fd-set">minimum</span>';
        return '<span class="seg fd-choice" role="group" aria-label="Minimum or maximum"><button type="button" data-ch="min" aria-pressed="false">minimum</button><button type="button" data-ch="max" aria-pressed="false">maximum</button></span>';
      }
      return '';
    }).join('');
  }
  const linesHTML = (def, mode) => def.lines.map((l) => `<div class="fd-eq">${renderParts(l, mode, def)}</div>`).join('');

  /* ---------- hints: each one points at the specific slip ---------- */
  function hint(P, s, k, v, e) {
    const ap2 = P.a * P.p2;
    if (s === 'a') {
      if (P.a !== 1 && near(v, P.b)) return `Take the ${P.a} out first: inside the bracket the coefficient of ${M('x')} is ${M(val(P.inner))}.`;
      if (near(v, P.inner)) return 'That is the whole coefficient. The bracket needs half of it.';
      if (near(v, -e)) return `Check the sign: half of ${M(val(P.inner))} keeps its sign.`;
      return `Halve the number in front of ${M('x')}, as in step a of the worked example.`;
    }
    if (s === 'b' && k === 0) {
      if (near(v, -e)) return `Expand your bracket in your head: its middle term must come out as ${M(term(P.inner))}, sign included.`;
      if (near(v, P.inner)) return 'Inside the bracket goes half the coefficient, the number from step a.';
      return 'The bracket holds the number from step a, with its sign.';
    }
    if (s === 'b' && k === 1) {
      if (near(v, -e)) return 'The minus sign is already written in front of the box. Enter the amount itself.';
      if (near(Math.abs(v), Math.abs(P.p))) return 'That is the number in the bracket. Squaring the bracket adds its square, so square it.';
      if (near(Math.abs(v), Math.abs(P.inner))) return 'That number makes the middle term. The extra part is the bracket number squared.';
      return `Expand ${M(br(P.p) + '^2')}: which number appears that ${M(innerPoly(P))} did not have?`;
    }
    if (s === 'c') {
      if (near(v, P.c + ap2)) return `You added it. The bracket brought in an extra ${M(asc(ap2))}, so it has to be taken away.`;
      if (P.a !== 1 && near(v, P.c - P.p2)) return `The ${P.a} multiplies everything in the square bracket, so the ${M('-' + asc(P.p2))} becomes ${M('-' + asc(ap2))}.`;
      if (near(v, -ap2)) return `Do not leave out the ${M(val(P.c))} from the original expression.`;
      if (near(v, -e)) return `Check the signs: you are working out ${M('-' + asc(ap2) + sgn(P.c))}.`;
      return `Combine only the numbers outside the bracket: ${M('-' + asc(ap2))} and ${M(val(P.c))}.`;
    }
    if (s === 'd' && k === 0) {
      if (near(v, P.p)) return `The bracket is zero when ${M('x' + sgn(P.p) + ' = 0')}. Solve that for ${M('x')}.`;
      return `${M('y')} is least when the bracket is zero. Which value of ${M('x')} makes ${M(br(P.p))} zero?`;
    }
    if (s === 'd' && k === 1) {
      if (near(v, -e)) return `Check the sign: with the bracket at zero, ${M('y')} is just the number outside it.`;
      return `Put ${M('x = ' + val(P.x0))} in: the bracket vanishes, leaving the number outside it.`;
    }
    return `Can ${M(lead(P.a) + br(P.p) + '^2')} ever be negative? Then can ${M('y')} ever go below ${M(val(P.q))}?`;
  }

  /* ---------- the area model ---------- */
  function areaSVG(P) {
    const L = 200, ap = Math.abs(P.p), pos = P.p > 0;
    const k = pos ? Math.min(0.55 * L / ap, 26) : Math.min(0.38 * L / ap, 26);
    const w = Math.round(ap * k * 10) / 10;
    const pT = txt(ap), p2T = txt(P.p2), bT = txt(Math.abs(P.inner));
    const defs = '<defs><pattern id="fd-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="fd-hl" x1="0" y1="0" x2="0" y2="7"/></pattern></defs>';
    if (pos) {
      return {
        vb: [-48, -40, L + 2 * w + 48 + 16, L + w + 40 + 50],
        body: `${defs}
          <rect class="fd-sq" x="0" y="0" width="${L}" height="${L}"/>
          <rect class="fd-strip" x="${L}" y="0" width="${w}" height="${L}"/>
          <g class="fd-swing" data-a="${L + w},0,0" data-b="0,${L + w},-90"><rect class="fd-strip" x="0" y="0" width="${w}" height="${L}"/></g>
          <rect class="fd-comb only0" x="${L}" y="0" width="${2 * w}" height="${L}"/>
          <rect class="fd-corner on2" x="${L}" y="${L}" width="${w}" height="${w}"/>
          <rect class="fd-outline on2" x="0" y="0" width="${L + w}" height="${L + w}"/>
          ${lab('x^2', L / 2, L / 2 + 7, 'fd-big')}
          ${lab('x', L / 2, -14)}${lab('x', -14, L / 2 + 6, '', 'end')}
          <g class="only0">${lab(bT, L + w, -14)}${lab(bT + 'x', L + w, L / 2 + 6)}</g>
          <g class="on1">${lab(pT, L + w / 2, -14)}${lab(pT, -14, L + w / 2 + 6, '', 'end')}${lab(pT + 'x', L + w / 2, L / 2 + 6)}${lab(pT + 'x', L / 2, L + w / 2 + 6)}</g>
          <g class="on2">${lab(p2T, L + w / 2, L + w / 2 + 6, 'fd-c')}
            <path class="fd-dim" d="M0 ${L + w + 12}v10M0 ${L + w + 17}H${L + w}M${L + w} ${L + w + 12}v10"/>
            ${lab('x + ' + pT, (L + w) / 2, L + w + 40)}</g>`,
      };
    }
    return {
      vb: [-48, -40, L + 48 + 30, L + 40 + 46],
      body: `${defs}
        <rect class="fd-sq" x="0" y="0" width="${L}" height="${L}"/>
        <rect class="fd-cut" x="${L - w}" y="0" width="${w}" height="${L}"/>
        <g class="fd-swing" data-a="${L - 2 * w},0,0" data-b="0,${w},-90"><rect class="fd-cut" x="0" y="0" width="${w}" height="${L}"/></g>
        <rect class="fd-comb cut only0" x="${L - 2 * w}" y="0" width="${2 * w}" height="${L}"/>
        <rect class="fd-outline on2" x="0" y="${w}" width="${L - w}" height="${L - w}"/>
        <rect class="fd-corner on2" x="${L - w}" y="0" width="${w}" height="${w}"/>
        ${lab('x', L / 2, -14)}${lab('x', -14, L / 2 + 6, '', 'end')}
        <g class="only0">${lab('x^2', (L - 2 * w) / 2, L / 2 + 7, 'fd-big')}${lab(bT, L - w, L + 24)}${lab('-' + bT + 'x', L - w, L / 2 + 6)}</g>
        <g class="on1">${lab(pT, L - w / 2, L + 24)}${lab(pT, -14, w / 2 + 6, '', 'end')}${lab('-' + pT + 'x', L - w / 2, (L + w) / 2 + 6)}${lab('-' + pT + 'x', (L - w) / 2, w / 2 + 6)}</g>
        <g class="on2">${lab(p2T, L - w / 2, w / 2 - 2, 'fd-c')}${note('twice', L - w / 2, w / 2 + 22, 'fd-c')}
          ${lab('(x - ' + pT + ')^2', (L - w) / 2, (L + w) / 2 + 7, 'fd-big')}${lab('x - ' + pT, (L - w) / 2, L + 24)}</g>`,
    };
  }

  function captions(P) {
    const ip = innerPoly(P), ap = Math.abs(P.p);
    const outside = P.a === 1
      ? `Outside the square: ${M('-' + asc(P.p2) + sgn(P.c) + ' = ' + val(P.q))}.`
      : `Doubled, then the constant: ${M(`${P.a} × (-${asc(P.p2)})${sgn(P.c)} = ${val(P.q)}`)}.`;
    const last = `The square part is never negative, so the least value is ${M(val(P.q))}.`;
    if (P.p > 0) {
      const first = `${M(ip)} is a square and a strip of area ${M(term(P.inner))}.`;
      return [
        P.a === 1 ? first : `Inside the bracket, ${first} The whole picture counts ${P.a === 2 ? 'twice' : P.a + ' times'}.`,
        `Halve the strip and swing one half underneath: two strips of ${M(term(P.p))}.`,
        `One corner, ${M(asc(ap))} by ${M(asc(ap))}, is missing. Filling it makes ${M(br(P.p) + '^2')}, so take away the ${M(asc(P.p2))} you added.`,
        outside, last,
      ];
    }
    return [
      `${M(ip)}: take a strip of area ${M(term(-P.inner))} away from the square.`,
      `Split it into two strips of ${M(term(ap))}, one down the side and one along the top.`,
      `The strips overlap in a ${M(asc(ap))} by ${M(asc(ap))} corner, so it is taken away twice. The square left is ${M(br(P.p) + '^2')}, which is ${M(asc(P.p2))} more than ${M(ip)}.`,
      outside, last,
    ];
  }

  /* ---------- the graph ---------- */
  function graphSVG(P) {
    const W = 360, H = 220, ml = 14, mr = 14, mt = 14, mb = 12;
    const { x0, q, a } = P;
    const xmin = Math.min(x0 - 3.5, -1), xmax = Math.max(x0 + 3.5, 1);
    const ymin = Math.min(q, 0) - 3, ymax = Math.max(q + 9 * a, 0) + 1.5;
    const sx = (x) => ml + (x - xmin) / (xmax - xmin) * (W - ml - mr);
    const sy = (y) => mt + (ymax - y) / (ymax - ymin) * (H - mt - mb);
    let d = '';
    for (let t = 0; t <= 140; t++) { const x = xmin + t / 140 * (xmax - xmin); d += (t ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(a * (x - x0) ** 2 + q).toFixed(1); }
    const vx = sx(x0), vy = sy(q), ox = sx(0), oy = sy(0);
    const anchor = vx < 70 ? 'start' : vx > W - 70 ? 'end' : 'middle';
    return `<defs><clipPath id="fd-clip"><rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}"/></clipPath></defs>
      <g class="fd-axes">
        <line class="fd-axis" x1="${ml}" y1="${oy}" x2="${W - mr}" y2="${oy}"/>
        <line class="fd-axis" x1="${ox}" y1="${mt}" x2="${ox}" y2="${H - mb}"/>
        ${lab('x', W - mr - 4, oy - 8, 'fd-ax', 'end')}${lab('y', ox + 8, mt + 12, 'fd-ax', 'start')}
      </g>
      <g class="on4">
        <line class="fd-guide" x1="${vx}" y1="${vy}" x2="${vx}" y2="${oy}"/>
        <line class="fd-guide" x1="${vx}" y1="${vy}" x2="${ox}" y2="${vy}"/>
      </g>
      <path class="fd-curve" clip-path="url(#fd-clip)" d="${d}"/>
      <g class="on4">
        <circle class="fd-vtx" cx="${vx}" cy="${vy}" r="4.5"/>
        ${note(`minimum (${txt(x0)}, ${txt(q)})`, vx, vy + 22, 'fd-vl', anchor)}
      </g>`;
  }

  /* ---------- the self explanation at the key step of the worked example ---------- */
  const SE_OPTS = [
    { id: 'rule', html: 'Because completing the square always subtracts a number to balance the equation.',
      fb: `There is a reason behind that rule. Expand ${M('(x + 3)^2')} and compare it with ${M('x^2 + 6x')}: what is left over?` },
    { id: 'right', right: true, html: `Because ${M('(x + 3)^2')} is ${M('x^2 + 6x + 9')}, which has an extra 9 that ${M('x^2 + 6x')} did not have.`,
      fb: `Yes. Taking the 9 away leaves exactly ${M('x^2 + 6x')}: the form changes, the value does not.` },
    { id: 'root', html: `Because ${M('x = 9')} makes the expression zero.`,
      fb: `That mixes two ideas. Expand ${M('(x + 3)^2')}: which term does it have that ${M('x^2 + 6x')} does not?` },
  ];
  function seFallback(text) {
    const t = String(text || '').toLowerCase();
    if (/expand|\+ ?9|extra|more than|left over|leftover|adds?|added/.test(t)) return 'You have found where the 9 comes from. Test it on a new case: if the bracket were (x + 5)², what would you take away, and why that number?';
    if (/balance|always|rule|have to|must|formula/.test(t)) return 'That says what to do, not why. Expand (x + 3)² in full: which term in your answer is not in x² + 6x?';
    return 'Start from the bracket. What do you get when you expand (x + 3)², and how does it compare with x² + 6x?';
  }
  const SE_SYSTEM = B.VOICE + ' Context: the student is learning to complete the square (Singapore G3 Mathematics). In the worked example x² + 6x + 5, the step shown is x² + 6x = (x + 3)² − 9, and they were asked why 9 is subtracted. The understanding to reach: (x + 3)² expands to x² + 6x + 9, which is 9 more than x² + 6x, so subtracting 9 keeps the expression equal; completing the square changes the form, not the value. Respond to their explanation with one probing question that moves them one step closer. If they already have it, ask them to apply it to (x + 5)². Do not state the full reason yourself. Write maths in plain text such as (x + 3)².';

  /* ---------- the mode ---------- */
  B.register({
    id: ID,
    mount(root) {
      const store = B.store.mode(ID);
      const rafs = new Set();
      let idx = Math.max(0, Math.min(PROBLEMS.length - 1, +store.get('idx', 0) || 0));
      let need = new Set(store.get('need', []));
      const done = new Set(store.get('done', []));
      let st = null;
      let goKind = '';

      root.innerHTML = B.modeHead({
        kicker: B.META.fade.topic,
        title: 'Watch, then take over',
        lede: 'Six problems. The first is fully worked; after that the steps hand over to you, one at a time.',
      }) + `
        <div class="fd-grid">
          <div class="fd-work">
            <div class="fd-prog"><div class="fd-dots" role="group" aria-label="Problems"></div><span class="fd-count small"></span></div>
            <div class="fd-prob"></div>
            <ol class="fd-steps"></ol>
            <div class="fd-act"><button class="btn primary" type="button" data-go></button><p class="fd-sum" aria-live="polite"></p></div>
          </div>
          <div class="fd-pics">
            <figure class="fd-fig"><svg class="fd-area" role="img" aria-label="Area model of completing the square"></svg><figcaption class="fd-cap" aria-live="polite"></figcaption></figure>
            <figure class="fd-fig"><svg class="fd-graph" viewBox="0 0 360 220" role="img" aria-label="Graph of the quadratic"></svg><figcaption class="fd-cap fd-gcap"></figcaption></figure>
          </div>
        </div>`;
      const $ = (s) => root.querySelector(s);
      const dots = $('.fd-dots'), count = $('.fd-count'), prob = $('.fd-prob'), steps = $('.fd-steps');
      const go = $('[data-go]'), sum = $('.fd-sum');
      const area = $('.fd-area'), cap = $('.fd-cap'), graph = $('.fd-graph'), gcap = $('.fd-gcap');
      const stepEl = (s) => steps.querySelector(`[data-s="${s}"]`);

      function setGo(kind, label, disabled) {
        goKind = kind;
        go.textContent = label;
        go.disabled = !!disabled;
        go.className = 'btn ' + (kind === 'check' ? 'subj' : 'primary');
      }

      function renderProg() {
        dots.innerHTML = PROBLEMS.map((p, i) => `<button type="button" class="fd-dot${done.has(i) ? ' done' : ''}${i === idx ? ' cur' : ''}" data-p="${i}" aria-label="Problem ${i + 1}: ${B.esc(p.label)}${done.has(i) ? ', done' : ''}"${i === idx ? ' aria-current="step"' : ''}></button>`).join('');
        count.textContent = `Problem ${idx + 1} of ${PROBLEMS.length}`;
      }

      /* ----- load one problem ----- */
      function load(i) {
        idx = i; store.set('idx', i);
        const P = derive(PROBLEMS[i], i);
        const sched = SCHEDULE[i];
        const reinforced = new Set(sched.filter((s) => need.has(s)));
        const blanks = new Set(sched.filter((s) => !need.has(s)));
        need = new Set(); store.set('need', []);
        st = { P, blanks, reinforced, cur: 0, solved: {}, misses: {}, defs: {}, seDone: false, drawn: false, caps: captions(P) };
        STEPS.forEach((s) => { st.defs[s] = stepDef(P, s); });
        renderProg();
        prob.innerHTML = `<p class="fd-plabel">${B.esc(P.label)}</p><h2 class="fd-expr">${M(poly(P))}</h2><p class="small">Complete the square, then find the turning point of ${M('y = ' + poly(P))}.</p>`;
        steps.innerHTML = STEPS.map((s) => `<li class="fd-step" data-s="${s}" data-state="todo">
            <span class="fd-letter">${s}</span>
            <div class="fd-head"><span class="fd-title">${st.defs[s].title}</span><span class="fd-tag"></span></div>
            <div class="fd-body"></div></li>`).join('');
        sum.textContent = '';
        buildPics();
        if (i === 0) setGo('next', 'Show the first step');
        else { setGo('check', 'Check', true); requestAnimationFrame(() => requestAnimationFrame(() => advance(true))); }
      }

      /* ----- move through the steps ----- */
      function advance(initial) {
        while (st.cur < 4) {
          const s = STEPS[st.cur];
          if (st.blanks.has(s)) { activate(s, initial); return; }
          revealWorked(s);
          st.cur++; setStage(st.cur);
          if (st.P.i === 0 && st.cur < 4) {
            if (s === 'b' && !st.seDone) { addSE(); setGo('next', 'Next step', true); }
            else setGo('next', 'Next step');
            return;
          }
        }
        finish();
      }

      function revealWorked(s) {
        const li = stepEl(s), def = st.defs[s];
        li.dataset.state = 'worked';
        const tag = li.querySelector('.fd-tag');
        tag.textContent = st.reinforced.has(s) ? 'worked again, since you asked to see it' : st.P.i === 0 ? '' : 'worked';
        tag.className = 'fd-tag' + (st.reinforced.has(s) ? ' again' : '');
        li.querySelector('.fd-body').innerHTML = linesHTML(def, 'worked') + `<p class="fd-reason">${def.reason}</p>`;
      }

      function activate(s, initial) {
        const li = stepEl(s), def = st.defs[s];
        li.dataset.state = 'active';
        li.querySelector('.fd-body').innerHTML = linesHTML(def, 'blank') + '<div class="fd-fb" aria-live="polite"></div>';
        setGo('check', 'Check');
        const first = li.querySelector('.fd-in');
        if (first) first.focus({ preventScroll: !!initial });
        if (!initial) li.scrollIntoView({ block: 'nearest', behavior: B.reducedMotion() ? 'auto' : 'smooth' });
      }

      function settle(el, html, shown) {
        const span = document.createElement('span');
        span.className = 'fd-set' + (shown ? ' shown' : ' fresh');
        span.innerHTML = html;
        el.replaceWith(span);
      }
      function specFor(inp) { return st.defs[STEPS[st.cur]].inputs[+inp.dataset.i]; }

      function afterSettle() {
        const li = stepEl(STEPS[st.cur]);
        const next = li.querySelector('.fd-in');
        if (next) { next.focus(); return; }
        const ch = li.querySelector('.fd-choice button');
        if (ch) { ch.focus(); return; }
        stepComplete('you');
      }

      function checkInput(inp) {
        const s = STEPS[st.cur], k = +inp.dataset.i, spec = specFor(inp);
        const fb = stepEl(s).querySelector('.fd-fb');
        const v = parseNum(inp.value);
        if (v === null) {
          fb.innerHTML = `<p class="fd-hint">${inp.value.trim() ? `Type a number, for example ${MINUS}4 or 5/2.` : 'Fill in this box first.'}</p>`;
          inp.focus();
          return false;
        }
        if (near(v, spec.e)) {
          settle(inp, setInner(spec), false);
          fb.innerHTML = '';
          afterSettle();
          return true;
        }
        const key = s + k;
        st.misses[key] = (st.misses[key] || 0) + 1;
        inp.classList.add('wrong');
        inp.setAttribute('aria-invalid', 'true');
        showHint(s, hint(st.P, s, k, v, spec.e), st.misses[key] >= 2);
        inp.focus(); inp.select();
        return false;
      }

      function choose(btn) {
        const s = STEPS[st.cur];
        if (s !== 'd') return;
        const group = btn.closest('.fd-choice');
        if (btn.dataset.ch === 'min') {
          settle(group, 'minimum', false);
          stepEl(s).querySelector('.fd-fb').innerHTML = '';
          afterSettle();
          return;
        }
        st.misses.d2 = (st.misses.d2 || 0) + 1;
        btn.setAttribute('aria-pressed', 'true');
        showHint(s, hint(st.P, 'd', 2, 0, 0), st.misses.d2 >= 2);
      }

      function checkAll() {
        const li = stepEl(STEPS[st.cur]);
        const inputs = Array.from(li.querySelectorAll('.fd-in'));
        for (const inp of inputs) { if (!checkInput(inp)) return; }
        if (!stepEl(STEPS[st.cur]) || st.solved[STEPS[st.cur]]) return;
        const ch = li.querySelector('.fd-choice');
        if (ch) {
          li.querySelector('.fd-fb').innerHTML = '<p class="fd-hint">Now choose: is it a minimum or a maximum?</p>';
          ch.querySelector('button').focus();
        }
      }

      function showHint(s, html, canShow) {
        const fb = stepEl(s).querySelector('.fd-fb');
        fb.innerHTML = `<p class="fd-hint">${html}</p>
          <div class="row fd-hintrow">
            <button type="button" class="btn quiet small" data-glance aria-expanded="false">Glance at the worked example</button>
            ${canShow ? '<button type="button" class="btn small" data-show>Show this step</button>' : ''}
          </div>
          <div class="fd-glance" hidden></div>`;
      }

      function glance(btn) {
        const box = btn.closest('.fd-fb').querySelector('.fd-glance');
        const open = box.hidden;
        if (open && !box.innerHTML) {
          const s = STEPS[st.cur];
          const def = stepDef(derive(PROBLEMS[0], 0), s);
          box.innerHTML = `<p class="small">Worked example, step ${s}: ${def.title}</p>${linesHTML(def, 'worked')}<p class="fd-reason">${def.reason}</p>`;
        }
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      }

      function showStep() {
        const s = STEPS[st.cur], li = stepEl(s);
        li.querySelectorAll('.fd-in').forEach((inp) => settle(inp, setInner(specFor(inp)), true));
        const ch = li.querySelector('.fd-choice');
        if (ch) settle(ch, 'minimum', true);
        stepComplete('shown');
      }

      function stepComplete(how) {
        const s = STEPS[st.cur], li = stepEl(s);
        st.solved[s] = how;
        li.dataset.state = 'done';
        const fb = li.querySelector('.fd-fb');
        if (fb) fb.remove();
        const tag = li.querySelector('.fd-tag');
        tag.textContent = how === 'you' ? 'yours' : 'shown; it comes back worked next time';
        tag.className = 'fd-tag ' + how;
        li.querySelector('.fd-body').insertAdjacentHTML('beforeend', `<p class="fd-reason">${st.defs[s].reason}</p>`);
        if (how === 'shown') { need.add(s); store.set('need', Array.from(need)); }
        st.cur++; setStage(st.cur);
        advance(false);
      }

      function finish() {
        done.add(st.P.i); store.set('done', Array.from(done));
        renderProg();
        const n = st.blanks.size;
        const mine = Array.from(st.blanks).filter((s) => st.solved[s] === 'you').length;
        const shown = Array.from(st.blanks).some((s) => st.solved[s] === 'shown');
        let msg;
        if (n === 0) msg = 'That is the whole method, four steps. In the next problem the last step is yours.';
        else msg = `${mine} of ${n} step${n > 1 ? 's' : ''} on your own.` + (shown ? ' The step you asked to see comes back worked once, then fades again.' : '');
        if (st.P.i === PROBLEMS.length - 1) { msg += ' That is all six.'; setGo('restart', 'Start again'); }
        else setGo('nextprob', 'Next problem');
        sum.textContent = msg;
        go.focus({ preventScroll: true });
      }

      /* ----- self explanation ----- */
      function addSE() {
        const body = stepEl('b').querySelector('.fd-body');
        body.insertAdjacentHTML('beforeend', `<div class="fd-se">
            <p class="fd-seq">Why subtract ${B.esc(String(st.P.p2))}?</p>
            <div class="fd-opts">${SE_OPTS.map((o) => `<button type="button" class="btn fd-opt" data-opt="${o.id}">${o.html}</button>`).join('')}</div>
            <p class="fd-sefb" aria-live="polite"></p>
            <div class="fd-own" hidden>
              <label class="lab" for="fdOwn">Or put it in your own words, and the Coach will push it one step further</label>
              <textarea class="field" id="fdOwn" rows="2" maxlength="400" placeholder="The 9 is there because"></textarea>
              <div class="row"><button type="button" class="btn small" data-mic></button><button type="button" class="btn small subj" data-ask>Ask the Coach</button></div>
              <div class="fd-coach"></div>
            </div>
          </div>`);
        const ta = body.querySelector('#fdOwn');
        B.mic(body.querySelector('[data-mic]'), {
          onFinal: (t) => { ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + String(t).trim(); },
        });
      }
      function seChoose(btn) {
        const o = SE_OPTS.find((x) => x.id === btn.dataset.opt);
        btn.dataset.res = o.right ? 'right' : 'wrong';
        const se = btn.closest('.fd-se');
        se.querySelector('.fd-sefb').innerHTML = o.fb;
        se.querySelector('.fd-own').hidden = false;
        if (!st.seDone) { st.seDone = true; store.set('se', o.id); }
        if (goKind === 'next') go.disabled = false;
      }
      function ask(btn) {
        const se = btn.closest('.fd-se');
        const ta = se.querySelector('#fdOwn');
        const text = ta.value.trim().slice(0, 400);
        if (!text) { ta.focus(); return; }
        btn.disabled = true;
        B.probe(se.querySelector('.fd-coach'), {
          label: 'Coach', system: SE_SYSTEM, maxTokens: 300,
          prompt: `My explanation of why 9 is subtracted: ${text}`,
          fallback: () => seFallback(text),
        }).finally(() => { btn.disabled = false; });
      }

      /* ----- pictures ----- */
      function buildPics() {
        const A = areaSVG(st.P);
        area.setAttribute('viewBox', A.vb.join(' '));
        area.innerHTML = A.body;
        area.dataset.stage = '0';
        area.querySelectorAll('.fd-swing').forEach((g) => applySwing(g, 0));
        cap.innerHTML = st.caps[0];
        graph.innerHTML = graphSVG(st.P);
        graph.dataset.stage = '0';
        gcap.textContent = 'The turning point appears with the last step.';
      }
      function setStage(s) {
        area.dataset.stage = String(s);
        cap.innerHTML = st.caps[Math.min(s, 4)];
        const g = area.querySelector('.fd-swing');
        if (g) animateSwing(g, s >= 1 ? 1 : 0);
        if (s >= 4) drawGraph();
      }
      function applySwing(g, t) {
        const A = g.dataset.a.split(',').map(Number), Z = g.dataset.b.split(',').map(Number);
        const v = A.map((x, i) => x + (Z[i] - x) * t);
        g.setAttribute('transform', `translate(${v[0].toFixed(2)} ${v[1].toFixed(2)}) rotate(${v[2].toFixed(2)})`);
        g._t = t;
      }
      function animateSwing(g, to) {
        const from = g._t || 0;
        if (from === to) return;
        if (B.reducedMotion()) { applySwing(g, to); return; }
        const t0 = performance.now(), dur = 900;
        const step = (now) => {
          if (!g.isConnected) return;
          const u = Math.min(1, (now - t0) / dur);
          const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          applySwing(g, from + (to - from) * e);
          if (u < 1) { const id = requestAnimationFrame(step); rafs.add(id); }
        };
        const id = requestAnimationFrame(step); rafs.add(id);
      }
      function drawGraph() {
        graph.dataset.stage = '4';
        const P = st.P;
        gcap.innerHTML = `The lowest point of ${M('y = ' + poly(P))} is ${M(`(${val(P.x0)}, ${val(P.q)})`)}.`;
        if (st.drawn) return;
        st.drawn = true;
        const path = graph.querySelector('.fd-curve');
        if (!path || B.reducedMotion() || typeof path.getTotalLength !== 'function') return;
        const len = path.getTotalLength();
        path.style.transition = 'none';
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
        path.getBoundingClientRect();
        path.style.transition = '';
        path.style.strokeDashoffset = '0';
      }

      /* ----- events, all delegated to the mode root ----- */
      function onClick(ev) {
        const t = ev.target.closest('button');
        if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-go')) {
          if (goKind === 'next') advance(false);
          else if (goKind === 'check') checkAll();
          else if (goKind === 'nextprob') load(idx + 1);
          else if (goKind === 'restart') { done.clear(); store.set('done', []); load(0); }
        } else if (t.dataset.p != null) load(+t.dataset.p);
        else if (t.dataset.ch) choose(t);
        else if (t.hasAttribute('data-glance')) glance(t);
        else if (t.hasAttribute('data-show')) showStep();
        else if (t.dataset.opt) seChoose(t);
        else if (t.hasAttribute('data-ask')) ask(t);
      }
      function onKey(ev) {
        if (ev.key === 'Enter' && ev.target.classList && ev.target.classList.contains('fd-in')) { ev.preventDefault(); checkInput(ev.target); }
      }
      function onInput(ev) {
        if (ev.target.classList && ev.target.classList.contains('fd-in')) { ev.target.classList.remove('wrong'); ev.target.removeAttribute('aria-invalid'); }
      }
      root.addEventListener('click', onClick);
      root.addEventListener('keydown', onKey);
      root.addEventListener('input', onInput);

      load(idx);

      return () => {
        rafs.forEach((id) => cancelAnimationFrame(id));
        rafs.clear();
        root.removeEventListener('click', onClick);
        root.removeEventListener('keydown', onKey);
        root.removeEventListener('input', onInput);
      };
    },
  });
})();
