/* NasLearn · Science · Living things (Primary 3, Diversity)
   What living things need (food, air and water) and what they do (grow,
   reproduce, respond to changes). Checking every characteristic to decide
   if something is living, with the tricky cases: a car, fire, a seed, a dry
   leaf. Observing over days and using what you see as evidence.
   Topic-local: drawn scenes (lv-*) for the pic widget, and two small
   interactives used as pictures: lv-steps (tap the days to watch a change)
   and lv-poke (tap to touch a snail, a mimosa plant and a stone). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- styles for the topic-local pieces ---------- */
  S.css('s-living', `
.lv-st{display:grid;gap:10px}
.lv-st-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
.lv-st-row{display:flex;gap:8px;justify-content:center}
.lv-st-row button{appearance:none;flex:1 1 0;max-width:118px;min-height:48px;padding:0 6px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lv-st-row button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.lv-pk{display:grid;gap:10px}
.lv-pk-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lv-pk-card{appearance:none;display:grid;gap:2px;justify-items:center;align-content:start;padding:6px 4px 8px;min-height:46px;border-radius:12px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 16px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lv-pk-card:active{transform:translateY(2px)}
.lv-pk-card[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.lv-pk-card .pic-svg{max-width:112px}
.lv-pk-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center}
.lv-ck{width:100%;border-collapse:collapse;font-size:19px}
.lv-ck th,.lv-ck td{padding:9px 6px;border-bottom:1px solid var(--line);text-align:center}
.lv-ck tbody th{text-align:left;font-weight:400}
.lv-ck thead th{font-weight:700;color:var(--subj)}
.lv-ck tr:last-child>*{border-bottom:0}
.lv-y,.lv-n{font-weight:700;font-size:22px}
.lv-y{color:var(--ok)}
.lv-n{color:var(--shu)}
.lv-nb{display:grid;gap:6px}
.lv-nb>b{font-size:17px;color:var(--subj)}
.lv-nb ul{list-style:none;margin:0;padding:0;display:grid}
.lv-nb li{display:grid;grid-template-columns:4.2em minmax(0,1fr);gap:8px;padding:7px 2px;border-bottom:1.5px dashed var(--line2);font-size:19px}
.lv-nb li span{font-weight:700;color:var(--ink2)}
`);

  /* ---------- drawing helpers (classes from the pic widget, so both themes work) ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const TX = 'style="font:700 15px var(--text);fill:var(--ink);text-anchor:middle"';
  const label = (x, y, s) => `<text x="${x}" y="${y}" ${TX}>${s}</text>`;
  const leaf = (x, y, r, cls, k) => `<path class="${cls || 'dye'}" d="M0 0q13-11 28 0q-15 11-28 0z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)}) scale(${k || 1})"/>`;
  const pot = (x) => `<path class="paper" d="M${x - 22} 128h44l-6 32h-32z"/><rect class="paper" x="${x - 26}" y="121" width="52" height="9" rx="2"/>`;
  /** A plant in a pot at x. bend: how far the tip leans, in px (negative leans left). */
  const plant = (x, bend, cls) => {
    const tx = x + bend, ty = 54 + Math.abs(bend) * 0.3;
    const mx = 0.75 * x + 0.25 * tx, my = 0.25 * 121 + 0.5 * 86 + 0.25 * ty;
    const a = -90 + Math.max(-60, Math.min(60, bend)) * 1.15;
    return `<path class="ink" d="M${x} 121Q${x} 86 ${tx.toFixed(1)} ${ty.toFixed(1)}"/>`
      + leaf(mx, my, -18, cls) + leaf(mx, my, 198, cls) + leaf(tx, ty, a + 38, cls, 1.1) + leaf(tx, ty, a - 38, cls, 1.1);
  };
  const WIN = '<rect class="paper" x="250" y="18" width="76" height="86" rx="2"/><path class="ink" d="M288 18v86M250 61h76"/><circle class="kin" cx="308" cy="39" r="10"/><rect class="fill" x="244" y="104" width="88" height="7" rx="2"/>';
  const RAYS = '<path class="ink" d="M244 44L214 58M244 70L216 80M244 94L218 100" style="stroke-dasharray:3 6" opacity=".6"/>';
  const BEAN = 'M-30 0C-30-14-18-18-6-14C0-12 6-12 12-15C24-20 32-10 30 2C28 14 14 18 0 18C-16 18-30 14-30 0Z';
  const bean = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="kin" d="${BEAN}"/><path class="ink" d="${BEAN}"/><ellipse class="paper" cx="3" cy="-9" rx="6" ry="2.4"/></g>`;
  const ROCK = 'M-30 0C-34-14-18-30 0-30S32-22 32-6Q32 0 26 0Z';
  const rock = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="soft" d="${ROCK}"/><path class="ink" d="${ROCK}"/><path class="ink" d="M-14-18q8-6 16-4" opacity=".5"/></g>`;
  const CAT = '<path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/>';
  const cat = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-171 -150)">${CAT}</g>`;
  const DRY = 'M-24 0q24-20 48 0q-24 20-48 0z';
  const dryLeaf = (x, y, r, k) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path class="kin" d="${DRY}"/><path class="ink" d="${DRY}M-22 0h42M-8 0l7-7M6 0l7-6M-8 0l7 7M6 0l7 6"/></g>`;
  /** A log for the fire, tilted by r degrees, with its cut end showing at the left or the right. */
  const log = (r, left) => `<g transform="rotate(${r} 170 146)"><rect class="fill" x="104" y="137" width="132" height="18" rx="3"/><ellipse class="paper" cx="${left ? 104 : 236}" cy="146" rx="6" ry="9"/><ellipse class="ink" cx="${left ? 104 : 236}" cy="146" rx="2" ry="3.5"/><path class="ink" d="M${left ? 130 : 150} 143h34M${left ? 150 : 128} 149h26" opacity=".5"/></g>`;
  const SOIL = '<rect class="soft" x="20" y="96" width="300" height="70" rx="4"/><line class="ground" x1="20" y1="96" x2="320" y2="96"/>'
    + [[44, 112], [78, 140], [110, 120], [128, 154], [214, 116], [236, 146], [262, 128], [292, 152], [300, 110], [60, 156]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.8" opacity=".4"/>`).join('');

  /* ---------- scenes ---------- */
  S.scene('lv-thirsty', `${G}${pot(100)}${plant(100, 0)}${pot(236)}
    <path class="ink" d="M236 121C236 92 244 72 262 72C278 72 284 88 282 104"/>
    ${leaf(238, 100, 150, 'fill')}${leaf(244, 84, 62, 'fill')}${leaf(266, 73, 40, 'fill')}${leaf(282, 103, 100, 'fill', 1.1)}${leaf(282, 103, 70, 'fill', 1.1)}`);
  S.scene('lv-needs', `<circle class="shu" cx="70" cy="94" r="26"/><path class="ink" d="M70 68q1-12 9-17"/>${leaf(74, 62, -45, 'dye', 0.8)}
    <path class="ink" d="M136 76h46a10 10 0 1 0-10-10M136 96h62a10 10 0 1 1-10 10M136 116h34"/>
    <path class="fill" d="M270 58q24 30 24 46a24 24 0 0 1-48 0q0-16 24-46z"/><path class="ink" d="M262 108q2 8 10 10" opacity=".7"/>
    ${label(70, 152, 'food')}${label(168, 152, 'air')}${label(270, 152, 'water')}`);
  S.scene('lv-fish', `${G}<rect class="paper" x="66" y="34" width="208" height="124" rx="8"/><rect class="soft" x="72" y="58" width="196" height="94" rx="4"/>
    <path class="ink" d="M72 58q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0" opacity=".6"/>
    <path class="dye" d="M236 152c-10-20 8-32-2-54 16 18 4 34 12 54z"/><path class="dye" d="M252 152c-6-14 6-22 0-38 10 14 2 24 8 38z"/>
    <path class="kin" d="M120 110c14-20 46-20 60 0-14 20-46 20-60 0z"/><path class="kin" d="M178 110l22-14v28z"/>
    <path class="ink" d="M120 110c14-20 46-20 60 0-14 20-46 20-60 0zM178 110l22-14v28z"/><circle class="dot" cx="134" cy="106" r="2.6"/><path class="ink" d="M146 100q5 10 0 20" opacity=".7"/>
    <circle class="ink" cx="112" cy="94" r="4"/><circle class="ink" cx="104" cy="80" r="5"/><circle class="ink" cx="110" cy="66" r="3.5"/>`);
  S.scene('lv-grow', `${G}${S.PERSON(74, 160, 0.85)}${S.PERSON(170, 160, 1.1)}${S.PERSON(272, 160, 1.35)}
    ${label(74, 82, 'age 2')}${label(170, 62, 'age 5')}${label(272, 42, 'age 8')}`);
  S.scene('lv-kittens', `${G}${cat(104, 160, 1.02)}${cat(206, 160, 0.46)}${cat(250, 160, 0.42)}${cat(294, 160, 0.48)}`);
  S.scene('lv-window', `${G}${WIN}${RAYS}${pot(150)}${plant(150, 44)}`);
  S.scene('lv-turned', `${G}${WIN}${RAYS}${pot(150)}${plant(150, -44)}
    <path class="ink" d="M112 166q38 10 76 0"/><path class="ink" d="M188 166l-10-3M188 166l-6 6"/>`);
  S.scene('lv-car', `${G}<path class="ink" d="M22 112h30M14 128h34M26 144h22" opacity=".6"/>
    <path class="dye" d="M66 144v-24q0-9 9-11l34-7 22-24q4-4 10-4h58q6 0 10 4l24 24 30 6q9 2 9 11v25z"/>
    <path class="paper" d="M140 84h24v20h-42zM172 84h18l18 20h-36z"/>
    <circle class="paper" cx="110" cy="144" r="16"/><circle class="dot" cx="110" cy="144" r="5"/><circle class="paper" cx="232" cy="144" r="16"/><circle class="dot" cx="232" cy="144" r="5"/>
    <circle class="kin" cx="274" cy="124" r="5"/>`);
  S.scene('lv-fire', `${G}<path class="shu" d="M170 34c28 30 42 54 36 82-4 18-18 28-36 28s-32-10-36-28c-4-20 6-34 16-42 0 12 4 20 10 22-4-22 2-40 10-62z"/>
    <path class="kin" d="M170 80c14 16 22 30 18 44-2 9-9 14-18 14s-16-5-18-14c-3-12 6-26 18-44z"/>
    ${log(-9, true)}${log(9, false)}
    <circle class="kin" cx="136" cy="56" r="3"/><circle class="kin" cx="208" cy="44" r="2.6"/><circle class="kin" cx="200" cy="70" r="2.2"/>`);
  S.scene('lv-seedstone', `${G}${bean(110, 132, 1.3)}${rock(234, 160, 1.2)}${label(110, 98, 'seed')}${label(234, 98, 'stone')}`);
  S.scene('lv-leaf', `${G}<rect class="fill" x="84" y="92" width="18" height="68" rx="3"/><circle class="dye" cx="93" cy="64" r="46"/>
    ${dryLeaf(186, 74, 28, 1)}${dryLeaf(240, 151, -6, 1.4)}`);
  S.scene('lv-rock', `${G}${rock(168, 160, 1.9)}${rock(258, 160, 0.8)}${rock(84, 160, 0.6)}`);
  const cup = (x, wet) => `${wet ? `<path class="soft" d="M${x - 41} 136h82l-3 21h-76z"/>` : ''}<path class="paper" d="M${x - 38} 140q-8-14 6-20q2-14 18-10q12-12 28 0q16-6 18 10q14 6 6 20z"/><path class="ink" d="M${x - 50} 42h100l-10 116h-80z"/>`;
  S.scene('lv-cups', `${G}${cup(96, true)}${cup(244, false)}
    <path class="ink" d="M92 122q-3 10-10 14M92 124q4 8 10 10"/><path class="ink" d="M100 114q6-24-2-46"/>${leaf(98, 70, -62, 'dye', 0.9)}${leaf(98, 70, 242, 'dye', 0.9)}
    ${bean(96, 118, 0.62)}${bean(244, 118, 0.62)}
    ${label(96, 32, 'wet')}${label(244, 32, 'dry')}`);

  /* the bean seed, day by day (for lv-steps) */
  const BEAN_DAYS = [
    { label: 'Day 1', say: 'A dry bean seed in the soil.', svg: `${SOIL}${bean(170, 128, 0.8)}` },
    { label: 'Day 3', say: 'A root grows down from the seed.', svg: `${SOIL}<path class="ink" d="M164 136q-4 10-6 22"/>${bean(170, 128, 0.8)}` },
    { label: 'Day 6', say: 'A shoot pushes up out of the soil.', svg: `${SOIL}<path class="ink" d="M164 136q-4 12-6 26M161 148l-9 6M160 156l8 5"/><path class="ink" d="M176 118q6-22 2-38q-3-10-12-8"/>${leaf(166, 72, 160, 'dye', 0.6)}${bean(170, 128, 0.8)}` },
    { label: 'Day 10', say: 'Two leaves open. It is a young plant.', svg: `${SOIL}<path class="ink" d="M164 136q-4 12-6 26M161 146l-12 8M160 154l10 6M166 140l10 10"/><path class="ink" d="M176 118Q178 80 172 44"/>${leaf(172, 46, -38, 'dye', 1.25)}${leaf(172, 46, 218, 'dye', 1.25)}${bean(170, 128, 0.75)}` },
  ];
  /* Ravi's plant after he turns the pot (for lv-steps) */
  const TURN_DAYS = [
    { label: 'Day 1', say: 'Ravi turns the pot. The plant leans away from the window.', svg: `${G}${WIN}${RAYS}${pot(150)}${plant(150, -44)}` },
    { label: 'Day 3', say: 'The top of the stem starts to turn.', svg: `${G}${WIN}${RAYS}${pot(150)}${plant(150, -8)}` },
    { label: 'Day 6', say: 'The plant has turned back towards the light.', svg: `${G}${WIN}${RAYS}${pot(150)}${plant(150, 40)}` },
  ];

  /* small pictures for lv-poke (viewBox 0 0 100 84) */
  const G2 = '<line class="ground" x1="4" y1="76" x2="96" y2="76"/>';
  const spiral = (x, y) => `<path class="ink" d="M${x} ${y}a4 4 0 0 1 8 0a8 8 0 0 1-16 0a12 12 0 0 1 24 0"/>`;
  const frond = (x0, y0, x1, y1, open) => {
    const dx = x1 - x0, dy = y1 - y0, ang = Math.atan2(dy, dx) * 180 / Math.PI;
    let s = `<path class="ink" d="M${x0} ${y0}L${x1} ${y1}"/>`;
    for (let t = 0.24; t < 1; t += 0.15) {
      const px = (x0 + dx * t).toFixed(1), py = (y0 + dy * t).toFixed(1);
      [1, -1].forEach((side) => {
        const a = open ? ang + 90 * side : ang + 16 * side;
        s += `<ellipse class="dye" style="stroke-width:1.2" rx="6.5" ry="2.6" transform="translate(${px} ${py}) rotate(${a.toFixed(0)}) translate(6 0)"/>`;
      });
    }
    return s;
  };
  const SMPOT = '<path class="paper" d="M38 62h24l-3 14h-18z"/><path class="ink" d="M50 62V32"/>';
  const STONE = `${G2}<g transform="translate(50 76) scale(1.1)"><path class="soft" d="${ROCK}"/><path class="ink" d="${ROCK}"/></g>`;
  const POKE = [
    { name: 'snail', says: 'It pulls into its shell.', back: 'The snail comes out again.',
      before: `${G2}<path class="fill" d="M10 76q2-9 14-9h50q6 0 8-8l3-11h5l-1 13q-2 15-14 15z"/><path class="ink" d="M86 49l-5-15M90 49l4-15"/><circle class="dot" cx="81" cy="33" r="2.4"/><circle class="dot" cx="94" cy="33" r="2.4"/><circle class="dye" cx="44" cy="47" r="20"/>${spiral(44, 47)}`,
      after: `${G2}<circle class="dye" cx="50" cy="56" r="20"/>${spiral(50, 56)}` },
    { name: 'mimosa plant', says: 'Its leaves fold up and droop.', back: 'After a while, the leaves open again.',
      before: `${G2}${SMPOT}${frond(50, 34, 12, 24, true)}${frond(50, 34, 88, 24, true)}`,
      after: `${G2}${SMPOT}${frond(50, 34, 22, 56, false)}${frond(50, 34, 78, 56, false)}` },
    { name: 'stone', says: 'Nothing happens. It stays the same.', back: 'The stone is just the same as before.', before: STONE, after: STONE },
  ];

  /* ---------- lv-steps: tap a day to see the picture for that day ----------
     cfg: frames [{ label, say, svg }], alt, start. A picture to explore; it does not mark. */
  S.widget('lv-steps', (host, cfg) => {
    const fr = cfg.frames || [];
    let k = Math.max(0, Math.min(cfg.start || 0, fr.length - 1));
    const w = el('div', 'lv-st');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'A picture')}"></svg><div class="lv-st-say" aria-live="polite"></div>
      <div class="lv-st-row" role="group" aria-label="Choose a day">${fr.map((f, i) => `<button type="button" data-k="${i}" aria-pressed="false">${esc(f.label)}</button>`).join('')}</div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.lv-st-say');
    const paint = () => {
      svg.innerHTML = fr[k].svg;
      say.textContent = `${fr[k].label}. ${fr[k].say}`;
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
    };
    w.querySelector('.lv-st-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-k]'); if (!b) return;
      k = +b.dataset.k; S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    paint();
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- lv-poke: tap a thing to touch it, and see what it does ----------
     cfg: items [{ name, says, back, before, after }] (small svg, viewBox 0 0 100 84). Does not mark. */
  S.widget('lv-poke', (host, cfg) => {
    const items = cfg.items || POKE;
    const on = items.map(() => false);
    const w = el('div', 'lv-pk');
    w.innerHTML = `<div class="lv-pk-row">${items.map((it, i) => `<button type="button" class="lv-pk-card" data-i="${i}" aria-pressed="false" aria-label="Touch the ${esc(it.name)}"><svg class="pic-svg" viewBox="0 0 100 84" aria-hidden="true">${it.before}</svg><span>${esc(it.name)}</span></button>`).join('')}</div>
      <div class="lv-pk-say" aria-live="polite">Tap each one to touch it.</div>`;
    host.appendChild(w);
    const say = w.querySelector('.lv-pk-say');
    w.querySelector('.lv-pk-row').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]'); if (!b) return;
      const i = +b.dataset.i, it = items[i];
      on[i] = !on[i];
      b.querySelector('svg').innerHTML = on[i] ? it.after : it.before;
      b.setAttribute('aria-pressed', String(on[i]));
      say.textContent = on[i] ? `You touched the ${it.name}. ${it.says}` : it.back;
      S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(say.textContent);
    });
    return { speak: () => say.textContent, ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- small tables drawn in HTML ---------- */
  const Y = '<span class="lv-y" aria-label="yes">✓</span>', N = '<span class="lv-n" aria-label="no">✗</span>';
  const CHECK = `<div class="figbox"><table class="lv-ck"><thead><tr><th></th><th>cat</th><th>car</th></tr></thead><tbody>
    <tr><th>grows</th><td>${Y}</td><td>${N}</td></tr><tr><th>reproduces</th><td>${Y}</td><td>${N}</td></tr><tr><th>moves</th><td>${Y}</td><td>${Y}</td></tr></tbody></table></div>`;
  const NOTES = `<div class="figbox lv-nb"><b>Mei’s notes</b><ul>
    <li><span>Day 1</span>A dry, brown seed.</li><li><span>Day 3</span>A root grows down.</li><li><span>Day 6</span>A shoot pushes up.</li><li><span>Day 10</span>Two leaves open.</li></ul></div>`;

  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const KINDS = ['Growing', 'Reproducing', 'Responding'];

  window.Studio.topic({
    id: 's-living', subject: 'science', title: 'Living things',
    unit: 'Diversity',
    blurb: 'Find out what every living thing needs and does. Then check every characteristic to decide if something is living, even in the tricky cases.',
    badge: { name: 'Life spotter', glyph: 'hill' },
    lessons: [
      {
        id: 'needs', title: 'What living things need', mins: 5,
        goal: 'Say what every living thing needs to stay alive: food, air and water.',
        screens: [
          { type: 'choice', fig: pic('lv-thirsty', 'Two potted plants. One stands up straight. The other droops, with pale leaves.'),
            text: 'Ravi watered one plant every day. He forgot the other plant for two weeks.',
            ask: 'Why is one plant drooping?', options: ['It had no water', 'It is older', 'It is sleeping'], answer: 0,
            wrong: { 1: 'Ravi did not say one plant is older. Look again at what Ravi did differently.', 2: 'A sleeping plant does not droop like this. Look again at what Ravi did differently.' },
            hint: 'What did Ravi give one plant, but not the other?',
            why: 'The drooping plant had no water for two weeks. A plant needs water to stay alive.' },
          { type: 'say', title: 'Living things',
            text: `A plant is a ${term('living thing')}. Every living thing needs food, air and water to stay alive.`,
            fig: pic('lv-needs', 'Food, air and water') },
          { type: 'multi', fig: { type: 'pic', scene: 'cat', alt: 'A cat sleeping on a mat' },
            ask: 'Which of these does a cat need to stay alive?', options: ['Food', 'Air', 'Water', 'A mat', 'A ball'], answers: [0, 1, 2], cols: true,
            hint: 'Which ones could the cat not live without?',
            why: 'A cat needs food, air and water to stay alive. A mat and a ball are nice, but it can live without them.' },
          { type: 'choice', text: 'People breathe in air through the nose. A plant has no nose.',
            ask: 'Does a plant need air?', options: ['Yes, every living thing needs air', 'No, only animals need air', 'No, a plant needs only water and light'], answer: 0,
            wrong: { 1: 'Having no nose does not mean needing no air. Think about what every living thing needs.', 2: 'Water and light do matter to a plant. Think about what every living thing needs.' },
            hint: 'Is a plant a living thing?',
            why: 'A plant is a living thing, so it needs air too, even without a nose.' },
          { type: 'choice', fig: pic('lv-fish', 'A goldfish in a tank of water, with bubbles'),
            text: 'A fish lives under water all the time.',
            ask: 'Does a fish need air?', options: ['Yes, it takes in air from the water', 'No, fish do not need air', 'No, it only needs food'], answer: 0,
            wrong: { 1: 'A fish is a living thing. Look at the bubbles in the tank.', 2: 'Food is one need. Think about the other things every living thing needs.' },
            hint: 'Think about what every living thing needs. Is a fish living?',
            why: 'A fish needs air, like every living thing. There is air in the water, and the fish takes it in.' },
          { type: 'choice', fig: pic('lv-window', 'A potted plant by a sunny window'),
            text: 'A cat eats its food. A plant cannot eat.',
            ask: 'How does a plant get its food?', options: ['It makes its own food, using light', 'It eats the soil', 'It does not need food'], answer: 0,
            wrong: { 1: 'The soil stays in the pot. The plant does not eat it. Look at what comes in through the window.', 2: 'Every living thing needs food, and a plant is living. Look at what comes in through the window.' },
            hint: 'Look at what comes in through the window.',
            why: 'A plant makes its own food in its leaves. It needs light to do this.' },
          { type: 'sort', ask: 'Does a person need it to stay alive?', bins: ['Yes', 'No'],
            items: [['food', 0], ['a phone', 1], ['water', 0], ['a bicycle', 1], ['air', 0], ['toys', 1]],
            hint: 'Could a person live without it?',
            why: 'Food, water and air keep a person alive. A phone, a bicycle and toys are nice, but a person can live without them.' },
          { type: 'choice', text: 'Astronauts fly far out into space. There is no air there, and no food or water.',
            ask: 'What must the astronauts take with them?', options: ['Air, food and water', 'Food and water only', 'Air only'], answer: 0,
            wrong: { 1: 'Food and water are two of the needs. What else is missing in space?', 2: 'Air is one need. What else does a person need every day?' },
            hint: 'An astronaut is a living thing. What does every living thing need?',
            why: 'An astronaut is a living thing. In space, astronauts must bring air, food and water to stay alive.' },
          { type: 'write', text: 'Siti has a new pet hamster.', ask: 'Finish the sentence. What does her hamster need to stay alive?',
            starter: 'To stay alive, her hamster needs', need: ['food', 'air', 'water'], min: 3,
            short: 'Add the things her hamster needs.',
            example: 'To stay alive, her hamster needs food, air and water.',
            hint: 'A hamster is a living thing. What does every living thing need?',
            why: 'A hamster is a living thing, so it needs food, air and water.' },
        ],
        takeaways: ['Every living thing needs food, air and water to stay alive.', 'A plant makes its own food, using light.', 'A fish takes in air from the water.'],
        say: { prompt: 'In your own words: what do living things need to stay alive?', ref: 'Living things need food, air and water to stay alive. A plant makes its own food, using light.' },
      },
      {
        id: 'do', title: 'What living things do', mins: 5,
        goal: 'Tell how living things grow, reproduce and respond to changes.',
        screens: [
          { type: 'choice', fig: pic('lv-grow', 'Ali at age 2, at age 5 and at age 8, taller each time'),
            text: 'Here is Ali at age 2, age 5 and age 8.',
            ask: 'What has happened to Ali?', options: ['He has grown taller', 'He has stayed the same', 'They are three different boys'], answer: 0,
            wrong: { 1: 'Compare Ali at age 2 with Ali at age 8. Is he the same size?', 2: 'Look at the labels. It is the same boy, Ali, at different ages.' },
            hint: 'Compare the first picture with the last.',
            why: 'Ali grew taller as he got older. Growing is something living things do.' },
          { type: 'say', title: 'Characteristics',
            text: `Living things grow. Growing is a ${term('characteristic')} of living things: something every living thing does. Needing food, air and water is one too.`,
            fig: pic('lv-grow', 'Ali at age 2, at age 5 and at age 8, taller each time') },
          { type: 'choice', fig: pic('lv-kittens', 'A mother cat with three small kittens'),
            ask: 'What has the mother cat done?', options: ['She has had young ones', 'She has grown', 'She has moved'], answer: 0,
            wrong: { 1: 'Growing means getting bigger. Look at the small cats beside her.', 2: 'The picture shows more than moving. Look at the small cats beside her.' },
            hint: 'Who are the small cats?',
            why: 'The kittens are her young ones. Making young ones is another characteristic of living things.' },
          { type: 'choice', text: `To ${term('reproduce')} means to make young ones, or new plants.`,
            ask: 'Which one shows reproducing?', options: ['A hen lays eggs, and chicks hatch out', 'A puppy grows into a dog', 'A ball rolls down a hill'], answer: 0,
            wrong: { 1: 'The puppy gets bigger. That is growing. Is anything new made?', 2: 'A ball is not living. Is anything new made?' },
            hint: 'Which one makes new living things?',
            why: 'The hen made new chicks. That is reproducing.' },
          { type: 'fill', text: 'A mango tree makes fruit with a seed inside. The seed can grow into a new mango tree.',
            template: 'Making seeds is how a plant can {0}.', bank: ['reproduce', 'grow', 'move'], answers: ['reproduce'],
            wrong: { grow: 'Growing is getting bigger. Making seeds makes new plants. Which word means that?', move: 'A tree cannot walk about. What do the seeds become?' },
            ask: 'Which word fits?',
            hint: 'What do the seeds become?',
            why: 'Making seeds is how a plant reproduces. Each seed can grow into a new plant.' },
          { type: 'multi', fig: { type: 'lv-poke' },
            text: 'Tap the snail, the mimosa plant and the stone to touch them. Watch closely.',
            ask: 'Which ones did something when you touched them?', options: ['The snail', 'The mimosa plant', 'The stone'], answers: [0, 1],
            hint: 'Touch each one, and watch what changes.',
            why: 'The snail pulled into its shell, and the mimosa leaves folded up. The stone did nothing.' },
          { type: 'say', title: 'Responding',
            text: `The snail and the mimosa plant ${term('respond')}: they do something when things change around them. Living things respond to changes.` },
          { type: 'choice', text: 'The sun comes out. The light is very bright. Mei blinks and turns away.',
            ask: 'Why does Mei blink?', options: ['She is responding to a change', 'She is growing', 'She is sleepy'], answer: 0,
            wrong: { 1: 'Growing takes a long time. Blinking happens at once. What changed around Mei?', 2: 'Mei was not sleepy a moment ago. What changed around her?' },
            hint: 'What changed just before Mei blinked?',
            why: 'The light changed, and Mei blinked. Blinking is how she responds to bright light.' },
          { type: 'choice', fig: pic('lv-window', 'A potted plant leaning towards a sunny window'),
            text: 'Plants respond too, but slowly. A week ago, this plant was straight.',
            ask: 'Why does the plant lean towards the window?', options: ['It is growing towards the light', 'The wind blew it over', 'It is too heavy'], answer: 0,
            wrong: { 1: 'The window is shut, and the plant has leaned the same way all week. What comes in through the window?', 2: 'A heavy plant would droop straight down. What comes in through the window?' },
            hint: 'What comes in through the window?',
            why: 'The plant responds to light by growing towards it. Plants move their parts slowly, like this.' },
        ],
        takeaways: ['Living things grow, like Ali growing taller.', 'Living things reproduce: they make young ones or new plants.', 'Living things respond to changes, like a snail pulling into its shell.'],
        say: { prompt: 'In your own words: name three things that every living thing does.', ref: 'Living things grow, reproduce and respond to changes around them.' },
      },
      {
        id: 'tricky', title: 'Living or not living', mins: 6,
        goal: 'Decide if something is living by checking every characteristic, not just one.',
        screens: [
          { type: 'choice', fig: pic('lv-car', 'A car driving along'),
            text: 'This car moves. It needs petrol to go, a bit like food.',
            ask: 'Is the car living?', options: ['No, it is not living', 'Yes, because it moves', 'Yes, because it needs petrol'], answer: 0,
            wrong: { 1: 'Many living things move. But think about the other characteristics. Does a car grow?', 2: 'Needing something is only one characteristic. Does a car grow, or make young cars?' },
            hint: 'Check the other characteristics too.',
            why: 'A car moves, but it cannot grow or reproduce. So it is not living.' },
          { type: 'say', title: 'Check every one',
            text: 'A living thing has every characteristic, not just one. A cat moves, grows and reproduces. A car only moves.',
            fig: CHECK },
          { type: 'sort', ask: 'Living or not living?', bins: ['Living', 'Not living'],
            items: [['a tree', 0], ['a rock', 1], ['a worm', 0], ['a car', 1], ['a bird', 0], ['a robot', 1]],
            hint: 'For each one, ask: can it grow, and can it reproduce?',
            why: 'A tree, a worm and a bird grow and reproduce. A rock, a car and a robot cannot, so they are not living.' },
          { type: 'choice', fig: pic('lv-fire', 'A campfire burning on some logs'),
            text: 'A fire can get bigger. It needs air to keep burning.',
            ask: 'Is fire living?', options: ['No, it cannot reproduce', 'Yes, because it gets bigger', 'Yes, because it needs air'], answer: 0,
            wrong: { 1: 'Getting bigger is only one characteristic. Check the others too.', 2: 'Needing air is only one characteristic. Check the others too.' },
            hint: 'Check every characteristic, one at a time.',
            why: 'A fire gets bigger and needs air, but it cannot reproduce. So fire is not living.' },
          { type: 'choice', fig: pic('lv-seedstone', 'A bean seed and a stone, side by side'),
            text: 'A seed and a stone. Neither one moves or eats.',
            ask: 'Is the seed living?', options: ['Yes, it can grow into a plant', 'No, it does not move', 'No, it is just like the stone'], answer: 0,
            wrong: { 1: 'A tree hardly moves, and it is living. What happens when you plant a seed and water it?', 2: 'They look alike, but they are not the same. What happens when you plant a seed and water it?' },
            hint: 'What happens when you plant a seed and water it?',
            why: 'A seed is living. Give it water and air, and it grows into a new plant.' },
          { type: 'choice', fig: pic('lv-leaf', 'A tree with green leaves, and dry leaves falling to the ground'),
            text: 'A dry leaf has fallen from the tree.',
            ask: 'Which is true about the dry leaf?', options: ['It was once living, but it is not living now', 'It is still living', 'It was never living'], answer: 0,
            wrong: { 1: 'Can the dry leaf still grow, or make food? Look at its colour.', 2: 'Where did the leaf come from? Was it part of something living?' },
            hint: 'Where did the leaf come from, and can it still grow?',
            why: 'The leaf was part of a living tree. Now it is dry and cannot grow, so it was once living.' },
          { type: 'widget', ask: 'Tap every living thing in the sentence.',
            widget: { type: 'mark', text: 'The boy and his dog sat on a rock near the fire.', answers: [1, 4], what: 'living thing',
              notes: { rock: 'A rock cannot grow or reproduce.', fire: 'A fire gets bigger, but it cannot reproduce.' } },
            hint: 'Find the ones that grow and reproduce.',
            why: 'The boy and the dog are living. The rock and the fire cannot reproduce.' },
          { type: 'choice', text: 'Ali’s toy robot walks. It beeps when you clap.',
            ask: 'Is the robot living?', options: ['No, it cannot grow or reproduce', 'Yes, because it moves', 'Yes, because it responds to clapping'], answer: 0,
            wrong: { 1: 'Moving is only one characteristic. Check them all.', 2: 'It does seem to respond. But a living thing has every characteristic. Check them all.' },
            hint: 'Go through the characteristics one by one.',
            why: 'The robot moves and beeps, but it cannot grow or reproduce. So it is not living.' },
          { type: 'write', fig: pic('lv-rock', 'Some rocks on the ground'),
            ask: 'Is a rock living? Finish the sentence with a reason.',
            starter: 'A rock is not living because', min: 3,
            short: 'Add your reason. Which characteristic is missing?',
            example: 'A rock is not living because it cannot grow or reproduce.',
            hint: 'Think about the characteristics. Which ones does a rock not have?',
            why: 'A rock cannot grow or reproduce, and it needs no food. It is not living.' },
        ],
        takeaways: ['A living thing has every characteristic, not just one.', 'A car moves and a fire gets bigger, but they cannot reproduce. They are not living.', 'A seed is living. A dry leaf was once living.'],
        say: { prompt: 'In your own words: how can you tell if something is living?', ref: 'Check every characteristic. A living thing needs food, air and water, grows, reproduces and responds. Moving alone is not enough.' },
      },
      {
        id: 'observe', title: 'Finding out', mins: 6,
        goal: 'Observe a living thing over some days, and use what you see as evidence.',
        screens: [
          { type: 'choice', fig: { type: 'lv-steps', frames: BEAN_DAYS, alt: 'A bean seed in the soil, on four different days' },
            text: 'Mei planted a bean seed and watered it. Tap the days to see what happened.',
            ask: 'What did the bean seed do?', options: ['It grew into a young plant', 'It made young ones', 'It stayed the same'], answer: 0,
            wrong: { 1: 'There is still only one bean plant. Making young ones would make new ones. What did this one do?', 2: 'Tap Day 10. Is it the same as Day 1?' },
            hint: 'Tap Day 1, then Day 10. Compare them.',
            why: 'The seed grew a root, then a shoot, then leaves. It grew into a young plant.' },
          { type: 'order', ask: 'Put what Mei saw in order.', items: ['A dry seed', 'A root grows down', 'A shoot pushes up', 'Two leaves open'],
            hint: 'Which part comes out of the seed first?',
            why: 'First the root grows down. Then the shoot pushes up, and the leaves open.' },
          { type: 'say', title: 'Observing',
            text: `To ${term('observe')} is to look closely and notice what changes. Mei wrote down what she saw each day.`,
            fig: NOTES },
          { type: 'choice', fig: NOTES,
            text: `What you observe is your ${term('evidence')}: it shows what is true.`,
            ask: 'Which observation shows that the seed is living?', options: ['The seed grew a shoot', 'The seed is brown', 'The seed is small'], answer: 0,
            wrong: { 1: 'A stone can be brown too. Which observation shows something only a living thing does?', 2: 'A pebble can be small too. Which observation shows something only a living thing does?' },
            hint: 'Which one shows a characteristic of living things?',
            why: 'Growing is a characteristic of living things. The new shoot is evidence that the seed is living.' },
          { type: 'choice', fig: pic('lv-turned', 'A plant by a window. Its pot has been turned, so the plant now leans away from the window.'),
            text: 'Ravi’s plant leaned towards the window. He turned the pot around. Now it leans away.',
            ask: 'What will happen in a few days?', options: ['It will turn back towards the light', 'It will keep leaning away', 'It will stop growing'], answer: 0,
            wrong: { 1: 'The plant is living, so it can respond. Think about what made it lean before.', 2: 'Turning the pot does not stop a plant from growing. Think about what made it lean before.' },
            hint: 'Think about what made the plant lean in the first place.',
            why: 'The plant responds to light. It will slowly grow back towards the window.' },
          { type: 'choice', fig: { type: 'lv-steps', frames: TURN_DAYS, alt: 'Ravi’s turned plant on three different days' },
            text: 'Ravi observed his plant for a week. Tap the days to check.',
            ask: 'What is Ravi’s evidence that the plant responds to light?', options: ['The stem turned back towards the window', 'The pot is still on the floor', 'The plant still has leaves'], answer: 0,
            wrong: { 1: 'The pot did not change. Evidence of responding is something that changed. Tap the days.', 2: 'The leaves were there all along. Evidence of responding is something that changed. Tap the days.' },
            hint: 'Compare Day 1 with Day 6. What changed?',
            why: 'The stem turned towards the light. That change is the evidence that the plant responds.' },
          { type: 'choice', fig: pic('lv-cups', 'Two cups. The bean on wet cotton wool has a root and a shoot. The bean on dry cotton wool has not changed.'),
            text: 'Siti put one bean on wet cotton wool and one on dry cotton wool. She kept everything else the same.',
            ask: 'After a week, what does this show?', options: ['A seed needs water to grow', 'A seed needs cotton wool to grow', 'A seed grows only in a cup'], answer: 0,
            wrong: { 1: 'Both beans had cotton wool. Look for the one thing that was different.', 2: 'Both beans were in cups. Look for the one thing that was different.' },
            hint: 'What was different between the two cups?',
            why: 'Only the water was different, and only the wet bean grew. So a seed needs water to grow.' },
          { type: 'choice', text: 'Ben finds a small, round, brown thing in the garden. Is it a seed or a pebble?',
            ask: 'How can he find out?', options: ['Plant it, water it, and observe it for some days', 'Look at its colour', 'Poke it and see if it moves'], answer: 0,
            wrong: { 1: 'Seeds and pebbles can be the same colour. What can a seed do that a pebble cannot?', 2: 'A seed does not move when poked, and neither does a pebble. What can a seed do that a pebble cannot?' },
            hint: 'What can a seed do that a pebble cannot?',
            why: 'A seed can grow, and a pebble cannot. If a root or a shoot comes out, it is a seed.' },
          { type: 'write', text: 'Ben planted it and watered it. After a week, a shoot came up.',
            ask: 'Was it a seed? Finish the sentence. Give your evidence.',
            starter: 'It was a seed, because', min: 3,
            short: 'Add your evidence. What did Ben see?',
            example: 'It was a seed, because it grew a shoot.',
            hint: 'What did Ben observe after a week?',
            why: 'A shoot came up, so it grew. Growing is evidence that it was a living seed.' },
        ],
        takeaways: ['To observe is to look closely and notice what changes.', 'What you observe is your evidence.', 'To find out what a seed needs, change one thing and keep the rest the same.'],
        say: { prompt: 'In your own words: how could you find out if a small brown thing is a seed?', ref: 'Plant it, water it and observe it for some days. If it grows a root or a shoot, it is a living seed.' },
      },
    ],
    keyIdeas: [
      { id: 'needs', text: 'Every <b>living thing</b> needs food, air and water to stay alive. A plant makes its own food, using light.', say: 'What does every living thing need to stay alive?' },
      { id: 'grow', text: 'Living things <b>grow</b>. A seed grows into a plant, and a baby grows into an adult.', say: 'Give an example of a living thing growing.' },
      { id: 'reproduce', text: 'Living things <b>reproduce</b>: they make young ones or new plants. A cat has kittens; a plant makes seeds.', say: 'What does reproduce mean?' },
      { id: 'respond', text: 'Living things <b>respond</b> to changes around them. A snail pulls into its shell when touched, and a plant grows towards light.', say: 'How does a plant respond to light?',
        fig: pic('lv-window', 'A potted plant leaning towards a sunny window') },
      { id: 'every', text: 'A living thing has <b>every characteristic</b>, not just one. A car moves and a fire gets bigger, but neither can reproduce, so they are not living.', say: 'Why is a car not living, even though it moves?' },
      { id: 'tricky', text: 'A <b>seed</b> is living: with water and air, it grows. A dry leaf <b>was once living</b>.', say: 'Is a seed living? How do you know?' },
      { id: 'observe', text: 'To find out, <b>observe</b>: look closely over some days. What you see is your <b>evidence</b>.', say: 'How can you find out if something is living?' },
    ],
    glossary: [
      { term: 'living thing', def: 'Something that needs food, air and water, grows, reproduces and responds. A cat and a tree are living things.' },
      { term: 'characteristic', def: 'Something that every one of a group has or does. Growing is a characteristic of living things.' },
      { term: 'reproduce', def: 'To make young ones or new plants. A hen lays eggs that hatch into chicks.' },
      { term: 'respond', def: 'To do something when there is a change around you. You blink in bright light.' },
      { term: 'observe', def: 'To look closely and notice what changes.' },
      { term: 'evidence', def: 'What you observed that shows something is true. The shoot is evidence that the seed is living.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'needs', ask: 'What does every living thing need to stay alive?', options: ['Food, air and water', 'Food and water only', 'Air and light only'], answer: 0,
        why: 'Every living thing needs food, air and water. Without them, it cannot stay alive.' },
      { type: 'choice', lesson: 'needs', ask: 'How does a plant get its food?', options: ['It makes its own food, using light', 'It eats the soil', 'It does not need food'], answer: 0,
        why: 'A plant makes its own food in its leaves, using light.' },
      { type: 'fill', lesson: 'do', template: 'A hen lays eggs, and chicks hatch out. This shows that living things {0}.', bank: ['reproduce', 'respond', 'grow'], answers: ['reproduce'],
        why: 'The hen made new chicks. Making young ones is reproducing.' },
      { type: 'choice', lesson: 'do', text: 'The leaves of a mimosa plant fold up when you touch them.', ask: 'Which characteristic is this?', options: ['Responding to a change', 'Growing', 'Reproducing'], answer: 0,
        why: 'The touch is a change. The leaves fold up in response.' },
      { type: 'sort', lesson: 'tricky', ask: 'Living or not living?', bins: ['Living', 'Not living'],
        items: [['a seed', 0], ['fire', 1], ['a fish', 0], ['a car', 1], ['a snail', 0], ['a rock', 1]],
        why: 'A seed, a fish and a snail can grow and reproduce. Fire, a car and a rock cannot.' },
      { type: 'choice', lesson: 'tricky', fig: pic('lv-car', 'A car driving along'), ask: 'A car moves. Why is it not living?', options: ['It cannot grow or reproduce', 'It is made of metal', 'It moves too fast'], answer: 0,
        why: 'Moving is only one characteristic. A car cannot grow or reproduce.' },
      { type: 'choice', lesson: 'tricky', fig: pic('lv-leaf', 'A tree with green leaves, and dry leaves falling to the ground'), ask: 'Which is true about the dry leaf on the ground?', options: ['It was once living', 'It is still living', 'It was never living'], answer: 0,
        why: 'The leaf was part of a living tree. Now it cannot grow, so it was once living.' },
      { type: 'choice', lesson: 'observe', ask: 'Mei wants to know if a bean seed is living. What should she do?', options: ['Plant it, water it, and observe it for some days', 'Shake it and listen', 'Poke it to see if it moves'], answer: 0,
        why: 'If the seed grows a root and a shoot, that is evidence that it is living.' },
    ],
    explain: [
      { q: 'Ali says a car is living because it moves. Is he right? Tell me why.',
        points: ['No, a car is not living.', 'Moving is only one characteristic.', 'A car cannot grow or reproduce.'],
        model: 'Ali is not right. A car moves, but moving is only one characteristic. A car cannot grow and cannot reproduce, so it is not living.' },
      { q: 'Siti says a seed is not living because it does not move or eat. Is she right? Tell me why.',
        points: ['No, a seed is living.', 'Given water and air, a seed grows into a young plant.', 'Growing is a characteristic of living things.'],
        model: 'Siti is not right. A seed is living. When it gets water and air, it grows a root and a shoot, and becomes a young plant. Growing is a characteristic of living things.' },
    ],
    simulate: [
      { title: 'Living or not living?', intro: 'Look at each picture. Check every characteristic, then decide.',
        screens: [
          { type: 'choice', fig: pic('lv-fish', 'A goldfish in a tank of water'), ask: 'Is the fish living?', options: ['Living', 'Not living'], answer: 0, cols: true,
            hint: 'Can a fish grow and reproduce?', why: 'A fish needs food, air and water. It grows and reproduces. It is living.' },
          { type: 'choice', fig: pic('lv-fire', 'A campfire burning on some logs'), ask: 'Is the fire living?', options: ['Living', 'Not living'], answer: 1, cols: true,
            hint: 'A fire gets bigger. Can it reproduce?', why: 'A fire gets bigger, but it cannot reproduce. It is not living.' },
          { type: 'choice', fig: pic('lv-seedstone', 'A bean seed and a stone, side by side'), ask: 'Which one is living?', options: ['The seed', 'The stone'], answer: 0, cols: true,
            hint: 'Which one can grow if you plant it?', why: 'The seed can grow into a plant. The stone cannot.' },
          { type: 'choice', fig: pic('lv-car', 'A car driving along'), ask: 'Is the car living?', options: ['Living', 'Not living'], answer: 1, cols: true,
            hint: 'It moves. But can it grow?', why: 'A car moves, but it cannot grow or reproduce. It is not living.' },
          { type: 'choice', fig: pic('lv-kittens', 'A mother cat with three small kittens'), ask: 'Are the kittens living?', options: ['Living', 'Not living'], answer: 0, cols: true,
            hint: 'Will the kittens grow?', why: 'The kittens will grow into cats, and one day have young ones. They are living.' },
          { type: 'choice', fig: pic('lv-leaf', 'A tree with green leaves, and dry leaves falling to the ground'), ask: 'What about the dry leaf?', options: ['Living now', 'Once living'], answer: 1, cols: true,
            hint: 'Where did it come from? Can it still grow?', why: 'The leaf was part of a living tree. Now it is dry, so it was once living.' },
        ] },
      { title: 'Which characteristic?', intro: 'Each living thing is showing one characteristic. Which one?',
        screens: [
          { type: 'choice', text: 'A kitten becomes a big cat.', ask: 'Which characteristic is this?', options: KINDS, answer: 0,
            hint: 'Is anything new made, or does the kitten change?', why: 'The kitten gets bigger. That is growing.' },
          { type: 'choice', text: 'A dog has four puppies.', ask: 'Which characteristic is this?', options: KINDS, answer: 1,
            hint: 'Are there new living things?', why: 'The dog made young ones. That is reproducing.' },
          { type: 'choice', text: 'You touch a hot cup, and you pull your hand away fast.', ask: 'Which characteristic is this?', options: KINDS, answer: 2,
            hint: 'What changed, and what did you do?', why: 'The hot cup is a change. Pulling away is how you respond.' },
          { type: 'choice', text: 'A rambutan tree makes fruit with seeds. The seeds grow into new trees.', ask: 'Which characteristic is this?', options: KINDS, answer: 1,
            hint: 'Does the tree make new living things?', why: 'Making seeds that become new trees is reproducing.' },
          { type: 'choice', text: 'A snail pulls into its shell when a bird comes near.', ask: 'Which characteristic is this?', options: KINDS, answer: 2,
            hint: 'What changed around the snail?', why: 'The bird coming near is a change. The snail responds by pulling in.' },
          { type: 'choice', text: 'A small seedling becomes a tall tree.', ask: 'Which characteristic is this?', options: KINDS, answer: 0,
            hint: 'Is anything new made, or does the seedling change?', why: 'The seedling gets bigger. That is growing.' },
        ] },
    ],
  });
})();
