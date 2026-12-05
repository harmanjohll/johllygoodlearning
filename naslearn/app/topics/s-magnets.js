/* NasLearn · Science · Magnets (Primary 3, Interactions)
   What a magnet attracts (iron, steel, nickel and cobalt; not every metal),
   the two poles and where the pull is strongest, attracting through paper,
   like poles repel and unlike poles attract, a magnet that turns freely
   points north and south (a compass), comparing strength by counting paper
   clips in a fair test, and making a magnet by the stroke method.
   The electrical method of making a magnet is left out (see the report).
   Topic-local, all prefixed mag:
     mag-test   tap a thing to hold it near a magnet: it sticks or falls off
     mag-poles  two bar magnets; tap one to turn it round; they pull together
                or push apart. Marked with goal: 'attract' | 'repel'.
     mag-hang   a bar magnet on a string, seen from above; push it and watch
                it stop pointing north and south
     mag-clips  three magnets; hang paper clips in a chain until one falls
   and drawn scenes (mag-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-magnets', `
.mag{display:grid;gap:10px;justify-items:center;width:100%}
.mag-svg{display:block}
.mag-say{font:700 18px/1.4 var(--text);text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:38ch}
.mag-tip{font-size:15.5px;color:var(--ink2);text-align:center}
.mag-grid{display:grid;gap:8px;width:100%}
.mag-ob{appearance:none;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 4px 7px;min-height:46px;border-radius:12px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 15.5px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;text-align:center}
.mag-ob:active{transform:translateY(2px)}
.mag-ob .mag-ic{width:64px;height:40px;max-width:none;margin:0}
.mag-ob .mag-res{font-weight:400;font-size:14.5px;color:var(--ink3);min-height:1.25em}
.mag-ob.stuck{border-color:var(--subj);background:var(--soft)}
.mag-ob.stuck .mag-res{color:var(--subj);font-weight:700}
.mag-ob.cur{box-shadow:inset 0 0 0 1.5px var(--subj)}
.mag.lock .mag-grid,.mag.lock .mag-p-row{pointer-events:none}
.mag-mv{transition:transform .5s cubic-bezier(.3,1.35,.5,1) .15s}
.mag-mv.fall{transition:transform .45s cubic-bezier(.55,0,.9,.55) .3s}
.mag-p-row{display:flex;justify-content:center;gap:40px;width:100%;padding:10px 0 4px}
.mag-slot{width:calc(50% - 34px);max-width:150px;transition:transform .55s cubic-bezier(.3,1.5,.5,1)}
.mag-p[data-pos=near] .mag-slot:first-child{transform:translateX(19px)}
.mag-p[data-pos=near] .mag-slot:last-child{transform:translateX(-19px)}
.mag-p[data-pos=far] .mag-slot:first-child{transform:translateX(-12px)}
.mag-p[data-pos=far] .mag-slot:last-child{transform:translateX(12px)}
.mag-bar{appearance:none;display:grid;grid-template-columns:1fr 1fr;width:100%;height:54px;padding:0;margin:0;border:2px solid var(--ink2);border-radius:6px;overflow:hidden;background:var(--paper);font:700 23px/1 var(--text);color:var(--ink);touch-action:manipulation}
button.mag-bar{cursor:pointer}
button.mag-bar:disabled{cursor:default}
.mag-bar span{display:grid;place-items:center}
.mag-bar .n{background:var(--shu);color:var(--on)}
.mag-bar .s{background:var(--paper);color:var(--ink)}
.mag-bar.turn{animation:magTurn .45s cubic-bezier(.2,.8,.3,1)}
@keyframes magTurn{from{transform:rotate(-180deg)}}
.mag-p.right .mag-bar{border-color:var(--ok)}
.mag-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mag-cl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:400px}
.mag-cl>div{display:grid;gap:3px;justify-items:center}
.mag-add{width:100%;padding:0 6px;font-size:16px}
.mag-cnt{font-size:15px;color:var(--ink2);min-height:1.3em}
.mag-drop{animation:magDrop .6s cubic-bezier(.5,0,.85,.6) both;transform-box:fill-box;transform-origin:center}
@keyframes magDrop{from{transform:translateY(calc(-1 * var(--d))) rotate(-90deg)}}
.mag-tb{width:100%;border-collapse:collapse;font-size:19px}
.mag-tb th,.mag-tb td{padding:9px 8px;border-bottom:1px solid var(--line);text-align:center}
.mag-tb thead th{font-weight:700;color:var(--subj)}
.mag-tb tbody th{font-weight:700}
.mag-tb tr:last-child>*{border-bottom:0}
.mag-tb caption{font-size:16px;color:var(--ink2);padding-bottom:6px}
@media (prefers-reduced-motion:reduce){.mag-mv,.mag-mv.fall,.mag-slot{transition:none}.mag-bar.turn,.mag-drop{animation:none}}
`);

  /* ---------- drawing helpers (pic widget classes, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const TX = (size, fill) => `style="font:700 ${size || 15}px var(--text);fill:${fill || 'var(--ink)'};text-anchor:middle;dominant-baseline:central"`;
  const label = (x, y, s, size) => `<text x="${x}" y="${y}" ${TX(size)}>${s}</text>`;
  /** A bar magnet centred on (x, y), w long and h thick. N is on the left unless flip; rot turns it (−90: N at the bottom, 90: N at the top). */
  const bar = (x, y, w, h, o) => {
    o = o || {};
    const rot = o.rot || 0, fs = o.fs || Math.max(11, Math.round(h * 0.55));
    const left = o.flip ? 'S' : 'N', right = left === 'N' ? 'S' : 'N';
    const part = (x0, k) => `<rect class="${k === 'N' ? 'shu' : 'paper'}" x="${x0}" y="${-h / 2}" width="${w / 2}" height="${h}"/>`;
    const letter = (cx, k) => `<text transform="translate(${cx} 0) rotate(${-rot})" ${TX(fs, k === 'N' ? 'var(--on)' : 'var(--ink)')}>${k}</text>`;
    return `<g transform="translate(${x} ${y}) rotate(${rot})">${part(-w / 2, left)}${part(0, right)}<rect class="ink" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="2"/>${letter(-w / 4, left)}${letter(w / 4, right)}</g>`;
  };
  /* a paper clip, upright, about 13 by 28 at scale 1 */
  const CLIP = 'M-2 5V-6a2.5 2.5 0 0 1 5 0V8a4.5 4.5 0 0 1-9 0V-9a6.5 6.5 0 0 1 13 0V5';
  const clip = (x, y, r, k) => `<path class="ink" d="${CLIP}" transform="translate(${x} ${y}) rotate(${r || 0}) scale(${k || 0.8}) translate(-0.5 1.5)"/>`;
  /** A chain of n paper clips hanging from (x, top). */
  const chain = (x, top, n, k, step) => Array.from({ length: n }, (_, i) => clip(x + (i % 2 ? 1.5 : -1.5), top + 14 * k + step * i, i % 2 ? 5 : -5, k)).join('');
  const fo = (d) => `<path class="soft" d="${d}"/><path class="ink" d="${d}"/>`;

  /* things to test (each drawn round 0,0 inside 64 by 40; h is half its height) */
  const OBJ = {
    nail: { name: 'iron nail', mat: 'Iron', mag: true, metal: true, h: 7, svg: fo('M-21 -2.5h38l8 2.5-8 2.5h-38zM-26 -7h5v14h-5z') },
    clip: { name: 'steel paper clip', mat: 'Steel', mag: true, metal: true, h: 7, svg: `<path class="ink" d="${CLIP}" transform="rotate(90) scale(1.05) translate(-0.5 1.5)"/>` },
    pin: { name: 'steel pin', mat: 'Steel', mag: true, metal: true, h: 5, svg: '<path class="ink" d="M-19 0H25"/><circle class="soft" cx="-23" cy="0" r="5"/><circle class="ink" cx="-23" cy="0" r="5"/>' },
    screw: { name: 'steel screw', mat: 'Steel', mag: true, metal: true, h: 9, svg: `${fo('M-24 -9h6v18h-6zM-18 -4h34l6 4-6 4h-34z')}<path class="ink" d="M-12 -4l3 8M-5 -4l3 8M2 -4l3 8M9 -4l3 8"/>` },
    ruler: { name: 'plastic ruler', mat: 'Plastic', h: 7, svg: '<rect class="dye" x="-30" y="-7" width="60" height="14" rx="2"/><path class="ink" d="M-22 -7v5M-14 -7v3M-6 -7v5M2 -7v3M10 -7v5M18 -7v3" style="stroke-width:1.6"/>' },
    block: { name: 'wooden block', mat: 'Wood', h: 13, svg: '<rect class="kin" x="-20" y="-13" width="40" height="26" rx="2"/><path class="ink" d="M-20 -13h40v26h-40zM-14 -4q10 -5 22 0M-10 6q10 -5 22 0" />' },
    band: { name: 'rubber band', mat: 'Rubber', h: 11, svg: '<ellipse cx="0" cy="0" rx="20" ry="9" style="fill:none;stroke:var(--subj);stroke-width:4"/>' },
    marble: { name: 'glass marble', mat: 'Glass', h: 11, svg: '<circle class="soft" cx="0" cy="0" r="11"/><circle class="ink" cx="0" cy="0" r="11"/><path class="ink" d="M-6 4q4 -9 12 -4" style="stroke:var(--subj)"/><circle cx="-4" cy="-5" r="2.4" style="fill:var(--paper)"/>' },
    wire: { name: 'copper wire', mat: 'Copper', metal: true, h: 8, svg: '<path d="M-26 0c4 -12 10 -12 10 0s6 12 10 0 6 -12 10 0 6 12 10 0 6 -12 10 0" style="fill:none;stroke:var(--shu);stroke-width:3;stroke-linecap:round"/>' },
    can: { name: 'aluminium can', mat: 'Aluminium', metal: true, h: 17, svg: `${fo('M-12 -14h24v30h-24z')}<rect class="dye" x="-12" y="-5" width="24" height="10"/><ellipse class="paper" cx="0" cy="-14" rx="12" ry="3.5"/>` },
    key: { name: 'brass key', mat: 'Brass', metal: true, h: 9, svg: '<path class="kin" d="M-26 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM-10 -3h34v6h-4v5h-4v-5h-4v5h-4v-5h-18z"/><path class="ink" d="M-26 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM-10 -3h34v6h-4v5h-4v-5h-4v5h-4v-5h-18z"/><circle class="paper" cx="-20" cy="0" r="3"/>' },
  };
  const icon = (k, x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})">${OBJ[k].svg}</g>`;

  /* ---------- scenes ---------- */
  S.scene('mag-stuck', `${G}${bar(170, 46, 84, 36, { rot: -90 })}${icon('nail', 156, 122, 90, 1.3)}${icon('clip', 186, 108, 90, 1.3)}
    ${icon('ruler', 74, 150, 0, 1.45)}${icon('block', 262, 142, 0, 1.4)}`);
  S.scene('mag-ends', `${G}<path class="paper" d="M106 134h128l-8 26h-112z"/>${clip(140, 148, 90, 0.7)}${clip(172, 146, 70, 0.7)}${clip(202, 149, 100, 0.7)}
    ${bar(170, 64, 180, 34)}
    ${clip(74, 92, 15)}${clip(62, 84, 40)}${clip(88, 96, -10)}${clip(70, 40, 160)}${clip(86, 38, -168)}${clip(58, 60, 84)}
    ${clip(266, 92, -15)}${clip(278, 84, -40)}${clip(252, 96, 10)}${clip(270, 40, -160)}${clip(254, 38, 168)}${clip(282, 62, -84)}`);
  S.scene('mag-pole', `${bar(170, 66, 200, 40)}
    <path class="ink" d="M90 120V94M90 94l-6 8M90 94l6 8M250 120V94M250 94l-6 8M250 94l6 8"/>${label(90, 136, 'pole', 19)}${label(250, 136, 'pole', 19)}`);
  S.scene('mag-ns', bar(170, 86, 240, 58, { fs: 30 }));
  S.scene('mag-horse', `<path class="fill" d="M112 120V72A58 58 0 0 1 228 72V120H202V72A32 32 0 0 0 138 72V120Z"/>
    <rect class="shu" x="112" y="120" width="26" height="22"/><rect class="paper" x="202" y="120" width="26" height="22"/>
    <path class="ink" d="M112 142V72A58 58 0 0 1 228 72V142H202V72A32 32 0 0 0 138 72V142ZM112 120h26M202 120h26"/>
    <text x="125" y="131" ${TX(14, 'var(--on)')}>N</text><text x="215" y="131" ${TX(14)}>S</text>
    ${clip(118, 155, 18, 0.75)}${clip(133, 157, -12, 0.75)}${clip(207, 157, 12, 0.75)}${clip(222, 155, -18, 0.75)}`);
  S.scene('mag-abc', `${bar(170, 62, 240, 40)}
    <path class="dot" d="M62 88l-7 10h14zM116 88l-7 10h14zM170 88l-7 10h14z"/>${label(62, 116, 'A', 21)}${label(116, 116, 'B', 21)}${label(170, 116, 'C', 21)}`);
  S.scene('mag-paper', `<rect class="fill" x="30" y="76" width="50" height="84"/><rect class="fill" x="260" y="76" width="50" height="84"/>${G}
    <rect class="paper" x="22" y="70" width="296" height="6" rx="1"/>${clip(170, 61, 90, 1.25)}
    <path class="ink" d="M150 36h-36M114 36l8-5M114 36l8 5M190 36h36M226 36l-8-5M226 36l-8 5" opacity=".6"/>
    ${bar(170, 110, 68, 32, { rot: 90, fs: 17 })}
    <path class="ink" d="M150 110h-36M114 110l8-5M114 110l8 5M190 110h36M226 110l-8-5M226 110l-8 5"/>`);
  const FRIDGE = '<rect class="paper" x="100" y="8" width="140" height="152" rx="8"/><path class="ink" d="M100 58h140"/><path class="ink" d="M222 22v24M222 72v44" style="stroke-width:5"/>';
  S.scene('mag-fridge', `${G}${FRIDGE}<circle class="dye" cx="132" cy="88" r="10"/><rect class="shu" x="160" y="118" width="24" height="15" rx="3"/><circle class="kin" cx="138" cy="136" r="8"/><rect class="kin" x="150" y="24" width="20" height="14" rx="3"/>`);
  S.scene('mag-note', `${G}${FRIDGE}<g transform="rotate(-4 158 110)"><rect class="paper" x="124" y="80" width="68" height="60" rx="2"/><path class="ink" d="M134 100h46M134 112h46M134 124h30" opacity=".6"/></g><circle class="shu" cx="157" cy="84" r="9"/>`);
  S.scene('mag-crane', `${G}<path class="ink" d="M44 160V30M64 160V30M44 30h20M44 50l20 20M64 50l-20 20M44 90l20 20M64 90l-20 20M44 130l20 20M64 130l-20 20"/>
    <path class="ink" d="M54 30L252 22M64 46L252 22M240 23V62"/>
    <path class="ink" d="M226 66l14-6 14 6"/><rect class="dye" x="206" y="66" width="68" height="16" rx="5"/>
    ${fo('M136 160l14-30 30 4 18-18 36 8 22 18 24-8 14 26z')}<rect class="paper" x="186" y="134" width="18" height="26" rx="2"/><rect class="paper" x="258" y="138" width="16" height="22" rx="2"/><path class="ink" d="M152 148h28M214 140l26 10M226 124l18 4"/><rect class="fill" x="26" y="128" width="56" height="32" rx="3"/><rect class="paper" x="34" y="134" width="18" height="14" rx="2"/>`);
  S.scene('mag-compass', `<circle class="paper" cx="170" cy="86" r="82"/><circle class="ink" cx="170" cy="86" r="68"/>
    <path class="ink" d="M170 18v8M170 146v8M102 86h8M230 86h8" />${label(170, 38, 'N', 19)}${label(170, 134, 'S', 19)}${label(219, 86, 'E', 15)}${label(121, 86, 'W', 15)}
    <path class="shu" d="M170 50l12 36h-24z"/><path class="paper" d="M158 86h24l-12 36z"/><circle class="dot" cx="170" cy="86" r="3.5"/>`);
  const STAND = '<rect class="fill" x="16" y="4" width="308" height="9" rx="3"/>';
  S.scene('mag-chains', `${STAND}${bar(70, 44, 62, 44, { rot: -90 })}${bar(170, 32, 38, 22, { rot: -90 })}${bar(270, 38, 50, 32, { rot: -90 })}
    ${chain(70, 75, 3, 0.62, 15)}${chain(170, 51, 7, 0.62, 15)}${chain(270, 63, 5, 0.62, 15)}
    ${label(34, 34, 'A', 19)}${label(145, 30, 'B', 19)}${label(240, 32, 'C', 19)}`);
  S.scene('mag-unfair', `${STAND}${bar(100, 38, 50, 30, { rot: -90 })}${bar(240, 38, 50, 30, { rot: -90 })}
    ${chain(100, 63, 5, 0.55, 13)}${chain(240, 63, 3, 1, 24)}${label(100, 158, 'small clips')}${label(240, 158, 'big clips')}`);
  const BIGNAIL = fo('M74 106h176l16 6-16 6H74zM62 94h12v36H62z');
  S.scene('mag-stroke', `${BIGNAIL}${bar(96, 74, 64, 28, { rot: -90 })}
    <rect class="ink" x="222" y="42" width="28" height="64" rx="2" style="stroke-dasharray:4 5" opacity=".55"/>
    <path class="ink" d="M96 140H244M244 140l-9-5M244 140l-9 5"/>${label(170, 157, 'stroke', 15)}
    <path class="ink" d="M236 34Q166 -6 100 32" style="stroke-dasharray:5 6"/><path class="ink" d="M100 32l11 -2M100 32l8 -9"/>${label(166, 32, 'lift, go back', 14)}`);
  S.scene('mag-backforth', `${BIGNAIL}${bar(170, 74, 64, 28, { rot: -90 })}
    <path class="ink" d="M96 140H244M244 140l-9-5M244 140l-9 5M96 140l9-5M96 140l9 5"/>${label(170, 157, 'back and forth', 15)}`);
  S.scene('mag-rings', `${G}<rect class="fill" x="108" y="150" width="124" height="10" rx="3"/>
    <rect class="kin" x="163" y="20" width="14" height="130"/><path class="ink" d="M163 150V20h14v130M163 20l7-14 7 14"/>
    <rect class="dye" x="126" y="128" width="88" height="22" rx="4"/><rect class="dye" x="126" y="72" width="88" height="22" rx="4"/>
    <path class="ink" d="M146 100v22M146 100l-4 6M146 100l4 6M146 122l-4-6M146 122l4-6M194 100v22M194 100l-4 6M194 100l4 6M194 122l-4-6M194 122l4-6" opacity=".7"/>`);

  /* ---------- mag-test: tap a thing to hold it near the magnet ----------
     cfg: items [keys of OBJ] (default all), words 0 (sticks or falls off), 1 (attracts),
          2 (attracts, and names the material), all (marked: test every one), done (start tested), alt. */
  S.widget('mag-test', (host, cfg, ctx) => {
    const keys = (cfg.items || Object.keys(OBJ)).filter((k) => OBJ[k]);
    const words = cfg.words || 0;
    const res = keys.map(() => null);
    let locked = false;
    const cols = keys.length === 4 ? 2 : Math.min(3, keys.length);
    const w = el('div', 'mag mag-t');
    w.innerHTML = `<svg class="pic-svg mag-svg" viewBox="70 0 200 112" role="img" aria-label="${esc(cfg.alt || 'A magnet held above a table, with its N pole at the bottom')}"><line class="ground" x1="80" y1="106" x2="260" y2="106"/>${bar(170, 33, 58, 28, { rot: -90 })}<g class="mag-mv"></g></svg>
      <div class="mag-say" aria-live="polite">Tap a thing to hold it near the magnet.</div>
      <div class="mag-grid" role="group" aria-label="Things to test" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${keys.map((k, i) => `<button type="button" class="mag-ob" data-i="${i}" aria-label="Test the ${esc(OBJ[k].name)}"><svg class="pic-svg mag-ic" viewBox="-32 -20 64 40" aria-hidden="true">${OBJ[k].svg}</svg><span>${esc(OBJ[k].name)}</span><span class="mag-res"></span></button>`).join('')}</div>`;
    host.appendChild(w);
    const say = w.querySelector('.mag-say'), mv = w.querySelector('.mag-mv'), btns = [...w.querySelectorAll('.mag-ob')];
    const line = (o) => {
      if (words === 2) return o.mag ? `The magnet attracts the ${o.name}. ${o.mat} is magnetic.` : `The magnet does not attract the ${o.name}. ${o.mat} is ${o.metal ? 'a metal, but it is ' : ''}not magnetic.`;
      if (words === 1) return o.mag ? `The magnet attracts the ${o.name}.` : `The magnet does not attract the ${o.name}.`;
      return o.mag ? `The ${o.name} sticks to the magnet.` : `The ${o.name} falls off. The magnet does not pull it.`;
    };
    const paintBtn = (i) => {
      const b = btns[i], o = OBJ[keys[i]], r = res[i];
      b.classList.toggle('stuck', r === true);
      b.querySelector('.mag-res').textContent = r == null ? '' : r ? 'sticks' : 'falls off';
      b.setAttribute('aria-label', r == null ? `Test the ${o.name}` : `The ${o.name}: ${r ? 'it sticks' : 'it falls off'}. Tap to test it again.`);
    };
    function test(i, quick) {
      const o = OBJ[keys[i]];
      res[i] = !!o.mag;
      btns.forEach((b, k) => b.classList.toggle('cur', k === i));
      paintBtn(i);
      mv.innerHTML = o.svg;
      mv.classList.toggle('fall', !o.mag);
      const end = `translate(170px,${o.mag ? 62 + o.h : 105 - o.h}px)`;
      mv.style.transition = 'none';
      if (quick || S.reducedMotion()) mv.style.transform = end;
      else {
        mv.style.transform = 'translate(170px,82px)';
        void getComputedStyle(mv).transform;
        mv.style.transition = '';
        mv.style.transform = end;
      }
      say.textContent = line(o);
    }
    w.querySelector('.mag-grid').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]'); if (!b || locked) return;
      S.sfx('tap'); test(+b.dataset.i);
      if (S.pref('readAloud', false)) S.speak(say.textContent);
      ctx.changed();
    });
    const all = () => res.every((r) => r != null);
    const revealAll = () => { keys.forEach((k, i) => { res[i] = !!OBJ[k].mag; paintBtn(i); }); };
    if (cfg.done) revealAll();
    return {
      speak: () => say.textContent,
      ready: () => !cfg.all || all(),
      check: () => (!cfg.all || all() ? { ok: true } : { ok: false, msg: 'Test every one of them first.' }),
      retry() {},
      reveal() { revealAll(); test(keys.length - 1, true); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- mag-poles: two bar magnets; tap one to turn it round ----------
     cfg: start ['SN', 'SN'] (each magnet's poles from left to right), named (say "like poles repel"),
          goal 'attract' | 'repel' (marked: make it happen), static (a picture), still (no movement shown). */
  S.widget('mag-poles', (host, cfg, ctx) => {
    const live = !cfg.static;
    const marked = live && !ctx.figure && !ctx.free && !cfg.free && !!cfg.goal;
    const o = (cfg.start || ['SN', 'SN']).slice();
    let touched = false, locked = false;
    const w = el('div', 'mag mag-p');
    const tag = live ? 'button' : 'div';
    w.innerHTML = `<div class="mag-p-row"${live ? ' role="group" aria-label="Two bar magnets"' : ' role="img"'}>${[0, 1].map((k) => `<div class="mag-slot"><${tag}${live ? ' type="button"' : ''} class="mag-bar" data-k="${k}"></${tag}></div>`).join('')}</div>
      ${cfg.still ? '' : '<div class="mag-say" aria-live="polite"></div>'}${live ? '<div class="mag-tip">Tap a magnet to turn it round.</div>' : ''}`;
    host.appendChild(w);
    const row = w.querySelector('.mag-p-row'), say = w.querySelector('.mag-say'), bars = [...w.querySelectorAll('.mag-bar')];
    const side = ['left', 'right'];
    const pulls = () => o[0][1] !== o[1][0];
    const line = () => {
      const a = o[0][1], b = o[1][0];
      if (cfg.still) return `${a} faces ${b}.`;
      if (cfg.named) return pulls() ? `${a} faces ${b}. Unlike poles attract, so the magnets pull together.` : `${a} faces ${b}. Like poles repel, so the magnets push apart.`;
      return pulls() ? `${a} faces ${b}. The magnets pull together.` : `${a} faces ${b}. The magnets push apart.`;
    };
    function paint(turned) {
      bars.forEach((b, k) => {
        b.innerHTML = o[k].split('').map((p) => `<span class="${p === 'N' ? 'n' : 's'}">${p}</span>`).join('');
        if (live) b.setAttribute('aria-label', `The ${side[k]} magnet: ${o[k][0]} on the left, ${o[k][1]} on the right. Tap to turn it round.`);
      });
      if (!live) row.setAttribute('aria-label', `Two bar magnets. ${o[0][1]} faces ${o[1][0]}.`);
      w.dataset.pos = cfg.still ? 'mid' : pulls() ? 'near' : 'far';
      if (say) say.textContent = line();
      if (turned != null && !S.reducedMotion()) { const b = bars[turned]; b.classList.remove('turn'); void b.offsetWidth; b.classList.add('turn'); }
    }
    if (live) {
      row.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-k]'); if (!b || locked) return;
        const k = +b.dataset.k;
        o[k] = o[k][1] + o[k][0]; touched = true;
        w.classList.remove('right');
        S.sfx('tap'); paint(k);
        if (say && S.pref('readAloud', false)) S.speak(say.textContent);
        ctx.changed();
      });
    }
    paint();
    return {
      speak: () => (say ? say.textContent : line()),
      ready: () => !marked || touched,
      check() {
        if (!marked) return { ok: true };
        const want = cfg.goal === 'attract';
        if (pulls() === want) { w.classList.add('right'); return { ok: true }; }
        const a = o[0][1], b = o[1][0];
        return { ok: false, msg: `${a} faces ${b}, so the magnets ${want ? 'push apart' : 'pull together'}. Try turning one magnet round.` };
      },
      retry() { w.classList.remove('right'); },
      reveal() { if (marked && pulls() !== (cfg.goal === 'attract')) o[1] = o[1][1] + o[1][0]; touched = true; paint(); if (marked) w.classList.add('right'); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); if (live) bars.forEach((b) => { b.disabled = locked; }); },
      destroy() {},
    };
  });

  /* ---------- mag-hang: a bar magnet on a string, seen from above ----------
     cfg: start (the angle it is held at first, in degrees), alt. A picture to explore; it does not mark. */
  S.widget('mag-hang', (host, cfg) => {
    let ang = cfg.start != null ? cfg.start : 64, raf = 0, pushes = 0;
    const w = el('div', 'mag mag-h');
    w.innerHTML = `<svg class="pic-svg mag-svg" viewBox="0 0 340 196" role="img" aria-label="${esc(cfg.alt || 'A bar magnet hanging from a string, seen from above. North is at the top.')}">
        <circle class="ink" cx="170" cy="98" r="76" style="stroke-dasharray:3 7" opacity=".7"/>${label(170, 11, 'north', 16)}${label(170, 186, 'south', 16)}
        <g class="mag-rot">${bar(0, 0, 124, 26, { rot: 90 })}</g><circle class="paper" cx="170" cy="98" r="5"/></svg>
      <div class="mag-say" aria-live="polite">The magnet is held still, pointing this way. Tap “Push it” to let it go.</div>
      <div class="mag-acts"><button type="button" class="btn mag-push">Push it</button></div>`;
    host.appendChild(w);
    const rot = w.querySelector('.mag-rot'), say = w.querySelector('.mag-say');
    const draw = () => rot.setAttribute('transform', `translate(170 98) rotate(${ang.toFixed(1)})`);
    const settle = () => {
      say.textContent = pushes > 1 ? 'It stops again. The N pole points north, and the S pole points south.' : 'It slows down and stops. The N pole points north, and the S pole points south.';
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    };
    w.querySelector('.mag-push').addEventListener('click', () => {
      cancelAnimationFrame(raf);
      const from = ang, to = Math.ceil((from + [330, 560, 450, 620][pushes % 4]) / 360) * 360;
      pushes++; S.sfx('tap');
      if (S.reducedMotion()) { ang = to; draw(); settle(); return; }
      say.textContent = 'It turns round and round, then slows down.';
      const t0 = performance.now(), dur = 2600;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        ang = from + (to - from) * (1 - Math.pow(1 - p, 3)) + 18 * Math.sin(p * Math.PI * 5) * Math.pow(1 - p, 2) * p;
        if (p < 1) { draw(); raf = requestAnimationFrame(step); } else { ang = to; draw(); settle(); }
      };
      raf = requestAnimationFrame(step);
    });
    draw();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }), destroy() { cancelAnimationFrame(raf); } };
  });

  /* ---------- mag-clips: hang paper clips in a chain until one falls off ----------
     cfg: magnets [{ id, x, len, th, cap }] (default A big holds 3, B small holds 7, C middle sized holds 5).
     A picture to explore; it does not mark. */
  const MAGS = [{ id: 'A', x: 62, len: 64, th: 46, cap: 3 }, { id: 'B', x: 170, len: 38, th: 22, cap: 7 }, { id: 'C', x: 278, len: 52, th: 32, cap: 5 }];
  const ord = (n) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
  S.widget('mag-clips', (host, cfg) => {
    const mags = cfg.magnets || MAGS;
    const n = mags.map(() => 0), fell = mags.map(() => 0);
    let drop = -1;
    const K = 0.75, STEP = 17, TOP = 13, GROUND = 188;
    const w = el('div', 'mag mag-c');
    w.innerHTML = `<svg class="pic-svg mag-svg" viewBox="0 0 340 196" role="img" aria-label="${esc(cfg.alt || `Three magnets hanging from a stand: ${mags.map((m) => m.id).join(', ')}`)}"><line class="ground" x1="10" y1="${GROUND + 2}" x2="330" y2="${GROUND + 2}"/>${STAND}
        ${mags.map((m) => `${bar(m.x, TOP + m.len / 2, m.len, m.th, { rot: -90 })}${label(m.x - m.th / 2 - 13, TOP + 18, m.id, 19)}<g data-ch="${m.id}"></g>`).join('')}</svg>
      <div class="mag-say" aria-live="polite">Tap “Add a clip” to hang paper clips on a magnet, one at a time.</div>
      <div class="mag-cl">${mags.map((m, i) => `<div><button type="button" class="btn mag-add" data-m="${i}" aria-label="Hang a paper clip on magnet ${m.id}">Add a clip</button><span class="mag-cnt"></span></div>`).join('')}</div>
      <div class="mag-acts"><button type="button" class="btn quiet small" data-clear hidden>Take them all off</button></div>`;
    host.appendChild(w);
    const say = w.querySelector('.mag-say'), clr = w.querySelector('[data-clear]');
    const chs = mags.map((m) => w.querySelector(`[data-ch="${m.id}"]`)), cnts = [...w.querySelectorAll('.mag-cnt')];
    function paint() {
      mags.forEach((m, i) => {
        const top = TOP + m.len;
        let s = chain(m.x, top, n[i], K, STEP);
        for (let f = 0; f < Math.min(fell[i], 2); f++) {
          const c = clip(m.x - 6 + f * 14, GROUND - 5, 90 + f * 8, K);
          const d = GROUND - 5 - (top + 14 * K + STEP * n[i]);
          s += f === Math.min(fell[i], 2) - 1 && drop === i && !S.reducedMotion() ? `<g class="mag-drop" style="--d:${d.toFixed(0)}px">${c}</g>` : c;
        }
        chs[i].innerHTML = s;
        cnts[i].textContent = n[i] ? `${m.id}: ${n[i]} clip${n[i] > 1 ? 's' : ''}` : `${m.id}: none yet`;
      });
      clr.hidden = !n.some(Boolean);
      drop = -1;
    }
    w.addEventListener('click', (ev) => {
      const add = ev.target.closest('[data-m]'), c = ev.target.closest('[data-clear]');
      if (add) {
        const i = +add.dataset.m, m = mags[i];
        if (n[i] < m.cap) { n[i]++; say.textContent = `Magnet ${m.id} holds ${n[i]} paper clip${n[i] > 1 ? 's' : ''} in a chain.`; }
        else { fell[i]++; drop = i; say.textContent = `The ${ord(m.cap + 1)} paper clip falls off. Magnet ${m.id} can hold ${m.cap} paper clips.`; }
      } else if (c) { n.fill(0); fell.fill(0); say.textContent = 'You took all the paper clips off.'; }
      else return;
      S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  /* ---------- small figures ---------- */
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const poles = (start, more) => Object.assign({ type: 'mag-poles', static: true, start }, more || {});
  const RESULTS = `<div class="figbox"><table class="mag-tb"><caption>Siti’s results</caption><thead><tr><th>Magnet</th><th>Paper clips held</th></tr></thead><tbody>
    <tr><th>P</th><td>4</td></tr><tr><th>Q</th><td>9</td></tr><tr><th>R</th><td>6</td></tr></tbody></table></div>`;
  const PPN = ['Pull together', 'Push apart', 'Nothing happens'];

  window.Studio.topic({
    id: 's-magnets', subject: 'science', title: 'Magnets',
    unit: 'Interactions',
    blurb: 'Test what a magnet attracts, find its poles, and watch magnets push and pull. Then compare how strong magnets are, and make a magnet of your own.',
    badge: { name: 'Magnet tester', glyph: 'fix' },
    lessons: [
      {
        id: 'attract', title: 'What a magnet attracts', mins: 5,
        goal: 'Test things with a magnet, and tell which materials it attracts.',
        screens: [
          { type: 'multi', fig: { type: 'mag-test', items: ['nail', 'ruler', 'clip', 'block'] },
            text: 'Tap each thing to hold it near the magnet. Watch closely.',
            ask: 'Which things stuck to the magnet?', options: ['Iron nail', 'Plastic ruler', 'Steel paper clip', 'Wooden block'], answers: [0, 2], cols: true,
            hint: 'Tap all four things, one at a time. Which ones stayed on the magnet?',
            why: 'The iron nail and the steel paper clip stuck to the magnet. The plastic ruler and the wooden block fell off.' },
          { type: 'say', title: 'Attract',
            text: `The magnet pulls the nail and the paper clip towards it. We say the magnet ${term('attracts')} them. To attract means to pull towards.`,
            fig: pic('mag-stuck', 'A magnet with an iron nail and a steel paper clip stuck to it. A plastic ruler and a wooden block lie on the table.') },
          { type: 'choice', fig: pic('mag-stuck', 'A magnet with an iron nail and a steel paper clip stuck to it. A plastic ruler and a wooden block lie on the table.'),
            text: 'The nail is made of iron. The paper clip is made of steel.',
            ask: 'Why did the magnet attract them?', options: ['They are small and light', 'They are made of iron and steel', 'They are shiny'], answer: 1,
            wrong: { 0: 'The plastic ruler is light too, and it fell off. Think about what each thing is made of.', 2: 'Being shiny does not decide it. Think about what each thing is made of.' },
            hint: 'Think about what each thing is made of.',
            why: 'A magnet attracts things made of iron or steel. Being small or light does not matter.' },
          { type: 'choice', fig: { type: 'mag-test', items: ['band', 'pin', 'marble'], words: 1 },
            text: `A material that a magnet attracts is ${term('magnetic')}. Iron, steel, nickel and cobalt are magnetic. Test these three things.`,
            ask: 'Which one is made of a magnetic material?', options: ['The rubber band', 'The glass marble', 'The steel pin'], answer: 2,
            wrong: { 0: 'Test the rubber band. Does the magnet attract it?', 1: 'Test the glass marble. Does the magnet attract it?' },
            hint: 'Test all three. Which one does the magnet attract?',
            why: 'The magnet attracts the steel pin. Steel is magnetic. Rubber and glass are not magnetic.' },
          { type: 'multi', fig: { type: 'mag-test', items: ['key', 'can', 'screw', 'wire'], words: 2 },
            text: 'Every one of these is made of a metal. Test them all.',
            ask: 'Which ones does the magnet attract?', options: ['Brass key', 'Aluminium can', 'Steel screw', 'Copper wire'], answers: [2], cols: true,
            hint: 'Test all four. Did every metal stick?',
            why: 'Only the steel screw stuck. Brass, aluminium and copper are metals, but they are not magnetic.' },
          { type: 'choice', text: 'Ali says, “A magnet attracts every metal.”',
            ask: 'Is Ali right?', options: ['No, it attracts only some metals, like iron and steel', 'Yes, every metal is magnetic', 'No, a magnet attracts no metals at all'], answer: 0,
            wrong: { 1: 'Think back to your test. Did the brass key and the copper wire stick?', 2: 'Think back to your test. Did the steel screw stick?' },
            hint: 'Think back to the metals you tested.',
            why: 'A magnet attracts iron, steel, nickel and cobalt. Many metals, like copper, aluminium and brass, are not magnetic.' },
          { type: 'sort', ask: 'Will a magnet attract it?', bins: ['Yes', 'No'],
            items: [['an iron pot', 0], ['a glass jar', 1], ['a steel pin', 0], ['copper wire', 1], ['aluminium foil', 1], ['an iron gate', 0]],
            hint: 'Ask what it is made of. Is that material magnetic?',
            why: 'The iron pot, the steel pin and the iron gate are magnetic. Glass, copper and aluminium are not magnetic.' },
          { type: 'choice', fig: pic('mag-fridge', 'A fridge with some fridge magnets stuck on its door'),
            text: 'Mei’s fridge magnets stick to the fridge door.',
            ask: 'What could the door be made of, under the paint?', options: ['Aluminium', 'Steel', 'Plastic'], answer: 1, cols: true, big: true,
            wrong: { 0: 'Aluminium is a metal. But is it magnetic?', 2: 'Does a magnet attract plastic?' },
            hint: 'The magnets stick to the door. Which material is magnetic?',
            why: 'The magnets stick, so the door must be made of a magnetic material. Fridge doors are made of steel.' },
          { type: 'choice', fig: pic('mag-crane', 'A crane with a giant magnet hanging over a pile of old metal'),
            text: 'At a scrapyard, a crane lifts old metal with a giant magnet. Some pieces are steel. Some are aluminium.',
            ask: 'What will the crane’s magnet pick up?', options: ['Every piece of metal', 'Only the aluminium pieces', 'Only the steel pieces'], answer: 2,
            wrong: { 0: 'Is every metal magnetic? Think about aluminium.', 1: 'Is aluminium magnetic?' },
            hint: 'Which of the two metals is magnetic?',
            why: 'The magnet picks up only the steel. The aluminium stays behind, so the crane sorts the metals.' },
        ],
        takeaways: ['A magnet attracts things made of iron, steel, nickel and cobalt.', 'These are magnetic materials. Plastic, wood, glass and rubber are not magnetic.', 'A magnet does not attract every metal. Copper, aluminium and brass are not magnetic.'],
        say: { prompt: 'In your own words: which things does a magnet attract?', ref: 'A magnet attracts things made of magnetic materials: iron, steel, nickel and cobalt. It does not attract every metal. Copper, aluminium and brass are not magnetic.' },
      },
      {
        id: 'poles', title: 'Poles', mins: 5,
        goal: 'Find the poles of a magnet, where its pull is strongest.',
        screens: [
          { type: 'choice', fig: pic('mag-ends', 'A bar magnet lifted out of a box of paper clips. Bunches of paper clips hang from both ends. None hang from the middle.'),
            text: 'Ravi dipped a bar magnet into a box of paper clips, then lifted it out.',
            ask: 'Where did most of the paper clips stick?', options: ['In the middle', 'At the two ends', 'All along it, the same'], answer: 1,
            wrong: { 0: 'Look at the middle of the magnet. How many paper clips are there?', 2: 'Compare the ends with the middle. Are they the same?' },
            hint: 'Compare the ends with the middle.',
            why: 'Most paper clips stuck to the two ends. Hardly any stuck to the middle.' },
          { type: 'say', title: 'Poles',
            text: `The two ends of a magnet are its ${term('poles')}. The pull of a magnet is strongest at its poles.`,
            fig: pic('mag-pole', 'A bar magnet. Each end is labelled pole.') },
          { type: 'choice', fig: pic('mag-ns', 'A bar magnet with N on one end and S on the other'),
            text: `Every magnet has two poles: a ${term('north pole')} and a ${term('south pole')}. They are often marked N and S.`,
            ask: 'What does the S on this magnet stand for?', options: ['Strong', 'Steel', 'South pole'], answer: 2, cols: true,
            wrong: { 0: 'Both poles of a magnet are strong. The letters name the two poles.', 1: 'The magnet may be made of steel, but the letters name the two poles.' },
            hint: 'The letters name the two poles. N is for north.',
            why: 'S stands for the south pole, and N stands for the north pole.' },
          { type: 'choice', fig: pic('mag-horse', 'A horseshoe magnet with paper clips hanging from its two tips'),
            text: 'This is a horseshoe magnet. Some paper clips are stuck to it.',
            ask: 'Where are its poles?', options: ['At the curved part', 'At the two tips', 'It has no poles'], answer: 1,
            wrong: { 0: 'Look at where the paper clips are. Are they on the curved part?', 2: 'Every magnet has two poles. Look at where the paper clips are.' },
            hint: 'Where did the paper clips stick?',
            why: 'The paper clips stick at the two tips. The pull is strongest there, so the poles are at the tips.' },
          { type: 'choice', fig: pic('mag-abc', 'A bar magnet with three spots marked. A is at one end, B is part of the way along, and C is in the middle.'),
            text: 'Ravi holds a paper clip near each spot on the magnet.',
            ask: 'At which spot is the pull strongest?', options: ['A', 'B', 'C'], answer: 0, cols: true, big: true, keep: true,
            wrong: { 1: 'B is nearer the middle than A is. Where is the pull strongest?', 2: 'C is the middle of the magnet. Did many paper clips stick to the middle?' },
            hint: 'Where are the poles of a bar magnet?',
            why: 'A is at a pole, at the end. The pull is strongest at the poles, and weakest in the middle.' },
          { type: 'fill', ask: 'Which word fits?', template: 'A magnet’s pull is strongest at its {0}.', bank: ['poles', 'middle', 'sides'], answers: ['poles'],
            wrong: { middle: 'Think about Ravi’s paper clips. Did most of them stick in the middle?', sides: 'The long sides held hardly any paper clips. Where did most of them stick?' },
            hint: 'Where did most of the paper clips stick?',
            why: 'The pull is strongest at the poles. On a bar magnet, the poles are at the ends.' },
          { type: 'choice', fig: pic('mag-paper', 'A paper clip lies on a sheet of paper. A magnet under the paper moves from side to side, and the paper clip moves with it.'),
            text: 'Mei puts a paper clip on a sheet of paper. She moves a magnet under the paper. The paper clip moves too.',
            ask: 'What does this show?', options: ['Paper is magnetic', 'The paper clip moves by itself', 'A magnet can attract through paper'], answer: 2,
            wrong: { 0: 'Would a magnet pick up a sheet of paper on its own? Think about what is being pulled.', 1: 'The paper clip only moves when the magnet moves. What is pulling it?' },
            hint: 'What is the magnet pulling, and what is in between?',
            why: 'The magnet attracts the steel paper clip right through the paper. A magnet can attract through some materials, such as paper.' },
          { type: 'choice', fig: pic('mag-note', 'A magnet holds a paper note on a fridge door'),
            text: 'A magnet holds a paper note on the fridge door.',
            ask: 'What holds the note up?', options: ['The magnet attracts the paper', 'The magnet attracts the steel door, through the paper', 'The note is sticky'], answer: 1,
            wrong: { 0: 'Paper is not magnetic. What is behind the paper?', 2: 'The note is just plain paper. What is behind it?' },
            hint: 'What is behind the paper? Is it magnetic?',
            why: 'The magnet attracts the steel door through the paper. The note is caught in between.' },
          { type: 'choice', text: 'Ben spilt a box of steel pins on the floor. He wants to pick them up with a bar magnet.',
            ask: 'Which part of the magnet should he hold near the pins?', options: ['One of its poles', 'The middle', 'Any part, they are all the same'], answer: 0,
            wrong: { 1: 'Is the pull strong in the middle? Think about Ravi’s paper clips.', 2: 'Is the pull the same all along a magnet?' },
            hint: 'Where is the pull of a magnet strongest?',
            why: 'The pull is strongest at the poles, so a pole will pick up the most pins.' },
        ],
        takeaways: ['The two ends of a magnet are its poles: a north pole and a south pole.', 'The pull of a magnet is strongest at its poles.', 'A magnet can attract through some materials, such as paper.'],
        say: { prompt: 'In your own words: what are the poles of a magnet?', ref: 'The poles are the two ends of a magnet, the north pole and the south pole. The pull of a magnet is strongest at its poles.' },
      },
      {
        id: 'push', title: 'Pushing and pulling', mins: 6,
        goal: 'Tell when two magnets attract or repel, and how a magnet points north.',
        screens: [
          { type: 'choice', fig: { type: 'mag-poles', start: ['SN', 'SN'] },
            text: 'Here are two bar magnets. Tap a magnet to turn it round. Watch what happens.',
            ask: 'What happens when N faces N?', options: ['They pull together', 'They push apart', 'Nothing happens'], answer: 1,
            wrong: { 0: 'Turn one magnet so that N faces N. Watch which way they move.', 2: 'Turn one magnet so that N faces N. Watch closely: do they move?' },
            hint: 'Tap the magnet on the right. Which poles face each other now?',
            why: 'When N faces N, the magnets push apart.' },
          { type: 'say', title: 'Push and pull',
            text: `Magnets can push or pull. Poles that are the same, like N and N, are ${term('like poles')}. Like poles ${term('repel')}: they push apart.`,
            fig: poles(['SN', 'NS']) },
          { type: 'widget', text: `Poles that are different, like N and S, are ${term('unlike poles')}. Unlike poles attract: they pull together.`,
            ask: 'Turn a magnet so the two magnets attract.',
            widget: { type: 'mag-poles', start: ['SN', 'NS'], goal: 'attract', named: true },
            hint: 'Which pole would pull an N pole towards it?',
            why: 'Now unlike poles, N and S, face each other. Unlike poles attract, so the magnets pull together.' },
          { type: 'choice', fig: poles(['NS', 'SN'], { still: true }),
            text: 'Now S faces S.',
            ask: 'What will the magnets do?', options: ['They attract', 'Nothing happens', 'They repel'], answer: 2,
            wrong: { 0: 'S and S are the same. What do like poles do?', 1: 'Two magnets this close push or pull. Are S and S like poles or unlike poles?' },
            hint: 'Are S and S like poles or unlike poles?',
            why: 'S and S are like poles. Like poles repel, so the magnets push apart.' },
          { type: 'widget', ask: 'Turn a magnet so the two magnets repel.',
            widget: { type: 'mag-poles', start: ['SN', 'SN'], goal: 'repel', named: true },
            hint: 'Which poles push each other away?',
            why: 'Now like poles face each other. Like poles repel, so the magnets push apart.' },
          { type: 'sort', ask: 'Attract or repel?', bins: ['Attract', 'Repel'],
            items: [['N faces S', 0], ['S faces S', 1], ['N faces N', 1], ['S faces N', 0]],
            hint: 'Are the two poles the same, or different?',
            why: 'Unlike poles, N and S, attract. Like poles, N and N or S and S, repel.' },
          { type: 'choice', fig: { type: 'mag-hang' },
            text: ['Siti hangs a bar magnet from a string, so it can turn freely. This is how it looks from above.', 'Tap “Push it” and watch where it stops.'],
            ask: 'Where does the N pole point when it stops?', options: ['A different way each time', 'North, every time', 'South, every time'], answer: 1,
            wrong: { 0: 'Push it a few more times. Does it really stop a different way?', 2: 'Find the N end of the magnet. Which word does it point to?' },
            hint: 'Push it three times. Look at the N end each time it stops.',
            why: 'Every time, the magnet stops with its N pole pointing north and its S pole pointing south.' },
          { type: 'choice', fig: pic('mag-compass', 'A compass. Its needle points to N.'),
            text: `A ${term('compass')} has a small magnet inside, called the needle. The needle can turn freely.`,
            ask: 'How does a compass help you find your way?', options: ['Its needle points the way you are walking', 'Its needle spins all the time', 'Its needle stops and points north and south'], answer: 2,
            wrong: { 0: 'Think about Siti’s magnet. Did it follow her, or stop and point one way?', 1: 'Think about Siti’s magnet. Did it keep spinning?' },
            hint: 'The needle is a magnet that turns freely, like Siti’s magnet.',
            why: 'The needle is a magnet that turns freely, so it stops and points north and south. Then you know which way is north.' },
          { type: 'choice', text: 'Ravi’s bar magnet has lost its N and S labels.',
            ask: 'How can he find its north pole?', options: ['Hang it so it turns freely, and see which end points north', 'Find the end that attracts a paper clip', 'Find the heavier end'], answer: 0,
            wrong: { 1: 'Both poles attract paper clips. Would that tell N from S?', 2: 'Both ends weigh the same. Think about Siti’s magnet.' },
            hint: 'Think about Siti’s magnet on a string.',
            why: 'A magnet that turns freely stops with its north pole pointing north. That end is the north pole.' },
        ],
        takeaways: ['Like poles, such as N and N, repel: they push apart.', 'Unlike poles, N and S, attract: they pull together.', 'A magnet that turns freely stops and points north and south. A compass works this way.'],
        say: { prompt: 'In your own words: what happens when two poles face each other?', ref: 'Like poles, such as N and N or S and S, repel and push apart. Unlike poles, N and S, attract and pull together.' },
      },
      {
        id: 'strength', title: 'Strength and making magnets', mins: 6,
        goal: 'Compare how strong magnets are with a fair test, and make a magnet.',
        screens: [
          { type: 'choice', fig: { type: 'mag-clips' },
            text: 'Tap “Add a clip” to hang paper clips in a chain, one at a time. Try all three magnets.',
            ask: 'Which magnet is the strongest?', options: ['Magnet A, the biggest one', 'They are all equally strong', 'Magnet B'], answer: 2,
            wrong: { 0: 'Magnet A is the biggest. But how many paper clips could it hold?', 1: 'Count the paper clips each magnet held. Were they the same?' },
            hint: 'Keep adding clips to each magnet until one falls off. Which magnet held the most?',
            why: 'Magnet B held 7 paper clips, the most. It is the strongest, even though it is the smallest.' },
          { type: 'say', title: 'Testing strength',
            text: 'To compare magnets, count the paper clips each one holds in a chain. More clips means a stronger magnet. Bigger is not always stronger.',
            fig: pic('mag-chains', 'Three magnets hanging from a stand. Big magnet A holds 3 paper clips, small magnet B holds 7, and magnet C holds 5.') },
          { type: 'choice', fig: pic('mag-unfair', 'Two magnets. One holds a chain of small paper clips. The other holds a chain of big paper clips.'),
            text: `A ${term('fair test')} changes only one thing. Ali hangs small paper clips on one magnet, and big ones on the other.`,
            ask: 'Is this a fair test?', options: ['Yes, because he counts the clips', 'No, the paper clips should all be the same', 'Yes, because he uses two magnets'], answer: 1,
            wrong: { 0: 'Counting is right. But big clips are heavier. Could that change the count?', 2: 'Using two magnets is right. But is anything else different?' },
            hint: 'Look at the paper clips on each magnet. Are they the same?',
            why: 'Big clips are heavier, so a magnet may hold fewer of them. To be fair, Ali must use the same kind of paper clip.' },
          { type: 'order', fig: RESULTS, text: 'Siti did a fair test with the same paper clips.',
            ask: 'Put the magnets in order, from the strongest to the weakest.', items: ['Magnet Q', 'Magnet R', 'Magnet P'],
            hint: 'The strongest magnet held the most paper clips.',
            why: 'Q held 9 paper clips, R held 6 and P held 4. The more clips it holds, the stronger the magnet.' },
          { type: 'say', title: 'Making a magnet',
            text: `To make a magnet, stroke a steel nail with one pole of a magnet, many times, always the same way. This is the ${term('stroke method')}.`,
            fig: pic('mag-stroke', 'A magnet strokes a steel nail from one end to the other. Then it is lifted up and taken back to the start.') },
          { type: 'order', ask: 'Put the steps of the stroke method in order.',
            items: ['Put one pole of the magnet at one end of the nail', 'Slide the magnet along to the other end', 'Lift the magnet up, away from the nail', 'Bring it back to the start, and do it again'],
            hint: 'Where does the magnet start, and which way does it go?',
            why: 'Slide from one end to the other, lift the magnet away, then start again at the same end. Do it many times.' },
          { type: 'choice', fig: pic('mag-backforth', 'A magnet is rubbed back and forth along a steel nail'),
            text: 'Mei rubs a magnet back and forth along her steel nail. Then she tests the nail. It picks up no paper clips.',
            ask: 'What should she change?', options: ['Rub faster', 'Stroke in one direction only', 'Use a bigger nail'], answer: 1,
            wrong: { 0: 'Going faster does not fix it. Look at the arrow: which way is she rubbing?', 2: 'A bigger nail does not fix it. Look at the arrow: which way is she rubbing?' },
            hint: 'Look at the arrow. Which way does the magnet go?',
            why: 'For the stroke method, stroke in one direction only, and lift the magnet away each time.' },
          { type: 'choice', text: 'Ben wants to make a magnet using the stroke method.',
            ask: 'Which one could he make into a magnet?', options: ['A copper rod', 'A wooden stick', 'A steel nail'], answer: 2,
            wrong: { 0: 'Copper is a metal. But is it magnetic?', 1: 'Is wood a magnetic material?' },
            hint: 'Which one is made of a magnetic material?',
            why: 'You can make a magnet from a magnetic material, such as steel or iron. Copper and wood cannot become magnets.' },
          { type: 'choice', text: 'Ben has stroked his steel nail 30 times.',
            ask: 'How can he check that it is now a magnet?', options: ['Hold it near some paper clips', 'Check if it looks shiny', 'Hold it near some plastic beads'], answer: 0,
            wrong: { 1: 'A magnet does not look different. What can a magnet do?', 2: 'Would any magnet attract plastic beads?' },
            hint: 'What does a magnet do to steel paper clips?',
            why: 'A magnet attracts steel paper clips. If the nail picks some up, it has become a magnet.' },
        ],
        takeaways: ['To compare magnets, count the paper clips each one holds in a chain.', 'A fair test changes only one thing. Use the same kind of paper clips.', 'Make a magnet by stroking a steel nail with one pole of a magnet, in one direction only.'],
        say: { prompt: 'In your own words: how can you find out which magnet is the strongest?', ref: 'Hang paper clips in a chain on each magnet and count them. The one that holds the most is the strongest. Keep it fair: use the same kind of paper clips.' },
      },
    ],
    keyIdeas: [
      { id: 'attract', text: 'A magnet <b>attracts</b> things made of iron, steel, nickel and cobalt, even through paper. These are <b>magnetic</b> materials.', say: 'Which materials does a magnet attract?' },
      { id: 'metals', text: 'A magnet does <b>not</b> attract every metal. Copper, aluminium and brass are not magnetic. Nor are plastic, wood, glass and rubber.', say: 'Does a magnet attract every metal? Give an example.' },
      { id: 'poles', text: 'Every magnet has two <b>poles</b>, a north pole and a south pole. Its pull is strongest at the poles.', say: 'Where is the pull of a magnet strongest?',
        fig: pic('mag-ends', 'A bar magnet with bunches of paper clips at both ends') },
      { id: 'like', text: '<b>Like poles repel</b> and <b>unlike poles attract</b>. N and N push apart; N and S pull together.', say: 'What happens when two north poles face each other?' },
      { id: 'compass', text: 'A magnet that turns freely stops and points <b>north and south</b>. A <b>compass</b> needle is a magnet that does this.', say: 'What does a magnet that turns freely do?' },
      { id: 'strength', text: 'To compare magnets, count the <b>paper clips</b> each holds in a chain, and keep it a <b>fair test</b>. A bigger magnet is not always stronger.', say: 'How can you find out which magnet is the strongest?' },
      { id: 'make', text: 'Make a magnet by <b>stroking</b> a steel nail with one pole of a magnet, many times, in <b>one direction</b>.', say: 'How do you make a magnet by the stroke method?' },
    ],
    glossary: [
      { term: 'magnetic', def: 'Attracted by a magnet. Iron, steel, nickel and cobalt are magnetic. Copper and plastic are not magnetic.' },
      { term: 'attract', def: 'To pull towards. A magnet attracts a steel paper clip.' },
      { term: 'repel', def: 'To push away. Two north poles repel each other.' },
      { term: 'pole', def: 'One of the two ends of a magnet, where its pull is strongest. Every magnet has a north pole and a south pole.' },
      { term: 'compass', def: 'A tool with a small magnet inside, called the needle. The needle turns freely, then stops and points north and south.' },
      { term: 'fair test', def: 'A test where you change only one thing, and keep everything else the same.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'attract', text: 'In a toy fishing game, each fish has a clip on its mouth. The fishing rod has a magnet at the end.',
        ask: 'What must the clips be made of?', options: ['Plastic', 'Steel', 'Copper'], answer: 1, cols: true, big: true,
        why: 'The magnet must attract the clips, so they must be magnetic. Steel is magnetic; plastic and copper are not.' },
      { type: 'sort', lesson: 'attract', ask: 'Magnetic or not magnetic?', bins: ['Magnetic', 'Not magnetic'],
        items: [['iron', 0], ['plastic', 1], ['steel', 0], ['brass', 1], ['nickel', 0], ['glass', 1]],
        why: 'Iron, steel and nickel are magnetic. Plastic, brass and glass are not.' },
      { type: 'choice', lesson: 'poles', ask: 'Where is the pull of a bar magnet strongest?', options: ['In its middle', 'The same all along it', 'At its poles'], answer: 2,
        why: 'The pull of a magnet is strongest at its poles, at the two ends.' },
      { type: 'choice', lesson: 'poles', fig: pic('mag-note', 'A magnet holds a paper note on a fridge door'),
        ask: 'Why does the magnet hold the paper note on the fridge?', options: ['It attracts the steel door through the paper', 'It attracts the paper', 'The paper is magnetic'], answer: 0,
        why: 'Paper is not magnetic. The magnet attracts the steel door through the paper.' },
      { type: 'choice', lesson: 'push', fig: poles(['SN', 'NS'], { still: true }),
        ask: 'N faces N. What will the magnets do?', options: ['Attract', 'Repel', 'Nothing'], answer: 1, cols: true,
        why: 'N and N are like poles. Like poles repel, so the magnets push apart.' },
      { type: 'choice', lesson: 'push', fig: pic('mag-rings', 'Two ring magnets on a pencil. The top one floats above the bottom one.'),
        text: 'Two ring magnets are on a pencil. The top one floats in the air.',
        ask: 'Why does it float?', options: ['Unlike poles face each other, so they attract', 'The top magnet is very light', 'Like poles face each other, so they repel'], answer: 2,
        why: 'Like poles face each other, so the magnets repel. The push holds the top magnet up.' },
      { type: 'choice', lesson: 'strength', fig: pic('mag-chains', 'Three magnets hanging from a stand. Big magnet A holds 3 paper clips, small magnet B holds 7, and magnet C holds 5.'),
        ask: 'Which magnet is the strongest?', options: ['Magnet A', 'Magnet B', 'Magnet C'], answer: 1, cols: true, keep: true,
        why: 'Magnet B holds 7 paper clips, the most. A bigger magnet is not always stronger.' },
      { type: 'choice', lesson: 'strength', ask: 'Mei makes a magnet by the stroke method. What must she do?',
        options: ['Rub a copper nail back and forth', 'Stroke a steel nail in one direction only', 'Stroke a steel nail back and forth'], answer: 1,
        why: 'Stroke a nail made of a magnetic material, like steel, with one pole, always in the same direction.' },
    ],
    explain: [
      { q: 'Ali says, “A magnet attracts every metal.” Is he right? Tell me why.',
        points: ['No, Ali is not right.', 'A magnet attracts only some metals: iron, steel, nickel and cobalt.', 'Metals such as copper, aluminium and brass are not magnetic.'],
        model: 'Ali is not right. A magnet attracts only magnetic metals, such as iron, steel, nickel and cobalt. Copper, aluminium and brass are metals, but a magnet does not attract them.' },
      { q: 'Ben says the biggest magnet must be the strongest. Is he right? Tell me why, and say how he could find out.',
        points: ['Not always: a bigger magnet is not always stronger.', 'Count how many paper clips each magnet holds in a chain.', 'Keep it fair: use the same kind of paper clips for every magnet.'],
        model: 'Ben is not right. A small magnet can be stronger than a big one. To find out, he can hang paper clips in a chain on each magnet and count them. He must use the same kind of paper clips, so the test is fair. The magnet that holds the most is the strongest.' },
    ],
    simulate: [
      { title: 'Magnet tester', intro: 'Tap each thing to test it with the magnet. Does it stick, or fall off?',
        widget: { type: 'mag-test', words: 2, items: ['nail', 'ruler', 'can', 'clip', 'band', 'key', 'pin', 'marble', 'wire', 'screw', 'block'] },
        prompts: ['Before you tap, guess: will it stick?', 'Find every metal that sticks. What are they made of?', 'Find a metal that falls off.'] },
      { title: 'Two magnets', intro: 'Tap a magnet to turn it round. Watch them pull together or push apart.',
        widget: { type: 'mag-poles', start: ['SN', 'SN'], named: true },
        prompts: ['Make N face S. What happens?', 'Make S face S. What happens?', 'Find every way to make them repel.'] },
      { title: 'Pull, push or nothing?', intro: 'Will they pull together, push apart, or will nothing happen?',
        screens: [
          { type: 'choice', text: 'The N pole of one magnet faces the S pole of another.', ask: 'What happens?', options: PPN, answer: 0,
            hint: 'Are N and S like poles or unlike poles?', why: 'N and S are unlike poles. Unlike poles attract, so they pull together.' },
          { type: 'choice', text: 'Two S poles face each other.', ask: 'What happens?', options: PPN, answer: 1,
            hint: 'Are the two poles the same?', why: 'S and S are like poles. Like poles repel, so they push apart.' },
          { type: 'choice', text: 'A magnet is held near an aluminium can.', ask: 'What happens?', options: PPN, answer: 2,
            hint: 'Is aluminium a magnetic material?', why: 'Aluminium is a metal, but it is not magnetic. Nothing happens.' },
          { type: 'choice', text: 'A magnet is held near a steel paper clip.', ask: 'What happens?', options: PPN, answer: 0,
            hint: 'Is steel a magnetic material?', why: 'Steel is magnetic. The magnet attracts the paper clip.' },
          { type: 'choice', text: 'Two N poles face each other.', ask: 'What happens?', options: PPN, answer: 1,
            hint: 'Are the two poles the same?', why: 'N and N are like poles. Like poles repel, so they push apart.' },
          { type: 'choice', text: 'A magnet is held near a copper wire.', ask: 'What happens?', options: PPN, answer: 2,
            hint: 'Is copper a magnetic material?', why: 'Copper is a metal, but it is not magnetic. Nothing happens.' },
          { type: 'choice', text: 'A magnet is under a sheet of paper. An iron nail lies on top of the paper.', ask: 'What happens?', options: PPN, answer: 0,
            hint: 'Can a magnet attract through paper?', why: 'A magnet can attract through paper, so it pulls the iron nail.' },
        ] },
    ],
  });
})();
