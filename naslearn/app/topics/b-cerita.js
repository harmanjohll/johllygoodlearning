/* NasLearn · Malay · Bercerita tentang gambar (Primary 2 lisan)
   Talking about a picture in Malay, as in the P2 oral assessment: saying
   siapa dan buat apa in a whole sentence, not one word (Seorang budak
   lelaki sedang bermain bola.), with sedang for what is happening in the
   picture (sedang, akan and sudah are taught in Kata kerja, b-kerja, and
   only pointed to here); adding di mana and bila (di taman, pada waktu
   petang; di for a place and pada for a time, as in Kata sendi nama and
   Hari, bulan dan waktu); saying how someone feels from clues in the
   picture and giving the reason with kerana (Saya rasa dia gembira kerana
   dia menang.; kerana is taught in Kata hubung); telling a picture story
   in order with pada mulanya, kemudian and akhirnya (mula-mula is avoided
   because it needs a hyphen); speaking clearly, in Malay only.
   Real mistakes worked on: a one word answer, naming things in a list,
   an English word in the middle of a Malay sentence, akan or sudah for
   something happening now, di for a time, and a feeling with no reason.
   Membina ayat (b-ayat) builds the same parts for writing; this topic uses
   them for speaking about a picture, with the clues that tell the time.
   Left out: questions about the child's own life (Pernahkah kamu...?),
   opinions beyond a feeling and its reason, and describing words.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic scenes (prefix bcr): a park in the afternoon, the beach in the
   morning, a bedroom at night, a kitchen in the morning, a race won, a
   dropped ice cream, a cockroach, a birthday present, the oral test; and
   story strips of three small pictures (rain, a hungry cat, a plant, a
   school morning).
   Three widgets of its own, registered here:
     bcr-bina  rows of parts (siapa, buat apa, di mana, bila); tap one in
               each row and the sentence above grows. Check marks the parts
               that do not fit the picture. Free in the Play tab.
     bcr-cari  a picture with rings round things in it; tap the rings that
               are clues (to a feeling, a reason or the time). Check marks
               the ones that are not clues.
     bcr-siri  three or four story pictures, shuffled; tap them in the order
               they happen. Each tap adds a line to the story below, with
               pada mulanya, kemudian or akhirnya in front. */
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
  const steps = (list) => box(`<div class="bcr-steps">${list.map(([lab, txt], i) => `<div><i>${i + 1}</i><span><small>${lab}</small><b>${txt}</b></span></div>`).join('')}</div>`);
  /** A list in Malay: a, b dan c. */
  const dan = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} dan ${list[list.length - 1]}`);
  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
  const SATU = ['tiada', 'satu', 'dua', 'tiga', 'empat', 'lima'];
  const ONE = ['no', 'one', 'two', 'three', 'four', 'five'];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  S.css('b-cerita', `
.pic-svg .bcr-thin{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .bcr-eye,.pic-svg .bcr-tear{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2}
.pic-svg .bcr-pole{fill:none;stroke:var(--ink2);stroke-width:4;stroke-linecap:round}
.pic-svg .bcr-tape{fill:none;stroke:var(--shu);stroke-width:3;stroke-linecap:round}
.pic-svg .bcr-rope{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-linecap:round}
.pic-svg .bcr-rain{fill:none;stroke:var(--ink3);stroke-width:2;stroke-linecap:round}
.pic-svg .bcr-ray{fill:none;stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .bcr-ray2{fill:none;stroke:var(--shu);stroke-width:2.4;stroke-linecap:round}
.pic-svg .bcr-glass{fill:color-mix(in srgb,var(--subj) 16%,var(--bg2))}
.pic-svg .bcr-dark{fill:color-mix(in srgb,var(--subj) 34%,var(--bg2))}
.pic-svg .bcr-drop{fill:var(--subj);opacity:.6}
.pic-svg .bcr-steam{fill:none;stroke:var(--ink3);stroke-width:1.8;stroke-linecap:round}
.pic-svg .bcr-t{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .bcr-z{font:700 15px var(--text);fill:var(--ink3)}
.pic-svg .bcr-arc1{fill:none;stroke:var(--shu);stroke-width:3}
.pic-svg .bcr-arc2{fill:none;stroke:var(--kin);stroke-width:3}
.pic-svg .bcr-arc3{fill:none;stroke:var(--subj);stroke-width:3}
.bcr-steps{display:grid;gap:8px;width:100%;max-width:400px;margin:0 auto}
.bcr-steps>div{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:center;padding:8px 12px 8px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bcr-steps i,.bcr-story i{font:700 18px/1 var(--text);font-style:normal;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--subj);border:1.5px solid var(--subj)}
.bcr-steps span{display:grid;gap:1px}
.bcr-steps small{font-size:15px;font-weight:700;color:var(--subj)}
.bcr-steps b{font:400 19px/1.35 var(--text)}
.bcr-bina{display:grid;gap:14px}
.bcr-said{font-size:23px;line-height:1.6;text-align:center;min-height:2.4em;padding:10px 8px;border-bottom:2.5px solid var(--ink3)}
.bcr-start{color:var(--ink)}
.bcr-part{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj);padding:0 2px}
.bcr-part.right{color:var(--ink);border-bottom-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
.bcr-part.wrong{color:var(--ink);border-bottom-color:var(--shu);background:color-mix(in srgb,var(--shu) 11%,transparent)}
.bcr-part.new{animation:bcr-pop .32s ease-out}
.bcr-gap{display:inline-block;width:66px;height:1.3em;vertical-align:middle;border:2px dashed var(--line2);border-radius:8px;margin:0 2px}
@keyframes bcr-pop{from{background:color-mix(in srgb,var(--subj) 22%,transparent)}to{background:transparent}}
.bcr-rows{display:grid;gap:12px}
.bcr-row{display:grid;gap:6px}
.bcr-lab{font:700 17px/1.3 var(--text);color:var(--ink)}
.bcr-lab .gloss{display:inline;margin:0 0 0 8px}
.bcr-chips{display:flex;flex-wrap:wrap;gap:8px}
.bcr-chip{appearance:none;font:400 18px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:48px;padding:8px 14px;text-align:left;cursor:pointer;touch-action:manipulation}
.bcr-chip:hover{border-color:var(--ink3)}
.bcr-chip:active{transform:translateY(2px)}
.bcr-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.bcr-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.bcr-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper));color:var(--ink)}
.bcr-note{font-size:16.5px;line-height:1.45;color:var(--ink2);text-align:center;min-height:24px;max-width:46ch;margin:0 auto}
.bcr-note .gloss{margin-top:2px}
.figbox:has(>.bcr-cari){padding:8px}
.bcr-cari{display:grid;gap:10px}
.bcr-pic{position:relative;width:100%;max-width:420px;margin:0 auto;container-type:inline-size}
.bcr-pic .pic-svg{max-width:none;width:100%}
.bcr-spot{position:absolute;appearance:none;margin:0;padding:0;border:2.5px dashed var(--subj);border-radius:50%;background:color-mix(in srgb,var(--paper) 15%,transparent);cursor:pointer;touch-action:manipulation}
.bcr-spot:hover{background:color-mix(in srgb,var(--subj) 12%,transparent)}
.bcr-spot[aria-pressed=true]{border:3.5px solid var(--subj);background:color-mix(in srgb,var(--subj) 22%,transparent)}
.bcr-spot.right{border:3.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 12%,transparent)}
.bcr-spot.wrong{border:3.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 18%,transparent)}
.bcr-spot:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.bcr-strip{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:6px;width:100%;max-width:440px;margin:0 auto}
.bcr-cell{position:relative;margin:0;border:1.5px solid var(--line2);border-radius:10px;background:var(--paper);padding:2px;overflow:hidden}
.bcr-cell .pic-svg{max-width:none;width:100%}
.bcr-num{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 15px/1 var(--text);background:var(--subj);color:var(--paper)}
.figbox:has(>.bcr-siri){padding:8px}
.bcr-siri{display:grid;gap:12px}
.bcr-frames{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:6px;width:100%;max-width:440px;margin:0 auto}
.bcr-frame{position:relative;appearance:none;margin:0;padding:2px;border:2px solid var(--line2);border-bottom-width:4px;border-radius:12px;background:var(--paper);cursor:pointer;touch-action:manipulation;min-height:64px}
.bcr-frame .pic-svg{max-width:none;width:100%}
.bcr-frame:hover{border-color:var(--ink3)}
.bcr-frame:active{transform:translateY(2px)}
.bcr-frame[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.bcr-frame.right{border-color:var(--ok)}
.bcr-frame.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bcr-frame:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.bcr-frame .bcr-num{opacity:0}
.bcr-frame[aria-pressed=true] .bcr-num{opacity:1}
.bcr-story{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.bcr-story li{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:center;font-size:19px;line-height:1.4;min-height:44px}
.bcr-story .bcr-w{color:var(--subj);font-weight:700}
.bcr-story .bcr-gap{width:100%;max-width:220px;height:30px}
.bcr-story li.wrong>span{color:var(--ink);background:color-mix(in srgb,var(--shu) 10%,transparent);border-radius:6px}
@media (prefers-reduced-motion:reduce){.bcr-part.new{animation:none}.bcr-chip:active,.bcr-frame:active{transform:none}}
`);

  /* ---------- drawing parts (the pic widget's classes, so both themes work) ---------- */
  const f1 = (n) => +(+n).toFixed(1);
  const place = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const flip = (x, inner) => `<g transform="matrix(-1 0 0 1 ${2 * x} 0)">${inner}</g>`;
  const ground = (y, a, b) => `<line class="ground" x1="${a == null ? 10 : a}" y1="${y}" x2="${b == null ? 330 : b}" y2="${y}"/>`;
  const pt = (x, y, deg, r) => { const t = deg * Math.PI / 180; return `${f1(x + Math.cos(t) * r)} ${f1(y + Math.sin(t) * r)}`; };
  const rays = (x, y, r1, r2, degs) => degs.map((a) => `M${pt(x, y, a, r1)}L${pt(x, y, a, r2)}`).join('');
  const SUN = (x, y, r) => { r = r || 13; return `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/><path class="bcr-ray" d="${rays(x, y, r + 5, r + 11, [0, 45, 90, 135, 180, 225, 270, 315])}"/>`; };
  /** Half a sun on a line: rising in the morning (kin), or low in the afternoon (shu), as in Hari, bulan dan waktu. */
  const HALF = (x, y, r, late) => `<path class="${late ? 'shu' : 'kin'}" d="M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z"/><path class="${late ? 'bcr-ray2' : 'bcr-ray'}" d="${rays(x, y, r + 6, r + 13, [200, 235, 270, 305, 340])}"/>`;
  const MOON = (x, y, k) => place(x, y, k || 1, '<path class="kin" d="M0 -17a17 17 0 1 0 15 25a13 13 0 1 1 -15 -25z"/>');
  const STARS = (list) => list.map(([x, y, r]) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 2.4}"/>`).join('');
  const CLOUD = (x, y, k) => place(x, y, k || 1, '<path class="fill" d="M-36 14a14 14 0 0 1 4 -26a18 18 0 0 1 32 -6a16 16 0 0 1 30 10a12 12 0 0 1 -6 22z"/>');
  const RAIN = (list) => `<path class="bcr-rain" d="${list.map(([x, y]) => `M${x} ${y}l-3 8`).join('')}"/>`;
  const BIRDS = (x, y) => `<path class="ink" d="M${x} ${y}q5 -5 10 0q5 -5 10 0M${x + 26} ${y - 10}q4 -4 8 0q4 -4 8 0"/>`;
  const TREE = (x, y, k) => place(x, y, k || 1, '<rect class="fill" x="-7" y="-62" width="14" height="62" rx="2"/><circle class="dye" cx="0" cy="-80" r="30"/>');
  const BALL = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${f1(x - r)} ${y}q${r} ${f1(r * 0.6)} ${2 * r} 0M${x} ${f1(y - r)}v${2 * r}" opacity=".7"/><circle class="ink" cx="${x}" cy="${y}" r="${r}"/>`;

  /* A person like S.PERSON, with a face that shows a feeling. */
  const HAIR = {
    short: '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>',
    long: '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>',
  };
  /** A tudung for a grown up woman (Emak, Cikgu), drawn behind the face. */
  const SCARF = '<path class="dye" d="M-17 -60a17 22 0 0 1 34 0v13q-17 11 -34 0z"/>';
  const WIDE = '<circle class="bcr-eye" cx="-4.6" cy="-62" r="3"/><circle class="bcr-eye" cx="4.6" cy="-62" r="3"/><circle class="dot" cx="-4.6" cy="-61.6" r="1.4"/><circle class="dot" cx="4.6" cy="-61.6" r="1.4"/>';
  /** A face centred on (0, -62). o.mood: happy, sad, scared, surprised, sleep (or none for a small smile);
      o.hair 'long'; o.scarf; o.down (looking down); o.tear; o.tache (a grown up's moustache). */
  const face = (o) => {
    const m = o.mood || '', dy = o.down ? 2.5 : 0;
    let f = (o.scarf ? SCARF : '') + '<circle class="paper" cx="0" cy="-62" r="13"/>' + (o.scarf ? '' : HAIR[o.hair === 'long' ? 'long' : 'short']);
    if (m === 'sleep') f += '<path class="bcr-thin" d="M-7 -62q2.5 2.5 5 0M2 -62q2.5 2.5 5 0"/>';
    else if (m === 'scared' || m === 'surprised') f += WIDE;
    else f += `<circle class="dot" cx="-4.5" cy="${-62 + dy}" r="1.6"/><circle class="dot" cx="4.5" cy="${-62 + dy}" r="1.6"/>`;
    if (m === 'sad') f += '<path class="bcr-thin" d="M-8.5 -65.5l4.5 -2.2M8.5 -65.5l-4.5 -2.2"/>';
    if (m === 'scared') f += '<path class="bcr-thin" d="M-8.5 -66.8l4.5 -2.4M8.5 -66.8l-4.5 -2.4"/>';
    if (m === 'surprised') f += '<path class="bcr-thin" d="M-8.5 -67.5q3.5 -3 7 0M1.5 -67.5q3.5 -3 7 0"/>';
    if (o.tache) f += '<path class="bcr-thin" d="M-5 -58.6q2.5 -2.2 5 0q2.5 -2.2 5 0"/>';
    f += m === 'happy' ? '<path class="ink" d="M-5.5 -56.5q5.5 6 11 0"/>'
      : m === 'sad' ? '<path class="ink" d="M-5 -52.5q5 -4.5 10 0"/>'
      : m === 'scared' ? '<path class="bcr-thin" d="M-5.5 -54l2.2 -2l2.2 2l2.2 -2l2.2 2l2.2 -2"/>'
      : m === 'surprised' ? '<ellipse class="dot" cx="0" cy="-54.5" rx="2.6" ry="3.4"/>'
      : m === 'sleep' ? '<path class="bcr-thin" d="M-3 -55.5q3 1.5 6 0"/>'
      : '<path class="ink" d="M-4 -56q4 3 8 0"/>';
    if (o.tear) f += '<path class="bcr-tear" d="M-6.5 -58.5q-2.4 3.6 0 5q2.4 -1.4 0 -5z"/>';
    return f;
  };
  const ARMS = {
    down: 'M-12 -42l-12 18M12 -42l12 18',
    up: 'M-12 -42l-12 -22M12 -42l12 -22',
    wide: 'M-12 -42l-22 -20M12 -42l22 -20',
    upR: 'M-12 -42l-12 18M12 -42l12 -22',
    run: 'M-12 -42l-14 -12M12 -42l12 20',
    scared: 'M-12 -42l-9 -3l1 -13M12 -42l9 -3l-1 -13',
    hold: 'M-12 -42l-6 12l8 4M12 -42l6 12l-8 4',
    out: 'M-12 -42l-16 8M12 -42l16 8',
  };
  const LEGS = {
    stand: 'M-7 -16l-4 16M7 -16l4 16', walk: 'M-7 -16l-9 16M7 -16l9 16', run: 'M-7 -16l-14 12M7 -16l12 16',
    back: 'M-7 -16l-11 16M7 -16l1 16', kick: 'M-7 -16l-5 16M7 -16l16 8', jump: 'M-7 -16l-7 9l3 6M7 -16l7 9l-3 6',
  };
  /** Standing on (x, y). o: the face options, arms and legs (a key above or a path), front (drawn on top), back (drawn first). */
  const kid = (x, y, k, o) => {
    o = o || {};
    const arms = ARMS[o.arms] || o.arms || ARMS.down, legs = LEGS[o.legs] || o.legs || LEGS.stand;
    return place(x, y, k, `${o.back || ''}<path class="fill" d="M-12 -46h24l4 30h-32z"/><path class="ink" d="${arms}${legs}"/>${face(o)}${o.front || ''}`);
  };
  /** Sitting with the hips on (x, y). The face is centred on (0, -46). */
  const sitter = (x, y, k, o) => {
    o = o || {};
    return place(x, y, k, `${o.back || ''}<path class="fill" d="M-11 -30h22l3 30h-28z"/><path class="ink" d="${o.arms || 'M-11 -26l-8 14M11 -26l8 14'}${o.legs || 'M-7 0l-2 22M7 0l2 22'}"/><g transform="translate(0 16)">${face(o)}</g>${o.front || ''}`);
  };
  /** A child lying asleep under a blanket, head at the left, on a mattress from x to x + w on the line y. */
  const SLEEPER = (x, y, w, o) => `<rect class="paper" x="${x}" y="${y - 10}" width="${w}" height="10" rx="3"/><ellipse class="paper" cx="${x + 18}" cy="${y - 14}" rx="14" ry="5"/>`
    + place(x + 20, y + 41, 0.85, face(Object.assign({ mood: 'sleep' }, o || {})))
    + `<path class="dye" d="M${x + 32} ${y - 10}v-8q0 -9 10 -9h${w - 50}q8 0 8 9v8z"/>`;
  /** An open book held in front of a sitting person, at (0, -18). */
  const BOOK = '<path class="paper" d="M0 -24q-9 -4 -16 -2v12q8 -2 16 2zM0 -24q9 -4 16 -2v12q-8 -2 -16 2z"/>';
  const PAPER = '<rect class="paper" x="-18" y="-34" width="36" height="25" rx="1"/><path class="bcr-thin" d="M0 -34v25M-14 -29h10M-14 -24h10M-14 -19h10M4 -29h10M4 -24h10M4 -19h8"/>';
  const BENCH = (a, b, y) => `<rect class="paper" x="${a + 4}" y="${y - 22}" width="${b - a - 8}" height="6" rx="2"/><path class="ink" d="M${a + 10} ${y - 16}v16M${b - 10} ${y - 16}v16M${a + 8} ${y + 7}v${160 - y - 7}M${b - 8} ${y + 7}v${160 - y - 7}"/><rect class="paper" x="${a}" y="${y}" width="${b - a}" height="7" rx="2"/>`;
  const TABLE = (a, b, y, floor) => `<rect class="fill" x="${a}" y="${y}" width="${b - a}" height="8" rx="2"/><path class="ink" d="M${a + 10} ${y + 8}V${floor}M${b - 10} ${y + 8}V${floor}"/>`;
  /** A cat sitting, facing us, standing on (0, 0); about 96 high at scale 1. */
  const CAT = '<g transform="translate(-172 -150)"><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/></g>';
  /** A cat curled up asleep, lying on (0, 0). */
  const CATNAP = '<path class="ink" d="M19 -5q12 1 9 -12"/><ellipse class="fill" cx="0" cy="-10" rx="22" ry="10"/><path class="fill" d="M-27 -20l-1 -10 7 5zM-15 -22l5 -8 1 9z"/><circle class="fill" cx="-19" cy="-14" r="9"/><path class="bcr-thin" d="M-24 -15q2 2 4 0M-17 -15q2 2 4 0"/>';
  const ZZ = (x, y, k) => `<text class="bcr-z" x="${x}" y="${y}"${k ? ` style="font-size:${f1(15 * k)}px"` : ''}>Z z</text>`;

  /* ---------- scenes ---------- */
  const SC = {}, ALT = {};
  const scene = (name, alt, svg) => { SC[name] = svg; ALT[name] = alt; S.scene(name, svg); };
  const pic = (name, alt) => ({ type: 'pic', scene: name, alt: alt || ALT[name] });

  scene('bcr-taman', 'Sebuah taman pada waktu petang. Matahari sudah rendah. Seorang budak lelaki sedang menendang bola. Seorang budak perempuan sedang bermain lompat tali. Seorang lelaki sedang membaca surat khabar di atas bangku. Seekor kucing sedang tidur di bawah pokok.',
    ground(160) + HALF(318, 160, 14, true) + BIRDS(132, 26)
    + TREE(38, 160, 1) + place(70, 160, 0.8, CATNAP) + ZZ(50, 124)
    + kid(110, 160, 0.95, { arms: 'run', legs: 'kick', mood: 'happy' }) + BALL(146, 150, 8) + '<path class="ink" opacity=".6" d="M160 144h10M158 153h8"/>'
    + BENCH(172, 238, 134) + sitter(205, 134, 1, { down: true, tache: true, arms: 'M-11 -26l-9 6l2 -8M11 -26l9 6l-2 -8', legs: 'M-7 0l-2 26M7 0l2 26', front: PAPER })
    + kid(276, 152, 0.92, { hair: 'long', mood: 'happy', arms: 'out', legs: 'jump' }) + '<path class="bcr-rope" d="M249 125Q252 172 276 166Q300 172 303 125"/>');

  scene('bcr-pantai', 'Pantai pada waktu pagi. Matahari baru terbit dari laut. Dua orang budak sedang membina istana pasir. Seorang lelaki sedang berenang di laut dan melambai.',
    '<path class="soft" d="M10 64h320v48H10z"/><path class="ink" opacity=".45" d="M20 80q15 -7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0M20 98q15 -7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0"/>'
    + HALF(46, 64, 15) + BIRDS(150, 28) + ground(160)
    + place(266, 143.6, 0.8, face({ mood: 'happy', tache: true })) + '<path class="ink" d="M276 106l14 -22"/>'
    + '<path class="soft" d="M240 106q8 -5 16 0t16 0t16 0t16 0V113H240z"/><path class="ink" opacity=".7" d="M240 106q8 -5 16 0t16 0t16 0t16 0"/>'
    + kid(54, 160, 0.95, { mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l16 16' }) + '<path class="ink" d="M81 135L96 149"/><path class="dye" d="M94 145l9 4l-4 9l-9 -4z"/>'
    + '<path class="paper" d="M106 160V136h6v-6h6v6h8v-6h6v6h8v-6h6v6h6V160Z"/><path class="ink" d="M129 130V112M123 160v-8a6 6 0 0 1 12 0v8"/><path class="dye" d="M129 112l12 4l-12 4z"/>'
    + kid(182, 160, 0.95, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-14 14M12 -42l12 18' }) + '<path class="ink" d="M152 140q5 -9 11 0"/><path class="dye" d="M149 140h17l-2 16h-13z"/>');

  scene('bcr-malam', 'Sebuah bilik pada waktu malam. Ada bulan dan bintang di luar tingkap. Lampu menyala. Kakak sedang membaca buku di atas katil. Adik sedang tidur.',
    ground(160)
    + '<rect class="paper" x="30" y="16" width="100" height="70" rx="3"/><rect class="bcr-dark" x="36" y="22" width="88" height="58"/>'
    + MOON(62, 46, 0.8) + STARS([[100, 34], [112, 64], [86, 70], [50, 72, 2]])
    + '<path class="ink" d="M80 22v58M36 51h88"/>'
    + SLEEPER(24, 160, 112)
    + ZZ(40, 130)
    + TABLE(144, 176, 128, 160) + '<path class="ink" d="M160 128v-12"/><path class="kin" d="M147 116h26l-5 -16h-16z"/><path class="ink" opacity=".55" d="M142 106l-7 -4M178 106l7 -4M160 94v-7"/>'
    + '<rect class="paper" x="186" y="88" width="12" height="72" rx="3"/><rect class="paper" x="318" y="114" width="10" height="46" rx="3"/><rect class="fill" x="190" y="128" width="134" height="16" rx="3"/><ellipse class="paper" cx="216" cy="114" rx="20" ry="8"/>'
    + sitter(230, 128, 1, { hair: 'long', down: true, arms: 'M-11 -26l-6 12l9 2M11 -26l6 12l-9 2', legs: 'M0 0', front: BOOK })
    + '<path class="dye" d="M204 142v-18q0 -6 8 -6h102q6 0 6 6v18z"/>');

  scene('bcr-dapur', 'Dapur pada waktu pagi. Matahari baru terbit di luar tingkap. Emak sedang memasak. Ali sedang makan roti di meja.',
    ground(160)
    + '<rect class="paper" x="22" y="16" width="96" height="66" rx="3"/><rect class="bcr-glass" x="28" y="22" width="84" height="54"/>'
    + HALF(56, 76, 12) + '<path class="ink" d="M70 22v54M28 49h84"/>'
    + TABLE(96, 196, 116, 160) + '<ellipse class="paper" cx="150" cy="114" rx="22" ry="5"/><path class="kin" d="M138 112q0 -9 12 -9q12 0 12 9z"/>'
    + '<path class="paper" d="M172 100h14l-2 14h-10z"/><path class="ink" d="M186 103q6 0 6 4t-6 4"/><path class="bcr-steam" d="M176 96q-3 -5 0 -10M182 96q-3 -5 0 -10"/>'
    + sitter(122, 130, 0.95, { mood: 'happy', arms: 'M-11 -26l12 4M11 -26l10 -6', legs: 'M-7 0l-2 30M7 0l2 30' })
    + '<path class="ink" d="M104 160v-22M140 160v-22M100 138h44"/>'
    + kid(250, 160, 1.12, { scarf: true, mood: 'happy', arms: 'M-12 -42l-10 18M12 -42l18 4' })
    + '<rect class="fill" x="276" y="112" width="54" height="48" rx="2"/><path class="ink" d="M286 124h34"/>'
    + '<path class="dot" d="M282 104q20 14 40 0z"/><path class="ink" d="M270 100l14 6"/><path class="bcr-steam" d="M294 96q-4 -6 0 -12M304 94q-4 -6 0 -12M314 96q-4 -6 0 -12"/>');

  scene('bcr-menang', 'Lumba lari. Seorang budak perempuan melepasi pita di garisan penamat. Dia mengangkat tangannya dan tersenyum. Seorang budak lelaki berlari di belakangnya.',
    SUN(40, 32, 13) + ground(160)
    + '<path class="bcr-pole" d="M160 160V36M312 160V36"/><rect class="paper" x="158" y="28" width="156" height="22" rx="3"/><text class="bcr-t" x="236" y="44">Penamat</text>'
    + '<path class="bcr-tape" d="M160 104q10 14 22 18M312 104q-10 14 -22 20"/>'
    + kid(70, 160, 0.85, { arms: 'run', legs: 'run' })
    + kid(236, 160, 1.2, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-26 -26M12 -42l26 -26', legs: 'run' }));

  scene('bcr-aiskrim', 'Hari panas. Seorang budak lelaki memegang kon yang kosong. Aiskrimnya jatuh ke tanah. Dia sedih dan menangis. Ada kereta aiskrim di belakangnya.',
    SUN(40, 30, 13) + ground(160)
    + '<rect class="paper" x="226" y="100" width="86" height="48" rx="4"/><rect class="dye" x="226" y="100" width="86" height="10"/><path class="ink" d="M269 100V48"/>'
    + '<path class="dye" d="M227 52a42 20 0 0 1 84 0q-10.5 -6 -21 0q-10.5 -6 -21 0q-10.5 -6 -21 0q-10.5 -6 -21 0z"/>'
    + '<path class="kin" d="M262 120l7 16l7 -16z"/><circle class="shu" cx="269" cy="116" r="7"/>'
    + '<circle class="dot" cx="244" cy="152" r="8"/><circle class="paper" cx="244" cy="152" r="3"/><circle class="dot" cx="296" cy="152" r="8"/><circle class="paper" cx="296" cy="152" r="3"/>'
    + '<path class="shu" d="M172 160q-1 -13 14 -14q15 1 14 14z"/><circle class="shu" cx="166" cy="152" r="2.2"/><circle class="shu" cx="206" cy="151" r="2"/>'
    + kid(104, 160, 1.15, { mood: 'sad', tear: true, arms: 'M-12 -42l-12 18M12 -42l26 4', front: '<path class="kin" d="M38 -38l-7 -15h14z"/><path class="bcr-thin" d="M34 -49l7 4M33 -45l8 3"/>' }));

  scene('bcr-lipas', 'Di dalam rumah. Siti melangkah ke belakang. Matanya terbuka luas dan tangannya diangkat. Seekor lipas sedang berlari di atas lantai.',
    ground(160)
    + '<rect class="paper" x="262" y="40" width="54" height="120" rx="2"/><circle class="dot" cx="306" cy="104" r="3"/>'
    + '<rect class="paper" x="24" y="30" width="64" height="44" rx="3"/><rect class="bcr-glass" x="29" y="35" width="54" height="34"/>' + SUN(56, 52, 7).replace(/bcr-ray"/, 'bcr-ray" opacity=".8"')
    + kid(110, 160, 1.15, { hair: 'long', mood: 'scared', arms: 'scared', legs: 'back' })
    + '<g transform="translate(206 156) rotate(-8)"><path class="ink" d="M-10 -2l-8 -6M-10 2l-9 4M0 -4l-2 -9M0 4l-2 8M9 -3l6 -8M9 3l7 7M15 -2q12 -10 22 -10M15 1q12 -4 22 4"/><ellipse class="dot" cx="0" cy="0" rx="16" ry="7"/><path class="bcr-thin" d="M-14 0h28" opacity=".5"/></g>'
    + '<path class="ink" opacity=".6" d="M182 140l-8 -2M180 150h-9M168 112l-6 -6M172 100l-3 -8M180 108l6 -6"/>');

  scene('bcr-hadiah', 'Majlis hari jadi. Ada belon dan sebiji kek dengan lilin di atas meja. Seorang budak lelaki memegang sebuah hadiah. Mulutnya terbuka dan matanya terbuka luas.',
    '<path class="ink" d="M34 43q-4 20 4 40M58 35q4 20 -2 46M306 41q-4 18 2 36"/><circle class="kin" cx="34" cy="30" r="13"/><circle class="dye" cx="58" cy="22" r="13"/><circle class="fill" cx="306" cy="28" r="13"/>'
    + ground(160) + TABLE(176, 316, 126, 160)
    + '<rect class="fill" x="210" y="104" width="76" height="22" rx="3"/><path class="dye" d="M210 112q6.3 6 12.7 0t12.7 0t12.7 0t12.7 0t12.7 0t12.7 0v-8h-76z"/>'
    + [228, 248, 268].map((x) => `<rect class="paper" x="${x - 2.5}" y="90" width="5" height="14" rx="1"/><path class="kin" d="M${x} 80c4 5 4 9 0 10c-4 -1 -4 -5 0 -10z"/>`).join('')
    + kid(104, 160, 1.15, { mood: 'surprised', arms: 'M-12 -42l-10 14l12 4M12 -42l10 14l-12 4',
      front: '<rect class="dye" x="-22" y="-38" width="44" height="30" rx="2"/><rect class="kin" x="-4" y="-38" width="8" height="30"/><path class="kin" d="M0 -38q-14 -12 -14 -2q0 4 14 2q14 2 14 -2q0 -10 -14 2z"/>' }));

  scene('bcr-lisan', 'Ujian lisan. Seorang murid perempuan duduk di depan cikgu. Ada sekeping gambar di atas meja. Murid itu memandang cikgu dan bercakap.',
    '<rect class="paper" x="104" y="14" width="132" height="58" rx="4"/><path class="ink" opacity=".35" d="M118 30h44M118 44h36M118 58h40M180 30h42M186 44h36"/>'
    + ground(160) + TABLE(110, 232, 116, 160)
    + '<rect class="paper" x="148" y="104" width="46" height="12" rx="1" transform="rotate(-6 171 110)"/>'
    + sitter(76, 124, 1.05, { hair: 'long', mood: 'happy', arms: 'M-11 -26l8 14l10 -2M11 -26l10 10l6 -2', legs: 'M-7 0l-2 36M7 0l2 36' })
    + '<path class="ink" opacity=".6" d="M102 66l8 -4M104 76h9M102 86l8 4"/>'
    + '<rect class="fill" x="48" y="124" width="54" height="7" rx="2"/><path class="ink" d="M54 131v29M96 131v29"/>'
    + flip(272, sitter(272, 124, 1.15, { scarf: true, mood: 'happy', arms: 'M-11 -26l8 14l12 -2M11 -26l6 14l10 -2', legs: 'M-7 0l-2 36M7 0l2 36' }))
    + '<rect class="fill" x="244" y="124" width="58" height="7" rx="2"/><path class="ink" d="M250 131v29M296 131v29"/>');

  /* ---------- story strips: small pictures, viewBox 0 0 110 100, ground at 92 ---------- */
  const FG = '<line class="ground" x1="4" y1="92" x2="106" y2="92"/>';
  const WIN = (inner) => `<rect class="paper" x="6" y="10" width="52" height="50" rx="2"/><rect class="bcr-glass" x="10" y="14" width="44" height="42"/>${inner}<path class="ink" d="M32 14v42M10 35h44"/>`;
  const POT = (x) => `<path class="dye" d="M${x - 15} 70h30l-4 22h-22z"/><path class="ink" d="M${x - 16} 70h32"/>`;
  const FR = {
    hujan1: { alt: 'Gambar 1. Hari hujan. Ali berdiri di tepi tingkap dan memegang bola. Dia sedih.', say: 'hari hujan.',
      svg: FG + WIN(CLOUD(34, 24, 0.5) + RAIN([[18, 36], [28, 44], [40, 38], [48, 48], [22, 50], [36, 52]])) + kid(84, 92, 0.82, { mood: 'sad', arms: 'hold', front: BALL(0, -28, 7) }) },
    hujan2: { alt: 'Gambar 2. Hujan berhenti. Matahari keluar dan ada pelangi. Ali tersenyum dan menunjuk ke tingkap.', say: 'hujan berhenti.',
      svg: FG + WIN('<path class="bcr-arc1" d="M12 54a20 20 0 0 1 40 0"/><path class="bcr-arc2" d="M16 54a16 16 0 0 1 32 0"/><path class="bcr-arc3" d="M20 54a12 12 0 0 1 24 0"/><circle class="kin" cx="44" cy="24" r="6"/>') + kid(84, 92, 0.82, { mood: 'happy', arms: 'M-12 -42l-16 -14M12 -42l12 18' }) },
    hujan3: { alt: 'Gambar 3. Ali bermain bola di taman. Matahari bersinar. Dia gembira.', say: 'Ali bermain bola di taman.',
      svg: FG + SUN(92, 16, 7) + TREE(18, 92, 0.6) + kid(54, 92, 0.82, { mood: 'happy', arms: 'run', legs: 'kick' }) + BALL(82, 86, 6) },
    kucing1: { alt: 'Gambar 1. Seekor kucing duduk di depan pintu. Siti melihat kucing itu.', say: 'seekor kucing duduk di depan pintu.',
      svg: FG + '<rect class="paper" x="8" y="18" width="34" height="74" rx="2"/><circle class="dot" cx="35" cy="58" r="2.4"/>' + place(58, 92, 0.36, CAT) + kid(88, 92, 0.82, { hair: 'long', mood: 'surprised' }) },
    kucing2: { alt: 'Gambar 2. Siti menuang susu ke dalam mangkuk. Kucing itu duduk di sebelah mangkuk.', say: 'Siti memberi susu kepada kucing itu.',
      svg: FG + kid(28, 92, 0.82, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l18 6' }) + '<path class="paper" d="M44 50l12 -4l5 12l-12 4z"/><path class="bcr-drop" d="M58 64q2 4 0 6q-2 -2 0 -6zM58 74q2 4 0 6q-2 -2 0 -6z"/>'
        + '<path class="paper" d="M46 84h26q-2 8 -13 8t-13 -8z"/>' + place(90, 92, 0.36, CAT) },
    kucing3: { alt: 'Gambar 3. Kucing itu tidur di atas tikar. Siti tersenyum.', say: 'kucing itu tidur.',
      svg: FG + '<ellipse class="soft" cx="36" cy="90" rx="30" ry="4"/>' + place(38, 90, 0.8, CATNAP) + ZZ(26, 62, 0.9) + kid(86, 92, 0.82, { hair: 'long', mood: 'happy' }) },
    pokok1: { alt: 'Gambar 1. Ali memasukkan sebiji biji benih ke dalam pasu.', say: 'Ali menanam biji benih di dalam pasu.',
      svg: FG + kid(32, 92, 0.82, { mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l24 2' }) + '<circle class="dot" cx="64" cy="58" r="2.4"/><path class="bcr-thin" d="M64 63v4" stroke-dasharray="2 3"/>' + POT(74) },
    pokok2: { alt: 'Gambar 2. Ali menyiram pokok kecil di dalam pasu itu.', say: 'Ali menyiram pokok kecil itu.',
      svg: FG + kid(28, 92, 0.82, { mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l20 0' }) + '<path class="dye" d="M44 48h14v12h-14z"/><path class="dye" d="M58 51l12 -4l1 3l-12 5z"/><path class="ink" d="M46 48q5 -7 10 0"/>'
        + '<path class="bcr-drop" d="M73 52q2 4 0 6q-2 -2 0 -6zM78 58q2 4 0 6q-2 -2 0 -6zM72 62q2 4 0 6q-2 -2 0 -6z"/>' + POT(80) + '<path class="ink" d="M80 70v-8"/><path class="fill" d="M80 64q-7 -1 -8 -6q6 0 8 6zM80 63q7 -1 8 -6q-6 0 -8 6z"/>' },
    pokok3: { alt: 'Gambar 3. Pokok di dalam pasu itu sudah tinggi dan berbunga. Ali gembira.', say: 'pokok itu berbunga.',
      svg: FG + kid(30, 92, 0.82, { mood: 'happy', arms: 'up' }) + POT(78) + '<path class="ink" d="M78 70V34"/><path class="fill" d="M78 58q-12 -1 -14 -9q11 0 14 9zM78 48q12 -1 14 -9q-11 0 -14 9z"/>'
        + [0, 72, 144, 216, 288].map((a) => { const r = (a - 90) * Math.PI / 180; return `<circle class="shu" cx="${f1(78 + Math.cos(r) * 7)}" cy="${f1(28 + Math.sin(r) * 7)}" r="5.5"/>`; }).join('') + '<circle class="kin" cx="78" cy="28" r="4.5"/>' },
    pagi1: { alt: 'Gambar 1. Matahari baru terbit. Amin bangun tidur dan duduk di atas katil.', say: 'Amin bangun tidur.',
      svg: FG + '<rect class="paper" x="66" y="8" width="38" height="34" rx="2"/><rect class="bcr-glass" x="70" y="12" width="30" height="26"/>' + HALF(85, 38, 7) + '<path class="ink" d="M85 12v26"/>'
        + '<rect class="paper" x="6" y="50" width="8" height="42" rx="2"/><rect class="fill" x="10" y="72" width="76" height="10" rx="2"/><path class="ink" d="M80 82v10"/>'
        + sitter(30, 72, 0.7, { mood: 'happy', arms: 'up', legs: 'M0 0' }) + '<path class="dye" d="M22 80v-9q0 -4 6 -4h52q4 0 4 4v9z"/>' },
    pagi2: { alt: 'Gambar 2. Amin makan roti dan minum susu di meja.', say: 'Amin makan roti dan minum susu.',
      svg: FG + TABLE(46, 104, 62, 92) + '<ellipse class="paper" cx="66" cy="60" rx="13" ry="3.5"/><path class="kin" d="M58 59q0 -7 8 -7q8 0 8 7z"/><path class="paper" d="M84 46h11l-2 14h-7z"/>'
        + sitter(30, 74, 0.82, { mood: 'happy', arms: 'M-11 -26l14 2M11 -26l12 -2', legs: 'M-7 0l-2 18M7 0l2 18' }) + '<path class="ink" d="M16 92v-14M44 92v-14M12 78h36"/>' },
    pagi3: { alt: 'Gambar 3. Amin membawa beg dan berjalan ke sekolah.', say: 'Amin pergi ke sekolah.',
      svg: FG + SUN(16, 14, 6) + place(80, 92, 0.42, '<path class="ink" d="M0 -76v-30"/><path class="shu" d="M0 -106h20v12h-20z"/><rect class="fill" x="-58" y="-62" width="116" height="62"/><path class="dye" d="M-66 -62h132l-12 -14h-108z"/><rect class="paper" x="-48" y="-50" width="14" height="14"/><rect class="paper" x="-26" y="-50" width="14" height="14"/><rect class="paper" x="12" y="-50" width="14" height="14"/><rect class="paper" x="34" y="-50" width="14" height="14"/><rect class="paper" x="-10" y="-32" width="20" height="32"/>')
        + kid(34, 92, 0.82, { mood: 'happy', legs: 'walk', back: '<rect class="dye" x="-22" y="-46" width="12" height="22" rx="3"/>' }) },
  };
  const story = (...keys) => keys.map((k) => FR[k]);
  const HUJAN = story('hujan1', 'hujan2', 'hujan3');
  const KUCING = story('kucing1', 'kucing2', 'kucing3');
  const POKOK = story('pokok1', 'pokok2', 'pokok3');
  const PAGI = story('pagi1', 'pagi2', 'pagi3');
  const frameSvg = (f) => `<svg class="pic-svg" viewBox="0 0 110 100" role="img" aria-label="${esc(f.alt)}">${f.svg}</svg>`;
  /** The pictures of a story side by side, numbered, as a figure. */
  const strip = (frames) => box(`<div class="bcr-strip" style="--n:${frames.length}">${frames.map((f, i) => `<figure class="bcr-cell"><span class="bcr-num" aria-hidden="true">${i + 1}</span>${frameSvg(f)}</figure>`).join('')}</div>`);
  const TIME = { 3: ['Pada mulanya', 'Kemudian', 'Akhirnya'], 4: ['Pada mulanya', 'Kemudian', 'Selepas itu', 'Akhirnya'] };

  /* ---------- bcr-bina: tap one part in each row; the sentence grows ----------
     cfg: rows [{ q: ['Siapa?', 'Who?'], opts: ['Seorang budak lelaki', ...], answer: 0 }] (answer: the
          index that fits the picture; leave it out in the Play tab), start (words already there, before
          the rows), end ('.' by default), wrong { 'option text': g(ms, en) } for a part that does not fit.
     Tap a part to put it in; tap it again to take it out; tap another in the same row to swap.
     Marked by Check when a row has an answer, unless in ctx.figure or ctx.free mode. */
  S.widget('bcr-bina', (host, cfg, ctx) => {
    const rows = cfg.rows || [];
    const marked = !ctx.figure && !ctx.free && rows.some((r) => r.answer != null);
    const end = cfg.end == null ? '.' : cfg.end;
    const pick = rows.map(() => null), mark = rows.map(() => '');
    let fresh = -1, locked = false;
    const w = el('div', 'bcr-bina');
    w.innerHTML = `<div class="bcr-said"></div>
      <div class="bcr-rows">${rows.map((r, k) => `<div class="bcr-row"><div class="bcr-lab">${esc(r.q[0])}<span class="gloss">${esc(r.q[1])}</span></div><div class="bcr-chips" role="group" aria-label="${esc(r.q[0])}">${r.opts.map((o, j) => `<button type="button" class="bcr-chip" data-r="${k}" data-o="${j}" aria-pressed="false">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="bcr-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const said = w.querySelector('.bcr-said'), noteEl = w.querySelector('.bcr-note');
    const chips = [...w.querySelectorAll('.bcr-chip')];
    const TAP = rows.length > 1 ? ['Pilih satu daripada setiap baris.', 'Choose one from each row.'] : ['Tekan satu untuk menambahnya.', 'Tap one to add it.'];
    const note = (ms, en) => { noteEl.innerHTML = g(esc(ms), esc(en)); };
    const text = (k) => (pick[k] == null ? '' : rows[k].opts[pick[k]]);
    const full = () => rows.every((_, k) => pick[k] != null);
    const sentence = () => [cfg.start, ...rows.map((_, k) => text(k))].filter(Boolean).join(' ') + (full() ? end : '');
    function paint() {
      const bits = rows.map((_, k) => (pick[k] == null ? '<span class="bcr-gap" aria-hidden="true"></span>'
        : `<span class="bcr-part${mark[k] ? ' ' + mark[k] : ''}${k === fresh && !S.reducedMotion() ? ' new' : ''}">${esc(text(k))}</span>`));
      said.innerHTML = (cfg.start ? `<span class="bcr-start">${esc(cfg.start)}</span> ` : '') + bits.join(' ') + (full() && end ? esc(end) : '');
      said.setAttribute('aria-label', `Ayat kamu: ${sentence() || 'belum ada'}`);
      chips.forEach((b) => {
        const k = +b.dataset.r, on = pick[k] === +b.dataset.o;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('right', on && mark[k] === 'right');
        b.classList.toggle('wrong', on && mark[k] === 'wrong');
      });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.bcr-chip'); if (!b) return;
      const k = +b.dataset.r, j = +b.dataset.o, was = pick[k], t = rows[k].opts[j];
      mark.fill('');
      let ms, en;
      if (was === j) { pick[k] = null; fresh = -1; ms = `Kamu membuang “${t}”.`; en = 'You took a part out.'; }
      else if (was == null) { pick[k] = j; fresh = k; ms = `Kamu memilih “${t}”.`; en = 'You chose a part.'; }
      else { pick[k] = j; fresh = k; ms = `Kamu menukar “${rows[k].opts[was]}” kepada “${t}”.`; en = 'You swapped a part.'; }
      if (full()) { ms += ` Ayat kamu: ${sentence()}`; en += ' Your sentence is whole. Read it out loud.'; }
      else if (rows.length > 1 && pick.some((p) => p != null)) { ms += ' Sekarang pilih daripada baris yang lain.'; en += ' Now choose from the other rows.'; }
      note(ms, en);
      S.sfx('tap'); paint(); ctx.changed();
      if (full() && S.pref('readAloud', false)) S.speak(sentence());
    });
    note(...TAP); paint();
    return {
      speak: () => `${sentence() ? `Ayat kamu: ${sentence()}. ` : ''}${rows.map((r) => `${r.q[0]} ${r.opts.join(', ')}`).join('. ')}`,
      ready: () => !marked || full(),
      check() {
        if (!marked) return { ok: true };
        const bad = rows.map((_, k) => k).filter((k) => rows[k].answer != null && pick[k] !== rows[k].answer);
        rows.forEach((r, k) => { mark[k] = r.answer == null ? '' : bad.includes(k) ? 'wrong' : 'right'; });
        fresh = -1; paint();
        if (!bad.length) { note(`Ayat kamu: ${sentence()}`, 'Your sentence fits the picture.'); return { ok: true }; }
        if (bad.length === 1) note('Bahagian yang bertanda perlu dilihat semula.', 'The part marked needs another look.');
        else note('Bahagian yang bertanda perlu dilihat semula.', 'The parts marked need another look.');
        const t = text(bad[0]);
        return { ok: false, msg: (cfg.wrong && cfg.wrong[t]) || g(`Lihat gambar sekali lagi. Adakah gambar itu menunjukkan “${esc(t)}”?`, 'Look at the picture again. Does it show that?') };
      },
      retry() {
        rows.forEach((_, k) => { if (mark[k] === 'wrong') pick[k] = null; });
        mark.fill(''); fresh = -1; note(...TAP); paint();
      },
      reveal() {
        rows.forEach((r, k) => { if (r.answer != null) { pick[k] = r.answer; mark[k] = 'right'; } });
        fresh = -1; paint(); note(`Inilah ayat untuk gambar ini: ${sentence()}`, 'Here is the sentence for this picture.');
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- bcr-cari: tap the clues in a picture ----------
     cfg: scene (a bcr scene), alt, spots [{ x, y, r, ms: 'mukanya', en: 'her face', ok: true, no: g(ms, en) }]
          in the picture's units (340 by 172; r at least 24, so each ring is at least 46 px wide on a phone).
     Each ring is a button. Tap to choose it, tap again to take it back.
     Marked by Check unless in ctx.figure or ctx.free mode. */
  S.widget('bcr-cari', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const spots = cfg.spots || [];
    const sel = new Set(), mk = spots.map(() => '');
    let locked = false;
    const pc = (v, of) => `${f1(v / of * 100)}%`;
    // Each ring sits on its spot and is never smaller than 46 px across. The cqw lines follow the % lines as a fallback.
    const cq = (v) => `${f1(v / 340 * 100)}cqw`;
    const ring = (s) => `left:${pc(s.x - s.r, 340)};top:${pc(s.y - s.r, 172)};width:${pc(2 * s.r, 340)};height:${pc(2 * s.r, 172)};`
      + `width:max(46px,${cq(2 * s.r)});height:max(46px,${cq(2 * s.r)});left:calc(${cq(s.x)} - max(23px,${cq(s.r)}));top:calc(${cq(s.y)} - max(23px,${cq(s.r)}))`;
    const w = el('div', 'bcr-cari');
    w.innerHTML = `<div class="bcr-pic"><svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || ALT[cfg.scene] || 'Gambar')}">${SC[cfg.scene] || ''}</svg>`
      + spots.map((s, i) => `<button type="button" class="bcr-spot" data-i="${i}" aria-pressed="false" aria-label="${esc(s.ms)}" style="${ring(s)}"></button>`).join('')
      + '</div><div class="bcr-note" aria-live="polite"></div>';
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.bcr-spot')], noteEl = w.querySelector('.bcr-note');
    const TAP = ['Tekan bulatan dalam gambar untuk memilihnya.', 'Tap a ring in the picture to choose it.'];
    const note = (ms, en) => { noteEl.innerHTML = g(esc(ms), esc(en)); };
    const chosen = (key) => spots.map((s, i) => i).filter((i) => sel.has(i)).map((i) => spots[i][key]);
    const oks = (key) => spots.filter((s) => s.ok).map((s) => s[key]);
    const done = () => note(`Petunjuknya: ${dan(oks('ms'))}.`, `The ${oks('en').length > 1 ? 'clues' : 'clue'}: ${and(oks('en'))}.`);
    function paint() {
      btns.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(sel.has(i)));
        b.classList.toggle('right', mk[i] === 'right');
        b.classList.toggle('wrong', mk[i] === 'wrong');
      });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.bcr-spot'); if (!b) return;
      const i = +b.dataset.i, s = spots[i];
      mk.fill('');
      if (sel.has(i)) sel.delete(i); else sel.add(i);
      const now = chosen('ms');
      if (sel.has(i)) note(`Kamu memilih ${s.ms}.${now.length > 1 ? ` Pilihan kamu: ${dan(now)}.` : ''}`, `You chose ${s.en}.`);
      else note(`Kamu membuang ${s.ms}.${now.length ? ` Pilihan kamu: ${dan(now)}.` : ''}`, `You took back ${s.en}.`);
      S.sfx('tap'); paint(); ctx.changed();
    });
    note(...TAP); paint();
    return {
      speak: () => `Dalam gambar, ada bulatan pada ${dan(spots.map((s) => s.ms))}.`,
      ready: () => !marked || sel.size > 0,
      check() {
        if (!marked) return { ok: true };
        const extra = [...sel].filter((i) => !spots[i].ok), miss = spots.map((s, i) => i).filter((i) => spots[i].ok && !sel.has(i));
        if (!extra.length && !miss.length) { spots.forEach((s, i) => { mk[i] = s.ok ? 'right' : ''; }); paint(); done(); return { ok: true }; }
        extra.forEach((i) => { mk[i] = 'wrong'; }); paint();
        if (extra.length) {
          note('Bulatan yang bertanda perlu dilihat semula.', extra.length === 1 ? 'The ring marked needs another look.' : 'The rings marked need another look.');
          const s = spots[extra[0]];
          return { ok: false, msg: s.no || g(`${cap(s.ms)} tidak menunjukkan itu. Lihat sekali lagi.`, `${cap(s.en)} does not show that. Look again.`) };
        }
        const n = miss.length;
        note(`Pilihan kamu: ${dan(chosen('ms'))}.`, `You chose ${and(chosen('en'))}.`);
        return { ok: false, msg: g(`Ada ${SATU[n] || n} lagi petunjuk untuk dicari.`, `There ${n === 1 ? 'is' : 'are'} ${ONE[n] || n} more ${n === 1 ? 'clue' : 'clues'} to find.`) };
      },
      retry() {
        [...sel].forEach((i) => { if (mk[i] === 'wrong') sel.delete(i); });
        mk.fill(''); paint();
        const now = chosen('ms');
        if (now.length) note(`Pilihan kamu: ${dan(now)}. ${TAP[0]}`, TAP[1]); else note(...TAP);
      },
      reveal() {
        sel.clear(); spots.forEach((s, i) => { if (s.ok) sel.add(i); mk[i] = s.ok ? 'right' : ''; });
        paint(); done();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- bcr-siri: put story pictures in order ----------
     cfg: frames [{ svg, alt, say }] in the right order (svg in a 110 by 100 box; say: what happens, as it
          reads after a time word, 'hari hujan.'), words (the time words for each place; by default
          pada mulanya, kemudian, akhirnya, with selepas itu for a fourth), seed.
     The pictures are shown shuffled. Tap one to make it the next part of the story; tap a numbered
     picture to take it out. The story grows below, one line per picture. Marked by Check unless in
     ctx.figure or ctx.free mode. */
  S.widget('bcr-siri', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const frames = cfg.frames || [];
    const n = frames.length;
    const words = cfg.words || TIME[n] || TIME[3];
    const shown = S.shuffled(frames, frames.map((f) => f.say).join('') + (cfg.seed || '')).map(([, i]) => i);
    const seq = [];
    let mk = [], locked = false;
    const w = el('div', 'bcr-siri');
    w.innerHTML = `<div class="bcr-frames" role="group" aria-label="Gambar cerita" style="--n:${n}">${shown.map((i) => `<button type="button" class="bcr-frame" data-f="${i}" aria-pressed="false" aria-label="${esc(frames[i].alt.replace(/^Gambar \d+\. /, ''))}"><span class="bcr-num" aria-hidden="true"></span>${frameSvg(Object.assign({}, frames[i], { alt: frames[i].alt.replace(/^Gambar \d+\. /, '') }))}</button>`).join('')}</div>
      <ol class="bcr-story" aria-label="Cerita kamu"></ol><div class="bcr-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.bcr-frame')], list = w.querySelector('.bcr-story'), noteEl = w.querySelector('.bcr-note');
    const TAP = ['Tekan gambar yang berlaku dahulu. Kemudian tekan gambar yang seterusnya.', 'Tap the picture that happens first. Then tap the next one.'];
    const note = (ms, en) => { noteEl.innerHTML = g(esc(ms), esc(en)); };
    const lineOf = (k) => `${words[k]}, ${frames[seq[k]].say}`;
    const story = () => seq.map((_, k) => lineOf(k)).join(' ');
    function paint() {
      btns.forEach((b) => {
        const i = +b.dataset.f, at = seq.indexOf(i);
        b.setAttribute('aria-pressed', String(at !== -1));
        b.querySelector('.bcr-num').textContent = at === -1 ? '' : String(at + 1);
        b.classList.toggle('right', at !== -1 && mk[at] === 'right');
        b.classList.toggle('wrong', at !== -1 && mk[at] === 'wrong');
      });
      list.innerHTML = frames.map((_, k) => `<li class="${mk[k] || ''}"><i>${k + 1}</i><span>${k < seq.length ? `<span class="bcr-w">${esc(words[k])},</span> ${esc(frames[seq[k]].say)}` : '<span class="bcr-gap" aria-hidden="true"></span>'}</span></li>`).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.bcr-frame'); if (!b) return;
      const i = +b.dataset.f, at = seq.indexOf(i);
      mk = [];
      if (at !== -1) {
        seq.splice(at, 1);
        note(seq.length ? 'Kamu membuang gambar itu daripada cerita. Gambar yang lain beralih ke atas.' : 'Kamu membuang gambar itu. Cerita kamu kosong sekarang.', 'You took that picture out of the story.');
      } else {
        seq.push(i);
        const k = seq.length - 1;
        if (seq.length === n) note(`Gambar ${k + 1}: ${lineOf(k)} Baca cerita kamu dari awal.`, 'Your story is whole. Read it from the start.');
        else note(`Gambar ${k + 1}: ${lineOf(k)}`, `That is picture ${k + 1} of your story.`);
      }
      S.sfx('tap'); paint(); ctx.changed();
      if (seq.length === n && S.pref('readAloud', false)) S.speak(story());
    });
    note(...TAP); paint();
    return {
      speak: () => `Gambar: ${shown.map((i) => frames[i].alt.replace(/^Gambar \d+\. /, '')).join(' ')}`,
      ready: () => !marked || seq.length === n,
      check() {
        if (!marked) return { ok: true };
        mk = seq.map((i, k) => (i === k ? 'right' : 'wrong'));
        paint();
        if (mk.every((m) => m === 'right')) { note('Cerita kamu mengikut urutan. Baca cerita itu dengan kuat.', 'Your story is in order. Read it out loud.'); return { ok: true }; }
        note('Gambar yang bertanda perlu dilihat semula.', 'The pictures marked need another look.');
        if (cfg.wrong && cfg.wrong[seq[0]] && seq[0] !== 0) return { ok: false, msg: cfg.wrong[seq[0]] };
        return { ok: false, msg: seq[0] !== 0
          ? g('Apakah yang berlaku pada mulanya? Cari gambar yang menunjukkan permulaan cerita.', 'What happens at the start? Find the picture that shows the beginning.')
          : g('Permulaan cerita kamu betul. Apakah yang berlaku seterusnya?', 'The start of your story is right. What happens next?') };
      },
      retry() {
        const keep = mk.findIndex((m) => m === 'wrong');
        if (keep !== -1) seq.splice(keep);
        mk = []; paint(); note(...TAP);
      },
      reveal() {
        seq.length = 0; frames.forEach((_, i) => seq.push(i));
        mk = seq.map(() => 'right'); paint();
        note('Inilah urutan cerita. Baca cerita itu dengan kuat.', 'Here is the story in order. Read it out loud.');
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- pictures used below ---------- */
  const TAMAN = pic('bcr-taman');
  const PANTAI = pic('bcr-pantai');
  const MALAM = pic('bcr-malam');
  const DAPUR = pic('bcr-dapur');
  const MENANG = pic('bcr-menang');
  const AISKRIM = pic('bcr-aiskrim');
  const LIPAS = pic('bcr-lipas');
  const HADIAH = pic('bcr-hadiah');
  const LISAN = pic('bcr-lisan');
  /* Rings for bcr-cari, in the scene's units (340 by 172). */
  const SPOT = {
    nightWin: { x: 72, y: 50, r: 30, ms: 'bulan di luar tingkap', en: 'the moon outside the window' },
    nightLamp: { x: 160, y: 106, r: 24, ms: 'lampu yang menyala', en: 'the lamp that is on' },
    nightBook: { x: 230, y: 110, r: 23, ms: 'buku Kakak', en: 'Kakak’s book' },
    winFace: { x: 236, y: 86, r: 23, ms: 'mukanya', en: 'her face' },
    winHand: { x: 283, y: 76, r: 23, ms: 'tangannya yang diangkat', en: 'her arms up in the air' },
    winLegs: { x: 236, y: 148, r: 23, ms: 'kakinya', en: 'her legs' },
    winSun: { x: 40, y: 32, r: 24, ms: 'matahari', en: 'the sun' },
    iceFace: { x: 104, y: 88, r: 23, ms: 'mukanya', en: 'his face' },
    iceCone: { x: 148, y: 106, r: 23, ms: 'kon yang kosong', en: 'the empty cone' },
    iceDrop: { x: 186, y: 148, r: 23, ms: 'aiskrim di atas tanah', en: 'the ice cream on the ground' },
    iceCart: { x: 270, y: 124, r: 26, ms: 'kereta aiskrim', en: 'the ice cream cart' },
    iceSun: { x: 40, y: 30, r: 24, ms: 'matahari', en: 'the sun' },
    parkSun: { x: 314, y: 150, r: 24, ms: 'matahari yang rendah', en: 'the low sun' },
    parkCat: { x: 64, y: 148, r: 23, ms: 'kucing', en: 'the cat' },
    parkBall: { x: 146, y: 150, r: 23, ms: 'bola', en: 'the ball' },
    parkPaper: { x: 205, y: 112, r: 24, ms: 'surat khabar', en: 'the newspaper' },
    beachSea: { x: 210, y: 84, r: 24, ms: 'laut', en: 'the sea' },
    beachCastle: { x: 128, y: 142, r: 24, ms: 'istana pasir', en: 'the sandcastle' },
    beachSun: { x: 46, y: 56, r: 24, ms: 'matahari', en: 'the sun' },
    beachBirds: { x: 166, y: 24, r: 23, ms: 'burung', en: 'the birds' },
    partyBalloon: { x: 46, y: 30, r: 26, ms: 'belon', en: 'the balloons' },
    partyCake: { x: 248, y: 102, r: 26, ms: 'kek dengan lilin', en: 'the cake with candles' },
    partyGift: { x: 104, y: 132, r: 24, ms: 'hadiah', en: 'the present' },
    partyTable: { x: 190, y: 144, r: 23, ms: 'meja', en: 'the table' },
    roachBug: { x: 208, y: 152, r: 24, ms: 'lipas', en: 'the cockroach' },
    roachFace: { x: 110, y: 88, r: 24, ms: 'muka Siti', en: 'Siti’s face' },
    roachWin: { x: 56, y: 52, r: 26, ms: 'tingkap', en: 'the window' },
    roachDoor: { x: 289, y: 96, r: 26, ms: 'pintu', en: 'the door' },
  };
  const spot = (k, more) => Object.assign({}, SPOT[k], more || {});
  const yes = (k) => spot(k, { ok: true });

  const BEST = g('Jawapan manakah yang paling baik?', 'Which answer is best?');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const RIGHT = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const FITS = g('Ayat manakah yang sesuai dengan gambar?', 'Which sentence fits the picture?');
  const MALAYONLY = g('Ayat manakah yang menggunakan bahasa Melayu sahaja?', 'Which sentence uses only Malay?');
  const ENDMSG = g('Bagaimanakah ayat ini berakhir? Lihat hujung ayat kamu.', 'How does this sentence end? Look at the very end.');

  window.Studio.topic({
    id: 'b-cerita', subject: 'malay', title: 'Bercerita tentang gambar',
    unit: 'Lisan',
    blurb: g('Bercerita tentang gambar dengan ayat yang lengkap: siapa, buat apa, di mana dan bila. Sebut perasaan seseorang dan sebabnya, dan bercerita mengikut urutan.',
      'Talk about a picture in whole sentences: who, doing what, where and when. Say how someone feels and why, and tell a story in order.'),
    badge: { name: 'Pandai bercerita', glyph: 'say' },
    lessons: [
      {
        id: 'siapa', title: 'Jawab dengan ayat', mins: 5,
        goal: g('Jawab soalan tentang gambar dengan ayat yang lengkap: siapa, dan sedang buat apa.', 'Answer a question about a picture in a whole sentence: who, and what they are doing.'),
        screens: [
          { type: 'choice', fig: TAMAN, text: g('Dalam ujian lisan, cikgu bertanya, “Apakah yang kamu nampak dalam gambar ini?”', 'In the oral test, the teacher asks, “What can you see in this picture?”'),
            ask: BEST,
            options: ['Seorang budak lelaki sedang bermain bola.', 'Budak lelaki, budak perempuan, bola dan pokok.', 'Seorang budak lelaki sedang membaca buku.'], answer: 0,
            wrong: { 1: g('Kamu menyebut benda dalam gambar satu demi satu. Apakah yang mereka sedang buat?', 'You named things in the picture one by one. What are they doing?'),
              2: g('Lihat budak lelaki itu sekali lagi. Adakah dia memegang buku?', 'Look at the boy again. Is he holding a book?') },
            hint: g('Cari jawapan yang memberitahu siapa, dan apa yang dia sedang buat.', 'Find the answer that tells who, and what he is doing.'),
            why: g('“Seorang budak lelaki sedang bermain bola.” Ayat ini memberitahu siapa dan buat apa.', 'This sentence tells who, and what he is doing.') },
          { type: 'say', title: 'Ayat yang lengkap', fig: parts([['Siapa?', 'Seorang budak lelaki', true], ['Buat apa?', 'sedang bermain bola.']]),
            text: g(`Cikgu mahu mendengar ${term('ayat yang lengkap')}, bukan satu perkataan. Sebut siapa dan buat apa. Untuk perkara yang berlaku dalam gambar, gunakan sedang.`,
              'The teacher wants to hear a whole sentence, not one word. Say who and what they do. For what is happening in the picture, use sedang.') },
          { type: 'widget', fig: TAMAN, ask: g('Lihat budak yang memegang tali. Bina ayat tentang dia.', 'Look at the child holding the rope. Build a sentence about her.'),
            widget: { type: 'bcr-bina', rows: [
              { q: ['Siapa?', 'Who?'], opts: ['Seorang budak perempuan', 'Seorang budak lelaki', 'Seorang lelaki'], answer: 0 },
              { q: ['Buat apa?', 'Doing what?'], opts: ['sedang bermain lompat tali', 'sedang bermain bola', 'sedang membaca surat khabar'], answer: 0 }],
            wrong: {
              'Seorang budak lelaki': g('Budak lelaki itu sedang menendang bola. Siapakah yang memegang tali?', 'The boy is kicking the ball. Who is holding the rope?'),
              'Seorang lelaki': g('Lelaki itu duduk di atas bangku. Siapakah yang memegang tali?', 'The man is sitting on the bench. Who is holding the rope?'),
              'sedang bermain bola': g('Budak lelaki yang bermain bola. Apakah yang budak dengan tali itu buat?', 'The boy is the one playing football. What is the child with the rope doing?'),
              'sedang membaca surat khabar': g('Lelaki di atas bangku yang membaca. Apakah yang budak dengan tali itu buat?', 'The man on the bench is the one reading. What is the child with the rope doing?') } },
            hint: g('Tanya diri kamu: siapa? Kemudian, buat apa?', 'Ask yourself: who? Then, doing what?'),
            why: g('“Seorang budak perempuan sedang bermain lompat tali.” Siapa? Seorang budak perempuan. Buat apa? Sedang bermain lompat tali.', 'Who? A girl. Doing what? Skipping with a rope.') },
          { type: 'choice', fig: TAMAN, text: g('Cikgu bertanya, “Apakah yang lelaki itu sedang buat?” Amin menjawab, “Surat khabar.”', 'The teacher asks, “What is the man doing?” Amin answers, “A newspaper.”'),
            ask: g('Amin boleh menjawab dengan lebih baik. Jawapan manakah yang paling baik?', 'Amin can answer better. Which answer is best?'),
            options: ['Lelaki itu sedang membaca surat khabar.', 'Lelaki itu, bangku dan surat khabar.', 'Sedang membaca surat khabar di taman.'], answer: 0,
            wrong: { 1: g('Jawapan ini menyebut siapa dan dua benda. Apakah yang lelaki itu buat dengan surat khabar itu?', 'This tells who and two things. What is the man doing with the newspaper?'),
              2: g('Jawapan ini memberitahu buat apa. Tetapi siapakah yang membaca?', 'This tells what is being done. But who is reading?') },
            hint: g('Jawapan yang baik ada siapa dan buat apa.', 'A good answer has who and doing what.'),
            why: g('“Lelaki itu sedang membaca surat khabar.” Jawapan ini ialah ayat yang lengkap.', 'This answer is a whole sentence.') },
          { type: 'fill', fig: TAMAN, text: g('Budak lelaki itu menendang bola sekarang.', 'The boy is kicking the ball now.'), ask: FILL,
            template: 'Seorang budak lelaki {0} menendang bola.', bank: ['sedang', 'akan', 'sudah'], answers: ['sedang'],
            wrong: { akan: g('Akan untuk perkara yang belum berlaku. Bilakah budak itu menendang bola?', 'Akan is for something that has not happened yet. When is the boy kicking the ball?'),
              sudah: g('Sudah untuk perkara yang telah berlaku. Bilakah budak itu menendang bola?', 'Sudah is for something that has already happened. When is the boy kicking the ball?') },
            hint: g('Kamu sudah belajar akan, sedang dan sudah dalam Kata kerja. Perkara ini berlaku sekarang.', 'You met akan, sedang and sudah in Kata kerja. This is happening now.'),
            why: g('Sedang untuk perkara yang berlaku sekarang. Gambar menunjukkan perkara yang berlaku sekarang.', 'Sedang is for what is happening now. A picture shows what is happening now.') },
          { type: 'sort', ask: g('Adakah ini ayat yang lengkap?', 'Is this a whole sentence?'), bins: ['Ya', 'Tidak'],
            items: [['Seekor kucing sedang tidur.', 0], ['Kucing.', 1], ['Emak sedang memasak.', 0], ['Sedang berlari.', 1], ['Bola, pokok dan bangku.', 1], ['Dua orang budak sedang berlari.', 0]],
            hint: g('Tanya diri kamu: adakah ayat itu memberitahu siapa dan buat apa?', 'Ask yourself: does it tell who and doing what?'),
            why: g('Ayat yang lengkap memberitahu siapa dan buat apa. Satu perkataan, atau senarai benda, belum lengkap.', 'A whole sentence tells who and doing what. One word, or a list of things, is not whole yet.') },
          { type: 'widget', fig: TAMAN, ask: g('Lihat kucing di bawah pokok. Bina ayat tentang kucing itu.', 'Look at the cat under the tree. Build a sentence about it.'),
            widget: { type: 'build', words: ['Seekor', 'kucing', 'sedang', 'tidur', '.'], extra: ['cat'],
              hint: g('Mulakan dengan siapa. Gunakan perkataan Melayu sahaja.', 'Start with who. Use only Malay words.'),
              wrong: { cat: g('Cat ialah perkataan bahasa Inggeris. Dalam ujian lisan, kita bercakap dalam bahasa Melayu sahaja.', 'Cat is an English word. In the oral test, we speak only Malay.') } },
            why: g('“Seekor kucing sedang tidur.” Semua perkataan dalam ayat ini ialah perkataan Melayu.', 'Every word in this sentence is a Malay word.') },
          { type: 'choice', fig: PANTAI, text: g('Gambar baru. Cikgu bertanya, “Apakah yang dua orang budak itu sedang buat?”', 'A new picture. The teacher asks, “What are the two children doing?”'),
            ask: BEST,
            options: ['Dua orang budak sedang membina istana pasir.', 'Dua orang budak, sebuah istana pasir dan laut.', 'Dua orang budak sedang berenang di laut.'], answer: 0,
            wrong: { 1: g('Kamu menyebut benda dalam gambar. Apakah yang dua orang budak itu sedang buat?', 'You named things in the picture. What are the two children doing?'),
              2: g('Lihat dua orang budak itu. Adakah mereka di dalam air?', 'Look at the two children. Are they in the water?') },
            hint: g('Lihat dua orang budak itu. Apakah yang mereka buat dengan pasir?', 'Look at the two children. What are they doing with the sand?'),
            why: g('“Dua orang budak sedang membina istana pasir.” Siapa? Dua orang budak. Buat apa? Sedang membina istana pasir.', 'Who? Two children. Doing what? Building a sandcastle.') },
          { type: 'write', fig: PANTAI, starter: 'Lelaki itu',
            ask: g('Lihat lelaki di dalam laut. Apakah yang dia sedang buat? Lengkapkan ayat.', 'Look at the man in the sea. What is he doing? Finish the sentence.'),
            need: ['sedang'], needMsg: g('Perkara ini berlaku sekarang. Gunakan sedang dalam ayat kamu.', 'This is happening now. Use sedang in your sentence.'),
            min: 2, short: g('Sebut apa yang lelaki itu sedang buat.', 'Say what the man is doing.'), endMsg: ENDMSG,
            example: 'Lelaki itu sedang berenang di laut.',
            hint: g('Lihat lelaki itu. Di manakah dia? Apakah yang dia buat dengan tangannya?', 'Look at the man. Where is he? What is he doing with his arm?'),
            why: g('Ayat kamu memberitahu siapa dan buat apa. Sedang menunjukkan perkara itu berlaku sekarang.', 'Your sentence tells who and doing what. Sedang shows it is happening now.') },
        ],
        takeaways: [
          g('Jawab dengan ayat yang lengkap, bukan satu perkataan.', 'Answer in a whole sentence, not one word.'),
          g('Sebut siapa dan buat apa: Seorang budak lelaki sedang bermain bola.', 'Say who and what they are doing.'),
          g('Gunakan sedang untuk perkara yang berlaku dalam gambar.', 'Use sedang for what is happening in the picture.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita menjawab soalan tentang gambar?', 'In your own words: how do we answer a question about a picture?'),
          ref: g('Kita menjawab dengan ayat yang lengkap. Kita menyebut siapa dan buat apa, dengan sedang. Contohnya, seorang budak lelaki sedang bermain bola.', 'We answer in a whole sentence. We say who and what they are doing, with sedang.') },
      },
      {
        id: 'manabila', title: 'Tempat dan waktu', mins: 5,
        goal: g('Tambah di mana dan bila pada ayat kamu. Cari petunjuk dalam gambar.', 'Add where and when to your sentence. Find the clues in the picture.'),
        screens: [
          { type: 'choice', fig: MALAM, text: g('Cikgu bertanya, “Apakah yang Kakak sedang buat?”', 'The teacher asks, “What is Kakak doing?”'), ask: FITS,
            options: ['Kakak sedang membaca buku di bilik pada waktu malam.', 'Kakak sedang membaca buku di bilik pada waktu pagi.', 'Kakak sedang membaca buku di dapur pada waktu malam.'], answer: 0,
            wrong: { 1: g('Lihat tingkap. Apakah yang ada di langit?', 'Look at the window. What is in the sky?'),
              2: g('Lihat bilik itu. Adakah ada dapur dalam gambar?', 'Look at the room. Is there a kitchen in the picture?') },
            hint: g('Lihat tempat Kakak duduk. Kemudian lihat langit di luar tingkap.', 'Look at where Kakak is sitting. Then look at the sky outside the window.'),
            why: g('Kakak duduk di atas katil, di bilik. Ada bulan di luar tingkap, jadi ini waktu malam.', 'Kakak sits on a bed, in a bedroom. There is a moon outside, so it is night.') },
          { type: 'say', title: 'Di mana dan bila', fig: parts([['Siapa?', 'Kakak'], ['Buat apa?', 'sedang membaca buku'], ['Di mana?', 'di bilik', true], ['Bila?', 'pada waktu malam.', true]]),
            text: g(`Tambah di mana dan bila supaya ayat kamu lebih panjang. Di untuk tempat. Pada untuk waktu. Gambar memberi ${term('petunjuk')}.`,
              'Add where and when to make your sentence longer. Di is for a place. Pada is for a time. The picture gives clues.') },
          { type: 'widget', ask: g('Bagaimanakah kamu tahu ini waktu malam? Tekan dua petunjuk.', 'How do you know it is night? Tap two clues.'),
            widget: { type: 'bcr-cari', scene: 'bcr-malam', spots: [yes('nightWin'), yes('nightLamp'),
              spot('nightBook', { no: g('Buku tidak memberitahu waktu. Kita membaca buku pada waktu pagi juga.', 'A book does not tell the time. We read books in the morning too.') })] },
            hint: g('Cari benda yang memberitahu waktu.', 'Find the things that tell the time.'),
            why: g('Ada bulan dan bintang di luar tingkap, dan lampu menyala. Ini waktu malam.', 'There are a moon and stars outside, and the lamp is on. It is night.') },
          { type: 'widget', fig: TAMAN, text: g('Matahari sudah rendah, tetapi langit masih terang.', 'The sun is low, but the sky is still light.'),
            ask: g('Tambah di mana dan bila pada ayat ini.', 'Add where and when to this sentence.'),
            widget: { type: 'bcr-bina', start: 'Seorang budak lelaki sedang bermain bola', rows: [
              { q: ['Di mana?', 'Where?'], opts: ['di taman', 'pada taman', 'di pantai'], answer: 0 },
              { q: ['Bila?', 'When?'], opts: ['pada waktu petang', 'di waktu petang', 'pada waktu malam'], answer: 0 }],
            wrong: {
              'pada taman': g('Taman ialah tempat. Perkataan apakah yang kita gunakan sebelum tempat?', 'A park is a place. Which word do we use before a place?'),
              'di pantai': g('Lihat gambar. Adakah ada laut dan pasir?', 'Look at the picture. Is there any sea or sand?'),
              'di waktu petang': g('Waktu petang bukan tempat. Perkataan apakah yang kita gunakan sebelum waktu?', 'The afternoon is not a place. Which word do we use before a time?'),
              'pada waktu malam': g('Lihat langit. Adakah ada bulan dan bintang?', 'Look at the sky. Are there a moon and stars?') } },
            hint: g('Dalam Kata sendi nama, kamu sudah belajar di. Dalam Hari, bulan dan waktu, kamu sudah belajar pada.', 'You met di in Kata sendi nama, and pada in Hari, bulan dan waktu.'),
            why: g('“Seorang budak lelaki sedang bermain bola di taman pada waktu petang.” Di untuk tempat. Pada untuk waktu.', 'Di for a place, pada for a time.') },
          { type: 'choice', fig: DAPUR, text: g('Cikgu bertanya, “Bilakah ini? Bagaimanakah kamu tahu?”', 'The teacher asks, “When is this? How do you know?”'), ask: BEST,
            options: ['Ini waktu pagi. Matahari baru terbit di luar.', 'Ini waktu malam. Ada bulan di luar tingkap.', 'Ini waktu pagi. Ada sebuah meja di dapur.'], answer: 0,
            wrong: { 1: g('Lihat tingkap. Adakah bulan di luar?', 'Look at the window. Is the moon outside?'),
              2: g('Waktunya betul. Tetapi meja tidak memberitahu waktu. Cari petunjuk yang lain.', 'The time is right. But a table does not tell the time. Find another clue.') },
            hint: g('Lihat langit di luar tingkap.', 'Look at the sky outside the window.'),
            why: g('Matahari baru terbit, jadi ini waktu pagi. Petunjuk itu ada di luar tingkap.', 'The sun is just rising, so it is morning. The clue is outside the window.') },
          { type: 'fill', fig: DAPUR, ask: g('Di manakah Emak memasak? Bilakah? Isi tempat kosong.', 'Where is Mum cooking? When? Fill in the gaps.'),
            template: 'Emak sedang memasak {0} {1}.', bank: ['di dapur', 'pada waktu pagi', 'di waktu pagi', 'di bilik tidur'], answers: ['di dapur', 'pada waktu pagi'], unordered: true,
            wrong: { 'di waktu pagi': g('Waktu pagi bukan tempat. Perkataan apakah yang kita gunakan sebelum waktu?', 'The morning is not a place. Which word do we use before a time?'),
              'di bilik tidur': g('Lihat gambar. Adakah ada katil di situ?', 'Look at the picture. Is there a bed there?') },
            hint: g('Satu tempat kosong untuk tempat. Satu lagi untuk waktu.', 'One gap is for the place. The other is for the time.'),
            why: g('“Emak sedang memasak di dapur pada waktu pagi.” Di untuk tempat. Pada untuk waktu.', 'Di for a place, pada for a time.') },
          { type: 'choice', text: g('Ayat ini memberitahu tempat dan waktu.', 'This sentence tells the place and the time.'), ask: RIGHT,
            options: ['Ali bermain bola di taman pada waktu petang.', 'Ali bermain bola pada taman di waktu petang.', 'Ali bermain bola di taman di waktu petang.'], answer: 0,
            wrong: { 1: g('Di dan pada sudah bertukar tempat. Yang manakah untuk tempat?', 'Di and pada have swapped. Which one is for a place?'),
              2: g('Bahagian taman betul. Lihat perkataan sebelum waktu petang.', 'The park part is right. Look at the word before waktu petang.') },
            hint: g('Lihat perkataan sebelum taman, dan sebelum waktu petang.', 'Look at the word before taman, and before waktu petang.'),
            why: g('Di taman, kerana taman ialah tempat. Pada waktu petang, kerana petang ialah waktu.', 'Di taman, because a park is a place. Pada waktu petang, because afternoon is a time.') },
          { type: 'choice', fig: PANTAI, text: g('Gambar baru. Matahari baru terbit dari laut.', 'A new picture. The sun is just rising from the sea.'), ask: FITS,
            options: ['Mereka sedang membina istana pasir di pantai pada waktu pagi.', 'Mereka sedang membina istana pasir di pantai pada waktu malam.', 'Mereka sedang membina istana pasir di taman pada waktu pagi.'], answer: 0,
            wrong: { 1: g('Matahari baru terbit. Adakah ini waktu malam?', 'The sun is just rising. Is it night?'),
              2: g('Lihat pasir dan laut. Adakah mereka di taman?', 'Look at the sand and the sea. Are they in a park?') },
            hint: g('Lihat tempat itu. Kemudian lihat matahari.', 'Look at the place. Then look at the sun.'),
            why: g('“Mereka sedang membina istana pasir di pantai pada waktu pagi.” Ada pasir dan laut, dan matahari baru terbit.', 'There is sand and sea, and the sun is just rising.') },
          { type: 'write', fig: TAMAN, starter: 'Lelaki itu sedang membaca surat khabar',
            ask: g('Di manakah lelaki itu? Bilakah? Lengkapkan ayat.', 'Where is the man? When? Finish the sentence.'),
            need: ['di', 'pada'], needMsg: g('Tambah di mana dan bila. Gunakan di dan pada.', 'Add where and when. Use di and pada.'),
            min: 4, short: g('Tambah di mana dan bila.', 'Add where and when.'), endMsg: ENDMSG,
            example: 'Lelaki itu sedang membaca surat khabar di taman pada waktu petang.',
            hint: g('Lihat tempat itu. Kemudian lihat matahari yang rendah.', 'Look at the place. Then look at the low sun.'),
            why: g('Ayat kamu memberitahu di mana dan bila. Di untuk tempat, dan pada untuk waktu.', 'Your sentence tells where and when. Di for a place, pada for a time.') },
        ],
        takeaways: [
          g('Tambah di mana dan bila supaya ayat kamu lebih panjang.', 'Add where and when to make your sentence longer.'),
          g('Di untuk tempat: di taman. Pada untuk waktu: pada waktu petang.', 'Di for a place, pada for a time.'),
          g('Cari petunjuk waktu dalam gambar: matahari, bulan atau lampu.', 'Look for clues to the time in the picture: the sun, the moon or a lamp.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu tahu bila sesuatu berlaku dalam gambar?', 'In your own words: how do you know when something happens in a picture?'),
          ref: g('Saya melihat petunjuk dalam gambar. Bulan dan bintang bermaksud waktu malam. Matahari yang baru terbit bermaksud waktu pagi.', 'I look for clues in the picture. A moon and stars mean night. A rising sun means morning.') },
      },
      {
        id: 'perasaan', title: 'Perasaan dan sebab', mins: 5,
        goal: g('Sebut perasaan seseorang dalam gambar, dan berikan sebabnya dengan kerana.', 'Say how someone in a picture feels, and give the reason with kerana.'),
        screens: [
          { type: 'choice', fig: MENANG, text: g('Lihat budak perempuan yang melepasi pita.', 'Look at the girl going through the tape.'),
            ask: g('Bagaimanakah perasaan budak perempuan itu?', 'How does the girl feel?'),
            options: ['gembira', 'sedih', 'takut'], answer: 0, cols: true,
            wrong: { 1: g('Lihat mulutnya. Adakah dia menangis?', 'Look at her mouth. Is she crying?'),
              2: g('Lihat tangannya. Adakah dia lari daripada sesuatu?', 'Look at her arms. Is she running away from something?') },
            hint: g('Lihat muka dan tangannya.', 'Look at her face and her arms.'),
            why: g('Dia gembira. Dia tersenyum dan mengangkat tangannya.', 'She is happy. She is smiling, with her arms up.') },
          { type: 'widget', ask: g('Bagaimanakah kamu tahu dia gembira? Tekan dua petunjuk.', 'How do you know she is happy? Tap two clues.'),
            widget: { type: 'bcr-cari', scene: 'bcr-menang', spots: [yes('winFace'), yes('winHand'),
              spot('winLegs', { no: g('Kakinya menunjukkan dia berlari. Adakah kakinya menunjukkan perasaan?', 'Her legs show she is running. Do they show a feeling?') }),
              spot('winSun', { no: g('Matahari tidak menunjukkan perasaan. Lihat budak perempuan itu.', 'The sun does not show a feeling. Look at the girl.') })] },
            hint: g('Lihat muka dan badan budak perempuan itu.', 'Look at the girl’s face and body.'),
            why: g('Mukanya tersenyum dan tangannya diangkat. Muka dan badan memberi petunjuk tentang perasaan.', 'She is smiling and her arms are up. The face and body give clues to a feeling.') },
          { type: 'say', title: 'Perasaan dan sebab', fig: line(`Saya rasa dia gembira ${hl('kerana')} dia menang.`),
            text: g(`Sebut ${term('perasaan')} seseorang, kemudian ${term('sebab')}nya. Sebabnya datang selepas kerana. Kamu sudah belajar kerana dalam Kata hubung.`,
              'Say how someone feels, then the reason. The reason comes after kerana. You met kerana in Kata hubung.') },
          { type: 'choice', fig: MENANG, text: g('Saya rasa dia gembira kerana …', 'I think she is happy because …'),
            ask: g('Pilih sebab yang sesuai dengan gambar.', 'Choose the reason that fits the picture.'),
            options: ['dia menang lumba lari.', 'dia kalah lumba lari.', 'dia sedang berlari.'], answer: 0,
            wrong: { 1: g('Lihat siapa yang sampai dahulu. Adakah dia kalah?', 'Look at who gets there first. Did she lose?'),
              2: g('Ini memberitahu apa yang dia buat. Mengapakah dia gembira?', 'This tells what she is doing. Why is she happy?') },
            hint: g('Lihat pita, dan budak lelaki di belakangnya.', 'Look at the tape, and the boy behind her.'),
            why: g('“Saya rasa dia gembira kerana dia menang lumba lari.” Dia sampai di garisan penamat dahulu.', 'She reached the finish line first.') },
          { type: 'choice', fig: AISKRIM, text: g('Cikgu bertanya, “Bagaimanakah perasaan budak itu? Mengapa?”', 'The teacher asks, “How does the boy feel? Why?”'), ask: BEST,
            options: ['Budak itu sedih kerana aiskrimnya jatuh.', 'Budak itu gembira kerana dia ada aiskrim.', 'Budak itu sedih dan dia memegang kon.'], answer: 0,
            wrong: { 1: g('Lihat mukanya. Adakah dia tersenyum?', 'Look at his face. Is he smiling?'),
              2: g('Perasaannya betul. Tetapi kamu tidak menyebut sebabnya. Mengapakah dia sedih?', 'The feeling is right. But there is no reason. Why is he sad?') },
            hint: g('Sebut perasaannya, kemudian sebabnya.', 'Say the feeling, then the reason.'),
            why: g('“Budak itu sedih kerana aiskrimnya jatuh.” Jawapan ini ada perasaan dan sebabnya.', 'This answer has the feeling and the reason.') },
          { type: 'widget', ask: g('Mengapakah budak itu sedih? Tekan dua petunjuk yang menunjukkan sebabnya.', 'Why is the boy sad? Tap two clues that show the reason.'),
            widget: { type: 'bcr-cari', scene: 'bcr-aiskrim', spots: [
              spot('iceFace', { no: g('Mukanya menunjukkan bahawa dia sedih. Kita mencari sebabnya.', 'His face shows that he is sad. We are looking for the reason.') }),
              yes('iceCone'), yes('iceDrop'),
              spot('iceCart', { no: g('Kereta aiskrim itu ada di belakang. Adakah kereta itu membuat dia sedih?', 'The cart is behind him. Does it make him sad?') }),
              spot('iceSun', { no: g('Matahari tidak membuat dia sedih. Apakah yang berlaku pada aiskrimnya?', 'The sun does not make him sad. What happened to his ice cream?') })] },
            hint: g('Apakah yang berlaku pada aiskrimnya?', 'What happened to his ice cream?'),
            why: g('Aiskrimnya jatuh ke tanah, dan kon di tangannya kosong. Itulah sebab dia sedih.', 'His ice cream fell on the ground, and the cone in his hand is empty. That is why he is sad.') },
          { type: 'order', ask: g('Susun bahagian ayat ini. Perasaan dahulu, kemudian sebabnya.', 'Put the parts of this sentence in order. The feeling first, then the reason.'),
            items: ['Saya rasa', 'budak itu sedih', 'kerana', 'aiskrimnya jatuh.'],
            hint: g('Mulakan dengan Saya rasa.', 'Start with Saya rasa.'),
            why: g('“Saya rasa budak itu sedih kerana aiskrimnya jatuh.” Sebabnya datang selepas kerana.', 'The reason comes after kerana.') },
          { type: 'choice', fig: LIPAS, text: g('Gambar baru. Cikgu bertanya, “Bagaimanakah perasaan Siti? Mengapa?”', 'A new picture. The teacher asks, “How does Siti feel? Why?”'), ask: BEST,
            options: ['Siti takut kerana ada lipas di lantai.', 'Siti gembira kerana ada lipas di lantai.', 'Siti takut kerana dia berada di rumah.'], answer: 0,
            wrong: { 1: g('Lihat muka dan tangan Siti. Adakah dia gembira?', 'Look at Siti’s face and hands. Is she happy?'),
              2: g('Perasaannya betul. Tetapi adakah rumah membuat Siti takut? Cari sebab dalam gambar.', 'The feeling is right. But does being at home make Siti scared? Find the reason in the picture.') },
            hint: g('Lihat muka Siti. Kemudian lihat lantai.', 'Look at Siti’s face. Then look at the floor.'),
            why: g('“Siti takut kerana ada lipas di lantai.” Matanya terbuka luas, dan ada lipas di dekatnya.', 'Her eyes are wide open, and there is a cockroach near her.') },
          { type: 'write', fig: HADIAH, starter: 'Saya rasa budak itu',
            ask: g('Bagaimanakah perasaan budak itu? Mengapa? Lengkapkan ayat.', 'How does the boy feel? Why? Finish the sentence.'),
            need: ['kerana'], needMsg: g('Sebut perasaannya, kemudian sebabnya dengan kerana.', 'Say the feeling, then the reason with kerana.'),
            min: 4, short: g('Sebut perasaannya dan sebabnya.', 'Say the feeling and the reason.'), endMsg: ENDMSG,
            example: 'Saya rasa budak itu terkejut kerana dia mendapat hadiah.',
            hint: g('Lihat mata dan mulutnya. Apakah yang dia pegang?', 'Look at his eyes and mouth. What is he holding?'),
            why: g('Ayat kamu ada perasaan dan sebabnya. Sebabnya datang selepas kerana.', 'Your sentence has the feeling and the reason. The reason comes after kerana.') },
        ],
        takeaways: [
          g('Muka dan badan memberi petunjuk tentang perasaan.', 'The face and body give clues to a feeling.'),
          g('Sebut perasaan, kemudian sebabnya: Dia sedih kerana aiskrimnya jatuh.', 'Say the feeling, then the reason.'),
          g('Sebabnya datang selepas kerana.', 'The reason comes after kerana.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita bercakap tentang perasaan seseorang dalam gambar?', 'In your own words: how do we talk about how someone in a picture feels?'),
          ref: g('Kita melihat muka dan badannya. Kita menyebut perasaannya, kemudian sebabnya dengan kerana. Contohnya, saya rasa dia gembira kerana dia menang.', 'We look at the face and body. We say the feeling, then the reason with kerana.') },
      },
      {
        id: 'bercerita', title: 'Bercerita', mins: 5, storyTitle: 'Cerita kamu',
        goal: g('Ceritakan tiga gambar mengikut urutan dengan pada mulanya, kemudian dan akhirnya.', 'Tell the story of three pictures in order with pada mulanya, kemudian and akhirnya.'),
        screens: [
          { type: 'widget', ask: g('Tiga gambar ini ialah satu cerita. Susun gambar mengikut urutan cerita.', 'These three pictures are one story. Put them in the order of the story.'),
            widget: { type: 'bcr-siri', frames: HUJAN,
              wrong: { 1: g('Dalam gambar ini, hujan berhenti. Apakah yang berlaku sebelum hujan berhenti?', 'In this picture the rain stops. What happens before the rain stops?'),
                2: g('Ali bermain di taman pada akhir cerita. Apakah yang berlaku sebelum itu?', 'Ali plays in the park at the end of the story. What happens before that?') } },
            hint: g('Apakah yang berlaku dahulu?', 'What happens first?'),
            why: g('Pada mulanya, hari hujan. Kemudian, hujan berhenti. Akhirnya, Ali bermain bola di taman.', 'First it rains. Then the rain stops. In the end, Ali plays football in the park.') },
          { type: 'say', title: 'Urutan cerita', fig: steps([['Pada mulanya', 'hari hujan.'], ['Kemudian', 'hujan berhenti.'], ['Akhirnya', 'Ali bermain bola di taman.']]),
            text: g(`Cerita ada ${term('urutan')}. Mulakan dengan pada mulanya. Kemudian sebut apa yang berlaku seterusnya. Tamatkan dengan akhirnya.`,
              'A story has an order. Start with pada mulanya. Then say what happens next. Finish with akhirnya.') },
          { type: 'fill', fig: strip(KUCING), ask: g('Isi tempat kosong dengan kata yang menunjukkan urutan.', 'Fill the gaps with the words that show the order.'),
            template: '{0}, seekor kucing duduk di depan pintu. {1}, Siti memberi susu kepada kucing itu. {2}, kucing itu tidur.',
            bank: ['Pada mulanya', 'Kemudian', 'Akhirnya'], answers: ['Pada mulanya', 'Kemudian', 'Akhirnya'],
            hint: g('Lihat nombor setiap gambar. Apakah yang berlaku dahulu?', 'Look at the number on each picture. What happens first?'),
            why: g('Pada mulanya untuk gambar pertama. Kemudian untuk gambar seterusnya. Akhirnya untuk gambar terakhir.', 'Pada mulanya for the first picture, kemudian for the next, akhirnya for the last.') },
          { type: 'choice', fig: strip(KUCING), text: g('Cerita yang baik berakhir dengan perasaan dan sebabnya.', 'A good story ends with a feeling and its reason.'),
            ask: g('Ayat manakah yang paling baik untuk menamatkan cerita ini?', 'Which sentence is best to end this story?'),
            options: ['Siti gembira kerana dia menolong kucing itu.', 'Siti gembira dan kucing itu sedang tidur.', 'Siti sedih kerana kucing itu sudah kenyang.'], answer: 0,
            wrong: { 1: g('Perasaannya ada, tetapi sebabnya tiada. Mengapakah Siti gembira?', 'The feeling is there, but not the reason. Why is Siti happy?'),
              2: g('Lihat muka Siti dalam gambar 3. Adakah dia sedih?', 'Look at Siti’s face in picture 3. Is she sad?') },
            hint: g('Cari ayat yang ada perasaan dan sebab yang sesuai dengan gambar.', 'Find the sentence with a feeling and a reason that fit the pictures.'),
            why: g('“Siti gembira kerana dia menolong kucing itu.” Ayat ini ada perasaan dan sebabnya.', 'This sentence has a feeling and its reason.') },
          { type: 'choice', fig: TAMAN, text: g('Dalam ujian lisan, kita bercakap dalam bahasa Melayu sahaja.', 'In the oral test, we speak only Malay.'), ask: MALAYONLY,
            options: ['Seorang budak lelaki sedang bermain bola di taman.', 'Seorang budak lelaki sedang bermain football di taman.', 'Seorang budak lelaki sedang bermain bola di park.'], answer: 0,
            wrong: { 1: g('Football ialah perkataan bahasa Inggeris. Apakah perkataan Melayu untuknya?', 'Football is an English word. What is the Malay word for it?'),
              2: g('Park ialah perkataan bahasa Inggeris. Apakah perkataan Melayu untuknya?', 'Park is an English word. What is the Malay word for it?') },
            hint: g('Baca setiap perkataan. Adakah semuanya perkataan Melayu?', 'Read every word. Are they all Malay words?'),
            why: g('Bola dan taman ialah perkataan Melayu. Jika kamu lupa satu perkataan, terangkan dengan perkataan Melayu yang lain.', 'Bola and taman are Malay words. If you forget a word, explain it with other Malay words.') },
          { type: 'choice', fig: LISAN, text: g('Ini ujian lisan. Murid itu bercerita tentang gambar kepada cikgu.', 'This is the oral test. The pupil is telling the teacher about a picture.'),
            ask: g('Apakah yang patut dia buat semasa bercakap?', 'What should she do while she speaks?'),
            options: ['Pandang cikgu dan bercakap dengan jelas.', 'Tunduk dan bercakap dengan suara kecil.', 'Bercakap dengan cepat dan tidak berhenti.'], answer: 0,
            wrong: { 1: g('Cikgu perlu mendengar setiap perkataan. Bolehkah cikgu mendengar suara yang kecil?', 'The teacher needs to hear every word. Can the teacher hear a small voice?'),
              2: g('Jika kamu bercakap terlalu cepat, cikgu susah hendak mendengar.', 'If you speak too fast, it is hard for the teacher to follow.') },
            hint: g('Fikirkan tentang cikgu. Apakah yang membantu cikgu mendengar kamu?', 'Think about the teacher. What helps the teacher hear you?'),
            why: g('Pandang cikgu dan bercakap dengan jelas. Berhenti sekejap selepas setiap ayat.', 'Look at the teacher and speak clearly. Stop for a moment after each sentence.') },
          { type: 'write', story: true, fig: strip(POKOK), text: g('Sekarang ceritakan tiga gambar ini. Mulakan dengan gambar 1.', 'Now tell the story of these three pictures. Begin with picture 1.'),
            starter: 'Pada mulanya,', ask: g('Apakah yang Ali buat dalam gambar 1? Lengkapkan ayat.', 'What does Ali do in picture 1? Finish the sentence.'),
            min: 3, short: g('Sebut siapa dan buat apa.', 'Say who and doing what.'), endMsg: ENDMSG,
            example: 'Pada mulanya, Ali menanam biji benih di dalam pasu.',
            hint: g('Lihat tangan Ali dan pasu itu.', 'Look at Ali’s hand and the pot.'),
            why: g('Pada mulanya memberitahu bahawa ini permulaan cerita.', 'Pada mulanya tells us this is the start of the story.') },
          { type: 'write', story: true, fig: strip(POKOK), starter: 'Kemudian,',
            ask: g('Apakah yang Ali buat dalam gambar 2? Lengkapkan ayat.', 'What does Ali do in picture 2? Finish the sentence.'),
            min: 3, short: g('Sebut siapa dan buat apa.', 'Say who and doing what.'), endMsg: ENDMSG,
            example: 'Kemudian, Ali menyiram pokok kecil itu.',
            hint: g('Lihat apa yang Ali pegang dalam gambar 2.', 'Look at what Ali is holding in picture 2.'),
            why: g('Kemudian memberitahu apa yang berlaku seterusnya.', 'Kemudian tells what happens next.') },
          { type: 'write', story: true, fig: strip(POKOK), starter: 'Akhirnya,',
            ask: g('Apakah yang berlaku dalam gambar 3? Kemudian sebut perasaan Ali dan sebabnya.', 'What happens in picture 3? Then say how Ali feels, and why.'),
            need: ['kerana'], needMsg: g('Tambah perasaan Ali dan sebabnya, dengan kerana.', 'Add how Ali feels and the reason, with kerana.'),
            min: 5, short: g('Sebut apa yang berlaku, dan perasaan Ali.', 'Say what happens, and how Ali feels.'), endMsg: ENDMSG,
            example: 'Akhirnya, pokok itu berbunga. Ali gembira kerana bunganya cantik.',
            hint: g('Lihat pokok itu sekarang. Lihat juga muka Ali.', 'Look at the plant now. Look at Ali’s face too.'),
            why: g('Akhirnya menamatkan cerita. Perasaan dan sebabnya membuat cerita kamu lebih menarik.', 'Akhirnya ends the story. A feeling and its reason make your story more interesting.') },
        ],
        takeaways: [
          g('Cerita ada urutan: pada mulanya, kemudian, akhirnya.', 'A story has an order: first, then, in the end.'),
          g('Tamatkan cerita dengan perasaan dan sebabnya.', 'End the story with a feeling and its reason.'),
          g('Gunakan bahasa Melayu sahaja. Pandang cikgu dan bercakap dengan jelas.', 'Use only Malay. Look at the teacher and speak clearly.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita bercerita tentang tiga gambar?', 'In your own words: how do we tell the story of three pictures?'),
          ref: g('Kita bercerita mengikut urutan gambar, dengan pada mulanya, kemudian dan akhirnya. Kita menamatkan cerita dengan perasaan dan sebabnya.', 'We tell the pictures in order, with pada mulanya, kemudian and akhirnya. We end with a feeling and its reason.') },
      },
    ],
    keyIdeas: [
      { id: 'ayat', text: g('Jawab dengan <b>ayat yang lengkap</b>, bukan satu perkataan: Seorang budak lelaki sedang bermain bola.', 'Answer in a whole sentence, not one word.'),
        say: g('Mengapakah satu perkataan tidak cukup?', 'Why is one word not enough?'), fig: TAMAN },
      { id: 'sedang', text: g('Gambar menunjukkan perkara yang berlaku sekarang. Gunakan <b>sedang</b>: Emak sedang memasak.', 'A picture shows what is happening now. Use sedang.'),
        say: g('Bilakah kita menggunakan sedang?', 'When do we use sedang?') },
      { id: 'manabila', text: g('Tambah <b>di mana</b> dan <b>bila</b>: di taman, pada waktu petang. Di untuk tempat. Pada untuk waktu.', 'Add where and when. Di for a place, pada for a time.'),
        say: g('Apakah perbezaan antara di dengan pada?', 'What is the difference between di and pada?') },
      { id: 'petunjuk', text: g('Gambar memberi <b>petunjuk</b>. Bulan dan bintang bermaksud waktu malam. Muka yang tersenyum bermaksud gembira.', 'A picture gives clues. A moon and stars mean night. A smiling face means happy.'),
        say: g('Apakah petunjuk untuk waktu malam?', 'What is a clue that it is night?'), fig: MALAM },
      { id: 'kerana', text: g('Sebut perasaan, kemudian <b>sebabnya</b> dengan kerana: Saya rasa dia sedih kerana aiskrimnya jatuh.', 'Say the feeling, then the reason with kerana.'),
        say: g('Apakah yang datang selepas kerana?', 'What comes after kerana?'), fig: AISKRIM },
      { id: 'urutan', text: g('Ceritakan gambar mengikut <b>urutan</b>: pada mulanya, kemudian, akhirnya.', 'Tell the pictures in order: first, then, in the end.'),
        say: g('Apakah tiga kata untuk urutan cerita?', 'What are the three words for the order of a story?'), fig: strip(HUJAN) },
      { id: 'jelas', text: g('Gunakan <b>bahasa Melayu sahaja</b>. Pandang cikgu dan bercakap dengan jelas.', 'Use only Malay. Look at the teacher and speak clearly.'),
        say: g('Bagaimanakah kita bercakap dalam ujian lisan?', 'How do we speak in the oral test?'), fig: LISAN },
    ],
    glossary: [
      { term: 'ayat yang lengkap', def: g('Ayat yang memberitahu siapa dan buat apa.', 'A whole sentence: it tells who and doing what.') },
      { term: 'petunjuk', def: g('Sesuatu dalam gambar yang membantu kita tahu.', 'A clue: something in a picture that helps us know.') },
      { term: 'perasaan', def: g('Apa yang kita rasa: gembira, sedih, takut atau terkejut.', 'A feeling: happy, sad, scared or surprised.') },
      { term: 'sebab', def: g('Mengapa sesuatu berlaku. Sebabnya datang selepas kerana.', 'A reason: why something happens. It comes after kerana.') },
      { term: 'urutan', def: g('Apa yang berlaku dahulu, kemudian dan akhir sekali.', 'Order: what happens first, next and last.') },
      { term: 'ujian lisan', def: g('Ujian bercakap. Kita bercerita tentang gambar kepada cikgu.', 'The oral test: we talk about a picture to the teacher.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'siapa', fig: TAMAN, text: g('Cikgu bertanya, “Apakah yang budak perempuan itu sedang buat?”', 'The teacher asks, “What is the girl doing?”'), ask: BEST,
        options: ['Budak perempuan itu sedang bermain lompat tali.', 'Budak perempuan itu akan bermain lompat tali.', 'Budak perempuan, tali, pokok, bola dan bangku.'], answer: 0,
        why: g('“Budak perempuan itu sedang bermain lompat tali.” Ayat ini lengkap, dengan sedang untuk perkara yang berlaku sekarang.', 'A whole sentence, with sedang for what is happening now.') },
      { type: 'fill', lesson: 'siapa', text: g('Perkara ini berlaku sekarang.', 'This is happening now.'), ask: FILL,
        template: 'Adik {0} makan nasi.', bank: ['sedang', 'akan', 'sudah'], answers: ['sedang'],
        why: g('Adik sedang makan nasi. Sedang untuk perkara yang berlaku sekarang.', 'Sedang is for what is happening now.') },
      { type: 'choice', lesson: 'manabila', text: g('Siti sedang berenang di kolam renang pada waktu pagi.', 'Siti is swimming in the pool in the morning.'),
        ask: g('Bahagian manakah yang memberitahu bila?', 'Which part tells when?'),
        options: ['pada waktu pagi', 'di kolam renang', 'sedang berenang'], answer: 0,
        why: g('Pada waktu pagi memberitahu bila. Di kolam renang memberitahu di mana.', 'Pada waktu pagi tells when. Di kolam renang tells where.') },
      { type: 'choice', lesson: 'manabila', ask: RIGHT,
        options: ['Kami bermain di pantai pada hari Ahad.', 'Kami bermain pada pantai di hari Ahad.', 'Kami bermain di pantai di hari Ahad.'], answer: 0,
        why: g('Di pantai, kerana pantai ialah tempat. Pada hari Ahad, kerana Ahad ialah hari.', 'Di pantai, because a beach is a place. Pada hari Ahad, because Sunday is a day.') },
      { type: 'choice', lesson: 'perasaan', fig: HADIAH, text: g('Cikgu bertanya, “Bagaimanakah perasaan budak itu? Mengapa?”', 'The teacher asks, “How does the boy feel? Why?”'), ask: BEST,
        options: ['Budak itu terkejut kerana dia mendapat hadiah.', 'Budak itu terkejut dan dia memegang hadiah.', 'Budak itu sedih kerana dia mendapat hadiah.'], answer: 0,
        why: g('“Budak itu terkejut kerana dia mendapat hadiah.” Jawapan ini ada perasaan dan sebabnya.', 'This answer has the feeling and the reason.') },
      { type: 'choice', lesson: 'perasaan', ask: g('Ayat manakah yang memberi sebab?', 'Which sentence gives a reason?'),
        options: ['Amin takut kerana ada anjing besar.', 'Amin takut dan dia berdiri di tepi pintu.', 'Amin takut di taman pada waktu petang.'], answer: 0,
        why: g('“Amin takut kerana ada anjing besar.” Sebabnya datang selepas kerana.', 'The reason comes after kerana.') },
      { type: 'order', lesson: 'bercerita', ask: g('Susun ayat cerita ini mengikut urutan.', 'Put the sentences of this story in order.'),
        items: ['Pada mulanya, Ali lapar.', 'Kemudian, Emak memasak mi goreng.', 'Akhirnya, Ali makan mi goreng itu.'],
        why: g('Pada mulanya, kemudian dan akhirnya menunjukkan urutan cerita.', 'Pada mulanya, kemudian and akhirnya show the order of the story.') },
      { type: 'choice', lesson: 'bercerita', ask: MALAYONLY,
        options: ['Adik sedang makan aiskrim di dapur.', 'Adik sedang makan ice cream di dapur.', 'Adik sedang makan aiskrim di kitchen.'], answer: 0,
        why: g('Aiskrim dan dapur ialah perkataan Melayu. Dalam ujian lisan, gunakan bahasa Melayu sahaja.', 'Aiskrim and dapur are Malay words. In the oral test, use only Malay.') },
    ],
    explain: [
      { fig: TAMAN, q: g('Cikgu bertanya, “Apakah yang budak lelaki itu sedang buat?” Amin menjawab, “Bola.” Bagaimanakah Amin boleh menjawab dengan lebih baik? Mengapa?', 'The teacher asks, “What is the boy doing?” Amin answers, “Bola.” How can Amin answer better? Why?'),
        points: [g('Amin patut menjawab dengan ayat yang lengkap.', 'Amin should answer in a whole sentence.'),
          g('Sebut siapa dan buat apa, dengan sedang.', 'Say who and doing what, with sedang.'),
          g('Satu perkataan tidak memberitahu apa yang budak itu buat.', 'One word does not tell what the boy is doing.')],
        model: g('Amin patut menjawab, “Budak lelaki itu sedang bermain bola di taman.” Ini ayat yang lengkap. Ayat ini memberitahu siapa, buat apa dan di mana. Satu perkataan tidak memberitahu apa yang budak itu buat.',
          'Amin should answer, “Budak lelaki itu sedang bermain bola di taman.” This is a whole sentence. It tells who, doing what and where. One word does not tell what the boy is doing.') },
      { fig: MENANG, q: g('Lihat gambar. Bagaimanakah perasaan budak perempuan itu? Bagaimanakah kamu tahu?', 'Look at the picture. How does the girl feel? How do you know?'),
        points: [g('Dia gembira.', 'She is happy.'),
          g('Dia tersenyum dan mengangkat tangannya.', 'She is smiling, with her arms up.'),
          g('Dia gembira kerana dia menang lumba lari.', 'She is happy because she won the race.')],
        model: g('Saya rasa budak perempuan itu gembira kerana dia menang lumba lari. Dia tersenyum dan mengangkat tangannya. Dia melepasi pita di garisan penamat dahulu.',
          'I think the girl is happy because she won the race. She is smiling, with her arms up. She went through the tape at the finish line first.') },
    ],
    simulate: [
      { title: 'Mesin cerita',
        intro: g('Pilih satu bahagian dalam setiap baris. Ayat kamu menjadi panjang. Baca ayat itu dengan kuat.', 'Choose one part in each row. Your sentence grows. Read it out loud.'),
        widget: { type: 'bcr-bina', rows: [
          { q: ['Siapa?', 'Who?'], opts: ['Seorang budak lelaki', 'Seorang budak perempuan', 'Emak', 'Seekor kucing'] },
          { q: ['Buat apa?', 'Doing what?'], opts: ['sedang bermain bola', 'sedang membaca buku', 'sedang memasak', 'sedang tidur'] },
          { q: ['Di mana?', 'Where?'], opts: ['di taman', 'di dapur', 'di bilik', 'di pantai'] },
          { q: ['Bila?', 'When?'], opts: ['pada waktu pagi', 'pada waktu petang', 'pada waktu malam'] }] },
        prompts: [
          g('Bina ayat tentang Emak di dapur. Bilakah Emak memasak?', 'Build a sentence about Mum in the kitchen. When does she cook?'),
          g('Bina ayat yang lucu. Bolehkah seekor kucing membaca buku?', 'Build a funny sentence. Can a cat read a book?'),
          g('Baca ayat kamu kepada seseorang di rumah. Pandang dia dan bercakap dengan jelas.', 'Read your sentence to someone at home. Look at them and speak clearly.'),
        ] },
      { title: 'Susun cerita',
        intro: g('Susun gambar mengikut urutan. Kemudian ceritakan cerita itu dengan kuat.', 'Put the pictures in order. Then tell the story out loud.'),
        screens: [
          { type: 'widget', ask: g('Susun gambar cerita Ali dan pokoknya.', 'Put the pictures of Ali and his plant in order.'),
            widget: { type: 'bcr-siri', frames: POKOK },
            why: g('Pada mulanya, Ali menanam biji benih. Kemudian, Ali menyiram pokok kecil itu. Akhirnya, pokok itu berbunga.', 'First Ali plants a seed. Then he waters the little plant. In the end, it flowers.') },
          { type: 'widget', ask: g('Susun gambar pagi Amin.', 'Put the pictures of Amin’s morning in order.'),
            widget: { type: 'bcr-siri', frames: PAGI },
            why: g('Pada mulanya, Amin bangun tidur. Kemudian, dia makan roti dan minum susu. Akhirnya, dia pergi ke sekolah.', 'First Amin wakes up. Then he has bread and milk. In the end, he goes to school.') },
          { type: 'widget', ask: g('Susun gambar cerita Siti dan kucing itu.', 'Put the pictures of Siti and the cat in order.'),
            widget: { type: 'bcr-siri', frames: KUCING },
            why: g('Pada mulanya, seekor kucing duduk di depan pintu. Kemudian, Siti memberi susu kepada kucing itu. Akhirnya, kucing itu tidur.', 'First a cat sits at the door. Then Siti gives it milk. In the end, the cat sleeps.') },
        ] },
      { title: 'Cari petunjuk',
        intro: g('Tekan petunjuk dalam setiap gambar. Kemudian sebut satu ayat tentang gambar itu.', 'Tap the clues in each picture. Then say a sentence about it.'),
        screens: [
          { type: 'widget', ask: g('Bilakah ini? Tekan petunjuk waktu.', 'When is this? Tap the clue to the time.'),
            widget: { type: 'bcr-cari', scene: 'bcr-taman', spots: [yes('parkSun'), spot('parkCat'), spot('parkBall'), spot('parkPaper')] },
            why: g('Matahari sudah rendah, tetapi langit masih terang. Ini waktu petang.', 'The sun is low, but the sky is still light. It is the afternoon.') },
          { type: 'widget', ask: g('Di manakah mereka? Tekan dua petunjuk tempat.', 'Where are they? Tap two clues to the place.'),
            widget: { type: 'bcr-cari', scene: 'bcr-pantai', spots: [yes('beachSea'), yes('beachCastle'), spot('beachSun'), spot('beachBirds')] },
            why: g('Ada laut dan istana pasir. Mereka di pantai.', 'There is the sea and a sandcastle. They are at the beach.') },
          { type: 'widget', ask: g('Apakah majlis ini? Tekan tiga petunjuk.', 'What kind of party is this? Tap three clues.'),
            widget: { type: 'bcr-cari', scene: 'bcr-hadiah', spots: [yes('partyBalloon'), yes('partyCake'), yes('partyGift'), spot('partyTable')] },
            why: g('Ada belon, kek dengan lilin dan hadiah. Ini majlis hari jadi.', 'There are balloons, a cake with candles and a present. It is a birthday party.') },
          { type: 'widget', ask: g('Mengapakah Siti takut? Tekan petunjuk sebabnya.', 'Why is Siti scared? Tap the clue to the reason.'),
            widget: { type: 'bcr-cari', scene: 'bcr-lipas', spots: [yes('roachBug'),
              spot('roachFace', { no: g('Muka Siti menunjukkan bahawa dia takut. Kita mencari sebabnya.', 'Siti’s face shows that she is scared. We are looking for the reason.') }),
              spot('roachWin'), spot('roachDoor')] },
            why: g('Siti takut kerana ada lipas di lantai.', 'Siti is scared because there is a cockroach on the floor.') },
        ] },
    ],
  });
})();
