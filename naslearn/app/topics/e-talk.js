/* NasLearn · English · Talking about a picture (Primary 2 speaking)
   Speaking and Representing: picture talk and show and tell, as in school
   oral assessments at Primary 2. Saying who and what in a whole sentence,
   not one word, and saying what is happening rather than naming things
   (A boy is flying a kite.; is or are with an ing word is taught in
   Happening now, e-ing, and only pointed to here); adding where and when
   (in the park, on a windy day, at night); saying how someone feels from
   clues in the picture (a face, what they are doing) and giving a reason
   with because (I think the girl is happy because she won.); show and tell
   in order: what it is, what it looks like, what you do with it, why it is
   special (first, then, last; time words are taught in Writing a story,
   e-write); speaking clearly (a whole sentence, look at the listener, not
   too fast).
   Left out on purpose: voice and pace beyond "clearly, not too fast",
   asking and answering questions in a conversation, opinions about the
   picture beyond a feeling and its reason, and describing words beyond
   colour, size and feel (taught in Describing words).
   Topic scenes (prefix tlk): a windy park, the beach, a rainy bus stop,
   a bedroom at night, a playground, a race won, a dropped ice cream, a
   barking dog, a birthday present, show and tell in class, a teddy bear,
   a toy car. Topic CSS: tlk-steps and the widget and drawing classes below.
   Two widgets of its own, registered here:
     tlk-grow  rows of parts (who, doing what, where, when; or the four
               parts of a show and tell); tap one in each row and the
               sentence above grows. Check marks the parts that do not fit
               the picture. In the Play tab nothing is marked.
     tlk-clue  a picture with rings round things in it; tap the rings that
               are clues (to a feeling, a reason, the time or the weather).
               Check marks the ones that are not clues. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const hl = (t) => `<span class="hl">${t}</span>`;
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const steps = (list) => box(`<div class="tlk-steps">${list.map(([lab, txt], i) => `<div><i>${i + 1}</i><span><small>${lab}</small><b>${txt}</b></span></div>`).join('')}</div>`);
  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
  const WORD = ['no', 'one', 'two', 'three', 'four', 'five'];

  S.css('e-talk', `
.pic-svg .tlk-thin{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .tlk-eye,.pic-svg .tlk-tear{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.pic-svg .tlk-pole{fill:none;stroke:var(--ink2);stroke-width:4;stroke-linecap:round}
.pic-svg .tlk-tape{fill:none;stroke:var(--shu);stroke-width:3;stroke-linecap:round}
.pic-svg .tlk-shine{fill:none;stroke:var(--paper);stroke-width:3;stroke-linecap:round}
.pic-svg .tlk-t{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.tlk-steps{display:grid;gap:8px;width:100%;max-width:400px;margin:0 auto}
.tlk-steps>div{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:center;padding:8px 12px 8px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.tlk-steps i{font:700 18px/1 var(--text);font-style:normal;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--subj);border:1.5px solid var(--subj)}
.tlk-steps span{display:grid;gap:1px}
.tlk-steps small{font-size:15px;font-weight:700;color:var(--ink3)}
.tlk-steps b{font:400 19px/1.35 var(--text)}
.tlk-grow{display:grid;gap:14px}
.tlk-said{font-size:23px;line-height:1.6;text-align:center;min-height:2.4em;padding:10px 8px;border-bottom:2.5px solid var(--ink3)}
.tlk-said.talk{font-size:20px;text-align:left}
.tlk-start{color:var(--ink)}
.tlk-part{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj);padding:0 2px}
.tlk-part.right{color:var(--ink);border-bottom-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
.tlk-part.wrong{color:var(--ink);border-bottom-color:var(--shu);background:color-mix(in srgb,var(--shu) 11%,transparent)}
.tlk-part.new{animation:tlk-pop .32s ease-out}
.tlk-gap{display:inline-block;width:66px;height:1.3em;vertical-align:middle;border:2px dashed var(--line2);border-radius:8px;margin:0 2px}
@keyframes tlk-pop{from{background:color-mix(in srgb,var(--subj) 22%,transparent)}to{background:transparent}}
.tlk-rows{display:grid;gap:12px}
.tlk-row{display:grid;gap:6px}
.tlk-lab{font-size:15.5px;font-weight:700;color:var(--ink3)}
.tlk-opts{display:flex;flex-wrap:wrap;gap:8px}
.tlk-chip{appearance:none;font:400 18px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:48px;padding:8px 14px;text-align:left;cursor:pointer;touch-action:manipulation}
.tlk-chip:hover{border-color:var(--ink3)}
.tlk-chip:active{transform:translateY(2px)}
.tlk-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.tlk-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.tlk-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper));color:var(--ink)}
.tlk-note{font-size:16.5px;line-height:1.45;color:var(--ink2);text-align:center;min-height:24px;max-width:44ch;margin:0 auto}
.figbox:has(>.tlk-clue){padding:8px}
.tlk-clue{display:grid;gap:10px}
.tlk-pic{position:relative;width:100%;max-width:420px;margin:0 auto;container-type:inline-size}
.tlk-pic .pic-svg{max-width:none;width:100%}
.tlk-spot{position:absolute;appearance:none;margin:0;padding:0;border:2.5px dashed var(--subj);border-radius:50%;background:color-mix(in srgb,var(--paper) 15%,transparent);cursor:pointer;touch-action:manipulation}
.tlk-spot:hover{background:color-mix(in srgb,var(--subj) 12%,transparent)}
.tlk-spot[aria-pressed=true]{border:3.5px solid var(--subj);background:color-mix(in srgb,var(--subj) 22%,transparent)}
.tlk-spot.right{border:3.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 12%,transparent)}
.tlk-spot.wrong{border:3.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 18%,transparent)}
.tlk-spot:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.tlk-part.new{animation:none}.tlk-chip:active{transform:none}}
`);

  /* ---------- drawing parts (the pic widget's classes, so both themes work) ---------- */
  const f1 = (n) => +n.toFixed(1);
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const SUN = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 15}"/>`;
  const CLOUD = (x, y) => `<path class="fill" d="M${x - 36} ${y + 14}a14 14 0 0 1 4 -26a18 18 0 0 1 32 -6a16 16 0 0 1 30 10a12 12 0 0 1 -6 22z"/>`;
  const BIRDS = (x, y) => `<path class="ink" d="M${x} ${y}q5 -5 10 0q5 -5 10 0M${x + 26} ${y - 10}q4 -4 8 0q4 -4 8 0"/>`;
  const place = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const star = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; } return `<path class="kin" d="${d}Z"/>`; };
  const KITE = (x, y, s) => `<path class="dye" d="M${x} ${y - s}L${f1(x + s * 0.8)} ${y}L${x} ${f1(y + s * 1.3)}L${f1(x - s * 0.8)} ${y}z"/><path class="ink" d="M${x} ${y - s}V${f1(y + s * 1.3)}M${f1(x - s * 0.8)} ${y}H${f1(x + s * 0.8)}M${x} ${f1(y + s * 1.3)}q-7 7 0 13t0 13"/>`;

  /* A child (or grown up) like S.PERSON, with a face that shows a feeling. */
  const HAIR = {
    short: '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>',
    long: '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>',
  };
  const WIDE = '<circle class="tlk-eye" cx="-4.6" cy="-62" r="3"/><circle class="tlk-eye" cx="4.6" cy="-62" r="3"/><circle class="dot" cx="-4.6" cy="-61.6" r="1.4"/><circle class="dot" cx="4.6" cy="-61.6" r="1.4"/>';
  /** A face centred on (0, -62). o.mood: happy, sad, scared, surprised (or none for a small smile);
      o.hair 'long'; o.down (looking down); o.tear; o.tache (a grown up's moustache). */
  const face = (o) => {
    const m = o.mood || '', dy = o.down ? 2.5 : 0;
    let f = `<circle class="paper" cx="0" cy="-62" r="13"/>${HAIR[o.hair === 'long' ? 'long' : 'short']}`;
    f += m === 'scared' || m === 'surprised' ? WIDE : `<circle class="dot" cx="-4.5" cy="${-62 + dy}" r="1.6"/><circle class="dot" cx="4.5" cy="${-62 + dy}" r="1.6"/>`;
    if (m === 'sad') f += '<path class="tlk-thin" d="M-8.5 -65.5l4.5 -2.2M8.5 -65.5l-4.5 -2.2"/>';
    if (m === 'scared') f += '<path class="tlk-thin" d="M-8.5 -66.8l4.5 -2.4M8.5 -66.8l-4.5 -2.4"/>';
    if (m === 'surprised') f += '<path class="tlk-thin" d="M-8.5 -67.5q3.5 -3 7 0M1.5 -67.5q3.5 -3 7 0"/>';
    if (o.tache) f += '<path class="tlk-thin" d="M-5 -58.6q2.5 -2.2 5 0q2.5 -2.2 5 0"/>';
    f += m === 'happy' ? '<path class="ink" d="M-5.5 -56.5q5.5 6 11 0"/>'
      : m === 'sad' ? '<path class="ink" d="M-5 -52.5q5 -4.5 10 0"/>'
      : m === 'scared' ? '<path class="tlk-thin" d="M-5.5 -54l2.2 -2l2.2 2l2.2 -2l2.2 2l2.2 -2"/>'
      : m === 'surprised' ? '<ellipse class="dot" cx="0" cy="-54.5" rx="2.6" ry="3.4"/>'
      : '<path class="ink" d="M-4 -56q4 3 8 0"/>';
    if (o.tear) f += '<path class="tlk-tear" d="M-6.5 -58.5q-2.4 3.6 0 5q2.4 -1.4 0 -5z"/>';
    return f;
  };
  const ARMS = {
    down: 'M-12 -42l-12 18M12 -42l12 18',
    up: 'M-12 -42l-12 -22M12 -42l12 -22',
    wide: 'M-12 -42l-22 -20M12 -42l22 -20',
    upR: 'M-12 -42l-12 18M12 -42l12 -22',
    run: 'M-12 -42l-14 -12M12 -42l12 20',
    scared: 'M-12 -42l-9 -3l1 -13M12 -42l9 -3l-1 -13',
    hold: 'M-12 -42l-6 12l8 4M12 -42l6 12l-8 4',
  };
  const LEGS = { stand: 'M-7 -16l-4 16M7 -16l4 16', walk: 'M-7 -16l-9 16M7 -16l9 16', run: 'M-7 -16l-14 12M7 -16l12 16', back: 'M-7 -16l-11 16M7 -16l1 16' };
  /** Standing on (x, y). o: the face options, arms and legs (a key above or a path), front (drawn on top). */
  const kid = (x, y, k, o) => {
    o = o || {};
    const arms = ARMS[o.arms] || o.arms || ARMS.down, legs = LEGS[o.legs] || o.legs || LEGS.stand;
    return place(x, y, k, `<path class="fill" d="M-12 -46h24l4 30h-32z"/><path class="ink" d="${arms}${legs}"/>${face(o)}${o.front || ''}`);
  };
  /** Sitting with the hips on (x, y). */
  const sitter = (x, y, k, o) => {
    o = o || {};
    return place(x, y, k, `<path class="fill" d="M-11 -30h22l3 30h-28z"/><path class="ink" d="${o.arms || 'M-11 -26l-8 14M11 -26l8 14'}${o.legs || 'M-7 0l-2 22M7 0l2 22'}"/><g transform="translate(0 16)">${face(o)}</g>${o.front || ''}`);
  };
  /** An open book held in front of a sitting person, at (0, -18). */
  const BOOK = '<path class="paper" d="M0 -24q-9 -4 -16 -2v12q8 -2 16 2zM0 -24q9 -4 16 -2v12q-8 -2 -16 2z"/>';
  /** A dog facing right, standing on (0, 0). */
  const DOG = '<path class="ink" d="M-20 -28q-12 -4 -11 -16"/><path class="ink" d="M-14 -20v20M-6 -19v19M8 -19v19M15 -20v20"/>'
    + '<ellipse class="dye" cx="0" cy="-27" rx="22" ry="11"/><circle class="dye" cx="22" cy="-38" r="10"/>'
    + '<path class="dye" d="M15 -46q-8 2 -6 13q6 -1 8 -8z"/><circle class="dot" cx="25" cy="-40" r="1.6"/><circle class="dot" cx="32" cy="-36" r="2"/>';
  const UMBRELLA = '<path class="ink" d="M16 -56V-98"/><path class="dye" d="M-18 -96a34 22 0 0 1 68 0q-8.5 -6 -17 0q-8.5 -6 -17 0q-8.5 -6 -17 0q-8.5 -6 -17 0z"/>';
  /** The back of a child's head and shoulders, seen from behind, at the bottom of the picture. */
  const BACK = (x, y) => `<path class="fill" d="M${x - 36} 172q0 -24 36 -24q36 0 36 24z"/><circle class="paper" cx="${x - 18.5}" cy="${y + 1}" r="4.5"/><circle class="paper" cx="${x + 18.5}" cy="${y + 1}" r="4.5"/><circle class="dye" cx="${x}" cy="${y - 3}" r="17"/>`;
  /** A small teddy bear for a child to hold, centred on (0, -32). */
  const TEDDY = '<circle class="dye" cx="-6" cy="-46" r="3.2"/><circle class="dye" cx="6" cy="-46" r="3.2"/><ellipse class="dye" cx="0" cy="-28" rx="8" ry="9"/>'
    + '<circle class="dye" cx="0" cy="-40" r="7"/><circle class="dot" cx="-2.6" cy="-41" r="1.1"/><circle class="dot" cx="2.6" cy="-41" r="1.1"/><path class="shu" d="M0 -33l-5 -3v6zM0 -33l5 -3v6z"/>';

  /* ---------- scenes ---------- */
  const SC = {}, ALT = {};
  const scene = (name, alt, svg) => { SC[name] = svg; ALT[name] = alt; S.scene(name, svg); };
  const pic = (name, alt) => ({ type: 'pic', scene: name, alt: alt || ALT[name] });

  scene('tlk-park', 'A windy day in the park. A boy flies a kite. A girl walks her dog, and the dog wags its tail. A man sits on a bench and reads a book under a tree.',
    ground(160) + SUN(226, 28, 13) + BIRDS(156, 24)
    + '<rect class="paper" x="304" y="72" width="14" height="44" rx="2"/><circle class="fill" cx="311" cy="56" r="24"/>'
    + '<ellipse class="fill" cx="276" cy="30" rx="4.5" ry="2.6" transform="rotate(-24 276 30)"/><ellipse class="fill" cx="262" cy="48" rx="4.5" ry="2.6" transform="rotate(18 262 48)"/><ellipse class="fill" cx="250" cy="66" rx="4.5" ry="2.6" transform="rotate(-30 250 66)"/>'
    + '<path class="ink" opacity=".55" d="M146 52q12 -5 24 0M158 64q10 -4 20 0M146 76q12 -5 24 0"/>'
    + kid(52, 160, 0.95, { arms: 'upR', mood: 'happy' }) + '<path class="ink" d="M75 99Q104 86 120 53.5"/>' + KITE(120, 34, 15)
    + kid(150, 160, 0.95, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l18 10', legs: 'walk' })
    + '<path class="ink" d="M178.5 129.6Q206 142 233 128"/>' + place(220, 160, 0.95, DOG) + '<path class="ink" opacity=".6" d="M186 110l-4 -5M183 119h-7"/>'
    + '<rect class="paper" x="256" y="112" width="66" height="6" rx="2"/><path class="ink" d="M262 118v16M316 118v16M260 141v19M318 141v19"/><rect class="paper" x="252" y="134" width="74" height="7" rx="2"/>'
    + sitter(289, 134, 1, { down: true, tache: true, arms: 'M-11 -26l-8 12l7 2M11 -26l8 12l-7 2', legs: 'M-7 0l-2 26M7 0l2 26', front: BOOK }));

  scene('tlk-beach', 'A sunny morning at the beach. Two children build a sandcastle with a spade and a bucket. A man swims in the sea and waves.',
    '<path class="soft" d="M10 62h320v50H10z"/><path class="ink" opacity=".5" d="M20 76q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0M20 94q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0"/>'
    + SUN(298, 30, 16) + '<path class="ink" d="M206 40q6 -6 12 0q6 -6 12 0"/>' + ground(160)
    + place(262, 141.6, 0.8, face({ mood: 'happy' })) + '<path class="ink" d="M272 104l14 -22"/>'
    + '<path class="soft" d="M236 104q8 -5 16 0t16 0t16 0t16 0V113H236z"/><path class="ink" opacity=".7" d="M236 104q8 -5 16 0t16 0t16 0t16 0"/>'
    + kid(54, 160, 0.95, { mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l16 16' }) + '<path class="ink" d="M81 135L96 149"/><path class="dye" d="M94 145l9 4l-4 9l-9 -4z"/>'
    + '<path class="paper" d="M106 160V136h6v-6h6v6h8v-6h6v6h8v-6h6v6h6V160Z"/><path class="ink" d="M129 130V112M123 160v-8a6 6 0 0 1 12 0v8"/><path class="dye" d="M129 112l12 4l-12 4z"/>'
    + kid(180, 160, 0.95, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-14 14M12 -42l12 18' }) + '<path class="ink" d="M150 140q5 -9 11 0"/><path class="dye" d="M147 140h17l-2 16h-13z"/>');

  scene('tlk-rain', 'A rainy day. A boy holds an umbrella and waits at the bus stop. A bus is coming. There are puddles on the ground.',
    CLOUD(76, 26) + CLOUD(196, 22) + CLOUD(300, 28) + ground(160)
    + `<path class="ink" d="${[[24, 58], [44, 92], [28, 128], [92, 64], [86, 104], [104, 136], [206, 60], [214, 96], [244, 58], [282, 62], [320, 54], [206, 130]].map(([x, y]) => `M${x} ${y}l-4 10`).join('')}"/>`
    + '<ellipse class="soft" cx="96" cy="160" rx="24" ry="4"/><ellipse class="soft" cx="204" cy="160" rx="18" ry="4"/><path class="ink" opacity=".5" d="M88 156q8 -3 16 0M198 156q6 -3 12 0"/>'
    + '<path class="tlk-pole" d="M64 160V56"/><rect class="paper" x="42" y="28" width="44" height="28" rx="4"/><rect class="dye" x="51" y="34" width="26" height="13" rx="3"/><rect class="paper" x="55" y="37" width="18" height="5" rx="1"/><circle class="dot" cx="56" cy="49" r="2.6"/><circle class="dot" cx="72" cy="49" r="2.6"/>'
    + '<rect class="dye" x="228" y="84" width="124" height="68" rx="10"/>' + [240, 268, 296, 324].map((x) => `<rect class="paper" x="${x}" y="94" width="22" height="22" rx="3"/>`).join('')
    + '<circle class="kin" cx="236" cy="136" r="4"/><circle class="dot" cx="256" cy="151" r="9"/><circle class="paper" cx="256" cy="151" r="3.5"/><circle class="dot" cx="318" cy="151" r="9"/><circle class="paper" cx="318" cy="151" r="3.5"/>'
    + kid(140, 160, 1, { arms: 'M-12 -42l-10 16M12 -42l4 -14', front: UMBRELLA }));

  scene('tlk-night', 'A bedroom at night. The moon and stars shine through the window. A lamp is on. A girl sits up in bed and reads a book.',
    ground(160)
    + '<rect class="paper" x="36" y="20" width="96" height="72" rx="3"/><rect class="soft" x="42" y="26" width="84" height="60"/>'
    + '<path class="kin" d="M66 31A12 12 0 0 0 66 55A6 12 0 0 1 66 31Z"/>' + star(106, 38, 5.5) + star(114, 72, 4.5) + star(58, 74, 4) + star(92, 58, 3.5)
    + '<path class="ink" d="M84 26v60M42 56h84M24 16h120"/><path class="dye" d="M28 16h14v84q-8 -6 -14 0z"/><path class="dye" d="M126 16h14v84q-6 -6 -14 0z"/>'
    + '<rect class="fill" x="100" y="124" width="36" height="36" rx="2"/><path class="ink" d="M118 124v-12"/><path class="kin" d="M105 112h26l-5 -16h-16z"/><path class="ink" opacity=".55" d="M100 102l-7 -4M136 102l7 -4M118 90v-7"/>'
    + '<ellipse class="dye" cx="54" cy="157" rx="9" ry="4"/><ellipse class="dye" cx="74" cy="157" rx="9" ry="4"/>'
    + '<rect class="paper" x="156" y="86" width="12" height="74" rx="3"/><rect class="paper" x="318" y="114" width="10" height="46" rx="3"/><rect class="fill" x="160" y="128" width="162" height="16" rx="3"/><ellipse class="paper" cx="190" cy="114" rx="22" ry="9"/>'
    + sitter(206, 128, 1, { hair: 'long', down: true, arms: 'M-11 -26l-6 12l9 2M11 -26l6 12l-9 2', legs: 'M0 0', front: BOOK })
    + '<path class="dye" d="M178 142v-18q0 -6 8 -6h128q6 0 6 6v18z"/>');

  scene('tlk-slide', 'A sunny day at the playground. A boy swings on a swing. A girl goes down the slide with her arms up.',
    SUN(306, 30, 14) + CLOUD(184, 28) + '<path class="ink" d="M240 30q5 -5 10 0q5 -5 10 0"/>' + ground(160)
    + '<path class="tlk-pole" d="M34 160V44M130 160V44M28 44H136"/><path class="ink" d="M64 44V112M100 44V112"/><rect class="dye" x="58" y="110" width="48" height="6" rx="2"/>'
    + sitter(82, 110, 0.95, { mood: 'happy', arms: 'M-11 -26l-8 -6l-2 -14M11 -26l8 -6l2 -14', legs: 'M-7 0l-2 20M7 0l2 20' })
    + '<path class="tlk-pole" d="M206 160V72M224 160V72"/><path class="ink" d="M206 146h18M206 132h18M206 118h18M206 104h18M206 90h18"/><rect class="paper" x="200" y="66" width="40" height="8" rx="2"/>'
    + '<path class="dye" d="M238 68L328 148V158L238 78Z"/>'
    + sitter(272, 99, 0.9, { hair: 'long', mood: 'happy', arms: 'M-11 -26l-10 -16M11 -26l10 -16', legs: 'M-6 0l16 14M6 0l16 11' }));

  scene('tlk-win', 'A race. A girl runs through the finish tape with her arms up and a big smile. A boy runs behind her.',
    SUN(40, 32, 15) + ground(160)
    + '<path class="tlk-pole" d="M160 160V36M312 160V36"/><rect class="paper" x="158" y="28" width="156" height="22" rx="3"/><text class="tlk-t" x="236" y="44">Finish</text>'
    + '<path class="tlk-tape" d="M160 104q10 14 22 18M312 104q-10 14 -22 20"/>'
    + kid(70, 160, 0.85, { arms: 'run', legs: 'run' })
    + kid(236, 160, 1.2, { hair: 'long', mood: 'happy', arms: 'wide', legs: 'run' }));

  scene('tlk-ice', 'A sunny day. A boy holds an empty ice cream cone. His ice cream has fallen on the ground. He looks sad and has a tear. An ice cream cart is behind him.',
    SUN(40, 30, 15) + ground(160)
    + '<rect class="paper" x="226" y="100" width="86" height="48" rx="4"/><rect class="dye" x="226" y="100" width="86" height="10"/><path class="ink" d="M269 100V48"/>'
    + '<path class="dye" d="M227 52a42 20 0 0 1 84 0q-10.5 -6 -21 0q-10.5 -6 -21 0q-10.5 -6 -21 0q-10.5 -6 -21 0z"/>'
    + '<path class="kin" d="M262 120l7 16l7 -16z"/><circle class="shu" cx="269" cy="116" r="7"/>'
    + '<circle class="dot" cx="244" cy="152" r="8"/><circle class="paper" cx="244" cy="152" r="3"/><circle class="dot" cx="296" cy="152" r="8"/><circle class="paper" cx="296" cy="152" r="3"/>'
    + '<path class="shu" d="M172 160q-1 -13 14 -14q15 1 14 14z"/><circle class="shu" cx="166" cy="152" r="2.2"/><circle class="shu" cx="206" cy="151" r="2"/>'
    + kid(104, 160, 1.15, { mood: 'sad', tear: true, arms: 'M-12 -42l-12 18M12 -42l26 4', front: '<path class="kin" d="M38 -38l-7 -15h14z"/><path class="tlk-thin" d="M34 -49l7 4M33 -45l8 3"/>' }));

  scene('tlk-dog', 'A girl steps back with her hands up and her eyes wide. A big dog is barking at her. There is a fence and a flower.',
    '<path class="ink" opacity=".35" d="M10 118H330M10 134H330' + [30, 70, 110, 150, 190, 230, 270, 310].map((x) => `M${x} 108V160`).join('') + '"/>' + ground(160)
    + '<path class="ink" d="M26 160v-20"/>' + [[26, 128], [34, 134], [31, 143], [21, 143], [18, 134]].map(([x, y]) => `<circle class="kin" cx="${x}" cy="${y}" r="5"/>`).join('') + '<circle class="dye" cx="26" cy="136" r="4"/>'
    + kid(92, 160, 1.15, { hair: 'long', mood: 'scared', arms: 'scared', legs: 'back' })
    + place(250, 160, 1.75, '<g transform="scale(-1 1)">' + DOG + '<path class="ink" d="M24 -31q5 4 11 2"/></g>')
    + '<path class="ink" d="M184 82l-10 -6M182 94h-12M184 106l-10 6"/>');

  scene('tlk-gift', 'A birthday party, with balloons and a cake with candles. A boy has his hands up, his mouth open and his eyes wide. A teddy bear peeks out of an open present on the table.',
    '<path class="ink" d="M34 43q-4 20 4 40M58 35q4 20 -2 46M306 41q-4 18 2 36"/>' + SUN(34, 30, 13) + '<circle class="dye" cx="58" cy="22" r="13"/><circle class="fill" cx="306" cy="28" r="13"/>'
    + ground(160) + '<rect class="fill" x="120" y="126" width="190" height="8" rx="2"/><path class="ink" d="M130 134v26M300 134v26"/>'
    + '<circle class="fill" cx="153" cy="80" r="4.5"/><circle class="fill" cx="173" cy="80" r="4.5"/><circle class="fill" cx="163" cy="89" r="11"/><circle class="dot" cx="159" cy="87" r="1.5"/><circle class="dot" cx="167" cy="87" r="1.5"/><circle class="dot" cx="163" cy="92" r="1.8"/>'
    + '<rect class="dye" x="140" y="94" width="46" height="32" rx="2"/><rect class="kin" x="159" y="94" width="8" height="32"/>'
    + '<rect class="dye" x="186" y="76" width="44" height="9" rx="2" transform="rotate(28 208 80)"/>'
    + '<rect class="fill" x="236" y="104" width="52" height="22" rx="3"/><path class="dye" d="M236 112q6.5 6 13 0t13 0t13 0t13 0v-8h-52z"/>'
    + [249, 261, 273].map((x) => `<rect class="paper" x="${x}" y="90" width="5" height="14" rx="1"/><path class="kin" d="M${x + 2.5} 80c4 5 4 9 0 10c-4 -1 -4 -5 0 -10z"/>`).join('')
    + kid(80, 160, 1.15, { mood: 'surprised', arms: 'M-12 -42l-14 -20M12 -42l14 -20' }));

  scene('tlk-show', 'Show and tell in class. A girl stands at the front by the whiteboard and holds up her teddy bear. Two children sit and listen.',
    '<rect class="paper" x="70" y="12" width="200" height="70" rx="4"/><path class="ink" opacity=".35" d="M86 30h50M86 44h40M86 58h46M206 30h48M212 44h42M206 58h30"/>'
    + ground(140) + kid(170, 140, 1.1, { hair: 'long', mood: 'happy', arms: 'hold', front: TEDDY })
    + BACK(54, 150) + BACK(292, 152));

  scene('tlk-bear', 'A brown teddy bear with soft fur, round ears and a red bow.',
    ground(160)
    + '<ellipse class="dye" cx="146" cy="150" rx="16" ry="10"/><ellipse class="dye" cx="194" cy="150" rx="16" ry="10"/><ellipse class="paper" cx="146" cy="151" rx="8" ry="5.5"/><ellipse class="paper" cx="194" cy="151" rx="8" ry="5.5"/>'
    + '<ellipse class="dye" cx="138" cy="116" rx="10" ry="18" transform="rotate(20 138 116)"/><ellipse class="dye" cx="202" cy="116" rx="10" ry="18" transform="rotate(-20 202 116)"/>'
    + '<ellipse class="dye" cx="170" cy="120" rx="32" ry="30"/><ellipse class="fill" cx="170" cy="124" rx="16" ry="15"/>'
    + '<circle class="dye" cx="148" cy="44" r="10"/><circle class="dye" cx="192" cy="44" r="10"/><circle class="paper" cx="148" cy="44" r="5"/><circle class="paper" cx="192" cy="44" r="5"/>'
    + '<circle class="dye" cx="170" cy="66" r="27"/><ellipse class="paper" cx="170" cy="77" rx="12" ry="9"/><ellipse class="dot" cx="170" cy="73" rx="4" ry="3"/><path class="ink" d="M165 81q5 4 10 0"/>'
    + '<circle class="dot" cx="160" cy="60" r="2.6"/><circle class="dot" cx="180" cy="60" r="2.6"/>'
    + '<path class="shu" d="M170 94l-15 -8v16zM170 94l15 -8v16z"/><circle class="shu" cx="170" cy="94" r="4"/>');

  scene('tlk-car', 'A shiny red toy car with four round wheels.',
    ground(160)
    + '<path class="shu" d="M64 142V130q0 -14 14 -16l40 -4l26 -24h60l28 24l30 4q14 2 14 16V142Z"/>'
    + '<path class="paper" d="M148 92h24v18h-44zM180 92h22l22 18h-44z"/><path class="tlk-shine" d="M84 124h28M240 122h14"/>'
    + '<circle class="kin" cx="268" cy="124" r="4"/><circle class="dot" cx="112" cy="143" r="17"/><circle class="paper" cx="112" cy="143" r="7"/><circle class="dot" cx="230" cy="143" r="17"/><circle class="paper" cx="230" cy="143" r="7"/>');

  /* ---------- tlk-grow: tap a part in each row; the sentence grows ----------
     cfg: rows [{ label: 'Who', opts: ['A boy', 'A girl'], answer: 0 }] (answer is the index that fits the picture),
          start (words already there, before the rows), end ('.' by default; '' when each option is a whole
          sentence, as in a show and tell), wrong { 'option text': 'message' }.
     Tap a part to put it in; tap it again to take it out; tap another in the same row to swap.
     Marked by Check when a row has an answer, unless in ctx.figure or ctx.free mode. */
  S.widget('tlk-grow', (host, cfg, ctx) => {
    const rows = cfg.rows || [];
    const marked = !ctx.figure && !ctx.free && rows.some((r) => r.answer != null);
    const end = cfg.end == null ? '.' : cfg.end;
    const noun = end ? 'sentence' : 'talk';
    const pick = rows.map(() => null), mark = rows.map(() => '');
    let fresh = -1, locked = false;
    const w = el('div', 'tlk-grow');
    w.innerHTML = `<div class="tlk-said${end ? '' : ' talk'}"></div>
      <div class="tlk-rows">${rows.map((r, k) => `<div class="tlk-row"><div class="tlk-lab">${esc(r.label)}</div><div class="tlk-opts" role="group" aria-label="${esc(r.label)}">${r.opts.map((o, j) => `<button type="button" class="tlk-chip" data-r="${k}" data-o="${j}" aria-pressed="false">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="tlk-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const said = w.querySelector('.tlk-said'), noteEl = w.querySelector('.tlk-note');
    const chips = [...w.querySelectorAll('.tlk-chip')];
    const TAP = rows.length > 1 ? 'Tap one part from each row.' : 'Tap a part to add it.';
    const note = (t) => { noteEl.textContent = t; };
    const text = (k) => (pick[k] == null ? '' : rows[k].opts[pick[k]]);
    const full = () => rows.every((_, k) => pick[k] != null);
    const sentence = () => [cfg.start, ...rows.map((_, k) => text(k))].filter(Boolean).join(' ') + (full() ? end : '');
    function paint() {
      const bits = rows.map((_, k) => (pick[k] == null ? '<span class="tlk-gap" aria-hidden="true"></span>'
        : `<span class="tlk-part${mark[k] ? ' ' + mark[k] : ''}${k === fresh && !S.reducedMotion() ? ' new' : ''}">${esc(text(k))}</span>`));
      said.innerHTML = (cfg.start ? `<span class="tlk-start">${esc(cfg.start)}</span> ` : '') + bits.join(' ') + (full() && end ? esc(end) : '');
      said.setAttribute('aria-label', `Your ${noun}: ${sentence() || 'nothing yet'}`);
      chips.forEach((b) => {
        const k = +b.dataset.r, on = pick[k] === +b.dataset.o;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', on && mark[k] === 'right');
        b.classList.toggle('wrong', on && mark[k] === 'wrong');
      });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.tlk-chip'); if (!b) return;
      const k = +b.dataset.r, j = +b.dataset.o, was = pick[k], t = rows[k].opts[j];
      mark.fill('');
      let said1;
      const qt = /[.?]$/.test(t) ? `“${t}”` : `“${t}”.`; // no second full stop after a whole sentence
      if (was === j) { pick[k] = null; fresh = -1; said1 = `You took out ${qt}`; }
      else { pick[k] = j; fresh = k; said1 = was == null ? `You added ${qt}` : `“${rows[k].opts[was]}” is now ${qt}`; }
      note(full() ? `${said1} Your ${noun}: ${sentence()}` : `${said1} ${rows.length > 1 ? 'Now choose from the other rows.' : ''}`.trim());
      S.sfx('tap'); paint(); ctx.changed();
      if (full() && S.pref('readAloud', false)) S.speak(sentence());
    });
    note(TAP); paint();
    return {
      speak: () => `${sentence() ? `Your ${noun} so far: ${sentence()}. ` : ''}${rows.map((r) => `${r.label}: ${r.opts.join(', ')}`).join('. ')}`,
      ready: () => !marked || full(),
      check() {
        if (!marked) return { ok: true };
        const bad = rows.map((_, k) => k).filter((k) => rows[k].answer != null && pick[k] !== rows[k].answer);
        rows.forEach((r, k) => { mark[k] = r.answer == null ? '' : bad.includes(k) ? 'wrong' : 'right'; });
        fresh = -1; paint();
        if (!bad.length) { note(`Your ${noun}: ${sentence()}`); return { ok: true }; }
        note(bad.length === 1 ? 'The part marked needs another look.' : 'The parts marked need another look.');
        const t = text(bad[0]);
        return { ok: false, msg: (cfg.wrong && cfg.wrong[t]) || `Look at the picture again. Does it show “${t}”?` };
      },
      retry() {
        rows.forEach((_, k) => { if (mark[k] === 'wrong') pick[k] = null; });
        mark.fill(''); fresh = -1; note(TAP); paint();
      },
      reveal() {
        rows.forEach((r, k) => { if (r.answer != null) { pick[k] = r.answer; mark[k] = 'right'; } });
        fresh = -1; paint(); note(`Your ${noun}: ${sentence()}`);
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- tlk-clue: tap the clues in a picture ----------
     cfg: scene (a tlk scene), alt, spots [{ x, y, r, name: 'her face', ok: true, no: 'why it is not a clue' }]
          in the picture's units (340 by 172; r at least 24, so each ring is at least 46 px wide on a phone),
          what ('clue'), whats ('clues').
     Each ring is a button. Tap to choose it, tap again to take it back.
     Marked by Check unless in ctx.figure or ctx.free mode. */
  S.widget('tlk-clue', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const spots = cfg.spots || [];
    const what = cfg.what || 'clue', whats = cfg.whats || what + 's';
    const sel = new Set(), mk = spots.map(() => '');
    let locked = false;
    const pc = (v, of) => `${f1(v / of * 100)}%`;
    // Each ring sits on its spot and is never smaller than 46 px across. The cqw lines follow the % lines as a fallback.
    const cq = (v) => `${f1(v / 340 * 100)}cqw`;
    const ring = (s) => `left:${pc(s.x - s.r, 340)};top:${pc(s.y - s.r, 172)};width:${pc(2 * s.r, 340)};height:${pc(2 * s.r, 172)};`
      + `width:max(46px,${cq(2 * s.r)});height:max(46px,${cq(2 * s.r)});left:calc(${cq(s.x)} - max(23px,${cq(s.r)}));top:calc(${cq(s.y)} - max(23px,${cq(s.r)}))`;
    const w = el('div', 'tlk-clue');
    w.innerHTML = `<div class="tlk-pic"><svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || ALT[cfg.scene] || 'A picture')}">${SC[cfg.scene] || ''}</svg>`
      + spots.map((s, i) => `<button type="button" class="tlk-spot" data-i="${i}" aria-pressed="false" aria-label="${esc(s.name)}" style="${ring(s)}"></button>`).join('')
      + '</div><div class="tlk-note" aria-live="polite"></div>';
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.tlk-spot')], noteEl = w.querySelector('.tlk-note');
    const TAP = 'Tap a ring in the picture to choose it.';
    const note = (t) => { noteEl.textContent = t; };
    const chosen = () => spots.map((s, i) => i).filter((i) => sel.has(i)).map((i) => spots[i].name);
    const oks = () => spots.filter((s) => s.ok).map((s) => s.name);
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    function paint() {
      btns.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(sel.has(i)));
        b.classList.toggle('right', mk[i] === 'right');
        b.classList.toggle('wrong', mk[i] === 'wrong');
      });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.tlk-spot'); if (!b) return;
      const i = +b.dataset.i, s = spots[i];
      mk.fill('');
      if (sel.has(i)) sel.delete(i); else sel.add(i);
      const now = chosen();
      note(sel.has(i) ? `You chose ${s.name}.${now.length > 1 ? ` Chosen: ${and(now)}.` : ''}`
        : `You took back ${s.name}.${now.length ? ` Chosen: ${and(now)}.` : ' Nothing is chosen now.'}`);
      S.sfx('tap'); paint(); ctx.changed();
    });
    note(TAP); paint();
    return {
      speak: () => `In the picture, the rings are round: ${and(spots.map((s) => s.name))}.`,
      ready: () => !marked || sel.size > 0,
      check() {
        if (!marked) return { ok: true };
        const extra = [...sel].filter((i) => !spots[i].ok), miss = spots.map((s, i) => i).filter((i) => spots[i].ok && !sel.has(i));
        if (!extra.length && !miss.length) {
          spots.forEach((s, i) => { mk[i] = s.ok ? 'right' : ''; }); paint();
          note(`${oks().length > 1 ? 'The ' + whats : 'The ' + what}: ${and(oks())}.`);
          return { ok: true };
        }
        extra.forEach((i) => { mk[i] = 'wrong'; }); paint();
        if (extra.length) {
          note(extra.length === 1 ? 'The ring marked needs another look.' : 'The rings marked need another look.');
          const s = spots[extra[0]];
          return { ok: false, msg: s.no || `${cap(s.name)} does not show that. Look again.` };
        }
        note(`Chosen: ${and(chosen())}.`);
        const n = miss.length;
        return { ok: false, msg: `There ${n === 1 ? 'is' : 'are'} ${WORD[n] || n} more ${n === 1 ? what : whats} to find.` };
      },
      retry() {
        [...sel].forEach((i) => { if (mk[i] === 'wrong') sel.delete(i); });
        mk.fill(''); paint();
        const now = chosen(); note(now.length ? `Chosen: ${and(now)}. ${TAP}` : TAP);
      },
      reveal() {
        sel.clear(); spots.forEach((s, i) => { if (s.ok) sel.add(i); mk[i] = s.ok ? 'right' : ''; });
        paint(); note(`${oks().length > 1 ? 'The ' + whats : 'The ' + what}: ${and(oks())}.`);
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- spots for tlk-clue (picture units) ---------- */
  const SPOT = {
    winFace: { x: 236, y: 84, r: 24, name: 'her face' },
    winHand: { x: 186, y: 80, r: 24, name: 'her arms up in the air' },
    winShoes: { x: 236, y: 146, r: 24, name: 'her shoes' },
    winBoy: { x: 70, y: 112, r: 26, name: 'the boy behind her' },
    winSun: { x: 40, y: 32, r: 24, name: 'the sun' },
    iceFace: { x: 104, y: 88, r: 24, name: 'his face' },
    iceCone: { x: 148, y: 108, r: 24, name: 'the empty cone in his hand' },
    iceDrop: { x: 186, y: 146, r: 24, name: 'the ice cream on the ground' },
    iceCart: { x: 270, y: 120, r: 26, name: 'the ice cream cart' },
    iceSun: { x: 40, y: 30, r: 24, name: 'the sun' },
  };
  const spot = (k, more) => Object.assign({}, SPOT[k], more || {});

  const PARK = pic('tlk-park');

  window.Studio.topic({
    id: 'e-talk', subject: 'english', title: 'Talking about a picture',
    unit: 'Speaking',
    blurb: 'Talk about a picture in whole sentences: who, what, where and when. Say how someone feels and why, and give a show and tell in order.',
    badge: { name: 'Picture talker', glyph: 'say' },
    lessons: [
      {
        id: 'who', title: 'Who and what', mins: 5,
        goal: 'Say who is in a picture and what they are doing, in a whole sentence.',
        screens: [
          { type: 'choice', fig: PARK, text: 'Teacher asks, “What can you see in the picture?”',
            ask: 'Which is the best answer?', options: ['A boy is flying a kite.', 'A boy, a kite, a dog and a tree.', 'Kite.'], answer: 0,
            wrong: { 1: 'This names things one after another. What is the boy doing?', 2: 'Kite names one thing. Who has the kite, and what is happening?' },
            hint: 'Which answer says who, and what they are doing?',
            why: '“A boy is flying a kite.” It says who, and what he is doing, in a whole sentence.' },
          { type: 'say', title: 'Who and what',
            text: `When you talk about a picture, say who you see and what they are doing. Use a ${term('whole sentence')}, not one word.`,
            fig: parts([['Who', 'A boy', true], ['What he is doing', 'is flying a kite.']]) },
          { type: 'widget', fig: PARK, ask: 'Make a sentence about the person with the dog. Tap one part from each row.',
            widget: { type: 'tlk-grow', rows: [
              { label: 'Who', opts: ['A girl', 'A boy', 'A man'], answer: 0 },
              { label: 'Doing what', opts: ['is walking her dog', 'is flying a kite', 'is reading a book'], answer: 0 }],
              wrong: { 'A boy': 'The boy has the kite. Who is holding the dog’s lead?', 'A man': 'The man is on the bench. Who is holding the dog’s lead?',
                'is flying a kite': 'The kite belongs to someone else. What is the person with the dog doing?', 'is reading a book': 'The book belongs to someone else. What is the person with the dog doing?' } },
            hint: 'Find the dog first. Who is with it?',
            why: '“A girl is walking her dog.” It says who, and what she is doing.' },
          { type: 'choice', fig: PARK, text: ['Teacher asks, “What can you see?”', 'Ravi says, “A girl. A dog. A man. A bench.”'],
            ask: 'What is missing from Ravi’s answer?', options: ['What the people are doing.', 'More things he can see.', 'Longer and harder words.'], answer: 0,
            wrong: { 1: 'Ravi has named four things already. Does he say what is happening?', 2: 'His words are fine. Does he say what anyone is doing?' },
            hint: 'Ravi names things. Is anything happening in his answer?',
            why: 'Ravi only named things. A good answer says what is happening: A girl is walking her dog.' },
          { type: 'sort', ask: 'Does it say who, and what is happening?', bins: ['Yes', 'No'],
            items: [['A cat is sleeping.', 0], ['A cat.', 1], ['Two boys are running.', 0], ['Running.', 1], ['A bird, a tree, a nest.', 1], ['Mum is cooking.', 0]],
            hint: 'Look for who it is about, and a word that says what they are doing.',
            why: 'A cat is sleeping, two boys are running and Mum is cooking say who, and what is happening. The others name things, or say only one word.' },
          { type: 'choice', fig: PARK, text: ['Teacher asks, “What is the man doing?”', 'Mei says, “Reading.”'],
            ask: 'How can Mei say it better?', options: ['The man is reading a book.', 'A man, a bench and a book.', 'Reading a book.'], answer: 0,
            wrong: { 1: 'This names things. What is the man doing?', 2: 'This tells what he is doing. But who is reading?' },
            hint: 'Say who, and what he is doing.',
            why: '“The man is reading a book.” A whole sentence says who, and what he is doing.' },
          { type: 'widget', fig: PARK, ask: 'Make a whole sentence about the dog. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'dog', 'is', 'wagging', 'its', 'tail', '.'], extra: ['wag'],
              wrong: { wag: 'Read it out loud: “is wag”. Which ending tells what is happening now?' } },
            why: '“The dog is wagging its tail.” Is and an ing word tell what is happening, as in Happening now.' },
          { type: 'choice', fig: pic('tlk-beach'), text: 'Here is a new picture. Teacher asks, “What are the children doing?”',
            ask: 'Which is the best answer?', options: ['Two children are building a sandcastle.', 'A bucket, a spade and a sandcastle.', 'Sandcastle.'], answer: 0,
            wrong: { 1: 'This names things. What are the children doing with them?', 2: 'That is one thing in the picture. Who is there, and what are they doing?' },
            hint: 'Which answer says who, and what they are doing?',
            why: '“Two children are building a sandcastle.” It says who, and what they are doing.' },
          { type: 'write', fig: pic('tlk-beach'), starter: 'The man',
            ask: 'Now say or write a sentence about the man in the sea. Say what he is doing.', need: ['is'], min: 3,
            short: 'Add a few more words. What is the man doing in the sea?',
            example: 'The man is swimming in the sea.',
            hint: 'Look at the man. What is he doing with his arm?',
            why: 'A whole sentence says who, and what he is doing: the man is swimming, or waving.' },
        ],
        takeaways: ['Say who you see and what they are doing.', 'Use a whole sentence, not one word.', 'Do not just name things. Say what is happening.'],
        say: { prompt: 'In your own words: how do you answer when someone asks about a picture?', ref: 'Say a whole sentence that tells who you see and what they are doing, like “A boy is flying a kite.”' },
      },
      {
        id: 'where', title: 'Where and when', mins: 5,
        goal: 'Add where and when to a sentence about a picture.',
        screens: [
          { type: 'choice', fig: pic('tlk-rain'), text: 'Teacher asks, “What is happening in this picture?”',
            ask: 'Which is the best answer?', options: ['A boy is waiting at the bus stop on a rainy day.', 'A boy is waiting.', 'A boy, a bus, a sign, an umbrella and rain.'], answer: 0,
            wrong: { 1: 'This says who and what. Where is he waiting? What is the day like?', 2: 'This names things. What is the boy doing?' },
            hint: 'Which answer tells the most about what is happening?',
            why: '“A boy is waiting at the bus stop on a rainy day.” It says who, what, where and when.' },
          { type: 'say', title: 'Where and when',
            text: ['Add where it happens: at the bus stop, in the park.', 'Add when it happens: in the morning, at night, on a rainy day.'],
            fig: parts([['Who', 'A boy'], ['What', 'is waiting'], ['Where', 'at the bus stop', true], ['When', 'on a rainy day.', true]]) },
          { type: 'sort', ask: 'Does it tell where, or when?', bins: ['Where', 'When'],
            items: [['in the park', 0], ['at night', 1], ['at the beach', 0], ['in the morning', 1], ['under a tree', 0], ['on a windy day', 1]],
            hint: 'Where is a place. When is a time, or what the day is like.',
            why: 'In the park, at the beach and under a tree are places. At night, in the morning and on a windy day tell when.' },
          { type: 'widget', fig: PARK, ask: 'Add where and when to the sentence. Tap one part from each row.',
            widget: { type: 'tlk-grow', start: 'A boy is flying a kite', rows: [
              { label: 'Where', opts: ['in the park', 'at the beach', 'in his bedroom'], answer: 0 },
              { label: 'When', opts: ['on a windy day', 'on a rainy day', 'at night'], answer: 0 }],
              wrong: { 'at the beach': 'Look at the ground. Can you see sand or the sea?', 'in his bedroom': 'Look at the sky and the tree. Is the boy inside?',
                'on a rainy day': 'Look at the sky. Can you see any rain?', 'at night': 'Look at the sky. Is it dark, with the moon out?' } },
            hint: 'Look at the sky, and at what is around the boy.',
            why: '“A boy is flying a kite in the park on a windy day.” The tree and the bench show the park. The kite and the blowing leaves show the wind.' },
          { type: 'choice', fig: pic('tlk-night'), ask: 'When is it? How do you know?',
            options: ['At night. The moon is in the window.', 'In the morning. The girl is in bed.', 'At night. The girl has a book.'], answer: 0,
            wrong: { 1: 'People are in bed at night too. Look out of the window. What is in the sky?', 2: 'Yes, it is night. But you can read a book at any time. Which clue shows it is night?' },
            hint: 'Look out of the window.',
            why: 'The moon and the stars are out, so it is night. The window is the clue.' },
          { type: 'fill', fig: pic('tlk-night'), template: 'A girl is reading {0} {1}.', bank: ['in bed', 'at night', 'at the beach', 'in the morning'], answers: ['in bed', 'at night'],
            ask: 'Fill in where, then when.',
            wrong: { 'at night': 'At night tells when. Which gap is for where?', 'in bed': 'In bed tells where. Which gap is for when?', 'at the beach': 'Look at the picture. Is she on the sand?', 'in the morning': 'Look out of the window. Is the sun up?' },
            hint: 'The first gap is a place. The second gap is a time.',
            why: '“A girl is reading in bed at night.” In bed tells where, and at night tells when.' },
          { type: 'widget', text: 'Mei talks about her weekend.', ask: 'Tap the words that tell where.',
            widget: { type: 'mark', text: 'On Sunday morning, we had a picnic at the beach.', answers: [7, 8, 9], what: 'word that tells where', whats: 'words that tell where',
              notes: { On: '“On Sunday morning” tells when. Which words tell where?', Sunday: '“On Sunday morning” tells when. Which words tell where?', morning: '“On Sunday morning” tells when. Which words tell where?',
                we: '“We” tells who. Which words tell where?', had: '“Had a picnic” tells what they did. Which words tell the place?', a: '“Had a picnic” tells what they did. Which words tell the place?', picnic: '“Had a picnic” tells what they did. Which words tell the place?' } },
            hint: 'Find the place. Tap the small words that go with it too.',
            why: '“At the beach” tells where. “On Sunday morning” tells when.' },
          { type: 'choice', fig: pic('tlk-slide'), text: 'Here is a new picture. Teacher asks, “What is the girl doing?”',
            ask: 'Which answer gets where and when right?',
            options: ['A girl is going down the slide at the playground on a sunny day.', 'A girl is going down the slide at the playground on a rainy night.', 'A girl is going down the slide at the beach on a sunny day.'], answer: 0,
            wrong: { 1: 'Look at the sky. Can you see rain, or the moon?', 2: 'Look around the girl. Can you see sand and the sea?' },
            hint: 'Look at the sky, and at what is around the girl.',
            why: 'The swing and the slide show the playground. The sun shows it is a sunny day.' },
          { type: 'write', fig: pic('tlk-slide'), starter: 'The boy is',
            ask: 'Now say or write about the boy. Finish the sentence with what he is doing, where and when.',
            need: [['playground', 'park'], ['day', 'morning', 'afternoon', 'evening', 'sunny']], min: 4,
            short: 'Add more. Where is the boy, and when is it?',
            example: 'The boy is playing on the swing at the playground on a sunny day.',
            hint: 'Look at what he is sitting on. Then look at the sky.',
            why: 'Where tells the place, like at the playground. When tells the time, or what the day is like.' },
        ],
        takeaways: ['Where tells the place: in the park, at the bus stop.', 'When tells the time, or what the day is like: at night, on a rainy day.', 'Look at the sky and at the things around people for clues.'],
        say: { prompt: 'In your own words: what can you add to a sentence about a picture?', ref: 'I can add where it happens, like in the park, and when it happens, like at night or on a rainy day.' },
      },
      {
        id: 'feel', title: 'Feelings and reasons', mins: 5,
        goal: 'Say how someone feels, find the clues, and give a reason with because.',
        screens: [
          { type: 'choice', fig: pic('tlk-win'), text: 'Look at the girl’s face, and at what she is doing.',
            ask: 'How does the girl feel?', options: ['happy', 'sad', 'scared'], answer: 0, cols: true,
            wrong: { 1: 'Look at her mouth. Is it turned up, or down?', 2: 'Look at her arms. Is she hiding, or cheering?' },
            hint: 'Look at her face and her arms.',
            why: 'Her big smile and her arms up in the air show she is happy.' },
          { type: 'widget', ask: 'How can you tell she is happy? Tap the two clues.',
            widget: { type: 'tlk-clue', scene: 'tlk-win', spots: [
              spot('winFace', { ok: true }), spot('winHand', { ok: true }),
              spot('winShoes', { no: 'Shoes do not show how someone feels. Look higher up.' }),
              spot('winBoy', { no: 'The boy is still running. Look at the girl.' }),
              spot('winSun', { no: 'The sun shines on happy days and sad days. Look at the girl.' })] },
            hint: 'Feelings show on a face, and in what someone does with their body.',
            why: 'Her smile and her arms up in the air are the clues. They show she is happy.' },
          { type: 'say', title: 'Clues and reasons',
            text: [`A face, and what someone is doing, are ${term('clues')} to a ${term('feeling')}.`, `Give a ${term('reason')} with because. You can start with I think.`],
            fig: line(`I think the girl is happy ${hl('because')} she won.`) },
          { type: 'choice', fig: pic('tlk-win'), ask: 'Why is the girl happy?', options: ['She won the race.', 'She lost her shoe.', 'It is going to rain.'], answer: 0,
            wrong: { 1: 'Look at her feet. Are both her shoes on?', 2: 'Look at the sky. Can you see rain clouds?' },
            hint: 'Look at the tape, and at the boy behind her.',
            why: 'She has just run through the finish tape, ahead of the boy. She is happy because she won the race.' },
          { type: 'choice', fig: pic('tlk-ice'), text: 'Teacher asks, “How does the boy feel?”',
            ask: 'Which is the best answer?', options: ['The boy is sad because he dropped his ice cream.', 'The boy is happy because he has an ice cream.', 'The boy is sad.'], answer: 0,
            wrong: { 1: 'Look at his face, and at the ground. What has happened to his ice cream?', 2: 'Yes, he is sad. Now the listener wants to know why.' },
            hint: 'A good answer says how he feels, and why.',
            why: '“The boy is sad because he dropped his ice cream.” It gives the feeling and the reason.' },
          { type: 'widget', ask: 'Why is the boy sad? Tap the clues that show why.',
            widget: { type: 'tlk-clue', scene: 'tlk-ice', spots: [
              spot('iceDrop', { ok: true }), spot('iceCone', { ok: true }),
              spot('iceFace', { no: 'His face shows that he is sad. But it does not show why.' }),
              spot('iceCart', { no: 'The cart is fine. What has gone wrong for the boy?' }),
              spot('iceSun', { no: 'The sun is shining. That is not what made him sad.' })] },
            hint: 'What has gone wrong? Look at his hand and at the ground.',
            why: 'His ice cream is on the ground and his cone is empty. That is why he is sad. His face shows the feeling, not the reason.' },
          { type: 'order', ask: 'Put the parts in order to make a good answer.',
            items: ['I think', 'the boy is sad', 'because', 'he dropped his ice cream.'],
            hint: 'Say what you think the boy feels first. The reason comes last.',
            why: '“I think the boy is sad because he dropped his ice cream.” First what you think he feels, then because, then the reason.' },
          { type: 'choice', fig: pic('tlk-dog'), text: 'Here is a new picture.', ask: 'How does the girl feel, and why?',
            options: ['She is scared because the dog is barking at her.', 'She is happy because she likes playing with dogs.', 'She is sleepy because she woke up very early.'], answer: 0,
            wrong: { 1: 'Look at her face and her hands. Do they look happy?', 2: 'Look at her eyes. Are they sleepy, or wide open?' },
            hint: 'Look at her face, her hands and the dog.',
            why: 'Her eyes are wide and her hands are up, so she is scared. The dog is barking at her, and that is the reason.' },
          { type: 'write', fig: pic('tlk-gift'), starter: 'I think the boy feels',
            ask: 'Say or write how the boy feels, and why. Use because.', need: ['because'], min: 4,
            short: 'Say how he feels. Then give a reason with because.',
            example: 'I think the boy feels surprised because he got a birthday present.',
            hint: 'Look at his face. Then look at the table.',
            why: 'A feeling and a reason with because tell the listener what you think, and how you know.' },
        ],
        takeaways: ['A face, and what someone is doing, are clues to how they feel.', 'Give a reason with because.', 'You can start with I think: I think the boy is sad because he dropped his ice cream.'],
        say: { prompt: 'In your own words: how do you talk about a feeling in a picture?', ref: 'Look at the clues, like a face. Say how the person feels, then give a reason with because.' },
      },
      {
        id: 'show', title: 'Show and tell', mins: 5, storyTitle: 'Your show and tell',
        goal: 'Tell the class about something special, in order, and speak clearly.',
        screens: [
          { type: 'choice', fig: pic('tlk-show'), text: 'Mei shows her teddy bear to the class. Here are three things she says.',
            ask: 'Which part tells why the teddy is special?', options: ['He is special because Grandma gave him to me.', 'He is brown and soft, with a red bow.', 'I hug him every night at bedtime.'], answer: 0,
            wrong: { 1: 'This tells what the teddy looks like and feels like. Which part gives a reason?', 2: 'This tells what Mei does with it. Which part gives a reason?' },
            hint: 'Which part gives a reason?',
            why: '“Because Grandma gave him to me” is the reason. It tells why the teddy matters to Mei.' },
          { type: 'say', title: 'Show and tell',
            text: `In ${term('show and tell')}, say four things. First, what it is. Then, how it looks and what you do with it. Last, why it is special.`,
            fig: steps([['What it is', 'This is my teddy bear.'], ['What it looks like', 'He is brown and soft.'], ['What I do with it', 'I hug him every night.'], ['Why it is special', 'Grandma gave him to me.']]) },
          { type: 'order', fig: pic('tlk-bear'), ask: 'Put Mei’s talk in order.',
            items: ['This is my teddy bear.', 'He is brown and soft, with a red bow.', 'I hug him every night.', 'He is special because Grandma gave him to me.'],
            hint: 'Which part comes first, and which comes last?',
            why: 'First, what it is. Then, what it looks like and what she does with it. Last, why it is special.' },
          { type: 'choice', fig: pic('tlk-car'), text: ['Ali shows his toy car.', '“This is my toy car. It is red. It is small. It is shiny.”'],
            ask: 'What could Ali add to his talk?', options: ['What he does with it, and why it is special.', 'More words about how it looks.', 'Nothing, because his talk is done.'], answer: 0,
            wrong: { 1: 'Ali has told us three things about how it looks. What else would the class like to know?', 2: 'Ali only says what it is and how it looks. Does he say what he does with it?' },
            hint: 'Ali says what it is. What are the rest of his sentences about?',
            why: 'Ali only says what the car looks like. A good talk also says what you do with it, and why it is special.' },
          { type: 'widget', fig: pic('tlk-car'), ask: 'Help Ali make a whole talk about his car. Tap one sentence from each row.',
            widget: { type: 'tlk-grow', end: '', rows: [
              { label: '1. What it is', opts: ['This is my toy car.', 'This is my teddy bear.'], answer: 0 },
              { label: '2. What it looks like', opts: ['It is brown and soft, with a bow.', 'It is red, with four round wheels.'], answer: 1 },
              { label: '3. What I do with it', opts: ['I race it along the floor.', 'I hug it at bedtime.'], answer: 0 },
              { label: '4. Why it is special', opts: ['It is special.', 'It is special because Dad gave it to me.'], answer: 1 }],
              wrong: { 'This is my teddy bear.': 'Look at the picture. Is it a teddy bear?', 'It is brown and soft, with a bow.': 'That is how Mei’s teddy looks. Look at the car.',
                'I hug it at bedtime.': 'That fits a teddy bear. What do you do with a toy car?', 'It is special.': 'That says it is special, but not why. Which one gives a reason?' } },
            hint: 'Look at the car in each row. The last row needs a reason.',
            why: 'Ali’s talk now says what the car is, what it looks like, what he does with it, and why it is special.' },
          { type: 'sort', ask: 'Which part of a talk is it?', bins: ['Looks like', 'What I do'],
            items: [['It has long ears.', 0], ['I take it to the park.', 1], ['It is blue and round.', 0], ['I read stories to it.', 1], ['It has a white stripe.', 0], ['I play with it after school.', 1]],
            hint: 'Could you see it in a photo? Or is it something you do?',
            why: 'Long ears, blue and round, and a white stripe tell how things look. Taking, reading and playing are things you do.' },
          { type: 'choice', fig: pic('tlk-show'), text: 'Now Mei is ready to talk to the class.',
            ask: 'Which tip helps the class hear and follow her?', options: ['Look at the class and speak clearly.', 'Look at the floor and speak softly.', 'Say it all as fast as you can.'], answer: 0,
            wrong: { 1: 'If Mei looks down and speaks softly, can the children at the back hear her?', 2: 'If Mei goes very fast, can the class keep up?' },
            hint: 'Think about the children at the back of the class.',
            why: 'Look at the people listening and speak clearly, not too fast. Then everyone can hear and follow.' },
          { type: 'write', starter: 'This is my', story: true,
            ask: 'Think of something special of yours. Say or write what it is, and what it looks like.', min: 4,
            short: 'Add what it looks like: its colour, its size or its shape.',
            example: 'This is my water bottle. It is blue, with a white cat on it.',
            hint: 'Say what it is first. Then say its colour, or its shape.',
            why: 'First the class hears what it is. Then they can picture what it looks like.' },
          { type: 'write', starter: 'It is special because', story: true,
            ask: 'Now say or write why it is special to you.', min: 3,
            short: 'Add a reason. Who gave it to you, or what does it remind you of?',
            example: 'It is special because my grandpa gave it to me.',
            hint: 'Think about where it came from, or who gave it to you.',
            why: 'A reason tells the class why your thing matters to you. It comes last in a show and tell.' },
        ],
        takeaways: ['Say what it is, what it looks like, what you do with it, and why it is special.', 'Talk in order: what it is first, why it is special last.', 'Look at the people listening and speak clearly, not too fast.'],
        say: { prompt: 'In your own words: what do you say in show and tell?', ref: 'I say what my thing is, what it looks like, what I do with it, and why it is special. I look at the class and speak clearly.' },
      },
    ],
    keyIdeas: [
      { id: 'whole', text: 'Talk about a picture in <b>whole sentences</b>. Say who you see and what they are doing: A boy is flying a kite.', say: 'How do you answer when someone asks about a picture?', fig: PARK },
      { id: 'happen', text: 'Do not just name things. Say what is <b>happening</b>.', say: 'Why is “a boy, a kite, a tree” not a good answer?' },
      { id: 'where', text: 'Add <b>where</b> and <b>when</b>: in the park, at night, on a windy day.', say: 'What can you add to tell where and when?' },
      { id: 'clues', text: 'Look for <b>clues</b> to a feeling: a face, and what someone is doing.', say: 'How can you tell how someone in a picture feels?' },
      { id: 'reason', text: 'Give a <b>reason</b> with because: I think the girl is happy because she won.', say: 'How do you give a reason?' },
      { id: 'show', text: 'In show and tell, say what it is, what it looks like, what you do with it, and why it is <b>special</b>.', say: 'What four things do you say in show and tell?' },
      { id: 'clear', text: 'Speak <b>clearly</b>: look at the people listening, and do not go too fast.', say: 'How do you help people hear and follow you?' },
    ],
    glossary: [
      { term: 'whole sentence', def: 'Words that tell a whole idea: who, and what they are doing. A girl is reading.' },
      { term: 'clue', def: 'Something you can see that helps you work something out. A big smile is a clue that someone is happy.' },
      { term: 'feeling', def: 'How someone feels, like happy, sad, scared or surprised.' },
      { term: 'reason', def: 'Why something is so. It often comes after because: I am happy because I won.' },
      { term: 'show and tell', def: 'Bringing something special to class and telling everyone what it is, what it looks like, what you do with it, and why it is special.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'who', fig: PARK, ask: 'Teacher asks, “What is the girl doing?” Which is the best answer?',
        options: ['The girl is walking her dog.', 'A girl, a dog, a bench and a tree.', 'Walking.'], answer: 0,
        why: '“The girl is walking her dog.” A whole sentence says who, and what she is doing.' },
      { type: 'choice', lesson: 'who', ask: 'Someone asks what is happening in a picture. Which is the best answer?',
        options: ['A boy is flying a kite.', 'A boy and a kite.', 'A kite in the sky.'], answer: 0,
        why: '“A boy is flying a kite.” It says who, and what he is doing. The others only name things.' },
      { type: 'choice', lesson: 'where', ask: '“A cat is sleeping under the table.” Which words tell where?',
        options: ['under the table', 'a cat', 'is sleeping'], answer: 0,
        why: 'Under the table is a place, so it tells where.' },
      { type: 'choice', lesson: 'where', fig: pic('tlk-night'), ask: 'When is it in this picture?',
        options: ['at night', 'in the morning', 'in the afternoon'], answer: 0,
        why: 'The moon and the stars in the window show it is night.' },
      { type: 'choice', lesson: 'feel', fig: pic('tlk-ice'), ask: 'How does the boy feel, and why?',
        options: ['He is sad because he dropped his ice cream.', 'He is happy because he has an ice cream.', 'He is sad because it is raining.'], answer: 0,
        why: 'His face shows he is sad. His ice cream is on the ground, and that is the reason.' },
      { type: 'choice', lesson: 'feel', ask: 'Which answer gives a reason?',
        options: ['Mei is happy because she won a prize.', 'Mei is happy.', 'Mei is very, very happy today.'], answer: 0,
        why: '“Because she won a prize” is the reason. It tells why Mei is happy.' },
      { type: 'order', lesson: 'show', ask: 'Put this show and tell in order.',
        items: ['This is my shell.', 'It is white, with pink stripes.', 'I keep it on my desk.', 'It is special because I found it on a trip with Grandpa.'],
        why: 'First what it is, then what it looks like and what you do with it, and last why it is special.' },
      { type: 'choice', lesson: 'show', ask: 'Which tip helps people listen to your show and tell?',
        options: ['Look at the people and speak clearly.', 'Look at the floor and speak softly.', 'Speak very fast, so it ends soon.'], answer: 0,
        why: 'Looking at the listeners and speaking clearly, not too fast, helps everyone hear and follow.' },
    ],
    explain: [
      { q: 'Teacher shows a picture of a boy flying a kite in the park. Ravi says, “Kite.” How can he give a better answer? Tell me why.',
        points: ['Say a whole sentence, like “A boy is flying a kite.”', 'Say who is in the picture, and what he is doing.', 'He can add where, like in the park.', 'One word does not tell the listener what is happening.'],
        model: 'Ravi can say, “A boy is flying a kite in the park.” A whole sentence tells who it is, what he is doing and where. One word does not tell the listener what is happening.' },
      { q: 'Look at the girl in the picture. How does she feel? Tell me why you think so.', fig: pic('tlk-win'),
        points: ['She feels happy.', 'Her smile, or her arms up in the air, are clues.', 'She ran through the finish tape first, so she won the race.', 'The answer gives a reason with because.'],
        model: 'I think the girl is happy because she won the race. She is smiling and her arms are up in the air, and she is the first one through the finish tape.' },
    ],
    simulate: [
      { title: 'Sentence builder', intro: 'Tap one part from each row to make a sentence. Then say it out loud.',
        widget: { type: 'tlk-grow', rows: [
          { label: 'Who', opts: ['A boy', 'A girl', 'Grandma', 'My cat'] },
          { label: 'Doing what', opts: ['is flying a kite', 'is eating noodles', 'is reading a book', 'is sleeping'] },
          { label: 'Where', opts: ['in the park', 'at the beach', 'in the kitchen', 'under a tree'] },
          { label: 'When', opts: ['in the morning', 'at night', 'on a windy day', 'after school'] }] },
        prompts: ['Make a sentence that could be a real picture.', 'Now change only the when part. How does the picture in your head change?', 'Make the silliest sentence you can, and say it to someone at home.'] },
      { title: 'Clue hunt', intro: 'Look closely. Tap the clues in each picture.',
        screens: [
          { type: 'widget', ask: 'Tap the clues that show it is night.',
            widget: { type: 'tlk-clue', scene: 'tlk-night', spots: [
              { x: 84, y: 54, r: 28, name: 'the window', ok: true }, { x: 118, y: 108, r: 24, name: 'the lamp', ok: true },
              { x: 222, y: 104, r: 24, name: 'the book', no: 'You can read a book in the day too. What shows it is dark outside?' },
              { x: 64, y: 148, r: 24, name: 'the slippers', no: 'Slippers can be worn at any time. Look higher up.' }] },
            why: 'The moon and stars in the window show it is night. The lamp is on because it is dark.' },
          { type: 'widget', ask: 'Tap the clues that show it is raining.',
            widget: { type: 'tlk-clue', scene: 'tlk-rain', spots: [
              { x: 156, y: 54, r: 26, name: 'the umbrella', ok: true }, { x: 96, y: 150, r: 24, name: 'the puddle', ok: true },
              { x: 286, y: 118, r: 28, name: 'the bus', no: 'A bus comes in any weather. Look for the rain.' },
              { x: 64, y: 42, r: 24, name: 'the bus stop sign', no: 'The sign tells you where the bus stops. Look for the rain.' }] },
            why: 'The boy holds an umbrella, and there are puddles on the ground. They show it is raining.' },
          { type: 'widget', ask: 'Tap the clue that shows why the girl is scared.',
            widget: { type: 'tlk-clue', scene: 'tlk-dog', spots: [
              { x: 210, y: 92, r: 28, name: 'the barking dog', ok: true },
              { x: 92, y: 86, r: 24, name: 'her face', no: 'Her face shows that she is scared. But what made her scared?' },
              { x: 26, y: 136, r: 24, name: 'the flower', no: 'A flower is not scary. What is making a loud noise?' }] },
            why: 'The dog is barking at her. That is the reason she is scared.' },
          { type: 'widget', ask: 'Tap the clues that show it is a birthday.',
            widget: { type: 'tlk-clue', scene: 'tlk-gift', spots: [
              { x: 46, y: 28, r: 26, name: 'the balloons', ok: true }, { x: 262, y: 102, r: 26, name: 'the cake with candles', ok: true },
              { x: 80, y: 146, r: 24, name: 'his shoes', no: 'Shoes do not tell us what day it is. Look at the table and the walls.' }] },
            why: 'Balloons and a cake with candles show it is a birthday party.' },
          { type: 'widget', ask: 'Tap the clues that show it is a windy day.',
            widget: { type: 'tlk-clue', scene: 'tlk-park', spots: [
              { x: 120, y: 42, r: 26, name: 'the kite', ok: true }, { x: 262, y: 46, r: 24, name: 'the blowing leaves', ok: true },
              { x: 222, y: 134, r: 24, name: 'the dog', no: 'A dog goes for a walk on any day. What is the wind moving?' },
              { x: 290, y: 116, r: 24, name: 'the book', no: 'The man reads on any day. What is the wind moving?' }] },
            why: 'The kite flies high and the leaves blow off the tree. The wind is moving them.' },
        ] },
      { title: 'Better answers', intro: 'Choose the best answer each time.',
        screens: [
          { type: 'choice', ask: 'Teacher asks, “What is Grandma doing?” Which is the best answer?',
            options: ['Grandma is watering the plants.', 'Grandma, a can and some plants.', 'Plants.'], answer: 0,
            wrong: { 1: 'That lists things. It does not say what Grandma is doing.', 2: 'One word does not say who, or what is happening.' },
            why: 'A whole sentence says who, and what she is doing.' },
          { type: 'choice', ask: 'Which answer says where and when?',
            options: ['We had a picnic at the beach on Sunday.', 'We had a picnic and ate sandwiches.', 'A picnic, a mat and some food.'], answer: 0,
            wrong: { 1: 'That says what you did. It does not say where or when.', 2: 'That lists things. It does not say where or when.' },
            why: 'At the beach tells where. On Sunday tells when.' },
          { type: 'choice', ask: 'Which answer gives a feeling and a reason?',
            options: ['Ben is scared because it is thundering.', 'Ben is scared, and he is in his bed.', 'Ben is in his bed at night.'], answer: 0,
            wrong: { 1: 'Scared is the feeling. Being in bed does not tell why he is scared.', 2: 'That tells where and when. It does not say how Ben feels.' },
            why: 'Scared is the feeling. “Because it is thundering” is the reason.' },
          { type: 'choice', ask: 'Which sentence tells why a toy is special?',
            options: ['It is special because I made it with Dad.', 'It is green and yellow, with a long tail.', 'I play with it in the garden every day.'], answer: 0,
            wrong: { 1: 'That tells what it looks like. Which one tells why it matters to you?', 2: 'That tells what you do with it. Which one tells why it matters to you?' },
            why: '“Because I made it with Dad” gives the reason it is special.' },
          { type: 'choice', ask: 'Which sentence tells what you do with a ball?',
            options: ['I kick it in the garden with my brother.', 'It is round and orange, with white spots.', 'It is special because it was a gift.'], answer: 0,
            wrong: { 1: 'That tells what it looks like. Which one tells what you do with it?', 2: 'That tells why it is special. Which one tells what you do with it?' },
            why: 'Kicking it in the garden is what you do with it.' },
        ] },
    ],
  });
})();
