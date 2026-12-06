/* NasLearn · Malay · Membina ayat (Primary 2, building sentences)
   A sentence tells who (siapa) and what they do (buat apa): Ali menendang
   bola. The doing word is the kata kerja; a sentence about what someone does
   is not whole without it (Siti gambar). Kata adjektif shows sentences
   with no doing word (Adik gembira). A sentence starts with a capital letter and ends with
   a noktah, or a tanda soal when it asks; names of people and places start
   with a capital letter too. A sentence grows with where (di taman) and when
   (pada waktu petang), and di before a place is written apart. The naming
   word comes before the word that describes it (kucing hitam, never hitam
   kucing, a mistake carried over from English). Writing a sentence about a
   picture with a given word (gambar dan perkataan).
   Left out: verbless sentences (Rumah itu besar), time at the front of the
   sentence, the names kata adjektif and kata sifat, tanda seru.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix ayt):
     ayt-betul  tap a word to change its first letter, tap the box at the end
                to choose a noktah or a tanda soal (a Malay fix widget).
     ayt-mesin  rows of chips for siapa, buat apa, di mana and bila. The
                sentence and a drawn picture grow as she taps. Marked against
                a target picture in a lesson; free in Play.
   Topic scenes (ayt-*): pictures for picture sentences, some with the given
   word in a tag at the top left (the -w scenes). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const chips = (list) => box(`<div class="sx-chips">${list.map((x) => `<span>${x}</span>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('b-ayat', `
.ayt{display:grid;gap:12px}
.ayt-last{white-space:nowrap}
.ayt-line{font-size:16px;line-height:1.4;color:var(--ink2);min-height:24px}
.ayt-say{font:400 23px/1.4 var(--text);text-align:center;padding:8px 6px 10px;border-bottom:2.5px solid var(--ink3);min-height:52px}
.ayt-say .ayt-gap{color:var(--ink3);letter-spacing:.05em}
.ayt-say .ayt-hint{font-size:17px;color:var(--ink3)}
.ayt-rows{display:grid;gap:12px}
.ayt-row{display:grid;gap:6px}
.ayt-q{font:700 17px/1.3 var(--text);color:var(--ink)}
.ayt-q .gloss{display:inline;margin:0 0 0 8px}
.ayt-chips{display:flex;flex-wrap:wrap;gap:8px}
.ayt-chip{appearance:none;font:400 19px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.ayt-chip:active{transform:translateY(2px)}
.ayt-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700}
.ayt-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.ayt-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.pic-svg .ayt-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .ayt-z{font:700 18px var(--text);fill:var(--ink3)}
.pic-svg .ayt-tag{font:700 18px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .ayt-qm{font:700 28px var(--text);fill:var(--ink3);text-anchor:middle}
.pic-svg .ayt-sky{fill:color-mix(in srgb,var(--subj) 20%,var(--paper))}
.pic-svg .ayt-win{fill:color-mix(in srgb,var(--subj) 26%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .ayt-red{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .ayt-ray{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round}
.pic-svg .ayt-ray2{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-linecap:round}
.pic-svg .ayt-ring{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:5 5}
.pic-svg .ayt-drop{fill:var(--subj);opacity:.55}
.pic-svg .ayt-thick{fill:none;stroke:var(--ink2);stroke-width:3.4;stroke-linecap:round}
`);

  /* ---------- drawing helpers (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="ayt-name" x="${x}" y="167">${t}</text>`;
  const sun = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="14"/><path class="ayt-ray" d="${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return `M${(x + c * 19).toFixed(1)} ${(y + s * 19).toFixed(1)}L${(x + c * 25).toFixed(1)} ${(y + s * 25).toFixed(1)}`; }).join('')}"/>`;
  const moon = (x, y) => `<path class="kin" d="M${x} ${y - 17}a17 17 0 1 0 15 25a13 13 0 1 1 -15 -25z"/>`;
  const star = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="2.4"/>`;
  const tree = (x) => `<rect class="fill" x="${x - 7}" y="${FLOOR - 62}" width="14" height="62" rx="2"/><circle class="dye" cx="${x}" cy="${FLOOR - 80}" r="30"/>`;
  const flower = (x, h) => {
    const y = FLOOR - h;
    const pet = [0, 72, 144, 216, 288].map((a) => { const r = (a - 90) * Math.PI / 180; return `<circle class="shu" cx="${(x + Math.cos(r) * 6).toFixed(1)}" cy="${(y + Math.sin(r) * 6).toFixed(1)}" r="5"/>`; }).join('');
    return `<path class="ink" d="M${x} ${FLOOR}V${y + 6}"/><path class="fill" d="M${x} ${FLOOR - 12}c6-8 14-8 17-5-5 6-11 8-17 5z"/>${pet}<circle class="kin" cx="${x}" cy="${y}" r="4"/>`;
  };
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/><circle class="ink" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x - r} ${y}q${r} ${r * 0.55} ${2 * r} 0"/>`;
  /** An open book held in front of the child at x, scale k. */
  const book = (x, k) => `<g transform="translate(${x} ${FLOOR}) scale(${k})"><path class="paper" d="M0 -38l-17 -5v21l17 5zM0 -38l17 -5v21l-17 5z"/></g>`;
  /** A child lying asleep on a mat, centred near x. */
  const lie = (x, k, o) => {
    const hair = o && o.hair === 'long'
      ? '<path class="dye" d="M-52 -35c-9 0-15 6-15 14 0 8 4 14 4 20h10c-4-6-6-12-4-18 2-4 6-6 10-6z"/>'
      : '<path class="dye" d="M-52 -34c-8 0-13 6-13 13 3-3 6-4 9-4 1-4 2-7 4-9z"/>';
    return `<g transform="translate(${x + 8} ${FLOOR}) scale(${k})"><rect class="soft" x="-78" y="-7" width="148" height="7" rx="3"/>
      <circle class="paper" cx="-52" cy="-21" r="13"/>${hair}<path class="ink" d="M-57 -21q2.5 2.5 5 0M-49 -21q2.5 2.5 5 0"/>
      <path class="dye" d="M-38 -7v-11q0-14 14-14h70q16 0 16 14v11z"/></g>`;
  };
  const house = '<rect class="fill" x="226" y="84" width="92" height="66"/><path class="dye" d="M216 86L272 44L328 86Z"/><rect class="paper" x="260" y="112" width="24" height="38"/><rect class="paper" x="236" y="98" width="16" height="16"/><rect class="paper" x="292" y="98" width="16" height="16"/>';
  const school = '<g transform="translate(272 150) scale(.78)"><path class="ink" d="M0 -76v-30"/><path class="shu" d="M0 -106h20v12h-20z"/><rect class="fill" x="-62" y="-62" width="124" height="62"/><path class="dye" d="M-70 -62h140l-12-14h-116z"/><rect class="paper" x="-52" y="-50" width="14" height="14"/><rect class="paper" x="-30" y="-50" width="14" height="14"/><rect class="paper" x="16" y="-50" width="14" height="14"/><rect class="paper" x="38" y="-50" width="14" height="14"/><rect class="paper" x="-10" y="-32" width="20" height="32"/></g>';
  /** The given word, in a tag at the top left, as in a school picture task. */
  const tag = (word) => { const w = Math.round(word.length * 10.5 + 30); return `<rect class="paper" x="8" y="8" width="${w}" height="34" rx="7"/><text class="ayt-tag" x="${8 + w / 2}" y="31">${word}</text>`; };

  /* ---------- the sentence machine's parts and its picture ---------- */
  const WHO = { Ali: {}, Siti: { hair: 'long' }, Adik: { k: 0.74 } };
  const ROWS = {
    who: { q: ['Siapa?', 'Who?'], opts: Object.keys(WHO), say: ['siapa', 'who'] },
    act: { q: ['Buat apa?', 'Doing what?'], opts: ['bermain bola', 'membaca buku', 'tidur'], say: ['buat apa', 'what the child does'] },
    place: { q: ['Di mana?', 'Where?'], opts: ['di taman', 'di rumah', 'di sekolah'], say: ['tempat', 'where'] },
    time: { q: ['Bila?', 'When?'], opts: ['pada waktu pagi', 'pada waktu petang', 'pada waktu malam'], say: ['masa', 'when'] },
  };
  const ORDER = ['who', 'act', 'place', 'time'];
  /** Draw the scene a sentence describes: c = { who, act, place, time }, each an option or null. */
  function stage(c) {
    let s = '';
    if (c.time === 'pada waktu malam') s += `<rect class="ayt-sky" x="0" y="0" width="340" height="${FLOOR}"/>${moon(48, 40)}${star(96, 26)}${star(130, 52)}${star(186, 22)}${star(84, 74)}`;
    else if (c.time === 'pada waktu pagi') s += sun(50, 42);
    else if (c.time === 'pada waktu petang') s += `<path class="shu" d="M30 ${FLOOR}a22 22 0 0 1 44 0z"/><path class="ayt-ray2" d="M52 ${FLOOR - 28}v-9M33 ${FLOOR - 20}l-7-6M71 ${FLOOR - 20}l7-6M24 ${FLOOR - 4}h-9M80 ${FLOOR - 4}h9"/>`;
    s += GR;
    if (c.place === 'di taman') s += tree(292) + flower(234, 30) + flower(252, 22);
    else if (c.place === 'di rumah') s += house;
    else if (c.place === 'di sekolah') s += school;
    const X = 150;
    const o = c.who ? WHO[c.who] : null, k = (o && o.k) || 1;
    if (!o) s += `<circle class="ayt-ring" cx="${X}" cy="${FLOOR - 48}" r="30"/><text class="ayt-qm" x="${X}" y="${FLOOR - 38}">?</text>`;
    else if (c.act === 'tidur') s += lie(X, k, o) + `<text class="ayt-z" x="${X - 34}" y="${FLOOR - 44 * k}">Z z</text>`;
    else if (c.act === 'bermain bola') s += P(X, FLOOR, k, Object.assign({}, o, { run: true })) + ball(X + 34 * k, FLOOR - 9, 9);
    else if (c.act === 'membaca buku') s += P(X, FLOOR, k, o) + book(X, k);
    else s += P(X, FLOOR, k, o);
    if (o) s += nm(X, c.who);
    return s;
  }

  /* ---------- scenes ---------- */
  const BOLA = GR + sun(46, 38) + '<path class="ayt-thick" d="M262 150v-46h58v46"/><path class="ink" d="M262 116h58M262 128h58M262 140h58M276 104v46M290 104v46M304 104v46" opacity=".45"/>'
    + P(170, FLOOR, 1, { run: true }) + ball(206, 141, 9) + '<path class="ink" d="M226 136h14M222 146h10" opacity=".6"/>' + nm(170, 'Ali');
  const shelf = () => {
    let s = '<rect class="fill" x="214" y="56" width="108" height="94"/><path class="ink" d="M214 87h108M214 118h108"/>';
    const kinds = ['dye', 'kin', 'paper', 'shu', 'dye', 'paper', 'kin', 'dye'];
    [56, 87, 118].forEach((y0, r) => { let x = 220; for (let i = 0; i < 8; i++) { const w = 9 + ((i + r) % 3) * 2, h = 21 + ((i * 2 + r) % 3) * 2; if (x + w > 318) break; s += `<rect class="${kinds[(i + r) % kinds.length]}" x="${x}" y="${y0 + 31 - h}" width="${w}" height="${h}"/>`; x += w + 2; } });
    return s;
  };
  const PERPUS = GR + shelf() + P(130, FLOOR, 1, { hair: 'long' }) + book(130, 1) + nm(130, 'Siti');
  const siram = (w) => GR + (w ? tag(w) : '') + P(110, FLOOR, 1.1, { hair: 'long', armUp2: true })
    + '<path class="ink" d="M138 76q9-12 18 0"/><path class="dye" d="M134 76h26v22h-26z"/><path class="dye" d="M160 84l24-10 3 5-25 11z"/>'
    + [[196, 84], [204, 96], [212, 86], [220, 100], [200, 108]].map(([x, y]) => `<circle class="ayt-drop" cx="${x}" cy="${y}" r="2.6"/>`).join('')
    + flower(212, 34) + flower(240, 44) + flower(268, 30) + flower(296, 40) + nm(110, 'Emak');
  const LUKIS = GR + P(120, FLOOR, 1, { hair: 'long', armUp2: true }) + '<path class="ink" d="M144 86l22-14"/>'
    + '<path class="ink" d="M178 150l16-84M252 150l-16-84M215 112v38"/><rect class="paper" x="166" y="50" width="98" height="64" rx="2"/><circle class="kin" cx="188" cy="68" r="7"/><path class="dye" d="M170 110q24-26 48-6q18-14 42 6z"/>'
    + nm(120, 'Siti');
  const KUCING = GR + '<rect class="fill" x="204" y="44" width="12" height="106" rx="2"/><rect class="fill" x="198" y="44" width="24" height="12" rx="3"/><path class="ink" d="M204 70h12M204 84h12"/><rect class="dye" x="108" y="104" width="108" height="10" rx="2"/><path class="ink" d="M118 114v36M200 114v36"/>'
    + '<ellipse class="fill" cx="166" cy="92" rx="36" ry="13"/><path class="fill" d="M119 80l-3-15 12 8zM135 74l9-11 1 15z"/><circle class="fill" cx="130" cy="88" r="15"/>'
    + '<path class="ink" d="M122 89q3 3 6 0M133 89q3 3 6 0M200 96q18 2 14-14"/><circle class="dot" cx="130.5" cy="95" r="1.8"/><text class="ayt-z" x="134" y="62">Z z</text>';
  const bird = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="dye" d="M-8 -3l-8 -22 18 14z"/><path class="dye" d="M-20 0l-12 -7 2 13z"/><ellipse class="dye" cx="0" cy="0" rx="20" ry="9"/><circle class="dye" cx="18" cy="-6" r="8"/><path class="kin" d="M25 -8l9 3-9 3z"/><circle class="dot" cx="20" cy="-8" r="1.6"/><path class="dye" d="M0 -2l6 -26 12 19z"/></g>`;
  const BURUNG = GR + tree(70) + tree(270) + sun(300, 30) + bird(150, 64, 1) + bird(218, 40, 0.8);
  const ADIK = GR + '<rect class="ayt-win" x="214" y="20" width="100" height="72" rx="3"/><path class="ink" d="M264 20v72M214 56h100"/>' + moon(238, 38) + star(288, 34) + star(302, 46) + star(240, 76) + star(294, 78)
    + '<rect class="fill" x="30" y="86" width="14" height="64" rx="3"/><rect class="fill" x="44" y="114" width="168" height="18" rx="3"/><rect class="fill" x="204" y="104" width="10" height="46" rx="2"/><path class="ink" d="M52 132v18"/>'
    + '<rect class="paper" x="50" y="100" width="44" height="16" rx="8"/><circle class="paper" cx="74" cy="98" r="13"/><path class="dye" d="M61 96c1-9 7-14 13-14s12 5 13 14c-4-4-8-5-13-5s-9 1-13 5z"/>'
    + '<path class="ink" d="M67 99q2.5 2.5 5 0M76 99q2.5 2.5 5 0"/><path class="dye" d="M88 114c0-12 8-18 20-18h80q16 0 16 18z"/><text class="ayt-z" x="96" y="78">Z z</text>' + nm(120, 'Adik');
  const BELON = GR + tree(54) + P(160, FLOOR, 1, { hair: 'long', armUp2: true }) + '<path class="ink" d="M184 86q12-18 19-32"/><ellipse class="shu" cx="205" cy="34" rx="17" ry="21"/><path class="shu" d="M202 54h6l-3 5z"/>' + nm(160, 'Siti');
  const BEG = GR + school + P(110, FLOOR, 1, { hair: 'long' }) + '<path class="ink" d="M133 124q8-11 16 0"/><rect class="dye" x="126" y="124" width="30" height="24" rx="4"/><path class="ink" d="M131 132h20"/>' + nm(110, 'Mira');
  const sapu = (w) => GR + (w ? tag(w) : '') + '<rect class="fill" x="232" y="96" width="90" height="54"/><path class="ink" d="M277 104v40"/><circle class="dot" cx="271" cy="124" r="2"/><circle class="dot" cx="283" cy="124" r="2"/><path class="paper" d="M248 96v-16h34v16z"/><path class="ink" d="M243 80h44"/>'
    + P(130, FLOOR, 1.1, {}) + '<path class="ayt-thick" d="M138 104l42 40"/><path class="kin" d="M174 140l16-7 12 14-20 3z"/>'
    + '<circle class="dot" cx="212" cy="146" r="1.8"/><circle class="dot" cx="220" cy="141" r="1.6"/><circle class="dot" cx="216" cy="148" r="1.4"/>' + nm(130, 'Abang');
  const kereta = (w) => GR + (w ? tag(w) : '')
    + '<g transform="translate(240 150)"><path class="ayt-red" d="M-70 -16v-26q0-10 10-10h16l19-22h48l22 22h16q10 0 10 10v26z"/><path class="paper" d="M-38 -54l14-16h19v16zM2 -54v-16h18l14 16z"/><circle class="fill" cx="-38" cy="-14" r="14"/><circle class="fill" cx="38" cy="-14" r="14"/><circle class="dot" cx="-38" cy="-14" r="4"/><circle class="dot" cx="38" cy="-14" r="4"/></g>'
    + '<path class="paper" d="M78 150l-4-24h30l-4 24z"/><path class="ink" d="M76 126q15-14 30 0"/><circle class="ink" cx="86" cy="118" r="4"/><circle class="ink" cx="96" cy="112" r="3"/>'
    + P(150, FLOOR, 1.1, { armUp2: true }) + '<rect class="kin" x="170" y="74" width="16" height="11" rx="3"/><circle class="ink" cx="198" cy="66" r="4"/><circle class="ink" cx="208" cy="56" r="3"/><circle class="ink" cx="192" cy="54" r="2.6"/>' + nm(150, 'Ayah');
  const renang = (w) => (w ? tag(w) : '') + sun(300, 34) + '<rect class="soft" x="10" y="92" width="320" height="58" rx="6"/><path class="ink" d="M20 104q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".7"/>'
    + '<path class="ink" d="M296 92v-28M312 92v-28M296 72h16M296 82h16"/>'
    + '<circle class="paper" cx="170" cy="100" r="13"/><path class="dye" d="M158 96c2-9 8-12 12-12s10 3 12 12c-4-3-8-4-12-4s-8 1-12 4z"/><circle class="dot" cx="165.5" cy="101" r="1.6"/><circle class="dot" cx="174.5" cy="101" r="1.6"/><path class="ink" d="M150 114l-18-24M190 114l18-24"/>'
    + nm(170, 'Amin');
  const baju = (w) => GR + (w ? tag(w) : '') + '<rect class="fill" x="240" y="56" width="72" height="94" rx="3"/><path class="ink" d="M276 60v86"/><circle class="dot" cx="270" cy="104" r="2"/><circle class="dot" cx="282" cy="104" r="2"/>'
    + P(170, FLOOR, 1.05, { hair: 'long' }) + '<g transform="translate(170 150) scale(1.05)"><path class="ayt-red" d="M-12 -46h24l8 34h-40z"/></g>' + nm(170, 'Siti');
  const MAKAN = GR + '<rect class="paper" x="118" y="12" width="104" height="28" rx="4"/><text class="ayt-tag" x="170" y="32">Kantin</text>'
    + P(170, FLOOR, 1, {}) + '<rect class="fill" x="96" y="116" width="150" height="10" rx="2"/><path class="ink" d="M106 126v24M236 126v24"/>'
    + '<ellipse class="paper" cx="186" cy="113" rx="22" ry="5"/><path class="paper" d="M172 112q14-14 28 0z"/><path class="dye" d="M136 116l-2-14h16l-2 14z"/>' + nm(170, 'Amin');

  S.scene('ayt-bola', BOLA);
  S.scene('ayt-perpus', PERPUS);
  S.scene('ayt-siram', siram());
  S.scene('ayt-siram-w', siram('menyiram'));
  S.scene('ayt-lukis', LUKIS);
  S.scene('ayt-kucing', KUCING);
  S.scene('ayt-burung', BURUNG);
  S.scene('ayt-adik', ADIK);
  S.scene('ayt-belon', BELON);
  S.scene('ayt-beg', BEG);
  S.scene('ayt-sapu-w', sapu('menyapu'));
  S.scene('ayt-kereta-w', kereta('membasuh'));
  S.scene('ayt-renang-w', renang('berenang'));
  S.scene('ayt-baju-w', baju('merah'));
  S.scene('ayt-makan', MAKAN);
  S.scene('ayt-taman', stage({ who: 'Ali', act: 'bermain bola', place: 'di taman', time: 'pada waktu petang' }));

  /* ---------- ayt-betul: capitals and the end mark, in Malay ----------
     cfg: text (as a child wrote it, usually all small letters), caps (indices of words that must
          start with a capital), end ('.' or '?'), why { index: 'why this word needs a capital' }.
     Tap a word to change its first letter; tap the box at the end to go through noktah, tanda soal
     and empty. The line under the sentence says what each tap did. */
  S.widget('ayt-betul', (host, cfg, ctx) => {
    const words = cfg.text.split(/\s+/);
    const isCap = words.map((x) => /^[A-Z]/.test(x));
    const want = words.map((_, i) => (cfg.caps || []).includes(i));
    const ENDS = ['', '.', '?'];
    const NAME = { '.': 'noktah', '?': 'tanda soal' };
    let end = '', touched = false, locked = false, said = null, marks = null;
    const w = el('div', 'ayt');
    w.innerHTML = '<div class="fx-text"></div><div class="ayt-line" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.fx-text'), lineEl = w.querySelector('.ayt-line');
    const show = (i) => (isCap[i] ? words[i][0].toUpperCase() : words[i][0].toLowerCase()) + words[i].slice(1);
    const fixed = () => words.map((_, i) => show(i)).join(' ') + end;
    function paint(focus) {
      const wb = words.map((_, i) => `<button type="button" class="mk-word ${marks && marks[i] ? marks[i] : ''}" data-i="${i}" aria-label="${esc(show(i))}${isCap[i] ? ', huruf besar' : ''}">${esc(show(i))}</button>`);
      const eb = `<button type="button" class="fx-end ${end ? 'set' : ''} ${marks && marks.end ? marks.end : ''}" data-end aria-label="Tanda di hujung: ${end ? NAME[end] : 'kosong'}">${end || ' '}</button>`;
      txt.innerHTML = wb.slice(0, -1).join(' ') + ` <span class="ayt-last">${wb[wb.length - 1]}${eb}</span>`;
      const [ms, en] = said || ['Tekan perkataan untuk menukar huruf pertamanya. Tekan kotak di hujung untuk memilih tanda.', 'Tap a word to change its first letter. Tap the box at the end to choose a mark.'];
      lineEl.innerHTML = g(ms, en);
      if (focus) { const f = txt.querySelector(focus); if (f) f.focus(); }
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('[data-i]');
      const kb = ev.detail === 0;
      if (b) {
        const i = +b.dataset.i, before = show(i);
        isCap[i] = !isCap[i]; touched = true; marks = null;
        said = [`Kamu menukar ${esc(before)} kepada ${esc(show(i))}.`, isCap[i] ? 'You gave it a capital letter.' : 'You gave it a small letter.'];
        S.sfx('tap'); paint(kb ? `[data-i="${i}"]` : null); ctx.changed(); return;
      }
      if (ev.target.closest('[data-end]')) {
        end = ENDS[(ENDS.indexOf(end) + 1) % ENDS.length]; touched = true; marks = null;
        said = end ? [`Kamu memilih ${NAME[end]}.`, end === '.' ? 'You chose a full stop.' : 'You chose a question mark.'] : ['Kotak di hujung kosong sekarang.', 'The box at the end is empty now.'];
        S.sfx('tap'); paint(kb ? '[data-end]' : null); ctx.changed();
      }
    });
    paint();
    const allRight = () => { marks = words.map((_, i) => (want[i] ? 'right' : '')); marks.end = 'right'; };
    return {
      speak: () => cfg.text,
      ready: () => touched,
      check() {
        const m = words.map((_, i) => (isCap[i] === want[i] ? '' : 'wrong'));
        const endOk = end === cfg.end;
        const bad = m.findIndex((x) => x === 'wrong');
        if (bad === -1 && endOk) { allRight(); said = [`Betul: ${esc(fixed())}`, 'Every letter and the end mark are right.']; paint(); return { ok: true }; }
        marks = m; marks.end = endOk ? '' : 'wrong'; paint();
        let msg;
        if (bad !== -1) {
          if (want[bad] && bad === 0) msg = g('Ayat bermula dengan huruf besar. Lihat perkataan pertama.', 'A sentence starts with a capital letter. Look at the first word.');
          else if (want[bad]) msg = (cfg.why && cfg.why[bad]) || g(`“${esc(words[bad])}” ialah nama. Nama bermula dengan huruf besar.`, 'This word is a name. Names start with a capital letter.');
          else msg = g(`“${esc(show(bad))}” tidak memerlukan huruf besar di sini.`, 'This word does not need a capital letter here.');
        } else if (!end) msg = g('Bagaimanakah ayat ini berakhir? Tekan kotak di hujung.', 'How does this sentence end? Tap the box at the end.');
        else if (cfg.end === '?') msg = g('Ayat ini bertanya. Tanda apakah di hujung ayat yang bertanya?', 'This sentence asks something. Which mark ends an asking sentence?');
        else msg = g('Ayat ini memberitahu sesuatu. Tanda apakah di hujung ayat yang memberitahu?', 'This sentence tells something. Which mark ends a telling sentence?');
        return { ok: false, msg };
      },
      retry() { marks = null; paint(); },
      reveal() { touched = true; want.forEach((v, i) => { isCap[i] = v; }); end = cfg.end; allRight(); said = ['Inilah ayat yang ditulis dengan betul.', 'Here is the sentence written correctly.']; paint(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- ayt-mesin: the sentence machine ----------
     cfg: target { who, act, place, time } (option strings; the picture shown, and the answer),
          rows (which rows to show, default all four: who, act, place, time),
          free (Play: no target; the picture follows her choices), start { who, act, ... } (free only).
     Tap a chip to choose it; tap it again to take it out. The sentence above the rows is built from
     her choices (siapa, buat apa, di mana, bila), and the line under the rows says what changed. */
  S.widget('ayt-mesin', (host, cfg, ctx) => {
    const free = !!cfg.free || !cfg.target;
    const rows = (cfg.rows || ORDER).filter((r) => ROWS[r]);
    const pick = {}; rows.forEach((r) => { pick[r] = free && cfg.start && cfg.start[r] ? cfg.start[r] : null; });
    let locked = false, said = null, marks = {};
    const w = el('div', 'ayt');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg><div class="ayt-say" aria-live="polite"></div>
      <div class="ayt-rows">${rows.map((r) => `<div class="ayt-row"><div class="ayt-q">${ROWS[r].q[0]}<span class="gloss">${ROWS[r].q[1]}</span></div><div class="ayt-chips" role="group">${ROWS[r].opts.map((o) => `<button type="button" class="ayt-chip" data-r="${r}" data-o="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="ayt-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sayEl = w.querySelector('.ayt-say'), lineEl = w.querySelector('.ayt-line');
    const btns = [...w.querySelectorAll('.ayt-chip')];
    const sentence = (c) => {
      if (!c.who && !c.act) return '';
      const bits = ORDER.filter((r) => rows.includes(r) || r === 'who' || r === 'act').map((r) => c[r] || ((r === 'who' || r === 'act') ? '…' : '')).filter(Boolean);
      return bits.join(' ') + (c.who && c.act ? '.' : '');
    };
    function paint() {
      const view = free ? pick : cfg.target;
      svg.innerHTML = stage(view);
      svg.setAttribute('aria-label', free ? (sentence(pick) || 'Gambar kosong') : sentence(cfg.target));
      const s = sentence(pick);
      sayEl.innerHTML = s ? esc(s).replace(/…/g, '<span class="ayt-gap">…</span>') : `<span class="ayt-hint">${g('Pilih siapa dan buat apa.', 'Choose who and doing what.')}</span>`;
      btns.forEach((b) => {
        const on = pick[b.dataset.r] === b.dataset.o;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', marks[b.dataset.r] === 'right' && on);
        b.classList.toggle('wrong', marks[b.dataset.r] === 'wrong' && on);
      });
      let ms, en;
      if (said) [ms, en] = said;
      else if (free) [ms, en] = ['Tekan untuk memilih. Tekan sekali lagi untuk membuang.', 'Tap to choose. Tap again to take it out.'];
      else [ms, en] = ['Lihat gambar. Pilih satu untuk setiap soalan.', 'Look at the picture. Choose one for each question.'];
      lineEl.innerHTML = g(ms, en);
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.ayt-chip'); if (!b || locked) return;
      const r = b.dataset.r, o = b.dataset.o, R = ROWS[r];
      marks = {};
      if (pick[r] === o) { pick[r] = null; said = [`Kamu membuang ${esc(o)}.`, `You took out ${R.say[1]}.`]; }
      else {
        pick[r] = o;
        said = r === 'place' || r === 'time' ? [`Kamu menambah ${R.say[0]}: ${esc(o)}.`, `You added ${R.say[1]}.`] : [`Kamu memilih ${R.say[0]}: ${esc(o)}.`, `You chose ${R.say[1]}.`];
        if (S.pref('readAloud', false)) S.speak(o);
      }
      if (free && (!pick.who || !pick.act) && rows.includes('act')) said = [said[0] + ' Pilih siapa dan buat apa untuk melengkapkan ayat.', said[1] + ' Choose who and doing what to make the sentence whole.'];
      S.sfx('tap'); paint();
      if (ev.detail === 0) { const f = w.querySelector(`.ayt-chip[data-r="${r}"][data-o="${CSS.escape(o)}"]`); if (f) f.focus(); }
      ctx.changed();
    });
    paint();
    const NOTE = {
      who: g('Lihat gambar dan nama. Siapakah dalam gambar?', 'Look at the picture and the name. Who is in it?'),
      act: g('Lihat gambar. Apakah yang dia buat?', 'Look at the picture. What is the child doing?'),
      place: g('Lihat tempat dalam gambar. Di manakah dia?', 'Look at the place in the picture. Where is the child?'),
      time: g('Lihat langit dalam gambar. Bilakah ini?', 'Look at the sky in the picture. When is it?'),
    };
    const MISSING = {
      place: g('Gambar ini menunjukkan tempat juga. Tambahkan di mana.', 'The picture shows a place too. Add where.'),
      time: g('Gambar ini menunjukkan masa juga. Tambahkan bila.', 'The picture shows a time too. Add when.'),
    };
    return {
      speak: () => rows.map((r) => `${ROWS[r].q[0]} ${ROWS[r].opts.join(', ')}.`).join(' '),
      ready: () => (free ? true : !!(pick.who && pick.act)),
      check() {
        if (free) return { ok: true };
        marks = {};
        let msg = '';
        rows.forEach((r) => {
          const want = cfg.target[r];
          if (!want) return;
          if (!pick[r]) { if (!msg) msg = MISSING[r] || NOTE[r]; return; }
          marks[r] = pick[r] === want ? 'right' : 'wrong';
          if (marks[r] === 'wrong' && !msg) msg = NOTE[r];
        });
        if (!msg) { said = [`Betul: ${esc(sentence(pick))}`, 'Your sentence matches the picture.']; paint(); return { ok: true }; }
        paint();
        return { ok: false, msg };
      },
      retry() { rows.forEach((r) => { if (marks[r] === 'wrong') pick[r] = null; }); marks = {}; said = null; paint(); },
      reveal() { if (free) return; rows.forEach((r) => { pick[r] = cfg.target[r] || null; marks[r] = pick[r] ? 'right' : ''; }); said = [`Inilah ayat untuk gambar ini: ${esc(sentence(pick))}`, 'Here is the sentence for this picture.']; paint(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- pictures used below ---------- */
  const BOLA_P = pic('ayt-bola', 'Ali menendang bola di padang.');
  const PERPUS_P = pic('ayt-perpus', 'Siti membaca buku di perpustakaan.');
  const ADIK_P = pic('ayt-adik', 'Adik tidur di atas katil. Ada bulan dan bintang di luar tingkap.');
  const TAMAN_P = pic('ayt-taman', 'Ali bermain bola di taman. Matahari rendah di langit.');
  const KUCING_P = pic('ayt-kucing', 'Seekor kucing tidur di atas kerusi.');
  const BELON_P = pic('ayt-belon', 'Siti memegang sebiji belon merah.');
  const SAPU_P = pic('ayt-sapu-w', 'Perkataan: menyapu. Abang menyapu lantai di dapur.');
  const SIRAM_W = pic('ayt-siram-w', 'Perkataan: menyiram. Emak menyiram pokok bunga di taman.');

  window.Studio.topic({
    id: 'b-ayat', subject: 'malay', title: 'Membina ayat',
    unit: 'Membaca dan menulis',
    blurb: g('Bina ayat yang lengkap: siapa, buat apa, di mana dan bila. Mulakan dengan huruf besar, akhiri dengan noktah, dan tulis ayat tentang gambar.',
      'Build whole sentences that tell who, doing what, where and when. Start with a capital letter, end with a full stop, and write sentences about pictures.'),
    badge: { name: 'Pembina ayat', glyph: 'sentence' },
    lessons: [
      {
        id: 'siapa', title: 'Siapa buat apa?', mins: 5,
        goal: g('Bina ayat yang memberitahu siapa dan buat apa.', 'Build a sentence that tells who and what they do.'),
        screens: [
          { type: 'choice', fig: BOLA_P,
            text: g('Lihat gambar. Hanya satu daripada tiga ini ialah ayat.', 'Look at the picture. Only one of these three is a sentence.'),
            ask: g('Yang manakah ayat?', 'Which one is a sentence?'),
            options: ['Ali menendang bola.', 'Ali dan bola.', 'Menendang bola.'], answer: 0,
            wrong: { 1: g('Kita tahu siapa: Ali. Tetapi apakah yang Ali buat?', 'We know who: Ali. But what does Ali do?'),
              2: g('Kita tahu apa yang dibuat. Tetapi siapakah yang menendang?', 'We know what is being done. But who is kicking?') },
            hint: g('Cari yang memberitahu siapa, dan apa yang dia buat.', 'Find the one that tells who, and what he does.'),
            why: g('“Ali menendang bola.” Siapa? Ali. Buat apa? Menendang bola.', 'Who? Ali. What does he do? He kicks the ball.') },
          { type: 'say', title: 'Ayat', fig: parts([['Siapa?', 'Ali', true], ['Buat apa?', 'menendang bola.']]),
            text: g(`${term('Ayat')} memberitahu siapa dan buat apa. Ayat ini lengkap.`, 'A sentence tells who and what they do. This sentence is whole.') },
          { type: 'choice', fig: PERPUS_P,
            ask: g('“Siti …” Pilih perkataan untuk melengkapkan ayat.', 'Choose the words that finish the sentence.'),
            options: ['membaca buku.', 'dan buku.', 'buku baru.'], answer: 0,
            wrong: { 1: g('“Siti dan buku” belum memberitahu apa yang Siti buat.', '“Siti dan buku” does not tell what Siti does yet.'),
              2: g('Buku baru ialah benda. Apakah yang Siti buat dengan buku itu?', 'A new book is a thing. What is Siti doing with the book?') },
            hint: g('Kita sudah tahu siapa. Lihat gambar. Apakah yang Siti buat?', 'We already know who. Look at the picture. What is Siti doing?'),
            why: g('“Siti membaca buku.” Membaca memberitahu apa yang Siti buat.', 'Membaca (reads) tells what Siti does.') },
          { type: 'widget', fig: pic('ayt-siram', 'Emak menyiram pokok bunga.'),
            ask: g('Lihat gambar. Bina ayat.', 'Look at the picture. Build a sentence.'),
            widget: { type: 'build', words: ['Emak', 'menyiram', 'pokok', 'bunga', '.'],
              hint: g('Mulakan dengan siapa. Kemudian, apakah yang dia buat?', 'Start with who. Then, what is she doing?') },
            why: g('“Emak menyiram pokok bunga.” Siapa? Emak. Buat apa? Menyiram pokok bunga.', 'Who? Mum. What does she do? She waters the plants.') },
          { type: 'widget', ask: g('Tekan perkataan yang memberitahu apa yang ayah buat.', 'Tap the word that tells what Dad does.'),
            widget: { type: 'mark', text: 'Ayah membasuh kereta.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Ayah: g('Ayah memberitahu siapa. Apakah yang ayah buat?', 'Ayah tells who. What does Dad do?'),
                kereta: g('Kereta ialah benda. Apakah yang ayah buat pada kereta itu?', 'Kereta (car) is a thing. What does Dad do to the car?') } },
            hint: g('Siapa? Ayah. Sekarang cari apa yang ayah buat.', 'Who? Dad. Now find what Dad does.'),
            why: g('Membasuh memberitahu apa yang ayah buat.', 'Membasuh (washes) tells what Dad does.') },
          { type: 'say', title: 'Kata kerja', fig: line(`Ayah ${hl('membasuh')} kereta.`),
            text: g(`Perkataan yang memberitahu buat apa ialah ${term('kata kerja')}: menendang, membaca, membasuh.`, 'A word that tells what someone does is a doing word.') },
          { type: 'choice', fig: pic('ayt-lukis', 'Siti melukis gambar.'),
            text: g('Mira menulis tentang gambar ini.', 'Mira wrote about this picture.'),
            ask: g('Yang manakah ayat yang lengkap?', 'Which one is a whole sentence?'),
            options: ['Siti melukis gambar.', 'Siti gambar.', 'Melukis gambar.'], answer: 0,
            wrong: { 1: g('“Siti gambar” tiada kata kerja. Apakah yang Siti buat?', '“Siti gambar” has no doing word. What is Siti doing?'),
              2: g('Ada kata kerja, tetapi siapakah yang melukis?', 'There is a doing word, but who is painting?') },
            hint: g('Cari siapa dan kata kerja dalam setiap satu.', 'Look for who and a doing word in each one.'),
            why: g('“Siti melukis gambar.” Siapa? Siti. Kata kerja: melukis.', 'Who? Siti. The doing word: melukis (paints).') },
          { type: 'fill', fig: KUCING_P,
            text: g('Ayat boleh bercerita tentang haiwan juga.', 'A sentence can tell about an animal too.'),
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Kucing itu {0} di atas kerusi.', bank: ['tidur', 'kerusi', 'bantal'], answers: ['tidur'],
            wrong: { kerusi: g('Kerusi ialah benda, bukan kata kerja. Apakah yang kucing itu buat?', 'Kerusi (chair) is a thing, not a doing word. What is the cat doing?'),
              bantal: g('Bantal ialah benda, bukan kata kerja. Apakah yang kucing itu buat?', 'Bantal (pillow) is a thing, not a doing word. What is the cat doing?') },
            hint: g('Lihat mata kucing itu. Apakah yang kucing itu buat?', 'Look at the cat’s eyes. What is the cat doing?'),
            why: g('“Kucing itu tidur di atas kerusi.” Tidur ialah kata kerja.', 'Tidur (sleeps) is the doing word.') },
          { type: 'write', fig: pic('ayt-burung', 'Dua ekor burung terbang di langit.'),
            text: g('Sekarang tulis ayat kamu sendiri.', 'Now write your own sentence.'),
            ask: g('Tulis satu ayat tentang burung dalam gambar.', 'Write one sentence about the birds in the picture.'),
            min: 2, short: g('Tambahkan kata kerja. Apakah yang burung itu buat?', 'Add a doing word. What are the birds doing?'),
            example: 'Burung itu terbang di langit.',
            hint: g('Mulakan dengan burung itu. Kemudian tulis apa yang burung itu buat.', 'Start with burung itu. Then write what the birds do.'),
            why: g('Ayat kamu memberitahu apa yang burung itu buat, contohnya terbang.', 'Your sentence tells what the birds do, for example, fly.') },
        ],
        takeaways: [
          g('Ayat memberitahu siapa dan buat apa.', 'A sentence tells who and what they do.'),
          g('Kata kerja memberitahu buat apa: menendang, membaca, tidur.', 'A doing word tells what someone does.'),
          g('Ayat tentang apa yang orang buat perlu kata kerja. Siti gambar belum lengkap.', 'A sentence about what someone does needs a doing word.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang diberitahu oleh ayat?', 'In your own words: what does a sentence tell?'),
          ref: g('Ayat memberitahu siapa dan buat apa. Contohnya, Ali menendang bola.', 'A sentence tells who and what they do. For example, Ali kicks the ball.') },
      },
      {
        id: 'huruf', title: 'Huruf besar dan noktah', mins: 5,
        goal: g('Mulakan ayat dengan huruf besar. Akhiri ayat dengan noktah atau tanda soal.', 'Start a sentence with a capital letter. End it with a full stop or a question mark.'),
        screens: [
          { type: 'choice', fig: ADIK_P,
            text: g('Adik sudah tidur. Lihat tiga cara menulis ayat ini.', 'Adik is asleep. Look at three ways of writing this sentence.'),
            ask: g('Yang manakah ditulis dengan betul?', 'Which one is written correctly?'),
            options: ['Adik tidur.', 'adik tidur.', 'Adik tidur'], answer: 0,
            wrong: { 1: g('Lihat huruf yang pertama sekali.', 'Look at the very first letter.'),
              2: g('Lihat hujung ayat. Adakah sesuatu yang tertinggal?', 'Look at the end of the sentence. Is something missing?') },
            hint: g('Lihat awal dan hujung setiap satu.', 'Look at the start and the end of each one.'),
            why: g('“Adik tidur.” Ayat ini bermula dengan huruf besar dan berakhir dengan noktah.', 'It starts with a capital letter and ends with a full stop.') },
          { type: 'say', title: 'Awal dan hujung', fig: line(`${hl('A')}dik tidur${hl('.')}`),
            text: g(`Ayat bermula dengan ${term('huruf besar')}. Ayat yang memberitahu berakhir dengan ${term('noktah')}.`, 'A sentence starts with a capital letter. A telling sentence ends with a full stop.') },
          { type: 'widget', ask: g('Betulkan ayat ini.', 'Fix this sentence.'),
            widget: { type: 'ayt-betul', text: 'kakak membaca buku', caps: [0], end: '.' },
            why: g('“Kakak membaca buku.” Huruf besar di awal, noktah di hujung.', 'A capital letter at the start, a full stop at the end.') },
          { type: 'widget', ask: g('Bina ayat. Ada satu perkataan yang tidak perlu.', 'Build a sentence. One word is not needed.'),
            widget: { type: 'build', words: ['Ayah', 'memasak', 'nasi', 'goreng', '.'], extra: ['ayah'],
              hint: g('Siapa memasak? Mulakan dengan siapa.', 'Who is cooking? Start with who.'),
              wrong: { ayah: g('Ada dua perkataan ayah. Yang manakah boleh memulakan ayat?', 'There are two ayah tiles. Which one can start a sentence?') } },
            why: g('“Ayah memasak nasi goreng.” Huruf besar A memulakan ayat.', 'The capital A starts the sentence.') },
          { type: 'choice', fig: { type: 'pic', scene: 'ball', alt: 'Ali mencari bolanya. Bola itu di bawah bangku.' },
            text: g('Ali tidak dapat mencari bolanya.', 'Ali cannot find his ball.'),
            ask: g('“Di mana bola saya” Tanda apakah di hujung ayat ini?', '“Where is my ball” Which mark goes at the end?'),
            options: ['?', '.'], answer: 0, cols: true, big: true,
            wrong: { 1: g('Noktah untuk ayat yang memberitahu. Adakah Ali memberitahu, atau bertanya?', 'A full stop is for a telling sentence. Is Ali telling, or asking?') },
            hint: g('Ali mahu tahu sesuatu.', 'Ali wants to know something.'),
            why: g('“Di mana bola saya?” Ali bertanya, jadi ayat ini berakhir dengan tanda soal.', 'Ali is asking, so the sentence ends with a question mark.') },
          { type: 'say', title: 'Nama', fig: chips(['Siti', 'Ali', 'Bedok', 'Singapura']),
            text: g('Nama orang dan nama tempat juga bermula dengan huruf besar.', 'Names of people and places start with a capital letter too.') },
          { type: 'widget', ask: g('Betulkan ayat ini.', 'Fix this sentence.'),
            widget: { type: 'ayt-betul', text: 'siti dan ali bermain di taman', caps: [0, 2], end: '.',
              why: { 2: g('“ali” ialah nama orang. Nama bermula dengan huruf besar.', '“ali” is a person’s name. Names start with a capital letter.') } },
            why: g('“Siti dan Ali bermain di taman.” Siti memulakan ayat. Ali ialah nama.', 'Siti starts the sentence. Ali is a name.') },
          { type: 'choice', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
            options: ['Kami tinggal di Bedok.', 'kami tinggal di Bedok.', 'Kami tinggal di bedok.', 'Kami tinggal di Bedok'], answer: 0,
            wrong: { 1: g('Lihat huruf pertama ayat ini.', 'Look at the first letter of this sentence.'),
              2: g('Bedok ialah nama tempat. Lihat huruf pertamanya.', 'Bedok is the name of a place. Look at its first letter.'),
              3: g('Lihat hujung ayat ini.', 'Look at the end of this sentence.') },
            hint: g('Semak tiga perkara: awal ayat, nama tempat dan hujung ayat.', 'Check three things: the start, the place name and the end.'),
            why: g('“Kami tinggal di Bedok.” Huruf besar di awal, huruf besar untuk Bedok, dan noktah di hujung.', 'A capital at the start, a capital for Bedok, and a full stop at the end.') },
          { type: 'write', fig: pic('ayt-makan', 'Amin makan nasi di kantin.'),
            text: g('Ini Amin.', 'This is Amin.'),
            ask: g('Tulis satu ayat tentang Amin. Mulakan dengan namanya.', 'Write one sentence about Amin. Start with his name.'),
            need: ['Amin'], min: 2, short: g('Tambahkan apa yang Amin buat.', 'Add what Amin is doing.'),
            example: 'Amin makan nasi di kantin.',
            hint: g('Apakah yang Amin buat? Di manakah dia?', 'What is Amin doing? Where is he?'),
            why: g('Nama Amin bermula dengan huruf besar. Ayat kamu berakhir dengan noktah.', 'Amin’s name starts with a capital letter. Your sentence ends with a full stop.') },
        ],
        takeaways: [
          g('Ayat bermula dengan huruf besar.', 'A sentence starts with a capital letter.'),
          g('Ayat yang memberitahu berakhir dengan noktah. Ayat yang bertanya berakhir dengan tanda soal.', 'A telling sentence ends with a full stop. An asking sentence ends with a question mark.'),
          g('Nama orang dan nama tempat juga bermula dengan huruf besar.', 'Names of people and places start with a capital letter too.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah ayat bermula dan berakhir?', 'In your own words: how does a sentence start and end?'),
          ref: g('Ayat bermula dengan huruf besar. Ayat berakhir dengan noktah, atau tanda soal jika ayat itu bertanya.', 'A sentence starts with a capital letter. It ends with a full stop, or a question mark if it asks something.') },
      },
      {
        id: 'manabila', title: 'Di mana dan bila?', mins: 5,
        goal: g('Panjangkan ayat dengan di mana dan bila.', 'Make a sentence longer with where and when.'),
        screens: [
          { type: 'choice', fig: TAMAN_P,
            text: g('Ali bermain bola. Ayat ini betul, tetapi pendek.', 'Ali plays football. This sentence is right, but short.'),
            ask: g('Ayat manakah yang memberitahu lebih banyak tentang gambar?', 'Which sentence tells more about the picture?'),
            options: ['Ali bermain bola di taman.', 'Ali bermain bola.', 'Ali bermain bola di sekolah.'], answer: 0,
            wrong: { 1: g('Ayat ini sama dengan ayat tadi. Di manakah Ali bermain?', 'This is the same as the first sentence. Where is Ali playing?'),
              2: g('Lihat gambar. Adakah Ali di sekolah?', 'Look at the picture. Is Ali at school?') },
            hint: g('Lihat tempat dalam gambar.', 'Look at the place in the picture.'),
            why: g('“Ali bermain bola di taman.” Di taman memberitahu tempat Ali bermain.', 'Di taman tells where Ali plays.') },
          { type: 'say', title: 'Di mana?', fig: parts([['Siapa?', 'Ali'], ['Buat apa?', 'bermain bola'], ['Di mana?', 'di taman', true]]),
            text: g('Kita boleh memanjangkan ayat. Di taman menjawab soalan di mana.', 'We can make a sentence longer. Di taman answers the question where.') },
          { type: 'fill', fig: PERPUS_P,
            ask: g('Di manakah Siti membaca buku? Isi tempat kosong.', 'Where does Siti read her book? Fill in the gap.'),
            template: 'Siti membaca buku {0}.', bank: ['di perpustakaan', 'diperpustakaan', 'pada waktu pagi'], answers: ['di perpustakaan'],
            wrong: { diperpustakaan: g('Perpustakaan ialah tempat. Lihat cara di dan perpustakaan ditulis.', 'Perpustakaan (library) is a place. Look at how di and perpustakaan are written.'),
              'pada waktu pagi': g('Pada waktu pagi memberitahu bila. Soalannya di mana.', 'Pada waktu pagi tells when. The question is where.') },
            hint: g('Soalannya di mana. Cari tempat, dan lihat cara ia ditulis.', 'The question is where. Find the place, and look at how it is written.'),
            why: g('“Siti membaca buku di perpustakaan.” Di sebelum tempat ditulis terpisah.', 'Di before a place is written as a separate word.') },
          { type: 'choice', fig: ADIK_P,
            ask: g('Bilakah adik tidur?', 'When does Adik sleep?'),
            options: ['pada waktu malam', 'pada waktu pagi', 'di bilik'], answer: 0,
            wrong: { 1: g('Lihat tingkap. Adakah matahari di langit?', 'Look at the window. Is the sun in the sky?'),
              2: g('Di bilik memberitahu tempat. Soalannya bila.', 'Di bilik tells a place. The question is when.') },
            hint: g('Lihat langit di luar tingkap.', 'Look at the sky outside the window.'),
            why: g('Ada bulan dan bintang. Adik tidur pada waktu malam.', 'There is a moon and stars. Adik sleeps at night.') },
          { type: 'say', title: 'Bila?', fig: parts([['Siapa?', 'Adik'], ['Buat apa?', 'tidur'], ['Bila?', 'pada waktu malam', true]]),
            text: g('Pada waktu malam menjawab soalan bila. Bila memberitahu masa.', 'Pada waktu malam answers the question when. When tells the time.') },
          { type: 'sort', ask: g('Di mana atau bila?', 'Where or when?'), bins: ['Di mana', 'Bila'],
            items: [['di sekolah', 0], ['pada waktu pagi', 1], ['di pasar', 0], ['pada hari Sabtu', 1], ['di kantin', 0], ['pada waktu petang', 1]],
            hint: g('Tempat atau masa?', 'A place or a time?'),
            why: g('Di sekolah, di pasar dan di kantin ialah tempat. Yang lain memberitahu masa.', 'School, the market and the canteen are places. The others tell a time.') },
          { type: 'order', ask: g('Susun bahagian ayat ini mengikut soalan: siapa, buat apa, di mana, bila.', 'Put the parts of this sentence in order: who, doing what, where, when.'),
            items: ['Emak', 'membeli ikan', 'di pasar', 'pada waktu pagi'],
            hint: g('Tanya diri kamu: siapa? Kemudian, buat apa?', 'Ask yourself: who? Then, doing what?'),
            why: g('“Emak membeli ikan di pasar pada waktu pagi.”', 'Mum buys fish at the market in the morning.') },
          { type: 'widget', ask: g('Lihat gambar. Pilih bahagian ayat yang sesuai.', 'Look at the picture. Choose the parts of the sentence that fit.'),
            widget: { type: 'ayt-mesin', target: { who: 'Siti', act: 'membaca buku', place: 'di rumah', time: 'pada waktu malam' } },
            why: g('“Siti membaca buku di rumah pada waktu malam.” Ayat ini memberitahu siapa, buat apa, di mana dan bila.', 'This sentence tells who, doing what, where and when.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            starter: 'Saya', ask: g('Apakah yang kamu buat? Di mana dan bila? Lengkapkan ayat.', 'What do you do? Where and when? Finish the sentence.'),
            need: ['di', 'pada'], min: 4, short: g('Tambahkan di mana dan bila.', 'Add where and when.'),
            example: 'Saya bermain bola di padang pada waktu petang.',
            hint: g('Contohnya, di mana kamu bermain, dan bila?', 'For example, where do you play, and when?'),
            why: g('Ayat kamu memberitahu buat apa, di mana dan bila.', 'Your sentence tells what you do, where and when.') },
        ],
        takeaways: [
          g('Di mana memberitahu tempat: di taman, di sekolah.', 'Where tells the place.'),
          g('Bila memberitahu masa: pada waktu petang, pada hari Sabtu.', 'When tells the time.'),
          g('Satu cara yang baik: siapa, buat apa, di mana, bila.', 'One good order: who, doing what, where, when.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita memanjangkan ayat?', 'In your own words: how do we make a sentence longer?'),
          ref: g('Kita menambah di mana dan bila. Contohnya, Ali bermain bola di taman pada waktu petang.', 'We add where and when. For example, Ali plays football in the park in the afternoon.') },
      },
      {
        id: 'gambar', title: 'Ayat tentang gambar', mins: 5,
        goal: g('Tulis ayat tentang gambar dengan perkataan yang diberi.', 'Write a sentence about a picture with the word given.'),
        screens: [
          { type: 'choice', fig: BELON_P,
            ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
            options: ['Siti memegang belon merah.', 'Siti memegang merah belon.'], answer: 0,
            wrong: { 1: g('Dalam bahasa Inggeris, kita berkata red balloon. Dalam bahasa Melayu, susunannya berbeza.', 'In English we say red balloon. In Malay, the order is different.') },
            hint: g('Lihat perkataan belon dan merah. Yang manakah datang dahulu?', 'Look at the words belon and merah. Which comes first?'),
            why: g('“Siti memegang belon merah.” Belon dahulu, kemudian merah.', 'Belon (balloon) first, then merah (red).') },
          { type: 'say', title: 'Belon merah', fig: parts([['dahulu', 'belon', true], ['kemudian', 'merah']]),
            text: g(`Dalam bahasa Melayu, ${term('kata nama')} datang dahulu. Kata yang menerangkannya datang selepas: belon merah, kucing hitam.`, 'In Malay, the naming word comes first. The word that describes it comes after: red balloon, black cat.') },
          { type: 'sort', ask: g('Betul atau salah?', 'Right or wrong?'), bins: ['Betul', 'Salah'],
            items: [['kucing hitam', 0], ['hitam kucing', 1], ['rumah besar', 0], ['besar rumah', 1], ['baju baru', 0], ['kecil beg', 1]],
            hint: g('Cari kata nama dalam setiap satu. Adakah ia datang dahulu?', 'Find the naming word in each one. Does it come first?'),
            why: g('Kucing hitam, rumah besar, baju baru dan beg kecil. Kata nama datang dahulu.', 'The naming word comes first.') },
          { type: 'widget', fig: pic('ayt-beg', 'Mira membawa sebuah beg biru ke sekolah.'),
            ask: g('Lihat gambar. Bina ayat tentang Mira.', 'Look at the picture. Build a sentence about Mira.'),
            widget: { type: 'build', words: ['Mira', 'membawa', 'beg', 'biru', '.'],
              hint: g('Beg biru atau biru beg? Ingat susunan bahasa Melayu.', 'Beg biru or biru beg? Remember the Malay order.') },
            why: g('“Mira membawa beg biru.” Beg dahulu, kemudian biru.', 'Beg (bag) first, then biru (blue).') },
          { type: 'say', title: 'Gambar dan perkataan', fig: SAPU_P,
            text: g('Lihat gambar dan perkataan yang diberi. Tulis ayat yang memberitahu siapa, buat apa dan di mana.', 'Look at the picture and the word given. Write a sentence that tells who, doing what and where.') },
          { type: 'choice', fig: SAPU_P,
            ask: g('Perkataan: menyapu. Ayat manakah yang paling baik untuk gambar ini?', 'The word is menyapu (sweeps). Which sentence is best for this picture?'),
            options: ['Abang menyapu lantai di dapur.', 'Abang menyapu.', 'abang menyapu lantai di dapur', 'Abang memasak di dapur.'], answer: 0,
            wrong: { 1: g('Ayat ini betul, tetapi pendek. Apakah yang disapu, dan di mana?', 'This is right, but short. What is being swept, and where?'),
              2: g('Lihat awal dan hujung ayat ini.', 'Look at the start and the end of this sentence.'),
              3: g('Lihat gambar dan perkataan yang diberi. Apakah yang abang buat?', 'Look at the picture and the word given. What is Abang doing?') },
            hint: g('Ayat yang baik menggunakan perkataan yang diberi. Ia memberitahu siapa, buat apa dan di mana.', 'A good sentence uses the word given. It tells who, doing what and where.'),
            why: g('“Abang menyapu lantai di dapur.” Ayat ini menggunakan menyapu, dan memberitahu siapa, buat apa dan di mana.', 'It uses menyapu and tells who, doing what and where.') },
          { type: 'widget', fig: pic('ayt-kereta-w', 'Perkataan: membasuh. Ayah membasuh sebuah kereta merah.'),
            ask: g('Perkataan: membasuh. Bina ayat tentang gambar.', 'The word is membasuh (washes). Build a sentence about the picture.'),
            widget: { type: 'build', words: ['Ayah', 'membasuh', 'kereta', 'merah', '.'], extra: ['memasak'],
              hint: g('Kereta merah atau merah kereta? Ingat susunan bahasa Melayu.', 'Kereta merah or merah kereta? Remember the Malay order.'),
              wrong: { memasak: g('Lihat perkataan yang diberi. Adakah ayah memasak?', 'Look at the word given. Is Dad cooking?') } },
            why: g('“Ayah membasuh kereta merah.” Kata kerjanya membasuh, dan kereta datang sebelum merah.', 'The doing word is membasuh, and kereta comes before merah.') },
          { type: 'write', fig: pic('ayt-renang-w', 'Perkataan: berenang. Amin berenang di kolam renang.'),
            ask: g('Perkataan: berenang. Tulis satu ayat tentang gambar. Beritahu di mana.', 'The word is berenang (swims). Write one sentence about the picture. Tell where.'),
            need: ['berenang', 'di'], min: 3, short: g('Tambahkan di mana Amin berenang.', 'Add where Amin is swimming.'),
            example: 'Amin berenang di kolam renang.',
            hint: g('Siapa? Buat apa? Di mana?', 'Who? Doing what? Where?'),
            why: g('Ayat kamu menggunakan berenang dan memberitahu di mana.', 'Your sentence uses berenang and tells where.') },
          { type: 'write', fig: pic('ayt-baju-w', 'Perkataan: merah. Siti memakai baju merah.'),
            ask: g('Perkataan: merah. Tulis satu ayat tentang Siti.', 'The word is merah (red). Write one sentence about Siti.'),
            need: ['merah'], min: 3, short: g('Tulis apa yang Siti pakai.', 'Write what Siti is wearing.'),
            example: 'Siti memakai baju merah.',
            hint: g('Apakah yang Siti pakai? Ingat susunan bahasa Melayu.', 'What is Siti wearing? Remember the Malay order.'),
            why: g('Merah datang selepas kata nama: baju merah.', 'Merah comes after the naming word: baju merah.') },
        ],
        takeaways: [
          g('Kata nama dahulu, kemudian kata yang menerangkannya: kucing hitam.', 'The naming word first, then the word that describes it.'),
          g('Untuk ayat tentang gambar, lihat gambar dan gunakan perkataan yang diberi.', 'For a picture sentence, look at the picture and use the word given.'),
          g('Beritahu siapa, buat apa dan di mana.', 'Tell who, doing what and where.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu menulis ayat tentang gambar?', 'In your own words: how do you write a sentence about a picture?'),
          ref: g('Saya melihat gambar dan menggunakan perkataan yang diberi. Saya menulis siapa, buat apa dan di mana, dengan huruf besar dan noktah.', 'I look at the picture and use the word given. I write who, doing what and where, with a capital letter and a full stop.') },
      },
    ],
    keyIdeas: [
      { id: 'ayat', text: g('<b>Ayat</b> memberitahu siapa dan buat apa: Ali menendang bola.', 'A sentence tells who and what they do.'),
        say: g('Apakah yang diberitahu oleh ayat?', 'What does a sentence tell?') },
      { id: 'kerja', text: g('<b>Kata kerja</b> memberitahu buat apa: menendang, membaca, tidur. Ayat tentang apa yang orang buat perlu kata kerja.', 'A doing word tells what someone does. A sentence about what someone does needs one.'),
        say: g('Apakah tugas kata kerja?', 'What job does a doing word do?') },
      { id: 'huruf', text: g('Ayat bermula dengan <b>huruf besar</b> dan berakhir dengan <b>noktah</b>. Ayat yang bertanya berakhir dengan tanda soal.', 'A sentence starts with a capital letter and ends with a full stop. An asking sentence ends with a question mark.'),
        say: g('Bagaimanakah ayat bermula dan berakhir?', 'How does a sentence start and end?') },
      { id: 'nama', text: g('<b>Nama</b> orang dan nama tempat bermula dengan huruf besar: Siti, Bedok.', 'Names of people and places start with a capital letter.'),
        say: g('Perkataan manakah yang bermula dengan huruf besar?', 'Which words start with a capital letter?') },
      { id: 'panjang', text: g('<b>Di mana</b> dan <b>bila</b> memanjangkan ayat: Ali bermain bola di taman pada waktu petang.', 'Where and when make a sentence longer.'),
        say: g('Bagaimanakah kita memanjangkan ayat?', 'How do we make a sentence longer?') },
      { id: 'susun', text: g('<b>Kata nama dahulu</b>, kemudian kata yang menerangkannya: kucing hitam, beg biru.', 'The naming word comes first, then the word that describes it.'),
        say: g('Kucing hitam atau hitam kucing? Mengapa?', 'Kucing hitam or hitam kucing? Why?') },
      { id: 'gambar', text: g('Untuk <b>ayat tentang gambar</b>, gunakan perkataan yang diberi. Tulis siapa, buat apa dan di mana.', 'For a picture sentence, use the word given. Write who, doing what and where.'),
        say: g('Bagaimanakah kamu menulis ayat tentang gambar?', 'How do you write a sentence about a picture?'), fig: SAPU_P },
    ],
    glossary: [
      { term: 'ayat', def: g('Kumpulan perkataan yang memberitahu siapa dan buat apa: Ali menendang bola.', 'A sentence.') },
      { term: 'kata kerja', def: g('Perkataan yang memberitahu buat apa: makan, membaca, menendang.', 'A doing word (verb).') },
      { term: 'kata nama', def: g('Perkataan untuk orang, haiwan, benda atau tempat: Ali, kucing, buku, taman.', 'A naming word (noun).') },
      { term: 'huruf besar', def: g('Huruf seperti A, B dan C. Ayat dan nama bermula dengan huruf besar.', 'A capital letter.') },
      { term: 'noktah', def: g('Tanda . di hujung ayat yang memberitahu.', 'A full stop.') },
      { term: 'tanda soal', def: g('Tanda ? di hujung ayat yang bertanya.', 'A question mark.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'siapa', ask: g('Yang manakah ayat yang lengkap?', 'Which one is a whole sentence?'),
        options: ['Adik minum susu.', 'Adik susu.', 'minum susu'], answer: 0,
        why: g('“Adik minum susu.” Siapa? Adik. Buat apa? Minum susu.', 'Who? Adik. Doing what? Drinking milk.') },
      { type: 'fill', lesson: 'siapa', fig: BOLA_P, ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: 'Ali {0} bola di padang.', bank: ['menendang', 'padang', 'besar'], answers: ['menendang'],
        why: g('Menendang ialah kata kerja. Ia memberitahu apa yang Ali buat.', 'Menendang (kicks) is the doing word. It tells what Ali does.') },
      { type: 'widget', lesson: 'huruf', ask: g('Betulkan ayat ini.', 'Fix this sentence.'),
        widget: { type: 'ayt-betul', text: 'di mana kasut saya', caps: [0], end: '?' },
        why: g('“Di mana kasut saya?” Huruf besar di awal. Ayat ini bertanya, jadi ada tanda soal.', 'A capital at the start. It asks, so it has a question mark.') },
      { type: 'choice', lesson: 'huruf', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
        options: ['Siti tinggal di Tampines.', 'siti tinggal di Tampines.', 'Siti tinggal di tampines.'], answer: 0,
        why: g('Siti memulakan ayat, dan Tampines ialah nama tempat. Jadi, Siti dan Tampines bermula dengan huruf besar.', 'Siti starts the sentence, and Tampines is a place name. So both start with a capital letter.') },
      { type: 'choice', lesson: 'manabila', text: g('Emak membeli ikan di pasar pada waktu pagi.', 'Mum buys fish at the market in the morning.'),
        ask: g('Perkataan manakah yang memberitahu bila?', 'Which words tell when?'),
        options: ['pada waktu pagi', 'di pasar', 'membeli ikan'], answer: 0,
        why: g('Pada waktu pagi memberitahu masa. Di pasar memberitahu tempat.', 'Pada waktu pagi tells the time. Di pasar tells the place.') },
      { type: 'choice', lesson: 'manabila', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
        options: ['Kami makan di kantin.', 'Kami makan dikantin.'], answer: 0,
        why: g('Kantin ialah tempat. Di sebelum tempat ditulis terpisah: di kantin.', 'Kantin is a place. Di before a place is written as a separate word.') },
      { type: 'choice', lesson: 'gambar', ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
        options: ['Ali memakai topi biru.', 'Ali memakai biru topi.', 'ali memakai topi biru.'], answer: 0,
        why: g('Topi dahulu, kemudian biru. Ayat bermula dengan huruf besar.', 'Topi (hat) first, then biru (blue). The sentence starts with a capital letter.') },
      { type: 'choice', lesson: 'gambar', fig: SIRAM_W,
        ask: g('Perkataan: menyiram. Ayat manakah yang paling baik untuk gambar ini?', 'The word is menyiram (waters). Which sentence is best for this picture?'),
        options: ['Emak menyiram pokok bunga di taman.', 'Emak menyiram.', 'Emak pokok bunga di taman.'], answer: 0,
        why: g('Ayat ini menggunakan menyiram, dan memberitahu siapa, buat apa dan di mana.', 'It uses menyiram and tells who, doing what and where.') },
    ],
    explain: [
      { q: g('Ali menulis, “hitam kucing itu tidur.” Ada dua kesalahan. Apakah kesalahannya? Mengapa?', 'Ali wrote, “hitam kucing itu tidur.” There are two mistakes. What are they? Why?'),
        points: [g('Ayat mesti bermula dengan huruf besar.', 'A sentence must start with a capital letter.'),
          g('Kita menulis kucing hitam, bukan hitam kucing.', 'We write kucing hitam, not hitam kucing.'),
          g('Kata nama datang dahulu, kemudian kata yang menerangkannya.', 'The naming word comes first, then the word that describes it.')],
        model: g('Ali patut menulis, “Kucing hitam itu tidur.” Ayat bermula dengan huruf besar. Dalam bahasa Melayu, kata nama datang dahulu, jadi kita menulis kucing hitam.',
          'Ali should write, “Kucing hitam itu tidur.” A sentence starts with a capital letter. In Malay the naming word comes first, so we write kucing hitam.') },
      { q: g('Siti menulis, “Siti bola di padang.” Mengapakah ayat ini belum lengkap?', 'Siti wrote, “Siti bola di padang.” Why is this sentence not whole?'),
        points: [g('Ayat ini tiada kata kerja.', 'The sentence has no doing word.'),
          g('Kita tidak tahu apa yang Siti buat dengan bola.', 'We do not know what Siti does with the ball.'),
          g('Contohnya, Siti menendang bola di padang.', 'For example, Siti menendang bola di padang.')],
        model: g('Ayat ini tiada kata kerja, jadi kita tidak tahu apa yang Siti buat. Siti patut menulis, “Siti menendang bola di padang.”',
          'The sentence has no doing word, so we do not know what Siti does. Siti should write, “Siti menendang bola di padang.”') },
    ],
    simulate: [
      { title: 'Mesin ayat',
        intro: g('Pilih siapa, buat apa, di mana dan bila. Lihat ayat dan gambar berubah.', 'Choose who, doing what, where and when. Watch the sentence and the picture change.'),
        widget: { type: 'ayt-mesin', free: true, start: { who: 'Ali', act: 'bermain bola' } },
        prompts: [g('Bina ayat tentang Siti yang membaca buku di sekolah.', 'Build a sentence about Siti reading a book at school.'),
          g('Tambahkan bila. Apakah yang berubah dalam gambar?', 'Add when. What changes in the picture?'),
          g('Bina ayat yang lucu. Di manakah adik tidur?', 'Build a funny sentence. Where does Adik sleep?')] },
      { title: 'Betulkan ayat',
        intro: g('Betulkan huruf besar dan tanda di hujung setiap ayat.', 'Fix the capital letters and the end mark in each sentence.'),
        screens: [
          { type: 'widget', ask: g('Betulkan ayat ini.', 'Fix this sentence.'), widget: { type: 'ayt-betul', text: 'ali suka makan roti', caps: [0], end: '.' },
            why: g('“Ali suka makan roti.”', 'Ali likes eating bread.') },
          { type: 'widget', ask: g('Ayat ini bertanya. Betulkan ayat ini.', 'This sentence asks something. Fix it.'), widget: { type: 'ayt-betul', text: 'apa nama kucing kamu', caps: [0], end: '?' },
            why: g('“Apa nama kucing kamu?” Ayat yang bertanya berakhir dengan tanda soal.', 'An asking sentence ends with a question mark.') },
          { type: 'widget', ask: g('Betulkan ayat ini. Cari nama tempat juga.', 'Fix this sentence. Look for a place name too.'),
            widget: { type: 'ayt-betul', text: 'kami pergi ke sentosa', caps: [0, 3], end: '.', why: { 3: g('“sentosa” ialah nama tempat. Nama tempat bermula dengan huruf besar.', '“sentosa” is the name of a place. Place names start with a capital letter.') } },
            why: g('“Kami pergi ke Sentosa.” Sentosa ialah nama tempat.', 'Sentosa is the name of a place.') },
          { type: 'widget', ask: g('Betulkan ayat ini.', 'Fix this sentence.'), widget: { type: 'ayt-betul', text: 'bila kamu pulang', caps: [0], end: '?' },
            why: g('“Bila kamu pulang?” Ayat ini bertanya.', 'This sentence asks something.') },
          { type: 'widget', ask: g('Betulkan ayat ini. Cari nama orang juga.', 'Fix this sentence. Look for a person’s name too.'),
            widget: { type: 'ayt-betul', text: 'emak dan siti memasak di dapur', caps: [0, 2], end: '.', why: { 2: g('“siti” ialah nama orang. Nama bermula dengan huruf besar.', '“siti” is a person’s name. Names start with a capital letter.') } },
            why: g('“Emak dan Siti memasak di dapur.” Emak memulakan ayat. Siti ialah nama.', 'Emak starts the sentence. Siti is a name.') },
        ] },
      { title: 'Ayat tentang gambar',
        intro: g('Lihat gambar. Bina ayat yang sesuai.', 'Look at the picture. Build a sentence that fits.'),
        screens: [
          { type: 'widget', fig: BOLA_P, ask: g('Bina ayat tentang Ali.', 'Build a sentence about Ali.'),
            widget: { type: 'build', words: ['Ali', 'menendang', 'bola', 'di', 'padang', '.'], hint: g('Siapa? Buat apa? Di mana?', 'Who? Doing what? Where?') },
            why: g('“Ali menendang bola di padang.”', 'Ali kicks the ball on the field.') },
          { type: 'widget', fig: KUCING_P, ask: g('Bina ayat tentang kucing itu.', 'Build a sentence about the cat.'),
            widget: { type: 'build', words: ['Kucing', 'itu', 'tidur', 'di', 'atas', 'kerusi', '.'], hint: g('Mulakan dengan kucing itu. Apakah yang kucing itu buat?', 'Start with the cat. What is the cat doing?') },
            why: g('“Kucing itu tidur di atas kerusi.”', 'The cat is sleeping on the chair.') },
          { type: 'widget', fig: TAMAN_P, ask: g('Bina ayat yang panjang.', 'Build a long sentence.'),
            widget: { type: 'build', words: ['Ali', 'bermain bola', 'di taman', 'pada waktu petang', '.'], alts: [['Ali', 'bermain bola', 'pada waktu petang', 'di taman', '.']],
              hint: g('Siapa? Buat apa? Kemudian di mana dan bila.', 'Who? Doing what? Then where and when.') },
            why: g('“Ali bermain bola di taman pada waktu petang.”', 'Ali plays football in the park in the afternoon.') },
          { type: 'widget', fig: BELON_P, ask: g('Bina ayat tentang Siti.', 'Build a sentence about Siti.'),
            widget: { type: 'build', words: ['Siti', 'memegang', 'belon', 'merah', '.'], hint: g('Belon merah atau merah belon?', 'Belon merah or merah belon?') },
            why: g('“Siti memegang belon merah.” Belon dahulu, kemudian merah.', 'Belon first, then merah.') },
          { type: 'widget', fig: ADIK_P, ask: g('Bina ayat tentang adik. Beritahu bila.', 'Build a sentence about Adik. Tell when.'),
            widget: { type: 'build', words: ['Adik', 'tidur', 'pada', 'waktu', 'malam', '.'], hint: g('Siapa? Buat apa? Bila?', 'Who? Doing what? When?') },
            why: g('“Adik tidur pada waktu malam.”', 'Adik sleeps at night.') },
        ] },
    ],
  });
})();
