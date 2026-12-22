// Fresh numbers (app/fresh.js): draw every Maths quiz question many times and work each answer out again from the words
// on the screen, by a route of its own. Also checks that exactly one option is right, that every line of working in the
// reason is true, that numbers vary, that text is clean, and that the first set of numbers is the question as written.
// usage: node freshtest.cjs [draws=400] [--show=topic#i] [--list]
const { chromium } = require('playwright');
const APP = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';
const DRAWS = +(process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 400);
const SHOW = (process.argv.find((a) => a.startsWith('--show=')) || '').slice(7), LIST = process.argv.includes('--list');

/** Plain text that can be worked with: 2^3, 3/4, a true minus as -, x and ÷ as they are. */
const plain = (h) => String(h == null ? '' : h).replace(/(\d)\u00a0(?=\d{3}(?:\u00a0\d{3})*(?!\d))/g, '$1') // 10 000 is one number
  .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1/$2)').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/−/g, '-').replace(/(\d|\))°/g, '$1').replace(/\s+/g, ' ').trim();
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
const isPrime = (n) => { if (n < 2) return false; for (let k = 2; k < n; k++) if (n % k === 0) return false; return true; };
/** Work out an arithmetic expression, with letters given values. */
const val = (e, at = {}) => {
  let s = e.replace(/[a-z]/g, (l) => (l in at ? `(${at[l]})` : l)).replace(/½/g, '(1/2)').replace(/×/g, '*').replace(/÷/g, '/').replace(/√(\d+)/g, 'Math.sqrt($1)');
  s = s.replace(/(\d|\))\s*(?=\()/g, '$1*').replace(/sqrt\*/g, 'sqrt').replace(/\^/g, '**').replace(/%/g, '*0.01').replace(/\$/g, '');
  s = s.replace(/-\s*((?:\d+(?:\.\d+)?|\([^()]*\)))\s*\*\*/g, '-1*$1**'); // −2^2 is −(2^2)
  if (!/^[\d\s+\-*/().]|^Math/.test(s) || /[a-z]/i.test(s.replace(/Math\.sqrt/g, ''))) return NaN;
  try { return Function(`return (${s})`)(); } catch (_) { return NaN; }
};
/** Two expressions in the given letters are the same if they agree at a few awkward values. */
const same = (a, b, ...letters) => [[1.7, 0.6], [-2.3, 1.9], [3.1, -0.8]].every((v) => { const at = {}; letters.forEach((l, i) => { at[l] = v[i]; }); const x = val(a, at), y = val(b, at); return Number.isFinite(x) && near(x, y); });
const ratio = (s) => nums(s.replace(/[^\d.: ]/g, ''));
const sameRatio = (a, b) => a.length === b.length && a.every((x, i) => near(x * b[0], b[i] * a[0]));
const pt = (s) => nums(s);
const mins = (s) => { const m = s.match(/(\d+) minutes/); return m ? +m[1] / 60 : 0; };

/* For a number question: a function giving the answer. For a choice: a function saying whether an option is right. */
const SOLVE = {
  'm-num': {
    0: (q) => (o) => isPrime(+o),
    2: (q) => { let n = nums(q.ask)[0] + 1; while (!isPrime(n)) n++; return n; },
    3: (q) => { const n = nums(q.ask)[0], [a, b, c] = q.answers.map(Number); return 2 ** a * 3 ** b * c === n && isPrime(c) && q.answers.every((x) => q.bank.includes(x)); },
    4: (q) => { const [a, b] = nums(q.ask); let g = 0; for (let k = 1; k <= a; k++) if (a % k === 0 && b % k === 0) g = k; return g; },
    5: (q) => { const [a, b] = nums(q.ask); let l = a; while (l % b) l += a; return l; },
    6: (q) => { const [a, b] = nums(q.text); let t = 1; while (t % a || t % b) t++; return (o) => +o === t; },
    7: (q) => { const [a, b] = nums(q.text); let g = 0; for (let k = 1; k <= a; k++) if (a % k === 0 && b % k === 0) g = k; return (o) => nums(o)[0] === g; },
    8: (q) => { const v = Math.sqrt(val(q.ask.match(/root of (.*)\?/)[1])); return (o) => o.split('=').every((e) => near(val(e), v)); },
    9: (q) => { const v = val(q.ask.match(/that (.*) must/)[1]); let k = 1; while (!Number.isInteger(Math.sqrt(v * k))) k++; return k; },
    10: (q) => (o) => +o === Math.max(...q.options.map(Number)),
    11: (q) => { const [a, , d] = nums(q.text); return a - d; },
    12: (q) => val(q.ask.match(/out (.*)\./)[1]),
    13: (q) => { const v = val(q.ask.match(/is (.*)\?/)[1]); return (o) => +o === v; },
    14: (q) => { const [, b, f] = q.text.match(/which is (-\d+), up to floor (\d+)/); return f - b; },
    15: (q) => val(q.ask.match(/out (.*)\./)[1]),
    16: (q) => { const v = val(q.ask.match(/is (.*)\?/)[1]); return (o) => +o === v; },
    17: (q) => { const [, b, n] = q.ask.match(/\((-\d+)\)\^(\d+)/); let v = 1; for (let i = 0; i < +n; i++) v *= +b; return v; },
    18: (q) => (o) => /^√/.test(o) && !Number.isInteger(Math.sqrt(+o.slice(1))),
    19: (q) => { const [a, b] = q.options.map((o) => val(o)); return (o) => (o === 'They are equal' ? near(a, b) : near(val(o), Math.max(a, b)) && !near(a, b)); },
    20: (q) => val(q.ask.match(/out (.*)\./)[1]),
    21: (q) => { const s = q.ask.match(/Round ([\d.]+) to/)[1]; return Number(Number(s).toPrecision(3)); },
    22: (q) => { const x = nums(q.ask)[0]; return (o) => o === (Math.round(x * 10) / 10).toFixed(1); },
    23: (q) => { const [a, b, c] = nums(q.ask), one = (x) => Number(x.toPrecision(1)); return (o) => near(+o, (one(a) * one(b)) / one(c)); },
  },
  'm-rat': {
    0: (q) => { const r = ratio(q.ask.match(/to (.*)\?/)[1]); return (o) => sameRatio(ratio(o), r); },
    1: (q) => { const r = ratio(q.ask.match(/Write (.*) in/)[1]), a = q.answers.map(Number); return sameRatio(a, r) && gcd(...a) === 1 && q.answers.every((x) => q.bank.includes(x)) && q.template.startsWith(q.ask.match(/Write (.*) in/)[1]); },
    2: (q) => { const [a, b, m] = nums(q.text); return (m * 100 * b) / a; },
    3: (q) => { const [t, a, b, c] = nums(q.text); return (t * c) / (a + b + c); },
    4: (q) => { const [a, b, c, d] = nums(q.text); return (o) => { const r = ratio(o); return sameRatio(r.slice(0, 2), [a, b]) && sameRatio(r.slice(1), [c, d]) && r.every(Number.isInteger) && gcd(gcd(r[0], r[1]), r[2]) === 1; }; },
    5: (q) => { const [a, b, g] = nums(q.text); for (let u = 1; u < 1000; u++) if (near(a * u - g, b * u + g)) return a * u; return NaN; },
    6: (q) => { const [m, h] = nums(q.ask); return (m / (h * 60)) * 100; },
    7: (q) => { const g = [...q.text.matchAll(/(\w+) scored (\d+) out of (\d+)/g)].map((m) => [m[1], (100 * m[2]) / m[3]]).sort((a, b) => b[1] - a[1]); return (o) => o === `${g[0][0]}: ${g[0][1]}% against ${g[1][1]}%`; },
    8: (q) => { const [a, b] = nums(q.text); return ((b - a) / a) * 100; },
    9: (q) => { const [a, b] = nums(q.text); return (o) => { const m = o.match(/by ([\d.]+)( percentage points|%), which is ([\d.]+)( percentage points|%)/); const pts = m[2] === '%' ? +m[3] : +m[1], pc = m[2] === '%' ? +m[1] : +m[3]; return near(pts, b - a) && near(pc, ((b - a) / a) * 100); }; },
    10: (q) => { const [d, p] = nums(q.text); return p / (1 - d / 100); },
    11: (q) => { const [p, h] = nums(q.text); return h / (1 + p / 100); },
  },
  'm-alg': {
    0: (q) => { const [, k, u, v] = q.ask.match(/subtract (\d+) from the product of (\w) and (\w)/); return (o) => same(o, `(${u}*${v}) - ${k}`, u, v); },
    1: (q) => { const [, e, a, b] = q.ask.match(/value of (.*) when a = (-?\d+) and b = (-?\d+)/); const c = +e.match(/^\d+/)[0]; return c * a * a + +b; },
    2: (q) => { const e = q.ask.match(/Simplify (.*)\./)[1], L = [...new Set(e.match(/[a-z]/g))]; return (o) => same(o, e, ...L); },
    3: (q) => { const [l, w] = [...q.text.matchAll(/\((.*?)\) cm/g)].map((m) => m[1]); return (o) => same(o.match(/\((.*)\) cm/)[1], `2*(${l}) + 2*(${w})`, 'x'); },
    4: (q) => { const e = q.ask.match(/simplify (.*)\./)[1]; return (o) => same(o, e, 'x'); },
    5: (q) => { const [, e] = q.ask.match(/Factorise (.*) completely/), L = e.match(/[a-z]/)[0]; return (o) => { const m = o.match(/^(\d+)\((\d*)[a-z] - (\d+)\)$/); return same(o, e, L) && gcd(+(m[2] || 1), +m[3]) === 1; }; },
    6: (q) => { const [, w, kind] = q.ask.match(/next (\w+) (\w+) numbers/), k = { two: 2, three: 3, four: 4 }[w], s = kind === 'even' ? 2 : 1; const sum = Array.from({ length: k + 1 }, (_, i) => `(n + ${i * s})`).join(' + '); return (o) => same(o, sum, 'n'); },
    7: (q) => { const [, e, n] = q.ask.match(/sequence is (.*)\. What is its (\d+)th/); return val(e, { n }); },
    8: (q) => { const t = nums(q.ask.replace(/^.*of /, '')); return (o) => t.length === 4 && t.every((x, i) => near(val(o, { n: i + 1 }), x)); },
    9: (q) => { const [l, r] = q.ask.match(/Solve (.*)\./)[1].split('='); for (let x = -50; x <= 50; x += 0.5) if (near(val(l, { x }), val(r, { x }))) return x; return NaN; },
    10: (q) => { const m = nums(q.ask); for (let x = 1; x <= 200; x++) if (near(x / m[0] + x / m[1], m[2])) return x; return NaN; },
    11: (q) => { const [s, d] = nums(q.text); for (let n = -100; n < 200; n += 0.5) if (near(n + n + d, s)) return n; return NaN; },
  },
  'm-func': {
    0: (q) => { const f = q.fig.points[0]; return (o) => near(pt(o)[0], f.x) && near(pt(o)[1], f.y); },
    1: (q) => { const [, k, w, , ax] = q.ask.match(/is (\d+) units (?:to the )?(left|right|above|below)( of)? the (\w) axis/); const p = { left: [-k, 0], right: [+k, 0], above: [0, +k], below: [0, -k] }[w]; return (o) => ax === (w === 'left' || w === 'right' ? 'y' : 'x') && near(pt(o)[0], p[0]) && near(pt(o)[1], p[1]); },
    2: (q) => { const [a, b, c, d, e, f] = nums(q.text.replace(/^.*are /, '')); return (o) => { const P = pt(o), side = [[a, b], [c, d], [e, f], P].map((p, i, l) => { const n = l[(i + 1) % 4]; return [n[0] - p[0], n[1] - p[1]]; }); const len = side.map(([x, y]) => x * x + y * y); return len.every((x) => near(x, len[0])) && near(side[0][0] * side[1][0] + side[0][1] * side[1][1], 0) && near(side[2][0] * side[3][0] + side[2][1] * side[3][1], 0) && near(side[0][0], -side[2][0]) && near(side[0][1], -side[2][1]); }; },
    3: (q) => (o) => { const l = nums(o); return l.length === 4 && near(l[1] - l[0], l[2] - l[1]) && near(l[2] - l[1], l[3] - l[2]); },
    4: (q) => { const { a, b } = q.fig.lines[0], t = nums(q.ask)[0]; const top = 6 * a + b; return q.fig.aria.includes(`from ${b} at x = 0 to ${top} at x = 6`) && top <= 20 ? a * t + b : NaN; },
    5: (q) => { const [, y, e] = q.ask.match(/\(k, (-?\d+)\) lies on the line y = (.*)\. Find/); for (let x = -50; x < 50; x++) if (near(val(e, { x }), +y)) return x; return NaN; },
    6: (q) => { const g = (o) => val(o.slice(4), { x: 2 }) - val(o.slice(4), { x: 1 }), m = Math.max(...q.options.map(g)); return (o) => near(g(o), m); },
    7: (q) => { const [e, f] = q.ask.match(/lines y = (.*) and y = (.*) is true/).slice(1), at = (s, x) => val(s, { x }); const up = at(f, 0) - at(e, 0); return (o) => (/parallel/.test(o) ? near(at(e, 1) - at(e, 0), at(f, 1) - at(f, 0)) && near(nums(o)[0], up) : /origin/.test(o) ? near(at(f, 0), 0) : /steeper/.test(o) ? at(f, 1) - at(f, 0) > at(e, 1) - at(e, 0) + 1e-9 : near(at(e, nums(o)[0]), at(f, nums(o)[0]))); },
    8: (q) => { const [[a, b], [c, d]] = q.fig.two; return [a, b, c, d].every((v) => Math.abs(v) <= 5) && c - a >= 1 && c - a <= 4 ? (d - b) / (c - a) : NaN; },
    9: (q) => { const [a, b, c, d] = nums(q.ask); return (d - b) / (c - a); },
    10: (q) => { const [v, t] = nums(q.text); return (o) => { const n = nums(o); return near(n[0], -v / t) && n[1] === 0 && n[2] === v; }; },
    11: (q) => { const [, a, b] = q.text.match(/y = (\d+)x \+ (\d+)/); return a * 1.5 + +b - (a * 1 + +b); },
  },
  'm-speed': {
    0: (q) => { const [n, t] = nums(q.ask); return n / t; },
    1: (q) => { const s = [...q.ask.matchAll(/Shop (\w) sells (\d+) eggs for \$(\d+(?:\.\d\d)?)/g)].map((m) => ({ s: m[1], c: (100 * m[3]) / m[2], all: +m[3] })).sort((a, b) => a.c - b.c); return (o) => { const m = o.match(/^Shop (\w): (\d+) cents an egg against (\d+) cents$/); return m ? m[1] === s[0].s && near(+m[2], s[0].c) && near(+m[3], s[1].c) : /They cost the same/.test(o) ? near(s[0].c, s[1].c) : o.startsWith(`Shop ${s[0].s}`); }; },
    2: (q) => { const [d, t] = nums(q.ask); return d / t; },
    3: (q) => { const [t, v] = nums(q.ask); return (o) => near(nums(o)[0], (v * t) / 60); },
    4: (q) => { const [a, t, r, b, h] = nums(q.ask); return (a + b) / ((t + r) / 60 + h); },
    5: (q) => { const [d, v, e, w] = nums(q.ask); return (o) => near(nums(o)[0], (d + e) / (d / v + e / w)); },
    6: (q) => (nums(q.ask)[0] * 1000) / 3600,
    7: (q) => { const [, a, m1, b, k] = q.ask.match(/a (\w+) at ([\d.]+) m\/s or a (\w+) at ([\d.]+) km\/h/), v = (m1 * 3600) / 1000; return (o) => { const m = o.match(/^The (\w+): ([\d.]+) (m\/s|km\/h) is ([\d.]+) (m\/s|km\/h)$/); if (!m) return /same speed/.test(o) ? near(v, +k) : (v > +k ? a : b) === o.match(/^The (\w+)/)[1]; return m[1] === (v > +k ? a : b) && near(m[3] === 'm/s' ? (m[2] * 3600) / 1000 : (m[2] * 1000) / 3600, +m[4]); }; },
    8: (q) => { const [d, t] = nums(q.ask); return d / (t / 60); },
  },
  // Geometry: each answer is worked from the figure's own marks, by adding up what is drawn, not by the rule in the reason.
  'm-geo': {
    0: (q) => { const a = nums(q.ask)[0]; return (o) => o === (a < 90 ? 'Acute' : a > 180 ? 'Reflex' : 'Obtuse'); },
    1: (q) => { const m = q.fig.marks.find((x) => x.text === 'x'); return q.fig.marks.every((x) => x === m || nums(x.text)[0] === x.to - x.from) && q.fig.marks[0].from === 0 && q.fig.marks[2].to === 180 ? m.to - m.from : NaN; },
    2: (q) => { const m = q.fig.marks, x = m[2].to - m[2].from, k = nums(m[3].text)[0] || 1; return m.slice(0, 2).every((y) => nums(y.text)[0] === y.to - y.from) && near(m[3].to - m[3].from, k * x) ? x : NaN; },
    3: (q) => { const [a, b, c, d] = nums(q.text); let v = NaN; for (let x = 1; x < 60; x++) if (a * x + b === c * x + d) v = a * x + b; return (o) => nums(o)[0] === v; },
    4: (q) => { const [a, b] = q.fig.marks, up = (m) => /^n/.test(m.q), rt = (m) => /e$/.test(m.q), same = a.at === b.at, between = (m) => up(m) !== (m.at === 'P'); return (o) => o === (same ? 'Vertically opposite angles' : up(a) === up(b) && rt(a) === rt(b) ? 'Corresponding angles' : !between(a) || !between(b) ? 'none' : rt(a) === rt(b) ? 'Interior angles' : 'Alternate angles'); },
    5: (q) => { const w = { ne: [0, 1], nw: [1, 2], sw: [2, 3], se: [3, 4] }, d = [0, q.fig.t, 180, 180 + q.fig.t, 360], z = (m) => d[w[m.q][1]] - d[w[m.q][0]], [a, b] = q.fig.marks; return z(a) === nums(a.text)[0] ? z(b) : NaN; },
    6: (q) => { const [a, b] = nums(q.text); return (o) => a + b !== 180 && o === `No: the two angles add up to ${a + b}`; },
    7: (q) => { const P = q.fig.pts, dir = (a, b) => (Math.atan2(P[b][1] - P[a][1], P[b][0] - P[a][0]) * 180) / Math.PI; const v = dir('B', 'P') - dir('B', 'Q'), g = q.fig.angs; return near(Math.abs(dir('B', 'P')), nums(g[0].text)[0]) && near(Math.abs(dir('B', 'Q')), nums(g[1].text)[0]) ? Math.round(v) : NaN; },
    8: (q) => { const [a, b] = nums(q.text); let c = 1; while (a + b + c < 180) c++; return c; },
    9: (q) => { const [A, B, C] = q.fig.angles, m = q.fig.marks, v = { A, B }; const k = m.A === 'x' ? 'A' : 'B', g = k === 'A' ? 'B' : 'A'; return A + B + C === 180 && B === C && nums(m[g])[0] === v[g] && q.ask.includes(k === 'A' ? '∠BAC' : '∠ABC') ? v[k] : NaN; },
    10: (q) => { const [A, B, C] = q.fig.angles, m = q.fig.marks, k = m.A === 'x' ? 'A' : 'B'; return A + B + C === 180 && nums(m.D)[0] === 180 - C && nums(m[k === 'A' ? 'B' : 'A'])[0] === { A, B }[k === 'A' ? 'B' : 'A'] ? { A, B }[k] : NaN; },
    11: (q) => { const [a, b] = nums(q.ask), s = [a, b, 180 - a - b].sort((x, y) => x - y), eq = new Set(s).size; return (o) => o === (eq === 1 ? 'Equilateral' : eq === 2 ? 'Isosceles' : s[2] === 90 ? 'Right angled' : 'Scalene, with no right angle'); },
    12: (q) => { const f = q.fig, v = q.ask.includes('at C') ? ['B', 'C', 'D'] : ['A', 'D', 'C']; return corner(f, 'B', 'A', 'D') === nums(f.angs[0].text)[0] && near(f.pts.C[0] - f.pts.B[0], f.pts.D[0]) ? corner(f, ...v) : NaN; },
    13: (q) => { // the four shapes drawn, and the one that fits the words
      const t = q.text, W = { Rectangle: [[0, 0], [5, 0], [5, 3], [0, 3]], Rhombus: [[0, 0], [5, 0], [8, 4], [3, 4]], Square: [[0, 0], [4, 0], [4, 4], [0, 4]], Kite: [[3, 0], [6, 5], [3, 7], [0, 5]] };
      const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), cr = (a, b, c, e) => (b[0] - a[0]) * (e[1] - c[1]) - (b[1] - a[1]) * (e[0] - c[0]), dot = (a, b, c, e) => (b[0] - a[0]) * (e[0] - c[0]) + (b[1] - a[1]) * (e[1] - c[1]);
      const fits = ([A, B, C, D]) => {
        const side = [d(A, B), d(B, C), d(C, D), d(D, A)], all = side.every((x) => near(x, side[0])), pl = near(cr(A, B, D, C), 0) && near(cr(B, C, A, D), 0), eq = near(d(A, C), d(B, D)), ra = pl && near(dot(A, B, B, C), 0);
        const adj = (near(side[0], side[1]) && near(side[2], side[3])) || (near(side[1], side[2]) && near(side[3], side[0]));
        const dg = (near(side[0], side[3]) && near(side[1], side[2]) ? 1 : 0) + (near(side[0], side[1]) && near(side[2], side[3]) ? 1 : 0), sym = dg + (ra ? 2 : 0); // folds along the diagonals, and through the middles of the sides
        const mid = (P, Q, X, Y) => near(cr(X, Y, X, [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]), 0), cut = (mid(A, C, B, D) ? 1 : 0) + (mid(B, D, A, C) ? 1 : 0);
        return [[/two pairs of parallel sides/, pl], [/four equal sides/, all], [/four right angles/, ra], [/diagonals are equal/, eq], [/diagonals are not equal/, !eq], [/sides are not all equal/, !all], [/exactly one line of symmetry/, sym === 1], [/exactly two lines of symmetry/, sym === 2], [/has four lines of symmetry/, sym === 4], [/they are its diagonals/, dg === 2], [/next to each other/, adj], [/cross at right angles/, near(dot(A, C, B, D), 0)], [/other is not/, cut === 1]].every(([re, v]) => !re.test(t) || v);
      };
      const is = Object.keys(W).filter((k) => fits(W[k])); return (o) => is.length === 1 && o === is[0]; },
    14: (q) => { const f = q.fig, d = (a, b) => Math.hypot(f.pts[a][0] - f.pts[b][0], f.pts[a][1] - f.pts[b][1]); return near(d('P', 'Q'), d('Q', 'R')) && near(d('R', 'S'), d('S', 'P')) && near(d('P', 'Q'), d('P', 'S')) && corner(f, 'Q', 'P', 'S') === nums(f.angs[0].text)[0] ? corner(f, 'P', 'S', 'Q') : NaN; },
    15: (q) => { const n = nums(q.ask)[0] || { pentagon: 5, hexagon: 6, octagon: 8, decagon: 10 }[q.ask.match(/\w+gon/)[0]]; return 180 * n - 360; }, // a triangle for each side round a point inside, less the point
    16: (q) => { const i = nums(q.ask)[0]; for (let n = 3; n < 50; n++) if (near(((n - 2) * 180) / n, i)) return n; return NaN; },
    17: (q) => { const n = nums(q.ask)[0] || { pentagon: 5, hexagon: 6, octagon: 8, decagon: 10 }[q.ask.match(/\w+gon/)[0]]; return (o) => near(nums(o)[0], ((n - 2) * 180) / n); },
    18: (q) => nums(q.text).reduce((a, x) => a - x, 540),
    19: () => (o) => { const [a, b, c] = nums(o); return !(a + b > c && b + c > a && a + c > b); },
    20: (q) => { const [a, b] = nums(q.text); let c = 1, last = 0; for (; c < 60; c++) if (a + b > c && a + c > b && b + c > a) last = c; return last; },
  },
  // Mensuration: areas from the corners of the figure as drawn, and perimeters by walking round its outside edge.
  'm-mens': {
    0: (q) => shoelace(q.fig.shapes[0].d),
    1: (q) => { const [b, c, , h] = nums(q.text); return b * Math.sin(Math.asin(h / c)); },
    2: (q) => { const [b, s, h] = nums(q.text), l = Math.sqrt(s * s - h * h), a = shoelace([[0, 0], [b, 0], [b + l, h], [l, h]]); return (o) => near(nums(o)[0], a); },
    3: (q) => shoelace(q.fig.shapes[0].d),
    4: (q) => { const a = shoelace(q.fig.shapes[0].d); return (o) => near(val(o), a); },
    5: (q) => { const [A, h, a] = nums(q.text); for (let x = 0.5; x < 80; x += 0.5) if (near(shoelace([[0, 0], [a, 0], [x, h], [0, h]]), A)) return x; return NaN; },
    6: (q) => { const { W, H, w, h } = q.fig; return round([[0, 0], [W, 0], [W, H - h], [W - w, H - h], [W - w, H], [0, H]]); },
    7: (q) => { const [w, h] = nums(q.text); return w * h + (w * w * 22) / 7 / 8; },
    8: (q) => { const [w, d, L, T] = nums(q.text), x = (L - w) / 2, p = round([[0, 0], [L, 0], [L, T], [x + w, T], [x + w, T - d], [x, T - d], [x, T], [0, T]]); return (o) => near(nums(o)[0], p); },
    9: (q) => { const [L, T, p] = nums(q.text); return 2 * p * (L + 2 * p) + 2 * p * T; }, // two long strips and two short ones
    10: (q) => (nums(q.text)[0] * 100) * 100, // a board that long and 1 m high, in centimetres
    11: (q) => { const e = Math.cbrt(nums(q.text)[0]) / 100; return (o) => near(nums(o)[0], e ** 3); }, // the edge of a cube that holds it, in metres
    12: (q) => { const [a, b, s] = nums(q.text); return ((a * 100) / s) * ((b * 100) / s); }, // tiles along each side
    13: (q) => { const { poly, len } = q.fig.parts[0]; return shoelace(poly) * len; },
    14: (q) => { const [d, h] = nums(q.text), P = 3.14159265; return (o) => near(val(o.replace('²', '^2').replace('π', String(P))), (P * d * d * h) / 4); },
    15: (q) => { const [a, b, n] = nums(q.text); let d = 0; while (a * b * (d + 0.5) <= n * 1000) d += 0.5; return a * b * d === n * 1000 ? d : NaN; }, // filled half a centimetre at a time
    16: (q) => { const { poly, len } = q.fig.parts[0]; return 2 * shoelace(poly) + round(poly) * len; },
    17: (q) => { const [r, h] = nums(q.text), P = 3.14159265; return (o) => near(val(o.replace('²', '^2').replace('π', String(P))), P * (2 * r) * h); },
    18: (q) => { const [r, h] = nums(q.text), d = 2 * r, k = 22 / 7; return k * d * h + (k * d * d) / 4; },
    19: (q) => { const [b, a] = nums(q.text); return 2 * a * a + 4 * (a * a + b * b); }, // the six views of the solid with the small cube on top
    20: (q) => { const [L, W, H, r] = nums(q.text), P = 3.14159265; return (o) => near(val(o.replace('²', '^2').replace('π', String(P))), (L * W - P * r * r) * H); },
    21: (q) => { const [L, a, b, n] = nums(q.text), s = (z) => 2 * (a * b + b * z + a * z); return n * s(L / n) - s(L); },
  },
  // Data: from the table or the drawing itself, by counting steps, pictures or people one at a time.
  'm-data': {
    0: (q) => { let left = nums(q.text)[0]; q.fig.rows.forEach((r) => { if (r[1] !== '?') left -= +r[1]; }); return left; },
    1: (q) => { const [lo, hi] = nums(q.text); return (o) => { const g = o.split(',').map((x) => nums(x.replace('to', ' '))); for (let v = lo; v <= hi; v++) if (g.filter(([a, b]) => a <= v && v <= b).length !== 1) return false; return true; }; },
    2: (q) => { const [a, b, t] = q.fig.rows; return +t[3] - +a[3] - (+t[1] - +a[1]); }, // everyone not in a sports CCA, less those in Sec 1
    4: (q) => { const day = q.ask.match(/on (\w{3})/)[1], y = q.fig.y; let v = 0; while (v < q.fig.vals[q.fig.cats.indexOf(day)]) v += y.minor; return v; },
    5: (q) => { const k = q.fig.key.each; let t = 0; q.fig.vals.forEach((v) => { for (let h = 0; h < v; h += k / 2) t += k / 2; }); return t; },
    6: (q) => { const [a, b, c] = nums(q.text); let g = 0; for (let k = 1; k <= a; k++) if (!(a % k) && !(b % k) && !(c % k)) g = k; return g; },
    7: (q) => { const [A, B] = q.fig.sets.map((x) => x.vals), d = q.fig.cats.map((c, i) => [c, Math.abs(A[i] - B[i])]).sort((x, y) => y[1] - x[1]); return (o) => d[0][1] > d[1][1] && o === d[0][0]; },
    8: (q) => { const [a, , b] = nums(q.text.replace(/ at \d{4}/g, ' at 0')); return a + (b - a) / 2; },
    9: (q) => { const v = q.fig.vals, T = q.fig.cats; return (o) => { const [a, b] = o.split(' to ').map((x) => T.indexOf(x)); return b === a + 1 && v.every((x, i) => i === 0 || i === b || v[i - 1] - x < v[a] - v[b]); }; },
    11: (q) => { const [a, b] = nums(q.ask), at = (d) => q.fig.vals[q.fig.cats.indexOf(`Day ${d}`)]; let t = 0; for (let d = a; d < b; d += 5) t += at(d + 5) - at(d); return t; },
    12: (q) => { const [n, k] = nums(q.text); return 360 - ((n - k) * 360) / n; }, // what everyone else leaves of the full turn
    13: (q) => { const [n] = nums(q.text), v = q.fig.vals; let left = n; v.slice(1).forEach((x) => { left -= x; }); return near(v.reduce((a, b) => a + b, 0), n) && near((v[0] / n) * 360, parseFloat(q.fig.tags[0])) ? left : NaN; },
    14: (q) => { const [a] = nums(q.text), m = { twice: 2, three: 3, four: 4, five: 5 }[q.text.match(/Art is (\w+)/)[1]]; let x = 0; while (a + x + m * x < 360) x += 1; return a + x + m * x === 360 ? x : NaN; },
    15: (q) => { const [n1, n2, a, b] = nums(q.text), p = a * n1, r = b * n2; return (o) => o === (p > r ? 'Town P' : p < r ? 'Town Q' : 'The same number in both'); },
    18: (q) => { const [a, b] = q.fig.vals; return (b * 100) / a - 100; },
    19: (q) => { const [a, b, f] = nums(q.text); let h = f, k = 0; while (h < b) { h += (a - f) / 2; k += 0.5; } return h === b ? k : NaN; }, // one half of the first bar at a time
    20: (q) => { const [k] = nums(q.text); return Math.exp(2 * Math.log(k)); },
  },
};
/** The area inside a list of corners, and the distance round them. */
function shoelace(p) { let s = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; }); return Math.abs(s) / 2; }
function round(p) { return p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0); }
/** The angle at b, from the corners a figure is drawn with, to the nearest half degree. */
function corner(f, a, b, c) { const d = (p) => Math.atan2(f.pts[p][1] - f.pts[b][1], f.pts[p][0] - f.pts[b][0]), v = (Math.abs(d(a) - d(c)) * 180) / Math.PI; return Math.round((v > 180 ? 360 - v : v) * 2) / 2; }
/** Questions about an idea, with nothing to change. */
const FIXED = ['m-num#1', 'm-speed#9', 'm-geo#21', 'm-data#3', 'm-data#10', 'm-data#16', 'm-data#17'];

/** Every line of working in a reason, checked: the first that is not true, or ''. Letters stand for the answer in an equation, and for any value in an expression. */
function falseLine(html, q) {
  const h = String(html).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1/$2)').replace(/<\/?i>/g, '').replace(/<\/span> <span class="m">= /g, ' = '); // a long line broken at its equals signs
  const spans = [...h.matchAll(/<span class="m">(.*?)<\/span>/g)].map((m) => m[1]), rest = h.replace(/<span class="m">.*?<\/span>/g, ' ; ').split(/[;,:]|\. |\.$| and /);
  // an equation solved on the way to the answer is checked at the value the reason gives it: x = 25
  const root = (spans.map((x) => plain(x).match(/^([a-z]) = (-?[\d.]+)$/)).filter(Boolean).pop() || []).slice(1);
  for (const raw of spans.concat(rest)) {
    const s = plain(raw).replace(/ (km\/h|m\/s|km|cm|cents|hours?|minutes?|s|m|dollars|bottles)\b.*$/g, '').replace(/^.*(Gradient|Multiply by|There are|dollars|km take|unit is) /, '').replace(/ (to get|is already|units?)\b.*$/, '').replace(/^[A-Za-z ]+ (?=[-(\d$])/, '');
    if (!s.includes('=')) continue;
    const parts = s.split('=').map((x) => x.trim()); if (!parts[0]) parts.shift(); if (parts.length < 2) continue;
    const L = [...new Set(s.replace(/sqrt/g, '').match(/[a-z]/g) || [])];
    if (parts.some((x) => / : /.test(x))) { const r = parts.map((x) => ratio(x)); if (parts.every((x) => /^[\d.: ]+$/.test(x)) && !r.every((x) => sameRatio(x, r[0]))) return s; continue; }
    if (/[A-Za-z]{2}/.test(s) || L.length > 2) { if (LIST) console.log('  not read:', s); continue; }
    if (parts.some((x) => x.includes('…'))) { const v = parts.map((x) => val(x.replace('…', ''))); if (!v.every((x) => Math.abs(x - v[0]) < 0.0011)) return s; continue; }
    if (L.length) {
      const solving = /^Solve|Find k|smaller number/.test(q.ask);
      const given = q.type === 'number' ? (q.ask.match(/when/) ? null : { [L[0]]: q.answer }) : null;
      const at = root.length && L.length === 1 && L[0] === root[0] ? { [L[0]]: +root[1] } : null;
      const ok = at && parts.every((x) => near(val(x, at), val(parts[0], at))) || given && L.length === 1 && parts.every((x) => near(val(x, given), val(parts[0], given))) || parts.every((x) => same(x, parts[0], ...L)) || (!solving && /^\d*[a-z] = -?[\d.]+$/.test(s)) || /^y = /.test(s); // "x = -4" on its own states a coordinate, and y = 3x - 1 names a line
      if (!ok) return s; continue;
    }
    const v = parts.map((x) => val(x)); if (v.some((x) => !Number.isFinite(x))) { if (LIST) console.log('  not read:', s); continue; }
    if (/^\$/.test(s) && !parts[parts.length - 1].includes('$') && near(v[0] * 100, v[v.length - 1])) continue; // $1.80 ÷ 6 = 30 cents
    if (!v.every((x) => near(x, v[0]))) return `${s} gives ${v.join(', ')}`;
  }
  return '';
}

(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(APP); await p.waitForSelector('.hm-hello');
  const all = await p.evaluate((D) => {
    const S = Studio, out = [], seeded = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const take = (q) => ({ type: q.type, text: q.text, ask: q.ask, options: q.options, answer: q.answer, answers: q.answers, bank: q.bank, template: q.template, why: q.why, wrong: q.wrong, fig: q.fig, unit: q.unit, negative: q.negative });
    S.TOPICS && Object.values(S.TOPICS).filter((T) => S.cat.topic(T.id).subject === 'maths').forEach((T) => T.quiz.forEach((q, i) => {
      let fell = 0; const draws = [];
      if (q.redraw) for (let k = 0; k < D; k++) { const n = S.fresh(q, seeded(k * 7919 + i * 131 + 1)); if (n === q) fell++; draws.push(take(n)); }
      out.push({ id: `${T.id}#${i}`, t: T.id, i, fresh: !!q.redraw, base: take(q), draws, fell });
    }));
    return out;
  }, DRAWS);
  // Every piece of maths fits its box on a narrow phone: widths taken from a live screen at 360 px, then tried on the draws.
  await p.setViewportSize({ width: 360, height: 780 }); await p.evaluate(() => { location.hash = '#/q/m-num'; }); await p.waitForSelector('.q-opt');
  await p.evaluate(() => document.querySelector('.q-opt').click()); await p.click('.ls-acts .btn.main'); await p.waitForSelector('.ls-fb');
  const wide = await p.evaluate(() => {
    const inner = (e) => { const s = getComputedStyle(e); return e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); };
    const fb = document.querySelector('.ls-fb'), opt = document.querySelector('.q-opt'), scr = document.querySelector('.ls-screen');
    const boxes = [[fb, inner(fb)], [opt, inner(opt)], [scr, inner(scr)]], out = [];
    const probe = (host, room, html, id) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;visibility:hidden;width:${room}px`; d.innerHTML = html; host.appendChild(d); d.querySelectorAll('.m').forEach((m) => { const w = m.getBoundingClientRect().width; if (w > room + 1) out.push(`${id}: ${Math.round(w)} px in ${Math.round(room)}: ${m.textContent}`); }); d.remove(); };
    Object.values(Studio.TOPICS).filter((T) => Studio.cat.topic(T.id).subject === 'maths').forEach((T) => T.quiz.forEach((q, i) => { for (let k = 0; k < (q.redraw ? 40 : 1); k++) { const n = Studio.fresh(q), id = `${T.id}#${i}`; probe(boxes[0][0], boxes[0][1], [n.why].concat(Object.values(n.wrong || {})).join('<br>'), id); (n.options || []).forEach((o) => probe(boxes[1][0], n.cols ? boxes[1][1] : inner(scr) - 80, o, id)); probe(boxes[2][0], boxes[2][1], `${n.text || ''} ${n.ask || ''}`, id); } }));
    return out;
  });
  await b.close();
  let bad = 0, drawn = 0; const say = (id, m) => { bad++; if (bad <= 40) console.log(`${id}: ${m}`); };
  for (const e of all) {
    if (!e.fresh) { if (!FIXED.includes(e.id)) say(e.id, 'has no fresh numbers and is not on the list of fixed questions'); continue; }
    const solve = (SOLVE[e.t] || {})[e.i]; if (!solve) { say(e.id, 'no second way to work it out'); continue; }
    if (e.fell) say(e.id, `${e.fell} draws found no numbers`);
    const seen = new Set();
    for (const raw of [e.base, ...e.draws]) {
      drawn++;
      const q = { type: raw.type, text: plain(raw.text), ask: plain(raw.ask), options: (raw.options || []).map(plain), answer: raw.answer, answers: raw.answers, bank: raw.bank, template: plain(raw.template), fig: raw.fig };
      const whole = [q.text, q.ask, ...q.options].join(' | '); seen.add(q.fig ? whole + JSON.stringify(q.fig) : whole);
      if (SHOW === e.id && seen.size <= 6) console.log(whole, '\n   ', q.type === 'fill' ? raw.answers : q.answer, plain(raw.why), '\n   ', Object.values(raw.wrong || {}).map(plain).join(' / '));
      let r; try { r = solve(q); } catch (x) { say(e.id, `could not be read: ${x.message}: ${whole}`); break; }
      if (q.type === 'number') { if (!near(r, q.answer)) { say(e.id, `answer ${q.answer}, worked out as ${r}: ${whole}`); break; } if (q.answer < 0 && !raw.negative) { say(e.id, 'a negative answer with no way to type the sign'); break; } if (!near(+q.answer.toFixed(4), q.answer)) { say(e.id, `an answer that runs on: ${q.answer}: ${whole}`); break; } }
      else if (q.type === 'fill') { if (r !== true) { say(e.id, `gaps do not fit: ${q.answers}: ${whole}`); break; } }
      else { const right = q.options.map((o, k) => (r(o) ? k : -1)).filter((k) => k >= 0); if (right.length !== 1 || right[0] !== q.answer) { say(e.id, `marked ${q.answer}, worked out as ${JSON.stringify(right)}: ${whole}`); break; } if (new Set(q.options).size !== q.options.length) { say(e.id, `two options read the same: ${whole}`); break; } }
      const text = [raw.text, raw.ask, raw.why, ...(raw.options || []), ...Object.values(raw.wrong || {}), raw.template].map((x) => String(x || '')).join(' ');
      const f = falseLine(raw.why, q); if (f) { say(e.id, `the reason is not true: ${f}`); break; }
      const odd = text.replace(/<[^>]+>/g, ' ').match(/undefined|NaN|\bnull\b|\[object|--|\+ −|− −|[-–—‐‑]|\d\.\d{6,}(?!\d*…)|\b1 (units|parts|hours|minutes) /); if (odd) { say(e.id, `text not clean, "${odd[0]}": ${plain(text).slice(0, 220)}`); break; }
    }
    if (seen.size < Math.min(6, DRAWS)) say(e.id, `only ${seen.size} different sets of numbers`);
    if (LIST) console.log(`${e.id}: ${seen.size} different in ${DRAWS}`);
  }
  const tooWide = {}; wide.forEach((x) => { tooWide[x.split(':')[0]] = x; }); Object.values(tooWide).forEach((x) => say(x.split(':')[0], `too wide for a narrow phone, ${x.slice(x.indexOf(':') + 2)}`));
  if (errs.length) { bad++; console.log('ERRORS', errs.slice(0, 4).join(' | ')); }
  console.log(`${all.filter((e) => e.fresh).length} of ${all.length} Maths quiz questions have fresh numbers; ${drawn} drawn and worked out a second way; ${bad} problems`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('FRESHTEST FAILED', e.message); process.exit(1); });
