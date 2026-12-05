/* NasLearn · Science · Thinking like a scientist (Primary 3, skills and processes)
   The science process skills of the MOE Primary Science Syllabus (2023), with
   new contexts (Living things and Materials have their own tests):
   observing with the senses and a hand lens, and telling an observation from a
   guess made from it (the ground is wet; it rained); comparing (alike and
   different, and using a measure: a ruler, a balance); classifying by a rule
   you can test, with each thing in one group only; predicting before a test,
   checking after and saying if the prediction was right; the fair test (change
   one thing, keep the rest the same, measure the result), with results written
   in a table and read from it.
   Real mistakes met head on: a guess written as an observation, bigger means
   heavier, a rule that is an opinion, two groups that overlap, predicting after
   seeing, calling a test wrong when the prediction was, deciding from one try,
   changing two things at once, not measuring.
   Topic-local, all prefixed sks:
     sks-lens  tap a thing to look at it through a hand lens (a picture; does not mark).
     sks-try   predict, test, then say if the prediction was right (marks itself:
               the judgement must match her own prediction and the result).
     sks-fair  the bounce test: choose for the ball, the height and the floor
               whether it changes or stays the same, drop the balls, read the
               table. Marked with answer: 'ball'. static draws given lanes.
   and drawn scenes (sks-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-skills', `
.sks{display:grid;gap:10px;justify-items:center;width:100%}
.sks-stage{display:block;width:100%;max-width:400px;margin:0 auto}
.sks-say{font:700 18px/1.4 var(--text);text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.sks-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.sks-card{appearance:none;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 4px 8px;min-height:46px;border-radius:12px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 16px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.sks-card .pic-svg{max-width:92px}
.sks-card[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.sks-card:active,.sks-opt:active{transform:translateY(2px)}
.sks-part{display:grid;gap:8px;width:100%}
.sks-step{font:700 16px/1.3 var(--text);color:var(--ink2)}
.sks-opts{display:grid;gap:8px}
.sks-yn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.sks-opt{appearance:none;text-align:left;font:400 18px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;padding:10px 14px;min-height:50px;cursor:pointer;touch-action:manipulation}
.sks-yn .sks-opt{text-align:center;font-weight:700}
.sks-opt[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.sks-opt:disabled{cursor:default}
.sks-opt:disabled:not([aria-pressed=true]){opacity:.5}
.sks-go{width:100%}
.sks.right .sks-yn [aria-pressed=true]{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.sks.wrong .sks-yn [aria-pressed=true]{border-color:var(--shu);box-shadow:none}
.sks-rows{display:grid;gap:8px;width:100%;container:sksrows/inline-size}
.sks-row{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;padding:6px 6px 6px 12px;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.sks-row>span{flex:1 0 auto;font:700 17px/1.2 var(--text);white-space:nowrap}
.sks-row .seg{margin-left:auto}
.sks-row .seg button{min-height:46px;padding:0 8px;font:700 15px var(--text)}
@container sksrows (max-width:275px){.sks-row>span{flex-basis:100%}}
.sks-row .seg button[aria-pressed=true]{background:var(--subj);color:var(--on)}
.sks.right .sks-row{border-color:var(--ok)}
.sks.wrong .sks-row{border-color:color-mix(in srgb,var(--shu) 60%,var(--line))}
.sks.lock .sks-rows,.sks.lock .sks-go,.sks.lock .sks-opts,.sks.lock .sks-yn,.sks.lock [data-again]{pointer-events:none}
.sks-tb{width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.3;background:var(--paper)}
.sks-tb th,.sks-tb td{padding:7px 5px;border:1px solid var(--line2);text-align:center;vertical-align:middle}
.sks-tb thead th{font-weight:700;color:var(--subj);background:var(--soft)}
.sks-tb tbody th{font-weight:400;text-align:left;padding-left:8px}
.sks-tb .chg{color:var(--subj);font-weight:700}
.sks-tb .q{color:var(--shu);font-weight:700}
.sks-cap{display:block;font:700 16px var(--text);color:var(--ink2);margin-bottom:8px;text-align:center}
.q-fill .sks-tb{font-size:18px;line-height:1.3}
.q-fill .sks-tb .q-slot{margin:0;min-width:86px}
.pic-svg .sks-water{fill:color-mix(in srgb,var(--malay) 28%,transparent)}
.pic-svg .sks-wave{fill:none;stroke:color-mix(in srgb,var(--malay) 70%,var(--ink2));stroke-width:2;stroke-linecap:round}
.pic-svg .sks-drop{fill:color-mix(in srgb,var(--malay) 40%,var(--paper));stroke:color-mix(in srgb,var(--malay) 70%,var(--ink2));stroke-width:1.4}
.pic-svg .sks-ice{fill:color-mix(in srgb,var(--malay) 16%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .sks-shade{fill:light-dark(color-mix(in srgb,var(--ink) 14%,transparent),color-mix(in srgb,var(--bg) 80%,transparent))}
.pic-svg .sks-thin{fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-linecap:round}
.pic-svg .sks-ridge{fill:none;stroke:var(--ink2);stroke-width:2.4}
.pic-svg .sks-grid{fill:none;stroke:var(--line);stroke-width:1}
.pic-svg .sks-dropl{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:4 4}
.pic-svg .sks-mark{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round}
.pic-svg .sks-num{font:700 13px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sks-lab{font:700 13px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .sks-glint{fill:none;stroke:var(--paper);stroke-width:3;stroke-linecap:round}
.sks-pop{animation:sksPop .35s ease-out}
@keyframes sksPop{from{opacity:.2}}
@media (prefers-reduced-motion:reduce){.sks-pop{animation:none}}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const label = (x, y, s, size) => `<text x="${x}" y="${y}" style="font:700 ${size || 15}px var(--text);fill:var(--ink);text-anchor:middle">${s}</text>`;
  const NOSTROKE = new Set(['kin', 'soft', 'shu', 'dot']);
  /** A filled shape with an ink outline, whatever its class. */
  const solid = (cls, d) => `<path class="${cls}" d="${d}"/>${NOSTROKE.has(cls) ? `<path class="ink" d="${d}"/>` : ''}`;
  const f1 = (n) => n.toFixed(1);
  /** A water drop centred near (x, y). */
  const drop = (x, y, k) => { k = k || 1; return `<path class="sks-drop" d="M${x} ${y - 6 * k}q${4.5 * k} ${6 * k} 0 ${10 * k}q${-4.5 * k} ${-4 * k} 0 ${-10 * k}z"/>`; };
  /** A drip of melted ice cream. */
  const cream = (x, y, k) => { k = k || 1; return `<path class="paper" d="M${x} ${y - 5 * k}q${4 * k} ${5 * k} 0 ${9 * k}q${-4 * k} ${-4 * k} 0 ${-9 * k}z"/>`; };
  const sun = (x, y, r) => {
    let s = `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/>`;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), d = Math.sin(a);
      s += `<path class="ink" d="M${f1(x + (r + 5) * c)} ${f1(y + (r + 5) * d)}L${f1(x + (r + 11) * c)} ${f1(y + (r + 11) * d)}" opacity=".55"/>`;
    }
    return s;
  };
  const pent = (cx, cy, r, rot) => 'M' + [0, 1, 2, 3, 4].map((i) => { const a = (rot - 90 + 72 * i) * Math.PI / 180; return `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`; }).join('L') + 'Z';

  /* ---------- scenes ---------- */
  S.scene('sks-wet', `${G}${sun(292, 36, 15)}${solid('soft', 'M214 52c0-10 10-17 21-13 5-10 21-11 28-2 12-3 22 6 19 15z')}
    <rect class="fill" x="52" y="98" width="14" height="62" rx="2"/><circle class="dye" cx="59" cy="76" r="34"/>
    ${drop(36, 118)}${drop(84, 122)}${drop(60, 134, 0.8)}${drop(30, 142, 0.7)}
    <ellipse class="sks-water" cx="136" cy="161" rx="36" ry="5"/><ellipse class="sks-water" cx="206" cy="162" rx="22" ry="4"/><ellipse class="sks-water" cx="92" cy="162" rx="14" ry="3"/>
    ${S.PERSON(268, 160, 1)}`);

  const CAT = '<path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/>';
  S.scene('sks-cat', `${G}<g transform="translate(-44 10)">${CAT}</g>
    <path class="ink" d="M154 82q7 7 0 14M163 76q12 13 0 26" opacity=".7"/>
    <path class="dye" d="M206 146h64l-7 14h-50z"/><ellipse class="paper" cx="238" cy="146" rx="32" ry="5"/>`);

  const PRINTS = (() => {
    let s = '';
    for (let i = 0; i < 8; i++) {
      const t = i / 7, side = i % 2 ? 1 : -1;
      const x = 34 + t * 196 + 0.186 * 5 * side, y = 152 - t * 38 + 0.982 * 5 * side;
      s += `<ellipse class="dot" cx="${f1(x)}" cy="${f1(y)}" rx="4.4" ry="2.6" transform="rotate(-11 ${f1(x)} ${f1(y)})" opacity=".75"/>`;
    }
    return s;
  })();
  S.scene('sks-sand', `<rect class="soft" x="10" y="96" width="320" height="70" rx="4"/>
    <path class="sks-water" d="M250 96H330V166H214Q240 130 250 96Z"/>
    <path class="sks-wave" d="M256 106q8-4 16 0t16 0 16 0 16 0M242 126q8-4 16 0t16 0 16 0 16 0 16 0M230 148q8-4 16 0t16 0 16 0 16 0 16 0 16 0"/>
    ${sun(64, 42, 16)}${PRINTS}<line class="ground" x1="10" y1="96" x2="330" y2="96"/>`);

  const CONE_X = 'M122 64L162.6 104.6M129.6 84L159.3 113.7M142 64L168.1 90.1M162 64L173.6 75.6M178 64L137.4 104.6M170.4 84L140.7 113.7M158 64L131.9 90.1M138 64L126.4 75.6';
  S.scene('sks-melt', `${G}${sun(292, 38, 17)}<path class="ink" d="M246 86q6-6 0-12t0-12M262 98q6-6 0-12t0-12" opacity=".4"/>
    <path d="M176 118L238 174" style="fill:none;stroke:var(--ink2);stroke-width:26;stroke-linecap:round"/><path d="M176 118L238 174" style="fill:none;stroke:var(--paper);stroke-width:21.6;stroke-linecap:round"/>
    <path class="kin" d="M122 64h56l-28 74z"/><path class="ink" d="M122 64h56l-28 74z${CONE_X}"/>
    <path class="paper" d="M128 104h44a8 8 0 0 1 0 16h-44a8 8 0 0 1 0-16z"/><path class="ink" d="M141 105v14M154 105v14M166 105v14"/>
    <path class="paper" d="M118 66c-6-42 70-42 64 0c-3 5-7 1-10 6c-4 4-7-1-10 3c-3-4-7 1-10-3c-4-4-7 1-10-4c-4-4-7 1-10-3c-4-4-8 4-14 1z"/>
    <path class="paper" d="M124 70q-3 16 2 22q4-2 2-14z"/>
    ${cream(116, 98, 1)}${cream(115, 122, 0.9)}${cream(114, 143, 0.8)}<ellipse class="paper" cx="114" cy="160" rx="18" ry="3.5"/>`);

  const FOOTBALL = (() => {
    const cx = 118, cy = 112;
    let s = `<circle class="paper" cx="${cx}" cy="${cy}" r="47"/><path class="dot" d="${pent(cx, cy, 13, 0)}"/>`;
    for (let i = 0; i < 5; i++) {
      const a = (-90 + 72 * i) * Math.PI / 180, c = Math.cos(a), d = Math.sin(a);
      s += `<path class="ink" d="M${f1(cx + 13 * c)} ${f1(cy + 13 * d)}L${f1(cx + 26 * c)} ${f1(cy + 26 * d)}"/><path class="dot" d="${pent(cx + 35 * c, cy + 35 * d, 9, 72 * i + 180)}"/>`;
    }
    return `${s}<circle class="ink" cx="${cx}" cy="${cy}" r="47"/>`;
  })();
  S.scene('sks-balls', `${G}${FOOTBALL}<circle class="kin" cx="252" cy="136" r="24"/>
    <path d="M236 118q16 18 0 36M268 118q-16 18 0 36" style="fill:none;stroke:var(--paper);stroke-width:3;stroke-linecap:round"/><circle class="ink" cx="252" cy="136" r="24"/>`);

  /** A pencil lying left to right: rubber at x, the point at x + len. */
  const pencil = (x, y, len, cls) => {
    const b = len - 20;
    return `<rect class="shu" x="${x}" y="${y - 8}" width="10" height="16" rx="2"/><rect class="ink" x="${x}" y="${y - 8}" width="10" height="16" rx="2"/>
      <rect class="${cls}" x="${x + 10}" y="${y - 8}" width="${b - 10}" height="16"/><path class="ink" d="M${x + 12} ${y - 2.5}h${b - 14}" opacity=".35"/>
      <path class="paper" d="M${x + b} ${y - 8}L${x + len} ${y}L${x + b} ${y + 8}z"/><path class="dot" d="M${x + len - 6} ${y - 2.4}L${x + len} ${y}L${x + len - 6} ${y + 2.4}z"/>`;
  };
  S.scene('sks-pencils', `<rect class="soft" x="10" y="30" width="320" height="120" rx="8"/>${pencil(24, 70, 252, 'dye')}${pencil(130, 112, 189, 'fill')}`);
  const RULER = (() => {
    let s = '<rect class="kin" x="12" y="120" width="316" height="38" rx="3" opacity=".55"/><rect class="ink" x="12" y="120" width="316" height="38" rx="3"/>';
    for (let c = 0; c <= 28; c++) {
      const x = 20 + c * 10.5;
      s += `<path class="ink" d="M${x} 120v${c % 2 ? 6 : 12}"/>`;
      if (c % 2 === 0) s += `<text x="${x}" y="151" style="font:700 13.5px var(--text);fill:var(--ink);text-anchor:middle">${c / 2}</text>`;
    }
    return s;
  })();
  S.scene('sks-ruler', `${RULER}${pencil(20, 64, 252, 'dye')}${pencil(20, 96, 189, 'fill')}
    <path class="ink" d="M272 70V120M209 102V120" style="stroke-dasharray:3 4" opacity=".7"/>`);

  S.scene('sks-balance', `<path class="fill" d="M138 162h64l-8-12h-48z"/><rect class="fill" x="166" y="60" width="8" height="90"/>
    <path class="ink" d="M88 72L64 112M88 72L112 112M252 48L228 88M252 48L276 88"/>
    <path class="ink" d="M88 72L252 48" style="stroke-width:5"/><circle class="kin" cx="170" cy="60" r="5"/>
    <path class="paper" d="M58 112h60q-6 14-30 14t-30-14z"/><path class="paper" d="M222 88h60q-6 14-30 14t-30-14z"/>
    ${solid('soft', 'M76 112c-2-10 4-15 12-15s14 4 12 15z')}
    <rect class="kin" x="227" y="50" width="50" height="38" rx="5"/>${[[238, 60, 3], [256, 58, 2.4], [268, 70, 3.4], [246, 76, 2.6], [262, 82, 2], [234, 82, 2]].map(([x, y, r]) => `<circle class="paper" cx="${x}" cy="${y}" r="${r}"/>`).join('')}<rect class="ink" x="227" y="50" width="50" height="38" rx="5"/>
    ${label(88, 146, 'stone')}${label(252, 122, 'sponge')}`);

  S.scene('sks-trays', `<rect class="paper" x="24" y="104" width="128" height="36" rx="6"/><rect class="paper" x="188" y="104" width="128" height="36" rx="6"/>
    <rect class="shu" x="40" y="117" width="40" height="10" rx="3"/><path class="ink" d="M80 117l10 5-10 5"/><rect class="shu" x="100" y="110" width="24" height="24" rx="2"/><rect class="ink" x="100" y="110" width="24" height="24" rx="2"/>
    <circle class="kin" cx="220" cy="122" r="12"/><circle class="ink" cx="220" cy="122" r="12"/><circle class="fill" cx="268" cy="122" r="11"/><circle class="dot" cx="265" cy="119" r="1.6"/><circle class="dot" cx="271" cy="119" r="1.6"/><circle class="dot" cx="265" cy="125" r="1.6"/><circle class="dot" cx="271" cy="125" r="1.6"/>
    <circle class="shu" cx="170" cy="46" r="16"/><circle class="ink" cx="170" cy="46" r="16"/><path class="sks-glint" d="M162 38q4-5 9-5" style="stroke-width:2.4"/>
    <text x="198" y="40" style="font:700 24px var(--text);fill:var(--ink)">?</text>
    <path class="ink" d="M156 60Q120 74 96 96M184 60Q220 74 244 96" style="stroke-dasharray:4 5" opacity=".7"/>
    ${label(88, 162, 'red things')}${label(252, 162, 'round things')}`);

  /* the towels, wet and then dry */
  const POLES = '<path class="ink" d="M40 160V46M196 160V46" style="stroke-width:3"/><path class="ink" d="M40 52Q118 64 196 52"/>';
  const HANGING = '<path class="dye" d="M88 57Q118 61 148 57V122H88Z"/><path class="ink" d="M100 64V116M136 64V116" opacity=".3"/><rect class="kin" x="92" y="52" width="6" height="12" rx="1"/><rect class="kin" x="138" y="52" width="6" height="12" rx="1"/>';
  const BAG = `<path class="ink" d="M258 104q0-26 20-26t20 26"/><path class="fill" d="M246 160l-6-58h76l-6 58z"/><path class="dye" d="M242 105q4-20 22-13q12-15 27-2q13-7 21 15z"/>${drop(254, 118, 0.85)}${drop(300, 122, 0.85)}${drop(276, 132, 0.75)}<ellipse class="sks-water" cx="278" cy="161" rx="26" ry="3.5"/>`;
  const TOWELS_WET = `${G}${sun(118, 24, 12)}${POLES}${HANGING}${drop(98, 134, 0.9)}${drop(120, 142)}${drop(140, 132, 0.8)}<ellipse class="sks-water" cx="120" cy="161" rx="30" ry="4"/>${BAG}`;
  const TOWELS_DRY = `${G}${sun(118, 24, 12)}${POLES}${HANGING}${BAG}`;
  S.scene('sks-towels', TOWELS_WET);
  S.scene('sks-towels-dry', TOWELS_DRY);

  S.scene('sks-unfair', `${G}<rect class="fill" x="68" y="128" width="64" height="8" rx="2"/><path class="ink" d="M78 136l-4 24M122 136l4 24"/>
    ${S.PERSON(100, 128, 1, { armUp2: true })}<circle class="kin" cx="128" cy="58" r="7"/><circle class="ink" cx="128" cy="58" r="7"/>
    ${S.PERSON(246, 160, 1, { hair: 'long' })}<circle class="shu" cx="274" cy="142" r="7"/><circle class="ink" cx="274" cy="142" r="7"/>
    <path class="sks-dropl" d="M128 68V156M274 150V157"/>
    ${label(62, 74, 'Ali')}${label(208, 104, 'Mei')}`);

  /* ---------- sks-lens: look at a thing through a hand lens ---------- */
  const GRAINS = [[112, 50, 13, 'kin'], [148, 38, 11, 'paper'], [186, 52, 14, 'fill'], [100, 86, 12, 'paper'], [138, 76, 15, 'kin'], [178, 90, 12, 'dye'], [208, 80, 9, 'kin'],
    [118, 120, 13, 'fill'], [156, 114, 14, 'paper'], [194, 122, 11, 'kin'], [96, 62, 5, 'dot'], [164, 60, 5, 'dot'], [140, 142, 10, 'kin'], [212, 106, 8, 'paper'], [92, 112, 8, 'kin'], [176, 140, 9, 'fill']];
  const JIT = [1, 0.8, 1.06, 0.9, 0.76, 1.04, 0.88];
  const grain = ([x, y, r, cls], n) => solid(cls, 'M' + JIT.map((j, i) => { const a = (i / JIT.length) * Math.PI * 2 + n; return `${f1(x + r * j * Math.cos(a))} ${f1(y + r * j * Math.sin(a))}`; }).join('L') + 'Z');
  const FEATHER_NEAR = (() => {
    let s = '<rect class="soft" x="80" y="12" width="140" height="140"/>';
    const ang = Math.atan2(-136, 110);
    for (let t = -0.1; t <= 1.1; t += 0.05) {
      const px = 96 + 110 * t, py = 150 - 136 * t;
      [0.8, -0.8].forEach((sd) => { const a = ang + sd; s += `<path class="sks-thin" d="M${f1(px)} ${f1(py)}l${f1(84 * Math.cos(a))} ${f1(84 * Math.sin(a))}"/>`; });
    }
    return `${s}<path d="M96 150L206 14" style="fill:none;stroke:var(--ink2);stroke-width:10;stroke-linecap:round"/><path d="M96 150L206 14" style="fill:none;stroke:var(--paper);stroke-width:5;stroke-linecap:round"/>`;
  })();
  const LENS = [
    { name: 'fingertip', says: 'Up close, your fingertip has thin lines that curve round and round.',
      icon: '<path class="paper" d="M36 70V30a14 14 0 0 1 28 0v40z"/><path class="ink" d="M43 32a7 5 0 0 1 14 0M45 40a5 3 0 0 1 10 0" opacity=".45"/>',
      near: `<rect class="paper" x="80" y="12" width="140" height="140"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => `<ellipse class="sks-ridge" cx="152" cy="94" rx="${7 * k}" ry="${5.4 * k}"/>`).join('')}` },
    { name: 'sand', says: 'Up close, every grain of sand has its own shape and colour.',
      icon: `${solid('kin', 'M10 62q40-44 80 0z')}${[[34, 52], [48, 44], [60, 54], [70, 50], [42, 58], [56, 36]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.3"/>`).join('')}`,
      near: `<rect class="soft" x="80" y="12" width="140" height="140"/>${GRAINS.map(grain).join('')}` },
    { name: 'feather', says: 'Up close, the feather has rows of thin strands, side by side.',
      icon: '<path class="paper" d="M30 60C30 36 50 14 78 8C72 34 54 54 30 60z"/><path class="ink" d="M22 66L78 8M40 50l-6-12M50 40l-4-14M60 30l-2-12M42 52l12 2M52 42l12 0M62 32l10-2"/>',
      near: FEATHER_NEAR },
  ];
  let lensN = 0;
  /* cfg: none. A picture to explore; it does not mark. */
  S.widget('sks-lens', (host) => {
    const id = `sks-clip-${++lensN}`;
    const w = el('div', 'sks sks-lens');
    w.innerHTML = `<svg class="pic-svg sks-stage" viewBox="0 0 340 172" role="img" aria-label="A hand lens, ready to look through"><defs><clipPath id="${id}"><circle cx="150" cy="82" r="60"/></clipPath></defs>
      <rect class="dye" x="66" y="-7" width="58" height="14" rx="4" transform="translate(150 82) rotate(45)"/>
      <circle class="paper" cx="150" cy="82" r="60"/><g class="sks-near" clip-path="url(#${id})"></g>
      <path class="sks-glint" d="M108 62q10-26 38-34" opacity=".75"/><circle cx="150" cy="82" r="62" style="fill:none;stroke:var(--ink2);stroke-width:7"/></svg>
      <div class="sks-say" aria-live="polite">Tap a thing to look at it through the hand lens.</div>
      <div class="sks-cards" role="group" aria-label="Things to look at">${LENS.map((it, i) => `<button type="button" class="sks-card" data-i="${i}" aria-pressed="false" aria-label="Look at the ${it.name}"><svg class="pic-svg" viewBox="0 0 100 70" aria-hidden="true">${it.icon}</svg><span>${it.name}</span></button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), near = w.querySelector('.sks-near'), say = w.querySelector('.sks-say');
    w.querySelector('.sks-cards').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]'); if (!b) return;
      const it = LENS[+b.dataset.i];
      near.innerHTML = it.near;
      near.classList.remove('sks-pop'); void near.getBoundingClientRect(); near.classList.add('sks-pop');
      w.querySelectorAll('[data-i]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      say.textContent = it.says;
      svg.setAttribute('aria-label', `The ${it.name} through a hand lens. ${it.says}`);
      S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- sks-try: predict, test, then say if the prediction was right ---------- */
  const plate = (x) => `<ellipse class="paper" cx="${x}" cy="154" rx="34" ry="6"/>`;
  const cube = (x, s) => `<rect class="sks-ice" x="${x - s / 2}" y="${152 - s}" width="${s}" height="${s}" rx="3"/><path class="sks-glint" d="M${x - s / 2 + 4} ${158 - s}v${f1(s * 0.4)}" style="stroke-width:2"/>`;
  const TREE = '<ellipse class="sks-shade" cx="248" cy="156" rx="72" ry="9"/><rect class="fill" x="298" y="68" width="14" height="92" rx="2"/><circle class="dye" cx="292" cy="54" r="42"/>';
  const ICE = `${G}${sun(56, 40, 16)}${TREE}${plate(90)}${plate(232)}${label(90, 106, 'in the sun')}${label(232, 112, 'in the shade')}`;
  const PBALL = (x, y) => `<circle class="paper" cx="${x}" cy="${y}" r="11"/><path class="sks-thin" d="M${x - 6} ${y - 2}l5 4 4-5M${x - 2} ${y + 6}l4-4 5 2"/>`;
  const TRIES = {
    ice: {
      alt: 'Two ice cubes on plates. One is in the sun. One is in the shade of a tree.',
      before: `${ICE}${cube(90, 30)}${cube(232, 30)}`,
      after: `${ICE}<ellipse class="sks-water" cx="90" cy="153" rx="24" ry="3.8"/><ellipse class="sks-water" cx="232" cy="153" rx="17" ry="3"/>${cube(232, 21)}`,
      preds: ['The ice in the sun melts first', 'The ice in the shade melts first', 'They both melt at the same time'], result: 0,
      says: 'After 20 minutes, the ice in the sun has melted. The ice in the shade is still there.',
    },
    paper: {
      alt: 'Ravi holds up a flat sheet of paper and a paper ball, at the same height.',
      before: `${G}${S.PERSON(170, 160, 1.3, { armUp: true, armUp2: true })}<path class="paper" d="M98 77l36-7 8 6-36 7z"/>${PBALL(208, 70)}`,
      after: `${G}${S.PERSON(170, 160, 1.3, { armUp: true, armUp2: true })}<path class="paper" d="M88 126l36-11 8 5-36 11z"/><path class="sks-thin" d="M80 112q-7 6 0 12M142 108q7 6 0 12" opacity=".7"/>${PBALL(208, 149)}<path class="sks-thin" d="M192 158l-8-3M224 158l8-3"/>`,
      preds: ['The paper ball lands first', 'The flat sheet lands first', 'They both land at the same time'], result: 0,
      says: 'The paper ball lands first. The flat sheet floats down slowly.',
    },
    towel: {
      alt: 'One wet towel hangs in the sun. Another wet towel is folded in a bag.',
      before: TOWELS_WET, after: TOWELS_DRY,
      preds: ['The towel in the sun dries first', 'The towel in the bag dries first', 'They both dry at the same time'], result: 0,
      says: 'After two hours, the towel in the sun is dry. The towel in the bag is still wet.',
    },
  };
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  /* cfg: test 'ice' | 'paper' | 'towel'. Marks itself: her yes or no must match her own prediction
     and the result. In the Play tab (free) a Start again button appears after the test. */
  S.widget('sks-try', (host, cfg, ctx) => {
    const T = TRIES[cfg.test] || TRIES.ice;
    const free = !!(ctx.free || cfg.free);
    let pred = null, tested = false, judged = null, locked = false;
    const w = el('div', 'sks sks-try');
    w.innerHTML = `<svg class="pic-svg sks-stage" viewBox="0 0 340 172" role="img"></svg>
      <div class="sks-say" aria-live="polite"></div>
      <div class="sks-part"><div class="sks-step">1. What do you predict?</div><div class="sks-opts" role="group" aria-label="Your prediction">${T.preds.map((p, i) => `<button type="button" class="sks-opt" data-p="${i}" aria-pressed="false">${esc(p)}</button>`).join('')}</div></div>
      <button type="button" class="btn sks-go" data-go>2. Test it</button>
      <div class="sks-part" data-judge hidden><div class="sks-step">Was your prediction right?</div><div class="sks-yn" role="group" aria-label="Was your prediction right?"><button type="button" class="sks-opt" data-j="1" aria-pressed="false">Yes</button><button type="button" class="sks-opt" data-j="0" aria-pressed="false">No</button></div></div>
      ${free ? '<button type="button" class="btn" data-again hidden>Start again</button>' : ''}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.sks-say'), go = w.querySelector('[data-go]'), judge = w.querySelector('[data-judge]'), again = w.querySelector('[data-again]'), step1 = w.querySelector('.sks-step');
    const opts = [...w.querySelectorAll('[data-p]')], yn = [...w.querySelectorAll('[data-j]')];
    let shown = null;
    function paint() {
      const pic = tested ? 'after' : 'before';
      if (shown !== pic) { svg.innerHTML = T[pic]; shown = pic; if (tested) { svg.classList.remove('sks-pop'); void svg.getBoundingClientRect(); svg.classList.add('sks-pop'); } }
      opts.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === pred)); b.disabled = tested || locked; b.hidden = tested && i !== pred; });
      step1.textContent = tested ? 'You predicted' : '1. What do you predict?';
      go.disabled = pred == null || tested || locked;
      go.hidden = tested;
      judge.hidden = !tested;
      yn.forEach((b) => { b.setAttribute('aria-pressed', String(judged != null && +b.dataset.j === (judged ? 1 : 0))); b.disabled = locked; });
      if (again) again.hidden = !tested;
      if (!tested) say.textContent = pred == null ? '' : `You predict: ${lower(T.preds[pred])}. Now test it.`;
      else say.textContent = judged == null ? `The result: ${lower(T.says)}` : `The result: ${lower(T.says)} You said your prediction was ${judged ? 'right' : 'not right'}.`;
      say.hidden = !say.textContent;
      svg.setAttribute('aria-label', tested ? `${T.alt} ${T.says}` : T.alt);
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const p = ev.target.closest('[data-p]'), g = ev.target.closest('[data-go]'), j = ev.target.closest('[data-j]'), a = ev.target.closest('[data-again]');
      if (p && !tested) pred = +p.dataset.p;
      else if (g && pred != null && !tested) tested = true;
      else if (j && tested) judged = j.dataset.j === '1';
      else if (a) { pred = null; tested = false; judged = null; }
      else return;
      S.sfx('tap');
      w.classList.remove('right', 'wrong');
      paint();
      if (g && judge.scrollIntoView) judge.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' });
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    paint();
    const truth = () => pred === T.result;
    return {
      speak: () => (pred == null ? `What do you predict? ${T.preds.join('. ')}.` : say.textContent),
      ready: () => tested && judged != null,
      check() {
        if (!tested || judged == null) return { ok: false, msg: 'Predict, test it, then say if your prediction was right.' };
        const ok = judged === truth();
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok: true } : { ok: false, msg: 'Read your prediction again, then the result. Do they say the same thing?' };
      },
      retry() { judged = null; w.classList.remove('wrong'); paint(); },
      reveal() { if (pred == null) pred = T.result; tested = true; judged = truth(); paint(); w.classList.remove('wrong'); w.classList.add('right'); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- sks-fair: which ball bounces highest? ---------- */
  const BALL = {
    tennis: { name: 'tennis ball', short: 'tennis', k: 0.5, r: 8, svg: '<circle class="kin" r="8"/><path d="M-4.5 -6.5q5 6.5 0 13M4.5 -6.5q-5 6.5 0 13" style="fill:none;stroke:var(--paper);stroke-width:1.6"/><circle class="ink" r="8" style="stroke-width:1.6"/>' },
    rubber: { name: 'rubber ball', short: 'rubber', k: 0.8, r: 7, svg: '<circle class="shu" r="7"/><circle class="ink" r="7" style="stroke-width:1.6"/><path class="sks-glint" d="M-4 -2q1-3 4-4" style="stroke-width:1.6"/>' },
    pingpong: { name: 'ping pong ball', short: 'ping pong', k: 0.7, r: 5.5, svg: '<circle class="paper" r="5.5" style="stroke-width:1.6"/>' },
  };
  const FLOOR = { tiles: { name: 'tiles', k: 1 }, wood: { name: 'wood', k: 0.875 }, carpet: { name: 'carpet', k: 0.4 } };
  const FACT = [
    { id: 'ball', label: 'Ball', change: ['tennis', 'rubber', 'pingpong'], same: 'tennis', word: 'the ball', plural: 'balls' },
    { id: 'h', label: 'Height', change: [100, 80, 60], same: 100, word: 'the height', plural: 'heights' },
    { id: 'floor', label: 'Floor', change: ['tiles', 'wood', 'carpet'], same: 'tiles', word: 'the floor', plural: 'floors' },
  ];
  const bounceOf = (L) => Math.round((L.h * BALL[L.ball].k * FLOOR[L.floor].k) / 10) * 10;
  const Y0 = 166, PX = 1.35, yOf = (cm) => Y0 - cm * PX;
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
  const SCALE = (() => {
    let s = `<path class="ink" d="M40 ${yOf(100)}V${Y0}"/>`;
    for (let c = 0; c <= 100; c += 10) {
      const y = f1(yOf(c));
      if (c) s += `<path class="sks-grid" d="M44 ${y}H330"/>`;
      s += `<path class="ink" d="M${c % 20 ? 35 : 31} ${y}H40"/>`;
      if (c % 20 === 0) s += `<text x="27" y="${f1(yOf(c) + 4.5)}" style="font:700 12px var(--text);fill:var(--ink2);text-anchor:end">${c}</text>`;
    }
    return `${s}<text x="40" y="${f1(yOf(100) - 10)}" style="font:700 12px var(--text);fill:var(--ink2);text-anchor:middle">cm</text>`;
  })();
  const floorSVG = (c, f) => {
    const x = c - 36, y = Y0, w = 72, h = 14;
    const box = `<rect class="ink" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if (f === 'tiles') return `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}"/><path class="sks-thin" d="M${x + 18} ${y}v${h}M${x + 36} ${y}v${h}M${x + 54} ${y}v${h}"/>${box}`;
    if (f === 'wood') return `<rect class="kin" x="${x}" y="${y}" width="${w}" height="${h}"/><path class="sks-thin" d="M${x + 5} ${y + 5}h26M${x + 40} ${y + 9}h26M${x + 14} ${y + 10}h14" opacity=".6"/>${box}`;
    let t = '';
    for (let k = 0; k < 11; k++) t += `M${x + 4 + k * 6.4} ${y + 1}v3`;
    return `<rect class="dye" x="${x}" y="${y}" width="${w}" height="${h}"/><path d="${t}" style="fill:none;stroke:var(--paper);stroke-width:1.6;stroke-linecap:round" opacity=".7"/>${box}`;
  };
  const centres = (n) => (n === 2 ? [140, 260] : [120, 205, 290]);
  const laneAlt = (L) => `a ${BALL[L.ball].name} dropped from ${L.h} cm onto ${FLOOR[L.floor].name}`;

  /* cfg: answer 'ball' (marked: the one thing that should change), start { ball, h, floor: 'change' | 'same' },
          free (unmarked, for Play). Figure: static: true with lanes [{ ball, h, floor }] or set { ... },
          table (also draw the table), hideNums (no numbers by the bounces, so she reads the scale). */
  S.widget('sks-fair', (host, cfg, ctx) => {
    const isStatic = !!cfg.static;
    const free = !isStatic && !!(ctx.free || cfg.free || ctx.figure || !cfg.answer);
    const set = Object.assign({}, free ? { ball: 'same', h: 'same', floor: 'same' } : { ball: 'change', h: 'change', floor: 'change' }, cfg.start || cfg.set || {});
    let dropped = false, locked = false, timer = 0, anims = [];
    const lanesFrom = () => (isStatic && cfg.lanes ? cfg.lanes.map((L) => Object.assign({}, L)) : [0, 1, 2].map((i) => {
      const L = {};
      FACT.forEach((f) => { L[f.id] = set[f.id] === 'change' ? f.change[i] : f.same; });
      return L;
    }));
    const changed = () => FACT.filter((f) => set[f.id] === 'change');
    const w = el('div', 'sks sks-fair');
    const stage = `<svg class="pic-svg sks-stage" viewBox="0 0 340 214" role="img"><g class="sks-scale">${SCALE}</g><g class="sks-lanes"></g><g class="sks-res"></g><g class="sks-balls"></g></svg>`;
    const table = '<table class="sks-tb" aria-live="polite"></table>';
    if (isStatic) w.innerHTML = `${stage}${cfg.table ? table : ''}`;
    else {
      w.innerHTML = `<div class="sks-rows">${FACT.map((f) => `<div class="sks-row" data-f="${f.id}"><span>${f.label}</span><div class="seg" role="group" aria-label="${f.label}"><button type="button" data-v="change" aria-pressed="false">Change</button><button type="button" data-v="same" aria-pressed="false">Keep the same</button></div></div>`).join('')}</div>
        <button type="button" class="btn sks-go" data-drop>Drop the balls</button>
        <div class="sks-say" aria-live="polite"></div>${stage}${table}`;
    }
    host.appendChild(w);
    const svg = w.querySelector('svg'), lanesG = w.querySelector('.sks-lanes'), resG = w.querySelector('.sks-res'), ballsG = w.querySelector('.sks-balls');
    const tb = w.querySelector('.sks-tb'), say = w.querySelector('.sks-say'), dropBtn = w.querySelector('[data-drop]');
    let lanes = lanesFrom();

    const ballY = (L, cm) => yOf(cm) - BALL[L.ball].r;
    function drawSetup() {
      const cs = centres(lanes.length);
      lanesG.innerHTML = lanes.map((L, i) => `${floorSVG(cs[i], L.floor)}<path class="sks-dropl" d="M${cs[i] - 30} ${f1(yOf(L.h))}H${cs[i] + 30}"/><text class="sks-lab" x="${cs[i]}" y="195">${BALL[L.ball].short}</text><text class="sks-lab" x="${cs[i]}" y="210" style="font-weight:400">${FLOOR[L.floor].name}</text>`).join('');
      ballsG.innerHTML = lanes.map((L, i) => `<g style="transform:translate(${cs[i] - 14}px,${f1(ballY(L, L.h))}px)">${BALL[L.ball].svg}</g>`).join('');
      resG.innerHTML = '';
      svg.setAttribute('aria-label', `${lanes.length === 2 ? 'Two' : 'Three'} balls: ${lanes.map(laneAlt).join('; ')}.`);
    }
    function drawResults() {
      const cs = centres(lanes.length);
      resG.innerHTML = lanes.map((L, i) => { const b = bounceOf(L), y = f1(yOf(b)); return `<path class="sks-mark" d="M${cs[i] - 30} ${y}H${cs[i] + 30}"/>${cfg.hideNums ? '' : `<text class="sks-num" x="${cs[i] + 17}" y="${f1(yOf(b) - 5)}">${b} cm</text>`}`; }).join('');
      [...ballsG.children].forEach((g, i) => { g.style.transform = `translate(${cs[i] - 14}px,${f1(ballY(lanes[i], bounceOf(lanes[i])))}px)`; });
      svg.setAttribute('aria-label', `${lanes.map((L) => `The ${BALL[L.ball].name}, dropped from ${L.h} cm onto ${FLOOR[L.floor].name}, bounced ${bounceOf(L)} cm`).join('. ')}.`);
    }
    function drawTable() {
      if (!tb) return;
      const diff = (k) => lanes.some((L) => L[k] !== lanes[0][k]);
      const c = (k) => (diff(k) ? ' class="chg"' : '');
      tb.innerHTML = `<thead><tr><th${c('ball')}>Ball</th><th${c('h')}>Dropped from</th><th${c('floor')}>Floor</th><th>Bounce</th></tr></thead><tbody>${lanes.map((L) => `<tr><td${c('ball')}>${BALL[L.ball].short}</td><td${c('h')}>${L.h} cm</td><td${c('floor')}>${FLOOR[L.floor].name}</td><td>${dropped || isStatic ? `${bounceOf(L)} cm` : '<span class="q">?</span>'}</td></tr>`).join('')}</tbody>`;
    }
    function verdict() {
      const ch = changed(), names = ch.map((f) => f.word);
      if (!ch.length) return `Nothing changed, so every ball bounced ${bounceOf(lanes[0])} cm. This cannot show which ball bounces highest.`;
      if (ch.length === 1 && ch[0].id === 'ball') {
        const best = lanes.reduce((a, L) => (bounceOf(L) > bounceOf(a) ? L : a), lanes[0]);
        return `Only the ball changed. The ${BALL[best.ball].name} bounced highest: ${bounceOf(best)} cm. This is a fair test.`;
      }
      if (ch.some((f) => f.id === 'ball')) return `You changed ${andList(names)}. Was it the ball or something else that made the difference? You cannot tell.`;
      return `The ball stayed the same, and ${andList(names)} changed. This finds out about ${andList(ch.map((f) => f.plural))}, not about balls.`;
    }
    const plan = (f) => (set[f.id] === 'change'
      ? { ball: 'The ball will change: a tennis ball, a rubber ball and a ping pong ball.', h: 'The height will change: 100 cm, 80 cm and 60 cm.', floor: 'The floor will change: tiles, wood and carpet.' }[f.id]
      : { ball: 'The ball stays the same: three tennis balls.', h: 'The height stays the same: every ball drops from 100 cm.', floor: 'The floor stays the same: tiles for every ball.' }[f.id]);
    function paintRows() {
      w.querySelectorAll('.sks-row').forEach((r) => r.querySelectorAll('[data-v]').forEach((b) => { b.setAttribute('aria-pressed', String(set[r.dataset.f] === b.dataset.v)); b.disabled = locked; }));
      if (dropBtn) dropBtn.disabled = locked;
    }
    const stopAnims = () => { clearTimeout(timer); anims.forEach((a) => { try { a.cancel(); } catch (_) {} }); anims = []; };
    function doDrop(quick) {
      stopAnims();
      lanes = lanesFrom(); drawSetup();
      dropped = true;
      const cs = centres(lanes.length);
      const still = quick || S.reducedMotion() || !ballsG.firstElementChild || !ballsG.firstElementChild.animate;
      const finish = () => { drawResults(); drawTable(); if (say) say.textContent = verdict(); };
      if (still) { finish(); return; }
      [...ballsG.children].forEach((g, i) => {
        const L = lanes[i], x = cs[i] - 14, t = (y) => `translate(${x}px,${f1(y)}px)`;
        g.style.transform = t(ballY(L, bounceOf(L)));
        anims.push(g.animate([
          { transform: t(ballY(L, L.h)), easing: 'cubic-bezier(.55,0,1,.45)' },
          { transform: t(Y0 - BALL[L.ball].r), offset: 0.5, easing: 'cubic-bezier(0,.55,.45,1)' },
          { transform: t(ballY(L, bounceOf(L))) },
        ], { duration: 1000 }));
      });
      if (say) say.textContent = 'The balls are dropping.';
      timer = setTimeout(finish, 1000);
    }

    if (isStatic) { drawSetup(); drawResults(); drawTable(); return { ready: () => true, check: () => ({ ok: true }) }; }

    drawSetup(); drawTable(); paintRows();
    say.textContent = 'Choose what changes and what stays the same. Then drop the balls.';
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const v = ev.target.closest('[data-v]'), d = ev.target.closest('[data-drop]');
      if (v) {
        const f = FACT.find((x) => x.id === v.closest('.sks-row').dataset.f);
        set[f.id] = v.dataset.v;
        stopAnims(); dropped = false; lanes = lanesFrom();
        drawSetup(); drawTable(); paintRows();
        say.textContent = `${plan(f)} Drop the balls to see what happens.`;
      } else if (d) {
        doDrop(false);
        if (svg.scrollIntoView) svg.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' });
      } else return;
      S.sfx('tap');
      w.classList.remove('right', 'wrong');
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    const target = cfg.answer || 'ball';
    return {
      speak: () => say.textContent,
      ready: () => free || dropped,
      check() {
        if (free) return { ok: true };
        if (!dropped) return { ok: false, msg: 'Drop the balls first, then look at the results.' };
        const ch = changed();
        const ok = ch.length === 1 && ch[0].id === target;
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        if (ok) return { ok: true };
        let msg;
        if (!ch.length) msg = 'Nothing changed, so every ball bounced the same. To compare the balls, what must be different?';
        else if (ch.some((f) => f.id === target)) msg = `You changed ${andList(ch.map((f) => f.word))}. If the bounces are different, which change made it? Change only one thing.`;
        else msg = 'The ball stayed the same, so this test cannot compare balls. Which one thing should change?';
        return { ok: false, msg };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() { FACT.forEach((f) => { set[f.id] = f.id === target ? 'change' : 'same'; }); paintRows(); doDrop(true); w.classList.remove('wrong'); w.classList.add('right'); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paintRows(); },
      destroy() { stopAnims(); },
    };
  });

  /* ---------- figures and tables used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const Q = '<span class="q">?</span>';
  /** A small table drawn in HTML. rows: the first cell of each row is its heading. */
  const tbl = (cap, head, rows) => `<div class="figbox">${cap ? `<b class="sks-cap">${cap}</b>` : ''}<table class="sks-tb"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const PLANT = tbl('Ali’s bean plant', ['Day', 'Height'], [['Day 1', '4 cm'], ['Day 2', '6 cm'], ['Day 3', '8 cm'], ['Day 4', Q]]);
  const THREE_TRIES = tbl('Siti’s results', ['Ball', 'Try 1', 'Try 2', 'Try 3'], [['tennis ball', '50 cm', '50 cm', '40 cm'], ['rubber ball', '80 cm', '70 cm', '80 cm'], ['ping pong ball', '70 cm', '60 cm', '70 cm']]);
  const SITI = tbl('How high each ball bounced', ['Ball', 'Bounce'], [['tennis ball', '50 cm'], ['rubber ball', '80 cm'], ['ping pong ball', '70 cm']]);
  const FAIR_SET = { ball: 'change', h: 'same', floor: 'same' };
  const OG = ['Observation', 'Guess'];

  window.Studio.topic({
    id: 's-skills', subject: 'science', title: 'Thinking like a scientist',
    unit: 'Skills and processes',
    blurb: 'Observe closely, compare and sort, then predict and check. Plan a fair test, measure the results and read them in a table.',
    badge: { name: 'Young scientist', glyph: 'star' },
    lessons: [
      {
        id: 'observe', title: 'Observing', mins: 5,
        goal: 'Use your senses and a hand lens to observe, and tell what you observe from a guess.',
        screens: [
          { type: 'choice', fig: { type: 'sks-lens' },
            text: 'A hand lens is a round piece of glass with a handle. Tap each thing to look at it through the lens.',
            ask: 'What did the hand lens help you see?', options: ['Tiny details up close', 'Things that are far away', 'Things in the dark'], answer: 0,
            wrong: { 1: 'You held the lens near each thing, not far away. Tap a thing and look again. What can you see now?', 2: 'A hand lens does not make light. Tap a thing and look again. What can you see now?' },
            hint: 'Tap the fingertip. What can you see in the lens that you could not see before?',
            why: 'A hand lens makes small things look bigger. You can see tiny lines, grains and strands up close.' },
          { type: 'say', title: 'Observing',
            text: [`To ${term('observe')} is to use your senses to find out: look, listen, touch and smell. A ${term('hand lens')} helps you see small things.`, 'Only taste something if a grown up says it is safe.'] },
          { type: 'choice', text: 'Siti wants to find out if a piece of cloth is rough or smooth.',
            ask: 'Which sense should she use?', options: ['Touch', 'Sight', 'Smell'], answer: 0, cols: true,
            wrong: { 1: 'Looking helps, but some cloth looks smooth and is rough. Which sense tells you how a thing feels?', 2: 'Smell tells you about a scent, not about rough or smooth. Which sense tells you how a thing feels?' },
            hint: 'Rough and smooth are about how a thing feels.',
            why: 'Siti can feel the cloth with her fingers. Touch tells you if a thing is rough or smooth.' },
          { type: 'choice', fig: pic('sks-wet', 'Wet ground with puddles, and drops falling from a tree. A boy looks at the puddles. The sun is coming out from behind a cloud.'),
            text: 'Ben slept all night. In the morning, he goes outside. The ground is wet, and there are puddles.',
            ask: 'Which one can Ben see with his own eyes?', options: ['The ground is wet', 'It rained in the night', 'Someone watered the garden'], answer: 0,
            wrong: { 1: 'Ben was asleep in the night. Did he see the rain, or is that a guess?', 2: 'Ben did not see anyone with a hose. Is that something he saw, or a guess?' },
            hint: 'Which one could Ben see right now, standing outside?',
            why: 'Ben can see that the ground is wet. That is what he observed. “It rained” is a good guess, but he did not see it.' },
          { type: 'say', title: 'Observation or guess',
            text: [`What you notice with your senses is an ${term('observation')}: the ground is wet.`, `“It rained” is a guess you make from it. To ${term('infer')} is to make a guess like this from what you observe.`],
            fig: pic('sks-wet', 'Wet ground with puddles, and drops falling from a tree') },
          { type: 'sort', ask: 'Is it an observation or a guess?', bins: OG,
            items: [['The cup is empty', 0], ['Someone drank the milk', 1], ['The leaf has holes', 0], ['A caterpillar ate the leaf', 1], ['The ice cream is runny', 0], ['The sun melted the ice cream', 1]],
            hint: 'For each one, ask: could you see, hear, smell or feel it right now?',
            why: 'The empty cup, the holes and the runny ice cream are observations. The others are guesses about why.' },
          { type: 'choice', fig: pic('sks-cat', 'A cat sitting next to an empty bowl, meowing'),
            text: 'Mei sees her cat meowing by its empty bowl. She writes, “Observation: my cat is hungry.”',
            ask: 'Is “my cat is hungry” an observation?', options: ['No, it is a guess', 'Yes, it is what she saw', 'Yes, cats are often hungry'], answer: 0,
            wrong: { 1: 'Mei saw the cat and the empty bowl. Can she see hungry, or did she think of it?', 2: 'That may be true, but it is not something Mei saw. Is it seen, or thought of?' },
            hint: 'Can you see hungry? Or is it a reason Mei thought of?',
            why: 'Mei cannot see hungry. She saw the cat meowing by an empty bowl, and guessed that it is hungry.' },
          { type: 'multi', fig: pic('sks-sand', 'Small footprints in the sand, going into the sea'),
            text: 'Ali walks on the beach. He sees small footprints in the sand. They go into the sea.',
            ask: 'Which of these are observations?', options: ['There are footprints in the sand', 'The footprints are small', 'A child made the footprints', 'The child went for a swim'], answers: [0, 1],
            hint: 'For each one, ask: can Ali see it, or is he guessing?',
            why: 'Ali can see the footprints, and that they are small. Who made them, and where that child went, are guesses.' },
          { type: 'write', fig: pic('sks-melt', 'A child holds an ice cream cone in the hot sun. The ice cream drips onto the ground.'),
            ask: 'Look closely at the picture. Write one thing you observe.',
            starter: 'I observe that', min: 3,
            need: [['ice', 'cream', 'cone', 'drip', 'drips', 'dripping', 'melting', 'melted', 'runny', 'sun', 'sunny', 'puddle', 'drops', 'ground']],
            short: 'Add what you can see in the picture.',
            example: 'I observe that the ice cream is dripping onto the ground.',
            hint: 'Say only what you can see. Leave out why it happens.',
            why: 'An observation says only what you notice, like the ice cream dripping. Why it drips would be a guess.' },
        ],
        takeaways: ['To observe, use your senses. A hand lens makes small things look bigger.', 'An observation is what you notice: the ground is wet.', 'A guess from it, like “it rained”, is an inference. Do not write it as an observation.'],
        say: { prompt: 'In your own words: what is the difference between an observation and a guess?', ref: 'An observation is what I see, hear, smell or feel, like the ground is wet. A guess is a reason I think of from it, like it rained.' },
      },
      {
        id: 'classify', title: 'Comparing and classifying', mins: 6,
        goal: 'Compare things, measure to be sure, and sort them by a rule you can test.',
        screens: [
          { type: 'choice', fig: pic('sks-balls', 'A big black and white football, and a small yellow tennis ball'),
            text: 'Here are a football and a tennis ball.',
            ask: 'How are they alike?', options: ['Both are round', 'Both are the same size', 'Both are black and white'], answer: 0,
            wrong: { 1: 'Look at the sizes. Is the tennis ball as big as the football?', 2: 'Look at the colours. Is the tennis ball black and white?' },
            hint: 'Find something that is true of both balls.',
            why: 'Both balls are round. That is how they are alike.' },
          { type: 'say', title: 'Comparing',
            text: `To ${term('compare')} is to find how things are alike and how they are different. Both balls are round, but the football is bigger.`,
            fig: pic('sks-balls', 'A big black and white football, and a small yellow tennis ball') },
          { type: 'choice', fig: pic('sks-pencils', 'A green pencil and a grey pencil, not lined up. The grey pencil starts further along.'),
            text: 'Ravi says, “The green pencil looks longer.” Mei is not so sure.',
            ask: 'How can they find out for sure?', options: ['Measure both with a ruler', 'Look at them once more', 'Ask a friend to choose'], answer: 0,
            wrong: { 1: 'Looking can trick you, because the pencils are not lined up. What would tell you for sure?', 2: 'A friend can only look too. What would tell you for sure?' },
            hint: 'What do you use to find out how long something is?',
            why: 'A ruler measures how long each pencil is. Measuring tells you for sure. Looking can trick you.' },
          { type: 'number', fig: pic('sks-ruler', 'The green pencil and the grey pencil lined up at 0 on a ruler. The green pencil ends at 12. The grey pencil ends at 9.'),
            text: 'They line up both pencils at 0 on a ruler.',
            ask: 'How many centimetres longer is the green pencil?', answer: 3, unit: 'cm',
            wrong: { 12: 'The green pencil is 12 cm long. How much longer is it than the grey pencil?', 9: 'The grey pencil is 9 cm long. How much longer is the green pencil?', 21: 'That adds the two lengths. How much longer is one than the other?' },
            hint: 'Read where each pencil ends. Then find the difference.',
            why: 'The green pencil is 12 cm and the grey pencil is 9 cm. 12 − 9 = 3, so the green pencil is 3 cm longer.' },
          { type: 'choice', fig: pic('sks-balance', 'A balance. A small stone is on the side that has gone down. A big sponge is on the side that has gone up.'),
            text: 'Siti puts a big sponge and a small stone on a balance.',
            ask: 'Which one is heavier?', options: ['The stone', 'The sponge', 'They are just as heavy'], answer: 0,
            wrong: { 1: 'The sponge is bigger, but bigger is not always heavier. Look at how the balance tips.', 2: 'If they were just as heavy, the balance would be level. Is it level?' },
            hint: 'Look at the balance. Is it level, or does one side tip?',
            why: 'The side with the stone has gone down, so the stone is heavier. A balance shows which is heavier, even when it looks smaller.' },
          { type: 'sort', text: 'Sort these toys by one rule: does it have wheels?', ask: 'Wheels or no wheels?', bins: ['Wheels', 'No wheels'],
            items: [['a toy car', 0], ['a kite', 1], ['a skateboard', 0], ['a ball', 1], ['a scooter', 0], ['a doll', 1]],
            hint: 'Look at each toy. Does it have wheels: yes or no?',
            why: 'The car, the skateboard and the scooter have wheels. The kite, the ball and the doll do not. Each toy fits in one group only.' },
          { type: 'say', title: 'Classifying',
            text: [`To ${term('classify')} is to sort things into groups by a rule. Each thing goes into one group only.`, 'A good rule is one you can test, like “Does it have wheels?”'] },
          { type: 'choice', text: 'Mei wants to sort her toys into two groups.',
            ask: 'Which rule can everyone test and agree on?', options: ['Is it heavier than 1 kg?', 'Is it pretty?', 'Is it the most fun?'], answer: 0,
            wrong: { 1: 'Pretty is what someone thinks. A friend might think differently. Which rule could you check?', 2: 'Fun is what someone feels. Each child may choose differently. Which rule could you check?' },
            hint: 'Which rule could you check with a test or a measure?',
            why: 'You can weigh a toy to find out if it is heavier than 1 kg, and everyone gets the same answer. Pretty and fun are what people think.' },
          { type: 'choice', fig: pic('sks-trays', 'Two trays, one for red things and one for round things. A red ball sits above them both, with a question mark.'),
            text: 'Ben sorts his things into two groups: red things and round things. Then he finds a red ball.',
            ask: 'What is wrong with Ben’s groups?', options: ['The red ball fits in both groups', 'There are only two groups', 'A colour cannot be a group'], answer: 0,
            wrong: { 1: 'Two groups is fine. Try to put the red ball in one group. Where does it go?', 2: 'Colour can be a good rule. Try to put the red ball in one group. Where does it go?' },
            hint: 'Try to put the red ball into one group. Can you choose?',
            why: 'The red ball is red and round, so it fits both groups. A good rule puts each thing in one group only, like “Is it red: yes or no?”' },
        ],
        takeaways: ['To compare, find how things are alike and how they are different.', 'Measure to be sure: a ruler shows longer, a balance shows heavier.', 'To classify, sort by a rule you can test. Each thing goes in one group only.'],
        say: { prompt: 'In your own words: what makes a good rule for sorting?', ref: 'A good rule is one I can test, like does it have wheels. Each thing fits in one group only. Pretty is not a good rule, because people think differently.' },
      },
      {
        id: 'predict', title: 'Predicting and testing', mins: 6,
        goal: 'Say what will happen before a test, then check, and say if your prediction was right.',
        screens: [
          { type: 'widget', text: 'Two ice cubes: one in the sun, one in the shade.',
            ask: 'Predict first. Then test it, and say if you were right.',
            widget: { type: 'sks-try', test: 'ice' },
            hint: 'Read your prediction, then the result. Do they match?',
            why: 'You said what you thought before the test, then checked it against what really happened. The ice in the sun melted first.' },
          { type: 'say', title: 'Predicting',
            text: [`To ${term('predict')} is to say what you think will happen, before you test.`, 'Then you test, and check. A prediction that is not right is fine. The result teaches you something.'] },
          { type: 'choice', text: 'Mei watches an ice lolly melt in the sun. When it has melted, she says, “I predict it will melt.”',
            ask: 'Is that a prediction?', options: ['No, she already saw it melt', 'Yes, she used the word predict', 'Yes, because she was right'], answer: 0,
            wrong: { 1: 'Saying “predict” is not enough. When did Mei say it: before or after she saw?', 2: 'Being right does not make it a prediction. When did Mei say it: before or after she saw?' },
            hint: 'A prediction is made at a certain time. When?',
            why: 'A prediction is made before the test. Mei had already seen the lolly melt, so that is a result, not a prediction.' },
          { type: 'widget', text: 'Ravi holds a flat sheet of paper and a paper ball at the same height. He will let go of both together.',
            ask: 'Predict which lands first. Then test it, and say if you were right.',
            widget: { type: 'sks-try', test: 'paper' },
            hint: 'Read your prediction, then the result. Do they match?',
            why: 'The paper ball landed first. Whatever you predicted, you checked it against the result.' },
          { type: 'choice', text: 'Siti predicted that the flat sheet would land first. The paper ball landed first.',
            ask: 'What should Siti write?', options: ['My prediction was not right', 'My prediction was right', 'The test went wrong'], answer: 0,
            wrong: { 1: 'Siti said the flat sheet would land first. Did it?', 2: 'The test worked. It just did not match what Siti thought. What does that tell her about her prediction?' },
            hint: 'Put her prediction next to the result. Do they match?',
            why: 'Her prediction did not match the result, so it was not right. That is fine: now she knows something new.' },
          { type: 'number', fig: PLANT,
            text: 'Ali measures his bean plant every day, and writes the results in a table.',
            ask: 'Predict: how tall will the plant be on Day 4?', answer: 10, unit: 'cm',
            wrong: { 8: 'That is Day 3. The plant keeps growing. How much does it grow each day?', 9: 'Look at how much it grows from one day to the next. Is it 1 cm?', 12: 'Look at how much it grows from one day to the next. Is it 4 cm?' },
            hint: 'How much taller is the plant each day?',
            why: 'The plant grows 2 cm every day: 4, 6, 8. So Ali predicts 10 cm on Day 4. He can measure on Day 4 to check.' },
          { type: 'choice', text: 'Ravi drops the flat sheet and the paper ball just once. They land at the same time. He decides that they always land together.',
            ask: 'What should Ravi do?', options: ['Try it a few more times', 'Decide from that one try', 'Write it down and stop'], answer: 0,
            wrong: { 1: 'One try can go wrong. Maybe he let go of one a little late. How can he be more sure?', 2: 'Writing it down is good, but one try can go wrong. How can he be more sure?' },
            hint: 'Can one try go wrong? How could he check?',
            why: 'One try can go wrong, for example if he lets go of one a little late. Trying a few more times makes the result more sure.' },
          { type: 'write', fig: pic('sks-towels', 'One wet towel hangs on a line in the sun, dripping. Another wet towel is folded in a bag.'),
            text: 'Mei hangs one wet towel in the sun. She folds another wet towel into a bag.',
            ask: 'Make a prediction. Which towel will dry first?',
            starter: 'I predict that', min: 4, need: [['towel', 'sun', 'bag']],
            short: 'Say which towel will dry first.',
            example: 'I predict that the towel in the sun will dry first.',
            hint: 'Say what you think will happen, before you see the result.',
            why: 'A prediction says what you think will happen, before the test. Now Mei can test it.' },
          { type: 'choice', fig: pic('sks-towels-dry', 'The towel on the line in the sun is dry. The towel in the bag is still dripping.'),
            text: 'After two hours, Mei checks the towels. Ben had predicted, “The towel in the bag will dry first.”',
            ask: 'Was Ben’s prediction right?', options: ['No, the towel in the sun dried first', 'Yes, the towel in the bag dried first', 'We cannot tell from the towels'], answer: 0,
            wrong: { 1: 'Look at the towel in the bag. Is it dry?', 2: 'Mei can see and feel both towels. Look at each one. Which one is dry?' },
            hint: 'Look at each towel. Which one is dry?',
            why: 'The towel in the sun is dry, and the one in the bag is still wet. Ben’s prediction was not right.' },
        ],
        takeaways: ['To predict is to say what will happen, before the test.', 'After the test, check: was the prediction right or not right?', 'One try can go wrong. Try more than once before you decide.'],
        say: { prompt: 'In your own words: what do you do before a test, and after it?', ref: 'Before the test, I predict what will happen. After the test, I check the result and say if my prediction was right. I try more than once.' },
      },
      {
        id: 'fair', title: 'A fair test', mins: 6,
        goal: 'Plan a fair test: change one thing, keep the rest the same, and measure the result in a table.',
        screens: [
          { type: 'choice', fig: pic('sks-unfair', 'Ali stands on a stool and holds his ball up high. Mei holds her ball low down, near the floor.'),
            text: 'Ali and Mei want to find out which ball bounces highest. Ali drops his ball from high up. Mei drops hers from low down.',
            ask: 'Is this a good way to find out?', options: ['No, the heights are not the same', 'Yes, both of the balls bounce', 'Yes, they each have a ball'], answer: 0,
            wrong: { 1: 'Both balls bounce, yes. But look at where each child lets go. Is it the same?', 2: 'Each child has a ball, yes. But look at where each child lets go. Is it the same?' },
            hint: 'Look at where each child lets go of the ball.',
            why: 'Ali’s ball falls from higher up, so it may bounce higher anyway. To compare the balls, both must drop from the same height.' },
          { type: 'say', title: 'A fair test',
            text: [`In a ${term('fair test')}, you change only one thing. You keep everything else the same.`, `Then you ${term('measure')} the result, like how high each ball bounces.`] },
          { type: 'widget', text: 'Which ball bounces highest? Choose what to change and what to keep the same.',
            ask: 'Make the test fair. Drop the balls, then press Check.',
            widget: { type: 'sks-fair', answer: 'ball' },
            hint: 'You want to find out about the balls. What should be different? What should not?',
            why: 'Only the ball changed. The height and the floor stayed the same, so the difference in the bounce comes from the ball. The rubber ball bounced highest.' },
          { type: 'multi', text: 'Mei is testing which ball bounces highest.',
            ask: 'What must she keep the same?', options: ['The height she drops it from', 'The floor it lands on', 'The kind of ball'], answers: [0, 1],
            hint: 'Which one is she finding out about? Keep the others the same.',
            why: 'She keeps the height and the floor the same. Only the kind of ball changes, because that is what she is finding out about.' },
          { type: 'choice', fig: { type: 'sks-fair', static: true, lanes: [{ ball: 'rubber', h: 100, floor: 'tiles' }, { ball: 'tennis', h: 100, floor: 'carpet' }] },
            text: 'Ben drops a rubber ball onto tiles and a tennis ball onto carpet. The rubber ball bounces higher.',
            ask: 'Can Ben say the rubber ball is bouncier?', options: ['No, the floors were not the same', 'Yes, it bounced much higher', 'Yes, he dropped them both'], answer: 0,
            wrong: { 1: 'It did bounce higher. But look at the floors. Could the floor make a difference?', 2: 'He did drop both, from the same height. But look at the floors. Are they the same?' },
            hint: 'Look at what each ball landed on.',
            why: 'Ben changed two things: the ball and the floor. The carpet may have stopped the tennis ball bouncing, so he cannot tell which change made the difference.' },
          { type: 'choice', text: 'Siti watches the balls bounce. She says, “The ping pong ball went quite high.”',
            ask: 'How can she make her result better?', options: ['Measure how high each ball bounces', 'Watch each ball more closely', 'Ask a friend to watch it too'], answer: 0,
            wrong: { 1: 'Watching is a start, but “quite high” could mean many things. How can she tell exactly how high?', 2: 'A friend can only watch too. How can she tell exactly how high?' },
            hint: 'How could she get a number for each bounce?',
            why: 'Measuring gives a number for each ball, like 70 cm. Numbers are easy to compare, and others can check them.' },
          { type: 'fill', fig: { type: 'sks-fair', static: true, hideNums: true, set: FAIR_SET },
            text: 'Here is Siti’s fair test. Each line shows how high a ball bounced. Read it on the scale.',
            ask: 'Fill in her results table.',
            template: '<table class="sks-tb"><thead><tr><th>Ball</th><th>Bounce</th></tr></thead><tbody><tr><th>tennis ball</th><td>{0}</td></tr><tr><th>rubber ball</th><td>{1}</td></tr><tr><th>ping pong ball</th><td>{2}</td></tr></tbody></table>',
            bank: ['50 cm', '70 cm', '80 cm', '100 cm'], answers: ['50 cm', '80 cm', '70 cm'],
            wrong: { '100 cm': '100 cm is the height Siti dropped the balls from. How high did each one bounce back up?' },
            hint: 'Find the line by each ball. Read across to the scale.',
            why: 'The tennis ball bounced 50 cm, the rubber ball 80 cm and the ping pong ball 70 cm.' },
          { type: 'choice', fig: THREE_TRIES,
            text: 'Siti dropped each ball three times, and wrote every result in her table.',
            ask: 'Which ball bounced highest in every try?', options: ['The rubber ball', 'The ping pong ball', 'The tennis ball'], answer: 0,
            wrong: { 1: 'Read the row for the ping pong ball, then the row for the rubber ball. Which numbers are bigger?', 2: 'The tennis ball has the smallest numbers. Which row has the biggest numbers?' },
            hint: 'Read down each try, one at a time. Which ball has the biggest number?',
            why: 'The rubber ball bounced highest in all three tries: 80, 70 and 80 cm. Three tries agree, so Siti can trust her result.' },
          { type: 'sort', text: 'Ravi wants to find out which paper towel soaks up the most water.',
            ask: 'Change it, or keep it the same?', bins: ['Change', 'Keep the same'],
            items: [['the kind of towel', 0], ['how much water', 1], ['the towel size', 1], ['the time it soaks', 1], ['the cup', 1]],
            hint: 'What is Ravi finding out about? Only that one thing changes.',
            why: 'Ravi changes only the kind of paper towel. He keeps the water, the size, the time and the cup the same, so the test is fair.' },
        ],
        takeaways: ['In a fair test, change only one thing and keep everything else the same.', 'Measure the result, and write it in a table.', 'Read the table to compare. Test more than once, so you can trust the result.'],
        say: { prompt: 'In your own words: how do you make a test fair?', ref: 'I change only one thing, like the ball. I keep everything else the same, like the height and the floor. Then I measure the result.' },
      },
    ],
    keyIdeas: [
      { id: 'observe', text: 'To <b>observe</b>, use your senses: look, listen, touch and smell. A <b>hand lens</b> makes small things look bigger.', say: 'How do you observe something closely?' },
      { id: 'guess', text: 'An <b>observation</b> is what you notice: the ground is wet. To <b>infer</b> is to make a guess from it: it rained in the night.', say: 'Is “it rained” an observation or a guess? How do you know?',
        fig: pic('sks-wet', 'Wet ground with puddles, and drops falling from a tree') },
      { id: 'compare', text: 'To <b>compare</b>, find how things are alike and different. <b>Measure</b> to be sure: a ruler shows longer, a balance shows heavier.', say: 'How can you be sure which pencil is longer?' },
      { id: 'classify', text: 'To <b>classify</b>, sort things by a rule you can test. Each thing goes in one group only. “Is it pretty?” is not a rule you can test.', say: 'What makes a good rule for sorting?' },
      { id: 'predict', text: '<b>Predict</b> before you test: say what you think will happen. After the test, check if your prediction was right.', say: 'What do you do before a test, and after it?' },
      { id: 'fair', text: 'In a <b>fair test</b>, change only one thing and keep everything else the same. Then measure the result.', say: 'How do you make a test fair?',
        fig: { type: 'sks-fair', static: true, set: FAIR_SET } },
      { id: 'table', text: 'Write your results in a <b>table</b>, then read it to compare. Test more than once, so you can trust the result.', say: 'Why should you test more than once?' },
    ],
    glossary: [
      { term: 'observe', def: 'To use your senses to find out about something: look, listen, touch and smell.' },
      { term: 'infer', def: 'To make a guess from what you observe. The ground is wet, so you infer that it rained.' },
      { term: 'compare', def: 'To find how things are alike and how they are different.' },
      { term: 'classify', def: 'To sort things into groups by a rule you can test. Each thing goes in one group only.' },
      { term: 'predict', def: 'To say what you think will happen, before you test it.' },
      { term: 'fair test', def: 'A test where you change only one thing and keep everything else the same.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'observe', ask: 'Which of these is an observation?', options: ['The leaf has holes in it', 'A caterpillar ate the leaf', 'The leaf was eaten last night'], answer: 0,
        why: 'You can see the holes in the leaf. Who made them, and when, are guesses.' },
      { type: 'choice', lesson: 'observe', ask: 'What does a hand lens help you do?', options: ['See small things bigger', 'See things far away', 'See things in the dark'], answer: 0,
        why: 'A hand lens makes small things look bigger, so you can observe tiny details.' },
      { type: 'choice', lesson: 'classify', ask: 'Which rule can you test, to sort toys into two groups?', options: ['Does it have wheels?', 'Is it pretty?', 'Is it the best one?'], answer: 0,
        why: 'You can check if a toy has wheels, and everyone agrees. Pretty and best are what people think.' },
      { type: 'choice', lesson: 'classify', text: 'Two pencils look about the same length.', ask: 'How can you find out which one is longer?', options: ['Measure both with a ruler', 'Look at them from far away', 'Choose the one you like'], answer: 0,
        why: 'Measuring tells you for sure. Looking can trick you.' },
      { type: 'choice', lesson: 'predict', ask: 'When should you make a prediction?', options: ['Before you test', 'After you test', 'While you test'], answer: 0, cols: true,
        why: 'A prediction says what you think will happen, so you make it before the test. Then you check.' },
      { type: 'choice', lesson: 'predict', text: 'Mei predicted that the ice in the shade would melt first. The ice in the sun melted first.', ask: 'What should Mei say?', options: ['My prediction was not right', 'My prediction was right', 'The test did not work'], answer: 0,
        why: 'Her prediction did not match the result, so it was not right. The test still worked.' },
      { type: 'choice', lesson: 'fair', text: 'Ravi wants to find out which ball bounces highest.', ask: 'What should he change?', options: ['Only the kind of ball', 'The ball and the floor', 'The ball and the height'], answer: 0,
        why: 'In a fair test, only one thing changes. Ravi changes the ball, and keeps the height and the floor the same.' },
      { type: 'choice', lesson: 'fair', fig: SITI, text: 'Siti dropped three balls from the same height onto the same floor.', ask: 'Which ball bounced highest?', options: ['The rubber ball', 'The ping pong ball', 'The tennis ball'], answer: 0,
        why: 'The rubber ball bounced 80 cm. That is the biggest number in the table.' },
    ],
    explain: [
      { q: 'Ben dropped a rubber ball onto tiles and a tennis ball onto carpet. The rubber ball bounced higher. Is his test fair? Tell me why.',
        points: ['No, the test is not fair.', 'He changed two things: the ball and the floor.', 'He cannot tell if the ball or the floor made the difference. Only the ball should change.'],
        model: 'The test is not fair. Ben changed two things, the ball and the floor. The carpet may have stopped the tennis ball bouncing, so he cannot tell which change made the difference. He should drop both balls onto the same floor, from the same height.' },
      { q: 'Mei writes, “Observation: it rained last night.” She was asleep, so she did not see it rain. Is it an observation? Tell me why.',
        points: ['No, it is not an observation.', 'She did not see, hear or feel it rain.', 'It is a guess from what she observed, like the wet ground.'],
        model: 'It is not an observation. Mei did not see or hear the rain. It is a guess from what she observed, like the wet ground and the puddles. Her observation is that the ground is wet.' },
    ],
    simulate: [
      { title: 'Bounce test', intro: 'Choose what changes and what stays the same. Then drop the balls and read the table.',
        widget: { type: 'sks-fair' },
        prompts: ['Change only the ball. Which ball bounces highest?', 'Now change the floor too. Can you still tell which ball is best?', 'Keep the ball the same and change the floor. What does that find out?'] },
      { title: 'Predict, then test', intro: 'Say what you think will happen. Then test it, and check if you were right.',
        screens: [
          { type: 'widget', ask: 'Which ice cube melts first?', widget: { type: 'sks-try', test: 'ice' },
            hint: 'Read your prediction, then the result. Do they match?', why: 'The ice in the sun melted first.' },
          { type: 'widget', ask: 'Which lands first?', widget: { type: 'sks-try', test: 'paper' },
            hint: 'Read your prediction, then the result. Do they match?', why: 'The paper ball landed first. The flat sheet floated down slowly.' },
          { type: 'widget', ask: 'Which towel dries first?', widget: { type: 'sks-try', test: 'towel' },
            hint: 'Read your prediction, then the result. Do they match?', why: 'The towel in the sun dried first. The towel in the bag stayed wet.' },
        ] },
      { title: 'Observation or guess?', intro: 'Read each one. Is it something you notice, or a guess about why?',
        screens: [
          { type: 'choice', text: 'The dog is wagging its tail.', ask: 'Is this an observation or a guess?', options: OG, answer: 0, cols: true,
            hint: 'Could you see it?', why: 'You can see the tail wagging. It is an observation.' },
          { type: 'choice', text: 'The dog is happy to see me.', ask: 'Is this an observation or a guess?', options: OG, answer: 1, cols: true,
            hint: 'Can you see happy?', why: 'You cannot see happy. It is a guess from the wagging tail.' },
          { type: 'choice', text: 'The leaves of the plant are yellow.', ask: 'Is this an observation or a guess?', options: OG, answer: 0, cols: true,
            hint: 'Could you see it?', why: 'You can see the yellow leaves. It is an observation.' },
          { type: 'choice', text: 'The plant needs more water.', ask: 'Is this an observation or a guess?', options: OG, answer: 1, cols: true,
            hint: 'Is this something you see, or a reason you think of?', why: 'It is a guess about why the leaves are yellow. You would need to test it.' },
          { type: 'choice', text: 'The bread has green spots on it.', ask: 'Is this an observation or a guess?', options: OG, answer: 0, cols: true,
            hint: 'Could you see it?', why: 'You can see the green spots. It is an observation.' },
          { type: 'choice', text: 'Someone left the bread out for a long time.', ask: 'Is this an observation or a guess?', options: OG, answer: 1, cols: true,
            hint: 'Did you see someone leave it out?', why: 'Nobody saw it happen. It is a guess from the green spots.' },
        ] },
    ],
  });
})();
