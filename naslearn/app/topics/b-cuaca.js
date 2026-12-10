/* NasLearn · Malay · Cuaca (Primary 2 kosa kata)
   The weather. Words: cuaca, cerah, panas, mendung, hujan, hujan lebat,
   ribut, angin and berangin, kilat, guruh, pelangi, with matahari, awan and
   langit. Short sentences about the weather (Hari ini cuaca panas. Langit
   mendung. Hujan turun dengan lebat. Ada kilat dan guruh.); asking and
   answering Bagaimanakah cuaca hari ini? (Cuaca hari ini cerah.); what we
   wear and take (memakai topi, memakai baju hujan, membawa payung, membawa
   botol air); what we do (bermain di luar when it is cerah, tinggal di
   dalam rumah during a ribut); keeping safe when there is lightning (Jangan
   bermain di padang semasa ada kilat.). Singapore weather told truly: often
   hot, and it often rains. Snow and seasons are left out.
   Linked, not retaught: b-lawan (panas and sejuk, naik and turun),
   b-perintah (jangan on a sign), b-tanya (bagaimana; here it asks what the
   weather is like), b-hubung (kerana gives the reason), b-masa (pagi,
   tengah hari, petang), b-badan (we see with our eyes, hear with our ears).
   Real mistakes worked on: an English word in place of the Malay one (rain,
   hot, sun); panas and sejuk mixed up; mendung and cerah mixed up; a cap or
   a water bottle where rain needs an umbrella or a raincoat; a raincoat or
   thick clothes on a hot day; guruh as something we see; standing under a
   tree or playing on with lightning about.
   Taken care of: an umbrella on a sunny day is never marked wrong (many
   Singaporeans use one for shade); it is simply not what the hot day needs.
   Memakai payung is never set against membawa payung, since both are heard.
   Left out: salji and musim (Singapore has neither), rintik and other
   reduplicated words, kencang, petir (kilat is used), suhu, the kite (its
   name is reduplicated), redup.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix bcu):
     bcu-tingkap  a window on the weather. Tap cerah, mendung, hujan, ribut
                  or berangin: the sky, the tree and Ali outside change (a
                  cap and a water bottle in the sun, a closed umbrella under
                  dark clouds, an open umbrella in the rain, his cap blown
                  away in the wind, and Ali indoors beside the window in a
                  storm), and the line says the weather in Malay. Modes:
                  explore (see every kind listed; marked once all are seen),
                  task (a target: pick the weather that matches the words in
                  the ask; marked on Check, with a reason for each wrong
                  pick), free in Play (the line adds what Ali does), static
                  (one window, or a row of labelled tiles).
     bcu-bawa     getting Ali ready to go out. Tap payung, baju hujan, topi
                  and botol air: Ali holds or wears each one, and the line
                  says in Malay why it suits the weather or not (a raincoat
                  on a hot day makes him sweat; without an umbrella in the
                  rain he gets wet). Modes: explore (see every thing), task
                  (a weather: marked on Check), free in Play (choose the
                  weather too; the line says at once).
   Topic scenes (bcu-*): a hot playground, Siti indoors during a storm, the
   school field with lightning, a rainbow after rain, and a Saturday in
   three panels (pagi cerah, tengah hari mendung, petang hujan lebat). */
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
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const k = (t) => `<span class="bcu-k">${t}</span>`;
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');

  S.css('b-cuaca', `
.pic-svg .bcu-l-cerah{fill:light-dark(color-mix(in srgb,var(--malay) 30%,var(--paper)),color-mix(in srgb,var(--malay) 30%,var(--paper)))}
.pic-svg .bcu-l-mendung{fill:light-dark(color-mix(in srgb,var(--ink3) 36%,var(--paper)),color-mix(in srgb,var(--ink3) 26%,var(--paper)))}
.pic-svg .bcu-l-hujan{fill:light-dark(color-mix(in srgb,var(--ink3) 28%,color-mix(in srgb,var(--malay) 18%,var(--paper))),color-mix(in srgb,var(--ink3) 18%,color-mix(in srgb,var(--malay) 14%,var(--paper))))}
.pic-svg .bcu-l-ribut{fill:light-dark(color-mix(in srgb,var(--ink2) 72%,var(--paper)),var(--bg))}
.pic-svg .bcu-l-kosong{fill:color-mix(in srgb,var(--ink3) 10%,var(--paper))}
.pic-svg .bcu-awan{fill:light-dark(var(--paper),color-mix(in srgb,var(--ink2) 52%,var(--paper)));stroke:var(--line2);stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-awan2{fill:light-dark(color-mix(in srgb,var(--ink3) 56%,var(--paper)),color-mix(in srgb,var(--ink3) 44%,var(--paper)));stroke:var(--ink3);stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-awan3{fill:light-dark(color-mix(in srgb,var(--ink2) 92%,var(--paper)),color-mix(in srgb,var(--ink3) 32%,var(--paper)));stroke:light-dark(var(--ink),var(--ink3));stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-sinar{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-kilat{fill:var(--kin);stroke:light-dark(var(--ink),var(--paper));stroke-width:1.4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-titis{fill:none;stroke:var(--malay);stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-titis2{fill:none;stroke:light-dark(var(--paper),var(--malay));stroke-width:2.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-angin{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-angin2{fill:none;stroke:light-dark(var(--paper),var(--ink2));stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-rumput{fill:color-mix(in srgb,var(--ok) 28%,var(--paper))}
.pic-svg .bcu-pasir{fill:color-mix(in srgb,var(--kin) 24%,var(--paper))}
.pic-svg .bcu-lopak{fill:color-mix(in srgb,var(--malay) 34%,var(--paper));stroke:var(--line2);stroke-width:1.2;vector-effect:non-scaling-stroke}
.pic-svg .bcu-daun{fill:color-mix(in srgb,var(--ok) 72%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-batang{fill:color-mix(in srgb,var(--kin) 40%,var(--ink2));stroke:var(--ink2);stroke-width:1.6;vector-effect:non-scaling-stroke}
.pic-svg .bcu-dinding{fill:var(--bg2)}
.pic-svg .bcu-kayu{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.pic-svg .bcu-bingkai{fill:none;stroke:var(--ink2);stroke-width:2.6}
.pic-svg .bcu-bingkai2{fill:none;stroke:var(--line2);stroke-width:1.6}
.pic-svg .bcu-payung{fill:var(--shu);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-baju{fill:color-mix(in srgb,var(--kin) 72%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-topi{fill:color-mix(in srgb,var(--ok) 80%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.pic-svg .bcu-botol{fill:color-mix(in srgb,var(--malay) 42%,var(--paper));stroke:var(--ink2);stroke-width:1.6;vector-effect:non-scaling-stroke}
.pic-svg .bcu-peluh{fill:color-mix(in srgb,var(--malay) 58%,var(--paper));stroke:var(--ink2);stroke-width:1;vector-effect:non-scaling-stroke}
.pic-svg .bcu-meja{fill:color-mix(in srgb,var(--kin) 40%,var(--paper));stroke:var(--ink2);stroke-width:2}
.pic-svg .bcu-pl{fill:none;stroke-width:8}
.pic-svg .bcu-t{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.bcu{display:grid;gap:12px;width:100%}
.bcu .bcu-pic .pic-svg{width:100%;max-width:none;margin:0}
.bcu-chips{display:grid;gap:6px;grid-template-columns:repeat(var(--n,5),minmax(0,1fr))}
@media (max-width:620px){.bcu-chips.n5{grid-template-columns:repeat(6,minmax(0,1fr))}.bcu-chips.n5 .bcu-chip{grid-column:span 2}.bcu-chips.n5 .bcu-chip:nth-child(n+4){grid-column:span 3}}
.bcu-chip{appearance:none;font:400 14.5px/1.15 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:12px;min-height:60px;padding:5px 2px;cursor:pointer;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;transition:transform .1s,background .15s}
.bcu-chip:active:not(:disabled){transform:translateY(2px)}
.bcu-chip .pic-svg{height:26px;width:auto;max-width:100%;margin:0;flex:none}
.bcu-chip:hover:not(:disabled){border-color:var(--subj)}
.bcu-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);font-weight:700;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 30%,transparent)}
.bcu-chip.seen:not([aria-pressed=true]){border-color:color-mix(in srgb,var(--subj) 55%,var(--line2));background:color-mix(in srgb,var(--subj) 5%,var(--paper))}
.bcu-chip.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.bcu-chip.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.bcu-chip:disabled{cursor:default}
.bcu-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.9em;color:var(--ink)}
.bcu-k{color:var(--subj);font-weight:700}
.bcu-lab{font-size:15px;font-weight:700;color:var(--ink3);margin:0 0 -6px 2px}
.bcu-tiles{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr));width:100%}
.bcu-tiles.c2,.bcu-tiles.c4{grid-template-columns:repeat(2,minmax(0,1fr))}
.bcu-tilec{display:grid;gap:4px;justify-items:center;align-content:start;text-align:center}
.bcu-tilec .pic-svg{width:100%;max-width:none;margin:0;border-radius:8px;border:1.5px solid var(--line2)}
.bcu-tilec b{font-size:17px;color:var(--subj)}
.bcu-duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
.bcu-duo>div{display:grid;gap:6px;justify-items:center;align-content:start;text-align:center;padding:10px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.bcu-duo b{font-size:18px;color:var(--subj)}
.bcu-duo .pic-svg.bcu-tile{width:100%;max-width:none;margin:0;border-radius:8px}
.bcu-ik{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.bcu-ik span{display:grid;justify-items:center;gap:2px;font-size:15px;line-height:1.2}
.bcu-ik .pic-svg{height:34px;width:auto;max-width:none;margin:0}
.bcu-cap{font-size:16px;line-height:1.35;color:var(--ink2)}
.bcu-ayat{display:grid;gap:8px;width:100%}
.bcu-ayat div{padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);font:400 21px/1.35 var(--text);text-align:center}
`);

  /* =========================================================
     Drawings, in the 340 by 172 scene space, with the shared scene classes
     and the bcu classes above (both themes).
     ========================================================= */
  let uid = 0;
  const KINDS = ['cerah', 'mendung', 'hujan', 'ribut', 'berangin'];
  const SKY = { cerah: 'cerah', berangin: 'cerah', mendung: 'mendung', hujan: 'hujan', lebat: 'hujan', ribut: 'ribut', kosong: 'kosong' };
  const HAIR = { Siti: 'long', Mira: 'long' };
  const EN = { cerah: 'fine', mendung: 'overcast', hujan: 'rainy', ribut: 'stormy', berangin: 'windy' };

  /** A cloud with a flat bottom, centred on x, its bottom near y. */
  const awan = (x, y, s, cls) => `<path class="${cls}" transform="translate(${x} ${y}) scale(${s})" d="M-36 8h70a14 14 0 0 0 2 -28a20 20 0 0 0 -38 -8a16 16 0 0 0 -30 10a13 13 0 0 0 -4 26z"/>`;
  const matahari = (x, y, r, gap, len) => {
    const a = gap || 5, b = len || 8;
    let rays = '';
    for (let d = 0; d < 360; d += 45) {
      const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180);
      rays += `M${(x + c * (r + a)).toFixed(1)} ${(y + s * (r + a)).toFixed(1)}L${(x + c * (r + a + b)).toFixed(1)} ${(y + s * (r + a + b)).toFixed(1)}`;
    }
    return `<path class="bcu-sinar" d="${rays}"/><circle class="kin" cx="${x}" cy="${y}" r="${r}"/>`;
  };
  /** Rain: short slanted lines spread over a box, the same every time. */
  function titis(x0, x1, y0, y1, n, len, cls, seed) {
    let s = seed || 7;
    const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 16777216; };
    const cols = Math.max(1, Math.round(Math.sqrt(n * (x1 - x0) / (y1 - y0)))), rows = Math.max(1, Math.ceil(n / cols));
    const dx = (x1 - x0) / cols, dy = (y1 - y0) / rows;
    let d = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = x0 + (c + 0.15 + rnd() * 0.7) * dx, y = y0 + (r + 0.1 + rnd() * 0.6) * dy;
      d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-len * 0.3).toFixed(1)} ${len}`;
    }
    return `<path class="${cls}" d="${d}"/>`;
  }
  const kilat = (x, y, s) => `<path class="bcu-kilat" transform="translate(${x} ${y}) scale(${s})" d="M0 0l-14 30h11l-9 28l26 -38h-12l10 -20z"/>`;
  /** A gust of wind: a line that ends in a curl. */
  const angin = (x, y, w, c, cls) => { const r = c || 6; return `<path class="${cls || 'bcu-angin'}" d="M${x} ${y}h${w - r}q${r} 0 ${r} ${-r}q0 ${-r} ${-r} ${-r}q${-r * 0.7} 0 ${-r * 0.7} ${r * 0.7}"/>`; };
  const daunTerbang = (x, y, r) => `<ellipse class="bcu-daun" cx="${x}" cy="${y}" rx="4.5" ry="2.4" transform="rotate(${r} ${x} ${y})"/>`;
  function pokok(x, gy, kind) {
    const lean = kind === 'ribut' ? 16 : kind === 'berangin' ? 11 : 0, top = gy - 34;
    return `<path class="bcu-batang" d="M${x - 5} ${gy}l2 -36h6l2 36z"/><g transform="rotate(${lean} ${x} ${top})">${awan(x, top - 4, 0.72, 'bcu-daun')}</g>`;
  }
  const TOPI = '<path class="bcu-topi" d="M-13 -1q0 -14 13 -14q13 0 13 14z"/><path class="bcu-topi" d="M9 -3h13q3 0 1 4h-14z"/>';
  /** A child with things to wear and hold. p: payung, payungTutup, baju, topi, topiTerbang, botol, peluh, basah. */
  function orang(x, y, s, p, hair) {
    p = p || {};
    let e = '';
    if (p.payungTutup) e += '<path class="ink" d="M24 -24v-6q0 -5 -5 -5"/><path class="bcu-payung" d="M24 -24q-6 6 -3 22l3 3l3 -3q3 -16 -3 -22z"/>';
    if (p.baju) e += '<path class="bcu-baju" d="M-14 -47h28l7 37h-42z"/><path class="ink" d="M0 -46v35"/><path class="bcu-baju" d="M-17 -54a17 28 0 0 1 34 0h-5a12 18 0 0 0 -24 0z"/>';
    if (p.topi) e += `<g transform="translate(0 -67)">${TOPI}</g>`;
    if (p.topiTerbang) e += `<g transform="translate(36 -100) rotate(-28)">${TOPI}</g>`;
    if (p.botol) e += '<rect class="bcu-botol" x="-30" y="-36" width="11" height="18" rx="3"/><rect class="dye" x="-28" y="-40" width="7" height="5" rx="1.5"/>';
    if (p.payung) e += '<path class="ink" d="M24 -100v40q0 6 -5 6M24 -124v-5"/><path class="bcu-payung" d="M-8 -100a32 24 0 0 1 64 0q-8 -6 -16 0q-8 -6 -16 0q-8 -6 -16 0q-8 -6 -16 0z"/>';
    if (p.peluh) e += '<path class="bcu-peluh" d="M21 -80q5 8 0 12q-5 -4 0 -12zM-22 -74q4 7 0 10q-4 -3 0 -10zM26 -62q3 6 0 8q-3 -2 0 -8z"/>';
    if (p.basah) e += '<path class="bcu-peluh" d="M-24 -84q3 5 0 7q-3 -2 0 -7zM22 -90q3 5 0 7q-3 -2 0 -7zM-28 -52q3 5 0 7q-3 -2 0 -7zM29 -48q3 5 0 7q-3 -2 0 -7zM6 -96q3 5 0 7q-3 -2 0 -7z"/>';
    return S.PERSON(x, y, s, { hair, armUp2: !!(p.payung || p.topiTerbang) }) + `<g transform="translate(${x} ${y}) scale(${s})">${e}</g>`;
  }
  /** What Ali has with him in each weather, in the window and the tiles. */
  const PROPS = { cerah: { topi: true, botol: true, peluh: true }, mendung: { payungTutup: true }, hujan: { payung: true }, berangin: { topiTerbang: true } };

  /** The sky, the ground, a tree and maybe a child. o: gy (ground), wide (rain across the whole width), sun [x, y], tx (tree), child { x, y, s, hair, props }. */
  function outdoor(kind, o) {
    o = o || {};
    const gy = o.gy || 126, x0 = o.wide ? 4 : 76, x1 = o.wide ? 336 : 264;
    const sun = o.sun || [234, 42];
    let s = `<rect class="bcu-l-${SKY[kind] || 'kosong'}" x="0" y="0" width="340" height="172"/>`;
    const grey = (cls) => awan(112, 44, 0.66, cls) + awan(244, 46, 0.7, cls) + awan(178, 34, 0.8, cls);
    if (kind === 'cerah') s += matahari(sun[0], sun[1], 15) + awan(128, 40, 0.42, 'bcu-awan');
    else if (kind === 'berangin') s += matahari(sun[0] + 2, sun[1] - 2, 12) + awan(118, 38, 0.4, 'bcu-awan') + awan(180, 58, 0.34, 'bcu-awan');
    else if (kind === 'mendung') s += grey('bcu-awan2');
    else if (kind === 'hujan') s += titis(x0, x1, 50, gy + 4, o.wide ? 34 : 22, 9, 'bcu-titis', 3) + grey('bcu-awan2');
    else if (kind === 'lebat') s += titis(x0, x1, 48, gy + 6, o.wide ? 60 : 40, 14, 'bcu-titis', 5) + grey('bcu-awan2');
    else if (kind === 'ribut') s += titis(x0, x1, 48, gy + 6, o.wide ? 60 : 40, 15, 'bcu-titis2', 9) + grey('bcu-awan3') + kilat(204, 44, 0.85);
    s += `<rect class="bcu-rumput" x="0" y="${gy}" width="340" height="${172 - gy}"/><path class="ground" d="M0 ${gy}H340"/>`;
    if (kind === 'hujan' || kind === 'lebat' || kind === 'ribut') s += `<ellipse class="bcu-lopak" cx="${o.wide ? 120 : 168}" cy="${gy + 9}" rx="20" ry="3.6"/><ellipse class="bcu-lopak" cx="${o.wide ? 290 : 246}" cy="${gy + 14}" rx="14" ry="3"/>`;
    s += pokok(o.tx || 126, gy, kind);
    if (kind === 'berangin') s += angin(86, 74, 40) + angin(150, 98, 44) + angin(196, 64, 34) + daunTerbang(168, 86, 30) + daunTerbang(190, 106, -20) + daunTerbang(150, 70, 60);
    if (kind === 'ribut') s += angin(84, 92, 36, 6, 'bcu-angin2') + angin(220, 104, 34, 6, 'bcu-angin2') + daunTerbang(170, 96, 40) + daunTerbang(232, 82, -30);
    if (o.child) s += orang(o.child.x, o.child.y, o.child.s, o.child.props, o.child.hair);
    return s;
  }

  /** The window: the wall, the view through the glass, the frame and the curtains. */
  function tingkap(kind, who, child) {
    const id = `bcu-w${++uid}`, hair = HAIR[who];
    const kid = child !== false && PROPS[kind] ? { x: 218, y: 141, s: 0.66, hair, props: PROPS[kind] } : null;
    return `<rect class="bcu-dinding" x="0" y="0" width="340" height="172"/>
      <defs><clipPath id="${id}"><rect x="70" y="14" width="200" height="132"/></clipPath></defs>
      <g clip-path="url(#${id})">${outdoor(kind, { gy: 126, child: kid })}</g>
      <rect class="bcu-kayu" x="167" y="14" width="6" height="132"/><rect class="bcu-kayu" x="70" y="77" width="200" height="6"/>
      <rect class="bcu-bingkai" x="70" y="14" width="200" height="132"/>
      <rect class="paper" x="58" y="146" width="224" height="10" rx="2"/>
      <path class="ink" d="M44 8h252"/>
      <path class="dye" d="M52 8h30q-8 44 2 86q-8 30 -4 52h-28z"/><path class="dye" d="M288 8h-30q8 44 -2 86q8 30 4 52h28z"/>
      ${kind === 'ribut' && child !== false ? S.PERSON(316, 168, 0.5, { hair }) : ''}`;
  }
  const LANGIT = {
    cerah: 'matahari bersinar dan langit biru', mendung: 'awan gelap menutup matahari', hujan: 'hujan turun',
    lebat: 'banyak hujan turun', ribut: 'banyak hujan turun, ada kilat, dan angin meniup pokok',
    berangin: 'angin bertiup kuat dan daun terbang', kosong: 'ada sebatang pokok',
  };
  const ORANG = {
    cerah: (n) => `${n} memakai topi dan memegang botol air.`, mendung: (n) => `${n} memegang payung yang tertutup.`,
    hujan: (n) => `${n} berjalan di bawah payung.`, berangin: (n) => `Angin meniup topi ${n}.`, ribut: (n) => `${n} berdiri di dalam rumah.`,
  };
  const altWin = (kind, who, child) => `Di luar tingkap, ${LANGIT[kind]}. ${child !== false && ORANG[kind] ? ORANG[kind](who) : ''}`.trim();
  const winSvg = (kind, who, child) => `<svg class="pic-svg bcu-win" viewBox="0 0 340 172" role="img" aria-label="${esc(altWin(kind, who, child))}">${tingkap(kind, who, child)}</svg>`;
  const tileSvg = (kind, who, child) => {
    const kid = child !== false && PROPS[kind] ? { x: 218, y: 141, s: 0.66, hair: HAIR[who], props: PROPS[kind] } : null;
    return `<svg class="pic-svg bcu-tile" viewBox="70 14 200 132" aria-hidden="true">${outdoor(kind, { gy: 126, child: kid })}</svg>`;
  };

  /* Chip icons */
  const wIcon = (c) => {
    let s = '';
    if (c === 'cerah') s = matahari(22, 16, 7, 3, 5);
    else if (c === 'mendung') s = awan(22, 23, 0.42, 'bcu-awan2');
    else if (c === 'hujan') s = '<path class="bcu-titis" d="M15 21l-2 7M23 21l-2 7M31 21l-2 7"/>' + awan(22, 15, 0.36, 'bcu-awan2');
    else if (c === 'ribut') s = awan(22, 14, 0.36, 'bcu-awan3') + kilat(25, 13, 0.32);
    else if (c === 'berangin') s = angin(3, 11, 30, 4) + angin(9, 20, 32, 4) + angin(3, 29, 24, 4);
    return `<svg class="pic-svg" viewBox="0 0 44 32" aria-hidden="true">${s}</svg>`;
  };
  const IICON = {
    payung: '<path class="ink" d="M0 -16v-3M0 -2v16q0 4 -4 4"/><path class="bcu-payung" d="M-18 -2a18 14 0 0 1 36 0q-4.5 -4 -9 0q-4.5 -4 -9 0q-4.5 -4 -9 0q-4.5 -4 -9 0z"/>',
    baju: '<path class="bcu-baju" d="M-10 -12h20l6 30h-32z"/><path class="ink" d="M0 -12v30"/><path class="bcu-baju" d="M-11 -10a11 12 0 0 1 22 0h-4a7 8 0 0 0 -14 0z"/>',
    topi: '<path class="bcu-topi" d="M-15 6q0 -20 15 -20q15 0 15 20z"/><path class="bcu-topi" d="M11 3h11q3 0 1 5h-12z"/>',
    botol: '<rect class="bcu-botol" x="-8" y="-11" width="16" height="28" rx="5"/><rect class="dye" x="-5" y="-17" width="10" height="7" rx="2"/>',
  };
  const iIcon = (it) => `<svg class="pic-svg" viewBox="-22 -22 44 44" aria-hidden="true">${IICON[it]}</svg>`;

  /* =========================================================
     Words for the weather
     ========================================================= */
  const AYAT = {
    cerah: ['Hari ini cuaca cerah. Matahari bersinar dan langit biru.', 'Today the weather is fine. The sun shines and the sky is blue.'],
    mendung: ['Hari ini langit mendung. Awan gelap menutup matahari.', 'Today the sky is overcast. Dark clouds cover the sun.'],
    hujan: ['Hari ini hujan. Air hujan turun dari langit.', 'Today it is raining. Rain falls from the sky.'],
    ribut: ['Ada ribut. Hujan turun dengan lebat. Ada kilat dan guruh.', 'There is a storm. Heavy rain falls. There is lightning and thunder.'],
    berangin: ['Hari ini cuaca berangin. Angin bertiup kuat.', 'Today it is windy. The wind blows hard.'],
  };
  const BUAT = {
    cerah: (n) => [`${n} bermain di luar. Dia memakai topi kerana cuaca panas.`, `${n} plays outside, in a cap because it is hot.`],
    mendung: (n) => [`${n} membawa payung kerana hujan mungkin turun.`, `${n} takes an umbrella because it may rain.`],
    hujan: (n) => [`${n} berjalan di bawah payung supaya tidak basah.`, `${n} walks under an umbrella to stay dry.`],
    ribut: (n) => [`${n} tinggal di dalam rumah. Dia tidak bermain di luar.`, `${n} stays indoors and does not play outside.`],
    berangin: (n) => [`Angin meniup topi ${n}. Topi itu terbang.`, `The wind blows ${n}’s cap away.`],
  };

  /* =========================================================
     bcu-tingkap: a window on the weather
     cfg: kinds (which weathers to offer, all five by default), who (Ali), explore (tap every
          kind; marked once all are seen), target (task: pick the weather the ask describes,
          marked on Check; wrong { kind: message }), free (Play), static with cuaca (one window;
          child: false hides the child) or tiles (a row of labelled pictures; labels: true).
     ========================================================= */
  S.widget('bcu-tingkap', (host, cfg, ctx) => {
    ctx = ctx || {};
    const who = cfg.who || 'Ali';
    const kinds = (cfg.kinds || KINDS).filter((x) => AYAT[x]);
    const w = el('div', 'bcu');
    if (cfg.static) {
      if (cfg.tiles) {
        const list = cfg.tiles.filter((x) => LANGIT[x]);
        w.innerHTML = `<div class="bcu-tiles c${list.length}" role="img" aria-label="${esc(cfg.alt || list.join(', '))}">${list.map((c) => `<div class="bcu-tilec">${tileSvg(c, who, cfg.child)}${cfg.labels ? `<b>${c}</b>` : ''}</div>`).join('')}</div>`;
      } else w.innerHTML = `<div class="bcu-pic">${winSvg(cfg.cuaca || 'cerah', who, cfg.child)}</div>`;
      host.appendChild(w);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const free = !!(ctx.free || cfg.free);
    const target = !free && cfg.target;
    const mode = free ? 'free' : target ? 'task' : 'explore';
    const seen = new Set();
    let cur = free ? (cfg.start || 'cerah') : null, mark = null, locked = false, justDone = false;
    const changed = () => { if (ctx.changed) ctx.changed(); };
    w.innerHTML = `<div class="bcu-pic"></div><div class="bcu-chips n${kinds.length}" style="--n:${kinds.length}" role="group" aria-label="Cuaca">${kinds.map((c) => `<button type="button" class="bcu-chip" data-c="${c}" aria-pressed="false">${wIcon(c)}<span>${c}</span></button>`).join('')}</div><div class="bcu-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const picEl = w.querySelector('.bcu-pic'), lineEl = w.querySelector('.bcu-line'), chips = [...w.querySelectorAll('.bcu-chip')];
    function words() {
      if (mode === 'free') { const b = BUAT[cur](who); return [`${AYAT[cur][0]} ${b[0]}`, `${AYAT[cur][1]} ${b[1]}`]; }
      if (mode === 'explore') {
        if (!cur) return ['Tekan setiap cuaca.', 'Tap each kind of weather.'];
        if (justDone) return [`${AYAT[cur][0]} Kamu sudah melihat semua cuaca.`, `${AYAT[cur][1]} You have seen every kind.`];
        const left = kinds.length - seen.size;
        return left ? [AYAT[cur][0], `${AYAT[cur][1]} ${left} more to see.`] : AYAT[cur];
      }
      if (!cur) return ['Tekan cuaca yang sama dengan ayat itu.', 'Tap the weather that matches the words.'];
      if (mark === 'right') return AYAT[cur];
      return [`Kamu memilih ${k(cur)}. Lihat gambar. Adakah gambar ini sama dengan ayat itu?`, `You chose ${cur}. Look at the picture. Does it match the words? Press Check when you are ready.`];
    }
    function paint() {
      picEl.innerHTML = winSvg(cur || 'kosong', who);
      chips.forEach((b) => {
        const c = b.dataset.c, on = c === cur;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('seen', mode === 'explore' && seen.has(c));
        b.classList.toggle('right', on && mark === 'right');
        b.classList.toggle('wrong', on && mark === 'wrong');
        b.disabled = locked;
      });
      const [ms, en] = words();
      lineEl.innerHTML = g(ms, en);
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.bcu-chip'); if (!b || locked) return;
      cur = b.dataset.c; mark = null;
      const before = seen.size; seen.add(cur);
      justDone = mode === 'explore' && before < kinds.length && seen.size === kinds.length;
      S.sfx('tap'); paint(); changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    paint();
    return {
      speak: () => plain(words()[0]) + ' ' + kinds.join(', '),
      ready: () => (mode === 'explore' ? seen.size >= kinds.length : mode === 'task' ? cur != null : true),
      check() {
        if (mode !== 'task') return { ok: true };
        if (cur === target) { mark = 'right'; paint(); return { ok: true }; }
        mark = 'wrong'; paint();
        return { ok: false, msg: (cfg.wrong && cfg.wrong[cur]) || g(`Gambar ini menunjukkan cuaca ${cur}. Baca ayat itu sekali lagi.`, `This picture shows ${EN[cur]} weather. Read the words again.`) };
      },
      retry() { if (mode === 'task') { cur = null; mark = null; paint(); changed(); } },
      reveal() {
        if (mode === 'task') { cur = target; mark = 'right'; }
        else if (mode === 'explore') { kinds.forEach((c) => seen.add(c)); cur = kinds[kinds.length - 1]; justDone = true; }
        paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     bcu-bawa: get Ali ready for the weather
     cfg: cuaca ('cerah' | 'mendung' | 'hujan'), who (Ali), explore (tap every thing to see its
          name and use; marked once all are seen), free (Play: choose the weather too, and the
          line answers at once). Otherwise a task, marked on Check: everything the weather needs,
          and nothing that does not suit it.
     ========================================================= */
  const ITEMS = ['payung', 'baju', 'topi', 'botol'];
  const NAMA = { payung: 'payung', baju: 'baju hujan', topi: 'topi', botol: 'botol air' };
  const IEN = { payung: 'umbrella', baju: 'raincoat', topi: 'cap', botol: 'water bottle' };
  const KATA = { payung: ['membawa', 'takes'], baju: ['memakai', 'wears'], topi: ['memakai', 'wears'], botol: ['membawa', 'takes'] };
  const FAKTA = {
    payung: ['Ini payung. Payung menjaga kita supaya tidak basah apabila hujan.', 'This is an umbrella. It keeps us dry when it rains.'],
    baju: ['Ini baju hujan. Kita memakai baju hujan supaya badan tidak basah.', 'This is a raincoat. We wear it so our body stays dry.'],
    topi: ['Ini topi. Topi menjaga kepala kita daripada panas matahari.', 'This is a cap. It keeps the hot sun off our head.'],
    botol: ['Ini botol air. Kita minum air supaya tidak dahaga.', 'This is a water bottle. We drink water so we are not thirsty.'],
  };
  const SEDIA = {
    cerah: { need: [['topi'], ['botol']], bad: ['baju'], ms: 'cuaca cerah dan panas', en: 'fine and hot' },
    mendung: { need: [['payung', 'baju']], bad: [], ms: 'langit mendung', en: 'overcast' },
    hujan: { need: [['payung', 'baju']], bad: [], ms: 'hujan turun', en: 'raining' },
  };
  /** Why a thing suits the weather, or not: [ms, en]. */
  function sebab(kind, it, n) {
    const T = {
      cerah: {
        topi: [`Topi sesuai. Topi menjaga kepala ${n} daripada panas matahari.`, `A cap suits a hot day. It keeps the sun off ${n}’s head.`],
        botol: [`Botol air sesuai. Cuaca panas, jadi ${n} perlu minum air.`, `A water bottle suits a hot day. ${n} needs to drink water.`],
        payung: [`Payung boleh juga menjaga ${n} daripada panas matahari.`, `An umbrella can also keep the hot sun off ${n}.`],
        baju: [`Baju hujan tidak sesuai. Tiada hujan hari ini, dan ${n} berasa sangat panas.`, `A raincoat does not suit today. There is no rain, and ${n} feels very hot.`],
      },
      hujan: {
        payung: [`Payung sesuai. Payung menjaga ${n} supaya tidak basah.`, `An umbrella suits the rain. It keeps ${n} dry.`],
        baju: [`Baju hujan sesuai. Badan ${n} tidak basah.`, `A raincoat suits the rain. ${n}’s body stays dry.`],
        topi: [`Topi tidak menjaga badan ${n} daripada hujan.`, `A cap does not keep ${n}’s body out of the rain.`],
        botol: [`${n} boleh membawa botol air, tetapi botol air tidak menjaga ${n} daripada hujan.`, `${n} may take a water bottle, but it does not keep the rain off.`],
      },
      mendung: {
        payung: ['Payung sesuai. Langit mendung, jadi hujan mungkin turun.', 'An umbrella suits today. The sky is overcast, so it may rain.'],
        baju: ['Baju hujan sesuai. Langit mendung, jadi hujan mungkin turun.', 'A raincoat suits today. The sky is overcast, so it may rain.'],
        topi: [`Matahari tidak bersinar. Topi tidak menjaga ${n} daripada hujan.`, `The sun is not shining. A cap does not keep the rain off ${n}.`],
        botol: [`${n} boleh membawa botol air, tetapi botol air tidak menjaga ${n} daripada hujan.`, `${n} may take a water bottle, but it does not keep the rain off.`],
      },
    };
    return T[kind][it];
  }
  function missMsg(kind, grp, n) {
    if (kind === 'cerah' && grp[0] === 'topi') return [`Apakah yang menjaga kepala ${n} daripada panas matahari?`, `What keeps the sun off ${n}’s head?`];
    if (kind === 'cerah') return [`Cuaca panas. Apakah yang ${n} perlu bawa untuk minum?`, `It is hot. What does ${n} need to take to drink?`];
    if (kind === 'mendung') return [`Awan gelap ada di langit. Apakah yang menjaga ${n} supaya tidak basah jika hujan turun?`, `There are dark clouds. What keeps ${n} dry if it rains?`];
    return [`Hujan turun. Apakah yang menjaga ${n} supaya tidak basah?`, `It is raining. What keeps ${n} dry?`];
  }
  /** One sentence for what Ali wears and takes. */
  function ringkas(on, n) {
    const wear = ['baju', 'topi'].filter((x) => on.has(x)), take = ['payung', 'botol'].filter((x) => on.has(x));
    const ms = `${n}${wear.length ? ' memakai ' + wear.map((x) => NAMA[x]).join(' dan ') : ''}${wear.length && take.length ? ' dan' : ''}${take.length ? ' membawa ' + take.map((x) => NAMA[x]).join(' dan ') : ''}.`;
    const en = `${n}${wear.length ? ' wears a ' + wear.map((x) => IEN[x]).join(' and a ') : ''}${wear.length && take.length ? ' and' : ''}${take.length ? ' takes a ' + take.map((x) => IEN[x]).join(' and a ') : ''}.`;
    return [ms, en];
  }
  const ready4 = (kind, on) => { const r = SEDIA[kind]; return r.need.every((grp) => grp.some((x) => on.has(x))) && !r.bad.some((x) => on.has(x)); };
  function bawaSvg(kind, on, who, plainKid) {
    const props = { payung: on.has('payung'), baju: on.has('baju'), topi: on.has('topi'), botol: on.has('botol') };
    props.peluh = !plainKid && kind === 'cerah' && (props.baju || !props.topi);
    props.basah = !plainKid && kind === 'hujan' && !props.payung && !props.baju;
    return outdoor(kind, { gy: 150, wide: true, tx: 70, sun: [64, 36], child: { x: 204, y: 160, s: 1, hair: HAIR[who], props } });
  }
  S.widget('bcu-bawa', (host, cfg, ctx) => {
    ctx = ctx || {};
    const who = cfg.who || 'Ali';
    const free = !!(ctx.free || cfg.free);
    const mode = free ? 'free' : cfg.explore ? 'explore' : 'task';
    let kind = SEDIA[cfg.cuaca] ? cfg.cuaca : 'cerah';
    const on = new Set(), seen = new Set();
    let last = null, said = null, marks = {}, locked = false, justDone = false;
    const changed = () => { if (ctx.changed) ctx.changed(); };
    const chip = (attr, val, icon, label) => `<button type="button" class="bcu-chip" data-${attr}="${val}" aria-pressed="false">${icon}<span>${label}</span></button>`;
    const w = el('div', 'bcu');
    w.innerHTML = '<div class="bcu-pic"></div>'
      + (mode === 'free' ? `<div class="bcu-lab">Cuaca</div><div class="bcu-chips" style="--n:3">${Object.keys(SEDIA).map((c) => chip('c', c, wIcon(c), c)).join('')}</div><div class="bcu-lab">Pakai dan bawa</div>` : '')
      + `<div class="bcu-chips" style="--n:4">${ITEMS.map((it) => chip('i', it, iIcon(it), NAMA[it])).join('')}</div><div class="bcu-line" aria-live="polite"></div>`;
    host.appendChild(w);
    const picEl = w.querySelector('.bcu-pic'), lineEl = w.querySelector('.bcu-line');
    const iChips = [...w.querySelectorAll('[data-i]')], cChips = [...w.querySelectorAll('[data-c]')];
    function words() {
      if (mode === 'explore') {
        if (!last) return ['Tekan setiap benda.', 'Tap each thing.'];
        if (justDone) return [`${FAKTA[last][0]} Kamu sudah melihat semua benda.`, `${FAKTA[last][1]} You have seen every thing.`];
        return FAKTA[last];
      }
      if (said) return said;
      if (mode === 'free') return [`Hari ini ${SEDIA[kind].ms}. Pilih apa yang ${who} pakai dan bawa.`, `Today it is ${SEDIA[kind].en}. Choose what ${who} wears and takes.`];
      return [`Hari ini ${SEDIA[kind].ms}. Tekan benda yang ${who} perlu.`, `Today it is ${SEDIA[kind].en}. Tap the things ${who} needs.`];
    }
    function paint() {
      if (mode === 'explore') {
        const show = new Set(last ? [last] : []);
        picEl.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(last ? `${who} dengan ${NAMA[last]}.` : `${who} di luar rumah.`)}">${bawaSvg(last === 'payung' || last === 'baju' ? 'hujan' : 'cerah', show, who, true)}</svg>`;
      } else {
        picEl.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(`${SEDIA[kind].ms}. ${on.size ? ringkas(on, who)[0] : `${who} belum memakai atau membawa sesuatu.`}`)}">${bawaSvg(kind, on, who)}</svg>`;
      }
      iChips.forEach((b) => {
        const it = b.dataset.i, pressed = mode === 'explore' ? it === last : on.has(it);
        b.setAttribute('aria-pressed', String(pressed));
        b.classList.toggle('seen', mode === 'explore' && seen.has(it));
        b.classList.toggle('right', marks[it] === 'right');
        b.classList.toggle('wrong', marks[it] === 'wrong');
        b.disabled = locked;
      });
      cChips.forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.c === kind)); b.disabled = locked; });
      const [ms, en] = words();
      lineEl.innerHTML = g(ms, en);
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('[data-c]'), b = ev.target.closest('[data-i]');
      if (!c && !b) return;
      marks = {};
      if (c) {
        kind = c.dataset.c;
        const bad = SEDIA[kind].bad.find((x) => on.has(x));
        const more = bad ? sebab(kind, bad, who) : ready4(kind, on) ? [`${who} sudah bersedia untuk keluar.`, `${who} is ready to go out.`] : [`Pilih apa yang ${who} pakai dan bawa.`, `Choose what ${who} wears and takes.`];
        said = [`Hari ini ${SEDIA[kind].ms}. ${more[0]}`, `Today it is ${SEDIA[kind].en}. ${more[1]}`];
      } else if (mode === 'explore') {
        last = b.dataset.i;
        const before = seen.size; seen.add(last);
        justDone = before < ITEMS.length && seen.size === ITEMS.length;
      } else {
        const it = b.dataset.i;
        if (on.has(it)) { on.delete(it); said = [`${who} tidak ${KATA[it][0]} ${NAMA[it]}.`, `${who} no longer ${KATA[it][1]} the ${IEN[it]}.`]; }
        else { on.add(it); said = sebab(kind, it, who).slice(); }
        if (mode === 'free' && ready4(kind, on)) said = [`${said[0]} ${who} sudah bersedia untuk keluar.`, `${said[1]} ${who} is ready to go out.`];
      }
      S.sfx('tap'); paint(); changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    paint();
    return {
      speak: () => plain(words()[0]) + ' ' + ITEMS.map((x) => NAMA[x]).join(', '),
      ready: () => (mode === 'explore' ? seen.size >= ITEMS.length : mode === 'task' ? on.size > 0 : true),
      check() {
        if (mode !== 'task') return { ok: true };
        const rule = SEDIA[kind];
        const bad = [...on].filter((x) => rule.bad.includes(x));
        if (bad.length) { marks = { [bad[0]]: 'wrong' }; said = null; paint(); const r = sebab(kind, bad[0], who); return { ok: false, msg: g(r[0], r[1]) }; }
        const miss = rule.need.find((grp) => !grp.some((x) => on.has(x)));
        if (miss) { said = null; paint(); const r = missMsg(kind, miss, who); return { ok: false, msg: g(r[0], r[1]) }; }
        marks = {}; on.forEach((x) => { marks[x] = 'right'; });
        const r = ringkas(on, who);
        said = [`${r[0]} ${who} sudah bersedia.`, `${r[1]} ${who} is ready.`];
        paint();
        return { ok: true };
      },
      retry() { Object.keys(marks).forEach((x) => { if (marks[x] === 'wrong') on.delete(x); }); marks = {}; said = null; paint(); changed(); },
      reveal() {
        if (mode === 'explore') { ITEMS.forEach((x) => seen.add(x)); last = ITEMS[ITEMS.length - 1]; justDone = true; paint(); return; }
        if (mode !== 'task') return;
        on.clear(); SEDIA[kind].need.forEach((grp) => on.add(grp[0]));
        marks = {}; on.forEach((x) => { marks[x] = 'right'; });
        const r = ringkas(on, who);
        said = [`Inilah satu cara. ${r[0]}`, `Here is one way. ${r[1]}`];
        paint();
      },
      lock(v) { locked = !!v; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     Scenes
     ========================================================= */
  const PANAS = `<rect class="bcu-l-cerah" x="0" y="0" width="340" height="150"/>${matahari(168, 38, 20, 6, 10)}
    <rect class="bcu-pasir" x="0" y="150" width="340" height="22"/><path class="ground" d="M0 150H340"/>
    <path class="ink" d="M42 150V82M64 150V82M42 132h22M42 114h22M42 96h22"/>
    <path class="dye" d="M38 78h30v8h-30z"/><path class="dye" d="M66 80q42 12 72 64l-9 6q-28 -50 -63 -60z"/>
    ${pokok(300, 150, 'cerah')}${orang(212, 156, 1, { botol: true, peluh: true })}
    <path class="bcu-sinar" d="M246 70q4 -6 0 -12q-4 -6 0 -12M258 82q4 -6 0 -12q-4 -6 0 -12" opacity=".7"/>`;
  const DALAM = `<rect class="bcu-dinding" x="0" y="0" width="340" height="172"/>
    <rect class="bcu-l-ribut" x="24" y="18" width="128" height="100"/>
    ${titis(30, 148, 44, 116, 18, 12, 'bcu-titis2', 11)}${awan(64, 40, 0.5, 'bcu-awan3')}${awan(118, 36, 0.55, 'bcu-awan3')}${kilat(102, 44, 0.62)}
    <rect class="bcu-kayu" x="85" y="18" width="5" height="100"/><rect class="bcu-kayu" x="24" y="65" width="128" height="5"/>
    <rect class="bcu-bingkai" x="24" y="18" width="128" height="100"/><rect class="paper" x="16" y="118" width="144" height="8" rx="2"/>
    <path class="ground" d="M0 162H340"/>
    ${S.PERSON(206, 162, 1, { hair: 'long' })}
    <rect class="bcu-meja" x="252" y="118" width="74" height="8" rx="2"/><path class="ink" d="M260 126v36M318 126v36"/>
    <path class="paper" d="M266 118l2 -12h20l2 12zM290 118l2 -12h20l2 12z"/><path class="ink" d="M290 106v12"/>`;
  const PADANG = `<rect class="bcu-l-ribut" x="0" y="0" width="340" height="150"/>
    ${awan(80, 36, 0.8, 'bcu-awan3')}${awan(286, 40, 0.8, 'bcu-awan3')}${awan(184, 30, 0.95, 'bcu-awan3')}${kilat(240, 40, 0.9)}
    <rect class="bcu-rumput" x="0" y="150" width="340" height="22"/><path class="ground" d="M0 150H340"/>
    ${pokok(42, 150, 'ribut')}
    <path class="ink" d="M266 150V100h60V150"/><path class="ink" d="M266 100l12 10h48M278 110v40" opacity=".55"/>
    ${S.PERSON(130, 152, 0.92, { armUp: true })}${S.PERSON(206, 152, 0.92)}<circle class="paper" cx="168" cy="145" r="7"/><path class="ink" d="M163 142l10 6" opacity=".6"/>`;
  const PELANGI = `<rect class="bcu-l-cerah" x="0" y="0" width="340" height="150"/>
    ${[['shu', 112], ['kin', 102], ['ok', 92], ['malay', 82]].map(([c, r]) => `<path class="bcu-pl" style="stroke:var(--${c})" d="M${150 - r} 150A${r} ${r} 0 0 1 ${150 + r} 150"/>`).join('')}
    ${matahari(300, 36, 15)}${awan(258, 52, 0.46, 'bcu-awan')}
    <rect class="bcu-rumput" x="0" y="150" width="340" height="22"/><path class="ground" d="M0 150H340"/>
    <ellipse class="bcu-lopak" cx="110" cy="160" rx="26" ry="4"/><ellipse class="bcu-lopak" cx="200" cy="164" rx="16" ry="3"/>
    ${S.PERSON(298, 154, 0.95, { armUp: true, hair: 'long' })}`;
  const HARI = `<text class="bcu-t" x="170" y="16">hari Sabtu</text>${[['pagi', 'cerah'], ['tengah hari', 'mendung'], ['petang', 'lebat']].map(([lab, c], i) => {
    const x = 4 + i * 113;
    return `<svg x="${x}" y="24" width="106" height="104" viewBox="102 14 136 132">${outdoor(c, { gy: 126, tx: 132, sun: [208, 40] })}</svg><rect class="bcu-bingkai2" x="${x}" y="24" width="106" height="104" rx="3"/><text class="bcu-t" x="${x + 53}" y="152">${lab}</text>`;
  }).join('')}`;
  S.scene('bcu-panas', PANAS);
  S.scene('bcu-dalam', DALAM);
  S.scene('bcu-padang', PADANG);
  S.scene('bcu-pelangi', PELANGI);
  S.scene('bcu-hari', HARI);

  /* ---------- figures and words used by the lessons ---------- */
  const win = (cuaca, o) => Object.assign({ type: 'bcu-tingkap', static: true, cuaca }, o || {});
  const tiles = (list, alt) => ({ type: 'bcu-tingkap', static: true, tiles: list, labels: true, alt });
  const capt = (t) => `<span class="bcu-cap">${t}</span>`;
  const ik = (list) => `<div class="bcu-ik">${list.map((it) => `<span>${iIcon(it)}${NAMA[it]}</span>`).join('')}</div>`;
  const duo = (cols) => box(`<div class="bcu-duo">${cols.map(([h, c, body]) => `<div><b>${h}</b>${tileSvg(c, 'Ali')}${body}</div>`).join('')}</div>`);
  const DUO_BAWA = duo([['hari hujan', 'hujan', ik(['payung', 'baju'])], ['hari panas', 'cerah', ik(['topi', 'botol'])]]);
  const DUO_BUAT = duo([['cuaca cerah', 'cerah', capt('Kita bermain di luar.')], ['hujan lebat', 'lebat', capt('Kita bermain di dalam rumah.')]]);
  const AYAT4 = box(`<div class="bcu-ayat">${['Hari ini cuaca panas.', 'Langit mendung.', 'Hujan turun dengan lebat.', 'Ada kilat dan guruh.'].map((t) => `<div>${t}</div>`).join('')}</div>`);
  const PANAS_PIC = pic('bcu-panas', 'Taman permainan pada waktu tengah hari. Matahari bersinar terang. Ali berpeluh dan memegang botol air.');
  const DALAM_PIC = pic('bcu-dalam', 'Ribut di luar tingkap. Ada kilat dan banyak hujan. Siti berdiri di dalam rumah. Ada buku di atas meja.');
  const PADANG_PIC = pic('bcu-padang', 'Padang sekolah. Langit gelap dan kilat memancar. Ali dan Ravi sedang bermain bola.');
  const PELANGI_PIC = pic('bcu-pelangi', 'Hujan sudah berhenti. Matahari bersinar semula. Ada jalur warna di langit. Siti menunjuk ke langit.');
  const HARI_PIC = pic('bcu-hari', 'Tiga gambar cuaca pada hari Sabtu: pagi, tengah hari dan petang.');
  const END = g('Bagaimanakah ayat berakhir? Lihat hujung ayat kamu.', 'How does a sentence end? Look at the end of your sentence.');
  const WHAT = g('Bagaimanakah cuaca dalam gambar ini?', 'What is the weather like in this picture?');
  const ENG = (w) => g(`${w} ialah perkataan Inggeris. Dalam ayat Melayu, gunakan perkataan Melayu.`, `${w} is an English word. In a Malay sentence, use the Malay word.`);
  const SG = ['Cuaca selalu panas, dan hujan selalu turun.', 'Cuaca selalu sejuk, dan hujan jarang turun.', 'Cuaca selalu mendung, dan matahari jarang bersinar.'];
  const SG_WRONG = {
    1: g('Ingat bagaimana kamu berasa apabila bermain di luar pada waktu tengah hari. Adakah kamu berasa sejuk?', 'Remember how you feel playing outside at midday. Do you feel cold?'),
    2: g('Adakah matahari jarang bersinar di tempat kamu? Ingat hari yang cerah.', 'Does the sun seldom shine where you live? Remember the fine days.'),
  };

  window.Studio.topic({
    id: 'b-cuaca', subject: 'malay', title: 'Cuaca',
    unit: 'Kosa kata',
    blurb: g('Kenali perkataan cuaca dan bercerita tentang cuaca hari ini. Pilih apa yang kamu bawa, dan ketahui cara selamat semasa ribut.',
      'Learn weather words and talk about today’s weather. Choose what to take, and know how to stay safe in a storm.'),
    badge: { name: 'Pakar cuaca', glyph: 'hill' },
    lessons: [
      /* ---------------- 1. today's weather ---------------- */
      {
        id: 'hari-ini', title: 'Cuaca hari ini', mins: 5,
        goal: g('Namakan cuaca: cerah, mendung dan hujan. Jawab soalan Bagaimanakah cuaca hari ini?', 'Name the weather: fine, overcast and rainy. Answer the question How is the weather today?'),
        screens: [
          { type: 'widget', text: g('Setiap pagi, Siti melihat ke luar tingkap.', 'Every morning, Siti looks out of the window.'),
            ask: g('Tekan setiap cuaca. Lihat langit berubah.', 'Tap each kind of weather. Watch the sky change.'),
            widget: { type: 'bcu-tingkap', kinds: ['cerah', 'mendung', 'hujan'], explore: true },
            why: g('Cuaca boleh cerah, mendung atau hujan. Siti melihat langit untuk mengetahui cuaca.', 'The weather can be fine, overcast or rainy. Siti looks at the sky to know the weather.') },
          { type: 'say', title: 'Cuaca',
            text: g(`Kita melihat langit untuk mengetahui ${term('cuaca')}. Cuaca boleh ${term('cerah')}, ${term('mendung')} atau ${term('hujan')}.`, 'We look at the sky to know the weather. It can be fine, overcast or rainy.'),
            fig: tiles(['cerah', 'mendung', 'hujan'], 'Tiga gambar: cerah, mendung dan hujan.') },
          { type: 'choice', fig: win('cerah'), ask: WHAT,
            options: ['cerah', 'mendung', 'hujan'], answer: 0, cols: true,
            wrong: { 1: g('Mendung bermaksud awan gelap menutup matahari. Adakah awan menutup matahari dalam gambar ini?', 'Overcast means dark clouds cover the sun. Do clouds cover the sun in this picture?'),
              2: g('Adakah air turun dari langit? Lihat sekali lagi.', 'Is water falling from the sky? Look again.') },
            hint: g('Lihat matahari dan warna langit.', 'Look at the sun and the colour of the sky.'),
            why: g('Cuaca cerah. Matahari bersinar dan langit biru.', 'The weather is fine. The sun shines and the sky is blue.') },
          { type: 'fill', template: '{0} bersinar pada hari yang cerah.', bank: ['Matahari', 'Awan', 'Sun'], answers: ['Matahari'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { Awan: g('Awan tidak bersinar. Pada hari mendung, awan menutup matahari.', 'Clouds do not shine. On an overcast day, clouds cover the sun.'),
              Sun: ENG('Sun') },
            hint: g('Apakah benda yang bulat dan panas di langit?', 'What is the round, hot thing in the sky?'),
            why: g(`${term('Matahari')} bersinar di ${term('langit')}. ${term('Awan')} berwarna putih atau kelabu.`, 'The sun shines in the sky. Clouds are white or grey.') },
          { type: 'widget', text: g('Cikgu bercerita tentang cuaca pagi tadi.', 'The teacher talks about the weather this morning.'),
            ask: g('Cikgu berkata, “Langit gelap. Awan hitam menutup matahari. Hujan belum turun.” Pilih cuaca itu.', 'The teacher says, “The sky is dark. Black clouds cover the sun. The rain has not come yet.” Choose that weather.'),
            widget: { type: 'bcu-tingkap', kinds: ['cerah', 'mendung', 'hujan'], target: 'mendung',
              wrong: { cerah: g('Pada hari cerah, matahari bersinar. Cikgu kata awan hitam menutup matahari.', 'On a fine day the sun shines. The teacher says black clouds cover the sun.'),
                hujan: g('Cikgu kata hujan belum turun. Lihat gambar kamu. Adakah hujan turun?', 'The teacher says the rain has not come yet. Look at your picture. Is it raining?') } },
            hint: g('Baca ayat cikgu satu demi satu. Cari gambar yang sama.', 'Read the teacher’s sentences one by one. Find the picture that matches.'),
            why: g('Langit mendung. Awan gelap menutup matahari, tetapi hujan belum turun.', 'The sky is overcast. Dark clouds cover the sun, but it is not raining yet.') },
          { type: 'say', title: 'Panas',
            text: [g(`Apabila matahari bersinar, cuaca ${term('panas')}. Panas ialah kata adjektif. Lawannya ialah sejuk, seperti dalam topik Kata berlawan.`, 'When the sun shines, the weather is hot. Panas is a describing word. Its opposite is sejuk, cold, as in the topic on opposites.'),
              g('Di Singapura, cuaca selalu panas.', 'In Singapore, the weather is often hot.')],
            fig: line(`Hari ini cuaca ${hl('panas')}.`) },
          { type: 'choice', fig: PANAS_PIC,
            ask: g('Ayat manakah yang betul untuk gambar ini?', 'Which sentence is right for this picture?'),
            options: ['Hari ini cuaca panas.', 'Hari ini cuaca sejuk.', 'Hari ini cuaca hot.'], answer: 0,
            wrong: { 1: g('Lihat Ali. Dia berpeluh dan memegang botol air. Adakah Ali berasa sejuk?', 'Look at Ali. He is sweating and holding a water bottle. Does Ali feel cold?'),
              2: ENG('Hot') },
            hint: g('Lihat matahari, dan lihat Ali.', 'Look at the sun, and look at Ali.'),
            why: g('Hari ini cuaca panas. Ali berpeluh kerana matahari bersinar terang.', 'It is hot today. Ali is sweating because the sun is shining brightly.') },
          { type: 'choice', fig: win('hujan'),
            text: g('Ibu bertanya, “Bagaimanakah cuaca hari ini?” Siti melihat ke luar tingkap.', 'Mum asks, “How is the weather today?” Siti looks out of the window.'),
            ask: g('Jawapan manakah yang betul?', 'Which answer is right?'),
            options: ['Hari ini hujan.', 'Hari ini cerah.', 'Hari ini hari Isnin.'], answer: 0,
            wrong: { 1: g('Lihat ke luar tingkap. Adakah matahari bersinar?', 'Look out of the window. Is the sun shining?'),
              2: g('Ayat ini memberitahu nama hari. Ibu bertanya tentang cuaca.', 'This tells the name of the day. Mum is asking about the weather.') },
            hint: g('Ibu bertanya tentang cuaca. Lihat langit dalam gambar.', 'Mum asks about the weather. Look at the sky in the picture.'),
            why: g('Hari ini hujan. Ibu bertanya tentang cuaca, jadi Siti menjawab dengan perkataan cuaca.', 'It is raining today. Mum asks about the weather, so Siti answers with a weather word.') },
          { type: 'write', fig: win('mendung'),
            ask: g('Bagaimanakah cuaca dalam gambar ini? Jawab dengan satu ayat.', 'What is the weather like in this picture? Answer with one sentence.'),
            min: 3, need: ['mendung'],
            needMsg: g('Lihat langit sekali lagi. Gunakan perkataan cuaca yang betul.', 'Look at the sky again. Use the right weather word.'),
            endMsg: END, example: 'Hari ini langit mendung.',
            hint: g('Mulakan dengan Hari ini. Kemudian tulis tentang langit.', 'Start with Hari ini. Then write about the sky.'),
            why: g('Hari ini langit mendung. Awan gelap menutup matahari.', 'Today the sky is overcast. Dark clouds cover the sun.') },
        ],
        takeaways: [
          g('Kita melihat langit untuk mengetahui cuaca: cerah, mendung atau hujan.', 'We look at the sky to know the weather: fine, overcast or rainy.'),
          g('Pada hari cerah, matahari bersinar dan cuaca panas. Pada hari mendung, awan gelap menutup matahari.', 'On a fine day the sun shines and it is hot. On an overcast day, dark clouds cover the sun.'),
          g('Bagaimanakah cuaca hari ini? Kita menjawab: Cuaca hari ini cerah.', 'How is the weather today? We answer: The weather today is fine.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara cerah dengan mendung?', 'In your own words: what is the difference between fine and overcast?'),
          ref: g('Pada hari cerah, matahari bersinar dan langit biru. Pada hari mendung, awan gelap menutup matahari.', 'On a fine day the sun shines and the sky is blue. On an overcast day, dark clouds cover the sun.') },
      },
      /* ---------------- 2. rain and storms ---------------- */
      {
        id: 'ribut', title: 'Hujan dan ribut', mins: 5,
        goal: g('Namakan hujan lebat, angin, ribut, kilat, guruh dan pelangi. Ketahui cara selamat semasa ribut.', 'Name heavy rain, wind, storms, lightning, thunder and rainbows. Know how to stay safe in a storm.'),
        screens: [
          { type: 'widget', text: g('Cuaca boleh berubah dengan cepat.', 'The weather can change quickly.'),
            ask: g('Tekan setiap cuaca. Lihat pokok dan langit.', 'Tap each kind of weather. Watch the tree and the sky.'),
            widget: { type: 'bcu-tingkap', kinds: ['hujan', 'berangin', 'ribut'], explore: true },
            why: g('Apabila angin bertiup kuat, cuaca berangin. Ribut membawa hujan lebat, angin yang kuat, kilat dan guruh.', 'When the wind blows hard, it is windy. A storm brings heavy rain, strong wind, lightning and thunder.') },
          { type: 'say', title: 'Hujan lebat dan ribut',
            text: [g(`Apabila banyak hujan turun, kita kata ${term('hujan lebat')}.`, 'When a lot of rain falls, we say heavy rain.'),
              g(`Apabila ${term('angin')} bertiup kuat, cuaca ${term('berangin')}. ${term('Ribut')} ialah hujan lebat dengan angin yang sangat kuat.`, 'When the wind blows hard, it is windy. A storm is heavy rain with very strong wind.')],
            fig: tiles(['hujan', 'berangin', 'ribut'], 'Tiga gambar: hujan, berangin dan ribut.') },
          { type: 'choice', fig: win('berangin'), ask: WHAT,
            options: ['berangin', 'ribut', 'hujan'], answer: 0, cols: true,
            wrong: { 1: g('Semasa ribut, hujan turun dengan lebat. Adakah hujan turun dalam gambar ini?', 'In a storm, heavy rain falls. Is it raining in this picture?'),
              2: g('Adakah air turun dari langit? Lihat pokok dan topi Ali.', 'Is water falling from the sky? Look at the tree and Ali’s cap.') },
            hint: g('Lihat pokok, daun dan topi Ali.', 'Look at the tree, the leaves and Ali’s cap.'),
            why: g('Cuaca berangin. Angin bertiup kuat, dan angin meniup topi Ali.', 'It is windy. The wind blows hard and blows Ali’s cap away.') },
          { type: 'fill', fig: win('ribut', { child: false }),
            template: 'Kita melihat {0} di langit. Kita mendengar bunyi {1}.', bank: ['kilat', 'guruh', 'pelangi'], answers: ['kilat', 'guruh'],
            ask: g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gaps.'),
            wrong: { guruh: g('Guruh ialah bunyi. Kita mendengar guruh dengan telinga, tetapi kita tidak dapat melihatnya.', 'Thunder is a sound. We hear it with our ears, but we cannot see it.'),
              kilat: g('Kilat ialah cahaya yang kita lihat. Bunyi yang kita dengar ada nama lain.', 'Lightning is the light we see. The sound we hear has another name.'),
              pelangi: g('Lihat gambar. Adakah ada pelangi semasa ribut?', 'Look at the picture. Is there a rainbow in a storm?') },
            hint: g('Mata untuk melihat. Telinga untuk mendengar.', 'Eyes are for seeing. Ears are for hearing.'),
            why: g(`Kita melihat ${term('kilat')} di langit. Kita mendengar bunyi ${term('guruh')}.`, 'We see lightning in the sky. We hear the sound of thunder.') },
          { type: 'say', title: 'Selamat semasa ribut', fig: DALAM_PIC,
            text: [g('Semasa ribut, kita tinggal di dalam rumah.', 'In a storm, we stay indoors.'),
              g('Jangan bermain di padang semasa ada kilat, seperti papan tanda dalam topik Tolong, sila dan jangan.', 'Do not play on the field when there is lightning, like the signs in the topic on tolong, sila and jangan.')] },
          { type: 'choice', fig: PADANG_PIC,
            text: g('Ali dan Ravi bermain bola di padang. Kilat memancar di langit.', 'Ali and Ravi are playing football on the field. Lightning flashes in the sky.'),
            ask: g('Apakah yang patut mereka lakukan?', 'What should they do?'),
            options: ['Mereka masuk ke dalam kelas.', 'Mereka terus bermain bola.', 'Mereka berdiri di bawah pokok.'], answer: 0,
            wrong: { 1: g('Kilat sangat berbahaya. Adakah selamat bermain di padang semasa ada kilat?', 'Lightning is very dangerous. Is it safe to play on the field when there is lightning?'),
              2: g('Pokok yang tinggi tidak selamat semasa ada kilat. Kilat boleh menyambar pokok yang tinggi.', 'A tall tree is not safe when there is lightning. Lightning can strike tall trees.') },
            hint: g('Di manakah tempat yang selamat semasa ada kilat?', 'Where is a safe place when there is lightning?'),
            why: g('Mereka masuk ke dalam kelas. Semasa ada kilat, kita tidak bermain di padang dan tidak berdiri di bawah pokok.', 'They go into the classroom. When there is lightning, we do not play on the field or stand under a tree.') },
          { type: 'sort', ask: g('Semasa ada kilat, perkara ini selamat atau tidak selamat?', 'When there is lightning, is this safe or not safe?'), bins: ['selamat', 'tidak selamat'],
            items: [['tinggal di dalam rumah', 0], ['bermain di padang', 1], ['berdiri di bawah pokok', 1], ['membaca buku di dalam kelas', 0], ['berenang di kolam renang', 1], ['menunggu di dalam dewan', 0]],
            hint: g('Adakah tempat itu di dalam bangunan, atau di luar?', 'Is the place inside a building, or outside?'),
            why: g('Di dalam rumah, kelas dan dewan, kita selamat. Di padang, di bawah pokok dan di kolam renang, kita tidak selamat semasa ada kilat.', 'Inside a house, a classroom or a hall, we are safe. On the field, under a tree and in a pool, we are not safe when there is lightning.') },
          { type: 'choice', fig: PELANGI_PIC,
            text: g('Hujan sudah berhenti. Matahari bersinar semula.', 'The rain has stopped. The sun shines again.'),
            ask: g('Apakah yang Siti tunjuk di langit?', 'What is Siti pointing at in the sky?'),
            options: ['pelangi', 'kilat', 'guruh'], answer: 0, cols: true,
            wrong: { 1: g('Kilat datang semasa ribut. Hujan sudah berhenti, dan langit cerah.', 'Lightning comes in a storm. The rain has stopped and the sky is clear.'),
              2: g('Guruh ialah bunyi. Kita tidak dapat melihat bunyi.', 'Thunder is a sound. We cannot see a sound.') },
            hint: g('Lihat warna di langit.', 'Look at the colours in the sky.'),
            why: g(`Siti menunjuk ${term('pelangi')}. Kita mungkin melihat pelangi apabila matahari bersinar selepas hujan.`, 'Siti points at a rainbow. We may see a rainbow when the sun shines after rain.') },
          { type: 'write', fig: PADANG_PIC,
            ask: g('Tulis satu papan tanda untuk padang sekolah semasa ada kilat. Mulakan dengan Jangan.', 'Write a sign for the school field for when there is lightning. Start with Jangan.'),
            min: 3, need: ['jangan'],
            needMsg: g('Mulakan papan tanda dengan Jangan.', 'Start the sign with Jangan.'),
            short: g('Tambah perkataan supaya papan tanda itu lengkap.', 'Add words so the sign is whole.'),
            endMsg: END, example: 'Jangan bermain di padang semasa ada kilat.',
            hint: g('Apakah yang murid tidak boleh buat di padang semasa ada kilat?', 'What must pupils not do on the field when there is lightning?'),
            why: g('Papan tanda bermula dengan Jangan dan berakhir dengan noktah, seperti Jangan bermain di padang semasa ada kilat.', 'A sign starts with Jangan and ends with a full stop.') },
        ],
        takeaways: [
          g('Hujan lebat: banyak hujan turun. Ribut: hujan lebat dengan angin yang sangat kuat.', 'Heavy rain: a lot of rain falls. A storm: heavy rain with very strong wind.'),
          g('Kita melihat kilat dan mendengar guruh. Selepas hujan, kita mungkin melihat pelangi.', 'We see lightning and hear thunder. After rain, we may see a rainbow.'),
          g('Semasa ribut, tinggal di dalam rumah. Jangan bermain di padang semasa ada kilat.', 'In a storm, stay indoors. Do not play on the field when there is lightning.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang kamu buat semasa ada kilat dan guruh?', 'In your own words: what do you do when there is lightning and thunder?'),
          ref: g('Saya masuk ke dalam rumah atau ke dalam bangunan. Saya tidak bermain di padang dan tidak berdiri di bawah pokok.', 'I go into a house or a building. I do not play on the field or stand under a tree.') },
      },
      /* ---------------- 3. what we take ---------------- */
      {
        id: 'bawa', title: 'Apa yang kita bawa', mins: 5,
        goal: g('Pilih apa yang kita pakai dan bawa untuk cuaca hari ini.', 'Choose what we wear and take for today’s weather.'),
        screens: [
          { type: 'widget', text: g('Ali mahu keluar rumah. Ada empat benda di tepi pintu.', 'Ali wants to go out. There are four things by the door.'),
            ask: g('Tekan setiap benda untuk melihat namanya.', 'Tap each thing to see its name.'),
            widget: { type: 'bcu-bawa', explore: true },
            why: g('Payung dan baju hujan untuk hari hujan. Topi dan botol air untuk hari panas.', 'Umbrellas and raincoats are for rainy days. Caps and water bottles are for hot days.') },
          { type: 'say', title: 'Memakai dan membawa', fig: DUO_BAWA,
            text: [g(`Apabila hujan, kita membawa ${term('payung')} atau memakai ${term('baju hujan')}.`, 'When it rains, we take an umbrella or wear a raincoat.'),
              g(`Apabila panas, kita memakai ${term('topi')} dan membawa ${term('botol air')}.`, 'When it is hot, we wear a cap and take a water bottle.')] },
          { type: 'choice', fig: win('hujan', { child: false }),
            text: g('Siti mahu pergi ke kedai.', 'Siti wants to go to the shop.'),
            ask: g('Lihat cuaca di luar. Apakah yang Siti patut bawa?', 'Look at the weather outside. What should Siti take?'),
            options: ['payung', 'topi', 'botol air'], answer: 0, cols: true,
            wrong: { 1: g('Topi menjaga kepala daripada panas matahari. Adakah topi menjaga badan Siti supaya tidak basah?', 'A cap keeps the sun off our head. Does a cap keep Siti’s body dry?'),
              2: g('Botol air untuk minum. Adakah botol air menjaga Siti supaya tidak basah?', 'A water bottle is for drinking. Does it keep Siti dry?') },
            hint: g('Lihat apa yang turun dari langit.', 'Look at what is falling from the sky.'),
            why: g('Hujan turun, jadi Siti membawa payung. Payung menjaga kita supaya tidak basah.', 'It is raining, so Siti takes an umbrella. An umbrella keeps us dry.') },
          { type: 'widget', text: g('Hari ini cuaca panas. Ali mahu bermain di taman.', 'It is hot today. Ali wants to play in the park.'),
            ask: g('Tekan benda yang Ali perlu pakai dan bawa.', 'Tap the things Ali needs to wear and take.'),
            widget: { type: 'bcu-bawa', cuaca: 'cerah', who: 'Ali' },
            hint: g('Fikirkan kepala Ali, dan apa yang Ali minum.', 'Think of Ali’s head, and what Ali drinks.'),
            why: g('Ali memakai topi dan membawa botol air. Topi menjaga kepalanya daripada panas, dan Ali minum air supaya tidak dahaga.', 'Ali wears a cap and takes a water bottle. The cap keeps the sun off his head, and he drinks so he is not thirsty.') },
          { type: 'fill', template: 'Saya memakai topi kerana cuaca {0}.', bank: ['panas', 'sejuk', 'hujan'], answers: ['panas'],
            ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            wrong: { sejuk: g('Topi menjaga kepala daripada matahari. Adakah kita berasa sejuk apabila matahari bersinar terang?', 'A cap keeps the sun off our head. Do we feel cold when the sun shines brightly?'),
              hujan: g('Topi tidak menjaga kita daripada hujan. Apakah yang kita bawa apabila hujan?', 'A cap does not keep us out of the rain. What do we take when it rains?') },
            hint: g('Bilakah kita memakai topi?', 'When do we wear a cap?'),
            why: g('Saya memakai topi kerana cuaca panas. Kerana memberi sebabnya, seperti dalam topik Kata hubung.', 'Kerana gives the reason, as in the topic on joining words.') },
          { type: 'sort', ask: g('Hari ini cuaca panas. Siti mahu ke taman. Perkara ini sesuai atau tidak sesuai?', 'It is hot today. Siti wants to go to the park. Does this suit the day or not?'), bins: ['sesuai', 'tidak sesuai'],
            items: [['memakai topi', 0], ['membawa botol air', 0], ['minum banyak air', 0], ['memakai baju hujan', 1], ['memakai baju tebal', 1]],
            hint: g('Adakah perkara ini menjaga Siti daripada panas?', 'Does this keep Siti from getting too hot?'),
            why: g('Topi dan air sesuai untuk hari panas. Baju hujan dan baju tebal membuat Siti berasa lebih panas.', 'A cap and water suit a hot day. A raincoat and thick clothes make Siti feel hotter.') },
          { type: 'say', title: 'Apa yang kita buat', fig: DUO_BUAT,
            text: g('Apabila cuaca cerah, kita boleh bermain di luar. Apabila hujan lebat, kita bermain di dalam rumah.', 'When the weather is fine, we can play outside. When it rains heavily, we play indoors.') },
          { type: 'choice', fig: win('mendung', { child: false }),
            text: g('Pagi ini langit mendung. Ali mahu pergi ke sekolah.', 'This morning the sky is overcast. Ali wants to go to school.'),
            ask: g('Apakah yang Ali patut bawa kerana langit mendung?', 'What should Ali take because the sky is overcast?'),
            options: ['payung', 'topi', 'baju tebal'], answer: 0, cols: true,
            wrong: { 1: g('Topi untuk hari yang panas dan cerah. Adakah matahari bersinar pagi ini?', 'A cap is for a hot, sunny day. Is the sun shining this morning?'),
              2: g('Langit mendung, tetapi cuaca tidak sejuk. Fikirkan apa yang mungkin turun dari awan gelap.', 'The sky is overcast, but it is not cold. Think of what may fall from dark clouds.') },
            hint: g('Apakah yang mungkin berlaku apabila langit mendung?', 'What may happen when the sky is overcast?'),
            why: g('Ali membawa payung. Langit mendung, jadi hujan mungkin turun.', 'Ali takes an umbrella. The sky is overcast, so it may rain.') },
          { type: 'write', fig: win('hujan', { child: false }),
            ask: g('Hari ini hujan. Apakah yang kamu bawa atau pakai? Tulis satu ayat dengan kerana.', 'It is raining today. What do you take or wear? Write one sentence with kerana.'),
            min: 4, need: [['payung', 'baju'], 'kerana'],
            needMsg: g('Tulis apa yang kamu bawa atau pakai untuk hujan, dan gunakan kerana.', 'Write what you take or wear for the rain, and use kerana.'),
            endMsg: END, example: 'Saya membawa payung kerana hari ini hujan.',
            hint: g('Mulakan dengan Saya membawa atau Saya memakai.', 'Start with Saya membawa or Saya memakai.'),
            why: g('Ayat yang baik memberitahu apa yang kita bawa, dan kerana memberitahu sebabnya.', 'A good sentence tells what we take, and kerana tells why.') },
        ],
        takeaways: [
          g('Apabila hujan, kita membawa payung atau memakai baju hujan.', 'When it rains, we take an umbrella or wear a raincoat.'),
          g('Apabila panas, kita memakai topi dan membawa botol air.', 'When it is hot, we wear a cap and take a water bottle.'),
          g('Apabila langit mendung, bawa payung kerana hujan mungkin turun.', 'When the sky is overcast, take an umbrella because it may rain.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang kamu bawa pada hari hujan, dan pada hari panas?', 'In your own words: what do you take on a rainy day, and on a hot day?'),
          ref: g('Pada hari hujan, saya membawa payung atau memakai baju hujan. Pada hari panas, saya memakai topi dan membawa botol air.', 'On a rainy day I take an umbrella or wear a raincoat. On a hot day I wear a cap and take a water bottle.') },
      },
      /* ---------------- 4. telling about the weather ---------------- */
      {
        id: 'cerita', title: 'Bercerita tentang cuaca', mins: 5,
        goal: g('Bina ayat tentang cuaca, dan ceritakan cuaca pada satu hari.', 'Build sentences about the weather, and tell the weather of one day.'),
        screens: [
          { type: 'choice', fig: HARI_PIC,
            text: g('Lihat cuaca pada hari Sabtu.', 'Look at the weather on Saturday.'),
            ask: g('Bagaimanakah cuaca pada waktu petang?', 'What was the weather like in the afternoon?'),
            options: ['hujan', 'cerah', 'mendung'], answer: 0, cols: true,
            wrong: { 1: g('Cerah ialah cuaca pada waktu pagi. Cari gambar petang.', 'Fine is the morning weather. Find the afternoon picture.'),
              2: g('Mendung ialah cuaca pada waktu tengah hari. Cari gambar petang.', 'Overcast is the weather at midday. Find the afternoon picture.') },
            hint: g('Baca perkataan di bawah setiap gambar. Cari petang.', 'Read the word under each picture. Find petang.'),
            why: g('Hujan turun pada waktu petang. Cuaca boleh berubah dalam satu hari.', 'It rained in the afternoon. The weather can change within one day.') },
          { type: 'say', title: 'Ayat tentang cuaca', fig: AYAT4,
            text: g('Kita bercerita tentang cuaca dengan ayat yang pendek. Setiap ayat bermula dengan huruf besar dan berakhir dengan noktah.', 'We tell about the weather in short sentences. Each starts with a capital letter and ends with a full stop.') },
          { type: 'widget', fig: win('lebat', { child: false }),
            ask: g('Lihat gambar. Bina ayat tentang hujan.', 'Look at the picture. Build a sentence about the rain.'),
            widget: { type: 'build', words: ['Hujan', 'turun', 'dengan', 'lebat', '.'], extra: ['rain'],
              wrong: { rain: ENG('Rain') },
              hint: g('Ayat ini bermula dengan perkataan yang ada huruf besar.', 'This sentence starts with the word that has a capital letter.') },
            hint: g('Apakah yang hujan buat? Bagaimanakah hujan itu turun?', 'What does the rain do? How does it fall?'),
            why: g('Hujan turun dengan lebat. Lebat bermaksud banyak hujan turun.', 'Heavy means a lot of rain falls.') },
          { type: 'widget', fig: PADANG_PIC,
            ask: g('Lihat gambar. Bina ayat tentang langit.', 'Look at the picture. Build a sentence about the sky.'),
            widget: { type: 'build', words: ['Ada', 'kilat', 'dan', 'guruh', '.'], alts: [['Ada', 'guruh', 'dan', 'kilat', '.']], extra: ['pelangi'],
              wrong: { pelangi: g('Lihat gambar. Adakah ada pelangi semasa ribut?', 'Look at the picture. Is there a rainbow in a storm?') },
              hint: g('Ayat ini bermula dengan perkataan yang ada huruf besar.', 'This sentence starts with the word that has a capital letter.') },
            hint: g('Apakah yang kita lihat dan dengar semasa ribut?', 'What do we see and hear in a storm?'),
            why: g('Ada kilat dan guruh. Dan menyambung dua perkara.', 'Dan joins two things.') },
          { type: 'choice', text: g('Ravi tinggal di Singapura. Dia bercerita tentang cuaca di Singapura.', 'Ravi lives in Singapore. He talks about the weather in Singapore.'),
            ask: g('Ayat manakah yang benar tentang cuaca di Singapura?', 'Which sentence is true about the weather in Singapore?'),
            options: SG, answer: 0, wrong: SG_WRONG,
            hint: g('Fikirkan cuaca di tempat kamu tinggal.', 'Think of the weather where you live.'),
            why: g('Di Singapura, cuaca selalu panas, dan hujan selalu turun. Kita perlukan topi dan payung.', 'In Singapore it is often hot, and it often rains. We need a cap and an umbrella.') },
          { type: 'fill', fig: HARI_PIC,
            template: 'Cuaca {0} pada waktu pagi. Hujan {1} dengan lebat pada waktu petang.', bank: ['cerah', 'turun', 'sejuk', 'naik'], answers: ['cerah', 'turun'],
            ask: g('Lihat gambar hari Sabtu. Isi tempat kosong.', 'Look at the Saturday picture. Fill in the gaps.'),
            wrong: { sejuk: g('Lihat gambar pagi. Matahari bersinar. Adakah cuaca sejuk?', 'Look at the morning picture. The sun shines. Is it cold?'),
              naik: g('Hujan datang dari langit. Adakah hujan naik ke atas?', 'Rain comes from the sky. Does rain go up?'),
              cerah: g('Cerah ialah perkataan tentang langit. Apakah yang hujan buat?', 'Fine describes the sky. What does rain do?'),
              turun: g('Turun ialah perkara yang hujan buat. Lihat gambar pagi. Bagaimanakah cuacanya?', 'Turun is what rain does. Look at the morning picture. What is the weather like?') },
            hint: g('Lihat gambar pagi dan gambar petang.', 'Look at the morning picture and the afternoon picture.'),
            why: g('Cuaca cerah pada waktu pagi. Hujan turun dengan lebat pada waktu petang.', 'It was fine in the morning. Heavy rain fell in the afternoon.') },
          { type: 'say', title: 'Cerita tentang cuaca', fig: parts([['pagi', 'cerah'], ['tengah hari', 'mendung'], ['petang', 'hujan lebat', true]]),
            text: g('Untuk bercerita tentang cuaca pada satu hari, ikut masa: pagi, tengah hari, kemudian petang, seperti dalam topik Hari, bulan dan waktu.', 'To tell the weather of one day, follow the time: morning, midday, then afternoon, as in the topic on days, months and times.') },
          { type: 'order', ask: g('Susun ayat mengikut masa.', 'Put the sentences in time order.'),
            items: ['Langit cerah pada waktu pagi.', 'Langit mendung pada waktu tengah hari.', 'Hujan turun dengan lebat pada waktu petang.', 'Ada pelangi selepas hujan berhenti.'],
            hint: g('Cari waktu dalam setiap ayat: pagi, tengah hari, petang.', 'Find the time in each sentence: morning, midday, afternoon.'),
            why: g('Pagi, tengah hari, petang, kemudian selepas hujan. Cerita yang baik ikut masa.', 'Morning, midday, afternoon, then after the rain. A good story follows the time.') },
          { type: 'write',
            ask: g('Bagaimanakah cuaca hari ini di tempat kamu? Tulis satu ayat.', 'How is the weather today where you are? Write one sentence.'),
            min: 3, need: [['cerah', 'panas', 'mendung', 'hujan', 'ribut', 'berangin', 'lebat', 'sejuk']],
            needMsg: g('Gunakan satu perkataan cuaca, seperti cerah, mendung atau hujan.', 'Use a weather word, such as cerah, mendung or hujan.'),
            endMsg: END, example: 'Cuaca hari ini panas.',
            hint: g('Lihat ke luar tingkap. Mulakan dengan Cuaca hari ini.', 'Look out of the window. Start with Cuaca hari ini.'),
            why: g('Kita menjawab dengan perkataan cuaca, seperti Cuaca hari ini panas.', 'We answer with a weather word.') },
        ],
        takeaways: [
          g('Kita bercerita tentang cuaca dengan ayat yang pendek: Langit mendung. Hujan turun dengan lebat.', 'We tell about the weather in short sentences.'),
          g('Di Singapura, cuaca selalu panas, dan hujan selalu turun.', 'In Singapore it is often hot, and it often rains.'),
          g('Cerita tentang cuaca ikut masa: pagi, tengah hari, kemudian petang.', 'A weather story follows the time: morning, midday, then afternoon.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: ceritakan cuaca hari ini dalam dua ayat.', 'In your own words: tell today’s weather in two sentences.'),
          ref: g('Cuaca cerah pada waktu pagi. Hujan turun dengan lebat pada waktu petang.', 'It was fine in the morning. Heavy rain fell in the afternoon.') },
      },
    ],
    keyIdeas: [
      { id: 'cuaca', text: g('Kita melihat langit untuk mengetahui cuaca: cerah, mendung, hujan, berangin atau ribut.', 'We look at the sky to know the weather: fine, overcast, rainy, windy or stormy.'),
        say: g('Namakan tiga jenis cuaca.', 'Name three kinds of weather.'), fig: tiles(['cerah', 'mendung', 'hujan', 'berangin', 'ribut'], 'Lima gambar: cerah, mendung, hujan, berangin dan ribut.') },
      { id: 'melayu', text: g('Dalam ayat Melayu, gunakan perkataan Melayu: hujan, bukan rain; panas, bukan hot.', 'In a Malay sentence, use the Malay word: hujan, not rain; panas, not hot.'),
        say: g('Apakah perkataan Melayu untuk rain dan hot?', 'What are the Malay words for rain and hot?') },
      { id: 'panas', text: g('Apabila matahari bersinar, cuaca panas. Lawan panas ialah sejuk. Di Singapura, cuaca selalu panas, dan hujan selalu turun.', 'When the sun shines, it is hot. The opposite of hot is cold. In Singapore it is often hot, and it often rains.'),
        say: g('Bagaimanakah cuaca di Singapura?', 'What is the weather like in Singapore?') },
      { id: 'ribut', text: g('Ribut membawa hujan lebat dan angin yang kuat. Kita melihat kilat dan mendengar guruh. Selepas hujan, kita mungkin melihat pelangi.', 'A storm brings heavy rain and strong wind. We see lightning and hear thunder. After rain we may see a rainbow.'),
        say: g('Apakah perbezaan antara kilat dengan guruh?', 'What is the difference between lightning and thunder?'), fig: win('ribut') },
      { id: 'tanya', text: g('Kita bertanya, “Bagaimanakah cuaca hari ini?” Kita menjawab, “Cuaca hari ini cerah.”', 'We ask, “How is the weather today?” We answer, “The weather today is fine.”'),
        say: g('Bagaimanakah cuaca hari ini?', 'How is the weather today?') },
      { id: 'bawa', text: g('Apabila hujan, bawa payung atau pakai baju hujan. Apabila panas, pakai topi dan bawa botol air.', 'When it rains, take an umbrella or wear a raincoat. When it is hot, wear a cap and take a water bottle.'),
        say: g('Apakah yang kamu bawa apabila hujan?', 'What do you take when it rains?'), fig: DUO_BAWA },
      { id: 'selamat', text: g('Semasa ribut, tinggal di dalam rumah. Jangan bermain di padang semasa ada kilat.', 'In a storm, stay indoors. Do not play on the field when there is lightning.'),
        say: g('Mengapakah kita tidak bermain di padang semasa ada kilat?', 'Why do we not play on the field when there is lightning?'), fig: DALAM_PIC },
    ],
    glossary: [
      { term: 'cuaca', def: g('Keadaan langit dan udara di luar, seperti cerah atau hujan.', 'Weather: what the sky and the air are like outside.') },
      { term: 'cerah', def: g('Langit biru dan matahari bersinar.', 'Fine: the sky is blue and the sun shines.') },
      { term: 'mendung', def: g('Awan gelap menutup langit, dan hujan mungkin turun.', 'Overcast: dark clouds cover the sky, and it may rain.') },
      { term: 'ribut', def: g('Hujan lebat dengan angin yang sangat kuat. Selalunya ada kilat dan guruh.', 'Storm: heavy rain with very strong wind, often with lightning and thunder.') },
      { term: 'kilat', def: g('Cahaya terang yang kita lihat di langit semasa ribut.', 'Lightning: the bright light we see in the sky in a storm.') },
      { term: 'guruh', def: g('Bunyi yang kuat di langit semasa ribut.', 'Thunder: the loud sound in the sky in a storm.') },
    ],
    quiz: [
      { type: 'fill', lesson: 'hari-ini', fig: win('mendung', { child: false }),
        template: 'Langit {0}. Awan gelap menutup matahari.', bank: ['mendung', 'cerah', 'panas'], answers: ['mendung'],
        ask: g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.'),
        wrong: { cerah: g('Pada hari cerah, matahari bersinar. Dalam gambar ini, awan menutup matahari.', 'On a fine day the sun shines. In this picture, clouds cover the sun.'),
          panas: g('Panas memberitahu tentang udara. Lihat awan di langit.', 'Hot tells about the air. Look at the clouds in the sky.') },
        why: g('Langit mendung. Awan gelap menutup matahari.', 'The sky is overcast. Dark clouds cover the sun.') },
      { type: 'choice', lesson: 'hari-ini',
        ask: g('Ali berpeluh di taman. Matahari bersinar terang. Ayat manakah yang betul?', 'Ali is sweating in the park. The sun is shining brightly. Which sentence is right?'),
        options: ['Cuaca sangat panas.', 'Cuaca sangat sejuk.', 'Cuaca sangat hot.'], answer: 0,
        wrong: { 1: g('Ali berpeluh kerana matahari bersinar terang. Adakah Ali berasa sejuk?', 'Ali is sweating because the sun is shining brightly. Does Ali feel cold?'),
          2: ENG('Hot') },
        why: g('Cuaca sangat panas. Matahari bersinar terang, jadi Ali berpeluh.', 'It is very hot. The sun shines brightly, so Ali sweats.') },
      { type: 'widget', lesson: 'ribut',
        ask: g('Angin bertiup sangat kuat. Hujan turun dengan lebat. Ada kilat dan guruh. Pilih cuaca itu.', 'The wind blows very hard. Heavy rain falls. There is lightning and thunder. Choose that weather.'),
        widget: { type: 'bcu-tingkap', kinds: ['hujan', 'berangin', 'ribut'], target: 'ribut',
          wrong: { hujan: g('Ada kilat dan guruh, dan angin bertiup sangat kuat. Gambar kamu ada hujan sahaja.', 'There is lightning and thunder, and very strong wind. Your picture has only rain.'),
            berangin: g('Ayat itu juga kata hujan turun dengan lebat. Adakah gambar kamu ada hujan dan kilat?', 'The words also say heavy rain falls. Does your picture have rain and lightning?') } },
        why: g('Itu ribut: hujan lebat, angin yang sangat kuat, kilat dan guruh.', 'That is a storm: heavy rain, very strong wind, lightning and thunder.') },
      { type: 'choice', lesson: 'ribut',
        ask: g('Kilat memancar dan guruh berbunyi. Ali sedang bermain bola di padang. Apakah yang patut Ali lakukan?', 'Lightning flashes and thunder rumbles. Ali is playing football on the field. What should Ali do?'),
        options: ['Ali masuk ke dalam bangunan.', 'Ali terus bermain bola.', 'Ali berdiri di bawah pokok.'], answer: 0,
        wrong: { 1: g('Kilat sangat berbahaya. Bermain di padang semasa ada kilat tidak selamat.', 'Lightning is very dangerous. Playing on the field when there is lightning is not safe.'),
          2: g('Kilat boleh menyambar pokok yang tinggi. Di bawah pokok tidak selamat.', 'Lightning can strike tall trees. Under a tree is not safe.') },
        why: g('Ali masuk ke dalam bangunan. Semasa ada kilat, padang dan pokok yang tinggi tidak selamat.', 'Ali goes into a building. When there is lightning, the field and tall trees are not safe.') },
      { type: 'widget', lesson: 'bawa',
        ask: g('Hujan turun. Siti mahu berjalan ke sekolah. Tekan benda yang Siti perlu bawa atau pakai.', 'It is raining. Siti wants to walk to school. Tap the things Siti needs to take or wear.'),
        widget: { type: 'bcu-bawa', cuaca: 'hujan', who: 'Siti' },
        why: g('Siti membawa payung atau memakai baju hujan supaya tidak basah.', 'Siti takes an umbrella or wears a raincoat to stay dry.') },
      { type: 'choice', lesson: 'bawa',
        ask: g('Hari ini cuaca sangat panas. Ravi mahu bermain di taman. Apakah yang Ravi patut pakai?', 'It is very hot today. Ravi wants to play in the park. What should Ravi wear?'),
        options: ['topi', 'baju hujan', 'baju tebal'], answer: 0, cols: true,
        wrong: { 1: g('Baju hujan untuk hari hujan. Hari ini panas, dan tiada hujan.', 'A raincoat is for rainy days. Today is hot, with no rain.'),
          2: g('Baju tebal membuat Ravi berasa lebih panas.', 'Thick clothes make Ravi feel hotter.') },
        why: g('Ravi memakai topi. Topi menjaga kepala daripada panas matahari.', 'Ravi wears a cap. A cap keeps the hot sun off our head.') },
      { type: 'widget', lesson: 'cerita',
        ask: g('Bina ayat tentang hujan yang banyak.', 'Build a sentence about a lot of rain.'),
        widget: { type: 'build', words: ['Hujan', 'turun', 'dengan', 'lebat', '.'], extra: ['rain'],
          wrong: { rain: ENG('Rain') },
          hint: g('Ayat ini bermula dengan perkataan yang ada huruf besar.', 'This sentence starts with the word that has a capital letter.') },
        why: g('Hujan turun dengan lebat. Lebat bermaksud banyak hujan turun.', 'Heavy means a lot of rain falls.') },
      { type: 'choice', lesson: 'cerita',
        ask: g('Ayat manakah yang benar tentang cuaca di Singapura?', 'Which sentence is true about the weather in Singapore?'),
        options: SG, answer: 0, wrong: SG_WRONG,
        why: g('Di Singapura, cuaca selalu panas, dan hujan selalu turun.', 'In Singapore it is often hot, and it often rains.') },
    ],
    explain: [
      { q: g('Hujan turun dengan lebat. Siti berkata, “Saya tidak perlu payung. Saya ada topi.” Adakah Siti betul? Mengapa?',
        'It is raining heavily. Siti says, “I do not need an umbrella. I have a cap.” Is Siti right? Why? You may answer in Malay or English.'),
        points: [g('Siti tidak betul.', 'Siti is not right.'),
          g('Topi hanya menutup kepala. Badan Siti akan basah.', 'A cap only covers her head. Her body will get wet.'),
          g('Siti perlu membawa payung atau memakai baju hujan.', 'Siti needs to take an umbrella or wear a raincoat.')],
        model: g('Siti tidak betul. Topi hanya menutup kepalanya, jadi badan Siti akan basah. Apabila hujan turun dengan lebat, Siti perlu membawa payung atau memakai baju hujan supaya tidak basah.',
          'Siti is not right. A cap only covers her head, so her body will get wet. When it rains heavily, she needs to take an umbrella or wear a raincoat to stay dry.') },
      { q: g('Mengapakah kita tidak boleh bermain di padang semasa ada kilat?',
        'Why must we not play on the field when there is lightning? You may answer in Malay or English.'),
        points: [g('Kilat sangat berbahaya.', 'Lightning is very dangerous.'),
          g('Padang ialah tempat yang terbuka, dan kilat boleh menyambar orang di situ.', 'A field is an open place, and lightning can strike people there.'),
          g('Kita masuk ke dalam bangunan dan tunggu sehingga ribut berhenti.', 'We go into a building and wait until the storm stops.')],
        model: g('Kilat sangat berbahaya. Padang ialah tempat yang terbuka, dan kilat boleh menyambar orang di situ. Jadi kita masuk ke dalam bangunan, dan kita tunggu sehingga ribut berhenti.',
          'Lightning is very dangerous. A field is an open place, and lightning can strike people there. So we go into a building and wait until the storm stops.') },
    ],
    simulate: [
      { title: 'Tingkap cuaca',
        intro: g('Pilih cuaca. Langit, pokok dan Ali berubah, dan ayat di bawah memberitahu cuaca itu.', 'Choose a weather. The sky, the tree and Ali change, and the line below tells you the weather.'),
        widget: { type: 'bcu-tingkap' },
        prompts: [g('Pilih ribut. Di manakah Ali?', 'Choose ribut. Where is Ali?'),
          g('Pilih berangin. Apakah yang berlaku kepada topi Ali?', 'Choose berangin. What happens to Ali’s cap?'),
          g('Pilih mendung, kemudian hujan. Apakah yang Ali buat dengan payungnya?', 'Choose mendung, then hujan. What does Ali do with his umbrella?')] },
      { title: 'Bersedia untuk keluar',
        intro: g('Pilih cuaca, kemudian pilih apa yang Ali pakai dan bawa. Ayat di bawah memberitahu sama ada pilihan itu sesuai.', 'Choose a weather, then choose what Ali wears and takes. The line below says whether it suits the weather.'),
        widget: { type: 'bcu-bawa' },
        prompts: [g('Pilih cerah, kemudian baju hujan. Apakah yang berlaku kepada Ali?', 'Choose cerah, then baju hujan. What happens to Ali?'),
          g('Pilih hujan. Cari dua cara supaya Ali tidak basah.', 'Choose hujan. Find two ways to keep Ali dry.'),
          g('Apakah yang Ali bawa apabila langit mendung?', 'What does Ali take when the sky is overcast?')] },
      { title: 'Apakah cuaca ini?',
        intro: g('Lihat ke luar tingkap. Pilih nama cuaca. Tiada markah di sini.', 'Look out of the window. Choose the weather word. Nothing here is marked.'),
        screens: [
          { type: 'choice', fig: win('hujan'), ask: WHAT, options: ['hujan', 'cerah', 'berangin'], answer: 0, cols: true,
            wrong: { 1: g('Adakah matahari bersinar? Lihat apa yang turun dari langit.', 'Is the sun shining? Look at what is falling from the sky.'),
              2: g('Lihat apa yang turun dari langit.', 'Look at what is falling from the sky.') },
            why: g('Hari ini hujan. Ali berjalan di bawah payung.', 'It is raining. Ali walks under an umbrella.') },
          { type: 'choice', fig: win('ribut'), ask: WHAT, options: ['ribut', 'mendung', 'cerah'], answer: 0, cols: true,
            wrong: { 1: g('Semasa mendung, hujan belum turun. Lihat kilat dan hujan.', 'When it is overcast, the rain has not come yet. Look at the lightning and the rain.'),
              2: g('Langit gelap, dan ada kilat. Adakah cuaca cerah?', 'The sky is dark, and there is lightning. Is it fine?') },
            why: g('Ada ribut. Hujan turun dengan lebat, dan ada kilat. Ali tinggal di dalam rumah.', 'There is a storm. Heavy rain falls and there is lightning. Ali stays indoors.') },
          { type: 'choice', fig: win('mendung'), ask: WHAT, options: ['mendung', 'cerah', 'hujan'], answer: 0, cols: true,
            wrong: { 1: g('Adakah matahari bersinar? Lihat awan.', 'Is the sun shining? Look at the clouds.'),
              2: g('Adakah hujan turun? Lihat sekali lagi.', 'Is it raining? Look again.') },
            why: g('Langit mendung. Ali membawa payung kerana hujan mungkin turun.', 'The sky is overcast. Ali takes an umbrella because it may rain.') },
          { type: 'choice', fig: win('berangin'), ask: WHAT, options: ['berangin', 'hujan', 'mendung'], answer: 0, cols: true,
            wrong: { 1: g('Adakah air turun dari langit? Lihat pokok dan topi Ali.', 'Is water falling from the sky? Look at the tree and Ali’s cap.'),
              2: g('Matahari bersinar. Lihat pokok dan topi Ali.', 'The sun is shining. Look at the tree and Ali’s cap.') },
            why: g('Cuaca berangin. Angin meniup topi Ali.', 'It is windy. The wind blows Ali’s cap away.') },
          { type: 'choice', fig: win('cerah'), ask: WHAT, options: ['cerah', 'ribut', 'mendung'], answer: 0, cols: true,
            wrong: { 1: g('Semasa ribut, hujan turun dengan lebat. Adakah hujan turun?', 'In a storm, heavy rain falls. Is it raining?'),
              2: g('Adakah awan gelap menutup matahari? Lihat sekali lagi.', 'Do dark clouds cover the sun? Look again.') },
            why: g('Cuaca cerah. Matahari bersinar, dan Ali memakai topi.', 'The weather is fine. The sun shines and Ali wears a cap.') },
        ] },
    ],
  });
})();
