/* =========================================================
   Secondary Studio: drawn clips, shared by History and Geography
   clip     a short scene drawn in the studio's line style and played
            scene by scene, a caption under each: Play, Pause, a
            scrubber and Restart. With reduced motion, or as a still
            figure, it shows one frame for each scene, with Back and
            Next. Every clip says it is a reconstruction and names
            the telling or source it follows.
   tellers  one event told by two or more tellers: "Told by" above
            the clip of each telling, with who told it, when, and for
            whom. As a task, each telling must be watched to the end.
   voice    (a screen type) a few sentences in the voice of someone
            who was there but left no account; then the points a
            strong telling makes, which he ticks for himself. Never
            marked; the Coach can read it.
   A clip figure can play only some of a clip's scenes (scenes: [indices]),
   and Studio.clipStill(name, k) draws one scene as a still picture.
   Clips register with Studio.clip(name, def):
     { title, after: 'what it follows', h: 200,
       scenes: [{ d: seconds, cap: 'caption', draw: (p, K, t) => svg }] }
   p runs from 0 to 1 through a scene; t is the time in the clip, for
   things that move all the time (waves); K is the drawing kit below.
   Class prefix: clp-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const W = 340;
  const f = (n) => Math.round(n * 10) / 10;
  const c01 = (x) => Math.max(0, Math.min(1, x));
  const ease = (u) => { u = c01(u); return u * u * (3 - 2 * u); };
  const seg = (p, a, b) => c01((p - a) / (b - a));
  const lerp = (a, b, u) => a + (b - a) * u;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = (h) => String(h).replace(/<[^>]+>/g, '');

  S.css('clip', `
.clp{width:100%;max-width:560px;display:grid;gap:8px;justify-items:stretch}
.clp>*{min-width:0}
.clp-stage{border-radius:10px;overflow:hidden;border:1.5px solid var(--line2);background:var(--paper)}
.clp-svg{width:100%;height:auto;display:block}
.clp-svg *{vector-effect:non-scaling-stroke}
.clp-svg .sky{fill:var(--paper)}
.clp-svg .sea{fill:color-mix(in srgb,var(--geography,#2E6763) 13%,var(--paper))}
.clp-svg .wv{fill:none;stroke:color-mix(in srgb,var(--geography,#2E6763) 45%,var(--paper));stroke-width:1.2;stroke-linecap:round}
.clp-svg .land{fill:var(--bg2);stroke:var(--line2);stroke-width:1.2;stroke-linejoin:round}
.clp-svg .gl{fill:none;stroke:var(--line2);stroke-width:1.2}
.clp-svg .ink{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.clp-svg .thin{fill:none;stroke:var(--ink2);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.clp-svg .pap{fill:var(--paper);stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round}
.clp-svg .sub{fill:var(--subj);stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.clp-svg .subs{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}
.clp-svg .leaf{fill:color-mix(in srgb,var(--biology,#62723C) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2}
.clp-svg .dark{fill:color-mix(in srgb,var(--ink) 55%,var(--paper))}
.clp-svg .fire{fill:var(--shu);opacity:.9}
.clp-svg .glow{fill:var(--shu);opacity:.16}
.clp-svg .rt{fill:none;stroke:var(--subj);stroke-width:2;stroke-dasharray:4 4;stroke-linecap:round}
.clp-svg .pt{fill:var(--ink)}
.clp-svg .lab{font:600 12px var(--text);fill:var(--ink)}
.clp-svg .lab.k{fill:var(--subj)}
.clp-svg .lab2{font:italic 500 12px var(--display);fill:var(--ink3)}
.clp-svg .big{font:600 17px var(--display);fill:var(--subj)}
.clp-svg .halo{stroke:var(--paper);stroke-width:3.2;paint-order:stroke;stroke-linejoin:round}
.clp-cap{font:400 16.5px/1.5 var(--display);color:var(--ink);min-height:50px}
.clp-bar{display:flex;align-items:center;gap:8px}
.clp-bar input[type=range]{flex:1;min-width:0;accent-color:var(--subj);height:44px;margin:0}
.clp-t{font:500 13px var(--mono);color:var(--ink3);white-space:nowrap}
.clp-b{appearance:none;flex:none;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);display:grid;place-items:center;cursor:pointer;padding:0}
.clp-b.main{background:var(--subj);border-color:var(--subj);color:var(--on)}
.clp-b svg{width:18px;height:18px}
.clp-b:disabled{opacity:.4;cursor:default}
.clp-n{flex:1;text-align:center;font:500 14px var(--text);color:var(--ink2)}
.clp-tag{font-size:12.5px;color:var(--ink3);line-height:1.4}
.clp-tel{width:100%;max-width:560px;display:grid;gap:10px}
.clp-told{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.clp-told .lb{font:600 13px var(--text);color:var(--ink3)}
.clp-pick{display:flex;gap:6px;flex-wrap:wrap}
.clp-pick button{appearance:none;min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px var(--text);color:var(--ink);cursor:pointer}
.clp-pick button[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.clp-pick button .sn{font-size:12px;opacity:.8;margin-left:6px}
.clp-who{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 10px;font-size:14px;line-height:1.4;padding:10px 12px;border-radius:10px;background:var(--soft)}
.clp-who dt{font-weight:600;color:var(--ink2)}
.clp-who dd{margin:0;color:var(--ink)}
.clp-need{font:500 14px var(--text);color:var(--ink2);text-align:center}
.clp-as{display:grid;gap:6px}
.clp-as .lb{font:600 13px var(--text);color:var(--ink3)}
`);

  const ICON = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z" fill="currentColor"/></svg>',
    again: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10a5.5 5.5 0 1 0 1.8-4.1M4 3.5v3.2h3.2"/></svg>',
    back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5"/></svg>',
    next: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg>',
  };

  /* ---------- the drawing kit: each returns SVG markup ---------- */
  const K = {
    ease, seg, lerp, c01, f,
    /** The sky, and the sea below the horizon (none if horizon is null). */
    bg(H, horizon) { return `<rect class="sky" width="${W}" height="${H}"/>${horizon == null ? '' : `<rect class="sea" y="${horizon}" width="${W}" height="${H - horizon}"/>`}`; },
    /** Moving ripples on the sea, between x0 and x1, from y0 down to y1. */
    waves(t, y0, y1, x0 = 0, x1 = W) {
      let s = '';
      for (let r = 0, y = y0 + 9; y < y1; r++, y += 15) {
        const gap = 46 + r * 6, off = (t * (8 + r * 2) + r * 19) % gap;
        for (let x = x0 - gap + off; x < x1 - 14; x += gap) if (x > x0) s += `<path class="wv" d="M${f(x)} ${y}q3.5 -2.6 7 0t7 0"/>`;
      }
      return s;
    },
    /** The shore seen from the side: sea on the left, land from x to the right edge, ground at y. */
    shore(H, x, y) { return `<path class="land" d="M${x - 14} ${H + 2}L${x} ${y}H${W + 2}V${H + 2}Z"/>`; },
    junk(x, y, s = 1, dir = 1) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s})"><path class="pap" d="M-30 -3L-35 -11L-22 -5H24L33 -10L28 -1Q22 8 0 8Q-24 8 -30 -3Z"/><path class="ink" d="M-6 -5V-48M12 -5V-38"/><path class="subs" d="M-19 -46L4 -48L6 -9L-16 -9Z"/><path class="thin" d="M-18.2 -37L4.4 -38.4M-17.5 -28.5L4.9 -29.5M-16.8 -20L5.3 -20.6M-16.3 -13.5L5.6 -13.8"/><path class="subs" d="M6 -36L23 -37L24 -9L8 -9Z"/><path class="thin" d="M6.6 -27.5L23.4 -28.2M7.2 -18.5L23.7 -18.8"/></g>`;
    },
    /** A perahu, a small Malay boat with one sail; o.crew: figures aboard, o.crown: the first one is a ruler. */
    boat(x, y, s = 1, dir = 1, o = {}) {
      let crew = '';
      for (let i = 0; i < (o.crew || 0); i++) crew += K.person(-9 + i * 6, -1.5, 0.5, { crown: o.crown && i === 0 });
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s})">${crew}<path class="pap" d="M-18 -3Q-9 6 0 6Q9 6 18 -3Z"/><path class="ink" d="M3 -3V-26"/><path class="subs" d="M4 -25L17 -6H4Z"/></g>`;
    },
    /**
     * A figure facing right (face -1: left). o: crown, robe (a long robe, for an official or a woman), arms: down | out | point |
     * give | up | wave, step (a walking phase), bow (head bowed), spear, sit, fade (opacity).
     */
    person(x, y, s = 1, o = {}) {
      const d = o.face || 1, st = o.step || 0, lx = Math.sin(st) * 4;
      const A = { down: 'M0 -19L-4 -10M0 -19L4 -10', out: 'M0 -19L-8 -15M0 -19L9 -16', point: 'M0 -19L-3 -10M0 -19L11 -21', give: 'M0 -19L-3 -10M0 -19L9 -15', up: 'M0 -19L-6 -28M0 -19L6 -28', wave: 'M0 -19L-4 -10M0 -19L7 -29' }[o.spear ? 'give' : o.arms || 'down'];
      let g = '';
      if (o.sit) g += '<path class="ink" d="M0 -12L8 -12L9 -4"/>' + `<path class="ink" d="M0 -22V-12"/>`;
      else if (o.robe) g += `<path class="${o.robe === true ? 'subs' : o.robe}" d="M0 -22L-6 -3H6Z"/><path class="ink" d="M-3 -3V0M3 -3V0"/>`;
      else g += `<path class="ink" d="M0 -22V-9M0 -9L${f(-4 + lx)} 0M0 -9L${f(4 - lx)} 0"/>`;
      g += `<path class="ink" d="${A}"/>`;
      if (o.spear) g += '<path class="ink" d="M9 -2V-38"/><path class="solid pt" d="M7.6 -36L9 -42L10.4 -36Z"/>';
      const hx = o.bow ? 2.2 : 0, hy = o.bow ? -24.5 : -26.5;
      g += `<circle class="pap" cx="${hx}" cy="${hy}" r="4.2"/>`;
      if (o.crown) g += `<path class="sub" d="M${hx - 4} ${hy - 3.6}V${hy - 8}L${hx - 2} ${hy - 5.6}L${hx} ${hy - 9}L${hx + 2} ${hy - 5.6}L${hx + 4} ${hy - 8}V${hy - 3.6}Z"/>`;
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * d * 100) / 100} ${s})"${o.fade != null ? ` opacity="${f(o.fade * 100) / 100}"` : ''}>${g}</g>`;
    },
    /** n figures in a row from x, every gap; o is passed to each (o.bow, o.face), and robes alternate. */
    crowd(x, y, n, s = 1, o = {}, gap = 10) {
      let g = '';
      for (let i = 0; i < n; i++) g += K.person(x + i * gap * s, y + (i % 2) * 2, s * (i % 3 === 1 ? 0.9 : 1), Object.assign({ robe: i % 2 ? true : false }, o));
      return g;
    },
    /** A palisade from x0 to x1, ground y, height h, with a gate at gx; open from 0 to 1. */
    wall(x0, x1, y, h, gx, open = 0) {
      const part = (a, b) => {
        let d = `M${f(a)} ${y}V${y - h}`;
        for (let x = a; x < b - 0.1; x += 5) d += `L${f(Math.min(b, x + 2.5))} ${y - h - 4}L${f(Math.min(b, x + 5))} ${y - h}`;
        let lines = '';
        for (let x = a + 5; x < b - 0.1; x += 5) lines += `M${f(x)} ${y}V${y - h}`;
        return `<path class="pap" d="${d}V${y}Z"/><path class="thin" d="${lines}"/>`;
      };
      const g = 13, lw = 13 * (1 - 0.82 * ease(open));
      return part(x0, gx - g) + part(gx + g, x1) + `<path class="dark" d="M${gx - g} ${y}V${y - h + 1}H${gx + g}V${y}Z" opacity="${f(0.5 * ease(open) * 100) / 100}"/>` +
        `<rect class="pap" x="${f(gx - g)}" y="${y - h + 1}" width="${f(lw)}" height="${h - 1}"/><rect class="pap" x="${f(gx + g - lw)}" y="${y - h + 1}" width="${f(lw)}" height="${h - 1}"/>` +
        `<path class="ink" d="M${gx - g - 2} ${y - h - 6}H${gx + g + 2}M${gx - g} ${y - h - 6}V${y}M${gx + g} ${y - h - 6}V${y}"/>`;
    },
    palace(x, y, s = 1) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="ink" d="M-26 0V-12M-10 0V-12M10 0V-12M26 0V-12"/><rect class="pap" x="-31" y="-14" width="62" height="3"/><rect class="pap" x="-25" y="-32" width="50" height="18"/><rect class="thin" x="-5" y="-27" width="10" height="13"/><path class="sub" d="M-34 -31L0 -50L34 -31Z"/><path class="sub" d="M-17 -45L0 -60L17 -45Z"/></g>`;
    },
    hut(x, y, s = 1) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="ink" d="M-11 0V-9M0 0V-9M11 0V-9"/><rect class="pap" x="-14" y="-11" width="28" height="2.5"/><rect class="pap" x="-11" y="-22" width="22" height="11"/><path class="subs" d="M-16 -21L0 -33L16 -21Z"/></g>`;
    },
    /** A store of grain: a raised hut with its door open on sacks. */
    store(x, y, s = 1) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="ink" d="M-14 0V-7M14 0V-7"/><rect class="pap" x="-18" y="-9" width="36" height="2.5"/><rect class="pap" x="-15" y="-30" width="30" height="21"/><rect class="dark" x="-9" y="-26" width="18" height="17" opacity=".35"/><path class="pap" d="M-8 -9Q-8 -17 -4 -17Q0 -17 0 -9ZM0 -9Q0 -16 4 -16Q8 -16 8 -9Z"/><path class="subs" d="M-19 -29L0 -41L19 -29Z"/></g>`;
    },
    tree(x, y, s = 1) {
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path class="ink" d="M0 0V-30M0 -18L-7 -26M0 -22L6 -29" style="stroke-width:2.2"/><ellipse class="leaf" cx="-9" cy="-33" rx="13" ry="9"/><ellipse class="leaf" cx="9" cy="-35" rx="13" ry="9"/><ellipse class="leaf" cx="0" cy="-43" rx="14" ry="10"/></g>`;
    },
    /** A mouse deer facing left (dir −1: right); kick from 0 to 1 swings its hind legs back. */
    deer(x, y, s = 1, kick = 0, dir = 1) {
      const k = ease(kick), hx = 6 + 9 * k, hy = -1 - 5 * k;
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${s})"><path class="ink" d="M-5 -6L-6 0M-2 -6L-2 0M5 -6L${f(hx)} ${f(hy)}M7 -6L${f(hx + 2)} ${f(hy + 0.5)}"/><ellipse class="pap" cx="1" cy="-9" rx="8" ry="4.5"/><path class="pap" d="M-6 -11L-11 -16L-13 -13Z"/><path class="ink" d="M-10 -16L-9 -20"/></g>`;
    },
    /** A hunting dog; u from 0 to 1 throws it in an arc by dx, dy, tumbling. */
    dog(x, y, s = 1, u = 0, dx = 0, dy = 0) {
      const e = ease(u), X = x + dx * e, Y = y + dy * e - Math.sin(Math.PI * e) * 22;
      return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-200 * e)}) scale(${s})"><path class="ink" d="M-8 -6L-9 0M-4 -6L-4 0M5 -6L5 0M8 -6L9 0M-11 -11Q-15 -15 -14 -19"/><ellipse class="pap" cx="0" cy="-10" rx="11" ry="5"/><circle class="pap" cx="12" cy="-15" r="4"/><path class="pap" d="M15 -15L19 -13L15 -12Z"/><path class="ink" d="M10 -19L9 -22"/></g>`;
    },
    fire(x, y, s = 1, t = 0) {
      let g = `<circle class="glow" cx="${f(x)}" cy="${f(y - 8 * s)}" r="${f(16 * s)}"/>`;
      for (let i = 0; i < 3; i++) {
        const h = (12 + 6 * Math.sin(t * 9 + i * 2.1) + (i === 1 ? 6 : 0)) * s, x0 = x + (i - 1) * 6 * s;
        g += `<path class="fire" d="M${f(x0 - 4 * s)} ${f(y)}Q${f(x0 - 5 * s)} ${f(y - h * 0.5)} ${f(x0 + Math.sin(t * 7 + i) * 2 * s)} ${f(y - h)}Q${f(x0 + 5 * s)} ${f(y - h * 0.5)} ${f(x0 + 4 * s)} ${f(y)}Z"/>`;
      }
      return g;
    },
    /** The Moon; phase runs 0 (new) to 1 (new again), so a month passes as phase goes from 0 to 1. */
    moon(x, y, r, phase) {
      const ph = ((phase % 1) + 1) % 1, c = Math.cos(2 * Math.PI * ph), rx = f(Math.abs(c) * r);
      const lit = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r}Z`;
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${ph < 0.5 ? 1 : -1} 1)"><circle class="dark" r="${r}" opacity=".3"/><path class="pap" d="${lit}"/><circle class="thin" r="${r}"/></g>`;
    },
    /** n small upright marks from x, as a tally of days or years, the last appearing as u reaches 1. */
    tally(x, y, n, u, label) {
      const shown = Math.floor(c01(u) * n + 0.001);
      let d = '';
      for (let i = 0; i < shown; i++) d += `M${x + i * 6} ${y}V${y - 12}`;
      return `${d ? `<path class="ink" d="${d}"/>` : ''}${label ? K.text(x + n * 6 + 4, y - 2, label, 'lab2', 'start') : ''}`;
    },
    letter(x, y, s = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><rect class="pap" x="-6" y="-4" width="12" height="8"/><path class="thin" d="M-6 -4L0 1L6 -4"/></g>`; },
    text(x, y, s, cls = 'lab', anchor = 'middle', op) { return `<text class="${cls} halo" x="${f(x)}" y="${f(y)}" text-anchor="${anchor}"${op != null ? ` opacity="${f(op * 100) / 100}"` : ''}>${s}</text>`; },
    /** A point along a polyline, u from 0 to 1 by length: [x, y, direction of travel in x]. */
    along(pts, u) {
      const L = [0];
      for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const want = c01(u) * L[L.length - 1];
      let i = 1; while (i < pts.length - 1 && L[i] < want) i++;
      const a = pts[i - 1], b = pts[i], v = (want - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
      return [lerp(a[0], b[0], v), lerp(a[1], b[1], v), Math.sign(b[0] - a[0]) || 1];
    },
    /** The route drawn so far, u from 0 to 1. */
    route(pts, u) {
      const L = [0];
      for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const want = c01(u) * L[L.length - 1];
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        if (L[i] <= want) { d += `L${pts[i][0]} ${pts[i][1]}`; continue; }
        const v = (want - L[i - 1]) / (L[i] - L[i - 1]);
        d += `L${f(lerp(pts[i - 1][0], pts[i][0], v))} ${f(lerp(pts[i - 1][1], pts[i][1], v))}`; break;
      }
      return `<path class="rt" d="${d}"/>`;
    },
    /**
     * A sketch map of the southern end of the Strait of Melaka, not to scale: the Malay Peninsula, Sumatra, the island of
     * Singapura, and a place on the west coast where Melaka grew. o.dest names that place (o.destOp, its opacity); o.label
     * names the island.
     */
    strait(H, o = {}) {
      let g = `<rect class="sea" width="${W}" height="${H}"/>`;
      g += '<path class="land" d="M40 0H342V92C318 112 300 128 286 140C276 150 268 156 258 158C248 160 240 156 232 150C200 128 170 104 140 84C112 64 80 38 40 0Z"/>';
      g += `<path class="land" d="M-2 64C30 92 70 120 120 150C150 168 175 184 196 ${H + 2}H-2Z"/>`;
      g += '<ellipse class="land" cx="263" cy="172" rx="17" ry="6.5"/><ellipse class="land" cx="303" cy="190" rx="11" ry="4.5"/><ellipse class="land" cx="324" cy="197" rx="8" ry="3.5"/>';
      g += K.text(240, 50, 'Malay Peninsula', 'lab2') + K.text(46, 162, 'Sumatra', 'lab2') + K.text(112, 118, 'Strait of Melaka', 'lab2');
      g += `<circle class="pt" cx="263" cy="172" r="3"/>` + K.text(285, 176, o.label || 'Singapura', 'lab k', 'start');
      if (o.dest) g += `<circle class="pt" cx="113" cy="63" r="3"${o.destOp != null ? ` opacity="${f(o.destOp * 100) / 100}"` : ''}/>` + K.text(97, 67, o.dest, 'lab', 'end', o.destOp);
      return g;
    },
    /** The route by sea from Singapura up the west coast to Melaka, for K.along and K.route. */
    TO_MELAKA: [[257, 166], [238, 157], [205, 136], [165, 108], [128, 77], [116, 66]],
  };
  S.clipKit = K;

  S.clips = S.clips || {};
  /** Register a clip. */
  S.clip = (name, def) => { S.clips[name] = def; };

  /**
   * Mount a player for a clip def. opt: still (one frame for each scene, with Back and Next), stops (scene indices at
   * whose end playing pauses, once), onEnd(), onStop(k). Returns { play, pause, destroy, watched() }.
   */
  function player(host, def, opt = {}) {
    const H = def.h || 200, sc = def.scenes, n = sc.length;
    const starts = []; let total = 0;
    sc.forEach((s) => { starts.push(total); total += s.d; });
    const still = !!opt.still || S.reducedMotion();
    const box = el('div', 'clp');
    box.innerHTML = `<div class="clp-stage"><svg class="clp-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>
      <div class="clp-cap" aria-live="polite"></div>
      ${still ? `<div class="clp-bar"><button class="clp-b" type="button" data-a="back" aria-label="Back a scene">${ICON.back}</button><span class="clp-n"></span><button class="clp-b main" type="button" data-a="next" aria-label="Next scene">${ICON.next}</button></div>`
        : `<div class="clp-bar"><button class="clp-b main" type="button" data-a="play" aria-label="Play">${ICON.play}</button><input type="range" min="0" max="1000" value="0" aria-label="Position in the clip"><span class="clp-t"></span><button class="clp-b" type="button" data-a="again" aria-label="Start again">${ICON.again}</button></div>`}
      <div class="clp-tag">${def.tag || `A reconstruction, drawn in the studio${def.after ? `: ${def.after}` : ''}.`}</div>`;
    host.appendChild(box);
    const svg = box.querySelector('svg'), cap = box.querySelector('.clp-cap'), range = box.querySelector('input'), tEl = box.querySelector('.clp-t'), nEl = box.querySelector('.clp-n');
    const playB = box.querySelector('[data-a=play]');
    let t = 0, k = 0, shown = -1, playing = false, raf = 0, last = 0, seen = false, dead = false;
    const hit = new Set();
    const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
    const sceneAt = (x) => { let i = 0; while (i < n - 1 && starts[i + 1] <= x) i++; return i; };
    function paint() {
      let p;
      if (still) p = sc[k].hold == null ? 1 : sc[k].hold;
      else { k = sceneAt(t); p = c01((t - starts[k]) / sc[k].d); }
      svg.innerHTML = sc[k].draw(p, K, still ? starts[k] + sc[k].d * p : t);
      if (k !== shown) {
        shown = k; cap.innerHTML = sc[k].cap;
        svg.setAttribute('aria-label', `${def.title}. Scene ${k + 1} of ${n}. ${strip(sc[k].cap)}`);
      }
      if (still) {
        nEl.textContent = `Scene ${k + 1} of ${n}`;
        box.querySelector('[data-a=back]').disabled = k === 0;
        box.querySelector('[data-a=next]').disabled = k === n - 1;
      } else {
        range.value = Math.round((t / total) * 1000);
        tEl.textContent = `${mmss(t)} / ${mmss(total)}`;
        playB.innerHTML = playing ? ICON.pause : ICON.play;
        playB.setAttribute('aria-label', playing ? 'Pause' : t >= total ? 'Play again' : 'Play');
      }
    }
    function ended() { if (!seen) { seen = true; if (opt.onEnd) opt.onEnd(); } }
    function tick(now) {
      if (dead || !box.isConnected) { playing = false; return; }
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
      const before = t; t = Math.min(total, t + dt);
      for (const s of opt.stops || []) {
        const end = starts[s] + sc[s].d;
        if (!hit.has(s) && before < end && t >= end) { t = end; hit.add(s); playing = false; paint(); if (opt.onStop) opt.onStop(s); return; }
      }
      if (t >= total) { playing = false; paint(); ended(); return; }
      paint();
      raf = requestAnimationFrame(tick);
    }
    function play() { if (playing) return; if (t >= total) t = 0; playing = true; last = performance.now(); paint(); raf = requestAnimationFrame(tick); }
    function pause() { playing = false; cancelAnimationFrame(raf); paint(); }
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return;
      const a = b.dataset.a;
      if (a === 'play') { if (playing) pause(); else play(); }
      else if (a === 'again') { cancelAnimationFrame(raf); playing = false; t = 0; hit.clear(); play(); }
      else if (a === 'back') { k = Math.max(0, k - 1); paint(); }
      else if (a === 'next') { k = Math.min(n - 1, k + 1); paint(); if (k === n - 1) ended(); }
    });
    if (range) range.addEventListener('input', () => { cancelAnimationFrame(raf); playing = false; t = (range.value / 1000) * total; paint(); });
    paint();
    return {
      play, pause, watched: () => seen, total,
      destroy() { dead = true; cancelAnimationFrame(raf); },
      /** For tests: jump to a time (or, when still, a scene). */
      seek(x) { if (still) k = Math.max(0, Math.min(n - 1, x)); else t = Math.max(0, Math.min(total, x)); paint(); if ((still && k === n - 1) || (!still && t >= total)) ended(); },
    };
  }
  S.clipPlayer = player;

  /** A clip, or only some of its scenes (scenes: [indices]), so one clip can open several lessons. */
  const pickScenes = (def, ks) => (def && ks ? Object.assign({}, def, { scenes: ks.map((k) => def.scenes[k]).filter(Boolean) }) : def);
  /** One scene of a clip as a still picture, an SVG string, for a card or a page. */
  S.clipStill = (name, k) => {
    const def = S.clips[name], sc = def && def.scenes[k];
    if (!sc) return '';
    const p = sc.hold == null ? 1 : sc.hold;
    let t = 0; for (let i = 0; i < k; i++) t += def.scenes[i].d;
    return `<svg class="clp-svg" viewBox="0 0 ${W} ${def.h || 200}" role="img" aria-label="${esc(strip(sc.cap))}">${sc.draw(p, K, t + sc.d * p)}</svg>`;
  };

  /* ---------- clip ---------- */
  // cfg: clip (a registered name), scenes ([indices]: play only these scenes, in this order), static (one frame for each scene),
  // stops ([scene indices] to pause at), watch (true: Check waits until it has been watched to the end).
  S.widget('clip', (host, cfg, ctx) => {
    const def = pickScenes(S.clips[cfg.clip], cfg.scenes);
    if (!def) { host.textContent = 'This clip could not be found.'; return { ready: () => true, check: () => ({ ok: true }) }; }
    const pl = player(host, def, { still: cfg.static, stops: cfg.stops, onEnd: () => ctx.changed && ctx.changed() });
    return {
      ready: () => !cfg.watch || pl.watched(),
      check: () => ({ ok: true }),
      destroy: pl.destroy,
      player: pl,
    };
  });

  /* ---------- tellers ---------- */
  // cfg: tellers: [{ name, who, when, for, clip }] (or facts: [[label, text], ...] in place of who, when and for), clip left out for words alone, start (index
  // shown first), watch (true: each telling must be watched to the end before Check), static (stills), label (in place of
  // Told by, such as Seen by), noun (in place of telling, such as view).
  S.widget('tellers', (host, cfg, ctx) => {
    const list = cfg.tellers || [];
    let cur = cfg.start || 0, pl = null;
    const seen = new Set();
    const w = el('div', 'clp-tel'); host.appendChild(w);
    const noun = cfg.noun || 'telling';
    w.innerHTML = `<div class="clp-told"><span class="lb">${cfg.label || 'Told by'}</span><div class="clp-pick"></div></div><dl class="clp-who"></dl><div class="clp-slot"></div>${cfg.watch && !cfg.static ? '<div class="clp-need" aria-live="polite"></div>' : ''}`;
    const pick = w.querySelector('.clp-pick'), who = w.querySelector('.clp-who'), slot = w.querySelector('.clp-slot'), need = w.querySelector('.clp-need');
    function head() {
      pick.innerHTML = list.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === cur}">${esc(x.name)}${cfg.watch && seen.has(i) ? '<span class="sn">watched</span>' : ''}</button>`).join('');
      if (need) need.textContent = seen.size === list.length ? `You have watched every ${noun}.` : `Watch each ${noun} to the end: ${seen.size} of ${list.length} watched.`;
    }
    function mount() {
      if (pl) pl.destroy();
      slot.innerHTML = '';
      const x = list[cur];
      who.innerHTML = (x.facts || [['Who', x.who], ['When', x.when], ['For', x.for]]).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
      const def = S.clips[x.clip];
      pl = def ? player(slot, def, { still: cfg.static, onEnd: () => { seen.add(cur); head(); if (ctx.changed) ctx.changed(); } }) : null;
      if (x.clip && !def) slot.textContent = 'This clip could not be found.';
      slot.hidden = !x.clip;
      head();
    }
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-i]'); if (!b || +b.dataset.i === cur) return; cur = +b.dataset.i; mount(); });
    mount();
    return {
      ready: () => !cfg.watch || cfg.static || seen.size === list.length,
      check: () => ({ ok: true }),
      destroy: () => { if (pl) pl.destroy(); },
      /** For tests: the player now showing, and a way to switch telling. */
      get player() { return pl; },
      show(i) { cur = i; mount(); },
    };
  });

  /* ---------- voice: a telling in someone else's voice (a screen type) ---------- */
  // sc: voices: [{ name, note, model }] (whose voice; note: what they did; model: one possible telling), points: [what a strong
  // telling does], event (what is being told), topic, subjectName. Set open: true on the screen so it is never marked.
  // For other subjects the words can change: as (Tell it as), placeholder, aria, cmp (the button that opens the points), tick,
  // modelBtn, modelAs, noun (telling), eventLabel (The event), and coach (the Coach's instructions, in place of History's).
  S.screenTypes.voice = (host, sc, ctx) => {
    const vs = sc.voices || [];
    let v = 0, opened = false, off = false;
    const box = el('div', 'mw', `
      ${vs.length > 1 ? `<div class="clp-as"><span class="lb">${sc.as || 'Tell it as'}</span><div class="clp-pick">${vs.map((x, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}">${esc(x.name)}</button>`).join('')}</div></div>` : ''}
      <div class="small clp-vn"></div>
      <div class="row mw-in"><textarea class="field" maxlength="1200" aria-label="${sc.aria || 'Your telling'}" placeholder="${sc.placeholder || 'I saw … (three or four sentences, as this person)'}"></textarea><button class="btn mic" type="button" hidden></button></div>
      <div class="row"><button class="btn small" type="button" data-cmp disabled>${sc.cmp || 'What a strong telling does'}</button><button class="btn quiet small" type="button" data-coach disabled>Ask the Coach</button></div>
      <div class="mw-coach"></div>
      <div class="mw-pts" hidden><div class="lab">${sc.tick || 'Tick each one your telling does'}</div><div class="mw-list">${(sc.points || []).map((pt, k) => `<button class="mw-pt" type="button" aria-pressed="false" data-k="${k}"><span class="bx" aria-hidden="true"></span><span>${pt}</span></button>`).join('')}</div>
        <div class="row"><button class="btn quiet small" type="button" data-model>${sc.modelBtn || 'Read one telling'}</button></div><div class="mw-model"></div></div>`);
    host.appendChild(box);
    const ta = box.querySelector('textarea'), cmp = box.querySelector('[data-cmp]'), coach = box.querySelector('[data-coach]'), pts = box.querySelector('.mw-pts'), vn = box.querySelector('.clp-vn');
    const setV = () => {
      vn.innerHTML = vs[v] ? vs[v].note : '';
      box.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === v)));
      const m = box.querySelector('.mw-model'); if (m.innerHTML) m.innerHTML = `<div class="ref"><span>${sc.modelAs || 'One telling, as'} ${esc(vs[v].name.charAt(0).toLowerCase() + vs[v].name.slice(1))}</span>${vs[v].model}</div>`;
    };
    const upd = () => { const long = ta.value.trim().length >= 40; cmp.disabled = off || opened || !long; coach.disabled = off || !long; };
    box.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { if (off) return; v = +b.dataset.v; setV(); }));
    ta.addEventListener('input', upd);
    S.mic(box.querySelector('.mic'), { onFinal: (x) => { if (ta.readOnly) return; ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.trim(); upd(); } });
    cmp.addEventListener('click', () => { opened = true; pts.hidden = false; cmp.hidden = true; upd(); ctx.changed(); if (pts.scrollIntoView) pts.scrollIntoView({ block: 'nearest' }); });
    box.querySelectorAll('.mw-pt').forEach((b) => b.addEventListener('click', () => { if (off) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }));
    box.querySelector('[data-model]').addEventListener('click', (ev) => { ev.currentTarget.hidden = true; box.querySelector('.mw-model').innerHTML = '<span></span>'; setV(); });
    coach.addEventListener('click', async () => {
      coach.disabled = true;
      const out = box.querySelector('.mw-coach'); out.innerHTML = '<div class="cb"></div>';
      const r = await S.probe(out.querySelector('.cb'), {
        system: S.VOICE + (sc.coach ? `\n\n${sc.coach}` : `\n\nThe student is writing a short telling of a past event in the voice of someone who was there (historical empathy, Lower Secondary History, ${sc.topic || 'Singapore before 1819'}). You have the points a strong telling makes. Never write a telling for them. In one sentence, name one detail that fits this person: their time, place, work or concerns. Then ask one question about the most important thing to improve: something this person could not have known or seen, something the sources do not allow, a later idea or object, or a missing concern of theirs.`),
        prompt: `${sc.eventLabel || 'The event'}: ${strip(sc.event || '')}\nThe voice: ${strip(vs[v] ? `${vs[v].name}, ${vs[v].note}` : '')}\nWhat a strong answer does: ${(sc.points || []).map(strip).join(' | ')}\n\nThe student's words: "${ta.value.trim().slice(0, 1200)}"`,
        fallback: () => '', label: 'Coach',
      });
      if (!r) out.innerHTML = `<p class="small">The live Coach is off. Compare your ${sc.noun || 'telling'} with the points instead.</p>`;
      upd();
    });
    setV();
    return {
      ready: () => opened,
      check: () => ({ neutral: true, head: 'Not marked.', msg: sc.after || 'A telling in someone else’s voice is never marked. The test of it is whether that person could have said it.' }),
      lock(on) { off = on; ta.readOnly = on; box.querySelectorAll('.mw-pt, [data-v]').forEach((b) => { b.disabled = on; }); upd(); },
      reveal() { if (!opened) cmp.click(); },
    };
  };
})();
