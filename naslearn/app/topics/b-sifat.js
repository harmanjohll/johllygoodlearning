/* NasLearn · Malay · Kata adjektif (Primary 2 tatabahasa)
   Describing words: a kata adjektif describes a kata nama and tells us more
   about it (bola besar, kek manis). In Malay the kata adjektif comes after
   the kata nama (topi kuning, never kuning topi, the English order). Kinds:
   warna (merah, biru, kuning, hijau, hitam, putih), saiz dan bentuk (besar,
   kecil, panjang, pendek, bulat), rasa (manis, masin, masam, pahit, pedas)
   and perasaan (gembira, sedih, marah, takut). In a sentence the kata
   adjektif can come after who or what (Adik gembira. Bola itu merah.), and
   sangat before it says more (sangat besar).
   The mistakes it targets: the English order (merah bola), a kata nama or a
   kata kerja where a kata adjektif should be (kek kedai, Adik belon), the
   wrong taste for a food (gula masin), a taste word for a feeling (Ali berasa
   manis), and an English word in a Malay phrase (baju blue, very besar).
   Taken care of: sangat may also follow the adjective in Malay (besar
   sangat); that order is never marked wrong, and the build in the quiz takes
   it. Feelings are written with berasa (Ali berasa sedih) until lesson 4
   names the sentence that has no kata kerja (Adik gembira), which Membina
   ayat leaves out. The picture widget joins a colour and a size with yang
   (bola biru yang besar) rather than stacking two describing words.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Colours: merah is shu, biru the Malay ink (var(--malay)), kuning kin,
   hijau ok; hitam and putih stay dark and light in both themes. Every colour
   is also named in words, in the chips, the phrase and the alt text.
   Topic widgets (prefix bsf):
     bsf-lukis  a thing beside a child, with chips for its colour and size.
                The phrase builds as she taps, the kata nama always first
                (beg hijau, bola biru yang besar), with a caption under each
                word. Marked against the picture in a lesson; free in Play,
                where the picture follows her choices.
     bsf-tekan  tap the kata adjektif in a sentence (a Malay mark widget).
   Topic scenes (bsf-*): two balls, Ayah's car, Siti's hat, a big cake, an
   umbrella in the rain, a tree, colours, round things, a blue shirt, a
   balloon, a chilli, tea and sugar, a lost balloon, four faces, rain at the
   window, Adik with a balloon, a fat cat, two bags, an elephant, a birthday,
   lightning, and a ball taken away. */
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
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const nw = (t) => `<span class="bsf-nw">${t}</span>`;
  const NUM = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima'];

  S.css('b-sifat', `
.bsf{display:grid;gap:12px;width:100%}
.bsf-nw{white-space:nowrap}
.bsf-line{font-size:17px;line-height:1.4;color:var(--ink2);text-align:center;min-height:2.8em}
.bsf-say{display:grid;gap:2px;justify-items:center;padding:4px 4px 10px;border-bottom:2.5px solid var(--ink3);min-height:86px}
.bsf-ph{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center;align-items:flex-end}
.bsf-pw{display:grid;justify-items:center}
.bsf-pw b{font:400 26px/1.3 var(--text);color:var(--ink);padding:0 2px}
.bsf-pw small{font:700 12.5px/1.2 var(--text);color:var(--ink3);min-height:15px}
.bsf-pw.a b{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
.bsf-pw.gap b{color:var(--ink3);min-width:56px;text-align:center;border-bottom:2px dashed var(--line2)}
.bsf-pw.y b{color:var(--ink2)}
.bsf-say .gloss{text-align:center;margin-top:4px}
.bsf-rows{display:grid;gap:12px}
.bsf-row{display:grid;gap:6px}
.bsf-q{font:700 17px/1.3 var(--text);color:var(--ink)}
.bsf-q .gloss{display:inline;margin:0 0 0 8px}
.bsf-chips{display:flex;flex-wrap:wrap;gap:8px}
.bsf-chip{appearance:none;display:inline-flex;align-items:center;gap:8px;font:400 19px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.bsf-chip:active{transform:translateY(2px)}
.bsf-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:inset 0 0 0 1px var(--subj)}
.bsf-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.bsf-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.bsf-sw{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--ink2);flex:none}
.bsf-c-merah{background:var(--shu)}.bsf-c-biru{background:var(--malay)}.bsf-c-kuning{background:var(--kin)}.bsf-c-hijau{background:var(--ok)}
.bsf-c-hitam{background:light-dark(var(--ink),var(--bg))}.bsf-c-putih{background:light-dark(var(--paper),var(--ink))}
.bsf.lock button{pointer-events:none}
.bsf-sent{display:flex;flex-wrap:wrap;gap:8px 4px;align-items:center;font-size:24px;line-height:1.2}
.bsf-wp{display:inline-flex;align-items:center;white-space:nowrap}
.bsf-w{appearance:none;font:inherit;color:var(--ink);background:transparent;border:1.5px solid transparent;border-bottom:3px solid var(--line2);border-radius:8px;min-height:50px;min-width:46px;padding:0 8px;cursor:pointer;touch-action:manipulation}
.bsf-w:hover:not(:disabled){background:var(--bg2)}
.bsf-w[aria-pressed=true]{background:var(--soft);border-color:var(--subj)}
.bsf-w.right{background:color-mix(in srgb,var(--ok) 15%,transparent);border-color:var(--ok)}
.bsf-w.wrong{background:color-mix(in srgb,var(--shu) 11%,transparent);border-color:var(--shu)}
.bsf-w:disabled{cursor:default}
.bsf-p{font-size:26px;font-weight:700;padding:0 2px}
.bsf-ord{display:grid;gap:14px;width:100%}
.bsf-ord-row{display:grid;gap:6px;justify-items:center}
.bsf-ord-lab{font:700 14px var(--text);color:var(--ink3)}
.bsf-ord-ws{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.bsf-ord-ws span{display:grid;justify-items:center;gap:2px;padding:6px 14px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.bsf-ord-ws b{font:400 26px/1.2 var(--text)}
.bsf-ord-ws small{font:700 13px var(--text);color:var(--ink3)}
.bsf-ord-ws .a{border-color:var(--subj);background:var(--soft)}
.bsf-ord-ws .a b{color:var(--subj);font-weight:700}
.pic-svg .bsf-merah{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-biru{fill:var(--malay);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-kuning{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-hijau{fill:var(--ok);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-hitam{fill:light-dark(var(--ink),var(--bg));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-putih{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsf-kosong{fill:var(--bg2);stroke:var(--ink3);stroke-width:2.2;stroke-dasharray:5 4;stroke-linejoin:round}
.pic-svg .bsf-o *{vector-effect:non-scaling-stroke}
.pic-svg .bsf-big *{vector-effect:non-scaling-stroke}
.pic-svg .bsf-big .ink{stroke-width:2.8}
.pic-svg .bsf-air{fill:color-mix(in srgb,var(--malay) 55%,var(--paper));stroke:var(--ink2);stroke-width:.8}
.pic-svg .bsf-kaca{fill:color-mix(in srgb,var(--malay) 16%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .bsf-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .bsf-lab{font:700 16px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bsf-tag{font:700 18px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bsf-tunjuk{fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-dasharray:4 5;stroke-linecap:round}
.pic-svg .bsf-tri{fill:var(--ink3)}
.pic-svg .bsf-hot{fill:none;stroke:var(--shu);stroke-width:2.4;stroke-linecap:round}
.pic-svg .bsf-rain{stroke:var(--ink3);stroke-width:2;stroke-linecap:round}
.pic-svg .bsf-ray{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bsf-stem{fill:none;stroke:var(--ok);stroke-width:3.4;stroke-linecap:round}
@media (prefers-reduced-motion: reduce){.bsf-chip{transition:none}}
`);

  /* ---------- drawing helpers (viewBox 0 0 340 172) ---------- */
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="bsf-name" x="${x}" y="167">${t}</text>`;
  const f1 = (v) => Math.round(v * 10) / 10;
  const sun = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="14"/><path class="bsf-ray" d="${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return `M${f1(x + c * 19)} ${f1(y + s * 19)}L${f1(x + c * 25)} ${f1(y + s * 25)}`; }).join('')}"/>`;
  /** The given word, in a tag at the top left, as in a school picture task. */
  const tag = (word) => { const w = Math.round(word.length * 10.5 + 30); return `<rect class="paper" x="8" y="8" width="${w}" height="34" rx="7"/><text class="bsf-tag" x="${8 + w / 2}" y="31">${word}</text>`; };

  /** A child's head (centred on 0, -62), with a face for a feeling. */
  function head(o) {
    const m = o.mood;
    const dots = '<circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/>';
    let face;
    if (m === 'gembira') face = dots + '<path class="ink" d="M-5.5 -57q5.5 6 11 0"/>';
    else if (m === 'sedih') face = dots + '<path class="ink" d="M-8.5 -66.5l5.5 -2M8.5 -66.5l-5.5 -2M-4.5 -53.5q4.5 -3.5 9 0"/><path class="bsf-air" d="M-4.5 -59.5q-2.6 3.6 0 5.8q2.6 -2.2 0 -5.8z"/>';
    else if (m === 'marah') face = dots + '<path class="ink" d="M-9 -69.5l6.5 2.8M9 -69.5l-6.5 2.8M-4.5 -54q4.5 -2.6 9 0"/>';
    else if (m === 'takut') face = '<circle class="paper" cx="-4.5" cy="-62" r="3"/><circle class="paper" cx="4.5" cy="-62" r="3"/><circle class="dot" cx="-4.5" cy="-62" r="1.3"/><circle class="dot" cx="4.5" cy="-62" r="1.3"/>'
      + '<ellipse class="paper" cx="0" cy="-54.5" rx="2.6" ry="3.2"/><path class="ink" d="M-16 -70q-2.6 3.5 0 7M16 -70q2.6 3.5 0 7"/>';
    else if (m === 'pedas') face = '<path class="ink" d="M-7.5 -63.5l4.5 1.5l-4.5 1.5M7.5 -63.5l-4.5 1.5l4.5 1.5"/><ellipse class="paper" cx="0" cy="-55" rx="4.2" ry="3.2"/><path class="bsf-air" d="M14.5 -72q-2.6 3.6 0 5.8q2.6 -2.2 0 -5.8z"/>';
    else face = dots + '<path class="ink" d="M-4 -56q4 3 8 0"/>';
    const hair = o.hair === 'long' ? '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>' : '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>';
    const hat = o.hat ? `<ellipse class="${o.hat}" cx="0" cy="-70" rx="20" ry="4.2"/><path class="${o.hat}" d="M-11.5 -70.5q0 -13 11.5 -13t11.5 13z"/>` : '';
    return `<circle class="paper" cx="0" cy="-62" r="13"/>${hair}${hat}${face}`;
  }
  /** A child standing on y, like S.PERSON, with a mood, a shirt colour and a hat. */
  function kid(x, y, k, opts) {
    const o = opts || {};
    const limbs = o.run ? 'M-12 -42l-14 -12M12 -42l12 20M-7 -16l-14 12M7 -16l12 16' : `M-12 -42l-12 ${o.armUp ? -22 : 18}M12 -42l12 ${o.armUp2 ? -22 : 18}M-7 -16l-4 16M7 -16l4 16`;
    return `<g transform="translate(${x} ${y}) scale(${k || 1})">${head(o)}<path class="${o.shirt || 'fill'}" d="M-12 -46h24l4 30h-32z"/><path class="ink" d="${limbs}"/></g>`;
  }
  /** A big face for the feelings figure: head centre at (cx, cy), scale s. */
  const face = (cx, cy, s, o) => `<g class="bsf-big" transform="translate(${cx} ${f1(cy + 62 * s)}) scale(${s})">${head(o)}</g>`;

  /* Things that can be described, each drawn standing on 0 and centred on 0. */
  const OBJ = {
    bola: { en: 'ball', draw: (c) => `<circle class="${c}" cx="0" cy="-24" r="24"/><path class="ink" d="M-24 -24q24 13 48 0M0 -48q-13 24 0 48"/>` },
    beg: { en: 'bag', draw: (c) => `<path class="ink" d="M-11 -49v-6q0-7 7-7h8q7 0 7 7v6"/><rect class="${c}" x="-24" y="-50" width="48" height="50" rx="9"/><rect class="${c}" x="-15" y="-27" width="30" height="19" rx="4"/><path class="ink" d="M-15 -20h30"/>` },
    kereta: { en: 'car', draw: (c) => `<path class="${c}" d="M-46 -10v-14q0-7 7-7h11l13-15h30l15 15h9q7 0 7 7v14z"/><path class="paper" d="M-25 -31l10-12h12v12zM3 -31v-12h11l11 12z"/><circle class="fill" cx="-26" cy="-9" r="9"/><circle class="fill" cx="26" cy="-9" r="9"/><circle class="dot" cx="-26" cy="-9" r="3"/><circle class="dot" cx="26" cy="-9" r="3"/>` },
    topi: { en: 'hat', draw: (c) => `<ellipse class="${c}" cx="0" cy="-6" rx="30" ry="6"/><path class="${c}" d="M-17 -8q0-24 17-24t17 24z"/><path class="ink" d="M-16 -14h32"/>` },
    belon: { en: 'balloon', draw: (c) => `<path class="ink" d="M0 -29q-7 15 0 29"/><path class="${c}" d="M-3.5 -34h7l-3.5 6z"/><ellipse class="${c}" cx="0" cy="-55" rx="17" ry="21"/>` },
  };
  const put = (thing, x, y, k, c) => `<g class="bsf-o" transform="translate(${x} ${y}) scale(${k})">${OBJ[thing].draw(c)}</g>`;
  const ballAt = (x, cy, r, c) => `<circle class="${c}" cx="${x}" cy="${cy}" r="${r}"/><path class="ink" d="M${x - r} ${cy}q${r} ${f1(r * 0.55)} ${2 * r} 0M${x} ${cy - r}q${f1(-r * 0.55)} ${r} 0 ${2 * r}"/>`;
  const ball = (x, r, c) => ballAt(x, FLOOR - r, r, c);
  const balloon = (x, y, c, hx, hy) => `<path class="ink" d="M${x} ${y + 26}Q${f1((x + hx) / 2 + 6)} ${f1((y + 26 + hy) / 2)} ${hx} ${hy}"/><path class="${c}" d="M${x - 3.5} ${y + 20}h7l-3.5 6z"/><ellipse class="${c}" cx="${x}" cy="${y}" rx="17" ry="21"/>`;
  const flower = (x, h) => {
    const y = FLOOR - h;
    const pet = [0, 72, 144, 216, 288].map((a) => { const r = (a - 90) * Math.PI / 180; return `<circle class="shu" cx="${f1(x + Math.cos(r) * 6)}" cy="${f1(y + Math.sin(r) * 6)}" r="5"/>`; }).join('');
    return `<path class="ink" d="M${x} ${FLOOR}V${y + 6}"/><path class="bsf-hijau" d="M${x} ${FLOOR - 12}c6-8 14-8 17-5-5 6-11 8-17 5z"/>${pet}<circle class="kin" cx="${x}" cy="${y}" r="4"/>`;
  };
  const cake = (x, y, w) => {
    const L = x - w / 2, n = Math.round(w / 16), step = w / n;
    let drip = `M${L} ${y + 8}v-4q0-4 4-4h${w - 8}q4 0 4 4v4`;
    for (let i = 0; i < n; i++) drip += `q${f1(-step / 2)} 8 ${f1(-step)} 0`;
    const tw = Math.round(w * 0.56), tL = x - tw / 2;
    const candles = [-0.28, 0, 0.28].map((p) => { const cx = f1(x + p * tw); return `<rect class="paper" x="${f1(cx - 2.5)}" y="${y - 44}" width="5" height="14"/><path class="kin" d="M${cx} ${y - 56}q5 6 0 10q-5 -4 0 -10z"/>`; }).join('');
    return `<rect class="paper" x="${L}" y="${y}" width="${w}" height="40" rx="4"/><path class="bsf-merah" d="${drip}z"/><rect class="paper" x="${tL}" y="${y - 30}" width="${tw}" height="30" rx="4"/>${candles}`;
  };
  const table = (x1, x2, y) => `<rect class="fill" x="${x1}" y="${y}" width="${x2 - x1}" height="9" rx="2"/><path class="ink" d="M${x1 + 12} ${y + 9}V${FLOOR}M${x2 - 12} ${y + 9}V${FLOOR}"/>`;
  const rain = (pts) => pts.map(([x, y]) => `<path class="bsf-rain" d="M${x} ${y}l-4 10"/>`).join('');

  /* ---------- the picture for bsf-lukis: the thing beside a child ---------- */
  const WARNA = { merah: ['bsf-merah', 'red'], biru: ['bsf-biru', 'blue'], kuning: ['bsf-kuning', 'yellow'], hijau: ['bsf-hijau', 'green'], hitam: ['bsf-hitam', 'black'], putih: ['bsf-putih', 'white'] };
  const SAIZ = { besar: ['big', 1.4], kecil: ['small', 0.55] };
  const lukis = (thing, warna, saiz) => GR + kid(90, FLOOR, 1, {}) + put(thing, 232, FLOOR, saiz ? SAIZ[saiz][1] : 1, warna ? WARNA[warna][0] : 'bsf-kosong');
  /** The phrase, the kata nama first: bola, bola biru, bola besar, bola biru yang besar. */
  const phrase = (thing, p) => thing + (p.warna ? ` ${p.warna}` : '') + (p.saiz ? `${p.warna ? ' yang' : ''} ${p.saiz}` : '');
  const phraseEn = (thing, p) => `a ${p.saiz ? SAIZ[p.saiz][0] + ' ' : ''}${p.warna ? WARNA[p.warna][1] + ' ' : ''}${OBJ[thing].en}`;

  /* ---------- scenes ---------- */
  const DUA_BOLA = GR + kid(78, FLOOR, 1, { armUp2: true }) + nm(78, 'Ali')
    + '<path class="bsf-tunjuk" d="M108 80Q142 68 162 92"/><path class="bsf-tri" d="M164 95l-11 -4l7 -8z"/>'
    + ball(206, 34, 'bsf-merah') + ball(296, 12, 'bsf-merah');
  const KERETA = GR + kid(70, FLOOR, 1.2, {}) + nm(70, 'Ayah') + put('kereta', 228, FLOOR, 1.35, 'bsf-biru');
  const TOPI = GR + sun(290, 38) + kid(160, FLOOR, 1.2, { hair: 'long', hat: 'bsf-kuning' }) + nm(160, 'Siti');
  const KEK = GR + kid(62, FLOOR, 1.2, { hair: 'long' }) + nm(62, 'Emak') + table(140, 326, 106) + cake(234, 66, 128);
  const PAYUNG = rain([[34, 28], [66, 62], [28, 96], [98, 22], [262, 28], [298, 58], [252, 92], [318, 96], [58, 126], [292, 126], [102, 90]])
    + GR + kid(150, FLOOR, 1.15, { hair: 'long', armUp2: true })
    + '<path class="ink" d="M178 14V84q0 6 -6 6"/><path class="bsf-hijau" d="M128 42a50 30 0 0 1 100 0q-12.5 -7 -25 0q-12.5 -7 -25 0q-12.5 -7 -25 0q-12.5 -7 -25 0z"/>' + nm(150, 'Kakak');
  const TAMAN = GR + sun(52, 40) + '<rect class="fill" x="191" y="86" width="16" height="64" rx="2"/><circle class="bsf-hijau" cx="172" cy="76" r="24"/><circle class="bsf-hijau" cx="226" cy="76" r="24"/><circle class="bsf-hijau" cx="199" cy="50" r="30"/>'
    + flower(104, 34) + flower(272, 40) + flower(302, 28);
  const WARNA_FIG = [['merah', 57, 34], ['biru', 170, 34], ['kuning', 283, 34], ['hijau', 57, 108], ['hitam', 170, 108], ['putih', 283, 108]]
    .map(([w, x, y]) => `<circle class="${WARNA[w][0]}" cx="${x}" cy="${y}" r="22"/><text class="bsf-lab" x="${x}" y="${y + 41}">${w}</text>`).join('');
  const BULAT = '<circle class="fill" cx="62" cy="92" r="34"/><path class="ink" d="M28 92q34 19 68 0M62 58q-19 34 0 68"/>'
    + '<circle class="paper" cx="170" cy="90" r="38"/><path class="ink" d="M170 58v7M170 115v7M138 90h7M195 90h7M170 90v-20M170 90l14 9"/><circle class="dot" cx="170" cy="90" r="3"/>'
    + '<circle class="paper" cx="280" cy="92" r="36"/><circle class="ink" cx="280" cy="92" r="24"/>'
    + '<text class="bsf-lab" x="62" y="160">bola</text><text class="bsf-lab" x="170" y="160">jam</text><text class="bsf-lab" x="280" y="160">pinggan</text>';
  const BAJU = GR + '<rect class="fill" x="232" y="52" width="80" height="98" rx="3"/><path class="ink" d="M272 56v90"/><circle class="dot" cx="266" cy="102" r="2"/><circle class="dot" cx="278" cy="102" r="2"/>'
    + kid(150, FLOOR, 1.2, { shirt: 'bsf-biru' }) + nm(150, 'Ali');
  const BELON = GR + kid(140, FLOOR, 1.1, { hair: 'long', armUp2: true }) + balloon(190, 32, 'bsf-merah', 167, 80) + nm(140, 'Siti');
  const CILI = GR + kid(150, FLOOR, 1.2, { mood: 'pedas', armUp2: true })
    + '<path class="bsf-merah" d="M177 78q17 -2 25 -23q1 -4 -3 -3q-8 15 -23 19z"/><path class="bsf-stem" d="M200 53q2 -6 8 -8"/>'
    + '<path class="bsf-hot" d="M120 92q-5 -6 0 -12t0 -12M108 98q-5 -6 0 -12t0 -12"/>' + nm(150, 'Ali');
  const TEH = GR + table(40, 300, 112)
    + '<path class="ink" d="M141 84q15 0 13 12t-15 10"/><path class="paper" d="M98 76h44l-5 36h-34z"/><path class="ink" d="M112 68q-4-5 0-10t0-10M127 68q-4-5 0-10t0-10" opacity=".6"/>'
    + '<rect class="fill" x="200" y="50" width="64" height="12" rx="3"/><rect class="paper" x="204" y="60" width="56" height="52" rx="6"/><text class="bsf-lab" x="232" y="92">Gula</text>'
    + '<path class="ink" d="M168 110l22 -26"/><ellipse class="paper" cx="193" cy="79" rx="5" ry="7" transform="rotate(40 193 79)"/>';
  const AMIN = GR + kid(110, FLOOR, 1.15, { mood: 'sedih', armUp2: true }) + '<path class="ink" d="M262 58q-8 14 4 30"/><path class="bsf-hijau" d="M258.5 52h7l-3.5 6z"/><ellipse class="bsf-hijau" cx="262" cy="32" rx="17" ry="21"/>'
    + '<path class="bsf-tunjuk" d="M140 50Q190 26 236 32"/>' + nm(110, 'Amin');
  const MUKA = [['gembira', 44, {}], ['sedih', 127, { hair: 'long' }], ['marah', 211, {}], ['takut', 295, { hair: 'long' }]]
    .map(([m, x, o]) => face(x, 64, 2.5, Object.assign({ mood: m }, o)) + `<text class="bsf-lab" x="${x}" y="140">${m}</text>`).join('');
  const HUJAN = GR + '<rect class="bsf-kaca" x="196" y="22" width="126" height="92" rx="3"/>' + rain([[214, 30], [238, 50], [222, 76], [250, 92], [276, 34], [300, 58], [284, 84], [308, 96], [266, 70]])
    + '<path class="ink" d="M259 22v92M196 68h126"/>' + kid(104, FLOOR, 1.15, { mood: 'sedih' }) + ball(150, 10, 'bsf-merah') + nm(104, 'Ali');
  const ADIK = GR + sun(296, 38) + kid(160, FLOOR, 0.9, { hair: 'long', mood: 'gembira', armUp2: true }) + balloon(200, 42, 'bsf-biru', 182, 93) + nm(160, 'Adik');
  const KUCING = GR + '<rect class="soft" x="96" y="144" width="148" height="8" rx="3"/><path class="ink" d="M214 140q34 0 30 -28"/>'
    + '<ellipse class="fill" cx="170" cy="112" rx="50" ry="36"/><path class="fill" d="M152 58l-5-20 16 10zM188 58l5-20-16 10z"/><circle class="fill" cx="170" cy="66" r="24"/>'
    + '<circle class="dot" cx="161" cy="64" r="2"/><circle class="dot" cx="179" cy="64" r="2"/><path class="ink" d="M166 73q4 3 8 0M150 70h-14M150 75l-13 3M190 70h14M190 75l13 3"/>'
    + '<ellipse class="fill" cx="152" cy="145" rx="11" ry="6"/><ellipse class="fill" cx="188" cy="145" rx="11" ry="6"/>';
  const BEG2 = GR + kid(80, FLOOR, 1, {}) + put('beg', 126, FLOOR, 0.62, 'bsf-hijau') + nm(80, 'Ali')
    + kid(222, FLOOR, 1, { hair: 'long' }) + put('beg', 284, FLOOR, 1.5, 'bsf-hijau') + nm(222, 'Siti');
  const GAJAH = GR + kid(54, FLOOR, 1, {}) + nm(54, 'Amin')
    + '<path class="ink" d="M291 76q12 10 6 26"/>' + [178, 204, 244, 268].map((x) => `<rect class="fill" x="${x}" y="104" width="18" height="46" rx="4"/>`).join('')
    + '<ellipse class="fill" cx="228" cy="84" rx="66" ry="42"/><path class="fill" d="M136 80q-12 20 -6 44q2 6 8 4q4 -2 2 -8q-4 -18 8 -34z"/><circle class="fill" cx="160" cy="72" r="30"/>'
    + '<path class="fill" d="M170 50q28 -8 28 22q-2 22 -24 20z"/><circle class="dot" cx="150" cy="66" r="2.6"/><path class="paper" d="M146 90q-7 10 1 17q-2 -8 5 -14z"/>';
  const HARIJADI = tag('gembira') + GR + kid(108, FLOOR, 1.15, { mood: 'gembira', armUp: true, armUp2: true }) + table(170, 322, 110) + cake(246, 70, 92) + nm(108, 'Ali');
  const GURUH = GR + '<path class="fill" d="M196 54c0-14 14-22 28-18 6-12 26-14 36-2 16-4 30 8 26 20z"/><path class="kin" d="M250 56l-14 26h12l-10 26 28-34h-13l10-18z"/>'
    + kid(130, FLOOR, 1.15, { hair: 'long', mood: 'takut' }) + nm(130, 'Siti');
  const MARAH = GR + kid(96, FLOOR, 0.9, { mood: 'marah' }) + nm(96, 'Adik') + kid(232, FLOOR, 1.15, { armUp2: true }) + ballAt(262, 66, 10, 'bsf-kuning') + nm(232, 'Abang');

  S.scene('bsf-dua-bola', DUA_BOLA);
  S.scene('bsf-kereta', KERETA);
  S.scene('bsf-topi', TOPI);
  S.scene('bsf-kek', KEK);
  S.scene('bsf-payung', PAYUNG);
  S.scene('bsf-taman', TAMAN);
  S.scene('bsf-warna', WARNA_FIG);
  S.scene('bsf-bulat', BULAT);
  S.scene('bsf-baju', BAJU);
  S.scene('bsf-belon', BELON);
  S.scene('bsf-cili', CILI);
  S.scene('bsf-teh', TEH);
  S.scene('bsf-amin', AMIN);
  S.scene('bsf-muka', MUKA);
  S.scene('bsf-hujan', HUJAN);
  S.scene('bsf-adik', ADIK);
  S.scene('bsf-kucing', KUCING);
  S.scene('bsf-beg2', BEG2);
  S.scene('bsf-gajah', GAJAH);
  S.scene('bsf-harijadi-w', HARIJADI);
  S.scene('bsf-guruh', GURUH);
  S.scene('bsf-marah', MARAH);

  /* ---------- bsf-lukis: describe the picture ----------
     cfg: thing ('bola' | 'beg' | 'kereta' | 'topi' | 'belon'),
          target { warna, saiz } (the picture shown, and the answer; only the rows named are shown),
          warna (colour chips in a lesson, default merah, biru, kuning, hijau),
          free (Play, or no target: a row of things too, all six colours, and the picture follows her choices).
     Tap a chip to choose it; tap it again to take it out. The phrase above the rows is built from her
     choices with the kata nama first, a caption under each word; the line under the rows says what changed. */
  const ROWQ = { benda: ['Benda', 'Thing'], warna: ['Warna', 'Colour'], saiz: ['Saiz', 'Size'] };
  S.widget('bsf-lukis', (host, cfg, ctx) => {
    const free = !!(cfg.free || ctx.free) || !cfg.target;
    const target = cfg.target || {};
    const rows = free ? ['warna', 'saiz'] : ['warna', 'saiz'].filter((r) => target[r]);
    let thing = OBJ[cfg.thing] ? cfg.thing : 'bola';
    let colours = free ? Object.keys(WARNA) : (cfg.warna || ['merah', 'biru', 'kuning', 'hijau']).filter((c) => WARNA[c]);
    if (target.warna && !colours.includes(target.warna)) colours = colours.concat(target.warna);
    const OPTS = { benda: Object.keys(OBJ), warna: colours, saiz: Object.keys(SAIZ) };
    const pick = { warna: null, saiz: null };
    let locked = false, said = null, marks = {};
    const chip = (r, o) => `<button type="button" class="bsf-chip" data-r="${r}" data-o="${o}" aria-pressed="false">${r === 'warna' ? `<i class="bsf-sw bsf-c-${o}" aria-hidden="true"></i>` : ''}${o}</button>`;
    const rowHTML = (r) => `<div class="bsf-row"><div class="bsf-q">${ROWQ[r][0]}<span class="gloss">${ROWQ[r][1]}</span></div><div class="bsf-chips" role="group" aria-label="${ROWQ[r][0]}">${OPTS[r].map((o) => chip(r, o)).join('')}</div></div>`;
    const w = el('div', 'bsf');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg><div class="bsf-say" aria-live="polite"></div>
      <div class="bsf-rows">${(free ? ['benda'] : []).concat(rows).map(rowHTML).join('')}</div><div class="bsf-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sayEl = w.querySelector('.bsf-say'), lineEl = w.querySelector('.bsf-line');
    const btns = [...w.querySelectorAll('.bsf-chip')];
    const word = (t, c, k) => `<span class="bsf-pw ${k}"><b>${t}</b><small>${c}</small></span>`;
    function phraseHTML() {
      let h = word(thing, 'kata nama', 'n');
      if (rows.includes('warna')) h += pick.warna ? word(pick.warna, 'warna', 'a') : word('…', 'warna', 'gap');
      if (rows.includes('saiz')) h += (pick.warna && pick.saiz ? word('yang', '', 'y') : '') + (pick.saiz ? word(pick.saiz, 'saiz', 'a') : word('…', 'saiz', 'gap'));
      const any = pick.warna || pick.saiz;
      return `<div class="bsf-ph">${h}</div><span class="gloss">${any ? phraseEn(thing, pick) : `${OBJ[thing].en}: choose ${rows.length > 1 ? 'the colour and the size' : rows[0] === 'warna' ? 'the colour' : 'the size'}`}</span>`;
    }
    function paint() {
      const view = free ? pick : target;
      svg.innerHTML = lukis(thing, view.warna, view.saiz);
      svg.setAttribute('aria-label', `Gambar: ${phrase(thing, view)}, di sebelah seorang budak.`);
      sayEl.innerHTML = phraseHTML();
      btns.forEach((b) => {
        const r = b.dataset.r, on = r === 'benda' ? thing === b.dataset.o : pick[r] === b.dataset.o;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', on && marks[r] === 'right');
        b.classList.toggle('wrong', on && marks[r] === 'wrong');
      });
      let ms, en;
      if (said) [ms, en] = said;
      else if (free) [ms, en] = ['Pilih benda, warna dan saiz. Gambar akan berubah.', 'Choose a thing, a colour and a size. The picture will change.'];
      else [ms, en] = [rows.length > 1 ? 'Lihat gambar. Pilih warna dan saiz.' : rows[0] === 'warna' ? 'Lihat gambar. Pilih warna.' : 'Lihat gambar. Pilih saiz.', rows.length > 1 ? 'Look at the picture. Choose the colour and the size.' : rows[0] === 'warna' ? 'Look at the picture. Choose the colour.' : 'Look at the picture. Choose the size.'];
      lineEl.innerHTML = g(ms, en);
    }
    const enOf = (r, o) => (r === 'warna' ? WARNA[o][1] : r === 'saiz' ? SAIZ[o][0] : OBJ[o].en);
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.bsf-chip'); if (!b || locked) return;
      const r = b.dataset.r, o = b.dataset.o;
      marks = {};
      if (r === 'benda') {
        thing = o;
        said = [`Kamu memilih ${o}. Kata nama dahulu: ${phrase(thing, pick)}.`, `You chose the ${OBJ[o].en}. The naming word comes first.`];
      } else if (pick[r] === o) {
        pick[r] = null;
        said = [`Kamu membuang ${o}.`, `You took out ${enOf(r, o)}.`];
      } else {
        pick[r] = o;
        said = [`Kamu memilih ${o}. Kata nama dahulu: ${phrase(thing, pick)}.`, `You chose ${enOf(r, o)}. The naming word comes first.`];
      }
      if (S.pref('readAloud', false)) S.speak(o);
      S.sfx('tap'); paint();
      if (ev.detail === 0) { const f = w.querySelector(`.bsf-chip[data-r="${r}"][data-o="${o}"]`); if (f) f.focus(); }
      ctx.changed();
    });
    paint();
    const NOTE = {
      warna: () => g(`Lihat warna ${thing} itu dalam gambar sekali lagi.`, `Look at the colour of the ${OBJ[thing].en} in the picture again.`),
      saiz: () => g(`Bandingkan ${thing} itu dengan budak di sebelahnya.`, `Compare the ${OBJ[thing].en} with the child next to it.`),
    };
    const MISSING = { warna: g('Pilih warna juga.', 'Choose a colour too.'), saiz: g('Pilih saiz juga.', 'Choose a size too.') };
    return {
      speak: () => (free ? ['benda'] : []).concat(rows).map((r) => `${ROWQ[r][0]}: ${OPTS[r].join(', ')}.`).join(' '),
      ready: () => free || rows.every((r) => pick[r]),
      check() {
        if (free) return { ok: true };
        marks = {};
        let msg = '';
        rows.forEach((r) => {
          if (!pick[r]) { if (!msg) msg = MISSING[r]; return; }
          marks[r] = pick[r] === target[r] ? 'right' : 'wrong';
          if (marks[r] === 'wrong' && !msg) msg = NOTE[r]();
        });
        if (!msg) { said = [`Betul: ${phrase(thing, pick)}.`, `Right: ${phraseEn(thing, pick)}.`]; paint(); return { ok: true }; }
        said = null; paint();
        return { ok: false, msg };
      },
      retry() { rows.forEach((r) => { if (marks[r] === 'wrong') pick[r] = null; }); marks = {}; said = null; paint(); },
      reveal() {
        if (free) return;
        rows.forEach((r) => { pick[r] = target[r]; marks[r] = 'right'; });
        said = [`Inilah kata adjektif untuk gambar ini: ${phrase(thing, pick)}.`, `Here are the describing words for this picture: ${phraseEn(thing, pick)}.`];
        paint();
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- bsf-tekan: tap the kata adjektif in a sentence ----------
     cfg: text, answers (indices of words, from 0), notes { word: 'why it is not one' }.
     Tap a word to choose it; tap it again to take it out. The line under the sentence says what happened. */
  const toks = (text) => text.split(/\s+/).map((t) => { const m = t.match(/^(.*?)([.,?!]*)$/); return { w: m[1], p: m[2] }; });
  S.widget('bsf-tekan', (host, cfg, ctx) => {
    const T = toks(cfg.text);
    const want = new Set(cfg.answers), sel = new Set();
    let locked = false, said = null, marks = null;
    const w = el('div', 'bsf');
    w.innerHTML = '<div class="bsf-sent"></div><div class="bsf-line" aria-live="polite"></div>';
    host.appendChild(w);
    const sent = w.querySelector('.bsf-sent'), lineEl = w.querySelector('.bsf-line');
    const note = (i) => { const n = cfg.notes || {}; const t = T[i].w; return n[t] || n[t.toLowerCase()]; };
    function paint(focus) {
      sent.innerHTML = T.map((t, i) => `<span class="bsf-wp"><button type="button" class="bsf-w ${marks && marks[i] ? marks[i] : ''}" data-i="${i}" aria-pressed="${sel.has(i)}"${locked ? ' disabled' : ''}>${esc(t.w)}</button>${t.p ? `<span class="bsf-p">${esc(t.p)}</span>` : ''}</span>`).join('');
      const [ms, en] = said || ['Tekan perkataan untuk memilih. Tekan sekali lagi untuk membuang.', 'Tap a word to choose it. Tap it again to take it out.'];
      lineEl.innerHTML = g(ms, en);
      if (focus != null) { const f = sent.querySelector(`[data-i="${focus}"]`); if (f) f.focus(); }
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.bsf-w'); if (!b || locked) return;
      const i = +b.dataset.i, wd = esc(T[i].w);
      if (sel.has(i)) { sel.delete(i); said = [`Kamu membuang ${wd}.`, `You took ${wd} out.`]; }
      else { sel.add(i); said = [`Kamu memilih ${wd}.`, `You chose ${wd}.`]; if (S.pref('readAloud', false)) S.speak(T[i].w); }
      marks = null; S.sfx('tap'); paint(ev.detail === 0 ? i : null); ctx.changed();
    });
    paint();
    return {
      speak: () => T.map((t) => t.w + t.p).join(' '),
      ready: () => sel.size > 0,
      check() {
        const extra = [...sel].filter((i) => !want.has(i)).sort((a, b) => a - b), miss = [...want].filter((i) => !sel.has(i));
        marks = {};
        if (!extra.length && !miss.length) {
          want.forEach((i) => { marks[i] = 'right'; });
          said = want.size === 1 ? ['Kamu menjumpai kata adjektif itu.', 'You found the describing word.'] : ['Kamu menjumpai semua kata adjektif.', 'You found every describing word.'];
          paint(); return { ok: true };
        }
        extra.forEach((i) => { marks[i] = 'wrong'; });
        said = null; paint();
        if (extra.length) { const t = esc(T[extra[0]].w); return { ok: false, msg: note(extra[0]) || g(`“${t}” bukan kata adjektif.`, `“${t}” is not a describing word.`) }; }
        const n = miss.length;
        return { ok: false, msg: g(`Ada ${NUM[n]} lagi kata adjektif. Cari lagi.`, `There ${n === 1 ? 'is' : 'are'} ${n} more to find.`) };
      },
      retry() { if (marks) Object.keys(marks).forEach((i) => { if (marks[i] === 'wrong') sel.delete(+i); }); marks = null; said = null; paint(); },
      reveal() { sel.clear(); marks = {}; want.forEach((i) => { sel.add(i); marks[i] = 'right'; }); said = ['Inilah kata adjektif dalam ayat ini.', 'Here are the describing words in this sentence.']; paint(); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- figures used below ---------- */
  const ORDER_FIG = box(`<div class="bsf-ord">
    <div class="bsf-ord-row"><span class="bsf-ord-lab">Bahasa Melayu</span><span class="bsf-ord-ws"><span><b>topi</b><small>kata nama</small></span><span class="a"><b>kuning</b><small>kata adjektif</small></span></span></div>
    <div class="bsf-ord-row"><span class="bsf-ord-lab">Bahasa Inggeris</span><span class="bsf-ord-ws"><span class="a"><b>yellow</b><small>kata adjektif</small></span><span><b>hat</b><small>kata nama</small></span></span></div>
  </div>`);
  const DUA_BOLA_P = pic('bsf-dua-bola', 'Ali menunjuk ke arah sebiji bola yang besar. Di sebelahnya ada sebiji bola kecil.');
  const KERETA_P = pic('bsf-kereta', 'Ayah berdiri di sebelah sebuah kereta biru.');
  const KEK_P = pic('bsf-kek', 'Emak berdiri di sebelah meja. Di atas meja ada sebiji kek yang besar.');
  const BEG2_P = pic('bsf-beg2', 'Ali dan Siti berdiri di sebelah beg mereka. Beg Ali sampai ke pinggang Ali. Beg Siti lebih tinggi daripada Siti.');
  const GAJAH_P = pic('bsf-gajah', 'Seekor gajah di zoo. Gajah itu jauh lebih tinggi daripada Amin.');

  /** Describing words a child might use, for the write screens. */
  const WARNA_W = ['merah', 'biru', 'kuning', 'hijau', 'hitam', 'putih', 'jingga', 'oren', 'ungu', 'coklat', 'kelabu'];
  const RASA_W = ['manis', 'masin', 'masam', 'pahit', 'pedas', 'sedap'];
  const RASA_HATI = ['gembira', 'sedih', 'marah', 'takut', 'seronok', 'bosan', 'penat', 'risau', 'malu', 'teruja', 'bangga'];
  const ADJ = WARNA_W.concat(RASA_W, RASA_HATI, ['besar', 'kecil', 'panjang', 'pendek', 'bulat', 'baru', 'lama', 'cantik', 'comel', 'tebal', 'nipis', 'berat', 'ringan', 'bersih', 'kotor', 'tajam', 'tinggi', 'rendah', 'penuh', 'kosong', 'panas', 'sejuk', 'lembut', 'keras']);
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');

  window.Studio.topic({
    id: 'b-sifat', subject: 'malay', title: 'Kata adjektif',
    unit: 'Tatabahasa',
    blurb: g('Kata adjektif menerangkan kata nama: warna, saiz, bentuk, rasa dan perasaan. Dalam bahasa Melayu, kata adjektif datang selepas kata nama: bola merah.',
      'Describing words tell more about naming words: colour, size, shape, taste and feeling. In Malay, the describing word comes after the naming word.'),
    badge: { name: 'Pakar kata adjektif', glyph: 'words' },
    lessons: [
      {
        id: 'apa', title: 'Apa itu kata adjektif?', mins: 5,
        goal: g('Kenal kata adjektif, dan letakkan selepas kata nama.', 'Know a describing word, and put it after the naming word.'),
        screens: [
          { type: 'choice', fig: DUA_BOLA_P,
            text: g('Ada dua bola. Ali menunjuk ke arah bola yang dia mahu.', 'There are two balls. Ali points at the ball he wants.'),
            ask: g('Apakah yang Ali katakan?', 'What does Ali say?'),
            options: ['Saya mahu bola besar.', 'Saya mahu bola kecil.', 'Saya mahu bola.'], answer: 0,
            wrong: { 1: g('Lihat bola yang Ali tunjuk. Adakah bola itu kecil?', 'Look at the ball Ali points at. Is it small?'),
              2: g('Ada dua bola. Perkataan bola sahaja tidak memberitahu bola yang mana.', 'There are two balls. The word bola alone does not tell which one.') },
            hint: g('Lihat saiz bola yang Ali tunjuk.', 'Look at the size of the ball Ali points at.'),
            why: g('“Saya mahu bola besar.” Perkataan besar memberitahu bola yang mana.', 'The word besar (big) tells which ball.') },
          { type: 'say', title: 'Kata adjektif', fig: parts([['kata nama', 'bola'], ['kata adjektif', 'besar', true]]),
            text: [g(`Besar menerangkan bola. Besar ialah ${term('kata adjektif')}.`, 'Besar describes the ball. Besar is a describing word (adjective).'),
              g('Kata adjektif menerangkan kata nama. Ia memberitahu kita lebih banyak tentang kata nama itu.', 'A describing word tells us more about a naming word.')] },
          { type: 'widget', fig: KERETA_P, ask: g('Tekan kata adjektif.', 'Tap the describing word.'),
            widget: { type: 'bsf-tekan', text: 'Ayah membeli kereta biru.', answers: [3],
              notes: { Ayah: g('Ayah ialah kata nama untuk orang. Perkataan manakah yang menerangkan kereta?', 'Ayah (Dad) is a naming word for a person. Which word describes the car?'),
                membeli: g('Membeli ialah kata kerja. Ia memberitahu apa yang ayah buat.', 'Membeli (buys) is a doing word. It tells what Dad does.'),
                kereta: g('Kereta ialah kata nama. Perkataan manakah yang menerangkan kereta itu?', 'Kereta (car) is a naming word. Which word describes the car?') } },
            hint: g('Cari perkataan yang memberitahu lebih banyak tentang kereta.', 'Find the word that tells more about the car.'),
            why: g('Biru memberitahu warna kereta. Biru ialah kata adjektif.', 'Biru (blue) tells the colour of the car. It is a describing word.') },
          { type: 'choice', fig: pic('bsf-topi', 'Siti memakai topi kuning.'),
            ask: g('Siti memakai topi. Ayat manakah yang betul?', 'Siti is wearing a hat. Which sentence is right?'),
            options: ['Siti memakai topi kuning.', 'Siti memakai kuning topi.'], answer: 0,
            wrong: { 1: g('Dalam bahasa Inggeris, kita berkata yellow hat. Dalam bahasa Melayu, susunannya berbeza.', 'In English we say yellow hat. In Malay the order is different.') },
            hint: g('Yang manakah datang dahulu, kata nama atau kata adjektif?', 'Which comes first, the naming word or the describing word?'),
            why: g('“Siti memakai topi kuning.” Topi ialah kata nama. Kuning datang selepasnya.', 'Topi (hat) is the naming word. Kuning (yellow) comes after it.') },
          { type: 'say', title: 'Kata nama dahulu', fig: ORDER_FIG,
            text: g('Dalam bahasa Melayu, kata nama datang dahulu. Kata adjektif datang selepas kata nama.', 'In Malay, the naming word comes first. The describing word comes after it.') },
          { type: 'fill', fig: KEK_P, ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: `Emak membeli kek ${nw('{0}.')}`, bank: ['besar', 'kedai', 'makan'], answers: ['besar'],
            wrong: { kedai: g('Kedai ialah kata nama untuk tempat. Ia tidak menerangkan kek.', 'Kedai (shop) is a naming word for a place. It does not describe the cake.'),
              makan: g('Makan ialah kata kerja. Perkataan manakah yang menerangkan kek?', 'Makan (eat) is a doing word. Which word describes the cake?') },
            hint: g('Lihat kek dalam gambar. Cari kata adjektif.', 'Look at the cake in the picture. Find the describing word.'),
            why: g('“Emak membeli kek besar.” Besar ialah kata adjektif. Ia datang selepas kek.', 'Besar is the describing word. It comes after kek (cake).') },
          { type: 'sort', ask: g('Kata nama atau kata adjektif?', 'Naming word or describing word?'), bins: ['Kata nama', 'Kata adjektif'],
            items: [['kucing', 0], ['merah', 1], ['kasut', 0], ['kecil', 1], ['sekolah', 0], ['manis', 1]],
            hint: g('Adakah perkataan itu nama sesuatu? Atau adakah ia menerangkan sesuatu?', 'Does the word name something? Or does it describe something?'),
            why: g('Kucing, kasut dan sekolah ialah kata nama. Merah, kecil dan manis ialah kata adjektif.', 'Kucing, kasut and sekolah are naming words. Merah, kecil and manis are describing words.') },
          { type: 'widget', fig: pic('bsf-payung', 'Hujan turun. Kakak membawa sekaki payung hijau.'),
            text: g('Hujan turun.', 'It is raining.'), ask: g('Bina ayat tentang Kakak.', 'Build a sentence about Kakak.'),
            widget: { type: 'build', words: ['Kakak', 'membawa', 'payung', 'hijau', '.'],
              hint: g('Siapa? Buat apa? Kemudian ingat susunan kata nama dan kata adjektif.', 'Who? Doing what? Then remember the order of the naming word and the describing word.') },
            why: g('“Kakak membawa payung hijau.” Payung dahulu, kemudian hijau.', 'Payung (umbrella) first, then hijau (green).') },
          { type: 'write', text: g('Sekarang tulis ayat kamu sendiri.', 'Now write your own sentence.'),
            ask: g('Apakah benda di dalam beg sekolah kamu? Gunakan satu kata adjektif.', 'What is in your school bag? Use one describing word.'),
            starter: 'Saya ada', need: [ADJ], needMsg: g('Tambahkan satu kata adjektif selepas kata nama, contohnya warna atau saiz.', 'Add one describing word after the naming word, for example a colour or a size.'),
            min: 2, short: g('Tulis nama benda itu dan satu kata adjektif.', 'Write the name of the thing and one describing word.'), endMsg: END,
            example: 'Saya ada pensel biru.',
            hint: g('Contohnya, apakah warna pensel kamu?', 'For example, what colour is your pencil?'),
            why: g('Ayat kamu ada kata nama dan kata adjektif yang menerangkannya.', 'Your sentence has a naming word and a describing word for it.') },
        ],
        takeaways: [
          g('Kata adjektif menerangkan kata nama: bola besar.', 'A describing word tells more about a naming word.'),
          g('Kata nama dahulu, kemudian kata adjektif: topi kuning.', 'The naming word first, then the describing word.'),
          g('Kata adjektif tidak menamakan benda. Ia menerangkan benda itu.', 'A describing word does not name a thing. It describes it.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah kata adjektif? Berikan satu contoh.', 'In your own words: what is a describing word? Give one example.'),
          ref: g('Kata adjektif menerangkan kata nama. Ia datang selepas kata nama, contohnya bola besar.', 'A describing word tells more about a naming word. It comes after it, for example bola besar.') },
      },
      {
        id: 'warna', title: 'Warna dan saiz', mins: 5,
        goal: g('Gunakan kata adjektif untuk warna, saiz dan bentuk.', 'Use describing words for colour, size and shape.'),
        screens: [
          { type: 'choice', fig: pic('bsf-taman', 'Lukisan Siti: sebatang pokok dengan daun hijau, matahari kuning dan bunga merah.'),
            text: g('Siti melukis gambar ini.', 'Siti drew this picture.'),
            ask: g('Apakah warna daun pokok itu?', 'What colour are the leaves on the tree?'),
            options: ['hijau', 'kuning', 'merah'], answer: 0, cols: true,
            wrong: { 1: g('Kuning ialah warna matahari dalam gambar ini. Lihat daun pokok.', 'Kuning (yellow) is the colour of the sun in this picture. Look at the leaves.'),
              2: g('Merah ialah warna bunga dalam gambar ini. Lihat daun pokok.', 'Merah (red) is the colour of the flowers in this picture. Look at the leaves.') },
            hint: g('Lihat bahagian atas pokok itu.', 'Look at the top of the tree.'),
            why: g('Daun pokok itu hijau. Hijau ialah kata adjektif warna.', 'The leaves are green. Hijau (green) is a colour word.') },
          { type: 'say', title: 'Warna', fig: pic('bsf-warna', 'Enam warna: merah, biru, kuning, hijau, hitam dan putih.'),
            text: [g('Merah, biru, kuning, hijau, hitam dan putih ialah kata adjektif warna.', 'Red, blue, yellow, green, black and white are colour words.'),
              g('Warna datang selepas kata nama: daun hijau.', 'The colour comes after the naming word: green leaves.')] },
          { type: 'widget', ask: g('Lihat beg ini. Pilih warnanya.', 'Look at this bag. Choose its colour.'),
            widget: { type: 'bsf-lukis', thing: 'beg', target: { warna: 'hijau' } },
            why: g('“Beg hijau.” Hijau datang selepas beg.', 'Hijau (green) comes after beg (bag).') },
          { type: 'choice', fig: pic('bsf-bulat', 'Sebiji bola, sebuah jam dan sebiji pinggan. Semuanya bulat.'),
            text: g('Ini bola, jam dan pinggan.', 'This is a ball, a clock and a plate.'),
            ask: g('Apakah bentuk benda ini?', 'What shape are these things?'),
            options: ['bulat', 'besar', 'merah'], answer: 0, cols: true,
            wrong: { 1: g('Besar memberitahu saiz. Soalannya tentang bentuk.', 'Besar tells the size. The question is about shape.'),
              2: g('Merah memberitahu warna. Soalannya tentang bentuk.', 'Merah tells the colour. The question is about shape.') },
            hint: g('Lukis bentuk itu dengan jari kamu di udara.', 'Draw the shape in the air with your finger.'),
            why: g('Bola, jam dan pinggan semuanya bulat. Bulat ialah kata adjektif bentuk.', 'A ball, a clock and a plate are all round. Bulat is a shape word.') },
          { type: 'say', title: 'Saiz dan bentuk', fig: grid([['besar', 'gajah besar'], ['kecil', 'semut kecil'], ['panjang', 'ular panjang'], ['pendek', 'pensel pendek'], ['bulat', 'bola bulat']]),
            text: g('Besar, kecil, panjang dan pendek memberitahu saiz. Bulat memberitahu bentuk.', 'Big, small, long and short tell size. Round tells shape.') },
          { type: 'widget', ask: g('Lihat bola ini. Pilih warna dan saiznya.', 'Look at this ball. Choose its colour and size.'),
            widget: { type: 'bsf-lukis', thing: 'bola', target: { warna: 'biru', saiz: 'besar' } },
            why: g('“Bola biru yang besar.” Kata nama dahulu, kemudian kata adjektif.', 'A big blue ball. The naming word first, then the describing words.') },
          { type: 'sort', ask: g('Warna, atau saiz dan bentuk?', 'Colour, or size and shape?'), bins: ['Warna', 'Saiz, bentuk'],
            items: [['merah', 0], ['besar', 1], ['hijau', 0], ['bulat', 1], ['putih', 0], ['panjang', 1]],
            hint: g('Adakah perkataan itu memberitahu warna? Jika tidak, ia memberitahu saiz atau bentuk.', 'Does the word tell a colour? If not, it tells size or shape.'),
            why: g('Merah, hijau dan putih ialah warna. Besar, bulat dan panjang memberitahu saiz dan bentuk.', 'Red, green and white are colours. Big, round and long tell size and shape.') },
          { type: 'choice', fig: pic('bsf-baju', 'Ali memakai baju biru.'),
            text: g('Mira menulis tentang Ali.', 'Mira wrote about Ali.'),
            ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
            options: ['Ali memakai baju biru.', 'Ali memakai baju blue.', 'Ali memakai biru baju.'], answer: 0,
            wrong: { 1: g('Blue ialah perkataan bahasa Inggeris. Apakah warna ini dalam bahasa Melayu?', 'Blue is an English word. What is this colour in Malay?'),
              2: g('Lihat susunan perkataan baju dan biru. Yang manakah datang dahulu?', 'Look at the order of baju and biru. Which comes first?') },
            hint: g('Semak dua perkara: perkataan Melayu, dan susunannya.', 'Check two things: Malay words, and their order.'),
            why: g('“Ali memakai baju biru.” Biru ialah perkataan Melayu, dan ia datang selepas baju.', 'Biru is the Malay word, and it comes after baju (shirt).') },
          { type: 'write', fig: pic('bsf-belon', 'Siti memegang sebiji belon merah.'),
            ask: g('Tulis satu ayat tentang belon Siti. Beritahu warnanya.', 'Write one sentence about Siti’s balloon. Tell its colour.'),
            need: ['belon', 'merah'], needMsg: g('Gunakan perkataan belon, dan tulis warnanya dalam bahasa Melayu.', 'Use the word belon, and write its colour in Malay.'),
            min: 3, short: g('Tulis siapa, buat apa, dan warna belon itu.', 'Write who, doing what, and the colour of the balloon.'), endMsg: END,
            example: 'Siti memegang belon merah.',
            hint: g('Siapa memegang belon? Apakah warnanya? Ingat: kata nama dahulu.', 'Who is holding the balloon? What colour is it? Remember: the naming word comes first.'),
            why: g('Merah datang selepas belon: belon merah.', 'Merah comes after belon: belon merah.') },
        ],
        takeaways: [
          g('Kata adjektif warna: merah, biru, kuning, hijau, hitam, putih.', 'Colour words.'),
          g('Kata adjektif saiz dan bentuk: besar, kecil, panjang, pendek, bulat.', 'Size and shape words.'),
          g('Gunakan perkataan Melayu, selepas kata nama: baju biru.', 'Use the Malay word, after the naming word.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita memberitahu warna dan saiz sesuatu benda?', 'In your own words: how do we tell the colour and size of a thing?'),
          ref: g('Kita menggunakan kata adjektif selepas kata nama, contohnya bola biru dan beg besar.', 'We use describing words after the naming word, for example a blue ball and a big bag.') },
      },
      {
        id: 'rasa', title: 'Rasa dan perasaan', mins: 5,
        goal: g('Pilih kata adjektif yang sesuai untuk rasa dan perasaan.', 'Choose the right describing word for taste and feeling.'),
        screens: [
          { type: 'choice', fig: pic('bsf-cili', 'Ali makan sebiji cili merah. Mulutnya terbuka dan dia berpeluh.'),
            text: g('Ali makan cili. Mulutnya terasa panas.', 'Ali eats a chilli. His mouth feels hot.'),
            ask: g('Bagaimanakah rasa cili?', 'How does a chilli taste?'),
            options: ['pedas', 'manis', 'masin'], answer: 0, cols: true,
            wrong: { 1: g('Manis ialah rasa gula. Adakah cili seperti gula?', 'Manis (sweet) is the taste of sugar. Is a chilli like sugar?'),
              2: g('Masin ialah rasa garam. Lihat muka Ali. Adakah cili seperti garam?', 'Masin (salty) is the taste of salt. Look at Ali’s face. Is a chilli like salt?') },
            hint: g('Lihat muka Ali. Mulutnya terasa panas.', 'Look at Ali’s face. His mouth feels hot.'),
            why: g('Cili pedas. Pedas ialah kata adjektif rasa.', 'Chillies are spicy. Pedas is a taste word.') },
          { type: 'say', title: 'Rasa', fig: grid([['manis', 'gula, kek'], ['masin', 'garam, kicap'], ['masam', 'limau nipis'], ['pahit', 'ubat'], ['pedas', 'cili, sambal']]),
            text: g(`Kata adjektif juga memberitahu ${term('rasa')} makanan.`, 'Describing words also tell how food tastes.') },
          { type: 'sort', ask: g('Manis atau masin?', 'Sweet or salty?'), bins: ['Manis', 'Masin'],
            items: [['gula', 0], ['garam', 1], ['aiskrim', 0], ['kicap', 1], ['kek', 0], ['air laut', 1]],
            hint: g('Bayangkan rasa setiap satu di dalam mulut kamu.', 'Imagine the taste of each one in your mouth.'),
            why: g('Gula, aiskrim dan kek manis. Garam, kicap dan air laut masin.', 'Sugar, ice cream and cake are sweet. Salt, soy sauce and sea water are salty.') },
          { type: 'fill', fig: pic('bsf-teh', 'Secawan teh di atas meja. Di sebelahnya ada balang gula dan sebatang sudu.'),
            text: g('Emak memasukkan dua sudu gula ke dalam teh Ali.', 'Mum puts two spoons of sugar into Ali’s tea.'),
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: `Ali minum teh ${nw('{0}.')}`, bank: ['manis', 'masin', 'masam'], answers: ['manis'],
            wrong: { masin: g('Masin ialah rasa garam. Apakah yang emak masukkan ke dalam teh?', 'Masin is the taste of salt. What did Mum put into the tea?'),
              masam: g('Masam ialah rasa limau nipis. Apakah rasa gula?', 'Masam (sour) is the taste of lime. How does sugar taste?') },
            hint: g('Apakah yang emak masukkan ke dalam teh?', 'What did Mum put into the tea?'),
            why: g('“Ali minum teh manis.” Gula membuat teh itu manis.', 'Sugar makes the tea sweet.') },
          { type: 'choice', fig: pic('bsf-amin', 'Belon hijau Amin terbang ke langit. Amin menangis. Ada air mata di mukanya.'),
            text: g('Belon Amin terbang ke langit.', 'Amin’s balloon flies away into the sky.'),
            ask: g('Bagaimanakah perasaan Amin?', 'How does Amin feel?'),
            options: ['sedih', 'gembira', 'marah'], answer: 0, cols: true,
            wrong: { 1: g('Lihat mulut Amin, dan air matanya.', 'Look at Amin’s mouth, and his tears.'),
              2: g('Adakah sesiapa membuat Amin marah? Belonnya terbang, dan ada air mata.', 'Did anyone make Amin angry? His balloon flew away, and there are tears.') },
            hint: g('Lihat muka Amin. Ada air mata.', 'Look at Amin’s face. There are tears.'),
            why: g('Amin sedih kerana belonnya terbang. Sedih ialah kata adjektif perasaan.', 'Amin is sad because his balloon flew away. Sedih is a feeling word.') },
          { type: 'say', title: 'Perasaan', fig: pic('bsf-muka', 'Empat muka: gembira, sedih, marah dan takut.'),
            text: g(`Gembira, sedih, marah dan takut ialah kata adjektif ${term('perasaan')}.`, 'Happy, sad, angry and scared are feeling words.') },
          { type: 'fill', fig: pic('bsf-hujan', 'Hujan turun di luar tingkap. Ali berdiri di dalam rumah dengan bolanya. Mukanya sedih.'),
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: `Hujan turun. Ali tidak dapat bermain bola. Ali berasa ${nw('{0}.')}`, bank: ['sedih', 'gembira', 'manis'], answers: ['sedih'],
            wrong: { gembira: g('Bolehkah Ali bermain bola? Lihat muka Ali.', 'Can Ali play football? Look at Ali’s face.'),
              manis: g('Manis ialah rasa makanan. Kita mencari perasaan.', 'Manis is a taste of food. We are looking for a feeling.') },
            hint: g('Ali mahu bermain, tetapi hujan turun. Lihat mukanya.', 'Ali wants to play, but it is raining. Look at his face.'),
            why: g('“Ali berasa sedih.” Dia tidak dapat bermain bola.', 'Ali feels sad. He cannot play football.') },
          { type: 'sort', ask: g('Rasa atau perasaan?', 'Taste or feeling?'), bins: ['Rasa', 'Perasaan'],
            items: [['masin', 0], ['takut', 1], ['pahit', 0], ['marah', 1], ['pedas', 0], ['gembira', 1]],
            hint: g('Rasa untuk makanan. Perasaan untuk orang.', 'Taste is for food. Feeling is for people.'),
            why: g('Masin, pahit dan pedas ialah rasa. Takut, marah dan gembira ialah perasaan.', 'Salty, bitter and spicy are tastes. Scared, angry and happy are feelings.') },
          { type: 'write', text: g('Sekarang tulis tentang makanan yang kamu suka.', 'Now write about a food you like.'),
            ask: g('Lengkapkan ayat. Gunakan satu kata adjektif rasa.', 'Finish the sentence. Use one taste word.'),
            starter: 'Saya suka makan', need: [RASA_W], needMsg: g('Tambahkan satu kata adjektif yang memberitahu rasa makanan itu.', 'Add one describing word that tells how the food tastes.'),
            min: 2, short: g('Tulis nama makanan dan rasanya.', 'Write the name of the food and its taste.'), endMsg: END,
            example: 'Saya suka makan aiskrim manis.',
            hint: g('Apakah makanan kegemaran kamu? Bagaimanakah rasanya?', 'What is your favourite food? How does it taste?'),
            why: g('Ayat kamu memberitahu rasa makanan itu.', 'Your sentence tells how the food tastes.') },
        ],
        takeaways: [
          g('Kata adjektif rasa: manis, masin, masam, pahit, pedas.', 'Taste words.'),
          g('Pilih rasa yang sesuai: gula manis, garam masin.', 'Choose the taste that fits.'),
          g('Kata adjektif perasaan: gembira, sedih, marah, takut.', 'Feeling words.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah beza kata adjektif rasa dan kata adjektif perasaan?', 'In your own words: how is a taste word different from a feeling word?'),
          ref: g('Kata adjektif rasa memberitahu rasa makanan, contohnya gula manis. Kata adjektif perasaan memberitahu perasaan orang, contohnya Ali berasa sedih.', 'A taste word tells how food tastes. A feeling word tells how a person feels.') },
      },
      {
        id: 'ayat', title: 'Kata adjektif dalam ayat', mins: 5,
        goal: g('Tulis ayat dengan kata adjektif, dan gunakan sangat.', 'Write sentences with describing words, and use sangat.'),
        screens: [
          { type: 'choice', fig: pic('bsf-adik', 'Adik memegang sebiji belon biru. Adik tersenyum lebar.'),
            text: g('Emak memberi Adik sebiji belon.', 'Mum gives Adik a balloon.'),
            ask: g('Ayat manakah yang sesuai dengan gambar?', 'Which sentence fits the picture?'),
            options: ['Adik gembira.', 'Adik sedih.', 'Adik belon.'], answer: 0,
            wrong: { 1: g('Lihat muka Adik. Adakah Adik menangis?', 'Look at Adik’s face. Is Adik crying?'),
              2: g('Belon ialah kata nama. Ia tidak memberitahu bagaimana Adik.', 'Belon is a naming word. It does not tell how Adik is.') },
            hint: g('Lihat muka Adik. Bagaimanakah perasaannya?', 'Look at Adik’s face. How does Adik feel?'),
            why: g('“Adik gembira.” Gembira ialah kata adjektif. Ia memberitahu bagaimana Adik.', 'Gembira (happy) is a describing word. It tells how Adik is.') },
          { type: 'say', title: 'Siapa dan bagaimana', fig: parts([['Siapa?', 'Adik'], ['Bagaimana?', 'gembira.', true]]),
            text: [g('Ayat boleh memberitahu siapa dan bagaimana: Adik gembira.', 'A sentence can tell who and how they are.'),
              g('Kata adjektif datang selepas siapa atau apa: Bola itu merah.', 'The describing word comes after who or what: The ball is red.')] },
          { type: 'widget', fig: pic('bsf-kucing', 'Seekor kucing yang gemuk duduk di atas tikar.'),
            ask: g('Lihat gambar. Bina ayat.', 'Look at the picture. Build a sentence.'),
            widget: { type: 'build', words: ['Kucing', 'itu', 'gemuk', '.'],
              hint: g('Apa dahulu, kemudian bagaimana.', 'What first, then how it is.') },
            why: g('“Kucing itu gemuk.” Gemuk datang selepas kucing itu.', 'Gemuk (fat) comes after kucing itu (the cat).') },
          { type: 'widget', ask: g('Tekan dua kata adjektif.', 'Tap the two describing words.'),
            widget: { type: 'bsf-tekan', text: 'Bola itu besar dan bulat.', answers: [2, 4],
              notes: { Bola: g('Bola ialah kata nama. Cari perkataan yang menerangkan bola.', 'Bola is a naming word. Find the words that describe the ball.'),
                itu: g('Itu menunjuk kepada bola. Ia bukan kata adjektif.', 'Itu points to the ball. It is not a describing word.'),
                dan: g('Dan ialah kata hubung. Ia menyambung dua perkataan.', 'Dan is a joining word. It joins two words.') } },
            hint: g('Cari dua perkataan yang memberitahu lebih banyak tentang bola.', 'Find two words that tell more about the ball.'),
            why: g('Besar memberitahu saiz. Bulat memberitahu bentuk.', 'Besar tells the size. Bulat tells the shape.') },
          { type: 'choice', fig: BEG2_P,
            text: g('Lihat beg Ali dan beg Siti.', 'Look at Ali’s bag and Siti’s bag.'),
            ask: g('Beg siapakah yang sangat besar?', 'Whose bag is very big?'),
            options: ['Beg Siti', 'Beg Ali'], answer: 0, cols: true,
            wrong: { 1: g('Beg Ali besar. Bandingkan dengan beg Siti.', 'Ali’s bag is big. Compare it with Siti’s bag.') },
            hint: g('Bandingkan setiap beg dengan budak di sebelahnya.', 'Compare each bag with the child next to it.'),
            why: g('Beg Ali besar. Beg Siti sangat besar. Sangat memberitahu lebih lagi.', 'Ali’s bag is big. Siti’s bag is very big. Sangat tells even more.') },
          { type: 'say', title: 'Sangat', fig: line(`Beg Siti ${hl('sangat')} besar.`),
            text: g(`${term('Sangat')} datang sebelum kata adjektif. Ia memberitahu lebih lagi: sangat besar, sangat pedas.`, 'Sangat (very) comes before the describing word. It tells even more.') },
          { type: 'fill', fig: GAJAH_P, text: g('Ini gajah di zoo.', 'This is an elephant at the zoo.'),
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Gajah itu {0} besar.', bank: ['sangat', 'very', 'gajah'], answers: ['sangat'],
            wrong: { very: g('Very ialah perkataan bahasa Inggeris. Apakah perkataannya dalam bahasa Melayu?', 'Very is an English word. What is the word in Malay?'),
              gajah: g('Gajah ialah kata nama. Kita mahu perkataan yang memberitahu lebih lagi tentang besar.', 'Gajah is a naming word. We want a word that tells even more about besar.') },
            hint: g('Bandingkan gajah itu dengan Amin. Perkataan Melayu manakah yang memberitahu lebih lagi?', 'Compare the elephant with Amin. Which Malay word tells even more?'),
            why: g('“Gajah itu sangat besar.” Sangat datang sebelum besar.', 'Sangat comes before besar.') },
          { type: 'write', fig: pic('bsf-harijadi-w', 'Perkataan: gembira. Hari jadi Ali. Ali mengangkat tangan dan tersenyum. Ada kek di atas meja.'),
            ask: g('Perkataan: gembira. Tulis satu ayat tentang Ali. Gunakan sangat.', 'The word is gembira (happy). Write one sentence about Ali. Use sangat.'),
            need: ['Ali', 'sangat', 'gembira'], needMsg: g('Gunakan Ali, sangat dan gembira dalam ayat kamu.', 'Use Ali, sangat and gembira in your sentence.'),
            min: 3, short: g('Tulis siapa, dan bagaimana dia.', 'Write who it is, and how he is.'), endMsg: END,
            example: 'Ali sangat gembira pada hari jadinya.',
            hint: g('Siapa? Bagaimana? Sangat datang sebelum kata adjektif.', 'Who? How is he? Sangat comes before the describing word.'),
            why: g('Sangat datang sebelum gembira: sangat gembira.', 'Sangat comes before gembira.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            ask: g('Bagaimanakah perasaan kamu hari ini? Lengkapkan ayat.', 'How do you feel today? Finish the sentence.'),
            starter: 'Hari ini saya', need: [RASA_HATI], needMsg: g('Tambahkan satu kata adjektif perasaan, contohnya gembira atau sedih.', 'Add one feeling word, for example happy or sad.'),
            min: 1, short: g('Tulis perasaan kamu.', 'Write how you feel.'), endMsg: END,
            example: 'Hari ini saya sangat gembira.',
            hint: g('Kamu boleh menambah sangat sebelum kata adjektif.', 'You can add sangat before the describing word.'),
            why: g('Ayat kamu memberitahu bagaimana perasaan kamu.', 'Your sentence tells how you feel.') },
        ],
        takeaways: [
          g('Kata adjektif boleh datang selepas siapa atau apa: Adik gembira. Bola itu merah.', 'A describing word can come after who or what.'),
          g('Sangat datang sebelum kata adjektif: sangat besar.', 'Sangat comes before the describing word.'),
          g('Gunakan perkataan Melayu: sangat, bukan very.', 'Use the Malay word: sangat, not very.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: di manakah kita meletakkan sangat dalam ayat?', 'In your own words: where do we put sangat in a sentence?'),
          ref: g('Sangat datang sebelum kata adjektif, contohnya gajah itu sangat besar.', 'Sangat comes before the describing word, for example the elephant is very big.') },
      },
    ],
    keyIdeas: [
      { id: 'apa', text: g('<b>Kata adjektif</b> menerangkan kata nama: bola besar, kek manis.', 'A describing word tells more about a naming word.'),
        say: g('Apakah tugas kata adjektif?', 'What job does a describing word do?') },
      { id: 'susun', text: g('<b>Kata nama dahulu</b>, kemudian kata adjektif: kucing hitam, bukan hitam kucing.', 'The naming word first, then the describing word.'),
        say: g('Kucing hitam atau hitam kucing? Mengapa?', 'Kucing hitam or hitam kucing? Why?'), fig: ORDER_FIG },
      { id: 'warna', text: g('Kata adjektif <b>warna, saiz dan bentuk</b>: merah, biru, besar, kecil, bulat.', 'Words for colour, size and shape.'),
        say: g('Terangkan sebiji bola dengan dua kata adjektif.', 'Describe a ball with two describing words.') },
      { id: 'rasa', text: g('Kata adjektif <b>rasa</b>: manis, masin, masam, pahit, pedas. Pilih rasa yang sesuai: gula manis.', 'Taste words. Choose the taste that fits.'),
        say: g('Apakah rasa gula, garam dan cili?', 'How do sugar, salt and chilli taste?') },
      { id: 'perasaan', text: g('Kata adjektif <b>perasaan</b>: gembira, sedih, marah, takut.', 'Feeling words.'),
        say: g('Namakan empat kata adjektif perasaan.', 'Name four feeling words.'), fig: pic('bsf-muka', 'Empat muka: gembira, sedih, marah dan takut.') },
      { id: 'ayat', text: g('Dalam ayat, kata adjektif boleh datang selepas siapa atau apa: <b>Adik gembira.</b> Bola itu merah.', 'In a sentence, the describing word can come after who or what.'),
        say: g('Bina satu ayat tentang Adik dengan kata adjektif.', 'Make a sentence about Adik with a describing word.') },
      { id: 'sangat', text: g('<b>Sangat</b> datang sebelum kata adjektif dan memberitahu lebih lagi: sangat besar.', 'Sangat comes before the describing word and tells even more.'),
        say: g('Di manakah kita meletakkan sangat?', 'Where do we put sangat?') },
    ],
    glossary: [
      { term: 'kata adjektif', def: g('Perkataan yang menerangkan kata nama: merah, besar, manis, gembira.', 'A describing word (adjective).') },
      { term: 'kata nama', def: g('Perkataan untuk orang, haiwan, benda atau tempat: Ali, kucing, bola, sekolah.', 'A naming word (noun).') },
      { term: 'warna', def: g('Merah, biru, kuning, hijau, hitam dan putih ialah warna.', 'Colour.') },
      { term: 'rasa', def: g('Bagaimana makanan terasa di dalam mulut: manis, masin, masam, pahit, pedas.', 'Taste.') },
      { term: 'perasaan', def: g('Apa yang kita rasa di dalam hati: gembira, sedih, marah, takut.', 'Feeling.') },
      { term: 'sangat', def: g('Perkataan sebelum kata adjektif yang memberitahu lebih lagi: sangat besar.', 'Very.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'apa', ask: g('Perkataan manakah ialah kata adjektif?', 'Which word is a describing word?'),
        options: ['merah', 'meja', 'makan'], answer: 0, cols: true,
        why: g('Merah menerangkan kata nama, contohnya meja merah. Meja ialah kata nama dan makan ialah kata kerja.', 'Merah describes a naming word. Meja (table) is a naming word and makan (eat) is a doing word.') },
      { type: 'choice', lesson: 'apa', ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
        options: ['Saya ada kasut hitam.', 'Saya ada hitam kasut.'], answer: 0,
        why: g('Kasut ialah kata nama, jadi kasut datang dahulu: kasut hitam.', 'Kasut (shoes) is the naming word, so it comes first.') },
      { type: 'widget', lesson: 'warna', ask: g('Lihat kereta ini. Pilih warna dan saiznya.', 'Look at this car. Choose its colour and size.'),
        widget: { type: 'bsf-lukis', thing: 'kereta', target: { warna: 'merah', saiz: 'besar' } },
        why: g('“Kereta merah yang besar.” Kata nama dahulu, kemudian kata adjektif.', 'A big red car. The naming word first, then the describing words.') },
      { type: 'choice', lesson: 'warna', ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
        options: ['Ali memakai topi hijau.', 'Ali memakai topi green.', 'Ali memakai hijau topi.'], answer: 0,
        why: g('Hijau ialah perkataan Melayu. Ia datang selepas topi.', 'Hijau is the Malay word. It comes after topi (hat).') },
      { type: 'choice', lesson: 'rasa', ask: g('Rasa manakah yang sesuai untuk gula?', 'Which taste fits sugar?'),
        options: ['manis', 'masin', 'pedas'], answer: 0, cols: true,
        why: g('Gula manis. Garam masin dan cili pedas.', 'Sugar is sweet. Salt is salty and chilli is spicy.') },
      { type: 'choice', lesson: 'rasa', text: g('Anak kucing Siti hilang. Siti menangis.', 'Siti’s kitten is lost. Siti is crying.'),
        ask: g('Bagaimanakah perasaan Siti?', 'How does Siti feel?'),
        options: ['sedih', 'gembira', 'pahit'], answer: 0, cols: true,
        why: g('Siti sedih kerana anak kucingnya hilang. Pahit ialah rasa, bukan perasaan.', 'Siti is sad because her kitten is lost. Pahit (bitter) is a taste, not a feeling.') },
      { type: 'widget', lesson: 'ayat', fig: GAJAH_P, ask: g('Bina ayat tentang gajah itu.', 'Build a sentence about the elephant.'),
        widget: { type: 'build', words: ['Gajah', 'itu', 'sangat', 'besar', '.'], alts: [['Gajah', 'itu', 'besar', 'sangat', '.']],
          hint: g('Apa dahulu. Sangat datang sebelum kata adjektif.', 'What first. Sangat comes before the describing word.') },
        why: g('“Gajah itu sangat besar.” Sangat datang sebelum besar.', 'Sangat comes before besar.') },
      { type: 'widget', lesson: 'ayat', ask: g('Tekan dua kata adjektif.', 'Tap the two describing words.'),
        widget: { type: 'bsf-tekan', text: 'Kasut itu hitam dan besar.', answers: [2, 4] },
        why: g('Hitam memberitahu warna. Besar memberitahu saiz.', 'Hitam tells the colour. Besar tells the size.') },
    ],
    explain: [
      { q: g('Ali menulis, “Saya ada merah bola.” Apakah kesalahannya? Mengapa?', 'Ali wrote, “Saya ada merah bola.” What is the mistake? Why?'),
        points: [g('Merah ialah kata adjektif. Bola ialah kata nama.', 'Merah is a describing word. Bola is a naming word.'),
          g('Dalam bahasa Melayu, kata nama datang dahulu.', 'In Malay, the naming word comes first.'),
          g('Ali patut menulis bola merah.', 'Ali should write bola merah.')],
        model: g('Ali patut menulis, “Saya ada bola merah.” Bola ialah kata nama dan merah ialah kata adjektif. Dalam bahasa Melayu, kata nama datang dahulu, kemudian kata adjektif.',
          'Ali should write, “Saya ada bola merah.” Bola is the naming word and merah is the describing word. In Malay the naming word comes first, then the describing word.') },
      { q: g('Mira menulis, “Gula itu masin.” Betulkah ayat ini? Mengapa?', 'Mira wrote, “Gula itu masin.” Is this right? Why?'),
        points: [g('Ayat ini tidak betul.', 'The sentence is not right.'),
          g('Gula rasanya manis, bukan masin.', 'Sugar tastes sweet, not salty.'),
          g('Masin ialah rasa garam. Kata adjektif mesti sesuai dengan benda itu.', 'Masin is the taste of salt. The describing word must fit the thing.')],
        model: g('Ayat ini tidak betul. Gula rasanya manis, jadi Mira patut menulis, “Gula itu manis.” Masin ialah rasa garam.',
          'The sentence is not right. Sugar tastes sweet, so Mira should write, “Gula itu manis.” Masin is the taste of salt.') },
    ],
    simulate: [
      { title: 'Lukis dengan kata',
        intro: g('Pilih benda, warna dan saiz. Lihat gambar dan kata adjektif berubah.', 'Choose a thing, a colour and a size. Watch the picture and the describing words change.'),
        widget: { type: 'bsf-lukis', free: true, thing: 'bola' },
        prompts: [g('Buat bola merah yang besar.', 'Make a big red ball.'),
          g('Tukar kepada kereta. Di manakah kata nama sekarang?', 'Change to a car. Where is the naming word now?'),
          g('Pilih hitam atau putih. Adakah kata adjektif masih datang selepas kata nama?', 'Choose black or white. Does the describing word still come after the naming word?')] },
      { title: 'Rasa dan perasaan',
        intro: g('Pilih kata adjektif yang sesuai.', 'Choose the describing word that fits.'),
        screens: [
          { type: 'choice', ask: g('Bagaimanakah rasa ubat?', 'How does medicine taste?'),
            options: ['pahit', 'manis', 'pedas'], answer: 0, cols: true,
            wrong: { 1: g('Manis ialah rasa gula. Adakah ubat seperti gula?', 'Manis is the taste of sugar. Is medicine like sugar?'),
              2: g('Pedas ialah rasa cili. Adakah ubat seperti cili?', 'Pedas is the taste of chilli. Is medicine like chilli?') },
            hint: g('Ingat ubat yang kamu minum semasa demam.', 'Think of the medicine you take when you have a fever.'),
            why: g('Ubat selalunya pahit.', 'Medicine is usually bitter.') },
          { type: 'fill', ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: `Emak memasak sambal ${nw('{0}.')}`, bank: ['pedas', 'manis', 'biru'], answers: ['pedas'],
            wrong: { manis: g('Sambal dibuat dengan cili. Apakah rasa cili?', 'Sambal is made with chillies. How do chillies taste?'),
              biru: g('Biru ialah warna. Kita mencari rasa.', 'Biru is a colour. We are looking for a taste.') },
            hint: g('Sambal dibuat dengan cili.', 'Sambal is made with chillies.'),
            why: g('“Emak memasak sambal pedas.” Sambal dibuat dengan cili.', 'Sambal is made with chillies.') },
          { type: 'choice', ask: g('Bagaimanakah rasa limau nipis?', 'How does a lime taste?'),
            options: ['masam', 'manis', 'masin'], answer: 0, cols: true,
            wrong: { 1: g('Manis ialah rasa gula. Adakah limau nipis seperti gula?', 'Manis is the taste of sugar. Is a lime like sugar?'),
              2: g('Masin ialah rasa garam. Adakah limau nipis seperti garam?', 'Masin is the taste of salt. Is a lime like salt?') },
            hint: g('Ingat muka kamu apabila kamu merasa limau nipis.', 'Think of your face when you taste a lime.'),
            why: g('Limau nipis masam.', 'Limes are sour.') },
          { type: 'choice', fig: pic('bsf-guruh', 'Kilat memancar di langit. Mata Siti terbuka luas dan badannya menggigil.'),
            text: g('Kilat memancar dan guruh berbunyi.', 'Lightning flashes and thunder rumbles.'),
            ask: g('Bagaimanakah perasaan Siti?', 'How does Siti feel?'),
            options: ['takut', 'gembira', 'manis'], answer: 0, cols: true,
            wrong: { 1: g('Lihat mata dan mulut Siti.', 'Look at Siti’s eyes and mouth.'),
              2: g('Manis ialah rasa makanan. Kita mencari perasaan.', 'Manis is a taste of food. We are looking for a feeling.') },
            hint: g('Lihat mata Siti. Lihat juga garis di sebelah kepalanya.', 'Look at Siti’s eyes. Look at the lines beside her head too.'),
            why: g('Siti takut kerana ada kilat dan guruh.', 'Siti is scared of the lightning and thunder.') },
          { type: 'fill', fig: pic('bsf-marah', 'Abang memegang bola Adik tinggi di udara. Muka Adik marah.'),
            text: g('Abang mengambil bola Adik tanpa bertanya.', 'Abang took Adik’s ball without asking.'),
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: `Adik berasa ${nw('{0}.')}`, bank: ['marah', 'masin', 'bulat'], answers: ['marah'],
            wrong: { masin: g('Masin ialah rasa. Kita mencari perasaan.', 'Masin is a taste. We are looking for a feeling.'),
              bulat: g('Bulat ialah bentuk. Kita mencari perasaan.', 'Bulat is a shape. We are looking for a feeling.') },
            hint: g('Lihat kening Adik.', 'Look at Adik’s eyebrows.'),
            why: g('“Adik berasa marah.” Abang mengambil bolanya tanpa bertanya.', 'Adik feels angry. Abang took the ball without asking.') },
        ] },
      { title: 'Cari kata adjektif',
        intro: g('Tekan setiap kata adjektif dalam ayat.', 'Tap every describing word in the sentence.'),
        screens: [
          { type: 'widget', ask: g('Tekan kata adjektif.', 'Tap the describing word.'),
            widget: { type: 'bsf-tekan', text: 'Siti memakai baju putih.', answers: [3] },
            why: g('Putih menerangkan baju.', 'Putih (white) describes the shirt.') },
          { type: 'widget', ask: g('Tekan kata adjektif.', 'Tap the describing word.'),
            widget: { type: 'bsf-tekan', text: 'Kopi ayah sangat pahit.', answers: [3],
              notes: { sangat: g('Sangat memberitahu lebih lagi, tetapi ia bukan kata adjektif. Lihat perkataan selepasnya.', 'Sangat tells even more, but it is not a describing word. Look at the word after it.') } },
            why: g('Pahit menerangkan kopi. Sangat datang sebelum pahit.', 'Pahit (bitter) describes the coffee. Sangat comes before it.') },
          { type: 'widget', ask: g('Tekan kata adjektif.', 'Tap the describing word.'),
            widget: { type: 'bsf-tekan', text: 'Kucing kecil itu tidur.', answers: [1],
              notes: { tidur: g('Tidur ialah kata kerja. Ia memberitahu apa yang kucing itu buat.', 'Tidur (sleeps) is a doing word. It tells what the cat does.') } },
            why: g('Kecil menerangkan kucing.', 'Kecil (small) describes the cat.') },
          { type: 'widget', ask: g('Tekan dua kata adjektif.', 'Tap the two describing words.'),
            widget: { type: 'bsf-tekan', text: 'Ali gembira kerana dia ada basikal baru.', answers: [1, 6],
              notes: { kerana: g('Kerana ialah kata hubung. Ia memberitahu sebab.', 'Kerana is a joining word. It gives the reason.') } },
            why: g('Gembira memberitahu perasaan Ali. Baru menerangkan basikal.', 'Gembira tells how Ali feels. Baru (new) describes the bicycle.') },
          { type: 'widget', ask: g('Tekan kata adjektif.', 'Tap the describing word.'),
            widget: { type: 'bsf-tekan', text: 'Emak memasak sup panas.', answers: [3],
              notes: { memasak: g('Memasak ialah kata kerja. Ia memberitahu apa yang emak buat.', 'Memasak (cooks) is a doing word. It tells what Mum does.') } },
            why: g('Panas menerangkan sup.', 'Panas (hot) describes the soup.') },
        ] },
    ],
  });
})();
