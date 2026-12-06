/* NasLearn · Malay · Kata kerja (Primary 2 tatabahasa, doing words)
   A kata kerja tells what a person or an animal does (makan, minum, tidur,
   berlari, membaca, menulis, menyanyi, berenang, memasak). Building on
   Membina ayat (siapa buat apa), this topic: the common kata kerja and the
   picture each one makes; animals do things too (ikan berenang); choosing
   the kata kerja that fits a picture and a place (at home, at school, at the
   playground, at the pool); telling a kata kerja from a kata nama (bola,
   buku), the commonest mistake; finding the kata kerja in a sentence by
   asking "apakah yang dia buat?", including two or three in a short story;
   and the words akan, sedang and sudah before a kata kerja (later, now,
   finished).
   Left out: the prefixes (me, ber) as grammar, the name kata bantu, telah,
   belum and masih as grammar, transitive and intransitive, "sudah tidur"
   (it means already asleep, which would muddle sudah as finished),
   reduplicated words.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widget (prefix krj):
     krj-aksi  a drawn stage with a child and rows of word chips. Tap a kata
               kerja and the child does it; tap a kata nama and the child
               only stands beside the thing. A sentence above the chips and a
               line below say what happened. Lesson uses: explore (tap every
               chip), target (a place is shown; choose the kata kerja that
               fits it). mode 'masa': chips akan, sedang and sudah change one
               action (makan or minum) between not started, now and finished.
               Free in Play: choose who, the word and a place (or makan or
               minum and akan, sedang, sudah).
   Topic scenes (krj-*): children reading, drinking, riding a bicycle,
   singing, painting, kicking a ball, running, at the pool edge and swimming;
   Emak cooking; an empty plate and an empty glass; a cat asleep and a bird
   flying; a fish; birds; a cat drinking milk. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const chips = (list) => box(`<div class="sx-chips">${list.map((x) => `<span>${x}</span>`).join('')}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('b-kerja', `
.krj{display:grid;gap:12px}
.krj-say{font:400 23px/1.4 var(--text);text-align:center;padding:6px 6px 10px;border-bottom:2.5px solid var(--ink3);min-height:52px}
.krj-say .krj-k{color:var(--subj);font-weight:700}
.krj-say .krj-a{color:var(--kin);font-weight:700}
.krj-say .krj-n{color:var(--ink2);text-decoration:underline wavy var(--shu) 1.5px;text-underline-offset:5px}
.krj-say .krj-gap{color:var(--ink3);letter-spacing:.05em}
.krj-rows{display:grid;gap:12px}
.krj-row{display:grid;gap:6px}
.krj-q{font:700 16.5px/1.3 var(--text);color:var(--ink)}
.krj-q .gloss{display:inline;margin:0 0 0 8px}
.krj-chips{display:flex;flex-wrap:wrap;gap:8px}
.krj-chip{appearance:none;font:400 19px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s;display:inline-flex;align-items:center;gap:8px}
.krj-chip:active{transform:translateY(2px)}
.krj-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700}
.krj-chip.seen::after{content:"";width:8px;height:8px;border-radius:50%;background:var(--subj);opacity:.7}
.krj-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.krj-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.krj-line{font-size:16px;line-height:1.4;color:var(--ink2);min-height:24px}
.pic-svg .krj-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .krj-z{font:700 18px var(--text);fill:var(--ink3)}
.pic-svg .krj-board{font:700 24px var(--text);fill:var(--ink2);text-anchor:middle;letter-spacing:.12em}
.pic-svg .krj-faint{opacity:.55}
.pic-svg .krj-mouth{fill:var(--ink2)}
.pic-svg .krj-glass{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .krj-air{fill:var(--subj);opacity:.5}
.pic-svg .krj-pen{fill:none;stroke:var(--kin);stroke-width:4;stroke-linecap:round}
.pic-svg .krj-slide{fill:none;stroke:var(--subj);stroke-width:7;stroke-linecap:round}
.pic-svg .krj-actor{animation:krj-in .28s ease-out}
@keyframes krj-in{from{opacity:.2;transform:translateY(5px)}}
`);

  /* ---------- drawing (viewBox 0 0 340 172) ---------- */
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="krj-name" x="${x}" y="167">${t}</text>`;
  const sun = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="14"/>`;
  const tree = (x) => `<rect class="fill" x="${x - 7}" y="${FLOOR - 60}" width="14" height="60" rx="2"/><circle class="dye" cx="${x}" cy="${FLOOR - 78}" r="28"/>`;
  /** A wavy water line: n humps of width w, starting at x0. */
  const wave = (x0, y, n, w) => `M${x0} ${y}q${w / 2} -6 ${w} 0t${new Array(n - 1).fill(`${w} 0`).join(' ')}`;

  /* A child drawn like S.PERSON (feet at 0, head at -62), with arms, legs and mouth that can change. */
  const HAIR_S = '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>';
  const HAIR_L = '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>';
  const head = (o) => `<circle class="paper" cx="0" cy="-62" r="13"/>${o.hair === 'long' ? HAIR_L : HAIR_S}`
    + '<circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/>'
    + (o.mouth === 'open' ? '<ellipse class="krj-mouth" cx="0" cy="-55" rx="3" ry="3.6"/>'
      : o.mouth === 'grin' ? '<path class="ink" d="M-5 -57q5 5 10 0"/>'
        : o.mouth === 'none' ? '' : '<path class="ink" d="M-4 -56q4 3 8 0"/>');
  const ARMS = 'M-12 -42l-12 18M12 -42l12 18', LEGS = 'M-7 -16l-4 16M7 -16l4 16';
  const body = (o) => `${o.back || ''}${head(o)}<path class="fill" d="M-12 -46h24l4 30h-32z"/><path class="ink" d="${o.arms || ARMS} ${o.legs || LEGS}"/>${o.front || ''}`;
  const B = (w, extra) => body(Object.assign({ hair: w.hair }, extra || {}));
  const at = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;

  /* props, drawn in the child's own coordinates */
  const table = (l, r) => `<rect class="fill" x="${l}" y="-30" width="${r - l}" height="7" rx="2"/><path class="ink" d="M${l + 7} -23V0M${r - 7} -23V0"/>`;
  /** A plate on the table at cx: n = 2 full, 1 half eaten, 0 empty. */
  const plate = (cx, n) => `<ellipse class="paper" cx="${cx}" cy="-31" rx="20" ry="4.5"/>`
    + (n === 2 ? `<path class="paper" d="M${cx - 14} -32q14 -19 28 0z"/><circle class="kin" cx="${cx + 3}" cy="-38" r="3.6"/>` : n === 1 ? `<path class="paper" d="M${cx - 7} -32q7 -9 14 0z"/>` : '');
  /** A see through glass standing on gy, centred on gx; s scales it. */
  const glass = (gx, gy, full, s) => { const k = s || 1; return (full ? `<path class="krj-air" d="M${gx - 5.6 * k} ${gy - 11 * k}h${11.2 * k}l${-1.6 * k} ${11 * k}h${-8 * k}z"/>` : '') + `<path class="krj-glass" d="M${gx - 7 * k} ${gy - 16 * k}h${14 * k}l${-2.4 * k} ${16 * k}h${-9.2 * k}z"/>`; };
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/><circle class="ink" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x - r} ${y}q${r} ${r * 0.55} ${2 * r} 0"/>`;
  const note = (x, y) => `<path class="ink" d="M${x + 4.5} ${y}v-15l7 3"/><ellipse class="kin" cx="${x}" cy="${y}" rx="5" ry="3.8"/>`;
  const BOOK = '<path class="paper" d="M0 -38l-17 -5v21l17 5zM0 -38l17 -5v21l-17 5z"/>';
  const BIKE = '<circle class="ink" cx="-30" cy="-15" r="15"/><circle class="ink" cx="32" cy="-15" r="15"/><path class="ink" d="M-30 -15H-2L16 -42M-30 -15L-12 -40H16M32 -15L16 -42M16 -42l-3 -10h10M-20 -41h14"/><circle class="dot" cx="-2" cy="-15" r="2.4"/>';
  const STOVE = '<rect class="fill" x="22" y="-40" width="54" height="40" rx="2"/><circle class="dot" cx="34" cy="-26" r="2.4"/><circle class="dot" cx="46" cy="-26" r="2.4"/>'
    + '<path class="dye" d="M30 -40v-14h38v14z"/><path class="ink" d="M26 -54h46M30 -48h-6M68 -48h6"/><path class="ink krj-faint" d="M42 -62q-4 -6 0 -12M56 -62q-4 -6 0 -12"/>';
  const EASEL = '<path class="ink" d="M42 0l10 -66M86 0l-10 -66M64 -30v30"/><rect class="paper" x="38" y="-88" width="52" height="40" rx="2"/><circle class="kin" cx="52" cy="-76" r="5"/><path class="dye" d="M42 -52q12 -14 24 -4q10 -8 20 4z"/>';
  /** A child asleep on a mat, centred near x. */
  const lie = (x, k, hair) => at(x + 8 * k, FLOOR, k, '<rect class="soft" x="-78" y="-7" width="148" height="7" rx="3"/><rect class="paper" x="-74" y="-16" width="30" height="10" rx="5"/><circle class="paper" cx="-52" cy="-21" r="13"/>'
    + (hair === 'long' ? '<path class="dye" d="M-52 -35c-9 0-15 6-15 14 0 8 4 14 4 20h10c-4-6-6-12-4-18 2-4 6-6 10-6z"/>' : '<path class="dye" d="M-52 -34c-8 0-13 6-13 13 3-3 6-4 9-4 1-4 2-7 4-9z"/>')
    + '<path class="ink" d="M-57 -21q2.5 2.5 5 0M-49 -21q2.5 2.5 5 0"/><path class="dye" d="M-38 -7v-11q0-14 14-14h70q16 0 16 14v11z"/>')
    + `<text class="krj-z" x="${x - 30 * k}" y="${FLOOR - 44 * k}">Z z</text>`;

  /* What each doing word looks like. w = { hair, k }; o = { pool, phase, cup }. */
  const DRAW = {
    stand: (x, w) => at(x, FLOOR, w.k, B(w)),
    berlari: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-14 -12M12 -42l12 20', legs: 'M-7 -16l-14 12M7 -16l12 16', back: '<path class="ink krj-faint" d="M-30 -50h-16M-34 -38h-12M-30 -26h-14"/>' })),
    melompat: (x, w) => `<ellipse class="soft" cx="${x}" cy="${FLOOR - 1}" rx="${16 * w.k}" ry="3"/>`
      + at(x, FLOOR - 22 * w.k, w.k, B(w, { arms: 'M-12 -42l-12 -22M12 -42l12 -22', legs: 'M-7 -16l-8 8l3 9M7 -16l8 8l-3 9', mouth: 'grin' }))
      + `<path class="ink krj-faint" d="M${x - 24 * w.k} ${FLOOR - 6}l-7 3M${x + 24 * w.k} ${FLOOR - 6}l7 3"/>`,
    tidur: (x, w) => lie(x, w.k, w.hair),
    makan: (x, w, o) => {
      const ph = (o && o.phase) || 'sedang';
      const eat = ph === 'sedang';
      return at(x, FLOOR, w.k, B(w, { arms: eat ? 'M-12 -42l-8 13M12 -42l9 12l-11 -19' : 'M-12 -42l-8 13M12 -42l8 13', mouth: eat ? 'none' : ph === 'sudah' ? 'grin' : '' })
        + (eat ? '<path class="ink" d="M10 -49l-5 -5"/><ellipse class="paper" cx="3" cy="-55" rx="3.6" ry="2.4"/>' : '')
        + table(-46, 46) + plate(-14, ph === 'akan' ? 2 : eat ? 1 : 0)
        + (ph === 'akan' ? '<path class="ink" d="M8 -33l16 -1"/>' : ph === 'sudah' ? '<path class="ink" d="M-24 -33l16 -2"/>' : ''));
    },
    minum: (x, w, o) => {
      const ph = (o && o.phase) || 'sedang';
      const up = ph === 'sedang';
      const cup = o && o.cup ? '<path class="paper" d="M6 -61h13l-2 15h-9z"/>' : glass(12.5, -45, true);
      return at(x, FLOOR, w.k, B(w, { arms: up ? 'M-12 -42l-12 18M12 -42l10 8l-5 -14' : ARMS, mouth: up ? 'none' : ph === 'sudah' ? 'grin' : '', front: up ? cup : '' })
        + table(22, 66) + (up ? '' : glass(44, -30, ph === 'akan', 1.5)));
    },
    membaca: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-4 15l6 3M12 -42l4 15l-6 3', front: BOOK })),
    menulis: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-8 13M12 -42l9 9l7 -3' }) + table(-40, 52)
      + '<path class="paper" d="M8 -30l6 -6h28l-6 6z"/><path class="ink krj-faint" d="M18 -33h12"/><path class="krj-pen" d="M34 -47l-5 12"/>'),
    melukis: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-12 18M12 -42l14 -12' }) + '<path class="ink" d="M26 -54l7 -7"/><circle class="shu" cx="34" cy="-62" r="2.8"/>' + EASEL),
    menyanyi: (x, w) => at(x, FLOOR, w.k, B(w, { mouth: 'open', arms: 'M-12 -42l-12 18M12 -42l13 -14' }) + note(22, -80) + note(38, -64)),
    berenang: (x, w, o) => at(x, FLOOR, w.k, (o && o.pool ? '' : '<rect class="soft" x="-70" y="-46" width="140" height="46" rx="6"/>')
      + `<g transform="translate(0 10)">${head(w)}</g><path class="ink" d="M-16 -36l-20 -24M16 -36l20 -24"/><path class="ink krj-faint" d="${wave(-36, -38, 4, 18)}"/>`),
    memasak: (x, w) => at(x, FLOOR, w.k, STOVE + B(w, { arms: 'M-12 -42l-12 18M12 -42l12 -2l8 -6' }) + '<path class="ink" d="M31 -52l10 12"/>'),
    menendang: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-14 -10M12 -42l12 16', legs: 'M-7 -16l-6 16M7 -16l17 5' }) + ball(38, -10, 9) + '<path class="ink krj-faint" d="M54 -18h12M54 -6h10"/>'),
    menunggang: (x, w) => at(x, FLOOR, w.k, BIKE + at(-8, -24, 1, B(w, { arms: 'M-12 -42l16 16M12 -42l16 14', legs: 'M-7 -16l10 10l-4 15M7 -16l6 12l-7 13' }))),
    /* not a chip: arms up at the edge of the pool, about to swim */
    sedia: (x, w) => at(x, FLOOR, w.k, B(w, { arms: 'M-12 -42l-4 -28M12 -42l4 -28', mouth: 'grin' })),
  };
  /* the doing words that are chips, with English for the help line (he or she form, base form) */
  const ACTS = {
    berlari: { en: ['runs', 'run'] }, melompat: { en: ['jumps', 'jump'] }, tidur: { en: ['sleeps', 'sleep'] },
    makan: { en: ['eats', 'eat'] }, minum: { en: ['drinks', 'drink'] }, membaca: { en: ['reads', 'read'] },
    menulis: { en: ['writes', 'write'] }, melukis: { en: ['paints', 'paint'] }, menyanyi: { en: ['sings', 'sing'] },
    berenang: { en: ['swims', 'swim'] }, memasak: { en: ['cooks', 'cook'] },
    menendang: { en: ['kicks the ball', 'kick a ball'], obj: 'bola' }, menunggang: { en: ['rides a bicycle', 'ride a bicycle'], obj: 'basikal' },
  };
  /* naming words that can be chips: the child only stands beside the thing */
  const NOUNS = {
    bola: { en: 'ball', draw: ball(36, -9, 9) },
    buku: { en: 'book', draw: '<rect class="dye" x="26" y="-30" width="22" height="30" rx="2"/><path class="paper" d="M30 -25h14v7h-14z"/>' },
    meja: { en: 'table', draw: '<rect class="fill" x="24" y="-34" width="58" height="7" rx="2"/><path class="ink" d="M30 -27V0M76 -27V0"/>' },
  };
  const PLACES = {
    rumah: { say: 'di rumah', en: 'at home', x: 118 },
    sekolah: { say: 'di sekolah', en: 'at school', x: 90 },
    taman: { say: 'di taman permainan', en: 'at the playground', x: 124 },
    kolam: { say: 'di kolam renang', en: 'at the swimming pool', x: 92 },
  };
  const BACK = {
    none: () => GR,
    rumah: () => GR + '<rect class="paper" x="236" y="26" width="76" height="58" rx="2"/><path class="ink" d="M274 26v58M236 55h76"/><path class="dye" d="M228 20h16v72h-16zM304 20h16v72h-16z"/><path class="ink" d="M224 20h100"/>'
      + '<rect class="paper" x="28" y="28" width="44" height="32" rx="1"/><path class="dye" d="M32 56l12 -14 9 9 6 -6 9 11z"/>',
    sekolah: () => GR + '<rect class="paper" x="196" y="14" width="128" height="64" rx="3"/><text class="krj-board" x="260" y="54">a b c</text><path class="ink" d="M206 84h108"/>',
    taman: () => GR + sun(44, 34) + '<path class="ink" d="M262 150V74M278 150V74M262 90h16M262 106h16M262 122h16M262 138h16M254 74h32"/><path class="krj-slide" d="M286 76L326 144"/>',
    kolam: () => GR + sun(300, 30) + `<rect class="soft" x="182" y="110" width="150" height="40" rx="4"/><path class="ink krj-faint" d="${wave(188, 120, 8, 17)}"/><path class="ink" d="M196 110v-26M210 110v-26M196 92h14M196 102h14"/>`,
  };
  const WHO = { Ali: {}, Siti: { hair: 'long' }, Adik: { k: 0.8 }, Amin: {}, Emak: { hair: 'long', k: 1.12 } };
  const who = (n) => Object.assign({ k: 1 }, WHO[n] || {});
  const spotOf = (c) => (c.x != null ? c.x : c.word === 'berenang' && c.place === 'kolam' ? 256 : c.place ? PLACES[c.place].x : c.mode === 'masa' && c.act === 'minum' ? 130 : 150);
  /** The picture for c = { who, word, place, mode ('masa'), act, phase, x }. */
  function stage(c) {
    const w = who(c.who), x = spotOf(c);
    w.k *= c.mode === 'masa' ? 1.4 : 1.15; // the actor reads larger than the place behind it
    let a;
    if (c.mode === 'masa') a = DRAW[c.act === 'minum' ? 'minum' : 'makan'](x, w, { phase: c.phase || 'akan' });
    else if (!c.word) a = DRAW.stand(x, w);
    else if (DRAW[c.word]) a = DRAW[c.word](x, w, { pool: c.place === 'kolam', cup: true });
    else a = at(x, FLOOR, w.k, B(w) + ((NOUNS[c.word] && NOUNS[c.word].draw) || ''));
    return (BACK[c.place] || BACK.none)() + `<g class="krj-actor">${a}</g>`;
  }

  /* ---------- animals ---------- */
  /** A cat curled up asleep on a mat; hx, hy is the centre of its head. */
  const catSleep = (hx, hy) => `<rect class="soft" x="${hx - 30}" y="${FLOOR - 5}" width="124" height="6" rx="3"/><ellipse class="fill" cx="${hx + 36}" cy="${hy + 4}" rx="36" ry="13"/>`
    + `<path class="fill" d="M${hx - 11} ${hy - 8}l-3 -15 12 8zM${hx + 5} ${hy - 14}l9 -11 1 15z"/><circle class="fill" cx="${hx}" cy="${hy}" r="15"/>`
    + `<path class="ink" d="M${hx - 8} ${hy + 1}q3 3 6 0M${hx + 3} ${hy + 1}q3 3 6 0M${hx + 70} ${hy + 8}q18 2 14 -14"/><circle class="dot" cx="${hx + 0.5}" cy="${hy + 7}" r="1.8"/>`
    + `<text class="krj-z" x="${hx + 12}" y="${hy - 30}">Z z</text>`;
  const bird = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="dye" d="M-8 -3l-8 -22 18 14z"/><path class="dye" d="M-20 0l-12 -7 2 13z"/><ellipse class="dye" cx="0" cy="0" rx="20" ry="9"/><circle class="dye" cx="18" cy="-6" r="8"/><path class="kin" d="M25 -8l9 3-9 3z"/><circle class="dot" cx="20" cy="-8" r="1.6"/><path class="dye" d="M0 -2l6 -26 12 19z"/></g>`;
  const fish = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="dye" d="M18 0l16 -12v24z"/><ellipse class="dye" cx="0" cy="0" rx="22" ry="12"/><path class="ink" d="M7 -10q4 10 0 20"/><circle class="paper" cx="-11" cy="-3" r="3.6"/><circle class="dot" cx="-11.5" cy="-3" r="1.7"/></g>`;
  const HAIWAN = GR + sun(150, 30) + catSleep(64, 128) + tree(304) + bird(232, 62, 0.9);
  const IKAN = sun(300, 22) + '<rect class="soft" x="10" y="44" width="320" height="106" rx="6"/>' + `<path class="ink krj-faint" d="${wave(16, 54, 18, 17)}"/>`
    + '<path class="ink" d="M40 150q-8 -22 0 -44M54 150q8 -26 -2 -50M292 150q-8 -20 2 -38M306 150q6 -18 -2 -30"/>'
    + fish(176, 104, 1.3) + '<circle class="ink" cx="136" cy="90" r="3"/><circle class="ink" cx="128" cy="76" r="4"/><circle class="ink" cx="134" cy="62" r="2.6"/>';
  const BURUNG = GR + tree(56) + sun(298, 32) + bird(160, 70, 1) + bird(232, 44, 0.8);
  const KUCING = GR + '<g transform="translate(170 150) scale(1.3) translate(-170 -150)"><path class="ink" d="M150 150v-20M164 150v-18M190 150v-18M204 150v-20M212 114q24 -4 20 -32"/><ellipse class="fill" cx="178" cy="120" rx="38" ry="15"/>'
    + '<path class="fill" d="M117 118l-5 -14 13 6zM133 113l7 -12 3 15z"/><circle class="fill" cx="128" cy="126" r="15"/><path class="ink" d="M120 126q3 2 6 0M130 126q3 2 6 0"/>'
    + '<path class="paper" d="M92 138h56l-6 12h-44z"/></g>';

  /* ---------- scenes ---------- */
  const sc = (c) => stage(c) + nm(spotOf(c), c.who);
  S.scene('krj-baca', sc({ who: 'Siti', word: 'membaca', place: 'rumah' }));
  S.scene('krj-minum', sc({ who: 'Adik', word: 'minum', place: 'rumah' }));
  S.scene('krj-basikal', sc({ who: 'Ali', word: 'menunggang', place: 'taman' }));
  S.scene('krj-masak', sc({ who: 'Emak', word: 'memasak', place: 'rumah' }));
  S.scene('krj-nyanyi', sc({ who: 'Siti', word: 'menyanyi', place: 'sekolah' }));
  S.scene('krj-tendang', sc({ who: 'Ali', word: 'menendang', place: 'taman' }));
  S.scene('krj-lukis', sc({ who: 'Siti', word: 'melukis', place: 'sekolah' }));
  S.scene('krj-lari', sc({ who: 'Ali', word: 'berlari', place: 'taman' }));
  S.scene('krj-tepi', sc({ who: 'Ali', word: 'sedia', place: 'kolam', x: 156 }));
  S.scene('krj-renang', sc({ who: 'Ali', word: 'berenang', place: 'kolam' }));
  S.scene('krj-gelas', sc({ who: 'Adik', mode: 'masa', act: 'minum', phase: 'sudah' }));
  S.scene('krj-pinggan', sc({ who: 'Ali', mode: 'masa', act: 'makan', phase: 'sudah' }));
  S.scene('krj-haiwan', HAIWAN);
  S.scene('krj-ikan', IKAN);
  S.scene('krj-burung', BURUNG);
  S.scene('krj-kucing', KUCING);

  /* ---------- krj-aksi: the doing word stage ----------
     cfg: who ('Ali', 'Siti', 'Adik'), words (chips: doing words from ACTS, naming words from NOUNS),
          place ('rumah', 'sekolah', 'taman', 'kolam'; drawn behind the child),
          target (the word or words that fit; without it every chip must be tried once, then Check),
          notes { word: 'why this doing word does not fit' },
          mode 'masa' with act ('makan' or 'minum'): the chips are akan, sedang and sudah,
          free (Play: rows for who, the word and a place; or who, makan or minum, and akan, sedang, sudah).
     Tap a chip: the child acts it out, the sentence above the chips changes, and the line under
     them says what happened. */
  const ASPECT = ['akan', 'sedang', 'sudah'];
  const FREE_WORDS = ['berlari', 'melompat', 'tidur', 'makan', 'membaca', 'menulis', 'menyanyi', 'berenang', 'memasak', 'menendang', 'bola', 'buku'];
  const MASA = {
    makan: {
      akan: (n) => [`${n} akan makan. Pinggannya masih penuh.`, `${n} will eat. The plate is still full.`],
      sedang: (n) => [`${n} sedang makan. ${n} makan sekarang.`, `${n} is eating. ${n} is eating now.`],
      sudah: (n) => [`${n} sudah makan. Pinggannya kosong.`, `${n} has eaten. The plate is empty.`],
    },
    minum: {
      akan: (n) => [`${n} akan minum. Gelasnya masih penuh.`, `${n} will drink. The glass is still full.`],
      sedang: (n) => [`${n} sedang minum. ${n} minum sekarang.`, `${n} is drinking. ${n} is drinking now.`],
      sudah: (n) => [`${n} sudah minum. Gelasnya kosong.`, `${n} has had a drink. The glass is empty.`],
    },
  };
  const MS_NUM = ['', 'satu', 'dua', 'tiga', 'empat', 'lima'], EN_NUM = ['', 'one', 'two', 'three', 'four', 'five'];
  S.widget('krj-aksi', (host, cfg, ctx) => {
    const masa = cfg.mode === 'masa';
    const free = !!cfg.free;
    const target = !free && cfg.target ? [].concat(cfg.target) : null;
    const explore = !free && !target;
    const st = { who: cfg.who || 'Ali', word: null, place: cfg.place || null, act: cfg.act === 'minum' ? 'minum' : 'makan' };
    const words = masa ? ASPECT : (cfg.words || (free ? FREE_WORDS : ['berlari', 'tidur', 'makan', 'menyanyi']));
    if (free) st.word = masa ? 'sedang' : 'berlari';
    const rows = [];
    if (free) rows.push({ r: 'who', q: ['Siapa?', 'Who?'], opts: ['Ali', 'Siti', 'Adik'] });
    if (free && masa) rows.push({ r: 'act', q: ['Kata kerja', 'Doing word'], opts: ['makan', 'minum'] });
    rows.push({ r: 'word', q: masa ? ['Bila?', 'When?'] : ['Buat apa?', 'Doing what?'], opts: words });
    if (free && !masa) rows.push({ r: 'place', q: ['Di mana?', 'Where?'], opts: Object.keys(PLACES) });
    const label = (r, o) => (r === 'place' ? PLACES[o].say : o);
    const tried = new Set();
    let locked = false, said = null, mark = '';
    const w = el('div', 'krj');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg><div class="krj-say" aria-live="polite"></div>
      <div class="krj-rows">${rows.map((R) => `<div class="krj-row">${rows.length > 1 ? `<div class="krj-q">${R.q[0]}<span class="gloss">${R.q[1]}</span></div>` : ''}<div class="krj-chips" role="group" aria-label="${esc(R.q[0])}">${R.opts.map((o) => `<button type="button" class="krj-chip" data-r="${R.r}" data-o="${esc(o)}" aria-pressed="false">${esc(label(R.r, o))}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="krj-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), sayEl = w.querySelector('.krj-say'), lineEl = w.querySelector('.krj-line');
    const btns = [...w.querySelectorAll('.krj-chip')];
    const START = free ? ['Tekan untuk memilih. Lihat gambar dan ayat berubah.', 'Tap to choose. Watch the picture and the sentence change.']
      : masa ? ['Tekan akan, sedang dan sudah.', 'Tap akan, sedang and sudah.']
        : explore ? ['Tekan setiap perkataan.', 'Tap each word.'] : ['Tekan satu perkataan. Lihat apa yang berlaku.', 'Tap one word. Watch what happens.'];

    /** The sentence the chips make. html: with the doing word marked. */
    function sentence(html) {
      const k = (t, c) => (html ? `<span class="${c}">${esc(t)}</span>` : t);
      const gap = html ? '<span class="krj-gap">…</span>' : '…';
      if (masa) return `${st.who} ${st.word ? k(st.word, 'krj-a') : gap} ${k(st.act, 'krj-k')}.`;
      const pl = st.place ? ` ${PLACES[st.place].say}` : '';
      if (!st.word) return `${st.who} ${gap}${pl}.`;
      const A = ACTS[st.word];
      if (A) return `${st.who} ${k(st.word, 'krj-k')}${A.obj ? ' ' + A.obj : ''}${pl}.`;
      return `${st.who} ${k(st.word, 'krj-n')}${pl}.`;
    }
    function lineFor(o) {
      if (masa) return MASA[st.act][o](st.who);
      const A = ACTS[o];
      if (A) return [`Kamu memilih ${o}. Lihat: ${st.who} ${o}${A.obj ? ' ' + A.obj : ''}.`, `You chose ${o}. Look: ${st.who} ${A.en[0]}.`];
      return [`Kamu memilih ${o}. ${st.who} hanya berdiri. ${cap(o)} ialah kata nama.`, `You chose ${o}. ${st.who} just stands there. ${cap(o)} is a naming word.`];
    }
    function paint() {
      svg.innerHTML = stage({ who: st.who, word: st.word, place: st.place, mode: masa ? 'masa' : '', act: st.act, phase: st.word });
      svg.setAttribute('aria-label', sentence(false));
      sayEl.innerHTML = sentence(true);
      btns.forEach((b) => {
        const r = b.dataset.r, o = b.dataset.o;
        const on = r === 'who' ? st.who === o : r === 'act' ? st.act === o : r === 'place' ? st.place === o : st.word === o;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('seen', explore && r === 'word' && tried.has(o) && !on);
        b.classList.toggle('right', on && r === 'word' && mark === 'right');
        b.classList.toggle('wrong', on && r === 'word' && mark === 'wrong');
      });
      const [ms, en] = said || START;
      lineEl.innerHTML = g(ms, en);
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.krj-chip'); if (!b || locked) return;
      const r = b.dataset.r, o = b.dataset.o;
      mark = '';
      if (r === 'who') { st.who = o; said = [`Kamu memilih ${o}.`, `You chose ${o}.`]; }
      else if (r === 'act') { st.act = o; said = st.word ? MASA[o][st.word](st.who) : [`Kamu memilih ${o}.`, `You chose ${o}.`]; }
      else if (r === 'place') {
        if (st.place === o) { st.place = null; said = ['Kamu membuang tempat itu.', 'You took the place out.']; }
        else { st.place = o; said = [`Kamu menambah tempat: ${PLACES[o].say}.`, `You added a place: ${PLACES[o].en}.`]; }
      } else {
        st.word = o; tried.add(o); said = lineFor(o);
        if (explore) {
          const left = words.length - tried.size;
          said = left > 0 ? [`${said[0]} Tekan ${MS_NUM[left] || left} perkataan lagi.`, `${said[1]} Tap ${EN_NUM[left] || left} more.`]
            : [`${said[0]} Kamu sudah mencuba semua perkataan.`, `${said[1]} You have tried every word.`];
        }
        if (S.pref('readAloud', false)) S.speak(sentence(false));
      }
      S.sfx('tap'); paint(); ctx.changed();
    });
    paint();
    return {
      speak: () => rows.map((R) => R.opts.map((o) => label(R.r, o)).join(', ')).join('. '),
      ready: () => (free ? true : explore ? tried.size >= words.length : !!st.word),
      check() {
        if (free || explore) return { ok: true };
        const wd = st.word;
        if (target.includes(wd)) { mark = 'right'; said = [`Betul: ${sentence(false)}`, masa ? 'The word fits the picture.' : 'This doing word fits the picture.']; paint(); return { ok: true }; }
        mark = 'wrong'; paint();
        let msg;
        if (masa) msg = g('Lihat gambar. Adakah dia belum mula, sedang membuatnya, atau sudah selesai?', 'Look at the picture. Has it not started, is it happening now, or is it finished?');
        else if (!ACTS[wd]) msg = g(`${cap(wd)} ialah kata nama. Ia tidak memberitahu apa yang ${st.who} buat.`, `${cap(wd)} is a naming word. It does not tell what ${st.who} does.`);
        else if (cfg.notes && cfg.notes[wd]) msg = cfg.notes[wd];
        else if (st.place) msg = g(`${cap(wd)} ialah kata kerja, tetapi lihat tempat dalam gambar. Adakah kita ${wd} ${PLACES[st.place].say}?`, `${cap(wd)} is a doing word, but look at the place in the picture. Do we ${ACTS[wd].en[1]} ${PLACES[st.place].en}?`);
        else msg = g(`${cap(wd)} ialah kata kerja, tetapi adakah ia sesuai dengan gambar?`, `${cap(wd)} is a doing word, but does it fit the picture?`);
        return { ok: false, msg };
      },
      retry() { if (mark === 'wrong') st.word = null; mark = ''; said = null; paint(); },
      reveal() {
        if (free) return;
        if (explore) { words.forEach((x) => tried.add(x)); st.word = words[0]; said = ['Setiap perkataan membuat gambar yang lain.', 'Every word makes a different picture.']; }
        else { st.word = target[0]; mark = 'right'; said = [`Inilah jawapannya: ${sentence(false)}`, 'Here is the answer.']; }
        paint();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- pictures used below ---------- */
  const BACA_P = pic('krj-baca', 'Siti membaca buku di rumah.');
  const MINUM_P = pic('krj-minum', 'Adik minum susu dari cawan.');
  const BASIKAL_P = pic('krj-basikal', 'Ali menunggang basikal di taman.');
  const MASAK_P = pic('krj-masak', 'Emak memasak nasi di dapur.');
  const NYANYI_P = pic('krj-nyanyi', 'Siti menyanyi di dalam kelas.');
  const TENDANG_P = pic('krj-tendang', 'Ali menendang bola di taman permainan.');
  const LUKIS_P = pic('krj-lukis', 'Siti melukis gambar di sekolah.');
  const LARI_P = pic('krj-lari', 'Ali berlari di taman permainan.');
  const TEPI_P = pic('krj-tepi', 'Ali berdiri di tepi kolam renang. Tangannya ke atas. Dia belum masuk ke dalam air.');
  const RENANG_P = pic('krj-renang', 'Ali berenang di dalam kolam renang.');
  const GELAS_P = pic('krj-gelas', 'Adik tersenyum. Gelas di atas meja kosong.');
  const PINGGAN_P = pic('krj-pinggan', 'Ali tersenyum. Pinggannya kosong.');
  const HAIWAN_P = pic('krj-haiwan', 'Seekor kucing tidur di atas tikar. Seekor burung terbang.');
  const IKAN_P = pic('krj-ikan', 'Seekor ikan di dalam air.');
  const BURUNG_P = pic('krj-burung', 'Dua ekor burung terbang di langit.');
  const KUCING_P = pic('krj-kucing', 'Seekor kucing minum susu dari mangkuk.');

  window.Studio.topic({
    id: 'b-kerja', subject: 'malay', title: 'Kata kerja',
    unit: 'Tatabahasa',
    blurb: g('Kenali kata kerja seperti makan, berlari dan menulis. Cari kata kerja dalam ayat, pilih kata kerja yang sesuai dengan gambar, dan gunakan akan, sedang dan sudah.',
      'Meet doing words. Find them in sentences, choose the one that fits a picture, and use akan, sedang and sudah.'),
    badge: { name: 'Pencari kata kerja', glyph: 'step' },
    lessons: [
      {
        id: 'buat', title: 'Apa yang dia buat?', mins: 5,
        goal: g('Kenali kata kerja dan pilih kata kerja yang sesuai dengan gambar.', 'Know doing words, and choose the doing word that fits a picture.'),
        screens: [
          { type: 'widget', text: g('Setiap perkataan di bawah membuat Ali melakukan sesuatu.', 'Each word below makes Ali do something.'),
            ask: g('Tekan setiap perkataan. Lihat apa yang Ali buat.', 'Tap each word. Watch what Ali does.'),
            widget: { type: 'krj-aksi', who: 'Ali', words: ['berlari', 'tidur', 'makan', 'menyanyi'] },
            hint: g('Tekan keempat perkataan itu.', 'Tap all four words.'),
            why: g('Berlari, tidur, makan, menyanyi: setiap perkataan memberitahu apa yang Ali buat.', 'Each word tells what Ali does.') },
          { type: 'say', title: 'Kata kerja', fig: chips(['berlari', 'tidur', 'makan', 'menyanyi']),
            text: g(`Perkataan ini ialah ${term('kata kerja')}. Kata kerja memberitahu apa yang seseorang buat.`, 'These words are doing words. A doing word tells what someone does.') },
          { type: 'choice', fig: BACA_P, ask: g('Apakah yang Siti buat?', 'What is Siti doing?'),
            options: ['membaca', 'buku', 'menulis'], answer: 0, cols: true,
            wrong: { 1: g('Buku ialah benda, iaitu kata nama. Apakah yang Siti buat dengan buku itu?', 'A book is a thing, a naming word. What is Siti doing with the book?'),
              2: g('Menulis ialah kata kerja juga. Adakah Siti memegang pensel?', 'Menulis (writes) is a doing word too. Is Siti holding a pencil?') },
            hint: g('Lihat tangan dan mata Siti.', 'Look at Siti’s hands and eyes.'),
            why: g('Siti membaca buku. Membaca ialah kata kerja.', 'Siti is reading a book. Membaca (reads) is the doing word.') },
          { type: 'fill', fig: MINUM_P, ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Adik {0} susu.', bank: ['minum', 'makan', 'cawan'], answers: ['minum'],
            wrong: { makan: g('Kita makan nasi dan roti. Apakah yang kita buat dengan susu?', 'We eat rice and bread. What do we do with milk?'),
              cawan: g('Cawan ialah benda, iaitu kata nama. Apakah yang adik buat?', 'A cup is a thing, a naming word. What is Adik doing?') },
            hint: g('Lihat cawan di mulut adik.', 'Look at the cup at Adik’s mouth.'),
            why: g('“Adik minum susu.” Minum ialah kata kerja.', 'Adik drinks milk. Minum (drinks) is the doing word.') },
          { type: 'say', title: 'Haiwan juga', fig: HAIWAN_P,
            text: g('Haiwan juga membuat sesuatu. Kucing tidur. Burung terbang. Tidur dan terbang ialah kata kerja.', 'Animals do things too. The cat sleeps. The bird flies. Tidur and terbang are doing words.') },
          { type: 'choice', fig: IKAN_P, ask: g('Apakah yang ikan itu buat?', 'What is the fish doing?'),
            options: ['berenang', 'terbang', 'air'], answer: 0, cols: true,
            wrong: { 1: g('Terbang ialah kata kerja, tetapi lihat gambar. Adakah ikan itu di langit?', 'Terbang (flies) is a doing word, but look at the picture. Is the fish in the sky?'),
              2: g('Air ialah benda, iaitu kata nama. Apakah yang ikan itu buat di dalam air?', 'Water is a thing, a naming word. What is the fish doing in the water?') },
            hint: g('Ikan itu di dalam air. Bagaimanakah ia bergerak?', 'The fish is in the water. How does it move?'),
            why: g('Ikan itu berenang. Berenang ialah kata kerja.', 'The fish swims. Berenang (swims) is the doing word.') },
          { type: 'choice', fig: BASIKAL_P, text: g('Ini Ali di taman.', 'This is Ali in the park.'),
            ask: g('“Ali … basikal.” Kata kerja manakah yang sesuai dengan gambar?', '“Ali … a bicycle.” Which doing word fits the picture?'),
            options: ['menunggang', 'berenang', 'berlari'], answer: 0,
            wrong: { 1: g('Berenang ialah kata kerja, tetapi lihat gambar. Adakah Ali di dalam air?', 'Berenang (swims) is a doing word, but look at the picture. Is Ali in the water?'),
              2: g('Berlari ialah kata kerja, tetapi lihat kaki Ali. Adakah kakinya di atas tanah?', 'Berlari (runs) is a doing word, but look at Ali’s feet. Are they on the ground?') },
            hint: g('Semua pilihan ialah kata kerja. Yang manakah sama dengan gambar?', 'All the choices are doing words. Which one matches the picture?'),
            why: g('“Ali menunggang basikal.” Menunggang sesuai dengan gambar.', 'Ali rides a bicycle. Menunggang (rides) fits the picture.') },
          { type: 'widget', fig: MASAK_P, ask: g('Lihat gambar. Bina ayat tentang emak.', 'Look at the picture. Build a sentence about Mum.'),
            widget: { type: 'build', words: ['Emak', 'memasak', 'nasi', '.'], extra: ['periuk'],
              hint: g('Siapa? Apakah yang emak buat?', 'Who? What is Mum doing?'),
              wrong: { periuk: g('Periuk ialah benda, iaitu kata nama. Apakah yang emak buat?', 'A pot is a thing, a naming word. What is Mum doing?') } },
            why: g('“Emak memasak nasi.” Memasak ialah kata kerja.', 'Mum cooks rice. Memasak (cooks) is the doing word.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'), starter: 'Saya',
            ask: g('Apakah yang kamu buat pada waktu pagi? Lengkapkan ayat dengan kata kerja.', 'What do you do in the morning? Finish the sentence with a doing word.'),
            min: 1, short: g('Tambahkan kata kerja. Apakah yang kamu buat?', 'Add a doing word. What do you do?'),
            example: 'Saya makan roti.',
            hint: g('Fikirkan pagi kamu. Apakah yang kamu buat selepas bangun?', 'Think about your morning. What do you do after you wake up?'),
            why: g('Ayat kamu ada kata kerja. Ia memberitahu apa yang kamu buat.', 'Your sentence has a doing word. It tells what you do.') },
        ],
        takeaways: [
          g('Kata kerja memberitahu apa yang seseorang buat: makan, minum, membaca.', 'A doing word tells what someone does.'),
          g('Haiwan juga membuat sesuatu: ikan berenang, burung terbang.', 'Animals do things too: fish swim, birds fly.'),
          g('Pilih kata kerja yang sesuai dengan gambar.', 'Choose the doing word that fits the picture.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah kata kerja? Berikan satu contoh.', 'In your own words: what is a doing word? Give one example.'),
          ref: g('Kata kerja memberitahu apa yang seseorang atau haiwan buat. Contohnya, ikan berenang.', 'A doing word tells what a person or an animal does. For example, fish swim.') },
      },
      {
        id: 'tempat', title: 'Di rumah dan di sekolah', mins: 5,
        goal: g('Pilih kata kerja yang sesuai dengan tempat: di rumah, di sekolah dan di taman permainan.', 'Choose doing words that fit the place: at home, at school and at the playground.'),
        screens: [
          { type: 'widget', text: g('Ali di dalam kelas.', 'Ali is in the classroom.'),
            ask: g('Pilih kata kerja yang sesuai dengan tempat ini.', 'Choose the doing word that fits this place.'),
            widget: { type: 'krj-aksi', who: 'Ali', place: 'sekolah', words: ['menulis', 'berenang', 'memasak', 'meja'], target: ['menulis'],
              notes: { berenang: g('Berenang ialah kata kerja, tetapi adakah kita berenang di dalam kelas?', 'Berenang (swims) is a doing word, but do we swim in a classroom?'),
                memasak: g('Memasak ialah kata kerja, tetapi kita memasak di dapur. Adakah ini dapur?', 'Memasak (cooks) is a doing word, but we cook in a kitchen. Is this a kitchen?') } },
            hint: g('Apakah yang murid buat di dalam kelas?', 'What do pupils do in a classroom?'),
            why: g('“Ali menulis di sekolah.” Kita menulis di dalam kelas.', 'Ali writes at school. We write in the classroom.') },
          { type: 'choice', fig: NYANYI_P, ask: g('Apakah yang Siti buat di sekolah?', 'What is Siti doing at school?'),
            options: ['menyanyi', 'melukis', 'lagu'], answer: 0, cols: true,
            wrong: { 1: g('Melukis ialah kata kerja juga. Adakah Siti memegang berus?', 'Melukis (paints) is a doing word too. Is Siti holding a brush?'),
              2: g('Lagu ialah kata nama. Apakah yang Siti buat dengan lagu itu?', 'A song is a naming word. What is Siti doing with the song?') },
            hint: g('Lihat mulut Siti dan tanda lagu di sebelahnya.', 'Look at Siti’s mouth and the music notes next to her.'),
            why: g('Siti menyanyi. Menyanyi ialah kata kerja.', 'Siti sings. Menyanyi (sings) is the doing word.') },
          { type: 'say', title: 'Di sekolah', fig: grid([['membaca', 'buku'], ['menulis', 'dengan pensel'], ['melukis', 'gambar'], ['menyanyi', 'lagu']]),
            text: g('Di sekolah, kita membaca, menulis, melukis dan menyanyi. Semuanya kata kerja.', 'At school we read, write, paint and sing. They are all doing words.') },
          { type: 'widget', text: g('Siti di taman permainan.', 'Siti is at the playground.'),
            ask: g('Pilih kata kerja yang sesuai dengan tempat ini.', 'Choose the doing word that fits this place.'),
            widget: { type: 'krj-aksi', who: 'Siti', place: 'taman', words: ['melompat', 'memasak', 'menulis', 'bola'], target: ['melompat'],
              notes: { memasak: g('Memasak ialah kata kerja, tetapi adakah kita memasak di taman permainan?', 'Memasak (cooks) is a doing word, but do we cook at a playground?'),
                menulis: g('Menulis ialah kata kerja. Kita selalu menulis di dalam kelas. Apakah yang kita buat di taman permainan?', 'Menulis (writes) is a doing word. We usually write in a classroom. What do we do at a playground?') } },
            hint: g('Apakah yang kamu buat di taman permainan?', 'What do you do at a playground?'),
            why: g('“Siti melompat di taman permainan.”', 'Siti jumps at the playground.') },
          { type: 'choice', fig: TENDANG_P, ask: g('“Ali … bola di taman permainan.” Pilih kata kerja.', '“Ali … the ball at the playground.” Choose the doing word.'),
            options: ['menendang', 'membaca', 'kasut'], answer: 0,
            wrong: { 1: g('Kita membaca buku, bukan bola. Lihat kaki Ali.', 'We read books, not balls. Look at Ali’s foot.'),
              2: g('Kasut ialah kata nama. Apakah yang Ali buat dengan bola itu?', 'A shoe is a naming word. What does Ali do to the ball?') },
            hint: g('Lihat kaki Ali dan bola itu.', 'Look at Ali’s foot and the ball.'),
            why: g('“Ali menendang bola di taman permainan.” Menendang ialah kata kerja.', 'Ali kicks the ball at the playground. Menendang (kicks) is the doing word.') },
          { type: 'fill', text: g('Sekarang kita di rumah.', 'Now we are at home.'), ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Emak {0} nasi di dapur. Adik {1} di atas katil.', bank: ['memasak', 'tidur', 'berenang'], answers: ['memasak', 'tidur'],
            wrong: { berenang: g('Berenang ialah kata kerja, tetapi adakah kita berenang di dapur atau di atas katil?', 'Berenang (swims) is a doing word, but do we swim in a kitchen or on a bed?'),
              tidur: g('Adakah kita tidur di dapur? Lihat tempat dalam ayat itu.', 'Do we sleep in the kitchen? Look at the place in the sentence.'),
              memasak: g('Adakah kita memasak di atas katil? Lihat tempat dalam ayat itu.', 'Do we cook on a bed? Look at the place in the sentence.') },
            hint: g('Lihat tempat dalam setiap ayat: dapur dan katil.', 'Look at the place in each sentence: the kitchen and the bed.'),
            why: g('Emak memasak di dapur. Adik tidur di atas katil.', 'Mum cooks in the kitchen. Adik sleeps on the bed.') },
          { type: 'fill', text: g('Baca cerita tentang hari Ali.', 'Read the story about Ali’s day.'), ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Pada waktu pagi, Ali {0} roti di rumah. Di sekolah, dia {1} buku. Pada waktu petang, dia {2} di taman permainan.',
            bank: ['makan', 'membaca', 'berlari', 'meja'], answers: ['makan', 'membaca', 'berlari'],
            wrong: { meja: g('Meja ialah kata nama. Setiap tempat kosong memerlukan kata kerja.', 'Meja (table) is a naming word. Each gap needs a doing word.'),
              makan: g('Kita makan roti. Adakah makan sesuai di tempat kosong itu?', 'We eat bread. Does makan fit in that gap?'),
              membaca: g('Kita membaca buku. Adakah membaca sesuai di tempat kosong itu?', 'We read books. Does membaca fit in that gap?'),
              berlari: g('Kita berlari dengan kaki. Bolehkah kita berlari roti atau berlari buku?', 'We run with our legs. Can we run bread or run a book?') },
            hint: g('Lihat perkataan selepas setiap tempat kosong.', 'Look at the word after each gap.'),
            why: g('Ali makan roti, membaca buku dan berlari di taman permainan.', 'Ali eats bread, reads a book and runs at the playground.') },
          { type: 'widget', fig: LUKIS_P, ask: g('Lihat gambar. Bina ayat tentang Siti.', 'Look at the picture. Build a sentence about Siti.'),
            widget: { type: 'build', words: ['Siti', 'melukis', 'gambar', 'di', 'sekolah', '.'], extra: ['berus'],
              hint: g('Siapa? Buat apa? Di mana?', 'Who? Doing what? Where?'),
              wrong: { berus: g('Berus ialah kata nama. Apakah yang Siti buat dengan berus itu?', 'A brush is a naming word. What is Siti doing with the brush?') } },
            why: g('“Siti melukis gambar di sekolah.” Melukis ialah kata kerja.', 'Siti paints a picture at school. Melukis (paints) is the doing word.') },
          { type: 'write', starter: 'Saya', ask: g('Apakah yang kamu buat di sekolah? Lengkapkan ayat.', 'What do you do at school? Finish the sentence.'),
            need: ['sekolah'], min: 2, short: g('Tambahkan kata kerja dan tempat.', 'Add a doing word and the place.'),
            example: 'Saya membaca buku di sekolah.',
            hint: g('Apakah yang kamu buat di dalam kelas? Akhiri dengan di sekolah.', 'What do you do in class? End with di sekolah.'),
            why: g('Ayat kamu memberitahu apa yang kamu buat di sekolah.', 'Your sentence tells what you do at school.') },
        ],
        takeaways: [
          g('Tempat membantu kita memilih kata kerja.', 'The place helps us choose the doing word.'),
          g('Di sekolah, kita membaca, menulis, melukis dan menyanyi.', 'At school we read, write, paint and sing.'),
          g('Di taman permainan, kita berlari, melompat dan menendang bola.', 'At the playground we run, jump and kick a ball.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah tempat membantu kamu memilih kata kerja?', 'In your own words: how does the place help you choose a doing word?'),
          ref: g('Saya lihat tempatnya dahulu. Di kolam renang, kita berenang. Di dapur, kita memasak.', 'I look at the place first. At a pool we swim. In a kitchen we cook.') },
      },
      {
        id: 'cari', title: 'Cari kata kerja', mins: 5,
        goal: g('Cari kata kerja dalam ayat. Bezakan kata kerja dengan kata nama.', 'Find the doing word in a sentence. Tell doing words from naming words.'),
        screens: [
          { type: 'widget', fig: MINUM_P, ask: g('Tekan kata kerja dalam ayat ini.', 'Tap the doing word in this sentence.'),
            widget: { type: 'mark', text: 'Adik minum susu.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Adik: g('Adik memberitahu siapa. Adik ialah kata nama. Apakah yang adik buat?', 'Adik tells who. It is a naming word. What does Adik do?'),
                susu: g('Susu ialah benda, iaitu kata nama. Apakah yang adik buat dengan susu?', 'Milk is a thing, a naming word. What does Adik do with the milk?') } },
            hint: g('Tanya: apakah yang adik buat?', 'Ask: what does Adik do?'),
            why: g('Minum ialah kata kerja. Ia memberitahu apa yang adik buat.', 'Minum (drinks) is the doing word. It tells what Adik does.') },
          { type: 'say', title: 'Tanya: buat apa?', fig: parts([['kata nama', 'Adik'], ['kata kerja', 'minum', true], ['kata nama', 'susu.']]),
            text: g('Untuk mencari kata kerja, tanya: apakah yang dia buat? Adik dan susu ialah kata nama.', 'To find the doing word, ask: what does he do? Adik and susu are naming words.') },
          { type: 'sort', ask: g('Kata nama atau kata kerja?', 'Naming word or doing word?'), bins: ['Kata nama', 'Kata kerja'],
            items: [['bola', 0], ['menendang', 1], ['buku', 0], ['membaca', 1], ['kucing', 0], ['tidur', 1]],
            hint: g('Bolehkah kamu membuatnya? Itu kata kerja. Bolehkah kamu melihat atau memegangnya? Itu kata nama.', 'Can you do it? It is a doing word. Can you see it or hold it? It is a naming word.'),
            why: g('Bola, buku dan kucing ialah kata nama. Menendang, membaca dan tidur ialah kata kerja.', 'Ball, book and cat are naming words. Kick, read and sleep are doing words.') },
          { type: 'widget', fig: BURUNG_P, ask: g('Tekan kata kerja.', 'Tap the doing word.'),
            widget: { type: 'mark', text: 'Burung terbang di langit.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Burung: g('Burung ialah haiwan, iaitu kata nama. Apakah yang burung buat?', 'A bird is an animal, a naming word. What does the bird do?'),
                di: g('Di memberitahu tempat. Ia bukan kata kerja.', 'Di tells a place. It is not a doing word.'),
                langit: g('Langit memberitahu tempat. Langit ialah kata nama.', 'Langit (sky) tells the place. It is a naming word.') } },
            hint: g('Tanya: apakah yang burung buat?', 'Ask: what does the bird do?'),
            why: g('Terbang ialah kata kerja. Ia memberitahu apa yang burung buat.', 'Terbang (flies) is the doing word. It tells what the bird does.') },
          { type: 'choice', fig: TENDANG_P, text: g('Ali menendang bola. Mira berkata, “Bola ialah kata kerja.”', 'Ali kicks the ball. Mira says, “Bola is the doing word.”'),
            ask: g('Betulkah Mira?', 'Is Mira right?'),
            options: ['Tidak. Menendang ialah kata kerja.', 'Ya. Bola ialah kata kerja.', 'Tidak. Ali ialah kata kerja.'], answer: 0,
            wrong: { 1: g('Bola ialah benda yang Ali tendang. Benda ialah kata nama. Apakah yang Ali buat?', 'The ball is the thing Ali kicks. A thing is a naming word. What does Ali do?'),
              2: g('Ali memberitahu siapa. Ali ialah kata nama. Apakah yang Ali buat?', 'Ali tells who. Ali is a naming word. What does Ali do?') },
            hint: g('Tanya: apakah yang Ali buat?', 'Ask: what does Ali do?'),
            why: g('Mira tidak betul. Bola ialah kata nama. Menendang memberitahu apa yang Ali buat, jadi menendang ialah kata kerja.', 'Mira is not right. Bola is a naming word. Menendang tells what Ali does, so it is the doing word.') },
          { type: 'widget', ask: g('Ayat ini ada dua kata kerja. Tekan dua perkataan itu.', 'This sentence has two doing words. Tap both.'),
            widget: { type: 'mark', text: 'Siti makan dan minum di kantin.', answers: [1, 3], what: 'kata kerja', whats: 'kata kerja',
              notes: { Siti: g('Siti memberitahu siapa. Siti ialah kata nama.', 'Siti tells who. It is a naming word.'),
                dan: g('Dan menyambung dua perkataan. Ia bukan kata kerja.', 'Dan (and) joins two words. It is not a doing word.'),
                di: g('Di memberitahu tempat. Ia bukan kata kerja.', 'Di tells a place. It is not a doing word.'),
                kantin: g('Kantin ialah tempat, iaitu kata nama.', 'The canteen is a place, a naming word.') } },
            hint: g('Siti membuat dua perkara. Apakah dua perkara itu?', 'Siti does two things. What are they?'),
            why: g('Makan dan minum ialah kata kerja. Siti makan, dan Siti minum.', 'Makan and minum are both doing words. Siti eats, and Siti drinks.') },
          { type: 'widget', text: g('Baca cerita pendek ini.', 'Read this short story.'), ask: g('Tekan semua kata kerja. Ada tiga.', 'Tap every doing word. There are three.'),
            widget: { type: 'mark', text: 'Ali bangun pagi. Dia mandi dan makan roti.', answers: [1, 4, 6], what: 'kata kerja', whats: 'kata kerja',
              notes: { Ali: g('Ali memberitahu siapa. Ali ialah kata nama.', 'Ali tells who. It is a naming word.'),
                pagi: g('Pagi memberitahu bila. Ia bukan kata kerja.', 'Pagi (morning) tells when. It is not a doing word.'),
                Dia: g('Dia ialah Ali. Dia bukan kata kerja.', 'Dia is Ali. It is not a doing word.'),
                dan: g('Dan menyambung dua perkataan. Ia bukan kata kerja.', 'Dan (and) joins two words. It is not a doing word.'),
                roti: g('Roti ialah makanan, iaitu kata nama.', 'Bread is food, a naming word.') } },
            hint: g('Untuk setiap ayat, tanya: apakah yang Ali buat?', 'For each sentence ask: what does Ali do?'),
            why: g('Bangun, mandi dan makan ialah kata kerja. Semuanya memberitahu apa yang Ali buat.', 'Bangun (wakes up), mandi (bathes) and makan (eats) are the doing words.') },
          { type: 'write', fig: KUCING_P, ask: g('Tulis satu ayat tentang kucing itu. Gunakan kata kerja.', 'Write one sentence about the cat. Use a doing word.'),
            min: 2, short: g('Tambahkan kata kerja. Apakah yang kucing itu buat?', 'Add a doing word. What is the cat doing?'),
            example: 'Kucing itu minum susu.',
            hint: g('Mulakan dengan kucing itu. Lihat mulut kucing dan mangkuk itu.', 'Start with kucing itu. Look at the cat’s mouth and the bowl.'),
            why: g('Ayat kamu memberitahu apa yang kucing itu buat.', 'Your sentence tells what the cat is doing.') },
        ],
        takeaways: [
          g('Untuk mencari kata kerja, tanya: apakah yang dia buat?', 'To find the doing word, ask: what does he or she do?'),
          g('Bola, buku dan kucing ialah kata nama, bukan kata kerja.', 'Ball, book and cat are naming words, not doing words.'),
          g('Satu ayat boleh ada dua kata kerja: Siti makan dan minum.', 'One sentence can have two doing words.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu mencari kata kerja dalam ayat?', 'In your own words: how do you find the doing word in a sentence?'),
          ref: g('Saya bertanya, apakah yang dia buat? Perkataan yang menjawab soalan itu ialah kata kerja. Contohnya, minum dalam ayat Adik minum susu.', 'I ask, what does he or she do? The word that answers is the doing word.') },
      },
      {
        id: 'masa', title: 'Akan, sedang dan sudah', mins: 5,
        goal: g('Gunakan akan, sedang dan sudah sebelum kata kerja.', 'Use akan, sedang and sudah before a doing word.'),
        screens: [
          { type: 'widget', text: g('Lihat pinggan Ali.', 'Look at Ali’s plate.'),
            ask: g('Tekan akan, sedang dan sudah. Lihat apa yang berubah.', 'Tap akan, sedang and sudah. Watch what changes.'),
            widget: { type: 'krj-aksi', mode: 'masa', who: 'Ali', act: 'makan' },
            hint: g('Tekan ketiga perkataan itu.', 'Tap all three words.'),
            why: g('Akan: belum makan. Sedang: makan sekarang. Sudah: selesai makan.', 'Akan: not eating yet. Sedang: eating now. Sudah: finished eating.') },
          { type: 'say', title: 'Akan, sedang, sudah', fig: grid([['akan', 'nanti, belum mula'], ['sedang', 'sekarang'], ['sudah', 'selesai']]),
            text: g('Akan, sedang dan sudah datang sebelum kata kerja. Ali akan makan. Ali sedang makan. Ali sudah makan.', 'Akan (will), sedang (is doing now) and sudah (has done) come before the doing word.') },
          { type: 'choice', fig: BACA_P, ask: g('“Siti … membaca buku.” Pilih perkataan yang betul.', '“Siti … reading a book.” Choose the right word.'),
            options: ['sedang', 'sudah', 'akan'], answer: 0, cols: true,
            wrong: { 1: g('Sudah bermaksud membaca itu selesai. Adakah Siti sudah menutup bukunya?', 'Sudah means the reading is finished. Has Siti closed her book?'),
              2: g('Akan bermaksud nanti. Adakah Siti belum mula membaca?', 'Akan means later. Has Siti not started reading yet?') },
            hint: g('Lihat gambar. Bilakah Siti membaca?', 'Look at the picture. When is Siti reading?'),
            why: g('“Siti sedang membaca buku.” Dia membaca sekarang.', 'Siti is reading a book. She is reading now.') },
          { type: 'fill', fig: GELAS_P, ask: g('Lihat gelas adik. Isi tempat kosong.', 'Look at Adik’s glass. Fill in the gap.'),
            template: 'Adik {0} minum air.', bank: ['sudah', 'sedang', 'akan'], answers: ['sudah'],
            wrong: { sedang: g('Sedang bermaksud dia minum sekarang. Adakah gelas itu di mulut adik?', 'Sedang means he is drinking now. Is the glass at Adik’s mouth?'),
              akan: g('Akan bermaksud nanti. Adakah masih ada air di dalam gelas itu?', 'Akan means later. Is there still water in the glass?') },
            hint: g('Adakah gelas itu penuh atau kosong?', 'Is the glass full or empty?'),
            why: g('“Adik sudah minum air.” Gelasnya kosong. Minum itu sudah selesai.', 'Adik has drunk the water. The glass is empty. The drinking is finished.') },
          { type: 'choice', fig: TEPI_P, ask: g('“Ali … berenang.” Pilih perkataan yang betul.', '“Ali … swim.” Choose the right word.'),
            options: ['akan', 'sedang', 'sudah'], answer: 0, cols: true,
            wrong: { 1: g('Sedang bermaksud dia berenang sekarang. Adakah Ali di dalam air?', 'Sedang means he is swimming now. Is Ali in the water?'),
              2: g('Sudah bermaksud berenang itu selesai. Adakah Ali sudah masuk ke dalam air?', 'Sudah means the swimming is finished. Has Ali been in the water yet?') },
            hint: g('Lihat Ali di tepi kolam. Di manakah dia sekarang?', 'Look at Ali at the edge of the pool. Where is he now?'),
            why: g('“Ali akan berenang.” Dia belum masuk ke dalam air. Dia berenang nanti.', 'Ali will swim. He is not in the water yet. He will swim soon.') },
          { type: 'fill', text: g('Perkataan sekarang dan esok juga memberitahu masa.', 'The words sekarang (now) and esok (tomorrow) tell the time too.'),
            ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Sekarang Ali {0} membaca buku. Esok dia {1} pergi ke taman.', bank: ['sedang', 'akan', 'sudah'], answers: ['sedang', 'akan'],
            wrong: { sudah: g('Sudah untuk sesuatu yang selesai. Lihat perkataan sekarang dan esok.', 'Sudah is for something finished. Look at the words sekarang and esok.'),
              akan: g('Akan untuk sesuatu yang belum berlaku. Lihat perkataan di awal ayat itu.', 'Akan is for something that has not happened yet. Look at the word at the start of that sentence.'),
              sedang: g('Sedang untuk sesuatu yang berlaku sekarang. Lihat perkataan di awal ayat itu.', 'Sedang is for something happening now. Look at the word at the start of that sentence.') },
            hint: g('Sekarang atau esok? Lihat perkataan di awal setiap ayat.', 'Now or tomorrow? Look at the word at the start of each sentence.'),
            why: g('Sekarang: sedang. Esok: akan. “Sekarang Ali sedang membaca buku. Esok dia akan pergi ke taman.”', 'Now goes with sedang. Tomorrow goes with akan.') },
          { type: 'choice', fig: RENANG_P, ask: g('Ayat manakah yang betul untuk gambar ini?', 'Which sentence is right for this picture?'),
            options: ['Ali sedang berenang.', 'Ali akan berenang.', 'Ali sudah berenang.'], answer: 0,
            wrong: { 1: g('Akan bermaksud nanti. Adakah Ali belum masuk ke dalam air?', 'Akan means later. Is Ali still out of the water?'),
              2: g('Sudah bermaksud berenang itu selesai. Adakah Ali sudah keluar dari kolam?', 'Sudah means the swimming is finished. Has Ali got out of the pool?') },
            hint: g('Lihat gambar. Di manakah Ali sekarang?', 'Look at the picture. Where is Ali now?'),
            why: g('Ali berenang sekarang, jadi kita menggunakan sedang: “Ali sedang berenang.”', 'Ali is swimming now, so we use sedang.') },
          { type: 'widget', fig: PINGGAN_P, ask: g('Lihat pinggan Ali. Bina ayat.', 'Look at Ali’s plate. Build a sentence.'),
            widget: { type: 'build', words: ['Ali', 'sudah', 'makan', 'nasi', '.'], extra: ['sedang'],
              hint: g('Sudah, sedang dan akan datang sebelum kata kerja.', 'Sudah, sedang and akan come before the doing word.'),
              wrong: { sedang: g('Sedang untuk sesuatu yang berlaku sekarang. Lihat pinggan Ali.', 'Sedang is for something happening now. Look at Ali’s plate.') } },
            why: g('“Ali sudah makan nasi.” Pinggannya kosong. Sudah datang sebelum kata kerja makan.', 'Ali has eaten the rice. His plate is empty. Sudah comes before the doing word makan.') },
          { type: 'write', starter: 'Esok saya', ask: g('Apakah yang akan kamu buat esok? Lengkapkan ayat dengan akan.', 'What will you do tomorrow? Finish the sentence with akan.'),
            need: ['akan'], min: 2, short: g('Tambahkan akan dan kata kerja.', 'Add akan and a doing word.'),
            example: 'Esok saya akan pergi ke sekolah.',
            hint: g('Mulakan dengan akan. Kemudian tulis kata kerja.', 'Start with akan. Then write a doing word.'),
            why: g('Akan memberitahu sesuatu yang kamu buat nanti.', 'Akan tells something you will do later.') },
        ],
        takeaways: [
          g('Akan: kita membuatnya nanti. Ali akan makan.', 'Akan: we will do it later.'),
          g('Sedang: kita membuatnya sekarang. Ali sedang makan.', 'Sedang: we are doing it now.'),
          g('Sudah: kita sudah selesai. Ali sudah makan.', 'Sudah: it is finished.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah beza sedang dan sudah?', 'In your own words: what is the difference between sedang and sudah?'),
          ref: g('Sedang untuk sesuatu yang berlaku sekarang. Sudah untuk sesuatu yang selesai. Contohnya, Ali sedang makan, kemudian Ali sudah makan.', 'Sedang is for something happening now. Sudah is for something finished.') },
      },
    ],
    keyIdeas: [
      { id: 'kerja', text: g('<b>Kata kerja</b> memberitahu apa yang seseorang atau haiwan buat: makan, menulis, berenang.', 'A doing word tells what a person or an animal does.'),
        say: g('Apakah tugas kata kerja?', 'What job does a doing word do?') },
      { id: 'nama', text: g('<b>Bola</b>, buku dan kucing ialah kata nama, bukan kata kerja. Kata kerja ialah sesuatu yang kita buat.', 'Ball, book and cat are naming words, not doing words. A doing word is something we do.'),
        say: g('Bola: kata nama atau kata kerja? Mengapa?', 'Bola: a naming word or a doing word? Why?') },
      { id: 'gambar', text: g('Pilih kata kerja yang <b>sesuai dengan gambar</b>: Ali menunggang basikal, bukan berenang.', 'Choose the doing word that fits the picture.'),
        say: g('Bagaimanakah kamu memilih kata kerja untuk gambar?', 'How do you choose a doing word for a picture?'), fig: BASIKAL_P },
      { id: 'tempat', text: g('<b>Tempat</b> membantu kita memilih: kita menulis di sekolah dan berenang di kolam renang.', 'The place helps us choose: we write at school and swim at the pool.'),
        say: g('Apakah yang kamu buat di sekolah?', 'What do you do at school?') },
      { id: 'cari', text: g('Untuk <b>mencari kata kerja</b>, tanya: apakah yang dia buat?', 'To find the doing word, ask: what does he or she do?'),
        say: g('Bagaimanakah kamu mencari kata kerja dalam ayat?', 'How do you find the doing word in a sentence?') },
      { id: 'masa', text: g('<b>Akan</b>: nanti. <b>Sedang</b>: sekarang. <b>Sudah</b>: selesai. Perkataan ini datang sebelum kata kerja.', 'Akan: later. Sedang: now. Sudah: finished. They come before the doing word.'),
        say: g('Bilakah kita menggunakan akan, sedang dan sudah?', 'When do we use akan, sedang and sudah?') },
    ],
    glossary: [
      { term: 'kata kerja', def: g('Perkataan yang memberitahu apa yang seseorang atau haiwan buat: makan, berlari, menulis.', 'A doing word (verb).') },
      { term: 'kata nama', def: g('Perkataan untuk orang, haiwan, benda atau tempat: Ali, kucing, bola, sekolah.', 'A naming word (noun).') },
      { term: 'akan', def: g('Kita membuatnya nanti: Saya akan tidur.', 'Will do it later.') },
      { term: 'sedang', def: g('Kita membuatnya sekarang: Adik sedang makan.', 'Is doing it now.') },
      { term: 'sudah', def: g('Kita sudah selesai membuatnya: Ali sudah makan.', 'Has done it; it is finished.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'buat', fig: LARI_P, ask: g('Apakah yang Ali buat?', 'What is Ali doing?'),
        options: ['berlari', 'tidur', 'kasut'], answer: 0, cols: true,
        why: g('Ali berlari. Berlari ialah kata kerja. Kasut ialah kata nama.', 'Ali runs. Berlari (runs) is the doing word. Kasut (shoe) is a naming word.') },
      { type: 'fill', lesson: 'buat', fig: BURUNG_P, ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: 'Burung itu {0} di langit.', bank: ['terbang', 'berenang', 'sayap'], answers: ['terbang'],
        why: g('Burung itu terbang. Terbang ialah kata kerja. Sayap ialah kata nama.', 'The birds fly. Terbang is the doing word. Sayap (wing) is a naming word.') },
      { type: 'choice', lesson: 'tempat', text: g('Amin di dalam kelas. Dia memegang pensel.', 'Amin is in the classroom. He is holding a pencil.'),
        ask: g('Apakah yang Amin buat?', 'What is Amin doing?'), options: ['menulis', 'berenang', 'pensel'], answer: 0, cols: true,
        why: g('Amin menulis di dalam kelas. Menulis ialah kata kerja. Pensel ialah kata nama.', 'Amin writes in the classroom. Menulis is the doing word. Pensel is a naming word.') },
      { type: 'fill', lesson: 'tempat', ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: 'Kami {0} di kolam renang.', bank: ['berenang', 'memasak', 'air'], answers: ['berenang'],
        why: g('Kami berenang di kolam renang. Berenang ialah kata kerja.', 'We swim at the swimming pool. Berenang is the doing word.') },
      { type: 'widget', lesson: 'cari', ask: g('Tekan kata kerja dalam ayat ini.', 'Tap the doing word in this sentence.'),
        widget: { type: 'mark', text: 'Kakak membaca buku cerita.', answers: [1], what: 'kata kerja', whats: 'kata kerja' },
        why: g('Membaca ialah kata kerja. Ia memberitahu apa yang kakak buat.', 'Membaca (reads) tells what Kakak does.') },
      { type: 'sort', lesson: 'cari', ask: g('Kata nama atau kata kerja?', 'Naming word or doing word?'), bins: ['Kata nama', 'Kata kerja'],
        items: [['meja', 0], ['menulis', 1], ['ikan', 0], ['berenang', 1], ['roti', 0], ['makan', 1]],
        why: g('Meja, ikan dan roti ialah kata nama. Menulis, berenang dan makan ialah kata kerja.', 'Table, fish and bread are naming words. Write, swim and eat are doing words.') },
      { type: 'choice', lesson: 'masa', fig: NYANYI_P, ask: g('“Siti … menyanyi.” Pilih perkataan yang betul.', '“Siti … singing.” Choose the right word.'),
        options: ['sedang', 'sudah', 'akan'], answer: 0, cols: true,
        why: g('Siti menyanyi sekarang, jadi kita menggunakan sedang: “Siti sedang menyanyi.”', 'Siti is singing now, so we use sedang.') },
      { type: 'choice', lesson: 'masa', ask: g('“Esok Ali … pergi ke sekolah.” Pilih perkataan yang betul.', '“Tomorrow Ali … go to school.” Choose the right word.'),
        options: ['akan', 'sudah', 'sedang'], answer: 0, cols: true,
        why: g('Esok belum tiba, jadi kita menggunakan akan: “Esok Ali akan pergi ke sekolah.”', 'Tomorrow has not come yet, so we use akan.') },
    ],
    explain: [
      { q: g('Ali berkata, bola ialah kata kerja dalam ayat ini: “Siti menendang bola.” Betulkah Ali? Mengapa?', 'Ali says bola is the doing word in this sentence: “Siti menendang bola.” Is Ali right? Why?'),
        points: [g('Ali tidak betul.', 'Ali is not right.'),
          g('Bola ialah benda, jadi bola ialah kata nama.', 'A ball is a thing, so bola is a naming word.'),
          g('Menendang memberitahu apa yang Siti buat, jadi menendang ialah kata kerja.', 'Menendang tells what Siti does, so it is the doing word.')],
        model: g('Ali tidak betul. Bola ialah benda, jadi bola ialah kata nama. Menendang ialah kata kerja kerana ia memberitahu apa yang Siti buat.',
          'Ali is not right. A ball is a thing, so bola is a naming word. Menendang is the doing word because it tells what Siti does.') },
      { q: g('Adik sedang makan nasi. Mira menulis, “Adik sudah makan nasi.” Mengapakah ayat Mira tidak betul?', 'Adik is eating rice now. Mira wrote, “Adik sudah makan nasi.” Why is Mira’s sentence not right?'),
        points: [g('Adik masih makan sekarang.', 'Adik is still eating now.'),
          g('Sedang untuk sesuatu yang berlaku sekarang.', 'Sedang is for something happening now.'),
          g('Sudah untuk sesuatu yang selesai.', 'Sudah is for something that is finished.')],
        model: g('Adik masih makan sekarang, jadi kita menggunakan sedang: “Adik sedang makan nasi.” Kita menggunakan sudah apabila makan itu selesai.',
          'Adik is still eating, so we use sedang. We use sudah when the eating is finished.') },
    ],
    simulate: [
      { title: 'Pentas kata kerja',
        intro: g('Pilih siapa, kata kerja dan tempat. Lihat gambar dan ayat berubah.', 'Choose who, a doing word and a place. Watch the picture and the sentence change.'),
        widget: { type: 'krj-aksi' },
        prompts: [g('Buat Siti berenang di kolam renang.', 'Make Siti swim at the swimming pool.'),
          g('Pilih bola. Apakah yang Ali buat sekarang?', 'Choose bola. What does Ali do now?'),
          g('Buat ayat yang lucu. Siapakah yang memasak di kolam renang?', 'Make a funny sentence. Who cooks at the swimming pool?')] },
      { title: 'Akan, sedang, sudah',
        intro: g('Pilih makan atau minum. Kemudian tekan akan, sedang atau sudah.', 'Choose makan or minum. Then tap akan, sedang or sudah.'),
        widget: { type: 'krj-aksi', mode: 'masa' },
        prompts: [g('Buat gambar untuk ayat ini: Siti sudah minum.', 'Make the picture for: Siti sudah minum.'),
          g('Tukar sudah kepada akan. Apakah yang berubah?', 'Change sudah to akan. What changes?'),
          g('Bilakah pinggan itu kosong?', 'When is the plate empty?')] },
      { title: 'Cari kata kerja',
        intro: g('Tekan kata kerja dalam setiap ayat.', 'Tap the doing words in each sentence.'),
        screens: [
          { type: 'widget', ask: g('Tekan kata kerja.', 'Tap the doing word.'),
            widget: { type: 'mark', text: 'Abang menyapu lantai.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Abang: g('Abang memberitahu siapa. Apakah yang abang buat?', 'Abang tells who. What does he do?'),
                lantai: g('Lantai ialah kata nama. Apakah yang abang buat pada lantai?', 'The floor is a naming word. What does Abang do to the floor?') } },
            why: g('Menyapu ialah kata kerja.', 'Menyapu (sweeps) is the doing word.') },
          { type: 'widget', ask: g('Tekan kata kerja.', 'Tap the doing word.'),
            widget: { type: 'mark', text: 'Kucing itu tidur di atas kerusi.', answers: [2], what: 'kata kerja', whats: 'kata kerja',
              notes: { Kucing: g('Kucing ialah haiwan, iaitu kata nama. Apakah yang kucing itu buat?', 'A cat is an animal, a naming word. What is the cat doing?'),
                itu: g('Itu menunjukkan kucing yang mana. Ia bukan kata kerja.', 'Itu (that) shows which cat. It is not a doing word.'),
                di: g('Di atas memberitahu tempat. Ia bukan kata kerja.', 'Di atas tells where. It is not a doing word.'),
                atas: g('Di atas memberitahu tempat. Ia bukan kata kerja.', 'Di atas tells where. It is not a doing word.'),
                kerusi: g('Kerusi ialah benda, iaitu kata nama.', 'A chair is a thing, a naming word.') } },
            why: g('Tidur ialah kata kerja. Ia memberitahu apa yang kucing itu buat.', 'Tidur (sleeps) is the doing word.') },
          { type: 'widget', ask: g('Tekan kata kerja.', 'Tap the doing word.'),
            widget: { type: 'mark', text: 'Emak memasak kari di dapur.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Emak: g('Emak memberitahu siapa. Apakah yang emak buat?', 'Emak tells who. What does Mum do?'),
                kari: g('Kari ialah makanan, iaitu kata nama.', 'Curry is food, a naming word.'),
                di: g('Di memberitahu tempat. Ia bukan kata kerja.', 'Di tells a place. It is not a doing word.'),
                dapur: g('Dapur ialah tempat, iaitu kata nama.', 'The kitchen is a place, a naming word.') } },
            why: g('Memasak ialah kata kerja.', 'Memasak (cooks) is the doing word.') },
          { type: 'widget', ask: g('Ada dua kata kerja. Tekan dua perkataan itu.', 'There are two doing words. Tap both.'),
            widget: { type: 'mark', text: 'Murid menulis dan membaca di kelas.', answers: [1, 3], what: 'kata kerja', whats: 'kata kerja',
              notes: { Murid: g('Murid memberitahu siapa. Murid ialah kata nama.', 'Murid (pupils) tells who. It is a naming word.'),
                dan: g('Dan menyambung dua perkataan. Ia bukan kata kerja.', 'Dan (and) joins two words. It is not a doing word.'),
                di: g('Di memberitahu tempat. Ia bukan kata kerja.', 'Di tells a place. It is not a doing word.'),
                kelas: g('Kelas ialah tempat, iaitu kata nama.', 'A classroom is a place, a naming word.') } },
            why: g('Menulis dan membaca ialah kata kerja.', 'Menulis and membaca are the doing words.') },
          { type: 'widget', ask: g('Tekan kata kerja.', 'Tap the doing word.'),
            widget: { type: 'mark', text: 'Ikan berenang di dalam kolam.', answers: [1], what: 'kata kerja', whats: 'kata kerja',
              notes: { Ikan: g('Ikan ialah haiwan, iaitu kata nama. Apakah yang ikan buat?', 'A fish is an animal, a naming word. What does the fish do?'),
                di: g('Di dalam memberitahu tempat. Ia bukan kata kerja.', 'Di dalam tells where. It is not a doing word.'),
                dalam: g('Di dalam memberitahu tempat. Ia bukan kata kerja.', 'Di dalam tells where. It is not a doing word.'),
                kolam: g('Kolam ialah tempat, iaitu kata nama.', 'A pond is a place, a naming word.') } },
            why: g('Berenang ialah kata kerja.', 'Berenang (swims) is the doing word.') },
        ] },
    ],
  });
})();
