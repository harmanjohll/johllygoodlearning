/* =========================================================
   Secondary Studio: fresh numbers
   A Maths question that always asks for the HCF of 48 and 72 is soon
   answered from memory. So a quiz question can be a pattern: the same
   idea, with numbers drawn afresh each time it is asked.

     S.vary({ type: 'number', lesson: 'hcf' }, [48, 72],
       (a, b) => ({ ask: `What is the HCF of ${a} and ${b}?`, answer: ..., why: ... }),
       (r) => [r.int(2, 9) * 6, ...])

   - The first list is the question as it was first written. It fixes the
     question's place in the daily mix (app/review.js knows a question by
     its wording), and it is what is asked if a draw fails.
   - `make` builds the wording, the answer, the options and the reason
     from the numbers, so they can never disagree.
   - `draw` picks new numbers. It may return null to say "not these, draw
     again": numbers too large, or with an answer that does not come out.
   - Two options that read the same are never shown: that draw is dropped.
   Tested by tools/freshtest.cjs, which works every answer out again from
   the words on the screen.

   Try again with new numbers (#/again): after a quiz or a daily mix, the
   questions he missed that have fresh numbers can be tried once more
   straight away. Nothing is recorded; they still come back in the mix.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;

  /** What a draw has to work with. `rnd` gives numbers from 0 up to 1. */
  const dice = (rnd) => {
    const r = {
      int: (a, b) => a + Math.floor(rnd() * (b - a + 1)),
      pick: (list) => list[Math.floor(rnd() * list.length)],
      coin: () => rnd() < 0.5,
      /** n different members of the list, in a random order. */
      some(list, n) { const left = list.slice(), out = []; while (out.length < n && left.length) out.push(left.splice(Math.floor(rnd() * left.length), 1)[0]); return out; },
    };
    return r;
  };

  /* ---------- small tools for writing the questions ---------- */
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a * b) / gcd(a, b);
  /** A number as it is written: no stray decimals, and a true minus sign. */
  const num = (v) => { const x = Math.round(v * 1e6) / 1e6; return (x < 0 ? '−' : '') + String(Math.abs(x)); };
  /** A number after an operation sign: negative numbers go in brackets. */
  const br = (v) => (v < 0 ? `(${num(v)})` : num(v));
  /** Dollars, with cents only when there are some. */
  const cash = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? `$${Math.round(v)}` : `$${v.toFixed(2)}`);
  /** Prime factors as [[2, 4], [3, 1]]. */
  const primes = (n) => { const out = []; for (let p = 2; n > 1; p++) { let k = 0; while (n % p === 0) { n /= p; k++; } if (k) out.push([p, k]); } return out; };
  /** A list of [prime, index] in index notation. */
  const pw = (list) => list.map(([p, k]) => (k === 1 ? `${p}` : `${p}<sup>${k}</sup>`)).join(' × ');
  /** A term: 1x is written x, and −1x is written −x. */
  const term = (k, x) => (k === 1 ? x : k === -1 ? `−${x}` : `${num(k)}${x}`);
  /** ax + b, with a true minus sign and no + 0. */
  const lin = (a, b, x = 'x') => (b === 0 ? term(a, x) : `${term(a, x)} ${b < 0 ? '−' : '+'} ${num(Math.abs(b))}`);
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const word = (n) => WORDS[n] || String(n);
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  /** a or an, for a number written in figures: an 8 cm ribbon, an 18 cm ribbon. */
  const an = (n) => (/^(8|11$|18$|11\D|18\D)/.test(String(n)) ? 'an' : 'a');

  const plain = (h) => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  /** No two options may read the same. */
  const sound = (q) => !q.options || new Set(q.options.map(plain)).size === q.options.length;

  S.vary = (base, first, make, draw) => Object.assign({}, base, make(...first), {
    /** The same question with new numbers, or null if this draw will not do. */
    redraw(r) { const n = draw(r); if (!n) return null; const q = Object.assign({}, base, make(...n)); return sound(q) ? q : null; },
  });

  /** The question to put on the screen: with new numbers if it has them, or as written. */
  S.fresh = (q, rnd = Math.random) => {
    if (!q || !q.redraw) return q;
    const r = dice(rnd);
    for (let k = 0; k < 200; k++) { const n = q.redraw(r); if (n) return n; }
    return q;
  };
  Object.assign(S.fresh, { dice, gcd, lcm, num, br, cash, primes, pw, term, lin, word, cap, an });

  /* ---------- the questions he missed, with new numbers ---------- */
  let set = null; // { subject, name, back, qs }, held only while the app is open
  /** A button for the last screen of a round, when some of the questions missed can be asked with new numbers. */
  S.fresh.button = (ui, o) => {
    const qs = o.qs.filter((q) => q.redraw); if (!qs.length) return null;
    return ui.btn(qs.length === 1 ? 'Try the one with new numbers' : `Try ${word(qs.length)} with new numbers`, 'quiet', () => { set = Object.assign({}, o, { qs }); location.hash = '#/again'; });
  };
  S.fresh.view = (view) => {
    if (!set) { location.hash = '#/'; return null; }
    const o = set, qs = o.qs;
    return S.play(view, {
      subject: o.subject, title: 'New numbers', screens: qs.map((q) => S.fresh(q)), mode: 'quiz',
      onExit: () => { location.hash = o.back; },
      onDone(res, ui) {
        const all = res.first === res.questions, left = res.missed.map((i) => qs[i]);
        ui.screen.innerHTML = `<div><div class="ls-title">${S.esc(o.name)} · new numbers</div><h1>${res.first} of ${res.questions}</h1></div>
          <p class="ls-text">${all ? 'You have the method now, whatever the numbers are.' : 'The method is not steady yet. Go back to the lesson first, then try again.'} ${qs.length === 1 ? 'The question still comes' : 'These questions still come'} back in the daily mix, to see whether it has stayed.</p>`;
        ui.acts.appendChild(ui.btn(all ? 'Once more' : 'Try again', 'quiet', () => { if (left.length) set = Object.assign({}, o, { qs: left }); S.rerender(); }));
        ui.acts.appendChild(ui.btn('Done', 'subj main', ui.leave));
      },
    });
  };
})();
