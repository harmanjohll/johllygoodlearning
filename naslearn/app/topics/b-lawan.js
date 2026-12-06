/* NasLearn · Malay · Kata berlawan (Primary 2 kosa kata)
   Opposites: two words whose meanings are opposite (besar dan kecil).
   Size and shape: besar dan kecil, panjang dan pendek, tinggi dan rendah,
   gemuk dan kurus. How things are: panas dan sejuk, berat dan ringan,
   penuh dan kosong, bersih dan kotor, baru dan lama, cepat dan perlahan.
   Doing words: buka dan tutup, naik dan turun, masuk dan keluar, datang
   dan pergi. Two opposites in one sentence with tetapi (Kotak ini berat
   tetapi kotak itu ringan), linking to Kata hubung without teaching it
   again.
   The mistakes it targets: a word that goes with it but is not its
   opposite (panas and api, besar and gajah, penuh and air), an opposite of
   another word (kecil for panjang, rendah for a pencil), mixing up naik and
   turun or masuk and keluar, and tetapi with the same word twice.
   Taken care of: tinggi is used only for things (a building, a tree), with
   rendah as its opposite; tinggi for people, where both pendek and rendah
   are heard, is left out. Lama is used only as old for things (a shoe); its
   other meaning, a long time, is left out. Cepat is paired with perlahan;
   lambat and laju are not offered as opposites.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic pictures (prefix lwn): a small drawing for every word in a pair
   (ICON), used in cards, in the pairs figure and in the scenes; scenes of an
   elephant and a mouse, pencils, a building and a house, a heavy box and a
   light pillow, a washing line, stairs, a window in the rain, a classroom
   door and a bus leaving its stop.
   Topic widgets:
     lwn-pasang  pairs to match: tap a word on the left, then its opposite on
                 the right. Each pair gets a number. In a lesson it marks
                 itself on Check; in Play (free) it says at once whether each
                 pair is a pair of opposites, with sets to choose from.
     lwn-tukar   Play only: choose a word, say its opposite, then tap Tukar
                 to see the picture change into its opposite. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('b-lawan', `
.lwn-nw{white-space:nowrap}
.pic-svg .lwn-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .lwn-lab{font:700 16px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .lwn-say{font:700 18px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .lwn-sign{font:700 11px var(--text);fill:var(--paper);text-anchor:middle}
.pic-svg .lwn-arrow{fill:none;stroke:var(--subj);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .lwn-water{fill:color-mix(in srgb,var(--subj) 32%,var(--paper))}
.pic-svg .lwn-mud{fill:var(--ink3)}
.pic-svg .lwn-gap{fill:color-mix(in srgb,var(--ink) 38%,var(--paper))}
.pic-svg .lwn-stone{fill:color-mix(in srgb,var(--ink3) 50%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .lwn-hot{fill:none;stroke:var(--shu);stroke-width:2.4;stroke-linecap:round}
.pic-svg .lwn-lace{fill:none;stroke:var(--paper);stroke-width:2.2;stroke-linecap:round}
.pic-svg .lwn-drop{fill:var(--subj)}
.pic-svg .lwn-rain{stroke:var(--ink3);stroke-width:2;stroke-linecap:round}
.pic-svg .lwn-dash{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 5;stroke-linecap:round}
.pic-svg .lwn-k :is(.ink,.fill,.dye,.paper,.lwn-stone,.ground,.lwn-lace,.lwn-hot){stroke-width:1.5}
.pic-svg .lwn-k .lwn-arrow{stroke-width:3}
.pic-svg.lwn-s :is(.ink,.fill,.dye,.paper,.lwn-stone,.ground,.lwn-lace,.lwn-hot){stroke-width:3.4}
.pic-svg.lwn-s .lwn-arrow{stroke-width:5.5}
.pic-svg.lwn-big :is(.ink,.fill,.dye,.paper,.lwn-stone,.ground,.lwn-lace,.lwn-hot){stroke-width:1.7}
.pic-svg.lwn-big .lwn-arrow{stroke-width:3.4}
.lwn-pairs{display:grid;gap:8px;width:100%;container-type:inline-size}
.lwn-pair{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 10px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);font-size:21px}
.lwn-pair b{font-weight:700;color:var(--subj)}
.lwn-side{display:flex;align-items:center;gap:8px;min-width:0}
.lwn-side.lwn-r{flex-direction:row-reverse}
.lwn-pair .pic-svg{width:42px;height:42px;flex:none;margin:0}
.lwn-pair .lwn-ar{width:26px;height:12px;color:var(--ink3);flex:none}
@container (max-width:300px){.lwn-pair{font-size:18px;gap:6px;padding:8px 6px}.lwn-side,.lwn-side.lwn-r{flex:1 1 0;flex-direction:column;gap:2px}.lwn-pair .pic-svg{width:38px;height:38px}}
.lwn-p{display:grid;gap:12px;width:100%}
.lwn-sets{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.lwn-set{appearance:none;font:700 17px var(--text);color:var(--ink2);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.lwn-set[aria-pressed=true]{color:var(--subj);border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.lwn-heads,.lwn-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.lwn-heads{font:700 14px var(--text);color:var(--ink3);text-align:center;margin-bottom:-4px}
.lwn-col{display:grid;gap:10px;align-content:start}
.lwn-card{appearance:none;position:relative;display:flex;align-items:center;gap:8px;width:100%;min-height:60px;padding:6px 10px 6px 6px;text-align:left;font:400 20px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.lwn-card:active{transform:translateY(2px)}
.lwn-card .pic-svg{width:42px;height:42px;flex:none;margin:0}
.lwn-card[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj)}
.lwn-card.paired{border-color:var(--subj)}
.lwn-tag{position:absolute;top:-9px;right:-7px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--subj);color:var(--paper);font:700 15px/1 var(--text)}
.lwn-card.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper));box-shadow:none}
.lwn-card.right .lwn-tag{background:var(--ok)}
.lwn-card.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper));box-shadow:none}
.lwn-card.wrong .lwn-tag{background:var(--shu)}
.lwn-note{min-height:1.5em;font-size:17px;line-height:1.4;color:var(--ink2);text-align:center}
.lwn-p.lock button,.lwn-t.lock button{pointer-events:none}
.lwn-t{display:grid;gap:12px;width:100%;justify-items:center}
.lwn-t-card{display:grid;justify-items:center;gap:4px;width:100%;padding:12px 12px 14px;border-radius:var(--radius);background:var(--bg2)}
.lwn-t-card .pic-svg{width:136px;height:136px;margin:0}
.lwn-t-word{font:700 30px/1.1 var(--text);color:var(--subj)}
.lwn-t-sent{font-size:20px;line-height:1.35;text-align:center}
.lwn-swap{appearance:none;display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:0 22px;border:1.5px solid var(--subj);border-radius:999px;background:var(--paper);color:var(--subj);font:700 18px var(--text);cursor:pointer;touch-action:manipulation}
.lwn-swap svg{width:20px;height:20px;flex:none}
.lwn-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.lwn-chip{appearance:none;font:700 17px var(--text);color:var(--ink2);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:46px;padding:0 15px;cursor:pointer;touch-action:manipulation}
.lwn-chip[aria-pressed=true]{color:var(--subj);border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
@media (prefers-reduced-motion: reduce){.lwn-card{transition:none}}
`);

  /* ---------- small drawings, one for each word (viewBox 0 0 80 80) ---------- */
  const f1 = (v) => Math.round(v * 10) / 10;
  /** An arrow from (x1, y1) to (x2, y2), with its head at the end. */
  function arrow(x1, y1, x2, y2, head) {
    const h = head || 12, a = Math.atan2(y2 - y1, x2 - x1), w = 0.5;
    const p = (s) => `${f1(x2 - h * Math.cos(a + s))} ${f1(y2 - h * Math.sin(a + s))}`;
    return `<path class="lwn-arrow" d="M${x1} ${y1}L${x2} ${y2}M${p(w)}L${x2} ${y2}L${p(-w)}"/>`;
  }
  const GL = '<line class="ground" x1="4" y1="75" x2="76" y2="75"/>';
  const pen = (x1, x2, y, h) => {
    const t = y - h / 2, b = y + h / 2;
    return `<rect class="shu" x="${x1}" y="${t}" width="9" height="${h}" rx="2"/><rect class="ink" x="${x1}" y="${t}" width="9" height="${h}" rx="2"/>`
      + `<rect class="dye" x="${x1 + 9}" y="${t}" width="${x2 - x1 - 27}" height="${h}"/>`
      + `<path class="paper" d="M${x2 - 18} ${t}L${x2} ${y}L${x2 - 18} ${b}Z"/><path class="dot" d="M${x2 - 6} ${f1(y - h / 6)}L${x2} ${y}L${x2 - 6} ${f1(y + h / 6)}Z"/>`;
  };
  const spark = (x, y, r) => `<path class="kin" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/>`;
  const SHIRT = '<path class="paper" d="M28 14L10 25L17 39L25 35V72H55V35L63 39L70 25L52 14Q40 22 28 14Z"/>';
  const SHOE = 'M10 62C10 50 16 44 26 44L36 36C44 42 52 46 62 48C70 50 72 56 72 62Z';
  const SOLE = '<path class="paper" d="M8 62H74V66Q74 70 70 70H12Q8 70 8 66Z"/>';
  const CATHEAD = '<path class="fill" d="M29 26L27 12L37 20ZM51 26L53 12L43 20Z"/><circle class="fill" cx="40" cy="32" r="13"/><circle class="dot" cx="35.5" cy="31" r="1.7"/><circle class="dot" cx="44.5" cy="31" r="1.7"/><path class="ink" d="M37.5 36q2.5 2 5 0"/>';
  const GLASS = 'M22 14H58L53 74H27Z';
  const STAIRS = '<path class="fill" d="M6 75H20V62H34V49H48V36H62V23H76V75Z"/>';
  const HOUSE = '<path class="fill" d="M34 44L54 26L74 44V75H34Z"/><rect class="lwn-gap" x="47" y="54" width="14" height="21"/>';
  const BUS = '<rect class="dye" x="6" y="46" width="38" height="22" rx="4"/><rect class="paper" x="9" y="50" width="9" height="9" rx="1.5"/><rect class="paper" x="21" y="50" width="8" height="7" rx="1.5"/><rect class="paper" x="32" y="50" width="8" height="7" rx="1.5"/><circle class="fill" cx="16" cy="69" r="5"/><circle class="fill" cx="35" cy="69" r="5"/>';
  const WAITER = '<circle class="paper" cx="68" cy="40" r="5.5"/><path class="ink" d="M68 46v15M68 61l-4 13M68 61l4 13M62 51h12"/>';
  const ICON = {
    besar: GL + '<circle class="dye" cx="40" cy="45" r="29"/><path class="ink" d="M13 38q27 14 54 0"/>',
    kecil: GL + '<circle class="dye" cx="40" cy="64" r="10.5"/><path class="ink" d="M30.5 61.5q9.5 5 19 0"/>',
    panjang: pen(4, 76, 40, 14),
    pendek: pen(20, 60, 40, 14),
    tinggi: GL + '<rect class="fill" x="26" y="6" width="28" height="69"/>'
      + [12, 24, 36, 48].map((y) => `<rect class="paper" x="31" y="${y}" width="6" height="7"/><rect class="paper" x="43" y="${y}" width="6" height="7"/>`).join('')
      + '<rect class="paper" x="36" y="62" width="8" height="13"/>',
    rendah: GL + '<path class="dye" d="M12 53L40 35L68 53Z"/><rect class="fill" x="18" y="53" width="44" height="22"/><rect class="paper" x="35" y="61" width="10" height="14"/><rect class="paper" x="22" y="58" width="8" height="7"/><rect class="paper" x="50" y="58" width="8" height="7"/>',
    gemuk: GL + '<path class="ink" d="M64 66q12-2 8-18"/><ellipse class="fill" cx="40" cy="58" rx="26" ry="17"/>' + CATHEAD,
    kurus: GL + '<path class="ink" d="M48 70q14 0 10-18"/><ellipse class="fill" cx="40" cy="58" rx="9" ry="17"/>' + CATHEAD,
    panas: '<path class="lwn-hot" d="M30 27q-5-6 0-11t0-11M41 27q-5-6 0-11t0-11M52 27q-5-6 0-11t0-11"/>'
      + '<ellipse class="paper" cx="40" cy="72" rx="29" ry="4.5"/><path class="ink" d="M58 42c11 0 11 16-2 16"/><path class="paper" d="M20 33H60L56 69H24Z"/><ellipse class="kin" cx="40" cy="36.5" rx="17" ry="2.6"/>',
    sejuk: `<path class="paper" d="${GLASS}"/><path class="lwn-water" d="M23.2 30H56.8L53 74H27Z"/>`
      + '<rect class="paper" x="28" y="34" width="11" height="11" rx="2" transform="rotate(-14 33.5 39.5)"/><rect class="paper" x="41" y="45" width="11" height="11" rx="2" transform="rotate(12 46.5 50.5)"/>'
      + `<path class="ink" d="${GLASS}"/><path class="ink" d="M47 32L57 6M69 12v16M61 20h16M63 14l12 12M75 14l-12 12"/>`,
    berat: GL + '<path class="lwn-stone" d="M8 75C6 56 18 38 38 37C58 36 74 52 72 75Z"/><path class="ink" d="M26 54q6-4 12-2M50 62q6-2 10 2" opacity=".6"/>',
    ringan: '<path class="fill" d="M64 9C74 30 61 54 30 64C38 44 47 26 64 9Z"/><path class="ink" d="M66 7L20 73M56 25l-9 1M51 34l-11 2M45 43l-11 2M39 51l-9 2"/><path class="ink" d="M8 30q4-3 8 0M10 42q4-3 8 0" opacity=".5"/>',
    penuh: `<path class="paper" d="${GLASS}"/><path class="lwn-water" d="M22.3 18H57.7L53 74H27Z"/><path class="ink" d="M24 19q4 2.5 8 0t8 0t8 0t8 0" opacity=".6"/><path class="ink" d="${GLASS}"/>`,
    kosong: `<path class="paper" d="${GLASS}"/><path class="ink" d="M29 22l3 40" opacity=".35"/>`,
    bersih: SHIRT + spark(68, 54, 6) + spark(12, 56, 5) + spark(66, 12, 4),
    kotor: SHIRT + '<circle class="lwn-mud" cx="33" cy="44" r="4.5"/><circle class="lwn-mud" cx="46" cy="55" r="5.5"/><circle class="lwn-mud" cx="35" cy="63" r="3.5"/><circle class="lwn-mud" cx="49" cy="40" r="2.5"/><circle class="lwn-mud" cx="18" cy="30" r="2.5"/><path class="lwn-mud" d="M44 59q2 7 0 10q-2-3 0-10z"/>',
    baru: `<path class="dye" d="${SHOE}"/>${SOLE}<path class="lwn-lace" d="M33 40l-3 7M39 43l-3 7M45 46l-3 7"/>` + spark(66, 30, 6) + spark(76, 42, 3.5) + spark(16, 34, 4),
    lama: `<path class="fill" d="${SHOE}"/><path class="paper" d="M8 62H50L72 69L70 73L48 67H12Q8 67 8 64Z"/><path class="ink" d="M8 62H74"/>`
      + '<rect class="paper" x="43" y="49" width="13" height="10" rx="1.5" transform="rotate(-8 49.5 54)"/><path class="ink" d="M20 50q4-3 8 0M24 56q4-3 8 0M33 40l-2 5M39 43l-2 5" opacity=".7"/>',
    cepat: '<path class="ink" d="M3 46h13M1 54h11M5 62h10" opacity=".7"/><path class="ink" d="M29 62l-13 9M52 62l15 8"/><ellipse class="fill" cx="40" cy="54" rx="19" ry="12"/><circle class="paper" cx="21" cy="50" r="4.5"/>'
      + '<ellipse class="fill" cx="56" cy="21" rx="4" ry="12" transform="rotate(-20 56 21)"/><ellipse class="fill" cx="64" cy="23" rx="4" ry="12" transform="rotate(10 64 23)"/><circle class="fill" cx="60" cy="40" r="10"/><circle class="dot" cx="63" cy="38" r="1.7"/><circle class="dot" cx="69.5" cy="41.5" r="1.3"/>',
    perlahan: GL + '<path class="lwn-dash" d="M2 71h9"/><path class="ink" d="M64 62l4-15M70 64l7-12"/><circle class="dot" cx="68" cy="46" r="2"/><circle class="dot" cx="77" cy="51" r="2"/>'
      + '<path class="fill" d="M12 74C12 66 18 62 26 62H62C70 62 74 68 74 74Z"/><circle class="dye" cx="38" cy="47" r="17"/><path class="lwn-lace" d="M38 47a4 4 0 1 1 4 4a8 8 0 1 1 8-8"/>',
    buka: GL + '<rect class="lwn-gap" x="22" y="8" width="34" height="67"/><path class="ink" d="M22 75V8H56V75"/><path class="dye" d="M56 8L71 2V70L56 75Z"/><circle class="kin" cx="67" cy="38" r="2.2"/>',
    tutup: GL + '<path class="ink" d="M22 75V8H56V75"/><rect class="dye" x="24" y="10" width="30" height="65"/><circle class="kin" cx="49" cy="44" r="2.4"/>',
    naik: STAIRS + arrow(12, 52, 52, 14),
    turun: STAIRS + arrow(62, 10, 22, 48),
    masuk: GL + HOUSE + arrow(4, 64, 53, 64, 10),
    keluar: GL + HOUSE + arrow(53, 64, 5, 64, 10),
    datang: GL + BUS + WAITER + arrow(8, 34, 52, 34, 10),
    pergi: GL + BUS + WAITER + arrow(52, 34, 8, 34, 10),
  };
  const ico = (w, cls) => (ICON[w] ? `<svg class="pic-svg${cls ? ' ' + cls : ''}" viewBox="0 0 80 80" aria-hidden="true">${ICON[w]}</svg>` : '');
  const place = (w, x, y, k) => `<g class="lwn-k" transform="translate(${x} ${y}) scale(${k})">${ICON[w]}</g>`;

  /* ---------- the pairs, with English for the help lines ---------- */
  const PAIRS = [['besar', 'kecil'], ['panjang', 'pendek'], ['tinggi', 'rendah'], ['gemuk', 'kurus'], ['panas', 'sejuk'], ['berat', 'ringan'], ['penuh', 'kosong'],
    ['bersih', 'kotor'], ['baru', 'lama'], ['cepat', 'perlahan'], ['buka', 'tutup'], ['naik', 'turun'], ['masuk', 'keluar'], ['datang', 'pergi']];
  const OPP = {};
  PAIRS.forEach(([a, b]) => { OPP[a] = b; OPP[b] = a; });
  const EN = { besar: 'big', kecil: 'small', panjang: 'long', pendek: 'short', tinggi: 'tall', rendah: 'low', gemuk: 'fat', kurus: 'thin', panas: 'hot', sejuk: 'cold',
    berat: 'heavy', ringan: 'light', penuh: 'full', kosong: 'empty', bersih: 'clean', kotor: 'dirty', baru: 'new', lama: 'old', cepat: 'fast', perlahan: 'slow',
    buka: 'open', tutup: 'close', naik: 'go up', turun: 'go down', masuk: 'go in', keluar: 'go out', datang: 'come', pergi: 'go',
    api: 'fire', gajah: 'elephant', matahari: 'sun', air: 'water', ais: 'ice', pintu: 'door', tangga: 'stairs' };
  const en = (w) => (EN[w] ? `${w} (${EN[w]})` : w);
  /** What a wrong pair shows, for pairs that need more than the plain message. */
  const NOTE = {
    'tinggi|pendek': ['Pendek di sini untuk pensel. Lihat bangunan dan rumah. Apakah lawan tinggi untuk bangunan?', 'Here pendek goes with the pencil. Look at the building and the house. For a building, what is the opposite of tall?'],
    'panjang|rendah': ['Rendah tidak memberitahu panjang. Lihat pensel. Apakah lawan panjang?', 'Rendah does not tell us how long something is. Look at the pencil. What is the opposite of long?'],
    'panas|api': ['Api memang panas. Tetapi api ialah nama benda, bukan lawan panas.', 'Fire is hot. But api names a thing; it is not the opposite of hot.'],
    'besar|gajah': ['Gajah memang besar. Tetapi gajah ialah nama haiwan, bukan lawan besar.', 'Elephants are big. But gajah names an animal; it is not the opposite of big.'],
    'buka|pintu': ['Kita membuka pintu. Tetapi pintu ialah nama benda, bukan lawan buka.', 'We open a door. But pintu names a thing; it is not the opposite of open.'],
    'naik|tangga': ['Kita naik tangga. Tetapi tangga ialah nama benda, bukan lawan naik.', 'We go up the stairs. But tangga names a thing; it is not the opposite of go up.'],
  };
  /** The message for a word on the left (a) matched with the wrong word on the right (b). */
  function pairParts(a, b) {
    const n = NOTE[`${a}|${b}`];
    if (n) return n;
    if (OPP[b]) return [`${cap(b)} ialah lawan ${OPP[b]}. Kita mahu lawan ${a}.`, `${cap(en(b))} is the opposite of ${en(OPP[b])}. We want the opposite of ${en(a)}.`];
    return [`${cap(b)} bukan kata berlawan untuk ${a}. Apakah lawan ${a}?`, `${cap(en(b))} is not the opposite of ${en(a)}. What is its opposite?`];
  }
  const pairNote = (a, b) => g(...pairParts(a, b));
  /* Pendek is a real opposite of tinggi for a person, so that pair is never called "not opposites". */
  const CONTEXT = { 'tinggi|pendek': true };

  /* ---------- lwn-pasang: tap a word, then its opposite ----------
     cfg: pairs [['besar', 'kecil'], ...] (left word, its opposite),
          extra ['api'] (cards on the right with no partner),
          wrong { 'panas|api': message } (said on Check for that pair),
          heads: false to hide the column heads,
          free: true (or ctx.free, in Play) to say at once whether each pair is right,
          sets [{ name, pairs, extra }] in Play: buttons to choose a set. */
  S.widget('lwn-pasang', (host, cfg, ctx) => {
    const free = !!(cfg.free || ctx.free);
    const sets = cfg.sets || [cfg];
    let si = 0, Lw = [], Rw = [], want = [], link = [], sel = null, marks = {}, locked = false;
    const root = el('div', 'lwn-p');
    root.innerHTML = `${sets.length > 1 ? `<div class="lwn-sets" role="group" aria-label="Pilih set">${sets.map((s, i) => `<button type="button" class="lwn-set" data-s="${i}" aria-pressed="false">${esc(s.name)}</button>`).join('')}</div>` : ''}
      ${cfg.heads === false ? '' : '<div class="lwn-heads" aria-hidden="true"><span>Kata</span><span>Lawannya</span></div>'}
      <div class="lwn-cols"><div class="lwn-col" role="group" aria-label="Kata"></div><div class="lwn-col" role="group" aria-label="Lawannya"></div></div>
      <div class="lwn-note" aria-live="polite"></div>`;
    host.appendChild(root);
    const cols = [...root.querySelectorAll('.lwn-col')], note = root.querySelector('.lwn-note'), setBtns = [...root.querySelectorAll('.lwn-set')];
    const tell = (ms, enText) => { note.innerHTML = g(ms, enText); };
    const card = (side, k, w) => `<button type="button" class="lwn-card" data-side="${side}" data-k="${k}" aria-pressed="false">${ico(w)}<span class="lwn-w">${esc(w)}</span><span class="lwn-tag" hidden></span></button>`;
    function load(i) {
      si = i;
      const s = sets[i];
      Lw = s.pairs.map((p) => p[0]); want = s.pairs.map((p) => p[1]);
      Rw = S.shuffled(want.concat(s.extra || []), Lw.join('|')).map(([w]) => w);
      link = new Array(Lw.length).fill(null); sel = null; marks = {};
      cols[0].innerHTML = Lw.map((w, k) => card(0, k, w)).join('');
      cols[1].innerHTML = Rw.map((w, k) => card(1, k, w)).join('');
      paint();
    }
    function setCard(b, n, on, mark, label) {
      const t = b.querySelector('.lwn-tag');
      t.hidden = n == null; t.textContent = n == null ? '' : String(n);
      b.classList.toggle('paired', n != null);
      b.classList.toggle('right', mark === 'right'); b.classList.toggle('wrong', mark === 'wrong');
      b.setAttribute('aria-pressed', String(!!on)); b.setAttribute('aria-label', label);
    }
    function paint() {
      [...cols[0].children].forEach((b, k) => {
        const r = link[k];
        setCard(b, r != null ? k + 1 : null, sel && sel.side === 0 && sel.k === k, marks[`0:${k}`], `${Lw[k]}${r != null ? `, pasangan ${k + 1}, dengan ${Rw[r]}` : ''}`);
      });
      [...cols[1].children].forEach((b, r) => {
        const k = link.indexOf(r);
        setCard(b, k >= 0 ? k + 1 : null, sel && sel.side === 1 && sel.k === r, marks[`1:${r}`], `${Rw[r]}${k >= 0 ? `, pasangan ${k + 1}, dengan ${Lw[k]}` : ''}`);
      });
      setBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === si)));
    }
    const unlink = (k) => { if (k < 0 || link[k] == null) return; delete marks[`0:${k}`]; delete marks[`1:${link[k]}`]; link[k] = null; };
    const allPaired = () => link.every((v) => v != null);
    function pairUp(lk, rk) {
      unlink(link.indexOf(rk)); unlink(lk);
      link[lk] = rk; sel = null;
      const a = Lw[lk], b = Rw[rk];
      if (free) {
        const ok = b === want[lk];
        marks[`0:${lk}`] = marks[`1:${rk}`] = ok ? 'right' : 'wrong';
        if (ok) tell(`${cap(a)} dan ${b} berlawan.`, `${cap(en(a))} and ${en(b)} are opposites.`);
        else {
          const [m, e] = pairParts(a, b);
          note.innerHTML = CONTEXT[`${a}|${b}`] ? g(m, e) : g(`${cap(a)} dan ${b} tidak berlawan. ${m}`, `${cap(en(a))} and ${en(b)} are not opposites. ${e}`);
        }
      } else if (allPaired()) tell(`Kamu memadankan ${a} dengan ${b}. Semua kata sudah ada pasangan.`, `You matched ${a} with ${b}. Every word has a partner now.`);
      else tell(`Kamu memadankan ${a} dengan ${b}.`, `You matched ${a} with ${b}.`);
    }
    root.addEventListener('click', (ev) => {
      if (locked) return;
      const sb = ev.target.closest('.lwn-set');
      if (sb) {
        load(+sb.dataset.s);
        tell(`Set ${sets[si].name}. Tekan satu kata, kemudian tekan lawannya.`, 'A new set. Tap a word, then tap its opposite.');
        S.sfx('tap'); if (ctx.changed) ctx.changed(); return;
      }
      const b = ev.target.closest('.lwn-card'); if (!b) return;
      const side = +b.dataset.side, k = +b.dataset.k, w = side ? Rw[k] : Lw[k];
      const li = side ? link.indexOf(k) : (link[k] != null ? k : -1);
      if (sel && sel.side === side && sel.k === k) {
        sel = null; tell(`Kamu tidak memilih ${w} lagi.`, `${cap(w)} is no longer chosen.`);
      } else if (sel && sel.side !== side) {
        pairUp(side ? sel.k : k, side ? k : sel.k);
      } else if (li >= 0) {
        const other = side ? Lw[li] : Rw[link[li]];
        unlink(li); sel = { side, k };
        tell(`${cap(w)} dan ${other} tidak berpasangan lagi. Tekan lawan ${w}.`, `${cap(w)} and ${other} are not a pair any more. Tap the opposite of ${w}.`);
      } else {
        sel = { side, k };
        tell(`Kamu memilih ${w}. Sekarang tekan lawannya di sebelah ${side ? 'kiri' : 'kanan'}.`, `You chose ${w}. Now tap its opposite on the ${side ? 'left' : 'right'}.`);
      }
      S.sfx('tap'); paint(); if (ctx.changed) ctx.changed();
      if (S.pref('readAloud', false)) S.speak(w);
    });
    // Enter on a card acts on that card, not on the lesson's Check button.
    root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    load(0);
    if (free && sets.length > 1) tell('Pilih satu set. Tekan satu kata, kemudian tekan lawannya.', 'Choose a set. Tap a word, then tap its opposite.');
    else tell('Tekan satu kata di sebelah kiri. Kemudian tekan lawannya di sebelah kanan.', 'Tap a word on the left. Then tap its opposite on the right.');
    return {
      speak: () => `Kata: ${Lw.join(', ')}. Lawannya: ${Rw.join(', ')}.`,
      ready: () => free || allPaired(),
      check() {
        if (free) return { ok: true };
        let first = -1, bad = 0;
        Lw.forEach((a, k) => {
          const ok = Rw[link[k]] === want[k];
          marks[`0:${k}`] = marks[`1:${link[k]}`] = ok ? 'right' : 'wrong';
          if (!ok) { bad++; if (first < 0) first = k; }
        });
        sel = null; paint();
        if (first < 0) { tell('Setiap kata dengan lawannya.', 'Each word is with its opposite.'); return { ok: true }; }
        tell(`${bad} pasangan belum betul.`, `${bad} ${bad === 1 ? 'pair is' : 'pairs are'} not right yet.`);
        const a = Lw[first], b = Rw[link[first]];
        return { ok: false, msg: (cfg.wrong && cfg.wrong[`${a}|${b}`]) || pairNote(a, b) };
      },
      retry() {
        Lw.forEach((a, k) => { if (marks[`0:${k}`] === 'wrong') unlink(k); });
        marks = {}; sel = null; paint();
        tell('Pasangan yang belum betul sudah dibuka. Cuba lagi.', 'The pairs that were not right are undone. Try again.');
      },
      reveal() {
        if (free) return;
        link = want.map((w) => Rw.indexOf(w)); sel = null; marks = {};
        link.forEach((r, k) => { marks[`0:${k}`] = marks[`1:${r}`] = 'right'; });
        paint(); tell('Inilah setiap kata dengan lawannya.', 'Here is each word with its opposite.');
      },
      lock(on) { locked = !!on; root.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- lwn-tukar: see a picture change into its opposite (Play) ---------- */
  const TUKAR = {
    besar: ['Bola ini besar.', 'This ball is big.'], kecil: ['Bola ini kecil.', 'This ball is small.'],
    panjang: ['Pensel ini panjang.', 'This pencil is long.'], pendek: ['Pensel ini pendek.', 'This pencil is short.'],
    tinggi: ['Bangunan ini tinggi.', 'This building is tall.'], rendah: ['Rumah ini rendah.', 'This house is low.'],
    gemuk: ['Kucing ini gemuk.', 'This cat is fat.'], kurus: ['Kucing ini kurus.', 'This cat is thin.'],
    panas: ['Teh ini panas.', 'This tea is hot.'], sejuk: ['Air sirap ini sejuk.', 'This rose syrup is cold.'],
    berat: ['Batu ini berat.', 'This stone is heavy.'], ringan: ['Bulu burung ini ringan.', 'This feather is light.'],
    penuh: ['Gelas ini penuh.', 'This glass is full.'], kosong: ['Gelas ini kosong.', 'This glass is empty.'],
    bersih: ['Baju ini bersih.', 'This shirt is clean.'], kotor: ['Baju ini kotor.', 'This shirt is dirty.'],
    baru: ['Kasut ini baru.', 'This shoe is new.'], lama: ['Kasut ini lama.', 'This shoe is old.'],
    cepat: ['Arnab berlari cepat.', 'The rabbit runs fast.'], perlahan: ['Siput bergerak perlahan.', 'The snail moves slowly.'],
    buka: ['Pintu ini terbuka.', 'This door is open.'], tutup: ['Pintu ini tertutup.', 'This door is closed.'],
    naik: ['Ali naik tangga.', 'Ali goes up the stairs.'], turun: ['Ali turun tangga.', 'Ali goes down the stairs.'],
    masuk: ['Ali masuk ke dalam rumah.', 'Ali goes into the house.'], keluar: ['Ali keluar dari rumah.', 'Ali goes out of the house.'],
    datang: ['Bas itu datang.', 'The bus is coming.'], pergi: ['Bas itu pergi.', 'The bus is going away.'],
  };
  const SWAP_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h13M12.5 3.5L16 7l-3.5 3.5M17 13H4M7.5 9.5L4 13l3.5 3.5"/></svg>';
  S.widget('lwn-tukar', (host) => {
    let pi = 0, side = 0, locked = false;
    const t = el('div', 'lwn-t');
    t.innerHTML = `<div class="lwn-t-card"><div class="lwn-t-pic"></div><div class="lwn-t-word"></div><p class="lwn-t-sent"></p></div>
      <button type="button" class="lwn-swap" data-swap>${SWAP_SVG}<span>Tukar</span></button>
      <div class="lwn-note" aria-live="polite"></div>
      <div class="lwn-chips" role="group" aria-label="Pilih satu kata">${PAIRS.map(([a], i) => `<button type="button" class="lwn-chip" data-i="${i}" aria-pressed="false">${a}</button>`).join('')}</div>`;
    host.appendChild(t);
    const picBox = t.querySelector('.lwn-t-pic'), word = t.querySelector('.lwn-t-word'), sent = t.querySelector('.lwn-t-sent'), note = t.querySelector('.lwn-note');
    const chips = [...t.querySelectorAll('.lwn-chip')];
    const cur = () => PAIRS[pi][side], other = () => PAIRS[pi][1 - side];
    function paint() {
      const w = cur(), s = TUKAR[w];
      picBox.innerHTML = `<svg class="pic-svg lwn-big" viewBox="0 0 80 80" role="img" aria-label="${esc(s[0])}">${ICON[w]}</svg>`;
      word.textContent = w;
      sent.innerHTML = g(s[0], s[1]);
      chips.forEach((c, i) => c.setAttribute('aria-pressed', String(i === pi)));
    }
    t.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('.lwn-chip'), sw = ev.target.closest('[data-swap]');
      if (c) {
        pi = +c.dataset.i; side = 0;
        note.innerHTML = g(`Ini ${cur()}. Apakah lawannya? Sebut dahulu, kemudian tekan Tukar.`, `This is ${en(cur())}. What is its opposite? Say it first, then tap Tukar.`);
      } else if (sw) {
        side = 1 - side;
        note.innerHTML = g(`${cap(cur())} ialah lawan ${other()}.`, `${cap(en(cur()))} is the opposite of ${en(other())}.`);
      } else return;
      S.sfx('tap'); paint();
      if (S.pref('readAloud', false)) S.speak(`${cur()}. ${TUKAR[cur()][0]}`);
    });
    t.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    paint();
    note.innerHTML = g('Ini besar. Apakah lawannya? Sebut dahulu, kemudian tekan Tukar.', 'This is big. What is its opposite? Say it first, then tap Tukar.');
    return {
      speak: () => `${cur()}. ${TUKAR[cur()][0]}`,
      ready: () => true,
      check: () => ({ ok: true }),
      retry() {},
      reveal() {},
      lock(on) { locked = !!on; t.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- figures ---------- */
  const AR = '<svg class="lwn-ar" viewBox="0 0 28 12" aria-hidden="true"><path d="M2 6h24M7 1L2 6l5 5M21 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /** Pairs of opposites, each word with its little picture. */
  const pairs = (list) => box(`<div class="lwn-pairs">${list.map(([a, b]) => `<div class="lwn-pair"><span class="lwn-side">${ico(a)}<b>${a}</b></span>${AR}<span class="lwn-side lwn-r">${ico(b)}<b>${b}</b></span></div>`).join('')}</div>`);

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="lwn-name" x="${x}" y="168">${t}</text>`;
  const lab = (x, y, t) => `<text class="lwn-lab" x="${x}" y="${y}">${t}</text>`;
  const drop = (x, y) => `<path class="lwn-drop" d="M${x} ${y}q-3 6 0 8q3-2 0-8z"/>`;
  /** Two drawings side by side, each with a label under it. */
  const duo = (a, b, la, lb) => place(a, 36, 4, 1.6) + place(b, 176, 4, 1.6) + lab(100, 158, la) + lab(240, 158, lb);

  S.scene('lwn-gajah', GR
    + '<rect class="fill" x="84" y="110" width="16" height="40"/><rect class="fill" x="106" y="110" width="16" height="40"/><rect class="fill" x="146" y="110" width="16" height="40"/><rect class="fill" x="168" y="110" width="16" height="40"/>'
    + '<path class="ink" d="M187 88q13 4 9 22"/><ellipse class="fill" cx="130" cy="94" rx="60" ry="36"/>'
    + '<path class="fill" d="M46 88c-10 14-10 34-2 50c3 5 10 3 9-2c-6-13-5-26 3-38z"/><circle class="fill" cx="70" cy="78" r="28"/>'
    + '<path class="fill" d="M80 56c22-8 38 6 32 30c-4 14-20 16-30 8z"/><circle class="dot" cx="60" cy="72" r="2.6"/><path class="paper" d="M54 98q-5 9 2 13q2-6 6-9z"/>'
    + '<path class="ink" d="M246 142q-16 2-20-10"/><ellipse class="fill" cx="262" cy="140" rx="18" ry="10"/><path class="fill" d="M274 131c8 0 15 5 17 9c-4 3-10 5-17 4z"/>'
    + '<circle class="fill" cx="273" cy="128" r="6"/><circle class="dot" cx="281" cy="135" r="1.6"/><circle class="dot" cx="291" cy="140" r="1.8"/>'
    + nm(130, 'gajah') + nm(264, 'tikus'));
  S.scene('lwn-pensel', pen(30, 300, 58, 22) + pen(30, 140, 118, 22) + lab(170, 30, 'panjang') + lab(166, 124, '?'));
  S.scene('lwn-bangunan', GR + '<rect class="fill" x="68" y="14" width="74" height="136"/>'
    + [0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2].map((c) => `<rect class="paper" x="${78 + c * 20}" y="${24 + r * 15}" width="11" height="9"/>`).join('')).join('')
    + '<rect class="paper" x="96" y="130" width="18" height="20"/>'
    + '<path class="dye" d="M196 106L246 76L296 106Z"/><rect class="fill" x="206" y="106" width="80" height="44"/><rect class="paper" x="238" y="122" width="16" height="28"/>'
    + '<rect class="paper" x="214" y="116" width="15" height="12"/><rect class="paper" x="263" y="116" width="15" height="12"/>'
    + nm(105, 'bangunan') + nm(246, 'rumah'));
  S.scene('lwn-kucing', duo('gemuk', 'kurus', 'gemuk', '?'));
  S.scene('lwn-minum', duo('panas', 'sejuk', 'teh', 'sirap'));
  S.scene('lwn-gelas', duo('penuh', 'kosong', 'Ali', 'Siti'));
  S.scene('lwn-kasut', duo('baru', 'lama', 'baru', '?'));
  S.scene('lwn-lumba', duo('cepat', 'perlahan', 'arnab', 'siput'));
  S.scene('lwn-bola', duo('besar', 'kecil', 'abang', 'saya'));
  S.scene('lwn-angkat', GR + P(100, FLOOR, 1)
    + '<rect class="fill" x="70" y="102" width="60" height="40" rx="3"/><path class="ink" d="M70 112h60M100 102v10"/><text class="lwn-name" x="100" y="132">buku</text>'
    + drop(80, 74) + drop(121, 70) + '<path class="ink" d="M62 96l-9-4M138 96l9-4" opacity=".6"/>'
    + P(240, FLOOR, 1, { hair: 'long', armUp2: true })
    + '<rect class="paper" x="256" y="56" width="54" height="30" rx="12"/><path class="ink" d="M264 66q19 6 38 0" opacity=".5"/><path class="ink" d="M318 52l8-4M320 64h9" opacity=".6"/>'
    + nm(100, 'Ali') + nm(240, 'Siti'));
  S.scene('lwn-baju', GR + '<path class="ink" d="M24 150V24M316 150V24"/><path class="ink" d="M24 30Q170 46 316 30"/>'
    + place('kotor', 52, 18, 1.5) + place('bersih', 188, 18, 1.5)
    + '<rect class="dye" x="91" y="34" width="6" height="12" rx="2"/><rect class="dye" x="117" y="35" width="6" height="12" rx="2"/><rect class="dye" x="227" y="35" width="6" height="12" rx="2"/><rect class="dye" x="253" y="34" width="6" height="12" rx="2"/>'
    + lab(112, 146, 'kotor') + lab(248, 146, '?'));
  const STEPS = 'M30 150H52V132H74V114H96V96H118V78H140V60H200V78H222V96H244V114H266V132H288V150Z';
  S.scene('lwn-tangga', `<path class="fill" d="${STEPS}"/>` + GR
    + P(85, 114, 0.62) + P(255, 114, 0.62, { hair: 'long' })
    + arrow(22, 128, 60, 92) + arrow(280, 92, 318, 128)
    + nm(85, 'Ali') + nm(255, 'Siti'));
  S.scene('lwn-tingkap', GR
    + '<rect class="soft" x="70" y="26" width="110" height="88"/><path class="soft" d="M84 52c0-10 10-16 20-13 4-9 19-10 26-1 11-3 21 6 18 14z" style="fill:var(--paper)"/>'
    + [[92, 64], [114, 78], [138, 62], [160, 74], [100, 94], [128, 98], [154, 96]].map(([x, y]) => `<path class="lwn-rain" d="M${x} ${y}l-3 9"/>`).join('')
    + '<rect class="ink" x="70" y="26" width="110" height="88"/><path class="paper" d="M70 26L46 34V108L70 114Z"/><path class="paper" d="M180 26L204 34V108L180 114Z"/>'
    + '<rect class="fill" x="62" y="114" width="126" height="8" rx="2"/>'
    + drop(98, 128) + drop(124, 134) + drop(150, 127) + '<ellipse class="lwn-water" cx="125" cy="148" rx="48" ry="4"/>'
    + P(276, FLOOR, 1.1, { hair: 'long', armUp: true })
    + '<path class="paper" d="M256 10H300A10 10 0 0 1 310 20V32A10 10 0 0 1 300 42H286L278 56L276 42H256A10 10 0 0 1 246 32V20A10 10 0 0 1 256 10Z"/><text class="lwn-say" x="278" y="32">…</text>'
    + nm(276, 'emak'));
  S.scene('lwn-kelas', GR + '<rect class="fill" x="24" y="56" width="150" height="94"/><path class="dye" d="M14 58H184L172 38H26Z"/>'
    + '<rect class="paper" x="40" y="68" width="70" height="22" rx="3"/><text class="lwn-name" x="75" y="84">Kelas 2A</text>'
    + '<rect class="paper" x="40" y="102" width="34" height="26"/><rect class="lwn-gap" x="122" y="96" width="34" height="54"/><path class="dye" d="M156 96L170 90V146L156 150Z"/>'
    + P(238, FLOOR, 0.95, { run: true }) + arrow(190, 70, 316, 70));
  S.scene('lwn-bas', GR + '<path class="ink" d="M304 150V40"/><rect class="dye" x="286" y="26" width="36" height="22" rx="4"/><text class="lwn-sign" x="304" y="41">BAS</text>'
    + P(270, FLOOR, 0.95, { hair: 'long', armUp: true })
    + '<rect class="dye" x="24" y="74" width="146" height="62" rx="10"/><rect class="paper" x="30" y="84" width="26" height="24" rx="3"/>'
    + [64, 94, 124].map((x) => `<rect class="paper" x="${x}" y="84" width="24" height="20" rx="3"/>`).join('')
    + '<circle class="fill" cx="58" cy="136" r="12"/><circle class="dot" cx="58" cy="136" r="3.5"/><circle class="fill" cx="140" cy="136" r="12"/><circle class="dot" cx="140" cy="136" r="3.5"/>'
    + '<circle class="soft" cx="184" cy="128" r="7"/><circle class="soft" cx="198" cy="120" r="9"/><circle class="soft" cx="214" cy="126" r="6"/>'
    + arrow(150, 56, 36, 56) + nm(270, 'Siti'));

  const GAJAH = pic('lwn-gajah', 'Seekor gajah berdiri di sebelah seekor tikus.');
  const PENSEL = pic('lwn-pensel', 'Dua batang pensel. Pensel yang di atas panjang. Pensel yang di bawah ditanda dengan tanda soal.');
  const BANGUNAN = pic('lwn-bangunan', 'Sebuah bangunan tinggi di sebelah sebuah rumah.');
  const KUCING = pic('lwn-kucing', 'Dua ekor kucing. Kucing pertama gemuk. Kucing kedua ditanda dengan tanda soal.');
  const MINUM = pic('lwn-minum', 'Secawan teh dengan wap. Segelas air sirap dengan ais.');
  const ANGKAT = pic('lwn-angkat', 'Ali mengangkat sebuah kotak buku dan berpeluh. Siti mengangkat sebiji bantal dengan satu tangan.');
  const GELAS = pic('lwn-gelas', 'Gelas Ali penuh dengan air. Gelas Siti tiada air.');
  const BAJU = pic('lwn-baju', 'Dua helai baju di ampaian. Baju pertama ada lumpur. Baju kedua sudah dibasuh.');
  const KASUT = pic('lwn-kasut', 'Dua kasut. Kasut pertama berkilat. Kasut kedua koyak dan bertampal.');
  const TANGGA = pic('lwn-tangga', 'Tangga. Ali di sebelah kiri dengan anak panah ke atas. Siti di sebelah kanan dengan anak panah ke bawah.');
  const TINGKAP = pic('lwn-tingkap', 'Tingkap terbuka. Di luar hujan. Air hujan menitis ke lantai. Emak berdiri di sebelah kanan.');
  const KELAS = pic('lwn-kelas', 'Bilik Kelas 2A dengan pintu terbuka. Seorang murid berlari dengan anak panah menjauhi pintu kelas.');
  const BAS = pic('lwn-bas', 'Siti di perhentian bas. Bas bergerak menjauhi Siti. Anak panah menunjuk jauh dari Siti.');
  const LUMBA = pic('lwn-lumba', 'Seekor arnab berlari dengan garis laju. Seekor siput bergerak.');

  /* ---------- the topic ---------- */
  const MATCH = g('Padankan setiap kata dengan lawannya.', 'Match each word to its opposite.');
  const MATCH_HINT = g('Tekan satu kata di sebelah kiri. Kemudian tekan lawannya di sebelah kanan.', 'Tap a word on the left. Then tap its opposite on the right.');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');

  window.Studio.topic({
    id: 'b-lawan', subject: 'malay', title: 'Kata berlawan',
    unit: 'Kosa kata',
    blurb: g('Kenali kata berlawan seperti besar dan kecil, panas dan sejuk, buka dan tutup. Gunakan dua kata berlawan dalam satu ayat.',
      'Meet opposites such as big and small, hot and cold, open and close. Use two opposites in one sentence.'),
    badge: { name: 'Pakar kata berlawan', glyph: 'mix' },
    lessons: [
      {
        id: 'besar', title: 'Besar dan kecil', mins: 5,
        goal: g('Kenali kata berlawan untuk saiz: besar dan kecil, panjang dan pendek, tinggi dan rendah, gemuk dan kurus.', 'Know opposites for size: big and small, long and short, tall and low, fat and thin.'),
        screens: [
          { type: 'choice', fig: GAJAH, text: g('Gajah itu besar.', 'The elephant is big.'),
            ask: g('Bagaimanakah saiz tikus itu?', 'How big is the mouse?'),
            options: ['kecil', 'besar'], answer: 0, cols: true,
            wrong: { 1: g('Bandingkan tikus dengan gajah. Adakah saiznya sama?', 'Compare the mouse with the elephant. Are they the same size?') },
            hint: g('Lihat tikus di sebelah gajah.', 'Look at the mouse next to the elephant.'),
            why: g('Tikus itu kecil. Gajah itu besar.', 'The mouse is small. The elephant is big.') },
          { type: 'say', title: 'Kata berlawan', fig: pairs([['besar', 'kecil']]),
            text: g(`Besar dan kecil ialah ${term('kata berlawan')}. Maknanya berlawanan. Kecil ialah lawan besar.`, 'Big and small are opposites. Their meanings are opposite. Small is the opposite of big.') },
          { type: 'choice', fig: PENSEL, text: g('Pensel ini panjang.', 'This pencil is long.'),
            ask: g('Apakah lawan panjang?', 'What is the opposite of panjang (long)?'),
            options: ['pendek', 'kecil', 'pensel'], answer: 0, cols: true,
            wrong: { 1: g('Kecil ialah lawan besar. Bandingkan panjang dua pensel itu.', 'Small is the opposite of big. Compare how long the two pencils are.'),
              2: g('Pensel ialah nama benda. Kita mencari kata yang maknanya berlawanan dengan panjang.', 'Pensel names a thing. We are looking for the word that means the opposite of long.') },
            hint: g('Pensel yang di bawah tidak panjang. Apakah kata untuknya?', 'The pencil at the bottom is not long. What word describes it?'),
            why: g('Lawan panjang ialah pendek. Pensel yang di bawah pendek.', 'The opposite of long is short. The bottom pencil is short.') },
          { type: 'fill', fig: BANGUNAN, ask: g('Isi tempat kosong dengan lawan tinggi.', 'Fill the gap with the opposite of tinggi (tall).'),
            template: 'Bangunan itu tinggi. Rumah itu <span class="lwn-nw">{0}.</span>', bank: ['rendah', 'besar', 'tinggi'], answers: ['rendah'],
            wrong: { besar: g('Besar ialah lawan kecil. Kita mahu lawan tinggi.', 'Besar is the opposite of kecil. We want the opposite of tall.'),
              tinggi: g('Tinggi ialah kata yang sama. Kita mahu lawannya.', 'Tinggi is the same word. We want its opposite.') },
            hint: g('Lihat bumbung rumah itu. Adakah ia sampai ke atas seperti bangunan?', 'Look at the roof of the house. Does it reach up high like the building?'),
            why: g('Bangunan itu tinggi. Rumah itu rendah. Rendah ialah lawan tinggi.', 'The building is tall. The house is low. Rendah is the opposite of tinggi.') },
          { type: 'choice', fig: KUCING, text: g('Kucing ini gemuk.', 'This cat is fat.'),
            ask: g('Apakah lawan gemuk?', 'What is the opposite of gemuk (fat)?'),
            options: ['kurus', 'kecil', 'pendek'], answer: 0, cols: true,
            wrong: { 1: g('Kecil ialah lawan besar. Kita mahu lawan gemuk.', 'Small is the opposite of big. We want the opposite of fat.'),
              2: g('Pendek ialah lawan panjang. Lihat badan kucing kedua.', 'Short is the opposite of long. Look at the second cat’s body.') },
            hint: g('Kucing kedua tidak gemuk. Apakah kata untuknya?', 'The second cat is not fat. What word describes it?'),
            why: g('Lawan gemuk ialah kurus. Kucing kedua kurus.', 'The opposite of fat is thin. The second cat is thin.') },
          { type: 'choice', text: g('Amin berkata, “Lawan besar ialah gajah.”', 'Amin says, “The opposite of big is elephant.”'),
            ask: g('Betulkah kata Amin?', 'Is Amin right?'),
            options: ['Tidak betul, kerana gajah ialah nama haiwan.', 'Betul, kerana gajah ialah haiwan yang besar.'], answer: 0,
            wrong: { 1: g('Gajah memang besar. Tetapi adakah maknanya berlawanan dengan besar?', 'Elephants are big. But does gajah mean the opposite of big?') },
            hint: g('Gajah ialah kata nama atau kata yang memberitahu saiz?', 'Is gajah a naming word, or a word that tells size?'),
            why: g('Gajah ialah nama haiwan. Gajah besar, tetapi gajah bukan lawan besar. Lawan besar ialah kecil.', 'Gajah names an animal. Elephants are big, but gajah is not the opposite of big. The opposite of big is small.') },
          { type: 'widget', ask: MATCH,
            widget: { type: 'lwn-pasang', pairs: [['besar', 'kecil'], ['panjang', 'pendek'], ['tinggi', 'rendah'], ['gemuk', 'kurus']] },
            hint: MATCH_HINT,
            why: g('Besar dan kecil. Panjang dan pendek. Tinggi dan rendah. Gemuk dan kurus.', 'Big and small. Long and short. Tall and low. Fat and thin.') },
          { type: 'sort', ask: g('Adakah dua kata ini berlawan?', 'Are these two words opposites?'), bins: ['Ya', 'Tidak'],
            items: [['besar dan kecil', 0], ['besar dan gajah', 1], ['panjang dan pendek', 0], ['panjang dan ular', 1], ['gemuk dan kurus', 0], ['tinggi dan pokok', 1]],
            hint: g('Cari kata yang ialah nama haiwan atau benda.', 'Look for words that name an animal or a thing.'),
            why: g('Besar dan kecil, panjang dan pendek, gemuk dan kurus berlawan. Gajah, ular dan pokok ialah nama, bukan lawan.', 'Those three pairs are opposites. Gajah, ular and pokok are names, not opposites.') },
          { type: 'widget', ask: g('Tekan dua kata yang berlawan dalam ayat ini.', 'Tap the two words in this sentence that are opposites.'),
            widget: { type: 'mark', text: 'Gajah itu besar tetapi semut itu kecil.', answers: [2, 6], what: 'kata berlawan', whats: 'kata berlawan',
              notes: { gajah: g('Gajah ialah nama haiwan, bukan kata berlawan.', 'Gajah names an animal. It is not one of the opposites.'),
                semut: g('Semut ialah nama haiwan, bukan kata berlawan.', 'Semut names an animal. It is not one of the opposites.'),
                itu: g('Itu bukan kata berlawan. Cari kata yang memberitahu saiz.', 'Itu is not one of the opposites. Find the words that tell size.'),
                tetapi: g('Tetapi ialah kata hubung. Cari kata yang memberitahu saiz.', 'Tetapi is a joining word. Find the words that tell size.') } },
            hint: g('Cari dua kata yang memberitahu saiz.', 'Find two words that tell size.'),
            why: g('Besar dan kecil berlawan. Gajah besar tetapi semut kecil.', 'Big and small are opposites. The elephant is big but the ant is small.') },
        ],
        takeaways: [
          g('Kata berlawan ialah dua kata yang maknanya berlawanan: besar dan kecil.', 'Opposites are two words with opposite meanings: big and small.'),
          g('Panjang lawannya pendek. Tinggi lawannya rendah. Gemuk lawannya kurus.', 'Long and short, tall and low, fat and thin are opposites.'),
          g('Nama benda atau haiwan bukan lawan. Gajah besar, tetapi gajah bukan lawan besar.', 'A name is not an opposite. Elephants are big, but gajah is not the opposite of big.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah kata berlawan? Berikan satu contoh.', 'In your own words: what are opposites? Give one example.'),
          ref: g('Kata berlawan ialah dua kata yang maknanya berlawanan. Contohnya, besar dan kecil.', 'Opposites are two words with opposite meanings. For example, big and small.') },
      },
      {
        id: 'panas', title: 'Panas dan sejuk', mins: 5,
        goal: g('Kenali kata berlawan seperti panas dan sejuk, berat dan ringan, penuh dan kosong, bersih dan kotor, baru dan lama.', 'Know opposites such as hot and cold, heavy and light, full and empty, clean and dirty, new and old.'),
        screens: [
          { type: 'choice', fig: MINUM, text: g('Teh ini panas. Air sirap itu ada ais.', 'This tea is hot. That rose syrup has ice in it.'),
            ask: g('Bagaimanakah air sirap itu?', 'What is the rose syrup like?'),
            options: ['sejuk', 'panas'], answer: 0, cols: true,
            wrong: { 1: g('Lihat ais di dalam gelas sirap.', 'Look at the ice in the glass of syrup.') },
            hint: g('Ais membuat air menjadi bagaimana?', 'What does ice do to a drink?'),
            why: g('Air sirap itu sejuk. Teh itu panas.', 'The syrup is cold. The tea is hot.') },
          { type: 'choice', ask: g('Apakah lawan panas?', 'What is the opposite of panas (hot)?'),
            options: ['sejuk', 'api', 'matahari'], answer: 0, cols: true,
            wrong: { 1: g('Api memang panas. Tetapi api ialah nama benda. Adakah maknanya berlawanan dengan panas?', 'Fire is hot. But api names a thing. Does it mean the opposite of hot?'),
              2: g('Matahari memang panas. Tetapi matahari ialah nama benda. Adakah maknanya berlawanan dengan panas?', 'The sun is hot. But matahari names a thing. Does it mean the opposite of hot?') },
            hint: g('Fikirkan air sirap yang ada ais tadi.', 'Think of the rose syrup with ice.'),
            why: g('Lawan panas ialah sejuk. Api dan matahari panas, tetapi api dan matahari bukan lawan panas.', 'The opposite of hot is cold. Fire and the sun are hot, but they are not the opposite of hot.') },
          { type: 'say', title: 'Setiap kata ada lawannya', fig: pairs([['panas', 'sejuk']]),
            text: g('Setiap kata berlawan ada pasangannya. Panas dan sejuk ialah satu pasangan. Kita sebut: panas lawannya sejuk.', 'Each opposite has its partner. Hot and cold are a pair. We say: the opposite of hot is cold.') },
          { type: 'fill', fig: ANGKAT, ask: g('Isi tempat kosong dengan lawan berat.', 'Fill the gap with the opposite of berat (heavy).'),
            template: 'Kotak Ali berat. Bantal Siti <span class="lwn-nw">{0}.</span>', bank: ['ringan', 'kecil', 'berat'], answers: ['ringan'],
            wrong: { kecil: g('Kecil ialah lawan besar. Kita mahu lawan berat.', 'Small is the opposite of big. We want the opposite of heavy.'),
              berat: g('Berat ialah kata yang sama. Lihat Siti mengangkat bantalnya.', 'Berat is the same word. Look at Siti lifting her pillow.') },
            hint: g('Lihat Siti. Dia mengangkat bantal itu dengan satu tangan sahaja.', 'Look at Siti. She lifts the pillow with just one hand.'),
            why: g('Bantal Siti ringan. Ringan ialah lawan berat.', 'Siti’s pillow is light. Light is the opposite of heavy.') },
          { type: 'choice', fig: GELAS, text: g('Gelas Ali penuh dengan air. Siti sudah minum semua airnya.', 'Ali’s glass is full of water. Siti has drunk all her water.'),
            ask: g('Apakah lawan penuh?', 'What is the opposite of penuh (full)?'),
            options: ['kosong', 'air', 'ringan'], answer: 0, cols: true,
            wrong: { 1: g('Ada air di dalam gelas Ali. Tetapi air ialah nama benda. Adakah maknanya berlawanan dengan penuh?', 'There is water in Ali’s glass. But air names a thing. Does it mean the opposite of full?'),
              2: g('Ringan ialah lawan berat. Kita mahu lawan penuh.', 'Light is the opposite of heavy. We want the opposite of full.') },
            hint: g('Lihat gelas Siti. Ada air atau tiada air?', 'Look at Siti’s glass. Is there water or no water?'),
            why: g('Gelas Siti kosong. Kosong ialah lawan penuh.', 'Siti’s glass is empty. Empty is the opposite of full.') },
          { type: 'choice', fig: BAJU, text: g('Baju Amin kotor. Emak membasuh baju itu.', 'Amin’s shirt is dirty. Mum washes it.'),
            ask: g('Apakah lawan kotor?', 'What is the opposite of kotor (dirty)?'),
            options: ['bersih', 'lumpur', 'baru'], answer: 0, cols: true,
            wrong: { 1: g('Lumpur membuat baju kotor. Tetapi lumpur ialah nama benda. Adakah maknanya berlawanan dengan kotor?', 'Mud makes a shirt dirty. But lumpur names a thing. Does it mean the opposite of dirty?'),
              2: g('Baru ialah lawan lama. Baju Amin bukan baju yang baru dibeli.', 'Baru is the opposite of lama. Amin’s shirt has not just been bought.') },
            hint: g('Lihat baju selepas dibasuh. Lumpurnya sudah hilang.', 'Look at the shirt after it is washed. The mud has gone.'),
            why: g('Lawan kotor ialah bersih. Selepas dibasuh, baju Amin bersih.', 'The opposite of dirty is clean. After washing, Amin’s shirt is clean.') },
          { type: 'widget', ask: g('Padankan setiap kata dengan lawannya. Satu kata di sebelah kanan tidak ada pasangan.', 'Match each word to its opposite. One word on the right has no partner.'),
            widget: { type: 'lwn-pasang', pairs: [['panas', 'sejuk'], ['berat', 'ringan'], ['penuh', 'kosong'], ['bersih', 'kotor']], extra: ['api'] },
            hint: MATCH_HINT,
            why: g('Panas dan sejuk. Berat dan ringan. Penuh dan kosong. Bersih dan kotor. Api tidak ada pasangan.', 'Hot and cold. Heavy and light. Full and empty. Clean and dirty. Fire has no partner.') },
          { type: 'choice', fig: KASUT, text: g('Kasut ini baru. Ayah membelinya semalam. Kasut itu sudah koyak.', 'This shoe is new. Dad bought it yesterday. That shoe is already torn.'),
            ask: g('Apakah lawan baru?', 'What is the opposite of baru (new)?'),
            options: ['lama', 'kotor', 'kecil'], answer: 0, cols: true,
            wrong: { 1: g('Kotor ialah lawan bersih. Kita mahu lawan baru.', 'Dirty is the opposite of clean. We want the opposite of new.'),
              2: g('Kecil ialah lawan besar. Kita mahu lawan baru.', 'Small is the opposite of big. We want the opposite of new.') },
            hint: g('Kasut itu sudah koyak dan bertampal. Ia bukan kasut baru. Apakah kata untuknya?', 'That shoe is torn and patched. It is not a new shoe. What word describes it?'),
            why: g('Lawan baru ialah lama. Kasut yang koyak itu lama.', 'The opposite of new is old. The torn shoe is old.') },
          { type: 'multi', text: g('Beg Siti penuh dengan buku. Beg itu berat. Siti mengeluarkan semua buku.', 'Siti’s bag is full of books. It is heavy. Siti takes out all the books.'),
            ask: g('Sekarang, bagaimanakah beg Siti? Pilih dua jawapan.', 'Now, what is Siti’s bag like? Choose two answers.'),
            options: ['kosong', 'ringan', 'penuh', 'berat'], answers: [0, 1], cols: true,
            hint: g('Tiada buku lagi di dalam beg. Fikirkan lawan penuh dan lawan berat.', 'There are no books in the bag now. Think of the opposites of full and heavy.'),
            why: g('Beg Siti kosong dan ringan. Kosong ialah lawan penuh. Ringan ialah lawan berat.', 'Siti’s bag is empty and light. Empty is the opposite of full; light is the opposite of heavy.') },
        ],
        takeaways: [
          g('Panas lawannya sejuk. Berat lawannya ringan.', 'Hot and cold are opposites. Heavy and light are opposites.'),
          g('Penuh lawannya kosong. Bersih lawannya kotor. Baru lawannya lama.', 'Full and empty, clean and dirty, new and old are opposites.'),
          g('Api memang panas, tetapi api bukan lawan panas.', 'Fire is hot, but fire is not the opposite of hot.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: mengapakah api bukan lawan panas?', 'In your own words: why is fire not the opposite of hot?'),
          ref: g('Api ialah nama benda yang panas. Lawan panas ialah sejuk, kerana maknanya berlawanan.', 'Fire is the name of a hot thing. The opposite of hot is cold, because its meaning is opposite.') },
      },
      {
        id: 'buka', title: 'Buka dan tutup', mins: 5,
        goal: g('Kenali kata kerja yang berlawan: buka dan tutup, naik dan turun, masuk dan keluar, datang dan pergi.', 'Know doing words that are opposites: open and close, go up and go down, go in and go out, come and go.'),
        screens: [
          { type: 'choice', fig: TANGGA, text: g('Ali naik tangga.', 'Ali goes up the stairs.'),
            ask: g('Bagaimana dengan Siti?', 'What about Siti?'),
            options: ['Siti turun tangga.', 'Siti naik tangga.'], answer: 0,
            wrong: { 1: g('Lihat anak panah di sebelah Siti. Adakah ia menunjuk ke atas?', 'Look at the arrow next to Siti. Does it point up?') },
            hint: g('Lihat anak panah di sebelah Ali dan di sebelah Siti.', 'Look at the arrow next to Ali and the one next to Siti.'),
            why: g('Siti turun tangga. Naik dan turun ialah kata berlawan.', 'Siti goes down the stairs. Naik and turun are opposites.') },
          { type: 'say', title: 'Kata kerja yang berlawan', fig: pairs([['naik', 'turun'], ['buka', 'tutup']]),
            text: g(`${term('Kata kerja')} juga ada lawannya. Naik lawannya turun. Buka lawannya tutup.`, 'Doing words have opposites too. Go up and go down. Open and close.') },
          { type: 'choice', fig: TINGKAP, text: g('Hari hujan. Tingkap itu terbuka. Air hujan masuk ke dalam rumah.', 'It is raining. The window is open. Rain is coming into the house.'),
            ask: g('Apakah kata emak?', 'What does Mum say?'),
            options: ['Tolong tutup tingkap itu.', 'Tolong buka tingkap itu.'], answer: 0,
            wrong: { 1: g('Tingkap itu sudah terbuka, dan air hujan masih masuk. Apakah yang perlu dibuat?', 'The window is already open, and the rain is still coming in. What needs to be done?') },
            hint: g('Apakah yang perlu dibuat supaya air hujan tidak masuk?', 'What must be done so the rain does not come in?'),
            why: g('“Tolong tutup tingkap itu.” Tutup ialah lawan buka.', 'Tutup (close) is the opposite of buka (open).') },
          { type: 'fill', fig: KELAS, text: g('Pada waktu pagi, murid masuk ke dalam kelas.', 'In the morning, the pupils go into the classroom.'),
            ask: g('Isi tempat kosong dengan lawan masuk.', 'Fill the gap with the opposite of masuk (go in).'),
            template: 'Pada waktu rehat, murid {0} dari kelas.', bank: ['keluar', 'masuk', 'naik'], answers: ['keluar'],
            wrong: { masuk: g('Masuk ialah kata yang sama. Lihat anak panah dalam gambar.', 'Masuk is the same word. Look at the arrow in the picture.'),
              naik: g('Naik ialah lawan turun. Kita mahu lawan masuk.', 'Naik is the opposite of turun. We want the opposite of masuk.') },
            hint: g('Lihat anak panah. Adakah murid itu pergi ke dalam kelas?', 'Look at the arrow. Is the pupil going into the classroom?'),
            why: g('Pada waktu rehat, murid keluar dari kelas. Keluar ialah lawan masuk.', 'At recess the pupils go out of the classroom. Go out is the opposite of go in.') },
          { type: 'choice', fig: BAS, text: g('Siti berlari ke perhentian bas. Bas itu tidak menunggu.', 'Siti runs to the bus stop. The bus does not wait.'),
            ask: g('Bas itu datang atau pergi?', 'Is the bus coming or going?'),
            options: ['pergi', 'datang'], answer: 0, cols: true,
            wrong: { 1: g('Lihat anak panah. Adakah bas itu bergerak ke arah Siti?', 'Look at the arrow. Is the bus moving towards Siti?') },
            hint: g('Adakah bas itu semakin dekat dengan Siti, atau semakin jauh?', 'Is the bus getting closer to Siti, or further away?'),
            why: g('Bas itu pergi. Ia bergerak jauh dari Siti. Pergi ialah lawan datang.', 'The bus is going. It moves away from Siti. Going is the opposite of coming.') },
          { type: 'widget', ask: MATCH,
            widget: { type: 'lwn-pasang', pairs: [['buka', 'tutup'], ['naik', 'turun'], ['masuk', 'keluar'], ['datang', 'pergi']] },
            hint: MATCH_HINT,
            why: g('Buka dan tutup. Naik dan turun. Masuk dan keluar. Datang dan pergi.', 'Open and close. Go up and go down. Go in and go out. Come and go.') },
          { type: 'order', ask: g('Susun perjalanan Ali ke sekolah.', 'Put Ali’s trip to school in order.'),
            items: ['Ali keluar dari rumah.', 'Ali naik bas.', 'Ali turun dari bas.', 'Ali masuk ke dalam kelas.'],
            hint: g('Di manakah Ali pada mulanya? Di manakah Ali pada akhirnya?', 'Where is Ali at the start? Where is he at the end?'),
            why: g('Ali keluar dari rumah, naik bas, turun dari bas, kemudian masuk ke dalam kelas.', 'Ali goes out of the house, gets on the bus, gets off the bus, then goes into the classroom.') },
          { type: 'choice', text: g('Ali menaiki lif dari tingkat 9 ke tingkat 1.', 'Ali takes the lift from floor 9 to floor 1.'),
            ask: g('Lif itu naik atau turun?', 'Does the lift go up or down?'),
            options: ['turun', 'naik'], answer: 0, cols: true,
            wrong: { 1: g('Naik bermaksud ke atas. Adakah tingkat 1 di atas tingkat 9?', 'Naik means going up. Is floor 1 above floor 9?') },
            hint: g('Tingkat 1 lebih tinggi atau lebih rendah daripada tingkat 9?', 'Is floor 1 higher or lower than floor 9?'),
            why: g('Lif itu turun dari tingkat 9 ke tingkat 1. Turun ialah lawan naik.', 'The lift goes down from floor 9 to floor 1. Down is the opposite of up.') },
        ],
        takeaways: [
          g('Kata kerja juga ada lawannya.', 'Doing words have opposites too.'),
          g('Buka lawannya tutup. Naik lawannya turun.', 'Open and close. Go up and go down.'),
          g('Masuk lawannya keluar. Datang lawannya pergi.', 'Go in and go out. Come and go.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah lawan masuk, dan apakah lawan naik?', 'In your own words: what is the opposite of masuk, and of naik?'),
          ref: g('Lawan masuk ialah keluar. Lawan naik ialah turun.', 'The opposite of go in is go out. The opposite of go up is go down.') },
      },
      {
        id: 'ayat', title: 'Dalam ayat', mins: 5,
        goal: g('Gunakan dua kata berlawan dalam satu ayat dengan kata hubung tetapi.', 'Use two opposites in one sentence with the joining word tetapi (but).'),
        screens: [
          { type: 'choice', fig: LUMBA, ask: g('Ayat manakah yang sesuai dengan gambar?', 'Which sentence matches the picture?'),
            options: ['Arnab berlari cepat tetapi siput bergerak perlahan.', 'Arnab berlari perlahan tetapi siput bergerak cepat.', 'Arnab berlari cepat dan siput bergerak cepat.'], answer: 0,
            wrong: { 1: g('Lihat garis di belakang arnab. Garis itu menunjukkan arnab bergerak bagaimana?', 'Look at the lines behind the rabbit. What do they show about how it moves?'),
              2: g('Adakah siput bergerak seperti arnab? Lihat gambar sekali lagi.', 'Does the snail move like the rabbit? Look at the picture again.') },
            hint: g('Lihat arnab, kemudian lihat siput. Siapakah yang akan sampai dahulu?', 'Look at the rabbit, then at the snail. Who will get there first?'),
            why: g('Arnab berlari cepat tetapi siput bergerak perlahan. Cepat dan perlahan ialah kata berlawan.', 'The rabbit runs fast but the snail moves slowly. Fast and slow are opposites.') },
          { type: 'say', title: 'Kata berlawan dalam ayat',
            fig: line(`Arnab berlari ${hl('cepat')} tetapi siput bergerak ${hl('perlahan')}.`),
            text: [g('Kita boleh meletakkan dua kata berlawan dalam satu ayat.', 'We can put two opposites in one sentence.'),
              g(`Kata hubung ${term('tetapi')} menyambung dua perkara yang berbeza. Kamu sudah bertemu tetapi dalam Kata hubung.`, 'The joining word tetapi (but) joins two things that are different. You met tetapi in Kata hubung.')] },
          { type: 'fill', fig: MINUM, ask: FILL,
            template: 'Teh itu panas tetapi air sirap itu <span class="lwn-nw">{0}.</span>', bank: ['sejuk', 'panas', 'ais'], answers: ['sejuk'],
            wrong: { panas: g('Tetapi menyambung dua perkara yang berbeza. Adakah air sirap itu panas seperti teh?', 'Tetapi joins two things that are different. Is the syrup hot like the tea?'),
              ais: g('Ais ialah nama benda. Kita mahu lawan panas.', 'Ais names a thing. We want the opposite of hot.') },
            hint: g('Cari lawan panas.', 'Find the opposite of panas.'),
            why: g('Teh itu panas tetapi air sirap itu sejuk. Panas dan sejuk berlawan.', 'The tea is hot but the syrup is cold. Hot and cold are opposites.') },
          { type: 'widget', fig: GELAS, ask: g('Lihat gambar. Bina ayat dengan tetapi.', 'Look at the picture. Build a sentence with tetapi.'),
            widget: { type: 'build', words: ['Gelas', 'Ali', 'penuh', 'tetapi', 'gelas', 'Siti', 'kosong', '.'], extra: ['dan'],
              hint: g('Mulakan dengan gelas Ali. Akhiri dengan noktah.', 'Start with Ali’s glass. End with a full stop.'),
              wrong: { dan: g('Soalan ini meminta kamu menggunakan tetapi. Tetapi menunjukkan dua perkara yang berbeza.', 'The task asks you to use tetapi. Tetapi shows two things that are different.') } },
            why: g('“Gelas Ali penuh tetapi gelas Siti kosong.” Penuh dan kosong ialah kata berlawan.', 'Full and empty are opposites.') },
          { type: 'choice', fig: TANGGA, ask: g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?'),
            options: ['Ali naik tangga tetapi Siti turun tangga.', 'Ali turun tangga tetapi Siti naik tangga.', 'Ali naik tangga tetapi Siti naik tangga.'], answer: 0,
            wrong: { 1: g('Lihat anak panah di sebelah Ali. Ia menunjuk ke atas atau ke bawah?', 'Look at the arrow next to Ali. Does it point up or down?'),
              2: g('Tetapi menyambung dua perkara yang berbeza. Adakah Siti membuat perkara yang sama dengan Ali?', 'Tetapi joins two things that are different. Is Siti doing the same as Ali?') },
            hint: g('Lihat anak panah di sebelah Ali dan di sebelah Siti.', 'Look at the arrows next to Ali and Siti.'),
            why: g('Ali naik tangga tetapi Siti turun tangga. Naik dan turun berlawan.', 'Ali goes up the stairs but Siti goes down. Up and down are opposites.') },
          { type: 'sort', ask: g('Adakah ayat ini mempunyai dua kata berlawan?', 'Does this sentence have two opposites?'), bins: ['Ya', 'Tidak'],
            items: [['Sup itu panas tetapi aiskrim itu sejuk.', 0], ['Beg saya berat tetapi beg adik berat.', 1], ['Bilik saya bersih tetapi bilik abang besar.', 1], ['Ali masuk ke dalam kelas tetapi Siti keluar.', 0]],
            hint: g('Cari dua kata yang berlawan dalam setiap ayat.', 'Look for two opposite words in each sentence.'),
            why: g('Berat dan berat sama, bukan berlawan. Besar bukan lawan bersih. Lawan bersih ialah kotor.', 'Heavy and heavy are the same, not opposites. Besar is not the opposite of bersih; the opposite of bersih is kotor.') },
          { type: 'write', fig: pic('lwn-bola', 'Bola abang besar. Bola saya kecil.'),
            ask: g('Lihat gambar. Habiskan ayat ini dengan lawan besar.', 'Look at the picture. Finish this sentence with the opposite of besar.'),
            starter: 'Bola abang besar tetapi', need: ['kecil'], min: 3,
            short: g('Tulis tentang bola kamu.', 'Write about your ball.'),
            example: 'Bola abang besar tetapi bola saya kecil.',
            hint: g('Mulakan dengan bola saya. Kemudian tulis lawan besar.', 'Start with bola saya. Then write the opposite of big.'),
            why: g('Bola abang besar tetapi bola saya kecil. Besar dan kecil berlawan.', 'Big brother’s ball is big but my ball is small. Big and small are opposites.') },
          { type: 'write', text: g('Sekarang tulis ayat kamu sendiri.', 'Now write your own sentence.'),
            ask: g('Tulis tentang dua benda. Gunakan dua kata berlawan dan tetapi.', 'Write about two things. Use two opposites and tetapi.'),
            need: ['tetapi'], min: 5, short: g('Tulis tentang dua benda yang berbeza.', 'Write about two things that are different.'),
            example: 'Sup itu panas tetapi aiskrim itu sejuk.',
            hint: g('Fikirkan satu benda yang panas dan satu benda yang sejuk.', 'Think of one hot thing and one cold thing.'),
            why: g('Dua kata berlawan menunjukkan perbezaan. Tetapi menyambung dua perkara itu.', 'Two opposites show a difference. Tetapi joins the two things.') },
        ],
        takeaways: [
          g('Kita boleh menggunakan dua kata berlawan dalam satu ayat.', 'We can use two opposites in one sentence.'),
          g('Tetapi menyambung dua perkara yang berbeza: Kotak ini berat tetapi kotak itu ringan.', 'Tetapi joins two different things: This box is heavy but that box is light.'),
          g('Cepat lawannya perlahan.', 'Fast and slow are opposites.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: mengapakah kita menggunakan tetapi dengan dua kata berlawan?', 'In your own words: why do we use tetapi with two opposites?'),
          ref: g('Dua kata berlawan menunjukkan dua perkara yang berbeza. Tetapi menyambung dua perkara yang berbeza.', 'Two opposites show two things that are different. Tetapi joins two things that are different.') },
      },
    ],
    keyIdeas: [
      { id: 'lawan', text: g('<b>Kata berlawan</b> ialah dua kata yang maknanya berlawanan: besar dan kecil.', 'Opposites are two words with opposite meanings: big and small.'),
        say: g('Apakah kata berlawan? Berikan satu contoh.', 'What are opposites? Give one example.') },
      { id: 'saiz', text: g('Besar lawannya kecil. Panjang lawannya pendek. Tinggi lawannya rendah. Gemuk lawannya kurus.', 'Big and small, long and short, tall and low, fat and thin.'),
        say: g('Sebutkan lawan besar, panjang, tinggi dan gemuk.', 'Say the opposites of big, long, tall and fat.'),
        fig: pairs([['panjang', 'pendek'], ['tinggi', 'rendah']]) },
      { id: 'benda', text: g('Panas lawannya sejuk. Berat lawannya ringan. Penuh lawannya kosong. Bersih lawannya kotor. Baru lawannya lama.', 'Hot and cold, heavy and light, full and empty, clean and dirty, new and old.'),
        say: g('Sebutkan lawan panas, berat, penuh, bersih dan baru.', 'Say the opposites of hot, heavy, full, clean and new.'),
        fig: pairs([['panas', 'sejuk'], ['penuh', 'kosong']]) },
      { id: 'kerja', text: g('<b>Kata kerja</b> juga ada lawannya: buka dan tutup, naik dan turun, masuk dan keluar, datang dan pergi.', 'Doing words have opposites too: open and close, go up and go down, go in and go out, come and go.'),
        say: g('Sebutkan lawan buka, naik, masuk dan datang.', 'Say the opposites of open, go up, go in and come.') },
      { id: 'nama', text: g('Nama benda atau haiwan bukan lawan. Api memang panas, tetapi lawan panas ialah sejuk.', 'A name is not an opposite. Fire is hot, but the opposite of hot is cold.'),
        say: g('Mengapakah api bukan lawan panas?', 'Why is fire not the opposite of hot?') },
      { id: 'tetapi', text: g('Dua kata berlawan boleh disambung dengan <b>tetapi</b>: Arnab berlari cepat tetapi siput bergerak perlahan.', 'Two opposites can be joined with tetapi: The rabbit runs fast but the snail moves slowly.'),
        say: g('Bagaimanakah kita menggunakan tetapi dengan dua kata berlawan?', 'How do we use tetapi with two opposites?') },
    ],
    glossary: [
      { term: 'kata berlawan', def: g('Dua kata yang maknanya berlawanan, seperti besar dan kecil.', 'Opposites: two words with opposite meanings.') },
      { term: 'lawan', def: g('Kata yang maknanya berlawanan dengan kata lain. Lawan panas ialah sejuk.', 'The opposite of a word. The opposite of hot is cold.') },
      { term: 'pasangan', def: g('Dua perkara yang dipadankan. Panas dan sejuk ialah satu pasangan kata berlawan.', 'A pair: two things that go together.') },
      { term: 'kata kerja', def: g('Kata yang memberitahu perbuatan, seperti naik, turun, masuk dan keluar.', 'A doing word.') },
      { term: 'tetapi', def: g('Kata hubung yang menyambung dua perkara yang berbeza.', 'But: a joining word for two things that are different.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'besar', ask: g('Apakah lawan besar?', 'What is the opposite of besar (big)?'),
        options: ['kecil', 'gajah', 'tinggi'], answer: 0, cols: true,
        why: g('Lawan besar ialah kecil. Gajah ialah nama haiwan, bukan lawan besar.', 'The opposite of big is small. Gajah names an animal; it is not the opposite of big.') },
      { type: 'fill', lesson: 'besar', fig: PENSEL, ask: g('Isi tempat kosong dengan lawan panjang.', 'Fill the gap with the opposite of panjang (long).'),
        template: 'Pensel ini panjang. Pensel itu <span class="lwn-nw">{0}.</span>', bank: ['pendek', 'rendah', 'kecil'], answers: ['pendek'],
        why: g('Lawan panjang ialah pendek. Rendah ialah lawan tinggi.', 'The opposite of long is short. Rendah is the opposite of tinggi.') },
      { type: 'choice', lesson: 'panas', ask: g('Apakah lawan berat?', 'What is the opposite of berat (heavy)?'),
        options: ['ringan', 'kecil', 'batu'], answer: 0, cols: true,
        why: g('Lawan berat ialah ringan. Batu memang berat, tetapi batu ialah nama benda.', 'The opposite of heavy is light. A stone is heavy, but batu names a thing.') },
      { type: 'choice', lesson: 'panas', text: g('Gelas itu tiada air.', 'That glass has no water in it.'),
        ask: g('Gelas itu penuh, kosong atau bersih?', 'Is the glass full, empty or clean?'),
        options: ['kosong', 'penuh', 'bersih'], answer: 0, cols: true,
        why: g('Gelas yang tiada air kosong. Kosong ialah lawan penuh.', 'A glass with no water is empty. Empty is the opposite of full.') },
      { type: 'choice', lesson: 'buka', text: g('Ali menaiki lif dari tingkat 8 ke tingkat 2.', 'Ali takes the lift from floor 8 to floor 2.'),
        ask: g('Lif itu naik atau turun?', 'Does the lift go up or down?'),
        options: ['turun', 'naik'], answer: 0, cols: true,
        why: g('Lif itu turun kerana tingkat 2 lebih rendah daripada tingkat 8. Turun ialah lawan naik.', 'The lift goes down, because floor 2 is lower than floor 8. Down is the opposite of up.') },
      { type: 'fill', lesson: 'buka', text: g('Loceng berbunyi. Waktu rehat sudah tamat.', 'The bell rings. Recess is over.'), ask: FILL,
        template: 'Murid {0} ke dalam kelas.', bank: ['masuk', 'keluar', 'turun'], answers: ['masuk'],
        why: g('Murid masuk ke dalam kelas. Masuk ialah lawan keluar.', 'The pupils go into the classroom. Go in is the opposite of go out.') },
      { type: 'widget', lesson: 'ayat', text: g('Sup itu panas. Aiskrim itu sejuk.', 'The soup is hot. The ice cream is cold.'),
        ask: g('Sambungkan dua ayat ini dengan tetapi.', 'Join these two sentences with tetapi.'),
        widget: { type: 'build', words: ['Sup', 'itu', 'panas', 'tetapi', 'aiskrim', 'itu', 'sejuk', '.'], extra: ['dan'],
          wrong: { dan: g('Soalan ini meminta kamu menggunakan tetapi.', 'The task asks you to use tetapi.') } },
        why: g('“Sup itu panas tetapi aiskrim itu sejuk.” Panas dan sejuk berlawan.', 'Hot and cold are opposites.') },
      { type: 'choice', lesson: 'ayat', ask: g('Ayat manakah yang mempunyai dua kata berlawan?', 'Which sentence has two opposites?'),
        options: ['Bilik saya bersih tetapi bilik abang kotor.', 'Bilik saya bersih tetapi bilik abang bersih.', 'Bilik saya bersih tetapi bilik abang besar.'], answer: 0,
        why: g('Bersih dan kotor berlawan, jadi tetapi sesuai. Besar bukan lawan bersih.', 'Clean and dirty are opposites, so tetapi fits. Besar is not the opposite of bersih.') },
    ],
    explain: [
      { q: g('Mira berkata, “Lawan panas ialah api.” Betulkah kata Mira? Mengapa?',
        'Mira says, “The opposite of hot is fire.” Is Mira right? Why? You may answer in Malay or English.'),
        points: [g('Mira tidak betul.', 'Mira is not right.'),
          g('Api ialah nama benda yang panas. Api bukan lawan panas.', 'Fire is the name of a hot thing. It is not the opposite of hot.'),
          g('Lawan panas ialah sejuk.', 'The opposite of hot is cold.')],
        model: g('Mira tidak betul. Api ialah nama benda yang panas, bukan lawan panas. Lawan panas ialah sejuk, kerana maknanya berlawanan.',
          'Mira is not right. Fire is the name of a hot thing, not the opposite of hot. The opposite of hot is cold, because its meaning is opposite.') },
      { q: g('Siti menulis, “Beg saya berat tetapi beg adik berat.” Apakah yang tidak kena? Mengapa?',
        'Siti writes, “My bag is heavy but my little brother’s bag is heavy.” What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Kata tetapi menyambung dua perkara yang berbeza.', 'Tetapi joins two things that are different.'),
          g('Dua beg itu sama berat, jadi tetapi tidak sesuai.', 'The two bags are equally heavy, so tetapi does not fit.'),
          g('Siti boleh menulis ringan, lawan berat: Beg saya berat tetapi beg adik ringan.', 'Siti can write ringan, the opposite of heavy.')],
        model: g('Kata tetapi menyambung dua perkara yang berbeza. Dalam ayat Siti, dua beg itu sama berat. Siti patut menulis, “Beg saya berat tetapi beg adik ringan.” Ringan ialah lawan berat.',
          'Tetapi joins two things that are different. In Siti’s sentence, the two bags are equally heavy. She should write, “Beg saya berat tetapi beg adik ringan.” Light is the opposite of heavy.') },
    ],
    simulate: [
      { title: 'Tukar kepada lawannya',
        intro: g('Pilih satu kata. Sebut lawannya, kemudian tekan Tukar untuk melihatnya.', 'Choose a word. Say its opposite, then tap Tukar to see it.'),
        widget: { type: 'lwn-tukar' },
        prompts: [
          g('Pilih penuh. Sebut lawannya sebelum kamu menekan Tukar.', 'Choose penuh. Say its opposite before you tap Tukar.'),
          g('Pilih naik, kemudian masuk. Lihat anak panah selepas kamu menekan Tukar.', 'Choose naik, then masuk. Watch the arrow after you tap Tukar.'),
          g('Cuba semua kata. Berapa banyak lawan yang kamu tahu?', 'Try every word. How many opposites do you know?'),
        ] },
      { title: 'Padankan lawannya',
        intro: g('Pilih satu set. Padankan setiap kata dengan lawannya.', 'Choose a set. Match each word to its opposite.'),
        widget: { type: 'lwn-pasang', sets: [
          { name: 'Saiz', pairs: [['besar', 'kecil'], ['panjang', 'pendek'], ['tinggi', 'rendah'], ['gemuk', 'kurus']], extra: ['gajah'] },
          { name: 'Benda', pairs: [['panas', 'sejuk'], ['berat', 'ringan'], ['penuh', 'kosong'], ['bersih', 'kotor'], ['baru', 'lama']], extra: ['api'] },
          { name: 'Kata kerja', pairs: [['buka', 'tutup'], ['naik', 'turun'], ['masuk', 'keluar'], ['datang', 'pergi']], extra: ['tangga'] },
        ] },
        prompts: [
          g('Setiap set ada satu kata yang tidak ada pasangan. Kata yang manakah?', 'Each set has one word with no partner. Which one is it?'),
          g('Cuba padankan kata yang salah. Baca apa yang berlaku.', 'Try matching a wrong word. Read what happens.'),
          g('Sebut setiap pasangan dengan kuat: panas lawannya sejuk.', 'Say each pair out loud: the opposite of hot is cold.'),
        ] },
      { title: 'Apakah lawannya?', intro: g('Baca ayat, kemudian pilih lawan yang betul.', 'Read the sentence, then choose the right opposite.'),
        screens: [
          { type: 'fill', ask: g('Isi tempat kosong dengan lawan kecil.', 'Fill the gap with the opposite of kecil (small).'),
            template: 'Adik kecil tetapi abang <span class="lwn-nw">{0}.</span>', bank: ['besar', 'gajah', 'kecil'], answers: ['besar'],
            wrong: { gajah: g('Gajah ialah nama haiwan, bukan lawan kecil.', 'Gajah names an animal; it is not the opposite of small.'),
              kecil: g('Kecil ialah kata yang sama. Kita mahu lawannya.', 'Kecil is the same word. We want its opposite.') },
            hint: g('Abang lebih besar atau lebih kecil daripada adik?', 'Is big brother bigger or smaller than the little one?'),
            why: g('Adik kecil tetapi abang besar. Besar ialah lawan kecil.', 'The little one is small but big brother is big.') },
          { type: 'choice', ask: g('Apakah lawan bersih?', 'What is the opposite of bersih (clean)?'),
            options: ['kotor', 'lumpur', 'baru'], answer: 0, cols: true,
            wrong: { 1: g('Lumpur ialah nama benda. Lumpur membuat baju kotor.', 'Lumpur names a thing. Mud makes a shirt dirty.'),
              2: g('Baru ialah lawan lama. Kita mahu lawan bersih.', 'Baru is the opposite of lama. We want the opposite of clean.') },
            hint: g('Bagaimanakah baju selepas bermain di dalam lumpur?', 'What is a shirt like after playing in the mud?'),
            why: g('Lawan bersih ialah kotor.', 'The opposite of clean is dirty.') },
          { type: 'fill', text: g('Pintu itu terbuka. Angin bertiup kuat.', 'The door is open. The wind is blowing hard.'),
            ask: g('Isi tempat kosong dengan lawan buka.', 'Fill the gap with the opposite of buka (open).'),
            template: 'Tolong {0} pintu itu.', bank: ['tutup', 'buka', 'keluar'], answers: ['tutup'],
            wrong: { buka: g('Pintu itu sudah terbuka. Kita mahu lawan buka.', 'The door is already open. We want the opposite of open.'),
              keluar: g('Keluar ialah lawan masuk. Kita mahu lawan buka.', 'Keluar is the opposite of masuk. We want the opposite of open.') },
            hint: g('Apakah yang kita buat kepada pintu supaya angin tidak masuk?', 'What do we do to the door so the wind does not come in?'),
            why: g('Tolong tutup pintu itu. Tutup ialah lawan buka.', 'Please close the door. Close is the opposite of open.') },
          { type: 'choice', ask: g('Apakah lawan datang?', 'What is the opposite of datang (come)?'),
            options: ['pergi', 'masuk', 'naik'], answer: 0, cols: true,
            wrong: { 1: g('Masuk ialah lawan keluar. Kita mahu lawan datang.', 'Masuk is the opposite of keluar. We want the opposite of come.'),
              2: g('Naik ialah lawan turun. Kita mahu lawan datang.', 'Naik is the opposite of turun. We want the opposite of come.') },
            hint: g('Bas datang ke perhentian. Kemudian bas itu bergerak jauh. Apakah kata untuknya?', 'The bus comes to the stop. Then it moves away. What word is that?'),
            why: g('Lawan datang ialah pergi.', 'The opposite of come is go.') },
          { type: 'fill', ask: g('Isi tempat kosong dengan lawan cepat.', 'Fill the gap with the opposite of cepat (fast).'),
            template: 'Kereta itu bergerak cepat tetapi basikal itu bergerak <span class="lwn-nw">{0}.</span>', bank: ['perlahan', 'cepat', 'laju'], answers: ['perlahan'],
            wrong: { cepat: g('Cepat ialah kata yang sama. Kita mahu lawannya.', 'Cepat is the same word. We want its opposite.'),
              laju: g('Laju sama maknanya dengan cepat. Kita mahu lawan cepat.', 'Laju means the same as cepat. We want the opposite of fast.') },
            hint: g('Fikirkan siput.', 'Think of a snail.'),
            why: g('Kereta itu bergerak cepat tetapi basikal itu bergerak perlahan.', 'The car moves fast but the bicycle moves slowly.') },
          { type: 'choice', ask: g('Apakah lawan rendah?', 'What is the opposite of rendah (low)?'),
            options: ['tinggi', 'pendek', 'kecil'], answer: 0, cols: true,
            wrong: { 1: g('Pendek ialah lawan panjang. Kita mahu lawan rendah.', 'Pendek is the opposite of panjang. We want the opposite of low.'),
              2: g('Kecil ialah lawan besar. Kita mahu lawan rendah.', 'Kecil is the opposite of besar. We want the opposite of low.') },
            hint: g('Fikirkan bangunan dan rumah.', 'Think of the building and the house.'),
            why: g('Lawan rendah ialah tinggi. Rumah itu rendah tetapi bangunan itu tinggi.', 'The opposite of low is tall. The house is low but the building is tall.') },
        ] },
    ],
  });
})();
