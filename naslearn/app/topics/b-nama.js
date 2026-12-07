/* NasLearn · Malay · Kata nama (Primary 2 tatabahasa)
   Naming words: a kata nama names a person, an animal, a thing or a place
   (orang, haiwan, benda, tempat): guru, kucing, buku, sekolah. A kata nama am
   is an ordinary, general name and is written with a small letter (budak,
   kedai, sungai); a kata nama khas is the name of one person, place or day
   and starts with a capital letter (Ali, Pasar Geylang, Sungai Kallang,
   Isnin, Singapura), every word of it when the name has two words. The first
   word of a sentence takes a capital letter even when it is a kata nama am.
   Naming words in a sentence (Ali membaca buku di perpustakaan). Real
   mistakes worked on: a small letter for a name (ali, singapura), a capital
   for an ordinary word in the middle of a sentence (Saya ada Kucing), a
   capital on hari (Hari Ahad), and a doing word taken for a naming word
   (makan).
   Left out: names of pets, months and festivals; kata nama abstrak;
   kata ganti nama as a kind of kata nama; tumbuhan as a fifth group.
   Sentences to tap avoid pronouns, ini and itu, counting words and words of
   direction (atas, dalam), which some grammars count as kinds of kata nama.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix nma):
     nma-cari   a street picture with things to tap. A lesson asks for every
                thing of one kind (find: 'haiwan'); free in Play, a tap shows
                the thing's kata nama am and, if it has one, its kata nama khas.
     nma-kotak  put naming words into four boxes: orang, haiwan, benda,
                tempat. Tap a word, then tap its box.
     nma-tekan  tap the naming words in a sentence (a Malay mark widget).
                A name of two words joined with _ is one button.
     nma-huruf  tap a word to change its first letter (capitals only; the
                noktah is already there).
   Topic scenes (nma-*): the street, three children with names, a teacher,
   a school, three shops, a river with its sign, a week calendar, a market. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const chips = (list) => box(`<div class="sx-chips">${list.map((x) => `<span>${x}</span>`).join('')}</div>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const k = (t) => `<span class="nma-k">${t}</span>`;
  const NUM = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam'];
  /** Each kind of naming word: Malay, English with "a", English plural. */
  const JEN = { orang: ['orang', 'a person', 'people'], haiwan: ['haiwan', 'an animal', 'animals'], benda: ['benda', 'a thing', 'things'], tempat: ['tempat', 'a place', 'places'] };

  S.css('b-nama', `
.nma{display:grid;gap:12px;width:100%}
.nma-stage{position:relative;width:100%;max-width:460px;margin:0 auto}
.nma-stage .pic-svg{max-width:none;width:100%}
.nma-hit{appearance:none;position:absolute;margin:0;padding:0;border:2px dashed color-mix(in srgb,var(--subj) 32%,transparent);border-radius:12px;background:transparent;cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s}
.nma-hit:hover:not(:disabled){background:color-mix(in srgb,var(--subj) 8%,transparent)}
.nma-hit[aria-pressed=true]{border:2.5px solid var(--subj);background:color-mix(in srgb,var(--subj) 13%,transparent)}
.nma-hit.right{border:2.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 13%,transparent)}
.nma-hit.wrong{border:2.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 11%,transparent)}
.nma-hit:disabled{cursor:default}
.nma-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.nma-k{color:var(--subj);font-weight:700}
.nma-sent{display:flex;flex-wrap:wrap;gap:8px 4px;align-items:center;font-size:24px;line-height:1.2}
.nma-wp{display:inline-flex;align-items:center;white-space:nowrap}
.nma-w{appearance:none;font:inherit;color:var(--ink);background:transparent;border:1.5px solid transparent;border-bottom:3px solid var(--line2);border-radius:8px;min-height:50px;min-width:46px;padding:0 8px;cursor:pointer;touch-action:manipulation}
.nma-w:hover:not(:disabled){background:var(--bg2)}
.nma-w[aria-pressed=true]{background:var(--soft);border-color:var(--subj)}
.nma-w.right{background:color-mix(in srgb,var(--ok) 15%,transparent);border-color:var(--ok)}
.nma-w.wrong{background:color-mix(in srgb,var(--shu) 11%,transparent);border-color:var(--shu)}
.nma-w:disabled{cursor:default}
.nma-p{font-size:26px;font-weight:700;padding:0 2px}
.nma-pool:empty{display:none}
.nma-pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;min-height:62px;padding:7px;border-radius:12px;background:var(--bg2)}
.nma-chip{appearance:none;font:400 20px/1.1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:48px;min-width:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.nma-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.nma-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.nma-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.nma-chip:disabled{cursor:default}
.nma-bins{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.nma-bin{display:grid;align-content:start;gap:6px;min-height:118px;padding:6px;border:2px dashed var(--line2);border-radius:12px;background:var(--paper);cursor:pointer}
.nma-bin.on{border-color:color-mix(in srgb,var(--subj) 60%,var(--line2))}
.nma-binbtn{appearance:none;display:flex;align-items:center;gap:8px;width:100%;min-height:46px;padding:0 8px;border:0;border-radius:8px;background:var(--soft);font:700 18px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.nma-binbtn:disabled{cursor:default}
.nma-in{display:flex;flex-wrap:wrap;gap:6px}
.nma-in .nma-chip{font-size:18px;padding:0 12px}
.nma-ico{width:26px;height:26px;flex:none}
.nma-ico .a{fill:var(--paper);stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
.nma-ico .b{fill:var(--subj)}
.pic-svg .nma-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .nma-am{font:400 14px var(--text);fill:var(--ink3);text-anchor:middle}
.pic-svg .nma-sign{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .nma-mid{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .nma-big{font:700 17px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .nma-day{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .nma-dayon{font:700 14px var(--text);fill:var(--paper);text-anchor:middle}
.pic-svg .nma-num{font:400 19px var(--mono);fill:var(--ink2);text-anchor:middle}
.pic-svg .nma-bar{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .nma-thick{fill:none;stroke:var(--ink2);stroke-width:3.4;stroke-linecap:round}
.pic-svg .nma-win{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .nma-ring{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-dasharray:6 4}
`);

  /* ---------- drawing helpers (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="nma-name" x="${x}" y="167">${t}</text>`;
  const bird = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="dye" d="M-8 -3l-8 -22 18 14z"/><path class="dye" d="M-20 0l-12 -7 2 13z"/><ellipse class="dye" cx="0" cy="0" rx="20" ry="9"/><circle class="dye" cx="18" cy="-6" r="8"/><path class="kin" d="M25 -8l9 3-9 3z"/><circle class="dot" cx="20" cy="-8" r="1.6"/><path class="dye" d="M0 -2l6 -26 12 19z"/></g>`;
  const cat = (x) => `<path class="fill" d="M${x - 14} ${FLOOR}c-3-20 3-32 14-32s17 12 14 32z"/><path class="fill" d="M${x - 9} 104l-2-12 9 6zM${x + 9} 104l2-12-9 6z"/><circle class="fill" cx="${x}" cy="110" r="11"/>`
    + `<circle class="dot" cx="${x - 4}" cy="110" r="1.6"/><circle class="dot" cx="${x + 4}" cy="110" r="1.6"/><path class="ink" d="M${x - 2} 115q2 2 4 0M${x + 14} 146c11 0 13-9 8-16"/>`;
  const fruit = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="4.5"/><circle class="shu" cx="${x + 9}" cy="${y + 1}" r="4.5"/><circle class="kin" cx="${x + 18}" cy="${y}" r="4.5"/>`;
  /** A one storey shop with its name on a sign. */
  const shop = (cx, w, name) => {
    const L = cx - w / 2;
    return `<rect class="fill" x="${L}" y="40" width="${w}" height="${FLOOR - 40}"/>`
      + `<rect class="paper" x="${L + 3}" y="46" width="${w - 6}" height="20" rx="3"/><text class="nma-sign" x="${cx}" y="60.5">${name}</text>`
      + `<path class="dye" d="M${L - 4} 72H${L + w + 4}L${L + w - 2} 86H${L + 2}Z"/>`
      + `<rect class="paper" x="${L + 8}" y="96" width="32" height="24"/>${fruit(L + 15, 111)}`
      + `<rect class="paper" x="${cx + 6}" y="100" width="25" height="${FLOOR - 100}"/>`;
  };
  /** A two storey shophouse with its name on a sign. */
  const shophouse = (cx, name) => {
    const L = cx - 50;
    return `<rect class="fill" x="${L}" y="22" width="100" height="${FLOOR - 22}"/>`
      + `<rect class="nma-win" x="${L + 14}" y="30" width="22" height="20"/><rect class="nma-win" x="${L + 64}" y="30" width="22" height="20"/>`
      + `<rect class="paper" x="${L + 5}" y="57" width="90" height="20" rx="3"/><text class="nma-sign" x="${cx}" y="71.5">${name}</text>`
      + `<path class="dye" d="M${L - 2} 84H${L + 102}L${L + 96} 96H${L + 4}Z"/>`
      + `<rect class="paper" x="${L + 8}" y="104" width="36" height="24"/>${fruit(L + 17, 119)}`
      + `<rect class="paper" x="${L + 60}" y="104" width="28" height="${FLOOR - 104}"/>`;
  };
  const fish = (x, y) => `<path class="paper" d="M${x - 14} ${y}q13-9 26 0q-13 9-26 0z"/><path class="paper" d="M${x + 12} ${y}l8-6v12z"/><circle class="dot" cx="${x - 8}" cy="${y - 1}" r="1.3"/>`;

  /* ---------- scenes ---------- */
  const JALAN = GR + shop(55, 90, 'Kedai Murni') + bird(160, 34, 0.8)
    + P(139, FLOOR, 0.92, { hair: 'long' }) + nm(139, 'Siti') + P(195, FLOOR, 0.92, {}) + nm(195, 'Ali')
    + cat(249)
    + '<circle class="ink" cx="290" cy="137" r="12"/><circle class="ink" cx="322" cy="137" r="12"/><path class="nma-bar" d="M290 137L306 137L300 114ZM300 114H316L306 137M316 114L322 137M295 110H306M316 114L314 106H322"/>';
  const KIDS = [[80, 'Ali', {}], [170, 'Siti', { hair: 'long' }], [260, 'Amin', {}]];
  const budak = (am) => GR + KIDS.map(([x, n, o]) => P(x, FLOOR, 1, o) + nm(x, n) + (am ? `<text class="nma-am" x="${x}" y="56">budak</text>` : '')).join('');
  const GURU = GR + '<rect class="paper" x="150" y="26" width="172" height="92" rx="3"/><path class="ink" d="M168 50h62M168 70h104M168 90h80" opacity=".7"/>'
    + P(96, FLOOR, 1.15, { hair: 'long', armUp2: true }) + '<path class="nma-thick" d="M124 76L172 54"/>';
  const SEKOLAH = GR + '<path class="ink" d="M118 150V34"/><path class="shu" d="M118 34h26v16h-26z"/>'
    + '<rect class="fill" x="156" y="56" width="170" height="94"/><path class="dye" d="M146 58H336L322 40H160Z"/>'
    + '<rect class="paper" x="181" y="64" width="120" height="22" rx="3"/><text class="nma-sign" x="241" y="79.5">Sekolah Melati</text>'
    + [168, 196, 268, 296].map((x) => `<rect class="nma-win" x="${x}" y="96" width="18" height="18"/>`).join('')
    + '<rect class="paper" x="228" y="104" width="26" height="46"/>'
    + P(66, FLOOR, 1, { hair: 'long' }) + '<path class="ink" d="M85 126q6-9 12 0"/><rect class="dye" x="81" y="126" width="20" height="20" rx="4"/>' + nm(66, 'Siti');
  const KEDAI3 = GR + shophouse(62, 'Kedai Murni') + shophouse(170, 'Kedai Jaya') + shophouse(278, 'Kedai Ani');
  const SUNGAI = '<circle class="kin" cx="304" cy="28" r="14"/><line class="ground" x1="10" y1="94" x2="330" y2="94"/><rect class="soft" x="10" y="96" width="320" height="46"/>'
    + '<path class="ink" d="M20 110q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".55"/><path class="ink" d="M35 128q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".55"/>'
    + '<line class="ground" x1="10" y1="144" x2="330" y2="144"/>'
    + '<path class="nma-thick" d="M186 98Q258 60 330 98"/><path class="ink" d="M186 84Q258 46 330 84M222 70V84M258 65V79M294 70V84"/>'
    + '<path class="dye" d="M140 122h52l-9 12h-34z"/><path class="paper" d="M166 120v-20l14 18z"/>'
    + '<path class="nma-thick" d="M73 150V92"/><rect class="paper" x="8" y="64" width="130" height="28" rx="4"/><text class="nma-mid" x="73" y="83">Sungai Kallang</text>';
  const DAYS = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'];
  const KALENDAR = '<rect class="soft" x="4" y="20" width="332" height="150" rx="10"/>'
    + DAYS.map((d, i) => {
      const r = i < 4 ? 0 : 1, x = r ? 50 + (i - 4) * 80 : 10 + i * 80, y = r ? 110 : 46, on = i === 0;
      return `<rect class="paper" x="${x}" y="${y}" width="74" height="56" rx="7"/><rect class="${on ? 'dye' : 'fill'}" x="${x}" y="${y}" width="74" height="22" rx="7"/>`
        + `<text class="${on ? 'nma-dayon' : 'nma-day'}" x="${x + 37}" y="${y + 16}">${d}</text><text class="nma-num" x="${x + 37}" y="${y + 47}">${i + 1}</text>`;
    }).join('')
    + '<rect class="nma-ring" x="5" y="41" width="84" height="66" rx="10"/><text class="nma-sign" x="47" y="34">Hari ini</text>';
  const PASAR = '<rect class="paper" x="50" y="8" width="240" height="30" rx="4"/><text class="nma-big" x="170" y="29.5">Pasar Geylang</text>'
    + '<path class="dye" d="M152 50H334L322 64H164Z"/><path class="ink" d="M166 64V150M320 64V150"/>'
    + P(290, FLOOR, 0.95, {}) + `<rect class="fill" x="158" y="112" width="170" height="${FLOOR - 112}" rx="2"/>` + fish(188, 106) + fish(224, 106) + fish(258, 106)
    + GR + P(90, FLOOR, 1.08, { hair: 'long' }) + '<path class="ink" d="M108 122q9-11 18 0"/><path class="kin" d="M104 122h26l-4 16h-18z"/>' + nm(90, 'Emak');

  S.scene('nma-jalan', JALAN);
  S.scene('nma-budak', budak(false));
  S.scene('nma-budak-am', budak(true));
  S.scene('nma-guru', GURU);
  S.scene('nma-sekolah', SEKOLAH);
  S.scene('nma-kedai3', KEDAI3);
  S.scene('nma-sungai', SUNGAI);
  S.scene('nma-kalendar', KALENDAR);
  S.scene('nma-pasar', PASAR);

  /* ---------- nma-cari: tap things in a picture ----------
     cfg: scene ('jalan'), find ('orang' | 'haiwan' | 'benda' | 'tempat': tap every thing of that kind),
          free (Play, or no find: a tap shows the thing's kata nama am and kata nama khas), alt.
     Each thing is a button laid over the picture. The line under the picture says what each tap did. */
  const SPOTS = {
    jalan: [
      { id: 'kedai', am: 'kedai', khas: 'Kedai Murni', jenis: 'tempat', en: 'shop', box: [6, 26, 100, 126] },
      { id: 'burung', am: 'burung', jenis: 'haiwan', en: 'bird', box: [132, 8, 56, 52] },
      { id: 'siti', am: 'budak', khas: 'Siti', jenis: 'orang', en: 'child', box: [112, 64, 54, 108] },
      { id: 'ali', am: 'budak', khas: 'Ali', jenis: 'orang', en: 'child', box: [168, 64, 54, 108] },
      { id: 'kucing', am: 'kucing', jenis: 'haiwan', en: 'cat', box: [224, 98, 50, 66] },
      { id: 'basikal', am: 'basikal', jenis: 'benda', en: 'bicycle', box: [276, 98, 60, 66] },
    ],
  };
  const PLACE = { jalan: [JALAN, 'Sebatang jalan. Ada sebuah kedai, seekor burung, Siti, Ali, seekor kucing dan sebuah basikal.'] };
  S.widget('nma-cari', (host, cfg, ctx) => {
    const key = SPOTS[cfg.scene] ? cfg.scene : 'jalan';
    const spots = SPOTS[key];
    const find = cfg.find && JEN[cfg.find] ? cfg.find : null;
    const free = !!(cfg.free || ctx.free || !find);
    const F = find ? JEN[find] : null;
    const want = new Set(spots.filter((s) => s.jenis === find).map((s) => s.id));
    const sel = new Set();
    let locked = false, said = null, marks = {};
    const nameOf = (s) => s.khas || s.am;
    const enOf = (s) => s.khas || `the ${s.en}`;
    const w = el('div', 'nma');
    w.innerHTML = `<div class="nma-stage"><svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || PLACE[key][1])}">${PLACE[key][0]}</svg></div><div class="nma-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const stage = w.querySelector('.nma-stage'), lineEl = w.querySelector('.nma-line');
    const btns = spots.map((s) => {
      const b = el('button', 'nma-hit');
      b.type = 'button'; b.dataset.id = s.id; b.setAttribute('aria-label', nameOf(s)); b.setAttribute('aria-pressed', 'false');
      const [x, y, bw, bh] = s.box;
      b.style.cssText = `left:${(x / 3.4).toFixed(2)}%;top:${(y / 1.72).toFixed(2)}%;width:${(bw / 3.4).toFixed(2)}%;height:${(bh / 1.72).toFixed(2)}%`;
      stage.appendChild(b); return b;
    });
    const freeSay = (s) => (s.khas
      ? [`Ini ${k(s.am)} bernama ${k(s.khas)}. ${cap(s.am)} ialah kata nama am untuk ${s.jenis}. ${s.khas} ialah kata nama khas.`, `This is a ${s.en} called ${s.khas}. ${cap(s.am)} is the general name; ${s.khas} is the special name.`]
      : [`Ini ${k(s.am)}. ${cap(s.am)} ialah kata nama am untuk ${s.jenis}.`, `This is a ${s.en}. ${cap(s.am)} is a general naming word for ${JEN[s.jenis][1]}.`]);
    function paint() {
      btns.forEach((b) => {
        const id = b.dataset.id;
        b.setAttribute('aria-pressed', String(free ? !!(said && said.id === id) : sel.has(id)));
        b.classList.toggle('right', marks[id] === 'right');
        b.classList.toggle('wrong', marks[id] === 'wrong');
        b.disabled = locked;
      });
      const [ms, en] = said ? said.t : free ? ['Tekan apa sahaja dalam gambar.', 'Tap anything in the picture.'] : ['Tekan gambar untuk memilih. Tekan sekali lagi untuk membuang.', 'Tap the picture to choose. Tap again to take it out.'];
      lineEl.innerHTML = g(ms, en);
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.nma-hit'); if (!b || locked) return;
      const s = spots.find((x) => x.id === b.dataset.id);
      marks = {};
      if (free) said = { id: s.id, t: freeSay(s) };
      else if (sel.has(s.id)) { sel.delete(s.id); said = { t: [`Kamu membuang ${k(nameOf(s))}.`, `You took ${enOf(s)} out.`] }; }
      else { sel.add(s.id); said = { t: [`Kamu memilih ${k(nameOf(s))}.`, `You chose ${enOf(s)}.`] }; }
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(plain(said.t[0]));
    });
    paint();
    return {
      speak: () => plain(lineEl.innerHTML),
      ready: () => free || sel.size > 0,
      check() {
        if (free) return { ok: true };
        marks = {};
        const extra = spots.filter((s) => sel.has(s.id) && !want.has(s.id));
        const miss = [...want].filter((id) => !sel.has(id));
        if (!extra.length && !miss.length) {
          want.forEach((id) => { marks[id] = 'right'; });
          said = { t: [`Kamu menjumpai semua ${F[0]} dalam gambar.`, `You found all the ${F[2]} in the picture.`] };
          paint(); return { ok: true };
        }
        extra.forEach((s) => { marks[s.id] = 'wrong'; });
        paint();
        if (extra.length) { const s = extra[0]; return { ok: false, msg: g(`${cap(nameOf(s))} ialah ${s.jenis}, bukan ${F[0]}.`, `${cap(enOf(s))} is ${JEN[s.jenis][1]}, not ${F[1]}.`) }; }
        const n = miss.length;
        return { ok: false, msg: g(`Ada ${NUM[n]} lagi ${F[0]} dalam gambar. Cari lagi.`, `There ${n === 1 ? 'is' : 'are'} ${n} more ${n === 1 ? F[1].replace(/^an? /, '') : F[2]} to find.`) };
      },
      retry() { spots.forEach((s) => { if (marks[s.id] === 'wrong') sel.delete(s.id); }); marks = {}; said = null; paint(); },
      reveal() {
        if (free) return;
        sel.clear(); want.forEach((id) => { sel.add(id); marks[id] = 'right'; });
        said = { t: [`Inilah semua ${F[0]} dalam gambar.`, `Here are all the ${F[2]} in the picture.`] }; paint();
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- nma-kotak: four boxes for naming words ----------
     cfg: items [['kucing', 'haiwan', ['clue in Malay', 'clue in English']], ...] (the clue is optional),
          bins (default orang, haiwan, benda, tempat).
     The next word waits, chosen; tap its box. Tap any word to choose it instead; tap a word in a box
     to take it out. The line under the boxes says what each tap did. */
  const ICON = {
    orang: '<circle class="a" cx="0" cy="-5" r="5"/><path class="a" d="M-8 11c0-8 4-11 8-11s8 3 8 11z"/>',
    haiwan: '<path class="a" d="M-8 -3l-1-8 6 4h6l6-4-1 8c2 2 3 4 3 7 0 6-5 9-10 9s-10-3-10-9c0-3 1-5 3-7z"/><circle class="b" cx="-3.5" cy="3" r="1.4"/><circle class="b" cx="3.5" cy="3" r="1.4"/>',
    benda: '<path class="a" d="M0 -6c-3-2-7-3-10-2v15c3-1 7 0 10 2c3-2 7-3 10-2v-15c-3-1-7 0-10 2zM0 -6v15"/>',
    tempat: '<path class="a" d="M-10 0L0 -9L10 0V10H-10Z"/><rect class="b" x="-2.5" y="3" width="5" height="7"/>',
  };
  S.widget('nma-kotak', (host, cfg, ctx) => {
    const items = cfg.items || [];
    const BIN = (cfg.bins || ['orang', 'haiwan', 'benda', 'tempat']).filter((b) => JEN[b]);
    const where = items.map(() => null);
    const order = S.shuffled(items.map((x) => x[0]), items.map((x) => x[0]).join('|')).map(([, i]) => i);
    let cur = order[0], locked = false, said = null, marks = null;
    const w = el('div', 'nma');
    w.innerHTML = `<div class="nma-pool" role="group" aria-label="Perkataan"></div>
      <div class="nma-bins">${BIN.map((b) => `<div class="nma-bin" data-b="${b}"><button type="button" class="nma-binbtn" data-b="${b}" aria-label="Kotak ${b}"><svg class="nma-ico" viewBox="-14 -14 28 28" aria-hidden="true">${ICON[b]}</svg><span>${cap(b)}</span></button><div class="nma-in"></div></div>`).join('')}</div>
      <div class="nma-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const pool = w.querySelector('.nma-pool'), lineEl = w.querySelector('.nma-line');
    const bins = [...w.querySelectorAll('.nma-bin')];
    const nextCur = () => { const n = order.find((i) => where[i] == null); cur = n == null ? null : n; };
    const chip = (i, inBin) => `<button type="button" class="nma-chip ${marks && marks[i] ? marks[i] : ''}" data-i="${i}" aria-pressed="${!inBin && i === cur}"${inBin ? ` aria-label="${esc(items[i][0])}, dalam kotak ${where[i]}"` : ''}${locked ? ' disabled' : ''}>${esc(items[i][0])}</button>`;
    function paint(focus) {
      pool.innerHTML = order.filter((i) => where[i] == null).map((i) => chip(i, false)).join('');
      bins.forEach((bin) => {
        bin.querySelector('.nma-in').innerHTML = order.filter((i) => where[i] === bin.dataset.b).map((i) => chip(i, true)).join('');
        bin.classList.toggle('on', cur != null && !locked);
        bin.querySelector('.nma-binbtn').disabled = locked;
      });
      let ms, en;
      if (said) [ms, en] = said;
      else if (cur != null) [ms, en] = [`Tekan kotak untuk ${k(esc(items[cur][0]))}.`, `Tap the box for ${esc(items[cur][0])}.`];
      else [ms, en] = ['Semua perkataan sudah masuk ke dalam kotak.', 'Every word is in a box.'];
      lineEl.innerHTML = g(ms, en);
      if (focus) { const f = w.querySelector(focus); if (f) f.focus(); }
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const kb = ev.detail === 0;
      const c = ev.target.closest('.nma-chip');
      if (c) {
        const i = +c.dataset.i, word = esc(items[i][0]);
        if (where[i] != null) { const from = where[i]; where[i] = null; said = [`Kamu mengeluarkan ${k(word)} dari kotak ${from}.`, `You took ${word} out of the ${JEN[from][2]} box.`]; }
        else said = [`Kamu memilih ${k(word)}. Sekarang tekan kotaknya.`, `You chose ${word}. Now tap its box.`];
        cur = i; marks = null; S.sfx('tap'); paint(kb ? `.nma-pool [data-i="${i}"]` : null); ctx.changed(); return;
      }
      const bin = ev.target.closest('[data-b]');
      if (!bin) return;
      const b = bin.dataset.b;
      if (cur == null) { said = ['Pilih satu perkataan dahulu.', 'Choose a word first.']; paint(); return; }
      const i = cur, word = esc(items[i][0]);
      where[i] = b; marks = null; nextCur();
      said = [`Kamu memasukkan ${k(word)} ke dalam kotak ${b}.`, `You put ${word} in the ${JEN[b][2]} box.`];
      if (cur != null) { said[0] += ` Sekarang ${k(esc(items[cur][0]))}.`; said[1] += ` Now ${esc(items[cur][0])}.`; }
      S.sfx('tap'); paint(kb ? `.nma-binbtn[data-b="${b}"]` : null); ctx.changed();
    });
    paint();
    return {
      speak: () => `${order.filter((i) => where[i] == null).map((i) => items[i][0]).join(', ')}. ${BIN.join(', ')}.`,
      ready: () => where.every((v) => v != null),
      check() {
        marks = {}; let first = null;
        order.forEach((i) => { const ok = where[i] === items[i][1]; marks[i] = ok ? 'right' : 'wrong'; if (!ok && first == null) first = i; });
        if (first == null) { said = ['Semua perkataan di dalam kotak yang betul.', 'Every word is in the right box.']; paint(); return { ok: true }; }
        said = ['Lihat perkataan yang bertanda merah.', 'Look at the words marked in red.'];
        paint();
        const it = items[first], cl = it[2] || ['', ''], b = where[first];
        return { ok: false, msg: g(`${cap(esc(it[0]))} bukan ${b}. ${cl[0]}`.trim(), `${cap(esc(it[0]))} is not ${JEN[b][1]}. ${cl[1]}`.trim()) };
      },
      retry() { order.forEach((i) => { if (marks && marks[i] === 'wrong') where[i] = null; }); marks = null; said = null; nextCur(); paint(); },
      reveal() { items.forEach((it, i) => { where[i] = it[1]; }); marks = {}; items.forEach((_, i) => { marks[i] = 'right'; }); cur = null; said = ['Inilah kotak untuk setiap perkataan.', 'Here is the box for each word.']; paint(); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- nma-tekan: tap the naming words in a sentence ----------
     cfg: text (a name of two words is joined with _: Pantai_Changi), answers (indices of words, from 0),
          what ('kata nama'), whatEn ('naming word'), notes { word: 'why it is not one' }.
     Tap a word to choose it; tap it again to take it out. The line under the sentence says what happened. */
  const toks = (text) => text.split(/\s+/).map((t) => { const m = t.match(/^(.*?)([.,?!]*)$/); return { w: m[1].replace(/_/g, ' '), p: m[2] }; });
  S.widget('nma-tekan', (host, cfg, ctx) => {
    const T = toks(cfg.text);
    const want = new Set(cfg.answers), sel = new Set();
    const what = cfg.what || 'kata nama', whatEn = cfg.whatEn || 'naming word';
    let locked = false, said = null, marks = null;
    const w = el('div', 'nma');
    w.innerHTML = '<div class="nma-sent"></div><div class="nma-line" aria-live="polite"></div>';
    host.appendChild(w);
    const sent = w.querySelector('.nma-sent'), lineEl = w.querySelector('.nma-line');
    const note = (i) => { const n = cfg.notes || {}; const t = T[i].w; return n[t] || n[t.toLowerCase()]; };
    function paint(focus) {
      sent.innerHTML = T.map((t, i) => `<span class="nma-wp"><button type="button" class="nma-w ${marks && marks[i] ? marks[i] : ''}" data-i="${i}" aria-pressed="${sel.has(i)}"${locked ? ' disabled' : ''}>${esc(t.w)}</button>${t.p ? `<span class="nma-p">${esc(t.p)}</span>` : ''}</span>`).join('');
      const [ms, en] = said || ['Tekan perkataan untuk memilih. Tekan sekali lagi untuk membuang.', 'Tap a word to choose it. Tap it again to take it out.'];
      lineEl.innerHTML = g(ms, en);
      if (focus != null) { const f = sent.querySelector(`[data-i="${focus}"]`); if (f) f.focus(); }
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.nma-w'); if (!b || locked) return;
      const i = +b.dataset.i, word = esc(T[i].w);
      if (sel.has(i)) { sel.delete(i); said = [`Kamu membuang ${k(word)}.`, `You took ${word} out.`]; }
      else { sel.add(i); said = [`Kamu memilih ${k(word)}.`, `You chose ${word}.`]; if (S.pref('readAloud', false)) S.speak(T[i].w); }
      marks = null; S.sfx('tap'); paint(ev.detail === 0 ? i : null); ctx.changed();
    });
    paint();
    return {
      speak: () => T.map((t) => t.w + t.p).join(' '),
      ready: () => sel.size > 0,
      check() {
        const extra = [...sel].filter((i) => !want.has(i)).sort((a, b) => a - b), miss = [...want].filter((i) => !sel.has(i));
        marks = {};
        if (!extra.length && !miss.length) { want.forEach((i) => { marks[i] = 'right'; }); said = [`Kamu menjumpai semua ${what}.`, `You found every ${whatEn}.`]; paint(); return { ok: true }; }
        extra.forEach((i) => { marks[i] = 'wrong'; });
        said = null; paint();
        if (extra.length) { const t = esc(T[extra[0]].w); return { ok: false, msg: note(extra[0]) || g(`“${t}” bukan ${what}.`, `“${t}” is not a ${whatEn}.`) }; }
        const n = miss.length;
        return { ok: false, msg: g(`Ada ${NUM[n]} lagi ${what}. Cari lagi.`, `There ${n === 1 ? 'is' : 'are'} ${n} more to find.`) };
      },
      retry() { if (marks) Object.keys(marks).forEach((i) => { if (marks[i] === 'wrong') sel.delete(+i); }); marks = null; said = null; paint(); },
      reveal() { sel.clear(); marks = {}; want.forEach((i) => { sel.add(i); marks[i] = 'right'; }); said = [`Inilah semua ${what} dalam ayat ini.`, `Here is every ${whatEn} in this sentence.`]; paint(); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- nma-huruf: capital or small letter ----------
     cfg: text (as a child wrote it, with its noktah), caps (indices of words that must start with a capital),
          am (indices of kata nama am, for a reason that names them), why { index: 'reason' }, used from the
          second Check on. Tap a word to change its first letter. The first Check asks a question about the
          word that is wrong; the next one gives the rule. */
  S.widget('nma-huruf', (host, cfg, ctx) => {
    const T = toks(cfg.text);
    const isCap = T.map((t) => /^[A-Z]/.test(t.w));
    const want = T.map((_, i) => (cfg.caps || []).includes(i));
    const am = cfg.am || [];
    let touched = false, locked = false, said = null, marks = null, checks = 0;
    const show = (i) => (isCap[i] ? T[i].w[0].toUpperCase() : T[i].w[0].toLowerCase()) + T[i].w.slice(1);
    const full = () => T.map((t, i) => show(i) + t.p).join(' ');
    const w = el('div', 'nma');
    w.innerHTML = '<div class="nma-sent"></div><div class="nma-line" aria-live="polite"></div>';
    host.appendChild(w);
    const sent = w.querySelector('.nma-sent'), lineEl = w.querySelector('.nma-line');
    function paint(focus) {
      sent.innerHTML = T.map((t, i) => `<span class="nma-wp"><button type="button" class="nma-w ${marks && marks[i] ? marks[i] : ''}" data-i="${i}" aria-label="${esc(show(i))}, ${isCap[i] ? 'huruf besar' : 'huruf kecil'}"${locked ? ' disabled' : ''}>${esc(show(i))}</button>${t.p ? `<span class="nma-p">${esc(t.p)}</span>` : ''}</span>`).join('');
      const [ms, en] = said || ['Tekan perkataan untuk menukar huruf pertamanya.', 'Tap a word to change its first letter.'];
      lineEl.innerHTML = g(ms, en);
      if (focus != null) { const f = sent.querySelector(`[data-i="${focus}"]`); if (f) f.focus(); }
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.nma-w'); if (!b || locked) return;
      const i = +b.dataset.i, before = show(i);
      isCap[i] = !isCap[i]; touched = true; marks = null;
      said = [`Kamu menukar ${k(esc(before))} kepada ${k(esc(show(i)))}.`, isCap[i] ? 'You gave it a capital letter.' : 'You gave it a small letter.'];
      S.sfx('tap'); paint(ev.detail === 0 ? i : null); ctx.changed();
    });
    paint();
    return {
      speak: () => T.map((t) => t.w + t.p).join(' '),
      ready: () => touched,
      check() {
        checks++;
        const m = T.map((_, i) => (isCap[i] === want[i] ? '' : 'wrong'));
        const bad = m.indexOf('wrong');
        if (bad === -1) { marks = T.map((_, i) => (want[i] ? 'right' : '')); said = [`Betul: ${esc(full())}`, 'Every first letter is right.']; paint(); return { ok: true }; }
        marks = m; said = null; paint();
        const W = esc(show(bad)), why = cfg.why && cfg.why[bad], late = checks > 1;
        let msg;
        if (want[bad] && bad === 0) msg = g('Ayat bermula dengan huruf besar. Lihat perkataan pertama.', 'A sentence starts with a capital letter. Look at the first word.');
        else if (want[bad]) msg = late ? why || g(`“${W}” ialah kata nama khas. Kata nama khas bermula dengan huruf besar.`, `“${W}” is a special naming word. Special names start with a capital letter.`)
          : g(`Lihat “${W}” sekali lagi. Adakah ia nama satu orang, satu tempat atau satu hari sahaja?`, `Look at “${W}” again. Is it the name of just one person, place or day?`);
        else if (am.includes(bad)) msg = late ? why || g(`“${W}” ialah kata nama am. Di tengah ayat, kata nama am bermula dengan huruf kecil.`, `“${W}” is a general naming word. In the middle of a sentence it starts with a small letter.`)
          : g(`Lihat “${W}” sekali lagi. Adakah ia nama biasa?`, `Look at “${W}” again. Is it an ordinary name?`);
        else msg = why || g(`“${W}” tidak memerlukan huruf besar di sini.`, `“${W}” does not need a capital letter here.`);
        return { ok: false, msg };
      },
      retry() { marks = null; said = null; paint(); },
      reveal() { touched = true; want.forEach((v, i) => { isCap[i] = v; }); marks = T.map((_, i) => (want[i] ? 'right' : '')); said = ['Inilah ayat yang ditulis dengan betul.', 'Here is the sentence written correctly.']; paint(); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- pictures and figures used below ---------- */
  const GRID4 = grid([['Orang', 'Ali, guru'], ['Haiwan', 'kucing, burung'], ['Benda', 'basikal, buku'], ['Tempat', 'kedai, sekolah']]);
  const BUDAK = pic('nma-budak', 'Tiga orang budak. Nama mereka Ali, Siti dan Amin.');
  const BUDAK_AM = pic('nma-budak-am', 'Tiga orang budak. Di atas setiap budak ada perkataan budak. Di bawah ada nama mereka: Ali, Siti dan Amin.');
  const PASAR_P = pic('nma-pasar', 'Emak membeli ikan di sebuah pasar. Papan tanda pasar itu tertulis Pasar Geylang.');
  const kotak = (ask, items, why, hint) => ({ type: 'widget', ask, widget: { type: 'nma-kotak', items }, why, hint });
  const huruf = (text, caps, am, why, hint, whyMap) => ({ type: 'widget', ask: g('Betulkan huruf yang salah.', 'Fix the wrong letters.'), widget: { type: 'nma-huruf', text, caps, am, why: whyMap }, hint, why });
  const NOT = {
    di: g('Di bukan kata nama. Ia datang sebelum nama tempat.', 'Di is not a naming word. It comes before a place.'),
    ke: g('Ke bukan kata nama. Ia menunjukkan arah.', 'Ke is not a naming word. It shows which way.'),
    pada: g('Pada bukan kata nama. Ia datang sebelum masa.', 'Pada is not a naming word. It comes before a time.'),
  };
  const PASAR_WHY = g('Pasar Geylang ialah nama satu tempat. Setiap perkataan dalam nama itu bermula dengan huruf besar.', 'Pasar Geylang is the name of one place. Every word in the name starts with a capital letter.');

  window.Studio.topic({
    id: 'b-nama', subject: 'malay', title: 'Kata nama',
    unit: 'Tatabahasa',
    blurb: g('Kenali kata nama untuk orang, haiwan, benda dan tempat. Bezakan kata nama am dengan kata nama khas, dan tulis setiap satu dengan huruf yang betul.',
      'Meet naming words for people, animals, things and places. Tell general names from special names, and write each with the right letter.'),
    badge: { name: 'Pakar kata nama', glyph: 'words' },
    lessons: [
      {
        id: 'jenis', title: 'Orang, haiwan, benda dan tempat', mins: 5,
        goal: g('Kenali kata nama untuk orang, haiwan, benda dan tempat.', 'Spot naming words for people, animals, things and places.'),
        screens: [
          { type: 'widget', text: g('Ini sebatang jalan. Ada banyak yang boleh dilihat.', 'This is a street. There is a lot to see.'),
            ask: g('Tekan semua haiwan dalam gambar.', 'Tap all the animals in the picture.'),
            widget: { type: 'nma-cari', scene: 'jalan', find: 'haiwan' },
            hint: g('Haiwan boleh bergerak dan perlu makan. Lihat di langit dan di atas tanah.', 'Animals move and need food. Look in the sky and on the ground.'),
            why: g('Burung dan kucing ialah haiwan.', 'The bird and the cat are animals.') },
          { type: 'say', title: 'Kata nama', fig: GRID4,
            text: [g(`Semua yang kita lihat ada nama: kucing, kedai, Ali. Nama itu ialah ${term('kata nama')}.`, 'Everything we see has a name. These names are naming words, kata nama.'),
              g('Kata nama menamakan orang, haiwan, benda atau tempat.', 'A kata nama names a person, an animal, a thing or a place.')] },
          { type: 'choice', fig: pic('nma-guru', 'Seorang guru berdiri di hadapan papan putih dan menunjuk ke papan.'),
            ask: g('Guru ialah kata nama untuk …', 'Guru is a naming word for …'),
            options: ['orang', 'haiwan', 'tempat'], answer: 0, cols: true,
            wrong: { 1: g('Haiwan ialah kucing, ikan dan burung. Lihat gambar: siapakah yang mengajar?', 'Animals are cats, fish and birds. Look at the picture: who is teaching?'),
              2: g('Guru bekerja di sekolah, dan sekolah ialah tempat. Tetapi guru itu sendiri siapa?', 'A teacher works at a school, and a school is a place. But who is the teacher?') },
            hint: g('Lihat gambar. Guru bercakap dan mengajar murid.', 'Look at the picture. A teacher talks and teaches pupils.'),
            why: g('Guru ialah orang. Jadi guru ialah kata nama untuk orang.', 'A teacher is a person. So guru is a naming word for a person.') },
          kotak(g('Masukkan setiap kata nama ke dalam kotak yang betul.', 'Put each naming word in the right box.'),
            [['ibu', 'orang', ['Ibu ialah emak.', 'Ibu means mother.']],
              ['kucing', 'haiwan', ['Kucing berbulu dan berkaki empat.', 'A cat has fur and four legs.']],
              ['buku', 'benda', ['Kita membaca buku. Buku tidak boleh bergerak sendiri.', 'We read a book. It cannot move by itself.']],
              ['sekolah', 'tempat', ['Kita pergi ke sekolah setiap hari.', 'We go to school every day.']],
              ['ikan', 'haiwan', ['Ikan berenang dan perlu makan.', 'A fish swims and needs food.']],
              ['doktor', 'orang', ['Doktor memeriksa kita apabila kita sakit.', 'A doctor checks us when we are ill.']]],
            g('Ibu dan doktor ialah orang. Kucing dan ikan ialah haiwan. Buku ialah benda. Sekolah ialah tempat.', 'Mum and the doctor are people. The cat and the fish are animals. A book is a thing. A school is a place.'),
            g('Tanya: bolehkah ia bergerak dan makan? Bolehkah kita pergi ke sana?', 'Ask: can it move and eat? Can we go there?')),
          { type: 'choice', fig: pic('nma-sekolah', 'Siti berjalan ke sekolah dengan begnya.'),
            ask: g('Kata nama manakah menamakan tempat?', 'Which naming word names a place?'),
            options: ['sekolah', 'murid', 'beg'], answer: 0, cols: true,
            wrong: { 1: g('Murid ialah orang. Murid pergi ke sana untuk belajar.', 'A pupil is a person. Pupils go there to learn.'),
              2: g('Beg ialah benda. Kita membawa beg. Kita tidak masuk ke dalam beg.', 'A bag is a thing. We carry a bag. We do not go inside it.') },
            hint: g('Tempat ialah sesuatu yang boleh kita pergi atau masuk.', 'A place is somewhere we can go to or go into.'),
            why: g('Sekolah ialah tempat. Kita pergi ke sekolah untuk belajar.', 'A school is a place. We go there to learn.') },
          { type: 'widget', ask: g('Tekan dua kata nama dalam ayat ini.', 'Tap the two naming words in this sentence.'),
            widget: { type: 'nma-tekan', text: 'Ali membaca buku.', answers: [0, 2],
              notes: { membaca: g('Membaca ialah sesuatu yang Ali buat. Ia bukan nama.', 'Membaca, reading, is something Ali does. It is not a name.') } },
            hint: g('Siapakah dalam ayat ini? Apakah benda dalam ayat ini?', 'Who is in this sentence? What thing is in it?'),
            why: g('Ali ialah orang dan buku ialah benda. Ali dan buku ialah kata nama.', 'Ali is a person and a book is a thing. Both are naming words.') },
          { type: 'choice', text: g('Ada perkataan yang menamakan sesuatu. Ada perkataan yang memberitahu apa yang kita buat.', 'Some words name something. Some words tell what we do.'),
            ask: g('Perkataan manakah ialah kata nama?', 'Which word is a naming word?'),
            options: ['meja', 'makan', 'tidur'], answer: 0, cols: true,
            wrong: { 1: g('Makan ialah sesuatu yang kita buat. Ia tidak menamakan orang, haiwan, benda atau tempat.', 'Makan, eat, is something we do. It does not name a person, an animal, a thing or a place.'),
              2: g('Tidur ialah sesuatu yang kita buat setiap malam. Ia bukan nama sesuatu.', 'Tidur, sleep, is something we do every night. It is not the name of anything.') },
            hint: g('Cari perkataan yang menamakan orang, haiwan, benda atau tempat.', 'Find the word that names a person, an animal, a thing or a place.'),
            why: g(`Meja ialah benda, jadi meja ialah kata nama. Makan dan tidur ialah ${term('kata kerja')}: sesuatu yang kita buat.`, 'A table is a thing, so meja is a naming word. Makan and tidur are doing words, kata kerja: things we do.') },
          { type: 'fill', fig: PASAR_P,
            ask: g('Isi tempat kosong dengan kata nama.', 'Fill the gaps with naming words.'),
            template: 'Emak membeli {0} di {1}.', bank: ['ikan', 'pasar', 'berjalan'], answers: ['ikan', 'pasar'],
            wrong: { berjalan: g('Berjalan ialah kata kerja, sesuatu yang kita buat. Tempat kosong ini memerlukan kata nama.', 'Berjalan, walk, is a doing word. These gaps need naming words.'),
              pasar: g('Baca ayat itu sekali lagi. Bolehkah emak membeli sebuah pasar?', 'Read the sentence again. Can Mum buy a whole market?'),
              ikan: g('Baca ayat itu sekali lagi. Bolehkah emak membeli barang di dalam ikan?', 'Read it again. Can Mum shop inside a fish?') },
            hint: g('Apakah yang emak beli? Di manakah emak membelinya?', 'What does Mum buy? Where does she buy it?'),
            why: g('“Emak membeli ikan di pasar.” Ikan ialah haiwan dan pasar ialah tempat.', 'A fish is an animal and a market is a place.') },
          { type: 'widget', text: g('Satu ayat lagi. Kali ini ada tiga kata nama.', 'One more sentence. This time there are three naming words.'),
            ask: g('Tekan semua kata nama.', 'Tap all the naming words.'),
            widget: { type: 'nma-tekan', text: 'Adik bermain bola di taman.', answers: [0, 2, 4],
              notes: { bermain: g('Bermain ialah sesuatu yang adik buat. Ia kata kerja.', 'Bermain, play, is something the little one does. It is a doing word.'), di: NOT.di } },
            hint: g('Cari orang, benda dan tempat dalam ayat ini.', 'Find a person, a thing and a place in this sentence.'),
            why: g('Adik ialah orang, bola ialah benda dan taman ialah tempat.', 'Adik is a person, a ball is a thing and a park is a place.') },
        ],
        takeaways: [
          g('Kata nama menamakan orang, haiwan, benda atau tempat.', 'A naming word names a person, an animal, a thing or a place.'),
          g('Guru, kucing, buku dan sekolah ialah kata nama.', 'Guru, kucing, buku and sekolah are naming words.'),
          g('Makan dan tidur ialah kata kerja. Ia bukan kata nama.', 'Makan and tidur are doing words, not naming words.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah kata nama?', 'In your own words: what is a naming word?'),
          ref: g('Kata nama ialah perkataan yang menamakan orang, haiwan, benda atau tempat.', 'A naming word names a person, an animal, a thing or a place.') },
      },
      {
        id: 'am', title: 'Kata nama am', mins: 5,
        goal: g('Kenali kata nama am. Ia nama biasa dan ditulis dengan huruf kecil.', 'Know a general naming word. It is an ordinary name, written with a small letter.'),
        screens: [
          { type: 'choice', fig: BUDAK,
            ask: g('Ali, Siti dan Amin. Perkataan manakah sesuai untuk mereka semua?', 'Ali, Siti and Amin. Which word fits all of them?'),
            options: ['budak', 'Ali', 'kedai'], answer: 0, cols: true,
            wrong: { 1: g('Ali ialah nama seorang budak sahaja. Siti dan Amin bukan Ali.', 'Ali is the name of one child only. Siti and Amin are not Ali.'),
              2: g('Kedai ialah tempat. Lihat siapa dalam gambar.', 'A shop is a place. Look at who is in the picture.') },
            hint: g('Ali, Siti dan Amin berbeza nama. Tetapi mereka semua apa?', 'Ali, Siti and Amin have different names. But what are they all?'),
            why: g('Budak ialah nama untuk semua budak. Ali, Siti dan Amin ialah budak.', 'Budak, child, is a name for every child. Ali, Siti and Amin are all children.') },
          { type: 'say', title: 'Kata nama am', fig: BUDAK_AM,
            text: [g(`Budak ialah ${term('kata nama am')}. Kata nama am ialah nama biasa.`, 'Budak is a general naming word, a kata nama am. It is an ordinary name.'),
              g('Semua budak boleh dipanggil budak. Semua kucing boleh dipanggil kucing.', 'Every child can be called budak. Every cat can be called kucing.')] },
          { type: 'choice', fig: pic('nma-kedai3', 'Tiga buah kedai di sebatang jalan. Papan tanda: Kedai Murni, Kedai Jaya dan Kedai Ani.'),
            ask: g('Apakah kata nama am untuk semua tempat ini?', 'What is the general naming word for all these places?'),
            options: ['kedai', 'Kedai Jaya', 'pasar'], answer: 0, cols: true,
            wrong: { 1: g('Kedai Jaya ialah nama satu tempat sahaja. Kita mahu nama biasa untuk semuanya.', 'Kedai Jaya is the name of one place only. We want the ordinary name for all of them.'),
              2: g('Pasar juga tempat, tetapi lihat papan tanda dalam gambar.', 'A market is a place too, but look at the signs in the picture.') },
            hint: g('Baca papan tanda. Perkataan manakah ada pada semuanya?', 'Read the signs. Which word is on all of them?'),
            why: g('Kedai ialah kata nama am. Ia nama biasa untuk semua kedai.', 'Kedai, shop, is a general naming word. It is the ordinary name for every shop.') },
          { type: 'choice', fig: line(`Siti ada seekor ${hl('kucing')}.`),
            ask: g('Lihat perkataan kucing. Ia bermula dengan huruf besar atau huruf kecil?', 'Look at the word kucing. Does it start with a capital letter or a small letter?'),
            options: ['huruf kecil', 'huruf besar'], answer: 0, cols: true,
            wrong: { 1: g('Bandingkan huruf pertama kucing dengan S dalam Siti. Adakah ia sama besar?', 'Compare the first letter of kucing with the S in Siti. Are they the same size?') },
            hint: g('Lihat huruf pertama perkataan kucing. Bandingkan dengan huruf pertama ayat.', 'Look at the first letter of kucing. Compare it with the first letter of the sentence.'),
            why: g('Kucing bermula dengan huruf kecil. Kata nama am ditulis dengan huruf kecil.', 'Kucing starts with a small letter. A general naming word is written with a small letter.') },
          { type: 'say', title: 'Huruf kecil', fig: chips(['budak', 'kucing', 'kedai', 'sungai']),
            text: g(`Kata nama am ditulis dengan ${term('huruf kecil')}: budak, kucing, kedai, sungai.`, 'A general naming word is written with a small letter.') },
          { type: 'widget', ask: g('Tekan dua kata nama am.', 'Tap the two general naming words.'),
            widget: { type: 'nma-tekan', text: 'Ali membawa kucing ke klinik.', answers: [2, 4], what: 'kata nama am', whatEn: 'general naming word',
              notes: { ali: g('Ali ialah nama seorang budak sahaja. Ia bukan nama biasa.', 'Ali is the name of one child only. It is not an ordinary name.'),
                membawa: g('Membawa ialah kata kerja, sesuatu yang Ali buat.', 'Membawa, take, is a doing word: something Ali does.'), ke: NOT.ke } },
            hint: g('Cari nama biasa untuk satu haiwan dan satu tempat.', 'Find the ordinary names for an animal and a place.'),
            why: g('Kucing dan klinik ialah nama biasa. Ali ialah nama seorang budak sahaja.', 'Kucing and klinik are ordinary names. Ali is the name of one child only.') },
          { type: 'widget', text: g('Amin menulis ayat ini. Ada satu huruf yang salah.', 'Amin wrote this sentence. One letter is wrong.'),
            ask: g('Betulkan huruf yang salah.', 'Fix the wrong letter.'),
            widget: { type: 'nma-huruf', text: 'Saya ada seekor Kucing.', caps: [0], am: [3] },
            hint: g('Kata nama am bermula dengan huruf kecil. Cari kata nama am dalam ayat.', 'A general naming word starts with a small letter. Find the general naming word in the sentence.'),
            why: g('“Saya ada seekor kucing.” Kucing ialah kata nama am, jadi ia bermula dengan huruf kecil.', 'Kucing is a general naming word, so it starts with a small letter.') },
          { type: 'choice', fig: line(`${hl('Kucing')} itu comel.`),
            ask: g('Kucing ialah kata nama am. Mengapakah ia bermula dengan huruf besar di sini?', 'Kucing is a general naming word. Why does it start with a capital letter here?'),
            options: ['Kucing ialah perkataan pertama ayat.', 'Semua kata nama bermula dengan huruf besar.', 'Kucing ialah haiwan.'], answer: 0,
            wrong: { 1: g('Ingat ayat “Siti ada seekor kucing.” Di situ kucing bermula dengan huruf kecil.', 'Remember “Siti ada seekor kucing.” There, kucing starts with a small letter.'),
              2: g('Burung juga haiwan, tetapi kita menulis “Siti nampak burung.” dengan huruf kecil. Lihat di mana kucing berada.', 'A bird is an animal too, but we write “Siti nampak burung.” with a small letter. Look at where kucing is.') },
            hint: g('Lihat di mana perkataan Kucing berada dalam ayat.', 'Look at where Kucing is in the sentence.'),
            why: g('Perkataan pertama dalam ayat sentiasa bermula dengan huruf besar, walaupun ia kata nama am.', 'The first word of a sentence always starts with a capital letter, even a general naming word.') },
          { type: 'choice', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
            options: ['Abang menunggang basikal ke sekolah.', 'Abang menunggang Basikal ke Sekolah.', 'abang menunggang basikal ke sekolah.'], answer: 0,
            wrong: { 1: g('Basikal dan sekolah ialah kata nama am di tengah ayat. Huruf apakah yang sesuai?', 'Basikal and sekolah are general naming words in the middle of the sentence. Which kind of letter fits?'),
              2: g('Lihat huruf pertama ayat ini.', 'Look at the first letter of this sentence.') },
            hint: g('Lihat huruf pertama ayat, dan huruf pertama setiap kata nama am.', 'Look at the first letter of the sentence, and of each general naming word.'),
            why: g('Ayat bermula dengan huruf besar. Basikal dan sekolah ialah kata nama am, jadi ia ditulis dengan huruf kecil.', 'A sentence starts with a capital letter. Basikal and sekolah are general naming words, so they take small letters.') },
        ],
        takeaways: [
          g('Kata nama am ialah nama biasa: budak, kedai, sungai.', 'A general naming word is an ordinary name.'),
          g('Kata nama am ditulis dengan huruf kecil.', 'It is written with a small letter.'),
          g('Perkataan pertama ayat bermula dengan huruf besar, walaupun ia kata nama am.', 'The first word of a sentence starts with a capital letter, even a general naming word.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah kata nama am, dan bagaimanakah kita menulisnya?', 'In your own words: what is a general naming word, and how do we write it?'),
          ref: g('Kata nama am ialah nama biasa, seperti budak atau kedai. Ia ditulis dengan huruf kecil.', 'A general naming word is an ordinary name, like budak or kedai. It is written with a small letter.') },
      },
      {
        id: 'khas', title: 'Kata nama khas', mins: 5,
        goal: g('Kenali kata nama khas: nama satu orang, satu tempat atau satu hari. Ia bermula dengan huruf besar.', 'Know a special naming word: the name of one person, place or day. It starts with a capital letter.'),
        screens: [
          { type: 'choice', fig: BUDAK,
            ask: g('Lihat budak di tengah. Perkataan manakah nama untuk dia seorang sahaja?', 'Look at the child in the middle. Which word is the name for her alone?'),
            options: ['Siti', 'budak', 'murid'], answer: 0, cols: true,
            wrong: { 1: g('Semua budak boleh dipanggil budak. Cari nama untuk dia seorang.', 'Every child can be called budak. Find the name for her alone.'),
              2: g('Semua murid boleh dipanggil murid. Cari nama untuk dia seorang.', 'Every pupil can be called murid. Find the name for her alone.') },
            hint: g('Lihat nama di bawah budak itu.', 'Look at the name under that child.'),
            why: g('Siti ialah nama untuk budak ini sahaja. Ali dan Amin ada nama mereka sendiri.', 'Siti is the name for this child only. Ali and Amin have their own names.') },
          { type: 'say', title: 'Kata nama khas', fig: BUDAK_AM,
            text: [g(`Siti ialah ${term('kata nama khas')}. Kata nama khas ialah nama untuk satu orang, satu tempat atau satu hari.`, 'Siti is a special naming word, a kata nama khas: the name of one person, one place or one day.'),
              g(`Kata nama khas bermula dengan ${term('huruf besar')}: Ali, Siti, Amin.`, 'A special naming word starts with a capital letter.')] },
          { type: 'choice', fig: pic('nma-sungai', 'Sebatang sungai dengan perahu dan jambatan. Papan tanda di tepi sungai tertulis Sungai Kallang.'),
            ask: g('Apakah kata nama khas untuk sungai ini?', 'What is the special naming word for this river?'),
            options: ['Sungai Kallang', 'sungai', 'air'], answer: 0,
            wrong: { 1: g('Sungai ialah nama biasa untuk semua sungai. Lihat papan tanda.', 'Sungai is the ordinary name for every river. Look at the sign.'),
              2: g('Air ada dalam semua sungai. Lihat papan tanda.', 'Every river has water. Look at the sign.') },
            hint: g('Baca papan tanda di tepi sungai.', 'Read the sign by the river.'),
            why: g('Sungai Kallang ialah nama untuk satu sungai sahaja. Dua perkataan itu bermula dengan huruf besar.', 'Sungai Kallang is the name of one river only. Both words start with a capital letter.') },
          { type: 'sort', ask: g('Kata nama am atau kata nama khas?', 'General or special naming word?'), bins: ['Am', 'Khas'],
            items: [['budak', 0], ['Siti', 1], ['sekolah', 0], ['Singapura', 1], ['pantai', 0], ['Pantai Changi', 1]],
            hint: g('Adakah ia nama biasa untuk semua, atau nama untuk satu sahaja? Lihat huruf pertamanya juga.', 'Is it an ordinary name for all, or a name for one only? Look at its first letter too.'),
            why: g('Budak, sekolah dan pantai ialah nama biasa. Siti, Singapura dan Pantai Changi ialah nama untuk satu sahaja.', 'Budak, sekolah and pantai are ordinary names. Siti, Singapura and Pantai Changi each name one only.') },
          { type: 'choice', fig: pic('nma-kalendar', 'Kalendar untuk seminggu, dari Isnin hingga Ahad. Hari ini hari Isnin.'),
            ask: g('Hari ini hari Isnin. Isnin ialah kata nama …', 'Today is Monday. Isnin is a … naming word.'),
            options: ['khas', 'am'], answer: 0, cols: true,
            wrong: { 1: g('Hari ialah nama biasa untuk semua hari. Isnin nama untuk berapa hari?', 'Hari, day, is the ordinary name for every day. How many days is Isnin the name of?') },
            hint: g('Lihat kalendar. Adakah semua hari bernama Isnin?', 'Look at the calendar. Is every day called Isnin?'),
            why: g('Isnin ialah nama satu hari. Nama hari ialah kata nama khas, jadi ia bermula dengan huruf besar.', 'Isnin is the name of one day. Names of days are special naming words, so they start with a capital letter.') },
          { type: 'widget', text: g('Mira menulis ayat ini. Ada dua huruf yang salah.', 'Mira wrote this sentence. Two letters are wrong.'),
            ask: g('Betulkan huruf yang salah.', 'Fix the wrong letters.'),
            widget: { type: 'nma-huruf', text: 'ali tinggal di singapura.', caps: [0, 3],
              why: { 3: g('Singapura ialah nama negara kita, satu tempat sahaja. Nama tempat ialah kata nama khas, jadi ia bermula dengan huruf besar.', 'Singapura is the name of our country, one place only. A place name is a special naming word, so it starts with a capital letter.') } },
            hint: g('Nama orang dan nama tempat ialah kata nama khas.', 'Names of people and places are special naming words.'),
            why: g('“Ali tinggal di Singapura.” Ali ialah nama orang. Singapura ialah nama tempat. Ali dan Singapura ialah kata nama khas.', 'Ali is the name of a person and Singapura is the name of a place. Both are special naming words.') },
          { type: 'widget', text: g('Ada nama yang mempunyai dua perkataan.', 'Some names have two words.'),
            ask: g('Betulkan huruf yang salah.', 'Fix the wrong letters.'),
            widget: { type: 'nma-huruf', text: 'Emak membeli ikan di pasar geylang.', caps: [0, 4, 5], why: { 4: PASAR_WHY, 5: PASAR_WHY } },
            hint: g('Nama satu tempat boleh ada dua perkataan. Lihat hujung ayat.', 'The name of one place can have two words. Look at the end of the sentence.'),
            why: g('“Emak membeli ikan di Pasar Geylang.” Pasar Geylang ialah satu nama, jadi setiap perkataan bermula dengan huruf besar.', 'Pasar Geylang is one name, so each word starts with a capital letter.') },
          { type: 'choice', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
            options: ['Kami pergi ke Pantai Changi pada hari Ahad.', 'Kami pergi ke pantai changi pada hari ahad.', 'Kami pergi ke Pantai Changi pada Hari Ahad.'], answer: 0,
            wrong: { 1: g('Pantai Changi dan Ahad ialah nama khas. Lihat huruf pertamanya.', 'Pantai Changi and Ahad are special names. Look at their first letters.'),
              2: g('Hari ialah nama biasa untuk semua hari. Adakah ia memerlukan huruf besar?', 'Hari is the ordinary name for every day. Does it need a capital letter?') },
            hint: g('Cari nama tempat dan nama hari. Kemudian lihat perkataan hari.', 'Find the name of a place and the name of a day. Then look at the word hari.'),
            why: g('Pantai Changi dan Ahad ialah kata nama khas, jadi ia bermula dengan huruf besar. Hari ialah kata nama am, jadi huruf kecil.', 'Pantai Changi and Ahad are special names, so they take capitals. Hari is a general name, so it takes a small letter.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            starter: 'Nama saya', ask: g('Lengkapkan ayat dengan nama kamu.', 'Finish the sentence with your name.'), min: 1, caps: true,
            capsMsg: g('Nama kamu ialah kata nama khas. Bagaimanakah huruf pertamanya?', 'Your name is a special naming word. What about its first letter?'),
            short: g('Tulis nama kamu.', 'Write your name.'),
            example: 'Nama saya Siti.',
            hint: g('Nama kamu ialah nama untuk kamu seorang sahaja.', 'Your name is the name for you alone.'),
            why: g('Nama kamu ialah kata nama khas. Ia bermula dengan huruf besar.', 'Your name is a special naming word. It starts with a capital letter.') },
        ],
        takeaways: [
          g('Kata nama khas ialah nama satu orang, satu tempat atau satu hari: Ali, Singapura, Isnin.', 'A special naming word is the name of one person, place or day.'),
          g('Kata nama khas bermula dengan huruf besar.', 'It starts with a capital letter.'),
          g('Jika nama itu ada dua perkataan, setiap perkataan bermula dengan huruf besar: Pasar Geylang.', 'If the name has two words, each word starts with a capital letter.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara kata nama am dengan kata nama khas?', 'In your own words: what is the difference between a general and a special naming word?'),
          ref: g('Kata nama am ialah nama biasa dan bermula dengan huruf kecil. Kata nama khas ialah nama satu orang, tempat atau hari, dan bermula dengan huruf besar.', 'A general naming word is an ordinary name and starts with a small letter. A special naming word is the name of one person, place or day, and starts with a capital letter.') },
      },
      {
        id: 'ayat', title: 'Kata nama dalam ayat', mins: 5,
        goal: g('Cari kata nama am dan kata nama khas dalam ayat, dan tulis dengan huruf yang betul.', 'Find general and special naming words in sentences, and write them with the right letters.'),
        screens: [
          { type: 'widget', text: g('Baca ayat ini.', 'Read this sentence.'),
            ask: g('Tekan semua kata nama.', 'Tap all the naming words.'),
            widget: { type: 'nma-tekan', text: 'Ali membaca buku di perpustakaan.', answers: [0, 2, 4],
              notes: { membaca: g('Membaca ialah kata kerja, sesuatu yang Ali buat.', 'Membaca, read, is a doing word: something Ali does.'), di: NOT.di } },
            hint: g('Cari orang, benda dan tempat.', 'Find a person, a thing and a place.'),
            why: g('Ali ialah orang, buku ialah benda dan perpustakaan ialah tempat. Semuanya kata nama.', 'Ali is a person, a book is a thing and a library is a place. All three are naming words.') },
          { type: 'say', title: 'Am dan khas dalam ayat', fig: line(`${hl('Ali')} membaca ${hl('buku')} di ${hl('perpustakaan')}.`),
            text: [g('Ayat ini ada tiga kata nama.', 'This sentence has three naming words.'),
              g('Ali ialah kata nama khas, jadi huruf besar. Buku dan perpustakaan ialah kata nama am, jadi huruf kecil.', 'Ali is a special name, so it has a capital letter. Buku and perpustakaan are general names, so they have small letters.')] },
          { type: 'widget', ask: g('Tekan kata nama khas sahaja.', 'Tap only the special naming words.'),
            widget: { type: 'nma-tekan', text: 'Siti pergi ke Sentosa pada hari Sabtu.', answers: [0, 3, 6], what: 'kata nama khas', whatEn: 'special naming word',
              notes: { hari: g('Hari ialah kata nama am, nama biasa untuk semua hari. Cari nama satu hari.', 'Hari is a general naming word, the ordinary name for every day. Find the name of one day.'),
                pergi: g('Pergi ialah kata kerja, sesuatu yang Siti buat.', 'Pergi, go, is a doing word: something Siti does.'), ke: NOT.ke, pada: NOT.pada } },
            hint: g('Cari nama seorang, nama satu tempat dan nama satu hari.', 'Find the name of a person, of a place and of a day.'),
            why: g('Siti, Sentosa dan Sabtu ialah kata nama khas. Hari ialah kata nama am.', 'Siti, Sentosa and Sabtu are special names. Hari is a general name.') },
          { type: 'choice', fig: PASAR_P,
            ask: g('Lengkapkan ayat: Emak membeli ikan di …', 'Finish the sentence: Mum buys fish at …'),
            options: ['Pasar Geylang.', 'pasar geylang.', 'Pasar geylang.'], answer: 0,
            wrong: { 1: g('Ini nama satu pasar. Lihat papan tanda dan huruf pertamanya.', 'This is the name of one market. Look at the sign and its first letters.'),
              2: g('Lihat perkataan kedua dalam nama itu. Ia sebahagian daripada nama.', 'Look at the second word in the name. It is part of the name.') },
            hint: g('Baca papan tanda. Ini nama satu tempat.', 'Read the sign. This is the name of one place.'),
            why: g('Pasar Geylang ialah kata nama khas. Setiap perkataan dalam nama itu bermula dengan huruf besar.', 'Pasar Geylang is a special name. Every word in it starts with a capital letter.') },
          { type: 'widget', text: g('Abang menulis ayat ini. Ada dua kesalahan.', 'Big brother wrote this sentence. There are two mistakes.'),
            ask: g('Betulkan huruf yang salah.', 'Fix the wrong letters.'),
            widget: { type: 'nma-huruf', text: 'Ayah memandu Kereta ke sentosa.', caps: [0, 4], am: [2] },
            hint: g('Satu kata nama am dan satu kata nama khas perlu dibetulkan.', 'One general name and one special name need fixing.'),
            why: g('“Ayah memandu kereta ke Sentosa.” Kereta ialah kata nama am, jadi huruf kecil. Sentosa ialah kata nama khas, jadi huruf besar.', 'Kereta is a general name, so a small letter. Sentosa is a special name, so a capital letter.') },
          { type: 'choice', fig: line('Adik minum susu sejuk.'),
            ask: g('Antara perkataan ini, yang manakah kata nama?', 'Of these words, which one is a naming word?'),
            options: ['susu', 'minum', 'sejuk'], answer: 0, cols: true,
            wrong: { 1: g('Minum ialah kata kerja, sesuatu yang adik buat.', 'Minum, drink, is a doing word: something the little one does.'),
              2: g('Sejuk memberitahu tentang susu itu. Ia bukan nama.', 'Sejuk, cold, tells us about the milk. It is not a name.') },
            hint: g('Cari perkataan yang menamakan benda.', 'Find the word that names a thing.'),
            why: g('Susu ialah benda, jadi susu ialah kata nama. Minum ialah kata kerja.', 'Milk is a thing, so susu is a naming word. Minum is a doing word.') },
          { type: 'widget', text: g('Dalam ayat ini, nama yang ada dua perkataan ialah satu kata nama.', 'In this sentence, a name of two words counts as one naming word.'),
            ask: g('Tekan semua kata nama.', 'Tap all the naming words.'),
            widget: { type: 'nma-tekan', text: 'Mira membeli roti di Kedai_Murni.', answers: [0, 2, 4],
              notes: { membeli: g('Membeli ialah kata kerja, sesuatu yang Mira buat.', 'Membeli, buy, is a doing word: something Mira does.'), di: NOT.di } },
            hint: g('Cari dua nama khas dan satu nama biasa.', 'Find two special names and one ordinary name.'),
            why: g('Mira dan Kedai Murni ialah kata nama khas. Roti ialah kata nama am.', 'Mira and Kedai Murni are special names. Roti is a general name.') },
          { type: 'write', text: g('Fikirkan satu tempat yang kamu suka.', 'Think of a place you like.'),
            starter: 'Saya suka pergi ke', ask: g('Lengkapkan ayat dengan nama khas tempat itu.', 'Finish the sentence with the special name of that place.'), min: 1, caps: true,
            capsMsg: g('Nama tempat itu ialah kata nama khas. Bagaimanakah huruf pertamanya?', 'The name of the place is a special naming word. What about its first letter?'),
            short: g('Tulis nama tempat itu.', 'Write the name of the place.'),
            example: 'Saya suka pergi ke Sentosa.',
            hint: g('Contohnya, nama sebuah pantai, taman atau pasar.', 'For example, the name of a beach, a park or a market.'),
            why: g('Nama tempat ialah kata nama khas. Ia bermula dengan huruf besar.', 'The name of a place is a special naming word. It starts with a capital letter.') },
          { type: 'choice', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
            options: ['Siti membawa kucing ke klinik pada hari Isnin.', 'Siti membawa Kucing ke klinik pada hari isnin.', 'siti membawa kucing ke Klinik pada hari Isnin.'], answer: 0,
            wrong: { 1: g('Lihat kucing dan Isnin. Yang manakah nama biasa, dan yang manakah nama satu hari?', 'Look at kucing and Isnin. Which is an ordinary name, and which is the name of one day?'),
              2: g('Lihat Siti dan klinik. Yang manakah nama seorang, dan yang manakah nama biasa?', 'Look at Siti and klinik. Which is the name of one person, and which is an ordinary name?') },
            hint: g('Periksa setiap kata nama. Nama khas, huruf besar. Nama biasa, huruf kecil.', 'Check each naming word. Special names take capitals; ordinary names take small letters.'),
            why: g('Siti dan Isnin ialah kata nama khas, jadi huruf besar. Kucing dan klinik ialah kata nama am, jadi huruf kecil.', 'Siti and Isnin are special names, so capitals. Kucing and klinik are general names, so small letters.') },
        ],
        takeaways: [
          g('Satu ayat boleh ada kata nama am dan kata nama khas.', 'One sentence can have general and special naming words.'),
          g('Kata nama khas, huruf besar. Kata nama am, huruf kecil.', 'Special names take capitals; general names take small letters.'),
          g('Kata kerja seperti membaca dan minum bukan kata nama.', 'Doing words like membaca and minum are not naming words.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: bagaimanakah kamu tahu perkataan itu memerlukan huruf besar?', 'In your own words: how do you know a word needs a capital letter?'),
          ref: g('Kata nama khas, seperti nama orang, tempat dan hari, bermula dengan huruf besar. Perkataan pertama ayat juga bermula dengan huruf besar.', 'Special names, like names of people, places and days, start with a capital letter. So does the first word of a sentence.') },
      },
    ],
    keyIdeas: [
      { id: 'nama', text: g('<b>Kata nama</b> menamakan orang, haiwan, benda atau tempat: guru, kucing, buku, sekolah.', 'A naming word names a person, an animal, a thing or a place.'),
        say: g('Apakah kata nama? Berikan satu contoh.', 'What is a naming word? Give one example.'), fig: GRID4 },
      { id: 'kerja', text: g('Makan, tidur dan membaca ialah <b>kata kerja</b>: sesuatu yang kita buat. Ia bukan kata nama.', 'Makan, tidur and membaca are doing words: things we do. They are not naming words.'),
        say: g('Adakah makan kata nama? Mengapa?', 'Is makan a naming word? Why?') },
      { id: 'am', text: g('<b>Kata nama am</b> ialah nama biasa: budak, kedai, sungai. Ia ditulis dengan huruf kecil.', 'A general naming word is an ordinary name. It is written with a small letter.'),
        say: g('Apakah kata nama am, dan bagaimanakah kita menulisnya?', 'What is a general naming word, and how do we write it?') },
      { id: 'khas', text: g('<b>Kata nama khas</b> ialah nama satu orang, satu tempat atau satu hari: Ali, Pasar Geylang, Isnin. Ia bermula dengan huruf besar.', 'A special naming word is the name of one person, place or day. It starts with a capital letter.'),
        say: g('Apakah kata nama khas? Berikan satu contoh.', 'What is a special naming word? Give one example.'), fig: BUDAK_AM },
      { id: 'dua', text: g('Jika nama khas ada dua perkataan, <b>setiap perkataan</b> bermula dengan huruf besar: Sungai Kallang, Pantai Changi.', 'If a special name has two words, each word starts with a capital letter.'),
        say: g('Bagaimanakah kita menulis Pasar Geylang? Mengapa?', 'How do we write Pasar Geylang? Why?') },
      { id: 'awal', text: g('Perkataan pertama dalam ayat <b>sentiasa</b> bermula dengan huruf besar, walaupun ia kata nama am: Kucing itu comel.', 'The first word of a sentence always starts with a capital letter, even a general naming word.'),
        say: g('Mengapakah Kucing dalam “Kucing itu comel.” bermula dengan huruf besar?', 'Why does Kucing in “Kucing itu comel.” start with a capital letter?') },
    ],
    glossary: [
      { term: 'kata nama', def: g('Perkataan yang menamakan orang, haiwan, benda atau tempat.', 'A naming word: it names a person, an animal, a thing or a place.') },
      { term: 'kata nama am', def: g('Nama biasa, bukan nama untuk satu sahaja: budak, kucing, kedai.', 'A general naming word: an ordinary name, not the name of one only.') },
      { term: 'kata nama khas', def: g('Nama untuk satu orang, satu tempat atau satu hari sahaja: Siti, Singapura, Isnin.', 'A special naming word: the name of one person, place or day.') },
      { term: 'kata kerja', def: g('Perkataan untuk sesuatu yang kita buat: makan, tidur, membaca.', 'A doing word: something we do.') },
      { term: 'huruf besar', def: g('Huruf seperti A, B dan S. Kata nama khas bermula dengan huruf besar.', 'A capital letter, like A, B and S.') },
      { term: 'huruf kecil', def: g('Huruf seperti a, b dan s. Kata nama am bermula dengan huruf kecil.', 'A small letter, like a, b and s.') },
    ],
    quiz: [
      Object.assign(kotak(g('Masukkan setiap kata nama ke dalam kotak yang betul.', 'Put each naming word in the right box.'),
        [['ayam', 'haiwan'], ['pensel', 'benda'], ['pantai', 'tempat'], ['abang', 'orang']],
        g('Abang ialah orang. Ayam ialah haiwan. Pensel ialah benda. Pantai ialah tempat.', 'A big brother is a person. A chicken is an animal. A pencil is a thing. A beach is a place.')), { lesson: 'jenis' }),
      { type: 'choice', lesson: 'jenis', ask: g('Perkataan manakah ialah kata nama?', 'Which word is a naming word?'),
        options: ['kerusi', 'berlari', 'menulis'], answer: 0, cols: true,
        why: g('Kerusi ialah benda, jadi kerusi ialah kata nama. Berlari dan menulis ialah kata kerja.', 'A chair is a thing, so kerusi is a naming word. Berlari and menulis are doing words.') },
      { type: 'choice', lesson: 'am', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
        options: ['Adik suka makan roti.', 'Adik suka makan Roti.', 'adik suka makan roti.'], answer: 0,
        why: g('Ayat bermula dengan huruf besar. Roti ialah kata nama am, jadi ia ditulis dengan huruf kecil.', 'A sentence starts with a capital letter. Roti is a general naming word, so it takes a small letter.') },
      Object.assign(huruf('Saya nampak seekor Burung.', [0], [3],
        g('“Saya nampak seekor burung.” Burung ialah kata nama am, jadi ia bermula dengan huruf kecil.', 'Burung is a general naming word, so it starts with a small letter.')), { lesson: 'am' }),
      { type: 'choice', lesson: 'khas', ask: g('Perkataan manakah ialah kata nama khas?', 'Which word is a special naming word?'),
        options: ['Jumaat', 'kedai', 'kucing'], answer: 0, cols: true,
        why: g('Jumaat ialah nama satu hari, jadi ia kata nama khas. Kedai dan kucing ialah kata nama am.', 'Jumaat is the name of one day, so it is a special naming word. Kedai and kucing are general ones.') },
      { type: 'sort', lesson: 'khas', ask: g('Kata nama am atau kata nama khas?', 'General or special naming word?'), bins: ['Am', 'Khas'],
        items: [['sungai', 0], ['Sungai Kallang', 1], ['Rabu', 1], ['hari', 0]],
        why: g('Sungai dan hari ialah nama biasa. Sungai Kallang dan Rabu ialah nama untuk satu sahaja.', 'Sungai and hari are ordinary names. Sungai Kallang and Rabu each name one only.') },
      { type: 'widget', lesson: 'ayat', ask: g('Tekan semua kata nama khas.', 'Tap all the special naming words.'),
        widget: { type: 'nma-tekan', text: 'Mira berenang di Pantai_Changi pada hari Ahad.', answers: [0, 3, 6], what: 'kata nama khas', whatEn: 'special naming word' },
        why: g('Mira, Pantai Changi dan Ahad ialah kata nama khas. Hari ialah kata nama am.', 'Mira, Pantai Changi and Ahad are special names. Hari is a general name.') },
      { type: 'choice', lesson: 'ayat', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
        options: ['Mira pergi ke Pasar Geylang dengan emak.', 'Mira pergi ke pasar Geylang dengan Emak.', 'mira pergi ke Pasar Geylang dengan emak.'], answer: 0,
        why: g('Mira dan Pasar Geylang ialah kata nama khas, jadi huruf besar. Emak di tengah ayat ialah kata nama am, jadi huruf kecil.', 'Mira and Pasar Geylang are special names, so capitals. Emak in the middle of the sentence is a general name, so a small letter.') },
    ],
    explain: [
      { q: g('Amin menulis, “Saya ada seekor Kucing.” Apakah yang salah? Mengapa?', 'Amin wrote, “Saya ada seekor Kucing.” What is wrong? Why?'),
        points: [g('Kucing patut ditulis dengan huruf kecil.', 'Kucing should have a small letter.'),
          g('Kucing ialah kata nama am, nama biasa untuk semua kucing.', 'Kucing is a general naming word, an ordinary name for every cat.'),
          g('Kata nama am di tengah ayat bermula dengan huruf kecil.', 'A general naming word in the middle of a sentence starts with a small letter.')],
        model: g('Amin patut menulis, “Saya ada seekor kucing.” Kucing ialah kata nama am, iaitu nama biasa untuk semua kucing. Jadi kucing di tengah ayat bermula dengan huruf kecil.',
          'Amin should write, “Saya ada seekor kucing.” Kucing is a general naming word, an ordinary name for every cat. So in the middle of a sentence it starts with a small letter.') },
      { q: g('Ali berkata, “Makan ialah kata nama.” Betulkah? Mengapa?', 'Ali says, “Makan is a naming word.” Is he right? Why?'),
        points: [g('Tidak betul. Makan bukan kata nama.', 'He is not right. Makan is not a naming word.'),
          g('Makan ialah kata kerja, sesuatu yang kita buat.', 'Makan is a doing word, something we do.'),
          g('Kata nama menamakan orang, haiwan, benda atau tempat.', 'A naming word names a person, an animal, a thing or a place.')],
        model: g('Tidak betul. Makan ialah kata kerja, iaitu sesuatu yang kita buat. Kata nama pula menamakan orang, haiwan, benda atau tempat, seperti nasi atau kantin.',
          'He is not right. Makan is a doing word, something we do. A naming word names a person, an animal, a thing or a place, like nasi or kantin.') },
    ],
    simulate: [
      { title: 'Di jalan',
        intro: g('Tekan apa sahaja dalam gambar. Baca kata nama am dan kata nama khasnya.', 'Tap anything in the picture. Read its general and special naming words.'),
        widget: { type: 'nma-cari', scene: 'jalan' },
        prompts: [g('Tekan kedai. Apakah kata nama khasnya?', 'Tap the shop. What is its special name?'),
          g('Cari dua haiwan dan satu benda.', 'Find two animals and one thing.'),
          g('Tekan budak perempuan itu. Apakah kata nama am dan kata nama khasnya?', 'Tap the girl. What are her general and special names?')] },
      { title: 'Isi kotak',
        intro: g('Masukkan setiap kata nama ke dalam kotaknya: orang, haiwan, benda atau tempat.', 'Put each naming word in its box: people, animals, things or places.'),
        screens: [
          kotak(g('Masukkan setiap kata nama ke dalam kotak yang betul.', 'Put each naming word in the right box.'),
            [['ayah', 'orang', ['Ayah ialah bapa kita.', 'Ayah means father.']], ['ayam', 'haiwan', ['Ayam ada sayap dan bertelur.', 'A chicken has wings and lays eggs.']],
              ['pensel', 'benda', ['Kita menulis dengan pensel.', 'We write with a pencil.']], ['pantai', 'tempat', ['Kita bermain pasir di pantai.', 'We play in the sand at the beach.']],
              ['cikgu', 'orang', ['Cikgu mengajar kita.', 'A teacher teaches us.']], ['arnab', 'haiwan', ['Arnab bertelinga panjang dan suka makan lobak.', 'A rabbit has long ears and likes carrots.']],
              ['meja', 'benda', ['Kita meletakkan buku di atas meja.', 'We put books on a table.']], ['kedai', 'tempat', ['Kita membeli barang di kedai.', 'We buy things at a shop.']]],
            g('Ayah dan cikgu ialah orang. Ayam dan arnab ialah haiwan. Pensel dan meja ialah benda. Pantai dan kedai ialah tempat.', 'Ayah and cikgu are people. Ayam and arnab are animals. Pensel and meja are things. Pantai and kedai are places.'),
            g('Tanya: bolehkah ia bergerak dan makan? Bolehkah kita pergi ke sana?', 'Ask: can it move and eat? Can we go there?')),
          kotak(g('Masukkan setiap kata nama ke dalam kotak yang betul.', 'Put each naming word in the right box.'),
            [['nenek', 'orang', ['Nenek ialah emak kepada ibu atau ayah.', 'Nenek is a grandmother.']], ['itik', 'haiwan', ['Itik berenang di kolam dan ada sayap.', 'A duck swims in a pond and has wings.']],
              ['payung', 'benda', ['Kita memegang payung apabila hujan.', 'We hold an umbrella when it rains.']], ['taman', 'tempat', ['Kita pergi ke taman untuk bermain.', 'We go to the park to play.']],
              ['polis', 'orang', ['Polis menjaga keselamatan kita.', 'The police keep us safe.']], ['ular', 'haiwan', ['Ular bergerak tanpa kaki.', 'A snake moves without legs.']],
              ['bola', 'benda', ['Kita menendang bola.', 'We kick a ball.']], ['perpustakaan', 'tempat', ['Kita pergi ke perpustakaan untuk membaca.', 'We go to the library to read.']]],
            g('Nenek dan polis ialah orang. Itik dan ular ialah haiwan. Payung dan bola ialah benda. Taman dan perpustakaan ialah tempat.', 'Nenek and polis are people. Itik and ular are animals. Payung and bola are things. Taman and perpustakaan are places.'),
            g('Tanya: bolehkah ia bergerak dan makan? Bolehkah kita pergi ke sana?', 'Ask: can it move and eat? Can we go there?')),
        ] },
      { title: 'Huruf besar atau huruf kecil?',
        intro: g('Betulkan setiap ayat. Lihat kata nama am dan kata nama khas.', 'Fix each sentence. Look at the general and special naming words.'),
        screens: [
          huruf('adik suka makan Epal.', [0], [3], g('“Adik suka makan epal.” Ayat bermula dengan huruf besar. Epal ialah kata nama am.', 'A sentence starts with a capital letter. Epal is a general naming word.'),
            g('Lihat perkataan pertama, dan kata nama am di hujung ayat.', 'Look at the first word, and the general naming word at the end.')),
          huruf('kami tinggal di singapura.', [0, 3], [], g('“Kami tinggal di Singapura.” Singapura ialah kata nama khas.', 'Singapura is a special naming word.'),
            g('Lihat perkataan pertama, dan nama satu tempat.', 'Look at the first word, and the name of a place.')),
          huruf('Abang bermain Bola pada hari sabtu.', [0, 5], [2], g('“Abang bermain bola pada hari Sabtu.” Bola ialah kata nama am. Sabtu ialah kata nama khas.', 'Bola is a general naming word. Sabtu is a special naming word.'),
            g('Satu perkataan perlu huruf kecil, dan satu perlu huruf besar.', 'One word needs a small letter, and one needs a capital letter.')),
          huruf('Kakak pergi ke Pasar geylang.', [0, 3, 4], [], g('“Kakak pergi ke Pasar Geylang.” Setiap perkataan dalam nama itu bermula dengan huruf besar.', 'Every word in the name starts with a capital letter.'),
            g('Lihat nama tempat itu. Ada berapa perkataan?', 'Look at the name of the place. How many words does it have?'), { 4: PASAR_WHY }),
          huruf('siti dan Amin berenang di Kolam renang.', [0, 2], [5], g('“Siti dan Amin berenang di kolam renang.” Siti ialah kata nama khas. Kolam renang ialah kata nama am.', 'Siti is a special naming word. Kolam renang is a general one.'),
            g('Lihat nama budak, dan nama biasa untuk tempat berenang.', 'Look at the children’s names, and the ordinary name for the place to swim.')),
        ] },
    ],
  });
})();
