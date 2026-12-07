/* NasLearn · Maths · Making figures (Primary 2, geometry)
   Putting shapes together to make a figure, turning a shape so that it fits;
   finding the shapes that make up a figure and counting each kind (one kind at
   a time, marking each one, looking inside big shapes for small ones); saying
   which shapes, and how many of each, are needed to make a figure; copying a
   figure on a dot grid or a square grid by counting the jumps from dot to dot.
   m-shape names the shapes, the semicircle and the quarter circle, and shows two
   semicircles making a circle; this topic does not repeat it.
   Topic widgets, registered here (prefix figm):
     figm-pic    a picture: a figure made of shapes (with empty spaces, or with
                 shapes picked out and numbered), shapes or figures in a row with
                 arrows and letters, or dot grids and square grids with lines.
     figm-build  a tray of shapes and an outline: tap a shape, then a space, to put
                 it in; tap it on the board to turn it. Marks itself; free in Play,
                 with several outlines to fill.
     figm-count  a figure: tap every shape of one kind; each is numbered as it is
                 marked, so none is counted twice.
     figm-grid   copy a figure on a dot grid or a square grid: tap a dot, then the
                 dot at the next corner. Free drawing in Play.
   Colours come only from the theme tokens. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const norm = (a, m) => ((a % m) + m) % m;
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
  const motion = () => !S.reducedMotion();

  S.css('m-figures', `
.figm{display:grid;gap:10px;justify-items:center;width:100%}
.figm svg{display:block;overflow:visible;height:auto}
.figm-f{fill:color-mix(in srgb,var(--subj) 13%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.figm-f.c0{fill:color-mix(in srgb,var(--subj) 34%,var(--paper))}
.figm-f.c1{fill:color-mix(in srgb,var(--kin) 44%,var(--paper))}
.figm-f.c2{fill:color-mix(in srgb,var(--malay) 36%,var(--paper))}
.figm-f.c3{fill:color-mix(in srgb,var(--ok) 36%,var(--paper))}
.figm-f.c4{fill:color-mix(in srgb,var(--shu) 32%,var(--paper))}
.figm-f.c5{fill:color-mix(in srgb,var(--english) 30%,var(--paper))}
.figm-f.figm-on{fill:color-mix(in srgb,var(--subj) 48%,var(--paper));stroke:var(--subj);stroke-width:3}
.figm-hole{fill:var(--bg2);stroke:var(--ink3);stroke-width:2;stroke-dasharray:6 5;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.figm-edge{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:6 5;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.figm-board{width:100%;max-width:320px;max-height:240px}
.figm-slot,.figm-cp{cursor:pointer;outline:none}
.figm-slot.fit .figm-edge{display:none}
.figm-slot:focus-visible .figm-hole,.figm-slot:focus-visible .figm-edge{stroke:var(--subj);stroke-width:3.5;stroke-dasharray:none}
.figm-slot.right .figm-f{stroke:var(--ok);stroke-width:3}
.figm-slot.wrong .figm-f,.figm-slot.wrong .figm-hole{stroke:var(--shu);stroke-width:3}
.figm-slot.wrong .figm-edge{display:inline;stroke:var(--shu)}
.figm-new{animation:figmIn .25s ease-out both}
@keyframes figmIn{from{opacity:.15}}
.figm-tray{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;width:100%;padding-top:10px;border-top:1.5px solid var(--line)}
.figm-tlab{width:100%;text-align:center;font:700 15px var(--text);color:var(--ink2)}
.figm-pc{appearance:none;display:grid;justify-items:center;align-content:start;gap:3px;width:72px;min-height:80px;padding:7px 2px 6px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);cursor:pointer;font:700 13px/1.15 var(--text);color:var(--ink);touch-action:manipulation;transition:transform .1s}
.figm-pc svg{width:50px;height:42px}
.figm-pc:active{transform:scale(.95)}
.figm-pc[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 2px var(--subj)}
.figm-pc:focus-visible{outline:3px solid var(--subj);outline-offset:2px}
.figm-pc:disabled{opacity:.4;pointer-events:none}
.figm-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.figm-acts:not(:has(button:not([hidden]))){display:none}
.figm-acts .btn{min-height:46px}
.figm-count .figm-board{cursor:pointer}
.figm-cp:hover .figm-f{stroke:var(--ink)}
.figm-cp:focus-visible .figm-f{stroke:var(--subj);stroke-width:3.5}
.figm-cp.on .figm-f{fill:color-mix(in srgb,var(--subj) 48%,var(--paper));stroke:var(--subj);stroke-width:3}
.figm-cp.right .figm-f{fill:color-mix(in srgb,var(--ok) 38%,var(--paper));stroke:var(--ok)}
.figm-cp.wrong .figm-f{fill:color-mix(in srgb,var(--shu) 24%,var(--paper));stroke:var(--shu);stroke-width:3}
.figm-nb{fill:var(--paper);stroke:var(--subj);stroke-width:1.6;vector-effect:non-scaling-stroke}
.figm-nt{font:700 14px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.figm-nums{pointer-events:none}
.figm-count .figm-board{max-width:330px;max-height:300px}
.figm.lock .figm-cp,.figm.lock .figm-slot,.figm.lock .figm-gh{cursor:default}
.figm-gdot{fill:var(--ink3)}
.figm-gl{stroke:var(--line2);stroke-width:1.3;vector-effect:non-scaling-stroke}
.figm-ml{fill:none;stroke:var(--ink);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.figm-seg{stroke:var(--subj);stroke-width:5;stroke-linecap:round}
.figm-seg.wrong{stroke:var(--shu)}
.figm-seg.right{stroke:var(--ok)}
.figm-pen{fill:none;stroke:var(--subj);stroke-width:3}
.figm-start{fill:var(--kin)}
.figm-gh{fill:transparent;cursor:pointer;outline:none}
.figm-gh:focus-visible{stroke:var(--subj);stroke-width:2.5}
.figm-lab{font:700 17px var(--text);fill:var(--shu);text-anchor:middle;dominant-baseline:central}
.figm-jn{font:700 14px var(--text);fill:var(--shu);text-anchor:middle}
.figm-pair{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:10px 22px;width:100%}
.figm-m{flex:0 1 auto;display:grid;justify-items:center;gap:4px}
.figm-c{flex:1 1 280px;max-width:320px;display:grid;justify-items:center;gap:4px}
.figm-copy{width:100%}
.figm-cap{font:700 15px var(--text);color:var(--ink2);text-align:center}
.figm-row{display:flex;justify-content:center;align-items:flex-end;gap:10px;width:100%}
.figm-it{flex:1 1 0;display:grid;justify-items:center;gap:4px;max-width:150px}
.figm-it svg{width:100%}
.figm-it b{font:700 20px/1 var(--text)}
.figm-it span{font-size:15px;color:var(--ink2);text-align:center;line-height:1.25}
.figm-arw{flex:0 0 24px;align-self:center}
.figm-arw path{fill:none;stroke:var(--ink3);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.figm-one{width:100%}
.figm-grids{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 20px;width:100%}
.figm-g{display:grid;justify-items:center;gap:4px}
`);

  /* ---------- shapes ----------
     Each shape is drawn in a box w by h, centred on its x and y, then turned about that centre
     (rot in degrees, clockwise). At rot 0: a triangle (tri) points up; a half square triangle (tri2)
     has its square corner at the bottom left; a semicircle (semi) has its flat side at the bottom
     (box 2r by r); a quarter circle (quarter) has its corner at the bottom left (box r by r). */
  const NAME = { square: 'square', rect: 'rectangle', tri: 'triangle', tri2: 'triangle', semi: 'semicircle', quarter: 'quarter circle', circle: 'circle' };
  const PL = { square: 'squares', rect: 'rectangles', tri: 'triangles', tri2: 'triangles', semi: 'semicircles', quarter: 'quarter circles', circle: 'circles' };
  const HAS = { square: 'has 4 straight sides, all the same length', rect: 'has 2 long sides and 2 short sides', tri: 'has 3 straight sides', tri2: 'has 3 straight sides', semi: 'has 1 straight side and 1 curved side', quarter: 'has 2 straight sides and 1 curved side', circle: 'is round, with no straight sides' };
  const TINT = { square: 'c0', rect: 'c1', tri: 'c4', tri2: 'c4', semi: 'c2', quarter: 'c3', circle: 'c5' };
  const DEF = { square: [60, 60], rect: [84, 44], tri: [72, 60], tri2: [60, 60], semi: [84, 42], quarter: [60, 60], circle: [64, 64] };
  const TW = { square: [44, 44], rect: [62, 32], tri: [54, 44], tri2: [44, 44], semi: [62, 31], quarter: [44, 44], circle: [46, 46] };
  const SYM = { square: 90, rect: 180, circle: 360, tri: 360, tri2: 360, semi: 360, quarter: 360 };
  const STEP = { square: 45 };
  const group = (k) => (k === 'tri2' ? 'tri' : k);
  const aName = (k) => `a ${NAME[k]}`;
  const fitTurn = (k, a, b) => k === 'circle' || norm(a - b, SYM[k]) === 0;

  const rectD = (a, b) => `M${f1(-a)} ${f1(-b)}H${f1(a)}V${f1(b)}H${f1(-a)}Z`;
  function shapeD(k, w, h) {
    if (k === 'square') { const a = Math.min(w, h) / 2; return rectD(a, a); }
    if (k === 'rect') return rectD(w / 2, (w === h ? h * 0.55 : h) / 2);
    if (k === 'circle') { const r = Math.min(w, h) / 2; return `M${f1(-r)} 0A${f1(r)} ${f1(r)} 0 1 1 ${f1(r)} 0A${f1(r)} ${f1(r)} 0 1 1 ${f1(-r)} 0Z`; }
    if (k === 'tri') { const a = w / 2, b = h / 2; return `M${f1(-a)} ${f1(b)}L${f1(a)} ${f1(b)}L0 ${f1(-b)}Z`; }
    if (k === 'tri2') { const a = w / 2, b = h / 2; return `M${f1(-a)} ${f1(b)}L${f1(-a)} ${f1(-b)}L${f1(a)} ${f1(b)}Z`; }
    if (k === 'semi') { const r = Math.min(w / 2, h), b = r / 2; return `M${f1(-r)} ${f1(b)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(r)} ${f1(b)}Z`; }
    if (k === 'quarter') { const r = Math.min(w, h), a = r / 2; return `M${f1(-a)} ${f1(a)}L${f1(-a)} ${f1(-a)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(a)} ${f1(a)}Z`; }
    return '';
  }
  const tf = (p, rot) => { const r = rot == null ? p.rot || 0 : rot; return `translate(${f1(p.x || 0)} ${f1(p.y || 0)})${r ? ` rotate(${r})` : ''}`; };
  const partSVG = (p, cls, rot, k) => `<path class="${cls}" transform="${tf(p, rot)}" d="${shapeD(k || p.k, p.w, p.h)}"/>`;
  const fillCls = (k, tint) => `figm-f${tint ? ` ${TINT[k]}` : ''}`;
  /** The width and height of a part's box once it is turned. */
  function bbox(p) { const t = ((p.rot || 0) * Math.PI) / 180, c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)); return [p.w * c + p.h * s, p.w * s + p.h * c]; }
  const numSVG = (p, n) => `<g transform="translate(${f1(p.nx == null ? p.x : p.nx)} ${f1(p.ny == null ? p.y : p.ny)})"><circle class="figm-nb" r="11"/><text class="figm-nt">${n}</text></g>`;

  /** How a shape looks after a turn, in words. */
  function looks(k, rot) {
    const r = norm(rot, 360);
    if (k === 'circle') return 'It looks just the same.';
    if (k === 'square') return r % 90 === 0 ? 'It sits on a side.' : 'It stands on a corner.';
    if (k === 'rect') return r % 180 === 0 ? 'It lies down.' : 'It stands up.';
    const T = {
      tri: { 0: 'It points up.', 90: 'It points to the right.', 180: 'It points down.', 270: 'It points to the left.' },
      tri2: { 0: 'Its square corner is at the bottom left.', 90: 'Its square corner is at the top left.', 180: 'Its square corner is at the top right.', 270: 'Its square corner is at the bottom right.' },
      semi: { 0: 'Its flat side is at the bottom.', 90: 'Its flat side is on the left.', 180: 'Its flat side is at the top.', 270: 'Its flat side is on the right.' },
      quarter: { 0: 'Its corner is at the bottom left.', 90: 'Its corner is at the top left.', 180: 'Its corner is at the top right.', 270: 'Its corner is at the bottom right.' },
    };
    return (T[k] && T[k][r]) || '';
  }

  /** Enter on a button or a tappable part acts on it, not on the lesson's Check button; Space and Enter tap a part. */
  const keys = (w) => w.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    const b = ev.target.closest && ev.target.closest('button,[data-tap]');
    if (!b || !w.contains(b)) return;
    if (ev.key === 'Enter') ev.stopPropagation();
    if (b.tagName !== 'BUTTON') { ev.preventDefault(); ev.stopPropagation(); b.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  /* ---------- the figures ----------
     view [w, h]; parts [{ k, x, y, w, h, rot, at (where its space is, for building), nm (its name, for counting) }];
     say (the figure, in words); done (said when it is built). */
  const FIGS = {
    house: { view: [200, 170], say: 'a house', done: 'The house is finished: a square with a triangle on top.',
      parts: [{ k: 'square', x: 100, y: 120, w: 80, h: 80, at: 'at the bottom' }, { k: 'tri', x: 100, y: 52.5, w: 110, h: 55, at: 'at the top' }] },
    boat: { view: [220, 172], say: 'a boat', done: 'The boat is finished: a semicircle and a triangle.',
      parts: [{ k: 'semi', x: 110, y: 130, w: 140, h: 70, rot: 180, at: 'at the bottom' }, { k: 'tri2', x: 140, y: 55, w: 60, h: 80, at: 'at the top' }] },
    mushroom: { view: [220, 180], say: 'a mushroom', done: 'The mushroom is finished: a semicircle on a rectangle.',
      parts: [{ k: 'semi', x: 110, y: 65, w: 140, h: 70, at: 'at the top' }, { k: 'rect', x: 110, y: 135, w: 70, h: 40, rot: 90, at: 'at the bottom' }] },
    door: { view: [160, 172], say: 'a door', done: 'The door is finished: a semicircle on a rectangle.',
      parts: [{ k: 'rect', x: 80, y: 116, w: 90, h: 80, rot: 90, at: 'at the bottom' }, { k: 'semi', x: 80, y: 51, w: 80, h: 40, at: 'at the top' }] },
    cupcake: { view: [180, 172], say: 'a cupcake', done: 'The cupcake is finished: a semicircle on a square.',
      parts: [{ k: 'semi', x: 90, y: 62, w: 120, h: 60, at: 'at the top' }, { k: 'square', x: 90, y: 130, w: 76, h: 76, at: 'at the bottom' }] },
    pencil: { view: [210, 120], say: 'a pencil', done: 'The pencil is finished: a rectangle and a triangle.',
      parts: [{ k: 'rect', x: 85, y: 60, w: 130, h: 44, at: 'on the left' }, { k: 'tri', x: 170, y: 60, w: 44, h: 40, rot: 90, at: 'on the right' }] },
    sailboat: { view: [220, 172], say: 'a boat with a curved sail', done: 'The boat is finished: a rectangle and a quarter circle.',
      parts: [{ k: 'rect', x: 110, y: 140, w: 150, h: 40, at: 'at the bottom' }, { k: 'quarter', x: 125, y: 75, w: 90, h: 90, at: 'at the top' }] },
    fish: { view: [210, 160], say: 'a fish', done: 'The fish is finished: a square standing on a corner, and a triangle.',
      parts: [{ k: 'square', x: 85, y: 80, w: 70, h: 70, rot: 45, at: 'on the left' }, { k: 'tri', x: 157.5, y: 80, w: 60, h: 46, rot: 270, at: 'on the right' }] },
    robot: { view: [320, 288], say: 'a robot',
      parts: [
        { k: 'square', x: 160, y: 90, w: 120, h: 120, nm: 'the head', nx: 114, ny: 43 },
        { k: 'rect', x: 160, y: 195, w: 150, h: 90, nm: 'the body', nx: 102, ny: 167 },
        { k: 'rect', x: 60, y: 180, w: 50, h: 26, nm: 'the arm on the left' },
        { k: 'rect', x: 260, y: 180, w: 50, h: 26, nm: 'the arm on the right' },
        { k: 'rect', x: 130, y: 262, w: 30, h: 44, nm: 'the leg on the left' },
        { k: 'rect', x: 190, y: 262, w: 30, h: 44, nm: 'the leg on the right' },
        { k: 'tri', x: 160, y: 15, w: 50, h: 30, nm: 'the hat', ny: 20 },
        { k: 'circle', x: 134, y: 74, w: 44, h: 44, nm: 'the eye on the left' },
        { k: 'circle', x: 186, y: 74, w: 44, h: 44, nm: 'the eye on the right' },
        { k: 'rect', x: 160, y: 127, w: 72, h: 32, nm: 'the mouth' },
        { k: 'square', x: 160, y: 195, w: 46, h: 46, nm: 'the button on the body' },
      ] },
    turtle: { view: [310, 210], say: 'a turtle',
      parts: [
        { k: 'semi', x: 150, y: 125, w: 180, h: 90, nm: 'the shell' },
        { k: 'semi', x: 268, y: 157, w: 52, h: 26, nm: 'the head' },
        { k: 'quarter', x: 96, y: 186, w: 32, h: 32, rot: 90, nm: 'the back leg' },
        { k: 'quarter', x: 204, y: 186, w: 32, h: 32, rot: 180, nm: 'the front leg' },
        { k: 'tri2', x: 47, y: 160, w: 20, h: 26, rot: 270, nm: 'the tail', nx: 52, ny: 164 },
      ] },
    castle: { view: [320, 232], say: 'a castle',
      parts: [
        { k: 'rect', x: 160, y: 170, w: 160, h: 100, nm: 'the wall', ny: 140 },
        { k: 'rect', x: 50, y: 150, w: 60, h: 140, nm: 'the tower on the left', ny: 185 },
        { k: 'rect', x: 270, y: 150, w: 60, h: 140, nm: 'the tower on the right', ny: 185 },
        { k: 'tri', x: 50, y: 52, w: 76, h: 56, nm: 'the roof on the left', ny: 62 },
        { k: 'tri', x: 270, y: 52, w: 76, h: 56, nm: 'the roof on the right', ny: 62 },
        { k: 'semi', x: 160, y: 204, w: 64, h: 32, nm: 'the door', ny: 208 },
        { k: 'square', x: 50, y: 117, w: 44, h: 44, nm: 'the window in the tower on the left' },
        { k: 'square', x: 270, y: 117, w: 44, h: 44, nm: 'the window in the tower on the right' },
        { k: 'square', x: 117, y: 152, w: 44, h: 44, nm: 'the window on the left of the door' },
        { k: 'square', x: 203, y: 152, w: 44, h: 44, nm: 'the window on the right of the door' },
      ] },
    train: { view: [320, 172], say: 'a train',
      parts: [
        { k: 'rect', x: 75, y: 110, w: 110, h: 60, nm: 'the engine', nx: 50 },
        { k: 'square', x: 105, y: 55, w: 50, h: 50, nm: 'the driver’s cabin' },
        { k: 'rect', x: 40, y: 63, w: 20, h: 34, nm: 'the chimney' },
        { k: 'rect', x: 228, y: 105, w: 150, h: 70, nm: 'the carriage' },
        { k: 'square', x: 193, y: 101, w: 44, h: 44, nm: 'the window on the left' },
        { k: 'square', x: 263, y: 101, w: 44, h: 44, nm: 'the window on the right' },
        { k: 'circle', x: 48, y: 150, w: 40, h: 40, nm: 'the first wheel' },
        { k: 'circle', x: 102, y: 150, w: 40, h: 40, nm: 'the second wheel' },
        { k: 'circle', x: 190, y: 150, w: 40, h: 40, nm: 'the third wheel' },
        { k: 'circle', x: 266, y: 150, w: 40, h: 40, nm: 'the fourth wheel' },
      ] },
    rocket: { view: [200, 180], say: 'a rocket',
      parts: [
        { k: 'rect', x: 100, y: 110, w: 50, h: 110, nm: 'the body', ny: 140 },
        { k: 'tri', x: 100, y: 35, w: 50, h: 40, nm: 'the tip', ny: 41 },
        { k: 'tri2', x: 60, y: 145, w: 40, h: 30, rot: 270, nm: 'the fin on the left', nx: 66, ny: 152 },
        { k: 'tri2', x: 140, y: 145, w: 30, h: 40, nm: 'the fin on the right', nx: 134, ny: 152 },
        { k: 'circle', x: 100, y: 95, w: 32, h: 32, nm: 'the window' },
      ] },
    star: { view: [200, 200], say: 'a star',
      parts: [
        { k: 'square', x: 100, y: 100, w: 60, h: 60, nm: 'the middle' },
        { k: 'tri', x: 100, y: 50, w: 60, h: 40, nm: 'the top point', ny: 56 },
        { k: 'tri', x: 150, y: 100, w: 60, h: 40, rot: 90, nm: 'the point on the right', nx: 144 },
        { k: 'tri', x: 100, y: 150, w: 60, h: 40, rot: 180, nm: 'the bottom point', ny: 144 },
        { k: 'tri', x: 50, y: 100, w: 60, h: 40, rot: 270, nm: 'the point on the left', nx: 56 },
      ] },
    car: { view: [220, 165], say: 'a car',
      parts: [
        { k: 'rect', x: 110, y: 110, w: 170, h: 50, nm: 'the body' },
        { k: 'semi', x: 110, y: 60, w: 100, h: 50, nm: 'the top' },
        { k: 'circle', x: 62, y: 136, w: 40, h: 40, nm: 'the wheel on the left' },
        { k: 'circle', x: 158, y: 136, w: 40, h: 40, nm: 'the wheel on the right' },
      ] },
    lamp: { view: [200, 172], say: 'a lamp',
      parts: [{ k: 'semi', x: 100, y: 45, w: 110, h: 55 }, { k: 'rect', x: 100, y: 107, w: 16, h: 70 }, { k: 'rect', x: 100, y: 151, w: 84, h: 18 }] },
    tree: { view: [180, 160], say: 'a tree', done: 'The tree is finished: a triangle on a rectangle.',
      parts: [{ k: 'tri', x: 90, y: 70, w: 120, h: 100, at: 'at the top' }, { k: 'rect', x: 90, y: 135, w: 44, h: 30, at: 'at the bottom' }] },
    flag: { view: [150, 176], say: 'a flag',
      parts: [{ k: 'rect', x: 40, y: 96, w: 12, h: 150 }, { k: 'tri', x: 78, y: 48, w: 50, h: 64, rot: 90 }] },
    sweet: { view: [200, 140], say: 'a sweet',
      parts: [{ k: 'square', x: 100, y: 70, w: 64, h: 64, rot: 45 }, { k: 'tri', x: 34.7, y: 70, w: 50, h: 40, rot: 90 }, { k: 'tri', x: 165.3, y: 70, w: 50, h: 40, rot: 270 }] },
    fan: { view: [200, 172], say: 'a fan',
      parts: [{ k: 'quarter', x: 100, y: 60, w: 90, h: 90, rot: 315 }, { k: 'rect', x: 100, y: 145, w: 16, h: 44 }] },
    kite: { view: [180, 180], say: 'a kite', done: 'The kite is finished: a square standing on a corner, and a triangle.',
      parts: [{ k: 'square', x: 90, y: 70, w: 76, h: 76, rot: 45, at: 'at the top' }, { k: 'tri', x: 90, y: 146.7, w: 40, h: 46, at: 'at the bottom' }] },
  };

  /* ---------- figm-pic: a picture (figure) ----------
     cfg: fig (a name in FIGS), tint (false: every shape the same colour), holes [indices drawn as empty spaces],
          mark [indices picked out and numbered], hl [indices picked out], mx (largest width in px);
          or row [{ fig, lab, name } | { k, rot, w, h, hole, lab, name } | 'arrow'];
          or grids [{ kind 'dot'|'square', cols, rows, lines [[[x, y], ...]], labs [[x, y, 'A', dx, dy]],
          jumps [[x1, y1, x2, y2]] (numbers over each jump), cap }]; alt. */
  function figSVG(F, o) {
    const opt = o || {}, tint = opt.tint !== false, holes = opt.holes || [], mark = opt.mark || [], hl = opt.hl || [];
    const [vw, vh] = F.view;
    let s = F.parts.map((p, i) => (holes.includes(i) ? partSVG(p, 'figm-hole')
      : partSVG(p, mark.includes(i) || hl.includes(i) ? 'figm-f figm-on' : fillCls(p.k, tint)))).join('');
    s += mark.map((i, n) => numSVG(F.parts[i], n + 1)).join('');
    return `<svg class="figm-one" viewBox="0 0 ${vw} ${vh}" aria-hidden="true" focusable="false"${opt.mx ? ` style="max-width:${opt.mx}px"` : ''}>${s}</svg>`;
  }
  function shapeCell(it) {
    const [dw, dh] = DEF[it.k];
    const p = { k: it.k, x: 0, y: 0, w: it.w || dw, h: it.h || dh, rot: it.rot || 0 };
    return `<svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">${partSVG(p, it.hole ? 'figm-hole' : fillCls(it.k, it.tint !== false))}</svg>`;
  }
  function gridSVG(g, s, padIn) {
    const pad = padIn || 18, W = (g.cols - 1) * s + pad * 2, H = (g.rows - 1) * s + pad * 2;
    const X = (x) => f1(pad + x * s), Y = (y) => f1(pad + y * s);
    let out = '';
    if (g.kind === 'square') {
      for (let x = 0; x < g.cols; x++) out += `<line class="figm-gl" x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(g.rows - 1)}"/>`;
      for (let y = 0; y < g.rows; y++) out += `<line class="figm-gl" x1="${X(0)}" y1="${Y(y)}" x2="${X(g.cols - 1)}" y2="${Y(y)}"/>`;
    }
    (g.lines || []).forEach((run) => { out += `<path class="figm-ml" d="M${run.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}"/>`; });
    if (g.kind !== 'square') for (let y = 0; y < g.rows; y++) for (let x = 0; x < g.cols; x++) out += `<circle class="figm-gdot" cx="${X(x)}" cy="${Y(y)}" r="${s > 30 ? 3.6 : 2.8}"/>`;
    (g.jumps || []).forEach(([x1, y1, x2, y2]) => {
      const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; out += `<text class="figm-jn" x="${f1(pad + (x1 + (x2 - x1) * t) * s)}" y="${f1(pad + (y1 + (y2 - y1) * t) * s - 9)}">${k + 1}</text>`; }
    });
    (g.labs || []).forEach(([x, y, t, dx, dy]) => { out += `<text class="figm-lab" x="${f1(pad + x * s + (dx || 0))}" y="${f1(pad + y * s + (dy || 0))}">${esc(t)}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;max-width:100%" aria-hidden="true" focusable="false">${out}</svg>`;
  }
  S.widget('figm-pic', (host, cfg) => {
    let html;
    if (cfg.grids) {
      /* As big as fits side by side in 300 px, and no bigger than 40 px from dot to dot. */
      const n = cfg.grids.length, room = (300 - 20 * (n - 1)) / n;
      html = `<div class="figm-grids">${cfg.grids.map((g) => `<div class="figm-g">${g.cap ? `<div class="figm-cap">${g.cap}</div>` : ''}${gridSVG(g, Math.min(40, Math.floor((room - 36) / (g.cols - 1))))}</div>`).join('')}</div>`;
    } else if (cfg.row) {
      html = `<div class="figm-row">${cfg.row.map((it) => (it === 'arrow'
        ? '<div class="figm-arw"><svg viewBox="-16 -50 32 100" aria-hidden="true" focusable="false"><path d="M-12 0H11M3 -8L12 0L3 8"/></svg></div>'
        : `<div class="figm-it">${it.fig ? figSVG(FIGS[it.fig], it) : shapeCell(it)}${it.lab ? `<b>${esc(it.lab)}</b>` : ''}${it.name ? `<span>${it.name}</span>` : ''}</div>`)).join('')}</div>`;
    } else {
      const F = cfg.fig ? FIGS[cfg.fig] : { view: cfg.view, parts: cfg.parts };
      html = figSVG(F, Object.assign({ mx: 280 }, cfg));
    }
    const w = el('div', 'figm figm-pic');
    w.innerHTML = `<div role="img" aria-label="${esc(cfg.alt || 'A picture of shapes')}" style="width:100%;display:grid;justify-items:center">${html}</div>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- figm-build: fill an outline with shapes from a tray ----------
     cfg: fig (a name in FIGS), tray [kinds: square, rect, tri, tri2, semi, quarter, circle];
          figs [names] (Play: "Another figure" goes on to the next outline).
     She taps a shape in the tray, then a space in the outline: the shape goes in as the tray shows it.
     Tapping a shape on the board turns it: a square an eighth of a turn (so it can stand on a corner),
     every other shape a quarter turn. A new shape tapped onto a full space takes the old one's place.
     The line says what happened and whether the shape fits. Marked right when every space holds the
     right shape, turned to fit. Free in Play (ctx.free): nothing is marked. */
  const TRAY = ['square', 'rect', 'tri', 'semi', 'quarter', 'circle'];
  S.widget('figm-build', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const marked = !free;
    const names = free && cfg.figs ? cfg.figs : [cfg.fig];
    let fi = 0, F = null, placed = [], marks = [], sel = null, locked = false, said = '', slots = [];
    const w = el('div', 'figm figm-build');
    w.innerHTML = `<svg class="figm-board" role="group"></svg>
      <div class="nw-note" aria-live="polite"></div>
      <div class="figm-acts"><button type="button" class="btn small" data-next hidden>Another figure</button><button type="button" class="btn small quiet" data-clear hidden>Start again</button></div>
      <div class="figm-tray" role="group" aria-label="The tray of shapes"></div>`;
    host.appendChild(w);
    const board = w.querySelector('.figm-board'), note = w.querySelector('.nw-note'), tray = w.querySelector('.figm-tray');
    const bNext = w.querySelector('[data-next]'), bClear = w.querySelector('[data-clear]');
    const tell = (t) => { said = t; note.textContent = t; };
    const kinds = () => {
      const base = cfg.tray && !free ? cfg.tray : TRAY;
      const has2 = F.parts.some((p) => p.k === 'tri2') && !F.parts.some((p) => p.k === 'tri');
      return has2 ? base.map((k) => (k === 'tri' ? 'tri2' : k)) : base;
    };
    const fitOne = (i) => { const p = F.parts[i], q = placed[i]; return !!q && q.k === p.k && fitTurn(p.k, q.rot, p.rot || 0); };
    const allFit = () => F.parts.every((_, i) => fitOne(i));
    const fitWords = (i) => (fitOne(i) ? 'It fits the space.' : 'It does not fit the space.');

    function load(i) {
      fi = i; F = FIGS[names[fi]]; placed = F.parts.map(() => null); marks = []; sel = null;
      const [vw, vh] = F.view;
      board.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
      board.setAttribute('aria-label', `The outline of ${F.say}, with ${F.parts.length} spaces to fill`);
      board.innerHTML = F.parts.map((p, k) => `<g class="figm-slot" data-tap data-i="${k}" tabindex="0" role="button"><path class="figm-hole" transform="${tf(p)}" d="${shapeD(p.k, p.w, p.h)}"/><g class="figm-in"></g><path class="figm-edge" transform="${tf(p)}" d="${shapeD(p.k, p.w, p.h)}"/></g>`).join('');
      slots = [...board.querySelectorAll('.figm-slot')];
      tray.innerHTML = `<div class="figm-tlab">Tap a shape, then tap a space.</div>${kinds().map((k) => `<button type="button" class="figm-pc" data-k="${k}" aria-pressed="false"><svg viewBox="-34 -30 68 60" aria-hidden="true" focusable="false">${partSVG({ k, x: 0, y: 0, w: TW[k][0], h: TW[k][1] }, fillCls(k, true))}</svg><span>${NAME[k]}</span></button>`).join('')}`;
      paint();
    }
    function paint(fresh) {
      slots.forEach((g, i) => {
        const p = F.parts[i], q = placed[i];
        g.querySelector('.figm-in').innerHTML = q ? `<path class="figm-f ${TINT[q.k]}${fresh === i && motion() ? ' figm-new' : ''}" transform="${tf(p, q.rot)}" d="${shapeD(q.k, p.w, p.h)}"/>` : '';
        g.classList.toggle('fit', fitOne(i));
        g.classList.toggle('right', marks[i] === 'right');
        g.classList.toggle('wrong', marks[i] === 'wrong');
        g.setAttribute('aria-label', `The space ${p.at}: ${q ? `${aName(q.k)}. ${looks(q.k, q.rot)}` : 'empty'}`);
      });
      tray.querySelectorAll('[data-k]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.k === sel)); b.disabled = locked; });
      bClear.hidden = !placed.some(Boolean); bClear.disabled = locked;
      bNext.hidden = !(free && names.length > 1); bNext.disabled = locked;
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const t = ev.target.closest('[data-k],[data-i],[data-next],[data-clear]');
      if (!t || !w.contains(t)) return;
      let fresh = -1;
      if (t.hasAttribute('data-k')) {
        const k = t.dataset.k;
        if (sel === k) { sel = null; tell(`You put the ${NAME[k]} back in the tray.`); } else { sel = k; tell(`You picked ${aName(k)}. Now tap a space in the outline.`); }
      } else if (t.hasAttribute('data-i')) {
        const i = +t.dataset.i, p = F.parts[i], q = placed[i];
        if (sel) {
          placed[i] = { k: sel, rot: 0 }; fresh = i;
          tell(`${q ? `You took out the ${NAME[q.k]} and put in ${aName(sel)}` : `You put ${aName(sel)}`} ${p.at}. ${fitWords(i)}`);
          sel = null;
        } else if (q) {
          q.rot = norm(q.rot + (STEP[q.k] || 90), 360);
          tell(`You turned the ${NAME[q.k]}. ${looks(q.k, q.rot)} It is still a ${NAME[q.k]}. ${fitWords(i)}`);
        } else { tell('Tap a shape in the tray first. Then tap this space.'); S.sfx('tap'); return; }
        marks = [];
      } else if (t.hasAttribute('data-next')) {
        load((fi + 1) % names.length); tell(`Here is the outline of ${F.say}.`); S.sfx('tap'); ctx.changed(); return;
      } else if (t.hasAttribute('data-clear')) { placed = F.parts.map(() => null); marks = []; sel = null; tell('The outline is empty again.'); }
      if (allFit()) tell(`${said} ${F.done}`);
      S.sfx('tap'); paint(fresh); ctx.changed();
      if (t.hidden || t.disabled) { const f = tray.querySelector('[data-k]:not(:disabled)'); if (f) f.focus({ preventScroll: true }); }
    });
    keys(w);
    load(0);
    tell(`The outline of ${F.say} has ${F.parts.length} spaces.`);
    return {
      speak: () => `${said} The shapes in the tray: ${andList(kinds().map(aName))}.`,
      ready: () => !marked || placed.every(Boolean),
      check() {
        if (!marked) return { ok: true };
        const bad = F.parts.map((_, i) => i).filter((i) => !fitOne(i));
        marks = F.parts.map((_, i) => (bad.includes(i) ? 'wrong' : 'right'));
        paint();
        if (!bad.length) return { ok: true };
        const i = bad[0], p = F.parts[i], q = placed[i];
        if (!q) return { ok: false, msg: `The space ${p.at} is still empty.` };
        if (q.k !== p.k) return { ok: false, msg: `The space ${p.at} ${HAS[p.k]}. ${cap(aName(q.k))} ${HAS[q.k]}.` };
        return { ok: false, msg: `The ${NAME[q.k]} ${p.at} is the right shape. Tap it to turn it until it fits.` };
      },
      retry() { marks = []; paint(); tell('Change the shape that is marked, then check again.'); },
      reveal() { if (!marked) return; placed = F.parts.map((p) => ({ k: p.k, rot: p.rot || 0 })); sel = null; marks = F.parts.map(() => 'right'); paint(); tell(F.done); },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- figm-count: tap every shape of one kind ----------
     cfg: fig (a name in FIGS), want (a kind, or a list of kinds), name, plural, notes { kind: 'message' }
          (said when a shape of that kind is marked but is not wanted), tail (the end of the message when
          some are still to find; default 'Look at every part, big and small.').
     Each shape she marks gets a number, 1, 2, 3, in the order she marks it, so none is counted twice.
     The line names the part she tapped, never its kind. Marked right when exactly those shapes are marked. */
  S.widget('figm-count', (host, cfg, ctx) => {
    const F = FIGS[cfg.fig];
    const k0 = [].concat(cfg.want)[0];
    const wantK = [].concat(cfg.want).map(group);
    const want = new Set(F.parts.map((p, i) => (wantK.includes(group(p.k)) ? i : -1)).filter((i) => i >= 0));
    const marked = !(ctx.free || cfg.free);
    const name = cfg.name || NAME[k0], plural = cfg.plural || PL[k0];
    let order = [], marks = {}, locked = false;
    const START = 'Tap a shape to mark it and count it. Tap it again to take the mark off.';
    const [vw, vh] = F.view;
    const w = el('div', 'figm figm-count');
    w.innerHTML = `<svg class="figm-board" viewBox="0 0 ${vw} ${vh}" role="group" aria-label="${esc(`A figure of ${F.say}, made of ${F.parts.length} shapes`)}">${F.parts.map((p, i) => `<g class="figm-cp" data-tap data-i="${i}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(cap(p.nm || `shape ${i + 1}`))}">${partSVG(p, 'figm-f')}</g>`).join('')}<g class="figm-nums"></g></svg>
      <div class="nw-note" aria-live="polite">${START}</div>`;
    host.appendChild(w);
    const board = w.querySelector('.figm-board'), nums = w.querySelector('.figm-nums'), note = w.querySelector('.nw-note'), gs = [...w.querySelectorAll('.figm-cp')];
    const paths = gs.map((g) => g.querySelector('path'));
    /** Which shape a tap is for: the topmost shape under the finger; if the tap is on no shape, the nearest
        shape whose box, made at least 46 units wide and tall, holds the tap. So a small eye can be tapped
        just outside its edge, but a tap on the head beside it is for the head. Keys act on the focused shape. */
    function pick(ev) {
      const own = ev.target.closest && ev.target.closest('[data-i]');
      if (!ev.detail || typeof paths[0].isPointInFill !== 'function') return own && w.contains(own) ? +own.dataset.i : -1;
      if (!board.contains(ev.target)) return -1;
      for (let i = paths.length - 1; i >= 0; i--) {
        const m = paths[i].getScreenCTM();
        if (m && paths[i].isPointInFill(new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()))) return i;
      }
      const m = board.getScreenCTM();
      if (!m) return -1;
      const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
      let best = -1, bd = Infinity;
      F.parts.forEach((p, i) => {
        const [bw, bh] = bbox(p), d = Math.hypot(q.x - p.x, q.y - p.y);
        if (Math.abs(q.x - p.x) <= Math.max(bw, 46) / 2 && Math.abs(q.y - p.y) <= Math.max(bh, 46) / 2 && d < bd) { bd = d; best = i; }
      });
      return best;
    }
    const count = () => (order.length === 0 ? 'None are marked now.' : order.length === 1 ? '1 is marked now.' : `${order.length} are marked now.`);
    function paint() {
      gs.forEach((g, i) => {
        const on = order.includes(i);
        g.classList.toggle('on', on); g.classList.toggle('right', marks[i] === 'right'); g.classList.toggle('wrong', marks[i] === 'wrong');
        g.setAttribute('aria-pressed', String(on));
      });
      nums.innerHTML = order.map((i, n) => numSVG(F.parts[i], n + 1)).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const i = pick(ev);
      if (i < 0) return;
      const nm = F.parts[i].nm || 'a shape';
      if (order.includes(i)) { order = order.filter((x) => x !== i); note.textContent = `You took the mark off ${nm}. ${count()}`; }
      else { order.push(i); note.textContent = `You marked ${nm}. That makes ${order.length}.`; }
      marks = {}; S.sfx('tap'); paint(); ctx.changed();
    });
    keys(w);
    return {
      speak: () => `${note.textContent}`,
      ready: () => !marked || order.length > 0,
      check() {
        if (!marked) return { ok: true };
        const extra = order.filter((i) => !want.has(i)), miss = [...want].filter((i) => !order.includes(i));
        marks = {};
        if (!extra.length && !miss.length) {
          order.forEach((i) => { marks[i] = 'right'; }); paint();
          note.textContent = `${order.length} ${order.length === 1 ? name : plural}.`;
          return { ok: true };
        }
        extra.forEach((i) => { marks[i] = 'wrong'; }); paint();
        if (extra.length === 1) {
          const p = F.parts[extra[0]];
          return { ok: false, msg: (cfg.notes && cfg.notes[p.k]) || `${cap(p.nm || 'that shape')} ${HAS[p.k]}. A ${name} ${HAS[k0]}.` };
        }
        if (extra.length > 1) return { ok: false, msg: `${extra.length} of the shapes you marked are not ${plural}. They are marked.` };
        return { ok: false, msg: `Everything you marked is a ${name}. There ${miss.length === 1 ? 'is 1 more' : `are ${miss.length} more`} to find. ${cfg.tail || 'Look at every part, big and small.'}` };
      },
      retry() { order = order.filter((i) => marks[i] !== 'wrong'); marks = {}; paint(); note.textContent = `${START} ${count()}`; },
      reveal() { order = [...want].sort((a, b) => a - b); marks = {}; order.forEach((i) => { marks[i] = 'right'; }); paint(); note.textContent = ''; },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- figm-grid: copy a figure on a dot grid or a square grid ----------
     cfg: kind 'dot' | 'square', cols, rows (the grid she copies on), model [[[x, y], ...], ...] (the lines of
          the figure, each a run of grid points counted from 0 at the top left), mcols, mrows (the grid the
          figure is shown on; default the same), start [x, y] (a gold dot where the figure's first point must
          go), alt (the figure, in words), free (Play: draw anything, with a dot grid or a square grid).
     She taps a dot to put her pencil on it, then another dot to draw a straight line to it; tapping the same
     dot again lifts the pencil. "Rub out the last line" and "Start again" undo. Marked right when her lines
     make the same figure, the same shape and size, anywhere on the grid (or from the gold dot). */
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const toSegs = (lines) => { const out = []; (lines || []).forEach((run) => { for (let k = 1; k < run.length; k++) out.push([run[k - 1][0], run[k - 1][1], run[k][0], run[k][1]]); }); return out; };
  /** Split every line into jumps from one dot to the next dot on it. */
  function prims(segs) {
    const out = [];
    segs.forEach(([x1, y1, x2, y2]) => {
      const dx = x2 - x1, dy = y2 - y1, g = gcd(Math.abs(dx), Math.abs(dy)) || 1;
      for (let k = 0; k < g; k++) out.push([x1 + (dx / g) * k, y1 + (dy / g) * k, x1 + (dx / g) * (k + 1), y1 + (dy / g) * (k + 1)]);
    });
    return out;
  }
  const pkey = ([a, b, c, d]) => (a < c || (a === c && b <= d) ? `${a},${b},${c},${d}` : `${c},${d},${a},${b}`);
  const extent = (ps) => {
    if (!ps.length) return null;
    const xs = ps.flatMap((s) => [s[0], s[2]]), ys = ps.flatMap((s) => [s[1], s[3]]);
    return { x0: Math.min(...xs), y0: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  };
  const keyset = (ps, dx, dy) => new Set(ps.map(([a, b, c, d]) => pkey([a - dx, b - dy, c - dx, d - dy])));
  const jumps = (n) => (n === 1 ? '1 jump' : `${n} jumps`);
  function along([x1, y1, x2, y2]) {
    const dx = x2 - x1, dy = y2 - y1, ud = dy > 0 ? 'down' : 'up', lr = dx > 0 ? 'to the right' : 'to the left';
    if (!dy) return `${jumps(Math.abs(dx))} ${lr}`;
    if (!dx) return `${jumps(Math.abs(dy))} ${ud}`;
    return `that slants: ${Math.abs(dx)} across and ${Math.abs(dy)} ${ud}`;
  }
  S.widget('figm-grid', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const marked = !free;
    let kind = cfg.kind || 'dot';
    const cols = cfg.cols || 6, rows = cfg.rows || 5;
    const mp = free ? [] : prims(toSegs(cfg.model)), me = extent(mp);
    let ox = 0, oy = 0;
    if (me) {
      if (cfg.start) { const f = cfg.model[0][0]; ox = cfg.start[0] - f[0]; oy = cfg.start[1] - f[1]; }
      else { ox = Math.floor((cols - 1 - me.w) / 2) - me.x0; oy = Math.floor((rows - 1 - me.h) / 2) - me.y0; }
    }
    const want = me ? keyset(mp, me.x0, me.y0) : new Set();
    let segs = [], pen = null, locked = false, bad = new Set(), done = false, said = '';
    const SP = 46, PAD = 24, W = (cols - 1) * SP + PAD * 2, H = (rows - 1) * SP + PAD * 2;
    const X = (x) => PAD + x * SP, Y = (y) => PAD + y * SP;
    const spot = () => (kind === 'dot' ? 'dot' : 'point');
    const ptLabel = (x, y) => `${kind === 'dot' ? 'Dot' : 'Point where lines cross'}, ${x + 1} across and ${y + 1} down`;

    let modelHTML = '';
    if (!free) {
      const mc = cfg.mcols || cols, mr = cfg.mrows || rows;
      const dx = Math.floor((mc - 1 - me.w) / 2) - me.x0, dy = Math.floor((mr - 1 - me.h) / 2) - me.y0;
      modelHTML = `<div class="figm-m"><div class="figm-cap">The figure</div><div role="img" aria-label="${esc(cfg.alt || 'The figure to copy')}">${gridSVG({ kind, cols: mc, rows: mr, lines: cfg.model.map((run) => run.map(([x, y]) => [x + dx, y + dy])) }, 21, 12)}</div></div>`;
    }
    let hits = '';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) hits += `<circle class="figm-gh" data-tap data-x="${x}" data-y="${y}" cx="${X(x)}" cy="${Y(y)}" r="23" tabindex="0" role="button" aria-label="${ptLabel(x, y)}"/>`;
    const w = el('div', 'figm figm-grid');
    w.innerHTML = `<div class="figm-pair">${modelHTML}<div class="figm-c">${free ? '' : '<div class="figm-cap">Your copy</div>'}<svg class="figm-copy" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="group" aria-label="${free ? 'A grid to draw on' : 'Your copy'}: ${cols} across and ${rows} down"><g data-l="grid"></g><g data-l="start"></g><g data-l="segs"></g><g data-l="dots"></g><g data-l="pen"></g>${hits}</svg></div></div>
      <div class="nw-note" aria-live="polite"></div>
      <div class="figm-acts">${free ? '<button type="button" class="btn small" data-kind></button>' : ''}<button type="button" class="btn small" data-undo hidden>Rub out the last line</button><button type="button" class="btn small quiet" data-clear hidden>Start again</button></div>`;
    host.appendChild(w);
    const L = (n) => w.querySelector(`[data-l="${n}"]`);
    const note = w.querySelector('.nw-note'), bUndo = w.querySelector('[data-undo]'), bClear = w.querySelector('[data-clear]'), bKind = w.querySelector('[data-kind]');
    const tell = (t) => { said = t; note.textContent = t; };
    function paint() {
      let g = '';
      if (kind === 'square') {
        for (let x = 0; x < cols; x++) g += `<line class="figm-gl" x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(rows - 1)}"/>`;
        for (let y = 0; y < rows; y++) g += `<line class="figm-gl" x1="${X(0)}" y1="${Y(y)}" x2="${X(cols - 1)}" y2="${Y(y)}"/>`;
      }
      L('grid').innerHTML = g;
      L('start').innerHTML = cfg.start && !free ? `<circle class="figm-start" cx="${X(cfg.start[0])}" cy="${Y(cfg.start[1])}" r="10"/>` : '';
      L('segs').innerHTML = segs.map((s, k) => `<line class="figm-seg${bad.has(k) ? ' wrong' : done ? ' right' : ''}" x1="${X(s[0])}" y1="${Y(s[1])}" x2="${X(s[2])}" y2="${Y(s[3])}"/>`).join('');
      let d = '';
      if (kind === 'dot') for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) d += `<circle class="figm-gdot" cx="${X(x)}" cy="${Y(y)}" r="4.5"/>`;
      L('dots').innerHTML = d;
      L('pen').innerHTML = pen ? `<circle class="figm-pen" cx="${X(pen[0])}" cy="${Y(pen[1])}" r="13"/>` : '';
      bUndo.hidden = !segs.length; bClear.hidden = !segs.length;
      [bUndo, bClear, bKind].forEach((b) => { if (b) b.disabled = locked; });
      if (bKind) bKind.textContent = kind === 'dot' ? 'Use a square grid' : 'Use a dot grid';
    }
    const first = () => (kind === 'dot' ? 'Tap a dot to put your pencil on it.' : 'Tap a point where two lines cross to put your pencil there.');
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const t = ev.target.closest('[data-x],[data-undo],[data-clear],[data-kind]');
      if (!t || !w.contains(t)) return;
      if (t.hasAttribute('data-x')) {
        const p = [+t.dataset.x, +t.dataset.y];
        if (!pen) { pen = p; tell(`Your pencil is on a ${spot()}. Tap the ${spot()} at the next corner.`); }
        else if (pen[0] === p[0] && pen[1] === p[1]) { pen = null; tell('You lifted your pencil.'); }
        else {
          const s = [pen[0], pen[1], p[0], p[1]], k = pkey(s);
          const dup = segs.some((q) => pkey(q) === k);
          if (!dup) segs.push(s);
          tell(dup ? 'That line is drawn already. Your pencil moved along it.' : `You drew a line ${along(s)}.`);
          pen = p;
        }
      } else if (t.hasAttribute('data-undo')) { const s = segs.pop(); pen = s ? [s[0], s[1]] : null; tell('You rubbed out the last line.'); }
      else if (t.hasAttribute('data-clear')) { segs = []; pen = null; tell(`The grid is empty again. ${first()}`); }
      else if (t.hasAttribute('data-kind')) {
        kind = kind === 'dot' ? 'square' : 'dot';
        w.querySelectorAll('.figm-gh').forEach((c) => c.setAttribute('aria-label', ptLabel(+c.dataset.x, +c.dataset.y)));
        tell(kind === 'dot' ? 'This is a dot grid now.' : 'This is a square grid now. Tap where the lines cross.');
      }
      bad = new Set(); done = false; S.sfx('tap'); paint(); ctx.changed();
      if (t.hidden || t.disabled) { const f = w.querySelector('.figm-gh'); if (f) f.focus({ preventScroll: true }); }
    });
    keys(w);
    paint(); tell(free ? `${first()} Then tap another ${spot()} to draw a line.` : first());
    return {
      speak: () => said,
      ready: () => !marked || segs.length > 0,
      check() {
        if (!marked) return { ok: true };
        const ps = prims(segs), e = extent(ps);
        const fixed = !!cfg.start;
        const got = keyset(ps, e.x0, e.y0);
        const sameShape = got.size === want.size && [...got].every((k) => want.has(k));
        const inPlace = !fixed || (e.x0 === me.x0 + ox && e.y0 === me.y0 + oy);
        bad = new Set();
        if (sameShape && inPlace) { done = true; paint(); tell('Your copy matches the figure.'); return { ok: true }; }
        let msg;
        if (sameShape) msg = 'Your copy is the right shape and size, but it does not start at the gold dot.';
        else if (e.w > me.w) msg = 'Your copy is wider than the figure. Count the jumps across again, from dot to dot.';
        else if (e.w < me.w) msg = 'Your copy is not as wide as the figure. Count the jumps across again, from dot to dot.';
        else if (e.h > me.h) msg = 'Your copy is taller than the figure. Count the jumps up and down again.';
        else if (e.h < me.h) msg = 'Your copy is not as tall as the figure. Count the jumps up and down again.';
        else {
          segs.forEach((s, k) => { if (prims([s]).some((q) => !want.has(pkey([q[0] - e.x0, q[1] - e.y0, q[2] - e.x0, q[3] - e.y0])))) bad.add(k); });
          if (bad.size === 1) msg = 'One line does not match the figure. It is marked. Count the jumps to its corners again.';
          else if (bad.size > 1) msg = 'Some lines do not match the figure. They are marked. Count the jumps to each corner again.';
          else msg = 'Every line you drew is in the figure, but some lines are still missing.';
        }
        paint(); tell('');
        return { ok: false, msg };
      },
      retry() { bad = new Set(); paint(); tell('Rub out a line that does not match, or start again.'); },
      reveal() {
        if (!marked) return;
        segs = toSegs(cfg.model).map(([a, b, c, d]) => [a + ox, b + oy, c + ox, d + oy]);
        pen = null; bad = new Set(); done = true; paint(); tell('');
      },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- pictures used below ---------- */
  const pic = (fig, more) => Object.assign({ type: 'figm-pic', fig }, more || {});
  const row = (items, more) => Object.assign({ type: 'figm-pic', row: items }, more || {});
  const grids = (list, more) => Object.assign({ type: 'figm-pic', grids: list }, more || {});
  const build = (fig, tray) => ({ type: 'figm-build', fig, tray });
  const count = (fig, want, more) => Object.assign({ type: 'figm-count', fig, want }, more || {});
  const copy = (kind, cols, rows, model, more) => Object.assign({ type: 'figm-grid', kind, cols, rows, model }, more || {});
  const RECT32 = [[0, 0], [3, 0], [3, 2], [0, 2], [0, 0]];
  const HOUSE = (x, y) => [[[x, y + 1], [x + 2, y + 1], [x + 2, y + 3], [x, y + 3], [x, y + 1]], [[x, y + 1], [x + 1, y], [x + 2, y + 1]]];
  const TURNS = row([{ k: 'tri' }, { k: 'tri', rot: 90 }, { k: 'tri', rot: 180 }, { k: 'tri', rot: 270 }], { cap: 'One triangle, turned 4 ways', alt: 'The same triangle pointing up, to the right, down and to the left' });
  const JUMPS = grids([{ kind: 'dot', cols: 6, rows: 3, lines: [[[1, 1], [4, 1]]], jumps: [[1, 1, 4, 1]] }], { alt: 'A line on a dot grid, 3 jumps long, with each jump numbered 1, 2 and 3' });

  window.Studio.topic({
    id: 'm-figures', subject: 'maths', title: 'Making figures',
    unit: 'Geometry',
    blurb: 'Put shapes together to make figures, turning them to fit. Find and count the shapes in a figure, and copy a figure on a dot grid or a square grid.',
    badge: { name: 'Figure maker', glyph: 'blocks' },
    lessons: [
      {
        id: 'make', title: 'Shapes make figures', mins: 5,
        goal: 'Put shapes together to make a figure, and turn a shape to make it fit.',
        screens: [
          { type: 'widget', text: 'Tap a shape in the tray. Then tap a space in the outline to put the shape there.', ask: 'Make the tree.',
            widget: build('tree', ['square', 'tri', 'semi', 'rect']),
            hint: 'Look at the sides of each space. Which shape has sides like that?',
            why: 'A triangle fits the space at the top and a rectangle fits the space at the bottom. Together they make a tree.' },
          { type: 'say', title: 'Figures',
            text: `Shapes put together make a ${term('figure')}. This tree is a figure made of 2 shapes: a triangle and a rectangle.`,
            fig: pic('tree', { mx: 200, alt: 'A tree made of a triangle on a rectangle' }) },
          { type: 'widget', text: 'Tap a shape on the board to turn it.', ask: 'Make the boat.',
            widget: build('boat', ['semi', 'tri2', 'quarter', 'rect']),
            hint: 'Look at the space at the bottom. Where is its flat side?',
            why: 'The semicircle is turned so that its flat side is at the top. The triangle makes the sail.' },
          { type: 'choice', text: 'Nas turned this shape upside down to fit the boat.',
            fig: row([{ k: 'semi' }, 'arrow', { k: 'semi', rot: 180 }], { alt: 'A shape with its flat side at the bottom, and the same shape turned so its flat side is at the top' }),
            ask: 'What shape is it after the turn?', options: ['a semicircle', 'a quarter circle', 'a circle'], answer: 0,
            wrong: { 1: 'A quarter circle has 2 straight sides. Count the straight sides after the turn.', 2: 'Turning does not make a shape bigger. Is it a whole circle, or half of one?' },
            hint: 'Count the straight sides before the turn, and after it.',
            why: 'It still has 1 straight side and 1 curved side. Turning did not change it, so it is still a semicircle.' },
          { type: 'say', title: 'Turning keeps the shape',
            text: `${term('Turning')} a shape does not change it. A triangle that points down is still a triangle. Turn a shape to make it fit a space.`,
            fig: TURNS },
          { type: 'widget', text: 'A rectangle can lie down or stand up.', ask: 'Make the mushroom.',
            widget: build('mushroom', ['rect', 'semi', 'square', 'quarter']),
            hint: 'Look at the space at the bottom. Is it lying down or standing up?',
            why: 'The semicircle makes the top. The rectangle stands up to make the stem.' },
          { type: 'choice', text: 'Ali is making a door. The space at the top is still empty.',
            fig: pic('door', { holes: [1], mx: 170, alt: 'A door: a rectangle, with an empty space on top of it' }),
            ask: 'Which shape fills the space?', options: ['a semicircle', 'a quarter circle', 'a triangle'], answer: 0,
            wrong: { 1: 'A quarter circle has 2 straight sides. How many straight sides does the space have?', 2: 'A triangle has only straight sides. Look at the top of the space.' },
            hint: 'Count the straight sides of the space. Is any side curved?',
            why: 'The space has 1 straight side and 1 curved side, so a semicircle fills it.' },
          { type: 'widget', text: 'Now make a pencil. Its tip points to the side.', ask: 'Make the pencil.',
            widget: build('pencil', ['rect', 'tri', 'square', 'semi']),
            hint: 'Look at the tip. Which way does it point?',
            why: 'A long rectangle makes the pencil. A triangle turned to point to the right makes the tip.' },
          { type: 'choice', text: 'Nas has 1 semicircle and 1 square.',
            fig: row([{ fig: 'tree', lab: 'A' }, { fig: 'cupcake', lab: 'B' }, { fig: 'mushroom', lab: 'C' }], { alt: 'Three figures made of shapes: A is a tree, B is a cupcake and C is a mushroom' }),
            ask: 'Which figure can she make?', options: ['A', 'B', 'C'], answer: 1, keep: true, cols: true, big: true,
            wrong: { 0: 'Figure A has a shape with 3 straight sides. Does Nas have a shape like that?', 2: 'Look at the bottom of figure C. Are all 4 of its sides the same length?' },
            hint: 'Look for the figure made of a semicircle and a square, and nothing else.',
            why: 'The cupcake is a semicircle on a square. The mushroom needs a rectangle, and the tree needs a triangle.' },
        ],
        takeaways: ['Shapes put together make a figure.', 'Turning a shape does not change it. A turned triangle is still a triangle.', 'Turn a shape to make it fit a space in a figure.'],
        say: { prompt: 'In your own words: what is a figure, and how do you make one?', ref: 'A figure is made of shapes put together. You choose shapes that fit, and turn them if you need to.' },
      },
      {
        id: 'find', title: 'Find the shapes', mins: 5,
        goal: 'Find every shape in a figure and count each kind, without missing one or counting one twice.',
        screens: [
          { type: 'widget', text: 'This robot is a figure made of shapes.', ask: 'Tap every square in the robot.',
            widget: count('robot', 'square', { tail: 'Look inside the bigger shapes too.' }),
            hint: 'A square has 4 sides, all the same length. Look at every part, even the small ones.',
            why: 'The head is a square. So is the small button on the body. A small shape can sit inside a bigger one.' },
          { type: 'say', title: 'One kind at a time',
            text: 'To count the shapes in a figure, look for one kind at a time. Mark each shape as you count it, so you count it only once.',
            fig: pic('robot', { tint: false, mark: [0, 10], mx: 230, alt: 'The robot, with its 2 squares marked 1 and 2' }) },
          { type: 'widget', ask: 'Tap every rectangle in the robot.',
            widget: count('robot', 'rect', { tail: 'Look inside the bigger shapes too.' }),
            hint: 'A rectangle has 2 long sides and 2 short sides. Look inside the head too.',
            why: 'The body, the 2 arms, the 2 legs and the mouth are rectangles. That makes 6.' },
          { type: 'number', text: 'You found 2 squares and 6 rectangles. Now count the other shapes.',
            fig: pic('robot', { tint: false, mx: 140, alt: 'The robot made of shapes' }),
            ask: 'How many shapes make the robot altogether?', answer: 11,
            wrong: { 8: 'That is the squares and the rectangles. Add the circles and the triangle too.', 9: 'Count the circles again. Look at the face.', 10: 'Count the circles and the triangle again, then add.', 12: 'Did you count a shape twice? Count each kind once.' },
            hint: 'Count each kind, then add: squares, rectangles, circles and triangles.',
            why: '2 squares, 6 rectangles, 2 circles and 1 triangle. 2 + 6 + 2 + 1 = 11.' },
          { type: 'widget', text: 'Here is a turtle. Look closely at the curved shapes.', ask: 'Tap every semicircle.',
            widget: count('turtle', 'semi'),
            hint: 'A semicircle has 1 straight side and 1 curved side. Count the straight sides of each curved shape.',
            why: 'The shell and the head are semicircles. The legs are quarter circles: each has 2 straight sides.' },
          { type: 'choice', text: 'Mei says the turtle’s legs are semicircles.',
            fig: pic('turtle', { tint: false, mx: 250, alt: 'The turtle made of shapes' }),
            ask: 'Is Mei right?', options: ['No. Each leg has 2 straight sides.', 'Yes. Each leg has a curved side.'], answer: 0, keep: true,
            wrong: { 1: 'A semicircle has a curved side, but so does a quarter circle. Count the straight sides of a leg.' },
            hint: 'Count the straight sides of one leg.',
            why: 'Each leg has 2 straight sides and 1 curved side, so it is a quarter circle. A semicircle has only 1 straight side.' },
          { type: 'widget', text: 'Here is a castle made of shapes.', ask: 'Tap every square in the castle.',
            widget: count('castle', 'square', { tail: 'Look inside the bigger shapes too.' }),
            hint: 'Look inside the towers and the wall.',
            why: 'There are 4 square windows: 1 in each tower and 2 in the wall.' },
          { type: 'number', fig: pic('castle', { tint: false, mx: 250, alt: 'The castle made of shapes' }),
            ask: 'How many rectangles are in the castle?', answer: 3,
            wrong: { 1: 'That is only one of them. Look at every big shape, not only the middle one.', 2: 'Count again. Look at the middle and at both sides.', 7: 'The windows have 4 sides, all the same length. Are they rectangles?' },
            hint: 'Look for shapes with 2 long sides and 2 short sides. Count each one once.',
            why: 'The wall and the 2 towers are rectangles: 3. The windows are squares, not rectangles.' },
        ],
        takeaways: ['Look for one kind of shape at a time.', 'Mark each shape as you count it, so you count it only once.', 'Look inside big shapes for small ones.'],
        say: { prompt: 'In your own words: how do you count the shapes in a figure?', ref: 'Look for one kind of shape at a time and mark each one as you count it. Look inside the big shapes for small ones too.' },
      },
      {
        id: 'need', title: 'Which shapes do I need?', mins: 5,
        goal: 'Look at a figure and say which shapes, and how many of each, you need to make it.',
        screens: [
          { type: 'widget', text: 'This boat has a curved sail.', ask: 'Make the boat.',
            widget: build('sailboat', ['semi', 'quarter', 'rect', 'tri']),
            hint: 'Count the straight sides of the space for the sail.',
            why: 'The sail space has 2 straight sides and 1 curved side, so a quarter circle fits. A semicircle has only 1 straight side.' },
          { type: 'say', title: 'Look at the sides',
            text: 'To find the shape you need, look at each part of the figure. Count its straight sides. Look for a curved side.',
            fig: pic('sailboat', { mx: 190, cap: 'The sail has 2 straight sides and 1 curved side. It is a quarter circle.', alt: 'The boat: a rectangle with a quarter circle for a sail' }) },
          { type: 'choice', fig: pic('lamp', { mx: 160, alt: 'A lamp made of shapes' }),
            ask: 'Which shapes do you need to make this lamp?', options: ['1 semicircle and 2 rectangles', '1 quarter circle and 2 rectangles', '1 semicircle and 1 rectangle'], answer: 0,
            wrong: { 1: 'Look at the top. Count its straight sides.', 2: 'Count the rectangles again. Look at the bottom too.' },
            hint: 'Look at each part in turn: the top, the middle and the bottom.',
            why: 'The top is a semicircle. The stand and the base are both rectangles: 1 semicircle and 2 rectangles.' },
          { type: 'fill', text: 'Ali makes a star from shapes.',
            fig: pic('star', { mx: 170, alt: 'A star: a shape in the middle with a point on each side' }),
            template: 'To make the star, Ali needs {0} square and {1} triangles.', bank: ['1', '2', '3', '4', '5'], answers: ['1', '4'], reuse: true,
            hint: 'Count one kind at a time: first the squares, then the triangles.',
            why: 'There is 1 square in the middle and 4 triangles round it. The 4 triangles are the same shape, turned different ways.' },
          { type: 'choice', text: 'Mei says the body of this fish is not a square. She says it is a diamond.',
            fig: pic('fish', { mx: 190, alt: 'A fish made of 2 shapes. Its body stands on one corner' }),
            ask: 'Is Mei right?', options: ['No. It is a square turned onto a corner.', 'Yes. A square must sit on one side.'], answer: 0, keep: true,
            wrong: { 1: 'Count the sides of the body and look at their lengths. Does standing on a corner change them?' },
            hint: 'Count the sides of the body. Are they all the same length?',
            why: 'The body has 4 sides, all the same length. It is a square, turned so it stands on a corner.' },
          { type: 'say', title: 'Name it by its sides',
            text: 'The fish’s body is a square standing on a corner. Name each shape in a figure by its sides, not by the way it is turned.',
            fig: pic('fish', { hl: [0], tint: false, mx: 190, alt: 'The fish, with its body picked out: a square standing on a corner' }) },
          { type: 'multi', text: 'Here is a car made of shapes.', fig: pic('car', { mx: 190, alt: 'A car made of shapes' }),
            ask: 'Choose every shape you need to make this car.', options: ['a rectangle', 'a semicircle', 'a circle', 'a quarter circle'], answers: [0, 1, 2],
            hint: 'Look at the body, the top and the wheels, one at a time.',
            why: 'The body is a rectangle, the top is a semicircle and each wheel is a circle.' },
          { type: 'choice', text: 'Ali lists the shapes in this rocket: 3 triangles and 1 rectangle.',
            fig: pic('rocket', { mx: 170, alt: 'A rocket made of shapes' }),
            ask: 'Which shape did Ali miss?', options: ['a circle', 'a square', 'a semicircle'], answer: 0,
            wrong: { 1: 'A square has 4 corners. Look closely at the small shape. Does it have any corners?', 2: 'A semicircle has a straight side. Does the small shape have one?' },
            hint: 'Look inside the bigger shapes.',
            why: 'The window inside the body is a circle. A small shape inside a bigger one is easy to miss.' },
          { type: 'widget', text: 'Tap a shape on the board to turn it. A square can stand on a corner.', ask: 'Make the kite.',
            widget: build('kite', ['square', 'tri', 'rect', 'quarter']),
            hint: 'Look at the space at the top. Does it sit on a side, or stand on a corner?',
            why: 'The top of the kite is a square standing on a corner. The triangle under it points up.' },
        ],
        takeaways: ['To choose a shape, count its straight sides and look for a curved side.', 'A quarter circle has 2 straight sides. A semicircle has 1.', 'A turned square is still a square.'],
        say: { prompt: 'In your own words: how do you know which shapes you need to make a figure?', ref: 'Look at each part of the figure. Count its straight sides and look for a curved side. That tells you the shape, whichever way it is turned.' },
      },
      {
        id: 'grid', title: 'Copy it on a grid', mins: 5,
        goal: 'Copy a figure on a dot grid or a square grid by counting the jumps from dot to dot.',
        screens: [
          { type: 'widget', text: `Here is a figure on a ${term('dot grid')}. Tap a dot, then tap the dot at the next corner.`, ask: 'Copy it on the empty grid.',
            widget: copy('dot', 6, 4, [RECT32], { alt: 'A rectangle, 3 jumps across and 2 jumps down' }),
            hint: 'Start at a corner. Count the jumps across to the next corner.',
            why: 'The rectangle is 3 jumps across and 2 jumps down. A copy has the same.' },
          { type: 'say', title: 'Count the jumps',
            text: 'Start at one corner. Count the jumps from dot to dot to the next corner, and join them. Go on round the figure.',
            fig: JUMPS },
          { type: 'choice', fig: grids([{ kind: 'dot', cols: 6, rows: 3, lines: [[[0, 1], [4, 1]]] }], { alt: 'A straight line on a dot grid, going across' }),
            ask: 'How many jumps long is this line?', options: ['3', '4', '5'], answer: 1, cols: true, big: true,
            wrong: { 0: 'Count again, from the first dot to the last one.', 2: 'That is the number of dots on the line. Count the jumps between them.' },
            hint: 'Count the jumps between the dots, not the dots.',
            why: 'The line touches 5 dots, but it is 4 jumps long. Count the jumps between the dots.' },
          { type: 'widget', text: 'This figure has a slanting side.', ask: 'Copy the triangle.',
            widget: copy('dot', 6, 5, [[[0, 0], [0, 3], [3, 3], [0, 0]]], { alt: 'A triangle: a side 3 jumps down, a side 3 jumps across, and a slanting side' }),
            hint: 'Copy the 2 straight sides first. Then join their ends.',
            why: 'The triangle has a side 3 jumps down and a side 3 jumps across. The slanting side joins their ends.' },
          { type: 'choice', text: 'Ali copied the figure, but one corner is a dot out of place.',
            fig: grids([
              { kind: 'dot', cols: 5, rows: 3, lines: [[[0, 0], [3, 0], [3, 2], [0, 2], [0, 0]]], cap: 'The figure' },
              { kind: 'dot', cols: 5, rows: 3, lines: [[[0, 0], [3, 0], [4, 2], [0, 2], [0, 0]]], labs: [[0, 0, 'A', -11, -11], [3, 0, 'B', 11, -11], [4, 2, 'C', 11, 11], [0, 2, 'D', -11, 11]], cap: 'Ali’s copy' },
            ], { alt: 'A rectangle, 3 jumps across and 2 down, and Ali’s copy with corners A, B, C and D' }),
            ask: 'Which corner is out of place?', options: ['A', 'B', 'C', 'D'], answer: 2, keep: true, cols: true, big: true,
            wrong: { 0: 'Corner A is at the top left, like the figure. Look at the other corners.', 1: 'Corner B is 3 jumps across from A, just like the figure. Look at the corners below.', 3: 'Corner D is 2 jumps down from A, just like the figure. Look at the other corners.' },
            hint: 'Count the jumps along each side of the copy. Compare them with the figure.',
            why: 'Corner C is 1 dot too far to the right. The bottom side is 4 jumps long, but in the figure it is 3.' },
          { type: 'say', title: 'Square grids',
            text: `A ${term('square grid')} has lines in place of dots. Copy on it the same way. Count the jumps along the lines from corner to corner.`,
            fig: grids([{ kind: 'square', cols: 6, rows: 4, lines: [[[1, 1], [4, 1], [4, 3], [1, 3], [1, 1]]] }], { alt: 'A rectangle drawn on a square grid' }) },
          { type: 'widget', text: 'Tap the points where the lines cross.', ask: 'Copy this figure on the square grid.',
            widget: copy('square', 6, 5, [[[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3], [0, 0]]], { alt: 'A figure shaped like the letter L, 3 jumps across and 3 jumps down' }),
            hint: 'Start at the top left corner. Count the jumps to each next corner.',
            why: 'Go round the figure corner by corner: 1 across, 2 down, 2 across, 1 down, 3 back and 3 up.' },
          { type: 'widget', text: 'A square with a triangle on top.', ask: 'Copy the house on the square grid.',
            widget: copy('square', 6, 5, HOUSE(0, 0), { alt: 'A house: a square 2 jumps along each side, with a triangle on top' }),
            hint: 'Copy the square first. Then find the top of the roof: count across and up from a corner of the square.',
            why: 'The square is 2 jumps along each side. The roof goes 1 jump across and 1 jump up to its top, then 1 across and 1 down.' },
          { type: 'choice', text: 'Mei copied the house too. Her copy is in a different place on the grid.',
            fig: grids([{ kind: 'square', cols: 4, rows: 5, lines: HOUSE(1, 1), cap: 'The figure' }, { kind: 'square', cols: 4, rows: 5, lines: HOUSE(0, 0), cap: 'Mei’s copy' }], { alt: 'The house on a square grid, and Mei’s copy higher up and further left' }),
            ask: 'Is Mei’s copy right?', options: ['Yes. It is the same shape and size.', 'No. It must be in the same place.'], answer: 0, keep: true,
            wrong: { 1: 'Count the jumps along each side of her copy. Do they match the figure?' },
            hint: 'Compare the sides of the two houses, jump by jump.',
            why: 'Every side of her copy has the same number of jumps as the figure. A copy has the same shape and size; it can be anywhere on the grid.' },
        ],
        takeaways: ['To copy a figure, start at a corner and count the jumps to the next corner.', 'Count the jumps between the dots, not the dots.', 'A copy has the same shape and size as the figure.'],
        say: { prompt: 'In your own words: how do you copy a figure on a dot grid?', ref: 'Start at one corner. Count the jumps from dot to dot to the next corner and join them. Go on round the figure until it is closed.' },
      },
    ],
    keyIdeas: [
      { id: 'figure', text: 'Shapes put together make a <b>figure</b>. A tree can be a triangle on a rectangle.', say: 'What is a figure? Give an example.',
        fig: pic('tree', { mx: 160, alt: 'A tree made of a triangle on a rectangle' }) },
      { id: 'turn', text: '<b>Turning</b> a shape does not change it. Turn a shape to make it fit a space.', say: 'Is a triangle that points down still a triangle? Why?',
        fig: TURNS },
      { id: 'count', text: 'To count the shapes in a figure, look for <b>one kind at a time</b>. Mark each shape as you count it.', say: 'How do you count the shapes in a figure without counting one twice?' },
      { id: 'inside', text: '<b>Small shapes</b> can sit inside big ones. Look inside every shape, so you do not miss one.', say: 'Where can a small shape hide in a figure?',
        fig: pic('robot', { tint: false, hl: [7, 8, 9, 10], mx: 200, alt: 'The robot, with the small shapes inside its head and body picked out' }) },
      { id: 'sides', text: 'To choose a shape, <b>count its straight sides</b>. A quarter circle has 2 straight sides. A semicircle has 1.', say: 'How can you tell a semicircle from a quarter circle?',
        fig: row([{ k: 'semi', name: 'semicircle' }, { k: 'quarter', name: 'quarter circle' }]) },
      { id: 'grid', text: 'To copy a figure on a grid, start at a corner and <b>count the jumps</b> from dot to dot to the next corner.', say: 'How do you copy a figure on a dot grid?',
        fig: JUMPS },
    ],
    glossary: [
      { term: 'figure', def: 'A picture made by putting shapes together. A tree can be a triangle and a rectangle.' },
      { term: 'turn', def: 'To move a shape round so that it points another way. A turned shape is still the same shape.' },
      { term: 'dot grid', def: 'Dots in rows, all the same distance apart. You join them to draw figures.' },
      { term: 'square grid', def: 'Lines that cross to make rows of small squares. You draw figures along the lines.' },
      { term: 'copy', def: 'To draw a figure again, with the same shape and the same size.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'make', fig: pic('flag', { mx: 130, alt: 'A flag made of shapes' }),
        ask: 'Which shapes make this flag?', options: ['a rectangle and a triangle', 'a square and a triangle', 'a rectangle and a quarter circle'], answer: 0,
        why: 'The pole has 2 long sides and 2 short sides, so it is a rectangle. The cloth at the top has 3 straight sides, so it is a triangle.' },
      { type: 'choice', lesson: 'make', text: 'Nas turns a semicircle so that its flat side is on the left.',
        fig: row([{ k: 'semi', rot: 90 }], { alt: 'A shape with 1 straight side on the left and a curved side on the right' }),
        ask: 'What shape is it now?', options: ['a semicircle', 'a quarter circle', 'a circle'], answer: 0,
        why: 'Turning a shape does not change it. It still has 1 straight side and 1 curved side, so it is a semicircle.' },
      { type: 'number', lesson: 'find', fig: pic('train', { tint: false, mx: 280, alt: 'A train made of shapes' }),
        ask: 'How many squares are in this train?', answer: 3,
        why: 'The driver’s cabin is a square, and so are the 2 windows of the carriage: 3 squares.' },
      { type: 'choice', lesson: 'find', ask: 'You are counting the shapes in a figure. How can you make sure you count each shape only once?',
        options: ['Mark each shape as you count it', 'Count only the big shapes', 'Count as fast as you can'], answer: 0,
        why: 'Marking each shape as you count it shows which ones you have done, so you never count one twice.' },
      { type: 'choice', lesson: 'need', fig: pic('fan', { mx: 160, alt: 'A hand fan made of shapes' }),
        ask: 'Which shapes make this fan?', options: ['1 quarter circle and 1 rectangle', '1 semicircle and 1 rectangle', '1 quarter circle and 1 triangle'], answer: 0,
        why: 'The top has 2 straight sides and 1 curved side, so it is a quarter circle. The handle is a rectangle.' },
      { type: 'choice', lesson: 'need', text: 'Ali is making this sweet. He has 1 square and 2 triangles.',
        fig: pic('sweet', { mx: 190, alt: 'A sweet: a shape standing on one corner, with a triangle on each side' }),
        ask: 'Can he make the sweet?', options: ['Yes. He turns the square onto a corner.', 'No. He needs a diamond, not a square.'], answer: 0, keep: true,
        why: 'A square turned onto a corner is still a square. With a triangle on each side, he can make the sweet.' },
      { type: 'choice', lesson: 'grid', fig: grids([{ kind: 'dot', cols: 6, rows: 4, lines: [[[1, 1], [5, 1], [5, 3], [1, 3], [1, 1]]] }], { alt: 'A rectangle on a dot grid' }),
        ask: 'How many jumps long is the top side of this rectangle?', options: ['3', '4', '5'], answer: 1, cols: true, big: true,
        why: 'The top side touches 5 dots, so it is 4 jumps long.' },
      { type: 'widget', lesson: 'grid', text: 'Tap a dot, then tap the dot at the next corner.', ask: 'Copy the triangle on the empty grid.',
        widget: copy('dot', 6, 4, [[[0, 2], [2, 0], [4, 2], [0, 2]]], { alt: 'A triangle: a bottom side 4 jumps across, and a top 2 jumps up from the middle' }),
        why: 'The bottom side is 4 jumps across. The top is 2 jumps across and 2 jumps up from the bottom left corner.' },
    ],
    explain: [
      { q: 'Mei wants to fill a space shaped like this. She tries a semicircle. Will it fit? Tell me why.',
        fig: row([{ k: 'quarter', hole: true, w: 80, h: 80 }], { alt: 'An empty space with 2 straight sides and 1 curved side' }),
        points: ['No, it will not fit.', 'The space has 2 straight sides and 1 curved side.', 'A semicircle has only 1 straight side.', 'She needs a quarter circle.'],
        model: 'No, it will not fit. The space has 2 straight sides and 1 curved side, so it is a quarter circle. A semicircle has only 1 straight side, so she needs a quarter circle.' },
      { q: 'Ali copied a figure on a dot grid, but one side of his copy is too long. What might he have done? Tell me why.',
        points: ['He may have counted the dots, not the jumps.', 'A side 3 jumps long touches 4 dots.', 'Start at a corner and count the jumps from dot to dot.'],
        model: 'He may have counted the dots instead of the jumps between them. A side that is 3 jumps long touches 4 dots. To copy it, start at a corner and count the jumps from dot to dot to the next corner.' },
    ],
    simulate: [
      { title: 'Figure builder', intro: 'Tap a shape in the tray, then tap a space in the outline. Tap a shape on the board to turn it.',
        widget: { type: 'figm-build', figs: ['tree', 'boat', 'mushroom', 'cupcake', 'pencil', 'door', 'sailboat', 'fish', 'kite', 'house'] },
        prompts: ['Make the tree, then press “Another figure”.', 'Put a semicircle in a space shaped like a quarter circle. What happens?', 'Turn a shape on the board. Is it still the same shape?', 'Make the fish. How do you stand the square on a corner?'] },
      { title: 'Draw on a grid', intro: 'Tap a dot, then another dot, to draw a line. Tap the same dot again to lift your pencil.',
        widget: { type: 'figm-grid', cols: 6, rows: 6 },
        prompts: ['Draw a square with sides 2 jumps long.', 'Draw a rectangle 4 jumps across and 2 jumps down.', 'Draw a triangle with one slanting side.', 'Use a square grid. Draw a house: a square with a triangle on top.'] },
      { title: 'Count the shapes', intro: 'Tap every shape of one kind, then press Check.',
        screens: [
          { type: 'widget', ask: 'Tap every rectangle in the train.', widget: count('train', 'rect'),
            hint: 'A rectangle has 2 long sides and 2 short sides. Look at the small shapes too.', why: 'The engine, the chimney and the carriage are rectangles: 3.' },
          { type: 'widget', ask: 'Tap every quarter circle in the turtle.', widget: count('turtle', 'quarter'),
            hint: 'A quarter circle has 2 straight sides and 1 curved side.', why: 'The 2 legs are quarter circles.' },
          { type: 'widget', ask: 'Tap every triangle in the rocket.', widget: count('rocket', 'tri'),
            hint: 'A triangle has 3 straight sides. Look all round the rocket.', why: 'The tip and the 2 fins are triangles: 3.' },
          { type: 'widget', ask: 'Tap every triangle in the star.', widget: count('star', 'tri'),
            hint: 'Look at every point of the star.', why: 'The 4 points are triangles, all the same shape, turned different ways.' },
          { type: 'widget', ask: 'Tap every circle in the car.', widget: count('car', 'circle'),
            hint: 'A circle is round, with no straight sides.', why: 'The 2 wheels are circles. The top is a semicircle: it has a straight side.' },
        ] },
    ],
  });
})();
