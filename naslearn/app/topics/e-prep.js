/* NasLearn · English · Where words (Primary 2 grammar)
   Prepositions of place: in, on, under; behind, in front of, next to and
   beside; between, above, below; near. "Preposition" is named once, beside
   "where word". Left out: over (it can mean above or covering) and
   prepositions of time (at 3 o’clock, on Monday), which would blur "where".
   One widget of its own, registered here:
     prp-place  tap a ring in a picture to put a thing there; a line says
                where it is now. Layouts: room, boxcat, boxes, house.
   Topic scenes (prp-*) are drawn from the same layouts and parts. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const hl = (t) => `<span class="hl">${t}</span>`;

  S.css('prp', `
.prp{display:grid;gap:10px;justify-items:center;width:100%}
.prp-stage{position:relative;width:100%;max-width:420px;margin:0 auto}
.prp-stage .prp-svg{max-width:none;width:100%}
.prp-spot{appearance:none;position:absolute;width:48px;height:48px;margin:0;padding:0;transform:translate(-50%,-50%);border-radius:50%;border:2.5px dashed var(--subj);background:color-mix(in srgb,var(--subj) 9%,transparent);cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s,opacity .2s}
.prp-spot:hover{background:color-mix(in srgb,var(--subj) 18%,transparent)}
.prp-spot:active{transform:translate(-50%,-50%) scale(.94)}
.prp-spot[aria-pressed=true]{border-style:solid;background:transparent}
.prp-spot.right{border-color:var(--ok);border-style:solid;box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 22%,transparent)}
.prp-spot.wrong{border-color:var(--shu);border-style:solid}
.prp-spot:disabled{cursor:default}
.prp.done .prp-spot:not([aria-pressed=true]):not(.wrong){opacity:.2}
.prp-line{font-size:19px;line-height:1.4;text-align:center;min-height:2.8em;display:flex;align-items:center;justify-content:center;max-width:32ch}
.prp-line>span{display:block}
.pic-svg .prp-k *{vector-effect:non-scaling-stroke}
.prp-w{color:var(--subj);font-weight:700}
@media (prefers-reduced-motion:reduce){.prp-spot{transition:none}}
`);

  /* ---------- drawing parts (classes from the pic widget, so both themes work) ---------- */
  const LBL = 'style="font:700 15px var(--text);fill:var(--ink);text-anchor:middle"';
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const at = (x, y, inner, k) => (k && k !== 1 ? `<g class="prp-k" transform="translate(${x} ${y}) scale(${k})">${inner}</g>` : `<g transform="translate(${x} ${y})">${inner}</g>`);
  const label = (x, y, t) => `<text x="${x}" y="${y}" ${LBL}>${t}</text>`;
  const SUN = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="14"/>`;

  /* things, each drawn with the middle of its bottom at 0,0 */
  const BALL = '<circle class="kin" cx="0" cy="-13" r="13"/><path class="ink" d="M-13 -13q13 7 26 0M0 -26q-7 13 0 26"/><circle class="ink" cx="0" cy="-13" r="13"/>';
  const CAT = '<path class="ink" style="stroke-width:4" d="M12 -5c12 1 16-9 10-18"/>'
    + '<path class="fill" d="M-14 0c-4-18 2-28 14-28s18 10 14 28z"/>'
    + '<path class="fill" d="M-11 -40l-2-12 10 6zM11 -40l2-12-10 6z"/>'
    + '<circle class="fill" cx="0" cy="-34" r="12"/>'
    + '<circle class="dot" cx="-4.5" cy="-35" r="1.7"/><circle class="dot" cx="4.5" cy="-35" r="1.7"/>'
    + '<path class="ink" d="M-3 -29.5q3 2.5 6 0"/>';
  const BIRD = (fly) => '<path class="paper" d="M-11 -10l-11-6v11z"/>'
    + '<ellipse class="paper" cx="0" cy="-9" rx="13" ry="8"/>'
    + '<circle class="paper" cx="12" cy="-15" r="6.5"/>'
    + '<path class="kin" d="M18 -16.5l8 2.5-8 2.5z"/>'
    + '<circle class="dot" cx="13.6" cy="-16" r="1.4"/>'
    + (fly ? '<path class="paper" d="M-4 -13q-2-16-14-19q1 13 6 20z"/>' : '<path class="ink" d="M-8 -9q7 5 13 0M-2 -1v2M4 -1v2"/>');
  const FISH = '<path class="kin" d="M1 0l-9-6v12z"/><path class="kin" d="M0 0c6-7 18-7 24 0c-6 7-18 7-24 0z"/><circle class="dot" cx="18" cy="-1" r="1.4"/>';
  const SHOE = '<path class="dye" d="M0 0h22c0-6-4-9-10-9l-3-4h-9z"/>';
  /* each thing is drawn k times its size above; h is its height once scaled */
  const THINGS = {
    ball: { key: 'ball', name: 'ball', k: 1.3, h: () => 34, draw: () => BALL },
    cat: { key: 'cat', name: 'cat', k: 1.25, h: () => 65, draw: () => CAT },
    bird: { key: 'bird', name: 'bird', k: 1.3, h: (s) => (s.fly ? 42 : 29), draw: (s) => BIRD(s.fly) },
  };
  const put = (key, x, y, s) => at(x, y, THINGS[key].draw(s || {}), THINGS[key].k);

  /* furniture and buildings */
  const TABLE = (x0, x1, top, floor) => {
    const leg = floor - top - 10;
    return `<rect class="dye" x="${x0 + 8}" y="${top + 10}" width="8" height="${leg}"/><rect class="dye" x="${x1 - 16}" y="${top + 10}" width="8" height="${leg}"/><rect class="dye" x="${x0}" y="${top}" width="${x1 - x0}" height="10" rx="2"/>`;
  };
  /** An open box: the inside and the side go behind what is in it; the front goes after. */
  const OPENBOX = (x, rim, w, h, d, dy) => ({
    back: `<path class="soft" d="M${x} ${rim}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="ink" d="M${x} ${rim}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="paper" d="M${x + w} ${rim}l${d} ${-dy}v${h}l${-d} ${dy}z"/>`,
    front: `<rect class="paper" x="${x}" y="${rim}" width="${w}" height="${h}"/>`,
  });
  /** A closed box, with a seam across the lid. */
  const BOX = (x, top, w, h, d, dy) => `<path class="paper" d="M${x} ${top}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="ink" d="M${x + d / 2} ${top - dy / 2}h${w}"/>`
    + `<path class="paper" d="M${x + w} ${top}l${d} ${-dy}v${h}l${-d} ${dy}z"/><rect class="paper" x="${x}" y="${top}" width="${w}" height="${h}"/>`;
  const TREE = (x, floor, cy, r) => `<rect class="fill" x="${x - 8}" y="${cy + r - 10}" width="16" height="${floor - (cy + r - 10)}"/><circle class="dye" cx="${x}" cy="${cy}" r="${r}"/>`;
  const HOUSE = '<rect class="fill" x="120" y="108" width="100" height="52"/><path class="dye" d="M106 110L170 66l64 44z"/>'
    + '<rect class="paper" x="158" y="128" width="24" height="32"/><rect class="paper" x="131" y="118" width="18" height="16"/><rect class="paper" x="191" y="118" width="18" height="16"/>';

  /* ---------- layouts: a picture, and the places a thing can go in it ----------
     A place: x, y (where the thing’s bottom rests), w and obj (the words), is (the kind of place,
     when two places are the same kind), layer ('mid': drawn before the front of the layout),
     inside (y is the rim of a box; the thing sinks in), fly (a bird in the air), cy (where the ring goes). */
  const ROOMBOX = OPENBOX(232, 100, 78, 60, 16, 14);
  const LAYOUTS = {
    room: { thing: 'ball', base: ground(160) + TABLE(64, 210, 76, 160) + ROOMBOX.back, front: ROOMBOX.front,
      spots: [
        { id: 'on', x: 137, y: 76, w: 'on', obj: 'the table' },
        { id: 'under', x: 137, y: 160, w: 'under', obj: 'the table' },
        { id: 'in', x: 271, y: 100, inside: true, layer: 'mid', w: 'in', obj: 'the box' },
        { id: 'next', x: 32, y: 160, w: 'next to', obj: 'the table' },
      ] },
    boxcat: { thing: 'cat', base: '<rect class="soft" x="12" y="106" width="316" height="64" rx="12"/>', front: BOX(112, 96, 110, 56, 16, 14),
      spots: [
        { id: 'behind', x: 172, y: 116, layer: 'mid', cy: 67, w: 'behind', obj: 'the box' },
        { id: 'front', x: 166, y: 168, w: 'in front of', obj: 'the box' },
        { id: 'nextL', is: 'next', x: 56, y: 152, w: 'next to', obj: 'the box' },
        { id: 'nextR', is: 'next', x: 284, y: 152, w: 'next to', obj: 'the box' },
      ] },
    boxes: { thing: 'ball', base: ground(160) + BOX(70, 108, 66, 52, 10, 8) + BOX(204, 108, 66, 52, 10, 8),
      spots: [
        { id: 'between', x: 175, y: 160, w: 'between', obj: 'the boxes' },
        { id: 'on', x: 106, y: 104, w: 'on', obj: 'a box' },
        { id: 'nextL', is: 'next', x: 36, y: 160, w: 'next to', obj: 'a box' },
        { id: 'nextR', is: 'next', x: 306, y: 160, w: 'next to', obj: 'a box' },
      ] },
    house: { thing: 'bird', base: ground(160) + SUN(306, 28) + HOUSE,
      spots: [
        { id: 'above', x: 160, y: 50, fly: true, w: 'above', obj: 'the house' },
        { id: 'on', x: 206, y: 91, w: 'on', obj: 'the roof' },
        { id: 'nextL', is: 'next', x: 58, y: 160, w: 'next to', obj: 'the house' },
        { id: 'nextR', is: 'next', x: 284, y: 160, w: 'next to', obj: 'the house' },
      ] },
  };
  const baseY = (s, th) => (s.inside ? s.y + Math.round(th.h(s) * 0.45) : s.y);
  /** Where the ring for a place goes: the middle of the part of the thing you can see. */
  const ringY = (s, th) => {
    if (s.cy != null) return s.cy;
    const b = baseY(s, th), top = b - th.h(s);
    return s.inside ? (top + s.y) / 2 : (top + b) / 2;
  };
  /** A picture from a layout, with things put in some of its places: [['ball', 'on'], ...]. */
  function stage(L, list) {
    const put = (layer) => list
      .map(([t, id]) => [THINGS[t], L.spots.find((s) => s.id === id)])
      .filter(([th, s]) => th && s && (s.layer || 'top') === layer)
      .map(([th, s]) => at(s.x, baseY(s, th), th.draw(s), th.k)).join('');
    return L.base + put('mid') + (L.front || '') + put('top');
  }
  const lay = (id, list) => stage(LAYOUTS[id], list);

  /* ---------- scenes for the pic widget ---------- */
  S.scene('prp-ball-on', lay('room', [['ball', 'on']]));
  S.scene('prp-ball-under', lay('room', [['ball', 'under']]));
  S.scene('prp-cat-in', lay('room', [['cat', 'in']]));
  S.scene('prp-cat-under', lay('room', [['cat', 'under']]));
  S.scene('prp-cat-on', lay('room', [['cat', 'on']]));
  S.scene('prp-room4', lay('room', [['cat', 'on'], ['ball', 'under']]));
  S.scene('prp-cat-behind', lay('boxcat', [['cat', 'behind']]));
  S.scene('prp-cat-next', lay('boxcat', [['cat', 'nextR']]));
  const TRIOBOX = OPENBOX(28, 108, 60, 42, 12, 10);
  S.scene('prp-trio', ground(150)
    + TRIOBOX.back + put('ball', 58, 123) + TRIOBOX.front
    + TABLE(124, 216, 96, 150) + put('ball', 170, 96)
    + TABLE(238, 326, 96, 150) + put('ball', 282, 150)
    + '<path d="M112 74v76M227 74v76" style="fill:none;stroke:var(--line2);stroke-dasharray:3 4"/>'
    + label(58, 168, 'in') + label(170, 168, 'on') + label(282, 168, 'under'));
  S.scene('prp-front2', '<rect class="soft" x="14" y="96" width="142" height="62" rx="10"/><rect class="soft" x="184" y="96" width="142" height="62" rx="10"/>'
    + put('cat', 244, 114) + BOX(30, 92, 84, 46, 12, 10) + BOX(198, 92, 84, 46, 12, 10) + put('cat', 74, 156)
    + label(78, 170, 'in front of') + label(246, 170, 'behind'));
  S.scene('prp-tree-front', ground(160) + SUN(296, 34) + '<rect class="fill" x="152" y="70" width="36" height="90"/><circle class="dye" cx="170" cy="46" r="42"/>' + S.PERSON(170, 166, 1));
  S.scene('prp-house', ground(160) + TREE(212, 160, 64, 32) + HOUSE + put('cat', 278, 160) + S.PERSON(146, 170, 0.82, { hair: 'long' }));
  const kids = (list) => ground(140) + list.map(([x, name, long]) => S.PERSON(x, 140, 1.1, long ? { hair: 'long' } : {}) + label(x, 164, name)).join('');
  S.scene('prp-kids', kids([[80, 'Ali'], [170, 'Mei', true], [260, 'Ben']]));
  S.scene('prp-kids2', kids([[80, 'Ali'], [170, 'Ben'], [260, 'Mei', true]]));
  const SEA = SUN(36, 30) + '<rect class="soft" x="10" y="98" width="320" height="68" rx="8"/>'
    + '<path class="ink" opacity=".55" d="M14 99q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>'
    + '<path class="ink" d="M168 90V44"/><path class="paper" d="M171 46l34 40h-34z"/><path class="dye" d="M112 90h116l-16 22h-84z"/>'
    + put('bird', 124, 46, { fly: true }) + at(140, 140, FISH, 1.2) + at(184, 154, FISH, 1.2);
  S.scene('prp-sea', SEA);
  S.scene('prp-sea-lab', SEA + label(256, 34, 'above the boat') + label(282, 88, 'on the water') + label(268, 150, 'below the boat'));
  S.scene('prp-shelf', ground(160)
    + '<rect class="dye" x="130" y="62" width="12" height="30"/><rect class="fill" x="144" y="66" width="12" height="26"/><rect class="paper" x="158" y="58" width="12" height="34"/>'
    + '<rect class="paper" x="104" y="92" width="132" height="8" rx="2"/><path class="ink" d="M120 100l10 12M220 100l-10 12"/>'
    + '<circle class="paper" cx="196" cy="42" r="17"/><path class="ink" d="M196 42v-10M196 42l7 4"/>'
    + '<path class="dye" d="M146 128h48l-6 32h-36z"/><path class="ink" d="M150 140h40M152 150h36"/>');
  S.scene('prp-bird-tree', ground(160) + SUN(292, 34) + TREE(170, 160, 96, 32) + put('bird', 176, 48, { fly: true }));
  S.scene('prp-street', ground(140)
    + '<rect class="fill" x="22" y="70" width="88" height="70"/><path class="ink" d="M66 70V34"/><path class="dye" d="M66 36h22l-6 6 6 6H66z"/>'
    + '<rect class="paper" x="32" y="82" width="16" height="14"/><rect class="paper" x="84" y="82" width="16" height="14"/><rect class="paper" x="56" y="110" width="20" height="30"/>'
    + '<rect class="fill" x="138" y="96" width="64" height="44"/><path class="dye" d="M130 98l40-32 40 32z"/><rect class="paper" x="162" y="114" width="16" height="26"/>'
    + TREE(254, 140, 86, 22) + '<rect class="paper" x="282" y="114" width="38" height="6" rx="2"/><path class="ink" d="M288 120v20M314 120v20"/>'
    + label(66, 164, 'school') + label(170, 164, 'Ravi’s house') + label(278, 164, 'park'));
  S.scene('prp-bed', ground(160)
    + '<rect class="paper" x="40" y="62" width="14" height="98" rx="3"/>'
    + '<rect class="fill" x="60" y="116" width="8" height="44"/><rect class="fill" x="282" y="116" width="8" height="44"/>'
    + '<rect class="paper" x="52" y="94" width="244" height="22" rx="4"/><ellipse class="paper" cx="86" cy="88" rx="24" ry="9"/>'
    + '<path class="dye" d="M130 94h166v22H138q-8 0-8-8z"/>'
    + at(150, 160, SHOE) + at(178, 160, SHOE));

  /* ---------- prp-place: tap a ring in the picture to put a thing there ----------
     cfg: layout ('room' | 'boxcat' | 'boxes' | 'house'), thing ('ball' | 'cat' | 'bird'; the layout’s own by default),
          name (what to call the thing), target (the kind of place to choose: on, in, under, next, behind, front,
          between, above), spots (ids of the places to offer; all by default), wrong { placeId: 'message' },
          hideWords (the line does not say where it is; always so in the quiz), static with at and alt (a picture only).
     Every tap moves the thing and the line says where it is now. In ctx.figure or ctx.free mode, or with no
     target, nothing is marked. */
  const MEAN = {
    on: 'On means on top of something and touching it.',
    in: 'In means inside something.',
    under: 'Under means lower down, with something over it.',
    next: 'Next to means at the side of something, close by.',
    behind: 'Behind means on the other side, so part of it is hidden.',
    front: 'In front of means nearer to you, so you can see all of it.',
    between: 'Between means in the middle, with one thing on each side.',
    above: 'Above means higher than something, and not touching it.',
  };
  S.widget('prp-place', (host, cfg, ctx) => {
    const L = LAYOUTS[cfg.layout] || LAYOUTS.room;
    const th = THINGS[cfg.thing] || THINGS[L.thing];
    const name = cfg.name || th.name;
    const spots = (cfg.spots ? cfg.spots.map((id) => L.spots.find((s) => s.id === id)) : L.spots).filter(Boolean);
    const kind = (s) => s.is || s.id;
    const goal = spots.find((s) => kind(s) === cfg.target);
    const live = !cfg.static;
    const marked = live && !ctx.figure && !ctx.free && !cfg.free && !!goal;
    const hide = marked && !!(ctx.quiz || cfg.hideWords);
    let cur = cfg.static ? cfg.at || null : null, locked = false, settled = false;
    const w = el('div', 'prp');
    w.innerHTML = `<div class="prp-stage"><svg class="pic-svg prp-svg" viewBox="0 0 340 172" role="img"></svg>${live ? spots.map((s, k) => `<button type="button" class="prp-spot" data-s="${s.id}" aria-pressed="false" aria-label="Place ${k + 1} of ${spots.length}" style="left:${(s.x / 3.4).toFixed(2)}%;top:${(ringY(s, th) / 1.72).toFixed(2)}%"></button>`).join('') : ''}</div>${live ? '<div class="prp-line" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), lineEl = w.querySelector('.prp-line');
    const btns = [...w.querySelectorAll('.prp-spot')];
    const spotOf = (id) => L.spots.find((s) => s.id === id);
    const where = (s) => `${s.w} ${s.obj}`;
    function words() {
      if (!cur) return `Tap a ring to put the ${esc(name)} there.`;
      if (hide && !settled) return `You put the ${esc(name)} there. Is it ${where(goal)}?`;
      const s = spotOf(cur);
      return `The ${esc(name)} is <span class="prp-w">${s.w}</span> ${s.obj}.`;
    }
    function paint() {
      svg.innerHTML = stage(L, cur ? [[th.key, cur]] : []);
      if (lineEl) lineEl.innerHTML = `<span>${words()}</span>`;
      svg.setAttribute('aria-label', lineEl ? lineEl.textContent : cfg.alt || 'A picture');
      btns.forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === cur)); b.disabled = locked; });
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('.prp-spot');
        if (!b || locked) return;
        cur = b.dataset.s;
        btns.forEach((x) => x.classList.remove('right', 'wrong'));
        w.classList.remove('done');
        S.sfx('tap'); paint(); ctx.changed();
        if (S.pref('readAloud', false)) S.speak(lineEl.textContent);
      });
    }
    paint();
    return {
      speak: () => (lineEl ? lineEl.textContent : cfg.alt || ''),
      ready: () => (marked ? cur != null : true),
      check() {
        if (!marked) return { ok: true };
        const s = spotOf(cur);
        const ok = !!s && kind(s) === cfg.target;
        const b = btns.find((x) => x.dataset.s === cur);
        if (b) b.classList.add(ok ? 'right' : 'wrong');
        if (ok) { settled = true; paint(); b.classList.add('right'); w.classList.add('done'); return { ok: true }; }
        return { ok: false, msg: (cfg.wrong && cfg.wrong[cur]) || `The ${name} is ${where(s)} now. ${MEAN[cfg.target] || ''}`.trim() };
      },
      retry() { cur = null; settled = false; w.classList.remove('done'); btns.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() {
        if (!goal) return;
        cur = goal.id; settled = true; paint();
        btns.forEach((x) => x.classList.toggle('right', x.dataset.s === cur));
        w.classList.add('done');
      },
      lock(on) { locked = !!on; btns.forEach((b) => { b.disabled = locked; }); },
      destroy() {},
    };
  });

  /* ---------- pictures used more than once ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const HOUSE_PIC = pic('prp-house', 'A house. A tree grows on the far side of it, and only its top shows over the roof. A girl stands in front of the house, and a cat sits at its side.');
  const SEA_PIC = pic('prp-sea', 'A boat on the sea. A bird flies high over the boat, and two fish swim in the water lower down.');
  const ROOM4_PIC = pic('prp-room4', 'A table with a cat sitting on top of it, and a ball on the floor below it.');
  const KIDS_PIC = pic('prp-kids', 'Three children stand in a row: Ali, then Mei, then Ben.');
  const NEXT_PIC = pic('prp-cat-next', 'A cat sits at the side of a box.');
  const place = (layout, thing, target, more) => Object.assign({ type: 'prp-place', layout, thing, target }, more || {});

  window.Studio.topic({
    id: 'e-prep', subject: 'english', title: 'Where words: in, on, under',
    unit: 'Grammar',
    blurb: 'Find the words that tell where things are: in, on, under, behind, next to, between and more. Look closely at each picture, then put things in the right place.',
    badge: { name: 'Map reader', glyph: 'step' },
    lessons: [
      {
        id: 'inon', title: 'In, on and under', mins: 5,
        goal: 'Use in, on and under to say where something is.',
        screens: [
          { type: 'choice', fig: pic('prp-ball-on', 'A table with a ball on top of it. An empty box sits on the floor.'),
            ask: 'Where is the ball?', options: ['on the table', 'in the table', 'under the table'], answer: 0,
            wrong: { 1: 'In means inside something. A table top is flat. Can a ball get inside it?', 2: 'Under means lower down, with the table over it. Is the table over the ball?' },
            hint: 'Is the ball touching the top of the table, or the floor?',
            why: 'The ball is on the table. It sits on top, and it touches the table.' },
          { type: 'say', title: 'Where words',
            text: `In, on and under tell us where something is. They are ${term('where words')}. Where words are also called ${term('prepositions')}.`,
            fig: pic('prp-trio', 'Three pictures: a ball in a box, a ball on a table, and a ball under a table.') },
          { type: 'widget', ask: 'Put the ball under the table.', widget: place('room', 'ball', 'under'),
            why: 'The ball is under the table. The table top is over it.' },
          { type: 'choice', fig: pic('prp-cat-in', 'An open box with a cat inside it. Only the cat’s head and ears show over the side of the box.'),
            ask: 'Where is the cat?', options: ['in the box', 'on the box', 'under the box'], answer: 0,
            wrong: { 1: 'On means on top, touching the top. Is the box open or shut? Where is the cat’s body?', 2: 'Under means lower down, with the box over it. Is the box over the cat?' },
            hint: 'Can you see all of the cat? What is hiding its body?',
            why: 'The cat is in the box. In means inside. The sides of the box hide its body.' },
          { type: 'widget', ask: 'Put the ball in the box.', widget: place('room', 'ball', 'in'),
            why: 'The ball is in the box. The sides of the box are all round it.' },
          { type: 'fill', fig: pic('prp-cat-under', 'A cat on the floor below a table.'), template: 'The cat sleeps {0} the table.', bank: ['under', 'on', 'in'], answers: ['under'],
            wrong: { on: 'On would mean the cat is on the table top. Look at where the table top is.', in: 'In means inside. A table has no inside. Look at what is over the cat.' },
            ask: 'Which where word fits?',
            hint: 'Is the cat higher or lower than the table top?',
            why: 'The cat sleeps under the table. The table top is over it.' },
          { type: 'choice', text: 'Mum wants to keep the milk cold.', ask: 'Mum puts the milk … the fridge.', options: ['in', 'on', 'under'], answer: 0, cols: true,
            wrong: { 1: 'On the fridge means on top of it. Would the milk stay cold up there?', 2: 'Under the fridge is the floor below it. Would the milk stay cold there?' },
            hint: 'Where is the cold part of a fridge?',
            why: 'Mum puts the milk in the fridge. In means inside, where it is cold.' },
          { type: 'widget', fig: pic('prp-bed', 'A bed, with a pair of shoes on the floor below it.'), ask: 'Look at the picture. Make the sentence.',
            widget: { type: 'build', words: ['My', 'shoes', 'are', 'under', 'the', 'bed', '.'], extra: ['in'],
              wrong: { in: 'In the bed would mean inside it, with the blanket. Look at where the shoes are.' } },
            why: '“My shoes are under the bed.” The bed is over them.' },
          { type: 'write', fig: pic('prp-cat-on', 'A cat sitting on top of a table.'), ask: 'Where is the cat? Write a sentence. Use the word on.', need: ['on'], min: 3,
            short: 'Add a few more words. Say what the cat is on.',
            example: 'The cat is on the table.',
            hint: 'Start with the cat. Then say where it is.',
            why: 'On tells where the cat is: on top of the table, touching it.' },
        ],
        takeaways: ['A where word tells where something is. It is also called a preposition.', 'In means inside. On means on top and touching.', 'Under means lower down, with something over it.'],
        say: { prompt: 'In your own words: what is the difference between in the box and on the box?', ref: 'In the box means inside it. On the box means on top of it, touching it.' },
      },
      {
        id: 'front', title: 'Behind, in front of and next to', mins: 5,
        goal: 'Say if something is behind, in front of or next to another thing.',
        screens: [
          { type: 'choice', fig: pic('prp-cat-behind', 'A shut box. A cat’s head and ears peep over the top of the box from the far side.'),
            ask: 'Where is the cat?', options: ['behind the box', 'in front of the box', 'in the box'], answer: 0,
            wrong: { 1: 'In front of means nearer to you, so you would see all of the cat. Can you see all of it?', 2: 'In means inside. Look at the top of the box. Is it open?' },
            hint: 'Which part of the cat can you see? What hides the rest?',
            why: 'The cat is behind the box. The box is nearer to you, so it hides most of the cat.' },
          { type: 'say', title: 'In front of and behind',
            text: `${term('In front of')} means nearer to you. ${term('Behind')} means on the other side. Something behind may be partly hidden.`,
            fig: pic('prp-front2', 'Two pictures. In the first, a cat sits in front of a box. In the second, a cat peeps out from behind a box.') },
          { type: 'widget', ask: 'Put the cat in front of the box.', widget: place('boxcat', 'cat', 'front'),
            why: 'The cat is in front of the box. It is nearer to you, so you can see all of it.' },
          { type: 'choice', fig: pic('prp-tree-front', 'A boy stands in front of a tree. He hides part of the trunk.'), text: 'This is Ali.',
            ask: 'Ali is … the tree.', options: ['in front of', 'behind', 'next to'], answer: 0,
            wrong: { 1: 'Behind would mean the tree hides part of Ali. Can you see all of him?', 2: 'Next to means at the side of the tree, close by. Is Ali at its side, or does he hide part of it?' },
            hint: 'Does Ali hide part of the tree, or does the tree hide part of Ali?',
            why: 'Ali is in front of the tree. He is nearer to you, so he hides part of the trunk.' },
          { type: 'widget', text: `${term('Next to')} means at the side of something, close by.`, ask: 'Put the cat next to the box.', widget: place('boxcat', 'cat', 'next'),
            why: 'The cat is next to the box. Either side is next to it. Beside means the same as next to.' },
          { type: 'choice', text: 'Ben sits next to Mei.', ask: 'Which word means the same as next to?', options: ['beside', 'behind', 'between'], answer: 0, cols: true,
            wrong: { 1: 'Behind means on the other side, often hidden. Next to is at the side.', 2: 'Between needs two things, one on each side. Ben sits next to just one person.' },
            hint: 'Which word tells you that Ben is at Mei’s side?',
            why: 'Beside means the same as next to. Ben sits beside Mei.' },
          { type: 'choice', fig: HOUSE_PIC, ask: 'Where is the tree?', options: ['behind the house', 'in front of the house', 'on the house'], answer: 0,
            wrong: { 1: 'In front of would mean the tree is nearer to you and hides part of the house. Which one hides which?', 2: 'On would mean resting on the roof. A tree grows from the ground. Can you see its trunk?' },
            hint: 'Does the house hide part of the tree, or does the tree hide part of the house?',
            why: 'The tree is behind the house. The house is nearer to you, so it hides the trunk and some of the leaves.' },
          { type: 'fill', fig: HOUSE_PIC, template: 'The girl stands {0} the house.', bank: ['in front of', 'behind', 'on'], answers: ['in front of'],
            wrong: { behind: 'Behind would mean the house hides part of the girl. Can you see all of her?', on: 'On would mean standing on the house, up on the roof. Look at her feet.' },
            ask: 'Which where word fits?',
            hint: 'Does the girl hide part of the house?',
            why: 'The girl stands in front of the house. She is nearer to you, so she hides part of the wall.' },
          { type: 'write', fig: NEXT_PIC, ask: 'Write a sentence that says where the cat is. Use next to.', need: ['next'], min: 4,
            short: 'Add a few more words. Where is the cat?',
            example: 'The cat sits next to the box.',
            hint: 'Start with the cat. Then say where it is.',
            why: 'Next to tells where the cat is: at the side of the box.' },
        ],
        takeaways: ['In front of means nearer to you. Behind means on the other side.', 'Look at what hides what: something behind is partly hidden.', 'Next to means at the side, close by. Beside means the same.'],
        say: { prompt: 'In your own words: how can you tell if a cat is behind a box or in front of it?', ref: 'If the cat is behind the box, the box hides part of the cat. If it is in front, you can see all of the cat.' },
      },
      {
        id: 'between', title: 'Between, above and below', mins: 5,
        goal: 'Use between when there is one thing on each side, and above and below for higher and lower.',
        screens: [
          { type: 'choice', fig: KIDS_PIC, ask: 'Where is Mei?', options: ['between Ali and Ben', 'behind Ali and Ben', 'between Ben'], answer: 0,
            wrong: { 1: 'Behind would mean Ali and Ben hide part of Mei. Can you see all of her?', 2: 'Between needs two, one on each side. Who is on Mei’s other side?' },
            hint: 'Who is on each side of Mei?',
            why: 'Mei is between Ali and Ben. She has one of them on each side.' },
          { type: 'say', title: 'Between',
            text: `${term('Between')} means in the middle of two things, with one on each side. Between always needs two.`,
            fig: KIDS_PIC },
          { type: 'widget', ask: 'Put the ball between the boxes.', widget: place('boxes', 'ball', 'between'),
            why: 'The ball is between the boxes. There is a box on each side of it.' },
          { type: 'choice', ask: 'Which sentence is right?', options: ['The cat sits between the two chairs.', 'The cat sits between the chair.', 'The cat sits between.'], answer: 0,
            wrong: { 1: 'Between needs two things. How many chairs are in this sentence?', 2: 'Between what? Between needs two things, and this sentence names none.' },
            hint: 'How many things does between need?',
            why: '“The cat sits between the two chairs.” Between needs two things, one on each side.' },
          { type: 'choice', fig: SEA_PIC, ask: 'Where is the bird?', options: ['above the boat', 'on the boat', 'below the boat'], answer: 0,
            wrong: { 1: 'On would mean the bird is touching the boat, standing on it. Is it touching?', 2: 'Below means lower down. Is the bird higher or lower than the boat?' },
            hint: 'Is the bird higher or lower than the boat? Is it touching the boat?',
            why: 'The bird is above the boat. It is higher than the boat, and it is not touching it.' },
          { type: 'say', title: 'Above and below',
            text: `${term('Above')} means higher than something, not touching it. ${term('Below')} means lower than something. On means touching.`,
            fig: pic('prp-sea-lab', 'The boat on the sea, with words. The bird is above the boat. The boat is on the water. The fish are below the boat.') },
          { type: 'widget', ask: 'Put the bird above the house.', widget: place('house', 'bird', 'above'),
            why: 'The bird is above the house. It is higher than the roof, and it is not touching it.' },
          { type: 'fill', fig: pic('prp-shelf', 'A shelf on a wall with books on it. A clock hangs on the wall, high over the shelf. A basket sits on the floor, lower down.'),
            template: 'The clock is {0} the shelf. The basket is {1} the shelf.', bank: ['above', 'below', 'on'], answers: ['above', 'below'],
            wrong: { on: 'On would mean touching the shelf, like the books. Is it touching?', below: 'Below means lower. Is the clock lower than the shelf?', above: 'Above means higher. Is the basket higher than the shelf?' },
            ask: 'Fill in both gaps.',
            hint: 'Which one is higher than the shelf, and which one is lower?',
            why: 'The clock is above the shelf: higher, and not touching it. The basket is below the shelf: lower down.' },
          { type: 'choice', text: 'Touch your nose. Then touch your mouth.', ask: 'Your mouth is … your nose.', options: ['below', 'above', 'between'], answer: 0, cols: true,
            wrong: { 1: 'Above means higher. Which is higher on your face, your nose or your mouth?', 2: 'Between needs two things, one on each side. How many noses do you have?' },
            hint: 'Which is higher on your face, your nose or your mouth?',
            why: 'Your mouth is below your nose. It is lower down on your face.' },
        ],
        takeaways: ['Between means in the middle, with one thing on each side. It needs two things.', 'Above means higher, not touching. Below means lower.', 'On means touching: the boat is on the water.'],
        say: { prompt: 'In your own words: what is the difference between a bird above the house and a bird on the house?', ref: 'Above the house means higher than it, not touching. On the house means touching it, standing on the roof.' },
      },
      {
        id: 'use', title: 'Where words in sentences', mins: 5,
        goal: 'Find the where word in a sentence, and write sentences that say where things are.',
        screens: [
          { type: 'widget', fig: ROOM4_PIC, ask: 'Tap the where word.',
            widget: { type: 'mark', text: 'The ball is under the table.', answers: [3], what: 'where word',
              notes: { ball: 'Ball is a naming word. Which word tells where the ball is?', is: 'Is joins the words. Which word tells where the ball is?', table: 'Table is a naming word. Which word tells where the ball is?', the: 'Look for the word that tells where the ball is.' } },
            hint: 'Which word tells you where the ball is?',
            why: 'Under is the where word. It tells where the ball is.' },
          { type: 'say', title: 'Where words in a sentence',
            text: 'A where word comes just before the thing it tells about. Some where words have two or three words: next to, in front of.',
            fig: line(`The cat is ${hl('in front of')} the box.`) },
          { type: 'widget', fig: ROOM4_PIC, ask: 'Tap every where word.',
            widget: { type: 'mark', text: 'The cat is on the table, and the ball is under it.', answers: [3, 10], what: 'where word', whats: 'where words',
              notes: { cat: 'Cat is a naming word. Which word tells where the cat is?', ball: 'Ball is a naming word. Which word tells where the ball is?', table: 'Table is a naming word. It names a thing.', it: 'It means the table here. Which word tells where the ball is?', and: 'And joins the two parts. Look for words that tell where.' } },
            hint: 'One word tells where the cat is. One tells where the ball is.',
            why: 'On and under are where words. They tell where the cat and the ball are.' },
          { type: 'widget', fig: pic('prp-bird-tree', 'A bird flies high over a tree.'), ask: 'Look at the picture. Make the sentence.',
            widget: { type: 'build', words: ['The', 'bird', 'flies', 'above', 'the', 'tree', '.'], extra: ['on'],
              wrong: { on: 'On would mean the bird is touching the tree. Look at the picture: is it touching?' } },
            why: '“The bird flies above the tree.” It is higher than the tree, and not touching it.' },
          { type: 'widget', text: '“My cat likes to sleep next to the table,” says Mei.', ask: 'Show where Mei’s cat sleeps.',
            widget: place('room', 'cat', 'next', { name: 'cat' }),
            why: 'Mei’s cat sleeps next to the table, at its side.' },
          { type: 'fill', fig: pic('prp-street', 'A row of three places: a school, then Ravi’s house, then a park.'), template: 'Ravi’s house is {0} the school and the park.', bank: ['between', 'behind', 'on'], answers: ['between'],
            wrong: { behind: 'Behind would mean the school and the park hide part of the house. Can you see all of it?', on: 'On would mean the house sits on top of the school and the park. Look at the picture.' },
            ask: 'Which where word fits?',
            hint: 'What is on each side of Ravi’s house?',
            why: 'Ravi’s house is between the school and the park. There is one on each side of it.' },
          { type: 'fill', text: `${term('Near')} means close to something. Ravi walks to school in two minutes.`, template: 'Ravi lives {0} his school.', bank: ['near', 'under', 'between'], answers: ['near'],
            wrong: { under: 'Under his school would mean below the building. Can a home be there?', between: 'Between needs two things. Only one place is named here.' },
            ask: 'Which where word fits?',
            hint: 'Two minutes is not far. Which word tells that?',
            why: 'Ravi lives near his school. Near means close to it.' },
          { type: 'widget', fig: HOUSE_PIC, ask: 'Make a sentence about the girl.',
            widget: { type: 'build', words: ['The', 'girl', 'is', 'in', 'front', 'of', 'the', 'house', '.'], extra: ['behind'],
              wrong: { behind: 'Behind would mean the house hides part of the girl. Can you see all of her?' } },
            why: '“The girl is in front of the house.” She is nearer to you than the house.' },
          { type: 'write', fig: SEA_PIC, ask: 'Where are the fish? Write a sentence. Use the words fish and boat.', need: ['fish', 'boat'], min: 4,
            short: 'Add a few more words. Where are the fish?',
            example: 'The fish swim below the boat.',
            hint: 'Are the fish higher or lower than the boat?',
            why: 'A where word, like below or under, tells where the fish are.' },
        ],
        takeaways: ['A where word comes just before the thing it tells about: under the table.', 'Some where words have more than one word: next to, in front of.', 'Near means close to something.'],
        say: { prompt: 'In your own words: what does a where word do? Give two where words.', ref: 'A where word tells where something is, like under the table or next to the box.' },
      },
    ],
    keyIdeas: [
      { id: 'where', text: 'A <b>where word</b> tells where something is: in, on, under, behind, next to. Where words are also called prepositions.', say: 'What does a where word tell us?' },
      { id: 'inon', text: '<b>In</b> means inside. <b>On</b> means on top and touching. <b>Under</b> means lower down, with something over it.', say: 'What is the difference between in and on?' },
      { id: 'front', text: '<b>In front of</b> means nearer to you. <b>Behind</b> means on the other side, so it may be partly hidden.', say: 'How can you tell that something is behind?' },
      { id: 'next', text: '<b>Next to</b> means at the side, close by. <b>Beside</b> means the same. <b>Near</b> means close to.', say: 'Which word means the same as next to?' },
      { id: 'between', text: '<b>Between</b> means in the middle, with one thing on each side. It always needs two things.', say: 'How many things does between need?', fig: KIDS_PIC },
      { id: 'above', text: '<b>Above</b> means higher, not touching. <b>Below</b> means lower. <b>On</b> means touching.', say: 'What is the difference between above and on?', fig: SEA_PIC },
    ],
    glossary: [
      { term: 'where word', def: 'A word that tells where something is: in, on, under. Also called a preposition. The cat is under the table.' },
      { term: 'preposition', def: 'Another name for a where word: in, on, under, behind, between.' },
      { term: 'in front of', def: 'Nearer to you than the thing. The girl stands in front of the house.' },
      { term: 'behind', def: 'On the other side of something, often partly hidden. The cat hides behind the box.' },
      { term: 'between', def: 'In the middle of two things, with one on each side. Mei stands between Ali and Ben.' },
      { term: 'above', def: 'Higher than something, and not touching it. The bird flies above the boat.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'inon', fig: pic('prp-ball-under', 'A table, with a ball on the floor below it.'), ask: 'Where is the ball?', options: ['under the table', 'on the table', 'in the table'], answer: 0,
        why: 'The ball is under the table. The table top is over it.' },
      { type: 'choice', lesson: 'inon', ask: 'The fish swim … the tank.', options: ['in', 'on', 'under'], answer: 0, cols: true,
        why: 'The fish swim in the tank. In means inside, in the water.' },
      { type: 'widget', lesson: 'front', ask: 'Put the cat behind the box.', widget: place('boxcat', 'cat', 'behind'),
        why: 'Behind the box, the box hides most of the cat.' },
      { type: 'choice', lesson: 'front', fig: HOUSE_PIC, ask: 'Where is the cat?', options: ['next to the house', 'behind the house', 'in the house'], answer: 0,
        why: 'The cat is next to the house, at its side.' },
      { type: 'choice', lesson: 'between', fig: pic('prp-kids2', 'Three children stand in a row: Ali, then Ben, then Mei.'), ask: 'Who is between Ali and Mei?', options: ['Ben', 'Ali', 'Mei'], answer: 0, cols: true,
        why: 'Ben is between Ali and Mei. He has one of them on each side.' },
      { type: 'choice', lesson: 'between', fig: SEA_PIC, ask: 'Where are the fish?', options: ['below the boat', 'above the boat', 'on the boat'], answer: 0,
        why: 'The fish are below the boat. They are lower down, in the water.' },
      { type: 'fill', lesson: 'between', text: 'The lamp is high up. It does not touch the table.', template: 'The lamp hangs {0} the table.', bank: ['above', 'on', 'in'], answers: ['above'],
        why: 'The lamp hangs above the table: higher than it, and not touching it.' },
      { type: 'widget', lesson: 'use', fig: NEXT_PIC, ask: 'Make a sentence about the picture.',
        widget: { type: 'build', words: ['The', 'cat', 'is', 'next', 'to', 'the', 'box', '.'], extra: ['in'] },
        why: '“The cat is next to the box.” Next to means at its side.' },
    ],
    explain: [
      { q: 'Ali wrote: “The cat is between the box.” What needs fixing? Tell me why.',
        points: ['Between needs two things, one on each side.', 'There is only one box.', 'Use another where word, such as next to or behind, or name two things.'],
        model: 'Between needs two things, one on each side, but there is only one box. Ali could write “The cat is next to the box”, or name two things: “The cat is between the box and the chair.”' },
      { q: 'A bird is flying high over a house. Mei says the bird is on the house. Ravi says it is above the house. Who is right? Tell me why.',
        points: ['Ravi is right.', 'Above means higher, not touching.', 'On would mean the bird is touching the house, standing on the roof.'],
        model: 'Ravi is right. The bird is higher than the house and is not touching it, so it is above the house. On would mean it is touching the house, standing on the roof.' },
    ],
    simulate: [
      { title: 'Ball and table', intro: 'Tap a ring to move the ball. Read where it is now.',
        widget: { type: 'prp-place', layout: 'room', thing: 'ball' },
        prompts: ['Put the ball under the table.', 'Put it in the box, then on the table.', 'Which ring is next to the table?'] },
      { title: 'Cat and box', intro: 'Tap a ring to move the cat. Watch what the box hides.',
        widget: { type: 'prp-place', layout: 'boxcat', thing: 'cat' },
        prompts: ['Hide the cat behind the box.', 'Now put it in front of the box.', 'Find two places that are next to the box.'] },
      { title: 'Put it there', intro: 'Read the sentence. Then put the thing in the right place.',
        screens: [
          { type: 'widget', ask: 'Put the ball on the table.', widget: place('room', 'ball', 'on'), why: 'On the table: on top of it, and touching it.' },
          { type: 'widget', ask: 'Put the cat behind the box.', widget: place('boxcat', 'cat', 'behind'), why: 'Behind the box: the box hides most of the cat.' },
          { type: 'widget', ask: 'Put the ball between the boxes.', widget: place('boxes', 'ball', 'between'), why: 'Between the boxes: there is a box on each side.' },
          { type: 'widget', ask: 'Put the bird above the house.', widget: place('house', 'bird', 'above'), why: 'Above the house: higher than the roof, and not touching it.' },
          { type: 'widget', ask: 'Put the cat under the table.', widget: place('room', 'cat', 'under'), why: 'Under the table: the table top is over the cat.' },
        ] },
    ],
  });
})();
