/* NasLearn · Malay · Memperkenalkan diri (Primary 2 lisan)
   Introducing yourself, and getting to know a friend, in simple spoken
   Malay. Greeting (Selamat pagi, Selamat petang, Apa khabar? Khabar baik,
   terima kasih); introducing yourself in whole sentences (Nama saya Aina.
   Saya berumur tujuh tahun. Saya murid Darjah Dua. Saya belajar di Sekolah
   Rendah Melati. Saya tinggal di Tampines. Saya ada seorang abang. Saya
   suka membaca. Hobi saya bermain bola.); the order of a talk in front of
   the class (selamat, nama, about me, terima kasih); asking a new friend
   (Siapakah nama kamu? Berapakah umur kamu? Di manakah kamu tinggal?
   Apakah hobi kamu?) and answering with saya; looking at the listener,
   speaking clearly and ending with terima kasih.
   Linked, not retaught: b-ganti (saya for yourself, kamu for the
   listener, dia for someone else), b-tanya (the question words and kah),
   b-keluarga (abang, kakak, adik), b-bilangan (seorang for a person),
   b-cerita (the other Lisan topic: whole sentences, Malay only, speaking
   clearly), b-kantin and b-perintah (terima kasih when someone helps).
   Real mistakes worked on: an English word in place of the Malay one
   (Good morning, thank you, reading, football); Saya tujuh tahun without
   berumur; saya and kamu swapped in an answer (Nama kamu Aina); dia for
   yourself; Nama saya adalah Aina (adalah is not used before a name);
   Saya nama Aina (English word order); a one word answer; an answer to a
   different question; the wrong greeting for the time of day.
   Siapakah nama kamu? is taught as the usual form. Apakah nama kamu?, which
   many people say, is never offered as a wrong option.
   Privacy: every child and school is made up (Aina, Amir, Mei Ling, Ravi,
   Zara; Sekolah Rendah Melati and Sekolah Rendah Cempaka). No screen asks
   for the learner's own name, school or address. Two write screens let her
   write her age and her hobby; their examples and checks need no real
   detail.
   Left out: replies to terima kasih (the usual one needs a hyphen),
   Selamat tengah hari and Selamat malam, Assalamualaikum, aku and awak,
   reduplicated words.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bdr):
     bdr-kad      a kad diri (a name card). The card shows the frame of each
                  line of an introduction (Saya berumur … tahun.); one line
                  at a time is open, with its question (Berapakah umur
                  kamu?) and chips of made up details. A tap fills the line
                  and opens the next; a tap on a filled line changes it.
                  Dengar reads the card aloud. Modes: want (a child is
                  described in the screen text with dia; she fills the card
                  as that child would say it; marked on Check), free (Play:
                  any child, with Kad baru), static (a filled card).
     bdr-sembang  a chat with a new friend. The friend says a line; she taps
                  the reply. A right reply joins the chat and the next line
                  comes; a wrong one is marked, and the line under the chat
                  says in Malay what that reply shows. Ready when the chat is
                  done; free in Play (a longer chat, with Mula semula).
   Topic scenes (bdr-*): two children at the school gate in the morning,
   two boys at the playground in the afternoon, a class with a new pupil,
   a birthday cake with eight candles, a block of flats with a town sign,
   a brother and his older sister, a girl reading, a boy playing football,
   a pupil in front of the class, a new girl at the playground, a girl with
   her drawing, a boy waving goodbye. */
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
  const langkah = (list) => box(`<ol class="bdr-langkah">${list.map(([ms, en], i) => `<li><i>${i + 1}</i><span><b>${ms}</b><span class="gloss">${en}</span></span></li>`).join('')}</ol>`);
  const qa = (rows) => box(`<div class="bdr-qa">${rows.map(([q, a]) => `<div><b>${q}</b><span>${a}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('b-diri', `
.pic-svg .bdr-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bdr-nm{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .bdr-tb{font:700 13px var(--text);fill:var(--ink);text-anchor:middle;letter-spacing:.06em}
.pic-svg .bdr-ray{fill:none;stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .bdr-bayang{fill:var(--ink3);opacity:.22}
.pic-svg .bdr-jaring{fill:none;stroke:var(--ink3);stroke-width:1.2}
.pic-svg .bdr-kosong{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:4 4}
.pic-svg .bdr-q{font:700 17px var(--text);fill:var(--ink3);text-anchor:middle}
.bdr-langkah{list-style:none;margin:0;padding:0;display:grid;gap:9px;width:100%}
.bdr-langkah>li{display:grid;grid-template-columns:32px minmax(0,1fr);gap:10px;align-items:center}
.bdr-langkah i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--soft);border:1.5px solid var(--subj);font:700 16px var(--text);font-style:normal;color:var(--ink)}
.bdr-langkah b{display:block;font:700 20px/1.3 var(--text);color:var(--ink)}
.bdr-qa{display:grid;gap:10px;width:100%}
.bdr-qa>div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bdr-qa b{display:block;font:700 20px/1.35 var(--text);color:var(--ink)}
.bdr-qa span{display:block;font:400 20px/1.35 var(--text);color:var(--ink2)}
.bdr-gap{display:inline-block;min-width:3.4em;height:1.05em;border-bottom:2px dashed var(--line2);vertical-align:baseline}
.bdr-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;color:var(--ink)}
.bdr-acts{display:flex;justify-content:center;gap:8px}
.bdr-kad{display:grid;gap:12px;width:100%}
.bdr-kartu{display:grid;gap:10px;padding:12px 12px 12px;border-radius:14px;background:var(--paper);border:2px solid var(--subj)}
.bdr-top{display:grid;grid-template-columns:60px minmax(0,1fr) auto;gap:12px;align-items:center}
.bdr-foto{width:60px;height:60px;border-radius:50%;background:var(--soft);border:1.5px solid var(--line2);overflow:hidden}
.bdr-foto .pic-svg{width:100%;height:100%;max-width:none;margin:0}
.bdr-top small{display:block;font:700 13.5px var(--text);color:var(--ink3)}
.bdr-top b{display:block;font:600 24px/1.2 var(--display);color:var(--subj)}
.bdr-dengar{appearance:none;display:grid;place-items:center;width:50px;height:50px;border-radius:50%;border:1.5px solid var(--subj);border-bottom-width:3px;background:var(--paper);color:var(--ink);cursor:pointer;touch-action:manipulation}
.bdr-dengar svg{width:24px;height:24px}
.bdr-dengar:hover{background:var(--soft)}
.bdr-baris{list-style:none;margin:0;padding:0;display:grid;gap:5px}
.bdr-row{appearance:none;display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:center;width:100%;min-height:46px;padding:5px 10px 5px 5px;text-align:left;font:400 19px/1.35 var(--text);color:var(--ink);background:transparent;border:1.5px solid transparent;border-radius:10px;cursor:pointer;touch-action:manipulation}
.bdr-row .no{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--soft);border:1.5px solid var(--subj);font:700 14px var(--text);color:var(--ink)}
.bdr-row.todo{color:var(--ink3)}
.bdr-row.todo .no{border-style:dashed;background:transparent;color:var(--ink3)}
.bdr-row.cur{border-color:var(--subj);background:var(--soft)}
.bdr-row.cur .bdr-gap{border-bottom-color:var(--subj)}
.bdr-row.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.bdr-row.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.bdr-row.tetap{cursor:default;color:var(--ink2)}
.bdr-row.tetap .no{border:0;background:transparent;font-size:20px;color:var(--ink3)}
.bdr-row:disabled{cursor:default}
.bdr-row:hover:not(:disabled):not(.cur):not(.tetap){border-color:var(--line2)}
.bdr-isi{font-style:normal;font-weight:700;color:var(--subj)}
.bdr-tanya{font:700 20px/1.35 var(--text);color:var(--ink);text-align:center}
.bdr-tanya .gloss{font-weight:400}
.bdr-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.bdr-chip{appearance:none;font:400 19px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:50px;padding:8px 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.bdr-chip:active{transform:translateY(2px)}
.bdr-chip:hover:not(:disabled){border-color:var(--subj)}
.bdr-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.bdr-chip:disabled{cursor:default}
.bdr-sbg{display:grid;gap:12px;width:100%}
.bdr-log{display:grid;gap:10px;max-height:26em;overflow-y:auto;padding:2px}
.bdr-msg{display:flex;align-items:flex-end;gap:8px;max-width:94%}
.bdr-msg.me{flex-direction:row-reverse;justify-self:end}
.bdr-muka{flex:none;width:40px!important;height:40px;margin:0!important;border-radius:50%;background:var(--soft);border:1.5px solid var(--line2)}
.bdr-bub{padding:7px 12px 9px;border-radius:14px;background:var(--paper);border:1.5px solid var(--line2);font:400 19px/1.35 var(--text);color:var(--ink)}
.bdr-bub b{display:block;font:700 13.5px/1.4 var(--text);color:var(--ink3)}
.bdr-msg.them .bdr-bub{border-bottom-left-radius:4px}
.bdr-msg.me .bdr-bub{border-bottom-right-radius:4px;border-color:var(--subj);background:var(--soft)}
.bdr-msg.wait .bdr-bub{background:transparent;border-style:dashed}
.bdr-msg.baru{animation:bdr-masuk .3s ease-out}
.bdr-opts{display:grid;gap:8px}
.bdr-opt{appearance:none;text-align:left;font:400 19px/1.35 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:52px;padding:10px 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.bdr-opt:active:not(:disabled){transform:translateY(2px)}
.bdr-opt:hover:not(:disabled){border-color:var(--subj)}
.bdr-opt.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));color:var(--ink2)}
.bdr-opt:disabled{cursor:default}
@keyframes bdr-masuk{from{transform:translateY(6px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.bdr-msg.baru{animation:none}}
`);

  /* =========================================================
     People and scenes (viewBox 0 0 340 172)
     ========================================================= */
  const P = S.PERSON;
  const FL = 150;
  const GR = `<line class="ground" x1="10" y1="${FL}" x2="330" y2="${FL}"/>`;
  /** How each made up person is drawn: Aina and Zara with long hair, Mei Ling with a hair clip. */
  const KID = { Aina: { hair: 'long' }, Zara: { hair: 'long' }, 'Mei Ling': { klip: true }, 'Cikgu Rahmah': { hair: 'long' } };
  const KLIP = '<circle class="kin" cx="8.5" cy="-73" r="3.4"/>';
  /** A person by name, standing on y (the floor by default). o: k (scale), y, and S.PERSON's armUp, armUp2, run. */
  function orang(x, name, o) {
    const d = KID[name] || {}, op = Object.assign({ hair: d.hair }, o || {}), k = op.k || 0.92, y = op.y || FL;
    return P(x, y, k, op) + (d.klip ? `<g transform="translate(${x} ${y}) scale(${k})">${KLIP}</g>` : '');
  }
  const nm = (x, t) => `<text class="bdr-nm" x="${x}" y="168">${t}</text>`;
  /** A speech bubble at the top with its tail on the head of the person at x (scale k). */
  function bub(x, k, txt) {
    const w = Math.max(56, Math.round(txt.length * 8.2 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 6, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FL - 84 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="bdr-say" x="${cx}" y="${y + 22}">${txt}</text>`;
  }
  const sun = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/>`
    + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
      return `<path class="bdr-ray" d="M${(x + c * (r + 4)).toFixed(1)} ${(y + s * (r + 4)).toFixed(1)}L${(x + c * (r + 10)).toFixed(1)} ${(y + s * (r + 10)).toFixed(1)}"/>`;
    }).join('');
  const PAGAR = '<rect class="fill" x="226" y="70" width="14" height="80"/><rect class="fill" x="316" y="70" width="14" height="80"/>'
    + '<rect class="paper" x="220" y="52" width="116" height="22" rx="3"/><text class="bdr-tb" x="278" y="68">SEKOLAH</text>'
    + '<path class="ink" d="M240 94h76M240 122h76M254 94v56M268 94v56M282 94v56M296 94v56"/>';
  const GELONGSOR = '<path class="ink" d="M34 150V82M50 150V82M34 100h16M34 118h16M34 136h16"/><path class="fill" d="M48 80h14l60 64v6h-12z"/>';
  const PAPAN = '<rect class="fill" x="14" y="54" width="104" height="56" rx="3"/><path class="ink" d="M26 70h50M26 82h70M26 94h40" opacity=".7"/>';
  /** Three pupils behind their desks, on the right of a class. */
  const MURID = [214, 262, 310].map((x, i) => P(x, 138, 0.66, { hair: i === 1 ? 'long' : undefined })
    + `<rect class="paper" x="${x - 21}" y="116" width="42" height="12" rx="2"/><path class="ink" d="M${x - 16} 128v22M${x + 16} 128v22"/>`).join('');
  const pagi = (txt) => GR + sun(292, 24, 11) + PAGAR + orang(90, 'Mei Ling', { armUp2: true }) + orang(176, 'Aina')
    + bub(90, 0.92, txt) + nm(90, 'Mei Ling') + nm(176, 'Aina');
  const kelas = (txt) => GR + PAPAN + MURID + orang(62, 'Cikgu Rahmah', { k: 1.1 }) + orang(146, 'Aina', { k: 0.88 })
    + bub(62, 1.1, txt) + nm(62, 'Cikgu Rahmah') + nm(146, 'Aina');

  S.scene('bdr-pagi', pagi('Selamat pagi, Aina.'));
  S.scene('bdr-khabar', pagi('Apa khabar, Aina?'));
  S.scene('bdr-petang', GR + sun(304, 112, 14) + GELONGSOR
    + '<ellipse class="bdr-bayang" cx="136" cy="151" rx="44" ry="4"/><ellipse class="bdr-bayang" cx="206" cy="151" rx="44" ry="4"/>'
    + orang(180, 'Amir', { armUp2: true }) + orang(248, 'Ravi') + bub(180, 0.92, '…') + nm(180, 'Amir') + nm(248, 'Ravi'));
  S.scene('bdr-kelas', kelas('Siapakah nama kamu?'));
  S.scene('bdr-kek', GR + '<circle class="shu" cx="300" cy="38" r="12"/><circle class="kin" cx="320" cy="58" r="11"/><path class="ink" d="M300 50q4 30 4 66M320 69q-6 24-14 47"/>'
    + '<rect class="fill" x="128" y="118" width="154" height="9" rx="2"/><path class="ink" d="M140 127v23M270 127v23"/>'
    + '<rect class="dye" x="148" y="94" width="114" height="24" rx="4"/><path class="paper" d="M148 98q14 9 28 0t29 0 28 0 29 0v-4h-114z"/>'
    + Array.from({ length: 8 }, (_, i) => { const x = 159 + i * 13; return `<rect class="paper" x="${x - 2.5}" y="78" width="5" height="16" rx="1.5"/><path class="kin" d="M${x} 66c4.5 5 4.5 9 0 11c-4.5-2-4.5-6 0-11z"/>`; }).join('')
    + orang(76, 'Amir', { armUp: true }) + nm(76, 'Amir'));
  S.scene('bdr-flat', GR + '<rect class="fill" x="196" y="24" width="128" height="126"/><path class="dye" d="M190 26h140v-8h-140z"/>'
    + [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3].map((c) => `<rect class="paper" x="${206 + c * 29}" y="${34 + r * 22}" width="18" height="12" rx="1"/>`).join('')).join('')
    + '<path class="ink" d="M60 150V98"/><rect class="paper" x="12" y="72" width="96" height="27" rx="4"/><text class="bdr-tb" x="60" y="90.5">JURONG</text>'
    + orang(146, 'Mei Ling') + nm(146, 'Mei Ling'));
  S.scene('bdr-kakak', GR + '<rect class="fill" x="292" y="98" width="12" height="52" rx="2"/><circle class="dye" cx="298" cy="80" r="28"/>'
    + orang(108, 'Amir', { k: 0.8 }) + orang(218, 'Zara', { k: 1.02, armUp: true }) + nm(108, 'Amir, 7 tahun') + nm(218, 'Zara, 11 tahun'));
  S.scene('bdr-baca', GR + '<rect class="fill" x="54" y="84" width="16" height="66" rx="2"/><circle class="dye" cx="44" cy="70" r="24"/><circle class="dye" cx="80" cy="64" r="26"/><circle class="dye" cx="62" cy="46" r="22"/>'
    + orang(176, 'Aina') + '<g transform="translate(176 150) scale(.92)"><path class="paper" d="M-18 -47l18 5v17l-18 -5z"/><path class="paper" d="M18 -47l-18 5v17l18 -5z"/><path class="ink" d="M-14 -40l10 3M14 -40l-10 3" opacity=".6"/></g>'
    + sun(300, 32, 12) + nm(176, 'Aina'));
  S.scene('bdr-bola', GR + '<path class="ink" d="M250 150V96H326V150"/><path class="bdr-jaring" d="M262 96v54M276 96v54M290 96v54M304 96v54M318 96v54M250 110h76M250 124h76M250 138h76"/>'
    + orang(128, 'Ravi', { run: true }) + '<circle class="kin" cx="178" cy="141" r="9"/><path class="ink" d="M200 136h14M198 146h10" opacity=".6"/>' + nm(128, 'Ravi'));
  S.scene('bdr-depan', GR + PAPAN + MURID + orang(132, 'Ravi', { k: 0.9 }) + nm(132, 'Ravi'));
  S.scene('bdr-taman', GR + GELONGSOR + '<path class="ink" d="M262 150L278 76L294 150M278 76H322M322 76L314 150M330 150L322 76"/><path class="ink" d="M292 80v40M308 80v40"/><rect class="dye" x="288" y="118" width="24" height="6" rx="2"/>'
    + orang(162, 'Aina', { armUp2: true }) + orang(232, 'Mei Ling') + bub(162, 0.92, '…') + nm(162, 'Aina') + nm(232, 'budak baru'));
  S.scene('bdr-hobi', GR + orang(96, 'Mei Ling') + orang(206, 'Aina', { armUp2: true })
    + '<g transform="translate(206 150) scale(.92)"><rect class="paper" x="14" y="-90" width="40" height="30" rx="1.5"/><circle class="kin" cx="25" cy="-80" r="4.5"/><path class="dye" d="M18 -63l11-11 9 7 6-5 7 9z"/></g>'
    + bub(96, 0.92, 'Apakah hobi kamu?') + nm(96, 'Mei Ling') + nm(206, 'Aina'));
  S.scene('bdr-pulang', GR + sun(48, 112, 13) + orang(118, 'Amir')
    + '<g transform="translate(222 150) scale(.92)"><rect class="dye" x="-19" y="-46" width="9" height="26" rx="3"/></g>' + orang(222, 'Ravi', { armUp2: true })
    + nm(118, 'Amir') + nm(222, 'Ravi'));

  /** A face for the chat and the card: the head and shoulders of S.PERSON. */
  const muka = (name, cls) => {
    const d = KID[name] || {};
    return `<svg class="pic-svg ${cls || ''}" viewBox="-24 -88 48 48" aria-hidden="true">${P(0, 0, 1, { hair: d.hair })}${d.klip ? KLIP : ''}</svg>`;
  };
  const KOSONG = '<svg class="pic-svg" viewBox="-24 -88 48 48" aria-hidden="true"><circle class="bdr-kosong" cx="0" cy="-64" r="15"/><text class="bdr-q" x="0" y="-58">?</text></svg>';

  /* =========================================================
     bdr-kad: a kad diri. The introduction builds line by line.
     cfg: rows (keys from ROWS, in order; all seven by default), salam (a fixed first and last line;
          on by default except in want mode), want { row: value } (marked on Check; the screen text
          describes the child with dia), free (Play), static with pick { row: value } (a picture).
     ========================================================= */
  const ROWS = {
    nama: { q: ['Siapakah nama kamu?', 'What is your name?'], opts: ['Aina', 'Amir', 'Mei Ling', 'Ravi'], ayat: ['Nama saya ', '.'],
      dia: () => ['Siapakah nama budak ini?', 'What is this child’s name?'] },
    umur: { q: ['Berapakah umur kamu?', 'How old are you?'], opts: ['tujuh', 'lapan'], ayat: ['Saya berumur ', ' tahun.'],
      dia: (n) => [`Berapakah umur ${n}?`, `How old is ${n}?`] },
    darjah: { q: ['Kamu murid darjah berapa?', 'Which year of school are you in?'], opts: ['Darjah Dua', 'Darjah Tiga'], ayat: ['Saya murid ', '.'],
      dia: (n) => [`${n} murid darjah berapa?`, `Which year is ${n} in?`] },
    sekolah: { q: ['Di manakah kamu belajar?', 'Where do you go to school?'], opts: ['Sekolah Rendah Melati', 'Sekolah Rendah Cempaka'], ayat: ['Saya belajar di ', '.'],
      dia: (n) => [`Di manakah ${n} belajar?`, `Where does ${n} go to school?`] },
    tinggal: { q: ['Di manakah kamu tinggal?', 'Where do you live?'], opts: ['Tampines', 'Bedok', 'Jurong'], ayat: ['Saya tinggal di ', '.'],
      dia: (n) => [`Di manakah ${n} tinggal?`, `Where does ${n} live?`] },
    keluarga: { q: ['Kamu ada abang, kakak atau adik?', 'Do you have an older brother, an older sister or a younger one?'], opts: ['seorang abang', 'seorang kakak', 'seorang adik'], ayat: ['Saya ada ', '.'],
      dia: (n) => [`${n} ada abang, kakak atau adik?`, `Does ${n} have an older brother, an older sister or a younger one?`] },
    hobi: { q: ['Apakah hobi kamu?', 'What is your hobby?'], opts: ['membaca', 'melukis', 'berenang', 'bermain bola'], ayat: ['Hobi saya ', '.'],
      dia: (n) => [`Apakah hobi ${n}?`, `What is ${n}’s hobby?`] },
  };
  const ALL_ROWS = ['nama', 'umur', 'darjah', 'sekolah', 'tinggal', 'keluarga', 'hobi'];
  const SALAM = ['Selamat pagi, cikgu dan kawan semua.', 'Terima kasih.'];

  S.widget('bdr-kad', (host, cfg, ctx) => {
    const stat = !!cfg.static;
    const want = !stat && cfg.want ? cfg.want : null;
    const mode = stat ? 'static' : want ? 'want' : 'free';
    const rows = (cfg.rows || ALL_ROWS).filter((r) => ROWS[r]);
    const salam = cfg.salam != null ? !!cfg.salam : mode !== 'want';
    let pick = Object.assign({}, stat ? cfg.pick : {});
    let cur = stat ? null : rows[0], marks = null, said = null, locked = stat, fresh = null;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const firstEmpty = (from) => { const i = rows.indexOf(from); const after = rows.slice(i + 1).find((r) => !pick[r]); return after || rows.find((r) => !pick[r]) || null; };
    const full = () => rows.every((r) => pick[r]);
    const sentence = (r) => `${ROWS[r].ayat[0]}${pick[r]}${ROWS[r].ayat[1]}`;
    const cardText = () => [salam && full() ? SALAM[0] : '', ...rows.filter((r) => pick[r]).map(sentence), salam && full() ? SALAM[1] : ''].filter(Boolean).join(' ');

    const w = el('div', 'bdr-kad');
    w.innerHTML = `<div class="bdr-kartu"><div class="bdr-top"><div class="bdr-foto"></div><div><small>Kad diri</small><b data-g="nama"></b></div>`
      + `<button type="button" class="bdr-dengar" data-a="dengar" aria-label="Dengar kad ini" ${S.canSpeak() ? '' : 'hidden'}>${S.SPEAK_SVG}</button></div>`
      + '<ol class="bdr-baris"></ol></div>'
      + (stat ? '' : '<div class="bdr-tanya" aria-live="polite"></div><div class="bdr-chips" role="group" aria-label="Pilihan"></div><div class="bdr-line" aria-live="polite"></div>')
      + (mode === 'free' ? '<div class="bdr-acts" data-g="baru" hidden><button type="button" class="btn">Kad baru</button></div>' : '');
    host.appendChild(w);
    const q = (s) => w.querySelector(s);
    const fotoEl = q('.bdr-foto'), namaEl = q('[data-g="nama"]'), barisEl = q('.bdr-baris'), tanyaEl = q('.bdr-tanya'), chipsEl = q('.bdr-chips'), lineEl = q('.bdr-line'), baruEl = q('[data-g="baru"]');

    function rowHTML(r, i) {
      const R = ROWS[r], v = pick[r];
      const st = marks && marks[r] ? marks[r] : r === cur && !locked ? 'cur' : v ? '' : 'todo';
      const txt = `${esc(R.ayat[0])}${v ? `<i class="bdr-isi">${esc(v)}</i>` : '<span class="bdr-gap"></span>'}${esc(R.ayat[1])}`;
      return `<li><button type="button" class="bdr-row ${st}" data-r="${r}" ${locked ? 'disabled' : ''} aria-label="Ayat ${i + 1}: ${esc(v ? sentence(r) : R.ayat[0] + 'tempat kosong' + R.ayat[1])}"><span class="no">${i + 1}</span><span>${txt}</span></button></li>`;
    }
    const tetap = (t) => `<li><div class="bdr-row tetap"><span class="no">•</span><span>${esc(t)}</span></div></li>`;
    function paint() {
      fotoEl.innerHTML = pick.nama ? muka(pick.nama) : KOSONG;
      namaEl.textContent = pick.nama || '…';
      barisEl.innerHTML = (salam ? tetap(SALAM[0]) : '') + rows.map(rowHTML).join('') + (salam ? tetap(SALAM[1]) : '');
      if (fresh) { const b = barisEl.querySelector(`[data-r="${fresh}"]`); if (b && !S.reducedMotion()) b.animate([{ transform: 'translateY(-4px)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 260 }); fresh = null; }
      if (stat) return;
      if (cur && !locked) {
        const R = ROWS[cur];
        tanyaEl.innerHTML = g(R.q[0], R.q[1]);
        chipsEl.innerHTML = R.opts.map((o) => `<button type="button" class="bdr-chip" data-v="${esc(o)}" aria-pressed="${pick[cur] === o}">${esc(o)}</button>`).join('');
      } else { tanyaEl.innerHTML = ''; chipsEl.innerHTML = ''; }
      let l = said;
      if (!l) {
        if (mode === 'want') l = [`Jawab setiap soalan seperti ${want.nama} menjawab. Ayat pada kad terbina sendiri.`, `Answer each question as ${want.nama} would. The lines on the card build themselves.`];
        else l = ['Pilih seorang budak dan jawapannya. Ayat pada kad terbina sendiri.', 'Choose a child and their answers. The lines on the card build themselves.'];
      }
      lineEl.innerHTML = g(l[0], l[1]);
      if (baruEl) baruEl.hidden = !full();
    }
    const speakLine = (ms) => { if (S.pref('readAloud', false)) S.speak(ms); };

    w.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-a="dengar"]')) {
        const t = cardText();
        S.speak(t || ROWS[rows[0]].q[0]);
        if (!stat) { said = t ? ['Dengar kad ini. Pandang orang yang mendengar semasa kamu bercakap.', 'Listen to the card. Look at the listener when you speak.'] : ['Kad ini masih kosong. Jawab soalan dahulu.', 'The card is still empty. Answer the questions first.']; paint(); }
        return;
      }
      if (locked) return;
      if (ev.target.closest('[data-g="baru"] .btn')) {
        pick = {}; cur = rows[0]; marks = null; said = ['Kad baru. Pilih seorang budak.', 'A new card. Choose a child.']; S.sfx('tap'); paint(); changed(); return;
      }
      const c = ev.target.closest('.bdr-chip');
      if (c && cur) {
        const r = cur, i = rows.indexOf(r);
        pick[r] = c.dataset.v; marks = null; fresh = r;
        cur = firstEmpty(r);
        said = [`Ayat ${i + 1}: ${sentence(r)}`, `Line ${i + 1} is filled.`];
        if (!cur) {
          if (mode === 'want') { said[0] += ' Semua ayat sudah ada. Tekan Check.'; said[1] += ' Every line is there. Press Check.'; }
          else { said[0] += ` Kad ${pick.nama || ''} sudah lengkap. Tekan Dengar.`.replace('  ', ' '); said[1] += ' The card is complete. Tap Dengar to hear it.'; }
        }
        S.sfx('tap'); paint(); speakLine(sentence(r)); changed();
        const nx = chipsEl.querySelector('.bdr-chip'); if (nx) nx.focus({ preventScroll: true });
        return;
      }
      const b = ev.target.closest('.bdr-row[data-r]');
      if (b) {
        cur = b.dataset.r; marks = null;
        const i = rows.indexOf(cur);
        said = [`Pilih jawapan untuk ayat ${i + 1}.`, `Choose an answer for line ${i + 1}.`];
        S.sfx('tap'); paint(); speakLine(ROWS[cur].q[0]);
      }
    });
    paint();
    return {
      speak: () => (stat || !cur ? cardText() : `${ROWS[cur].q[0]} ${ROWS[cur].opts.join(', ')}.`),
      ready: () => (mode === 'want' ? full() : true),
      check() {
        if (mode !== 'want') return { ok: true };
        marks = {}; rows.forEach((r) => { marks[r] = pick[r] === want[r] ? 'right' : 'wrong'; });
        const bad = rows.find((r) => marks[r] === 'wrong');
        cur = null;
        if (!bad) { said = [`Kad ${want.nama} betul. Tekan Dengar untuk mendengar kad itu.`, `${want.nama}’s card is right. Tap Dengar to hear it.`]; paint(); return { ok: true }; }
        said = ['Lihat ayat yang bertanda merah.', 'Look at the line marked in red.']; paint();
        const d = ROWS[bad].dia(want.nama);
        return { ok: false, msg: g(`Baca tentang ${want.nama} sekali lagi. ${d[0]}`, `Read about ${want.nama} again. ${d[1]}`) };
      },
      retry() {
        if (marks) rows.forEach((r) => { if (marks[r] === 'wrong') delete pick[r]; });
        marks = null; said = null; cur = rows.find((r) => !pick[r]) || null; paint();
      },
      reveal() {
        if (mode !== 'want') return;
        pick = Object.assign({}, want); cur = null; marks = {}; rows.forEach((r) => { marks[r] = 'right'; });
        said = [`Inilah kad ${want.nama}.`, `Here is ${want.nama}’s card.`]; paint();
      },
      lock(v) { locked = !!v || stat; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     bdr-sembang: a chat with a new friend. The friend speaks; she taps the reply.
     cfg: them { name }, me { name }, turns [{ say, opts, answer, wrong { index: [ms, en] }, why: [ms, en] }],
          free (Play: the default chat, with Mula semula at the end).
     ========================================================= */
  const EN_MS = (w) => [`${w} ialah bahasa Inggeris. Gunakan bahasa Melayu sahaja.`, `${w} is English. Use only Malay.`];
  const ADALAH = ['Kita tidak menggunakan adalah sebelum nama.', 'We do not use adalah before a name.'];
  const CHAT = {
    them: { name: 'Mei Ling' }, me: { name: 'Aina' },
    turns: [
      { say: 'Selamat pagi.', opts: ['Selamat pagi.', 'Selamat petang.', 'Good morning.'], answer: 0,
        wrong: { 1: ['Mei Ling berkata selamat pagi. Sekarang waktu pagi.', 'Mei Ling said good morning. It is morning now.'], 2: EN_MS('Good morning') },
        why: ['Kita menjawab ucapan selamat dengan ucapan yang sama.', 'We answer a greeting with the same greeting.'] },
      { say: 'Apa khabar?', opts: ['Khabar baik, terima kasih.', 'Baik, thank you.', 'Nama saya Aina.'], answer: 0,
        wrong: { 1: EN_MS('Thank you'), 2: ['Mei Ling bertanya khabar, bukan nama.', 'Mei Ling asked how you are, not your name.'] },
        why: ['Kita menjawab Khabar baik, dan berterima kasih kerana kawan bertanya.', 'We answer Khabar baik, and say thank you because our friend asked.'] },
      { say: 'Siapakah nama kamu?', opts: ['Nama saya Aina.', 'Nama saya adalah Aina.', 'Nama kamu Aina.'], answer: 0,
        wrong: { 1: ADALAH, 2: ['Kamu ialah Mei Ling, orang yang bertanya. Aina bercakap tentang dirinya.', 'Kamu is Mei Ling, who is asking. Aina is talking about herself.'] },
        why: ['Soalan ada kamu, jadi jawapan ada saya.', 'The question has kamu, so the answer has saya.'] },
      { say: 'Nama saya Mei Ling. Berapakah umur kamu?', opts: ['Saya berumur tujuh tahun.', 'Saya tujuh tahun.', 'Kamu berumur tujuh tahun.'], answer: 0,
        wrong: { 1: ['Ada satu perkataan yang tertinggal sebelum tujuh.', 'A word is missing before tujuh.'], 2: ['Kamu ialah Mei Ling. Aina bercakap tentang umurnya sendiri.', 'Kamu is Mei Ling. Aina is talking about her own age.'] },
        why: ['Kita memberitahu umur dengan berumur.', 'We tell our age with berumur.'] },
      { say: 'Saya pun berumur tujuh tahun. Di manakah kamu tinggal?', opts: ['Saya tinggal di Tampines.', 'Hobi saya membaca.', 'Kamu tinggal di Tampines.'], answer: 0,
        wrong: { 1: ['Di manakah bertanya tentang tempat. Jawapan ini memberitahu hobi.', 'Di manakah asks about a place. This answer tells a hobby.'], 2: ['Kamu ialah Mei Ling. Aina bercakap tentang rumahnya sendiri.', 'Kamu is Mei Ling. Aina is talking about her own home.'] },
        why: ['Saya tinggal di memberitahu tempat rumah kita.', 'Saya tinggal di tells where our home is.'] },
      { say: 'Saya tinggal di Bedok. Apakah hobi kamu?', opts: ['Hobi saya membaca.', 'Hobi saya reading.', 'Saya tinggal di Tampines.'], answer: 0,
        wrong: { 1: ['Reading ialah perkataan Inggeris. Apakah perkataan Melayunya?', 'Reading is an English word. What is the Malay word?'], 2: ['Aina sudah memberitahu tempat tinggalnya. Mei Ling bertanya tentang hobi.', 'Aina has already said where she lives. Mei Ling asks about a hobby.'] },
        why: ['Hobi ialah perkara yang kita suka buat pada masa lapang.', 'A hobby is something we like to do in our free time.'] },
      { say: 'Hobi saya melukis. Saya gembira berkenalan dengan kamu.', opts: ['Terima kasih, Mei Ling.', 'Selamat pagi, Mei Ling.', 'Thank you, Mei Ling.'], answer: 0,
        wrong: { 1: ['Kita mengucapkan selamat pagi semasa berjumpa. Mereka sudah berjumpa tadi.', 'We say good morning when we meet. They met a while ago.'], 2: EN_MS('Thank you') },
        why: ['Kita mengakhiri perbualan dengan terima kasih.', 'We end the chat with thank you.'] },
    ],
  };

  S.widget('bdr-sembang', (host, cfg, ctx) => {
    const free = !!(cfg.free || (ctx && ctx.free)) || !cfg.turns;
    const conv = cfg.turns ? cfg : CHAT;
    const them = conv.them, me = conv.me, turns = conv.turns;
    const order = turns.map((t, i) => S.shuffled(t.opts, t.say + i).map(([, k]) => k));
    let n = 0, wrong = new Set(), said = null, locked = false, anim = false;
    const changed = () => { if (ctx && ctx.changed) ctx.changed(); };
    const done = () => n >= turns.length;
    const w = el('div', 'bdr-sbg');
    w.innerHTML = '<div class="bdr-log" role="log" aria-live="polite"></div><div class="bdr-opts" role="group" aria-label="Jawapan"></div><div class="bdr-line" aria-live="polite"></div>'
      + (free ? '<div class="bdr-acts" data-g="semula" hidden><button type="button" class="btn">Mula semula</button></div>' : '');
    host.appendChild(w);
    const q = (s) => w.querySelector(s);
    const logEl = q('.bdr-log'), optsEl = q('.bdr-opts'), lineEl = q('.bdr-line'), again = q('[data-g="semula"]');
    const msg = (cls, who, html) => `<div class="bdr-msg ${cls}">${muka(who.name, 'bdr-muka')}<div class="bdr-bub"><b>${esc(who.name)}</b><span>${html}</span></div></div>`;
    function paint() {
      let h = '';
      for (let k = 0; k < Math.min(n + 1, turns.length); k++) {
        const last = anim && k === n;
        h += msg(`them${last ? ' baru' : ''}`, them, esc(turns[k].say));
        if (k < n) h += msg(`me${anim && k === n - 1 ? ' baru' : ''}`, me, esc(turns[k].opts[turns[k].answer]));
        else h += msg('me wait', me, '<span class="bdr-gap" aria-label="Jawapan kamu"></span>');
      }
      anim = false;
      logEl.innerHTML = h;
      logEl.scrollTop = logEl.scrollHeight;
      optsEl.innerHTML = done() ? '' : order[n].map((k) => `<button type="button" class="bdr-opt${wrong.has(k) ? ' wrong' : ''}" data-k="${k}" ${locked || wrong.has(k) ? 'disabled' : ''}>${esc(turns[n].opts[k])}</button>`).join('');
      const l = said || [`${them.name} bercakap dengan ${me.name}. Tekan jawapan ${me.name}.`, `${them.name} is talking to ${me.name}. Tap ${me.name}’s reply.`];
      lineEl.innerHTML = g(l[0], l[1]);
      if (again) again.hidden = !done();
    }
    const speakLine = (ms) => { if (S.pref('readAloud', false)) S.speak(ms); };
    w.addEventListener('click', (ev) => {
      if (locked) return;
      if (ev.target.closest('[data-g="semula"] .btn')) { n = 0; wrong = new Set(); said = null; S.sfx('tap'); paint(); speakLine(turns[0].say); changed(); return; }
      const b = ev.target.closest('.bdr-opt'); if (!b || done()) return;
      const k = +b.dataset.k, t = turns[n];
      if (k === t.answer) {
        n++; wrong = new Set(); anim = !S.reducedMotion();
        said = [`Ya. ${t.why[0]}`, `Yes. ${t.why[1]}`];
        if (done()) { said[0] += ' Perbualan sudah selesai.'; said[1] += ' The chat is finished.'; }
        S.sfx('ok'); paint(); speakLine(`${t.opts[t.answer]} ${done() ? '' : turns[n].say}`); changed();
        const nx = optsEl.querySelector('.bdr-opt'); if (nx) nx.focus({ preventScroll: true });
      } else {
        wrong.add(k);
        const r = (t.wrong && t.wrong[k]) || ['Baca kata kawan kamu sekali lagi.', 'Read what your friend said again.'];
        said = [`Bukan. ${r[0]}`, `Not this one. ${r[1]}`];
        S.sfx('no'); paint(); speakLine(said[0]);
        const nx = optsEl.querySelector('.bdr-opt:not(:disabled)'); if (nx) nx.focus({ preventScroll: true });
      }
    });
    paint();
    return {
      speak: () => (done() ? '' : `${them.name}: ${turns[n].say} ${order[n].map((k) => turns[n].opts[k]).join(' ')}`),
      ready: () => free || done(),
      check: () => ({ ok: free || done() }),
      retry() {},
      reveal() { n = turns.length; wrong = new Set(); said = ['Inilah perbualan yang lengkap.', 'Here is the whole chat.']; paint(); },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* ---------- the chats in the lessons ---------- */
  const CHAT_CIKGU = {
    them: { name: 'Cikgu Rahmah' }, me: { name: 'Amir' },
    turns: [
      { say: 'Selamat pagi, Amir.', opts: ['Selamat pagi, cikgu.', 'Selamat petang, cikgu.', 'Good morning, cikgu.'], answer: 0,
        wrong: { 1: ['Cikgu berkata selamat pagi. Sekarang waktu pagi.', 'The teacher said good morning. It is morning now.'], 2: EN_MS('Good morning') },
        why: ['Kita menjawab dengan ucapan yang sama, dan memanggil cikgu dengan sopan.', 'We answer with the same greeting, and call the teacher politely.'] },
      { say: 'Apa khabar?', opts: ['Khabar baik, terima kasih, cikgu.', 'Khabar baik, thank you, cikgu.', 'Selamat pagi, cikgu.'], answer: 0,
        wrong: { 1: EN_MS('Thank you'), 2: ['Amir sudah mengucapkan selamat pagi. Cikgu bertanya khabar.', 'Amir has already said good morning. The teacher asks how he is.'] },
        why: ['Kita berterima kasih kerana cikgu bertanya.', 'We say thank you because the teacher asked.'] },
      { say: 'Ini buku latihan kamu.', opts: ['Terima kasih, cikgu.', 'Selamat pagi, cikgu.', 'Thank you, cikgu.'], answer: 0,
        wrong: { 1: ['Amir sudah mengucapkan selamat pagi. Cikgu memberi Amir buku.', 'Amir has already said good morning. The teacher gives Amir a book.'], 2: EN_MS('Thank you') },
        why: ['Kita mengucapkan terima kasih apabila orang memberi sesuatu kepada kita.', 'We say thank you when someone gives us something.'] },
    ],
  };
  const CHAT_RAVI = {
    them: { name: 'Ravi' }, me: { name: 'Amir' },
    turns: [
      { say: 'Siapakah nama kamu?', opts: ['Nama saya Amir.', 'Nama kamu Amir.', 'Nama saya adalah Amir.'], answer: 0,
        wrong: { 1: ['Kamu ialah Ravi, orang yang bertanya. Amir bercakap tentang dirinya.', 'Kamu is Ravi, who is asking. Amir is talking about himself.'], 2: ADALAH },
        why: ['Soalan Ravi ada kamu. Jawapan Amir ada saya.', 'Ravi’s question has kamu. Amir’s answer has saya.'] },
      { say: 'Nama saya Ravi. Berapakah umur kamu?', opts: ['Saya berumur lapan tahun.', 'Saya lapan tahun.', 'Kamu berumur lapan tahun.'], answer: 0,
        wrong: { 1: ['Ada satu perkataan yang tertinggal sebelum lapan.', 'A word is missing before lapan.'], 2: ['Kamu ialah Ravi. Amir bercakap tentang umurnya sendiri.', 'Kamu is Ravi. Amir is talking about his own age.'] },
        why: ['Kita memberitahu umur dengan berumur.', 'We tell our age with berumur.'] },
      { say: 'Saya pun berumur lapan tahun. Apakah hobi kamu?', opts: ['Hobi saya bermain bola.', 'Hobi saya bermain football.', 'Saya tinggal di Bedok.'], answer: 0,
        wrong: { 1: ['Football ialah perkataan Inggeris. Apakah perkataan Melayunya?', 'Football is an English word. What is the Malay word?'], 2: ['Ravi bertanya tentang hobi, bukan tempat tinggal.', 'Ravi asks about a hobby, not where Amir lives.'] },
        why: ['Jawapan ini memberitahu hobi Amir.', 'This answer tells Amir’s hobby.'] },
    ],
  };

  /* ---------- words used by many screens ---------- */
  const WHICH = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const BEST = g('Jawapan manakah yang paling baik?', 'Which answer is best?');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const END = g('Bagaimanakah ayat ini berakhir? Lihat hujung ayat kamu.', 'How does this sentence end? Look at the very end.');
  const KAD_ASK = g('Bantu dia memperkenalkan diri. Pilih jawapan untuk setiap soalan.', 'Help them introduce themselves. Choose an answer for each question.');
  const SEMBANG_ASK = (who) => g(`Tekan jawapan ${who} untuk setiap soalan.`, `Tap ${who}’s reply to each line.`);
  const PAGI = pic('bdr-pagi', 'Pada waktu pagi, di pintu pagar sekolah. Mei Ling melambai kepada Aina dan berkata: Selamat pagi, Aina.');
  const KAD_RAVI = { type: 'bdr-kad', static: true, rows: ['nama', 'umur', 'tinggal', 'keluarga', 'hobi'], pick: { nama: 'Ravi', umur: 'lapan', tinggal: 'Bedok', keluarga: 'seorang adik', hobi: 'bermain bola' } };

  window.Studio.topic({
    id: 'b-diri', subject: 'malay', title: 'Memperkenalkan diri',
    unit: 'Lisan',
    blurb: g('Ucapkan selamat, perkenalkan diri dengan ayat yang lengkap, dan berkenalan dengan kawan baru.',
      'Greet people, introduce yourself in whole sentences, and get to know a new friend.'),
    badge: { name: 'Pandai berkenalan', glyph: 'say' },
    lessons: [
      /* ---------------- 1. greetings ---------------- */
      {
        id: 'salam', title: 'Salam dan sapaan', mins: 5,
        goal: g('Ucapkan selamat pagi atau selamat petang, dan jawab Apa khabar dengan sopan.', 'Say good morning or good afternoon, and answer Apa khabar politely.'),
        screens: [
          { type: 'choice', fig: PAGI,
            text: g('Pada waktu pagi, Mei Ling berjumpa dengan Aina di pintu pagar sekolah.', 'In the morning, Mei Ling meets Aina at the school gate.'),
            ask: g('Aina mahu menjawab. Apakah yang patut dia ucapkan?', 'Aina wants to reply. What should she say?'),
            options: ['Selamat pagi, Mei Ling.', 'Selamat petang, Mei Ling.', 'Good morning, Mei Ling.'], answer: 0,
            wrong: { 1: g('Selamat petang untuk waktu petang. Bilakah mereka berjumpa?', 'Selamat petang is for the afternoon. When do they meet?'),
              2: g('Good morning ialah bahasa Inggeris. Aina menjawab dalam bahasa Melayu.', 'Good morning is English. Aina answers in Malay.') },
            hint: g('Baca semula ayat di atas. Pagi atau petang?', 'Read the sentence above again. Morning or afternoon?'),
            why: g('“Selamat pagi, Mei Ling.” Kita menjawab ucapan selamat dengan ucapan yang sama, dan menyebut nama kawan kita.', 'We answer a greeting with the same greeting, and say our friend’s name.') },
          { type: 'say', title: 'Ucapan selamat',
            text: g(`Kita mengucapkan ${term('ucapan selamat')} apabila berjumpa seseorang. Pada waktu pagi: Selamat pagi. Pada waktu petang: Selamat petang.`, 'We greet someone when we meet. In the morning: Selamat pagi. In the afternoon: Selamat petang.'),
            fig: grid([['Selamat pagi', g('pada waktu pagi', 'in the morning')], ['Selamat petang', g('pada waktu petang', 'in the afternoon')]]) },
          { type: 'choice', fig: pic('bdr-petang', 'Pada waktu petang, di taman permainan. Matahari rendah dan bayang panjang. Amir melambai kepada Ravi.'),
            text: g('Pada waktu petang, Amir berjumpa dengan Ravi di taman permainan.', 'In the afternoon, Amir meets Ravi at the playground.'),
            ask: g('Apakah yang Amir ucapkan?', 'What does Amir say?'),
            options: ['Selamat petang, Ravi.', 'Selamat pagi, Ravi.', 'Terima kasih, Ravi.'], answer: 0,
            wrong: { 1: g('Selamat pagi untuk waktu pagi. Bilakah mereka berjumpa?', 'Selamat pagi is for the morning. When do they meet?'),
              2: g('Kita berterima kasih apabila orang menolong kita. Amir baru berjumpa dengan Ravi.', 'We say thank you when someone helps us. Amir has just met Ravi.') },
            hint: g('Mereka baru berjumpa. Pagi atau petang?', 'They have just met. Morning or afternoon?'),
            why: g('“Selamat petang, Ravi.” Mereka berjumpa pada waktu petang.', 'They meet in the afternoon.') },
          { type: 'choice', fig: pic('bdr-khabar', 'Di pintu pagar sekolah. Mei Ling bertanya kepada Aina: Apa khabar, Aina?'),
            ask: g('Mei Ling bertanya, “Apa khabar, Aina?” Jawapan manakah yang paling baik?', 'Mei Ling asks, “How are you, Aina?” Which answer is best?'),
            options: ['Khabar baik, terima kasih.', 'Baik, thank you.', 'Nama saya Aina.'], answer: 0,
            wrong: { 1: g('Thank you ialah bahasa Inggeris. Gunakan bahasa Melayu sahaja.', 'Thank you is English. Use only Malay.'),
              2: g('Mei Ling bertanya tentang khabar kamu, bukan nama kamu.', 'Mei Ling asks how you are, not your name.') },
            hint: g('Apa khabar bertanya tentang diri kamu. Adakah kamu sihat?', 'Apa khabar asks about you. Are you well?'),
            why: g('“Khabar baik, terima kasih.” Aina memberitahu dia sihat, dan berterima kasih kerana Mei Ling bertanya.', 'Aina says she is well, and thanks Mei Ling for asking.') },
          { type: 'say', title: 'Apa khabar?',
            fig: qa([['Apa khabar?', 'Khabar baik, terima kasih.']]),
            text: g(`${term('Apa khabar')} bertanya sama ada kita sihat. Kita menjawab, “Khabar baik, terima kasih.” Kita berterima kasih kerana orang itu bertanya.`, 'Apa khabar asks whether we are well. We answer, “Khabar baik, terima kasih.” We say thank you because the person asked.') },
          { type: 'fill', fig: pic('bdr-khabar', 'Mei Ling bertanya kepada Aina: Apa khabar, Aina?'),
            ask: g('Lengkapkan jawapan Aina.', 'Finish Aina’s answer.'),
            template: '“Khabar baik, {0}.”', bank: ['terima kasih', 'thank you', 'selamat pagi'], answers: ['terima kasih'],
            wrong: { 'thank you': g('Thank you ialah bahasa Inggeris. Apakah perkataan Melayunya?', 'Thank you is English. What are the Malay words?'),
              'selamat pagi': g('Kita mengucapkan selamat pagi semasa berjumpa. Sekarang Aina menjawab soalan Mei Ling.', 'We say good morning when we meet. Now Aina is answering Mei Ling’s question.') },
            hint: g('Mei Ling bertanya tentang Aina. Apakah yang kita ucapkan apabila orang bertanya tentang kita?', 'Mei Ling asks about Aina. What do we say when someone asks about us?'),
            why: g('“Khabar baik, terima kasih.” Kita berterima kasih kerana kawan bertanya.', 'We say thank you because our friend asked.') },
          { type: 'widget', text: g('Cikgu Rahmah berjumpa dengan Amir di kelas pada waktu pagi.', 'Cikgu Rahmah meets Amir in class in the morning.'),
            ask: SEMBANG_ASK('Amir'),
            widget: Object.assign({ type: 'bdr-sembang' }, CHAT_CIKGU),
            why: g('Amir mengucapkan selamat pagi, menjawab Apa khabar, dan berterima kasih apabila cikgu memberinya buku.', 'Amir says good morning, answers Apa khabar, and says thank you when the teacher gives him a book.') },
          { type: 'order', text: g('Mei Ling menyapa Aina dahulu.', 'Mei Ling greets Aina first.'),
            ask: g('Susun perbualan ini mengikut urutan.', 'Put this chat in order.'),
            items: ['Mei Ling: Selamat pagi, Aina.', 'Aina: Selamat pagi, Mei Ling. Apa khabar?', 'Mei Ling: Khabar baik, terima kasih. Apa khabar kamu?', 'Aina: Khabar baik juga, terima kasih.'],
            hint: g('Siapakah yang menyapa dahulu? Selepas setiap soalan, ada jawapan.', 'Who greets first? After each question comes an answer.'),
            why: g('Mei Ling menyapa, Aina menjawab dan bertanya khabar. Kemudian Mei Ling menjawab dan bertanya pula.', 'Mei Ling greets; Aina answers and asks how she is. Then Mei Ling answers and asks back.') },
          { type: 'write', text: g('Pada waktu petang, seorang kawan berkata kepada kamu, “Selamat petang. Apa khabar?”', 'In the afternoon, a friend says to you, “Good afternoon. How are you?”'),
            ask: g('Tulis jawapan kamu. Jawab salam dahulu, kemudian jawab soalannya.', 'Write your reply. Answer the greeting first, then the question.'),
            min: 4, need: ['petang', 'baik', 'terima', 'kasih'],
            needMsg: g('Jawab Selamat petang dahulu. Kemudian jawab Apa khabar dengan sopan.', 'Answer Selamat petang first. Then answer Apa khabar politely.'),
            short: g('Tulis jawapan yang lengkap: salam, kemudian jawapan untuk Apa khabar.', 'Write a whole reply: the greeting, then the answer to Apa khabar.'),
            endMsg: END, example: 'Selamat petang. Khabar baik, terima kasih.',
            hint: g('Ucapan selamat apakah untuk waktu petang? Apakah jawapan untuk Apa khabar?', 'Which greeting is for the afternoon? What is the answer to Apa khabar?'),
            why: g('Kita menjawab salam dengan salam yang sama, kemudian menjawab soalan dengan sopan.', 'We answer a greeting with the same greeting, then answer the question politely.') },
        ],
        takeaways: [
          g('Pada waktu pagi, kita berkata Selamat pagi. Pada waktu petang, kita berkata Selamat petang.', 'In the morning we say Selamat pagi. In the afternoon we say Selamat petang.'),
          g('Untuk Apa khabar, kita menjawab Khabar baik, terima kasih.', 'To Apa khabar, we answer Khabar baik, terima kasih.'),
          g('Gunakan bahasa Melayu sahaja, dan sebut nama orang itu: Selamat pagi, cikgu.', 'Use only Malay, and say the person’s name: Selamat pagi, cikgu.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang kamu ucapkan kepada cikgu pada waktu pagi? Apakah jawapan untuk Apa khabar?', 'In your own words: what do you say to your teacher in the morning? What is the answer to Apa khabar?'),
          ref: g('Pada waktu pagi, saya berkata Selamat pagi, cikgu. Untuk Apa khabar, saya menjawab Khabar baik, terima kasih.', 'In the morning I say Selamat pagi, cikgu. To Apa khabar, I answer Khabar baik, terima kasih.') },
      },
      /* ---------------- 2. name and age ---------------- */
      {
        id: 'nama', title: 'Nama dan umur saya', mins: 5,
        goal: g('Perkenalkan diri dengan ayat yang lengkap: nama, umur, darjah dan sekolah.', 'Introduce yourself in whole sentences: your name, age, year and school.'),
        screens: [
          { type: 'choice', fig: pic('bdr-kelas', 'Di dalam kelas. Cikgu Rahmah bertanya kepada Aina, murid baru: Siapakah nama kamu? Tiga orang murid duduk di meja.'),
            text: g('Ada murid baru di dalam kelas. Cikgu bertanya, “Siapakah nama kamu?”', 'There is a new pupil in the class. The teacher asks, “What is your name?”'),
            ask: BEST,
            options: ['Nama saya Aina.', 'Saya nama Aina.', 'Aina.'], answer: 0,
            wrong: { 1: g('Dengar susunan perkataannya. Kita berkata buku saya, bukan saya buku.', 'Listen to the word order. We say buku saya (my book), not saya buku.'),
              2: g('Ini satu perkataan sahaja. Cikgu mahu mendengar ayat yang lengkap.', 'This is just one word. The teacher wants to hear a whole sentence.') },
            hint: g('Jawab dengan ayat yang lengkap. Fikirkan susunan perkataan seperti buku saya.', 'Answer in a whole sentence. Think of the word order in buku saya.'),
            why: g('“Nama saya Aina.” Ini ayat yang lengkap. Kita berkata nama saya, seperti buku saya.', 'This is a whole sentence. We say nama saya, like buku saya.') },
          { type: 'say', title: 'Nama saya',
            fig: line(`Nama saya ${hl('Aina')}.<br>Nama saya ialah ${hl('Aina')}.`),
            text: g('Untuk memperkenalkan nama, kita berkata Nama saya Aina. Kita juga boleh berkata Nama saya ialah Aina.', 'To tell our name, we say Nama saya Aina. We can also say Nama saya ialah Aina.') },
          { type: 'choice', text: g('Ravi memperkenalkan dirinya kepada kelas.', 'Ravi introduces himself to the class.'),
            ask: WHICH,
            options: ['Nama saya Ravi.', 'Nama saya adalah Ravi.', 'Nama dia Ravi.'], answer: 0,
            wrong: { 1: g('Kita tidak menggunakan adalah sebelum nama orang.', 'We do not use adalah before a person’s name.'),
              2: g('Dia untuk orang lain. Ravi bercakap tentang dirinya sendiri.', 'Dia is for someone else. Ravi is talking about himself.') },
            hint: g('Ravi bercakap tentang dirinya. Ingat ayat pada skrin tadi.', 'Ravi is talking about himself. Remember the sentence on the last screen.'),
            why: g('“Nama saya Ravi.” Ravi menggunakan saya kerana dia bercakap tentang dirinya.', 'Ravi uses saya because he is talking about himself.') },
          { type: 'choice', fig: pic('bdr-kek', 'Hari jadi Amir. Ada sebiji kek dengan lapan batang lilin di atas meja.'),
            text: g('Hari ini hari jadi Amir. Kira lilin pada keknya.', 'Today is Amir’s birthday. Count the candles on his cake.'),
            ask: g('Amir memberitahu umurnya. Ayat manakah yang betul?', 'Amir tells his age. Which sentence is right?'),
            options: ['Saya berumur lapan tahun.', 'Saya lapan tahun.', 'Saya berumur tujuh tahun.'], answer: 0,
            wrong: { 1: g('Dengar ayat ini sekali lagi. Ada satu perkataan yang tertinggal sebelum lapan.', 'Listen to this sentence again. A word is missing before lapan.'),
              2: g('Kira lilin pada kek itu sekali lagi.', 'Count the candles on the cake again.') },
            hint: g('Kira lilin. Kemudian semak setiap perkataan dalam ayat.', 'Count the candles. Then check every word in the sentence.'),
            why: g('“Saya berumur lapan tahun.” Ada lapan batang lilin. Kita berkata berumur sebelum umur kita.', 'There are eight candles. We say berumur before our age.') },
          { type: 'say', title: 'Berumur',
            fig: line(`Saya ${hl('berumur')} tujuh ${hl('tahun')}.`),
            text: g(`Untuk memberitahu umur, kita berkata Saya ${term('berumur')} tujuh tahun. Ingat dua perkataan: berumur dan tahun.`, 'To tell our age, we say Saya berumur tujuh tahun. Remember two words: berumur and tahun.') },
          { type: 'widget', text: g('Mei Ling berumur tujuh tahun.', 'Mei Ling is seven years old.'),
            ask: g('Bina ayat Mei Ling tentang umurnya.', 'Build what Mei Ling says about her age.'),
            widget: { type: 'build', words: ['Saya', 'berumur', 'tujuh', 'tahun', '.'], extra: ['Dia'],
              hint: g('Mei Ling bercakap tentang dirinya. Mulakan dengan kata untuk diri sendiri.', 'Mei Ling is talking about herself. Start with the word for yourself.'),
              wrong: { Dia: g('Dia untuk orang lain. Mei Ling bercakap tentang dirinya sendiri.', 'Dia is for someone else. Mei Ling is talking about herself.') } },
            why: g('“Saya berumur tujuh tahun.” Mei Ling bercakap tentang dirinya, jadi dia menggunakan saya.', 'Mei Ling is talking about herself, so she uses saya.') },
          { type: 'choice', text: g('Aina murid Darjah Dua. Dia belajar di Sekolah Rendah Melati.', 'Aina is in Primary 2. She studies at Melati Primary School.'),
            ask: g('Aina memperkenalkan diri. Ayat manakah yang betul?', 'Aina introduces herself. Which sentence is right?'),
            options: ['Saya belajar di Sekolah Rendah Melati.', 'Dia belajar di Sekolah Rendah Melati.', 'Saya belajar di Melati Primary School.'], answer: 0,
            wrong: { 1: g('Dia untuk orang lain. Aina bercakap tentang dirinya sendiri.', 'Dia is for someone else. Aina is talking about herself.'),
              2: g('Nama sekolah ini dalam bahasa Inggeris. Dalam ayat Melayu, sebut nama sekolah dalam bahasa Melayu.', 'This school name is in English. In a Malay sentence, say the school name in Malay.') },
            hint: g('Aina bercakap tentang dirinya. Semak juga nama sekolahnya.', 'Aina is talking about herself. Check the school name too.'),
            why: g('“Saya belajar di Sekolah Rendah Melati.” Aina menggunakan saya dan nama sekolah dalam bahasa Melayu.', 'Aina uses saya, and the school name in Malay.') },
          { type: 'widget', text: g('Ini Amir. Dia berumur lapan tahun. Dia murid Darjah Dua. Dia belajar di Sekolah Rendah Cempaka.', 'This is Amir. He is eight. He is in Primary 2. He studies at Cempaka Primary School.'),
            ask: KAD_ASK,
            widget: { type: 'bdr-kad', rows: ['nama', 'umur', 'darjah', 'sekolah'], want: { nama: 'Amir', umur: 'lapan', darjah: 'Darjah Dua', sekolah: 'Sekolah Rendah Cempaka' } },
            hint: g('Baca tentang Amir sekali lagi. Setiap ayat tentang Amir menjawab satu soalan.', 'Read about Amir again. Each sentence about Amir answers one question.'),
            why: g('Nama saya Amir. Saya berumur lapan tahun. Saya murid Darjah Dua. Saya belajar di Sekolah Rendah Cempaka.', 'Amir tells his name, age, year and school, each in a whole sentence with saya.') },
          { type: 'write', text: g('Sekarang kamu pula.', 'Now it is your turn.'),
            ask: g('Lengkapkan ayat tentang umur kamu.', 'Finish the sentence about your age.'),
            starter: 'Saya berumur', min: 2, need: ['tahun'],
            needMsg: g('Apakah perkataan yang datang selepas nombor umur kamu?', 'Which word comes after the number of your age?'),
            short: g('Tulis umur kamu, dan habiskan ayat itu.', 'Write your age, and finish the sentence.'),
            endMsg: END, example: 'Saya berumur tujuh tahun.',
            hint: g('Berapakah umur kamu? Ingat dua perkataan untuk umur.', 'How old are you? Remember the two words for age.'),
            why: g('Kita memberitahu umur dengan berumur dan tahun.', 'We tell our age with berumur and tahun.') },
        ],
        takeaways: [
          g('Kita berkata Nama saya Aina, atau Nama saya ialah Aina.', 'We say Nama saya Aina, or Nama saya ialah Aina.'),
          g('Untuk umur, kita berkata Saya berumur tujuh tahun.', 'For our age, we say Saya berumur tujuh tahun.'),
          g('Kita bercakap tentang diri sendiri dengan saya: Saya murid Darjah Dua.', 'We talk about ourselves with saya: Saya murid Darjah Dua.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita memberitahu nama dan umur kita?', 'In your own words: how do we tell our name and our age?'),
          ref: g('Kita berkata Nama saya, kemudian nama kita. Untuk umur, kita berkata Saya berumur tujuh tahun.', 'We say Nama saya, then our name. For our age, we say Saya berumur tujuh tahun.') },
      },
      /* ---------------- 3. home, family and hobby ---------------- */
      {
        id: 'tinggal', title: 'Tempat tinggal dan hobi', mins: 5,
        goal: g('Katakan tempat tinggal, keluarga dan hobi kamu, dan perkenalkan diri di hadapan kelas.', 'Say where you live, who is in your family and your hobby, and introduce yourself to the class.'),
        screens: [
          { type: 'choice', fig: pic('bdr-flat', 'Mei Ling berdiri di depan sebuah blok rumah pangsa. Ada papan tanda JURONG.'),
            text: g('Cikgu bertanya kepada Mei Ling, “Di manakah kamu tinggal?”', 'The teacher asks Mei Ling, “Where do you live?”'),
            ask: g('Lihat gambar. Jawapan manakah yang paling baik?', 'Look at the picture. Which answer is best?'),
            options: ['Saya tinggal di Jurong.', 'Jurong.', 'Dia tinggal di Jurong.'], answer: 0,
            wrong: { 1: g('Ini satu perkataan sahaja. Jawab dengan ayat yang lengkap.', 'This is just one word. Answer in a whole sentence.'),
              2: g('Dia untuk orang lain. Mei Ling bercakap tentang dirinya sendiri.', 'Dia is for someone else. Mei Ling is talking about herself.') },
            hint: g('Jawab dengan ayat yang lengkap tentang diri sendiri.', 'Answer in a whole sentence about yourself.'),
            why: g('“Saya tinggal di Jurong.” Mei Ling menjawab dengan ayat yang lengkap, dan menggunakan saya.', 'Mei Ling answers in a whole sentence, and uses saya.') },
          { type: 'say', title: 'Tinggal di',
            fig: line(`Saya ${hl('tinggal di')} Jurong.`),
            text: g(`Untuk memberitahu tempat rumah kita, kita berkata Saya ${term('tinggal')} di Jurong. Nama tempat bermula dengan huruf besar.`, 'To tell where our home is, we say Saya tinggal di Jurong. A place name starts with a capital letter.') },
          { type: 'choice', fig: pic('bdr-kakak', 'Amir berumur 7 tahun. Zara, seorang budak perempuan, berumur 11 tahun.'),
            text: g('Zara lebih tua daripada Amir.', 'Zara is older than Amir.'),
            ask: g('Amir bercerita tentang keluarganya. Ayat manakah yang betul?', 'Amir talks about his family. Which sentence is right?'),
            options: ['Saya ada seorang kakak.', 'Saya ada seekor kakak.', 'Saya ada seorang adik.'], answer: 0,
            wrong: { 1: g('Seekor untuk haiwan. Kakak ialah orang. Ingat topik Penjodoh bilangan.', 'Seekor is for animals. A big sister is a person. Remember the topic on counting words.'),
              2: g('Adik lebih muda daripada kita. Siapakah yang lebih tua, Zara atau Amir?', 'An adik is younger than us. Who is older, Zara or Amir?') },
            hint: g('Zara perempuan. Adakah dia lebih tua atau lebih muda daripada Amir?', 'Zara is a girl. Is she older or younger than Amir?'),
            why: g('“Saya ada seorang kakak.” Zara perempuan dan lebih tua, jadi dia kakak Amir. Kita mengira orang dengan seorang.', 'Zara is a girl and older, so she is Amir’s kakak. We count people with seorang.') },
          { type: 'choice', fig: pic('bdr-baca', 'Aina berdiri di bawah pokok dan membaca sebuah buku.'),
            text: g('Lihat apa yang Aina buat pada masa lapang.', 'Look at what Aina does in her free time.'),
            ask: g('Aina bercerita tentang dirinya. Ayat manakah yang betul?', 'Aina talks about herself. Which sentence is right?'),
            options: ['Saya suka membaca.', 'Saya suka reading.', 'Saya suka berenang.'], answer: 0,
            wrong: { 1: g('Reading ialah perkataan Inggeris. Apakah kata kerja Melayunya?', 'Reading is an English word. What is the Malay doing word?'),
              2: g('Lihat gambar. Adakah Aina berada di dalam air?', 'Look at the picture. Is Aina in the water?') },
            hint: g('Apakah yang Aina pegang? Gunakan perkataan Melayu sahaja.', 'What is Aina holding? Use only Malay words.'),
            why: g('“Saya suka membaca.” Kita menyebut apa yang kita suka dengan kata kerja Melayu.', 'We say what we like with a Malay doing word.') },
          { type: 'widget', fig: pic('bdr-bola', 'Ravi berlari dan menendang bola ke arah gol.'),
            text: g(`Perkara yang kita suka buat pada masa lapang ialah ${term('hobi')} kita. Ravi suka bermain bola.`, 'What we like to do in our free time is our hobby. Ravi likes playing football.'),
            ask: g('Bina ayat Ravi tentang hobinya.', 'Build what Ravi says about his hobby.'),
            widget: { type: 'build', words: ['Hobi', 'saya', 'bermain', 'bola', '.'], extra: ['football'],
              hint: g('Mulakan dengan Hobi. Gunakan perkataan Melayu sahaja.', 'Start with Hobi. Use only Malay words.'),
              wrong: { football: g('Football ialah perkataan Inggeris. Ada perkataan Melayu untuknya di sini.', 'Football is an English word. There is a Malay word for it here.') } },
            why: g('“Hobi saya bermain bola.” Ravi bercerita tentang hobinya dengan perkataan Melayu.', 'Ravi talks about his hobby with Malay words.') },
          { type: 'fill', ask: FILL,
            template: 'Saya {0} di Tampines. Saya {1} melukis.', bank: ['tinggal', 'suka', 'ada'], answers: ['tinggal', 'suka'],
            wrong: { tinggal: g('Tinggal untuk tempat rumah kita. Melukis bukan tempat.', 'Tinggal is for where our home is. Melukis is not a place.'),
              suka: g('Suka untuk perkara yang kita gemar buat. Tampines ialah tempat.', 'Suka is for things we enjoy doing. Tampines is a place.'),
              ada: g('Ada untuk orang atau benda yang kita punya, seperti seorang abang.', 'Ada is for people or things we have, like an older brother.') },
            hint: g('Lihat perkataan selepas setiap tempat kosong. Tempat, atau perkara yang kita buat?', 'Look at the word after each gap. A place, or something we do?'),
            why: g('“Saya tinggal di Tampines. Saya suka melukis.” Tinggal untuk tempat rumah kita. Suka untuk perkara yang kita gemar buat.', 'Tinggal is for where we live. Suka is for what we enjoy doing.') },
          { type: 'say', title: 'Di hadapan kelas',
            fig: langkah([['Ucapkan selamat.', 'Greet everyone.'], ['Sebut nama kamu.', 'Say your name.'], ['Ceritakan tentang diri kamu.', 'Tell about yourself.'], ['Ucapkan terima kasih.', 'Say thank you.']]),
            text: g('Apabila kita memperkenalkan diri di hadapan kelas, kita ikut urutan ini.', 'When we introduce ourselves in front of the class, we follow this order.') },
          { type: 'order', fig: pic('bdr-depan', 'Ravi berdiri di hadapan kelas. Tiga orang murid duduk dan mendengar.'),
            text: g('Ravi memperkenalkan diri di hadapan kelas.', 'Ravi introduces himself in front of the class.'),
            ask: g('Susun ayat Ravi mengikut urutan.', 'Put Ravi’s sentences in order.'),
            items: ['Selamat pagi, cikgu dan kawan semua.', 'Nama saya Ravi.', 'Saya tinggal di Bedok. Hobi saya bermain bola.', 'Terima kasih.'],
            hint: g('Apakah yang kita ucapkan pada awal? Apakah yang kita ucapkan pada akhir?', 'What do we say at the start? What do we say at the end?'),
            why: g('Ravi mengucapkan selamat, menyebut namanya, bercerita tentang dirinya, dan mengucapkan terima kasih.', 'Ravi greets, says his name, tells about himself and says thank you.') },
          { type: 'widget', text: g('Ini Mei Ling. Dia tinggal di Bedok. Dia ada seorang adik. Hobinya berenang.', 'This is Mei Ling. She lives in Bedok. She has a younger brother or sister. Her hobby is swimming.'),
            ask: KAD_ASK,
            widget: { type: 'bdr-kad', rows: ['nama', 'tinggal', 'keluarga', 'hobi'], want: { nama: 'Mei Ling', tinggal: 'Bedok', keluarga: 'seorang adik', hobi: 'berenang' } },
            hint: g('Baca tentang Mei Ling sekali lagi. Setiap ayat tentang Mei Ling menjawab satu soalan.', 'Read about Mei Ling again. Each sentence about her answers one question.'),
            why: g('Nama saya Mei Ling. Saya tinggal di Bedok. Saya ada seorang adik. Hobi saya berenang.', 'Mei Ling tells her name, where she lives, her family and her hobby, each with saya.') },
        ],
        takeaways: [
          g('Saya tinggal di Tampines. Nama tempat bermula dengan huruf besar.', 'Saya tinggal di Tampines. A place name starts with a capital letter.'),
          g('Hobi ialah perkara yang kita suka buat pada masa lapang: Hobi saya bermain bola.', 'A hobby is what we like to do in our free time: Hobi saya bermain bola.'),
          g('Mula dengan ucapan selamat, sebut nama, ceritakan tentang diri, dan akhiri dengan terima kasih.', 'Start with a greeting, say your name, tell about yourself, and end with thank you.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah urutan untuk memperkenalkan diri di hadapan kelas?', 'In your own words: what is the order for introducing yourself to the class?'),
          ref: g('Mula dengan ucapan selamat. Kemudian sebut nama dan ceritakan tentang diri, seperti tempat tinggal dan hobi. Akhiri dengan terima kasih.', 'Start with a greeting. Then say your name and tell about yourself, like where you live and your hobby. End with thank you.') },
      },
      /* ---------------- 4. getting to know a friend ---------------- */
      {
        id: 'kawan', title: 'Berkenalan dengan kawan', mins: 5,
        goal: g('Tanya kawan baru tentang dirinya, dan jawab soalannya dengan saya.', 'Ask a new friend about themselves, and answer their questions with saya.'),
        screens: [
          { type: 'choice', fig: pic('bdr-taman', 'Di taman permainan. Aina melambai kepada seorang budak perempuan baru di sebelah buaian.'),
            text: g(`Aina mahu ${term('berkenalan')} dengan seorang budak baru di taman permainan.`, 'Aina wants to get to know a new girl at the playground.'),
            ask: g('Aina mahu tahu nama budak itu. Soalan manakah yang betul?', 'Aina wants to know the girl’s name. Which question is right?'),
            options: ['Siapakah nama kamu?', 'Siapakah nama saya?', 'What is your name?'], answer: 0,
            wrong: { 1: g('Saya ialah Aina sendiri. Aina bertanya tentang budak itu, orang yang mendengar.', 'Saya is Aina herself. Aina is asking about the girl, the one listening.'),
              2: g('Ini bahasa Inggeris. Tanya dalam bahasa Melayu.', 'This is English. Ask in Malay.') },
            hint: g('Aina bertanya kepada budak itu. Kata manakah untuk orang yang mendengar?', 'Aina is asking the girl. Which word is for the person listening?'),
            why: g('“Siapakah nama kamu?” Kita bertanya dengan kamu kerana budak itu orang yang mendengar.', 'We ask with kamu because the girl is the one listening.') },
          { type: 'say', title: 'Bertanya kepada kawan',
            fig: grid([['Siapakah', 'nama kamu?'], ['Berapakah', 'umur kamu?'], ['Di manakah', 'kamu tinggal?'], ['Apakah', 'hobi kamu?']]),
            text: g('Untuk mengenali kawan baru, kita bertanya dengan kata tanya dan kamu. Kamu sudah belajar kata tanya dalam topik Kata tanya.', 'To get to know a new friend, we ask with a question word and kamu. You met the question words in the topic Kata tanya.') },
          { type: 'choice', fig: pic('bdr-hobi', 'Mei Ling bertanya kepada Aina: Apakah hobi kamu? Aina memegang sebuah lukisan.'),
            ask: g('Mei Ling bertanya, “Apakah hobi kamu?” Jawapan Aina manakah yang betul?', 'Mei Ling asks, “What is your hobby?” Which of Aina’s answers is right?'),
            options: ['Hobi saya melukis.', 'Hobi kamu melukis.', 'Hobi dia melukis.'], answer: 0,
            wrong: { 1: g('Kamu ialah Mei Ling, orang yang bertanya. Aina bercerita tentang dirinya sendiri.', 'Kamu is Mei Ling, who is asking. Aina is telling about herself.'),
              2: g('Dia untuk orang lain. Aina bercerita tentang dirinya sendiri.', 'Dia is for someone else. Aina is telling about herself.') },
            hint: g('Aina bercerita tentang dirinya. Kata manakah untuk diri sendiri?', 'Aina is telling about herself. Which word is for yourself?'),
            why: g('“Hobi saya melukis.” Soalan ada kamu. Dalam jawapan, kita menukar kamu kepada saya.', 'The question has kamu. In the answer, we change kamu to saya.') },
          { type: 'widget', text: g('Ravi berjumpa dengan Amir di taman permainan.', 'Ravi meets Amir at the playground.'),
            ask: SEMBANG_ASK('Amir'),
            widget: Object.assign({ type: 'bdr-sembang' }, CHAT_RAVI),
            why: g('Amir menjawab setiap soalan Ravi dengan saya, dalam ayat yang lengkap.', 'Amir answers each of Ravi’s questions with saya, in a whole sentence.') },
          { type: 'widget', text: g('Ravi mahu tahu umur Aina.', 'Ravi wants to know Aina’s age.'),
            ask: g('Bina soalan Ravi.', 'Build Ravi’s question.'),
            widget: { type: 'build', words: ['Berapakah', 'umur', 'kamu', '?'], extra: ['saya'],
              hint: g('Ravi bertanya kepada Aina. Kata manakah untuk orang yang mendengar?', 'Ravi is asking Aina. Which word is for the person listening?'),
              wrong: { saya: g('Ravi bertanya tentang Aina, bukan tentang dirinya. Saya ialah Ravi sendiri.', 'Ravi is asking about Aina, not about himself. Saya is Ravi himself.') } },
            why: g('“Berapakah umur kamu?” Berapakah untuk nombor, dan kamu untuk orang yang mendengar.', 'Berapakah is for a number, and kamu for the person listening.') },
          { type: 'fill', text: g('Mei Ling bertanya kepada Amir, “Di manakah kamu tinggal?”', 'Mei Ling asks Amir, “Where do you live?”'),
            ask: g('Lengkapkan jawapan Amir.', 'Finish Amir’s answer.'),
            template: '“{0} tinggal di Tampines.”', bank: ['Saya', 'Kamu', 'Dia'], answers: ['Saya'],
            wrong: { Kamu: g('Kamu ialah Mei Ling, orang yang bertanya. Amir bercakap tentang dirinya.', 'Kamu is Mei Ling, who is asking. Amir is talking about himself.'),
              Dia: g('Dia untuk orang lain. Amir bercakap tentang dirinya sendiri.', 'Dia is for someone else. Amir is talking about himself.') },
            hint: g('Soalan ada kamu. Apakah kata dalam jawapan?', 'The question has kamu. Which word goes in the answer?'),
            why: g('“Saya tinggal di Tampines.” Mei Ling bertanya dengan kamu, jadi Amir menjawab dengan saya.', 'Mei Ling asks with kamu, so Amir answers with saya.') },
          { type: 'say', title: 'Bercakap dengan baik',
            fig: langkah([['Pandang kawan kamu.', 'Look at your friend.'], ['Bercakap dengan jelas.', 'Speak clearly.'], ['Dengar soalannya.', 'Listen to the question.'], ['Akhiri dengan terima kasih.', 'End with thank you.']]),
            text: g('Semasa berkenalan, pandang kawan kamu dan bercakap dengan jelas, seperti dalam topik Bercerita tentang gambar. Akhiri dengan terima kasih.', 'When you get to know someone, look at your friend and speak clearly, as in the topic Bercerita tentang gambar. End with thank you.') },
          { type: 'choice', fig: pic('bdr-pulang', 'Amir dan Ravi. Ravi memakai beg sekolah dan melambai. Dia mahu pulang.'),
            text: g('Amir dan Ravi sudah berbual. Ravi mahu pulang. Dia berkata, “Saya gembira berkenalan dengan kamu.”', 'Amir and Ravi have had a chat. Ravi wants to go home. He says, “I am glad to get to know you.”'),
            ask: g('Apakah jawapan Amir?', 'What is Amir’s answer?'),
            options: ['Terima kasih, Ravi.', 'Selamat pagi, Ravi.', 'Thank you, Ravi.'], answer: 0,
            wrong: { 1: g('Kita mengucapkan selamat pagi semasa berjumpa. Ravi mahu pulang sekarang.', 'We say good morning when we meet. Ravi wants to go home now.'),
              2: g('Thank you ialah bahasa Inggeris. Gunakan bahasa Melayu sahaja.', 'Thank you is English. Use only Malay.') },
            hint: g('Perbualan sudah hampir habis. Bagaimanakah kita mengakhiri perbualan?', 'The chat is nearly over. How do we end a chat?'),
            why: g('“Terima kasih, Ravi.” Kita mengakhiri perbualan dengan terima kasih.', 'We end a chat with thank you.') },
          { type: 'write', text: g('Seorang kawan baru bertanya kepada kamu, “Apakah hobi kamu?”', 'A new friend asks you, “What is your hobby?”'),
            ask: g('Tulis jawapan kamu dengan ayat yang lengkap.', 'Write your answer in a whole sentence.'),
            min: 3, need: ['saya'],
            needMsg: g('Kamu bercerita tentang diri kamu. Kata manakah untuk diri sendiri?', 'You are telling about yourself. Which word is for yourself?'),
            avoid: ['kamu'], avoidMsg: g('Kamu ialah kawan yang bertanya. Dalam jawapan, ceritakan tentang diri kamu.', 'Kamu is the friend who is asking. In your answer, tell about yourself.'),
            short: g('Tulis ayat yang lengkap tentang hobi kamu.', 'Write a whole sentence about your hobby.'),
            endMsg: END, example: 'Hobi saya membaca.',
            hint: g('Apakah yang kamu suka buat pada masa lapang? Mulakan dengan Hobi saya atau Saya suka.', 'What do you like doing in your free time? Start with Hobi saya or Saya suka.'),
            why: g('Kawan bertanya dengan kamu, jadi kita menjawab dengan saya.', 'Our friend asks with kamu, so we answer with saya.') },
        ],
        takeaways: [
          g('Kita bertanya kepada kawan dengan kamu: Siapakah nama kamu? Apakah hobi kamu?', 'We ask a friend with kamu: Siapakah nama kamu? Apakah hobi kamu?'),
          g('Soalan ada kamu. Jawapan ada saya: Nama saya Ravi.', 'The question has kamu. The answer has saya: Nama saya Ravi.'),
          g('Pandang kawan kamu, bercakap dengan jelas, dan akhiri dengan terima kasih.', 'Look at your friend, speak clearly, and end with thank you.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: kawan bertanya, “Apakah hobi kamu?” Mengapakah jawapan kamu ada saya, bukan kamu?', 'In your own words: a friend asks, “What is your hobby?” Why does your answer have saya, not kamu?'),
          ref: g('Kamu ialah kawan yang bertanya. Saya ialah diri kita sendiri. Jadi kita menjawab, Hobi saya membaca.', 'Kamu is the friend who asks. Saya is ourselves. So we answer, Hobi saya membaca.') },
      },
    ],
    keyIdeas: [
      { id: 'salam', text: g('Kita mengucapkan Selamat pagi atau Selamat petang apabila berjumpa seseorang. Untuk Apa khabar, kita menjawab Khabar baik, terima kasih.', 'We say Selamat pagi or Selamat petang when we meet someone. To Apa khabar, we answer Khabar baik, terima kasih.'),
        say: g('Apakah yang kamu ucapkan kepada cikgu pada waktu pagi?', 'What do you say to your teacher in the morning?'), fig: PAGI },
      { id: 'nama', text: g('Untuk memperkenalkan nama, kita berkata Nama saya Aina, atau Nama saya ialah Aina. Kita tidak berkata adalah sebelum nama.', 'To tell our name, we say Nama saya Aina, or Nama saya ialah Aina. We do not say adalah before a name.'),
        say: g('Bagaimanakah kita memperkenalkan nama kita?', 'How do we tell our name?') },
      { id: 'umur', text: g('Untuk umur, kita berkata Saya berumur tujuh tahun. Jangan tinggalkan berumur.', 'For our age, we say Saya berumur tujuh tahun. Do not leave out berumur.'),
        say: g('Bagaimanakah kita memberitahu umur kita?', 'How do we tell our age?') },
      { id: 'diri', text: g('Kita bercerita tentang diri dengan ayat yang lengkap: Saya tinggal di Bedok. Saya ada seorang adik. Hobi saya bermain bola.', 'We tell about ourselves in whole sentences: where we live, our family, our hobby.'),
        say: g('Ceritakan dua perkara tentang Ravi dengan ayat yang lengkap.', 'Tell two things about Ravi in whole sentences.'), fig: KAD_RAVI },
      { id: 'tanya', text: g('Untuk mengenali kawan, kita bertanya dengan kamu: Siapakah nama kamu? Berapakah umur kamu? Di manakah kamu tinggal? Apakah hobi kamu?', 'To get to know a friend, we ask with kamu.'),
        say: g('Apakah dua soalan untuk kawan baru?', 'What are two questions for a new friend?') },
      { id: 'jawab', text: g('Soalan ada kamu. Jawapan ada saya: Siapakah nama kamu? Nama saya Ravi.', 'The question has kamu. The answer has saya.'),
        say: g('Kawan bertanya, “Berapakah umur kamu?” Bagaimanakah kamu menjawab?', 'A friend asks, “How old are you?” How do you answer?') },
      { id: 'jelas', text: g('Pandang orang yang mendengar dan bercakap dengan jelas. Akhiri dengan terima kasih.', 'Look at the person listening and speak clearly. End with thank you.'),
        say: g('Apakah tiga perkara yang kita buat semasa memperkenalkan diri?', 'What three things do we do when we introduce ourselves?'), fig: pic('bdr-depan', 'Ravi berdiri di hadapan kelas. Tiga orang murid duduk dan mendengar.') },
    ],
    glossary: [
      { term: 'memperkenalkan diri', def: g('Memberitahu orang lain tentang diri kita, seperti nama dan umur kita.', 'To introduce yourself: to tell others about yourself, like your name and age.') },
      { term: 'ucapan selamat', def: g('Kata yang kita ucapkan apabila berjumpa seseorang, seperti Selamat pagi.', 'A greeting: what we say when we meet someone, like Selamat pagi.') },
      { term: 'berumur', def: g('Ada umur. Saya berumur tujuh tahun.', 'To be a certain age. Saya berumur tujuh tahun means I am seven years old.') },
      { term: 'tinggal', def: g('Ada rumah di sesuatu tempat. Saya tinggal di Bedok.', 'To live somewhere. Saya tinggal di Bedok means I live in Bedok.') },
      { term: 'hobi', def: g('Perkara yang kita suka buat pada masa lapang, seperti membaca atau melukis.', 'Hobby: something we like to do in our free time, like reading or drawing.') },
      { term: 'berkenalan', def: g('Mula mengenali seseorang, seperti kawan baru.', 'To get to know someone, like a new friend.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'salam',
        ask: g('Pada waktu pagi, Siti berjumpa dengan Cikgu Rahmah. Apakah yang Siti ucapkan?', 'In the morning, Siti meets Cikgu Rahmah. What does Siti say?'),
        options: ['Selamat pagi, cikgu.', 'Selamat petang, cikgu.', 'Good morning, cikgu.'], answer: 0,
        wrong: { 1: g('Selamat petang untuk waktu petang. Siti berjumpa cikgu pada waktu pagi.', 'Selamat petang is for the afternoon. Siti meets the teacher in the morning.'),
          2: g('Good morning ialah bahasa Inggeris. Gunakan bahasa Melayu sahaja.', 'Good morning is English. Use only Malay.') },
        why: g('“Selamat pagi, cikgu.” Pada waktu pagi, kita berkata Selamat pagi.', 'In the morning, we say Selamat pagi.') },
      { type: 'fill', lesson: 'salam',
        ask: g('Ravi bertanya kepada Mei Ling, “Apa khabar?” Lengkapkan jawapan Mei Ling.', 'Ravi asks Mei Ling, “How are you?” Finish Mei Ling’s answer.'),
        template: '“Khabar baik, {0}.”', bank: ['terima kasih', 'thank you', 'apa khabar'], answers: ['terima kasih'],
        wrong: { 'thank you': g('Thank you ialah bahasa Inggeris. Apakah perkataan Melayunya?', 'Thank you is English. What are the Malay words?'),
          'apa khabar': g('Apa khabar ialah soalan Ravi. Mei Ling menjawab dan berterima kasih.', 'Apa khabar is Ravi’s question. Mei Ling answers and says thank you.') },
        why: g('“Khabar baik, terima kasih.” Kita berterima kasih kerana orang itu bertanya.', 'We say thank you because the person asked.') },
      { type: 'choice', lesson: 'nama',
        ask: g('Hana memperkenalkan dirinya. Ayat manakah yang betul?', 'Hana introduces herself. Which sentence is right?'),
        options: ['Nama saya Hana.', 'Nama saya adalah Hana.', 'Saya nama Hana.'], answer: 0,
        wrong: { 1: g('Kita tidak menggunakan adalah sebelum nama orang.', 'We do not use adalah before a person’s name.'),
          2: g('Dengar susunan perkataannya. Kita berkata buku saya, bukan saya buku.', 'Listen to the word order. We say buku saya, not saya buku.') },
        why: g('“Nama saya Hana.” Kita juga boleh berkata Nama saya ialah Hana.', 'We can also say Nama saya ialah Hana.') },
      { type: 'choice', lesson: 'nama',
        ask: g('Amir berumur lapan tahun. Dia memberitahu umurnya kepada kawan. Ayat manakah yang betul?', 'Amir is eight. He tells a friend his age. Which sentence is right?'),
        options: ['Saya berumur lapan tahun.', 'Saya lapan tahun.', 'Dia berumur lapan tahun.'], answer: 0,
        wrong: { 1: g('Ada satu perkataan yang tertinggal sebelum lapan.', 'A word is missing before lapan.'),
          2: g('Dia untuk orang lain. Amir bercakap tentang dirinya sendiri.', 'Dia is for someone else. Amir is talking about himself.') },
        why: g('“Saya berumur lapan tahun.” Kita memberitahu umur dengan berumur, dan menggunakan saya untuk diri sendiri.', 'We tell our age with berumur, and use saya for ourselves.') },
      { type: 'fill', lesson: 'tinggal',
        ask: g('Ravi bercerita tentang rumahnya. Isi tempat kosong.', 'Ravi talks about his home. Fill in the gap.'),
        template: '“Saya {0} di Bedok.”', bank: ['tinggal', 'suka', 'berumur'], answers: ['tinggal'],
        wrong: { suka: g('Suka untuk perkara yang kita gemar buat. Bedok ialah tempat.', 'Suka is for things we enjoy doing. Bedok is a place.'),
          berumur: g('Berumur untuk umur kita. Bedok ialah tempat.', 'Berumur is for our age. Bedok is a place.') },
        why: g('“Saya tinggal di Bedok.” Tinggal di memberitahu tempat rumah kita.', 'Tinggal di tells where our home is.') },
      { type: 'order', lesson: 'tinggal',
        ask: g('Mei Ling memperkenalkan diri di hadapan kelas. Susun ayatnya mengikut urutan.', 'Mei Ling introduces herself in front of the class. Put her sentences in order.'),
        items: ['Selamat pagi, cikgu dan kawan semua.', 'Nama saya Mei Ling.', 'Saya tinggal di Jurong. Hobi saya berenang.', 'Terima kasih.'],
        why: g('Mula dengan ucapan selamat, sebut nama, ceritakan tentang diri, dan akhiri dengan terima kasih.', 'Start with a greeting, say your name, tell about yourself, and end with thank you.') },
      { type: 'choice', lesson: 'kawan',
        ask: g('Kamu mahu tahu umur seorang kawan baru. Soalan manakah yang betul?', 'You want to know a new friend’s age. Which question is right?'),
        options: ['Berapakah umur kamu?', 'Berapakah umur saya?', 'Siapakah umur kamu?'], answer: 0,
        wrong: { 1: g('Saya ialah diri kamu sendiri. Kamu bertanya tentang kawan itu.', 'Saya is you yourself. You are asking about your friend.'),
          2: g('Siapakah untuk orang. Umur ialah nombor.', 'Siapakah is for a person. An age is a number.') },
        why: g('“Berapakah umur kamu?” Berapakah untuk nombor, dan kamu untuk orang yang mendengar.', 'Berapakah is for a number, and kamu for the person listening.') },
      { type: 'choice', lesson: 'kawan',
        ask: g('Mei Ling bertanya, “Di manakah kamu tinggal?” Jawapan manakah yang betul?', 'Mei Ling asks, “Where do you live?” Which answer is right?'),
        options: ['Saya tinggal di Tampines.', 'Kamu tinggal di Tampines.', 'Hobi saya membaca.'], answer: 0,
        wrong: { 1: g('Kamu ialah Mei Ling, orang yang bertanya. Jawab tentang diri kamu.', 'Kamu is Mei Ling, who is asking. Answer about yourself.'),
          2: g('Di manakah bertanya tentang tempat. Jawapan ini memberitahu hobi.', 'Di manakah asks about a place. This answer tells a hobby.') },
        why: g('“Saya tinggal di Tampines.” Soalan ada kamu, jadi jawapan ada saya.', 'The question has kamu, so the answer has saya.') },
    ],
    explain: [
      { q: g('Amir berkata, “Saya lapan tahun.” Ayat ini belum betul. Mengapa? Bagaimanakah ayat yang betul?',
        'Amir says, “Saya lapan tahun.” This sentence is not right yet. Why? What is the right sentence? You may answer in Malay or English.'),
        points: [g('Perkataan berumur tertinggal.', 'The word berumur is missing.'),
          g('Kita memberitahu umur dengan berumur.', 'We tell our age with berumur.'),
          g('Ayat yang betul ialah “Saya berumur lapan tahun.”', 'The right sentence is “Saya berumur lapan tahun.”')],
        model: g('Ayat Amir tidak ada perkataan berumur. Dalam bahasa Melayu, kita memberitahu umur dengan berumur. Ayat yang betul ialah “Saya berumur lapan tahun.”',
          'Amir’s sentence does not have the word berumur. In Malay, we tell our age with berumur. The right sentence is “Saya berumur lapan tahun.”') },
      { q: g('Mei Ling bertanya, “Siapakah nama kamu?” Ravi menjawab, “Nama kamu Ravi.” Apakah kesalahan Ravi? Mengapa?',
        'Mei Ling asks, “What is your name?” Ravi answers, “Nama kamu Ravi.” What is Ravi’s mistake? Why? You may answer in Malay or English.'),
        points: [g('Kamu ialah orang yang mendengar, iaitu Mei Ling.', 'Kamu is the person listening, Mei Ling.'),
          g('Ravi bercakap tentang dirinya, jadi dia patut menggunakan saya.', 'Ravi is talking about himself, so he should use saya.'),
          g('Jawapan yang betul ialah “Nama saya Ravi.”', 'The right answer is “Nama saya Ravi.”')],
        model: g('Ravi menggunakan kamu, tetapi kamu ialah Mei Ling, orang yang bertanya. Ravi bercakap tentang dirinya, jadi dia patut menggunakan saya. Jawapan yang betul ialah “Nama saya Ravi.”',
          'Ravi used kamu, but kamu is Mei Ling, the one asking. Ravi is talking about himself, so he should use saya. The right answer is “Nama saya Ravi.”') },
    ],
    simulate: [
      { title: 'Kad diri',
        intro: g('Pilih seorang budak, kemudian jawab setiap soalan untuknya. Ayat pada kad terbina sendiri. Tekan Dengar untuk mendengar kad itu.', 'Choose a child, then answer each question for them. The lines on the card build themselves. Tap Dengar to hear the card.'),
        widget: { type: 'bdr-kad' },
        prompts: [g('Pilih Ravi. Tekan Dengar. Apakah ayat yang pertama selepas ucapan selamat?', 'Choose Ravi. Tap Dengar. What is the first line after the greeting?'),
          g('Tekan ayat umur dan tukar umurnya. Perkataan manakah yang berubah?', 'Tap the age line and change the age. Which word changes?'),
          g('Baca kad itu dengan kuat kepada seseorang di rumah. Pandang dia semasa kamu bercakap.', 'Read the card aloud to someone at home. Look at them while you speak.')] },
      { title: 'Berbual dengan kawan baru',
        intro: g('Mei Ling ialah kawan baru Aina. Tekan jawapan Aina untuk setiap soalan. Tiada markah di sini.', 'Mei Ling is Aina’s new friend. Tap Aina’s reply to each line. Nothing here is marked.'),
        widget: { type: 'bdr-sembang' },
        prompts: [g('Tekan jawapan yang salah. Apakah yang baris di bawah beritahu kamu?', 'Tap a wrong reply. What does the line below tell you?'),
          g('Selepas perbualan, berlatih dengan seseorang di rumah. Kamu bertanya, dia menjawab.', 'After the chat, practise with someone at home. You ask, they answer.')] },
      { title: 'Soalan dan jawapan',
        intro: g('Pilih soalan atau jawapan yang betul. Tiada markah di sini.', 'Choose the right question or answer. Nothing here is marked.'),
        screens: [
          { type: 'choice', ask: g('Jawapannya ialah “Hobi saya berenang.” Apakah soalannya?', 'The answer is “Hobi saya berenang.” What was the question?'),
            options: ['Apakah hobi kamu?', 'Di manakah kamu tinggal?', 'Berapakah umur kamu?'], answer: 0,
            wrong: { 1: g('Di manakah bertanya tentang tempat. Berenang bukan tempat.', 'Di manakah asks about a place. Swimming is not a place.'),
              2: g('Berapakah bertanya tentang nombor. Jawapan ini tidak ada nombor.', 'Berapakah asks about a number. This answer has no number.') },
            why: g('“Apakah hobi kamu?” Jawapannya memberitahu hobi.', 'The answer tells a hobby.') },
          { type: 'fill', ask: g('Kamu mahu tahu umur kawan baru. Isi tempat kosong.', 'You want to know a new friend’s age. Fill in the gap.'),
            template: 'Berapakah {0} kamu?', bank: ['umur', 'nama', 'hobi'], answers: ['umur'],
            wrong: { nama: g('Untuk nama, kita bertanya dengan siapakah. Berapakah untuk nombor.', 'For a name, we ask with siapakah. Berapakah is for a number.'),
              hobi: g('Untuk hobi, kita bertanya dengan apakah. Berapakah untuk nombor.', 'For a hobby, we ask with apakah. Berapakah is for a number.') },
            why: g('“Berapakah umur kamu?” Umur ialah nombor.', 'An age is a number.') },
          { type: 'choice', ask: g('Kawan bertanya, “Siapakah nama kamu?” Jawapan manakah yang betul?', 'A friend asks, “What is your name?” Which answer is right?'),
            options: ['Nama saya Aina.', 'Nama kamu Aina.', 'Nama saya adalah Aina.'], answer: 0,
            wrong: { 1: g('Kamu ialah kawan yang bertanya. Jawab tentang diri kamu.', 'Kamu is the friend who asks. Answer about yourself.'),
              2: g('Kita tidak menggunakan adalah sebelum nama orang.', 'We do not use adalah before a person’s name.') },
            why: g('“Nama saya Aina.” Soalan ada kamu, jadi jawapan ada saya.', 'The question has kamu, so the answer has saya.') },
          { type: 'widget', ask: g('Bina soalan untuk mengetahui tempat tinggal kawan.', 'Build a question to find out where a friend lives.'),
            widget: { type: 'build', words: ['Di', 'manakah', 'kamu', 'tinggal', '?'], extra: ['saya'],
              hint: g('Mulakan dengan kata tanya untuk tempat.', 'Start with the question word for a place.'),
              wrong: { saya: g('Kamu bertanya tentang kawan kamu. Saya ialah diri kamu sendiri.', 'You are asking about your friend. Saya is you yourself.') } },
            why: g('“Di manakah kamu tinggal?” Di manakah untuk tempat.', 'Di manakah is for a place.') },
        ] },
    ],
  });
})();
