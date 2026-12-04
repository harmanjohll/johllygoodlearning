/* =========================================================
   Secondary Studio: interactives for light (Lower Sec)
   shadow    a lamp, a card and a screen: straight lines make the shadow
   sight     join a source, an object and the eye to show how we see
   raybox    turn a ray onto a plane mirror; angles from the normal
   surface   parallel rays on a smooth or a rough surface
   mirror    place the image of an object in a plane mirror
   curved    what a plane, a convex and a concave mirror show
   refract   a ray crossing between air and glass or water
   depth     a coin in a bowl, a straw in a glass: add water
   prism     white light through a prism onto a screen
   Each follows the contract in AUTHORING.md. Class prefix: lt-
   The physics is computed, not sketched: reflected angles are
   equal, and every refracted ray comes from the sine rule with
   n = 1.5 for glass and 1.33 for water. No angle of refraction
   is ever shown as a number.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
  const f = (v) => Math.round(v * 10) / 10;
  const pt = (x, y) => `${f(x)} ${f(y)}`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const UP = -Math.PI / 2, DOWN = Math.PI / 2;
  let uid = 0;

  S.css('light', `
.lt{width:100%;gap:10px}
.lt-stage{position:relative;width:100%;max-width:520px;line-height:0}
.lt-svg{width:100%;height:auto}
.lt-dark{color-scheme:dark;background:var(--bg);border-radius:8px;overflow:hidden}
.lt-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.lt-svg text.num{font:500 12px var(--mono)}
.lt-svg text.sym{font:italic 500 16px var(--math);fill:var(--ink)}
.lt-svg text.key{font:600 13px var(--text);fill:var(--ink)}
.lt-svg text.num,.lt-svg text.sym,.lt-svg text.key,.lt-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.lt-svg .ray{stroke:var(--subj);stroke-width:2.2;fill:none;stroke-linecap:round}
.lt-svg .ray.thin{stroke-width:1.1;opacity:.55}
.lt-svg .head{fill:var(--subj)}
.lt-svg .virt{stroke:var(--subj);stroke-width:1.6;stroke-dasharray:5 4;fill:none}
.lt-svg .norm{stroke:var(--ink3);stroke-width:1.3;stroke-dasharray:6 4;fill:none}
.lt-svg .ghost{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:1.5 4.5;stroke-linecap:round;fill:none}
.lt-svg .mir{stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;fill:none}
.lt-svg .hat{stroke:var(--ink3);stroke-width:1.1}
.lt-svg .pro,.lt-svg .sq{stroke:var(--ink3);stroke-width:1.1;fill:none}
.lt-svg .arc-i{stroke:var(--subj);stroke-width:1.4;fill:color-mix(in srgb,var(--subj) 22%,transparent)}
.lt-svg .arc-r{stroke:var(--shu);stroke-width:1.4;fill:color-mix(in srgb,var(--shu) 20%,transparent)}
.lt-svg .arc-g{stroke:var(--ink2);stroke-width:1.2;fill:color-mix(in srgb,var(--ink) 10%,transparent)}
.lt-svg .tgt{fill:none;stroke:var(--shu);stroke-width:2}
.lt-svg .tgt.hit{stroke:var(--ok);fill:color-mix(in srgb,var(--ok) 30%,transparent)}
.lt-svg .tgt-dot{fill:var(--shu)}
.lt-svg .box{fill:var(--paper);stroke:var(--ink2);stroke-width:1.5}
.lt-svg .slab{fill:var(--soft)}
.lt-svg .glass{fill:var(--soft);stroke:var(--line2);stroke-width:1.2}
.lt-svg .grid{stroke:var(--line);stroke-width:.8}
.lt-svg .eye{fill:var(--paper);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}
.lt-svg .iris{fill:var(--ink)}
.lt-svg .lampc{fill:var(--subj)}
.lt-svg .lampr{stroke:var(--subj);stroke-width:1.6;stroke-linecap:round}
.lt-svg .shade{fill:color-mix(in srgb,var(--ink) 16%,transparent)}
.lt-svg .scr{stroke:var(--ink3);stroke-width:3;stroke-linecap:round}
.lt-svg .shd{stroke:var(--ink);stroke-width:5}
.lt-svg .card{stroke:var(--ink);stroke-width:6;stroke-linecap:round}
.lt-svg .stem{stroke:var(--subj);stroke-width:1.6}
.lt-svg .path0{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:3 5;stroke-linecap:round}
.lt-svg .ball{fill:var(--bg2);stroke:var(--ink);stroke-width:1.8}
.lt-svg .crater{fill:none;stroke:var(--ink3);stroke-width:1.2}
.lt-svg .objdot{fill:var(--subj)}
.lt-svg .imgdot{fill:var(--paper);stroke:var(--subj);stroke-width:2;stroke-dasharray:3.2 2.2}
.lt-svg .imgdot.bad{stroke:var(--shu)}
.lt-svg .imgdot.good{stroke:var(--ok);stroke-dasharray:none}
.lt-svg .shape{fill:var(--soft);stroke:var(--subj);stroke-width:1.6;stroke-linejoin:round}
.lt-svg .shape.im{fill:none;stroke-dasharray:5 4}
.lt-svg .back{fill:color-mix(in srgb,var(--ink) 5%,transparent)}
.lt-svg .bead{fill:var(--subj)}
.lt-svg .bead.mid{fill:var(--shu)}
.lt-svg .frame{fill:var(--bg);stroke:var(--ink2);stroke-width:2}
.lt-cv-img{transition:transform .35s ease}
.lt-svg .dot-t{fill:var(--paper);stroke:var(--subj);stroke-width:1.5}
.lt-svg .cand{stroke:var(--ink2);stroke-width:1.8;stroke-dasharray:6 5;stroke-linecap:round}
.lt-svg .cand.on{stroke:var(--subj);stroke-width:2.6}
.lt-svg .cand.dim{opacity:.35}
.lt-svg .cup{fill:none;stroke:var(--ink2);stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round}
.lt-svg .water{fill:var(--soft)}
.lt-svg .surf{stroke:var(--subj);stroke-width:1.2}
.lt-svg .coin{fill:var(--ink)}
.lt-svg .coin.seen{fill:var(--paper);stroke:var(--ink);stroke-width:1.5;stroke-dasharray:3 2.4}
.lt-svg .stop{stroke:var(--shu);stroke-width:3;stroke-linecap:round}
.lt-svg .straw{stroke:var(--ink2);stroke-width:5;stroke-linecap:round;fill:none}
.lt-svg .straw.real{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:4 4}
.lt-svg .straw.seen{stroke:var(--subj)}
.lt-svg .prism{fill:color-mix(in srgb,var(--ink) 9%,transparent);stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round}
.lt-svg .beam{stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.lt-svg .beam-h{fill:var(--ink)}
.lt-svg .col{stroke-width:2.1;stroke-linecap:round;fill:none}
.lt-svg .col.dim{opacity:.22}
.lt-svg .land{stroke:var(--ink3);stroke-width:1}
.lt-prism{--lt-c0:#E5534B;--lt-c1:#F0883E;--lt-c2:#F2CC60;--lt-c3:#56B870;--lt-c4:#4F9BE8;--lt-c5:#6C6FE0;--lt-c6:#A66BD6}
.lt-grip{position:absolute;z-index:3;width:46px;height:46px;margin:-23px 0 0 -23px;padding:0;border-radius:50%;border:2px solid var(--subj);background:color-mix(in srgb,var(--subj) 14%,transparent);cursor:grab;touch-action:none;appearance:none;-webkit-user-select:none;user-select:none}
.lt-grip::after{content:"";position:absolute;inset:15px;border-radius:50%;background:var(--subj)}
.lt-grip.drag{cursor:grabbing;background:color-mix(in srgb,var(--subj) 26%,transparent)}
.lt-pad{position:absolute;inset:0;z-index:1;appearance:none;border:0;background:none;padding:0;cursor:crosshair;border-radius:6px}
.lt-node{position:absolute;z-index:2;width:58px;height:58px;margin:-29px 0 0 -29px;padding:0;border-radius:50%;border:2px solid transparent;background:none;cursor:pointer;appearance:none}
.lt-node:hover{border-color:var(--line2)}
.lt-node.on{border-color:var(--subj);background:color-mix(in srgb,var(--subj) 12%,transparent)}
.lt-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.lt-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.lt-read i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;background:var(--ink3)}
.lt-read i.ki{background:var(--subj)}.lt-read i.kr{background:var(--shu)}
.lt-lab{font-size:15px;color:var(--ink2);min-width:96px;text-align:center}
.lt .seg button{min-height:44px;padding:0 15px}
.lt .btn.small{min-height:44px}
.lt .seg button[aria-pressed=true]{background:var(--subj);color:var(--on)}
.lt-chips{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.lt-chip{appearance:none;min-width:44px;min-height:44px;padding:0 10px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);font:500 16px var(--mono);color:var(--ink);cursor:pointer}
.lt-chip[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.lt-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;max-width:460px}
.lt-col{appearance:none;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 4px;border-radius:8px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px var(--text);color:var(--ink);cursor:pointer}
.lt-col i{width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 0 1px var(--line2)}
.lt-col[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.lt-col.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 15%,var(--paper));box-shadow:inset 0 0 0 1px var(--ok)}
.lt-col.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
`);

  /* ---------- shared drawing helpers ---------- */
  const seg = (x1, y1, x2, y2, cls) => `<line class="${cls}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  /** An arrow head at (x, y) pointing along the screen angle a. */
  const head = (x, y, a, cls = 'head', s = 7) => {
    const c = Math.cos(a), si = Math.sin(a);
    const p = (dx, dy) => pt(x + dx * c - dy * si, y + dx * si + dy * c);
    return `<path class="${cls}" d="M${p(s * 0.9, 0)}L${p(-s * 0.7, s * 0.62)}L${p(-s * 0.7, -s * 0.62)}Z"/>`;
  };
  /** A ray from A to B, with an arrow part of the way along it. */
  const ray = (x1, y1, x2, y2, cls = 'ray', at = 0.55, hcls = 'head') =>
    seg(x1, y1, x2, y2, cls) + (at ? head(x1 + (x2 - x1) * at, y1 + (y2 - y1) * at, Math.atan2(y2 - y1, x2 - x1), hcls) : '');
  /** A filled sector between two screen angles (a positive angle turns clockwise on screen). */
  const sector = (cx, cy, r, a1, a2, cls) =>
    `<path class="${cls}" d="M${pt(cx, cy)}L${pt(cx + r * Math.cos(a1), cy + r * Math.sin(a1))}A${r} ${r} 0 0 ${a2 > a1 ? 1 : 0} ${pt(cx + r * Math.cos(a2), cy + r * Math.sin(a2))}Z"/>`;
  const label = (x, y, t, cls = '', anchor = 'middle') => `<text${cls ? ` class="${cls}"` : ''} x="${f(x)}" y="${f(y)}" text-anchor="${anchor}">${t}</text>`;
  const eye = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path class="eye" d="M-13 0Q0 -11 13 0Q0 11 -13 0Z"/><circle class="iris" cx="4" cy="0" r="4.4"/></g>`;
  const lamp = (x, y, r = 8) => {
    let h = `<circle class="lampc" cx="${x}" cy="${y}" r="${r}"/>`;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); h += seg(x + (r + 3) * c, y + (r + 3) * s, x + (r + 8) * c, y + (r + 8) * s, 'lampr'); }
    return h;
  };
  const rows = (list) => list.map(([k, v, dot]) => `<span>${dot ? `<i class="k${dot}"></i>` : ''}${k}</span><b>${v}</b>`).join('');
  const segCtl = (labels, cur, aria) => `<div class="seg" role="group" aria-label="${aria}">${labels.map((l, i) => `<button type="button" data-v="${i}" aria-pressed="${i === cur}">${l}</button>`).join('')}</div>`;

  /** A stage: an SVG in a positioned box, so HTML handles can sit on top of it. */
  function makeStage(w, W, H, aria, dark) {
    const st = el('div', `lt-stage${dark ? ' lt-dark' : ''}`, `<svg class="lt-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}"></svg>`);
    w.appendChild(st);
    const svg = st.querySelector('svg');
    return {
      st, svg,
      toView(ev) { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H]; },
      place(node, x, y) { node.style.left = (x / W * 100).toFixed(2) + '%'; node.style.top = (y / H * 100).toFixed(2) + '%'; },
    };
  }
  /** A round handle that can be dragged with a pointer or moved with the arrow keys. */
  function makeGrip(stage, aria, onMove, onKey) {
    const g = el('button', 'lt-grip'); g.type = 'button'; g.setAttribute('aria-label', aria);
    stage.st.appendChild(g);
    let on = false;
    g.addEventListener('pointerdown', (ev) => { on = true; g.classList.add('drag'); try { g.setPointerCapture(ev.pointerId); } catch (_) {} });
    g.addEventListener('pointermove', (ev) => { if (on) { const [x, y] = stage.toView(ev); onMove(x, y); } });
    const end = () => { on = false; g.classList.remove('drag'); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => g.addEventListener(t, end));
    g.addEventListener('keydown', (ev) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (k) { ev.preventDefault(); onKey(k[0], k[1]); } });
    return g;
  }

  /* ---------- shadow: straight lines from a lamp past a card ---------- */
  S.widget('shadow', (host, cfg, ctx) => {
    const W = 340, H = 200, lx = 26, ly = 100, sx = 306, hh = 20, GY = 158; // 10 units to 1 cm; the card is 4 cm tall
    const fixed = !!cfg.static, goal = !ctx.figure && cfg.goal ? cfg.goal : 0;
    let d = clamp(cfg.d || 20, 7, 26), frozen = fixed, last = 0;
    const tall = () => 112 / d;
    const cm = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1));
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'A lamp, a card and a screen, seen from the side');
    const read = el('div', 'lt-read'); w.appendChild(read);
    let grip = null, ctl = null;
    function set(v) { if (frozen) return; v = clamp(v, 7, 26); if (v === d) return; last = v < d ? -1 : 1; d = v; draw(); ctx.changed(); }
    if (!fixed) {
      ctl = el('div', 'nw-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Move the card towards the lamp">←</button><span class="lt-lab">Move the card</span><button class="nw-step" type="button" data-d="1" aria-label="Move the card towards the screen">→</button>');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b) set(d + (+b.dataset.d)); });
      grip = makeGrip(stage, 'The card. Drag it, or use the arrow keys, to move it between the lamp and the screen', (x) => set(Math.round((x - lx) / 10)), (dx, dy) => set(d + (dx || dy)));
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const cx = lx + d * 10, sh = hh * (sx - lx) / (cx - lx);
      let h = '';
      for (let k = -4; k <= 4; k++) { // a fan of rays; the card stops the ones that meet it
        const ty = ly + k * 23, yc = ly + (ty - ly) * (cx - lx) / (sx - lx);
        h += Math.abs(yc - ly) <= hh ? seg(lx, ly, cx, yc, 'ray thin') : seg(lx, ly, sx, ty, 'ray thin');
      }
      h += `<path class="shade" d="M${pt(cx, ly - hh)}L${pt(sx, ly - sh)}L${pt(sx, ly + sh)}L${pt(cx, ly + hh)}Z"/>`;
      h += ray(lx, ly, sx, ly - sh, 'ray', 0.32) + ray(lx, ly, sx, ly + sh, 'ray', 0.32);
      h += seg(sx, 6, sx, H - 6, 'scr') + seg(sx, ly - sh, sx, ly + sh, 'shd') + (fixed ? '' : seg(cx, ly + hh, cx, GY - 20, 'stem')) + seg(cx, ly - hh, cx, ly + hh, 'card') + lamp(lx, ly, 7);
      if (goal) h += `<path class="tgt" d="M${sx + 7} ${ly - goal * 5}h9v${goal * 10}h-9"/>`;
      h += label(8, ly + 34, 'lamp', 'halo', 'start') + label(sx - 8, 16, 'screen', 'halo', 'end') + label(cx, ly - hh - 9, 'card', 'halo');
      stage.svg.innerHTML = h;
      if (grip) stage.place(grip, cx, GY);
      if (ctl) { ctl.querySelector('[data-d="-1"]').disabled = d <= 7; ctl.querySelector('[data-d="1"]').disabled = d >= 26; }
      read.innerHTML = rows([['Lamp to card', d + ' cm'], ['Lamp to screen', '28 cm'], ['Height of card', '4 cm'], ['Height of shadow', cm(tall()) + ' cm']]);
      note.textContent = last < 0 ? 'Nearer the lamp, the card stops a wider spread of rays. The shadow grows.'
        : last > 0 ? 'Farther from the lamp, the card stops a narrower spread of rays. The shadow shrinks.'
          : cfg.quiet ? 'The bold lines are the two rays that just pass the edges of the card.'
            : 'The edges of the shadow lie on straight lines from the lamp past the edges of the card.';
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (!goal) return { ok: true };
        const t = tall(), ok = Math.abs(t - goal) < 0.01;
        return { ok, msg: ok ? '' : `The shadow is ${cm(t)} cm tall, ${t > goal ? 'taller' : 'shorter'} than the ${goal} cm strip. Should the card stop a ${t > goal ? 'narrower' : 'wider'} spread of rays, or a ${t > goal ? 'wider' : 'narrower'} one?` };
      },
      retry() {},
      reveal() { if (goal) { d = Math.round(112 / goal); last = 0; draw(); } },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- sight: which way does the light go when we see something? ---------- */
  S.widget('sight', (host, cfg, ctx) => {
    const W = 340, H = 200, NODE = { S: [50, 48], O: [196, 150], E: [292, 54] }, PAIRS = [['S', 'O'], ['O', 'E'], ['S', 'E']];
    const src = cfg.src || 'lamp', obj = cfg.obj || 'ball';
    const nm = { S: 'the ' + src, O: 'the ' + obj, E: 'the eye' };
    const fixed = !!cfg.static;
    let arrows = (cfg.arrows || []).slice(), from = null, frozen = fixed, said = '';
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, `${cap(nm.S)}, ${nm.O} and an eye`);
    const btn = {};
    if (!fixed) Object.keys(NODE).forEach((k) => {
      const b = el('button', 'lt-node'); b.type = 'button'; b.dataset.n = k;
      stage.st.appendChild(b); stage.place(b, NODE[k][0], NODE[k][1]); btn[k] = b;
      b.addEventListener('click', () => tap(k));
    });
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!fixed) {
      const tools = el('div', 'nw-ctl', '<button class="btn small quiet" type="button" data-undo>Undo a ray</button><button class="btn small quiet" type="button" data-reset>Start again</button>');
      w.appendChild(tools);
      tools.addEventListener('click', (ev) => {
        if (frozen) return;
        if (ev.target.closest('[data-undo]')) arrows.pop(); else if (ev.target.closest('[data-reset]')) arrows = []; else return;
        from = null; said = ''; draw(); ctx.changed();
      });
    }
    function tap(n) {
      if (frozen) return;
      if (from == null) { from = n; said = `A ray starts at ${nm[n]}. Now tap where that light goes.`; }
      else if (from === n) { from = null; said = ''; }
      else { arrows = arrows.filter((x) => x !== from + n && x !== n + from); arrows.push(from + n); said = `Ray drawn from ${nm[from]} to ${nm[n]}.`; from = null; ctx.changed(); }
      draw();
    }
    function draw() {
      let h = '';
      PAIRS.forEach(([p, q]) => {
        const [x1, y1] = NODE[p], [x2, y2] = NODE[q], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, g = 27;
        const a = [x1 + ux * g, y1 + uy * g], b = [x2 - ux * g, y2 - uy * g];
        if (arrows.includes(p + q)) h += ray(a[0], a[1], b[0], b[1]);
        else if (arrows.includes(q + p)) h += ray(b[0], b[1], a[0], a[1]);
        else h += seg(a[0], a[1], b[0], b[1], 'path0');
      });
      const [ox, oy] = NODE.O, [ex, ey] = NODE.E;
      h += lamp(NODE.S[0], NODE.S[1], src === 'Sun' ? 12 : 9);
      h += `<circle class="ball" cx="${ox}" cy="${oy}" r="15"/>` + (obj === 'Moon' ? `<circle class="crater" cx="${ox - 5}" cy="${oy - 4}" r="3.4"/><circle class="crater" cx="${ox + 5}" cy="${oy + 5}" r="2.4"/><circle class="crater" cx="${ox + 6}" cy="${oy - 6}" r="1.6"/>` : '');
      h += eye(ex, ey, deg(Math.atan2(oy - ey, ox - ex)));
      h += label(NODE.S[0], NODE.S[1] + 38, cap(src), 'halo') + label(ox, oy + 34, cap(obj), 'halo') + label(ex, ey + 32, 'Eye', 'halo');
      stage.svg.innerHTML = h;
      Object.keys(btn).forEach((k) => { btn[k].classList.toggle('on', from === k); btn[k].setAttribute('aria-label', `${cap(nm[k])}. ${from === k ? 'A ray starts here' : from ? 'Tap to end the ray here' : 'Tap to start a ray here'}`); });
      note.textContent = said || (fixed ? '' : arrows.length ? 'Add another ray, or check your drawing.' : 'Tap where a ray of light starts, then tap where it goes.');
    }
    draw();
    const has = (x) => arrows.includes(x);
    return {
      ready: () => arrows.length > 0,
      check() {
        let msg = '';
        if (has('EO') || has('ES')) msg = 'A ray starts at the eye in your drawing. The eye gives out no light: it only receives light.';
        else if (has('OS')) msg = `A ray runs from ${nm.O} to ${nm.S}. ${cap(nm.O)} gives out no light of its own.`;
        else if (has('OE') && !has('SO')) msg = `Light leaves ${nm.O} in your drawing, but ${nm.O} gives out no light of its own. Where does that light come from first?`;
        else if (has('SO') && !has('OE')) msg = `Light reaches ${nm.O}, but none of it enters the eye yet. You see ${nm.O} only when light from it enters your eye.`;
        else if (has('SE') && !has('SO')) msg = `That ray shows how the eye sees ${nm.S}. The question is about ${nm.O}.`;
        else if (has('SE')) msg = `The ray from ${nm.S} straight to the eye is how the eye sees ${nm.S}, not ${nm.O}. Keep only the light that shows ${nm.O}.`;
        return { ok: !msg && has('SO') && has('OE'), msg };
      },
      retry() { from = null; said = ''; draw(); },
      reveal() { arrows = ['SO', 'OE']; from = null; said = `Light travels from ${nm.S} to ${nm.O}, and ${nm.O} reflects some of it into the eye.`; draw(); },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- raybox: a ray on a plane mirror ---------- */
  S.widget('raybox', (host, cfg, ctx) => {
    const W = 340, H = 214, px = 170, py = 192, R = 148;
    const fixed = !!cfg.static, task = !ctx.figure && cfg.task ? cfg.task : null; // 'angle' | 'target'
    const named = cfg.names !== false, snap = cfg.snap || (task ? 5 : 1);
    const showI = cfg.showI !== false, showR = cfg.showR !== false, glance = !!cfg.showGlance || !!ctx.free;
    let a = clamp(cfg.a == null ? 50 : cfg.a, 0, 80), shown = false, solved = false, frozen = fixed, last = 0;
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'A ray of light striking a plane mirror');
    const read = el('div', 'lt-read'); w.appendChild(read);
    let grip = null, ctl = null;
    function set(v) { if (frozen) return; v = clamp(Math.round(v / snap) * snap, 0, 80); if (v === a) return; last = v > a ? 1 : -1; a = v; shown = false; draw(); ctx.changed(); }
    if (!fixed) {
      ctl = el('div', 'nw-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Turn the ray towards the normal">−</button><span class="lt-lab">Turn the ray</span><button class="nw-step" type="button" data-d="1" aria-label="Turn the ray away from the normal">+</button>');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b) set(+b.dataset.d > 0 ? Math.floor(a / 5) * 5 + 5 : Math.ceil(a / 5) * 5 - 5); });
      grip = makeGrip(stage, 'The ray box. Drag it, or use the arrow keys, to turn the incident ray',
        (x, y) => set(deg(Math.atan2(px - x, py - y))), (dx, dy) => set(a + (dy - dx) * snap));
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const ar = rad(a), sx = px - R * Math.sin(ar), sy = py - R * Math.cos(ar), ex = px + R * Math.sin(ar);
      const seeRef = task !== 'target' || shown, arcs = !(task === 'angle' && !solved);
      let h = '';
      for (let x = 34; x <= 316; x += 12) h += seg(x, py, x - 7, py + 9, 'hat');
      h += seg(22, py, 318, py, 'mir');
      if (cfg.scale === 'mirror') { // a protractor laid on the mirror: it reads the angle from the mirror surface
        h += `<path class="pro" d="M${px - 100} ${py}A100 100 0 0 1 ${px + 100} ${py}"/>`;
        for (let t = 0; t <= 180; t += 10) {
          const q = -Math.PI + rad(t), c = Math.cos(q), s = Math.sin(q);
          h += seg(px + 93 * c, py + 93 * s, px + 100 * c, py + 100 * s, 'pro');
          if (t > 0 && t < 180) h += label(px + 111 * c, py + 111 * s + 4, t <= 90 ? t : 180 - t, 'num');
        }
      }
      h += seg(px, py, px, 16, 'norm') + `<path class="sq" d="M${px} ${py - 9}h9v9"/>`;
      if (arcs && a > 0) {
        if (showI) h += sector(px, py, 40, UP - ar, UP, 'arc-i');
        if (showR && seeRef) h += sector(px, py, 40, UP, UP + ar, 'arc-r');
      }
      if (cfg.showGlance) {
        h += sector(px, py, 34, -Math.PI, UP - ar, 'arc-g');
        const q = (-Math.PI + UP - ar) / 2; h += label(px + 56 * Math.cos(q), py + 56 * Math.sin(q) + 4, (90 - a) + '°', 'num');
      }
      h += ray(sx, sy, px, py) + (seeRef ? ray(px, py, ex, sy) : '');
      if (named && arcs && a >= 14) {
        if (showI) h += label(px + 56 * Math.cos(UP - ar / 2), py + 56 * Math.sin(UP - ar / 2) + 5, 'i', 'sym');
        if (showR && seeRef) h += label(px + 56 * Math.cos(UP + ar / 2), py + 56 * Math.sin(UP + ar / 2) + 5, 'r', 'sym');
      }
      if (named) h += label(px + (a < 8 ? 8 : 0), 13, 'normal', 'halo', a < 8 ? 'start' : 'middle');
      if (cfg.labels && a >= 25) {
        const mx2 = R * 0.56 * Math.sin(ar), my2 = py - R * 0.56 * Math.cos(ar);
        h += label(px - mx2 - 12, my2, 'incident ray', 'halo', 'end') + label(px + mx2 + 12, my2, 'reflected ray', 'halo', 'start');
      }
      if (task === 'target') {
        const tr = rad(cfg.target), tx = px + 132 * Math.sin(tr), ty = py - 132 * Math.cos(tr);
        h += `<circle class="tgt${shown && a === cfg.target ? ' hit' : ''}" cx="${f(tx)}" cy="${f(ty)}" r="10"/><circle class="tgt-dot" cx="${f(tx)}" cy="${f(ty)}" r="2.6"/>` + label(tx + 15, ty - 9, 'target', 'halo', 'start');
      }
      h += `<g transform="translate(${f(sx)} ${f(sy)}) rotate(${f(90 - a)})"><rect class="box" x="-22" y="-8" width="22" height="16" rx="3"/></g>`;
      stage.svg.innerHTML = h;
      if (grip) stage.place(grip, sx, sy);
      if (ctl) { ctl.querySelector('[data-d="-1"]').disabled = a <= 0; ctl.querySelector('[data-d="1"]').disabled = a >= 80; }
      const list = [];
      if (!(task === 'angle' && cfg.readout === false && !solved)) {
        if (showI) list.push([named ? 'Angle of incidence' : 'Incoming ray to dashed line', a + '°', 'i']);
        if (showR) list.push([named ? 'Angle of reflection' : 'Outgoing ray to dashed line', seeRef ? a + '°' : 'hidden', 'r']);
      }
      if (glance && !fixed) list.push(['Ray to mirror surface', (90 - a) + '°', '']);
      read.innerHTML = rows(list); read.hidden = !list.length;
      const inc = named ? 'incident ray' : 'incoming ray', ref = named ? 'reflected ray' : 'outgoing ray', nor = named ? 'normal' : 'dashed line';
      note.textContent = fixed ? ''
        : task === 'angle' && !solved ? `The ray crosses the scale at ${90 - a}°.`
          : task === 'target' && !shown ? 'The reflected ray stays hidden until you check.'
            : a === 0 ? `Along the ${nor}: the ray is reflected straight back along its own path.`
              : cfg.quiet ? `The ${inc} is ${a}° from the ${nor}. Read the angle on the other side.`
              : last > 0 ? `The ${inc} swings away from the ${nor}, and the ${ref} swings away by the same amount.`
                : last < 0 ? `The ${inc} moves towards the ${nor}, and the ${ref} moves towards it by the same amount.`
                  : `The ${ref} leaves on the other side of the ${nor}, at the same angle.`;
    }
    draw();
    return {
      ready: () => true,
      check() {
        if (task === 'angle') {
          const ok = a === cfg.want; if (ok) solved = true; draw();
          return { ok, msg: ok ? '' : 90 - a === cfg.want ? `That ray is ${cfg.want}° from the mirror surface, so its angle of incidence is ${a}°. The angle of incidence is measured from the normal.` : `That ray is ${90 - a}° from the mirror surface. What should the scale read when the ray is ${cfg.want}° from the normal?` };
        }
        if (task === 'target') {
          shown = true; draw(); const ok = a === cfg.target;
          return { ok, msg: ok ? '' : `The reflected ray left at ${a}° from the normal, the same as the angle of incidence. The target is at ${cfg.target}° from the normal.` };
        }
        return { ok: true };
      },
      retry() { if (task === 'target') { shown = false; draw(); } },
      reveal() { if (task === 'angle') a = cfg.want; if (task === 'target') a = cfg.target; shown = true; solved = true; last = 0; draw(); },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- surface: parallel rays on a smooth or a rough surface ---------- */
  S.widget('surface', (host, cfg, ctx) => {
    const W = 340, H = 206, y0 = 158, th = rad(28);
    const XS = [66, 118, 170, 222, 274], TILT = [-16, 12, -8, 20, -13], JIT = [4, -3, 5, -4, 4, -5];
    const fixed = !!cfg.static, d = [Math.sin(th), Math.cos(th)];
    let rough = cfg.rough ? 1 : 0, k = rough, sel = cfg.sel == null ? null : cfg.sel, raf = 0, frozen = fixed;
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'Five parallel rays of light striking a surface');
    let ctl = null, chips = null;
    if (!fixed) {
      ctl = el('div', 'nw-ctl', segCtl(['Smooth', 'Rough'], rough, 'Surface'));
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (b && !frozen) go(+b.dataset.v); });
      chips = el('div', 'lt-chips', `<span class="lt-lab">Inspect a ray</span>${XS.map((_, i) => `<button class="lt-chip" type="button" data-r="${i}" aria-label="Inspect ray ${i + 1}">${i + 1}</button>`).join('')}`);
      w.appendChild(chips);
      chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-r]'); if (!b || frozen) return; sel = sel === +b.dataset.r ? null : +b.dataset.r; draw(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'), line = el('div', 'nw-note'); w.appendChild(note); w.appendChild(line);
    function go(target) {
      if (target === rough) return;
      rough = target; cancelAnimationFrame(raf); ctx.changed();
      if (S.reducedMotion()) { k = target; draw(); return; }
      const k0 = k, t0 = performance.now();
      const step = (now) => { if (!host.isConnected) return; const u = clamp((now - t0) / 380, 0, 1); k = k0 + (target - k0) * u * u * (3 - 2 * u); draw(); if (u < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    const clip = (x, y, dx, dy, max) => { let L = max; if (dx > 0) L = Math.min(L, (W - 8 - x) / dx); if (dx < 0) L = Math.min(L, (8 - x) / dx); if (dy < 0) L = Math.min(L, (8 - y) / dy); return L; };
    function draw() {
      const pts = [[12, y0 + JIT[0] * k * 0.5]];
      XS.forEach((x, i) => { const t = rad(TILT[i] * k), c = 13 * Math.cos(t), s = 13 * Math.sin(t); pts.push([x - 26, y0 + JIT[i] * k], [x - c, y0 + s], [x + c, y0 - s]); });
      pts.push([XS[4] + 26, y0 + JIT[5] * k], [328, y0 - 2 * k]);
      const pl = pts.map((p) => pt(p[0], p[1])).join('L');
      let h = `<path class="slab" d="M${pl}L328 ${H - 6}L12 ${H - 6}Z"/><path class="mir" d="M${pl}"/>`, top = '';
      XS.forEach((x, i) => {
        const t = rad(TILT[i] * k), n = [-Math.sin(t), -Math.cos(t)], dn = d[0] * n[0] + d[1] * n[1], r = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]];
        const on = sel === i, nl = on ? 62 : 30, rl = clip(x, y0, r[0], r[1], 100);
        let g = seg(x, y0, x + nl * n[0], y0 + nl * n[1], 'norm');
        if (on) {
          const aN = Math.atan2(n[1], n[0]), aI = Math.atan2(-d[1], -d[0]), aR = Math.atan2(r[1], r[0]);
          g += sector(x, y0, 30, aI, aN, 'arc-i') + sector(x, y0, 30, aN, aR, 'arc-r');
        }
        g += ray(x - 122 * d[0], y0 - 122 * d[1], x, y0, on || sel == null ? 'ray' : 'ray thin', on || sel == null ? 0.5 : 0) + ray(x, y0, x + rl * r[0], y0 + rl * r[1], on || sel == null ? 'ray' : 'ray thin', on || sel == null ? 0.6 : 0);
        g += label(x - 122 * d[0] - 9, y0 - 122 * d[1] + 2, i + 1, 'num');
        if (on) top += g; else h += g;
      });
      stage.svg.innerHTML = h + top;
      if (ctl) ctl.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === rough)));
      if (chips) chips.querySelectorAll('[data-r]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r === sel)));
      note.textContent = cfg.quiet ? (rough ? 'Rough surface. The dashed line at each ray is the normal at that point.' : 'Smooth surface. The dashed line at each ray is the normal at that point.')
        : rough ? 'Rough surface: the normals point in different directions, so the reflected rays leave in different directions.' : 'Smooth surface: every normal points the same way, so the reflected rays stay parallel.';
      const ang = sel == null ? 0 : Math.round(Math.abs(28 - TILT[sel] * rough));
      line.textContent = sel == null ? '' : `Ray ${sel + 1}: angle of incidence ${ang}°, angle of reflection ${ang}°.`;
      line.hidden = sel == null;
    }
    draw();
    return {
      ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {},
      lock(on) { frozen = on || fixed; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- mirror: where is the image in a plane mirror? ---------- */
  S.widget('mirror', (host, cfg, ctx) => {
    const W = 340, H = 226, c = 32, ox = 10, oy = 10, cols = 10, nrows = 6, mx = cfg.mx || 5, L = 'ABCDE';
    const gx = (i) => ox + c * i, gy = (j) => oy + c * j;
    const fixed = !!cfg.static, obj = cfg.obj || [[2, 3]], many = obj.length > 1, eyeAt = cfg.eye || null;
    const want = (k) => [2 * mx - obj[k][0], obj[k][1]];
    const img = obj.map((_, k) => (cfg.solved ? want(k) : null));
    let cur = 0, solved = !!cfg.solved, frozen = fixed;
    const bad = new Set();
    const sq = (n) => `${n} ${n === 1 ? 'square' : 'squares'}`;
    const good = (k) => !!img[k] && img[k][0] === want(k)[0] && img[k][1] === want(k)[1];
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'A plane mirror seen from above, with a grid for measuring');
    let grip = null, pick = null;
    function place(k, i, j, tapped) {
      if (frozen) return;
      img[k] = [clamp(i, 0, cols), clamp(j, 0, nrows)]; bad.delete(k); solved = false;
      if (tapped && many) { const nx = img.findIndex((v) => !v); if (nx !== -1) cur = nx; }
      draw(); ctx.changed();
    }
    const nudge = (dx, dy) => { const p = img[cur]; if (!p) place(cur, mx + 1, obj[cur][1] === 0 ? 1 : 0, false); else place(cur, p[0] + dx, p[1] + dy, false); };
    if (!fixed) {
      const pad = el('button', 'lt-pad'); pad.type = 'button'; pad.setAttribute('aria-label', 'The grid. Tap a point to place the image there, or use the arrow keys');
      stage.st.appendChild(pad);
      pad.addEventListener('click', (ev) => { if (!ev.detail && !ev.clientX) return; const [x, y] = stage.toView(ev); place(cur, Math.round((x - ox) / c), Math.round((y - oy) / c), true); });
      pad.addEventListener('keydown', (ev) => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (m) { ev.preventDefault(); nudge(m[0], m[1]); } });
      grip = makeGrip(stage, 'The image point. Drag it, or use the arrow keys, to move it', (x, y) => place(cur, Math.round((x - ox) / c), Math.round((y - oy) / c), false), nudge);
      if (many) {
        pick = el('div', 'lt-chips', `<span class="lt-lab">Placing</span>${obj.map((_, k) => `<button class="lt-chip" type="button" data-k="${k}" aria-label="Place the image of ${L[k]}">${L[k]}′</button>`).join('')}`);
        w.appendChild(pick);
        pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (b && !frozen) { cur = +b.dataset.k; draw(); } });
      }
      const ctl = el('div', 'nw-ctl', [['←', -1, 0, 'left'], ['↑', 0, -1, 'up'], ['↓', 0, 1, 'down'], ['→', 1, 0, 'right']].map(([g, dx, dy, n]) => `<button class="nw-step" type="button" data-dx="${dx}" data-dy="${dy}" aria-label="Move the image point ${n} one square">${g}</button>`).join(''));
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-dx]'); if (b) nudge(+b.dataset.dx, +b.dataset.dy); });
    }
    const note = el('div', 'nw-note'), note2 = el('div', 'nw-note'); w.appendChild(note); w.appendChild(note2);
    function hits() { // where the two rays that reach the eye meet the mirror (grid units)
      const I = want(0);
      return [-0.26, 0.26].map((dy) => { const e = [eyeAt[0], eyeAt[1] + dy], t = (mx - e[0]) / (I[0] - e[0]); return { e, m: [mx, e[1] + t * (I[1] - e[1])] }; });
    }
    function draw() {
      const X = gx(mx);
      let h = `<rect class="back" x="${X}" y="${oy}" width="${gx(cols) - X}" height="${c * nrows}"/>`;
      for (let i = 0; i <= cols; i++) h += seg(gx(i), oy, gx(i), gy(nrows), 'grid');
      for (let j = 0; j <= nrows; j++) h += seg(ox, gy(j), gx(cols), gy(j), 'grid');
      for (let y = oy + 2; y < gy(nrows); y += 12) h += seg(X, y, X + 7, y + 7, 'hat');
      h += seg(X, 4, X, gy(nrows) + 6, 'mir');
      h += label(ox + 2, H - 5, 'in front of the mirror', '', 'start') + label(gx(cols) - 2, H - 5, 'behind the mirror', '', 'end');
      const done = solved || (ctx.figure && obj.every((_, k) => good(k)));
      if (many && cfg.join !== false) h += `<path class="shape" d="M${obj.map((p) => pt(gx(p[0]), gy(p[1]))).join('L')}Z"/>`;
      if (many && cfg.join !== false && img.every(Boolean)) h += `<path class="shape im" d="M${img.map((p) => pt(gx(p[0]), gy(p[1]))).join('L')}Z"/>`;
      if (done) obj.forEach((p, k) => {
        const q = want(k); h += seg(gx(p[0]), gy(p[1]), gx(q[0]), gy(q[1]), 'ghost') + `<path class="sq" d="M${X - 8} ${gy(p[1])}v-8h8"/>`;
        if (!many) { const dd = mx - p[0]; h += label((gx(p[0]) + X) / 2, gy(p[1]) + 17, sq(dd), 'num') + label((gx(q[0]) + X) / 2, gy(q[1]) + 17, sq(dd), 'num'); }
      });
      let straight = 0;
      if (eyeAt) {
        const o = obj[0], p = img[0];
        hits().forEach(({ e, m }) => {
          h += ray(gx(o[0]), gy(o[1]), gx(m[0]), gy(m[1]), 'ray', 0.55) + ray(gx(m[0]), gy(m[1]), gx(e[0]), gy(e[1]), 'ray', 0.55);
          if (p) {
            h += seg(gx(m[0]), gy(m[1]), gx(p[0]), gy(p[1]), 'virt');
            const u = [e[0] - m[0], e[1] - m[1]], v = [m[0] - p[0], m[1] - p[1]];
            if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-6 && u[0] * v[0] + u[1] * v[1] > 0) straight++;
          }
        });
        h += eye(gx(eyeAt[0]) - 12, gy(eyeAt[1]), 0);
      }
      obj.forEach((p, k) => { h += `<circle class="objdot" cx="${gx(p[0])}" cy="${gy(p[1])}" r="${many ? 5 : 7}"/>` + label(gx(p[0]) - (many ? 11 : 0), gy(p[1]) - (many ? 8 : 13), many ? L[k] : 'object', many ? 'key' : 'halo'); });
      img.forEach((p, k) => { if (p) h += `<circle class="imgdot${bad.has(k) ? ' bad' : ''}${done && good(k) ? ' good' : ''}" cx="${gx(p[0])}" cy="${gy(p[1])}" r="${many ? 6 : 7.5}"/>` + label(gx(p[0]) + (many ? 12 : 0), gy(p[1]) - (many ? 8 : 13), many ? L[k] + '′' : 'image', many ? 'key' : 'halo'); });
      stage.svg.innerHTML = h;
      if (grip) { grip.hidden = !img[cur]; if (img[cur]) stage.place(grip, gx(img[cur][0]), gy(img[cur][1])); }
      if (pick) pick.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === cur)));
      const p = img[cur], dO = mx - obj[cur][0], O = many ? L[cur] : 'the object', I = many ? L[cur] + '′' : 'the image';
      const where = !p ? '' : p[0] < mx ? `${sq(mx - p[0])} in front of the mirror` : p[0] === mx ? 'on the mirror surface' : `${sq(p[0] - mx)} behind the mirror`;
      note.textContent = fixed && !cfg.solved ? '' : !p ? (many ? `Tap a grid point to place ${I}, the image of ${O}.` : 'Tap a grid point to place the image.') : `${cap(O)} is ${sq(dO)} in front of the mirror. ${cap(I)} is ${where}.`;
      note2.hidden = !eyeAt || fixed;
      note2.textContent = !img[0] ? 'The solid lines are real rays. Place the image to draw the dashed lines.'
        : straight === 2 ? 'Both dashed lines run straight on from the reflected rays. They meet at the image.'
          : straight === 1 ? 'One dashed line is straight. The other bends at the mirror.'
            : 'The dashed lines bend at the mirror. The eye follows each ray straight back, so the image is not there.';
    }
    const why = (k) => {
      const [x, y] = img[k], dd = mx - obj[k][0], I = many ? L[k] + '′' : 'The image', O = many ? L[k] : 'the object';
      if (x < mx) return `${many ? I : 'That point'} is in front of the mirror. The image appears behind it.`;
      if (x === mx) return `${many ? I : 'That point'} is on the mirror surface. ${cap(O)} is ${sq(dd)} in front of the mirror, and its image is not at the surface.`;
      if (y !== obj[k][1]) return `The line joining ${O} to ${many ? I : 'its image'} must meet the mirror at 90°. Yours is slanted.`;
      return `${I} is level with ${O}, but it is ${sq(x - mx)} behind the mirror while ${O} is ${sq(dd)} in front.`;
    };
    draw();
    return {
      ready: () => img.every(Boolean),
      check() {
        bad.clear(); let msg = '';
        obj.forEach((_, k) => { if (!good(k)) { bad.add(k); if (!msg) msg = img[k] ? why(k) : 'Place every image point first.'; } });
        const ok = !bad.size; solved = ok; if (!ok && many) cur = [...bad][0];
        draw(); return { ok, msg };
      },
      retry() { bad.clear(); draw(); },
      reveal() { obj.forEach((_, k) => { img[k] = want(k); }); bad.clear(); solved = true; draw(); },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- curved: what three kinds of mirror show ---------- */
  S.widget('curved', (host, cfg, ctx) => {
    const W = 340, H = 196, KIND = ['plane', 'convex', 'concave'], SCALE = [1, 0.45, 2.5], cx = 216, cy = 122, hw = 56, hv = 42;
    const fixed = !!cfg.static, task = !ctx.figure && cfg.task ? cfg.task : null; // 'wide' | 'magnify'
    let k = Math.max(0, KIND.indexOf(cfg.kind || 'plane')), touched = false, frozen = fixed;
    const id = 'lt-cv' + (++uid);
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'A row of seven beads and what a mirror shows of them');
    const beads = [...Array(7)].map((_, i) => `<circle class="bead${i === 3 ? ' mid' : ''}" cx="${(i - 3) * 36}" cy="0" r="10"/>`).join('');
    stage.svg.innerHTML = `<defs><clipPath id="${id}"><rect x="${cx - hw}" y="${cy - hv}" width="${2 * hw}" height="${2 * hv}" rx="8"/></clipPath></defs>
      <g transform="translate(${cx} 28)">${beads}</g>${label(8, 32, 'real beads', '', 'start')}
      <rect class="frame" x="${cx - hw}" y="${cy - hv}" width="${2 * hw}" height="${2 * hv}" rx="8"/>
      <g clip-path="url(#${id})"><g class="lt-cv-img">${beads}</g></g>
      ${eye(20, cy, 0)}<path class="mir" data-prof d=""/>${label(46, cy + 60, 'side view')}${label(cx, cy + 60, 'in the mirror')}`;
    const imgG = stage.svg.querySelector('.lt-cv-img'), prof = stage.svg.querySelector('[data-prof]');
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw-ctl', segCtl(['Plane', 'Convex', 'Concave'], k, 'Kind of mirror'));
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (!b || frozen) return; k = +b.dataset.v; touched = true; draw(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      imgG.style.transform = `translate(${cx}px,${cy}px) scale(${SCALE[k]})`;
      prof.setAttribute('d', `M76 ${cy - 36}Q${[76, 56, 96][k]} ${cy} 76 ${cy + 36}`);
      if (ctl) ctl.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === k)));
      note.textContent = ['Plane mirror: 3 of the 7 beads fit in the mirror, each the same size as the real bead.',
        'Convex mirror: all 7 beads fit, each one smaller. The image is smaller, but the view is wider.',
        'Concave mirror, held close: 1 bead fills the mirror, magnified. More detail, but a narrower view.'][k];
    }
    draw();
    const need = task === 'wide' ? 1 : task === 'magnify' ? 2 : -1;
    return {
      ready: () => !task || touched,
      check() {
        if (!task || k === need) return { ok: true };
        return { ok: false, msg: task === 'wide'
          ? (k === 0 ? 'The plane mirror shows 3 of the 7 beads. Count the beads in the other two.' : 'The concave mirror shows a single bead. Magnifying an image narrows the view.')
          : (k === 0 ? 'In the plane mirror each bead is the same size as the real one. Look for the mirror that makes it larger.' : 'In the convex mirror every bead is smaller than the real one.') };
      },
      retry() {},
      reveal() { if (task) { k = need; touched = true; draw(); } },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- refract: a ray crossing between air and glass or water ---------- */
  S.widget('refract', (host, cfg, ctx) => {
    const mode = cfg.mode || 'in', block = mode === 'block', out = mode === 'out', W = 340, H = block ? 248 : 236, N = { glass: 1.5, water: 1.33 }, T = 17;
    const fixed = !!cfg.static, task = !ctx.figure && cfg.task ? cfg.task : null; // 'straight' | 'predict'
    const predict = task === 'predict', want = out ? 2 : 0;
    let medium = cfg.medium === 'water' ? 'water' : 'glass';
    const amax = () => (out ? (medium === 'glass' ? 35 : 40) : 70);
    let a = clamp(cfg.a == null ? 40 : cfg.a, 0, amax()), sel = null, solved = false, frozen = fixed, raf = 0, phase = 4, then = 0, geo = null, badSel = false;
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, `A ray of light passing between air and ${medium}`);
    stage.svg.innerHTML = '<g data-main></g><g data-dots></g>';
    const main = stage.svg.querySelector('[data-main]'), dotsG = stage.svg.querySelector('[data-dots]');
    const read = el('div', 'lt-read'); w.appendChild(read);
    let grip = null, ctl = null, abc = null, med = null;
    function set(v) { if (frozen || predict) return; v = clamp(Math.round(v / 5) * 5, 0, amax()); if (v === a) return; a = v; draw(); ctx.changed(); }
    if (!fixed && !predict) {
      ctl = el('div', 'nw-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Turn the ray towards the normal">−</button><span class="lt-lab">Turn the ray</span><button class="nw-step" type="button" data-d="1" aria-label="Turn the ray away from the normal">+</button>');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b) set(a + 5 * (+b.dataset.d)); });
      grip = makeGrip(stage, 'The ray box. Drag it, or use the arrow keys, to turn the incident ray', (x, y) => {
        const p = block ? [120, 78] : [170, 118]; set(deg(Math.atan2(p[0] - x, out ? y - p[1] : p[1] - y)));
      }, (dx, dy) => set(a + 5 * ((out ? -dy : dy) - dx)));
      if (cfg.media) {
        med = el('div', 'nw-ctl', segCtl(['Glass', 'Water'], medium === 'glass' ? 0 : 1, 'Material'));
        w.appendChild(med);
        med.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (!b || frozen) return; medium = +b.dataset.v ? 'water' : 'glass'; a = Math.min(a, amax()); draw(); ctx.changed(); });
      }
    }
    if (predict && !fixed) {
      abc = el('div', 'nw-ctl', segCtl(['Path A', 'Path B', 'Path C'], -1, 'Which path'));
      w.appendChild(abc);
      abc.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (!b || frozen) return; sel = +b.dataset.v; badSel = false; draw(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const bend = (ar) => (out ? Math.asin(N[medium] * Math.sin(ar)) : Math.asin(Math.sin(ar) / N[medium]));
    /** The three candidate angles in the second medium: A nearest the normal, B straight on, C farthest from it. */
    const cands = () => { const ar = rad(a), b = bend(ar); return out ? [Math.max(rad(5), ar - (b - ar) * 0.8), ar, b] : [b, ar, Math.min(rad(80), ar + (ar - b))]; };
    function compute() {
      const n = N[medium], ar = rad(a), b = bend(ar), sn = Math.sin(ar), cs = Math.cos(ar);
      if (block) {
        const p1 = [120, 78], p2 = [120 + 94 * Math.tan(b), 172];
        return { b, pts: [[p1[0] - 62 * sn, p1[1] - 62 * cs], p1, p2, [p2[0] + 62 * sn, p2[1] + 62 * cs]], sp: [1, 1 / n, 1] };
      }
      const p = [170, 118];
      if (out) return { b, pts: [[p[0] - 100 * sn, p[1] + 100 * cs], p, [p[0] + 100 * Math.sin(b), p[1] - 100 * Math.cos(b)]], sp: [1 / n, 1] };
      return { b, pts: [[p[0] - 100 * sn, p[1] - 100 * cs], p, [p[0] + 100 * Math.sin(b), p[1] + 100 * Math.cos(b)]], sp: [1, 1 / n] };
    }
    function dots() { // beads at equal time steps: they sit closer together where the light is slower
      if (!geo || cfg.pulses === false) { dotsG.innerHTML = ''; return; }
      const { pts, sp } = geo, upto = predict && !solved ? 1 : pts.length - 1;
      let h = '', t0 = 0;
      for (let i = 0; i < upto; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], dur = Math.hypot(x2 - x1, y2 - y1) / sp[i];
        for (let m = Math.ceil((t0 - phase) / T); phase + m * T < t0 + dur; m++) { const u = (phase + m * T - t0) / dur; h += `<circle class="dot-t" cx="${f(x1 + (x2 - x1) * u)}" cy="${f(y1 + (y2 - y1) * u)}" r="2.7"/>`; }
        t0 += dur;
      }
      dotsG.innerHTML = h;
    }
    function draw() {
      geo = compute();
      const { pts, b } = geo, ar = rad(a), s = pts[0];
      let h = '';
      if (block) {
        const [p1, p2] = [pts[1], pts[2]];
        h += '<rect class="glass" x="40" y="78" width="260" height="94" rx="2"/>' + label(292, 164, medium, '', 'end') + label(292, 30, 'air', '', 'end') + label(292, 234, 'air', '', 'end');
        h += seg(p1[0], 20, p1[0], 130, 'norm') + seg(p2[0], 122, p2[0], 240, 'norm');
        if (a > 0) {
          const L = Math.min(160 / Math.cos(ar), (328 - p1[0]) / Math.sin(ar));
          h += seg(p1[0], p1[1], p1[0] + L * Math.sin(ar), p1[1] + L * Math.cos(ar), 'ghost');
          h += sector(p1[0], p1[1], 28, UP - ar, UP, 'arc-i') + sector(p1[0], p1[1], 28, DOWN - b, DOWN, 'arc-r') + sector(p2[0], p2[1], 28, UP - b, UP, 'arc-r') + sector(p2[0], p2[1], 28, DOWN - ar, DOWN, 'arc-i');
        }
      } else {
        const p = pts[1];
        h += `<rect class="glass" x="12" y="118" width="316" height="${H - 126}" rx="2"/>` + label(22, 30, 'air', '', 'start') + label(22, H - 18, medium, '', 'start') + seg(p[0], 18, p[0], H - 14, 'norm') + label(p[0] + 7, 28, 'normal', 'halo', 'start');
        if (a > 0 && !(predict && !solved)) {
          h += out ? seg(p[0], p[1], p[0] + 100 * Math.sin(ar), p[1] - 100 * Math.cos(ar), 'ghost') : seg(p[0], p[1], p[0] + 100 * Math.sin(ar), p[1] + 100 * Math.cos(ar), 'ghost');
          h += out ? sector(p[0], p[1], 30, DOWN, DOWN + ar, 'arc-r') + sector(p[0], p[1], 30, UP, UP + b, 'arc-i') : sector(p[0], p[1], 30, UP - ar, UP, 'arc-i') + sector(p[0], p[1], 30, DOWN - b, DOWN, 'arc-r');
        }
      }
      if (predict && !solved) {
        const p = pts[1];
        h += ray(s[0], s[1], p[0], p[1]);
        cands().forEach((q, i) => {
          const ex = p[0] + 92 * Math.sin(q), ey = out ? p[1] - 92 * Math.cos(q) : p[1] + 92 * Math.cos(q), lx2 = p[0] + 106 * Math.sin(q), ly2 = out ? p[1] - 106 * Math.cos(q) : p[1] + 106 * Math.cos(q);
          h += seg(p[0], p[1], ex, ey, `cand${sel === i ? ' on' : sel != null ? ' dim' : ''}`) + label(lx2, ly2 + 5, 'ABC'[i], 'key');
        });
      } else for (let i = 0; i < pts.length - 1; i++) h += ray(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 'ray', pts.length > 3 && i === 1 ? 0.6 : 0.62);
      const back = Math.atan2(pts[1][1] - s[1], pts[1][0] - s[0]);
      h += `<g transform="translate(${f(s[0])} ${f(s[1])}) rotate(${f(deg(back))})"><rect class="box" x="-22" y="-8" width="22" height="16" rx="3"/></g>`;
      main.innerHTML = h;
      dots();
      if (grip) stage.place(grip, s[0], s[1]);
      if (ctl) { ctl.querySelector('[data-d="-1"]').disabled = a <= 0; ctl.querySelector('[data-d="1"]').disabled = a >= amax(); }
      if (abc) abc.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.v === sel)));
      if (med) med.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String((+x.dataset.v ? 'water' : 'glass') === medium)));
      const list = [[out ? `Angle of incidence, in the ${medium}` : 'Angle of incidence', a + '°', out ? 'r' : 'i']];
      if (!cfg.quiet) list.push(['Speed of light in air', 'faster', ''], [`Speed of light in ${medium}`, 'slower', '']);
      read.innerHTML = rows(list);
      const m = medium;
      note.textContent = predict && !solved ? (sel == null ? `Three possible paths are drawn in the ${out ? 'air' : m}.` : `You chose path ${'ABC'[sel]}.`)
        : cfg.quiet ? (a === 0 ? 'Along the normal, the ray goes straight through.' : 'The dotted line is the straight on path. Compare the ray with it.')
        : a === 0 ? (block ? `Along the normal: the light slows down in the ${m} and speeds up again, but it never changes direction.` : `Along the normal: the speed of the light changes, but its direction does not.`)
          : block ? `Into the ${m}: slower, so the ray bends towards the normal. Back into the air: faster, so it bends away.`
            : out ? `The light speeds up as it leaves the ${m}. The ray bends away from the normal.`
              : `The light slows down as it enters the ${m}. The ray bends towards the normal.`;
    }
    draw();
    if (!fixed && !S.reducedMotion() && cfg.pulses !== false) {
      const tick = (now) => {
        if (!host.isConnected) { raf = 0; return; }
        phase = (phase + (then ? Math.min(0.05, (now - then) / 1000) : 0) * 24) % T; then = now;
        dots(); raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    return {
      ready: () => !predict || sel != null,
      check() {
        if (task === 'straight') return { ok: a === 0, msg: a === 0 ? '' : `With an angle of incidence of ${a}°, the ray still changes direction at the surface.` };
        if (predict) {
          const ok = sel === want; if (ok) { solved = true; draw(); return { ok }; }
          const m = medium;
          return { ok, msg: sel === 1 ? `Path B is a straight line through the surface. The light changes speed there, and this ray does not travel along the normal.`
            : out ? `Path A bends towards the normal. That is what light does when it slows down. Leaving the ${m}, it speeds up.`
              : `Path C bends away from the normal. That is what light does when it speeds up. Entering the ${m}, it slows down.` };
        }
        return { ok: true };
      },
      retry() {},
      reveal() { if (task === 'straight') a = 0; if (predict) { sel = want; solved = true; } draw(); },
      lock(on) { frozen = on || fixed; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });

  /* ---------- depth: a coin in a bowl, or a straw in a glass, as water is added ---------- */
  S.widget('depth', (host, cfg, ctx) => {
    const W = 340, H = 222, n = 1.33, straw = cfg.scene === 'straw';
    const G = straw ? { l: 96, r: 246, rim: 70, bot: 196, E: [304, 14], lv: [0, 166, 136, 106, 80] } : { l: 44, r: 215, rim: 80, bot: 200, E: [317, 18], lv: [0, 174, 145, 116, 87] };
    const Q = straw ? [118, 190] : [80, 196], TOP = [226, 16], E = G.E;
    const fixed = !!cfg.static, task = !ctx.figure && cfg.task ? cfg.task : null; // 'see'
    let level = clamp(cfg.level == null ? 0 : cfg.level, 0, 4), frozen = fixed;
    const w = el('div', 'nw lt'); host.appendChild(w);
    const stage = makeStage(w, W, H, straw ? 'A straw standing in a glass, seen from the side' : 'A coin at the bottom of a bowl, with an eye looking over the rim');
    let ctl = null;
    if (!fixed) {
      ctl = el('div', 'nw-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Take some water out">−</button><span class="lt-lab"></span><button class="nw-step" type="button" data-d="1" aria-label="Pour some water in">+</button>');
      w.appendChild(ctl);
      ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || frozen) return; const v = clamp(level + (+b.dataset.d), 0, 4); if (v !== level) { level = v; draw(); ctx.changed(); } });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    /** Where on the water surface a ray from P (under water) must cross to reach the eye. */
    const cross = (P, yw) => {
      let lo = P[0], hi = E[0];
      for (let i = 0; i < 48; i++) { const x = (lo + hi) / 2; if (n * (x - P[0]) / Math.hypot(x - P[0], yw - P[1]) - (E[0] - x) / Math.hypot(E[0] - x, E[1] - yw) > 0) hi = x; else lo = x; }
      return (lo + hi) / 2;
    };
    /** The eye follows the ray straight back: the point seems to lie on that line, directly above where it really is. */
    const seen = (P, yw) => { const xs = cross(P, yw); return [P[0], yw + (xs - P[0]) * (yw - E[1]) / (E[0] - xs)]; };
    function state() {
      const yw = G.lv[level];
      if (!level) { const y = Q[1] + (G.r - Q[0]) * (E[1] - Q[1]) / (E[0] - Q[0]); return { yw: 0, vis: y < G.rim, stop: [G.r, y], path: [Q] }; }
      const xs = cross(Q, yw);
      if (xs >= G.r) { const t = (G.r - Q[0]) / (xs - Q[0]); return { yw, vis: false, stop: [G.r, Q[1] + t * (yw - Q[1])], path: [Q] }; }
      const y = yw + (G.r - xs) * (E[1] - yw) / (E[0] - xs);
      return { yw, xs, vis: y < G.rim, stop: [G.r, y], path: [Q, [xs, yw]] };
    }
    function draw() {
      const st = state(), yw = st.yw;
      let h = '';
      if (level) h += `<rect class="water" x="${G.l}" y="${yw}" width="${G.r - G.l}" height="${G.bot - yw}"/>` + seg(G.l, yw, G.r, yw, 'surf') + label(G.l + 8, G.bot - 8, 'water', '', 'start');
      h += `<path class="cup" d="M${G.l} ${G.rim}V${G.bot}H${G.r}V${G.rim}"/>`;
      if (straw) {
        const at = (y) => [TOP[0] + (y - TOP[1]) / (Q[1] - TOP[1]) * (Q[0] - TOP[0]), y];
        if (!level) h += seg(TOP[0], TOP[1], Q[0], Q[1], 'straw');
        else {
          const sp = at(yw), xs = cross(Q, yw), ap = seen(Q, yw);
          const line = [sp]; for (let i = 1; i <= 4; i++) line.push(seen(at(yw + (Q[1] - yw) * i / 4), yw));
          h += seg(sp[0], sp[1], Q[0], Q[1], 'straw real') + `<path class="straw seen" d="M${line.map((p) => pt(p[0], p[1])).join('L')}"/>` + seg(TOP[0], TOP[1], sp[0], sp[1], 'straw');
          h += seg(xs, yw - 24, xs, yw + 24, 'norm') + ray(Q[0], Q[1], xs, yw, 'ray', 0.5) + ray(xs, yw, E[0], E[1], 'ray', 0.5) + seg(xs, yw, ap[0], ap[1], 'virt');
        }
      } else {
        h += label(Q[0], H - 6, 'coin');
        if (st.vis) {
          const xs = st.xs, ap = seen(Q, yw);
          h += seg(xs, yw - 26, xs, yw + 26, 'norm') + ray(Q[0], Q[1], xs, yw, 'ray', 0.5) + ray(xs, yw, E[0], E[1], 'ray', 0.5) + seg(xs, yw, ap[0], ap[1], 'virt');
          if (cfg.ghost !== false) h += `<ellipse class="coin seen" cx="${f(ap[0])}" cy="${f(ap[1])}" rx="10" ry="4"/>`;
        } else {
          const p = st.path.concat([st.stop]);
          for (let i = 0; i < p.length - 1; i++) h += ray(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], 'ray', p.length === 2 || i === 0 ? 0.5 : 0);
          if (st.path.length > 1) h += seg(st.xs, yw - 26, st.xs, yw + 26, 'norm');
          h += seg(st.stop[0] - 5, st.stop[1] - 5, st.stop[0] + 5, st.stop[1] + 5, 'stop');
        }
        h += `<ellipse class="coin" cx="${Q[0]}" cy="${Q[1]}" rx="10" ry="4"/>`;
      }
      h += eye(E[0], E[1], deg(Math.atan2(G.rim - E[1], G.r - E[0])));
      stage.svg.innerHTML = h;
      if (ctl) {
        ctl.querySelector('[data-d="-1"]').disabled = level <= 0; ctl.querySelector('[data-d="1"]').disabled = level >= 4;
        ctl.querySelector('.lt-lab').textContent = ['No water', 'A little water', 'Half full', 'Nearly full', 'Full'][level];
      }
      note.textContent = straw && cfg.quiet
        ? (level ? 'The thin dashed line shows where the straw really is. The coloured line shows where it appears to be.' : 'No water: the straw looks straight.')
        : straw ? (level ? 'Light from the part under water bends away from the normal as it leaves. Followed straight back, that part seems higher than it is, so the straw looks bent at the surface.' : 'No water: light from every part of the straw reaches the eye in a straight line. The straw looks straight.')
        : st.vis ? (cfg.ghost === false ? 'Leaving the water, the light bends away from the normal. It now clears the rim and reaches the eye.' : 'Leaving the water, the light bends away from the normal and clears the rim. Followed straight back, it seems to come from a coin higher up.')
          : level ? 'The ray bends at the surface, but it still meets the side of the bowl. The eye cannot see the coin.'
            : 'No water: light from the coin travels in a straight line and meets the side of the bowl. The eye cannot see the coin.';
    }
    draw();
    const visible = () => state().vis;
    return {
      ready: () => true,
      check() { if (task !== 'see') return { ok: true }; const ok = visible(); return { ok, msg: ok ? '' : level ? 'The light from the coin still meets the side of the bowl. Watch where the ray bends, and add more water.' : 'The bowl is still empty, and the side of the bowl is in the way of the light.' }; },
      retry() {},
      reveal() { if (task === 'see') { while (level < 4 && !visible()) level++; draw(); } },
      lock(on) { frozen = on || fixed; },
    };
  });

  /* ---------- prism: white light spread into a spectrum ---------- */
  S.widget('prism', (host, cfg, ctx) => {
    const W = 340, H = 190, NAME = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet'], LAMPS = [-1, 0, 3, 6];
    const side = 128, A = [150, 30], hgt = side * Math.sqrt(3) / 2, B = [A[0] - side / 2, A[1] + hgt], C = [A[0] + side / 2, A[1] + hgt], xs = 298;
    const nL = [-Math.sqrt(3) / 2, -0.5], nR = [Math.sqrt(3) / 2, -0.5];
    /** Refraction in vector form: d is the direction of travel, nn the normal facing the incoming ray, eta = n1 / n2. */
    const refr = (dv, nn, eta) => { const ci = -(dv[0] * nn[0] + dv[1] * nn[1]), k = eta * ci - Math.sqrt(1 - eta * eta * (1 - ci * ci)); return [eta * dv[0] + k * nn[0], eta * dv[1] + k * nn[1]]; };
    const a0 = Math.atan2(-nL[1], -nL[0]) - rad(49), d0 = [Math.cos(a0), Math.sin(a0)];
    const M1 = [A[0] + 0.52 * (B[0] - A[0]), A[1] + 0.52 * (B[1] - A[1])];
    const path = NAME.map((_, k) => { // each colour has its own index, so each is refracted by its own amount at both faces
      const nc = 1.47 + k * 0.026, d1 = refr(d0, nL, 1 / nc), ex = C[0] - A[0], ey = C[1] - A[1];
      const t = ((A[0] - M1[0]) * ey - (A[1] - M1[1]) * ex) / (d1[0] * ey - d1[1] * ex), M2 = [M1[0] + t * d1[0], M1[1] + t * d1[1]];
      const d2 = refr(d1, [-nR[0], -nR[1]], nc);
      return { M2, y: M2[1] + (xs - M2[0]) * d2[1] / d2[0] };
    });
    const y0 = M1[1] + (xs - M1[0]) * d0[1] / d0[0], start = [8, M1[1] + (8 - M1[0]) * d0[1] / d0[0]];
    const fixed = !!cfg.static, task = !ctx.figure && cfg.task ? cfg.task : null; // 'most' | 'least'
    let lampK = cfg.lamp == null ? -1 : cfg.lamp, sel = cfg.sel == null ? null : cfg.sel, frozen = fixed, mark = '';
    const w = el('div', 'nw lt lt-prism'); host.appendChild(w);
    const stage = makeStage(w, W, H, 'A beam of light passing through a glass prism to a screen', true);
    let lamps = null, cols = null;
    if (!fixed && cfg.lamps) {
      lamps = el('div', 'nw-ctl', segCtl(['White', 'Red', 'Green', 'Violet'], LAMPS.indexOf(lampK), 'Colour of the lamp'));
      w.appendChild(lamps);
      lamps.addEventListener('click', (ev) => { const b = ev.target.closest('[data-v]'); if (!b || frozen) return; lampK = LAMPS[+b.dataset.v]; sel = null; draw(); ctx.changed(); });
    }
    if (!fixed) {
      cols = el('div', 'lt-cols', NAME.map((nm, k) => `<button class="lt-col" type="button" data-c="${k}" aria-pressed="false"><i style="background:var(--lt-c${k})"></i>${nm}</button>`).join(''));
      w.appendChild(cols);
      cols.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || frozen) return; const k = +b.dataset.c; sel = !task && sel === k ? null : k; mark = ''; draw(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function draw() {
      const white = lampK < 0, list = white ? NAME.map((_, k) => k) : [lampK];
      let h = `<path class="prism" d="M${pt(A[0], A[1])}L${pt(B[0], B[1])}L${pt(C[0], C[1])}Z"/>` + seg(xs, 8, xs, H - 8, 'scr');
      h += seg(M1[0], M1[1], xs, y0, 'ghost') + `<circle class="tgt" cx="${xs}" cy="${f(y0)}" r="4.5" style="stroke:var(--ink3);stroke-width:1.4"/>`;
      if (cfg.normals) { const m = path[3].M2; h += seg(M1[0] + 34 * nL[0], M1[1] + 34 * nL[1], M1[0] - 26 * nL[0], M1[1] - 26 * nL[1], 'norm') + seg(m[0] + 34 * nR[0], m[1] + 34 * nR[1], m[0] - 26 * nR[0], m[1] - 26 * nR[1], 'norm'); }
      if (!white) path.forEach((p) => { h += seg(xs - 4, p.y, xs + 4, p.y, 'land'); });
      list.forEach((k) => {
        const p = path[k], dim = white && sel != null && sel !== k ? ' dim' : '', st = `style="stroke:var(--lt-c${k})"`;
        h += `<path class="col${dim}" ${st} d="M${pt(M1[0], M1[1])}L${pt(p.M2[0], p.M2[1])}L${pt(xs - 1, p.y)}"/><line class="col${dim}" ${st} style="stroke:var(--lt-c${k});stroke-width:6.4;stroke-linecap:butt" x1="${xs - 1}" y1="${f(p.y)}" x2="${xs + 7}" y2="${f(p.y)}"/>`;
      });
      const bs = white ? '' : `style="stroke:var(--lt-c${lampK})"`, hs = white ? '' : `style="fill:var(--lt-c${lampK})"`;
      h += `<line class="beam" ${bs} x1="${f(start[0])}" y1="${f(start[1])}" x2="${f(M1[0])}" y2="${f(M1[1])}"/>` + head(start[0] + (M1[0] - start[0]) * 0.5, start[1] + (M1[1] - start[1]) * 0.5, a0, 'beam-h', 8).replace('<path ', `<path ${hs} `);
      h += label(10, start[1] + 20, white ? 'white light' : NAME[lampK].toLowerCase() + ' light', '', 'start') + label(xs - 8, 18, 'screen', '', 'end');
      if (white) h += label(xs + 11, path[0].y + 2, 'red', '', 'start') + label(xs + 11, path[6].y + 8, 'violet', '', 'start');
      stage.svg.innerHTML = h;
      if (lamps) lamps.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(LAMPS[+b.dataset.v] === lampK)));
      if (cols) { cols.hidden = !white; cols.querySelectorAll('[data-c]').forEach((b) => { const k = +b.dataset.c; b.setAttribute('aria-pressed', String(k === sel)); b.classList.toggle('right', mark === 'right' && k === sel); b.classList.toggle('wrong', mark === 'wrong' && k === sel); }); }
      const nm = sel == null ? '' : NAME[sel];
      note.textContent = !white && cfg.quiet ? `${NAME[lampK]} light only. The small marks on the screen show where each colour of the spectrum landed.`
        : !white ? `${NAME[lampK]} light only. It bends, but it has nothing to spread into: only ${NAME[lampK].toLowerCase()} reaches the screen, at the place it had in the spectrum.`
        : task && mark !== 'right' ? (sel == null ? 'Tap a colour to follow it through the prism.' : `You chose ${nm.toLowerCase()}.`)
          : sel == null ? 'White light goes in. A band of colours reaches the screen.'
            : sel === 0 ? 'Red stays closest to the dotted line: it is bent least.'
              : sel === 6 ? 'Violet ends up farthest from the dotted line: it is bent most.'
                : `${nm} is bent more than ${NAME[sel - 1].toLowerCase()} and less than ${NAME[sel + 1].toLowerCase()}.`;
    }
    draw();
    const need = task === 'least' ? 0 : 6;
    return {
      ready: () => !task || sel != null,
      check() {
        if (!task) return { ok: true };
        const ok = sel === need; mark = ok ? 'right' : 'wrong'; draw();
        return { ok, msg: ok ? '' : sel === 6 - need ? `${NAME[sel]} is at the other end of the spectrum: it is bent ${task === 'most' ? 'least' : 'most'}.` : `${NAME[sel]} is not the colour ${task === 'most' ? 'farthest from' : 'nearest to'} the dotted line. Compare where each colour lands on the screen.` };
      },
      retry() { mark = ''; draw(); },
      reveal() { if (task) { lampK = -1; sel = need; mark = 'right'; draw(); } },
      lock(on) { frozen = on || fixed; },
    };
  });
})();
