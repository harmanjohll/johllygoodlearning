/* NasLearn · English · Yesterday and today (Primary 2 grammar)
   The simple past tense. Time words (yesterday, last week, last night, this
   morning, just now) tell you something is already over, so the doing word
   goes into the past. Spelling the past five ways: add ed (walk, walked);
   add only d after an e (bake, baked); double the last letter after one
   short vowel (hop, hopped; stop, stopped), as in Adding ing (e-ing); change
   y to ied (cry, cried), while words that end in ay keep the y (play,
   played); and the special past words that change into a new word (go,
   went; eat, ate; see, saw; run, ran; come, came; have, had; do, did; get,
   got; sit, sat; take, took; make, made; give, gave; swim, swam; write,
   wrote). Keeping a whole story in the past, and the doing word as it is
   after did (Did you play?).
   Builds on Naming and doing words (e-words, lesson Yesterday: the past) and
   Is or are? (e-agree, was and were), which are not taught again here.
   Left out on purpose: did not, the past with was and were (in e-agree),
   past forms outside the P2 list above (bought, flew), and the word "tense"
   beyond naming the past tense once.
   Topic scenes (prefix pst): pst-ball (yesterday and today, kicking a
   ball), pst-bake (yesterday baking, today eating the cake), pst-hop (a
   girl hopping on a hopscotch), pst-cry (a baby crying in a cot at night),
   pst-zoo (a girl and an elephant), pst-swing (a girl on a swing),
   pst-beach (a sandcastle and a swimmer).
   Topic CSS: pst-t, pst-n, pst-div, pst-frame, pst-pairs, pst-ways,
   pst-story, pst-hl and the widget classes below.
   One widget of its own, registered here:
     pst-card  a word card that says today. Five buttons (Add ed, Add d,
               Double the last letter and add ed, Change y to ied, A new
               word) flip it to yesterday with the word that choice makes,
               and a line of words says what happened. One word is marked
               by Check; a list of words makes a free board where the line
               says whether that is how we spell it. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="pst-hl">${t}</span>`;
  const story = (...hs) => box(`<div class="pst-story">${hs.map((h) => `<p>${h}</p>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  /* ---------- the five ways to make the past ---------- */
  const IRR = { go: 'went', eat: 'ate', see: 'saw', run: 'ran', come: 'came', have: 'had', do: 'did', get: 'got', sit: 'sat', take: 'took', make: 'made', give: 'gave', swim: 'swam', write: 'wrote' };
  /** A sentence to say each special word in, with a gap for its past. */
  const SAYIT = { go: 'Yesterday I … to the zoo.', eat: 'Yesterday I … an apple.', see: 'Last night I … the moon.', run: 'Yesterday I … very fast.', come: 'Yesterday Grandma … to visit.', have: 'Yesterday I … a cold.', do: 'Yesterday I … my homework.', get: 'Yesterday I … a present.', sit: 'Yesterday I … on the mat.', take: 'Yesterday I … the bus.', make: 'Yesterday I … a card.', give: 'Yesterday I … Mum a hug.', swim: 'Yesterday I … in the pool.', write: 'Yesterday I … a story.' };
  /** Real words that a wrong spelling turns into. */
  const OTHER = { hoped: 'hope', taped: 'tape', planed: 'plane' };
  const DOUBLE = /^[^aeiou]*[aeiou][^aeiouwxy]$/;
  /** 'new' (a new word), 'd' (ends in e), 'ied' (y after another letter), 'dbl' (double the last letter) or 'ed'. */
  const kindOf = (b) => (IRR[b] ? 'new' : /e$/.test(b) ? 'd' : /[^aeiou]y$/.test(b) ? 'ied' : DOUBLE.test(b) ? 'dbl' : 'ed');
  const pastOf = (b) => ({ new: IRR[b], d: b + 'd', ied: b.slice(0, -1) + 'ied', dbl: b + b.slice(-1) + 'ed', ed: b + 'ed' })[kindOf(b)];
  const vowelOf = (b) => (b.match(/[aeiou](?=[^aeiou]*$)/) || ['a'])[0];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /** A word and its past. plain: nothing marked, so she can spot the change herself. */
  const pairHTML = (b, plain) => {
    const k = kindOf(b), p = pastOf(b);
    if (plain) return `<span>${esc(b)}</span><i aria-hidden="true">→</i><b>${esc(p)}</b>`;
    const left = k === 'ied' ? `${esc(b.slice(0, -1))}<s>y</s>` : esc(b);
    const right = k === 'new' ? `<em>${esc(p)}</em>` : k === 'ied' ? `${esc(b.slice(0, -1))}<em>ied</em>`
      : k === 'dbl' ? `${esc(b)}<em>${esc(b.slice(-1))}ed</em>` : k === 'd' ? `${esc(b)}<em>d</em>` : `${esc(b)}<em>ed</em>`;
    return `<span>${left}</span><i aria-hidden="true">→</i><b>${right}</b>`;
  };
  const pairs = (list, plain) => box(`<div class="pst-pairs">${list.map((b) => `<div>${pairHTML(b, plain)}</div>`).join('')}</div>`);
  const WAY = {
    ed: ['Most words: add ed', 'walk'],
    d: ['Ends in e: add d', 'bake'],
    dbl: ['Double the last letter', 'hop'],
    ied: ['Change y to ied', 'cry'],
    ay: ['Ends in ay: keep the y', 'play'],
    new: ['A new word', 'go'],
  };
  const ways = (keys) => box(`<div class="pst-ways">${keys.map((k) => `<div><small>${WAY[k][0]}</small><p>${pairHTML(WAY[k][1])}</p></div>`).join('')}</div>`);

  S.css('e-past', `
.pic-svg .pst-t{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .pst-n{font:700 11px var(--text);fill:var(--ink3);text-anchor:middle}
.pic-svg .pst-div{stroke:var(--line2);stroke-dasharray:3 4}
.pic-svg .pst-tear{fill:var(--bg2);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .pst-frame{fill:none;stroke:var(--ink2);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.pst-pairs{display:grid;gap:8px;width:100%;max-width:340px;margin:0 auto}
.pst-pairs div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;padding:8px 6px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font-size:26px;line-height:1.3}
.pst-pairs i,.pst-ways i{font-style:normal;font-size:18px;color:var(--ink3)}
.pst-pairs b,.pst-ways b{font-weight:400}
.pst-pairs em,.pst-ways em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:3px solid var(--subj)}
.pst-pairs s,.pst-ways s{color:var(--shu);text-decoration-thickness:3px}
.pst-ways{display:grid;gap:8px;width:100%}
.pst-ways div{display:grid;gap:2px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.pst-ways small{font-size:15.5px;font-weight:700;color:var(--ink3)}
.pst-ways p{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:24px;line-height:1.3}
.pst-story{display:grid;gap:6px;justify-items:center;text-align:center;font-size:23px;line-height:1.4}
.pst-hl{color:var(--subj);font-weight:700;padding:0 2px;border-bottom:3px solid var(--subj)}
.pst-card{display:grid;gap:12px;justify-items:center}
.pst-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.pst-chip{appearance:none;font:700 18px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;min-height:46px;min-width:52px;padding:0 12px;cursor:pointer;touch-action:manipulation}
.pst-chip:hover{border-color:var(--ink3)}
.pst-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.pst-show{display:grid;place-items:center;gap:0;min-height:96px;width:100%;max-width:330px;padding:8px;border:2px solid var(--line2);border-radius:14px;background:var(--paper);box-shadow:0 3px 0 var(--line);transform-origin:50% 0}
.pst-show.past{border-color:var(--subj);background:var(--soft)}
.pst-show.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.pst-show.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.pst-when{font:700 15.5px var(--text);color:var(--ink3)}
.pst-show.past .pst-when{color:var(--subj)}
.pst-word{font:400 42px/1.15 var(--text);letter-spacing:.03em;padding:2px 6px 6px;text-align:center;overflow-wrap:anywhere}
.pst-word em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:4px solid var(--subj)}
.pst-show.flip{animation:pst-flip .34s ease-out}
@keyframes pst-flip{from{transform:perspective(600px) rotateX(70deg);opacity:.4}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pst-show.flip{animation:none}}
.pst-acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;max-width:440px}
.pst-act{appearance:none;font:700 16px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:54px;padding:4px 8px;cursor:pointer;touch-action:manipulation}
.pst-act:hover{border-color:var(--ink3)}
.pst-act:active{transform:translateY(2px)}
.pst-act[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.pst-act.wide{grid-column:1/-1}
.pst-card .pst-again{min-height:46px}
.pst-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
`);

  /* ---------- pst-card: flip a word from today to yesterday ----------
     cfg: word ('hop'): one word, marked by Check. The right past is worked out by the rules above.
          wrong: a message for any wrong word, in place of the built in ones.
          words ['walk', 'hop', 'go']: a free board instead, with a chip for each word; nothing is
          marked, and the line of words says whether that is how we spell it.
     Each button works on the word as it is today, so pressing another button tries another way.
     In ctx.figure or ctx.free mode nothing is marked. */
  const ACTS = [['ed', 'Add ed'], ['d', 'Add d'], ['dbl', 'Double the last letter, add ed'], ['ied', 'Change y to ied'], ['new', 'A new word']];
  S.widget('pst-card', (host, cfg, ctx) => {
    const list = cfg.words || [cfg.word];
    const marked = !ctx.figure && !ctx.free && !cfg.words;
    let base = list[0], made = null, act = null, mark = '', locked = false;
    const TAP = 'Tap a button to change the word to the past.';
    const w = el('div', 'pst-card');
    w.innerHTML = `${cfg.words ? `<div class="pst-pick" role="group" aria-label="Choose a word">${list.map((b) => `<button type="button" class="pst-chip" data-w="${esc(b)}" aria-pressed="false">${esc(b)}</button>`).join('')}</div>` : ''}
      <div class="pst-show"><div class="pst-when"></div><div class="pst-word"></div></div>
      <div class="pst-acts" role="group" aria-label="Ways to make the past">${ACTS.map(([a, lab]) => `<button type="button" class="pst-act${a === 'new' ? ' wide' : ''}" data-a="${a}" aria-pressed="false">${lab}</button>`).join('')}</div>
      <button type="button" class="btn small quiet pst-again" data-a="r">Start again</button>
      <div class="pst-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const show = w.querySelector('.pst-show'), whenEl = w.querySelector('.pst-when'), wordEl = w.querySelector('.pst-word'), noteEl = w.querySelector('.pst-note');
    const chips = [...w.querySelectorAll('.pst-chip')], btns = [...w.querySelectorAll('.pst-act')];
    const say = (t) => { noteEl.textContent = t; };

    /** What this button makes from the word: { word, html }, or { no: 'why it cannot' }. */
    function attempt(a) {
      const b = base, l = b.slice(-1);
      if (a === 'ed') return { word: b + 'ed', html: `${esc(b)}<em>ed</em>` };
      if (a === 'd') return /e$/.test(b) ? { word: b + 'd', html: `${esc(b)}<em>d</em>` } : { no: `“${b}” does not end in e. Just d is for words that end in e.` };
      if (a === 'dbl') {
        if (l === 'e') return { no: `“${b}” ends in e. We do not double an e.` };
        if (/[aeiouwxy]/.test(l)) return { no: `“${b}” ends in ${l}. We do not double ${l === 'y' ? 'a y' : `the ${l}`} before ed.` };
        return { word: b + l + 'ed', html: `${esc(b)}<em>${esc(l)}ed</em>` };
      }
      if (a === 'ied') return /y$/.test(b) ? { word: b.slice(0, -1) + 'ied', html: `${esc(b.slice(0, -1))}<em>ied</em>` } : { no: `“${b}” does not end in y, so there is no y to change.` };
      if (a === 'new') return IRR[b] ? { word: IRR[b], html: `<em>${esc(IRR[b])}</em>` } : { no: `“${b}” has no new word for the past. Try another button.` };
      return { no: '' };
    }
    function paint(fresh) {
      show.className = 'pst-show' + (made ? ' past' : '') + (mark ? ' ' + mark : '');
      whenEl.textContent = made ? 'Yesterday' : 'Today';
      wordEl.innerHTML = made ? made.html : esc(base);
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.a === act)));
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.w === base)));
      if (fresh && !S.reducedMotion()) { void show.offsetWidth; show.classList.add('flip'); }
    }
    /** Free board: say whether this is how the word is spelt. */
    const verdict = (word) => (marked ? '' : word === pastOf(base) ? ' That is how we spell it.' : ' That is not how we spell it. Try another button, or Start again.');
    function press(a) {
      if (a === 'r') {
        made = null; act = null; mark = ''; S.sfx('tap');
        say(`Back to “${base}”. ${TAP}`); paint(true); ctx.changed(); return;
      }
      const r = attempt(a);
      S.sfx('tap');
      if (r.no != null) { say(r.no); return; }
      made = r; act = a; mark = '';
      if (S.pref('readAloud', false)) S.speak(r.word);
      say(`“${base}” becomes “${r.word}”.${verdict(r.word)}`);
      paint(true); ctx.changed();
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('[data-w]');
      if (c) { base = c.dataset.w; made = null; act = null; mark = ''; S.sfx('tap'); say(`“${base}”. ${TAP}`); paint(true); return; }
      const b = ev.target.closest('[data-a]'); if (b) press(b.dataset.a);
    });
    say(TAP); paint(false);

    /** What her word shows, said kindly, without spelling the right word. */
    function whyNot() {
      const b = base, got = made.word, k = kindOf(b), a = act, l = b.slice(-1);
      if (k === 'new') return `We do not say “${got}”. ${cap(b)} is a special word. Say it in a sentence: “${SAYIT[b] || 'Yesterday I …'}”`;
      if (k === 'd' && a === 'ed') return `“${got}” has two e’s together. “${b}” already ends in e.`;
      if (k === 'dbl' && a === 'ed') return `${OTHER[got] ? `“${got}” is a different word: ${OTHER[got]}, ${got}.` : `“${got}” has just one ${l}.`} Say “${b}”: one short ${vowelOf(b)}, then one last letter. What happens to that letter?`;
      if (k === 'ied' && a === 'ed') return `“${got}” keeps the y from “${b}”. Words like ${['cry', 'try', 'dry'].filter((x) => x !== b).slice(0, 2).join(' and ')} do something to their y first. What?`;
      if (a === 'dbl') return `“${got}” has two ${l}’s. Say “${b}”. Is it one short vowel, then just one last letter?`;
      if (a === 'ied') return `“${got}” has lost its y. Look at the two letters at the end of “${b}”.`;
      return `Look at “${got}” again. Is that how we write “${b}” in the past?`;
    }

    return {
      speak: () => `The card says ${made ? made.word : base}. The buttons are: add e d; add d; double the last letter, add e d; change y to i e d; a new word.`,
      ready: () => !marked || !!made,
      check() {
        if (!marked) return { ok: true };
        if (!made) return { ok: false, msg: 'The card still says today. Tap a button to make the past.' };
        if (made.word === pastOf(base)) { mark = 'right'; paint(false); say(`“${base}” becomes “${made.word}”.`); return { ok: true }; }
        mark = 'wrong'; paint(false);
        say('The word needs another look.');
        return { ok: false, msg: cfg.wrong || whyNot() };
      },
      retry() { mark = ''; paint(false); say('Tap another button, or Start again.'); },
      reveal() {
        act = kindOf(base); made = attempt(act); mark = 'right';
        paint(false); say(`“${base}” becomes “${made.word}”.`);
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
  /** A face centred on (0, -62), as in S.PERSON. o: hair 'long', cry (eyes squeezed shut, mouth open). */
  const face = (o) => `<circle class="paper" cx="0" cy="-62" r="13"/>${HAIR[o.hair === 'long' ? 'long' : 'short']}`
    + (o.cry ? '<path class="ink" d="M-8 -63q2.5 2.5 5 0M3 -63q2.5 2.5 5 0M-9 -66l5 -2.5M9 -66l-5 -2.5"/><ellipse class="dot" cx="0" cy="-54.5" rx="3.4" ry="4"/>'
      : '<circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/><path class="ink" d="M-4 -56q4 3 8 0"/>');
  /** A child standing on (x, y), like S.PERSON, with arms and legs of our own (paths) and something in front. */
  const kid = (x, y, k, o) => {
    o = o || {};
    return `<g transform="translate(${x} ${y}) scale(${k})">${face(o)}<path class="fill" d="M-12 -46h24l4 30h-32z"/>`
      + `<path class="ink" d="${o.arms || 'M-12 -42l-12 18M12 -42l12 18'}${o.legs || 'M-7 -16l-4 16M7 -16l4 16'}"/>${o.front || ''}</g>`;
  };
  /** Just a head, centred on (x, y). */
  const head = (x, y, o) => `<g transform="translate(${x} ${y + 62})">${face(o || {})}</g>`;
  const ground = (x1, x2, y) => `<line class="ground" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
  const label = (x, y, t) => `<text class="pst-t" x="${x}" y="${y}">${t}</text>`;
  const SPLIT = '<line class="pst-div" x1="170" y1="12" x2="170" y2="152"/>' + ground(14, 156, 148) + ground(184, 326, 148);
  const DAYS = label(85, 168, 'Yesterday') + label(255, 168, 'Today');
  const KICK = { hair: 'long', arms: 'M-12 -42l-14 10M12 -42l15 6', legs: 'M-7 -16l-5 16M7 -16l15 9' };
  const CLOUD = '<path class="fill" d="M226 46c-1-10 9-17 19-13 5-9 20-10 27-1 11-2 20 6 17 14z"/>';
  const drop = (x, y) => `<path class="pst-tear" d="M${x} ${y}q-4 7 0 10q4 -3 0 -10z"/>`;

  /* ---------- scenes ---------- */
  S.scene('pst-ball', SPLIT + '<circle class="kin" cx="36" cy="34" r="13"/>' + CLOUD
    + kid(72, 148, 1, KICK) + '<circle class="kin" cx="104" cy="139" r="8"/><path class="ink" d="M118 134h10M120 142h8" opacity=".55"/>'
    + kid(242, 148, 1, KICK) + '<circle class="kin" cx="274" cy="139" r="8"/><path class="ink" d="M288 134h10M290 142h8" opacity=".55"/>'
    + DAYS);
  S.scene('pst-bake', SPLIT
    + kid(62, 148, 1, { hair: 'long', arms: 'M-12 -42l-10 16M12 -42l17 -8' })
    + '<rect class="fill" x="24" y="112" width="130" height="7" rx="2"/><path class="ink" d="M34 119V148M144 119V148"/>'
    + '<path class="paper" d="M86 96h46q-2 16 -23 16t-23 -16z"/><path class="ink" d="M84 88l22 14"/><ellipse class="paper" cx="143" cy="104" rx="6" ry="8"/>'
    + kid(292, 148, 1, { hair: 'long', arms: 'M-12 -42l-10 16M12 -42l10 -16' }) + '<path class="ink" d="M314 90v-14M310 76v-7M314 76v-7M318 76v-7"/>'
    + '<rect class="fill" x="186" y="112" width="132" height="7" rx="2"/><path class="ink" d="M196 119V148M308 119V148"/>'
    + '<rect class="fill" x="196" y="88" width="52" height="24" rx="2"/><rect class="dye" x="196" y="82" width="52" height="10" rx="3"/>'
    + '<ellipse class="paper" cx="288" cy="110" rx="19" ry="4.5"/><path class="fill" d="M278 108v-12l18 6v6z"/><path class="dye" d="M278 96v-4l18 6v4z"/>'
    + DAYS);
  S.scene('pst-hop', '<circle class="kin" cx="300" cy="34" r="15"/>' + ground(10, 330, 162)
    + [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 30 + i * 40; return `<path class="paper" d="M${x} 162L${x + 7} 146H${x + 47}L${x + 40} 162Z"/><text class="pst-n" x="${x + 24}" y="158">${i + 1}</text>`; }).join('')
    + kid(176, 124, 1.25, { hair: 'long', arms: 'M-12 -42l-17 -9M12 -42l17 -9', legs: 'M-7 -16l-1 16M7 -16l12 2l2 10' })
    + '<path class="ink" d="M164 132v8M176 134v8M188 132v8" opacity=".45"/>');
  S.scene('pst-cry', '<path class="kin" d="M38 16A20 20 0 0 0 38 56A10 20 0 0 1 38 16Z"/>' + ground(10, 330, 158)
    + '<g transform="translate(170 158) scale(1.3) translate(-170 -158)">'
    + '<path class="ink" d="M92 64V158M248 64V158M92 76H248M92 146H248"/>'
    + [108, 124, 140, 156, 172, 188, 204, 220, 236].map((x) => `<path class="ink" d="M${x} 128V146"/>`).join('')
    + '<rect class="fill" x="96" y="118" width="148" height="10" rx="3"/><ellipse class="paper" cx="128" cy="114" rx="22" ry="6"/>'
    + head(128, 98, { cry: true }) + drop(121, 100) + drop(135, 100)
    + '<path class="dye" d="M146 118c0-16 8-22 26-22h46c14 0 24 8 24 22z"/>'
    + '<path class="ink" d="M114 80l-4 -7M128 78v-8M142 80l4 -7" opacity=".7"/></g>');
  S.scene('pst-zoo', '<circle class="kin" cx="34" cy="30" r="13"/>' + ground(10, 330, 160)
    + '<rect class="fill" x="204" y="112" width="14" height="44" rx="3"/><rect class="fill" x="222" y="116" width="14" height="40" rx="3"/><rect class="fill" x="260" y="116" width="14" height="40" rx="3"/><rect class="fill" x="278" y="112" width="14" height="44" rx="3"/>'
    + '<ellipse class="fill" cx="246" cy="100" rx="56" ry="34"/><path class="ink" d="M300 92q14 6 8 24"/>'
    + '<circle class="fill" cx="186" cy="84" r="26"/><ellipse class="fill" cx="204" cy="86" rx="15" ry="22"/>'
    + '<path class="fill" d="M166 92q-14 10 -12 30q2 14 -6 22l8 5q12 -10 9 -27q-2 -14 11 -22z"/><path class="paper" d="M172 102q-8 4 -14 2q6 -6 12 -6z"/><circle class="dot" cx="178" cy="78" r="2.4"/>'
    + '<path class="ink" d="M120 120V160M156 120V160M192 120V160M228 120V160M264 120V160M300 120V160M110 128H320M110 146H320"/>'
    + kid(62, 160, 1, { hair: 'long', arms: 'M-12 -42l-10 18M12 -42l22 -16' }));
  S.scene('pst-swing', ground(10, 330, 160)
    + '<rect class="fill" x="30" y="96" width="12" height="64" rx="2"/><circle class="dye" cx="36" cy="78" r="30"/><circle class="kin" cx="100" cy="30" r="12"/>'
    + '<path class="pst-frame" d="M128 160L152 36L176 160M266 160L290 36L314 160M152 36H290"/>'
    + '<path class="ink" d="M205 37V116M235 37V116"/>'
    + kid(220, 132, 1, { hair: 'long', arms: 'M-12 -42l-3 -12M12 -42l3 -12', legs: 'M-7 -16l16 0l3 16M7 -16l16 0l3 16' })
    + '<rect class="dye" x="196" y="114" width="48" height="6" rx="2"/>');
  S.scene('pst-beach', '<rect class="soft" x="10" y="56" width="320" height="50" rx="4"/><circle class="kin" cx="300" cy="28" r="15"/>'
    + '<path class="ink" d="M20 72q15 -7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0M20 94q15 -7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".45"/>'
    + `<g transform="translate(84 86) scale(1.1)"><path class="ink" d="M-12 6l-14 -20M12 6l14 -20"/>${head(0, -6, {})}</g>`
    + '<path class="soft" d="M54 92q15 -6 30 0t30 0v14h-60z"/>'
    + ground(10, 330, 158)
    + kid(136, 158, 1, { hair: 'long', arms: 'M-12 -42l-12 18M12 -42l14 14' }) + '<path class="ink" d="M150 114l8 26"/><path class="dye" d="M154 138l8 -2l3 10l-8 2z"/>'
    + '<path class="paper" d="M196 158V126h10v-8h8v8h12v-12h8v-8h8v8h8v12h12v-8h8v8h10V158Z"/><path class="ink" d="M238 106V90"/><path class="dye" d="M238 90l13 5l-13 5z"/>'
    + '<path class="dye" d="M290 136h26l-4 22h-18z"/><path class="ink" d="M290 136q13 -16 26 0"/>');

  window.Studio.topic({
    id: 'e-past', subject: 'english', title: 'Yesterday and today',
    unit: 'Grammar',
    blurb: 'Use time words to tell what already happened, and spell the past: ed, d, a double letter, ied or a new word. Then keep a whole story in the past.',
    badge: { name: 'Yesterday teller', glyph: 'week' },
    lessons: [
      {
        id: 'happened', title: 'What already happened', mins: 5,
        goal: 'Use time words to tell what already happened, and choose the past.',
        screens: [
          { type: 'choice', fig: pic('pst-ball', 'On the left, yesterday: Nas kicks a ball in the sun. On the right, today: Nas kicks a ball under a cloud.'),
            text: 'Nas plays football every day. Look at yesterday and today.',
            ask: '“Yesterday Nas … the ball.” Which word fits?', options: ['kicked', 'kicks', 'kick'], answer: 0, cols: true,
            wrong: { 1: '“Kicks” tells about today. Look at the side of the picture that says yesterday.', 2: 'Read it out loud: “Yesterday Nas kick the ball.” Listen to the end of kick. Does it tell us it is over?' },
            hint: 'Yesterday is over. How does the word show that?',
            why: '“Yesterday Nas kicked the ball.” Yesterday is over, so kick takes ed.' },
          { type: 'say', title: 'Time words',
            text: [`Yesterday is a ${term('time word')}. It tells you when.`, `It tells you the kicking is over, so we use the ${term('past tense')}: kicked.`],
            fig: story(`Today Nas ${hl('kicks')} the ball.`, `Yesterday Nas ${hl('kicked')} the ball.`) },
          { type: 'sort', ask: 'Is it already over, or not?', bins: ['Already over', 'Not over'],
            items: [['yesterday', 0], ['last week', 0], ['just now', 0], ['right now', 1], ['tomorrow', 1], ['next week', 1]],
            hint: 'Has it happened already?',
            why: 'Yesterday, last week and just now are already over. Right now is still going on, and tomorrow and next week have not come yet.' },
          { type: 'widget', ask: 'Tap the time word.',
            widget: { type: 'mark', text: 'Ravi helped his grandma yesterday.', answers: [4], what: 'time word', whats: 'time words',
              notes: { helped: '“helped” is a doing word. Which word tells when?', grandma: '“grandma” names a person. Which word tells when?', Ravi: '“Ravi” is a name. Which word tells when?' } },
            hint: 'Which word tells you when it happened?',
            why: '“Yesterday” tells when. A time word can come at the end too. It is over, so the doing word is in the past: helped.' },
          { type: 'choice', text: 'It is after lunch. Mei tells Dad about her morning.',
            ask: '“This morning I … my teeth.” Which one fits?', options: ['brushed', 'brush', 'will brush'], answer: 0, cols: true,
            wrong: { 1: 'Read it out loud: “This morning I brush my teeth.” It is after lunch now. Is the morning still going on?', 2: '“Will brush” is for later. It is after lunch now. Is the morning still to come?' },
            hint: 'It is after lunch. Is the morning still going on?',
            why: '“This morning I brushed my teeth.” This morning is today, but it is already over, so we use the past.' },
          { type: 'fill', template: 'Every day Dad {0} rice. Yesterday he {1} noodles.', bank: ['cooks', 'cooked', 'cook'], answers: ['cooks', 'cooked'],
            ask: 'Fill in both gaps.',
            wrong: { cooked: '“cooked” tells about the past. Look at the time word before the marked gap.', cooks: '“cooks” is for now or every day. Look at the time word before the marked gap.', cook: 'Read the sentence with “cook” out loud. Does it sound right?' },
            hint: 'Look at the time word at the start of each sentence.',
            why: '“Every day Dad cooks rice. Yesterday he cooked noodles.” Every day, so cooks. Yesterday is over, so cooked.' },
          { type: 'widget', ask: 'Tap the doing words that tell what already happened.',
            widget: { type: 'mark', text: 'Yesterday Mei jumped and laughed, but today she rests.', answers: [2, 4], what: 'doing word that tells what already happened', whats: 'doing words that tell what already happened',
              notes: { rests: '“rests” is about today. Which doing words tell what already happened?', Yesterday: '“Yesterday” is a time word. Which doing words go with it?', today: '“today” is a time word. Which doing words go with yesterday?', Mei: '“Mei” is a name. Which doing words tell what she did?' } },
            hint: 'Find the doing words first. Which ones go with yesterday?',
            why: 'Jumped and laughed go with yesterday, so they are in the past. Rests goes with today.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['Last', 'week', 'we', 'visited', 'the', 'zoo', '.'], extra: ['visit'],
              wrong: { visit: '“visit” does not tell us it is over. Look at the time words at the start.' } },
            why: '“Last week we visited the zoo.” Last week is over, so visit takes ed.' },
          { type: 'write', fig: pic('kite', 'A girl flies a kite on a sunny day.'), starter: 'Yesterday the girl',
            ask: 'Finish the sentence about the picture. Use the past of play.', need: ['played'], needMsg: 'Use the past of play. Yesterday is over.', min: 2,
            short: 'Add a few more words. What did she play with?',
            example: 'Yesterday the girl played with her kite.',
            hint: 'Say what the girl did with her kite. Yesterday is over.',
            why: 'Played tells us it is already over.' },
        ],
        takeaways: ['Time words tell you when: yesterday, last week, this morning, just now.', 'When the time word says it is over, use the past: kicked.', 'This morning is today, but once it is over, use the past too.'],
        say: { prompt: 'In your own words: how do you know when to use the past?', ref: 'Look at the time word. If it says it is already over, like yesterday or last week, use the past.' },
      },
      {
        id: 'ed', title: 'Adding ed', mins: 5,
        goal: 'Spell the past with ed: add ed, add d after an e, double the last letter, or change y to ied.',
        screens: [
          { type: 'widget', text: 'This is a word card. Today it says walk.', ask: 'Tap a button to make the past of walk.',
            widget: { type: 'pst-card', word: 'walk' },
            hint: 'Say “Yesterday I …” with walk. What do you hear at the end?',
            why: 'Walk becomes walked. Most doing words just add ed.' },
          { type: 'choice', fig: pairs(['bake', 'smile', 'dance'], true), text: 'Bake, smile and dance all end in e. Look at their past.',
            ask: 'What is added to bake?', options: ['d', 'ed'], answer: 0, cols: true,
            wrong: { 1: 'Look at baked. If we added ed, there would be two e’s together. Are there?' },
            hint: 'Count the e’s at the end of baked.',
            why: 'Bake already ends in e, so we just add d: baked, smiled, danced.' },
          { type: 'say', title: 'Add ed, or just d',
            text: ['Most doing words add ed for the past: walk, walked.', 'If the word ends in e, just add d: bake, baked.'],
            fig: ways(['ed', 'd']) },
          { type: 'widget', fig: pic('pst-bake', 'On the left, yesterday: Nas mixes a cake in a bowl. On the right, today: Nas eats a slice of the cake.'),
            text: '“Yesterday Nas … a cake. Today she eats it.”', ask: 'Make the past of bake.',
            widget: { type: 'pst-card', word: 'bake' },
            hint: 'Bake ends in e. How much do you need to add?',
            why: 'Bake becomes baked. It already ends in e, so we just add d.' },
          { type: 'choice', fig: pic('pst-hop', 'Mei hops on one leg along a hopscotch.'), text: '“Yesterday Mei … on one leg.”',
            ask: 'Which word fits?', options: ['hopped', 'hoped'], answer: 0, cols: true,
            wrong: { 1: '“Hoped” is a different word. It is the past of hope, like “I hoped for a sunny day.”' },
            hint: 'Hop has a short o sound and ends in one p. Look at what happens to the p before ed.',
            why: '“Yesterday Mei hopped on one leg.” Hop has one short o and one last letter, so the p is doubled, just like the n in running.' },
          { type: 'choice', fig: pic('pst-cry', 'A baby cries in a cot at night, with tears on its face.'), text: '“Last night the baby … for a long time.”',
            ask: 'Which word fits?', options: ['cried', 'cryed', 'cry'], answer: 0, cols: true,
            wrong: { 1: '“Cryed” keeps the y just as it is. Words like cry, try and dry do something to their y first.', 2: '“Cry” does not tell us it is over. Last night is already over.' },
            hint: 'Look at the end of each word. What has happened to the y?',
            why: '“Last night the baby cried.” The y in cry changes to i, then ed goes on: cried.' },
          { type: 'say', title: 'Double it, or change the y',
            text: ['Hop and stop double the last letter.', 'Cry changes y to i, then adds ed. Play keeps its y.'],
            fig: ways(['dbl', 'ied', 'ay']) },
          { type: 'sort', ask: 'Does the spelling change before ed?', bins: ['Spelling changes', 'Just add ed'],
            items: [['hop', 0], ['cry', 0], ['clap', 0], ['play', 1], ['jump', 1], ['cook', 1]],
            hint: 'Say each word. Is it like hop, like cry, or like walk?',
            why: 'Hop and clap double the last letter: hopped, clapped. Cry changes its y: cried. Play, jump and cook just add ed: played, jumped, cooked.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['Yesterday', 'Grandpa', 'carried', 'my', 'bag', '.'], extra: ['carryed'],
              wrong: { carryed: '“carryed” keeps the y. Carry ends like cry. What happens to its y?' } },
            why: '“Yesterday Grandpa carried my bag.” Carry ends like cry, so the y changes to i, then ed goes on.' },
        ],
        takeaways: ['Most doing words add ed: walk, walked. Words that end in e add d: bake, baked.', 'Short words like hop and stop double the last letter: hopped, stopped.', 'Cry changes y to ied: cried. Play keeps its y: played.'],
        say: { prompt: 'In your own words: how do you write the past of hop, and of cry?', ref: 'Hop doubles its p, then adds ed: hopped. Cry changes the y to i, then adds ed: cried.' },
      },
      {
        id: 'new', title: 'Words that change', mins: 5,
        goal: 'Use the special past words that do not take ed: went, ate, saw, came, took and more.',
        screens: [
          { type: 'widget', fig: pic('pst-zoo', 'Nas stands by a fence at the zoo and points at an elephant.'),
            text: '“Today I go to the zoo. Yesterday I … to the zoo.”', ask: 'Make the past of go.',
            widget: { type: 'pst-card', word: 'go' },
            hint: 'Say the sentence out loud with your word. Does it sound right?',
            why: 'Go becomes went. Go does not take ed. It changes into a new word.' },
          { type: 'say', title: 'Words that change',
            text: ['Some doing words do not take ed at all.', `They change into a new word for the past. They are ${term('special past words')}.`],
            fig: pairs(['go', 'eat', 'see', 'run']) },
          { type: 'choice', fig: pic('pst-zoo', 'Nas stands by a fence at the zoo and points at an elephant.'), text: '“At the zoo, Nas … an elephant.”',
            ask: 'Which word fits?', options: ['saw', 'seed', 'sees'], answer: 0, cols: true,
            wrong: { 1: '“Seed” adds d to see. See is a special word, and a seed is what a plant grows from.', 2: '“Sees” is for now. The trip to the zoo is over.' },
            hint: 'See is a special word. Say “Last night I … the moon.”',
            why: '“At the zoo, Nas saw an elephant.” See changes into a new word: saw.' },
          { type: 'sort', ask: 'Does it add ed, or change to a new word?', bins: ['Adds ed', 'A new word'],
            items: [['play', 0], ['eat', 1], ['jump', 0], ['run', 1], ['come', 1], ['cook', 0]],
            hint: 'Say “Yesterday I …” with each word.',
            why: 'Play, jump and cook add ed: played, jumped, cooked. Eat, run and come change: ate, ran, came.' },
          { type: 'choice', fig: pairs(['sit', 'swim', 'run'], true), text: 'Look at these special past words.',
            ask: 'What changes?', options: ['One letter changes to a.', 'The word adds ed.', 'The last letter is written twice.'], answer: 0,
            wrong: { 1: 'Look at sat. Can you see ed at the end?', 2: 'Count the letters in sit and in sat. Is a letter written twice?' },
            hint: 'Look at sit and sat. Which letter is different?',
            why: 'Sit, sat; swim, swam; run, ran. One letter changes to a. Come, came and give, gave work like this too.' },
          { type: 'widget', fig: pic('swim', 'A child swims in a pool on a sunny day.'), text: '“Last Saturday, Ravi … in the pool.”', ask: 'Make the past of swim.',
            widget: { type: 'pst-card', word: 'swim' },
            hint: 'Say the sentence out loud with your word. Does it sound right?',
            why: 'Swim becomes swam. One letter changes, like sit and sat. We never say swimmed.' },
          { type: 'fill', template: 'Last night Dad {0} a pizza, and we {1} every slice.', bank: ['made', 'ate', 'maked', 'eated'], answers: ['made', 'ate'],
            ask: 'Fill in both gaps.',
            wrong: { maked: '“Maked” adds d to make. Make is a special word.', eated: '“Eated” adds ed to eat. Eat is a special word.', made: '“made” is the past of make. Read the sentence with it in that gap. Does it make sense?', ate: '“ate” is the past of eat. Read the sentence with it in that gap. Does it make sense?' },
            hint: 'Make and eat are both special words. Which words are their past?',
            why: '“Last night Dad made a pizza, and we ate every slice.” Make and eat are special: made, ate.' },
          { type: 'widget', ask: 'One doing word is not right. Tap it.',
            widget: { type: 'mark', text: 'Yesterday Grandma comed to our house and gave me a hug.', answers: [2], what: 'mistake', whats: 'mistakes',
              notes: { gave: '“gave” is the past of give. It is already right.', Yesterday: '“Yesterday” is a time word. Look at the doing words.', Grandma: '“Grandma” is a person. Look at the doing words.', house: '“house” names a place. Look at the doing words.', hug: '“hug” names a thing here. Look at the doing words.' } },
            hint: 'Find the two doing words. Which one sounds wrong?',
            why: '“Comed” should be “came”. Come is a special word: come, came, just like give, gave.' },
          { type: 'write', starter: 'This morning I', ask: 'What did you have for breakfast? Finish the sentence with the past of have or eat.',
            need: [['had', 'ate']], needMsg: 'Use the past of have or eat. Both are special words.', min: 2,
            short: 'Add a few more words. What was your breakfast?',
            example: 'This morning I had bread and milk.',
            hint: 'Have and eat both change into new words. This morning is over.',
            why: 'Had and ate are the special past of have and eat. This morning is over, so we use the past.' },
        ],
        takeaways: ['Some doing words change into a new word for the past: go, went; see, saw.', 'Never add ed to them: not goed, eated or runned.', 'Some change one letter to a: sit, sat; swim, swam; run, ran.'],
        say: { prompt: 'In your own words: what is a special past word? Give two.', ref: 'A special past word does not add ed. It changes into a new word, like go becomes went and eat becomes ate.' },
      },
      {
        id: 'story', title: 'Keeping it in the past', mins: 5,
        goal: 'Keep a whole story in the past, and use did with the doing word as it is.',
        screens: [
          { type: 'choice', fig: pic('pst-swing', 'Nas sits on a swing in the park, next to a tree.'), text: 'Nas tells her teacher about yesterday.',
            ask: 'Which one stays in the past all the way?',
            options: ['Yesterday I went to the park. I played on the swing.', 'Yesterday I went to the park. I play on the swing.', 'Yesterday I go to the park. I played on the swing.'], answer: 0,
            wrong: { 1: 'Read the second sentence. Does “play” tell us it is over?', 2: 'Read the first sentence. Does “go” fit with yesterday?' },
            hint: 'Check every doing word. Does each one fit with yesterday?',
            why: 'Went and played are both in the past. The whole story happened yesterday, so every doing word stays in the past.' },
          { type: 'say', title: 'Keep it in the past',
            text: ['When you tell what happened, every doing word stays in the past.', 'One time word at the start is enough for the whole story.'],
            fig: story(`Yesterday I ${hl('went')} to the park.`, `I ${hl('played')} on the swing.`, `Then I ${hl('had')} an ice cream.`) },
          { type: 'widget', fig: pic('pst-beach', 'At the beach, one child swims in the sea and another stands on the sand next to a sandcastle and a bucket.'), text: 'Ravi wrote this about his Sunday.',
            ask: 'One doing word slips out of the past. Tap it.',
            widget: { type: 'mark', text: 'Last Sunday we went to the beach. We play in the sand and made a sandcastle.', answers: [8], what: 'word that needs fixing', whats: 'words that need fixing',
              notes: { went: '“went” is the past of go. It is already right.', made: '“made” is the past of make. It is already right.', Sunday: '“Sunday” is a day. Look for a doing word.', beach: '“beach” names a place. Look for a doing word.', sand: '“sand” names a thing. Look for a doing word.', sandcastle: '“sandcastle” names a thing. Look for a doing word.' } },
            hint: 'Find the three doing words. Which one is not in the past?',
            why: '“Play” should be “played”. The trip was last Sunday, so every doing word stays in the past: went, played, made.' },
          { type: 'fill', template: 'This morning I {0} up early. I {1} my bag and ran to the bus.', bank: ['got', 'took', 'get', 'take'], answers: ['got', 'took'],
            ask: 'Fill in both gaps. Keep the story in the past.',
            wrong: { get: '“get” is for now or every day. This morning is already over.', take: '“take” is for now or every day. The story is about this morning.', got: '“got” is the past of get. Read the sentence with it in that gap. Does it make sense?', took: '“took” is the past of take. Read the sentence with it in that gap. Does it make sense?' },
            hint: 'Look at ran. The whole story is in the past.',
            why: '“This morning I got up early. I took my bag and ran to the bus.” Got, took and ran are all in the past.' },
          { type: 'choice', text: 'Dad asks Mei about the party.', ask: 'Which question is right?',
            options: ['Did you play games?', 'Did you played games?'], answer: 0,
            wrong: { 1: '“Did” already shows the past. Read both questions out loud. Which one sounds right?' },
            hint: 'Read both questions out loud.',
            why: '“Did you play games?” Did already shows the past, so the doing word after it stays as it is.' },
          { type: 'say', title: 'After did',
            text: [`${term('Did')} is the past of do. It shows the past all by itself.`, 'So the doing word after did stays as it is.'],
            fig: story(`Did you ${hl('play')}?`, `Did Mei ${hl('go')}?`, `Did he ${hl('eat')}?`) },
          { type: 'widget', ask: 'Make the question. One tile does not belong.',
            widget: { type: 'build', words: ['Did', 'Ali', 'eat', 'his', 'lunch', '?'], extra: ['ate'],
              wrong: { ate: '“ate” shows the past, and so does “Did”. The question needs it only once.' } },
            why: '“Did Ali eat his lunch?” Did shows the past, so eat stays as it is.' },
          { type: 'choice', text: 'Mei comes back from the canteen.', ask: '“Just now I … a bun.” Which word fits?',
            options: ['ate', 'eat', 'eated'], answer: 0, cols: true,
            wrong: { 1: '“Eat” is for now or every day. “Just now” means a little while ago.', 2: '“Eated” adds ed to eat. Eat is a special word.' },
            hint: 'Just now means a little while ago. Is it over?',
            why: '“Just now I ate a bun.” Just now means a little while ago, so it is over. Eat becomes ate.' },
          { type: 'write', fig: pic('pst-beach', 'At the beach, one child swims in the sea and another stands on the sand next to a sandcastle and a bucket.'),
            text: 'Nas is writing: “Last Saturday we went to the beach. We made a sandcastle.”', starter: 'Then we',
            ask: 'Finish her next sentence with the past of swim.', need: ['swam'], needMsg: 'Use the past of swim. It is a special word.', min: 2,
            short: 'Add a few more words. Where did you swim?',
            example: 'Then we swam in the sea.',
            hint: 'Swim is a special word. Think of sit and sat.',
            why: 'Swam is the past of swim. The story stays in the past all the way.' },
        ],
        takeaways: ['When you tell what happened, keep every doing word in the past.', 'One time word at the start is enough for the whole story.', 'After did, the doing word stays as it is: Did you play?'],
        say: { prompt: 'In your own words: what is wrong with “Yesterday I go to the park”?', ref: 'Yesterday is over, so the doing word must be in the past: Yesterday I went to the park.' },
      },
    ],
    keyIdeas: [
      { id: 'when', text: '<b>Time words</b> tell you when: yesterday, last week, this morning, just now. When they say it is already over, use the past.', say: 'How do time words help you choose the past?' },
      { id: 'ed', text: 'Most doing words <b>add ed</b> for the past: walk, walked. If the word ends in e, just <b>add d</b>: bake, baked.', say: 'How do you write the past of walk, and of bake?', fig: ways(['ed', 'd']) },
      { id: 'change', text: 'Hop and stop <b>double</b> the last letter: hopped, stopped. Cry <b>changes y to ied</b>: cried. Play keeps its y: played.', say: 'How do you write the past of hop, and of cry?', fig: ways(['dbl', 'ied', 'ay']) },
      { id: 'new', text: 'Some doing words change into a <b>new word</b>: go, went; eat, ate; see, saw; come, came; take, took. Never goed or eated.', say: 'What is the past of go, and of eat?' },
      { id: 'keep', text: 'When you tell what happened, <b>keep every doing word in the past</b>: Yesterday I went to the park and played on the swing.', say: 'What is wrong with “Yesterday I go to the park”?' },
      { id: 'did', text: 'After <b>did</b>, the doing word stays as it is: Did you play? Not “Did you played?”', say: 'Why do we say “Did you play?” and not “Did you played?”' },
    ],
    glossary: [
      { term: 'past tense', def: 'The way a doing word tells what already happened. Yesterday I played.' },
      { term: 'time words', def: 'Words that tell when, like yesterday, last week, this morning and just now.' },
      { term: 'doing word', def: 'A word that tells what someone does, like run or play. Also called a verb.' },
      { term: 'double', def: 'Write a letter twice. Hop doubles its p: hopped.' },
      { term: 'special past words', def: 'Doing words that change into a new word for the past: go, went; eat, ate.' },
      { term: 'did', def: 'The past of do. After did, the doing word stays as it is: Did you play?' },
    ],
    quiz: [
      { type: 'choice', lesson: 'happened', ask: '“Last week Mei … her grandma.” Which word fits?', options: ['visited', 'visits', 'visit'], answer: 0, cols: true,
        why: '“Last week Mei visited her grandma.” Last week is over, so visit takes ed.' },
      { type: 'widget', lesson: 'happened', ask: 'Tap the doing word that tells what already happened.',
        widget: { type: 'mark', text: 'Today Ali reads, but yesterday he painted.', answers: [6], what: 'doing word that tells what already happened', whats: 'doing words that tell what already happened',
          notes: { reads: '“reads” is about today.', Today: '“Today” is a time word.', yesterday: '“yesterday” is a time word.' } },
        why: 'Painted goes with yesterday, so it is in the past. Reads goes with today.' },
      { type: 'choice', lesson: 'ed', ask: '“Yesterday the bus … at our gate.” Which word fits?', options: ['stopped', 'stoped', 'stops'], answer: 0, cols: true,
        why: '“Yesterday the bus stopped at our gate.” Stop has one short o and one last letter, so the p is doubled.' },
      { type: 'widget', lesson: 'ed', ask: 'Use the word card. Make the past of cry.', widget: { type: 'pst-card', word: 'cry' },
        why: 'Cry becomes cried. The y changes to i, then ed goes on.' },
      { type: 'choice', lesson: 'new', ask: '“Yesterday Ravi … to the library.” Which word fits?', options: ['went', 'goed', 'goes'], answer: 0, cols: true,
        why: '“Yesterday Ravi went to the library.” Go is a special word. Its past is went.' },
      { type: 'fill', lesson: 'new', ask: 'Which word fits?', template: 'Last Sunday Dad {0} us to the zoo.', bank: ['took', 'taked', 'takes'], answers: ['took'],
        why: '“Last Sunday Dad took us to the zoo.” Take is a special word. Its past is took.' },
      { type: 'choice', lesson: 'story', ask: 'Which sentence stays in the past all the way?',
        options: ['Yesterday I went to the shop and got a book.', 'Yesterday I went to the shop and get a book.', 'Yesterday I go to the shop and got a book.'], answer: 0,
        why: 'Went and got are both in the past, so the whole sentence fits with yesterday.' },
      { type: 'choice', lesson: 'story', ask: 'Which question is right?', options: ['Did you eat your lunch?', 'Did you ate your lunch?', 'Did you eated your lunch?'], answer: 0,
        why: '“Did you eat your lunch?” Did already shows the past, so the doing word after it stays as it is: eat.' },
    ],
    explain: [
      { q: 'Mei wrote: “Yesterday I goed to the park and runned to the swing.” What needs fixing? Tell me why.',
        points: ['Goed should be went, and runned should be ran.', 'Go and run are special doing words. They do not add ed.', 'They change into new words for the past.'],
        model: 'It should be “Yesterday I went to the park and ran to the swing.” Go and run are special doing words. They do not add ed; they change into new words for the past: went and ran.' },
      { q: 'Ben wrote: “The frog hoped onto the rock.” What needs fixing? Tell me why.',
        points: ['It should be hopped, with two p’s.', 'Hop has one short o and one last letter, so the p is doubled before ed.', 'Hoped, with one p, is the past of hope, a different word.'],
        model: 'It should be “The frog hopped onto the rock.” Hop has one short o and one last letter, so we double the p before ed. Hoped, with one p, is the past of hope.' },
    ],
    simulate: [
      { title: 'Word card', intro: 'Choose a word, then tap a button to make its past.',
        widget: { type: 'pst-card', words: ['walk', 'play', 'bake', 'smile', 'hop', 'stop', 'cry', 'try', 'go', 'eat', 'swim', 'sit'] },
        prompts: ['Try hop with Add ed. What word does that make?', 'Try play, then cry. Which one changes its y?', 'Try go with every button. Which one works?'] },
      { title: 'Which word?', intro: 'Choose the word that fits the time word.',
        screens: [
          { type: 'choice', ask: '“Last night the dog … at the moon.” Which word fits?', options: ['barked', 'barks'], answer: 0, cols: true, why: 'Last night is over, so bark takes ed: barked.' },
          { type: 'choice', ask: '“Yesterday we … a board game.” Which word is spelt right?', options: ['played', 'plaied'], answer: 0, cols: true, why: 'Play ends in ay, so it keeps its y: played.' },
          { type: 'choice', ask: '“This morning Mum … me a new book.” Which word fits?', options: ['gave', 'gived'], answer: 0, cols: true, why: 'Give is a special word. Its past is gave.' },
          { type: 'choice', ask: '“Did you … the rainbow?” Which word fits?', options: ['see', 'saw'], answer: 0, cols: true, why: 'After did, the doing word stays as it is: Did you see the rainbow?' },
          { type: 'choice', ask: '“Just now Ali … his hands.” Which word fits?', options: ['washed', 'washes'], answer: 0, cols: true, why: 'Just now means a little while ago, so it is over: washed.' },
          { type: 'choice', ask: '“Last week I … a letter to Grandpa.” Which word fits?', options: ['wrote', 'writed'], answer: 0, cols: true, why: 'Write is a special word. Its past is wrote.' },
        ] },
      { title: 'Spot the slip', intro: 'Each story has one doing word that is not in the past. Find it.',
        screens: [
          { type: 'widget', ask: 'Tap the doing word that is not in the past.', widget: { type: 'mark', text: 'Yesterday I went to school. I sit with Mei at lunch.', answers: [6], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Sit should be sat: “I sat with Mei at lunch.”' },
          { type: 'widget', ask: 'Tap the doing word that is not in the past.', widget: { type: 'mark', text: 'Last night Dad cooked dinner and we eat it all.', answers: [7], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Eat should be ate: “we ate it all.”' },
          { type: 'widget', ask: 'Tap the doing word that is not in the past.', widget: { type: 'mark', text: 'This morning the baby cried and Mum hug her.', answers: [7], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Hug should be hugged. Hug doubles its g, like hop and hopped.' },
          { type: 'widget', ask: 'Tap the doing word that is not in the past.', widget: { type: 'mark', text: 'Last week we visit the zoo and saw a lion.', answers: [3], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Visit should be visited: “Last week we visited the zoo.”' },
        ] },
    ],
  });
})();
