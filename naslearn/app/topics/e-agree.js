/* NasLearn · English · Is or are? (Primary 2 grammar)
   Making the doing word agree with who it is about: is for one, are for more
   than one and with you; was for one and with I, were for more than one and
   with you; has for one, have for more than one and with I and you; in the
   simple present one person or thing takes an s on the doing word (the boy
   runs) and more than one does not (the boys run), with I and you taking no s.
   Left out on purpose: a naming word in between ("The box of pencils is"),
   and "am", except where "I am" appears in the Play switcher.
   Topic scenes (prefix agr): cats asleep, children in the park, birds on a
   branch, a muddy dog, stars at night, the beach, kites, a giraffe, a girl
   skipping. Topic CSS: agr-t, agr-div, agr-str, agr-ring, agr-z, agr-br,
   agr-rope and the widget classes below.
   Two widgets of its own, registered here:
     agr-fix   tap a doing word with a line under it to change it (is and
               are, runs and run); Check marks the ones that do not match
     agr-flip  tap who it is about (I, you, he, the dogs ...); the sentences
               below change to match. A figure or a free interactive. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const hs = (t) => `<span class="agr-s">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('e-agree', `
.pic-svg .agr-t{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .agr-div{stroke:var(--line2);stroke-dasharray:3 4}
.pic-svg .agr-str{fill:none;stroke:var(--ink3);stroke-width:1.4}
.pic-svg .agr-ring{fill:none;stroke:var(--subj);stroke-width:2.2;stroke-dasharray:7 5}
.pic-svg .agr-z{fill:none;stroke:var(--ink3);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .agr-br{stroke-width:6}
.pic-svg .agr-mud{fill:var(--line2);stroke:var(--ink2);stroke-width:1}
.pic-svg .agr-rope{fill:none;stroke:var(--subj);stroke-width:3;stroke-linecap:round}
.agr-s{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
.agr{display:grid;gap:14px}
.agr-text{font-size:24px;line-height:2.3}
.agr-w{appearance:none;display:inline-flex;align-items:center;min-height:46px;padding:0 8px;margin:0 1px;vertical-align:middle;font:inherit;line-height:1.2;color:var(--ink);background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px;cursor:pointer;touch-action:manipulation}
.agr-w:hover{background:var(--bg2)}
.agr-w.ch{border-bottom-style:solid;background:var(--soft);font-weight:700;color:var(--subj)}
.agr-w.right{border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.agr-w.wrong{border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.agr-note{font-size:16.5px;color:var(--ink2);text-align:center;min-height:24px}
.agr-flip{display:grid;gap:12px}
.agr-who{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.agr-chip{appearance:none;font:700 19px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;min-width:52px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.agr-chip:hover{border-color:var(--ink3)}
.agr-chip:active{transform:translateY(2px)}
.agr-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.agr-lines{display:grid;gap:2px;justify-items:center}
.agr-ln{font-size:22px;line-height:1.5;text-align:center}
.agr-v{display:inline-block;color:var(--subj);font-weight:700;padding:0 3px;border-bottom:3px solid var(--subj)}
.agr-v.new{animation:agr-pop .35s ease-out}
@keyframes agr-pop{from{transform:scale(1.3)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.agr-v.new{animation:none}}
.agr-tab{display:grid;gap:6px;width:100%;max-width:330px;margin:0 auto}
.agr-tab>div{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:8px;align-items:center}
.agr-tab span{font-size:15.5px;font-weight:700;color:var(--ink3);text-align:center;line-height:1.25}
.agr-tab b{font:400 26px var(--text);text-align:center;padding:6px 4px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.agr-tab b+b{border-color:var(--subj);background:var(--soft)}
`);

  /* ---------- agr-fix: tap a doing word to change it ----------
     cfg: text, with each word that can change in square brackets: [is|*are] shows "is" and changes
          to "are"; the star marks the right one. [*is|are] shows "is", which is already right.
          wrong { word: 'message' } replaces the built in message when that word is in a place where
          it does not match (use it for I and you, which the built in messages do not know about).
     Each tap swaps the word for the other one. Check marks the words that do not match.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('agr-fix', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const bits = [], slots = [];
    const re = /\[([^\]]+)\]/g;
    let at = 0, m;
    while ((m = re.exec(cfg.text))) {
      if (m.index > at) bits.push(cfg.text.slice(at, m.index));
      const [a, b] = m[1].split('|');
      const A = a.replace(/^\*/, ''), B = (b || a).replace(/^\*/, '');
      slots.push({ a: A, b: B, cur: A, want: /^\*/.test(b || '') ? B : A, mark: '' });
      bits.push({ k: slots.length - 1 });
      at = re.lastIndex;
    }
    if (at < cfg.text.length) bits.push(cfg.text.slice(at));
    let touched = false, locked = false;
    const w = el('div', 'agr');
    w.innerHTML = '<div class="agr-text"></div><div class="agr-note" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.agr-text'), note = w.querySelector('.agr-note');
    const TAP = 'Tap a word with a line under it to change it.';
    note.textContent = TAP;
    const other = (s) => (s.cur === s.a ? s.b : s.a);
    const plain = () => bits.map((b) => (typeof b === 'string' ? b : slots[b.k].cur)).join('');

    function paint() {
      txt.innerHTML = bits.map((b) => {
        if (typeof b === 'string') return esc(b);
        const s = slots[b.k];
        return `<button type="button" class="agr-w${s.cur !== s.a ? ' ch' : ''}${s.mark ? ' ' + s.mark : ''}" data-k="${b.k}" aria-label="${esc(s.cur)}. Tap to change it to ${esc(other(s))}.">${esc(s.cur)}</button>`;
      }).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const wb = ev.target.closest('[data-k]'); if (!wb) return;
      const k = +wb.dataset.k, s = slots[k], was = s.cur;
      s.cur = other(s);
      slots.forEach((x) => { x.mark = ''; });
      touched = true; S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(s.cur);
      note.textContent = `“${was}” is now “${s.cur}”.`;
      paint(); ctx.changed();
      if (ev.detail === 0) { const f = txt.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    paint();

    /** What this word shows, said kindly, without naming the word that fits. */
    function about(s) {
      const c = s.cur.toLowerCase(), o = other(s).toLowerCase(), C = s.cur;
      if (cfg.wrong && cfg.wrong[c]) return cfg.wrong[c];
      if (c === 'is' || c === 'was') return `“${C}” is for one person or thing. Who is it about here?`;
      if (c === 'has') return `“${C}” is for one person or thing, like he, she or the dog. Who is it about here?`;
      if (c === 'are' || c === 'were') return `“${C}” is for more than one, or for you. Who is it about here?`;
      if (c === 'have') return `“${C}” is for more than one, and for I and you. Who is it about here?`;
      if (c.length > o.length && /s$/.test(c)) return `“${C}” ends in s. That is for one person or thing, like he, she or the dog. Who is doing it here?`;
      return `“${C}” has no s. That is for more than one, and for I and you. Who is doing it here?`;
    }

    return {
      speak: () => plain(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        // a word she changed away from the right one says the most about her thinking, so it speaks first
        const bad = slots.filter((s) => s.cur !== s.want).sort((x, y) => (y.a === y.want) - (x.a === x.want));
        slots.forEach((s) => { s.mark = s.cur !== s.want ? 'wrong' : ''; });
        if (!bad.length) {
          slots.forEach((s) => { s.mark = s.a !== s.want ? 'right' : ''; });
          paint(); note.textContent = plain();
          return { ok: true };
        }
        paint();
        note.textContent = bad.length === 1 ? 'The word marked needs another look.' : 'The words marked need another look.';
        return { ok: false, msg: about(bad[0]) };
      },
      retry() { slots.forEach((s) => { s.mark = ''; }); note.textContent = TAP; paint(); },
      reveal() {
        slots.forEach((s) => { s.cur = s.want; s.mark = s.a !== s.want ? 'right' : ''; });
        touched = true; note.textContent = plain(); paint();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- drawings shared by the scenes and agr-flip ---------- */
  const P = S.PERSON;
  const place = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const label = (x, y, t) => `<text class="agr-t" x="${x}" y="${y}">${t}</text>`;
  /** A dog facing right, standing on (0, 0). */
  const DOG = '<path class="ink" d="M-20 -28q-12 -4 -11 -16"/><path class="ink" d="M-14 -20v20M-6 -19v19M8 -19v19M15 -20v20"/>'
    + '<ellipse class="dye" cx="0" cy="-27" rx="22" ry="11"/><circle class="dye" cx="22" cy="-38" r="10"/>'
    + '<path class="dye" d="M15 -46q-8 2 -6 13q6 -1 8 -8z"/><circle class="dot" cx="25" cy="-40" r="1.6"/><circle class="dot" cx="32" cy="-36" r="2"/>';
  /** A cat curled up asleep, lying on (0, 0). */
  const CAT = '<path class="fill" d="M12 -27L11 -38L19 -31ZM28 -27L29 -38L21 -31Z"/><ellipse class="fill" cx="0" cy="-13" rx="24" ry="13"/>'
    + '<circle class="fill" cx="20" cy="-21" r="11"/><path class="ink" d="M15 -21q2 2 4 0M23 -21q2 2 4 0M-23 -9q-4 11 12 9"/>';
  const ZZ = '<path class="agr-z" d="M30 -40h7l-7 7h7M39 -53h9l-9 9h9"/>';
  /** A small bird perched on (0, 0). */
  const BIRD = '<path class="ink" d="M-2 -4v4M3 -4v4"/><path class="dye" d="M-10 -14l-11 -3 4 9z"/><ellipse class="dye" cx="0" cy="-12" rx="12" ry="9"/>'
    + '<circle class="dye" cx="10" cy="-22" r="7"/><path class="kin" d="M16 -24l7 2-7 3z"/><circle class="dot" cx="12" cy="-23" r="1.4"/><path class="ink" d="M-5 -13q5 4 10 0"/>';
  /** A kite with its top at (x, y), on a string held at (hx, hy). */
  const kite = (x, y, hx, hy) => `<path class="agr-str" d="M${hx} ${hy}L${x} ${y + 39}"/><path class="dye" d="M${x} ${y}l16 17-16 22-16-22z"/>`
    + `<path class="ink" d="M${x} ${y}v39M${x - 16} ${y + 17}h32M${x} ${y + 39}c-5 6 5 10 0 16"/>`;
  const star = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path class="kin" d="${d}Z"/>`; };
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;

  /* ---------- scenes ---------- */
  S.scene('agr-cats', ground(146) + '<line class="agr-div" x1="124" y1="14" x2="124" y2="150"/>'
    + place(48, 146, 1.45, CAT + ZZ) + place(162, 146, 1, CAT + ZZ) + place(221, 146, 1, CAT + ZZ) + place(280, 146, 1, CAT + ZZ)
    + label(58, 168, 'one cat') + label(228, 168, 'three cats'));
  S.scene('agr-kids', ground(150) + '<rect class="fill" x="44" y="92" width="14" height="58" rx="2"/><circle class="dye" cx="51" cy="74" r="32"/>'
    + P(140, 150, 0.95, { run: true }) + P(205, 150, 0.95, { hair: 'long', armUp: true, armUp2: true }) + P(270, 150, 0.95, { armUp2: true })
    + '<circle class="kin" cx="238" cy="44" r="9"/>');
  S.scene('agr-birds', '<circle class="kin" cx="292" cy="38" r="18"/><path class="ink agr-br" d="M10 124Q120 112 330 128"/>'
    + '<ellipse class="dye" cx="44" cy="110" rx="15" ry="7" transform="rotate(-24 44 110)"/><ellipse class="dye" cx="70" cy="126" rx="15" ry="7" transform="rotate(20 70 126)"/>'
    + '<ellipse class="dye" cx="300" cy="114" rx="15" ry="7" transform="rotate(18 300 114)"/>'
    + place(112, 116, 1.6, BIRD) + place(178, 117, 1.6, BIRD) + place(242, 119, 1.6, BIRD));
  S.scene('agr-mud', '<circle class="kin" cx="300" cy="36" r="16"/>' + ground(150) + '<ellipse class="soft" cx="166" cy="150" rx="104" ry="11"/>'
    + place(160, 150, 1.9, DOG)
    + '<circle class="agr-mud" cx="146" cy="100" r="4.5"/><circle class="agr-mud" cx="168" cy="93" r="3.5"/><circle class="agr-mud" cx="180" cy="106" r="4"/><circle class="agr-mud" cx="152" cy="111" r="3"/><circle class="agr-mud" cx="203" cy="80" r="3"/>'
    + '<path class="ink" d="M80 140q-6-8-2-14M254 140q6-8 2-14M96 132l-6-6M238 132l6-6" opacity=".6"/>');
  S.scene('agr-stars', ground(150) + '<path class="kin" d="M80 24A24 24 0 0 0 80 72A12 24 0 0 1 80 24Z"/>'
    + star(150, 40, 9) + star(204, 24, 7) + star(252, 54, 10) + star(304, 28, 8) + star(128, 88, 6) + star(312, 84, 7) + star(36, 100, 6)
    + '<path class="fill" d="M196 150v-40l32 -26 32 26v40z"/><rect class="kin" x="220" y="116" width="16" height="16" rx="2"/>');
  S.scene('agr-beach', '<path class="soft" d="M10 62h320v46H10z"/><path class="ink" d="M20 76q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0M20 94q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".5"/>'
    + ground(150) + '<circle class="kin" cx="290" cy="30" r="16"/>'
    + P(96, 150, 0.95, { armUp: true, armUp2: true }) + P(254, 150, 0.95, { hair: 'long', armUp2: true })
    + '<path class="paper" d="M152 150V124h6v-6h6v6h8v-6h6v6h8v-6h6v6h6V150Z"/><path class="ink" d="M175 118V98"/><path class="dye" d="M175 98l14 5-14 5z"/>');
  S.scene('agr-kites', ground(150) + '<line class="agr-div" x1="122" y1="14" x2="122" y2="150"/>'
    + P(52, 150, 0.9, { hair: 'long', armUp2: true }) + kite(92, 18, 73.6, 92.4)
    + P(178, 150, 0.9, { hair: 'long', armUp2: true }) + kite(216, 14, 199.6, 92.4)
    + P(262, 150, 0.9, { armUp2: true }) + kite(302, 22, 283.6, 92.4)
    + label(56, 168, 'Mei') + label(222, 168, 'Lily and Ben'));
  S.scene('agr-giraffe', ground(150) + '<rect class="fill" x="282" y="86" width="12" height="64" rx="2"/><circle class="dye" cx="288" cy="68" r="30"/>'
    + '<path class="ink" d="M108 98q-10 8 -8 22"/>'
    + '<rect class="fill" x="116" y="108" width="9" height="42" rx="3"/><rect class="fill" x="132" y="112" width="9" height="38" rx="3"/><rect class="fill" x="162" y="112" width="9" height="38" rx="3"/><rect class="fill" x="176" y="108" width="9" height="42" rx="3"/>'
    + '<ellipse class="fill" cx="150" cy="102" rx="44" ry="20"/><path class="fill" d="M170 96L196 34L210 38L190 106Z"/>'
    + '<path class="ink" d="M206 24l-2-10M214 24l1-10"/><circle class="dot" cx="204" cy="13" r="2.4"/><circle class="dot" cx="215" cy="13" r="2.4"/>'
    + '<ellipse class="fill" cx="214" cy="32" rx="17" ry="9" transform="rotate(14 214 32)"/><path class="fill" d="M200 28l-10-4 8 9z"/><circle class="dot" cx="214" cy="29" r="1.8"/>'
    + [[132, 96, 6], [152, 94, 7], [171, 104, 6], [138, 110, 5], [158, 112, 5], [190, 70, 4], [197, 52, 4], [184, 88, 4]].map(([x, y, r]) => `<circle class="dye" cx="${x}" cy="${y}" r="${r}"/>`).join(''));
  S.scene('agr-skip', ground(160) + P(170, 132, 1.15, { hair: 'long' }) + '<path class="agr-rope" d="M142.4 104.4C112 -16 228 -16 197.6 104.4"/>'
    + '<path class="ink" d="M162 148h-14M192 148h-14" opacity=".5"/><circle class="kin" cx="54" cy="40" r="16"/>');

  /* ---------- agr-flip: who is it about? The sentences change to match ----------
     cfg: who (keys from WHO below, in the order to show them; default all nine),
          rows (keys from ROWS below; default all four), start (a key from who).
     A figure or a free interactive: nothing is marked. */
  const WHO = {
    i: { w: 'I', chip: 'I', k: 'i', cap: 'the one talking' },
    you: { w: 'You', chip: 'you', k: 'you', cap: 'the one I talk to' },
    he: { w: 'He', chip: 'he', k: 'one', cap: 'one boy' },
    she: { w: 'She', chip: 'she', k: 'one', cap: 'one girl' },
    it: { w: 'It', chip: 'it', k: 'one', cap: 'one dog' },
    we: { w: 'We', chip: 'we', k: 'more', cap: 'me and others' },
    they: { w: 'They', chip: 'they', k: 'more', cap: 'more than one' },
    dog: { w: 'The dog', chip: 'the dog', k: 'one', cap: 'one dog' },
    dogs: { w: 'The dogs', chip: 'the dogs', k: 'more', cap: 'three dogs' },
  };
  const ROWS = {
    be: { one: 'is', more: 'are', you: 'are', i: 'am', end: 'happy.' },
    past: { one: 'was', more: 'were', you: 'were', i: 'was', end: 'happy yesterday.' },
    have: { one: 'has', more: 'have', you: 'have', i: 'have', end: 'a ball.' },
    run: { one: 'runs', more: 'run', you: 'run', i: 'run', end: 'fast.' },
  };
  const FG = 88;
  const kid = (x, o) => P(x, FG, 0.95, o || {});
  const talk = (x) => `<path class="ink" d="M${x} 22l9 -5M${x + 2} 30h11M${x} 38l9 5" opacity=".7"/>`;
  const DRAW = {
    i: () => kid(170, { hair: 'long' }) + talk(190),
    you: () => kid(188) + '<path class="ink" d="M110 38h46M148 30l8 8-8 8"/>',
    he: () => kid(170),
    she: () => kid(170, { hair: 'long' }),
    it: () => place(164, FG, 1.4, DOG),
    we: () => '<ellipse class="agr-ring" cx="170" cy="50" rx="64" ry="44"/>' + kid(144, { hair: 'long' }) + kid(196),
    they: () => kid(110) + kid(170, { hair: 'long' }) + kid(230),
    dog: () => place(164, FG, 1.4, DOG),
    dogs: () => place(84, FG, 1.1, DOG) + place(166, FG, 1.1, DOG) + place(248, FG, 1.1, DOG),
  };
  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

  S.widget('agr-flip', (host, cfg) => {
    const who = (cfg.who || Object.keys(WHO)).filter((k) => WHO[k]);
    const rows = (cfg.rows || Object.keys(ROWS)).filter((k) => ROWS[k]);
    let cur = who.includes(cfg.start) ? cfg.start : who[0];
    const w = el('div', 'agr-flip');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 110" role="img"></svg>
      <div class="agr-who" role="group" aria-label="Who is it about?">${who.map((k) => `<button type="button" class="agr-chip" data-w="${k}" aria-pressed="false">${esc(WHO[k].chip)}</button>`).join('')}</div>
      <div class="agr-lines"></div><div class="agr-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), lns = w.querySelector('.agr-lines'), note = w.querySelector('.agr-note');
    const formOf = (r, k) => ROWS[r][WHO[k].k];
    const sentence = (r, k) => `${WHO[k].w} ${formOf(r, k)} ${ROWS[r].end}`;
    function paint(fresh) {
      const W = WHO[cur];
      svg.innerHTML = `<line class="ground" x1="40" y1="${FG}" x2="300" y2="${FG}"/>${DRAW[cur]()}${label(170, 106, W.cap)}`;
      svg.setAttribute('aria-label', `${W.chip}: ${W.cap}`);
      lns.innerHTML = rows.map((r) => `<div class="agr-ln">${esc(W.w)} <span class="agr-v${fresh ? ' new' : ''}">${esc(formOf(r, cur))}</span> ${esc(ROWS[r].end)}</div>`).join('');
      w.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.w === cur)));
      const forms = and(rows.map((r) => formOf(r, cur)));
      note.textContent = W.k === 'i' ? `“I” is special. It takes ${forms}.`
        : W.k === 'you' ? `“you” is special. It takes ${forms}, even for one person.`
        : W.k === 'one' ? `“${W.chip}” is just one, so: ${forms}.`
        : `“${W.chip}” is more than one, so: ${forms}.`;
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-w]'); if (!b) return;
      cur = b.dataset.w; S.sfx('tap');
      paint(!S.reducedMotion());
      if (S.pref('readAloud', false)) S.speak(rows.map((r) => sentence(r, cur)).join(' '));
    });
    paint(false);
    return {
      speak: () => rows.map((r) => sentence(r, cur)).join(' '),
      ready: () => true,
      check: () => ({ ok: true }),
      retry() {},
      reveal() {},
      lock() {},
      destroy() {},
    };
  });

  const CATS = pic('agr-cats', 'On the left, one cat is asleep. On the right, three cats are asleep.');

  window.Studio.topic({
    id: 'e-agree', subject: 'english', title: 'Is or are?',
    unit: 'Grammar',
    blurb: 'Make the doing word match who it is about: is or are, was or were, has or have, runs or run. Then find the word that does not match, and fix it.',
    badge: { name: 'Word matcher', glyph: 'fix' },
    lessons: [
      {
        id: 'isare', title: 'Is or are', mins: 5,
        goal: 'Use is for one, and are for more than one and with you.',
        screens: [
          { type: 'choice', fig: CATS, text: '“The cat is asleep.” Now look at the three cats.', ask: '“The three cats … asleep.” Which word fits?',
            options: ['are', 'is'], answer: 0, cols: true,
            wrong: { 1: 'Read it out loud: “The three cats is asleep.” Does it sound right?' },
            hint: 'Count the cats. Is it one cat, or more than one?',
            why: '“The three cats are asleep.” Is goes with one cat. Are goes with more than one.' },
          { type: 'say', title: 'Is and are',
            text: `Use “is” for one person or thing. Use “are” for more than one. When the words match like this, we say they ${term('agree')}.`,
            fig: lines(`The cat ${hl('is')} asleep.`, `The cats ${hl('are')} asleep.`) },
          { type: 'sort', ask: 'Which word goes with each one: is or are?', bins: ['is', 'are'],
            items: [['the dog', 0], ['the dogs', 1], ['my sister', 0], ['the children', 1], ['Ali and Mei', 1], ['a bird', 0]],
            hint: 'Count. Is it one, or more than one?',
            why: 'The dog, my sister and a bird are one each, so they go with is. The dogs, the children, and Ali and Mei are more than one, so they go with are.' },
          { type: 'fill', fig: pic('agr-kids', 'Three children play in the park with a ball.'), template: 'The children {0} in the park.', bank: ['are', 'is'], answers: ['are'],
            ask: 'Which word fits?',
            wrong: { is: '“Is” is for one. How many children can you see?' },
            hint: 'Count the children in the picture.',
            why: '“The children are in the park.” Children means more than one child, so we use are.' },
          { type: 'choice', text: 'Ali says to Mei, “You … my best friend.”', ask: 'Which word fits?',
            options: ['are', 'is'], answer: 0, cols: true,
            wrong: { 1: '“You” is a special word. Read “you is” out loud. Does it sound right?' },
            hint: 'Read the sentence out loud with each word.',
            why: '“You are my best friend.” You always goes with are, even when you means one person.' },
          { type: 'widget', ask: 'One word does not match. Tap it.',
            widget: { type: 'mark', text: 'The birds is in the tree.', answers: [2], what: 'mistake', whats: 'mistakes',
              notes: { birds: '“birds” is fine. It tells us there is more than one bird. Which word does not match it?' } },
            hint: 'How many birds are there? Which word goes with that?',
            why: '“The birds is” does not match. There is more than one bird, so it should be “The birds are in the tree.”' },
          { type: 'widget', ask: 'Fix the word that does not match. Tap it to change it.',
            widget: { type: 'agr-fix', text: 'My friends [is|*are] kind. Mei [*is|are] kind too.' },
            hint: 'Read each sentence. Who is it about?',
            why: '“My friends are kind. Mei is kind too.” Friends means more than one, so are. Mei is one girl, so is.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'puppies', 'are', 'hungry', '.'], extra: ['is'],
              wrong: { is: '“Is” is for one. How many puppies are there?' } },
            why: '“The puppies are hungry.” There is more than one puppy, so we use are.' },
          { type: 'write', fig: pic('agr-birds', 'Three birds sit on a branch in the sun.'), ask: 'Write a sentence about the birds. Use are.', need: ['are'], min: 3,
            short: 'Add a few more words. Where are the birds?',
            example: 'The birds are on the branch.',
            hint: 'Start with the birds, then say where they sit.',
            why: 'There is more than one bird, so are matches.' },
        ],
        takeaways: ['Use is for one: the cat is asleep.', 'Use are for more than one: the cats are asleep.', 'You always goes with are: you are my friend.'],
        say: { prompt: 'In your own words: when do you use is, and when do you use are?', ref: 'Use is for one person or thing. Use are for more than one, and with you.' },
      },
      {
        id: 'waswere', title: 'Was or were', mins: 5,
        goal: 'Use was for one, and were for more than one and with you.',
        screens: [
          { type: 'choice', fig: pic('agr-mud', 'A muddy dog stands in a puddle.'), text: '“Today the dog is muddy.”', ask: '“Yesterday the dog … muddy.” Which word fits?',
            options: ['was', 'were', 'is'], answer: 0, cols: true,
            wrong: { 1: '“Were” is for more than one. How many dogs are there?', 2: '“Is” tells about now. Yesterday is over.' },
            hint: 'Yesterday has already happened. How many dogs are there?',
            why: '“Yesterday the dog was muddy.” Was is like is, for one, but in the past.' },
          { type: 'say', title: 'Was and were',
            text: 'For the past, “is” becomes “was”, and “are” becomes “were”.',
            fig: box('<div class="agr-tab"><div><span></span><span>Now</span><span>Past</span></div><div><span>One</span><b>is</b><b>was</b></div><div><span>More than one</span><b>are</b><b>were</b></div></div>') },
          { type: 'fill', fig: pic('agr-stars', 'A night sky with a moon and many stars over a house.'), template: 'Last night, the stars {0} bright.', bank: ['were', 'was'], answers: ['were'],
            ask: 'Which word fits?',
            wrong: { was: '“Was” is for one. How many stars can you see?' },
            hint: 'Look at the stars. Is there one, or more than one?',
            why: '“Last night, the stars were bright.” More than one star, in the past, so were.' },
          { type: 'sort', ask: 'Which word goes with each one: was or were?', bins: ['was', 'were'],
            items: [['the moon', 0], ['the stars', 1], ['my teacher', 0], ['my feet', 1], ['the bus', 0], ['we', 1]],
            hint: 'Is it one, or more than one?',
            why: 'The moon, my teacher and the bus are one each, so was. The stars, my feet and we are more than one, so were.' },
          { type: 'choice', text: 'Mum asks Ali, “Where … you after school?”', ask: 'Which word fits?',
            options: ['were', 'was'], answer: 0, cols: true,
            wrong: { 1: '“You” is a special word. Think of “you are”. Which past word goes with you?' },
            hint: 'Think of “you are”. What does are become in the past?',
            why: '“Where were you after school?” You always goes with were, even for one person.' },
          { type: 'widget', ask: 'One word does not match. Tap it.',
            widget: { type: 'mark', text: 'They was late for school.', answers: [1], what: 'mistake', whats: 'mistakes',
              notes: { They: '“They” is fine. It means more than one person. Which word does not match it?' } },
            hint: 'They means more than one. Which word goes with that?',
            why: '“They was” does not match. They means more than one, so it should be “They were late for school.”' },
          { type: 'widget', ask: 'Fix the word that does not match.',
            widget: { type: 'agr-fix', text: 'Yesterday Ben [were|*was] sick. His sisters [*were|was] sick too.' },
            hint: 'Who is each sentence about? One, or more than one?',
            why: '“Yesterday Ben was sick. His sisters were sick too.” Ben is one boy, so was. His sisters are more than one, so were.' },
          { type: 'choice', text: 'Mei writes about her Sunday.', ask: 'Which sentence is right?',
            options: ['I was at the zoo.', 'I were at the zoo.'], answer: 0,
            wrong: { 1: 'I means just one person, the one talking. Which word is for one?' },
            hint: 'I means one person. Read both out loud.',
            why: '“I was at the zoo.” I is one person, so we use was.' },
          { type: 'write', fig: pic('agr-beach', 'Two children play at the beach, next to a sandcastle.'), starter: 'Yesterday the children',
            ask: 'Finish the sentence about the picture. Use were.', need: ['were'], min: 2,
            short: 'Add where they were, or what they did.',
            example: 'Yesterday the children were at the beach.',
            hint: 'How many children are there? Say where they played.',
            why: 'There is more than one child, in the past, so were matches.' },
        ],
        takeaways: ['For the past, is becomes was and are becomes were.', 'Use was for one, and with I: I was late.', 'Use were for more than one, and with you: you were late.'],
        say: { prompt: 'In your own words: when do you use was, and when do you use were?', ref: 'Use was for one person or thing, and with I. Use were for more than one, and with you.' },
      },
      {
        id: 'hashave', title: 'Has or have', mins: 5,
        goal: 'Use has for one, and have for more than one and with I, you, we and they.',
        screens: [
          { type: 'choice', fig: pic('agr-kites', 'On the left, Mei flies a kite. On the right, Lily and Ben fly two kites.'), text: '“Mei has a kite.” Now look at Lily and Ben.',
            ask: '“Lily and Ben … two kites.” Which word fits?',
            options: ['have', 'has'], answer: 0, cols: true,
            wrong: { 1: 'Read it out loud: “Lily and Ben has two kites.” Does it sound right?' },
            hint: 'Is it one child, or more than one?',
            why: '“Lily and Ben have two kites.” Has goes with one. Have goes with more than one.' },
          { type: 'say', title: 'Has and have',
            text: '“Has” is for one person or thing. “Have” is for more than one. I and you take “have” too.',
            fig: grid([['has', 'he, she, it, the dog'], ['have', 'I, you, we, they, the dogs']]) },
          { type: 'sort', ask: 'Which word goes with each one: has or have?', bins: ['has', 'have'],
            items: [['the cat', 0], ['the cats', 1], ['she', 0], ['we', 1], ['my dad', 0], ['they', 1]],
            hint: 'Is it one, or more than one?',
            why: 'The cat, she and my dad are one each, so has. The cats, we and they are more than one, so have.' },
          { type: 'fill', fig: pic('agr-giraffe', 'A giraffe with a long neck stands next to a tree.'), template: 'The giraffe {0} a long neck.', bank: ['has', 'have'], answers: ['has'],
            ask: 'Which word fits?',
            wrong: { have: '“Have” is for more than one. How many giraffes can you see?' },
            hint: 'How many giraffes are there?',
            why: '“The giraffe has a long neck.” There is one giraffe, so has.' },
          { type: 'choice', text: 'Ravi tells the class about his pet.', ask: 'Which sentence is right?',
            options: ['I have a hamster.', 'I has a hamster.'], answer: 0,
            wrong: { 1: '“I” is a special word. Read “I has” out loud. Does it sound right?' },
            hint: 'Read both out loud. Which one sounds right?',
            why: '“I have a hamster.” I always goes with have, and so does you.' },
          { type: 'widget', ask: 'One word does not match. Tap it.',
            widget: { type: 'mark', text: 'He have a new bike.', answers: [1], what: 'mistake', whats: 'mistakes',
              notes: { He: '“He” is fine. He is one boy. Which word does not match it?' } },
            hint: 'He is one boy. Which word goes with that?',
            why: '“He have” does not match. He is one boy, so it should be “He has a new bike.”' },
          { type: 'fill', template: '“We {0} a dog,” says Mei. “It {1} a long tail.”', bank: ['have', 'has'], answers: ['have', 'has'], reuse: true,
            ask: 'Fill in both gaps.',
            wrong: { has: '“Has” is for one. Is “we” one person, or more than one?', have: '“Have” is for more than one. “It” means the dog. Is that one, or more?' },
            hint: 'The first gap goes with we. The second gap goes with it.',
            why: '“We have a dog. It has a long tail.” We means more than one, so have. It means one dog, so has.' },
          { type: 'widget', ask: 'Fix the word that does not match.',
            widget: { type: 'agr-fix', text: 'My cousins [has|*have] a cat. The cat [*has|have] soft fur.' },
            hint: 'Who is each sentence about? One, or more than one?',
            why: '“My cousins have a cat. The cat has soft fur.” Cousins are more than one, so have. The cat is one, so has.' },
          { type: 'write', starter: 'I have', ask: 'What do you have? Finish the sentence.', min: 2,
            short: 'Add a few more words. What is it like?',
            example: 'I have a blue water bottle.',
            hint: 'Think of a toy, a pet or something in your bag.',
            why: 'With I, we always use have.' },
        ],
        takeaways: ['Use has for one: he has, she has, the dog has.', 'Use have for more than one: we have, they have.', 'I and you take have: I have, you have.'],
        say: { prompt: 'In your own words: when do you use has, and when do you use have?', ref: 'Use has for one person or thing, like he, she or the dog. Use have for more than one, and with I and you.' },
      },
      {
        id: 'runs', title: 'One runs, two run', mins: 5,
        goal: 'Add s to the doing word for one person or thing, and leave it off for more than one, for I and for you.',
        screens: [
          { type: 'choice', fig: { type: 'agr-flip', who: ['dog', 'dogs'], rows: ['run'], start: 'dog' },
            text: 'Tap “the dogs”, then “the dog”. Watch the words change.', ask: 'With one dog, where is the s?',
            options: ['At the end of “runs”', 'At the end of “dog”', 'There is no s'], answer: 0,
            wrong: { 1: 'Look again at “The dog”. Does dog end in s?', 2: 'Read “The dog runs fast.” again, slowly. Look at the end of each word.' },
            hint: 'Look at the end of each word in “The dog runs fast.”',
            why: 'One dog runs: the s is on the doing word. Three dogs run: the s is on the naming word.' },
          { type: 'say', title: 'The s swaps sides',
            text: ['In Naming and doing words, you added s for more than one: dogs.', 'A doing word does the opposite. One dog runs, but two dogs run.'],
            fig: lines(`The dog run${hs('s')}.`, `The dog${hs('s')} run.`) },
          { type: 'sort', ask: 'Which word goes with each one: runs or run?', bins: ['runs', 'run'],
            items: [['the boy', 0], ['the boys', 1], ['she', 0], ['they', 1], ['my mum', 0], ['the girls', 1]],
            hint: 'Is it one, or more than one?',
            why: 'The boy, she and my mum are one each, so runs. The boys, they and the girls are more than one, so run.' },
          { type: 'fill', fig: pic('agr-skip', 'A girl, Mei, jumps over her skipping rope.'), template: 'Mei {0} every morning.', bank: ['skips', 'skip', 'skipping'], answers: ['skips'],
            ask: 'Which word fits?',
            wrong: { skip: '“Skip” has no s. Is Mei one girl, or more than one?', skipping: '“Skipping” needs another word before it, like “is skipping”.' },
            hint: 'How many girls are skipping?',
            why: '“Mei skips every morning.” Mei is one girl, so the doing word ends in s.' },
          { type: 'choice', text: 'Nas talks about herself.', ask: 'Which sentence is right?',
            options: ['I like mangoes.', 'I likes mangoes.'], answer: 0,
            wrong: { 1: '“I” is a special word. Read “I likes” out loud. Does it sound right?' },
            hint: 'Read both out loud. Which one sounds right?',
            why: '“I like mangoes.” With I and you, the doing word has no s, even for one person.' },
          { type: 'widget', ask: 'One word does not match. Tap it.',
            widget: { type: 'mark', text: 'She run to the bus stop.', answers: [1], what: 'mistake', whats: 'mistakes',
              notes: { She: '“She” is fine. She is one girl. Which word does not match it?' } },
            hint: 'She is one girl. Which word goes with that?',
            why: '“She run” does not match. She is one girl, so it should be “She runs to the bus stop.”' },
          { type: 'widget', ask: 'Fix the word that does not match.',
            widget: { type: 'agr-fix', text: 'I [*walk|walks] to school. My sister [walk|*walks] with me. We [*talk|talks] all the way.',
              wrong: { walks: '“I” is a special word. Read “I walks” out loud. Does it sound right?', talks: '“We” means more than one. Read “we talks” out loud. Does it sound right?' } },
            hint: 'Read each sentence. Who is doing it?',
            why: '“I walk to school. My sister walks with me. We talk all the way.” My sister is one person, so walks has an s. I and we take no s.' },
          { type: 'choice', text: 'Some doing words add es, like naming words do: one box, two boxes.', ask: 'Dad … the car every Sunday.',
            options: ['washes', 'washs', 'wash'], answer: 0, cols: true,
            wrong: { 1: 'Say “washs” out loud. It is hard to say. Wash ends in sh.', 2: '“Wash” has no s. Is Dad one person, or more than one?' },
            hint: 'Dad is one person. Wash ends in sh, like dish.',
            why: '“Dad washes the car every Sunday.” Dad is one person, and wash ends in sh, so it adds es, like dishes.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'babies', 'cry', 'at', 'night', '.'], extra: ['cries'],
              wrong: { cries: '“Cries” is for one. Is it one baby, or more than one?' } },
            why: '“The babies cry at night.” There is more than one baby, so cry has no s.' },
        ],
        takeaways: ['For one person or thing, the doing word ends in s: the boy runs.', 'For more than one, there is no s: the boys run.', 'I and you take no s: I run, you like.'],
        say: { prompt: 'In your own words: why do we say “the dog runs” but “the dogs run”?', ref: 'One dog is one thing, so the doing word ends in s. With more than one dog, the doing word has no s.' },
      },
    ],
    keyIdeas: [
      { id: 'agree', text: 'The doing word must <b>match</b> who it is about. When the words match, we say they agree.', say: 'What does it mean when two words agree?' },
      { id: 'isare', text: '<b>Is</b> goes with one: the cat is asleep. <b>Are</b> goes with more than one: the cats are asleep. You always takes are.', say: 'When do you use is, and when do you use are?', fig: CATS },
      { id: 'waswere', text: 'For the past, <b>was</b> goes with one, and with I: I was late. <b>Were</b> goes with more than one, and with you: you were late.', say: 'Which word goes with they in the past?' },
      { id: 'hashave', text: '<b>Has</b> goes with one: she has, the dog has. <b>Have</b> goes with more than one, and with I and you: we have, I have.', say: 'Do you say “he has” or “he have”? Why?' },
      { id: 'runs', text: 'For one person or thing, the doing word ends in <b>s</b>: the boy runs. For more than one, there is no s: the boys run.', say: 'Why does “the boy runs” have an s?' },
      { id: 'iyou', text: '<b>I</b> and <b>you</b> are special. They take no s: I run, you like. They take have: I have, you have.', say: 'Do you say “I like” or “I likes”? Why?' },
    ],
    glossary: [
      { term: 'agree', def: 'When two words match. The cat is asleep. The cats are asleep.' },
      { term: 'doing word', def: 'A word that tells what someone does, like run or eat. Also called a verb.' },
      { term: 'is and are', def: 'Is for one: the dog is. Are for more than one, and with you: the dogs are, you are.' },
      { term: 'was and were', def: 'The past of is and are. Was for one, and with I. Were for more than one, and with you.' },
      { term: 'has and have', def: 'Has for one: she has. Have for more than one, and with I and you: they have, I have.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'isare', ask: '“The flowers … pretty.” Which word fits?', options: ['are', 'is'], answer: 0, cols: true,
        why: 'There is more than one flower, so we use are.' },
      { type: 'widget', lesson: 'isare', ask: 'Fix the word that does not match.',
        widget: { type: 'agr-fix', text: 'You [is|*are] my friend. Your dog [*is|are] cute.', wrong: { is: '“You” is a special word. Read “you is” out loud. Does it sound right?' } },
        why: '“You are my friend. Your dog is cute.” You always takes are. Your dog is one dog, so is.' },
      { type: 'fill', lesson: 'waswere', ask: 'Which word fits?', template: 'Last week, the shops {0} closed.', bank: ['were', 'was'], answers: ['were'],
        why: 'There is more than one shop, and last week is over, so we use were.' },
      { type: 'choice', lesson: 'waswere', ask: 'Which sentence is right?', options: ['We were late for school.', 'We was late for school.'], answer: 0,
        why: 'We means more than one person, so we use were.' },
      { type: 'fill', lesson: 'hashave', ask: 'Which word fits?', template: 'My dad {0} a big umbrella.', bank: ['has', 'have'], answers: ['has'],
        why: 'My dad is one person, so we use has.' },
      { type: 'widget', lesson: 'hashave', ask: 'One word does not match. Tap it.',
        widget: { type: 'mark', text: 'They has two cats and a dog.', answers: [1], what: 'mistake', whats: 'mistakes' },
        why: '“They has” does not match. They means more than one, so it should be “They have two cats and a dog.”' },
      { type: 'choice', lesson: 'runs', ask: '“The sun … every morning.” Which word fits?', options: ['rises', 'rise'], answer: 0, cols: true,
        why: 'There is one sun, so the doing word ends in s: rises.' },
      { type: 'widget', lesson: 'runs', ask: 'Make the sentence. One tile does not belong.',
        widget: { type: 'build', words: ['I', 'like', 'to', 'read', '.'], extra: ['likes'], wrong: { likes: '“I” is a special word. Read “I likes” out loud. Does it sound right?' } },
        why: '“I like to read.” With I, the doing word has no s.' },
    ],
    explain: [
      { q: 'Ben wrote: “The cats is hungry.” What needs fixing? Tell me why.',
        points: ['It should be “The cats are hungry.”', 'There is more than one cat.', 'Is goes with one, and are goes with more than one.'],
        model: 'It should be “The cats are hungry.” There is more than one cat. Is goes with one, and are goes with more than one.' },
      { q: 'Mei wrote: “I likes rice, and my brother like noodles.” What needs fixing? Tell me why.',
        points: ['It should be “I like rice”, because I takes no s.', 'It should be “my brother likes noodles”, because he is one person.', 'For one person or thing, the doing word ends in s.'],
        model: 'It should be “I like rice, and my brother likes noodles.” With I, the doing word has no s. My brother is one person, so likes needs an s.' },
    ],
    simulate: [
      { title: 'Sentence switcher', intro: 'Tap who it is about. Watch the words change to match.',
        widget: { type: 'agr-flip' },
        prompts: ['Tap “the dog”, then “the dogs”. Which words change?', 'Tap “he”, then “I”. What happens to runs?', 'Tap “you”. Which words go with you?'] },
      { title: 'Fix it', intro: 'Each one has a word that does not match. Tap it to change it.',
        screens: [
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'agr-fix', text: 'The stars [is|*are] bright tonight.' },
            why: '“The stars are bright tonight.” More than one star, so are.' },
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'agr-fix', text: 'My mum [*has|have] a red car. My uncles [has|*have] vans.' },
            why: '“My mum has a red car. My uncles have vans.” Mum is one person, so has. Uncles are more than one, so have.' },
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'agr-fix', text: 'Last night we [was|*were] tired. The baby [*was|were] tired too.' },
            why: '“Last night we were tired. The baby was tired too.” We means more than one, so were. The baby is one, so was.' },
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'agr-fix', text: 'Ravi [like|*likes] cats. I [*like|likes] dogs.',
            wrong: { likes: '“I” is a special word. Read “I likes” out loud. Does it sound right?' } },
            why: '“Ravi likes cats. I like dogs.” Ravi is one boy, so likes. I takes no s.' },
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'agr-fix', text: 'You [was|*were] at school. Mei [*was|were] at home.',
            wrong: { was: '“You” is a special word. Think of “you are”. Which past word goes with you?' } },
            why: '“You were at school. Mei was at home.” You always takes were. Mei is one girl, so was.' },
        ] },
      { title: 'Which word?', intro: 'Choose the word that matches who it is about.',
        screens: [
          { type: 'choice', ask: '“My shoes … wet.” Which word fits?', options: ['are', 'is'], answer: 0, cols: true, why: 'More than one shoe, so are.' },
          { type: 'choice', ask: '“The baby … asleep.” Which word fits?', options: ['is', 'are'], answer: 0, cols: true, why: 'One baby, so is.' },
          { type: 'choice', ask: '“Yesterday you … at home.” Which word fits?', options: ['were', 'was'], answer: 0, cols: true, why: 'You always takes were in the past.' },
          { type: 'choice', ask: '“Grandma … a garden.” Which word fits?', options: ['has', 'have'], answer: 0, cols: true, why: 'Grandma is one person, so has.' },
          { type: 'choice', ask: '“They … to school.” Which word fits?', options: ['walk', 'walks'], answer: 0, cols: true, why: 'They means more than one, so walk has no s.' },
          { type: 'choice', ask: '“The bell … at noon.” Which word fits?', options: ['rings', 'ring'], answer: 0, cols: true, why: 'One bell, so rings ends in s.' },
        ] },
    ],
  });
})();
