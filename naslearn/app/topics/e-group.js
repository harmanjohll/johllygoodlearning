/* NasLearn · English · Words for groups (Primary 2 grammar: collective nouns)
   A group word names many things together, and is followed by "of" and a
   naming word for more than one: a flock of birds, a herd of cows. The
   group words taught are the common P2 ones. Animals: a flock of birds or
   sheep, a herd of cows or elephants, a school of fish, a swarm of bees.
   Things: a bunch of flowers, bananas, grapes or keys; a pair of shoes or
   socks (a pair is two that go together); a pile of books or clothes.
   People: a team of players, a class of pupils, a crowd of people.
   "Collective noun" is named once, in the glossary. A school of fish is said
   once, kindly, not to be a school for children. Sheep and fish stay the
   same for more than one, as in One and many (e-plural), which is pointed
   to and not retaught; "people" is named as a word for more than one person.
   The mistakes it targets: a herd of fish; a bunch of cows; mixing up flock
   and herd (a herd of birds, a flock of cows); a pair of shoe, a bunch of
   grape (the word after of must name more than one).
   A correct phrase is never a wrong answer. Is or are after a group word is
   never tested, and sentences after a group word use the simple past
   (flew, ate, ran), which does not change. Herd is never offered as wrong
   for sheep (a herd of sheep is also said). Words that are sometimes used
   for people (bunch, flock, herd, swarm) are never offered as wrong for
   people; pair is wrong only where there are plainly more than two; crowd,
   team and class are never set against each other.
   Left out on purpose, as rare at P2: a pride of lions, a pack of wolves, a
   litter of puppies, a gaggle of geese, a pod of dolphins, a colony or army
   of ants, a murder of crows, a bouquet of flowers, a fleet of ships, a
   band of musicians, a choir of singers, a bundle of sticks, a deck of
   cards, and "shoal" for fish.
   Topic CSS classes start with grp. Scenes (one for each picture below,
   gathered): grp-birds, grp-sheep, grp-cows, grp-elephants, grp-fish,
   grp-bees, grp-flowers, grp-grapes, grp-bananas, grp-keys, grp-shoes,
   grp-socks, grp-books, grp-players, grp-pupils, grp-people.
   One widget of its own, registered here:
     grp-gather  a picture of many birds, cows, fish, keys, players ... all
                 over the place, a phrase "a ____ of birds", and group word
                 chips. In a lesson, she taps a word, then Check: the right
                 word gathers them into their group and the line says the
                 phrase; a wrong word leaves them scattered (they wobble)
                 and the message says what that word is for. With a list of
                 kinds, or in Play, it is a free board: a tap gathers or
                 says what the word is for at once, and Next picture moves
                 on. As a figure (static), it is just the picture. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const rows = (list) => box(`<div class="grp-rows">${list.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`);

  S.css('e-group', `
.pic-svg .grp-k{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .grp-hi{fill:var(--paper);opacity:.75}
.pic-svg .grp-ln{fill:none;stroke:var(--ink3);stroke-width:1.8;stroke-linecap:round}
.pic-svg .grp-stalk{fill:none;stroke:var(--ink2);stroke-width:6;stroke-linecap:round}
.pic-svg .grp-fw{fill:none;stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .grp-it{transition:transform .85s cubic-bezier(.3,.8,.25,1)}
.pic-svg .grp-on{opacity:0;transition:opacity .45s ease .6s}
.grp-done .grp-on{opacity:1}
.grp-no .grp-wig{animation:grp-wig .5s ease-in-out}
@keyframes grp-wig{0%,100%{transform:none}25%{transform:translate(-3px,0) rotate(-7deg)}75%{transform:translate(3px,0) rotate(7deg)}}
@media (prefers-reduced-motion:reduce){.pic-svg .grp-it,.pic-svg .grp-on{transition:none}.grp-no .grp-wig{animation:none}}
.grp{display:grid;gap:12px;justify-items:center}
.grp-show{width:100%;max-width:440px;border-radius:12px;border:2px solid var(--line2);background:var(--paper);padding:2px;transition:border-color .2s}
.grp-show.right{border-color:var(--ok)}
.grp-show.wrong{border-color:var(--shu)}
.grp-phrase{font:400 27px/1.3 var(--text);text-align:center;color:var(--ink)}
.grp-gap{display:inline-block;min-width:3.4em;min-height:1.2em;vertical-align:bottom;border-bottom:3px dashed var(--ink3);color:var(--subj);font-weight:700;padding:0 4px}
.grp-gap.set{border-bottom-style:solid;border-color:var(--subj)}
.grp-phrase.right .grp-gap{color:var(--ink);border-color:var(--ok)}
.grp-phrase.wrong .grp-gap{color:var(--shu);border-color:var(--shu)}
.grp-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:440px}
.grp-chip{appearance:none;font:700 20px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:50px;min-width:76px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.grp-chip:hover{border-color:var(--ink3)}
.grp-chip:active{transform:translateY(2px)}
.grp-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.grp-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.grp-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));color:var(--ink)}
.grp-free .grp-chip{min-width:70px;font-size:18px;padding:0 10px}
.grp-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch}
.grp-rows{display:grid;gap:8px;width:100%;max-width:360px;margin:0 auto}
.grp-rows>div{display:grid;grid-template-columns:5em minmax(0,1fr);gap:10px;align-items:center;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.grp-rows b{font-size:20px;color:var(--subj)}
.grp-rows span{font-size:17px;line-height:1.35;color:var(--ink2)}
`);

  /* ---------- drawings: each stands on (0, 0) or is centred on it ---------- */
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const SUN = '<circle class="kin" cx="304" cy="30" r="14"/>';
  const at = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  /** A bird flying to the right, centred on its body. */
  const BIRD = '<path class="dye" d="M-11 -1q-7 -3 -12 -9q1 11 11 13z"/><ellipse class="dye" cx="0" cy="0" rx="12" ry="6.5"/>'
    + '<circle class="dye" cx="11" cy="-4" r="5.5"/><path class="kin" d="M16 -5.5l6.5 2 -6.5 2.2z"/><circle class="dot" cx="12.6" cy="-5.2" r="1.2"/>'
    + '<path class="fill" d="M-5 -3Q-2 -18 10 -20Q4 -10 4 -3Z"/>';
  const SHEEP = '<path class="ink" d="M-14 -14v14M-5 -14v14M7 -14v14M16 -14v14"/>'
    + '<path class="paper" d="M-18 -12a9 9 0 0 1 -6 -14a10 10 0 0 1 12 -14a12 12 0 0 1 20 -2a10 10 0 0 1 14 10a9 9 0 0 1 -2 16a9 9 0 0 1 -12 4h-14a9 9 0 0 1 -12 0z"/>'
    + '<ellipse class="dot" cx="25" cy="-30" rx="7" ry="9"/><ellipse class="dot" cx="19" cy="-36" rx="5" ry="2.6" transform="rotate(-20 19 -36)"/><circle class="paper" cx="27" cy="-32" r="1.7"/>';
  const COW = '<path class="ink" d="M-21 -27q-8 1 -8 14"/><path class="ink" d="M-15 -14v14M-8 -14v14M8 -14v14M14 -14v14"/>'
    + '<rect class="paper" x="-22" y="-35" width="42" height="22" rx="9"/><path class="dye" d="M-14 -34.5h11q1 9 -5 12q-7 1 -6 -12z"/><ellipse class="dye" cx="8" cy="-21" rx="5.5" ry="4"/>'
    + '<path class="ink" d="M17 -42l-3 -6M29 -42l3 -6"/><rect class="paper" x="15" y="-45" width="16" height="20" rx="7"/>'
    + '<ellipse class="fill" cx="23" cy="-28.5" rx="8" ry="4.5"/><circle class="dot" cx="19.5" cy="-37.5" r="1.4"/><circle class="dot" cx="26.5" cy="-37.5" r="1.4"/>';
  const ELEPHANT = '<path class="ink" d="M-28 -32q-7 4 -6 14"/>'
    + '<rect class="fill" x="-24" y="-20" width="10" height="20" rx="3"/><rect class="fill" x="4" y="-20" width="10" height="20" rx="3"/>'
    + '<ellipse class="fill" cx="-3" cy="-31" rx="28" ry="17"/>'
    + '<rect class="fill" x="-14" y="-18" width="10" height="18" rx="3"/><rect class="fill" x="14" y="-18" width="10" height="18" rx="3"/>'
    + '<circle class="fill" cx="25" cy="-37" r="13"/><path class="fill" d="M33 -31q9 6 7 25q-1 4 -5 2q1 -16 -7 -21z"/>'
    + '<ellipse class="fill" cx="18" cy="-35" rx="8" ry="11"/><path class="paper" d="M32 -28q3 7 9 8q-4 -5 -4 -9z"/><circle class="dot" cx="29" cy="-41" r="1.7"/>';
  /** A fish swimming to the right, centred on its body. */
  const FISH = '<path class="dye" d="M-15 0l-10 -8v16z"/><ellipse class="dye" cx="0" cy="0" rx="16" ry="9"/>'
    + '<path class="ink" d="M4 -7.5q-4 7.5 0 15" opacity=".6"/><circle class="paper" cx="9" cy="-2" r="3"/><circle class="dot" cx="9.6" cy="-2" r="1.5"/>';
  /** A bee flying to the right, centred on its body. */
  const BEE = '<ellipse class="paper" cx="-3" cy="-8" rx="4.5" ry="7" transform="rotate(-24 -3 -8)"/><ellipse class="paper" cx="4" cy="-8" rx="4.5" ry="7" transform="rotate(24 4 -8)"/>'
    + '<path class="ink" d="M-10 0h-4"/><ellipse class="kin" cx="0" cy="0" rx="10" ry="7"/><ellipse class="ink" cx="0" cy="0" rx="10" ry="7"/>'
    + '<path class="ink" d="M-3 -6.5v13M3 -6.5v13"/><circle class="dot" cx="11" cy="-1" r="4"/>';
  const PETALS = [[0, -57], [6.7, -52.2], [4.1, -44.3], [-4.1, -44.3], [-6.7, -52.2]];
  /** A flower standing on the bottom of its stem. */
  const FLOWER = '<path class="ink" d="M0 0V-45"/><path class="fill" d="M0 -16q10 -9 15 -3q-8 7 -15 3z"/>'
    + PETALS.map(([x, y]) => `<circle class="dye" cx="${x}" cy="${y}" r="5.6"/>`).join('') + '<circle class="kin" cx="0" cy="-50" r="4.2"/>';
  const GRAPE = '<circle class="dye" cx="0" cy="0" r="8.5"/><circle class="grp-hi" cx="-3" cy="-3" r="2"/>';
  /** A banana hanging from its stalk at (0, 0). */
  const BANANA = '<path class="grp-k" d="M-3 2C-10 18 -6 38 10 48C16 51 20 46 15 42C3 32 1 18 4 2Z"/><rect class="dot" x="-3.5" y="-4" width="7.5" height="7" rx="1.5"/>';
  /** A key hanging from the top of its round end at (0, 0). */
  const KEY = '<circle class="grp-k" cx="0" cy="9" r="8.5"/><circle class="paper" cx="0" cy="9" r="3"/>'
    + '<path class="grp-k" d="M-2.6 17h5.2v29h-5.2zM2.6 34h6v4.5h-6zM2.6 41h4.5v4.5h-4.5z"/>';
  const SHOE = '<path class="dye" d="M-22 0V-18Q-22 -26 -14 -26H-5Q-1 -18 7 -17Q21 -15 24 -5V0Z"/><path class="paper" d="M-22 0V-5H24V0Z"/><path class="ink" d="M-3 -22l5 3M3 -20l4 4"/>';
  const SOCK = '<path class="dye" d="M-8 -50H6V-22Q6 -16 12 -14L20 -10Q26 -6 22 -1Q19 2 12 0L-4 -5Q-8 -7 -8 -14Z"/><path class="paper" d="M-8 -50H6V-42H-8Z"/>';
  const BOOKC = ['dye', 'paper', 'grp-k', 'fill', 'dye'], BOOKW = [60, 52, 56, 50, 54];
  /** A book lying flat, seen from the side, standing on (0, 0). */
  const BOOK = (i) => { const w = BOOKW[i % 5], c = BOOKC[i % 5]; return `<rect class="${c}" x="${-w / 2}" y="-12" width="${w}" height="12" rx="2"/><path class="ink" d="M${-w / 2 + 6} -12v12M${w / 2 - 6} -6h-16" opacity=".55"/>`; };
  const KID = (i) => S.PERSON(0, 0, 1, [{}, { hair: 'long' }, { armUp2: true }, { hair: 'long', armUp: true }, {}, { hair: 'long' }, { armUp: true }, { hair: 'long', armUp2: true }, {}][i % 9]);

  /* ---------- backgrounds ---------- */
  const CLOUD = '<path class="soft" d="M36 46q0-13 14-13q6-11 20-7q12-5 19 6q12 0 12 14z"/>';
  const FIELD = SUN + '<path class="soft" d="M10 152V100Q90 84 170 94T330 92V152Z"/>' + ground(152);
  const WATER = '<rect class="soft" x="10" y="10" width="320" height="152" rx="12"/>'
    + '<path class="ink" d="M36 160q-9-14 0-26t0-26M54 160q8-11 0-22M292 160q-9-14 0-28t0-24M310 160q7-10 0-20" opacity=".55"/>'
    + '<circle class="paper" cx="120" cy="30" r="3"/><circle class="paper" cx="128" cy="20" r="2"/><circle class="paper" cx="262" cy="134" r="3"/><circle class="paper" cx="270" cy="122" r="2"/>';
  const GARDEN = SUN + ground(158) + at(60, 158, 0.75, FLOWER) + at(150, 158, 0.6, FLOWER) + at(282, 158, 0.75, FLOWER);
  const MAT = '<rect class="soft" x="14" y="10" width="312" height="152" rx="14"/>';
  const FLOOR = '<path class="soft" d="M10 152V104H330V152Z"/>' + ground(152);
  const fw = (cx, cy, r) => { let d = ''; for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; d += `M${(cx + r * 0.4 * Math.cos(t)).toFixed(1)} ${(cy + r * 0.4 * Math.sin(t)).toFixed(1)}L${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`; } return `<path class="grp-fw" d="${d}"/>`; };

  /* ---------- the pictures ----------
     For each: the group word, the naming word for more than one, a line that says what they are
     (for a word that does not fit), the drawing and its size k, where each one is when scattered
     and when gathered ([x, y, turn in degrees, 1 or −1 to face left]), the background, parts that
     show only when gathered (under or over the things), and the picture's description both ways.
     also: kinder lines for a word that is sometimes said for this group too (used on the free board;
     a lesson never offers those words). */
  const KINDS = {
    birds: { word: 'flock', noun: 'birds', is: 'These are birds.', k: 0.95, draw: () => BIRD, bg: SUN + CLOUD + ground(160),
      scatter: [[38, 146, 0, 1], [96, 64, -14, -1], [150, 148, 0, -1], [214, 40, 12, 1], [258, 140, -6, 1], [302, 92, 10, -1], [178, 100, -16, 1]],
      gather: [[220, 80, 0, 1], [190, 62, 0, 1], [190, 98, 0, 1], [160, 44, 0, 1], [160, 116, 0, 1], [130, 26, 0, 1], [130, 134, 0, 1]],
      also: { swarm: 'A swarm is mostly for bees. Birds have a group word of their own.' },
      alt: ['Seven birds, all over the place.', 'Seven birds flying together in a V.'] },
    sheep: { word: 'flock', noun: 'sheep', is: 'These are sheep.', k: 0.78, draw: () => SHEEP, bg: FIELD,
      scatter: [[66, 96, 0, 1], [222, 104, 0, -1], [312, 98, 0, -1], [104, 126, 0, -1], [36, 150, 0, 1], [166, 150, 0, 1], [282, 146, 0, 1]],
      gather: [[140, 126, 0, 1], [176, 122, 0, 1], [212, 126, 0, -1], [120, 150, 0, 1], [156, 151, 0, 1], [194, 150, 0, -1], [230, 150, 0, -1]],
      also: { herd: '“A herd of sheep” is sometimes said too. But sheep most often share a group word with birds.' },
      alt: ['Seven sheep, all over the field.', 'Seven sheep standing close together.'] },
    cows: { word: 'herd', noun: 'cows', is: 'These are cows.', k: 0.95, draw: () => COW, bg: FIELD,
      scatter: [[62, 98, 0, 1], [234, 104, 0, -1], [124, 128, 0, -1], [300, 132, 0, -1], [36, 151, 0, 1], [184, 151, 0, 1]],
      gather: [[146, 124, 0, 1], [192, 122, 0, 1], [236, 125, 0, -1], [126, 150, 0, 1], [172, 151, 0, 1], [218, 150, 0, 1]],
      alt: ['Six cows, all over the field.', 'Six cows standing close together.'] },
    elephants: { word: 'herd', noun: 'elephants', is: 'These are elephants.', k: 0.78, draw: () => ELEPHANT, bg: FIELD,
      scatter: [[64, 100, 0, 1], [250, 106, 0, -1], [150, 130, 0, -1], [44, 151, 0, 1], [292, 151, 0, -1]],
      gather: [[148, 126, 0, 1], [200, 124, 0, 1], [120, 151, 0, 1], [172, 152, 0, 1], [224, 151, 0, 1]],
      alt: ['Five elephants, all over the place.', 'Five elephants walking together.'] },
    fish: { word: 'school', noun: 'fish', is: 'These are fish, swimming in water.', k: 1, draw: () => FISH, bg: WATER,
      scatter: [[46, 42, 18, 1], [100, 132, -12, -1], [156, 56, 0, -1], [214, 140, 16, 1], [276, 40, -14, -1], [300, 110, 0, 1], [64, 92, -18, -1], [186, 100, 10, 1], [244, 80, 0, -1]],
      gather: [[144, 64, 0, 1], [184, 64, 0, 1], [224, 64, 0, 1], [124, 88, 0, 1], [164, 88, 0, 1], [204, 88, 0, 1], [144, 112, 0, 1], [184, 112, 0, 1], [224, 112, 0, 1]],
      also: { swarm: 'A swarm is mostly for bees flying together. These are fish, swimming in water.' },
      alt: ['Nine fish swimming every way.', 'Nine fish swimming together, all the same way.'] },
    bees: { word: 'swarm', noun: 'bees', is: 'These are bees.', k: 1.25, draw: () => BEE, bg: GARDEN,
      scatter: [[40, 112, 0, 1], [96, 66, -10, -1], [140, 124, 10, 1], [196, 36, 0, -1], [236, 112, -8, 1], [290, 70, 12, -1], [312, 126, 0, -1], [160, 80, 0, 1], [56, 36, 0, 1]],
      gather: [[190, 66, 0, 1], [166, 54, 0, -1], [214, 54, 0, 1], [166, 80, 0, 1], [214, 80, 0, -1], [190, 40, 0, 1], [190, 92, 0, -1], [142, 67, 0, 1], [238, 67, 0, -1]],
      over: '<path class="grp-ln" d="M124 46q-8 10 0 22M256 46q8 10 0 22M136 98q10 9 22 6M244 98q-10 9 -22 6"/>',
      alt: ['Nine bees, all over the garden.', 'Nine bees flying close together in a ball.'] },
    flowers: { word: 'bunch', noun: 'flowers', is: 'These are flowers.', k: 1.3, draw: () => FLOWER, bg: MAT,
      scatter: [[34, 150, 62, 1], [112, 96, 24, 1], [176, 150, -86, 1], [240, 122, 40, 1], [302, 148, -50, 1]],
      gather: [[170, 146, -30, 1], [170, 146, -15, 1], [170, 146, 0, 1], [170, 146, 15, 1], [170, 146, 30, 1]],
      over: '<path class="dye" d="M170 130l-13 -7v14zM170 130l13 -7v14z"/><circle class="dye" cx="170" cy="130" r="4"/>',
      alt: ['Five flowers lying all over the table.', 'Five flowers tied together with a ribbon.'] },
    grapes: { word: 'bunch', noun: 'grapes', is: 'These are grapes.', k: 1, draw: () => GRAPE, bg: MAT,
      scatter: [[32, 40, 0, 1], [66, 120, 0, 1], [98, 70, 0, 1], [126, 140, 0, 1], [152, 30, 0, 1], [180, 110, 0, 1], [208, 62, 0, 1], [234, 140, 0, 1], [264, 34, 0, 1], [288, 96, 0, 1], [312, 142, 0, 1], [44, 148, 0, 1], [112, 104, 0, 1], [302, 52, 0, 1], [202, 150, 0, 1]],
      gather: [[138, 56, 0, 1], [154, 56, 0, 1], [170, 56, 0, 1], [186, 56, 0, 1], [202, 56, 0, 1], [146, 70, 0, 1], [162, 70, 0, 1], [178, 70, 0, 1], [194, 70, 0, 1], [154, 84, 0, 1], [170, 84, 0, 1], [186, 84, 0, 1], [162, 98, 0, 1], [178, 98, 0, 1], [170, 112, 0, 1]],
      under: '<path class="ink" d="M170 48V30q2 -7 10 -9"/><path class="fill" d="M174 34q12 -15 27 -7q-12 13 -27 7z"/>',
      alt: ['Fifteen grapes rolling all over the table.', 'Fifteen grapes hanging together on one stem.'] },
    bananas: { word: 'bunch', noun: 'bananas', is: 'These are bananas.', k: 1.1, draw: () => BANANA, bg: MAT,
      scatter: [[36, 60, -80, 1], [100, 104, 70, 1], [170, 70, -110, 1], [238, 130, -70, 1], [298, 50, 95, 1]],
      gather: [[170, 48, -44, 1], [170, 48, -22, 1], [170, 48, 0, 1], [170, 48, 22, 1], [170, 48, 44, 1]],
      under: '<path class="grp-stalk" d="M170 48V24"/>',
      alt: ['Five bananas lying all over the table.', 'Five bananas held together at the top.'] },
    keys: { word: 'bunch', noun: 'keys', is: 'These are keys.', k: 1.15, draw: () => KEY, bg: MAT,
      scatter: [[40, 40, -70, 1], [110, 102, 40, 1], [176, 40, 100, 1], [232, 108, -30, 1], [300, 64, 120, 1]],
      gather: [[170, 52, -40, 1], [170, 52, -20, 1], [170, 52, 0, 1], [170, 52, 20, 1], [170, 52, 40, 1]],
      under: '<circle class="ink" cx="170" cy="40" r="12"/>',
      alt: ['Five keys lying all over the table.', 'Five keys together on one ring.'] },
    shoes: { word: 'pair', noun: 'shoes', is: 'These are two shoes.', k: 1.3, draw: () => SHOE, bg: FLOOR,
      scatter: [[64, 132, -34, 1], [282, 116, 180, -1]],
      gather: [[150, 147, 0, 1], [190, 152, 0, 1]],
      alt: ['Two shoes, far apart. One is upside down.', 'Two shoes side by side.'] },
    socks: { word: 'pair', noun: 'socks', is: 'These are two socks.', k: 1.25, draw: () => SOCK, bg: FLOOR,
      scatter: [[58, 124, 110, 1], [286, 146, -24, -1]],
      gather: [[152, 150, 0, 1], [188, 150, 0, 1]],
      alt: ['Two socks, far apart.', 'Two socks side by side.'] },
    books: { word: 'pile', noun: 'books', is: 'These are books.', k: 1.1, draw: BOOK, bg: FLOOR,
      scatter: [[46, 150, 0, 1], [118, 124, -14, 1], [196, 148, 6, 1], [262, 116, 18, 1], [300, 150, -6, 1]],
      gather: [[170, 152, 0, 1], [172, 138, -2, 1], [167, 124, 2, 1], [173, 110, -1, 1], [169, 96, 3, 1]],
      alt: ['Five books lying all over the floor.', 'Five books, one on top of another.'] },
    players: { word: 'team', noun: 'players', is: 'These are players. They play football together.', k: 0.62, draw: KID,
      bg: FIELD + '<path class="ink" d="M322 152V112H302V152" opacity=".7"/><circle class="paper" cx="290" cy="146" r="6"/>',
      scatter: [[44, 120, 0, 1], [112, 150, 0, 1], [150, 104, 0, 1], [214, 140, 0, 1], [256, 108, 0, 1], [86, 98, 0, 1]],
      gather: [[90, 150, 0, 1], [122, 150, 0, 1], [154, 150, 0, 1], [186, 150, 0, 1], [218, 150, 0, 1], [250, 150, 0, 1]],
      also: { crowd: 'A crowd is for lots of people in one place, like the people who watch a match. These players play together on one side.' },
      alt: ['Six football players, all over the field.', 'Six football players standing together in a line.'] },
    pupils: { word: 'class', noun: 'pupils', is: 'These are pupils. They learn together with one teacher.', k: 0.56, draw: KID, bg: FLOOR,
      scatter: [[34, 150, 0, 1], [82, 112, 0, 1], [140, 150, 0, 1], [194, 110, 0, 1], [240, 142, 0, 1], [292, 114, 0, 1], [314, 150, 0, 1]],
      gather: [[140, 128, 0, 1], [170, 128, 0, 1], [200, 128, 0, 1], [125, 150, 0, 1], [155, 150, 0, 1], [185, 150, 0, 1], [215, 150, 0, 1]],
      under: '<rect class="paper" x="98" y="12" width="144" height="58" rx="4"/><path class="ink" d="M112 30h60M112 44h86M112 58h44" opacity=".5"/>' + S.PERSON(276, 150, 0.72, { hair: 'long', armUp: true }),
      also: { team: 'A team is for people who play or work together on one side. These pupils learn together with one teacher.',
        crowd: 'A crowd is for lots of people in one place, often people who do not know each other. These pupils learn together with one teacher.' },
      alt: ['Seven pupils, all over the playground.', 'Seven pupils standing in two rows in front of the board, with their teacher.'] },
    people: { word: 'crowd', noun: 'people', is: 'These are people watching the fireworks.', k: 0.55, draw: KID,
      bg: fw(64, 36, 22) + fw(276, 30, 18) + fw(170, 20, 12) + FLOOR,
      scatter: [[28, 150, 0, 1], [62, 110, 0, 1], [96, 140, 0, 1], [124, 104, 0, 1], [150, 150, 0, 1], [186, 118, 0, 1], [214, 146, 0, 1], [246, 106, 0, 1], [268, 140, 0, 1], [300, 112, 0, 1], [318, 150, 0, 1], [70, 152, 0, 1]],
      gather: [[128, 120, 0, 1], [154, 118, 0, 1], [180, 120, 0, 1], [206, 118, 0, 1], [232, 120, 0, 1], [141, 136, 0, 1], [167, 137, 0, 1], [193, 136, 0, 1], [219, 137, 0, 1], [154, 152, 0, 1], [180, 153, 0, 1], [206, 152, 0, 1]],
      also: { team: 'A team is for people who play or work together. These people are just watching the fireworks.' },
      alt: ['Twelve people spread out, with fireworks in the sky.', 'Twelve people standing close together, watching the fireworks.'] },
  };
  const FREE = ['birds', 'fish', 'bees', 'cows', 'sheep', 'elephants', 'flowers', 'grapes', 'bananas', 'keys', 'shoes', 'socks', 'books', 'players', 'pupils', 'people'];

  /** What each group word is for, said kindly: the message for a word that does not fit. */
  const FOR = {
    flock: 'A flock is for birds or sheep.',
    herd: 'A herd is for big animals that walk on land, like cows or elephants.',
    school: 'As a group word, school is for fish swimming together.',
    swarm: 'A swarm is for bees flying together.',
    bunch: 'A bunch is for things held together, like flowers or keys.',
    pair: 'A pair is just two things that go together, like shoes.',
    pile: 'A pile is for things put one on top of another, like books.',
    team: 'A team is for people who play or work together.',
    class: 'A class is for pupils who learn together.',
    crowd: 'A crowd is for lots of people in one place.',
  };
  const WORDS = Object.keys(FOR);
  const notFor = (K, w) => (K.also && K.also[w]) || (w === 'pair' && K.scatter.length > 2 ? `${FOR.pair} There are more than two here.` : `${FOR[w]} ${K.is}`);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const tf = ([x, y, r, f]) => `translate(${x}px,${y}px) rotate(${r || 0}deg) scale(${f || 1},1)`;

  /** The picture of one kind, scattered or gathered. live: parts that show only when gathered can fade in. */
  function drawKind(K, gathered, live) {
    const on = (s) => (s ? (live ? `<g class="grp-on">${s}</g>` : (gathered ? s : '')) : '');
    const items = K.scatter.map((p, i) => `<g class="grp-it" style="transform:${tf(gathered ? K.gather[i] : p)};transition-delay:${i * 30}ms"><g class="grp-wig"><g transform="scale(${K.k})">${K.draw(i)}</g></g></g>`).join('');
    return K.bg + on(K.under) + items + on(K.over);
  }
  Object.keys(KINDS).forEach((k) => S.scene('grp-' + k, drawKind(KINDS[k], true, false)));

  /* ---------- grp-gather: tap the group word that gathers them ----------
     cfg: kind (a key of KINDS) and words (the chips, the right word among them): marked by Check.
          kinds [...]: a free board instead, with every group word and a Next picture button; nothing
          is marked. static: true (or as a figure): just the picture; gathered: true draws it gathered.
     In ctx.free mode it is a free board too. */
  S.widget('grp-gather', (host, cfg, ctx) => {
    const still = !!cfg.static || (ctx.figure && !ctx.free);
    const list = (cfg.kinds || (ctx.free && !cfg.kind ? FREE : [cfg.kind])).filter((k) => KINDS[k]);
    const free = !still && (!!ctx.free || !!cfg.kinds);
    const marked = !still && !free;
    let n = 0, sel = null, done = still && !!cfg.gathered, mark = '', locked = false, timer = 0;
    const K = () => KINDS[list[n]];
    const chips = free ? WORDS : S.shuffled(cfg.words || [K().word], list[0]).map(([v]) => v);
    const w = el('div', `grp${free ? ' grp-free' : ''}`);
    w.innerHTML = `<div class="grp-show"><svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg></div>`
      + (still ? '' : `<div class="grp-phrase" aria-hidden="true"></div>
      <div class="grp-words" role="group" aria-label="Group words">${chips.map((c) => `<button type="button" class="grp-chip" data-w="${c}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
      <div class="grp-note" aria-live="polite"></div>
      ${free && list.length > 1 ? '<button type="button" class="btn grp-next">Next picture</button>' : ''}`);
    host.appendChild(w);
    const show = w.querySelector('.grp-show'), svg = w.querySelector('svg'), phrase = w.querySelector('.grp-phrase'), note = w.querySelector('.grp-note');
    const say = (t) => { if (note) note.textContent = t; };
    const phraseOf = (word) => `a ${word} of ${K().noun}`;

    function build() {
      svg.innerHTML = drawKind(K(), done, !still);
      svg.classList.toggle('grp-done', done);
      svg.setAttribute('aria-label', K().alt[done ? 1 : 0]);
    }
    /** Move every thing to its scattered or gathered place; the CSS transition does the rest. */
    function place(g) {
      done = g;
      [...svg.querySelectorAll('.grp-it')].forEach((it, i) => { it.style.transform = tf(g ? K().gather[i] : K().scatter[i]); });
      svg.classList.toggle('grp-done', g);
      svg.setAttribute('aria-label', K().alt[g ? 1 : 0]);
    }
    function wobble() {
      if (S.reducedMotion()) return;
      show.classList.remove('grp-no'); void show.offsetWidth; show.classList.add('grp-no');
      clearTimeout(timer); timer = setTimeout(() => show.classList.remove('grp-no'), 600);
    }
    function paint() {
      if (still) return;
      show.className = 'grp-show' + (mark ? ' ' + mark : '') + (show.classList.contains('grp-no') ? ' grp-no' : '');
      phrase.className = 'grp-phrase' + (mark ? ' ' + mark : '');
      phrase.innerHTML = `a <span class="grp-gap${sel ? ' set' : ''}">${sel ? esc(sel) : '&nbsp;'}</span> of ${esc(K().noun)}`;
      w.querySelectorAll('[data-w]').forEach((b) => {
        const on = b.dataset.w === sel;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', on && mark === 'right');
        b.classList.toggle('wrong', on && mark === 'wrong');
      });
    }
    const together = () => `Now they are together: ${phraseOf(K().word)}.`;

    w.addEventListener('click', (ev) => {
      if (locked || still) return;
      if (ev.target.closest('.grp-next')) {
        n = (n + 1) % list.length; sel = null; mark = ''; done = false;
        S.sfx('tap'); build(); paint(); say(`A new picture: ${K().alt[0].charAt(0).toLowerCase() + K().alt[0].slice(1)} Tap a group word.`);
        return;
      }
      const b = ev.target.closest('[data-w]'); if (!b) return;
      sel = b.dataset.w; S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(phraseOf(sel));
      if (marked) {
        mark = ''; paint();
        say(`You chose “${sel}”. Press Check to see if they gather.`);
        ctx.changed();
        return;
      }
      // the free board answers at once
      if (sel === K().word) { mark = 'right'; place(true); paint(); say(together()); }
      else { mark = 'wrong'; if (done) place(false); wobble(); paint(); say(notFor(K(), sel)); }
    });
    if (!still) { paint(); say(free ? 'Tap a group word. If it fits, they gather into their group.' : 'Tap a group word.'); }
    build();

    return {
      speak: () => (still ? '' : `A blank of ${K().noun}. The group words are: ${chips.join(', ')}.`),
      ready: () => !marked || sel != null,
      check() {
        if (!marked) return { ok: true };
        if (sel === K().word) { mark = 'right'; place(true); paint(); say(together()); return { ok: true }; }
        mark = 'wrong'; wobble(); paint(); say(`“${sel}” does not gather them.`);
        return { ok: false, msg: notFor(K(), sel) };
      },
      retry() { sel = null; mark = ''; paint(); say('Tap a group word.'); },
      reveal() { sel = K().word; mark = 'right'; place(true); paint(); say(together()); },
      lock(on) { locked = !!on; },
      destroy() { clearTimeout(timer); },
    };
  });

  const gather = (kind, words) => ({ type: 'grp-gather', kind, words });

  window.Studio.topic({
    id: 'e-group', subject: 'english', title: 'Words for groups',
    unit: 'Grammar',
    blurb: 'A group word names many things together: a flock of birds, a bunch of flowers, a team of players. Choose the group word that fits, with a word for more than one after of.',
    badge: { name: 'Group namer', glyph: 'words' },
    lessons: [
      {
        id: 'what', title: 'What is a group word?', mins: 5,
        goal: 'Know that a group word names many things together, and that of and a word for more than one come after it.',
        screens: [
          { type: 'widget', text: 'These birds are all over the place. One word can name them all together.',
            ask: 'Which word gathers the birds? Tap it, then press Check.',
            widget: gather('birds', ['flock', 'herd', 'bunch']),
            hint: 'Each word is for a different kind of group. Which one is for animals that fly?',
            why: 'Many birds together are a flock of birds. Flock is a word for a group.' },
          { type: 'say', title: 'Group words',
            text: [`A ${term('group word')} names many things together, like flock.`, 'Next comes “of”, then a naming word for more than one: a flock of birds.'],
            fig: parts([['group word', 'a flock', true], ['then', 'of'], ['more than one', 'birds']]) },
          { type: 'choice', fig: pic('grp-cows', 'Six cows stand close together in a field.'), text: 'Many cows stand together in a field.',
            ask: 'Which words name them all together?',
            options: ['a herd of cows', 'a herd of cow', 'a flock of cows'], answer: 0,
            wrong: { 1: '“cow” names just one cow. After a group word and of, the word must mean more than one.', 2: '“flock” is for birds or sheep. Cows are big animals that walk on land.' },
            hint: 'Look at the word after of. Then think about which group word goes with cows.',
            why: '“A herd of cows.” Herd is the group word for cows. After of comes cows, a word for more than one.' },
          { type: 'widget', ask: 'Tap the group word.',
            widget: { type: 'mark', text: 'Mum bought a bunch of flowers.', answers: [3], what: 'group word', whats: 'group words',
              notes: { Mum: '“Mum” names one person. Which word names the flowers all together?', bought: '“bought” tells what Mum did. Which word names the flowers all together?',
                a: '“a” comes just before the group word. Look at the word after it.', of: '“of” comes just after the group word. Look at the word before it.',
                flowers: '“flowers” names the things. Which word names them all together?' } },
            hint: 'Find the word that names all the flowers together.',
            why: '“bunch” is the group word. A bunch of flowers is many flowers held together.' },
          { type: 'fill', fig: pic('grp-players', 'Six football players stand together in a line on a field.'), text: 'These children play football together.',
            template: 'They are a {0} of players.', bank: ['team', 'pair', 'pile'], answers: ['team'],
            ask: 'Which group word fits?',
            wrong: { pair: '“pair” is just two. Count the players.', pile: '“pile” is for things put one on top of another, like books. Players are people.' },
            hint: 'Are these animals, things or people?',
            why: '“A team of players.” Players who play together are a team.' },
          { type: 'say', title: 'Animals, things and people',
            text: 'Group words can name animals, things or people.',
            fig: rows([['Animals', 'a flock of birds'], ['Things', 'a bunch of flowers'], ['People', 'a team of players']]) },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['A', 'flock', 'of', 'birds', 'flew', 'away', '.'], extra: ['bird'],
              wrong: { bird: '“bird” is for one. After a group word and of, the word must mean more than one.' } },
            why: '“A flock of birds flew away.” After of comes birds, a word for more than one.' },
          { type: 'widget', text: 'Dad dropped his keys all over the table.',
            ask: 'Which group word gathers the keys? Tap it, then press Check.',
            widget: gather('keys', ['bunch', 'flock', 'team']),
            hint: 'Keys are things. Which word is for things held together?',
            why: '“A bunch of keys.” Keys held together on a ring are a bunch.' },
          { type: 'write', fig: pic('grp-cows', 'Six cows stand close together in a field.'), ask: 'Write a sentence about the cows. Use a group word.',
            need: ['herd', 'cows'], min: 4,
            needMsg: 'Name all the cows at once: the group word for cows, then of, then cows.',
            short: 'Add a few more words. Where are the cows?',
            example: 'I can see a herd of cows in the field.',
            hint: 'Which group word went with the cows earlier in this lesson?',
            why: 'Herd is the group word for cows. After of comes cows, a word for more than one.' },
        ],
        takeaways: ['A group word names many things together: a flock of birds.', 'After the group word comes of, then a naming word for more than one.', 'Group words can name animals, things or people.'],
        say: { prompt: 'In your own words: what is a group word? Give one.', ref: 'A group word names many things together, like a flock of birds. After it comes of, then a word for more than one.' },
      },
      {
        id: 'animals', title: 'Animals in groups', mins: 5,
        goal: 'Use flock, herd, school and swarm for groups of animals.',
        screens: [
          { type: 'widget', text: 'These fish are swimming here and there.',
            ask: 'Which group word gathers the fish? Tap it, then press Check.',
            widget: gather('fish', ['school', 'herd', 'flock']),
            hint: 'Fish swim in water. Which word is not for birds or for big land animals?',
            why: 'Many fish swimming together are a school of fish. This school is not a place for children. It is just the word for a group of fish.' },
          { type: 'say', title: 'Animal group words',
            text: 'Each kind of animal group has its own group word.',
            fig: grid([['flock', 'birds, sheep'], ['herd', 'cows, elephants'], ['school', 'fish'], ['swarm', 'bees']]) },
          { type: 'choice', fig: pic('grp-elephants', 'Five elephants walk together.'), text: 'Many elephants walk together.',
            ask: 'Which group word goes with elephants?',
            options: ['a herd of elephants', 'a flock of elephants', 'a school of elephants'], answer: 0,
            wrong: { 1: '“flock” is for birds or sheep. Elephants are big animals that walk on land.', 2: '“school” is for fish swimming together. Elephants walk on land.' },
            hint: 'Think of the cows in the field. Elephants walk on land, like cows.',
            why: '“A herd of elephants.” Herd is for big animals that walk on land, like cows and elephants.' },
          { type: 'widget', text: 'Busy bees are buzzing all over the garden.',
            ask: 'Which group word gathers the bees? Tap it, then press Check.',
            widget: gather('bees', ['swarm', 'flock', 'school']),
            hint: 'Look back at the animal group words. Which one goes with bees?',
            why: '“A swarm of bees.” Many bees flying together are a swarm.' },
          { type: 'sort', ask: 'Flock or herd? Choose the group word for each.', bins: ['flock', 'herd'],
            items: [['birds', 0], ['cows', 1], ['ducks', 0], ['elephants', 1], ['pigeons', 0], ['horses', 1]],
            hint: 'Do they fly, or are they big animals that walk on land?',
            why: 'Birds, ducks and pigeons are all birds, so they make a flock. Cows, elephants and horses are big animals that walk on land, so they make a herd.' },
          { type: 'widget', ask: 'One group word is wrong. Tap it.',
            widget: { type: 'mark', text: 'We saw a herd of fish in the pond.', answers: [3], what: 'mistake', whats: 'mistakes',
              notes: { fish: '“fish” is fine. One fish, many fish: it stays the same. Which word does not go with fish?', pond: '“pond” is fine. It is where the fish are.',
                We: '“We” is fine. Look for the group word.', saw: '“saw” is fine. Look for the group word.', a: '“a” is fine. Look at the word after it.', of: '“of” is fine. Look at the word before it.' } },
            hint: 'Find the group word. Does it go with fish?',
            why: '“A herd of fish” is not right. Herd is for big animals that walk on land. Fish make a school: “We saw a school of fish in the pond.”' },
          { type: 'fill', fig: pic('grp-sheep', 'Seven sheep stand close together on a hill.'),
            template: 'A {0} of sheep ate the grass.', bank: ['flock', 'school', 'swarm'], answers: ['flock'],
            ask: 'Which group word fits?',
            wrong: { school: '“school” is for fish swimming together. Sheep live on land.', swarm: '“swarm” is for bees flying together. Sheep cannot fly.' },
            hint: 'Look back at the animal group words. Which one has sheep in it?',
            why: '“A flock of sheep.” Sheep make a flock, just like birds. Sheep stays the same for more than one, as in One and many.' },
          { type: 'choice', text: 'Ravi went to a farm.', ask: 'Which sentence is right?',
            options: ['Ravi saw a herd of cows.', 'Ravi saw a flock of cows.', 'Ravi saw a bunch of cows.'], answer: 0,
            wrong: { 1: '“flock” is for birds or sheep. Cows are big animals that walk on land.', 2: '“bunch” is for things held together, like flowers or keys. Cows are animals.' },
            hint: 'Which group word goes with cows?',
            why: '“Ravi saw a herd of cows.” Cows are big animals that walk on land, so they make a herd.' },
          { type: 'write', fig: pic('grp-bees', 'Nine bees fly close together in the garden.'), ask: 'Write a sentence about the bees. Use a group word.',
            need: ['swarm', 'bees'], min: 4,
            needMsg: 'Name all the bees at once: the group word for bees, then of, then bees.',
            short: 'Add a few more words. Where are the bees?',
            example: 'A swarm of bees flew over the flowers.',
            hint: 'Which animal group word goes with bees?',
            why: 'Swarm is the group word for bees, and bees means more than one bee.' },
        ],
        takeaways: ['Flock is for birds or sheep. Herd is for big animals like cows and elephants.', 'A school of fish is many fish swimming together.', 'A swarm of bees is many bees flying together.'],
        say: { prompt: 'In your own words: why do we say a herd of cows, but a flock of birds?', ref: 'Herd is for big animals that walk on land, like cows. Flock is for birds, and for sheep.' },
      },
      {
        id: 'things', title: 'Things in groups', mins: 5,
        goal: 'Use bunch, pair and pile for groups of things, with a word for more than one after of.',
        screens: [
          { type: 'widget', text: 'Mei’s shoes are lost. One is over here, and one is over there.',
            ask: 'Which group word brings them together? Tap it, then press Check.',
            widget: gather('shoes', ['pair', 'herd', 'team']),
            hint: 'How many shoes are there? Which word is for things, not animals or people?',
            why: '“A pair of shoes.” A pair is two things that go together.' },
          { type: 'say', title: 'Groups of things',
            text: [`A ${term('pair')} is just two things that go together.`, 'Other groups of things have their own words too.'],
            fig: rows([['bunch', 'flowers, bananas, grapes, keys'], ['pair', 'shoes, socks'], ['pile', 'books, clothes']]) },
          { type: 'choice', fig: pic('grp-grapes', 'Fifteen grapes hang together on one stem.'), text: 'Look at the grapes on one stem.',
            ask: 'Which words fit the picture?',
            options: ['a bunch of grapes', 'a bunch of grape', 'a flock of grapes'], answer: 0,
            wrong: { 1: '“grape” names just one. After a group word and of, the word must mean more than one.', 2: '“flock” is for birds or sheep. Grapes are things.' },
            hint: 'Look at the word after of. Then look at the group word.',
            why: '“A bunch of grapes.” Many grapes held together on one stem are a bunch.' },
          { type: 'widget', text: 'Books are all over the floor.',
            ask: 'Which group word tidies them up? Tap it, then press Check.',
            widget: gather('books', ['pile', 'pair', 'flock']),
            hint: 'There are more than two books. Which word is for things put one on top of another?',
            why: '“A pile of books.” Books put one on top of another make a pile.' },
          { type: 'choice', text: 'Mum folds the clothes. She puts them one on top of another.', ask: 'What has Mum made?',
            options: ['a pile of clothes', 'a pair of clothes', 'a flock of clothes'], answer: 0,
            wrong: { 1: '“pair” is just two things that go together, like shoes. Mum folds lots of clothes.', 2: '“flock” is for birds or sheep. Clothes are things.' },
            hint: 'Which group word is for things put one on top of another?',
            why: '“A pile of clothes.” Things put one on top of another make a pile.' },
          { type: 'sort', ask: 'Is it right? Check the group word, and the word after of.', bins: ['Right', 'Not right'],
            items: [['a pair of socks', 0], ['a herd of keys', 1], ['a pile of books', 0], ['a pair of shoe', 1], ['a bunch of bananas', 0], ['a flock of shoes', 1]],
            hint: 'Does the group word fit the things? Does the last word mean more than one?',
            why: 'A pair of socks, a pile of books and a bunch of bananas are right. Herd is for animals, not keys. Flock is for birds or sheep, not shoes. A pair of shoe needs shoes, for more than one.' },
          { type: 'widget', ask: 'One word is wrong. Tap it.',
            widget: { type: 'mark', text: 'Dad bought a new pair of shoe.', answers: [6], what: 'mistake', whats: 'mistakes',
              notes: { pair: '“pair” is fine. Shoes go together in twos. Look at the word after of.', new: '“new” is fine. Look at the word after of.',
                Dad: '“Dad” is fine. Look at the word after of.', bought: '“bought” is fine. Look at the word after of.', a: '“a” is fine. Look at the word after of.', of: '“of” is fine. Look at the word just after it.' } },
            hint: 'A pair is two. Look at the last word.',
            why: '“shoe” should be “shoes”. A pair is two shoes, so the word after of must mean more than one.' },
          { type: 'widget', text: 'Grandma dropped her bananas on the table.',
            ask: 'Which group word gathers the bananas? Tap it, then press Check.',
            widget: gather('bananas', ['bunch', 'pair', 'school']),
            hint: 'There are more than two bananas. Which word is for things held together?',
            why: '“A bunch of bananas.” Bananas held together at the top are a bunch.' },
          { type: 'write', fig: pic('grp-socks', 'Two socks lie side by side.'), ask: 'Write a sentence about the socks. Use a group word.',
            need: ['pair', 'socks'], min: 4,
            needMsg: 'Name the two socks at once: the group word for two, then of, then socks.',
            short: 'Add a few more words. Whose socks are they?',
            example: 'I have a pair of new socks.',
            hint: 'How many socks are there? Which group word is for two?',
            why: 'Pair is the group word for two things that go together. After of comes socks, for more than one.' },
        ],
        takeaways: ['A pair is two things that go together: a pair of shoes.', 'A bunch is held together: a bunch of grapes. A pile is one on top of another: a pile of books.', 'The word after of means more than one: a pair of socks, not a pair of sock.'],
        say: { prompt: 'In your own words: what is a pair? Give one.', ref: 'A pair is two things that go together, like a pair of shoes or a pair of socks.' },
      },
      {
        id: 'people', title: 'People in groups', mins: 5,
        goal: 'Use team, class and crowd for groups of people, and choose the group word for animals, things or people.',
        screens: [
          { type: 'widget', text: 'The bell rings. The pupils are all over the playground.',
            ask: 'Which group word brings them together? Tap it, then press Check.',
            widget: gather('pupils', ['class', 'herd', 'pile']),
            hint: 'Pupils are people. Which word is not for animals or things?',
            why: '“A class of pupils.” Pupils who learn together with a teacher are a class.' },
          { type: 'say', title: 'Groups of people',
            text: ['People have group words too.', '“People” is already a word for more than one person.'],
            fig: rows([['team', 'players'], ['class', 'pupils'], ['crowd', 'people']]) },
          { type: 'choice', fig: pic('grp-people', 'Twelve people stand close together, watching fireworks.'), text: 'Lots of people watch the fireworks.',
            ask: 'Which words fit the picture?',
            options: ['a crowd of people', 'a pair of people', 'a pile of people'], answer: 0,
            wrong: { 1: '“pair” is just two. Count the people.', 2: '“pile” is for things put one on top of another, like books. These people are standing.' },
            hint: 'Count the people. Which group word is for lots of people?',
            why: '“A crowd of people.” Lots of people in one place are a crowd.' },
          { type: 'fill', fig: pic('grp-pupils', 'Seven pupils stand in two rows in front of the board, with their teacher.'),
            template: 'The {0} of pupils went to the zoo. They saw a {1} of elephants.', bank: ['class', 'herd', 'pile'], answers: ['class', 'herd'],
            ask: 'Fill in both gaps.',
            wrong: { herd: '“herd” is for big animals like elephants. Pupils are people.', class: '“class” is for pupils who learn together. Elephants are animals.', pile: '“pile” is for things put one on top of another, like books.' },
            hint: 'One gap is for people. One gap is for animals.',
            why: '“The class of pupils went to the zoo. They saw a herd of elephants.” Class is for pupils, and herd is for big animals that walk on land.' },
          { type: 'widget', ask: 'One word is wrong. Tap it.',
            widget: { type: 'mark', text: 'Mrs Tan teaches a class of pupil.', answers: [6], what: 'mistake', whats: 'mistakes',
              notes: { class: '“class” is fine. Look at the word after of.', Mrs: '“Mrs” is fine. It is part of the teacher’s name.', Tan: '“Tan” is fine. It is the teacher’s name.',
                teaches: '“teaches” is fine. Look at the word after of.', a: '“a” is fine. Look at the word after of.', of: '“of” is fine. Look at the word just after it.' } },
            hint: 'A class has many pupils. Look at the last word.',
            why: '“pupil” should be “pupils”. A class has many pupils, so the word after of must mean more than one.' },
          { type: 'sort', ask: 'Is each group word for animals, things or people?', bins: ['Animals', 'Things', 'People'],
            items: [['flock', 0], ['bunch', 1], ['team', 2], ['herd', 0], ['pile', 1], ['crowd', 2]],
            hint: 'Think of what each word goes with: a flock of what?',
            why: 'Flock and herd are for animals. Bunch and pile are for things. Team and crowd are for people.' },
          { type: 'choice', text: 'Ali went to a farm with Grandpa.', ask: 'Which sentence is right?',
            options: ['Ali fed a flock of ducks.', 'Ali fed a herd of ducks.', 'Ali fed a team of ducks.'], answer: 0,
            wrong: { 1: '“herd” is for big animals that walk on land, like cows. Ducks are birds.', 2: '“team” is for people who play or work together. Ducks are animals.' },
            hint: 'Ducks are birds. Which group word goes with birds?',
            why: '“Ali fed a flock of ducks.” Ducks are birds, so they make a flock.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['A', 'crowd', 'of', 'people', 'cheered', 'for', 'the', 'team', '.'], extra: ['flock'],
              alts: [['A', 'team', 'of', 'people', 'cheered', 'for', 'the', 'crowd', '.']],
              wrong: { flock: '“flock” is for birds or sheep. This sentence is about people.' } },
            why: '“A crowd of people cheered for the team.” Crowd and team are both group words for people.' },
          { type: 'write', text: 'Think about your class at school.', ask: 'Write a sentence about your class. Use “a class of”.',
            need: ['class', 'of', ['pupils', 'children']], min: 4,
            needMsg: 'Use “a class of”, then a word for more than one, like pupils.',
            short: 'Add a few more words. How many pupils are in your class?',
            example: 'I am in a class of 30 pupils.',
            hint: 'How many pupils are in your class?',
            why: 'Class is the group word for pupils who learn together.' },
        ],
        takeaways: ['Players who play together are a team.', 'Pupils who learn together are a class. Lots of people in one place are a crowd.', 'Choose the group word that fits: animals, things or people.'],
        say: { prompt: 'In your own words: what group words do you know for people?', ref: 'A team of players, a class of pupils and a crowd of people.' },
      },
    ],
    keyIdeas: [
      { id: 'group', text: 'A <b>group word</b> names many things together: a flock of birds, a bunch of flowers, a team of players.', say: 'What is a group word? Give one.',
        fig: pic('grp-birds', 'Seven birds fly together in a V.') },
      { id: 'of', text: 'After a group word comes <b>of</b>, then a naming word for <b>more than one</b>: a herd of cows, not a herd of cow.', say: 'Why is “a pair of shoe” not right?' },
      { id: 'animals', text: 'Animals: a <b>flock</b> of birds or sheep, a <b>herd</b> of cows or elephants, a <b>school</b> of fish, a <b>swarm</b> of bees.', say: 'Which group word goes with cows, and which goes with birds?',
        fig: pic('grp-fish', 'Nine fish swim together, all the same way.') },
      { id: 'things', text: 'Things: a <b>bunch</b> of flowers, bananas, grapes or keys, and a <b>pile</b> of books or clothes.', say: 'What do you call books put one on top of another?' },
      { id: 'pair', text: 'A <b>pair</b> is just two things that go together: a pair of shoes, a pair of socks.', say: 'What is a pair? Give one.',
        fig: pic('grp-shoes', 'Two shoes side by side.') },
      { id: 'people', text: 'People: a <b>team</b> of players, a <b>class</b> of pupils, a <b>crowd</b> of people.', say: 'What do you call lots of people in one place?' },
    ],
    glossary: [
      { term: 'group word', def: 'A word that names many things together, like flock, bunch or team. Also called a collective noun.' },
      { term: 'flock', def: 'A group of birds or sheep.' },
      { term: 'herd', def: 'A group of big animals that walk on land, like cows or elephants.' },
      { term: 'school', def: 'As a group word: a group of fish swimming together.' },
      { term: 'swarm', def: 'A group of bees flying together.' },
      { term: 'pair', def: 'Two things that go together, like shoes or socks.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'what', ask: 'Which words name many birds together?', options: ['a flock of birds', 'a flock of bird', 'a bunch of birds'], answer: 0,
        why: '“A flock of birds.” Flock is the group word for birds. After of comes birds, a word for more than one.' },
      { type: 'widget', lesson: 'what', ask: 'Tap the group word.',
        widget: { type: 'mark', text: 'Ravi has a bunch of keys.', answers: [3], what: 'group word', whats: 'group words' },
        why: '“bunch” is the group word. A bunch of keys is many keys held together.' },
      { type: 'choice', lesson: 'animals', ask: 'Which group word goes with fish?', options: ['a school of fish', 'a herd of fish', 'a flock of fish'], answer: 0,
        why: '“A school of fish.” Fish swimming together are a school. Herd is for big land animals, and flock is for birds or sheep.' },
      { type: 'widget', lesson: 'animals', ask: 'Which group word gathers the elephants? Tap it, then press Check.',
        widget: gather('elephants', ['herd', 'flock', 'school']),
        why: '“A herd of elephants.” Herd is for big animals that walk on land.' },
      { type: 'choice', lesson: 'things', ask: 'Which sentence is right?', options: ['I lost a pair of socks.', 'I lost a pair of sock.', 'I lost a flock of socks.'], answer: 0,
        why: '“I lost a pair of socks.” A pair is two, so the word after of means more than one. Flock is for birds or sheep.' },
      { type: 'fill', lesson: 'things', ask: 'Which group word fits?', template: 'Grandma bought a {0} of bananas.', bank: ['bunch', 'herd', 'team'], answers: ['bunch'],
        why: '“A bunch of bananas.” Bananas held together are a bunch. Herd is for animals, and team is for people.' },
      { type: 'choice', lesson: 'people', ask: 'Which words name lots of people in one place?', options: ['a crowd of people', 'a pair of people', 'a pile of people'], answer: 0,
        why: '“A crowd of people.” A pair is just two, and a pile is for things put one on top of another.' },
      { type: 'widget', lesson: 'people', ask: 'Make the sentence. One tile does not belong.',
        widget: { type: 'build', words: ['Our', 'team', 'of', 'players', 'won', '.'], extra: ['player'],
          wrong: { player: '“player” is for one. After a group word and of, the word must mean more than one.' } },
        why: '“Our team of players won.” After of comes players, a word for more than one.' },
    ],
    explain: [
      { q: 'Ben wrote: “I saw a herd of fish in the sea.” What needs fixing? Tell me why.',
        points: ['It should be “a school of fish”.', 'Herd is for big animals that walk on land, like cows.', 'Fish swimming together are a school.'],
        model: 'It should be “I saw a school of fish in the sea.” Herd is for big animals that walk on land, like cows and elephants. Many fish swimming together are a school of fish.' },
      { q: 'Mei wrote: “I bought a pair of sock.” What needs fixing? Tell me why.',
        points: ['It should be “a pair of socks”.', 'A pair is two things that go together.', 'After a group word and of, the word must mean more than one, so sock needs an s.'],
        model: 'It should be “I bought a pair of socks.” A pair is two socks that go together. After a group word and of, the word must mean more than one, so it is socks.' },
    ],
    simulate: [
      { title: 'Gather them', intro: 'Tap a group word. If it fits, the picture gathers into its group. Tap Next picture for another one.',
        widget: { type: 'grp-gather', kinds: FREE },
        prompts: ['Try herd with the birds. What does the line say?', 'Which word gathers the fish?', 'Find the two pictures that need pair.'] },
      { title: 'Which group word?', intro: 'Choose the group word that fits.',
        screens: [
          { type: 'choice', ask: 'A … of sheep', options: ['flock', 'school', 'pile'], answer: 0, cols: true, why: 'Sheep make a flock, just like birds.' },
          { type: 'choice', ask: 'A … of bees', options: ['swarm', 'herd', 'pair'], answer: 0, cols: true, why: 'Many bees flying together are a swarm.' },
          { type: 'choice', ask: 'A … of grapes', options: ['bunch', 'flock', 'team'], answer: 0, cols: true, why: 'Grapes held together on one stem are a bunch.' },
          { type: 'choice', ask: 'A … of cows', options: ['herd', 'flock', 'bunch'], answer: 0, cols: true, why: 'Cows are big animals that walk on land, so they make a herd.' },
          { type: 'choice', ask: 'A … of books', options: ['pile', 'swarm', 'class'], answer: 0, cols: true, why: 'Books put one on top of another make a pile.' },
          { type: 'choice', ask: 'A … of players', options: ['team', 'pile', 'school'], answer: 0, cols: true, why: 'Players who play together are a team.' },
        ] },
      { title: 'Fix the group words', intro: 'Each sentence has one word that is wrong. Tap it.',
        screens: [
          { type: 'widget', ask: 'Tap the word that is wrong.', widget: { type: 'mark', text: 'A flock of cows ate the grass.', answers: [1], what: 'mistake', whats: 'mistakes',
            notes: { cows: '“cows” is fine. Which word does not go with cows?' } },
            why: 'Flock is for birds or sheep. It should be “A herd of cows ate the grass.”' },
          { type: 'widget', ask: 'Tap the word that is wrong.', widget: { type: 'mark', text: 'Mei ate a bunch of grape.', answers: [5], what: 'mistake', whats: 'mistakes',
            notes: { bunch: '“bunch” is fine. Look at the word after of.' } },
            why: '“grape” should be “grapes”. After a group word and of, the word must mean more than one.' },
          { type: 'widget', ask: 'Tap the word that is wrong.', widget: { type: 'mark', text: 'We saw a herd of birds.', answers: [3], what: 'mistake', whats: 'mistakes',
            notes: { birds: '“birds” is fine. Which word does not go with birds?' } },
            why: 'Herd is for big animals that walk on land. Birds make a flock: “We saw a flock of birds.”' },
          { type: 'widget', ask: 'Tap the word that is wrong.', widget: { type: 'mark', text: 'I lost a pair of sock.', answers: [5], what: 'mistake', whats: 'mistakes',
            notes: { pair: '“pair” is fine. Look at the word after of.' } },
            why: '“sock” should be “socks”. A pair is two.' },
          { type: 'widget', ask: 'Tap the word that is wrong.', widget: { type: 'mark', text: 'A swarm of bee flew past.', answers: [3], what: 'mistake', whats: 'mistakes',
            notes: { swarm: '“swarm” is fine. Look at the word after of.' } },
            why: '“bee” should be “bees”. A swarm is many bees.' },
        ] },
    ],
  });
})();
