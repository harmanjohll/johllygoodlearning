/* NasLearn · English · Happening now (Primary 2 grammar)
   The present continuous: am, is or are with a doing word that ends in ing
   tells what is happening now (I am reading, she is running, they are
   swimming). Am goes with I; is with one person or thing; are with you and
   with more than one (the matching itself is taught in Is or are?, e-agree,
   and only pointed to here). Spelling the ing word three ways: just add ing
   (play, playing); take away the e (make, making); double the last letter
   after one short vowel (run, running). Every day or right now: I walk to
   school every day; I am walking now. Time words: now, at the moment, look,
   every day, always.
   Left out on purpose: doing words that rarely take ing (like, know, want),
   words that end in ie (lie, lying), words that end in w, x or y after a
   short vowel (fix, draw), longer words (visit, begin), questions with ing
   (Are you coming?) and the past (was running).
   Topic scenes (prefix ing): a baby asleep in a cot, a boy reading, three
   children swimming, two children jumping, a girl walking to school in the
   rain, children singing, ducks on a pond. Topic CSS: ing-z, ing-pairs,
   ing-ways, ing-two and the widget classes below.
   Two widgets of its own, registered here:
     ing-card  a word card with three buttons (Take away the e, Double the
               last letter, Add ing) and Start again; a line of words says
               what each tap did. One word is marked by Check; a list of
               words makes a free board where the line of words says
               whether the spelling is right.
     ing-fix   tap a word with a line under it to change it, or tap a gap
               to fill it; each tap shows the next choice. Check marks the
               ones that are not right. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  /* ---------- the three ways to spell an ing word ---------- */
  const DROP = /[^aeiou]e$/, DOUBLE = /^[^aeiou]*[aeiou][^aeiouwxy]$/;
  /** 'e' (take away the e), 'double' (double the last letter) or 'add' (just add ing). */
  const way = (b) => (DROP.test(b) ? 'e' : DOUBLE.test(b) ? 'double' : 'add');
  const ingOf = (b) => ({ e: b.slice(0, -1), double: b + b.slice(-1), add: b }[way(b)] + 'ing');
  /** The vowel to listen to: the a in make, the u in run. */
  const vowelOf = (b) => ((way(b) === 'e' ? b.slice(0, -1) : b).match(/[aeiou](?=[^aeiou]*$)/) || ['a'])[0];
  /** A word and its ing word. plain: only ing is marked, so she can spot the change herself. */
  const pairHTML = (b, plain) => {
    const w = way(b);
    const left = w === 'e' && !plain ? `${esc(b.slice(0, -1))}<s>e</s>` : esc(b);
    const right = w === 'e' ? `${esc(b.slice(0, -1))}<em>ing</em>`
      : w === 'double' ? (plain ? `${esc(b + b.slice(-1))}<em>ing</em>` : `${esc(b)}<em>${esc(b.slice(-1))}ing</em>`)
      : `${esc(b)}<em>ing</em>`;
    return `<span>${left}</span><i aria-hidden="true">→</i><b>${right}</b>`;
  };
  const pairs = (list, plain) => box(`<div class="ing-pairs">${list.map((b) => `<div>${pairHTML(b, plain)}</div>`).join('')}</div>`);
  const WAYS = box(`<div class="ing-ways">${[['Just add ing', 'play'], ['Take away the e', 'make'], ['Double the last letter', 'run']]
    .map(([lab, b]) => `<div><small>${lab}</small><p>${pairHTML(b)}</p></div>`).join('')}</div>`);
  const TWO = box('<div class="ing-two"><div><small>Every day</small><b>I walk to school.</b><span>every day, always</span></div>'
    + '<div class="now"><small>Right now</small><b>I am walking.</b><span>now, at the moment, look</span></div></div>');

  S.css('e-ing', `
.pic-svg .ing-z{fill:none;stroke:var(--ink3);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ing-pairs{display:grid;gap:8px;width:100%;max-width:340px;margin:0 auto}
.ing-pairs div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;padding:8px 6px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font-size:26px;line-height:1.3}
.ing-pairs i,.ing-ways i{font-style:normal;font-size:18px;color:var(--ink3)}
.ing-pairs b,.ing-ways b{font-weight:400}
.ing-pairs em,.ing-ways em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:3px solid var(--subj)}
.ing-pairs s,.ing-ways s{color:var(--shu);text-decoration-thickness:3px}
.ing-ways{display:grid;gap:8px;width:100%}
.ing-ways div{display:grid;gap:2px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.ing-ways small{font-size:15.5px;font-weight:700;color:var(--ink3)}
.ing-ways p{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:24px;line-height:1.3}
.ing-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.ing-two div{display:grid;gap:4px;align-content:start;padding:10px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.ing-two .now{border-color:var(--subj);background:var(--soft)}
.ing-two small{font-size:15px;font-weight:700;color:var(--ink3)}
.ing-two b{font:400 22px/1.3 var(--text)}
.ing-two .now b{color:var(--subj);font-weight:700}
.ing-two span{font-size:15.5px;line-height:1.35;color:var(--ink2)}
.ing-card{display:grid;gap:12px;justify-items:center}
.ing-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.ing-chip{appearance:none;font:700 18px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;min-height:46px;min-width:52px;padding:0 12px;cursor:pointer;touch-action:manipulation}
.ing-chip:hover{border-color:var(--ink3)}
.ing-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.ing-show{display:grid;place-items:center;min-height:92px;width:100%;max-width:330px;border:2px solid var(--line2);border-radius:14px;background:var(--paper);box-shadow:0 3px 0 var(--line)}
.ing-show.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.ing-show.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.ing-word{font:400 46px/1.15 var(--text);letter-spacing:.03em;padding:10px 8px;text-align:center}
.ing-word em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:4px solid var(--subj)}
.ing-word.new{animation:ing-pop .3s ease-out}
@keyframes ing-pop{from{transform:scale(1.12)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.ing-word.new{animation:none}}
.ing-acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:440px}
.ing-act{appearance:none;font:700 15.5px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:64px;padding:4px;cursor:pointer;touch-action:manipulation}
.ing-act:hover{border-color:var(--ink3)}
.ing-act:active{transform:translateY(2px)}
.ing-act[data-a=i]{border-color:var(--subj);color:var(--subj)}
.ing-again{min-height:46px}
.ing-note,.ing-fnote{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
.ing-fx{display:grid;gap:14px}
.ing-text{font-size:24px;line-height:2.3}
.ing-w{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 8px;margin:0 1px;vertical-align:middle;font:inherit;line-height:1.2;color:var(--ink);background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px;cursor:pointer;touch-action:manipulation}
.ing-w:hover{background:var(--bg2)}
.ing-w.gap{min-width:62px;border:2px dashed var(--subj);border-radius:10px}
.ing-w.ch{border-bottom-style:solid;background:var(--soft);font-weight:700;color:var(--subj)}
.ing-w.right{border:0;border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.ing-w.wrong{border:0;border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.ing-w.gap.wrong{border:2px solid var(--shu)}
`);

  /* ---------- ing-card: make the ing word ----------
     cfg: word ('make'): one word, marked by Check. The right spelling is worked out by the three rules.
          wrong: a message for any wrong word, in place of the built in ones.
          words ['play', 'make', 'run']: a free board instead, with a chip for each word; nothing is
          marked, and the line of words says whether the spelling is right.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('ing-card', (host, cfg, ctx) => {
    const list = cfg.words || [cfg.word];
    const marked = !ctx.figure && !ctx.free && !cfg.words;
    let base = list[0], stem = base, ing = false, doubled = false, dropped = false, touched = false, locked = false, mark = '';
    const TAP = 'Tap a button to change the word.';
    const word = () => stem + (ing ? 'ing' : '');
    const w = el('div', 'ing-card');
    w.innerHTML = `${cfg.words ? `<div class="ing-pick" role="group" aria-label="Choose a word">${list.map((b) => `<button type="button" class="ing-chip" data-w="${esc(b)}" aria-pressed="false">${esc(b)}</button>`).join('')}</div>` : ''}
      <div class="ing-show"><div class="ing-word"></div></div>
      <div class="ing-acts" role="group" aria-label="Ways to change the word">
        <button type="button" class="ing-act" data-a="e">Take away the&nbsp;e</button>
        <button type="button" class="ing-act" data-a="d">Double the last letter</button>
        <button type="button" class="ing-act" data-a="i">Add ing</button>
      </div>
      <button type="button" class="btn small quiet ing-again" data-a="r">Start again</button>
      <div class="ing-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const show = w.querySelector('.ing-show'), wordEl = w.querySelector('.ing-word'), noteEl = w.querySelector('.ing-note');
    const chips = [...w.querySelectorAll('.ing-chip')];
    const say = (t) => { noteEl.textContent = t; };

    function paint(fresh) {
      const s = doubled ? `${esc(stem.slice(0, -1))}<em>${esc(stem.slice(-1))}</em>` : esc(stem);
      wordEl.innerHTML = `${s}${ing ? '<em>ing</em>' : ''}`;
      wordEl.setAttribute('aria-label', word());
      show.className = 'ing-show' + (mark ? ' ' + mark : '');
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.w === base)));
      if (fresh && !S.reducedMotion()) { wordEl.classList.remove('new'); void wordEl.offsetWidth; wordEl.classList.add('new'); }
    }
    function reset(b) { base = b; stem = b; ing = doubled = dropped = false; mark = ''; }
    /** Free board: once ing is on, say whether this is how the word is spelt. */
    const verdict = () => (marked || !ing ? '' : word() === ingOf(base) ? ' That is how we spell it.' : ' That is not how we spell it. Try another button, or Start again.');
    function changed(before, extra) {
      mark = ''; touched = true; S.sfx('tap');
      say(`“${before}” becomes “${word()}”.${extra ? ' ' + extra : ''}${verdict()}`);
      paint(true); ctx.changed();
    }
    function act(a) {
      const before = word();
      if (a === 'r') { reset(base); touched = true; S.sfx('tap'); say(`Back to “${base}”. ${TAP}`); paint(true); ctx.changed(); return; }
      if (a === 'e') {
        if (dropped) return say('The e is already gone.');
        if (!/e$/.test(stem)) return say(`“${base}” does not end in e, so there is no e to take away.`);
        stem = stem.slice(0, -1); dropped = true;
        return changed(before, 'The e is gone.');
      }
      if (a === 'd') {
        if (doubled) return say('The last letter is already doubled.');
        const l = stem.slice(-1);
        if (/[aeiou]/.test(l)) return say(`“${stem}” ends in ${l}. We do not double ${l === 'e' ? 'an e' : `the ${l}`} before ing.`);
        stem += l; doubled = true;
        return changed(before, `The ${l} is doubled.`);
      }
      if (a === 'i') {
        if (ing) return say('The word already ends in ing.');
        ing = true;
        if (S.pref('readAloud', false)) S.speak(word());
        return changed(before, '');
      }
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('[data-w]');
      if (c) { reset(c.dataset.w); S.sfx('tap'); say(`“${base}”. ${TAP}`); paint(true); return; }
      const b = ev.target.closest('[data-a]'); if (b) act(b.dataset.a);
    });
    say(TAP); paint(false);

    /** What her word shows, said kindly, without spelling the right word. */
    function whyNot(got) {
      const W = way(base), v = vowelOf(base), l = base.slice(-1);
      if (!ing) return `“${got}” does not end in ing yet. Which button finishes the word?`;
      if (W === 'e' && !dropped) return `“${got}” still has the e from “${base}”. What happens to an e at the end before ing?`;
      if (W === 'e' && doubled) return `“${got}” has two ${stem.slice(-1)}’s. In “${base}”, the ${v} says its name, so it is not a short vowel.`;
      if (W === 'double' && !doubled) return `“${got}” has just one ${l}. Say “${base}”: one short ${v}, then one last letter. What happens to that letter?`;
      if (W === 'add' && doubled) return `“${got}” has two ${l}’s. Say “${base}”. Is it one short vowel, then just one last letter?`;
      return `Look at “${got}” again. Is that how we spell “${base}” with ing?`;
    }

    return {
      speak: () => `The card says ${word()}. The buttons are: take away the e, double the last letter, add ing.`,
      ready: () => touched || !marked,
      check() {
        if (!marked) return { ok: true };
        const got = word();
        if (got === ingOf(base)) { mark = 'right'; paint(false); say(`“${base}” becomes “${got}”.`); return { ok: true }; }
        mark = 'wrong'; paint(false);
        say('The word needs another look.');
        return { ok: false, msg: cfg.wrong || whyNot(got) };
      },
      retry() { mark = ''; paint(false); say('Change the word with a button, or tap Start again.'); },
      reveal() {
        const W = way(base);
        stem = W === 'e' ? base.slice(0, -1) : W === 'double' ? base + base.slice(-1) : base;
        dropped = W === 'e'; doubled = W === 'double'; ing = true; touched = true; mark = 'right';
        paint(false); say(`“${base}” becomes “${word()}”.`);
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- ing-fix: tap a word or a gap to change it ----------
     cfg: text, with each part that can change in square brackets. [is|am|*are] shows “is”, and each tap
          shows the next choice, round and round; the star marks the right one (with no star, the first
          one shown is already right). An underscore is an empty gap: [_|*is|am|are] starts empty.
          wrong { 'shown words': 'message' } replaces the built in message for that choice.
     Check marks the parts that are not right. In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('ing-fix', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const bits = [], slots = [];
    const re = /\[([^\]]+)\]/g;
    let at = 0, m;
    while ((m = re.exec(cfg.text))) {
      if (m.index > at) bits.push(cfg.text.slice(at, m.index));
      const opts = m[1].split('|'), k = opts.findIndex((o) => /^\*/.test(o));
      slots.push({ list: opts.map((o) => o.replace(/^\*/, '')), cur: 0, want: k < 0 ? 0 : k, mark: '' });
      bits.push({ k: slots.length - 1 });
      at = re.lastIndex;
    }
    if (at < cfg.text.length) bits.push(cfg.text.slice(at));
    let touched = false, locked = false;
    const w = el('div', 'ing-fx');
    w.innerHTML = '<div class="ing-text"></div><div class="ing-fnote" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.ing-text'), note = w.querySelector('.ing-fnote');
    const gaps = slots.some((s) => s.list.includes('_')), words = slots.some((s) => s.list[0] !== '_');
    const TAP = gaps && words ? 'Tap a word with a line under it, or a gap, to change it.'
      : gaps ? 'Tap a gap to fill it. Tap again to change it.' : 'Tap a word with a line under it to change it.';
    note.textContent = TAP;
    const now = (s) => s.list[s.cur];
    const plain = (gapWord) => bits.map((b) => (typeof b === 'string' ? b : now(slots[b.k]) === '_' ? gapWord : now(slots[b.k]))).join('').replace(/\s+/g, ' ').trim();

    function paint() {
      txt.innerHTML = bits.map((b) => {
        if (typeof b === 'string') return esc(b);
        const s = slots[b.k], c = now(s), nx = s.list[(s.cur + 1) % s.list.length];
        const cls = `ing-w${c === '_' ? ' gap' : ''}${s.cur !== 0 ? ' ch' : ''}${s.mark ? ' ' + s.mark : ''}`;
        const lab = c === '_' ? `An empty gap. Tap to fill it with ${nx}.` : `${c}. Tap to change it to ${nx === '_' ? 'an empty gap' : nx}.`;
        return `<button type="button" class="${cls}" data-k="${b.k}" aria-label="${esc(lab)}">${c === '_' ? '' : esc(c)}</button>`;
      }).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const wb = ev.target.closest('[data-k]'); if (!wb) return;
      const k = +wb.dataset.k, s = slots[k], was = now(s);
      s.cur = (s.cur + 1) % s.list.length;
      slots.forEach((x) => { x.mark = ''; });
      touched = true; S.sfx('tap');
      const c = now(s);
      if (c !== '_' && S.pref('readAloud', false)) S.speak(c);
      note.textContent = was === '_' ? `The gap now says “${c}”.` : c === '_' ? `“${was}” is gone. The gap is empty.` : `“${was}” is now “${c}”.`;
      paint(); ctx.changed();
      if (ev.detail === 0) { const f = txt.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    paint();

    /** What this choice shows, said kindly, without naming the one that fits. */
    function about(s) {
      const c = now(s), lc = c.toLowerCase();
      if (cfg.wrong && cfg.wrong[c] != null) return cfg.wrong[c];
      if (c === '_') return 'Something is missing in the gap. Read the sentence out loud. What small word goes before an ing word?';
      if (lc === 'am') return '“am” only goes with I. Who is it about here?';
      if (lc === 'is') return '“is” is for one person or thing. Who is it about here?';
      if (lc === 'are') return '“are” is for you, and for more than one. Who is it about here?';
      return `Read the sentence out loud with “${c}”. Does it sound right?`;
    }

    return {
      speak: () => plain('blank'),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        // a part she changed away from the right one says the most about her thinking, so it speaks first
        const bad = slots.filter((s) => s.cur !== s.want).sort((x, y) => (y.want === 0) - (x.want === 0));
        slots.forEach((s) => { s.mark = s.cur !== s.want ? 'wrong' : ''; });
        if (!bad.length) {
          slots.forEach((s) => { s.mark = s.want !== 0 ? 'right' : ''; });
          paint(); note.textContent = plain('');
          return { ok: true };
        }
        paint();
        note.textContent = bad.length === 1 ? 'The part marked needs another look.' : 'The parts marked need another look.';
        return { ok: false, msg: about(bad[0]) };
      },
      retry() { slots.forEach((s) => { s.mark = ''; }); note.textContent = TAP; paint(); },
      reveal() {
        slots.forEach((s) => { s.cur = s.want; s.mark = s.want !== 0 ? 'right' : ''; });
        touched = true; note.textContent = plain(''); paint();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- drawings for the scenes ---------- */
  const HAIR = {
    short: '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>',
    long: '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>',
  };
  /** A face centred on (0, -62), as in S.PERSON. o: hair 'long', shut (eyes closed), down (looking down), sing (mouth open). */
  const face = (o) => `<circle class="paper" cx="0" cy="-62" r="13"/>${HAIR[o.hair === 'long' ? 'long' : 'short']}`
    + (o.shut ? '<path class="ink" d="M-7.5 -61q2.5 2 5 0M2.5 -61q2.5 2 5 0"/>'
      : `<circle class="dot" cx="-4.5" cy="${o.down ? -59.5 : -62}" r="1.6"/><circle class="dot" cx="4.5" cy="${o.down ? -59.5 : -62}" r="1.6"/>`)
    + (o.sing ? '<ellipse class="dot" cx="0" cy="-55" rx="3" ry="3.6"/>' : '<path class="ink" d="M-4 -56q4 3 8 0"/>');
  /** A child standing on (x, y), like S.PERSON, with arms and legs of our own (paths) and something in front. */
  const kid = (x, y, k, o) => {
    o = o || {};
    return `<g transform="translate(${x} ${y}) scale(${k})">${face(o)}<path class="fill" d="M-12 -46h24l4 30h-32z"/>`
      + `<path class="ink" d="${o.arms || 'M-12 -42l-12 18M12 -42l12 18'}M${o.legs ? o.legs.slice(1) : '-7 -16l-4 16M7 -16l4 16'}"/>${o.front || ''}</g>`;
  };
  /** Just a head, centred on (x, y). */
  const head = (x, y, o) => `<g transform="translate(${x} ${y + 62})">${face(o || {})}</g>`;
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const ZZ = (x, y) => `<path class="ing-z" d="M${x} ${y}h7l-7 7h7M${x + 12} ${y - 16}h9l-9 9h9"/>`;
  const BOOK = '<path class="paper" d="M0 -40q-10 -5 -20 -2v16q10 -3 20 2z"/><path class="paper" d="M0 -40q10 -5 20 -2v16q-10 -3 -20 2z"/>';
  const UMBRELLA = '<path class="ink" d="M16 -56V-98"/><path class="dye" d="M-18 -96a34 22 0 0 1 68 0q-8.5 -6 -17 0q-8.5 -6 -17 0q-8.5 -6 -17 0q-8.5 -6 -17 0z"/>';
  const JUMP = { arms: 'M-12 -42l-12 -22M12 -42l12 -22', legs: 'M-7 -16l-9 9l3 8M7 -16l9 9l-3 8' };
  const note = (x, y) => `<ellipse class="dot" cx="${x}" cy="${y}" rx="5.5" ry="4" transform="rotate(-20 ${x} ${y})"/><path class="ink" d="M${x + 5} ${y - 1}v-18l7 4"/>`;
  const WAVES = (y) => `<path class="ink" d="M20 ${y}q15 -8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".55"/>`;
  /** A duck facing right, floating with its middle on (0, 0). */
  const DUCK = '<path class="paper" d="M-26 -6q-6 -14 4 -16q8 6 20 4h14q10 0 12 10q0 10 -18 10h-22q-12 0 -10 -8z"/>'
    + '<circle class="paper" cx="20" cy="-22" r="9"/><path class="kin" d="M27 -24l11 2l-11 4z"/><circle class="dot" cx="22" cy="-24" r="1.6"/>'
    + '<path class="ink" d="M-8 -8q8 6 16 0"/>';
  /** A duck diving: its tail and feet up out of the water at (0, 0). */
  const DIVER = '<path class="paper" d="M-12 2q-4 -20 6 -30q10 8 14 28z"/><path class="kin" d="M-4 -30l-8 -8l6 -2zM4 -28l2 -10l5 4z"/>';

  /* ---------- scenes ---------- */
  S.scene('ing-cot', ground(156)
    + '<path class="kin" d="M318 14A18 18 0 0 0 318 50A9 18 0 0 1 318 14Z"/><g transform="translate(170 156) scale(1.25) translate(-170 -152)">'
    + '<path class="ink" d="M70 64V150M270 64V150M70 74H270M70 140H270"/>'
    + '<path class="ink" d="M90 126v14M110 126v14M130 126v14M150 126v14M170 126v14M190 126v14M210 126v14M230 126v14M250 126v14"/>'
    + '<rect class="fill" x="74" y="114" width="192" height="12" rx="3"/><ellipse class="paper" cx="106" cy="110" rx="24" ry="8"/>'
    + head(106, 96, { shut: true }) + '<path class="dye" d="M122 114c0-18 10-24 30-24h80c14 0 26 8 26 24z"/>'
    + ZZ(128, 70) + '</g>');
  S.scene('ing-read', ground(158) + '<ellipse class="soft" cx="130" cy="158" rx="74" ry="8"/>'
    + '<rect class="paper" x="226" y="36" width="92" height="122" rx="3"/><path class="ink" d="M226 78h92M226 118h92"/>'
    + [[234, 48, 10, 30, 'dye'], [247, 52, 9, 26, 'fill'], [259, 46, 12, 32, 'dye'], [274, 54, 8, 24, 'fill'], [286, 48, 11, 30, 'dye'], [301, 52, 9, 26, 'fill'],
      [234, 92, 12, 26, 'fill'], [249, 88, 9, 30, 'dye'], [261, 94, 10, 24, 'fill'], [276, 90, 12, 28, 'dye'], [292, 92, 9, 26, 'fill'],
      [236, 130, 11, 28, 'dye'], [250, 134, 9, 24, 'fill'], [262, 128, 12, 30, 'dye'], [278, 132, 10, 26, 'fill'], [292, 130, 11, 28, 'dye']]
      .map(([x, y, w, h, c]) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`).join('')
    + kid(130, 158, 1.15, { down: true, arms: 'M-12 -42l-8 14M12 -42l8 14', front: BOOK }));
  S.scene('ing-swim', '<circle class="kin" cx="300" cy="30" r="16"/><rect class="soft" x="10" y="92" width="320" height="70" rx="6"/>'
    + [[78, {}], [170, { hair: 'long' }], [262, {}]].map(([x, o]) => `<g transform="translate(${x} 104) scale(1.45)"><path class="ink" d="M-12 6l-14 -24M12 6l14 -24"/>${head(0, -8, o)}</g>`).join('')
    + '<path class="soft" d="M10 106q11 -6 22 0t22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0V162H10Z"/>'
    + '<path class="ink" d="M10 106q11 -6 22 0t22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0" opacity=".7"/>' + WAVES(134));
  S.scene('ing-jump', ground(156) + '<circle class="kin" cx="54" cy="36" r="16"/>'
    + '<ellipse class="soft" cx="126" cy="156" rx="24" ry="4"/><ellipse class="soft" cx="218" cy="156" rx="24" ry="4"/>'
    + kid(126, 134, 1.2, JUMP) + kid(218, 130, 1.2, Object.assign({ hair: 'long' }, JUMP))
    + '<path class="ink" d="M114 141v7M126 142v7M138 141v7M206 137v7M218 138v7M230 137v7" opacity=".5"/>');
  S.scene('ing-walk', ground(156)
    + '<rect class="fill" x="218" y="78" width="104" height="78"/><path class="dye" d="M210 80l60 -34 60 34z"/>'
    + '<rect class="paper" x="258" y="116" width="24" height="40"/><rect class="paper" x="230" y="92" width="18" height="16"/><rect class="paper" x="292" y="92" width="18" height="16"/>'
    + [[26, 24], [56, 58], [34, 96], [78, 30], [190, 26], [204, 66], [184, 108], [300, 18], [244, 30], [22, 132], [196, 140], [64, 120]]
      .map(([x, y]) => `<path class="ink" d="M${x} ${y}l-4 10"/>`).join('')
    + '<ellipse class="soft" cx="70" cy="156" rx="30" ry="5"/>'
    + kid(116, 156, 1.1, { hair: 'long', arms: 'M-12 -42l-10 16M12 -42l4 -14', legs: 'M-7 -16l-10 16M7 -16l8 16', front: UMBRELLA }));
  S.scene('ing-sing', ground(158)
    + kid(84, 158, 1.2, { sing: true }) + kid(170, 158, 1.2, { sing: true, hair: 'long' }) + kid(256, 158, 1.2, { sing: true })
    + note(30, 64) + note(122, 30) + note(210, 22) + note(304, 46));
  S.scene('ing-ducks', '<circle class="kin" cx="40" cy="28" r="15"/><ellipse class="soft" cx="170" cy="124" rx="160" ry="42"/>'
    + '<path class="ink" d="M318 150V92M306 150V100M296 150V108"/><rect class="dye" x="314" y="80" width="8" height="18" rx="4"/><rect class="dye" x="302" y="88" width="8" height="18" rx="4"/>'
    + `<g transform="translate(78 120) scale(1.45)">${DUCK}</g><g transform="translate(176 136) scale(1.45)">${DUCK}</g><g transform="translate(262 116) scale(1.45)">${DIVER}</g>`
    + '<path class="ink" d="M36 124q40 8 80 0M134 140q40 8 80 0M240 118q22 6 44 0M232 126q30 8 60 0" opacity=".6"/>');

  window.Studio.topic({
    id: 'e-ing', subject: 'english', title: 'Happening now',
    unit: 'Grammar',
    blurb: 'Tell what is happening now with am, is or are and a doing word that ends in ing. Spell the ing word three ways, and choose between every day and right now.',
    badge: { name: 'Action watcher', glyph: 'step' },
    lessons: [
      {
        id: 'now', title: 'What is happening now?', mins: 5,
        goal: 'Tell what is happening now with is and a doing word that ends in ing.',
        screens: [
          { type: 'choice', fig: pic('park', 'Mei runs across the park, past a tree. A ball is on the grass.'), text: 'Look at Mei in the park.',
            ask: 'What is Mei doing right now?', options: ['Mei is running.', 'Mei running.', 'Mei is run.'], answer: 0,
            wrong: { 1: 'Read it out loud: “Mei running.” It sounds like a word is missing. Where?', 2: 'Read it out loud: “Mei is run.” Listen to the end of run. Does it sound right?' },
            hint: 'Read each one out loud. Which one sounds right?',
            why: '“Mei is running.” We can see it happening now, as we look.' },
          { type: 'say', title: 'Happening now',
            text: ['Two words work together: is and running.', `Is, with a doing word that ends in ${term('ing')}, tells what is ${term('happening now')}.`],
            fig: lines(`Mei ${hl('is running')}.`) },
          { type: 'widget', fig: pic('ing-cot', 'A baby lies asleep in a cot at night.'), ask: 'Tap the two words that tell what is happening now.',
            widget: { type: 'mark', text: 'The baby is sleeping in the cot.', answers: [2, 3], what: 'word that tells what is happening', whats: 'words that tell what is happening',
              notes: { baby: '“baby” names who it is about. Which two words tell what the baby is doing?', cot: '“cot” names a thing. Which two words tell what is happening?', in: '“in” tells where. Which two words tell what is happening?' } },
            hint: 'Find the word that ends in ing. Look at the word just before it too.',
            why: '“is sleeping” tells what is happening now. Is and sleeping work together.' },
          { type: 'fill', fig: pic('ing-read', 'Ali stands by a shelf of books, reading a book.'), template: 'Ali is {0} a book.', bank: ['reading', 'read', 'reads'], answers: ['reading'],
            ask: 'Which word fits?',
            wrong: { read: 'Read it out loud: “Ali is read a book.” Does it sound right? Look at the end of the word.', reads: '“reads” ends in s. After is, which ending tells it is happening now?' },
            hint: 'After is, the doing word needs an ending. Which one tells it is happening now?',
            why: '“Ali is reading a book.” Is and reading work together to tell what is happening now.' },
          { type: 'choice', text: 'Ben wrote about his brother.', ask: 'Which sentence is right?',
            options: ['My brother is singing.', 'My brother singing.'], answer: 0,
            wrong: { 1: 'Read “My brother singing.” out loud. A small word is missing before singing. Which one?' },
            hint: 'An ing word never works alone. Look at the word before it.',
            why: '“My brother is singing.” An ing word needs is, am or are before it.' },
          { type: 'widget', ask: 'Fix the word with a line under it. Tap it to change it.',
            widget: { type: 'ing-fix', text: 'Dad is [cook|cooks|*cooking] dinner.',
              wrong: { cook: 'Read it out loud: “Dad is cook dinner.” Listen to the end of cook. Does it tell us it is happening now?', cooks: '“cooks” ends in s. After is, what ending does the doing word need?' } },
            hint: 'After is, the doing word needs the ending that means now.',
            why: '“Dad is cooking dinner.” After is, the doing word ends in ing.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'dog', 'is', 'barking', '.'], extra: ['bark'],
              wrong: { bark: 'Read it out loud: “The dog is bark.” Does it sound right? Which ending tells it is happening now?' } },
            why: '“The dog is barking.” Is and barking work together.' },
          { type: 'choice', fig: pic('rain', 'A child holds an umbrella. Rain is falling.'), text: 'Nas looks out of the window.',
            ask: 'Which sentence tells what is happening now?', options: ['It is raining.', 'It raining.', 'It is rain.'], answer: 0,
            wrong: { 1: 'Read “It raining.” out loud. Something is missing in the middle. What?', 2: 'Read “It is rain.” out loud. Listen to the end of rain. Does it tell us it is happening now?' },
            hint: 'Which one has both parts that tell what is happening now?',
            why: '“It is raining.” The weather can be happening now too.' },
          { type: 'write', fig: pic('kite', 'A girl flies a kite on a sunny day.'), ask: 'Write what the girl is doing right now. Use “is flying”.',
            need: ['is', 'flying'], min: 3,
            short: 'Add a few more words. What is she flying?',
            example: 'The girl is flying a kite.',
            hint: 'Start with the girl. Then say what she is doing.',
            why: 'Is and flying work together to tell what is happening now.' },
        ],
        takeaways: ['Am, is or are with an ing word tells what is happening now.', 'The two words work together: Mei is running.', 'An ing word never stands alone. Write “he is running”, not “he running”.'],
        say: { prompt: 'In your own words: how do you tell what is happening right now?', ref: 'Use am, is or are, and a doing word that ends in ing, like “Mei is running”.' },
      },
      {
        id: 'amisare', title: 'Am, is or are', mins: 5,
        goal: 'Choose am, is or are to go with who is doing it.',
        screens: [
          { type: 'choice', fig: pic('ing-swim', 'Three children splash and swim in a pool.'), text: '“Ali is swimming.” Now Ali’s friends are in the pool too.',
            ask: '“Ali and his friends … swimming.” Which word fits?', options: ['are', 'is', 'am'], answer: 0, cols: true,
            wrong: { 1: 'Read it out loud: “Ali and his friends is swimming.” How many children are in the pool?', 2: '“am” goes with only one word, and it is not here. How many children are swimming?' },
            hint: 'Count the children in the pool.',
            why: '“Ali and his friends are swimming.” More than one child, so are.' },
          { type: 'say', title: 'Am, is and are',
            text: ['Use am with I.', 'Use is and are as you did in Is or are? Is for one, and are for you and for more than one.'],
            fig: lines(`I ${hl('am')} jumping.`, `She ${hl('is')} jumping.`, `They ${hl('are')} jumping.`) },
          { type: 'fill', template: 'I {0} clapping.<br>She {1} clapping.<br>They {2} clapping.', bank: ['am', 'is', 'are'], answers: ['am', 'is', 'are'], reuse: true,
            ask: 'Fill in all three gaps.',
            wrong: { am: '“am” only goes with I. Look at who the marked gap is about.', is: '“is” is for one person or thing. Look at who the marked gap is about.', are: '“are” is for you, and for more than one. Look at who the marked gap is about.' },
            hint: 'Look at the word just before each gap: I, she, they.',
            why: '“I am clapping. She is clapping. They are clapping.” Am with I, is for one, are for more than one.' },
          { type: 'choice', text: 'Nas tells Mum what she is doing.', ask: 'Which sentence is right?',
            options: ['I am painting a picture.', 'I is painting a picture.', 'I are painting a picture.'], answer: 0,
            wrong: { 1: '“I” is a special word. Read “I is” out loud. Does it sound right?', 2: '“I” is just one person, the one talking. Read “I are” out loud. Does it sound right?' },
            hint: 'Read all three out loud. Which one sounds right?',
            why: '“I am painting a picture.” I always goes with am.' },
          { type: 'widget', ask: 'Fix the word that does not match. Tap it to change it.',
            widget: { type: 'ing-fix', text: 'They [is|am|*are] playing football. Ravi [*is|am|are] kicking the ball.' },
            hint: 'Read each sentence. Who is it about?',
            why: '“They are playing football. Ravi is kicking the ball.” They means more than one, so are. Ravi is one boy, so is.' },
          { type: 'widget', fig: pic('ing-ducks', 'Two ducks swim on a pond. A third duck dives, with only its tail and feet out of the water.'),
            ask: 'Two words are missing. Tap each gap to fill it.',
            widget: { type: 'ing-fix', text: 'Look, the ducks [_|is|am|*are] swimming. One duck [_|*is|am|are] diving.' },
            hint: 'Who is each sentence about? One duck, or more than one?',
            why: '“Look, the ducks are swimming. One duck is diving.” More than one duck, so are. One duck, so is.' },
          { type: 'widget', ask: 'One word does not match. Tap it.',
            widget: { type: 'mark', text: 'The girls is skipping in the hall.', answers: [2], what: 'mistake', whats: 'mistakes',
              notes: { girls: '“girls” is fine. It tells us there is more than one girl. Which word does not match it?', skipping: '“skipping” is fine. It tells what is happening. Which word does not match the girls?' } },
            hint: 'How many girls are there? Which word goes with that?',
            why: '“The girls is” does not match. There is more than one girl, so it should be “The girls are skipping in the hall.”' },
          { type: 'choice', text: 'Lily sits down on the bus. Mei says, “Lily, you … sitting on my bag.”', ask: 'Which word fits?',
            options: ['are', 'is', 'am'], answer: 0, cols: true,
            wrong: { 1: '“You” is a special word. Read “you is” out loud. Does it sound right?', 2: '“am” only goes with I. Mei is talking to Lily. Which word goes with you?' },
            hint: 'Mei is talking to Lily, so it is about you. Which word goes with you?',
            why: '“You are sitting on my bag.” You always goes with are, even for one person.' },
          { type: 'write', fig: pic('ing-jump', 'Two children jump up high, with their arms in the air.'), ask: 'Write what the children are doing. Use are.',
            need: ['are'], min: 3,
            short: 'Add a few more words. What are the children doing?',
            example: 'The children are jumping.',
            hint: 'How many children are there? Then say what they are doing.',
            why: 'There is more than one child, so are matches.' },
        ],
        takeaways: ['Use am with I: I am reading.', 'Use is for one person or thing: she is reading.', 'Use are for you, and for more than one: they are reading.'],
        say: { prompt: 'In your own words: when do you use am, is and are?', ref: 'Am goes with I. Is goes with one person or thing. Are goes with you, and with more than one.' },
      },
      {
        id: 'spell', title: 'Adding ing', mins: 5,
        goal: 'Spell the ing word: just add ing, take away the e, or double the last letter.',
        screens: [
          { type: 'widget', text: 'This is a word card. The buttons change the word.', ask: 'Make the ing word for jump.',
            widget: { type: 'ing-card', word: 'jump' },
            hint: 'Jump only needs its ending. Which button gives it?',
            why: 'Jump becomes jumping. We just add ing.' },
          { type: 'say', title: 'Just add ing',
            text: 'Most doing words just add ing to the end. Nothing else changes.',
            fig: pairs(['play', 'read', 'eat']) },
          { type: 'choice', fig: pairs(['make', 'ride'], true), text: 'Make and ride end in e. Look at their ing words.',
            ask: 'What happens to the e before ing?', options: ['The e is taken away.', 'The e stays, then ing goes on.'], answer: 0,
            wrong: { 1: 'Look at making. Can you find an e in it?' },
            hint: 'Look for the e in making and riding.',
            why: 'Make becomes making, and ride becomes riding. The e is taken away, then ing goes on.' },
          { type: 'widget', ask: 'Make the ing word for ride.',
            widget: { type: 'ing-card', word: 'ride' },
            hint: 'Ride ends in e. What happens to that e?',
            why: 'Ride becomes riding. Take away the e, then add ing.' },
          { type: 'choice', fig: pairs(['run', 'sit', 'hop'], true), text: 'Now look at run, sit and hop.',
            ask: 'What changes before ing?', options: ['The last letter is written twice.', 'Nothing changes.', 'An e is taken away.'], answer: 0,
            wrong: { 1: 'Count the n’s in running. Now count the n’s in run.', 2: 'Run, sit and hop have no e. Count the letters before ing.' },
            hint: 'Count the n’s in run, and in running.',
            why: 'Run becomes running, sit becomes sitting, and hop becomes hopping. The last letter is written twice.' },
          { type: 'say', title: 'Three ways to add ing',
            text: ['Most words just add ing.', 'Ends in e? Take away the e first.', `One short vowel, then one last letter, like run? ${term('Double')} that letter first.`],
            fig: WAYS },
          { type: 'sort', ask: 'Double the last letter, or just add ing?', bins: ['Double it', 'Just add ing'],
            items: [['hop', 0], ['jump', 1], ['clap', 0], ['read', 1], ['dig', 0], ['sing', 1]],
            hint: 'Say each word. Is there one short vowel, then just one last letter?',
            why: 'Hop, clap and dig have one short vowel and one last letter: hopping, clapping, digging. Jump and sing have two letters after the vowel (mp, ng), and read has ea, so they just add ing.' },
          { type: 'widget', text: '“The children are … in the pool.”', ask: 'Make the ing word for swim.',
            widget: { type: 'ing-card', word: 'swim' },
            hint: 'Say swim. Listen for one short vowel, then count the letters after it.',
            why: 'Swim becomes swimming. It has one short i and one last letter, so we double the m.' },
          { type: 'choice', text: 'Mei writes a card to Grandma.', ask: 'Which sentence is spelt right?',
            options: ['I am writing to you.', 'I am writeing to you.', 'I am writting to you.'], answer: 0,
            wrong: { 1: 'Look at writeing. Write ends in e. What happens to the e before ing?', 2: 'In write, the i says its name, so it is not a short vowel. Do we double after it?' },
            hint: 'Write ends in e. Which of the three ways fits?',
            why: '“I am writing to you.” Write ends in e, so take away the e, then add ing. There is only one t.' },
        ],
        takeaways: ['Most doing words just add ing: play, playing.', 'If a word ends in e, take away the e: make, making.', 'One short vowel and one last letter? Double it: run, running.'],
        say: { prompt: 'In your own words: how do you spell the ing word for make, and for run?', ref: 'Make ends in e, so take away the e and add ing: making. Run has one short vowel and one last letter, so double the n: running.' },
      },
      {
        id: 'everyday', title: 'Every day or right now', mins: 5,
        goal: 'Tell what happens every day from what is happening right now.',
        screens: [
          { type: 'choice', fig: pic('ing-walk', 'Mei walks to school in the rain, under an umbrella.'), text: 'It is a rainy morning.',
            ask: 'Which sentence tells what is happening right now?', options: ['Look, Mei is walking in the rain.', 'Mei walks to school every day.'], answer: 0,
            wrong: { 1: '“Every day” means on lots of days, again and again. Which one is about right now?' },
            hint: 'Look for the words that tell you when.',
            why: '“Look, Mei is walking in the rain.” It is happening right now. “Mei walks to school every day” tells what she does again and again.' },
          { type: 'say', title: 'Every day or right now',
            text: ['Again and again, every day: I walk.', 'Right now: I am walking.', `${term('Time words')} like every day and now help you choose.`],
            fig: TWO },
          { type: 'sort', ask: 'Is it about every day, or right now?', bins: ['Every day', 'Right now'],
            items: [['We eat rice every day.', 0], ['I am swimming now.', 1], ['She always sings.', 0], ['Look, she is singing.', 1], ['He reads every night.', 0], ['He is reading at the moment.', 1]],
            hint: 'Look for the time words: every, always, now, look, at the moment.',
            why: 'Every day, always and every night mean again and again. Now, look and at the moment mean right now.' },
          { type: 'fill', template: 'Dad {0} the plants every morning. Look, he {1} them now.', bank: ['waters', 'is watering', 'watering'], answers: ['waters', 'is watering'],
            ask: 'Fill in both gaps.',
            wrong: { 'is watering': 'Look at the time words “every morning”. Do they mean right now, or again and again?', waters: 'Look at the time words “look” and “now”. Do they mean every day, or right now?', watering: '“watering” on its own does not sound right. What does an ing word need before it?' },
            hint: 'Find the time words in each sentence first.',
            why: 'Every morning means again and again, so waters. Look and now mean right now, so is watering.' },
          { type: 'choice', text: 'Grandma calls. “What are you doing, Nas?”', ask: 'What does Nas say?',
            options: ['I am drawing a cat.', 'I draw a cat.'], answer: 0,
            wrong: { 1: '“I draw a cat” sounds like something you do again and again. Grandma asks about right now.' },
            hint: 'Grandma asks what you are doing right now.',
            why: '“I am drawing a cat.” It is happening right now, so am and drawing.' },
          { type: 'widget', ask: 'Fix the part that does not fit the time words.',
            widget: { type: 'ing-fix', text: 'Every day, I [am walking|*walk] to school. Look, my friend [*is walking|walks] with me now.',
              wrong: { 'am walking': '“am walking” is for right now. Look at the time words: every day.', walks: '“walks” is for every day. Look at the time words: look and now.' } },
            hint: 'Find the time words in each sentence first.',
            why: '“Every day, I walk to school.” Every day means again and again. “Look, my friend is walking with me now.” Now means right now.' },
          { type: 'widget', ask: 'Tap the two time words.',
            widget: { type: 'mark', text: 'Mei always walks to school, but now she is running.', answers: [1, 6], what: 'time word', whats: 'time words',
              notes: { walks: '“walks” is a doing word. Which words tell when?', running: '“running” tells what is happening. Which words tell when?', school: '“school” names a place. Which words tell when?' } },
            hint: 'Which words tell you when?',
            why: 'Always means again and again, so walks. Now means right now, so is running.' },
          { type: 'choice', fig: pic('ing-sing', 'Three children sing together. Music notes float above them.'), text: '“At the moment, the children … a song.”',
            ask: 'Which words fit?', options: ['are singing', 'sing', 'is singing'], answer: 0, cols: true,
            wrong: { 1: '“At the moment” means right now. Does “sing” on its own tell what is happening right now?', 2: '“is singing” is for one. How many children are singing?' },
            hint: 'At the moment means right now. How many children are there?',
            why: '“At the moment, the children are singing a song.” At the moment means right now, and there is more than one child, so are singing.' },
          { type: 'write', starter: 'Right now, I am', ask: 'What are you doing right now? Finish the sentence.', min: 2,
            short: 'Add a few more words. What are you doing, and where?',
            example: 'Right now, I am sitting on the sofa.',
            hint: 'Use a doing word that ends in ing.',
            why: 'Right now means it is happening now, so am and an ing word.' },
        ],
        takeaways: ['For every day, use the doing word on its own: I walk to school every day.', 'For right now, use am, is or are with ing: I am walking now.', 'Time words help you choose: every day and always; now, look and at the moment.'],
        say: { prompt: 'In your own words: what is the difference between “I walk” and “I am walking”?', ref: '“I walk” tells what I do every day, again and again. “I am walking” tells what is happening right now.' },
      },
    ],
    keyIdeas: [
      { id: 'now', text: 'To tell what is <b>happening now</b>, use am, is or are with a doing word that ends in ing: Mei is running.', say: 'How do you tell what is happening right now?' },
      { id: 'amisare', text: 'Use <b>am</b> with I, <b>is</b> for one person or thing, and <b>are</b> for you and for more than one: I am, she is, they are.', say: 'When do you use am, is and are?' },
      { id: 'alone', text: 'An ing word <b>never stands alone</b>. “He running” needs is: he is running.', say: 'What is wrong with “He running”?' },
      { id: 'spell', text: 'To spell the ing word: most words <b>just add ing</b> (play, playing). Take away an <b>e</b> at the end (make, making). <b>Double</b> the last letter after one short vowel (run, running).', say: 'How do you spell the ing word for make, and for run?', fig: WAYS },
      { id: 'every', text: 'For things that happen <b>every day</b>, use the doing word on its own: I walk to school every day.', say: 'Do you say “I walk to school every day” or “I am walking to school every day”? Why?' },
      { id: 'time', text: '<b>Time words</b> help you choose. Every day and always: I walk. Now, look and at the moment: I am walking.', say: 'Which time words tell you it is happening right now?' },
    ],
    glossary: [
      { term: 'doing word', def: 'A word that tells what someone does, like run or read. Also called a verb.' },
      { term: 'happening now', def: 'Going on right at this moment. Use am, is or are with ing: she is reading.' },
      { term: 'am, is and are', def: 'Am goes with I. Is goes with one person or thing. Are goes with you, and with more than one.' },
      { term: 'double', def: 'Write a letter twice. Run doubles its n before ing: running.' },
      { term: 'time words', def: 'Words that tell when, like now, at the moment, every day and always.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'now', ask: 'Which sentence tells what is happening now?', options: ['The bird is flying.', 'The bird flying.', 'The bird is fly.'], answer: 0,
        why: '“The bird is flying.” Is and flying work together to tell what is happening now.' },
      { type: 'fill', lesson: 'now', ask: 'Which word fits?', template: 'Look, Dad is {0} the car.', bank: ['washing', 'wash', 'washes'], answers: ['washing'],
        why: 'After is, the doing word ends in ing: Dad is washing the car.' },
      { type: 'choice', lesson: 'amisare', ask: '“I … reading a story.” Which word fits?', options: ['am', 'is', 'are'], answer: 0, cols: true,
        why: 'I always goes with am: I am reading a story.' },
      { type: 'widget', lesson: 'amisare', ask: 'Fix the word that does not match. Tap it to change it.',
        widget: { type: 'ing-fix', text: 'The boys [is|*are] running. Mei [*is|are] watching them.' },
        why: '“The boys are running. Mei is watching them.” The boys are more than one, so are. Mei is one girl, so is.' },
      { type: 'choice', lesson: 'spell', ask: 'Which is the right spelling of make with ing?', options: ['making', 'makeing', 'makking'], answer: 0, cols: true,
        why: 'Make ends in e, so take away the e, then add ing: making.' },
      { type: 'widget', lesson: 'spell', ask: 'Use the word card. Make the ing word for hop.', widget: { type: 'ing-card', word: 'hop' },
        why: 'Hop has one short o and one last letter, so we double the p: hopping.' },
      { type: 'fill', lesson: 'everyday', ask: 'Which words fit?', template: 'My sister {0} to school every day.', bank: ['walks', 'is walking', 'walking'], answers: ['walks'],
        why: 'Every day means again and again, so the doing word works on its own: walks.' },
      { type: 'choice', lesson: 'everyday', ask: '“Look, the baby … now.” Which words fit?', options: ['is sleeping', 'sleeps'], answer: 0, cols: true,
        why: 'Look and now mean right now, so is sleeping.' },
    ],
    explain: [
      { q: 'Ali wrote: “He runing fast.” What needs fixing? Tell me why.',
        points: ['It should be “He is running fast.”', 'An ing word needs am, is or are before it. He is one person, so is.', 'Run has one short vowel and one last letter, so the n is doubled: running.'],
        model: 'It should be “He is running fast.” An ing word needs is before it, because he is one person. Run has one short u and one last letter, so we double the n: running.' },
      { q: 'Ben wrote: “Every day I am brushing my teeth.” What needs fixing? Tell me why.',
        points: ['It should be “Every day I brush my teeth.”', 'Every day means it happens again and again.', 'Am, is or are with ing is for what is happening right now.'],
        model: 'It should be “Every day I brush my teeth.” Every day means it happens again and again, so the doing word works on its own. “Am brushing” is for something happening right now.' },
    ],
    simulate: [
      { title: 'Word card', intro: 'Choose a word, then use the buttons to make its ing word.',
        widget: { type: 'ing-card', words: ['play', 'read', 'sing', 'make', 'ride', 'dance', 'run', 'sit', 'swim', 'hop', 'clap', 'write'] },
        prompts: ['Try make. What happens if you keep the e?', 'Try run, then sing. Which one doubles its last letter?', 'Find two words that just add ing.'] },
      { title: 'Fix it', intro: 'Tap a word with a line under it, or a gap, to change it.',
        screens: [
          { type: 'widget', ask: 'Fix the word that does not match.', widget: { type: 'ing-fix', text: 'I [is|*am|are] eating my lunch.' },
            why: '“I am eating my lunch.” I always goes with am.' },
          { type: 'widget', ask: 'One word is missing. Tap the gap to fill it.', widget: { type: 'ing-fix', text: 'The baby [_|*is|am|are] crying.' },
            why: '“The baby is crying.” The baby is one, so is.' },
          { type: 'widget', ask: 'Fix the spelling.', widget: { type: 'ing-fix', text: 'We are [swiming|*swimming] in the sea.',
            wrong: { swiming: 'Say swim: one short i, then one last letter. What happens to that letter before ing?' } },
            why: '“We are swimming in the sea.” Swim doubles its m.' },
          { type: 'widget', ask: 'Fix the spelling.', widget: { type: 'ing-fix', text: 'Mum is [makeing|*making] a cake.',
            wrong: { makeing: 'Make ends in e. What happens to the e before ing?' } },
            why: '“Mum is making a cake.” Make takes away its e.' },
          { type: 'widget', ask: 'Fix the part that does not fit the time words.', widget: { type: 'ing-fix', text: 'He always [is taking|*takes] the bus.',
            wrong: { 'is taking': '“Always” means again and again. Is that right now?' } },
            why: '“He always takes the bus.” Always means again and again.' },
        ] },
      { title: 'Every day or right now?', intro: 'Choose the words that fit the time words.',
        screens: [
          { type: 'choice', ask: '“We … football every Saturday.” Which words fit?', options: ['play', 'are playing'], answer: 0, cols: true, why: 'Every Saturday means again and again, so play.' },
          { type: 'choice', ask: '“Shh, the baby … at the moment.” Which words fit?', options: ['is sleeping', 'sleeps'], answer: 0, cols: true, why: 'At the moment means right now, so is sleeping.' },
          { type: 'choice', ask: '“Look, the cat … the fish.” Which words fit?', options: ['is watching', 'watches'], answer: 0, cols: true, why: 'Look means it is happening right now, so is watching.' },
          { type: 'choice', ask: '“Grandpa always … tea after lunch.” Which words fit?', options: ['drinks', 'is drinking'], answer: 0, cols: true, why: 'Always means again and again, so drinks.' },
          { type: 'choice', ask: '“I … my homework now.” Which words fit?', options: ['am doing', 'do'], answer: 0, cols: true, why: 'Now means right now, and I goes with am: I am doing my homework.' },
        ] },
    ],
  });
})();
