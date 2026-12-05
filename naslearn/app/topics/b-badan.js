/* NasLearn · Malay · Anggota badan dan pancaindera (Primary 2 kosa kata)
   Body parts (kepala, rambut, muka, mata, telinga, hidung, mulut, gigi, lidah,
   leher, bahu, badan, perut, tangan, jari, kaki, lutut) and the five senses
   (pancaindera): mata untuk melihat, telinga untuk mendengar, hidung untuk
   menghidu, lidah untuk merasa, kulit untuk menyentuh. Tangan is the whole arm
   and hand, kaki the whole leg and foot, as in everyday Malay. Sentences: Saya
   mendengar loceng dengan telinga. Care of the body: gosok gigi, cuci tangan.
   Every instruction, hint and reason is in simple standard Malay with an English
   help line (.gloss) that the Malay voice skips.
   Topic-local, all prefixed bdn:
     bdn-badan  a drawn child in three views: muka (the face), mulut (inside the
                mouth), badan (the whole body). find: '<part>' (marked: tap the
                named part; a wrong tap shows the name of what was tapped);
                explore: n (tap n different parts to see their names);
                free (Play tab: tap a part for its name and what it does, with
                buttons to change the view); static, labels, mark, q (pictures).
   and drawn scenes (bdn-*) for the pic widget. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const f1 = (n) => Math.round(n * 10) / 10;

  S.css('b-badan', `
.bdn{display:grid;gap:10px;justify-items:center;width:100%}
.bdn-svg{width:100%;height:auto;margin:0 auto}
.bdn-p{outline:none}
.bdn.live .bdn-p{cursor:pointer}
.bdn.lock .bdn-p{cursor:default}
.pic-svg .bdn-hit{fill:transparent;stroke:transparent;stroke-width:3;pointer-events:all;transition:fill .15s,stroke .15s}
.pic-svg .bdn-hit.ln{pointer-events:stroke}
.bdn.live:not(.lock) .bdn-p:hover .bdn-hit{fill:color-mix(in srgb,var(--subj) 9%,transparent);stroke:color-mix(in srgb,var(--subj) 9%,transparent)}
.bdn-p:focus-visible .bdn-hit{stroke:color-mix(in srgb,var(--subj) 55%,transparent)}
.pic-svg .bdn-p.on .bdn-hit,.pic-svg .bdn-p.mark .bdn-hit{fill:color-mix(in srgb,var(--subj) 24%,transparent);stroke:color-mix(in srgb,var(--subj) 24%,transparent)}
.pic-svg .bdn-p.good .bdn-hit{fill:color-mix(in srgb,var(--ok) 26%,transparent);stroke:color-mix(in srgb,var(--ok) 26%,transparent)}
.pic-svg .bdn-p.bad .bdn-hit{fill:color-mix(in srgb,var(--shu) 22%,transparent);stroke:color-mix(in srgb,var(--shu) 22%,transparent)}
.pic-svg .bdn-hit.ln{fill:none!important}
.pic-svg .bdn-tag rect{fill:var(--paper);stroke:var(--subj);stroke-width:1.6}
.pic-svg .bdn-tag text{font:700 16px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.pic-svg .bdn-tag.q text{fill:var(--subj);font-size:18px}
.pic-svg .bdn-tag path{fill:none;stroke:var(--subj);stroke-width:1.6;stroke-linecap:round}
.pic-svg .bdn-tag circle{fill:var(--subj)}
.bdn-tags{pointer-events:none}
.pic-svg .bdn-lip{fill:color-mix(in srgb,var(--shu) 48%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .bdn-cav{fill:light-dark(color-mix(in srgb,var(--shu) 38%,var(--ink)),color-mix(in srgb,var(--shu) 22%,var(--bg)))}
.pic-svg .bdn-tongue{fill:light-dark(color-mix(in srgb,var(--shu) 30%,var(--paper)),color-mix(in srgb,var(--shu) 50%,var(--ink2)));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .bdn-cream{fill:color-mix(in srgb,var(--shu) 22%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .bdn-cheek{fill:color-mix(in srgb,var(--shu) 20%,transparent)}
.pic-svg .bdn-l0{fill:none;stroke:var(--ink2);stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bdn-l1{fill:none;stroke:var(--paper);stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bdn-brow{fill:none;stroke:var(--subj);stroke-width:4;stroke-linecap:round}
.pic-svg .bdn-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .bdn-big{font:700 17px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .bdn-smell{fill:none;stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round}
.pic-svg .bdn-snd{fill:none;stroke:var(--subj);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bdn-water{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:4 4}
.pic-svg .bdn-arc{fill:none;stroke-width:11}
.bdn-say{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:grid;place-items:center;max-width:36ch}
.bdn-views{display:flex;gap:8px;justify-content:center;width:100%}
.bdn-views button{appearance:none;flex:1 1 0;max-width:130px;min-height:48px;padding:0 6px;border-radius:10px;border:1.5px solid var(--line2);border-bottom-width:3px;background:var(--paper);font:700 17px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.bdn-views button:active{transform:translateY(2px)}
.bdn-views button[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
`);

  /* ---------- the parts: English help, and what each does (Play tab) ---------- */
  const PARTS = {
    kepala: { en: 'the head', job: ['Kepala ada di atas badan.', 'The head is at the top of the body.'] },
    rambut: { en: 'the hair', job: ['Rambut tumbuh di atas kepala.', 'Hair grows on the head.'] },
    muka: { en: 'the face', job: ['Pada muka ada mata, hidung dan mulut.', 'The eyes, nose and mouth are on the face.'] },
    mata: { en: 'the eyes', pl: true, job: ['Kita melihat dengan mata.', 'We see with our eyes.'] },
    telinga: { en: 'the ears', pl: true, job: ['Kita mendengar dengan telinga.', 'We hear with our ears.'] },
    hidung: { en: 'the nose', job: ['Kita menghidu bau dengan hidung.', 'We smell with our nose.'] },
    mulut: { en: 'the mouth', job: ['Kita makan dan bercakap dengan mulut.', 'We eat and talk with our mouth.'] },
    gigi: { en: 'the teeth', pl: true, job: ['Kita mengunyah makanan dengan gigi.', 'We chew food with our teeth.'] },
    lidah: { en: 'the tongue', job: ['Kita merasa makanan dengan lidah.', 'We taste food with our tongue.'] },
    leher: { en: 'the neck', job: ['Leher ada di antara kepala dan badan.', 'The neck is between the head and the body.'] },
    bahu: { en: 'the shoulders', pl: true, job: ['Ada dua bahu, di kiri dan kanan leher.', 'There are two shoulders, one on each side of the neck.'] },
    badan: { en: 'the body', job: ['Kulit menutupi seluruh badan kita.', 'Skin covers our whole body.'] },
    perut: { en: 'the tummy', job: ['Apabila kita lapar, perut berbunyi.', 'When we are hungry, the tummy rumbles.'] },
    tangan: { en: 'the arm and hand', job: ['Tangan bermula dari bahu hingga ke jari.', 'Tangan runs from the shoulder to the fingers.'] },
    jari: { en: 'the fingers', pl: true, job: ['Ada lima jari pada sebelah tangan.', 'One hand has five fingers.'] },
    kaki: { en: 'the leg and foot', job: ['Kita berdiri dan berjalan dengan kaki.', 'We stand and walk on our legs and feet.'] },
    lutut: { en: 'the knees', pl: true, job: ['Kaki kita boleh bengkok di lutut.', 'Our legs bend at the knees.'] },
  };
  const thisIs = (P) => `${P.pl ? 'These are' : 'This is'} ${P.en}.`;
  const thatIs = (P) => `${P.pl ? 'Those are' : 'That is'} ${P.en}.`;
  const NUM = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima'];

  /* ---------- drawing helpers ---------- */
  const at = (p, r, a) => [f1(p[0] + r * Math.cos((a * Math.PI) / 180)), f1(p[1] + r * Math.sin((a * Math.PI) / 180))];
  const ln = (a, b) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  /** A limb drawn as an outlined stroke: ink outside, paper inside. */
  const limb = (d, w) => `<path class="bdn-l0" style="stroke-width:${w}" d="${d}"/><path class="bdn-l1" style="stroke-width:${f1(w - 4.4)}" d="${d}"/>`;
  /** An arm from shoulder s to wrist w; side 1 on the left of the picture, −1 on the right. */
  const arm = (s, w, side) => {
    const dx = w[0] - s[0], dy = w[1] - s[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L];
    const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
    const P = [f1(w[0] + 8 * u[0]), f1(w[1] + 8 * u[1])];
    const fing = [[-30, 23], [-10, 27], [10, 26], [30, 22], [62, 19]].map(([d, len]) => ln(at(P, 8, a + d * side), at(P, len, a + d * side))).join('');
    return { s, w, P, fing, jc: [f1(P[0] + 15 * u[0]), f1(P[1] + 15 * u[1])] };
  };

  /* ---------- the three views ----------
     art: the drawing; hits: touch areas in order, later ones on top (a part may
     appear twice); tags: part → [label x, label y, pointer x, pointer y]. */
  const eye = (x, y) => `<ellipse class="paper" cx="${x}" cy="${y}" rx="17" ry="12"/><circle class="dot" cx="${x}" cy="${y}" r="7.5"/><circle class="paper" style="stroke:none" cx="${x + 2.5}" cy="${y - 2.5}" r="2.2"/>`;
  const HAIR = 'M80 134C70 74 108 30 170 30S270 74 260 134C252 108 240 92 222 84C196 98 150 100 118 82C100 92 86 110 80 134Z';
  const LIPS = 'M56 66C100 46 140 54 170 60C200 54 240 46 284 66C272 152 222 184 170 184S68 152 56 66Z';
  const CAV = 'M76 74C120 64 220 64 264 74C254 140 216 168 170 168S86 140 76 74Z';
  const ARMS = [arm([136, 136], [86, 214], 1), arm([204, 136], [254, 214], -1)];
  const LEGS = [[[150, 226], [148, 316]], [[190, 226], [192, 316]]];

  const VIEWS = {
    muka: {
      name: 'Muka', en: 'the face', w: 340, h: 262, max: 360,
      alt: 'Muka seorang budak dengan rambut, telinga, mata, hidung dan mulut.',
      art: () => '<rect class="paper" x="148" y="226" width="44" height="40"/>'
        + '<path class="fill" d="M66 266C76 248 110 240 148 240L170 254L192 240C230 240 264 248 274 266Z"/>'
        + '<ellipse class="paper" cx="74" cy="148" rx="16" ry="25"/><path class="ink" d="M71 136q-6 12 2 24"/>'
        + '<ellipse class="paper" cx="266" cy="148" rx="16" ry="25"/><path class="ink" d="M269 136q6 12 -2 24"/>'
        + '<ellipse class="paper" cx="170" cy="140" rx="92" ry="104"/>'
        + `<path class="dye" d="${HAIR}"/>`
        + '<circle class="bdn-cheek" cx="112" cy="186" r="13"/><circle class="bdn-cheek" cx="228" cy="186" r="13"/>'
        + '<path class="bdn-brow" d="M112 108q20-10 40 0M188 108q20-10 40 0"/>'
        + eye(132, 132) + eye(208, 132)
        + '<path class="paper" d="M170 146C162 164 156 174 162 180Q170 185 178 180C184 174 178 164 170 146Z"/><circle class="dot" cx="164" cy="178" r="2"/><circle class="dot" cx="176" cy="178" r="2"/>'
        + '<path class="bdn-lip" d="M138 204Q170 236 202 204Q170 216 138 204Z"/>',
      hits: [
        ['muka', '<ellipse class="bdn-hit" cx="170" cy="140" rx="92" ry="104"/>'],
        ['rambut', `<path class="bdn-hit" style="stroke-width:8" d="${HAIR}"/>`],
        ['telinga', '<ellipse class="bdn-hit" cx="68" cy="148" rx="25" ry="33"/><ellipse class="bdn-hit" cx="272" cy="148" rx="25" ry="33"/>'],
        ['mata', '<ellipse class="bdn-hit" cx="132" cy="130" rx="30" ry="25"/><ellipse class="bdn-hit" cx="208" cy="130" rx="30" ry="25"/>'],
        ['hidung', '<ellipse class="bdn-hit" cx="170" cy="168" rx="25" ry="25"/>'],
        ['mulut', '<ellipse class="bdn-hit" cx="170" cy="214" rx="42" ry="24"/>'],
      ],
      tags: { rambut: [46, 40, 100, 64], telinga: [48, 206, 68, 170], mata: [298, 70, 222, 122], hidung: [298, 212, 182, 172], mulut: [62, 248, 142, 212], muka: [286, 248, 230, 206] },
    },
    mulut: {
      name: 'Mulut', en: 'the mouth', w: 340, h: 210, max: 380,
      alt: 'Mulut yang terbuka. Di dalamnya ada gigi dan lidah.',
      art: (id) => `<defs><clipPath id="${id}"><path d="${CAV}"/></clipPath></defs>`
        + '<path class="paper" d="M20 -4H320V40C320 150 252 206 170 206S20 150 20 40Z"/>'
        + '<path class="paper" d="M140 -4C138 16 154 26 170 24C186 26 202 16 200 -4"/>'
        + '<ellipse class="dot" cx="160" cy="14" rx="5" ry="3"/><ellipse class="dot" cx="180" cy="14" rx="5" ry="3"/>'
        + '<circle class="bdn-cheek" cx="62" cy="96" r="16"/><circle class="bdn-cheek" cx="278" cy="96" r="16"/>'
        + `<path class="bdn-lip" d="${LIPS}"/><path class="bdn-cav" d="${CAV}"/>`
        + `<g clip-path="url(#${id})"><path class="paper" d="M60 56H280V96C230 90 110 90 60 96Z"/>`
        + '<path class="ink" style="stroke-width:1.6;opacity:.55" d="M104 64V92M126 64V91M148 64V90M170 64V90M192 64V90M214 64V91M236 64V92"/>'
        + '<ellipse class="bdn-tongue" cx="170" cy="160" rx="66" ry="36"/><path class="ink" style="opacity:.5" d="M170 132V154"/></g>'
        + `<path class="ink" d="${CAV}"/>`,
      hits: [
        ['mulut', `<path class="bdn-hit" d="${LIPS}"/>`],
        ['gigi', '<path class="bdn-hit" style="stroke-width:14" d="M80 66H260V102C222 96 118 96 80 102Z"/>'],
        ['lidah', '<ellipse class="bdn-hit" cx="170" cy="146" rx="64" ry="26"/>'],
      ],
      tags: { mulut: [52, 190, 86, 142], gigi: [298, 32, 236, 80], lidah: [296, 186, 220, 158] },
    },
    badan: {
      name: 'Badan', en: 'the body', w: 340, h: 338, max: 360,
      alt: 'Seorang budak berdiri. Kita nampak kepala, leher, bahu, badan, perut, tangan, jari, kaki dan lutut.',
      art: () => LEGS.map(([a, b]) => limb(ln(a, b), 21)).join('')
        + '<path class="dot" d="M132 326Q132 312 147 312Q160 312 162 326Z"/><path class="dot" d="M178 326Q180 312 193 312Q208 312 208 326Z"/>'
        + '<path class="ink" style="stroke-width:1.8;opacity:.6" d="M142 272q6 4 12 0M186 272q6 4 12 0"/>'
        + ARMS.map((A) => limb(ln(A.s, A.w), 19) + limb(A.fing, 8.4) + `<circle class="paper" cx="${A.P[0]}" cy="${A.P[1]}" r="11"/>`).join('')
        + '<rect class="paper" x="160" y="70" width="20" height="50"/>'
        + '<path class="fill" d="M128 140C128 124 138 116 154 116H186C202 116 212 124 212 140V206H128Z"/>'
        + '<path class="dye" d="M126 200H214V232H176L170 216L164 232H126Z"/>'
        + '<circle class="paper" cx="140" cy="48" r="7"/><circle class="paper" cx="200" cy="48" r="7"/><circle class="paper" cx="170" cy="46" r="30"/>'
        + '<path class="dye" d="M140 42C140 22 154 10 170 10S200 22 200 42C192 32 182 28 170 28S148 32 140 42Z"/>'
        + '<circle class="dot" cx="160" cy="48" r="3"/><circle class="dot" cx="180" cy="48" r="3"/><path class="ink" d="M161 60q9 7 18 0"/>'
        + '<circle class="bdn-cheek" cx="152" cy="58" r="5"/><circle class="bdn-cheek" cx="188" cy="58" r="5"/>',
      hits: [
        ['badan', '<rect class="bdn-hit" x="128" y="116" width="84" height="90"/>'],
        ['perut', '<rect class="bdn-hit" x="144" y="152" width="52" height="50" rx="12"/>'],
        ['kaki', '<path class="bdn-hit ln" style="stroke-width:46" d="M150 208L148 332M190 208L192 332"/>'],
        ['lutut', '<circle class="bdn-hit" cx="149" cy="272" r="24"/><circle class="bdn-hit" cx="191" cy="272" r="24"/>'],
        ['tangan', `<path class="bdn-hit ln" style="stroke-width:38;stroke-linecap:round" d="${ARMS.map((A) => ln(A.s, A.w)).join('')}"/>`],
        ['jari', ARMS.map((A) => `<circle class="bdn-hit" cx="${A.jc[0]}" cy="${A.jc[1]}" r="25"/>`).join('')],
        ['tangan', ARMS.map((A) => `<circle class="bdn-hit" cx="${A.P[0]}" cy="${A.P[1]}" r="11"/>`).join('')],
        ['bahu', '<circle class="bdn-hit" cx="136" cy="128" r="24"/><circle class="bdn-hit" cx="204" cy="128" r="24"/>'],
        ['kepala', '<circle class="bdn-hit" cx="170" cy="44" r="36"/>'],
        ['leher', '<rect class="bdn-hit" x="146" y="76" width="48" height="46" rx="10"/>'],
      ],
      tags: { kepala: [74, 34, 140, 40], leher: [262, 98, 182, 98], bahu: [60, 108, 124, 124], badan: [170, 136, null], perut: [170, 182, null], tangan: [292, 164, 232, 176], jari: [36, 278, 66, 248], kaki: [92, 312, 138, 312], lutut: [264, 274, 204, 272] },
    },
  };
  /** A name tag with a pointer line from the part to the nearest edge of the tag. */
  const tagSvg = (V, p, text, q) => {
    const t = V.tags[p]; if (!t) return '';
    const [tx, ty, ax, ay] = t, w = Math.round(String(text).length * 9.4 + 18), h = 26, L = tx - w / 2, T = ty - h / 2;
    let pointer = '';
    if (ax != null) {
      const ex = Math.max(L, Math.min(L + w, ax)), ey = Math.max(T, Math.min(T + h, ay));
      pointer = `<path d="M${ax} ${ay}L${f1(ex)} ${f1(ey)}"/><circle cx="${ax}" cy="${ay}" r="2.6"/>`;
    }
    return `<g class="bdn-tag${q ? ' q' : ''}">${pointer}<rect x="${f1(L)}" y="${T}" width="${w}" height="${h}" rx="7"/><text x="${tx}" y="${ty + 1}">${text}</text></g>`;
  };
  const AGAIN = ['Baca soalan sekali lagi, kemudian cari bahagian itu.', 'Read the question again, then find that part.'];

  /* ---------- bdn-badan ----------
     cfg: view 'muka' | 'mulut' | 'badan'
          find '<part>' (marked), wrong { part: [ms, en] } (added after “Itu …”), again [ms, en]
          explore n (tap n different parts; their names stay on the picture)
          static, labels (true or a list), mark ('<part>' or a list: a glow), q (a “?” tag on the mark), alt
          free (Play tab): tap for the name and what the part does; buttons change the view. */
  S.widget('bdn-badan', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const still = !free && !!(ctx.figure || cfg.static);
    const find = !free && !still ? cfg.find || null : null;
    const explore = !free && !still && !find ? cfg.explore || 0 : 0;
    const live = free || !!find || !!explore;
    let view = VIEWS[cfg.view] ? cfg.view : 'badan';
    let sel = null, state = '', locked = false, groups = [];
    const seen = new Set();
    const marks = new Set([].concat(cfg.mark || []));
    const uid = 'bdnc' + Math.random().toString(36).slice(2, 8);
    const w = el('div', `bdn${live ? ' live' : ''}`);
    w.innerHTML = `<svg class="pic-svg bdn-svg"></svg>${live ? '<div class="bdn-say" aria-live="polite"></div>' : ''}`
      + (free ? `<div class="bdn-views" role="group" aria-label="Tukar gambar">${Object.keys(VIEWS).map((v) => `<button type="button" data-v="${v}" aria-pressed="false">${VIEWS[v].name}</button>`).join('')}</div>` : '');
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.bdn-say');
    const line = (ms, en) => { if (say) say.innerHTML = g(ms, en); };
    const sayIt = (ms, en) => { line(ms, en); if (say && S.pref('readAloud', false)) S.speak(ms); };
    const START = find ? ['Tekan satu bahagian pada gambar.', 'Tap one part of the picture.']
      : explore ? [`Tekan ${NUM[explore]} bahagian yang berlainan.`, `Tap ${explore} different parts.`]
        : ['Tekan satu bahagian. Baca namanya.', 'Tap a part. Read its name.'];

    function build() {
      const V = VIEWS[view];
      svg.setAttribute('viewBox', `0 0 ${V.w} ${V.h}`);
      svg.style.maxWidth = V.max + 'px';
      svg.setAttribute('role', live ? 'group' : 'img');
      svg.setAttribute('aria-label', cfg.alt || V.alt);
      const hits = V.hits.map(([p, h], i) => `<g class="bdn-p" data-p="${p}"${live ? ` role="button" tabindex="0" aria-pressed="false" aria-label="${find ? 'Bahagian ' + (i + 1) : p}"` : ''}>${h}</g>`).join('');
      svg.innerHTML = V.art(uid) + `<g class="bdn-hits">${hits}</g><g class="bdn-tags"></g>`;
      groups = [...svg.querySelectorAll('.bdn-p')];
      w.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === view)));
    }
    function paint() {
      const V = VIEWS[view];
      groups.forEach((gr) => {
        const p = gr.dataset.p;
        gr.classList.toggle('on', sel === p && !state);
        gr.classList.toggle('good', sel === p && state === 'good');
        gr.classList.toggle('bad', sel === p && state === 'bad');
        gr.classList.toggle('mark', marks.has(p));
        if (live) { gr.setAttribute('aria-pressed', String(sel === p)); gr.setAttribute('tabindex', locked ? '-1' : '0'); }
      });
      const labs = new Set(cfg.labels === true ? V.hits.map((h) => h[0]) : [].concat(cfg.labels || []));
      if (explore) seen.forEach((p) => labs.add(p));
      if (sel && (!find || state)) labs.add(sel);
      let out = Object.keys(V.tags).filter((p) => labs.has(p)).map((p) => tagSvg(V, p, p)).join('');
      if (cfg.q) marks.forEach((p) => { if (!labs.has(p)) out += tagSvg(V, p, '?', true); });
      svg.querySelector('.bdn-tags').innerHTML = out;
    }
    function pick(p) {
      if (locked || !PARTS[p]) return;
      sel = p; state = '';
      S.sfx('tap');
      const P = PARTS[p];
      if (find) sayIt('Bahagian itu bertanda. Tekan Check jika kamu pasti.', 'That part is marked. Press Check when you are sure.');
      else if (explore) {
        seen.add(p);
        const left = Math.max(0, explore - seen.size);
        sayIt(`Ini ${p}.${left ? ` Tekan ${NUM[left]} bahagian lagi.` : ' Tekan Check, atau tekan bahagian lain.'}`,
          `${thisIs(P)}${left ? ` Tap ${left} more ${left === 1 ? 'part' : 'parts'}.` : ' Press Check, or tap another part.'}`);
      } else sayIt(`Ini ${p}. ${P.job[0]}`, `${thisIs(P)} ${P.job[1]}`);
      paint(); ctx.changed();
    }
    if (live) {
      svg.addEventListener('click', (ev) => { const gr = ev.target.closest('.bdn-p'); if (gr) pick(gr.dataset.p); });
      // Enter or Space on a part acts on that part, not on the lesson's Check button.
      svg.addEventListener('keydown', (ev) => {
        const gr = ev.target.closest('.bdn-p');
        if (!gr || (ev.key !== 'Enter' && ev.key !== ' ')) return;
        ev.preventDefault(); ev.stopPropagation(); pick(gr.dataset.p);
      });
      w.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        view = b.dataset.v; sel = null; state = '';
        S.sfx('tap'); build(); paint();
        sayIt(`Sekarang gambar ${view}. Tekan satu bahagian.`, `Now the picture of ${VIEWS[view].en}. Tap a part.`);
      }));
    }
    build(); paint();
    if (live) line(START[0], START[1]);

    return {
      speak: () => (say ? say.innerHTML : ''),
      ready: () => (find ? sel != null : explore ? seen.size >= explore : true),
      check() {
        if (!find) return { ok: true };
        if (sel === find) { state = 'good'; paint(); line(`Ini ${find}.`, thisIs(PARTS[find])); return { ok: true }; }
        state = 'bad'; paint();
        const P = PARTS[sel];
        line(`Itu ${sel}.`, thatIs(P));
        const extra = cfg.wrong && cfg.wrong[sel];
        return { ok: false, msg: extra ? g(`Itu ${sel}. ${extra[0]}`, `${thatIs(P)} ${extra[1]}`) : '' };
      },
      retry() { if (find) { sel = null; state = ''; paint(); line(START[0], START[1]); } },
      reveal() {
        if (find) { sel = find; state = 'good'; paint(); line(`Ini ${find}.`, thisIs(PARTS[find])); }
        else if (explore) { VIEWS[view].hits.forEach(([p]) => { if (seen.size < explore) seen.add(p); }); paint(); line('Setiap bahagian ada nama.', 'Every part has a name.'); }
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paint(); },
      destroy() {},
    };
  });
  void AGAIN;

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FL = 150;
  const GR = `<line class="ground" x1="10" y1="${FL}" x2="330" y2="${FL}"/>`;
  const nm = (x, t) => `<text class="bdn-name" x="${x}" y="168">${t}</text>`;
  const SUN = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="15"/>`;
  const flower = (x, y) => [[0, -6], [5.7, -1.9], [3.5, 4.9], [-3.5, 4.9], [-5.7, -1.9]].map(([dx, dy]) => `<circle class="shu" cx="${f1(x + dx)}" cy="${f1(y + dy)}" r="4.6"/>`).join('') + `<circle class="kin" cx="${x}" cy="${y}" r="3.4"/>`;
  const CAT = '<path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/>';
  const note = (x, y) => `<ellipse class="dot" cx="${x}" cy="${y}" rx="5" ry="3.8" transform="rotate(-20 ${x} ${y})"/><path class="ink" d="M${x + 4.5} ${y - 1}V${y - 18}l8 4"/>`;
  const bird = (x, y) => `<ellipse class="kin" cx="${x}" cy="${y}" rx="10" ry="7"/><circle class="kin" cx="${x + 8}" cy="${y - 6}" r="5"/><circle class="dot" cx="${x + 9.5}" cy="${y - 7}" r="1.2"/><path class="shu" d="M${x + 12.5} ${y - 7}l6 1.5-6 2z"/>`;
  const SINK = (x0, x1, y) => `<path class="fill" d="M${x0} ${y}H${x1}L${x1 - 10} ${y + 22}H${x0 + 10}Z"/><path class="ink" d="M${(x0 + x1) / 2} ${y + 22}V${FL}"/>`;

  S.scene('bdn-loceng', GR + P(120, FL, 1.05) + nm(120, 'Ali')
    + '<path class="ink" style="stroke-width:4" d="M300 150V30H246"/>'
    + '<path class="kin" d="M246 38C232 38 230 54 228 70L222 80H270L264 70C262 54 260 38 246 38Z"/><path class="ink" d="M246 38C232 38 230 54 228 70L222 80H270L264 70C262 54 260 38 246 38Z"/><circle class="dot" cx="246" cy="85" r="5"/>'
    + '<path class="bdn-snd" d="M214 50q-8 13 0 26M201 42q-13 21 0 42M187 34q-18 29 0 58M279 52q7 11 0 22"/>');
  S.scene('bdn-bunga', GR + P(130, FL, 1.05, { hair: 'long' }) + nm(130, 'Siti')
    + '<rect class="fill" x="176" y="108" width="96" height="8" rx="2"/><path class="ink" d="M186 116V150M262 116V150"/>'
    + '<path class="ink" d="M218 88C216 76 212 68 208 60M226 88V54M234 88C236 76 240 70 244 64"/>'
    + flower(208, 58) + flower(226, 50) + flower(244, 62)
    + '<path class="dye" d="M206 108L202 88H248L244 108Z"/>'
    + '<path class="bdn-smell" d="M198 74q-6-5-12 0t-12 0-12 0M198 88q-6-5-12 0t-12 0-12 0"/>');
  S.scene('bdn-aiskrim', GR + SUN(296, 34) + P(150, FL, 1.05, { armUp2: true }) + nm(150, 'Ali')
    + '<circle class="bdn-cream" cx="176" cy="72" r="10"/><path class="kin" d="M167 79H185L176 104Z"/><path class="ink" d="M167 79H185L176 104ZM171 85l9 6M181 85l-9 6"/>');
  S.scene('bdn-pelangi', GR + [[118, 'shu'], [106, 'kin'], [94, 'subj']].map(([r, c]) => `<path class="bdn-arc" style="stroke:var(--${c})" d="M${214 - r} ${FL}A${r} ${r} 0 0 1 ${214 + r} ${FL}"/>`).join('')
    + '<ellipse class="soft" cx="110" cy="144" rx="30" ry="10"/><ellipse class="soft" cx="318" cy="144" rx="22" ry="10"/>'
    + P(52, FL, 1.05, { hair: 'long', armUp2: true }) + nm(52, 'Siti'));
  S.scene('bdn-kucing', GR + P(140, FL, 1.05) + nm(140, 'Ali')
    + `<g transform="translate(192 ${FL}) scale(.8) translate(-172 -150)">${CAT}</g>`);
  S.scene('bdn-gosok', GR + '<rect class="paper" x="206" y="22" width="76" height="70" rx="6"/><path class="ink" style="opacity:.5" d="M220 44l14-12M222 60l26-22"/>'
    + SINK(196, 292, 108) + '<path class="ink" style="stroke-width:4" d="M264 108V98H250"/>'
    + P(130, FL, 1.05, { hair: 'long', armUp2: true }) + nm(130, 'Siti')
    + '<path class="ink" style="stroke-width:4" d="M157 80L140 89"/><rect class="paper" x="130" y="86" width="11" height="7" rx="2"/>'
    + '<circle class="paper" cx="124" cy="96" r="2.6"/><circle class="paper" cx="118" cy="92" r="2"/>');
  const sinkFront = (who) => GR + P(200, FL, 1.15, who.o)
    + '<path class="ink" style="stroke-width:5" d="M250 118V100H234V106"/>' + SINK(146, 254, 118) + nm(200, who.name);
  S.scene('bdn-cuci', sinkFront({ o: { hair: 'long' }, name: 'Siti' })
    + '<path class="bdn-water" d="M234 110V118"/>'
    + '<circle class="paper" cx="178" cy="114" r="4"/><circle class="paper" cx="186" cy="108" r="3"/><circle class="paper" cx="222" cy="110" r="3.4"/><circle class="paper" cx="230" cy="114" r="2.6"/>'
    + '<rect class="kin" x="150" y="110" width="16" height="8" rx="3"/>');
  S.scene('bdn-cucimuka', sinkFront({ o: { armUp: true, armUp2: true }, name: 'Ali' })
    + [[176, 92], [226, 96], [182, 104], [220, 84], [200, 102]].map(([x, y]) => `<path class="dye" d="M${x} ${y - 6}q4 6 0 8q-4 -2 0 -8z"/>`).join(''));
  S.scene('bdn-kari', GR + '<rect class="fill" x="96" y="112" width="58" height="38"/><circle class="dot" cx="112" cy="132" r="4"/><circle class="dot" cx="138" cy="132" r="4"/>'
    + '<path class="dye" d="M104 112V94H146V112Z"/><path class="ink" d="M98 96H104M146 96H152"/>'
    + P(62, FL, 1.15, { hair: 'long', armUp2: true }) + '<path class="ink" style="stroke-width:3" d="M90 78L120 100"/>'
    + '<path class="bdn-smell" d="M118 88q-5-6 0-12t0-12M132 88q-5-6 0-12t0-12"/>'
    + '<rect class="soft" x="186" y="20" width="10" height="44"/><path class="paper" d="M196 64L214 70V146L196 150Z"/>'
    + '<path class="bdn-smell" d="M160 70q6-5 12 0t12 0M206 96q6-5 12 0t12 0"/>'
    + P(272, FL, 1.05, { hair: 'long', armUp: true }) + '<rect class="dye" x="236" y="74" width="16" height="20" rx="2"/><path class="ink" d="M244 76V92"/>'
    + nm(62, 'Emak') + nm(272, 'Siti'));
  /* five sense organs, drawn round 0,80 and moved into place */
  const ORG = [
    '<path class="paper" d="M-26 80Q0 56 26 80Q0 104 -26 80Z"/><circle class="dye" cx="0" cy="80" r="11"/><circle class="dot" cx="0" cy="80" r="5"/><circle class="paper" style="stroke:none" cx="3" cy="77" r="2.2"/>',
    '<g transform="translate(-4 0)"><path class="paper" d="M-12 60C-12 40 22 38 22 64C22 84 6 88 4 102C2 114 -14 114 -14 102C-14 94 -8 92 -8 84C-8 76 -12 74 -12 60Z"/><path class="ink" d="M-3 64C-1 52 13 54 13 66C13 76 3 78 3 88"/></g>',
    '<path class="paper" d="M0 50C-10 74 -18 88 -8 96Q0 100 8 96C18 88 10 74 0 50Z"/><circle class="dot" cx="-6" cy="94" r="2.4"/><circle class="dot" cx="6" cy="94" r="2.4"/>',
    '<path class="bdn-lip" d="M-28 66Q0 52 28 66Q22 98 0 100Q-22 98 -28 66Z"/><path class="bdn-cav" d="M-20 70Q0 62 20 70Q16 90 0 92Q-16 90 -20 70Z"/><path class="bdn-tongue" d="M-11 84Q0 80 11 84V100Q0 116 -11 100Z"/><path class="ink" style="opacity:.5" d="M0 86V102"/>',
    limb('M-9 84L-9 62M-3 84L-3 56M3 84L3 57M9 84L9 63M-8 96L-23 84', 8.4) + '<circle class="paper" cx="0" cy="92" r="13"/>',
  ];
  S.scene('bdn-lima', ['mata', 'telinga', 'hidung', 'lidah', 'kulit'].map((t, i) => {
    const x = 34 + i * 68;
    return `<g transform="translate(${x} 0)">${ORG[i]}</g><text class="bdn-big" x="${x}" y="146">${t}</text>`;
  }).join(''));
  S.scene('bdn-topi', GR + P(170, FL, 1.15) + nm(170, 'Ali')
    + '<path class="kin" d="M155 64Q155 46 170 46Q185 46 185 64Z"/><path class="ink" d="M155 64Q155 46 170 46Q185 46 185 64"/><ellipse class="kin" cx="170" cy="65" rx="26" ry="5"/><ellipse class="ink" cx="170" cy="65" rx="26" ry="5"/>'
    + '<path class="shu" d="M144 150Q145 141 155 141Q162 141 162 150Z"/><path class="shu" d="M178 150Q178 141 185 141Q195 141 196 150Z"/>');
  S.scene('bdn-bola', GR + P(150, FL, 1, { run: true }) + nm(150, 'Ali')
    + '<circle class="kin" cx="181" cy="141" r="9"/><circle class="ink" cx="181" cy="141" r="9"/><path class="ink" style="opacity:.6" d="M198 136h16M200 146h12"/>');
  S.scene('bdn-lagu', GR + P(120, FL, 1.05) + nm(120, 'Ali')
    + '<rect class="dye" x="206" y="104" width="70" height="46" rx="6"/><circle class="paper" cx="228" cy="127" r="13"/><circle class="dot" cx="228" cy="127" r="4"/><rect class="paper" x="248" y="114" width="20" height="8" rx="2"/><path class="ink" d="M266 104L282 76"/>'
    + note(190, 96) + note(170, 72) + note(152, 100));
  S.scene('bdn-taman', GR + '<rect class="fill" x="52" y="92" width="14" height="58" rx="2"/><ellipse class="dye" cx="59" cy="66" rx="44" ry="32"/>'
    + bird(40, 32) + bird(86, 40) + note(112, 30) + note(132, 44)
    + P(230, FL, 1.05, { hair: 'long' }) + nm(230, 'Siti'));
  S.scene('bdn-oren', GR + P(150, FL, 1.1, { hair: 'long', armUp2: true }) + nm(150, 'Siti')
    + '<rect class="dye" x="135" y="77" width="30" height="8" rx="2"/><path class="dye" d="M136 80l-11-6v13z"/>'
    + '<circle class="kin" cx="184" cy="76" r="10"/><circle class="ink" cx="184" cy="76" r="10"/><path class="fill" d="M184 66q6-7 12-4q-5 6-12 4z"/>');

  /* ---------- screen helpers ---------- */
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const body = (view, o) => Object.assign({ type: 'bdn-badan', view, static: true }, o || {});
  const findW = (view, part, wrong) => ({ type: 'bdn-badan', view, find: part, wrong });
  const SENSES = grid([['mata', 'melihat'], ['telinga', 'mendengar'], ['hidung', 'menghidu'], ['lidah', 'merasa'], ['kulit', 'menyentuh']]);
  const LIMA = pic('bdn-lima', 'Lima pancaindera: mata, telinga, hidung, lidah dan kulit.');
  const LOCENG = pic('bdn-loceng', 'Loceng sekolah berbunyi. Ali berdiri berhampiran.');
  const BUNGA = pic('bdn-bunga', 'Siti berdiri dekat sepasu bunga yang wangi.');
  const KUCING = pic('bdn-kucing', 'Ali menyentuh seekor kucing.');
  const PELANGI = pic('bdn-pelangi', 'Siti menunjuk pelangi di langit.');
  const AISKRIM = pic('bdn-aiskrim', 'Ali makan aiskrim pada hari yang panas.');
  const PICK = g('Pancaindera manakah yang memberitahu kita?', 'Which sense tells us?');

  window.Studio.topic({
    id: 'b-badan', subject: 'malay', title: 'Anggota badan dan pancaindera',
    unit: 'Kosa kata',
    blurb: g('Kenali anggota badan kita, dari kepala hingga ke kaki. Kenali juga lima pancaindera dan tugas setiap satu.', 'Learn the parts of the body, from head to foot, and the five senses and what each one does.'),
    badge: { name: 'Pakar pancaindera', glyph: 'star' },
    lessons: [
      {
        id: 'muka', title: 'Kepala dan muka', mins: 5,
        goal: g('Namakan bahagian kepala dan muka: rambut, mata, telinga, hidung, mulut, gigi dan lidah.', 'Name the parts of the head and face: hair, eyes, ears, nose, mouth, teeth and tongue.'),
        screens: [
          { type: 'widget', ask: g('Tekan tiga bahagian muka ini. Baca namanya.', 'Tap three parts of this face. Read their names.'),
            widget: { type: 'bdn-badan', view: 'muka', explore: 3 },
            why: g('Setiap bahagian ada nama. Hari ini kita belajar nama itu.', 'Every part has a name. Today we learn those names.') },
          { type: 'say', title: 'Muka', fig: body('muka', { labels: ['muka', 'mata', 'hidung', 'mulut'], alt: 'Muka seorang budak dengan label muka, mata, hidung dan mulut.' }),
            text: g(`Ini ${term('muka')}. Pada muka ada ${term('mata')}, ${term('hidung')} dan ${term('mulut')}.`, 'This is the face. On the face are the eyes, the nose and the mouth.') },
          { type: 'widget', ask: g('Tekan mata.', 'Tap the eyes.'),
            widget: findW('muka', 'mata', {
              muka: ['Muka ialah seluruh bahagian depan kepala. Mata lebih kecil.', 'The face is the whole front of the head. The eyes are smaller.'],
              hidung: ['Hidung ada satu sahaja. Mata ada dua.', 'There is only one nose. There are two eyes.'],
              mulut: ['Kita makan dengan mulut. Dengan bahagian manakah kita melihat?', 'We eat with our mouth. Which part do we see with?'],
              rambut: ['Rambut tumbuh di atas kepala. Dengan bahagian manakah kita melihat?', 'Hair grows on the head. Which part do we see with?'],
              telinga: ['Telinga untuk mendengar. Dengan bahagian manakah kita melihat?', 'Ears are for hearing. Which part do we see with?'] }),
            hint: g('Mata ada dua. Kita melihat dengan mata.', 'There are two eyes. We see with them.'),
            why: g('Ini mata. Ada dua mata pada muka, di atas hidung.', 'These are the eyes. There are two on the face, above the nose.') },
          { type: 'choice', fig: body('muka', { mark: 'muka', q: true, alt: 'Muka seorang budak. Seluruh bahagian depan kepala bertanda.' }),
            ask: g('Apakah nama bahagian yang bertanda?', 'What is the name of the marked part?'),
            options: ['muka', 'mata', 'kepala'], answer: 0, cols: true,
            wrong: { 1: g('Mata hanya dua bahagian kecil. Bahagian yang bertanda lebih besar.', 'The eyes are just two small parts. The marked part is bigger.'),
              2: g('Kepala termasuk rambut dan telinga juga. Lihat bahagian yang bertanda sahaja.', 'The head includes the hair and the ears too. Look only at the marked part.') },
            hint: g('Bahagian ini besar. Mata, hidung dan mulut ada padanya.', 'This part is big. The eyes, nose and mouth are on it.'),
            why: g('Ini muka. Muka besar. Mata kecil, dan mata ada pada muka.', 'This is the face. The face is big. The eyes are small, and they are on the face.') },
          { type: 'widget', ask: g('Tekan telinga.', 'Tap the ears.'),
            widget: findW('muka', 'telinga', {
              mata: ['Mata untuk melihat. Dengan bahagian manakah kita mendengar?', 'Eyes are for seeing. Which part do we hear with?'],
              rambut: ['Rambut tidak mendengar. Dengan bahagian manakah kita mendengar?', 'Hair does not hear. Which part do we hear with?'],
              muka: ['Telinga tidak ada pada muka. Lihat di tepi kepala.', 'The ears are not on the face. Look at the sides of the head.'],
              hidung: ['Hidung untuk menghidu. Dengan bahagian manakah kita mendengar?', 'The nose is for smelling. Which part do we hear with?'],
              mulut: ['Mulut untuk makan dan bercakap. Dengan bahagian manakah kita mendengar?', 'The mouth is for eating and talking. Which part do we hear with?'] }),
            hint: g('Telinga ada dua. Kita mendengar dengan telinga.', 'There are two ears. We hear with them.'),
            why: g('Ini telinga. Ada dua telinga, di kiri dan kanan kepala.', 'These are the ears, one on each side of the head.') },
          { type: 'say', title: 'Mulut, gigi dan lidah', fig: body('mulut', { labels: true, alt: 'Mulut yang terbuka dengan label mulut, gigi dan lidah.' }),
            text: g(`Kita makan dan bercakap dengan mulut. Di dalam mulut ada ${term('gigi')} dan ${term('lidah')}.`, 'We eat and talk with our mouth. Inside the mouth are the teeth and the tongue.') },
          { type: 'widget', ask: g('Tekan lidah.', 'Tap the tongue.'),
            widget: findW('mulut', 'lidah', {
              gigi: ['Gigi putih dan keras. Lidah lembut.', 'Teeth are white and hard. The tongue is soft.'],
              mulut: ['Lidah ada di dalam mulut. Lihat ke dalam.', 'The tongue is inside the mouth. Look inside.'] }),
            hint: g('Lidah lembut dan berwarna merah jambu.', 'The tongue is soft and pink.'),
            why: g('Ini lidah. Lidah ada di dalam mulut, di belakang gigi.', 'This is the tongue. It is inside the mouth, behind the teeth.') },
          { type: 'choice', fig: pic('bdn-gosok', 'Siti memegang berus gigi di dalam mulutnya. Ada cermin dan sinki.'),
            text: g('Setiap pagi dan malam, Siti memegang berus gigi.', 'Every morning and night, Siti holds a toothbrush.'),
            ask: g('Siti menggosok …', 'Siti brushes her …'),
            options: ['gigi', 'rambut', 'telinga'], answer: 0, cols: true,
            wrong: { 1: g('Kita menyikat rambut dengan sikat, bukan dengan berus gigi.', 'We comb hair with a comb, not with a toothbrush.'),
              2: g('Berus gigi tidak masuk ke dalam telinga. Lihat di mana berus itu.', 'A toothbrush does not go in the ear. Look where the brush is.') },
            hint: g('Lihat gambar. Berus itu ada di dalam mulut Siti.', 'Look at the picture. The brush is in Siti’s mouth.'),
            why: g('Siti menggosok gigi. Kita menggosok gigi supaya gigi bersih dan kuat.', 'Siti brushes her teeth. We brush our teeth to keep them clean and strong.') },
          { type: 'widget', fig: pic('bdn-cucimuka', 'Ali mencuci muka di sinki. Ada titisan air di sekeliling kepalanya.'),
            text: g('Ali bangun tidur. Dia mencuci seluruh bahagian depan kepalanya dengan air.', 'Ali wakes up. He washes the whole front of his head with water.'),
            ask: g('Bina ayat tentang Ali.', 'Build a sentence about Ali.'),
            widget: { type: 'build', words: ['Ali', 'mencuci', 'muka', '.'], extra: ['mata'],
              wrong: { mata: g('Ali mencuci seluruh bahagian depan kepalanya, bukan mata sahaja.', 'Ali washes the whole front of his head, not only his eyes.') } },
            why: g('“Ali mencuci muka.” Muka ialah seluruh bahagian depan kepala.', 'The face is the whole front of the head.') },
        ],
        takeaways: [
          g('Pada muka ada mata, hidung dan mulut.', 'On the face are the eyes, the nose and the mouth.'),
          g('Muka ialah seluruh bahagian depan kepala. Mata ada pada muka.', 'The face is the whole front of the head. The eyes are on the face.'),
          g('Di dalam mulut ada gigi dan lidah.', 'Inside the mouth are the teeth and the tongue.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara muka dengan mata?', 'In your own words: what is the difference between muka and mata?'),
          ref: g('Muka ialah seluruh bahagian depan kepala. Mata ialah dua bahagian kecil pada muka. Kita melihat dengan mata.', 'Muka is the whole front of the head. Mata are the two small parts on the face that we see with.') },
      },
      {
        id: 'badan', title: 'Badan, tangan dan kaki', mins: 5,
        goal: g('Namakan leher, bahu, badan, perut, tangan, jari, kaki dan lutut.', 'Name the neck, shoulders, body, tummy, arms and hands, fingers, legs and feet, and knees.'),
        screens: [
          { type: 'widget', ask: g('Tekan tiga bahagian badan budak ini. Baca namanya.', 'Tap three parts of this child’s body. Read their names.'),
            widget: { type: 'bdn-badan', view: 'badan', explore: 3 },
            why: g('Kepala, badan, tangan dan kaki ialah bahagian badan kita.', 'The head, body, arms and legs are all parts of our body.') },
          { type: 'say', title: 'Anggota badan', fig: body('badan', { labels: ['kepala', 'leher', 'bahu', 'perut'], alt: 'Seorang budak dengan label kepala, leher, bahu dan perut.' }),
            text: g(`Kepala, ${term('leher')}, ${term('bahu')} dan ${term('perut')} ialah ${term('anggota badan')}.`, 'The head, neck, shoulders and tummy are body parts.') },
          { type: 'widget', ask: g('Tekan leher.', 'Tap the neck.'),
            widget: findW('badan', 'leher', {
              bahu: ['Bahu ada dua, di kiri dan kanan. Leher ada satu sahaja.', 'There are two shoulders, left and right. There is only one neck.'],
              kepala: ['Kepala ada di bahagian paling atas. Leher memegang kepala.', 'The head is at the very top. The neck holds the head up.'],
              badan: ['Badan lebih besar. Leher memegang kepala.', 'The body is bigger. The neck holds the head up.'] }),
            hint: g('Leher ada di antara kepala dan badan.', 'The neck is between the head and the body.'),
            why: g('Ini leher. Leher ada di antara kepala dan bahu.', 'This is the neck. It is between the head and the shoulders.') },
          { type: 'widget', ask: g('Tekan perut.', 'Tap the tummy.'),
            widget: findW('badan', 'perut', {
              badan: ['Perut ialah sebahagian daripada badan. Lihat lebih ke bawah.', 'The tummy is part of the body. Look a little lower.'],
              kaki: ['Kaki ada di bawah badan. Perut ada pada badan.', 'The legs are below the body. The tummy is on the body.'],
              bahu: ['Bahu ada di bahagian atas badan. Perut ada di tempat lain.', 'The shoulders are at the top of the body. The tummy is somewhere else.'] }),
            hint: g('Apabila kita lapar, bahagian ini berbunyi.', 'When we are hungry, this part rumbles.'),
            why: g('Ini perut. Apabila kita lapar, perut berbunyi.', 'This is the tummy. When we are hungry, it rumbles.') },
          { type: 'say', title: 'Tangan dan kaki', fig: body('badan', { labels: ['tangan', 'kaki'], mark: ['tangan', 'kaki'], alt: 'Seorang budak. Seluruh tangan dan seluruh kaki bertanda.' }),
            text: [g(`Dalam bahasa Melayu, ${term('tangan')} bermula dari bahu hingga ke jari.`, 'In Malay, tangan is the whole arm and hand, from the shoulder to the fingers.'),
              g(`${term('Kaki')} pun begitu: dari bawah badan hingga ke hujung kaki.`, 'Kaki is the same: the whole leg and foot.')] },
          { type: 'widget', ask: g('Tekan jari.', 'Tap the fingers.'),
            widget: findW('badan', 'jari', {
              tangan: ['Jari ialah sebahagian daripada tangan. Cari bahagian yang paling kecil.', 'The fingers are part of the arm and hand. Find the smallest parts.'],
              kaki: ['Kaki untuk berdiri dan berjalan. Jari yang kita cari ada pada tangan.', 'Legs are for standing and walking. The fingers we want are on the hands.'],
              lutut: ['Lutut ada pada kaki. Jari yang kita cari ada pada tangan.', 'Knees are on the legs. The fingers we want are on the hands.'] }),
            hint: g('Ada lima jari pada sebelah tangan.', 'One hand has five fingers.'),
            why: g('Ini jari. Ada lima jari pada sebelah tangan.', 'These are fingers. One hand has five.') },
          { type: 'widget', ask: g('Tekan lutut.', 'Tap the knees.'),
            widget: findW('badan', 'lutut', {
              kaki: ['Lutut ialah sebahagian daripada kaki. Cari tempat kaki boleh bengkok.', 'The knee is part of the leg. Find where the leg can bend.'],
              perut: ['Perut ada pada badan. Lutut ada pada kaki.', 'The tummy is on the body. The knees are on the legs.'],
              jari: ['Jari ada pada tangan. Lutut ada pada kaki.', 'Fingers are on the hands. The knees are on the legs.'] }),
            hint: g('Apabila kita duduk, kaki bengkok di sini.', 'When we sit, the leg bends here.'),
            why: g('Ini lutut. Kaki kita boleh bengkok di lutut.', 'These are the knees. Our legs bend at the knees.') },
          { type: 'fill', fig: pic('bdn-topi', 'Ali memakai topi dan kasut.'),
            ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Ali memakai topi di {0} dan kasut di {1}.', bank: ['kepala', 'kaki', 'tangan', 'leher'], answers: ['kepala', 'kaki'],
            wrong: { tangan: g('Lihat gambar. Topi dan kasut tidak ada pada tangan Ali.', 'Look at the picture. The hat and shoes are not on Ali’s hands.'),
              leher: g('Lihat gambar. Topi dan kasut tidak ada pada leher Ali.', 'Look at the picture. The hat and shoes are not on Ali’s neck.'),
              kaki: g('Kasut di kaki. Di manakah topi?', 'Shoes go on the feet. Where is the hat?'),
              kepala: g('Topi di kepala. Di manakah kasut?', 'The hat goes on the head. Where are the shoes?') },
            hint: g('Lihat gambar. Di manakah topi? Di manakah kasut?', 'Look at the picture. Where is the hat? Where are the shoes?'),
            why: g('Topi di kepala. Kasut di kaki.', 'A hat goes on the head. Shoes go on the feet.') },
          { type: 'widget', fig: pic('bdn-cuci', 'Siti mencuci tangan di sinki dengan sabun.'),
            text: g('Siti hendak makan nasi.', 'Siti is going to eat some rice.'),
            ask: g('Apakah yang Siti buat dahulu? Bina ayat.', 'What does Siti do first? Build the sentence.'),
            widget: { type: 'build', words: ['Siti', 'mencuci', 'tangan', 'dengan', 'sabun', '.'], extra: ['kaki'],
              wrong: { kaki: g('Kita makan dengan tangan, bukan kaki. Bahagian manakah yang memegang makanan?', 'We eat with our hands, not our feet. Which part holds the food?') } },
            why: g('“Siti mencuci tangan dengan sabun.” Tangan yang bersih tidak membawa kuman ke mulut.', 'Clean hands do not carry germs to the mouth.') },
        ],
        takeaways: [
          g('Leher ada di antara kepala dan bahu.', 'The neck is between the head and the shoulders.'),
          g('Tangan bermula dari bahu hingga ke jari. Kaki bermula dari bawah badan hingga ke hujung kaki.', 'Tangan is the whole arm and hand. Kaki is the whole leg and foot.'),
          g('Kaki boleh bengkok di lutut. Ada lima jari pada sebelah tangan.', 'The leg bends at the knee. One hand has five fingers.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: dalam bahasa Melayu, apakah tangan dan apakah kaki?', 'In your own words: in Malay, what is tangan and what is kaki?'),
          ref: g('Tangan ialah seluruh bahagian dari bahu hingga ke jari. Kaki ialah seluruh bahagian dari bawah badan hingga ke hujung kaki.', 'Tangan is the whole arm and hand. Kaki is the whole leg and foot.') },
      },
      {
        id: 'deria', title: 'Lima pancaindera', mins: 5,
        goal: g('Kenali lima pancaindera dan tugas setiap satu.', 'Know the five senses and what each one does.'),
        screens: [
          { type: 'choice', fig: LOCENG, text: g('Loceng sekolah berbunyi.', 'The school bell rings.'),
            ask: g('Ali tahu loceng berbunyi. Dengan apakah dia tahu?', 'Ali knows the bell is ringing. What does he know it with?'),
            options: ['telinga', 'mata', 'mulut'], answer: 0, cols: true,
            wrong: { 1: g('Mata boleh melihat loceng. Tetapi bolehkah mata menangkap bunyi?', 'The eyes can see the bell. But can eyes catch a sound?'),
              2: g('Mulut boleh membuat bunyi. Tetapi bahagian manakah yang menerima bunyi?', 'The mouth can make sounds. But which part takes sounds in?') },
            hint: g('Loceng membuat bunyi. Dengan apakah kita mendengar bunyi?', 'A bell makes a sound. What do we hear sounds with?'),
            why: g('Telinga mendengar bunyi loceng. Kita mendengar dengan telinga.', 'The ears hear the bell. We hear with our ears.') },
          { type: 'say', title: 'Pancaindera', fig: LIMA,
            text: g(`Kita ada lima ${term('pancaindera')}: mata, telinga, hidung, lidah dan kulit. Pancaindera memberitahu kita tentang benda di sekeliling kita.`, 'We have five senses: eyes, ears, nose, tongue and skin. They tell us about the things around us.') },
          { type: 'fill', fig: LIMA, ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Mata untuk {0}. Telinga untuk {1}.', bank: ['melihat', 'mendengar', 'menghidu'], answers: ['melihat', 'mendengar'],
            wrong: { menghidu: g('Kita menghidu bau dengan hidung. Mata dan telinga ada tugas lain.', 'We smell with the nose. The eyes and ears have other jobs.'),
              mendengar: g('Mendengar bukan tugas mata. Apakah yang mata buat?', 'Hearing is not the eyes’ job. What do the eyes do?'),
              melihat: g('Melihat bukan tugas telinga. Apakah yang telinga buat?', 'Seeing is not the ears’ job. What do the ears do?') },
            hint: g('Apakah yang kamu buat dengan mata? Dengan telinga?', 'What do you do with your eyes? With your ears?'),
            why: g('Mata untuk melihat. Telinga untuk mendengar.', 'Eyes are for seeing. Ears are for hearing.') },
          { type: 'choice', fig: BUNGA, text: g('Bunga ini wangi.', 'This flower smells sweet.'),
            ask: g('Siti tahu bunga itu wangi dengan …', 'Siti knows the flower smells sweet with her …'),
            options: ['hidung', 'mata', 'mulut'], answer: 0, cols: true,
            wrong: { 1: g('Mata boleh melihat warna bunga. Bolehkah mata tahu bau bunga?', 'The eyes can see the flower’s colour. Can eyes tell its smell?'),
              2: g('Kita makan dan bercakap dengan mulut. Kita tidak tahu bau dengan mulut.', 'We eat and talk with our mouth. We do not tell smells with it.') },
            hint: g('Wangi ialah bau. Bahagian manakah yang tahu bau?', 'Smelling sweet is a smell. Which part tells smells?'),
            why: g('Hidung untuk menghidu bau. Siti menghidu bunga dengan hidung.', 'The nose is for smelling. Siti smells the flower with her nose.') },
          { type: 'choice', fig: AISKRIM, text: g('Aiskrim ini manis.', 'This ice cream is sweet.'),
            ask: g('Ali tahu aiskrim itu manis dengan …', 'Ali knows the ice cream is sweet with his …'),
            options: ['lidah', 'gigi', 'hidung'], answer: 0, cols: true,
            wrong: { 1: g('Gigi mengunyah makanan. Bolehkah gigi tahu rasa manis?', 'Teeth chew food. Can teeth tell a sweet taste?'),
              2: g('Hidung tahu bau aiskrim. Rasa manis pula kita tahu di dalam mulut.', 'The nose tells the smell of the ice cream. Sweetness is something we tell inside the mouth.') },
            hint: g('Manis ialah rasa. Apakah yang merasa makanan di dalam mulut?', 'Sweet is a taste. What tastes food inside the mouth?'),
            why: g('Lidah merasa makanan: manis, masin atau masam.', 'The tongue tastes food: sweet, salty or sour.') },
          { type: 'say', title: 'Tugas pancaindera', fig: SENSES,
            text: g(`Hidung untuk ${term('menghidu')}. Lidah untuk ${term('merasa')}. Kulit untuk ${term('menyentuh')}: panas atau sejuk, lembut atau kasar.`, 'The nose is for smelling. The tongue is for tasting. The skin is for touching: hot or cold, soft or rough.') },
          { type: 'choice', fig: KUCING, text: g('Ali menyentuh kucing. Bulunya lembut.', 'Ali touches the cat. Its fur is soft.'),
            ask: g('Ali tahu bulu kucing itu lembut dengan …', 'Ali knows the fur is soft with his …'),
            options: ['kulit', 'mata', 'telinga'], answer: 0, cols: true,
            wrong: { 1: g('Mata boleh melihat kucing itu. Bolehkah mata tahu bulunya lembut?', 'Eyes can see the cat. Can eyes tell that its fur is soft?'),
              2: g('Telinga boleh mendengar kucing mengiau. Lembut atau kasar, telinga tidak tahu.', 'Ears can hear the cat miaow. Ears cannot tell soft from rough.') },
            hint: g('Lembut atau kasar: kita tahu apabila kita menyentuh.', 'Soft or rough: we know when we touch.'),
            why: g('Kulit Ali menyentuh bulu kucing. Dengan kulit, kita tahu lembut atau kasar.', 'Ali’s skin touches the fur. With our skin, we tell soft from rough.') },
          { type: 'choice', fig: pic('bdn-kari', 'Emak memasak kari di dapur. Siti membaca buku di dalam biliknya.'),
            text: g('Emak memasak kari di dapur. Siti membaca buku di dalam biliknya.', 'Mum is cooking curry in the kitchen. Siti is reading a book in her room.'),
            ask: g('Siti tahu emak memasak kari. Pancaindera manakah yang memberitahunya?', 'Siti knows Mum is cooking curry. Which sense tells her?'),
            options: ['hidung', 'mata', 'lidah'], answer: 0, cols: true,
            wrong: { 1: g('Siti sedang membaca di dalam biliknya. Bolehkah dia melihat dapur?', 'Siti is reading in her room. Can she see the kitchen?'),
              2: g('Siti belum makan kari itu. Apakah yang sampai ke biliknya?', 'Siti has not eaten the curry yet. What reaches her room?') },
            hint: g('Bau kari sampai ke bilik Siti.', 'The smell of the curry reaches Siti’s room.'),
            why: g('Bau kari sampai ke bilik. Siti menghidu bau itu dengan hidung.', 'The smell reaches her room. Siti smells it with her nose.') },
          { type: 'sort', ask: g('Kita tahu dengan mata atau dengan telinga?', 'Do we know it with our eyes or with our ears?'), bins: ['mata', 'telinga'],
            items: [['pelangi', 0], ['bunyi loceng', 1], ['bintang', 0], ['lagu', 1], ['warna bunga', 0], ['bunyi hujan', 1]],
            hint: g('Adakah benda itu berbunyi, atau kita hanya nampak benda itu?', 'Does it make a sound, or can we only see it?'),
            why: g('Kita melihat pelangi, bintang dan warna dengan mata. Kita mendengar bunyi dan lagu dengan telinga.', 'We see rainbows, stars and colours with our eyes. We hear sounds and songs with our ears.') },
        ],
        takeaways: [
          g('Kita ada lima pancaindera: mata, telinga, hidung, lidah dan kulit.', 'We have five senses: eyes, ears, nose, tongue and skin.'),
          g('Mata untuk melihat. Telinga untuk mendengar. Hidung untuk menghidu.', 'Eyes see. Ears hear. The nose smells.'),
          g('Lidah untuk merasa. Kulit untuk menyentuh.', 'The tongue tastes. The skin touches.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah lima pancaindera, dan apakah tugasnya?', 'In your own words: what are the five senses, and what does each do?'),
          ref: g('Mata untuk melihat, telinga untuk mendengar, hidung untuk menghidu, lidah untuk merasa dan kulit untuk menyentuh.', 'Eyes see, ears hear, the nose smells, the tongue tastes and the skin touches.') },
      },
      {
        id: 'ayat', title: 'Saya melihat, saya mendengar', mins: 5,
        goal: g('Bina ayat tentang pancaindera: Saya mendengar loceng dengan telinga.', 'Build sentences about the senses: I hear the bell with my ears.'),
        screens: [
          { type: 'choice', fig: PELANGI, text: g('Siti melihat pelangi. Dia bercerita kepada kawannya.', 'Siti sees a rainbow. She tells her friend.'),
            ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
            options: ['Saya melihat pelangi dengan mata.', 'Saya melihat pelangi dengan telinga.', 'Saya mendengar pelangi dengan mata.'], answer: 0,
            wrong: { 1: g('Kita tidak melihat dengan telinga. Telinga untuk mendengar.', 'We do not see with our ears. Ears are for hearing.'),
              2: g('Pelangi tidak berbunyi. Bolehkah kita mendengarnya?', 'A rainbow makes no sound. Can we hear it?') },
            hint: g('Baca setiap ayat. Adakah perbuatan dan anggota badan sepadan?', 'Read each sentence. Do the action and the body part match?'),
            why: g('“Saya melihat pelangi dengan mata.” Kita melihat dengan mata.', 'We see with our eyes.') },
          { type: 'say', title: 'Ayat pancaindera', fig: parts([['siapa', 'Saya'], ['buat apa', 'mendengar', true], ['dengan apa', 'dengan telinga', true]]),
            text: g('Ayat ini ada tiga bahagian: siapa, buat apa, dan dengan apa. Perbuatan dan anggota badan mesti sepadan.', 'This sentence has three parts: who, does what, and with what. The action and the body part must match.') },
          { type: 'widget', fig: LOCENG, text: g('Loceng berbunyi. Ali bercerita.', 'The bell rings. Ali tells about it.'),
            ask: g('Bina ayat Ali.', 'Build Ali’s sentence.'),
            widget: { type: 'build', words: ['Saya', 'mendengar', 'loceng', 'dengan', 'telinga', '.'], extra: ['mata'],
              hint: g('Mulakan dengan Saya. Siapa, buat apa, dengan apa?', 'Start with Saya. Who, does what, with what?'),
              wrong: { mata: g('Mata untuk melihat. Bolehkah kita mendengar dengan mata?', 'Eyes are for seeing. Can we hear with our eyes?') } },
            why: g('“Saya mendengar loceng dengan telinga.” Mendengar sepadan dengan telinga.', 'Hearing goes with the ears.') },
          { type: 'fill', fig: BUNGA, ask: g('Pilih kata yang betul.', 'Choose the right word.'),
            template: 'Saya {0} bunga dengan hidung.', bank: ['menghidu', 'melihat', 'mendengar'], answers: ['menghidu'],
            wrong: { melihat: g('Kita melihat dengan mata, bukan dengan hidung. Apakah yang hidung buat?', 'We see with our eyes, not the nose. What does the nose do?'),
              mendengar: g('Bunga tidak berbunyi. Apakah yang hidung buat?', 'A flower makes no sound. What does the nose do?') },
            hint: g('Lihat hujung ayat: dengan hidung.', 'Look at the end of the sentence: with the nose.'),
            why: g('“Saya menghidu bunga dengan hidung.” Hidung untuk menghidu.', 'The nose is for smelling.') },
          { type: 'widget', fig: pic('bdn-lagu', 'Ali mendengar lagu dari radio.'),
            ask: g('Tekan anggota badan dalam ayat ini.', 'Tap the body part in this sentence.'),
            widget: { type: 'mark', text: 'Ali mendengar lagu dengan telinga.', answers: [4], what: 'anggota badan', whats: 'anggota badan',
              notes: {
                Ali: g('Ali ialah nama orang, bukan anggota badan.', 'Ali is a person’s name, not a body part.'),
                mendengar: g('Mendengar ialah perbuatan. Dengan apakah Ali mendengar?', 'Mendengar is an action. What does Ali hear with?'),
                lagu: g('Lagu ialah apa yang Ali dengar, bukan anggota badan.', 'Lagu, a song, is what Ali hears. It is not a body part.'),
                dengan: g('Dengan bukan anggota badan. Cari bahagian badan yang mendengar.', 'Dengan is not a body part. Find the part of the body that hears.') } },
            hint: g('Bahagian badan manakah yang mendengar?', 'Which part of the body hears?'),
            why: g('Telinga ialah anggota badan. Ali mendengar dengan telinga.', 'Telinga is a body part. Ali hears with his ears.') },
          { type: 'choice', fig: KUCING, text: g('Ali bercerita tentang kucingnya.', 'Ali tells about his cat.'),
            ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
            options: ['Saya menyentuh kucing dengan tangan.', 'Saya menyentuh kucing dengan mata.', 'Saya mendengar kucing dengan tangan.'], answer: 0,
            wrong: { 1: g('Kita melihat dengan mata. Kita tidak menyentuh dengan mata.', 'We see with our eyes. We do not touch with them.'),
              2: g('Kita tidak mendengar dengan tangan. Telinga untuk mendengar.', 'We do not hear with our hands. Ears are for hearing.') },
            hint: g('Adakah perbuatan dan anggota badan sepadan?', 'Do the action and the body part match?'),
            why: g('“Saya menyentuh kucing dengan tangan.” Kulit pada tangan Ali tahu bulu kucing itu lembut.', 'The skin on Ali’s hand tells him the fur is soft.') },
          { type: 'widget', text: g('Sup itu masin. Ali bercerita.', 'The soup is salty. Ali tells about it.'),
            ask: g('Bina ayat Ali.', 'Build Ali’s sentence.'),
            widget: { type: 'build', words: ['Saya', 'merasa', 'sup', 'dengan', 'lidah', '.'], extra: ['hidung'],
              hint: g('Mulakan dengan Saya. Siapa, buat apa, dengan apa?', 'Start with Saya. Who, does what, with what?'),
              wrong: { hidung: g('Hidung tahu bau sup. Masin ialah rasa. Apakah yang merasa?', 'The nose tells the smell of the soup. Salty is a taste. What tastes?') } },
            why: g('“Saya merasa sup dengan lidah.” Lidah untuk merasa.', 'The tongue is for tasting.') },
          { type: 'write', fig: pic('bdn-taman', 'Burung berkicau di atas pokok di taman. Siti berdiri di taman.'),
            text: g('Kamu berada di taman.', 'You are at the park.'),
            ask: g('Apakah yang kamu dengar? Lengkapkan ayat.', 'What do you hear? Finish the sentence.'),
            starter: 'Saya mendengar', need: ['dengan', 'telinga'], min: 3,
            short: g('Tambahkan apa yang kamu dengar, dan dengan apa.', 'Add what you hear, and what you hear it with.'),
            example: 'Saya mendengar burung dengan telinga.',
            hint: g('Apakah yang berbunyi di taman? Dengan apakah kamu mendengar?', 'What makes a sound at the park? What do you hear with?'),
            why: g('Mendengar sepadan dengan telinga.', 'Hearing goes with the ears.') },
          { type: 'multi', fig: pic('bdn-oren', 'Mata Siti ditutup dengan kain. Siti memegang sebiji oren.'),
            text: g('Mata Siti ditutup. Emak memberinya sebiji oren.', 'Siti’s eyes are covered. Mum gives her an orange.'),
            ask: g('Siti tahu benda itu oren. Pancaindera manakah yang membantunya?', 'Siti knows it is an orange. Which senses help her?'),
            options: ['hidung', 'lidah', 'kulit', 'mata', 'telinga'], answers: [0, 1, 2], cols: true,
            hint: g('Mata Siti ditutup. Pancaindera lain masih boleh membantu.', 'Siti’s eyes are covered. Her other senses can still help.'),
            why: g('Siti menghidu bau oren, merasa oren itu, dan kulit pada tangannya menyentuh oren. Mata ditutup, dan oren tidak berbunyi.', 'Siti smells the orange, tastes it, and the skin on her hand touches it. Her eyes are covered, and an orange makes no sound.') },
        ],
        takeaways: [
          g('Ayat pancaindera ada tiga bahagian: siapa, buat apa, dengan apa.', 'A senses sentence has three parts: who, does what, with what.'),
          g('Saya melihat dengan mata. Saya mendengar dengan telinga.', 'I see with my eyes. I hear with my ears.'),
          g('Perbuatan dan anggota badan mesti sepadan.', 'The action and the body part must match.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: bagaimanakah kita membina ayat tentang pancaindera? Berikan satu contoh.', 'In your own words: how do we build a sentence about a sense? Give one example.'),
          ref: g('Kita sebut siapa, buat apa dan dengan apa. Contohnya, saya mendengar loceng dengan telinga.', 'We say who, does what, and with what. For example, I hear the bell with my ears.') },
      },
    ],
    keyIdeas: [
      { id: 'muka', text: g('Pada <b>muka</b> ada mata, hidung dan mulut. Muka ialah seluruh bahagian depan kepala.', 'On the face are the eyes, the nose and the mouth. The face is the whole front of the head.'),
        say: g('Apakah yang ada pada muka?', 'What is on the face?'), fig: body('muka', { labels: ['muka', 'mata', 'hidung', 'mulut'] }) },
      { id: 'mulut', text: g('Di dalam <b>mulut</b> ada gigi dan lidah. Kita menggosok gigi supaya gigi bersih.', 'Inside the mouth are the teeth and the tongue. We brush our teeth to keep them clean.'),
        say: g('Apakah yang ada di dalam mulut?', 'What is inside the mouth?') },
      { id: 'tangan', text: g('<b>Tangan</b> bermula dari bahu hingga ke jari. <b>Kaki</b> bermula dari bawah badan hingga ke hujung kaki.', 'Tangan is the whole arm and hand. Kaki is the whole leg and foot.'),
        say: g('Dalam bahasa Melayu, apakah tangan dan apakah kaki?', 'In Malay, what is tangan and what is kaki?'), fig: body('badan', { labels: ['tangan', 'kaki'], mark: ['tangan', 'kaki'] }) },
      { id: 'lima', text: g('Kita ada lima <b>pancaindera</b>: mata, telinga, hidung, lidah dan kulit.', 'We have five senses: eyes, ears, nose, tongue and skin.'),
        say: g('Apakah lima pancaindera?', 'What are the five senses?'), fig: LIMA },
      { id: 'tugas', text: g('<b>Mata</b> untuk melihat. <b>Telinga</b> untuk mendengar. <b>Hidung</b> untuk menghidu. <b>Lidah</b> untuk merasa. <b>Kulit</b> untuk menyentuh.', 'Eyes see. Ears hear. The nose smells. The tongue tastes. The skin touches.'),
        say: g('Apakah tugas setiap pancaindera?', 'What does each sense do?') },
      { id: 'ayat', text: g('Ayat pancaindera: <b>Saya mendengar loceng dengan telinga.</b> Perbuatan dan anggota badan mesti sepadan.', 'A senses sentence: I hear the bell with my ears. The action and the body part must match.'),
        say: g('Buat satu ayat tentang pancaindera.', 'Make one sentence about a sense.') },
    ],
    glossary: [
      { term: 'anggota badan', def: g('Bahagian badan kita, seperti kepala, tangan dan kaki.', 'The parts of our body, like the head, arms and legs.') },
      { term: 'muka', def: g('Bahagian depan kepala. Pada muka ada mata, hidung dan mulut.', 'The face: the front of the head, with the eyes, nose and mouth.') },
      { term: 'tangan', def: g('Bahagian badan dari bahu hingga ke jari.', 'The arm and hand, from the shoulder to the fingers.') },
      { term: 'kaki', def: g('Bahagian badan untuk berdiri dan berjalan, hingga ke hujung kaki.', 'The leg and foot, the part we stand and walk on.') },
      { term: 'pancaindera', def: g('Mata, telinga, hidung, lidah dan kulit. Pancaindera memberitahu kita tentang benda di sekeliling kita.', 'The five senses. They tell us about the things around us.') },
      { term: 'menghidu', def: g('Mengenal bau dengan hidung.', 'To smell: to notice a smell with the nose.') },
    ],
    quiz: [
      { type: 'widget', lesson: 'muka', ask: g('Tekan hidung.', 'Tap the nose.'),
        widget: findW('muka', 'hidung'),
        why: g('Ini hidung. Hidung ada di tengah muka, di bawah mata.', 'This is the nose, in the middle of the face, below the eyes.') },
      { type: 'choice', lesson: 'muka', fig: body('muka', { mark: 'rambut', q: true, alt: 'Muka seorang budak. Rambut bertanda.' }),
        ask: g('Apakah nama bahagian yang bertanda?', 'What is the name of the marked part?'),
        options: ['rambut', 'kepala', 'muka'], answer: 0, cols: true,
        why: g('Ini rambut. Rambut tumbuh di atas kepala.', 'This is the hair. It grows on the head.') },
      { type: 'widget', lesson: 'badan', ask: g('Tekan bahu.', 'Tap the shoulders.'),
        widget: findW('badan', 'bahu'),
        why: g('Ini bahu. Ada dua bahu, di kiri dan kanan leher.', 'These are the shoulders, one on each side of the neck.') },
      { type: 'choice', lesson: 'badan', fig: pic('bdn-bola', 'Ali menendang bola.'),
        ask: g('Ali menendang bola dengan …', 'Ali kicks the ball with his …'),
        options: ['kaki', 'tangan', 'bahu'], answer: 0, cols: true,
        why: g('Kita menendang bola dengan kaki.', 'We kick a ball with our feet.') },
      { type: 'choice', lesson: 'deria', text: g('Sebuah kereta membunyikan hon.', 'A car sounds its horn.'),
        ask: g('Kita tahu bunyi hon dengan …', 'We know the sound of the horn with our …'),
        options: ['telinga', 'mata', 'hidung'], answer: 0, cols: true,
        why: g('Hon ialah bunyi. Kita mendengar bunyi dengan telinga.', 'A horn is a sound. We hear sounds with our ears.') },
      { type: 'fill', lesson: 'deria', ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
        template: 'Lidah untuk {0}. Kulit untuk {1}.', bank: ['merasa', 'menyentuh', 'mendengar'], answers: ['merasa', 'menyentuh'],
        why: g('Lidah untuk merasa. Kulit untuk menyentuh.', 'The tongue is for tasting. The skin is for touching.') },
      { type: 'choice', lesson: 'ayat', ask: g('Ayat manakah yang betul?', 'Which sentence is right?'),
        options: ['Saya mendengar muzik dengan telinga.', 'Saya mendengar muzik dengan mata.', 'Saya melihat muzik dengan telinga.'], answer: 0,
        why: g('Muzik ialah bunyi. Kita mendengar dengan telinga.', 'Music is a sound. We hear with our ears.') },
      { type: 'widget', lesson: 'ayat', text: g('Bau roti itu sedap.', 'The bread smells good.'),
        ask: g('Bina ayat.', 'Build the sentence.'),
        widget: { type: 'build', words: ['Saya', 'menghidu', 'roti', 'dengan', 'hidung', '.'], extra: ['lidah'] },
        why: g('“Saya menghidu roti dengan hidung.” Menghidu sepadan dengan hidung.', 'Smelling goes with the nose.') },
    ],
    explain: [
      { q: g('Ali berkata, “Saya mendengar loceng dengan mata.” Apakah yang salah? Mengapa?', 'Ali says, “Saya mendengar loceng dengan mata.” What is wrong? Why?'),
        points: [g('Ali patut berkata telinga, bukan mata.', 'Ali should say telinga, not mata.'),
          g('Loceng membuat bunyi. Kita mendengar bunyi dengan telinga.', 'A bell makes a sound. We hear sounds with our ears.'),
          g('Mata untuk melihat, bukan untuk mendengar.', 'Eyes are for seeing, not for hearing.')],
        model: g('Ali patut berkata, “Saya mendengar loceng dengan telinga.” Loceng membuat bunyi, dan kita mendengar bunyi dengan telinga. Mata untuk melihat, bukan untuk mendengar.', 'Ali should say, “Saya mendengar loceng dengan telinga.” A bell makes a sound, and we hear sounds with our ears. Eyes are for seeing, not for hearing.') },
      { q: g('Bilik Siti gelap. Siti tidak dapat melihat bunga di atas meja. Tetapi Siti tahu ada bunga di situ. Bagaimanakah Siti tahu? Mengapa?', 'Siti’s room is dark. She cannot see the flowers on the table. But she knows they are there. How does she know? Why?'),
        points: [g('Siti menghidu bau bunga.', 'Siti smells the flowers.'),
          g('Dia menghidu bau dengan hidung.', 'She smells with her nose.'),
          g('Dalam gelap, mata tidak dapat melihat, tetapi hidung masih boleh menghidu.', 'In the dark the eyes cannot see, but the nose can still smell.')],
        model: g('Siti menghidu bau bunga dengan hidungnya. Dalam gelap, mata tidak dapat melihat, tetapi hidung masih boleh menghidu bau.', 'Siti smells the flowers with her nose. In the dark the eyes cannot see, but the nose can still smell.') },
    ],
    simulate: [
      { title: 'Kenali badan',
        intro: g('Tekan satu bahagian. Baca namanya dan tugasnya. Tukar gambar dengan butang di bawah.', 'Tap a part. Read its name and what it does. Change the picture with the buttons below.'),
        widget: { type: 'bdn-badan', view: 'badan' },
        prompts: [
          g('Tekan mata, telinga dan hidung. Apakah tugas setiap satu?', 'Tap the eyes, ears and nose. What does each one do?'),
          g('Lihat dalam mulut. Di manakah lidah? Di manakah gigi?', 'Look inside the mouth. Where is the tongue? Where are the teeth?'),
          g('Tekan tangan, kemudian jari. Apakah bezanya?', 'Tap tangan, then jari. What is the difference?'),
        ] },
      { title: 'Cari bahagian badan',
        intro: g('Baca nama bahagian, kemudian tekan bahagian itu pada gambar.', 'Read the name of the part, then tap it on the picture.'),
        screens: [
          { type: 'widget', ask: g('Tekan rambut.', 'Tap the hair.'),
            widget: findW('muka', 'rambut', {
              muka: ['Rambut tidak ada pada muka. Lihat bahagian atas kepala.', 'Hair is not on the face. Look at the top of the head.'],
              telinga: ['Telinga untuk mendengar. Rambut tumbuh di atas kepala.', 'Ears are for hearing. Hair grows on top of the head.'] }),
            hint: g('Rambut tumbuh di atas kepala.', 'Hair grows on top of the head.'),
            why: g('Ini rambut.', 'This is the hair.') },
          { type: 'widget', ask: g('Tekan mulut.', 'Tap the mouth.'),
            widget: findW('muka', 'mulut', {
              hidung: ['Hidung untuk menghidu. Mulut untuk makan dan bercakap.', 'The nose is for smelling. The mouth is for eating and talking.'],
              muka: ['Mulut ialah sebahagian kecil daripada muka. Cari bahagian itu.', 'The mouth is a small part of the face. Find that part.'] }),
            hint: g('Kita makan dan bercakap dengan mulut.', 'We eat and talk with our mouth.'),
            why: g('Ini mulut. Mulut ada di bawah hidung.', 'This is the mouth, below the nose.') },
          { type: 'widget', ask: g('Tekan gigi.', 'Tap the teeth.'),
            widget: findW('mulut', 'gigi', {
              lidah: ['Lidah lembut dan berwarna merah jambu. Gigi putih dan keras.', 'The tongue is soft and pink. Teeth are white and hard.'],
              mulut: ['Gigi ada di dalam mulut. Lihat ke dalam.', 'The teeth are inside the mouth. Look inside.'] }),
            hint: g('Gigi putih dan keras.', 'Teeth are white and hard.'),
            why: g('Ini gigi. Kita mengunyah makanan dengan gigi.', 'These are the teeth. We chew food with them.') },
          { type: 'widget', ask: g('Tekan bahu.', 'Tap the shoulders.'),
            widget: findW('badan', 'bahu', {
              leher: ['Leher ada satu sahaja. Bahu ada dua.', 'There is only one neck. There are two shoulders.'],
              tangan: ['Tangan bermula dari bahu. Cari bahagian paling atas tangan.', 'Tangan starts at the shoulder. Find the very top of the arm.'] }),
            hint: g('Tali beg sekolah ada pada bahu kita.', 'The straps of a school bag sit on our shoulders.'),
            why: g('Ini bahu. Ada dua bahu, di kiri dan kanan leher.', 'These are the shoulders, one on each side of the neck.') },
          { type: 'widget', ask: g('Tekan kaki.', 'Tap the legs.'),
            widget: findW('badan', 'kaki', {
              lutut: ['Lutut ialah sebahagian daripada kaki. Kaki lebih panjang.', 'The knee is part of the leg. Kaki is longer.'],
              tangan: ['Tangan ada pada bahagian atas badan. Kita berjalan dengan bahagian lain.', 'Tangan is on the top part of the body. We walk on another part.'] }),
            hint: g('Kita berdiri dan berjalan dengan kaki.', 'We stand and walk on our legs.'),
            why: g('Ini kaki. Kaki ialah seluruh bahagian dari bawah badan hingga ke hujung kaki.', 'This is kaki: the whole leg and foot.') },
          { type: 'widget', ask: g('Tekan kepala.', 'Tap the head.'),
            widget: findW('badan', 'kepala', {
              leher: ['Leher memegang kepala. Kepala ada di atas leher.', 'The neck holds the head. The head is above the neck.'] }),
            hint: g('Kepala ada di bahagian paling atas badan.', 'The head is at the very top of the body.'),
            why: g('Ini kepala. Kepala ada di atas leher.', 'This is the head. It is above the neck.') },
        ] },
      { title: 'Pancaindera mana?',
        intro: g('Baca apa yang berlaku. Pilih pancaindera yang memberitahu kita.', 'Read what happens. Choose the sense that tells us.'),
        screens: [
          { type: 'choice', text: g('Ada bau busuk dari tong sampah.', 'There is a bad smell from the rubbish bin.'), ask: PICK,
            options: ['hidung', 'mata', 'telinga'], answer: 0, cols: true,
            wrong: { 1: g('Mata boleh melihat tong sampah. Bolehkah mata tahu bau?', 'Eyes can see the bin. Can eyes tell a smell?'),
              2: g('Tong sampah tidak berbunyi. Bau busuk sampai ke bahagian lain.', 'The bin makes no sound. The bad smell reaches another part.') },
            hint: g('Busuk ialah bau.', 'Busuk is a smell.'),
            why: g('Kita menghidu bau busuk dengan hidung.', 'We smell a bad smell with our nose.') },
          { type: 'choice', text: g('Ali makan limau. Rasanya masam.', 'Ali eats a lime. It tastes sour.'), ask: PICK,
            options: ['lidah', 'gigi', 'kulit'], answer: 0, cols: true,
            wrong: { 1: g('Gigi mengunyah limau. Bolehkah gigi tahu rasa masam?', 'Teeth chew the lime. Can teeth tell a sour taste?'),
              2: g('Kulit tahu panas atau sejuk. Masam ialah rasa.', 'Skin tells hot or cold. Sour is a taste.') },
            hint: g('Masam ialah rasa.', 'Sour is a taste.'),
            why: g('Lidah merasa masam.', 'The tongue tastes sour things.') },
          { type: 'choice', text: g('Siti memegang ais. Ais itu sejuk.', 'Siti holds some ice. The ice is cold.'), ask: PICK,
            options: ['kulit', 'mata', 'lidah'], answer: 0, cols: true,
            wrong: { 1: g('Mata boleh melihat ais. Bolehkah mata tahu ais itu sejuk?', 'Eyes can see the ice. Can eyes tell that it is cold?'),
              2: g('Siti tidak makan ais itu. Dia memegangnya.', 'Siti is not eating the ice. She is holding it.') },
            hint: g('Panas atau sejuk: kita tahu apabila kita menyentuh.', 'Hot or cold: we know when we touch.'),
            why: g('Kulit pada tangan Siti tahu ais itu sejuk.', 'The skin on Siti’s hand tells her the ice is cold.') },
          { type: 'choice', text: g('Ada banyak bintang di langit malam.', 'There are many stars in the night sky.'), ask: PICK,
            options: ['mata', 'telinga', 'hidung'], answer: 0, cols: true,
            wrong: { 1: g('Bintang tidak berbunyi. Bolehkah kita mendengar bintang?', 'Stars make no sound. Can we hear them?'),
              2: g('Bintang tidak berbau. Bintang jauh di langit.', 'Stars have no smell. They are far away in the sky.') },
            hint: g('Bintang tidak berbunyi dan tidak berbau.', 'Stars make no sound and have no smell.'),
            why: g('Kita melihat bintang dengan mata.', 'We see the stars with our eyes.') },
          { type: 'choice', text: g('Kucing mengiau di luar rumah.', 'A cat miaows outside the house.'), ask: PICK,
            options: ['telinga', 'mata', 'kulit'], answer: 0, cols: true,
            wrong: { 1: g('Kucing itu di luar rumah. Bolehkah kita melihatnya dari dalam rumah?', 'The cat is outside. Can we see it from inside the house?'),
              2: g('Kita tidak menyentuh kucing itu. Kucing itu di luar rumah.', 'We are not touching the cat. It is outside the house.') },
            hint: g('Mengiau ialah bunyi.', 'Miaowing is a sound.'),
            why: g('Kita mendengar kucing mengiau dengan telinga.', 'We hear the cat miaow with our ears.') },
        ] },
    ],
  });
})();
