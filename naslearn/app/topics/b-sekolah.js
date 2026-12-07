/* NasLearn · Malay · Di sekolah (Primary 2 kosa kata)
   At school: places, people, things and what we do there.
   Places: bilik darjah, perpustakaan, padang, dewan, pejabat, tandas and
   bilik komputer; kantin only as a link to Di kantin sekolah (b-kantin).
   People: guru (called cikgu), guru besar, murid and pengawas, counted with
   seorang. Things in the classroom with their penjodoh bilangan: sebuah
   buku, meja, kerusi and beg; sebatang pensel and pembaris; sehelai kertas;
   pemadam with no counting word. What we do where (Kami membaca buku di
   perpustakaan.), a school day with pada waktu pagi, pada waktu rehat and
   pada waktu tengah hari, and asking and answering with Di manakah and
   Siapakah.
   Linked, not retaught: b-bilangan (counting words), b-sendi and b-masa (di
   for a place, pada for a time), b-tanya (question words), b-kantin (the
   canteen). School signs (b-perintah) are not repeated.
   Real mistakes worked on: an English word in a Malay sentence (library,
   field, teacher), the wrong counting word (sebatang buku, sebuah pensel),
   di for a time (di waktu rehat), pada for a place, a doing word that does
   not fit the place (berenang di perpustakaan), and an answer that tells a
   thing, a place or a time when Siapakah or Di manakah asks.
   Left out: kerani, tukang kebun, jaga and pekerja kantin (not sure they are
   P2 words), a counting word for pemadam, sekeping kertas (kertas is always
   sehelai here and the other word is never marked wrong), reduplicated
   words, school subjects.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bsk):
     bsk-kelas  a classroom to act in. A teacher's instruction in Malay sits
                above it (Ambil sebatang pensel dari dalam beg.); tap a thing
                to take it, then tap a place (meja, beg, rak buku) to put it
                there. The line under the picture says in Malay what she did
                (Kamu memasukkan sebuah buku ke dalam beg.). Modes: explore
                (tap n things to see their names), task (one instruction,
                marked on Check), free in Play (a run of instructions, each
                answered at once, with Arahan seterusnya).
     bsk-benda  a row of drawn classroom things or school people, with words
                under them (a picture only).
   Topic scenes (bsk-*): a classroom, a library, a field, the hall with the
   principal, a toilet sink, the computer room, a prefect at the canteen
   queue, a desk with three things on it, and Siti's day in three panels. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells, cls) => box(`<div class="sx-grid${cls ? ' ' + cls : ''}">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const k = (t) => `<span class="bsk-k">${t}</span>`;
  const qa = (rows) => box(`<div class="bsk-qa">${rows.map(([q, a]) => `<div><b>${q}</b><span class="a">${a}</span></div>`).join('')}</div>`);

  S.css('b-sekolah', `
.pic-svg .bsk-kayu{fill:color-mix(in srgb,var(--kin) 34%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsk-kin{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsk-shu{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsk-hijau{fill:var(--ok);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bsk-rumput{fill:color-mix(in srgb,var(--ok) 20%,var(--paper))}
.pic-svg .bsk-skrin{fill:color-mix(in srgb,var(--malay) 32%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .bsk-air{fill:color-mix(in srgb,var(--malay) 26%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .bsk-panel{fill:var(--paper);stroke:var(--line2);stroke-width:1.6}
.pic-svg .bsk-thin{fill:none;stroke:var(--ink3);stroke-width:1.6;stroke-linecap:round}
.pic-svg .bsk-tali{fill:none;stroke:var(--ink2);stroke-width:1.3}
.pic-svg .bsk-gol{fill:none;stroke:var(--ink2);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bsk-t{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bsk-ring{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-dasharray:5 4}
.pic-svg .bsk-ring.ok{stroke:var(--ok);stroke-dasharray:none}
.pic-svg .bsk-ring.no{stroke:var(--shu)}
.sx-grid.bsk-g b{font-size:18px}
.bsk-kelas{display:grid;gap:12px;width:100%}
.bsk-arahan{display:grid;gap:2px;padding:10px 14px;border-radius:12px;background:var(--soft);border:1.5px solid var(--subj)}
.bsk-arahan small{font:700 14px var(--text);color:var(--ink2)}
.bsk-arahan b{font:700 21px/1.3 var(--text);color:var(--ink)}
.bsk-stage{position:relative;width:100%;max-width:460px;margin:0 auto}
.bsk-stage .pic-svg{max-width:none;width:100%;display:block}
.bsk-hit{appearance:none;position:absolute;margin:0;padding:0;border:2px dashed color-mix(in srgb,var(--subj) 22%,transparent);border-radius:10px;background:transparent;cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s}
.bsk-hit:hover:not(:disabled){background:color-mix(in srgb,var(--subj) 8%,transparent);border-color:color-mix(in srgb,var(--subj) 50%,transparent)}
.bsk-hit.seen{border-style:solid;border-color:color-mix(in srgb,var(--ok) 70%,transparent)}
.bsk-hit:disabled{cursor:default;border-color:transparent}
.bsk-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.bsk-k{color:var(--subj);font-weight:700}
.bsk-acts{display:flex;justify-content:center}
.bsk-qa{display:grid;gap:10px;width:100%}
.bsk-qa>div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bsk-qa b{display:block;font:700 21px/1.35 var(--text);color:var(--ink)}
.bsk-qa .a{display:block;font:400 20px/1.35 var(--text);color:var(--ink2)}
.bsk-opt{display:block;width:100%;max-width:110px;height:92px;margin:0 auto}
.q-opts:has(.bsk-opt){grid-template-columns:repeat(3,minmax(0,1fr))}
.q-opt:has(.bsk-opt){flex-direction:column;justify-content:center;padding:10px 4px 12px;gap:6px}
`);

  /* ---------- drawings ----------
     Each thing or person is drawn with its bottom centre at 0,0, using the shared scene
     classes and the bsk classes above, so both themes work. w and h are its size. */
  const P = S.PERSON;
  const put = (svg, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})${extra ? ' ' + extra : ''}">${svg}</g>`;
  const TUDUNG = (c) => `<path class="${c}" fill-rule="evenodd" d="M-17 -44C-19 -62 -15 -84 0 -84S19 -62 17 -44L19 -38H-19ZM-10 -61a10 11.5 0 1 0 20 0a10 11.5 0 1 0 -20 0Z"/>`;
  const TIE = '<path class="dye" d="M-2.5 -46h5l1.5 4-4 13-4-13z"/>';
  const SPECS = '<path class="bsk-tali" d="M-8.6 -62a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M0.6 -62a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/>';
  const BADGE = '<circle class="bsk-kin" cx="-6.5" cy="-37" r="4.2"/>';
  const BOOKHAND = '<rect class="paper" x="17" y="-34" width="13" height="17" rx="1.5"/>';
  /** People: x, y (feet), scale, PERSON options; extra is drawn in the person's own coordinates. */
  const who = (x, y, s, o, extra) => P(x, y, s, o) + (extra ? put(extra, x, y, s) : '');
  const cikgu = (x, y, s, o) => who(x, y, s, Object.assign({ hair: 'long' }, o || {}), TUDUNG('dye') + (o && o.armUp2 ? '' : BOOKHAND));
  const guruBesar = (x, y, s, o) => who(x, y, s, o || {}, TIE + SPECS);
  const pengawas = (x, y, s, o) => who(x, y, s, o || {}, TIE + BADGE);
  const murid = (x, y, s, o) => P(x, y, s, o || {});

  const PENSEL_FLAT = '<path class="bsk-shu" d="M-40 -6h8v12h-8z"/><path class="bsk-kin" d="M-32 -6h52v12h-52z"/><path class="paper" d="M20 -6l16 6-16 6z"/><path class="dot" d="M31 -1.9l5 1.9-5 1.9z"/>';
  const PEMBARIS_FLAT = '<rect class="fill" x="-40" y="-6" width="80" height="12" rx="2"/><path class="bsk-thin" d="M-34 -6v4M-26 -6v6M-18 -6v4M-10 -6v6M-2 -6v4M6 -6v6M14 -6v4M22 -6v6M30 -6v4"/>';
  const TH = {
    buku: { w: 32, h: 42, svg: '<rect class="dye" x="-15" y="-42" width="30" height="42" rx="3"/><path class="paper" d="M-10 -42h3.5v42h-3.5z"/><rect class="paper" x="-2" y="-34" width="13" height="8" rx="2"/>' },
    kertas: { w: 32, h: 44, svg: '<path class="paper" d="M-15 -44h22l8 8v36h-30z"/><path class="ink" d="M7 -44v8h8"/><path class="bsk-thin" d="M-10 -31h14M-10 -24h20M-10 -17h20M-10 -10h14"/>' },
    pensel: { w: 36, h: 44, svg: `<g transform="translate(0 -22) rotate(-52) scale(0.6)">${PENSEL_FLAT}</g>` },
    pemadam: { w: 34, h: 18, svg: '<rect class="paper" x="-16" y="-17" width="32" height="17" rx="3"/><path class="dye" d="M2 -17h11q3 0 3 3v11q0 3-3 3h-11z"/>' },
    pembaris: { w: 36, h: 44, svg: `<g transform="translate(0 -22) rotate(52) scale(0.6)">${PEMBARIS_FLAT}</g>` },
    beg: { w: 56, h: 66, svg: '<path class="ink" d="M-11 -54q0-12 11-12t11 12"/><rect class="dye" x="-26" y="-56" width="52" height="56" rx="11"/><path class="fill" d="M-26 -38q26 9 52 0v-6q0-12-12-12h-28q-12 0-12 12z"/><rect class="fill" x="-14" y="-24" width="28" height="15" rx="4"/>' },
    meja: { w: 92, h: 54, svg: '<rect class="bsk-kayu" x="-45" y="-54" width="90" height="9" rx="2"/><path class="bsk-kayu" d="M-40 -45h8v45h-8zM32 -45h8v45h-8z"/><rect class="bsk-kayu" x="-30" y="-45" width="34" height="12" rx="2"/>' },
    kerusi: { w: 52, h: 74, svg: '<rect class="bsk-kayu" x="-22" y="-74" width="11" height="36" rx="3"/><path class="ink" d="M-17 -38v38"/><rect class="bsk-kayu" x="-22" y="-38" width="44" height="8" rx="2"/><path class="ink" d="M18 -30v30"/>' },
    cikgu: { w: 62, h: 98, svg: cikgu(0, 0, 1.15) },
    gurubesar: { w: 62, h: 102, svg: guruBesar(0, 0, 1.22) },
    murid: { w: 48, h: 76, svg: murid(0, 0, 0.92, { hair: 'long' }) },
    pengawas: { w: 50, h: 80, svg: pengawas(0, 0, 0.98) },
  };

  /* ---------- bsk-benda: a row of drawn things or people ----------
     cfg: items (names from TH), labels (optional words under each; a pair of words is set
          on two lines), same (one scale for the whole row, so people keep their sizes), alt. */
  S.widget('bsk-benda', (host, cfg) => {
    const items = (cfg.items || []).filter((n) => TH[n]);
    const labels = cfg.labels || null;
    const N = Math.max(1, items.length);
    const two = !!labels && labels.some((l) => Array.isArray(l));
    const base = two ? 126 : labels ? 140 : 158, room = two ? 104 : labels ? 118 : 140, slot = 320 / N;
    const fit = (o) => Math.min(o.max || 1.9, (slot - 14) / o.w, room / o.h);
    const one = cfg.same ? Math.min(...items.map((n) => fit(TH[n]))) : 0;
    let svg = '';
    items.forEach((name, i) => {
      const o = TH[name], x = 10 + slot * (i + 0.5);
      svg += `<line class="ground" x1="${(x - slot / 2 + 8).toFixed(1)}" y1="${base}" x2="${(x + slot / 2 - 8).toFixed(1)}" y2="${base}"/>`;
      svg += put(o.svg, x.toFixed(1), base, (one || fit(o)).toFixed(3));
      const l = labels && labels[i];
      if (Array.isArray(l)) svg += `<text class="bsk-t" x="${x.toFixed(1)}" y="147">${esc(l[0])}</text><text class="bsk-t" x="${x.toFixed(1)}" y="164">${esc(l[1])}</text>`;
      else if (l) svg += `<text class="bsk-t" x="${x.toFixed(1)}" y="165">${esc(l)}</text>`;
    });
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar')}">${svg}</svg>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  const row = (items, alt, labels, same) => ({ type: 'bsk-benda', items, alt, labels, same, static: true });
  /** A drawing used as a choice option. */
  const opt = (n, alt) => `<svg class="pic-svg bsk-opt" viewBox="${-TH[n].w / 2 - 6} ${-TH[n].h - 6} ${TH[n].w + 12} ${TH[n].h + 12}" role="img" aria-label="${esc(alt || 'Gambar')}">${TH[n].svg}</svg>`;

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const clock = (x, y, r) => `<circle class="paper" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x} ${y}v${-r * 0.6}M${x} ${y}l${r * 0.4} ${r * 0.28}"/>`;
  const board = (x, y, w, h) => `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="bsk-thin" d="M${x + 12} ${y + 18}h${w * 0.4}M${x + 12} ${y + 32}h${w * 0.62}M${x + 12} ${y + 46}h${w * 0.3}"/><rect class="bsk-kayu" x="${x + w * 0.25}" y="${y + h}" width="${w * 0.5}" height="5" rx="2"/>`;
  /** A desk seen from the front, with a panel that hides the legs of whoever sits behind it. */
  const deskFront = (x, y, w) => `<rect class="bsk-kayu" x="${x}" y="${y}" width="${w}" height="${FLOOR - y}" rx="2"/><path class="ink" d="M${x} ${y + 9}h${w}" opacity=".5"/>`;
  const books = (x0, x1, base) => {
    const cls = ['dye', 'bsk-kin', 'bsk-shu', 'fill', 'paper', 'dye', 'bsk-hijau'];
    let s = '', x = x0, i = 0;
    while (x + 8 <= x1) { const w = 7 + (i % 3) * 2, h = 20 + ((i * 7) % 3) * 4; s += `<rect class="${cls[i % cls.length]}" x="${x}" y="${base - h}" width="${w}" height="${h}" rx="1"/>`; x += w + 1.5; i++; }
    return s;
  };
  const shelf = (x, y, w, h) => {
    const n = 3, step = (h - 6) / n;
    let s = `<rect class="bsk-kayu" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><rect class="soft" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}"/>`;
    for (let i = 1; i <= n; i++) { const b = y + 3 + step * i; s += books(x + 8, x + w - 8, b - 2) + (i < n ? `<rect class="bsk-kayu" x="${x + 6}" y="${b - 2}" width="${w - 12}" height="5"/>` : ''); }
    return s;
  };
  const tufts = (xs, y) => xs.map((x) => `<path class="bsk-hijau" d="M${x - 8} ${y}l2-10 3 6 3-11 3 9 3-6 2 12z"/>`).join('');
  const ball = (x, y, r) => `<circle class="paper" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x - r} ${y}q${r} ${r * 0.6} ${r * 2} 0M${x - r * 0.3} ${y - r * 0.95}q${-r * 0.5} ${r} 0 ${r * 1.9}"/>`;
  const openBook = '<path class="paper" d="M-16 -44l15 3v17l-15 -3zM16 -44l-15 3v17l15 -3z"/>';

  const KELAS = board(22, 18, 136, 70) + clock(306, 32, 15) + GR
    + cikgu(178, FLOOR, 1.15, { armUp: true })
    + murid(246, FLOOR, 0.9, { hair: 'long' }) + murid(304, FLOOR, 0.9)
    + deskFront(218, 120, 112) + put(TH.buku.svg, 227, 120, 0.42) + put(TH.kertas.svg, 275, 120, 0.42);
  const PERPUS = shelf(12, 34, 98, 116) + shelf(230, 34, 98, 116) + GR
    + who(171, FLOOR, 0.92, { hair: 'long' }, openBook)
    + '<rect class="bsk-kayu" x="128" y="118" width="86" height="8" rx="2"/><path class="bsk-kayu" d="M134 126h7v24h-7zM201 126h7v24h-7z"/>';
  const PADANG = '<rect class="bsk-rumput" x="0" y="104" width="340" height="68"/><circle class="kin" cx="42" cy="34" r="16"/>'
    + '<path class="bsk-thin" d="M268 104v46M282 104v46M296 104v46M310 104v46M254 116h70M254 130h70"/><path class="bsk-gol" d="M254 150V100h70v50"/>'
    + tufts([30, 74, 236, 330], 168) + P(120, FLOOR, 0.92, { run: true }) + P(192, FLOOR, 0.92, { run: true, hair: 'long' }) + ball(228, 142, 8);
  const heads = (y, xs) => xs.map((x) => `<path class="fill" d="M${x - 15} ${y + 26}q0-15 15-15t15 15z"/><circle class="dye" cx="${x}" cy="${y}" r="10"/>`).join('');
  const DEWAN = '<rect class="dye" x="56" y="6" width="228" height="10" rx="2"/><path class="dye" d="M56 14h30q-7 36 0 72h-30zM284 14h-30q7 36 0 72h30z"/>'
    + '<rect class="bsk-kayu" x="64" y="86" width="212" height="16" rx="2"/>'
    + guruBesar(150, 86, 0.82, { armUp2: true }) + '<path class="bsk-kayu" d="M180 86l4-28h26l4 28z"/><path class="ink" d="M192 58l-6-10"/><circle class="dot" cx="185" cy="46" r="3"/>'
    + heads(128, [34, 78, 122, 166, 210, 254, 298]) + heads(152, [56, 100, 144, 188, 232, 276, 320]);
  const sink = (x) => `<path class="paper" d="M${x - 46} 116h92q-6 18-46 18t-46-18z"/><rect class="fill" x="${x - 8}" y="133" width="16" height="17"/><path class="ink" d="M${x + 8} 116v-10h12v5"/>`;
  const TANDAS = '<rect class="bsk-air" x="118" y="14" width="80" height="46" rx="6"/><rect class="bsk-air" x="14" y="14" width="80" height="46" rx="6"/>' + GR
    + P(158, FLOOR, 0.95, { hair: 'long' }) + sink(158) + sink(54)
    + '<circle class="paper" cx="151" cy="121" r="5"/><circle class="paper" cx="165" cy="121" r="5"/><path class="bsk-thin" d="M176 113v6"/>'
    + '<rect class="bsk-kin" x="222" y="98" width="12" height="18" rx="3"/><path class="ink" d="M228 98v-6h6"/><path class="bsk-kayu" d="M212 116h32v5h-32z"/>'
    + '<circle class="bsk-thin" cx="246" cy="90" r="4"/><circle class="bsk-thin" cx="256" cy="78" r="3"/>';
  const screen = (x, y) => `<rect class="paper" x="${x}" y="${y}" width="52" height="36" rx="3"/><rect class="bsk-skrin" x="${x + 4}" y="${y + 4}" width="44" height="28" rx="2"/><path class="ink" d="M${x + 26} ${y + 36}v6M${x + 16} ${y + 42}h20"/>`;
  const KOMPUTER = GR + screen(46, 70) + screen(210, 70)
    + murid(130, FLOOR, 0.95) + murid(294, FLOOR, 0.95, { hair: 'long' })
    + deskFront(26, 112, 138) + deskFront(190, 112, 138)
    + '<rect class="paper" x="56" y="106" width="34" height="6" rx="2"/><rect class="paper" x="220" y="106" width="34" height="6" rx="2"/>';
  const PENGAWAS = GR + '<rect class="fill" x="10" y="94" width="64" height="56"/><path class="dye" d="M4 94h76l-8-18h-60z"/>'
    + murid(110, FLOOR, 0.82, { hair: 'long' }) + murid(150, FLOOR, 0.82) + murid(190, FLOOR, 0.82, { hair: 'long' })
    + pengawas(262, FLOOR, 0.98, { armUp: true });
  const MEJA = '<line class="ground" x1="40" y1="160" x2="300" y2="160"/><rect class="bsk-kayu" x="56" y="104" width="228" height="10" rx="2"/><path class="bsk-kayu" d="M64 114h9v46h-9zM267 114h9v46h-9z"/>'
    + put(TH.buku.svg, 108, 104, 1.25) + put(TH.kertas.svg, 170, 104, 1.25) + put(TH.pensel.svg, 232, 104, 1.25);
  /* Siti's day in three panels: pagi (the classroom), waktu rehat (the canteen), tengah hari (home time). */
  const panel = (i, inner, label) => { const x = 6 + i * 111; return `<rect class="bsk-panel" x="${x}" y="6" width="106" height="138" rx="8"/><g transform="translate(${x} 6)">${inner}</g><text class="bsk-t" x="${x + 53}" y="164">${label}</text>`; };
  const HARI = panel(0, board(8, 14, 54, 34) + '<rect class="bsk-air" x="70" y="14" width="28" height="30" rx="3"/><path class="kin" d="M74 44a10 10 0 0 1 20 0z"/>'
      + '<line class="ground" x1="6" y1="128" x2="100" y2="128"/>' + murid(54, 128, 0.66, { hair: 'long' }) + '<rect class="bsk-kayu" x="24" y="104" width="60" height="24" rx="2"/><rect class="dye" x="32" y="98" width="9" height="6" rx="1"/>', 'pagi')
    + panel(1, '<path class="dye" d="M6 30h94l-8-16h-78z"/><line class="ground" x1="6" y1="128" x2="100" y2="128"/>' + murid(50, 128, 0.66, { hair: 'long' })
      + '<rect class="bsk-kayu" x="16" y="100" width="76" height="7" rx="2"/><path class="bsk-kayu" d="M22 107h6v21h-6zM80 107h6v21h-6z"/><path class="paper" d="M60 100h22q-2 9-11 9t-11-9z" transform="translate(0 -9)"/>', 'waktu rehat')
    + panel(2, '<circle class="kin" cx="53" cy="18" r="10"/><rect class="fill" x="8" y="52" width="12" height="76"/><rect class="fill" x="86" y="52" width="12" height="76"/><rect class="dye" x="4" y="42" width="98" height="12" rx="2"/>'
      + '<line class="ground" x1="6" y1="128" x2="100" y2="128"/>' + murid(48, 128, 0.66, { hair: 'long' }) + put(TH.beg.svg, 64, 128, 0.26), 'tengah hari');

  S.scene('bsk-kelas', KELAS);
  S.scene('bsk-perpus', PERPUS);
  S.scene('bsk-padang', PADANG);
  S.scene('bsk-dewan', DEWAN);
  S.scene('bsk-tandas', TANDAS);
  S.scene('bsk-komputer', KOMPUTER);
  S.scene('bsk-pengawas', PENGAWAS);
  S.scene('bsk-meja', MEJA);
  S.scene('bsk-hari', HARI);

  /* ---------- bsk-kelas: follow the teacher's instruction in a classroom ----------
     cfg: explore n (tap n different things to see their names; marked once n are seen),
          task { say, take, to } (one instruction: take a thing, or take it and put it at
            'meja', 'beg' or 'rak'; marked on Check),
          tasks [ ... ] with free (Play: each instruction is answered at once),
          at { thing: 'beg' | 'rak' } (where things start; the rest are on the desk), alt.
     Tap a thing to take it (it lifts, with a ring). Tap a place to put the thing there.
     The line under the picture says in Malay what each tap did. */
  const VB_W = 300, VB_H = 236;
  const DESK = ['buku', 'kertas', 'pensel', 'pemadam', 'pembaris'];
  const SLOT_W = 48.8, DESK_X = 4, DESK_TOP = 140;
  const slotX = (i) => DESK_X + SLOT_W * (i + 0.5);
  const T = {
    buku: { pj: 'sebuah', en: 'a book' },
    kertas: { pj: 'sehelai', en: 'a sheet of paper' },
    pensel: { pj: 'sebatang', en: 'a pencil' },
    pemadam: { pj: '', en: 'an eraser' },
    pembaris: { pj: 'sebatang', en: 'a ruler' },
  };
  const nm = (t) => (T[t].pj ? `${T[t].pj} ${t}` : t);
  const SPOTS = {
    papan: { r: [6, 6, 152, 74], ms: 'papan putih', en: 'the whiteboard' },
    jam: { r: [180, 8, 52, 54], ms: 'sebuah jam', en: 'a clock' },
    rak: { r: [248, 50, 52, 178], ms: 'rak buku', en: 'the bookshelf' },
    beg: { r: [10, 154, 78, 74], ms: 'sebuah beg', en: 'a bag' },
    kerusi: { r: [92, 154, 60, 74], ms: 'sebuah kerusi', en: 'a chair' },
    tong: { r: [162, 154, 64, 74], ms: 'tong sampah', en: 'the rubbish bin' },
  };
  DESK.forEach((t, i) => { SPOTS['s' + i] = { r: [DESK_X + SLOT_W * i, 84, SLOT_W, 66], slot: t }; });
  const PLACE = {
    meja: { put: (t) => [`Kamu meletakkan ${nm(t)} di atas meja.`, `You put ${T[t].en} on the desk.`], from: ['dari atas meja', 'from the desk'] },
    beg: { put: (t) => [`Kamu memasukkan ${nm(t)} ke dalam beg.`, `You put ${T[t].en} into the bag.`], from: ['dari dalam beg', 'out of the bag'] },
    rak: { put: (t) => [`Kamu meletakkan ${nm(t)} di atas rak buku.`, `You put ${T[t].en} on the bookshelf.`], from: ['dari atas rak buku', 'from the bookshelf'] },
  };
  const took = (t, at) => [`Kamu mengambil ${nm(t)} ${PLACE[at].from[0]}.`, `You took ${T[t].en} ${PLACE[at].from[1]}.`];
  const RULE = {
    sebuah: ['Sebuah untuk benda seperti buku, meja dan beg.', 'Sebuah is for things like books, desks and bags.'],
    sebatang: ['Sebatang untuk benda yang panjang.', 'Sebatang is for long things.'],
    sehelai: ['Sehelai untuk benda yang nipis.', 'Sehelai is for thin things.'],
  };
  const ROOM_BACK = board(10, 8, 150, 64) + clock(206, 35, 16)
    + shelf(251, 96, 45, 130)
    + `<rect class="bsk-kayu" x="${DESK_X}" y="${DESK_TOP}" width="${SLOT_W * 5}" height="9" rx="2"/><path class="bsk-kayu" d="M10 149h8v77h-8zM234 149h8v77h-8z"/>`
    + '<rect class="bsk-kayu" x="101" y="156" width="38" height="22" rx="3"/><path class="ink" d="M105 178v8M135 178v8"/><rect class="bsk-kayu" x="97" y="186" width="46" height="7" rx="2"/><path class="ink" d="M101 193v33M139 193v33"/>'
    + '<path class="fill" d="M176 226l-4-40h44l-4 40z"/><rect class="fill" x="168" y="180" width="52" height="7" rx="3"/><path class="bsk-thin" d="M186 194l1 26M194 194v26M202 194l-1 26"/>'
    + '<line class="ground" x1="4" y1="226" x2="296" y2="226"/>'
    + '<path class="ink" d="M40 176q0-14 11-14t11 14"/>';
  const BAG_FRONT = '<rect class="dye" x="24" y="174" width="54" height="52" rx="10"/><rect class="fill" x="35" y="196" width="32" height="17" rx="4"/>';
  const BAG = { buku: [192, 0.72], kertas: [194, 0.72], pensel: [196, 0.95], pembaris: [196, 0.95], pemadam: [181, 0.9] };
  const ring = (cx, cy, rx, ry, cls) => `<ellipse class="bsk-ring ${cls || ''}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx}" ry="${ry}"/>`;

  S.widget('bsk-kelas', (host, cfg, ctx) => {
    const free = !!((cfg.free || ctx.free) && cfg.tasks);
    const explore = !free && cfg.explore ? +cfg.explore : 0;
    const tasks = free ? cfg.tasks : (cfg.task ? [cfg.task] : []);
    let ti = 0, where, held, order, moved, lastPut, marks, said, done, locked = false;
    const seen = new Set();
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    function reset() {
      where = {}; order = { beg: [], rak: [] };
      DESK.forEach((t) => { where[t] = (cfg.at && cfg.at[t]) || 'meja'; if (order[where[t]]) order[where[t]].push(t); });
      held = null; moved = false; lastPut = null; marks = null; said = null; done = false;
    }
    reset();
    const task = () => tasks[ti];
    const w = el('div', 'bsk-kelas');
    w.innerHTML = (tasks.length ? '<div class="bsk-arahan"><small>Arahan cikgu</small><b></b></div>' : '')
      + `<div class="bsk-stage"><svg class="pic-svg" viewBox="0 0 ${VB_W} ${VB_H}" role="img" aria-label="${esc(cfg.alt || 'Bilik darjah dengan papan putih, jam, rak buku, meja, kerusi, beg dan tong sampah.')}">${ROOM_BACK}<g class="bsk-inbag"></g>${BAG_FRONT}<g class="bsk-on"></g></svg></div>`
      + '<div class="bsk-line" aria-live="polite"></div>'
      + (free ? '<div class="bsk-acts" hidden><button type="button" class="btn bsk-next"></button></div>' : '');
    host.appendChild(w);
    const stage = w.querySelector('.bsk-stage'), on = w.querySelector('.bsk-on'), inbag = w.querySelector('.bsk-inbag');
    const lineEl = w.querySelector('.bsk-line'), say = w.querySelector('.bsk-arahan b');
    const acts = w.querySelector('.bsk-acts'), nextBtn = w.querySelector('.bsk-next');
    const hits = Object.keys(SPOTS).map((id) => {
      const [x, y, ww, hh] = SPOTS[id].r;
      const b = el('button', 'bsk-hit'); b.type = 'button'; b.dataset.s = id;
      b.style.cssText = `left:${(x / VB_W * 100).toFixed(2)}%;top:${(y / VB_H * 100).toFixed(2)}%;width:${(ww / VB_W * 100).toFixed(2)}%;height:${(hh / VB_H * 100).toFixed(2)}%`;
      stage.appendChild(b); return b;
    });
    /** The name of whatever a spot shows now: [ms, en, key]. */
    const nameOf = (id) => {
      const sp = SPOTS[id];
      if (sp.slot) return where[sp.slot] === 'meja' ? [`Ini ${nm(sp.slot)}.`, `This is ${T[sp.slot].en}.`, sp.slot] : ['Ini sebuah meja.', 'This is a desk.', 'meja'];
      return [`Ini ${sp.ms}.`, `This is ${sp.en}.`, id];
    };
    function paint() {
      let top = '', bag = '';
      DESK.forEach((t, i) => {
        if (where[t] !== 'meja') return;
        const o = TH[t], s = t === 'pemadam' ? 1.15 : 1, lift = held === t ? 7 : 0, x = slotX(i);
        top += put(o.svg, x.toFixed(1), DESK_TOP - lift, s);
        const m = marks && marks[t];
        if (held === t || m) top += ring(x, DESK_TOP - lift - (o.h * s) / 2, 20, (o.h * s) / 2 + 7, m);
      });
      order.rak.forEach((t, j) => {
        const o = TH[t], n = order.rak.length, x = 254 + 38 * (j + 0.5) / n, lift = held === t ? 6 : 0, s = 0.62;
        top += put(o.svg, x.toFixed(1), 96 - lift, s);
        const m = marks && marks[t];
        if (held === t || m) top += ring(x, 96 - lift - (o.h * s) / 2, 15, (o.h * s) / 2 + 6, m);
      });
      order.beg.forEach((t, j) => {
        const n = order.beg.length, x = 51 + (j - (n - 1) / 2) * 15, [y, s] = BAG[t], lift = held === t ? 16 : 0;
        const svg = t === 'pensel' || t === 'pembaris' ? `<g transform="translate(0 -22) rotate(-90) translate(0 22)">${TH[t].svg}</g>` : TH[t].svg;
        bag += put(svg, x.toFixed(1), y - lift, s);
        const m = marks && marks[t];
        if (held === t || m) top += ring(x, 166 - lift, 16, 20, m);
      });
      inbag.innerHTML = bag; on.innerHTML = top;
      hits.forEach((b) => {
        b.disabled = locked;
        const nmx = nameOf(b.dataset.s); b.setAttribute('aria-label', nmx[0].replace(/^Ini /, '').replace(/\.$/, ''));
      });
      if (say && task()) say.textContent = `“${task().say}”`;
      let line = said;
      if (!line) {
        if (explore) line = ['Tekan benda dalam gambar untuk melihat namanya.', 'Tap a thing in the picture to see its name.'];
        else if (held) line = [`Kamu memegang ${nm(held)}. Tekan tempat untuk meletakkannya.`, `You are holding ${T[held].en}. Tap a place to put it.`];
        else line = ['Baca arahan cikgu, kemudian tekan.', 'Read the teacher’s instruction, then tap.'];
      }
      lineEl.innerHTML = g(line[0], line[1]);
      if (acts) {
        acts.hidden = !done;
        if (nextBtn) nextBtn.textContent = ti >= tasks.length - 1 ? 'Mula semula' : 'Arahan seterusnya';
      }
    }
    const speakLine = (ms) => { if (S.pref('readAloud', false)) S.speak(ms); };
    function putAt(t, at) {
      ['beg', 'rak'].forEach((p) => { const i = order[p].indexOf(t); if (i !== -1) order[p].splice(i, 1); });
      where[t] = at; if (order[at]) order[at].push(t);
      held = null; moved = true; lastPut = { t, at };
    }
    w.addEventListener('click', (ev) => {
      if (ev.target.closest('.bsk-next')) {
        if (ti >= tasks.length - 1) { reset(); ti = 0; } else { ti++; if (held && task().take !== held) held = null; marks = null; said = null; done = false; }
        S.sfx('tap'); paint(); return;
      }
      const h = ev.target.closest('.bsk-hit');
      if (!h || locked) return;
      const id = h.dataset.s, sp = SPOTS[id];
      marks = null;
      if (explore) {
        const [ms, en, key] = nameOf(id);
        seen.add(key); h.classList.add('seen');
        const n = Math.min(seen.size, explore);
        said = n >= explore && seen.size === explore ? [`${ms} Kamu sudah melihat ${explore} benda.`, `${en} You have seen ${explore} things.`] : [`${ms} ${n} daripada ${explore}.`, `${en} ${n} of ${explore}.`];
        S.sfx('tap'); speakLine(ms); paint(); changed(); return;
      }
      let line, act = null;
      if (sp.slot) {
        const t = sp.slot;
        if (where[t] === 'meja') {
          if (held === t) { putAt(t, 'meja'); line = PLACE.meja.put(t); act = 'put'; }
          else { held = t; line = took(t, 'meja'); act = 'take'; }
        } else if (held) { const x = held; putAt(x, 'meja'); line = PLACE.meja.put(x); act = 'put'; }
        else line = ['Ini sebuah meja.', 'This is a desk.'];
      } else if (id === 'beg' || id === 'rak') {
        if (held) { const x = held; putAt(x, id); line = PLACE[id].put(x); act = 'put'; }
        else if (order[id].length) { const x = order[id][order[id].length - 1]; held = x; line = took(x, id); act = 'take'; }
        else line = id === 'beg' ? ['Ini sebuah beg. Beg itu kosong.', 'This is a bag. The bag is empty.'] : ['Ini rak buku.', 'This is the bookshelf.'];
      } else {
        line = [`Ini ${sp.ms}.`, `This is ${sp.en}.`];
        if (held) { line[0] += ` Kamu masih memegang ${nm(held)}.`; line[1] += ` You are still holding ${T[held].en}.`; }
      }
      const spoken = line[0];
      if (free && !done && act && task()) {
        const q = task();
        const ok = q.to ? act === 'put' && lastPut.t === q.take && lastPut.at === q.to : act === 'take' && held === q.take;
        if (ok) {
          done = true; marks = { [q.take]: 'ok' };
          line = [`Betul. ${line[0]}`, `Yes. ${line[1]}`];
          if (ti >= tasks.length - 1) { line[0] += ' Kamu sudah mengikut semua arahan.'; line[1] += ' You have followed every instruction.'; }
          S.sfx('ok');
        } else if (q.to && act === 'take' && held === q.take) { line = [`${line[0]} Sekarang tekan tempatnya.`, `${line[1]} Now tap its place.`]; S.sfx('tap'); }
        else { line = [`${line[0]} Baca arahan sekali lagi.`, `${line[1]} Read the instruction again.`]; S.sfx('no'); }
      } else S.sfx('tap');
      said = line; speakLine(spoken); paint(); changed();
    });
    paint();
    const wrongTake = (q, t) => {
      const [ms, en] = took(t, where[t]);
      const pj = T[q.take].pj;
      if (pj && T[t].pj !== pj && q.say.includes(pj)) return g(`${ms} Cikgu menyebut ${pj}. ${RULE[pj][0]}`, `${en} The teacher said ${pj}. ${RULE[pj][1]}`);
      return g(`${ms} Baca nama benda dalam arahan sekali lagi.`, `${en} Read the name of the thing in the instruction again.`);
    };
    return {
      speak: () => (tasks.length && task() ? task().say : 'Papan putih, jam, rak buku, meja, kerusi, beg, tong sampah.'),
      ready: () => (explore ? seen.size >= explore : free || !task() ? true : task().to ? moved : held != null),
      check() {
        if (explore || free || !task()) return { ok: true };
        const q = task();
        if (q.to) {
          if (where[q.take] === q.to) { marks = { [q.take]: 'ok' }; paint(); return { ok: true }; }
          const lp = lastPut || { t: q.take, at: where[q.take] };
          marks = { [lp.t]: 'no' }; said = ['Lihat benda yang bertanda merah.', 'Look at the thing marked in red.']; paint();
          const [ms, en] = PLACE[lp.at].put(lp.t);
          return { ok: false, msg: lp.t !== q.take ? g(`${ms} Baca nama benda dalam arahan sekali lagi.`, `${en} Read the name of the thing in the instruction again.`)
            : g(`${ms} Baca tempat dalam arahan sekali lagi.`, `${en} Read the place in the instruction again.`) };
        }
        if (held === q.take) { marks = { [q.take]: 'ok' }; paint(); return { ok: true }; }
        const t = held;
        marks = { [t]: 'no' }; said = ['Lihat benda yang bertanda merah.', 'Look at the thing marked in red.']; paint();
        return { ok: false, msg: wrongTake(q, t) };
      },
      retry() { if (!explore && !free) { reset(); paint(); changed(); } },
      reveal() {
        if (explore) { Object.keys(SPOTS).forEach((id) => seen.add(nameOf(id)[2])); hits.forEach((b) => b.classList.add('seen')); said = ['Inilah nama benda di dalam bilik darjah.', 'These are the things in the classroom.']; paint(); return; }
        const q = task(); if (!q || free) return;
        reset();
        let line;
        if (q.to) { putAt(q.take, q.to); line = PLACE[q.to].put(q.take); } else { const from = where[q.take]; held = q.take; line = took(q.take, from); }
        marks = { [q.take]: 'ok' }; said = [`Inilah caranya. ${line[0]}`, `Here is how. ${line[1]}`]; paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- words her sentences may use ---------- */
  const PLACES = ['darjah', 'kelas', 'perpustakaan', 'padang', 'dewan', 'pejabat', 'tandas', 'komputer', 'kantin', 'bilik', 'taman', 'gelanggang', 'makmal', 'surau', 'kebun', 'muzik', 'seni'];
  // No meja: the starter (Di atas meja ada) already has it, so it would always count as the thing.
  const THINGS = ['buku', 'pensel', 'kertas', 'pemadam', 'pembaris', 'beg', 'kerusi'];
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');
  const FILL = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.');
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const ACT = g('Ikut arahan cikgu. Tekan benda yang betul.', 'Follow the teacher’s instruction. Tap the right thing.');
  const ACT2 = g('Ikut arahan cikgu. Tekan benda itu, kemudian tekan tempatnya.', 'Follow the teacher’s instruction. Tap the thing, then tap its place.');
  const CHOOSE = g('Pilih yang betul untuk gambar ini.', 'Choose the right words for this picture.');
  const ASKS = g('Noktah untuk ayat yang memberitahu. Ayat ini bertanya.', 'A full stop is for a telling sentence. This one asks.');

  window.Studio.topic({
    id: 'b-sekolah', subject: 'malay', title: 'Di sekolah',
    unit: 'Kosa kata',
    blurb: g('Kenali tempat, orang dan benda di sekolah. Kemudian ceritakan apa yang kamu buat di sekolah, di mana dan bila.', 'Learn the places, people and things at school. Then tell what you do at school, where and when.'),
    badge: { name: 'Murid rajin', glyph: 'blocks' },
    lessons: [
      {
        id: 'tempat', title: 'Tempat di sekolah', mins: 5,
        goal: g('Namakan tempat di sekolah dan katakan apa yang kita buat di situ.', 'Name the places at school and say what we do there.'),
        screens: [
          { type: 'choice', fig: pic('bsk-perpus', 'Siti membaca buku. Ada dua rak yang penuh dengan buku.'),
            text: g('Siti di sekolah. Lihat tempat ini.', 'Siti is at school. Look at this place.'),
            ask: g('Di manakah Siti membaca buku?', 'Where is Siti reading a book?'),
            options: ['di perpustakaan', 'di padang', 'di tandas'], answer: 0,
            wrong: { 1: g('Padang ada rumput, dan tempatnya di luar. Lihat apa yang ada di sebelah Siti.', 'A field has grass, and it is outside. Look at what is beside Siti.'),
              2: g('Di tandas, kita mencuci tangan. Lihat apa yang ada di sebelah Siti.', 'In the toilet, we wash our hands. Look at what is beside Siti.') },
            hint: g('Lihat rak di sebelah Siti. Apakah yang ada di atas rak itu?', 'Look at the shelves beside Siti. What is on them?'),
            why: g('Siti di perpustakaan. Perpustakaan ada banyak buku.', 'Siti is in the library. A library has many books.') },
          { type: 'say', title: 'Tempat di sekolah',
            text: g(`Sekolah ada banyak ${term('tempat')}. Setiap tempat ada nama. Kita membuat perkara yang berbeza di setiap tempat.`, 'A school has many places. Each place has a name. We do different things in each place.'),
            fig: grid([['bilik darjah', 'belajar'], ['perpustakaan', 'membaca buku'], ['padang', 'bermain bola'], ['dewan', 'menyanyi'],
              ['bilik komputer', 'menggunakan komputer'], ['tandas', 'mencuci tangan'], ['pejabat', 'pergi apabila sakit'], ['kantin', 'makan dan minum']], 'bsk-g') },
          { type: 'choice', fig: pic('bsk-padang', 'Dua orang murid bermain bola di atas rumput. Ada sebuah gol.'),
            ask: g('Apakah nama tempat ini dalam bahasa Melayu?', 'What is this place called in Malay?'),
            options: ['padang', 'field', 'dewan'], answer: 0, cols: true,
            wrong: { 1: g('Field ialah perkataan Inggeris. Apakah namanya dalam bahasa Melayu?', 'Field is the English word. What is it called in Malay?'),
              2: g('Dewan ialah bilik yang besar, di dalam bangunan. Tempat ini di luar.', 'A hall is a big room inside a building. This place is outside.') },
            hint: g('Lihat rumput dan bola. Pilih perkataan Melayu.', 'Look at the grass and the ball. Choose the Malay word.'),
            why: g('Ini padang. Kita bermain bola di padang. Field ialah perkataan Inggeris.', 'This is a field. We play ball on the field. Field is the English word.') },
          { type: 'sort', ask: g('Apakah yang kita buat di setiap tempat?', 'What do we do in each place?'), bins: ['perpustakaan', 'padang'],
            items: [['membaca buku', 0], ['bermain bola', 1], ['berlari', 1], ['bercakap perlahan', 0], ['meminjam buku', 0]],
            hint: g('Perpustakaan ialah tempat yang senyap. Padang ialah tempat yang luas di luar.', 'A library is a quiet place. A field is a wide place outside.'),
            why: g('Di perpustakaan, kita membaca dan meminjam buku, dan kita bercakap perlahan. Di padang, kita berlari dan bermain bola.', 'In the library we read and borrow books, and speak softly. On the field we run and play ball.') },
          { type: 'choice', fig: pic('bsk-tandas', 'Seorang murid mencuci tangan di sinki. Ada cermin di dinding.'),
            ask: g('Di manakah murid ini mencuci tangan?', 'Where is this pupil washing her hands?'),
            options: ['di tandas', 'di dewan', 'di perpustakaan'], answer: 0,
            wrong: { 1: g('Dewan ialah bilik yang besar untuk semua murid. Lihat sinki dan cermin dalam gambar.', 'A hall is a big room for all the pupils. Look at the sink and the mirror in the picture.'),
              2: g('Perpustakaan ada banyak buku. Lihat sinki dan cermin dalam gambar.', 'A library has many books. Look at the sink and the mirror in the picture.') },
            hint: g('Lihat sinki dan cermin.', 'Look at the sink and the mirror.'),
            why: g('Murid itu mencuci tangan di tandas.', 'The pupil washes her hands in the toilet.') },
          { type: 'choice', ask: WHICH,
            options: ['Kami membaca buku di perpustakaan.', 'Kami berenang di perpustakaan.', 'Kami membaca buku di library.'], answer: 0,
            wrong: { 1: g('Perpustakaan tidak ada kolam. Kita tidak berenang di situ. Apakah yang kita buat di perpustakaan?', 'A library has no pool. We do not swim there. What do we do in a library?'),
              2: g('Library ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Library is an English word. In a Malay sentence, use the Malay word.') },
            hint: g('Semak dua perkara: kata kerja itu sesuai dengan tempat, dan semua perkataan ialah bahasa Melayu.', 'Check two things: the doing word fits the place, and every word is Malay.'),
            why: g('Kami membaca buku di perpustakaan. Kata kerja membaca sesuai dengan perpustakaan.', 'The doing word membaca (read) fits the library.') },
          { type: 'fill', fig: pic('bsk-komputer', 'Dua orang murid duduk di meja. Ada komputer di atas setiap meja.'),
            template: 'Kami menggunakan komputer di {0}.', bank: ['bilik komputer', 'padang', 'tandas'], answers: ['bilik komputer'],
            ask: FILL,
            wrong: { padang: g('Padang di luar, dan tidak ada komputer di situ. Lihat gambar.', 'The field is outside, and there are no computers there. Look at the picture.'),
              tandas: g('Di tandas, kita mencuci tangan. Lihat gambar.', 'In the toilet, we wash our hands. Look at the picture.') },
            hint: g('Apakah yang ada di atas meja dalam gambar?', 'What is on the desks in the picture?'),
            why: g('Kami menggunakan komputer di bilik komputer.', 'We use computers in the computer room.') },
          { type: 'write', ask: g('Apakah tempat kegemaran kamu di sekolah? Habiskan ayat ini.', 'What is your favourite place at school? Finish this sentence.'),
            starter: 'Tempat kegemaran saya di sekolah ialah', min: 1, need: [PLACES],
            needMsg: g('Tulis nama satu tempat di sekolah dalam bahasa Melayu, contohnya dewan.', 'Write the name of a place at school in Malay, for example dewan.'),
            endMsg: END, example: 'Tempat kegemaran saya di sekolah ialah perpustakaan.',
            hint: g('Fikirkan tempat yang kamu suka di sekolah. Tulis namanya dalam bahasa Melayu.', 'Think of a place you like at school. Write its name in Malay.'),
            why: g('Nama tempat ditulis dalam bahasa Melayu, dan ayat berakhir dengan noktah.', 'The place is named in Malay, and the sentence ends with a full stop.') },
        ],
        takeaways: [
          g('Tempat di sekolah: bilik darjah, perpustakaan, padang, dewan, bilik komputer, tandas, pejabat dan kantin.', 'Places at school: classroom, library, field, hall, computer room, toilet, office and canteen.'),
          g('Kita membaca buku di perpustakaan, dan kita bermain bola di padang.', 'We read books in the library, and we play ball on the field.'),
          g('Dalam ayat Melayu, kita menggunakan perkataan Melayu: perpustakaan, bukan library.', 'In a Malay sentence we use the Malay word: perpustakaan, not library.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan dua tempat di sekolah dan apa yang kamu buat di situ.', 'In your own words: name two places at school and what you do there.'),
          ref: g('Saya membaca buku di perpustakaan. Saya bermain bola di padang.', 'I read books in the library. I play ball on the field.') },
      },
      {
        id: 'orang', title: 'Orang di sekolah', mins: 5,
        goal: g('Namakan orang di sekolah, dan tanya tentang mereka dengan Siapakah.', 'Name the people at school, and ask about them with Siapakah.'),
        screens: [
          { type: 'choice', fig: pic('bsk-kelas', 'Cikgu menulis di papan putih. Dua orang murid duduk di meja.'),
            text: g('Lihat bilik darjah ini.', 'Look at this classroom.'),
            ask: g('Siapakah yang menulis di papan putih?', 'Who is writing on the whiteboard?'),
            options: ['cikgu', 'murid', 'teacher'], answer: 0, cols: true,
            wrong: { 1: g('Murid duduk di meja. Siapakah yang berdiri di depan papan putih?', 'The pupils sit at their desks. Who is standing in front of the whiteboard?'),
              2: g('Teacher ialah perkataan Inggeris. Apakah perkataannya dalam bahasa Melayu?', 'Teacher is the English word. What is the word in Malay?') },
            hint: g('Lihat orang yang berdiri di depan papan putih.', 'Look at the person standing in front of the whiteboard.'),
            why: g('Cikgu menulis di papan putih. Cikgu mengajar murid.', 'The teacher writes on the whiteboard. The teacher teaches the pupils.') },
          { type: 'say', title: 'Orang di sekolah',
            text: g(`${term('Guru')} mengajar murid, dan kita memanggilnya cikgu. ${term('Guru besar')} ialah ketua di sekolah. ${term('Pengawas')} ialah murid yang membantu cikgu.`,
              'A teacher teaches pupils, and we call the teacher Cikgu. The principal is the head of the school. A prefect is a pupil who helps the teachers.'),
            fig: row(['cikgu', 'gurubesar', 'murid', 'pengawas'], 'Seorang guru, seorang guru besar, seorang murid dan seorang pengawas', ['guru', 'guru besar', 'murid', 'pengawas'], true) },
          { type: 'choice', fig: pic('bsk-dewan', 'Semua murid duduk di dewan. Seorang lelaki bercakap di atas pentas.'),
            ask: g('Siapakah yang bercakap kepada semua murid di dewan?', 'Who is speaking to all the pupils in the hall?'),
            options: ['guru besar', 'pengawas', 'murid'], answer: 0,
            wrong: { 1: g('Pengawas ialah murid. Lihat orang di atas pentas. Adakah dia murid?', 'A prefect is a pupil. Look at the person on the stage. Is he a pupil?'),
              2: g('Murid duduk dan mendengar. Siapakah yang berdiri di atas pentas?', 'The pupils sit and listen. Who is standing on the stage?') },
            hint: g('Lihat orang di atas pentas. Adakah dia murid, atau orang dewasa?', 'Look at the person on the stage. Is he a pupil, or a grown up?'),
            why: g('Guru besar bercakap kepada semua murid di dewan. Guru besar ialah ketua di sekolah.', 'The principal speaks to all the pupils in the hall. The principal is the head of the school.') },
          { type: 'choice', ask: g('Tekan gambar pengawas.', 'Tap the picture of the prefect.'),
            options: [opt('pengawas', 'Gambar seorang budak lelaki'), opt('murid', 'Gambar seorang budak perempuan'), opt('cikgu', 'Gambar seorang guru')], answer: 0,
            wrong: { 1: g('Ini seorang murid. Dia tidak memakai lencana pengawas.', 'This is a pupil. She is not wearing a prefect’s badge.'),
              2: g('Ini seorang guru. Pengawas ialah murid, bukan orang dewasa.', 'This is a teacher. A prefect is a pupil, not a grown up.') },
            hint: g('Pengawas ialah murid yang memakai lencana.', 'A prefect is a pupil who wears a badge.'),
            why: g('Pengawas ialah murid. Dia memakai lencana.', 'A prefect is a pupil. He wears a badge.') },
          { type: 'sort', ask: g('Orang atau tempat?', 'A person or a place?'), bins: ['orang', 'tempat'],
            items: [['guru', 0], ['dewan', 1], ['murid', 0], ['pejabat', 1], ['pengawas', 0], ['perpustakaan', 1]],
            hint: g('Orang boleh bercakap dan berjalan. Kita boleh pergi ke tempat, seperti kantin.', 'A person can talk and walk. We can go to a place, like the canteen.'),
            why: g('Guru, murid dan pengawas ialah orang. Dewan, pejabat dan perpustakaan ialah tempat.', 'Teachers, pupils and prefects are people. Halls, offices and libraries are places.') },
          { type: 'say', title: 'Siapakah?',
            text: g('Siapakah bertanya tentang orang. Jawapannya ialah orang.', 'Siapakah asks about a person. The answer is a person.'),
            fig: qa([[`${k('Siapakah')} yang mengajar di bilik darjah?`, 'Cikgu mengajar di bilik darjah.'], [`${k('Siapakah')} yang bercakap di dewan?`, 'Guru besar bercakap di dewan.']]) },
          { type: 'choice', fig: pic('bsk-padang', 'Dua orang murid bermain bola di padang.'),
            ask: g('“Siapakah yang bermain bola di padang?” Jawapan manakah yang betul?', '“Who is playing ball on the field?” Which answer is right?'),
            options: ['Dua orang murid bermain bola.', 'Bola itu bulat dan putih.', 'Padang itu luas dan hijau.'], answer: 0,
            wrong: { 1: g('Ayat ini tentang bola. Bola ialah benda. Siapakah bertanya tentang orang.', 'This sentence is about the ball. A ball is a thing. Siapakah asks about a person.'),
              2: g('Ayat ini tentang padang. Padang ialah tempat. Siapakah bertanya tentang orang.', 'This sentence is about the field. A field is a place. Siapakah asks about a person.') },
            hint: g('Siapakah bertanya tentang orang. Cari jawapan yang ada orang.', 'Siapakah asks about a person. Find the answer that has people in it.'),
            why: g('Dua orang murid bermain bola. Jawapan untuk siapakah ialah orang.', 'Two pupils are playing ball. The answer to siapakah is a person.') },
          { type: 'widget', fig: pic('bsk-pengawas', 'Seorang pengawas membantu tiga orang murid beratur di kantin.'),
            ask: g('Kamu mahu tahu siapa yang membantu murid beratur. Susun soalan kamu.', 'You want to know who helps the pupils queue. Put your question in order.'),
            widget: { type: 'build', words: ['Siapakah', 'yang', 'membantu', 'murid', 'beratur', '?'], extra: ['Di manakah', '.'],
              hint: g('Mulakan dengan kata tanya untuk orang.', 'Start with the question word for a person.'),
              wrong: { 'Di manakah': g('Di manakah bertanya tentang tempat. Kamu mahu tahu tentang orang.', 'Di manakah asks about a place. You want to know about a person.'), '.': ASKS } },
            why: g('Siapakah yang membantu murid beratur? Siapakah bertanya tentang orang, dan soalan berakhir dengan tanda soal.', 'Siapakah asks about a person, and a question ends with a question mark.') },
          { type: 'write', fig: pic('bsk-pengawas', 'Seorang pengawas membantu tiga orang murid beratur di kantin.'),
            ask: g('Ali bertanya, “Siapakah yang membantu murid beratur?” Lihat gambar. Tulis jawapannya.', 'Ali asks, “Who helps the pupils queue?” Look at the picture. Write the answer.'),
            min: 3, need: ['pengawas'],
            needMsg: g('Jawapan untuk siapakah ialah orang. Lihat murid yang memakai lencana. Siapakah dia?', 'The answer to siapakah is a person. Look at the pupil who wears a badge. Who is that?'),
            endMsg: END, example: 'Pengawas membantu murid beratur.',
            hint: g('Jawab dengan satu ayat: siapa, kemudian membantu murid beratur.', 'Answer with one sentence: who, then helps the pupils queue.'),
            why: g('Pengawas membantu murid beratur. Jawapan untuk siapakah ialah orang.', 'A prefect helps the pupils queue. The answer to siapakah is a person.') },
        ],
        takeaways: [
          g('Guru mengajar murid. Kita memanggil guru kita cikgu.', 'A teacher teaches pupils. We call our teacher Cikgu.'),
          g('Guru besar ialah ketua di sekolah. Pengawas ialah murid yang membantu cikgu.', 'The principal is the head of the school. A prefect is a pupil who helps the teachers.'),
          g('Siapakah bertanya tentang orang. Jawapannya ialah orang.', 'Siapakah asks about a person. The answer is a person.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: siapakah guru besar, dan siapakah pengawas?', 'In your own words: who is the principal, and who is a prefect?'),
          ref: g('Guru besar ialah ketua di sekolah. Pengawas ialah murid yang membantu cikgu.', 'The principal is the head of the school. A prefect is a pupil who helps the teachers.') },
      },
      {
        id: 'kelas', title: 'Di dalam bilik darjah', mins: 5,
        goal: g('Namakan benda di dalam bilik darjah, dengan penjodoh bilangan yang betul.', 'Name the things in the classroom, with the right counting word.'),
        screens: [
          { type: 'widget', ask: g('Ini bilik darjah Siti. Tekan lima benda dan baca namanya.', 'This is Siti’s classroom. Tap five things and read their names.'),
            widget: { type: 'bsk-kelas', explore: 5 },
            hint: g('Tekan benda yang belum kamu tekan.', 'Tap things you have not tapped yet.'),
            why: g('Di dalam bilik darjah ada papan putih, jam, meja, kerusi, beg, buku dan pensel.', 'In the classroom there are a whiteboard, a clock, desks, chairs, bags, books and pencils.') },
          { type: 'say', title: 'Benda di dalam bilik darjah',
            text: g('Ingat penjodoh bilangan. Kita menyebut sebuah buku, sebatang pensel dan sehelai kertas.', 'Remember the counting words. We say sebuah buku, sebatang pensel and sehelai kertas.'),
            fig: grid([['sebuah', 'buku, meja, kerusi, beg'], ['sebatang', 'pensel, pembaris'], ['sehelai', 'kertas'], ['seorang', 'guru, murid, pengawas']]) },
          { type: 'choice', fig: row(['buku'], 'Gambar sebuah buku'),
            ask: CHOOSE, options: ['sebuah buku', 'sebatang buku', 'sehelai buku'], answer: 0,
            wrong: { 1: g('Sebatang untuk benda yang panjang, seperti pensel. Buku tidak panjang seperti pensel.', 'Sebatang is for long things, like a pencil. A book is not long like a pencil.'),
              2: g('Sehelai untuk benda yang nipis, seperti kertas. Buku ada banyak helai kertas.', 'Sehelai is for thin things, like paper. A book has many sheets of paper.') },
            hint: g('Buku menggunakan penjodoh bilangan yang sama seperti meja.', 'A book takes the same counting word as a desk.'),
            why: g('Sebuah buku. Buku, meja dan beg menggunakan sebuah.', 'Books, desks and bags take sebuah.') },
          { type: 'sort', ask: g('Sebuah atau sebatang?', 'Sebuah or sebatang?'), bins: ['sebuah', 'sebatang'],
            items: [['buku', 0], ['pensel', 1], ['meja', 0], ['pembaris', 1], ['beg', 0], ['kerusi', 0]],
            hint: g('Sebatang untuk benda yang panjang.', 'Sebatang is for long things.'),
            why: g('Sebuah buku, sebuah meja, sebuah beg dan sebuah kerusi. Pensel dan pembaris panjang, jadi kita menyebut sebatang.', 'Pencils and rulers are long, so they take sebatang.') },
          { type: 'widget', ask: ACT,
            widget: { type: 'bsk-kelas', task: { say: 'Ambil sehelai kertas.', take: 'kertas' } },
            hint: g('Sehelai untuk benda yang nipis.', 'Sehelai is for thin things.'),
            why: g('Cikgu berkata, “Ambil sehelai kertas.” Kertas nipis, jadi kita menyebut sehelai.', 'Paper is thin, so we say sehelai.') },
          { type: 'widget', ask: ACT,
            widget: { type: 'bsk-kelas', at: { pensel: 'beg' }, task: { say: 'Ambil sebatang pensel dari dalam beg.', take: 'pensel' } },
            hint: g('Baca arahan sekali lagi. Di manakah benda itu?', 'Read the instruction again. Where is the thing?'),
            why: g('Pensel itu di dalam beg. Kamu mengambil sebatang pensel dari dalam beg.', 'The pencil was in the bag. You took a pencil out of the bag.') },
          { type: 'fill', fig: row(['buku', 'pensel'], 'Sebuah buku dan sebatang pensel'),
            template: 'Siti ada {0} buku dan {1} pensel.', bank: ['sebuah', 'sebatang', 'sehelai'], answers: ['sebuah', 'sebatang'],
            ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            wrong: { sebatang: g('Sebatang untuk benda yang panjang. Adakah buku panjang seperti pensel?', 'Sebatang is for long things. Is a book long like a pencil?'),
              sebuah: g('Sebuah untuk benda seperti buku dan meja. Lihat bentuk pensel.', 'Sebuah is for things like books and desks. Look at the shape of a pencil.'),
              sehelai: g('Sehelai untuk benda yang nipis, seperti kertas.', 'Sehelai is for thin things, like paper.') },
            hint: g('Fikirkan bentuk setiap benda.', 'Think about the shape of each thing.'),
            why: g('Siti ada sebuah buku dan sebatang pensel.', 'Siti has a book and a pencil.') },
          { type: 'widget', ask: ACT2,
            widget: { type: 'bsk-kelas', task: { say: 'Masukkan buku ke dalam beg.', take: 'buku', to: 'beg' } },
            hint: g('Tekan benda yang cikgu sebut dahulu. Kemudian tekan tempatnya.', 'Tap the thing the teacher names first. Then tap its place.'),
            why: g('Cikgu berkata, “Masukkan buku ke dalam beg.” Sekarang buku itu di dalam beg.', 'The teacher said, “Put the book into the bag.” Now the book is in the bag.') },
          { type: 'write', fig: pic('bsk-meja', 'Sebuah meja. Di atas meja ada sebuah buku, sehelai kertas dan sebatang pensel.'),
            ask: g('Lihat meja ini. Tulis apa yang ada di atas meja. Gunakan penjodoh bilangan.', 'Look at this desk. Write what is on the desk. Use counting words.'),
            starter: 'Di atas meja ada', min: 2, need: [['sebuah', 'sebatang', 'sehelai'], THINGS],
            needMsg: g('Tulis penjodoh bilangan dan nama benda, contohnya sebuah beg.', 'Write a counting word and the name of a thing, for example sebuah beg.'),
            endMsg: END, example: 'Di atas meja ada sebuah buku, sehelai kertas dan sebatang pensel.',
            hint: g('Lihat setiap benda. Apakah namanya, dan apakah penjodoh bilangannya?', 'Look at each thing. What is its name, and what is its counting word?'),
            why: g('Kita menyebut sebuah buku, sehelai kertas dan sebatang pensel.', 'We say sebuah buku, sehelai kertas and sebatang pensel.') },
        ],
        takeaways: [
          g('Di dalam bilik darjah ada papan putih, meja, kerusi, beg, buku dan pensel.', 'In the classroom there are a whiteboard, desks, chairs, bags, books and pencils.'),
          g('Buku, meja, kerusi dan beg menggunakan sebuah. Pensel dan pembaris menggunakan sebatang.', 'Books, desks, chairs and bags take sebuah. Pencils and rulers take sebatang.'),
          g('Kertas menggunakan sehelai: sehelai kertas.', 'Paper takes sehelai: a sheet of paper.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: mengapa kita menyebut sebatang pensel, tetapi sebuah buku?', 'In your own words: why do we say sebatang pensel, but sebuah buku?'),
          ref: g('Pensel panjang, jadi kita menyebut sebatang. Buku menggunakan sebuah, seperti meja dan beg.', 'A pencil is long, so we say sebatang. A book takes sebuah, like a desk and a bag.') },
      },
      {
        id: 'hari', title: 'Hari saya di sekolah', mins: 5,
        goal: g('Ceritakan hari kamu di sekolah: di mana dan bila.', 'Tell about your day at school: where and when.'),
        screens: [
          { type: 'choice', fig: pic('bsk-hari', 'Tiga gambar hari Siti di sekolah: pagi, waktu rehat dan tengah hari.'),
            text: g('Ini hari Siti di sekolah.', 'This is Siti’s day at school.'),
            ask: g('Pada waktu rehat, di manakah Siti makan?', 'At recess, where does Siti eat?'),
            options: ['di kantin', 'di bilik darjah', 'di perpustakaan'], answer: 0,
            wrong: { 1: g('Siti di bilik darjah pada waktu pagi. Lihat gambar waktu rehat.', 'Siti is in the classroom in the morning. Look at the recess picture.'),
              2: g('Kita tidak makan di perpustakaan. Lihat gambar waktu rehat.', 'We do not eat in the library. Look at the recess picture.') },
            hint: g('Cari gambar yang bertulis waktu rehat.', 'Find the picture labelled waktu rehat.'),
            why: g('Siti makan di kantin pada waktu rehat. Kamu belajar tentang kantin dalam topik Di kantin sekolah.', 'Siti eats in the canteen at recess. You learnt about the canteen in the topic Di kantin sekolah.') },
          { type: 'say', title: 'Di dan pada',
            text: g('Di untuk tempat, seperti di kantin. Pada untuk masa, seperti pada waktu rehat. Satu ayat boleh ada tempat dan masa.', 'Di is for a place, like di kantin. Pada is for a time, like pada waktu rehat. One sentence can have both a place and a time.'),
            fig: parts([['siapa', 'Siti'], ['buat apa', 'makan'], ['di mana', 'di kantin', true], ['bila', 'pada waktu rehat', true]]) },
          { type: 'fill', fig: pic('bsk-padang', 'Dua orang murid bermain bola di padang.'),
            template: 'Kami bermain di padang {0} waktu rehat.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { di: g('Di untuk tempat, seperti di padang. Waktu rehat ialah masa.', 'Di is for a place, like di padang. Recess is a time.'),
              ke: g('Ke untuk tempat yang kita tuju. Waktu rehat ialah masa.', 'Ke is for a place we go to. Recess is a time.') },
            hint: g('Adakah waktu rehat satu tempat atau satu masa?', 'Is recess a place or a time?'),
            why: g('Kami bermain di padang pada waktu rehat. Pada untuk masa.', 'Pada is for a time.') },
          { type: 'choice', fig: pic('bsk-perpus', 'Siti membaca buku di perpustakaan.'),
            ask: WHICH,
            options: ['Siti membaca buku di perpustakaan pada waktu pagi.', 'Siti membaca buku di perpustakaan di waktu pagi.', 'Siti membaca buku pada perpustakaan pada waktu pagi.'], answer: 0,
            wrong: { 1: g('Lihat perkataan sebelum waktu pagi. Waktu pagi ialah masa.', 'Look at the word before waktu pagi. The morning is a time.'),
              2: g('Lihat perkataan sebelum perpustakaan. Perpustakaan ialah tempat.', 'Look at the word before perpustakaan. A library is a place.') },
            hint: g('Semak perkataan sebelum tempat, dan perkataan sebelum masa.', 'Check the word before the place, and the word before the time.'),
            why: g('Di perpustakaan, kerana perpustakaan ialah tempat. Pada waktu pagi, kerana pagi ialah masa.', 'Di for the place, and pada for the time.') },
          { type: 'widget', fig: pic('bsk-hari', 'Tiga gambar hari Siti di sekolah: pagi, waktu rehat dan tengah hari.'),
            ask: g('Lihat gambar pagi. Susun perkataan untuk bercerita tentang Siti.', 'Look at the morning picture. Put the words in order to tell about Siti.'),
            widget: { type: 'build', words: ['Siti', 'belajar', 'di bilik darjah', 'pada waktu pagi', '.'], extra: ['di waktu pagi'],
              hint: g('Siapa, buat apa, di mana, kemudian bila.', 'Who, what she does, where, then when.'),
              wrong: { 'di waktu pagi': g('Di untuk tempat. Waktu pagi ialah masa.', 'Di is for a place. The morning is a time.') } },
            why: g('Siti belajar di bilik darjah pada waktu pagi.', 'Siti learns in the classroom in the morning.') },
          { type: 'choice', ask: g('“Di manakah kamu makan pada waktu rehat?” Jawapan manakah yang betul?', '“Where do you eat at recess?” Which answer is right?'),
            options: ['Saya makan di kantin.', 'Saya makan pada waktu rehat.', 'Saya makan nasi lemak.'], answer: 0,
            wrong: { 1: g('Ayat ini memberitahu masa. Di manakah bertanya tentang tempat.', 'This tells a time. Di manakah asks about a place.'),
              2: g('Ayat ini memberitahu makanan. Di manakah bertanya tentang tempat.', 'This tells a food. Di manakah asks about a place.') },
            hint: g('Di manakah bertanya tentang tempat.', 'Di manakah asks about a place.'),
            why: g('Saya makan di kantin. Jawapan untuk di manakah ialah tempat.', 'The answer to di manakah is a place.') },
          { type: 'fill', fig: pic('bsk-tandas', 'Seorang murid mencuci tangan di sinki.'),
            template: 'Selepas bermain, Siti mencuci tangan di {0}.', bank: ['tandas', 'perpustakaan', 'bilik komputer'], answers: ['tandas'],
            ask: FILL,
            wrong: { perpustakaan: g('Perpustakaan untuk membaca buku. Tidak ada sinki di situ.', 'The library is for reading books. There is no sink there.'),
              'bilik komputer': g('Bilik komputer untuk menggunakan komputer. Tidak ada sinki di situ.', 'The computer room is for using computers. There is no sink there.') },
            hint: g('Di manakah ada sinki untuk mencuci tangan?', 'Where is there a sink for washing hands?'),
            why: g('Siti mencuci tangan di tandas. Mencuci tangan sesuai dengan tandas.', 'Washing hands fits the toilet.') },
          { type: 'widget', fig: pic('bsk-dewan', 'Semua murid duduk di dewan. Guru besar bercakap di atas pentas.'),
            ask: g('Kamu mahu tahu tempat guru besar bercakap. Susun soalan kamu.', 'You want to know where the principal speaks. Put your question in order.'),
            widget: { type: 'build', words: ['Di manakah', 'guru besar', 'bercakap', '?'], extra: ['Siapakah', '.'],
              hint: g('Mulakan dengan kata tanya untuk tempat.', 'Start with the question word for a place.'),
              wrong: { Siapakah: g('Siapakah bertanya tentang orang. Kamu mahu tahu tempat.', 'Siapakah asks about a person. You want to know a place.'), '.': ASKS } },
            why: g('Di manakah guru besar bercakap? Di manakah bertanya tentang tempat. Jawapannya: di dewan.', 'Di manakah asks about a place. The answer: in the hall.') },
          { type: 'write', ask: g('Apakah yang kamu buat pada waktu rehat? Tulis satu ayat. Gunakan di untuk tempat dan pada untuk masa.', 'What do you do at recess? Write one sentence. Use di for the place and pada for the time.'),
            min: 5, need: ['di', 'pada', 'rehat'],
            needMsg: g('Tulis tempat dengan di, dan masa dengan pada waktu rehat.', 'Write the place with di, and the time with pada waktu rehat.'),
            endMsg: END, example: 'Saya bermain di padang pada waktu rehat.',
            hint: g('Fikirkan tempat kamu pada waktu rehat. Apakah yang kamu buat di situ?', 'Think of where you are at recess. What do you do there?'),
            why: g('Ayat yang baik memberitahu buat apa, di mana dan bila.', 'A good sentence tells what, where and when.') },
        ],
        takeaways: [
          g('Di untuk tempat: di kantin, di padang.', 'Di is for a place: in the canteen, on the field.'),
          g('Pada untuk masa: pada waktu pagi, pada waktu rehat.', 'Pada is for a time: in the morning, at recess.'),
          g('Di manakah bertanya tentang tempat. Jawapannya ialah tempat.', 'Di manakah asks about a place. The answer is a place.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: ceritakan apa yang kamu buat pada waktu rehat, dan di mana.', 'In your own words: tell what you do at recess, and where.'),
          ref: g('Saya makan di kantin pada waktu rehat. Di untuk tempat, dan pada untuk masa.', 'I eat in the canteen at recess. Di is for the place, and pada is for the time.') },
      },
    ],
    keyIdeas: [
      { id: 'tempat', text: g('Tempat di sekolah ada nama Melayu: bilik darjah, perpustakaan, padang, dewan, pejabat, tandas dan bilik komputer.', 'Places at school have Malay names: classroom, library, field, hall, office, toilet and computer room.'),
        say: g('Namakan tiga tempat di sekolah.', 'Name three places at school.') },
      { id: 'buat', text: g('Kata kerja mesti sesuai dengan tempat. Kita membaca buku di perpustakaan, dan kita bermain bola di padang.', 'The doing word must fit the place. We read books in the library, and we play ball on the field.'),
        say: g('Apakah yang kita buat di perpustakaan, dan apakah yang kita buat di padang?', 'What do we do in the library, and what do we do on the field?') },
      { id: 'orang', text: g('Guru mengajar murid, dan kita memanggilnya cikgu. Guru besar ialah ketua di sekolah. Pengawas ialah murid yang membantu cikgu.', 'A teacher teaches pupils, and we call the teacher Cikgu. The principal is the head of the school. A prefect is a pupil who helps the teachers.'),
        say: g('Siapakah guru besar, dan siapakah pengawas?', 'Who is the principal, and who is a prefect?'),
        fig: row(['cikgu', 'gurubesar', 'murid', 'pengawas'], 'Seorang guru, seorang guru besar, seorang murid dan seorang pengawas', ['guru', 'guru besar', 'murid', 'pengawas'], true) },
      { id: 'benda', text: g('Benda di dalam bilik darjah ada penjodoh bilangan: sebuah buku, sebatang pensel, sehelai kertas dan sebuah meja.', 'Things in the classroom have counting words: a book, a pencil, a sheet of paper and a desk.'),
        say: g('Apakah penjodoh bilangan untuk buku, pensel dan kertas?', 'What are the counting words for a book, a pencil and paper?'),
        fig: row(['buku', 'pensel', 'kertas', 'meja'], 'Sebuah buku, sebatang pensel, sehelai kertas dan sebuah meja', [['sebuah', 'buku'], ['sebatang', 'pensel'], ['sehelai', 'kertas'], ['sebuah', 'meja']]) },
      { id: 'masa', text: g('Di untuk tempat, dan pada untuk masa: di kantin, pada waktu rehat.', 'Di is for a place, and pada is for a time: in the canteen, at recess.'),
        say: g('Bilakah kita menggunakan di, dan bilakah kita menggunakan pada?', 'When do we use di, and when do we use pada?') },
      { id: 'tanya', text: g('Di manakah bertanya tentang tempat. Siapakah bertanya tentang orang.', 'Di manakah asks about a place. Siapakah asks about a person.'),
        say: g('Kata tanya manakah bertanya tentang orang?', 'Which question word asks about a person?') },
    ],
    glossary: [
      { term: 'bilik darjah', def: g('Bilik tempat murid belajar dan cikgu mengajar.', 'Classroom: the room where pupils learn and the teacher teaches.') },
      { term: 'perpustakaan', def: g('Tempat yang ada banyak buku. Kita membaca dan meminjam buku di situ.', 'Library: a place with many books, where we read and borrow them.') },
      { term: 'padang', def: g('Tempat yang luas dan ada rumput. Kita bermain bola di padang.', 'Field: a wide, grassy place where we play ball.') },
      { term: 'dewan', def: g('Bilik yang sangat besar. Semua murid boleh duduk di dalamnya.', 'Hall: a very big room where all the pupils can sit.') },
      { term: 'guru besar', def: g('Ketua di sekolah.', 'Principal: the head of the school.') },
      { term: 'pengawas', def: g('Murid yang memakai lencana dan membantu cikgu.', 'Prefect: a pupil who wears a badge and helps the teachers.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'tempat', fig: pic('bsk-perpus', 'Siti membaca buku. Ada dua rak yang penuh dengan buku.'),
        ask: g('Apakah nama tempat ini dalam bahasa Melayu?', 'What is this place called in Malay?'),
        options: ['perpustakaan', 'library', 'padang'], answer: 0,
        wrong: { 1: g('Library ialah perkataan Inggeris.', 'Library is an English word.'),
          2: g('Padang ada rumput, dan tempatnya di luar. Tempat ini ada rak buku.', 'A field has grass, and it is outside. This place has bookshelves.') },
        why: g('Ini perpustakaan. Perpustakaan ada banyak buku.', 'This is a library. A library has many books.') },
      { type: 'choice', lesson: 'tempat', ask: g('Ayat manakah yang betul tentang tempat di sekolah?', 'Which sentence about a place at school is right?'),
        options: ['Murid bermain bola di padang.', 'Murid bermain bola di perpustakaan.', 'Murid bermain bola di field.'], answer: 0,
        wrong: { 1: g('Perpustakaan ialah tempat yang senyap untuk membaca. Kita tidak bermain bola di situ.', 'A library is a quiet place for reading. We do not play ball there.'),
          2: g('Field ialah perkataan Inggeris. Gunakan perkataan Melayu.', 'Field is an English word. Use the Malay word.') },
        why: g('Murid bermain bola di padang.', 'Pupils play ball on the field.') },
      { type: 'choice', lesson: 'orang', ask: g('Siapakah ketua di sekolah?', 'Who is the head of the school?'),
        options: ['guru besar', 'pengawas', 'murid'], answer: 0,
        wrong: { 1: g('Pengawas ialah murid yang membantu cikgu.', 'A prefect is a pupil who helps the teachers.'),
          2: g('Murid belajar di sekolah.', 'Pupils learn at school.') },
        why: g('Guru besar ialah ketua di sekolah.', 'The principal is the head of the school.') },
      { type: 'choice', lesson: 'orang', fig: pic('bsk-kelas', 'Cikgu menulis di papan putih. Dua orang murid duduk di meja.'),
        ask: g('“Siapakah yang menulis di papan putih?” Jawapan manakah yang betul?', '“Who is writing on the whiteboard?” Which answer is right?'),
        options: ['Cikgu menulis di papan putih.', 'Papan putih itu besar dan bersih.', 'Bilik darjah itu luas dan cantik.'], answer: 0,
        wrong: { 1: g('Ayat ini tentang papan putih. Papan putih ialah benda.', 'This sentence is about the whiteboard. A whiteboard is a thing.'),
          2: g('Ayat ini tentang bilik darjah. Bilik darjah ialah tempat.', 'This sentence is about the classroom. A classroom is a place.') },
        why: g('Cikgu menulis di papan putih. Jawapan untuk siapakah ialah orang.', 'The answer to siapakah is a person.') },
      { type: 'choice', lesson: 'kelas', fig: row(['pensel'], 'Gambar sebatang pensel'),
        ask: CHOOSE, options: ['sebatang pensel', 'sebuah pensel', 'sehelai pensel'], answer: 0,
        wrong: { 1: g('Sebuah untuk benda seperti buku dan meja. Lihat bentuk pensel.', 'Sebuah is for things like books and desks. Look at the shape of a pencil.'),
          2: g('Sehelai untuk benda yang nipis, seperti kertas. Lihat bentuk pensel.', 'Sehelai is for thin things, like paper. Look at the shape of a pencil.') },
        why: g('Sebatang pensel. Pensel panjang.', 'A pencil is long, so it takes sebatang.') },
      { type: 'widget', lesson: 'kelas', ask: ACT2,
        widget: { type: 'bsk-kelas', task: { say: 'Letakkan pembaris di atas rak buku.', take: 'pembaris', to: 'rak' } },
        why: g('Cikgu berkata, “Letakkan pembaris di atas rak buku.” Pembaris itu kini di atas rak buku.', 'The teacher said, “Put the ruler on the bookshelf.” The ruler is now on the bookshelf.') },
      { type: 'fill', lesson: 'hari', template: 'Kami makan di kantin {0} waktu rehat.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. We eat in the canteen at recess.'),
        wrong: { di: g('Di untuk tempat, seperti di kantin. Waktu rehat ialah masa.', 'Di is for a place, like di kantin. Recess is a time.'),
          ke: g('Ke untuk tempat yang kita tuju. Waktu rehat ialah masa.', 'Ke is for a place we go to. Recess is a time.') },
        why: g('Kami makan di kantin pada waktu rehat. Pada untuk masa.', 'Pada is for a time.') },
      { type: 'choice', lesson: 'hari', ask: g('Jawapannya ialah “Di perpustakaan.” Apakah soalannya?', 'The answer is “In the library.” What was the question?'),
        options: ['Di manakah Siti membaca buku?', 'Siapakah yang membaca buku?', 'Bilakah Siti membaca buku?'], answer: 0,
        wrong: { 1: g('Siapakah bertanya tentang orang. Jawapan ini memberitahu tempat.', 'Siapakah asks about a person. This answer tells a place.'),
          2: g('Bilakah bertanya tentang masa. Jawapan ini memberitahu tempat.', 'Bilakah asks about a time. This answer tells a place.') },
        why: g('Di manakah Siti membaca buku? Di manakah bertanya tentang tempat.', 'Di manakah asks about a place.') },
    ],
    explain: [
      { q: g('Siti menulis, “Kami bermain di padang di waktu rehat.” Apakah yang salah? Mengapa?',
        'Siti writes, “Kami bermain di padang di waktu rehat.” What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Di sebelum waktu rehat tidak betul.', 'Di before waktu rehat is wrong.'),
          g('Waktu rehat ialah masa. Kita menggunakan pada untuk masa.', 'Recess is a time. We use pada for a time.'),
          g('Di untuk tempat, seperti di padang.', 'Di is for a place, like di padang.')],
        model: g('Ayat itu salah kerana waktu rehat ialah masa, bukan tempat. Kita menggunakan pada untuk masa, dan di untuk tempat. Ayat yang betul ialah “Kami bermain di padang pada waktu rehat.”',
          'It is wrong because recess is a time, not a place. We use pada for a time and di for a place. The right sentence is “Kami bermain di padang pada waktu rehat.”') },
      { q: g('Amin menulis, “Kami berenang di perpustakaan.” Adakah ayat ini sesuai? Mengapa?',
        'Amin writes, “Kami berenang di perpustakaan.” Does this sentence make sense? Why? You may answer in Malay or English.'),
        points: [g('Ayat itu tidak sesuai.', 'The sentence does not make sense.'),
          g('Perpustakaan tidak ada kolam, jadi kita tidak berenang di situ.', 'A library has no pool, so we do not swim there.'),
          g('Di perpustakaan, kita membaca buku. Kata kerja mesti sesuai dengan tempat.', 'In a library we read books. The doing word must fit the place.')],
        model: g('Ayat itu tidak sesuai kerana perpustakaan tidak ada kolam. Kita membaca buku di perpustakaan. Amin boleh menulis, “Kami membaca buku di perpustakaan.”',
          'It does not make sense because a library has no pool. We read books in a library. Amin could write, “Kami membaca buku di perpustakaan.”') },
    ],
    simulate: [
      { title: 'Ikut arahan cikgu',
        intro: g('Baca arahan cikgu. Tekan benda itu, kemudian tekan tempatnya. Lihat apa yang berlaku.', 'Read the teacher’s instruction. Tap the thing, then tap its place. Watch what happens.'),
        widget: { type: 'bsk-kelas', at: { pensel: 'beg' }, tasks: [
          { say: 'Ambil sebatang pensel dari dalam beg.', take: 'pensel' },
          { say: 'Letakkan pensel itu di atas meja.', take: 'pensel', to: 'meja' },
          { say: 'Ambil sehelai kertas.', take: 'kertas' },
          { say: 'Masukkan buku ke dalam beg.', take: 'buku', to: 'beg' },
          { say: 'Letakkan pembaris di atas rak buku.', take: 'pembaris', to: 'rak' },
          { say: 'Ambil pemadam.', take: 'pemadam' },
          { say: 'Masukkan pemadam ke dalam beg.', take: 'pemadam', to: 'beg' },
        ] },
        prompts: [g('Tekan papan putih, jam dan tong sampah. Apakah nama setiap benda?', 'Tap the whiteboard, the clock and the bin. What is each one called?'),
          g('Apakah yang ada di dalam beg pada akhirnya?', 'What is in the bag at the end?'),
          g('Mengapa cikgu menyebut sebatang untuk pensel dan pembaris?', 'Why does the teacher say sebatang for the pencil and the ruler?')] },
      { title: 'Di manakah kita?',
        intro: g('Padankan apa yang kita buat dengan tempat di sekolah.', 'Match what we do with the places at school.'),
        screens: [
          { type: 'fill', template: 'Kami meminjam buku di {0}.', bank: ['perpustakaan', 'padang', 'tandas'], answers: ['perpustakaan'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { padang: g('Di padang, kita berlari dan bermain bola.', 'On the field, we run and play ball.'), tandas: g('Di tandas, kita mencuci tangan.', 'In the toilet, we wash our hands.') },
            why: g('Kami meminjam buku di perpustakaan.', 'We borrow books from the library.') },
          { type: 'fill', template: 'Murid berlari di {0}.', bank: ['padang', 'perpustakaan', 'pejabat'], answers: ['padang'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { perpustakaan: g('Perpustakaan tempat yang senyap. Kita tidak berlari di situ.', 'A library is a quiet place. We do not run there.'), pejabat: g('Pejabat bukan tempat untuk berlari.', 'The office is not a place for running.') },
            why: g('Murid berlari di padang.', 'Pupils run on the field.') },
          { type: 'choice', ask: g('Ayat manakah yang sesuai?', 'Which sentence makes sense?'),
            options: ['Ali bermain bola di padang.', 'Ali bermain bola di tandas.', 'Ali bermain bola di bilik komputer.'], answer: 0,
            wrong: { 1: g('Tandas untuk mencuci tangan.', 'The toilet is for washing hands.'), 2: g('Bilik komputer untuk menggunakan komputer.', 'The computer room is for using computers.') },
            why: g('Ali bermain bola di padang.', 'Ali plays ball on the field.') },
          { type: 'fill', fig: pic('bsk-dewan', 'Semua murid duduk di dewan. Guru besar bercakap di atas pentas.'),
            template: 'Guru besar bercakap kepada semua murid di {0}.', bank: ['dewan', 'tandas', 'perpustakaan'], answers: ['dewan'],
            ask: FILL,
            wrong: { tandas: g('Tandas kecil. Semua murid tidak boleh duduk di situ.', 'A toilet is small. All the pupils cannot sit there.'), perpustakaan: g('Lihat gambar. Adakah ada rak buku?', 'Look at the picture. Are there bookshelves?') },
            why: g('Guru besar bercakap kepada semua murid di dewan.', 'The principal speaks to all the pupils in the hall.') },
          { type: 'choice', fig: pic('bsk-pengawas', 'Seorang pengawas membantu tiga orang murid beratur di kantin.'),
            ask: g('Siapakah yang memakai lencana?', 'Who is wearing a badge?'),
            options: ['pengawas', 'cikgu', 'guru besar'], answer: 0,
            wrong: { 1: g('Tidak ada cikgu dalam gambar ini.', 'There is no teacher in this picture.'), 2: g('Guru besar tidak ada dalam gambar ini.', 'The principal is not in this picture.') },
            why: g('Pengawas memakai lencana. Dia membantu murid beratur.', 'The prefect wears a badge. He helps the pupils queue.') },
          { type: 'fill', template: 'Kami makan di {0} pada waktu rehat.', bank: ['kantin', 'perpustakaan', 'bilik komputer'], answers: ['kantin'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { perpustakaan: g('Kita tidak makan di perpustakaan.', 'We do not eat in the library.'), 'bilik komputer': g('Kita tidak makan di bilik komputer.', 'We do not eat in the computer room.') },
            why: g('Kami makan di kantin pada waktu rehat.', 'We eat in the canteen at recess.') },
        ] },
      { title: 'Sebuah, sebatang atau sehelai?',
        intro: g('Pilih penjodoh bilangan untuk benda di dalam bilik darjah.', 'Choose the counting word for things in the classroom.'),
        screens: [
          { type: 'fill', fig: row(['meja'], 'Gambar sebuah meja'), template: 'Ini {0} meja.', bank: ['sebuah', 'sebatang', 'sehelai'], answers: ['sebuah'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sebatang: g('Sebatang untuk benda yang panjang, seperti pensel.', 'Sebatang is for long things, like a pencil.'), sehelai: g('Sehelai untuk benda yang nipis, seperti kertas.', 'Sehelai is for thin things, like paper.') },
            why: g('Ini sebuah meja.', 'This is a desk.') },
          { type: 'fill', fig: row(['pembaris'], 'Gambar sebatang pembaris'), template: 'Ini {0} pembaris.', bank: ['sebatang', 'sebuah', 'sehelai'], answers: ['sebatang'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sebuah: g('Sebuah untuk benda seperti buku dan meja. Pembaris panjang.', 'Sebuah is for things like books and desks. A ruler is long.'), sehelai: g('Sehelai untuk benda yang nipis, seperti kertas.', 'Sehelai is for thin things, like paper.') },
            why: g('Ini sebatang pembaris. Pembaris panjang.', 'A ruler is long, so it takes sebatang.') },
          { type: 'fill', fig: row(['kertas'], 'Gambar sehelai kertas'), template: 'Ini {0} kertas.', bank: ['sehelai', 'sebuah', 'sebatang'], answers: ['sehelai'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sebuah: g('Sebuah untuk benda seperti buku dan meja. Kertas nipis.', 'Sebuah is for things like books and desks. Paper is thin.'), sebatang: g('Sebatang untuk benda yang panjang. Kertas nipis.', 'Sebatang is for long things. Paper is thin.') },
            why: g('Ini sehelai kertas. Kertas nipis.', 'Paper is thin, so it takes sehelai.') },
          { type: 'fill', fig: row(['beg'], 'Gambar sebuah beg'), template: 'Ini {0} beg sekolah.', bank: ['sebuah', 'sebatang', 'sehelai'], answers: ['sebuah'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sebatang: g('Sebatang untuk benda yang panjang, seperti pensel.', 'Sebatang is for long things, like a pencil.'), sehelai: g('Sehelai untuk benda yang nipis, seperti kertas.', 'Sehelai is for thin things, like paper.') },
            why: g('Ini sebuah beg sekolah.', 'This is a school bag.') },
          { type: 'fill', fig: row(['pensel', 'pensel', 'pensel'], 'Gambar tiga batang pensel'), template: 'Ada tiga {0} pensel.', bank: ['batang', 'sebatang', 'buah'], answers: ['batang'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sebatang: g('Se bermaksud satu. Kira pensel dalam gambar.', 'Se means one. Count the pencils in the picture.'), buah: g('Buah untuk benda seperti buku dan meja. Pensel panjang.', 'Buah is for things like books and desks. A pencil is long.') },
            why: g('Ada tiga batang pensel. Untuk lebih daripada satu, kita buang se.', 'For more than one, we drop se.') },
        ] },
    ],
  });
})();
