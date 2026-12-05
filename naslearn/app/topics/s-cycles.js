/* NasLearn · Science · Life cycles (Primary 3, Cycles)
   A life cycle is the stages a living thing goes through to become an adult;
   when the adult reproduces, the stages start again. Animals: the butterfly
   and the mosquito (egg, larva, pupa, adult; the mosquito's larva and pupa
   live in stagnant water), the cockroach and the grasshopper (egg, nymph,
   adult), the frog (egg, tadpole, young frog, adult) and the chicken (egg,
   chick, adult). Plants: seed, seedling, young plant, adult plant with
   flowers and fruits. Comparing: three stages or four; young that look like
   the adult or not. The misconceptions met head on: the caterpillar and the
   butterfly are different animals; the pupa is dead or asleep; every insect
   has four stages; a tadpole is a fish. Builds on s-plants (flowers make
   fruits, fruits hold seeds) without repeating it.
   Topic-local, all prefixed lc:
     lc-cycle  a life cycle drawn as a ring of stages joined by arrows.
               show (a picture: mark, q, loop), step (tap Next, Back or a stage
               to go round, with a line of words; start), place (marked: tap a
               card to put a stage in the glowing space; hide, extra, wrong).
               In the Play tab: choose a living thing, then step through it.
   and drawn scenes (lc-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f = (n) => Math.round(n * 10) / 10;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-cycles', `
.lc{display:grid;gap:10px;justify-items:center;width:100%}
.lc-svg{max-width:400px}
.pic-svg .lc-node{fill:var(--paper);stroke:var(--line2);stroke-width:2}
.lc-n{outline:none}
.lc.live .lc-n{cursor:pointer}
.lc.lock .lc-n{cursor:default}
.lc.live:not(.lock) .lc-n:hover .lc-node{fill:var(--soft)}
.pic-svg .lc-n.empty .lc-node{fill:var(--bg2);stroke:var(--ink3);stroke-dasharray:5 5}
.pic-svg .lc-n.cur .lc-node,.pic-svg .lc-n.mark .lc-node{stroke:var(--subj);stroke-width:4}
.pic-svg .lc-n.target .lc-node{fill:var(--soft);stroke:var(--subj);stroke-width:3.5;stroke-dasharray:7 4}
.pic-svg .lc-n.filled .lc-node{stroke:var(--subj);stroke-width:2.6}
.pic-svg .lc-n.good .lc-node{stroke:var(--ok);stroke-width:4;stroke-dasharray:none}
.pic-svg .lc-n.bad .lc-node{stroke:var(--shu);stroke-width:4;stroke-dasharray:none}
.pic-svg .lc-n:focus-visible .lc-node{stroke:var(--subj);stroke-width:5}
.pic-svg .lc-arr{fill:none;stroke:var(--ink3);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lc-arr.faint{opacity:.45;stroke-dasharray:2 6}
.pic-svg .lc-arr.on{stroke:var(--subj);stroke-width:3.4}
.pic-svg .lc-lab{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .lc-sub{font:400 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .lc-mid{font:600 17px var(--display);fill:var(--ink3);text-anchor:middle}
.pic-svg .lc-q{font:700 26px var(--text);fill:var(--ink3);text-anchor:middle;dominant-baseline:central}
.pic-svg .lc-water{fill:color-mix(in srgb,var(--malay) 22%,var(--paper))}
.pic-svg .lc-wave{fill:none;stroke:var(--malay);stroke-width:1.6;stroke-linecap:round;opacity:.75}
.pic-svg .lc-brown{fill:color-mix(in srgb,var(--kin) 42%,var(--ink3));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .lc-tan{fill:color-mix(in srgb,var(--kin) 26%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .lc-wing{fill:color-mix(in srgb,var(--kin) 55%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .lc-glass{fill:color-mix(in srgb,var(--paper) 55%,transparent);stroke:var(--ink2);stroke-width:1.4}
.pic-svg .lc-chick{fill:color-mix(in srgb,var(--kin) 58%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .lc-beak{fill:var(--kin);stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round}
.pic-svg .lc-bean{fill:color-mix(in srgb,var(--kin) 38%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .lc-pink{fill:color-mix(in srgb,var(--shu) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.pic-svg .lc-jelly{fill:color-mix(in srgb,var(--paper) 70%,transparent);stroke:var(--ink3);stroke-width:1.2}
.pic-svg .lc-drop{fill:var(--malay)}
.pic-svg .lc-straw{fill:none;stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .lc-thick{fill:none;stroke:var(--ink2);stroke-width:4.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lc-leg{fill:none;stroke:var(--ink2);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lc-st0{fill:none;stroke:var(--ink2);stroke-width:5.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lc-st1{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lc-big *{vector-effect:non-scaling-stroke}
.lc-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.lc-row,.lc-pick{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
.lc-row button,.lc-pick button{appearance:none;flex:1 1 0;max-width:150px;min-height:48px;padding:0 8px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lc-pick button{flex:1 1 30%;max-width:136px;padding:0 4px;font-size:15px;line-height:1.2}
.lc-row button:active,.lc-pick button:active{transform:translateY(2px)}
.lc-row button:disabled{opacity:.4;cursor:default;transform:none}
.lc-row .go{border-color:var(--subj);background:var(--soft)}
.lc-pick button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.lc-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;padding-top:10px;border-top:1.5px solid var(--line)}
.lc-card{appearance:none;display:grid;justify-items:center;gap:2px;width:72px;padding:5px 2px 7px;border-radius:12px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 15px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lc-card:active{transform:translateY(2px)}
.lc-card .pic-svg{width:52px;height:52px;margin:0}
.lc-card.used{visibility:hidden}
.lc.lock .lc-tray{opacity:.45;pointer-events:none}
.lc-n.new .lc-ic{animation:lcIn .3s ease-out both}
@keyframes lcIn{from{opacity:0;transform:scale(.6)}}
@media (prefers-reduced-motion:reduce){.lc-n.new .lc-ic{animation:none}}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const label = (x, y, s) => `<text class="lc-lab" x="${x}" y="${y}">${s}</text>`;
  const leafD = (L, h) => `M0 0C${f(L * 0.25)} ${f(-h * 1.3)} ${f(L * 0.72)} ${f(-h * 1.15)} ${L} 0C${f(L * 0.72)} ${f(h * 1.15)} ${f(L * 0.25)} ${f(h * 1.3)} 0 0Z`;
  const leaf = (x, y, a, L, h, cls) => `<path class="${cls || 'dye'}" d="${leafD(L, h)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"/>`;
  const stem = (d) => `<path class="lc-st0" d="${d}"/><path class="lc-st1" d="${d}"/>`;
  const big = (x, y, k, svg) => `<g class="lc-big" transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  /* The part of a stage's circle below height y, for water or soil (circle radius 30.5 at 0,0). */
  const R0 = 30.5;
  const seg = (y, cls) => { const x = f(Math.sqrt(R0 * R0 - y * y)); return `<path class="${cls}" d="M${-x} ${y}A${R0} ${R0} 0 ${y < 0 ? 1 : 0} 0 ${x} ${y}Z"/>`; };
  const water = (y) => { const x = Math.sqrt(R0 * R0 - y * y), n = Math.floor((2 * x - 6) / 8); return `${seg(y, 'lc-water')}<path class="lc-wave" d="M${f(-x + 3)} ${y}${'q2 -2.2 4 0t4 0'.repeat(n)}"/>`; };
  const soil = (y) => { const x = f(Math.sqrt(R0 * R0 - y * y)); return `${seg(y, 'soft')}<path class="ground" d="M${-x} ${y}H${x}"/>`; };
  const drop = (x, y) => `<path class="lc-drop" d="M${x} ${y}q4 5 0 8q-4 -3 0 -8z"/>`;

  /* ---------- the creatures, centred on 0,0 and fitting a circle of radius 30 ---------- */
  const WING_U = 'M-2 -3C-12 -24 -30 -20 -27 -6C-25 3 -12 3 -2 0Z';
  const WING_L = 'M-2 2C-13 3 -23 11 -17 19C-12 24 -4 15 -2 6Z';
  const BUTTERFLY = `<path class="lc-wing" d="${WING_U}"/><path class="lc-wing" d="${WING_L}"/><g transform="scale(-1 1)"><path class="lc-wing" d="${WING_U}"/><path class="lc-wing" d="${WING_L}"/></g>
    <circle class="dot" cx="-15" cy="-10" r="2.6"/><circle class="dot" cx="15" cy="-10" r="2.6"/><circle class="dot" cx="-12" cy="14" r="1.8"/><circle class="dot" cx="12" cy="14" r="1.8"/>
    <ellipse class="dot" cx="0" cy="1" rx="2.6" ry="13"/><path class="ink" d="M-1 -11C-3 -18 -7 -22 -11 -24M1 -11C3 -18 7 -22 11 -24"/>`;
  const CATERPILLAR = `${[-19, -12.5, -6, 0.5, 7, 13.5].map((x, i) => `<circle class="dye" cx="${x}" cy="${i % 2 ? 8 : 9}" r="6.4"/>`).join('')}<circle class="dye" cx="20" cy="3" r="7.2"/><circle class="dot" cx="23" cy="1" r="1.6"/>
    <path class="ink" d="M-19 15v3M-12.5 15v3M-6 15v3M0.5 15v3M7 15v3M13.5 15v3"/>`;
  const PUPA = '<path class="fill" d="M0 -19C10 -15 12 5 2 22C0 25 -2 25 -4 22C-12 5 -10 -15 0 -19Z"/><path class="ink" d="M-8 0q8 3 17 0M-7 8q7 3 14 0M-5 15q5 2 9 0" opacity=".55"/>';
  const LARVA = '<path class="lc-leg" d="M7 -18L5 -13M4 -9l5 -2M3 -3l-5 -1M2 3l5 0M-5 7l-5 -2M3 8l5 1"/><path class="lc-thick" d="M5 -13C4 -6 3 0 1 5" style="stroke-width:3.4"/><ellipse class="dot" cx="-0.5" cy="9" rx="4.6" ry="5.4" transform="rotate(12 -0.5 9)"/><circle class="dot" cx="-2.5" cy="16.5" r="3"/>';
  const MPUPA = '<circle class="dot" cx="-1" cy="-6" r="9"/><path class="lc-thick" d="M5 1C9 9 6 16 -3 19"/><path class="lc-leg" d="M-4 -14l-2 -4M2 -14l2 -4"/>';
  const MOSQUITO = `<path class="lc-leg" d="M-4 2L-13 12L-18 24M-1 3L-3 15L-6 26M2 2L9 13L14 24"/>
    <ellipse class="lc-glass" cx="7" cy="-12" rx="13" ry="4.2" transform="rotate(-26 7 -12)"/><ellipse class="lc-glass" cx="10" cy="-7" rx="11" ry="3.6" transform="rotate(-8 10 -7)"/>
    <path class="lc-thick" d="M2 -1C8 1 14 4 20 9"/><ellipse class="dot" cx="-4" cy="-3" rx="6" ry="4.6"/><circle class="dot" cx="-12" cy="-6" r="3.4"/>
    <path class="lc-leg" d="M-14 -5L-25 1M-13 -9l-5 -6M-12 -9l-2 -7"/>`;
  const ROACH_LEGS = '<path class="lc-leg" d="M-6 -2L-16 -10L-19 -16M-7 4L-18 6L-23 2M-6 10L-15 18L-17 25M6 -2L16 -10L19 -16M7 4L18 6L23 2M6 10L15 18L17 25"/>';
  const ROACH_ANT = '<path class="lc-leg" d="M-2 -17C-5 -23 -9 -25 -14 -26M2 -17C5 -23 9 -25 14 -26"/>';
  const ROACH = `${ROACH_LEGS}${ROACH_ANT}<ellipse class="lc-brown" cx="0" cy="5" rx="11" ry="17"/><path class="lc-brown" d="M-11 -2C-12 10 -7 19 0 22C7 19 12 10 11 -2Z"/><path class="ink" d="M0 -3V21"/>
    <ellipse class="lc-tan" cx="0" cy="-9" rx="9" ry="6"/><ellipse class="lc-brown" cx="0" cy="-16" rx="4.5" ry="3.5"/>`;
  const NYMPH = `<g transform="scale(.7)">${ROACH_LEGS}${ROACH_ANT}<ellipse class="lc-tan" cx="0" cy="4" rx="9" ry="14"/><path class="ink" d="M-8 -2q8 3 16 0M-9 4q9 3 18 0M-8 10q8 3 16 0" opacity=".5"/><ellipse class="lc-tan" cx="0" cy="-12" rx="5" ry="4"/></g>`;
  const TADPOLE = '<path class="dot" d="M2 -3C10 -9 18 4 27 -3C21 9 10 4 2 6Z"/><ellipse class="dot" cx="-6" cy="1" rx="10" ry="7.5"/><circle class="paper" cx="-11" cy="-1" r="1.8" style="stroke:none"/>';
  const YOUNGFROG = `<path class="dye" d="M9 -1q10 -1 15 4q-8 -1 -15 2z"/><path class="dye" d="M-18 3C-18 -7 -8 -12 2 -10C10 -9 13 -3 12 3C11 8 4 10 -4 10C-12 10 -18 8 -18 3Z"/>
    <path class="dye" d="M5 5C13 7 17 13 11 17C7 19 1 17 -1 13"/><path class="ink" d="M-12 9l-4 8M-8 10l-1 8"/><circle class="dye" cx="-11" cy="-8" r="4.4"/><circle class="dot" cx="-11" cy="-8" r="1.7"/><path class="ink" d="M-18 1q3 2 6 1"/>`;
  const FROG = `<path class="dye" d="M-21 8C-23 -2 -15 -10 -3 -10C9 -10 17 -3 17 7C17 13 12 16 4 16H-13C-18 16 -21 13 -21 8Z"/>
    <path class="dye" d="M0 5C6 -3 19 0 20 9C21 15 14 18 6 16C1 15 -1 10 0 5Z"/><path class="dye" d="M2 15H19C23 15 24 19 21 19H0Z"/>
    <path class="dye" d="M-14 10L-16 19H-9L-9 10Z"/><circle class="dye" cx="-12" cy="-10" r="5.5"/><circle class="dot" cx="-12.5" cy="-10.5" r="2.2"/><path class="ink" d="M-21 3q6 3 12 2"/>`;
  const CHICK = `<path class="ink" d="M-4 17v8M3 17v8M-7 25h6M0 25h6"/><circle class="lc-chick" cx="-3" cy="6" r="13"/><circle class="lc-chick" cx="8" cy="-10" r="8.5"/>
    <path class="lc-beak" d="M15.5 -12l7 2.5-7 3z"/><circle class="dot" cx="10" cy="-12" r="1.6"/><path class="ink" d="M-11 4q7 7 14 0" opacity=".7"/>`;
  const HEN = `<path class="ink" d="M-4 17v9M4 17v9M-8 26h6M0 26h6"/><path class="paper" d="M-14 -2C-24 -8 -24 -20 -16 -22C-14 -14 -10 -8 -6 -6Z"/>
    <path class="paper" d="M-22 4C-22 -6 -12 -8 0 -6L6 -16C8 -22 16 -23 19 -17L21 -6C23 6 16 18 0 18C-13 18 -22 13 -22 4Z"/>
    <path class="shu" d="M8 -21q1.5 -6 4.5 -2.5q2 -5 5 -.5q2.5 -3 3.5 2.5z"/><path class="lc-beak" d="M20 -16l6 2-6 2z"/><path class="shu" d="M19.5 -12q3 4 0 7q-3 -3 0 -7z"/>
    <circle class="dot" cx="14" cy="-16" r="1.6"/><path class="ink" d="M-14 2q10 8 20 0" opacity=".6"/>`;
  const BEAN = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="lc-bean" d="M-11 0C-11 -6 -6 -8 -1 -6C2 -5 4 -5 6 -6C10 -8 13 -4 12 1C11 6 5 8 0 8C-6 8 -11 6 -11 0Z"/><ellipse class="paper" cx="2" cy="-3" rx="2.6" ry="1.2" style="stroke:none"/></g>`;
  const flower = (x, y) => [0, 72, 144, 216, 288].map((a) => { const r = ((a - 90) * Math.PI) / 180, cx = f(x + 3.6 * Math.cos(r)), cy = f(y + 3.6 * Math.sin(r)); return `<ellipse class="lc-pink" cx="${cx}" cy="${cy}" rx="3.4" ry="2.4" transform="rotate(${a - 90} ${cx} ${cy})"/>`; }).join('') + `<circle class="kin" cx="${x}" cy="${y}" r="1.8"/>`;
  const POD = (x, y, k) => `<path class="dye" d="M${x} ${y}C${f(x + 6 * k)} ${f(y + 5 * k)} ${f(x + 7 * k)} ${f(y + 14 * k)} ${f(x + 5 * k)} ${f(y + 22 * k)}C${f(x + 4 * k)} ${f(y + 24 * k)} ${f(x + 2 * k)} ${f(y + 24 * k)} ${f(x + 2 * k)} ${f(y + 22 * k)}C${f(x + 2 * k)} ${f(y + 14 * k)} ${f(x + 1 * k)} ${f(y + 7 * k)} ${f(x - 2 * k)} ${f(y + 3 * k)}Z"/>`;

  /* one picture for each stage, keyed 'cycle:stage' */
  const ICON = {
    'butterfly:egg': '<path class="dye" d="M-27 13C-17 -9 9 -19 27 -11C19 9 -5 21 -27 13Z"/><path class="ink" d="M-23 11C-7 3 7 -3 23 -9" opacity=".45"/><ellipse class="paper" cx="3" cy="-5" rx="5.5" ry="7.5"/>',
    'butterfly:larva': `<path class="ink" d="M-26 18H26"/>${CATERPILLAR}`,
    'butterfly:pupa': `<path class="ink" d="M-16 -24H16M0 -24v5"/>${PUPA}`,
    'butterfly:adult': `<g transform="scale(.92)">${BUTTERFLY}</g>`,
    'mosquito:egg': `${water(-2)}${[-12, -8, -4, 0, 4, 8, 12].map((x) => `<ellipse class="dot" cx="${x}" cy="-4" rx="1.8" ry="4.6"/>`).join('')}`,
    'mosquito:larva': `${water(-18)}${LARVA}<g transform="translate(-13 -2) scale(.7)">${LARVA}</g>`,
    'mosquito:pupa': `${water(-18)}${MPUPA}`,
    'mosquito:adult': MOSQUITO,
    'cockroach:egg': '<path class="ground" d="M-24 14H24"/><path class="lc-brown" d="M-17 -5C-17 -11 17 -11 17 -5V6C17 12 -17 12 -17 6Z"/><path class="ink" d="M-11 -9v-4M-5.5 -10v-4M0 -10v-4M5.5 -10v-4M11 -9v-4"/><path class="ink" d="M-11 -6v13M-5.5 -6v14M0 -6v14M5.5 -6v14M11 -6v13" opacity=".4"/>',
    'cockroach:nymph': NYMPH,
    'cockroach:adult': ROACH,
    'frog:egg': `${water(-22)}${[[-12, -7], [-1, -10], [10, -7], [-17, 4], [-6, 2], [5, 2], [16, 4], [-11, 13], [0, 12], [11, 13]].map(([x, y]) => `<circle class="lc-jelly" cx="${x}" cy="${y}" r="5.6"/><circle class="dot" cx="${x}" cy="${y}" r="2"/>`).join('')}`,
    'frog:tadpole': `${water(-22)}<g transform="translate(-4 2)">${TADPOLE}</g>`,
    'frog:young': `${water(12)}${YOUNGFROG}`,
    'frog:adult': FROG,
    'chicken:egg': '<path class="lc-straw" d="M-24 19q8 -6 16 -2t16 0t16 -2M-22 24q10 -4 20 -1t20 0"/><ellipse class="paper" cx="0" cy="0" rx="13" ry="17"/><path class="ink" d="M-6 -9q3 -4 7 -5" opacity=".4"/>',
    'chicken:chick': CHICK,
    'chicken:adult': HEN,
    'plant:seed': `${soil(0)}${BEAN(0, 13, 1.15)}${drop(-14, -22)}${drop(-1, -16)}${drop(11, -25)}`,
    'plant:seedling': `${soil(8)}<path class="ink" d="M0 9q-2 9 0 17M0 14l-6 5M0 19l5 5"/>${stem('M0 9C1 0 -1 -8 0 -14')}${leaf(0, -14, -35, 13, 4)}${leaf(0, -14, 215, 13, 4)}`,
    'plant:young': `${soil(14)}<path class="ink" d="M0 15q-2 6 0 12M0 18l-6 4M0 21l5 4"/>${stem('M0 15C1 2 -1 -12 0 -22')}${leaf(0, 3, 200, 15, 4.5)}${leaf(0, 3, -20, 15, 4.5)}${leaf(0, -9, 205, 14, 4)}${leaf(0, -9, -25, 14, 4)}${leaf(0, -22, -55, 10, 3)}${leaf(0, -22, 235, 10, 3)}`,
    'plant:adult': `${soil(19)}${stem('M0 19C1 4 -1 -12 0 -24')}${stem('M0 0C6 -4 11 -6 16 -6')}${stem('M0 -10C-5 -13 -9 -14 -13 -14')}${leaf(0, 12, 200, 15, 4.5)}${leaf(0, 8, -24, 14, 4.2)}${leaf(-13, -14, 200, 11, 3.5)}${leaf(0, -24, -60, 10, 3)}${leaf(0, -24, 240, 10, 3)}${POD(16, -6, 1)}${POD(10, -4, 0.8)}${flower(-12, -21)}${flower(6, -17)}`,
  };

  /* ---------- the life cycles ---------- */
  const CYCLES = {
    butterfly: { name: 'butterfly', a: 'a butterfly', btn: 'Butterfly', first: 'What does the adult butterfly lay?', back: 'The adult butterfly lays eggs, and the life cycle starts again.',
      stages: [
        { id: 'egg', name: 'egg', say: 'A butterfly lays a tiny egg on a leaf.' },
        { id: 'larva', name: 'larva', sub: 'caterpillar', say: 'A caterpillar hatches out of the egg. It eats leaves and grows bigger.' },
        { id: 'pupa', name: 'pupa', say: 'The caterpillar makes a hard case around itself. This is the pupa. Inside, its body changes.' },
        { id: 'adult', name: 'adult', say: 'An adult butterfly comes out of the case. It has wings.' },
      ] },
    mosquito: { name: 'mosquito', a: 'a mosquito', btn: 'Mosquito', first: 'What does the adult mosquito lay?', back: 'The adult mosquito lays eggs in still water, and the life cycle starts again.',
      stages: [
        { id: 'egg', name: 'egg', say: 'A mosquito lays its eggs in still water.' },
        { id: 'larva', name: 'larva', say: 'A larva hatches out of each egg. It wriggles about in the water.' },
        { id: 'pupa', name: 'pupa', say: 'The larva becomes a pupa. It stays in the water and does not eat.' },
        { id: 'adult', name: 'adult', say: 'An adult mosquito comes out of the pupa and flies away.' },
      ] },
    cockroach: { name: 'cockroach', a: 'a cockroach', btn: 'Cockroach', first: 'What does the adult cockroach lay?', back: 'The adult cockroach lays eggs, and the life cycle starts again.',
      stages: [
        { id: 'egg', name: 'egg', say: 'A cockroach lays its eggs in a small, hard case.' },
        { id: 'nymph', name: 'nymph', say: 'A young cockroach hatches out of the case. It eats and grows.' },
        { id: 'adult', name: 'adult', say: 'The young cockroach grows into an adult cockroach.' },
      ] },
    frog: { name: 'frog', a: 'a frog', btn: 'Frog', first: 'What does the adult frog lay?', back: 'The adult frog lays eggs in a pond, and the life cycle starts again.',
      stages: [
        { id: 'egg', name: 'egg', say: 'A frog lays its eggs in a pond. They are in a soft jelly.' },
        { id: 'tadpole', name: 'tadpole', say: 'A tadpole hatches out of each egg. It has a tail and lives in the water.' },
        { id: 'young', name: 'young frog', say: 'The tadpole grows legs, and its tail gets shorter. It is a young frog.' },
        { id: 'adult', name: 'adult', say: 'The tail is gone. The adult frog can live on land and in water.' },
      ] },
    chicken: { name: 'chicken', a: 'a chicken', btn: 'Chicken', first: 'What does the adult hen lay?', back: 'The adult hen lays eggs, and the life cycle starts again.',
      stages: [
        { id: 'egg', name: 'egg', say: 'A hen lays an egg. She sits on it to keep it warm.' },
        { id: 'chick', name: 'chick', say: 'A chick hatches out of the egg.' },
        { id: 'adult', name: 'adult', say: 'The chick grows into an adult chicken: a hen or a rooster.' },
      ] },
    plant: { name: 'bean plant', a: 'a bean plant', btn: 'Bean plant', first: 'What do the pods of the adult plant hold?', back: 'A seed from a pod is planted, and the life cycle starts again.',
      stages: [
        { id: 'seed', name: 'seed', say: 'A green bean seed is planted in the soil and watered.' },
        { id: 'seedling', name: 'seedling', say: 'The seed starts to grow. A root grows down, and a shoot grows up.' },
        { id: 'young', name: 'young plant', say: 'The young plant grows taller, with more leaves.' },
        { id: 'adult', name: 'adult plant', say: 'The adult plant has flowers. The flowers make fruits: bean pods, with seeds inside.' },
      ] },
  };
  const stageOf = (key) => { const [c, s] = key.split(':'); return CYCLES[c].stages.find((x) => x.id === s); };

  /* ---------- the ring: stages on an ellipse, joined by arrows (viewBox 340 wide) ---------- */
  const CX = 170, CY = 124, RX = 112, RY = 84, NR = 32;
  const geom = (n) => Array.from({ length: n }, (_, i) => {
    const d = -90 + (i * 360) / n, r = (d * Math.PI) / 180;
    return { x: f(CX + RX * Math.cos(r)), y: f(CY + RY * Math.sin(r)), bottom: Math.abs(d - 90) < 1, side: Math.abs(d) < 1 ? 'r' : Math.abs(d - 180) < 1 ? 'l' : '' };
  });
  /** The arrow from stage i to the next one, along the ring, stopping short of both. */
  const arrow = (n, i) => {
    const P = geom(n), A = P[i], B = P[(i + 1) % n], d0 = -90 + (i * 360) / n, pts = [];
    for (let d = d0; d <= d0 + 360 / n + 0.01; d += 1.5) {
      const r = (d * Math.PI) / 180, x = CX + RX * Math.cos(r), y = CY + RY * Math.sin(r);
      if (Math.hypot(x - A.x, y - A.y) > NR + 9 && Math.hypot(x - B.x, y - B.y) > NR + 10) pts.push([x, y]);
    }
    if (pts.length < 3) return '';
    const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 3];
    const t = Math.atan2(ey - py, ex - px);
    const h = (s) => `${f(ex - 10 * Math.cos(t + s))} ${f(ey - 10 * Math.sin(t + s))}`;
    return `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}M${h(0.55)}L${f(ex)} ${f(ey)}L${h(-0.55)}`;
  };
  const heightOf = (C) => Math.ceil(Math.max(...geom(C.stages.length).map((p, i) => (p.bottom || p.side ? p.y + NR + 6 : p.y + NR + 24 + (C.stages[i].sub ? 16 : 0)))));
  /** One stage: its circle, its picture (or a question mark) and its name. Names sit on the inside of the ring
      wherever an arrow would cross them: above the bottom stage, and beside a stage at the left or right
      (there, a name of two words takes two lines). Elsewhere the name sits below. */
  const nodeSVG = (p, key, cls, attrs, clip) => {
    const s = key ? stageOf(key) : null;
    let lab = '';
    if (s && p.side) {
      const lines = s.name.split(' ').map((t) => ['lc-lab', t]).concat(s.sub ? [['lc-sub', s.sub]] : []);
      const x = p.side === 'r' ? -(NR + 7) : NR + 7, y0 = 5 - (lines.length - 1) * 8;
      lab = lines.map(([c, t], j) => `<text class="${c}" x="${x}" y="${y0 + j * 16}" style="text-anchor:${p.side === 'r' ? 'end' : 'start'}">${esc(t)}</text>`).join('');
    } else if (s) {
      const ly = p.bottom ? -(NR + 10) - (s.sub ? 16 : 0) : NR + 18;
      lab = `<text class="lc-lab" y="${ly}">${esc(s.name)}</text>${s.sub ? `<text class="lc-sub" y="${ly + 16}">${esc(s.sub)}</text>` : ''}`;
    }
    const inner = s ? `<g class="lc-ic" clip-path="url(#${clip})">${ICON[key]}</g>` : (/\bqm\b/.test(cls) ? '<text class="lc-q" y="1">?</text>' : '');
    return `<g class="lc-n ${cls}" transform="translate(${p.x} ${p.y})" ${attrs}><circle class="lc-node" r="${NR}"/>${inner}${lab}</g>`;
  };
  const iconSVG = (key) => `<svg class="pic-svg" viewBox="-32 -32 64 64" aria-hidden="true" focusable="false"><circle class="lc-node" r="31"/>${ICON[key]}</svg>`;

  /* ---------- lc-cycle ----------
     cfg: cycle 'butterfly' | 'mosquito' | 'cockroach' | 'frog' | 'chicken' | 'plant'
          mode 'show' (default; a picture: mark <index> rings a stage, q <index> hides one behind a "?",
                loop: true lights the arrow back to the start),
               'step' (a picture to explore: Back, Next, or tap a stage; start <index>),
               'place' (marked: hide [indices] (default every stage but the first) become empty spaces;
                tap a card to put it in the glowing space; extra ['cycle:stage'] adds cards that do not
                belong; wrong { 'cycle:stage': 'message' }).
     In the Play tab (free): a row of living things to choose from, then step through. */
  let uid = 0;
  S.widget('lc-cycle', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const mode = free ? 'step' : cfg.static ? 'show' : cfg.mode === 'place' && !ctx.figure ? 'place' : cfg.mode === 'step' ? 'step' : 'show';
    const clip = `lc-clip-${++uid}`;
    let cid = CYCLES[cfg.cycle] ? cfg.cycle : 'butterfly';
    let C = CYCLES[cid], n = C.stages.length;
    const keyOf = (i) => `${cid}:${C.stages[i].id}`;
    const nameOf = (key) => stageOf(key).name;
    const live = mode !== 'show';
    const w = el('div', `lc${live ? ' live' : ''}`);
    w.innerHTML = `${free ? `<div class="lc-pick" role="group" aria-label="Choose a living thing">${Object.keys(CYCLES).map((c) => `<button type="button" data-c="${c}" aria-pressed="false">${esc(CYCLES[c].btn)}</button>`).join('')}</div>` : ''}<svg class="pic-svg lc-svg" role="${live ? 'group' : 'img'}"></svg>${live ? '<div class="lc-say" aria-live="polite"></div>' : ''}${mode === 'step' ? '<div class="lc-row" role="group" aria-label="Go through the stages"><button type="button" data-go="-1">Back</button><button type="button" class="go" data-go="1">Next</button></div>' : ''}${mode === 'place' ? '<div class="lc-tray" role="group" aria-label="Stages to put in the life cycle"></div>' : ''}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sayEl = w.querySelector('.lc-say'), tray = w.querySelector('.lc-tray');
    const say = (t, aloud) => { if (!sayEl) return; sayEl.textContent = t; if (aloud && S.pref('readAloud', false)) S.speak(t); };

    /* step */
    let k = Math.max(0, Math.min(cfg.start || 0, n));
    const stepLine = () => (k < n ? `Stage ${k + 1}, the ${C.stages[k].name}. ${C.stages[k].say}` : C.back);
    /* place */
    const hidden = mode === 'place' ? (cfg.hide || C.stages.map((_, i) => i).filter((i) => i > 0)).slice().sort((a, b) => a - b) : [];
    const placed = {};
    let marks = {}, target = hidden.length ? hidden[0] : -1, locked = false, fresh = -1;
    const cards = S.shuffled(hidden.map(keyOf).concat(cfg.extra || []), `${cid}|${hidden.join(',')}|${(cfg.extra || []).join(',')}`).map(([key]) => key);
    const nextEmpty = (from) => { const e = hidden.filter((h) => h > from).concat(hidden.filter((h) => h <= from)).find((h) => !placed[h]); return e == null ? -1 : e; };

    function ariaNode(i, key) {
      if (mode === 'step') return key ? `Stage ${i + 1}, the ${nameOf(key)}` : `Stage ${i + 1}, not seen yet`;
      if (!hidden.includes(i)) return `The ${nameOf(key)}`;
      return key ? `The ${nameOf(key)}. Tap to take it out.` : `An empty space${i === target ? ', glowing' : ''}. Tap to choose it.`;
    }
    function paint() {
      const P = geom(n);
      svg.setAttribute('viewBox', `0 0 340 ${heightOf(C)}`);
      let arrows = '', nodes = '';
      for (let i = 0; i < n; i++) {
        let cls = 'lc-arr';
        const to = (i + 1) % n;
        if (mode === 'step') cls += to === 0 ? (k === n ? ' on' : ' faint') : to === k ? ' on' : to < k ? '' : ' faint';
        else if (mode === 'show' && cfg.loop && to === 0) cls += ' on';
        arrows += `<path class="${cls}" d="${arrow(n, i)}"/>`;
      }
      P.forEach((p, i) => {
        let key = keyOf(i), cls = '';
        if (mode === 'show') { if (cfg.q === i) { key = null; cls = 'empty qm'; } if (cfg.mark === i) cls += ' mark'; }
        else if (mode === 'step') { if (i > k) { key = null; cls = 'empty'; } if (i === k) cls += ' cur'; }
        else if (hidden.includes(i)) {
          key = placed[i] || null;
          cls = key ? `filled ${marks[i] || ''}${i === fresh ? ' new' : ''}` : `empty qm${i === target && !locked ? ' target' : ''}`;
        }
        const attrs = live ? `data-i="${i}" role="button" tabindex="${locked ? -1 : 0}" aria-label="${esc(ariaNode(i, key))}"` : '';
        nodes += nodeSVG(p, key, cls, attrs, clip);
      });
      svg.innerHTML = `<defs><clipPath id="${clip}"><circle r="${NR - 1.5}"/></clipPath></defs>${n === 3 ? `<text class="lc-mid" x="${CX}" y="${CY + 6}">${esc(C.name)}</text>` : ''}${arrows}${nodes}`;
      const names = C.stages.map((s, i) => (mode === 'show' && cfg.q === i ? 'a missing stage' : s.name));
      svg.setAttribute('aria-label', `The life cycle of ${C.a}: ${names.join(', ')}, then back to the ${names[0]}.`);
      if (mode === 'step') {
        const bk = w.querySelector('[data-go="-1"]'), nx = w.querySelector('[data-go="1"]');
        bk.disabled = k === 0;
        nx.textContent = k === n ? 'Start again' : 'Next';
      }
      w.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === cid)));
      if (tray) tray.querySelectorAll('.lc-card').forEach((b) => { const used = Object.values(placed).includes(b.dataset.key); b.classList.toggle('used', used); b.tabIndex = used || locked ? -1 : 0; });
    }

    function tapNode(i) {
      if (locked) return;
      if (mode === 'step') { k = i; S.sfx('tap'); paint(); say(stepLine(), true); return; }
      if (mode !== 'place') return;
      S.sfx('tap');
      if (!hidden.includes(i)) { say(`This is the ${C.stages[i].name}. It stays where it is.`, true); return; }
      fresh = -1; marks = {};
      if (placed[i]) { const nm = nameOf(placed[i]); delete placed[i]; target = i; say(`You took the ${nm} out. Tap a card to fill the space.`, true); }
      else { target = i; say('This space is glowing now. Tap a card to put a stage in it.', true); }
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (ev) => { const g = ev.target.closest('.lc-n[data-i]'); if (g) tapNode(+g.dataset.i); });
    // Enter or Space on a stage acts on that stage, not on the lesson's Check button.
    svg.addEventListener('keydown', (ev) => {
      const g = ev.target.closest('.lc-n[data-i]');
      if (!g || (ev.key !== 'Enter' && ev.key !== ' ')) return;
      ev.preventDefault(); ev.stopPropagation();
      const i = +g.dataset.i; tapNode(i);
      const again = svg.querySelector(`[data-i="${i}"]`); if (again) again.focus({ preventScroll: true });
    });
    w.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
      const d = +b.dataset.go;
      k = d > 0 && k === n ? 0 : Math.max(0, Math.min(n, k + d));
      S.sfx('tap'); paint(); say(stepLine(), true);
    }));
    w.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => {
      cid = b.dataset.c; C = CYCLES[cid]; n = C.stages.length; k = 0;
      S.sfx('tap'); paint(); say(stepLine(), true);
    }));
    if (tray) {
      tray.innerHTML = cards.map((key) => `<button type="button" class="lc-card" data-key="${key}" aria-label="Put in the ${esc(nameOf(key))}">${iconSVG(key)}<span>${esc(nameOf(key))}</span></button>`).join('');
      tray.addEventListener('click', (ev) => {
        const b = ev.target.closest('.lc-card'); if (!b || locked || b.classList.contains('used')) return;
        if (target < 0) { S.sfx('tap'); say('Every space is full. Tap a stage in the circle to take it out.', true); return; }
        const key = b.dataset.key, i = target, prev = (i - 1 + n) % n;
        const pk = hidden.includes(prev) ? placed[prev] : keyOf(prev);
        placed[i] = key; fresh = i; marks = {};
        say(i === 0 ? `You put the ${nameOf(key)} at the top.` : pk ? `You put the ${nameOf(key)} after the ${nameOf(pk)}.` : `You put the ${nameOf(key)} in a space.`, true);
        target = nextEmpty(i);
        S.sfx('tap'); paint(); ctx.changed();
        const nb = tray.querySelector('.lc-card:not(.used)'); if (nb && b === document.activeElement) nb.focus({ preventScroll: true });
      });
    }
    paint();
    say(mode === 'step' ? stepLine() : 'Tap a card. It goes into the glowing space.');

    return {
      speak: () => (mode === 'place' ? `${sayEl.textContent} The cards are: ${cards.map(nameOf).join(', ')}.` : sayEl ? sayEl.textContent : ''),
      ready: () => mode !== 'place' || hidden.every((i) => placed[i]),
      check() {
        if (mode !== 'place') return { ok: true };
        marks = {};
        let bad = -1;
        hidden.forEach((i) => { const ok = placed[i] === keyOf(i); marks[i] = ok ? 'good' : 'bad'; if (!ok && bad < 0) bad = i; });
        fresh = -1; paint();
        if (bad < 0) { say(`Every stage of ${C.a} is in its place.`); return { ok: true }; }
        const p = placed[bad];
        let msg;
        if (cfg.wrong && cfg.wrong[p]) msg = cfg.wrong[p];
        else if (p.split(':')[0] !== cid) msg = `A ${C.name} has no ${nameOf(p)} stage. Which stage belongs here?`;
        else if (bad === 0) msg = `The ${nameOf(p)} is not in the right place. ${C.first}`;
        else msg = `The ${nameOf(p)} is not in the right place. What comes after the ${C.stages[bad - 1].name}?`;
        say('The stages with a red ring need another look.');
        return { ok: false, msg };
      },
      retry() {
        hidden.forEach((i) => { if (marks[i] === 'bad') delete placed[i]; });
        marks = {}; fresh = -1; target = nextEmpty(-1);
        paint(); say('Tap a card. It goes into the glowing space.');
      },
      reveal() {
        if (mode !== 'place') return;
        hidden.forEach((i) => { placed[i] = keyOf(i); marks[i] = 'good'; });
        target = -1; fresh = -1; paint();
        say(`Here is the life cycle of ${C.a}.`);
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes for the pic widget (viewBox 0 0 340 172) ---------- */
  S.scene('lc-pupa', `${stem('M8 40C80 30 210 26 332 40')}${leaf(60, 34, -150, 44, 11)}${leaf(112, 31, -35, 46, 11)}${leaf(232, 29, -140, 46, 11)}${leaf(288, 34, -30, 42, 10)}${leaf(176, 28, -78, 28, 7)}
    ${big(170, 98, 2.4, `<path class="ink" d="M0 -29v10"/>${PUPA}`)}`);
  const larvaAt = (x, y, k) => big(x, y, k, '<path class="ink" d="M0 0L-2 6C-3 12 -5 18 -7 22"/><circle class="dot" cx="-8" cy="25" r="3.4"/><path class="ink" d="M-3 9l4 -1M-4 15l-4 -1"/>');
  const pupaAt = (x, y, k) => big(x, y, k, '<circle class="dot" cx="0" cy="7" r="7"/><path class="ink" d="M5 11C8 17 6 22 -1 24"/><path class="ink" d="M-2 0l-1 -2M2 0l1 -2"/>');
  S.scene('lc-pail', `${G}<path class="ink" d="M42 58C42 6 178 6 178 58"/>
    <path class="paper" d="M40 54H180L166 158H54Z"/><path class="lc-water" d="M43.6 80H176.4L166 158H54Z"/><path class="lc-wave" d="M46 80${'q4 -3 8 0t8 0'.repeat(8)}"/>
    ${larvaAt(76, 80, 1.3)}${pupaAt(98, 80, 1.3)}${larvaAt(124, 80, 1.3)}${pupaAt(146, 80, 1.3)}${larvaAt(164, 80, 1.1)}
    <path class="ink" d="M40 54H180L166 158H54Z"/><rect class="paper" x="36" y="50" width="148" height="8" rx="3"/>
    <path class="paper" d="M206 142H322L314 158H214Z"/><path class="lc-water" d="M210 144H318L315 151H213Z"/>
    <path class="paper" d="M236 144L228 88H300L292 144Z"/><rect class="paper" x="222" y="80" width="84" height="12" rx="2"/>
    ${stem('M264 80C263 60 266 44 264 30')}${leaf(264, 64, 200, 30, 7)}${leaf(264, 56, -22, 30, 7)}${leaf(264, 40, -60, 22, 6)}${leaf(264, 40, 238, 22, 6)}`);
  const FISH = '<path class="kin" d="M-30 0C-16 -20 16 -20 30 0C16 20 -16 20 -30 0Z"/><path class="kin" d="M28 0L48 -14V14Z"/><path class="ink" d="M-30 0C-16 -20 16 -20 30 0C16 20 -16 20 -30 0ZM28 0L48 -14V14Z"/><circle class="dot" cx="-18" cy="-4" r="2.6"/><path class="ink" d="M-6 -10q5 10 0 20" opacity=".7"/>';
  S.scene('lc-tadfish', `<rect class="lc-water" x="10" y="26" width="320" height="140" rx="8"/><path class="lc-wave" d="M16 26${'q5 -3.5 10 0t10 0'.repeat(15)}"/>
    ${big(98, 92, 2.6, TADPOLE)}${big(236, 92, 1.3, FISH)}${label(104, 152, 'tadpole')}${label(244, 152, 'fish')}`);
  S.scene('lc-young', `${G}${big(70, 118, 1.55, HEN)}${big(136, 133, 0.95, CHICK)}
    <path class="ink" d="M170 30V150" opacity=".35" style="stroke-dasharray:4 6"/>
    ${big(236, 124, 1.4, FROG)}<rect class="lc-water" x="268" y="126" width="62" height="34" rx="6"/>${big(298, 144, 0.75, TADPOLE)}
    ${label(92, 28, 'hen and chick')}${label(254, 28, 'frog and tadpole')}`);
  const HOPPER = (wings) => `<path class="ink" d="M-4 4L-18 -16L-40 8M8 6L4 18M16 6L20 18"/>
    <path class="dye" d="M-34 0C-34 -8 -12 -11 10 -9C20 -8 26 -5 26 1C26 7 18 9 8 9C-12 9 -34 8 -34 0Z"/>
    ${wings ? '<path class="fill" d="M-34 -3C-14 -15 10 -14 18 -8C6 -4 -14 -1 -34 -3Z"/>' : ''}
    <circle class="dye" cx="26" cy="-1" r="8.5"/><circle class="dot" cx="29" cy="-3" r="2"/><path class="ink" d="M30 -8C36 -20 44 -26 54 -28"/>`;
  S.scene('lc-hopper', `${G}${big(84, 132, 1.1, HOPPER(false))}${big(232, 122, 1.8, HOPPER(true))}${label(88, 40, 'young')}${label(236, 40, 'adult')}`);
  const SILKWORM = `${[-20, -13.5, -7, -0.5, 6, 12.5].map((x, i) => `<circle class="paper" cx="${x}" cy="${i % 2 ? -0.5 : 0}" r="6.6"/>`).join('')}<circle class="paper" cx="20" cy="-4" r="7"/><circle class="dot" cx="23" cy="-6" r="1.5"/>`;
  S.scene('lc-silk', `<path class="dye" d="M170 160C110 150 50 120 60 76C66 46 104 34 132 52C146 30 182 26 196 46C226 30 276 40 282 78C290 124 230 150 170 160Z"/>
    <path class="ink" d="M170 160C170 120 168 84 164 50M168 120C140 112 110 100 86 82M167 96C190 86 220 74 252 66M168 136C196 128 232 116 262 102" opacity=".5"/>
    ${big(118, 88, 1.5, SILKWORM)}${big(228, 112, 1.5, SILKWORM)}`);
  const DUCK = (k) => `<path class="${k ? 'lc-chick' : 'paper'}" d="M-30 6C-30 -6 -14 -10 4 -8C8 -18 20 -21 27 -14C31 -9 29 -3 24 0C26 12 14 20 -6 20C-20 20 -30 14 -30 6Z"/>
    <path class="lc-beak" d="M29 -14l12 3-12 4z"/><circle class="dot" cx="21" cy="-13" r="2"/><path class="ink" d="M-18 4q12 8 26 0" opacity=".6"/>`;
  S.scene('lc-duck', `<path class="lc-water" d="M150 160C170 128 240 120 330 126V166H150Z"/><path class="lc-wave" d="M200 132q8 -4 16 0t16 0t16 0t16 0t16 0t16 0"/>${G.replace('x2="330"', 'x2="160"')}
    ${big(92, 130, 1.5, DUCK(false))}${big(172, 148, 0.55, DUCK(true))}${big(214, 140, 0.55, DUCK(true))}${big(256, 144, 0.55, DUCK(true))}`);
  const MANGO = (x, y, r) => `<path class="ink" d="M${x} ${y - 13}v-7"/><ellipse class="lc-wing" cx="${x}" cy="${y}" rx="8" ry="12" transform="rotate(${r} ${x} ${y})"/>`;
  S.scene('lc-mango', `${G}<path class="lc-brown" d="M156 160C162 132 164 108 162 88H180C178 108 180 132 186 160Z"/><path class="lc-brown" d="M170 116C190 104 206 96 222 92L224 98C210 104 194 112 178 124Z"/>
    <path class="dye" d="M74 74C62 52 82 26 110 32C118 10 156 2 176 18C198 4 236 14 238 38C264 42 272 72 250 84C240 100 210 102 196 92C184 104 150 104 138 92C116 102 82 96 74 74Z"/>
    ${MANGO(108, 96, 10)}${MANGO(130, 102, -8)}${MANGO(200, 102, 6)}${MANGO(226, 94, -12)}${MANGO(168, 98, 0)}`);
  S.scene('lc-sprout', `<rect class="soft" x="20" y="94" width="300" height="72" rx="4"/><line class="ground" x1="20" y1="94" x2="320" y2="94"/>
    ${stem('M176 104C184 82 178 62 170 44')}${leaf(170, 46, -38, 34, 9)}${leaf(170, 46, 218, 34, 9)}
    <g class="lc-big">${BEAN(170, 112, 2)}</g><path class="ink" d="M166 126q-5 14 -3 34M164 140l-14 8M163 151l12 7M165 133l11 7"/><path class="ink" d="M118 150L150 140" opacity=".6"/>${label(98, 156, 'root')}<path class="ink" d="M236 64L192 72" opacity=".6"/>${label(260, 68, 'shoot')}`);
  S.scene('lc-seedegg', `${G}<g class="lc-big">${BEAN(96, 132, 3.2)}</g><ellipse class="paper" cx="244" cy="104" rx="38" ry="50"/><path class="ink" d="M226 76q8 -12 20 -14" opacity=".4"/>
    ${label(96, 40, 'seed')}${label(244, 40, 'egg')}`);

  /* ---------- figures used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const ring = (cycle, o) => Object.assign({ type: 'lc-cycle', cycle }, o || {});
  const steps = (cycle, start) => ({ type: 'lc-cycle', cycle, mode: 'step', start: start || 0 });
  const build = (cycle, hide, o) => ({ type: 'widget', widget: Object.assign({ type: 'lc-cycle', cycle, mode: 'place', hide }, o || {}) });

  window.Studio.topic({
    id: 's-cycles', subject: 'science', title: 'Life cycles',
    unit: 'Cycles',
    blurb: 'Follow living things through the stages of their lives, from egg or seed to adult, and round again. Compare life cycles with three stages and with four.',
    badge: { name: 'Cycle tracker', glyph: 'week' },
    lessons: [
      {
        id: 'butterfly', title: 'What a life cycle is', mins: 5,
        goal: 'Name the stages in a butterfly’s life, and say why it is called a life cycle.',
        screens: [
          { type: 'choice', fig: steps('butterfly'),
            text: 'Mei found a tiny egg on a lime leaf. She watched it for some weeks. Tap Next to see what happened.',
            ask: 'What hatched out of the egg?', options: ['A caterpillar', 'A butterfly', 'A pupa'], answer: 0,
            wrong: { 1: 'The butterfly comes much later. Look at the stage straight after the egg.', 2: 'The pupa comes later. Look at the stage straight after the egg.' },
            hint: 'Tap Next once, and look at the new picture.',
            why: 'A tiny caterpillar hatched out of the egg. It ate leaves and grew bigger.' },
          { type: 'say', title: 'Stages',
            text: `Egg, caterpillar, pupa, adult. Each one is a ${term('stage')}: a part of the butterfly’s life. The caterpillar is also called the ${term('larva')}.`,
            fig: ring('butterfly') },
          { type: 'choice', fig: pic('lc-pupa', 'A pupa hanging very still under a twig with leaves'),
            text: 'Ben sees a pupa under a twig. For days, it does not move or eat.',
            ask: 'What is happening inside the pupa?', options: ['Its body is changing into a butterfly', 'Nothing, because it is dead', 'Nothing, because it is asleep'], answer: 0,
            wrong: { 1: 'A dead pupa would never change again. Think about what comes out of it later.', 2: 'It does keep still, like a sleeping animal. But think about what comes out of it later.' },
            hint: 'Think about what comes out of the pupa later.',
            why: 'The pupa is alive. Inside its case, the body of the caterpillar changes into a butterfly.' },
          { type: 'choice', fig: ring('butterfly'),
            text: 'Siti says the caterpillar and the butterfly are two different animals.',
            ask: 'Is Siti right?', keep: true,
            options: ['Yes, they look too different to be one animal', 'No, it is one animal at different stages', 'Yes, a caterpillar is a kind of worm'], answer: 1,
            wrong: { 0: 'They do look very different. Follow the arrows: where does the butterfly come from?', 2: 'A caterpillar is long, like a worm. Follow the arrows: what does it become?' },
            hint: 'Follow the arrows from the caterpillar.',
            why: 'The caterpillar becomes a pupa, and the pupa becomes a butterfly. It is one animal, at different stages of its life.' },
          { type: 'choice', fig: steps('butterfly', 3),
            text: 'The adult butterfly lays eggs on a leaf.',
            ask: 'What will hatch out of these eggs?', options: ['Caterpillars', 'Small butterflies', 'Pupa cases'], answer: 0,
            wrong: { 1: 'Many young animals look like small adults, but not this one. Think back to Mei’s egg.', 2: 'A pupa is made later, by a big caterpillar. Think back to Mei’s egg.' },
            hint: 'What hatched out of Mei’s egg?',
            why: 'Caterpillars hatch out of the eggs. Then the same stages happen all over again.' },
          { type: 'say', title: 'Life cycle',
            text: `A ${term('life cycle')} is the stages a living thing goes through to become an adult. The adult reproduces, and the stages start again.`,
            fig: ring('butterfly', { loop: true }) },
          Object.assign(build('butterfly', [1, 2]), {
            ask: 'Put the missing stages into the butterfly’s life cycle.',
            hint: 'Start at the egg. Follow the arrows round.',
            why: 'Egg, larva, pupa, adult. Then the adult lays eggs, and the cycle starts again.' }),
          { type: 'choice', fig: pic('lc-silk', 'Two silkworms on a big green leaf'),
            text: 'Ali keeps silkworms. A silkworm is the larva of a moth.',
            ask: 'Which stage will the silkworm become next?', options: ['A pupa', 'An adult moth', 'An egg'], answer: 0,
            wrong: { 1: 'The moth comes last. In the butterfly’s life cycle, what comes between the larva and the adult?', 2: 'Eggs are laid by the adult moth. What does a larva become?' },
            hint: 'A silkworm is a larva, like a caterpillar. What did the caterpillar become?',
            why: 'The silkworm grows big, then makes a case of silk around itself. Inside, it becomes a pupa. Later, an adult moth comes out.' },
          { type: 'write', text: 'The adult moth lays eggs. New silkworms hatch out of them.',
            ask: 'Why do we call this a life cycle? Finish the sentence.',
            starter: 'It is a cycle, because', need: [['again', 'repeat', 'repeats', 'starts', 'round', 'over', 'new', 'eggs']], min: 3,
            short: 'Add your reason. What happens after the moth lays eggs?',
            example: 'It is a cycle, because the stages start again when the adult lays eggs.',
            hint: 'What happens after the adult lays eggs?',
            why: 'When the adult lays eggs, the same stages happen again: egg, larva, pupa, adult. They go round and round.' },
        ],
        takeaways: ['A butterfly has four stages: egg, larva, pupa and adult.', 'The caterpillar and the butterfly are one animal, at different stages.', 'A life cycle starts again when the adult lays eggs.'],
        say: { prompt: 'In your own words: what is a life cycle?', ref: 'A life cycle is the stages a living thing goes through to become an adult. When the adult lays eggs or makes seeds, the stages start again.' },
      },
      {
        id: 'stages', title: 'Three stages or four', mins: 5,
        goal: 'Compare life cycles with four stages, like the mosquito, and with three, like the cockroach.',
        screens: [
          { type: 'choice', fig: steps('mosquito'),
            text: 'Ravi saw tiny wriggling things in a pail of rainwater. Tap Next to see what they grow into.',
            ask: 'What are the wriggling things?', options: ['Young mosquitoes', 'Small fish', 'Worms'], answer: 0,
            wrong: { 1: 'They do live in water, like fish. Tap Next until you reach the last stage.', 2: 'They do wriggle, like worms. Tap Next until you reach the last stage.' },
            hint: 'Tap Next until you reach the adult.',
            why: 'Each wriggler is a mosquito larva. It becomes a pupa, and then an adult mosquito.' },
          { type: 'multi', fig: ring('mosquito'),
            text: 'A mosquito has four stages, like a butterfly: egg, larva, pupa and adult.',
            ask: 'Which stages live in the water?', options: ['The larva', 'The pupa', 'The adult'], answers: [0, 1],
            hint: 'Look for water in each picture.',
            why: 'The larva and the pupa live in the water. The adult flies about.' },
          { type: 'choice', fig: pic('lc-pail', 'A pail and a flower pot plate holding still water. Mosquito larvae wriggle in the pail.'),
            text: `Water that stays still for days is called ${term('stagnant water')}. Mosquitoes lay their eggs in it.`,
            ask: 'Why do we tip out stagnant water from pails and flower pot plates?', options: ['So mosquito larvae cannot grow in it', 'So the water does not smell', 'So the pails stay clean'], answer: 0,
            wrong: { 1: 'Old water can smell. But think about what lives in it, and what it grows into.', 2: 'Clean pails are nice. But think about what lives in the water.' },
            hint: 'Which stages of the mosquito need water?',
            why: 'The larva and the pupa can only live in water. With no stagnant water, they cannot grow into adults, so there are fewer mosquitoes.' },
          { type: 'choice', fig: steps('cockroach'),
            text: 'Now look at a cockroach. Tap Next to see each stage.',
            ask: 'How is the young cockroach different from the adult?', options: ['It is smaller, and has no wings', 'It is a larva, like a caterpillar', 'It has no legs yet'], answer: 0,
            wrong: { 1: 'A caterpillar looks nothing like a butterfly. Does the young cockroach look like the adult?', 2: 'Look closely at the young cockroach, and count its legs.' },
            hint: 'Compare the young cockroach with the adult. What is missing?',
            why: 'The young cockroach looks like the adult, but it is smaller and has no wings.' },
          { type: 'say', title: 'Nymph',
            text: `A young cockroach is called a ${term('nymph')}. It looks like the adult, but it has no wings. A cockroach has only three stages: egg, nymph, adult.`,
            fig: ring('cockroach') },
          { type: 'choice',
            text: 'Butterflies, mosquitoes and cockroaches are all insects. Ali says every insect has four stages.',
            ask: 'Is Ali right?', keep: true,
            options: ['Yes, every insect has a pupa', 'Yes, the nymph is a kind of pupa', 'No, a cockroach has only three stages'], answer: 2,
            wrong: { 0: 'The butterfly and the mosquito have a pupa. Count the stages of the cockroach.', 1: 'A pupa keeps still and does not eat. Does a nymph run about and eat?' },
            hint: 'Count the stages of the cockroach.',
            why: 'A cockroach is an insect with only three stages. It has no larva and no pupa.' },
          Object.assign(build('cockroach', [1, 2], { extra: ['butterfly:pupa', 'butterfly:larva'],
            wrong: { 'butterfly:pupa': 'A cockroach has no pupa stage. Which young one looks like the adult?', 'butterfly:larva': 'A cockroach has no larva stage. Which young one looks like the adult?' } }), {
            ask: 'Put the cockroach’s stages into its life cycle. Some cards do not belong.',
            hint: 'Which young one hatches out of a cockroach’s eggs?',
            why: 'Egg, nymph, adult. A cockroach has no larva and no pupa.' }),
          { type: 'choice', fig: pic('lc-hopper', 'A young grasshopper with no wings, next to an adult grasshopper with wings'),
            text: 'A young grasshopper hatches out of an egg. It looks like the adult, but it has no wings.',
            ask: 'How many stages does a grasshopper have?', options: ['Three: egg, nymph, adult', 'Four: egg, larva, pupa, adult', 'Two: egg, adult'], answer: 0,
            wrong: { 1: 'A larva looks nothing like the adult. Does this young grasshopper look like the adult?', 2: 'The young one that hatches is a stage too. Count it.' },
            hint: 'Which insect has young that look like the adult, with no wings?',
            why: 'The young grasshopper is a nymph, like a young cockroach. So it has three stages: egg, nymph, adult.' },
          { type: 'write', text: 'Ben thinks a grasshopper has a pupa stage, like a butterfly.',
            ask: 'Finish the sentence to tell Ben about the grasshopper’s life cycle.',
            starter: 'A grasshopper has', need: [['three', '3', 'nymph', 'nymphs']], min: 3,
            short: 'Add the stages, or say how many there are.',
            example: 'A grasshopper has three stages: egg, nymph and adult. It has no pupa.',
            hint: 'Count the stages. What is the young one called?',
            why: 'A grasshopper has three stages: egg, nymph and adult. Like the cockroach, it has no pupa.' },
        ],
        takeaways: ['A mosquito has four stages, and its larva and pupa live in water.', 'We tip out stagnant water, so mosquitoes cannot grow in it.', 'A cockroach has three stages: egg, nymph and adult.'],
        say: { prompt: 'In your own words: how is a cockroach’s life cycle different from a mosquito’s?', ref: 'A cockroach has three stages: egg, nymph and adult, and the nymph looks like the adult. A mosquito has four stages: egg, larva, pupa and adult, and its larva looks nothing like the adult.' },
      },
      {
        id: 'frog', title: 'The frog and the chicken', mins: 5,
        goal: 'Tell the stages of a frog and a chicken, and compare young that look like the adult with young that do not.',
        screens: [
          { type: 'choice', fig: steps('frog'),
            text: 'Siti found frog eggs in a pond. Tap Next to watch them change.',
            ask: 'What hatched out of the frog eggs?', options: ['Tadpoles', 'Tiny frogs', 'Small fish'], answer: 0,
            wrong: { 1: 'The frog shape comes later. Look at the stage straight after the eggs.', 2: 'They do swim with a tail, like fish. Tap through: what do they grow into?' },
            hint: 'Tap Next once, and look at what hatched.',
            why: 'Tadpoles hatched out of the eggs. A tadpole has a tail, and lives in the water.' },
          { type: 'choice', fig: pic('lc-tadfish', 'A tadpole and a small fish swimming side by side'),
            text: 'A tadpole swims with its tail, like a fish.',
            ask: 'Is a tadpole a fish?', keep: true,
            options: ['Yes, because it lives in water', 'No, it is a young frog', 'Yes, because it has a tail'], answer: 1,
            wrong: { 0: 'Many animals live in water. What does a tadpole grow into?', 2: 'A tail is one clue, but it is not enough. What does a tadpole grow into?' },
            hint: 'What does a tadpole grow into?',
            why: 'A tadpole is a young frog. It grows legs, loses its tail and becomes a frog. A fish stays a fish all its life.' },
          { type: 'order', text: 'Look at the tail and the legs.', ask: 'Put the frog’s stages in order.',
            items: ['Eggs in jelly', 'A tadpole with a long tail', 'A young frog with legs and a short tail', 'An adult frog with no tail'],
            hint: 'What happens to the tail as the frog grows?',
            why: 'Eggs, tadpole, young frog, adult. The tadpole grows legs, and its tail gets shorter until it is gone.' },
          { type: 'choice', fig: steps('chicken'),
            text: 'Now a chicken. Tap Next to see each stage.',
            ask: 'How many stages does a chicken have?', options: ['3', '4', '2'], answer: 0, cols: true, big: true,
            wrong: { 1: '4 is right for a frog. Count the chicken’s stages, one at a time.', 2: 'Count every stage, from the egg to the adult.' },
            hint: 'Tap through, and count each stage once.',
            why: 'A chicken has three stages: egg, chick and adult.' },
          { type: 'say', title: 'Like the adult, or not',
            text: 'A chick looks like a small hen. A tadpole looks nothing like a frog. Some young look like the adult. Some do not.',
            fig: pic('lc-young', 'A hen beside her chick, and a frog beside a tadpole') },
          { type: 'sort', ask: 'Does the young one look like the adult?', bins: ['Yes', 'No'],
            items: [['chick', 0], ['tadpole', 1], ['cockroach nymph', 0], ['caterpillar', 1], ['mosquito larva', 1], ['grasshopper nymph', 0]],
            hint: 'Picture each young one next to its parent.',
            why: 'A chick and a nymph look like the adult. A tadpole, a caterpillar and a mosquito larva do not.' },
          Object.assign(build('frog', [1, 2, 3]), {
            ask: 'Put the missing stages into the frog’s life cycle.',
            hint: 'Start at the eggs. Watch the tail and the legs.',
            why: 'Egg, tadpole, young frog, adult. The adult frog lays eggs, and the cycle starts again.' }),
          { type: 'choice', fig: pic('lc-duck', 'A duck with three ducklings beside a pond'),
            text: 'A duckling hatches out of an egg. It looks like a small duck.',
            ask: 'Which life cycle is the duck’s most like?', options: ['The chicken’s: egg, young, adult', 'The frog’s: egg, tadpole, young frog, adult', 'The butterfly’s: egg, larva, pupa, adult'], answer: 0,
            wrong: { 1: 'A duck swims in ponds, like a frog. But does a duckling look like a tadpole?', 2: 'A duck has wings, like a butterfly. But does it have a larva and a pupa?' },
            hint: 'Does the duckling look like the adult? Which animal was like that?',
            why: 'A duckling looks like the adult, as a chick does. So a duck’s life cycle is like a chicken’s: egg, duckling, adult.' },
          { type: 'write', text: 'Compare the duckling with the tadpole.',
            ask: 'Finish the sentence.',
            starter: 'A duckling looks like its parents, but a tadpole', need: [['not', 'nothing', 'different', 'doesn', 'doesn\'t', 'unlike']], min: 3,
            short: 'Add what is different about the tadpole.',
            example: 'A duckling looks like its parents, but a tadpole does not look like a frog.',
            hint: 'Picture a tadpole next to a frog.',
            why: 'A duckling looks like a small duck. A tadpole has a tail and no legs, so it does not look like a frog.' },
        ],
        takeaways: ['A frog has four stages: egg, tadpole, young frog and adult.', 'A tadpole is a young frog, not a fish.', 'A chicken has three stages, and a chick looks like the adult.'],
        say: { prompt: 'In your own words: how is a frog’s life cycle different from a chicken’s?', ref: 'A frog has four stages: egg, tadpole, young frog and adult, and a tadpole looks nothing like a frog. A chicken has three stages: egg, chick and adult, and a chick looks like the adult.' },
      },
      {
        id: 'plant', title: 'A plant’s life cycle', mins: 5,
        goal: 'Tell the stages in a plant’s life cycle, from seed to adult plant and back to seed.',
        screens: [
          { type: 'choice', fig: steps('plant'),
            text: 'Ravi planted a green bean seed and watered it. Tap Next to see it grow over some weeks.',
            ask: 'Where do the new seeds come from?', options: ['Pods that grow on the adult plant', 'The soil', 'The roots'], answer: 0,
            wrong: { 1: 'Seeds are planted in soil, but they do not come from it. Tap to the last stage and look closely.', 2: 'The roots stay under the soil. Tap to the last stage and look at what grows on the plant.' },
            hint: 'Tap Next until you reach the adult plant. What grows on it?',
            why: 'The adult plant has flowers. The flowers make fruits, the bean pods, and the pods hold new seeds.' },
          { type: 'say', title: 'Seedling',
            text: `When a seed starts to grow, it ${term('germinates')}. A root grows down and a shoot grows up. The tiny new plant is a ${term('seedling')}.`,
            fig: pic('lc-sprout', 'A bean seed in the soil, with a root growing down and a shoot growing up') },
          { type: 'order', ask: 'Put the stages of the bean plant in order.',
            items: ['Seed', 'Seedling', 'Young plant', 'Adult plant'],
            hint: 'Think about how big the plant is at each stage.',
            why: 'Seed, seedling, young plant, adult plant. The adult plant makes seeds, and the cycle starts again.' },
          { type: 'choice', fig: ring('plant', { mark: 3 }),
            text: 'Ravi’s bean plant has grown tall.',
            ask: 'How can Ravi tell that it is an adult plant?', options: ['It has flowers and fruits', 'It is taller than his hand', 'It has green leaves'], answer: 0,
            wrong: { 1: 'A young plant can be tall too. What can an adult plant make that a young plant cannot?', 2: 'The seedling and the young plant have green leaves too. What can an adult plant make?' },
            hint: 'What does the adult plant have that the young plant does not?',
            why: 'An adult plant makes flowers, and then fruits with seeds. That is how a plant reproduces.' },
          { type: 'choice', fig: ring('plant', { loop: true }),
            text: 'Ravi plants a seed from one of the pods.',
            ask: 'What will happen next?', options: ['It germinates, and the life cycle starts again', 'It grows straight into an adult plant', 'It grows into a different kind of plant'], answer: 0,
            wrong: { 1: 'Every bean plant goes through the same stages. What does a seed become first?', 2: 'This seed came from a bean plant. What kind of plant will it grow into?' },
            hint: 'Follow the arrow from the adult plant.',
            why: 'The seed germinates into a seedling, and the same stages happen again. That is why it is a life cycle.' },
          Object.assign(build('plant', [1, 3]), {
            ask: 'Put the missing stages into the bean plant’s life cycle.',
            hint: 'Start at the seed. Follow the arrows round.',
            why: 'Seed, seedling, young plant, adult plant. The adult plant makes seeds, and the cycle starts again.' }),
          { type: 'choice', fig: pic('lc-seedegg', 'A bean seed and a hen’s egg, side by side'),
            text: 'A plant’s life cycle starts with a seed.',
            ask: 'Which stage of a chicken is most like a seed?', options: ['The egg', 'The chick', 'The adult hen'], answer: 0,
            wrong: { 1: 'A chick has already hatched. Which stage does a chick grow inside?', 2: 'The hen makes eggs, as an adult plant makes seeds. Which stage does a chicken start from?' },
            hint: 'Which stage does a chicken’s life cycle start with?',
            why: 'A new plant grows from a seed, and a new chick grows inside an egg. Both start a new life cycle.' },
          { type: 'choice', fig: pic('lc-mango', 'A big mango tree with mangoes hanging from it'),
            text: 'A mango tree is very big. It goes through the same stages as the bean plant.',
            ask: 'Which stage is a mango tree that has fruits?', options: ['An adult plant', 'A young plant', 'A seedling'], answer: 0,
            wrong: { 1: 'A young plant cannot make fruits yet. Which stage makes fruits with seeds?', 2: 'A seedling is tiny, with a root, a shoot and small leaves. Is this tree tiny?' },
            hint: 'Which stage makes flowers and fruits?',
            why: 'A mango tree with fruits is an adult plant. Its seeds can grow into new mango trees.' },
          { type: 'write', text: 'Each mango has a big seed inside.',
            ask: 'Why is a plant’s life a cycle? Finish the sentence.',
            starter: 'It is a cycle, because the adult plant makes', need: [['seed', 'seeds', 'fruit', 'fruits', 'flowers', 'mango', 'mangoes']], min: 3,
            short: 'Add what the adult plant makes, and what happens next.',
            example: 'It is a cycle, because the adult plant makes seeds that grow into new plants.',
            hint: 'What is inside each mango, and what can it grow into?',
            why: 'The adult plant makes fruits with seeds. Each seed can grow into a new plant, so the stages start again.' },
        ],
        takeaways: ['A plant’s stages are seed, seedling, young plant and adult plant.', 'A seed germinates: a root grows down and a shoot grows up.', 'The adult plant makes flowers and fruits, and the fruits hold new seeds.'],
        say: { prompt: 'In your own words: what are the stages in a plant’s life cycle?', ref: 'Seed, seedling, young plant and adult plant. The adult plant makes flowers and fruits with seeds, and the seeds grow into new plants.' },
      },
    ],
    keyIdeas: [
      { id: 'cycle', text: 'A <b>life cycle</b> is the stages a living thing goes through to become an adult. When the adult reproduces, the stages start again.', say: 'What is a life cycle?' },
      { id: 'butterfly', text: 'A butterfly has four <b>stages</b>: egg, <b>larva</b> (the caterpillar), <b>pupa</b> and adult. The caterpillar and the butterfly are one animal.', say: 'Name the four stages of a butterfly.',
        fig: ring('butterfly') },
      { id: 'pupa', text: 'The <b>pupa</b> does not eat, and a butterfly pupa does not move, but it is alive. Inside, its body changes into the adult.', say: 'What happens inside a pupa?' },
      { id: 'mosquito', text: 'A mosquito has four stages too. Its larva and pupa live in <b>stagnant water</b>, so we tip out water that stays still.', say: 'Why do we tip out stagnant water?' },
      { id: 'three', text: 'A cockroach has only three stages: egg, <b>nymph</b> and adult. The nymph looks like the adult, but has no wings. Not every insect has a pupa.', say: 'How is a cockroach’s life cycle different from a butterfly’s?',
        fig: ring('cockroach') },
      { id: 'frog', text: 'A frog has four stages: egg, <b>tadpole</b>, young frog and adult. A tadpole is a young frog, not a fish. A chicken has three: egg, chick and adult.', say: 'Is a tadpole a fish? How do you know?' },
      { id: 'plant', text: 'A plant’s stages are <b>seed</b>, <b>seedling</b>, young plant and adult plant. The seed <b>germinates</b>, and the adult plant makes fruits with new seeds.', say: 'What are the stages in a plant’s life cycle?',
        fig: ring('plant') },
    ],
    glossary: [
      { term: 'life cycle', def: 'The stages a living thing goes through to become an adult. When the adult reproduces, the stages start again.' },
      { term: 'stage', def: 'One part of a living thing’s life. The caterpillar is one stage in a butterfly’s life.' },
      { term: 'larva', def: 'The young of some insects, which looks nothing like the adult. A caterpillar is the larva of a butterfly.' },
      { term: 'pupa', def: 'The stage after the larva. It does not eat, but it is alive, and inside it changes into the adult.' },
      { term: 'nymph', def: 'The young of some insects, which looks like the adult but has no wings. A young cockroach is a nymph.' },
      { term: 'seedling', def: 'A tiny new plant that has just grown from a seed. When a seed starts to grow, it germinates.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'butterfly', ask: 'What is a life cycle?', options: ['The stages a living thing goes through to become an adult, again and again', 'How long a living thing lives', 'The food a living thing eats'], answer: 0,
        why: 'A life cycle is the stages a living thing goes through to become an adult. When the adult reproduces, the stages start again.' },
      { type: 'choice', lesson: 'butterfly', fig: ring('butterfly', { q: 2 }), ask: 'Which stage is missing from the butterfly’s life cycle?', options: ['Pupa', 'Nymph', 'Tadpole'], answer: 0, cols: true,
        why: 'After the larva comes the pupa. The adult butterfly comes out of the pupa.' },
      { type: 'choice', lesson: 'butterfly', ask: 'A butterfly pupa does not move or eat. Which is true?', options: ['It is alive, and changing inside', 'It is dead', 'It will stay a pupa for ever'], answer: 0,
        why: 'The pupa is alive. Inside its case, it changes into the adult.' },
      { type: 'choice', lesson: 'stages', fig: pic('lc-pail', 'A pail and a flower pot plate holding still water. Mosquito larvae wriggle in the pail.'), ask: 'Why should we tip out stagnant water?', options: ['Young mosquitoes live and grow in it', 'Adult mosquitoes drink it', 'It makes the plants sick'], answer: 0,
        why: 'The larva and pupa of the mosquito live in still water. Tip it out, and they cannot grow into adults.' },
      { type: 'sort', lesson: 'stages', ask: 'How many stages are in its life cycle?', bins: ['Three', 'Four'],
        items: [['cockroach', 0], ['butterfly', 1], ['mosquito', 1], ['grasshopper', 0], ['silkworm moth', 1]],
        why: 'The cockroach and the grasshopper have three stages: egg, nymph, adult. The butterfly, the mosquito and the moth have four: egg, larva, pupa, adult.' },
      { type: 'choice', lesson: 'frog', ask: 'Ben says a tadpole is a fish. What is right?', options: ['A tadpole is a young frog', 'Ben is right, because it lives in water', 'A tadpole is a fish that turns into a frog'], answer: 0,
        why: 'A tadpole is a stage in the life of a frog. It grows legs, loses its tail and becomes a frog.' },
      { type: 'choice', lesson: 'frog', ask: 'Which young one looks like its parents?', options: ['A chick', 'A tadpole', 'A caterpillar'], answer: 0,
        why: 'A chick looks like a small hen. A tadpole and a caterpillar look nothing like their parents.' },
      { type: 'fill', lesson: 'plant', template: 'A seed {0}, and grows into a {1}.', bank: ['germinates', 'seedling', 'hatches', 'pupa'], answers: ['germinates', 'seedling'],
        why: 'When a seed starts to grow, it germinates. The tiny new plant is a seedling.' },
    ],
    explain: [
      { q: 'Siti says a caterpillar and a butterfly are two different animals. Is she right? Tell me why.',
        points: ['No, they are the same animal.', 'The caterpillar is the larva, a stage in the butterfly’s life.', 'The caterpillar becomes a pupa, and the adult butterfly comes out of the pupa.'],
        model: 'Siti is not right. The caterpillar is the larva, one stage in the life of a butterfly. It grows, becomes a pupa, and an adult butterfly comes out of the pupa. So they are one animal at different stages.' },
      { q: 'Why do people in Singapore tip out water that collects in pails and flower pot plates? Tell me why.',
        points: ['Mosquitoes lay their eggs in stagnant water.', 'The larva and the pupa live in the water.', 'With no water, they cannot grow into adults, so there are fewer mosquitoes.'],
        model: 'Mosquitoes lay their eggs in stagnant water, and the larva and the pupa live in it. If we tip the water out, the young cannot grow into adult mosquitoes, so there are fewer mosquitoes.' },
    ],
    simulate: [
      { title: 'Explore life cycles', intro: 'Choose a living thing. Then tap Next to go round its stages.',
        widget: { type: 'lc-cycle' },
        prompts: ['Choose the cockroach. How many stages does it have?', 'Find two living things whose young look like the adult.', 'Which living things have a pupa stage?', 'Choose the bean plant. Which stage makes the seeds?'] },
      { title: 'Build the cycle', intro: 'Tap a card to put it in the glowing space. Build each life cycle.',
        screens: [
          Object.assign(build('butterfly', [1, 2, 3]), { ask: 'Build the butterfly’s life cycle.', hint: 'What hatches out of the egg?', why: 'Egg, larva, pupa, adult.' }),
          Object.assign(build('mosquito', [1, 2, 3]), { ask: 'Build the mosquito’s life cycle.', hint: 'Which stages live in the water?', why: 'Egg, larva, pupa, adult. The larva and the pupa live in water.' }),
          Object.assign(build('cockroach', [1, 2], { extra: ['butterfly:pupa'] }), { ask: 'Build the cockroach’s life cycle. One card does not belong.', hint: 'How many stages does a cockroach have?', why: 'Egg, nymph, adult. A cockroach has no pupa.' }),
          Object.assign(build('frog', [1, 2, 3]), { ask: 'Build the frog’s life cycle.', hint: 'Watch the tail and the legs.', why: 'Egg, tadpole, young frog, adult.' }),
          Object.assign(build('chicken', [1, 2], { extra: ['frog:tadpole'] }), { ask: 'Build the chicken’s life cycle. One card does not belong.', hint: 'Which young one looks like the adult?', why: 'Egg, chick, adult.' }),
          Object.assign(build('plant', [1, 2, 3]), { ask: 'Build the bean plant’s life cycle.', hint: 'Think about how big the plant is at each stage.', why: 'Seed, seedling, young plant, adult plant.' }),
        ] },
      { title: 'What will it grow into?', intro: 'Read about each young one. Choose what it will grow into.',
        screens: [
          { type: 'choice', text: 'It lives in a pond and swims with its tail. Later, it grows legs.', ask: 'What will it grow into?', options: ['A frog', 'A fish', 'A mosquito'], answer: 0,
            hint: 'Which animal has a young one that grows legs?', why: 'It is a tadpole. It will grow into a frog.' },
          { type: 'choice', text: 'It wriggles in stagnant water, just under the top.', ask: 'What will it grow into?', options: ['A mosquito', 'A fish', 'A frog'], answer: 0,
            hint: 'Which insect has young that live in still water?', why: 'It is a mosquito larva. It will become a pupa, then an adult mosquito.' },
          { type: 'choice', text: 'It looks like the adult, but it is small and has no wings. It runs about in the kitchen.', ask: 'What will it grow into?', options: ['A cockroach', 'A butterfly', 'A mosquito'], answer: 0,
            hint: 'Which young one looks like the adult, with no wings?', why: 'It is a nymph. It will grow into an adult cockroach.' },
          { type: 'choice', text: 'It eats leaves all day and grows fast. Later, it makes a hard case around itself.', ask: 'What will it grow into?', options: ['A butterfly', 'A cockroach', 'A frog'], answer: 0,
            hint: 'Which young one makes a pupa?', why: 'It is a caterpillar. It becomes a pupa, and then a butterfly.' },
          { type: 'choice', text: 'It is small, yellow and fluffy. It hatched out of an egg a few days ago.', ask: 'What will it grow into?', options: ['A chicken', 'A frog', 'A butterfly'], answer: 0,
            hint: 'Which young one looks like the adult, with feathers?', why: 'It is a chick. It will grow into an adult chicken.' },
          { type: 'choice', text: 'It has a tiny root, a shoot and two small leaves.', ask: 'What will it grow into?', options: ['A young plant', 'A seed', 'A pupa'], answer: 0,
            hint: 'It is a seedling. What comes after a seedling?', why: 'A seedling grows into a young plant, and then an adult plant.' },
        ] },
    ],
  });
})();
