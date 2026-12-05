/* NasLearn · Science · Materials (Primary 3, Diversity)
   An object is made of a material (a spoon can be metal, plastic or wood);
   the common materials (wood, metal, plastic, glass, ceramic, fabric, rubber,
   paper); properties, each defined where first used: flexible, waterproof,
   strength, transparent, hard, floats or sinks; testing materials and keeping
   a test fair; choosing a material for a job because of its properties.
   Misconceptions met head on: naming the object as the material, heavy things
   always sink, every plastic thing is flexible, shiny paper is waterproof,
   every metal thing is strong.
   Translucent and opaque are left out (they come with Light, later); "light
   cannot pass through" is said in plain words instead.
   Topic-local, all prefixed mat:
     mat-test  tap a thing to test it: drop it in water (floats or sinks) or
               bend it (bends or snaps), with a line of words for each test.
               Marked with all: true (test every one).
     mat-try   tap a material to make a raincoat or a window from it, and see
               what happens. Marked with answer: '<material>'. static + show
               draws one result as a picture.
   and drawn scenes (mat-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-materials', `
.mat{display:grid;gap:10px;justify-items:center;width:100%}
.mat-stage{display:block;width:100%;max-width:360px;margin:0 auto}
.mat-say{font:700 18px/1.4 var(--text);text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.mat-grid{display:grid;gap:8px;width:100%;max-width:420px}
.mat-ob{appearance:none;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 4px 7px;min-height:46px;border-radius:12px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 15.5px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;text-align:center}
.mat-ob .mat-ic{width:58px;height:34px;max-width:none;margin:0}
.mat-ob .mat-res{font-weight:400;font-size:14.5px;color:var(--ink3);min-height:1.25em}
.mat-ob.done .mat-res{color:var(--subj);font-weight:700}
.mat-ob.cur{border-color:var(--subj);background:var(--soft)}
.mat-row{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.mat-m{appearance:none;min-height:48px;padding:0 4px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.mat-m:active,.mat-ob:active{transform:translateY(2px)}
.mat-m[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.mat-tr.right .mat-m[aria-pressed=true]{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.mat-tr.wrong .mat-m[aria-pressed=true]{border-color:var(--shu);box-shadow:none}
.mat.lock .mat-grid,.mat.lock .mat-row{pointer-events:none}
.mat-mv{transition:transform .5s cubic-bezier(.3,1.3,.5,1) .1s}
.mat-mv.sink{transition:transform 1s cubic-bezier(.45,0,.6,1) .1s}
.mat-bd.pop{animation:matPop .35s cubic-bezier(.3,1.4,.5,1);transform-box:fill-box;transform-origin:center}
@keyframes matPop{from{transform:scale(.93)}}
.mat-st-o{fill:none;stroke:var(--ink2);stroke-linejoin:round}
.mat-st-i{fill:none;stroke-linejoin:round}
.mat-st-i.k{stroke:var(--kin)}
.mat-st-i.d{stroke:var(--subj)}
.mat-st-i.s{stroke:var(--shu)}
.mat-st-i.p{stroke:var(--paper)}
.mat-st-i.g{stroke:var(--bg2)}
.pic-svg .mat-water{fill:color-mix(in srgb,var(--malay) 26%,transparent)}
.pic-svg .mat-wave,.pic-svg .mat-rain{fill:none;stroke:color-mix(in srgb,var(--malay) 70%,var(--ink2));stroke-width:2;stroke-linecap:round}
.pic-svg .mat-drop{fill:color-mix(in srgb,var(--malay) 40%,var(--paper));stroke:color-mix(in srgb,var(--malay) 70%,var(--ink2));stroke-width:1.4}
.pic-svg .mat-beam{fill:var(--kin);opacity:.32}
.pic-svg .mat-glint{fill:none;stroke:var(--paper);stroke-width:3;stroke-linecap:round}
.pic-svg .mat-dark{fill:light-dark(color-mix(in srgb,var(--ink) 22%,transparent),color-mix(in srgb,var(--bg) 62%,transparent))}
.pic-svg .mat-cut{fill:none;stroke:light-dark(var(--ink2),var(--bg));stroke-width:2.6;stroke-linecap:round}
@media (prefers-reduced-motion:reduce){.mat-mv,.mat-mv.sink{transition:none}.mat-bd.pop{animation:none}}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const TX = 'style="font:700 15px var(--text);fill:var(--ink);text-anchor:middle"';
  const label = (x, y, s) => `<text x="${x}" y="${y}" ${TX}>${s}</text>`;
  const NOSTROKE = new Set(['kin', 'soft', 'shu', 'dot']);
  /** A filled shape with an ink outline, whatever its class. */
  const solid = (cls, d, extra) => `<path class="${cls}" d="${d}"${extra || ''}/>${NOSTROKE.has(cls) ? `<path class="ink" d="${d}"${extra || ''}/>` : ''}`;
  const rectD = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  /** A water drop centred near (x, y). */
  const drop = (x, y, k) => { k = k || 1; return `<path class="mat-drop" d="M${x} ${y - 6 * k}q${4.5 * k} ${6 * k} 0 ${10 * k}q${-4.5 * k} ${-4 * k} 0 ${-10 * k}z"/>`; };
  /** A thick band along a path: an ink edge with a coloured core (style is a CSS colour token). */
  const band = (d, colour, t) => `<path d="${d}" style="fill:none;stroke:var(--ink2);stroke-width:${t + 4};stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:${colour};stroke-width:${t};stroke-linecap:round"/>`;
  const coin = (x, y) => solid('kin', `M${x - 10} ${y}a10 4 0 1 0 20 0a10 4 0 1 0 -20 0z`);

  /* an upright spoon, its handle end on the ground at x */
  const SPOON_BOWL = 'M0 -118c11 0 17 12 17 26s-7 24-17 24-17-10-17-24 6-26 17-26z';
  const SPOON_HANDLE = 'M-3.5 -70L-6 -9q6 9 12 0L3.5 -70z';
  const spoon = (x, kind) => {
    const cls = { metal: 'soft', plastic: 'dye', wood: 'kin' }[kind];
    const extra = kind === 'metal' ? '<path class="mat-glint" d="M-9 -104q3-7 9-8"/>' : kind === 'wood' ? '<path class="ink" d="M-6 -102q5 10 0 22M5 -100q-3 8 0 16" opacity=".45"/>' : '';
    return `<g transform="translate(${x} 158)">${solid(cls, SPOON_HANDLE)}${solid(cls, SPOON_BOWL)}${extra}</g>`;
  };

  /* blocks for strips to rest on */
  const BLOCKS = [24, 126, 174, 276].map((x) => `<rect class="fill" x="${x}" y="112" width="40" height="48" rx="3"/>`).join('');

  /* the cups used in the water tests: glass cups, some with water inside */
  const cupD = (x, w) => `M${x - w / 2} 96h${w}l-6 62h${-(w - 12)}z`;
  const cup = (x, w, wet) => `<path class="paper" d="${cupD(x, w)}"/>${wet ? `<path class="mat-water" d="M${x - w / 2 + 3.6} 128h${w - 7.2}l-3 30h${-(w - 13.2)}z"/>` : ''}<path class="ink" d="${cupD(x, w)}"/>`;
  const dropper = (x) => `<rect class="paper" x="${x - 4}" y="34" width="8" height="30" rx="2"/><path class="shu" d="M${x - 7} 36a7 9 0 0 1 14 0z"/>${drop(x, 78, 0.9)}`;

  /* ---------- scenes ---------- */
  S.scene('mat-spoons', `${G}${spoon(95, 'metal')}${spoon(170, 'plastic')}${spoon(245, 'wood')}`);
  S.scene('mat-spoons-l', `${G}${spoon(95, 'metal')}${spoon(170, 'plastic')}${spoon(245, 'wood')}${label(95, 26, 'metal')}${label(170, 26, 'plastic')}${label(245, 26, 'wood')}`);
  S.scene('mat-spoon', `${G}${spoon(170, 'plastic')}`);
  S.scene('mat-clay', `${G}${solid('fill', 'M28 158c-4-22 10-38 32-38s36 14 32 38z')}<path class="ink" d="M44 140q8-6 16-2M62 132q8-4 14 2" opacity=".5"/>
    <path class="ink" d="M114 128h56M160 120l10 8-10 8"/>
    <path class="shu" d="M142 76c10 10 14 20 10 28-2 6-6 8-10 8s-8-2-10-8c-3-8 2-16 10-28z"/><path class="kin" d="M142 92c5 6 7 11 5 15-1 3-3 4-5 4s-4-1-5-4c-2-4 1-9 5-15z"/>
    <path d="M298 88q26 0 26 22t-26 22" style="fill:none;stroke:var(--ink2);stroke-width:10;stroke-linecap:round"/><path d="M298 88q26 0 26 22t-26 22" style="fill:none;stroke:var(--paper);stroke-width:5;stroke-linecap:round"/>
    <path class="paper" d="M226 70h72v72q0 16-16 16h-40q-16 0-16-16z"/><rect class="dye" x="226" y="94" width="72" height="12"/><path class="ink" d="M226 70h72v72q0 16-16 16h-40q-16 0-16-16z"/>
    ${label(60, 104, 'soft clay')}${label(142, 62, 'baked')}${label(262, 56, 'ceramic')}`);
  S.scene('mat-scissors', `${solid('soft', 'M156 92L304 110L302 102L162 80Z')}${solid('soft', 'M156 80L304 62L302 70L162 92Z')}
    <path class="dye" d="M170 82L122 58L116 70L164 92Z"/><path class="dye" d="M170 90L122 114L116 102L164 80Z"/>
    <path class="dye" d="M74 56a26 17 0 1 0 52 0a26 17 0 1 0 -52 0zM85 56a15 8 0 1 0 30 0a15 8 0 1 0 -30 0z" style="fill-rule:evenodd"/>
    <path class="dye" d="M74 116a26 17 0 1 0 52 0a26 17 0 1 0 -52 0zM85 116a15 8 0 1 0 30 0a15 8 0 1 0 -30 0z" style="fill-rule:evenodd"/>
    <circle class="paper" cx="166" cy="86" r="6"/><circle class="dot" cx="166" cy="86" r="2"/>`);
  S.scene('mat-chair', `${G}${solid('soft', rectD(142, 104, 7, 56))}${solid('soft', rectD(204, 104, 7, 56))}${solid('soft', rectD(148, 66, 6, 40))}${solid('soft', rectD(200, 66, 6, 40))}
    <rect class="dye" x="130" y="28" width="94" height="42" rx="9"/>${solid('soft', 'M126 112L117 160h8l9-48z')}${solid('soft', 'M228 112L237 160h-8l-9-48z')}
    <path class="dye" d="M114 102h126l-8 13h-110z"/>`);
  S.scene('mat-drip', `${drop(86, 40)}${drop(104, 56)}${drop(92, 70, 0.8)}${drop(236, 40)}${drop(254, 56)}${drop(242, 70, 0.8)}
    ${cup(95, 70, true)}${solid('fill', 'M51 92q44 30 88 0l-4 8q-40 26 -80 0z')}${drop(95, 120, 0.9)}
    ${cup(245, 70, false)}<path class="dye" d="M201 89h88v6h-88z"/><path class="mat-water" d="M219 89q26 -9 52 0z"/>
    ${label(95, 22, 'fabric')}${label(245, 22, 'plastic')}`);
  S.scene('mat-bridge', `${G}${BLOCKS}
    ${band('M64 112Q80 116 88 138', 'var(--paper)', 3)}${band('M126 112Q110 116 102 138', 'var(--paper)', 3)}${coin(88, 155)}${coin(106, 157)}
    ${solid('kin', rectD(208, 100, 74, 12))}${[0, 1, 2, 3, 4, 5].map((k) => coin(245, 95 - 6 * k)).join('')}
    ${label(95, 40, 'paper')}${label(245, 40, 'wood')}`);
  const torch = (y) => `<rect class="fill" x="16" y="${y - 9}" width="40" height="18" rx="4"/><path class="paper" d="M56 ${y - 9}l12 -6v30l-12 -6z"/><circle class="dot" cx="34" cy="${y}" r="2.5"/>`;
  S.scene('mat-torch', `<rect class="fill" x="300" y="6" width="16" height="160" rx="2"/>
    ${torch(50)}<path class="mat-beam" d="M68 35V65L150 74V26z"/><path class="mat-beam" d="M158 26V74L300 84V16z"/><ellipse class="kin" cx="300" cy="50" rx="6" ry="30"/>
    <rect class="paper" x="150" y="20" width="8" height="60" opacity=".85"/><path class="ink" d="M151 30l6 -6M151 46l6 -6" opacity=".5"/>
    ${torch(126)}<path class="mat-beam" d="M68 111V141L150 150V102z"/>${solid('kin', rectD(150, 96, 12, 60))}<path class="ink" d="M154 104q4 12 0 24t0 22" opacity=".5"/>
    ${label(154, 15, 'glass')}${label(156, 170, 'wood')}`);
  S.scene('mat-scratch', `<g transform="translate(36 30) rotate(38)">${solid('soft', 'M-24 -2.5h38l8 2.5-8 2.5h-38zM-29 -7h5v14h-5z')}</g>
    ${solid('kin', rectD(45, 72, 70, 70))}<path class="ink" d="M53 96q20-8 40-4M55 120q22-6 46-2" opacity=".35"/><path class="mat-cut" d="M58 84l38 18M60 104l34 16M70 124l30 12"/>
    <rect class="dye" x="135" y="72" width="70" height="70"/><path d="M146 86l40 16M150 108l38 14M158 126l30 10" style="fill:none;stroke:var(--paper);stroke-width:2.6;stroke-linecap:round"/>
    <rect class="paper" x="225" y="72" width="70" height="70"/><path class="ink" d="M260 86l14 21-14 21-14-21z" opacity=".55"/>
    ${label(80, 164, 'wood')}${label(170, 164, 'plastic')}${label(260, 164, 'ceramic')}`);
  S.scene('mat-unfair', `${G}${BLOCKS}
    ${solid('kin', rectD(58, 96, 74, 16))}${[0, 1, 2, 3].map((k) => coin(95, 91 - 6 * k)).join('')}
    ${band('M210 109Q245 118 280 109', 'var(--subj)', 3)}${coin(238, 108)}${coin(252, 108)}
    ${label(95, 40, 'thick wood')}${label(245, 40, 'thin plastic')}`);
  S.scene('mat-fair', `${dropper(70)}${dropper(170)}${dropper(270)}
    ${cup(70, 56, false)}${cup(170, 56, false)}${cup(270, 56, false)}
    ${solid('fill', rectD(36, 89, 68, 6))}<path class="paper" d="M136 89h68v6h-68z"/><path class="dye" d="M236 89h68v6h-68z"/>
    ${label(70, 22, 'fabric')}${label(170, 22, 'paper')}${label(270, 22, 'plastic')}`);
  S.scene('mat-shiny', `<path class="paper" d="M50 120L196 90L294 124L148 156Z"/>
    <path class="mat-glint" d="M92 120l40 -8M176 112l46 -6M140 140l40 -8" style="stroke:var(--kin);stroke-width:2.4"/>
    <path class="kin" d="M110 106l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM236 120l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/>
    ${drop(170, 120)}${drop(196, 128, 0.8)}${drop(158, 134, 0.7)}
    <rect class="paper" x="176" y="14" width="10" height="56" rx="2"/><path class="shu" d="M172 18a9 11 0 0 1 18 0z"/>${drop(181, 86, 0.9)}`);
  S.scene('mat-foil', `${solid('soft', 'M52 66l64-8 10 30-8 12 10 14-6 20-66 8z')}<path class="ink" d="M64 80l22 12M70 112l30-10M92 70l6 24" opacity=".5"/>
    ${solid('soft', 'M140 58l72 10-4 74-62-4 8-18-8-14 10-12z')}<path class="ink" d="M164 72l20 30M156 120l34-6M196 80l-8 20" opacity=".5"/>
    ${solid('soft', 'M256 108c8-14 30-14 38 0 8 12 0 34-18 36-20 2-30-20-20-36z')}<path class="ink" d="M264 116l14 6 8-10M270 134l10-8 8 10" opacity=".55"/>
    <path class="ink" d="M124 92l14 -6M126 108l14 4" opacity=".7"/><path class="mat-glint" d="M62 74l14 -2M152 66l16 3M266 110l8 -4"/>`);
  S.scene('mat-pot', `<rect class="fill" x="70" y="132" width="200" height="28" rx="3"/><circle class="dot" cx="92" cy="146" r="4"/><circle class="dot" cx="248" cy="146" r="4"/>${G}
    <path class="shu" d="M138 132c-4-8 0-14 6-18 0 6 3 9 6 9-2-6 2-12 6-16 2 8 8 12 8 18 3-4 3-8 2-12 6 4 10 12 6 19z"/><path class="shu" d="M178 132c-4-8 0-14 6-18 0 6 3 9 6 9-2-6 2-12 6-16 2 8 8 12 8 18z"/>
    <path class="ink" d="M100 76h-20M240 76h20" style="stroke-width:6"/>
    ${solid('soft', 'M106 72h128v40q0 14-14 14h-100q-14 0-14-14z')}${solid('soft', 'M98 62h144v10h-144z')}<path class="mat-glint" d="M120 84v24"/>
    <path class="ink" d="M146 50q-6-10 0-20t0-20M172 48q-6-10 0-20t0-20M198 50q-6-10 0-20" opacity=".45"/>`);
  S.scene('mat-balls', `${G}<path class="ink" d="M40 30Q62 70 80 126M100 126Q118 70 142 44" style="stroke-dasharray:4 7" opacity=".6"/>
    <ellipse class="shu" cx="90" cy="146" rx="21" ry="14"/><ellipse class="ink" cx="90" cy="146" rx="21" ry="14"/><path class="ink" d="M64 158h-12M116 158h12" opacity=".6"/>
    ${solid('paper', 'M226 160c-6-20 6-34 22-36l6 14-8 10 10 12z')}${solid('paper', 'M262 124c16 2 26 18 20 36h-26l8-12-10-10z')}
    <path class="ink" d="M206 150l-8-4M210 158l-10 0M296 148l8-5M300 157l10 1" opacity=".7"/><path class="paper" d="M196 156l6-6 4 8zM304 156l8-4 0 6z"/>
    ${label(90, 22, 'rubber')}${label(254, 22, 'glass')}`);
  S.scene('mat-boat', `<rect class="mat-water" x="10" y="112" width="320" height="58" rx="4"/><path class="mat-wave" d="M20 116q12-6 24 0t24 0 24 0 24 0M220 116q12-6 24 0t24 0 24 0 24 0"/>
    <path class="dye" d="M108 110h124l-20 26h-84z"/><path class="ink" d="M170 110V36"/><path class="paper" d="M174 40l48 62h-48z"/><path class="kin" d="M170 36l-22 7 22 7z"/>`);
  S.scene('mat-boots', `${G}<ellipse class="mat-water" cx="96" cy="161" rx="40" ry="5"/><ellipse class="mat-water" cx="250" cy="161" rx="34" ry="4"/>
    <path class="dye" d="M40 160l4-10 4 10M60 160l3-8 3 8M290 160l4-10 4 10M310 160l3-8 3 8"/>
    ${S.PERSON(170, 160, 1.15, { run: true })}
    <g transform="translate(170 160) scale(1.15)"><rect class="dye" x="-28" y="-9" width="14" height="9" rx="3" transform="rotate(38 -21 -4)"/><rect class="dye" x="13" y="-5" width="15" height="9" rx="3"/></g>
    <path class="mat-rain" d="M206 152l8 -6M212 158l10 -2M128 150l-8 -6" />`);

  /* ---------- mat-test: tap a thing to test it ----------
     Things are drawn round 0,0 inside 64 by 40; h is half their height; k scales them in the tank. */
  const SPOON_SIDE = 'M-17 -8.5C-11 -8.5 -6 -5 -5 -1.6L25 -3.4A3.4 3.4 0 0 1 25 3.4L-5 1.6C-6 5 -11 8.5 -17 8.5C-24 8.5 -29 4.5 -29 0C-29 -4.5 -24 -8.5 -17 -8.5Z';
  const CLIP = 'M-2 5V-6a2.5 2.5 0 0 1 5 0V8a4.5 4.5 0 0 1-9 0V-9a6.5 6.5 0 0 1 13 0V5';
  const OBJ = {
    block: { name: 'wooden block', float: true, h: 12, svg: `${solid('kin', rectD(-18, -12, 36, 24))}<path class="ink" d="M-12 -4q9 -5 20 0M-8 5q9 -5 20 0" opacity=".6"/>` },
    log: { name: 'big wooden log', float: true, h: 10, k: 1.45, note: 'even though it is heavy',
      svg: `${solid('kin', 'M-28 -10h52v20h-52q-4-10 0-20z')}<path class="ink" d="M-18 -4h18M-8 4h20" opacity=".5"/>${solid('kin', 'M18 0a6 10 0 1 0 12 0a6 10 0 1 0 -12 0z')}<ellipse class="ink" cx="24" cy="0" rx="2.4" ry="4.4"/>` },
    spoonS: { name: 'steel spoon', float: false, h: 8.5, svg: `${solid('soft', SPOON_SIDE)}<path class="mat-glint" d="M-23 -3q4 -4 9 -3" style="stroke-width:2"/>` },
    cap: { name: 'plastic bottle cap', float: true, h: 8, svg: `<rect class="dye" x="-12" y="-8" width="24" height="16" rx="3"/><path class="ink" d="M-7 -8v16M-2.5 -8v16M2.5 -8v16M7 -8v16" opacity=".45" style="stroke-width:1.5"/>` },
    marble: { name: 'glass marble', float: false, h: 10, svg: '<circle class="paper" cx="0" cy="0" r="10"/><path class="ink" d="M-5 4q4 -8 11 -3" style="stroke:var(--subj)"/><circle class="soft" cx="-3.5" cy="-4" r="2.4"/>' },
    clip: { name: 'steel paper clip', float: false, h: 7, k: 0.9, note: 'even though it is light', svg: `<path class="ink" d="${CLIP}" transform="rotate(90) scale(1.05) translate(-0.5 1.5)"/>` },
    tile: { name: 'ceramic tile', float: false, h: 12, svg: `<rect class="paper" x="-14" y="-12" width="28" height="24" rx="1.5"/><path class="ink" d="M0 -7l7 7-7 7-7-7z" opacity=".6"/>` },
    ruler: { name: 'plastic ruler', bend: 'bend', strip: { c: 'd', t: 12, L: 74 },
      svg: '<rect class="dye" x="-29" y="-6" width="58" height="12" rx="2"/><path class="ink" d="M-22 -6v4M-14 -6v6M-6 -6v4M2 -6v6M10 -6v4M18 -6v6" style="stroke-width:1.5"/>' },
    stick: { name: 'wooden ice cream stick', bend: 'snap', strip: { c: 'k', t: 11, L: 60 }, svg: solid('kin', 'M-23 -5h46a5 5 0 0 1 0 10h-46a5 5 0 0 1 0-10z') },
    eraser: { name: 'rubber eraser', bend: 'bend', strip: { c: 's', t: 20, L: 46 }, svg: solid('shu', 'M-16 -9h32a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-32a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3z') },
    paper: { name: 'paper strip', bend: 'bend', strip: { c: 'p', t: 9, L: 78, cap: 'butt' }, svg: `<path class="paper" d="${rectD(-28, -5, 56, 10)}"/>` },
    spoonP: { name: 'plastic spoon', bend: 'snap', strip: { c: 'd', t: 6, L: 52, head: true }, svg: solid('dye', SPOON_SIDE) },
    wire: { name: 'metal wire', bend: 'bend', strip: { c: 'g', t: 3.5, L: 74 }, svg: '<path class="ink" d="M-27 0h54" style="stroke-width:3.4"/>' },
  };

  /** A thing being bent, in the stage (x 0 to 240, y 26 to 106): straight, bent or snapped. */
  function stripSVG(o, state) {
    const s = o.strip, L = s.L, t = s.t, cx = 120, cy = 60, cap = s.cap || 'round';
    const bd = (d) => `<path class="mat-st-o" d="${d}" style="stroke-width:${t + 4.4};stroke-linecap:${cap}"/><path class="mat-st-i ${s.c}" d="${d}" style="stroke-width:${t};stroke-linecap:${cap}"/>`;
    let paths, P, dir;
    if (state === 'bend') { const ex = L * 0.9; paths = [`M${cx - ex} ${cy + 20}Q${cx} ${cy - 44} ${cx + ex} ${cy + 20}`]; P = [cx - ex, cy + 20]; dir = [ex, -64]; }
    else if (state === 'snap') { paths = [`M${cx - L} ${cy + 10}L${cx - 9} ${cy - 4}`, `M${cx + 9} ${cy - 4}L${cx + L} ${cy + 10}`]; P = [cx - L, cy + 10]; dir = [L - 9, -14]; }
    else { paths = [`M${cx - L} ${cy}H${cx + L}`]; P = [cx - L, cy]; dir = [1, 0]; }
    let out = paths.map(bd).join('');
    if (s.head) {
      const n = Math.hypot(dir[0], dir[1]), ux = dir[0] / n, uy = dir[1] / n, r = 14;
      const a = Math.atan2(uy, ux) * 180 / Math.PI;
      out += `<ellipse class="dye" cx="0" cy="0" rx="${r}" ry="9.5" transform="translate(${(P[0] - ux * (r - 3)).toFixed(1)} ${(P[1] - uy * (r - 3)).toFixed(1)}) rotate(${a.toFixed(0)})"/>`;
    }
    if (state === 'snap') out += `<path class="ink" d="M${cx} ${cy - 16}v-10M${cx - 9} ${cy - 13}l-7 -7M${cx + 9} ${cy - 13}l7 -7"/>`;
    return out;
  }

  const TANK = '<line class="ground" x1="14" y1="98" x2="226" y2="98"/>';
  const WATER = `<rect class="mat-water" x="31" y="36" width="178" height="59"/><path class="mat-wave" d="M31 36${'q11 -5 22 0'.repeat(8)}"/><path class="ink" d="M30 8V96H210V8"/>`;

  /* cfg: test 'water' | 'bend', items [keys of OBJ], words 1 (also says flexible or not flexible),
          all (marked: test every one), done (start with every one tested), alt. */
  S.widget('mat-test', (host, cfg, ctx) => {
    const water = cfg.test !== 'bend';
    const keys = (cfg.items || (water ? ['block', 'spoonS', 'cap', 'marble', 'log', 'clip'] : ['ruler', 'stick', 'eraser', 'paper', 'spoonP', 'wire'])).filter((k) => OBJ[k]);
    const res = keys.map(() => null);
    let locked = false, timer = 0;
    const cols = keys.length === 4 ? 2 : Math.min(3, keys.length);
    const idle = water ? 'Tap a thing to drop it in the water.' : 'Tap a thing to bend it.';
    const alt = cfg.alt || (water ? 'A tank of water' : 'Two hands ready to bend a thing');
    const w = el('div', 'mat mat-t');
    w.innerHTML = `<svg class="pic-svg mat-stage" viewBox="${water ? '0 0 240 104' : '0 26 240 80'}" role="img" aria-label="${esc(alt)}">${water ? `${TANK}<g class="mat-mv"></g>${WATER}` : '<g class="mat-bd"><path class="ink" d="M50 60H190" style="stroke-dasharray:6 8" opacity=".35"/></g>'}</svg>
      <div class="mat-say" aria-live="polite">${idle}</div>
      <div class="mat-grid" role="group" aria-label="Things to test" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${keys.map((k, i) => `<button type="button" class="mat-ob" data-i="${i}" aria-label="Test the ${esc(OBJ[k].name)}"><svg class="pic-svg mat-ic" viewBox="-32 -20 64 40" aria-hidden="true">${OBJ[k].svg}</svg><span>${esc(OBJ[k].name)}</span><span class="mat-res"></span></button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.mat-say'), btns = [...w.querySelectorAll('.mat-ob')];
    const mv = w.querySelector('.mat-mv'), bd = w.querySelector('.mat-bd');
    const result = (o) => (water ? (o.float ? 'floats' : 'sinks') : (o.bend === 'bend' ? 'bends' : 'snaps'));
    const line = (o) => {
      if (water) return o.float ? `The ${o.name} floats${o.note ? `, ${o.note}` : ''}.` : `The ${o.name} sinks to the bottom${o.note ? `, ${o.note}` : ''}.`;
      const base = o.bend === 'bend' ? `The ${o.name} bends. It does not break.` : `The ${o.name} snaps in two.`;
      return cfg.words ? `${base} It is ${o.bend === 'bend' ? '' : 'not '}flexible.` : base;
    };
    const paintBtn = (i) => {
      const b = btns[i], o = OBJ[keys[i]], r = res[i];
      b.classList.toggle('done', r != null);
      b.querySelector('.mat-res').textContent = r || '';
      b.setAttribute('aria-label', r ? `The ${o.name} ${r}. Tap to test it again.` : `Test the ${o.name}`);
    };
    function test(i, quick) {
      const o = OBJ[keys[i]];
      clearTimeout(timer);
      res[i] = result(o);
      btns.forEach((b, k) => b.classList.toggle('cur', k === i));
      paintBtn(i);
      const still = quick || S.reducedMotion();
      if (water) {
        const k = o.k || 1;
        const y = o.float ? 36 + 0.2 * o.h * k : 94 - o.h * k;
        mv.innerHTML = o.svg;
        mv.classList.toggle('sink', !o.float);
        const end = `translate(120px, ${y}px) scale(${k})`;
        mv.style.transition = 'none';
        if (still) mv.style.transform = end;
        else {
          mv.style.transform = `translate(120px, 2px) scale(${k})`;
          void getComputedStyle(mv).transform;
          mv.style.transition = '';
          mv.style.transform = end;
        }
      } else {
        const state = o.bend === 'bend' ? 'bend' : 'snap';
        bd.classList.remove('pop');
        if (still) bd.innerHTML = stripSVG(o, state);
        else {
          bd.innerHTML = stripSVG(o, 'straight');
          timer = setTimeout(() => { bd.innerHTML = stripSVG(o, state); void bd.getBoundingClientRect(); bd.classList.add('pop'); }, 260);
        }
      }
      say.textContent = line(o);
      svg.setAttribute('aria-label', say.textContent);
    }
    w.querySelector('.mat-grid').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]'); if (!b || locked) return;
      S.sfx('tap'); test(+b.dataset.i);
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    const all = () => res.every((r) => r != null);
    const testAll = () => { keys.forEach((k, i) => { res[i] = result(OBJ[k]); paintBtn(i); }); };
    if (cfg.done) { testAll(); test(0, true); }
    return {
      speak: () => say.textContent,
      ready: () => !cfg.all || all(),
      check: () => (!cfg.all || all() ? { ok: true } : { ok: false, msg: 'Test every one of them first.' }),
      retry() {},
      reveal() { testAll(); test(keys.length - 1, true); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() { clearTimeout(timer); },
    };
  });

  /* ---------- mat-try: make a thing from each material and see what happens ---------- */
  const RAIN = [[52, 24], [92, 48], [36, 82], [70, 112], [118, 20], [250, 24], [286, 50], [314, 86], [236, 98], [298, 124], [228, 40], [112, 70], [24, 136]];
  const rain = `<path class="mat-rain" d="${RAIN.map(([x, y]) => `M${x} ${y}l-4 11`).join('')}"/>`;
  const COAT = 'M-15 -47Q0 -52 15 -47L21 -9Q0 -5 -21 -9Z';
  const SLEEVES = 'M-12 -46L-27 -24L-20 -19L-8 -36ZM12 -46L27 -24L20 -19L8 -36Z';
  const HOOD = 'M-15.9 -56A17 17 0 1 1 15.9 -56L10.2 -54A13 13 0 1 0 -10.2 -54Z';
  const ON_BEN = (s) => `<g transform="translate(170 160) scale(1.45)">${s}</g>`;
  const WET = '<ellipse class="mat-water" cx="-7" cy="-37" rx="6" ry="4"/><ellipse class="mat-water" cx="8" cy="-25" rx="7" ry="5"/><ellipse class="mat-water" cx="-10" cy="-17" rx="6" ry="3.5"/>';
  const DRIPS = `${drop(-12, 0, 0.7)}${drop(5, 5, 0.7)}${drop(17, -2, 0.7)}`;
  const coat = (cls, extra) => ON_BEN(`${solid(cls, SLEEVES)}${solid(cls, COAT)}${solid(cls, HOOD)}${extra || ''}`);
  const BEN = `${G}${rain}${S.PERSON(170, 160, 1.45)}`;
  const PUDDLE = '<ellipse class="mat-water" cx="170" cy="161" rx="50" ry="5"/>';

  const WIN_OUT = '<rect class="soft" x="60" y="22" width="140" height="104"/><circle class="kin" cx="92" cy="52" r="13"/><rect class="fill" x="156" y="88" width="10" height="38"/><circle class="dye" cx="161" cy="78" r="24"/><line class="ground" x1="60" y1="124" x2="200" y2="124"/>';
  const WIN_FRAME = '<rect class="ink" x="60" y="22" width="140" height="104" style="stroke-width:5"/><rect class="fill" x="50" y="126" width="160" height="9" rx="2"/>';
  const BARS = '<path class="ink" d="M130 22v104M60 74h140" style="stroke-width:3"/>';
  const ROOM = `${G}${S.PERSON(276, 160, 1.05)}`;

  const JOBS = {
    raincoat: {
      alt: 'Ben standing in the rain',
      intro: 'Ben has no raincoat yet. Tap a material to make one.',
      mats: {
        plastic: { name: 'Plastic', say: 'The plastic raincoat keeps the rain out, and it bends when Ben moves. He stays dry.' },
        paper: { name: 'Paper', say: 'The paper raincoat soaks up the rain, and it tears. Ben gets wet.', no: 'The paper soaks up the rain and tears. Try a material that keeps the rain out.' },
        fabric: { name: 'Fabric', say: 'The rain soaks through the fabric. Ben gets wet.', no: 'The rain soaks through the fabric. Try a material that keeps the rain out.' },
        glass: { name: 'Glass', say: 'Glass keeps the rain out, but it cannot bend. Ben cannot move his arms, and it could break.', no: 'Glass keeps the rain out, but Ben cannot move in it. Which material keeps the rain out and bends too?' },
      },
      draw(m) {
        if (m === 'plastic') return `${BEN}${coat('dye', '<path class="mat-rain" d="M-21 -52l-5 -4M-16 -56l-2 -5M16 -56l2 -5M21 -52l5 -4"/>')}`;
        if (m === 'paper') return `${BEN}${PUDDLE}${coat('paper', `${WET}<path class="ink" d="M5 -45l-3 7 4 5-3 6 4 6"/>${DRIPS}`)}`;
        if (m === 'fabric') return `${BEN}${PUDDLE}${coat('fill', `${WET}${DRIPS}`)}`;
        if (m === 'glass') return `${BEN}${ON_BEN(`<rect class="paper" x="-31" y="-56" width="62" height="50" rx="5" opacity=".55"/><path class="mat-glint" d="M-25 -48l9 -6M-25 -38l14 -10"/><path class="ink" d="M10 -54l-5 9 5 6-4 8"/><path class="mat-rain" d="M-28 -60l-5 -4M28 -60l5 -4"/>`)}`;
        return `${BEN}${PUDDLE}${ON_BEN(`${WET}${DRIPS}`)}`;
      },
    },
    window: {
      alt: 'A window in the wall of Ben’s room',
      intro: 'The window is just a hole in the wall. Tap a material to fill it.',
      mats: {
        glass: { name: 'Glass', say: 'Light passes through the glass. Ben can see the garden, and the rain stays out.' },
        wood: { name: 'Wood', say: 'No light passes through the wood. The room is dark, and Ben cannot see out.', no: 'No light passes through the wood. Ben cannot see out. Try another material.' },
        paper: { name: 'Paper', say: 'Ben cannot see out through the paper. When it rains, the paper gets soggy and tears.', no: 'Ben cannot see out, and the rain spoils the paper. Try another material.' },
      },
      draw(m) {
        if (m === 'glass') return `${ROOM}${WIN_OUT}<path class="mat-glint" d="M70 64l22 -22M78 72l12 -12M146 116l22 -22"/>${BARS}${WIN_FRAME}<path class="ink" d="M206 40L246 150M206 72L232 150M206 104L218 150" style="stroke-dasharray:3 6" opacity=".5"/><ellipse class="kin" cx="236" cy="161" rx="32" ry="4" opacity=".45"/>`;
        if (m === 'wood') return `${ROOM}${solid('kin', rectD(60, 22, 140, 104))}<path class="ink" d="M68 40q30 -6 60 0t60 0M68 58q30 6 60 0t60 0M68 92q30 -6 60 0t60 0M68 110q30 6 60 0t60 0" opacity=".4"/>${BARS}${WIN_FRAME}<path class="mat-dark" d="M0 0h340v172h-340z"/>`;
        if (m === 'paper') return `${ROOM}${WIN_OUT}<rect class="paper" x="60" y="22" width="140" height="104" opacity=".93"/><circle class="kin" cx="92" cy="52" r="17" opacity=".22"/><ellipse class="mat-water" cx="104" cy="96" rx="20" ry="14"/><ellipse class="mat-water" cx="168" cy="48" rx="14" ry="10"/><path class="soft" d="M150 74l6 12-4 10 8 12-4 16h-12l2-16-6-12 4-10z"/><path class="ink" d="M150 74l6 12-4 10 8 12-4 16M146 124l2-16-6-12 4-10 4-12" style="stroke-width:1.6"/>${BARS}${WIN_FRAME}`;
        return `${ROOM}${WIN_OUT}${WIN_FRAME}`;
      },
    },
  };

  /* cfg: job 'raincoat' | 'window', mats [keys] (default all for that job), start (a material),
          answer (a material: marked, choose it and press Check), static + show (a picture of one result). */
  S.widget('mat-try', (host, cfg, ctx) => {
    const job = JOBS[cfg.job] || JOBS.raincoat;
    const keys = (cfg.mats || Object.keys(job.mats)).filter((k) => job.mats[k]);
    if (cfg.static) {
      const m = job.mats[cfg.show] ? cfg.show : keys[0];
      const box = el('div', 'mat');
      box.innerHTML = `<svg class="pic-svg mat-stage" viewBox="0 0 340 172" role="img" aria-label="${esc(job.mats[m].say)}">${job.draw(m)}</svg>`;
      host.appendChild(box);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const marked = !ctx.figure && !ctx.free && !cfg.free && cfg.answer != null;
    let sel = cfg.start ? keys.indexOf(cfg.start) : -1, locked = false;
    const w = el('div', 'mat mat-tr');
    w.innerHTML = `<svg class="pic-svg mat-stage" viewBox="0 0 340 172" role="img"></svg><div class="mat-say" aria-live="polite"></div>
      <div class="mat-row" role="group" aria-label="Materials to try" style="--n:${keys.length}">${keys.map((k, i) => `<button type="button" class="mat-m" data-i="${i}" aria-pressed="false">${esc(job.mats[k].name)}</button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.mat-say'), btns = [...w.querySelectorAll('.mat-m')];
    const paint = () => {
      const m = sel >= 0 ? keys[sel] : null;
      svg.innerHTML = job.draw(m);
      say.textContent = m ? job.mats[m].say : job.intro;
      svg.setAttribute('aria-label', `${job.alt}. ${say.textContent}`);
      btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel)));
    };
    w.querySelector('.mat-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]'); if (!b || locked) return;
      sel = +b.dataset.i; S.sfx('tap');
      w.classList.remove('right', 'wrong');
      paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    paint();
    return {
      speak: () => say.textContent,
      ready: () => !marked || sel >= 0,
      check() {
        if (!marked) return { ok: true };
        const ok = keys[sel] === cfg.answer;
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok: true } : { ok: false, msg: job.mats[keys[sel]].no || 'Try another material.' };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() { if (marked) { sel = keys.indexOf(cfg.answer); paint(); w.classList.remove('wrong'); w.classList.add('right'); } },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- figures and word lists used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const MATS = ['wood', 'wooden', 'metal', 'steel', 'iron', 'plastic', 'glass', 'ceramic', 'fabric', 'cloth', 'cotton', 'rubber', 'paper'];
  const SPOONS = 'Three spoons, side by side. One is grey and shiny, one is green, and one is light brown.';

  window.Studio.topic({
    id: 's-materials', subject: 'science', title: 'Materials',
    unit: 'Diversity',
    blurb: 'Find out what things are made of, and what each material is like. Test materials fairly, then choose the right material for a job and say why.',
    badge: { name: 'Material tester', glyph: 'fix' },
    lessons: [
      {
        id: 'objects', title: 'Objects and materials', mins: 5,
        goal: 'Tell an object from the material it is made of.',
        screens: [
          { type: 'choice', fig: pic('mat-spoons', SPOONS),
            text: 'Here are three spoons.',
            ask: 'What is different about them?', options: ['What they are made of', 'What they are used for', 'What they are called'], answer: 0,
            wrong: { 1: 'All three are for eating with. Look closely at each spoon. What else could be different?', 2: 'All three are called spoons. Look closely at each spoon. What else could be different?' },
            hint: 'All three are spoons. Look closely at each one.',
            why: 'They are all spoons, but each one is made of something different: metal, plastic and wood.' },
          { type: 'say', title: 'Objects and materials',
            text: `A spoon is an ${term('object')}: a thing we use. What it is made of is its ${term('material')}. A spoon can be made of metal, plastic or wood.`,
            fig: pic('mat-spoons-l', 'Three spoons, labelled metal, plastic and wood') },
          { type: 'choice', fig: pic('mat-spoon', 'A green plastic spoon'),
            text: 'Ali says, “This spoon is made of spoon.”',
            ask: 'What should he say it is made of?', options: ['Plastic', 'Spoon', 'Green'], answer: 0, cols: true,
            wrong: { 1: 'That is what Ali said. Spoon is the name of the object. What is the object made of?', 2: 'Green is its colour. What is the spoon made of?' },
            hint: 'The object is a spoon. Now name its material.',
            why: 'The object is a spoon. Its material is plastic.' },
          { type: 'sort', ask: 'Is it an object or a material?', bins: ['Object', 'Material'],
            items: [['a cup', 0], ['wood', 1], ['a door', 0], ['metal', 1], ['a shoe', 0], ['rubber', 1]],
            hint: 'An object is a thing we use. A material is what a thing is made of.',
            why: 'A cup, a door and a shoe are objects. Wood, metal and rubber are materials.' },
          { type: 'widget', ask: 'Tap every material in the sentence.',
            widget: { type: 'mark', text: 'Mei has a plastic cup, a wooden box and a metal key.', answers: [3, 6, 10], what: 'material word',
              notes: { cup: 'A cup is an object. What is it made of?', box: 'A box is an object. What is it made of?', key: 'A key is an object. What is it made of?', Mei: 'Mei is a girl, not a material.' } },
            hint: 'Find the words that tell what each thing is made of.',
            why: 'Plastic, wooden and metal tell us the materials. Wooden means made of wood.' },
          { type: 'choice', fig: pic('mat-clay', 'A lump of soft clay, a flame, and then a hard mug'),
            text: `Clay that is baked until it is hard is called ${term('ceramic')}. This mug is made of ceramic.`,
            ask: 'Which other object is often made of ceramic?', options: ['A plate', 'A shirt', 'A tyre'], answer: 0, cols: true,
            wrong: { 1: 'A shirt is soft, and it bends. Ceramic is hard, like the mug. Which object is hard?', 2: 'A tyre squashes and bends. Ceramic is hard, like the mug. Which object is hard?' },
            hint: 'Ceramic is hard, like the mug. Which object is hard like that?',
            why: 'Plates, bowls and mugs are often made of ceramic. A shirt is made of fabric, which is cloth. A tyre is made of rubber.' },
          { type: 'choice', fig: pic('mat-scissors', 'A pair of scissors with grey blades and green handles'),
            text: 'Some objects are made of more than one material.',
            ask: 'What are these scissors made of?', options: ['Metal and plastic', 'Only metal', 'Only plastic'], answer: 0,
            wrong: { 1: 'Look at the handles. Are they the same as the blades?', 2: 'Look at the blades. Are they the same as the handles?' },
            hint: 'Look at the blades, then at the handles.',
            why: 'The blades are made of metal, and the handles are made of plastic. One object can have two materials.' },
          { type: 'multi', fig: pic('mat-chair', 'A school chair with a green seat and back, and grey legs'),
            ask: 'Which materials is this chair made of?', options: ['Metal', 'Plastic', 'Glass', 'Chair'], answers: [0, 1], cols: true,
            hint: 'Look at the seat, then at the legs.',
            why: 'The seat and the back are made of plastic. The legs are made of metal. Chair is the name of the object.' },
          { type: 'write', text: 'Look around you. Choose one object you can see.',
            ask: 'Write a sentence: what is your object made of?',
            need: ['made', MATS], min: 4,
            short: 'Name your object, then say what it is made of.',
            example: 'My cup is made of plastic.',
            hint: 'Name the object first. Then name its material.',
            why: 'Every object is made of a material. A cup can be made of plastic, glass or ceramic.' },
        ],
        takeaways: ['An object is a thing we use. Its material is what it is made of.', 'One kind of object, like a spoon, can be made of different materials.', 'Some objects are made of more than one material.'],
        say: { prompt: 'In your own words: what is the difference between an object and a material?', ref: 'An object is a thing we use, like a spoon. Its material is what it is made of, like metal, plastic or wood.' },
      },
      {
        id: 'props', title: 'Properties', mins: 5,
        goal: 'Tell what a material is like: flexible, waterproof, strong or transparent.',
        screens: [
          { type: 'multi', fig: { type: 'mat-test', test: 'bend', items: ['ruler', 'stick', 'eraser', 'paper'] },
            text: 'Tap each thing to bend it. Watch closely.',
            ask: 'Which ones bent without breaking?', options: ['Plastic ruler', 'Wooden ice cream stick', 'Rubber eraser', 'Paper strip'], answers: [0, 2, 3], cols: true,
            hint: 'Tap all four, one at a time. Which ones did not snap?',
            why: 'The ruler, the eraser and the paper strip bent. The wooden ice cream stick snapped in two.' },
          { type: 'say', title: 'Properties',
            text: `What a material is like is called a ${term('property')}. Rubber is ${term('flexible')}: it can bend without breaking.`,
            fig: { type: 'mat-test', test: 'bend', items: ['eraser', 'stick'], words: 1, done: true } },
          { type: 'choice', fig: pic('mat-drip', 'Water poured onto fabric over one cup, and onto plastic over another cup. The cup under the fabric has water in it. The cup under the plastic is dry.'),
            text: 'Ravi poured water onto a piece of fabric and a piece of plastic. Each one was over a cup.',
            ask: 'Which material let the water through?', options: ['The plastic', 'The fabric', 'Neither of them'], answer: 1,
            wrong: { 0: 'Look inside the cup under the plastic. Is there water in it?', 2: 'Look inside both cups. Is one of them wet?' },
            hint: 'Look inside each cup. Which one has water in it?',
            why: 'Water soaked through the fabric into the cup. The plastic did not let any water through.' },
          { type: 'choice', text: `A material that does not let water through is ${term('waterproof')}.`,
            ask: 'Which of these is waterproof?', options: ['A rubber boot', 'A paper bag', 'A cotton sock'], answer: 0,
            wrong: { 1: 'Think about a paper bag in the rain. Does water get through?', 2: 'Think about stepping in a puddle in socks. Does water get through?' },
            hint: 'Imagine each one in the rain. Which one stays dry inside?',
            why: 'Rubber does not let water through, so a rubber boot is waterproof. Paper and cotton soak up water.' },
          { type: 'choice', fig: pic('mat-bridge', 'A strip of paper torn in the middle, with two coins fallen below. A strip of wood holding a stack of six coins.'),
            text: `${term('Strength')} is how much a material can hold before it breaks. Ali put coins on strips of paper and wood.`,
            ask: 'Which material is stronger?', options: ['Wood', 'Paper', 'They are just as strong'], answer: 0,
            wrong: { 1: 'Look at the paper strip. What happened when Ali put coins on it?', 2: 'Count the coins each strip holds. Is it the same?' },
            hint: 'Count the coins on each strip. Which one broke?',
            why: 'The wood holds six coins. The paper tore with only two. Wood is stronger than paper.' },
          { type: 'choice', fig: pic('mat-torch', 'Two torches. One shines through a sheet of glass onto the wall. The other shines on a wooden board, and no light gets past.'),
            text: `Light can pass through some materials. They are ${term('transparent')}: you can see through them.`,
            ask: 'Which material is transparent?', options: ['Glass', 'Wood', 'Metal'], answer: 0, cols: true,
            wrong: { 1: 'Look at the wood in the picture. Does the light get past it?', 2: 'Can you see through a metal pot? Look for the sheet that the light passes through.' },
            hint: 'Follow each beam of light. Which one reaches the wall?',
            why: 'The light passes through the glass and reaches the wall. Glass is transparent. Light cannot pass through wood or metal.' },
          { type: 'sort', ask: 'Is it flexible?', bins: ['Flexible', 'Not flexible'],
            items: [['a rubber band', 0], ['a glass cup', 1], ['a towel', 0], ['a ceramic plate', 1], ['a sheet of paper', 0], ['a wooden block', 1]],
            hint: 'For each one, ask: can it bend without breaking?',
            why: 'A rubber band, a towel and a sheet of paper bend without breaking. A glass cup, a ceramic plate and a wooden block do not.' },
          { type: 'choice', fig: pic('mat-boots', 'A boy running on wet grass in football boots'),
            text: 'Ali’s football boots keep his feet dry on wet grass. They bend when he runs.',
            ask: 'Which two properties do his boots have?', options: ['Waterproof and flexible', 'Transparent and flexible', 'Waterproof and transparent'], answer: 0,
            wrong: { 1: 'Can you see through Ali’s boots? Think about what keeps his feet dry.', 2: 'Can you see through Ali’s boots? Think about what lets them bend.' },
            hint: 'One property keeps his feet dry. The other lets the boots bend.',
            why: 'The boots keep water out, so they are waterproof. They bend without breaking, so they are flexible.' },
          { type: 'write', text: 'Mei can see the garden through her window. The window is made of glass.',
            ask: 'Finish the sentence. Why can she see through it?',
            starter: 'She can see the garden because glass', need: [['transparent', 'light', 'through']], min: 2,
            short: 'Add a reason. What is glass like?',
            example: 'She can see the garden because glass is transparent.',
            hint: 'Which property lets you see through something?',
            why: 'Glass is transparent: light passes through it, so Mei can see the garden.' },
        ],
        takeaways: ['A property is what a material is like.', 'Flexible means it can bend without breaking. Waterproof means it does not let water through.', 'Strength is how much it can hold before it breaks. Light passes through a transparent material.'],
        say: { prompt: 'In your own words: what do flexible and waterproof mean?', ref: 'Flexible means it can bend without breaking, like rubber. Waterproof means it does not let water through, like plastic.' },
      },
      {
        id: 'test', title: 'Testing materials', mins: 6,
        goal: 'Test materials to find out, and keep a test fair by changing only one thing.',
        screens: [
          { type: 'multi', fig: { type: 'mat-test', test: 'water', items: ['block', 'spoonS', 'cap', 'marble'] },
            text: 'Tap each thing to drop it in the water. Watch where it ends up.',
            ask: 'Which ones floated?', options: ['Wooden block', 'Steel spoon', 'Plastic bottle cap', 'Glass marble'], answers: [0, 2], cols: true,
            hint: 'Tap all four. Which ones stayed at the top of the water?',
            why: 'The wooden block and the plastic bottle cap floated. The steel spoon and the glass marble sank.' },
          { type: 'say', title: 'Floating and sinking',
            text: `A thing that stays at the top of the water ${term('floats')}. A thing that goes down to the bottom ${term('sinks')}. Dropping each one in is a ${term('test')}: you try it to find out.`,
            fig: { type: 'mat-test', test: 'water', items: ['block', 'spoonS', 'cap', 'marble'], done: true } },
          { type: 'choice', fig: { type: 'mat-test', test: 'water', items: ['log', 'clip'] },
            text: 'A big wooden log is heavy. A steel paper clip is light. Test them both.',
            ask: 'Which one sinks?', options: ['The big wooden log', 'The steel paper clip', 'Both of them'], answer: 1,
            wrong: { 0: 'Test the log. Does it go down to the bottom?', 2: 'Test each one. Does the log go down to the bottom?' },
            hint: 'Tap each one, and watch where it ends up.',
            why: 'The heavy log floats, and the light paper clip sinks. Heavy things do not always sink. Wood floats, even in a big log.' },
          { type: 'choice', fig: pic('mat-scratch', 'A steel nail above three pieces: wood and plastic with scratch marks, and a ceramic tile with none'),
            text: `A ${term('hard')} material does not scratch easily. Mei scratched wood, plastic and ceramic with a steel nail.`,
            ask: 'Which material is the hardest?', options: ['Ceramic', 'Wood', 'Plastic'], answer: 0, cols: true,
            wrong: { 1: 'Look at the wood. Did the nail scratch it?', 2: 'Look at the plastic. Did the nail scratch it?' },
            hint: 'Look at each piece. Which ones have scratch marks?',
            why: 'The nail scratched the wood and the plastic, but not the ceramic. Ceramic is the hardest of the three.' },
          { type: 'choice', fig: { type: 'mat-test', test: 'bend', items: ['ruler', 'spoonP'], words: 1 },
            text: 'Mei says, “Plastic things are always flexible.” Test a plastic ruler and a plastic spoon.',
            ask: 'Is Mei right?', options: ['No, the plastic spoon snapped', 'Yes, they both bent', 'Yes, the ruler bent'], answer: 0,
            wrong: { 1: 'Test the spoon. Does it bend, or does it snap?', 2: 'The ruler did bend. Now test the spoon. Is every plastic thing flexible?' },
            hint: 'Test both of them. Did they both bend?',
            why: 'The plastic ruler bends, but the plastic spoon snaps. Not every plastic thing is flexible, so test it to find out.' },
          { type: 'choice', fig: pic('mat-fair', 'Three cups, covered with fabric, paper and plastic, with a dropper of water above each one'),
            text: [`In a ${term('fair test')}, you change only one thing. You keep everything else the same.`, 'Siti wants to find out which material is the most waterproof.'],
            ask: 'What should Siti change?', options: ['Only the material', 'The material and the amount of water', 'The size of each piece'], answer: 0,
            wrong: { 1: 'That is two changes. How many things can change in a fair test?', 2: 'Siti wants to find out about the materials. What should be different from one cup to the next?' },
            hint: 'What does Siti want to find out about?',
            why: 'Siti changes only the material. She keeps the size of each piece and the amount of water the same.' },
          { type: 'choice', fig: pic('mat-unfair', 'A thick strip of wood holding four coins, and a thin strip of plastic bending under two coins'),
            text: 'Ben tests if wood or plastic is stronger. He uses a thick strip of wood and a thin strip of plastic.',
            ask: 'Is this a fair test?', options: ['No, the strips are not the same size', 'Yes, because he counts the coins', 'Yes, because he tests two materials'], answer: 0,
            wrong: { 1: 'Counting is good. But look at the two strips. Are they the same?', 2: 'Testing two materials is right. But look at the two strips. Are they the same?' },
            hint: 'Look at the two strips. What is different, as well as the material?',
            why: 'A thick strip can hold more than a thin one. To be fair, both strips must be the same size.' },
          { type: 'choice', fig: pic('mat-shiny', 'Drops of water on a sheet of shiny wrapping paper'),
            text: 'Ben thinks shiny paper is waterproof. He drops water on it and waits.',
            ask: 'What will he find?', options: ['It soaks up the water and goes soft', 'The water never gets through', 'The shine keeps it dry'], answer: 0,
            wrong: { 1: 'Shiny is how the paper looks. It is still paper. What does paper do when it gets wet?', 2: 'The shine is only on top. What does paper do when it gets wet?' },
            hint: 'It is still paper. What does paper do when it gets wet?',
            why: 'After a while, the water soaks into the paper and it goes soft. Shiny paper is not waterproof. The test shows it.' },
          { type: 'write', text: 'Ravi says, “That big log is too heavy. It will sink.”',
            ask: 'Finish the sentence to tell Ravi what will happen.',
            starter: 'The log will float because', need: [['wood', 'wooden']], min: 3,
            short: 'Add your reason. What is the log made of?',
            example: 'The log will float because it is made of wood.',
            hint: 'Think about the material of the log.',
            why: 'The log is made of wood, and wood floats. Heavy things do not always sink.' },
        ],
        takeaways: ['Test a material to find out about it, like dropping it in water.', 'Heavy things do not always sink. A big wooden log floats.', 'In a fair test, change only one thing and keep everything else the same.'],
        say: { prompt: 'In your own words: how do you make a test fair?', ref: 'Change only one thing, like the material. Keep everything else the same, like the size of each piece.' },
      },
      {
        id: 'choose', title: 'Choosing materials', mins: 6,
        goal: 'Choose a material for a job, and give the reason from its properties.',
        screens: [
          { type: 'widget', text: 'Ben needs a raincoat. Tap a material to make his raincoat from it.',
            ask: 'Find the best material, then press Check.',
            widget: { type: 'mat-try', job: 'raincoat', answer: 'plastic' },
            hint: 'Try each one. Which keeps Ben dry, and still lets him move?',
            why: 'The plastic raincoat keeps the rain out, and it bends when Ben moves.' },
          { type: 'choice', fig: { type: 'mat-try', job: 'raincoat', static: true, show: 'plastic' },
            ask: 'Why is plastic the best material for a raincoat?', options: ['It is waterproof and flexible', 'It is shiny and smooth', 'It is transparent'], answer: 0,
            wrong: { 1: 'Shiny and smooth is how it looks. What keeps the rain out?', 2: 'A raincoat does not need to let light through. What must it do in the rain?' },
            hint: 'What must a raincoat do in the rain? And when Ben moves?',
            why: 'Plastic does not let water through, so it is waterproof. It bends without breaking, so it is flexible.' },
          { type: 'say', title: 'Choosing a material',
            text: 'We choose a material for a job because of its properties. A raincoat must be waterproof and flexible, so we make it from plastic.' },
          { type: 'choice', fig: { type: 'mat-try', job: 'window' },
            text: 'Tap each material to make a window from it.',
            ask: 'Why is a window made of glass?', options: ['Light can pass through glass', 'Glass is flexible', 'Glass is heavy'], answer: 0,
            wrong: { 1: 'Can you bend a window? Tap Glass. What does it let into the room?', 2: 'Being heavy does not help a window. Tap Glass. What does it let into the room?' },
            hint: 'Tap Wood, then Glass. What can Ben see through each one?',
            why: 'Glass is transparent: light passes through it. Ben can see out, and the room is bright.' },
          { type: 'choice', fig: pic('mat-pot', 'A metal pot on a stove, with a flame under it'),
            text: 'This cooking pot sits on a hot stove every day.',
            ask: 'Why is a cooking pot made of metal?', options: ['Metal is strong and does not melt easily', 'Metal is shiny', 'Metal is transparent'], answer: 0,
            wrong: { 1: 'Being shiny does not help with cooking. What would happen to a plastic pot on the hot stove?', 2: 'Can you see through a metal pot? What would happen to a plastic pot on the hot stove?' },
            hint: 'What would happen to a plastic pot on a hot stove?',
            why: 'Metal is strong, and it does not melt on the stove. A plastic pot would melt.' },
          { type: 'choice', fig: pic('mat-balls', 'A rubber ball bouncing, and a glass ball broken on the floor'),
            text: 'Mei drops a rubber ball and a glass ball onto the floor.',
            ask: 'Why is a rubber ball better for playing?', options: ['Rubber is flexible, so the ball does not break', 'Rubber is waterproof', 'Rubber is transparent'], answer: 0,
            wrong: { 1: 'Glass is waterproof too. What happened to each ball when it hit the floor?', 2: 'You cannot see through a rubber ball. What happened to each ball when it hit the floor?' },
            hint: 'Look at what happened to each ball when it hit the floor.',
            why: 'Rubber is flexible: it squashes and springs back, so the ball bounces and does not break. Glass does not bend, so the glass ball broke.' },
          { type: 'choice', fig: pic('mat-foil', 'Kitchen foil, scrunched and torn into pieces'),
            text: 'Siti wants a bag for her heavy books. Ben says, “Make it from foil. Foil is a metal, so it is strong.”',
            ask: 'Is Ben right?', options: ['No, thin foil tears easily', 'Yes, every metal thing is strong', 'Yes, foil is shiny'], answer: 0,
            wrong: { 1: 'Look at the foil in the picture. What happened when it was pulled?', 2: 'Shiny is how it looks. Look at the foil in the picture. What happened when it was pulled?' },
            hint: 'Look at the foil. Is it strong enough for heavy books?',
            why: 'Foil is a metal, but it is so thin that it tears easily. Not every metal thing is strong. A fabric bag is strong and flexible.' },
          { type: 'multi', fig: pic('mat-boat', 'A toy boat floating on a pond'),
            text: 'Ravi is making a toy boat to sail on a pond.',
            ask: 'Which properties should its material have?', options: ['It floats', 'It is waterproof', 'It is transparent', 'It is flexible'], answers: [0, 1], cols: true,
            hint: 'Think about what the boat must do on the water.',
            why: 'The boat must float, and it must not let water in, so its material must be waterproof. It does not need to be transparent or flexible.' },
          { type: 'write', text: 'An umbrella keeps you dry in the rain.',
            ask: 'Choose a material for an umbrella. Finish the sentence with a reason.',
            starter: 'An umbrella should be made of', need: [MATS, ['waterproof', 'water', 'rain', 'dry']], min: 4,
            short: 'Name a material. Then say why, starting with “because”.',
            example: 'An umbrella should be made of plastic because it is waterproof.',
            hint: 'Which material keeps out the rain? Say why.',
            why: 'An umbrella must keep the rain out, so its material must be waterproof, like plastic.' },
        ],
        takeaways: ['We choose a material for a job because of its properties.', 'A raincoat is plastic because plastic is waterproof and flexible. A window is glass because glass is transparent.', 'Not every metal thing is strong. Think about the properties, or test it.'],
        say: { prompt: 'In your own words: why is a raincoat made of plastic?', ref: 'A raincoat must keep the rain out and bend when you move. Plastic is waterproof and flexible.' },
      },
    ],
    keyIdeas: [
      { id: 'object', text: 'An <b>object</b> is made of a <b>material</b>. A spoon can be made of metal, plastic or wood.', say: 'What is the difference between an object and a material?',
        fig: pic('mat-spoons-l', 'Three spoons, labelled metal, plastic and wood') },
      { id: 'property', text: 'A <b>property</b> is what a material is like. Rubber is <b>flexible</b>: it bends without breaking. Plastic is <b>waterproof</b>: it does not let water through.', say: 'What do flexible and waterproof mean?' },
      { id: 'strong', text: '<b>Strength</b> is how much a material can hold before it breaks. A <b>hard</b> material does not scratch easily.', say: 'What does strength mean?' },
      { id: 'light', text: 'Light can pass through a <b>transparent</b> material, like glass, so you can see through it. Light cannot pass through wood or metal.', say: 'Why can you see through a window?' },
      { id: 'float', text: 'Heavy things do not always <b>sink</b>. A big wooden log <b>floats</b>, and a small steel paper clip sinks.', say: 'Does a heavy thing always sink? Give an example.' },
      { id: 'test', text: '<b>Test</b> it to find out: not every plastic thing bends, and shiny paper is not waterproof. In a <b>fair test</b>, change only one thing.', say: 'What do you do in a fair test?' },
      { id: 'choose', text: 'We <b>choose</b> a material for a job because of its properties. A raincoat is made of plastic because plastic is waterproof and flexible.', say: 'Why is a raincoat made of plastic?' },
    ],
    glossary: [
      { term: 'material', def: 'What an object is made of. Wood, metal, plastic, glass, ceramic, fabric, rubber and paper are materials.' },
      { term: 'property', def: 'What a material is like. Being flexible is a property of rubber.' },
      { term: 'strength', def: 'How much a material can hold before it breaks. Wood is stronger than paper.' },
      { term: 'flexible', def: 'Able to bend without breaking. A rubber band is flexible.' },
      { term: 'waterproof', def: 'Does not let water through. A plastic raincoat is waterproof.' },
      { term: 'transparent', def: 'Lets light pass through, so you can see through it. Glass is transparent.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'objects', ask: 'Which word names a material?', options: ['Rubber', 'Shoe', 'Cup'], answer: 0, cols: true,
        why: 'Rubber is a material. A shoe and a cup are objects, and each is made of a material.' },
      { type: 'choice', lesson: 'objects', text: 'A spoon can be made of metal, plastic or wood.', ask: 'What does this show?', options: ['One kind of object can be made of different materials', 'Every spoon is made of metal', 'A spoon is a material'], answer: 0,
        why: 'Spoon is the name of the object. The same kind of object can be made of different materials.' },
      { type: 'fill', lesson: 'props', template: 'A rubber band can bend without breaking. It is {0}.', bank: ['flexible', 'waterproof', 'transparent'], answers: ['flexible'],
        why: 'Flexible means it can bend without breaking.' },
      { type: 'choice', lesson: 'props', ask: 'Ali wants to keep his book dry in the rain. What should he wrap it in?', options: ['Plastic', 'Paper', 'Fabric'], answer: 0, cols: true,
        why: 'Plastic is waterproof: it does not let water through. Paper and fabric soak up water.' },
      { type: 'choice', lesson: 'test', ask: 'A big wooden log and a small steel paper clip are dropped into a pond. What happens?', options: ['The log floats and the paper clip sinks', 'The log sinks and the paper clip floats', 'They both sink'], answer: 0,
        why: 'Wood floats, even in a big heavy log. Steel sinks, even in a small paper clip. Heavy things do not always sink.' },
      { type: 'choice', lesson: 'test', text: 'Ravi tests which material is the strongest. He uses strips of paper, plastic and wood.', ask: 'What should he keep the same?', options: ['The size of the strips', 'The material of the strips', 'Nothing at all'], answer: 0,
        why: 'He changes only the material. The strips must be the same size, so the test is fair.' },
      { type: 'choice', lesson: 'choose', ask: 'Why is a window made of glass?', options: ['Light can pass through glass', 'Glass is flexible', 'Glass floats'], answer: 0,
        why: 'Glass is transparent. Light passes through it, so you can see out and the room is bright.' },
      { type: 'choice', lesson: 'choose', ask: 'Why is a raincoat made of plastic?', options: ['It is waterproof and flexible', 'It is hard and transparent', 'It is shiny'], answer: 0,
        why: 'Plastic keeps the rain out, and it bends when you move.' },
    ],
    explain: [
      { q: 'Mei says a big log will sink because it is heavy. Is she right? Tell me why.',
        points: ['No, the log floats.', 'It is made of wood, and wood floats.', 'Heavy things do not always sink.'],
        model: 'Mei is not right. The log floats, because it is made of wood, and wood floats. Heavy things do not always sink: a steel paper clip is light, but it sinks.' },
      { q: 'Why is a rubber ball better than a glass ball? Tell me why.',
        points: ['Rubber is flexible: it squashes and springs back.', 'So a rubber ball does not break when it hits the ground.', 'Glass does not bend, so a glass ball can break.'],
        model: 'Rubber is flexible. When a rubber ball hits the ground, it squashes and springs back, so it bounces and does not break. Glass does not bend, so a glass ball can break.' },
    ],
    simulate: [
      { title: 'Float or sink?', intro: 'Tap each thing to drop it in the water. Before you tap, say what you think will happen.',
        widget: { type: 'mat-test', test: 'water', items: ['block', 'spoonS', 'cap', 'marble', 'log', 'clip'] },
        prompts: ['Which things float? What are they made of?', 'The log is big and heavy. Does it sink?', 'Find a light thing that sinks.'] },
      { title: 'Bend it', intro: 'Tap each thing to bend it. Does it bend, or does it snap?',
        widget: { type: 'mat-test', test: 'bend', words: 1, items: ['ruler', 'stick', 'eraser', 'paper', 'spoonP', 'wire'] },
        prompts: ['Which things are flexible?', 'Find two plastic things. Do they both bend?', 'Is the metal wire flexible?'] },
      { title: 'The right material', intro: 'Choose a material for each job, and think about why.',
        screens: [
          { type: 'choice', fig: { type: 'mat-try', job: 'raincoat' }, ask: 'Which material is best for a raincoat?', options: ['Plastic', 'Paper', 'Fabric'], answer: 0, cols: true,
            hint: 'Tap each material. Which one keeps Ben dry?', why: 'Plastic is waterproof and flexible. It keeps the rain out, and it bends when Ben moves.' },
          { type: 'choice', fig: { type: 'mat-try', job: 'window' }, ask: 'Which material is best for a window?', options: ['Glass', 'Wood', 'Paper'], answer: 0, cols: true,
            hint: 'Tap each material. Which one can Ben see through?', why: 'Glass is transparent, so light passes through it. It also keeps the rain out.' },
          { type: 'choice', fig: pic('mat-pot', 'A metal pot on a stove, with a flame under it'), ask: 'Which material is best for a cooking pot?', options: ['Metal', 'Plastic', 'Paper'], answer: 0, cols: true,
            hint: 'The stove is very hot. Which material stays strong?', why: 'Metal is strong, and it does not melt on the stove.' },
          { type: 'choice', fig: pic('mat-balls', 'A rubber ball bouncing, and a glass ball broken on the floor'), ask: 'Which material is best for a ball to play with?', options: ['Rubber', 'Glass', 'Ceramic'], answer: 0, cols: true,
            hint: 'What happens when the ball hits the floor?', why: 'Rubber is flexible. A rubber ball bounces and does not break.' },
          { type: 'choice', ask: 'Which material is best for a fish tank, so you can see the fish?', options: ['Glass', 'Wood', 'Fabric'], answer: 0, cols: true,
            hint: 'The tank must hold water, and you must see through it.', why: 'Glass is waterproof, and it is transparent, so you can see the fish.' },
        ] },
    ],
  });
})();
