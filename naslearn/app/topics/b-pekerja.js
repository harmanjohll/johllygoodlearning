/* NasLearn · Malay · Pekerjaan (Primary 2 kosa kata)
   Jobs, and the people who help us.
   Jobs and their Malay names: doktor, jururawat, polis, anggota bomba,
   posmen, tukang masak, petani, nelayan, penjual, pemandu bas and
   juruterbang; guru only as a link to Di sekolah (b-sekolah). Where each
   works, with bekerja di (di klinik, di hospital, di balai polis, di balai
   bomba, di laut, di ladang, di pasar, di dapur). What each does, with a
   kata kerja (Guru mengajar murid. Doktor merawat orang sakit. Nelayan
   menangkap ikan. Petani menanam sayur. Posmen menghantar surat. Anggota
   bomba memadamkan kebakaran.). Seorang for a person, orang after a
   number. Asking and answering (Apakah pekerjaan ayah kamu? Ayah saya
   seorang polis. Apabila besar, saya mahu menjadi doktor.).
   Every job matters and no job belongs to one gender: women and men are
   mixed across the jobs in pictures and sentences (a woman polis, a man
   jururawat, a woman anggota bomba and nelayan).
   Linked, not retaught: b-bilangan (seorang, se dropped after a number),
   b-sekolah (guru, cikgu), b-kerja (kata kerja), b-sendi (di for a place,
   ke for where we go), b-tanya and b-sekolah (Di manakah), b-angkut (bas
   and kapal terbang; pemandu bas and juruterbang were left out there and
   are named here).
   Real mistakes worked on: an English word in place of the Malay one
   (doctor, police, postman, fireman, seller); seekor or sebuah for a
   person, and seorang kept after a number; a worker in the wrong place
   (doktor di balai bomba), ke for a place of work (bekerja ke laut); the
   wrong doing word (doktor mengajar, guru belajar murid); naming the
   vehicle or the place in place of the job (menjadi kapal terbang, menjadi
   laut); an answer that tells a job when Di manakah asks.
   Left out: cita-cita (its spelling needs a hyphen), suri rumah (it names
   only women), pejabat pos and a place of work for posmen, hospital as the
   only place for doktor (doktor works di klinik here and is never marked
   wrong di hospital), anggota polis as a taught phrase (polis alone is
   used), reduplicated words.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bkj):
     bkj-teka   a Siapakah saya? card. Malay clues come one at a time
                (Saya bekerja di laut. Saya menangkap ikan.); she taps
                Petunjuk lagi for the next clue, and taps the worker she
                thinks it is. There is no score for how many clues she
                needed. A wrong tap says what that worker really does, or,
                when the clues so far fit that worker too, says so. Modes:
                teka (one card, marked on Check), siri (a run of cards, each
                answered at once, with Seterusnya), free in Play (every
                card in turn).
     bkj-orang  a row of drawn workers, with or without names (a picture).
   Topic scenes (bkj-*): a clinic, a fire station, a house on fire with
   the fire engine, a fishing boat at sea, a fruit stall at the market, a
   farm, and two children dreaming of a job in a thought bubble. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const k = (t) => `<span class="bkj-k">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const chips = (list) => box(`<div class="sx-chips">${list.map((t) => `<span>${t}</span>`).join('')}</div>`);
  const qa = (rows) => box(`<div class="bkj-qa">${rows.map(([q, a]) => `<div><b>${q}</b><span class="a">${a}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  /** A capital on the first letter, after any tags in front of it (cap(term('doktor')) shows Doktor). */
  const cap = (s) => s.replace(/^((?:<[^>]*>)*)(.)/, (m, tags, c) => tags + c.toUpperCase());
  /** Enter on one of our buttons acts on that button, not on the lesson's Check button. */
  const keepEnter = (w, sel) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest(sel)) ev.stopPropagation(); });

  S.css('b-pekerja', `
.pic-svg .bkj-putih{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bkj-putihg{fill:light-dark(var(--paper),var(--ink))}
.pic-svg .bkj-biru{fill:color-mix(in srgb,var(--malay) 32%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bkj-gelap{fill:color-mix(in srgb,var(--malay) 62%,var(--ink2));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bkj-hitam{fill:color-mix(in srgb,var(--malay) 30%,var(--ink));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .bkj-gelap3{fill:color-mix(in srgb,var(--ink3) 42%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .bkj-merah{fill:var(--shu);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bkj-kin{fill:var(--kin);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bkj-oren{fill:color-mix(in srgb,var(--kin) 80%,var(--shu));stroke:var(--ink2);stroke-width:1.4}
.pic-svg .bkj-epal{fill:var(--shu);stroke:var(--ink2);stroke-width:1.4}
.pic-svg .bkj-jerami{fill:color-mix(in srgb,var(--kin) 45%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bkj-kayu{fill:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bkj-hijau{fill:color-mix(in srgb,var(--ok) 34%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bkj-daun{fill:var(--ok);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.pic-svg .bkj-bukit{fill:color-mix(in srgb,var(--ok) 20%,var(--paper))}
.pic-svg .bkj-tanah{fill:color-mix(in srgb,var(--kin) 26%,var(--bg2))}
.pic-svg .bkj-baris{fill:none;stroke:color-mix(in srgb,var(--kin) 40%,var(--ink3));stroke-width:2;stroke-linecap:round}
.pic-svg .bkj-air{fill:color-mix(in srgb,var(--malay) 30%,var(--paper))}
.pic-svg .bkj-airdepan{fill:color-mix(in srgb,var(--malay) 30%,var(--paper));opacity:.9}
.pic-svg .bkj-ombak{fill:none;stroke:light-dark(var(--paper),var(--ink3));stroke-width:1.8;stroke-linecap:round}
.pic-svg .bkj-ikan{fill:color-mix(in srgb,var(--malay) 50%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.pic-svg .bkj-jala{fill:none;stroke:var(--ink3);stroke-width:1.3}
.pic-svg .bkj-kaca{fill:color-mix(in srgb,var(--malay) 24%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.pic-svg .bkj-roda{fill:light-dark(var(--ink2),var(--bg));stroke:var(--ink2);stroke-width:2}
.pic-svg .bkj-hab{fill:var(--line2)}
.pic-svg .bkj-stereng{fill:none;stroke:var(--ink2);stroke-width:3}
.pic-svg .bkj-logam{fill:var(--line2);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .bkj-garis{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bkj-tali{fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-linecap:round}
.pic-svg .bkj-steto{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round}
.pic-svg .bkj-batang{fill:none;stroke:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke-width:3.4;stroke-linecap:round}
.pic-svg .bkj-selempang{fill:none;stroke:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke-width:2.6;stroke-linecap:round}
.pic-svg .bkj-jalur{fill:none;stroke:var(--kin);stroke-width:3}
.pic-svg .bkj-hos{fill:none;stroke:var(--ink2);stroke-width:3.2;stroke-linecap:round}
.pic-svg .bkj-semburan{fill:none;stroke:var(--malay);stroke-width:3.4;stroke-linecap:round;stroke-dasharray:1 7}
.pic-svg .bkj-api{fill:var(--shu)}
.pic-svg .bkj-api2{fill:var(--kin)}
.pic-svg .bkj-asap{fill:var(--bg2);stroke:var(--line2);stroke-width:1.4}
.pic-svg .bkj-tb{font:700 15px var(--text);fill:var(--ink);text-anchor:middle;letter-spacing:.06em}
.bkj-k{color:var(--subj);font-weight:700}
.bkj-qa{display:grid;gap:10px;width:100%}
.bkj-qa>div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bkj-qa b{display:block;font:700 20px/1.35 var(--text);color:var(--ink)}
.bkj-qa .a{display:block;font:400 20px/1.35 var(--text);color:var(--ink2)}
.bkj-senarai{display:grid;gap:8px;width:100%}
.bkj-senarai>div{padding:9px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);font:400 21px/1.35 var(--text)}
.bkj-jadual{display:grid;grid-template-columns:repeat(auto-fit,minmax(max(150px,calc(50% - 4px)),1fr));gap:8px;width:100%}
.bkj-jadual>div{display:grid;grid-template-columns:40px minmax(0,1fr);gap:8px;align-items:center;padding:6px 10px 6px 6px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bkj-jadual .pic-svg{width:40px;height:auto;margin:0}
.bkj-jadual b{display:block;font-size:17px;line-height:1.2;color:var(--subj)}
.bkj-jadual span{display:block;font-size:15.5px;line-height:1.25;color:var(--ink2)}
.bkj-baris{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;container-type:inline-size}
.bkj-sel{flex:0 0 calc(25% - 6px);display:grid;justify-items:center;align-content:start;gap:2px;text-align:center}
.bkj-baris.n1 .bkj-sel{flex-basis:150px}
.bkj-baris.n2 .bkj-sel{flex-basis:calc(40% - 4px)}
.bkj-baris.n3 .bkj-sel{flex-basis:calc(33.333% - 6px)}
.bkj-sel .pic-svg{width:100%;height:auto;max-width:130px;margin:0}
.bkj-sel b{font:700 16px/1.2 var(--text);color:var(--ink)}
@container (max-width:300px){.bkj-sel b{font-size:13.5px}}
.bkj-opt{display:block;width:100%;max-width:96px;height:110px;margin:0 auto}
.q-opts:has(.bkj-opt){grid-template-columns:repeat(3,minmax(0,1fr))}
.q-opt:has(.bkj-opt){flex-direction:column;justify-content:center;padding:10px 4px 12px;gap:6px}
.bkj-teka{display:grid;gap:12px;width:100%;container-type:inline-size}
.bkj-kad{display:grid;gap:10px;padding:12px 14px 14px;border-radius:14px;background:var(--paper);border:2px solid var(--subj)}
.bkj-kadtop{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.bkj-kadtop b{font:600 23px/1.2 var(--display);color:var(--subj)}
.bkj-kadtop span{font:700 14px var(--text);color:var(--ink3)}
.bkj-pt{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.bkj-pt li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;align-items:center;font:400 20px/1.35 var(--text);color:var(--ink)}
.bkj-pt .no{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--soft);border:1.5px solid var(--subj);font:700 15px var(--text);color:var(--ink)}
.bkj-pt li.off{color:var(--ink3)}
.bkj-pt li.off .no{border-style:dashed;background:transparent;color:var(--ink3)}
.bkj-pt li.off .q{display:block;height:0;border-bottom:2px dashed var(--line2);margin-right:20%}
.bkj-pt li.baru{animation:bkj-masuk .35s ease-out}
.bkj-btn{appearance:none;justify-self:start;font:700 17px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-bottom-width:3.5px;border-radius:12px;min-height:50px;padding:6px 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s,background .15s}
.bkj-btn:active:not(:disabled){transform:translateY(2px)}
.bkj-btn:hover:not(:disabled){background:var(--soft)}
.bkj-btn:disabled{opacity:.45;cursor:default}
.bkj-pilih{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.bkj-tile{appearance:none;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 2px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;cursor:pointer;touch-action:manipulation;font:700 14.5px/1.15 var(--text);color:var(--ink);text-align:center;min-height:46px;transition:background .15s,border-color .15s}
.bkj-tile .pic-svg{width:100%;max-width:84px;height:auto;margin:0}
.bkj-tile:hover:not(:disabled){border-color:var(--subj)}
.bkj-tile[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.bkj-tile.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.bkj-tile.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bkj-tile:disabled{cursor:default}
@container (max-width:420px){.bkj-pilih{grid-template-columns:repeat(2,minmax(0,1fr))}.bkj-tile{grid-template-columns:50px minmax(0,1fr);justify-items:start;align-items:center;align-content:center;gap:6px;padding:4px 6px 5px 4px;text-align:left;font-size:14px}.bkj-tile .pic-svg{width:50px}}
.bkj-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.bkj-acts{display:flex;justify-content:center}
@keyframes bkj-masuk{from{transform:translateY(-6px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.bkj-pt li.baru{animation:none}}
`);

  /* =========================================================
     Drawings. A worker is drawn with the feet at 0,0, in the same style as
     S.PERSON, with arms that can point where the picture needs them.
     ========================================================= */
  const put = (svg, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})${extra ? ' ' + extra : ''}">${svg}</g>`;
  const RAMBUT_PANJANG = '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>';
  const RAMBUT_PENDEK = '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>';
  const tudung = (c) => `<path class="${c || 'dye'}" fill-rule="evenodd" d="M-17 -44C-19 -62 -15 -84 0 -84S19 -62 17 -44L19 -38H-19ZM-10 -61a10 11.5 0 1 0 20 0a10 11.5 0 1 0 -20 0Z"/>`;
  /** o: { rambut: 'panjang'|'pendek'|'tudung'|'tiada', tudung (class), baju (class), la, ra (arm ends from the shoulders),
        depan (on the clothes), muka (on the face), topi (hat), tangan (things held, drawn last), belakang (drawn first) } */
  function badan(o) {
    const la = o.la || [-12, 18], ra = o.ra || [12, 18];
    let s = o.belakang || '';
    if (o.rambut === 'panjang' || o.rambutBelakang) s += '<path class="dye" d="M-14 -64c-1 10-2 17-5 22h38c-3-5-4-12-5-22z"/>';
    s += '<path class="ink" d="M-7 -16l-4 16M7 -16l4 16"/>';
    s += `<path class="${o.baju || 'fill'}" d="M-12 -46h24l4 30h-32z"/>`;
    s += o.depan || '';
    s += `<path class="ink" d="M-12 -42l${la[0]} ${la[1]}M12 -42l${ra[0]} ${ra[1]}"/>`;
    s += '<circle class="paper" cx="0" cy="-62" r="13"/>';
    if (o.rambut === 'tudung') s += tudung(o.tudung);
    else if (o.rambut === 'panjang') s += RAMBUT_PANJANG;
    else if (o.rambut !== 'tiada') s += RAMBUT_PENDEK;
    s += '<circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/><path class="ink" d="M-4 -56q4 3 8 0"/>';
    s += (o.muka || '') + (o.topi || '') + (o.tangan || '');
    return s;
  }
  /** A peaked cap. dy lifts it (over a tudung); band adds a gold band (a pilot). */
  const topiPet = (c, dy, lencana, band) => `<g transform="translate(0 ${dy || 0})"><path class="${c}" d="M-13 -72q0-12 13-12t13 12z"/><path class="${c}" d="M-15 -74h30q2.5 0 2.5 2.5t-2.5 2.5h-30q-2.5 0-2.5-2.5t2.5-2.5z"/>${band ? '<path class="bkj-jalur" d="M-12.5 -76h25"/>' : ''}${lencana ? '<circle class="bkj-kin" cx="0" cy="-79" r="2.6"/>' : ''}</g>`;
  const KOT = '<path class="bkj-garis" d="M0 -39v23M-6 -46l6 7 6-7M4 -30h6v5h-6z"/>';
  const LEHER_STETO = '<path class="bkj-steto" d="M-6 -47q-4 13 6 15q10-2 6-15"/>';
  const STETO = '<path class="bkj-steto" d="M0 -32v5"/><circle class="bkj-logam" cx="0" cy="-25" r="3"/>';
  const PAPAN = '<rect class="paper" x="17" y="-37" width="13" height="17" rx="1.5"/><rect class="bkj-kin" x="20.5" y="-39" width="6" height="3" rx="1"/><path class="bkj-tali" d="M20 -31h7M20 -27h7M20 -23h5"/>';
  const TOPI_KELEDAR = '<path class="bkj-kin" d="M-15 -68q0-17 15-17t15 17z"/><path class="bkj-kin" d="M-18 -69h36q0 5-6 5h-24q-6 0-6-5z"/><path class="bkj-garis" d="M0 -84v14"/>';
  const JALUR = '<path class="bkj-jalur" d="M-13.5 -31h27M-14.5 -24h29"/>';
  const BEG_SURAT = '<rect class="bkj-kayu" x="9" y="-28" width="17" height="14" rx="3"/><rect class="paper" x="12" y="-33" width="11" height="7"/><path class="bkj-tali" d="M12 -33l5.5 4 5.5-4"/>';
  const SURAT = '<rect class="paper" x="-31" y="-28" width="12" height="8" rx="1"/><path class="bkj-tali" d="M-31 -28l6 4.5 6-4.5"/>';
  const TOPI_CHEF = '<path class="bkj-putih" d="M-11 -71v-9q-9-1-8-8t9-5q2-6 10-6t10 6q8-2 9 5t-8 8v9z"/><path class="bkj-garis" d="M-11 -75h22"/>';
  const BUTANG = [-40, -32, -24].map((y) => `<circle class="dot" cx="-4" cy="${y}" r="1.4"/><circle class="dot" cx="4" cy="${y}" r="1.4"/>`).join('');
  const SENDUK = '<path class="bkj-steto" d="M24 -24l4 -22"/><ellipse class="bkj-logam" cx="28.5" cy="-49" rx="5.5" ry="3.6"/>';
  const TERENDAK = (dy) => `<path class="bkj-jerami" transform="translate(0 ${dy || 0})" d="M-27 -67L0 -90L27 -67Q0 -60 -27 -67Z"/>`;
  const CANGKUL = '<path class="bkj-batang" d="M27 -62V-4"/><path class="bkj-logam" d="M27 -10h11l-2 8h-9z"/>';
  const TOPI_NELAYAN = (dy) => `<g transform="translate(0 ${dy || 0})"><path class="bkj-biru" d="M-13 -72q0-12 13-12t13 12z"/><path class="bkj-biru" d="M-20 -71q20-5 40 0l-2 4q-18-4-36 0z"/></g>`;
  const VES = '<path class="bkj-biru" d="M-12 -46h7l2 30h-13zM12 -46h-7l-2 30h13z"/>';
  const IKAN_TANGAN = '<path class="bkj-steto" d="M24 -64v7"/><path class="bkj-ikan" d="M24 -57q6 8 0 19q-6-11 0-19z"/><path class="bkj-ikan" d="M24 -39l-4.5 6h9z"/><circle class="dot" cx="24" cy="-52" r="1.1"/>';
  const APRON = '<path class="dye" d="M-8 -40h16l3 24h-22z"/>';
  const BAKUL = '<path class="bkj-steto" d="M16 -29q8-11 16 0"/><circle class="bkj-oren" cx="20" cy="-31" r="3.4"/><circle class="bkj-oren" cx="27.5" cy="-31" r="3.4"/><path class="bkj-jerami" d="M14 -30h20l-2.5 12h-15z"/>';
  const CERMIN_MATA = '<path class="bkj-tali" d="M-8.6 -62a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M0.6 -62a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/>';
  const BUKU = '<rect class="dye" x="18" y="-37" width="13" height="16" rx="1.5"/><path class="paper" d="M20 -37h2.4v16h-2.4z"/>';
  const STERENG = '<circle class="bkj-stereng" cx="0" cy="-28" r="10"/><path class="bkj-steto" d="M-10 -28h20M0 -28v10"/>';
  const SAYAP = '<path class="bkj-kin" d="M-9 -37q4-3 9-1q5-2 9 1q-5 2-9 1q-4 1-9-1z"/>';
  const BAHU = '<path class="bkj-jalur" d="M-12 -44.5h6M6 -44.5h6"/>';

  /* Each worker: the Malay name, the English, the gender drawn by default (v2 is the other), one sentence on
     what they do and where (ms, en), and the drawing. */
  const W = {
    doktor: { nama: 'doktor', en: 'doctor', fakta: ['Doktor merawat orang sakit di klinik.', 'A doctor treats sick people at a clinic.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'panjang', baju: 'bkj-putih', depan: KOT + LEHER_STETO, tangan: STETO }) },
    jururawat: { nama: 'jururawat', en: 'nurse', fakta: ['Jururawat menjaga orang sakit di hospital.', 'A nurse looks after sick people at a hospital.'],
      o: (v) => ({ rambut: v ? 'tudung' : 'pendek', tudung: 'bkj-putih', baju: 'bkj-biru', depan: '<path class="bkj-putih" d="M-6 -46l6 6 6-6z"/><circle class="bkj-kin" cx="-6" cy="-35" r="2.3"/>', ra: [10, 14], tangan: PAPAN }) },
    polis: { nama: 'polis', en: 'police officer', fakta: ['Polis bekerja di balai polis dan menjaga keselamatan kita.', 'A police officer works at a police station and keeps us safe.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'tudung', tudung: 'bkj-biru', baju: 'bkj-gelap', depan: '<circle class="bkj-kin" cx="-6" cy="-37" r="2.6"/><path class="bkj-garis" d="M-14.6 -24h29.2"/>', topi: topiPet('bkj-hitam', v ? 0 : -8, true) }) },
    bomba: { nama: 'anggota bomba', en: 'firefighter', fakta: ['Anggota bomba memadamkan kebakaran.', 'A firefighter puts out fires.'],
      o: (v) => ({ rambut: 'tiada', rambutBelakang: !!v, baju: 'bkj-gelap', depan: JALUR, topi: TOPI_KELEDAR }) },
    posmen: { nama: 'posmen', en: 'postman', fakta: ['Posmen menghantar surat ke rumah.', 'A postman takes letters to our homes.'],
      o: (v) => ({ rambut: v ? 'panjang' : 'pendek', baju: 'fill', depan: '<path class="bkj-selempang" d="M-10 -46L14 -22"/>', topi: topiPet('dye', 0, false), tangan: BEG_SURAT + SURAT }) },
    tukangmasak: { nama: 'tukang masak', en: 'cook', fakta: ['Tukang masak memasak makanan di dapur.', 'A cook cooks food in a kitchen.'],
      o: (v) => ({ rambut: 'tiada', rambutBelakang: !!v, baju: 'bkj-putih', depan: BUTANG, topi: TOPI_CHEF, tangan: SENDUK }) },
    petani: { nama: 'petani', en: 'farmer', fakta: ['Petani menanam sayur di ladang.', 'A farmer grows vegetables on a farm.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'panjang', baju: 'bkj-hijau', ra: [13, 16], topi: TERENDAK(0), tangan: CANGKUL }) },
    nelayan: { nama: 'nelayan', en: 'fisher', fakta: ['Nelayan menangkap ikan di laut.', 'A fisher catches fish at sea.'],
      o: (v) => ({ rambut: v ? 'tudung' : 'pendek', baju: 'fill', depan: VES, ra: [12, -22], topi: TOPI_NELAYAN(v ? -8 : 0), tangan: IKAN_TANGAN }) },
    penjual: { nama: 'penjual', en: 'seller', fakta: ['Penjual menjual buah dan sayur di pasar.', 'A seller sells fruit and vegetables at the market.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'tudung', baju: 'fill', depan: APRON, tangan: BAKUL }) },
    guru: { nama: 'guru', en: 'teacher', fakta: ['Guru mengajar murid di sekolah.', 'A teacher teaches pupils at school.'],
      o: (v) => ({ rambut: v ? 'tudung' : 'pendek', baju: 'fill', muka: v ? '' : CERMIN_MATA, tangan: BUKU }) },
    pemandu: { nama: 'pemandu bas', en: 'bus driver', fakta: ['Pemandu bas memandu bas.', 'A bus driver drives a bus.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'panjang', baju: 'bkj-biru', la: [6, 12], ra: [-6, 12], topi: topiPet('bkj-gelap', 0, false), tangan: STERENG }) },
    juruterbang: { nama: 'juruterbang', en: 'pilot', fakta: ['Juruterbang memandu kapal terbang.', 'A pilot flies a plane.'],
      o: (v) => ({ rambut: v ? 'pendek' : 'panjang', baju: 'bkj-gelap', depan: BAHU + SAYAP, topi: topiPet('bkj-hitam', 0, true, true) }) },
  };
  /** A worker by key; a key ending in 2 is the other gender (polis2 is a man, bomba2 a woman). */
  const keyOf = (id) => String(id).replace(/2$/, '');
  const pekerja = (id, over) => { const w = W[keyOf(id)]; return badan(Object.assign(w.o(/2$/.test(id)), over || {})); };
  const namaOf = (id) => W[keyOf(id)].nama;
  /** A worker standing alone in a box (tiles, rows and picture options). */
  const figSvg = (id, label) => `<svg class="pic-svg" viewBox="-44 -96 88 100" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${pekerja(id)}</svg>`;
  const opt = (id, alt) => `<svg class="pic-svg bkj-opt" viewBox="-44 -96 88 100" role="img" aria-label="${esc(alt)}">${pekerja(id)}</svg>`;

  /* ---------- vehicles and bits for the scenes ---------- */
  const roda = (x, r) => `<circle class="bkj-roda" cx="${x}" cy="${-r}" r="${r}"/><circle class="bkj-hab" cx="${x}" cy="${-r}" r="${(r * 0.4).toFixed(1)}"/>`;
  /** The fire engine (kereta bomba), feet at 0,0, facing right, about 144 wide. */
  const TRAK = '<rect class="bkj-merah" x="-72" y="-52" width="98" height="42" rx="4"/>'
    + '<path class="bkj-merah" d="M24 -10v-42q0-4 4-4h22q8 0 12 9l9 21v16z"/><path class="bkj-kaca" d="M31 -51h17q5 0 8 7l5 11h-30z"/>'
    + '<rect class="bkj-putihg" x="-72" y="-31" width="143" height="5"/><path class="bkj-garis" d="M-46 -52v21M-20 -52v21M24 -26v16"/>'
    + '<path class="bkj-garis" d="M-66 -61H18M-66 -56H18M-58 -61v5M-46 -61v5M-34 -61v5M-22 -61v5M-10 -61v5M2 -61v5M14 -61v5M-60 -56v4M14 -56v4"/>'
    + '<rect class="bkj-kin" x="36" y="-62" width="12" height="5" rx="2"/>' + roda(-46, 10) + roda(44, 10);
  const KAPAL_TERBANG = '<path class="bkj-putih" d="M-46 0q0-7 9-7h66q14 0 20 7q-6 7-20 7h-66q-9 0-9-7z"/>'
    + '<path class="dye" d="M-40 -6l-8-14h10l12 14z"/><path class="dye" d="M-8 2l-16 18h12l26-18z"/>'
    + [-26, -18, -10, -2, 6, 14, 22].map((x) => `<circle class="bkj-kaca" cx="${x}" cy="-1" r="1.6"/>`).join('');
  const api = (x, y, s) => put('<path class="bkj-api" d="M0 0q-13-10-7-26q3 8 7 9q-3-15 8-24q-2 13 6 19q4-6 2-13q11 11 3 35z"/><path class="bkj-api2" d="M2 0q-6-6-2-14q2 4 4 4q0-6 4-10q2 10 0 20z"/>', x, y, s);
  const ombak = (x1, x2, y) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += 'q5 -4 10 0t10 0'; return `<path class="bkj-ombak" d="${d}"/>`; };
  const daun = (x, y) => `<path class="bkj-daun" d="M${x} ${y}q-8-2-9-10q8 0 9 10zM${x} ${y}q8-2 9-10q-8 0-9 10z"/>`;
  const GR = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';

  /* =========================================================
     Scenes for the pic widget (viewBox 0 0 340 172)
     ========================================================= */
  const KLINIK = '<rect class="bkj-kaca" x="22" y="20" width="62" height="46" rx="2"/><path class="bkj-garis" d="M53 20v46M22 43h62"/>'
    + '<rect class="paper" x="122" y="12" width="96" height="26" rx="4"/><text class="bkj-tb" x="170" y="30.5">KLINIK</text>'
    + GR + '<path class="ink" d="M26 124v36M106 124v36"/><rect class="bkj-putih" x="18" y="112" width="96" height="12" rx="3"/><rect class="paper" x="22" y="103" width="26" height="10" rx="4"/>'
    + S.PERSON(140, 160, 0.72)
    + put(pekerja('doktor', { la: [-30, 10], tangan: '<path class="bkj-steto" d="M0 -32q-22 6-42 0"/><circle class="bkj-logam" cx="-42" cy="-32" r="3.2"/>' }), 190, 160, 1)
    + put(pekerja('jururawat'), 270, 160, 1);
  const BALAI = '<rect class="fill" x="12" y="50" width="206" height="110"/><rect class="dye" x="6" y="38" width="218" height="14" rx="2"/>'
    + '<rect class="paper" x="70" y="58" width="90" height="23" rx="3"/><text class="bkj-tb" x="115" y="75">BOMBA</text>'
    + '<rect class="bkj-gelap3" x="24" y="90" width="84" height="70"/><rect class="bkj-gelap3" x="122" y="90" width="84" height="70"/>'
    + GR + put(TRAK, 120, 160, 0.8)
    + put(pekerja('bomba2', { ra: [12, -22] }), 276, 160, 1);
  const KEBAKARAN = '<circle class="bkj-asap" cx="60" cy="30" r="12"/><circle class="bkj-asap" cx="78" cy="22" r="14"/><circle class="bkj-asap" cx="98" cy="30" r="10"/>'
    + '<rect class="fill" x="20" y="88" width="104" height="72"/><path class="dye" d="M12 90L72 46l60 44z"/>'
    + '<rect class="bkj-gelap3" x="34" y="104" width="32" height="26"/><rect class="paper" x="88" y="118" width="22" height="42"/>'
    + api(50, 130, 0.9) + api(92, 76, 0.75) + GR
    + put(TRAK, 276, 160, 0.66, 'scale(-1 1)')
    + '<path class="bkj-hos" d="M150 114q12 30 40 40t50 0"/>'
    + put(pekerja('bomba', { la: [-18, -8], ra: [-20, 2] }), 178, 160, 0.95)
    + '<rect class="bkj-logam" x="139" y="106" width="10" height="5" rx="2" transform="rotate(-24 144 108)"/>'
    + '<path class="bkj-semburan" d="M138 104Q106 66 64 110"/><path class="bkj-semburan" d="M138 108Q110 80 70 118"/>';
  const LAUT = '<circle class="kin" cx="296" cy="30" r="15"/><path class="ink" d="M58 34q6-6 12 0q6-6 12 0M108 22q4-4 8 0q4-4 8 0"/>'
    + '<rect class="bkj-air" x="0" y="118" width="340" height="54"/>' + ombak(6, 330, 124)
    + put(pekerja('nelayan'), 138, 146, 0.82)
    + put(pekerja('nelayan2', { la: [-6, 18], ra: [16, 10], tangan: '' }), 202, 146, 0.82)
    + '<path class="bkj-jala" d="M218 124L262 140L250 168L226 160ZM222 132L258 146M226 142L255 156M224 152L252 164M228 124L238 164M240 128L246 166M250 134L252 168"/>'
    + '<path class="bkj-ikan" d="M236 150q6-5 12 0q-6 5-12 0zM236 150l-4-3v6zM242 160q5-4 10 0q-5 4-10 0zM242 160l-3-3v6z"/>'
    + '<path class="bkj-kayu" d="M70 128h176l-16 30h-144z"/><path class="bkj-garis" d="M76 139h164"/>'
    + '<rect class="bkj-airdepan" x="0" y="154" width="340" height="18"/>' + ombak(10, 330, 160);
  const AWNING = Array.from({ length: 9 }, (_, i) => `<path class="${i % 2 ? 'paper' : 'dye'}" d="M${30 + i * 24} 40h24v16q-12 9 -24 0z"/>`).join('');
  const BUAH = [52, 64, 76, 58, 70].map((x, i) => `<circle class="bkj-oren" cx="${x}" cy="${i < 3 ? 106 : 97}" r="6.5"/>`).join('')
    + [110, 122, 134, 116, 128].map((x, i) => `<circle class="bkj-epal" cx="${x}" cy="${i < 3 ? 106 : 97}" r="6.5"/>`).join('')
    + daun(196, 112) + daun(210, 112) + daun(224, 112) + daun(203, 104) + daun(217, 104);
  const PASAR = '<path class="bkj-batang" d="M36 56v104M240 56v104"/>' + AWNING
    + '<rect class="paper" x="104" y="16" width="72" height="22" rx="3"/><text class="bkj-tb" x="140" y="32.5">BUAH</text>'
    + put(pekerja('penjual2', { tangan: '' }), 160, 160, 0.95)
    + '<rect class="bkj-kayu" x="34" y="112" width="208" height="48"/><path class="bkj-garis" d="M34 124h208"/>' + BUAH + GR
    + S.PERSON(268, 160, 0.68, { hair: 'long' })
    + put(badan({ rambut: 'tudung', baju: 'fill', tangan: '<path class="bkj-steto" d="M16 -29q8-11 16 0"/><path class="bkj-jerami" d="M14 -30h20l-2.5 12h-15z"/>' }), 306, 160, 0.95);
  const LADANG = '<circle class="kin" cx="44" cy="30" r="14"/><path class="bkj-bukit" d="M0 100q60-44 120-8t110-16 110 8v16H0z"/>'
    + '<rect class="bkj-tanah" x="0" y="100" width="340" height="60"/><path class="bkj-baris" d="M0 118H340M0 138H340M0 158H340"/>'
    + [18, 52, 86, 120, 154, 188].map((x) => daun(x, 118)).join('') + [30, 64, 98, 132, 166].map((x) => daun(x, 138)).join('') + [18, 52, 86, 120, 154].map((x) => daun(x, 158)).join('')
    + GR + put(pekerja('petani2'), 248, 160, 1)
    + '<path class="bkj-jerami" d="M282 146h34l-4 14h-26z"/>' + daun(292, 146) + daun(306, 146);
  /** A child dreaming of a job: the child on the left, the job in a thought bubble. */
  const angan = (child, inside) => '<line class="ground" x1="10" y1="160" x2="130" y2="160"/>' + child
    + '<circle class="paper" cx="104" cy="98" r="4"/><circle class="paper" cx="118" cy="84" r="6.5"/>'
    + '<ellipse class="paper" cx="228" cy="80" rx="104" ry="70"/>' + inside;
  const ANGAN_SITI = angan(S.PERSON(70, 160, 0.9, { hair: 'long' }), put(pekerja('juruterbang'), 192, 136, 0.98) + put(KAPAL_TERBANG, 276, 74, 0.72, 'rotate(-14)'));
  const ANGAN_ALI = angan(S.PERSON(70, 160, 0.9), put(pekerja('bomba'), 182, 136, 0.98) + put(TRAK, 268, 130, 0.5));
  S.scene('bkj-klinik', KLINIK);
  S.scene('bkj-bomba', BALAI);
  S.scene('bkj-api', KEBAKARAN);
  S.scene('bkj-laut', LAUT);
  S.scene('bkj-pasar', PASAR);
  S.scene('bkj-ladang', LADANG);
  S.scene('bkj-angan1', ANGAN_SITI);
  S.scene('bkj-angan2', ANGAN_ALI);

  /* =========================================================
     bkj-orang: a row of drawn workers (a picture only)
     cfg: items (worker ids, polis2 for the other gender), labels (true for the job names, or a list), alt.
     ========================================================= */
  S.widget('bkj-orang', (host, cfg) => {
    const items = (cfg.items || []).filter((id) => W[keyOf(id)]);
    const labels = cfg.labels === true ? items.map(namaOf) : (cfg.labels || null);
    const w = el('div', `bkj-baris n${Math.min(items.length, 4)}`);
    w.setAttribute('role', 'img');
    w.setAttribute('aria-label', cfg.alt || items.map(namaOf).join(', '));
    w.innerHTML = items.map((id, i) => `<div class="bkj-sel">${figSvg(id)}${labels ? `<b>${esc(labels[i])}</b>` : ''}</div>`).join('');
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* =========================================================
     bkj-teka: Siapakah saya? A card of Malay clues, shown one at a time.
     cfg: teka (one card: a worker key, or { who, clues }), marked on Check;
          siri (a list of cards, each answered at once; ready when every card is solved);
          free (Play: every card in turn). people: the workers to tap (four), for every card;
          otherwise each card picks its own four.
     A clue is [ms, fits]: fits lists other workers the clue also describes, so a wrong tap
     on one of them is told that the clue fits them too, and to ask for another clue.
     ========================================================= */
  const TEKA = {
    doktor: [['Saya bekerja di klinik.', ['jururawat']], ['Saya merawat orang sakit.', ['jururawat']], ['Saya memakai baju putih yang panjang.']],
    jururawat: [['Saya bekerja di hospital.', ['doktor']], ['Saya menjaga orang sakit.', ['doktor']], ['Saya membantu doktor.']],
    polis: [['Saya bekerja di balai polis.'], ['Saya menjaga keselamatan kita.'], ['Saya menangkap pencuri.']],
    bomba: [['Saya bekerja di balai bomba.'], ['Saya memadamkan kebakaran.'], ['Saya menaiki kereta bomba yang merah.']],
    posmen: [['Saya menghantar surat ke rumah kamu.'], ['Saya membawa beg yang penuh dengan surat.'], ['Saya datang ke rumah kamu hampir setiap hari.']],
    tukangmasak: [['Saya bekerja di dapur.'], ['Saya memasak makanan yang sedap.'], ['Saya memakai topi putih yang tinggi.']],
    petani: [['Saya bekerja di ladang.'], ['Saya menanam sayur.'], ['Saya menyiram sayur setiap pagi.']],
    nelayan: [['Saya bekerja di laut.'], ['Saya menangkap ikan.'], ['Saya menaiki bot setiap pagi.']],
    penjual: [['Saya bekerja di pasar.'], ['Saya menjual buah dan sayur.'], ['Orang membayar wang kepada saya.']],
    guru: [['Saya bekerja di sekolah.'], ['Saya mengajar murid.'], ['Murid memanggil saya cikgu.']],
    pemandu: [['Saya bekerja di dalam bas.'], ['Saya memandu bas setiap hari.'], ['Saya membawa orang ke banyak tempat.']],
    juruterbang: [['Saya bekerja di dalam kapal terbang.'], ['Saya memandu kapal terbang.'], ['Saya membawa orang ke tempat yang jauh.']],
  };
  const ORDER = ['nelayan', 'doktor', 'posmen', 'petani', 'polis', 'tukangmasak', 'bomba', 'penjual', 'guru', 'jururawat', 'pemandu', 'juruterbang'];
  const RIVAL = { doktor: 'jururawat', jururawat: 'doktor' };
  /** Four workers for a card when none are given: the answer and three others, never the doktor and jururawat together. */
  function tilesFor(key, i) {
    const pool = ORDER.filter((x) => x !== key && x !== RIVAL[key]);
    const pick = [0, 4, 7].map((d) => pool[(i * 3 + d) % pool.length]);
    if (RIVAL[key] === undefined && pick.includes('doktor') && pick.includes('jururawat')) pick[pick.indexOf('jururawat')] = pool.find((x) => !pick.includes(x) && x !== 'jururawat');
    // every other worker is drawn as the other gender, so women and men mix on every card
    return [key + (i % 2 ? '2' : ''), ...pick.map((x, j) => x + ((i + j) % 2 ? '' : '2'))];
  }

  S.widget('bkj-teka', (host, cfg, ctx) => {
    const mode = cfg.teka ? 'teka' : cfg.siri ? 'siri' : 'free';
    const list = cfg.teka ? [cfg.teka] : (cfg.siri || ORDER);
    const kad = list.map((r, i) => {
      const key = typeof r === 'string' ? r : r.who;
      const clues = (typeof r === 'object' && r.clues ? r.clues.map((c) => (Array.isArray(c) ? c : [c])) : TEKA[key]);
      const ppl = (typeof r === 'object' && r.people) || cfg.people || tilesFor(key, i);
      return { key, clues, people: S.shuffled(ppl, key + ppl.join('')).map(([p]) => p) };
    });
    let n = 0, shown = 1, pick = null, wrong = new Set(), mark = null, said = null, locked = false, fresh = false;
    const solved = new Set();
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const cur = () => kad[n];
    const w = el('div', 'bkj-teka');
    w.innerHTML = '<div class="bkj-kad"><div class="bkj-kadtop"><b>Siapakah saya?</b><span data-g="nom"></span></div><ol class="bkj-pt"></ol><button type="button" class="bkj-btn" data-a="lagi">Petunjuk lagi</button></div>'
      + '<div class="bkj-pilih" role="group" aria-label="Pekerja"></div><div class="bkj-line" aria-live="polite"></div>'
      + (mode === 'teka' ? '' : '<div class="bkj-acts" data-g="next" hidden><button type="button" class="btn">Seterusnya</button></div>');
    host.appendChild(w);
    keepEnter(w, '.bkj-btn,.bkj-tile,.btn');
    const q = (s) => w.querySelector(s);
    const ptEl = q('.bkj-pt'), pilihEl = q('.bkj-pilih'), lineEl = q('.bkj-line'), nomEl = q('[data-g="nom"]'), lagi = q('[data-a="lagi"]'), nextEl = q('[data-g="next"]');
    const done = () => solved.has(n);

    function drawTiles() {
      pilihEl.innerHTML = cur().people.map((p) => `<button type="button" class="bkj-tile" data-p="${p}" aria-pressed="false" aria-label="${esc(namaOf(p))}">${figSvg(p)}<span>${esc(namaOf(p))}</span></button>`).join('');
    }
    function paint() {
      const c = cur();
      nomEl.textContent = mode === 'teka' ? '' : `Kad ${n + 1} daripada ${kad.length}`;
      ptEl.innerHTML = c.clues.map(([t], i) => (i < shown
        ? `<li class="${fresh && i === shown - 1 ? 'baru' : ''}"><span class="no">${i + 1}</span><span>${esc(t)}</span></li>`
        : `<li class="off" aria-label="Petunjuk ${i + 1} belum dibuka"><span class="no">${i + 1}</span><span class="q"></span></li>`)).join('');
      fresh = false;
      lagi.disabled = locked || shown >= c.clues.length || done();
      pilihEl.querySelectorAll('.bkj-tile').forEach((b) => {
        const p = b.dataset.p;
        b.setAttribute('aria-pressed', String(mode === 'teka' && p === pick && !mark));
        b.classList.toggle('right', (done() || mark === 'right') && keyOf(p) === c.key);
        b.classList.toggle('wrong', wrong.has(p) || (mark === 'wrong' && p === pick));
        b.disabled = locked || done();
      });
      if (nextEl) nextEl.hidden = !done() || (mode === 'siri' && n >= kad.length - 1);
      if (nextEl) nextEl.querySelector('.btn').disabled = locked;
      const l = said || (mode === 'teka'
        ? ['Baca petunjuk. Tekan pekerja yang betul.', 'Read the clues. Tap the right worker.']
        : ['Baca petunjuk. Tekan pekerja yang betul. Kamu boleh minta petunjuk lagi.', 'Read the clues. Tap the right worker. You can ask for another clue.']);
      lineEl.innerHTML = g(l[0], l[1]);
    }
    const speakLine = (ms) => { if (S.pref('readAloud', false)) S.speak(ms); };
    /** What a wrong tap shows: the clues so far fit that worker too, or what that worker really does. */
    function why(p) {
      const c = cur(), seen = c.clues.slice(0, shown);
      const id = keyOf(p), nm = namaOf(p), en = W[id].en;
      if (seen.every((cl) => (cl[1] || []).includes(id))) {
        return shown < c.clues.length
          ? [`Petunjuk ini sesuai untuk ${nm} juga. Tekan Petunjuk lagi.`, `This clue fits a ${en} too. Tap Petunjuk lagi.`]
          : [`Petunjuk ini sesuai untuk ${nm} juga. Baca petunjuk yang terakhir.`, `These clues fit a ${en} too. Read the last clue.`];
      }
      const more = shown < c.clues.length ? ['Baca petunjuk sekali lagi, atau minta petunjuk lagi.', 'Read the clues again, or ask for another clue.'] : ['Baca semua petunjuk sekali lagi.', 'Read all the clues again.'];
      return [`Ini seorang ${nm}. ${W[id].fakta[0]} ${more[0]}`, `This is a ${en}. ${W[id].fakta[1]} ${more[1]}`];
    }
    const yes = () => { const c = cur(), x = W[c.key]; return [`Ya, saya seorang ${x.nama}. ${x.fakta[0]}`, `Yes, I am a ${x.en}. ${x.fakta[1]}`]; };

    w.addEventListener('click', (ev) => {
      if (locked) return;
      if (ev.target.closest('[data-g="next"] .btn')) {
        n = (n + 1) % kad.length; shown = 1; pick = null; wrong = new Set(); mark = null; said = null;
        if (mode === 'free' && n === 0) solved.clear();
        S.sfx('tap'); drawTiles(); paint(); lagi.focus({ preventScroll: true }); speakLine(cur().clues[0][0]); return;
      }
      if (ev.target.closest('[data-a="lagi"]')) {
        if (shown >= cur().clues.length || done()) return;
        shown++; fresh = !S.reducedMotion();
        said = [`Petunjuk ${shown}: ${cur().clues[shown - 1][0]}`, `Clue ${shown} is open.`];
        S.sfx('tap'); paint();
        if (lagi.disabled) { const t = pilihEl.querySelector('.bkj-tile:not(:disabled)'); if (t) t.focus({ preventScroll: true }); }
        speakLine(cur().clues[shown - 1][0]); return;
      }
      const b = ev.target.closest('.bkj-tile'); if (!b || done()) return;
      const p = b.dataset.p;
      if (mode === 'teka') {
        pick = p; mark = null;
        said = [`Kamu memilih ${k(namaOf(p))}.`, `You chose the ${W[keyOf(p)].en}. Press Check when you are ready.`];
        S.sfx('tap'); paint(); changed(); return;
      }
      if (keyOf(p) === cur().key) {
        solved.add(n); shown = cur().clues.length; said = yes();
        const all = solved.size === kad.length;
        if (mode === 'siri' && all && kad.length > 1) { said[0] += ' Kamu sudah meneka semua kad.'; said[1] += ' You have guessed every card.'; }
        S.sfx('ok'); paint(); speakLine(said[0]); changed();
      } else {
        wrong.add(p); const r = why(p); said = [`Bukan. ${r[0]}`, `Not this one. ${r[1]}`];
        S.sfx('no'); paint(); speakLine(said[0]);
      }
    });
    drawTiles(); paint();
    return {
      speak: () => `Siapakah saya? ${cur().clues.slice(0, shown).map(([t]) => t).join(' ')} ${cur().people.map(namaOf).join(', ')}.`,
      ready: () => (mode === 'teka' ? pick != null : mode === 'siri' ? solved.size === kad.length : true),
      check() {
        if (mode !== 'teka') return { ok: true };
        if (pick != null && keyOf(pick) === cur().key) { mark = 'right'; solved.add(0); shown = cur().clues.length; said = yes(); paint(); return { ok: true }; }
        mark = 'wrong'; const r = why(pick); said = ['Lihat pekerja yang bertanda merah.', 'Look at the worker marked in red.']; paint();
        return { ok: false, msg: g(r[0], r[1]) };
      },
      retry() { if (mode === 'teka') { pick = null; mark = null; said = null; paint(); } },
      reveal() {
        if (mode === 'free') return;
        if (mode === 'teka') { pick = cur().people.find((p) => keyOf(p) === cur().key); mark = 'right'; solved.add(0); }
        else { kad.forEach((_, i) => solved.add(i)); n = kad.length - 1; wrong = new Set(); drawTiles(); }
        shown = cur().clues.length; said = [`Inilah jawapannya. ${yes()[0]}`, `Here is the answer. ${yes()[1]}`]; paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- figures and words used by the lessons ---------- */
  const row = (items, o) => Object.assign({ type: 'bkj-orang', items, static: true }, o || {});
  const jadual = (rows) => box(`<div class="bkj-jadual">${rows.map(([id, place]) => `<div>${figSvg(id)}<div><b>${namaOf(id)}</b><span>${place}</span></div></div>`).join('')}</div>`);
  const senarai = (rows) => box(`<div class="bkj-senarai">${rows.map((r) => `<div>${r}</div>`).join('')}</div>`);
  const END = g('Tanda apakah di hujung ayat? Lihat hujung ayat kamu.', 'Which mark goes at the end? Look at the end of your sentence.');
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const LOOK_WHICH = g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?');
  const LOOK_FILL = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.');
  const TEKA_ASK = g('Baca petunjuk. Tekan pekerja yang betul. Kamu boleh minta petunjuk lagi.', 'Read the clues. Tap the right worker. You can ask for another clue.');

  window.Studio.topic({
    id: 'b-pekerja', subject: 'malay', title: 'Pekerjaan',
    unit: 'Kosa kata',
    blurb: g('Kenali pekerjaan dan orang yang membantu kita. Katakan di mana mereka bekerja, apa yang mereka buat, dan apa yang kamu mahu menjadi.',
      'Meet jobs and the people who help us. Say where they work, what they do, and what you want to be.'),
    badge: { name: 'Pakar pekerjaan', glyph: 'plus' },
    lessons: [
      /* ---------------- 1. who they are ---------------- */
      {
        id: 'siapa', title: 'Siapakah mereka?', mins: 5,
        goal: g('Namakan pekerjaan dalam bahasa Melayu, dan kira orang dengan seorang.', 'Name jobs in Malay, and count people with seorang.'),
        screens: [
          { type: 'choice', fig: pic('bkj-klinik', 'Klinik. Seorang doktor perempuan memeriksa Ali. Seorang jururawat lelaki berdiri di sebelah dengan papan klip.'),
            text: g('Ali sakit. Dia pergi ke klinik.', 'Ali is ill. He goes to the clinic.'),
            ask: g('Siapakah yang memeriksa Ali?', 'Who is checking Ali?'),
            options: ['doktor', 'doctor', 'guru'], answer: 0, cols: true,
            wrong: { 1: g('Doctor ialah perkataan Inggeris. Lihat ejaannya. Apakah ejaan Melayunya?', 'Doctor is the English word. Look at the spelling. What is the Malay spelling?'),
              2: g('Guru mengajar murid di sekolah. Ali berada di klinik.', 'A teacher teaches pupils at school. Ali is at the clinic.') },
            hint: g('Siapakah yang bekerja di klinik dan memeriksa orang sakit?', 'Who works at a clinic and checks sick people?'),
            why: g(`${cap(term('doktor'))} memeriksa Ali. Dalam bahasa Melayu, kita menulis doktor dengan huruf k.`, 'The doctor is checking Ali. In Malay we write doktor, with a k.') },
          { type: 'say', title: 'Pekerjaan',
            text: [g(`Doktor, jururawat, polis dan anggota bomba ada ${term('pekerjaan')}. Pekerjaan ialah kerja yang dibuat oleh orang dewasa.`, 'Doctors, nurses, police officers and firefighters have jobs. A job is the work a grown up does.'),
              g('Lelaki dan perempuan boleh membuat semua pekerjaan ini.', 'Men and women can do all of these jobs.')],
            fig: row(['doktor', 'jururawat', 'polis', 'bomba'], { labels: true, alt: 'Seorang doktor, seorang jururawat, seorang polis dan seorang anggota bomba' }) },
          { type: 'choice', ask: g('Tekan gambar anggota bomba.', 'Tap the picture of the firefighter.'),
            options: [opt('bomba2', 'Orang yang memakai topi keledar'), opt('polis2', 'Orang yang memakai topi dan lencana'), opt('posmen2', 'Orang yang membawa beg surat')], answer: 0,
            wrong: { 1: g('Ini seorang polis. Polis menjaga keselamatan kita. Anggota bomba memadamkan kebakaran.', 'This is a police officer, who keeps us safe. A firefighter puts out fires.'),
              2: g('Ini seorang posmen. Lihat begnya yang penuh dengan surat.', 'This is a postal worker. Look at the bag full of letters.') },
            hint: g('Anggota bomba memakai topi yang keras untuk menjaga kepalanya.', 'A firefighter wears a hard hat to protect the head.'),
            why: g(`${cap(term('anggota bomba'))} memakai topi keledar. Dia memadamkan kebakaran.`, 'A firefighter wears a helmet and puts out fires.') },
          { type: 'sort', ask: g('Perkataan ini perkataan Melayu atau perkataan Inggeris?', 'Is this a Malay word or an English word?'), bins: ['Melayu', 'Inggeris'],
            items: [['doktor', 0], ['doctor', 1], ['polis', 0], ['police', 1], ['posmen', 0], ['postman', 1]],
            hint: g('Bandingkan dua perkataan yang hampir sama. Baca setiap huruf.', 'Compare two words that look alike. Read every letter.'),
            why: g('Doktor, polis dan posmen ialah perkataan Melayu. Doctor, police dan postman ialah perkataan Inggeris.', 'Doktor, polis and posmen are Malay. Doctor, police and postman are English.') },
          { type: 'say', title: 'Seorang',
            text: g(`Kita mengira orang dengan ${term('seorang')}, seperti dalam topik Penjodoh bilangan.`, 'We count people with seorang, as in the topic on counting words.'),
            fig: chips(['seorang doktor', 'seorang polis', 'seorang posmen', 'seorang jururawat']) },
          { type: 'choice', fig: row(['jururawat2'], { alt: 'Gambar jururawat' }),
            ask: g('Pilih yang betul untuk gambar ini.', 'Choose the right words for this picture.'),
            options: ['seorang jururawat', 'seekor jururawat', 'sebuah jururawat'], answer: 0,
            wrong: { 1: g('Seekor untuk haiwan. Jururawat ialah orang.', 'Seekor is for animals. A nurse is a person.'),
              2: g('Sebuah untuk kenderaan dan benda yang besar. Jururawat ialah orang.', 'Sebuah is for vehicles and big things. A nurse is a person.') },
            hint: g('Adakah jururawat orang, haiwan atau benda?', 'Is a nurse a person, an animal or a thing?'),
            why: g(`Seorang ${term('jururawat')}. Jururawat ialah orang, jadi kita menggunakan seorang.`, 'A nurse is a person, so we use seorang.') },
          { type: 'fill', fig: row(['polis', 'polis2', 'polis'], { alt: 'Gambar polis di balai polis' }),
            template: 'Ada tiga {0} polis di balai polis.', bank: ['orang', 'seorang', 'ekor'], answers: ['orang'],
            ask: LOOK_FILL,
            wrong: { seorang: g('Ada tiga polis. Apabila ada nombor, kita buang se.', 'There are three police officers. When there is a number, we drop se.'),
              ekor: g('Ekor untuk haiwan. Polis ialah orang.', 'Ekor is for animals. Police officers are people.') },
            hint: g('Ada nombor tiga sebelum tempat kosong.', 'There is the number three before the gap.'),
            why: g('Ada tiga orang polis. Seorang menjadi orang apabila ada nombor.', 'Seorang becomes orang when there is a number.') },
          { type: 'choice', fig: pic('bkj-pasar', 'Pasar. Seorang lelaki di gerai buah. Siti dan emaknya membeli buah.'),
            text: g('Siti dan emak pergi ke pasar.', 'Siti and Mum go to the market.'),
            ask: g('Siapakah yang menjual buah?', 'Who is selling the fruit?'),
            options: ['penjual', 'petani', 'seller'], answer: 0, cols: true,
            wrong: { 1: g('Petani menanam sayur dan buah di ladang. Orang ini berada di pasar.', 'A farmer grows vegetables and fruit on a farm. This man is at the market.'),
              2: g('Seller ialah perkataan Inggeris. Apakah perkataan Melayunya?', 'Seller is the English word. What is the Malay word?') },
            hint: g('Lihat perkataan menjual dalam soalan. Nama pekerjaan ini hampir sama.', 'Look at the word menjual in the question. The name of this job is almost the same.'),
            why: g(`${cap(term('penjual'))} menjual buah di pasar. Penjual ialah orang yang menjual.`, 'A seller sells fruit at the market. A penjual is a person who sells.') },
          { type: 'write', fig: pic('bkj-pasar', 'Pasar. Seorang penjual di gerai buah. Siti dan emaknya membeli buah.'),
            ask: g('Tulis satu ayat tentang pekerja dalam gambar. Gunakan seorang.', 'Write a sentence about the worker in the picture. Use seorang.'),
            min: 3, need: ['seorang', 'penjual'],
            needMsg: g('Gunakan seorang, dan nama pekerjaan orang yang menjual buah.', 'Use seorang and the job name of the person selling fruit.'),
            endMsg: END, example: 'Saya melihat seorang penjual di pasar.',
            hint: g('Mulakan dengan Saya melihat. Kemudian tulis seorang dan nama pekerjaannya.', 'Start with Saya melihat. Then write seorang and the job name.'),
            why: g('Kita mengira orang dengan seorang: seorang penjual, seorang doktor.', 'We count people with seorang.') },
        ],
        takeaways: [
          g('Pekerjaan ialah kerja yang dibuat oleh orang dewasa: doktor, jururawat, polis, anggota bomba dan penjual.', 'A job is the work a grown up does.'),
          g('Dalam ayat Melayu, gunakan perkataan Melayu: doktor, bukan doctor.', 'In a Malay sentence, use the Malay word: doktor, not doctor.'),
          g('Kita mengira orang dengan seorang: seorang polis, tiga orang polis.', 'We count people with seorang: one police officer, three police officers.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan tiga pekerjaan. Penjodoh bilangan apakah untuk orang?', 'In your own words: name three jobs. Which counting word is for people?'),
          ref: g('Doktor, polis dan anggota bomba ialah pekerjaan. Kita mengira orang dengan seorang, seperti seorang doktor.', 'Doctors, police officers and firefighters are jobs. We count people with seorang.') },
      },
      /* ---------------- 2. where they work ---------------- */
      {
        id: 'tempat', title: 'Di manakah mereka bekerja?', mins: 5,
        goal: g('Katakan tempat setiap orang bekerja: Doktor bekerja di klinik.', 'Say where each person works: Doktor bekerja di klinik.'),
        screens: [
          { type: 'choice', fig: pic('bkj-bomba', 'Sebuah bangunan dengan papan tanda BOMBA. Ada sebuah kereta bomba yang merah. Seorang anggota bomba perempuan melambai.'),
            text: g('Lihat bangunan ini. Ada sebuah kereta bomba di depannya.', 'Look at this building. There is a fire engine in front of it.'),
            ask: g('Siapakah yang bekerja di sini?', 'Who works here?'),
            options: ['anggota bomba', 'polis', 'jururawat'], answer: 0,
            wrong: { 1: g('Polis bekerja di balai polis. Baca papan tanda pada bangunan itu.', 'Police officers work at a police station. Read the sign on the building.'),
              2: g('Jururawat bekerja di hospital. Baca papan tanda pada bangunan itu.', 'Nurses work at a hospital. Read the sign on the building.') },
            hint: g('Baca papan tanda pada bangunan itu.', 'Read the sign on the building.'),
            why: g(`Anggota bomba bekerja di ${term('balai bomba')}. Kereta bomba menunggu di situ.`, 'Firefighters work at a fire station. The fire engines wait there.') },
          { type: 'say', title: 'Tempat kerja',
            text: g('Kita menggunakan di sebelum nama tempat kerja: bekerja di klinik. Ini seperti dalam topik Kata sendi nama.', 'We use di before the name of a workplace: bekerja di klinik. This is as in the topic on where words.'),
            fig: jadual([['doktor', 'di klinik'], ['jururawat2', 'di hospital'], ['polis2', 'di balai polis'], ['bomba2', 'di balai bomba'], ['petani', 'di ladang'], ['nelayan', 'di laut']]) },
          { type: 'widget', text: g('Ada dua kad “Siapakah saya?” Setiap kad ada tiga petunjuk.', 'There are two “Who am I?” cards. Each card has three clues.'),
            ask: TEKA_ASK,
            widget: { type: 'bkj-teka', siri: ['petani', 'polis'], people: ['petani2', 'polis', 'nelayan2', 'tukangmasak'] },
            why: g('Petani bekerja di ladang. Polis bekerja di balai polis.', 'A farmer works on a farm. A police officer works at a police station.') },
          { type: 'choice', fig: pic('bkj-laut', 'Laut. Dua orang nelayan, seorang lelaki dan seorang perempuan, menangkap ikan dari sebuah bot.'),
            text: g('Puan Rosnah seorang nelayan.', 'Puan Rosnah is a fisher.'),
            ask: WHICH,
            options: ['Puan Rosnah bekerja di laut.', 'Puan Rosnah bekerja ke laut.', 'Puan Rosnah bekerja di ladang.'], answer: 0,
            wrong: { 1: g('Ke untuk tempat yang kita tuju. Puan Rosnah sudah berada di laut. Ingat topik Kata sendi nama.', 'Ke is for the place we go to. Puan Rosnah is already at sea. Remember the topic on where words.'),
              2: g('Petani bekerja di ladang. Lihat gambar. Di manakah bot itu?', 'Farmers work on a farm. Look at the picture. Where is the boat?') },
            hint: g('Lihat gambar. Kemudian semak kata sebelum tempat.', 'Look at the picture. Then check the word before the place.'),
            why: g(`Puan Rosnah bekerja di laut. ${cap(term('nelayan'))} bekerja di laut, dan kita menggunakan di untuk tempat.`, 'Fishers work at sea, and we use di for a place.') },
          { type: 'sort', ask: g('Orang atau tempat?', 'A person or a place?'), bins: ['orang', 'tempat'],
            items: [['nelayan', 0], ['ladang', 1], ['jururawat', 0], ['hospital', 1], ['anggota bomba', 0], ['balai bomba', 1]],
            hint: g('Orang boleh bekerja. Kita boleh pergi ke sesuatu tempat.', 'A person can work. We can go to a place.'),
            why: g('Nelayan, jururawat dan anggota bomba ialah orang. Ladang, hospital dan balai bomba ialah tempat mereka bekerja.', 'Fishers, nurses and firefighters are people. Farms, hospitals and fire stations are where they work.') },
          { type: 'choice', fig: row(['doktor2'], { alt: 'Gambar seorang doktor lelaki' }),
            ask: LOOK_WHICH,
            options: ['Doktor bekerja di klinik.', 'Doktor bekerja di balai bomba.', 'Doktor bekerja di laut.'], answer: 0,
            wrong: { 1: g('Anggota bomba bekerja di balai bomba. Doktor merawat orang sakit. Ke manakah orang sakit pergi?', 'Firefighters work at a fire station. A doctor treats sick people. Where do sick people go?'),
              2: g('Nelayan bekerja di laut. Ke manakah orang sakit pergi untuk berjumpa doktor?', 'Fishers work at sea. Where do sick people go to see a doctor?') },
            hint: g('Apabila kamu sakit, kamu pergi ke mana?', 'When you are ill, where do you go?'),
            why: g('Doktor bekerja di klinik. Orang sakit pergi ke klinik untuk berjumpa doktor.', 'A doctor works at a clinic. Sick people go there to see the doctor.') },
          { type: 'fill', fig: row(['tukangmasak'], { alt: 'Gambar Encik Hassan dengan topi putih yang tinggi' }),
            text: g(`Encik Hassan seorang ${term('tukang masak')}.`, 'Encik Hassan is a cook.'),
            template: 'Encik Hassan bekerja di {0}.', bank: ['dapur', 'ladang', 'balai polis'], answers: ['dapur'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { ladang: g('Petani bekerja di ladang. Di manakah tukang masak memasak?', 'Farmers work on a farm. Where does a cook cook?'),
              'balai polis': g('Polis bekerja di balai polis. Di manakah tukang masak memasak?', 'Police officers work at a police station. Where does a cook cook?') },
            hint: g('Tukang masak memasak makanan. Di manakah kita memasak?', 'A cook cooks food. Where do we cook?'),
            why: g('Encik Hassan bekerja di dapur. Tukang masak memasak makanan di dapur.', 'A cook cooks food in a kitchen.') },
          { type: 'choice', fig: row(['jururawat2'], { labels: ['ibu Siti'], alt: 'Gambar ibu Siti, seorang jururawat' }),
            text: g('Ali bertanya, “Di manakah ibu kamu bekerja?”', 'Ali asks, “Where does your mother work?”'),
            ask: g('Ibu Siti seorang jururawat. Jawapan manakah yang betul?', 'Siti’s mother is a nurse. Which answer is right?'),
            options: ['Ibu saya bekerja di hospital.', 'Ibu saya seorang jururawat.', 'Ibu saya bekerja pada waktu pagi.'], answer: 0,
            wrong: { 1: g('Ayat ini memberitahu pekerjaan ibu. Di manakah bertanya tentang tempat.', 'This tells what job Mum does. Di manakah asks about a place.'),
              2: g('Pada waktu pagi memberitahu masa. Di manakah bertanya tentang tempat.', 'Pada waktu pagi tells a time. Di manakah asks about a place.') },
            hint: g('Di manakah bertanya tentang tempat.', 'Di manakah asks about a place.'),
            why: g('Ibu saya bekerja di hospital. Jawapan untuk Di manakah memberitahu tempat.', 'The answer to Di manakah tells a place.') },
          { type: 'write', fig: pic('bkj-ladang', 'Ladang. Seorang petani lelaki memakai topi yang lebar dan memegang cangkul. Ada sayur di dalam tanah.'),
            ask: g('Lihat gambar. Tulis satu ayat tentang tempat petani ini bekerja.', 'Look at the picture. Write a sentence about where this farmer works.'),
            min: 3, need: ['petani', 'di', 'ladang'],
            needMsg: g('Tulis petani, kemudian bekerja di dan nama tempat itu.', 'Write petani, then bekerja di and the name of the place.'),
            endMsg: END, example: 'Petani bekerja di ladang.',
            hint: g('Mulakan dengan Petani bekerja. Kemudian tulis di dan tempatnya.', 'Start with Petani bekerja. Then write di and the place.'),
            why: g(`Petani bekerja di ${term('ladang')}. Dia menanam sayur di situ.`, 'A farmer works on a farm, growing vegetables there.') },
        ],
        takeaways: [
          g('Kita menggunakan di sebelum nama tempat kerja: Doktor bekerja di klinik.', 'We use di before the name of the workplace.'),
          g('Anggota bomba bekerja di balai bomba. Petani bekerja di ladang. Nelayan bekerja di laut.', 'Firefighters work at a fire station, farmers on a farm, fishers at sea.'),
          g('Di manakah bertanya tentang tempat. Jawapannya ialah tempat, bukan pekerjaan.', 'Di manakah asks about a place. The answer is a place, not a job.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: di manakah doktor, petani dan nelayan bekerja?', 'In your own words: where do doctors, farmers and fishers work?'),
          ref: g('Doktor bekerja di klinik. Petani bekerja di ladang. Nelayan bekerja di laut.', 'A doctor works at a clinic. A farmer works on a farm. A fisher works at sea.') },
      },
      /* ---------------- 3. what they do ---------------- */
      {
        id: 'buat', title: 'Apakah yang mereka lakukan?', mins: 5,
        goal: g('Katakan apa yang setiap orang buat, dengan kata kerja yang betul.', 'Say what each person does, with the right doing word.'),
        screens: [
          { type: 'widget', text: g('Setiap pekerja ada kerjanya sendiri.', 'Every worker has their own work.'),
            ask: TEKA_ASK,
            widget: { type: 'bkj-teka', people: ['nelayan2', 'posmen', 'guru2', 'doktor'],
              siri: [{ who: 'nelayan', clues: ['Saya menangkap ikan.', 'Saya menaiki bot setiap pagi.', 'Saya bekerja di laut.'] }, 'posmen'] },
            why: g('Nelayan menangkap ikan. Posmen menghantar surat.', 'A fisher catches fish. A postman delivers letters.') },
          { type: 'say', title: 'Apa yang mereka buat',
            text: g(`${term('Kata kerja')} memberitahu apa yang pekerja buat, seperti dalam topik Kata kerja.`, 'A doing word tells what a worker does, as in the topic on doing words.'),
            fig: senarai([`Guru ${k('mengajar')} murid.`, `Doktor ${k('merawat')} orang sakit.`, `Petani ${k('menanam')} sayur.`, `Posmen ${k('menghantar')} surat.`]) },
          { type: 'choice', fig: pic('bkj-laut', 'Laut. Dua orang nelayan di atas bot. Seorang memegang ikan. Seorang lagi menarik jala yang penuh dengan ikan.'),
            ask: g('Lihat gambar. Apakah yang nelayan buat di laut?', 'Look at the picture. What do the fishers do at sea?'),
            options: ['Nelayan menangkap ikan.', 'Nelayan menanam ikan.', 'Nelayan memasak ikan.'], answer: 0,
            wrong: { 1: g('Petani menanam sayur di dalam tanah. Lihat apa yang nelayan tarik dari laut.', 'Farmers plant vegetables in the soil. Look at what the fishers pull out of the sea.'),
              2: g('Tukang masak memasak di dapur. Adakah ada dapur di atas bot itu?', 'A cook cooks in a kitchen. Is there a kitchen on the boat?') },
            hint: g('Lihat apa yang nelayan tarik dari laut.', 'Look at what the fishers pull out of the sea.'),
            why: g('Nelayan menangkap ikan di laut. Menangkap ialah kata kerja.', 'Fishers catch fish at sea. Menangkap is a doing word.') },
          { type: 'fill', fig: pic('bkj-klinik', 'Klinik. Seorang doktor memeriksa Ali yang sakit. Seorang jururawat berdiri di sebelah.'),
            template: 'Doktor {0} orang sakit.', bank: ['merawat', 'mengajar', 'menanam'], answers: ['merawat'],
            ask: LOOK_FILL,
            wrong: { mengajar: g('Guru mengajar murid. Apakah yang doktor buat untuk orang sakit?', 'A teacher teaches pupils. What does a doctor do for sick people?'),
              menanam: g('Petani menanam sayur. Apakah yang doktor buat untuk orang sakit?', 'A farmer plants vegetables. What does a doctor do for sick people?') },
            hint: g('Doktor membantu orang sakit supaya sihat semula.', 'A doctor helps sick people get well again.'),
            why: g('Doktor merawat orang sakit. Merawat bermaksud membantu orang sakit supaya sihat.', 'Merawat means helping sick people get well.') },
          { type: 'sort', ask: g('Adakah kata kerja dalam ayat ini sesuai dengan pekerjaannya?', 'Does the doing word in this sentence fit the job?'), bins: ['ya', 'tidak'],
            items: [['Guru mengajar murid.', 0], ['Petani menangkap ikan.', 1], ['Posmen menghantar surat.', 0], ['Doktor memadamkan api.', 1], ['Nelayan mengajar murid.', 1]],
            hint: g('Fikirkan apa yang setiap pekerja buat setiap hari.', 'Think about what each worker does every day.'),
            why: g('Guru mengajar murid dan posmen menghantar surat. Petani menanam sayur, doktor merawat orang sakit dan nelayan menangkap ikan.', 'Teachers teach and postmen deliver letters. Farmers plant, doctors treat sick people and fishers catch fish.') },
          { type: 'widget', fig: pic('bkj-api', 'Sebuah rumah terbakar. Seorang anggota bomba menyembur air ke arah api. Ada kereta bomba di sebelah kanan.'),
            ask: g('Lihat gambar. Susun perkataan menjadi ayat.', 'Look at the picture. Put the words in order to make a sentence.'),
            widget: { type: 'build', words: ['Anggota', 'bomba', 'memadamkan', 'kebakaran', '.'], extra: ['menghantar'],
              wrong: { menghantar: g('Posmen menghantar surat. Apakah yang anggota bomba buat?', 'A postman delivers letters. What does a firefighter do?') },
              hint: g('Mulakan dengan siapa. Kemudian tulis apa yang dia buat.', 'Start with who. Then what they do.') },
            why: g(`Anggota bomba memadamkan ${term('kebakaran')}. Memadamkan ialah kata kerja.`, 'Firefighters put out fires. Memadamkan is the doing word.') },
          { type: 'fill', fig: row(['petani', 'nelayan2'], { labels: true, alt: 'Seorang petani dan seorang nelayan' }),
            template: 'Petani {0} sayur. Nelayan {1} ikan.', bank: ['menanam', 'menangkap', 'mengajar'], answers: ['menanam', 'menangkap'],
            ask: g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gaps.'),
            wrong: { menangkap: g('Kita menangkap ikan, bukan sayur. Apakah yang petani buat dengan sayur?', 'We catch fish, not vegetables. What does a farmer do with vegetables?'),
              menanam: g('Kita menanam sayur, bukan ikan. Apakah yang nelayan buat dengan ikan?', 'We plant vegetables, not fish. What does a fisher do with fish?'),
              mengajar: g('Guru mengajar murid. Petani dan nelayan bukan guru.', 'A teacher teaches pupils. Farmers and fishers are not teachers.') },
            hint: g('Apakah yang petani buat di ladang? Apakah yang nelayan buat di laut?', 'What does a farmer do on a farm? What does a fisher do at sea?'),
            why: g('Petani menanam sayur. Nelayan menangkap ikan.', 'A farmer plants vegetables. A fisher catches fish.') },
          { type: 'widget', text: g('Ini kad yang baru.', 'This is a new card.'),
            ask: g('Siapakah saya? Baca petunjuk, kemudian tekan pekerja itu.', 'Who am I? Read the clues, then tap the worker.'),
            widget: { type: 'bkj-teka', teka: 'tukangmasak', people: ['tukangmasak2', 'petani2', 'penjual', 'posmen'] },
            hint: g('Baca semua petunjuk. Tekan Petunjuk lagi jika perlu.', 'Read all the clues. Tap Petunjuk lagi if you need to.'),
            why: g('Saya seorang tukang masak. Tukang masak memasak makanan di dapur.', 'I am a cook. A cook cooks food in a kitchen.') },
          { type: 'write', fig: row(['petani2', 'posmen', 'tukangmasak2'], { labels: true, alt: 'Seorang petani, seorang posmen dan seorang tukang masak' }),
            ask: g('Pilih satu pekerja dalam gambar. Tulis apa yang dia buat.', 'Choose one worker in the picture. Write what they do.'),
            min: 3, need: [['petani', 'posmen', 'tukang'], ['menanam', 'menghantar', 'memasak']],
            needMsg: g('Tulis nama satu pekerja dalam gambar, dan kata kerja yang sesuai dengannya.', 'Write the name of one worker in the picture, and a doing word that fits.'),
            endMsg: END, example: 'Posmen menghantar surat.',
            hint: g('Mulakan dengan nama pekerja. Kemudian tulis kata kerja.', 'Start with the worker. Then write the doing word.'),
            why: g('Petani menanam sayur. Posmen menghantar surat. Tukang masak memasak makanan.', 'A farmer plants vegetables. A postman delivers letters. A cook cooks food.') },
        ],
        takeaways: [
          g('Kata kerja memberitahu apa yang pekerja buat: Guru mengajar murid.', 'A doing word tells what a worker does.'),
          g('Doktor merawat orang sakit. Petani menanam sayur. Nelayan menangkap ikan.', 'Doctors treat the sick, farmers plant vegetables, fishers catch fish.'),
          g('Posmen menghantar surat. Anggota bomba memadamkan kebakaran.', 'Postmen deliver letters. Firefighters put out fires.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang doktor, posmen dan anggota bomba buat?', 'In your own words: what do doctors, postmen and firefighters do?'),
          ref: g('Doktor merawat orang sakit. Posmen menghantar surat. Anggota bomba memadamkan kebakaran.', 'Doctors treat sick people. Postmen deliver letters. Firefighters put out fires.') },
      },
      /* ---------------- 4. when I grow up ---------------- */
      {
        id: 'besar', title: 'Apabila saya besar', mins: 5,
        goal: g('Tanya dan jawab tentang pekerjaan, dan katakan apa yang kamu mahu menjadi.', 'Ask and answer about jobs, and say what you want to be.'),
        screens: [
          { type: 'choice', fig: pic('bkj-angan1', 'Siti berfikir tentang dirinya apabila besar. Dalam gambar fikirannya, ada Siti yang memakai topi dan sebuah kapal terbang.'),
            text: g('Cikgu bertanya, “Apabila besar, kamu mahu menjadi apa?”', 'The teacher asks, “When you grow up, what do you want to be?”'),
            ask: g('Lihat gambar Siti. Apakah jawapan Siti?', 'Look at Siti’s picture. What is Siti’s answer?'),
            options: ['Apabila besar, saya mahu menjadi juruterbang.', 'Apabila besar, saya mahu menjadi kapal terbang.', 'Apabila besar, saya mahu menaiki kapal terbang.'], answer: 0,
            wrong: { 1: g('Kapal terbang ialah kenderaan. Siti mahu menjadi orang yang bekerja di dalam kapal terbang.', 'A plane is a vehicle. Siti wants to be the person who works in the plane.'),
              2: g('Menaiki kapal terbang bukan pekerjaan. Cikgu bertanya tentang pekerjaan.', 'Riding in a plane is not a job. The teacher asks about a job.') },
            hint: g('Cikgu bertanya tentang pekerjaan. Siapakah yang memandu kapal terbang?', 'The teacher asks about a job. Who flies a plane?'),
            why: g(`${cap(term('juruterbang'))} memandu kapal terbang. Siti mahu menjadi juruterbang.`, 'A pilot flies a plane. Siti wants to be a pilot.') },
          { type: 'say', title: 'Mahu menjadi',
            text: [g(`Untuk menjawab, kita berkata ${term('mahu menjadi')} dan nama pekerjaan.`, 'To answer, we say mahu menjadi and the name of a job.'),
              g('Untuk tahu kerja seseorang, kita bertanya dengan Apakah pekerjaan.', 'To find out someone’s job, we ask with Apakah pekerjaan.')],
            fig: qa([['Apabila besar, kamu mahu menjadi apa?', 'Apabila besar, saya mahu menjadi doktor.'], ['Apakah pekerjaan ayah kamu?', 'Ayah saya seorang polis.']]) },
          { type: 'widget', fig: pic('bkj-angan2', 'Ali berfikir tentang dirinya apabila besar. Dalam gambar fikirannya, ada Ali yang memakai topi keledar dan sebuah kereta bomba.'),
            ask: g('Ali mahu menjadi anggota bomba. Susun jawapan Ali.', 'Ali wants to be a firefighter. Put his answer in order.'),
            widget: { type: 'build', words: ['Apabila', 'besar', ',', 'saya', 'mahu', 'menjadi', 'anggota', 'bomba', '.'], extra: ['kereta'],
              wrong: { kereta: g('Kereta bomba ialah kenderaan. Ali mahu menjadi orang yang bekerja di balai bomba.', 'A fire engine is a vehicle. Ali wants to be a person who works at the fire station.') },
              hint: g('Ayat ini bermula dengan perkataan yang ada huruf besar.', 'This sentence starts with the word that has a capital letter.') },
            why: g('Apabila besar, saya mahu menjadi anggota bomba. Anggota bomba ialah pekerjaan. Kereta bomba ialah kenderaan.', 'A firefighter is a job. A fire engine is a vehicle.') },
          { type: 'choice', fig: row(['polis'], { labels: ['ibu Mira'], alt: 'Gambar ibu Mira dengan pakaian seragam polis' }),
            text: g('Ali bertanya, “Apakah pekerjaan ibu kamu?”', 'Ali asks, “What is your mother’s job?”'),
            ask: g('Lihat gambar ibu Mira. Jawapan manakah yang betul?', 'Look at the picture of Mira’s mother. Which answer is right?'),
            options: ['Ibu saya seorang polis.', 'Ibu saya seekor polis.', 'Ibu saya seorang police.'], answer: 0,
            wrong: { 1: g('Seekor untuk haiwan. Ibu Mira ialah orang.', 'Seekor is for animals. Mira’s mother is a person.'),
              2: g('Police ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Police is English. In a Malay sentence, use the Malay word.') },
            hint: g('Semak penjodoh bilangan, dan ejaan nama pekerjaan itu.', 'Check the counting word, and the spelling of the job.'),
            why: g('Ibu saya seorang polis. Kita menjawab dengan seorang dan nama pekerjaan.', 'We answer with seorang and the job.') },
          { type: 'widget', text: g('Mak cik Siti memberi tiga petunjuk tentang pekerjaannya.', 'Siti’s aunt gives three clues about her job.'),
            ask: g('Baca petunjuk mak cik Siti. Tekan pekerjaannya.', 'Read Siti’s aunt’s clues. Tap her job.'),
            widget: { type: 'bkj-teka', teka: 'pemandu', people: ['pemandu', 'juruterbang2', 'posmen', 'nelayan2'] },
            hint: g('Baca semua petunjuk. Tekan Petunjuk lagi jika perlu.', 'Read all the clues. Tap Petunjuk lagi if you need to.'),
            why: g(`Mak cik Siti seorang ${term('pemandu bas')}. Pemandu bas memandu bas.`, 'Siti’s aunt is a bus driver. A bus driver drives a bus.') },
          { type: 'fill', fig: row(['jururawat'], { labels: ['ayah Ravi'], alt: 'Gambar ayah Ravi dengan pakaian seragam jururawat' }),
            text: g('Ravi bercerita tentang ayahnya.', 'Ravi talks about his father.'),
            template: 'Ayah saya {0} jururawat. Dia bekerja {1} hospital.', bank: ['seorang', 'seekor', 'di', 'ke'], answers: ['seorang', 'di'],
            ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            wrong: { seekor: g('Seekor untuk haiwan. Ayah Ravi ialah orang.', 'Seekor is for animals. Ravi’s dad is a person.'),
              ke: g('Ke untuk tempat yang kita tuju. Ayah Ravi bekerja di tempat itu.', 'Ke is for the place we go to. Ravi’s dad works at that place.') },
            hint: g('Gunakan penjodoh bilangan untuk orang, dan kata sendi nama untuk tempat.', 'Use the counting word for people, and the where word for a place.'),
            why: g('Ayah saya seorang jururawat. Dia bekerja di hospital. Lelaki dan perempuan boleh menjadi jururawat.', 'Men and women can be nurses.') },
          { type: 'choice', text: g('Jawapan Mira ialah, “Ayah saya seorang petani.”', 'Mira’s answer is, “My father is a farmer.”'),
            ask: g('Apakah soalan yang Ali tanya?', 'What question did Ali ask?'),
            options: ['Apakah pekerjaan ayah kamu?', 'Di manakah ayah kamu?', 'Siapakah nama ayah kamu?'], answer: 0,
            wrong: { 1: g('Di manakah bertanya tentang tempat. Jawapan Mira memberitahu pekerjaan.', 'Di manakah asks about a place. Mira’s answer tells a job.'),
              2: g('Jawapan untuk soalan ini ialah nama, seperti Encik Ahmad. Jawapan Mira memberitahu pekerjaan.', 'The answer to this would be a name, like Encik Ahmad. Mira’s answer tells a job.') },
            hint: g('Jawapan Mira memberitahu kerja ayahnya.', 'Mira’s answer tells her father’s work.'),
            why: g('Apakah pekerjaan ayah kamu? Soalan ini bertanya tentang kerja seseorang.', 'This question asks about someone’s work.') },
          { type: 'write',
            ask: g('Tulis tentang pekerjaan seorang ahli keluarga kamu. Gunakan seorang.', 'Write about the job of someone in your family. Use seorang.'),
            min: 3, need: ['seorang'],
            needMsg: g('Gunakan seorang sebelum nama pekerjaan.', 'Use seorang before the job.'),
            endMsg: END, example: 'Emak saya seorang guru.',
            hint: g('Mulakan dengan Ayah saya atau Emak saya. Kemudian tulis seorang dan nama pekerjaan.', 'Start with Ayah saya or Emak saya. Then write seorang and the job.'),
            why: g('Kita menggunakan seorang sebelum nama pekerjaan: Ayah saya seorang polis.', 'We use seorang before the job.') },
          { type: 'write', starter: 'Apabila besar, saya mahu menjadi',
            ask: g('Apabila besar, kamu mahu menjadi apa? Lengkapkan ayat.', 'When you grow up, what do you want to be? Finish the sentence.'),
            min: 1, short: g('Tulis nama satu pekerjaan.', 'Write the name of a job.'),
            endMsg: END, example: 'doktor kerana saya suka membantu orang sakit.',
            hint: g('Fikirkan pekerjaan yang kamu suka.', 'Think of a job you like.'),
            why: g('Kita berkata mahu menjadi dan nama pekerjaan. Setiap pekerjaan penting.', 'We say mahu menjadi and the job. Every job matters.') },
        ],
        takeaways: [
          g('Apakah pekerjaan ayah kamu? Ayah saya seorang polis.', 'What is your father’s job? My father is a police officer.'),
          g('Apabila besar, saya mahu menjadi doktor.', 'When I grow up, I want to be a doctor.'),
          g('Kita menjadi orang, bukan kenderaan atau tempat: menjadi juruterbang, bukan menjadi kapal terbang.', 'We become a person, not a vehicle or a place.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apabila besar, kamu mahu menjadi apa? Mengapa?', 'In your own words: when you grow up, what do you want to be? Why?'),
          ref: g('Apabila besar, saya mahu menjadi doktor kerana saya mahu membantu orang sakit.', 'When I grow up, I want to be a doctor because I want to help sick people.') },
      },
    ],
    keyIdeas: [
      { id: 'pekerjaan', text: g('Pekerjaan ialah kerja yang dibuat oleh orang dewasa. Dalam ayat Melayu, gunakan nama Melayu: doktor, bukan doctor.', 'A job is the work a grown up does. In a Malay sentence, use the Malay name: doktor, not doctor.'),
        say: g('Namakan tiga pekerjaan dalam bahasa Melayu.', 'Name three jobs in Malay.'), fig: row(['doktor', 'polis2', 'bomba2', 'posmen'], { labels: true, alt: 'Seorang doktor, seorang polis, seorang anggota bomba dan seorang posmen' }) },
      { id: 'seorang', text: g('Kita mengira orang dengan seorang: seorang doktor. Apabila ada nombor, kita berkata orang: tiga orang jururawat.', 'We count people with seorang. After a number we say orang: tiga orang jururawat.'),
        say: g('Bagaimanakah kita mengira tiga polis?', 'How do we count three police officers?') },
      { id: 'tempat', text: g('Kita menggunakan di sebelum nama tempat kerja: Doktor bekerja di klinik. Nelayan bekerja di laut.', 'We use di before the name of the workplace.'),
        say: g('Di manakah petani bekerja?', 'Where does a farmer work?'), fig: jadual([['doktor2', 'di klinik'], ['bomba', 'di balai bomba'], ['petani', 'di ladang'], ['nelayan2', 'di laut']]) },
      { id: 'buat', text: g('Kata kerja memberitahu apa yang pekerja buat: Guru mengajar murid. Petani menanam sayur. Posmen menghantar surat.', 'A doing word tells what a worker does.'),
        say: g('Apakah yang nelayan buat?', 'What does a fisher do?') },
      { id: 'tanya', text: g('Apakah pekerjaan ayah kamu? Kita menjawab dengan seorang: Ayah saya seorang polis.', 'What is your father’s job? We answer with seorang.'),
        say: g('Apakah pekerjaan seorang ahli keluarga kamu?', 'What job does someone in your family do?') },
      { id: 'besar', text: g('Apabila besar, saya mahu menjadi doktor. Kita menjadi orang, bukan kenderaan: juruterbang, bukan kapal terbang.', 'When I grow up, I want to be a doctor. We become a person, not a vehicle.'),
        say: g('Apabila besar, kamu mahu menjadi apa?', 'When you grow up, what do you want to be?'), fig: pic('bkj-angan1', 'Siti berfikir tentang dirinya sebagai juruterbang.') },
      { id: 'semua', text: g('Setiap pekerjaan penting. Lelaki dan perempuan boleh membuat semua pekerjaan.', 'Every job matters. Men and women can do every job.'),
        say: g('Bolehkah perempuan menjadi anggota bomba? Mengapa?', 'Can a woman be a firefighter? Why?') },
    ],
    glossary: [
      { term: 'pekerjaan', def: g('Kerja yang dibuat oleh orang dewasa, seperti guru atau doktor.', 'Job: the work a grown up does, like a teacher or a doctor.') },
      { term: 'jururawat', def: g('Orang yang menjaga orang sakit di hospital atau di klinik.', 'Nurse: a person who looks after sick people.') },
      { term: 'anggota bomba', def: g('Orang yang memadamkan kebakaran. Dia bekerja di balai bomba.', 'Firefighter: a person who puts out fires.') },
      { term: 'posmen', def: g('Orang yang menghantar surat ke rumah.', 'Postman: a person who takes letters to our homes.') },
      { term: 'petani', def: g('Orang yang menanam sayur atau buah di ladang.', 'Farmer: a person who grows vegetables or fruit on a farm.') },
      { term: 'nelayan', def: g('Orang yang menangkap ikan di laut.', 'Fisher: a person who catches fish at sea.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'siapa', fig: row(['bomba2'], { alt: 'Gambar seorang pekerja yang memakai topi keledar' }),
        ask: g('Apakah pekerjaan orang ini dalam bahasa Melayu?', 'What is this person’s job in Malay?'),
        options: ['anggota bomba', 'fireman', 'posmen'], answer: 0,
        wrong: { 1: g('Fireman ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Fireman is English. In a Malay sentence, use the Malay word.'),
          2: g('Posmen membawa beg surat. Orang ini memakai topi keledar.', 'A postman carries a bag of letters. This person wears a helmet.') },
        why: g('Ini seorang anggota bomba. Anggota bomba memadamkan kebakaran.', 'This is a firefighter. A firefighter puts out fires.') },
      { type: 'fill', lesson: 'siapa',
        template: 'Ada {0} doktor di klinik itu.', bank: ['seorang', 'seekor', 'sebuah'], answers: ['seorang'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. There is … doctor at that clinic.'),
        wrong: { seekor: g('Seekor untuk haiwan. Doktor ialah orang.', 'Seekor is for animals. A doctor is a person.'),
          sebuah: g('Sebuah untuk kenderaan dan benda yang besar. Doktor ialah orang.', 'Sebuah is for vehicles and big things. A doctor is a person.') },
        why: g('Ada seorang doktor di klinik itu. Kita mengira orang dengan seorang.', 'We count people with seorang.') },
      { type: 'choice', lesson: 'tempat',
        ask: WHICH,
        options: ['Petani bekerja di ladang.', 'Petani bekerja di laut.', 'Petani bekerja ke ladang.'], answer: 0,
        wrong: { 1: g('Nelayan bekerja di laut. Petani menanam sayur.', 'Fishers work at sea. A farmer grows vegetables.'),
          2: g('Ke untuk tempat yang kita tuju. Kita bekerja di sesuatu tempat.', 'Ke is for the place we go to. We work at a place.') },
        why: g('Petani bekerja di ladang. Kita menggunakan di untuk tempat.', 'A farmer works on a farm. We use di for a place.') },
      { type: 'widget', lesson: 'tempat',
        ask: g('Siapakah saya? Baca petunjuk, kemudian tekan pekerja itu. Kamu boleh minta petunjuk lagi.', 'Who am I? Read the clues, then tap the worker. You can ask for another clue.'),
        widget: { type: 'bkj-teka', teka: 'polis', people: ['polis2', 'nelayan2', 'tukangmasak', 'petani'] },
        why: g('Saya seorang polis. Polis bekerja di balai polis dan menjaga keselamatan kita.', 'I am a police officer. A police officer works at a police station and keeps us safe.') },
      { type: 'choice', lesson: 'buat',
        ask: g('Apakah yang guru buat? Ayat manakah yang betul?', 'What does a teacher do? Which sentence is right?'),
        options: ['Guru mengajar murid di sekolah.', 'Guru belajar murid di sekolah.', 'Guru merawat murid di sekolah.'], answer: 0,
        wrong: { 1: g('Belajar ialah apa yang murid buat. Apakah yang guru buat?', 'Belajar is what pupils do. What does a teacher do?'),
          2: g('Doktor merawat orang sakit. Apakah yang guru buat?', 'A doctor treats sick people. What does a teacher do?') },
        why: g('Guru mengajar murid di sekolah. Murid belajar.', 'A teacher teaches pupils at school. Pupils learn.') },
      { type: 'fill', lesson: 'buat',
        template: 'Anggota bomba {0} kebakaran.', bank: ['memadamkan', 'menghantar', 'merawat'], answers: ['memadamkan'],
        ask: g('Isi tempat kosong dengan kata kerja yang betul.', 'Fill in the gap with the right doing word.'),
        wrong: { menghantar: g('Posmen menghantar surat. Apakah yang anggota bomba buat?', 'A postman delivers letters. What does a firefighter do?'),
          merawat: g('Doktor merawat orang sakit. Apakah yang anggota bomba buat?', 'A doctor treats sick people. What does a firefighter do?') },
        why: g('Anggota bomba memadamkan kebakaran.', 'Firefighters put out fires.') },
      { type: 'choice', lesson: 'besar',
        ask: g('Mira bertanya, “Apakah pekerjaan ayah kamu?” Jawapan manakah yang betul?', 'Mira asks, “What is your father’s job?” Which answer is right?'),
        options: ['Ayah saya seorang posmen.', 'Ayah saya seekor posmen.', 'Ayah saya ada di rumah.'], answer: 0,
        wrong: { 1: g('Seekor untuk haiwan. Ayah ialah orang.', 'Seekor is for animals. A father is a person.'),
          2: g('Ayat ini memberitahu tempat ayah berada. Mira bertanya tentang pekerjaan.', 'This tells where Dad is. Mira asks about a job.') },
        why: g('Ayah saya seorang posmen. Jawapan untuk soalan ini memberitahu pekerjaan.', 'The answer to this question tells a job.') },
      { type: 'choice', lesson: 'besar',
        ask: g('Ravi suka menangkap ikan. Dia mahu bekerja di laut apabila besar. Ayat manakah yang betul?', 'Ravi likes catching fish. He wants to work at sea when he grows up. Which sentence is right?'),
        options: ['Apabila besar, saya mahu menjadi nelayan.', 'Apabila besar, saya mahu menjadi fisherman.', 'Apabila besar, saya mahu menjadi laut.'], answer: 0,
        wrong: { 1: g('Fisherman ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Fisherman is English. In a Malay sentence, use the Malay word.'),
          2: g('Laut ialah tempat, bukan pekerjaan. Siapakah yang bekerja di laut?', 'Laut is a place, not a job. Who works at sea?') },
        why: g('Apabila besar, saya mahu menjadi nelayan. Nelayan bekerja di laut.', 'A fisher works at sea.') },
    ],
    explain: [
      { q: g('Ali menulis, “Saya melihat seekor polis di balai polis.” Apakah kesalahannya? Mengapa?',
        'Ali wrote, “Saya melihat seekor polis di balai polis.” What is the mistake? Why? You may answer in Malay or English.'),
        points: [g('Seekor untuk haiwan.', 'Seekor is for animals.'),
          g('Polis ialah orang, jadi kita menggunakan seorang.', 'A police officer is a person, so we use seorang.'),
          g('Ayat yang betul ialah “Saya melihat seorang polis di balai polis.”', 'The right sentence is “Saya melihat seorang polis di balai polis.”')],
        model: g('Kesalahannya ialah seekor. Seekor untuk haiwan, seperti seekor kucing. Polis ialah orang, jadi kita menggunakan seorang. Ayat yang betul ialah “Saya melihat seorang polis di balai polis.”',
          'The mistake is seekor. Seekor is for animals, like a cat. A police officer is a person, so we use seorang. The right sentence is “Saya melihat seorang polis di balai polis.”') },
      { q: g('Ravi berkata, “Perempuan tidak boleh menjadi anggota bomba.” Adakah Ravi betul? Mengapa?',
        'Ravi says, “Women cannot be firefighters.” Is Ravi right? Why? You may answer in Malay or English.'),
        points: [g('Ravi tidak betul.', 'Ravi is not right.'),
          g('Lelaki dan perempuan boleh menjadi anggota bomba.', 'Men and women can be firefighters.'),
          g('Sesiapa yang belajar dan berlatih boleh membuat pekerjaan itu.', 'Anyone who learns and trains can do that job.')],
        model: g('Ravi tidak betul. Lelaki dan perempuan boleh menjadi anggota bomba. Sesiapa yang belajar dan berlatih boleh memadamkan kebakaran. Setiap pekerjaan boleh dibuat oleh lelaki dan perempuan, seperti jururawat lelaki dan polis perempuan.',
          'Ravi is not right. Men and women can be firefighters. Anyone who learns and trains can put out fires. Every job can be done by men and women, like a man who is a nurse and a woman who is a police officer.') },
    ],
    simulate: [
      { title: 'Siapakah saya?',
        intro: g('Baca petunjuk dan tekan pekerja yang betul. Tekan Petunjuk lagi apabila kamu mahu petunjuk lain. Tekan Seterusnya untuk kad yang baru.', 'Read the clues and tap the right worker. Tap Petunjuk lagi when you want another clue. Tap Seterusnya for a new card.'),
        widget: { type: 'bkj-teka' },
        prompts: [g('Tekan pekerja yang salah. Apakah yang baris di bawah beritahu kamu?', 'Tap a wrong worker. What does the line below tell you?'),
          g('Cari kad untuk juruterbang. Di manakah juruterbang bekerja?', 'Find the card for the pilot. Where does a pilot work?'),
          g('Buat kad kamu sendiri untuk kawan: tiga petunjuk tentang satu pekerjaan.', 'Make your own card for a friend: three clues about one job.')] },
      { title: 'Di manakah mereka bekerja?',
        intro: g('Pilih tempat setiap orang bekerja. Tiada markah di sini.', 'Choose where each person works. Nothing here is marked.'),
        screens: [
          { type: 'choice', fig: row(['nelayan2'], { labels: true }), ask: g('Di manakah nelayan bekerja?', 'Where does a fisher work?'),
            options: ['di laut', 'di ladang', 'di dapur'], answer: 0, cols: true,
            wrong: { 1: g('Petani bekerja di ladang. Nelayan menangkap ikan.', 'Farmers work on a farm. Fishers catch fish.'),
              2: g('Tukang masak bekerja di dapur. Nelayan menangkap ikan.', 'Cooks work in a kitchen. Fishers catch fish.') },
            why: g('Nelayan bekerja di laut.', 'A fisher works at sea.') },
          { type: 'choice', fig: row(['polis2'], { labels: true }), ask: g('Di manakah polis bekerja?', 'Where does a police officer work?'),
            options: ['di balai polis', 'di balai bomba', 'di klinik'], answer: 0,
            wrong: { 1: g('Anggota bomba bekerja di balai bomba.', 'Firefighters work at a fire station.'),
              2: g('Doktor bekerja di klinik.', 'Doctors work at a clinic.') },
            why: g('Polis bekerja di balai polis.', 'A police officer works at a police station.') },
          { type: 'choice', fig: row(['penjual'], { labels: true }), ask: g('Di manakah penjual buah bekerja?', 'Where does a fruit seller work?'),
            options: ['di pasar', 'di laut', 'di hospital'], answer: 0, cols: true,
            wrong: { 1: g('Nelayan bekerja di laut.', 'Fishers work at sea.'),
              2: g('Jururawat bekerja di hospital.', 'Nurses work at a hospital.') },
            why: g('Penjual buah bekerja di pasar.', 'A fruit seller works at the market.') },
          { type: 'choice', fig: row(['bomba'], { labels: true }), ask: g('Di manakah anggota bomba bekerja?', 'Where does a firefighter work?'),
            options: ['di balai bomba', 'di balai polis', 'di sekolah'], answer: 0,
            wrong: { 1: g('Polis bekerja di balai polis.', 'Police officers work at a police station.'),
              2: g('Guru bekerja di sekolah.', 'Teachers work at a school.') },
            why: g('Anggota bomba bekerja di balai bomba.', 'A firefighter works at a fire station.') },
        ] },
      { title: 'Apakah yang mereka buat?',
        intro: g('Pilih kata kerja yang sesuai dengan setiap pekerja. Tiada markah di sini.', 'Choose the doing word that fits each worker. Nothing here is marked.'),
        screens: [
          { type: 'fill', fig: row(['posmen'], { labels: true }), ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Posmen {0} surat.', bank: ['menghantar', 'menanam', 'memasak'], answers: ['menghantar'],
            wrong: { menanam: g('Petani menanam sayur.', 'Farmers plant vegetables.'), memasak: g('Tukang masak memasak makanan.', 'Cooks cook food.') },
            why: g('Posmen menghantar surat.', 'A postman delivers letters.') },
          { type: 'fill', fig: row(['tukangmasak'], { labels: true }), ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Tukang masak {0} makanan.', bank: ['memasak', 'menangkap', 'mengajar'], answers: ['memasak'],
            wrong: { menangkap: g('Nelayan menangkap ikan.', 'Fishers catch fish.'), mengajar: g('Guru mengajar murid.', 'Teachers teach pupils.') },
            why: g('Tukang masak memasak makanan.', 'A cook cooks food.') },
          { type: 'fill', fig: row(['guru2'], { labels: true }), ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Guru {0} murid.', bank: ['mengajar', 'belajar', 'merawat'], answers: ['mengajar'],
            wrong: { belajar: g('Murid belajar. Apakah yang guru buat?', 'Pupils learn. What does a teacher do?'), merawat: g('Doktor merawat orang sakit.', 'Doctors treat sick people.') },
            why: g('Guru mengajar murid.', 'A teacher teaches pupils.') },
          { type: 'fill', fig: row(['petani'], { labels: true }), ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Petani {0} sayur.', bank: ['menanam', 'memadamkan', 'menghantar'], answers: ['menanam'],
            wrong: { memadamkan: g('Anggota bomba memadamkan kebakaran.', 'Firefighters put out fires.'), menghantar: g('Posmen menghantar surat.', 'Postmen deliver letters.') },
            why: g('Petani menanam sayur.', 'A farmer plants vegetables.') },
        ] },
    ],
  });
})();
