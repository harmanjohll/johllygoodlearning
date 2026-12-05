/* NasLearn · Malay · Tolong, sila dan jangan (Primary 2 tatabahasa)
   Asking and telling people to do things, politely. Tolong when you ask
   someone to help you (Tolong ambil buku itu.); sila when you invite or let
   someone do something (Sila duduk., Sila masuk.), and on polite notices
   (Sila beratur.); jangan when something must not be done (Jangan berlari
   di dalam kelas.); mari when you ask others to join you (Mari kita
   bermain.); terima kasih after help, maaf after a mistake. Speaking to a
   grown up: call them first and use tolong or sila. Signs at school and in
   public start with sila or jangan and end with a noktah.
   The mistakes it targets: sila where tolong is meant (Sila buka botol
   ini.), tolong where sila is meant (Nenek, tolong duduk.), tidak where
   jangan is meant (Tidak berlari.), sila where mari is meant (Sila kita
   bermain.), a bare order to a grown up, a tanda soal on a request, and a
   missing noktah.
   Left out: the names ayat suruhan, ayat permintaan, ayat silaan and ayat
   larangan (judged beyond P2; the words are taught instead); jemput,
   minta, harap, usah and dilarang; the particle lah (duduklah, silakan);
   the tanda seru on a command; polite questions with boleh.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widget (prefix prt):
     prt-papan  a sign or a speech bubble with a gap. Tap tolong, sila,
                jangan or mari and the sign or the bubble changes, with a
                line of words that says what it now says. It marks itself in
                a lesson (want); in Play it is free (sets, each with says:
                whether each word fits, and why).
   Topic scenes (prt-*): children and grown ups asking and helping, drawn
   with S.PERSON (a tudung for Emak and Nenek, a songkok for Datuk), and
   signs in a park, a canteen, a pool, a library, a classroom, a toilet and
   by a rubbish bin. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  S.css('b-perintah', `
.pic-svg .prt-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .prt-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .prt-w{fill:var(--subj)}
.pic-svg .prt-gapw{fill:var(--ink3)}
.pic-svg .prt-board{fill:var(--paper);stroke:var(--subj);stroke-width:3;stroke-linejoin:round}
.pic-svg .prt-sw{font:700 24px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .prt-st{font:400 16px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .prt-gap{fill:none;stroke:var(--subj);stroke-width:2;stroke-dasharray:5 4}
.pic-svg .prt-dots{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 6;stroke-linecap:round}
.pic-svg .prt-rain{stroke:var(--ink3);stroke-width:2;stroke-linecap:round}
.pic-svg .prt-thin{fill:none;stroke:var(--ink3);stroke-width:1.8;stroke-linecap:round}
.pic-svg .prt-water{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .prt-wave{fill:none;stroke:var(--subj);stroke-width:1.8;stroke-linecap:round;opacity:.7}
.pic-svg .prt-grass{fill:none;stroke:var(--ok);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .prt-z{font:700 16px var(--text);fill:var(--ink3)}
.prt{display:grid;gap:12px;width:100%}
.prt-sets{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.prt-set{appearance:none;font:700 17px var(--text);color:var(--ink2);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.prt-set[aria-pressed=true]{color:var(--subj);border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.prt-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.prt-chip{appearance:none;font:400 21px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:72px;padding:0 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.prt-chip:active{transform:translateY(2px)}
.prt-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.prt-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.prt-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));color:var(--ink)}
.prt-note{min-height:3em;font-size:17px;line-height:1.4;color:var(--ink2);text-align:center}
.prt-fit{display:block;width:max-content;margin:0 auto 6px;font:700 15px var(--text);padding:3px 10px;border-radius:999px;border:1.5px solid currentColor}
.prt-fit.f2{color:var(--ok)}
.prt-fit.f1{color:var(--ink2)}
.prt-fit.f0{color:var(--shu)}
.prt.lock .prt-words,.prt.lock .prt-sets{opacity:.6}
.prt.lock button{pointer-events:none}
.prt-mini{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.prt-mini span{display:grid;gap:2px;justify-items:center;min-width:140px;padding:10px 16px;border:3px solid var(--subj);border-radius:8px;background:var(--paper);font:400 19px/1.3 var(--text);color:var(--ink);text-align:center}
.prt-mini b{font-size:24px;color:var(--subj)}
.prt-kad{display:block;padding:10px 16px;border:2px dashed var(--subj);border-radius:12px;background:var(--paper)}
@media (prefers-reduced-motion: reduce){.prt-chip{transition:none}}
`);

  /* ---------- drawing helpers (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="prt-name" x="${x}" y="168">${t}</text>`;
  const PEOPLE = {
    Siti: { hair: 'long' }, Mira: { hair: 'long' }, Ali: {}, Amin: {},
    Abang: { k: 1.18 }, Adik: { k: 0.7 },
    Emak: { hair: 'long', k: 1.18, tudung: 'fill' }, Ayah: { k: 1.22 },
    Nenek: { hair: 'long', k: 1.12, tudung: 'paper', stick: true },
    Datuk: { k: 1.16, songkok: true, stick: true },
    Tetamu: { k: 1.2 }, Penjual: { k: 1.15 },
  };
  const kOf = (n) => (PEOPLE[n] && PEOPLE[n].k) || 0.92;
  const TUDUNG = (c) => `<path class="${c}" fill-rule="evenodd" d="M-17 -44C-19 -62 -15 -84 0 -84S19 -62 17 -44L19 -38H-19ZM-10 -61a10 11.5 0 1 0 20 0a10 11.5 0 1 0 -20 0Z"/>`;
  const SONGKOK = '<rect class="dot" x="-14" y="-89" width="28" height="17" rx="2.5"/>';
  const STICK = '<path class="ink" d="M21 -27q2 -6 7 -2L30 0"/>';
  const BOX = '<rect class="paper" x="-20" y="-52" width="40" height="30" rx="2"/><path class="ink" d="M-20 -44h40" opacity=".5"/>';
  /** A person by name, standing on the floor at x, with a name under them. */
  function who(name, x, o) {
    const p = Object.assign({}, PEOPLE[name] || {}, o || {});
    const k = p.k || 0.92;
    let add = '';
    if (p.tudung) add += TUDUNG(p.tudung);
    if (p.songkok) add += SONGKOK;
    if (p.stick) add += STICK;
    if (p.box) add += BOX;
    return P(x, FLOOR, k, p) + (add ? `<g transform="translate(${x} ${FLOOR}) scale(${k})">${add}</g>` : '') + (p.label === false ? '' : nm(x, p.label || name));
  }
  /** A speech bubble along the top, its tail on the head of the person at x (scale k).
      inner is SVG text content; len is how many letters it shows. */
  function bubble(x, k, inner, len) {
    const small = len > 33;
    const w = Math.max(60, Math.round(len * (small ? 7.6 : 8.3) + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 8, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FLOOR - 87 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="prt-say" x="${cx}" y="${y + 22}"${small ? ' style="font-size:13.5px"' : ''}>${inner}</text>`;
  }
  /** A bubble with plain words, or a waiting mark when text is '…'. */
  const bubbleText = (x, k, text) => bubble(x, k, text === '…' ? '<tspan class="prt-gapw">…</tspan>' : esc(text), text.length);
  /** A bubble with a gap or a chosen word: lead (may be ''), word (or null), rest. */
  const bubbleSay = (x, k, lead, word, rest) => bubble(x, k,
    `${esc(lead)}<tspan class="${word ? 'prt-w' : 'prt-gapw'}">${esc(word || '…')}</tspan> ${esc(rest)}`,
    `${lead}${word || '…'} ${rest}`.length);
  const split = (t, max) => {
    const out = []; let cur = '';
    t.split(' ').forEach((w) => { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w; });
    if (cur) out.push(cur);
    return out;
  };
  /** A sign: the first word large, the rest below. kind 'post' stands on a post; 'hang' hangs on a wall. */
  function board(word, rest, kind) {
    const lines = rest ? split(rest, 19) : [];
    const n = Math.max(1, lines.length);
    const x0 = 154, wd = 170, cx = 239, y0 = kind === 'post' ? 10 : 16, h = 50 + n * 21;
    let s = '';
    if (kind === 'post') s += `<rect class="fill" x="${cx - 6}" y="${y0 + h - 2}" width="12" height="${FLOOR - y0 - h + 2}"/>`;
    else s += `<path class="ink" d="M${cx - 50} ${y0 + 2}L${cx} 4L${cx + 50} ${y0 + 2}"/><circle class="dot" cx="${cx}" cy="4" r="3"/>`;
    s += `<rect class="prt-board" x="${x0}" y="${y0}" width="${wd}" height="${h}" rx="7"/>`;
    s += word ? `<text class="prt-sw" x="${cx}" y="${y0 + 32}">${esc(word)}</text>` : `<rect class="prt-gap" x="${cx - 46}" y="${y0 + 10}" width="92" height="30" rx="6"/>`;
    if (lines.length) s += lines.map((l, i) => `<text class="prt-st" x="${cx}" y="${y0 + 56 + i * 21}">${esc(l)}</text>`).join('');
    else s += `<path class="prt-dots" d="M${cx - 60} ${y0 + 56}H${cx + 60}"/>`;
    return s;
  }
  const tree = (x) => `<rect class="fill" x="${x - 7}" y="${FLOOR - 62}" width="14" height="62" rx="2"/><circle class="dye" cx="${x}" cy="${FLOOR - 80}" r="30"/>`;
  const flower = (x, h) => {
    const y = FLOOR - h;
    const pet = [0, 72, 144, 216, 288].map((a) => { const r = (a - 90) * Math.PI / 180; return `<circle class="shu" cx="${(x + Math.cos(r) * 6).toFixed(1)}" cy="${(y + Math.sin(r) * 6).toFixed(1)}" r="5"/>`; }).join('');
    return `<path class="ink" d="M${x} ${FLOOR}V${y + 6}"/><path class="fill" d="M${x} ${FLOOR - 12}c6-8 14-8 17-5-5 6-11 8-17 5z"/>${pet}<circle class="kin" cx="${x}" cy="${y}" r="4"/>`;
  };
  const tufts = (xs) => `<path class="prt-grass" d="${xs.map((x) => `M${x} ${FLOOR}l3 -9l3 9`).join('')}"/>`;
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/><circle class="ink" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x - r} ${y}q${r} ${r * 0.55} ${2 * r} 0"/>`;
  function shelf(x1, x2, top) {
    const rows = []; for (let y = top + 34; y < FLOOR - 4; y += 32) rows.push(y);
    let s = `<rect class="fill" x="${x1}" y="${top}" width="${x2 - x1}" height="${FLOOR - top}"/><path class="ink" d="${rows.map((y) => `M${x1} ${y}H${x2}`).join('')}"/>`;
    const kinds = ['dye', 'kin', 'paper', 'shu'];
    rows.forEach((y, r) => { let x = x1 + 6, i = 0; while (x + 10 < x2 - 4) { const w = 8 + ((i + r) % 3) * 2, h = 20 + ((i * 2 + r) % 3) * 3; s += `<rect class="${kinds[(i + r) % 4]}" x="${x}" y="${y - h}" width="${w}" height="${h}"/>`; x += w + 2; i++; } });
    return s;
  }
  const book = (x, k) => `<g transform="translate(${x} ${FLOOR}) scale(${k})"><path class="paper" d="M0 -38l-17 -5v21l17 5zM0 -38l17 -5v21l-17 5z"/></g>`;
  const school = (x, k) => `<g transform="translate(${x} ${FLOOR}) scale(${k})"><path class="ink" d="M0 -76v-30"/><path class="shu" d="M0 -106h20v12h-20z"/><rect class="fill" x="-62" y="-62" width="124" height="62"/><path class="dye" d="M-70 -62h140l-12-14h-116z"/><rect class="paper" x="-52" y="-50" width="14" height="14"/><rect class="paper" x="-30" y="-50" width="14" height="14"/><rect class="paper" x="16" y="-50" width="14" height="14"/><rect class="paper" x="38" y="-50" width="14" height="14"/><rect class="paper" x="-10" y="-32" width="20" height="32"/></g>`;
  const pool = (x1, x2) => `<rect class="prt-water" x="${x1}" y="122" width="${x2 - x1}" height="34" rx="4"/><path class="prt-wave" d="M${x1 + 10} 134${'q8-5 16 0'.repeat(1)}${'t16 0'.repeat(Math.floor((x2 - x1 - 36) / 16))}"/>`;

  /* ---------- people talking (stage 'talk') ----------
     draw: the picture without a bubble; sx, sk: the speaker's x and scale;
     from: [the speaker in Malay, in English]; alt: what the picture shows. */
  const TALK = {
    rak: { from: ['Siti', 'Siti'], sx: 62, sk: kOf('Siti'), alt: 'Buku Siti di atas rak yang tinggi. Siti tidak dapat mencapainya. Abang berdiri di sebelah rak.',
      draw: GR + shelf(110, 190, 40) + '<rect class="dye" x="128" y="31" width="46" height="9" rx="1.5"/><path class="ink" d="M134 35.5h34" opacity=".5"/>'
        + who('Siti', 62, { armUp2: true }) + who('Abang', 256) },
    beri: { from: ['Siti', 'Siti'], sx: 108, sk: kOf('Siti'), alt: 'Abang memberi Siti buku itu.',
      draw: GR + who('Siti', 108) + who('Abang', 200) + '<rect class="dye" x="140" y="110" width="34" height="20" rx="2"/><path class="ink" d="M157 110v20" opacity=".5"/>' },
    tingkap: { from: ['Siti', 'Siti'], sx: 262, sk: kOf('Siti'), alt: 'Hujan turun di luar tingkap. Ali berdiri di sebelah tingkap. Siti berasa sejuk.',
      draw: '<rect class="paper" x="18" y="24" width="104" height="82" rx="3"/>'
        + [[34, 34], [58, 48], [86, 32], [108, 50], [40, 72], [70, 82], [98, 74], [30, 92], [112, 90]].map(([x, y]) => `<path class="prt-rain" d="M${x} ${y}l-3 9"/>`).join('')
        + '<path class="ink" d="M70 24v82M18 65h104"/>' + GR + who('Ali', 160) + who('Siti', 262) + '<path class="prt-thin" d="M234 96q-5 5 0 10M290 96q5 5 0 10"/>' },
    almari: { from: ['Ali', 'Ali'], sx: 66, sk: kOf('Ali'), alt: 'Bola Ali di atas almari yang tinggi. Ayah berdiri di sebelah almari.',
      draw: GR + '<rect class="fill" x="226" y="50" width="80" height="100" rx="2"/><path class="ink" d="M266 54v92"/><circle class="dot" cx="260" cy="100" r="2.2"/><circle class="dot" cx="272" cy="100" r="2.2"/>'
        + ball(266, 40, 10) + who('Ali', 66, { armUp2: true }) + who('Ayah', 164) },
    pintu: { from: ['Siti', 'Siti'], sx: 84, sk: kOf('Siti'), alt: 'Siti membawa kotak yang besar. Emak berdiri di sebelah pintu.',
      draw: GR + '<rect class="fill" x="272" y="42" width="52" height="108" rx="2"/><circle class="dot" cx="282" cy="98" r="2.6"/>' + who('Siti', 84, { box: true }) + who('Emak', 216) },
    bas: { from: ['Ali', 'Ali'], sx: 66, sk: kOf('Ali'), alt: 'Di dalam bas. Ali berdiri di sebelah tempat duduk yang kosong. Nenek berdiri dengan tongkat.',
      draw: '<path class="ink" d="M12 46h316" opacity=".5"/>' + [24, 100, 176, 252].map((x) => `<rect class="soft" x="${x}" y="54" width="64" height="34" rx="4"/>`).join('')
        + GR + '<rect class="dye" x="126" y="86" width="66" height="30" rx="6"/><rect class="dye" x="120" y="112" width="78" height="11" rx="4"/><path class="ink" d="M130 123v27M188 123v27"/>'
        + who('Ali', 66) + who('Nenek', 262) },
    datuk: { from: ['Siti', 'Siti'], sx: 96, sk: kOf('Siti'), alt: 'Datuk berdiri di pintu rumah Siti.',
      draw: GR + '<rect class="fill" x="206" y="36" width="90" height="114"/><rect class="soft" x="214" y="44" width="74" height="106"/><path class="fill" d="M214 44l-20 8v94l20 4z"/><rect class="dye" x="222" y="146" width="58" height="5" rx="2"/>'
        + who('Siti', 96) + who('Datuk', 251) },
    botol: { from: ['Siti', 'Siti'], sx: 110, sk: kOf('Siti'), alt: 'Siti memegang botol air. Dia tidak dapat membukanya. Ali berdiri di sebelahnya.',
      draw: GR + who('Siti', 110) + '<rect class="paper" x="126" y="98" width="14" height="32" rx="4"/><rect class="dye" x="128.5" y="91" width="9" height="8" rx="1.5"/><path class="prt-thin" d="M144 90l7-5M146 99h8"/>' + who('Ali', 236) },
    kuih: { from: ['Siti', 'Siti'], sx: 104, sk: kOf('Siti'), alt: 'Siti memegang sepinggan kuih. Amin berdiri di hadapannya.',
      draw: GR + who('Siti', 104) + '<ellipse class="paper" cx="142" cy="124" rx="28" ry="6"/><rect class="kin" x="124" y="112" width="12" height="10" rx="2"/><rect class="shu" x="138" y="111" width="12" height="11" rx="2"/><rect class="dye" x="152" y="113" width="11" height="9" rx="2"/>' + who('Amin', 236) },
    tetamu: { from: ['Ali', 'Ali'], sx: 66, sk: kOf('Ali'), alt: 'Ali menunjuk ke arah sebuah kerusi. Seorang tetamu berdiri di sebelah kanan.',
      draw: GR + who('Ali', 66, { armUp2: true }) + '<rect class="dye" x="146" y="80" width="8" height="40" rx="2"/><rect class="dye" x="146" y="112" width="44" height="8" rx="2"/><path class="ink" d="M150 120v30M186 120v30"/>' + who('Tetamu', 262) },
    kedai: { from: ['penjual itu', 'the shopkeeper'], sx: 92, sk: kOf('Penjual'), alt: 'Di kedai. Penjual berdiri di belakang kaunter. Emak membeli roti.',
      draw: GR + '<rect class="soft" x="16" y="44" width="152" height="62"/><path class="ink" d="M16 75h152" opacity=".5"/>'
        + [28, 52, 76, 108, 132, 152].map((x, i) => `<rect class="${['kin', 'dye', 'shu'][i % 3]}" x="${x}" y="${i % 2 ? 51 : 55}" width="12" height="${i % 2 ? 22 : 18}" rx="2"/>`).join('')
        + who('Penjual', 92) + '<rect class="fill" x="12" y="108" width="168" height="42"/><ellipse class="kin" cx="152" cy="102" rx="16" ry="7"/><path class="ink" d="M142 101l4 -4M150 100l4 -4M158 101l4 -4"/>'
        + who('Emak', 254) + '<path class="dye" d="M276 118h18l-2 22h-14z"/><path class="ink" d="M279 118q6 -10 12 0"/>' },
    kolam: { from: ['Siti', 'Siti'], sx: 62, sk: kOf('Siti'), alt: 'Adik berlari di tepi kolam renang. Siti melihatnya.',
      draw: GR + pool(198, 330) + '<path class="ink" d="M306 122v-28M318 122v-28M306 102h12M306 112h12"/>' + who('Siti', 62) + who('Adik', 158, { run: true }) + '<path class="prt-thin" d="M130 128h-12M132 138h-10"/>' },
    bola: { from: ['Ali', 'Ali'], sx: 70, sk: kOf('Ali'), alt: 'Ali ada sebiji bola. Siti dan Amin berdiri di sebelahnya.',
      draw: GR + who('Ali', 70) + ball(104, 141, 9) + who('Siti', 200) + who('Amin', 276) },
    rehat: { from: ['Siti', 'Siti'], sx: 80, sk: kOf('Siti'), alt: 'Waktu rehat di sekolah. Siti dan Mira berdiri bersama.',
      draw: GR + school(276, 0.76) + who('Siti', 80, { armUp: true }) + who('Mira', 172) },
    bunga: { from: ['Siti', 'Siti'], sx: 70, sk: kOf('Siti'), alt: 'Di taman. Amin mahu memetik bunga. Siti berdiri di sebelahnya.',
      draw: GR + tufts([20, 40, 118, 140, 316]) + flower(244, 30) + flower(268, 40) + flower(294, 28) + who('Siti', 70) + who('Amin', 204) },
    tidur: { from: ['Siti', 'Siti'], sx: 54, sk: kOf('Siti'), alt: 'Adik tidur di atas katil. Ali bermain dengan bising. Siti berdiri di sebelahnya.',
      draw: GR + '<rect class="fill" x="196" y="96" width="12" height="54" rx="3"/><rect class="fill" x="202" y="118" width="124" height="14" rx="3"/><path class="ink" d="M212 132v18M316 132v18"/>'
        + '<rect class="paper" x="208" y="104" width="34" height="14" rx="7"/><circle class="paper" cx="226" cy="102" r="11"/><path class="dye" d="M215 99c1-7 6-10 11-10s10 3 11 10c-3-3-7-4-11-4s-8 1-11 4z"/>'
        + '<path class="ink" d="M220 104q2 2 4 0M228 104q2 2 4 0" style="stroke-width:1.8"/><path class="dye" d="M238 118c0-10 6-16 16-16h60q8 0 8 16z"/>'
        + '<text class="prt-z" x="244" y="88">z</text><text class="prt-z" x="256" y="74" style="font-size:21px">Z</text>'
        + who('Siti', 54) + who('Ali', 132, { armUp: true, armUp2: true }) + '<path class="prt-thin" d="M100 80q-6 6 0 12M92 76q-9 10 0 20M164 80q6 6 0 12M172 76q9 10 0 20"/>' + nm(262, 'Adik') },
    periuk: { from: ['Siti', 'Siti'], sx: 64, sk: kOf('Siti'), alt: 'Periuk yang panas di atas meja. Adik mahu menyentuhnya. Siti berdiri di sebelahnya.',
      draw: GR + '<rect class="fill" x="214" y="112" width="100" height="10" rx="2"/><path class="ink" d="M226 122v28M302 122v28"/><path class="paper" d="M238 112v-22h52v22z"/><path class="paper" d="M234 90h60v-6h-60z"/><path class="ink" d="M228 98h10M290 98h10"/>'
        + '<path class="prt-thin" d="M252 76q-6-7 0-14t0-14M276 76q-6-7 0-14t0-14"/>' + who('Siti', 64) + who('Adik', 178, { armUp2: true }) },
  };

  /* ---------- signs (stage 'sign') ---------- */
  const WHITEBOARD = '<rect class="paper" x="14" y="24" width="106" height="56" rx="3"/><path class="prt-thin" d="M26 40h50M26 52h70M26 64h40"/>';
  const DESK = '<rect class="dye" x="16" y="110" width="58" height="8" rx="2"/><path class="ink" d="M22 118v32M68 118v32"/>';
  const PLACES = {
    taman: { kind: 'post', alt: 'Di taman, ada rumput dan bunga.', draw: GR + tree(54) + flower(100, 26) + flower(124, 36) + tufts([76, 148, 172, 200, 262, 290, 314]) },
    kantin: { kind: 'hang', alt: 'Di kantin sekolah. Tiga orang murid beratur.',
      draw: GR + '<rect class="fill" x="10" y="94" width="36" height="56"/><rect class="kin" x="14" y="88" width="28" height="6" rx="2"/>'
        + who('Ali', 64, { k: 0.78, label: false }) + who('Mira', 102, { k: 0.78, label: false }) + who('Amin', 140, { k: 0.78, label: false }) },
    kolam: { kind: 'post', alt: 'Di kolam renang.', draw: GR + pool(10, 142) + '<path class="ink" d="M118 122v-28M130 122v-28M118 102h12M118 112h12"/>' },
    perpus: { kind: 'hang', alt: 'Di perpustakaan. Siti sedang membaca.', draw: GR + shelf(14, 100, 50) + who('Siti', 128, { k: 0.85 }) + book(128, 0.85) },
    kelas: { kind: 'hang', alt: 'Di dalam kelas. Ali sedang berlari.', draw: GR + WHITEBOARD + DESK + who('Ali', 112, { run: true, k: 0.9 }) + '<path class="prt-thin" d="M82 104h-12M84 116h-10"/>' },
    kelas2: { kind: 'hang', alt: 'Di dalam kelas.', draw: GR + WHITEBOARD + DESK + '<rect class="dye" x="84" y="110" width="58" height="8" rx="2"/><path class="ink" d="M90 118v32M136 118v32"/>' },
    tandas: { kind: 'hang', alt: 'Di tandas. Ada sinki, sabun dan cermin.',
      draw: GR + '<rect class="soft" x="40" y="24" width="64" height="44" rx="6"/><rect class="ink" x="40" y="24" width="64" height="44" rx="6"/>'
        + '<path class="paper" d="M34 92h76q-4 22-38 22t-38-22z"/><rect class="fill" x="64" y="112" width="16" height="38"/><path class="ink" d="M72 92v-12h12v6"/><rect class="kin" x="98" y="84" width="14" height="8" rx="3"/>' },
    tong: { kind: 'post', alt: 'Ada tong sampah di sebelah papan tanda.',
      draw: GR + '<path class="dye" d="M66 150l-6-58h52l-6 58z"/><rect class="dye" x="56" y="84" width="60" height="9" rx="3"/><path class="ink" d="M76 100l2 42M86 100v42M96 100l-2 42" opacity=".5"/><circle class="paper" cx="130" cy="144" r="6"/>' },
  };

  /* ---------- prt-papan: a sign or a speech bubble that changes with the word ----------
     cfg: stage 'sign' (place, a key of PLACES) or 'talk' (scene, a key of TALK; lead, words
            before the chosen word, such as 'Nenek, ');
          rest: the words after the chosen word, noktah included;
          words: the chips (default tolong, sila, jangan, mari);
          want: the answer in a lesson (it then marks itself); wrong { word: msg };
          sets: [{ name, stage, place | scene, lead, rest, says }] for Play (free):
            says { word: [fit 2|1|0, ms, en] } is shown as soon as a word is chosen. */
  const FIT = [['Tidak sesuai.', 'This does not fit.', '× Tidak sesuai'], ['Kurang sesuai.', 'This is not the best fit.', 'Kurang sesuai'], ['Sesuai.', 'This fits.', '✓ Sesuai']];
  const WORDS4 = ['tolong', 'sila', 'jangan', 'mari'];
  const wordIn = (lead, w) => (!lead || /[.?!]\s*$/.test(lead) ? cap(w) : w);
  const sentenceOf = (c, w) => (c.stage === 'talk' ? `${c.lead || ''}${w ? wordIn(c.lead, w) : '…'} ${c.rest}` : `${w ? cap(w) : '…'} ${c.rest}`);
  function stageSvg(c, w) {
    if (c.stage === 'talk') { const t = TALK[c.scene]; return t.draw + bubbleSay(t.sx, t.sk, c.lead || '', w ? wordIn(c.lead, w) : null, c.rest); }
    const p = PLACES[c.place]; return p.draw + board(w ? cap(w) : null, c.rest, p.kind);
  }
  const stageAlt = (c, w) => `${c.stage === 'talk' ? TALK[c.scene].alt : PLACES[c.place].alt} ${c.stage === 'talk' ? 'Ayat' : 'Papan tanda'}: ${w ? sentenceOf(c, w) : sentenceOf(c, null).replace('…', 'tempat kosong')}`;
  S.widget('prt-papan', (host, cfg, ctx) => {
    const free = !cfg.want;
    const sets = cfg.sets || [cfg];
    let si = 0, w = null, mark = '';
    const root = el('div', 'prt');
    root.innerHTML = `${sets.length > 1 ? `<div class="prt-sets" role="group" aria-label="Pilih satu">${sets.map((s, i) => `<button type="button" class="prt-set" data-s="${i}" aria-pressed="false">${esc(s.name)}</button>`).join('')}</div>` : ''}
      <svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg>
      <div class="prt-words" role="group" aria-label="Pilih kata"></div>
      <div class="prt-note" aria-live="polite"></div>`;
    host.appendChild(root);
    const svg = root.querySelector('svg'), wordsEl = root.querySelector('.prt-words'), note = root.querySelector('.prt-note');
    const setBtns = [...root.querySelectorAll('.prt-set')];
    const words = () => sets[si].words || cfg.words || WORDS4;
    const tell = (ms, en, fit) => { note.innerHTML = (fit != null ? `<span class="prt-fit f${fit}">${FIT[fit][2]}</span>` : '') + g(ms, en); };
    function chips() { wordsEl.innerHTML = words().map((x) => `<button type="button" class="prt-chip" data-w="${x}" aria-pressed="false">${x}</button>`).join(''); }
    function paintChips() {
      [...wordsEl.children].forEach((b) => {
        const on = b.dataset.w === w;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', on && mark === 'right');
        b.classList.toggle('wrong', on && mark === 'wrong');
      });
    }
    function paint() {
      const c = sets[si];
      svg.innerHTML = stageSvg(c, w);
      svg.setAttribute('aria-label', stageAlt(c, w));
      setBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === si)));
      paintChips();
    }
    function said() {
      const c = sets[si], talk = c.stage === 'talk', from = talk ? TALK[c.scene].from : null;
      if (!w) {
        if (free) tell('Pilih satu kata, kemudian baca ayat itu.', 'Choose a word, then read the sentence.');
        else if (talk) tell(`Pilih satu kata untuk ayat ${from[0]}.`, `Choose a word for what ${from[1]} says.`);
        else tell('Pilih satu kata untuk papan tanda ini.', 'Choose a word for this sign.');
        return;
      }
      const sent = esc(sentenceOf(c, w));
      const head = talk ? `Kamu memilih ${w}. ${cap(from[0])} berkata, “${sent}”` : `Kamu memilih ${w}. Papan tanda: “${sent}”`;
      const enHead = talk ? `You chose ${w}. Read what ${from[1]} says.` : `You chose ${w}. Read the sign.`;
      const s = free && c.says && c.says[w];
      if (s) tell(`${head} ${FIT[s[0]][0]} ${s[1]}`, `${enHead} ${FIT[s[0]][1]} ${s[2]}`, s[0]);
      else tell(head, enHead);
    }
    root.addEventListener('click', (ev) => {
      if (root.classList.contains('lock')) return;
      const sb = ev.target.closest('.prt-set'), chip = ev.target.closest('.prt-chip');
      if (sb) { si = +sb.dataset.s; w = null; mark = ''; chips(); }
      else if (chip) { w = chip.dataset.w; mark = ''; }
      else return;
      S.sfx('tap'); paint(); said();
      if (ctx && ctx.changed) ctx.changed();
      if (chip && S.pref('readAloud', false)) S.speak(sentenceOf(sets[si], w));
    });
    // Enter on a chip acts on that chip, not on the lesson's Check button.
    root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    chips(); paint(); said();
    return {
      speak: () => `${stageAlt(sets[si], w)}. Kata: ${words().join(', ')}.`,
      ready: () => free || w != null,
      check() {
        if (free) return { ok: true };
        const ok = w === cfg.want;
        mark = ok ? 'right' : 'wrong'; paintChips();
        if (ok) return { ok: true };
        return { ok: false, msg: (cfg.wrong && cfg.wrong[w]) || g('Baca ayat itu sekali lagi. Adakah kata itu sesuai?', 'Read the sentence again. Does that word fit?') };
      },
      retry() { w = null; mark = ''; paint(); tell('Cuba kata yang lain.', 'Try another word.'); },
      reveal() {
        if (free) return;
        w = cfg.want; mark = 'right'; paint();
        tell(`Inilah ayat yang sesuai: “${esc(sentenceOf(sets[si], w))}”`, 'Here is the sentence that fits.');
      },
      lock(on) { root.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- scenes for the pic widget ---------- */
  const talkPic = (key, text) => { const t = TALK[key]; return t.draw + (text ? bubbleText(t.sx, t.sk, text) : ''); };
  const signPic = (place, word, rest) => PLACES[place].draw + board(word, rest, PLACES[place].kind);
  S.scene('prt-rak', talkPic('rak', '…'));
  S.scene('prt-beri', talkPic('beri', '…'));
  S.scene('prt-tingkap', talkPic('tingkap'));
  S.scene('prt-almari', talkPic('almari', '…'));
  S.scene('prt-pintu', talkPic('pintu', '…'));
  S.scene('prt-bas', talkPic('bas', '…'));
  S.scene('prt-botol', talkPic('botol', '…'));
  S.scene('prt-kuih', talkPic('kuih', 'Sila ambil kuih ini.'));
  S.scene('prt-tetamu', talkPic('tetamu'));
  S.scene('prt-kolam', talkPic('kolam', '…'));
  S.scene('prt-bola', talkPic('bola', '…'));
  S.scene('prt-bunga', talkPic('bunga'));
  S.scene('prt-tidur', talkPic('tidur'));
  S.scene('prt-kelas', signPic('kelas', 'Jangan', 'berlari di dalam kelas.'));
  S.scene('prt-tong', signPic('tong', 'Sila', 'buang sampah ke dalam tong sampah.'));
  S.scene('prt-rumput', signPic('taman', 'Jangan', 'pijak rumput.'));
  S.scene('prt-perpus', signPic('perpus', null, ''));
  S.scene('prt-kosong', signPic('kelas2', null, ''));

  /* ---------- Play: what each word would mean ---------- */
  const HELP = 'Tolong untuk meminta bantuan.', HELP_EN = 'Tolong is for asking for help.';
  const SIGNS_USE_SILA = ['Kita faham ayat ini, tetapi papan tanda biasanya menggunakan sila.', 'We understand it, but signs usually use sila.'];
  const SIGN_SETS = [
    { name: 'Taman', stage: 'sign', place: 'taman', rest: 'pijak rumput.', says: {
      tolong: [0, 'Tiada orang memerlukan bantuan untuk memijak rumput.', 'Nobody needs help to step on grass.'],
      sila: [0, 'Sila menjemput semua orang memijak rumput. Taman mahu menjaga rumput itu.', 'Sila would invite everyone onto the grass. The park wants to look after it.'],
      jangan: [2, 'Kita tidak boleh memijak rumput itu.', 'We must not step on the grass.'],
      mari: [0, 'Mari mengajak semua orang memijak rumput bersama. Itu tidak masuk akal.', 'Mari would ask everyone to step on the grass together. That makes no sense.'] } },
    { name: 'Kantin', stage: 'sign', place: 'kantin', rest: 'beratur.', says: {
      tolong: [1, ...SIGNS_USE_SILA],
      sila: [2, 'Papan tanda ini meminta murid beratur dengan sopan.', 'The sign asks pupils politely to queue.'],
      jangan: [0, 'Murid tidak boleh beratur? Kantin mahu murid beratur.', 'Pupils must not queue? The canteen wants them to queue.'],
      mari: [1, 'Cikgu boleh berkata mari beratur. Papan tanda biasanya menggunakan sila.', 'A teacher might say mari beratur. A sign usually uses sila.'] } },
    { name: 'Kolam', stage: 'sign', place: 'kolam', rest: 'berlari di tepi kolam.', says: {
      tolong: [0, `${HELP} Berlari di tepi kolam tidak selamat.`, `${HELP_EN} Running by the pool is not safe.`],
      sila: [0, 'Sila menjemput orang berlari di tepi kolam. Lantainya licin.', 'Sila would invite people to run by the pool. The floor is slippery.'],
      jangan: [2, 'Lantai di tepi kolam licin. Kita tidak boleh berlari di situ.', 'The floor by the pool is slippery. We must not run there.'],
      mari: [0, 'Mari mengajak orang berlari bersama di tepi kolam. Itu tidak selamat.', 'Mari would ask people to run together by the pool. That is not safe.'] } },
    { name: 'Perpustakaan', stage: 'sign', place: 'perpus', rest: 'bising.', says: {
      tolong: [0, `${HELP} Perpustakaan perlu senyap.`, `${HELP_EN} A library needs to be quiet.`],
      sila: [0, 'Sila menjemput orang membuat bising. Perpustakaan perlu senyap.', 'Sila would invite people to be noisy. A library needs to be quiet.'],
      jangan: [2, 'Kita tidak boleh bising di perpustakaan.', 'We must not be noisy in the library.'],
      mari: [0, 'Mari mengajak orang membuat bising bersama. Perpustakaan perlu senyap.', 'Mari would ask people to be noisy together. A library needs to be quiet.'] } },
    { name: 'Tandas', stage: 'sign', place: 'tandas', rest: 'basuh tangan.', says: {
      tolong: [1, ...SIGNS_USE_SILA],
      sila: [2, 'Papan tanda ini meminta kita membasuh tangan.', 'The sign asks us to wash our hands.'],
      jangan: [0, 'Kita tidak boleh membasuh tangan? Itu pelik.', 'We must not wash our hands? That is odd.'],
      mari: [1, 'Poster boleh berkata mari. Papan tanda biasanya menggunakan sila.', 'A poster might say mari. A sign usually uses sila.'] } },
  ];
  const TALK_SETS = [
    { name: 'Nenek', stage: 'talk', scene: 'bas', lead: 'Nenek, ', rest: 'duduk.', says: {
      tolong: [1, `${HELP} Ali menjemput nenek, jadi sila lebih sesuai.`, `${HELP_EN} Ali is inviting her, so sila fits better.`],
      sila: [2, 'Ali menjemput nenek duduk dengan sopan.', 'Ali politely invites her to sit.'],
      jangan: [0, 'Nenek tidak boleh duduk? Ali mahu nenek duduk.', 'She must not sit? Ali wants her to sit.'],
      mari: [0, 'Mari mengajak nenek duduk bersama Ali. Hanya ada satu tempat duduk.', 'Mari would ask her to sit with Ali. There is only one seat.'] } },
    { name: 'Ayah', stage: 'talk', scene: 'almari', lead: 'Ayah, ', rest: 'ambil bola saya.', says: {
      tolong: [2, 'Ali meminta bantuan ayah dengan sopan.', 'Ali politely asks Dad for help.'],
      sila: [1, 'Sila bermaksud ayah boleh mengambil bola itu. Ali meminta bantuan, jadi tolong lebih sesuai.', 'Sila means Dad may take the ball. Ali is asking for help, so tolong fits better.'],
      jangan: [0, 'Ali tidak mahu ayah mengambil bola itu? Bola itu masih di atas almari.', 'Ali does not want Dad to get it? The ball is still on the cupboard.'],
      mari: [0, 'Mari mengajak ayah membuat sesuatu bersama Ali. Ali meminta bantuan.', 'Mari asks Dad to do something with Ali. Ali is asking for help.'] } },
    { name: 'Kawan', stage: 'talk', scene: 'bola', lead: '', rest: 'kita bermain bola.', says: {
      tolong: [0, 'Kita tidak berkata tolong kita. Ali tidak meminta bantuan.', 'We do not say tolong kita. Ali is not asking for help.'],
      sila: [0, 'Kita tidak berkata sila kita. Ali mahu bermain juga.', 'We do not say sila kita. Ali wants to play too.'],
      jangan: [0, 'Ayat ini bermaksud mereka tidak bermain. Ali mahu bermain.', 'This means they will not play. Ali wants to play.'],
      mari: [2, 'Ali mengajak kawannya bermain bersama.', 'Ali asks his friends to play with him.'] } },
    { name: 'Adik', stage: 'talk', scene: 'periuk', lead: 'Adik, ', rest: 'sentuh periuk itu.', says: {
      tolong: [0, 'Tolong meminta adik menyentuh periuk. Periuk itu panas.', 'Tolong asks him to touch the pot. The pot is hot.'],
      sila: [0, 'Sila menjemput adik menyentuh periuk. Itu tidak selamat.', 'Sila invites him to touch the pot. That is not safe.'],
      jangan: [2, 'Periuk itu panas. Adik tidak boleh menyentuhnya.', 'The pot is hot. He must not touch it.'],
      mari: [0, 'Mari mengajak adik menyentuh periuk bersama Siti. Itu tidak selamat.', 'Mari asks him to touch the pot with Siti. That is not safe.'] } },
    { name: 'Datuk', stage: 'talk', scene: 'datuk', lead: 'Datuk, ', rest: 'masuk.', says: {
      tolong: [1, `${HELP} Siti menjemput datuk, jadi sila lebih sesuai.`, `${HELP_EN} Siti is inviting Grandad, so sila fits better.`],
      sila: [2, 'Siti menjemput datuk masuk dengan sopan.', 'Siti politely invites Grandad in.'],
      jangan: [0, 'Datuk tidak boleh masuk? Itu tidak sopan.', 'Grandad must not come in? That is not polite.'],
      mari: [1, 'Ada orang berkata mari masuk. Kepada datuk, sila lebih sopan.', 'Some people say mari masuk. To Grandad, sila is more polite.'] } },
  ];

  /* ---------- the topic ---------- */
  const PICK = g('Pilih kata yang sesuai.', 'Choose the word that fits.');
  const W_TOLONG = (who2, en) => g(`${HELP} Adakah ${who2}?`, `${HELP_EN} ${en}`);

  window.Studio.topic({
    id: 'b-perintah', subject: 'malay', title: 'Tolong, sila dan jangan',
    unit: 'Tatabahasa',
    blurb: g('Belajar menggunakan tolong, sila, jangan dan mari dengan sopan. Baca papan tanda, dan ucapkan terima kasih dan maaf.',
      'Learn to use tolong, sila, jangan and mari politely. Read signs, and say thank you and sorry.'),
    badge: { name: 'Pandai bersopan', glyph: 'say' },
    lessons: [
      {
        id: 'tolong', title: 'Tolong dan terima kasih', mins: 5,
        goal: g('Minta bantuan dengan tolong, dan berkata terima kasih apabila orang menolong kamu.', 'Ask for help with tolong, and say terima kasih when someone helps you.'),
        screens: [
          { type: 'choice', fig: pic('prt-rak', 'Buku Siti di atas rak yang tinggi. Siti tidak dapat mencapainya. Abang berdiri di sebelah rak.'),
            text: g('Buku Siti di atas rak yang tinggi. Abang lebih tinggi daripada Siti.', 'Siti’s book is on a high shelf. Her big brother is taller than her.'),
            ask: g('Siti mahu abang menolongnya. Ayat manakah yang sopan?', 'Siti wants her brother to help her. Which sentence is polite?'),
            options: ['Abang, ambil buku itu sekarang.', 'Abang, tolong ambil buku itu.'], answer: 1,
            wrong: { 0: g('Ayat ini menyuruh abang sahaja. Bunyinya kurang sopan. Apakah yang boleh Siti tambah?', 'This sentence only orders her brother about. It does not sound polite. What could Siti add?') },
            hint: g('Siti meminta bantuan. Cari kata yang menjadikan ayat itu sopan.', 'Siti is asking for help. Find the word that makes the sentence polite.'),
            why: g('“Abang, tolong ambil buku itu.” Kata tolong menjadikan permintaan Siti sopan.', 'The word tolong makes Siti’s request polite.') },
          { type: 'say', title: 'Tolong',
            text: [g(`Kita berkata ${term('tolong')} apabila kita meminta orang lain membantu kita.`, 'We say tolong when we ask someone to help us.'),
              g('Ayat itu berakhir dengan noktah, bukan tanda soal.', 'The sentence ends with a full stop, not a question mark.')],
            fig: line(`${hl('Tolong')} ambil buku itu${hl('.')}`) },
          { type: 'widget', fig: pic('prt-tingkap', 'Hujan turun di luar tingkap. Ali berdiri di sebelah tingkap. Siti berasa sejuk.'),
            text: g('Hujan turun. Siti berasa sejuk. Ali berdiri di sebelah tingkap.', 'It is raining. Siti feels cold. Ali is standing next to the window.'),
            ask: g('Bina ayat Siti untuk meminta Ali menutup tingkap.', 'Build Siti’s sentence asking Ali to close the window.'),
            widget: { type: 'build', words: ['Tolong', 'tutup', 'tingkap', 'itu', '.'], extra: ['?'],
              hint: g('Mulakan dengan kata untuk meminta bantuan. Akhiri dengan noktah.', 'Start with the word for asking for help. End with a full stop.'),
              wrong: { '?': g('Tanda soal untuk soalan. Siti meminta bantuan, bukan bertanya.', 'A question mark is for a question. Siti is asking for help, not asking a question.') } },
            why: g('“Tolong tutup tingkap itu.” Ayat ini bermula dengan tolong dan berakhir dengan noktah.', 'The sentence starts with tolong and ends with a full stop.') },
          { type: 'choice', fig: pic('prt-beri', 'Abang memberi Siti buku itu.'),
            text: g('Abang mengambil buku itu. Dia memberi buku itu kepada Siti.', 'Her brother takes the book down. He gives it to Siti.'),
            ask: g('Apakah ayat Siti sekarang?', 'What does Siti say now?'),
            options: ['Terima kasih.', 'Maaf.', 'Tolong.'], answer: 0, cols: true,
            wrong: { 1: g('Kita berkata maaf apabila kita membuat salah. Adakah Siti membuat salah?', 'We say maaf (sorry) when we have done something wrong. Has Siti done something wrong?'),
              2: g('Tolong untuk meminta bantuan. Abang sudah menolong Siti.', 'Tolong is for asking for help. Her brother has already helped.') },
            hint: g('Abang sudah menolong Siti. Apakah yang kita katakan selepas orang menolong kita?', 'Her brother has helped. What do we say after someone helps us?'),
            why: g('“Terima kasih.” Kita berkata terima kasih selepas orang menolong kita.', 'We say terima kasih (thank you) after someone helps us.') },
          { type: 'say', title: 'Terima kasih dan maaf',
            text: [g(`Apabila orang menolong kita, kita berkata ${term('terima kasih')}.`, 'When someone helps us, we say terima kasih (thank you).'),
              g(`Apabila kita membuat salah, kita berkata ${term('maaf')}.`, 'When we have done something wrong, we say maaf (sorry).')],
            fig: grid([['terima kasih', 'orang menolong kita'], ['maaf', 'kita membuat salah']]) },
          { type: 'sort', ask: g('Apakah yang kamu katakan? Pilih terima kasih atau maaf.', 'What do you say? Choose terima kasih or maaf.'), bins: ['terima kasih', 'maaf'],
            items: [['Kawan memberi kamu pensel.', 0], ['Kamu datang lewat ke kelas.', 1], ['Cikgu membantu kamu membaca.', 0], ['Kamu terpijak kaki kawan.', 1], ['Nenek memberi kamu kuih.', 0], ['Kamu terlanggar adik.', 1]],
            hint: g('Adakah orang itu menolong kamu, atau adakah kamu membuat salah?', 'Did the person help you, or did you do something wrong?'),
            why: g('Pensel, bantuan dan kuih: terima kasih. Lewat, terpijak kaki dan terlanggar adik: maaf.', 'A pencil, help and a cake: thank you. Being late, stepping on a foot and bumping into someone: sorry.') },
          { type: 'choice', fig: pic('prt-almari', 'Bola Ali di atas almari yang tinggi. Ayah berdiri di sebelah almari.'),
            text: g('Bola Ali di atas almari. Ali mahu ayah mengambilnya.', 'Ali’s ball is on top of the cupboard. Ali wants Dad to get it.'),
            ask: g('Ayah orang dewasa. Ayat manakah yang paling sopan?', 'Dad is a grown up. Which sentence is the most polite?'),
            options: ['Ayah, ambil bola saya cepat.', 'Ayah, tolong ambil bola saya.', 'Ambil bola saya, ayah.'], answer: 1,
            wrong: { 0: g('Ayat ini menyuruh ayah supaya cepat. Bunyinya kasar kepada orang dewasa.', 'This tells Dad to hurry. It sounds rude to a grown up.'),
              2: g('Ali memanggil ayah, tetapi dia menyuruh sahaja. Kata apakah yang menjadikan ayat itu sopan?', 'Ali calls Dad, but he only gives an order. Which word makes it polite?') },
            hint: g('Panggil ayah dahulu, kemudian minta dengan sopan.', 'Call Dad first, then ask politely.'),
            why: g('“Ayah, tolong ambil bola saya.” Ali memanggil ayah dan menggunakan tolong. Itu sopan.', 'Ali calls Dad and uses tolong. That is polite.') },
          { type: 'order', text: g('Mira dan Amin di dalam kelas.', 'Mira and Amin are in the classroom.'),
            ask: g('Susun perbualan ini mengikut urutan.', 'Put this talk in order.'),
            items: ['Mira: Pensel saya jatuh.', 'Mira: Amin, tolong ambil pensel itu.', 'Amin mengambil pensel itu.', 'Mira: Terima kasih.'],
            hint: g('Apakah yang berlaku dahulu? Bilakah Mira berkata terima kasih?', 'What happens first? When does Mira say thank you?'),
            why: g('Mira meminta bantuan dengan tolong. Selepas Amin menolong, Mira berkata terima kasih.', 'Mira asks for help with tolong. After Amin helps, she says terima kasih.') },
          { type: 'write', fig: pic('prt-pintu', 'Siti membawa kotak yang besar. Emak berdiri di sebelah pintu.'),
            text: g('Siti membawa kotak yang besar. Dia tidak dapat membuka pintu.', 'Siti is carrying a big box. She cannot open the door.'),
            ask: g('Tulis ayat Siti kepada emak untuk meminta bantuan.', 'Write what Siti says to Mum to ask for help.'),
            min: 3, need: ['tolong'], example: 'Emak, tolong buka pintu.',
            short: g('Tulis ayat yang lengkap: panggil emak, dan minta bantuan.', 'Write a whole sentence: call Mum, and ask for help.'),
            hint: g('Panggil emak dahulu. Kemudian gunakan kata untuk meminta bantuan.', 'Call Mum first. Then use the word for asking for help.'),
            why: g('“Emak, tolong buka pintu.” Siti memanggil emak, menggunakan tolong, dan menamatkan ayat dengan noktah.', 'Siti calls Mum, uses tolong, and ends with a full stop.') },
        ],
        takeaways: [
          g('Kita berkata tolong apabila kita meminta bantuan.', 'We say tolong when we ask for help.'),
          g('Orang menolong kita: terima kasih. Kita membuat salah: maaf.', 'Someone helps us: thank you. We do something wrong: sorry.'),
          g('Dengan orang dewasa, panggil mereka dahulu: Ayah, tolong ambil bola saya.', 'With a grown up, call them first: Ayah, tolong ambil bola saya.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bilakah kita berkata tolong, dan bilakah terima kasih?', 'In your own words: when do we say tolong, and when terima kasih?'),
          ref: g('Kita berkata tolong apabila kita meminta orang menolong kita. Kita berkata terima kasih selepas orang menolong kita.', 'We say tolong when we ask someone to help us. We say terima kasih after they have helped.') },
      },
      {
        id: 'sila', title: 'Sila', mins: 5,
        goal: g('Gunakan sila untuk menjemput orang, dan tolong untuk meminta bantuan.', 'Use sila to invite someone, and tolong to ask for help.'),
        screens: [
          { type: 'choice', fig: pic('prt-bas', 'Di dalam bas. Ali berdiri di sebelah tempat duduk yang kosong. Nenek berdiri dengan tongkat.'),
            text: g('Di dalam bas, Ali bangun dari tempat duduknya. Ada seorang nenek yang berdiri.', 'On the bus, Ali stands up from his seat. An old lady is standing.'),
            ask: g('Ali mahu nenek duduk di tempatnya. Apakah ayat Ali?', 'Ali wants the old lady to sit in his seat. What does Ali say?'),
            options: ['Nenek, sila duduk.', 'Nenek, tolong duduk.', 'Nenek, duduk di sini.'], answer: 0,
            wrong: { 1: W_TOLONG('Ali meminta nenek menolongnya', 'Is Ali asking her to help him?'),
              2: g('Ayat ini menyuruh sahaja. Kepada orang dewasa, kita bercakap dengan lebih sopan.', 'This only gives an order. With a grown up, we speak more politely.') },
            hint: g('Ali tidak meminta bantuan. Ali mahu memberi tempat duduknya.', 'Ali is not asking for help. He wants to give her his seat.'),
            why: g('“Nenek, sila duduk.” Ali menjemput nenek duduk di tempatnya. Kita menggunakan sila untuk menjemput orang.', 'Ali invites her to sit in his seat. We use sila to invite someone.') },
          { type: 'say', title: 'Sila',
            text: [g(`Kita berkata ${term('sila')} apabila kita menjemput orang membuat sesuatu.`, 'We say sila when we invite someone to do something.'),
              g('Sila duduk. Sila masuk. Sila makan.', 'Please sit. Please come in. Please eat.')],
            fig: grid([['tolong', 'minta orang menolong kita: Tolong buka pintu.'], ['sila', 'jemput orang: Sila duduk. Sila masuk.']]) },
          { type: 'widget', text: g('Datuk datang ke rumah Siti. Siti membuka pintu.', 'Grandad comes to Siti’s house. Siti opens the door.'),
            ask: g('Pilih kata untuk ayat Siti.', 'Choose the word for Siti’s sentence.'),
            widget: { type: 'prt-papan', stage: 'talk', scene: 'datuk', lead: 'Datuk, ', rest: 'masuk.', words: ['tolong', 'sila'], want: 'sila',
              wrong: { tolong: W_TOLONG('Siti meminta datuk menolongnya', 'Is Siti asking Grandad to help her?') } },
            hint: g('Siti menjemput datuk masuk ke rumah.', 'Siti is inviting Grandad into the house.'),
            why: g('“Datuk, sila masuk.” Siti menjemput datuk masuk. Itu sopan.', 'Siti invites Grandad in. That is polite.') },
          { type: 'choice', fig: pic('prt-botol', 'Siti memegang botol air. Dia tidak dapat membukanya. Ali berdiri di sebelahnya.'),
            text: g('Siti tidak dapat membuka botol airnya.', 'Siti cannot open her water bottle.'),
            ask: g('Apakah ayat Siti kepada Ali?', 'What does Siti say to Ali?'),
            options: ['Ali, sila buka botol ini.', 'Ali, tolong buka botol ini.', 'Ali, buka botol ini cepat.'], answer: 1,
            wrong: { 0: g('Sila untuk menjemput orang, seperti sila duduk. Adakah Siti menjemput Ali, atau meminta bantuan?', 'Sila is for inviting someone, like sila duduk. Is Siti inviting Ali, or asking for help?'),
              2: g('Ayat ini menyuruh Ali supaya cepat. Bunyinya kasar.', 'This tells Ali to hurry. It sounds rude.') },
            hint: g('Siti memerlukan bantuan Ali.', 'Siti needs Ali’s help.'),
            why: g('“Ali, tolong buka botol ini.” Siti meminta bantuan, jadi dia berkata tolong, bukan sila.', 'Siti is asking for help, so she says tolong, not sila.') },
          { type: 'sort', ask: g('Pilih tolong atau sila untuk setiap ayat.', 'Choose tolong or sila for each sentence.'), bins: ['tolong', 'sila'],
            items: [['… ambil pensel saya yang jatuh.', 0], ['… duduk di sini.', 1], ['… bawa beg saya.', 0], ['… masuk ke rumah saya.', 1], ['… angkat kotak saya.', 0], ['… makan kuih ini.', 1]],
            hint: g('Adakah kamu meminta bantuan, atau menjemput orang?', 'Are you asking for help, or inviting someone?'),
            why: g('Tolong untuk bantuan: ambil, bawa dan angkat untuk kita. Sila untuk menjemput: duduk, masuk dan makan.', 'Tolong is for help: fetch, carry and lift for us. Sila is for inviting: sit, come in and eat.') },
          { type: 'choice', fig: pic('prt-kuih', 'Siti memegang sepinggan kuih dan berkata kepada Amin, Sila ambil kuih ini.'),
            text: g('Siti berkata kepada Amin, “Sila ambil kuih ini.”', 'Siti says to Amin, “Sila ambil kuih ini.”'),
            ask: g('Apakah maksud Siti?', 'What does Siti mean?'),
            options: ['Amin boleh mengambil kuih itu.', 'Siti mahu Amin menolongnya.'], answer: 0,
            wrong: { 1: g('Untuk meminta bantuan, Siti akan berkata tolong. Siti berkata sila.', 'To ask for help, Siti would say tolong. She said sila.') },
            hint: g('Sila menjemput orang. Siti menjemput Amin membuat apa?', 'Sila invites someone. What is Siti inviting Amin to do?'),
            why: g('Sila bermaksud Siti menjemput Amin. Amin boleh mengambil kuih itu dan memakannya.', 'Sila means Siti is inviting Amin. Amin may take the kuih and eat it.') },
          { type: 'widget', fig: pic('prt-tetamu', 'Ali menunjuk ke arah sebuah kerusi. Seorang tetamu berdiri di sebelah kanan.'),
            text: g('Ada tetamu di rumah Ali. Ali mahu tetamu itu duduk di kerusi.', 'There is a guest at Ali’s house. Ali wants the guest to sit on the chair.'),
            ask: g('Bina ayat Ali.', 'Build what Ali says.'),
            widget: { type: 'build', words: ['Sila', 'duduk', 'di', 'sini', '.'], extra: ['Tolong'],
              hint: g('Mulakan dengan kata untuk menjemput orang.', 'Start with the word for inviting someone.'),
              wrong: { Tolong: W_TOLONG('Ali meminta tetamu menolongnya', 'Is Ali asking the guest to help him?') } },
            why: g('“Sila duduk di sini.” Ali menjemput tetamu itu duduk. Ayat ini berakhir dengan noktah.', 'Ali invites the guest to sit. The sentence ends with a full stop.') },
          { type: 'widget', text: g('Emak membeli roti di kedai. Penjual itu mahu emak datang ke kedainya lagi.', 'Mum buys bread at a shop. The shopkeeper wants her to come back to the shop.'),
            ask: g('Pilih kata untuk ayat penjual itu.', 'Choose the word for what the shopkeeper says.'),
            widget: { type: 'prt-papan', stage: 'talk', scene: 'kedai', lead: 'Terima kasih. ', rest: 'datang lagi.', words: ['tolong', 'sila'], want: 'sila',
              wrong: { tolong: W_TOLONG('penjual itu meminta emak menolongnya', 'Is the shopkeeper asking Mum to help him?') } },
            hint: g('Adakah penjual itu memerlukan bantuan, atau menjemput emak?', 'Does the shopkeeper need help, or is he inviting Mum?'),
            why: g('“Terima kasih. Sila datang lagi.” Penjual itu menjemput emak datang lagi. Kita sering mendengar ayat ini di kedai.', 'The shopkeeper invites Mum to come again. We often hear this in shops.') },
          { type: 'fill', text: g('Mira menulis kad jemputan untuk Ali.', 'Mira writes an invitation card for Ali.'),
            ask: g('Isi tempat kosong dalam kad itu.', 'Fill in the gap in the card.'),
            template: '<span class="prt-kad">Kepada Ali,<br>{0} datang ke majlis hari jadi saya pada hari Sabtu.<br>Daripada Mira</span>',
            bank: ['Sila', 'Tolong'], answers: ['Sila'],
            wrong: { Tolong: W_TOLONG('Mira meminta Ali menolongnya', 'Is Mira asking Ali to help her?') },
            hint: g('Mira mahu Ali datang ke majlisnya. Mira menjemput atau meminta bantuan?', 'Mira wants Ali to come to her party. Is she inviting him or asking for help?'),
            why: g('“Sila datang ke majlis hari jadi saya.” Mira menjemput Ali. Kad jemputan menggunakan sila.', 'Mira is inviting Ali. An invitation card uses sila.') },
        ],
        takeaways: [
          g('Kita berkata sila apabila kita menjemput orang: Sila duduk. Sila masuk.', 'We say sila when we invite someone: please sit, please come in.'),
          g('Kita berkata tolong apabila kita meminta bantuan: Tolong buka botol ini.', 'We say tolong when we ask for help: please open this bottle.'),
          g('“Sila ambil kuih ini” bermaksud orang itu boleh mengambilnya.', '“Sila ambil kuih ini” means the person may take it.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara sila dengan tolong?', 'In your own words: what is the difference between sila and tolong?'),
          ref: g('Sila untuk menjemput orang membuat sesuatu, seperti duduk atau masuk. Tolong untuk meminta orang menolong kita.', 'Sila invites someone to do something, like sit or come in. Tolong asks someone to help us.') },
      },
      {
        id: 'jangan-mari', title: 'Jangan dan mari', mins: 5,
        goal: g('Gunakan jangan apabila sesuatu tidak boleh dibuat, dan mari untuk mengajak kawan.', 'Use jangan when something must not be done, and mari to ask friends to join you.'),
        screens: [
          { type: 'choice', fig: pic('prt-kelas', 'Di dalam kelas ada papan tanda: Jangan berlari di dalam kelas. Ali sedang berlari.'),
            text: g('Lihat papan tanda di dalam kelas.', 'Look at the sign in the classroom.'),
            ask: g('Bolehkah Ali berlari di dalam kelas?', 'May Ali run in the classroom?'),
            options: ['Boleh.', 'Tidak boleh.'], answer: 1, cols: true,
            wrong: { 0: g('Baca kata pertama pada papan tanda sekali lagi.', 'Read the first word on the sign again.') },
            hint: g('Baca papan tanda. Apakah kata yang pertama?', 'Read the sign. What is the first word?'),
            why: g('Papan tanda itu berkata, “Jangan berlari di dalam kelas.” Jangan bermaksud kita tidak boleh membuatnya.', 'The sign says not to run in the classroom. Jangan means we must not do it.') },
          { type: 'say', title: 'Jangan',
            text: [g(`Kita berkata ${term('jangan')} apabila sesuatu tidak boleh dibuat.`, 'We say jangan (do not) when something must not be done.'),
              g('Kata jangan datang dahulu. Kemudian kita sebut perkara yang tidak boleh dibuat.', 'The word jangan comes first. Then we say the thing that must not be done.')],
            fig: line(`${hl('Jangan')} berlari di dalam kelas.`) },
          { type: 'choice', fig: pic('prt-kolam', 'Adik berlari di tepi kolam renang. Siti melihatnya.'),
            text: g('Adik berlari di tepi kolam renang. Lantainya licin.', 'Siti’s little brother is running beside the pool. The floor is slippery.'),
            ask: g('Apakah ayat Siti kepada adik?', 'What does Siti say to her little brother?'),
            options: ['Adik, tidak berlari di tepi kolam.', 'Adik, jangan berlari di tepi kolam.', 'Adik, sila berlari di tepi kolam.'], answer: 1,
            wrong: { 0: g('Tidak untuk ayat yang memberitahu, seperti “Adik tidak berlari.” Siti mahu adik berhenti berlari. Kata apakah untuk itu?', 'Tidak is for telling sentences, like “Adik tidak berlari” (he is not running). Siti wants him to stop. Which word is for that?'),
              2: g('Sila menjemput adik berlari. Adakah berlari di tepi kolam selamat?', 'Sila invites him to run. Is running beside the pool safe?') },
            hint: g('Kata manakah yang kita gunakan apabila sesuatu tidak boleh dibuat?', 'Which word do we use when something must not be done?'),
            why: g('“Adik, jangan berlari di tepi kolam.” Kita menggunakan jangan, bukan tidak, apabila kita menyuruh orang supaya tidak membuat sesuatu.', 'We use jangan, not tidak, when we tell someone not to do something.') },
          { type: 'sort', ask: g('Pilih tidak atau jangan untuk setiap ayat.', 'Choose tidak or jangan for each sentence.'), bins: ['tidak', 'jangan'],
            items: [['Kucing itu … makan.', 0], ['… sentuh kucing itu.', 1], ['Saya … suka hujan.', 0], ['… bising di dalam kelas.', 1], ['Adik … mahu tidur.', 0], ['… lupa bawa payung.', 1]],
            hint: g('Adakah ayat itu memberitahu sesuatu, atau menyuruh orang supaya tidak membuat sesuatu?', 'Does the sentence tell us something, or tell someone not to do something?'),
            why: g('Tidak memberitahu: Saya tidak suka hujan. Jangan menyuruh orang supaya tidak membuat sesuatu: Jangan bising di dalam kelas.', 'Tidak tells us something. Jangan tells someone not to do something.') },
          { type: 'choice', fig: pic('prt-bola', 'Ali ada sebiji bola. Siti dan Amin berdiri di sebelahnya.'),
            text: g('Ali ada bola. Dia mahu Siti dan Amin bermain bersamanya.', 'Ali has a ball. He wants Siti and Amin to play with him.'),
            ask: g('Apakah ayat Ali?', 'What does Ali say?'),
            options: ['Sila kita bermain bola.', 'Mari kita bermain bola.', 'Tolong kita bermain bola.'], answer: 1,
            wrong: { 0: g('Sila menjemput orang lain membuat sesuatu. Ali mahu bermain juga. Adakah sila kita betul?', 'Sila invites others to do something. Ali wants to play too. Is sila kita right?'),
              2: g('Tolong untuk meminta bantuan. Adakah Ali meminta bantuan?', 'Tolong is for asking for help. Is Ali asking for help?') },
            hint: g('Ali mahu bermain bersama Siti dan Amin.', 'Ali wants to play together with Siti and Amin.'),
            why: g('“Mari kita bermain bola.” Ali mengajak kawannya bermain bersama. Kita menggunakan mari untuk mengajak.', 'Ali asks his friends to play with him. We use mari to ask others to join us.') },
          { type: 'say', title: 'Mari',
            text: [g(`Kita berkata ${term('mari')} apabila kita mengajak orang membuat sesuatu bersama kita.`, 'We say mari when we ask others to do something with us.'),
              g('Selepas mari, sering ada kata kita. Mari kita bermain.', 'After mari there is often the word kita, which means you and me. Mari kita bermain means let us play.')],
            fig: grid([['jangan', 'tidak boleh dibuat: Jangan bising.'], ['mari', 'buat bersama: Mari kita bermain.']]) },
          { type: 'widget', text: g('Loceng rehat berbunyi. Siti mahu pergi ke kantin bersama Mira.', 'The recess bell rings. Siti wants to go to the canteen with Mira.'),
            ask: g('Pilih kata untuk ayat Siti.', 'Choose the word for Siti’s sentence.'),
            widget: { type: 'prt-papan', stage: 'talk', scene: 'rehat', lead: 'Mira, ', rest: 'kita pergi ke kantin.', want: 'mari',
              wrong: { tolong: g('Tolong untuk meminta bantuan. Adakah Siti memerlukan bantuan?', 'Tolong is for asking for help. Does Siti need help?'),
                sila: g('Sila menjemput Mira pergi seorang diri. Siti mahu pergi juga.', 'Sila invites Mira to go on her own. Siti wants to go too.'),
                jangan: g('Jangan bermaksud mereka tidak boleh pergi. Adakah Siti mahu begitu?', 'Jangan means they must not go. Is that what Siti wants?') } },
            hint: g('Siti mahu pergi bersama Mira. Kata apakah untuk mengajak?', 'Siti wants to go together with Mira. Which word asks someone to join you?'),
            why: g('“Mira, mari kita pergi ke kantin.” Siti mengajak Mira pergi bersamanya.', 'Siti asks Mira to go with her.') },
          { type: 'widget', fig: pic('prt-bunga', 'Di taman. Amin mahu memetik bunga. Siti berdiri di sebelahnya.'),
            text: g('Di taman, Amin mahu memetik bunga.', 'At the park, Amin wants to pick a flower.'),
            ask: g('Bina ayat Siti kepada Amin.', 'Build what Siti says to Amin.'),
            widget: { type: 'build', words: ['Jangan', 'petik', 'bunga', 'itu', '.'], extra: ['Tidak'],
              hint: g('Mulakan dengan kata untuk perkara yang tidak boleh dibuat.', 'Start with the word for something that must not be done.'),
              wrong: { Tidak: g('Tidak untuk ayat yang memberitahu, seperti “Amin tidak memetik bunga.” Siti mahu Amin berhenti.', 'Tidak is for telling sentences. Siti wants Amin to stop.') } },
            why: g('“Jangan petik bunga itu.” Bunga di taman tidak boleh dipetik, jadi Siti berkata jangan.', 'Flowers in the park must not be picked, so Siti says jangan.') },
          { type: 'fill', fig: pic('prt-tidur', 'Adik tidur di atas katil. Ali bermain dengan bising. Siti berdiri di sebelahnya.'),
            text: g('Adik sedang tidur. Ali bermain dengan bising.', 'Their little brother is asleep. Ali is playing noisily.'),
            ask: g('Isi tempat kosong dalam ayat Siti.', 'Fill in the gaps in what Siti says.'),
            template: '“{0} bising, Ali. Adik sedang tidur. {1} kita bermain di luar.”',
            bank: ['Jangan', 'Mari', 'Tidak', 'Sila'], answers: ['Jangan', 'Mari'],
            wrong: { Tidak: g('Tidak untuk ayat yang memberitahu. Siti mahu Ali berhenti membuat bising dan bermain bersamanya.', 'Tidak is for telling sentences. Siti wants Ali to stop being noisy and to play with her.'),
              Sila: g('Sila menjemput orang lain membuat sesuatu. Adakah Siti menjemput Ali membuat bising, atau bermain seorang diri?', 'Sila invites someone else to do something. Is Siti inviting Ali to be noisy, or to play on his own?'),
              Mari: g('Mari mengajak Ali membuat sesuatu bersama Siti. Adakah Siti mahu membuat bising bersamanya?', 'Mari asks Ali to do something with Siti. Does Siti want to be noisy with him?'),
              Jangan: g('Jangan bermaksud mereka tidak boleh bermain di luar. Adakah Siti mahu begitu?', 'Jangan would mean they must not play outside. Is that what Siti wants?') },
            hint: g('Apakah yang Siti mahu Ali berhenti buat? Apakah yang Siti mahu buat bersama Ali?', 'What does Siti want Ali to stop doing? What does she want to do with him?'),
            why: g('“Jangan bising, Ali. Adik sedang tidur. Mari kita bermain di luar.” Jangan untuk perkara yang tidak boleh dibuat. Mari untuk mengajak.', 'Jangan for what must not be done. Mari to ask someone to join you.') },
        ],
        takeaways: [
          g('Kita berkata jangan apabila sesuatu tidak boleh dibuat: Jangan berlari di dalam kelas.', 'We say jangan when something must not be done.'),
          g('Jangan, bukan tidak. Tidak untuk ayat yang memberitahu: Saya tidak suka hujan.', 'Jangan, not tidak. Tidak is for telling sentences.'),
          g('Kita berkata mari apabila kita mengajak orang membuat sesuatu bersama kita: Mari kita bermain.', 'We say mari when we ask others to do something with us.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bilakah kita berkata jangan, dan bilakah mari?', 'In your own words: when do we say jangan, and when mari?'),
          ref: g('Kita berkata jangan apabila sesuatu tidak boleh dibuat. Kita berkata mari apabila kita mengajak orang membuat sesuatu bersama kita.', 'We say jangan when something must not be done. We say mari when we ask others to do something with us.') },
      },
      {
        id: 'papan-tanda', title: 'Papan tanda dan arahan', mins: 5,
        goal: g('Baca dan bina papan tanda dengan sila dan jangan, dan pilih kata yang sesuai.', 'Read and build signs with sila and jangan, and choose the word that fits.'),
        screens: [
          { type: 'widget', text: g('Ini papan tanda di tepi rumput di taman.', 'This is a sign next to the grass in the park.'),
            ask: g('Pilih kata untuk papan tanda ini.', 'Choose the word for this sign.'),
            widget: { type: 'prt-papan', stage: 'sign', place: 'taman', rest: 'pijak rumput.', words: ['sila', 'jangan'], want: 'jangan',
              wrong: { sila: g('Sila menjemput semua orang memijak rumput. Adakah taman mahu orang memijak rumput?', 'Sila would invite everyone to step on the grass. Does the park want that?') } },
            hint: g('Papan tanda ini menjaga rumput.', 'This sign looks after the grass.'),
            why: g('“Jangan pijak rumput.” Papan tanda ini memberitahu kita supaya tidak memijak rumput.', 'This sign tells us not to step on the grass.') },
          { type: 'say', title: 'Papan tanda',
            text: [g(`${term('Papan tanda')} memberi ${term('arahan')}. Ia memberitahu kita apa yang perlu dibuat.`, 'A sign gives an instruction. It tells us what to do.'),
              g('Sila: buat perkara ini. Jangan: perkara ini tidak boleh dibuat.', 'Sila: please do this. Jangan: this must not be done.')],
            fig: box('<div class="prt-mini"><span><b>Sila</b>beratur.</span><span><b>Jangan</b>buang sampah.</span></div>') },
          { type: 'widget', text: g('Ini papan tanda di kantin sekolah.', 'This is a sign in the school canteen.'),
            ask: g('Murid mesti beratur untuk membeli makanan. Pilih kata untuk papan tanda ini.', 'Pupils must queue to buy food. Choose the word for this sign.'),
            widget: { type: 'prt-papan', stage: 'sign', place: 'kantin', rest: 'beratur.', words: ['sila', 'jangan'], want: 'sila',
              wrong: { jangan: g('Jangan beratur bermaksud murid tidak boleh beratur. Lihat murid dalam gambar.', 'Jangan beratur would mean pupils must not queue. Look at the pupils in the picture.') } },
            hint: g('Kantin mahu murid beratur dengan sopan.', 'The canteen wants pupils to queue politely.'),
            why: g('“Sila beratur.” Papan tanda ini meminta murid beratur dengan sopan.', 'This sign asks pupils politely to queue.') },
          { type: 'sort', ask: g('Pilih sila atau jangan untuk setiap papan tanda.', 'Choose sila or jangan for each sign.'), bins: ['sila', 'jangan'],
            items: [['… buang sampah ke dalam tong sampah.', 0], ['… buang sampah di atas lantai.', 1], ['… basuh tangan.', 0], ['… bising.', 1], ['… tunggu di sini.', 0], ['… berlari di tepi kolam.', 1]],
            hint: g('Adakah perkara itu baik untuk dibuat, atau tidak boleh dibuat?', 'Is it a good thing to do, or something that must not be done?'),
            why: g('Sila: buang sampah ke dalam tong sampah, basuh tangan, tunggu di sini. Jangan: buang sampah di atas lantai, bising, berlari di tepi kolam.', 'Sila for things to do. Jangan for things that must not be done.') },
          { type: 'choice', fig: pic('prt-tong', 'Papan tanda di sebelah tong sampah: Sila buang sampah ke dalam tong sampah.'),
            ask: g('Apakah maksud papan tanda ini?', 'What does this sign mean?'),
            options: ['Kita patut membuang sampah ke dalam tong sampah.', 'Kita tidak boleh membuang sampah ke dalam tong sampah.', 'Kita boleh membuang sampah di atas lantai.'], answer: 0,
            wrong: { 1: g('Itu maksud papan tanda jangan. Baca kata pertama pada papan tanda ini.', 'That is what a jangan sign would mean. Read the first word on this sign.'),
              2: g('Papan tanda ini tidak menyebut lantai. Baca papan tanda sekali lagi.', 'This sign does not say anything about the floor. Read it again.') },
            hint: g('Baca kata pertama pada papan tanda.', 'Read the first word on the sign.'),
            why: g('“Sila buang sampah ke dalam tong sampah.” Sila meminta kita membuat sesuatu dengan sopan.', 'Sila asks us politely to do something.') },
          { type: 'widget', fig: pic('prt-perpus', 'Di perpustakaan. Ada papan tanda yang kosong. Siti sedang membaca.'),
            text: g('Perpustakaan perlu senyap. Murid sedang membaca.', 'The library needs to be quiet. Pupils are reading.'),
            ask: g('Bina papan tanda untuk perpustakaan.', 'Build a sign for the library.'),
            widget: { type: 'build', words: ['Jangan', 'bising', 'di', 'perpustakaan', '.'], extra: ['Tidak', '?'],
              hint: g('Mulakan dengan kata untuk perkara yang tidak boleh dibuat.', 'Start with the word for something that must not be done.'),
              wrong: { Tidak: g('Tidak untuk ayat yang memberitahu, seperti “Saya tidak bising.” Papan tanda ini memberi arahan.', 'Tidak is for telling sentences, like “I am not noisy.” This sign gives an instruction.'),
                '?': g('Tanda soal untuk soalan. Papan tanda ini tidak bertanya.', 'A question mark is for a question. This sign does not ask anything.') } },
            why: g('“Jangan bising di perpustakaan.” Papan tanda ini bermula dengan jangan dan berakhir dengan noktah.', 'This sign starts with jangan and ends with a full stop.') },
          { type: 'widget', text: g('Adik mahu menyentuh periuk. Periuk itu sangat panas.', 'Her little brother wants to touch the pot. The pot is very hot.'),
            ask: g('Pilih kata untuk ayat Siti.', 'Choose the word for Siti’s sentence.'),
            widget: { type: 'prt-papan', stage: 'talk', scene: 'periuk', lead: 'Adik, ', rest: 'sentuh periuk itu.', want: 'jangan',
              wrong: { tolong: g('Tolong untuk meminta bantuan. Adakah Siti mahu adik menyentuh periuk yang panas?', 'Tolong is for asking for help. Does Siti want him to touch the hot pot?'),
                sila: g('Sila menjemput adik menyentuh periuk. Periuk itu panas. Adakah itu selamat?', 'Sila would invite him to touch the pot. It is hot. Is that safe?'),
                mari: g('Mari mengajak adik menyentuh periuk bersama Siti. Adakah itu selamat?', 'Mari would ask him to touch it together with Siti. Is that safe?') } },
            hint: g('Adakah selamat menyentuh periuk yang panas?', 'Is it safe to touch a hot pot?'),
            why: g('“Adik, jangan sentuh periuk itu.” Periuk itu panas, jadi Siti berkata jangan.', 'The pot is hot, so Siti says jangan.') },
          { type: 'choice', text: g('Cikgu mahu semua murid keluar ke padang bersamanya.', 'The teacher wants all the pupils to come out to the field with her.'),
            ask: g('Apakah ayat cikgu?', 'What does the teacher say?'),
            options: ['Mari kita pergi ke padang.', 'Jangan pergi ke padang.', 'Tolong pergi ke padang.'], answer: 0,
            wrong: { 1: g('Jangan bermaksud murid tidak boleh pergi. Adakah cikgu mahu begitu?', 'Jangan means the pupils must not go. Is that what the teacher wants?'),
              2: g('Tolong untuk meminta bantuan. Adakah cikgu meminta bantuan?', 'Tolong is for asking for help. Is the teacher asking for help?') },
            hint: g('Cikgu akan pergi bersama murid.', 'The teacher will go together with the pupils.'),
            why: g('“Mari kita pergi ke padang.” Cikgu mengajak murid pergi bersamanya.', 'The teacher asks the pupils to come with her.') },
          { type: 'write', fig: pic('prt-kosong', 'Sebuah papan tanda yang kosong di dalam kelas.'),
            text: g('Kelas kamu mahu papan tanda yang baru.', 'Your class wants a new sign.'),
            ask: g('Tulis satu papan tanda untuk kelas kamu. Mulakan dengan sila atau jangan.', 'Write one sign for your class. Start with sila or jangan.'),
            min: 2, need: [['sila', 'jangan']], example: 'Jangan bising di dalam kelas.',
            short: g('Tambah perkataan supaya papan tanda itu lengkap.', 'Add words so the sign is whole.'),
            hint: g('Fikirkan peraturan di dalam kelas. Akhiri dengan noktah.', 'Think of a class rule. End with a full stop.'),
            why: g('Papan tanda yang baik bermula dengan sila atau jangan dan berakhir dengan noktah. Contohnya, “Sila beratur.” atau “Jangan bising di dalam kelas.”', 'A good sign starts with sila or jangan and ends with a full stop.') },
        ],
        takeaways: [
          g('Papan tanda sila meminta kita membuat sesuatu: Sila beratur.', 'A sila sign asks us to do something.'),
          g('Papan tanda jangan memberitahu apa yang tidak boleh dibuat: Jangan pijak rumput.', 'A jangan sign tells us what must not be done.'),
          g('Papan tanda dan arahan berakhir dengan noktah.', 'Signs and instructions end with a full stop.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara papan tanda sila dengan papan tanda jangan?', 'In your own words: what is the difference between a sila sign and a jangan sign?'),
          ref: g('Papan tanda sila meminta kita membuat sesuatu dengan sopan. Papan tanda jangan memberitahu kita apa yang tidak boleh dibuat.', 'A sila sign politely asks us to do something. A jangan sign tells us what must not be done.') },
      },
    ],
    keyIdeas: [
      { id: 'tolong', text: g('<b>Tolong</b> untuk meminta orang membantu kita: Tolong ambil buku itu.', 'Tolong is for asking someone to help you.'),
        say: g('Bilakah kita berkata tolong?', 'When do we say tolong?') },
      { id: 'terima-kasih', text: g('Apabila orang menolong kita, kita berkata <b>terima kasih</b>. Apabila kita membuat salah, kita berkata <b>maaf</b>.', 'We say thank you when someone helps us, and sorry when we have done something wrong.'),
        say: g('Bilakah kita berkata terima kasih, dan bilakah maaf?', 'When do we say terima kasih, and when maaf?') },
      { id: 'sila', text: g('<b>Sila</b> untuk menjemput orang membuat sesuatu: Sila duduk. Sila masuk.', 'Sila is for inviting someone to do something.'),
        say: g('Apakah perbezaan antara sila dengan tolong?', 'What is the difference between sila and tolong?') },
      { id: 'jangan', text: g('<b>Jangan</b> untuk perkara yang tidak boleh dibuat: Jangan berlari di dalam kelas. Kita tidak berkata “Tidak berlari.”', 'Jangan is for something that must not be done. We do not say “Tidak berlari.”'),
        say: g('Bilakah kita berkata jangan, dan mengapa bukan tidak?', 'When do we say jangan, and why not tidak?') },
      { id: 'mari', text: g('<b>Mari</b> untuk mengajak orang membuat sesuatu bersama kita: Mari kita bermain.', 'Mari is for asking others to do something with us.'),
        say: g('Bilakah kita berkata mari?', 'When do we say mari?') },
      { id: 'sopan', text: g('Dengan orang dewasa, panggil mereka dahulu dan gunakan tolong atau sila: Ayah, tolong ambil bola saya. Nenek, sila duduk.', 'With grown ups, call them first and use tolong or sila.'),
        say: g('Bagaimanakah kita bercakap dengan sopan kepada orang dewasa?', 'How do we speak politely to a grown up?') },
      { id: 'papan-tanda', text: g('<b>Papan tanda</b> sering bermula dengan sila atau jangan, dan berakhir dengan noktah: Sila beratur. Jangan buang sampah.', 'Signs often start with sila or jangan, and end with a full stop.'),
        say: g('Bagaimanakah papan tanda bermula dan berakhir?', 'How does a sign start and end?') },
    ],
    glossary: [
      { term: 'tolong', def: g('Kata untuk meminta orang membantu kita. Tolong ambil buku itu.', 'Please, when you ask someone to help you.') },
      { term: 'sila', def: g('Kata untuk menjemput orang membuat sesuatu. Sila duduk.', 'Please, when you invite someone to do something.') },
      { term: 'jangan', def: g('Kata untuk perkara yang tidak boleh dibuat. Jangan bising.', 'Do not.') },
      { term: 'mari', def: g('Kata untuk mengajak orang membuat sesuatu bersama kita. Mari kita bermain.', 'Let us, or come and join me.') },
      { term: 'terima kasih', def: g('Kata yang kita katakan apabila orang menolong kita.', 'Thank you.') },
      { term: 'maaf', def: g('Kata yang kita katakan apabila kita membuat salah.', 'Sorry.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'tolong', text: g('Cikgu memberi Siti sebatang pensel baru.', 'The teacher gives Siti a new pencil.'),
        ask: g('Apakah ayat Siti kepada cikgu?', 'What does Siti say to the teacher?'),
        options: ['Terima kasih, cikgu.', 'Maaf, cikgu.'], answer: 0, cols: true,
        why: g('“Terima kasih, cikgu.” Kita berkata terima kasih apabila orang memberi atau menolong kita.', 'We say terima kasih when someone gives us something or helps us.') },
      { type: 'widget', lesson: 'tolong', text: g('Beg Amin sangat berat. Dia mahu Ali membantunya.', 'Amin’s bag is very heavy. He wants Ali to help him.'),
        ask: g('Bina ayat Amin.', 'Build what Amin says.'),
        widget: { type: 'build', words: ['Tolong', 'bawa', 'beg', 'saya', '.'], extra: ['?', 'Jangan'] },
        why: g('“Tolong bawa beg saya.” Amin meminta bantuan dengan tolong. Ayat ini berakhir dengan noktah.', 'Amin asks for help with tolong. The sentence ends with a full stop.') },
      { type: 'choice', lesson: 'sila', text: g('Kawan emak datang ke rumah. Ali membuka pintu.', 'Mum’s friend comes to the house. Ali opens the door.'),
        ask: g('Apakah ayat Ali?', 'What does Ali say?'),
        options: ['Sila masuk.', 'Tolong masuk.', 'Jangan masuk.'], answer: 0, cols: true,
        why: g('“Sila masuk.” Ali menjemput tetamu masuk ke rumah. Kita menggunakan sila untuk menjemput.', 'Ali invites the guest in. We use sila to invite someone.') },
      { type: 'choice', lesson: 'sila', text: g('Ali tidak dapat membuka botol airnya. Dia mahu abang membantunya.', 'Ali cannot open his water bottle. He wants his big brother to help.'),
        ask: g('Apakah ayat Ali kepada abang?', 'What does Ali say to his brother?'),
        options: ['Abang, sila buka botol ini.', 'Abang, tolong buka botol ini.', 'Abang, buka botol ini cepat.'], answer: 1,
        why: g('“Abang, tolong buka botol ini.” Ali meminta bantuan, jadi dia berkata tolong. Sila untuk menjemput orang.', 'Ali is asking for help, so he says tolong. Sila is for inviting someone.') },
      { type: 'fill', lesson: 'jangan-mari', text: g('Cikgu melihat Amin berlari di dalam kelas.', 'The teacher sees Amin running in the classroom.'),
        ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: '“Amin, {0} berlari di dalam kelas.”', bank: ['jangan', 'tidak', 'sila'], answers: ['jangan'],
        why: g('“Amin, jangan berlari di dalam kelas.” Jangan untuk perkara yang tidak boleh dibuat. Tidak untuk ayat yang memberitahu.', 'Jangan is for what must not be done. Tidak is for telling sentences.') },
      { type: 'choice', lesson: 'jangan-mari', text: g('Hari panas. Siti mahu Mira berenang bersamanya.', 'It is a hot day. Siti wants Mira to swim with her.'),
        ask: g('Apakah ayat Siti?', 'What does Siti say?'),
        options: ['Mira, mari kita berenang.', 'Mira, sila kita berenang.', 'Mira, jangan berenang.'], answer: 0,
        why: g('“Mira, mari kita berenang.” Siti mengajak Mira berenang bersamanya. Kita menggunakan mari untuk mengajak.', 'Siti asks Mira to swim with her. We use mari to ask someone to join us.') },
      { type: 'choice', lesson: 'papan-tanda', fig: pic('prt-rumput', 'Papan tanda di taman: Jangan pijak rumput.'),
        ask: g('Apakah maksud papan tanda ini?', 'What does this sign mean?'),
        options: ['Kita tidak boleh memijak rumput.', 'Kita boleh bermain di atas rumput.', 'Kita mesti memotong rumput.'], answer: 0,
        why: g('“Jangan pijak rumput.” Jangan bermaksud kita tidak boleh membuatnya.', 'Jangan means we must not do it.') },
      { type: 'widget', lesson: 'papan-tanda', text: g('Kantin sekolah mahu papan tanda supaya murid beratur dengan sopan.', 'The school canteen wants a sign so that pupils queue politely.'),
        ask: g('Bina papan tanda itu.', 'Build the sign.'),
        widget: { type: 'build', words: ['Sila', 'beratur', 'di', 'sini', '.'], extra: ['Jangan', '?'] },
        why: g('“Sila beratur di sini.” Sila meminta murid beratur dengan sopan. Papan tanda berakhir dengan noktah.', 'Sila asks pupils politely to queue. A sign ends with a full stop.') },
    ],
    explain: [
      { q: g('Siti tidak dapat membuka botol airnya. Dia berkata kepada Ali, “Sila buka botol ini.” Adakah Siti menggunakan kata yang betul? Mengapa?',
        'Siti cannot open her water bottle. She says to Ali, “Sila buka botol ini.” Did Siti use the right word? Why? You may answer in Malay or English.'),
        points: [g('Siti tidak menggunakan kata yang betul.', 'Siti did not use the right word.'),
          g('Sila untuk menjemput orang, seperti sila duduk.', 'Sila is for inviting someone, like sila duduk.'),
          g('Siti meminta bantuan, jadi dia patut berkata tolong.', 'Siti is asking for help, so she should say tolong.')],
        model: g('Tidak betul. Sila untuk menjemput orang membuat sesuatu, seperti sila duduk. Siti meminta Ali menolongnya, jadi dia patut berkata, “Tolong buka botol ini.”',
          'No. Sila is for inviting someone to do something, like sila duduk. Siti is asking Ali to help her, so she should say, “Tolong buka botol ini.”') },
      { q: g('Adik berlari di tepi kolam. Ali berkata, “Tidak berlari.” Kata manakah yang patut Ali gunakan? Mengapa?',
        'Ali’s little brother is running beside the pool. Ali says, “Tidak berlari.” Which word should Ali use? Why? You may answer in Malay or English.'),
        points: [g('Ali patut menggunakan jangan.', 'Ali should use jangan.'),
          g('Jangan untuk menyuruh orang supaya tidak membuat sesuatu.', 'Jangan tells someone not to do something.'),
          g('Tidak untuk ayat yang memberitahu, seperti “Adik tidak berlari.”', 'Tidak is for telling sentences, like “Adik tidak berlari.”')],
        model: g('Ali patut berkata, “Jangan berlari di tepi kolam.” Jangan menyuruh adik supaya tidak berlari. Tidak digunakan dalam ayat yang memberitahu, seperti “Adik tidak berlari.”',
          'Ali should say, “Jangan berlari di tepi kolam.” Jangan tells his brother not to run. Tidak is used in telling sentences, like “Adik tidak berlari.”') },
    ],
    simulate: [
      { title: 'Ubah papan tanda',
        intro: g('Pilih satu tempat. Tekan tolong, sila, jangan atau mari, dan baca papan tanda itu.', 'Choose a place. Tap tolong, sila, jangan or mari, and read the sign.'),
        widget: { type: 'prt-papan', sets: SIGN_SETS },
        prompts: [
          g('Tekan setiap kata untuk papan tanda di taman. Kata manakah yang sesuai?', 'Tap each word for the park sign. Which word fits?'),
          g('Cari dua papan tanda yang sesuai dengan sila, dan tiga yang sesuai dengan jangan.', 'Find two signs that fit sila, and three that fit jangan.'),
          g('Pada papan tanda tandas, cuba jangan. Mengapa ayat itu pelik?', 'On the toilet sign, try jangan. Why is that sentence odd?'),
        ] },
      { title: 'Apa kata kamu?',
        intro: g('Pilih satu cerita. Tekan satu kata, dan baca ayat itu.', 'Choose a story. Tap a word, and read the sentence.'),
        widget: { type: 'prt-papan', sets: TALK_SETS },
        prompts: [
          g('Pilih Nenek. Cuba tolong, kemudian sila. Kata manakah yang lebih sopan?', 'Choose Nenek. Try tolong, then sila. Which word is more polite?'),
          g('Pilih Ayah. Mengapa tolong sesuai di sini?', 'Choose Ayah. Why does tolong fit here?'),
          g('Pilih Kawan. Kata manakah yang boleh datang sebelum kita?', 'Choose Kawan. Which word can come before kita?'),
        ] },
      { title: 'Pilih kata yang sesuai', intro: g('Baca cerita, kemudian pilih kata untuk ayat itu.', 'Read the story, then choose the word for the sentence.'),
        screens: [
          { type: 'fill', text: g('Pemadam Ali jatuh di sebelah kaki Siti.', 'Ali’s rubber has fallen next to Siti’s foot.'), ask: PICK,
            template: '“Siti, {0} ambil pemadam saya.”', bank: ['tolong', 'sila', 'jangan', 'mari'], answers: ['tolong'],
            wrong: { sila: g('Sila untuk menjemput orang. Adakah Ali menjemput Siti?', 'Sila is for inviting someone. Is Ali inviting Siti?'),
              jangan: g('Jangan bermaksud Siti tidak boleh mengambilnya. Adakah Ali mahu begitu?', 'Jangan means Siti must not pick it up. Is that what Ali wants?'),
              mari: g('Mari mengajak orang membuat sesuatu bersama kita. Adakah Ali mahu mengambilnya bersama Siti?', 'Mari asks someone to do something with us. Does Ali want to pick it up with Siti?') },
            hint: g('Ali memerlukan bantuan Siti.', 'Ali needs Siti’s help.'),
            why: g('“Siti, tolong ambil pemadam saya.” Ali meminta bantuan dengan tolong.', 'Ali asks for help with tolong.') },
          { type: 'fill', text: g('Ada tetamu di rumah. Emak mahu tetamu itu duduk.', 'There is a guest at home. Mum wants the guest to sit down.'), ask: PICK,
            template: '“{0} duduk.”', bank: ['Tolong', 'Sila', 'Jangan', 'Mari'], answers: ['Sila'],
            wrong: { Tolong: W_TOLONG('emak meminta tetamu menolongnya', 'Is Mum asking the guest to help her?'),
              Jangan: g('Jangan bermaksud tetamu tidak boleh duduk. Adakah emak mahu begitu?', 'Jangan means the guest must not sit. Is that what Mum wants?'),
              Mari: g('Mari mengajak tetamu duduk bersama emak. Emak menjemput tetamu itu duduk.', 'Mari asks the guest to sit with Mum. Mum is inviting the guest to sit.') },
            hint: g('Emak menjemput tetamu.', 'Mum is inviting the guest.'),
            why: g('“Sila duduk.” Emak menjemput tetamu itu duduk dengan sopan.', 'Mum politely invites the guest to sit.') },
          { type: 'fill', text: g('Adik mahu memanjat pagar yang tinggi.', 'Siti’s little brother wants to climb a high fence.'), ask: PICK,
            template: '“Adik, {0} panjat pagar itu.”', bank: ['tolong', 'sila', 'jangan', 'mari'], answers: ['jangan'],
            wrong: { tolong: g('Tolong meminta adik memanjat pagar. Adakah itu selamat?', 'Tolong asks him to climb the fence. Is that safe?'),
              sila: g('Sila menjemput adik memanjat pagar. Adakah itu selamat?', 'Sila invites him to climb the fence. Is that safe?'),
              mari: g('Mari mengajak adik memanjat pagar bersama kita. Adakah itu selamat?', 'Mari asks him to climb the fence with us. Is that safe?') },
            hint: g('Adakah selamat memanjat pagar yang tinggi?', 'Is it safe to climb a high fence?'),
            why: g('“Adik, jangan panjat pagar itu.” Memanjat pagar yang tinggi tidak selamat.', 'Climbing a high fence is not safe.') },
          { type: 'fill', text: g('Mira mahu Amin dan Siti menyanyi bersamanya.', 'Mira wants Amin and Siti to sing with her.'), ask: PICK,
            template: '“{0} kita menyanyi.”', bank: ['Tolong', 'Sila', 'Jangan', 'Mari'], answers: ['Mari'],
            wrong: { Tolong: g('Kita tidak berkata tolong kita. Adakah Mira meminta bantuan?', 'We do not say tolong kita. Is Mira asking for help?'),
              Sila: g('Kita tidak berkata sila kita. Mira mahu menyanyi juga.', 'We do not say sila kita. Mira wants to sing too.'),
              Jangan: g('Jangan bermaksud mereka tidak menyanyi. Adakah Mira mahu begitu?', 'Jangan means they will not sing. Is that what Mira wants?') },
            hint: g('Mira mahu menyanyi bersama kawannya.', 'Mira wants to sing together with her friends.'),
            why: g('“Mari kita menyanyi.” Mira mengajak kawannya menyanyi bersama.', 'Mira asks her friends to sing with her.') },
          { type: 'fill', text: g('Papan tanda ini di sebelah tong sampah.', 'This sign is next to a rubbish bin.'), ask: PICK,
            template: '{0} buang sampah ke dalam tong sampah.', bank: ['Tolong', 'Sila', 'Jangan', 'Mari'], answers: ['Sila'],
            wrong: { Tolong: g('Kita faham ayat ini, tetapi papan tanda biasanya menggunakan kata lain. Kata apakah?', 'We understand it, but signs usually use another word. Which one?'),
              Jangan: g('Jangan bermaksud kita tidak boleh membuang sampah ke dalam tong. Adakah itu masuk akal?', 'Jangan would mean we must not put rubbish in the bin. Does that make sense?'),
              Mari: g('Papan tanda biasanya tidak menggunakan mari. Kata apakah yang meminta kita membuat sesuatu dengan sopan?', 'Signs do not usually use mari. Which word asks us politely to do something?') },
            hint: g('Papan tanda ini meminta kita membuat sesuatu dengan sopan.', 'This sign politely asks us to do something.'),
            why: g('“Sila buang sampah ke dalam tong sampah.” Papan tanda menggunakan sila untuk meminta kita membuat sesuatu.', 'Signs use sila to ask us to do something.') },
          { type: 'fill', text: g('Beg Siti terlalu berat. Ayah berdiri di sebelahnya.', 'Siti’s bag is too heavy. Dad is standing next to her.'), ask: PICK,
            template: '“Ayah, {0} bawa beg saya.”', bank: ['tolong', 'sila', 'jangan', 'mari'], answers: ['tolong'],
            wrong: { sila: g('Sila bermaksud ayah boleh membawa beg itu untuk dirinya. Adakah Siti menjemput ayah, atau meminta bantuan?', 'Sila would mean Dad may take the bag for himself. Is Siti inviting Dad, or asking for help?'),
              jangan: g('Jangan bermaksud ayah tidak boleh membawa beg itu. Adakah Siti mahu begitu?', 'Jangan means Dad must not carry it. Is that what Siti wants?'),
              mari: g('Mari mengajak ayah membuat sesuatu bersama Siti. Siti memerlukan bantuan.', 'Mari asks Dad to do something with Siti. Siti needs help.') },
            hint: g('Siti memerlukan bantuan ayah.', 'Siti needs Dad’s help.'),
            why: g('“Ayah, tolong bawa beg saya.” Siti memanggil ayah dan meminta bantuan dengan tolong.', 'Siti calls Dad and asks for help with tolong.') },
        ] },
    ],
  });
})();
