/* NasLearn · Maths · Shapes and patterns (Primary 2, geometry)
   Flat shapes: rectangle, square, triangle and circle, named by their sides and
   corners whichever way they are turned; the semicircle and the quarter circle;
   making a shape from other shapes, and the shapes that make up a picture.
   Solid shapes: cube, cuboid, cone and cylinder, and things shaped like them
   (a tin, a party hat, a dice, a box). The sphere is left out: it is not in the
   P2 list as far as is known here. Patterns that repeat by shape, colour, size or
   the way a shape is turned, with one or two of these changing at once.

   Topic widgets, registered here (prefix shp):
     shp-shapes   a figure: a row of flat or solid shapes, with letters or names
                  under them, arrows between them, cut lines, marked corners and
                  marked straight sides, or several shapes drawn as one picture.
     shp-spot     tap every shape of one kind in a set, some of them turned. The
                  line counts what is chosen without naming it; a wrong pick gets
                  the note written for that shape.
     shp-make     a shape maker: tap pieces (semicircle, quarter circle, triangle,
                  square, rectangle) onto a board and see what they make. In Play it
                  is free; with target it marks itself. Some pairs fit more than one
                  way (“Fit them another way”).
     shp-pattern  a pattern strip with a gap: tap a choice to fill it. As a figure
                  it draws the strip, with brackets under the part that repeats.
   Colours in patterns are red (shu), blue (ai), gold (kin) and green (ok). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const P = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
  const WORD = ['no', 'a', 'two', 'three', 'four'];

  const NAME = { square: 'square', rect: 'rectangle', tri: 'triangle', tri2: 'triangle', tri3: 'triangle', circle: 'circle', semi: 'semicircle', quarter: 'quarter circle',
    cube: 'cube', cuboid: 'cuboid', cyl: 'cylinder', cone: 'cone' };
  const SOLID = { cube: 'cube', cuboid: 'cuboid', cyl: 'cyl', cone: 'cone', tin: 'cyl', drum: 'cyl', hat: 'cone', ice: 'cone', dice: 'cube', box: 'cuboid', brick: 'cuboid' };
  const group = (k) => SOLID[k] || (/^tri/.test(k) ? 'tri' : k);
  const COLS = { red: 1, blue: 1, gold: 1, green: 1 };

  S.css('m-shape', `
.shp{display:grid;gap:10px;justify-items:center;width:100%}
.shp svg{display:block;width:100%;height:auto;overflow:visible}
.shp-f{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--ink2);stroke-width:2.4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.shp-f.red{fill:color-mix(in srgb,var(--shu) 82%,var(--paper))}
.shp-f.blue{fill:color-mix(in srgb,var(--malay) 82%,var(--paper))}
.shp-f.gold{fill:var(--kin)}
.shp-f.green{fill:color-mix(in srgb,var(--ok) 82%,var(--paper))}
.shp-f.p0{fill:color-mix(in srgb,var(--subj) 34%,var(--paper))}
.shp-f.p1{fill:color-mix(in srgb,var(--kin) 46%,var(--paper))}
.shp-f.p2{fill:color-mix(in srgb,var(--malay) 36%,var(--paper))}
.shp-f.p3{fill:color-mix(in srgb,var(--ok) 36%,var(--paper))}
.shp-edge{fill:none;stroke:var(--subj);stroke-width:5.5;stroke-linecap:round;vector-effect:non-scaling-stroke}
.shp-cut{fill:none;stroke:var(--ink);stroke-width:2.2;stroke-dasharray:6 5;vector-effect:non-scaling-stroke}
.shp-dot{fill:var(--shu)}
.shp-arw{fill:none;stroke:var(--ink3);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.shp-sol{--tc:var(--subj)}
.shp-sol.red{--tc:var(--shu)}.shp-sol.gold{--tc:var(--kin)}.shp-sol.blue{--tc:var(--malay)}.shp-sol.w{--tc:var(--ink3)}
.shp-sol path,.shp-sol ellipse,.shp-sol rect,.shp-sol circle{stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.shp-sol .t1{fill:color-mix(in srgb,var(--tc) 34%,var(--paper))}
.shp-sol .t2{fill:color-mix(in srgb,var(--tc) 16%,var(--paper))}
.shp-sol .t3{fill:color-mix(in srgb,var(--tc) 54%,var(--paper))}
.shp-sol.w .t1{fill:color-mix(in srgb,var(--tc) 12%,var(--paper))}
.shp-sol.w .t2{fill:var(--paper)}
.shp-sol.w .t3{fill:color-mix(in srgb,var(--tc) 26%,var(--paper))}
.shp-sol .shp-hid{fill:none;stroke:var(--ink3);stroke-width:1.5;stroke-dasharray:4 4}
.shp-sol .shp-band{fill:var(--kin)}
.shp-sol .shp-lbl{fill:var(--paper)}
.shp-sol .shp-pip{fill:var(--ink);stroke:none}
.shp-sol .shp-spot{fill:var(--kin);stroke:none}
.shp-sol .shp-pom{fill:var(--kin)}
.shp-sol .shp-skin{fill:var(--paper)}
.shp-sol .shp-zig{fill:none}
.shp-sol .shp-scoop{fill:color-mix(in srgb,var(--shu) 40%,var(--paper))}
.shp-row{display:flex;justify-content:center;align-items:flex-start;gap:8px;width:100%}
.shp-it{flex:0 1 110px;display:grid;justify-items:center;gap:4px;min-width:0}
.shp-arc{flex:0 0 24px;align-self:center}
.shp-lab{font:700 20px/1 var(--text)}
.shp-nm{font-size:15.5px;line-height:1.25;color:var(--ink2);text-align:center}
.shp-grid{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:8px;width:100%;max-width:400px}
.shp-b{appearance:none;display:grid;place-items:center;padding:6px;min-height:92px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);color:inherit;cursor:pointer;touch-action:manipulation;transition:border-color .12s,background .12s,transform .1s}
.shp-b svg{max-width:96px}
.shp-b:hover{border-color:var(--ink3)}
.shp-b:active{transform:scale(.96)}
.shp-b[aria-pressed=true],.shp-ch[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj)}
.shp-b.right,.shp-ch.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper));box-shadow:inset 0 0 0 1.5px var(--ok)}
.shp-b.wrong,.shp-ch.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:inset 0 0 0 1.5px var(--shu)}
.shp-b:focus-visible,.shp-ch:focus-visible,.shp-pc:focus-visible{outline:3px solid var(--subj);outline-offset:2px}
.shp.lock .shp-b,.shp.lock .shp-ch{cursor:default}
.shp-strip,.shp-units{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:4px;width:100%;max-width:calc(var(--n) * 68px)}
.shp-strip{position:relative}
.shp-strip.beads::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:2px solid var(--ink3)}
.shp-cell{position:relative;aspect-ratio:1;display:grid;place-items:center;border-radius:8px}
.shp-cell svg{width:100%;height:100%}
.shp-gap{border:2px dashed var(--subj);background:var(--bg2)}
.shp-gap span{font:700 22px var(--text);color:var(--subj)}
.shp-gap.on{border-style:solid;background:var(--soft)}
.shp-gap.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper))}
.shp-gap.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.shp-units{margin-top:-4px}
.shp-units i{height:12px;border:2.5px solid var(--subj);border-top:0;border-radius:0 0 8px 8px;margin:0 3px}
.shp-chs{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding-top:10px;border-top:1.5px solid var(--line);width:100%}
.shp-ch{appearance:none;width:76px;height:76px;padding:8px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);color:inherit;cursor:pointer;touch-action:manipulation;display:grid;place-items:center;transition:border-color .12s,background .12s,transform .1s}
.shp-ch:active{transform:scale(.95)}
.shp-board{width:100%;max-width:360px;border:2px dashed var(--line2);border-radius:14px;background:var(--bg2);padding:6px;transition:border-color .15s,background .15s}
.shp-board.has{border-style:solid;border-color:var(--subj);background:var(--soft)}
.shp-board.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.shp-board.wrong{border-color:var(--shu)}
.shp-bd{aspect-ratio:13/7;display:grid;place-items:center}
.shp-empty{color:var(--ink3);font-size:16px}
.shp-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.shp-acts:not(:has(button:not([hidden]))){display:none}
.shp-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;padding-top:10px;border-top:1.5px solid var(--line)}
.shp-tlab{width:100%;text-align:center;font:700 15px var(--text);color:var(--ink2)}
.shp-pc{appearance:none;display:grid;justify-items:center;align-content:start;gap:3px;width:88px;min-height:88px;padding:8px 4px 6px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);cursor:pointer;font:700 14.5px/1.15 var(--text);color:var(--ink);touch-action:manipulation;transition:transform .1s}
.shp-pc svg{width:64px;height:50px}
.shp-make .nw-line:empty{display:none}
.shp-pc:active{transform:scale(.95)}
.shp-pc:disabled{opacity:.35;pointer-events:none}
`);

  /* ---------- drawing flat shapes (in a box from −50 to 50) ---------- */
  function flat(k, o) {
    let pts = [], d, edges, bb;
    if (k === 'circle') {
      const r = o.r || 32;
      d = `M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0Z`; edges = []; bb = [-r, -r, r, r];
    } else if (k === 'semi') {
      const r = o.r || 36, h = r / 2;
      d = `M${-r} ${h}A${r} ${r} 0 0 1 ${r} ${h}Z`; pts = [[-r, h], [r, h]]; edges = [[[-r, h], [r, h]]]; bb = [-r, -h, r, h];
    } else if (k === 'quarter') {
      const r = o.r || 50, h = r / 2;
      d = `M${-h} ${h}L${-h} ${-h}A${r} ${r} 0 0 1 ${h} ${h}Z`; pts = [[-h, h], [-h, -h], [h, h]]; edges = [[[-h, -h], [-h, h]], [[-h, h], [h, h]]]; bb = [-h, -h, h, h];
    } else {
      if (k === 'square') { const h = (o.side || 56) / 2; pts = [[-h, -h], [h, -h], [h, h], [-h, h]]; }
      else if (k === 'rect') { const a = (o.w || 80) / 2, b = (o.h || 42) / 2; pts = [[-a, -b], [a, -b], [a, b], [-a, b]]; }
      else if (k === 'tri2') { const a = (o.leg || 56) / 2; pts = [[-a, a], [-a, -a], [a, a]]; }
      else if (k === 'tri3') pts = [[-38, 21], [38, 21], [-12, -21]];
      else { const b = (o.b || 64) / 2, h = (o.ht || 56) / 2; pts = [[-b, h], [b, h], [0, -h]]; }
      d = P(pts);
      edges = pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    }
    return { d, pts, edges, bb };
  }
  const tf = (it) => `translate(${f1(it.x || 0)} ${f1(it.y || 0)})${it.rot ? ` rotate(${it.rot})` : ''}${it.s && it.s !== 1 ? ` scale(${it.s})` : ''}`;
  const line = (a, b, cls) => `<path class="${cls}" d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}"/>`;
  function draw2D(it) {
    const g = flat(it.k, it);
    const [x0, y0, x1, y1] = g.bb, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const cut = { h: [[x0 - 9, cy], [x1 + 9, cy]], v: [[cx, y0 - 9], [cx, y1 + 9]], d: [[x0 - 7, y0 - 7], [x1 + 7, y1 + 7]] }[it.cut];
    return `<g transform="${tf(it)}"><path class="shp-f${it.c ? ' ' + it.c : ''}" d="${g.d}"/>`
      + (it.sides ? g.edges.map(([a, b]) => line(a, b, 'shp-edge')).join('') : '')
      + (cut ? line(cut[0], cut[1], 'shp-cut') : '')
      + (it.marks ? g.pts.map(([x, y]) => `<circle class="shp-dot" cx="${f1(x)}" cy="${f1(y)}" r="4.5"/>`).join('') : '')
      + '</g>';
  }

  /* ---------- drawing solid shapes and things shaped like them ---------- */
  function cuboid(w, h, d) {
    const x0 = -(w + d) / 2, y0 = -(h + d) / 2 + d;
    return {
      x0, y0, w, h, d,
      svg: `<path class="t1" d="${P([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]])}"/>`
        + `<path class="t2" d="${P([[x0, y0], [x0 + d, y0 - d], [x0 + w + d, y0 - d], [x0 + w, y0]])}"/>`
        + `<path class="t3" d="${P([[x0 + w, y0], [x0 + w + d, y0 - d], [x0 + w + d, y0 + h - d], [x0 + w, y0 + h]])}"/>`,
    };
  }
  function cylinder(r, h, ry, extra, top) {
    const yt = -h / 2, yb = h / 2;
    return `<path class="t1" d="M${-r} ${yt}L${-r} ${yb}A${r} ${ry} 0 0 0 ${r} ${yb}L${r} ${yt}Z"/>`
      + `<path class="shp-hid" d="M${-r} ${yb}A${r} ${ry} 0 0 1 ${r} ${yb}"/>`
      + (extra || '')
      + `<ellipse class="${top || 't2'}" cx="0" cy="${yt}" rx="${r}" ry="${ry}"/>`;
  }
  function cone(r, down) {
    const ya = -38, cy = 30, ry = 8;
    if (!down) return `<path class="t1" d="M${-r} ${cy}L0 ${ya}L${r} ${cy}A${r} ${ry} 0 0 1 ${-r} ${cy}Z"/><path class="shp-hid" d="M${-r} ${cy}A${r} ${ry} 0 0 1 ${r} ${cy}"/>`;
    return `<path class="t1" d="M${-r} ${-cy}L0 ${-ya}L${r} ${-cy}Z"/><ellipse class="t2" cx="0" cy="${-cy}" rx="${r}" ry="${ry}"/>`;
  }
  function draw3D(it) {
    const k = it.k;
    let body = '', tone = it.tone || '';
    if (k === 'cube') body = cuboid(46, 46, 16).svg;
    else if (k === 'cuboid') body = cuboid(it.w || 64, it.h || 34, 16).svg;
    else if (k === 'brick') { body = cuboid(66, 26, 14).svg; tone = tone || 'red'; }
    else if (k === 'box') {
      const c = cuboid(40, 58, 14);
      body = c.svg + `<rect class="shp-lbl" x="${c.x0 + 6}" y="${c.y0 + 16}" width="${c.w - 12}" height="18" rx="2"/>`; tone = tone || 'gold';
    } else if (k === 'dice') {
      const c = cuboid(46, 46, 16);
      const pip = (fx, fy) => `<circle class="shp-pip" cx="${f1(c.x0 + c.w * fx)}" cy="${f1(c.y0 + c.h * fy)}" r="4.2"/>`;
      body = c.svg + pip(0.25, 0.25) + pip(0.75, 0.25) + pip(0.5, 0.5) + pip(0.25, 0.75) + pip(0.75, 0.75)
        + `<ellipse class="shp-pip" cx="${f1(c.x0 + c.w / 2 + c.d / 2)}" cy="${f1(c.y0 - c.d / 2)}" rx="4.6" ry="2.2"/>`;
      tone = tone || 'w';
    } else if (k === 'cyl') body = cylinder(it.r || 26, it.h || 52, 8);
    else if (k === 'tin') {
      const r = 24, ry = 7, y1 = -12, y2 = 14;
      body = cylinder(r, 54, ry, `<path class="shp-band" d="M${-r} ${y1}A${r} ${ry} 0 0 0 ${r} ${y1}L${r} ${y2}A${r} ${ry} 0 0 1 ${-r} ${y2}Z"/>`); tone = tone || 'w';
    } else if (k === 'drum') {
      body = cylinder(32, 30, 9, '<path class="shp-zig" d="M-32 -8L-22 12L-11 -8L0 12L11 -8L22 12L32 -8"/>', 'shp-skin'); tone = tone || 'red';
    } else if (k === 'cone') body = cone(28, false);
    else if (k === 'hat') {
      body = cone(24, false) + [[-5, 4], [5, -10], [8, 18], [-11, 22], [0, -22]].map(([x, y]) => `<circle class="shp-spot" cx="${x}" cy="${y}" r="3"/>`).join('') + '<circle class="shp-pom" cx="0" cy="-40" r="6"/>';
      tone = tone || 'blue';
    } else if (k === 'ice') { body = `<g transform="translate(0 8)">${cone(20, true)}<circle class="shp-scoop" cx="0" cy="-36" r="19"/></g>`; tone = tone || 'gold'; }
    return `<g class="shp-sol${tone ? ' ' + tone : ''}" transform="${tf(it)}">${body}</g>`;
  }
  const draw = (it) => (it.k === 'fig' ? `<g transform="${tf(it)}">${it.parts.map(draw).join('')}</g>` : SOLID[it.k] ? draw3D(it) : draw2D(it));
  const cell = (it) => `<svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">${draw(it)}</svg>`;
  /** Enter on one of these buttons acts on the button, not on the lesson's Check button. */
  const keepEnter = (w) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });

  /* ---------- shp-shapes: a row of shapes (figure) ----------
     cfg: items [{ k, rot, s, c (red|blue|gold|green), lab ('A'), name (words under it), cut ('h'|'v'|'d'),
          marks (corner dots), sides (mark the straight sides), size (px), and the size of the shape:
          side, w, h, r, leg, b, ht }], { k: 'arrow' }, { k: 'fig', parts: [items with x, y] }; size (px per shape); alt.
     Flat kinds: square, rect, tri, tri2 (half a square), tri3 (long and thin), circle, semi, quarter.
     Solids: cube, cuboid, cyl, cone; things: tin, drum, hat, ice, dice, box, brick. */
  S.widget('shp-shapes', (host, cfg) => {
    const items = cfg.items || [];
    const size = cfg.size || 110;
    const labs = items.filter((it) => it.lab).map((it) => it.lab);
    const names = items.filter((it) => it.name).map((it) => it.name.replace(/<[^>]+>/g, ''));
    const alt = cfg.alt || (labs.length ? `Shapes labelled ${andList(labs)}` : names.length ? andList(names) : 'A picture of shapes');
    const w = el('div', 'shp shp-fig');
    w.innerHTML = `<div class="shp-row" role="img" aria-label="${esc(alt)}">${items.map((it) => (it.k === 'arrow'
      ? '<div class="shp-arc"><svg viewBox="-16 -50 32 100" aria-hidden="true" focusable="false"><path class="shp-arw" d="M-12 0H11M3 -8L12 0L3 8"/></svg></div>'
      : `<div class="shp-it" style="flex-basis:${it.size || size}px">${cell(it)}${it.lab ? `<b class="shp-lab">${esc(it.lab)}</b>` : ''}${it.name ? `<span class="shp-nm">${it.name}</span>` : ''}</div>`)).join('')}</div>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- shp-spot: tap every shape of one kind ----------
     cfg: items [{ k, rot, s, ..., note (said when this shape is picked but is not the kind) }],
          want (a kind: square, rect, tri, circle, semi, quarter, cube, cuboid, cyl, cone; or a list),
          name, plural, missMsg (said when everything picked is right but some are missed), cols (3). */
  S.widget('shp-spot', (host, cfg, ctx) => {
    const items = cfg.items || [];
    const wantK = [].concat(cfg.want);
    const want = new Set(items.map((it, i) => (wantK.includes(group(it.k)) ? i : -1)).filter((i) => i >= 0));
    const marked = !(ctx.free || cfg.free);
    const name = cfg.name || NAME[wantK[0]] || 'shape', plural = cfg.plural || `${name}s`;
    const sel = new Set();
    let locked = false;
    const START = 'Tap a shape to choose it. Tap it again to let it go.';
    const w = el('div', 'shp shp-spot');
    w.innerHTML = `<div class="shp-grid" style="--c:${cfg.cols || 3}" role="group" aria-label="Shapes to choose from">${items.map((it, i) => `<button type="button" class="shp-b" data-i="${i}" aria-pressed="false" aria-label="Shape ${i + 1}">${cell(it)}</button>`).join('')}</div><div class="nw-note" aria-live="polite">${START}</div>`;
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.shp-b')], note = w.querySelector('.nw-note');
    const count = () => (sel.size === 0 ? 'None are chosen now.' : sel.size === 1 ? '1 is chosen.' : `${sel.size} are chosen.`);
    const paint = () => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(sel.has(i))));
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.shp-b');
      if (!b || locked) return;
      const i = +b.dataset.i;
      if (sel.has(i)) { sel.delete(i); note.textContent = `You let a shape go. ${count()}`; } else { sel.add(i); note.textContent = `You chose a shape. ${count()}`; }
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      S.sfx('tap'); paint(); ctx.changed();
    });
    keepEnter(w);
    return {
      speak: () => START,
      ready: () => !marked || sel.size > 0,
      check() {
        if (!marked) return { ok: true };
        const extra = [...sel].filter((i) => !want.has(i)), miss = [...want].filter((i) => !sel.has(i));
        if (!extra.length && !miss.length) { btns.forEach((b, i) => b.classList.toggle('right', want.has(i))); return { ok: true }; }
        extra.forEach((i) => btns[i].classList.add('wrong'));
        if (extra.length === 1) return { ok: false, msg: items[extra[0]].note || `One shape you chose is not a ${name}. It is marked.` };
        if (extra.length > 1) return { ok: false, msg: `${extra.length} shapes you chose are not ${plural}. They are marked.` };
        return { ok: false, msg: cfg.missMsg || `Everything you chose is a ${name}. There ${miss.length === 1 ? 'is 1 more' : `are ${miss.length} more`} to find.` };
      },
      retry() { btns.forEach((b, i) => { if (b.classList.contains('wrong')) sel.delete(i); b.classList.remove('right', 'wrong'); }); paint(); note.textContent = `${START} ${count()}`; },
      reveal() { sel.clear(); want.forEach((i) => sel.add(i)); paint(); btns.forEach((b, i) => { b.classList.remove('wrong'); b.classList.toggle('right', want.has(i)); }); note.textContent = ''; },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- shp-make: put pieces together to make a shape ----------
     cfg: tray (pieces to use: semi, quarter, tri, square, rect), target (circle, semi, tri, square, rect),
          count (use exactly this many pieces), answer (pieces Show me puts on the board), start.
     Free in Play (ctx.free): nothing is marked. */
  const PIECE = { semi: ['semicircle', 'semicircles', 80], quarter: ['quarter circle', 'quarter circles', 40], tri: ['triangle', 'triangles', 60], square: ['square', 'squares', 60], rect: ['rectangle', 'rectangles', 60] };
  const PORDER = ['semi', 'quarter', 'tri', 'square', 'rect'];
  const RES = { circle: 'circle', semi: 'semicircle', tri: 'triangle', square: 'square', rect: 'rectangle' };
  // Pieces sorted by name, joined with commas. Each way of fitting them: [kind, x, y, turn].
  const COMBOS = {
    'semi,semi': [{ name: 'circle', parts: [['semi', 0, -20], ['semi', 0, 20, 180]] }],
    'quarter,quarter': [{ name: 'semi', parts: [['quarter', -20, 0, 270], ['quarter', 20, 0]] }],
    'quarter,quarter,quarter,quarter': [{ name: 'circle', parts: [['quarter', 20, -20], ['quarter', -20, -20, 270], ['quarter', -20, 20, 180], ['quarter', 20, 20, 90]] }],
    'quarter,quarter,semi': [{ name: 'circle', parts: [['semi', 0, -20], ['quarter', -20, 20, 180], ['quarter', 20, 20, 90]] }],
    'tri,tri': [{ name: 'square', parts: [['tri', 0, 0], ['tri', 0, 0, 180]] }, { name: 'tri', say: 'a bigger triangle', parts: [['tri', -30, 0, 270], ['tri', 30, 0]] }],
    'square,square': [{ name: 'rect', parts: [['square', -30, 0], ['square', 30, 0]] }, { name: 'rect', say: 'a rectangle standing up', parts: [['square', 0, -30], ['square', 0, 30]] }],
    'rect,rect': [{ name: 'square', parts: [['rect', 0, -15], ['rect', 0, 15]] }, { name: 'rect', say: 'a longer rectangle', parts: [['rect', -30, 0], ['rect', 30, 0]] }],
    'rect,square': [{ name: 'rect', parts: [['square', 0, -15], ['rect', 0, 30]] }],
    'square,square,square': [{ name: 'rect', say: 'a long rectangle', parts: [['square', -60, 0], ['square', 0, 0], ['square', 60, 0]] }],
    'square,square,square,square': [{ name: 'square', say: 'a bigger square', parts: [['square', -30, -30], ['square', 30, -30], ['square', -30, 30], ['square', 30, 30]] },
      { name: 'rect', say: 'a very long rectangle', parts: [['square', -90, 0], ['square', -30, 0], ['square', 30, 0], ['square', 90, 0]] }],
    'square,tri,tri': [{ name: 'rect', parts: [['square', -30, 0], ['tri', 30, 0], ['tri', 30, 0, 180]] }],
    'rect,rect,square': [{ name: 'rect', parts: [['rect', -30, -15], ['rect', -30, 15], ['square', 30, 0]] }],
    'rect,tri,tri': [{ name: 'rect', parts: [['tri', 0, -15], ['tri', 0, -15, 180], ['rect', 0, 30]] }],
  };
  const pieceItem = (k, x, y, rot, c) => ({ k: k === 'tri' ? 'tri2' : k, leg: 60, r: 40, side: 60, w: 60, h: 30, x, y, rot: rot || 0, c });
  const piecesSaid = (list) => andList(PORDER.filter((k) => list.includes(k)).map((k) => { const n = list.filter((q) => q === k).length; return n === 1 ? `a ${PIECE[k][0]}` : `${WORD[n]} ${PIECE[k][1]}`; }));
  S.widget('shp-make', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const marked = !free && cfg.target != null;
    const tray = cfg.tray || PORDER;
    const T = cfg.target, MAX = 4;
    let pieces = (cfg.start || []).slice(), alt = 0, locked = false;
    const w = el('div', 'shp shp-make');
    w.innerHTML = `<div class="shp-board"><div class="shp-bd"></div></div>
      <div class="nw-line" aria-live="polite"></div>
      <div class="nw-note" aria-live="polite"></div>
      <div class="shp-acts"><button type="button" class="btn small" data-alt hidden>Fit them another way</button><button type="button" class="btn small" data-out hidden>Take one out</button><button type="button" class="btn small quiet" data-clear hidden>Start again</button></div>
      <div class="shp-tray" role="group" aria-label="Pieces"><div class="shp-tlab">Tap a piece to put it on the board.</div>${tray.map((k) => `<button type="button" class="shp-pc" data-add="${k}" aria-label="Put in a ${PIECE[k][0]}"><svg viewBox="-42 -42 84 84" aria-hidden="true" focusable="false">${draw2D(pieceItem(k, 0, 0, 0, 'p0'))}</svg><span>${PIECE[k][0]}</span></button>`).join('')}</div>`;
    host.appendChild(w);
    const board = w.querySelector('.shp-board'), bd = w.querySelector('.shp-bd'), res = w.querySelector('.nw-line'), note = w.querySelector('.nw-note');
    const bAlt = w.querySelector('[data-alt]'), bOut = w.querySelector('[data-out]'), bClr = w.querySelector('[data-clear]');
    const arrs = () => (pieces.length > 1 ? COMBOS[pieces.slice().sort().join(',')] || null : null);
    const made = () => { const a = arrs(); return a ? a[alt % a.length] : null; };
    function sentence() {
      if (!pieces.length) return '';
      if (pieces.length === 1) return `${cap(piecesSaid(pieces))} is on the board.`;
      const m = made();
      return m ? `${cap(piecesSaid(pieces))} make ${m.say || `a ${RES[m.name]}`}.` : 'These pieces do not fit together into one of our shapes.';
    }
    function paint() {
      const m = made();
      if (!pieces.length) bd.innerHTML = '<span class="shp-empty">The board is empty.</span>';
      else {
        let parts;
        if (m) parts = m.parts.map(([k, x, y, rot], i) => draw2D(pieceItem(k, x, y, rot, `p${i}`)));
        else {
          const ws = pieces.map((k) => PIECE[k][2]), gap = 14, tot = ws.reduce((s, v) => s + v, 0) + gap * (ws.length - 1);
          let x = -tot / 2;
          parts = [`<g transform="scale(${f1(Math.min(1, 236 / tot))})">`, ...pieces.map((k, i) => { const cx = x + ws[i] / 2; x += ws[i] + gap; return draw2D(pieceItem(k, cx, 0, 0, `p${i}`)); }), '</g>'];
        }
        bd.innerHTML = `<svg viewBox="-130 -70 260 140" role="img" aria-label="${esc(sentence())}">${parts.join('')}</svg>`;
      }
      board.classList.toggle('has', pieces.length > 0);
      res.textContent = sentence();
      const a = arrs();
      bAlt.hidden = !(a && a.length > 1); bOut.hidden = !pieces.length; bClr.hidden = pieces.length < 2;
      [bAlt, bOut, bClr].forEach((b) => { b.disabled = locked; });
      w.querySelectorAll('[data-add]').forEach((b) => { b.disabled = locked || pieces.length >= MAX; });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const add = ev.target.closest('[data-add]'), act = ev.target.closest('[data-out],[data-clear],[data-alt]');
      if (add) {
        if (pieces.length >= MAX) return;
        const k = add.dataset.add;
        pieces.push(k); alt = 0;
        note.textContent = pieces.length >= MAX ? `You put in a ${PIECE[k][0]}. The board is full now.` : `You put in a ${PIECE[k][0]}.`;
      } else if (act && act.hasAttribute('data-out')) { const k = pieces.pop(); alt = 0; note.textContent = `You took out a ${PIECE[k][0]}.`; }
      else if (act && act.hasAttribute('data-clear')) { pieces = []; alt = 0; note.textContent = 'You took every piece off the board.'; }
      else if (act && act.hasAttribute('data-alt')) { alt++; note.textContent = 'You fitted the pieces another way.'; }
      else return;
      S.sfx('tap'); board.classList.remove('right', 'wrong'); paint(); ctx.changed();
      const now = add || act;
      if (now.hidden || now.disabled) { const f = w.querySelector('[data-add]:not(:disabled)') || bOut; if (f && !f.hidden) f.focus({ preventScroll: true }); }
    });
    keepEnter(w);
    function answer() {
      if (cfg.answer) return cfg.answer.slice();
      const key = Object.keys(COMBOS).find((q) => { const ks = q.split(','); return ks.every((k) => tray.includes(k)) && (!cfg.count || ks.length === cfg.count) && COMBOS[q].some((a) => a.name === T); });
      return key ? key.split(',') : [];
    }
    paint();
    return {
      speak: () => sentence() || 'The board is empty.',
      ready: () => !marked || pieces.length > 0,
      check() {
        if (!marked) return { ok: true };
        const m = made();
        let msg = '';
        if (pieces.length < 2) msg = 'That is only one piece. Join another piece to it.';
        else if (!m) msg = 'These pieces do not fit together into one of our shapes. Take one out and try another.';
        else if (m.name !== T) msg = `${sentence()} The task is to make a ${RES[T]}.`;
        else if (cfg.count && pieces.length !== cfg.count) msg = `That makes a ${RES[T]}, but with ${pieces.length} pieces. Can you do it with ${cfg.count}?`;
        board.classList.toggle('right', !msg); board.classList.toggle('wrong', !!msg);
        return msg ? { ok: false, msg } : { ok: true };
      },
      retry() { board.classList.remove('wrong'); },
      reveal() {
        if (!marked) return;
        pieces = answer(); const a = arrs(); alt = a ? Math.max(0, a.findIndex((q) => q.name === T)) : 0;
        note.textContent = ''; paint(); board.classList.add('right');
      },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- shp-pattern: what comes next ----------
     cfg: seq ['circle', 'tri red', 'circle small', 'semi 180', '?', ...] (kind, colour, big or small, turn;
          '?' is the gap), choices [same], answer (index in choices), wrong { index: 'message' },
          noun ('bead': said in place of the shape's name), beads (a thread behind the row),
          unit (as a figure: brackets under each part that repeats), static. */
  const TURN = {
    tri: { 0: 'pointing up', 90: 'pointing right', 180: 'pointing down', 270: 'pointing left' },
    semi: { 0: 'with its flat side down', 90: 'with its flat side on the left', 180: 'with its flat side up', 270: 'with its flat side on the right' },
    quarter: { 0: 'with its corner at the bottom left', 90: 'with its corner at the top left', 180: 'with its corner at the top right', 270: 'with its corner at the bottom right' },
  };
  function parse(spec) {
    if (spec == null || spec === '?') return null;
    if (typeof spec === 'object') return spec;
    const o = { k: 'circle', rot: 0 };
    String(spec).split(/\s+/).forEach((t) => {
      if (NAME[t]) o.k = t;
      else if (COLS[t]) o.c = t;
      else if (t === 'big' || t === 'small') o.size = t;
      else if (/^\d+$/.test(t)) o.rot = +t % 360;
    });
    return o;
  }
  const look = (o) => Object.assign({}, o, { s: o.size === 'big' ? 1 : o.size === 'small' ? 0.55 : 0.86 });
  S.widget('shp-pattern', (host, cfg, ctx) => {
    const live = !cfg.static && !ctx.figure;
    const seq = cfg.seq.map(parse), n = seq.length;
    const choices = (cfg.choices || []).map(parse);
    const all = seq.concat(choices).filter(Boolean);
    const turns = new Set(all.map((o) => o.rot)).size > 1;
    const say = (o, a) => {
      const t = turns && TURN[group(o.k)] ? ` ${TURN[group(o.k)][o.rot]}` : '';
      return `${a ? 'a ' : ''}${[o.size, o.c, cfg.noun || NAME[o.k]].filter(Boolean).join(' ')}${t}`;
    };
    const order = live ? S.shuffled(choices, cfg.seq.join('|')) : [];
    let pick = null, locked = false;
    const units = cfg.unit && !live ? `<div class="shp-units" style="--n:${n}" aria-hidden="true">${Array.from({ length: Math.floor(n / cfg.unit) }, () => `<i style="grid-column:span ${cfg.unit}"></i>`).join('')}</div>` : '';
    const w = el('div', `shp shp-pat${live ? '' : ' shp-fig'}`);
    w.innerHTML = `<div class="shp-strip${cfg.beads ? ' beads' : ''}" style="--n:${n}" role="img" aria-label="${esc(seq.map((o) => (o ? say(o) : 'a gap')).join(', '))}">${seq.map((o) => (o ? `<div class="shp-cell">${cell(look(o))}</div>` : '<div class="shp-cell shp-gap"><span>?</span></div>')).join('')}</div>${units}`
      + (live ? `<div class="nw-note" aria-live="polite">Tap a shape below to put it in the gap.</div><div class="shp-chs" role="group" aria-label="Shapes to choose from">${order.map(([o, i]) => `<button type="button" class="shp-ch" data-i="${i}" aria-pressed="false" aria-label="${esc(say(o, true))}">${cell(look(o))}</button>`).join('')}</div>` : '');
    host.appendChild(w);
    const gapEl = w.querySelector('.shp-gap'), note = w.querySelector('.nw-note'), btns = [...w.querySelectorAll('.shp-ch')];
    function paint() {
      if (!gapEl) return;
      gapEl.innerHTML = pick == null ? '<span>?</span>' : cell(look(choices[pick]));
      gapEl.classList.toggle('on', pick != null);
      btns.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === pick)));
    }
    const clear = () => { if (gapEl) gapEl.classList.remove('right', 'wrong'); btns.forEach((b) => b.classList.remove('right', 'wrong')); };
    if (live) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('.shp-ch');
        if (!b || locked) return;
        pick = +b.dataset.i; clear();
        note.textContent = `You put ${say(choices[pick], true)} in the gap.`;
        S.sfx('tap'); paint(); ctx.changed();
      });
      keepEnter(w);
    }
    function auto(i) {
      const a = choices[i], b = choices[cfg.answer];
      if (a.k !== b.k) return 'Look at the shapes along the row. Which shape comes next?';
      if ((a.c || '') !== (b.c || '')) return 'The shape is right. Look at the colours along the row.';
      if ((a.size || '') !== (b.size || '')) return 'The shape is right. Look at the sizes along the row.';
      return 'The shape is right. Look at the way each shape is turned.';
    }
    return {
      speak: () => `The row: ${seq.map((o) => (o ? say(o) : 'a gap')).join(', ')}.${live ? ` The shapes to choose from: ${order.map(([o]) => say(o, true)).join(', ')}.` : ''}`,
      ready: () => !live || pick != null,
      check() {
        if (!live) return { ok: true };
        const ok = pick === cfg.answer;
        gapEl.classList.add(ok ? 'right' : 'wrong');
        const b = btns.find((x) => +x.dataset.i === pick); if (b) b.classList.add(ok ? 'right' : 'wrong');
        return ok ? { ok } : { ok, msg: (cfg.wrong && cfg.wrong[pick]) || auto(pick) };
      },
      retry() { pick = null; clear(); paint(); if (note) note.textContent = 'Tap a shape below to put it in the gap.'; },
      reveal() { if (!live) return; pick = cfg.answer; clear(); paint(); gapEl.classList.add('right'); const b = btns.find((x) => +x.dataset.i === pick); if (b) b.classList.add('right'); note.textContent = ''; },
      lock(v) { locked = !!v; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- figures used below ---------- */
  const fig = (items, more) => Object.assign({ type: 'shp-shapes', items }, more || {});
  const pat = (seq, more) => Object.assign({ type: 'shp-pattern', static: true, seq }, more || {});
  const spot = (want, items, more) => ({ type: 'shp-spot', want, items, ...(more || {}) });
  const NOT4 = 'That shape has 4 sides. Run your finger round it and count.';
  const ICE = { k: 'fig', parts: [{ k: 'tri', rot: 180, y: 20, b: 60, ht: 52, c: 'gold' }, { k: 'semi', r: 30, y: -21, c: 'red' }] };
  const HOUSE = { k: 'fig', parts: [{ k: 'square', side: 56, y: 18 }, { k: 'tri', b: 72, ht: 36, y: -28, c: 'red' }] };

  window.Studio.topic({
    id: 'm-shape', subject: 'maths', title: 'Shapes and patterns',
    unit: 'Geometry',
    blurb: 'Name flat shapes by their sides and corners, whichever way they are turned. Make shapes from other shapes, find solid shapes around you, and say what comes next in a pattern.',
    badge: { name: 'Shape spotter', glyph: 'star' },
    lessons: [
      {
        id: 'flat', title: 'Flat shapes', mins: 5,
        goal: 'Name triangles, squares, rectangles and circles by their sides and corners, whichever way they are turned.',
        screens: [
          { type: 'widget', text: 'Run your finger round each shape. Count its straight sides.', ask: 'Tap every shape that has 3 sides.',
            widget: spot('tri', [
              { k: 'tri' },
              { k: 'square', side: 50, note: NOT4 },
              { k: 'tri', rot: 180, s: 0.8 },
              { k: 'circle', note: 'That shape is round. It has no straight sides at all.' },
              { k: 'rect', note: NOT4 },
              { k: 'tri3' },
            ], { missMsg: 'Everything you chose has 3 sides. There is more to find. Look at every shape, whichever way it points.' }),
            hint: 'Count the straight sides of each shape.',
            why: 'Each of these has 3 straight sides and 3 corners, even the one that points down and the long thin one.' },
          { type: 'say', title: 'Sides and corners',
            text: `A ${term('side')} is a straight edge. A ${term('corner')} is where two sides meet. A shape with 3 sides and 3 corners is a ${term('triangle')}.`,
            fig: fig([{ k: 'tri', marks: true }], { size: 150, alt: 'A triangle with its 3 corners marked' }) },
          { type: 'choice', fig: fig([{ k: 'square', side: 62, lab: 'A' }, { k: 'rect', w: 90, h: 40, lab: 'B' }]),
            ask: 'Both shapes have 4 sides and 4 corners. In which shape are all 4 sides the same length?', options: ['A', 'B'], answer: 0, keep: true, cols: true, big: true,
            wrong: { 1: 'Shape B has 2 long sides and 2 short sides, so its sides are not all the same length.' },
            hint: 'Trace each side with your finger. Are some longer than others?',
            why: 'All 4 sides of shape A are the same length. Shape B has 2 long sides and 2 short sides.' },
          { type: 'say', title: 'Squares and rectangles',
            text: `A ${term('square')} has 4 sides, all the same length. A ${term('rectangle')} has 4 sides too: 2 long sides and 2 short sides. Both have 4 corners.`,
            fig: fig([{ k: 'square', side: 62, name: 'square' }, { k: 'rect', w: 90, h: 40, name: 'rectangle' }]) },
          { type: 'choice', text: `A ${term('circle')} is round.`, fig: fig([{ k: 'circle', r: 36 }], { size: 130, alt: 'A circle' }),
            ask: 'How many corners does a circle have?', options: ['0', '1', '4'], answer: 0, cols: true, big: true,
            wrong: { 1: 'Run your finger all the way round. Do you stop at a corner anywhere?', 2: 'Corners are where two straight sides meet. Does a circle have any straight sides?' },
            hint: 'Run your finger round the edge of the circle.',
            why: 'A circle has no corners and no straight sides. Its edge is one curved line.' },
          { type: 'widget', text: 'Some of these shapes are turned.', ask: 'Tap every square.',
            widget: spot('square', [
              { k: 'square', side: 52 },
              { k: 'rect', w: 86, h: 44, note: 'That shape has 2 long sides and 2 short sides. A square has 4 sides the same length.' },
              { k: 'square', side: 50, rot: 45 },
              { k: 'tri', note: 'That shape has 3 sides. A square has 4.' },
              { k: 'square', side: 42, rot: 20 },
              { k: 'rect', w: 80, h: 36, rot: 45, note: 'That shape is turned, but it still has 2 long sides and 2 short sides. A square has 4 sides the same length.' },
            ], { missMsg: 'Everything you chose is a square. There is more to find. A square can be turned any way.' }),
            hint: 'Look for 4 sides that are all the same length, whichever way the shape is turned.',
            why: 'Each square has 4 sides the same length and 4 corners. Turning it does not change that.' },
          { type: 'choice', text: 'Ali says this is not a triangle, because it points down.', fig: fig([{ k: 'tri', rot: 180 }], { size: 130, alt: 'A triangle pointing down' }),
            ask: 'Is Ali right?', options: ['No. It is still a triangle.', 'Yes. A triangle must point up.'], answer: 0, keep: true,
            wrong: { 1: 'Count its sides and corners. Does pointing down change how many there are?' },
            hint: 'Count the sides and the corners.',
            why: 'It has 3 sides and 3 corners, so it is a triangle. A triangle can point any way.' },
          { type: 'number', text: 'Here are a triangle and a rectangle.', fig: fig([{ k: 'tri' }, { k: 'rect', w: 84, h: 46 }], { alt: 'A triangle and a rectangle' }),
            ask: 'How many corners do they have altogether?', answer: 7,
            wrong: { 3: 'That is only the triangle. Add the corners of the rectangle too.', 4: 'That is only the rectangle. Add the corners of the triangle too.', 6: 'Count the corners of the rectangle again.', 8: 'Count the corners of the triangle again.', 2: 'That is how many shapes there are. Count their corners.' },
            hint: 'Count the corners of each shape, then add.',
            why: 'A triangle has 3 corners and a rectangle has 4. 3 + 4 = 7.' },
          { type: 'choice', text: 'A floor tile has 4 sides. Every side is 30 cm long.',
            ask: 'What shape is the tile?', options: ['a square', 'a rectangle', 'a triangle'], answer: 0,
            wrong: { 1: 'A rectangle has 4 sides too, but 2 are long and 2 are short. Is this tile like that?', 2: 'A triangle has 3 sides. This tile has 4.' },
            hint: 'Are all its sides the same length? Which shape is like that?',
            why: 'It has 4 sides, all the same length, so it is a square.' },
        ],
        takeaways: ['A triangle has 3 sides and 3 corners.', 'A square has 4 sides, all the same length. A rectangle has 2 long sides and 2 short sides.', 'Turning a shape does not change it.'],
        say: { prompt: 'In your own words: how do you know a shape is a square?', ref: 'It has 4 sides that are all the same length, and 4 corners. It is a square whichever way it is turned.' },
      },
      {
        id: 'parts', title: 'Semicircles and quarter circles', mins: 5,
        goal: 'Name semicircles and quarter circles, and put shapes together to make new shapes.',
        screens: [
          { type: 'choice', text: 'A circle is cut along the dashed line into 2 pieces.',
            fig: fig([{ k: 'circle', r: 34, cut: 'h' }, { k: 'arrow' }, { k: 'fig', parts: [{ k: 'semi', r: 34, y: -22 }, { k: 'semi', r: 34, y: 22, rot: 180 }] }], { alt: 'A circle cut across the middle, and the 2 pieces pulled apart' }),
            ask: 'What part of the circle is each piece?', options: ['One half', 'One quarter', 'The whole circle'], answer: 0,
            wrong: { 1: 'It takes 4 quarters to make a whole. How many pieces make this circle?', 2: 'Each piece is only part of the circle. How many pieces make the whole?' },
            hint: 'Count the pieces. Are they the same size?',
            why: 'The 2 pieces are the same size, so each one is half of the circle.' },
          { type: 'say', title: 'Semicircles',
            text: `Half of a circle is a ${term('semicircle')}. It has 1 straight side and 1 curved side.`,
            fig: fig([{ k: 'semi', r: 40, sides: true }], { size: 150, alt: 'A semicircle with its straight side marked' }) },
          { type: 'choice', text: 'Now cut a semicircle in half.',
            fig: fig([{ k: 'semi', r: 38, cut: 'v' }, { k: 'arrow' }, { k: 'fig', parts: [{ k: 'quarter', r: 38, x: -23, rot: 270 }, { k: 'quarter', r: 38, x: 23 }] }], { alt: 'A semicircle cut down the middle, and the 2 small pieces pulled apart' }),
            ask: 'How many of these small pieces make a whole circle?', options: ['2', '3', '4'], answer: 2, cols: true, big: true,
            wrong: { 0: 'Two of them make a semicircle. How many make the whole circle?', 1: 'Picture the small pieces fitted round the middle of a circle. Is there room for one more?' },
            hint: 'A circle is 2 semicircles. Each semicircle is 2 small pieces.',
            why: '2 small pieces make a semicircle, and 2 semicircles make a circle. So 4 small pieces make a circle.' },
          { type: 'say', title: 'Quarter circles',
            text: `Each small piece is a quarter of a circle. It is called a ${term('quarter circle')}. It has 2 straight sides and 1 curved side.`,
            fig: fig([{ k: 'quarter', r: 58, sides: true }], { size: 140, alt: 'A quarter circle with its 2 straight sides marked' }) },
          { type: 'widget', text: 'Look at the sides of each shape.', ask: 'Tap every semicircle.',
            widget: spot('semi', [
              { k: 'semi', r: 38 },
              { k: 'quarter', r: 52, note: 'That shape has 2 straight sides. A semicircle has only 1.' },
              { k: 'semi', r: 34, rot: 90 },
              { k: 'circle', r: 30, note: 'That is a whole circle. A semicircle is half of one.' },
              { k: 'semi', r: 38, rot: 180 },
              { k: 'tri', note: 'That shape has 3 straight sides and no curved side.' },
            ], { missMsg: 'Everything you chose is a semicircle. There is more to find. A semicircle can be turned any way.' }),
            hint: 'Look for 1 straight side and 1 curved side.',
            why: 'Each one is half a circle, with 1 straight side and 1 curved side, whichever way it is turned.' },
          { type: 'widget', text: 'Tap a piece to put it on the board.', ask: 'Make a circle.',
            widget: { type: 'shp-make', tray: ['semi', 'quarter', 'tri'], target: 'circle', answer: ['semi', 'semi'] },
            hint: 'Which pieces are parts of a circle?',
            why: 'Two semicircles make a circle. Four quarter circles make a circle too.' },
          { type: 'widget', ask: 'Make a square with 2 pieces.',
            widget: { type: 'shp-make', tray: ['semi', 'quarter', 'tri'], target: 'square', count: 2, answer: ['tri', 'tri'] },
            hint: 'A square has only straight sides. Which piece has only straight sides?',
            why: 'Two triangles like these fit together to make a square.' },
          { type: 'choice', text: 'Here is a picture of an ice cream.', fig: fig([ICE], { size: 140, alt: 'A picture of an ice cream made of shapes' }),
            ask: 'Which shapes make this picture?', options: ['a triangle and a semicircle', 'a triangle and a circle', 'a rectangle and a semicircle'], answer: 0,
            wrong: { 1: 'Look at the top. Is it a whole circle, or part of one?', 2: 'Look at the bottom. Count its sides.' },
            hint: 'Look at the top and the bottom, one at a time.',
            why: 'The bottom is a triangle pointing down. The top is a semicircle.' },
          { type: 'choice', text: 'Nas cuts a square sandwich from corner to corner, along the dashed line.', fig: fig([{ k: 'square', side: 64, cut: 'd' }], { size: 130, alt: 'A square cut from corner to corner' }),
            ask: 'What shapes does she get?', options: ['2 triangles', '2 rectangles', '2 squares'], answer: 0,
            wrong: { 1: 'That would be a cut straight across the middle. This cut goes from corner to corner.', 2: 'Each piece is half of the square. Count the sides of one piece.' },
            hint: 'Count the sides of one piece.',
            why: 'Each piece has 3 sides and 3 corners, so she gets 2 triangles.' },
        ],
        takeaways: ['Half of a circle is a semicircle: 1 straight side and 1 curved side.', 'A quarter circle has 2 straight sides and 1 curved side.', 'Shapes can make new shapes: two semicircles make a circle.'],
        say: { prompt: 'In your own words: how can you make a circle from other shapes?', ref: 'Put two semicircles together. Four quarter circles make a circle too.' },
      },
      {
        id: 'solid', title: 'Solid shapes', mins: 5,
        goal: 'Name cubes, cuboids, cones and cylinders, and find them in things around us.',
        screens: [
          { type: 'choice', text: 'Nas stands a tin on paper and draws round the bottom.', fig: fig([{ k: 'tin', s: 1.2 }], { size: 130, alt: 'A tin' }),
            ask: 'What shape does she draw?', options: ['a circle', 'a rectangle', 'a square'], answer: 0,
            wrong: { 1: 'From the side, the tin looks like a rectangle. But she draws round the bottom, where the tin sits on the paper.', 2: 'A square has 4 corners. Does the bottom of a tin have corners?' },
            hint: 'Think about the bottom of the tin, where it touches the paper.',
            why: 'The bottom of a tin is flat and round. Drawing round it makes a circle.' },
          { type: 'say', title: 'Solid shapes',
            text: `Shapes you can hold are ${term('solid shapes')}, also called 3D shapes. Here are four: a ${term('cube')}, a ${term('cuboid')}, a ${term('cone')} and a ${term('cylinder')}.`,
            fig: fig([{ k: 'cube', name: 'cube' }, { k: 'cuboid', name: 'cuboid' }, { k: 'cone', name: 'cone' }, { k: 'cyl', name: 'cylinder' }]) },
          { type: 'choice', text: 'Here is a party hat.', fig: fig([{ k: 'hat', s: 1.15 }], { size: 130, alt: 'A party hat' }),
            ask: 'Which solid shape is it like?', options: ['a cone', 'a cylinder', 'a cube'], answer: 0,
            wrong: { 1: 'A cylinder has a flat circle at the top and at the bottom. Look at the top of the hat.', 2: 'A cube is flat all over, with square sides. Is the hat like that?' },
            hint: 'Look at the top of the hat, then at the bottom.',
            why: 'A party hat has a point at the top and a flat, round bottom. It is shaped like a cone.' },
          { type: 'choice', text: `The flat sides of a solid shape are called ${term('faces')}. A dice and a box both have 6 faces.`,
            fig: fig([{ k: 'dice', name: 'dice' }, { k: 'box', name: 'box' }]),
            ask: 'What makes the dice a cube?', options: ['All its faces are squares', 'It is smaller', 'It has more corners'], answer: 0,
            wrong: { 1: 'A cube can be big or small. Look at the shape of each face.', 2: 'Count the corners of each one. Is there a difference?' },
            hint: 'Look at the shape of the faces of each one.',
            why: 'Every face of a cube is a square. The box is a cuboid: some of its faces are rectangles.' },
          { type: 'say', title: 'Flat and curved',
            text: 'A cube and a cuboid have only flat faces. A cylinder and a cone have a curved face too, so they can roll.',
            fig: fig([{ k: 'cube', name: 'only flat faces' }, { k: 'cyl', rot: 90, name: 'a curved face too' }]) },
          { type: 'sort', ask: 'Which of these can roll?', bins: ['Can roll', 'Cannot roll'],
            items: [['a tin', 0], ['a dice', 1], ['a cereal box', 1], ['a drum', 0], ['a toy brick', 1], ['a party hat', 0]],
            hint: 'Does it have a curved face? Then it can roll.',
            why: 'The tin, the drum and the party hat have a curved face, so they can roll. The others have only flat faces.' },
          { type: 'widget', text: 'Look at each one carefully.', ask: 'Tap every cylinder.',
            widget: spot('cyl', [
              { k: 'tin' },
              { k: 'cone', note: 'That has a point at one end. A cylinder has a flat circle at each end.' },
              { k: 'cyl', rot: 90, r: 22, h: 56 },
              { k: 'box', note: 'That has only flat faces. A cylinder has a curved face.' },
              { k: 'drum' },
              { k: 'dice', note: 'That has only flat faces. A cylinder has a curved face.' },
            ], { missMsg: 'Everything you chose is a cylinder. There is more to find. A cylinder can lie on its side.' }),
            hint: 'Look for a flat circle at each end and a curved face.',
            why: 'The tin, the drum and the one lying down are all cylinders: a flat circle at each end and a curved face.' },
          { type: 'choice', text: 'Nas draws round one face of a dice.', fig: fig([{ k: 'dice', s: 1.2 }], { size: 130, alt: 'A dice' }),
            ask: 'What shape does she draw?', options: ['a square', 'a rectangle', 'a circle'], answer: 0,
            wrong: { 1: 'A rectangle has 2 long sides and 2 short sides. Is a face of the dice like that?', 2: 'A circle has a curved edge. Does a dice have any curved faces?' },
            hint: 'Every face of a dice is the same shape. Which flat shape is it?',
            why: 'Every face of a cube is a square, so she draws a square.' },
          { type: 'choice', text: '“I have 1 flat face and 1 curved face. I have a point at the top.”',
            ask: 'Which solid shape am I?', options: ['a cone', 'a cylinder', 'a cuboid'], answer: 0,
            wrong: { 1: 'A cylinder has 2 flat faces and no point.', 2: 'A cuboid has only flat faces, and no curved face.' },
            hint: 'Which solid shape has a point?',
            why: 'A cone has a flat circle at the bottom, a curved face, and a point at the top.' },
        ],
        takeaways: ['A cube has 6 faces that are all squares. A cuboid has faces that are rectangles.', 'A cylinder and a cone have a curved face, so they can roll.', 'A tin is a cylinder and a party hat is a cone.'],
        say: { prompt: 'In your own words: how is a cylinder different from a cuboid?', ref: 'A cylinder has a curved face and a flat circle at each end, so it can roll. A cuboid has only flat faces.' },
      },
      {
        id: 'pattern', title: 'Patterns', mins: 5,
        goal: 'Find the part of a pattern that repeats, and say what comes next.',
        screens: [
          { type: 'widget', text: 'Say the shapes out loud as you look along the row.', ask: 'What comes next? Tap a shape to put it in the gap.',
            widget: { type: 'shp-pattern', seq: ['circle', 'tri', 'circle', 'tri', 'circle', '?'], choices: ['tri', 'circle', 'square'], answer: 0,
              wrong: { 1: 'That is the same as the shape just before the gap. Do two circles ever sit side by side in this row?', 2: 'There are no squares in this row. Which shapes take turns?' } },
            hint: 'Which shapes take turns?',
            why: 'Circle, triangle, circle, triangle. After a circle comes a triangle.' },
          { type: 'say', title: 'Patterns',
            text: `A ${term('pattern')} repeats. Find the part that repeats. Then say it again and again to find what comes next.`,
            fig: pat(['circle', 'tri', 'circle', 'tri', 'circle', 'tri'], { unit: 2 }) },
          { type: 'choice', fig: pat(['tri', 'tri', 'circle', 'tri', 'tri', 'circle']),
            ask: 'Which part repeats?', options: ['triangle, triangle, circle', 'triangle, circle', 'triangle, triangle'], answer: 0,
            wrong: { 1: 'Say that part again and again: triangle, circle, triangle, circle. Does it match the row?', 2: 'Say that part again and again: triangle, triangle, triangle, triangle. Where are the circles?' },
            hint: 'Find where the row starts again from the beginning.',
            why: 'Triangle, triangle, circle, then it starts again: triangle, triangle, circle.' },
          { type: 'widget', text: 'Now look at the colours.', ask: 'What comes next?',
            widget: { type: 'shp-pattern', seq: ['square red', 'square blue', 'square gold', 'square red', 'square blue', '?'], choices: ['square gold', 'square red', 'square blue'], answer: 0,
              wrong: { 1: 'Red starts the pattern, but it does not come next yet. Say the colours from the start.', 2: 'Blue is the colour just before the gap. What comes after blue?' } },
            hint: 'Say the colours from the start: red, blue, and on.',
            why: 'Red, blue, gold, then it repeats. After blue comes gold.' },
          { type: 'widget', text: 'Now look at the sizes.', ask: 'What comes next?',
            widget: { type: 'shp-pattern', seq: ['circle big', 'circle small', 'circle small', 'circle big', 'circle small', 'circle small', '?'], choices: ['circle big', 'circle small', 'square big'], answer: 0,
              wrong: { 1: 'After two small circles, does a third one come? Look at the start of the row.', 2: 'The size is right, but every shape in this row is a circle.' } },
            hint: 'Say the sizes from the start: big, small, and on.',
            why: 'Big, small, small, then it starts again. After two small circles comes a big one.' },
          { type: 'widget', text: 'Now look at the way each shape is turned.', ask: 'What comes next?',
            widget: { type: 'shp-pattern', seq: ['semi 0', 'semi 180', 'semi 0', 'semi 180', 'semi 0', '?'], choices: ['semi 180', 'semi 0', 'semi 90'], answer: 0,
              wrong: { 1: 'That is turned the same way as the shape just before the gap. Look at how they take turns.', 2: 'That one is turned on its side. Does any semicircle in the row lie like that?' } },
            hint: 'Look at where the flat side is in each one.',
            why: 'Flat side down, flat side up, and again. After flat side down comes flat side up.' },
          { type: 'say', title: 'What can change',
            text: 'A pattern can change the shape, the colour, the size, or the way a shape is turned. Some patterns change two things at once.',
            fig: pat(['tri red', 'tri blue 180', 'tri red', 'tri blue 180', 'tri red', 'tri blue 180'], { unit: 2 }) },
          { type: 'choice', fig: pat(['circle red', 'square blue', 'circle red', 'square blue', 'circle red', '?']),
            ask: 'What comes next?', options: ['a blue square', 'a red square', 'a blue circle'], answer: 0,
            wrong: { 1: 'The shape is right. Which colour comes after red?', 2: 'The colour is right. Which shape comes after a circle?' },
            hint: 'Look at the shapes first, then at the colours.',
            why: 'Red circle, blue square, and again. After a red circle comes a blue square.' },
          { type: 'widget', text: 'Nas threads beads to make a necklace. One bead is missing.', ask: 'Which bead goes in the gap?',
            widget: { type: 'shp-pattern', beads: true, noun: 'bead', seq: ['circle gold big', 'circle red small', 'circle red small', 'circle gold big', '?', 'circle red small', 'circle gold big'], choices: ['circle red small', 'circle gold big', 'circle red big'], answer: 0,
              wrong: { 1: 'A big gold bead comes just before the gap. Are two big gold beads ever side by side?', 2: 'The colour is right. Look at the size of the red beads.' } },
            hint: 'Find the part that repeats. Say it along the row, up to the gap.',
            why: 'Big gold, small red, small red, and again. The gap needs a small red bead.' },
        ],
        takeaways: ['A pattern repeats. Find the part that repeats.', 'Say that part again and again to find what comes next.', 'A pattern can change the shape, the colour, the size, or the way a shape is turned.'],
        say: { prompt: 'In your own words: how do you find what comes next in a pattern?', ref: 'Find the part that repeats. Say it again and again along the row, and see what comes after the last shape.' },
      },
    ],
    keyIdeas: [
      { id: 'sides', text: 'A <b>triangle</b> has 3 sides and 3 corners. A square and a rectangle have 4 sides and 4 corners.', say: 'How many sides and corners does a triangle have?',
        fig: fig([{ k: 'tri', name: 'triangle' }, { k: 'square', name: 'square' }, { k: 'rect', name: 'rectangle' }]) },
      { id: 'square', text: 'A <b>square</b> has 4 sides, all the same length. A rectangle has 2 long sides and 2 short sides.', say: 'What makes a square different from a rectangle?' },
      { id: 'turn', text: '<b>Turning</b> a shape does not change it. A square on its corner is still a square.', say: 'Is a square on its corner still a square? Why?',
        fig: fig([{ k: 'square', side: 52 }, { k: 'arrow' }, { k: 'square', side: 52, rot: 45 }], { alt: 'A square, and the same square turned onto its corner' }) },
      { id: 'semi', text: 'A <b>semicircle</b> is half a circle. A quarter circle is a quarter of a circle. Two semicircles make a circle.', say: 'How can you make a circle from two shapes?',
        fig: fig([{ k: 'semi', name: 'semicircle' }, { k: 'quarter', name: 'quarter circle' }]) },
      { id: 'solid', text: 'A tin is a <b>cylinder</b>, a party hat is a cone, a dice is a cube and a box is a cuboid.', say: 'Name something shaped like a cylinder.',
        fig: fig([{ k: 'tin', name: 'cylinder' }, { k: 'hat', name: 'cone' }, { k: 'dice', name: 'cube' }, { k: 'box', name: 'cuboid' }]) },
      { id: 'roll', text: 'Cylinders and cones have a <b>curved face</b>, so they can roll. Cubes and cuboids have only flat faces.', say: 'Why can a tin roll when a box cannot?' },
      { id: 'pattern', text: 'A <b>pattern</b> repeats. Find the part that repeats to say what comes next.', say: 'How do you find what comes next in a pattern?',
        fig: pat(['circle', 'tri', 'circle', 'tri', 'circle', 'tri'], { unit: 2 }) },
    ],
    glossary: [
      { term: 'side', def: 'A straight edge of a flat shape. A triangle has 3 sides.' },
      { term: 'corner', def: 'Where two sides of a shape meet. A square has 4 corners.' },
      { term: 'semicircle', def: 'Half of a circle. It has 1 straight side and 1 curved side.' },
      { term: 'quarter circle', def: 'A quarter of a circle. It has 2 straight sides and 1 curved side.' },
      { term: 'face', def: 'A flat or curved part of the outside of a solid shape. A cube has 6 flat faces.' },
      { term: 'pattern', def: 'Shapes, colours or sizes in an order that repeats.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'flat', fig: fig([{ k: 'square', side: 56, rot: 45 }], { size: 130, alt: 'A shape standing on one corner' }),
        ask: 'What shape is this?', options: ['a square', 'a rectangle', 'a triangle'], answer: 0,
        why: 'It has 4 sides, all the same length, and 4 corners. It is a square standing on its corner.' },
      { type: 'number', lesson: 'flat', fig: fig([{ k: 'rect', w: 84, h: 44, rot: 25 }], { size: 130, alt: 'A shape' }),
        ask: 'How many corners does this shape have?', answer: 4,
        why: 'It is a rectangle, turned. A rectangle has 4 corners.' },
      { type: 'choice', lesson: 'parts', ask: 'Two of which shape make a circle?', options: ['a semicircle', 'a quarter circle', 'a triangle'], answer: 0,
        why: 'A semicircle is half of a circle, so two semicircles make a circle.' },
      { type: 'choice', lesson: 'parts', fig: fig([HOUSE], { size: 140, alt: 'A picture of a house made of shapes' }),
        ask: 'Which shapes make this house?', options: ['a square and a triangle', 'a rectangle and a triangle', 'a square and a semicircle'], answer: 0,
        why: 'The house is a square with a triangle on top for the roof.' },
      { type: 'choice', lesson: 'solid', ask: 'A tin of beans is shaped like which solid shape?', options: ['a cylinder', 'a cone', 'a cuboid'], answer: 0,
        why: 'A tin has a flat circle at each end and a curved face. It is a cylinder.' },
      { type: 'choice', lesson: 'solid', ask: 'Which solid shape has 6 faces that are all squares?', options: ['a cube', 'a cuboid', 'a cylinder'], answer: 0,
        why: 'Every face of a cube is a square. A cuboid has some faces that are rectangles.' },
      { type: 'widget', lesson: 'pattern', ask: 'What comes next?',
        widget: { type: 'shp-pattern', seq: ['tri 0', 'tri 180', 'tri 0', 'tri 180', 'tri 0', '?'], choices: ['tri 180', 'tri 0', 'tri 90'], answer: 0 },
        why: 'Pointing up, pointing down, and again. After pointing up comes pointing down.' },
      { type: 'choice', lesson: 'pattern', fig: pat(['square big blue', 'circle small red', 'circle small red', 'square big blue', 'circle small red', '?']),
        ask: 'What comes next?', options: ['a small red circle', 'a big blue square', 'a big red circle'], answer: 0,
        why: 'Big blue square, small red circle, small red circle, and again. Next is the second small red circle.' },
    ],
    explain: [
      { q: 'Ali says this shape is not a square, because it stands on its corner. Is he right? Tell me why.',
        fig: fig([{ k: 'square', side: 56, rot: 45 }], { size: 130, alt: 'A square standing on one corner' }),
        points: ['No, Ali is not right.', 'It still has 4 sides that are all the same length.', 'It still has 4 corners.', 'Turning a shape does not change it.'],
        model: 'Ali is not right. The shape still has 4 sides that are all the same length, and 4 corners. Turning a shape does not change it, so it is still a square.' },
      { q: 'Mei says a cube and a cuboid are the same, because both have 6 flat faces. Is she right? Tell me why.',
        points: ['Not quite: they are different solid shapes.', 'Every face of a cube is a square.', 'A cuboid has some faces that are rectangles.'],
        model: 'Mei is not quite right. Both have 6 flat faces, but every face of a cube is a square. A cuboid has some faces that are rectangles, like a cereal box.' },
    ],
    simulate: [
      { title: 'Shape maker', intro: 'Tap pieces to put them on the board and see what they make. Up to 4 pieces fit.',
        widget: { type: 'shp-make', tray: ['semi', 'quarter', 'tri', 'square', 'rect'] },
        prompts: ['Make a circle in two different ways.', 'Put two squares together. What shape do they make?', 'Join two triangles, then tap “Fit them another way”. What do you see?', 'Can you make a big square from 4 pieces?'] },
      { title: 'What comes next?', intro: 'Find the part that repeats, then fill the gap.',
        screens: [
          { type: 'widget', ask: 'What comes next?', widget: { type: 'shp-pattern', seq: ['quarter 0', 'quarter 90', 'quarter 180', 'quarter 270', 'quarter 0', '?'], choices: ['quarter 90', 'quarter 270', 'quarter 0'], answer: 0 },
            hint: 'Watch where the corner of each quarter circle goes.', why: 'Each quarter circle is turned a quarter turn more than the one before. After the first one comes the second again.' },
          { type: 'widget', ask: 'What comes next?', widget: { type: 'shp-pattern', seq: ['tri red', 'circle blue', 'square gold', 'tri red', 'circle blue', '?'], choices: ['square gold', 'square red', 'tri red'], answer: 0 },
            hint: 'Find the part that repeats. How long is it?', why: 'Red triangle, blue circle, gold square, and again. After a blue circle comes a gold square.' },
          { type: 'widget', ask: 'What comes next?', widget: { type: 'shp-pattern', seq: ['square big', 'square small', 'tri big', 'square big', 'square small', '?'], choices: ['tri big', 'tri small', 'square big'], answer: 0 },
            hint: 'Look at the shape and the size of each one.', why: 'Big square, small square, big triangle, and again. Next is a big triangle.' },
          { type: 'widget', ask: 'Which shape goes in the gap?', widget: { type: 'shp-pattern', seq: ['semi red', 'semi red', 'quarter blue', 'semi red', '?', 'quarter blue'], choices: ['semi red', 'quarter blue', 'semi blue'], answer: 0 },
            hint: 'Say the part that repeats along the row, up to the gap.', why: 'Red semicircle, red semicircle, blue quarter circle, and again. The gap needs a red semicircle.' },
        ] },
      { title: 'Spot the shape', intro: 'Tap every shape that fits, then press Check.',
        screens: [
          { type: 'widget', ask: 'Tap every triangle.',
            widget: spot('tri', [
              { k: 'tri2' },
              { k: 'quarter', note: 'That has a curved side. A triangle has 3 straight sides.' },
              { k: 'tri3', rot: 200 },
              { k: 'rect', note: NOT4 },
              { k: 'tri', rot: 90, s: 0.8 },
              { k: 'semi', note: 'That has a curved side. A triangle has 3 straight sides.' },
            ], { missMsg: 'Everything you chose is a triangle. There is more to find. A triangle can be long and thin, and point any way.' }),
            hint: 'Count the straight sides of each shape.', why: 'Each triangle has 3 straight sides and 3 corners. Some are long and thin, and some point sideways.' },
          { type: 'widget', ask: 'Tap every quarter circle.',
            widget: spot('quarter', [
              { k: 'quarter', rot: 90 },
              { k: 'semi', note: 'That has only 1 straight side. A quarter circle has 2.' },
              { k: 'quarter', rot: 180, s: 0.8 },
              { k: 'circle', note: 'That is a whole circle. A quarter circle is a quarter of one.' },
              { k: 'tri2', note: 'That has 3 straight sides and no curved side.' },
              { k: 'quarter', rot: 270 },
            ], { missMsg: 'Everything you chose is a quarter circle. There is more to find. Look at the shapes that are turned.' }),
            hint: 'Look for 2 straight sides and 1 curved side.', why: 'Each quarter circle has 2 straight sides and 1 curved side, whichever way it is turned.' },
          { type: 'widget', ask: 'Tap every cone.',
            widget: spot('cone', [
              { k: 'hat' },
              { k: 'tin', note: 'That has a flat circle at each end, and no point.' },
              { k: 'ice' },
              { k: 'cube', note: 'That has only flat faces. A cone has a curved face and a point.' },
              { k: 'cone', rot: 90 },
              { k: 'box', note: 'That has only flat faces. A cone has a curved face and a point.' },
            ], { missMsg: 'Everything you chose is a cone. There is more to find. A cone can point any way.' }),
            hint: 'Look for a point and a curved face.', why: 'The party hat, the ice cream cone and the one lying down are all cones.' },
          { type: 'widget', ask: 'Tap every cuboid.',
            widget: spot('cuboid', [
              { k: 'box' },
              { k: 'cyl', note: 'That has a curved face. A cuboid has only flat faces.' },
              { k: 'brick' },
              { k: 'cone', note: 'That has a point and a curved face. A cuboid has only flat faces.' },
              { k: 'cuboid', w: 30, h: 60 },
              { k: 'tin', note: 'That has a curved face. A cuboid has only flat faces.' },
            ], { missMsg: 'Everything you chose is a cuboid. There is more to find. A cuboid can stand up tall or lie flat.' }),
            hint: 'Look for 6 flat faces and no curved face.', why: 'The box, the toy brick and the tall one are all cuboids: 6 flat faces, some of them rectangles.' },
        ] },
    ],
  });
})();
