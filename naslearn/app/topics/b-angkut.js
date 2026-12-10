/* NasLearn · Malay · Pengangkutan (Primary 2 kosa kata)
   Transport and keeping safe on the road.
   Vehicles and their Malay names: bas, kereta, teksi, van, lori, motosikal,
   basikal on the road; kereta api and MRT (as Singapore says it) on the
   landasan; kapal, feri and bot at sea; kapal terbang in the air. Darat,
   laut and udara as the three places vehicles move. Sebuah for vehicles
   (sebuah bas, tiga buah lori). Naik with ke and dari for a journey (Saya
   naik bas ke sekolah. Ayah naik MRT dari rumah ke pejabat.), asking and
   answering with Bagaimanakah and Ke manakah. Keeping safe: lintasan
   pejalan kaki, lampu isyarat (merah berhenti, hijau jalan), jejantas,
   tali pinggang keledar and topi keledar, with sila and jangan on road
   signs.
   Linked, not retaught: b-bilangan (sebuah, se dropped after a number),
   b-sendi (ke for the place we go to, dari for where we start, di for
   where we are), b-tanya (bagaimana asks about the way), b-perintah (sila
   and jangan on signs, jangan not tidak). Menunggang basikal as in
   b-kerja.
   Real mistakes worked on: an English word in place of the Malay one (car,
   bus, lorry, plane, train, motorcycle); seekor or sebatang for a vehicle,
   and sebuah kept after a number; di for a direction (naik bas di sekolah);
   kapal and kapal terbang mixed up, and a vehicle in the wrong place;
   crossing when the light is red, or behind a bus; topi keledar in a car.
   Left out: pemandu and juruterbang (not sure they are P2 words), tambang,
   menyeberang as a taught word, lapangan terbang and pelabuhan as taught
   words (they name scenes only), counting the MRT with a counting word,
   reduplicated words (berhati with its hyphen, kanak). The boat to Pulau
   Ubin is really a small bot; the journey uses feri, as the brief does.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bpk):
     bpk-gambar      vehicles drawn in a grid, each on its road, rails, sea
                     or sky. Static (with or without names), or explore: tap
                     each vehicle to see its name and one fact in the line
                     (Ini sebuah lori. Lori membawa barang yang banyak.);
                     marked once all are seen.
     bpk-perjalanan  a journey strip. Tap a vehicle and a place; the strip
                     draws the person, the vehicle on its road, rails, sea or
                     sky, and the place, and the sentence builds itself (Siti
                     naik feri ke Pulau Ubin.). The line says whether the
                     vehicle can take her there, and why not. Modes: explore
                     n (make n sentences that fit), task { who, place }
                     (marked on Check), free in Play, static (a picture).
     bpk-lintas      a pedestrian crossing with a pedestrian light. Tap Tekan
                     butang, wait for the green man, then tap Lintas; the
                     line says in Malay what Siti did. Tapping Lintas on red
                     keeps Siti on the kerb, and the line says why. Marked in
                     a lesson (crossed on green); free in Play with Mula
                     semula.
   Topic scenes (bpk-*): a busy road, an MRT station, the sea with a ship,
   a ferry and a boat, an airport, a pedestrian crossing with a red light, two
   pedestrian lights, a jejantas over the road, a family belted in a car,
   and Ali riding with a helmet. */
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
  const chips = (list) => box(`<div class="sx-chips">${list.map((t) => `<span>${t}</span>`).join('')}</div>`);
  const qa = (rows) => box(`<div class="bpk-qa">${rows.map(([q, a]) => `<div><b>${q}</b><span class="a">${a}</span></div>`).join('')}</div>`);
  const papan = (list) => box(`<div class="bpk-papan">${list.map(([a, b]) => `<div><b>${a}</b> ${b}</div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const k = (t) => `<span class="bpk-k">${t}</span>`;
  /** Enter on one of our buttons acts on that button, not on the lesson's Check button. */
  const keepEnter = (w, sel) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest(sel)) ev.stopPropagation(); });

  S.css('b-angkut', `
.pic-svg .bpk-roda{fill:light-dark(var(--ink2),var(--bg));stroke:var(--ink2);stroke-width:2}
.pic-svg .bpk-hab{fill:var(--line2)}
.pic-svg .bpk-kaca{fill:color-mix(in srgb,var(--malay) 24%,var(--paper));stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bpk-kin{fill:var(--kin);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bpk-merah{fill:var(--shu);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bpk-hijau{fill:var(--ok);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bpk-putih{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bpk-teksi{fill:color-mix(in srgb,var(--kin) 62%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bpk-kayu{fill:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bpk-kotak{fill:color-mix(in srgb,var(--kin) 36%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .bpk-garis{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linecap:round}
.pic-svg .bpk-garis2{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linecap:round}
.pic-svg .bpk-tayar{fill:none;stroke:var(--ink2);stroke-width:3.2}
.pic-svg .bpk-rangka{fill:none;stroke:var(--subj);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bpk-badan{fill:none;stroke:var(--ink2);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bpk-asap{fill:var(--bg2);stroke:var(--line2);stroke-width:1.4}
.pic-svg .bpk-tk{font:700 7px var(--text);fill:light-dark(var(--ink),var(--bg));text-anchor:middle}
.pic-svg .bpk-tb2{font:700 17px var(--text);fill:light-dark(var(--ink),var(--bg));text-anchor:middle;letter-spacing:.06em}
.pic-svg .bpk-jalan{fill:color-mix(in srgb,var(--ink3) 32%,var(--paper))}
.pic-svg .bpk-kaki{fill:var(--bg2)}
.pic-svg .bpk-rumput{fill:color-mix(in srgb,var(--ok) 22%,var(--paper))}
.pic-svg .bpk-tanda{fill:none;stroke:light-dark(var(--paper),var(--ink2));stroke-width:2.4;stroke-linecap:round}
.pic-svg .bpk-zebra{fill:light-dark(var(--paper),var(--ink2))}
.pic-svg .bpk-henti{fill:none;stroke:light-dark(var(--paper),var(--ink2));stroke-width:3}
.pic-svg .bpk-amaran{fill:none;stroke:var(--kin);stroke-width:3}
.pic-svg .bpk-rel{fill:none;stroke:var(--ink2);stroke-width:2.6}
.pic-svg .bpk-landas{fill:color-mix(in srgb,var(--kin) 42%,var(--ink2))}
.pic-svg .bpk-air{fill:color-mix(in srgb,var(--malay) 30%,var(--paper))}
.pic-svg .bpk-airdepan{fill:color-mix(in srgb,var(--malay) 30%,var(--paper));opacity:.88}
.pic-svg .bpk-ombak{fill:none;stroke:light-dark(var(--paper),var(--ink3));stroke-width:1.8;stroke-linecap:round}
.pic-svg .bpk-awan{fill:light-dark(var(--paper),var(--bg2));stroke:var(--line2);stroke-width:1.6}
.pic-svg .bpk-pulau{fill:color-mix(in srgb,var(--ok) 35%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bpk-daun{fill:var(--ok);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bpk-batang{fill:none;stroke:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke-width:3.4;stroke-linecap:round}
.pic-svg .bpk-gunung{fill:color-mix(in srgb,var(--malay) 42%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bpk-salji{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.pic-svg .bpk-tiang{fill:var(--ink3);stroke:var(--ink2);stroke-width:1}
.pic-svg .bpk-kotaklampu{fill:light-dark(var(--ink),var(--bg));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .bpk-nyalam{fill:var(--shu)}
.pic-svg .bpk-nyalah{fill:var(--ok)}
.pic-svg .bpk-padam{fill:color-mix(in srgb,var(--ink3) 38%,light-dark(var(--ink),var(--bg)))}
.pic-svg .bpk-orang{fill:var(--paper)}
.pic-svg .bpk-orangl{fill:none;stroke:var(--paper);stroke-width:1.7;stroke-linecap:round}
.pic-svg .bpk-malap{opacity:.38}
.pic-svg .bpk-malap .bpk-orang{fill:var(--ink3)}
.pic-svg .bpk-malap .bpk-orangl{stroke:var(--ink3)}
.pic-svg .bpk-cincin{fill:none;stroke:var(--subj);stroke-width:2.6;stroke-dasharray:5 4}
.pic-svg .bpk-cincin.ok{stroke:var(--ok);stroke-dasharray:none}
.pic-svg .bpk-cincin.no{stroke:var(--shu);stroke-dasharray:none}
.pic-svg .bpk-laju{fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round}
.pic-svg .bpk-tali{fill:none;stroke:var(--kin);stroke-width:4;stroke-linecap:round}
.pic-svg .bpk-tanya{fill:none;stroke:var(--line2);stroke-width:2;stroke-dasharray:6 5}
.pic-svg .bpk-t{font:700 13px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bpk-tb{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bpk-tq{font:700 26px var(--text);fill:var(--ink3);text-anchor:middle}
.bpk-k{color:var(--subj);font-weight:700}
.bpk-gbr{display:grid;gap:12px;width:100%}
.bpk-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%}
.bpk-cell{flex:0 0 calc(25% - 6px);display:grid;justify-items:center;align-content:start;gap:4px;padding:8px 4px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);min-height:46px;font:400 16px/1.2 var(--text);color:var(--ink);text-align:center}
.bpk-grid.c3 .bpk-cell{flex-basis:calc(33.333% - 6px)}
.bpk-grid.c2 .bpk-cell{flex-basis:calc(50% - 4px)}
.bpk-grid.c1 .bpk-cell{flex-basis:100%;max-width:300px;border:0;background:transparent;padding:0}
.bpk-cell .pic-svg{width:100%;height:auto;max-width:none;margin:0}
button.bpk-cell{appearance:none;cursor:pointer;touch-action:manipulation;border-bottom-width:3px;transition:background .15s,border-color .15s}
button.bpk-cell:hover:not(:disabled){border-color:var(--subj)}
button.bpk-cell.seen{background:var(--soft);border-color:var(--subj)}
button.bpk-cell:disabled{cursor:default}
.bpk-cell .nm{font-weight:700;font-size:15px;line-height:1.2}
.bpk-cell .nm.q{color:var(--ink3)}
.bpk-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.bpk-tiga{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
.bpk-tiga>div{display:grid;gap:6px;justify-items:center;align-content:start;text-align:center;padding:10px 6px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bpk-tiga b{font-size:19px;color:var(--subj)}
.bpk-tiga .ik{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:flex-end;min-height:34px;width:100%}
.bpk-tiga .ik .pic-svg{height:30px;width:auto;max-width:100%;margin:0;flex:none}
.bpk-tiga span{font-size:15px;line-height:1.35;color:var(--ink2)}
.bpk-qa{display:grid;gap:10px;width:100%}
.bpk-qa>div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bpk-qa b{display:block;font:700 20px/1.35 var(--text);color:var(--ink)}
.bpk-qa .a{display:block;font:400 20px/1.35 var(--text);color:var(--ink2)}
.bpk-papan{display:grid;gap:10px;width:100%}
.bpk-papan>div{padding:12px 14px;border:2.5px solid var(--subj);border-radius:10px;background:var(--paper);font:400 21px/1.35 var(--text);text-align:center}
.bpk-papan b{color:var(--subj)}
.bpk-jln{display:grid;gap:12px;width:100%}
.bpk-strip .pic-svg{width:100%;max-width:none;margin:0}
.bpk-ayat{font:600 22px/1.4 var(--display);text-align:center;color:var(--ink)}
.bpk-slot{display:inline-block;min-width:3.4em;border-bottom:2.5px dashed var(--line2);color:var(--subj);padding:0 2px;line-height:1.2}
.bpk-slot.on{border-bottom-style:solid;border-bottom-color:var(--subj)}
.bpk-slot.right{color:var(--ok);border-bottom-color:var(--ok)}
.bpk-slot.wrong{color:var(--shu);border-bottom-color:var(--shu)}
.bpk-lab{font-size:15px;font-weight:700;color:var(--ink3);margin:0 0 6px 2px}
.bpk-chips{display:grid;gap:8px;grid-template-columns:repeat(4,minmax(0,1fr))}
.bpk-chip{appearance:none;font:400 15px/1.15 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:12px;min-height:58px;padding:6px 3px;cursor:pointer;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center}
.bpk-chip .pic-svg{height:24px;width:auto;max-width:100%;margin:0;flex:none}
.bpk-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.bpk-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.bpk-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bpk-chip:disabled{cursor:default}
.bpk-lintas{display:grid;gap:12px;width:100%}
.bpk-lintas .pic-svg{width:100%;max-width:none;margin:0}
.bpk-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.bpk-btn{appearance:none;font:700 17px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-bottom-width:3.5px;border-radius:12px;min-height:52px;padding:6px 10px;cursor:pointer;touch-action:manipulation;flex:1 1 120px;max-width:200px;transition:transform .1s,background .15s}
.bpk-btn:active:not(:disabled){transform:translateY(2px)}
.bpk-btn:hover:not(:disabled){background:var(--soft)}
.bpk-btn:disabled{opacity:.45;cursor:default}
.bpk-siti{transition:transform 1.4s ease-in-out}
.bpk-gerak{transition:transform .7s ease-out}
@keyframes bpk-masuk{from{transform:translateX(-26px);opacity:0}to{transform:none;opacity:1}}
.bpk-masuk{animation:bpk-masuk .45s ease-out}
@media (prefers-reduced-motion:reduce){.bpk-siti,.bpk-gerak{transition:none}.bpk-masuk{animation:none}}
`);

  /* =========================================================
     Drawings. Each vehicle or place is drawn with its bottom centre at 0,0,
     using the shared scene classes and the bpk classes above (both themes).
     w and h are its size; at says where the vehicle moves.
     ========================================================= */
  const put = (svg, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})${extra ? ' ' + extra : ''}">${svg}</g>`;
  const wh = (cx, r) => `<circle class="bpk-roda" cx="${cx}" cy="${-r}" r="${r}"/><circle class="bpk-hab" cx="${cx}" cy="${-r}" r="${(r * 0.4).toFixed(1)}"/>`;
  const KERETA_BADAN = 'M-44 -10v-16q0-6 6-6h10l12-14h30l14 14h10q6 0 6 6v16z';
  const KERETA_KACA = '<path class="bpk-kaca" d="M-24 -34l9-10h12v10zM1 -34v-10h11l9 10z"/>';
  const V = {
    bas: { w: 124, h: 60, at: 'jalan', svg: '<rect class="dye" x="-60" y="-58" width="120" height="48" rx="8"/>'
      + '<rect class="bpk-kin" x="-60" y="-27" width="120" height="5"/>'
      + [-52, -35, -18, -1].map((x) => `<rect class="bpk-kaca" x="${x}" y="-52" width="14" height="15" rx="2"/>`).join('')
      + '<rect class="bpk-kaca" x="16" y="-52" width="18" height="40" rx="2"/><path class="bpk-garis" d="M25 -52v40"/>'
      + '<path class="bpk-kaca" d="M40 -52h11q4 0 4 4v16h-15z"/><circle class="bpk-kin" cx="55" cy="-17" r="2.6"/>'
      + wh(-38, 10) + wh(38, 10) },
    kereta: { w: 92, h: 46, at: 'jalan', svg: `<path class="dye" d="${KERETA_BADAN}"/>${KERETA_KACA}<circle class="bpk-kin" cx="40" cy="-23" r="2.4"/>` + wh(-24, 9) + wh(24, 9) },
    teksi: { w: 92, h: 56, at: 'jalan', svg: '<rect class="bpk-putih" x="-13" y="-56" width="26" height="10" rx="2"/><text class="bpk-tk" x="0" y="-48.6">TEKSI</text>'
      + `<path class="bpk-teksi" d="${KERETA_BADAN}"/>${KERETA_KACA}<circle class="bpk-kin" cx="40" cy="-23" r="2.4"/>` + wh(-24, 9) + wh(24, 9) },
    van: { w: 96, h: 56, at: 'jalan', svg: '<path class="fill" d="M-46 -10v-38q0-8 8-8h50q8 0 13 7l14 19q7 3 7 10v10z"/>'
      + '<path class="bpk-kaca" d="M-38 -48h18v14h-18zM-14 -48h18v14h-18zM10 -48h12l11 15h-23z"/><path class="bpk-garis" d="M7 -32v20"/>'
      + '<circle class="bpk-kin" cx="42" cy="-20" r="2.4"/>' + wh(-28, 9) + wh(30, 9) },
    lori: { w: 128, h: 68, at: 'jalan', svg: '<path class="dye" d="M24 -12v-40q0-4 4-4h16l14 18q4 3 4 9v17z"/><path class="bpk-kaca" d="M30 -50h12l11 14h-23z"/>'
      + '<rect class="bpk-kotak" x="-56" y="-46" width="24" height="24"/><rect class="bpk-kotak" x="-30" y="-46" width="24" height="24"/>'
      + '<rect class="bpk-kotak" x="-4" y="-40" width="22" height="18"/><rect class="bpk-kotak" x="-44" y="-66" width="24" height="20"/>'
      + '<path class="bpk-garis" d="M-44 -46v24M-18 -46v24M7 -40v18M-32 -66v20"/>'
      + '<rect class="bpk-kayu" x="-62" y="-22" width="86" height="10" rx="2"/><circle class="bpk-kin" cx="58" cy="-22" r="2.4"/>'
      + wh(-44, 10) + wh(-20, 10) + wh(44, 10) },
    motosikal: { w: 84, h: 50, at: 'jalan', svg: wh(-28, 13) + wh(28, 13)
      + '<path class="ink" d="M-28 -13l16 -14M28 -13l-10 -34M12 -48h12"/>'
      + '<path class="dye" d="M-46 -20q2-14 18-14h8v6h-8q-10 0-12 8z"/>'
      + '<rect class="bpk-roda" x="-10" y="-28" width="20" height="14" rx="3"/>'
      + '<path class="dye" d="M-14 -32q2-12 16-12h12q6 0 8 6l-4 8z"/>'
      + '<path class="bpk-roda" d="M-36 -36h22q3 0 3 3v3h-28z"/><circle class="bpk-kin" cx="23" cy="-38" r="3.5"/>' },
    basikal: { w: 84, h: 48, at: 'jalan', svg: '<circle class="bpk-tayar" cx="-26" cy="-15" r="15"/><circle class="bpk-tayar" cx="26" cy="-15" r="15"/>'
      + '<circle class="dot" cx="-26" cy="-15" r="2.2"/><circle class="dot" cx="26" cy="-15" r="2.2"/>'
      + '<path class="bpk-rangka" d="M-26 -15L-4 -15L-12 -38ZM-12 -38H12L-4 -15M12 -38L26 -15M12 -38l-2 -8M-12 -38l-1 -4"/>'
      + '<path class="bpk-roda" d="M-21 -45h14l-2 4h-10z"/><path class="ink" d="M7 -47h10"/><circle class="ink" cx="-4" cy="-15" r="4"/>' },
    keretaapi: { w: 136, h: 74, at: 'landasan', svg: '<rect class="fill" x="-72" y="-50" width="64" height="38" rx="4"/>'
      + [-66, -48, -30].map((x) => `<rect class="bpk-kaca" x="${x}" y="-44" width="14" height="12" rx="2"/>`).join('')
      + '<path class="ink" d="M-8 -20h8"/><path class="dye" d="M0 -12v-30h46q14 0 14 14v16z"/>'
      + '<rect class="dye" x="0" y="-62" width="24" height="50" rx="3"/><rect class="bpk-kaca" x="5" y="-56" width="14" height="12" rx="2"/>'
      + '<path class="bpk-roda" d="M36 -42v-12h12v12z"/><circle class="bpk-asap" cx="47" cy="-62" r="5"/><circle class="bpk-asap" cx="57" cy="-68" r="6"/>'
      + '<circle class="bpk-kin" cx="57" cy="-30" r="3"/>' + [-62, -18, 10, 30, 48].map((x) => wh(x, 7)).join('') },
    mrt: { w: 150, h: 52, at: 'landasan', svg: '<rect class="bpk-roda" x="-9" y="-40" width="6" height="26"/>'
      + '<path class="bpk-putih" d="M-74 -10v-36q0-4 4-4h62v40z"/><path class="bpk-putih" d="M-4 -10v-40h46q26 0 30 26l2 14z"/>'
      + '<rect class="bpk-merah" x="-74" y="-25" width="66" height="4"/><path class="bpk-merah" d="M-4 -25h76.4l0.6 4h-77z"/>'
      + [-68, -50, -32, 2, 20].map((x) => `<rect class="bpk-kaca" x="${x}" y="-44" width="14" height="12" rx="2"/>`).join('')
      + '<path class="bpk-kaca" d="M44 -44q16 1 22 14h-22z"/><text class="bpk-tk" x="-41" y="-13.5">MRT</text>'
      + [-62, -20, 8, 58].map((x) => wh(x, 5)).join('') },
    kapal: { w: 156, h: 80, at: 'laut', svg: '<path class="bpk-merah" d="M-52 -44v-26h16v26z"/><rect class="bpk-roda" x="-52" y="-70" width="16" height="5"/>'
      + '<rect class="bpk-putih" x="-28" y="-62" width="78" height="20" rx="2"/><rect class="bpk-putih" x="-12" y="-78" width="46" height="16" rx="2"/>'
      + [-22, -10, 2, 14, 26, 38].map((x) => `<rect class="bpk-kaca" x="${x}" y="-56" width="6" height="6" rx="1"/>`).join('')
      + [-6, 6, 18].map((x) => `<rect class="bpk-kaca" x="${x}" y="-73" width="6" height="6" rx="1"/>`).join('')
      + '<path class="dye" d="M-78 -44h152l-14 38q-2 6-8 6h-110q-6 0-8-6z"/>'
      + '<path class="bpk-merah" d="M-69.8 -18H64.4L61.8 -11H-67.6Z"/>'
      + [-58, -42, -26, -10, 6, 22, 38, 52].map((x) => `<circle class="bpk-kaca" cx="${x}" cy="-31" r="3"/>`).join('') },
    feri: { w: 122, h: 56, at: 'laut', svg: '<rect class="dye" x="-50" y="-54" width="88" height="7" rx="3"/><rect class="paper" x="-46" y="-47" width="80" height="23"/>'
      + [-40, -27, -14, -1, 12, 24].map((x) => `<rect class="bpk-kaca" x="${x}" y="-43" width="9" height="11" rx="2"/>`).join('')
      + '<path class="fill" d="M-58 -24h104q10 0 14 6l-8 14q-2 4-6 4h-96q-6 0-8-6z"/><path class="bpk-garis2" d="M-58 -14h112"/>' },
    bot: { w: 76, h: 40, at: 'laut', svg: '<path class="ink" d="M-20 -18v-15M14 -18v-15"/><path class="dye" d="M-28 -32q24 -12 50 0z"/>'
      + '<path class="bpk-kayu" d="M-36 -18h72l-8 14q-2 4-6 4h-46q-4 0-6-4z"/><path class="bpk-garis" d="M-33 -12h66"/>' },
    kapalterbang: { w: 136, h: 48, at: 'udara', svg: '<path class="fill" d="M2 -30l-16 -16h12l24 16z"/>'
      + '<path class="bpk-putih" d="M-62 -24q0-8 10-8h94q16 0 24 8q-8 8-24 8h-94q-10 0-10-8z"/>'
      + '<path class="dye" d="M-58 -31l-8 -17h12l14 17z"/><path class="dye" d="M-52 -22l-14 5h14l8 -5z"/>'
      + [-40, -31, -22, -13, -4, 5, 14, 23, 32].map((x) => `<circle class="bpk-kaca" cx="${x}" cy="-25" r="2"/>`).join('')
      + '<path class="bpk-kaca" d="M52 -28q8 1 11 4h-11z"/><path class="dye" d="M0 -20l-20 18h14l32 -18z"/>'
      + '<rect class="bpk-roda" x="-4" y="-13" width="15" height="6" rx="3"/>' },
  };
  const NAMA = { keretaapi: 'kereta api', kapalterbang: 'kapal terbang', mrt: 'MRT' };
  const nama = (key) => NAMA[key] || key;
  const EN = { bas: 'a bus', kereta: 'a car', teksi: 'a taxi', van: 'a van', lori: 'a lorry', motosikal: 'a motorcycle', basikal: 'a bicycle', keretaapi: 'a train', mrt: 'the MRT', kapal: 'a ship', feri: 'a ferry', bot: 'a boat', kapalterbang: 'a plane' };
  const FAKTA = {
    bas: ['Ini sebuah bas. Bas membawa ramai orang.', 'This is a bus. A bus carries many people.'],
    kereta: ['Ini sebuah kereta. Keluarga boleh naik kereta bersama.', 'This is a car. A family can ride in a car together.'],
    teksi: ['Ini sebuah teksi. Ada papan tanda di atas teksi.', 'This is a taxi. There is a sign on top of a taxi.'],
    van: ['Ini sebuah van. Van membawa orang atau barang.', 'This is a van. A van carries people or things.'],
    lori: ['Ini sebuah lori. Lori membawa barang yang banyak.', 'This is a lorry. A lorry carries lots of things.'],
    motosikal: ['Ini sebuah motosikal. Motosikal ada dua roda dan enjin.', 'This is a motorcycle. It has two wheels and an engine.'],
    basikal: ['Ini sebuah basikal. Basikal ada dua roda, tetapi tiada enjin.', 'This is a bicycle. It has two wheels but no engine.'],
    keretaapi: ['Ini sebuah kereta api. Kereta api bergerak di atas landasan.', 'This is a train. A train runs on tracks.'],
    mrt: ['Ini MRT. MRT bergerak di atas landasan.', 'This is the MRT. It runs on tracks.'],
    kapal: ['Ini sebuah kapal. Kapal sangat besar dan bergerak di laut.', 'This is a ship. A ship is very big and moves at sea.'],
    feri: ['Ini sebuah feri. Feri membawa orang ke pulau.', 'This is a ferry. A ferry takes people to an island.'],
    bot: ['Ini sebuah bot. Bot ialah kenderaan yang kecil di air.', 'This is a boat. A boat is a small vehicle on water.'],
    kapalterbang: ['Ini sebuah kapal terbang. Kapal terbang terbang di udara.', 'This is a plane. A plane flies in the air.'],
  };
  const awan = (x, y, s) => put('<path class="bpk-awan" d="M-26 0q-10 0-10-9t11-9q2-11 15-11 10 0 14 8 4-3 9-3 10 0 11 9 9 1 9 8 0 7-9 7z"/>', x, y, s || 1);
  const ombak = (x1, x2, y) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += 'q5 -4 10 0t10 0'; return `<path class="bpk-ombak" d="${d}"/>`; };

  /** One vehicle in a grid cell, on its road, rails, sea or sky (or bare). viewBox -75 -82 150 96. */
  function cellSvg(key, bare, label) {
    const v = V[key], at = bare ? 'bare' : v.at;
    const s = Math.min(1.25, 136 / v.w, (at === 'udara' ? 58 : 66) / v.h);
    let base = '', y = 4, front = '';
    if (at === 'jalan') base = '<rect class="bpk-jalan" x="-75" y="-2" width="150" height="14"/><path class="bpk-tanda" d="M-62 6h16M-30 6h16M2 6h16M34 6h16"/>';
    if (at === 'landasan') { y = 3; base = '<path class="bpk-rel" d="M-75 4H75"/>' + Array.from({ length: 10 }, (_, i) => `<rect class="bpk-landas" x="${-72 + i * 15}" y="5" width="8" height="5"/>`).join(''); }
    if (at === 'laut') { y = 6; base = '<rect class="bpk-air" x="-75" y="-8" width="150" height="22"/>'; front = '<rect class="bpk-airdepan" x="-75" y="1" width="150" height="13"/>' + ombak(-70, 70, 4); }
    if (at === 'udara') { y = -16; base = awan(-44, -8, 0.8) + awan(48, -46, 0.7); }
    return `<svg class="pic-svg" viewBox="-75 -82 150 96" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${base}${put(v.svg, 0, y, s.toFixed(3))}${front}</svg>`;
  }
  /** A vehicle or place drawn on its own, fitted to its box (chips and tables). */
  const ico = (o, label) => `<svg class="pic-svg" viewBox="${-o.w / 2 - 3} ${-o.h - 3} ${o.w + 6} ${o.h + 6}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${o.svg}</svg>`;

  /* ---------- places for the journey strip ---------- */
  const SEKOLAH = '<path class="ink" d="M0 -76v-30"/><path class="shu" d="M0 -106h20v12h-20z"/><rect class="fill" x="-62" y="-62" width="124" height="62"/><path class="dye" d="M-70 -62h140l-12-14h-116z"/><rect class="paper" x="-52" y="-50" width="14" height="14"/><rect class="paper" x="-30" y="-50" width="14" height="14"/><rect class="paper" x="16" y="-50" width="14" height="14"/><rect class="paper" x="38" y="-50" width="14" height="14"/><rect class="paper" x="-10" y="-32" width="20" height="32"/>';
  const D = {
    sekolah: { w: 144, h: 108, svg: SEKOLAH },
    pasar: { w: 92, h: 60, svg: '<rect class="fill" x="-38" y="-44" width="76" height="44"/><path class="dye" d="M-44 -44h88l-4 -14h-80z"/>'
      + Array.from({ length: 8 }, (_, i) => `<path class="${i % 2 ? 'paper' : 'dye'}" d="M${-44 + i * 11} -44h11v4q-5.5 5 -11 0z"/>`).join('')
      + '<rect class="bpk-kayu" x="-34" y="-20" width="68" height="8"/>'
      + [[-24, 'bpk-kin'], [-12, 'bpk-merah'], [0, 'bpk-hijau'], [12, 'bpk-kin'], [24, 'bpk-merah']].map(([x, c]) => `<circle class="${c}" cx="${x}" cy="-25" r="5"/>`).join('') },
    ubin: { w: 96, h: 82, sea: true, svg: '<path class="bpk-pulau" d="M-46 0q10-26 46-30q36 4 46 30z"/>'
      + '<path class="bpk-batang" d="M-10 -26q-3-18 4-36"/><path class="bpk-daun" d="M-6 -62q-14-7-25 3q12-1 25-3zM-6 -62q14-9 25 1q-12-2-25-1zM-6 -62q-5-12 5-19q-1 10-5 19z"/>'
      + '<rect class="paper" x="12" y="-24" width="16" height="12"/><path class="dye" d="M10 -24l10-8 10 8z"/>' },
    jepun: { w: 100, h: 68, sea: true, far: true, svg: '<path class="bpk-gunung" d="M-44 0l32 -56q8 -6 16 0l32 56z"/>'
      + '<path class="bpk-salji" d="M-19 -44l7 -12q8 -6 16 0l7 12l-6 -3l-5 4l-5 -4l-5 4l-4 -4z"/>'
      + '<path class="ink" d="M30 0v-64"/><rect class="bpk-putih" x="30" y="-64" width="24" height="17"/><circle class="bpk-merah" cx="42" cy="-55.5" r="4.6"/>' },
    pejabat: { w: 52, h: 98, svg: '<rect class="fill" x="-24" y="-96" width="48" height="96"/>'
      + [-88, -74, -60, -46, -32].map((y) => [-18, -5, 8].map((x) => `<rect class="bpk-kaca" x="${x}" y="${y}" width="10" height="9" rx="1"/>`).join('')).join('')
      + '<rect class="paper" x="-7" y="-18" width="14" height="18"/>' },
    rumah: { w: 86, h: 86, svg: '<rect class="fill" x="-34" y="-50" width="68" height="50"/><path class="dye" d="M-42 -50L0 -84l42 34z"/><rect class="paper" x="-8" y="-28" width="16" height="28"/><rect class="paper" x="-27" y="-40" width="13" height="13"/><rect class="paper" x="14" y="-40" width="13" height="13"/>' },
  };
  const PL = {
    sekolah: { nama: 'sekolah', en: 'school', ok: ['bas', 'kereta', 'teksi', 'basikal', 'mrt'] },
    pasar: { nama: 'pasar', en: 'the market', ok: ['bas', 'kereta', 'teksi', 'basikal', 'mrt'] },
    ubin: { nama: 'Pulau Ubin', en: 'Pulau Ubin', ok: ['feri'] },
    jepun: { nama: 'Jepun', en: 'Japan', ok: ['kapalterbang'] },
    pejabat: { nama: 'pejabat', en: 'the office', ok: [] },
    rumah: { nama: 'rumah', en: 'home', ok: [] },
  };
  const JV = ['bas', 'kereta', 'teksi', 'basikal', 'mrt', 'feri', 'kapalterbang'];
  const JP = ['sekolah', 'pasar', 'ubin', 'jepun'];
  const WHO = { Saya: { hair: 'long' }, Siti: { hair: 'long' }, Mira: { hair: 'long' }, Ali: {}, Ravi: {}, Ayah: { big: true } };
  const fits = (v, p) => !!(v && p && PL[p].ok.includes(v));
  /** Why a vehicle cannot take her to a place: [ms, en]. */
  function whyNot(v, p) {
    const at = V[v].at, P = PL[p], N = cap(nama(v)), E = cap(EN[v]);
    if (at === 'jalan') return D[p].far ? [`${N} bergerak di jalan raya. Jepun sangat jauh, di seberang laut.`, `${E} moves on roads. Japan is very far, across the sea.`]
      : [`${N} bergerak di jalan raya. Ada laut di antara Singapura dan ${P.nama}.`, `${E} moves on roads. There is sea between Singapore and ${P.en}.`];
    if (at === 'landasan') return [`MRT bergerak di atas landasan. Landasan MRT tidak sampai ke ${P.nama}.`, `The MRT runs on tracks. Its tracks do not reach ${P.en}.`];
    if (at === 'laut') return D[p].far ? ['Feri membawa orang ke pulau yang dekat. Jepun sangat jauh.', 'A ferry takes people to islands nearby. Japan is very far.']
      : [`Feri bergerak di laut. Kita tidak naik feri ke ${P.nama}.`, `A ferry moves at sea. We do not take a ferry to ${P.en}.`];
    return p === 'ubin' ? ['Pulau Ubin dekat, dan tiada lapangan terbang di sana.', 'Pulau Ubin is near, and there is no airport there.']
      : [`Kapal terbang untuk tempat yang jauh. Kita tidak naik kapal terbang ke ${P.nama}.`, `A plane is for places far away. We do not fly to ${P.en}.`];
  }

  /** The journey strip (viewBox 0 0 340 150): who on the left, the vehicle on its road, rails,
      sea or sky in the middle, the place on the right. o: { who, veh, place, from, anim }. */
  function strip(o) {
    const v = o.veh ? V[o.veh] : null, at = v ? v.at : null, d = o.place ? D[o.place] : null;
    const sea = !!(d && d.sea);
    const px = o.from ? 62 : 34, edge = sea ? 238 : 340;
    let s = '', labels = '';
    if (at === 'udara') s += awan(104, 44, 0.9) + awan(222, 34, 0.7);
    // the land under the person, and the ground for land places
    if (at === 'laut') s += '<line class="ground" x1="0" y1="132" x2="76" y2="132"/>';
    else s += `<line class="ground" x1="0" y1="132" x2="${edge}" y2="132"/>`;
    if (at === 'laut') s += `<rect class="bpk-air" x="76" y="114" width="${sea ? 264 : 176}" height="36"/>${ombak(84, sea ? 330 : 244, 120)}` + (sea ? '' : '<line class="ground" x1="252" y1="132" x2="340" y2="132"/>');
    else if (sea) s += `<rect class="bpk-air" x="238" y="114" width="102" height="36"/>${ombak(244, 330, 120)}`;
    if (at === 'jalan') s += `<rect class="bpk-jalan" x="76" y="120" width="${edge - 76}" height="14"/><path class="bpk-tanda" d="M84 127H${edge - 8}" stroke-dasharray="12 10"/>`;
    if (at === 'landasan') s += `<path class="bpk-rel" d="M76 130H${edge}"/>` + Array.from({ length: Math.floor((edge - 80) / 14) }, (_, i) => `<rect class="bpk-landas" x="${80 + i * 14}" y="131" width="7" height="5"/>`).join('');
    // the place
    if (d) {
      const sc = Math.min(1.1, 84 / d.w, 84 / d.h), by = sea ? 128 : 132;
      s += put(d.svg, 292, by, sc.toFixed(3));
      labels += `<text class="bpk-t" x="292" y="147">${esc(PL[o.place].nama)}</text>`;
    } else s += '<rect class="bpk-tanya" x="258" y="64" width="68" height="62" rx="10"/><text class="bpk-tq" x="292" y="104">?</text>';
    // the person
    if (o.from) s += put(D[o.from].svg, 24, 132, 0.46);
    const w = WHO[o.who] || {};
    s += S.PERSON(px, 132, w.big ? 0.9 : 0.76, w);
    labels += `<text class="bpk-t" x="${px}" y="147">${esc(o.who || 'Saya')}</text>`;
    // the vehicle
    if (v) {
      const sv = Math.min(1.1, 140 / v.w, (at === 'udara' ? 50 : 58) / v.h);
      const y = { jalan: 130, landasan: 129, laut: 133, udara: 74 }[at];
      s += `<g${o.anim ? ' class="bpk-masuk"' : ''}>${put(v.svg, 158, y, sv.toFixed(3))}</g>`;
      if (at === 'laut') s += `<rect class="bpk-airdepan" x="76" y="128" width="${sea ? 264 : 176}" height="22"/>${ombak(84, sea ? 330 : 244, 131)}`;
    } else s += '<rect class="bpk-tanya" x="118" y="70" width="80" height="54" rx="10"/><text class="bpk-tq" x="158" y="106">?</text>';
    return s + labels;
  }

  /* ---------- the pedestrian crossing (viewBox 0 0 340 172) ---------- */
  const STAND = '<circle class="bpk-orang" cx="0" cy="-5" r="2.1"/><path class="bpk-orangl" d="M0 -2.4v5.2M0 -1.2l-2.8 3.4M0 -1.2l2.8 3.4M0 2.8l-1.8 4.6M0 2.8l1.8 4.6"/>';
  const WALK = '<circle class="bpk-orang" cx="1" cy="-5.2" r="2.1"/><path class="bpk-orangl" d="M0.6 -2.6l-1 5.4M0.3 -1.2l-3.4 2.6M0.3 -1.2l3.2 2M-0.4 2.8l-3.2 4.4M-0.4 2.8l2.8 4.6"/>';
  const lamp = (cx, cy, r, lit, red) => `<circle class="${lit ? (red ? 'bpk-nyalam' : 'bpk-nyalah') : 'bpk-padam'}" cx="${cx}" cy="${cy}" r="${r}"/><g class="${lit ? '' : 'bpk-malap'}" transform="translate(${cx} ${cy}) scale(${(r / 9).toFixed(2)})">${red ? STAND : WALK}</g>`;
  /** The lamps of a pedestrian light in a box: x, y is the top left, r the lamp size. */
  const lampu = (x, y, r, green) => `<rect class="bpk-kotaklampu" x="${x}" y="${y}" width="${r * 2 + 10}" height="${r * 4 + 14}" rx="4"/>`
    + lamp(x + r + 5, y + r + 5, r, !green, true) + lamp(x + r + 5, y + r * 3 + 9, r, !!green, false);
  const LJ = { top: 44, bot: 128, mid: 86, zx1: 134, zx2: 206 };
  const LINTAS_BG = (() => {
    let s = '<rect class="bpk-kaki" x="0" y="0" width="340" height="44"/>';
    s += '<rect class="fill" x="34" y="14" width="10" height="28" rx="2"/><circle class="dye" cx="39" cy="12" r="14"/>';
    s += put(SEKOLAH, 292, 42, 0.36);
    s += `<rect class="bpk-jalan" x="0" y="${LJ.top}" width="340" height="${LJ.bot - LJ.top}"/>`;
    let dash = '';
    for (let x = 4; x < 340; x += 26) { if (x + 14 < LJ.zx1 - 6 || x > LJ.zx2 + 6) dash += `M${x} ${LJ.mid}h14`; }
    s += `<path class="bpk-tanda" d="${dash}"/>`;
    for (let y = 48; y < 124; y += 9) s += `<rect class="bpk-zebra" x="${LJ.zx1}" y="${y}" width="4" height="5"/><rect class="bpk-zebra" x="${LJ.zx2 - 4}" y="${y}" width="4" height="5"/>`;
    s += '<path class="bpk-henti" d="M126 89V125M214 47V83"/>';
    s += `<rect class="bpk-kaki" x="0" y="${LJ.bot}" width="340" height="${172 - LJ.bot}"/>`;
    s += `<path class="bpk-garis" d="M0 ${LJ.top}H340M0 ${LJ.bot}H340"/>`;
    s += '<rect class="bpk-tiang" x="232" y="92" width="5" height="76"/>';
    return s;
  })();
  const LAJU_KANAN = '<path class="bpk-laju" d="M18 100h16M12 108h20M18 116h14"/>';
  const LAJU_KIRI = '<path class="bpk-laju" d="M325 58h12M323 66h15M327 74h10"/>';
  /** The crossing as a still picture. o: { green, at: 'tepi'|'seberang', hair, press }. */
  function lintasSvg(o) {
    const g2 = !!o.green;
    return LINTAS_BG
      + (g2 ? '' : LAJU_KIRI) + put(V.bas.svg, 290, 82, 0.5, 'scale(-1 1)')
      + (g2 ? '' : LAJU_KANAN) + put(V.kereta.svg, g2 ? 88 : 72, 124, 0.75)
      + lampu(218, 40, 11, g2)
      + `<rect class="bpk-kotaklampu" x="227" y="126" width="15" height="17" rx="2"/><circle class="${o.press ? 'bpk-kin' : 'paper'}" cx="234.5" cy="134.5" r="3.8"/>`
      + S.PERSON(170, o.at === 'seberang' ? 42 : 166, 0.52, { hair: o.hair });
  }

  /* =========================================================
     Scenes for the pic widget (viewBox 0 0 340 172)
     ========================================================= */
  const JALAN = '<circle class="kin" cx="306" cy="26" r="14"/>'
    + '<rect class="fill" x="22" y="58" width="10" height="38" rx="2"/><circle class="dye" cx="27" cy="48" r="20"/>'
    + '<rect class="fill" x="196" y="40" width="58" height="56"/>' + [48, 66].map((y) => [204, 220, 236].map((x) => `<rect class="bpk-kaca" x="${x}" y="${y}" width="10" height="10" rx="1"/>`).join('')).join('')
    + '<rect class="bpk-kaki" x="0" y="96" width="340" height="8"/><rect class="bpk-jalan" x="0" y="104" width="340" height="62"/>'
    + '<path class="bpk-tanda" d="M6 135h18M40 135h18M74 135h18M108 135h18M142 135h18M176 135h18M210 135h18M244 135h18M278 135h18M312 135h18"/>'
    + '<rect class="bpk-kaki" x="0" y="166" width="340" height="6"/>'
    + put(V.bas.svg, 72, 132, 0.8) + put(V.teksi.svg, 272, 132, 0.8)
    + put(V.lori.svg, 172, 164, 0.82) + put(V.motosikal.svg, 300, 164, 0.62);
  const MRT_SC = '<rect class="dye" x="0" y="6" width="340" height="14"/>'
    + [[14, 70, 40], [62, 48, 34], [104, 84, 46], [156, 60, 32]].map(([x, y, w]) => `<rect class="soft" x="${x}" y="${y}" width="${w}" height="${150 - y}"/>`
      + Array.from({ length: Math.floor((140 - y) / 16) }, (_, r) => Array.from({ length: Math.floor((w - 6) / 12) }, (_, c) => `<rect class="paper" x="${x + 6 + c * 12}" y="${y + 8 + r * 16}" width="6" height="8"/>`).join('')).join('')).join('')
    + '<rect class="fill" x="202" y="20" width="6" height="106"/><rect class="fill" x="322" y="20" width="6" height="106"/>'
    + '<path class="ink" d="M248 20v12M284 20v12"/><rect class="bpk-putih" x="236" y="32" width="60" height="26" rx="4"/><text class="bpk-tb2" x="266" y="51">MRT</text>'
    + '<rect class="bpk-jalan" x="0" y="150" width="196" height="22"/><path class="bpk-rel" d="M0 150H196"/>'
    + Array.from({ length: 14 }, (_, i) => `<rect class="bpk-landas" x="${4 + i * 14}" y="151" width="7" height="5"/>`).join('')
    + '<rect class="bpk-kaki" x="196" y="126" width="144" height="46"/><path class="bpk-amaran" d="M200 132H340"/><path class="bpk-garis" d="M196 126V172M196 126H340"/>'
    + '<rect class="bpk-kayu" x="296" y="106" width="34" height="5" rx="1"/><path class="ink" d="M300 111v15M326 111v15"/>'
    + S.PERSON(256, 126, 0.75, { hair: 'long' });
  const LAUT = '<circle class="kin" cx="40" cy="30" r="15"/>' + awan(250, 34) + awan(150, 22, 0.6)
    + '<rect class="bpk-air" x="0" y="104" width="340" height="68"/>' + ombak(6, 330, 112)
    + put(V.kapal.svg, 96, 122, 0.72) + ombak(40, 152, 118)
    + '<rect class="bpk-kayu" x="292" y="112" width="48" height="7"/><rect class="bpk-kayu" x="300" y="119" width="5" height="24"/><rect class="bpk-kayu" x="326" y="119" width="5" height="24"/>'
    + put(V.feri.svg, 236, 140, 0.82) + ombak(186, 286, 136)
    + put(V.bot.svg, 150, 164, 0.8) + ombak(120, 180, 160) + ombak(10, 100, 150) + ombak(200, 330, 158);
  const LAPANGAN = awan(60, 42) + awan(250, 58, 0.8)
    + '<rect class="fill" x="196" y="104" width="86" height="36"/>' + [204, 222, 240, 258].map((x) => `<rect class="bpk-kaca" x="${x}" y="112" width="12" height="10" rx="1"/>`).join('')
    + '<rect class="fill" x="292" y="72" width="14" height="68"/><path class="bpk-kaca" d="M282 58h34l-4 14h-26z"/><rect class="dye" x="280" y="52" width="38" height="6" rx="2"/>'
    + '<rect class="bpk-rumput" x="0" y="140" width="340" height="32"/><rect class="bpk-jalan" x="0" y="146" width="340" height="18"/>'
    + '<path class="bpk-tanda" d="M10 155h20M50 155h20M90 155h20M130 155h20M170 155h20M210 155h20M250 155h20M290 155h20"/>'
    + put(V.kapalterbang.svg, 132, 98, 0.95, 'rotate(-12)');
  const LAMPU_SC = '<line class="ground" x1="40" y1="148" x2="300" y2="148"/>'
    + '<rect class="bpk-tiang" x="107" y="112" width="6" height="36"/><rect class="bpk-tiang" x="227" y="112" width="6" height="36"/>'
    + lampu(91, 18, 14, false) + lampu(211, 18, 14, true)
    + '<text class="bpk-tb" x="110" y="166">berhenti</text><text class="bpk-tb" x="230" y="166">jalan</text>';
  const tangga = (x1, y1, x2, y2) => {
    let s = `<path class="fill" d="M${x1} ${y1}L${x2} ${y2}h12L${x1 + 12} ${y1}z"/>`;
    for (let i = 1; i < 9; i++) { const t = i / 9, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; s += `<path class="bpk-garis" d="M${x.toFixed(1)} ${y.toFixed(1)}h12"/>`; }
    return s;
  };
  const JEJANTAS = '<rect class="bpk-kaki" x="0" y="132" width="340" height="8"/><rect class="bpk-jalan" x="0" y="140" width="340" height="26"/>'
    + '<path class="bpk-tanda" d="M10 153h16M46 153h16M82 153h16M118 153h16M154 153h16M190 153h16M226 153h16M262 153h16M298 153h16"/><rect class="bpk-kaki" x="0" y="166" width="340" height="6"/>'
    + '<rect class="fill" x="96" y="60" width="10" height="72"/><rect class="fill" x="234" y="60" width="10" height="72"/>'
    + put(V.kereta.svg, 150, 164, 0.72) + put(V.bas.svg, 262, 161, 0.62, 'scale(-1 1)')
    + tangga(30, 132, 84, 56) + tangga(310, 132, 256, 56)
    + '<rect class="dye" x="84" y="52" width="172" height="8"/><path class="bpk-garis" d="M84 34H256M84 34v18M256 34v18M110 34v18M136 34v18M162 34v18M188 34v18M214 34v18M240 34v18"/>'
    + S.PERSON(150, 52, 0.48, { hair: 'long' }) + S.PERSON(192, 52, 0.48);
  const DALAM_KERETA = '<line class="ground" x1="10" y1="168" x2="330" y2="168"/>'
    + '<path class="dye" d="M20 150v-40q0-10 10-10h30l40-40h120l40 40h40q12 0 12 12v38z"/>'
    + '<path class="bpk-kaca" d="M74 100l32-34h54v34z"/><path class="bpk-kaca" d="M166 66h52l32 34h-84z"/>'
    + '<path class="fill" d="M112 100q0-12 14-12t14 12z"/><circle class="paper" cx="126" cy="80" r="9"/><path class="dye" d="M117 77c1-7 6-10 9-10s8 3 9 10c-3-3-6-4-9-4s-6 1-9 4z"/><circle class="dot" cx="129" cy="80" r="1.4"/>'
    + '<path class="fill" d="M184 100q0-13 15-13t15 13z"/><circle class="paper" cx="199" cy="78" r="10"/><path class="dye" d="M189 75c1-8 6-11 10-11s9 3 10 11c-3-3-7-4-10-4s-7 1-10 4z"/><circle class="dot" cx="203" cy="78" r="1.5"/>'
    + '<path class="bpk-tali" d="M136 90L122 100M210 89L195 100"/><ellipse class="ink" cx="232" cy="90" rx="3" ry="9"/><path class="ink" d="M232 99v6"/>'
    + '<path class="bpk-garis" d="M163 102v40M66 116h10M176 116h10"/><circle class="bpk-kin" cx="304" cy="118" r="4"/>'
    + '<circle class="bpk-roda" cx="82" cy="150" r="18"/><circle class="bpk-hab" cx="82" cy="150" r="7"/><circle class="bpk-roda" cx="262" cy="150" r="18"/><circle class="bpk-hab" cx="262" cy="150" r="7"/>';
  const BASIKAL_SC = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>'
    + '<rect class="fill" x="46" y="100" width="12" height="60" rx="2"/><circle class="dye" cx="52" cy="84" r="30"/>'
    + put(V.basikal.svg, 196, 160, 1.6)
    + '<path class="fill" d="M168 92l10 -42h18l-6 44z"/>'
    + '<path class="bpk-badan" d="M190 56l26 28M176 92l18 22l-4 22M176 92l8 26l-6 14"/>'
    + '<circle class="paper" cx="196" cy="38" r="12"/><circle class="dot" cx="200" cy="38" r="1.6"/><path class="ink" d="M197 44q3 2 6 0"/>'
    + '<path class="dye" d="M181 37a15 15 0 0 1 30 0z"/><path class="bpk-garis" d="M181 37h31M184 39l4 10"/>';
  S.scene('bpk-jalan', JALAN);
  S.scene('bpk-mrt', MRT_SC);
  S.scene('bpk-laut', LAUT);
  S.scene('bpk-lapangan', LAPANGAN);
  S.scene('bpk-lampu', LAMPU_SC);
  S.scene('bpk-lintasan', lintasSvg({ green: false, at: 'tepi' }));
  S.scene('bpk-jejantas', JEJANTAS);
  S.scene('bpk-dalamkereta', DALAM_KERETA);
  S.scene('bpk-basikal', BASIKAL_SC);

  /* =========================================================
     bpk-gambar: vehicles in a grid
     cfg: items (keys of V), labels (true for the names, or a list), bare (no road, rails,
          sea or sky), cols, alt; explore (tap each vehicle to see its name and a fact;
          marked once all are seen).
     ========================================================= */
  S.widget('bpk-gambar', (host, cfg, ctx) => {
    const items = (cfg.items || []).filter((x) => V[x]);
    const explore = !!cfg.explore && !cfg.static;
    const labels = cfg.labels === true ? items.map(nama) : (cfg.labels || null);
    const n = items.length;
    const cols = cfg.cols || (n >= 7 || n === 4 ? 4 : n >= 5 ? 3 : n);
    const seen = new Set();
    let said = null, locked = false;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const w = el('div', 'bpk-gbr');
    const cell = (key, i) => {
      if (explore) return `<button type="button" class="bpk-cell" data-i="${i}" aria-label="Kenderaan ${i + 1}">${cellSvg(key, cfg.bare)}<span class="nm q">?</span></button>`;
      return `<div class="bpk-cell">${cellSvg(key, cfg.bare)}${labels ? `<span class="nm">${esc(labels[i])}</span>` : ''}</div>`;
    };
    w.innerHTML = `<div class="bpk-grid c${cols}" ${explore ? 'role="group"' : 'role="img"'} aria-label="${esc(cfg.alt || items.map(nama).join(', '))}">${items.map(cell).join('')}</div>`
      + (explore ? '<div class="bpk-line" aria-live="polite"></div>' : '');
    host.appendChild(w);
    if (!explore) return { ready: () => true, check: () => ({ ok: true }) };
    keepEnter(w, '.bpk-cell');
    const btns = [...w.querySelectorAll('button.bpk-cell')], lineEl = w.querySelector('.bpk-line');
    function paint() {
      btns.forEach((b, i) => {
        const on = seen.has(i);
        b.classList.toggle('seen', on);
        const nm = b.querySelector('.nm'); nm.textContent = on ? nama(items[i]) : '?'; nm.classList.toggle('q', !on);
        b.setAttribute('aria-label', on ? nama(items[i]) : `Kenderaan ${i + 1}`);
        b.disabled = locked;
      });
      const l = said || ['Tekan setiap kenderaan untuk melihat namanya.', 'Tap each vehicle to see its name.'];
      lineEl.innerHTML = g(l[0], l[1]);
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('button.bpk-cell'); if (!b || locked) return;
      const i = +b.dataset.i, f = FAKTA[items[i]];
      const first = !seen.has(i); seen.add(i);
      said = [f[0], f[1]];
      if (first && seen.size === n) { said = [`${f[0]} Kamu sudah melihat semua kenderaan.`, `${f[1]} You have seen every vehicle.`]; }
      S.sfx('tap'); if (S.pref('readAloud', false)) S.speak(f[0]);
      paint(); changed();
    });
    paint();
    return {
      speak: () => '',
      ready: () => seen.size >= n,
      check: () => ({ ok: true }),
      retry() {},
      reveal() { items.forEach((_, i) => seen.add(i)); said = ['Inilah nama setiap kenderaan.', 'Here is the name of each vehicle.']; paint(); },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     bpk-perjalanan: a journey strip that builds its own sentence
     cfg: who ('Saya' by default), explore n (make n sentences that fit; marked once made),
          task { place } with who (choose a vehicle and the place; marked on Check),
          free (Play: answered at once), static with veh, place and from (a picture only).
     ========================================================= */
  S.widget('bpk-perjalanan', (host, cfg, ctx) => {
    const stat = !!cfg.static;
    const who = cfg.who || 'Saya';
    const target = cfg.task && cfg.task.place;
    const mode = stat ? 'static' : target ? 'task' : cfg.explore ? 'explore' : 'free';
    const need = +cfg.explore || 3;
    const made = new Set();
    let veh = stat ? cfg.veh : null, place = stat ? cfg.place : null, marks = null, said = null, locked = stat, anim = false;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const w = el('div', 'bpk-jln');
    if (stat) {
      w.innerHTML = `<div class="bpk-strip"><svg class="pic-svg" viewBox="0 14 340 136" role="img" aria-label="${esc(cfg.alt || `${who}, ${nama(veh)}, ${PL[place].nama}`)}">${strip({ who, veh, place, from: cfg.from })}</svg></div>`;
      host.appendChild(w);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const chip = (attr, val, inner) => `<button type="button" class="bpk-chip" data-${attr}="${val}">${inner}</button>`;
    w.innerHTML = '<div class="bpk-strip"></div><div class="bpk-ayat" aria-live="polite"></div>'
      + `<div><div class="bpk-lab">Kenderaan</div><div class="bpk-chips">${JV.map((x) => chip('v', x, `${ico(V[x])}<span>${nama(x)}</span>`)).join('')}</div></div>`
      + `<div><div class="bpk-lab">Ke mana?</div><div class="bpk-chips">${JP.map((x) => chip('p', x, `${ico(D[x])}<span>${PL[x].nama}</span>`)).join('')}</div></div>`
      + '<div class="bpk-line" aria-live="polite"></div>';
    host.appendChild(w);
    keepEnter(w, '.bpk-chip');
    const stripEl = w.querySelector('.bpk-strip'), ayatEl = w.querySelector('.bpk-ayat'), lineEl = w.querySelector('.bpk-line');
    const chips = [...w.querySelectorAll('.bpk-chip')];
    const whoObj = who === 'Saya' ? ['kamu', 'you'] : [who, who];
    const sentence = () => `${who} naik ${veh ? nama(veh) : '…'} ke ${place ? PL[place].nama : '…'}.`;
    function paint() {
      stripEl.innerHTML = `<svg class="pic-svg" viewBox="0 14 340 136" role="img" aria-label="${esc(sentence())}">${strip({ who, veh, place, anim })}</svg>`;
      anim = false;
      const slot = (txt, m) => `<span class="bpk-slot${txt ? ' on' : ''}${m ? ' ' + m : ''}">${txt || ' '}</span>`;
      ayatEl.innerHTML = `${esc(who)} naik ${slot(veh && nama(veh), marks && marks.v)} ke ${slot(place && PL[place].nama, marks && marks.p)}.`;
      chips.forEach((b) => {
        const v = b.dataset.v, p = b.dataset.p, on = v ? v === veh : p === place;
        b.setAttribute('aria-pressed', String(on));
        const m = marks && (v ? marks.v : marks.p);
        b.classList.toggle('right', !!(on && m === 'right'));
        b.classList.toggle('wrong', !!(on && m === 'wrong'));
        b.disabled = locked;
      });
      let l = said;
      if (!l) {
        if (mode === 'task') l = [`Pilih kenderaan dan tempat untuk ayat ${k(who)}.`, `Choose a vehicle and a place for ${who}’s sentence.`];
        else if (mode === 'explore') l = [`Pilih kenderaan dan tempat. Bina ${need} ayat.`, `Choose a vehicle and a place. Make ${need} sentences.`];
        else l = ['Pilih kenderaan dan tempat. Ayat itu terbina sendiri.', 'Choose a vehicle and a place. The sentence builds itself.'];
      }
      lineEl.innerHTML = g(l[0], l[1]);
    }
    /** What the line says once both are chosen (explore and free answer at once). */
    function verdict() {
      if (fits(veh, place)) return [`Ya. ${cap(nama(veh))} boleh membawa ${whoObj[0]} ke ${PL[place].nama}.`, `Yes. ${cap(EN[veh])} can take ${whoObj[1]} to ${PL[place].en}.`, true];
      const r = whyNot(veh, place); return [r[0], r[1], false];
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.bpk-chip'); if (!b || locked) return;
      marks = null;
      if (b.dataset.v) { veh = b.dataset.v; anim = !S.reducedMotion(); } else place = b.dataset.p;
      if (veh && place) {
        if (mode === 'task') { said = [`Ayat ${who}: ${k(sentence())}`, 'Press Check when you are ready.']; S.sfx('tap'); }
        else {
          const [ms, en, ok] = verdict();
          said = [ms, en];
          if (ok && mode === 'explore') {
            const key = veh + '|' + place, fresh = !made.has(key); made.add(key);
            const c = Math.min(made.size, need);
            if (fresh && made.size === need) { said[0] += ` Kamu sudah membina ${need} ayat.`; said[1] += ` You have made ${need} sentences.`; }
            else if (made.size < need) { said[0] += ` Ayat ${c} daripada ${need}.`; said[1] += ` Sentence ${c} of ${need}.`; }
          }
          S.sfx(ok ? 'ok' : 'no');
          if (ok && S.pref('readAloud', false)) S.speak(sentence());
        }
      } else {
        said = b.dataset.v ? [`Kamu memilih ${k(nama(veh))}. Sekarang pilih tempat.`, `You chose ${EN[veh]}. Now choose a place.`]
          : [`Kamu memilih ${k(PL[place].nama)}. Sekarang pilih kenderaan.`, `You chose ${PL[place].en}. Now choose a vehicle.`];
        S.sfx('tap');
      }
      paint(); changed();
    });
    paint();
    return {
      speak: () => JV.map(nama).join(', ') + '. ' + JP.map((x) => PL[x].nama).join(', '),
      ready: () => (mode === 'explore' ? made.size >= need : mode === 'task' ? !!(veh && place) : true),
      check() {
        if (mode !== 'task') return { ok: true };
        const pOk = place === target, vOk = fits(veh, target);
        if (pOk && vOk) { marks = { v: 'right', p: 'right' }; said = [`${sentence()} ${verdict()[0]}`, verdict()[1]]; paint(); return { ok: true }; }
        marks = { v: vOk || !pOk ? '' : 'wrong', p: pOk ? '' : 'wrong' };
        said = ['Lihat pilihan yang bertanda merah.', 'Look at the choice marked in red.'];
        paint();
        if (!pOk) return { ok: false, msg: g(`${who} mahu pergi ke ${PL[target].nama}. Baca tempat yang kamu pilih sekali lagi.`, `${who} wants to go to ${PL[target].en}. Read the place you chose again.`) };
        const r = whyNot(veh, target);
        return { ok: false, msg: g(r[0], r[1]) };
      },
      retry() {
        if (marks) { if (marks.v === 'wrong') veh = null; if (marks.p === 'wrong') place = null; }
        marks = null; said = null; paint();
      },
      reveal() {
        if (mode === 'task') { veh = PL[target].ok[0]; place = target; marks = { v: 'right', p: 'right' }; said = [`Inilah ayatnya: ${k(sentence())}`, 'Here is the sentence.']; }
        else { [['bas', 'sekolah'], ['feri', 'ubin'], ['kapalterbang', 'jepun']].forEach(([a, b]) => made.add(a + '|' + b)); veh = 'feri'; place = 'ubin'; said = ['Inilah satu ayat: Siti naik feri ke Pulau Ubin.', 'Here is one sentence.']; }
        paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     bpk-lintas: cross at the pedestrian crossing on the green man
     cfg: who (Siti by default), free (Play). Tekan butang starts the wait; the light turns
     green a moment later. Lintas on green walks her across; on red she stays on the kerb.
     In a lesson it is marked on Check: right if she crossed on green.
     ========================================================= */
  S.widget('bpk-lintas', (host, cfg, ctx) => {
    const free = !!(cfg.free || (ctx && ctx.free));
    const who = cfg.who || 'Siti';
    const hair = (WHO[who] || {}).hair;
    let light, crossed, tried, said, locked = false, timer = null, mark = null;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    function reset() { clearTimeout(timer); timer = null; light = 'merah'; crossed = false; tried = null; said = null; mark = null; }
    reset();
    const w = el('div', 'bpk-lintas');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="Sebatang jalan raya dengan lintasan pejalan kaki dan lampu isyarat. ${esc(who)} di tepi jalan.">${LINTAS_BG}
      <g data-g="bas"><g class="bpk-lj">${LAJU_KIRI}</g>${put(V.bas.svg, 290, 82, 0.5, 'scale(-1 1)')}</g>
      <g class="bpk-gerak" data-g="kereta"><g class="bpk-lj">${LAJU_KANAN}</g>${put(V.kereta.svg, 72, 124, 0.75)}</g>
      <g data-g="lampu"></g>
      <rect class="bpk-kotaklampu" x="227" y="126" width="15" height="17" rx="2"/><circle data-g="butang" class="paper" cx="234.5" cy="134.5" r="3.8"/>
      <g data-g="cincin"></g>
      <g class="bpk-siti" data-g="siti">${S.PERSON(170, 166, 0.52, { hair })}</g></svg>
      <div class="bpk-acts"><button type="button" class="bpk-btn" data-a="tekan">Tekan butang</button><button type="button" class="bpk-btn" data-a="lintas">Lintas</button></div>
      ${free ? '<div class="bpk-acts" data-g="semula" hidden><button type="button" class="btn">Mula semula</button></div>' : ''}
      <div class="bpk-line" aria-live="polite"></div>`;
    host.appendChild(w);
    keepEnter(w, '.bpk-btn,.btn');
    const q = (s) => w.querySelector(s);
    const lampEl = q('[data-g="lampu"]'), btnDot = q('[data-g="butang"]'), ring = q('[data-g="cincin"]'), siti = q('[data-g="siti"]');
    const kereta = q('[data-g="kereta"]'), lineEl = q('.bpk-line'), again = q('[data-g="semula"]');
    const bTekan = q('[data-a="tekan"]'), bLintas = q('[data-a="lintas"]');
    function paint() {
      const green = light === 'hijau';
      lampEl.innerHTML = lampu(218, 40, 11, green);
      btnDot.setAttribute('class', light === 'tunggu' ? 'bpk-kin' : 'paper');
      ring.innerHTML = mark ? `<ellipse class="bpk-cincin ${mark}" cx="234" cy="68" rx="24" ry="36"/>` : '';
      siti.style.transform = crossed ? 'translateY(-124px)' : 'none';
      kereta.style.transform = green ? 'translateX(16px)' : 'none';
      w.querySelectorAll('.bpk-lj').forEach((x) => { x.style.display = green ? 'none' : ''; });
      bTekan.disabled = locked || crossed; bLintas.disabled = locked || crossed;
      if (again) again.hidden = !crossed;
      const l = said || [`${who} di tepi jalan. Lampu isyarat merah.`, `${who} is at the side of the road. The light is red.`];
      lineEl.innerHTML = g(l[0], l[1]);
    }
    const speakLine = (ms) => { if (S.pref('readAloud', false)) S.speak(ms); };
    function turnGreen() {
      timer = null; light = 'hijau'; mark = null;
      said = [`Lampu hijau. Kereta berhenti. ${who} boleh melintas sekarang.`, `The light is green. The cars stop. ${who} can cross now.`];
      S.sfx('tap'); speakLine(said[0]); paint();
    }
    w.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-g="semula"] .btn')) { reset(); S.sfx('tap'); paint(); changed(); return; }
      const b = ev.target.closest('.bpk-btn'); if (!b || locked || crossed) return;
      mark = null;
      if (b.dataset.a === 'tekan') {
        if (light === 'merah') {
          light = 'tunggu';
          said = [`${who} menekan butang. Tunggu lampu hijau.`, `${who} presses the button. Wait for the green light.`];
          timer = setTimeout(turnGreen, 1500);
        } else if (light === 'tunggu') said = [`${who} sudah menekan butang. Tunggu sebentar.`, `${who} has pressed the button. Wait a moment.`];
        else said = [`Lampu sudah hijau. ${who} boleh melintas.`, `The light is already green. ${who} can cross.`];
        S.sfx('tap');
      } else if (light === 'hijau') {
        crossed = true; tried = 'hijau';
        said = [`${who} melintas jalan di lintasan pejalan kaki. ${who} selamat sampai.`, `${who} crosses at the pedestrian crossing and gets across safely.`];
        S.sfx('ok');
      } else {
        tried = 'merah'; mark = 'no';
        said = [`Lampu masih merah. Kereta sedang bergerak. ${who} berhenti dan tidak melintas.`, `The light is still red. The cars are moving. ${who} stops and does not cross.`];
        S.sfx('no');
      }
      speakLine(said[0]); paint(); changed();
    });
    paint();
    return {
      speak: () => `Lampu isyarat ${light === 'hijau' ? 'hijau' : 'merah'}. Tekan butang. Lintas.`,
      ready: () => free || tried != null,
      check() {
        if (free) return { ok: true };
        if (tried === 'hijau') { mark = 'ok'; paint(); return { ok: true }; }
        mark = 'no'; paint();
        return { ok: false, msg: g(`${who} mahu melintas semasa lampu merah. Itu tidak selamat. Apakah yang ${who} perlu tunggu?`, `${who} tried to cross on a red light. That is not safe. What does ${who} need to wait for?`) };
      },
      retry() { reset(); paint(); changed(); },
      reveal() {
        if (free) return;
        clearTimeout(timer); timer = null;
        light = 'hijau'; crossed = true; tried = 'hijau'; mark = 'ok';
        said = [`Inilah caranya. ${who} menekan butang, menunggu lampu hijau, kemudian melintas.`, `Here is how. ${who} presses the button, waits for the green light, then crosses.`];
        paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() { clearTimeout(timer); timer = null; },
    };
  });

  /* ---------- figures and words used by the lessons ---------- */
  const gbr = (items, o) => Object.assign({ type: 'bpk-gambar', items, static: true }, o || {});
  const jalan = (who, veh, place, alt, from) => ({ type: 'bpk-perjalanan', static: true, who, veh, place, from, alt });
  const tiga = () => box(`<div class="bpk-tiga">${[
    ['darat', ['kereta', 'mrt'], 'bas, kereta, MRT'],
    ['laut', ['kapal', 'feri'], 'kapal, feri, bot'],
    ['udara', ['kapalterbang'], 'kapal terbang'],
  ].map(([h, ics, words]) => `<div><b>${h}</b><div class="ik">${ics.map((x) => ico(V[x])).join('')}</div><span>${words}</span></div>`).join('')}</div>`);
  const L1 = ['bas', 'kereta', 'teksi', 'van', 'lori', 'motosikal', 'basikal'];
  const VEH = ['bas', 'kereta', 'teksi', 'van', 'lori', 'motosikal', 'basikal'];
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const CHOOSE = g('Pilih yang betul untuk gambar ini.', 'Choose the right words for this picture.');
  const LOOK_FILL = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.');
  const NAME_Q = g('Apakah nama kenderaan ini dalam bahasa Melayu?', 'What is this vehicle called in Malay?');

  window.Studio.topic({
    id: 'b-angkut', subject: 'malay', title: 'Pengangkutan',
    unit: 'Kosa kata',
    blurb: g('Kenali kenderaan dan tempat kenderaan bergerak. Katakan bagaimana kamu pergi ke sesuatu tempat, dan ikut peraturan jalan raya.',
      'Meet vehicles and where they move. Say how you go somewhere, and follow the rules of the road.'),
    badge: { name: 'Penumpang bijak', glyph: 'step' },
    lessons: [
      /* ---------------- 1. vehicles ---------------- */
      {
        id: 'kenderaan', title: 'Kenderaan', mins: 5,
        goal: g('Namakan kenderaan dalam bahasa Melayu, dan kira kenderaan dengan sebuah.', 'Name vehicles in Malay, and count them with sebuah.'),
        screens: [
          { type: 'widget', text: g('Ada banyak jenis kenderaan di jalan raya.', 'There are many kinds of vehicles on the road.'),
            ask: g('Tekan setiap kenderaan untuk melihat namanya.', 'Tap each vehicle to see its name.'),
            widget: { type: 'bpk-gambar', items: L1, explore: true, alt: 'Tujuh kenderaan' },
            why: g('Bas, kereta, teksi, van, lori, motosikal dan basikal ialah kenderaan.', 'Buses, cars, taxis, vans, lorries, motorcycles and bicycles are vehicles.') },
          { type: 'say', title: 'Kenderaan',
            text: g(`${term('Kenderaan')} membawa orang dan barang dari satu tempat ke tempat lain.`, 'Vehicles carry people and things from one place to another.'),
            fig: gbr(L1, { labels: true, alt: 'Bas, kereta, teksi, van, lori, motosikal dan basikal' }) },
          { type: 'choice', fig: pic('bpk-jalan', 'Jalan raya. Ada sebuah bas, sebuah teksi, sebuah lori yang membawa kotak dan sebuah motosikal.'),
            text: g('Lihat jalan raya ini.', 'Look at this road.'),
            ask: g('Kenderaan manakah yang membawa barang?', 'Which vehicle is carrying things?'),
            options: ['lori', 'bas', 'teksi'], answer: 0, cols: true,
            wrong: { 1: g('Bas membawa ramai orang. Cari kenderaan yang ada kotak di atasnya.', 'A bus carries many people. Find the vehicle with boxes on it.'),
              2: g('Teksi membawa orang. Cari kenderaan yang ada kotak di atasnya.', 'A taxi carries people. Find the vehicle with boxes on it.') },
            hint: g('Cari kotak dalam gambar.', 'Look for boxes in the picture.'),
            why: g('Lori membawa barang. Bas dan teksi membawa orang.', 'A lorry carries things. Buses and taxis carry people.') },
          { type: 'choice', fig: gbr(['motosikal'], { alt: 'Gambar sebuah kenderaan' }),
            ask: NAME_Q,
            options: ['motosikal', 'motorcycle', 'basikal'], answer: 0, cols: true,
            wrong: { 1: g('Motorcycle ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Motorcycle is English. In a Malay sentence, use the Malay word.'),
              2: g('Basikal tiada enjin. Lihat bahagian tengah kenderaan ini.', 'A bicycle has no engine. Look at the middle of this vehicle.') },
            hint: g('Kenderaan ini ada dua roda dan enjin.', 'This vehicle has two wheels and an engine.'),
            why: g('Ini motosikal. Motosikal ada dua roda dan enjin. Basikal ada dua roda, tetapi tiada enjin.', 'A motorcycle has two wheels and an engine. A bicycle has two wheels but no engine.') },
          { type: 'sort', ask: g('Perkataan ini perkataan Melayu atau perkataan Inggeris?', 'Is this a Malay word or an English word?'), bins: ['Melayu', 'Inggeris'],
            items: [['bas', 0], ['bus', 1], ['teksi', 0], ['taxi', 1], ['lori', 0], ['lorry', 1]],
            hint: g('Ejaan Melayu dan ejaan Inggeris hampir sama. Baca setiap huruf.', 'The Malay and English spellings look alike. Read every letter.'),
            why: g('Bas, teksi dan lori ialah perkataan Melayu. Bus, taxi dan lorry ialah perkataan Inggeris.', 'Bas, teksi and lori are Malay. Bus, taxi and lorry are English.') },
          { type: 'say', title: 'Sebuah',
            text: g(`Kita mengira kenderaan dengan ${term('sebuah')}, seperti dalam topik Penjodoh bilangan.`, 'We count vehicles with sebuah, as in the topic on counting words.'),
            fig: chips(['sebuah bas', 'sebuah teksi', 'sebuah lori', 'sebuah basikal']) },
          { type: 'choice', fig: gbr(['basikal'], { alt: 'Gambar sebuah basikal' }),
            ask: CHOOSE,
            options: ['sebuah basikal', 'seekor basikal', 'sebatang basikal'], answer: 0,
            wrong: { 1: g('Seekor untuk haiwan. Basikal ialah kenderaan.', 'Seekor is for animals. A bicycle is a vehicle.'),
              2: g('Sebatang untuk benda yang panjang, seperti pensel. Basikal ialah kenderaan.', 'Sebatang is for long things, like a pencil. A bicycle is a vehicle.') },
            hint: g('Ingat penjodoh bilangan untuk kenderaan.', 'Remember the counting word for vehicles.'),
            why: g('Sebuah basikal. Kita mengira kenderaan dengan sebuah.', 'We count vehicles with sebuah.') },
          { type: 'fill', fig: gbr(['lori', 'lori', 'lori'], { alt: 'Tiga buah lori' }),
            template: 'Ada tiga {0} lori di jalan raya.', bank: ['buah', 'ekor', 'sebuah'], answers: ['buah'],
            ask: LOOK_FILL,
            wrong: { ekor: g('Ekor untuk haiwan. Lori ialah kenderaan.', 'Ekor is for animals. A lorry is a vehicle.'),
              sebuah: g('Ada tiga lori. Apabila ada nombor, kita buang se.', 'There are three lorries. When there is a number, we drop se.') },
            hint: g('Ada nombor tiga sebelum tempat kosong.', 'There is the number three before the gap.'),
            why: g('Ada tiga buah lori. Kita buang se kerana ada nombor.', 'We drop se because there is a number.') },
          { type: 'write', fig: pic('bpk-jalan', 'Jalan raya. Ada sebuah bas, sebuah teksi, sebuah lori dan sebuah motosikal.'),
            ask: g('Tulis satu ayat tentang satu kenderaan dalam gambar. Gunakan sebuah.', 'Write a sentence about one vehicle in the picture. Use sebuah.'),
            min: 3, need: ['sebuah', VEH],
            needMsg: g('Gunakan sebuah, dan nama satu kenderaan dalam gambar.', 'Use sebuah and the name of one vehicle in the picture.'),
            endMsg: END, example: 'Saya melihat sebuah bas.',
            hint: g('Mulakan dengan Saya melihat. Kemudian tulis sebuah dan nama kenderaan.', 'Start with Saya melihat. Then write sebuah and the vehicle’s name.'),
            why: g('Kita mengira kenderaan dengan sebuah: sebuah bas, sebuah lori.', 'We count vehicles with sebuah.') },
        ],
        takeaways: [
          g('Kenderaan membawa orang dan barang: bas, kereta, teksi, van, lori, motosikal dan basikal.', 'Vehicles carry people and things.'),
          g('Dalam ayat Melayu, gunakan perkataan Melayu: bas, bukan bus.', 'In a Malay sentence, use the Malay word: bas, not bus.'),
          g('Kita mengira kenderaan dengan sebuah: sebuah lori, tiga buah lori.', 'We count vehicles with sebuah: one lorry, three lorries.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan tiga kenderaan. Penjodoh bilangan apakah untuk kenderaan?', 'In your own words: name three vehicles. Which counting word is for vehicles?'),
          ref: g('Bas, kereta dan lori ialah kenderaan. Kita mengira kenderaan dengan sebuah, seperti sebuah bas.', 'Buses, cars and lorries are vehicles. We count them with sebuah.') },
      },
      /* ---------------- 2. land, sea and air ---------------- */
      {
        id: 'darat', title: 'Darat, laut dan udara', mins: 5,
        goal: g('Katakan di mana setiap kenderaan bergerak: di darat, di laut atau di udara.', 'Say where each vehicle moves: on land, at sea or in the air.'),
        screens: [
          { type: 'choice', fig: pic('bpk-laut', 'Laut. Ada sebuah kapal yang besar, sebuah feri dan sebuah bot. Ada jeti di tepi laut.'),
            ask: g('Lihat gambar. Di manakah kenderaan ini bergerak?', 'Look at the picture. Where do these vehicles move?'),
            options: ['di laut', 'di jalan raya', 'di udara'], answer: 0, cols: true,
            wrong: { 1: g('Lihat di bawah kenderaan itu. Adakah ada jalan raya?', 'Look under the vehicles. Is there a road?'),
              2: g('Kenderaan ini tidak terbang. Lihat di bawahnya.', 'These vehicles do not fly. Look under them.') },
            hint: g('Lihat apa yang ada di bawah kenderaan itu.', 'Look at what is under the vehicles.'),
            why: g('Kenderaan ini bergerak di laut. Ada air di bawahnya.', 'These vehicles move at sea. There is water under them.') },
          { type: 'say', title: 'Kenderaan di laut',
            text: g(`${term('Kapal')}, ${term('feri')} dan ${term('bot')} bergerak di laut. Kapal paling besar. Bot paling kecil.`, 'Ships, ferries and boats move at sea. A ship is the biggest. A boat is the smallest.'),
            fig: gbr(['kapal', 'feri', 'bot'], { labels: true, alt: 'Kapal, feri dan bot' }) },
          { type: 'choice', fig: pic('bpk-lapangan', 'Lapangan terbang. Sebuah kapal terbang naik ke langit.'),
            text: g('Ini lapangan terbang.', 'This is an airport.'),
            ask: g('Kenderaan apakah yang terbang di udara?', 'Which vehicle flies in the air?'),
            options: ['kapal terbang', 'kapal', 'bot'], answer: 0,
            wrong: { 1: g('Kapal bergerak di laut. Kenderaan dalam gambar ada sayap.', 'A ship moves at sea. The vehicle in the picture has wings.'),
              2: g('Bot kecil dan bergerak di air. Kenderaan dalam gambar ada sayap.', 'A boat is small and moves on water. The vehicle in the picture has wings.') },
            hint: g('Lihat sayap kenderaan itu.', 'Look at the vehicle’s wings.'),
            why: g(`${term('Kapal terbang')} ada sayap. Ia terbang ${term('di udara')}.`, 'A plane has wings. It flies in the air.') },
          { type: 'choice', fig: pic('bpk-mrt', 'Stesen MRT. Siti berdiri di platform dan menunggu. Ada papan tanda MRT dan landasan yang kosong.'),
            text: g('Siti menunggu di stesen.', 'Siti is waiting at the station.'),
            ask: g('Kenderaan apakah yang Siti tunggu?', 'Which vehicle is Siti waiting for?'),
            options: ['MRT', 'bas', 'feri'], answer: 0, cols: true,
            wrong: { 1: g('Kita menunggu bas di perhentian bas, di tepi jalan raya. Baca papan tanda di stesen.', 'We wait for a bus at a bus stop, beside the road. Read the sign at the station.'),
              2: g('Feri bergerak di laut. Adakah ada laut di stesen ini?', 'A ferry moves at sea. Is there sea at this station?') },
            hint: g('Baca papan tanda di stesen itu.', 'Read the sign at the station.'),
            why: g(`MRT bergerak di atas ${term('landasan')}. Kereta api juga bergerak di atas landasan.`, 'The MRT runs on tracks. A train runs on tracks too.') },
          { type: 'say', title: 'Darat, laut dan udara',
            text: g(`Kenderaan bergerak di ${term('darat')}, di laut atau di udara. Di darat, ada jalan raya dan landasan.`, 'Vehicles move on land, at sea or in the air. On land there are roads and tracks.'),
            fig: tiga() },
          { type: 'sort', ask: g('Di manakah kenderaan ini bergerak?', 'Where does this vehicle move?'), bins: ['darat', 'laut', 'udara'],
            items: [['feri', 1], ['kereta api', 0], ['kapal terbang', 2], ['motosikal', 0], ['bot', 1], ['teksi', 0]],
            hint: g('Fikirkan apa yang ada di bawah setiap kenderaan: jalan, air atau langit.', 'Think of what is under each vehicle: a road, water or sky.'),
            why: g('Kereta api, motosikal dan teksi di darat. Feri dan bot di laut. Kapal terbang di udara.', 'Trains, motorcycles and taxis are on land. Ferries and boats are at sea. Planes are in the air.') },
          { type: 'choice', fig: gbr(['kapal'], { alt: 'Gambar sebuah kenderaan di laut' }),
            ask: g('Apakah nama kenderaan ini?', 'What is this vehicle called?'),
            options: ['kapal', 'kapal terbang', 'kereta api'], answer: 0,
            wrong: { 1: g('Kapal terbang ada sayap dan terbang di udara. Kenderaan ini bergerak di laut.', 'A plane has wings and flies in the air. This vehicle moves at sea.'),
              2: g('Kereta api bergerak di atas landasan. Kenderaan ini bergerak di laut.', 'A train runs on tracks. This vehicle moves at sea.') },
            hint: g('Lihat di bawah kenderaan itu. Adakah ia ada sayap?', 'Look under the vehicle. Does it have wings?'),
            why: g('Ini sebuah kapal. Kapal bergerak di laut. Kapal terbang ialah kenderaan lain: ia terbang di udara.', 'This is a ship. It moves at sea. A plane is a different vehicle: it flies in the air.') },
          { type: 'choice', fig: gbr(['kapalterbang'], { alt: 'Gambar sebuah kapal terbang di langit' }),
            ask: WHICH,
            options: ['Ada sebuah kapal terbang di udara.', 'Ada seekor kapal terbang di udara.', 'Ada sebuah kapal terbang di laut.'], answer: 0,
            wrong: { 1: g('Seekor untuk haiwan, seperti burung. Kapal terbang terbang seperti burung, tetapi ia kenderaan.', 'Seekor is for animals, like birds. A plane flies like a bird, but it is a vehicle.'),
              2: g('Lihat gambar. Adakah kapal terbang itu di laut?', 'Look at the picture. Is the plane at sea?') },
            hint: g('Semak penjodoh bilangan, dan tempat kapal terbang itu.', 'Check the counting word, and where the plane is.'),
            why: g('Ada sebuah kapal terbang di udara. Kenderaan dikira dengan sebuah.', 'Vehicles are counted with sebuah.') },
          { type: 'write', fig: pic('bpk-laut', 'Laut. Ada sebuah kapal, sebuah feri dan sebuah bot.'),
            ask: g('Tulis satu ayat tentang satu kenderaan dalam gambar. Gunakan di laut.', 'Write a sentence about one vehicle in the picture. Use di laut.'),
            min: 3, need: [['kapal', 'feri', 'bot'], 'di', 'laut'],
            needMsg: g('Tulis nama satu kenderaan dalam gambar, dan gunakan di laut.', 'Write the name of one vehicle in the picture, and use di laut.'),
            endMsg: END, example: 'Sebuah feri bergerak di laut.',
            hint: g('Namakan satu kenderaan. Kemudian tulis apa yang ia buat di laut.', 'Name one vehicle. Then write what it does at sea.'),
            why: g('Kapal, feri dan bot bergerak di laut.', 'Ships, ferries and boats move at sea.') },
        ],
        takeaways: [
          g('Bas dan kereta bergerak di jalan raya. Kereta api dan MRT bergerak di atas landasan.', 'Buses and cars move on roads. Trains and the MRT run on tracks.'),
          g('Kapal, feri dan bot bergerak di laut. Kapal terbang terbang di udara.', 'Ships, ferries and boats move at sea. Planes fly in the air.'),
          g('Kapal dan kapal terbang ialah dua kenderaan yang berlainan.', 'A ship and a plane are two different vehicles.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan satu kenderaan di darat, satu di laut dan satu di udara.', 'In your own words: name one vehicle on land, one at sea and one in the air.'),
          ref: g('Bas bergerak di darat. Feri bergerak di laut. Kapal terbang terbang di udara.', 'A bus moves on land. A ferry moves at sea. A plane flies in the air.') },
      },
      /* ---------------- 3. journeys ---------------- */
      {
        id: 'naik', title: 'Saya naik bas', mins: 5,
        goal: g('Katakan bagaimana kamu pergi ke sesuatu tempat: Saya naik bas ke sekolah.', 'Say how you go somewhere: Saya naik bas ke sekolah.'),
        screens: [
          { type: 'widget', text: g('Siti suka pergi ke banyak tempat.', 'Siti likes going to lots of places.'),
            ask: g('Pilih kenderaan dan tempat. Bina tiga ayat yang betul.', 'Choose a vehicle and a place. Make three sentences that work.'),
            widget: { type: 'bpk-perjalanan', who: 'Siti', explore: 3 },
            why: g('Kita berkata naik, nama kenderaan, kemudian ke dan nama tempat.', 'We say naik, the vehicle, then ke and the place.') },
          { type: 'say', title: 'Naik',
            text: [g(`Kita berkata ${term('naik')} apabila kita pergi dengan kenderaan. Selepas itu, ke dan nama tempat.`, 'We say naik when we go by a vehicle. Then ke and the name of the place.'),
              g('Kita juga boleh berkata menaiki bas.', 'We can also say menaiki bas.')],
            fig: parts([['siapa', 'Siti'], ['naik apa', 'naik bas', true], ['ke mana', 'ke sekolah']]) },
          { type: 'choice', fig: jalan('Ali', 'bas', 'sekolah', 'Ali, sebuah bas dan sekolah.'),
            ask: WHICH,
            options: ['Ali naik bas ke sekolah.', 'Ali naik bas di sekolah.', 'Ali naik bus ke sekolah.'], answer: 0,
            wrong: { 1: g('Di untuk tempat kita berada. Ali sedang menuju sekolah. Ingat topik Kata sendi nama.', 'Di is for where we are. Ali is on his way to school. Remember the topic on where words.'),
              2: g('Bus ialah ejaan Inggeris. Apakah ejaan Melayunya?', 'Bus is the English spelling. What is the Malay spelling?') },
            hint: g('Semak nama kenderaan, dan kata sebelum sekolah.', 'Check the vehicle’s name, and the word before sekolah.'),
            why: g('Ali naik bas ke sekolah. Ke untuk tempat yang kita tuju.', 'Ke is for the place we are going to.') },
          { type: 'fill', fig: jalan('Ayah', 'mrt', 'pejabat', 'Ayah di depan rumah. MRT. Pejabat ayah.', 'rumah'),
            text: g('Ayah pergi ke tempat kerja.', 'Dad goes to work.'),
            template: 'Ayah naik MRT {0} rumah {1} pejabat.', bank: ['dari', 'ke', 'di'], answers: ['dari', 'ke'],
            ask: LOOK_FILL,
            wrong: { dari: g('Dari untuk tempat kita bermula. Adakah ayah bermula di pejabat?', 'Dari is for where we start. Does Dad start at the office?'),
              ke: g('Ke untuk tempat yang kita tuju. Adakah ayah menuju rumah?', 'Ke is for the place we go to. Is Dad going towards home?'),
              di: g('Di untuk tempat kita berada. Ayah sedang bergerak.', 'Di is for where we are. Dad is on the move.') },
            hint: g('Di manakah ayah bermula? Ke manakah ayah pergi?', 'Where does Dad start? Where does he go?'),
            why: g('Ayah naik MRT dari rumah ke pejabat. Dari untuk tempat kita bermula, dan ke untuk tempat yang kita tuju.', 'Dari is for where we start, and ke for where we go.') },
          { type: 'widget', text: g('Mira mahu pergi ke Pulau Ubin. Pulau Ubin ialah sebuah pulau.', 'Mira wants to go to Pulau Ubin. Pulau Ubin is an island.'),
            ask: g('Pilih kenderaan dan tempat untuk ayat Mira.', 'Choose a vehicle and a place for Mira’s sentence.'),
            widget: { type: 'bpk-perjalanan', who: 'Mira', task: { place: 'ubin' } },
            hint: g('Ada laut di antara Singapura dan Pulau Ubin.', 'There is sea between Singapore and Pulau Ubin.'),
            why: g('Mira naik feri ke Pulau Ubin. Feri bergerak di laut.', 'Mira takes a ferry to Pulau Ubin. A ferry moves at sea.') },
          { type: 'say', title: 'Bagaimanakah dan Ke manakah',
            text: g(`${term('Bagaimanakah')} bertanya tentang cara kita pergi. ${term('Ke manakah')} bertanya tentang tempat yang kita tuju.`, 'Bagaimanakah asks how we go. Ke manakah asks where we are going.'),
            fig: qa([['Bagaimanakah kamu pergi ke sekolah?', 'Saya naik bas ke sekolah.'], ['Ke manakah kamu pergi?', 'Saya pergi ke pasar.']]) },
          { type: 'choice', text: g('Cikgu bertanya, “Bagaimanakah kamu pergi ke sekolah?”', 'The teacher asks, “How do you go to school?”'),
            ask: g('Jawapan manakah yang betul?', 'Which answer is right?'),
            options: ['Saya naik bas ke sekolah.', 'Saya pergi ke sekolah pada pukul tujuh.', 'Saya belajar di sekolah.'], answer: 0,
            wrong: { 1: g('Pukul tujuh memberitahu masa. Bagaimanakah bertanya tentang cara kamu pergi.', 'Seven o’clock tells a time. Bagaimanakah asks how you go.'),
              2: g('Ayat ini memberitahu apa yang kamu buat di sekolah. Cikgu bertanya tentang cara kamu pergi.', 'This tells what you do at school. The teacher asks how you get there.') },
            hint: g('Bagaimanakah bertanya tentang cara kita pergi.', 'Bagaimanakah asks how we go.'),
            why: g('Saya naik bas ke sekolah. Jawapan untuk Bagaimanakah memberitahu cara kita pergi.', 'The answer to Bagaimanakah tells how we go.') },
          { type: 'choice', fig: jalan('Siti', 'feri', 'ubin', 'Siti, sebuah feri di laut, dan Pulau Ubin.'),
            text: g('Ali bertanya, “Ke manakah Siti pergi?”', 'Ali asks, “Where is Siti going?”'),
            ask: g('Lihat gambar. Jawapan manakah yang betul?', 'Look at the picture. Which answer is right?'),
            options: ['Siti pergi ke Pulau Ubin.', 'Siti naik feri.', 'Siti pergi pada hari Sabtu.'], answer: 0,
            wrong: { 1: g('Naik feri memberitahu cara Siti pergi. Ke manakah bertanya tentang tempat.', 'Naik feri tells how Siti goes. Ke manakah asks about a place.'),
              2: g('Pada hari Sabtu memberitahu masa. Ke manakah bertanya tentang tempat.', 'Pada hari Sabtu tells a time. Ke manakah asks about a place.') },
            hint: g('Ke manakah bertanya tentang tempat yang kita tuju.', 'Ke manakah asks about the place we are going to.'),
            why: g('Siti pergi ke Pulau Ubin. Jawapan untuk Ke manakah memberitahu tempat.', 'The answer to Ke manakah tells a place.') },
          { type: 'write',
            ask: g('Bagaimanakah kamu pergi ke sekolah? Jawab dengan satu ayat.', 'How do you go to school? Answer with one sentence.'),
            min: 4, need: [['naik', 'menaiki', 'berjalan', 'menunggang'], 'ke', 'sekolah'],
            needMsg: g('Tulis cara kamu pergi, kemudian ke sekolah.', 'Write how you go, then ke sekolah.'),
            endMsg: END, example: 'Saya naik bas ke sekolah.',
            hint: g('Mulakan dengan Saya. Kemudian tulis naik dan nama kenderaan.', 'Start with Saya. Then write naik and the vehicle.'),
            hint2: g('Jika kamu berjalan, tulis Saya berjalan kaki ke sekolah.', 'If you walk, write Saya berjalan kaki ke sekolah.'),
            why: g('Jawapan yang baik ada cara kita pergi dan tempat yang kita tuju: Saya naik bas ke sekolah.', 'A good answer has how we go and where we go.') },
        ],
        takeaways: [
          g('Kita berkata naik dan nama kenderaan: Saya naik bas ke sekolah.', 'We say naik and the vehicle.'),
          g('Ke untuk tempat yang kita tuju. Dari untuk tempat kita bermula.', 'Ke is for where we go. Dari is for where we start.'),
          g('Bagaimanakah bertanya tentang cara kita pergi. Ke manakah bertanya tentang tempat.', 'Bagaimanakah asks how we go. Ke manakah asks where.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara Bagaimanakah dengan Ke manakah?', 'In your own words: what is the difference between Bagaimanakah and Ke manakah?'),
          ref: g('Bagaimanakah bertanya tentang cara kita pergi, seperti naik bas. Ke manakah bertanya tentang tempat yang kita tuju, seperti ke sekolah.', 'Bagaimanakah asks how we go, like by bus. Ke manakah asks where we go, like to school.') },
      },
      /* ---------------- 4. keeping safe ---------------- */
      {
        id: 'selamat', title: 'Selamat di jalan raya', mins: 5,
        goal: g('Melintas jalan dengan selamat, dan baca peraturan jalan raya dengan sila dan jangan.', 'Cross the road safely, and read road rules with sila and jangan.'),
        screens: [
          { type: 'widget', text: g('Siti mahu melintas jalan ke sekolah.', 'Siti wants to cross the road to school.'),
            ask: g('Bawa Siti melintas jalan dengan selamat.', 'Take Siti across the road safely.'),
            widget: { type: 'bpk-lintas', who: 'Siti' },
            hint: g('Lihat lampu isyarat. Apakah warnanya?', 'Look at the traffic light. What colour is it?'),
            why: g('Siti menekan butang dan menunggu lampu hijau. Kemudian Siti melintas di lintasan pejalan kaki.', 'Siti presses the button and waits for the green light. Then she crosses at the pedestrian crossing.') },
          { type: 'say', title: 'Lampu isyarat',
            text: [g(`Kita melintas jalan di ${term('lintasan pejalan kaki')}.`, 'We cross the road at a pedestrian crossing.'),
              g(`${term('Lampu isyarat')} memberitahu kita. Merah: berhenti. Hijau: jalan.`, 'The traffic light tells us. Red: stop. Green: go.')],
            fig: pic('bpk-lampu', 'Dua lampu isyarat. Lampu merah bermaksud berhenti. Lampu hijau bermaksud jalan.') },
          { type: 'choice', fig: pic('bpk-lintasan', 'Lampu isyarat merah. Ali berdiri di tepi jalan. Sebuah kereta dan sebuah bas sedang bergerak.'),
            text: g('Ali mahu melintas jalan.', 'Ali wants to cross the road.'),
            ask: g('Lihat lampu isyarat. Apakah yang patut Ali lakukan?', 'Look at the traffic light. What should Ali do?'),
            options: ['Ali berhenti dan menunggu.', 'Ali berlari melintas jalan.', 'Ali melintas jalan dengan perlahan.'], answer: 0,
            wrong: { 1: g('Lampu merah, dan kereta sedang bergerak. Adakah selamat untuk berlari?', 'The light is red, and cars are moving. Is it safe to run?'),
              2: g('Lampu masih merah. Melintas dengan perlahan pun tidak selamat.', 'The light is still red. Crossing slowly is not safe either.') },
            hint: g('Apakah warna lampu isyarat itu?', 'What colour is the traffic light?'),
            why: g('Lampu merah bermaksud berhenti. Ali menunggu lampu hijau.', 'Red means stop. Ali waits for the green light.') },
          { type: 'multi', fig: pic('bpk-jejantas', 'Sebuah jejantas di atas jalan raya. Dua orang budak melintas di atas jejantas. Ada kereta dan bas di bawahnya.'),
            text: g(`Ini ${term('jejantas')}. Kita naik tangga, kemudian melintas di atas jalan raya.`, 'This is an overhead bridge. We climb the stairs, then cross above the road.'),
            ask: g('Di manakah kita melintas jalan dengan selamat? Pilih dua.', 'Where do we cross the road safely? Choose two.'),
            options: ['di lintasan pejalan kaki', 'di atas jejantas', 'di belakang bas yang berhenti'], answers: [0, 1],
            hint: g('Fikirkan tempat yang dibuat untuk pejalan kaki.', 'Think of the places made for people on foot.'),
            why: g('Kita melintas di lintasan pejalan kaki atau di atas jejantas. Di belakang bas, orang di dalam kereta tidak dapat melihat kita.', 'We cross at a pedestrian crossing or on an overhead bridge. Behind a bus, people in cars cannot see us.') },
          { type: 'choice', fig: pic('bpk-dalamkereta', 'Ayah memandu kereta. Siti duduk di belakang. Ayah dan Siti memakai tali pinggang keledar.'),
            text: g('Siti duduk di dalam kereta ayah.', 'Siti sits in Dad’s car.'),
            ask: g('Apakah yang mesti Siti pakai di dalam kereta?', 'What must Siti wear in the car?'),
            options: ['tali pinggang keledar', 'topi keledar', 'baju hujan'], answer: 0,
            wrong: { 1: g('Kita memakai topi keledar di kepala apabila menunggang basikal atau motosikal. Siti di dalam kereta.', 'We wear a helmet when we ride a bicycle or a motorcycle. Siti is in a car.'),
              2: g('Baju hujan untuk hari hujan. Lihat apa yang ayah pakai.', 'A raincoat is for rainy days. Look at what Dad is wearing.') },
            hint: g('Lihat ayah dalam gambar. Apakah yang ayah pakai?', 'Look at Dad in the picture. What is he wearing?'),
            why: g(`Siti memakai ${term('tali pinggang keledar')}. Tali pinggang keledar menjaga kita di dalam kereta.`, 'Siti wears a seat belt. A seat belt keeps us safe in a car.') },
          { type: 'fill', fig: pic('bpk-basikal', 'Ali menunggang basikal di taman. Ali memakai topi keledar.'),
            template: 'Ali memakai {0} apabila dia menunggang basikal.', bank: ['topi keledar', 'tali pinggang keledar', 'topi'], answers: ['topi keledar'],
            ask: LOOK_FILL,
            wrong: { 'tali pinggang keledar': g('Tali pinggang keledar ada di dalam kereta. Basikal tiada tali pinggang keledar.', 'Seat belts are in cars. A bicycle has no seat belt.'),
              topi: g('Topi biasa tidak menjaga kepala Ali jika dia jatuh.', 'An ordinary cap does not protect Ali’s head if he falls.') },
            hint: g('Lihat kepala Ali.', 'Look at Ali’s head.'),
            why: g(`Ali memakai ${term('topi keledar')}. Topi keledar menjaga kepala jika kita jatuh.`, 'A helmet protects our head if we fall.') },
          { type: 'say', title: 'Sila dan jangan di jalan raya',
            text: g('Papan tanda di jalan raya bermula dengan sila atau jangan, seperti dalam topik Tolong, sila dan jangan.', 'Road signs start with sila or jangan, as in the topic on tolong, sila and jangan.'),
            fig: papan([['Sila', 'gunakan jejantas.'], ['Jangan', 'melintas semasa lampu merah.']]) },
          { type: 'sort', ask: g('Selamat atau tidak selamat?', 'Safe or not safe?'), bins: ['selamat', 'tidak selamat'],
            items: [['menunggu lampu hijau', 0], ['melintas semasa lampu merah', 1], ['memakai tali pinggang keledar', 0], ['bermain bola di jalan raya', 1], ['memakai topi keledar', 0], ['berlari melintas jalan', 1]],
            hint: g('Adakah perkara ini menjaga kita supaya selamat?', 'Does this keep us safe?'),
            why: g('Menunggu lampu hijau dan memakai tali pinggang keledar atau topi keledar menjaga kita. Melintas semasa lampu merah, bermain di jalan raya dan berlari melintas jalan tidak selamat.', 'Waiting for green and wearing a seat belt or a helmet keep us safe. Crossing on red, playing on the road and running across are not safe.') },
          { type: 'write',
            ask: g('Tulis satu peraturan jalan raya. Mulakan dengan sila atau jangan.', 'Write one road rule. Start with sila or jangan.'),
            min: 3, need: [['sila', 'jangan']], example: 'Jangan bermain di jalan raya.',
            needMsg: g('Mulakan peraturan dengan sila atau jangan.', 'Start the rule with sila or jangan.'),
            short: g('Tambah perkataan supaya peraturan itu lengkap.', 'Add words so the rule is whole.'),
            endMsg: END,
            hint: g('Fikirkan lampu isyarat, lintasan pejalan kaki, tali pinggang keledar atau topi keledar.', 'Think of the traffic light, the pedestrian crossing, a seat belt or a helmet.'),
            why: g('Peraturan yang baik bermula dengan sila atau jangan dan berakhir dengan noktah, seperti Sila pakai tali pinggang keledar.', 'A good rule starts with sila or jangan and ends with a full stop.') },
        ],
        takeaways: [
          g('Kita melintas di lintasan pejalan kaki atau di atas jejantas.', 'We cross at a pedestrian crossing or on an overhead bridge.'),
          g('Lampu merah: berhenti dan tunggu. Lampu hijau: jalan.', 'Red light: stop and wait. Green light: go.'),
          g('Pakai tali pinggang keledar di dalam kereta, dan topi keledar apabila menunggang basikal.', 'Wear a seat belt in a car, and a helmet on a bicycle.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita melintas jalan dengan selamat?', 'In your own words: how do we cross the road safely?'),
          ref: g('Kita melintas di lintasan pejalan kaki atau di atas jejantas. Kita tunggu lampu hijau, kemudian melintas.', 'We cross at a pedestrian crossing or on an overhead bridge. We wait for green, then cross.') },
      },
    ],
    keyIdeas: [
      { id: 'kenderaan', text: g('Kenderaan membawa orang dan barang. Dalam ayat Melayu, gunakan nama Melayu: kereta, bukan car.', 'Vehicles carry people and things. In a Malay sentence, use the Malay name: kereta, not car.'),
        say: g('Namakan tiga kenderaan di jalan raya.', 'Name three vehicles on the road.'), fig: gbr(['bas', 'kereta', 'teksi', 'lori', 'motosikal', 'basikal'], { labels: true, cols: 3, alt: 'Bas, kereta, teksi, lori, motosikal dan basikal' }) },
      { id: 'tempat', text: g('Kereta api dan MRT bergerak di atas landasan. Kapal, feri dan bot bergerak di laut. Kapal terbang terbang di udara.', 'Trains and the MRT run on tracks. Ships, ferries and boats move at sea. Planes fly in the air.'),
        say: g('Di manakah kapal bergerak? Di manakah kapal terbang bergerak?', 'Where does a ship move? Where does a plane move?'), fig: tiga() },
      { id: 'sebuah', text: g('Kita mengira kenderaan dengan sebuah: sebuah bas. Apabila ada nombor, kita buang se: tiga buah lori.', 'We count vehicles with sebuah. After a number we drop se: tiga buah lori.'),
        say: g('Bagaimanakah kita mengira tiga lori?', 'How do we count three lorries?') },
      { id: 'naik', text: g('Kita berkata naik, nama kenderaan, kemudian ke dan nama tempat: Saya naik bas ke sekolah.', 'We say naik, the vehicle, then ke and the place.'),
        say: g('Bagaimanakah kamu pergi ke sekolah?', 'How do you go to school?'), fig: jalan('Saya', 'bas', 'sekolah', 'Saya naik bas ke sekolah.') },
      { id: 'tanya', text: g('Bagaimanakah bertanya tentang cara kita pergi. Ke manakah bertanya tentang tempat yang kita tuju.', 'Bagaimanakah asks how we go. Ke manakah asks where we are going.'),
        say: g('Apakah perbezaan antara Bagaimanakah dengan Ke manakah?', 'What is the difference between Bagaimanakah and Ke manakah?') },
      { id: 'lintas', text: g('Kita melintas di lintasan pejalan kaki atau di atas jejantas. Lampu merah: berhenti. Lampu hijau: jalan.', 'We cross at a pedestrian crossing or on an overhead bridge. Red: stop. Green: go.'),
        say: g('Apakah yang kita buat apabila lampu isyarat merah?', 'What do we do when the light is red?'), fig: pic('bpk-lampu', 'Dua lampu isyarat. Merah bermaksud berhenti. Hijau bermaksud jalan.') },
      { id: 'keledar', text: g('Kita memakai tali pinggang keledar di dalam kereta, dan topi keledar apabila menunggang basikal atau motosikal.', 'We wear a seat belt in a car, and a helmet on a bicycle or motorcycle.'),
        say: g('Apakah yang kita pakai di dalam kereta?', 'What do we wear in a car?') },
    ],
    glossary: [
      { term: 'kenderaan', def: g('Benda yang membawa orang atau barang, seperti bas, kapal dan kapal terbang.', 'Vehicle: something that carries people or things.') },
      { term: 'landasan', def: g('Jalan besi untuk kereta api dan MRT.', 'Track: the metal road that trains and the MRT run on.') },
      { term: 'lintasan pejalan kaki', def: g('Tempat bergaris di jalan raya untuk kita melintas dengan selamat.', 'Pedestrian crossing: the marked place where we cross the road.') },
      { term: 'lampu isyarat', def: g('Lampu merah dan hijau yang memberitahu kita bila boleh melintas.', 'Traffic light: red and green lights that tell us when we may cross.') },
      { term: 'jejantas', def: g('Jambatan di atas jalan raya untuk pejalan kaki.', 'Overhead bridge: a bridge over the road for people on foot.') },
      { term: 'tali pinggang keledar', def: g('Tali yang kita pakai di dalam kereta supaya kita selamat.', 'Seat belt: the belt we wear in a car to keep us safe.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'kenderaan', fig: gbr(['lori'], { alt: 'Gambar sebuah kenderaan yang membawa kotak' }),
        ask: NAME_Q,
        options: ['lori', 'lorry', 'van'], answer: 0, cols: true,
        wrong: { 1: g('Lorry ialah perkataan Inggeris.', 'Lorry is English.'),
          2: g('Van tiada kotak di belakangnya. Kenderaan ini membawa kotak.', 'A van has no boxes on the back. This vehicle carries boxes.') },
        why: g('Ini sebuah lori. Lori membawa barang.', 'This is a lorry. A lorry carries things.') },
      { type: 'fill', lesson: 'kenderaan',
        template: 'Ayah ada {0} kereta.', bank: ['sebuah', 'seekor', 'sebatang'], answers: ['sebuah'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. Dad has … car.'),
        wrong: { seekor: g('Seekor untuk haiwan. Kereta ialah kenderaan.', 'Seekor is for animals. A car is a vehicle.'),
          sebatang: g('Sebatang untuk benda yang panjang, seperti pensel. Kereta ialah kenderaan.', 'Sebatang is for long things, like a pencil. A car is a vehicle.') },
        why: g('Ayah ada sebuah kereta. Kita mengira kenderaan dengan sebuah.', 'We count vehicles with sebuah.') },
      { type: 'sort', lesson: 'darat', ask: g('Di manakah kenderaan ini bergerak? Pilih darat, laut atau udara.', 'Where does this vehicle move? Choose land, sea or air.'), bins: ['darat', 'laut', 'udara'],
        items: [['kapal', 1], ['MRT', 0], ['kapal terbang', 2], ['lori', 0], ['feri', 1], ['kereta api', 0]],
        why: g('MRT, lori dan kereta api di darat. Kapal dan feri di laut. Kapal terbang di udara.', 'The MRT, lorries and trains are on land. Ships and ferries are at sea. Planes are in the air.') },
      { type: 'choice', lesson: 'darat',
        ask: WHICH,
        options: ['Kapal bergerak di laut.', 'Kapal bergerak di udara.', 'Kapal bergerak di atas landasan.'], answer: 0,
        wrong: { 1: g('Kapal tiada sayap. Kapal dan kapal terbang ialah kenderaan yang berlainan.', 'A ship has no wings. A ship and a plane are different vehicles.'),
          2: g('Kereta api dan MRT bergerak di atas landasan.', 'Trains and the MRT run on tracks.') },
        why: g('Kapal bergerak di laut. Kapal terbang pula terbang di udara.', 'A ship moves at sea. A plane flies in the air.') },
      { type: 'choice', lesson: 'naik',
        ask: g('Ayah pergi ke pejabat dengan MRT. Ayat manakah yang betul?', 'Dad goes to the office by MRT. Which sentence is right?'),
        options: ['Ayah naik MRT ke pejabat.', 'Ayah naik MRT di pejabat.', 'Ayah naik train ke pejabat.'], answer: 0,
        wrong: { 1: g('Di untuk tempat kita berada. Ayah sedang menuju pejabat.', 'Di is for where we are. Dad is on his way to the office.'),
          2: g('Train ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Train is English. In a Malay sentence, use a Malay word.') },
        why: g('Ayah naik MRT ke pejabat. Ke untuk tempat yang kita tuju.', 'Ke is for the place we go to.') },
      { type: 'widget', lesson: 'naik',
        ask: g('Ravi mahu pergi ke Jepun. Jepun sangat jauh, di seberang laut. Pilih kenderaan dan tempat untuk ayat Ravi.', 'Ravi wants to go to Japan. Japan is very far, across the sea. Choose a vehicle and a place for Ravi’s sentence.'),
        widget: { type: 'bpk-perjalanan', who: 'Ravi', task: { place: 'jepun' } },
        why: g('Ravi naik kapal terbang ke Jepun. Kita naik kapal terbang ke tempat yang jauh.', 'Ravi flies to Japan. We take a plane to places far away.') },
      { type: 'choice', lesson: 'selamat',
        ask: g('Siti di tepi jalan. Lampu isyarat merah. Apakah yang patut Siti lakukan?', 'Siti is at the side of the road. The traffic light is red. What should Siti do?'),
        options: ['Siti berhenti dan menunggu lampu hijau.', 'Siti berlari melintas jalan.', 'Siti melintas di belakang bas.'], answer: 0,
        wrong: { 1: g('Lampu merah bermaksud berhenti. Berlari melintas jalan tidak selamat.', 'Red means stop. Running across the road is not safe.'),
          2: g('Di belakang bas, orang di dalam kereta tidak dapat melihat Siti.', 'Behind a bus, people in cars cannot see Siti.') },
        why: g('Lampu merah bermaksud berhenti. Siti menunggu lampu hijau, kemudian melintas.', 'Red means stop. Siti waits for green, then crosses.') },
      { type: 'choice', lesson: 'selamat',
        ask: g('Ada jejantas di atas jalan raya yang sibuk. Papan tanda manakah yang betul?', 'There is an overhead bridge over a busy road. Which sign is right?'),
        options: ['Sila gunakan jejantas.', 'Jangan gunakan jejantas.', 'Tidak gunakan jejantas.'], answer: 0,
        wrong: { 1: g('Jangan bermaksud kita tidak boleh menggunakannya. Jejantas membantu kita melintas dengan selamat.', 'Jangan would mean we must not use it. An overhead bridge helps us cross safely.'),
          2: g('Tidak untuk ayat yang memberitahu. Papan tanda bermula dengan sila atau jangan.', 'Tidak is for telling sentences. A sign starts with sila or jangan.') },
        why: g('Sila gunakan jejantas. Jejantas membantu kita melintas jalan dengan selamat.', 'An overhead bridge helps us cross the road safely.') },
    ],
    explain: [
      { q: g('Ali menulis, “Ayah naik car di pejabat.” Ada dua kesalahan. Apakah kesalahannya? Mengapa?',
        'Ali wrote, “Ayah naik car di pejabat.” There are two mistakes. What are they? Why? You may answer in Malay or English.'),
        points: [g('Car ialah perkataan Inggeris. Dalam ayat Melayu, kita menulis kereta.', 'Car is English. In a Malay sentence we write kereta.'),
          g('Ayah sedang menuju pejabat, jadi kita menggunakan ke, bukan di.', 'Dad is going to the office, so we use ke, not di.'),
          g('Ayat yang betul ialah “Ayah naik kereta ke pejabat.”', 'The right sentence is “Ayah naik kereta ke pejabat.”')],
        model: g('Ada dua kesalahan. Pertama, car ialah perkataan Inggeris; dalam ayat Melayu, kita menulis kereta. Kedua, ayah sedang menuju pejabat, jadi kita menggunakan ke, bukan di. Di untuk tempat kita berada. Ayat yang betul ialah “Ayah naik kereta ke pejabat.”',
          'There are two mistakes. First, car is English; in a Malay sentence we write kereta. Second, Dad is going to the office, so we use ke, not di. Di is for where we are. The right sentence is “Ayah naik kereta ke pejabat.”') },
      { q: g('Lampu isyarat merah, tetapi tiada kereta di jalan. Ali berkata, “Mari kita melintas sekarang.” Adakah Ali betul? Mengapa?',
        'The light is red, but there are no cars on the road. Ali says, “Let us cross now.” Is Ali right? Why? You may answer in Malay or English.'),
        points: [g('Ali tidak betul.', 'Ali is not right.'),
          g('Lampu merah bermaksud berhenti dan tunggu.', 'A red light means stop and wait.'),
          g('Kereta boleh datang dengan laju. Kita tunggu lampu hijau, kemudian melintas.', 'A car can come fast. We wait for the green light, then cross.')],
        model: g('Ali tidak betul. Lampu merah bermaksud kita mesti berhenti dan tunggu. Kereta boleh datang dengan laju, dan orang di dalam kereta mungkin tidak dapat melihat kita. Kita tunggu lampu hijau, kemudian melintas di lintasan pejalan kaki.',
          'Ali is not right. A red light means we must stop and wait. A car can come fast, and the people in it may not see us. We wait for the green light, then cross at the pedestrian crossing.') },
    ],
    simulate: [
      { title: 'Lintas jalan',
        intro: g('Tekan butang, tunggu lampu hijau, kemudian lintas. Tekan Mula semula untuk mencuba lagi.', 'Press the button, wait for the green light, then cross. Press Mula semula to try again.'),
        widget: { type: 'bpk-lintas' },
        prompts: [g('Tekan Lintas semasa lampu merah. Apakah yang berlaku?', 'Tap Lintas while the light is red. What happens?'),
          g('Tekan butang. Apakah yang kereta buat apabila lampu bertukar hijau?', 'Press the button. What do the cars do when the light turns green?'),
          g('Di manakah Siti melintas jalan?', 'Where does Siti cross the road?')] },
      { title: 'Perjalanan saya',
        intro: g('Pilih kenderaan dan tempat. Ayat itu terbina sendiri, dan baris di bawah memberitahu sama ada kenderaan itu boleh sampai.', 'Choose a vehicle and a place. The sentence builds itself, and the line below says whether the vehicle can get there.'),
        widget: { type: 'bpk-perjalanan' },
        prompts: [g('Bina ayat tentang perjalanan ke Pulau Ubin.', 'Make a sentence about a trip to Pulau Ubin.'),
          g('Pilih bas dan Jepun. Apakah yang berlaku? Mengapa?', 'Choose bas and Jepun. What happens? Why?'),
          g('Berapakah kenderaan yang boleh membawa kamu ke sekolah?', 'How many vehicles can take you to school?')] },
      { title: 'Di manakah kenderaan ini bergerak?',
        intro: g('Lihat kenderaan. Pilih tempat ia bergerak. Tiada markah di sini.', 'Look at the vehicle. Choose where it moves. Nothing here is marked.'),
        screens: [
          { type: 'choice', fig: gbr(['keretaapi'], { bare: true, alt: 'Sebuah kereta api' }), ask: g('Di manakah kereta api bergerak?', 'Where does a train move?'),
            options: ['di atas landasan', 'di laut', 'di udara'], answer: 0,
            wrong: { 1: g('Kenderaan di laut ialah kapal, feri dan bot.', 'The vehicles at sea are ships, ferries and boats.'),
              2: g('Kereta api tiada sayap.', 'A train has no wings.') },
            why: g('Kereta api bergerak di atas landasan.', 'A train runs on tracks.') },
          { type: 'choice', fig: gbr(['bot'], { bare: true, alt: 'Sebuah bot' }), ask: g('Di manakah bot bergerak?', 'Where does a boat move?'),
            options: ['di laut', 'di atas landasan', 'di udara'], answer: 0,
            wrong: { 1: g('Kereta api dan MRT bergerak di atas landasan.', 'Trains and the MRT run on tracks.'),
              2: g('Bot tiada sayap.', 'A boat has no wings.') },
            why: g('Bot bergerak di laut.', 'A boat moves at sea.') },
          { type: 'choice', fig: gbr(['kapalterbang'], { bare: true, alt: 'Sebuah kapal terbang' }), ask: g('Di manakah kapal terbang bergerak?', 'Where does a plane move?'),
            options: ['di udara', 'di laut', 'di jalan raya'], answer: 0,
            wrong: { 1: g('Kapal bergerak di laut. Kapal terbang ialah kenderaan lain.', 'A ship moves at sea. A plane is a different vehicle.'),
              2: g('Kapal terbang ada sayap. Ia tidak bergerak di jalan raya.', 'A plane has wings. It does not drive on roads.') },
            why: g('Kapal terbang terbang di udara.', 'A plane flies in the air.') },
          { type: 'choice', fig: gbr(['teksi'], { bare: true, alt: 'Sebuah teksi' }), ask: g('Di manakah teksi bergerak?', 'Where does a taxi move?'),
            options: ['di jalan raya', 'di laut', 'di udara'], answer: 0,
            wrong: { 1: g('Teksi ada roda, bukan badan seperti bot.', 'A taxi has wheels, not a hull like a boat.'),
              2: g('Teksi tiada sayap.', 'A taxi has no wings.') },
            why: g('Teksi bergerak di jalan raya.', 'A taxi moves on roads.') },
          { type: 'choice', fig: gbr(['feri'], { bare: true, alt: 'Sebuah feri' }), ask: g('Di manakah feri bergerak?', 'Where does a ferry move?'),
            options: ['di laut', 'di jalan raya', 'di atas landasan'], answer: 0,
            wrong: { 1: g('Feri tiada roda.', 'A ferry has no wheels.'),
              2: g('Kereta api dan MRT bergerak di atas landasan.', 'Trains and the MRT run on tracks.') },
            why: g('Feri bergerak di laut, dan membawa orang ke pulau.', 'A ferry moves at sea and takes people to islands.') },
        ] },
    ],
  });
})();
