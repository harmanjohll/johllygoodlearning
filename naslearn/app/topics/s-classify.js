/* NasLearn · Science · Plants, animals, fungi and bacteria (Primary 3, Diversity)
   Classifying living things into groups by shared characteristics: the four
   big groups; plants that bear flowers and plants that do not (the fern and
   moss reproduce by spores); animal groups (mammals, birds, fish, amphibians,
   reptiles, insects) with the tricky cases (whale, bat, penguin, spider);
   fungi (mushroom, bread mould, yeast) and bacteria (useful and harmful).
   Topic-local: drawn scenes (cls-*) for the pic widget, and two interactives:
   cls-look (tap to look closer or see another day; a picture, does not mark)
   and cls-key (a yes or no key that classifies an animal; marks itself, or
   in the Play tab lets her choose any animal). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-classify', `
.pic-svg .cls-ns *{vector-effect:non-scaling-stroke}
.cls-lk{display:grid;gap:10px}
.cls-lk-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
.cls-lk-row{display:flex;gap:8px;justify-content:center}
.cls-lk-row button{appearance:none;flex:1 1 0;max-width:150px;min-height:48px;padding:0 8px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.cls-lk-row button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.cls-lk-row button:active,.cls-k button:active{transform:translateY(2px)}
.cls-gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cls-gr>div{display:grid;gap:2px;align-content:start;padding:9px 11px;border-radius:10px;border:1.5px solid var(--line2)}
.cls-gr b{font-size:18px;color:var(--subj)}
.cls-gr span{font-size:15.5px;line-height:1.35;color:var(--ink2)}
.cls-k{display:grid;gap:12px}
.cls-k-pick{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.cls-k-pick button{appearance:none;min-height:46px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.cls-k-pick button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.cls-k-card{display:grid;gap:8px;justify-items:center}
.cls-k-card .pic-svg{max-width:300px}
.cls-k-facts{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.cls-k-facts li{font-size:16px;line-height:1.3;padding:6px 12px;border-radius:999px;background:var(--bg2);color:var(--ink)}
.cls-k-steps{list-style:none;margin:0;padding:0;display:grid;gap:8px;counter-reset:clsk}
.cls-k-step{counter-increment:clsk;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 10px;align-items:center;padding:8px 8px 8px 12px;border:1.5px solid var(--line);border-radius:var(--radius);background:var(--paper)}
.cls-k-step>span:first-child{font-size:18px;line-height:1.3}
.cls-k-step>span:first-child::before{content:counter(clsk) ". ";font-weight:700;color:var(--subj)}
.cls-k-yn{display:flex;gap:6px}
.cls-k-yn button{appearance:none;min-width:58px;min-height:46px;padding:0 8px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.cls-k-yn button[aria-pressed=true]{border-color:var(--subj);background:var(--subj);color:var(--on)}
.cls-k-yn button:disabled{cursor:default}
.cls-k-step.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 7%,var(--paper))}
.cls-k-step.right{border-color:var(--ok)}
.cls-k-end{font-size:19px;font-weight:700;text-align:center;padding:10px;border-radius:var(--radius);border:1.5px dashed var(--subj)}
.cls-k-say{font-size:17px;line-height:1.4;text-align:center;color:var(--ink2);min-height:2.8em;display:grid;place-items:center}
`);

  /* ---------- drawing helpers (classes from the pic widget, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const G2 = '<line class="ground" x1="10" y1="146" x2="330" y2="146"/>';
  const f1 = (n) => +n.toFixed(1);
  const label = (x, y, s, size) => `<text x="${x}" y="${y}" style="font:700 ${size || 15}px var(--text);fill:var(--ink);text-anchor:middle">${s}</text>`;
  /** Place a drawing (drawn with its base at 0,0) at x, y, scaled by k. Small copies keep their line width. */
  const at = (x, y, k, svg) => `<g${k !== 1 ? ' class="cls-ns"' : ''} transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  /** The same, but the lines shrink too: for tiny copies of leafy drawings, so the leaves stay green. */
  const atThin = (x, y, k, svg) => `<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  const leaf = (x, y, r, k, cls) => `<path class="${cls || 'dye'}" d="M0 0q13-11 28 0q-15 11-28 0z" transform="translate(${x} ${y}) rotate(${r}) scale(${k || 1})"/>`;

  /* a hibiscus flower: five red petals, a gold centre and the long stalk in the middle */
  const flower = (x, y, r) => {
    const pet = [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${f1(-r * 0.62)}" rx="${f1(r * 0.52)}" ry="${f1(r * 0.64)}" transform="translate(${x} ${y}) rotate(${a})"/>`).join('');
    return `<g class="ink" style="stroke-width:3">${pet}</g><g class="shu">${pet}</g>`
      + `<path class="ink" d="M${x} ${y}l${f1(r * 0.95)} ${f1(-r * 0.8)}" style="stroke-width:2"/><circle class="kin" cx="${f1(x + r * 0.95)}" cy="${f1(y - r * 0.8)}" r="3.6"/><circle class="kin" cx="${x}" cy="${y}" r="${f1(r * 0.2)}"/>`;
  };
  const HIBISCUS = '<path class="ink" d="M0 0C1-30-3-62 2-98M1-38C12-44 22-54 28-68M0-60C-10-66-18-76-22-88"/>'
    + leaf(1, -22, 205, 1.1) + leaf(1, -26, -25, 1.1) + leaf(1, -50, 195) + leaf(14, -46, -45) + leaf(-12, -70, 210, 0.9) + leaf(2, -84, -35, 0.9) + leaf(22, -60, -80, 0.8)
    + flower(30, -78, 22) + flower(-24, -96, 15) + '<path class="shu" d="M2 -98c-6-4-6-14 0-18c6 4 6 14 0 18z"/><path class="ink" d="M2 -98c-6-4-6-14 0-18c6 4 6 14 0 18z"/>';

  /* a fern frond along a curve, its leaflets getting smaller towards the tip */
  const frond = (p0, c, p1, n, w, cls, dots) => {
    let s = `<path class="ink" d="M${p0[0]} ${p0[1]}Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}"/>`;
    for (let i = 0; i < n; i++) {
      const t = 0.16 + 0.8 * (i / (n - 1)), u = 1 - t;
      const px = u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], py = u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
      const tx = 2 * u * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), ty = 2 * u * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
      const a = Math.atan2(ty, tx) * 180 / Math.PI, sz = w * (1 - 0.6 * t);
      [1, -1].forEach((side) => {
        const tf = `translate(${f1(px)} ${f1(py)}) rotate(${f1(a + 62 * side)})`;
        s += `<ellipse class="${cls}" style="stroke-width:1.3" rx="${f1(sz)}" ry="${f1(sz * 0.38)}" transform="${tf} translate(${f1(sz)} 0)"/>`;
        if (dots) [0.5, 1, 1.5].forEach((d) => { s += `<circle class="kin" r="${f1(Math.max(1.8, sz * 0.13))}" transform="${tf} translate(${f1(sz * d)} 0)"/>`; });
      });
    }
    return s;
  };
  const FERN = frond([0, 0], [-24, -86], [-96, -84], 9, 13, 'dye') + frond([0, 0], [-8, -100], [-44, -124], 9, 13, 'dye')
    + frond([0, 0], [10, -100], [46, -122], 9, 13, 'dye') + frond([0, 0], [26, -84], [98, -82], 9, 13, 'dye') + frond([0, 0], [2, -90], [4, -134], 9, 12, 'dye');

  const TREE = '<rect class="fill" x="-6" y="-44" width="12" height="44" rx="2"/><circle class="dye" cx="0" cy="-62" r="26"/>';
  const CAT = '<g transform="translate(-171 -150)"><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/><path class="ink" d="M156 118l-4 5M164 124l-3 6M180 120l3 5M186 130l3 5M160 136l-3 5" opacity=".7"/></g>';
  const FROG = '<ellipse class="dye" cx="-38" cy="-18" rx="27" ry="17"/><ellipse class="dye" cx="38" cy="-18" rx="27" ry="17"/>'
    + '<ellipse class="dye" cx="-58" cy="-4" rx="16" ry="5"/><ellipse class="dye" cx="58" cy="-4" rx="16" ry="5"/>'
    + '<ellipse class="dye" cx="0" cy="-36" rx="36" ry="30"/><path class="ink" d="M-18 -16q18 9 36 0" opacity=".6"/>'
    + '<ellipse class="dye" cx="-15" cy="-4" rx="10" ry="5"/><ellipse class="dye" cx="15" cy="-4" rx="10" ry="5"/>'
    + '<circle class="dye" cx="-20" cy="-62" r="12"/><circle class="dye" cx="20" cy="-62" r="12"/>'
    + '<circle class="paper" cx="-20" cy="-63" r="7"/><circle class="paper" cx="20" cy="-63" r="7"/><circle class="dot" cx="-19" cy="-63" r="3.5"/><circle class="dot" cx="19" cy="-63" r="3.5"/>'
    + '<path class="ink" d="M-20 -44q20 9 40 0"/><path class="ink" d="M-28 -50q3-5 9-6M22 -36q4-3 9-2M-40 -24q3-4 8-4" opacity=".6"/>';
  const FISH = '<path class="kin" d="M-52 0c16-26 58-28 76 0c-18 28-60 26-76 0zM22 0l28-20v40z"/>'
    + '<path class="kin" d="M-12 -20q10-14 24-6l-6 8z"/><path class="ink" d="M-12 -20q10-14 24-6l-6 8zM-52 0c16-26 58-28 76 0c-18 28-60 26-76 0zM22 0l28-20v40z"/>'
    + '<path class="ink" d="M-30 -14q7 14 0 28"/>'
    + [[-18, -7], [-6, -9], [6, -7], [-18, 5], [-6, 7], [6, 5], [-12, -1], [0, -1], [12, -1]].map(([x, y]) => `<path class="ink" d="M${x} ${y - 4}q-5 4 0 8" style="stroke-width:1.5"/>`).join('')
    + '<circle class="dot" cx="-40" cy="-4" r="3"/>';
  const PENGUIN = '<path class="dot" d="M-32 -72q-20 26-14 46q10-14 16-32zM32 -72q20 26 14 46q-10-14-16-32z"/>'
    + '<path class="dot" d="M0 0C-34 0-40-40-34-70C-30-96-16-112 0-112S30-96 34-70C40-40 34 0 0 0Z"/>'
    + '<path class="paper" d="M0 -6C-22 -6-26-36-22-60C-20-76-12-84 0-84S20-76 22-60C26-36 22-6 0-6Z"/>'
    + '<circle class="paper" cx="-10" cy="-94" r="5"/><circle class="paper" cx="10" cy="-94" r="5"/><circle class="dot" cx="-9" cy="-94" r="2.4"/><circle class="dot" cx="9" cy="-94" r="2.4"/>'
    + '<path class="kin" d="M-7 -88h14l-7 13z"/><path class="kin" d="M-22 2q8-12 18-2zM4 0q10-10 18 2z"/>';
  /* ant and spider, seen from above, head to the right, centred on 0,0 */
  const ANT = '<path class="ink" d="M-2 -8L-16 -26L-34 -34M6 -9L6 -30L-2 -46M14 -8L28 -26L44 -32M-2 8L-16 26L-34 34M6 9L6 30L-2 46M14 8L28 26L44 32M46 -7L58 -22L72 -18M46 7L58 22L72 18M-12 0h8M20 0h4"/>'
    + '<ellipse class="fill" cx="-40" cy="0" rx="30" ry="19"/><ellipse class="fill" cx="6" cy="0" rx="15" ry="9.5"/><circle class="fill" cx="36" cy="0" r="13"/>'
    + '<circle class="dot" cx="42" cy="-6" r="2.4"/><circle class="dot" cx="42" cy="6" r="2.4"/>';
  const SPIDER = '<path class="ink" d="M30 -9L52 -30L72 -24M25 -12L38 -42L50 -56M19 -12L10 -44L-2 -58M13 -10L-10 -32L-28 -46M30 9L52 30L72 24M25 12L38 42L50 56M19 12L10 44L-2 58M13 10L-10 32L-28 46"/>'
    + '<ellipse class="fill" cx="-26" cy="0" rx="29" ry="23"/><ellipse class="fill" cx="22" cy="0" rx="18" ry="13"/>'
    + '<circle class="dot" cx="34" cy="-4" r="2"/><circle class="dot" cx="34" cy="4" r="2"/><circle class="dot" cx="30" cy="-8" r="1.6"/><circle class="dot" cx="30" cy="8" r="1.6"/>';
  const CROC = '<path class="dye" d="M-40 -12l-10 12h14l6-10zM0 -12l-8 12h14l4-10zM46 -12l-6 12h14l2-10z"/>'
    + '<path class="dye" d="M-150 -12Q-90 -20 -50 -34Q0 -44 50 -36L84 -32Q96 -42 108 -32L150 -26Q158 -22 152 -16L100 -12Q60 -6 -40 -10Q-100 -8 -150 -12Z"/>'
    + '<path class="ink" d="M-70 -30l6-7 6 7M-48 -36l6-7 6 7M-26 -40l6-7 6 7M-4 -42l6-7 6 7M18 -41l6-7 6 7M40 -38l6-7 6 7"/>'
    + '<path class="ink" d="M-40 -24h80M-40 -17h80M-20 -32v20M0 -34v22M20 -34v22" opacity=".45"/>'
    + '<path class="ink" d="M104 -21L150 -22M112 -21l3 4 3-4M124 -21l3 4 3-4M136 -22l3 4 3-4"/>'
    + '<circle class="paper" cx="97" cy="-35" r="5"/><circle class="dot" cx="98" cy="-35" r="2.2"/>';
  const MUSH = '<path class="paper" d="M-9 0C-8-16-8-30-7-40H7C8-30 8-16 9 0Z"/>'
    + '<path class="kin" d="M-34 -38C-34 -62 -18 -74 0 -74S34 -62 34 -38Q0 -46 -34 -38Z"/><path class="ink" d="M-34 -38C-34 -62 -18 -74 0 -74S34 -62 34 -38Q0 -46 -34 -38Z"/>'
    + '<path class="ink" d="M-24 -40l2 3M-12 -42l1 3M0 -42v3M12 -42l-1 3M24 -40l-2 3" opacity=".7"/>';
  const BREAD = '<path class="kin" d="M-70 62V-20C-90-30-88-70-56-72C-40-90 40-90 56-72C88-70 90-30 70-20V62Z"/>'
    + '<path class="paper" d="M-60 54V-24C-76-32-74-62-50-62C-36-78 36-78 50-62C74-62 76-32 60-24V54Z"/>'
    + '<path class="ink" d="M-30 -30q4-3 8 0M20 10q4-3 8 0M-20 30q4-3 8 0M30 -44q3-2 6 0" opacity=".5"/>';
  /* a fuzzy patch of mould */
  const mould = (x, y, r) => {
    let s = `<circle class="fill" cx="${x}" cy="${y}" r="${r}" style="stroke-dasharray:2 3"/>`;
    for (let k = 0; k < 9; k++) { const a = k * 40 * Math.PI / 180, d = r * (0.25 + 0.5 * ((k * 7) % 5) / 4); s += `<circle class="dot" cx="${f1(x + Math.cos(a) * d)}" cy="${f1(y + Math.sin(a) * d)}" r="${f1(Math.max(1.4, r * 0.12))}"/>`; }
    return s;
  };
  const bread = (spots) => `<ellipse class="soft" cx="170" cy="150" rx="130" ry="16"/>${at(170, 84, 1, BREAD + spots.map(([x, y, r]) => mould(x, y, r)).join(''))}`;
  /* tiny rods and dots inside a round view */
  const RODS = [[-0.5, -0.3, 20], [0.1, -0.55, -30], [0.45, -0.15, 70], [-0.2, 0.15, -10], [0.3, 0.42, 35], [-0.55, 0.35, 80], [0, -0.12, 50], [0.62, 0.22, -60], [-0.3, -0.62, 10], [-0.05, 0.6, -40]];
  const micro = (cx, cy, r) => `<circle class="paper" cx="${cx}" cy="${cy}" r="${r}"/>`
    + RODS.map(([x, y, a]) => `<rect class="dye" style="stroke-width:1.4" x="${f1(cx + x * r - r * 0.17)}" y="${f1(cy + y * r - r * 0.06)}" width="${f1(r * 0.34)}" height="${f1(r * 0.12)}" rx="${f1(r * 0.06)}" transform="rotate(${a} ${f1(cx + x * r)} ${f1(cy + y * r)})"/>`).join('')
    + [[0.3, -0.4], [-0.4, 0.0], [0.15, 0.25], [-0.15, -0.38]].map(([x, y]) => `<circle class="dye" style="stroke-width:1.4" cx="${f1(cx + x * r)}" cy="${f1(cy + y * r)}" r="${f1(r * 0.06)}"/>`).join('')
    + `<circle class="ink" cx="${cx}" cy="${cy}" r="${r}" style="stroke-width:4"/>`;
  const MOSS = '<path class="soft" d="M54 160C46 124 84 104 170 104S292 124 286 160Z"/><path class="ink" d="M54 160C46 124 84 104 170 104S292 124 286 160Z"/>'
    + [[86, 118, 11], [104, 108, 12], [124, 102, 11], [144, 99, 12], [164, 98, 11], [184, 98, 12], [204, 100, 11], [224, 104, 12], [244, 110, 11], [262, 120, 10], [114, 118, 9], [154, 110, 10], [194, 110, 10], [234, 116, 9]].map(([x, y, r]) => `<circle class="dye" style="stroke-width:1.4" cx="${x}" cy="${y}" r="${r}"/>`).join('')
    + [[120, 92], [150, 88], [178, 87], [210, 90], [238, 96]].map(([x, y]) => `<path class="ink" d="M${x} ${y}q2-12 0-24" style="stroke-width:1.6"/><ellipse class="kin" cx="${x}" cy="${y - 26}" rx="2.6" ry="4"/>`).join('');
  const MICROSCOPE = '<rect class="fill" x="22" y="146" width="96" height="12" rx="3"/><path class="fill" d="M92 146C112 120 112 74 90 52L80 60C96 78 96 116 80 140Z"/>'
    + '<rect class="fill" x="30" y="112" width="64" height="8" rx="2"/><circle class="kin" cx="60" cy="130" r="5"/>'
    + '<rect class="fill" x="52" y="40" width="22" height="58" rx="3" transform="rotate(-20 63 69)"/><rect class="fill" x="46" y="30" width="18" height="14" rx="3" transform="rotate(-20 55 37)"/>';
  const WAVES = (y) => `<path class="ink" d="M10 ${y}q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" opacity=".6"/>`;
  const BATWING = 'M158 82C140 66 110 52 62 48C72 64 72 80 66 96C82 90 96 94 104 108C114 98 126 100 134 112C142 104 150 104 158 108Z';
  const BATBONES = 'M158 86L62 48M152 90L66 96M154 96L104 108M157 100L134 112';
  const SPOON = '<path class="paper" d="M232 114L322 82l4 10-90 30z"/><ellipse class="soft" cx="212" cy="122" rx="32" ry="17"/><ellipse class="ink" cx="212" cy="122" rx="32" ry="17"/><ellipse class="paper" cx="210" cy="118" rx="22" ry="9"/>';
  const POT = '<path class="paper" d="M52 74h76l-8 82h-60z"/><rect class="paper" x="46" y="64" width="88" height="13" rx="4"/><rect class="soft" x="62" y="98" width="56" height="26" rx="3"/>';

  /* ---------- scenes ---------- */
  const SC = {
    'cls-sorted': '<rect class="ink" x="5" y="5" width="160" height="162" rx="12" style="stroke-dasharray:6 6"/><rect class="ink" x="175" y="5" width="160" height="162" rx="12" style="stroke-dasharray:6 6"/>'
      + at(34, 128, 0.85, TREE) + at(86, 128, 0.56, HIBISCUS) + atThin(138, 128, 0.34, FERN)
      + at(204, 128, 0.56, CAT) + at(256, 128, 0.36, FROG) + at(306, 106, 0.3, ANT)
      + label(34, 152, 'tree', 14) + label(86, 152, 'hibiscus', 14) + label(138, 152, 'fern', 14) + label(204, 152, 'cat', 14) + label(256, 152, 'frog', 14) + label(306, 152, 'ant', 14),
    'cls-four': at(44, 128, 0.62, HIBISCUS) + at(126, 128, 0.72, CAT) + at(212, 128, 1, MUSH) + micro(296, 92, 34)
      + label(44, 160, 'plants') + label(126, 160, 'animals') + label(212, 160, 'fungi') + label(296, 160, 'bacteria'),
    'cls-mushroom': `${G}<path class="kin" d="M22 160q14-10 28 0q-14 8-28 0z"/><path class="kin" d="M44 158q12-12 26-4q-12 10-26 4z"/>`
      + '<rect class="soft" x="40" y="118" width="226" height="40" rx="18"/><rect class="ink" x="40" y="118" width="226" height="40" rx="18"/>'
      + '<ellipse class="paper" cx="260" cy="138" rx="12" ry="20"/><ellipse class="ink" cx="260" cy="138" rx="5" ry="9"/><path class="ink" d="M70 130h40M130 146h50M190 128h36" opacity=".5"/>'
      + at(96, 122, 1, MUSH) + at(140, 122, 0.66, MUSH) + at(208, 122, 0.84, MUSH) + at(298, 160, 0.72, MUSH),
    'cls-bread': bread([[-28, -36, 13], [24, -2, 17], [-20, 26, 10], [38, 34, 8]]),
    'cls-hibfern': `${G2}${at(92, 146, 1.05, HIBISCUS)}${at(250, 146, 0.72, FERN)}${label(92, 168, 'hibiscus')}${label(250, 168, 'fern')}`,
    'cls-fern': `${G}${at(170, 160, 1.12, FERN)}`,
    'cls-moss': `${G}${MOSS}`,
    'cls-spores': `<path class="soft" d="M150 160q60-14 180 0z"/>${G}${frond([18, 40], [130, 0], [240, 46], 11, 16, 'fill', true)}`
      + [[150, 64], [160, 84], [146, 100], [172, 108], [158, 124], [182, 134], [168, 146], [196, 118], [204, 142]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="2.2"/>`).join('')
      + atThin(236, 158, 0.26, FERN) + atThin(290, 158, 0.32, FERN) + label(92, 112, 'spores') + '<path class="ink" d="M120 108h22" opacity=".6"/>' + label(266, 108, 'new ferns'),
    'cls-catfish': `${G}${at(90, 160, 1.25, CAT)}<rect class="paper" x="192" y="44" width="134" height="116" rx="6"/><rect class="soft" x="198" y="64" width="122" height="90" rx="3"/>`
      + `<path class="ink" d="M198 64q10-5 20 0t20 0 20 0 20 0 20 0 20 0 2 0" opacity=".6"/>${at(254, 110, 0.95, FISH)}<circle class="ink" cx="208" cy="96" r="3"/><circle class="ink" cx="214" cy="84" r="4"/>`,
    'cls-fish': `<rect class="paper" x="30" y="20" width="280" height="140" rx="8"/><rect class="soft" x="36" y="40" width="268" height="114" rx="4"/>`
      + `<path class="ink" d="M36 40q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 4 0" opacity=".6"/>`
      + '<path class="dye" d="M264 154c-10-20 8-32-2-54 16 18 4 34 12 54z"/><path class="dye" d="M280 154c-6-14 6-22 0-38 10 14 2 24 8 38z"/>'
      + `${at(160, 100, 1.5, FISH)}<circle class="ink" cx="70" cy="90" r="4"/><circle class="ink" cx="62" cy="74" r="5"/><circle class="ink" cx="68" cy="58" r="3.5"/>`,
    'cls-frog': `${G}<ellipse class="soft" cx="170" cy="160" rx="150" ry="9"/>${at(170, 157, 1.35, FROG)}`,
    'cls-whale': `<rect class="soft" x="0" y="118" width="340" height="54"/>${WAVES(118)}`
      + '<path class="fill" d="M30 108C30 80 62 62 120 62C180 62 216 80 244 92C262 99 274 92 280 78C270 72 262 62 260 50C276 54 286 62 290 70C296 60 306 52 320 50C316 64 306 76 294 84C286 104 270 112 250 116C220 132 180 140 128 140C70 140 30 132 30 108Z"/>'
      + '<path class="paper" d="M36 120C62 133 110 138 160 136C196 134 226 126 248 117C222 132 184 140 128 140C80 140 48 133 36 120Z"/>'
      + '<path class="fill" d="M128 118q-16 16-8 30q16-6 18-28z"/><circle class="dot" cx="66" cy="100" r="3"/><path class="ink" d="M32 112q30 8 64 2M62 128q40 8 84 6"/>'
      + '<path class="ink" d="M104 62q-10-18-24-24M104 62q-2-22 4-34M104 62q10-16 24-20"/><circle class="ink" cx="76" cy="32" r="2"/><circle class="ink" cx="112" cy="22" r="2"/><circle class="ink" cx="132" cy="38" r="2"/>',
    'cls-bat': '<circle class="soft" cx="290" cy="36" r="24"/>'
      + `<path class="dot" d="${BATWING}"/><path class="dot" d="${BATWING}" transform="translate(340 0) scale(-1 1)"/>`
      + `<path d="${BATBONES}" style="fill:none;stroke:var(--bg2);stroke-width:1.6;stroke-linecap:round"/><path d="${BATBONES}" transform="translate(340 0) scale(-1 1)" style="fill:none;stroke:var(--bg2);stroke-width:1.6;stroke-linecap:round"/>`
      + '<ellipse class="kin" cx="170" cy="96" rx="15" ry="25"/><ellipse class="ink" cx="170" cy="96" rx="15" ry="25"/>'
      + '<path class="kin" d="M160 60l-5-17 14 9zM180 60l5-17-14 9z"/><path class="ink" d="M160 60l-5-17 14 9zM180 60l5-17-14 9z"/>'
      + '<circle class="kin" cx="170" cy="66" r="13"/><circle class="ink" cx="170" cy="66" r="13"/><circle class="dot" cx="165" cy="65" r="2.2"/><circle class="dot" cx="175" cy="65" r="2.2"/>'
      + '<path class="ink" d="M164 84l3 4M172 81l2 5M166 96l3 4M175 98l2 4M168 108l2 4M162 72q8 4 16 0" opacity=".75"/><path class="ink" d="M164 120l-3 8M176 120l3 8"/>',
    'cls-penguin': '<rect class="soft" x="10" y="150" width="320" height="18" rx="4"/><line class="ground" x1="10" y1="150" x2="330" y2="150"/>'
      + at(136, 152, 1.05, PENGUIN) + at(232, 152, 0.74, PENGUIN),
    'cls-ant': at(166, 88, 1.7, ANT),
    'cls-spider': at(170, 88, 1.45, SPIDER),
    'cls-antspider': at(92, 82, 1.05, ANT) + at(256, 82, 1, SPIDER) + label(84, 162, 'ant') + label(250, 162, 'spider'),
    'cls-croc': `<rect class="soft" x="0" y="128" width="340" height="44"/>${WAVES(128)}<g class="cls-ns" transform="translate(172 142) scale(1.04 1.7)">${CROC}</g>`,
    'cls-yoghurt': `${G2}<path class="paper" d="M44 146V82q0-10 8-16V48h28v18q8 6 8 16v64z"/><rect class="soft" x="50" y="94" width="32" height="30" rx="3"/>`
      + `<path class="ink" d="M112 116h104M204 106l12 10-12 10"/>${micro(164, 70, 30)}`
      + `${at(278, 146, 0.72, '<g transform="translate(-90 -156)">' + POT + '</g>')}${label(66, 168, 'milk')}${label(164, 138, 'bacteria', 14)}${label(278, 168, 'yoghurt')}`,
    'cls-micro': micro(170, 86, 76),
  };
  Object.keys(SC).forEach((k) => S.scene(k, SC[k]));

  /* frames for cls-look */
  const YOG = [
    { label: 'Your eyes', say: 'A drop of yoghurt on a spoon. It looks plain and white.', svg: `${POT}${SPOON}<path class="paper" d="M180 136q4 8 0 12q-4-4 0-12z"/>${label(170, 30, 'with your eyes')}` },
    { label: 'Microscope', say: 'Under a microscope, the drop is full of tiny living things.', svg: `${MICROSCOPE}<path class="ink" d="M58 30L186 52M58 30L190 136" style="stroke-dasharray:4 6" opacity=".6"/>${micro(240, 98, 58)}${label(240, 26, 'with a microscope')}` },
  ];
  const FERN_LEAF = [
    { label: 'Top', say: 'The top of a fern leaf. It is green all over.', svg: `${frond([20, 128], [160, 20], [320, 96], 12, 21, 'dye')}${label(170, 160, 'top of the leaf')}` },
    { label: 'Underneath', say: 'Underneath the leaf, there are rows of small brown dots.', svg: `${frond([20, 128], [160, 20], [320, 96], 12, 21, 'fill', true)}${label(170, 160, 'underneath the leaf')}` },
  ];
  const MUSH_LOOK = [
    { label: 'Side', say: 'A mushroom has a round cap on a stalk.', svg: `${G}${at(170, 160, 1.9, MUSH)}` },
    { label: 'Underneath', say: 'Under the cap are many thin folds. The mushroom makes its spores here.', svg: `<circle class="kin" cx="170" cy="84" r="72"/><circle class="paper" cx="170" cy="84" r="64"/>`
      + Array.from({ length: 36 }, (_, k) => { const a = k * 10 * Math.PI / 180; return `<path class="ink" style="stroke-width:1.3" d="M${f1(170 + Math.cos(a) * 16)} ${f1(84 + Math.sin(a) * 16)}L${f1(170 + Math.cos(a) * 62)} ${f1(84 + Math.sin(a) * 62)}"/>`; }).join('')
      + '<circle class="paper" cx="170" cy="84" r="14"/>' + [[56, 40], [70, 128], [286, 52], [276, 140], [300, 96], [44, 96]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="2"/>`).join('') },
  ];
  const BREAD_DAYS = [
    { label: 'Day 1', say: 'Day 1. A fresh slice of bread.', svg: bread([]) },
    { label: 'Day 4', say: 'Day 4. Small fuzzy spots appear.', svg: bread([[-28, -36, 5], [24, -2, 6]]) },
    { label: 'Day 7', say: 'Day 7. The fuzzy spots have spread. This is mould.', svg: bread([[-28, -36, 13], [24, -2, 17], [-20, 26, 10], [38, 34, 8]]) },
  ];

  /* ---------- cls-look: tap a button to look closer, or to see another day ----------
     cfg: frames [{ label, say, svg }], alt. A picture to explore; it does not mark. */
  S.widget('cls-look', (host, cfg) => {
    const fr = cfg.frames || [];
    let k = 0;
    const w = el('div', 'cls-lk');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'A picture')}"></svg><div class="cls-lk-say" aria-live="polite"></div>
      <div class="cls-lk-row" role="group" aria-label="Choose what to look at">${fr.map((f, i) => `<button type="button" data-k="${i}" aria-pressed="false">${esc(f.label)}</button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.cls-lk-say');
    const paint = () => {
      svg.innerHTML = fr[k].svg;
      say.textContent = fr[k].say;
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
    };
    w.querySelector('.cls-lk-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-k]'); if (!b) return;
      k = +b.dataset.k; S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- cls-key: a yes or no key that classifies an animal ----------
     Each "no" leads to the next question; a "yes" ends the key at a group.
     cfg: animal (one of BEASTS), or pick: true to choose any animal (Play tab; each answer is
     checked against the card at once). In a lesson the key marks itself: check looks at every answer. */
  const KEY = [
    { id: 'feathers', q: 'Does it have feathers?', yes: 'bird' },
    { id: 'milk', q: 'Does it feed its young on milk?', yes: 'mammal' },
    { id: 'legs', q: 'Does it have six legs and three body parts?', yes: 'insect' },
    { id: 'gills', q: 'Does it have gills?', yes: 'fish' },
    { id: 'moist', q: 'Does it have moist skin?', yes: 'amphibian' },
    { id: 'scaly', q: 'Does it have dry, scaly skin?', yes: 'reptile' },
  ];
  const GROUP = { bird: 'a bird', mammal: 'a mammal', insect: 'an insect', fish: 'a fish', amphibian: 'an amphibian', reptile: 'a reptile' };
  const BEASTS = {
    bat: { name: 'bat', scene: 'cls-bat', alt: 'A bat flying, with its wings spread', facts: ['It has fur.', 'It flies with wings.', 'It feeds its young on milk.'], yes: ['milk'] },
    whale: { name: 'whale', scene: 'cls-whale', alt: 'A whale in the sea, blowing a spout of water', facts: ['It lives in the sea.', 'It has no scales and no gills.', 'It feeds its young on milk.'], yes: ['milk'] },
    penguin: { name: 'penguin', scene: 'cls-penguin', alt: 'Two penguins standing on the ice', facts: ['It cannot fly.', 'It has feathers and a beak.', 'It lays eggs.'], yes: ['feathers'] },
    frog: { name: 'frog', scene: 'cls-frog', alt: 'A frog sitting by a pond', facts: ['It has smooth, moist skin.', 'It has four legs.', 'It lays eggs in water.'], yes: ['moist'] },
    ant: { name: 'ant', scene: 'cls-ant', alt: 'An ant seen from above, with three body parts and six legs', facts: ['It has six legs.', 'It has three body parts.', 'It has two feelers.'], yes: ['legs'] },
    goldfish: { name: 'goldfish', scene: 'cls-fish', alt: 'A goldfish in a tank', facts: ['It has scales.', 'It has gills.', 'It lays eggs.'], yes: ['gills'] },
    crocodile: { name: 'crocodile', scene: 'cls-croc', alt: 'A crocodile at the edge of a river', facts: ['It has dry, scaly skin.', 'It has four legs.', 'It lays eggs.'], yes: ['scaly'] },
    spider: { name: 'spider', scene: 'cls-spider', alt: 'A spider seen from above, with two body parts and eight legs', facts: ['It has eight legs.', 'It has two body parts.', 'It spins a web.'], yes: [] },
  };
  S.widget('cls-key', (host, cfg, ctx) => {
    const pick = !!cfg.pick;
    const names = pick ? (cfg.animals || Object.keys(BEASTS)) : [cfg.animal || 'bat'];
    let who = cfg.animal && names.includes(cfg.animal) ? cfg.animal : names[0];
    let ans = [], marks = {}, locked = false;
    const w = el('div', 'cls-k');
    w.innerHTML = `${pick ? `<div class="cls-k-pick" role="group" aria-label="Choose an animal">${names.map((n) => `<button type="button" data-a="${n}" aria-pressed="false">${esc(BEASTS[n].name)}</button>`).join('')}</div>` : ''}
      <div class="cls-k-card"></div><ol class="cls-k-steps" aria-label="The key"></ol><div class="cls-k-end" hidden></div><div class="cls-k-say" aria-live="polite"></div>`;
    host.appendChild(w);
    const card = w.querySelector('.cls-k-card'), steps = w.querySelector('.cls-k-steps'), end = w.querySelector('.cls-k-end'), say = w.querySelector('.cls-k-say');
    const B = () => BEASTS[who];
    const truth = (k) => B().yes.includes(KEY[k].id);
    const leaf = () => { const n = ans.length; if (!n) return null; if (ans[n - 1]) return KEY[n - 1].yes; return n === KEY.length ? 'none' : null; };
    const endText = (g) => (g === 'none' ? `The key ends here. The ${B().name} is not in any of these six groups.` : `The key ends here: the ${B().name} is ${GROUP[g]}.`);
    const asks = (k) => KEY[k].q.replace('Does it', `Does the ${B().name}`);
    function paintCard() {
      const b = B();
      card.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(b.alt)}">${SC[b.scene]}</svg><ul class="cls-k-facts" aria-label="About the ${esc(b.name)}">${b.facts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
      w.querySelectorAll('[data-a]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.a === who)));
    }
    function paint() {
      const g = leaf();
      const shown = g ? ans.length : ans.length + 1;
      steps.innerHTML = KEY.slice(0, shown).map((s, k) => `<li class="cls-k-step ${marks[k] || ''}"><span>${esc(s.q)}</span><span class="cls-k-yn" role="group" aria-label="Question ${k + 1}">`
        + `<button type="button" data-k="${k}" data-v="1" aria-pressed="${ans[k] === true}"${locked ? ' disabled' : ''}>Yes</button><button type="button" data-k="${k}" data-v="0" aria-pressed="${ans[k] === false}"${locked ? ' disabled' : ''}>No</button></span></li>`).join('');
      end.hidden = !g;
      end.textContent = !g ? '' : g === 'none' ? 'No group in this key' : `Group: ${GROUP[g].replace(/^an? /, '')}`;
    }
    const tell = (t) => { say.textContent = t; if (S.pref('readAloud', false)) S.speak(t); };
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const a = ev.target.closest('[data-a]');
      if (a) { who = a.dataset.a; ans = []; marks = {}; paintCard(); paint(); S.sfx('tap'); tell(`Read the card about the ${B().name}. Then answer question 1.`); ctx.changed(); return; }
      const b = ev.target.closest('[data-k]'); if (!b) return;
      const k = +b.dataset.k, v = b.dataset.v === '1';
      if (pick && v !== truth(k)) {
        ans = ans.slice(0, k); marks = { [k]: 'wrong' }; paint(); S.sfx('no');
        tell(`Read the card again. ${asks(k)}`); ctx.changed(); return;
      }
      ans = ans.slice(0, k); ans[k] = v; marks = {};
      const g = leaf();
      S.sfx('tap'); paint();
      tell(g ? `${v ? 'Yes' : 'No'}. ${endText(g)}` : `${v ? 'Yes' : 'No'}. Now question ${k + 2}.`);
      ctx.changed();
    });
    paintCard(); paint();
    say.textContent = `Read the card about the ${B().name}. Then answer question 1.`;
    return {
      speak: () => { const g = leaf(); return `The card says: ${B().facts.join(' ')} ${g ? endText(g) : `Question ${ans.length + 1}. ${KEY[ans.length].q}`}`; },
      ready: () => leaf() != null,
      check() {
        const bad = ans.findIndex((v, k) => v !== truth(k));
        if (bad === -1 && leaf()) { marks = {}; ans.forEach((_, k) => { marks[k] = 'right'; }); paint(); return { ok: true }; }
        marks = { [bad]: 'wrong' }; paint();
        return { ok: false, msg: `Look again at question ${bad + 1}. Read the card about the ${B().name}.` };
      },
      retry() {
        const bad = ans.findIndex((v, k) => v !== truth(k));
        if (bad !== -1) ans = ans.slice(0, bad);
        marks = {}; paint(); say.textContent = `Answer question ${ans.length + 1} again. Use the card.`; ctx.changed();
      },
      reveal() {
        ans = [];
        for (let k = 0; k < KEY.length; k++) { ans.push(truth(k)); if (truth(k)) break; }
        marks = {}; ans.forEach((_, k) => { marks[k] = 'right'; }); paint(); say.textContent = endText(leaf());
      },
      lock(on) { locked = on; w.querySelectorAll('button').forEach((b) => { b.disabled = on; }); },
    };
  });

  /* ---------- the six animal groups, as a small chart ---------- */
  const GROUPS = `<div class="figbox cls-gr">
    <div><b>Mammals</b><span>hair or fur; feed their young on milk</span></div><div><b>Birds</b><span>feathers and a beak</span></div>
    <div><b>Fish</b><span>scales and gills</span></div><div><b>Amphibians</b><span>moist skin</span></div>
    <div><b>Reptiles</b><span>dry, scaly skin</span></div><div><b>Insects</b><span>3 body parts and 6 legs</span></div></div>`;

  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const BIG4 = ['Plant', 'Animal', 'Fungus', 'Bacteria'];

  window.Studio.topic({
    id: 's-classify', subject: 'science', title: 'Plants, animals, fungi and bacteria',
    unit: 'Diversity',
    blurb: 'Sort living things into four big groups: plants, animals, fungi and bacteria. Then classify plants and animals by their characteristics, even the tricky ones.',
    badge: { name: 'Sorter', glyph: 'blocks' },
    lessons: [
      {
        id: 'groups', title: 'Sorting living things', mins: 5,
        goal: 'Classify living things into four big groups: plants, animals, fungi and bacteria.',
        screens: [
          { type: 'choice', fig: pic('cls-sorted', 'Two groups. One has a tree, a hibiscus and a fern. The other has a cat, a frog and an ant.'),
            text: 'Mei sorted some living things into two groups.',
            ask: 'How did Mei sort them?', options: ['Into big ones and small ones', 'Into plants and animals', 'Into green ones and other colours'], answer: 1,
            wrong: { 0: 'The ant is tiny and the cat is big, but they are in the same group. What else is the same about them?', 2: 'The frog is green, but it is not with the green leaves. What else is the same in each group?' },
            hint: 'What kind of living thing is in each group?',
            why: 'Mei put the plants in one group and the animals in the other.' },
          { type: 'say', title: 'Classifying',
            text: `To ${term('classify')} is to sort things into groups by what they share. What they share is called a ${term('characteristic')}.`,
            fig: pic('cls-sorted', 'Two groups. One has a tree, a hibiscus and a fern. The other has a cat, a frog and an ant.') },
          { type: 'choice', fig: pic('cls-sorted', 'Two groups. One has a tree, a hibiscus and a fern. The other has a cat, a frog and an ant.'),
            text: 'All of Mei’s plants share one characteristic.',
            ask: 'What is it?', options: ['They all have flowers', 'They are all tall', 'They make their own food, using light'], answer: 2,
            wrong: { 0: 'Look at the fern. Does it have flowers?', 1: 'Look at the fern. Is it tall?' },
            hint: 'Think about how a plant gets its food.',
            why: 'Every plant makes its own food, using light. Animals cannot do this; they must find their food.' },
          { type: 'choice', fig: pic('cls-mushroom', 'Mushrooms growing on a fallen log'),
            text: 'A mushroom grows out of the ground, like a plant. It has no green leaves.',
            ask: 'Is a mushroom a plant?', options: ['Yes, it grows out of the ground', 'No, it cannot make its own food', 'Yes, it stays in one place'], answer: 1,
            wrong: { 0: 'Many things grow out of the ground. What does every plant do that a mushroom cannot?', 2: 'A stone stays in one place too, and it is not a plant. Think about food.' },
            hint: 'Think about the characteristic that every plant shares.',
            why: 'A mushroom cannot make its own food, so it is not a plant.' },
          { type: 'say', title: 'Fungi',
            text: `A mushroom is a ${term('fungus')}. When there are two or more, we say ${term('fungi')}. Fungi cannot make their own food. They feed on other things, like old logs.`,
            fig: pic('cls-mushroom', 'Mushrooms growing on a fallen log') },
          { type: 'choice', fig: { type: 'cls-look', frames: YOG, alt: 'A drop of yoghurt, seen with your eyes and then with a microscope' },
            text: `A ${term('microscope')} makes tiny things look much bigger. Tap to look at a drop of yoghurt.`,
            ask: 'What does the microscope show?', options: ['Nothing, the yoghurt is just white', 'Bits of dirt', 'Tiny living things in the yoghurt'], answer: 2,
            wrong: { 0: 'Tap Microscope, and look closely inside the circle.', 1: 'Dirt would be bits of all kinds. These tiny things all look alike, and they belong in yoghurt. What could they be?' },
            hint: 'Tap Microscope. What is inside the circle?',
            why: 'The microscope shows tiny living things in the yoghurt. They are too small to see with your eyes alone.' },
          { type: 'choice', fig: pic('cls-four', 'Four groups: plants, animals, fungi and bacteria'),
            text: `The tiny living things are ${term('bacteria')}. Now we have four big groups of living things.`,
            ask: 'Which group can make its own food, using light?', options: ['Plants', 'Animals', 'Fungi'], answer: 0, cols: true,
            wrong: { 1: 'A cat cannot make food. It must find food or be fed.', 2: 'A mushroom is a fungus. Can it make its own food?' },
            hint: 'Which group did Mei’s tree, hibiscus and fern belong to?',
            why: 'Plants make their own food, using light. Animals and fungi cannot.' },
          { type: 'choice', fig: pic('cls-bread', 'A slice of old bread with fuzzy spots of mould'),
            text: `Old bread can grow fuzzy spots called ${term('mould')}. The mould feeds on the bread.`,
            ask: 'Which group does bread mould belong to?', options: ['Plants', 'Fungi', 'Bacteria'], answer: 1, cols: true,
            wrong: { 0: 'Mould grows, like a plant. But can it make its own food?', 2: 'Bacteria are too small to see without a microscope. Can you see the mould?' },
            hint: 'Can mould make its own food? Can you see it?',
            why: 'Mould cannot make its own food; it feeds on the bread. Bread mould is a fungus.' },
          { type: 'write', text: 'Ali says, “A mushroom is a plant, because it grows in the ground.”',
            ask: 'Is Ali right? Finish the sentence with a reason.',
            starter: 'A mushroom is not a plant, because', min: 3,
            short: 'Add your reason. Think about food.',
            example: 'A mushroom is not a plant, because it cannot make its own food.',
            hint: 'What can every plant do that a mushroom cannot?',
            why: 'Plants make their own food, using light. A mushroom cannot, so it is a fungus.' },
        ],
        takeaways: ['To classify is to sort things into groups by their characteristics.', 'Four big groups of living things are plants, animals, fungi and bacteria.', 'A mushroom is not a plant. It is a fungus: it cannot make its own food.'],
        say: { prompt: 'In your own words: what are the four big groups of living things?', ref: 'Plants, animals, fungi and bacteria. Plants make their own food; fungi cannot.' },
      },
      {
        id: 'plants', title: 'Plants: flowers or not', mins: 5,
        goal: 'Tell plants that bear flowers from plants that do not, and say how a fern reproduces.',
        screens: [
          { type: 'choice', fig: pic('cls-hibfern', 'A hibiscus with red flowers, and a fern with no flowers'),
            ask: 'What does the hibiscus have that the fern does not?', options: ['Green leaves', 'Flowers', 'A stem'], answer: 1, cols: true,
            wrong: { 0: 'Look at the fern. It has green leaves too.', 2: 'The fern has stalks that hold up its leaves too. Look for something red.' },
            hint: 'Look for something red.',
            why: 'The hibiscus has flowers. The fern has none.' },
          { type: 'say', title: 'Flowers or not',
            text: `The hibiscus is a ${term('flowering plant')}: it bears flowers. The fern is a plant that does not bear flowers. Both make their own food, using light.`,
            fig: pic('cls-hibfern', 'A hibiscus with red flowers, and a fern with no flowers') },
          { type: 'sort', ask: 'Does it bear flowers?', bins: ['Flowers', 'No flowers'],
            items: [['hibiscus', 0], ['fern', 1], ['sunflower', 0], ['orchid', 0], ['bird’s nest fern', 1]],
            hint: 'Have you seen this plant with flowers? Is it a kind of fern?',
            why: 'Hibiscus, sunflowers and orchids bear flowers. Ferns never do, and the bird’s nest fern is a fern.' },
          { type: 'choice', fig: pic('cls-moss', 'Moss growing on a rock'),
            text: `${term('Moss')} is tiny and soft. It grows in damp, shady places, like on wet rocks and walls. It never bears flowers.`,
            ask: 'Is moss a plant?', options: ['Yes, it makes its own food, using light', 'No, a plant must have flowers', 'No, it is too small'], answer: 0,
            wrong: { 1: 'The fern has no flowers, and it is a plant. What do all plants do?', 2: 'Some plants are tiny. What do all plants do?' },
            hint: 'What characteristic does every plant share?',
            why: 'Moss is green and makes its own food, using light. It is a plant that does not bear flowers.' },
          { type: 'choice', fig: { type: 'cls-look', frames: FERN_LEAF, alt: 'A fern leaf, seen from the top and from underneath' },
            text: 'Tap to turn the fern leaf over.',
            ask: 'What is underneath the fern leaf?', options: ['Tiny flowers', 'Nothing at all', 'Rows of small brown dots'], answer: 2,
            wrong: { 0: 'A fern never bears flowers. Look closely at the marks.', 1: 'Tap Underneath, and look closely at the leaf.' },
            hint: 'Tap Underneath. What can you see on each part of the leaf?',
            why: 'There are rows of small brown dots underneath the fern leaf.' },
          { type: 'choice', fig: pic('cls-spores', 'Spores fall from a fern leaf onto damp ground, where new ferns grow'),
            text: `The brown dots hold ${term('spores')}. Spores are tiny, like dust. When they land on damp ground, they can grow into new ferns.`,
            ask: 'So how does a fern reproduce?', options: ['By seeds from its flowers', 'By spores', 'By dropping its leaves'], answer: 1, cols: true,
            wrong: { 0: 'A fern bears no flowers. Look at what falls from the leaf.', 2: 'The leaves stay on the fern. Look at what falls from the leaf.' },
            hint: 'What falls from the leaf in the picture?',
            why: 'A fern reproduces by spores. Moss reproduces by spores too.' },
          { type: 'multi', fig: pic('cls-hibfern', 'A hibiscus with red flowers, and a fern with no flowers'),
            ask: 'What is true of both the hibiscus and the fern?', options: ['Both are plants', 'Both make their own food, using light', 'Both bear flowers', 'Both reproduce by spores'], answers: [0, 1],
            hint: 'Check each one for the hibiscus, then for the fern.',
            why: 'Both are plants that make their own food, using light. Only the hibiscus bears flowers, and only the fern reproduces by spores.' },
          { type: 'choice', text: 'Ravi finds a small green plant in the garden. It has no flowers today.',
            ask: 'Is it a plant that never bears flowers?', options: ['Yes, it has no flowers today', 'Yes, small plants never bear flowers', 'He cannot tell yet. It may bear flowers later'], answer: 2,
            wrong: { 0: 'Many flowering plants have no flowers for part of the year. Could this one bear flowers later?', 1: 'Some tiny plants bear tiny flowers. Size does not tell you.' },
            hint: 'Does a flowering plant have flowers all the time?',
            why: 'A flowering plant may bear flowers only at some times of the year. Ravi needs to observe it for longer.' },
          { type: 'write', text: 'Mei says, “Moss is not a plant, because it has no flowers.”',
            ask: 'Is Mei right? Finish the sentence with a reason.',
            starter: 'Moss is a plant, because', min: 3,
            short: 'Add your reason. What does every plant do?',
            example: 'Moss is a plant, because it makes its own food, using light.',
            hint: 'What does every plant do, with or without flowers?',
            why: 'Every plant makes its own food, using light, with flowers or without.' },
        ],
        takeaways: ['Plants make their own food, using light.', 'Some plants bear flowers, like the hibiscus. Some never do, like the fern and moss.', 'Ferns and mosses reproduce by spores.'],
        say: { prompt: 'In your own words: how is a hibiscus different from a fern?', ref: 'Both are plants that make their own food. The hibiscus bears flowers. The fern does not; it reproduces by spores.' },
      },
      {
        id: 'animals', title: 'Animal groups', mins: 6,
        goal: 'Classify animals into groups by their characteristics, even the tricky ones.',
        screens: [
          { type: 'choice', fig: pic('cls-catfish', 'A cat with fur, and a fish with scales in a tank'),
            ask: 'The cat is covered in fur. What covers the fish?', options: ['Fur', 'Scales', 'Feathers'], answer: 1, cols: true,
            wrong: { 0: 'Fur is soft hair, like the cat’s. Look at the little curved shapes on the fish.', 2: 'Feathers are on birds. Look at the little curved shapes on the fish.' },
            hint: 'Look at the little curved shapes on the fish.',
            why: 'The fish is covered in scales. What covers an animal’s body is one way to classify it.' },
          { type: 'say', title: 'Animal groups',
            text: `Animals cannot make food; they must find it. We classify animals into groups. A ${term('mammal')} has hair or fur, and feeds its young on milk.`,
            fig: GROUPS },
          { type: 'choice', fig: pic('cls-frog', 'A frog sitting by a pond'),
            text: 'A frog has smooth, moist skin. It lays its eggs in water.',
            ask: 'Which group is the frog in?', options: ['Reptiles', 'Fish', 'Amphibians'], answer: 2, cols: true,
            wrong: { 0: 'Reptiles have dry, scaly skin. Is the frog’s skin dry?', 1: 'Fish have scales and gills. Does the frog have scales?' },
            hint: 'Find the group with moist skin.',
            why: 'A frog has moist skin, so it is an amphibian.' },
          { type: 'choice', fig: pic('cls-whale', 'A whale in the sea, blowing a spout of water'),
            text: 'A whale lives in the sea and swims, like a fish. It has no scales and no gills. It feeds its young on milk.',
            ask: 'Which group is the whale in?', options: ['Fish', 'Mammals', 'Reptiles'], answer: 1, cols: true,
            wrong: { 0: 'It swims like a fish. But does it have scales and gills?', 2: 'Reptiles have dry, scaly skin. What does the whale feed its young?' },
            hint: 'What does the whale feed its young?',
            why: 'A whale feeds its young on milk, so it is a mammal. A dolphin is a mammal too.' },
          { type: 'widget', ask: 'Use the key to classify the bat. Read the card, then answer each question.',
            widget: { type: 'cls-key', animal: 'bat' },
            hint: 'Read the card about the bat before you answer.',
            why: 'A bat has no feathers, and it feeds its young on milk. So the key says it is a mammal, even though it flies.' },
          { type: 'choice', fig: pic('cls-penguin', 'Two penguins standing on the ice'),
            text: 'A penguin cannot fly. It has feathers and a beak, and it lays eggs.',
            ask: 'Is a penguin a bird?', options: ['Yes, it has feathers and a beak', 'No, a bird must fly', 'No, it swims, so it is a fish'], answer: 0,
            wrong: { 1: 'An ostrich cannot fly either. What do all birds have?', 2: 'Swimming does not make it a fish. Does a penguin have scales and gills?' },
            hint: 'What do all birds have?',
            why: 'Every bird has feathers and a beak. A penguin has both, so it is a bird.' },
          { type: 'choice', fig: pic('cls-antspider', 'An ant and a spider, seen from above'),
            text: 'Count the legs and the body parts of each one.',
            ask: 'Which one is an insect?', options: ['The spider', 'The ant', 'Both of them'], answer: 1, cols: true,
            wrong: { 0: 'Count the spider’s legs. How many legs does an insect have?', 2: 'Count the legs on each one. An insect has six legs and three body parts.' },
            hint: 'An insect has six legs and three body parts.',
            why: 'The ant has six legs and three body parts. The spider has eight legs and two body parts, so it is not an insect.' },
          { type: 'sort', ask: 'Is it a mammal?', bins: ['Mammal', 'Not a mammal'],
            items: [['dolphin', 0], ['bat', 0], ['penguin', 1], ['cat', 0], ['goldfish', 1], ['frog', 1]],
            hint: 'Does it feed its young on milk?',
            why: 'A dolphin, a bat and a cat feed their young on milk. A penguin has feathers, a goldfish has scales and gills, and a frog has moist skin.' },
          { type: 'choice', fig: pic('cls-croc', 'A crocodile at the edge of a river'),
            text: 'A crocodile lives in rivers. It has dry, scaly skin, and it lays eggs.',
            ask: 'Which group is the crocodile in?', options: ['Amphibians', 'Fish', 'Reptiles'], answer: 2, cols: true,
            wrong: { 0: 'Amphibians have moist skin. Is the crocodile’s skin moist?', 1: 'It lives in water, but does it have gills?' },
            hint: 'Find the group with dry, scaly skin.',
            why: 'A crocodile has dry, scaly skin. It is a reptile.' },
        ],
        takeaways: ['Mammals have hair or fur and feed their young on milk. A whale and a bat are mammals.', 'Birds have feathers and a beak, even a penguin that cannot fly.', 'Insects have three body parts and six legs. A spider has eight legs, so it is not an insect.'],
        say: { prompt: 'In your own words: why is a whale a mammal, and not a fish?', ref: 'A whale feeds its young on milk, and it has no scales or gills. So it is a mammal, even though it swims.' },
      },
      {
        id: 'fungi', title: 'Fungi and bacteria', mins: 5,
        goal: 'Say how fungi get their food, and why some bacteria are useful and some are harmful.',
        screens: [
          { type: 'choice', fig: { type: 'cls-look', frames: BREAD_DAYS, alt: 'A slice of bread on Day 1, Day 4 and Day 7' },
            text: 'Siti left a slice of bread in a warm, damp place for a week. Tap the days.',
            ask: 'What happened to the bread?', options: ['It grew bigger', 'Mould grew on it', 'It turned into a plant'], answer: 1,
            wrong: { 0: 'Compare the slice on Day 1 and Day 7. Is it bigger, or did something grow on it?', 2: 'A plant would be green, with leaves. What are the fuzzy spots?' },
            hint: 'Tap Day 1, then Day 7. What appeared?',
            why: 'Mould grew on the bread and spread. Bread mould is a fungus.' },
          { type: 'choice', fig: pic('cls-bread', 'A slice of old bread with fuzzy spots of mould'),
            text: 'The mould cannot make its own food.',
            ask: 'Where does the mould get its food?', options: ['From the light', 'From the air', 'From the bread'], answer: 2, cols: true,
            wrong: { 0: 'Plants use light to make food. Mould is not a plant.', 1: 'Air is not food. What is the mould growing on?' },
            hint: 'What is the mould growing on?',
            why: 'The mould feeds on the bread. Fungi feed on other things.' },
          { type: 'say', title: 'Feeding on decay',
            text: `Many fungi feed on dead or ${term('decaying')} things. Decaying means rotting and breaking down, like fallen logs, dead leaves and old food.`,
            fig: pic('cls-mushroom', 'Mushrooms growing on a fallen log, with dead leaves nearby') },
          { type: 'choice', fig: { type: 'cls-look', frames: MUSH_LOOK, alt: 'A mushroom from the side, and from underneath its cap' },
            text: 'Tap to look under the mushroom’s cap. It has thin folds that make spores.',
            ask: 'Which other living thing reproduces by spores?', options: ['A hibiscus', 'A cat', 'A fern'], answer: 2, cols: true,
            wrong: { 0: 'A hibiscus bears flowers. Which plant had brown dots under its leaves?', 1: 'A cat has kittens. Which plant had brown dots under its leaves?' },
            hint: 'Think back: which plant had brown dots under its leaves?',
            why: 'Many fungi, like the mushroom, reproduce by spores. So does the fern.' },
          { type: 'sort', text: 'Yeast is a fungus too. Bakers use it to make bread.',
            ask: 'Plant or fungus?', bins: ['Plant', 'Fungus'],
            items: [['mushroom', 1], ['fern', 0], ['bread mould', 1], ['moss', 0], ['yeast', 1], ['hibiscus', 0]],
            hint: 'Can it make its own food, using light?',
            why: 'The fern, moss and hibiscus make their own food. The mushroom, bread mould and yeast cannot: they are fungi.' },
          { type: 'choice', fig: pic('cls-yoghurt', 'Bacteria turn milk into yoghurt'),
            text: 'Yoghurt is made from milk. Bacteria turn the milk into yoghurt.',
            ask: 'Ben says all bacteria are harmful. Is he right?', options: ['No, some bacteria are useful', 'Yes, bacteria always make us ill', 'Yes, all tiny living things are harmful'], answer: 0,
            wrong: { 1: 'Some bacteria do make us ill. But think about the yoghurt.', 2: 'Think about the yoghurt. What made it?' },
            hint: 'What did the bacteria do to the milk?',
            why: 'Some bacteria are useful, like the ones that make yoghurt. Others can cause diseases.' },
          { type: 'choice', text: 'Some bacteria cause diseases. Mei’s hands look clean.',
            ask: 'Should she still wash them with soap before she eats?', options: ['No, her hands look clean', 'Yes, bacteria are too small to see', 'No, bacteria live only in food'], answer: 1,
            wrong: { 0: 'Can you see bacteria with your eyes alone?', 2: 'Bacteria can be on hands, tables and toys too. Can you see them?' },
            hint: 'Can you see bacteria with your eyes alone?',
            why: 'Hands can look clean and still carry bacteria. Washing with soap helps to keep harmful bacteria away.' },
          { type: 'sort', ask: 'Useful or harmful?', bins: ['Useful', 'Harmful'],
            items: [['bacteria in yoghurt', 0], ['bacteria that make us ill', 1], ['yeast in bread', 0], ['mould on old food', 1]],
            hint: 'Does it help us make food, or spoil food and make us ill?',
            why: 'Bacteria in yoghurt and yeast in bread help us make food. Bacteria that cause diseases, and mould that spoils food, are harmful.' },
          { type: 'choice', text: 'After rain, Ravi sees small white umbrella shapes growing on a dead tree stump.',
            ask: 'Which group are they most likely in?', options: ['Bacteria', 'Plants', 'Fungi'], answer: 2, cols: true,
            wrong: { 0: 'Bacteria are too small to see. Ravi can see these easily.', 1: 'They are white, with no green leaves. Can they make their own food?' },
            hint: 'What are they growing on? Can they make their own food?',
            why: 'They are mushrooms: fungi feeding on the dead, decaying tree stump.' },
        ],
        takeaways: ['Fungi cannot make their own food. Many feed on dead or decaying things.', 'Mushrooms, bread mould and yeast are fungi. Many fungi reproduce by spores.', 'Bacteria are too small to see. Some are useful, like those in yoghurt; some cause diseases.'],
        say: { prompt: 'In your own words: are all bacteria harmful? Tell why.', ref: 'No. Some bacteria are useful, like the ones that turn milk into yoghurt. Some bacteria cause diseases.' },
      },
    ],
    keyIdeas: [
      { id: 'classify', text: 'To <b>classify</b> is to sort living things into groups by their <b>characteristics</b>: what they have or do.', say: 'What does classify mean?' },
      { id: 'four', text: 'Four big groups of living things are <b>plants</b>, <b>animals</b>, <b>fungi</b> and <b>bacteria</b>.', say: 'Name the four big groups of living things.',
        fig: pic('cls-four', 'Four groups: plants, animals, fungi and bacteria') },
      { id: 'plants', text: '<b>Plants</b> make their own food, using light. Some bear flowers, like the hibiscus. The fern and moss do not; they reproduce by <b>spores</b>.', say: 'How is a fern different from a hibiscus?' },
      { id: 'animals', text: '<b>Animals</b> must find their food. We classify them into groups: mammals, birds, fish, amphibians, reptiles and insects.', say: 'Name three animal groups, and one characteristic of each.' },
      { id: 'tricky', text: 'A <b>whale</b> and a <b>bat</b> feed their young on milk, so they are mammals. A <b>penguin</b> has feathers, so it is a bird. A <b>spider</b> has eight legs, so it is not an insect.', say: 'Why is a bat a mammal, and not a bird?' },
      { id: 'fungi', text: 'A <b>mushroom is not a plant</b>. Fungi cannot make their own food; many feed on dead or decaying things.', say: 'Why is a mushroom not a plant?' },
      { id: 'bacteria', text: '<b>Bacteria</b> are too small to see without a microscope. Some are useful, like those that make yoghurt; some cause diseases.', say: 'Are all bacteria harmful?' },
    ],
    glossary: [
      { term: 'classify', def: 'To sort things into groups by what they have or do. We classify a frog as an amphibian.' },
      { term: 'characteristic', def: 'Something that every one of a group has or does. Feathers are a characteristic of birds.' },
      { term: 'fungi', def: 'Living things like mushrooms, bread mould and yeast. They cannot make their own food. One of them is a fungus.' },
      { term: 'spores', def: 'Tiny specks, like dust, that can grow into new ferns, mosses or fungi.' },
      { term: 'mammal', def: 'An animal with hair or fur that feeds its young on milk. A cat, a whale and a bat are mammals.' },
      { term: 'bacteria', def: 'Living things too small to see without a microscope. Some make yoghurt; some cause diseases.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'groups', ask: 'Which of these is not a plant?', options: ['A fern', 'A mushroom', 'A hibiscus'], answer: 1, cols: true,
        why: 'A mushroom cannot make its own food. It is a fungus.' },
      { type: 'choice', lesson: 'groups', fig: pic('cls-bread', 'A slice of old bread with fuzzy spots of mould'), ask: 'Which group does bread mould belong to?', options: ['Plants', 'Bacteria', 'Fungi'], answer: 2, cols: true,
        why: 'Bread mould cannot make its own food; it feeds on the bread. It is a fungus.' },
      { type: 'sort', lesson: 'plants', ask: 'Does it bear flowers?', bins: ['Flowers', 'No flowers'],
        items: [['hibiscus', 0], ['fern', 1], ['orchid', 0], ['moss', 1]],
        why: 'The hibiscus and the orchid bear flowers. The fern and moss never do.' },
      { type: 'choice', lesson: 'plants', ask: 'How does a fern reproduce?', options: ['By seeds from its flowers', 'It cannot reproduce', 'By spores'], answer: 2,
        why: 'A fern has no flowers. It reproduces by spores, made under its leaves.' },
      { type: 'choice', lesson: 'animals', fig: pic('cls-whale', 'A whale in the sea, blowing a spout of water'), ask: 'A whale lives in the sea. Which group is it in?', options: ['Fish', 'Mammals', 'Amphibians'], answer: 1, cols: true,
        why: 'A whale feeds its young on milk, and it has no scales or gills. It is a mammal.' },
      { type: 'choice', lesson: 'animals', ask: 'Which animal is an insect?', options: ['A spider', 'A bat', 'An ant'], answer: 2, cols: true,
        why: 'An ant has six legs and three body parts. A spider has eight legs, and a bat is a mammal.' },
      { type: 'choice', lesson: 'animals', fig: pic('cls-penguin', 'Two penguins standing on the ice'), ask: 'A penguin cannot fly. Which group is it in?', options: ['Birds', 'Fish', 'Mammals'], answer: 0, cols: true,
        why: 'A penguin has feathers and a beak, so it is a bird, even though it cannot fly.' },
      { type: 'choice', lesson: 'fungi', ask: 'Which sentence about bacteria is true?', options: ['All bacteria are harmful', 'Some are useful, and some cause diseases', 'Bacteria are big enough to see'], answer: 1,
        why: 'Some bacteria are useful, like the ones in yoghurt. Others cause diseases. All are too small to see without a microscope.' },
    ],
    explain: [
      { q: 'Ali says a mushroom is a plant, because it grows in the ground. Is he right? Tell me why.',
        points: ['No, a mushroom is not a plant.', 'A plant makes its own food, using light.', 'A mushroom cannot make its own food, so it is a fungus.'],
        model: 'Ali is not right. A mushroom grows in the ground, but it cannot make its own food. Plants make their own food, using light. A mushroom is a fungus.' },
      { q: 'Mei says a bat is a bird, because it flies. Is she right? Tell me why.',
        points: ['No, a bat is a mammal.', 'A bat has fur and feeds its young on milk.', 'A bat has no feathers, and every bird has feathers.'],
        model: 'Mei is not right. A bat flies, but it has fur, not feathers, and it feeds its young on milk. So a bat is a mammal.' },
    ],
    simulate: [
      { title: 'Animal key', intro: 'Choose an animal. Read its card, then answer the questions to find its group.',
        widget: { type: 'cls-key', pick: true },
        prompts: ['Try the whale. Does the key put it with the fish?', 'Try the penguin. It cannot fly. Where does the key put it?', 'Try the spider. Why does the key find no group for it?'] },
      { title: 'Which big group?', intro: 'Look at each living thing. Is it a plant, an animal, a fungus or bacteria?',
        screens: [
          { type: 'choice', fig: pic('cls-fern', 'A fern'), ask: 'Which big group is it in?', options: BIG4, answer: 0, cols: true,
            hint: 'Can it make its own food, using light?', why: 'A fern is a plant. It makes its own food, using light.' },
          { type: 'choice', fig: pic('cls-bread', 'A slice of old bread with fuzzy spots of mould'), ask: 'What about the fuzzy spots on the bread?', options: BIG4, answer: 2, cols: true,
            hint: 'Can you see it? Can it make its own food?', why: 'Bread mould is a fungus. It feeds on the bread.' },
          { type: 'choice', fig: pic('cls-frog', 'A frog sitting by a pond'), ask: 'Which big group is it in?', options: BIG4, answer: 1, cols: true,
            hint: 'Does it make food, or find food?', why: 'A frog is an animal. It finds its food.' },
          { type: 'choice', fig: pic('cls-micro', 'Tiny living things, seen with a microscope'), ask: 'These were seen with a microscope. Which big group are they in?', options: BIG4, answer: 3, cols: true,
            hint: 'Which group is too small to see without a microscope?', why: 'Bacteria are too small to see with your eyes alone.' },
          { type: 'choice', fig: pic('cls-mushroom', 'Mushrooms growing on a fallen log'), ask: 'Which big group are the mushrooms in?', options: BIG4, answer: 2, cols: true,
            hint: 'Can a mushroom make its own food?', why: 'Mushrooms are fungi. They feed on the dead log.' },
          { type: 'choice', fig: pic('cls-moss', 'Moss growing on a rock'), ask: 'Which big group is the moss in?', options: BIG4, answer: 0, cols: true,
            hint: 'It is green. Can it make its own food?', why: 'Moss is a plant. It makes its own food, but it never bears flowers.' },
        ] },
      { title: 'Animal groups', intro: 'Use the characteristics to choose the group.',
        screens: [
          { type: 'choice', text: 'A dolphin swims in the sea. It feeds its young on milk.', ask: 'Which group is it in?', options: ['Fish', 'Mammals', 'Reptiles'], answer: 1, cols: true,
            hint: 'What does it feed its young?', why: 'A dolphin feeds its young on milk. It is a mammal.' },
          { type: 'choice', fig: pic('cls-spider', 'A spider seen from above'), text: 'A spider has eight legs and two body parts.', ask: 'Is it an insect?', options: ['Yes, it is small with many legs', 'No, an insect has six legs'], answer: 1,
            hint: 'How many legs does an insect have?', why: 'An insect has six legs and three body parts. A spider is not an insect.' },
          { type: 'choice', text: 'A house lizard has dry, scaly skin. It lays eggs.', ask: 'Which group is it in?', options: ['Amphibians', 'Insects', 'Reptiles'], answer: 2, cols: true,
            hint: 'Which group has dry, scaly skin?', why: 'A house lizard has dry, scaly skin. It is a reptile.' },
          { type: 'choice', text: 'A butterfly has wings, three body parts and six legs.', ask: 'Which group is it in?', options: ['Birds', 'Insects', 'Mammals'], answer: 1, cols: true,
            hint: 'Count the legs and body parts. Does it have feathers?', why: 'A butterfly has three body parts and six legs. It is an insect, even though it has wings.' },
          { type: 'choice', text: 'An ostrich cannot fly. It has feathers and a beak.', ask: 'Which group is it in?', options: ['Birds', 'Mammals', 'Reptiles'], answer: 0, cols: true,
            hint: 'Which group has feathers and a beak?', why: 'An ostrich has feathers and a beak, so it is a bird.' },
          { type: 'choice', fig: pic('cls-fish', 'A goldfish in a tank'), text: 'A goldfish has scales and gills.', ask: 'Which group is it in?', options: ['Amphibians', 'Fish', 'Reptiles'], answer: 1, cols: true,
            hint: 'Which group has scales and gills?', why: 'A goldfish has scales and gills. It is a fish.' },
        ] },
    ],
  });
})();
