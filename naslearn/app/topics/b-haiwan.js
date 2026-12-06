/* NasLearn · Malay · Haiwan (Primary 2 kosa kata)
   Animals: their names in Malay, where they live, how they move and what they
   eat, then a short sentence about an animal and a question about it.
   Names: kucing, anjing, ayam, itik, burung, ikan, lembu, kambing, kuda, gajah,
   harimau, monyet, arnab, with katak and semut. Homes: rumah, kandang (farm
   animals), sangkar (a bird at home), sarang (a bird in a tree), kolam, laut,
   hutan. Moving: berjalan, berlari, terbang, berenang, melompat, merayap.
   Food: rumput, ikan, biji, buah, daun, daging (and sayur for arnab).
   Links back to b-bilangan (seekor, tiga ekor) and b-sifat (the kata adjektif
   comes after the noun: seekor kucing hitam) without reteaching them, and to
   b-tanya (Apakah asks about a thing; Di manakah asks about a place).
   Real mistakes worked on: an English animal name in a Malay sentence, sebuah
   or sebiji for an animal, terbang for a fish, the kata adjektif before the
   noun, kandang for a bird at home (sangkar), an answer that tells food when
   the question asks for a place.
   Left out: penyu and reduplicated names (kura-kura, rama-rama), reban for
   hens, ular and menjalar. Lebah and nyamuk appear only as sort items.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bhw):
     bhw-pic   a row of drawn animals or things by Malay name, with optional
               words under them. Fish and swimming ducks get water behind them.
     bhw-peta  a map with four homes: kandang, hutan, kolam and laut. Tap an
               animal, then tap its home; the animal is drawn there and the
               line says the sentence (Lembu tinggal di kandang.). A lesson
               marks it on Check; free in Play, each move is answered at once.
               static: true shows every animal at home (Remember).
   Topic scenes (bhw-*): a farm with name tags, a zoo, a garden, a pond beside
   a barn, a bird in a cage at home, a bird flying and a fish swimming, a
   rabbit hopping, a cow eating grass, a monkey and a hen eating, a duck on
   land and in a pond, a black cat on a chair, a tiger in the forest, a goat
   eating grass by its barn, a blue bird in the sky, a frog jumping. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const k = (t) => `<span class="bhw-k">${t}</span>`;
  const qa = (rows) => box(`<div class="bhw-qa">${rows.map(([q, a]) => `<div><b>${q}</b><span class="a">${a}</span></div>`).join('')}</div>`);

  S.css('b-haiwan', `
.pic-svg .bhw-cok{fill:color-mix(in srgb,var(--kin) 55%,var(--ink2));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-kulit{fill:color-mix(in srgb,var(--kin) 30%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-kin{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-shu{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-pink{fill:color-mix(in srgb,var(--shu) 35%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-hijau{fill:var(--ok);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-hitam{fill:light-dark(var(--ink),var(--bg));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-putih{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bhw-eye{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:1.2}
.pic-svg .bhw-air{fill:color-mix(in srgb,var(--malay) 34%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .bhw-air0{fill:color-mix(in srgb,var(--malay) 30%,var(--paper))}
.pic-svg .bhw-padang{fill:color-mix(in srgb,var(--ok) 16%,var(--paper))}
.pic-svg .bhw-rimba{fill:color-mix(in srgb,var(--ok) 30%,var(--paper))}
.pic-svg .bhw-pasir{fill:color-mix(in srgb,var(--kin) 26%,var(--paper))}
.pic-svg .bhw-ombak{fill:none;stroke:light-dark(var(--paper),var(--bg));stroke-width:2.2;stroke-linecap:round;opacity:.85}
.pic-svg .bhw-ranting{fill:none;stroke:light-dark(var(--paper),var(--bg));stroke-width:1.6;stroke-linecap:round;opacity:.75}
.pic-svg .bhw-belang{fill:none;stroke:light-dark(var(--ink),var(--bg));stroke-width:3.2;stroke-linecap:round}
.pic-svg .bhw-ekor{fill:none;stroke:color-mix(in srgb,var(--kin) 55%,var(--ink2));stroke-width:5;stroke-linecap:round}
.pic-svg .bhw-kaki{fill:none;stroke:var(--kin);stroke-width:3;stroke-linecap:round}
.pic-svg .bhw-buluh{fill:none;stroke:var(--ok);stroke-width:3.2;stroke-linecap:round}
.pic-svg .bhw-pagar{fill:none;stroke:color-mix(in srgb,var(--kin) 55%,var(--ink2));stroke-width:3.4;stroke-linecap:round}
.pic-svg .bhw-gerak{fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:5 6}
.pic-svg .bhw-x{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-dasharray:6 4;vector-effect:non-scaling-stroke}
.pic-svg .bhw-t{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bhw-tag{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .bhw-word{font:700 17px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .bhw-lab{font:700 13.5px var(--text);fill:var(--ink);text-anchor:middle}
.bhw-peta{display:grid;gap:12px;width:100%}
.bhw-stage{position:relative;width:100%;max-width:460px;margin:0 auto}
.bhw-stage .pic-svg{max-width:none;width:100%;display:block}
.bhw-hit{appearance:none;position:absolute;margin:0;padding:0;border:2px dashed color-mix(in srgb,var(--subj) 26%,transparent);border-radius:12px;background:transparent;cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s}
.bhw-hit.on{border-color:color-mix(in srgb,var(--subj) 58%,transparent)}
.bhw-hit:hover:not(:disabled){background:color-mix(in srgb,var(--subj) 8%,transparent)}
.bhw-hit:disabled{cursor:default;border-color:transparent}
.bhw-pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.bhw-chip{appearance:none;display:inline-flex;align-items:center;gap:6px;font:400 19px/1.1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:52px;padding:4px 16px 4px 8px;cursor:pointer;touch-action:manipulation}
.bhw-chip .pic-svg{width:auto;height:34px;max-width:50px;margin:0;flex:none}
.bhw-chip.placed{border-style:dashed;background:var(--bg2)}
.bhw-chip[aria-pressed=true]{border-style:solid;border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.bhw-chip.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.bhw-chip.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bhw-chip:disabled{cursor:default}
.bhw-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.bhw-k{color:var(--subj);font-weight:700}
.bhw-acts{display:flex;justify-content:center}
.bhw-qa{display:grid;gap:10px;width:100%}
.bhw-qa>div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bhw-qa b{display:block;font:700 21px/1.35 var(--text);color:var(--ink)}
.bhw-qa .a{display:block;font:400 20px/1.35 var(--text);color:var(--ink2)}
.bhw-acts[hidden]{display:none}
.bhw-opt{display:block;width:100%;max-width:120px;height:74px;margin:0 auto}
.q-opts:has(.bhw-opt){grid-template-columns:repeat(3,minmax(0,1fr))}
.q-opt:has(.bhw-opt){flex-direction:column;justify-content:center;padding:10px 4px 12px;gap:6px}
`);

  /* ---------- drawings ----------
     Each animal or thing is drawn with its bottom centre at 0,0, facing right, using the
     shared scene classes and the bhw colour classes above (both themes). w and h are its
     size; max caps how far bhw-pic enlarges it; ms is its scale on the map. */
  const eye = (x, y, r) => { const q = r || 3.2; return `<circle class="bhw-eye" cx="${x}" cy="${y}" r="${q}"/><circle class="dot" cx="${x + 0.3}" cy="${y}" r="${(q * 0.52).toFixed(2)}"/>`; };
  const put = (svg, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})${extra ? ' ' + extra : ''}">${svg}</g>`;
  const cat = (c) => `<g transform="translate(-181 -150)"><path class="ink" d="M202 140c20 0 26-14 18-26"/><path class="${c}" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><path class="${c}" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="${c}" cx="172" cy="86" r="22"/>${eye(164, 85, 3.6)}${eye(180, 85, 3.6)}<path class="bhw-pink" d="M168.5 92h7l-3.5 3.5z"/><path class="ink" d="M172 96q-3 4-6 2M172 96q3 4 6 2"/></g>`;
  const LEMBU_BODY = '<path class="ink" d="M-40 -56q-10 8-8 28"/>'
    + '<path class="bhw-putih" d="M-34 -32h9v32h-9zM-21 -32h9v32h-9zM12 -32h9v32h-9zM25 -32h9v32h-9z"/>'
    + '<rect class="bhw-putih" x="-42" y="-62" width="80" height="36" rx="15"/>'
    + '<path class="bhw-hitam" d="M-22 -61h20q0 14-10 17q-10 2-10-17z"/><path class="bhw-hitam" d="M8 -48q8-6 16 0q2 10-6 13q-10 1-10-13z"/>';
  const LEMBU_HEAD = '<path class="bhw-putih" d="M34 -60l-14-4 10 10z"/><path class="bhw-kin" d="M38 -70l-5-10 10 6zM52 -70l5-10-1 12z"/>'
    + '<path class="bhw-putih" d="M32 -66q12-8 24 0l2 18q0 6-8 6h-12q-8 0-8-8z"/><ellipse class="bhw-pink" cx="45" cy="-45" rx="12" ry="7"/>'
    + eye(40, -58, 2.8) + eye(50, -58, 2.8) + '<circle class="dot" cx="41" cy="-45" r="1.5"/><circle class="dot" cx="49" cy="-45" r="1.5"/>';
  const KAMBING_BODY = '<path class="fill" d="M-32 -46l-8-8 3 12z"/>'
    + '<path class="fill" d="M-26 -26h7v26h-7zM-15 -26h7v26h-7zM12 -26h7v26h-7zM22 -26h7v26h-7z"/>'
    + '<rect class="fill" x="-32" y="-50" width="62" height="28" rx="13"/>';
  const KAMBING_HEAD = '<path class="bhw-kulit" d="M30 -62q-2-14-16-16q8 6 9 18z"/>'
    + '<ellipse class="fill" cx="36" cy="-56" rx="12" ry="9" transform="rotate(25 36 -56)"/>'
    + '<path class="fill" d="M29 -60l-11 3 9 5z"/><path class="fill" d="M41 -48q3 8-1 13q-4-5-4-12z"/>' + eye(37, -59, 2.6);
  const AYAM_BODY = '<path class="ink" d="M-4 -14v14M6 -14v14M-9 0h8M1 0h9"/>'
    + '<path class="bhw-cok" d="M-14 -36q-16-12-12-30q10 10 20 20z"/>'
    + '<ellipse class="bhw-cok" cx="0" cy="-28" rx="22" ry="16"/><path class="ink" d="M-12 -30q10 10 22 0"/>';
  const AYAM_HEAD = '<path class="bhw-shu" d="M12 -56q-1-8 5-7q3-6 7-1q5-2 4 5z"/><circle class="bhw-cok" cx="19" cy="-48" r="10"/>'
    + '<path class="bhw-kin" d="M28 -51l9 3-9 3z"/><path class="bhw-shu" d="M25 -43q3 7-1 9q-4-3-2-9z"/>' + eye(21, -50, 2.6);
  const ITIK = (legs) => (legs ? '<path class="bhw-kaki" d="M-6 -13v11M4 -13v11"/><path class="bhw-kin" d="M-7 0h10l-4-4zM3 0h10l-4-4z"/>' : '')
    + '<path class="bhw-putih" d="M-22 -30l-14-10 4 16z"/><ellipse class="bhw-putih" cx="-2" cy="-26" rx="24" ry="14"/>'
    + '<circle class="bhw-putih" cx="18" cy="-46" r="11"/><path class="bhw-kin" d="M27 -48q8-2 13 1q-3 5-13 3z"/>'
    + eye(20, -49, 2.6) + '<path class="ink" d="M-16 -28q12 9 24-1"/>';
  const BURUNG = '<path class="dye" d="M-16 -28l-18-10 5 16z"/><ellipse class="dye" cx="0" cy="-25" rx="20" ry="15"/><circle class="dye" cx="16" cy="-42" r="11"/><path class="kin" d="M26 -46l11 4-11 4z"/>'
    + eye(19, -44, 2.8) + '<path class="ink" d="M-10 -27q10 9 20-1M-4 -10v10M6 -10v10M-9 0h7M1 0h8"/>';
  /** A flying bird, centred on its body. */
  const FLY = '<path class="dye" d="M-8 -3l-8 -22 18 14z"/><path class="dye" d="M-20 0l-12 -7 2 13z"/><ellipse class="dye" cx="0" cy="0" rx="20" ry="9"/><circle class="dye" cx="18" cy="-6" r="8"/><path class="kin" d="M25 -8l9 3-9 3z"/>'
    + eye(20, -8, 2.4) + '<path class="dye" d="M0 -2l6 -26 12 19z"/>';
  const MONYET = '<path class="bhw-ekor" d="M14 -8q24 4 24-22q0-14-12-12"/>'
    + '<ellipse class="bhw-cok" cx="0" cy="-28" rx="17" ry="21"/><ellipse class="bhw-kulit" cx="0" cy="-24" rx="9" ry="13"/>'
    + '<ellipse class="bhw-cok" cx="-12" cy="-5" rx="11" ry="5"/><ellipse class="bhw-cok" cx="12" cy="-5" rx="11" ry="5"/>'
    + '<path class="bhw-ekor" d="M-14 -40q-12 10-6 26M14 -40q12 10 6 26"/>'
    + '<circle class="bhw-kulit" cx="-17" cy="-64" r="7"/><circle class="bhw-kulit" cx="17" cy="-64" r="7"/><circle class="bhw-cok" cx="0" cy="-64" r="16"/>'
    + '<path class="bhw-kulit" d="M0 -71c-6-5-12-1-11 5c1 3-2 5-2 9c0 7 6 10 13 10s13-3 13-10c0-4-3-6-2-9c1-6-5-10-11-5z"/>'
    + eye(-5, -64, 2.6) + eye(5, -64, 2.6) + '<path class="ink" d="M-4 -54q4 3 8 0"/>';
  const PISANG = '<g transform="rotate(-18)"><path class="bhw-kin" d="M-26 -14q10 14 30 12q14-1 22-12q-12 6-24 5q-16-1-28-11z"/><path class="ink" d="M-26 -14l-6-4"/><circle class="dot" cx="26" cy="-14" r="1.8"/></g>';
  const tree = (x, base, h, r) => `<rect class="bhw-cok" x="${x - 5}" y="${base - h}" width="10" height="${h}"/><circle class="bhw-hijau" cx="${x}" cy="${base - h}" r="${r}"/>`;
  const A = {
    kucing: { w: 96, h: 98, svg: cat('fill') },
    kucingHitam: { w: 96, h: 98, svg: cat('bhw-hitam') },
    anjing: { w: 112, h: 72, svg: '<path class="ink" d="M-34 -44q-14-4-12-20"/><path class="bhw-kulit" d="M-30 -28h8v28h-8zM-17 -28h8v28h-8zM12 -28h8v28h-8zM25 -28h8v28h-8z"/>'
      + '<rect class="bhw-kulit" x="-36" y="-52" width="74" height="28" rx="13"/><circle class="bhw-kulit" cx="38" cy="-56" r="14"/><ellipse class="bhw-kulit" cx="52" cy="-50" rx="11" ry="7.5"/>'
      + '<path class="bhw-cok" d="M30 -68q-10 4-8 20q6 2 10-6z"/>' + eye(42, -60, 2.8) + '<circle class="dot" cx="62" cy="-52" r="3"/>' },
    ayam: { w: 66, h: 66, ms: 0.6, svg: AYAM_BODY + AYAM_HEAD },
    ayamPatuk: { w: 70, h: 66, svg: AYAM_BODY + `<g transform="translate(14 30) rotate(30 19 -48)">${AYAM_HEAD}</g>` },
    itik: { w: 78, h: 58, svg: ITIK(true) },
    itikAir: { w: 78, h: 46, water: true, svg: `<g transform="translate(0 12)">${ITIK(false)}</g>` },
    burung: { w: 74, h: 54, svg: BURUNG },
    ikan: { w: 58, h: 32, water: true, ms: 0.6, max: 1.7, svg: '<path class="bhw-kin" d="M-16 -16l-16-12v24z"/><path class="bhw-kin" d="M-22 -16q22-26 46 0q-24 26-46 0z"/>' + eye(13, -18, 3) + '<path class="ink" d="M4 -25q-6 9 0 18"/>' },
    lembu: { w: 112, h: 80, ms: 0.55, svg: LEMBU_BODY + LEMBU_HEAD },
    lembuMakan: { w: 112, h: 64, svg: LEMBU_BODY + `<g transform="translate(4 34)">${LEMBU_HEAD}</g>` },
    kambing: { w: 90, h: 76, ms: 0.55, svg: KAMBING_BODY + KAMBING_HEAD },
    kambingMakan: { w: 90, h: 52, svg: KAMBING_BODY + `<g transform="translate(4 30)">${KAMBING_HEAD}</g>` },
    kuda: { w: 116, h: 96, ms: 0.52, svg: '<path class="bhw-hitam" d="M-38 -60q-16 8-12 36q8-12 14-32z"/>'
      + '<path class="bhw-cok" d="M-32 -38h8v38h-8zM-19 -38h8v38h-8zM12 -38h8v38h-8zM25 -38h8v38h-8z"/>'
      + '<rect class="bhw-cok" x="-40" y="-64" width="78" height="30" rx="14"/>'
      + '<path class="bhw-cok" d="M38 -88l2-8 5 9z"/><path class="bhw-cok" d="M20 -60l12-26q3-6 9-5l20 16q4 5-1 9l-6 1-12-6-6 14z"/>'
      + '<path class="bhw-hitam" d="M30 -88q-10 10-14 26l7 3q5-14 13-24z"/>' + eye(44, -80, 2.6) + '<circle class="dot" cx="58" cy="-69" r="1.5"/>' },
    gajah: { w: 116, h: 82, ms: 0.56, svg: '<path class="fill" d="M-30 -30h12v30h-12zM-10 -30h12v30h-12zM16 -30h12v30h-12zM34 -30h12v30h-12z"/><ellipse class="fill" cx="8" cy="-46" rx="44" ry="28"/><path class="ink" d="M51 -50q10 6 5 20"/><circle class="fill" cx="-36" cy="-58" r="22"/><path class="fill" d="M-32 -74c16-6 27 4 23 20-2 10-14 12-23 6z"/><path class="fill" d="M-52 -50c-10 10-10 30-2 44 2 4 8 2 7-2-6-12-5-26 3-34z"/>' + eye(-42, -62, 2.8) },
    harimau: { w: 116, h: 70, ms: 0.52, svg: '<path class="bhw-kin" d="M-40 -44q-18-2-16-24q2-4 6 0q0 14 12 16z"/>'
      + '<path class="bhw-kin" d="M-34 -26h9v26h-9zM-21 -26h9v26h-9zM14 -26h9v26h-9zM27 -26h9v26h-9z"/>'
      + '<rect class="bhw-kin" x="-42" y="-52" width="80" height="30" rx="14"/>'
      + '<path class="bhw-belang" d="M-28 -51l4 12M-14 -52l3 14M0 -52l3 14M14 -51l2 12M-22 -23l2-7M6 -23l1-7"/>'
      + '<circle class="bhw-kin" cx="34" cy="-64" r="6"/><circle class="bhw-kin" cx="54" cy="-64" r="6"/><circle class="bhw-kin" cx="44" cy="-52" r="16"/>'
      + '<path class="bhw-belang" d="M44 -67v6M37 -65l2 5M51 -65l-2 5"/><ellipse class="bhw-putih" cx="44" cy="-44" rx="9" ry="6.5"/>'
      + eye(38, -55, 2.8) + eye(50, -55, 2.8) + '<path class="dot" d="M41 -49h6l-3 3.5z"/>' },
    monyet: { w: 76, h: 82, ms: 0.5, svg: MONYET },
    arnab: { w: 66, h: 80, svg: '<circle class="bhw-putih" cx="-26" cy="-14" r="7"/><ellipse class="bhw-putih" cx="-6" cy="-20" rx="22" ry="20"/><ellipse class="bhw-putih" cx="6" cy="-4" rx="14" ry="4.5"/>'
      + '<path class="bhw-putih" d="M8 -54q-10-22-2-26q8 3 4 26z"/><path class="bhw-putih" d="M17 -55q0-24 9-24q4 6-3 25z"/><circle class="bhw-putih" cx="14" cy="-44" r="13"/>'
      + eye(18, -46, 2.6) + '<circle class="bhw-pink" cx="26" cy="-41" r="2.6"/><path class="ink" d="M25 -38q-2 4-5 3"/>' },
    katak: { w: 68, h: 40, ms: 0.6, max: 1.9, svg: '<path class="bhw-hijau" d="M-26 0q-8-16 8-20l8 20z"/><path class="bhw-hijau" d="M26 0q8-16-8-20l-8 20z"/><ellipse class="bhw-hijau" cx="0" cy="-15" rx="20" ry="14"/>'
      + '<circle class="bhw-hijau" cx="-10" cy="-28" r="7.5"/><circle class="bhw-hijau" cx="10" cy="-28" r="7.5"/>' + eye(-10, -29, 3.6) + eye(10, -29, 3.6) + '<path class="ink" d="M-10 -14q10 7 20 0"/>' },
    semut: { w: 48, h: 26, max: 2.4, svg: '<path class="ink" d="M-3 -6l-8 6M0 -6v6M3 -6l8 6"/><circle class="bhw-hitam" cx="-14" cy="-9" r="7"/><circle class="bhw-hitam" cx="0" cy="-9" r="5"/><circle class="bhw-hitam" cx="12" cy="-11" r="6"/><path class="ink" d="M15 -16q3-7 9-7M12 -17q0-7 5-9"/>' },
    sangkar: { w: 70, h: 98, svg: '<path class="ink" d="M0 -84v-8"/><circle class="ink" cx="0" cy="-95" r="3.5"/><path class="soft" d="M-28 -6v-50q0-28 28-28t28 28v50z"/>'
      + put(BURUNG, 0, -26, 0.55) + '<path class="ink" d="M-28 -6v-50q0-28 28-28t28 28v50M-14 -6v-74M0 -6v-78M14 -6v-74M-20 -26h40"/><rect class="bhw-kin" x="-32" y="-8" width="64" height="8" rx="3"/>' },
    sarang: { w: 70, h: 32, svg: '<ellipse class="paper" cx="-8" cy="-19" rx="8" ry="10"/><ellipse class="paper" cx="8" cy="-19" rx="8" ry="10"/><path class="bhw-cok" d="M-32 -18q0 18 32 18t32-18q-32 8-64 0z"/><path class="bhw-ranting" d="M-26 -12q14 6 28 4M4 -6q14 0 24-8M-20 -5q12 4 26 2"/>' },
    sarangb: { w: 70, h: 52, svg: put(BURUNG, 0, -8, 0.8) + '<path class="bhw-cok" d="M-32 -18q0 18 32 18t32-18q-32 8-64 0z"/><path class="bhw-ranting" d="M-26 -12q14 6 28 4M4 -6q14 0 24-8M-20 -5q12 4 26 2"/>' },
    kandang: { w: 92, h: 86, svg: '<path class="paper" d="M-44 -52l44-32 44 32z"/><rect class="bhw-shu" x="-36" y="-56" width="72" height="56"/><path class="paper" d="M-44 -54l44-30 44 30" style="fill:none"/>'
      + '<rect class="paper" x="-14" y="-34" width="28" height="34"/><path class="ink" d="M-14 -34l28 34M14 -34l-28 34"/><circle class="paper" cx="0" cy="-60" r="7"/>' },
    kolam: { w: 96, h: 48, svg: '<path class="bhw-buluh" d="M-36 -20v-24M-30 -18v-30M-24 -20v-18"/><ellipse class="bhw-air" cx="0" cy="-14" rx="44" ry="14"/><path class="bhw-ombak" d="M-18 -16q6-4 12 0M8 -10q6-4 12 0"/>' },
    laut: { w: 96, h: 36, svg: '<rect class="bhw-air" x="-46" y="-34" width="92" height="34" rx="6"/><path class="bhw-ombak" d="M-40 -24q8-6 16 0t16 0 16 0 16 0 16 0M-40 -12q8-6 16 0t16 0 16 0 16 0 16 0"/>' },
    hutan: { w: 100, h: 80, svg: tree(-30, 0, 30, 18) + tree(28, 0, 34, 20) + tree(0, 0, 46, 24) },
    rumah: { w: 86, h: 86, svg: '<rect class="fill" x="-34" y="-50" width="68" height="50"/><path class="dye" d="M-42 -50L0 -84l42 34z"/><rect class="paper" x="-8" y="-28" width="16" height="28"/><rect class="paper" x="-27" y="-40" width="13" height="13"/><rect class="paper" x="14" y="-40" width="13" height="13"/>' },
    rumput: { w: 72, h: 26, max: 1.6, svg: '<path class="bhw-hijau" d="M-32 0l3-18 5 12 3-22 5 18 4-14 4 24zM2 0l3-16 5 10 3-22 5 16 4-12 4 24z"/>' },
    biji: { w: 58, h: 18, max: 1.8, svg: [[-20, -5], [-8, -10], [4, -4], [14, -11], [22, -4], [-13, -3]].map(([x, y]) => `<ellipse class="bhw-kin" cx="${x}" cy="${y}" rx="4.5" ry="3"/>`).join('') },
    buah: { w: 60, h: 34, max: 1.8, svg: PISANG },
    daun: { w: 74, h: 48, max: 1.5, svg: '<path class="bhw-hijau" d="M-30 -10c8-30 40-40 62-34-2 20-30 44-62 34z"/><path class="ink" d="M-30 -10c18-8 38-20 62-34M-30 -10l-8 8"/>' },
    daging: { w: 74, h: 40, max: 1.6, svg: '<path class="paper" d="M12 -24h18v10h-18z"/><circle class="paper" cx="32" cy="-25" r="5.5"/><circle class="paper" cx="32" cy="-13" r="5.5"/><path class="paper" d="M26 -22h8v8h-8z" style="stroke:none"/>'
      + '<path class="bhw-shu" d="M-30 -20q0-18 22-18q20 0 24 16q-4 18-24 18q-22 0-22-16z"/><path class="bhw-ranting" d="M-20 -24q8-6 18-4"/>' },
    sayur: { w: 70, h: 30, max: 1.6, svg: '<path class="bhw-hijau" d="M20 -16l14-12-2 10 12-4-8 8 10 4-14 0z"/><path class="bhw-kin" d="M-32 -10l46-12q8 0 8 8t-8 8z"/><path class="ink" d="M-14 -11l4 3M0 -15l4 3"/>' },
  };

  /* ---------- bhw-pic: a row of drawn animals or things ----------
     cfg: items (names from A above), labels (optional words under each), alt. */
  S.widget('bhw-pic', (host, cfg) => {
    const items = (cfg.items || []).filter((n) => A[n]);
    const labels = cfg.labels || null;
    const N = Math.max(1, items.length);
    const base = labels ? 138 : 156, room = labels ? 116 : 136, slot = 320 / N;
    let svg = '';
    items.forEach((name, i) => {
      const o = A[name], x0 = 10 + slot * i, x = x0 + slot / 2;
      if (o.water) svg += `<rect class="bhw-air0" x="${(x0 + 4).toFixed(1)}" y="${base - room + 10}" width="${(slot - 8).toFixed(1)}" height="${room - 4}" rx="12"/><path class="bhw-ombak" d="M${(x - 26).toFixed(1)} ${base - room + 24}q6-5 12 0t12 0 12 0 12 0"/>`;
      else svg += `<line class="ground" x1="${(x0 + 6).toFixed(1)}" y1="${base}" x2="${(x0 + slot - 6).toFixed(1)}" y2="${base}"/>`;
    });
    items.forEach((name, i) => {
      const o = A[name];
      const s = Math.min(o.max || 1.4, (slot - 14) / o.w, (room - (o.water ? 22 : 0)) / o.h);
      const x = 10 + slot * (i + 0.5), y = o.water ? base - 10 : base;
      svg += put(o.svg, x.toFixed(1), y, s.toFixed(3));
      if (labels && labels[i]) svg += `<text class="bhw-t" x="${x.toFixed(1)}" y="164">${esc(labels[i])}</text>`;
    });
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar')}">${svg}</svg>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  const row = (items, alt, labels) => ({ type: 'bhw-pic', items, alt, labels, static: true });
  /** A picture used as a choice option. */
  const opt = (n) => `<svg class="pic-svg bhw-opt" viewBox="${-A[n].w / 2 - 6} ${-A[n].h - 6} ${A[n].w + 12} ${A[n].h + 12}" role="img" aria-label="Gambar haiwan">${A[n].svg}</svg>`;

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const tag = (x, t) => `<text class="bhw-tag" x="${x}" y="167">${t}</text>`;
  const word = (x, y, t) => `<text class="bhw-word" x="${x}" y="${y}">${t}</text>`;
  const flower = (x) => `<path class="ink" d="M${x} ${FLOOR}v-20"/>${[[0, -9], [8, -3], [5, 6], [-5, 6], [-8, -3]].map(([dx, dy]) => `<circle class="shu" cx="${x + dx}" cy="${FLOOR - 26 + dy}" r="4.5"/>`).join('')}<circle class="kin" cx="${x}" cy="${FLOOR - 26}" r="3.5"/>`;
  const fence = (x0, x1, y) => { let p = `M${x0} ${y - 8}H${x1}M${x0} ${y - 20}H${x1}`; for (let x = x0 + 4; x <= x1; x += 26) p += `M${x} ${y}V${y - 28}`; return `<path class="bhw-pagar" d="${p}"/>`; };
  const catSleep = (x, c) => `<g transform="translate(${x} ${FLOOR})"><path class="${c}" d="M14 -21l-1-9 8 5zM24 -22l4-8 1 9z"/><ellipse class="${c}" cx="0" cy="-11" rx="24" ry="11"/><circle class="${c}" cx="20" cy="-14" r="10"/><path class="ink" d="M15 -15q2 2 4 0M23 -15q2 2 4 0M-22 -4q8 8 22 4"/></g>`;
  const sun = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="15"/>`;
  const cloud = (x, y) => `<path class="paper" d="M${x - 26} ${y}q-2-14 12-14q4-12 18-8q12-6 18 6q12 0 10 16z"/>`;
  const pond = (cx, cy, rx, ry, bare) => `${bare ? '' : `<path class="bhw-buluh" d="M${cx - rx + 8} ${cy - 4}v-26M${cx - rx + 16} ${cy - 6}v-34M${cx - rx + 24} ${cy - 6}v-22"/>`}<ellipse class="bhw-air" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/><path class="bhw-ombak" d="M${cx - 20} ${cy - 4}q6-4 12 0M${cx + 14} ${cy + 6}q6-4 12 0"/>`;

  const LADANG = put(A.kandang.svg, 46, 122, 0.72) + GR + put(A.rumput.svg, 196, FLOOR, 0.6) + put(A.rumput.svg, 326, FLOOR, 0.5)
    + P(30, FLOOR, 0.8, { armUp2: true })
    + put(A.lembu.svg, 128, FLOOR, 1.06) + put(A.kambing.svg, 238, FLOOR, 0.74) + put(A.ayam.svg, 302, FLOOR, 0.62)
    + tag(128, 'lembu') + tag(238, 'kambing') + tag(302, 'ayam');
  const ZOO = '<path class="ink" d="M36 150V60"/><rect class="paper" x="6" y="36" width="60" height="26" rx="5"/><text class="bhw-t" x="36" y="54.5">Zoo</text>'
    + tree(282, FLOOR, 70, 44) + GR
    + put(A.gajah.svg, 124, FLOOR, 0.92) + P(206, FLOOR, 0.88, { hair: 'long', armUp2: true })
    + put(MONYET, 250, 106, 0.46) + put(MONYET, 312, FLOOR, 0.56);
  const TAMAN = '<path class="bhw-pagar" d="M76 96L130 84"/>' + tree(66, FLOOR, 92, 46) + put(A.sarangb.svg, 128, 88, 0.66)
    + put(FLY, 196, 40, 0.9) + put(FLY, 252, 24, 0.7) + GR
    + catSleep(110, 'bhw-putih') + flower(186) + flower(214) + P(282, FLOOR, 0.9, { armUp: true });
  const KOLAM_KANDANG = pond(86, 132, 70, 24) + put(A.ikan.svg, 66, 142, 0.9) + put(A.ikan.svg, 110, 132, 0.62)
    + '<line class="ground" x1="176" y1="150" x2="330" y2="150"/>' + put(A.kandang.svg, 296, FLOOR, 0.86) + put(A.lembu.svg, 220, FLOOR, 0.78)
    + tag(86, 'kolam') + tag(258, 'kandang');
  const SANGKAR = '<rect class="paper" x="22" y="30" width="62" height="56" rx="3"/><path class="ink" d="M53 30v56M22 58h62"/><rect class="soft" x="24" y="32" width="58" height="52"/><path class="ink" d="M53 32v52M24 58h58"/>'
    + GR + '<rect class="bhw-cok" x="114" y="106" width="116" height="9" rx="3"/><path class="bhw-pagar" d="M124 115V150M220 115V150"/>'
    + put(A.sangkar.svg, 172, 106, 0.86) + P(276, FLOOR, 0.92, {});
  const GERAK = '<rect class="bhw-air0" x="176" y="64" width="156" height="102" rx="12"/><path class="bhw-ombak" d="M188 80q8-6 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0"/>'
    + '<line class="ground" x1="10" y1="164" x2="160" y2="164"/>' + sun(30, 28)
    + '<path class="bhw-gerak" d="M10 86q20-10 40-4M14 102q18-8 34-2"/>' + put(FLY, 96, 74, 1.6) + word(92, 134, 'terbang')
    + put(A.ikan.svg, 262, 140, 1.7) + '<path class="bhw-gerak" d="M190 112h16M186 126h16"/>' + word(254, 52, 'berenang');
  const LOMPAT = GR + put(A.rumput.svg, 60, FLOOR, 0.8) + put(A.rumput.svg, 300, FLOOR, 0.8)
    + '<path class="bhw-gerak" d="M50 146Q110 46 180 104"/>' + put(A.arnab.svg, 218, 124, 1.3);
  const RUMPUT = GR + put(A.rumput.svg, 120, FLOOR, 0.9) + put(A.lembuMakan.svg, 170, FLOOR, 1.2) + put(A.rumput.svg, 236, FLOOR, 1.1) + put(A.rumput.svg, 300, FLOOR, 0.8);
  const MAKAN = GR + put(MONYET, 96, FLOOR, 1.12) + put(PISANG, 50, 112, 1.15, 'rotate(62)')
    + put(A.ayamPatuk.svg, 250, FLOOR, 1.15) + put(A.biji.svg, 302, FLOOR, 1.1);
  const ITIK_DUA = GR.replace('x2="330"', 'x2="150"') + '<path class="bhw-gerak" d="M20 120h18M16 134h18"/>' + put(A.itik.svg, 88, FLOOR, 1.25)
    + pond(254, 138, 76, 24) + put(A.itikAir.svg, 256, 146, 1.15);
  const KERUSI = GR + '<rect class="paper" x="210" y="22" width="96" height="70" rx="3"/><rect class="soft" x="213" y="25" width="90" height="64"/><path class="ink" d="M258 22v70M210 57h96"/>'
    + '<path class="bhw-pagar" d="M104 150V40M184 150V114M112 150V114"/><rect class="bhw-cok" x="98" y="106" width="96" height="9" rx="3"/><rect class="bhw-cok" x="96" y="36" width="16" height="72" rx="3"/>'
    + put(A.kucingHitam.svg, 152, 106, 0.76);
  const HUTAN = tree(40, FLOOR, 74, 36) + tree(104, FLOOR, 92, 30) + tree(250, FLOOR, 88, 34) + tree(308, FLOOR, 70, 30) + GR
    + '<path class="bhw-hijau" d="M140 150q4-24 24-20q10-16 26-4q16-6 18 24z"/>' + put(A.harimau.svg, 176, FLOOR, 1.12);
  const KAMBING = put(A.kandang.svg, 66, FLOOR, 0.92) + GR + fence(116, 160, 150)
    + put(A.kambingMakan.svg, 220, 146, 1.25) + put(A.rumput.svg, 266, FLOOR, 1) + put(A.rumput.svg, 312, FLOOR, 0.7);
  const LANGIT = sun(300, 34) + cloud(70, 46) + cloud(236, 70) + '<path class="bhw-gerak" d="M64 108q22-10 46-4M70 124q20-8 40-2"/>' + put(FLY, 170, 104, 1.7)
    + '<line class="ground" x1="10" y1="164" x2="330" y2="164"/>';
  const KATAK = pond(266, 150, 62, 15, true) + '<line class="ground" x1="10" y1="150" x2="190" y2="150"/>'
    + '<path class="bhw-gerak" d="M70 146Q130 58 196 106"/>' + put(A.katak.svg, 214, 118, 1.15);

  S.scene('bhw-ladang', LADANG);
  S.scene('bhw-zoo', ZOO);
  S.scene('bhw-taman', TAMAN);
  S.scene('bhw-kolam-kandang', KOLAM_KANDANG);
  S.scene('bhw-sangkar', SANGKAR);
  S.scene('bhw-gerak', GERAK);
  S.scene('bhw-lompat', LOMPAT);
  S.scene('bhw-rumput', RUMPUT);
  S.scene('bhw-makan', MAKAN);
  S.scene('bhw-itik', ITIK_DUA);
  S.scene('bhw-kerusi', KERUSI);
  S.scene('bhw-hutan', HUTAN);
  S.scene('bhw-kambing', KAMBING);
  S.scene('bhw-langit', LANGIT);
  S.scene('bhw-katak', KATAK);

  /* ---------- bhw-peta: animals and their homes ----------
     cfg: animals (names from HOME), free (Play: each move is answered at once), static (every
          animal shown at home, nothing to tap), alt.
     The next animal waits, chosen; tap its home on the map. Tap any animal to choose it instead,
     or to move it. The line under the map says the sentence each move makes. */
  const HOME = {
    lembu: { at: ['kandang'], en: 'cow', clue: ['Petani menjaga lembu di ladang.', 'A farmer looks after cows on a farm.'] },
    kambing: { at: ['kandang'], en: 'goat', clue: ['Petani menjaga kambing di ladang.', 'A farmer looks after goats on a farm.'] },
    kuda: { at: ['kandang'], en: 'horse', clue: ['Petani menjaga kuda di ladang.', 'A farmer looks after horses on a farm.'] },
    harimau: { at: ['hutan'], en: 'tiger', clue: ['Harimau suka tempat yang ada banyak pokok.', 'A tiger likes a place with many trees.'] },
    gajah: { at: ['hutan'], en: 'elephant', clue: ['Gajah suka tempat yang ada banyak pokok.', 'An elephant likes a place with many trees.'] },
    monyet: { at: ['hutan'], en: 'monkey', clue: ['Monyet suka memanjat pokok.', 'A monkey likes climbing trees.'] },
    ikan: { at: ['kolam', 'laut'], en: 'fish', clue: ['Ikan perlu air untuk hidup.', 'A fish needs water to live.'] },
    katak: { at: ['kolam'], en: 'frog', clue: ['Katak suka air, tetapi bukan air laut yang masin.', 'A frog likes water, but not salty sea water.'] },
  };
  const REGS = ['kandang', 'hutan', 'kolam', 'laut'];
  const REG = {
    kandang: { en: 'barn', c: 0, r: 0, x0: 8, x1: 162, base: 80, hmax: 46 },
    hutan: { en: 'forest', c: 1, r: 0, x0: 178, x1: 334, base: 80, hmax: 46 },
    kolam: { en: 'pond', c: 0, r: 1, x0: 26, x1: 150, base: 158, hmax: 36 },
    laut: { en: 'sea', c: 1, r: 1, x0: 184, x1: 332, base: 160, hmax: 44 },
  };
  const pill = (x, y, t) => `<rect class="paper" x="${x}" y="${y}" width="78" height="22" rx="11"/><text class="bhw-lab" x="${x + 39}" y="${y + 15.5}">${t}</text>`;
  const MAP = '<rect class="bhw-padang" x="2" y="2" width="166" height="82" rx="10"/>' + put(A.kandang.svg, 134, 54, 0.5)
    + '<path class="bhw-pagar" d="M10 50H106M10 62H106M16 68V44M42 68V44M68 68V44M94 68V44"/>'
    + '<rect class="bhw-rimba" x="172" y="2" width="166" height="82" rx="10"/>' + tree(266, 62, 26, 18) + tree(300, 62, 32, 22) + tree(328, 62, 22, 12)
    + '<rect class="bhw-padang" x="2" y="88" width="166" height="82" rx="10"/>' + pond(88, 142, 74, 24)
    + '<rect class="bhw-air0" x="172" y="88" width="166" height="82" rx="10"/><path class="bhw-ombak" d="M262 104q8-6 16 0t16 0 16 0M190 126q8-6 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0M190 146q8-6 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0"/>'
    + pill(8, 8, 'kandang') + pill(178, 8, 'hutan') + pill(8, 94, 'kolam') + pill(178, 94, 'laut');
  const icon = (n) => `<svg class="pic-svg" viewBox="${-A[n].w / 2 - 4} ${-A[n].h - 4} ${A[n].w + 8} ${A[n].h + 8}" aria-hidden="true">${A[n].svg}</svg>`;
  S.widget('bhw-peta', (host, cfg, ctx) => {
    const names = (cfg.animals || ['lembu', 'harimau', 'katak', 'ikan']).filter((n) => HOME[n]);
    const stat = !!cfg.static;
    const free = !stat && !!(cfg.free || ctx.free);
    const where = names.map((n) => (stat ? HOME[n].at[0] : null));
    let cur = stat ? null : 0, locked = stat, said = null, marks = null;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const w = el('div', 'bhw-peta');
    w.innerHTML = `<div class="bhw-stage"><svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Peta dengan kandang, hutan, kolam dan laut.')}">${MAP}<g class="bhw-on"></g></svg></div>`
      + (stat ? '' : `<div class="bhw-pool" role="group" aria-label="Haiwan"></div><div class="bhw-line" aria-live="polite"></div>${free ? '<div class="bhw-acts" hidden><button type="button" class="btn bhw-reset">Mula semula</button></div>' : ''}`);
    host.appendChild(w);
    const on = w.querySelector('.bhw-on'), stage = w.querySelector('.bhw-stage');
    const lineEl = w.querySelector('.bhw-line'), pool = w.querySelector('.bhw-pool'), acts = w.querySelector('.bhw-acts');
    const hits = stat ? [] : REGS.map((r) => {
      const b = el('button', 'bhw-hit'); b.type = 'button'; b.dataset.r = r; b.setAttribute('aria-label', r);
      b.style.cssText = `left:calc(${REG[r].c * 50}% + 3px);top:calc(${REG[r].r * 50}% + 3px);width:calc(50% - 6px);height:calc(50% - 6px)`;
      stage.appendChild(b); return b;
    });
    const chips = stat ? [] : names.map((n, i) => {
      const b = el('button', 'bhw-chip', `${icon(n)}<span>${n}</span>`); b.type = 'button'; b.dataset.i = i;
      pool.appendChild(b); return b;
    });
    const nextFree = () => { const i = where.findIndex((v) => v == null); cur = i === -1 ? null : i; };
    const sentence = (i) => `${cap(names[i])} tinggal di ${where[i]}.`;
    function paint() {
      const by = {}; REGS.forEach((r) => { by[r] = []; });
      names.forEach((n, i) => { if (where[i]) by[where[i]].push(i); });
      let svg = '';
      REGS.forEach((r) => {
        const R = REG[r], list = by[r], slot = (R.x1 - R.x0) / Math.max(1, list.length);
        list.forEach((i, j) => {
          const a = A[names[i]], s = Math.min(a.ms || 0.55, (slot - 6) / a.w, R.hmax / a.h);
          const ring = marks && marks[i] === 'wrong' ? `<ellipse class="bhw-x" cx="0" cy="${-a.h / 2}" rx="${a.w / 2 + 10}" ry="${a.h / 2 + 10}"/>` : '';
          svg += put(a.svg + ring, (R.x0 + slot * (j + 0.5)).toFixed(1), R.base, s.toFixed(3));
        });
      });
      on.innerHTML = svg;
      if (stat) return;
      chips.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === cur));
        b.classList.toggle('placed', !!where[i]);
        b.classList.toggle('right', !!marks && marks[i] === 'right');
        b.classList.toggle('wrong', !!marks && marks[i] === 'wrong');
        b.setAttribute('aria-label', where[i] ? `${names[i]}, di ${where[i]}` : names[i]);
        b.disabled = locked;
      });
      hits.forEach((h) => { h.disabled = locked; h.classList.toggle('on', cur != null && !locked); });
      if (acts) acts.hidden = !where.some(Boolean);
      let ms, en;
      if (said) [ms, en] = said;
      else if (cur != null) [ms, en] = [`Tekan tempat tinggal ${k(names[cur])}.`, `Tap the home of the ${HOME[names[cur]].en}.`];
      else [ms, en] = ['Semua haiwan sudah ada di peta.', 'Every animal is on the map.'];
      lineEl.innerHTML = g(ms, en);
    }
    const say = (ms) => { if (S.pref('readAloud', false)) S.speak(plain(ms)); };
    w.addEventListener('click', (ev) => {
      if (locked || stat) return;
      if (ev.target.closest('.bhw-reset')) {
        names.forEach((_, i) => { where[i] = null; }); marks = null; said = null; cur = 0;
        S.sfx('tap'); paint(); changed(); const f = chips[0]; if (f && ev.detail === 0) f.focus(); return;
      }
      const c = ev.target.closest('.bhw-chip');
      if (c) {
        const i = +c.dataset.i, n = names[i], en = HOME[n].en;
        cur = i; marks = null;
        said = where[i] ? [`Kamu memilih ${k(n)}. Tekan tempat yang baru untuknya.`, `You chose the ${en}. Tap a new place for it.`]
          : [`Kamu memilih ${k(n)}. Sekarang tekan tempat tinggalnya.`, `You chose the ${en}. Now tap its home.`];
        S.sfx('tap'); paint(); changed(); return;
      }
      const h = ev.target.closest('.bhw-hit');
      if (!h) return;
      const r = h.dataset.r;
      if (cur == null) { said = ['Pilih seekor haiwan dahulu.', 'Choose an animal first.']; S.sfx('tap'); paint(); return; }
      const i = cur, n = names[i], H = HOME[n];
      marks = null;
      if (free) {
        if (H.at.includes(r)) {
          where[i] = r; nextFree();
          said = [`Betul. ${k(sentence(i))}`, `Yes. The ${H.en} lives in the ${REG[r].en}.`];
          if (cur == null) { said[0] += ' Semua haiwan sudah ada di tempat tinggalnya.'; said[1] += ' Every animal is in its home.'; }
          S.sfx('ok'); say(sentence(i));
        } else {
          said = [`${cap(n)} tidak tinggal di ${r}. ${H.clue[0]}`, `The ${H.en} does not live in the ${REG[r].en}. ${H.clue[1]}`];
          S.sfx('no'); say(said[0]);
        }
        paint(); changed(); return;
      }
      where[i] = r; nextFree();
      said = [`Ayat kamu: ${k(sentence(i))}`, `Your sentence: The ${H.en} lives in the ${REG[r].en}.`];
      if (cur != null) { said[0] += ` Sekarang, ${names[cur]}.`; said[1] += ` Now the ${HOME[names[cur]].en}.`; }
      S.sfx('tap'); say(sentence(i)); paint(); changed();
    });
    paint();
    return {
      speak: () => (stat ? '' : `${names.join(', ')}. Kandang, hutan, kolam, laut.`),
      ready: () => stat || free || where.every((v) => v != null),
      check() {
        if (stat || free) return { ok: true };
        marks = {}; let first = null;
        names.forEach((n, i) => { const ok = HOME[n].at.includes(where[i]); marks[i] = ok ? 'right' : 'wrong'; if (!ok && first == null) first = i; });
        if (first == null) { said = ['Setiap haiwan ada di tempat tinggalnya.', 'Every animal is in its home.']; paint(); return { ok: true }; }
        said = ['Lihat haiwan yang bertanda merah.', 'Look at the animals marked in red.'];
        paint();
        const n = names[first], H = HOME[n], r = where[first];
        return { ok: false, msg: g(`${cap(n)} tidak tinggal di ${r}. ${H.clue[0]}`, `The ${H.en} does not live in the ${REG[r].en}. ${H.clue[1]}`) };
      },
      retry() { names.forEach((_, i) => { if (marks && marks[i] === 'wrong') where[i] = null; }); marks = null; said = null; nextFree(); paint(); },
      reveal() {
        if (stat) return;
        names.forEach((n, i) => { where[i] = HOME[n].at[0]; }); marks = {}; names.forEach((_, i) => { marks[i] = 'right'; });
        cur = null; said = ['Inilah tempat tinggal setiap haiwan.', 'Here is the home of each animal.']; paint();
      },
      lock(v) { if (!stat) { locked = !!v; paint(); } },
      destroy() {},
    };
  });

  /* ---------- words her sentences may use ---------- */
  const ANIMALS = ['kucing', 'anjing', 'ayam', 'itik', 'burung', 'ikan', 'lembu', 'kambing', 'kuda', 'gajah', 'harimau', 'monyet', 'arnab', 'katak', 'semut',
    'singa', 'zirafah', 'beruang', 'tikus', 'rusa', 'ular', 'buaya', 'kerbau', 'unta', 'panda', 'zebra', 'kanggaru', 'penguin', 'tupai', 'helang', 'merak',
    'angsa', 'penyu', 'kura', 'rama', 'kupu', 'lebah', 'nyamuk', 'lalat', 'cicak', 'hamster', 'biri', 'lumba', 'kelawar', 'udang', 'ketam', 'sotong', 'paus', 'jerung'];
  const ADJ = ['merah', 'biru', 'kuning', 'hijau', 'hitam', 'putih', 'coklat', 'kelabu', 'oren', 'ungu', 'jambu', 'besar', 'kecil', 'panjang', 'pendek', 'gemuk',
    'kurus', 'tinggi', 'rendah', 'comel', 'cantik', 'garang', 'jinak', 'lucu', 'laju', 'perlahan', 'gembira', 'sedih', 'lapar', 'kenyang', 'berani', 'bising',
    'lembut', 'bersih', 'kotor', 'tua', 'muda', 'baru', 'pandai', 'malas', 'rajin', 'berat', 'ringan', 'sihat'];
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');
  const FILL = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.');
  const FILL2 = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gaps.');
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const MAP_ASK = g('Tekan seekor haiwan, kemudian tekan tempat tinggalnya.', 'Tap an animal, then tap its home.');
  const ADJ_AFTER = g('Kata adjektif datang selepas nama haiwan.', 'The describing word comes after the animal’s name.');

  window.Studio.topic({
    id: 'b-haiwan', subject: 'malay', title: 'Haiwan',
    unit: 'Kosa kata',
    blurb: g('Kenali nama haiwan, tempat tinggalnya, cara ia bergerak dan makanannya. Kemudian tulis ayat dan soalan tentang haiwan.', 'Learn the names of animals, where they live, how they move and what they eat. Then write sentences and questions about them.'),
    badge: { name: 'Sahabat haiwan', glyph: 'hill' },
    lessons: [
      {
        id: 'nama', title: 'Nama haiwan', mins: 5,
        goal: g('Sebut dan tulis nama haiwan dalam bahasa Melayu.', 'Say and write the names of animals in Malay.'),
        screens: [
          { type: 'choice', fig: pic('bhw-ladang', 'Ali di sebuah ladang. Ada seekor lembu, seekor kambing dan seekor ayam.'),
            text: g('Ali melawat sebuah ladang. Baca nama setiap haiwan.', 'Ali visits a farm. Read the name of each animal.'),
            ask: g('Haiwan manakah yang paling besar?', 'Which animal is the biggest?'),
            options: ['lembu', 'kambing', 'ayam'], answer: 0, cols: true,
            wrong: { 1: g('Ada haiwan yang lebih besar daripada kambing. Lihat semua haiwan sekali lagi.', 'There is an animal bigger than the goat. Look at all the animals again.'),
              2: g('Ayam ialah haiwan yang paling kecil di sini.', 'The hen is the smallest animal here.') },
            hint: g('Lihat saiz setiap haiwan, kemudian baca namanya.', 'Look at the size of each animal, then read its name.'),
            why: g('Lembu paling besar. Lembu, kambing dan ayam ialah haiwan di ladang.', 'The cow is the biggest. Cows, goats and hens are farm animals.') },
          { type: 'say', title: 'Nama haiwan',
            text: g(`Lembu, kambing dan ayam ialah ${term('haiwan')}. Ada haiwan di ladang, di zoo dan di rumah.`, 'Cows, goats and hens are animals. There are animals on farms, at the zoo and at home.'),
            fig: grid([['di ladang', 'lembu, kambing, ayam, itik, kuda'], ['di zoo', 'gajah, harimau, monyet'], ['di rumah', 'kucing, anjing, arnab, burung']]) },
          { type: 'choice', fig: row(['arnab'], 'Gambar seekor arnab'),
            ask: g('Apakah nama haiwan ini dalam bahasa Melayu?', 'What is this animal called in Malay?'),
            options: ['arnab', 'rabbit', 'kucing'], answer: 0, cols: true,
            wrong: { 1: g('Rabbit ialah nama dalam bahasa Inggeris. Apakah namanya dalam bahasa Melayu?', 'Rabbit is the English name. What is it called in Malay?'),
              2: g('Kucing tidak ada telinga yang panjang seperti ini.', 'A cat does not have long ears like these.') },
            hint: g('Lihat telinganya yang panjang. Pilih perkataan Melayu.', 'Look at its long ears. Choose the Malay word.'),
            why: g('Ini seekor arnab. Rabbit ialah perkataan Inggeris.', 'This is an arnab. Rabbit is the English word.') },
          { type: 'choice', ask: g('Tekan gambar harimau.', 'Tap the picture of the harimau.'),
            options: [opt('harimau'), opt('kucing'), opt('monyet')], answer: 0,
            wrong: { 1: g('Ini seekor kucing. Kucing lebih kecil, dan ia tinggal di rumah.', 'This is a cat. A cat is smaller, and it lives at home.'),
              2: g('Ini seekor monyet. Monyet suka memanjat pokok.', 'This is a monkey. A monkey likes climbing trees.') },
            hint: g('Harimau ialah haiwan besar yang ada belang hitam.', 'A harimau is a big animal with black stripes.'),
            why: g('Harimau besar dan ada belang hitam. Harimau tinggal di hutan atau di zoo.', 'A tiger is big with black stripes. Tigers live in the forest or at the zoo.') },
          { type: 'sort', ask: g('Di manakah kita melihat haiwan ini?', 'Where do we see these animals?'), bins: ['di ladang', 'di zoo'],
            items: [['lembu', 0], ['gajah', 1], ['kambing', 0], ['harimau', 1], ['ayam', 0], ['monyet', 1]],
            hint: g('Haiwan ladang dijaga oleh petani.', 'Farm animals are looked after by a farmer.'),
            why: g('Lembu, kambing dan ayam tinggal di ladang. Gajah, harimau dan monyet ada di zoo.', 'Cows, goats and hens live on farms. Elephants, tigers and monkeys are at the zoo.') },
          { type: 'choice', fig: row(['semut'], 'Gambar seekor semut'),
            text: g('Ingat penjodoh bilangan untuk haiwan.', 'Remember the counting word for animals.'),
            ask: g('Pilih yang betul untuk gambar ini.', 'Choose the right words for this picture.'),
            options: ['seekor semut', 'sebiji semut', 'seorang semut'], answer: 0,
            wrong: { 1: g('Semut kecil, tetapi semut bukan benda. Semut ialah haiwan.', 'An ant is small, but it is not a thing. It is an animal.'),
              2: g('Seorang untuk orang. Semut bukan orang.', 'Seorang is for people. An ant is not a person.') },
            hint: g('Adakah semut orang, haiwan atau benda?', 'Is an ant a person, an animal or a thing?'),
            why: g('Seekor semut. Semua haiwan menggunakan seekor, kecil atau besar.', 'Every animal takes seekor, small or big.') },
          { type: 'choice', fig: row(['monyet', 'buah'], 'Seekor monyet dan sebiji pisang'),
            ask: WHICH,
            options: ['Seekor monyet makan pisang.', 'Seekor monkey makan pisang.', 'Sebuah monyet makan pisang.'], answer: 0,
            wrong: { 1: g('Monkey ialah perkataan Inggeris. Dalam ayat Melayu, gunakan nama Melayu.', 'Monkey is an English word. In a Malay sentence, use the Malay name.'),
              2: g('Sebuah untuk benda besar seperti rumah. Monyet ialah haiwan.', 'Sebuah is for big things like a house. A monkey is an animal.') },
            hint: g('Semak nama haiwan dan penjodoh bilangan.', 'Check the animal name and the counting word.'),
            why: g('Seekor monyet makan pisang. Kita menggunakan nama Melayu dan seekor.', 'We use the Malay name and seekor.') },
          { type: 'fill', fig: pic('bhw-zoo', 'Siti di zoo. Ada seekor gajah dan dua ekor monyet.'),
            template: 'Siti melihat seekor {0} dan dua ekor {1}.', bank: ['gajah', 'monyet', 'elephant', 'lembu'], answers: ['gajah', 'monyet'],
            ask: FILL2,
            wrong: { elephant: g('Elephant ialah perkataan Inggeris. Pilih nama Melayu.', 'Elephant is an English word. Choose the Malay name.'),
              lembu: g('Lembu tinggal di ladang. Lihat haiwan di zoo ini.', 'Cows live on farms. Look at the animals at this zoo.'),
              gajah: g('Ada seekor gajah sahaja. Haiwan apakah yang ada dua ekor?', 'There is only one elephant. Which animal is there two of?'),
              monyet: g('Ada dua ekor monyet, bukan seekor. Haiwan apakah yang ada seekor sahaja?', 'There are two monkeys, not one. Which animal is there only one of?') },
            hint: g('Kira setiap haiwan dalam gambar.', 'Count each animal in the picture.'),
            why: g('Siti melihat seekor gajah dan dua ekor monyet.', 'Siti sees one elephant and two monkeys.') },
          { type: 'write', ask: g('Apakah haiwan kegemaran kamu? Habiskan ayat ini.', 'What is your favourite animal? Finish this sentence.'),
            starter: 'Haiwan kegemaran saya ialah', min: 1, need: [ANIMALS],
            needMsg: g('Tulis nama seekor haiwan dalam bahasa Melayu, contohnya kucing.', 'Write the name of an animal in Malay, for example kucing.'),
            endMsg: END, example: 'Haiwan kegemaran saya ialah arnab.',
            hint: g('Pilih satu haiwan yang kamu suka. Tulis namanya dalam bahasa Melayu.', 'Choose an animal you like. Write its name in Malay.'),
            why: g('Nama haiwan ditulis dalam bahasa Melayu, dan ayat berakhir dengan noktah.', 'The animal name is in Malay, and the sentence ends with a full stop.') },
        ],
        takeaways: [
          g('Kita menyebut nama haiwan dalam bahasa Melayu: arnab, bukan rabbit.', 'We say animal names in Malay: arnab, not rabbit.'),
          g('Lembu, kambing dan ayam ada di ladang. Gajah, harimau dan monyet ada di zoo.', 'Cows, goats and hens are on farms. Elephants, tigers and monkeys are at the zoo.'),
          g('Semua haiwan menggunakan seekor: seekor semut, seekor gajah.', 'Every animal takes seekor: one ant, one elephant.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan tiga ekor haiwan dalam bahasa Melayu.', 'In your own words: name three animals in Malay.'),
          ref: g('Kucing, lembu dan gajah ialah haiwan. Kita menyebut seekor kucing.', 'Cats, cows and elephants are animals. We say seekor kucing.') },
      },
      {
        id: 'tempat', title: 'Tempat tinggal', mins: 5,
        goal: g('Padankan haiwan dengan tempat tinggalnya.', 'Match animals to the places where they live.'),
        screens: [
          { type: 'choice', fig: pic('bhw-kolam-kandang', 'Sebuah kolam dengan dua ekor ikan, dan sebuah kandang dengan seekor lembu.'),
            text: g('Lihat gambar. Setiap haiwan ada tempat tinggal.', 'Look at the picture. Every animal has a home.'),
            ask: g('Di manakah ikan tinggal?', 'Where do the fish live?'),
            options: ['di kolam', 'di kandang', 'di rumah'], answer: 0, cols: true,
            wrong: { 1: g('Lembu ada di kandang. Cari ikan dalam gambar.', 'The cow is at the barn. Find the fish in the picture.'),
              2: g('Ikan dalam gambar ini tidak berada di rumah. Cari ikan dalam gambar.', 'The fish in this picture are not in a house. Find the fish in the picture.') },
            hint: g('Cari ikan, kemudian baca nama tempat itu.', 'Find the fish, then read the name of that place.'),
            why: g('Ikan tinggal di kolam. Ikan perlu air.', 'Fish live in the pond. A fish needs water.') },
          { type: 'say', title: 'Tempat tinggal',
            text: g(`Setiap haiwan ada ${term('tempat tinggal')}. Lembu tinggal di kandang. Harimau tinggal di hutan. Ikan tinggal di kolam atau di laut.`, 'Every animal has a home. Cows live in a barn. Tigers live in the forest. Fish live in a pond or the sea.'),
            fig: grid([['kandang', 'lembu, kambing, kuda'], ['hutan', 'harimau, gajah, monyet'], ['kolam', 'ikan, katak'], ['laut', 'ikan']]) },
          { type: 'widget', ask: MAP_ASK,
            widget: { type: 'bhw-peta', animals: ['lembu', 'harimau', 'katak', 'ikan'] },
            hint: g('Fikirkan: adakah haiwan ini perlu air? Adakah ia suka pokok?', 'Think: does this animal need water? Does it like trees?'),
            why: g('Lembu tinggal di kandang. Harimau tinggal di hutan. Katak tinggal di kolam. Ikan tinggal di kolam atau di laut.', 'A cow lives in a barn, a tiger in the forest, a frog in a pond, and a fish in a pond or the sea.') },
          { type: 'say', title: 'Sangkar dan sarang',
            text: g(`Burung di rumah tinggal di dalam ${term('sangkar')}. Burung di pokok tinggal di dalam ${term('sarang')}.`, 'A bird at home lives in a cage. A bird in a tree lives in a nest.'),
            fig: row(['sangkar', 'sarangb'], 'Seekor burung di dalam sangkar dan seekor burung di dalam sarang', ['sangkar', 'sarang']) },
          { type: 'choice', fig: pic('bhw-sangkar', 'Seekor burung di dalam sangkar di rumah Ali.'),
            text: g('Ali ada seekor burung. Burung itu tinggal di rumah Ali.', 'Ali has a bird. The bird lives at Ali’s house.'),
            ask: g('Lihat gambar. Burung Ali tinggal di dalam …', 'Look at the picture. Ali’s bird lives in a …'),
            options: ['sangkar', 'kandang', 'sarang'], answer: 0, cols: true,
            wrong: { 1: g('Kandang untuk haiwan seperti lembu dan kambing. Burung ini tinggal di rumah Ali.', 'A kandang is for animals like cows and goats. This bird lives at Ali’s house.'),
              2: g('Sarang dibuat oleh burung di atas pokok. Burung ini tinggal di rumah Ali.', 'A sarang is made by a bird in a tree. This bird lives at Ali’s house.') },
            hint: g('Lihat tempat burung itu di dalam rumah Ali.', 'Look at where the bird is in Ali’s house.'),
            why: g('Burung Ali tinggal di dalam sangkar. Kandang untuk lembu dan kambing.', 'Ali’s bird lives in a cage. A kandang is for cows and goats.') },
          { type: 'fill', fig: pic('bhw-taman', 'Sebuah taman. Ada sebatang pokok dengan sarang burung.'),
            template: 'Burung itu membuat {0} di atas pokok.', bank: ['sarang', 'sangkar', 'kandang'], answers: ['sarang'],
            ask: g('Lihat pokok dalam gambar. Isi tempat kosong.', 'Look at the tree in the picture. Fill in the gap.'),
            wrong: { sangkar: g('Sangkar dibuat oleh orang, untuk burung di rumah. Burung ini di atas pokok.', 'A sangkar is made by people, for a bird at home. This bird is up a tree.'),
              kandang: g('Kandang untuk haiwan ladang seperti lembu. Burung ini di atas pokok.', 'A kandang is for farm animals like cows. This bird is up a tree.') },
            hint: g('Burung itu membuat rumahnya sendiri di atas pokok.', 'The bird makes its own home in the tree.'),
            why: g('Burung itu membuat sarang di atas pokok.', 'The bird makes a nest in the tree.') },
          { type: 'choice', fig: pic('bhw-hutan', 'Seekor harimau di dalam hutan.'),
            ask: g('“Di manakah harimau tinggal?” Jawapan manakah yang betul?', '“Where does the tiger live?” Which answer is right?'),
            options: ['Harimau tinggal di hutan.', 'Harimau suka makan daging.', 'Harimau tinggal di laut.'], answer: 0,
            wrong: { 1: g('Ayat ini benar, tetapi ia memberitahu makanan harimau. Di manakah bertanya tentang tempat.', 'This is true, but it tells what a tiger eats. Di manakah asks about a place.'),
              2: g('Ayat ini memberitahu tempat, tetapi lihat gambar. Adakah harimau itu di dalam air?', 'This tells a place, but look at the picture. Is the tiger in water?') },
            hint: g('Di manakah bertanya tentang tempat. Lihat gambar.', 'Di manakah asks about a place. Look at the picture.'),
            why: g('Harimau tinggal di hutan. Jawapan untuk di manakah ialah satu tempat.', 'The tiger lives in the forest. The answer to di manakah is a place.') },
          { type: 'widget', fig: row(['katak'], 'Gambar seekor katak'),
            ask: g('Kamu mahu tahu tempat tinggal katak. Susun soalan kamu.', 'You want to know where a frog lives. Put your question in order.'),
            widget: { type: 'build', words: ['Di manakah', 'katak', 'tinggal', '?'], extra: ['Apakah', '.'],
              hint: g('Mulakan dengan kata tanya.', 'Start with the question word.'),
              wrong: { Apakah: g('Apakah bertanya tentang benda. Kamu mahu tahu tempat.', 'Apakah asks about a thing. You want to know a place.'),
                '.': g('Noktah untuk ayat yang memberitahu. Ayat ini bertanya.', 'A full stop is for a telling sentence. This one asks.') } },
            why: g('Di manakah katak tinggal? Di manakah bertanya tentang tempat, dan soalan berakhir dengan tanda soal.', 'Di manakah asks about a place, and a question ends with a question mark.') },
          { type: 'write', fig: pic('bhw-kambing', 'Seekor kambing makan rumput di sebelah kandang.'),
            ask: g('Ali bertanya, “Di manakah kambing tinggal?” Lihat gambar. Tulis jawapannya.', 'Ali asks, “Where does the goat live?” Look at the picture. Write the answer.'),
            min: 3, need: ['kambing', ['kandang', 'ladang']],
            needMsg: g('Mulakan dengan kambing, kemudian tulis tempatnya. Lihat gambar.', 'Start with kambing, then write the place. Look at the picture.'),
            endMsg: END, example: 'Kambing tinggal di kandang.',
            hint: g('Jawab dengan satu ayat: nama haiwan, tinggal di, dan tempatnya.', 'Answer with one sentence: the animal, lives in, and the place.'),
            why: g('Kambing tinggal di kandang. Jawapan memberitahu tempat.', 'The goat lives in a barn. The answer tells a place.') },
        ],
        takeaways: [
          g('Lembu, kambing dan kuda tinggal di kandang. Harimau, gajah dan monyet tinggal di hutan.', 'Cows, goats and horses live in a barn. Tigers, elephants and monkeys live in the forest.'),
          g('Ikan tinggal di kolam atau di laut. Katak tinggal di kolam.', 'Fish live in a pond or the sea. Frogs live in a pond.'),
          g('Burung di rumah tinggal di dalam sangkar. Burung di pokok tinggal di dalam sarang.', 'A bird at home lives in a cage. A bird in a tree lives in a nest.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah beza antara sangkar dan sarang?', 'In your own words: what is the difference between a sangkar and a sarang?'),
          ref: g('Sangkar dibuat oleh orang untuk burung di rumah. Sarang dibuat oleh burung di atas pokok.', 'People make a cage for a bird at home. A bird makes a nest in a tree.') },
      },
      {
        id: 'gerak', title: 'Bergerak dan makan', mins: 5,
        goal: g('Katakan cara haiwan bergerak dan apa yang haiwan makan.', 'Say how animals move and what they eat.'),
        screens: [
          { type: 'choice', fig: pic('bhw-gerak', 'Seekor burung terbang di langit. Seekor ikan berenang di dalam air.'),
            ask: g('Lihat gambar. Bagaimanakah burung itu bergerak?', 'Look at the picture. How does the bird move?'),
            options: ['terbang', 'berenang', 'berjalan'], answer: 0, cols: true,
            wrong: { 1: g('Berenang ditulis di sebelah ikan. Sekarang lihat burung.', 'Berenang is written next to the fish. Now look at the bird.'),
              2: g('Burung ini tidak di atas tanah. Lihat perkataan di sebelah burung.', 'This bird is not on the ground. Look at the word next to the bird.') },
            hint: g('Baca perkataan di sebelah burung.', 'Read the word next to the bird.'),
            why: g('Burung itu terbang di langit. Ikan itu berenang di dalam air.', 'The bird flies in the sky. The fish swims in the water.') },
          { type: 'say', title: 'Cara bergerak',
            text: g(`Haiwan ${term('bergerak')} dengan cara yang berbeza. Burung terbang. Ikan berenang. Arnab melompat. Semut merayap.`, 'Animals move in different ways. Birds fly. Fish swim. Rabbits hop. Ants crawl.'),
            fig: grid([['terbang', 'burung'], ['berenang', 'ikan, itik'], ['berjalan', 'lembu, ayam'], ['berlari', 'kuda, harimau'], ['melompat', 'arnab, katak'], ['merayap', 'semut']]) },
          { type: 'sort', ask: g('Terbang atau berenang?', 'Fly or swim?'), bins: ['terbang', 'berenang'],
            items: [['burung', 0], ['ikan', 1], ['lebah', 0], ['itik', 1], ['nyamuk', 0]],
            hint: g('Adakah haiwan ini biasanya bergerak di udara, atau di dalam air?', 'Does this animal usually move in the air, or in water?'),
            why: g('Burung, lebah dan nyamuk terbang. Ikan dan itik berenang.', 'Birds, bees and mosquitoes fly. Fish and ducks swim.') },
          { type: 'choice', fig: row(['ikan'], 'Gambar seekor ikan di dalam air'),
            ask: WHICH,
            options: ['Ikan itu berenang di dalam kolam.', 'Ikan itu terbang di dalam kolam.', 'Ikan itu berjalan di dalam kolam.'], answer: 0,
            wrong: { 1: g('Terbang ialah cara burung bergerak di langit. Ikan ada di dalam air.', 'Terbang is how birds move in the sky. A fish is in water.'),
              2: g('Berjalan memerlukan kaki. Ikan tidak ada kaki.', 'Walking needs legs. A fish has no legs.') },
            hint: g('Ikan ada sirip, bukan sayap atau kaki.', 'A fish has fins, not wings or legs.'),
            why: g('Ikan itu berenang di dalam kolam. Ikan berenang, burung terbang.', 'Fish swim; birds fly.') },
          { type: 'fill', fig: pic('bhw-lompat', 'Seekor arnab melompat di atas rumput.'),
            template: 'Arnab itu {0} di atas rumput.', bank: ['melompat', 'terbang', 'merayap'], answers: ['melompat'],
            ask: FILL,
            wrong: { terbang: g('Arnab tidak ada sayap. Lihat garis yang melengkung dalam gambar.', 'A rabbit has no wings. Look at the curved line in the picture.'),
              merayap: g('Merayap ialah cara semut bergerak, rapat ke tanah. Lihat garis dalam gambar.', 'Merayap is how an ant moves, close to the ground. Look at the line in the picture.') },
            hint: g('Lihat garis yang melengkung di belakang arnab.', 'Look at the curved line behind the rabbit.'),
            why: g('Arnab itu melompat di atas rumput.', 'The rabbit hops on the grass.') },
          { type: 'choice', fig: pic('bhw-rumput', 'Seekor lembu makan rumput.'),
            text: g('Haiwan juga perlu makan.', 'Animals need to eat too.'),
            ask: g('Apakah makanan lembu?', 'What does a cow eat?'),
            options: ['rumput', 'daging', 'biji'], answer: 0, cols: true,
            wrong: { 1: g('Lihat gambar. Apakah yang ada di mulut lembu?', 'Look at the picture. What is at the cow’s mouth?'),
              2: g('Biji sangat kecil. Lihat apa yang ada di mulut lembu.', 'Seeds are very small. Look at what is at the cow’s mouth.') },
            hint: g('Lihat apa yang ada di bawah kepala lembu.', 'Look at what is under the cow’s head.'),
            why: g('Lembu makan rumput. Rumput ialah makanan lembu.', 'Grass is the cow’s food.') },
          { type: 'say', title: 'Makanan haiwan',
            text: g(`${term('Makanan')} haiwan berbeza. Lembu makan rumput. Kucing makan ikan. Harimau makan daging.`, 'Animals eat different food. Cows eat grass. Cats eat fish. Tigers eat meat.'),
            fig: grid([['rumput', 'lembu, kambing, kuda'], ['daging', 'harimau'], ['ikan', 'kucing'], ['biji', 'ayam, burung'], ['buah', 'monyet'], ['daun', 'gajah']]) },
          { type: 'fill', fig: pic('bhw-makan', 'Seekor monyet makan pisang. Seekor ayam makan biji.'),
            template: 'Monyet makan {0}. Ayam makan {1}.', bank: ['buah', 'biji', 'daging', 'rumput'], answers: ['buah', 'biji'],
            ask: FILL2,
            wrong: { daging: g('Daging ialah makanan harimau. Lihat makanan dalam gambar.', 'Meat is a tiger’s food. Look at the food in the picture.'),
              rumput: g('Rumput ialah makanan lembu. Lihat makanan dalam gambar.', 'Grass is a cow’s food. Look at the food in the picture.'),
              buah: g('Ayam itu tidak makan buah. Lihat di bawah paruh ayam.', 'The hen is not eating fruit. Look under the hen’s beak.'),
              biji: g('Monyet itu memegang sesuatu yang panjang dan kuning. Lihat tangannya.', 'The monkey holds something long and yellow. Look at its hand.') },
            hint: g('Lihat apa yang dimakan oleh setiap haiwan.', 'Look at what each animal is eating.'),
            why: g('Monyet makan buah, seperti pisang. Ayam makan biji.', 'Monkeys eat fruit, like bananas. Hens eat seeds.') },
          { type: 'multi', fig: pic('bhw-itik', 'Seekor itik berjalan di atas tanah. Seekor itik berenang di dalam kolam.'),
            ask: g('Lihat gambar. Bagaimanakah itik bergerak? Pilih dua jawapan.', 'Look at the picture. How does a duck move? Choose two answers.'),
            options: ['berjalan', 'berenang', 'merayap'], answers: [0, 1], cols: true,
            hint: g('Lihat itik di atas tanah dan itik di dalam air.', 'Look at the duck on land and the duck in the water.'),
            why: g('Itik berjalan di atas tanah dan berenang di dalam air.', 'A duck walks on land and swims in water.') },
        ],
        takeaways: [
          g('Burung terbang. Ikan berenang. Arnab melompat. Semut merayap.', 'Birds fly. Fish swim. Rabbits hop. Ants crawl.'),
          g('Ikan tidak terbang. Ikan berenang di dalam air.', 'Fish do not fly. Fish swim in water.'),
          g('Lembu makan rumput. Harimau makan daging. Ayam makan biji.', 'Cows eat grass. Tigers eat meat. Hens eat seeds.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah ikan bergerak, dan mengapa ia tidak terbang?', 'In your own words: how does a fish move, and why does it not fly?'),
          ref: g('Ikan berenang di dalam air. Ikan tidak ada sayap, jadi ia tidak terbang.', 'A fish swims in water. It has no wings, so it does not fly.') },
      },
      {
        id: 'cerita', title: 'Bercerita tentang haiwan', mins: 5,
        goal: g('Tulis ayat tentang haiwan, dan tanya serta jawab soalan tentangnya.', 'Write a sentence about an animal, and ask and answer questions about it.'),
        screens: [
          { type: 'choice', fig: pic('bhw-kerusi', 'Seekor kucing hitam duduk di atas kerusi.'),
            ask: g('Ayat manakah yang sesuai dengan gambar?', 'Which sentence matches the picture?'),
            options: ['Seekor kucing hitam duduk di atas kerusi.', 'Seekor kucing putih duduk di atas kerusi.', 'Seekor kucing hitam duduk di bawah kerusi.'], answer: 0,
            wrong: { 1: g('Lihat warna kucing itu sekali lagi.', 'Look at the colour of the cat again.'),
              2: g('Lihat tempat kucing itu. Adakah ia di bawah kerusi?', 'Look at where the cat is. Is it under the chair?') },
            hint: g('Lihat warna kucing dan tempat kucing itu.', 'Look at the colour of the cat and where it is.'),
            why: g('Kucing itu hitam, dan ia duduk di atas kerusi.', 'The cat is black, and it sits on the chair.') },
          { type: 'say', title: 'Ayat tentang haiwan',
            text: g('Mulakan dengan seekor. Kemudian tulis nama haiwan. Kata adjektif datang selepas nama haiwan.', 'Start with seekor. Then write the animal’s name. The describing word comes after the animal’s name.'),
            fig: parts([['penjodoh bilangan', 'Seekor'], ['nama haiwan', 'kucing'], ['kata adjektif', 'hitam', true], ['kata kerja', 'duduk']]) },
          { type: 'choice', fig: row(['arnab', 'sayur'], 'Seekor arnab putih dan sebatang lobak merah'),
            ask: WHICH,
            options: ['Seekor arnab putih makan sayur.', 'Seekor putih arnab makan sayur.', 'Sebiji arnab putih makan sayur.'], answer: 0,
            wrong: { 1: g('Putih datang sebelum arnab dalam ayat ini. Semak susunannya.', 'Putih comes before arnab in this sentence. Check the order.'),
              2: g('Sebiji untuk benda kecil yang bulat. Arnab ialah haiwan.', 'Sebiji is for small round things. A rabbit is an animal.') },
            hint: g('Semak penjodoh bilangan, dan susunan arnab dan putih.', 'Check the counting word, and the order of arnab and putih.'),
            why: g('Seekor arnab putih. Kata adjektif putih datang selepas arnab.', 'The describing word putih comes after arnab.') },
          { type: 'widget', fig: pic('bhw-langit', 'Seekor burung biru terbang di langit.'),
            ask: g('Susun perkataan untuk bercerita tentang gambar.', 'Put the words in order to tell about the picture.'),
            widget: { type: 'build', words: ['Seekor', 'burung', 'biru', 'terbang', 'di langit', '.'], extra: ['Sebuah'], hint: ADJ_AFTER,
              wrong: { Sebuah: g('Sebuah untuk benda besar seperti rumah. Burung ialah haiwan.', 'Sebuah is for big things like a house. A bird is an animal.') } },
            why: g('Seekor burung biru terbang di langit.', 'A blue bird flies in the sky.') },
          { type: 'write', fig: pic('bhw-taman', 'Sebuah taman. Seekor kucing putih tidur di bawah pokok. Dua ekor burung biru terbang.'),
            ask: g('Lihat gambar taman. Tulis satu ayat tentang seekor haiwan. Gunakan seekor dan satu kata adjektif.', 'Look at the garden picture. Write a sentence about one animal. Use seekor and a describing word.'),
            min: 4, need: ['seekor', ANIMALS, ADJ],
            needMsg: g('Gunakan seekor, nama haiwan dan satu kata adjektif, seperti warna atau saiz.', 'Use seekor, an animal name and a describing word, such as a colour or a size.'),
            endMsg: END, example: 'Seekor kucing putih tidur di bawah pokok.',
            hint: g('Pilih satu haiwan. Apakah warnanya? Apakah yang ia lakukan?', 'Choose one animal. What colour is it? What is it doing?'),
            why: g('Ayat yang baik ada seekor, nama haiwan dan kata adjektif selepas nama itu.', 'A good sentence has seekor, the animal’s name and a describing word after it.') },
          { type: 'say', title: 'Bertanya dan menjawab',
            text: g('Apakah bertanya tentang benda, seperti makanan. Di manakah bertanya tentang tempat.', 'Apakah asks about a thing, such as food. Di manakah asks about a place.'),
            fig: qa([[`${k('Apakah')} makanan arnab?`, 'Arnab makan sayur.'], [`${k('Di manakah')} ikan tinggal?`, 'Ikan tinggal di kolam.']]) },
          { type: 'choice', fig: pic('bhw-kambing', 'Seekor kambing makan rumput di sebelah kandang.'),
            ask: g('“Apakah makanan kambing?” Jawapan manakah yang betul?', '“What does a goat eat?” Which answer is right?'),
            options: ['Kambing makan rumput.', 'Kambing tinggal di kandang.', 'Kambing makan daging.'], answer: 0,
            wrong: { 1: g('Ayat ini benar, tetapi ia memberitahu tempat. Soalan ini bertanya tentang makanan.', 'This is true, but it tells a place. The question asks about food.'),
              2: g('Lihat gambar. Adakah kambing itu makan daging?', 'Look at the picture. Is the goat eating meat?') },
            hint: g('Soalan ini bertanya tentang makanan. Lihat gambar.', 'The question asks about food. Look at the picture.'),
            why: g('Kambing makan rumput. Soalan ini bertanya tentang makanan kambing.', 'The question asks about the goat’s food.') },
          { type: 'choice', fig: row(['sarangb'], 'Seekor burung di dalam sarang'),
            ask: g('Jawapannya ialah “Burung itu tinggal di dalam sarang.” Apakah soalannya?', 'The answer is “The bird lives in a nest.” What was the question?'),
            options: ['Di manakah burung itu tinggal?', 'Apakah makanan burung itu?', 'Apakah warna burung itu?'], answer: 0,
            wrong: { 1: g('Soalan ini bertanya tentang makanan. Jawapannya memberitahu tempat.', 'This question asks about food. The answer tells a place.'),
              2: g('Soalan ini bertanya tentang warna. Jawapannya memberitahu tempat.', 'This question asks about colour. The answer tells a place.') },
            hint: g('Jawapan ini memberitahu tempat. Kata tanya manakah bertanya tentang tempat?', 'This answer tells a place. Which question word asks about a place?'),
            why: g('Di manakah burung itu tinggal? Di manakah bertanya tentang tempat.', 'Di manakah asks about a place.') },
          { type: 'write', fig: pic('bhw-zoo', 'Siti di zoo. Ada seekor gajah dan dua ekor monyet.'),
            ask: g('Lihat gambar zoo. Tulis satu soalan tentang seekor haiwan di situ. Mulakan dengan Apakah atau Di manakah.', 'Look at the zoo picture. Write a question about one animal there. Start with Apakah or Di manakah.'),
            min: 3, end: '?', need: [['apakah', 'manakah'], ANIMALS],
            needMsg: g('Mulakan dengan Apakah atau Di manakah, dan tulis nama seekor haiwan.', 'Start with Apakah or Di manakah, and write the name of an animal.'),
            endMsg: g('Bagaimanakah soalan berakhir? Lihat hujung soalan kamu.', 'How does a question end? Look at the end of your question.'),
            example: 'Di manakah gajah tinggal?',
            hint: g('Kamu boleh bertanya tentang makanan atau tempat tinggal haiwan itu.', 'You can ask about the animal’s food or its home.'),
            why: g('Soalan yang baik bermula dengan kata tanya dan berakhir dengan tanda soal.', 'A good question starts with a question word and ends with a question mark.') },
        ],
        takeaways: [
          g('Ayat tentang haiwan: seekor, nama haiwan, kemudian kata adjektif. Seekor kucing hitam.', 'A sentence about an animal: seekor, the animal’s name, then the describing word.'),
          g('Apakah bertanya tentang benda, seperti makanan. Di manakah bertanya tentang tempat.', 'Apakah asks about a thing, such as food. Di manakah asks about a place.'),
          g('Soalan berakhir dengan tanda soal. Jawapan berakhir dengan noktah.', 'A question ends with a question mark. An answer ends with a full stop.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu menulis ayat tentang seekor arnab putih?', 'In your own words: how do you write a sentence about a white rabbit?'),
          ref: g('Saya mulakan dengan seekor, kemudian arnab, kemudian putih. Seekor arnab putih makan sayur.', 'I start with seekor, then arnab, then putih.') },
      },
    ],
    keyIdeas: [
      { id: 'nama', text: g('Kita menyebut nama haiwan dalam bahasa Melayu, dengan seekor: seekor arnab, seekor gajah.', 'We say animal names in Malay, with seekor: one rabbit, one elephant.'),
        say: g('Namakan tiga ekor haiwan dalam bahasa Melayu.', 'Name three animals in Malay.') },
      { id: 'tempat', text: g('Setiap haiwan ada tempat tinggal. Lembu tinggal di kandang. Harimau tinggal di hutan. Ikan tinggal di kolam atau di laut.', 'Every animal has a home: a cow in a barn, a tiger in the forest, a fish in a pond or the sea.'),
        say: g('Di manakah lembu, harimau dan ikan tinggal?', 'Where do cows, tigers and fish live?'),
        fig: { type: 'bhw-peta', animals: ['lembu', 'kambing', 'harimau', 'monyet', 'ikan', 'katak'], alt: 'Peta tempat tinggal haiwan' } },
      { id: 'burung', text: g('Burung di rumah tinggal di dalam sangkar. Burung di pokok tinggal di dalam sarang.', 'A bird at home lives in a cage. A bird in a tree lives in a nest.'),
        say: g('Apakah beza antara sangkar dan sarang?', 'What is the difference between a sangkar and a sarang?') },
      { id: 'gerak', text: g('Haiwan bergerak dengan cara yang berbeza: burung terbang, ikan berenang, arnab melompat, semut merayap.', 'Animals move in different ways: birds fly, fish swim, rabbits hop, ants crawl.'),
        say: g('Bagaimanakah burung, ikan dan arnab bergerak?', 'How do birds, fish and rabbits move?') },
      { id: 'makan', text: g('Lembu makan rumput. Kucing makan ikan. Harimau makan daging. Ayam makan biji.', 'Cows eat grass. Cats eat fish. Tigers eat meat. Hens eat seeds.'),
        say: g('Apakah makanan lembu dan harimau?', 'What do cows and tigers eat?') },
      { id: 'ayat', text: g('Kata adjektif datang selepas nama haiwan: seekor kucing hitam.', 'The describing word comes after the animal’s name: a black cat.'),
        say: g('Adakah kata adjektif datang sebelum atau selepas nama haiwan?', 'Does the describing word come before or after the animal’s name?') },
      { id: 'tanya', text: g('Apakah bertanya tentang benda, seperti makanan. Di manakah bertanya tentang tempat.', 'Apakah asks about a thing, such as food. Di manakah asks about a place.'),
        say: g('Kata tanya manakah bertanya tentang tempat tinggal haiwan?', 'Which question word asks about an animal’s home?') },
    ],
    glossary: [
      { term: 'haiwan', def: g('Kucing, burung dan ikan ialah haiwan.', 'Animal. Cats, birds and fish are animals.') },
      { term: 'tempat tinggal', def: g('Tempat haiwan atau orang hidup. Tempat tinggal lembu ialah kandang.', 'Home: the place where an animal or a person lives.') },
      { term: 'kandang', def: g('Tempat tinggal lembu, kambing dan kuda.', 'A barn or pen for farm animals such as cows, goats and horses.') },
      { term: 'sangkar', def: g('Tempat tinggal burung di rumah. Orang membuat sangkar.', 'A cage for a bird at home. People make it.') },
      { term: 'sarang', def: g('Rumah yang dibuat oleh burung di atas pokok.', 'A nest: the home a bird makes in a tree.') },
      { term: 'makanan', def: g('Benda yang dimakan. Rumput ialah makanan lembu.', 'Food: what is eaten. Grass is a cow’s food.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'nama', fig: row(['harimau'], 'Gambar seekor harimau'),
        ask: g('Apakah nama haiwan ini dalam bahasa Melayu?', 'What is this animal called in Malay?'),
        options: ['harimau', 'tiger', 'kucing'], answer: 0, cols: true,
        wrong: { 1: g('Tiger ialah perkataan Inggeris.', 'Tiger is an English word.'),
          2: g('Kucing kecil dan tinggal di rumah. Haiwan ini besar dan ada belang.', 'A cat is small and lives at home. This animal is big and has stripes.') },
        why: g('Ini seekor harimau. Harimau besar dan ada belang hitam.', 'This is a tiger, big with black stripes.') },
      { type: 'fill', lesson: 'nama', fig: row(['lembu', 'lembu', 'lembu'], 'Gambar tiga ekor lembu'),
        template: 'Ada tiga {0} lembu di ladang.', bank: ['ekor', 'seekor', 'buah'], answers: ['ekor'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. There are three cows on the farm.'),
        wrong: { seekor: g('Se bermaksud satu. Kira lembu dalam gambar.', 'Se means one. Count the cows in the picture.'),
          buah: g('Buah untuk benda besar seperti rumah. Lembu ialah haiwan.', 'Buah is for big things like a house. A cow is an animal.') },
        why: g('Ada tiga ekor lembu di ladang. Untuk lebih daripada satu, kita buang se.', 'For more than one, we drop se.') },
      { type: 'fill', lesson: 'tempat', fig: row(['sangkar'], 'Seekor burung di dalam sangkar'),
        template: 'Burung saya tinggal di dalam {0} di rumah.', bank: ['sangkar', 'kandang', 'kolam'], answers: ['sangkar'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. My bird lives in a … at home.'),
        wrong: { kandang: g('Kandang untuk haiwan ladang seperti lembu dan kambing.', 'A kandang is for farm animals like cows and goats.'),
          kolam: g('Kolam ada air, untuk ikan dan katak.', 'A pond has water, for fish and frogs.') },
        why: g('Burung saya tinggal di dalam sangkar. Sangkar untuk burung di rumah.', 'A cage is for a bird at home.') },
      { type: 'widget', lesson: 'tempat', ask: MAP_ASK,
        widget: { type: 'bhw-peta', animals: ['kambing', 'monyet', 'ikan'] },
        why: g('Kambing tinggal di kandang. Monyet tinggal di hutan. Ikan tinggal di kolam atau di laut.', 'A goat lives in a barn, a monkey in the forest, and a fish in a pond or the sea.') },
      { type: 'choice', lesson: 'gerak', fig: row(['ikan'], 'Gambar seekor ikan di dalam air'),
        ask: g('Bagaimanakah ikan bergerak?', 'How does a fish move?'),
        options: ['berenang', 'terbang', 'merayap'], answer: 0, cols: true,
        wrong: { 1: g('Terbang ialah cara burung bergerak. Ikan ada di dalam air.', 'Terbang is how birds move. A fish is in water.'),
          2: g('Merayap ialah cara semut bergerak di atas tanah.', 'Merayap is how an ant moves on the ground.') },
        why: g('Ikan berenang di dalam air.', 'A fish swims in water.') },
      { type: 'choice', lesson: 'gerak', fig: row(['harimau'], 'Gambar seekor harimau'),
        ask: g('Apakah makanan harimau?', 'What does a tiger eat?'),
        options: ['daging', 'rumput', 'biji'], answer: 0, cols: true,
        wrong: { 1: g('Rumput ialah makanan lembu dan kambing.', 'Grass is food for cows and goats.'),
          2: g('Biji ialah makanan ayam dan burung.', 'Seeds are food for hens and birds.') },
        why: g('Harimau makan daging.', 'A tiger eats meat.') },
      { type: 'widget', lesson: 'cerita', fig: pic('bhw-katak', 'Seekor katak hijau melompat.'),
        ask: g('Susun perkataan untuk bercerita tentang katak ini.', 'Put the words in order to tell about this frog.'),
        widget: { type: 'build', words: ['Seekor', 'katak', 'hijau', 'melompat', '.'], extra: ['Sebiji'], hint: ADJ_AFTER,
          wrong: { Sebiji: g('Sebiji untuk benda kecil yang bulat. Katak ialah haiwan.', 'Sebiji is for small round things. A frog is an animal.') } },
        why: g('Seekor katak hijau melompat. Kata adjektif hijau datang selepas katak.', 'The describing word hijau comes after katak.') },
      { type: 'choice', lesson: 'cerita',
        ask: g('“Di manakah gajah itu tinggal?” Jawapan manakah yang betul?', '“Where does the elephant live?” Which answer is right?'),
        options: ['Gajah itu tinggal di hutan.', 'Gajah itu makan daun pokok.', 'Gajah itu tinggal di laut.'], answer: 0,
        wrong: { 1: g('Ayat ini memberitahu makanan gajah. Di manakah bertanya tentang tempat.', 'This tells what the elephant eats. Di manakah asks about a place.'),
          2: g('Gajah tidak tinggal di dalam air laut.', 'An elephant does not live in the sea.') },
        why: g('Gajah itu tinggal di hutan. Jawapan untuk di manakah ialah satu tempat.', 'The answer to di manakah is a place.') },
    ],
    explain: [
      { q: g('Ali menulis, “Ikan itu terbang di dalam kolam.” Apakah yang salah? Mengapa?',
        'Ali writes, “The fish flies in the pond.” What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Terbang tidak betul untuk ikan.', 'Terbang (fly) is wrong for a fish.'),
          g('Ikan berenang di dalam air. Ikan ada sirip, bukan sayap.', 'A fish swims in water. It has fins, not wings.'),
          g('Ayat yang betul ialah “Ikan itu berenang di dalam kolam.”', 'The right sentence is “Ikan itu berenang di dalam kolam.”')],
        model: g('Ayat itu salah kerana ikan tidak terbang. Ikan berenang di dalam air. Ayat yang betul ialah “Ikan itu berenang di dalam kolam.”',
          'It is wrong because a fish does not fly. A fish swims in water. The right sentence is “Ikan itu berenang di dalam kolam.”') },
      { q: g('Siti berkata, “Burung saya tinggal di dalam kandang.” Adakah ayat ini betul? Mengapa?',
        'Siti says, “My bird lives in a kandang.” Is this right? Why? You may answer in Malay or English.'),
        points: [g('Ayat itu tidak betul.', 'The sentence is not right.'),
          g('Burung di rumah tinggal di dalam sangkar.', 'A bird at home lives in a sangkar (cage).'),
          g('Kandang untuk haiwan ladang seperti lembu, kambing dan kuda.', 'A kandang is for farm animals such as cows, goats and horses.')],
        model: g('Ayat itu tidak betul. Burung di rumah tinggal di dalam sangkar. Kandang untuk lembu, kambing dan kuda. Siti patut berkata, “Burung saya tinggal di dalam sangkar.”',
          'It is not right. A bird at home lives in a cage. A kandang is for cows, goats and horses. Siti should say, “My bird lives in a sangkar.”') },
    ],
    simulate: [
      { title: 'Peta haiwan',
        intro: g('Tekan seekor haiwan, kemudian tekan tempat tinggalnya. Dengar ayatnya.', 'Tap an animal, then tap its home. Listen to the sentence.'),
        widget: { type: 'bhw-peta', animals: ['lembu', 'harimau', 'ikan', 'kambing', 'monyet', 'katak', 'kuda', 'gajah'] },
        prompts: [g('Ikan boleh tinggal di dua tempat. Di manakah?', 'A fish can live in two places. Where are they?'),
          g('Letakkan katak di laut. Apakah yang berlaku?', 'Put the frog in the sea. What happens?'),
          g('Haiwan manakah yang tinggal di hutan?', 'Which animals live in the forest?')] },
      { title: 'Bagaimanakah haiwan bergerak?',
        intro: g('Pilih cara setiap haiwan bergerak.', 'Choose how each animal moves.'),
        screens: [
          { type: 'choice', fig: pic('bhw-langit', 'Seekor burung terbang di langit.'),
            ask: g('Bagaimanakah burung bergerak di langit?', 'How does a bird move in the sky?'),
            options: ['terbang', 'berenang', 'merayap'], answer: 0, cols: true,
            wrong: { 1: g('Berenang ialah cara ikan bergerak di dalam air.', 'Berenang is how a fish moves in water.'),
              2: g('Merayap ialah cara semut bergerak di atas tanah.', 'Merayap is how an ant moves on the ground.') },
            why: g('Burung terbang di langit.', 'A bird flies in the sky.') },
          { type: 'choice', fig: row(['semut'], 'Gambar seekor semut'),
            ask: g('Bagaimanakah semut bergerak?', 'How does an ant move?'),
            options: ['merayap', 'terbang', 'berenang'], answer: 0, cols: true,
            wrong: { 1: g('Semut ini tidak ada sayap.', 'This ant has no wings.'),
              2: g('Semut ini tidak di dalam air.', 'This ant is not in water.') },
            why: g('Semut merayap di atas tanah.', 'An ant crawls on the ground.') },
          { type: 'choice', fig: row(['kuda'], 'Gambar seekor kuda'),
            ask: g('Kuda bergerak dengan laju. Apakah perkataannya?', 'A horse moves fast. What is the word?'),
            options: ['berlari', 'berenang', 'merayap'], answer: 0, cols: true,
            wrong: { 1: g('Berenang untuk haiwan di dalam air. Kuda di atas tanah.', 'Berenang is for animals in water. A horse is on land.'),
              2: g('Merayap perlahan dan rapat ke tanah. Kuda laju.', 'Merayap is slow and close to the ground. A horse is fast.') },
            why: g('Kuda berlari dengan laju.', 'A horse runs fast.') },
          { type: 'choice', fig: pic('bhw-katak', 'Seekor katak hijau melompat.'),
            ask: g('Lihat gambar. Bagaimanakah katak itu bergerak?', 'Look at the picture. How does the frog move?'),
            options: ['melompat', 'terbang', 'merayap'], answer: 0, cols: true,
            wrong: { 1: g('Katak tidak ada sayap. Lihat garis yang melengkung.', 'A frog has no wings. Look at the curved line.'),
              2: g('Merayap rapat ke tanah. Lihat garis yang melengkung.', 'Merayap stays close to the ground. Look at the curved line.') },
            why: g('Katak itu melompat.', 'The frog jumps.') },
          { type: 'choice', fig: row(['itikAir'], 'Seekor itik di dalam air'),
            ask: g('Itik ini di dalam kolam. Bagaimanakah ia bergerak?', 'This duck is in the pond. How does it move?'),
            options: ['berenang', 'berlari', 'merayap'], answer: 0, cols: true,
            wrong: { 1: g('Itik ini tidak di atas tanah. Ia di dalam air.', 'This duck is not on land. It is in the water.'),
              2: g('Merayap ialah cara semut bergerak. Itik ini di dalam air.', 'Merayap is how an ant moves. This duck is in the water.') },
            why: g('Itik berenang di dalam kolam.', 'A duck swims in the pond.') },
        ] },
      { title: 'Apakah makanan haiwan?',
        intro: g('Pilih makanan setiap haiwan.', 'Choose each animal’s food.'),
        screens: [
          { type: 'fill', fig: row(['kucing'], 'Gambar seekor kucing'), template: 'Kucing makan {0}.', bank: ['ikan', 'rumput', 'daun'], answers: ['ikan'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { rumput: g('Rumput ialah makanan lembu.', 'Grass is a cow’s food.'), daun: g('Daun ialah makanan gajah.', 'Leaves are an elephant’s food.') },
            why: g('Kucing makan ikan.', 'A cat eats fish.') },
          { type: 'fill', fig: row(['kambing'], 'Gambar seekor kambing'), template: 'Kambing makan {0}.', bank: ['rumput', 'daging', 'biji'], answers: ['rumput'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { daging: g('Daging ialah makanan harimau.', 'Meat is a tiger’s food.'), biji: g('Biji ialah makanan ayam.', 'Seeds are a hen’s food.') },
            why: g('Kambing makan rumput.', 'A goat eats grass.') },
          { type: 'fill', fig: row(['monyet'], 'Gambar seekor monyet'), template: 'Monyet makan {0}.', bank: ['buah', 'daging', 'rumput'], answers: ['buah'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { daging: g('Daging ialah makanan harimau.', 'Meat is a tiger’s food.'), rumput: g('Rumput ialah makanan lembu.', 'Grass is a cow’s food.') },
            why: g('Monyet makan buah, seperti pisang.', 'A monkey eats fruit, like bananas.') },
          { type: 'fill', fig: row(['gajah'], 'Gambar seekor gajah'), template: 'Gajah makan {0}.', bank: ['daun', 'ikan', 'biji'], answers: ['daun'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { ikan: g('Ikan ialah makanan kucing.', 'Fish is a cat’s food.'), biji: g('Biji ialah makanan ayam.', 'Seeds are a hen’s food.') },
            why: g('Gajah makan daun.', 'An elephant eats leaves.') },
          { type: 'fill', fig: row(['ayam'], 'Gambar seekor ayam'), template: 'Ayam makan {0}.', bank: ['biji', 'daging', 'daun'], answers: ['biji'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { daging: g('Daging ialah makanan harimau.', 'Meat is a tiger’s food.'), daun: g('Daun ialah makanan gajah.', 'Leaves are an elephant’s food.') },
            why: g('Ayam makan biji.', 'A hen eats seeds.') },
        ] },
    ],
  });
})();
