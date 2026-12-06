/* NasLearn · English · ABC order (Primary 2 word skills: dictionary skills)
   The 26 letters in order, small and capital; the letter just before, just
   after and between; putting words in ABC order by the first letter; when
   the first letters are the same, looking at the second letter (bag, bed,
   bus); finding where a word goes on a picture dictionary page; why ABC
   order helps (a class list, a dictionary, a shelf of books).
   Mistakes it works on: ordering by length, by size or by meaning (the
   order meals are eaten, the order we count in); ignoring the second
   letter; looking at the second letter when the first letters differ;
   b and d, p and q, m and w; the l m n o p blur of the alphabet song; a
   word with a capital letter put first because of its capital.
   Left out on purpose: guide words (judged P3 or later), the third letter
   (no screen needs it), letter sounds (Sounds and spelling, e-phon).
   Topic scenes (prefix abc): children lined up in ABC order, books on a
   shelf. Topic CSS: abc-t, abc-div, abc-big, abc-sp, abc-newbook,
   abc-route, abc-words, abc-pairs, abc-cards, abc-parts and the widget
   classes below.
   Two widgets of its own, registered here:
     abc-strip  an alphabet strip. Tap the letter just before or just after
                a letter; or fill the gaps from a bank of letter tiles; or,
                in Play, tap any letter to see its neighbours, and switch
                between small and capital letters.
     abc-dict   a picture dictionary page, a word list or a class list in
                ABC order, with a new word to place: tap the gap where it
                goes. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const idx = (l) => ABC.indexOf(String(l).toLowerCase());
  /** A speech engine reads a capital letter by its name; a small "a" can come out as the word "a". */
  const U = (l) => String(l).toUpperCase();
  /** Letters that face the other way, or are turned upside down. */
  const LOOK = { b: 'd', d: 'b', p: 'q', q: 'p', m: 'w', w: 'm', n: 'u', u: 'n' };
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

  S.css('e-abc', `
.pic-svg .abc-t{font:700 15px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .abc-div{stroke:var(--line2);stroke-width:2;stroke-dasharray:3 4}
.pic-svg .abc-big{font:700 21px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .abc-sp{font:700 15px var(--text);fill:var(--ink)}
.pic-svg .abc-newbook{fill:var(--soft);stroke:var(--subj);stroke-width:2.2;stroke-dasharray:5 4}
.pic-svg .abc-route{fill:none;stroke:var(--subj);stroke-width:2.2;stroke-dasharray:3 3;stroke-linecap:round}
.abc-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.abc-words span{font:400 26px/1.3 var(--text);padding:6px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.abc-words b{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
.abc-pairs{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;width:100%}
.abc-pairs span{display:grid;place-items:center;padding:4px 0;font:400 21px/1.3 var(--text);border-radius:10px;background:var(--paper);border:1.5px solid var(--line2)}
.abc-cards{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.abc-cards div{display:grid;justify-items:center;gap:2px;padding:8px 16px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);font-size:23px}
.abc-cards .abc-ic.pic-svg{width:52px;height:52px}
.abc-parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%}
.abc-parts div{display:grid;gap:2px;justify-items:center;padding:10px 4px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.abc-parts small{font-size:15px;font-weight:700;color:var(--ink3)}
.abc-parts b{font:400 22px var(--text);white-space:nowrap}
.abc{display:grid;gap:12px;justify-items:center}
.abc.free{margin:0 -8px}
.abc-strip{display:grid;gap:5px;width:100%;margin:0 auto}
.abc-l{appearance:none;display:grid;place-items:center;min-height:50px;padding:0;font:400 27px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;touch-action:manipulation}
button.abc-l{cursor:pointer}
button.abc-l:hover{border-color:var(--ink3)}
button.abc-l:active{transform:translateY(2px)}
.abc-strip.still{gap:3px}
.abc-strip.still .abc-l{min-height:36px;font-size:20px;border-bottom-width:1.5px;border-radius:8px}
.abc-l.at,.abc-l.hl{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.abc-l.nb{border-color:var(--subj);border-style:dashed}
.abc-l[aria-pressed=true]{border-color:var(--subj);background:var(--subj);color:var(--on);font-weight:700}
.abc-l.right,.abc-l.right[aria-pressed=true]{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 15%,var(--paper));color:var(--ink)}
.abc-l.wrong,.abc-l.wrong[aria-pressed=true]{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper));color:var(--ink)}
.abc-l.gap{border:2px dashed var(--subj);border-bottom-width:2px;background:var(--paper);color:var(--ink)}
.abc-l.gap.cur{border-style:solid;box-shadow:0 0 0 3px var(--soft)}
.abc-l.gap.full{border-style:solid;background:var(--soft);font-weight:700}
.abc-l.gap.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 15%,var(--paper))}
.abc-l.gap.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.abc-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.abc-tile{appearance:none;font:400 27px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:54px;min-width:54px;padding:0 12px;cursor:pointer;touch-action:manipulation}
.abc-tile:hover{border-color:var(--ink3)}
.abc-tile:active{transform:translateY(2px)}
.abc-tile.used{visibility:hidden}
.abc-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
.abc-caps{min-height:46px}
.abc-dict{display:grid;gap:12px}
.abc-new{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px}
.abc-new>span{font-size:15.5px;font-weight:700;color:var(--ink3)}
.abc-new b{display:inline-flex;align-items:center;gap:8px;min-height:54px;padding:4px 18px 4px 10px;border:2px dashed var(--subj);border-radius:12px;background:var(--soft);font:700 24px var(--text);color:var(--ink)}
.abc-new.plain b{padding-left:18px}
.abc-page{padding:10px 12px 12px 20px;border:1.5px solid var(--line2);border-radius:4px 14px 14px 4px;background:var(--paper);box-shadow:inset 8px 0 0 var(--bg2),0 3px 0 var(--line)}
.abc-page.list{border-radius:12px;padding-left:12px;box-shadow:0 3px 0 var(--line)}
.abc-head{display:flex;align-items:baseline;gap:12px;padding:2px 6px 8px;margin-bottom:6px;border-bottom:1.5px solid var(--line);font:600 32px/1 var(--display);color:var(--subj)}
.abc-head small{font:700 14.5px var(--text);color:var(--ink3)}
.abc-head.list{font:700 17px var(--text);color:var(--ink2)}
.abc-rows{display:grid}
.abc-row,.abc-slot.on{display:flex;align-items:center;gap:12px;min-height:46px;padding:2px 8px;font-size:23px;line-height:1.2}
.abc-ic.pic-svg{width:38px;height:38px;max-width:none;margin:0;flex:none}
.abc-dict.still .abc-row{min-height:40px}
.abc-dict.still .abc-ic.pic-svg{width:34px;height:34px}
.abc-slot{appearance:none;position:relative;display:flex;align-items:center;justify-content:center;width:100%;min-height:24px;margin:0;padding:0;font:inherit;color:var(--ink3);background:transparent;border:0;border-radius:10px;cursor:pointer;touch-action:manipulation}
.abc-slot::before{content:"";position:absolute;left:0;right:0;top:-11px;bottom:-11px}
.abc-slot::after{content:"";position:absolute;left:8px;right:8px;top:50%;border-top:2px dashed var(--line2)}
.abc-plus{position:relative;z-index:1;display:grid;place-items:center;width:28px;height:22px;border-radius:999px;background:var(--paper);border:1.5px solid var(--line2);font:700 16px/1 var(--text);color:var(--ink3)}
.abc-slot:hover::after,.abc-slot:focus-visible::after{border-top-color:var(--subj)}
.abc-slot:hover .abc-plus,.abc-slot:focus-visible .abc-plus{border-color:var(--subj);color:var(--subj)}
.abc-slot.on{justify-content:flex-start;color:var(--ink);background:var(--soft);border:2px dashed var(--subj);margin:3px 0;font-weight:700}
.abc-slot.on::after{display:none}
.abc-slot.on.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper))}
.abc-slot.on.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
`);

  /* ---------- small pictures for the picture dictionary (viewBox 0 0 48 48) ---------- */
  const starPath = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path class="kin" d="${d}Z"/>`; };
  const ICON = {
    bag: '<path class="ink" d="M18 15v-3a6 6 0 0 1 12 0v3"/><rect class="dye" x="9" y="15" width="30" height="27" rx="5"/><rect class="paper" x="15" y="25" width="18" height="10" rx="2"/>',
    bed: '<path class="ink" d="M6 12v28M42 26v14"/><rect class="fill" x="6" y="26" width="36" height="8" rx="2"/><rect class="paper" x="9" y="19" width="11" height="7" rx="3"/><path class="dye" d="M21 26v-6h17a4 4 0 0 1 4 4v2z"/>',
    bird: '<path class="dye" d="M12 27l-8-5 2 10z"/><ellipse class="dye" cx="22" cy="28" rx="12" ry="9"/><circle class="dye" cx="32" cy="18" r="7"/><path class="kin" d="M38 16l7 2-7 3z"/><circle class="dot" cx="34" cy="17" r="1.5"/><path class="ink" d="M19 37v6M25 37v6M17 28q5 4 10 0"/>',
    box: '<path class="fill" d="M8 17l16-7 16 7v21l-16 7-16-7z"/><path class="ink" d="M8 17l16 7 16-7M24 24v21"/>',
    bus: '<rect class="dye" x="4" y="11" width="40" height="25" rx="4"/><rect class="paper" x="8" y="15" width="9" height="8" rx="1.5"/><rect class="paper" x="19.5" y="15" width="9" height="8" rx="1.5"/><rect class="paper" x="31" y="15" width="9" height="8" rx="1.5"/><circle class="fill" cx="13" cy="37" r="4.5"/><circle class="fill" cx="35" cy="37" r="4.5"/>',
    sea: '<circle class="kin" cx="35" cy="13" r="6"/><path class="dye" d="M4 28q5-5 10 0t10 0 10 0 10 0v14H4z"/><path class="ink" d="M4 36q5-5 10 0t10 0 10 0 10 0"/>',
    sock: '<path class="dye" d="M18 5h13v22q0 4-3 7l-5 5q-5 5-11 1q-4-4 1-9l5-5z"/><path class="ink" d="M18 11h13"/>',
    spoon: '<rect class="fill" x="22" y="21" width="4" height="22" rx="2"/><ellipse class="fill" cx="24" cy="14" rx="7" ry="9"/>',
    star: starPath(24, 25, 19),
    sun: '<circle class="kin" cx="24" cy="24" r="9"/><path class="ink" d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4 4M33.5 33.5l4 4M10.5 37.5l4-4M33.5 14.5l4-4"/>',
    map: '<path class="fill" d="M5 12l12-5 14 5 12-5v29l-12 5-14-5-12 5z"/><path class="ink" d="M17 7v29M31 12v29"/><path class="abc-route" d="M10 30q7-9 13-3t13-10"/>',
    melon: '<path class="fill" d="M5 16a19 19 0 0 0 38 0z"/><path class="dye" d="M10 16a14 14 0 0 0 28 0z"/><circle class="dot" cx="18" cy="21" r="1.5"/><circle class="dot" cx="24" cy="25" r="1.5"/><circle class="dot" cx="30" cy="21" r="1.5"/>',
    milk: '<path class="paper" d="M14 18l4-9h12l4 9v25H14z"/><path class="ink" d="M14 18h20"/><rect class="dye" x="18" y="25" width="12" height="10" rx="1.5"/>',
    moon: '<path class="kin" d="M23.5 6A18 18 0 1 0 40.9 30.3A15 15 0 1 1 23.5 6Z"/>',
    mug: '<path class="ink" d="M33 20h4a5 5 0 0 1 0 10h-4"/><path class="dye" d="M11 15h22v22a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5z"/><path class="ink" d="M17 10q2-3 0-6M25 10q2-3 0-6" opacity=".6"/>',
  };
  const iconOf = (w) => (ICON[w] ? `<svg class="pic-svg abc-ic" viewBox="0 0 48 48" aria-hidden="true">${ICON[w]}</svg>` : '');

  /* ---------- figures ---------- */
  const STRIP = { type: 'abc-strip', static: true };
  /** Words with the first (or second) letter marked. */
  const marked = (list, at) => box(`<div class="abc-words">${list.map((w) => `<span>${esc(w.slice(0, at))}<b>${esc(w[at])}</b>${esc(w.slice(at + 1))}</span>`).join('')}</div>`);
  const PAIRS = box(`<div class="abc-pairs" role="img" aria-label="Every capital letter with its small letter, from A a to Z z">${ABC.map((l) => `<span>${U(l)}${l}</span>`).join('')}</div>`);
  const cards = (list) => box(`<div class="abc-cards">${list.map((w) => `<div>${iconOf(w)}<span>${esc(w)}</span></div>`).join('')}</div>`);
  const PARTS = box('<div class="abc-parts"><div><small>Start</small><b>a b c …</b></div><div><small>Middle</small><b>… m n …</b></div><div><small>End</small><b>… x y z</b></div></div>');

  /* ---------- abc-strip: an alphabet strip ----------
     cfg: from, to ('a', 'z'): the stretch of the alphabet to show.
          caps: show capital letters.
          at ('g') and want ('after' | 'before'): tap the letter just after (or before) the one marked.
          gaps (['m', 'n', 'o']): those letters are missing; tap tiles from the bank to fill the gaps.
               extra (['u']): tiles in the bank that do not belong.
          wrong { letter: 'message' }: replaces the built in message for that letter.
          hl (['m']): letters to mark in a picture (static) strip.
     static, or ctx.figure: a picture, nothing to tap. ctx.free (Play): tap any letter to see the
     letters just before and just after it, and switch between small and capital letters. */
  S.widget('abc-strip', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const still = !free && !!(ctx.figure || cfg.static);
    const gaps = (cfg.gaps || []).map((l) => l.toLowerCase());
    const mode = free ? 'free' : still ? 'still' : gaps.length ? 'gaps' : 'tap';
    let caps = !!cfg.caps;
    const range = ABC.slice(idx(cfg.from || 'a'), idx(cfg.to || 'z') + 1);
    const hl = new Set((cfg.hl || []).map((l) => l.toLowerCase()));
    const at = cfg.at ? cfg.at.toLowerCase() : null, want = cfg.want === 'before' ? 'before' : 'after';
    const target = at ? ABC[idx(at) + (want === 'before' ? -1 : 1)] : null;
    const sh = (l) => (caps ? U(l) : l);
    const q = (l) => `“${sh(l)}”`;
    // tap and free: the letter chosen; gaps: which bank tile sits in each gap
    let sel = null, mark = '', locked = false;
    const bank = gaps.concat((cfg.extra || []).map((l) => l.toLowerCase()));
    const order = S.shuffled(bank, bank.join('') + range.join(''));
    const put = {}, gmark = {};
    let cur = gaps[0] || null;

    const n = range.length;
    const cols = still ? Math.min(n, 9) : Math.ceil(n / Math.ceil(n / 6));
    const w = el('div', `abc${free ? ' free' : ''}`);
    w.innerHTML = `${free ? '<button type="button" class="btn small abc-caps" data-caps aria-pressed="false">Show capital letters</button>' : ''}
      <div class="abc-strip${still ? ' still' : ''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:${cols * (still ? 48 : 64)}px"${still ? ` role="img" aria-label="The alphabet, from ${esc(sh(range[0]))} to ${esc(sh(range[n - 1]))}"` : ' role="group" aria-label="Alphabet strip"'}></div>
      ${mode === 'gaps' ? '<div class="abc-bank" role="group" aria-label="Letter tiles"></div>' : ''}
      ${still ? '' : '<div class="abc-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const strip = w.querySelector('.abc-strip'), bankEl = w.querySelector('.abc-bank'), noteEl = w.querySelector('.abc-note');
    const capsBtn = w.querySelector('[data-caps]');
    const note = (t) => { if (noteEl) noteEl.textContent = t; };
    const prevOf = (l) => ABC[idx(l) - 1], nextOf = (l) => ABC[idx(l) + 1];
    const openGaps = () => gaps.filter((g) => put[g] == null);
    /** Where a gap is, in words: after the letter before it, if that one is showing. */
    function where(g) {
      const k = range.indexOf(g), p = range[k - 1], nx = range[k + 1];
      if (p && !gaps.includes(p)) return `the gap after ${q(p)}`;
      if (nx && !gaps.includes(nx)) return `the gap before ${q(nx)}`;
      return `the ${ORD[gaps.indexOf(g)] || 'next'} gap`;
    }

    function paint(focusSel) {
      strip.innerHTML = range.map((l) => {
        if (still) return `<span class="abc-l${hl.has(l) ? ' hl' : ''}">${esc(sh(l))}</span>`;
        if (mode === 'gaps') {
          if (!gaps.includes(l)) return `<span class="abc-l">${esc(sh(l))}</span>`;
          const t = put[l] == null ? '' : bank[put[l]];
          return `<button type="button" class="abc-l gap${t ? ' full' : ''}${l === cur && !t ? ' cur' : ''}${gmark[l] ? ' ' + gmark[l] : ''}" data-g="${l}" aria-label="${t ? `${esc(sh(t))} in ${esc(where(l))}. Tap to take it out.` : `Empty: ${esc(where(l))}`}">${esc(sh(t))}</button>`;
        }
        const cls = ['abc-l'];
        if (mode === 'tap' && l === at) cls.push('at');
        if (mode === 'free' && sel && (l === prevOf(sel) || l === nextOf(sel))) cls.push('nb');
        if (l === sel && mark) cls.push(mark);
        return `<button type="button" class="${cls.join(' ')}" data-l="${l}" aria-pressed="${l === sel}" aria-label="${esc(U(l))}${l === at ? ', marked' : ''}">${esc(sh(l))}</button>`;
      }).join('');
      if (bankEl) {
        bankEl.innerHTML = order.map(([t, i]) => `<button type="button" class="abc-tile${Object.values(put).includes(i) ? ' used' : ''}" data-b="${i}" aria-label="${esc(U(t))}">${esc(sh(t))}</button>`).join('');
      }
      if (focusSel) { const f = w.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
    }

    function freeNote(l) {
      const L = q(l);
      if (l === 'a') return `${L} is the first letter. Just after it is ${q('b')}.`;
      if (l === 'z') return `${L} is the last letter. Just before it is ${q('y')}.`;
      return `${L}. Just before it is ${q(prevOf(l))}. Just after it is ${q(nextOf(l))}.`;
    }
    const speakFree = (l) => (l === 'a' ? 'A. Just after it, B.' : l === 'z' ? 'Z. Just before it, Y.' : `${U(l)}. Just before it, ${U(prevOf(l))}. Just after it, ${U(nextOf(l))}.`);

    if (!still) w.addEventListener('click', (ev) => {
      if (locked) return;
      const kb = ev.detail === 0;
      if (ev.target.closest('[data-caps]')) {
        caps = !caps; S.sfx('tap');
        capsBtn.textContent = caps ? 'Show small letters' : 'Show capital letters';
        capsBtn.setAttribute('aria-pressed', String(caps));
        note(caps ? 'Now the capital letters. The order stays the same.' : 'Now the small letters. The order stays the same.');
        paint(); return;
      }
      const lb = ev.target.closest('[data-l]');
      if (lb) {
        sel = lb.dataset.l; mark = ''; S.sfx('tap');
        if (mode === 'free') { note(freeNote(sel)); if (S.pref('readAloud', false)) S.speak(speakFree(sel)); }
        else { note(`You chose ${q(sel)}.`); if (S.pref('readAloud', false)) S.speak(U(sel)); }
        paint(kb ? `[data-l="${sel}"]` : null); ctx.changed(); return;
      }
      const gb = ev.target.closest('[data-g]');
      if (gb) {
        const g = gb.dataset.g;
        Object.keys(gmark).forEach((k) => { delete gmark[k]; });
        if (put[g] != null) { const t = bank[put[g]]; delete put[g]; note(`${q(t)} is back with the other tiles.`); }
        else note(`The next tile you tap goes in ${where(g)}.`);
        cur = g; S.sfx('tap'); paint(kb ? `[data-g="${g}"]` : null); ctx.changed(); return;
      }
      const tb = ev.target.closest('[data-b]');
      if (tb) {
        const i = +tb.dataset.b;
        if (!cur || put[cur] != null) cur = openGaps()[0] || null;
        if (!cur) { note('Every gap is full. Tap a gap to take a tile out.'); return; }
        Object.keys(gmark).forEach((k) => { delete gmark[k]; });
        put[cur] = i; S.sfx('tap');
        if (S.pref('readAloud', false)) S.speak(U(bank[i]));
        note(`You put ${q(bank[i])} in ${where(cur)}.`);
        cur = openGaps()[0] || null;
        paint(kb ? (cur ? `[data-g="${cur}"]` : '.abc-tile:not(.used)') : null); ctx.changed();
      }
    });
    paint();
    if (mode === 'tap') note('Tap a letter.');
    else if (mode === 'gaps') note('Tap a tile to put it in the next gap.');
    else if (mode === 'free') note('Tap any letter.');

    /** What a wrong tap shows, said kindly, without naming the letter that fits. */
    function aboutTap(l) {
      if (cfg.wrong && cfg.wrong[l]) return cfg.wrong[l];
      if (l === at) return `That is ${q(at)} itself. Which letter is just ${want} it?`;
      const before = idx(l) < idx(at);
      if (want === 'after' && before) return `${q(l)} comes before ${q(at)}. Just after means the next letter along.`;
      if (want === 'before' && !before) return `${q(l)} comes after ${q(at)}. Just before means the letter in front of it.`;
      return `${q(l)} comes ${want} ${q(at)}, but not just ${want} it. Is there a letter in between?`;
    }
    /** What a wrong tile in a gap shows. */
    function aboutGap(g) {
      const t = bank[put[g]];
      if (cfg.wrong && cfg.wrong[t]) return cfg.wrong[t];
      if (LOOK[t] === g) return `Look closely at ${q(t)}. It is easy to mix up with a letter that ${'mnuw'.includes(t) ? 'is turned upside down' : 'faces the other way'}.`;
      if (gaps.includes(t)) return `${q(t)} belongs in this strip, but in a different gap. Say the letters slowly, one at a time.`;
      return `${q(t)} is not in this part of the alphabet.${idx(t) > 0 ? ` It comes after ${q(prevOf(t))}.` : ''}`;
    }

    return {
      speak() {
        if (mode === 'gaps') return `${range.map((l) => (gaps.includes(l) ? 'gap' : U(l))).join(', ')}. The tiles are ${bank.map(U).join(', ')}.`;
        if (mode === 'free') return 'Tap any letter to see the letters just before and just after it.';
        if (mode === 'tap') return `The letters are ${range.map(U).join(', ')}.`;
        return '';
      },
      ready() {
        if (mode === 'tap') return sel != null;
        if (mode === 'gaps') return openGaps().length === 0;
        return true;
      },
      check() {
        if (mode === 'tap') {
          if (sel === target) { mark = 'right'; paint(); note(`${q(target)} comes just ${want} ${q(at)}.`); return { ok: true }; }
          mark = 'wrong'; paint(); note(`${q(sel)} is marked.`);
          return { ok: false, msg: aboutTap(sel) };
        }
        if (mode === 'gaps') {
          const bad = gaps.filter((g) => bank[put[g]] !== g);
          gaps.forEach((g) => { gmark[g] = bad.includes(g) ? 'wrong' : 'right'; });
          paint();
          if (!bad.length) { note(range.map(sh).join(', ')); return { ok: true }; }
          note(bad.length === 1 ? 'The tile marked needs another look.' : 'The tiles marked need another look.');
          return { ok: false, msg: aboutGap(range.find((l) => bad.includes(l))) };
        }
        return { ok: true };
      },
      retry() {
        if (mode === 'tap') { if (mark === 'wrong') sel = null; mark = ''; note('Tap a letter.'); }
        if (mode === 'gaps') {
          gaps.forEach((g) => { if (gmark[g] === 'wrong') delete put[g]; delete gmark[g]; });
          cur = openGaps()[0] || null; note('Tap a tile to put it in the next gap.');
        }
        paint();
      },
      reveal() {
        if (mode === 'tap') { sel = target; mark = 'right'; note(`${q(target)} comes just ${want} ${q(at)}.`); }
        if (mode === 'gaps') { gaps.forEach((g, k) => { put[g] = k; gmark[g] = 'right'; }); cur = null; note(range.map(sh).join(', ')); }
        paint();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- abc-dict: where does the new word go? ----------
     cfg: words (in ABC order, as they stand on the page), add (the new word, which goes between two
          of them, or at the top, or at the end), letter ('b': a picture dictionary page for that letter,
          with a picture by each word that has one), head ('Class list': a list with a heading instead),
          names (true: say "name" in place of "word"), wrong { slot: 'message' } with slots counted from
          0 at the top. Without add, or as a static picture, it shows the page and nothing to tap. */
  S.widget('abc-dict', (host, cfg, ctx) => {
    const words = cfg.words, add = cfg.add, n = words.length;
    const still = !add || !!(ctx.figure || cfg.static);
    const noun = cfg.names ? 'name' : 'word';
    const low = (x) => String(x).toLowerCase();
    const right = add ? words.filter((x) => low(x) < low(add)).length : -1;
    const qq = (x) => `“${x}”`;
    // pictures only on a picture dictionary page, so a plain list never shows one word with a picture
    const icon = (x) => (cfg.letter ? iconOf(x) : '');
    let chosen = null, mark = '', locked = false;
    const place = (k) => (k === 0 ? `at the top, before ${qq(words[0])}` : k === n ? `at the end, after ${qq(words[n - 1])}` : `between ${qq(words[k - 1])} and ${qq(words[k])}`);
    const w = el('div', `abc-dict${still ? ' still' : ''}`);
    const L = cfg.letter ? cfg.letter.toLowerCase() : '';
    w.innerHTML = `${still ? '' : `<div class="abc-new${icon(add) ? '' : ' plain'}"><span>New ${noun}</span><b>${icon(add)}${esc(add)}</b></div>`}
      <div class="abc-page${L ? '' : ' list'}">${L ? `<div class="abc-head">${esc(U(L))} ${esc(L)}<small>picture dictionary</small></div>` : cfg.head ? `<div class="abc-head list">${esc(cfg.head)}</div>` : ''}<div class="abc-rows"></div></div>
      ${still ? '' : '<div class="abc-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const rows = w.querySelector('.abc-rows'), noteEl = w.querySelector('.abc-note');
    const note = (t) => { if (noteEl) noteEl.textContent = t; };
    const row = (x) => `<div class="abc-row">${icon(x)}<span>${esc(x)}</span></div>`;
    function paint(focusK) {
      let h = '';
      for (let k = 0; k <= n; k++) {
        if (!still) {
          h += chosen === k
            ? `<button type="button" class="abc-slot on${mark ? ' ' + mark : ''}" data-k="${k}" aria-label="${esc(add)} is here, ${esc(place(k).replace(/[“”]/g, ''))}">${icon(add)}<span>${esc(add)}</span></button>`
            : `<button type="button" class="abc-slot" data-k="${k}" aria-label="Put ${esc(add)} ${esc(place(k).replace(/[“”]/g, ''))}"><span class="abc-plus" aria-hidden="true">+</span></button>`;
        }
        if (k < n) h += row(words[k]);
      }
      rows.innerHTML = h;
      if (focusK != null) { const f = rows.querySelector(`[data-k="${focusK}"]`); if (f) f.focus({ preventScroll: true }); }
    }
    if (!still) w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('[data-k]'); if (!b) return;
      chosen = +b.dataset.k; mark = ''; S.sfx('tap');
      note(`You put ${qq(add)} ${place(chosen)}.`);
      paint(ev.detail === 0 ? chosen : null); ctx.changed();
    });
    paint();
    note(`Tap a gap to put ${qq(add)} there.`);

    /** Compare the new word with the word it was put next to, without saying where it goes. */
    function about(k) {
      if (cfg.wrong && cfg.wrong[k] != null) return cfg.wrong[k];
      const other = k < right ? words[k] : words[k - 1];
      if (low(add)[0] !== low(other)[0]) return `${qq(add)} starts with ${add[0]}. ${qq(other)} starts with ${other[0]}. Which letter comes first in the alphabet?`;
      return `${qq(add)} and ${qq(other)} both start with ${add[0]}. Look at the second letter of each ${noun}.`;
    }

    return {
      speak: () => `${L ? `The page for ${U(L)}.` : cfg.head ? `${cfg.head}.` : ''} The ${noun}s are: ${words.join(', ')}.${still ? '' : ` The new ${noun} is ${add}.`}`,
      ready: () => still || chosen != null,
      check() {
        if (still) return { ok: true };
        if (chosen === right) { mark = 'right'; paint(); note(`${qq(add)} goes ${place(right)}.`); return { ok: true }; }
        mark = 'wrong'; paint(); note(`${qq(add)} is marked. It does not go there.`);
        return { ok: false, msg: about(chosen) };
      },
      retry() { if (mark === 'wrong') chosen = null; mark = ''; note(`Tap a gap to put ${qq(add)} there.`); paint(); },
      reveal() { if (still) return; chosen = right; mark = 'right'; note(`${qq(add)} goes ${place(right)}.`); paint(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const label = (x, y, t) => `<text class="abc-t" x="${x}" y="${y}">${t}</text>`;
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  S.scene('abc-line', ground(148) + '<line class="abc-div" x1="232" y1="40" x2="232" y2="148"/>'
    + P(52, 148, 0.85) + P(114, 148, 0.85) + P(176, 148, 0.85, { hair: 'long' }) + P(290, 148, 0.85, { armUp: true })
    + '<path class="ink" d="M266 110h-22M251 103l-7 7 7 7"/>'
    + label(52, 167, 'Ali') + label(114, 167, 'Ben') + label(176, 167, 'Cara') + label(290, 167, 'Dev'));
  /** A book standing on the shelf: its first letter at the top, its title down the spine. */
  const book = (x, h, title, cls) => {
    const y = 150 - h;
    return `<rect class="${cls}" x="${x}" y="${y}" width="48" height="${h}" rx="3"/><rect class="dye" x="${x}" y="138" width="48" height="6"/>`
      + `<text class="abc-big" x="${x + 24}" y="${y + 25}">${title[0]}</text>`
      + `<text class="abc-sp" dominant-baseline="central" transform="translate(${x + 24} ${y + 37}) rotate(90)">${title}</text>`;
  };
  S.scene('abc-shelf', '<rect class="fill" x="6" y="150" width="328" height="10" rx="2"/>'
    + book(10, 118, 'Ants', 'paper') + book(60, 128, 'Boats', 'fill') + book(110, 138, 'Dinosaurs', 'paper')
    + book(160, 112, 'Pets', 'fill') + book(210, 124, 'Trains', 'paper')
    + '<g transform="rotate(6 298 150)"><rect class="abc-newbook" x="274" y="32" width="48" height="118" rx="3"/>'
    + '<text class="abc-big" x="298" y="57">K</text><text class="abc-sp" dominant-baseline="central" transform="translate(298 69) rotate(90)">Kites</text></g>');

  const PAGE_B = ['bag', 'bed', 'bird', 'bus'];

  window.Studio.topic({
    id: 'e-abc', subject: 'english', title: 'ABC order',
    unit: 'Words and sounds',
    blurb: 'Say the alphabet in order, put words in ABC order by the first letter and then the second, and find where a word goes in a picture dictionary.',
    badge: { name: 'ABC sorter', glyph: 'words' },
    lessons: [
      {
        id: 'letters', title: 'The alphabet', mins: 5,
        goal: 'Say the 26 letters in order, small and capital, and find the letter just before or just after.',
        screens: [
          { type: 'order', row: true, items: ['a', 'b', 'c', 'd', 'e'],
            ask: 'Put these letters in the order of the alphabet song.',
            hint: 'Sing the alphabet song in your head. Which letter do you sing first?',
            why: 'a, b, c, d, e. The letters of the alphabet always come in this order.' },
          { type: 'say', title: 'The alphabet',
            text: `The ${term('alphabet')} has 26 letters. They always go in the same order, from a to z. We call this ${term('ABC order')}.`,
            fig: STRIP },
          { type: 'widget', text: '“Just after” means the next letter along.', ask: 'Tap the letter just after g.',
            widget: { type: 'abc-strip', from: 'a', to: 'l', at: 'g', want: 'after' },
            hint: 'Find g. Say the alphabet up to g. Which letter do you say next?',
            why: 'h comes just after g: f, g, h.' },
          { type: 'widget', text: '“Just before” means the letter in front.', ask: 'Tap the letter just before s.',
            widget: { type: 'abc-strip', from: 'm', to: 'x', at: 's', want: 'before' },
            hint: 'Find s. Which letter do you say just before it?',
            why: 'r comes just before s: r, s, t.' },
          { type: 'widget', text: 'In the alphabet song, l, m, n, o and p go very fast. Each one is its own letter.',
            ask: 'Put the missing letters in the gaps.',
            widget: { type: 'abc-strip', from: 'k', to: 'p', gaps: ['m', 'n', 'o'], extra: ['u'] },
            hint: 'Say the letters slowly, one at a time, from k. Point to each box as you say it.',
            why: 'k, l, m, n, o, p. Said slowly, l, m, n, o and p are five letters, not one long sound.' },
          { type: 'say', title: 'Small and capital letters',
            text: `Every letter has a ${term('small letter')} and a ${term('capital letter')}. The capital letters go in the same order: A, B, C and on to Z.`,
            fig: PAIRS },
          { type: 'choice', ask: 'Which small letter goes with Q?', options: ['q', 'p', 'g'], answer: 0, cols: true, big: true,
            wrong: { 1: 'p looks like q, but it faces the other way. P and p go together.', 2: 'g hangs below the line too, but it goes with G.' },
            hint: 'Q has a tail. Which small letter looks most like a small Q, with its stick on the right?',
            why: 'Q and q go together. The small q has its stick on the right, and it hangs below the line.' },
          { type: 'widget', text: 'b and d are easy to mix up. Look at which way each one faces.',
            ask: 'Put the missing letters in the gaps.',
            widget: { type: 'abc-strip', from: 'a', to: 'f', gaps: ['b', 'd'], extra: ['p'] },
            hint: 'Say the letters from a, slowly. Look closely at the shape of each tile.',
            why: 'a, b, c, d, e, f. b comes just before c, and d comes just after it.' },
          { type: 'choice', text: 'Capital letters work in the same way.', ask: 'Which letter comes between R and T?',
            options: ['S', 'U', 'Q'], answer: 0, cols: true, big: true,
            wrong: { 1: 'U comes just after T. Between means in the middle of R and T.', 2: 'Q comes just before R. Between means in the middle of R and T.' },
            hint: 'Say the letters from R, slowly. Stop before T.',
            why: 'R, S, T. S is in the middle, between R and T.' },
        ],
        takeaways: ['The alphabet has 26 letters, always in the same order, from a to z.', 'Just before is the letter in front. Just after is the next letter along.', 'Capital letters go in the same order: A, B, C and on to Z.'],
        say: { prompt: 'In your own words: what is ABC order?', ref: 'ABC order is the order of the alphabet. The 26 letters always go from a to z, and capital letters go in the same order.' },
      },
      {
        id: 'first', title: 'By the first letter', mins: 5,
        goal: 'Put words in ABC order by looking at the first letter of each word.',
        screens: [
          { type: 'choice', fig: pic('abc-line', 'Ali, Ben and Cara stand in a line, in that order. Dev waits to join them.'),
            text: 'Ali, Ben and Cara are lined up in ABC order.', ask: 'Dev wants to join the line. Where should he stand?',
            options: ['At the end, after Cara', 'At the start, before Ali', 'In the middle, after Ben'], answer: 0,
            wrong: { 1: 'Dev starts with D. Does d come before a in the alphabet?', 2: 'Dev starts with D, and Cara starts with C. Which comes first in the alphabet, c or d?' },
            hint: 'Look at the first letter of each name. Where does D come in the alphabet?',
            why: 'Ali, Ben, Cara, Dev: a, b, c, d. Dev stands at the end, after Cara.' },
          { type: 'say', title: 'Words in ABC order',
            text: 'To put words in ABC order, look at the first letter of each word. Then follow the alphabet, from a to z.',
            fig: marked(['ant', 'bee', 'cow', 'dog'], 0) },
          { type: 'order', row: true, items: ['fish', 'goat', 'pig', 'tiger'], ask: 'Put these animals in ABC order.',
            hint: 'Look at the first letter of each word. Which of those letters comes first in the alphabet?',
            hint2: 'Say the alphabet slowly. Stop each time you reach one of the first letters.',
            why: 'fish, goat, pig, tiger: f, g, p, t.' },
          { type: 'choice', ask: 'Which list is in ABC order?', options: ['ant, hippo, pig', 'pig, ant, hippo', 'hippo, pig, ant'], answer: 0,
            wrong: { 1: 'That list goes from short words to long words. ABC order looks at the first letter, not the length.', 2: 'That list goes from the biggest animal to the smallest. ABC order looks at the first letter, not the size.' },
            hint: 'Look only at the first letter of each word.',
            why: 'ant, hippo, pig: a, h, p. How long a word is, and how big the animal is, do not matter.' },
          { type: 'order', row: true, text: 'These are three meals in a day.', items: ['breakfast', 'dinner', 'lunch'],
            ask: 'Put them in ABC order.',
            hint: 'ABC order is not the order you eat them in. Look at the first letter of each word.',
            why: 'breakfast, dinner, lunch: b, d, l. We eat lunch before dinner, but in the alphabet d comes before l.' },
          { type: 'widget', text: 'These words are in ABC order.', ask: 'Tap where mop goes.',
            widget: { type: 'abc-dict', words: ['cat', 'hat', 'pen', 'sun'], add: 'mop' },
            hint: 'mop starts with m. Which of the first letters come before m in the alphabet?',
            why: 'cat, hat, mop, pen, sun: c, h, m, p, s. mop goes between hat and pen.' },
          { type: 'sort', fig: { type: 'abc-strip', static: true, hl: ['m'] }, ask: 'Does it come before m or after m in ABC order?',
            bins: ['Before m', 'After m'],
            items: [['kite', 0], ['nest', 1], ['apple', 0], ['zip', 1], ['lamp', 0], ['owl', 1]],
            hint: 'Find the first letter of each word on the strip. Is it before m or after m?',
            why: 'kite, apple and lamp start with k, a and l, which come before m. nest, zip and owl start with n, z and o, which come after m.' },
          { type: 'choice', text: 'Nas is putting the words for her story in ABC order.', ask: 'Which word comes first in ABC order?',
            options: ['apple', 'Tampines', 'bus'], answer: 0,
            wrong: { 1: 'Tampines has a capital letter because it is a place. A capital letter does not make a word go first. Look at its first letter.', 2: 'bus starts with b. Is there a word that starts with a letter before b?' },
            hint: 'Look at the letters, not at the capital. Which first letter comes first in the alphabet?',
            why: 'apple, bus, Tampines: a, b, t. A capital letter does not move a word to the front.' },
          { type: 'order', row: true, text: 'Names start with a capital letter. In ABC order, the first letter still decides.',
            items: ['Dev', 'Farah', 'Jun', 'Ravi', 'Siti'], ask: 'Put the children’s names in ABC order.',
            hint: 'Look at the first letter of each name. Find each one in the alphabet.',
            why: 'Dev, Farah, Jun, Ravi, Siti: d, f, j, r, s.' },
        ],
        takeaways: ['To put words in ABC order, look at the first letter of each word.', 'How long a word is, or what it means, does not matter.', 'A capital letter does not make a word go first.'],
        say: { prompt: 'In your own words: how do you put words in ABC order?', ref: 'Look at the first letter of each word. Then put the words in the order of the alphabet, from a to z.' },
      },
      {
        id: 'second', title: 'By the second letter', mins: 5,
        goal: 'When words start with the same letter, look at the second letter to put them in order.',
        screens: [
          { type: 'choice', fig: cards(['bus', 'bag', 'bed']), text: 'All three words start with b.', ask: 'Which comes first in ABC order?',
            options: ['bag', 'bus', 'bed'], answer: 0, cols: true,
            wrong: { 1: 'bus starts with b, like the others, so the first letter cannot help. What comes after the b in each word?', 2: 'bed starts with b too. Look at the letter just after the b in each word.' },
            hint: 'The first letters are all the same. Look at the letter just after the b.',
            why: 'All three start with b, so we look at the next letter: a, e, u. bag comes first.' },
          { type: 'say', title: 'The second letter',
            text: `When words start with the same letter, look at the ${term('second letter')}. Put the second letters in ABC order.`,
            fig: marked(['bag', 'bed', 'bus'], 1) },
          { type: 'order', row: true, items: ['cake', 'clock', 'cow', 'cup'], ask: 'Put these words in ABC order.',
            hint: 'They all start with c. Look at the second letter of each word.',
            why: 'cake, clock, cow, cup: the second letters go a, l, o, u.' },
          { type: 'widget', text: 'These words are in ABC order.', ask: 'Tap where pot goes.',
            widget: { type: 'abc-dict', words: ['pan', 'pen', 'pig', 'pup'], add: 'pot' },
            hint: 'Every word starts with p. Look at the second letter of pot, and of each word in the list.',
            why: 'pan, pen, pig, pot, pup: a, e, i, o, u. pot goes between pig and pup.' },
          { type: 'choice', ask: 'Which list is in ABC order?', options: ['sea, sock, sun', 'sun, sea, sock', 'sock, sun, sea'], answer: 0,
            wrong: { 1: 'sun has u as its second letter. u comes near the end of the alphabet.', 2: 'sock has o as its second letter. Is there a word with a second letter that comes before o?' },
            hint: 'All three start with s. Find the second letter of each word.',
            why: 'sea, sock, sun: the second letters are e, o and u, in ABC order.' },
          { type: 'choice', ask: 'Which word comes last in ABC order?', options: ['tap', 'sun', 'sip'], answer: 0, cols: true,
            wrong: { 1: 'sun comes after sip, because u comes after i. Now look at the first letter of every word.', 2: 'sip comes before sun, because i comes before u. Now look at the first letter of every word.' },
            hint: 'Are all the first letters the same? Only look at the second letter when they are.',
            why: 'sip, sun, tap. Two words start with s, and one starts with t. t comes after s, so tap is last.' },
          { type: 'choice', ask: 'Which list is in ABC order?', options: ['one, three, two', 'one, two, three'], answer: 0,
            wrong: { 1: 'That is the order we count in. ABC order looks at the letters. Two of the words start with t.' },
            hint: 'two and three both start with t. Look at their second letters.',
            why: 'one, three, two. three and two both start with t, so we look at the second letter: h comes before w.' },
          { type: 'order', row: true, text: 'Some of these names start with the same letter.', items: ['Aisha', 'Ali', 'Ben', 'Bilal'],
            ask: 'Put the names in ABC order.',
            hint: 'Look at the first letters. When two are the same, look at their second letters.',
            why: 'Aisha, Ali, Ben, Bilal. Aisha and Ali both start with A, and i comes before l. Ben and Bilal both start with B, and e comes before i.' },
          { type: 'widget', text: 'A new boy, Daniel, joins the class.', ask: 'Tap where Daniel goes on the class list.',
            widget: { type: 'abc-dict', words: ['Aisha', 'Dev', 'Divya', 'Farah'], add: 'Daniel', head: 'Class list', names: true },
            hint: 'Find the names that start with D. Then look at their second letters.',
            why: 'Aisha, Daniel, Dev, Divya, Farah. Daniel, Dev and Divya start with D, and their second letters go a, e, i.' },
        ],
        takeaways: ['When the first letters are the same, look at the second letter.', 'bag, bed, bus: the second letters go a, e, u.', 'Look at the first letters first. Only look at the second letters when the first letters match.'],
        say: { prompt: 'In your own words: how do you put bus, bag and bed in ABC order?', ref: 'They all start with b, so I look at the second letter: a, e, u. So it is bag, bed, bus.' },
      },
      {
        id: 'dict', title: 'Using a dictionary', mins: 5,
        goal: 'Find where a word goes in a picture dictionary, and say why ABC order helps.',
        screens: [
          { type: 'choice', fig: { type: 'abc-dict', static: true, letter: 'b', words: PAGE_B },
            text: 'A page from a picture dictionary. The words are in ABC order.',
            ask: 'All the words start with b. Which letter puts them in order?',
            options: ['The second letter', 'The last letter', 'The first letter'], answer: 0,
            wrong: { 1: 'The last letters are g, d, d and s. They are not in ABC order. Which letters are?', 2: 'Every word starts with b, so the first letter is the same for all of them. It cannot put them in order.' },
            hint: 'Read each word one letter at a time. Where do you see letters in ABC order?',
            why: 'bag, bed, bird, bus: the second letters go a, e, i, u.' },
          { type: 'say', title: 'A dictionary',
            text: `A ${term('dictionary')} lists words in ABC order, from a to z. A ${term('picture dictionary')} shows a picture for each word.`,
            fig: PARTS },
          { type: 'choice', ask: 'Where in a dictionary will you find zebra?',
            options: ['Near the end of the dictionary', 'Near the start of the dictionary', 'In the middle of the dictionary'], answer: 0,
            wrong: { 1: 'Near the start are the words that begin with a, b and c. What letter does zebra start with?', 2: 'In the middle are the words that begin with letters like m and n. What letter does zebra start with?' },
            hint: 'zebra starts with z. Where is z in the alphabet?',
            why: 'zebra starts with z, the last letter of the alphabet, so it is near the end.' },
          { type: 'choice', text: 'Nas wants to find duck in her picture dictionary.', ask: 'Which page does she turn to?',
            options: ['The page for d', 'The page for b', 'The page for p'], answer: 0,
            wrong: { 1: 'b and d are easy to mix up. Say “duck” slowly. Which letter does it start with?', 2: 'p is like d turned upside down. Say “duck” slowly. Which letter does it start with?' },
            hint: 'Say “duck” slowly and listen to the first sound.',
            why: 'duck starts with d, so it is on the page for d. b looks like d, but it faces the other way.' },
          { type: 'widget', text: 'Nas finds a new word: box.', ask: 'Tap where box goes on the page.',
            widget: { type: 'abc-dict', letter: 'b', words: PAGE_B, add: 'box' },
            hint: 'Every word starts with b. Look at the second letter of box.',
            why: 'bag, bed, bird, box, bus: a, e, i, o, u. box goes between bird and bus.' },
          { type: 'widget', text: 'This page is for s.', ask: 'Tap where sea goes on the page.',
            widget: { type: 'abc-dict', letter: 's', words: ['sock', 'spoon', 'star', 'sun'], add: 'sea' },
            hint: 'Every word starts with s. Look at the second letter of sea, and of each word on the page.',
            why: 'sea, sock, spoon, star, sun: e, o, p, t, u. sea goes at the top of the page.' },
          { type: 'choice', text: 'Ms Tan’s class list is in ABC order.', ask: 'Where will she look for Zack’s name?',
            options: ['Near the end of the list', 'Near the start of the list', 'In the middle of the list'], answer: 0,
            wrong: { 1: 'Names near the start begin with letters like a and b. What letter does Zack start with?', 2: 'Names in the middle begin with letters like m and n. What letter does Zack start with?' },
            hint: 'Zack starts with Z. Where is z in the alphabet?',
            why: 'Z is the last letter, so Zack is near the end. Ms Tan does not need to read every name.' },
          { type: 'choice', text: 'Think about the class list and the dictionary.', ask: 'Why do we put words in ABC order?',
            options: ['So we can find a word quickly', 'So the short words come first', 'So the list looks neat and tidy'], answer: 0,
            wrong: { 1: 'ABC order does not look at length. Think of Ms Tan finding Zack’s name.', 2: 'A tidy list is nice, but ABC order does more. How did it help Ms Tan find Zack’s name?' },
            hint: 'Think of Ms Tan looking for Zack’s name.',
            why: 'ABC order helps us find things quickly. We go straight to the right letter, and we do not read every word.' },
          { type: 'choice', fig: pic('abc-shelf', 'Five books stand on a shelf: Ants, Boats, Dinosaurs, Pets and Trains. A book called Kites waits to go on.'),
            text: 'Ms Tan puts the class books on the shelf in ABC order of their titles.', ask: 'Where does the book Kites go?',
            options: ['Between Boats and Dinosaurs', 'Between Dinosaurs and Pets', 'Between Pets and Trains'], answer: 1,
            wrong: { 0: 'Kites starts with K. Does k come before d in the alphabet?', 2: 'Kites starts with K. Does k come after p in the alphabet?' },
            hint: 'Kites starts with K. Look at the first letter on each book.',
            why: 'Kites starts with K. In the alphabet, k comes after d and before p, so it goes between Dinosaurs and Pets.' },
        ],
        takeaways: ['A dictionary lists words in ABC order, from a to z.', 'Words that start with a are near the start. Words that start with z are near the end.', 'ABC order helps us find a word, a name or a book quickly.'],
        say: { prompt: 'In your own words: why is a dictionary in ABC order?', ref: 'So we can find a word quickly. We look at its first letter and go to that part of the dictionary.' },
      },
    ],
    keyIdeas: [
      { id: 'alphabet', text: 'The <b>alphabet</b> has 26 letters. They always go in the same order, from a to z. This is ABC order.', say: 'How many letters are in the alphabet, and what order do they go in?', fig: STRIP },
      { id: 'next', text: '<b>Just before</b> is the letter in front. <b>Just after</b> is the next letter along. Say l, m, n, o and p slowly: they are five letters.', say: 'Which letter comes just after m, and which comes just before it?' },
      { id: 'caps', text: 'Every letter has a <b>small letter</b> and a <b>capital letter</b>, in the same order. Look closely at b and d, and at p and q: they face different ways.', say: 'Which letters are easy to mix up, and why?' },
      { id: 'first', text: 'To put words in ABC order, look at the <b>first letter</b> of each word. How long a word is, or what it means, does not matter. A capital letter does not go first.', say: 'How do you put words in ABC order?' },
      { id: 'second', text: 'When the first letters are the same, look at the <b>second letter</b>: bag, bed, bus.', say: 'What do you do when two words start with the same letter?' },
      { id: 'dict', text: 'A <b>dictionary</b> is in ABC order. Words that start with a are near the start, and words that start with z are near the end.', say: 'Where in a dictionary will you find zebra? Why?' },
      { id: 'why', text: 'ABC order helps us <b>find things quickly</b>: a name on a class list, a word in a dictionary, a book on a shelf.', say: 'Why do we put things in ABC order?' },
    ],
    glossary: [
      { term: 'alphabet', def: 'The 26 letters we use to write, in their order from a to z.' },
      { term: 'ABC order', def: 'The order of the alphabet. Words in ABC order follow their first letters: ant, bee, cow. Also called alphabetical order.' },
      { term: 'capital letter', def: 'The big form of a letter: A, B, C. Capital letters go in the same order as small letters.' },
      { term: 'small letter', def: 'The form of a letter we use most: a, b, c.' },
      { term: 'dictionary', def: 'A book of words in ABC order. It tells you what each word means.' },
      { term: 'picture dictionary', def: 'A dictionary with a picture for each word.' },
    ],
    quiz: [
      { type: 'widget', lesson: 'letters', ask: 'Tap the letter that comes just after m.',
        widget: { type: 'abc-strip', from: 'g', to: 'r', at: 'm', want: 'after' },
        why: 'n comes just after m: l, m, n.' },
      { type: 'choice', lesson: 'letters', ask: 'Which letter comes between p and r?', options: ['q', 's', 'o'], answer: 0, cols: true, big: true,
        why: 'q comes between p and r: p, q, r.' },
      { type: 'order', lesson: 'first', row: true, ask: 'Put these animals in ABC order.', items: ['bird', 'fish', 'lion', 'snake'],
        why: 'bird, fish, lion, snake: b, f, l, s.' },
      { type: 'choice', lesson: 'first', ask: 'Which list is in ABC order?', options: ['egg, hat, Kallang', 'Kallang, egg, hat', 'hat, egg, Kallang'], answer: 0,
        why: 'egg, hat, Kallang: e, h, k. Kallang has a capital letter because it is a place, but in ABC order we look at the letter, not the capital.' },
      { type: 'choice', lesson: 'second', ask: 'Which word comes first in ABC order?', options: ['pot', 'pig', 'pan'], answer: 2, cols: true,
        why: 'All three start with p, so look at the second letter: a, i, o. pan comes first.' },
      { type: 'order', lesson: 'second', row: true, ask: 'Put these words in ABC order.', items: ['sad', 'seven', 'six', 'sock'],
        why: 'They all start with s, so look at the second letter: a, e, i, o.' },
      { type: 'widget', lesson: 'dict', ask: 'This picture dictionary page is for m. Tap where melon goes.',
        widget: { type: 'abc-dict', letter: 'm', words: ['map', 'milk', 'moon', 'mug'], add: 'melon' },
        why: 'map, melon, milk, moon, mug. All the words start with m, and the second letters go a, e, i, o, u.' },
      { type: 'choice', lesson: 'dict', ask: 'Where in a dictionary will you find the word apple?',
        options: ['Near the start of the dictionary', 'Near the end of the dictionary', 'In the middle of the dictionary'], answer: 0,
        why: 'apple starts with a, the first letter of the alphabet, so it is near the start.' },
    ],
    explain: [
      { q: 'Ravi put these words in ABC order: “sun, sea, sock”. Is he right? Tell me why.',
        points: ['No, he is not right.', 'All three words start with s, so we look at the second letter.', 'The second letters are u, e and o. In ABC order they go e, o, u.', 'So it should be sea, sock, sun.'],
        model: 'No. All three words start with s, so we look at the second letter: u, e and o. In ABC order that is e, o, u, so the words go sea, sock, sun.' },
      { q: 'Why are the words in a dictionary in ABC order? Tell me why.',
        points: ['So we can find a word quickly.', 'We look at the first letter of the word and turn to that part of the dictionary.', 'We do not have to read every page.'],
        model: 'A dictionary is in ABC order so we can find a word quickly. We look at the first letter of the word, turn to that part of the dictionary, and we do not have to read every page.' },
    ],
    simulate: [
      { title: 'Alphabet strip', intro: 'Tap any letter to see the letters just before and just after it. Switch between small and capital letters.',
        widget: { type: 'abc-strip' },
        prompts: ['Tap m. Which letters are just before and just after it?', 'Show the capital letters. Does the order change?', 'Find b and d. Which way does each one face?'] },
      { title: 'Picture dictionary', intro: 'Each page is in ABC order. Tap where the new word goes.',
        screens: [
          { type: 'widget', ask: 'Tap where bird goes on the page.', widget: { type: 'abc-dict', letter: 'b', words: ['bag', 'bed', 'box', 'bus'], add: 'bird' },
            hint: 'Every word starts with b. Look at the second letter.',
            why: 'bag, bed, bird, box, bus: the second letters go a, e, i, o, u.' },
          { type: 'widget', ask: 'Tap where sun goes on the page.', widget: { type: 'abc-dict', letter: 's', words: ['sea', 'sock', 'spoon', 'star'], add: 'sun' },
            hint: 'Every word starts with s. Look at the second letter.',
            why: 'sea, sock, spoon, star, sun: e, o, p, t, u. sun goes at the end.' },
          { type: 'widget', ask: 'Tap where moon goes on the page.', widget: { type: 'abc-dict', letter: 'm', words: ['map', 'melon', 'milk', 'mug'], add: 'moon' },
            hint: 'Every word starts with m. Look at the second letter.',
            why: 'map, melon, milk, moon, mug: a, e, i, o, u.' },
        ] },
      { title: 'Put them in order', intro: 'Look at the first letter. When the first letters are the same, look at the second letter.',
        screens: [
          { type: 'order', row: true, ask: 'Put these fruits in ABC order.', items: ['apple', 'grape', 'lime', 'mango'],
            hint: 'Look at the first letter of each word.', why: 'apple, grape, lime, mango: a, g, l, m.' },
          { type: 'order', row: true, ask: 'Put these colours in ABC order.', items: ['blue', 'green', 'pink', 'red'],
            hint: 'Look at the first letter of each word.', why: 'blue, green, pink, red: b, g, p, r.' },
          { type: 'order', row: true, ask: 'They all start with h. Put them in ABC order.', items: ['hat', 'hen', 'hill', 'hut'],
            hint: 'Look at the second letter of each word.', why: 'hat, hen, hill, hut: the second letters go a, e, i, u.' },
          { type: 'order', row: true, ask: 'Put these number words in ABC order.', items: ['seven', 'six', 'ten', 'two'],
            hint: 'Look at the first letters. When two are the same, look at the second letters.',
            why: 'seven and six start with s, and e comes before i. ten and two start with t, and e comes before w.' },
          { type: 'choice', ask: 'Which letter comes just before k?', options: ['j', 'l', 'h'], answer: 0, cols: true, big: true,
            hint: 'Say the alphabet up to k. Which letter do you say just before it?',
            why: 'j comes just before k: j, k, l.' },
        ] },
    ],
  });
})();
