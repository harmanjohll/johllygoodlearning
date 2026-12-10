/* NasLearn · English · Sound alike words (Primary 2 vocabulary and spelling)
   Words that sound the same, but are spelt differently and mean different
   things (homophones, named once in the glossary; the lessons say sound alike
   words). The sentence, a picture or the meaning tells you which spelling you
   need. Pairs: sun and son, be and bee, blue and blew; see and sea, hear and
   here, right and write; eight and ate, four and for, no and know; two, to and
   too, taught last (two is the number, to as in go to school, too means also
   or more than you want). Links back to Sounds and spelling: the long e sound spelt ee or ea
   (see, sea), the magic e (ate), and quiet letters (write, know).
   Left out on purpose: there, their and they’re; your and you’re; its and
   it’s; pairs beyond P2 (one and won, by and buy, road and rode, meet and
   meat, flower and flour, week and weak, pair and pear, tail and tale).
   Topic scenes (prefix hom): hom-bee, hom-blow, hom-wind, hom-beach, hom-bird,
   hom-write, hom-eggs, hom-hand, hom-soup, hom-cats, hom-balloons.
   Small pictures in a 120 by 100 box (ICON) for the pair card and for sort rows.
   Topic CSS: hom-si, hom-tab and the widget classes below.
   Two widgets of its own, registered here:
     hom-pair  a pair card: two or three spellings and their pictures; tap a
               spelling, then its picture. The line under it says what
               happened. In a figure the words sit under their pictures with a
               sentence each; in Play each match says at once if it fits, and
               chips choose the pair.
     hom-fix   tap a word with a line under it to change its spelling (two or
               three spellings go round in turn); Check marks the ones that are
               not right. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

  S.css('e-homo', `
.pic-svg .hom-t{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .hom-num{font:700 26px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hom-tag{font:700 11px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hom-sum{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hom-board{font:700 26px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hom-q{fill:var(--shu)}
.pic-svg .hom-hi{fill:var(--paper)}
.pic-svg .hom-ok{fill:none;stroke:var(--ok);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .hom-path{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:3 6;stroke-linecap:round}
.pic-svg .hom-thick{stroke-width:4}
.pic-svg .hom-stripe{fill:none;stroke:var(--ink2);stroke-width:6}
.pic-svg .hom-br{stroke-width:7}
.pic-svg .hom-air{fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round}
.hom-si{display:flex;align-items:center;gap:10px;min-width:0}
.hom-si svg{width:64px;max-width:64px;flex:none;margin:0}
.hom-si span{font-size:17px;line-height:1.3}
.q-sortrow:has(.hom-si) .seg button{font-size:19px;min-width:56px}
.hom-tab{display:grid;gap:8px;width:100%}
.hom-tab div{display:grid;grid-template-columns:76px minmax(0,1fr);gap:2px 12px;align-items:center;padding:8px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.hom-tab b{grid-row:span 2;font-size:28px;color:var(--subj);text-align:center}
.hom-tab span{font-size:15.5px;font-weight:700;color:var(--ink3)}
.hom-tab i{font-style:normal;font-size:19px}
.hom-pc{display:grid;gap:14px}
.hom-sets{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.hom-set{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:46px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.hom-set:hover{border-color:var(--ink3)}
.hom-set[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.hom-words{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.hom-w{appearance:none;font:700 28px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:4px;border-radius:12px;min-height:58px;min-width:92px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.hom-w:hover{border-color:var(--ink3)}
.hom-w:active{transform:translateY(2px)}
.hom-w.used{color:var(--ink3);border-style:dashed}
.hom-w[aria-pressed=true]{border-color:var(--subj);border-style:solid;background:var(--soft);color:var(--subj);box-shadow:0 0 0 3px var(--soft)}
.hom-pics{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px}
.hom-pic,.hom-card{display:grid;gap:6px;justify-items:center;align-content:start;padding:8px 6px 10px;border:1.5px solid var(--line2);border-radius:14px;background:var(--paper);color:var(--ink)}
.hom-pic{appearance:none;font:inherit;cursor:pointer;touch-action:manipulation}
.hom-pic:hover{border-color:var(--ink3)}
.hom-pic svg,.hom-card svg{width:100%;max-width:150px;height:auto;margin:0}
.hom-slot{display:grid;place-items:center;min-height:46px;min-width:72px;max-width:100%;padding:0 10px;border:2px dashed var(--line2);border-radius:10px;font:700 24px/1 var(--text)}
.hom-slot.on{border-style:solid;border-color:var(--subj);background:var(--soft);color:var(--subj)}
.hom-pic.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.hom-pic.right .hom-slot{border-color:var(--ok);background:var(--paper);color:var(--ink)}
.hom-pic.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.hom-pic.wrong .hom-slot{border-color:var(--shu)}
.hom-card b{font-size:26px;line-height:1.1;color:var(--subj)}
.hom-card span{font-size:15.5px;line-height:1.35;color:var(--ink2);text-align:center}
.hom-note,.hom-fnote{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
.hom-pc.locked .hom-w,.hom-pc.locked .hom-pic,.hom-fx.locked .hom-x{pointer-events:none}
.hom-fx{display:grid;gap:14px}
.hom-text{font-size:24px;line-height:2.3}
.hom-x{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:46px;min-width:46px;padding:0 8px;margin:0 1px;vertical-align:middle;font:inherit;line-height:1.2;color:var(--ink);background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px;cursor:pointer;touch-action:manipulation}
.hom-x:hover{background:var(--bg2)}
.hom-x.ch{border-bottom-style:solid;background:var(--soft);font-weight:700;color:var(--subj)}
.hom-x.right{border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.hom-x.wrong{border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
@media (prefers-reduced-motion:reduce){.hom-w{transition:none}}
`);

  /* ---------- drawings ---------- */
  const P = S.PERSON;
  const at = (x, y, k, svg) => `<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const label = (x, y, t) => `<text class="hom-t" x="${x}" y="${y}">${t}</text>`;
  const rays = (cx, cy, r1, r2, n) => [...Array(n)].map((_, k) => { const a = k * 2 * Math.PI / n; return `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}`; }).join('');
  const waves = (y, x0, x1) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 28) d += 'q7 -8 14 0t14 0'; return `<path class="ink" d="${d}" opacity=".6"/>`; };
  const HAIR = {
    short: '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>',
    long: '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>',
  };
  /** A child standing on (x, y), drawn like S.PERSON. o: hair 'long', look (eyes to the side), mouth 'o',
      arms and legs (paths), front (more drawing, in the child's own units). */
  const kid = (x, y, k, o) => {
    o = o || {};
    const e = o.look || 0;
    return `<g transform="translate(${x} ${y}) scale(${k})"><circle class="paper" cx="0" cy="-62" r="13"/>${HAIR[o.hair === 'long' ? 'long' : 'short']}`
      + `<circle class="dot" cx="${-4.5 + e}" cy="-62" r="1.6"/><circle class="dot" cx="${4.5 + e}" cy="-62" r="1.6"/>`
      + (o.mouth === 'o' ? `<circle class="dot" cx="${e}" cy="-55.5" r="2.6"/>` : `<path class="ink" d="M${-4 + e} -56q4 3 8 0"/>`)
      + `<path class="fill" d="M-12 -46h24l4 30h-32z"/><path class="ink" d="${o.arms || 'M-12 -42l-12 18M12 -42l12 18'}${o.legs || 'M-7 -16l-4 16M7 -16l4 16'}"/>${o.front || ''}</g>`;
  };
  /** A cat sitting, facing us, on (0, 0). */
  const CAT = '<path class="ink" d="M14 -4q16 0 14 -18"/><path class="fill" d="M-16 0C-18 -20 -10 -30 0 -30S18 -20 16 0Z"/>'
    + '<path class="fill" d="M-11 -42l-1 -14 9 8zM11 -42l1 -14 -9 8z"/><circle class="fill" cx="0" cy="-37" r="12"/>'
    + '<circle class="dot" cx="-4.5" cy="-38" r="1.6"/><circle class="dot" cx="4.5" cy="-38" r="1.6"/><path class="ink" d="M-3 -32q3 2 6 0M-6 0v-8M6 0v-8"/>';
  /** A small bird on (0, 0), facing right, singing. */
  const BIRD = '<path class="ink" d="M-2 -4v4M3 -4v4"/><path class="dye" d="M-10 -14l-11 -3 4 9z"/><ellipse class="dye" cx="0" cy="-12" rx="12" ry="9"/>'
    + '<circle class="dye" cx="10" cy="-22" r="7"/><path class="kin" d="M16 -25l8 -1-7 3zM16 -21l8 3-8 0z"/><circle class="dot" cx="12" cy="-23" r="1.4"/>';
  const note = (x, y) => `<ellipse class="dot" cx="${x}" cy="${y}" rx="5" ry="3.8" transform="rotate(-20 ${x} ${y})"/><path class="ink" d="M${x + 4.5} ${y - 1}v-17l7 4"/>`;
  const balloon = (x, y, cls, hx, hy) => `<path class="ink" d="M${hx} ${hy}Q${(hx + x) / 2 + 4} ${(hy + y) / 2} ${x} ${y + 18}"/><ellipse class="${cls}" cx="${x}" cy="${y}" rx="13" ry="17"/><path class="${cls}" d="M${x - 3} ${y + 20}h6l-3 -4z"/>`;

  /* Small pictures in a 120 by 100 box. name: what the picture shows, said in the line of words. */
  const ICON = {
    sun: { name: 'the sun', svg: `<path class="ink" d="${rays(60, 50, 29, 42, 8)}"/><circle class="kin" cx="60" cy="50" r="23"/>` },
    son: { name: 'a mum and her son', svg: `${P(42, 97, 1.04, { hair: 'long' })}${P(84, 97, 0.7)}<path class="ink" d="M67 71l-1 6"/>` },
    eye: { name: 'an eye', svg: '<path class="ink" d="M30 30l-7-9M45 22l-3-10M60 19v-11M75 22l3-10M90 30l7-9"/><path class="paper" d="M12 52Q60 8 108 52Q60 94 12 52Z"/>'
      + '<circle class="dye" cx="60" cy="52" r="18"/><circle class="dot" cx="60" cy="52" r="8"/><circle class="hom-hi" cx="65" cy="47" r="3.2"/>' },
    sea: { name: 'the waves and a fish', svg: '<circle class="kin" cx="98" cy="18" r="11"/><path class="soft" d="M4 46q7 -8 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0V96H4Z"/>'
      + `${waves(46, 4, 116)}${waves(84, 4, 116)}<path class="dye" d="M42 68q16 -14 34 0q-18 14 -34 0z"/><path class="dye" d="M44 68l-12 -9v18z"/><circle class="dot" cx="68" cy="66" r="2"/>` },
    ear: { name: 'an ear, with sounds coming in', svg: '<path class="paper" d="M40 20C60 6 86 18 84 44C83 58 72 62 70 72C68 86 56 92 46 84C41 80 44 72 44 64C44 56 36 52 36 40C36 30 37 24 40 20Z"/>'
      + '<path class="ink" d="M48 36C56 26 72 32 70 46C69 54 61 56 59 64"/><path class="ink" d="M98 40q-6 12 0 24M106 32q-9 20 0 40M114 24q-12 28 0 56"/>' },
    pin: { name: 'a map with a pin', svg: '<rect class="paper" x="8" y="12" width="104" height="80" rx="6"/><path class="soft" d="M74 62h30v22H74z"/>'
      + '<path class="ink" d="M8 54H112M60 12V92M8 30Q36 38 60 54" opacity=".45"/>'
      + '<path class="shu" d="M60 54C52 44 46 38 46 30A14 14 0 0 1 74 30C74 38 68 44 60 54Z"/><circle class="hom-hi" cx="60" cy="30" r="5"/>' },
    tick: { name: 'a sum with a tick', svg: '<rect class="paper" x="16" y="8" width="88" height="84" rx="4"/><text class="hom-sum" x="60" y="38">2 + 2 = 4</text><path class="hom-ok" d="M38 62l12 12 28 -30"/>' },
    pencil: { name: 'a pencil writing', svg: '<rect class="paper" x="10" y="12" width="78" height="80" rx="4"/><path class="ink" d="M20 32h56M20 50h56M20 68h56" opacity=".3"/>'
      + '<path class="ink" d="M22 46q4 -10 8 0t8 0 8 0 8 0"/>'
      + '<g transform="rotate(-45 82 58)"><rect class="kin" x="64" y="52" width="42" height="12"/><path class="ink" d="M64 52h42v12H64z"/><path class="paper" d="M64 52l-13 6 13 6z"/><path class="dot" d="M51 58l5 -2.3v4.6z"/><rect class="shu" x="106" y="52" width="8" height="12" rx="2"/></g>' },
    eight: { name: 'eight grapes on a plate', svg: '<text class="hom-num" x="60" y="26">8</text><ellipse class="paper" cx="60" cy="68" rx="54" ry="20"/><ellipse class="ink" cx="60" cy="68" rx="40" ry="12" opacity=".35"/>'
      + [36, 52, 68, 84].map((x) => `<circle class="dye" cx="${x}" cy="62" r="7"/><circle class="dye" cx="${x}" cy="75" r="7"/>`).join('') },
    plate: { name: 'an empty plate', svg: '<path class="ink" d="M100 10v28M94 10v10q0 6 6 6t6 -6V10"/><ellipse class="paper" cx="56" cy="68" rx="50" ry="20"/><ellipse class="ink" cx="56" cy="68" rx="36" ry="11" opacity=".35"/>'
      + '<path class="ink" d="M42 68l6 -8 4 6M62 72l4 -7 5 4"/>' + [[34, 72], [50, 76], [70, 64], [78, 74], [58, 62]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.6"/>`).join('') },
    four: { name: 'four balloons', svg: ['dye', 'kin', 'dye', 'kin'].map((c, k) => balloon(24 + k * 24, k % 2 ? 22 : 32, c, 60, 94)).join('') },
    gift: { name: 'a gift for Mum', svg: '<rect class="dye" x="14" y="44" width="58" height="48" rx="3"/><rect class="kin" x="39" y="44" width="8" height="48"/><rect class="dye" x="10" y="32" width="66" height="14" rx="3"/>'
      + '<rect class="kin" x="39" y="32" width="8" height="14"/><path class="kin" d="M43 32c-10 -14 -24 -6 -14 0zM43 32c10 -14 24 -6 14 0z"/>'
      + '<path class="ink" d="M76 40l12 14"/><path class="paper" d="M84 52h30v20H84l-6 -10z"/><text class="hom-tag" x="98" y="66">Mum</text>' },
    cats2: { name: 'two cats', svg: `<rect class="soft" x="8" y="88" width="104" height="8" rx="3"/>${at(36, 90, 1.12, CAT)}${at(84, 90, 1.12, CAT)}` },
    school: { name: 'a child walking to school', svg: '<path class="ink" d="M90 28v-20"/><path class="kin" d="M90 8l14 5-14 5z"/><path class="dye" d="M60 48l30 -20 30 20z"/><path class="fill" d="M65 48h50v46H65z"/>'
      + '<rect class="paper" x="83" y="68" width="14" height="26"/>' + `${P(20, 94, 0.76, { run: true })}<path class="hom-path" d="M38 68h14"/><path class="ink" d="M50 62l6 6-6 6"/>` },
    soup: { name: 'a hot bowl of soup', svg: '<path class="ink" d="M40 36q-6 -8 0 -16t0 -16M60 36q-6 -8 0 -16t0 -16M80 36q-6 -8 0 -16t0 -16"/><path class="ink" d="M90 46l22 -24"/>'
      + '<path class="dye" d="M12 52h96q0 38 -48 38t-48 -38z"/><ellipse class="fill" cx="60" cy="52" rx="48" ry="8"/>' },
    bee: { name: 'a bee', svg: '<ellipse class="paper" cx="50" cy="34" rx="12" ry="19" transform="rotate(-20 50 34)"/><ellipse class="paper" cx="70" cy="32" rx="12" ry="19" transform="rotate(20 70 32)"/>'
      + '<path class="dot" d="M31 62l-12 3 12 4z"/><ellipse class="kin" cx="60" cy="62" rx="30" ry="20"/><path class="hom-stripe" d="M52 45q-3 17 0 34M66 45q3 17 0 34"/><ellipse class="ink" cx="60" cy="62" rx="30" ry="20"/>'
      + '<circle class="dot" cx="92" cy="58" r="11"/><circle class="hom-hi" cx="95" cy="55" r="2.6"/><path class="ink" d="M94 48q2 -12 10 -14M88 48q-2 -12 4 -16"/>' },
    specs: { name: 'a pair of glasses', svg: '<circle class="soft" cx="36" cy="56" r="20"/><circle class="soft" cx="84" cy="56" r="20"/><path class="ink hom-thick" d="M56 54q4 -6 8 0M16 52L6 36M104 52l10 -16"/>'
      + '<circle class="ink hom-thick" cx="36" cy="56" r="20"/><circle class="ink hom-thick" cx="84" cy="56" r="20"/>' },
    ship: { name: 'a ship on the water', svg: '<path class="ink" d="M68 30v-14"/><path class="soft" d="M4 66q7 -8 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0V96H4Z"/>'
      + `${waves(66, 4, 116)}<rect class="kin" x="62" y="28" width="10" height="16"/><rect class="paper" x="40" y="44" width="40" height="16"/><path class="dye" d="M20 60h80l-12 18H32z"/>` },
  };
  const svgOf = (key) => `<svg class="pic-svg" viewBox="0 0 120 100" aria-hidden="true">${(ICON[key] || ICON.sun).svg}</svg>`;
  /** A picture with a caption, for a sort row. */
  const sp = (key, cap) => `<span class="hom-si">${svgOf(key)}<span>${cap}</span></span>`;

  /* ---------- scenes ---------- */
  S.scene('hom-bee', ground(160) + '<path class="hom-path" d="M16 150q26 -70 92 -48"/>'
    + '<path class="ink" d="M252 160V96"/><path class="dye" d="M252 132q20 -14 30 -4q-14 12 -30 4z"/><path class="dye" d="M252 144q-20 -14 -30 -4q14 12 30 4z"/>'
    + [0, 60, 120, 180, 240, 300].map((a) => { const r = a * Math.PI / 180; return `<circle class="shu" cx="${(252 + 15 * Math.cos(r)).toFixed(1)}" cy="${(80 + 15 * Math.sin(r)).toFixed(1)}" r="11"/>`; }).join('')
    + '<circle class="kin" cx="252" cy="80" r="9"/>' + at(92, 40, 1.15, ICON.bee.svg));
  S.scene('hom-blow', ground(160) + kid(96, 160, 1.1, { mouth: 'o', look: 2 })
    + '<path class="hom-air" d="M118 96h22M120 104h16M118 88l18 -5"/>'
    + '<rect class="soft" x="152" y="146" width="176" height="14" rx="3"/><path class="fill" d="M172 146v-40h130v40z"/>'
    + '<path class="dye" d="M172 106c16 12 32 -8 43 4s22 -8 32 2 21 -8 32 0 12 6 23 -4v-6H172z"/>'
    + [208, 237, 266].map((x) => `<rect class="paper" x="${x - 4}" y="82" width="8" height="24" rx="2"/><path class="hom-air" d="M${x} 78q-5 -7 0 -14t0 -14" opacity=".7"/>`).join(''));
  S.scene('hom-wind', ground(160) + '<path class="hom-air" d="M14 66q22 -10 44 0t36 -2M24 104q24 -10 50 0M176 96q40 -12 80 4M200 128q30 -8 60 2M180 62q20 -8 34 -2"/>'
    + kid(120, 160, 1.1, { arms: 'M-12 -42l-12 -22M12 -42l16 -20', look: 2 })
    + '<g transform="rotate(-22 244 52)"><ellipse class="dye" cx="244" cy="60" rx="30" ry="7"/><path class="dye" d="M224 58q2 -24 20 -24t20 24z"/></g>'
    + '<ellipse class="dye" cx="300" cy="40" rx="7" ry="4" transform="rotate(30 300 40)"/><ellipse class="dye" cx="186" cy="30" rx="7" ry="4" transform="rotate(-20 186 30)"/>');
  S.scene('hom-beach', '<circle class="kin" cx="44" cy="34" r="16"/><path class="soft" d="M10 72h320v46H10z"/>' + waves(72, 10, 330) + waves(96, 10, 330)
    + '<path class="ink" d="M250 38v-14"/><rect class="kin" x="244" y="36" width="12" height="18"/><rect class="paper" x="214" y="54" width="48" height="16"/><path class="dye" d="M190 70h96l-14 18h-68z"/>'
    + ground(152) + kid(110, 152, 1.05, { arms: 'M-12 -42l-12 18M12 -42l22 -12', look: 2 }));
  S.scene('hom-bird', ground(160) + '<path class="ink hom-br" d="M10 72Q70 62 150 76"/>'
    + '<ellipse class="dye" cx="40" cy="60" rx="14" ry="6" transform="rotate(-24 40 60)"/><ellipse class="dye" cx="128" cy="86" rx="14" ry="6" transform="rotate(24 128 86)"/>'
    + at(80, 69, 1.9, BIRD) + note(150, 44) + note(184, 64) + note(206, 34)
    + kid(262, 160, 1.1, { hair: 'long', look: -2, arms: 'M-12 -42l-12 18M12 -42l7 -22' }));
  S.scene('hom-write', ground(160)
    + kid(112, 160, 1.15, { hair: 'long', look: 2, arms: 'M-12 -42l-12 18' })
    + '<rect class="paper" x="56" y="126" width="258" height="9" rx="2"/><path class="ink" d="M72 135V160M298 135V160"/>'
    + '<path class="paper" d="M140 126l6 -16h48l-6 16z"/><path class="paper" d="M188 126l6 -16h48l-6 16z"/><path class="ink" d="M152 116h34M150 121h32M200 116h34M198 121h32" opacity=".4"/>'
    + '<path class="ink" d="M126 112L156 120"/><path class="kin" d="M154 121l9 -17 4 2 -9 17z"/><path class="ink" d="M154 121l9 -17 4 2 -9 17z"/>');
  S.scene('hom-eggs', '<line class="ground" x1="20" y1="156" x2="320" y2="156"/><rect class="fill" x="66" y="62" width="208" height="88" rx="10"/>'
    + [98, 146, 194, 242].map((x) => `<ellipse class="paper" cx="${x}" cy="86" rx="17" ry="20"/><ellipse class="paper" cx="${x}" cy="126" rx="17" ry="20"/>`).join(''));
  S.scene('hom-hand', ground(160) + '<rect class="paper" x="172" y="18" width="150" height="88" rx="4"/><text class="hom-board" x="232" y="72">3 + 4 =</text><text class="hom-board hom-q" x="296" y="72">?</text>'
    + kid(88, 160, 1.1, { arms: 'M-12 -42l-12 18M12 -42l10 -32', look: 2 })
    + '<rect class="paper" x="36" y="124" width="112" height="8" rx="2"/><path class="ink" d="M48 132V160M136 132V160"/>');
  S.scene('hom-soup', '<rect class="soft" x="40" y="146" width="260" height="12" rx="3"/>' + at(74, 4, 1.6, ICON.soup.svg));
  S.scene('hom-cats', at(71, 6, 1.65, ICON.cats2.svg));
  S.scene('hom-balloons', ground(150)
    + balloon(118, 28, 'dye', 137, 85) + balloon(156, 22, 'dye', 137, 85) + kid(110, 150, 1.05, { hair: 'long', arms: 'M-12 -42l-12 18M12 -42l14 -20' })
    + balloon(194, 22, 'kin', 213, 85) + balloon(232, 28, 'kin', 213, 85) + kid(240, 150, 1.05, { arms: 'M-12 -42l-14 -20M12 -42l12 18' })
    + label(110, 168, 'Mei') + label(240, 168, 'Ben'));

  /* What each word means, said kindly. Used by both widgets when a word is in the wrong place. */
  const MEAN = {
    sea: '“sea” is the big salty water where fish swim.',
    see: '“see” is what you do with your eyes.',
    sun: '“sun” is the bright light in the sky.',
    son: '“son” is a boy in a family.',
    hear: '“hear” is what you do with your ears.',
    here: '“here” means this place.',
    right: '“right” means correct, or the opposite of left.',
    write: '“write” means to put words on paper.',
    eight: '“eight” is the number 8.',
    ate: '“ate” tells what someone did with food. It is the past of eat.',
    be: '“be” is the word in “be kind” and “be quiet”.',
    bee: '“bee” is a buzzing insect.',
    no: '“no” is the opposite of yes.',
    know: '“know” means you have it in your head.',
    blue: '“blue” is a colour, like the sky.',
    blew: '“blew” is the past of blow.',
    for: '“for” is the small word in “a gift for you”.',
    four: '“four” is the number 4.',
    two: '“two” is the number 2.',
    to: '“to” is the small word in “go to school”.',
    too: '“too” means also, or more than you want.',
  };

  /* ---------- hom-pair: a pair card ----------
     cfg: words ['see', 'sea'], pics ['eye', 'sea'] (a picture from ICON for each word, in the same order),
          says ['I see with my eyes.', 'Fish swim in the sea.'] (a sentence for each word), both (a sentence
          with every word, shown when all are matched), order [1, 0] (the pictures’ order on screen; by default
          each picture moves along one place, so none sits under its own word), wrong { word: 'message' }.
          sets [{ words, pics, says, both }]: in Play, chips to choose a set.
     Tap a spelling, then the picture it goes with; tap a picture with no spelling chosen to take its word
     off. Check marks the pictures. In a figure the words sit under their pictures, with the sentences.
     In Play (cfg.free or ctx.free) each match says at once whether it fits. */
  S.widget('hom-pair', (host, cfg, ctx) => {
    const free = !!(cfg.free || ctx.free);
    const still = !free && !!(ctx.figure || cfg.static);
    const sets = cfg.sets || [cfg];
    let set, order, place, sel, marks, locked = false;
    const w = el('div', 'hom-pc');
    w.innerHTML = `${free && sets.length > 1 ? `<div class="hom-sets" role="group" aria-label="Choose the words">${sets.map((s, k) => `<button type="button" class="hom-set" data-s="${k}" aria-pressed="false">${esc(and(s.words))}</button>`).join('')}</div>` : ''}`
      + `${still ? '' : '<div class="hom-words" role="group" aria-label="Spellings"></div>'}<div class="hom-pics"></div>${still ? '' : '<div class="hom-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const wordsEl = w.querySelector('.hom-words'), picsEl = w.querySelector('.hom-pics'), noteEl = w.querySelector('.hom-note');
    const say = (t) => { if (noteEl) noteEl.textContent = t; };
    const TAP = 'Tap a word, then tap the picture it goes with.';
    const nameOf = (p) => (ICON[set.pics[p]] || ICON.sun).name;
    const allSaid = () => set.says.concat(set.both ? [set.both] : []).join(' ');

    function load(k) {
      set = sets[k];
      const n = set.words.length;
      order = set.order || set.words.map((_, i) => (i + 1) % n);
      place = still ? set.words.map((_, i) => i) : new Array(n).fill(null); // place[p]: the word on picture p (p is the word the picture belongs to)
      marks = new Array(n).fill('');
      sel = null;
      picsEl.style.setProperty('--n', n);
      w.querySelectorAll('.hom-set').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.s === k)));
    }
    function paint() {
      if (still) {
        picsEl.innerHTML = set.words.map((wd, p) => `<div class="hom-card" role="img" aria-label="${esc(`${wd}: ${set.says[p]}`)}">${svgOf(set.pics[p])}<b>${esc(wd)}</b><span>${esc(set.says[p])}</span></div>`).join('');
        return;
      }
      wordsEl.innerHTML = set.words.map((wd, i) => `<button type="button" class="hom-w${place.includes(i) ? ' used' : ''}" data-w="${i}" aria-pressed="${sel === i}">${esc(wd)}</button>`).join('');
      picsEl.innerHTML = order.map((p) => {
        const on = place[p];
        const lab = `Picture of ${nameOf(p)}${on != null ? `, with the word ${set.words[on]}` : ''}`;
        return `<button type="button" class="hom-pic${marks[p] ? ' ' + marks[p] : ''}" data-p="${p}" aria-label="${esc(lab)}">${svgOf(set.pics[p])}<span class="hom-slot${on != null ? ' on' : ''}">${on != null ? esc(set.words[on]) : ''}</span></button>`;
      }).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked || still) return;
      const sb = ev.target.closest('[data-s]');
      if (sb) { load(+sb.dataset.s); S.sfx('tap'); paint(); say(TAP); return; }
      const wb = ev.target.closest('[data-w]');
      if (wb) {
        const i = +wb.dataset.w;
        sel = sel === i ? null : i;
        S.sfx('tap');
        if (sel != null && S.pref('readAloud', false)) S.speak(set.words[i]);
        say(sel == null ? TAP : `“${set.words[i]}”. Now tap the picture it goes with.`);
        paint();
        const f = wordsEl.querySelector(`[data-w="${i}"]`); if (f && ev.detail === 0) f.focus({ preventScroll: true });
        return;
      }
      const pb = ev.target.closest('[data-p]'); if (!pb) return;
      const p = +pb.dataset.p;
      S.sfx('tap');
      if (sel == null) {
        if (place[p] == null) { say('Tap a word first, then its picture.'); return; }
        const was = set.words[place[p]];
        place[p] = null; marks = marks.map(() => '');
        say(`“${was}” is off the picture.`);
      } else {
        const wd = set.words[sel], prev = place[p];
        place = place.map((v) => (v === sel ? null : v));
        place[p] = sel;
        marks = marks.map(() => '');
        if (free) {
          marks[p] = sel === p ? 'right' : 'wrong';
          say(sel === p ? `Yes. ${set.says[p]}` : `Not this one. ${MEAN[wd] || ''} Try another picture.`);
        } else {
          say(`“${wd}” is under ${nameOf(p)}.${prev != null && prev !== sel ? ` “${set.words[prev]}” is back at the top.` : ''}`);
        }
        sel = null;
      }
      paint(); ctx.changed();
      const f = picsEl.querySelector(`[data-p="${p}"]`); if (f && ev.detail === 0) f.focus({ preventScroll: true });
    });
    load(0); paint(); say(TAP);

    return {
      speak: () => (still ? allSaid() : `The words are ${and(set.words)}. Tap a word, then tap the picture it goes with.`),
      ready: () => free || still || place.every((v) => v != null),
      check() {
        if (free || still) return { ok: true };
        const bad = order.filter((p) => place[p] !== p);
        if (!bad.length) {
          marks = marks.map(() => 'right'); paint(); say(allSaid());
          return { ok: true };
        }
        bad.forEach((p) => { marks[p] = 'wrong'; });
        paint();
        say(bad.length === 1 ? 'The picture marked needs another look.' : 'The pictures marked need another look.');
        const wd = set.words[place[bad[0]]];
        return { ok: false, msg: (cfg.wrong && cfg.wrong[wd]) || `${MEAN[wd] || `Read “${wd}” again.`} Which picture shows that?` };
      },
      retry() { order.forEach((p) => { if (marks[p] === 'wrong') place[p] = null; }); marks = marks.map(() => ''); sel = null; paint(); say(TAP); },
      reveal() { place = set.words.map((_, i) => i); marks = marks.map(() => 'right'); sel = null; paint(); say(allSaid()); },
      lock(on) { locked = !!on; w.classList.toggle('locked', locked); },
      destroy() {},
    };
  });

  /* ---------- hom-fix: tap a word to change its spelling ----------
     cfg: text, with each word that can change in square brackets. [here|*hear] shows “here”, and a tap
          changes it to “hear”; the star marks the right one (with no star, the first one shown is right).
          Three spellings go round in turn: [two|*to|too].
          wrong { word: 'message' } replaces the built in message when that word is in the wrong place.
     Check marks the words that are not right. In a figure or in Play nothing is marked. */
  S.widget('hom-fix', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const bits = [], slots = [];
    const re = /\[([^\]]+)\]/g;
    let at0 = 0, m;
    while ((m = re.exec(cfg.text))) {
      if (m.index > at0) bits.push(cfg.text.slice(at0, m.index));
      const opts = m[1].split('|'), k = opts.findIndex((o) => /^\*/.test(o));
      slots.push({ list: opts.map((o) => o.replace(/^\*/, '')), cur: 0, want: k < 0 ? 0 : k, mark: '' });
      bits.push({ k: slots.length - 1 });
      at0 = re.lastIndex;
    }
    if (at0 < cfg.text.length) bits.push(cfg.text.slice(at0));
    let touched = false, locked = false;
    const w = el('div', 'hom-fx');
    w.innerHTML = '<div class="hom-text"></div><div class="hom-fnote" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.hom-text'), noteEl = w.querySelector('.hom-fnote');
    const TAP = 'Tap a word with a line under it to change its spelling.';
    noteEl.textContent = TAP;
    const now = (s) => s.list[s.cur];
    const plain = () => bits.map((b) => (typeof b === 'string' ? b : now(slots[b.k]))).join('');

    function paint() {
      txt.innerHTML = bits.map((b) => {
        if (typeof b === 'string') return esc(b);
        const s = slots[b.k], c = now(s), nx = s.list[(s.cur + 1) % s.list.length];
        return `<button type="button" class="hom-x${s.cur !== 0 ? ' ch' : ''}${s.mark ? ' ' + s.mark : ''}" data-k="${b.k}" aria-label="${esc(`${c}. Tap to change it to ${nx}.`)}">${esc(c)}</button>`;
      }).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const wb = ev.target.closest('[data-k]'); if (!wb) return;
      const k = +wb.dataset.k, s = slots[k], was = now(s);
      s.cur = (s.cur + 1) % s.list.length;
      slots.forEach((x) => { x.mark = ''; });
      touched = true; S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(now(s));
      noteEl.textContent = `“${was}” is now spelt “${now(s)}”.`;
      paint(); ctx.changed();
      if (ev.detail === 0) { const f = txt.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    paint();

    /** What this spelling means, said kindly, without naming the one that fits. */
    function about(s) {
      const c = now(s), lc = c.toLowerCase();
      if (cfg.wrong && cfg.wrong[c] != null) return cfg.wrong[c];
      if (MEAN[lc]) return `${MEAN[lc]} Does that fit the sentence?`;
      return `Read the sentence out loud with “${c}”. Does it mean what it should?`;
    }

    return {
      speak: () => plain(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        // a word she changed away from the right one says the most about her thinking, so it speaks first
        const bad = slots.filter((s) => s.cur !== s.want).sort((x, y) => (y.want === 0) - (x.want === 0));
        slots.forEach((s) => { s.mark = s.cur !== s.want ? 'wrong' : ''; });
        if (!bad.length) {
          slots.forEach((s) => { s.mark = s.want !== 0 ? 'right' : ''; });
          paint(); noteEl.textContent = plain();
          return { ok: true };
        }
        paint();
        noteEl.textContent = bad.length === 1 ? 'The word marked needs another look.' : 'The words marked need another look.';
        return { ok: false, msg: about(bad[0]) };
      },
      retry() { slots.forEach((s) => { s.mark = ''; }); noteEl.textContent = TAP; paint(); },
      reveal() {
        slots.forEach((s) => { s.cur = s.want; s.mark = s.want !== 0 ? 'right' : ''; });
        touched = true; noteEl.textContent = plain(); paint();
      },
      lock(on) { locked = !!on; w.classList.toggle('locked', locked); },
      destroy() {},
    };
  });

  /* ---------- the pairs ---------- */
  const SET = {
    sun: { words: ['sun', 'son'], pics: ['sun', 'son'], says: ['The sun is hot.', 'Mrs Lim walks with her son.'], both: 'My son plays in the sun.' },
    see: { words: ['see', 'sea'], pics: ['eye', 'sea'], says: ['I see with my eyes.', 'Fish swim in the sea.'], both: 'I see the sea.' },
    hear: { words: ['hear', 'here'], pics: ['ear', 'pin'], says: ['I hear with my ears.', 'The pin shows you are here.'], both: 'Come here and hear the bird.' },
    write: { words: ['right', 'write'], pics: ['tick', 'pencil'], says: ['Your answer is right.', 'I write with a pencil.'], both: 'Write the right answer.' },
    eight: { words: ['eight', 'ate'], pics: ['eight', 'plate'], says: ['There are eight grapes on the plate.', 'Ali ate the grapes. The plate is empty.'], both: 'Ali ate eight grapes.' },
    four: { words: ['four', 'for'], pics: ['four', 'gift'], says: ['Mei has four balloons.', 'This gift is for Mum.'], both: 'Ben has four balloons for the party.' },
    two: { words: ['two', 'to', 'too'], pics: ['cats2', 'school', 'soup'], says: ['I have two cats.', 'We walk to school.', 'The soup is too hot.'] },
  };
  const pair = (k, extra) => Object.assign({ type: 'hom-pair' }, SET[k], extra || {});
  const TAPASK = 'Tap a word, then tap the picture it goes with.';
  const TOP = 'Read the sentence at the top again. It uses both words.';
  const FIX = 'Fix the wrong spelling. Tap a word with a line under it to change it.';
  const W = { what: 'wrong spelling', whats: 'wrong spellings' };

  window.Studio.topic({
    id: 'e-homo', subject: 'english', title: 'Sound alike words',
    unit: 'Words and sounds',
    blurb: 'Some words sound the same but are spelt differently and mean different things: see and sea; two, to and too. Use the sentence or a picture to choose the spelling, then spot the wrong one and fix it.',
    badge: { name: 'Sound alike spotter', glyph: 'fix' },
    lessons: [
      {
        id: 'same', title: 'Same sound, different word', mins: 5,
        goal: 'Hear that two words can sound the same, and use the picture or the sentence to choose the spelling.',
        screens: [
          { type: 'widget', text: '“My son plays in the sun.” Say it out loud. Two words sound the same.', ask: TAPASK,
            widget: pair('sun'),
            hint: TOP,
            why: 'The sun is the bright light in the sky. A son is a boy in a family. They sound the same, but they are spelt differently and mean different things.' },
          { type: 'say', title: 'Sound alike words',
            text: ['Sun and son sound the same. But they are spelt differently, and they mean different things.', `They are ${term('sound alike words')}.`],
            fig: pair('sun', { static: true }) },
          { type: 'choice', fig: pic('hom-bee', 'A bee flies to a flower.'), ask: 'Which spelling names the picture?',
            options: ['bee', 'be'], answer: 0, cols: true,
            wrong: { 1: '“be” sounds right, but it is the word in “Please be kind.” Is that the buzzing insect?' },
            hint: 'The insect is spelt like tree and three.',
            why: '“Bee” is the buzzing insect. It is spelt with ee, like tree. “Be” is the word in “Please be kind.”' },
          { type: 'fill', text: 'Mr Tan says to the class,', template: '“Please {0} quiet in the library.”', bank: ['be', 'bee'], answers: ['be'],
            ask: 'Which spelling fits?',
            wrong: { bee: '“bee” is a buzzing insect. Is Mr Tan talking about an insect?' },
            hint: 'Read the whole sentence. Is it about an insect?',
            why: '“Please be quiet.” Be is the word that fits. A bee is an insect.' },
          { type: 'sort', ask: 'Which spelling fills each gap?', bins: ['sun', 'son'],
            items: [['The … is hot today.', 0], ['Mum calls her … for dinner.', 1], ['We played in the … at the beach.', 0], ['Uncle Raj and his … play football.', 1], ['The … sets in the evening.', 0], ['Their baby … is one year old.', 1]],
            hint: 'Is it the light in the sky, or a boy in a family?',
            why: 'The sun is hot, it shines on the beach and it sets in the evening. A son is a boy in a family.' },
          { type: 'widget', text: 'Mei wrote this. One word sounds right, but it is spelt wrongly.', ask: 'Tap the wrong spelling.',
            widget: Object.assign({ type: 'mark', text: 'The son is very hot today.', answers: [1],
              notes: { hot: '“hot” is spelt right. Which word sounds right, but means something else?' } }, W),
            hint: 'Read each word. Does each one mean what Mei wants to say?',
            why: '“son” is a boy in a family. Mei means the light in the sky: “The sun is very hot today.”' },
          { type: 'widget', ask: FIX,
            widget: { type: 'hom-fix', text: 'A [be|*bee] buzzed past me. I tried to [*be|bee] still.' },
            hint: 'Read each sentence. Which one is about an insect?',
            why: '“A bee buzzed past me. I tried to be still.” A bee is the insect. Be is the word in “be still”.' },
          { type: 'choice', fig: pic('hom-blow', 'A boy stands by his birthday cake. The candles are out, and smoke rises from them.'),
            text: 'It was Ravi’s birthday yesterday.', ask: '“Ravi … out the candles.” Which spelling fits?',
            options: ['blew', 'blue'], answer: 0, cols: true,
            wrong: { 1: '“blue” is a colour, like the sky. Is the missing word a colour?' },
            hint: 'Is the missing word a colour, or something Ravi did?',
            why: '“Ravi blew out the candles.” Blew is the past of blow. Blue is a colour.' },
          { type: 'widget', fig: pic('hom-wind', 'The wind lifts a boy’s hat off his head. He reaches up for it.'), ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'wind', 'blew', 'my', 'hat', 'away', '.'], extra: ['blue'],
              wrong: { blue: '“blue” is a colour. What did the wind do to the hat?' } },
            why: '“The wind blew my hat away.” Blew tells what the wind did. Blue is a colour.' },
        ],
        takeaways: ['Sound alike words sound the same, but they are spelt differently and mean different things.', 'The sun is in the sky. A son is a boy in a family.', 'Read the sentence to choose: a bee buzzes, but be kind.'],
        say: { prompt: 'In your own words: what are sound alike words? Give two.', ref: 'They are words that sound the same, but are spelt differently and mean different things, like sun and son.' },
      },
      {
        id: 'seesea', title: 'See and sea, hear and here', mins: 5,
        goal: 'Choose see or sea, and hear or here, from what the sentence means.',
        screens: [
          { type: 'widget', text: '“I see the sea.” Say it out loud. Two words sound the same.', ask: TAPASK,
            widget: pair('see'),
            hint: TOP,
            why: '“I see the sea.” See is what your eyes do. The sea is the big salty water where fish swim.' },
          { type: 'say', title: 'One sound, two spellings',
            text: 'The long e sound can be spelt ee or ea. So see and sea sound the same. The sentence tells you which one you need.',
            fig: grid([['ee', 'see, tree, bee'], ['ea', 'sea, eat, tea']]) },
          { type: 'fill', fig: pic('hom-beach', 'Ali stands on the sand. He points at a ship out on the water.'), template: 'Ali can {0} a ship on the {1}.', bank: ['see', 'sea'], answers: ['see', 'sea'],
            ask: 'Fill in both gaps.',
            wrong: { sea: '“sea” is the water with waves. Which gap is about the water?', see: '“see” is what your eyes do. Which gap is about looking?' },
            hint: 'One gap is about looking. One gap is about the water.',
            why: '“Ali can see a ship on the sea.” See is what his eyes do. The sea is the water.' },
          { type: 'sort', ask: 'Which spelling goes with each picture?', bins: ['see', 'sea'],
            items: [[sp('eye', 'an eye'), 0], [sp('sea', 'waves and a fish'), 1], [sp('specs', 'glasses'), 0], [sp('ship', 'a ship on the water'), 1]],
            hint: 'Is the picture about looking, or about the water?',
            why: 'Eyes and glasses help you see. Waves, fish and ships belong to the sea.' },
          { type: 'widget', text: '“Come here and hear the bird.” Two more words that sound the same.', ask: TAPASK,
            widget: pair('hear'),
            hint: 'Look inside each spelling. One of them has a part of your body in it.',
            why: 'Hear has ear in it: you hear with your ears. Here means this place.' },
          { type: 'widget', fig: pic('hom-bird', 'A bird sings on a branch. A girl puts her hand by her ear to listen.'), text: 'Nas wrote about the picture.', ask: 'Tap the wrong spelling.',
            widget: Object.assign({ type: 'mark', text: 'I can here the bird sing.', answers: [2],
              notes: { bird: '“bird” is spelt right. Which word sounds right, but means something else?', sing: '“sing” is spelt right. Which word sounds right, but means something else?' } }, W),
            hint: 'Which word tells what Nas does with her ears? Check its spelling.',
            why: '“here” means this place. Nas listens with her ears: “I can hear the bird sing.”' },
          { type: 'widget', ask: FIX,
            widget: { type: 'hom-fix', text: 'Come [hear|*here], Ben. Can you [*hear|here] the bell?' },
            hint: 'Which sentence is about a place? Which one is about your ears?',
            why: '“Come here, Ben. Can you hear the bell?” Here means this place. You hear with your ears.' },
          { type: 'choice', fig: pic('hom-write', 'A girl stands at a desk, writing in a book with a pencil.'), text: 'Miss Ong gives Nas a new book.',
            ask: '“Please … your name on it.” Which spelling fits?', options: ['write', 'right'], answer: 0, cols: true,
            wrong: { 1: '“right” means correct, or the opposite of left. Is that what Miss Ong is asking Nas to do?' },
            hint: 'Is it about putting words on paper, or about being correct?',
            why: '“Please write your name on it.” Write means to put words on paper. It starts with a quiet w. Right means correct.' },
          { type: 'widget', text: 'Miss Ong wants you to put the correct answer on paper.', ask: 'Make her sentence.',
            widget: { type: 'build', words: ['Please', 'write', 'the', 'right', 'answer', '.'],
              hint: 'Look at the two words that sound the same. Which one means to put words on paper?' },
            why: '“Please write the right answer.” Write means to put words on paper. Right means correct.' },
        ],
        takeaways: ['See is what your eyes do. The sea is the big salty water.', 'Hear has ear in it: you hear with your ears. Here means this place.', 'Write has a quiet w: you write with a pencil. Right means correct.'],
        say: { prompt: 'In your own words: how do you know whether to write hear or here?', ref: 'Hear is what you do with your ears, and it has ear in it. Here means this place.' },
      },
      {
        id: 'numbers', title: 'Numbers that sound alike', mins: 5,
        goal: 'Choose eight or ate, and four or for, and spell know with its quiet k.',
        screens: [
          { type: 'widget', text: '“Ali ate eight grapes.” Say it out loud. A number sounds like another word.', ask: TAPASK,
            widget: pair('eight'),
            hint: 'Count the grapes on one plate. Look at the other plate. What happened to its grapes?',
            why: 'Eight is the number 8. Ate is the past of eat: Ali ate the grapes. Ate has a magic e, like late and gate.' },
          { type: 'say', title: 'Eight and ate',
            text: ['Eight is the number 8. Ate tells what you did with food: today I eat, yesterday I ate.', 'Ate has a magic e, like late and gate.'],
            fig: pair('eight', { static: true }) },
          { type: 'fill', text: 'Ben tells Mum about his day.', template: 'I {0} my sandwich at recess.', bank: ['ate', 'eight'], answers: ['ate'],
            ask: 'Which spelling fits?',
            wrong: { eight: '“eight” is the number 8. Is Ben telling a number, or what he did?' },
            hint: 'Is the missing word a number, or something Ben did?',
            why: '“I ate my sandwich at recess.” Ate is the past of eat. Eight is the number 8.' },
          { type: 'choice', fig: pic('hom-eggs', 'A tray of eggs, in two rows of four.'), text: 'Mum counts the eggs in the tray.', ask: 'Which sentence is spelt right?',
            options: ['There are eight eggs.', 'There are ate eggs.'], answer: 0,
            wrong: { 1: '“ate” tells what someone did with food. Mum is counting. Which spelling is a number?' },
            hint: 'Count the eggs.',
            why: '“There are eight eggs.” Eight is the number 8. Ate is the past of eat.' },
          { type: 'widget', text: '“Ben has four balloons for the party.” Two more words that sound the same.', ask: TAPASK,
            widget: pair('four'),
            hint: 'Count the balloons. Then read the tag on the gift.',
            why: 'Four is the number 4. For is the small word in “a gift for Mum”.' },
          { type: 'sort', ask: 'Which spelling fills each gap?', bins: ['four', 'for'],
            items: [['A dog has … legs.', 0], ['This card is … Mum.', 1], ['I have … pencils.', 0], ['Thank you … the gift.', 1], ['My brother is … years old.', 0], ['We had rice … dinner.', 1]],
            hint: 'Try putting the number 4 in the gap. Does the sentence make sense?',
            why: 'Four legs, four pencils, four years old: four is the number 4. A card for Mum, thank you for the gift, rice for dinner: for is the small word.' },
          { type: 'widget', text: 'Ben wrote this. Two words sound right, but they are spelt wrongly.', ask: 'Tap the two wrong spellings.',
            widget: Object.assign({ type: 'mark', text: 'I have for apples, and I eight one.', answers: [2, 6],
              notes: { one: '“one” is spelt right here. It is the number 1.', apples: '“apples” is spelt right. Which words sound right, but mean something else?' } }, W),
            hint: 'Look closely at every word that sounds like a number.',
            why: '“I have four apples, and I ate one.” Four is the number 4. Ate tells what Ben did.' },
          { type: 'choice', fig: pic('hom-hand', 'A sum is on the board. A boy puts his hand up.'), text: 'Miss Ong writes a sum on the board. Ravi puts up his hand.',
            ask: '“I … the answer,” says Ravi. Which spelling fits?', options: ['know', 'no'], answer: 0, cols: true,
            wrong: { 1: '“no” is the opposite of yes. Is Ravi saying no to Miss Ong?' },
            hint: 'Look at Ravi’s hand. What does a hand up in class tell the teacher?',
            why: '“I know the answer.” Know means you have it in your head. It has a quiet k. No is the opposite of yes.' },
          { type: 'write', text: 'Mum asks, “Do you know where my keys are?”', starter: 'No, I do not', ask: 'Finish Nas’s answer.',
            need: ['know'], needMsg: 'Use the word that sounds like no, with a quiet k at the start.', min: 3,
            short: 'Add a few more words. What do you not have in your head?',
            example: 'No, I do not know where your keys are.',
            hint: 'Look at how Mum spells the word in her question.',
            why: 'Know means you have it in your head. It sounds like no, but it starts with a quiet k.' },
        ],
        takeaways: ['Eight is the number 8. Ate is the past of eat.', 'Four is the number 4. For is the small word in “a gift for you”.', 'Know has a quiet k. No is the opposite of yes.'],
        say: { prompt: 'In your own words: when do you write eight, and when do you write ate?', ref: 'Eight is the number 8, like eight eggs. Ate is the past of eat, like I ate my lunch.' },
      },
      {
        id: 'two', title: 'Two, to and too', mins: 5,
        goal: 'Choose two, to or too: the number, the small word in go to school, or the word that means also.',
        screens: [
          { type: 'widget', text: 'Three words sound the same: two, to and too. Say them.', ask: TAPASK,
            widget: pair('two'),
            hint: 'Start with the picture you can count. Then look at the arrow.',
            why: 'Two is the number 2: two cats. To is the small word in “walk to school”. Too can mean more than you want: too hot.' },
          { type: 'say', title: 'Two, to and too',
            text: 'Two is the number 2. To is a small word, as in go to school. Too means also, or more than you want.',
            fig: box(`<div class="hom-tab">${[['two', 'the number 2', 'I have two cats.'], ['to', 'a small word', 'We walk to school.'], ['too', 'also, or more than you want', 'Me too. It is too hot.']]
              .map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><i>${c}</i></div>`).join('')}</div>`) },
          { type: 'choice', fig: pic('hom-cats', 'Two cats sit side by side on a mat.'), text: 'Nas tells the class about her pets.', ask: 'Which sentence is spelt right?',
            options: ['I have two cats.', 'I have to cats.', 'I have too cats.'], answer: 0,
            wrong: { 1: '“to” is the small word in “go to school”. The gap needs a number. Which spelling is the number?', 2: '“too” means also, or more than you want. The gap needs a number. Which spelling is the number?' },
            hint: 'Count the cats.',
            why: '“I have two cats.” Two is the number 2. To and too sound the same, but they are not numbers.' },
          { type: 'fill', text: 'Ben tells Mum how he gets to school.', template: 'We go {0} school by bus.', bank: ['to', 'two', 'too'], answers: ['to'],
            ask: 'Which spelling fits?',
            wrong: { two: '“two” is the number 2. Is the gap a number?', too: '“too” means also, or more than you want. Read the sentence with it. Does that fit?' },
            hint: 'The gap tells where the bus goes.',
            why: '“We go to school by bus.” To is the small word that tells where we go.' },
          { type: 'fill', text: 'Mei has a red kite.', template: 'Ben has a kite {0}.', bank: ['too', 'to', 'two'], answers: ['too'],
            ask: 'Which spelling fits?',
            wrong: { to: '“to” is the small word in “go to school”. Read the sentence with it. Does it sound finished?', two: '“two” is the number 2. Read the sentence again. Is the gap a number?' },
            hint: 'Mei has a kite. Ben has one as well.',
            why: '“Ben has a kite too.” Too means also: Ben has one as well as Mei.' },
          { type: 'widget', fig: pic('hom-soup', 'A bowl of soup with steam rising from it.'), text: 'Siti wrote about her lunch.', ask: 'Tap the wrong spelling.',
            widget: Object.assign({ type: 'mark', text: 'This soup is to hot for me.', answers: [3],
              notes: { soup: '“soup” is spelt right. Which word sounds right, but means something else?', hot: '“hot” is spelt right. Which word sounds right, but means something else?' } }, W),
            hint: 'One word should mean more than she wants. Check its spelling.',
            why: '“to” is the small word in “go to school”. Siti means more than she wants: “This soup is too hot for me.”' },
          { type: 'widget', ask: 'Fix the wrong spellings. Tap a word with a line under it to change it.',
            widget: { type: 'hom-fix', text: 'Ali has [to|*two|too] fish. I want a fish [two|*too|to].' },
            hint: 'Which word is a number? Which word means also?',
            why: '“Ali has two fish. I want a fish too.” Two is the number 2. Too means also.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['My', 'two', 'friends', 'came', 'to', 'my', 'party', '.'], extra: ['too'],
              wrong: { too: '“too” means also, or more than you want. Does the sentence need that word? Look for the number and the small word.' } },
            why: '“My two friends came to my party.” Two is the number 2. To is the small word that tells where they came.' },
          { type: 'write', fig: pic('hom-balloons', 'Mei holds two balloons. Ben holds two balloons as well.'),
            ask: 'Write a sentence about Mei and Ben. Use the number 2 as a word, and the word that means also.',
            need: ['two', 'too'], needMsg: 'Use the word for the number 2, and the word that means also.', min: 5,
            short: 'Add more words. What do Mei and Ben have?',
            example: 'Mei has two balloons, and Ben has two balloons too.',
            hint: 'Count Mei’s balloons. Then say that Ben has them as well.',
            why: 'Two is the number 2. Too means also: Ben has them as well.' },
        ],
        takeaways: ['Two is the number 2: two cats.', 'To is a small word: we walk to school.', 'Too means also, or more than you want: me too, too hot.'],
        say: { prompt: 'In your own words: how are two, to and too different?', ref: 'Two is the number 2. To is the small word in “go to school”. Too means also, or more than you want.' },
      },
    ],
    keyIdeas: [
      { id: 'same', text: 'Some words <b>sound the same</b>, but they are spelt differently and mean different things: sun and son. They are sound alike words.', say: 'What are sound alike words? Give two.', fig: pair('sun') },
      { id: 'sentence', text: 'Read the <b>whole sentence</b> to choose the spelling. “I see the sea.” See is what your eyes do. The sea is the water.', say: 'How do you know whether to write see or sea?' },
      { id: 'hear', text: '<b>Hear</b> has ear in it: you hear with your ears. <b>Here</b> means this place: come here.', say: 'How can you remember how to spell hear?' },
      { id: 'numbers', text: '<b>Eight</b> is the number 8, and <b>ate</b> is the past of eat. <b>Four</b> is the number 4, and <b>for</b> is in “a gift for you”.', say: 'Which spelling is the number: eight or ate?' },
      { id: 'two', text: '<b>Two</b> is the number 2. <b>To</b> is in “go to school”. <b>Too</b> means also, or more than you want: me too, too hot.', say: 'What does too mean?' },
      { id: 'quiet', text: 'Some sound alike words have a <b>quiet letter</b>: write has a quiet w, and know has a quiet k.', say: 'Which letter is quiet in write?' },
    ],
    glossary: [
      { term: 'sound alike words', def: 'Words that sound the same, but are spelt differently and mean different things, like sea and see. They are also called homophones.' },
      { term: 'spelling', def: 'The letters of a word, in the right order. Sea is spelt s, e, a.' },
      { term: 'meaning', def: 'What a word tells us. The meaning of sea is the big salty water.' },
      { term: 'quiet letter', def: 'A letter you write but do not say, like the w in write and the k in know.' },
      { term: 'two, to and too', def: 'Two is the number 2. To is the small word in “go to school”. Too means also, or more than you want.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'same', ask: '“The … is very hot today.” Which spelling fits?', options: ['sun', 'son'], answer: 0, cols: true,
        why: 'The sun is the bright light in the sky. A son is a boy in a family.' },
      { type: 'fill', lesson: 'same', ask: 'Which spelling fits?', template: 'Please {0} kind to the new girl.', bank: ['be', 'bee'], answers: ['be'],
        why: 'Be is the word in “be kind”. A bee is a buzzing insect.' },
      { type: 'widget', lesson: 'seesea', ask: FIX,
        widget: { type: 'hom-fix', text: 'The [see|*sea] is blue today. I can [*see|sea] a boat on it.' },
        why: '“The sea is blue today. I can see a boat on it.” The sea is the water with waves. See is what your eyes do.' },
      { type: 'widget', lesson: 'seesea', ask: 'One word is spelt wrongly. Tap it.',
        widget: Object.assign({ type: 'mark', text: 'I can here the rain on the roof.', answers: [2] }, W),
        why: '“here” means this place. You hear with your ears: “I can hear the rain on the roof.”' },
      { type: 'choice', lesson: 'numbers', ask: 'Which sentence is spelt right?', options: ['I ate my lunch at noon.', 'I eight my lunch at noon.'], answer: 0,
        why: 'Ate is the past of eat. Eight is the number 8.' },
      { type: 'fill', lesson: 'numbers', ask: 'Which spelling fits?', template: 'This card is {0} Grandma.', bank: ['for', 'four'], answers: ['for'],
        why: 'For is the small word in “a card for Grandma”. Four is the number 4.' },
      { type: 'choice', lesson: 'two', ask: 'Which sentence is spelt right?', options: ['Ben has two pencils.', 'Ben has to pencils.', 'Ben has too pencils.'], answer: 0,
        why: 'Two is the number 2. To and too sound the same, but they are not numbers.' },
      { type: 'fill', lesson: 'two', ask: 'Which spelling fits?', template: 'Mei is going to the zoo, and I am going {0}.', bank: ['too', 'to', 'two'], answers: ['too'],
        why: 'Too means also: I am going as well.' },
    ],
    explain: [
      { q: 'Ali wrote: “I can here the birds.” What needs fixing? Tell me why.',
        points: ['It should be hear, spelt h, e, a, r.', 'Hear is what you do with your ears, and it has ear in it.', 'Here means this place, so it does not fit.'],
        model: 'It should be “I can hear the birds.” Hear is what you do with your ears, and it has the word ear in it. Here means this place, so it does not fit.' },
      { q: 'Mei wrote: “I have to cats.” What needs fixing? Tell me why.',
        points: ['It should be two.', 'Two is the number 2, and Mei has 2 cats.', 'To sounds the same, but it is the small word in “go to school”.'],
        model: 'It should be “I have two cats.” Two is the number 2. To sounds the same, but it is the small word in “go to school”.' },
    ],
    simulate: [
      { title: 'Sound alike pairs', intro: 'Choose some words. Tap a word, then tap its picture. The line under the pictures tells you if it fits.',
        widget: { type: 'hom-pair', sets: [SET.see, SET.sun, SET.hear, SET.write, SET.eight, SET.four, SET.two] },
        prompts: ['Choose see and sea. Which picture goes with each one?', 'Choose hear and here. Find the ear hiding inside one spelling.', 'Choose two, to and too. Say a sentence with each one.'] },
      { title: 'Fix the spelling', intro: 'Each sentence has a word that sounds right but is spelt wrongly. Tap it to change it.',
        screens: [
          { type: 'widget', ask: 'Fix the wrong spelling.', widget: { type: 'hom-fix', text: 'Can you [right|*write] your name?' },
            why: '“Can you write your name?” Write means to put words on paper.' },
          { type: 'widget', ask: 'Fix the wrong spelling.', widget: { type: 'hom-fix', text: 'I [no|*know] how to swim.' },
            why: '“I know how to swim.” Know means you have it in your head. It has a quiet k.' },
          { type: 'widget', ask: 'Fix the wrong spelling.', widget: { type: 'hom-fix', text: 'The wind [blue|*blew] the leaves away.' },
            why: '“The wind blew the leaves away.” Blew is the past of blow.' },
          { type: 'widget', ask: 'Fix the wrong spellings.', widget: { type: 'hom-fix', text: 'I [eight|*ate] [ate|*eight] dumplings.' },
            why: '“I ate eight dumplings.” Ate is the past of eat. Eight is the number 8.' },
          { type: 'widget', ask: 'Fix the wrong spellings.', widget: { type: 'hom-fix', text: 'Aunty May has a [sun|*son]. He plays in the [son|*sun].' },
            why: '“Aunty May has a son. He plays in the sun.” A son is a boy in a family. The sun is in the sky.' },
          { type: 'widget', ask: 'Fix the wrong spellings.', widget: { type: 'hom-fix', text: 'I went [too|*to|two] the park, and Ben came [to|*too|two].' },
            why: '“I went to the park, and Ben came too.” To tells where I went. Too means also.' },
        ] },
      { title: 'Which spelling?', intro: 'Read the whole sentence, then choose.',
        screens: [
          { type: 'choice', ask: '“We swam in the … at Sentosa.” Which spelling fits?', options: ['sea', 'see'], answer: 0, cols: true, why: 'The sea is the big salty water.' },
          { type: 'choice', ask: '“I can … the rain.” Which spelling fits?', options: ['hear', 'here'], answer: 0, cols: true, why: 'You hear with your ears. Hear has ear in it.' },
          { type: 'choice', ask: '“A dog has … legs.” Which spelling fits?', options: ['four', 'for'], answer: 0, cols: true, why: 'Four is the number 4.' },
          { type: 'choice', ask: '“A … is buzzing near the flowers.” Which spelling fits?', options: ['bee', 'be'], answer: 0, cols: true, why: 'A bee is a buzzing insect.' },
          { type: 'choice', ask: '“Do you … the way home?” asks Mum. Which spelling fits?', options: ['know', 'no'], answer: 0, cols: true, why: 'Know means you have it in your head.' },
          { type: 'choice', ask: '“This drink is … sweet for me.” Which spelling fits?', options: ['too', 'to', 'two'], answer: 0, cols: true, why: 'Too means more than you want here: the drink is sweeter than I like.' },
          { type: 'choice', ask: '“Please … the date at the top.” Which spelling fits?', options: ['write', 'right'], answer: 0, cols: true, why: 'Write means to put words on paper.' },
        ] },
    ],
  });
})();
