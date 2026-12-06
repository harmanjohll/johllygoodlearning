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
    + kid(236, 160, 1.2, { hair: 'long', mood: 'happy', arms: 'wide', legs: 'run' }));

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
      svg: FG + '<rect class="paper" x="8" y="18" width="34" height="74" rx="2"/><circle class="dot" cx="35" cy="58" r="2.4"/>' + place(56, 92, 0.3, CAT) + kid(88, 92, 0.82, { hair: 'long', mood: 'surprised' }) },
    kucing2: { alt: 'Gambar 2. Siti menuang susu ke dalam mangkuk. Kucing itu duduk di sebelah mangkuk.', say: 'Siti memberi kucing itu susu.',
      svg: FG + kid(28, 92, 0.82, { hair: 'long', mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l18 6' }) + '<path class="paper" d="M44 50l12 -4l5 12l-12 4z"/><path class="bcr-drop" d="M58 64q2 4 0 6q-2 -2 0 -6zM58 74q2 4 0 6q-2 -2 0 -6z"/>'
        + '<path class="paper" d="M46 84h26q-2 8 -13 8t-13 -8z"/>' + place(88, 92, 0.3, CAT) },
    kucing3: { alt: 'Gambar 3. Kucing itu tidur di atas tikar. Siti tersenyum.', say: 'kucing itu tidur.',
      svg: FG + '<ellipse class="soft" cx="36" cy="90" rx="30" ry="4"/>' + place(38, 90, 0.8, CATNAP) + ZZ(26, 62, 0.9) + kid(86, 92, 0.82, { hair: 'long', mood: 'happy' }) },
    pokok1: { alt: 'Gambar 1. Ali memasukkan sebiji biji benih ke dalam pasu.', say: 'Ali menanam biji benih di dalam pasu.',
      svg: FG + kid(32, 92, 0.82, { mood: 'happy', arms: 'M-12 -42l-12 18M12 -42l24 2' }) + '<circle class="dot" cx="64" cy="58" r="2.4"/><path class="bcr-thin" d="M64 63v4" stroke-dasharray="2 3"/>' + POT(74) },
    pokok2: { alt: 'Gambar 2. Ali menyiram pasu itu. Ada tunas kecil di dalam pasu.', say: 'Ali menyiram pasu itu setiap hari.',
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
        if (mk.every((m) => m === 'right')) { note(`Cerita kamu: ${story()}`, 'Your story is in order.'); return { ok: true }; }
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
        note(`Inilah urutan cerita: ${story()}`, 'Here is the story in order.');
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
  const SPOT = {
    winFace: { x: 236, y: 84, r: 24, ms: 'mukanya', en: 'her face' },
    winHand: { x: 186, y: 80, r: 24, ms: 'tangannya yang diangkat', en: 'her arms up in the air' },
    winShoes: { x: 236, y: 146, r: 24, ms: 'kasutnya', en: 'her shoes' },
    winBoy: { x: 70, y: 112, r: 26, ms: 'budak lelaki di belakang', en: 'the boy behind her' },
    winSun: { x: 40, y: 32, r: 24, ms: 'matahari', en: 'the sun' },
    iceFace: { x: 104, y: 88, r: 24, ms: 'mukanya', en: 'his face' },
    iceCone: { x: 148, y: 108, r: 24, ms: 'kon yang kosong', en: 'the empty cone' },
    iceDrop: { x: 186, y: 146, r: 24, ms: 'aiskrim di atas tanah', en: 'the ice cream on the ground' },
    iceCart: { x: 270, y: 120, r: 26, ms: 'kereta aiskrim', en: 'the ice cream cart' },
    iceSun: { x: 40, y: 30, r: 24, ms: 'matahari', en: 'the sun' },
  };
  const spot = (k, more) => Object.assign({}, SPOT[k], more || {});

  const BEST = g('Jawapan manakah yang paling baik?', 'Which answer is best?');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const RIGHT = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const MALAYONLY = g('Ayat manakah yang menggunakan bahasa Melayu sahaja?', 'Which sentence uses only Malay?');
  const ENDMSG = g('Bagaimanakah ayat ini berakhir? Lihat hujung ayat kamu.', 'How does this sentence end? Look at the very end.');

  window.Studio.topic({
    id: 'b-cerita', subject: 'malay', title: 'Bercerita tentang gambar',
    unit: 'Lisan',
    blurb: g('Bercerita tentang gambar dengan ayat yang lengkap: siapa, buat apa, di mana dan bila. Sebut perasaan seseorang dan sebabnya, dan bercerita mengikut urutan.',
      'Talk about a picture in whole sentences: who, doing what, where and when. Say how someone feels and why, and tell a story in order.'),
    badge: { name: 'Pandai bercerita', glyph: 'say' },
    lessons: [],
    keyIdeas: [],
    glossary: [],
    quiz: [],
    explain: [],
    simulate: [],
  });
})();
