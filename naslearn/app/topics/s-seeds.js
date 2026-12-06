/* NasLearn · Science · From seed to plant (Primary 3, Cycles)
   Growing a green bean from a seed, deeper than the one lesson in s-cycles.
   The parts of a seed you can see (the seed coat keeps the inside safe; two
   seed leaves hold food for the young plant; the tiny young plant). A seed is
   living. Germination: the seed takes in water and swells, the seed coat
   splits, the root comes out first and grows down, then the shoot grows up.
   A seed needs water, air and warmth to germinate, and does not need light or
   soil (green beans on wet cotton wool; bean sprouts grown in the dark). A
   fair test of wet against dry cotton wool, changing one thing only, with many
   seeds (links to s-skills without reteaching it); the boiled water and oil
   test for air; warmth tested fairly with two dark places. The seedling uses
   the food in its seed leaves, then needs light to make food once its leaves
   open; it grows towards light; in the dark it grows pale and thin. Measuring
   growth with a ruler and reading a table. Stages from seed to seedling,
   young plant and adult plant with flowers and pods, and back to seeds.
   Left out (P5): photosynthesis by name, pollination, seed dispersal.
   Misconceptions met head on: seeds need soil, seeds need light to
   germinate, the shoot comes out first, a seed is not living, plants get
   their food from the soil.
   Topic-local, all prefixed sed:
     sed-grow  a green bean in a jar. Choose wet or dry cotton wool and a place
               (by the window: warm and light; in the cupboard: warm and dark;
               in the fridge: cold and dark), then step through Day 1 to Day 6,
               with a line saying what she sees. rows chooses the controls (a
               picture to explore in a figure); goal 'root' | 'green' marks it.
               pair: true sets up two beans, A and B, by tapping boxes; test
               'water' | 'light' | 'warmth' marks it (only that may differ, and
               what stays the same must let a seed grow). In Play, a line says if
               the test is fair and what it shows. static draws one moment.
     sed-seed  an opened green bean: tap a part to see its name (tap: true),
               or find: 'coat' | 'leaf' | 'young' (marked). static with labels
               or mark draws it as a picture.
   and drawn scenes (sed-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f = (n) => Math.round(n * 10) / 10;
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-seeds', `
.sed{display:grid;gap:10px;justify-items:center;width:100%}
.sed-stage{display:block;width:100%;max-width:400px;margin:0 auto}
.sed-say{font:700 18px/1.4 var(--text);text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.sed-verdict{font:400 16.5px/1.4 var(--text);color:var(--ink2);text-align:center;max-width:36ch;padding:6px 10px;border-radius:10px;background:var(--bg2)}
.sed-days{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;width:100%;max-width:360px}
.sed-day{font:700 19px var(--text);min-width:3.6em;text-align:center;white-space:nowrap}
.sed-b{appearance:none;min-height:48px;padding:0 8px;white-space:nowrap;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 16.5px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.sed-b.go{border-color:var(--subj);background:var(--soft)}
.sed-b:active,.sed-cell:active{transform:translateY(2px)}
.sed-b:disabled{opacity:.4;cursor:default;transform:none}
.sed-rows{display:grid;gap:8px;width:100%}
.sed-row{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;padding:6px 6px 6px 12px;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.sed-row>span{flex:1 0 auto;font:700 17px/1.2 var(--text);white-space:nowrap}
.sed-row .seg{margin-left:auto}
.sed-row .seg button{min-height:46px;padding:0 9px;font:700 15px var(--text)}
.sed-row .seg button[aria-pressed=true]{background:var(--subj);color:var(--on)}
.sed-row .seg button:disabled{cursor:default}
.sed-grid{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:center;width:100%;max-width:400px}
.sed-grid>b{font:700 17px var(--text);text-align:center}
.sed-grid>span{font:700 16px/1.2 var(--text);max-width:6em}
.sed-cell{appearance:none;min-height:48px;padding:0 4px;border-radius:10px;border:1.5px solid var(--subj);border-bottom-width:3px;background:var(--soft);font:700 16px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.sed-cell:disabled{cursor:default;transform:none}
.sed-tip{font-size:15.5px;color:var(--ink2);text-align:center}
.sed.right .sed-row,.sed.right .sed-cell{border-color:var(--ok)}
.sed.wrong .sed-row,.sed.wrong .sed-cell{border-color:color-mix(in srgb,var(--shu) 60%,var(--line))}
.sed-p{outline:none}
.sed.live .sed-p{cursor:pointer}
.sed.lock .sed-p{cursor:default}
.sed.live:not(.lock) .sed-p:hover{opacity:.85}
.sed-p:focus-visible .sed-hit{stroke:var(--subj);stroke-width:3}
.pic-svg{--sed-white:light-dark(var(--paper),color-mix(in srgb,var(--ink) 80%,var(--paper)))}
.pic-svg .sed-white{fill:var(--sed-white);stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round}
.pic-svg .sed-gleam{fill:var(--sed-white);stroke:none}
.pic-svg .sed-hit{fill:transparent;stroke:transparent;pointer-events:all}
.pic-svg .sed-mark{fill:none;stroke:var(--subj);stroke-width:3;stroke-dasharray:7 5;pointer-events:none}
.pic-svg .sed-mark.good{stroke:var(--ok);stroke-dasharray:none;stroke-width:3.5}
.pic-svg .sed-mark.bad{stroke:var(--shu);stroke-dasharray:none;stroke-width:3.5}
.pic-svg .sed-glass{fill:color-mix(in srgb,var(--paper) 30%,transparent);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .sed-rim{fill:none;stroke:var(--ink2);stroke-width:3.5;stroke-linecap:round}
.pic-svg .sed-shine{fill:none;stroke:var(--paper);stroke-width:3;stroke-linecap:round;opacity:.7}
.pic-svg .sed-cotton{fill:var(--sed-white);stroke:var(--ink3);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .sed-wet{fill:color-mix(in srgb,var(--malay) 26%,var(--sed-white));stroke:var(--ink3);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .sed-drop{fill:var(--malay)}
.pic-svg .sed-water{fill:color-mix(in srgb,var(--malay) 30%,transparent)}
.pic-svg .sed-oil{fill:color-mix(in srgb,var(--kin) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.pic-svg .sed-cot{fill:light-dark(color-mix(in srgb,var(--kin) 34%,var(--paper)),color-mix(in srgb,var(--kin) 62%,var(--paper)));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .sed-pale{fill:light-dark(color-mix(in srgb,var(--kin) 40%,var(--paper)),color-mix(in srgb,var(--kin) 55%,var(--ink)));stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .sed-st0{fill:none;stroke:var(--ink2);stroke-width:5.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-st0.thin{stroke-width:4.4}
.pic-svg .sed-s1{fill:none;stroke:var(--subj);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-p1{fill:none;stroke:light-dark(color-mix(in srgb,var(--kin) 32%,var(--paper)),color-mix(in srgb,var(--kin) 50%,var(--ink)));stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-r0{fill:none;stroke:var(--ink2);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-r1{fill:none;stroke:var(--sed-white);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-hair{fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-linecap:round}
.pic-svg .sed-fine{fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-ray{fill:var(--kin);opacity:.2}
.pic-svg .sed-sky{fill:color-mix(in srgb,var(--malay) 14%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .sed-cup{fill:light-dark(color-mix(in srgb,var(--ink) 62%,var(--paper)),var(--bg));stroke:var(--ink2);stroke-width:2}
.pic-svg .sed-fridge{fill:light-dark(color-mix(in srgb,var(--malay) 58%,var(--paper)),color-mix(in srgb,var(--malay) 22%,var(--bg)));stroke:var(--ink2);stroke-width:2}
.pic-svg .sed-door{fill:var(--bg2);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .sed-snow{fill:none;stroke:light-dark(var(--paper),var(--ink2));stroke-width:1.8;stroke-linecap:round}
.pic-svg .sed-tan{fill:color-mix(in srgb,var(--kin) 22%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .sed-brown{fill:light-dark(color-mix(in srgb,var(--shu) 55%,var(--ink2)),color-mix(in srgb,var(--shu) 50%,var(--bg2)));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .sed-pink{fill:color-mix(in srgb,var(--shu) 32%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.pic-svg .sed-hollow{fill:var(--bg2);stroke:var(--ink3);stroke-width:1.4}
.pic-svg .sed-lid{fill:var(--kin);stroke:var(--ink2);stroke-width:2}
.pic-svg .sed-dash{fill:none;stroke:var(--ink2);stroke-width:1.8;stroke-dasharray:3 4;stroke-linecap:round}
.pic-svg .sed-arr{fill:none;stroke:var(--ink3);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .sed-lab{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sed-sub{font:400 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .sed-num{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sed-tag{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sed-k *{vector-effect:non-scaling-stroke}
.sed-cap{display:block;font:700 17px var(--text);margin-bottom:8px;text-align:center}
.sed-tb{width:100%;border-collapse:collapse;font-size:18px;line-height:1.3;background:var(--paper)}
.sed-tb th,.sed-tb td{padding:8px 6px;border:1px solid var(--line2);text-align:center}
.sed-tb thead th{font-weight:700;color:var(--subj);background:var(--soft)}
.sed-tb tbody th{font-weight:400;text-align:left;padding-left:10px}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const lab = (x, y, t, cls) => `<text class="${cls || 'sed-lab'}" x="${x}" y="${y}">${t}</text>`;
  /** A group placed at x, y, turned and scaled, with strokes that keep their width. */
  const at = (x, y, k, svg, rot) => `<g class="sed-k" transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${rot})` : ''}${k && k !== 1 ? ` scale(${k})` : ''}">${svg}</g>`;
  const leafD = (L, h) => `M0 0C${f(L * 0.25)} ${f(-h * 1.3)} ${f(L * 0.72)} ${f(-h * 1.15)} ${L} 0C${f(L * 0.72)} ${f(h * 1.15)} ${f(L * 0.25)} ${f(h * 1.3)} 0 0Z`;
  const leaf = (x, y, a, L, h, cls) => `<path class="${cls || 'dye'}" d="${leafD(L, h)}" transform="translate(${f(x)} ${f(y)}) rotate(${a})"/>`;
  const stem = (d, inner, thin) => `<path class="sed-st0${thin ? ' thin' : ''}" d="${d}"/><path class="${inner || 'sed-s1'}" d="${d}"/>`;
  const stemD = (x, y0, L, lean) => `M${f(x)} ${f(y0)}C${f(x)} ${f(y0 - L * 0.45)} ${f(x + (lean || 0) * 0.35)} ${f(y0 - L * 0.8)} ${f(x + (lean || 0))} ${f(y0 - L)}`;
  const snow = (x, y) => `<path class="sed-snow" d="M${x} ${y - 7}V${y + 7}M${x - 6} ${y - 3.5}L${x + 6} ${y + 3.5}M${x - 6} ${y + 3.5}L${x + 6} ${y - 3.5}"/>`;
  const arrowR = (x1, x2, y) => `<path class="sed-arr" d="M${x1} ${y}H${x2}M${x2 - 6} ${y - 5}L${x2} ${y}L${x2 - 6} ${y + 5}"/>`;

  /* a green bean, centred on 0,0, about 25 wide and 16 high */
  const BEAN_D = 'M-12 1C-12 -5 -7 -8 -1 -7C3 -6.5 6 -7 9 -6C12 -4.5 13 -1 12 3C11 7 6 8 0 8C-7 8 -12 6 -12 1Z';
  const BEAN = `<path class="dye" d="${BEAN_D}"/><ellipse class="sed-gleam" cx="1" cy="-5.2" rx="3" ry="1"/>`;
  const SOAKED = `<path class="dye" d="${BEAN_D}"/><path class="sed-fine" d="M-10 -1q5 -2 10 0t10 0M-8 4q4 -2 8 0t8 0"/>`;
  const SPLIT = `<path class="sed-cot" d="${BEAN_D}"/><path class="dye" d="M-12 1C-12 -5 -7 -8 -1 -7L1.5 0L-1 8C-7 8 -12 6 -12 1Z"/><path class="dye" d="M5 -6.6C8 -7 11 -6 12 -3C12.6 0 12 4 10 6C8 7.6 5 8 3 8L6.5 1Z"/>`;
  /* two seed leaves open in a V at the top of a shoot */
  const cotyV = (x, y, k, cls) => at(x, y, k, `<ellipse class="${cls || 'sed-cot'}" cx="-7.5" cy="1.5" rx="8.5" ry="5" transform="rotate(22 -7.5 1.5)"/><ellipse class="${cls || 'sed-cot'}" cx="7.5" cy="1.5" rx="8.5" ry="5" transform="rotate(-22 7.5 1.5)"/>`);
  const root = (x0, y0, len) => {
    const d = `M${x0} ${y0}C${x0 + 3} ${f(y0 + len * 0.35)} ${x0 - 2} ${f(y0 + len * 0.7)} ${x0 + 1} ${f(y0 + len)}`;
    const hairs = len >= 20 ? `<path class="sed-hair" d="M${x0 + 1} ${f(y0 + len * 0.45)}l7 4M${x0} ${f(y0 + len * 0.65)}l-7 4M${x0 + 1} ${f(y0 + len * 0.85)}l6 3"/>` : '';
    return `<path class="sed-r0" d="${d}"/><path class="sed-r1" d="${d}"/>${hairs}`;
  };

  /* ---------- the bean in a jar ---------- */
  const PLACES = {
    window: { btn: 'Window', where: 'by the window', light: true, warm: true, about: 'By the window, it is warm and light.' },
    cupboard: { btn: 'Cupboard', where: 'in the dark cupboard', light: false, warm: true, about: 'In the cupboard, it is warm and dark.' },
    fridge: { btn: 'Fridge', where: 'in the cold fridge', light: false, warm: false, about: 'In the fridge, it is cold and dark.' },
  };
  const PLACE_KEYS = ['window', 'cupboard', 'fridge'];
  const LAST = 6;
  const GROWS = ['root', 'hook', 'shoot', 'tall', 'leaves', 'pale'];
  /** What the bean looks like: seed, soaked (wet but cold), split, root, hook, then shoot and leaves in the light, tall and pale in the dark. */
  function stageOf(st) {
    if (st.water !== 'wet') return 'seed';
    const P = PLACES[st.place];
    if (!P.warm) return st.day >= 2 ? 'soaked' : 'seed';
    return [null, 'seed', 'split', 'root', 'hook', P.light ? 'shoot' : 'tall', P.light ? 'leaves' : 'pale'][st.day];
  }
  const SEEN = {
    split: 'The bean has taken in water. It is bigger, and its seed coat has split open.',
    root: 'A tiny root has come out of the bean. It grows down into the cotton wool.',
    hook: 'The root is longer. Now a shoot is coming out too, bent like a hook.',
    shoot: 'The shoot has grown up and lifted the seed leaves. The seed coat has fallen off.',
    tall: 'The shoot has grown up fast in the dark. It is pale, not green.',
    leaves: 'Two green leaves have opened. The shoot bends towards the window, where the light is.',
    pale: 'The shoot is long, thin and pale. Its leaves are small and yellow. It has had no light.',
  };
  function lineOne(st) {
    const D = `Day ${st.day}. `, g = stageOf(st);
    if (st.day === 1) return `${D}A green bean has just been put on ${st.water} cotton wool, ${PLACES[st.place].where}.`;
    if (st.water !== 'wet') return `${D}The bean on dry cotton wool has not changed. It is still small and hard.`;
    if (g === 'soaked') return st.day === 2 ? `${D}The bean has taken in a little water, but no root has come out. It is cold in the fridge.` : `${D}Still no root. It is too cold in the fridge for the bean to germinate.`;
    return D + SEEN[g];
  }
  const NOW = { seed: 'has not changed', soaked: 'has taken in water, but has no root', split: 'has swelled, and its seed coat has split', root: 'has a tiny root', hook: 'has a root and a little shoot', shoot: 'has a root and a shoot', tall: 'has a long, pale shoot', leaves: 'has two green leaves', pale: 'is long, thin and yellow' };
  const linePair = (A, B, day) => (day === 1 ? 'Day 1. Both beans have just been set up. Tap Next day to watch.'
    : `Day ${day}. Bean A ${NOW[stageOf(Object.assign({ day }, A))]}. Bean B ${NOW[stageOf(Object.assign({ day }, B))]}.`);

  /** The plant in jar coordinates (jar bottom at 0, cotton wool top near −32). */
  function sprout(g, light) {
    const inner = light ? 'sed-s1' : 'sed-p1';
    if (g === 'seed') return at(0, -39, 1.35, BEAN);
    if (g === 'soaked') return at(0, -40, 1.5, SOAKED);
    if (g === 'split' || g === 'root' || g === 'hook') {
      let s = '';
      if (g !== 'split') s += root(3, -34, g === 'root' ? 16 : 22);
      if (g === 'hook') s += stem('M3 -44C3 -60 18 -62 19 -52', inner);
      return s + at(0, -40, 1.55, SPLIT);
    }
    // the shoot has lifted the seed leaves; the seed coat lies on the cotton wool
    const L = { shoot: 44, tall: 58, leaves: 52, pale: 80 }[g];
    const lean = g === 'leaves' ? -16 : g === 'shoot' ? -5 : 0;
    const tx = 1 + lean, ty = -33 - L;
    let s = root(1, -33, 25) + '<path class="dye" d="M16 -33q4 -6 10 -3q4 2 2 5q-6 3 -12 -2z"/>';
    s += stem(stemD(1, -33, L, lean), inner, !light);
    if (g === 'shoot') s += leaf(tx, ty - 2, -105, 8, 2.6) + leaf(tx, ty - 2, -75, 8, 2.6) + cotyV(tx, ty, 1);
    if (g === 'tall') s += leaf(tx, ty - 2, -105, 7, 2.4, 'sed-pale') + leaf(tx, ty - 2, -75, 7, 2.4, 'sed-pale') + cotyV(tx, ty, 0.9);
    if (g === 'leaves') s += cotyV(tx, ty + 6, 0.8) + leaf(tx, ty, -150, 24, 7.5) + leaf(tx, ty, -30, 24, 7.5);
    if (g === 'pale') s += cotyV(tx, ty + 2, 0.85) + leaf(tx, ty - 1, -112, 9, 3, 'sed-pale') + leaf(tx, ty - 1, -68, 9, 3, 'sed-pale');
    return s;
  }
  const COTTON = (() => { const n = 7, w = 94 / n; let d = 'M-47 -6V-30'; for (let i = 0; i < n; i++) d += `q${f(w / 2)} -10 ${f(w)} 0`; return `${d}V-6Z`; })();
  const JAR = '<path class="sed-glass" d="M-52 -100V-12Q-52 0 -40 0H40Q52 0 52 -12V-100Z"/><path class="sed-rim" d="M-55 -100H55"/>';
  const DROPS = [[-32, -17], [-12, -11], [9, -19], [30, -12], [-24, -9], [20, -24]].map(([x, y]) => `<circle class="sed-drop" cx="${x}" cy="${y}" r="1.9"/>`).join('');
  const SHINE = '<path class="sed-shine" d="M-43 -90V-22"/>';
  const jar = (st) => `${JAR}<path class="${st.water === 'wet' ? 'sed-wet' : 'sed-cotton'}" d="${COTTON}"/>${st.water === 'wet' ? DROPS : ''}${sprout(stageOf(st), PLACES[st.place].light)}${SHINE}`;
  /* a jar of boiled water with oil on top: no air for the bean */
  const AIR_JAR = `${JAR}<rect class="sed-water" x="-50" y="-84" width="100" height="82" rx="8"/><rect class="sed-oil" x="-50" y="-93" width="100" height="9"/>${at(0, -11, 1.3, SOAKED)}${SHINE}`;

  /* places behind one jar at x = 200 */
  const BACK = {
    window: '<path class="sed-ray" d="M104 26L104 114L252 158L156 158Z"/><rect class="paper" x="14" y="14" width="90" height="104" rx="3"/><rect class="sed-sky" x="22" y="22" width="74" height="88"/><circle class="kin" cx="43" cy="45" r="12"/><path class="ink" d="M59 22V110M22 66H96"/><rect class="fill" x="8" y="118" width="102" height="7" rx="2"/>',
    cupboard: '<rect class="sed-cup" x="116" y="6" width="168" height="154" rx="4"/><path class="sed-door" d="M284 6L316 20V146L284 160Z"/><circle class="dot" cx="306" cy="86" r="3"/>',
    fridge: `<path class="sed-door" d="M116 12L86 26V144L116 158Z"/><path class="ink" d="M96 72V100"/><rect class="sed-fridge" x="116" y="6" width="168" height="154" rx="12"/>${snow(136, 28)}${snow(264, 30)}${snow(266, 138)}${snow(134, 136)}`,
  };
  const sceneOne = (st) => `${BACK[st.place]}${G}${at(200, 159, 1.15, jar(st))}`;
  /* two jars, A and B */
  const PX = [92, 250], PK = 0.78;
  function miniBack(place, x) {
    if (place === 'window') return `<path class="sed-ray" d="M${x - 52} 42L${x - 38} 30L${x + 44} 158L${x - 30} 158Z"/><circle class="kin" cx="${x - 46}" cy="37" r="10"/>`;
    if (place === 'cupboard') return `<rect class="sed-cup" x="${x - 66}" y="27" width="132" height="133" rx="4"/>`;
    return `<rect class="sed-fridge" x="${x - 66}" y="27" width="132" height="133" rx="10"/>${snow(x - 50, 44)}${snow(x + 50, 46)}`;
  }
  const tag = (x, t) => `<circle class="paper" cx="${x}" cy="13" r="11"/><text class="sed-tag" x="${x}" y="18">${t}</text>`;
  const pairScene = (A, B, day) => miniBack(A.place, PX[0]) + miniBack(B.place, PX[1]) + G
    + at(PX[0], 159, PK, jar(Object.assign({ day }, A))) + at(PX[1], 159, PK, jar(Object.assign({ day }, B))) + tag(PX[0], 'A') + tag(PX[1], 'B');

  /* ---------- the fair test with two beans ---------- */
  const FACTOR = { water: 'the water', light: 'the light', warmth: 'the warmth' };
  function diffs(A, B) {
    const d = [];
    if (A.water !== B.water) d.push('water');
    if (PLACES[A.place].light !== PLACES[B.place].light) d.push('light');
    if (PLACES[A.place].warm !== PLACES[B.place].warm) d.push('warmth');
    return d;
  }
  /** What both beans share. If it stops every seed, the test shows nothing. */
  const spoiled = (A, d) => (!d.includes('water') && A.water !== 'wet' ? 'dry' : !d.includes('warmth') && !PLACES[A.place].warm ? 'cold' : '');
  function verdict(A, B, day) {
    const d = diffs(A, B);
    if (!d.length) return 'The two beans are set up the same way. Change one thing to test it.';
    if (d.length > 1) return `${d.length === 2 ? 'Two' : 'Three'} things are different: ${andList(d.map((k) => FACTOR[k]))}. This test is not fair.`;
    const k = d[0], bad = spoiled(A, d);
    if (bad === 'dry') return `Only ${FACTOR[k]} is different, but both beans are dry. Neither can germinate, so this test shows nothing.`;
    if (bad === 'cold') return `Only ${FACTOR[k]} is different, but both beans are cold. Neither can germinate, so this test shows nothing.`;
    if (day < 4) return `Only ${FACTOR[k]} is different. This is a fair test. Does a seed need ${k} to germinate?`;
    return {
      water: 'Only the water is different, and only the wet bean germinated. A seed needs water.',
      light: 'Only the light is different, and both beans germinated. A seed does not need light to germinate.',
      warmth: 'Only the warmth is different, and only the warm bean germinated. A seed needs warmth.',
    }[k];
  }
  const FAIR = { water: [{ water: 'wet', place: 'window' }, { water: 'dry', place: 'window' }], light: [{ water: 'wet', place: 'window' }, { water: 'wet', place: 'cupboard' }], warmth: [{ water: 'wet', place: 'cupboard' }, { water: 'wet', place: 'fridge' }] };

  /* ---------- sed-grow ----------
     cfg: water 'wet' | 'dry', place 'window' | 'cupboard' | 'fridge', day 1 to 6 (where it starts),
          rows ['water', 'place', 'day'] (the controls shown; default all), goal 'root' | 'green' (marked),
          static: true (a picture of one moment).
          pair: true, a { water, place }, b { water, place }, test 'water' | 'light' | 'warmth' (marked).
     In a figure or in Play it is free: nothing is marked; in Play the pair shows a verdict line. */
  S.widget('sed-grow', (host, cfg, ctx) => {
    const pair = !!cfg.pair;
    const free = !!(ctx.free || cfg.free);
    if (cfg.static) {
      const st = { water: cfg.water || 'wet', place: cfg.place || 'window', day: cfg.day || 1 };
      const box = el('div', 'sed');
      box.innerHTML = `<svg class="pic-svg sed-stage" viewBox="0 0 340 172" role="img" aria-label="${esc(lineOne(st))}">${sceneOne(st)}</svg>`;
      host.appendChild(box);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const marked = !free && !ctx.figure && !!(pair ? cfg.test : cfg.goal);
    const rows = pair ? ['day'] : cfg.rows || ['water', 'place', 'day'];
    let day = Math.max(1, Math.min(LAST, cfg.day || 1)), locked = false, touched = false;
    const one = { water: cfg.water || 'wet', place: cfg.place || 'window' };
    const A = Object.assign({ water: 'wet', place: 'window' }, cfg.a || {}), B = Object.assign({ water: 'wet', place: 'window' }, cfg.b || {});
    const w = el('div', `sed ${pair ? 'sed-two' : 'sed-one'}`);
    const daysHTML = '<div class="sed-days" role="group" aria-label="Days"><button type="button" class="sed-b" data-d="-1">Back</button><b class="sed-day" aria-live="polite"></b><button type="button" class="sed-b go" data-d="1">Next day</button></div>';
    const cell = (k, fa) => `<button type="button" class="sed-cell" data-k="${k}" data-f="${fa}"></button>`;
    const setRows = [
      rows.includes('water') ? '<div class="sed-row"><span>Cotton wool</span><div class="seg" role="group" aria-label="Cotton wool"><button type="button" data-water="wet" aria-pressed="false">Wet</button><button type="button" data-water="dry" aria-pressed="false">Dry</button></div></div>' : '',
      rows.includes('place') ? `<div class="sed-row"><span>Place</span><div class="seg" role="group" aria-label="Place">${PLACE_KEYS.map((p) => `<button type="button" data-place="${p}" aria-pressed="false">${PLACES[p].btn}</button>`).join('')}</div></div>` : '',
    ].join('');
    w.innerHTML = `<svg class="pic-svg sed-stage" viewBox="0 0 340 172" role="img"></svg><div class="sed-say" aria-live="polite"></div>`
      + (pair && free ? '<div class="sed-verdict" aria-live="polite"></div>' : '')
      + (rows.includes('day') ? daysHTML : '')
      + (pair ? `<div class="sed-grid" role="group" aria-label="Set up the two beans"><span></span><b>Bean A</b><b>Bean B</b><span>Cotton wool</span>${cell('a', 'water')}${cell('b', 'water')}<span>Place</span>${cell('a', 'place')}${cell('b', 'place')}</div><div class="sed-tip">Tap a box to change it.</div>` : '')
      + (setRows ? `<div class="sed-rows">${setRows}</div>` : '');
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.sed-say'), vEl = w.querySelector('.sed-verdict'), dayEl = w.querySelector('.sed-day');
    const back = w.querySelector('[data-d="-1"]'), next = w.querySelector('[data-d="1"]');
    const stNow = () => Object.assign({ day }, one);
    const status = () => (pair ? linePair(A, B, day) : lineOne(stNow()));

    function paint() {
      if (pair) {
        svg.innerHTML = pairScene(A, B, day);
        w.querySelectorAll('.sed-cell').forEach((b) => {
          const P = b.dataset.k === 'a' ? A : B, isW = b.dataset.f === 'water';
          const v = isW ? (P.water === 'wet' ? 'Wet' : 'Dry') : PLACES[P.place].btn;
          b.textContent = v; b.disabled = locked;
          b.setAttribute('aria-label', `Bean ${b.dataset.k.toUpperCase()}, ${isW ? 'cotton wool' : 'place'}: ${v}. Tap to change it.`);
        });
        if (vEl) vEl.textContent = verdict(A, B, day);
      } else {
        svg.innerHTML = sceneOne(stNow());
        w.querySelectorAll('[data-water]').forEach((b) => { b.setAttribute('aria-pressed', String(one.water === b.dataset.water)); b.disabled = locked; });
        w.querySelectorAll('[data-place]').forEach((b) => { b.setAttribute('aria-pressed', String(one.place === b.dataset.place)); b.disabled = locked; });
      }
      svg.setAttribute('aria-label', status());
      if (dayEl) dayEl.textContent = `Day ${day}`;
      if (back) back.disabled = locked || day <= 1;
      if (next) next.disabled = locked || day >= LAST;
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const d = ev.target.closest('[data-d]'), c = ev.target.closest('.sed-cell'), wb = ev.target.closest('[data-water]'), pb = ev.target.closest('[data-place]');
      let msg;
      if (d) { day = Math.max(1, Math.min(LAST, day + +d.dataset.d)); msg = status(); }
      else if (c) {
        const P = c.dataset.k === 'a' ? A : B, K = c.dataset.k.toUpperCase();
        if (c.dataset.f === 'water') { P.water = P.water === 'wet' ? 'dry' : 'wet'; msg = `Bean ${K} is now on ${P.water} cotton wool.`; }
        else { P.place = PLACE_KEYS[(PLACE_KEYS.indexOf(P.place) + 1) % PLACE_KEYS.length]; msg = `Bean ${K} is now ${PLACES[P.place].where}. ${PLACES[P.place].about}`; }
        day = 1; msg += ' Tap Next day to watch.';
      } else if (wb || pb) {
        if (wb) one.water = wb.dataset.water; else one.place = pb.dataset.place;
        day = 1;
        msg = `A new bean, on ${one.water} cotton wool ${PLACES[one.place].where}.${pb ? ` ${PLACES[one.place].about}` : ''} Tap Next day.`;
      } else return;
      touched = true;
      S.sfx('tap'); w.classList.remove('right', 'wrong');
      say.textContent = msg; paint();
      if (S.pref('readAloud', false)) S.speak(msg);
      ctx.changed();
    });
    say.textContent = status() + (!pair && day === 1 && rows.includes('day') ? ' Tap Next day.' : '');
    paint();

    function checkOne() {
      const g = stageOf(stNow());
      const ok = cfg.goal === 'green' ? g === 'leaves' : GROWS.includes(g);
      if (ok) return { ok: true };
      let msg;
      if (one.water !== 'wet') msg = 'This bean is on dry cotton wool. It never changes, however long you wait. What could you change?';
      else if (!PLACES[one.place].warm) msg = 'This bean is wet, but it does not grow in the fridge. What is the fridge like? Try another place.';
      else if (cfg.goal === 'green' && !PLACES[one.place].light && day >= 5) msg = 'It germinated, but it is pale and yellow. What is missing in the cupboard?';
      else msg = cfg.goal === 'green' ? 'Keep going. Tap Next day until Day 6.' : 'Keep going. Tap Next day until a root comes out.';
      return { ok: false, msg };
    }
    function checkPair() {
      const d = diffs(A, B), T = cfg.test;
      let msg = '';
      if (!d.length) msg = 'The two beans are set up the same way, so nothing can be found out. Which one thing should be different?';
      else if (d.length === 2 && d.includes('light') && d.includes('warmth')) msg = 'The window is warm and light. The fridge is cold and dark. So two things changed: the light and the warmth. Try a different place for one bean.';
      else if (d.length > 1) msg = `You changed ${andList(d.map((k) => FACTOR[k]))}. If one bean grows and one does not, which change made it? Change only one thing.`;
      else if (d[0] !== T) msg = `Only ${FACTOR[d[0]]} is different, so this tests ${FACTOR[d[0]]}. You want to find out about ${FACTOR[T]}.`;
      else if (spoiled(A, d) === 'dry') msg = 'Only the right thing is different, but both beans are dry, so neither can germinate. Keep the other things good for a seed.';
      else if (spoiled(A, d) === 'cold') msg = 'Only the right thing is different, but both beans are in the cold fridge, so neither can germinate. Keep the other things good for a seed.';
      return msg ? { ok: false, msg } : { ok: true };
    }
    return {
      speak: () => say.textContent,
      ready: () => !marked || (pair ? day >= 2 : touched),
      check() {
        if (!marked) return { ok: true };
        const r = pair ? checkPair() : checkOne();
        w.classList.toggle('right', r.ok); w.classList.toggle('wrong', !r.ok);
        return r;
      },
      retry() { w.classList.remove('wrong'); },
      reveal() {
        if (!marked) return;
        if (pair) { const [a, b] = FAIR[cfg.test] || FAIR.water; Object.assign(A, a); Object.assign(B, b); day = LAST; }
        else if (cfg.goal === 'green') { one.water = 'wet'; one.place = 'window'; day = LAST; }
        else { one.water = 'wet'; if (!PLACES[one.place].warm) one.place = 'window'; day = Math.max(day, 3); }
        touched = true;
        say.textContent = status(); paint();
        w.classList.remove('wrong'); w.classList.add('right');
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- the opened green bean ---------- */
  const PEEL = '<path class="dye" d="M22 96C20 70 44 58 68 61C82 63 92 60 102 68C113 77 113 98 105 111C97 123 82 128 64 128C40 128 24 116 22 96Z"/><path class="sed-hollow" d="M33 96C33 78 50 70 68 72C80 73 88 71 95 77C102 84 101 99 96 107C90 115 80 118 66 118C47 118 34 110 33 96Z"/>';
  const HALVES = '<ellipse class="dye" cx="178" cy="94" rx="47" ry="34"/><ellipse class="sed-cot" cx="178" cy="94" rx="41" ry="28.5"/><path class="sed-fine" d="M150 106q28 10 54 -2" opacity=".45"/>'
    + '<ellipse class="dye" cx="278" cy="94" rx="47" ry="34"/><ellipse class="sed-cot" cx="278" cy="94" rx="41" ry="28.5"/><path class="sed-fine" d="M252 104q28 12 54 0" opacity=".45"/><ellipse class="sed-hollow" cx="250" cy="88" rx="4.5" ry="9" transform="rotate(-18 250 88)"/>';
  const EMBRYO = '<g class="sed-k" transform="translate(207 91) scale(1.5) translate(-207 -91)"><path class="sed-white" d="M203 84C206 81 211 82 212 86L216 103C216.5 105.5 213.5 106.5 212.5 104L204 90C202 88 201.5 86 203 84Z"/><path class="ink" d="M204 85L203 80"/>'
    + '<ellipse class="dye" cx="199.5" cy="78.5" rx="5" ry="2.6" transform="rotate(-35 199.5 78.5)"/><ellipse class="dye" cx="206.5" cy="77" rx="5" ry="2.6" transform="rotate(25 206.5 77)"/></g><circle class="sed-hit" cx="207" cy="91" r="26"/>';
  const SEED_LABELS = `${lab(66, 152, 'seed coat')}${lab(228, 158, 'seed leaves')}<path class="sed-fine" d="M214 144L196 128M242 144L260 128"/>${lab(206, 22, 'young plant')}<path class="sed-fine" d="M206 28V62"/>`;
  const SEED_MARK = { coat: '<ellipse cx="66" cy="94" rx="52" ry="41"/>', leaf: '<ellipse cx="178" cy="94" rx="52" ry="39"/><ellipse cx="278" cy="94" rx="52" ry="39"/>', young: '<circle cx="207" cy="91" r="27"/>' };
  const SP = {
    coat: { svg: PEEL, tap: 'This is the seed coat: the skin of the seed. It keeps the inside safe.', you: 'You chose the green skin.', aria: 'The green skin, on the left' },
    leaf: { svg: HALVES, tap: 'This is a seed leaf. It holds food for the young plant.', you: 'You chose a thick yellow half.', aria: 'The two thick yellow halves' },
    young: { svg: EMBRYO, tap: 'This is the young plant. It has a tiny root and a tiny shoot.', you: 'You chose the tiny part at the edge.', aria: 'The tiny part at the edge of a yellow half' },
  };
  const SEED_WRONG = {
    coat: { leaf: 'That is a seed leaf, inside the seed. Which part covers the outside?', young: 'That is the young plant, tucked inside. Which part covers the outside?' },
    leaf: { coat: 'That is the seed coat, the skin. Which thick parts were inside it?', young: 'That is the young plant. It is tiny. Which parts are big and thick?' },
    young: { coat: 'That is the seed coat, the skin. The young plant is tiny, and tucked inside.', leaf: 'That is a seed leaf. Look closely at its edge for something tiny.' },
  };
  const SEED_ALT = 'A green bean, opened. On the left is its empty green skin. In the middle are two thick yellow halves. At the edge of one half is a tiny young plant.';

  /* ---------- sed-seed ----------
     cfg: tap: true (tap a part to see its name; a picture to explore), find 'coat' | 'leaf' | 'young' (marked),
          wrong { part: 'message' }. Picture: static: true with labels: true or mark: '<part>'. */
  S.widget('sed-seed', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const marked = !cfg.static && !free && !ctx.figure && !!cfg.find;
    const live = !cfg.static && (marked || !!cfg.tap || free);
    const w = el('div', `sed${live ? ' live' : ''}`);
    const parts = ['coat', 'leaf', 'young'].map((p) => `<g class="sed-p" data-p="${p}"${live ? ` role="button" tabindex="0" aria-label="${esc(SP[p].aria)}"` : ''}>${SP[p].svg}</g>`).join('');
    w.innerHTML = `<svg class="pic-svg sed-stage" viewBox="0 0 340 172" role="${live ? 'group' : 'img'}" aria-label="${esc(SEED_ALT)}">${parts}${cfg.labels ? SEED_LABELS : ''}<g class="sed-ring"></g></svg>${live ? '<div class="sed-say" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const ring = w.querySelector('.sed-ring'), say = w.querySelector('.sed-say');
    const drawRing = (p, cls) => { ring.innerHTML = p ? SEED_MARK[p].replace(/<(ellipse|circle) /g, `<$1 class="sed-mark${cls ? ' ' + cls : ''}" `) : ''; };
    if (!live) { drawRing(cfg.mark || null); return { ready: () => true, check: () => ({ ok: true }) }; }
    let sel = null, locked = false;
    say.textContent = marked ? 'Tap a part of the seed.' : 'Tap a part of the seed to see its name.';
    const pick = (p) => {
      if (locked) return;
      sel = p; drawRing(p, '');
      say.textContent = marked ? SP[p].you : SP[p].tap;
      S.sfx('tap'); w.classList.remove('right', 'wrong');
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    };
    w.addEventListener('click', (ev) => { const g = ev.target.closest('.sed-p'); if (g) pick(g.dataset.p); });
    w.addEventListener('keydown', (ev) => { const g = ev.target.closest('.sed-p'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick(g.dataset.p); } });
    return {
      speak: () => say.textContent,
      ready: () => !marked || sel != null,
      check() {
        if (!marked) return { ok: true };
        const ok = sel === cfg.find;
        drawRing(sel, ok ? 'good' : 'bad');
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok } : { ok, msg: (cfg.wrong && cfg.wrong[sel]) || SEED_WRONG[cfg.find][sel] || 'Look again at each part.' };
      },
      retry() { sel = null; drawRing(null); w.classList.remove('wrong'); say.textContent = 'Tap a part of the seed.'; },
      reveal() { if (!marked) return; sel = cfg.find; drawRing(sel, 'good'); say.textContent = SP[sel].tap; w.classList.remove('wrong'); w.classList.add('right'); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); w.querySelectorAll('.sed-p').forEach((g) => g.setAttribute('tabindex', locked ? '-1' : '0')); },
      destroy() {},
    };
  });

  /* ---------- drawn scenes ---------- */
  S.scene('sed-soak', `${at(96, 92, 3, BEAN)}${at(248, 90, 4.3, SOAKED)}${lab(96, 152, 'dry')}${lab(248, 152, 'soaked')}`);

  const HEAP = [[-26, 4, 20], [-8, 6, -15], [10, 5, 30], [26, 4, -10], [-16, -5, 10], [4, -6, -25], [18, -7, 5]].map(([x, y, r]) => at(70 + x, 122 + y, 1.25, BEAN, r)).join('');
  const SPROUTS = [[214, 206, 52], [228, 220, 40], [242, 244, 34], [256, 262, 42], [270, 282, 36], [284, 300, 50], [236, 214, 66], [262, 252, 58], [292, 314, 64]]
    .map(([x0, x1, y1], i) => { const d = `M${x0} 126C${x0} ${y1 + 40} ${x1} ${y1 + 30} ${x1} ${y1}`; return `<path class="sed-r0" d="${d}"/><path class="sed-r1" d="${d}"/><ellipse class="sed-cot" cx="${x1}" cy="${y1 - 2}" rx="5" ry="3.4" transform="rotate(${(i * 37) % 70 - 35} ${x1} ${y1 - 2})"/>`; }).join('');
  S.scene('sed-tauge', `<ellipse class="fill" cx="70" cy="134" rx="50" ry="9"/>${HEAP}${arrowR(124, 168, 104)}${SPROUTS}<path class="fill" d="M194 108H322C320 134 302 150 258 150C214 150 196 134 194 108Z"/>${lab(70, 166, 'green beans')}${lab(258, 168, 'bean sprouts')}`);

  S.scene('sed-peanut', `<ellipse class="sed-brown" cx="176" cy="88" rx="118" ry="62" transform="rotate(-5 176 88)"/><ellipse class="sed-tan" cx="179" cy="87" rx="107" ry="52" transform="rotate(-5 179 87)"/>
    <path class="sed-fine" d="M96 106Q180 134 280 92" opacity=".45"/>
    ${at(94, 88, 1.7, '<path class="sed-white" d="M0 1c5 1 9 5 9 10c-5 0 -9 -4 -9 -10z"/><path class="sed-cot" d="M0 0c-4 -5 -3 -11 2 -14c2 5 1 10 -2 14z"/><path class="sed-cot" d="M2 0c1 -6 5 -10 11 -10c-1 6 -5 9 -11 10z"/>')}
    <circle class="sed-mark" cx="100" cy="88" r="27"/>`);

  const JAR_BEANS = (() => { let s = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) s += at(146 + c * 12 + (r % 2) * 5, 114 - r * 9, 0.5, BEAN, (r * 47 + c * 61) % 180); return s; })();
  S.scene('sed-store', `<rect class="soft" x="56" y="8" width="228" height="152" rx="4"/><rect class="fill" x="56" y="122" width="228" height="8"/>
    <path class="sed-glass" d="M134 52V114Q134 122 142 122H198Q206 122 206 114V52Z"/>${JAR_BEANS}<path class="sed-shine" d="M141 60V112"/><rect class="sed-lid" x="130" y="40" width="80" height="13" rx="3"/>
    <rect class="paper" x="146" y="74" width="48" height="22" rx="3"/><text class="sed-num" x="170" y="90" style="font-size:13px">beans</text>
    <rect class="paper" x="232" y="88" width="30" height="34" rx="3"/><rect class="sed-lid" x="230" y="82" width="34" height="8" rx="2"/>${G}`);

  /* one seedling in a pot: seed leaves big, small, then fallen */
  const pot = (x) => `<path class="fill" d="M${x - 28} 122H${x + 28}L${x + 22} 150H${x - 22}Z"/><path class="ground" d="M${x - 26} 124H${x + 26}"/>`;
  const SHRINK = [
    [64, 46, (x, t) => cotyV(x, t + 4, 1.25) + leaf(x, t, -112, 11, 3.4) + leaf(x, t, -68, 11, 3.4), 'Day 5'],
    [170, 62, (x, t) => cotyV(x, t + 26, 0.75) + leaf(x, t, -150, 20, 6.5) + leaf(x, t, -30, 20, 6.5), 'Day 8'],
    [276, 76, (x, t) => `<ellipse class="sed-brown" cx="${x + 14}" cy="122" rx="5" ry="2.4"/><ellipse class="sed-brown" cx="${x - 13}" cy="122.5" rx="4.6" ry="2.2"/>` + leaf(x, t + 26, -160, 24, 7.5) + leaf(x, t + 26, -20, 24, 7.5) + leaf(x, t, -125, 16, 5) + leaf(x, t, -55, 16, 5), 'Day 12'],
  ].map(([x, L, top, d]) => `${pot(x)}${stem(stemD(x, 124, L))}${top(x, 124 - L)}${lab(x, 168, d)}`).join('');
  S.scene('sed-shrink', SHRINK);

  S.scene('sed-lean', `<path class="sed-ray" d="M104 30L104 126L246 122L210 52Z"/><rect class="paper" x="14" y="14" width="90" height="118" rx="3"/><rect class="sed-sky" x="22" y="22" width="74" height="102"/><circle class="kin" cx="43" cy="46" r="12"/><path class="ink" d="M59 22V124M22 72H96"/>
    <line class="ground" x1="10" y1="150" x2="330" y2="150"/>
    ${[196, 214, 232].map((x0) => `${stem(`M${x0} 120C${x0} 100 ${x0 - 8} 80 ${x0 - 28} 64`)}${leaf(x0 - 28, 64, -168, 20, 6)}${leaf(x0 - 28, 64, -118, 18, 5.5)}`).join('')}
    <path class="fill" d="M174 118H254L246 150H182Z"/>`);

  /* a seedling 5 cm tall beside a ruler: 1 cm = 18 units, 0 at the top of the cotton wool (y 134) */
  const CM = 18, Y0 = 134;
  const RULER = (() => {
    let s = `<rect class="paper" x="176" y="${Y0 - 6.6 * CM}" width="38" height="${f(6.6 * CM + 8)}" rx="2"/>`;
    for (let c = 0; c <= 6; c++) {
      const y = Y0 - c * CM;
      s += `<path class="ink" d="M176 ${y}H190" style="stroke-width:1.8"/>${lab(202, y + 4.5, String(c), 'sed-num')}`;
      if (c < 6) s += `<path class="ink" d="M176 ${y - CM / 2}H183" style="stroke-width:1.4"/>`;
    }
    return `${s}${lab(240, 30, 'cm', 'sed-sub')}`;
  })();
  const TIP = Y0 - 5 * CM;
  S.scene('sed-ruler', `<path class="fill" d="M66 142H262L254 158H74Z"/><path class="sed-cotton" d="M70 142V136q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0q8 -7 16 0V142Z"/>
    ${RULER}
    ${stem(`M130 ${Y0}C131 ${Y0 - 40} 129 ${TIP + 30} 130 ${TIP}`)}${cotyV(130, Y0 - 50, 0.85)}${leaf(130, TIP + 1, -178, 22, 6)}${leaf(130, TIP + 1, -2, 22, 6)}
    <path class="sed-dash" d="M134 ${TIP}H174"/>`);

  /* from seed to adult plant, and back to seed */
  const FLOWER = (x, y) => [0, 72, 144, 216, 288].map((a) => { const r = ((a - 90) * Math.PI) / 180, cx = f(x + 4.2 * Math.cos(r)), cy = f(y + 4.2 * Math.sin(r)); return `<ellipse class="sed-pink" cx="${cx}" cy="${cy}" rx="4" ry="2.8" transform="rotate(${a - 90} ${cx} ${cy})"/>`; }).join('') + `<circle class="kin" cx="${x}" cy="${y}" r="2"/>`;
  const STG = 108;
  const SOIL = (x) => `<path class="ground" d="M${x - 34} ${STG}H${x + 34}"/><path class="ink" d="M${x} ${STG}q-2 5 0 9M${x} ${STG + 3}l-4 3M${x} ${STG + 5}l3 3" opacity=".75"/>`;
  const POD = (x, y, r) => `<ellipse class="dye" cx="${x}" cy="${y}" rx="3" ry="12" transform="rotate(${r} ${x} ${y})"/>`;
  S.scene('sed-stages', `<path class="ground" d="M8 ${STG}H72"/>${at(40, STG - 7, 1.6, BEAN)}
    ${SOIL(120)}${stem(stemD(120, STG, 30))}${cotyV(120, STG - 26, 0.9)}${leaf(120, STG - 30, -125, 12, 4)}${leaf(120, STG - 30, -55, 12, 4)}
    ${SOIL(205)}${stem(stemD(205, STG, 54))}${leaf(205, STG - 18, 200, 16, 5)}${leaf(205, STG - 18, -20, 16, 5)}${leaf(205, STG - 36, 205, 15, 4.6)}${leaf(205, STG - 36, -25, 15, 4.6)}${leaf(205, STG - 54, -125, 12, 4)}${leaf(205, STG - 54, -55, 12, 4)}
    ${SOIL(295)}${stem(stemD(295, STG, 80))}${stem(`M295 ${STG - 44}C303 ${STG - 48} 309 ${STG - 54} 313 ${STG - 60}`)}${stem(`M295 ${STG - 58}C287 ${STG - 60} 281 ${STG - 63} 277 ${STG - 68}`)}
    ${leaf(295, STG - 14, 200, 17, 5)}${leaf(295, STG - 14, -20, 17, 5)}${leaf(295, STG - 30, 205, 16, 4.8)}${leaf(295, STG - 30, -25, 16, 4.8)}${POD(275, STG - 56, 10)}${POD(282, STG - 54, -10)}${FLOWER(295, STG - 84)}${FLOWER(314, STG - 64)}
    ${arrowR(64, 92, 68)}${arrowR(146, 176, 68)}${arrowR(232, 262, 68)}
    ${lab(40, 134, 'seed')}${lab(120, 134, 'seedling')}${lab(205, 134, 'young')}${lab(205, 150, 'plant')}${lab(295, 134, 'adult')}${lab(295, 150, 'plant')}
    <path class="sed-arr" d="M295 155C295 164 288 168 274 168H54C44 168 40 164 40 144M35 151L40 144L45 151"/>${lab(150, 163, 'new seeds', 'sed-sub')}`);

  /* two beans, A and B */
  const W = { water: 'wet', place: 'window' }, Dr = { water: 'dry', place: 'window' };
  S.scene('sed-unfair', pairScene(W, { water: 'dry', place: 'fridge' }, 5));
  S.scene('sed-fair0', pairScene(W, Dr, 1));
  S.scene('sed-fairres', pairScene(W, Dr, 5));
  S.scene('sed-air', `${G}${at(PX[0], 159, PK, jar({ water: 'wet', place: 'window', day: 5 }))}${at(PX[1], 159, PK, AIR_JAR)}${tag(PX[0], 'A')}${tag(PX[1], 'B')}${lab(318, 62, 'oil', 'sed-sub')}<path class="sed-fine" d="M314 68L288 86"/>`);

  /* ---------- figures used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const grow = (o) => Object.assign({ type: 'sed-grow' }, o);
  const seed = (o) => Object.assign({ type: 'sed-seed' }, o);
  /** A small table drawn in HTML. The first cell of each row is its heading. */
  const tbl = (cap, head, rows) => `<div class="figbox">${cap ? `<b class="sed-cap">${cap}</b>` : ''}<table class="sed-tb"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const ALI_TABLE = tbl('Ravi’s seedling', ['Day', 'Height of shoot'], [['Day 2', '1 cm'], ['Day 4', '5 cm'], ['Day 6', '9 cm']]);
  const SITI_TABLE = tbl('Siti’s seedling', ['Day', 'Height of shoot'], [['Day 3', '3 cm'], ['Day 5', '8 cm']]);
  const UNFAIR_ALT = 'Bean A, on wet cotton wool by a window, has a root and a shoot. Bean B, on dry cotton wool in a cold fridge, has not changed.';
  const AIR_ALT = 'Jar A: a bean on wet cotton wool has a root and a shoot. Jar B: a bean at the bottom of a jar of boiled water, with a layer of oil on top. It has not changed.';
  const NEEDS = ['Needs it', 'Does not need it'];
  const NEEDS_ITEMS = [['water', 0], ['air', 0], ['warmth', 0], ['light', 1], ['soil', 1]];

  window.Studio.topic({
    id: 's-seeds', subject: 'science', title: 'From seed to plant',
    unit: 'Cycles',
    blurb: 'Open a seed to see what is inside, then grow a green bean day by day. Find out what a seed needs, test it fairly, and follow the seedling as it grows into a plant.',
    badge: { name: 'Bean grower', glyph: 'hill' },
    lessons: [
      {
        id: 'inside', title: 'Inside a seed', mins: 5,
        goal: 'Name the parts of a green bean seed, and say what the seed leaves do.',
        screens: [
          { type: 'choice', fig: pic('sed-soak', 'A small dry green bean, and a bigger green bean that was soaked in water overnight. Its skin is wrinkled.'),
            text: 'Mei soaked some green beans in water overnight. Here is a dry bean, and a soaked one.',
            ask: 'Why is the soaked bean bigger?', options: ['It has taken in water', 'It has grown a new plant inside', 'It has eaten food from the water'], answer: 0,
            wrong: { 1: 'Nothing new has come out yet: no root and no shoot. What was the bean sitting in all night?', 2: 'A seed has no mouth, and water is not food. What went into the bean?' },
            hint: 'What was the bean sitting in all night?',
            why: 'The bean took in water and swelled up. Soaking makes it soft, so Mei can open it.' },
          { type: 'choice', fig: seed({ tap: true }),
            text: 'Mei opened a soaked bean. Tap each part to see its name.',
            ask: 'How many seed leaves are inside the bean?', options: ['1', '2', '3'], answer: 1, cols: true,
            wrong: { 0: 'Tap the big yellow parts. Is there only one?', 2: 'The green skin is not a seed leaf. Count only the big yellow parts.' },
            hint: 'Tap each big yellow part, and count them.',
            why: 'There are two seed leaves. The bean opens into two halves, and each half is a seed leaf.' },
          { type: 'say', title: 'Parts of a seed',
            text: `The green skin is the ${term('seed coat')}. It keeps the inside safe. Inside are two ${term('seed leaves')} and a tiny young plant.`,
            fig: seed({ static: true, labels: true }) },
          { type: 'widget', ask: 'Tap the young plant. Look for a tiny root and a tiny shoot.',
            widget: { type: 'sed-seed', find: 'young' },
            hint: 'Look along the edges of the seed leaves for something tiny.',
            why: 'The young plant is tiny. It has a little root and a little shoot. When the seed starts to grow, it grows into a new plant.' },
          { type: 'choice', fig: seed({ static: true, mark: 'leaf' }),
            text: 'The seed leaves are thick. The young plant is very small.',
            ask: 'What are the seed leaves for?', options: ['They hold food for the young plant', 'They make the bean look green', 'They take in water from the soil'], answer: 0,
            wrong: { 1: 'The green colour is on the seed coat. The seed leaves inside are yellow. What is packed inside them?', 2: 'Taking in water from the soil is a job for roots, later on. What is packed inside the thick seed leaves?' },
            hint: 'Why might the seed leaves be so thick, when the young plant is so small?',
            why: 'The seed leaves hold food. The young plant uses this food to grow, until it can make its own.' },
          { type: 'fill', ask: 'Finish the sentences.',
            template: 'The {0} keeps the seed safe. The {1} hold food for the young plant.',
            bank: ['seed coat', 'seed leaves', 'roots', 'soil'], answers: ['seed coat', 'seed leaves'],
            wrong: { roots: 'Roots take in water later, once the seed grows. Which parts keep the seed safe and hold its food?', soil: 'Soil is outside the seed. Which parts are in the seed?' },
            hint: 'Think of the green skin, and the thick yellow halves.',
            why: 'The seed coat keeps the seed safe. The seed leaves hold food for the young plant.' },
          { type: 'choice', fig: seed({ static: true, mark: 'young' }),
            text: 'Ben says, “A seed is not living. It just sits there and does nothing.”',
            ask: 'Is Ben right?', options: ['No, the young plant inside can grow', 'Yes, it does not move or eat', 'Yes, it is hard like a stone'], answer: 0,
            wrong: { 1: 'A seed keeps still, yes. But what is tucked inside it, waiting?', 2: 'A dry seed is hard, yes. But a stone has nothing inside that can grow. What does a seed have?' },
            hint: 'Look at the marked part. What can it do?',
            why: 'A seed is living. It has a young plant inside, with food in the seed leaves. Given what it needs, it grows.' },
          { type: 'choice', fig: pic('sed-peanut', 'A peanut split in half. A thin brown skin covers the outside. At one end is a tiny bump, circled.'),
            text: 'Ravi splits a peanut in half. A peanut is a seed too.',
            ask: 'What is the tiny bump at one end?', options: ['The young plant', 'A seed leaf', 'The seed coat'], answer: 0,
            wrong: { 1: 'The big half is a seed leaf. The bump is much smaller. What else is inside a seed?', 2: 'The seed coat is the thin brown skin on the outside. The bump is inside. What is it?' },
            hint: 'Think of the green bean. What tiny thing was at the edge of a seed leaf?',
            why: 'The bump is the young plant. Like the green bean, a peanut has a seed coat, two seed leaves and a tiny young plant.' },
          { type: 'write', text: 'The young plant inside a seed is tiny, but its seed leaves are big.',
            ask: 'Why does a seed need its seed leaves? Finish the sentence.',
            starter: 'A seed needs its seed leaves, because', need: [['food', 'feed', 'feeds', 'eat']], min: 3,
            short: 'Add your reason. What do the seed leaves hold?',
            needMsg: 'What do the seed leaves hold? Put that in your sentence.',
            example: 'A seed needs its seed leaves, because they hold food for the young plant.',
            hint: 'What do the seed leaves hold, and who uses it?',
            why: 'The seed leaves hold food. The young plant uses it to grow, when the seed starts to grow.' },
        ],
        takeaways: ['A seed has a seed coat, which keeps the inside safe.', 'Inside are two seed leaves, which hold food for the young plant.', 'A seed is living: the young plant inside can grow.'],
        say: { prompt: 'In your own words: what is inside a seed, and what does each part do?', ref: 'A seed has a seed coat that keeps it safe. Inside are two seed leaves that hold food, and a tiny young plant that can grow.' },
      },
      {
        id: 'needs', title: 'What a seed needs', mins: 5,
        goal: 'Say what a seed needs to germinate, and what it does not need.',
        screens: [
          { type: 'choice', fig: grow({ water: 'wet', place: 'window', rows: ['day'] }),
            text: 'Ali put a green bean on wet cotton wool, in a jar by the window. Tap Next day to watch it.',
            ask: 'What came out of the bean first?', options: ['A root', 'A shoot', 'A leaf'], answer: 0, cols: true,
            wrong: { 1: 'A shoot does come out, but is it first? Tap Back to the first day something comes out.', 2: 'Leaves come last of all. Tap Back to the first day something comes out.' },
            hint: 'Tap Next day slowly. Stop when something first comes out.',
            why: 'A tiny root came out first, and it grew down. Then a shoot came out and grew up.' },
          { type: 'say', title: 'Germinating',
            text: `When a seed starts to grow, it ${term('germinates')}. The root comes out first and grows down. Then the ${term('shoot')} grows up.`,
            fig: grow({ static: true, water: 'wet', place: 'window', day: 4 }) },
          { type: 'order', ask: 'Put the stages of germination in order.',
            items: ['The dry seed takes in water', 'The seed coat splits open', 'A root grows down', 'A shoot grows up', 'Two green leaves open'],
            hint: 'What must happen before anything can come out of the seed?',
            why: 'The seed takes in water and swells, so the seed coat splits. The root comes out first, then the shoot, and then the leaves open.' },
          { type: 'choice', fig: grow({ water: 'wet', place: 'window', rows: ['water', 'day'] }),
            text: 'Now try a bean on dry cotton wool. Tap Dry, then tap Next day.',
            ask: 'What happens to the bean on dry cotton wool?', options: ['It does not germinate', 'It germinates more slowly', 'It germinates in the same way'], answer: 0,
            wrong: { 1: 'Tap Next day all the way to Day 6 with dry cotton wool. Does a root ever come out?', 2: 'Tap Dry, then step through every day. Does it look like the wet one?' },
            hint: 'Tap Dry. Then tap Next day until Day 6.',
            why: 'The bean on dry cotton wool never changed. Without water, a seed cannot germinate.' },
          { type: 'choice', fig: grow({ water: 'wet', place: 'window', rows: ['place', 'day'] }),
            text: 'Ali tried wet beans in two more places: a dark cupboard and a cold fridge.',
            ask: 'Where did the bean not germinate?', options: ['In the fridge', 'In the cupboard', 'By the window'], answer: 0,
            wrong: { 1: 'Tap Cupboard, then go to Day 4. Is there a root? The cupboard is dark, but it is warm.', 2: 'Tap Window, then go to Day 4. There is a root. Now try the other places.' },
            hint: 'Tap each place. Then tap Next day to Day 4, and look for a root.',
            why: 'Only the bean in the fridge did not germinate. It was too cold. The bean in the dark cupboard did germinate, so a seed does not need light to germinate.' },
          { type: 'say', title: 'What a seed needs',
            text: 'A seed needs water, air and warmth to germinate. It needs no light, and no soil. There is no soil in Ali’s jar.',
            fig: grow({ static: true, water: 'wet', place: 'cupboard', day: 5 }) },
          { type: 'sort', ask: 'Does a seed need it to germinate?', bins: NEEDS, items: NEEDS_ITEMS,
            hint: 'Think of Ali’s beans in the cupboard, in the fridge, and on dry cotton wool.',
            why: 'A seed needs water, air and warmth to germinate. It germinates in the dark, and with no soil.' },
          { type: 'choice', fig: pic('sed-tauge', 'A plate of green beans, and an arrow to a bowl of bean sprouts with long white shoots'),
            text: 'Bean sprouts are green bean seedlings. They are grown with plenty of water, in the dark, with no soil.',
            ask: 'What do bean sprouts show?', options: ['Seeds can germinate without light or soil', 'Bean sprouts are not real plants', 'Seeds need the dark to germinate'], answer: 0,
            wrong: { 1: 'Bean sprouts grew from green bean seeds, with roots and shoots. Are they living plants?', 2: 'Ali’s bean by the window germinated too, in the light. So is the dark needed?' },
            hint: 'What did the bean sprouts not have, and still they grew?',
            why: 'The seeds germinated with water, air and warmth, but with no light and no soil. Without light, the sprouts stay pale.' },
          { type: 'choice', fig: pic('sed-store', 'A glass jar full of dry green beans, on a shelf in a kitchen cupboard'),
            text: 'Siti’s mother keeps green beans in a glass jar in the kitchen cupboard. They stay there for months.',
            ask: 'Why do the beans not germinate in the jar?', options: ['The beans are kept dry', 'The cupboard is dark inside', 'The jar has no soil in it'], answer: 0,
            wrong: { 1: 'Ali’s bean germinated in a dark cupboard. So the dark is not the problem. What is missing?', 2: 'Ali’s beans germinated on cotton wool, with no soil. So what is missing?' },
            hint: 'Which of the three things a seed needs is missing in the jar?',
            why: 'The beans are dry. There is air, and the kitchen is warm, but with no water, a seed cannot germinate.' },
        ],
        takeaways: ['When a seed germinates, the root comes out first, then the shoot.', 'A seed needs water, air and warmth to germinate.', 'A seed does not need light or soil to germinate.'],
        say: { prompt: 'In your own words: what does a seed need to germinate?', ref: 'A seed needs water, air and warmth to germinate. It does not need light or soil.' },
      },
      {
        id: 'fair', title: 'A fair test with seeds', mins: 6,
        goal: 'Plan a fair test with seeds: change only one thing, and keep everything else the same.',
        screens: [
          { type: 'choice', fig: pic('sed-unfair', UNFAIR_ALT),
            text: 'Ben wants to find out if a seed needs water. Bean A is wet, by the window. Bean B is dry, in the fridge.',
            ask: 'Only bean A germinated. Can Ben say it was because of the water?', options: ['No, he changed the place too', 'Yes, bean A had water', 'Yes, bean B stayed dry'], answer: 0,
            wrong: { 1: 'Bean A did have water. But was that the only difference? Look at where each bean is.', 2: 'Bean B was dry. But was that the only difference? Look at where each bean is.' },
            hint: 'Look at where each bean is kept.',
            why: 'Ben changed the water and the place. Bean B was dry and cold, so he cannot tell which one stopped it from germinating.' },
          { type: 'say', title: 'Change one thing',
            text: `Remember the ${term('fair test')}: change only one thing, and keep everything else the same. To test water, only the water changes.`,
            fig: pic('sed-fair0', 'Two jars by a window. Bean A is on wet cotton wool. Bean B is on dry cotton wool.') },
          { type: 'widget', text: 'Plan Mei’s test: does a seed need water? Bean B is in the fridge.',
            ask: 'Make the test fair. Then tap Next day to watch, and press Check.',
            widget: { type: 'sed-grow', pair: true, test: 'water', a: { water: 'wet', place: 'window' }, b: { water: 'wet', place: 'fridge' } },
            hint: 'You want to find out about water. What should be different? What should be the same?',
            why: 'Only the water changed. Both beans were in the same place, so the water made the difference: only the wet bean germinated.' },
          { type: 'multi', text: 'Mei is testing if a seed needs water.',
            ask: 'What must she keep the same for both beans?', options: ['The place', 'The kind of seed', 'The amount of cotton wool', 'The water'], answers: [0, 1, 2],
            hint: 'Which one is she finding out about? Everything else stays the same.',
            why: 'She keeps the place, the kind of seed and the cotton wool the same. Only the water changes, because that is what she is finding out about.' },
          { type: 'choice', fig: pic('sed-fairres', 'Two jars by a window. Bean A, on wet cotton wool, has a root and a shoot. Bean B, on dry cotton wool, has not changed.'),
            text: 'Mei’s test is fair. After 5 days, bean A has a root and a shoot. Bean B has not changed.',
            ask: 'What can Mei say?', options: ['A seed needs water to germinate', 'A seed needs cotton wool to germinate', 'A seed needs light to germinate'], answer: 0,
            wrong: { 1: 'Both beans had cotton wool. What was the one thing that was different?', 2: 'Both beans had the same light, by the window. What was the one thing that was different?' },
            hint: 'What was the one thing that was different?',
            why: 'Only the water was different, and only the wet bean germinated. So a seed needs water to germinate.' },
          { type: 'choice', text: 'Ravi does Mei’s test with 1 wet bean and 1 dry bean. Siti does it with 10 wet beans and 10 dry beans.',
            ask: 'Whose test can we trust more?', options: ['Siti’s, because one seed might be dead', 'Ravi’s, because one bean is easier to watch', 'They are the same, because both have water'], answer: 0,
            wrong: { 1: 'One bean is easy to watch, yes. But think about what could go wrong with just one bean.', 2: 'Both tests use water, yes. But think about what could go wrong with just one bean.' },
            hint: 'What could go wrong if you use just one seed?',
            why: 'A seed can be dead or broken inside, and then it never germinates. With many seeds, one bad seed does not spoil the test.' },
          { type: 'choice', fig: pic('sed-air', AIR_ALT),
            text: 'Mei boiled water to take out the air, and let it cool. Bean B sits under this water, with oil on top to keep air out.',
            ask: 'Bean A germinated. Bean B did not. What did bean B not have?', options: ['Air', 'Water', 'Warmth'], answer: 0, cols: true,
            wrong: { 1: 'Bean B is under water. It has more water than bean A. What did the boiling take out?', 2: 'Both jars are on the same table, in the same warm room. What did the boiling take out?' },
            hint: 'Read again what the boiling and the oil did.',
            why: 'Bean B had water and warmth, but no air. So a seed needs air to germinate.' },
          { type: 'widget', text: 'Now plan a fair test: does a seed need warmth? Remember, the fridge is cold and dark.',
            ask: 'Make the test fair. Then tap Next day to watch, and press Check.',
            widget: { type: 'sed-grow', pair: true, test: 'warmth', a: { water: 'wet', place: 'window' }, b: { water: 'wet', place: 'window' } },
            hint: 'Which places are dark? Which places are warm?',
            why: 'One bean was in the warm cupboard, and one was in the cold fridge. Both were wet and in the dark, so only the warmth changed. Only the warm bean germinated.' },
          { type: 'write', text: 'In Mei’s water test, bean A is wet and bean B is dry. Everything else is the same.',
            ask: 'Why must only the water change? Finish the sentence.',
            starter: 'Only the water changes, so that', need: [['know', 'knows', 'tell', 'sure', 'see', 'find', 'show', 'shows']], min: 4,
            short: 'Add your reason. What can Mei tell from the result?',
            needMsg: 'Say what Mei can find out when only the water changes.',
            example: 'Only the water changes, so that Mei knows the water made the difference.',
            hint: 'If something else changed too, could Mei tell what made the difference?',
            why: 'If only the water changes, then the water must be what made the difference. If two things change, Mei cannot tell which one did it.' },
        ],
        takeaways: ['To test if a seed needs water, change only the water. Keep everything else the same.', 'Use many seeds, in case one seed is dead.', 'A seed needs air to germinate, as well as water and warmth.'],
        say: { prompt: 'In your own words: how do you test fairly if a seed needs water?', ref: 'I put some seeds on wet cotton wool and some on dry cotton wool. I keep everything else the same, like the place and the kind of seed. Only the water changes.' },
      },
      {
        id: 'seedling', title: 'Seedling to plant', mins: 6,
        goal: 'Say why a seedling needs light, measure how it grows, and tell the stages from seed to adult plant.',
        screens: [
          { type: 'widget', text: 'Ali’s bean grew in the dark cupboard. Here it is on Day 6.',
            ask: 'Now grow a seedling with green leaves. Change the place, then tap Next day to Day 6.',
            widget: { type: 'sed-grow', water: 'wet', place: 'cupboard', day: 6, rows: ['place', 'day'], goal: 'green' },
            hint: 'What did the cupboard not have? Which place has it?',
            why: 'By the window, the seedling got light. Its leaves opened and turned green. In the dark cupboard, it grew pale, thin and yellow.' },
          { type: 'say', title: 'Seedlings need light',
            text: `The young plant is now a ${term('seedling')}. First it uses the food in its seed leaves. Then its green leaves make food, using light.`,
            fig: grow({ static: true, water: 'wet', place: 'window', day: 6 }) },
          { type: 'choice', fig: pic('sed-shrink', 'One bean seedling on Day 5, Day 8 and Day 12. Its seed leaves are big, then small, then dry and fallen off. Its green leaves grow bigger.'),
            text: 'Ali watched the seed leaves on his seedling. Here it is on Day 5, Day 8 and Day 12.',
            ask: 'Why do the seed leaves get smaller?', options: ['The young plant uses up their food', 'They dry up in the hot sun', 'Insects come and eat them'], answer: 0,
            wrong: { 1: 'Ali waters his seedling every day, and its green leaves stay fresh. What did the seed leaves hold?', 2: 'There are no bite marks, and the green leaves are not eaten. What did the seed leaves hold?' },
            hint: 'What did the seed leaves hold?',
            why: 'The seed leaves hold food. The young plant uses it up as it grows, so they shrink and fall off. By then, its green leaves make its food.' },
          { type: 'choice', fig: pic('sed-lean', 'Bean seedlings in a pot near a closed window. They all lean towards the window.'),
            text: 'Siti keeps her bean seedlings by a window. After a few days, they all lean the same way.',
            ask: 'Why do they lean towards the window?', options: ['They grow towards the light', 'The wind blows them over', 'They are too heavy to stand'], answer: 0,
            wrong: { 1: 'The window is shut, and they lean towards it, not away from it. What comes in through the window?', 2: 'A heavy plant could flop any way. These all lean one way. What comes in through the window?' },
            hint: 'What comes in through the window?',
            why: 'Plants grow towards light. The seedlings bend towards the window, where the light comes in, so their leaves get light to make food.' },
          { type: 'number', fig: pic('sed-ruler', 'A bean seedling next to a ruler. A dotted line goes from the top of the shoot across to the ruler.'),
            text: 'Ali measures his seedling with a ruler. The ruler starts at 0, where the shoot comes out of the cotton wool.',
            ask: 'How tall is the shoot?', answer: 5, unit: 'cm',
            wrong: { 6: 'Read the number, do not count the marks. Where does the dotted line meet the ruler?', 4: 'Follow the dotted line from the top of the shoot. Which number does it meet?' },
            hint: 'Follow the dotted line from the top of the shoot to the ruler.',
            why: 'The dotted line meets the ruler at 5. The shoot is 5 cm tall.' },
          { type: 'number', fig: ALI_TABLE,
            text: 'Ravi measures his seedling every two days. He writes the heights in a table.',
            ask: 'How many centimetres did it grow from Day 4 to Day 6?', answer: 4, unit: 'cm',
            wrong: { 9: 'That is how tall it was on Day 6. How much taller is that than on Day 4?', 14: 'That adds the two heights. How much taller did it get?', 5: 'That is how tall it was on Day 4. How much more did it grow by Day 6?' },
            hint: 'Find the two heights. How much taller is the second one?',
            why: 'On Day 4 it was 5 cm, and on Day 6 it was 9 cm. 9 − 5 = 4, so it grew 4 cm.' },
          { type: 'order', ask: 'Put the stages of a bean plant in order.',
            items: ['Seed', 'Seedling', 'Young plant', 'Adult plant with flowers', 'Pods with new seeds'],
            hint: 'Start with the dry bean. What does each stage grow into?',
            why: 'A seed germinates into a seedling, which grows into a young plant, then an adult plant. Its flowers make pods, and the pods hold new seeds.' },
          { type: 'choice', text: 'Mei’s class grows balsam plants from seeds. Her plant is tall now, and it has pink flowers.',
            ask: 'Which stage is her plant at?', options: ['An adult plant', 'A young plant', 'A seedling'], answer: 0,
            wrong: { 1: 'A young plant has leaves, but no flowers yet. What does Mei’s plant have?', 2: 'A seedling is tiny, with its first leaves. Is Mei’s plant tiny?' },
            hint: 'Think of the stages you put in order. At which stage did the bean plant have flowers?',
            why: 'A plant with flowers is an adult plant. Its flowers will make fruits with seeds, and the seeds can grow into new balsam plants.' },
          { type: 'write', text: 'Ben keeps his bean seedling in a dark cupboard for two weeks.',
            ask: 'Will it grow into a strong adult plant? Finish the sentence.',
            starter: 'It will not grow well, because', need: [['light', 'dark', 'food', 'sun', 'sunlight']], min: 3,
            short: 'Add your reason. What is missing in the cupboard?',
            needMsg: 'Say what the seedling is missing in the cupboard, and why it matters.',
            example: 'It will not grow well, because it has no light, so its leaves cannot make food.',
            hint: 'What does a seedling need once the food in its seed leaves runs out?',
            why: 'When the food in its seed leaves runs out, a seedling must make its own food in its leaves, using light. In the dark it cannot, so it grows weak and dies.' },
        ],
        takeaways: ['A seedling uses the food in its seed leaves first. Then its leaves make food, using light.', 'A seedling grows towards the light.', 'A bean plant grows from seed to seedling, young plant and adult plant, which makes new seeds.'],
        say: { prompt: 'In your own words: why does a seedling need light, when a seed does not?', ref: 'A seed uses the food in its seed leaves to germinate, so it does not need light. Once that food runs out, the seedling makes its own food in its leaves, using light.' },
      },
    ],
    keyIdeas: [
      { id: 'parts', text: 'A seed has a <b>seed coat</b> that keeps it safe. Inside are two <b>seed leaves</b>, which hold food, and a tiny young plant.', say: 'What are the parts of a seed, and what does each one do?',
        fig: seed({ labels: true }) },
      { id: 'living', text: 'A seed is <b>living</b>. It has a young plant inside, and food for it to grow.', say: 'Is a seed living? How do you know?' },
      { id: 'germinate', text: 'When a seed starts to grow, it <b>germinates</b>. The <b>root</b> comes out first and grows down. Then the <b>shoot</b> grows up.', say: 'What comes out of a seed first when it germinates?',
        fig: grow({ water: 'wet', place: 'window', day: 4 }) },
      { id: 'needs', text: 'To germinate, a seed needs <b>water</b>, <b>air</b> and <b>warmth</b>. It does not need light or soil.', say: 'What does a seed need to germinate, and what does it not need?' },
      { id: 'fair', text: 'To test if a seed needs water, change <b>only the water</b>. Keep the place and the kind of seed the same, and use many seeds.', say: 'How do you test fairly if a seed needs water?',
        fig: pic('sed-fairres', 'Two jars by a window. Bean A, on wet cotton wool, has a root and a shoot. Bean B, on dry cotton wool, has not changed.') },
      { id: 'light', text: 'A <b>seedling</b> uses the food in its seed leaves first. Then its green leaves make food, using <b>light</b>. It grows towards the light.', say: 'Why does a seedling need light?' },
      { id: 'stages', text: 'A plant grows from <b>seed</b> to <b>seedling</b>, to <b>young plant</b>, to <b>adult plant</b> with flowers and fruits. The fruits hold new seeds.', say: 'What are the stages from seed to plant?',
        fig: pic('sed-stages', 'A seed, a seedling, a young plant and an adult plant with flowers and pods, joined by arrows, with an arrow back to the seed') },
    ],
    glossary: [
      { term: 'seed coat', def: 'The thin skin around a seed. It keeps the young plant and the seed leaves safe.' },
      { term: 'seed leaves', def: 'The two thick parts inside a seed like a green bean. They hold food for the young plant.' },
      { term: 'germinate', def: 'To start to grow. When a seed germinates, a root comes out first, then a shoot.' },
      { term: 'shoot', def: 'The part of a young plant that grows up, towards the light. Leaves grow on it.' },
      { term: 'seedling', def: 'A young plant that has just grown from a seed. At first, it uses the food in its seed leaves.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'inside', fig: seed({ static: true, mark: 'leaf' }), ask: 'What do the seed leaves inside a green bean hold?', options: ['Food for the young plant', 'Water for the new roots', 'Nothing, they are empty'], answer: 0,
        why: 'The seed leaves hold food. The young plant uses it to grow, until its own leaves can make food.' },
      { type: 'widget', lesson: 'inside', ask: 'Here is a green bean, opened. Tap its seed coat.', widget: { type: 'sed-seed', find: 'coat' },
        why: 'The seed coat is the green skin. It keeps the inside of the seed safe.' },
      { type: 'choice', lesson: 'needs', ask: 'When a green bean germinates, what comes out first?', options: ['The root', 'The shoot', 'The leaves'], answer: 0, cols: true,
        why: 'The root comes out first and grows down. Then the shoot comes out and grows up.' },
      { type: 'sort', lesson: 'needs', ask: 'Does a seed need it to germinate?', bins: NEEDS, items: NEEDS_ITEMS,
        why: 'A seed needs water, air and warmth to germinate. It does not need light or soil: green beans germinate on wet cotton wool in the dark.' },
      { type: 'choice', lesson: 'fair', fig: pic('sed-unfair', UNFAIR_ALT), text: 'Bean A is on wet cotton wool by a window. Bean B is on dry cotton wool in a fridge.',
        ask: 'Why is this not a fair test of water?', options: ['The water and the place both change', 'Only one thing changes: the water', 'Nothing changes, so we learn nothing'], answer: 0,
        why: 'The water and the place both change. If bean B does not germinate, we cannot tell if it was because it was dry or because it was cold.' },
      { type: 'choice', lesson: 'fair', fig: pic('sed-air', AIR_ALT), text: 'Bean A is on wet cotton wool. Bean B is under water that was boiled to take out the air, with oil on top to keep air out.',
        ask: 'Only bean A germinated. What does this show?', options: ['A seed needs air to germinate', 'A seed needs light to germinate', 'A seed needs soil to germinate'], answer: 0,
        why: 'Bean B had water and warmth, but no air, and it did not germinate. So a seed needs air to germinate.' },
      { type: 'choice', lesson: 'seedling', ask: 'A bean seedling has used up the food in its seed leaves. How does it get food now?', options: ['Its green leaves make food', 'Its roots take food from the soil', 'Its seed coat gives it food'], answer: 0,
        why: 'Once the food in the seed leaves is used up, the seedling’s green leaves make its food, using light. A plant does not get its food from the soil.' },
      { type: 'number', lesson: 'seedling', fig: SITI_TABLE, text: 'Siti measured the shoot of her bean seedling and wrote it in a table.',
        ask: 'How many centimetres did it grow from Day 3 to Day 5?', answer: 5, unit: 'cm',
        why: 'It was 3 cm on Day 3 and 8 cm on Day 5. 8 − 3 = 5, so it grew 5 cm.' },
    ],
    explain: [
      { q: 'Siti says a seed needs soil and light to germinate. Is she right? Tell me why.',
        points: ['No, she is not right.', 'A seed needs water, air and warmth to germinate.', 'Green beans germinate on wet cotton wool, with no soil.', 'They germinate in a dark cupboard too, so light is not needed to germinate.'],
        model: 'Siti is not right. A seed needs water, air and warmth to germinate. Green beans germinate on wet cotton wool with no soil, and they germinate in a dark cupboard too. A seedling needs light later, once it has used up the food in its seed leaves.' },
      { q: 'Ben’s bean seedling grew in a dark cupboard. It grew tall, thin and pale, and then it died. Why did it die? Tell me why.',
        points: ['At first, the seedling used the food in its seed leaves.', 'When that food ran out, it had to make its own food in its leaves.', 'Leaves need light to make food. The cupboard was dark, so it had no food.'],
        model: 'At first, the seedling used the food in its seed leaves, so it could germinate and grow in the dark. When that food ran out, it had to make its own food in its leaves, using light. The cupboard was dark, so it could not make food, and it died.' },
    ],
    simulate: [
      { title: 'Grow a green bean', intro: 'Choose wet or dry cotton wool, and a place for the jar. Then tap Next day and watch.',
        widget: { type: 'sed-grow' },
        prompts: ['What comes out of the bean first?', 'Try every place with dry cotton wool. Does the bean ever germinate?', 'Does the bean in the dark cupboard germinate? What does it look like on Day 6?', 'Which way does the seedling by the window lean?'] },
      { title: 'Plan a fair test', intro: 'Set up two beans. Change only one thing, then tap Next day to see what happens.',
        widget: { type: 'sed-grow', pair: true },
        prompts: ['Find out if a seed needs water.', 'Find out if a seed needs light.', 'Find out if a seed needs warmth. Which two places are both dark?'] },
      { title: 'Seed sense', intro: 'Read about each seed or seedling. Choose what is true.',
        screens: [
          { type: 'choice', text: 'Ravi finds an old packet of seeds in a drawer.', ask: 'Why have the seeds not germinated in the packet?', options: ['They have no water', 'The drawer is dark', 'There is no soil'], answer: 0,
            hint: 'Which of the things a seed needs is missing in a dry packet?', why: 'Seeds in a dry packet have no water, so they cannot germinate. Planted and watered, they can.' },
          { type: 'choice', text: 'Mei puts green beans on wet cotton wool in the fridge.', ask: 'What will she see after 5 days?', options: ['No roots, because it is too cold', 'Roots and shoots, because they are wet', 'Pale shoots, because it is dark'], answer: 0,
            hint: 'Is the fridge warm?', why: 'A seed needs warmth to germinate. In the cold fridge, the beans do not germinate, even though they are wet.' },
          { type: 'choice', text: 'Siti’s bean has a root, but no shoot yet.', ask: 'What will grow next?', options: ['A shoot', 'A flower', 'More seed coat'], answer: 0, cols: true,
            hint: 'What came out after the root, in Ali’s jar?', why: 'The root comes out first. Next, the shoot comes out and grows up.' },
          { type: 'choice', text: 'Ben’s seedling has used up the food in its seed leaves.', ask: 'How does it get food now?', options: ['Its green leaves make food, using light', 'Its roots take food from the soil', 'It does not need food any more'], answer: 0,
            hint: 'Which part makes food for a plant, and what does it need?', why: 'Its green leaves make food, using light. A plant does not get its food from the soil.' },
          { type: 'choice', text: 'Ali’s seedlings grow on a windowsill.', ask: 'Which way will they lean?', options: ['Towards the window', 'Away from the window', 'Straight down'], answer: 0,
            hint: 'Where does the light come from?', why: 'Seedlings grow towards the light, so they lean towards the window.' },
          { type: 'choice', text: 'Mei’s bean plant has flowers, and then pods.', ask: 'What is inside the pods?', options: ['Seeds that can grow into new plants', 'Tiny seedlings with leaves', 'Soil and water for the plant'], answer: 0,
            hint: 'What comes after the adult plant in the cycle?', why: 'The pods hold seeds. Each seed can grow into a new bean plant, and the cycle starts again.' },
        ] },
    ],
  });
})();
