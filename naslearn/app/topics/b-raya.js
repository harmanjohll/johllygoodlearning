/* NasLearn · Malay · Hari perayaan (Primary 2 kosa kata)
   Festivals in Singapore: their names in Malay (Hari Raya Aidilfitri, Tahun
   Baru Cina, Deepavali, Krismas) and Hari Kebangsaan as the day every
   Singaporean celebrates; the things that go with each (ketupat, rendang,
   pelita and duit raya; angpau and limau; pelita and kolam; pokok Krismas
   and hadiah; bendera and bunga api); the greetings (Selamat Hari Raya,
   maaf zahir dan batin; Selamat Tahun Baru Cina; Selamat Hari Deepavali;
   Selamat Hari Krismas); what families do (berkunjung ke rumah datuk dan
   nenek, bersalaman, memakai baju baru, memasang pelita, makan bersama);
   respecting friends who celebrate another festival (greet them for their
   festival; an open house is for every friend); and a short sentence about
   her own festival with pada.
   Linked, not retaught: b-masa (pada before a time, months with a capital
   letter, Hari Kebangsaan in Ogos and Hari Guru in September), b-sendi (ke
   for the place we go to, di for where we are), b-keluarga (datuk, nenek;
   its Hari Raya visit screen is not repeated: here the visit is about
   bersalaman and the greeting).
   Real mistakes worked on: the wrong greeting for a festival (often our own
   festival's greeting for a friend's); angpau for Hari Raya and duit raya
   for Tahun Baru Cina; an English word in place of the Malay one (red
   packet, lamp); memakai for a pelita; berkunjung di rumah for ke rumah;
   di for a time (di Hari Raya for pada Hari Raya); a small letter for a
   month (disember).
   Left out: the month of Hari Raya (it moves each year), Hari Raya Haji,
   Vesak, Thaipusam and Pesta Tanglung (her own sentence still accepts them),
   tarian singa, religious stories behind each festival, and words that need
   a hyphen (kuih with its reduplicated form, kanak, saudara mara): kuih is
   left out, and budak or murid is used.
   Kolam also means a pond (Haiwan); the topic says once that the Deepavali
   kolam is a pattern, not a fish pond.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bry):
     bry-kad   a festival greeting card. Modes: lihat (tap each festival: the
               card shows its picture and greeting, and a Dengar button reads
               the greeting aloud; marked once all four are seen), kad (the
               card is for a named friend: choose a picture and a greeting;
               marked on Check, with a reason worked out from what was
               chosen), free in Play (choose a friend, a picture and a
               greeting; the line says at once whether the card suits that
               friend), static (one festival's card, for Remember).
     bry-pic   a row of drawn festival things, with optional words under them
               (a picture only).
   Topic scenes (bry-*): a Hari Raya visit with Siti bersalaman with nenek,
   a Tahun Baru Cina dinner with datuk giving Mei Ling an angpau, Ravi's home
   at Deepavali with pelita and a kolam, Daniel's Christmas tree with
   presents, Hari Kebangsaan with flags and fireworks, and Siti visiting
   Mei Ling at Tahun Baru Cina with two limau. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const k = (t) => `<span class="bry-k">${t}</span>`;
  /** Enter on one of our buttons acts on that button, not on the lesson's Check button. */
  const keepEnter = (w, sel) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest(sel)) ev.stopPropagation(); });

  S.css('b-raya', `
.pic-svg .bry-hijau{fill:var(--ok);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-merah{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-kin{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-oren{fill:color-mix(in srgb,var(--kin) 62%,var(--shu));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-daun{fill:color-mix(in srgb,var(--ok) 48%,var(--kin));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-coklat{fill:color-mix(in srgb,var(--kin) 42%,var(--ink2));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-tanah{fill:color-mix(in srgb,var(--shu) 48%,var(--kin));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-putih{fill:light-dark(var(--paper),var(--ink));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-hitam{fill:light-dark(var(--ink),var(--bg));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bry-uban{fill:color-mix(in srgb,var(--ink3) 45%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-tudung{fill:color-mix(in srgb,var(--subj) 45%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-tudung2{fill:color-mix(in srgb,var(--kin) 40%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-baju{fill:color-mix(in srgb,var(--kin) 55%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bry-malam{fill:color-mix(in srgb,var(--malay) 52%,light-dark(var(--ink),var(--bg)))}
.pic-svg .bry-blok{fill:color-mix(in srgb,var(--malay) 30%,light-dark(var(--ink2),var(--bg2)))}
.pic-svg .bry-latar{fill:var(--paper)}
.pic-svg .bry-api{fill:var(--kin);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.pic-svg .bry-cahaya{fill:color-mix(in srgb,var(--kin) 26%,transparent)}
.pic-svg .bry-kilat{fill:color-mix(in srgb,var(--paper) 62%,transparent)}
.pic-svg .bry-b1{fill:var(--shu)}
.pic-svg .bry-b2{fill:var(--kin)}
.pic-svg .bry-b3{fill:light-dark(var(--paper),var(--ink))}
.pic-svg .bry-titik{fill:var(--ok)}
.pic-svg .bry-anyam{fill:none;stroke:var(--ink2);stroke-width:1.4;opacity:.75}
.pic-svg .bry-garis{fill:none;stroke:var(--ink2);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bry-tali{fill:none;stroke:color-mix(in srgb,var(--ok) 48%,var(--kin));stroke-width:3.4;stroke-linecap:round}
.pic-svg .bry-tali2{fill:none;stroke:var(--kin);stroke-width:2;stroke-linecap:round}
.pic-svg .bry-tali3{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bry-s1{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bry-s2{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bry-s1d{fill:var(--kin)}
.pic-svg .bry-s2d{fill:var(--shu)}
.pic-svg .bry-say{font:700 22px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bry-t{font:700 14.5px var(--text);fill:var(--ink);text-anchor:middle}
.bry-k{color:var(--subj);font-weight:700}
.bry-opt{display:block;width:100%;max-width:110px;height:78px;margin:0 auto}
.q-opts:has(.bry-opt){grid-template-columns:repeat(3,minmax(0,1fr))}
.q-opt:has(.bry-opt){flex-direction:column;justify-content:center;padding:10px 4px 12px;gap:6px}
.bry-jadual{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.bry-sel{display:grid;gap:6px;justify-items:center;align-content:start;text-align:center;padding:10px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bry-sel b{font-size:18px;line-height:1.2;color:var(--subj)}
.bry-ikon{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:flex-end;min-height:42px;width:100%;min-width:0}
.bry-ikon .pic-svg{flex:none;width:auto;height:40px;max-width:44px;margin:0}
.bry-ikon.four{display:grid;grid-template-columns:repeat(2,auto);justify-items:center}
.bry-sel span{font-size:15px;line-height:1.3;color:var(--ink2)}
.bry-kad{display:grid;gap:12px;width:100%;container-type:inline-size}
.bry-card{display:grid;gap:4px;padding:10px 12px 14px;border:2.5px solid var(--subj);border-radius:14px;background:var(--paper);box-shadow:inset 0 0 0 4px var(--paper),inset 0 0 0 5.5px color-mix(in srgb,var(--subj) 35%,transparent)}
.bry-top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:46px}
.bry-to{font-size:17px;color:var(--ink2);padding-left:4px}
.bry-dengar{appearance:none;flex:none;width:46px;height:46px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink2);display:grid;place-items:center;cursor:pointer;touch-action:manipulation}
.bry-dengar svg{width:22px;height:22px}
.bry-dengar:disabled{opacity:.35;cursor:default}
.bry-body{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;align-items:center}
.bry-art{height:96px;display:grid;place-items:center}
.bry-art .pic-svg{width:100%;height:96px;max-width:none;margin:0}
.bry-q{width:72px;height:72px;border:2px dashed var(--line2);border-radius:12px;display:grid;place-items:center;font:700 28px var(--text);color:var(--ink3)}
.bry-msg{font:600 22px/1.3 var(--display);color:var(--subj)}
.bry-msg.empty{font:400 17px/1.35 var(--text);color:var(--ink3)}
@container (max-width:300px){.bry-body{grid-template-columns:70px minmax(0,1fr);gap:10px}.bry-art,.bry-art .pic-svg{height:70px}.bry-msg{font-size:19px}.bry-q{width:60px;height:60px}}
.bry-lab{font-size:15px;font-weight:700;color:var(--ink3);margin:0 0 6px 2px}
.bry-chips{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr))}
.bry-chips.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.bry-chip{appearance:none;font:400 16.5px/1.25 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:12px;min-height:52px;padding:8px 6px;cursor:pointer;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center}
.bry-chip .pic-svg{height:36px;width:auto;max-width:60px;margin:0;flex:none}
.bry-chip.seen{background:var(--bg2)}
.bry-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.bry-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.bry-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bry-chip:disabled{cursor:default}
.bry-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
`);

  /* =========================================================
     Drawings. Each thing is drawn with its bottom centre at 0,0, using the shared scene
     classes and the bry colour classes above (both themes). w and h are its size.
     ========================================================= */
  const put = (svg, x, y, s, extra) => `<g transform="translate(${x} ${y}) scale(${s})${extra ? ' ' + extra : ''}">${svg}</g>`;
  const star = (cx, cy, R, r) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); }
    return d + 'z';
  };
  const KETUPAT = '<path class="bry-tali" d="M-3 -47q-9-8-5-19M3 -47q9-8 5-19"/>'
    + '<path class="bry-daun" d="M0 -48l23 23-23 23-23-23z"/>'
    + '<path class="bry-anyam" d="M-7.7 -40.3l23 23M-15.3 -32.7l23 23M-15.3 -17.3l23 -23M-7.7 -9.7l23 -23"/>';
  const RENDANG = '<path class="bry-coklat" d="M-24 -20q0-10 9-11q3-8 12-5q7-6 14 1q9-1 10 9q4 2 3 6z"/>'
    + '<circle class="bry-b1" cx="-6" cy="-27" r="2.4"/><circle class="bry-b1" cx="10" cy="-25" r="2.2"/>'
    + '<path class="paper" d="M-32 -20h64q-3 20-32 20t-32-20z"/><path class="bry-garis" d="M-22 -9q22 6 44 0" opacity=".5"/>';
  const PELITA = '<g transform="translate(-5 0)"><circle class="bry-cahaya" cx="23" cy="-31" r="11"/>'
    + '<path class="bry-api" d="M23 -40c6 8 6 14 0 17c-6-3-6-9 0-17z"/>'
    + '<path class="bry-tanah" d="M8 -16L26 -22L16 -9z"/><path class="bry-tanah" d="M-24 -16Q-22 0 -4 0Q14 0 16 -16z"/>'
    + '<path class="bry-garis" d="M-19 -11q15 4 30 0" opacity=".5"/></g>';
  const SAMPUL = (cls, deco) => `<rect class="${cls}" x="-18" y="-56" width="36" height="54" rx="4"/><path class="bry-garis" d="M-18 -44l18 9 18-9"/>${deco}`;
  const DUIT_RAYA = SAMPUL('bry-hijau', '<path class="bry-kin" d="M0 -27l7 7-7 7-7-7z"/>');
  const ANGPAU = SAMPUL('bry-merah', '<circle class="bry-kin" cx="0" cy="-20" r="7.5"/><rect class="bry-merah" x="-2.5" y="-22.5" width="5" height="5"/>');
  const LIMAU = '<circle class="bry-oren" cx="-17" cy="-17" r="16"/><circle class="bry-oren" cx="17" cy="-17" r="16"/>'
    + '<path class="ink" d="M17 -33v-4"/><path class="bry-hijau" d="M18 -34q6-8 15-5q-5 8-15 5z"/>'
    + '<circle class="bry-kilat" cx="-23" cy="-23" r="3.2"/><circle class="bry-kilat" cx="11" cy="-23" r="3.2"/>';
  /** A kolam centred on 0,0 (radius about 41). */
  const kolamG = () => {
    let s = '';
    for (let i = 0; i < 8; i++) s += `<ellipse class="bry-merah" cx="0" cy="-27" rx="8" ry="12" transform="rotate(${i * 45})"/>`;
    for (let i = 0; i < 8; i++) s += `<ellipse class="bry-kin" cx="0" cy="-17" rx="5.5" ry="9" transform="rotate(${i * 45 + 22.5})"/>`;
    s += '<circle class="dye" cx="0" cy="0" r="10"/><circle class="bry-b2" cx="0" cy="0" r="4"/>';
    for (let i = 0; i < 8; i++) { const a = ((i * 45 + 22.5) * Math.PI) / 180; s += `<circle class="bry-titik" cx="${(37 * Math.sin(a)).toFixed(1)}" cy="${(-37 * Math.cos(a)).toFixed(1)}" r="3.2"/>`; }
    return s;
  };
  const KOLAM = `<g transform="translate(0 -44)">${kolamG()}</g>`;
  const POKOK = '<rect class="bry-coklat" x="-5" y="-22" width="10" height="10"/><path class="bry-merah" d="M-13 -13h26l-3 13h-20z"/>'
    + '<path class="bry-hijau" d="M0 -58L-36 -18H36z"/><path class="bry-hijau" d="M0 -76L-29 -42H29z"/><path class="bry-hijau" d="M0 -92L-21 -62H21z"/>'
    + '<path class="bry-tali2" d="M-27 -27q27 10 54 -2M-19 -50q19 8 38 -2M-12 -70q12 6 24 -1"/>'
    + [[-18, -23, 1], [16, -26, 2], [-5, -34, 2], [9, -45, 1], [-13, -50, 1], [2, -64, 2], [-8, -74, 1], [8, -78, 2]].map(([x, y, c]) => `<circle class="bry-b${c}" cx="${x}" cy="${y}" r="3.6"/>`).join('')
    + `<path class="bry-kin" d="${star(0, -95, 10, 4.2)}"/>`;
  const HADIAH = (c) => `<rect class="${c}" x="-22" y="-40" width="44" height="40" rx="3"/><rect class="bry-kin" x="-4" y="-40" width="8" height="40"/>`
    + `<rect class="${c}" x="-25" y="-48" width="50" height="10" rx="3"/><rect class="bry-kin" x="-4" y="-48" width="8" height="10"/>`
    + '<path class="bry-kin" d="M0 -48q-15-14-17-3q2 6 17 3zM0 -48q15-14 17-3q-2 6-17 3z"/>';
  const BENDERA = '<path class="ink" d="M-24 0V-98"/><circle class="bry-kin" cx="-24" cy="-100" r="3.4"/>'
    + '<rect class="bry-putih" x="-24" y="-96" width="54" height="36"/><rect class="bry-merah" x="-24" y="-96" width="54" height="18"/>'
    + '<circle class="bry-b3" cx="-14" cy="-87" r="6"/><circle class="bry-b1" cx="-11.6" cy="-87" r="5.3"/>'
    + [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `<circle class="bry-b3" cx="${(-3 + 3.6 * Math.cos(a)).toFixed(1)}" cy="${(-87 + 3.6 * Math.sin(a)).toFixed(1)}" r="1.25"/>`; }).join('');
  const bunga = (cx, cy, r) => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180, c = i % 2 ? 'bry-s2' : 'bry-s1', sx = Math.sin(a), cy0 = Math.cos(a);
      s += `<path class="${c}" d="M${(cx + sx * r * 0.3).toFixed(1)} ${(cy - cy0 * r * 0.3).toFixed(1)}L${(cx + sx * r * 0.82).toFixed(1)} ${(cy - cy0 * r * 0.82).toFixed(1)}"/><circle class="${c}d" cx="${(cx + sx * r).toFixed(1)}" cy="${(cy - cy0 * r).toFixed(1)}" r="2.6"/>`;
    }
    return s + `<circle class="bry-s1d" cx="${cx}" cy="${cy}" r="3"/>`;
  };
  const I = {
    ketupat: { w: 48, h: 68, svg: KETUPAT },
    rendang: { w: 72, h: 40, svg: RENDANG },
    pelita: { w: 58, h: 44, svg: PELITA },
    duitraya: { w: 40, h: 58, svg: DUIT_RAYA },
    angpau: { w: 40, h: 58, svg: ANGPAU },
    limau: { w: 74, h: 42, svg: LIMAU },
    kolam: { w: 88, h: 88, svg: KOLAM },
    pokok: { w: 80, h: 108, svg: POKOK },
    hadiah: { w: 56, h: 60, svg: HADIAH('dye') },
    bendera: { w: 64, h: 104, svg: BENDERA },
    bungaapi: { w: 84, h: 84, svg: bunga(0, -42, 38) },
  };
  /** A thing drawn on its own, fitted to its box (for chips, cards and choice options). */
  const ico = (n, cls, label) => `<svg class="pic-svg${cls ? ' ' + cls : ''}" viewBox="${-I[n].w / 2 - 4} ${-I[n].h - 4} ${I[n].w + 8} ${I[n].h + 8}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${I[n].svg}</svg>`;
  const opt = (n) => ico(n, 'bry-opt', 'Gambar');

  /* ---------- bry-pic: a row of drawn festival things ----------
     cfg: items (names from I above), labels (optional words under each), alt. */
  S.widget('bry-pic', (host, cfg) => {
    const items = (cfg.items || []).filter((n) => I[n]);
    const labels = cfg.labels || null;
    const N = Math.max(1, items.length);
    const base = labels ? 140 : 160, room = labels ? 120 : 140, slot = 320 / N;
    let svg = '';
    items.forEach((n, i) => {
      const o = I[n], x = 10 + slot * (i + 0.5);
      const s = Math.min(1.6, (slot - 16) / o.w, room / o.h);
      if (n !== 'bungaapi' && n !== 'kolam') svg += `<line class="ground" x1="${(x - slot / 2 + 8).toFixed(1)}" y1="${base}" x2="${(x + slot / 2 - 8).toFixed(1)}" y2="${base}"/>`;
      svg += put(o.svg, x.toFixed(1), base, s.toFixed(3));
      if (labels && labels[i]) svg += `<text class="bry-t" x="${x.toFixed(1)}" y="164">${esc(labels[i])}</text>`;
    });
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar')}">${svg}</svg>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  const row = (items, alt, labels) => ({ type: 'bry-pic', items, alt, labels, static: true });

  /** The festival table: each festival with its things (a figure, as HTML). */
  const jadual = () => box(`<div class="bry-jadual">${[
    ['Hari Raya', ['ketupat', 'rendang', 'pelita', 'duitraya'], 'ketupat, rendang, pelita, duit raya'],
    ['Tahun Baru Cina', ['angpau', 'limau'], 'angpau, limau'],
    ['Deepavali', ['pelita', 'kolam'], 'pelita, kolam'],
    ['Krismas', ['pokok', 'hadiah'], 'pokok Krismas, hadiah'],
  ].map(([f, list, words]) => `<div class="bry-sel"><b>${f}</b><div class="bry-ikon${list.length > 3 ? ' four' : ''}">${list.map((n) => ico(n)).join('')}</div><span>${words}</span></div>`).join('')}</div>`);

  /* =========================================================
     People and scenes (viewBox 0 0 340 172)
     ========================================================= */
  const SHORT = 'M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z';
  const LONG = 'M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z';
  /** A person standing on y, like S.PERSON, with more choices: hair 'long', buns, uban (grey hair),
      songkok, tudung (a class for the headscarf), baju (a class for the top), ra and la (the right and
      left arm, as [dx, dy] from the shoulder; down by default). */
  const orang = (x, y, s, o) => {
    const q = o || {}, kk = s || 1;
    const ra = q.ra || [12, 18], la = q.la || [-12, 18];
    const hc = q.uban ? 'bry-uban' : 'dye';
    let head;
    if (q.tudung) head = `<path class="${q.tudung}" d="M-16 -58c0-16 7-24 16-24s16 8 16 24c0 8-4 12-8 14h-16c-4-2-8-6-8-14z"/><ellipse class="paper" cx="0" cy="-61" rx="10" ry="11.5"/>`;
    else {
      head = `<circle class="paper" cx="0" cy="-62" r="13"/><path class="${hc}" d="${q.hair === 'long' ? LONG : SHORT}"/>`;
      if (q.buns) head += `<circle class="${hc}" cx="-12" cy="-77" r="5.5"/><circle class="${hc}" cx="12" cy="-77" r="5.5"/>`;
      if (q.songkok) head += '<path class="bry-hitam" d="M-12.5 -70l1.5 -12h22l1.5 12z"/>';
    }
    return `<g transform="translate(${x} ${y}) scale(${kk})">
      <path class="${q.baju || 'fill'}" d="M-12 -46h24l4 30h-32z"/>
      <path class="ink" d="M12 -42l${ra[0]} ${ra[1]}M-12 -42l${la[0]} ${la[1]}M-7 -16l-4 16M7 -16l4 16"/>
      ${head}
      <circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/>
      <path class="ink" d="M-4 -56q4 3 8 0"/>
    </g>`;
  };
  const GR = (y, x1, x2) => `<line class="ground" x1="${x1 || 10}" y1="${y}" x2="${x2 || 330}" y2="${y}"/>`;
  /** A ketupat hanging on a string from (x, top). */
  const gantung = (x, top, len, s) => `<path class="ink" d="M${x} ${top}v${len}"/>${put(KETUPAT, x, top + len + 66 * s, s)}`;
  /** A red lantern hanging from (x, top). */
  const tanglung = (x, top, len) => { const t = top + len; return `<path class="ink" d="M${x} ${top}v${len}"/><rect class="bry-kin" x="${x - 7}" y="${t}" width="14" height="4" rx="1"/><ellipse class="bry-merah" cx="${x}" cy="${t + 16}" rx="16" ry="12"/><path class="bry-garis" d="M${x} ${t + 4}v24M${x - 8} ${t + 6}q-4 10 0 20M${x + 8} ${t + 6}q4 10 0 20"/><rect class="bry-kin" x="${x - 7}" y="${t + 27}" width="14" height="4" rx="1"/><path class="bry-tali3" d="M${x} ${t + 31}v12"/>`; };
  /** A small hand flag held up at (x, y), flying to the right. */
  const benderaKecil = (x, y) => `<path class="ink" d="M${x} ${y}v-22"/><rect class="bry-putih" x="${x}" y="${y - 22}" width="15" height="10"/><rect class="bry-merah" x="${x}" y="${y - 22}" width="15" height="5"/>`;

  const RAYA = '<circle class="kin" cx="34" cy="30" r="15"/>'
    + '<rect class="fill" x="196" y="44" width="138" height="116"/><path class="dye" d="M186 46L262 10L338 46z"/>'
    + '<rect class="paper" x="250" y="82" width="46" height="78"/><circle class="dot" cx="288" cy="122" r="2"/>'
    + gantung(206, 46, 4, 0.6) + gantung(318, 46, 4, 0.6) + GR(160)
    + orang(62, 160, 1.12, { songkok: true, baju: 'dye' }) + orang(112, 160, 1.08, { tudung: 'bry-tudung', baju: 'dye' })
    + orang(172, 160, 0.85, { hair: 'long', baju: 'dye', ra: [17.4, -6.2] })
    + orang(226, 160, 1.1, { tudung: 'bry-tudung2', baju: 'bry-baju', la: [-14.4, 4.7] }) + orang(272, 160, 1.12, { songkok: true, uban: true, baju: 'bry-baju' })
    + '<circle class="paper" cx="197" cy="119" r="3.4"/>' + put(PELITA, 316, 160, 0.6);
  const TBC = '<rect class="paper" x="138" y="12" width="68" height="48" rx="3"/><rect class="bry-malam" x="142" y="16" width="60" height="40"/><circle class="kin" cx="188" cy="27" r="6"/><path class="ink" d="M172 12v48M138 36h68"/>'
    + tanglung(52, 0, 12) + tanglung(298, 0, 8)
    + orang(112, 150, 1.05, {}) + orang(170, 150, 1.05, { uban: true, ra: [13.7, -5.6] })
    + orang(222, 150, 0.9, { hair: 'long', buns: true, la: [-15.8, -13.6] }) + orang(278, 150, 1, { hair: 'long' })
    + '<rect class="bry-merah" x="191" y="86" width="11" height="15" rx="1.5" transform="rotate(-12 196 93)"/>'
    + '<path class="bry-merah" d="M44 134q2 18 8 22h240q6-4 8-22z"/><ellipse class="paper" cx="172" cy="134" rx="128" ry="16"/>'
    + '<ellipse class="soft" cx="172" cy="133" rx="22" ry="6"/><circle class="bry-oren" cx="164" cy="129" r="5.5"/><circle class="bry-oren" cx="177" cy="129" r="5.5"/><circle class="bry-oren" cx="170" cy="123" r="5.5"/>'
    + '<path class="paper" d="M92 130h24q-2 9-12 9t-12-9z"/><path class="paper" d="M228 130h24q-2 9-12 9t-12-9z"/><path class="bry-garis" d="M120 128l14-6M256 128l14-6"/>'
    + GR(164);
  const DV = '<circle class="kin" cx="306" cy="24" r="11"/><circle class="bry-latar" cx="311" cy="20" r="9.5"/>'
    + [[264, 16], [286, 42], [326, 46], [250, 34]].map(([x, y]) => `<circle class="bry-b2" cx="${x}" cy="${y}" r="1.8"/>`).join('')
    + '<rect class="fill" x="24" y="30" width="210" height="96"/><path class="dye" d="M14 32L129 4L244 32z"/>'
    + '<rect class="paper" x="104" y="60" width="50" height="66"/><circle class="dot" cx="146" cy="96" r="2"/><path class="ink" d="M100 60h58"/>'
    + [102, 111, 120, 129, 138, 147].map((x) => `<path class="bry-hijau" d="M${x} 60l4.5 9 4.5-9z"/>`).join('')
    + '<rect class="paper" x="40" y="46" width="44" height="32"/><path class="ink" d="M62 46v32"/><rect class="paper" x="174" y="46" width="44" height="32"/><path class="ink" d="M196 46v32"/>'
    + '<rect class="soft" x="16" y="126" width="226" height="8"/>' + GR(134)
    + [34, 60, 86, 172, 198, 224].map((x) => put(PELITA, x, 126, 0.6)).join('')
    + `<g transform="translate(129 153) scale(1.05 0.42)">${kolamG()}</g>`
    + orang(292, 134, 1, { la: [-12, -22] });
  const KR = '<rect class="paper" x="236" y="18" width="70" height="56" rx="3"/><rect class="soft" x="240" y="22" width="62" height="48"/><path class="ink" d="M271 18v56M236 46h70"/>'
    + GR(160) + put(POKOK, 110, 160, 1.32) + put(HADIAH('dye'), 56, 160, 0.62) + put(HADIAH('bry-hijau'), 162, 160, 0.52)
    + orang(232, 160, 0.95, { ra: [-4, 12], la: [4, 12] }) + put(HADIAH('bry-merah'), 232, 142, 0.52)
    + orang(294, 160, 0.82, { hair: 'long', la: [-12, -22] });
  const KB = '<rect class="bry-malam" x="8" y="6" width="324" height="112" rx="10"/>'
    + [[24, 76, 34, 42], [62, 62, 28, 56], [214, 70, 34, 48], [254, 84, 30, 34], [290, 66, 30, 52]].map(([x, y, w, h]) => {
      let s = `<rect class="bry-blok" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      for (let yy = y + 8; yy < y + h - 4; yy += 11) for (let xx = x + 6; xx < x + w - 4; xx += 9) s += `<rect class="bry-b2" x="${xx}" y="${yy}" width="3.5" height="4" opacity=".75"/>`;
      return s;
    }).join('')
    + bunga(132, 42, 28) + bunga(226, 34, 22) + bunga(296, 30, 16)
    + GR(160) + put(BENDERA, 40, 160, 1.02)
    + orang(112, 160, 0.9, { hair: 'long', ra: [10, -30] }) + benderaKecil(131.8, 95.2)
    + orang(172, 160, 0.9, { ra: [10, -30] }) + benderaKecil(191.8, 95.2)
    + orang(232, 160, 0.9, { hair: 'long', buns: true, ra: [10, -30] }) + benderaKecil(251.8, 95.2)
    + orang(292, 160, 0.9, { ra: [10, -30] }) + benderaKecil(311.8, 95.2);
  const KAWAN = '<rect class="fill" x="208" y="30" width="126" height="130"/>' + tanglung(271, 0, 2)
    + '<rect class="paper" x="246" y="62" width="50" height="98"/><path class="bry-merah" d="M271 98l10 10-10 10-10-10z"/>'
    + '<rect class="bry-merah" x="228" y="66" width="11" height="72"/><rect class="bry-merah" x="303" y="66" width="11" height="72"/>'
    + [80, 96, 112, 128].map((y) => `<circle class="bry-b2" cx="233.5" cy="${y}" r="2"/><circle class="bry-b2" cx="308.5" cy="${y}" r="2"/>`).join('')
    + GR(160)
    + orang(128, 160, 0.9, { hair: 'long', ra: [14, 2] }) + '<circle class="bry-oren" cx="155" cy="123" r="5.5"/><circle class="bry-oren" cx="166" cy="123" r="5.5"/>'
    + orang(200, 160, 0.9, { hair: 'long', buns: true })
    + '<path class="paper" d="M72 28h76q8 0 8 8v16q0 8-8 8h-24l-6 14-4-14h-42q-8 0-8-8v-16q0-8 8-8z"/><text class="bry-say" x="110" y="51">…</text>';

  S.scene('bry-raya', RAYA);
  S.scene('bry-tbc', TBC);
  S.scene('bry-dv', DV);
  S.scene('bry-kr', KR);
  S.scene('bry-kb', KB);
  S.scene('bry-kawan', KAWAN);

  /* =========================================================
     bry-kad: a festival greeting card
     cfg: mode 'lihat' (tap each festival to see its card; marked once all four are seen),
          'kad' with to (a friend's name) and fest (their festival): choose a picture and a
          greeting, marked on Check; free (Play: choose a friend, a picture and a greeting,
          answered at once); static with fest (one card, nothing to tap).
     A Dengar button on the card reads the greeting aloud in Malay. The line under the card
     says what each tap did.
     ========================================================= */
  const FEST = {
    raya: { nama: 'Hari Raya', en: 'Hari Raya', pic: 'ketupat', ucap: 'Selamat Hari Raya, maaf zahir dan batin', enU: 'Happy Hari Raya, please forgive my mistakes' },
    cina: { nama: 'Tahun Baru Cina', en: 'Chinese New Year', pic: 'limau', ucap: 'Selamat Tahun Baru Cina', enU: 'Happy Chinese New Year' },
    deepavali: { nama: 'Deepavali', en: 'Deepavali', pic: 'kolam', ucap: 'Selamat Hari Deepavali', enU: 'Happy Deepavali' },
    krismas: { nama: 'Krismas', en: 'Christmas', pic: 'pokok', ucap: 'Selamat Hari Krismas', enU: 'Merry Christmas' },
  };
  const FK = ['raya', 'cina', 'deepavali', 'krismas'];
  const PICS = ['ketupat', 'limau', 'kolam', 'pokok'];
  const PNAME = { ketupat: 'ketupat', limau: 'limau', kolam: 'kolam', pokok: 'pokok Krismas' };
  const PEN = { ketupat: 'ketupat', limau: 'mandarin oranges', kolam: 'a kolam', pokok: 'a Christmas tree' };
  const PFEST = { ketupat: 'raya', limau: 'cina', kolam: 'deepavali', pokok: 'krismas' };
  const PIS = (p) => (p === 'limau' ? 'are' : 'is');
  const KAWAN_F = { Siti: 'raya', 'Mei Ling': 'cina', Ravi: 'deepavali', Daniel: 'krismas' };
  const FRIENDS = Object.keys(KAWAN_F);

  S.widget('bry-kad', (host, cfg, ctx) => {
    const stat = !!cfg.static;
    const mode = stat ? 'static' : (cfg.free || ctx.free) ? 'free' : (cfg.mode || 'lihat');
    const want = cfg.fest && FEST[cfg.fest] ? cfg.fest : 'cina';
    const seen = new Set();
    let fest = stat ? want : null, to = mode === 'kad' ? (cfg.to || 'Mei Ling') : null, pc = null, uc = null;
    let marks = null, locked = stat, said = null;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const w = el('div', 'bry-kad');
    const chip = (attr, val, inner, label) => `<button type="button" class="bry-chip" data-${attr}="${esc(val)}"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</button>`;
    let rows = '';
    if (mode === 'lihat') rows = `<div><div class="bry-lab">Perayaan</div><div class="bry-chips">${FK.map((f) => chip('f', f, `${ico(FEST[f].pic)}<span>${FEST[f].nama}</span>`)).join('')}</div></div>`;
    if (mode === 'free') rows = `<div><div class="bry-lab">Untuk siapa?</div><div class="bry-chips four">${FRIENDS.map((n) => chip('k', n, `<span>${n}</span>`)).join('')}</div></div>`;
    if (mode === 'kad' || mode === 'free') {
      rows += `<div><div class="bry-lab">Gambar</div><div class="bry-chips four">${PICS.map((p) => chip('p', p, `${ico(p)}<span>${PNAME[p]}</span>`)).join('')}</div></div>`
        + `<div><div class="bry-lab">Ucapan</div><div class="bry-chips">${FK.map((f) => chip('u', f, `<span>${FEST[f].ucap}</span>`)).join('')}</div></div>`;
    }
    w.innerHTML = `<div class="bry-card"><div class="bry-top"><span class="bry-to"></span><button type="button" class="bry-dengar" aria-label="Dengar ucapan" ${S.canSpeak() ? '' : 'hidden'}>${S.SPEAK_SVG}</button></div><div class="bry-body"><div class="bry-art"></div><div class="bry-msg" aria-live="polite"></div></div></div>`
      + rows + (stat ? '' : '<div class="bry-line" aria-live="polite"></div>');
    host.appendChild(w);
    keepEnter(w, '.bry-chip,.bry-dengar');
    const toEl = w.querySelector('.bry-to'), art = w.querySelector('.bry-art'), msgEl = w.querySelector('.bry-msg'), lineEl = w.querySelector('.bry-line'), dengar = w.querySelector('.bry-dengar');
    const chips = [...w.querySelectorAll('.bry-chip')];
    /** What the card shows now: in lihat and static, the festival's own card; otherwise what she chose. */
    const shown = () => (mode === 'lihat' || mode === 'static' ? (fest ? { p: FEST[fest].pic, u: fest } : { p: null, u: null }) : { p: pc, u: uc });
    function verdict() {
      const f = KAWAN_F[to], pOk = PFEST[pc] === f, uOk = uc === f;
      if (pOk && uOk) return [`Betul. Kad ini sesuai untuk ${to}, kerana ${to} menyambut ${FEST[f].nama}.`, `Yes. This card suits ${to}, who celebrates ${FEST[f].en}.`, true];
      if (uOk) return [`Ucapan ini betul. Tetapi ${PNAME[pc]} untuk ${FEST[PFEST[pc]].nama}, dan ${to} menyambut ${FEST[f].nama}.`, `The greeting is right. But ${PEN[pc]} ${PIS(pc)} for ${FEST[PFEST[pc]].en}, and ${to} celebrates ${FEST[f].en}.`, false];
      if (pOk) return [`Gambar ini betul. Tetapi ucapan ini untuk ${FEST[uc].nama}, dan ${to} menyambut ${FEST[f].nama}.`, `The picture is right. But this greeting is for ${FEST[uc].en}, and ${to} celebrates ${FEST[f].en}.`, false];
      return [`Kad ini untuk perayaan lain. ${to} menyambut ${FEST[f].nama}.`, `This card is for another festival. ${to} celebrates ${FEST[f].en}.`, false];
    }
    function paint() {
      const sh = shown();
      toEl.textContent = to ? `Kepada ${to}` : '';
      art.innerHTML = sh.p ? ico(sh.p, '', `Gambar ${PNAME[sh.p]}`) : '<div class="bry-q" aria-hidden="true">?</div>';
      msgEl.classList.toggle('empty', !sh.u);
      msgEl.textContent = sh.u ? FEST[sh.u].ucap : (mode === 'lihat' ? 'Tekan satu perayaan.' : 'Pilih ucapan.');
      if (dengar) dengar.disabled = !sh.u;
      chips.forEach((b) => {
        const d = b.dataset;
        let on = false;
        if (d.f) { on = d.f === fest; b.classList.toggle('seen', seen.has(d.f) && !on); }
        if (d.k) on = d.k === to;
        if (d.p) on = d.p === pc;
        if (d.u) on = d.u === uc;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', !!marks && on && marks[d.p ? 'p' : 'u'] === 'right' && !d.f && !d.k);
        b.classList.toggle('wrong', !!marks && on && marks[d.p ? 'p' : 'u'] === 'wrong' && !d.f && !d.k);
        b.disabled = locked;
      });
      if (!lineEl) return;
      let ms, en;
      if (said) [ms, en] = said;
      else if (mode === 'lihat') [ms, en] = ['Tekan satu perayaan di bawah kad.', 'Tap a festival under the card.'];
      else if (mode === 'free') [ms, en] = ['Pilih kawan, kemudian buat kad untuknya.', 'Choose a friend, then make a card for them.'];
      else [ms, en] = [`Pilih gambar dan ucapan untuk kad ${k(to)}.`, `Choose a picture and a greeting for ${to}’s card.`];
      lineEl.innerHTML = g(ms, en);
    }
    const sayUcap = (f) => { if (S.pref('readAloud', false)) S.speak(FEST[f].ucap); };
    /** In Play, once a friend, a picture and a greeting are chosen, the line says at once whether they fit. */
    function freeSay(ms, en) {
      if (mode === 'free' && to && pc && uc) { const v = verdict(); said = [v[0], v[1]]; S.sfx(v[2] ? 'ok' : 'no'); return; }
      const need = mode === 'free' && !to ? ['Sekarang pilih kawan.', 'Now choose a friend.'] : !pc ? ['Sekarang pilih gambar.', 'Now choose a picture.'] : !uc ? ['Sekarang pilih ucapan.', 'Now choose a greeting.'] : null;
      said = need ? [`${ms} ${need[0]}`, `${en} ${need[1]}`] : [ms, en];
      S.sfx('tap');
    }
    w.addEventListener('click', (ev) => {
      if (ev.target.closest('.bry-dengar')) { const sh = shown(); if (sh.u) S.speak(FEST[sh.u].ucap); return; }
      const b = ev.target.closest('.bry-chip');
      if (!b || locked) return;
      const d = b.dataset;
      marks = null;
      if (d.f) {
        const first = !seen.has(d.f);
        fest = d.f; seen.add(d.f);
        const F = FEST[fest];
        said = [`Kad ${F.nama}: ${k(F.ucap + '.')}`, `A card for ${F.en}: “${F.enU}.”`];
        if (first && seen.size === FK.length) { said[0] += ' Kamu sudah melihat semua kad.'; said[1] += ' You have seen every card.'; }
        S.sfx('tap'); sayUcap(fest);
      } else if (d.k) {
        to = d.k;
        freeSay(`Kad untuk ${k(to)}. ${to} menyambut ${FEST[KAWAN_F[to]].nama}.`, `A card for ${to}, who celebrates ${FEST[KAWAN_F[to]].en}.`);
      } else if (d.p) {
        pc = d.p;
        freeSay(`Kamu memilih gambar ${k(PNAME[pc])}.`, `You chose ${PEN[pc]}.`);
      } else if (d.u) {
        uc = d.u;
        freeSay(`Kamu memilih ucapan ${k(FEST[uc].ucap + '.')}`, `You chose “${FEST[uc].enU}.”`);
        sayUcap(uc);
      }
      paint(); changed();
    });
    paint();
    return {
      speak: () => {
        if (mode === 'lihat') return FK.map((f) => FEST[f].nama).join(', ');
        if (mode === 'kad') return PICS.map((p) => PNAME[p]).join(', ') + '. ' + FK.map((f) => FEST[f].ucap).join('. ');
        return '';
      },
      ready: () => (mode === 'lihat' ? seen.size >= FK.length : mode === 'kad' ? !!(pc && uc) : true),
      check() {
        if (mode !== 'kad') { if (mode === 'lihat') { said = ['Setiap perayaan ada ucapan selamatnya sendiri.', 'Each festival has its own greeting.']; paint(); } return { ok: true }; }
        const pOk = FEST[want].pic === pc, uOk = uc === want;
        marks = { p: pOk ? 'right' : 'wrong', u: uOk ? 'right' : 'wrong' };
        if (pOk && uOk) { said = [`Kad ini sesuai untuk ${to}.`, `This card suits ${to}.`]; paint(); return { ok: true }; }
        said = ['Lihat pilihan yang bertanda merah.', 'Look at the choices marked in red.'];
        paint();
        if (!pOk) {
          const also = uOk ? ['', ''] : [' Semak ucapan juga.', ' Check the greeting too.'];
          return { ok: false, msg: g(`${cap(PNAME[pc])} untuk ${FEST[PFEST[pc]].nama}. ${to} menyambut ${FEST[want].nama}.${also[0]}`, `${cap(PEN[pc])} ${PIS(pc)} for ${FEST[PFEST[pc]].en}. ${to} celebrates ${FEST[want].en}.${also[1]}`) };
        }
        return { ok: false, msg: g(`Ucapan ini untuk ${FEST[uc].nama}. Ucapan untuk ${to} mesti ada nama perayaannya.`, `This greeting is for ${FEST[uc].en}. The greeting for ${to} must have the name of their festival.`) };
      },
      retry() {
        if (marks) { if (marks.p === 'wrong') pc = null; if (marks.u === 'wrong') uc = null; }
        marks = null; said = null; paint();
      },
      reveal() {
        if (stat) return;
        if (mode === 'lihat') { FK.forEach((f) => seen.add(f)); fest = fest || 'raya'; said = ['Setiap perayaan ada ucapan selamatnya sendiri.', 'Each festival has its own greeting.']; }
        if (mode === 'kad') { pc = FEST[want].pic; uc = want; marks = { p: 'right', u: 'right' }; said = ['Inilah kad yang sesuai.', 'Here is the card that fits.']; }
        paint();
      },
      lock(v) { if (!stat) { locked = !!v; paint(); } },
      destroy() {},
    };
  });

  /* ---------- words her sentences may use ---------- */
  const FESTS = ['raya', 'aidilfitri', 'aidiladha', 'haji', 'cina', 'deepavali', 'krismas', 'kebangsaan', 'vesak', 'wesak', 'ponggal', 'pongal', 'thaipusam', 'tanglung', 'paskah', 'puasa'];
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const LOOK_FILL = g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.');
  const KAD_ASK = (who, fest) => g(`${who} menyambut ${FEST[fest].nama}. Pilih gambar dan ucapan untuk kadnya.`, `${who} celebrates ${FEST[fest].en}. Choose a picture and a greeting for the card.`);

  window.Studio.topic({
    id: 'b-raya', subject: 'malay', title: 'Hari perayaan',
    unit: 'Kosa kata',
    blurb: g('Kenali perayaan di Singapura, benda untuk setiap perayaan dan ucapan selamatnya. Kemudian tulis tentang perayaan kamu dengan pada.',
      'Meet the festivals in Singapore, the things for each one and their greetings. Then write about your own festival with pada.'),
    badge: { name: 'Pakar perayaan', glyph: 'stars' },
    lessons: [
      {
        id: 'perayaan', title: 'Perayaan di Singapura', mins: 5,
        goal: g('Namakan perayaan di Singapura dan benda untuk setiap perayaan.', 'Name the festivals in Singapore and the things for each one.'),
        screens: [
          { type: 'choice', fig: pic('bry-raya', 'Siti dan keluarganya di rumah nenek. Ketupat tergantung di luar rumah. Siti bersalaman dengan nenek.'),
            text: g('Siti dan keluarganya berkunjung ke rumah nenek.', 'Siti and her family visit Grandma’s house.'),
            ask: g('Lihat gambar. Perayaan apakah yang mereka sambut?', 'Look at the picture. Which festival are they celebrating?'),
            options: ['Hari Raya Aidilfitri', 'Tahun Baru Cina', 'Krismas'], answer: 0,
            wrong: { 1: g('Pada Tahun Baru Cina, ada limau dan angpau. Adakah kamu melihat limau dalam gambar?', 'At Chinese New Year there are mandarin oranges and red packets. Can you see oranges in the picture?'),
              2: g('Pada Krismas, ada pokok Krismas. Adakah pokok Krismas dalam gambar?', 'At Christmas there is a Christmas tree. Is there one in the picture?') },
            hint: g('Lihat benda yang tergantung di luar rumah nenek.', 'Look at what hangs outside Grandma’s house.'),
            why: g('Ketupat tergantung di luar rumah. Mereka menyambut Hari Raya Aidilfitri.', 'Ketupat hang outside the house. They are celebrating Hari Raya Aidilfitri.') },
          { type: 'say', title: 'Perayaan di Singapura',
            text: g(`Di Singapura, kita menyambut banyak ${term('perayaan')}. Setiap perayaan ada namanya.`, 'In Singapore we celebrate many festivals. Each festival has a name.'),
            fig: grid([['Hari Raya Aidilfitri', 'disambut oleh orang Islam'], ['Tahun Baru Cina', 'disambut oleh orang Cina'], ['Deepavali', 'disambut oleh orang Hindu'], ['Krismas', 'disambut oleh orang Kristian']]) },
          { type: 'choice', fig: pic('bry-dv', 'Rumah Ravi. Ada pelita di tangga, dan corak cantik di depan pintu.'),
            text: g('Ini rumah Ravi. Ada pelita, dan ada corak cantik di depan pintu.', 'This is Ravi’s home. There are oil lamps, and a pretty pattern in front of the door.'),
            ask: g('Perayaan apakah yang Ravi sambut?', 'Which festival is Ravi celebrating?'),
            options: ['Deepavali', 'Hari Raya Aidilfitri', 'Krismas'], answer: 0, cols: true,
            wrong: { 1: g('Ada pelita pada Hari Raya juga. Tetapi lihat corak di depan pintu.', 'There are oil lamps at Hari Raya too. But look at the pattern in front of the door.'),
              2: g('Pada Krismas, ada pokok Krismas. Tiada pokok Krismas di rumah Ravi.', 'At Christmas there is a Christmas tree. There is none at Ravi’s home.') },
            hint: g('Corak cantik di depan pintu ialah satu petunjuk.', 'The pretty pattern in front of the door is a clue.'),
            why: g(`Corak itu ialah ${term('kolam')}. Ravi menyambut Deepavali, pesta cahaya.`, 'The pattern is a kolam. Ravi is celebrating Deepavali, the festival of lights.') },
          { type: 'choice', ask: g('Gambar manakah untuk Krismas?', 'Which picture is for Christmas?'),
            options: [opt('pokok'), opt('ketupat'), opt('limau')], answer: 0,
            wrong: { 1: g('Ini ketupat. Ketupat untuk Hari Raya.', 'This is ketupat. Ketupat is for Hari Raya.'),
              2: g('Ini limau. Limau untuk Tahun Baru Cina.', 'These are mandarin oranges. They are for Chinese New Year.') },
            hint: g('Namakan setiap gambar dahulu. Dua daripada gambar ini untuk perayaan lain.', 'Name each picture first. Two of them are for other festivals.'),
            why: g('Pokok Krismas untuk Krismas. Ada bintang di atasnya.', 'The Christmas tree is for Christmas. It has a star on top.') },
          { type: 'say', title: 'Benda untuk setiap perayaan',
            text: g('Setiap perayaan ada benda yang istimewa. Pelita ada pada Hari Raya dan Deepavali.', 'Each festival has special things. Oil lamps are lit at both Hari Raya and Deepavali.'),
            fig: jadual() },
          { type: 'sort', ask: g('Benda ini untuk Hari Raya atau Tahun Baru Cina?', 'Is this for Hari Raya or Chinese New Year?'), bins: ['Hari Raya', 'Tahun Baru Cina'],
            items: [['ketupat', 0], ['angpau', 1], ['duit raya', 0], ['limau', 1], ['rendang', 0]],
            hint: g('Duit raya dan angpau hampir sama. Baca perkataan duit raya sekali lagi.', 'Duit raya and angpau are nearly the same. Read the words duit raya again.'),
            why: g('Ketupat, rendang dan duit raya untuk Hari Raya. Angpau dan limau untuk Tahun Baru Cina.', 'Ketupat, rendang and duit raya are for Hari Raya. Angpau and mandarin oranges are for Chinese New Year.') },
          { type: 'choice', fig: pic('bry-tbc', 'Keluarga Mei Ling makan malam bersama. Datuk memberikan sampul merah kepada Mei Ling.'),
            text: g('Pada Tahun Baru Cina, datuk memberikan sampul merah kepada Mei Ling.', 'At Chinese New Year, Grandpa gives Mei Ling a red packet.'),
            ask: WHICH,
            options: ['Mei Ling mendapat angpau.', 'Mei Ling mendapat duit raya.', 'Mei Ling mendapat red packet.'], answer: 0,
            wrong: { 1: g('Duit raya diberi pada Hari Raya. Mei Ling menyambut Tahun Baru Cina.', 'Duit raya is given at Hari Raya. Mei Ling is celebrating Chinese New Year.'),
              2: g('Red packet ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.', 'Red packet is English. In a Malay sentence, use the Malay word.') },
            hint: g('Perayaan apakah ini? Apakah nama sampul merah pada perayaan itu?', 'Which festival is this? What is the red packet called at that festival?'),
            why: g('Mei Ling mendapat angpau. Angpau untuk Tahun Baru Cina, dan duit raya untuk Hari Raya.', 'Angpau is for Chinese New Year, and duit raya is for Hari Raya.') },
          { type: 'choice', fig: pic('bry-kb', 'Bunga api di langit. Ada bendera Singapura, dan empat orang budak memegang bendera kecil.'),
            text: g('Pada bulan Ogos, semua orang Singapura menyambut hari istimewa ini bersama.', 'In August, everyone in Singapore celebrates this special day together.'),
            ask: g('Apakah nama hari istimewa ini?', 'What is this special day called?'),
            options: ['Hari Kebangsaan', 'Hari Guru', 'Hari Raya Aidilfitri'], answer: 0,
            wrong: { 1: g('Hari Guru disambut pada bulan September, untuk guru kita.', 'Teachers’ Day is in September, for our teachers.'),
              2: g('Hari Raya Aidilfitri disambut oleh orang Islam. Hari istimewa ini untuk semua orang Singapura.', 'Hari Raya is celebrated by Muslims. This day is for everyone in Singapore.') },
            hint: g('Lihat bendera dalam gambar. Ingat bulan Ogos dalam topik Hari, bulan dan waktu.', 'Look at the flag in the picture. Remember August from the topic on days and months.'),
            why: g(`${term('Hari Kebangsaan')} ialah hari jadi Singapura. Kita menyambutnya pada bulan Ogos.`, 'National Day is Singapore’s birthday. We celebrate it in August.') },
          { type: 'multi', ask: g('Benda manakah untuk Hari Kebangsaan? Pilih dua.', 'Which things are for National Day? Choose two.'),
            options: ['bendera Singapura', 'bunga api', 'angpau'], answers: [0, 1],
            hint: g('Fikirkan gambar Hari Kebangsaan tadi.', 'Think of the National Day picture just now.'),
            why: g('Pada Hari Kebangsaan, kita melihat bendera Singapura dan bunga api. Angpau untuk Tahun Baru Cina.', 'On National Day we see the Singapore flag and fireworks. Angpau is for Chinese New Year.') },
        ],
        takeaways: [
          g('Di Singapura, kita menyambut Hari Raya Aidilfitri, Tahun Baru Cina, Deepavali dan Krismas.', 'In Singapore we celebrate Hari Raya Aidilfitri, Chinese New Year, Deepavali and Christmas.'),
          g('Ketupat dan duit raya untuk Hari Raya. Angpau dan limau untuk Tahun Baru Cina.', 'Ketupat and duit raya are for Hari Raya. Angpau and mandarin oranges are for Chinese New Year.'),
          g('Pelita dan kolam untuk Deepavali. Pokok Krismas untuk Krismas. Semua orang Singapura menyambut Hari Kebangsaan.', 'Oil lamps and a kolam are for Deepavali. A Christmas tree is for Christmas. Everyone in Singapore celebrates National Day.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: namakan dua perayaan, dan satu benda untuk setiap perayaan.', 'In your own words: name two festivals and one thing for each.'),
          ref: g('Ketupat untuk Hari Raya. Angpau untuk Tahun Baru Cina.', 'Ketupat is for Hari Raya. Angpau is for Chinese New Year.') },
      },
      {
        id: 'ucapan', title: 'Ucapan selamat', mins: 5,
        goal: g('Pilih ucapan selamat yang betul untuk setiap perayaan.', 'Choose the right greeting for each festival.'),
        screens: [
          { type: 'widget', text: g('Kita menghantar kad kepada orang yang menyambut perayaan.', 'We send cards to people who celebrate a festival.'),
            ask: g('Tekan setiap perayaan. Lihat kadnya, dan tekan butang untuk mendengar ucapannya.', 'Tap each festival. Look at its card, and tap the button to hear its greeting.'),
            widget: { type: 'bry-kad', mode: 'lihat' },
            why: g('Setiap perayaan ada ucapan selamatnya sendiri.', 'Each festival has its own greeting.') },
          { type: 'say', title: 'Ucapan selamat',
            text: g(`Kita memberi ${term('ucapan selamat')} kepada orang yang menyambut perayaan. Ucapan itu bermula dengan Selamat.`, 'We give greetings to people who celebrate a festival. The greeting starts with Selamat.'),
            fig: grid([['Hari Raya', 'Selamat Hari Raya'], ['Tahun Baru Cina', 'Selamat Tahun Baru Cina'], ['Deepavali', 'Selamat Hari Deepavali'], ['Krismas', 'Selamat Hari Krismas']]) },
          { type: 'choice', fig: pic('bry-raya', 'Siti bersalaman dengan nenek di depan rumah nenek. Ketupat tergantung di luar rumah.'),
            text: g('Hari ini Hari Raya. Siti bersalaman dengan nenek.', 'Today is Hari Raya. Siti shakes hands with Grandma.'),
            ask: g('Apakah ucapan Siti kepada nenek?', 'What does Siti say to Grandma?'),
            options: ['Selamat Hari Raya.', 'Selamat Tahun Baru Cina.', 'Selamat Hari Krismas.'], answer: 0,
            wrong: { 1: g('Ucapan ini untuk Tahun Baru Cina. Lihat benda yang tergantung di luar rumah nenek.', 'This greeting is for Chinese New Year. Look at what hangs outside Grandma’s house.'),
              2: g('Ucapan ini untuk Krismas. Baca semula: hari ini perayaan apa?', 'This greeting is for Christmas. Read again: which festival is it today?') },
            hint: g('Ucapan itu mesti ada nama perayaan yang betul.', 'The greeting must have the right festival’s name.'),
            why: g('Selamat Hari Raya. Ucapan ini ada nama perayaan yang Siti sambut.', 'This greeting has the name of the festival Siti is celebrating.') },
          { type: 'widget', ask: KAD_ASK('Mei Ling', 'cina'),
            widget: { type: 'bry-kad', mode: 'kad', to: 'Mei Ling', fest: 'cina' },
            hint: g('Fikirkan benda dan nama untuk Tahun Baru Cina.', 'Think of the things and the name for Chinese New Year.'),
            why: g('Limau untuk Tahun Baru Cina. Ucapannya ialah Selamat Tahun Baru Cina.', 'Mandarin oranges are for Chinese New Year. The greeting is Selamat Tahun Baru Cina.') },
          { type: 'say', title: 'Maaf zahir dan batin',
            text: g(`Pada Hari Raya, kita juga berkata ${term('maaf zahir dan batin')}. Kita meminta maaf kepada keluarga dan kawan.`, 'At Hari Raya we also say maaf zahir dan batin. We ask our family and friends to forgive us.'),
            fig: line(`Selamat Hari Raya, ${hl('maaf zahir dan batin')}.`) },
          { type: 'widget', ask: g('Susun ucapan Siti kepada datuk pada Hari Raya.', 'Put Siti’s Hari Raya greeting to Grandpa in order.'),
            widget: { type: 'build', words: ['Selamat', 'Hari Raya', ',', 'maaf', 'zahir', 'dan', 'batin', '.'], extra: ['Krismas'],
              hint: g('Mulakan dengan Selamat, kemudian nama perayaan.', 'Start with Selamat, then the festival’s name.'),
              wrong: { Krismas: g('Krismas ialah perayaan lain. Ini ucapan untuk Hari Raya.', 'Christmas is another festival. This greeting is for Hari Raya.') } },
            why: g('Selamat Hari Raya, maaf zahir dan batin. Ada koma selepas Hari Raya.', 'There is a comma after Hari Raya.') },
          { type: 'fill', fig: pic('bry-kr', 'Daniel memegang hadiah di sebelah pokok Krismas. Ada hadiah di bawah pokok.'),
            text: g('Siti menulis kad untuk kawannya, Daniel.', 'Siti writes a card for her friend Daniel.'),
            template: 'Selamat Hari {0}, Daniel.', bank: ['Krismas', 'Raya', 'Deepavali'], answers: ['Krismas'],
            ask: LOOK_FILL,
            wrong: { Raya: g('Hari Raya ialah perayaan Siti. Kad ini untuk perayaan Daniel.', 'Hari Raya is Siti’s festival. This card is for Daniel’s festival.'),
              Deepavali: g('Pada Deepavali, ada pelita dan kolam. Lihat benda di rumah Daniel.', 'At Deepavali there are oil lamps and a kolam. Look at what is in Daniel’s home.') },
            hint: g('Lihat gambar rumah Daniel. Perayaan apakah itu?', 'Look at Daniel’s home. Which festival is it?'),
            why: g('Selamat Hari Krismas, Daniel. Daniel menyambut Krismas.', 'Daniel celebrates Christmas.') },
          { type: 'choice', fig: pic('bry-kawan', 'Siti di depan rumah Mei Ling. Siti memegang dua biji limau. Ada tanglung merah di pintu.'),
            text: g('Siti menyambut Hari Raya. Mei Ling menyambut Tahun Baru Cina.', 'Siti celebrates Hari Raya. Mei Ling celebrates Chinese New Year.'),
            ask: g('Hari ini Tahun Baru Cina. Siti berkunjung ke rumah Mei Ling. Apakah ucapan Siti?', 'Today is Chinese New Year. Siti visits Mei Ling. What does Siti say?'),
            options: ['Selamat Tahun Baru Cina, Mei Ling.', 'Selamat Hari Raya, Mei Ling.', 'Selamat Hari Deepavali, Mei Ling.'], answer: 0,
            wrong: { 1: g('Hari Raya ialah perayaan Siti. Siapakah yang menyambut perayaan hari ini?', 'Hari Raya is Siti’s festival. Who is celebrating today?'),
              2: g('Deepavali disambut oleh orang Hindu. Mei Ling menyambut perayaan lain.', 'Deepavali is celebrated by Hindus. Mei Ling celebrates another festival.') },
            hint: g('Ucapan itu untuk perayaan orang yang kita kunjungi.', 'The greeting is for the festival of the person we visit.'),
            why: g('Kita memberi ucapan untuk perayaan kawan kita. Siti berkata, “Selamat Tahun Baru Cina, Mei Ling.”', 'We greet friends for their festival.') },
          { type: 'write', fig: row(['pelita', 'kolam'], 'Pelita dan kolam', ['pelita', 'kolam']),
            text: g('Kawan kamu, Devi, menyambut Deepavali.', 'Your friend Devi celebrates Deepavali.'),
            ask: g('Tulis ucapan selamat untuk Devi.', 'Write a greeting for Devi.'),
            min: 3, need: ['selamat', 'deepavali'],
            needMsg: g('Mulakan dengan Selamat, dan tulis nama perayaan Devi.', 'Start with Selamat, and write the name of Devi’s festival.'),
            endMsg: END, example: 'Selamat Hari Deepavali, Devi.',
            hint: g('Ucapan bermula dengan Selamat. Kemudian tulis nama perayaan.', 'A greeting starts with Selamat. Then write the festival’s name.'),
            why: g('Selamat Hari Deepavali, Devi. Ucapan ada Selamat dan nama perayaan.', 'A greeting has Selamat and the festival’s name.') },
        ],
        takeaways: [
          g('Ucapan selamat bermula dengan Selamat dan nama perayaan: Selamat Hari Deepavali.', 'A greeting starts with Selamat and the festival’s name.'),
          g('Pada Hari Raya, kita berkata Selamat Hari Raya, maaf zahir dan batin.', 'At Hari Raya we say Selamat Hari Raya, maaf zahir dan batin.'),
          g('Kita memberi ucapan untuk perayaan kawan kita, bukan untuk perayaan kita sendiri.', 'We greet friends for their festival, not for our own.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah ucapan untuk Tahun Baru Cina, dan untuk Krismas?', 'In your own words: what is the greeting for Chinese New Year, and for Christmas?'),
          ref: g('Selamat Tahun Baru Cina. Selamat Hari Krismas.', 'Happy Chinese New Year. Merry Christmas.') },
      },
      {
        id: 'lakukan', title: 'Apa yang kita lakukan', mins: 5,
        goal: g('Katakan apa yang keluarga lakukan pada hari perayaan, dan hormati perayaan kawan.', 'Say what families do on festival days, and respect friends’ festivals.'),
        screens: [
          { type: 'choice', fig: pic('bry-raya', 'Siti bersalaman dengan nenek. Datuk berdiri di pintu. Ada pelita di lantai.'),
            ask: g('Lihat gambar. Apakah yang Siti lakukan?', 'Look at the picture. What is Siti doing?'),
            options: ['Siti bersalaman dengan nenek.', 'Siti memasang pelita di pintu.', 'Siti makan ketupat bersama datuk.'], answer: 0,
            wrong: { 1: g('Pelita itu ada di lantai, dekat datuk. Lihat tangan Siti.', 'The lamp is on the floor, near Grandpa. Look at Siti’s hand.'),
              2: g('Ketupat itu tergantung di luar rumah. Siti tidak makan. Lihat tangan Siti.', 'The ketupat hang outside the house. Siti is not eating. Look at Siti’s hand.') },
            hint: g('Lihat tangan Siti dan tangan nenek.', 'Look at Siti’s hand and Grandma’s hand.'),
            why: g(`Siti ${term('bersalaman')} dengan nenek. Kita bersalaman dengan orang tua pada Hari Raya.`, 'Siti shakes hands with Grandma. We shake hands with older people at Hari Raya.') },
          { type: 'say', title: 'Apa yang kita lakukan',
            text: g('Pada hari perayaan, keluarga melakukan banyak perkara bersama.', 'On festival days, families do many things together.'),
            fig: grid([['berkunjung', 'ke rumah datuk dan nenek'], ['bersalaman', 'dengan orang tua'], ['memakai', 'baju baru'], ['memasang', 'pelita'], ['makan', 'bersama keluarga'], ['memberi', 'duit raya, angpau atau hadiah']]) },
          { type: 'fill', fig: pic('bry-tbc', 'Keluarga Mei Ling di meja makan. Ada limau dan mangkuk di atas meja.'),
            text: g('Ini malam sebelum Tahun Baru Cina.', 'It is the night before Chinese New Year.'),
            template: 'Keluarga Mei Ling {0} malam bersama.', bank: ['makan', 'memasang', 'memakai'], answers: ['makan'],
            ask: LOOK_FILL,
            wrong: { memasang: g('Kita memasang pelita atau lampu. Apakah yang keluarga itu lakukan di meja?', 'We light lamps. What is the family doing at the table?'),
              memakai: g('Kita memakai baju. Apakah yang keluarga itu lakukan di meja?', 'We wear clothes. What is the family doing at the table?') },
            hint: g('Lihat apa yang ada di atas meja.', 'Look at what is on the table.'),
            why: g('Keluarga Mei Ling makan malam bersama pada malam sebelum Tahun Baru Cina.', 'Mei Ling’s family has dinner together on the night before Chinese New Year.') },
          { type: 'choice', fig: pic('bry-dv', 'Rumah Ravi pada Deepavali. Ada enam pelita di tangga.'),
            ask: WHICH,
            options: ['Ravi memasang pelita di depan rumah.', 'Ravi memakai pelita di depan rumah.', 'Ravi memasang lamp di depan rumah.'], answer: 0,
            wrong: { 1: g('Kita memakai baju atau kasut. Untuk pelita, kita menggunakan kata kerja lain.', 'We wear clothes or shoes. A pelita takes a different doing word.'),
              2: g('Lamp ialah perkataan Inggeris. Apakah nama Melayunya?', 'Lamp is English. What is its Malay name?') },
            hint: g('Semak kata kerja dan nama benda itu.', 'Check the doing word and the name of the thing.'),
            why: g('Ravi memasang pelita di depan rumah. Kita memasang pelita, dan kita memakai baju.', 'We light (memasang) a pelita, and we wear (memakai) clothes.') },
          { type: 'choice', text: g('Pada Hari Raya, keluarga Siti pergi ke rumah datuk dan nenek.', 'At Hari Raya, Siti’s family goes to Grandpa and Grandma’s house.'),
            ask: WHICH,
            options: ['Kami berkunjung ke rumah nenek.', 'Kami berkunjung di rumah nenek.', 'Kami berkunjung dari rumah nenek.'], answer: 0,
            wrong: { 1: g('Di untuk tempat kita berada. Keluarga Siti sedang menuju rumah itu.', 'Di is for where we are. Siti’s family is on the way to that house.'),
              2: g('Dari untuk tempat kita bermula. Mereka sedang menuju rumah nenek.', 'Dari is for the place we start from. They are on the way to Grandma’s house.') },
            hint: g('Adakah keluarga Siti berada di rumah itu, atau sedang menuju rumah itu?', 'Is Siti’s family at that house, or on the way to it?'),
            why: g('Kami berkunjung ke rumah nenek. Ke untuk tempat yang kita tuju, seperti dalam topik Kata sendi nama.', 'Ke is for the place we go to, as in the topic on where words.') },
          { type: 'say', title: 'Menghormati kawan', fig: pic('bry-kawan', 'Siti berkunjung ke rumah Mei Ling pada Tahun Baru Cina. Siti memegang dua biji limau.'),
            text: g(`Kawan kita mungkin menyambut perayaan yang lain. Kita ${term('menghormati')} perayaan mereka, dan memberi ucapan selamat.`, 'Our friends may celebrate a different festival. We respect their festival, and greet them.') },
          { type: 'choice', fig: row(['ketupat', 'rendang'], 'Ketupat dan rendang'),
            text: g('Pada Hari Raya, keluarga Siti mengadakan rumah terbuka. Mereka menjemput kawan ke rumah.', 'At Hari Raya, Siti’s family holds an open house. They invite friends over.'),
            ask: g('Siapakah yang boleh datang?', 'Who can come?'),
            options: ['Semua kawan Siti boleh datang.', 'Kawan yang menyambut Hari Raya sahaja boleh datang.', 'Keluarga Siti sahaja boleh datang.'], answer: 0,
            wrong: { 1: g('Fikirkan maksud rumah terbuka. Pintunya terbuka untuk siapa?', 'Think about what an open house means. Its door is open to whom?'),
              2: g('Keluarga Siti menjemput kawan juga. Baca ayat itu sekali lagi.', 'Siti’s family invites friends too. Read the sentence again.') },
            hint: g('Rumah terbuka bermaksud pintu rumah terbuka untuk tetamu.', 'An open house means the door is open to guests.'),
            why: g('Semua kawan Siti boleh datang. Kawan boleh menyambut perayaan bersama kita, walaupun perayaan itu bukan perayaan mereka.', 'All Siti’s friends can come. Friends can celebrate with us, even when it is not their festival.') },
          { type: 'multi', fig: pic('bry-kr', 'Daniel memegang hadiah di sebelah pokok Krismas. Ada hadiah di bawah pokok.'),
            ask: g('Lihat gambar. Apakah yang keluarga Daniel lakukan pada Krismas? Pilih dua.', 'Look at the picture. What does Daniel’s family do at Christmas? Choose two.'),
            options: ['menghias pokok Krismas', 'memberi hadiah', 'memberi duit raya'], answers: [0, 1],
            hint: g('Lihat pokok, dan kotak di bawahnya.', 'Look at the tree, and the boxes under it.'),
            why: g('Keluarga Daniel menghias pokok Krismas dan memberi hadiah. Duit raya untuk Hari Raya.', 'Daniel’s family decorates a Christmas tree and gives presents. Duit raya is for Hari Raya.') },
          { type: 'write', fig: row(['pokok', 'hadiah'], 'Pokok Krismas dan hadiah', ['pokok Krismas', 'hadiah']),
            ask: g('Tulis satu ayat tentang apa yang Daniel lakukan pada Krismas.', 'Write a sentence about what Daniel does at Christmas.'),
            min: 4, need: ['daniel', ['hadiah', 'pokok', 'krismas']],
            needMsg: g('Mulakan dengan Daniel, dan tulis tentang pokok Krismas atau hadiah.', 'Start with Daniel, and write about the Christmas tree or presents.'),
            endMsg: END, example: 'Daniel memberi hadiah kepada adiknya.',
            hint: g('Siapa? Daniel. Buat apa? Lihat gambar.', 'Who? Daniel. Doing what? Look at the picture.'),
            why: g('Ayat yang baik ada siapa dan buat apa: Daniel memberi hadiah.', 'A good sentence has who and what they do.') },
        ],
        takeaways: [
          g('Pada hari perayaan, kita berkunjung ke rumah datuk dan nenek, bersalaman dan makan bersama.', 'On festival days we visit Grandpa and Grandma, shake hands and eat together.'),
          g('Kita memasang pelita, dan kita memakai baju baru.', 'We light (memasang) lamps, and we wear (memakai) new clothes.'),
          g('Kita menghormati perayaan kawan, dan memberi ucapan selamat kepada mereka.', 'We respect our friends’ festivals, and greet them.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang keluarga lakukan pada hari perayaan?', 'In your own words: what do families do on festival days?'),
          ref: g('Kami berkunjung ke rumah datuk dan nenek, bersalaman, memakai baju baru dan makan bersama.', 'We visit Grandpa and Grandma, shake hands, wear new clothes and eat together.') },
      },
      {
        id: 'saya', title: 'Perayaan saya', mins: 5, storyTitle: 'Perayaan saya',
        goal: g('Tulis ayat tentang perayaan kamu dengan pada.', 'Write a sentence about your festival with pada.'),
        screens: [
          { type: 'choice', fig: pic('bry-raya', 'Keluarga Siti di rumah nenek pada Hari Raya. Ketupat tergantung di luar rumah.'),
            text: g('Siti berkata, “Kami makan ketupat pada Hari Raya.”', 'Siti says, “We eat ketupat at Hari Raya.”'),
            ask: g('Bilakah keluarga Siti makan ketupat?', 'When does Siti’s family eat ketupat?'),
            options: ['pada Hari Raya', 'di rumah nenek', 'bersama datuk'], answer: 0,
            wrong: { 1: g('Di rumah nenek memberitahu tempat. Bilakah bertanya tentang masa.', 'Di rumah nenek tells a place. Bilakah asks about a time.'),
              2: g('Bersama datuk memberitahu dengan siapa. Bilakah bertanya tentang masa.', 'Bersama datuk tells who with. Bilakah asks about a time.') },
            hint: g('Bilakah bertanya tentang masa. Cari masa dalam ayat Siti.', 'Bilakah asks about a time. Find the time in Siti’s sentence.'),
            why: g('Pada Hari Raya memberitahu masa. Hari Raya ialah satu masa.', 'Pada Hari Raya tells the time. Hari Raya is a time.') },
          { type: 'say', title: 'Pada untuk masa',
            text: g(`Hari perayaan ialah satu masa. Kita menggunakan ${term('pada')} sebelum masa: pada Hari Raya, pada Krismas.`, 'A festival day is a time. We use pada before a time: pada Hari Raya, pada Krismas.'),
            fig: parts([['siapa', 'Kami'], ['buat apa', 'makan ketupat'], ['bila', 'pada Hari Raya', true]]) },
          { type: 'fill', fig: pic('bry-dv', 'Rumah Ravi pada Deepavali. Ada pelita di tangga dan kolam di depan pintu.'),
            template: 'Ravi memasang pelita {0} Deepavali.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
            ask: LOOK_FILL,
            wrong: { di: g('Di untuk tempat, seperti di rumah. Deepavali bukan tempat.', 'Di is for a place, like di rumah. Deepavali is not a place.'),
              ke: g('Ke untuk tempat yang kita tuju. Deepavali bukan tempat.', 'Ke is for a place we go to. Deepavali is not a place.') },
            hint: g('Adakah Deepavali satu tempat, atau satu masa?', 'Is Deepavali a place, or a time?'),
            why: g('Ravi memasang pelita pada Deepavali. Pada untuk masa.', 'Pada is for a time.') },
          { type: 'choice', fig: pic('bry-tbc', 'Datuk memberikan angpau kepada Mei Ling pada Tahun Baru Cina.'),
            ask: WHICH,
            options: ['Mei Ling mendapat angpau pada Tahun Baru Cina.', 'Mei Ling mendapat angpau di Tahun Baru Cina.', 'Mei Ling mendapat angpau ke Tahun Baru Cina.'], answer: 0,
            wrong: { 1: g('Di untuk tempat. Tahun Baru Cina ialah masa.', 'Di is for a place. Chinese New Year is a time.'),
              2: g('Ke untuk tempat yang kita tuju. Tahun Baru Cina bukan tempat.', 'Ke is for a place we go to. Chinese New Year is not a place.') },
            hint: g('Lihat perkataan sebelum Tahun Baru Cina.', 'Look at the word before Tahun Baru Cina.'),
            why: g('Mei Ling mendapat angpau pada Tahun Baru Cina. Pada untuk masa.', 'Pada is for a time.') },
          { type: 'widget', fig: pic('bry-kr', 'Daniel memegang hadiah di sebelah pokok Krismas.'),
            ask: g('Susun perkataan untuk bercerita tentang gambar.', 'Put the words in order to tell about the picture.'),
            widget: { type: 'build', words: ['Daniel', 'mendapat', 'hadiah', 'pada', 'Krismas', '.'], extra: ['di'],
              hint: g('Mulakan dengan siapa. Masa datang di hujung ayat.', 'Start with who. The time comes at the end.'),
              wrong: { di: g('Di untuk tempat. Krismas ialah masa.', 'Di is for a place. Christmas is a time.') } },
            why: g('Daniel mendapat hadiah pada Krismas.', 'Daniel gets a present at Christmas.') },
          { type: 'say', title: 'Perayaan dan bulan',
            text: g('Kita menggunakan pada dengan nama bulan juga. Krismas disambut pada bulan Disember.', 'We use pada with months too. Christmas is in December.'),
            fig: grid([['Tahun Baru Cina', 'Januari atau Februari'], ['Hari Kebangsaan', 'Ogos'], ['Deepavali', 'Oktober atau November'], ['Krismas', 'Disember']]) },
          { type: 'fill', template: 'Krismas disambut pada bulan {0}.', bank: ['Disember', 'Ogos', 'disember'], answers: ['Disember'],
            ask: FILL,
            wrong: { Ogos: g('Hari Kebangsaan disambut pada bulan Ogos. Bila pula Krismas?', 'National Day is in August. When is Christmas?'),
              disember: g('Nama bulan ialah kata nama khas. Lihat huruf pertama.', 'A month’s name is a proper noun. Look at the first letter.') },
            hint: g('Ingat jadual bulan tadi, dan huruf pertama nama bulan.', 'Remember the month table just now, and the first letter of a month.'),
            why: g('Krismas disambut pada bulan Disember. Nama bulan bermula dengan huruf besar.', 'A month’s name starts with a capital letter.') },
          { type: 'write', story: true,
            ask: g('Perayaan apakah yang kamu sambut? Habiskan ayat ini.', 'Which festival do you celebrate? Finish this sentence.'),
            starter: 'Perayaan saya ialah', min: 1, need: [FESTS],
            needMsg: g('Tulis nama satu perayaan, contohnya Hari Raya atau Hari Kebangsaan.', 'Write the name of a festival, for example Hari Raya or Hari Kebangsaan.'),
            endMsg: END, example: 'Perayaan saya ialah Hari Raya.',
            hint: g('Tulis nama perayaan yang keluarga kamu sambut.', 'Write the name of a festival your family celebrates.'),
            hint2: g('Semua orang Singapura menyambut Hari Kebangsaan. Kamu boleh menulis perayaan itu juga.', 'Everyone in Singapore celebrates National Day. You can write that festival too.'),
            why: g('Nama perayaan bermula dengan huruf besar, dan ayat berakhir dengan noktah.', 'A festival’s name starts with a capital letter, and the sentence ends with a full stop.') },
          { type: 'write', story: true,
            ask: g('Tulis satu ayat tentang apa yang kamu lakukan pada perayaan kamu. Gunakan pada.', 'Write one sentence about what you do at your festival. Use pada.'),
            min: 4, need: ['pada', FESTS],
            needMsg: g('Gunakan pada, dan nama perayaan kamu.', 'Use pada and the name of your festival.'),
            endMsg: END, example: 'Saya memakai baju baru pada Hari Raya.',
            hint: g('Siapa, buat apa, kemudian pada dan nama perayaan.', 'Who, what they do, then pada and the festival’s name.'),
            why: g('Pada datang sebelum nama perayaan, kerana perayaan ialah masa.', 'Pada comes before the festival’s name, because a festival is a time.') },
        ],
        takeaways: [
          g('Kita menggunakan pada sebelum nama perayaan: pada Hari Raya, pada Deepavali.', 'We use pada before the name of a festival.'),
          g('Di untuk tempat, dan pada untuk masa: di rumah nenek, pada Hari Raya.', 'Di is for a place, and pada is for a time.'),
          g('Nama perayaan dan nama bulan bermula dengan huruf besar.', 'The names of festivals and months start with a capital letter.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: mengapakah kita berkata pada Hari Raya, bukan di Hari Raya?', 'In your own words: why do we say pada Hari Raya, not di Hari Raya?'),
          ref: g('Hari Raya ialah masa, bukan tempat. Kita menggunakan pada untuk masa, dan di untuk tempat.', 'Hari Raya is a time, not a place. We use pada for a time, and di for a place.') },
      },
    ],
    keyIdeas: [
      { id: 'nama', text: g('Di Singapura, kita menyambut Hari Raya Aidilfitri, Tahun Baru Cina, Deepavali dan Krismas. Semua orang Singapura menyambut Hari Kebangsaan.', 'In Singapore we celebrate Hari Raya Aidilfitri, Chinese New Year, Deepavali and Christmas. Everyone in Singapore celebrates National Day.'),
        say: g('Namakan empat perayaan di Singapura.', 'Name four festivals in Singapore.') },
      { id: 'benda', text: g('Ketupat dan duit raya untuk Hari Raya. Angpau dan limau untuk Tahun Baru Cina. Pelita dan kolam untuk Deepavali. Pokok Krismas dan hadiah untuk Krismas.', 'Ketupat and duit raya are for Hari Raya; angpau and mandarin oranges for Chinese New Year; oil lamps and a kolam for Deepavali; a tree and presents for Christmas.'),
        say: g('Apakah beza antara duit raya dan angpau?', 'What is the difference between duit raya and angpau?'), fig: jadual() },
      { id: 'ucapan', text: g('Ucapan selamat bermula dengan Selamat dan nama perayaan: Selamat Tahun Baru Cina, Selamat Hari Deepavali, Selamat Hari Krismas.', 'A greeting starts with Selamat and the festival’s name.'),
        say: g('Apakah ucapan untuk Deepavali?', 'What is the greeting for Deepavali?'), fig: { type: 'bry-kad', fest: 'deepavali' } },
      { id: 'maaf', text: g('Pada Hari Raya, kita berkata Selamat Hari Raya, maaf zahir dan batin. Kita meminta maaf kepada keluarga dan kawan.', 'At Hari Raya we say Selamat Hari Raya, maaf zahir dan batin, and ask family and friends to forgive us.'),
        say: g('Apakah yang kita katakan kepada nenek pada Hari Raya?', 'What do we say to Grandma at Hari Raya?') },
      { id: 'lakukan', text: g('Pada hari perayaan, kita berkunjung ke rumah datuk dan nenek, bersalaman, memakai baju baru dan makan bersama.', 'On festival days we visit Grandpa and Grandma, shake hands, wear new clothes and eat together.'),
        say: g('Apakah yang keluarga kamu lakukan pada hari perayaan?', 'What does your family do on a festival day?') },
      { id: 'hormat', text: g('Kita menghormati perayaan kawan. Kita memberi ucapan untuk perayaan mereka, bukan untuk perayaan kita.', 'We respect our friends’ festivals. We greet them for their festival, not ours.'),
        say: g('Apakah ucapan kamu kepada kawan yang menyambut Krismas?', 'What do you say to a friend who celebrates Christmas?') },
      { id: 'pada', text: g('Hari perayaan ialah masa. Kita berkata pada Hari Raya, bukan di Hari Raya.', 'A festival day is a time. We say pada Hari Raya, not di Hari Raya.'),
        say: g('Mengapakah kita berkata pada Krismas?', 'Why do we say pada Krismas?') },
    ],
    glossary: [
      { term: 'perayaan', def: g('Hari istimewa yang disambut bersama, seperti Hari Raya dan Deepavali.', 'Festival: a special day we celebrate together.') },
      { term: 'ucapan selamat', def: g('Kata yang kita ucapkan pada hari perayaan, seperti Selamat Hari Krismas.', 'Greeting: the words we say on a festival day.') },
      { term: 'duit raya', def: g('Wang yang diberi kepada budak pada Hari Raya, biasanya di dalam sampul hijau.', 'Money given to children at Hari Raya, usually in a green packet.') },
      { term: 'angpau', def: g('Wang di dalam sampul merah, yang diberi pada Tahun Baru Cina.', 'Money in a red packet, given at Chinese New Year.') },
      { term: 'kolam', def: g('Corak berwarna yang dilukis di depan rumah pada Deepavali. Kolam ini bukan kolam ikan.', 'A coloured pattern drawn in front of the house at Deepavali. This kolam is not a fish pond.') },
      { term: 'bersalaman', def: g('Berjabat tangan. Kita bersalaman dengan orang tua pada Hari Raya.', 'To shake hands. We shake hands with older people at Hari Raya.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'perayaan', fig: row(['pelita', 'kolam'], 'Pelita dan kolam', ['pelita', 'kolam']),
        ask: g('Benda ini untuk perayaan apa?', 'Which festival are these things for?'),
        options: ['Deepavali', 'Tahun Baru Cina', 'Krismas'], answer: 0, cols: true,
        wrong: { 1: g('Pada Tahun Baru Cina, ada angpau dan limau.', 'At Chinese New Year there are red packets and mandarin oranges.'),
          2: g('Pada Krismas, ada pokok Krismas dan hadiah.', 'At Christmas there is a tree and presents.') },
        why: g('Pelita dan kolam untuk Deepavali, pesta cahaya.', 'Oil lamps and a kolam are for Deepavali, the festival of lights.') },
      { type: 'choice', lesson: 'perayaan',
        ask: g('Pada Hari Raya, budak mendapat wang di dalam sampul hijau. Apakah namanya?', 'At Hari Raya, children get money in a green packet. What is it called?'),
        options: ['duit raya', 'angpau', 'hadiah'], answer: 0, cols: true,
        wrong: { 1: g('Angpau diberi pada Tahun Baru Cina.', 'Angpau is given at Chinese New Year.'),
          2: g('Hadiah ialah barang, seperti mainan. Ini wang.', 'A present is a thing, like a toy. This is money.') },
        why: g('Budak mendapat duit raya pada Hari Raya. Angpau untuk Tahun Baru Cina.', 'Children get duit raya at Hari Raya. Angpau is for Chinese New Year.') },
      { type: 'choice', lesson: 'ucapan',
        ask: g('Mei Ling menyambut Tahun Baru Cina. Apakah ucapan untuknya?', 'Mei Ling celebrates Chinese New Year. What do we say to her?'),
        options: ['Selamat Tahun Baru Cina.', 'Selamat Hari Raya.', 'Selamat Hari Deepavali.'], answer: 0,
        wrong: { 1: g('Selamat Hari Raya untuk Hari Raya.', 'Selamat Hari Raya is for Hari Raya.'),
          2: g('Selamat Hari Deepavali untuk Deepavali.', 'Selamat Hari Deepavali is for Deepavali.') },
        why: g('Kita memberi ucapan untuk perayaan kawan: Selamat Tahun Baru Cina.', 'We greet a friend for their festival.') },
      { type: 'widget', lesson: 'ucapan', ask: KAD_ASK('Ravi', 'deepavali'),
        widget: { type: 'bry-kad', mode: 'kad', to: 'Ravi', fest: 'deepavali' },
        why: g('Kolam untuk Deepavali. Ucapannya ialah Selamat Hari Deepavali.', 'A kolam is for Deepavali. The greeting is Selamat Hari Deepavali.') },
      { type: 'fill', lesson: 'lakukan', fig: row(['pelita'], 'Sebuah pelita yang bernyala'),
        template: 'Ravi {0} pelita di depan rumah.', bank: ['memasang', 'memakai', 'makan'], answers: ['memasang'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. Ravi … an oil lamp in front of his house.'),
        wrong: { memakai: g('Kita memakai baju atau kasut, bukan pelita.', 'We wear clothes or shoes, not a lamp.'),
          makan: g('Pelita bukan makanan.', 'A lamp is not food.') },
        why: g('Ravi memasang pelita di depan rumah. Kita memasang pelita.', 'We light (memasang) a pelita.') },
      { type: 'choice', lesson: 'lakukan',
        ask: g('Pada Hari Raya, keluarga Siti pergi ke rumah datuk. Ayat manakah yang betul?', 'At Hari Raya, Siti’s family goes to Grandpa’s house. Which sentence is right?'),
        options: ['Kami berkunjung ke rumah datuk.', 'Kami berkunjung di rumah datuk.', 'Kami berkunjung dari rumah datuk.'], answer: 0,
        wrong: { 1: g('Di untuk tempat kita berada. Mereka sedang menuju rumah datuk.', 'Di is for where we are. They are on the way to Grandpa’s house.'),
          2: g('Dari untuk tempat kita bermula.', 'Dari is for the place we start from.') },
        why: g('Kami berkunjung ke rumah datuk. Ke untuk tempat yang kita tuju.', 'Ke is for the place we go to.') },
      { type: 'fill', lesson: 'saya',
        template: 'Kami memakai baju baru {0} Hari Raya.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
        ask: g('Isi tempat kosong.', 'Fill in the gap. We wear new clothes … Hari Raya.'),
        wrong: { di: g('Di untuk tempat. Hari Raya ialah masa.', 'Di is for a place. Hari Raya is a time.'),
          ke: g('Ke untuk tempat yang kita tuju. Hari Raya bukan tempat.', 'Ke is for a place we go to. Hari Raya is not a place.') },
        why: g('Kami memakai baju baru pada Hari Raya. Pada untuk masa.', 'Pada is for a time.') },
      { type: 'choice', lesson: 'saya',
        ask: g('Siti menulis tentang Hari Raya. Ayat manakah yang betul?', 'Siti writes about Hari Raya. Which sentence is right?'),
        options: ['Saya mendapat duit raya pada Hari Raya.', 'Saya mendapat duit raya di Hari Raya.', 'Saya mendapat angpau pada Hari Raya.'], answer: 0,
        wrong: { 1: g('Di untuk tempat. Hari Raya ialah masa.', 'Di is for a place. Hari Raya is a time.'),
          2: g('Angpau diberi pada Tahun Baru Cina.', 'Angpau is given at Chinese New Year.') },
        why: g('Saya mendapat duit raya pada Hari Raya. Duit raya untuk Hari Raya, dan pada untuk masa.', 'Duit raya is for Hari Raya, and pada is for a time.') },
    ],
    explain: [
      { q: g('Ali menulis, “Saya mendapat angpau di Hari Raya.” Ada dua kesalahan. Apakah kesalahannya? Mengapa?',
        'Ali wrote, “Saya mendapat angpau di Hari Raya.” There are two mistakes. What are they? Why? You may answer in Malay or English.'),
        points: [g('Angpau untuk Tahun Baru Cina. Pada Hari Raya, budak mendapat duit raya.', 'Angpau is for Chinese New Year. At Hari Raya, children get duit raya.'),
          g('Hari Raya ialah masa, jadi kita menggunakan pada, bukan di.', 'Hari Raya is a time, so we use pada, not di.'),
          g('Ayat yang betul ialah “Saya mendapat duit raya pada Hari Raya.”', 'The right sentence is “Saya mendapat duit raya pada Hari Raya.”')],
        model: g('Ada dua kesalahan. Pertama, angpau untuk Tahun Baru Cina; pada Hari Raya, budak mendapat duit raya. Kedua, Hari Raya ialah masa, jadi kita menggunakan pada, bukan di. Ayat yang betul ialah “Saya mendapat duit raya pada Hari Raya.”',
          'There are two mistakes. First, angpau is for Chinese New Year; at Hari Raya children get duit raya. Second, Hari Raya is a time, so we use pada, not di. The right sentence is “Saya mendapat duit raya pada Hari Raya.”') },
      { q: g('Siti menyambut Hari Raya. Pada Hari Krismas, dia berkata kepada Daniel, “Selamat Hari Raya.” Adakah itu betul? Mengapa?',
        'Siti celebrates Hari Raya. On Christmas Day she says to Daniel, “Selamat Hari Raya.” Is that right? Why? You may answer in Malay or English.'),
        points: [g('Itu tidak betul.', 'It is not right.'),
          g('Kita memberi ucapan untuk perayaan orang yang menyambutnya. Daniel menyambut Krismas.', 'We greet people for the festival they are celebrating. Daniel celebrates Christmas.'),
          g('Siti patut berkata, “Selamat Hari Krismas.”', 'Siti should say “Selamat Hari Krismas.”')],
        model: g('Itu tidak betul. Daniel menyambut Krismas, bukan Hari Raya. Kita memberi ucapan untuk perayaan kawan kita, kerana kita menghormati perayaan mereka. Siti patut berkata, “Selamat Hari Krismas, Daniel.”',
          'It is not right. Daniel celebrates Christmas, not Hari Raya. We greet friends for their festival, because we respect it. Siti should say “Selamat Hari Krismas, Daniel.”') },
    ],
    simulate: [
      { title: 'Buat kad perayaan',
        intro: g('Pilih kawan, gambar dan ucapan. Tekan butang pada kad untuk mendengar ucapannya.', 'Choose a friend, a picture and a greeting. Tap the button on the card to hear the greeting.'),
        widget: { type: 'bry-kad' },
        prompts: [g('Buat kad untuk Daniel. Gambar apakah yang sesuai?', 'Make a card for Daniel. Which picture fits?'),
          g('Pilih ucapan Hari Raya untuk Ravi. Apakah yang berlaku?', 'Choose the Hari Raya greeting for Ravi. What happens?'),
          g('Ucapan manakah yang paling panjang? Mengapa?', 'Which greeting is the longest? Why?')] },
      { title: 'Benda ini untuk perayaan apa?',
        intro: g('Lihat gambar. Pilih perayaannya. Tiada markah di sini.', 'Look at the picture. Choose its festival. Nothing here is marked.'),
        screens: [
          { type: 'choice', fig: row(['angpau'], 'Sampul merah'), ask: g('Sampul merah ini untuk perayaan apa?', 'Which festival is this red packet for?'),
            options: ['Tahun Baru Cina', 'Hari Raya', 'Deepavali'], answer: 0,
            wrong: { 1: g('Pada Hari Raya, budak mendapat duit raya, biasanya di dalam sampul hijau.', 'At Hari Raya children get duit raya, usually in a green packet.'),
              2: g('Pada Deepavali, ada pelita dan kolam.', 'At Deepavali there are oil lamps and a kolam.') },
            why: g('Angpau untuk Tahun Baru Cina.', 'Angpau is for Chinese New Year.') },
          { type: 'choice', fig: row(['rendang', 'ketupat'], 'Rendang dan ketupat', ['rendang', 'ketupat']), ask: g('Makanan ini untuk perayaan apa?', 'Which festival is this food for?'),
            options: ['Hari Raya', 'Krismas', 'Tahun Baru Cina'], answer: 0,
            wrong: { 1: g('Pada Krismas, ada pokok Krismas dan hadiah.', 'At Christmas there is a tree and presents.'),
              2: g('Pada Tahun Baru Cina, ada limau dan angpau.', 'At Chinese New Year there are mandarin oranges and red packets.') },
            why: g('Rendang dan ketupat untuk Hari Raya.', 'Rendang and ketupat are for Hari Raya.') },
          { type: 'choice', fig: row(['kolam'], 'Kolam', ['kolam']), ask: g('Corak ini untuk perayaan apa?', 'Which festival is this pattern for?'),
            options: ['Deepavali', 'Hari Kebangsaan', 'Krismas'], answer: 0,
            wrong: { 1: g('Pada Hari Kebangsaan, ada bendera dan bunga api.', 'On National Day there are flags and fireworks.'),
              2: g('Pada Krismas, ada pokok Krismas.', 'At Christmas there is a Christmas tree.') },
            why: g('Kolam untuk Deepavali.', 'A kolam is for Deepavali.') },
          { type: 'choice', fig: row(['bendera', 'bungaapi'], 'Bendera Singapura dan bunga api', ['bendera', 'bunga api']), ask: g('Benda ini untuk hari apa?', 'Which day are these for?'),
            options: ['Hari Kebangsaan', 'Hari Raya', 'Deepavali'], answer: 0,
            wrong: { 1: g('Pada Hari Raya, ada ketupat dan duit raya.', 'At Hari Raya there are ketupat and duit raya.'),
              2: g('Pada Deepavali, ada pelita dan kolam.', 'At Deepavali there are oil lamps and a kolam.') },
            why: g('Bendera dan bunga api untuk Hari Kebangsaan.', 'Flags and fireworks are for National Day.') },
          { type: 'choice', fig: row(['pokok', 'hadiah'], 'Pokok Krismas dan hadiah', ['pokok Krismas', 'hadiah']), ask: g('Benda ini untuk perayaan apa?', 'Which festival are these for?'),
            options: ['Krismas', 'Tahun Baru Cina', 'Hari Raya'], answer: 0,
            wrong: { 1: g('Pada Tahun Baru Cina, ada limau dan angpau.', 'At Chinese New Year there are mandarin oranges and red packets.'),
              2: g('Pada Hari Raya, ada ketupat dan duit raya.', 'At Hari Raya there are ketupat and duit raya.') },
            why: g('Pokok Krismas dan hadiah untuk Krismas.', 'A Christmas tree and presents are for Christmas.') },
        ] },
      { title: 'Pada atau di?',
        intro: g('Pada untuk masa. Di untuk tempat. Pilih yang betul.', 'Pada is for a time. Di is for a place. Choose the right one.'),
        screens: [
          { type: 'fill', template: 'Kami makan ketupat {0} Hari Raya.', bank: ['pada', 'di'], answers: ['pada'], ask: FILL,
            wrong: { di: g('Hari Raya ialah masa, bukan tempat.', 'Hari Raya is a time, not a place.') },
            why: g('Pada Hari Raya. Hari Raya ialah masa.', 'Hari Raya is a time.') },
          { type: 'fill', template: 'Kami makan ketupat {0} rumah nenek.', bank: ['pada', 'di'], answers: ['di'], ask: FILL,
            wrong: { pada: g('Rumah nenek ialah tempat, bukan masa.', 'Grandma’s house is a place, not a time.') },
            why: g('Di rumah nenek. Rumah nenek ialah tempat.', 'Grandma’s house is a place.') },
          { type: 'fill', template: 'Mei Ling mendapat angpau {0} Tahun Baru Cina.', bank: ['pada', 'di'], answers: ['pada'], ask: FILL,
            wrong: { di: g('Tahun Baru Cina ialah masa, bukan tempat.', 'Chinese New Year is a time, not a place.') },
            why: g('Pada Tahun Baru Cina. Tahun Baru Cina ialah masa.', 'Chinese New Year is a time.') },
          { type: 'fill', template: 'Daniel menghias pokok Krismas {0} ruang tamu.', bank: ['pada', 'di'], answers: ['di'], ask: FILL,
            wrong: { pada: g('Ruang tamu ialah tempat, bukan masa.', 'The living room is a place, not a time.') },
            why: g('Di ruang tamu. Ruang tamu ialah tempat.', 'The living room is a place.') },
          { type: 'fill', template: 'Kami melihat bunga api {0} Hari Kebangsaan.', bank: ['pada', 'di'], answers: ['pada'], ask: FILL,
            wrong: { di: g('Hari Kebangsaan ialah masa, bukan tempat.', 'National Day is a time, not a place.') },
            why: g('Pada Hari Kebangsaan. Hari Kebangsaan ialah masa.', 'National Day is a time.') },
        ] },
    ],
  });
})();
