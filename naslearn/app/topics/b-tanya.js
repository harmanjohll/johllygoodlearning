/* NasLearn · Malay · Kata tanya (Primary 2 tatabahasa)
   Question words: siapa for a person, apa for a thing or an animal,
   di mana for a place, bila for a time, berapa for how many (the answer
   has a number), mengapa for a reason (the answer has kerana), bagaimana
   for the way something is done. A question ends with a question mark.
   Kah may be added (apakah, siapakah) with the same meaning. Choosing the
   question word from the answer, and writing a question of her own.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic scenes (prefix tny): children asking and answering, with speech
   bubbles; a clock, a tank of fish, birds in a tree and more.
   Topic widgets: tny-match (tap an answer into each question) and
   tny-tanya (a park picture to explore with every question word). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const qa = (q, a) => box(`<div class="tny-qa"><p><span class="tny-tag">Soalan</span>${q}</p><p><span class="tny-tag">Jawapan</span>${a}</p></div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');

  S.css('b-tanya', `
.pic-svg .tny-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .tny-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .tny-num{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .tny-sign{font:700 11.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .tny-board{font:700 12px var(--text);fill:var(--paper);text-anchor:middle}
.pic-svg .tny-q{font:700 30px var(--text);fill:var(--shu)}
.pic-svg .tny-look{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 6;stroke-linecap:round}
.pic-svg .tny-hand{stroke:var(--ink);stroke-width:4.5;stroke-linecap:round}
.pic-svg .tny-hand2{stroke:var(--ink);stroke-width:2.6;stroke-linecap:round}
.pic-svg .tny-net{stroke:var(--line2);stroke-width:1.3}
.pic-svg .tny-bike{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .tny-ring{fill:none;stroke:var(--subj);stroke-width:2.8;stroke-dasharray:7 5;opacity:0;transition:opacity .2s}
.pic-svg .tny-ring.on{opacity:1}
.tny-qa{display:grid;gap:12px;font-size:23px;line-height:1.4;width:100%}
.tny-tag{display:block;font:700 14px var(--text);color:var(--ink3);margin-bottom:1px}
.tny-qa .hl,.tny-card .hl{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj);padding:0 2px}
.tny-m{display:grid;gap:14px;width:100%}
.tny-rows{display:grid;gap:10px}
.tny-row{appearance:none;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 12px;align-items:center;width:100%;min-height:56px;padding:10px 12px;text-align:left;font:400 20px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:var(--radius);cursor:pointer;touch-action:manipulation}
.tny-n{grid-row:span 2;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--soft);color:var(--subj);font:700 17px var(--text)}
.tny-qt{font-weight:700}
.tny-slot{min-height:32px;padding:3px 2px;border-bottom:2px dashed var(--line2);font-size:19px;color:var(--ink)}
.tny-row.cur{border-color:var(--subj);box-shadow:inset 0 0 0 1px var(--subj)}
.tny-row.cur .tny-slot{border-bottom-color:var(--subj)}
.tny-row.full .tny-slot{border-bottom-style:solid;border-bottom-color:var(--subj)}
.tny-row.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper));box-shadow:none}
.tny-row.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper));box-shadow:none}
.tny-dock{display:grid;gap:10px;position:sticky;bottom:0;z-index:1;margin:0 -14px -14px;padding:12px 14px 14px;background:var(--paper);border-top:1px solid var(--line);border-radius:0 0 var(--radius) var(--radius)}
.tny-m.full .tny-dock,.tny-m.lock .tny-dock{position:static}
.tny-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.tny-chip{appearance:none;max-width:100%;font:400 19px/1.25 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:50px;padding:8px 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.tny-chip:active{transform:translateY(2px)}
.tny-chip.used{display:none}
.tny-note{min-height:1.5em;font-size:16.5px;color:var(--ink2);text-align:center}
.tny-m.lock .tny-bank{opacity:.5}
.tny-x{display:grid;gap:12px;width:100%}
.tny-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.tny-w{appearance:none;font:700 19px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.tny-w[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj);color:var(--subj)}
.tny-card{display:grid;gap:8px;justify-items:start;padding:12px 14px;border-radius:var(--radius);background:var(--bg2);min-height:96px;font-size:21px;line-height:1.4}
.tny-card .tny-st{font-size:16px;color:var(--ink2)}
`);

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const kid = (x, o) => P(x, FLOOR, (o && o.k) || 0.95, o || {});
  const nm = (x, t) => `<text class="tny-name" x="${x}" y="168">${t}</text>`;
  const look = (x1, y1, x2, y2) => `<path class="tny-look" d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 24} ${x2} ${y2}"/>`;
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 9}"/>`;
  /** A speech bubble along the top, with its tail on the head of the child at x (scale k). */
  function bub(x, k, txt) {
    const w = Math.max(56, Math.round(txt.length * 8.4 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 8, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FLOOR - 84 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="tny-say" x="${cx}" y="${y + 22}">${txt}</text>`;
  }
  const CAT = '<path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/>';
  const cat = (x, s) => `<g transform="translate(${x} ${FLOOR}) scale(${s})"><g transform="translate(-176 -150)">${CAT}</g></g>`;
  const BIRD = '<path class="dye" d="M-16 -28l-18-10 5 16z"/><ellipse class="dye" cx="0" cy="-25" rx="20" ry="15"/><circle class="dye" cx="16" cy="-42" r="11"/><path class="kin" d="M26 -46l11 4-11 4z"/><circle class="paper" cx="19" cy="-44" r="3"/><circle class="dot" cx="19.5" cy="-44" r="1.5"/><path class="ink" d="M-10 -27q10 9 20-1M-4 -10v10M6 -10v10M-9 0h7M1 0h8"/>';
  const bird = (x, y, s) => `<g transform="translate(${x} ${y.toFixed(1)}) scale(${s})">${BIRD}</g>`;
  const FISH = '<path class="dye" d="M17 0l19-14v28z"/><path class="dye" d="M-32 0q25-28 52 0q-27 28-52 0z"/><circle class="paper" cx="-17" cy="-2" r="4.5"/><circle class="dot" cx="-17" cy="-2" r="2"/><path class="ink" d="M-5 -10q6 10 0 20"/>';
  const fish = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${FISH}</g>`;
  const GAJAH = '<path class="fill" d="M-30 -30h12v30h-12zM-10 -30h12v30h-12zM16 -30h12v30h-12zM34 -30h12v30h-12z"/><ellipse class="fill" cx="8" cy="-46" rx="44" ry="28"/><path class="ink" d="M51 -50q10 6 5 20"/><circle class="fill" cx="-36" cy="-58" r="22"/><path class="fill" d="M-32 -74c16-6 27 4 23 20-2 10-14 12-23 6z"/><path class="fill" d="M-52 -50c-10 10-10 30-2 44 2 4 8 2 7-2-6-12-5-26 3-34z"/><circle class="dot" cx="-42" cy="-62" r="2.4"/>';
  const f1 = (v) => (+v).toFixed(1);
  /** A clock face showing an hour exactly. nums: write the numbers 1 to 12. */
  function clock(cx, cy, r, hr, nums) {
    let s = `<circle class="paper" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let i = 1; i <= 12; i++) {
      const a = (i * Math.PI) / 6, sx = Math.sin(a), sy = -Math.cos(a);
      s += nums ? `<text class="tny-num" x="${f1(cx + sx * r * 0.8)}" y="${f1(cy + sy * r * 0.8 + 4.5)}">${i}</text>`
        : `<path class="ink" d="M${f1(cx + sx * r * 0.72)} ${f1(cy + sy * r * 0.72)}L${f1(cx + sx * r * 0.9)} ${f1(cy + sy * r * 0.9)}"/>`;
    }
    const ha = (hr * Math.PI) / 6;
    s += `<path class="tny-hand" d="M${cx} ${cy}L${f1(cx + Math.sin(ha) * r * (nums ? 0.4 : 0.46))} ${f1(cy - Math.cos(ha) * r * (nums ? 0.4 : 0.46))}"/>`;
    s += `<path class="tny-hand2" d="M${cx} ${cy}L${cx} ${f1(cy - r * (nums ? 0.6 : 0.74))}"/><circle class="dot" cx="${cx}" cy="${cy}" r="3"/>`;
    return s;
  }
  function tank(spots) {
    return '<rect class="paper" x="36" y="22" width="268" height="132" rx="10"/><rect class="soft" x="44" y="38" width="252" height="108" rx="5"/>'
      + '<path class="kin" d="M44 138q31-8 63 0t63 0 63 0 63 0v8h-252z"/><path class="ink" d="M70 138q-8-14 0-26t0-22M84 138q6-12 0-22M276 138q-8-14 0-28t0-20"/>'
      + '<circle class="ink" cx="150" cy="54" r="3"/><circle class="ink" cx="156" cy="46" r="2"/><circle class="ink" cx="262" cy="58" r="2.5"/>'
      + spots.map(([x, y, fl]) => fish(x, y, 0.62, fl)).join('');
  }
  const SITI = (t) => GR + kid(70, { hair: 'long' }) + kid(220) + ball(282, 141) + look(98, 84, 246, 98) + bub(70, 0.95, t) + nm(70, 'Siti') + nm(220, 'Ali');
  const MIRA = (t) => GR + kid(90, { hair: 'long', armUp2: true }) + '<rect class="dye" x="204" y="145" width="86" height="7" rx="3"/>' + cat(245, 0.68) + look(118, 82, 222, 98) + bub(90, 0.95, t) + nm(90, 'Mira');
  const FIELD = '<path class="ink" d="M268 150V86h58v64"/><path class="tny-net" d="M268 102h58M268 118h58M268 134h58M282 86v64M297 86v64M312 86v64"/>';
  const BUS = '<rect class="dye" x="118" y="62" width="206" height="76" rx="12"/><rect class="paper" x="128" y="74" width="24" height="64" rx="2"/>'
    + [164, 200, 236, 272].map((x) => `<rect class="paper" x="${x}" y="74" width="30" height="24" rx="3"/>`).join('')
    + '<rect class="paper" x="172" y="108" width="98" height="17" rx="3"/><text class="tny-sign" x="221" y="121">Bas sekolah</text>'
    + '<circle class="fill" cx="168" cy="137" r="12"/><circle class="dot" cx="168" cy="137" r="3.5"/><circle class="fill" cx="288" cy="137" r="12"/><circle class="dot" cx="288" cy="137" r="3.5"/>';

  S.scene('tny-siapa', SITI('Siapa itu?'));
  S.scene('tny-apa', SITI('Apa itu?'));
  S.scene('tny-kucing', MIRA('… itu?'));
  S.scene('tny-kucing-jawab', MIRA('Itu kucing saya.'));
  S.scene('tny-tendang', GR + FIELD + P(150, FLOOR, 1, { run: true }) + ball(212, 141) + '<path class="ink" d="M236 136h16M232 146h12" opacity=".6"/>' + nm(150, 'Ali'));
  S.scene('tny-ayah', GR + kid(45, { hair: 'long' }) + kid(135, { armUp2: true }) + P(272, FLOOR, 1.25) + look(164, 82, 248, 70) + bub(135, 0.95, 'Itu ayah saya.') + nm(45, 'Mira') + nm(135, 'Ali'));
  S.scene('tny-meja', GR + '<rect class="dye" x="90" y="80" width="170" height="10" rx="2"/><path class="ink" d="M104 90v60M246 90v60"/>'
    + '<path class="paper" d="M196 60h26l-3 20h-20z"/><path class="ink" d="M222 64c9 0 9 11-1 11"/>' + cat(172, 0.52));
  S.scene('tny-jam', GR + '<rect class="dye" x="18" y="96" width="10" height="54" rx="2"/><rect class="fill" x="22" y="118" width="112" height="18" rx="3"/><path class="ink" d="M32 136v14M124 136v14"/>'
    + '<rect class="paper" x="30" y="107" width="30" height="11" rx="5"/><path class="dye" d="M64 118v-4q35-9 70 0v4z"/>'
    + kid(176, { armUp: true, armUp2: true }) + clock(272, 76, 54, 7, true) + nm(176, 'Ali'));
  S.scene('tny-kasut', GR + kid(110, { hair: 'long' }) + '<text class="tny-q" x="136" y="64">?</text>'
    + '<rect class="fill" x="206" y="104" width="68" height="9" rx="2"/><rect class="fill" x="262" y="54" width="10" height="50" rx="2"/><path class="ink" d="M212 113v37M268 113v37"/>'
    + '<path class="dye" d="M224 150v-9q0-5 5-5h9q3 0 5 3l9 4q6 2 6 7z"/>' + nm(110, 'Mira'));
  S.scene('tny-kucing3', GR + '<rect class="dye" x="34" y="145" width="272" height="7" rx="3"/>' + cat(80, 0.72) + cat(170, 0.72) + cat(260, 0.72));
  S.scene('tny-umur', GR + kid(78) + '<rect class="fill" x="140" y="118" width="186" height="9" rx="2"/><path class="ink" d="M154 127v23M312 127v23"/>'
    + '<rect class="paper" x="170" y="82" width="128" height="36" rx="4"/><path class="dye" d="M170 94v-8q0-4 4-4h120q4 0 4 4v8q-8 7-16 0t-16 0-16 0-16 0-16 0-16 0-16 0-16 0z"/>'
    + [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 180 + i * 18; return `<rect class="paper" x="${x - 3}" y="62" width="6" height="20" rx="2"/><path class="kin" d="M${x} 47c5 6 5 11 0 13-5-2-5-7 0-13z"/>`; }).join('')
    + nm(78, 'Ali'));
  S.scene('tny-tidur', '<rect class="dye" x="240" y="14" width="76" height="60" rx="3"/><path class="ink" d="M278 14v60M240 44h76"/><circle class="kin" cx="259" cy="29" r="8"/><circle class="kin" cx="298" cy="27" r="2.5"/><circle class="kin" cx="304" cy="60" r="2"/><circle class="kin" cx="256" cy="60" r="2"/>'
    + GR + '<rect class="dye" x="40" y="88" width="12" height="62" rx="2"/><rect class="fill" x="46" y="120" width="230" height="16" rx="3"/><path class="ink" d="M58 136v14M264 136v14"/>'
    + '<rect class="paper" x="56" y="103" width="46" height="17" rx="7"/><circle class="paper" cx="80" cy="101" r="13"/><path class="dye" d="M67 99c0-12 7-17 13-17s13 5 13 17c-3-6-8-8-13-8s-10 2-13 8z"/><path class="ink" d="M72 103q2.5 2 5 0M83 103q2.5 2 5 0"/>'
    + '<path class="dye" d="M94 121c0-10 6-15 16-15h150q12 0 12 15z"/>' + nm(160, 'Mira'));
  S.scene('tny-bas', GR + BUS + kid(70, { hair: 'long' }) + nm(70, 'Siti'));
  S.scene('tny-bas-jawab', GR + BUS + kid(70, { hair: 'long' }) + bub(70, 0.95, 'Saya menaiki bas ke sekolah.') + nm(70, 'Siti'));
  S.scene('tny-minum', '<circle class="kin" cx="296" cy="36" r="18"/><path class="ink" d="M296 8v6M296 58v6M268 36h6M318 36h6M276 16l4 4M312 52l4 4M316 16l-4 4M280 52l-4 4"/>'
    + GR + P(160, FLOOR, 1, { armUp2: true }) + '<g transform="translate(178 84) rotate(-120)"><rect class="paper" x="-6" y="-12" width="12" height="26" rx="3"/><rect class="dye" x="-3.5" y="-18" width="7" height="7" rx="1.5"/></g>'
    + '<path class="paper" d="M138 72q-4 7 0 9q4-2 0-9zM131 88q-4 7 0 9q4-2 0-9z"/>' + nm(160, 'Ali'));
  S.scene('tny-ikan4', tank([[100, 70], [214, 64, true], [140, 112, true], [244, 112]]));
  S.scene('tny-ikan5', tank([[92, 68], [178, 60, true], [258, 76], [122, 112, true], [222, 114]]));
  S.scene('tny-burung4', GR + '<rect class="fill" x="163" y="100" width="14" height="50" rx="2"/><ellipse class="fill" cx="170" cy="84" rx="96" ry="34"/><path class="ink" d="M120 92q20 8 40 0M186 98q20-8 40 2" opacity=".6"/>'
    + [110, 150, 190, 230].map((x) => bird(x, 84 - 34 * Math.sqrt(1 - ((x - 170) / 96) ** 2) + 3, 0.5)).join(''));
  S.scene('tny-bedok', GR + '<rect class="fill" x="140" y="66" width="58" height="84"/>'
    + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect class="paper" x="${147 + c * 16}" y="${74 + r * 17}" width="10" height="10" rx="1"/>`).join('')).join('')
    + kid(80, { hair: 'long' }) + kid(250, { armUp: true }) + bub(80, 0.95, '…?') + bub(250, 0.95, 'Saya tinggal di Bedok.') + nm(80, 'Siti') + nm(250, 'Ali'));
  S.scene('tny-zoo', GR + kid(95, { hair: 'long', armUp2: true }) + `<g transform="translate(206 ${FLOOR}) scale(.8)">${GAJAH}</g>` + kid(300) + look(122, 82, 172, 98)
    + bub(95, 0.95, 'Saya melihat gajah.') + bub(300, 0.95, '…?') + nm(95, 'Mira') + nm(300, 'Ali'));
  S.scene('tny-baru', '<rect class="dye" x="20" y="10" width="132" height="44" rx="4"/><text class="tny-board" x="86" y="37">Selamat datang</text>'
    + GR + P(62, FLOOR, 1.15, { hair: 'long', armUp2: true }) + P(150, FLOOR, 0.88, { hair: 'long' }) + kid(272) + bub(272, 0.95, '…?')
    + nm(62, 'Cikgu') + nm(150, 'murid baru') + nm(272, 'Ali'));

  /* ---------- tny-match: tap an answer into each question ----------
     cfg: pairs [[question, answer, kind], ...] in the order the questions are shown.
     kind (orang, benda, tempat, masa, nombor, sebab, cara) lets a wrong match
     say what the answer is about and what the question asks about. */
  const KIND = {
    orang: ['orang', 'a person'],
    benda: ['benda atau haiwan', 'a thing or an animal'],
    tempat: ['tempat', 'a place'],
    masa: ['masa', 'a time'],
    nombor: ['bilangan', 'how many'],
    sebab: ['sebab', 'a reason'],
    cara: ['cara', 'the way something is done'],
  };
  S.widget('tny-match', (host, cfg, ctx) => {
    const pairs = cfg.pairs || [];
    const n = pairs.length;
    const order = S.shuffled(pairs.map((p) => p[1]), pairs.map((p) => p[0]).join('|'));
    const put = new Array(n).fill(null);
    let cur = 0;
    const w = el('div', 'tny-m');
    w.innerHTML = `<div class="tny-rows">${pairs.map((p, i) => `<button type="button" class="tny-row" data-q="${i}"><span class="tny-n">${i + 1}</span><span class="tny-qt">${esc(p[0])}</span><span class="tny-slot"></span></button>`).join('')}</div>
      <div class="tny-dock"><div class="tny-bank" role="group" aria-label="Jawapan">${order.map(([a, i]) => `<button type="button" class="tny-chip" data-a="${i}">${esc(a)}</button>`).join('')}</div>
      <div class="tny-note" aria-live="polite"></div></div>`;
    host.appendChild(w);
    const rows = [...w.querySelectorAll('.tny-row')], chips = [...w.querySelectorAll('.tny-chip')], note = w.querySelector('.tny-note');
    const say = (ms, en) => { note.innerHTML = g(ms, en); };
    function paint() {
      rows.forEach((r, i) => {
        r.querySelector('.tny-slot').textContent = put[i] == null ? '' : pairs[put[i]][1];
        r.classList.toggle('full', put[i] != null);
        r.classList.toggle('cur', i === cur);
        r.classList.remove('right', 'wrong');
        r.setAttribute('aria-pressed', String(i === cur));
        r.setAttribute('aria-label', `Soalan ${i + 1}: ${pairs[i][0]} ${put[i] == null ? 'Belum ada jawapan.' : 'Jawapan: ' + pairs[put[i]][1]}`);
      });
      chips.forEach((c) => c.classList.toggle('used', put.includes(+c.dataset.a)));
      w.classList.toggle('full', put.every((v) => v != null));
    }
    const nextEmpty = () => { const k = put.findIndex((v) => v == null); return k === -1 ? null : k; };
    w.addEventListener('click', (ev) => {
      const row = ev.target.closest('.tny-row'), chip = ev.target.closest('.tny-chip');
      if (row) {
        const q = +row.dataset.q;
        if (put[q] != null) { put[q] = null; say(`Soalan ${q + 1} kosong semula. Pilih jawapan lain.`, `Question ${q + 1} is empty again. Choose another answer.`); }
        else say(`Pilih jawapan untuk soalan ${q + 1}.`, `Choose an answer for question ${q + 1}.`);
        cur = q;
      } else if (chip) {
        if (cur == null) cur = nextEmpty();
        if (cur == null) return;
        const a = +chip.dataset.a, q = cur;
        put[q] = a; cur = nextEmpty();
        if (cur == null) say(`Soalan ${q + 1}: “${pairs[a][1]}” Semua soalan sudah ada jawapan.`, `Question ${q + 1} has its answer. Every question has an answer now.`);
        else say(`Soalan ${q + 1}: “${pairs[a][1]}” Sekarang pilih jawapan untuk soalan ${cur + 1}.`, `Question ${q + 1} has an answer. Now choose one for question ${cur + 1}.`);
        if (S.pref('readAloud', false)) S.speak(pairs[a][1]);
      } else return;
      S.sfx('tap'); paint(); ctx.changed();
    });
    // Enter on a question or an answer acts on that button, not on the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.tny-row,.tny-chip')) ev.stopPropagation(); });
    paint();
    say('Pilih jawapan untuk soalan 1.', 'Choose an answer for question 1.');
    return {
      speak: () => pairs.map((p, i) => `${i + 1}. ${p[0]}`).join(' ') + ' Jawapan: ' + order.map(([a]) => a).join(' '),
      ready: () => put.every((v) => v != null),
      check() {
        const bad = put.map((a, i) => a !== i);
        rows.forEach((r, i) => { r.classList.remove('cur'); r.classList.add(bad[i] ? 'wrong' : 'right'); });
        const k = bad.indexOf(true);
        if (k === -1) return { ok: true };
        const ka = pairs[put[k]][2], kq = pairs[k][2];
        if (KIND[ka] && KIND[kq] && ka !== kq) {
          return { ok: false, msg: `“${esc(pairs[put[k]][1])}” ialah jawapan tentang ${KIND[ka][0]}. Soalan ${k + 1} bertanya tentang ${KIND[kq][0]}.<span class="gloss">That answer is about ${KIND[ka][1]}. Question ${k + 1} asks about ${KIND[kq][1]}.</span>` };
        }
        return { ok: false, msg: g('Baca soalan dan jawapan yang bertanda sekali lagi.', 'Read the marked question and answer again.') };
      },
      retry() {
        rows.forEach((r, i) => { if (r.classList.contains('wrong')) put[i] = null; });
        cur = nextEmpty(); paint();
        say('Jawapan yang tidak padan sudah kembali ke bawah.', 'The answers that did not match have gone back down.');
      },
      reveal() {
        pairs.forEach((_, i) => { put[i] = i; });
        cur = null; paint();
        rows.forEach((r) => r.classList.add('right'));
        say('Setiap soalan dengan jawapannya.', 'Each question with its answer.');
      },
      lock(on) { w.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- tny-tanya: one park picture, every question word ----------
     Tap a question word to see a question about the picture; say an answer,
     then tap to see the answer, with a ring on the part of the picture that
     shows it. A picture to explore; it does not mark. */
  const TQ = [
    { w: 'apa', q: `${hl('Apa')} yang ada di tangan Siti?`, a: `Ada ${hl('aiskrim')} di tangan Siti.`, en: 'What is in Siti’s hand? An ice cream.', ring: [193, 86, 15, 22] },
    { w: 'siapa', q: `${hl('Siapa')} yang menendang bola?`, a: `${hl('Ali')} yang menendang bola.`, en: 'Who is kicking the ball? Ali is.', ring: [268, 108, 30, 46] },
    { w: 'di mana', q: `${hl('Di mana')} mereka bermain?`, a: `Mereka bermain ${hl('di taman')}.`, en: 'Where are they playing? At the park.', ring: [112, 102, 32, 16] },
    { w: 'bila', q: `${hl('Bila')} mereka bermain?`, a: `Mereka bermain ${hl('pada pukul lapan pagi')}.`, en: 'When are they playing? At eight o’clock in the morning.', ring: [112, 46, 25, 25] },
    { w: 'berapa', q: `${hl('Berapa')} ekor burung di atas pokok?`, a: `Ada ${hl('tiga')} ekor burung.`, en: 'How many birds are in the tree? Three.', ring: [48, 32, 46, 19] },
    { w: 'mengapa', q: `${hl('Mengapa')} Siti memakai topi?`, a: `Siti memakai topi ${hl('kerana')} hari panas.`, en: 'Why is Siti wearing a hat? Because it is hot.', ring: [214, 80, 26, 17] },
    { w: 'bagaimana', q: `${hl('Bagaimana')} Ali datang ke taman?`, a: `Ali datang ke taman ${hl('dengan basikal')}.`, en: 'How did Ali come to the park? By bicycle.', ring: [161, 127, 32, 22] },
  ];
  const TAMAN = '<circle class="kin" cx="306" cy="28" r="15"/><path class="ink" d="M306 4v5M306 47v5M282 28h5M325 28h5M289 11l4 4M319 41l4 4M323 11l-4 4M293 41l-4 4"/>'
    + GR + '<rect class="fill" x="41" y="86" width="14" height="64" rx="2"/><ellipse class="fill" cx="48" cy="66" rx="40" ry="30"/>'
    + [20, 48, 76].map((x) => bird(x, 66 - 30 * Math.sqrt(1 - ((x - 48) / 40) ** 2) + 2, 0.34)).join('')
    + '<path class="ink" d="M112 150V64"/>' + clock(112, 46, 18, 8, false)
    + '<rect class="paper" x="88" y="92" width="48" height="20" rx="3"/><text class="tny-sign" x="112" y="106">Taman</text>'
    + '<circle class="tny-bike" cx="144" cy="137" r="12"/><circle class="tny-bike" cx="178" cy="137" r="12"/><path class="tny-bike" d="M144 137l12-20h16l6 20M156 117l6 20h-18M172 117l-2-8M165 109h10M156 117l-2-6M149 111h9"/>'
    + P(214, FLOOR, 0.9, { hair: 'long', armUp: true })
    + '<g transform="translate(214 150) scale(.9)"><ellipse class="dye" cx="0" cy="-74" rx="22" ry="5"/><path class="dye" d="M-12 -76q0-14 12-14t12 14z"/></g>'
    + '<path class="kin" d="M187 86l6 15 6-15z"/><circle class="paper" cx="193" cy="81" r="7"/>'
    + P(268, FLOOR, 0.9, { run: true }) + ball(304, 142, 8)
    + nm(214, 'Siti') + nm(268, 'Ali')
    + TQ.map((x, i) => `<ellipse class="tny-ring" data-k="${i}" cx="${x.ring[0]}" cy="${x.ring[1]}" rx="${x.ring[2]}" ry="${x.ring[3]}"/>`).join('');
  S.widget('tny-tanya', (host) => {
    let pick = null, shown = false, status = '';
    const w = el('div', 'tny-x');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="Di taman. Ada tiga ekor burung di atas pokok, jam, papan tanda Taman dan sebuah basikal. Siti memakai topi dan memegang aiskrim. Ali menendang bola.">${TAMAN}</svg>
      <div class="tny-words" role="group" aria-label="Kata tanya">${TQ.map((x, i) => `<button type="button" class="tny-w" data-i="${i}" aria-pressed="false">${x.w}</button>`).join('')}</div>
      <div class="tny-card" aria-live="polite"></div>`;
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.tny-w')], rings = [...w.querySelectorAll('.tny-ring')], card = w.querySelector('.tny-card');
    function paint() {
      btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === pick)));
      rings.forEach((r) => r.classList.toggle('on', shown && +r.dataset.k === pick));
      if (pick == null) { card.innerHTML = `<p>${g('Tekan satu kata tanya.', 'Tap a question word.')}</p>`; return; }
      const x = TQ[pick];
      card.innerHTML = `<p>${x.q}</p>${shown ? `<p>${x.a}</p><span class="gloss">${x.en}</span>` : '<button type="button" class="btn tny-show">Lihat jawapan</button>'}<p class="tny-st">${status}</p>`;
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.tny-w'), show = ev.target.closest('.tny-show');
      if (b) {
        pick = +b.dataset.i; shown = false;
        status = g(`Kamu memilih ${TQ[pick].w}. Jawab soalan ini dahulu, kemudian lihat jawapan.`, `You chose ${TQ[pick].w}. Answer the question first, then look at the answer.`);
        if (S.pref('readAloud', false)) S.speak(plain(TQ[pick].q));
      } else if (show && pick != null) {
        shown = true;
        status = g('Lihat bulatan dalam gambar.', 'Look at the ring in the picture.');
        if (S.pref('readAloud', false)) S.speak(plain(TQ[pick].a));
      } else return;
      S.sfx('tap'); paint();
      if (show) { const nb = btns[pick]; if (nb) nb.focus({ preventScroll: true }); }
    });
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.tny-w,.tny-show')) ev.stopPropagation(); });
    paint();
    return {
      speak: () => (pick == null ? TQ.map((x) => x.w).join(', ') : plain(TQ[pick].q) + (shown ? ' ' + plain(TQ[pick].a) : '')),
      ready: () => true,
      check: () => ({ ok: true }),
      retry() {},
      reveal() { if (pick == null) pick = 0; shown = true; status = ''; paint(); },
      lock(on) { w.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- the topic ---------- */
  const BUILD_Q = g('Mulakan dengan kata tanya. Akhiri dengan tanda soal.', 'Start with the question word. End with the question mark.');
  const DOT = g('Noktah untuk ayat yang memberitahu. Ayat ini bertanya.', 'A full stop is for a telling sentence. This sentence asks.');
  const CHOOSE = g('Pilih kata tanya yang betul.', 'Choose the right question word.');
  const MATCH = g('Padankan setiap soalan dengan jawapannya.', 'Match each question to its answer.');

  window.Studio.topic({
    id: 'b-tanya', subject: 'malay', title: 'Kata tanya',
    unit: 'Tatabahasa',
    blurb: g('Kenali kata tanya: apa, siapa, di mana, bila, berapa, mengapa dan bagaimana. Pilih kata tanya yang betul, dan jawab soalan dengan tepat.',
      'Meet the Malay question words for what, who, where, when, how many, why and how. Choose the right one, and answer each question the right way.'),
    badge: { name: 'Pandai bertanya', glyph: 'say' },
    lessons: [
      {
        id: 'apa-siapa', title: 'Apa dan siapa', mins: 5,
        goal: g('Gunakan siapa untuk orang, dan apa untuk benda dan haiwan.', 'Use siapa for people, and apa for things and animals.'),
        screens: [
          { type: 'choice', fig: pic('tny-siapa', 'Siti bertanya, Siapa itu? Di sebelah kanan ada Ali dan sebiji bola.'),
            ask: g('Siti bertanya, “Siapa itu?” Apakah jawapannya?', 'Siti asks, “Siapa itu?” What is the answer?'),
            options: ['Itu Ali.', 'Itu bola.'], answer: 0, cols: true,
            wrong: { 1: g('Bola ialah benda. Baca kata pertama dalam soalan Siti sekali lagi.', 'A ball is a thing. Read the first word of Siti’s question again.') },
            hint: g('Ingat soalan “Siapa nama kamu?” Apakah jawapan kamu?', 'Think of the question “Siapa nama kamu?” (What is your name?) What do you answer?'),
            why: g('Siapa bertanya tentang orang. Ali ialah orang, jadi jawapannya “Itu Ali.”', 'Siapa asks about a person. Ali is a person, so the answer is “Itu Ali.”') },
          { type: 'choice', fig: pic('tny-apa', 'Siti bertanya, Apa itu? Di sebelah kanan ada Ali dan sebiji bola.'),
            ask: g('Sekarang Siti bertanya, “Apa itu?” Apakah jawapannya?', 'Now Siti asks, “Apa itu?” What is the answer?'),
            options: ['Itu Ali.', 'Itu bola.'], answer: 1, cols: true,
            wrong: { 0: g('Ali ialah orang. Soalan ini tidak bermula dengan siapa.', 'Ali is a person. This question does not start with siapa.') },
            hint: g('Soalan ini bermula dengan apa, bukan siapa. Lihat gambar sekali lagi.', 'This question starts with apa, not siapa. Look at the picture again.'),
            why: g('Apa bertanya tentang benda. Bola ialah benda, jadi jawapannya “Itu bola.”', 'Apa asks about a thing. A ball is a thing, so the answer is “Itu bola.”') },
          { type: 'say', title: 'Kata tanya',
            text: [g(`Siapa dan apa ialah ${term('kata tanya')}. Kita menggunakan kata tanya untuk bertanya.`, 'Siapa and apa are question words. We use question words to ask.'),
              g('Siapa untuk orang. Apa untuk benda dan haiwan.', 'Siapa (who) is for people. Apa (what) is for things and animals.')],
            fig: grid([['siapa', 'orang: Ali, cikgu, emak'], ['apa', 'benda dan haiwan: bola, buku, kucing']]) },
          { type: 'sort', ask: g('Kita mahu bertanya tentang setiap satu. Siapa atau apa?', 'We want to ask about each one. Siapa or apa?'), bins: ['siapa', 'apa'],
            items: [['cikgu', 0], ['kucing', 1], ['emak', 0], ['kerusi', 1], ['doktor', 0], ['burung', 1]],
            hint: g('Orang, benda atau haiwan?', 'A person, a thing or an animal?'),
            why: g('Cikgu, emak dan doktor ialah orang. Kerusi ialah benda. Kucing dan burung ialah haiwan.', 'Teachers, mums and doctors are people. A chair is a thing. Cats and birds are animals.') },
          { type: 'choice', fig: pic('tny-kucing', 'Mira menunjuk ke arah seekor kucing dan bertanya.'),
            ask: g('Mira menunjuk ke arah kucing. “… itu?” Kata tanya manakah yang betul?', 'Mira points at the cat. “… itu?” Which question word is right?'),
            options: ['Siapa', 'Apa'], answer: 1, cols: true,
            wrong: { 0: g('Siapa untuk orang. Adakah kucing orang?', 'Siapa is for people. Is a cat a person?') },
            hint: g('Kucing ialah orang, benda atau haiwan?', 'Is a cat a person, a thing or an animal?'),
            why: g('“Apa itu?” Kucing ialah haiwan, jadi kita bertanya dengan apa.', 'A cat is an animal, so we ask with apa.') },
          { type: 'fill', fig: pic('tny-tendang', 'Ali menendang bola di padang.'),
            text: g('Jawapannya: “Ali yang menendang bola.”', 'The answer is: “Ali is the one kicking the ball.”'),
            ask: g('Isi tempat kosong dalam soalan.', 'Fill in the gap in the question.'),
            template: '{0} yang menendang bola?', bank: ['Siapa', 'Apa'], answers: ['Siapa'],
            wrong: { Apa: g('Apa bertanya tentang benda atau haiwan. Adakah Ali benda?', 'Apa asks about a thing or an animal. Is Ali a thing?') },
            hint: g('Lihat jawapannya. Ali ialah orang, benda atau haiwan?', 'Look at the answer. Is Ali a person, a thing or an animal?'),
            why: g('“Siapa yang menendang bola?” Ali ialah orang, jadi kita bertanya dengan siapa.', 'Ali is a person, so we ask with siapa.') },
          { type: 'say', title: 'Tanda soal',
            text: g(`Soalan ialah ${term('ayat tanya')}. Ayat tanya berakhir dengan ${term('tanda soal')}.`, 'A question is an asking sentence. An asking sentence ends with a question mark.'),
            fig: box(`<div class="sx-line">Siapa itu${hl('?')}</div>`) },
          { type: 'widget', text: g('Ali mahu tahu nama guru kelas Mira.', 'Ali wants to know the name of Mira’s class teacher.'),
            ask: g('Bina soalan Ali. Ada dua kad yang tidak diperlukan.', 'Build Ali’s question. Two cards are not needed.'),
            widget: { type: 'build', words: ['Siapa', 'guru', 'kelas', 'kamu', '?'], extra: ['Apa', '.'], hint: BUILD_Q,
              wrong: { Apa: g('Apa bertanya tentang benda atau haiwan. Adakah guru benda?', 'Apa asks about a thing or an animal. Is a teacher a thing?'),
                '.': g('Noktah untuk ayat yang memberitahu. Ali sedang bertanya.', 'A full stop is for a telling sentence. Ali is asking.') } },
            why: g('“Siapa guru kelas kamu?” Guru ialah orang, jadi Ali bertanya dengan siapa. Soalan berakhir dengan tanda soal.', 'A teacher is a person, so Ali asks with siapa. The question ends with a question mark.') },
          { type: 'choice', fig: pic('tny-ayah', 'Mira bertanya kepada Ali. Ali menunjuk ke arah seorang lelaki dan berkata, Itu ayah saya.'),
            ask: g('Ali menjawab, “Itu ayah saya.” Apakah soalan Mira?', 'Ali answers, “That is my dad.” What was Mira’s question?'),
            options: ['Apa itu?', 'Siapa itu.', 'Siapa itu?'], answer: 2,
            wrong: { 0: g('Apa bertanya tentang benda atau haiwan. Adakah ayah benda?', 'Apa asks about a thing or an animal. Is a dad a thing?'),
              1: g('Kata tanya itu betul. Sekarang lihat hujung ayat.', 'The question word is right. Now look at the end.') },
            hint: g('Ayah ialah orang. Lihat juga hujung soalan.', 'A dad is a person. Look at the end of the question too.'),
            why: g('“Siapa itu?” Ayah ialah orang, jadi Mira bertanya dengan siapa. Soalan berakhir dengan tanda soal.', 'A dad is a person, so Mira asks with siapa. The question ends with a question mark.') },
        ],
        takeaways: [
          g('Kata tanya membantu kita bertanya.', 'Question words help us ask.'),
          g('Siapa untuk orang. Apa untuk benda dan haiwan.', 'Siapa is for people. Apa is for things and animals.'),
          g('Ayat tanya berakhir dengan tanda soal.', 'An asking sentence ends with a question mark.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bilakah kita bertanya dengan siapa, dan bilakah dengan apa?', 'In your own words: when do we ask with siapa, and when with apa?'),
          ref: g('Siapa untuk bertanya tentang orang. Apa untuk bertanya tentang benda dan haiwan.', 'Siapa asks about people. Apa asks about things and animals.') },
      },
      {
        id: 'mana-bila', title: 'Di mana dan bila', mins: 5,
        goal: g('Gunakan di mana untuk tempat, dan bila untuk masa.', 'Use di mana for places, and bila for times.'),
        screens: [
          { type: 'choice', fig: pic('tny-meja', 'Seekor kucing di bawah meja. Di atas meja ada sebiji cawan.'),
            ask: g('“Di mana kucing itu?” Lihat gambar. Apakah jawapannya?', '“Where is the cat?” Look at the picture. What is the answer?'),
            options: ['di atas meja', 'di bawah meja', 'pada waktu pagi'], answer: 1,
            wrong: { 0: g('Lihat gambar sekali lagi. Apakah yang ada di atas meja?', 'Look at the picture again. What is on the table?'),
              2: g('Pagi ialah masa. Soalan ini mahu tahu tempat kucing itu.', 'Morning is a time. This question wants to know where the cat is.') },
            hint: g('Cari kucing dalam gambar.', 'Find the cat in the picture.'),
            why: g('Kucing itu di bawah meja. Di mana bertanya tentang tempat.', 'The cat is under the table. Di mana asks about a place.') },
          { type: 'say', title: 'Di mana',
            text: g(`${term('Di mana')} bertanya tentang tempat. Jawapannya sering bermula dengan di: di bawah meja, di sekolah, di rumah.`, 'Di mana (where) asks about a place. The answer often starts with di: under the table, at school, at home.'),
            fig: qa(`${hl('Di mana')} kucing itu?`, `Kucing itu ${hl('di bawah meja')}.`) },
          { type: 'choice', fig: pic('tny-jam', 'Ali berdiri di sebelah katil. Jam menunjukkan pukul tujuh.'),
            text: g('Ali baru bangun tidur.', 'Ali has just woken up.'),
            ask: g('“Bila Ali bangun?” Lihat jam. Apakah jawapannya?', '“When does Ali wake up?” Look at the clock. What is the answer?'),
            options: ['pada pukul sembilan', 'di dalam bilik', 'pada pukul tujuh'], answer: 2,
            wrong: { 0: g('Lihat jam sekali lagi. Jarum pendek menunjuk ke nombor berapa?', 'Look at the clock again. Which number does the short hand point to?'),
              1: g('Di dalam bilik ialah tempat. Soalan ini bermula dengan bila, bukan di mana.', 'In the room is a place. This question starts with bila, not di mana.') },
            hint: g('Lihat jarum pendek pada jam.', 'Look at the short hand on the clock.'),
            why: g('Ali bangun pada pukul tujuh. Bila bertanya tentang masa.', 'Ali wakes up at seven o’clock. Bila asks about a time.') },
          { type: 'say', title: 'Bila',
            text: g(`${term('Bila')} bertanya tentang masa. Jawapannya ialah masa: pagi, petang, semalam, esok, hari Isnin, pukul tujuh.`, 'Bila (when) asks about a time. The answer is a time: morning, afternoon, yesterday, tomorrow, Monday, seven o’clock.'),
            fig: grid([['di mana', 'tempat: di sekolah, di rumah, di taman'], ['bila', 'masa: pagi, semalam, esok, pukul tujuh']]) },
          { type: 'sort', ask: g('Setiap jawapan ini untuk di mana atau bila?', 'Does each answer go with di mana or bila?'), bins: ['di mana', 'bila'],
            items: [['di sekolah', 0], ['semalam', 1], ['di taman', 0], ['pada hari Isnin', 1], ['di rumah nenek', 0], ['pada waktu petang', 1]],
            hint: g('Tempat atau masa?', 'A place or a time?'),
            why: g('Sekolah, taman dan rumah nenek ialah tempat. Semalam, hari Isnin dan waktu petang ialah masa.', 'School, the park and Grandma’s house are places. Yesterday, Monday and the afternoon are times.') },
          { type: 'choice', fig: pic('tny-tendang', 'Ali menendang bola di padang.'),
            ask: g('Siti bertanya kepada Ali, “Di mana kamu bermain bola?” Jawapan manakah yang betul?', 'Siti asks Ali, “Where do you play football?” Which answer is right?'),
            options: ['Saya bermain bola pada waktu petang.', 'Saya bermain bola di padang.', 'Saya bermain bola dengan abang.'], answer: 1,
            wrong: { 0: g('Waktu petang ialah masa. Siti bertanya di mana, bukan bila.', 'The afternoon is a time. Siti asks di mana, not bila.'),
              2: g('Abang ialah orang. Siti tidak bertanya siapa.', 'A big brother is a person. Siti did not ask siapa.') },
            hint: g('Di mana bertanya tentang tempat. Lihat gambar.', 'Di mana asks about a place. Look at the picture.'),
            why: g('“Saya bermain bola di padang.” Padang ialah tempat.', 'A field is a place.') },
          { type: 'fill', fig: pic('cake', 'Sebiji kek hari jadi dengan tiga batang lilin.'),
            text: g('Jawapannya: “Hari jadi saya pada bulan Mei.”', 'The answer is: “My birthday is in May.”'),
            ask: g('Isi tempat kosong dalam soalan.', 'Fill in the gap in the question.'),
            template: '{0} hari jadi kamu?', bank: ['Di mana', 'Bila', 'Siapa'], answers: ['Bila'],
            wrong: { 'Di mana': g('Di mana bertanya tentang tempat. Adakah bulan Mei tempat?', 'Di mana asks about a place. Is May a place?'),
              Siapa: g('Siapa bertanya tentang orang. Adakah bulan Mei orang?', 'Siapa asks about a person. Is May a person?') },
            hint: g('Lihat jawapannya. Bulan Mei ialah tempat atau masa?', 'Look at the answer. Is May a place or a time?'),
            why: g('“Bila hari jadi kamu?” Bulan Mei ialah masa, jadi kita bertanya dengan bila.', 'May is a time, so we ask with bila.') },
          { type: 'widget', fig: pic('tny-kasut', 'Mira mencari kasutnya. Sebelah kasut ada di bawah kerusi.'),
            text: g('Mira tidak dapat mencari kasutnya.', 'Mira cannot find her shoe.'),
            ask: g('Bina soalan Mira.', 'Build Mira’s question.'),
            widget: { type: 'build', words: ['Di mana', 'kasut', 'saya', '?'], extra: ['Bila', '.'], hint: BUILD_Q,
              wrong: { Bila: g('Bila bertanya tentang masa. Adakah Mira mahu tahu masa?', 'Bila asks about a time. Does Mira want to know a time?'),
                '.': g('Noktah untuk ayat yang memberitahu. Mira sedang bertanya.', 'A full stop is for a telling sentence. Mira is asking.') } },
            why: g('“Di mana kasut saya?” Mira mahu tahu tempat kasutnya.', 'Mira wants to know where her shoe is.') },
          { type: 'choice', text: g('Amin bertanya kepada Siti.', 'Amin asks Siti a question.'),
            ask: g('“Bila kamu pergi ke rumah nenek?” Jawapan manakah yang betul?', '“When do you go to Grandma’s house?” Which answer is right?'),
            options: ['Saya pergi ke Tampines.', 'Saya pergi pada hari Sabtu.', 'Saya pergi dengan emak.'], answer: 1,
            wrong: { 0: g('Tampines ialah tempat. Amin tidak bertanya di mana.', 'Tampines is a place. Amin did not ask di mana.'),
              2: g('Emak ialah orang. Amin tidak bertanya siapa.', 'Mum is a person. Amin did not ask siapa.') },
            hint: g('Bila bertanya tentang apa? Cari jawapan itu.', 'What does bila ask about? Find that answer.'),
            why: g('“Saya pergi pada hari Sabtu.” Hari Sabtu ialah masa.', 'Saturday is a time.') },
        ],
        takeaways: [
          g('Di mana bertanya tentang tempat: di sekolah, di rumah.', 'Di mana asks about a place: at school, at home.'),
          g('Bila bertanya tentang masa: pagi, esok, hari Sabtu.', 'Bila asks about a time: morning, tomorrow, Saturday.'),
          g('Jawab di mana dengan tempat, dan bila dengan masa.', 'Answer di mana with a place, and bila with a time.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara di mana dengan bila?', 'In your own words: what is the difference between di mana and bila?'),
          ref: g('Di mana bertanya tentang tempat. Bila bertanya tentang masa.', 'Di mana asks about a place. Bila asks about a time.') },
      },
      {
        id: 'berapa-mengapa', title: 'Berapa, mengapa dan bagaimana', mins: 5,
        goal: g('Jawab berapa dengan nombor, mengapa dengan kerana, dan bagaimana dengan cara.', 'Answer berapa with a number, mengapa with kerana, and bagaimana with the way.'),
        screens: [
          { type: 'choice', fig: pic('tny-kucing3', 'Tiga ekor kucing duduk di atas tikar.'),
            ask: g('“Berapa ekor kucing?” Lihat gambar. Apakah jawapannya?', '“How many cats?” Look at the picture. What is the answer?'),
            options: ['Dua ekor.', 'Kucing itu comel.', 'Tiga ekor.'], answer: 2,
            wrong: { 0: g('Kira kucing dalam gambar sekali lagi.', 'Count the cats in the picture again.'),
              1: g('Comel memberitahu rupa kucing. Soalan ini bermula dengan berapa.', 'Comel (cute) tells what the cats look like. This question starts with berapa.') },
            hint: g('Kira kucing satu per satu.', 'Count the cats one by one.'),
            why: g('Tiga ekor. Berapa bertanya tentang bilangan, jadi jawapannya ada nombor.', 'Berapa asks how many, so the answer has a number.') },
          { type: 'say', title: 'Berapa',
            text: g(`${term('Berapa')} bertanya tentang bilangan. Jawapannya ada nombor: tiga ekor, tujuh tahun, dua dolar.`, 'Berapa asks how many or how much. The answer has a number: three, seven years, two dollars.'),
            fig: qa(`${hl('Berapa')} ekor kucing?`, `Ada ${hl('tiga')} ekor kucing.`) },
          { type: 'choice', fig: pic('tny-umur', 'Ali berdiri di sebelah kek hari jadi dengan tujuh batang lilin.'),
            text: g('Hari ini hari jadi Ali.', 'Today is Ali’s birthday.'),
            ask: g('Siti bertanya, “Berapa umur kamu?” Apakah jawapan Ali?', 'Siti asks, “How old are you?” What is Ali’s answer?'),
            options: ['Saya berumur enam tahun.', 'Saya berumur tujuh tahun.', 'Saya sudah besar.'], answer: 1,
            wrong: { 0: g('Kira lilin pada kek sekali lagi.', 'Count the candles on the cake again.'),
              2: g('Jawapan ini tidak memberitahu berapa tahun. Lihat kek dalam gambar.', 'This answer does not tell how many years. Look at the cake in the picture.') },
            hint: g('Kira lilin pada kek.', 'Count the candles on the cake.'),
            why: g('“Saya berumur tujuh tahun.” Ada tujuh batang lilin, dan jawapannya ada nombor.', 'There are seven candles, and the answer has a number.') },
          { type: 'choice', fig: pic('rain', 'Ali memegang payung. Hari hujan.'),
            text: g('Ali membawa payung.', 'Ali is carrying an umbrella.'),
            ask: g('“Mengapa Ali membawa payung?” Apakah jawapannya?', '“Why is Ali carrying an umbrella?” What is the answer?'),
            options: ['Ali membawa payung pada waktu pagi.', 'Ali membawa payung kerana hari hujan.', 'Ali membawa payung di taman.'], answer: 1,
            wrong: { 0: g('Pagi memberitahu masa. Soalan ini bertanya mengapa, bukan bila.', 'Morning tells a time. This question asks mengapa, not bila.'),
              2: g('Taman ialah tempat. Soalan ini bertanya mengapa, bukan di mana.', 'The park is a place. This question asks mengapa, not di mana.') },
            hint: g('Lihat gambar. Apakah yang turun dari langit?', 'Look at the picture. What is falling from the sky?'),
            why: g('Ali membawa payung kerana hari hujan. Mengapa bertanya tentang sebab.', 'Mengapa asks for a reason.') },
          { type: 'say', title: 'Mengapa dan kerana',
            text: g(`${term('Mengapa')} bertanya tentang sebab. Jawapannya ada kata ${term('kerana')}.`, 'Mengapa (why) asks for a reason. The answer has the word kerana (because).'),
            fig: qa(`${hl('Mengapa')} Ali membawa payung?`, `Ali membawa payung ${hl('kerana')} hari hujan.`) },
          { type: 'fill', fig: pic('tny-tidur', 'Mira tidur di atas katil. Di luar tingkap ada bulan.'),
            text: g('“Mengapa Mira tidur awal?”', '“Why does Mira go to bed early?”'),
            ask: g('Isi tempat kosong dalam jawapan.', 'Fill in the gap in the answer.'),
            template: 'Mira tidur awal {0} dia penat.', bank: ['pada', 'kerana', 'di'], answers: ['kerana'],
            wrong: { pada: g('Pada sering memberitahu masa, seperti pada waktu malam. Soalan ini bertanya tentang sebab.', 'Pada often tells a time, like at night. This question asks for a reason.'),
              di: g('Di memberitahu tempat, seperti di rumah. Soalan ini bertanya tentang sebab.', 'Di tells a place, like at home. This question asks for a reason.') },
            hint: g('Soalan mengapa memerlukan sebab. Kata manakah yang memulakan sebab?', 'A mengapa question needs a reason. Which word starts a reason?'),
            why: g('“Mira tidur awal kerana dia penat.” Kerana memberikan sebab.', 'Kerana gives the reason.') },
          { type: 'choice', fig: pic('tny-bas', 'Siti berdiri di sebelah bas sekolah.'),
            text: g(`${term('Bagaimana')} bertanya tentang cara.`, 'Bagaimana (how) asks about the way something is done.'),
            ask: g('Amin bertanya, “Bagaimana kamu pergi ke sekolah?” Apakah jawapan Siti?', 'Amin asks, “How do you go to school?” What is Siti’s answer?'),
            options: ['Saya pergi ke sekolah pada pukul tujuh.', 'Saya menaiki kereta ke sekolah.', 'Saya menaiki bas ke sekolah.'], answer: 2,
            wrong: { 0: g('Pukul tujuh memberitahu masa. Amin bertanya bagaimana, bukan bila.', 'Seven o’clock tells a time. Amin asks bagaimana, not bila.'),
              1: g('Lihat gambar sekali lagi. Adakah itu kereta?', 'Look at the picture again. Is that a car?') },
            hint: g('Lihat apa yang ada di sebelah Siti.', 'Look at what is next to Siti.'),
            why: g('“Saya menaiki bas ke sekolah.” Bagaimana bertanya tentang cara, dan Siti pergi dengan bas.', 'Bagaimana asks about the way, and Siti goes by bus.') },
          { type: 'widget', fig: pic('tny-minum', 'Ali berpeluh dan minum air dari botol. Hari panas.'),
            text: g('“Mengapa Ali minum air?”', '“Why is Ali drinking water?”'),
            ask: g('Bina jawapan.', 'Build the answer.'),
            widget: { type: 'build', words: ['Ali', 'minum', 'air', 'kerana', 'dia', 'dahaga', '.'], extra: ['?'],
              hint: g('Mulakan dengan Ali. Kemudian berikan sebab dengan kerana.', 'Start with Ali. Then give the reason with kerana.'),
              wrong: { '?': g('Tanda soal untuk soalan. Ayat ini menjawab soalan.', 'A question mark is for a question. This sentence answers a question.') } },
            why: g('“Ali minum air kerana dia dahaga.” Kerana memberikan sebab.', 'Kerana gives the reason.') },
          { type: 'choice', fig: pic('tny-ikan4', 'Empat ekor ikan berenang di dalam akuarium.'),
            text: g('Ali bertanya, “Berapa ekor ikan di dalam akuarium?” Siti menjawab, “Ikan itu besar.”', 'Ali asks, “How many fish are in the tank?” Siti answers, “The fish are big.”'),
            ask: g('Mengapa jawapan Siti tidak betul?', 'Why is Siti’s answer not right?'),
            options: ['Jawapan Siti tidak ada tanda soal.', 'Jawapan Siti tidak ada nombor.', 'Jawapan Siti terlalu pendek.'], answer: 1,
            wrong: { 0: g('Tanda soal untuk soalan. Siti menjawab, bukan bertanya.', 'A question mark is for a question. Siti is answering, not asking.'),
              2: g('Jawapan pendek boleh betul, seperti “Tiga ekor.” Lihat kata tanya dalam soalan Ali.', 'A short answer can be right, like “Tiga ekor.” Look at the question word in Ali’s question.') },
            hint: g('Ali bertanya dengan berapa. Apakah yang mesti ada dalam jawapan?', 'Ali asks with berapa. What must the answer have?'),
            why: g('Berapa memerlukan nombor. Siti patut menjawab, “Ada empat ekor ikan.”', 'Berapa needs a number. Siti should answer, “There are four fish.”') },
        ],
        takeaways: [
          g('Berapa bertanya tentang bilangan. Jawapannya ada nombor.', 'Berapa asks how many. The answer has a number.'),
          g('Mengapa bertanya tentang sebab. Jawapannya ada kata kerana.', 'Mengapa asks why. The answer has the word kerana.'),
          g('Bagaimana bertanya tentang cara, seperti menaiki bas.', 'Bagaimana asks how, like by bus.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita menjawab soalan mengapa?', 'In your own words: how do we answer a mengapa question?'),
          ref: g('Kita memberikan sebab. Jawapan untuk mengapa ada kata kerana.', 'We give a reason. An answer to mengapa has the word kerana.') },
      },
      {
        id: 'tanya-jawab', title: 'Bertanya dan menjawab', mins: 5,
        goal: g('Padankan soalan dengan jawapan, bina soalan, dan tulis soalan sendiri.', 'Match questions to answers, build questions, and write a question of your own.'),
        screens: [
          { type: 'choice', fig: pic('tny-bedok', 'Siti bertanya. Ali menjawab, Saya tinggal di Bedok.'),
            ask: g('Ali menjawab, “Saya tinggal di Bedok.” Apakah soalan Siti?', 'Ali answers, “I live in Bedok.” What was Siti’s question?'),
            options: ['Siapa kawan kamu?', 'Di mana kamu tinggal?', 'Bila kamu pulang?'], answer: 1,
            wrong: { 0: g('Siapa bertanya tentang orang. Adakah Bedok orang?', 'Siapa asks about a person. Is Bedok a person?'),
              2: g('Bila bertanya tentang masa. Adakah Bedok masa?', 'Bila asks about a time. Is Bedok a time?') },
            hint: g('Bedok ialah orang, masa atau tempat?', 'Is Bedok a person, a time or a place?'),
            why: g('“Di mana kamu tinggal?” Bedok ialah tempat, jadi Siti bertanya dengan di mana.', 'Bedok is a place, so Siti asks with di mana.') },
          { type: 'say', title: 'Lihat jawapan',
            text: g('Jawapan membantu kita memilih kata tanya. Apakah yang kita mahu tahu?', 'The answer helps us choose the question word. What do we want to know?'),
            fig: grid([['siapa', 'orang'], ['apa', 'benda, haiwan'], ['di mana', 'tempat'], ['bila', 'masa'], ['berapa', 'nombor'], ['mengapa', 'sebab: kerana'], ['bagaimana', 'cara']]) },
          { type: 'widget', ask: MATCH,
            widget: { type: 'tny-match', pairs: [['Siapa nama kamu?', 'Nama saya Nas.', 'orang'], ['Berapa ekor kucing kamu?', 'Dua ekor.', 'nombor'], ['Bila kamu bangun?', 'Pada pukul enam.', 'masa'], ['Di mana kamu belajar?', 'Di sekolah.', 'tempat']] },
            hint: g('Lihat kata tanya dalam setiap soalan.', 'Look at the question word in each question.'),
            why: g('Siapa: nama orang. Berapa: nombor. Bila: masa. Di mana: tempat.', 'Siapa: a person’s name. Berapa: a number. Bila: a time. Di mana: a place.') },
          { type: 'choice', fig: pic('tny-burung4', 'Empat ekor burung hinggap di atas pokok.'),
            text: g(`Kita boleh menambah ${term('kah')} pada kata tanya: apakah, siapakah, berapakah. Maknanya sama.`, 'We can add kah to a question word: apakah, siapakah, berapakah. The meaning is the same.'),
            ask: g('“Berapakah bilangan burung di atas pokok?” Apakah jawapannya?', '“How many birds are in the tree?” What is the answer?'),
            options: ['Ada tiga ekor burung.', 'Burung itu kecil.', 'Ada empat ekor burung.'], answer: 2,
            wrong: { 0: g('Kira burung dalam gambar sekali lagi.', 'Count the birds in the picture again.'),
              1: g('Kecil tidak memberitahu bilangan. Berapakah sama dengan berapa.', 'Kecil (small) does not tell how many. Berapakah means the same as berapa.') },
            hint: g('Berapakah sama dengan berapa. Kira burung.', 'Berapakah is the same as berapa. Count the birds.'),
            why: g('Ada empat ekor burung. Berapakah sama dengan berapa, jadi jawapannya ada nombor.', 'Berapakah is the same as berapa, so the answer has a number.') },
          { type: 'widget', fig: pic('tny-bas-jawab', 'Siti berdiri di sebelah bas sekolah dan berkata, Saya menaiki bas ke sekolah.'),
            ask: g('Siti menjawab, “Saya menaiki bas ke sekolah.” Bina soalan Amin.', 'Siti answers, “I take the bus to school.” Build Amin’s question.'),
            widget: { type: 'build', words: ['Bagaimana', 'kamu', 'pergi', 'ke', 'sekolah', '?'], extra: ['Bila'],
              hint: g('Jawapan Siti memberitahu cara. Mulakan dengan kata tanya untuk cara.', 'Siti’s answer tells the way. Start with the question word for a way.'),
              wrong: { Bila: g('Bila bertanya tentang masa. Adakah jawapan Siti ada masa?', 'Bila asks about a time. Does Siti’s answer have a time?') } },
            why: g('“Bagaimana kamu pergi ke sekolah?” Bagaimana bertanya tentang cara.', 'Bagaimana asks about the way.') },
          { type: 'choice', text: g('Siti menulis soalan untuk Ali.', 'Siti writes a question for Ali.'),
            ask: g('Soalan manakah yang ditulis dengan betul?', 'Which question is written correctly?'),
            options: ['Mengapa kamu ketawa.', 'Mengapa kamu ketawa?', 'mengapa kamu ketawa?'], answer: 1,
            wrong: { 0: DOT, 2: g('Lihat huruf pertama. Ayat bermula dengan huruf besar.', 'Look at the first letter. A sentence starts with a capital letter.') },
            hint: g('Lihat huruf pertama dan hujung ayat.', 'Look at the first letter and the end of the sentence.'),
            why: g('“Mengapa kamu ketawa?” Soalan bermula dengan huruf besar dan berakhir dengan tanda soal.', 'A question starts with a capital letter and ends with a question mark.') },
          { type: 'choice', fig: pic('tny-zoo', 'Di zoo. Mira melihat seekor gajah dan berkata, Saya melihat gajah. Ali bertanya.'),
            ask: g('Mira menjawab, “Saya melihat gajah.” Apakah soalan Ali?', 'Mira answers, “I see an elephant.” What was Ali’s question?'),
            options: ['Siapakah yang kamu lihat?', 'Bilakah kamu melihat gajah?', 'Apakah yang kamu lihat?'], answer: 2,
            wrong: { 0: g('Siapakah untuk orang. Adakah gajah orang?', 'Siapakah is for people. Is an elephant a person?'),
              1: g('Bilakah bertanya tentang masa. Adakah jawapan Mira ada masa?', 'Bilakah asks about a time. Does Mira’s answer have a time?') },
            hint: g('Gajah ialah orang, benda atau haiwan?', 'Is an elephant a person, a thing or an animal?'),
            why: g('“Apakah yang kamu lihat?” Gajah ialah haiwan, jadi Ali bertanya dengan apakah.', 'An elephant is an animal, so Ali asks with apakah.') },
          { type: 'write', fig: pic('tny-baru', 'Cikgu membawa seorang murid baru ke dalam kelas. Ali mahu bertanya.'),
            text: g('Ada murid baru di dalam kelas. Ali mahu berkenalan dengannya.', 'There is a new pupil in the class. Ali wants to get to know her.'),
            ask: g('Tulis satu soalan untuk murid baru itu.', 'Write one question for the new pupil.'),
            min: 3, end: '?', example: 'Siapa nama kamu?',
            short: g('Tulis soalan yang lengkap, dengan kata tanya.', 'Write a whole question, with a question word.'),
            hint: g('Mulakan dengan kata tanya, seperti siapa, di mana atau berapa.', 'Start with a question word, like siapa, di mana or berapa.'),
            why: g('Soalan yang baik bermula dengan kata tanya dan berakhir dengan tanda soal. Contohnya, “Siapa nama kamu?” atau “Di mana kamu tinggal?”', 'A good question starts with a question word and ends with a question mark.') },
        ],
        takeaways: [
          g('Lihat jawapan untuk memilih kata tanya yang betul.', 'Look at the answer to choose the right question word.'),
          g('Kita boleh menambah kah: apakah, siapakah, bilakah. Maknanya sama.', 'We can add kah: apakah, siapakah, bilakah. The meaning is the same.'),
          g('Soalan bermula dengan huruf besar dan berakhir dengan tanda soal.', 'A question starts with a capital letter and ends with a question mark.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu memilih kata tanya yang betul?', 'In your own words: how do you choose the right question word?'),
          ref: g('Saya fikir apa yang saya mahu tahu. Orang: siapa. Benda: apa. Tempat: di mana. Masa: bila. Nombor: berapa. Sebab: mengapa. Cara: bagaimana.', 'I think about what I want to know. A person: siapa. A thing: apa. A place: di mana. A time: bila. A number: berapa. A reason: mengapa. A way: bagaimana.') },
      },
    ],
    keyIdeas: [
      { id: 'tanya', text: g('<b>Kata tanya</b> membantu kita bertanya. Soalan berakhir dengan tanda soal (?).', 'Question words help us ask. A question ends with a question mark.'),
        say: g('Apakah tugas kata tanya, dan bagaimanakah soalan berakhir?', 'What do question words do, and how does a question end?') },
      { id: 'siapa-apa', text: g('<b>Siapa</b> untuk orang. <b>Apa</b> untuk benda dan haiwan.', 'Siapa (who) is for people. Apa (what) is for things and animals.'),
        say: g('Bilakah kita menggunakan siapa, dan bilakah apa?', 'When do we use siapa, and when apa?') },
      { id: 'mana-bila', text: g('<b>Di mana</b> untuk tempat: di sekolah. <b>Bila</b> untuk masa: pada hari Sabtu.', 'Di mana (where) is for a place. Bila (when) is for a time.'),
        say: g('Apakah perbezaan antara di mana dengan bila?', 'What is the difference between di mana and bila?') },
      { id: 'berapa', text: g('<b>Berapa</b> untuk bilangan. Jawapannya ada nombor: tiga ekor kucing.', 'Berapa (how many, how much) is for a number. The answer has a number.'),
        say: g('Apakah yang mesti ada dalam jawapan untuk berapa?', 'What must an answer to berapa have?') },
      { id: 'mengapa', text: g('<b>Mengapa</b> untuk sebab. Jawapannya ada kata kerana: Ali membawa payung kerana hari hujan.', 'Mengapa (why) is for a reason. The answer has the word kerana (because).'),
        say: g('Bagaimanakah kita menjawab soalan mengapa?', 'How do we answer a mengapa question?') },
      { id: 'bagaimana', text: g('<b>Bagaimana</b> untuk cara: Saya menaiki bas ke sekolah.', 'Bagaimana (how) is for the way something is done.'),
        say: g('Apakah yang ditanya oleh bagaimana?', 'What does bagaimana ask about?') },
    ],
    glossary: [
      { term: 'kata tanya', def: g('Kata yang kita gunakan untuk bertanya: apa, siapa, di mana, bila, berapa, mengapa, bagaimana.', 'A question word.') },
      { term: 'ayat tanya', def: g('Ayat yang bertanya. Ayat tanya berakhir dengan tanda soal.', 'An asking sentence: a question.') },
      { term: 'tanda soal', def: g('Tanda ? di hujung ayat tanya.', 'The question mark.') },
      { term: 'kerana', def: g('Kata yang memberikan sebab. Kita menggunakannya untuk menjawab soalan mengapa.', 'Because. It gives the reason.') },
      { term: 'kah', def: g('Kita boleh menambah kah pada kata tanya: apakah, siapakah, bilakah. Maknanya sama.', 'An ending added to a question word. The meaning stays the same.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'apa-siapa', fig: pic('tny-kucing-jawab', 'Mira menunjuk ke arah seekor kucing dan berkata, Itu kucing saya.'),
        ask: g('Mira menjawab, “Itu kucing saya.” Apakah soalannya?', 'Mira answers, “That is my cat.” What was the question?'),
        options: ['Siapa itu?', 'Apa itu?', 'Apa itu.'], answer: 1,
        why: g('“Apa itu?” Kucing ialah haiwan, jadi kita bertanya dengan apa. Soalan berakhir dengan tanda soal.', 'A cat is an animal, so we ask with apa. A question ends with a question mark.') },
      { type: 'fill', lesson: 'apa-siapa', text: g('Jawapannya: “Encik Rahman yang memandu bas itu.”', 'The answer is: “Mr Rahman is the one driving the bus.”'),
        ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: '{0} yang memandu bas itu?', bank: ['Siapa', 'Apa', 'Bila'], answers: ['Siapa'],
        why: g('“Siapa yang memandu bas itu?” Encik Rahman ialah orang.', 'Mr Rahman is a person.') },
      { type: 'fill', lesson: 'mana-bila', text: g('Jawapannya: “Saya makan di kantin.”', 'The answer is: “I eat in the canteen.”'),
        ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: '{0} kamu makan pada waktu rehat?', bank: ['Di mana', 'Bila', 'Berapa'], answers: ['Di mana'],
        why: g('“Di mana kamu makan pada waktu rehat?” Kantin ialah tempat.', 'The canteen is a place.') },
      { type: 'choice', lesson: 'mana-bila', fig: pic('swim', 'Seorang budak berenang di kolam.'),
        ask: g('“Bila kamu pergi berenang?” Jawapan manakah yang betul?', '“When do you go swimming?” Which answer is right?'),
        options: ['Saya pergi berenang di kolam renang.', 'Saya pergi berenang pada hari Sabtu.', 'Saya pergi berenang dengan ayah.'], answer: 1,
        why: g('Hari Sabtu ialah masa. Bila bertanya tentang masa.', 'Saturday is a time. Bila asks about a time.') },
      { type: 'choice', lesson: 'berapa-mengapa', fig: pic('tny-ikan5', 'Lima ekor ikan berenang di dalam akuarium.'),
        ask: g('“Berapa ekor ikan di dalam akuarium?” Apakah jawapannya?', '“How many fish are in the tank?” What is the answer?'),
        options: ['Ikan itu cantik.', 'Ada lima ekor ikan.', 'Ada empat ekor ikan.'], answer: 1,
        why: g('Ada lima ekor ikan. Berapa memerlukan nombor.', 'There are five fish. Berapa needs a number.') },
      { type: 'choice', lesson: 'berapa-mengapa',
        ask: g('“Mengapa Amin memakai topi?” Jawapan manakah yang betul?', '“Why is Amin wearing a hat?” Which answer is right?'),
        options: ['Amin memakai topi pada waktu tengah hari.', 'Amin memakai topi di padang.', 'Amin memakai topi kerana hari panas.'], answer: 2,
        why: g('Jawapan untuk mengapa memberikan sebab dengan kerana.', 'An answer to mengapa gives a reason with kerana.') },
      { type: 'widget', lesson: 'tanya-jawab', text: g('Jawapannya: “Rumah saya di Jurong.”', 'The answer is: “My house is in Jurong.”'),
        ask: g('Bina soalannya.', 'Build the question.'),
        widget: { type: 'build', words: ['Di mana', 'rumah', 'kamu', '?'], extra: ['Bila', '.'] },
        why: g('“Di mana rumah kamu?” Jurong ialah tempat. Soalan berakhir dengan tanda soal.', 'Jurong is a place. A question ends with a question mark.') },
      { type: 'choice', lesson: 'tanya-jawab',
        ask: g('“Bagaimanakah kamu pulang ke rumah?” Jawapan manakah yang betul?', '“How do you go home?” Which answer is right?'),
        options: ['Saya pulang dengan berjalan kaki.', 'Saya pulang pada pukul satu.', 'Rumah saya di Bedok.'], answer: 0,
        why: g('Bagaimanakah sama dengan bagaimana. Ia bertanya tentang cara: berjalan kaki.', 'Bagaimanakah is the same as bagaimana. It asks about the way: on foot.') },
    ],
    explain: [
      { q: g('Ali bertanya, “Di mana kamu bermain?” Siti menjawab, “Saya bermain pada waktu petang.” Adakah jawapan Siti betul? Mengapa?',
        'Ali asks, “Where do you play?” Siti answers, “I play in the afternoon.” Is Siti’s answer right? Why? You may answer in Malay or English.'),
        points: [g('Jawapan Siti tidak betul.', 'Siti’s answer is not right.'),
          g('Di mana bertanya tentang tempat.', 'Di mana asks about a place.'),
          g('Siti memberitahu masa. Dia patut memberitahu tempat, seperti di taman.', 'Siti told a time. She should tell a place, like at the park.')],
        model: g('Jawapan Siti tidak betul. Di mana bertanya tentang tempat, tetapi Siti memberitahu masa. Siti patut menjawab, “Saya bermain di taman.”',
          'Siti’s answer is not right. Di mana asks about a place, but Siti told a time. She should answer, “Saya bermain di taman.”') },
      { q: g('Cikgu bertanya, “Mengapa kamu lewat?” Amin menjawab, “Saya lewat.” Apakah yang tertinggal dalam jawapan Amin? Mengapa?',
        'The teacher asks, “Why are you late?” Amin answers, “I am late.” What is missing from Amin’s answer? Why? You may answer in Malay or English.'),
        points: [g('Amin tidak memberikan sebab.', 'Amin did not give a reason.'),
          g('Mengapa bertanya tentang sebab.', 'Mengapa asks for a reason.'),
          g('Jawapan perlu ada kerana, seperti “kerana bas lambat datang”.', 'The answer needs kerana, like “because the bus came late”.')],
        model: g('Amin tidak memberikan sebab. Mengapa bertanya tentang sebab, jadi jawapannya perlu ada kerana. Contohnya, “Saya lewat kerana bas lambat datang.”',
          'Amin did not give a reason. Mengapa asks for a reason, so the answer needs kerana. For example, “Saya lewat kerana bas lambat datang.”') },
    ],
    simulate: [
      { title: 'Tanya tentang gambar',
        intro: g('Tekan satu kata tanya. Jawab soalan itu dahulu, kemudian lihat jawapan.', 'Tap a question word. Answer the question first, then look at the answer.'),
        widget: { type: 'tny-tanya' },
        prompts: [
          g('Tekan berapa. Kira burung sendiri sebelum melihat jawapan.', 'Tap berapa. Count the birds yourself before you look at the answer.'),
          g('Tekan bila. Apakah dalam gambar yang memberitahu masa?', 'Tap bila. What in the picture tells the time?'),
          g('Tekan mengapa. Cari kata kerana dalam jawapan.', 'Tap mengapa. Find the word kerana in the answer.'),
          g('Cuba semua tujuh kata tanya.', 'Try all seven question words.'),
        ] },
      { title: 'Padankan soalan', intro: MATCH,
        screens: [
          { type: 'widget', ask: MATCH,
            widget: { type: 'tny-match', pairs: [['Apa itu?', 'Itu buku saya.', 'benda'], ['Siapa itu?', 'Itu abang saya.', 'orang'], ['Di mana buku kamu?', 'Di dalam beg.', 'tempat']] },
            hint: g('Lihat kata tanya dalam setiap soalan.', 'Look at the question word in each question.'),
            why: g('Apa: benda. Siapa: orang. Di mana: tempat.', 'Apa: a thing. Siapa: a person. Di mana: a place.') },
          { type: 'widget', ask: MATCH,
            widget: { type: 'tny-match', pairs: [['Bila kamu pergi ke pasar?', 'Pada hari Sabtu.', 'masa'], ['Berapa umur adik kamu?', 'Empat tahun.', 'nombor'], ['Mengapa kamu gembira?', 'Saya gembira kerana saya mendapat hadiah.', 'sebab']] },
            hint: g('Lihat kata tanya dalam setiap soalan.', 'Look at the question word in each question.'),
            why: g('Bila: masa. Berapa: nombor. Mengapa: sebab, dengan kerana.', 'Bila: a time. Berapa: a number. Mengapa: a reason, with kerana.') },
          { type: 'widget', ask: MATCH,
            widget: { type: 'tny-match', pairs: [['Bagaimana kamu pulang?', 'Saya pulang dengan berjalan kaki.', 'cara'], ['Siapa guru kamu?', 'Cikgu Rahmah.', 'orang'], ['Berapa harga buku ini?', 'Tiga dolar.', 'nombor'], ['Bila kamu tidur?', 'Pada pukul sembilan malam.', 'masa']] },
            hint: g('Lihat kata tanya dalam setiap soalan.', 'Look at the question word in each question.'),
            why: g('Bagaimana: cara. Siapa: orang. Berapa: nombor. Bila: masa.', 'Bagaimana: the way. Siapa: a person. Berapa: a number. Bila: a time.') },
        ] },
      { title: 'Pilih kata tanya', intro: g('Baca jawapan, kemudian pilih kata tanya untuk soalan.', 'Read the answer, then choose the question word for the question.'),
        screens: [
          { type: 'fill', text: g('Jawapannya: “Itu kakak saya.”', 'The answer is: “That is my big sister.”'), ask: CHOOSE,
            template: '{0} itu?', bank: ['Siapa', 'Apa', 'Bila'], answers: ['Siapa'],
            wrong: { Apa: g('Apa untuk benda dan haiwan. Adakah kakak benda?', 'Apa is for things and animals. Is a big sister a thing?'),
              Bila: g('Bila bertanya tentang masa. Adakah jawapan ini ada masa?', 'Bila asks about a time. Does this answer have a time?') },
            hint: g('Kakak ialah orang, benda atau haiwan?', 'Is a big sister a person, a thing or an animal?'),
            why: g('“Siapa itu?” Kakak ialah orang.', 'A big sister is a person.') },
          { type: 'fill', text: g('Jawapannya: “Saya tinggal di Woodlands.”', 'The answer is: “I live in Woodlands.”'), ask: CHOOSE,
            template: '{0} kamu tinggal?', bank: ['Di mana', 'Bila', 'Berapa'], answers: ['Di mana'],
            wrong: { Bila: g('Bila bertanya tentang masa. Adakah Woodlands masa?', 'Bila asks about a time. Is Woodlands a time?'),
              Berapa: g('Berapa memerlukan nombor. Adakah jawapan ini ada nombor?', 'Berapa needs a number. Does this answer have a number?') },
            hint: g('Woodlands ialah tempat atau masa?', 'Is Woodlands a place or a time?'),
            why: g('“Di mana kamu tinggal?” Woodlands ialah tempat.', 'Woodlands is a place.') },
          { type: 'fill', text: g('Jawapannya: “Saya pergi ke perpustakaan pada hari Rabu.”', 'The answer is: “I go to the library on Wednesday.”'), ask: CHOOSE,
            template: '{0} kamu pergi ke perpustakaan?', bank: ['Bila', 'Di mana', 'Mengapa'], answers: ['Bila'],
            wrong: { 'Di mana': g('Soalan ini sudah ada tempat: perpustakaan. Apakah lagi yang ada dalam jawapan?', 'The question already has the place: the library. What else is in the answer?'),
              Mengapa: g('Mengapa memerlukan sebab dengan kerana. Adakah jawapan ini ada kerana?', 'Mengapa needs a reason with kerana. Does this answer have kerana?') },
            hint: g('Hari Rabu ialah tempat atau masa?', 'Is Wednesday a place or a time?'),
            why: g('“Bila kamu pergi ke perpustakaan?” Hari Rabu ialah masa.', 'Wednesday is a time.') },
          { type: 'fill', text: g('Jawapannya: “Ada enam batang pensel.”', 'The answer is: “There are six pencils.”'), ask: CHOOSE,
            template: '{0} batang pensel di dalam kotak?', bank: ['Berapa', 'Apa', 'Bila'], answers: ['Berapa'],
            wrong: { Apa: g('Apa untuk benda. Jawapan ini memberitahu bilangan pensel.', 'Apa is for a thing. This answer tells how many pencils.'),
              Bila: g('Bila bertanya tentang masa. Adakah jawapan ini ada masa?', 'Bila asks about a time. Does this answer have a time?') },
            hint: g('Jawapannya ada nombor.', 'The answer has a number.'),
            why: g('“Berapa batang pensel di dalam kotak?” Enam ialah nombor.', 'Six is a number.') },
          { type: 'fill', text: g('Jawapannya: “Adik menangis kerana dia jatuh.”', 'The answer is: “My little brother is crying because he fell.”'), ask: CHOOSE,
            template: '{0} adik menangis?', bank: ['Mengapa', 'Bagaimana', 'Di mana'], answers: ['Mengapa'],
            wrong: { Bagaimana: g('Bagaimana bertanya tentang cara. Jawapan ini ada kata kerana.', 'Bagaimana asks about the way. This answer has the word kerana.'),
              'Di mana': g('Di mana bertanya tentang tempat. Adakah jawapan ini ada tempat?', 'Di mana asks about a place. Does this answer have a place?') },
            hint: g('Cari kata kerana dalam jawapan.', 'Find the word kerana in the answer.'),
            why: g('“Mengapa adik menangis?” Jawapannya memberikan sebab dengan kerana.', 'The answer gives a reason with kerana.') },
          { type: 'fill', text: g('Jawapannya: “Ayah menaiki kereta api ke tempat kerja.”', 'The answer is: “Dad takes the train to work.”'), ask: CHOOSE,
            template: '{0} ayah pergi ke tempat kerja?', bank: ['Bagaimana', 'Bila', 'Siapa'], answers: ['Bagaimana'],
            wrong: { Bila: g('Bila bertanya tentang masa. Adakah jawapan ini ada masa?', 'Bila asks about a time. Does this answer have a time?'),
              Siapa: g('Soalan ini sudah ada orang: ayah. Apakah lagi yang ada dalam jawapan?', 'The question already has the person: Dad. What else is in the answer?') },
            hint: g('Jawapan ini memberitahu cara ayah pergi.', 'This answer tells the way Dad goes.'),
            why: g('“Bagaimana ayah pergi ke tempat kerja?” Kereta api ialah caranya.', 'The train is the way he goes.') },
        ] },
    ],
  });
})();
