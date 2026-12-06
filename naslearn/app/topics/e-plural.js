/* NasLearn · English · One and many (Primary 2 grammar)
   Singular and plural naming words, going on from "One or more" in Naming
   and doing words (e-words). One is singular, more than one is plural.
   Words that tell how many (a, an, one; two, many, some) are clues: two
   cats, never two cat or a cats. Most naming words add s; words that end
   in s, sh, ch or x add es (buses, dishes, watches, boxes). For a word that
   ends in y, look at the letter before the y: a vowel, just add s (toys,
   keys); any other letter, change the y to ies (babies, cherries). Special
   plurals: child, children; man, men; woman, women; foot, feet; tooth,
   teeth; mouse, mice; and two that stay the same, sheep and fish. A plural
   with no s still takes are (my feet are cold), as a link to Is or are?.
   Left out on purpose: f to ves (leaf, leaves; knife, knives), o to oes
   (tomatoes), words that cannot be counted (rice, water), and "fishes".
   Topic CSS classes start with plu.
   Two widgets of its own, registered here:
     plu-card  a picture card: tap + or − to show more or fewer of a thing,
               then choose how the word changes (Add s, Add es, Change y to
               ies, Special word); a line of words says what each tap did.
               One thing is marked by Check; a list of things makes a free
               board where the line of words says whether the spelling is
               right.
     plu-pics  a counting picture (a figure): one or two groups of a thing,
               each with an optional label under it. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;

  S.css('e-plural', `
.pic-svg .plu-t{font:700 15px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .plu-div{stroke:var(--line2);stroke-dasharray:3 4}
.plu-x em,.plu-word em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:3px solid var(--subj)}
.plu-x s{color:var(--shu);text-decoration-thickness:3px}
.plu-x i{font-style:normal;font-size:17px;color:var(--ink3)}
.plu-x b{font-weight:400}
.plu-x mark{background:var(--bg2);color:var(--ink);font-weight:700;border-radius:5px;padding:0 3px;box-shadow:inset 0 -3px 0 var(--ink3)}
.plu-pairs{display:grid;gap:8px;width:100%;max-width:340px;margin:0 auto}
.plu-pairs>div,.plu-spec>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 10px;padding:8px 6px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font-size:26px;line-height:1.3}
.plu-spec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.plu-spec>div{font-size:20px;gap:0 7px;padding:8px 4px}
.plu-four,.plu-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.plu-four>div,.plu-two>div{display:grid;gap:3px;align-content:start;justify-items:center;padding:8px 6px 10px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);text-align:center}
.plu-four small,.plu-two small{font-size:15px;font-weight:700;color:var(--ink3);line-height:1.3}
.plu-four p,.plu-two p{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 7px;font-size:21px;line-height:1.4}
.plu-two>div>span{font-size:15.5px;line-height:1.35;color:var(--ink2)}
.plu{display:grid;gap:12px;justify-items:center}
.plu-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.plu-chip{appearance:none;font:700 17px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;min-height:46px;min-width:52px;padding:0 11px;cursor:pointer;touch-action:manipulation}
.plu-chip:hover{border-color:var(--ink3)}
.plu-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.plu-show{display:grid;justify-items:center;width:100%;max-width:360px;padding:6px 6px 10px;border:2px solid var(--line2);border-radius:14px;background:var(--paper);box-shadow:0 3px 0 var(--line)}
.plu-show.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.plu-show.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.plu-show svg{max-width:340px}
.plu-word{font:400 34px/1.25 var(--text);text-align:center;padding:2px 6px}
.plu-word .plu-num{color:var(--ink2)}
.plu-word.new{animation:plu-pop .3s ease-out}
@keyframes plu-pop{from{transform:scale(1.12)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.plu-word.new{animation:none}}
.plu-count{display:flex;align-items:center;justify-content:center;gap:16px}
.plu-pm{appearance:none;display:grid;place-items:center;font:700 30px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:50%;width:58px;height:58px;padding:0;cursor:pointer;touch-action:manipulation}
.plu-pm:hover{border-color:var(--ink3)}
.plu-pm:active{transform:translateY(2px)}
.plu-n{font:600 30px var(--mono);min-width:2ch;text-align:center}
.plu-ends{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.plu-end{appearance:none;font:700 16.5px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:56px;padding:4px 8px;cursor:pointer;touch-action:manipulation}
.plu-end:hover{border-color:var(--ink3)}
.plu-end:active{transform:translateY(2px)}
.plu-end[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.plu-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
`);

  /* ---------- the things to draw, and how each one makes its plural ----------
     Each drawing stands on (0, 0), centred on x = 0; w and h are its rough width and height, used to
     size it. many: a special plural. */
  const P = (o) => S.PERSON(0, 0, 0.86, o);
  const BIRD = '<path class="ink" d="M-2 -4v4M3 -4v4"/><path class="dye" d="M-10 -14l-11 -3 4 9z"/><ellipse class="dye" cx="0" cy="-12" rx="12" ry="9"/>'
    + '<circle class="dye" cx="10" cy="-22" r="7"/><path class="kin" d="M16 -24l7 2-7 3z"/><circle class="dot" cx="12" cy="-23" r="1.4"/><path class="ink" d="M-5 -13q5 4 10 0"/>';
  const DOG = '<path class="ink" d="M-20 -28q-12 -4 -11 -16"/><path class="ink" d="M-14 -20v20M-6 -19v19M8 -19v19M15 -20v20"/>'
    + '<ellipse class="dye" cx="0" cy="-27" rx="22" ry="11"/><circle class="dye" cx="22" cy="-38" r="10"/>'
    + '<path class="dye" d="M15 -46q-8 2 -6 13q6 -1 8 -8z"/><circle class="dot" cx="25" cy="-40" r="1.6"/><circle class="dot" cx="32" cy="-36" r="2"/>';
  const THINGS = {
    apple: { one: 'apple', w: 46, h: 58, draw: () => '<circle class="dye" cx="0" cy="-24" r="23"/><path class="ink" d="M0 -44q1 -9 8 -14"/><path class="fill" d="M5 -50q9 -10 18 -5q-8 9 -18 5z"/><path class="ink" d="M-12 -32q3 -7 9 -8" opacity=".6"/>' },
    cat: { one: 'cat', w: 46, h: 67, draw: () => '<path class="ink" d="M16 -6c14 0 18 -14 10 -24"/><path class="fill" d="M-17 0c-5 -24 3 -38 17 -38s22 14 17 38z"/>'
      + '<path class="fill" d="M-12 -52l-3 -15 11 8zM12 -52l3 -15 -11 8z"/><circle class="fill" cx="0" cy="-46" r="14"/>'
      + '<circle class="dot" cx="-5" cy="-47" r="1.8"/><circle class="dot" cx="5" cy="-47" r="1.8"/><path class="ink" d="M-3 -41q3 2.5 6 0"/>' },
    ball: { one: 'ball', w: 46, h: 46, draw: () => '<circle class="dye" cx="0" cy="-23" r="23"/><path class="ink" d="M-21 -31q21 9 42 0M-21 -15q21 -9 42 0" opacity=".75"/>' },
    bird: { one: 'bird', w: 74, h: 49, draw: () => `<g transform="scale(1.7)">${BIRD}</g>` },
    box: { one: 'box', w: 52, h: 46, draw: () => '<path class="dye" d="M14 0V-36l12 -10V-10z"/><path class="paper" d="M-26 -36l12 -10h40l-12 10z"/><rect class="fill" x="-26" y="-36" width="40" height="36"/><path class="ink" d="M-6 -36v13"/>' },
    bus: { one: 'bus', w: 62, h: 48, draw: () => '<rect class="dye" x="-31" y="-48" width="62" height="40" rx="7"/>'
      + '<rect class="paper" x="-26" y="-42" width="14" height="13" rx="2"/><rect class="paper" x="-8" y="-42" width="14" height="13" rx="2"/><rect class="paper" x="10" y="-42" width="16" height="13" rx="2"/>'
      + '<circle class="paper" cx="-17" cy="-8" r="7"/><circle class="paper" cx="17" cy="-8" r="7"/><circle class="dot" cx="-17" cy="-8" r="2"/><circle class="dot" cx="17" cy="-8" r="2"/>' },
    dish: { one: 'dish', w: 60, h: 29, draw: () => '<path class="dye" d="M-30 -22Q-28 0 0 0Q28 0 30 -22Z"/><ellipse class="paper" cx="0" cy="-22" rx="30" ry="7"/><ellipse class="fill" cx="0" cy="-22" rx="18" ry="3.5"/>' },
    watch: { one: 'watch', w: 34, h: 68, draw: () => '<rect class="dye" x="-8" y="-68" width="16" height="66" rx="5"/><circle class="paper" cx="0" cy="-35" r="17"/><path class="ink" d="M0 -35v-10M0 -35h7"/>' },
    glass: { one: 'glass', w: 32, h: 56, draw: () => '<path class="soft" d="M-14.4 -30h28.8l-2.6 28h-23.6z"/><path class="ink" d="M-16 -56h32l-4 56h-24z"/><path class="ink" d="M-14.4 -30h28.8" opacity=".6"/>' },
    baby: { one: 'baby', w: 42, h: 66, draw: () => '<path class="dye" d="M-21 0Q-27 -33 0 -36Q27 -33 21 0Z"/><circle class="paper" cx="0" cy="-45" r="14"/>'
      + '<path class="ink" d="M-1 -59q3 -7 9 -4M-7 -46q2.5 2 5 0M2 -46q2.5 2 5 0M-3 -39q3 2 6 0"/>' },
    cherry: { one: 'cherry', w: 46, h: 66, draw: () => '<path class="ink" d="M0 -30q0 -22 14 -34"/><path class="fill" d="M12 -62q13 -6 18 4q-11 6 -18 -4z"/><circle class="shu" cx="0" cy="-16" r="16"/><circle class="ink" cx="0" cy="-16" r="16"/><path class="ink" d="M-8 -22q2 -5 7 -6" opacity=".6"/>' },
    puppy: { one: 'puppy', w: 63, h: 48, draw: () => `<g transform="translate(-1 0)">${DOG}</g>` },
    butterfly: { one: 'butterfly', w: 54, h: 64, draw: () => '<ellipse class="dye" cx="-13" cy="-40" rx="13" ry="17" transform="rotate(-25 -13 -40)"/><ellipse class="dye" cx="13" cy="-40" rx="13" ry="17" transform="rotate(25 13 -40)"/>'
      + '<ellipse class="fill" cx="-10" cy="-18" rx="9" ry="11" transform="rotate(25 -10 -18)"/><ellipse class="fill" cx="10" cy="-18" rx="9" ry="11" transform="rotate(-25 10 -18)"/>'
      + '<rect class="dot" x="-2.5" y="-50" width="5" height="40" rx="2.5"/><path class="ink" d="M-1 -50q-3 -9 -10 -14M1 -50q3 -9 10 -14"/>' },
    toy: { one: 'toy', w: 40, h: 66, draw: () => '<circle class="dye" cx="-11" cy="-60" r="6"/><circle class="dye" cx="11" cy="-60" r="6"/>'
      + '<ellipse class="dye" cx="-15" cy="-25" rx="5" ry="8" transform="rotate(35 -15 -25)"/><ellipse class="dye" cx="15" cy="-25" rx="5" ry="8" transform="rotate(-35 15 -25)"/>'
      + '<ellipse class="dye" cx="-9" cy="-5" rx="7" ry="5"/><ellipse class="dye" cx="9" cy="-5" rx="7" ry="5"/><ellipse class="dye" cx="0" cy="-20" rx="14" ry="15"/>'
      + '<ellipse class="soft" cx="0" cy="-18" rx="7" ry="8"/><circle class="dye" cx="0" cy="-47" r="14"/><ellipse class="paper" cx="0" cy="-42" rx="6" ry="4.5"/>'
      + '<circle class="dot" cx="-5" cy="-50" r="1.7"/><circle class="dot" cx="5" cy="-50" r="1.7"/><circle class="dot" cx="0" cy="-43.5" r="1.6"/>' },
    key: { one: 'key', w: 26, h: 67, draw: () => '<rect class="dye" x="-4" y="-42" width="8" height="42" rx="2"/><path class="dye" d="M4 -15h9v6h-9zM4 -5h7v5h-7z"/><circle class="dye" cx="0" cy="-54" r="13"/><circle class="paper" cx="0" cy="-54" r="5"/>' },
    boy: { one: 'boy', w: 44, h: 70, draw: () => P({}) },
    child: { one: 'child', w: 44, h: 70, many: 'children', draw: (i) => P(i % 2 ? { hair: 'long' } : {}) },
    mouse: { one: 'mouse', w: 66, h: 34, many: 'mice', draw: () => '<g transform="translate(4 0)"><path class="ink" d="M-23 -4q-14 0 -12 -14"/><path class="fill" d="M-24 0q0 -26 24 -26q18 0 26 20q2 6 -6 6z"/>'
      + '<circle class="fill" cx="5" cy="-26" r="8"/><circle class="soft" cx="5" cy="-26" r="4"/><circle class="dot" cx="16" cy="-15" r="1.8"/><circle class="dot" cx="26" cy="-4" r="2.2"/></g>' },
    foot: { one: 'foot', w: 30, h: 66, many: 'feet', draw: (i) => `<g transform="scale(${i % 2 ? 1 : -1} 1)"><path class="paper" d="M-10 -50C-14 -38 -10 -27 -10 -16C-10 -6 -6 0 2 0C10 0 13 -6 12 -14C11 -24 17 -34 18 -43C19 -53 11 -57 3 -56C-3 -55 -8 -54 -10 -50Z"/>`
      + '<circle class="paper" cx="-7" cy="-61" r="5.5"/><circle class="paper" cx="2" cy="-64" r="4.2"/><circle class="paper" cx="9" cy="-62.5" r="3.8"/><circle class="paper" cx="14.5" cy="-58.5" r="3.3"/><circle class="paper" cx="18.5" cy="-52.5" r="2.8"/></g>' },
    tooth: { one: 'tooth', w: 36, h: 60, many: 'teeth', draw: () => '<path class="paper" d="M-18 -52c0 -12 10 -14 18 -8c8 -6 18 -4 18 8c0 12 -4 20 -6 28l-3 20c-1 3 -5 3 -6 0l-3 -16c-1 -3 -3 -3 -4 0l-3 16c-1 3 -5 3 -6 0l-3 -20c-2 -8 -6 -16 -6 -28z"/>' },
    sheep: { one: 'sheep', w: 59, h: 42, many: 'sheep', draw: () => '<path class="ink" d="M-14 -14v14M-5 -14v14M7 -14v14M16 -14v14"/>'
      + '<path class="paper" d="M-18 -12a9 9 0 0 1 -6 -14a10 10 0 0 1 12 -14a12 12 0 0 1 20 -2a10 10 0 0 1 14 10a9 9 0 0 1 -2 16a9 9 0 0 1 -12 4h-14a9 9 0 0 1 -12 0z"/>'
      + '<ellipse class="dot" cx="25" cy="-30" rx="7" ry="9"/><ellipse class="dot" cx="19" cy="-36" rx="5" ry="2.6" transform="rotate(-20 19 -36)"/><circle class="paper" cx="27" cy="-32" r="1.7"/>' },
  };
  const NUM = ['none', 'one', 'two', 'three', 'four', 'five'];
  const MAX = 5;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const aOrAn = (w) => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  /** The ending a word takes by the rules: 'es' after s, sh, ch or x; 'ies' after a letter that is not a vowel, then y; otherwise 's'. */
  const ruleOf = (w) => (/(s|sh|ch|x)$/.test(w) ? 'es' : /[^aeiou]y$/.test(w) ? 'ies' : 's');
  /** 's', 'es', 'ies', or 'new' for a special plural. */
  const wayOf = (t) => (t.many ? 'new' : ruleOf(t.one));
  const withEnd = (w, e) => (e === 'ies' ? w.slice(0, -1) + 'ies' : w + e);
  const pluralOf = (t) => t.many || withEnd(t.one, ruleOf(t.one));

  /** n copies of a thing, standing on y = base, spread across x0 to x1. */
  function row(t, n, x0, x1, base) {
    const slot = (x1 - x0) / n, k = Math.min(1.6, slot * 0.84 / t.w, 80 / t.h);
    let s = '';
    for (let j = 0; j < n; j++) s += `<g transform="translate(${(x0 + slot * (j + 0.5)).toFixed(1)} ${base}) scale(${k.toFixed(3)})">${t.draw(j)}</g>`;
    return s;
  }

  /* ---------- word pairs for figures ---------- */
  const same = (a, b) => { let k = 0; while (k < a.length && a[k] === b[k]) k++; return k; };
  /** "bus → buses" with the new part marked. o.special marks the whole new word; o.strike strikes out a letter that goes. */
  const pairHTML = ([one, many], o) => {
    o = o || {};
    if (o.special) return `<span>${esc(one)}</span><i aria-hidden="true">→</i><b><em>${esc(many)}</em></b>`;
    const k = same(one, many);
    const left = o.strike && k < one.length ? `${esc(one.slice(0, k))}<s>${esc(one.slice(k))}</s>` : esc(one);
    return `<span>${left}</span><i aria-hidden="true">→</i><b>${esc(many.slice(0, k))}<em>${esc(many.slice(k))}</em></b>`;
  };
  const pairs = (list, o) => box(`<div class="plu-pairs plu-x">${list.map((p) => `<div>${pairHTML(p, o)}</div>`).join('')}</div>`);
  const FOUR = box(`<div class="plu-four plu-x">${[['s', 'bus', 'buses'], ['sh', 'dish', 'dishes'], ['ch', 'watch', 'watches'], ['x', 'box', 'boxes']]
    .map(([e, a, b]) => `<div><small>ends in ${e}</small><p>${pairHTML([a, b])}</p></div>`).join('')}</div>`);
  const TWO = box('<div class="plu-two plu-x">'
    + `<div><small>o is a vowel</small><p><span>t<mark>o</mark>y</span><i aria-hidden="true">→</i><b>toy<em>s</em></b></p><span>Just add s.</span></div>`
    + `<div><small>b is not a vowel</small><p><span>ba<mark>b</mark>y</span><i aria-hidden="true">→</i><b>bab<em>ies</em></b></p><span>Change the y to ies.</span></div></div>`);
  const SPECIAL = box(`<div class="plu-spec plu-x">${[['child', 'children'], ['man', 'men'], ['woman', 'women'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice']]
    .map((p) => `<div>${pairHTML(p, { special: true })}</div>`).join('')}</div>`);

  /* ---------- plu-pics: a counting picture ----------
     cfg: groups [[thing, n, label], ...] (one or two groups; things from THINGS; label optional), alt. */
  S.widget('plu-pics', (host, cfg) => {
    const gs = (cfg.groups || []).filter((g) => THINGS[g[0]]);
    const labels = gs.some((g) => g[2]);
    const H = labels ? 124 : 102, base = 94;
    const wt = gs.map((g) => g[1] + 0.8), sum = wt.reduce((a, b) => a + b, 0) || 1;
    let x = 10, s = `<line class="ground" x1="10" y1="${base}" x2="330" y2="${base}"/>`;
    gs.forEach((g, i) => {
      const w = 320 * wt[i] / sum;
      if (i) s += `<line class="plu-div" x1="${x.toFixed(1)}" y1="12" x2="${x.toFixed(1)}" y2="${base + 4}"/>`;
      s += row(THINGS[g[0]], g[1], x + (i ? 6 : 0), x + w - (i < gs.length - 1 ? 6 : 0), base);
      if (g[2]) s += `<text class="plu-t" x="${(x + w / 2).toFixed(1)}" y="${H - 8}">${esc(g[2])}</text>`;
      x += w;
    });
    const alt = cfg.alt || gs.map((g) => (g[1] === 1 ? aOrAn(THINGS[g[0]].one) : `${NUM[g[1]]} of them, each one ${aOrAn(THINGS[g[0]].one)}`)).join('; and ');
    const b = el('div', 'nw');
    b.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 ${H}" role="img" aria-label="${esc(cap(alt))}">${s}</svg>`;
    host.appendChild(b);
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  const pics = (...groups) => ({ type: 'plu-pics', groups });

  /* ---------- plu-card: a picture card ----------
     cfg: thing (a key of THINGS): one thing, marked by Check.
          count (optional): how many to show. Without it, any number from two up will do.
          start (optional): how many to show at first (default 1).
          wrong (optional): a message for any wrong word, in place of the built in ones.
          things ['box', 'baby', ...]: a free board instead, with a chip for each thing; nothing is
          marked, and the line of words says whether the spelling is right.
     + and − change how many there are (one to five). The four buttons change the word: Add s,
     Add es, Change y to ies, Special word. Back at one, the word goes back to the word for one.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('plu-card', (host, cfg, ctx) => {
    const list = (cfg.things || [cfg.thing]).filter((k) => THINGS[k]);
    const marked = !ctx.figure && !ctx.free && !cfg.things;
    let key = list[0], n = Math.min(MAX, Math.max(1, cfg.start || 1)), end = '', touched = false, locked = false, mark = '';
    const th = () => THINGS[key];
    const word = () => (n < 2 || !end ? th().one : end === 'new' ? th().many : withEnd(th().one, end));
    const label = () => `${NUM[n]} ${word()}`;
    const w = el('div', 'plu');
    w.innerHTML = `${cfg.things ? `<div class="plu-pick" role="group" aria-label="Choose a thing">${list.map((k) => `<button type="button" class="plu-chip" data-t="${k}" aria-pressed="false">${esc(THINGS[k].one)}</button>`).join('')}</div>` : ''}
      <div class="plu-show"><svg class="pic-svg" viewBox="0 0 340 104" role="img"></svg><div class="plu-word" aria-live="polite"></div></div>
      <div class="plu-count" role="group" aria-label="How many">
        <button type="button" class="plu-pm" data-a="minus" aria-label="Take one away">−</button><span class="plu-n" aria-hidden="true"></span><button type="button" class="plu-pm" data-a="plus" aria-label="Add one more">+</button>
      </div>
      <div class="plu-ends" role="group" aria-label="Ways to change the word">
        <button type="button" class="plu-end" data-e="s" aria-pressed="false">Add s</button>
        <button type="button" class="plu-end" data-e="es" aria-pressed="false">Add es</button>
        <button type="button" class="plu-end" data-e="ies" aria-pressed="false">Change y&nbsp;to&nbsp;ies</button>
        <button type="button" class="plu-end" data-e="new" aria-pressed="false">Special word</button>
      </div>
      <div class="plu-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), show = w.querySelector('.plu-show'), wordEl = w.querySelector('.plu-word'), numEl = w.querySelector('.plu-n'), noteEl = w.querySelector('.plu-note');
    const say = (t) => { noteEl.textContent = t; };

    function paint(fresh) {
      const t = th(), one = t.one;
      svg.innerHTML = `<line class="ground" x1="12" y1="96" x2="328" y2="96"/>${row(t, n, 10, 330, 96)}`;
      svg.setAttribute('aria-label', n === 1 ? aOrAn(one) : `${NUM[n]} of them, each one ${aOrAn(one)}`);
      let wd;
      if (n < 2 || !end) wd = esc(one);
      else if (end === 'new') wd = `<em>${esc(t.many)}</em>`;
      else if (end === 'ies') wd = `${esc(one.slice(0, -1))}<em>ies</em>`;
      else wd = `${esc(one)}<em>${end}</em>`;
      wordEl.innerHTML = `<span class="plu-num">${NUM[n]}</span> ${wd}`;
      numEl.textContent = n;
      show.className = 'plu-show' + (mark ? ' ' + mark : '');
      w.querySelectorAll('[data-e]').forEach((b) => b.setAttribute('aria-pressed', String(n > 1 && b.dataset.e === end)));
      w.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === key)));
      if (fresh && !S.reducedMotion()) { wordEl.classList.remove('new'); void wordEl.offsetWidth; wordEl.classList.add('new'); }
    }
    /** Free board: once there is more than one and the word has changed, say whether it is spelt right. */
    const verdict = () => (marked || n < 2 || !end ? '' : word() === pluralOf(th()) ? ' That is how we spell it.' : ' That is not how we spell it. Try another button.');
    const stillOne = () => `The word still says “${th().one}”, which is for one.`;
    function changed(msg, speak) {
      mark = ''; touched = true; S.sfx('tap');
      say(msg + verdict());
      paint(true); ctx.changed();
      if (speak && S.pref('readAloud', false)) S.speak(label());
    }
    function act(a) {
      const t = th(), one = t.one;
      if (a === 'plus') {
        if (n >= MAX) return say(`${cap(NUM[MAX])} is the most this card can hold.`);
        n++;
        return changed(end ? `Now there are ${NUM[n]}: “${label()}”.` : `Now there are ${NUM[n]}. ${stillOne()}${n === 2 ? ' Tap a button to change the word.' : ''}`, true);
      }
      if (a === 'minus') {
        if (n <= 1) return say('There is only one. That is the fewest.');
        n--;
        if (n === 1) { const had = !!end; end = ''; return changed(`Back to one: “one ${one}”.${had ? ' One needs no ending.' : ''}`, true); }
        return changed(end ? `Now there are ${NUM[n]}: “${label()}”.` : `Now there are ${NUM[n]}. ${stillOne()}`, true);
      }
      // an ending or the special word
      if (n < 2) return say(`There is just one ${one}. One needs no ending. Tap + to add more first.`);
      if (a === end) return say(`The word already says “${word()}”.`);
      if (a === 'ies' && !/y$/.test(one)) return say(`“${one}” does not end in y, so there is no y to change.`);
      if (a === 'new' && !t.many) return say(`“${one}” is not one of the special words. Try an ending.`);
      const before = word(); end = a;
      if (a === 'new') return changed(t.many === one ? `“${one}” is special. It stays the same: “${label()}”.` : `“${one}” is special. It becomes “${t.many}”.`, true);
      return changed(`“${before}” becomes “${word()}”.`, true);
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('[data-t]');
      if (c) { key = c.dataset.t; n = 1; end = ''; mark = ''; S.sfx('tap'); say(`One ${th().one}. Tap + to add more.`); paint(true); return; }
      const b = ev.target.closest('[data-a],[data-e]'); if (b) act(b.dataset.a || b.dataset.e);
    });
    say(`One ${th().one}. Tap + to add more.`); paint(false);

    /** What her word shows, said kindly, without spelling the right word. */
    function whyNot(got) {
      const t = th(), one = t.one, W = wayOf(t);
      if (W === 'new') return `“${got}” is not how we say it. Is “${one}” one of the special words?`;
      if (W === 'es' && end === 's') return `Say “${got}” out loud. It does not sound right. Look at how “${one}” ends.`;
      if (W === 'ies' && end === 's') return `Look at the letter just before the y in “${one}”. Is it a vowel: a, e, i, o or u?`;
      if (W === 'ies' && end === 'es') return `“${got}” still has its y. Look at the letter just before the y in “${one}”.`;
      if (W === 's' && end === 'ies') return `Look at the letter just before the y in “${one}”. Is it a vowel: a, e, i, o or u?`;
      if (W === 's' && end === 'es') return /y$/.test(one) ? `“${got}” has an extra e. Look at the letter just before the y in “${one}”.` : `“${got}” has an extra e. Does “${one}” end in s, sh, ch or x?`;
      return `Look at “${got}” again. Is that how we write more than one ${one}?`;
    }

    return {
      speak: () => `The card shows ${label()}. The buttons are: take one away, add one more, add s, add e s, change y to i e s, special word.`,
      ready: () => touched || !marked,
      check() {
        if (!marked) return { ok: true };
        const t = th(), got = word();
        let msg = '';
        if (cfg.count && n !== cfg.count) msg = `The card shows ${NUM[n]}. Tap + or − until there are ${NUM[cfg.count]}.`;
        else if (n < 2) msg = `There is just one ${t.one}. Tap + to make more than one.`;
        else if (!end) msg = `There are ${NUM[n]} now, but the word still says “${t.one}”. That is for one. Which button changes it?`;
        else if (got !== pluralOf(t)) msg = cfg.wrong || whyNot(got);
        if (!msg) { mark = 'right'; paint(false); say(`“${label()}”.`); return { ok: true }; }
        mark = 'wrong'; paint(false);
        say(cfg.count && n !== cfg.count ? 'The number needs another look.' : 'The word needs another look.');
        return { ok: false, msg };
      },
      retry() { mark = ''; paint(false); say('Tap + or −, or a button, to change the card.'); },
      reveal() {
        if (cfg.count) n = cfg.count; else if (n < 2) n = 2;
        end = wayOf(th()); touched = true; mark = 'right';
        paint(false); say(`“${label()}”.`);
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  const card = (thing, count) => ({ type: 'plu-card', thing, count });

  window.Studio.topic({
    id: 'e-plural', subject: 'english', title: 'One and many',
    unit: 'Grammar',
    blurb: 'Use words like a, two and many to tell one from more than one. Then spell the plural: add s or es, change y to ies, or use a special word like children.',
    badge: { name: 'Plural spotter', glyph: 'words' },
    lessons: [
      {
        id: 'many', title: 'One or many', mins: 5,
        goal: 'Use words like a, two and many to tell one from more than one, and add s for more than one.',
        screens: [
          { type: 'widget', text: 'This is a picture card. The + button adds one more cat.', ask: 'Tap + until there are three. Then make the word match.',
            widget: card('cat', 3),
            hint: 'Count the cats. Is it one, or more than one? Which button changes the word?',
            why: '“three cats”. For more than one cat, we add s.' },
          { type: 'say', title: 'Singular and plural',
            text: [`Just one is ${term('singular')}: one cat.`, `More than one is ${term('plural')}: three cats. Most naming words add s.`],
            fig: pics(['cat', 1, 'one cat'], ['cat', 3, 'three cats']) },
          { type: 'widget', text: 'Some words tell you how many.', ask: 'Tap the two words that tell how many.',
            widget: { type: 'mark', text: 'Mum bought a melon and six oranges.', answers: [2, 5], what: 'word that tells how many', whats: 'words that tell how many',
              notes: { Mum: '“Mum” names a person. Which words tell how many?', bought: '“bought” tells what Mum did. Which words tell how many?', melon: '“melon” names a fruit. Look at the word just before it.', and: '“and” joins two things. Which words tell how many?', oranges: '“oranges” names a fruit. Look at the word just before it.' } },
            hint: 'Look at the word just before each fruit.',
            why: '“a melon” is one melon. “six oranges” is more than one orange. A and six tell how many.' },
          { type: 'sort', ask: 'One, or more than one?', bins: ['One', 'More than one'],
            items: [['a pen', 0], ['two pens', 1], ['an egg', 0], ['many birds', 1], ['one shoe', 0], ['some cups', 1]],
            hint: 'Look at the first word of each one, and at the end of the naming word.',
            why: 'A, an and one mean just one. Two, many and some mean more than one, so the naming word ends in s.' },
          { type: 'choice', fig: pics(['bird', 2]), ask: 'Which sentence is right?',
            options: ['I can see two birds.', 'I can see two bird.', 'I can see a birds.'], answer: 0,
            wrong: { 1: '“Two” means more than one. Look at the end of “bird”. Does it say more than one?', 2: '“A” means just one, but “birds” means more than one. Do they match?' },
            hint: 'Count the birds. Then check that the words match.',
            why: '“I can see two birds.” Two means more than one, so bird adds s.' },
          { type: 'widget', ask: 'Tap every plural naming word.',
            widget: { type: 'mark', text: 'The girls fed a duck and two hens.', answers: [1, 7], what: 'plural naming word', whats: 'plural naming words',
              notes: { duck: '“duck” is singular: a duck, just one.', two: '“two” tells how many. Which naming word does it tell about?', fed: '“fed” is a doing word. Find the naming words that mean more than one.', a: '“a” tells how many: just one. Find the naming words that mean more than one.' } },
            hint: 'Find the naming words first. Which ones mean more than one?',
            why: 'Girls and hens are plural: more than one girl, more than one hen. A duck is singular.' },
          { type: 'fill', fig: pics(['apple', 1], ['apple', 4]), template: 'Here is one {0}. Here are four {1}.', bank: ['apple', 'apples'], answers: ['apple', 'apples'], reuse: true,
            ask: 'Fill in both gaps.',
            wrong: { apple: '“apple” is for one. Look at the word before each gap.', apples: '“apples” is for more than one. Look at the word before each gap.' },
            hint: 'Look at the word just before each gap.',
            why: '“one apple” is singular. “four apples” is plural, so apple adds s.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['There', 'are', 'many', 'shells', 'on', 'the', 'beach', '.'], extra: ['shell'],
              wrong: { shell: '“Many” means more than one. Does “shell” mean more than one?' } },
            why: '“There are many shells on the beach.” Many means more than one, so shell adds s.' },
          { type: 'write', fig: pics(['ball', 4]), ask: 'Write a sentence about the picture. Say how many there are.',
            need: [['balls', 'footballs', 'basketballs']], min: 3,
            needMsg: 'Name what is in the picture. Is there one, or more than one?',
            short: 'Add a few more words. How many are there, and what are they?',
            example: 'I can see four balls.',
            hint: 'Count them. Then name them, and make the word say more than one.',
            why: 'Four is more than one, so ball adds s: four balls.' },
        ],
        takeaways: ['Just one is singular: a cat. More than one is plural: three cats.', 'Words like a, one, two, many and some tell you how many.', 'Most naming words add s for more than one.'],
        say: { prompt: 'In your own words: how do you know when a naming word should be plural?', ref: 'Look at the words that tell how many. Two, many and some mean more than one, so the naming word is plural, like three cats. A and one mean just one.' },
      },
      {
        id: 'ses', title: 'Adding s or es', mins: 5,
        goal: 'Add es to words that end in s, sh, ch or x, and add s to the rest.',
        screens: [
          { type: 'choice', fig: pairs([['bus', 'buses'], ['dish', 'dishes'], ['watch', 'watches'], ['box', 'boxes']]), text: 'Look at how these words change for more than one.',
            ask: 'What do bus, dish, watch and box add?', options: ['They add es.', 'They add s.'], answer: 0, cols: true,
            wrong: { 1: 'Look at “buses”. After “bus”, is there just an s, or more?' },
            hint: 'Look at the letters after “bus” in “buses”.',
            why: 'Bus, dish, watch and box all add es: buses, dishes, watches, boxes.' },
          { type: 'say', title: 'Adding es',
            text: ['Words that end in s, sh, ch or x add es.', 'Say “boxes” out loud. You can hear the es at the end.'],
            fig: FOUR },
          { type: 'widget', ask: 'Tap + to make two. Then make the word match.', widget: card('box', 2),
            hint: 'Look at how “box” ends. Which ending goes with that?',
            why: '“two boxes”. Box ends in x, so it adds es.' },
          { type: 'sort', ask: 'Add s or add es?', bins: ['Add s', 'Add es'],
            items: [['fox', 1], ['cup', 0], ['brush', 1], ['hat', 0], ['bench', 1], ['frog', 0]],
            hint: 'Look at how each word ends: s, sh, ch or x?',
            why: 'Fox, brush and bench end in x, sh and ch, so they add es. Cup, hat and frog just add s.' },
          { type: 'choice', fig: pics(['bus', 2]), ask: 'Which sentence is spelt right?',
            options: ['We took two buses.', 'We took two buss.', 'We took two bus.'], answer: 0,
            wrong: { 1: 'Say “buss” out loud. It sounds just like one bus. Look at how bus ends.', 2: '“Two” means more than one. The word must change.' },
            hint: 'Bus ends in s. Say each one out loud.',
            why: '“We took two buses.” Bus ends in s, so it adds es.' },
          { type: 'widget', ask: 'One word is spelt wrong. Tap it.',
            widget: { type: 'mark', text: 'Dad has two watchs and three boxes.', answers: [3], what: 'mistake', whats: 'mistakes',
              notes: { boxes: '“boxes” is spelt right. Look at the other word that means more than one.', two: '“two” is fine. It tells how many. Look at the naming word after it.', three: '“three” is fine. It tells how many.', Dad: '“Dad” is fine. Look at the words that mean more than one.' } },
            hint: 'Find the two plural naming words. Check how each one ends.',
            why: '“watchs” should be “watches”. Watch ends in ch, so it adds es.' },
          { type: 'fill', fig: pics(['dish', 1], ['dish', 3]), template: 'Mum washed one {0}. Dad washed three {1}.', bank: ['dish', 'dishes', 'dishs'], answers: ['dish', 'dishes'],
            ask: 'Fill in both gaps.',
            wrong: { dishs: 'Say “dishs” out loud. It is hard to say. Look at how dish ends.', dishes: '“dishes” is for more than one. Which gap is for just one?', dish: '“dish” is for one. Which gap is for more than one?' },
            hint: 'Look at the word just before each gap.',
            why: '“one dish” is singular. “three dishes” is plural, and dish ends in sh, so it adds es.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['Two', 'foxes', 'hid', 'in', 'the', 'bushes', '.'], extra: ['bushs'],
              wrong: { bushs: 'Say “bushs” out loud. It is hard to say. Look at how bush ends.' } },
            why: '“Two foxes hid in the bushes.” Fox ends in x and bush ends in sh, so both add es.' },
          { type: 'write', fig: pics(['glass', 3]), text: 'Each one is a glass.', ask: 'Write a sentence that says how many there are.',
            need: ['glasses'], min: 3,
            needMsg: 'Use the word for more than one glass. Look at how glass ends.',
            short: 'Add a few more words. How many are there?',
            example: 'I can see three glasses.',
            hint: 'Glass ends in s. What does a word like that add?',
            why: 'Glass ends in s, so it adds es: three glasses.' },
        ],
        takeaways: ['Most naming words add s: cup, cups.', 'Words that end in s, sh, ch or x add es: buses, dishes, watches, boxes.', 'Say the word out loud. You can hear the es.'],
        say: { prompt: 'In your own words: when do you add es instead of s?', ref: 'Add es when the word ends in s, sh, ch or x, like bus, buses and box, boxes. Most other words just add s.' },
      },
      {
        id: 'y', title: 'Words ending in y', mins: 5,
        goal: 'Look at the letter before the y: change the y to ies, or just add s.',
        screens: [
          { type: 'choice', fig: pairs([['baby', 'babies'], ['cherry', 'cherries'], ['puppy', 'puppies']]), text: 'Baby, cherry and puppy end in y. Look at what happens.',
            ask: 'What happens to the y?', options: ['The y goes, and ies is added.', 'The y stays, and s is added.', 'The y stays, and es is added.'], answer: 0,
            wrong: { 1: 'Look at “babies”. Can you find the y from “baby”?', 2: 'Look at “babies”. Can you find the y from “baby”?' },
            hint: 'Look for the y in “babies”.',
            why: 'Baby becomes babies. The y goes, and ies is added: babies, cherries, puppies.' },
          { type: 'say', title: 'Change y to ies',
            text: 'For words like baby, change the y to ies. One cherry, three cherries.',
            fig: pics(['cherry', 1, 'one cherry'], ['cherry', 3, 'three cherries']) },
          { type: 'widget', ask: 'Tap + to make two. Then make the word match.', widget: card('baby', 2),
            hint: 'Baby ends in y. What happened to the y in “cherries”?',
            why: '“two babies”. The y in baby changes to ies.' },
          { type: 'choice', fig: pairs([['toy', 'toys'], ['key', 'keys'], ['boy', 'boys']]), text: 'Toy, key and boy end in y too. Look again.',
            ask: 'What happens to their y?', options: ['The y stays, and s is added.', 'The y goes, and ies is added.', 'The y stays, and es is added.'], answer: 0,
            wrong: { 1: 'Look at “toys”. Can you find the y from “toy”?', 2: 'Look at “toys”. Count the letters after the y.' },
            hint: 'Look for the y in “toys”.',
            why: 'Toy becomes toys. The y stays, and we just add s: toys, keys, boys.' },
          { type: 'say', title: 'Look just before the y',
            text: [`A ${term('vowel')} is a, e, i, o or u.`, 'After a vowel, just add s. After any other letter, change the y to ies.'],
            fig: TWO },
          { type: 'sort', ask: 'Just add s, or change the y?', bins: ['Add s', 'y to ies'],
            items: [['key', 0], ['puppy', 1], ['day', 0], ['story', 1], ['monkey', 0], ['lady', 1]],
            hint: 'Look at the letter just before the y. Is it a vowel?',
            why: 'Key, day and monkey have a vowel before the y, so they add s. Puppy, story and lady do not, so the y changes to ies.' },
          { type: 'widget', ask: 'Make three. Then make the word match.', widget: card('key', 3),
            hint: 'Look at the letter just before the y in “key”.',
            why: '“three keys”. The letter before the y is e, a vowel, so key just adds s.' },
          { type: 'choice', fig: pics(['butterfly', 3]), text: 'Here is a long word that ends in y.', ask: 'One butterfly, three …',
            options: ['butterflies', 'butterflys', 'butterflyes'], answer: 0,
            wrong: { 1: 'Look at the letter just before the y in “butterfly”. Is it a vowel?', 2: '“butterflyes” still has its y. Look at the letter just before the y.' },
            hint: 'Find the letter just before the y.',
            why: 'The letter before the y is l, not a vowel, so the y changes to ies: butterflies.' },
          { type: 'write', fig: pics(['puppy', 3]), text: 'Each one is a puppy.', ask: 'Write a sentence that says how many there are.',
            need: ['puppies'], min: 3,
            needMsg: 'Use the word for more than one puppy. Look at the letter just before the y.',
            short: 'Add a few more words. How many are there?',
            example: 'I can see three puppies.',
            hint: 'Puppy ends in y. Is the letter before it a vowel?',
            why: 'The letter before the y in puppy is p, not a vowel, so the y changes to ies: three puppies.' },
        ],
        takeaways: ['For a word that ends in y, look at the letter just before the y.', 'A vowel before the y? Just add s: toys, keys.', 'Any other letter? Change the y to ies: babies, cherries.'],
        say: { prompt: 'In your own words: why do we write babies, but toys?', ref: 'In baby, the letter before the y is not a vowel, so the y changes to ies. In toy, the letter before the y is o, a vowel, so we just add s.' },
      },
      {
        id: 'special', title: 'Special plurals', mins: 5,
        goal: 'Use the special plurals: children, men, women, feet, teeth, mice, sheep and fish.',
        screens: [
          { type: 'choice', fig: pics(['child', 1, 'one child'], ['child', 3, 'three ?']), text: 'Count the people on the right.', ask: 'One child, three …',
            options: ['children', 'childs', 'childrens'], answer: 0, cols: true,
            wrong: { 1: 'Say “three childs” out loud. Have you heard anyone say it? Think of what a teacher calls the whole class.', 2: '“childrens” has an extra s on the end. Say it out loud. Does it sound right?' },
            hint: 'Think of what a teacher calls the whole class.',
            why: 'Child becomes children. It is a special word: it changes, and adds no s.' },
          { type: 'say', title: 'Special plurals',
            text: [`Some words change into a new word for more than one. They are ${term('special plurals')}.`, 'They do not add s.'],
            fig: SPECIAL },
          { type: 'widget', ask: 'Tap + to make two. Then make the word match.', widget: card('mouse', 2),
            hint: 'Is mouse in the list of special words?',
            why: '“two mice”. Mouse is a special word: one mouse, two mice.' },
          { type: 'fill', template: 'I brush my {0} and wash my {1}.', bank: ['teeth', 'tooths', 'feet', 'foots'], answers: ['teeth', 'feet'],
            ask: 'Fill in both gaps.',
            wrong: { tooths: '“tooths” adds s. Is tooth one of the special words?', foots: '“foots” adds s. Is foot one of the special words?', feet: 'You wash your feet, but do you brush them? Which word goes with brush?', teeth: 'You brush your teeth. Which word goes with wash?' },
            hint: 'Both words are special. Neither one adds s.',
            why: '“I brush my teeth and wash my feet.” Tooth becomes teeth, and foot becomes feet.' },
          { type: 'choice', fig: pics(['sheep', 1, 'one sheep'], ['sheep', 3, 'three ?']), ask: 'One sheep, three …',
            options: ['sheep', 'sheeps'], answer: 0, cols: true,
            wrong: { 1: '“sheeps” adds s. Sheep is one of the special words. Do special words add s?' },
            hint: 'Sheep is one of the special words.',
            why: 'Sheep stays the same: one sheep, three sheep. Fish does the same: one fish, two fish.' },
          { type: 'sort', ask: 'Does it add an ending, or is it special?', bins: ['Adds an ending', 'Special'],
            items: [['man', 1], ['cup', 0], ['foot', 1], ['baby', 0], ['fish', 1], ['dish', 0]],
            hint: 'Is it one of the special words? Then it does not add s or es.',
            why: 'Man, foot and fish are special: men, feet, fish. Cup, baby and dish add an ending: cups, babies, dishes.' },
          { type: 'widget', ask: 'Two words are wrong. Tap them.',
            widget: { type: 'mark', text: 'The childs saw three mouses in the shed.', answers: [1, 4], what: 'mistake', whats: 'mistakes',
              notes: { shed: '“shed” is fine. There is just one shed.', three: '“three” is fine. It tells how many. Look at the naming word after it.', saw: '“saw” is fine. Look at the naming words.', The: '“The” is fine. Look at the naming words.' } },
            hint: 'Look at the naming words that mean more than one.',
            why: '“childs” should be “children”, and “mouses” should be “mice”. Both are special words.' },
          { type: 'choice', fig: pics(['foot', 2]), text: 'Feet does not end in s, but it still means more than one.', ask: '“My feet … cold.” Which word fits?',
            options: ['are', 'is'], answer: 0, cols: true,
            wrong: { 1: '“Is” is for one. Is it one foot, or more than one?' },
            hint: 'Is it one foot, or more than one?',
            why: '“My feet are cold.” Feet means more than one foot, so it goes with are, just as in Is or are?' },
          { type: 'write', fig: pics(['sheep', 4]), text: 'Each one is a sheep.', ask: 'Write a sentence about them. Use “are”.',
            need: ['sheep', 'are'], min: 3,
            short: 'Add a few more words. What are the sheep doing?',
            example: 'The sheep are eating grass.',
            hint: 'Remember, sheep stays the same for more than one.',
            why: 'Sheep stays the same for more than one, and more than one takes are.' },
        ],
        takeaways: ['Some plurals are special words: children, men, women, feet, teeth, mice.', 'Some stay the same: one sheep, two sheep; one fish, two fish.', 'Special plurals still mean more than one: the children are, my feet are.'],
        say: { prompt: 'In your own words: what is a special plural? Give two.', ref: 'A special plural is a new word for more than one, with no s added, like child, children and mouse, mice. Some stay the same, like sheep.' },
      },
    ],
    keyIdeas: [
      { id: 'one', text: 'Just one is <b>singular</b>: a cat. More than one is <b>plural</b>: three cats.', say: 'What do singular and plural mean?', fig: pics(['cat', 1, 'one cat'], ['cat', 3, 'three cats']) },
      { id: 'clue', text: 'Some words tell you <b>how many</b>. A, an and one mean one. Two, many and some mean more than one: two cats, never two cat or a cats.', say: 'Why is “two cat” wrong?' },
      { id: 'ses', text: 'Most naming words <b>add s</b>. Words that end in s, sh, ch or x <b>add es</b>: buses, dishes, watches, boxes.', say: 'Which words add es?', fig: pairs([['cup', 'cups'], ['bus', 'buses'], ['box', 'boxes']]) },
      { id: 'y', text: 'For a word that ends in y, look at the letter before the y. A vowel? Just add s: toys, keys. Any other letter? Change the y to <b>ies</b>: babies, cherries.', say: 'Why do we write babies, but toys?', fig: pairs([['toy', 'toys'], ['baby', 'babies']]) },
      { id: 'special', text: 'Some plurals are <b>special words</b>: child, children; man, men; woman, women; foot, feet; tooth, teeth; mouse, mice.', say: 'What is more than one tooth?' },
      { id: 'same', text: 'Some words <b>stay the same</b>: one sheep, two sheep; one fish, two fish.', say: 'What is more than one sheep?' },
      { id: 'are', text: 'A plural goes with <b>are</b>, even without an s: the children are, my feet are.', say: 'Do you say “my feet is” or “my feet are”? Why?' },
    ],
    glossary: [
      { term: 'singular', def: 'Just one. A cat, one box.' },
      { term: 'plural', def: 'More than one. Two cats, three boxes.' },
      { term: 'ending', def: 'Letters added to the end of a word, like s, es or ies.' },
      { term: 'vowel', def: 'One of the letters a, e, i, o and u.' },
      { term: 'special plural', def: 'A new word for more than one, with no s added. Child, children; mouse, mice.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'many', ask: 'Which sentence is right?', options: ['I have two cats.', 'I have two cat.', 'I have a cats.'], answer: 0,
        why: 'Two means more than one, so cat adds s: two cats.' },
      { type: 'widget', lesson: 'many', ask: 'Tap every plural naming word.',
        widget: { type: 'mark', text: 'A girl gave three apples to her friends.', answers: [4, 7], what: 'plural naming word', whats: 'plural naming words' },
        why: 'Apples and friends are plural: more than one. Girl is singular: a girl.' },
      { type: 'choice', lesson: 'ses', ask: 'One fox, three …', options: ['foxes', 'foxs', 'fox'], answer: 0, cols: true,
        why: 'Fox ends in x, so it adds es: foxes.' },
      { type: 'widget', lesson: 'ses', ask: 'Use the picture card. Tap + to make two, then make the word match.', widget: card('dish', 2),
        why: '“two dishes”. Dish ends in sh, so it adds es.' },
      { type: 'choice', lesson: 'y', ask: 'One puppy, two …', options: ['puppies', 'puppys', 'puppyes'], answer: 0, cols: true,
        why: 'The letter before the y in puppy is p, not a vowel, so the y changes to ies: puppies.' },
      { type: 'choice', lesson: 'y', ask: 'One key, two …', options: ['keys', 'keies', 'keyes'], answer: 0, cols: true,
        why: 'The letter before the y in key is e, a vowel, so key just adds s: keys.' },
      { type: 'fill', lesson: 'special', ask: 'Which word fits?', template: 'Two {0} and a woman sat on the bench.', bank: ['men', 'mans', 'mens'], answers: ['men'],
        why: 'Man is a special word: one man, two men.' },
      { type: 'choice', lesson: 'special', ask: 'Which sentence is right?', options: ['The children are playing.', 'The childs are playing.', 'The childrens are playing.'], answer: 0,
        why: 'Child is a special word: children. It adds no s.' },
    ],
    explain: [
      { q: 'Ali wrote: “I saw two babys and three childs at the park.” What needs fixing? Tell me why.',
        points: ['Babys should be babies.', 'The letter before the y in baby is b, not a vowel, so the y changes to ies.', 'Childs should be children, because child is a special word.'],
        model: 'It should be “I saw two babies and three children at the park.” In baby, the letter before the y is not a vowel, so the y changes to ies. Child is a special word, so more than one is children.' },
      { q: 'Mei wrote “two boxs” and “two toies”. What should she have written? Tell me why.',
        points: ['Boxes, because box ends in x, and words that end in x add es.', 'Toys, because the letter before the y in toy is o, a vowel, so it just adds s.'],
        model: 'She should have written “two boxes” and “two toys”. Box ends in x, so it adds es. Toy ends in y, but the letter before the y is o, a vowel, so it just adds s.' },
    ],
    simulate: [
      { title: 'Picture card', intro: 'Choose a thing. Tap + to add more, then choose how the word changes.',
        widget: { type: 'plu-card', things: ['cat', 'box', 'bus', 'dish', 'watch', 'baby', 'cherry', 'toy', 'key', 'child', 'mouse', 'tooth', 'sheep'] },
        prompts: ['Try box with Add s. Does it sound right?', 'Try cherry, then toy. Which one changes its y?', 'Find two things that need Special word.'] },
      { title: 'Spot the mistake', intro: 'Each sentence has one plural that is spelt wrong. Tap it.',
        screens: [
          { type: 'widget', ask: 'Tap the word that is spelt wrong.', widget: { type: 'mark', text: 'I ate two cherrys after lunch.', answers: [3], what: 'mistake', whats: 'mistakes' },
            why: '“cherrys” should be “cherries”. The letter before the y is r, not a vowel, so the y changes to ies.' },
          { type: 'widget', ask: 'Tap the word that is spelt wrong.', widget: { type: 'mark', text: 'We packed four boxs of books.', answers: [3], what: 'mistake', whats: 'mistakes' },
            why: '“boxs” should be “boxes”. Box ends in x, so it adds es.' },
          { type: 'widget', ask: 'Tap the word that is spelt wrong.', widget: { type: 'mark', text: 'My little brother lost two tooths.', answers: [5], what: 'mistake', whats: 'mistakes' },
            why: '“tooths” should be “teeth”. Tooth is a special word.' },
          { type: 'widget', ask: 'Tap the word that is spelt wrong.', widget: { type: 'mark', text: 'The monkies climbed the tree.', answers: [1], what: 'mistake', whats: 'mistakes' },
            why: '“monkies” should be “monkeys”. The letter before the y is e, a vowel, so monkey just adds s.' },
          { type: 'widget', ask: 'Tap the word that is spelt wrong.', widget: { type: 'mark', text: 'There are three sheeps on the hill.', answers: [3], what: 'mistake', whats: 'mistakes' },
            why: '“sheeps” should be “sheep”. Sheep stays the same for more than one.' },
        ] },
      { title: 'Which word?', intro: 'Choose the plural that fits.',
        screens: [
          { type: 'choice', ask: 'One glass, two …', options: ['glasses', 'glasss', 'glass'], answer: 0, cols: true, why: 'Glass ends in s, so it adds es: glasses.' },
          { type: 'choice', ask: 'One lady, three …', options: ['ladies', 'ladys', 'ladyes'], answer: 0, cols: true, why: 'The letter before the y in lady is d, not a vowel, so the y changes to ies: ladies.' },
          { type: 'choice', ask: 'One toy, three …', options: ['toys', 'toies', 'toyes'], answer: 0, cols: true, why: 'The letter before the y in toy is o, a vowel, so toy just adds s: toys.' },
          { type: 'choice', ask: 'One woman, two …', options: ['women', 'womans', 'womens'], answer: 0, cols: true, why: 'Woman is a special word: one woman, two women.' },
          { type: 'choice', ask: 'One tooth, two …', options: ['teeth', 'tooths', 'teeths'], answer: 0, cols: true, why: 'Tooth is a special word: one tooth, two teeth.' },
          { type: 'choice', ask: 'One peach, four …', options: ['peaches', 'peachs', 'peach'], answer: 0, cols: true, why: 'Peach ends in ch, so it adds es: peaches.' },
        ] },
    ],
  });
})();
