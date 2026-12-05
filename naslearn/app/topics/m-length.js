/* NasLearn · Maths · Length and mass (Primary 2, measurement)
   Length in centimetres (cm) and metres (m); mass in grams (g) and kilograms (kg);
   choosing the unit; measuring with a ruler from the 0 mark; reading a weighing
   scale whose steps are 1, 2, 5 or 10 (count the steps between two numbers first);
   a balance (the heavier side goes down, and bigger is not always heavier);
   comparing and ordering; one and two step story sums with bar models.
   Changing between m and cm, or kg and g, is Primary 3 and is left out.

   Three topic widgets and one drawn scene live here:
   lm-ruler    things drawn above a centimetre ruler. As a picture: items [{ kind, len, at, name }]
               (at may be 'edge': lined up with the edge of the ruler, not with 0), showLen (a brace
               with the length), from (a broken ruler that starts after 0), to.
               mode 'move': slide the first item along with the arrows (marked when it starts at
               target, default 0). mode 'draw': tap the ruler, or use the buttons, to draw a line from
               at (default from) that is target cm long. Free in Play: the words also give the length.
   lm-scale    a weighing scale dial: max, step (each small step), label (a number every so many),
               unit ('kg' or 'g'), value, item (pumpkin, sack, box, apple, egg, fish, bag), name, shade [a, b]
               (shades the steps between two numbers). With target: move the pointer with the buttons,
               or tap the dial, to show that mass (marked). The words say where the pointer is
               ("3 steps after 20"), never the mass, except in Play.
   lm-balance  a pan balance: left [kinds], right [kinds], tilt ('left' | 'right' | 'level', else from
               the masses). In Play with tray [kinds]: tap a thing to put it on or take it off.
   lm-door     a scene: a child next to a door about 2 m tall. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const f1 = (n) => Math.round(n * 10) / 10;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const V = (s) => `<span class="lm-v">${s}</span>`;
  const strip = (h) => String(h).replace(/<[^>]+>/g, '');
  const ICON = {
    left: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 4l6 6-6 6"/></svg>',
  };

  S.css('lm', `
.lm{display:grid;gap:10px;justify-items:center;width:100%}
.lm-svg{display:block;width:100%;height:auto;max-width:440px;margin:0 auto;overflow:visible;user-select:none;-webkit-user-select:none}
.lm-svg.tap{cursor:pointer;touch-action:manipulation}
.lm-scl{max-width:280px}
.lm-rule{fill:color-mix(in srgb,var(--kin) 18%,var(--paper));stroke:var(--ink3);stroke-width:1.4;stroke-linejoin:round}
.lm-tick{stroke:var(--ink2);stroke-width:1.3}
.lm-tick.five{stroke:var(--ink);stroke-width:1.9}
.lm-num{font:600 12.5px var(--mono);fill:var(--ink);text-anchor:middle}
.lm-guide{stroke:var(--ink3);stroke-width:1.1;stroke-dasharray:3 3}
.lm-dye{fill:var(--subj);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-soft{fill:var(--soft);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-pap{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-gold{fill:color-mix(in srgb,var(--kin) 48%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-wood{fill:color-mix(in srgb,var(--kin) 24%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.lm-red{fill:color-mix(in srgb,var(--shu) 62%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-pink{fill:color-mix(in srgb,var(--shu) 28%,var(--paper));stroke:var(--ink2);stroke-width:1.3;stroke-linejoin:round}
.lm-grey{fill:color-mix(in srgb,var(--ink3) 38%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-leaf{fill:color-mix(in srgb,var(--science) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.lm-ink{fill:var(--ink2)}
.lm-ln{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.lm-stripe{stroke:var(--subj);stroke-width:2.4}
.lm-mel{fill:none;stroke:color-mix(in srgb,var(--science) 70%,var(--ink));stroke-width:3;stroke-linecap:round}
.lm-r0{fill:var(--soft);stroke:var(--subj);stroke-width:1.5}
.lm-r1{fill:color-mix(in srgb,var(--subj) 30%,var(--paper));stroke:var(--subj);stroke-width:1.5}
.lm-r2{fill:color-mix(in srgb,var(--kin) 34%,var(--paper));stroke:var(--subj);stroke-width:1.5}
.lm-lab{font:700 13.5px var(--text);fill:var(--ink)}
.lm-len{font:600 15px var(--mono);fill:var(--subj);text-anchor:middle}
.lm-brace{fill:none;stroke:var(--subj);stroke-width:1.6}
.lm-drawn{fill:var(--ink)}
.lm-end{stroke:var(--ink);stroke-width:2.2;stroke-linecap:round}
.lm-start{fill:var(--subj)}
.lm.right .lm-rule,.lm.right .lm-rim{stroke:var(--ok);stroke-width:3}
.lm.wrong .lm-rule,.lm.wrong .lm-rim{stroke:var(--shu);stroke-width:3}
.lm-words{font:700 19px/1.4 var(--text);text-align:center;min-height:27px;max-width:34ch}
.lm-v{font-family:var(--mono);font-weight:600;white-space:nowrap}
.lm-ctl{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;width:100%}
.lm-b{appearance:none;display:flex;align-items:center;justify-content:center;gap:6px;min-height:50px;min-width:118px;padding:0 14px;border:1.5px solid var(--subj);border-radius:12px;background:var(--paper);font:700 17px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lm-b svg{width:18px;height:18px;flex:none}
.lm-b:hover{background:var(--soft)}
.lm-b:active{transform:scale(.96)}
.lm-b:disabled{opacity:.35;pointer-events:none}
.lm-b:focus-visible,.lm-it:focus-visible{outline:3px solid var(--subj);outline-offset:2px}
.lm-tip{font-size:15.5px;color:var(--ink2);text-align:center}
.lm-body{fill:var(--bg2);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.lm-pan{fill:color-mix(in srgb,var(--ink3) 28%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.lm-rim{fill:var(--paper);stroke:var(--ink2);stroke-width:2.6}
.lm-dt{stroke:var(--ink3);stroke-width:1.5}
.lm-dt.big{stroke:var(--ink);stroke-width:2.6}
.lm-dn{font:600 15.5px var(--mono);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.lm-unit{font:600 16px var(--mono);fill:var(--ink2);text-anchor:middle;dominant-baseline:central}
.lm-ptr line{stroke:var(--subj);stroke-width:3.6;stroke-linecap:round}
.lm-hub{fill:var(--ink)}
.lm-wedge{fill:color-mix(in srgb,var(--subj) 20%,transparent);stroke:var(--subj);stroke-width:1.2;stroke-opacity:.6}
.lm-live .lm-ptr{transition:transform .32s cubic-bezier(.3,.7,.3,1)}
.lm-stand{fill:color-mix(in srgb,var(--ink3) 32%,var(--paper));stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.lm-anim .lm-beam,.lm-anim .lm-side{transition:transform .45s cubic-bezier(.3,.7,.3,1)}
.lm-blab{font:700 14.5px var(--text);fill:var(--ink2);text-anchor:middle}
.lm-wt{font:700 11px var(--mono);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
@media (prefers-reduced-motion:reduce){.lm-live .lm-ptr,.lm-anim .lm-beam,.lm-anim .lm-side{transition:none}}
.lm-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;padding-top:12px;border-top:1.5px solid var(--line)}
.lm-it{appearance:none;display:grid;justify-items:center;align-content:center;gap:2px;width:96px;min-height:76px;padding:6px 4px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);font:700 14.5px/1.2 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.lm-it svg{width:58px;height:42px}
.lm-it:hover{background:var(--bg2)}
.lm-it[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.pic-svg .lm-st{font:700 16px var(--text);fill:var(--ink)}
.pic-svg .lm-br{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-linecap:round}
`);

  /* ---------- things to measure, weigh and balance: each drawn with its bottom centre at 0 0 ---------- */
  const THING = {
    pillow: { name: 'pillow', g: 300, w: 86, h: 40, svg: '<path class="lm-soft" d="M-42 -1Q-48 -19 -42 -37Q0 -43 42 -37Q48 -19 42 -1Q0 3 -42 -1Z"/><path class="lm-ln" d="M-30 -19H30" stroke-dasharray="4 5" opacity=".6"/>' },
    stone: { name: 'stone', g: 800, w: 32, h: 17, svg: '<path class="lm-grey" d="M-15 0C-18 -8 -10 -17 0 -17S17 -9 15 0Z"/><path class="lm-ln" d="M-6 -12q4 -2 7 0" opacity=".6"/>' },
    ball: { name: 'ball', g: 200, w: 56, h: 54, svg: '<circle class="lm-pap" cx="0" cy="-27" r="27"/><path class="lm-dye" d="M0 -54C-13 -44 -13 -10 0 0C-15 -1 -27 -13 -27 -27S-15 -53 0 -54Z"/><path class="lm-gold" d="M0 -54C13 -44 13 -10 0 0C15 -1 27 -13 27 -27S15 -53 0 -54Z"/>' },
    apple: { name: 'apple', g: 150, w: 30, h: 31, svg: '<path class="lm-red" d="M0 -23c-6 -4 -14 -2 -14 7 0 8 6 16 10 16 2 0 3 -1 4 -1s2 1 4 1c4 0 10 -8 10 -16 0 -9 -8 -11 -14 -7z"/><path class="lm-ln" d="M0 -23c0 -4 1 -6 3 -8"/><path class="lm-leaf" d="M2 -28c4 -4 9 -3 10 -1 -3 3 -7 3 -10 1z"/>' },
    orange: { name: 'orange', g: 150, w: 30, h: 29, svg: '<circle class="lm-gold" cx="0" cy="-13.5" r="13.5"/><path class="lm-leaf" d="M0 -27c3 -4 7 -4 9 -2 -3 3 -6 3 -9 2z"/><circle class="lm-ink" cx="-4" cy="-17" r="1"/><circle class="lm-ink" cx="4" cy="-10" r="1"/>' },
    pineapple: { name: 'pineapple', g: 1500, w: 34, h: 59, svg: '<ellipse class="lm-gold" cx="0" cy="-19" rx="15" ry="19"/><path class="lm-ln" d="M-11 -30l20 20M-14 -20l15 15M-6 -36l18 18M11 -30l-20 20M14 -20l-15 15M6 -36l-18 18" opacity=".55"/><path class="lm-leaf" d="M0 -37L-11 -56L-3 -45L0 -59L3 -45L11 -56Z"/>' },
    kg1: { name: '1 kg weight', g: 1000, w: 40, h: 30, svg: '<rect class="lm-grey" x="-6" y="-30" width="12" height="8" rx="2.5"/><path class="lm-grey" d="M-19 0l4 -24h30l4 24z"/><text class="lm-wt" x="0" y="-11">1 kg</text>' },
    book: { name: 'book', g: 500, w: 62, h: 15, svg: '<rect class="lm-dye" x="-31" y="-15" width="62" height="15" rx="2"/><rect class="lm-pap" x="-27" y="-12" width="55" height="7" rx="1"/>' },
    melon: { name: 'watermelon', g: 2000, w: 76, h: 46, svg: '<ellipse class="lm-leaf" cx="0" cy="-23" rx="37" ry="23"/><path class="lm-mel" d="M-22 -40q-6 17 0 34M-8 -45q-4 22 0 44M8 -45q4 22 0 44M22 -40q6 17 0 34"/>' },
    strawberry: { name: 'strawberry', g: 15, w: 18, h: 20, svg: '<path class="lm-red" d="M0 0C-8 -4 -9 -12 -7 -16H7C9 -12 8 -4 0 0Z"/><path class="lm-leaf" d="M-7 -16l3 -4 4 2 4 -2 3 4z"/>' },
    rice: { name: 'bag of rice', g: 5000, w: 52, h: 46, svg: '<path class="lm-pap" d="M-22 0C-30 -16 -25 -32 -10 -37L-16 -45L-6 -41L0 -46L6 -41L16 -45L10 -37C25 -32 30 -16 22 0Z"/><path class="lm-ln" d="M-10 -37H10"/><rect class="lm-dye" x="-20" y="-24" width="40" height="11" rx="2"/>' },
    pumpkin: { name: 'pumpkin', g: 4000, w: 66, h: 40, svg: '<ellipse class="lm-gold" cx="-15" cy="-19" rx="18" ry="19"/><ellipse class="lm-gold" cx="15" cy="-19" rx="18" ry="19"/><ellipse class="lm-gold" cx="0" cy="-20" rx="16" ry="20"/><path class="lm-leaf" d="M-2 -39c0 -5 2 -9 7 -10l2 3c-3 1 -5 4 -5 7z"/>' },
    box: { name: 'parcel', g: 3000, w: 62, h: 40, svg: '<rect class="lm-gold" x="-31" y="-40" width="62" height="40" rx="2"/><path class="lm-ln" d="M-31 -29H31M0 -40V-29"/>' },
    egg: { name: 'egg', g: 55, w: 24, h: 30, svg: '<ellipse class="lm-pap" cx="0" cy="-15" rx="11" ry="15"/>' },
    fish: { name: 'fish', g: 900, w: 66, h: 24, svg: '<path class="lm-grey" d="M-20 -12C-10 -26 14 -26 24 -12C14 2 -10 2 -20 -12Z"/><path class="lm-grey" d="M-20 -12L-33 -23V-1Z"/><circle class="lm-ink" cx="15" cy="-14" r="2"/><path class="lm-ln" d="M2 -20q-4 8 0 16" opacity=".6"/>' },
    bag: { name: 'bag of sweets', g: 35, w: 34, h: 33, svg: '<path class="lm-pink" d="M-14 0l-2 -26h32l-2 26z"/><path class="lm-pink" d="M-11 -26l-3 -7h28l-3 7z"/><circle class="lm-gold" cx="-5" cy="-13" r="3.5"/><circle class="lm-red" cx="5" cy="-9" r="3.5"/>' },
  };
  const tname = (k, cfgName) => cfgName || (THING[k] ? THING[k].name : k);

  /* ---------- lm-ruler: things above a centimetre ruler ---------- */
  const RNAME = { pencil: 'pencil', crayon: 'crayon', ribbon: 'ribbon', straw: 'straw', key: 'key', leaf: 'leaf', eraser: 'eraser', nail: 'nail', line: 'line' };
  /** A thing drawn from x0 to x1, centred on y. */
  function rItem(kind, x0, x1, y, k) {
    const L = f1(x1 - x0), a = f1(x0), b = f1(x1);
    switch (kind) {
      case 'pencil': return `<rect class="lm-pink" x="${a}" y="${y - 7}" width="9" height="14" rx="2.5"/><rect class="lm-grey" x="${f1(a + 8)}" y="${y - 7}" width="5" height="14"/><rect class="lm-dye" x="${f1(a + 13)}" y="${y - 7}" width="${f1(L - 29)}" height="14"/><path class="lm-wood" d="M${f1(b - 16)} ${y - 7}L${f1(b - 4.5)} ${y - 1.8}V${y + 1.8}L${f1(b - 16)} ${y + 7}Z"/><path class="lm-ink" d="M${f1(b - 5)} ${y - 2.1}L${b} ${y}L${f1(b - 5)} ${y + 2.1}Z"/>`;
      case 'crayon': return `<path class="lm-red" d="M${f1(a + 3)} ${y - 7}H${f1(b - 10)}L${f1(b - 2)} ${y - 2.5}Q${b} ${y} ${f1(b - 2)} ${y + 2.5}L${f1(b - 10)} ${y + 7}H${f1(a + 3)}Q${a} ${y + 7} ${a} ${y + 4}V${y - 4}Q${a} ${y - 7} ${f1(a + 3)} ${y - 7}Z"/><rect class="lm-wood" x="${f1(a + L * 0.22)}" y="${y - 4}" width="${f1(L * 0.42)}" height="8" rx="1"/><path class="lm-ln" d="M${f1(a + L * 0.22)} ${y - 7}v14M${f1(a + L * 0.64)} ${y - 7}v14" opacity=".5"/>`;
      case 'ribbon': return `<rect class="lm-r${k % 3}" x="${a}" y="${y - 9}" width="${L}" height="18" rx="1"/>`;
      case 'straw': {
        let s = `<rect class="lm-pap" x="${a}" y="${y - 5}" width="${L}" height="10" rx="1.5"/>`;
        for (let x = a + 5; x + 6 <= b - 3; x += 12) s += `<line class="lm-stripe" x1="${f1(x)}" y1="${y + 4}" x2="${f1(x + 6)}" y2="${y - 4}"/>`;
        return s;
      }
      case 'key': return `<circle class="lm-gold" cx="${f1(a + 9)}" cy="${y}" r="9"/><circle class="lm-pap" cx="${f1(a + 9)}" cy="${y}" r="3.2"/><path class="lm-gold" d="M${f1(a + 17)} ${y - 2.6}H${b}V${y + 2.6}H${f1(b - 3)}V${y + 8}H${f1(b - 7)}V${y + 5}H${f1(b - 10)}V${y + 9}H${f1(b - 14)}V${y + 2.6}H${f1(a + 17)}Z"/>`;
      case 'leaf': { const m = f1((a + 8 + b) / 2); return `<path class="lm-ln" d="M${a} ${y + 2}L${f1(a + 9)} ${y}"/><path class="lm-leaf" d="M${f1(a + 8)} ${y}Q${m} ${y - 15} ${b} ${y}Q${m} ${y + 15} ${f1(a + 8)} ${y}Z"/><path class="lm-ln" d="M${f1(a + 10)} ${y}H${f1(b - 6)}" opacity=".6"/>`; }
      case 'eraser': return `<rect class="lm-pap" x="${a}" y="${y - 9}" width="${L}" height="18" rx="3"/><rect class="lm-dye" x="${f1(a + L * 0.38)}" y="${y - 9}" width="${f1(L * 0.62)}" height="18" rx="1"/>`;
      case 'nail': return `<rect class="lm-grey" x="${a}" y="${y - 8}" width="3.5" height="16" rx="1"/><path class="lm-grey" d="M${f1(a + 3.5)} ${y - 2.2}H${f1(b - 7)}L${b} ${y}L${f1(b - 7)} ${y + 2.2}H${f1(a + 3.5)}Z"/>`;
      default: return `<rect class="lm-drawn" x="${a}" y="${y - 3}" width="${L}" height="6" rx="1"/><line class="lm-end" x1="${a}" y1="${y - 9}" x2="${a}" y2="${y + 9}"/><line class="lm-end" x1="${b}" y1="${y - 9}" x2="${b}" y2="${y + 9}"/>`;
    }
  }

  S.widget('lm-ruler', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const mode = cfg.static || (ctx.figure && !free) ? 'show' : (cfg.mode || 'show');
    const live = mode !== 'show';
    const marked = live && !free;
    const items = (cfg.items || []).map((it) => Object.assign({ at: 0, kind: 'pencil', len: 5 }, it));
    const from = cfg.from || 0;
    const at = cfg.at != null ? cfg.at : from;            // where a drawn line starts
    const target = cfg.target;
    const startOf = (it) => (it.at === 'edge' ? from - 0.5 : it.at);
    const need = mode === 'draw' ? at + (target || 5) + 1 : Math.max(from, ...items.map((it) => startOf(it) + it.len));
    const to = cfg.to || Math.max(from + 10, Math.ceil(need) + 2);
    const u = 312 / (to - from + 1);
    const X = (v) => f1(14 + u / 2 + (v - from) * u);
    const fs = f1(Math.min(17, Math.max(12.5, u * 0.62)));   // ruler numbers grow when there are fewer of them
    const rows = mode === 'draw' ? 1 : Math.max(1, items.length);
    const showLen = !!cfg.showLen && mode === 'show' && rows === 1;
    const top = 6 + (showLen ? 26 : 0);
    const rowY = (i) => top + 17 + i * 34;
    const RY = top + rows * 34 + 8;
    const H = RY + 46;
    const it0 = items[0];
    const nm = mode === 'draw' ? 'line' : cfg.name || (it0 ? RNAME[it0.kind] || it0.kind : 'pencil');
    // move: the first item's start; 'edge' is half a step before the 0 mark, at the edge of the ruler
    const spots = [];
    if (mode === 'move') { if (from === 0) spots.push(-0.5); for (let v = from; v + it0.len <= to; v++) spots.push(v); }
    let pos = it0 ? startOf(it0) : 0;
    let end = null, touched = false, locked = false, note = '';
    const goal = target != null ? target : from;

    const w = el('div', `lm${live ? ' lm-live' : ''}`);
    w.innerHTML = `<svg class="lm-svg${mode === 'draw' ? ' tap' : ''}" viewBox="0 0 340 ${H}" role="img"></svg>
      ${live ? `<div class="lm-words" aria-live="polite"></div><div class="lm-ctl" role="group" aria-label="${mode === 'draw' ? 'Make the line shorter or longer' : `Move the ${esc(nm)}`}">
        <button type="button" class="lm-b" data-mv="-1" aria-label="${mode === 'draw' ? 'Shorter' : 'Move left'}">${ICON.left}<span>${mode === 'draw' ? 'Shorter' : 'Left'}</span></button>
        <button type="button" class="lm-b" data-mv="1" aria-label="${mode === 'draw' ? 'Longer' : 'Move right'}"><span>${mode === 'draw' ? 'Longer' : 'Right'}</span>${ICON.right}</button></div>
        ${mode === 'draw' ? '<div class="lm-tip">You can also tap the ruler.</div>' : ''}` : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), say = w.querySelector('.lm-words');

    function ruler() {
      const broken = from > 0;
      const bodyL = broken ? f1(X(from) - u * 0.5) : 14;
      let s;
      if (broken) {
        let d = `M326 ${RY}H${bodyL}`;
        for (let k = 1; k <= 6; k++) d += `L${f1(bodyL + (k % 2 ? 5 : 0))} ${RY + k * 7}`;
        s = `<path class="lm-rule" d="${d}H326Z"/>`;
      } else s = `<rect class="lm-rule" x="14" y="${RY}" width="312" height="42" rx="3"/>`;
      for (let v = from; v <= to; v++) {
        const five = v % 5 === 0;
        s += `<line class="lm-tick${five ? ' five' : ''}" x1="${X(v)}" y1="${RY}" x2="${X(v)}" y2="${RY + (five ? 15 : 10)}"/><text class="lm-num" x="${X(v)}" y="${RY + 32}" style="font-size:${fs}px">${v}</text>`;
      }
      return s;
    }
    const guide = (x, y) => `<line class="lm-guide" x1="${x}" y1="${y}" x2="${x}" y2="${RY}"/>`;
    function paint() {
      let s = ruler();
      if (mode === 'draw') {
        const y = rowY(0);
        s += guide(X(at), y + 9);
        if (end != null) s += guide(X(end), y + 9) + rItem('line', X(at), X(end), y);
        else s += `<line class="lm-end" x1="${X(at)}" y1="${y - 9}" x2="${X(at)}" y2="${y + 9}"/>`;
        s += `<circle class="lm-start" cx="${X(at)}" cy="${y}" r="4.5"/>`;
      } else {
        const seen = {};
        items.forEach((it, i) => {
          const a = i === 0 && mode === 'move' ? pos : startOf(it), y = rowY(i);
          [X(a), X(a + it.len)].forEach((x) => { if (!seen[x]) { seen[x] = 1; s += guide(x, y + 9); } });
        });
        items.forEach((it, i) => {
          const a = i === 0 && mode === 'move' ? pos : startOf(it), y = rowY(i);
          const x0 = X(a), x1 = X(a + it.len);
          s += rItem(it.kind, x0, x1, y, i);
          if (it.name) {
            if (it.kind === 'ribbon') s += `<text class="lm-lab" x="${f1((x0 + x1) / 2)}" y="${y + 5}" text-anchor="middle">${esc(it.name)}</text>`;
            else if (x1 + 8 + it.name.length * 8 < 336) s += `<text class="lm-lab" x="${f1(x1 + 8)}" y="${y + 5}">${esc(it.name)}</text>`;
            else s += `<text class="lm-lab" x="${f1(x0 - 8)}" y="${y + 5}" text-anchor="end">${esc(it.name)}</text>`;
          }
        });
        if (showLen && it0) {
          const x0 = X(startOf(it0)), x1 = X(startOf(it0) + it0.len), m = f1((x0 + x1) / 2), yb = rowY(0) - 15;
          s += `<path class="lm-brace" d="M${x0} ${yb}q0 -6 6 -6H${f1(m - 6)}q6 0 6 -6q0 6 6 6H${f1(x1 - 6)}q6 0 6 6"/><text class="lm-len" x="${m}" y="${yb - 16}">${it0.len} cm</text>`;
        }
      }
      sv.innerHTML = s;
      const desc = mode === 'draw' ? `A ruler from ${from} to ${to}.${end != null ? ` A line from ${at} to ${end}.` : ` The line starts at ${at}.`}`
        : `A ruler from ${from} to ${to}, with ${items.map((it, i) => { const a = i === 0 && mode === 'move' ? pos : startOf(it); return `${it.name ? `${it.kind === 'ribbon' ? 'ribbon' : RNAME[it.kind]} ${it.name}` : `a ${RNAME[it.kind]}`} ${a < from ? 'from the edge of the ruler' : `from ${a} to ${a + it.len}`}`; }).join(', ')}.`;
      sv.setAttribute('aria-label', desc);
      if (!live) return;
      w.querySelectorAll('[data-mv]').forEach((b) => {
        const d = +b.dataset.mv;
        if (mode === 'move') { const k = spots.indexOf(pos); b.disabled = locked || (d < 0 ? k <= 0 : k >= spots.length - 1); }
        else b.disabled = locked || (end != null && (d < 0 ? end <= at + 1 : end >= to));
      });
      say.innerHTML = words();
    }
    function words() {
      if (mode === 'move') {
        if (pos < from) return `${note}The ${nm} starts at the edge of the ruler, not at 0.${free ? ' Line it up with 0 to read its length.' : ''}`;
        return `${note}The ${nm} starts at ${V(pos)} and ends at ${V(pos + it0.len)}.${free ? ` It is ${V(`${it0.len} cm`)} long.` : ''}`;
      }
      if (end == null) return 'Where should the line end?';
      return `Your line goes from ${V(at)} to ${V(end)}.${free ? ` It is ${V(`${end - at} cm`)} long.` : ''}`;
    }
    function moved() { touched = true; S.sfx('tap'); w.classList.remove('right', 'wrong'); paint(); ctx.changed(); }
    if (live) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-mv]'); if (!b || locked) return;
        const d = +b.dataset.mv;
        if (mode === 'move') { const k = spots.indexOf(pos) + d; if (k < 0 || k >= spots.length) return; pos = spots[k]; note = ''; }
        else end = S.clamp(end == null ? at + 1 : end + d, at + 1, to);
        moved();
      });
      w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.lm-b')) ev.stopPropagation(); });
      if (mode === 'draw') {
        sv.addEventListener('pointerdown', (ev) => {
          if (locked) return;
          const r = sv.getBoundingClientRect();
          const x = ((ev.clientX - r.left) / r.width) * 340;
          end = S.clamp(Math.round((x - X(from)) / u) + from, at + 1, to);
          moved();
        });
      }
    }
    paint();
    if (!live) return { ready: () => true, check: () => ({ ok: true }) };

    return {
      speak: () => strip(words()),
      ready: () => (mode === 'draw' ? end != null : touched),
      check() {
        if (!marked) return { ok: true };
        let ok, msg = '';
        if (mode === 'move') {
          ok = pos === goal;
          if (!ok) msg = pos < from ? `The ${nm} starts at the edge of the ruler. The 0 mark is a little way in from the edge.` : `The ${nm} starts at ${pos}. Move it until it starts at ${goal}.`;
        } else {
          ok = end - at === target;
          if (!ok) msg = `Your line goes from ${at} to ${end}, so it is ${end - at} cm long. It needs to be ${target} cm long.`;
        }
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok: true } : { ok: false, msg };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() { if (mode === 'move') pos = goal; else end = at + target; touched = true; note = ''; paint(); w.classList.remove('wrong'); w.classList.add('right'); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- lm-scale: a weighing scale dial ----------
     The numbers go clockwise from 0 at the top, over 330 degrees, so the biggest number has its own
     place just before the 0 and every number can be read. */
  const SWEEP = 330;
  const article = (s) => (/^(a|an|the) /.test(s) ? s : `${/^[aeiou]/.test(s) ? 'an' : 'a'} ${s}`);
  S.widget('lm-scale', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !free && cfg.target != null;
    const max = cfg.max || 10, step = cfg.step || 1, lab = cfg.label || step, unit = cfg.unit || 'kg';
    const R = 88, n = Math.round(max / step);
    const TO = R - 31, NR = (R - 31 + R - 1) / 2;   // the tick ring ends at TO; the numbers sit outside it, so the pointer never covers them
    let v = cfg.value || 0, touched = false, locked = false, said = '';
    const ang = (x) => (x / max) * SWEEP;
    const pt = (r, a) => [f1(r * Math.sin((a * Math.PI) / 180)), f1(-r * Math.cos((a * Math.PI) / 180))];
    const thing = cfg.item && THING[cfg.item];
    const name = cfg.item ? tname(cfg.item, cfg.name) : '';
    let ticks = '';
    for (let i = 0; i <= n; i++) {
      const val = i * step, big = val % lab === 0, a = ang(val);
      const [x1, y1] = pt(TO - (big ? 13 : 8), a), [x2, y2] = pt(TO, a);
      ticks += `<line class="lm-dt${big ? ' big' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      if (big) { const [x, y] = pt(NR, a); ticks += `<text class="lm-dn" x="${x}" y="${y}"${String(val).length > 2 ? ' style="font-size:13.5px"' : ''}>${val}</text>`; }
    }
    let wedge = '';
    if (cfg.shade) {
      const [a0, a1] = cfg.shade.map(ang), r = TO;
      const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
      wedge = `<path class="lm-wedge" d="M0 0L${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z"/>`;
    }
    const nums = []; for (let x = 0; x <= max; x += lab) nums.push(x);
    const w = el('div', `lm${live ? ' lm-live' : ''}`);
    w.innerHTML = `<svg class="lm-svg lm-scl${live ? ' tap' : ''}" viewBox="-122 -162 244 260" role="img" aria-label="${esc(`A weighing scale${name ? ` with ${article(name)} on it` : ''}. The numbers go ${nums.join(', ')}, in ${unit === 'g' ? 'grams' : 'kilograms'}.`)}">
      <rect class="lm-body" x="-100" y="-98" width="200" height="192" rx="28"/>
      <rect class="lm-pan" x="-9" y="-107" width="18" height="10"/>
      <path class="lm-pan" d="M-88 -116H88L78 -106H-78Z"/>
      ${thing ? `<g transform="translate(0 -116)">${thing.svg}</g>` : ''}
      <circle class="lm-rim" r="${R}"/>${wedge}${ticks}
      <text class="lm-unit" x="0" y="30">${unit}</text>
      <g class="lm-ptr" style="transform:rotate(${ang(v)}deg)"><line x1="0" y1="12" x2="0" y2="${-(TO - 2)}"/></g>
      <circle class="lm-hub" r="6.5"/></svg>
      ${live ? `<div class="lm-words" aria-live="polite"></div><div class="lm-ctl" role="group" aria-label="Move the pointer">
        <button type="button" class="lm-b" data-d="-1" aria-label="Back 1 step">${ICON.left}<span>Back 1 step</span></button>
        <button type="button" class="lm-b" data-d="1" aria-label="On 1 step"><span>On 1 step</span>${ICON.right}</button></div>
        <div class="lm-tip">You can also tap the dial.</div>` : ''}`;
    host.appendChild(w);
    if (!live) return { ready: () => true, check: () => ({ ok: true }) };

    const sv = w.querySelector('svg'), ptr = w.querySelector('.lm-ptr'), say = w.querySelector('.lm-words');
    function where() {
      if (v % lab === 0) return `on ${V(v)}.`;
      const b = Math.floor(v / lab) * lab;
      return `${plural(Math.round((v - b) / step), 'step', 'steps')} after ${V(b)}.`;
    }
    const words = () => (touched ? `${said ? `${said} It is now` : 'The pointer is'} ${where()}${free ? ` It shows ${V(`${v} ${unit}`)}.` : ''}` : 'Use the buttons to move the pointer.');
    function paint() {
      ptr.style.transform = `rotate(${ang(v)}deg)`;
      say.innerHTML = words();
      w.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d; b.disabled = locked || (d < 0 ? v <= 0 : v >= max); });
    }
    function setTo(nv, msg) {
      v = S.clamp(nv, 0, max); said = msg || ''; touched = true;
      S.sfx('tap'); w.classList.remove('right', 'wrong'); paint(); ctx.changed();
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-d]'); if (!b || locked) return;
      const d = +b.dataset.d;
      setTo(v + d * step, `The pointer moved ${d > 0 ? 'on' : 'back'} 1 step.`);
    });
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.lm-b')) ev.stopPropagation(); });
    sv.addEventListener('pointerdown', (ev) => {
      if (locked) return;
      const r = sv.getBoundingClientRect();
      const x = -122 + ((ev.clientX - r.left) / r.width) * 244, y = -162 + ((ev.clientY - r.top) / r.height) * 260;
      if (Math.hypot(x, y) > R + 8) return;
      const a = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
      // in the gap between the biggest number and 0, go to whichever is nearer
      const val = a > SWEEP ? (a - SWEEP < (360 - SWEEP) / 2 ? max : 0) : Math.round((a / SWEEP) * n) * step;
      setTo(val, '');
    });
    paint();
    return {
      speak: () => strip(words()),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        const t = cfg.target, ok = v === t;
        w.classList.toggle('right', ok); w.classList.toggle('wrong', !ok);
        return ok ? { ok: true } : { ok: false, msg: cfg.msg || `The pointer shows ${v} ${unit}. That is ${v < t ? 'less' : 'more'} than ${t} ${unit}.` };
      },
      retry() { w.classList.remove('wrong'); },
      reveal() { if (cfg.target == null) return; v = cfg.target; touched = true; said = ''; paint(); w.classList.remove('wrong'); w.classList.add('right'); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- lm-balance: a pan balance ---------- */
  S.widget('lm-balance', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && free && Array.isArray(cfg.tray);
    let side = { L: (cfg.left || []).slice(), R: (cfg.right || []).slice() };
    const PX = 170, PY = 96, HALF = 110, TILT = 9;
    const mass = (a) => a.reduce((s, k) => s + (THING[k] ? THING[k].g : 0), 0);
    const nm = (k) => tname(k);
    const NUM = ['no', 'one', 'two', 'three', 'four'];
    function label(a) {
      if (!a.length) return '';
      if (a.every((k) => k === a[0])) return a.length === 1 ? nm(a[0]) : `${NUM[a.length] || a.length} ${nm(a[0])}s`;
      return a.map(nm).join(' and ');
    }
    function tilt() {
      if (!live && cfg.tilt) return cfg.tilt === 'left' ? -1 : cfg.tilt === 'right' ? 1 : 0;
      const a = mass(side.L), b = mass(side.R);
      return a > b ? -1 : a < b ? 1 : 0;
    }
    function pile(a, x) {
      const ws = a.map((k) => (THING[k] ? THING[k].w : 30)), total = ws.reduce((s, q) => s + q, 0) + 4 * Math.max(0, a.length - 1);
      let cx = x - total / 2, s = '';
      a.forEach((k, i) => { s += `<g transform="translate(${f1(cx + ws[i] / 2)} 82)">${THING[k] ? THING[k].svg : ''}</g>`; cx += ws[i] + 4; });
      return s;
    }
    const plate = (x) => `<path class="lm-stand" d="M${x - 1.5} 90h3v6h-3z"/><path class="lm-pan" d="M${x - 48} 82H${x + 48}L${x + 40} 91H${x - 40}Z"/>`;
    const w = el('div', 'lm lm-live');
    w.innerHTML = `<svg class="lm-svg" viewBox="0 0 340 192" role="img">
      <path class="lm-stand" d="M165 96h10v62h-10z"/><path class="lm-stand" d="M126 170L140 158H200L214 170Z"/>
      <g class="lm-beam" style="transform-origin:${PX}px ${PY}px"><rect class="lm-stand" x="${PX - HALF - 4}" y="${PY - 3.5}" width="${2 * HALF + 8}" height="7" rx="3.5"/></g>
      <g class="lm-side" data-s="L"></g><g class="lm-side" data-s="R"></g>
      <circle class="lm-hub" cx="${PX}" cy="${PY}" r="6"/>
      <text class="lm-blab" data-l="L" x="${PX - HALF}" y="186"></text><text class="lm-blab" data-l="R" x="${PX + HALF}" y="186"></text></svg>
      ${live ? `<div class="lm-words" aria-live="polite"></div><div class="lm-tray" role="group" aria-label="Things to put on the balance">${cfg.tray.map((k) => `<button type="button" class="lm-it" data-k="${k}" aria-pressed="false"><svg viewBox="-46 -62 92 66" aria-hidden="true" focusable="false">${THING[k] ? THING[k].svg : ''}</svg><span>${esc(nm(k))}</span></button>`).join('')}</div>` : ''}`;
    host.appendChild(w);
    const sv = w.querySelector('svg'), beam = w.querySelector('.lm-beam'), say = w.querySelector('.lm-words');
    const sideG = { L: w.querySelector('[data-s="L"]'), R: w.querySelector('[data-s="R"]') };
    const labG = { L: w.querySelector('[data-l="L"]'), R: w.querySelector('[data-l="R"]') };
    let note = '';
    function words() {
      const a = side.L, b = side.R;
      if (!a.length && !b.length) return 'Tap a thing to put it on the balance.';
      if (!a.length || !b.length) return `The side with the ${label(a.length ? a : b)} went down. The other side is empty.`;
      const ma = mass(a), mb = mass(b);
      if (ma === mb) return `The balance is level. The ${label(a)} is as heavy as the ${label(b)}.`;
      const [h, l] = ma > mb ? [a, b] : [b, a];
      return `The side with the ${label(h)} went down. The ${label(h)} is heavier than the ${label(l)}.`;
    }
    function paint() {
      const t = tilt(), rad = (t * TILT * Math.PI) / 180;
      const dx = f1(HALF * Math.cos(rad) - HALF), dy = f1(HALF * Math.sin(rad));
      beam.style.transform = `rotate(${t * TILT}deg)`;
      sideG.L.style.transform = `translate(${-dx}px,${-dy}px)`;
      sideG.R.style.transform = `translate(${dx}px,${dy}px)`;
      sideG.L.innerHTML = plate(PX - HALF) + pile(side.L, PX - HALF);
      sideG.R.innerHTML = plate(PX + HALF) + pile(side.R, PX + HALF);
      labG.L.textContent = label(side.L); labG.R.textContent = label(side.R);
      if (!live) {
        // trim the empty sky above the things, so the picture is no taller than it needs to be
        const tops = ['L', 'R'].map((k) => 82 + (k === 'L' ? -dy : dy) - Math.max(10, ...side[k].map((q) => (THING[q] ? THING[q].h : 30))));
        const y0 = Math.max(0, Math.floor(Math.min(...tops) - 8));
        sv.setAttribute('viewBox', `0 ${y0} 340 ${192 - y0}`);
      }
      sv.setAttribute('aria-label', `A balance. On the left: ${label(side.L) || 'nothing'}. On the right: ${label(side.R) || 'nothing'}. ${t < 0 ? 'The left side is lower.' : t > 0 ? 'The right side is lower.' : 'The two sides are level.'}`);
      if (say) say.textContent = note || words();
      w.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(side.L.includes(b.dataset.k) || side.R.includes(b.dataset.k))));
    }
    if (live) {
      w.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-k]'); if (!b) return;
        const k = b.dataset.k;
        note = '';
        if (side.L.includes(k)) side.L = [];
        else if (side.R.includes(k)) side.R = [];
        else if (!side.L.length) side.L = [k];
        else if (!side.R.length) side.R = [k];
        else note = 'Both sides are full. Tap a thing that is on the balance to take it off.';
        S.sfx('tap'); paint();
      });
      w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.lm-it')) ev.stopPropagation(); });
    }
    paint();
    if (live) requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('lm-anim')));
    return { speak: () => (say ? say.textContent : ''), ready: () => true, check: () => ({ ok: true }), destroy() {} };
  });

  /* ---------- a scene: a child next to a door ---------- */
  S.scene('lm-door', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/>
    <rect class="fill" x="150" y="30" width="62" height="130"/>
    <rect class="paper" x="158" y="40" width="46" height="48" rx="2"/><rect class="paper" x="158" y="102" width="46" height="48" rx="2"/>
    <circle class="dot" cx="205" cy="95" r="3"/>
    <path class="lm-br" d="M230 30h12M236 30v130M230 160h12"/>
    <text class="lm-st" x="248" y="100">about 2 m</text>
    ${S.PERSON(95, 160, 1, { hair: 'long' })}`);

  /* ---------- figures used below ---------- */
  const R = (o) => Object.assign({ type: 'lm-ruler' }, o);
  const B = (left, right, o) => Object.assign({ type: 'lm-balance', left, right }, o || {});
  const SC = (o) => Object.assign({ type: 'lm-scale' }, o);
  const M = '−';

  window.Studio.topic({
    id: 'm-length', subject: 'maths', title: 'Length and mass',
    unit: 'Measurement',
    blurb: 'Measure lengths in centimetres and metres, and masses in grams and kilograms. Read a ruler and a scale, compare, and solve story sums.',
    badge: { name: 'Measurer', glyph: 'step' },
    lessons: [
      {
        id: 'cm', title: 'Metres and centimetres', mins: 5,
        goal: 'Measure with a ruler from 0, and choose centimetres or metres.',
        screens: [
          { type: 'number', text: 'One end of the pencil lines up with 0 on the ruler.', fig: R({ items: [{ kind: 'pencil', len: 7 }] }),
            ask: 'Which number is at the other end of the pencil?', answer: 7,
            wrong: { 0: 'That is where the pencil starts. Look at the other end, at its tip.', 6: 'Look at the very tip of the pencil. Follow it straight down to the ruler.', 8: 'Look at the very tip of the pencil. Follow it straight down to the ruler.' },
            hint: 'Follow the tip of the pencil straight down to the ruler.',
            why: 'The pencil starts at 0 and ends at 7.' },
          { type: 'say', title: 'Centimetres',
            text: `Short lengths are measured in ${term('centimetres')}. We write cm. The pencil starts at 0 and ends at 7, so it is 7 cm long.`,
            fig: R({ items: [{ kind: 'pencil', len: 7 }], showLen: true }) },
          { type: 'widget', text: 'This crayon is not lined up with 0.', ask: 'Move the crayon so it starts at 0.',
            widget: { type: 'lm-ruler', mode: 'move', items: [{ kind: 'crayon', len: 6, at: 3 }] },
            hint: 'Use the Left button. Watch the end of the crayon, not the edge of the ruler.',
            why: 'Now the crayon starts at 0 and ends at 6, so it is 6 cm long.' },
          { type: 'choice', fig: R({ items: [{ kind: 'key', len: 5, at: 2 }] }),
            ask: 'How long is the key?', options: ['7 cm', '5 cm', '6 cm', '2 cm'], answer: 1, cols: true,
            wrong: { 0: '7 is where the key ends. But the key does not start at 0. Where does it start?', 2: 'It looks like you counted the marks. Count the steps between the marks instead.', 3: '2 is where the key starts. How far is it from there to the other end?' },
            hint: 'Count the steps from one end of the key to the other.',
            why: 'The key starts at 2 and ends at 7. From 2 to 7 is 5 steps, so the key is 5 cm long.' },
          { type: 'widget', ask: 'Draw a line 9 cm long. It starts at 0.',
            widget: { type: 'lm-ruler', mode: 'draw', target: 9 },
            hint: 'Each step on the ruler is 1 cm. Where must the line stop?',
            why: 'The line goes from 0 to 9, so it is 9 cm long.' },
          { type: 'say', title: 'Metres',
            text: `Long lengths are measured in ${term('metres')}. We write m. A door is about 2 m tall. A metre is much longer than a centimetre.`,
            fig: { type: 'pic', scene: 'lm-door', alt: 'A child stands next to a door. The door is about 2 metres tall.' } },
          { type: 'sort', ask: 'Would you measure each one in cm or in m?', bins: ['cm', 'm'],
            items: [['a pencil', 0], ['an eraser', 0], ['a book', 0], ['a classroom', 1], ['a swimming pool', 1], ['a bus', 1]],
            hint: 'Is it short, like a pencil, or long, like a door?',
            why: 'A pencil, an eraser and a book are short, so we use cm. A classroom, a swimming pool and a bus are long, so we use m.' },
          { type: 'choice', text: 'Mei measured her pencil. She wrote: “My pencil is 15 m long.”', ask: 'What mistake did Mei make?',
            options: ['She wrote m, but it should be cm', 'She did not start at 0', 'Her pencil is too short to measure'], answer: 0,
            wrong: { 1: 'We cannot tell where she started. Look at the unit she wrote after 15.', 2: 'A ruler can measure a pencil. Look at the unit she wrote after 15.' },
            hint: 'Look at the unit after 15. Could a pencil be that long?',
            why: '15 m is longer than a classroom. A pencil is short, so it is measured in cm: 15 cm.' },
          { type: 'widget', text: 'This ruler is broken. It starts at 3.', ask: 'Draw a line 6 cm long, starting at 3.',
            widget: { type: 'lm-ruler', mode: 'draw', from: 3, to: 13, target: 6 },
            hint: 'The line starts at 3, not at 0. Count the steps as you go.',
            why: 'From 3, count on 6 steps: 4, 5, 6, 7, 8, 9. The line goes from 3 to 9, so it is 6 cm long.' },
        ],
        takeaways: ['Short lengths are measured in centimetres (cm). Long lengths are measured in metres (m).', 'Line up one end with 0. The number at the other end is the length.', 'If it does not start at 0, count the steps from one end to the other.'],
        say: { prompt: 'In your own words: how do you measure a crayon with a ruler?', ref: 'Line up one end of the crayon with 0. Read the number at the other end. That is how many centimetres long it is.' },
      },
      {
        id: 'kg', title: 'Kilograms and grams', mins: 5,
        goal: 'Compare masses on a balance, and choose kilograms or grams.',
        screens: [
          { type: 'choice', text: 'A pillow and a stone are on a balance.', fig: B(['pillow'], ['stone']),
            ask: 'Which is heavier?', options: ['The stone', 'The pillow'], answer: 0, cols: true,
            wrong: { 1: 'The pillow is bigger. But look at the balance: which side went down?' },
            hint: 'Look at which side of the balance is lower.',
            why: 'The side with the stone went down, so the stone is heavier. It is small, but it is heavy.' },
          { type: 'say', title: 'Heavier and lighter',
            text: `How heavy a thing is, is its ${term('mass')}. On a ${term('balance')}, the heavier side goes down. A bigger thing is not always heavier.`,
            fig: B(['pillow'], ['stone']) },
          { type: 'choice', fig: B(['rice'], ['ball']),
            ask: 'Which is lighter?', options: ['The ball', 'The bag of rice'], answer: 0, cols: true,
            wrong: { 1: 'The bag of rice is on the side that went down. Is that the lighter side?' },
            hint: 'Which side of the balance went up?',
            why: 'The side with the ball went up, so the ball is lighter. The ball is big, but it is light.' },
          { type: 'choice', text: `Heavy things are measured in ${term('kilograms')}. We write kg. Here are a pineapple and a 1 kg weight.`, fig: B(['pineapple'], ['kg1']),
            ask: 'Is the pineapple heavier or lighter than 1 kg?', options: ['Heavier than 1 kg', 'Lighter than 1 kg', 'Exactly 1 kg'], answer: 0,
            wrong: { 1: 'Find the pineapple’s side of the balance. Did it go up or down?', 2: 'If they were exactly the same, the balance would be level. Is it level?' },
            hint: 'Find the pineapple. Is its side lower or higher?',
            why: 'The side with the pineapple went down, so the pineapple is heavier than 1 kg.' },
          { type: 'say', title: 'Grams',
            text: `Light things are measured in ${term('grams')}. We write g. A strawberry is about 15 g. It is much lighter than 1 kg.`,
            fig: B(['strawberry'], ['kg1']) },
          { type: 'sort', ask: 'Would you measure each one in g or in kg?', bins: ['g', 'kg'],
            items: [['an egg', 0], ['an apple', 0], ['a pencil', 0], ['a bag of rice', 1], ['a watermelon', 1], ['a dog', 1]],
            hint: 'Is it light, like a strawberry, or heavy, like a pineapple?',
            why: 'An egg, an apple and a pencil are light, so we use g. A bag of rice, a watermelon and a dog are heavy, so we use kg.' },
          { type: 'choice', text: 'The book is heavier than the apple. Now look at the balance.', fig: B(['apple'], ['strawberry']),
            ask: 'Which is the heaviest of the three?', options: ['The book', 'The apple', 'The strawberry'], answer: 0,
            wrong: { 1: 'The apple is heavier than the strawberry. But read the words again: is anything heavier than the apple?', 2: 'The strawberry’s side went up. Is it heavy or light?' },
            hint: 'The balance shows you one thing. The words tell you another. Put them together.',
            why: 'The apple is heavier than the strawberry, and the book is heavier than the apple. So the book is the heaviest.' },
          { type: 'choice', text: 'Now the balance is level.', fig: B(['apple'], ['orange']),
            ask: 'What does that tell you?', options: ['The apple is as heavy as the orange', 'The apple is heavier', 'The orange is heavier'], answer: 0,
            wrong: { 1: 'If the apple were heavier, its side would go down. Did it?', 2: 'If the orange were heavier, its side would go down. Did it?' },
            hint: 'Look at the two sides. Is one lower than the other?',
            why: 'When a balance is level, the two sides have the same mass. The apple is as heavy as the orange.' },
          { type: 'number', text: 'The watermelon balances two 1 kg weights.', fig: B(['melon'], ['kg1', 'kg1']),
            ask: 'What is the mass of the watermelon?', answer: 2, unit: 'kg',
            wrong: { 1: 'There is more than one weight. Count all the weights on the other side.' },
            hint: 'The balance is level. Count the kilograms on the other side.',
            why: 'The balance is level, so the watermelon is as heavy as two 1 kg weights. 1 kg + 1 kg = 2 kg.' },
        ],
        takeaways: ['On a balance, the heavier side goes down.', 'A bigger thing is not always heavier.', 'Heavy things are measured in kilograms (kg). Light things are measured in grams (g).'],
        say: { prompt: 'In your own words: how can you tell which thing is heavier on a balance?', ref: 'The heavier thing makes its side of the balance go down. The lighter side goes up. Its size does not tell you.' },
      },
      {
        id: 'scales', title: 'Reading scales', mins: 5,
        goal: 'Read a weighing scale by counting the steps between the numbers first.',
        screens: [
          { type: 'number', text: `This is a ${term('weighing scale')}. Its pointer shows the mass of what is on it.`,
            fig: SC({ max: 10, step: 1, label: 1, value: 4, item: 'pumpkin' }),
            ask: 'What is the mass of the pumpkin?', answer: 4, unit: 'kg',
            wrong: { 3: 'Follow the pointer from the middle out to the numbers. Which number does it reach?', 5: 'Follow the pointer from the middle out to the numbers. Which number does it reach?' },
            hint: 'Follow the pointer from the middle out to the numbers.',
            why: 'The pointer is on 4, so the pumpkin is 4 kg.' },
          { type: 'choice', text: 'On this scale, not every step has a number.', fig: SC({ max: 20, step: 1, label: 5, value: 0, shade: [0, 5] }),
            ask: 'How much is each small step worth?', options: ['1 kg', '5 kg', '2 kg'], answer: 0, cols: true, big: true,
            wrong: { 1: '5 kg is the jump from one number to the next. How many small steps are in that jump?', 2: 'Count the small steps from 0 to 5 again, one at a time.' },
            hint: 'Count the small steps from 0 to 5.',
            why: 'There are 5 small steps from 0 to 5, so each step is 1 kg.' },
          { type: 'say', title: 'Count the steps first',
            text: 'Find two numbers next to each other, like 10 and 15. Count the steps between them. 5 steps make 5 kg, so each step is 1 kg.',
            fig: SC({ max: 20, step: 1, label: 5, value: 0, shade: [10, 15] }) },
          { type: 'number', fig: SC({ max: 20, step: 1, label: 5, value: 13, item: 'rice' }),
            ask: 'What is the mass of the bag of rice?', answer: 13, unit: 'kg',
            wrong: { 3: 'The pointer is past 10. Start counting from 10.', 15: 'The pointer has not reached 15 yet. Count on from 10.', 12: 'Count again, one step at a time from 10.', 14: 'Count again, one step at a time from 10.' },
            hint: 'Start at 10. Count on 1 kg for each step.',
            why: '10, 11, 12, 13. The bag of rice is 13 kg.' },
          { type: 'number', text: 'This scale has bigger steps.', fig: SC({ max: 40, step: 2, label: 10, value: 14, item: 'box' }),
            ask: 'What is the mass of the parcel?', answer: 14, unit: 'kg',
            wrong: { 12: 'That counts each step as 1 kg. Count the steps from 10 to 20 first.', 4: 'The pointer is past 10. Start counting from 10.' },
            hint: 'Count the steps from 10 to 20. What is each step worth?',
            why: 'From 10 to 20 there are 5 steps, so each step is 2 kg. 10, 12, 14. The parcel is 14 kg.' },
          { type: 'widget', text: 'A bag of potatoes is 26 kg.', ask: 'Move the pointer to show 26 kg.',
            widget: { type: 'lm-scale', max: 40, step: 2, label: 10, target: 26, item: 'rice', name: 'bag of potatoes' },
            hint: 'Find 20 first. What is each step worth on this scale?',
            why: 'Each step is 2 kg. From 20, count on in twos: 22, 24, 26. That is 3 steps after 20.' },
          { type: 'number', text: 'This scale measures in grams.', fig: SC({ max: 100, step: 5, label: 20, value: 55, unit: 'g', item: 'egg' }),
            ask: 'What is the mass of the egg?', answer: 55, unit: 'g',
            wrong: { 43: 'That counts each step as 1 g. Count the steps from 40 to 60 first.', 46: 'That counts each step as 2 g. Count the steps from 40 to 60 first.', 50: 'Count every step after 40, right up to the pointer.' },
            hint: 'Count the steps from 40 to 60. What is each step worth?',
            why: 'From 40 to 60 there are 4 steps, so each step is 5 g. 40, 45, 50, 55. The egg is 55 g.' },
          { type: 'choice', text: 'Lina says this apple is 103 g.', fig: SC({ max: 200, step: 10, label: 50, value: 130, unit: 'g', item: 'apple' }),
            ask: 'What is the mass of the apple?', options: ['130 g', '103 g', '115 g'], answer: 0, cols: true,
            wrong: { 1: 'That is Lina’s answer. She counted each step as 1 g. Count the steps from 100 to 150 first.', 2: 'That counts each step as 5 g. Count the steps from 100 to 150 again.' },
            hint: 'Count the steps from 100 to 150. What is each step worth?',
            why: 'From 100 to 150 there are 5 steps, so each step is 10 g. 100, 110, 120, 130. The apple is 130 g.' },
          { type: 'widget', text: 'A bag of sweets is 35 g.', ask: 'Move the pointer to show 35 g.',
            widget: { type: 'lm-scale', max: 100, step: 5, label: 20, unit: 'g', target: 35, item: 'bag' },
            hint: 'Find 20 first. What is each step worth on this scale?',
            why: 'Each step is 5 g. From 20, count on in fives: 25, 30, 35. That is 3 steps after 20.' },
        ],
        takeaways: ['Look at where the pointer points.', 'If not every step has a number, count the steps between two numbers first.', 'Then count on from a number to the pointer.'],
        say: { prompt: 'In your own words: how do you read a scale when not every step has a number?', ref: 'Find two numbers next to each other and count the steps between them. That tells me what each step is worth. Then I count on from a number to the pointer.' },
      },
      {
        id: 'story', title: 'Comparing and story sums', mins: 5,
        goal: 'Compare and order lengths and masses, and solve story sums with bar models.',
        screens: [
          { type: 'choice', fig: R({ items: [{ kind: 'pencil', len: 8, name: 'pencil' }, { kind: 'crayon', len: 5, name: 'crayon' }, { kind: 'straw', len: 12, name: 'straw' }] }),
            ask: 'Which is the longest?', options: ['The straw', 'The pencil', 'The crayon'], answer: 0,
            wrong: { 1: 'The pencil is longer than the crayon. Is anything longer still?', 2: 'The crayon is the shortest. Look for the one that reaches furthest along the ruler.' },
            hint: 'They all start at 0. Which one ends furthest along the ruler?',
            why: 'The straw is 12 cm, the pencil is 8 cm and the crayon is 5 cm. The straw is the longest.' },
          { type: 'say', title: 'Comparing',
            text: `To compare masses in the same unit, compare the numbers. Ali is 28 kg and Ben is 25 kg, so Ali is heavier. The ${term('heaviest')} has the greatest number.`,
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Ali', v: '28 kg', w: 28 }, { name: 'Ben', v: '25 kg', w: 25 }] } },
          { type: 'order', row: true, ask: 'Put the bags in order, from the lightest to the heaviest.', items: ['205 g', '250 g', '502 g', '520 g'],
            hint: 'Look at the hundreds first. Then look at the tens.',
            why: '205 g, 250 g, 502 g, 520 g. Look at the hundreds first, then the tens.' },
          { type: 'number', text: 'A red ribbon is 45 cm long. A blue ribbon is 30 cm long. Mum joins them end to end.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: '45 cm', w: 45, label: 'red' }, { v: '30 cm', w: 30, label: 'blue' }], total: '?' },
            ask: 'How long is the ribbon now?', answer: 75, unit: 'cm',
            wrong: { 15: 'That is the difference. Joining them end to end puts the two lengths together.' },
            hint: 'The two parts make the whole. Add them.',
            why: '45 cm + 30 cm = 75 cm. Keep the unit: the answer is in cm.' },
          { type: 'number', text: 'Ali is 128 cm tall. His little sister is 95 cm tall.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Ali', v: '128 cm', w: 128 }, { name: 'Sister', v: '95 cm', w: 95 }], diff: '?' },
            ask: 'How much taller is Ali?', answer: 33, unit: 'cm',
            wrong: { 223: 'That adds the two heights. “How much taller” means find the difference.', 133: 'Check the hundreds. You regrouped the 1 hundred into tens, so how many hundreds are left?' },
            hint: 'Take the shorter height away from the taller one.',
            why: `128 cm ${M} 95 cm = 33 cm. Ali is 33 cm taller.` },
          { type: 'number', text: 'A bag has 500 g of flour. Mei uses 180 g to bake a cake.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: '180 g', w: 180, label: 'used' }, { v: '?', w: 320, label: 'left' }], total: '500 g' },
            ask: 'How much flour is left?', answer: 320, unit: 'g',
            wrong: { 680: 'That adds. Mei used some flour, so there is less left.', 420: 'Check the hundreds. You regrouped 1 hundred into tens, so how many hundreds are left?' },
            hint: 'The whole bag is 500 g. Take away the part she used.',
            why: `500 g ${M} 180 g = 320 g. There is 320 g of flour left.` },
          { type: 'number', text: 'Mum puts a bag of potatoes on the scale. Then she takes out 3 kg of potatoes.',
            fig: SC({ max: 20, step: 1, label: 5, value: 12, item: 'rice', name: 'bag of potatoes' }),
            ask: 'What is the mass of the bag now?', answer: 9, unit: 'kg',
            wrong: { 12: 'That is the mass before Mum took any out. She took out 3 kg.', 15: 'That adds 3 kg. Mum took potatoes out, so the bag is lighter.' },
            hint: 'Read the scale first. Then take away the 3 kg she took out.',
            why: `The scale shows 12 kg. 12 kg ${M} 3 kg = 9 kg.` },
          { type: 'number', text: 'A box of books is 15 kg. A box of toys is 6 kg lighter.',
            fig: { type: 'bar', kind: 'compare', bars: [{ name: 'Books', v: '15 kg', w: 15 }, { name: 'Toys', v: '?', w: 9 }], diff: '6 kg' },
            ask: 'What is the mass of the two boxes together?', answer: 24, unit: 'kg',
            wrong: { 9: 'That is the box of toys. The question asks for both boxes together.', 21: 'That adds 15 and 6. Is the box of toys heavier or lighter than the box of books?' },
            hint: 'First find the mass of the box of toys.',
            hint2: `The box of toys is 15 kg ${M} 6 kg = 9 kg. Now add the two boxes.`,
            why: `The box of toys is 15 kg ${M} 6 kg = 9 kg. Together, 15 kg + 9 kg = 24 kg.` },
          { type: 'choice', text: 'These ribbons do not all start at 0.',
            fig: R({ items: [{ kind: 'ribbon', len: 9, at: 0, name: 'A' }, { kind: 'ribbon', len: 7, at: 4, name: 'B' }, { kind: 'ribbon', len: 6, at: 2, name: 'C' }] }),
            ask: 'Which ribbon is the longest?', options: ['Ribbon A', 'Ribbon B', 'Ribbon C'], answer: 0, keep: true,
            wrong: { 1: 'Ribbon B reaches furthest along the ruler. But where does it start? Count its steps.', 2: 'Count the steps from where Ribbon C starts to where it ends.' },
            hint: 'Find where each ribbon starts and ends. Count the steps for each one.',
            why: 'Ribbon A is 9 cm, Ribbon B is 7 cm and Ribbon C is 6 cm. Ribbon A is the longest, even though Ribbon B reaches further.' },
        ],
        takeaways: ['To compare in the same unit, compare the numbers.', 'Add and take away lengths and masses like numbers, and keep the unit.', 'A bar model shows whether to add or take away.'],
        say: { prompt: 'In your own words: how do you find how much taller one child is than another?', ref: 'Take the shorter height away from the taller height. The difference is how much taller, in centimetres.' },
      },
    ],
    keyIdeas: [
      { id: 'units', text: 'Short lengths are measured in <b>centimetres</b> (cm). Long lengths are measured in <b>metres</b> (m).', say: 'Would you measure a pencil in cm or in m?' },
      { id: 'zero', text: 'To measure with a ruler, line up one end with <b>0</b>. The number at the other end is the length.', say: 'How do you measure a pencil with a ruler?',
        fig: R({ items: [{ kind: 'pencil', len: 7 }], showLen: true }) },
      { id: 'steps', text: 'If a thing does not start at 0, count the <b>steps</b> from one end to the other.', say: 'A key starts at 2 and ends at 7. How long is it?' },
      { id: 'mass', text: 'Heavy things are measured in <b>kilograms</b> (kg). Light things are measured in <b>grams</b> (g).', say: 'Would you measure an apple in g or in kg?' },
      { id: 'balance', text: 'On a <b>balance</b>, the heavier side goes down. A bigger thing is not always heavier.', say: 'How can you tell which thing is heavier on a balance?',
        fig: B(['pillow'], ['stone']) },
      { id: 'scale', text: 'To read a <b>scale</b>, count the steps between two numbers first. Then count on from a number to the pointer.', say: 'How do you read a scale when not every step has a number?' },
      { id: 'sums', text: 'Add and take away lengths and masses like numbers, and <b>keep the unit</b>: 45 cm + 30 cm = 75 cm.', say: 'What is 45 cm + 30 cm?' },
    ],
    glossary: [
      { term: 'centimetre, cm', def: 'A unit for short lengths. We write 7 centimetres as 7 cm.' },
      { term: 'metre, m', def: 'A unit for long lengths. A door is about 2 m tall.' },
      { term: 'gram, g', def: 'A unit for the mass of light things. A strawberry is about 15 g.' },
      { term: 'kilogram, kg', def: 'A unit for the mass of heavy things. A bag of rice can be 5 kg.' },
      { term: 'mass', def: 'How heavy something is. We can measure mass on a weighing scale.' },
      { term: 'balance', def: 'It compares two masses. The heavier side goes down.' },
    ],
    quiz: [
      { type: 'number', lesson: 'cm', fig: R({ items: [{ kind: 'nail', len: 6, at: 3 }] }), ask: 'How long is the nail?', answer: 6, unit: 'cm',
        why: 'The nail starts at 3 and ends at 9. From 3 to 9 is 6 steps, so it is 6 cm long.' },
      { type: 'choice', lesson: 'cm', ask: 'Which would you measure in metres?', options: ['The length of a football field', 'The length of a crayon', 'The length of a spoon'], answer: 0,
        why: 'A football field is very long, so we measure it in metres. A crayon and a spoon are short, so we use centimetres.' },
      { type: 'choice', lesson: 'kg', fig: B(['pillow'], ['book']), ask: 'Which is lighter?', options: ['The pillow', 'The book'], answer: 0, cols: true,
        why: 'The side with the pillow went up, so the pillow is lighter, even though it is bigger.' },
      { type: 'choice', lesson: 'kg', ask: 'Which unit would you use for the mass of a bag of rice?', options: ['kg', 'g', 'cm', 'm'], answer: 0, cols: true, big: true,
        why: 'A bag of rice is heavy, so we use kilograms. cm and m are for lengths, not masses.' },
      { type: 'number', lesson: 'scales', fig: SC({ max: 20, step: 1, label: 5, value: 17, item: 'pumpkin' }), ask: 'What is the mass of the pumpkin?', answer: 17, unit: 'kg',
        why: 'Each step is 1 kg. 15, 16, 17. The pumpkin is 17 kg.' },
      { type: 'number', lesson: 'scales', fig: SC({ max: 40, step: 2, label: 10, value: 34, item: 'box' }), ask: 'What is the mass of the parcel?', answer: 34, unit: 'kg',
        why: 'From 30 to 40 there are 5 steps, so each step is 2 kg. 30, 32, 34. The parcel is 34 kg.' },
      { type: 'number', lesson: 'story', text: 'A rope is 85 m long. Raju cuts off 27 m.', ask: 'How long is the rope now?', answer: 58, unit: 'm',
        why: `85 m ${M} 27 m = 58 m.` },
      { type: 'number', lesson: 'story', text: 'Sam’s bag is 3 kg. Tom’s bag is 2 kg heavier than Sam’s.', ask: 'What is the mass of the two bags together?', answer: 8, unit: 'kg',
        why: 'Tom’s bag is 3 kg + 2 kg = 5 kg. Together, 3 kg + 5 kg = 8 kg.' },
    ],
    explain: [
      { q: 'Ken measured a crayon. It starts at 1 on the ruler and ends at 8. He says the crayon is 8 cm long. Is he right? Tell me why.',
        fig: R({ items: [{ kind: 'crayon', len: 7, at: 1 }] }),
        points: ['No, the crayon is 7 cm long.', 'The crayon does not start at 0.', 'Count the steps from 1 to 8, or line the crayon up with 0 first.'],
        model: 'Ken is not right. The crayon starts at 1, not at 0, so 8 is not its length. From 1 to 8 is 7 steps, so the crayon is 7 cm long.' },
      { q: 'A big pillow and a small stone are on a balance. The side with the stone goes down. Ali says the pillow must be heavier, because it is bigger. Is he right? Tell me why.',
        fig: B(['pillow'], ['stone']),
        points: ['No, the stone is heavier.', 'On a balance, the heavier side goes down.', 'A bigger thing is not always heavier.'],
        model: 'Ali is not right. The side with the stone went down, and the heavier side of a balance goes down. So the stone is heavier. A big thing can be light.' },
    ],
    simulate: [
      { title: 'Measure with a ruler', intro: 'Move the pencil along the ruler. The words tell you where it starts and ends.',
        widget: { type: 'lm-ruler', mode: 'move', items: [{ kind: 'pencil', len: 7, at: 3 }] },
        prompts: ['Move the pencil so it starts at 0. Where does it end?', 'Move it so it starts at 4. Where does it end now? Is it still 7 cm long?', 'Move it to the very edge of the ruler. Why is that not a good place to start?'] },
      { title: 'Balance it', intro: 'Tap a thing to put it on the balance. Tap it again to take it off.',
        widget: { type: 'lm-balance', tray: ['pillow', 'stone', 'apple', 'orange', 'pineapple', 'kg1'] },
        prompts: ['Put the pillow and the stone on the balance. Which side goes down?', 'Find something heavier than the 1 kg weight.', 'Find two things that balance. What does a level balance tell you?'] },
      { title: 'Read and set the scale', intro: 'Count the steps between two numbers first.',
        screens: [
          { type: 'number', fig: SC({ max: 20, step: 1, label: 5, value: 8, item: 'pumpkin' }), ask: 'What is the mass of the pumpkin?', answer: 8, unit: 'kg',
            hint: 'Each step is 1 kg. Count on from 5.', why: '5, 6, 7, 8. The pumpkin is 8 kg.' },
          { type: 'number', fig: SC({ max: 40, step: 2, label: 10, value: 22, item: 'rice', name: 'bag of flour' }), ask: 'What is the mass of the bag of flour?', answer: 22, unit: 'kg',
            hint: 'Count the steps from 20 to 30 first.', why: 'Each step is 2 kg. 20, 22. The bag of flour is 22 kg.' },
          { type: 'widget', ask: 'Move the pointer to show 70 g.', widget: { type: 'lm-scale', max: 200, step: 10, label: 50, unit: 'g', target: 70 },
            hint: 'Find 50 first. What is each step worth?', why: 'Each step is 10 g. 50, 60, 70: that is 2 steps after 50.' },
          { type: 'number', fig: SC({ max: 100, step: 5, label: 20, value: 85, unit: 'g', item: 'egg' }), ask: 'What is the mass of the egg?', answer: 85, unit: 'g',
            hint: 'Count the steps from 80 to 100. What is each step worth?', why: 'Each step is 5 g. 80, 85. The egg is 85 g.' },
          { type: 'number', text: 'A pumpkin is 8 kg. A watermelon is 5 kg.', ask: 'How much heavier is the pumpkin?', answer: 3, unit: 'kg',
            hint: 'Find the difference: take the smaller mass from the bigger one.', why: `8 kg ${M} 5 kg = 3 kg.` },
        ] },
    ],
  });
})();
