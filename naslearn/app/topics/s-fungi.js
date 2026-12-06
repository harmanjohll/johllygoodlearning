/* NasLearn · Science · Fungi and bacteria (Primary 3, Diversity)
   Goes deeper than the Fungi and bacteria lesson in Plants, animals, fungi
   and bacteria (s-classify), without repeating it:
   fungi are living things that are not plants (no leaves, no food made from
   light, so they can grow in the dark); they feed on dead or decaying things
   and on food (mushrooms, bread mould, yeast); they reproduce by spores that
   the air carries; mould grows on food in warm, damp places and needs water,
   air, warmth and food, seen over a week and in a fair test of damp bread
   against dry bread, with the results read from a table (the fair test itself
   is taught in s-skills); bacteria are living things too small to see without
   a microscope (they grow and reproduce); some are useful (yoghurt, breaking
   down dead things), some cause disease (a stomach ache from old food), so we
   wash hands, cover food and keep leftovers cool; fungi and bacteria are
   decomposers that break dead things down into the soil.
   Misconceptions met head on: mushrooms are plants, mould is dust, fungi need
   sunlight, all bacteria are harmful, something too small to see cannot be
   living, plastic is broken down like a leaf.
   The common cold is left out: it is caused by a virus, not bacteria.
   Topic-local, all prefixed fng:
     fng-tray  a bread mould tray: set damp or dry bread, a warm cupboard or a
               cool fridge, then tap Next day and watch a week go by, with a
               line saying what she sees. goal: 'fresh' (no mould by Day 7) or
               'most' marks it; fixed hides the settings; pair: 'wet' or
               'place' shows two trays with one thing different; static (or
               trays) draws a picture.
     fng-look  tap a button to see each picture in turn (a picture; does not mark).
   and drawn scenes (fng-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-fungi', `
.fng{display:grid;gap:10px;justify-items:center;width:100%}
.fng-box{width:100%;max-width:400px;border:2px solid transparent;border-radius:12px;transition:border-color .15s}
.fng.right .fng-box{border-color:var(--ok)}
.fng.wrong .fng-box{border-color:var(--shu)}
.fng-stage{display:block;width:100%;max-width:400px;margin:0 auto}
.fng-week{display:flex;gap:6px;justify-content:center;align-items:center}
.fng-week b{font:700 16px var(--text);color:var(--ink2);margin-right:4px;min-width:5.6em;text-align:right}
.fng-week i{width:13px;height:13px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper)}
.fng-week i.on{background:var(--subj);border-color:var(--subj)}
.fng-say{font:700 18px/1.4 var(--text);text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.fng-sets{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;width:100%;max-width:420px}
.fng-set{display:grid;gap:5px}
.fng-set>span{font:700 15px var(--text);color:var(--ink2);text-align:center}
.fng-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.fng-seg button{appearance:none;min-height:48px;padding:0 6px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.fng-seg button[aria-pressed=true]{border-color:var(--subj);background:var(--subj);color:var(--on)}
.fng-seg button:active,.fng-lk-row button:active{transform:translateY(2px)}
.fng-acts{display:flex;gap:8px;justify-content:center;width:100%;max-width:420px}
.fng-acts .btn{flex:1 1 0}
.fng.lock .fng-sets,.fng.lock .fng-acts{opacity:.5;pointer-events:none}
.fng-lk{display:grid;gap:10px}
.fng-lk-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
.fng-lk-row{display:flex;gap:8px;justify-content:center}
.fng-lk-row button{appearance:none;flex:1 1 0;max-width:130px;min-height:48px;padding:0 6px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 16.5px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.fng-lk-row button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.fng-tb{width:100%;border-collapse:collapse;font-size:17px;line-height:1.3;background:var(--paper)}
.fng-tb th,.fng-tb td{padding:8px 6px;border:1px solid var(--line2);text-align:center}
.fng-tb thead th{font-weight:700;color:var(--subj);background:var(--soft)}
.fng-tb tbody th{font-weight:400;text-align:left;padding-left:10px}
.fng-tb td{font-family:var(--mono);font-size:18px}
.fng-cap{display:block;font:700 16px var(--text);color:var(--ink2);margin-bottom:8px;text-align:center}
.pic-svg .fng-ns *{vector-effect:non-scaling-stroke}
.pic-svg .fng-fz{stroke-dasharray:.5 3;stroke-linecap:round;stroke-width:2.6}
.pic-svg .fng-fzin{fill:var(--soft);stroke:none}
.pic-svg .fng-drop{fill:color-mix(in srgb,var(--malay) 40%,var(--paper));stroke:color-mix(in srgb,var(--malay) 70%,var(--ink2));stroke-width:1.4}
.pic-svg .fng-dry{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:4 3}
.pic-svg .fng-crack{fill:none;stroke:var(--ink3);stroke-width:1.6;stroke-linecap:round}
.pic-svg .fng-warm{fill:color-mix(in srgb,var(--kin) 13%,var(--paper))}
.pic-svg .fng-cold{fill:color-mix(in srgb,var(--malay) 15%,var(--paper))}
.pic-svg .fng-hot{fill:var(--shu)}
.pic-svg .fng-icy{fill:color-mix(in srgb,var(--malay) 75%,var(--ink2))}
.pic-svg .fng-shade{fill:light-dark(color-mix(in srgb,var(--ink) 16%,transparent),color-mix(in srgb,var(--bg) 70%,transparent))}
.pic-svg .fng-t{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .fng-thin{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round}
.pic-svg .fng-mould{animation:fngIn .45s ease-out}
@keyframes fngIn{from{opacity:.2}}
@media (prefers-reduced-motion:reduce){.pic-svg .fng-mould{animation:none}}
`);

  /* ---------- drawing helpers (classes from the pic widget, so both themes work) ---------- */
  const f1 = (n) => +n.toFixed(1);
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const T = (x, y, s, size) => `<text class="fng-t" x="${x}" y="${y}"${size ? ` style="font-size:${size}px"` : ''}>${s}</text>`;
  /** Place a drawing (drawn with its base at 0,0) at x, y, scaled by k. Small copies keep their line width. */
  const at = (x, y, k, svg) => `<g${k !== 1 ? ' class="fng-ns"' : ''} transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${svg}</g>`;
  const leaf = (x, y, r, k, cls) => `<path class="${cls || 'dye'}" d="M0 0q13-11 28 0q-15 11-28 0z" transform="translate(${x} ${y}) rotate(${r}) scale(${k || 1})"/>`;
  const drop = (x, y, k) => { k = k || 1; return `<path class="fng-drop" d="M${f1(x)} ${f1(y - 6 * k)}q${f1(4.5 * k)} ${f1(6 * k)} 0 ${f1(10 * k)}q${f1(-4.5 * k)} ${f1(-4 * k)} 0 ${f1(-10 * k)}z"/>`; };
  const dryDrop = (x, y, k) => `<path class="fng-dry" d="M${f1(x)} ${f1(y - 6 * k)}q${f1(4.5 * k)} ${f1(6 * k)} 0 ${f1(10 * k)}q${f1(-4.5 * k)} ${f1(-4 * k)} 0 ${f1(-10 * k)}z"/>`;
  const sun = (x, y, r) => {
    let s = `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/>`;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), d = Math.sin(a);
      s += `<path class="ink" d="M${f1(x + (r + 5) * c)} ${f1(y + (r + 5) * d)}L${f1(x + (r + 11) * c)} ${f1(y + (r + 11) * d)}" opacity=".55"/>`;
    }
    return s;
  };
  const flake = (x, y, r) => `<path class="ink" style="stroke-width:1.8" d="M${x - r} ${y}h${2 * r}M${f1(x - r / 2)} ${f1(y - r * 0.87)}l${r} ${f1(r * 1.73)}M${f1(x + r / 2)} ${f1(y - r * 0.87)}l${-r} ${f1(r * 1.73)}"/>`;
  /* a fuzzy patch of mould: pale fuzz, then a darker middle and dark dots as it grows */
  const mould = (x, y, r) => {
    /* a bumpy patch: lobes with a dotted, fuzzy edge, filled over so the inner edges do not show */
    const lobes = [[x, y, r * 0.62]];
    if (r >= 8) for (let i = 0; i < 7; i++) { const t = (i * 51 + 10) * Math.PI / 180; lobes.push([x + Math.cos(t) * r * 0.52, y + Math.sin(t) * r * 0.52, r * (i % 2 ? 0.38 : 0.46)]); }
    const c = (cls) => lobes.map(([a, b, q]) => `<circle class="${cls}" cx="${f1(a)}" cy="${f1(b)}" r="${f1(q)}"/>`).join('');
    let s = r >= 8 ? c('fill fng-fz') + c('fng-fzin') : `<circle class="fill fng-fz" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`;
    if (r >= 9) s += `<circle class="dye" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.36)}" style="stroke-width:1.2"/>`;
    if (r >= 13) [20, 92, 164, 236, 308].forEach((a) => { const t = a * Math.PI / 180; s += `<circle class="dot" cx="${f1(x + Math.cos(t) * r * 0.62)}" cy="${f1(y + Math.sin(t) * r * 0.62)}" r="1.8"/>`; });
    return s;
  };
  /* a mushroom, its base at 0,0 */
  const CAP = 'M-32 -36C-34 -60 -16 -72 0 -72S34 -60 32 -36Q0 -44 -32 -36Z';
  const MUSH = '<path class="paper" d="M-8 0C-7-14-7-28-6-38H6C7-28 7-14 8 0Z"/>'
    + `<path class="kin" d="${CAP}"/><path class="ink" d="${CAP}"/>`
    + '<path class="ink" d="M-22 -38l2 3M-11 -40l1 3M0 -40v3M11 -40l-1 3M22 -38l-2 3" opacity=".7"/>';
  /* a fallen log from x1 to x2, lying on y */
  const log = (x1, x2, y, h) => {
    h = h || 26;
    const w = x2 - x1;
    return `<rect class="fill" x="${x1}" y="${y - h}" width="${w}" height="${h}" rx="5"/>`
      + `<path class="ink" d="M${x1 + 14} ${f1(y - h * 0.64)}h${f1(w * 0.3)}M${f1(x1 + w * 0.46)} ${f1(y - h * 0.3)}h${f1(w * 0.34)}" opacity=".5"/>`
      + `<ellipse class="paper" cx="${x2}" cy="${f1(y - h / 2)}" rx="${f1(h * 0.3)}" ry="${f1(h / 2)}"/><ellipse class="ink" cx="${x2}" cy="${f1(y - h / 2)}" rx="${f1(h * 0.12)}" ry="${f1(h * 0.22)}"/>`;
  };

  /* ---------- the bread mould tray ---------- */
  const CRUST = 'M-66 56V-18C-86-28-84-64-54-66C-38-84 38-84 54-66C84-64 86-28 66-18V56Z';
  const CRUMB = 'M-57 48V-22C-72-30-70-57-49-57C-35-72 35-72 49-57C70-57 72-30 57-22V48Z';
  /* spots of mould: x, y (on the slice), when it starts, how big it can get */
  const SPOTS = [[-24, -34, 1, 22], [22, 4, 1.2, 24], [-22, 26, 2, 18], [30, -38, 3, 16], [-42, -4, 3.2, 15], [4, -56, 4, 13], [34, 32, 4.2, 13], [-4, -12, 5, 11], [-38, 38, 5.2, 10]];
  /* how much mould there is on each day. d: damp, y: dry; w: warm cupboard, c: cool fridge */
  const AMT = { dw: [0, 0, 1.3, 2.3, 3.3, 4.3, 5.3], dc: [0, 0, 0, 0, 0, 1, 1.5], yw: [0, 0, 0, 0, 0, 0, 0], yc: [0, 0, 0, 0, 0, 0, 0] };
  const OBS = {
    dw: ['A fresh slice of damp bread.', 'No mould yet.', 'Two small, fuzzy spots of mould appear.', 'The spots are bigger, and a new one appears.', 'The mould spreads. Some spots have dark dots.', 'The fuzzy patches keep growing.', 'Mould covers much of the slice.'],
    dc: ['A fresh slice of damp bread.', 'No mould yet.', 'No mould yet.', 'No mould yet.', 'Still no mould.', 'One tiny spot of mould appears.', 'There are two small spots of mould.'],
    yw: ['A slice of dry bread.', 'No mould.', 'No mould. The bread is hard.', 'No mould. The bread is hard.', 'No mould. The bread is hard.', 'No mould. The bread is hard.', 'No mould. The bread is hard.'],
    yc: ['A slice of dry bread.', 'No mould.', 'No mould.', 'No mould.', 'No mould.', 'No mould.', 'No mould.'],
  };
  const COND = (wet, place) => (wet === 'dry' ? 'y' : 'd') + (place === 'cool' ? 'c' : 'w');
  const spotsAt = (c, day) => { const a = AMT[c][day - 1] || 0; return SPOTS.filter((s) => a >= s[2]).map(([x, y, t, m]) => [x, y, Math.min(m, 5 + (a - t) * 5)]); };
  const DROPS = [[-36, -46], [40, -22], [-12, 36], [26, 28], [-2, -30], [-44, 18]];
  /** A slice of bread on a given day, drawn around 0,0. */
  const bread = (c, day) => {
    const sp = spotsAt(c, day);
    return `<path class="kin" d="${CRUST}"/><path class="ink" d="${CRUST}"/><path class="paper" d="${CRUMB}"/>`
      + '<path class="ink" d="M-30 -30q4-3 8 0M16 16q4-3 8 0M-18 34q4-3 8 0M30 -46q3-2 6 0M-46 -38q3-2 6 0" opacity=".45"/>'
      + (c[0] === 'd' ? DROPS.map(([x, y]) => drop(x, y, 1.3)).join('') : '')
      + (c === 'yw' && day >= 3 ? '<path class="fng-crack" d="M-32 -42l10 8-4 10M18 -14l14 7M-10 22l8-6 11 4M30 18l6 12"/>' : '')
      + (sp.length ? `<g class="fng-mould">${sp.map(([x, y, r]) => mould(x, y, r)).join('')}</g>` : '');
  };
  const therm = (x, y, warm) => `<rect class="paper" x="${x - 6}" y="${y - 70}" width="12" height="72" rx="6"/><circle class="paper" cx="${x}" cy="${y + 8}" r="11"/>`
    + `<rect class="${warm ? 'fng-hot' : 'fng-icy'}" x="${x - 2.5}" y="${warm ? y - 60 : y - 18}" width="5" height="${warm ? 68 : 26}"/><circle class="${warm ? 'fng-hot' : 'fng-icy'}" cx="${x}" cy="${y + 8}" r="7"/>`
    + `<path class="ink" d="M${x + 6} ${y - 56}h5M${x + 6} ${y - 40}h5M${x + 6} ${y - 24}h5M${x + 6} ${y - 8}h5" style="stroke-width:1.6"/>`;
  const WHERE = { warm: 'a warm cupboard', cool: 'a cool fridge' };
  /** One tray, big: the bread in the middle, damp or dry on the left, warm or cool on the right. */
  const oneTray = (wet, place, day) => {
    const warm = place !== 'cool';
    return `<rect class="${warm ? 'fng-warm' : 'fng-cold'}" x="3" y="3" width="334" height="166" rx="10"/>`
      + (warm ? '' : flake(300, 22, 8) + flake(40, 24, 6))
      + '<line class="ground" x1="14" y1="156" x2="326" y2="156"/>'
      + '<ellipse class="paper" cx="166" cy="144" rx="80" ry="10"/>'
      + at(166, 90, 0.84, bread(COND(wet, place), day))
      + (wet === 'dry' ? dryDrop(40, 94, 3.2) : drop(40, 94, 3.2)) + T(40, 140, wet)
      + therm(298, 100, warm) + T(298, 140, warm ? 'warm' : 'cool');
  };
  /** Two trays side by side: [{ wet, place, day, label }]. */
  const twoTrays = (trays) => trays.slice(0, 2).map((t, i) => {
    const x0 = i ? 174 : 6, cx = i ? 254 : 86, cool = t.place === 'cool';
    return `<rect class="${cool ? 'fng-cold' : 'fng-warm'}" x="${x0}" y="3" width="160" height="166" rx="10"/>`
      + (cool ? flake(x0 + 142, 20, 7) : '')
      + `<line class="ground" x1="${x0 + 10}" y1="124" x2="${x0 + 150}" y2="124"/>`
      + `<ellipse class="paper" cx="${cx}" cy="116" rx="56" ry="7"/>`
      + at(cx, 80, 0.6, bread(COND(t.wet, t.place), t.day || 1))
      + T(cx, 150, t.label || `${'AB'[i]}: ${t.wet}, ${t.place}`);
  }).join('');
  const trayAlt = (wet, place, day) => `A slice of ${wet} bread on a tray in ${WHERE[place]}, on Day ${day}`;

  /* ---------- fng-tray: watch mould grow (or not) over a week ----------
     cfg: wet 'damp' | 'dry', place 'warm' | 'cool' (where it starts),
          goal 'fresh' (keep the bread free of mould to Day 7) | 'most' (grow the most mould): marks itself,
          fixed (no settings, only Next day), pair 'wet' (A damp, B dry, one place) | 'place' (A warm, B cool),
          static: true with wet, place, day (a picture), or trays [{ wet, place, day, label }] (two, a picture). */
  S.widget('fng-tray', (host, cfg, ctx) => {
    if (cfg.static || cfg.trays) {
      const box = el('div', 'fng');
      const inner = cfg.trays ? twoTrays(cfg.trays) : oneTray(cfg.wet || 'damp', cfg.place || 'warm', cfg.day || 1);
      const alt = cfg.alt || (cfg.trays ? cfg.trays.map((t, i) => `Tray ${'AB'[i]}: ${trayAlt(t.wet, t.place, t.day || 1)}`).join('. ') : trayAlt(cfg.wet || 'damp', cfg.place || 'warm', cfg.day || 1));
      box.innerHTML = `<svg class="pic-svg fng-stage" viewBox="0 0 340 172" role="img" aria-label="${esc(alt)}">${inner}</svg>`;
      host.appendChild(box);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const pair = cfg.pair === 'wet' || cfg.pair === 'place' ? cfg.pair : null;
    const goal = !pair && !ctx.figure && !ctx.free && !cfg.free && (cfg.goal === 'fresh' || cfg.goal === 'most') ? cfg.goal : null;
    let wet = cfg.wet === 'dry' ? 'dry' : 'damp', place = cfg.place === 'cool' ? 'cool' : 'warm', day = 1, locked = false;
    const trays = () => (pair === 'wet' ? [{ wet: 'damp', place, day }, { wet: 'dry', place, day }] : [{ wet, place: 'warm', day }, { wet, place: 'cool', day }]);
    const sets = cfg.fixed ? [] : pair === 'wet' ? ['place'] : pair === 'place' ? ['wet'] : ['wet', 'place'];
    const SET = {
      wet: { label: pair ? 'Bread on both trays' : 'Bread', opts: [['damp', 'Damp'], ['dry', 'Dry']] },
      place: { label: pair ? 'Place for both trays' : 'Place', opts: [['warm', 'Warm'], ['cool', 'Cool']] },
    };
    const w = el('div', 'fng');
    w.innerHTML = `<div class="fng-box"><svg class="pic-svg fng-stage" viewBox="0 0 340 172" role="img"></svg></div>
      <div class="fng-week" aria-hidden="true"><b></b>${[1, 2, 3, 4, 5, 6, 7].map((d) => `<i data-d="${d}"></i>`).join('')}</div>
      <div class="fng-say" aria-live="polite"></div>
      ${sets.length ? `<div class="fng-sets">${sets.map((k) => `<div class="fng-set"><span>${SET[k].label}</span><div class="fng-seg" role="group" aria-label="${SET[k].label}">${SET[k].opts.map(([v, t]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div></div>`).join('')}</div>` : ''}
      <div class="fng-acts"><button type="button" class="btn subj" data-next>Next day</button><button type="button" class="btn" data-again>Start again</button></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.fng-say'), dayB = w.querySelector('.fng-week b');
    const nextB = w.querySelector('[data-next]'), againB = w.querySelector('[data-again]');
    const obs = (t) => OBS[COND(t.wet, t.place)][t.day - 1];
    const lineFor = () => {
      const end = day === 7 ? ' A week has gone by.' : '';
      if (pair) {
        const [a, b] = trays();
        const first = day === 1 ? (pair === 'wet' ? ` Both are in ${WHERE[place]}.` : ' Tray A is in a warm cupboard. Tray B is in a cool fridge.') : '';
        return `Day ${day}. Tray A: ${obs(a)} Tray B: ${obs(b)}${first}${end}`;
      }
      const o = OBS[COND(wet, place)][day - 1];
      return day === 1 ? `Day 1. ${o} It is in ${WHERE[place]}.` : `Day ${day}. ${o}${end}`;
    };
    const paint = (note) => {
      svg.innerHTML = pair ? twoTrays(trays()) : oneTray(wet, place, day);
      svg.setAttribute('aria-label', pair ? trays().map((t, i) => `Tray ${'AB'[i]}: ${trayAlt(t.wet, t.place, t.day)}`).join('. ') : trayAlt(wet, place, day));
      say.textContent = note || lineFor();
      dayB.textContent = `Day ${day} of 7`;
      w.querySelectorAll('.fng-week i').forEach((x) => x.classList.toggle('on', +x.dataset.d <= day));
      w.querySelectorAll('[data-k]').forEach((b) => { b.setAttribute('aria-pressed', String((b.dataset.k === 'wet' ? wet : place) === b.dataset.v)); b.disabled = locked; });
      nextB.disabled = locked || day >= 7;
      againB.disabled = locked || day === 1;
    };
    const choseNote = (k, v) => {
      if (pair === 'wet') return `You put both trays in ${WHERE[v].replace(/^a /, 'the ')}. Back to Day 1, with new slices.`;
      if (pair === 'place') return `You made the bread on both trays ${v}. Back to Day 1, with new slices.`;
      return `You chose ${k === 'wet' ? `${v} bread` : WHERE[v].replace(/^a /, 'the ')}. Back to Day 1, with a new slice.`;
    };
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b || locked) return;
      let note = '';
      if (b.dataset.k) {
        const k = b.dataset.k, v = b.dataset.v;
        if (k === 'wet') wet = v; else place = v;
        day = 1; note = choseNote(k, v);
      } else if (b.hasAttribute('data-next')) { if (day >= 7) return; day++; }
      else if (b.hasAttribute('data-again')) { day = 1; note = `Back to Day 1, with ${pair ? 'new slices' : 'a new slice'}.`; }
      else return;
      S.sfx('tap');
      w.classList.remove('right', 'wrong');
      paint(note);
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    // Enter on a tray button acts on that button, not on the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    paint();

    const MSG = {
      fresh: { dw: 'By Day 7, mould covers much of the slice. Change something, then watch the week again.', dc: 'Mould grew slowly in the cool fridge, but two spots still grew by Day 7. What else could you change?' },
      most: { dc: 'Only two small spots grew by Day 7. Can you make mould grow faster? Change something, then watch the week again.', yw: 'No mould grew at all. Change something, then watch the week again.', yc: 'No mould grew at all. Change something, then watch the week again.' },
    };
    return {
      speak: () => say.textContent,
      ready: () => !goal || day === 7,
      check() {
        if (!goal) return { ok: true };
        if (day < 7) return { ok: false, msg: 'Tap Next day until Day 7, then check.' };
        const c = COND(wet, place);
        const ok = goal === 'fresh' ? AMT[c][6] === 0 : c === 'dw';
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok: true } : { ok: false, msg: MSG[goal][c] || 'Change something, then watch the week again.' };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() {
        if (!goal) return;
        if (goal === 'fresh') wet = 'dry'; else { wet = 'damp'; place = 'warm'; }
        day = 7; paint(); w.classList.remove('wrong'); w.classList.add('right');
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(say.textContent); },
      destroy() {},
    };
  });

  /* ---------- fng-look: tap a button to see each picture ----------
     cfg: frames [{ label, say, svg }], alt, group (what the buttons choose). A picture; it does not mark. */
  S.widget('fng-look', (host, cfg) => {
    const fr = cfg.frames || [];
    let k = 0;
    const w = el('div', 'fng-lk');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'A picture')}"></svg><div class="fng-lk-say" aria-live="polite"></div>
      <div class="fng-lk-row" role="group" aria-label="${esc(cfg.group || 'Choose a picture')}">${fr.map((f, i) => `<button type="button" data-k="${i}" aria-pressed="false">${esc(f.label)}</button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.fng-lk-say');
    const paint = () => {
      svg.innerHTML = fr[k].svg;
      say.textContent = fr[k].say;
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
    };
    w.querySelector('.fng-lk-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-k]'); if (!b) return;
      k = +b.dataset.k; S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- frames for fng-look ---------- */
  const LOGS = `${G}${log(24, 150, 160)}${at(88, 134, 1.15, MUSH)}${log(196, 318, 160)}`;
  const dots = (pts) => pts.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="2.1"/>`).join('');
  const SPORE_FR = [
    { label: 'Spores', say: 'Tiny spores fall from under the mushroom’s cap.', svg: LOGS + dots([[74, 96], [90, 101], [104, 94], [80, 111], [98, 115], [86, 125], [108, 122]]) },
    { label: 'Wind', say: 'The moving air carries the spores away.', svg: LOGS + '<path class="ink" d="M112 48q22-10 44 0t44 0M128 74q20-8 40 0t40 0M150 28q16-6 32 0t32 0" opacity=".55"/>'
      + dots([[96, 100], [124, 62], [140, 44], [156, 82], [172, 58], [188, 94], [204, 48], [218, 78], [234, 62], [248, 100], [262, 84]]) },
    { label: 'Later', say: 'Weeks later, new mushrooms grow on the other log.', svg: LOGS + at(226, 134, 0.5, MUSH) + at(254, 134, 0.64, MUSH) + at(284, 134, 0.46, MUSH) + dots([[150, 60], [300, 70]]) },
  ];

  const HAND = '<rect class="paper" x="-62" y="-6" width="18" height="50" rx="9" transform="rotate(-38 -53 19)"/>'
    + [[-36, -64], [-17, -74], [2, -72], [21, -60]].map(([x, y]) => `<rect class="paper" x="${x}" y="${y}" width="17" height="${Math.abs(y) + 10}" rx="8.5"/>`).join('')
    + '<rect class="paper" x="-40" y="-14" width="80" height="70" rx="20"/>'
    + '<path class="ink" d="M-26 6q20 10 44 -2M-20 26q16 8 34 -2" opacity=".45"/>';
  const rod = (x, y, a, L, W) => `<rect class="dye" style="stroke-width:1.4" x="${f1(-L / 2)}" y="${f1(-W / 2)}" width="${f1(L)}" height="${f1(W)}" rx="${f1(W / 2)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${a})"/>`;
  const RODS = [[-0.48, -0.3, 20], [0.12, -0.52, -30], [0.46, -0.12, 70], [-0.18, 0.16, -10], [0.3, 0.44, 35], [-0.54, 0.36, 80], [0.04, -0.08, 50], [0.6, 0.24, -60], [-0.26, -0.6, 10], [-0.06, 0.6, -40]];
  const view = (cx, cy, r, inner) => `<circle class="paper" cx="${cx}" cy="${cy}" r="${r}"/>${inner}<circle class="ink" cx="${cx}" cy="${cy}" r="${r}" style="stroke-width:4"/>`;
  const micro = (cx, cy, r) => view(cx, cy, r, RODS.map(([x, y, a]) => rod(cx + x * r, cy + y * r, a, r * 0.3, r * 0.11)).join('')
    + [[0.3, -0.36], [-0.4, 0.02], [0.16, 0.24], [-0.14, -0.36]].map(([x, y]) => `<circle class="dye" style="stroke-width:1.4" cx="${f1(cx + x * r)}" cy="${f1(cy + y * r)}" r="${f1(r * 0.055)}"/>`).join(''));
  const MICROSCOPE = '<rect class="fill" x="20" y="146" width="100" height="12" rx="3"/>'
    + '<path class="fill" d="M96 146C116 118 114 74 92 52L82 60C98 80 98 116 82 140Z"/>'
    + '<rect class="fill" x="28" y="110" width="68" height="8" rx="2"/><rect class="paper" x="46" y="104" width="30" height="6" rx="1"/>'
    + '<rect class="fill" x="50" y="38" width="22" height="60" rx="3" transform="rotate(-20 61 68)"/>'
    + '<rect class="fill" x="44" y="24" width="18" height="16" rx="3" transform="rotate(-20 53 32)"/>';
  const HANDLE = 'M273 115L304 152';
  const ZOOM_FR = [
    { label: 'Eyes', say: 'With your eyes, Mei’s hand looks clean.', svg: at(170, 94, 0.95, HAND) + T(170, 166, 'with your eyes', 14) },
    { label: 'Hand lens', say: 'A hand lens shows the lines on her skin, much bigger.', svg: at(96, 96, 0.78, HAND)
      + view(236, 78, 50, '<path class="fng-thin" d="M198 98a38 30 0 0 1 76 0M205 102a31 24 0 0 1 62 0M212 106a24 18 0 0 1 48 0M219 110a17 12 0 0 1 34 0M188 92a48 38 0 0 1 96 0" opacity=".8"/>')
      + `<path d="${HANDLE}" style="fill:none;stroke:var(--ink2);stroke-width:15;stroke-linecap:round"/><path d="${HANDLE}" style="fill:none;stroke:var(--subj);stroke-width:9;stroke-linecap:round"/>`
      + T(236, 166, 'with a hand lens', 14) },
    { label: 'Microscope', say: 'A microscope shows tiny living things from her skin.', svg: MICROSCOPE + micro(240, 84, 64) + T(240, 166, 'with a microscope', 14) },
  ];

  const splitView = (pts) => view(170, 84, 72, pts.map(([x, y, a]) => rod(x, y, a, 24, 10)).join(''));
  const SPLIT_FR = [
    { label: 'Start', say: 'At the start, there are two bacteria.', svg: splitView([[140, 70, 30], [200, 100, -20]]) },
    { label: 'Later', say: 'Each one has split into two. Now there are four.', svg: splitView([[129, 63, 30], [151, 77, 30], [188, 104, -20], [212, 96, -20]]) },
    { label: 'Much later', say: 'They split again. Now there are eight.', svg: splitView([[124, 58, 30], [138, 82, 10], [152, 104, 60], [128, 112, -40], [184, 56, 80], [204, 80, -20], [218, 106, 15], [186, 120, -50]]) },
  ];

  const YARD = '<rect class="soft" x="10" y="150" width="320" height="18" rx="3"/><line class="ground" x1="10" y1="150" x2="330" y2="150"/>'
    + '<rect class="fill" x="52" y="66" width="18" height="84" rx="3"/><circle class="dye" cx="44" cy="52" r="34"/><circle class="dye" cx="84" cy="42" r="28"/>';
  const MANGO = '<ellipse class="kin" cx="0" cy="0" rx="32" ry="17"/><ellipse class="ink" cx="0" cy="0" rx="32" ry="17"/><path class="ink" d="M28 -8q6-6 12-6"/>';
  const SEED = '<ellipse class="paper" cx="214" cy="143" rx="28" ry="8"/><path class="fng-thin" d="M192 143h44M198 139l8 4-8 4M218 139l8 4-8 4" opacity=".7"/>';
  const MANGO_FR = [
    { label: 'Week 1', say: 'A ripe mango has just fallen. It is firm and whole.', svg: YARD + at(214, 121, 1.7, `<g transform="rotate(-6)">${MANGO}${leaf(40, -14, -30, 0.5)}</g>`) },
    { label: 'Week 2', say: 'The mango is soft, with brown spots and fuzzy mould.', svg: YARD + at(214, 126, 1.7, '<g transform="rotate(-4) scale(1 .86)">' + MANGO + '<ellipse class="soft" cx="-14" cy="2" rx="9" ry="5"/><ellipse class="soft" cx="12" cy="6" rx="7" ry="4"/></g>') + mould(192, 114, 15) + mould(238, 120, 11) + mould(212, 136, 8) },
    { label: 'Week 4', say: 'Most of the mango has rotted away. Mould covers what is left.', svg: YARD + '<path class="fill" d="M154 150c3-20 24-30 60-30s57 10 60 30z"/>' + SEED + mould(180, 138, 13) + mould(244, 136, 15) + mould(212, 128, 10) },
    { label: 'Week 8', say: 'Only the seed is left. The rest has gone into the soil.', svg: YARD + '<ellipse class="dot" cx="214" cy="156" rx="70" ry="7" opacity=".22"/>' + SEED },
  ];

  const FLOOR = '<rect class="soft" x="10" y="150" width="320" height="18" rx="3"/><line class="ground" x1="10" y1="150" x2="330" y2="150"/>';
  const sprout = (x, k) => at(x, 150, k, '<path class="ink" d="M0 0q2-14 0-26"/>' + leaf(0, -24, -40, 0.8) + leaf(0, -24, 220, 0.8));
  const LOG_FR = [
    { label: 'Year 1', say: 'A tree has fallen. Mushrooms grow on the log.', svg: FLOOR + log(46, 296, 150, 34) + at(100, 116, 0.6, MUSH) + at(152, 116, 0.76, MUSH) + at(236, 116, 0.55, MUSH) },
    { label: 'Year 3', say: 'The log is soft and crumbly. It is breaking into pieces.', svg: FLOOR
      + [[46, 74], [130, 82], [222, 74]].map(([x, wd]) => `<rect class="fill" x="${x}" y="126" width="${wd}" height="24" rx="7"/><ellipse class="soft" cx="${x + wd / 2}" cy="139" rx="${wd / 4}" ry="5"/>`).join('')
      + [[124, 147, 6], [214, 146, 7], [40, 147, 5], [302, 147, 6], [176, 147, 5]].map(([x, y, s]) => `<rect class="fill" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s * 0.7}" rx="1.5"/>`).join('')
      + at(70, 126, 0.5, MUSH) + at(150, 126, 0.66, MUSH) + at(190, 126, 0.48, MUSH) + at(246, 126, 0.6, MUSH) + at(278, 126, 0.42, MUSH) },
    { label: 'Year 6', say: 'The log has gone. A mound of dark soil is left, and young plants grow in it.', svg: FLOOR
      + '<path class="soft" d="M36 150Q170 118 304 150Z"/><path class="dot" d="M36 150Q170 118 304 150Z" opacity=".2"/><path class="ink" d="M36 150Q170 118 304 150"/>'
      + dots([[80, 145], [120, 140], [160, 137], [200, 138], [244, 142], [280, 147], [140, 146], [220, 146]])
      + sprout(112, 1) + sprout(172, 1.25) + sprout(232, 0.95) + at(282, 148, 0.34, MUSH) },
  ];

  /* ---------- scenes for the pic widget ---------- */
  const G2 = '<line class="ground" x1="10" y1="146" x2="330" y2="146"/>';
  const PLANT = '<path class="ink" d="M0 0C-2-30 4-60 0-92"/>' + leaf(0, -20, 200, 1.2) + leaf(0, -24, -20, 1.2) + leaf(1, -46, 195, 1.1) + leaf(1, -50, -15, 1.1)
    + leaf(1, -70, 205) + leaf(1, -72, -25) + leaf(0, -92, -62, 0.9) + leaf(0, -92, 242, 0.9);
  const BOWL = (x, y, w) => `<path class="dye" d="M${x - w / 2} ${y}h${w}q-6 ${f1(w * 0.36)}-${w / 2} ${f1(w * 0.36)}t-${w / 2}-${f1(w * 0.36)}z"/>`;
  const PHOTOS = [['A', 5], ['B', 1], ['C', 7], ['D', 3]];
  const FLY = (x, y) => `<ellipse class="soft" cx="${x - 4}" cy="${y - 5}" rx="5" ry="3" transform="rotate(-30 ${x - 4} ${y - 5})"/><ellipse class="soft" cx="${x + 4}" cy="${y - 5}" rx="5" ry="3" transform="rotate(30 ${x + 4} ${y - 5})"/><ellipse class="dot" cx="${x}" cy="${y}" rx="4.5" ry="3.2"/>`;
  const TABLE = '<rect class="fill" x="14" y="130" width="312" height="10" rx="3"/><path class="ink" d="M40 140v18M300 140v18"/>';
  const SC = {
    'fng-compare': sun(42, 34, 15) + G2 + at(110, 146, 1, PLANT) + at(246, 146, 1.4, MUSH) + T(110, 166, 'plant') + T(246, 166, 'mushroom'),
    'fng-shade': sun(300, 30, 15) + '<path class="ink" d="M292 54L268 152M308 56L300 152M318 52L330 120" style="stroke-dasharray:4 6" opacity=".6"/>'
      + '<line class="ground" x1="10" y1="156" x2="330" y2="156"/>'
      + log(30, 186, 156, 24) + at(66, 132, 0.56, MUSH) + at(102, 132, 0.72, MUSH) + at(152, 132, 0.5, MUSH)
      + '<rect class="fill" x="204" y="40" width="22" height="116" rx="3"/>'
      + '<path class="fng-shade" d="M0 40H236L224 156H0Z"/>'
      + '<circle class="dye" cx="24" cy="14" r="40"/><circle class="dye" cx="88" cy="4" r="42"/><circle class="dye" cx="156" cy="12" r="40"/><circle class="dye" cx="212" cy="20" r="32"/>',
    'fng-orange': G + '<path class="paper" d="M84 104L100 40H240L256 104Z"/><path class="ink" d="M84 104L100 40H240L256 104" opacity=".35"/><rect class="paper" x="80" y="102" width="180" height="14" rx="4"/>'
      + '<circle class="kin" cx="166" cy="92" r="36"/><circle class="ink" cx="166" cy="92" r="36"/>'
      + dots([[146, 80], [158, 70], [176, 76], [150, 96], [186, 98], [168, 104]]).replace(/r="2.1"/g, 'r="1.2" opacity=".5"')
      + leaf(164, 57, -50, 0.5) + mould(186, 80, 15) + mould(152, 70, 7)
      + '<rect class="paper" x="80" y="116" width="180" height="42" rx="8"/><path class="ink" d="M96 130h148" opacity=".35"/>',
    'fng-dough': BOWL(84, 116, 100) + '<path class="paper" d="M40 116q44-24 88 0z"/>'
      + '<path class="ink" d="M142 100h48M180 92l10 8-10 8"/>' + T(166, 84, '2 hours later', 13)
      + BOWL(258, 116, 100) + '<path class="paper" d="M210 116c0-100 96-100 96 0z"/>'
      + [[236, 96], [252, 78], [270, 92], [284, 80], [258, 104], [228, 108], [292, 104], [262, 58], [244, 62], [278, 64]].map(([x, y]) => `<circle class="fng-thin" cx="${x}" cy="${y}" r="2.2"/>`).join('')
      + T(84, 168, 'dough with yeast', 14) + T(258, 168, 'risen dough', 14),
    'fng-photos': PHOTOS.map(([L, d], i) => {
      const cx = 44 + i * 84;
      return `<rect class="paper" x="${cx - 38}" y="12" width="76" height="106" rx="4"/><ellipse class="soft" cx="${cx}" cy="102" rx="30" ry="5"/>${at(cx, 76, 0.44, bread('dw', d))}${T(cx, 142, `Photo ${L}`, 14)}`;
    }).join(''),
    'fng-yog': '<path class="paper" d="M44 54h50l-6 96h-38z"/><path class="soft" d="M48 76h42l-4.6 70h-32.8z"/><path class="ink" d="M44 54h50l-6 96h-38z"/>'
      + '<path class="ink" d="M108 48L150 18"/><ellipse class="paper" cx="102" cy="52" rx="13" ry="7" transform="rotate(-35 102 52)"/><ellipse class="paper" cx="102" cy="48" rx="7" ry="4" transform="rotate(-35 102 48)"/>'
      + '<path class="ink" d="M150 108h50M190 100l10 8-10 8"/>' + T(175, 92, 'next morning', 13)
      + BOWL(264, 118, 96) + '<path class="paper" d="M216 118q48-34 96 0z"/><path class="ink" d="M240 110q24-13 48 0M254 104q10-6 20 0" opacity=".5"/>'
      + T(70, 169, 'warm milk', 14) + T(264, 169, 'yoghurt', 14),
    'fng-plates': TABLE
      + '<ellipse class="paper" cx="100" cy="126" rx="62" ry="8"/><path class="paper" d="M46 126a54 50 0 0 1 108 0z"/><circle class="dye" cx="100" cy="72" r="6"/>'
      + '<ellipse class="paper" cx="240" cy="126" rx="62" ry="8"/><path class="kin" d="M204 124q36-30 72 0z"/><path class="ink" d="M204 124q36-30 72 0"/><ellipse class="dye" cx="226" cy="116" rx="8" ry="4"/><ellipse class="dye" cx="254" cy="114" rx="7" ry="4"/>'
      + FLY(240, 106) + FLY(272, 74) + FLY(210, 60) + '<path class="ink" d="M286 66q10-4 16 4M220 52q8-8 18-4" style="stroke-dasharray:3 4" opacity=".6"/>'
      + T(100, 166, 'covered') + T(240, 166, 'not covered'),
    'fng-rice': TABLE + '<rect class="paper" x="232" y="14" width="86" height="76" rx="2"/><path class="ink" d="M275 14v76M232 52h86"/><circle class="kin" cx="296" cy="32" r="11"/>'
      + '<path class="ink" d="M232 70L190 116M232 86L206 120" style="stroke-dasharray:3 6" opacity=".6"/>'
      + BOWL(130, 98, 100) + '<path class="paper" d="M84 98q46-34 92 0z"/><path class="ink" d="M110 88l4-2M128 82l4 1M146 86l3 3M120 94l4-1M140 94l4 1M160 92l3-2" opacity=".55"/>',
    'fng-bin': G + '<rect class="fill" x="104" y="34" width="150" height="124" rx="6"/><rect class="paper" x="114" y="44" width="130" height="108" rx="3"/>'
      + '<path class="dye" d="M98 36l8-12h146l8 12z"/>'
      + '<rect class="soft" x="114" y="104" width="130" height="48" rx="2"/>' + dots([[126, 116], [148, 136], [170, 122], [196, 140], [220, 118], [236, 138], [136, 144], [210, 128]])
      + '<path class="fill" d="M118 104q14-10 26-2q12-8 24 0q14-8 28 0q12-8 26 0q12-6 18 2z"/>'
      + '<path class="kin" d="M124 70q10 14 26 6q-14 0-26-6z"/><path class="ink" d="M124 70q10 14 26 6q-14 0-26-6z"/>'
      + '<path class="kin" d="M190 84q14 10 30 0q-16 4-30 0z"/><path class="ink" d="M190 84q14 10 30 0q-16 4-30 0z"/>'
      + leaf(150, 88, -20, 1) + leaf(204, 64, 30, 0.9, 'kin') + leaf(124, 92, -40, 0.8, 'kin') + at(180, 104, 0.3, MUSH)
      + '<path class="ink" d="M250 78h22M250 128h22" opacity=".7"/>' + T(300, 83, 'scraps', 14) + T(300, 133, 'soil', 14),
  };
  SC['fng-mango2'] = MANGO_FR[1].svg;
  SC['fng-soil'] = `<g class="fng-ns" transform="translate(176 160) scale(1.35) translate(-176 -160)">${LOG_FR[2].svg}</g>`;
  Object.keys(SC).forEach((k) => S.scene(k, SC[k]));

  /* ---------- figures and tables used below ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const look = (frames, alt, group) => ({ type: 'fng-look', frames, alt, group });
  const RESULTS = `<div class="figbox"><b class="fng-cap">Spots of mould on Siti’s trays</b><table class="fng-tb"><thead><tr><th></th><th>Damp bread</th><th>Dry bread</th></tr></thead><tbody>
    <tr><th>Day 1</th><td>0</td><td>0</td></tr><tr><th>Day 3</th><td>2</td><td>0</td></tr><tr><th>Day 5</th><td>5</td><td>0</td></tr><tr><th>Day 7</th><td>9</td><td>0</td></tr></tbody></table></div>`;
  const COMPARE = 'A green plant with leaves in the sun, and a mushroom with a cap and a stalk';
  const SHADE = 'Mushrooms on a log in the deep shade of a big tree. Sunlight reaches only the far side.';

  window.Studio.topic({
    id: 's-fungi', subject: 'science', title: 'Fungi and bacteria',
    unit: 'Diversity',
    blurb: 'Find out why fungi are not plants, watch mould grow on bread, and meet the tiny bacteria all around us. Then see how fungi and bacteria break down dead things.',
    badge: { name: 'Mould watcher', glyph: 'hill' },
    lessons: [
      {
        id: 'notplant', title: 'Fungi are not plants', mins: 5,
        goal: 'Say why a fungus is not a plant, what it feeds on, and how it spreads by spores.',
        screens: [
          { type: 'choice', fig: pic('fng-compare', COMPARE),
            text: 'Here are a plant and a mushroom.',
            ask: 'What does the plant have that the mushroom does not?', options: ['Green leaves', 'A stalk', 'A place to grow'], answer: 0, cols: true,
            wrong: { 1: 'The mushroom has a stalk too. Look at what grows out from the plant’s stem.', 2: 'Both grow in the ground. Look at what grows out from the plant’s stem.' },
            hint: 'Look closely at the plant’s stem. What grows out from it?',
            why: 'The plant has green leaves. It uses them to make its own food, using light. The mushroom has no leaves.' },
          { type: 'choice', fig: pic('fng-shade', SHADE),
            text: 'Ravi finds mushrooms on a log in deep shade. The sunlight does not reach them.',
            ask: 'How can the mushrooms grow without sunlight?', options: ['They do not use light to get food', 'They make food from the rain', 'They grow only when the sun is out'], answer: 0,
            wrong: { 1: 'Rain gives them water, but water is not food. Can a mushroom make any food at all?', 2: 'These mushrooms are growing in the shade right now. Think about how a mushroom gets its food.' },
            hint: 'Can a mushroom make its own food, like a plant?',
            why: 'A plant needs light to make its food. A mushroom does not make food, so it can grow in the dark.' },
          { type: 'say', title: 'Fungi',
            text: [`A mushroom is a ${term('fungus')}. Two or more are called ${term('fungi')}.`, 'Fungi are living things, but they are not plants. They have no leaves, and they cannot make their own food.'],
            fig: pic('fng-shade', SHADE) },
          { type: 'multi', text: 'A fungus cannot make its own food. It feeds on other things.',
            ask: 'Which of these can a fungus feed on?', options: ['A dead log', 'Old bread', 'Fallen leaves', 'Sunlight', 'A stone'], answers: [0, 1, 2], cols: true,
            hint: 'A fungus feeds on things that were once living.',
            why: 'A fungus feeds on dead or rotting things, like a dead log, fallen leaves and old bread. Sunlight and stones are not food.' },
          { type: 'choice', fig: look(SPORE_FR, 'A mushroom on a log drops spores. The air carries them to another log, where new mushrooms grow.', 'Choose a picture'),
            text: `Under its cap, a mushroom makes tiny specks called ${term('spores')}. Tap each picture.`,
            ask: 'Where did the new mushrooms on the other log come from?', options: ['Spores in the air', 'Seeds from a flower', 'Dirt on the log'], answer: 0,
            wrong: { 1: 'A mushroom has no flowers, so it makes no seeds. Tap the pictures again. What floated across?', 2: 'Dirt is not living, so it cannot grow into a mushroom. Tap the pictures again. What floated across?' },
            hint: 'Tap each picture in turn. What moves from one log to the other?',
            why: 'Spores fell from the mushroom, and the air carried them. Where they landed on the other log, new mushrooms grew.' },
          { type: 'say', title: 'Spores',
            text: ['Fungi reproduce by spores. Spores are tiny and light, so the air carries them far.', 'Where a spore lands on food in a damp place, a new fungus can grow.'] },
          { type: 'choice', fig: pic('fng-dough', 'A bowl of dough with yeast, and the same dough two hours later. It has risen, and it is full of tiny holes.'),
            text: 'Yeast is a fungus too. A baker mixes it into dough. The yeast feeds on sugar in the dough, and the dough rises.',
            ask: 'Why is yeast a fungus, and not a plant?', options: ['It cannot make its own food', 'It grows in warm dough', 'It is used for baking'], answer: 0,
            wrong: { 1: 'Warm dough is where it grows, not what it is. Read again: how does yeast get its food?', 2: 'Bakers use flour too, and flour is not a fungus. Read again: how does yeast get its food?' },
            hint: 'How does yeast get its food?',
            why: 'Yeast feeds on sugar. It cannot make its own food, so it is a fungus, like mushrooms and mould.' },
          { type: 'sort', ask: 'Is it true of fungi?', bins: ['True', 'Not true'],
            items: [['They make their own food', 1], ['They feed on dead things', 0], ['They have green leaves', 1], ['They reproduce by spores', 0], ['They need light to get food', 1], ['They can grow in the dark', 0]],
            hint: 'Think about the mushrooms in the shade, and the spores.',
            why: 'Fungi feed on dead things and reproduce by spores. They have no leaves, make no food, and can grow in the dark.' },
          { type: 'choice', fig: pic('fng-orange', 'An orange in an open lunch box, with a fuzzy patch of mould on top'),
            text: 'After the holidays, Mei finds an old orange in her lunch box. It has a fuzzy patch on it.',
            ask: 'How did the fungus get onto the orange?', options: ['A spore landed on it from the air', 'The orange turned into a fungus', 'Dust stuck to the old orange'], answer: 0,
            wrong: { 1: 'The orange is still there, under the patch. Something new is growing on it. How do fungi spread?', 2: 'Dust is not living. It cannot grow into a fuzzy patch. How do fungi spread?' },
            hint: 'How do fungi spread to new places?',
            why: 'Spores float in the air all around us. One landed on the orange, and it grew into this mould.' },
        ],
        takeaways: ['Fungi are living things, but not plants. They have no leaves and cannot make their own food.', 'Fungi feed on dead or rotting things, or on our food. They can grow in the dark.', 'Fungi reproduce by spores, which the air carries to new places.'],
        say: { prompt: 'In your own words: why is a mushroom not a plant?', ref: 'A mushroom has no leaves and cannot make its own food. It feeds on dead things, so it is a fungus, not a plant.' },
      },
      {
        id: 'mould', title: 'How mould grows', mins: 6,
        goal: 'Watch mould grow on bread, and find out what it needs: water, air, warmth and food.',
        screens: [
          { type: 'choice', fig: { type: 'fng-tray', fixed: true, wet: 'damp', place: 'warm' },
            text: 'Siti leaves a slice of damp bread in a warm cupboard. Tap Next day to watch a week go by.',
            ask: 'Ben says the fuzzy patches are just dust. What shows they are living?', options: ['They grow bigger each day', 'They are soft and fuzzy', 'They sit on the bread'], answer: 0,
            wrong: { 1: 'Dust can look fuzzy too. Tap Next day and watch the patches. What do they do?', 2: 'Dust can land on bread too. Tap Next day and watch the patches. What do they do?' },
            hint: 'Tap Next day a few times. Compare Day 3 with Day 7.',
            why: 'The patches grow bigger and spread every day. Dust cannot grow. The patches are mould, a living fungus.' },
          { type: 'order', fig: pic('fng-photos', 'Four photos of the same slice of bread, labelled A, B, C and D. Each shows a different amount of mould.'),
            text: 'Siti took a photo every two days. Then the photos got mixed up.',
            ask: 'Put the photos in order, from first to last.', items: ['Photo B', 'Photo D', 'Photo A', 'Photo C'],
            hint: 'Mould only grows bigger. Which photo has the least mould?',
            why: 'Mould grows bigger every day. Photo B has no mould, then D, then A, and C has the most.' },
          { type: 'widget', text: 'Now you choose: damp or dry bread, and a warm cupboard or a cool fridge.',
            ask: 'Keep the bread free of mould for a whole week. Watch until Day 7, then press Check.',
            widget: { type: 'fng-tray', goal: 'fresh', wet: 'damp', place: 'warm' },
            hint: 'Change one thing at a time, and watch the week again.',
            why: 'Dry bread grew no mould, in a warm or a cool place. In the cool fridge, damp bread grew mould, but slowly.' },
          { type: 'say', title: 'What mould needs',
            text: [`Mould needs water, air, warmth and food to grow. It grows best on food that is warm and ${term('damp')}, which means a little wet.`, 'Mould does not need light.'],
            fig: { type: 'fng-tray', static: true, wet: 'damp', place: 'warm', day: 6 } },
          { type: 'choice', fig: { type: 'fng-tray', trays: [{ wet: 'damp', place: 'warm', day: 7, label: 'warm cupboard' }, { wet: 'damp', place: 'cool', day: 7, label: 'cool fridge' }] },
            text: 'Ali left damp bread in a warm cupboard, and more damp bread in a cool fridge. Here they are on Day 7.',
            ask: 'Why did mould grow so slowly in the fridge?', options: ['It is too cool in there', 'It is too dark in there', 'There is no air in there'], answer: 0,
            wrong: { 1: 'The cupboard was dark too, and mould grew well there. What else is different in a fridge?', 2: 'A fridge is full of air, like the cupboard. What else is different in a fridge?' },
            hint: 'What is different between the cupboard and the fridge?',
            why: 'Mould needs warmth. In the cool fridge, it grows slowly. That is one reason we keep some food in the fridge.' },
          { type: 'multi', fig: { type: 'fng-tray', trays: [{ wet: 'damp', place: 'warm', day: 1 }, { wet: 'dry', place: 'warm', day: 1 }] },
            text: 'Siti wants to test if mould needs water. She puts damp bread on tray A and dry bread on tray B. In a fair test, only one thing changes.',
            ask: 'What must she keep the same for both trays?', options: ['The place she leaves them', 'The kind of bread', 'The size of the slices', 'How damp the bread is'], answers: [0, 1, 2],
            hint: 'She is finding out about water. Everything else stays the same.',
            why: 'She changes only how damp the bread is. The place, the kind of bread and the size stay the same, so the test is fair.' },
          { type: 'number', fig: RESULTS,
            text: 'Siti counted the spots of mould on each tray, and wrote them in a table.',
            ask: 'How many spots were on the damp bread on Day 7?', answer: 9, unit: 'spots',
            wrong: { 5: 'That is Day 5. Find the row for Day 7.', 2: 'That is Day 3. Find the row for Day 7.', 0: 'That is the dry bread. Find the column for damp bread.' },
            hint: 'Find the row for Day 7. Then read across to the damp bread.',
            why: 'On Day 7, the damp bread had 9 spots of mould. The dry bread had none.' },
          { type: 'choice', fig: RESULTS,
            text: 'Both trays were in the same warm cupboard. Only one thing was different.',
            ask: 'What does Siti’s test show?', options: ['Mould needs water to grow', 'Mould needs light to grow', 'Mould grows on dry bread'], answer: 0,
            wrong: { 1: 'Both trays were in the same dark cupboard. What was different between them?', 2: 'Read the column for dry bread. How many spots grew there?' },
            hint: 'Only one thing was different between the trays. What was it?',
            why: 'Only the water was different, and only the damp bread grew mould. So mould needs water to grow.' },
          { type: 'write', text: 'Mei’s family wants to keep their bread free of mould.',
            ask: 'Finish the sentence. How can they keep the bread fresh for longer?',
            starter: 'To stop mould growing, they can keep the bread', min: 2,
            need: [['dry', 'cool', 'fridge', 'cold']], needMsg: 'Think about what mould needs. Which one can they take away?',
            short: 'Add how or where they can keep it.',
            example: 'To stop mould growing, they can keep the bread dry and in a cool place.',
            hint: 'Mould needs water and warmth. What can they change?',
            why: 'Mould needs water and warmth. Bread kept dry and cool grows mould much more slowly.' },
        ],
        takeaways: ['Mould is a living fungus. It grows bigger day by day; dust cannot grow.', 'Mould needs water, air, warmth and food. It grows best on warm, damp food.', 'Dry food, or food kept cool, grows mould more slowly.'],
        say: { prompt: 'In your own words: what does mould need to grow?', ref: 'Mould needs water, air, warmth and food. It grows best on food in a warm, damp place.' },
      },
      {
        id: 'bacteria', title: 'Bacteria', mins: 5,
        goal: 'Say that bacteria are tiny living things, and that some are useful and some harmful.',
        screens: [
          { type: 'choice', fig: look(ZOOM_FR, 'Mei’s hand seen with eyes, with a hand lens, and with a microscope', 'Choose how to look'),
            text: 'Mei’s hands look clean. Tap to look closer: with your eyes, a hand lens, then a microscope.',
            ask: 'Which one shows tiny living things from her skin?', options: ['The microscope', 'The hand lens', 'Her own eyes'], answer: 0, cols: true,
            wrong: { 1: 'Tap Hand lens again. You can see lines on the skin. Can you see tiny living things?', 2: 'Tap Eyes again. Her hand looks clean. Can you see tiny living things?' },
            hint: 'Tap each button, and look closely at each picture.',
            why: 'Only the microscope shows them. They are too small to see with your eyes, or even with a hand lens.' },
          { type: 'say', title: 'Bacteria',
            text: [`These tiny living things are ${term('bacteria')}. They are too small to see without a ${term('microscope')}.`, 'Bacteria live almost everywhere: on our skin, in soil, in water and in food.'] },
          { type: 'choice', fig: look(SPLIT_FR, 'Bacteria under a microscope: two at the start, then four, then eight', 'Choose a time'),
            text: 'Dr Lim watches some bacteria under a microscope. Tap to see what happens.',
            ask: 'What are the bacteria doing?', options: ['Making more bacteria', 'Turning into dust', 'Staying the same'], answer: 0,
            wrong: { 1: 'Dust does not split and grow. Tap Later. How many are there now?', 2: 'Tap Start, then Later. Count them each time.' },
            hint: 'Count the bacteria at the start, then later.',
            why: 'Each one splits into two, again and again. The bacteria are reproducing: making more of themselves.' },
          { type: 'choice', text: 'Ali says, “Bacteria are too small to see, so they cannot be living.”',
            ask: 'Is Ali right?', options: ['No, they grow and reproduce', 'Yes, living things are big', 'Yes, they never need food', 'No, they live almost everywhere'], answer: 0,
            wrong: { 1: 'Some living things are very small. What did the bacteria do under the microscope?', 2: 'Bacteria do need food, like every living thing. What did they do under the microscope?', 3: 'Bacteria do live almost everywhere, but that does not show they are living. What did they do under the microscope?' },
            hint: 'Think about what the bacteria did under the microscope.',
            why: 'Bacteria grow and reproduce, so they are living things, even though we cannot see them.' },
          { type: 'choice', fig: pic('fng-yog', 'A glass of warm milk and a spoon of yoghurt. The next morning, a bowl of thick yoghurt.'),
            text: 'Mum stirs a spoon of yoghurt into warm milk. She leaves it overnight. In the morning, it is all thick yoghurt.',
            ask: 'What turned the milk into yoghurt?', options: ['Bacteria in yoghurt', 'Mould in the air', 'Warm milk on its own'], answer: 0,
            wrong: { 1: 'Mould grows as fuzzy patches you can see. Is there any mould here? What did Mum stir in?', 2: 'Warm milk on its own just stays milk. What did Mum stir in?' },
            hint: 'What did Mum stir into the milk? What lives in it?',
            why: 'Yoghurt has useful bacteria in it. They grew in the warm milk and turned it all into yoghurt.' },
          { type: 'say', title: 'Useful and harmful',
            text: ['Some bacteria are useful, like the bacteria in yoghurt.', `Some are harmful. They can cause ${term('disease')}, like a stomach ache from old food. A disease is an illness.`] },
          { type: 'sort', ask: 'Useful or harmful?', bins: ['Useful', 'Harmful'],
            items: [['bacteria that turn milk into yoghurt', 0], ['bacteria on old food that cause a stomach ache', 1], ['bacteria in soil that break down dead leaves', 0], ['bacteria in a cut that make it sore', 1]],
            hint: 'Does it help us, or make us ill?',
            why: 'Bacteria that make yoghurt and break down dead leaves are useful. Bacteria that cause a stomach ache or a sore cut are harmful.' },
          { type: 'choice', fig: pic('fng-plates', 'Two plates of food on a table. One is under a food cover. The other has no cover, and flies are landing on it.'),
            text: 'Flies land on food. They can carry harmful bacteria on their feet.',
            ask: 'Which plate of food is safer to eat later?', options: ['The plate with no cover', 'The covered plate', 'Both are just as safe'], answer: 1,
            wrong: { 0: 'Look at what is landing on that plate. What can flies carry?', 2: 'Look closely. The flies can land on only one plate. Which one?' },
            hint: 'Where can the flies land?',
            why: 'The cover keeps flies off the food, so they cannot leave harmful bacteria on it.' },
          { type: 'choice', fig: pic('fng-rice', 'A bowl of rice left on a table in a warm, sunny room'),
            text: 'Siti’s rice was left out on the table all day, in a warm room. It looks and smells fine.',
            ask: 'Ben says, “It looks fine, so it is safe to eat.” Is he right?', options: ['No, bacteria may have grown on it', 'Yes, old food always looks bad', 'Yes, bacteria cannot grow on rice', 'No, it was left out in the light'], answer: 0,
            wrong: { 1: 'Mould shows, but bacteria are too small to see. Could some have grown in the warm room?', 2: 'Bacteria can grow on most food, rice too. Could some have grown in the warm room?', 3: 'Light is not what makes old food unsafe. What could have grown on it in the warm room?' },
            hint: 'Can you see bacteria? Was the room warm?',
            why: 'Harmful bacteria are too small to see, and they grow on food left in a warm place. Food that looks fine may still give you a stomach ache.' },
        ],
        takeaways: ['Bacteria are living things too small to see without a microscope. They grow and reproduce.', 'Some bacteria are useful, like those that make yoghurt. Some cause disease.', 'Wash your hands, cover food and keep leftovers cool to keep harmful bacteria away.'],
        say: { prompt: 'In your own words: how do we know bacteria are living, if we cannot see them?', ref: 'Under a microscope, bacteria grow and reproduce. They split into two, again and again. So they are living things.' },
      },
      {
        id: 'decay', title: 'Breaking things down', mins: 5,
        goal: 'Say how fungi and bacteria break down dead things, and why that helps.',
        screens: [
          { type: 'choice', fig: look(MANGO_FR, 'A mango on the ground under a tree, in Week 1, Week 2, Week 4 and Week 8', 'Choose a week'),
            text: 'A ripe mango falls from a tree. Siti checks it every week. Tap the weeks.',
            ask: 'What happens to the mango?', options: ['It rots away into the soil', 'It grows into a new tree', 'It stays just the same'], answer: 0,
            wrong: { 1: 'A seed might grow one day, but look at the soft part of the mango. Tap Week 8. Where has it gone?', 2: 'Tap Week 1, then Week 8. Is it the same?' },
            hint: 'Tap Week 1, then Week 8. Compare them.',
            why: 'The mango rots bit by bit. Fuzzy mould grows on it, and by Week 8 the soft part has gone into the soil.' },
          { type: 'choice', fig: pic('fng-mango2', 'A soft mango on the ground, with brown spots and fuzzy mould'),
            text: 'In Week 2, Siti sees fuzzy mould on the mango. Tiny bacteria are there too.',
            ask: 'What is making the mango rot away?', options: ['Mould and bacteria feeding', 'The hot sun melting it', 'The rain washing it off'], answer: 0,
            wrong: { 1: 'A mango does not melt like ice. What is growing on it?', 2: 'Rain alone does not make a mango soft and fuzzy. What is growing on it?' },
            hint: 'What is growing on the mango?',
            why: 'Mould and bacteria feed on the mango. As they feed, they break it down into tiny bits.' },
          { type: 'say', title: 'Decomposers',
            text: [`Fungi and bacteria that break down dead plants and animals are called ${term('decomposers')}.`, 'To break down means to turn into smaller and smaller bits, until they become part of the soil.'] },
          { type: 'choice', fig: look(LOG_FR, 'A fallen log with mushrooms in Year 1, crumbling in Year 3, and gone into the soil by Year 6', 'Choose a year'),
            text: 'A tree falls in the forest, and mushrooms grow on the log. Tap to see the years go by.',
            ask: 'What happens to the log over many years?', options: ['It is broken down into soil', 'It turns hard like a stone', 'It grows new branches'], answer: 0,
            wrong: { 1: 'Tap Year 3. Is the log harder, or softer and crumbly?', 2: 'A fallen log is dead, so it cannot grow. Tap Year 6. What is left?' },
            hint: 'Tap Year 1, then Year 6. What is left of the log?',
            why: 'The mushrooms and bacteria break the log down, bit by bit. After many years, it has become soil.' },
          { type: 'multi', text: 'Decomposers feed on things that were once living.',
            ask: 'Which of these can decomposers break down?', options: ['A dead leaf', 'A fallen log', 'An old banana', 'A plastic bottle', 'A glass jar'], answers: [0, 1, 2], cols: true,
            hint: 'Which ones were once living?',
            why: 'A leaf, a log and a banana were once living, so decomposers break them down. Plastic and glass were never living, so they stay for a very long time.' },
          { type: 'choice', text: 'Imagine a forest with no decomposers at all.',
            ask: 'What would happen to the dead leaves and logs?', options: ['They would pile up higher and higher', 'They would turn into soil as usual', 'They would grow into new trees'], answer: 0,
            wrong: { 1: 'Something has to turn dead things into soil. What if those living things were gone?', 2: 'Dead leaves and logs cannot grow. What happens if nothing breaks them down?' },
            hint: 'Who breaks dead things down? What if they were gone?',
            why: 'Without decomposers, nothing would break dead things down. Dead leaves and logs would pile up, year after year.' },
          { type: 'say', title: 'Back to the soil',
            text: ['The tiny bits from dead things mix into the soil. They help new plants to grow.', 'So decomposers are useful. They clear away dead things in a forest.'],
            fig: pic('fng-soil', 'Young plants growing in a mound of dark soil, where a log used to be') },
          { type: 'choice', fig: pic('fng-bin', 'A garden bin cut open: fruit peels and leaves at the top, dark soil at the bottom'),
            text: 'Mei’s family puts fruit peels and dead leaves in a big bin in the garden. After a few months, the bottom is full of dark, crumbly soil.',
            ask: 'What turned the peels into soil?', options: ['Decomposers feeding on them', 'The bin squashing them flat', 'The sun drying them out'], answer: 0,
            wrong: { 1: 'Squashing makes things flat, not into soil. What lives in the bin and feeds on the peels?', 2: 'Dry peels would stay as dry peels. What lives in the bin and feeds on them?' },
            hint: 'What feeds on dead and rotting things?',
            why: 'Fungi and bacteria in the bin feed on the peels and leaves. They break them down into soil that helps plants grow.' },
          { type: 'write', ask: 'Finish the sentence. Why are fungi and bacteria useful in a forest?',
            starter: 'Fungi and bacteria are useful in a forest, because they', min: 3,
            need: [['break', 'breaking', 'rot', 'decompose', 'decomposers', 'down']], needMsg: 'Think about what they do to dead leaves and logs.',
            short: 'Add what they do to dead things.',
            example: 'Fungi and bacteria are useful in a forest, because they break down dead leaves and logs into soil.',
            hint: 'What do they do to dead leaves and logs?',
            why: 'Fungi and bacteria are decomposers. They break down dead things, so the forest does not fill up, and the soil helps new plants grow.' },
        ],
        takeaways: ['Decomposers break down dead plants and animals into tiny bits.', 'Many fungi and bacteria are decomposers.', 'The bits go back into the soil and help new plants grow.'],
        say: { prompt: 'In your own words: what does a decomposer do?', ref: 'A decomposer breaks down dead plants and animals into tiny bits that go back into the soil. Many fungi and bacteria are decomposers.' },
      },
    ],
    keyIdeas: [
      { id: 'notplant', text: 'A <b>fungus</b> is a living thing, but not a plant. It has no leaves and cannot make its own food. It feeds on dead or rotting things, or on our food.', say: 'Why is a mushroom not a plant?',
        fig: pic('fng-compare', COMPARE) },
      { id: 'spores', text: 'Fungi reproduce by <b>spores</b>. Spores are tiny and light, so the air carries them to new places.', say: 'How do fungi spread to new places?' },
      { id: 'needs', text: '<b>Mould</b> grows on food in warm, damp places. It needs water, air, warmth and food. It does not need light.', say: 'What does mould need to grow?',
        fig: { type: 'fng-tray', static: true, wet: 'damp', place: 'warm', day: 6 } },
      { id: 'fair', text: 'To test if mould needs water, put <b>damp</b> bread and <b>dry</b> bread in the same place. Change only one thing.', say: 'How would you test if mould needs water?' },
      { id: 'bacteria', text: '<b>Bacteria</b> are living things too small to see without a microscope. They grow and reproduce.', say: 'How do we know bacteria are living?' },
      { id: 'useful', text: 'Some bacteria are <b>useful</b>, like those in yoghurt. Some are <b>harmful</b> and cause disease. Wash your hands, and cover food.', say: 'Are all bacteria harmful? Tell why.' },
      { id: 'decomposers', text: 'Many fungi and bacteria are <b>decomposers</b>: they break down dead plants and animals. The bits go back into the soil.', say: 'What does a decomposer do?' },
    ],
    glossary: [
      { term: 'fungi', def: 'Living things such as mushrooms, mould and yeast. They are not plants: they cannot make their own food. One of them is a fungus.' },
      { term: 'spores', def: 'Tiny, light specks that fungi make. The air carries them, and each one can grow into a new fungus.' },
      { term: 'mould', def: 'A fungus that grows as fuzzy patches on old food, in warm, damp places.' },
      { term: 'bacteria', def: 'Living things too small to see without a microscope. Some are useful; some cause disease.' },
      { term: 'microscope', def: 'A tool that makes tiny things look much bigger, so that we can see them.' },
      { term: 'decomposer', def: 'A living thing that breaks down dead plants and animals into tiny bits. Many fungi and bacteria are decomposers.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'notplant', text: 'A mushroom grows in the ground, like a plant.', ask: 'Why is a mushroom not a plant?', options: ['It cannot make its own food', 'It has no flowers on it', 'It is not a living thing'], answer: 0,
        why: 'A plant makes its own food, using light. A mushroom cannot, so it is a fungus. A fern has no flowers, and it is still a plant.' },
      { type: 'choice', lesson: 'notplant', ask: 'How do fungi, such as mushrooms, spread to new places?', options: ['By spores carried by the air', 'By seeds from their flowers', 'They cannot spread at all'], answer: 0,
        why: 'Fungi reproduce by spores. Spores are tiny and light, and the air carries them to new places.' },
      { type: 'choice', lesson: 'mould', ask: 'Which slice of bread will grow mould fastest?', options: ['Damp bread in a warm cupboard', 'Dry bread in a warm cupboard', 'Damp bread in a cool fridge'], answer: 0,
        why: 'Mould needs water and warmth. Damp bread in a warm place grows mould fastest.' },
      { type: 'choice', lesson: 'mould', text: 'Fuzzy patches on an old slice of bread grow bigger every day.', ask: 'Ben says the patches are dust. Is he right?', options: ['No, they are living mould', 'Yes, dust is grey and fuzzy', 'Yes, dust settles on bread', 'No, they are crumbs of bread'], answer: 0,
        why: 'Dust cannot grow. Patches that grow bigger every day are living mould, a fungus.' },
      { type: 'choice', lesson: 'bacteria', ask: 'Ali says bacteria cannot be living, because they are too small to see. Is he right?', options: ['No, they grow and reproduce', 'Yes, living things are big', 'Yes, they never need food', 'No, they live almost everywhere'], answer: 0,
        why: 'Bacteria grow and reproduce, so they are living things. We need a microscope to see them.' },
      { type: 'choice', lesson: 'bacteria', ask: 'Which of these is a useful job that bacteria do?', options: ['Turning milk into yoghurt', 'Giving us a stomach ache', 'Making a cut red and sore'], answer: 0,
        why: 'Some bacteria are useful, like the ones that turn milk into yoghurt. Others cause disease, like a stomach ache.' },
      { type: 'choice', lesson: 'decay', ask: 'What does a decomposer do?', options: ['It breaks down dead things', 'It makes food from light', 'It eats only living plants'], answer: 0,
        why: 'A decomposer breaks down dead plants and animals into tiny bits. Many fungi and bacteria are decomposers.' },
      { type: 'choice', lesson: 'decay', ask: 'Which of these can fungi and bacteria break down?', options: ['A dead leaf', 'A plastic bottle', 'A glass jar'], answer: 0, cols: true,
        why: 'A dead leaf was once living, so decomposers can break it down. Plastic and glass were never living.' },
    ],
    explain: [
      { q: 'Ben says the fuzzy patches on an old slice of bread are just dust. Is he right? Tell me why.',
        points: ['No, the patches are mould.', 'Mould is a fungus: a living thing.', 'The patches grow bigger every day, and dust cannot grow.'],
        model: 'Ben is not right. The fuzzy patches are mould, which is a fungus. Mould is living, so the patches grow bigger every day. Dust is not living, so it cannot grow.' },
      { q: 'Siti put damp bread and dry bread in the same warm cupboard for a week. Only the damp bread grew mould. What does her test show? Tell me why.',
        points: ['Mould needs water to grow.', 'Only one thing was different: damp or dry.', 'Everything else was the same, so the water made the difference.'],
        model: 'It shows that mould needs water to grow. Siti changed only one thing: one slice was damp and one was dry. Everything else was the same, so the water made the difference.' },
    ],
    simulate: [
      { title: 'Mould tray', intro: 'Choose damp or dry bread, and a warm cupboard or a cool fridge. Then tap Next day and watch.',
        widget: { type: 'fng-tray' },
        prompts: ['Try damp bread in the warm cupboard. On which day does mould first appear?', 'Now try dry bread in the same cupboard. What do you see on Day 7?', 'Try damp bread in the cool fridge. Does mould grow faster or slower?'] },
      { title: 'Fair test: damp or dry', intro: 'Tray A has damp bread, and tray B has dry bread. Both go in the same place, so only one thing is different.',
        widget: { type: 'fng-tray', pair: 'wet' },
        prompts: ['Watch the week in the warm cupboard. Which tray grows mould?', 'Now put both trays in the cool fridge. What changes?', 'Why must both trays go in the same place?'] },
      { title: 'Fungi and bacteria', intro: 'Sort, choose and check.',
        screens: [
          { type: 'sort', ask: 'Fungus or bacteria?', bins: ['Fungus', 'Bacteria'],
            items: [['has a cap and a stalk', 0], ['grows as a fuzzy patch on bread', 0], ['makes bread dough rise', 0], ['turns milk into yoghurt', 1], ['splits in two to make more', 1]],
            hint: 'Think about mushrooms, mould and yeast. Which ones are fungi?',
            why: 'Mushrooms, bread mould and yeast are fungi. Bacteria turn milk into yoghurt, and they split in two to make more.' },
          { type: 'sort', ask: 'Useful or harmful?', bins: ['Useful', 'Harmful'],
            items: [['bacteria that make yoghurt', 0], ['yeast that makes bread rise', 0], ['mushrooms that break down a dead log', 0], ['bacteria on old rice that cause a stomach ache', 1], ['mould growing on your sandwich', 1]],
            hint: 'Does it help us, or spoil food and make us ill?',
            why: 'Yoghurt bacteria, yeast and decomposers are useful. Bacteria that cause a stomach ache, and mould that spoils food, are harmful.' },
          { type: 'multi', ask: 'Which of these help to keep harmful bacteria away?', options: ['Wash hands with soap before eating', 'Cover food on the table', 'Put leftovers in the fridge', 'Leave food out in a warm room'], answers: [0, 1, 2],
            hint: 'Which ones keep bacteria off food, or stop them growing?',
            why: 'Washing hands, covering food and keeping leftovers cool all help. Food left in a warm room lets bacteria grow.' },
          { type: 'choice', text: 'Mould grows well on bread in a dark cupboard.', ask: 'Does mould need light to grow?', options: ['No, it does not make food from light', 'Yes, all living things need light', 'Yes, it grows towards the light', 'No, it can grow only in the dark'], answer: 0,
            wrong: { 1: 'Plants need light to make food. Does mould make its own food?', 2: 'Plants grow towards the light. Mould is not a plant. Does it make its own food?', 3: 'Mould can grow in the light too. Why does it not need light?' },
            hint: 'Does mould make its own food, like a plant?',
            why: 'Mould does not make its own food, so it does not need light. It needs water, air, warmth and food.' },
          { type: 'choice', ask: 'Which of these is a decomposer?', options: ['Mould on an old orange', 'A hibiscus in a pot', 'A cat on a mat'], answer: 0,
            hint: 'Which one feeds on dead or rotting things?',
            why: 'Mould feeds on the old orange and breaks it down. It is a decomposer. A hibiscus makes its own food, and a cat eats its food.' },
          { type: 'choice', text: 'Dead leaves fall in a forest every day.', ask: 'Why do they not pile up as high as the trees?', options: ['Decomposers break them down', 'The wind blows them all away', 'Animals eat every single leaf'], answer: 0,
            hint: 'What happens to dead things on the forest floor?',
            why: 'Fungi and bacteria break the dead leaves down into soil, so they never pile up.' },
        ] },
    ],
  });
})();
