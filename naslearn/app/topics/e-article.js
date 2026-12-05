/* NasLearn · English · A, an and the (Primary 2 grammar)
   Articles and pointing words. A and an both mean one: an before a word
   that starts with a vowel sound (an apple, an egg, an ink pot, an owl,
   an umbrella), a before a consonant sound; say the next word aloud and
   listen to its first sound, even when a describing word comes first
   (a red apple). A or an for one of many, the first time; the for one we
   already know, or the only one (a cat came in; the cat sat down; the
   sun). A goes with one thing, never a books. This and that for one thing,
   near and far; these and those for more than one.
   Left out at P2: words where the letter and the sound do not match
   (an hour, a uniform).
   Topic scenes (prefix art): Mei holding a thing near her or pointing at
   a thing far away on a hill, fruit on a plate, a hen and an egg, an owl
   at night, a cat that comes in and sits down, the sun and the moon,
   a pile of books. Topic CSS classes start with art.
   Two widgets of its own, registered here:
     art-fix   tap a small word with a line under it (a, an, the; this,
               that, these, those), then tap the word to put in its place
     art-near  move the balls near Mei or far away, and make one ball or
               three; the sentence under the picture changes with them */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('e-article', `
.pic-svg .art-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .art-lab{font:700 15px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .art-look{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 6;stroke-linecap:round}
.pic-svg .art-hill{fill:var(--bg2);stroke:var(--line2);stroke-width:2.4;stroke-linejoin:round}
.pic-svg .art-str{fill:none;stroke:var(--ink3);stroke-width:1.4}
.pic-svg .art-seam{fill:none;stroke:var(--paper);stroke-width:2;opacity:.75}
.pic-svg .art-ban{fill:none;stroke:var(--ink2);stroke-width:21;stroke-linecap:round}
.pic-svg .art-ban2{fill:none;stroke:var(--kin);stroke-width:16.5;stroke-linecap:round}
.pic-svg .art-ray{stroke:var(--kin);stroke-width:3;stroke-linecap:round}
.pic-svg .art-div{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:4 5}
.pic-svg .art-tag{fill:var(--subj)}
.pic-svg .art-tagt{font:700 13px var(--text);fill:var(--paper);text-anchor:middle}
.art{display:grid;gap:12px}
.art-text{font-size:24px;line-height:2.3}
.art-w{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:46px;min-width:46px;padding:0 8px;margin:0 1px;vertical-align:middle;font:inherit;line-height:1.2;color:var(--ink);background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px;cursor:pointer;touch-action:manipulation}
.art-w:hover{background:var(--bg2)}
.art-w.sw{border-bottom-style:solid;background:var(--soft);font-weight:700;color:var(--subj)}
.art-w[aria-pressed=true]{background:var(--soft);box-shadow:inset 0 0 0 2px var(--subj)}
.art-w.right{border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.art-w.wrong{border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.art-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.art-chip{appearance:none;font:700 20px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:58px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.art-chip:active{transform:translateY(2px)}
.art-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.art-chip:disabled{opacity:.4;cursor:default;transform:none}
.art-note{font-size:16.5px;color:var(--ink2);text-align:center;min-height:24px}
.art-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.art-seg{display:inline-flex;border:1.5px solid var(--line2);border-radius:12px;overflow:hidden;background:var(--paper)}
.art-seg button{appearance:none;font:700 17px var(--text);color:var(--ink2);background:transparent;border:0;min-height:48px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.art-seg button+button{border-left:1.5px solid var(--line2)}
.art-seg button[aria-pressed=true]{background:var(--soft);color:var(--subj);box-shadow:inset 0 -3px 0 var(--subj)}
.art-seg button:disabled{cursor:default}
.art-say{font-size:26px;text-align:center;line-height:1.4}
.art-say b{color:var(--subj);border-bottom:3px solid var(--subj);padding:0 2px}
`);

  /* which pointing word: [far, how many] (1 is one thing, 2 is more than one) */
  const DEM = { this: [0, 1], that: [1, 1], these: [0, 2], those: [1, 2] };
  const WORD = (far, many) => (many ? (far ? 'those' : 'these') : (far ? 'that' : 'this'));

  /* ---------- art-fix: find the small word that is wrong, and fix it ----------
     cfg: text, with the small words to tap in square brackets. [a] is right and should stay;
          [a|an] is shown as a and should become an. Write a word that starts a sentence with its
          capital ([A|The]); a word chosen for that place is shown with a capital too.
          bank: the words to choose from, in small letters (default a, an, the).
          wrong { 'k:word': message, word: message } replaces the built in message when slot k
          (counting from 0) holds that word; the built in messages work out a or an from the
          next word, and near, far, one or more for this, that, these and those.
     Tap a word, then tap a word in the bank. In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('art-fix', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const slots = [], bits = [];
    const re = /\[([^\]|]+)(?:\|([^\]]+))?\]/g;
    let at = 0, m;
    while ((m = re.exec(cfg.text))) {
      if (m.index > at) bits.push(cfg.text.slice(at, m.index));
      const before = cfg.text.slice(0, m.index).replace(/[“‘"]$/, '').trim();
      const after = cfg.text.slice(re.lastIndex).match(/^\s*([A-Za-z]+)/);
      slots.push({ orig: m[1], want: (m[2] || m[1]).toLowerCase(), next: after ? after[1] : '', cur: null, mark: '', start: !before || /[.?!][”’]?$/.test(before) });
      bits.push({ k: slots.length - 1 });
      at = re.lastIndex;
    }
    if (at < cfg.text.length) bits.push(cfg.text.slice(at));
    const bank = (cfg.bank || ['a', 'an', 'the']).map((b) => b.toLowerCase());
    slots.forEach((s) => { if (!bank.includes(s.orig.toLowerCase())) bank.push(s.orig.toLowerCase()); });
    let sel = -1, touched = false, locked = false;
    const w = el('div', 'art');
    w.innerHTML = '<div class="art-text"></div><div class="art-bank" role="group" aria-label="Words to choose from"></div><div class="art-note" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.art-text'), bk = w.querySelector('.art-bank'), note = w.querySelector('.art-note');
    const now = (s) => (s.cur == null ? s.orig.toLowerCase() : s.cur);
    const form = (p, start) => (start ? cap(p) : p);
    const shown = (s) => (s.cur == null ? s.orig : form(s.cur, s.start));
    const plain = () => bits.map((b) => (typeof b === 'string' ? b : shown(slots[b.k]))).join('');
    const TAP = 'Tap a small word with a line under it.';
    note.textContent = TAP;

    function paint() {
      txt.innerHTML = bits.map((b) => {
        if (typeof b === 'string') return esc(b);
        const s = slots[b.k];
        return `<button type="button" class="art-w${s.cur != null ? ' sw' : ''}${s.mark ? ' ' + s.mark : ''}" data-k="${b.k}" aria-pressed="${sel === b.k}">${esc(shown(s))}</button>`;
      }).join('');
      const s = slots[sel];
      bk.innerHTML = bank.map((p) => `<button type="button" class="art-chip" data-p="${esc(p)}" aria-pressed="${!!(s && now(s) === p)}"${s ? '' : ' disabled'}>${esc(form(p, s ? s.start : false))}</button>`).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const wb = ev.target.closest('[data-k]');
      if (wb) {
        const k = +wb.dataset.k;
        sel = sel === k ? -1 : k;
        slots.forEach((x) => { x.mark = ''; });
        S.sfx('tap');
        note.textContent = sel === -1 ? TAP : `Now tap the word to put in place of “${shown(slots[k])}”.`;
        paint();
        if (ev.detail === 0) { const f = sel === -1 ? txt.querySelector(`[data-k="${k}"]`) : bk.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
        return;
      }
      const c = ev.target.closest('[data-p]');
      if (c && sel !== -1) {
        const k = sel, s = slots[k], p = c.dataset.p, was = shown(s);
        s.cur = p === s.orig.toLowerCase() ? null : p; s.mark = '';
        touched = true; S.sfx('tap');
        if (S.pref('readAloud', false)) S.speak(`${shown(s)} ${s.next}`);
        note.textContent = was === shown(s) ? `“${was}” stays as it is.` : s.cur == null ? `“${s.orig}” is back.` : `“${was}” is now “${shown(s)}”.`;
        sel = -1; paint(); ctx.changed();
        if (ev.detail === 0) { const f = txt.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true }); }
      }
    });
    paint();

    /** What the word in slot s shows, kindly, without naming the word that fits. */
    function whyNot(s) {
      const k = slots.indexOf(s), c = now(s), want = s.want, n = s.next.toLowerCase();
      const own = cfg.wrong && (cfg.wrong[`${k}:${c}`] || cfg.wrong[c]);
      if (own) return own;
      if (s.cur == null) return `Read “${s.orig} ${s.next}” out loud. Does that small word fit?`;
      if (c === 'a' && want === 'an') return `Say “a ${n}” out loud. Listen to the first sound of ${n}. Which small word goes before that sound?`;
      if (c === 'an' && want === 'a') return `Say “an ${n}” out loud. Does ${n} start with a vowel sound?`;
      if (want === 'the' && (c === 'a' || c === 'an')) return `We use “a” or “an” for one of many, or the first time we hear about it. Do we know which ${n} this is?`;
      if (c === 'the') return `We use “the” for one we already know. Is this the first time we hear about this ${n}?`;
      if (DEM[c] && DEM[want]) {
        const [cf, cm] = DEM[c], [, wm] = DEM[want];
        if (cm !== wm) return cm === 1 ? `We use “${c}” for one thing. How many ${n} are there?` : `We use “${c}” for more than one. Is there more than one ${n}?`;
        const be = wm === 2 ? 'Are the' : 'Is the', what = cm === 2 ? 'things' : 'something';
        return cf === 0 ? `We use “${c}” for ${what} near you. ${be} ${n} near?` : `We use “${c}” for ${what} far away. ${be} ${n} far away?`;
      }
      return `“${shown(s)}” does not fit here. Read the sentence out loud.`;
    }

    return {
      speak: () => plain(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        slots.forEach((s) => { s.mark = now(s) !== s.want ? 'wrong' : s.orig.toLowerCase() !== s.want ? 'right' : ''; });
        // speak first to a word she changed, then to one she left as it was
        const bad = slots.filter((s) => s.mark === 'wrong');
        const first = bad.find((s) => s.cur != null) || bad[0];
        const msg = first ? whyNot(first) : '';
        sel = -1; paint();
        note.textContent = msg ? 'The words marked need another look.' : 'Every small word fits now.';
        return msg ? { ok: false, msg } : { ok: true };
      },
      retry() {
        slots.forEach((s) => { if (s.mark === 'wrong') s.cur = null; s.mark = ''; });
        sel = -1; note.textContent = TAP; paint();
      },
      reveal() {
        slots.forEach((s) => { const fix = s.orig.toLowerCase() !== s.want; s.cur = fix ? s.want : null; s.mark = fix ? 'right' : ''; });
        touched = true; sel = -1; note.textContent = 'Every small word fits now.'; paint();
      },
      lock(on) { locked = !!on; if (locked) { sel = -1; paint(); } },
      destroy() {},
    };
  });

  /* ---------- scenes: Mei, near and far ---------- */
  const P = S.PERSON;
  const F = 150;
  const GR = `<line class="ground" x1="10" y1="${F}" x2="330" y2="${F}"/>`;
  const HILL = '<path class="art-hill" d="M196 150Q262 92 330 150Z"/>';
  const NIGHT = '<rect class="soft" x="8" y="6" width="324" height="144" rx="10"/>';
  const nm = (x, t) => `<text class="art-name" x="${x}" y="168">${t}</text>`;
  const lab = (x, y, t) => `<text class="art-lab" x="${x}" y="${y}">${t}</text>`;
  /** Hair that falls to the shoulders, drawn behind S.PERSON, so Mei is easy to tell apart. */
  const locks = (x, k) => `<g transform="translate(${x} ${F}) scale(${k})"><path class="dye" d="M-12 -71C-18 -64 -19 -50 -17 -38H-9C-10 -48 -10 -58 -8 -64Z"/><path class="dye" d="M12 -71C18 -64 19 -50 17 -38H9C10 -48 10 -58 8 -64Z"/></g>`;
  const ARMS = 'M-12 -42l-12 18M12 -42l12 18';
  /** Mei, drawn with S.PERSON. o.point [x, y]: her arm on the right points there, with a dotted line
      to it. o.hold: her hand on the right is held out (see HAND); o.holdL: the same on the left. */
  function mei(x, o) {
    o = o || {};
    const k = o.k || 1;
    let left = 'M-12 -42l-12 18', right = 'M12 -42l12 18', look = '';
    if (o.holdL) left = 'M-12 -42l-9 14l-13 -3';
    if (o.hold) right = 'M12 -42l9 14l13 -3';
    if (o.point) {
      const sx = x + 12 * k, sy = F - 42 * k, dx = o.point[0] - sx, dy = o.point[1] - sy, L = Math.hypot(dx, dy) || 1;
      const u = dx / L, v = dy / L, ax = u * 26, ay = v * 26;
      right = `M12 -42l${ax.toFixed(1)} ${ay.toFixed(1)}`;
      const fx = sx + ax * k, fy = sy + ay * k, gap = o.gap || 14;
      if (L - 26 * k - gap > 40) look = `<path class="art-look" d="M${(fx + u * 9).toFixed(1)} ${(fy + v * 9).toFixed(1)}L${(o.point[0] - u * gap).toFixed(1)} ${(o.point[1] - v * gap).toFixed(1)}"/>`;
    }
    return look + locks(x, k) + P(x, F, k, { hair: 'long' }).replace(ARMS, left + right);
  }
  const HAND = (x) => [x + 34, F - 31];
  const HANDL = (x) => [x - 34, F - 31];
  const ball = (x, y, r) => `<circle class="shu" cx="${x}" cy="${y}" r="${r}"/>` + (r > 7 ? `<path class="art-seam" d="M${x - r + 2} ${y - 2}q${r - 2} ${r * 0.7} ${2 * r - 4} 0"/>` : '');
  const cupAt = (cx, cy) => `<path class="dye" d="M${cx - 10} ${cy - 11}h20l-3 22h-14z"/><path class="ink" d="M${cx + 9} ${cy - 6}q8 0 7 6t-8 5"/><path class="ink" d="M${cx - 4} ${cy - 16}q-3-4 0-8M${cx + 3} ${cy - 16}q-3-4 0-8" opacity=".6"/>`;
  const bookAt = (cx, cy) => `<rect class="dye" x="${cx - 12}" y="${cy - 15}" width="24" height="30" rx="2"/><path class="ink" d="M${cx - 7} ${cy - 15}v30"/><rect class="paper" x="${cx - 3}" y="${cy - 9}" width="11" height="6" rx="1"/>`;
  const shellAt = (x, y, k) => { const q = k || 1; return `<path class="paper" d="M${x} ${y}L${x - 9 * q} ${y - 9 * q}A${13 * q} ${13 * q} 0 0 1 ${x + 9 * q} ${y - 9 * q}Z"/><path class="ink" d="M${x} ${y}L${x - 4 * q} ${y - 13 * q}M${x} ${y}L${x + 4 * q} ${y - 13 * q}" opacity=".55"/>`; };
  const tree = (x, y, k) => `<rect class="fill" x="${x - 4 * k}" y="${y - 22 * k}" width="${8 * k}" height="${22 * k}" rx="2"/><circle class="dye" cx="${x}" cy="${y - 34 * k}" r="${15 * k}"/>`;
  const bird = (x, y) => `<path class="ink" d="M${x - 5} ${y + 1}l-6 3"/><ellipse class="dot" cx="${x}" cy="${y}" rx="6.5" ry="4.4"/><circle class="dot" cx="${x + 5.5}" cy="${y - 4.5}" r="3.4"/><path class="kin" d="M${x + 8.5} ${y - 5.5}l4.5 1.5-4.5 1.5z"/>`;
  const star = (x, y, s) => { const k = s || 1; return `<path class="kin" d="M${x} ${y - 6 * k}l${1.8 * k} ${4.2 * k} ${4.2 * k} ${1.8 * k}-${4.2 * k} ${1.8 * k}-${1.8 * k} ${4.2 * k}-${1.8 * k}-${4.2 * k}-${4.2 * k}-${1.8 * k} ${4.2 * k}-${1.8 * k}z"/>`; };
  /** A crescent moon, open to the right. */
  const moon = (x, y, r) => { const ex = x + 0.36 * r, ty = y - 0.93 * r, by = y + 0.93 * r; return `<path class="kin" d="M${ex} ${ty}A${r} ${r} 0 1 0 ${ex} ${by}A${0.95 * r} ${0.95 * r} 0 0 1 ${ex} ${ty}Z"/>`; };
  const sun = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<line class="art-ray" x1="${(x + c * (r + 6)).toFixed(1)}" y1="${(y + s * (r + 6)).toFixed(1)}" x2="${(x + c * (r + 14)).toFixed(1)}" y2="${(y + s * (r + 14)).toFixed(1)}"/>`; }).join('');
  const owl = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="fill" d="M-12 -24l-5-12 11 6zM12 -24l5-12-11 6z"/><path class="fill" d="M-14 0c-5-14-3-31 14-31s19 17 14 31z"/>
    <circle class="paper" cx="-6" cy="-20" r="6"/><circle class="paper" cx="6" cy="-20" r="6"/><circle class="dot" cx="-6" cy="-20" r="2.4"/><circle class="dot" cx="6" cy="-20" r="2.4"/>
    <path class="kin" d="M-2.5 -14h5l-2.5 5z"/><path class="ink" d="M-7 -5q7 4 14 0M-5 0v3M5 0v3"/></g>`;
  /** The cat from the shared cat scene, standing or sitting on y. */
  const catAt = (x, y, k) => `<g transform="translate(${(x - 172 * k).toFixed(1)} ${(y - 150 * k).toFixed(1)}) scale(${k})"><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/></g>`;
  const tag = (x, y, t) => `<circle class="art-tag" cx="${x}" cy="${y}" r="11"/><text class="art-tagt" x="${x}" y="${y + 4.5}">${t}</text>`;
  /** Three birds sitting on a small tree far away on the hill. */
  const FARBIRDS = HILL + tree(270, 122, 1.25) + bird(252, 68) + bird(268, 59) + bird(285, 67);

  S.scene('art-fruit', `${GR}<rect class="soft" x="30" y="132" width="280" height="12" rx="3"/><path class="ink" d="M56 144v16M284 144v16"/>
    <ellipse class="paper" cx="170" cy="124" rx="112" ry="12"/>
    <path class="art-ban" d="M78 86q44 40 96 4"/><path class="art-ban2" d="M78 86q44 40 96 4"/><path class="ink" d="M72 79l6 7M174 90l6-8"/>
    <circle class="dye" cx="234" cy="90" r="26"/><path class="ink" d="M234 64q1-12 11-16"/><path class="fill" d="M238 62q13-14 26-6q-13 13-26 6z"/>`);
  S.scene('art-owl', `${NIGHT}${moon(282, 40, 20)}${star(50, 28)}${star(214, 26, 0.8)}${star(310, 96, 0.8)}${star(40, 108, 0.7)}
    <path class="fill" d="M100 150V64h20v86z"/><circle class="dye" cx="110" cy="50" r="38"/><rect class="fill" x="116" y="100" width="90" height="9" rx="4"/>
    ${owl(176, 100, 1.35)}<line class="ground" x1="10" y1="${F}" x2="330" y2="${F}"/>`);
  S.scene('art-hen', `${GR}<g transform="translate(120 150) scale(1.45)"><path class="paper" d="M-22 -32l-18-18q-3 20 6 30z"/><ellipse class="paper" cx="0" cy="-26" rx="28" ry="20"/>
    <path class="shu" d="M13 -60q2-8 6-4q2-7 6-2q3-5 6 1q-8 5-18 5z"/><circle class="paper" cx="20" cy="-49" r="11"/><path class="kin" d="M30 -51l10 3-10 3z"/><circle class="dot" cx="23" cy="-51" r="1.8"/><path class="shu" d="M28 -43q3 6-2 8q-3-4 2-8z"/>
    <path class="ink" d="M-12 -28q11 11 24 0M-6 -7v7M6 -7v7M-11 0h9M1 0h9"/></g>
    <path class="ink" d="M196 150l14-8M258 150l-12-8M208 150q18-10 36 0" opacity=".7"/><ellipse class="paper" cx="226" cy="127" rx="16" ry="21"/>`);
  S.scene('art-cat', `<line class="art-div" x1="170" y1="10" x2="170" y2="162"/>
    <line class="ground" x1="10" y1="${F}" x2="158" y2="${F}"/><rect class="paper" x="32" y="44" width="56" height="106"/><circle class="dot" cx="80" cy="100" r="3"/>
    ${catAt(124, F, 0.62)}<path class="ink" d="M96 120h-10M98 132h-8" opacity=".6"/>${tag(22, 22, '1')}
    <line class="ground" x1="182" y1="${F}" x2="330" y2="${F}"/><rect class="dye" x="204" y="142" width="104" height="8" rx="3"/>${catAt(256, 142, 0.8)}${tag(192, 22, '2')}`);
  S.scene('art-sky', `${GR}${sun(86, 58, 20)}${lab(86, 128, 'the sun')}
    <rect class="soft" x="176" y="6" width="156" height="144" rx="10"/>${moon(252, 58, 22)}${star(204, 30, 0.8)}${star(304, 40)}${star(300, 100, 0.7)}${lab(252, 128, 'the moon')}`);
  S.scene('art-books', `${GR}<rect class="soft" x="50" y="120" width="240" height="11" rx="3"/><path class="ink" d="M74 131v29M266 131v29"/>
    <rect class="dye" x="98" y="94" width="144" height="26" rx="3"/><rect class="paper" x="110" y="70" width="122" height="24" rx="3"/><rect class="fill" x="102" y="48" width="132" height="22" rx="3"/>
    <path class="ink" d="M112 94v26M124 70v24M116 48v22"/>`);
  S.scene('art-ball', `${GR}${mei(140, { hold: true })}${ball(HAND(140)[0] + 6, HAND(140)[1] - 10, 12)}${nm(140, 'Mei')}`);
  S.scene('art-book', `${GR}${mei(150, { hold: true })}${bookAt(HAND(150)[0] + 6, HAND(150)[1] - 6)}${nm(150, 'Mei')}`);
  S.scene('art-cup', `${GR}${mei(150, { hold: true })}${cupAt(HAND(150)[0] + 8, HAND(150)[1] - 4)}${nm(150, 'Mei')}`);
  S.scene('art-kite', `${GR}${HILL}${P(292, 127, 0.36, { armUp2: true })}<path class="art-str" d="M258 46Q290 66 301 104"/>
    <path class="dye" d="M258 14l13 14-13 18-13-18z"/><path class="ink" d="M258 14v32M245 28h26M258 46c-5 6 5 9 0 15"/>${mei(70, { point: [258, 30], gap: 18 })}${nm(70, 'Mei')}`);
  S.scene('art-two', `${GR}${HILL}${tree(306, 133, 0.6)}${ball(263, 117, 5)}${mei(100, { holdL: true, point: [263, 117], gap: 14 })}${ball(HANDL(100)[0] - 6, HANDL(100)[1] - 10, 12)}${lab(58, 168, 'this ball')}${lab(263, 168, 'that ball')}`);
  S.scene('art-moon', `${NIGHT}${GR}${moon(268, 44, 20)}${star(40, 30)}${star(150, 22, 0.8)}${star(206, 52, 0.7)}${star(310, 104, 0.8)}${mei(90, { point: [262, 44], gap: 26 })}${nm(90, 'Mei')}`);
  S.scene('art-shells', `${GR}${mei(120, { hold: true })}<path class="ink" d="M152 116Q182 72 212 116"/>${shellAt(161, 121, 1.3)}${shellAt(182, 119, 1.3)}${shellAt(203, 121, 1.3)}<path class="dye" d="M148 116h68l-7 22h-54z"/><path class="ink" d="M152 125h60" opacity=".5"/>${nm(120, 'Mei')}`);
  S.scene('art-birds', `${GR}${FARBIRDS}${mei(80, { point: [268, 64], gap: 22 })}${nm(80, 'Mei')}`);
  S.scene('art-mix', `${GR}${FARBIRDS}${mei(104, { holdL: true, point: [268, 64], gap: 22 })}${cupAt(HANDL(104)[0] - 8, HANDL(104)[1] - 4)}${nm(104, 'Mei')}`);

  /* ---------- art-near: near or far, one or more ----------
     cfg: target ('this' | 'that' | 'these' | 'those'): in a lesson she makes the picture match
          the words in the ask, and the sentence shows once it is right. many: false keeps one ball
          (no One / Three buttons). start { far, n }: where it starts (near Mei, one ball).
     In ctx.figure or ctx.free mode (the Play tab) the sentence changes as she plays. */
  function nearScene(st) {
    const xs = st.far ? (st.n > 1 ? [251, 263, 275] : [263]) : (st.n > 1 ? [106, 130, 154] : [124]);
    const r = st.far ? 5 : 11, cy = st.far ? 117 : 139;
    const tx = xs.reduce((a, b) => a + b, 0) / xs.length;
    return GR + HILL + tree(306, 133, 0.6) + mei(60, { point: [tx, cy], gap: st.far ? 16 : 20 }) + xs.map((x) => ball(x, cy, r)).join('') + nm(60, 'Mei');
  }
  S.widget('art-near', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free && !!cfg.target;
    const st = { far: !!(cfg.start && cfg.start.far), n: (cfg.start && cfg.start.n) || 1 };
    const many = cfg.many !== false;
    let touched = false, locked = false, showSay = !marked;
    const w = el('div', 'art');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg>
      <div class="art-row"><div class="art-seg" role="group" aria-label="Where are the balls?"><button type="button" data-far="0">Near Mei</button><button type="button" data-far="1">Far away</button></div>${many ? '<div class="art-seg" role="group" aria-label="How many balls?"><button type="button" data-n="1">One ball</button><button type="button" data-n="3">Three balls</button></div>' : ''}</div>
      <div class="art-say" aria-live="polite"></div><div class="art-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), say = w.querySelector('.art-say'), note = w.querySelector('.art-note');
    const word = () => WORD(st.far, st.n > 1);
    const rest = () => (st.n > 1 ? 'balls are red.' : 'ball is red.');
    const where = () => `${st.n > 1 ? 'Three balls' : 'One ball'}, ${st.far ? 'far away from Mei' : 'near Mei'}.`;
    function paint() {
      svg.innerHTML = nearScene(st);
      svg.setAttribute('aria-label', `Mei points at the balls. ${where()}`);
      w.querySelectorAll('[data-far]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.far === +st.far)));
      w.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === st.n)));
      say.hidden = !showSay;
      say.innerHTML = `<b>${cap(word())}</b> ${rest()}`;
      note.textContent = where();
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('[data-far],[data-n]'); if (!b) return;
      if (b.dataset.far != null) st.far = b.dataset.far === '1'; else st.n = +b.dataset.n;
      touched = true; S.sfx('tap'); paint();
      if (showSay && S.pref('readAloud', false)) S.speak(`${cap(word())} ${rest()}`);
      if (ctx.changed) ctx.changed();
    });
    paint();
    return {
      speak: () => (showSay ? `${cap(word())} ${rest()} ` : '') + where(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        const [wf, wm] = DEM[cfg.target], t = `“${cfg.target}”`;
        if ((st.n > 1 ? 2 : 1) !== wm) return { ok: false, msg: `${st.n > 1 ? 'There are three balls' : 'There is one ball'} now. Is ${t} for one thing, or more than one?` };
        if (+st.far !== wf) return { ok: false, msg: `The ${st.n > 1 ? 'balls are' : 'ball is'} ${st.far ? 'far away' : 'near Mei'} now. Is ${t} for things near or far?` };
        showSay = true; paint();
        return { ok: true };
      },
      retry() {},
      reveal() { const [wf, wm] = DEM[cfg.target]; st.far = !!wf; st.n = wm === 2 ? 3 : 1; touched = true; showSay = true; paint(); },
      lock(on) { locked = !!on; w.querySelectorAll('.art-seg button').forEach((b) => { b.disabled = locked; }); },
      destroy() {},
    };
  });

  const FRUIT = pic('art-fruit', 'A plate with a yellow banana and a red apple.');
  const OWL = pic('art-owl', 'A tree at night. A big owl sits on a branch under the moon.');
  const HEN = pic('art-hen', 'A hen stands next to a white egg in some straw.');
  const CAT2 = pic('art-cat', 'Two pictures. First, a cat comes in at the door. Then the same cat sits on the mat.');
  const SKY = pic('art-sky', 'The sun in the day sky, and the moon in the night sky.');
  const BOOKS = pic('art-books', 'Three books in a pile on a table.');
  const BALL = pic('art-ball', 'Mei holds a red ball in her hand.');
  const BOOK = pic('art-book', 'Mei holds up a book in her hand.');
  const CUP = pic('art-cup', 'Mei holds a hot cup in her hand.');
  const KITE = pic('art-kite', 'Mei points at a kite high in the sky. A child far away on a hill flies it.');
  const TWO = pic('art-two', 'Mei holds a ball in one hand. With the other hand she points at a ball far away on a hill.');
  const MOON = pic('art-moon', 'At night, Mei points up at the moon.');
  const SHELLS = pic('art-shells', 'Mei holds a basket with three shells in it.');
  const BIRDS = pic('art-birds', 'Mei points at three birds on a tree far away on a hill.');
  const MIX = pic('art-mix', 'Mei holds a hot cup in one hand. With the other hand she points at three birds on a tree far away.');
  const RAIN = pic('rain', 'A child holds an umbrella in the rain.');

  window.Studio.topic({
    id: 'e-article', subject: 'english', title: 'A, an and the',
    unit: 'Using words well',
    blurb: 'Choose a or an by listening to the first sound, and use the for one we already know. Then point with this, that, these and those.',
    badge: { name: 'Word picker', glyph: 'words' },
    lessons: [
      {
        id: 'aan', title: 'A or an', mins: 5,
        goal: 'Choose a or an by saying the next word out loud and listening to its first sound.',
        screens: [
          { type: 'choice', fig: FRUIT, text: 'Mei has a banana and … apple.', ask: 'Which word fits the gap?',
            options: ['an', 'a'], answer: 0, cols: true,
            wrong: { 1: 'Say “a apple” out loud. The two sounds bump into each other. Is there a word that is easier to say?' },
            hint: 'Say it out loud both ways. Which is easier to say?',
            why: 'We say “a banana” but “an apple”. Listen to how apple starts.' },
          { type: 'say', title: 'A and an',
            text: [`${term('A')} and ${term('an')} both mean one.`, `Use an before a ${term('vowel sound')}: a, e, i, o, u. Use a before a ${term('consonant sound')}, like b or c.`],
            fig: lines(`a ${hl('b')}anana`, `an ${hl('a')}pple`) },
          { type: 'sort', ask: 'Say each word. Does it take a or an?', bins: ['a', 'an'],
            items: [['egg', 1], ['dog', 0], ['owl', 1], ['pen', 0], ['umbrella', 1], ['kite', 0]],
            hint: 'Say each word out loud. Listen to the very first sound.',
            why: 'Egg, owl and umbrella start with a vowel sound, so they take an. Dog, pen and kite take a.' },
          { type: 'choice', fig: OWL, ask: 'What is sitting on the branch?', options: ['an owl', 'a owl'], answer: 0, cols: true,
            wrong: { 1: 'Say “a owl” out loud. Owl starts with an o sound. Which small word goes before a vowel sound?' },
            hint: 'Listen to the first sound of owl.',
            why: '“An owl.” Owl starts with a vowel sound, so we use an.' },
          { type: 'widget', ask: 'One small word is not right. Tap it.',
            widget: { type: 'mark', text: 'Ben ate an banana at lunch.', answers: [2], what: 'word',
              notes: { Ben: 'Ben is a name, and it is right. Look for a small word.', ate: 'Ate is right. It tells what Ben did.', banana: 'Banana is right. Look at the small word just before it.', at: 'At is right. Look at the word just before banana.', lunch: 'Lunch is right. Look at the word just before banana.' } },
            hint: 'Read it out loud. Which small word sounds wrong?',
            why: 'Banana starts with a consonant sound, so it should be “a banana”.' },
          { type: 'fill', fig: HEN, template: 'There is {0} hen and {1} egg.', bank: ['a', 'an'], reuse: true, answers: ['a', 'an'],
            ask: 'Fill in both gaps.',
            wrong: { an: 'Say “an hen” out loud. Listen to the first sound of hen.', a: 'Say “a egg” out loud. Listen to the first sound of egg.' },
            hint: 'Say hen and egg. Listen to how each one starts.',
            why: '“A hen and an egg.” Hen starts with a consonant sound. Egg starts with a vowel sound.' },
          { type: 'widget', ask: 'Two small words are wrong. Tap each one, then choose the right word.',
            widget: { type: 'art-fix', text: 'In my bag I have [an|a] banana, [a] pear and [a|an] apple.', bank: ['a', 'an'] },
            why: '“A banana, a pear and an apple.” Banana and pear start with consonant sounds. Apple starts with a vowel sound.' },
          { type: 'choice', title: 'Listen to the next word', text: 'Sometimes a describing word comes first: “… red apple”.', ask: 'Which word goes before red apple?',
            options: ['a', 'an'], answer: 0, cols: true,
            wrong: { 1: 'An goes before a vowel sound. Which word comes straight after the gap: red or apple?' },
            hint: 'Say the word that comes straight after the gap.',
            why: '“A red apple.” The word straight after is red, and red starts with a consonant sound.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['I', 'saw', 'a', 'big', 'owl', '.'], extra: ['an'], wrong: { an: 'The sentence needs the word big before owl. Which small word goes before big?' } },
            why: '“I saw a big owl.” The word straight after a is big, and big starts with a consonant sound.' },
        ],
        takeaways: ['A and an both mean one.', 'Use an before a vowel sound: an apple, an egg, an owl.', 'Use a before a consonant sound: a banana, a hen, a red apple.'],
        say: { prompt: 'In your own words: when do you use an?', ref: 'Use an before a word that starts with a vowel sound, like an apple. Use a before other sounds, like a banana.' },
      },
      {
        id: 'athe', title: 'A or the', mins: 5,
        goal: 'Use a for one of many, and the for one we already know or the only one.',
        screens: [
          { type: 'choice', fig: CAT2, text: '“A cat came in. … cat sat on the mat.”', ask: 'It is the same cat. Which word fits?',
            options: ['The', 'A'], answer: 0, cols: true,
            wrong: { 1: '“A cat” sounds like a new cat we have not met. Is it a new cat?' },
            hint: 'Have we met this cat before?',
            why: '“The cat sat on the mat.” We have met this cat already, so we say the.' },
          { type: 'say', title: 'A and the',
            text: `Use a or an for one of many, the first time we talk about it. Use ${term('the')} when we know which one.`,
            fig: lines('A cat came in.', `${hl('The')} cat sat down.`) },
          { type: 'widget', text: 'It is the same kite in both sentences.', ask: 'Tap the word that should change.',
            widget: { type: 'mark', text: 'Ravi got a kite. A kite was red.', answers: [4], what: 'word',
              notes: { a: 'This a is right. It is the first time we hear about the kite.', Ravi: 'Ravi is a name, and it is right. Look for a small word.', got: 'Got is right. It tells what Ravi did.', kite: 'Kite is right. Look at the small words before it.', was: 'Was is right. Look at the start of the second sentence.', red: 'Red is right. Look at the start of the second sentence.' } },
            hint: 'Which small word comes before kite the second time?',
            why: 'It should be “The kite was red.” We met the kite in the first sentence, so we know which one.' },
          { type: 'choice', fig: pic('kite', 'A girl flies a kite. The sun shines in the sky.'), text: 'There is only one sun in our sky.', ask: 'Which sentence is right?',
            options: ['The sun is hot.', 'A sun is hot.', 'An sun is hot.'], answer: 0,
            wrong: { 1: 'A is for one of many. How many suns are in our sky?', 2: 'An goes before a vowel sound, and sun starts with s. How many suns do we have?' },
            hint: 'How many suns are there?',
            why: '“The sun is hot.” There is only one sun, so we say the.' },
          { type: 'say', title: 'Only one',
            text: 'When there is only one, we use the: the sun, the moon, the sky.',
            fig: SKY },
          { type: 'choice', fig: BOOKS, ask: 'Which sentence fits the picture?',
            options: ['Mei has three books.', 'Mei has a books.', 'Mei has a book.'], answer: 0,
            wrong: { 1: 'A means one. Books means more than one. Can they go together?', 2: 'A book is just one book. Count the books in the picture.' },
            hint: 'Count the books. Then read each sentence.',
            why: 'A means one, so it goes with one thing: a book. For more than one, we say books, three books or the books.' },
          { type: 'widget', ask: 'Two small words are wrong. Tap each one, then choose the right word.',
            widget: { type: 'art-fix', text: 'I saw [a] bird in [a|the] sky. [A|The] bird sang a song.', bank: ['a', 'an', 'the'],
              wrong: { '1:a': 'There is only one sky. Which small word is for the only one?', '1:an': 'There is only one sky. Which small word is for the only one?', '2:a': '“A bird” sounds like a new bird. Is it the same bird?', '0:the': 'This is the first time we hear about the bird. Do we know which bird yet?' } },
            why: '“I saw a bird in the sky. The bird sang a song.” There is only one sky, and we already know which bird.' },
          { type: 'choice', title: 'We both know which one', text: 'There is one door in the room. Mum says, “Please shut … door.”', ask: 'Which word fits?',
            options: ['the', 'a'], answer: 0, cols: true,
            wrong: { 1: '“A door” could be any door. Does Mum mean any door, or the one in this room?' },
            hint: 'Do you and Mum both know which door?',
            why: '“Please shut the door.” You and Mum both know which door she means, so we say the.' },
          { type: 'fill', fig: OWL, template: 'There is {0} owl in the tree. It looks up at {1} moon.', bank: ['a', 'an', 'the'], reuse: true, answers: ['an', 'the'],
            ask: 'Fill in both gaps.',
            hint: 'Listen to the first sound of owl. Then think: how many moons are in our sky?',
            hint2: 'Owl starts with a vowel sound. And there is only one moon.',
            why: '“An owl”: owl starts with a vowel sound. “The moon”: there is only one.' },
        ],
        takeaways: ['Use a or an for one of many, the first time we talk about it.', 'Use the when we know which one, or when there is only one.', 'A goes with one thing: a book, never a books.'],
        say: { prompt: 'In your own words: when do you use the?', ref: 'Use the when we already know which one, like the cat we just met, or when there is only one, like the sun.' },
      },
      {
        id: 'this', title: 'This and that', mins: 5,
        goal: 'Use this for one thing near you, and that for one thing far away.',
        screens: [
          { type: 'choice', fig: BALL, text: 'Mei holds a ball in her hand.', ask: 'What does she say?',
            options: ['This ball is mine.', 'That ball is mine.'], answer: 0,
            wrong: { 1: 'That points to something away from Mei. Where is her ball?' },
            hint: 'Is the ball near Mei, or far away?',
            why: '“This ball is mine.” The ball is in her hand, so it is near her.' },
          { type: 'say', title: 'This and that',
            text: `Use ${term('this')} for one thing near you. Use ${term('that')} for one thing far away.`,
            fig: TWO },
          { type: 'choice', fig: KITE, text: 'Mei points at a kite high in the sky.', ask: 'What does she say?',
            options: ['Look at that kite.', 'Look at this kite.'], answer: 0,
            wrong: { 1: 'This is for something near you. Can Mei touch the kite?' },
            hint: 'Is the kite near Mei, or far away?',
            why: '“Look at that kite.” The kite is far away, so Mei says that.' },
          { type: 'widget', ask: 'Make the picture match the words: “That ball is red.”',
            widget: { type: 'art-near', target: 'that', many: false },
            hint: 'Is that for something near, or far away?',
            why: 'That is for one thing far away, so the ball goes far from Mei.' },
          { type: 'widget', text: 'Mei holds her bag and says:', ask: 'One word is not right. Tap it.',
            widget: { type: 'mark', text: 'Look at that bag in my hand.', answers: [2], what: 'word',
              notes: { Look: 'Look is right. Find the word that points to the bag.', at: 'At is right. Find the word that points to the bag.', bag: 'Bag is right. Look at the word just before it.', in: 'In is right. It tells where the bag is.', my: 'My is right. It tells whose hand it is.', hand: 'Hand is right. It tells us the bag is in her hand.' } },
            hint: 'Where is the bag? Which word points to it?',
            why: 'The bag is in her hand, so it is near. It should be “Look at this bag in my hand.”' },
          { type: 'widget', ask: 'One small word is wrong. Tap it, then choose the right word.',
            widget: { type: 'art-fix', text: '[That|This] pencil in my hand is blue. [That] bird on the roof is black.', bank: ['this', 'that'] },
            why: '“This pencil” is in my hand, so it is near. “That bird” is on the roof, far away.' },
          { type: 'widget', ask: 'Fix this sentence.', widget: { type: 'fix', text: 'that bird is far away', caps: [0], end: '.' },
            why: '“That bird is far away.” A sentence starts with a capital letter, even when the first word is that.' },
          { type: 'choice', fig: MOON, title: 'On their own', text: 'This and that can stand on their own: “This is my bag.”', ask: 'Mei points at the moon. What does she say?',
            options: ['That is the moon.', 'This is the moon.', 'That is a moon.'], answer: 0,
            wrong: { 1: 'This is for something near you. Is the moon near Mei?', 2: 'There is only one moon in our sky. Which small word is for the only one?' },
            hint: 'Is the moon near or far? How many moons are there?',
            why: '“That is the moon.” The moon is far away, and there is only one.' },
          { type: 'write', fig: BOOK, text: 'Mei holds up her new book.', ask: 'What does Mei say? Write it. Start with This.', need: ['this'], min: 3,
            short: 'Add a few more words. What does she say about the book?',
            example: 'This is my new book.',
            hint: 'The book is in her hand. What does she want to tell you about it?',
            why: 'The book is in her hand, near her, so she says this.' },
        ],
        takeaways: ['Use this for one thing near you.', 'Use that for one thing far away.', 'This and that can stand on their own: This is my bag.'],
        say: { prompt: 'In your own words: when do you say this, and when do you say that?', ref: 'Say this for one thing near you, like a ball in your hand. Say that for one thing far away, like a kite in the sky.' },
      },
      {
        id: 'these', title: 'These and those', mins: 5,
        goal: 'Use these for more than one thing near you, and those for more than one far away.',
        screens: [
          { type: 'choice', fig: SHELLS, text: 'Mei holds a basket of shells.', ask: 'What does she say?',
            options: ['These shells are pretty.', 'This shells are pretty.'], answer: 0,
            wrong: { 1: 'This is for one thing. How many shells are there?' },
            hint: 'Count the shells. Is there one, or more than one?',
            why: '“These shells are pretty.” There is more than one shell, and they are near Mei.' },
          { type: 'say', title: 'These and those',
            text: `For more than one, this becomes ${term('these')}, and that becomes ${term('those')}.`,
            fig: grid([['this', 'one, near'], ['that', 'one, far away'], ['these', 'more than one, near'], ['those', 'more than one, far away']]) },
          { type: 'choice', fig: BIRDS, text: 'Mei points at the birds on a tree far away.', ask: 'What does she say?',
            options: ['Look at those birds.', 'Look at these birds.', 'Look at that birds.'], answer: 0,
            wrong: { 1: 'These is for things near you. Are the birds near Mei?', 2: 'That is for one thing. How many birds are there?' },
            hint: 'Are the birds near or far? Is there one, or more than one?',
            why: '“Look at those birds.” There is more than one bird, and they are far away.' },
          { type: 'sort', ask: 'Which word goes with each one?', bins: ['this', 'these'],
            items: [['… cup', 0], ['… cups', 1], ['… shoes', 1], ['… hat', 0], ['… boxes', 1], ['… dog', 0]],
            hint: 'Is it one thing, or more than one?',
            why: 'This cup, this hat, this dog: one thing. These cups, these shoes, these boxes: more than one.' },
          { type: 'widget', ask: 'Make the picture match the words: “Those balls are red.”',
            widget: { type: 'art-near', target: 'those' },
            hint: 'Is it one ball, or more? Near, or far?',
            why: 'Those is for more than one thing far away: three balls, far from Mei.' },
          { type: 'widget', ask: 'One word is not right. Tap it.',
            widget: { type: 'mark', text: 'I like this shoes very much.', answers: [2], what: 'word',
              notes: { I: 'I is right. Look for the word that points to the shoes.', like: 'Like is right. Look for the word that points to the shoes.', shoes: 'Shoes is right: we wear two shoes. Look at the word just before it.', very: 'Very is right. Look at the words before shoes.', much: 'Much is right. Look at the words before shoes.' } },
            hint: 'How many shoes are there? Which word points to them?',
            why: 'Shoes means more than one, so it should be “these shoes”, not “this shoes”.' },
          { type: 'widget', ask: 'Two small words are wrong. Tap each one, then choose the right word.',
            widget: { type: 'art-fix', text: '[These|This] cup in my hand is hot. [This|Those] stars in the sky are bright. [These] sweets in my hand are for you.', bank: ['this', 'that', 'these', 'those'] },
            why: '“This cup” is one thing, near. “Those stars” are more than one, far away. “These sweets” are more than one, near.' },
          { type: 'fill', fig: MIX, title: 'All four', template: '{0} cup in my hand is hot. {1} birds on the tree are noisy.', bank: ['This', 'That', 'These', 'Those'], answers: ['This', 'Those'],
            ask: 'What does Mei say? Fill in both gaps.',
            wrong: {
              This: 'This is for one thing near you. Look at each gap: near or far? One, or more than one?',
              That: 'That is for one thing far away. Look at each gap: near or far? One, or more than one?',
              These: 'These is for more than one thing near you. Look at each gap: near or far? One, or more than one?',
              Those: 'Those is for more than one thing far away. Look at each gap: near or far? One, or more than one?',
            },
            hint: 'For each gap: is it near or far? One, or more than one?',
            why: 'The cup is one thing, near: this. The birds are more than one, far away: those.' },
          { type: 'write', fig: BIRDS, ask: 'Write a sentence about the birds far away. Use those.', need: ['those'], min: 3,
            short: 'Add a few more words. What are the birds doing?',
            example: 'Those birds are singing.',
            hint: 'Tell what the birds are doing, far away on the tree.',
            why: 'The birds are more than one, and far away, so we use those.' },
        ],
        takeaways: ['Use these for more than one thing near you.', 'Use those for more than one thing far away.', 'Say these shoes, never this shoes.'],
        say: { prompt: 'In your own words: when do you say these, and when do you say those?', ref: 'Say these for more than one thing near you, like shells in your hands. Say those for more than one thing far away, like birds on a tree.' },
      },
    ],
    keyIdeas: [
      { id: 'an', text: '<b>A</b> and <b>an</b> both mean one. Use an before a vowel sound: an apple, an egg, an ink pot, an owl, an umbrella.', say: 'When do you use an?' },
      { id: 'sound', text: 'Say the next word out loud and listen to its <b>first sound</b>. Use a before a consonant sound: a banana, a hen, a red apple.', say: 'How do you choose between a and an?' },
      { id: 'the', text: 'Use <b>the</b> when we know which one, or when there is only one: a cat came in; the cat sat down; the sun.', say: 'When do you use the?' },
      { id: 'one', text: '<b>A</b> goes with one thing: a book. For more than one, say books or the books, never a books.', say: 'Why can you not say a books?' },
      { id: 'this', text: '<b>This</b> is for one thing near you. <b>That</b> is for one thing far away.', say: 'When do you say this, and when do you say that?' },
      { id: 'these', text: '<b>These</b> is for more than one thing near you. <b>Those</b> is for more than one thing far away.', say: 'When do you say these, and when do you say those?' },
    ],
    glossary: [
      { term: 'a and an', def: 'Small words that mean one. A cat, an owl.' },
      { term: 'the', def: 'A small word for one we already know, or the only one. The sun.' },
      { term: 'vowel', def: 'The letters a, e, i, o and u. An goes before a vowel sound.' },
      { term: 'consonant', def: 'A letter that is not a vowel, like b, c or d. A goes before a consonant sound.' },
      { term: 'this and that', def: 'This is for one thing near you. That is for one thing far away.' },
      { term: 'these and those', def: 'These is for more than one thing near you. Those is for more than one far away.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'aan', ask: 'Which group is all right?', options: ['an owl, a pen, an egg', 'a owl, a pen, an egg', 'an owl, an pen, an egg'], answer: 0,
        why: 'Owl and egg start with a vowel sound, so they take an. Pen starts with a consonant sound, so it takes a.' },
      { type: 'fill', lesson: 'aan', template: 'At the zoo, I saw {0} elephant.', bank: ['a', 'an'], answers: ['an'],
        why: 'Elephant starts with a vowel sound, so we say an elephant.' },
      { type: 'choice', lesson: 'athe', text: '“We saw a dog at the park. … dog was wet.”', ask: 'It is the same dog. Which word fits?', options: ['The', 'A', 'An'], answer: 0, cols: true,
        why: 'We already know which dog, so we say the dog.' },
      { type: 'choice', lesson: 'athe', ask: 'Which sentence is right?', options: ['Ali has two books.', 'Ali has a books.', 'Ali has an books.'], answer: 0,
        why: 'A and an mean one, so they cannot go with books. Ali has two books.' },
      { type: 'choice', lesson: 'this', fig: CUP, text: 'Mei holds a cup in her hand.', ask: 'What does she say?', options: ['This cup is mine.', 'That cup is mine.', 'These cup is mine.'], answer: 0,
        why: 'The cup is one thing, near Mei, so she says this cup.' },
      { type: 'choice', lesson: 'this', text: 'Ali sees a plane high in the sky.', ask: 'What does he say?', options: ['Look at that plane.', 'Look at this plane.', 'Look at those plane.'], answer: 0,
        why: 'The plane is one thing, far away, so Ali says that plane.' },
      { type: 'choice', lesson: 'these', fig: BIRDS, text: 'Mei points at birds on a tree far away.', ask: 'What does she say?', options: ['Those birds are noisy.', 'These birds are noisy.', 'That birds are noisy.'], answer: 0,
        why: 'The birds are more than one, and far away, so she says those birds.' },
      { type: 'fill', lesson: 'these', template: '{0} new shoes on my feet are red.', bank: ['These', 'This', 'Those', 'That'], answers: ['These'],
        why: 'The shoes are more than one, and on my feet, so they are near: these shoes.' },
    ],
    explain: [
      { q: 'Ben wrote: “I ate a apple.” What needs fixing? Tell me why.',
        points: ['It should be an apple.', 'Apple starts with a vowel sound.', 'We use an before a vowel sound.'],
        model: 'It should be “I ate an apple.” Apple starts with a vowel sound, so we use an, not a.' },
      { q: 'Mei holds a pencil in her hand and says, “That pencil is mine.” What should she say? Tell me why.',
        points: ['She should say this pencil.', 'The pencil is in her hand, so it is near her.', 'This is for one thing near you; that is for one thing far away.'],
        model: 'She should say “This pencil is mine.” The pencil is in her hand, so it is near her. We use this for one thing near us, and that for one thing far away.' },
    ],
    simulate: [
      { title: 'Near or far', intro: 'Move the balls near Mei or far away. Make one ball or three. Watch the first word change.',
        widget: { type: 'art-near' },
        prompts: ['Make the sentence start with Those.', 'Move one ball far away. Which word do you see?', 'Now make three balls. What happens to that?'] },
      { title: 'A, an or the', intro: 'Choose the small word that fits.',
        screens: [
          { type: 'choice', ask: 'I ate … orange.', options: ['an', 'a'], answer: 0, cols: true, hint: 'Say orange. Listen to the first sound.', why: 'Orange starts with a vowel sound: an orange.' },
          { type: 'choice', fig: RAIN, ask: 'The child holds … umbrella.', options: ['an', 'a'], answer: 0, cols: true, hint: 'Say umbrella. Listen to the first sound.', why: 'Umbrella starts with a vowel sound: an umbrella.' },
          { type: 'choice', ask: 'Look at … moon tonight.', options: ['the', 'a'], answer: 0, cols: true, hint: 'How many moons are in our sky?', why: 'There is only one moon, so we say the moon.' },
          { type: 'fill', ask: 'Fill in both gaps.', template: 'I have {0} pen and {1} ink pot.', bank: ['a', 'an'], reuse: true, answers: ['a', 'an'], hint: 'Say pen and ink. Listen to how each one starts.', why: 'Pen starts with a consonant sound. Ink starts with a vowel sound.' },
          { type: 'choice', ask: 'A dog barked. … dog was hungry.', options: ['The', 'A'], answer: 0, cols: true, hint: 'Is it the same dog?', why: 'We already know which dog, so we say the dog.' },
          { type: 'widget', ask: 'Tap each wrong word, then choose the right one.', widget: { type: 'art-fix', text: '[An|A] hen laid [a|an] egg.', bank: ['a', 'an', 'the'] },
            why: '“A hen laid an egg.” Hen starts with a consonant sound. Egg starts with a vowel sound.' },
        ] },
      { title: 'This, that, these or those', intro: 'Is it near or far? Is there one, or more than one?',
        screens: [
          { type: 'choice', fig: CUP, ask: 'Mei holds a cup. What does she say?', options: ['This cup is hot.', 'That cup is hot.'], answer: 0, hint: 'Is the cup near Mei?', why: 'The cup is one thing, in her hand: this cup.' },
          { type: 'choice', fig: KITE, ask: 'Mei points at the kite. What does she say?', options: ['That kite is high.', 'This kite is high.'], answer: 0, hint: 'Is the kite near Mei?', why: 'The kite is one thing, far away: that kite.' },
          { type: 'choice', fig: SHELLS, ask: 'What does Mei say about the shells?', options: ['These shells are mine.', 'Those shells are mine.', 'This shells are mine.'], answer: 0, hint: 'How many shells? Are they near or far?', why: 'The shells are more than one, near Mei: these shells.' },
          { type: 'choice', fig: BIRDS, ask: 'Mei points at the birds. What does she ask?', options: ['What are those?', 'What are these?'], answer: 0, hint: 'Are the birds near Mei?', why: 'The birds are more than one, far away: those.' },
          { type: 'widget', ask: 'Make the picture match the words: “These balls are red.”', widget: { type: 'art-near', target: 'these', start: { far: true, n: 1 } }, why: 'These is for more than one thing near you: three balls, near Mei.' },
          { type: 'fill', ask: 'Fill in the gap.', template: '{0} socks on my feet are new.', bank: ['These', 'Those', 'This'], answers: ['These'], hint: 'How many socks? Are they near or far?', why: 'The socks are more than one, on my feet, so they are near: these socks.' },
        ] },
    ],
  });
})();
