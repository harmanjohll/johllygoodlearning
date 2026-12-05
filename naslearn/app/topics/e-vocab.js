/* NasLearn · English · Word meanings (Primary 2 vocabulary)
   Words that mean the same or almost the same (big, large, huge; happy,
   glad), with "synonym" named once; words that look alike but do not mean
   alike; opposites (hot and cold, open and shut; old has two opposites);
   working out a new word from clues in the sentence; words with two
   meanings (bat, bark, ring); compound words (sunflower, rainbow), always
   written as one word; un at the start means not, re at the start means again.
   Topic scenes (prefix voc): voc-elephant, voc-drinks, voc-doors, voc-rice,
   voc-bat, voc-ring, voc-sunflower, voc-sunflower2, voc-starfish.
   Small pictures for choice options: card(ICON.batFly, 'caption') and so on.
   Topic CSS: voc-card, voc-ico, voc-rows, voc-pairs, voc-look, voc-clue,
   voc-eq, voc-lbl. One widget of its own, registered here:
     voc-join  tap a first part, then a second part, to make one word */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('e-vocab', `
.voc-card{display:grid;justify-items:center;gap:6px;width:100%}
.voc-card .voc-ico{width:118px;max-width:100%;height:auto;margin:0}
.voc-card>span{font-size:17px;line-height:1.3}
.voc-rows{display:grid;gap:10px}
.voc-pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.voc-pair{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 6px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);font-size:20px}
.voc-pair svg{width:24px;height:12px;color:var(--subj);flex:none}
.voc-look{display:grid;gap:12px;justify-items:center}
.voc-look div{display:flex;gap:32px;font-size:30px;line-height:1.3}
.voc-look u{text-decoration:none;color:var(--subj);border-bottom:3px dashed var(--subj)}
.voc-clue{font-size:23px;line-height:1.75;text-align:center}
.voc-new{font-weight:700;color:var(--subj);border-bottom:3px dashed var(--subj)}
.voc-cl{background:var(--soft);border-radius:6px;padding:1px 5px;border-bottom:3px solid var(--subj)}
.voc-key{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;font-size:15.5px;color:var(--ink2);margin-top:10px}
.voc-eq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;font-size:22px}
.voc-eq span{padding:6px 12px;border-radius:10px;background:var(--paper);border:1.5px solid var(--line2)}
.voc-eq i{font-style:normal;font-weight:700;color:var(--ink3)}
.voc-eq b{color:var(--subj);font-size:26px}
.pic-svg .voc-lbl{font:700 15px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .voc-big{font:700 17px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .voc-op{font:700 30px var(--text);fill:var(--ink3);text-anchor:middle}
.pic-svg .voc-q{font:700 24px var(--text);fill:var(--shu);text-anchor:middle}
.voc-j{display:grid;gap:10px}
.voc-j-word{display:flex;justify-content:center;align-items:flex-end;min-height:64px;padding:8px 10px 10px;border-radius:12px;background:var(--bg2);font:700 34px/1.1 var(--text);color:var(--ink)}
.voc-j-word .a{color:var(--subj);border-bottom:3px solid var(--subj)}
.voc-j-word .b{border-bottom:3px solid var(--ink3)}
.voc-j-word .gap{display:inline-block;width:64px;height:40px;margin:0 3px;border:2px dashed var(--line2);border-radius:8px}
.voc-j-word.right{background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:inset 0 0 0 2px var(--ok)}
.voc-j-word.wrong{background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:inset 0 0 0 2px var(--shu)}
.voc-j-lab{font-size:14.5px;font-weight:700;color:var(--ink3);text-align:center;margin-top:2px}
.voc-j-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.voc-j-t{appearance:none;font:400 21px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:52px;padding:0 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.voc-j-t:active{transform:translateY(2px)}
.voc-j-t[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj);font-weight:700}
.voc-j.locked .voc-j-t{pointer-events:none}
.voc-j-note{font-size:16.5px;color:var(--ink2);text-align:center;min-height:26px}
.voc-j-found{font-size:15.5px;color:var(--ink2);text-align:center}
.voc-j-found b{color:var(--ink)}
@media (prefers-reduced-motion:reduce){.voc-j-t{transition:none}}
`);

  /* ---------- small pictures, each drawn in a 120 by 100 box ---------- */
  const ICON = {
    batFly: `<path class="dye" d="M58 42Q40 26 12 28Q18 38 16 48Q24 44 30 52Q36 46 42 54Q48 50 52 58Z"/>
      <path class="dye" d="M62 42Q80 26 108 28Q102 38 104 48Q96 44 90 52Q84 46 78 54Q72 50 68 58Z"/>
      <ellipse class="dye" cx="60" cy="52" rx="8" ry="13"/><circle class="dye" cx="60" cy="36" r="8"/>
      <path class="dye" d="M54 31l-1-9 5 6zM66 31l1-9-5 6z"/><circle class="kin" cx="57" cy="36" r="1.8"/><circle class="kin" cx="63" cy="36" r="1.8"/>`,
    batBall: `<g transform="translate(12 80) rotate(-40)"><path class="kin" d="M0-3H34V3H0Z"/><path class="ink" d="M0-3H34V3H0Z"/>
      <path class="kin" d="M32-9H98Q106-9 106 0Q106 9 98 9H32Z"/><path class="ink" d="M32-9H98Q106-9 106 0Q106 9 98 9H32Z"/></g>
      <circle class="shu" cx="98" cy="80" r="9"/><circle class="ink" cx="98" cy="80" r="9"/><path class="ink" d="M92 74q6 6 0 12M104 74q-6 6 0 12"/>`,
    dogBark: `<line class="ground" x1="8" y1="94" x2="112" y2="94"/><path class="ink" d="M22 58q-10-4-10-16"/>
      <path class="ink" d="M32 74l-2 19M42 76v17M54 76v17M64 72l3 21"/><ellipse class="dye" cx="46" cy="62" rx="26" ry="15"/>
      <circle class="dye" cx="76" cy="42" r="14"/><path class="dye" d="M84 35h11q6 0 6 5v3H84z"/><path class="dye" d="M84 48l14 6q-2 4-6 3l-10-3z"/>
      <path class="dye" d="M69 30q-9 4-7 17q7-2 9-11z"/><circle class="dot" cx="80" cy="38" r="2"/>
      <path class="ink" d="M105 38q5 6 0 12M111 33q8 11 0 22"/>`,
    treeBark: `<line class="ground" x1="8" y1="94" x2="112" y2="94"/><path class="fill" d="M45 94Q50 70 48 40H72Q70 70 75 94Z"/>
      <path class="ink" d="M55 56q-3 9 1 17M64 52q3 10-1 20M56 78q-2 7 1 14M67 76q2 7 0 14"/>
      <circle class="dye" cx="38" cy="32" r="16"/><circle class="dye" cx="82" cy="32" r="16"/><circle class="dye" cx="60" cy="24" r="21"/>`,
    ring: `<path class="kin" fill-rule="evenodd" d="M30 60a30 24 0 1 0 60 0a30 24 0 1 0-60 0ZM38 60a22 16 0 1 0 44 0a22 16 0 1 0-44 0Z"/>
      <ellipse class="ink" cx="60" cy="60" rx="30" ry="24"/><ellipse class="ink" cx="60" cy="60" rx="22" ry="16"/>
      <path class="shu" d="M48 30l12-14 12 14-12 10z"/><path class="ink" d="M48 30l12-14 12 14-12 10zM48 30h24"/>
      <path class="ink" d="M86 18l4-4M92 28h6M80 12v-6"/>`,
    bell: `<rect class="dye" x="55" y="6" width="10" height="14" rx="3"/>
      <path class="kin" d="M60 18C44 18 38 30 38 50L32 66H88L82 50C82 30 76 18 60 18Z"/><path class="ink" d="M60 18C44 18 38 30 38 50L32 66H88L82 50C82 30 76 18 60 18Z"/>
      <circle class="dot" cx="60" cy="73" r="5"/><path class="ink" d="M24 34q-8 12 0 24M15 28q-12 18 0 36M96 34q8 12 0 24M105 28q12 18 0 36"/>`,
  };
  const card = (icon, cap) => `<span class="voc-card"><svg class="pic-svg voc-ico" viewBox="0 0 120 100" aria-hidden="true">${icon}</svg><span>${cap}</span></span>`;
  const at = (x, y, k, svg) => `<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  const lbl = (x, y, t, cls) => `<text class="${cls || 'voc-lbl'}" x="${x}" y="${y}">${t}</text>`;
  const divide = '<line x1="170" y1="12" x2="170" y2="150" style="stroke:var(--line2);stroke-dasharray:3 5"/>';

  /* ---------- scenes ---------- */
  S.scene('voc-elephant', `<line class="ground" x1="14" y1="150" x2="326" y2="150"/>
    <path class="ink" d="M64 94q-12 8-10 26"/>
    <rect class="fill" x="80" y="110" width="20" height="40" rx="4"/><rect class="fill" x="150" y="110" width="20" height="40" rx="4"/>
    <ellipse class="fill" cx="126" cy="96" rx="64" ry="40"/>
    <rect class="fill" x="98" y="118" width="20" height="32" rx="4"/><rect class="fill" x="168" y="118" width="20" height="32" rx="4"/>
    <circle class="fill" cx="196" cy="74" r="32"/>
    <path class="fill" d="M214 88C232 100 236 120 230 138C229 144 238 146 240 140C246 118 242 96 224 76Z"/>
    <path class="dye" d="M186 52C162 50 156 80 164 98C172 108 188 100 192 86Z"/>
    <circle class="dot" cx="206" cy="66" r="2.6"/><path class="paper" d="M212 98q10 10 22 6q-10-2-16-10z"/>
    <path class="ink" d="M276 146q-16 2-22-8"/><ellipse class="fill" cx="292" cy="141" rx="16" ry="9"/>
    <circle class="fill" cx="309" cy="137" r="7"/><circle class="fill" cx="305" cy="129" r="4.5"/><circle class="dot" cx="312" cy="136" r="1.4"/>`);

  S.scene('voc-drinks', `<line class="ground" x1="14" y1="140" x2="326" y2="140"/>
    <path class="dye" d="M122 92Q146 92 146 110Q146 128 122 128V120Q138 120 138 110Q138 100 122 100Z"/>
    <path class="dye" d="M58 82H122V128Q122 140 110 140H70Q58 140 58 128Z"/>
    <path class="ink" d="M76 74q-7-9 0-18q7-9 0-18M90 74q-7-9 0-18q7-9 0-18M104 74q-7-9 0-18q7-9 0-18"/>
    <path class="paper" d="M206 66H270L262 140H214Z"/><path class="soft" d="M208.5 88H267.5L261.8 138H214.2Z"/>
    <rect class="paper" x="218" y="94" width="16" height="16" rx="3" transform="rotate(-14 226 102)"/>
    <rect class="paper" x="240" y="100" width="16" height="16" rx="3" transform="rotate(10 248 108)"/>
    <path class="ink" d="M256 44L246 128"/><path class="ink" d="M206 66H270L262 140H214Z"/>
    ${lbl(102, 164, 'Mum’s tea')}${lbl(238, 164, 'Ben’s drink')}`);

  S.scene('voc-doors', `<line class="ground" x1="10" y1="148" x2="330" y2="148"/>
    <rect class="soft" x="44" y="24" width="90" height="124"/><rect class="ink" x="44" y="24" width="90" height="124"/>
    <path class="ink" d="M58 148l20-16h40l14 16" opacity=".5"/>
    <path class="dye" d="M44 24L18 34V156L44 148Z"/><circle class="kin" cx="25" cy="94" r="4"/>
    <rect class="dye" x="206" y="24" width="90" height="124"/>
    <rect class="ink" x="218" y="38" width="66" height="42" rx="3"/><rect class="ink" x="218" y="92" width="66" height="44" rx="3"/>
    <circle class="kin" cx="285" cy="88" r="5"/>
    ${lbl(89, 168, 'open', 'voc-big')}${lbl(251, 170, '?', 'voc-q')}`);

  const bowl = (x, y, rice) => `${rice ? `<path class="paper" d="M${x - 19} ${y}Q${x} ${y - 16} ${x + 19} ${y}Z"/>` : ''}<path class="fill" d="M${x - 22} ${y}Q${x - 20} ${y + 20} ${x} ${y + 20}Q${x + 20} ${y + 20} ${x + 22} ${y}Z"/>`;
  S.scene('voc-rice', `<line class="ground" x1="14" y1="152" x2="326" y2="152"/>
    ${S.PERSON(84, 152, 1.08)}
    <rect class="paper" x="134" y="104" width="186" height="10" rx="3"/><path class="ink" d="M146 114V152M308 114V152"/>
    ${bowl(176, 84)}${bowl(226, 84)}${bowl(276, 84, true)}
    <path class="ink" d="M292 62l-12 22M300 64l-16 21"/>`);

  S.scene('voc-bat', `<circle class="kin" cx="24" cy="20" r="10"/><circle class="dot" cx="140" cy="16" r="1.6"/><circle class="dot" cx="120" cy="8" r="1.4"/>
    ${at(12, 6, 1.25, ICON.batFly)}${divide}${at(192, 10, 1.2, ICON.batBall)}
    ${lbl(87, 164, 'a bat that flies')}${lbl(255, 164, 'a bat to hit a ball')}`);

  S.scene('voc-ring', `${at(16, 10, 1.2, ICON.ring)}${divide}${at(186, 10, 1.2, ICON.bell)}
    ${lbl(88, 160, 'a ring you wear')}${lbl(258, 160, 'a bell can ring')}`);

  const sun = (x, y) => `${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180; return `<path class="ink" d="M${(x + 26 * Math.cos(r)).toFixed(1)} ${(y + 26 * Math.sin(r)).toFixed(1)}L${(x + 35 * Math.cos(r)).toFixed(1)} ${(y + 35 * Math.sin(r)).toFixed(1)}"/>`; }).join('')}<circle class="kin" cx="${x}" cy="${y}" r="20"/>`;
  const flower = (x, y) => `<path class="ink" d="M${x} ${y + 12}V${y + 50}"/><path class="dye" d="M${x} ${y + 38}q14-10 20-2q-10 8-20 2z"/>
    ${[0, 72, 144, 216, 288].map((a) => { const r = (a - 90) * Math.PI / 180; return `<circle class="shu" cx="${(x + 11 * Math.cos(r)).toFixed(1)}" cy="${(y + 11 * Math.sin(r)).toFixed(1)}" r="8"/>`; }).join('')}<circle class="kin" cx="${x}" cy="${y}" r="6"/>`;
  const bigFlower = (x, y) => `<path class="ink" d="M${x} ${y + 20}V${y + 64}"/><path class="dye" d="M${x} ${y + 50}q-16-12-24-2q12 10 24 2z"/>
    ${[...Array(12)].map((_, k) => { const r = k * 30 * Math.PI / 180; return `<ellipse class="kin" cx="${(x + 22 * Math.cos(r)).toFixed(1)}" cy="${(y + 22 * Math.sin(r)).toFixed(1)}" rx="9" ry="5" transform="rotate(${k * 30} ${(x + 22 * Math.cos(r)).toFixed(1)} ${(y + 22 * Math.sin(r)).toFixed(1)})"/>`; }).join('')}
    <circle class="dye" cx="${x}" cy="${y}" r="15"/><circle class="dot" cx="${x - 5}" cy="${y - 3}" r="1.6"/><circle class="dot" cx="${x + 5}" cy="${y + 2}" r="1.6"/><circle class="dot" cx="${x}" cy="${y + 6}" r="1.6"/>`;
  const sunflowerSum = (last) => `${sun(50, 64)}${lbl(50, 140, 'sun', 'voc-big')}${lbl(104, 76, '+', 'voc-op')}
    ${flower(156, 54)}${lbl(156, 140, 'flower', 'voc-big')}${lbl(212, 76, '=', 'voc-op')}
    ${bigFlower(278, 50)}${last}`;
  S.scene('voc-sunflower', sunflowerSum(lbl(278, 144, '?', 'voc-q')));
  S.scene('voc-sunflower2', sunflowerSum(lbl(278, 140, 'sunflower', 'voc-big')));

  const star = (cx, cy, R, r) => 'M' + [...Array(10)].map((_, k) => { const a = (-90 + 36 * k) * Math.PI / 180, d = k % 2 ? r : R; return `${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
  S.scene('voc-starfish', `<circle class="kin" cx="292" cy="30" r="15"/>
    <path class="soft" d="M10 52q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0V92H10Z"/>
    <path class="ink" d="M10 52q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".7"/>
    <line class="ground" x1="10" y1="156" x2="330" y2="156"/>
    <path class="dye" d="${star(140, 122, 36, 15)}"/>
    ${[[140, 98], [140, 108], [160, 116], [172, 112], [120, 116], [108, 112], [150, 134], [130, 134]].map(([x, y]) => `<circle class="kin" cx="${x}" cy="${y}" r="2"/>`).join('')}
    <path class="fill" d="M232 150q-6-26 22-30q28 4 22 30z"/><path class="ink" d="M254 150v-28M243 150l6-27M265 150l-6-27"/>
    ${[[50, 120], [70, 140], [300, 120], [210, 108], [90, 104]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.6"/>`).join('')}`);

  const PAIR_ARROW = '<svg viewBox="0 0 28 12" aria-hidden="true"><path d="M2 6h24M7 1L2 6l5 5M21 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const pairs = (list) => box(`<div class="voc-pairs">${list.map(([a, b]) => `<div class="voc-pair"><span>${a}</span>${PAIR_ARROW}<span>${b}</span></div>`).join('')}</div>`);
  const chips = (...rows) => box(`<div class="voc-rows">${rows.map((r) => `<div class="sx-chips">${r.map((w) => `<span>${w}</span>`).join('')}</div>`).join('')}</div>`);

  const ELEPHANT = pic('voc-elephant', 'A huge elephant stands next to a tiny mouse.');
  const BATS = pic('voc-bat', 'Two kinds of bat: an animal with wings that flies at night, and a wooden bat for hitting a ball.');
  const RINGS = pic('voc-ring', 'A gold ring with a red stone, and a bell that is ringing.');
  const BAT_FLY = card(ICON.batFly, 'a bat that flies');
  const BAT_BALL = card(ICON.batBall, 'a bat to hit a ball');
  const DOG_BARK = card(ICON.dogBark, 'the sound a dog makes');
  const TREE_BARK = card(ICON.treeBark, 'the hard outside of a tree');
  const RING_WEAR = card(ICON.ring, 'a ring you wear');
  const RING_BELL = card(ICON.bell, 'the sound of a bell');

  /* ---------- voc-join: make one word from two parts ----------
     cfg: first ['sun', 'rain'] (first parts), second ['flower', 'bow'] (second parts),
          want 'sunflower' (the word to make; a list if more than one will do),
          notes { word: 'message' } (said on Check when that word is made but is not wanted).
     Tap a first part, then a second part; tap a part again to take it back. The line under the
     tiles says what the two parts make. Words in WORDS are real; any other pair is not a word.
     In Play (cfg.free or ctx.free) nothing is marked: the line says what each word means, and
     the real words found are listed. */
  const WORDS = {
    sunflower: 'a tall flower with a big yellow face',
    sunshine: 'the light from the sun',
    sunfish: 'a big, flat fish that lives in the sea',
    rainbow: 'the colours you see in the sky after rain',
    raincoat: 'a coat that keeps the rain off',
    starfish: 'a sea animal shaped like a star',
    football: 'a ball you kick, or the game you play with it',
    seashell: 'the shell of a small sea animal, found on the beach',
    playground: 'a place outside where children play',
    teapot: 'a pot to make tea in',
    toothbrush: 'a brush to clean your teeth',
    unhappy: 'not happy', unkind: 'not kind', untidy: 'not tidy', unsafe: 'not safe', unwell: 'not well',
    repaint: 'paint again', retell: 'tell again', refill: 'fill again', replay: 'play again', redo: 'do again',
  };
  S.widget('voc-join', (host, cfg, ctx) => {
    const free = !!(cfg.free || ctx.free);
    const rows = [cfg.first || [], cfg.second || []];
    const want = [].concat(cfg.want || []).map((x) => String(x).toLowerCase());
    const pick = [null, null];
    const found = [];
    let mark = '', locked = false;
    const w = el('div', 'voc-j');
    w.innerHTML = `<div class="voc-j-word" aria-hidden="true"></div>
      <div class="voc-j-lab">First part</div><div class="voc-j-row" role="group" aria-label="First part"></div>
      <div class="voc-j-lab">Second part</div><div class="voc-j-row" role="group" aria-label="Second part"></div>
      <div class="voc-j-note" aria-live="polite"></div>${free ? '<div class="voc-j-found" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const word = w.querySelector('.voc-j-word'), note = w.querySelector('.voc-j-note'), fnd = w.querySelector('.voc-j-found');
    const rowEls = [...w.querySelectorAll('.voc-j-row')];
    rowEls.forEach((r, k) => { r.innerHTML = rows[k].map((p, i) => `<button type="button" class="voc-j-t" data-r="${k}" data-i="${i}" aria-pressed="false">${esc(p)}</button>`).join(''); });
    const part = (k) => (pick[k] == null ? '' : rows[k][pick[k]]);
    const made = () => (pick[0] != null && pick[1] != null ? part(0) + part(1) : '');
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    function paint() {
      rowEls.forEach((r, k) => r.querySelectorAll('.voc-j-t').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === pick[k]))));
      word.className = 'voc-j-word' + (mark ? ' ' + mark : '');
      word.innerHTML = [0, 1].map((k) => (pick[k] == null ? '<span class="gap"></span>' : `<span class="${k ? 'b' : 'a'}">${esc(part(k))}</span>`)).join('');
    }
    function tell() {
      const m = made();
      if (!m) {
        note.textContent = pick[0] == null && pick[1] == null ? 'Tap a first part, then a second part.'
          : pick[0] == null ? `The second part is ${part(1)}. Now tap a first part.` : `The first part is ${part(0)}. Now tap a second part.`;
        return;
      }
      note.textContent = `${cap(part(0))} and ${part(1)} make ${m}.` + (free ? (WORDS[m] ? ` It means ${WORDS[m]}.` : ' That is not a word we use.') : '');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.voc-j-t'); if (!b) return;
      const k = +b.dataset.r, i = +b.dataset.i;
      pick[k] = pick[k] === i ? null : i;
      mark = '';
      S.sfx('tap'); paint(); tell();
      const m = made();
      if (m && S.pref('readAloud', false)) S.speak(m);
      if (free && m && WORDS[m] && !found.includes(m)) {
        found.push(m);
        fnd.innerHTML = `${found.length} real ${found.length === 1 ? 'word' : 'words'} found: <b>${found.join(', ')}</b>`;
      }
      ctx.changed();
    });
    paint(); tell();
    return {
      speak: () => `First parts: ${rows[0].join(', ')}. Second parts: ${rows[1].join(', ')}.`,
      ready: () => !!made(),
      check() {
        const m = made();
        if (free) return { ok: true };
        if (want.includes(m)) { mark = 'right'; paint(); return { ok: true }; }
        mark = 'wrong'; paint();
        if (cfg.notes && cfg.notes[m]) return { ok: false, msg: cfg.notes[m] };
        if (WORDS[m]) return { ok: false, msg: `${cap(m)} is a real word, but it means ${WORDS[m]}. Look again at what you need.` };
        return { ok: false, msg: `${cap(m)} is not a word we use. Say the two parts together. Which pair makes a word you know?` };
      },
      retry() { mark = ''; paint(); tell(); },
      reveal() {
        rows[0].forEach((a, i) => rows[1].forEach((b, j) => { if (a + b === want[0]) { pick[0] = i; pick[1] = j; } }));
        mark = 'right'; paint(); tell();
      },
      lock(on) { locked = on; w.classList.toggle('locked', on); },
      destroy() {},
    };
  });

  window.Studio.topic({
    id: 'e-vocab', subject: 'english', title: 'Word meanings',
    unit: 'Words and sounds',
    blurb: 'Find words that mean almost the same, and words that mean the opposite. Work out new words from clues, and build words from two parts.',
    badge: { name: 'Word collector', glyph: 'words' },
    lessons: [
      {
        id: 'same', title: 'Same or almost the same', mins: 5,
        goal: 'Find a word that means the same, or almost the same, as another word.',
        screens: [
          { type: 'choice', fig: ELEPHANT, text: '“What a huge elephant,” says Mei.',
            ask: 'Which words mean almost the same as huge?', options: ['very big', 'very small', 'a hug'], answer: 0,
            wrong: { 1: 'Look at the elephant again. Is it small?', 2: 'Hug looks like huge, but it is a different word. A hug is something you give. What is the elephant like?' },
            hint: 'Look at the elephant. Then look at the mouse.',
            why: 'Huge means very big. The elephant is very big.' },
          { type: 'say', title: 'Same or almost the same',
            text: ['Some words mean the same, or almost the same. Big, large and huge all tell us something is big.', `Words like these are called ${term('synonyms')}.`],
            fig: chips(['big', 'large', 'huge'], ['happy', 'glad']) },
          { type: 'sort', ask: 'Does it mean almost the same as big?', bins: ['Same as big', 'Not the same'],
            items: [['large', 0], ['huge', 0], ['giant', 0], ['bag', 1], ['tiny', 1], ['small', 1]],
            hint: 'Say “a big box”. Then say the word in place of big. Does it still mean big?',
            why: 'Large, huge and giant all tell us something is big. Small and tiny are the other way. Bag only looks like big.' },
          { type: 'choice', text: '“I am glad you came to my party,” says Siti.', ask: 'Which word means the same as glad?',
            options: ['happy', 'sad', 'glass'], answer: 0, cols: true,
            wrong: { 1: 'Sad is how you feel when something goes wrong. Would Siti feel that when a friend comes to her party?', 2: 'Glass looks a little like glad, but a glass is a thing you drink from. How does Siti feel?' },
            hint: 'How do you feel when a friend comes to your party?',
            why: 'Glad means happy. Siti is happy that you came.' },
          { type: 'widget', ask: 'Tap two words that mean almost the same.',
            widget: { type: 'mark', text: 'The little puppy has a small ball.', answers: [1, 5], what: 'word', whats: 'words',
              notes: { the: 'The does not tell us anything about the puppy.', puppy: 'Puppy names an animal. Find two words that tell a size.', has: 'Has does not tell us a size.', a: 'A does not tell us a size.', ball: 'Ball names a thing. Find two words that tell a size.' } },
            hint: 'Two words tell you the size of something.',
            why: 'Little and small mean almost the same. The puppy is little, and the ball is small.' },
          { type: 'choice', text: 'Ben ran fast to catch the bus.', ask: 'Which word could take the place of fast?',
            options: ['quickly', 'slowly', 'last'], answer: 0, cols: true,
            wrong: { 1: 'Slowly is the other way round. Would Ben catch the bus if he ran slowly?', 2: 'Last looks like fast, but it means at the end. How did Ben run to catch the bus?' },
            hint: 'Put each word in place of fast. Does the sentence still mean the same?',
            why: 'Quickly means almost the same as fast. Ben ran quickly to catch the bus.' },
          { type: 'say', title: 'Check the meaning',
            text: 'Some words look alike but do not mean alike: fast and last, glad and glass. Put the word in the sentence. Does it mean the same?',
            fig: box('<div class="voc-look"><div><span>f<u>ast</u></span><span>l<u>ast</u></span></div><div><span><u>gla</u>d</span><span><u>gla</u>ss</span></div></div>') },
          { type: 'fill', text: 'Ravi felt sleepy after the long day.', template: 'He was so {0} that he went to bed early.', bank: ['tired', 'sleeping', 'slippery'], answers: ['tired'],
            wrong: { slippery: 'Slippery looks a little like sleepy, but it tells us about a wet floor. How did Ravi feel?', sleeping: 'If Ravi was sleeping, could he go to bed? Which word tells how he felt?' },
            ask: 'Which word means almost the same as sleepy?',
            hint: 'Which word tells how Ravi felt after a long day?',
            why: 'Tired means almost the same as sleepy. Ravi was tired, so he went to bed early.' },
          { type: 'write', fig: pic('cake', 'A big birthday cake with three candles'),
            ask: 'Write a sentence about the cake. Use a word that means the same as big.', need: [['large', 'huge', 'giant', 'enormous']], min: 3,
            short: 'Add a few more words about the cake.',
            example: 'Mum made a huge cake for my birthday.',
            hint: 'Think of the words that mean big. Use one of them.',
            why: 'Your word means the same as big, so it tells us the cake is big.' },
        ],
        takeaways: ['Some words mean the same, or almost the same: big, large, huge.', 'You can often swap one for the other, and the sentence still means the same.', 'Words that look alike may not mean alike. Check the meaning.'],
        say: { prompt: 'In your own words: what are words that mean almost the same? Give two.', ref: 'They are words we can swap and the meaning stays the same, like big and large, or happy and glad.' },
      },
      {
        id: 'opp', title: 'Opposites', mins: 5,
        goal: 'Find the opposite of a word: hot and cold, open and shut.',
        screens: [
          { type: 'choice', fig: pic('voc-drinks', 'Mum’s mug of tea has steam rising from it. Ben’s glass has ice in it.'),
            text: 'Mum’s tea is hot.', ask: 'What is Ben’s drink like?', options: ['cold', 'warm', 'hot'], answer: 0, cols: true,
            wrong: { 1: 'Warm is a little like hot. Look at the ice in Ben’s glass.', 2: 'Look again at Ben’s glass. Is his drink like Mum’s tea?' },
            hint: 'What is in Ben’s glass?',
            why: 'Ben’s drink is cold. Hot and cold mean the other way round.' },
          { type: 'say', title: 'Opposites',
            text: `Hot and cold are ${term('opposites')}. An opposite means the other way round: big and small, open and shut, full and empty.`,
            fig: pairs([['hot', 'cold'], ['big', 'small'], ['open', 'shut'], ['full', 'empty']]) },
          { type: 'sort', ask: 'Opposites, or almost the same?', bins: ['Opposites', 'Almost the same'],
            items: [['hot, cold', 0], ['big, large', 1], ['fast, slow', 0], ['happy, glad', 1], ['wet, dry', 0], ['little, small', 1]],
            hint: 'Is the second word the other way round, or nearly the same?',
            why: 'Hot and cold, fast and slow, wet and dry are opposites. Big and large, happy and glad, little and small mean almost the same.' },
          { type: 'choice', fig: pic('voc-doors', 'Two doors. The door on the left is open. The door on the right is closed.'),
            text: 'One door is open.', ask: 'The other door is …', options: ['shut', 'shout', 'wide'], answer: 0, cols: true,
            wrong: { 1: 'Shout looks like shut, but it means to call out in a loud voice. Look at the door.', 2: 'Wide tells us a door is very open. Is the other door open?' },
            hint: 'Could you walk through the other door?',
            why: 'The other door is shut. Open and shut are opposites.' },
          { type: 'widget', ask: 'Tap the two words that are opposites.',
            widget: { type: 'mark', text: 'My cup is full, but my bowl is empty.', answers: [3, 8], what: 'word', whats: 'words',
              notes: { my: 'My does not tell us what the cup or the bowl is like.', cup: 'Cup names a thing. Find two words that are the other way round.', is: 'Is joins the words. Look at the word after it.', but: 'But shows a change. Look at the words on each side of it.', bowl: 'Bowl names a thing. Find two words that are the other way round.' } },
            hint: 'One word tells about the cup. One tells about the bowl.',
            why: 'Full and empty are opposites. A full cup has lots in it. An empty bowl has nothing in it.' },
          { type: 'fill', template: 'Ben is tall. His baby brother is {0}.', bank: ['short', 'tall', 'long'], answers: ['short'],
            wrong: { tall: 'Tall is the same word again. Is a baby tall?', long: 'We say long for things like a rope or a snake. Which word is the other way round from tall?' },
            ask: 'Which word is the opposite of tall?',
            hint: 'Think of a baby next to a grown up.',
            why: 'Short is the opposite of tall. A baby is short.' },
          { type: 'choice', text: 'School starts at 7.30. Ali came at 7.45. He was not early.', ask: 'Which word is the opposite of early?',
            options: ['late', 'easy', 'soon'], answer: 0, cols: true,
            wrong: { 1: 'Easy looks like early, but it means not hard. Did Ali come before school started, or after?', 2: 'Soon means in a short time from now. Did Ali come before school started, or after?' },
            hint: 'Did Ali come before 7.30, or after it?',
            why: 'Ali was late. Early and late are opposites.' },
          { type: 'fill', text: 'Some words have two opposites.', template: 'Grandpa is old, but my baby sister is {0}. My shoes are old, but my bag is {1}.',
            bank: ['young', 'new', 'old'], answers: ['young', 'new'],
            wrong: { old: 'Old is the same word again. We need the other way round.', new: 'A baby is a person, not a thing. Which word tells us a person has not lived long?', young: 'A bag is a thing, not a person. Which word tells us a thing has just been made or bought?' },
            ask: 'Fill in both gaps.',
            hint: 'One gap is about a person. One gap is about a thing.',
            why: 'The opposite of old is young for a person, and new for a thing. The sentence tells you which.' },
          { type: 'write', fig: ELEPHANT, ask: 'Write a sentence about the elephant and the mouse. Use a pair of opposites.',
            need: [['big', 'large', 'huge', 'giant', 'heavy', 'tall'], ['small', 'little', 'tiny', 'light', 'short']], min: 4,
            short: 'Tell us about both animals.',
            example: 'The elephant is big, but the mouse is small.',
            hint: 'How is the elephant different from the mouse?',
            why: 'Your pair of opposites shows how different the two animals are.' },
        ],
        takeaways: ['An opposite means the other way round: hot and cold.', 'Big and small, open and shut, full and empty, early and late are opposites.', 'Old has two opposites: young for a person, new for a thing.'],
        say: { prompt: 'In your own words: what is an opposite? Give a pair.', ref: 'An opposite means the other way round, like hot and cold.' },
      },
      {
        id: 'clues', title: 'Clues in the sentence', mins: 5,
        goal: 'Work out a new word from the words around it, and pick the right meaning of a word like bat.',
        screens: [
          { type: 'choice', fig: pic('voc-rice', 'A boy stands next to a table with three bowls. Two are empty and one has rice in it.'),
            text: 'Ali was so famished that he ate three bowls of rice.', ask: 'What does famished mean?',
            options: ['very hungry', 'very full', 'very sleepy'], answer: 0,
            wrong: { 1: 'Ali was full after he ate. But he was famished before he ate. Why did he eat so much?', 2: 'Read it again. What did Ali do because he was famished?' },
            hint: 'Look at what Ali did. Why do people eat a lot of food?',
            why: 'Famished means very hungry. The clue is that he ate three bowls of rice.' },
          { type: 'say', title: 'Clues',
            text: `A new word? Look at the words around it. They are ${term('clues')} that help you work out what it means.`,
            fig: box('<div class="voc-clue">Ali was so <span class="voc-new">famished</span> that he <span class="voc-cl">ate three bowls of rice</span>.</div><div class="voc-key"><span class="voc-new">new word</span><span class="voc-cl">clue</span></div>') },
          { type: 'choice', text: 'The sun was scorching, so we sat in the shade of a tree.', ask: 'What does scorching mean?',
            options: ['very hot', 'very cold', 'very small'], answer: 0,
            wrong: { 1: 'If the sun felt cold, would we hide from it under a tree?', 2: 'Scorching does not tell us the size of the sun. Why did we sit in the shade?' },
            hint: 'Why do people sit in the shade on a sunny day?',
            why: 'Scorching means very hot. The clue is that we sat in the shade to keep cool.' },
          { type: 'widget', text: 'Here is a new word: timid.', ask: 'Tap the word that is the best clue to what timid means.',
            widget: { type: 'mark', text: 'The timid kitten hid under the bed when it saw us.', answers: [3], what: 'clue', whats: 'clues',
              notes: { The: 'The does not tell us what the kitten is like.', timid: 'Timid is the new word. Which word helps you work it out?', kitten: 'Kitten tells us who it is. What did the kitten do?', under: 'Under tells us where. What did the kitten do?', the: 'Read on. What did the kitten do?', bed: 'Bed tells us where. What did the kitten do?', when: 'Read on. What did the kitten do?', it: 'It means the kitten. What did the kitten do?', saw: 'Saw tells us what it noticed. What did the kitten do?', us: 'Us tells us who it saw. What did the kitten do?' } },
            hint: 'What did the kitten do when it saw us?',
            why: 'Hid is the best clue. A kitten that hides from people is timid.' },
          { type: 'choice', text: 'The timid kitten hid under the bed when it saw us.', ask: 'So what does timid mean?',
            options: ['shy and easily scared', 'angry', 'very sleepy'], answer: 0,
            wrong: { 1: 'An angry kitten might hiss. This kitten hid. Why do animals hide?', 2: 'A sleepy kitten might curl up. But this kitten hid when it saw us. Why?' },
            hint: 'Why would a kitten hide from people?',
            why: 'Timid means shy and easily scared. A timid kitten hides.' },
          { type: 'choice', text: '“A bat flew out of the cave at night.”', ask: 'Which bat is it?',
            options: [BAT_FLY, BAT_BALL], answer: 0, cols: true,
            wrong: { 1: 'That is a bat too. But can it fly out of a cave?' },
            hint: 'Look for the clue words: flew, cave, night.',
            why: 'It is the animal. The clue words flew and cave tell us.' },
          { type: 'say', title: 'Two meanings',
            text: 'Some words have two meanings. A bat can fly; a bat can also hit a ball. The other words in the sentence tell you which.',
            fig: BATS },
          { type: 'choice', text: '“The bark of the old tree feels rough.”', ask: 'Which bark is it?',
            options: [DOG_BARK, TREE_BARK], answer: 1, cols: true,
            wrong: { 0: 'A dog can bark. But this sentence is about a tree. Can a sound feel rough?' },
            hint: 'Find the clue words. What is the sentence about?',
            why: 'It is the hard outside of the tree. The clue words tree and rough tell us.' },
          { type: 'sort', fig: RINGS, ask: 'Which ring is it?', bins: ['You wear it', 'A sound'],
            items: [['Mum wears a gold ring.', 0], ['I heard the bell ring.', 1], ['The ring has a red stone.', 0], ['The phone will ring soon.', 1]],
            hint: 'Look for clue words in each sentence.',
            why: 'A ring you wear can be gold and have a stone. A bell and a phone ring with a sound.' },
        ],
        takeaways: ['A new word? Look at the words around it for clues.', 'Some words have two meanings, like bat, bark and ring.', 'The other words in the sentence tell you which meaning it is.'],
        say: { prompt: 'In your own words: how can you tell which bat a sentence means?', ref: 'Look at the other words in the sentence. If the bat flies, it is the animal. If it hits a ball, it is the bat for games.' },
      },
      {
        id: 'parts', title: 'Two words in one, un and re', mins: 5,
        goal: 'Join two words to make one word, and tell what un and re do at the start of a word.',
        screens: [
          { type: 'choice', fig: pic('voc-sunflower', 'A sun, and a flower, and then a tall yellow flower with a big round face.'),
            ask: 'Sun and flower join to name this flower. How do we write it?', options: ['sunflower', 'sun flower', 'flowersun'], answer: 0, cols: true,
            wrong: { 1: 'Here the two words join up to make one word. Look at the gap.', 2: 'Say it out loud: flowersun. The two parts are the wrong way round.' },
            hint: 'Which part comes first? Is there a gap?',
            why: 'Sunflower is one word, made of sun and flower. A sunflower is big and yellow, like the sun.' },
          { type: 'say', title: 'Two words in one',
            text: `Sun and flower make sunflower. Rain and bow make rainbow. A word made of two words is a ${term('compound word')}. We write it as one word.`,
            fig: box('<div class="voc-rows"><div class="voc-eq"><span>sun</span><i>+</i><span>flower</span><i>=</i><b>sunflower</b></div><div class="voc-eq"><span>rain</span><i>+</i><span>bow</span><i>=</i><b>rainbow</b></div></div>') },
          { type: 'widget', fig: pic('voc-starfish', 'A beach with the sea behind. On the sand is an animal shaped like a star, and a shell.'),
            ask: 'Join two words to name the animal on the sand.',
            widget: { type: 'voc-join', first: ['sun', 'star', 'foot'], second: ['ball', 'shine', 'fish'], want: 'starfish' },
            hint: 'What shape is the animal? Where does it live?',
            why: 'Star and fish make starfish. A starfish is a sea animal shaped like a star.' },
          { type: 'sort', ask: 'Is it made of two words?', bins: ['Two words in one', 'Just one word'],
            items: [['playground', 0], ['toothbrush', 0], ['teapot', 0], ['tiger', 1], ['purple', 1], ['window', 1]],
            hint: 'Can you split it into two words you know?',
            why: 'Play and ground, tooth and brush, tea and pot. Tiger, purple and window do not split into two words.' },
          { type: 'choice', text: 'Ravi dropped his ice cream. He was unhappy.', ask: 'What does unhappy mean?',
            options: ['not happy', 'very happy', 'happy again'], answer: 0,
            wrong: { 1: 'Ravi dropped his ice cream. Would he feel very happy?', 2: 'Look at the start of the word. Does un mean again?' },
            hint: 'Look at the start of the word. How would Ravi feel?',
            why: 'Unhappy means not happy. Un at the start of a word means not.' },
          { type: 'say', title: 'un and re',
            text: 'Un at the start of a word means not: unhappy means not happy. Re at the start means again: redo means do again.',
            fig: grid([['unkind', 'not kind'], ['untidy', 'not tidy'], ['refill', 'fill again'], ['retell', 'tell again']]) },
          { type: 'widget', ask: 'Make a word that means paint again.',
            widget: { type: 'voc-join', first: ['un', 're'], second: ['happy', 'paint', 'tidy'], want: 'repaint' },
            hint: 'Which start means again?',
            why: 'Re and paint make repaint. Re at the start means again.' },
          { type: 'sort', ask: 'Which goes at the start: un or re? Think: not, or again?', bins: ['un', 're'],
            items: [['kind', 0], ['fill', 1], ['safe', 0], ['tell', 1], ['well', 0], ['play', 1]],
            hint: 'Say the word both ways. Which one is a word you know?',
            why: 'Unkind, unsafe and unwell mean not kind, not safe and not well. Refill, retell and replay mean fill, tell and play again.' },
          { type: 'write', text: 'Ravi’s cup is empty. He wants more water.', starter: 'Ravi asks Mum to',
            ask: 'Finish the sentence. Use a word that means fill again.', need: [['refill']], min: 2,
            short: 'Add what Mum should fill again.',
            example: 'Ravi asks Mum to refill his cup.',
            hint: 'Think of the start that means again.',
            why: 'Refill means fill again. Re at the start means again.' },
        ],
        takeaways: ['Two words can join to make one word: sun and flower make sunflower.', 'Un at the start of a word means not: unkind means not kind.', 'Re at the start of a word means again: retell means tell again.'],
        say: { prompt: 'In your own words: what do un and re mean at the start of a word?', ref: 'Un means not, like unhappy. Re means again, like redo.' },
      },
    ],
    keyIdeas: [
      { id: 'same', text: 'Some words mean the <b>same</b>, or almost the same: big, large and huge; happy and glad.', say: 'Give a word that means almost the same as big.' },
      { id: 'look', text: 'Words that <b>look alike</b> may not mean alike. Fast and last look alike, but they mean different things.', say: 'Do fast and last mean the same?' },
      { id: 'opp', text: 'An <b>opposite</b> means the other way round: hot and cold, open and shut, full and empty.', say: 'What is the opposite of open?' },
      { id: 'clues', text: 'When you meet a new word, look for <b>clues</b> in the words around it.', say: 'How can you work out what a new word means?' },
      { id: 'two', text: 'Some words have <b>two meanings</b>. A bat can fly, and a bat can hit a ball. The sentence tells you which.', say: 'What are two meanings of bat?', fig: BATS },
      { id: 'join', text: 'Two words can join to make <b>one word</b>: sun and flower make sunflower. We write it with no gap.', say: 'Which two words make rainbow?' },
      { id: 'unre', text: '<b>Un</b> at the start of a word means not: unhappy. <b>Re</b> at the start means again: redo.', say: 'What does unkind mean?' },
    ],
    glossary: [
      { term: 'synonym', def: 'A word that means the same, or almost the same, as another word. Big and large.' },
      { term: 'opposite', def: 'A word that means the other way round. Hot is the opposite of cold.' },
      { term: 'clue', def: 'The words around a new word that help you work out what it means.' },
      { term: 'compound word', def: 'One word made from two words. Sun and flower make sunflower.' },
      { term: 'un and re', def: 'Un at the start of a word means not: unkind. Re at the start means again: retell.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'same', ask: 'Which word means almost the same as little?', options: ['small', 'big', 'litter'], answer: 0, cols: true,
        why: 'Little and small mean almost the same. Litter only looks like little.' },
      { type: 'fill', lesson: 'same', text: 'Mei was scared of the dark.', template: 'Mei was {0} of the dark.', bank: ['afraid', 'brave', 'scarf'], answers: ['afraid'],
        ask: 'Which word means almost the same as scared?',
        why: 'Afraid means almost the same as scared. Brave is the other way round, and scarf only looks like scared.' },
      { type: 'choice', lesson: 'opp', ask: 'What is the opposite of full?', options: ['empty', 'fall', 'heavy'], answer: 0, cols: true,
        why: 'Full and empty are opposites. Fall only looks like full.' },
      { type: 'fill', lesson: 'opp', template: 'The tap water is cold, but the soup is {0}.', bank: ['hot', 'cool', 'cold'], answers: ['hot'],
        ask: 'Which word is the opposite of cold?',
        why: 'Hot is the opposite of cold. Cool means almost the same as cold.' },
      { type: 'choice', lesson: 'clues', text: 'After the long run, Ben was so exhausted that he lay down to rest.', ask: 'What does exhausted mean?',
        options: ['very tired', 'very fast', 'very happy'], answer: 0,
        why: 'Exhausted means very tired. The clues are the long run and lying down to rest.' },
      { type: 'choice', lesson: 'clues', text: '“Can you hear the bell ring?”', ask: 'Which ring is it?',
        options: [RING_WEAR, RING_BELL], answer: 1, cols: true,
        why: 'It is a sound. The clue words hear and bell tell us.' },
      { type: 'widget', lesson: 'parts', ask: 'Make a word for a place where children play.',
        widget: { type: 'voc-join', first: ['play', 'sea', 'foot'], second: ['shell', 'ball', 'ground'], want: 'playground' },
        why: 'Play and ground make playground: a place outside where children play.' },
      { type: 'choice', lesson: 'parts', ask: 'What does retell mean?', options: ['tell again', 'not tell', 'tell a lie'], answer: 0, cols: true,
        why: 'Re at the start of a word means again, so retell means tell again.' },
    ],
    explain: [
      { q: 'Mei says large is the opposite of big. Is she right? Tell me why.',
        points: ['No, she is not right.', 'Large means almost the same as big.', 'The opposite of big is small, little or tiny.'],
        model: 'No, Mei is not right. Large means almost the same as big, so it is not the opposite. The opposite of big is small.' },
      { q: 'Read this: “Mei touched the bark of the tree. It felt rough.” Ali says bark here is the sound a dog makes. Is he right? Tell me why.',
        points: ['No, he is not right.', 'Here bark means the hard outside of a tree.', 'The clue words tree, touched and rough tell us.'],
        model: 'No. Here bark means the hard outside of a tree. The clue words are tree, touched and rough. You cannot touch a sound, so it is not a dog’s bark.' },
    ],
    simulate: [
      { title: 'Word joiner', intro: 'Tap a first part, then a second part. See what word you make.',
        widget: { type: 'voc-join', first: ['sun', 'rain', 'star', 'foot', 'un', 're'], second: ['flower', 'bow', 'fish', 'ball', 'happy', 'kind', 'paint', 'tell'] },
        prompts: ['Make the name of a tall yellow flower.', 'Make what you see in the sky after rain.', 'Make a word that means not kind.', 'How many real words can you find?'] },
      { title: 'Same or opposite?', intro: 'Read each question carefully. Does it ask for the same, or the opposite?',
        screens: [
          { type: 'choice', ask: 'Which word means almost the same as begin?', options: ['start', 'end', 'beg'], answer: 0, cols: true,
            wrong: { 1: 'End is the other way round from begin.', 2: 'Beg looks like the start of begin, but it means to ask for something.' },
            why: 'Begin and start mean almost the same.' },
          { type: 'choice', ask: 'What is the opposite of wet?', options: ['dry', 'damp', 'vet'], answer: 0, cols: true,
            wrong: { 1: 'Damp means a little wet. That is almost the same, not the other way round.', 2: 'Vet looks like wet, but a vet is a doctor for animals.' },
            why: 'Wet and dry are opposites.' },
          { type: 'choice', ask: 'Which word means almost the same as shout?', options: ['yell', 'whisper', 'shut'], answer: 0, cols: true,
            wrong: { 1: 'Whisper is the other way round from shout.', 2: 'Shut looks like shout, but it means close.' },
            why: 'Shout and yell mean almost the same.' },
          { type: 'choice', ask: 'What is the opposite of push?', options: ['pull', 'press', 'bush'], answer: 0, cols: true,
            wrong: { 1: 'Press is almost the same as push, not the other way round.', 2: 'Bush sounds like push, but a bush is a small tree.' },
            why: 'Push and pull are opposites.' },
          { type: 'choice', ask: 'Which word means almost the same as sick?', options: ['unwell', 'well', 'sock'], answer: 0, cols: true,
            wrong: { 1: 'Well is the other way round from sick.', 2: 'Sock looks like sick, but it is something you wear on your foot.' },
            why: 'Unwell means not well, which is almost the same as sick.' },
        ] },
      { title: 'Which meaning?', intro: 'Use the clues in each sentence.',
        screens: [
          { type: 'choice', text: '“The bat hit the ball over the fence.”', ask: 'Which bat is it?', options: [BAT_FLY, BAT_BALL], answer: 1, cols: true,
            wrong: { 0: 'That bat can fly. But can it hit a ball?' },
            why: 'It is the bat for hitting a ball. The clue words are hit and ball.' },
          { type: 'choice', text: '“The dog will bark if it hears a noise.”', ask: 'Which bark is it?', options: [DOG_BARK, TREE_BARK], answer: 0, cols: true,
            wrong: { 1: 'A tree has bark too. But this sentence is about a dog and a noise.' },
            why: 'It is the sound a dog makes. The clue words are dog and noise.' },
          { type: 'choice', text: '“Mum has a ring with a blue stone.”', ask: 'Which ring is it?', options: [RING_WEAR, RING_BELL], answer: 0, cols: true,
            wrong: { 1: 'A bell can ring. But can a sound have a stone?' },
            why: 'It is a ring you wear. The clue word is stone.' },
          { type: 'choice', text: 'Please turn on the light. It is dark in here.', ask: 'Which light is it?', options: ['a lamp that shines', 'not heavy'], answer: 0,
            wrong: { 1: 'Light can mean not heavy. But can you turn on something that is not heavy?' },
            why: 'Here light means a lamp that shines. The clue words are turn on and dark.' },
          { type: 'choice', text: 'The hawker centre was so crowded that we could not find a seat.', ask: 'What does crowded mean?',
            options: ['full of people', 'very quiet', 'very clean'], answer: 0,
            wrong: { 1: 'If it was quiet, would every seat be taken?', 2: 'A clean place can still have seats. Why could we not find one?' },
            why: 'Crowded means full of people. The clue is that we could not find a seat.' },
        ] },
    ],
  });
})();
