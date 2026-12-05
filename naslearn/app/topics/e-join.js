/* NasLearn · English · Joining words (Primary 2 grammar and sentence combining)
   Joining words (conjunctions): and adds one more (two naming words, or two
   sentences); but joins two ideas that are different, often with a surprise;
   because gives the reason, and the reason comes after it; or gives a choice;
   so tells what happened as a result. Joining two sentences into one: the
   full stop in the middle goes, the next capital letter becomes small (I and
   names keep theirs), and the joining word goes in between.
   The mistakes it targets: and for everything; but where nothing is
   different; because joined to the wrong half ("It was raining because I
   wore a raincoat"); keeping the full stop or the capital in the middle; a
   reason left on its own ("Because the bus was slow.").
   Joined sentences are written without a comma before the joining word.
   Topic scenes (prefix jon): a fruit bowl, a race, going out in the rain,
   a dropped ice cream, a raincoat, bedtime, tea or milk, a hot day.
   Topic CSS: jon-jf (two sentences into one, as a figure), jon-name, jon-tag,
   jon-q, jon-z, jon-skin, jon-tear, jon-ray.
   One widget of its own, registered here:
     jon-join  two sentences on one line: tap the full stop to take it away,
               tap the next word to change its capital, and choose a joining
               word for the gap. Marks itself in a lesson or a practice set. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const DOWN = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3v14M4.5 11.5L10 17l5.5-5.5"/></svg>';
  /** Two sentences above, the one joined sentence below. */
  const joinFig = (a, b, one) => box(`<div class="jon-jf"><div class="jon-jf-two"><span>${a}</span><span>${b}</span></div><div class="jon-jf-arrow">${DOWN}</div><div class="jon-jf-one">${one}</div></div>`);
  const gone = (t) => `<span class="jon-x">${t}</span>`;
  const lo = (t) => `<span class="jon-lo">${t}</span>`;

  S.css('e-join', `
.pic-svg .jon-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .jon-tag{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .jon-q{font:700 26px var(--text);fill:var(--subj)}
.pic-svg .jon-z{font:700 17px var(--text);fill:var(--ink3)}
.pic-svg .jon-skin{fill:var(--paper)}
.pic-svg .jon-tear{fill:var(--subj)}
.pic-svg .jon-ray{fill:none;stroke:var(--kin);stroke-width:3;stroke-linecap:round}
.jon-jf{display:grid;gap:8px;justify-items:center;width:100%}
.jon-jf-two{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.jon-jf-two>span{font-size:20px;line-height:1.35;padding:8px 12px;border:1.5px solid var(--line2);border-radius:10px;background:var(--bg2)}
.jon-jf-arrow{color:var(--ink3);width:26px;height:26px}
.jon-jf-arrow svg{width:100%;height:100%}
.jon-jf-one{font-size:22px;line-height:1.5;text-align:center;padding:10px 14px;border:1.5px solid var(--subj);border-radius:12px;background:var(--soft)}
.jon-jf .hl{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj);padding:0 2px}
.jon-x{color:var(--shu);font-weight:700;box-shadow:0 0 0 2px var(--shu);border-radius:999px;padding:0 5px;margin:0 2px}
.jon-lo{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
.jon{display:grid;gap:14px;width:100%}
.jon-head{font:700 14px var(--text);color:var(--ink3)}
.jon-line{font-size:24px;line-height:2.45;margin:0}
.jon-nb{white-space:nowrap}
.jon-dot,.jon-cap,.jon-gap{appearance:none;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;min-height:46px;font:inherit;line-height:1.2;color:var(--ink);cursor:pointer;touch-action:manipulation}
.jon-dot{min-width:46px;padding:0 0 10px;margin:0 2px;align-items:flex-end;font-size:34px;font-weight:700;border:1.5px solid var(--line2);border-radius:10px;background:var(--paper)}
.jon-dot.gone{border:1.5px dashed var(--line);background:transparent;color:var(--ink3)}
.jon-dot.gone span{opacity:.3}
.jon-cap{padding:0 8px;background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px}
.jon-cap:hover,.jon-dot:hover{background:var(--bg2)}
.jon-gap{min-width:78px;padding:0 12px;margin:0 2px;border:2px dashed var(--subj);border-radius:10px;background:var(--paper);font-weight:700;color:var(--subj)}
.jon-gap.set{border-style:solid;background:var(--soft)}
.jon-dot.wrong,.jon-gap.wrong{border:2px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.jon-cap.wrong{border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.jon-gap.right{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.jon-cap.right{border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.jon-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.jon-chip{appearance:none;font:400 21px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:64px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.jon-chip:active{transform:translateY(2px)}
.jon-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.jon-note{min-height:1.5em;font-size:17px;line-height:1.4;color:var(--ink2);text-align:center}
.jon.lock button{pointer-events:none}
.jon.lock .jon-words{opacity:.6}
@media (prefers-reduced-motion: reduce){.jon-chip{transition:none}}
`);

  /* ---------- jon-join: two sentences into one ----------
     cfg: a: 'The bell rang' (the first sentence, without its full stop)
          b: 'We went out to play' (the second sentence as written, capital and all, no end mark)
          end: the end mark (default '.')
          words: the joining word chips (default and, but, because, or, so)
          want: the joining word that fits
          keep: true when the first word of b keeps its capital in the middle (a name);
                taken as true when that word is I
          wrong: { word: 'why this word does not fit' }, capMsg
     Tap the full stop to take it away (or put it back), tap the first word of the second
     sentence to change its capital, tap a chip to fill the gap, tap the gap to empty it.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('jon-join', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free && !cfg.free;
    const WORDS = cfg.words || ['and', 'but', 'because', 'or', 'so'];
    const end = cfg.end || '.';
    const aw = cfg.a.split(' '), last = aw.pop();
    const bw = cfg.b.split(' '), first = bw.shift();
    const keep = cfg.keep != null ? !!cfg.keep : first === 'I';
    const lower = first.charAt(0).toLowerCase() + first.slice(1);
    let dot = true, cap = true, w = null, marks = {}, bad = {}, locked = false;
    const root = el('div', 'jon');
    root.innerHTML = `<div class="jon-head">Two sentences into one</div><p class="jon-line"></p>
      <div class="jon-words" role="group" aria-label="Joining words">${WORDS.map((x) => `<button type="button" class="jon-chip" data-w="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>
      <div class="jon-note" aria-live="polite"></div>`;
    host.appendChild(root);
    const lineEl = root.querySelector('.jon-line'), note = root.querySelector('.jon-note');
    const chips = [...root.querySelectorAll('.jon-chip')];
    const capWord = () => (cap ? first : lower);
    const rest = bw.length ? ' ' + bw.join(' ') : '';
    const plain = () => `${cfg.a}${dot ? '.' : ''} ${w || '…'} ${capWord()}${rest}${end}`;
    const m = (k) => (marks[k] ? ' ' + marks[k] : '');
    const START = 'You can tap the full stop, and the word after the gap. Choose a joining word for the gap.';

    function paint() {
      lineEl.innerHTML = `${aw.length ? esc(aw.join(' ')) + ' ' : ''}<span class="jon-nb">${esc(last)}<button type="button" class="jon-dot${dot ? '' : ' gone'}${m('dot')}" data-x="dot" aria-label="${dot ? 'Full stop. Tap to take it away.' : 'No full stop here now. Tap to put it back.'}"><span aria-hidden="true">.</span></button></span>`
        + ` <button type="button" class="jon-gap${w ? ' set' : ''}${m('gap')}" data-x="gap" aria-label="${w ? `Joining word: ${esc(w)}. Tap to take it out.` : 'Gap for the joining word'}">${w ? esc(w) : ''}</button>`
        + ` <button type="button" class="jon-cap${m('cap')}" data-x="cap" aria-label="${esc(capWord())}. Tap to change its first letter.">${esc(capWord())}</button>${esc(rest)}${esc(end)}`;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.w === w)));
    }
    const tell = (t) => { note.textContent = t; };

    root.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
      const x = b.dataset.x;
      if (x === 'dot') { dot = !dot; tell(dot ? 'The full stop is back.' : 'The full stop is gone.'); }
      else if (x === 'cap') { const was = capWord(); cap = !cap; tell(`“${was}” is now “${capWord()}”.`); }
      else if (x === 'gap') { if (w) { tell(`“${w}” is out of the gap.`); w = null; } else tell('Choose a joining word from the row below.'); }
      else if (b.dataset.w) { w = b.dataset.w; tell(`You chose “${w}”. Read the sentence.`); if (S.pref('readAloud', false)) S.speak(plain()); }
      else return;
      marks = {}; S.sfx('tap'); paint();
      if (ctx.changed) ctx.changed();
      if (ev.detail === 0 && x) { const f = lineEl.querySelector(`[data-x="${x}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    // Enter on a word, a mark or a chip acts on that button, not on the lesson's Check button.
    root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    paint(); tell(START);

    return {
      speak: () => `Make one sentence from these two. ${cfg.a}. ${cfg.b}${end} The joining words are: ${WORDS.join(', ')}.`,
      ready: () => !marked || w != null,
      check() {
        if (!marked) return { ok: true };
        bad = { gap: w !== cfg.want, dot, cap: cap !== keep };
        if (!bad.gap && !bad.dot && !bad.cap) {
          marks = { gap: 'right', cap: 'right' }; paint(); tell(plain());
          return { ok: true };
        }
        marks = { gap: bad.gap ? 'wrong' : '', dot: bad.dot ? 'wrong' : '', cap: bad.cap ? 'wrong' : '' };
        paint();
        let msg;
        if (bad.gap) msg = (cfg.wrong && cfg.wrong[w]) || `Read the sentence out loud with “${w}”. Does it say what the two sentences mean?`;
        else if (bad.dot) msg = 'There is still a full stop in the middle. Can one sentence stop halfway?';
        else if (!keep) msg = `“${first}” is in the middle of the sentence now. Does it still need a capital letter?`;
        else if (first === 'I') msg = 'When you write about yourself, “I” is always a capital letter.';
        else msg = cfg.capMsg || `“${first}” is a name. Names keep their capital letter, even in the middle of a sentence.`;
        tell('The parts marked need another look.');
        return { ok: false, msg };
      },
      retry() {
        if (bad.gap) w = null;
        marks = {}; paint();
        tell('Try again. Look at the full stop, the capital letter and the joining word.');
      },
      reveal() {
        dot = false; cap = keep; w = cfg.want;
        marks = { gap: 'right', cap: 'right' }; paint(); tell(plain());
      },
      lock(on) { locked = !!on; root.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const FL = 150;
  const GR = `<line class="ground" x1="10" y1="${FL}" x2="330" y2="${FL}"/>`;
  const nm = (x, t) => `<text class="jon-name" x="${x}" y="168">${t}</text>`;
  /** A new face over S.PERSON at the same place and scale: 'sad' (a frown and tears) or 'sleep' (eyes shut). */
  const face = (x, k, kind) => `<g transform="translate(${x} ${FL}) scale(${k})">${kind === 'sad'
    ? '<path class="jon-skin" d="M-6 -59h12v7h-12z"/><path class="ink" d="M-4.5 -52.5q4.5 -4 9 0"/><path class="jon-tear" d="M-9 -59q-3.5 6 0 8.5q3.5 -2.5 0 -8.5z"/><path class="jon-tear" d="M9 -58q-3.5 6 0 8.5q3.5 -2.5 0 -8.5z"/>'
    : '<path class="jon-skin" d="M-7.5 -65h15v6h-15z"/><path class="ink" d="M-7 -62.5q2.5 2.2 5 0M2 -62.5q2.5 2.2 5 0"/>'}</g>`;
  const cloud = (x, y) => `<path class="soft" d="M${x} ${y}c0-12 12-19 24-16 6-10 22-12 30-2 13-3 25 7 22 18z"/>`;
  const drops = (list) => list.map(([x, y]) => `<path class="ink" d="M${x} ${y}l-3 9" opacity=".7"/>`).join('');
  /** An umbrella held in a hand at (hx, hy). */
  const umb = (hx, hy) => { const b = hy - 26; return `<path class="dye" d="M${hx - 36} ${b}a36 24 0 0 1 72 0q-9-6-18 0q-9-6-18 0q-9-6-18 0q-9-6-18 0z"/><path class="ink" d="M${hx} ${b}v26"/>`; };

  S.scene('jon-fruit', GR + P(105, FL, 1, { hair: 'long', armUp2: true })
    + '<circle class="dye" cx="220" cy="86" r="15"/><path class="ink" d="M220 71q1-6 7-9"/>'
    + '<path class="kin" d="M258 62c5 0 7 5 6 11c7 4 10 10 10 16c0 8-7 12-16 12s-16-4-16-12c0-6 3-12 10-16c-1-6 1-11 6-11z"/><path class="ink" d="M258 62l2-7"/>'
    + '<path class="fill" d="M192 100h92q-6 9-46 9t-46-9z"/>'
    + '<rect class="paper" x="166" y="109" width="144" height="9" rx="3"/><path class="ink" d="M178 118v32M298 118v32"/>'
    + nm(105, 'Mei'));
  S.scene('jon-race', GR + '<path class="ink" d="M304 150V58"/><path class="dye" d="M304 58l28 9-28 9z"/>'
    + P(118, FL, 1.12, { run: true }) + '<path class="ink" d="M70 92h-24M74 106h-16" opacity=".6"/>'
    + P(240, FL, 0.8, { run: true }) + '<path class="ink" d="M204 104h-18M208 116h-12" opacity=".6"/>'
    + nm(118, 'Jun') + nm(240, 'Ben'));
  S.scene('jon-rainout', cloud(12, 32) + cloud(252, 30) + drops([[34, 46], [62, 58], [28, 74], [172, 30], [182, 54], [168, 78], [286, 48], [312, 66], [282, 84], [300, 104], [46, 102]])
    + P(100, FL, 0.95, { armUp2: true }) + umb(122.8, 89.2)
    + P(205, FL, 0.95, { armUp2: true, hair: 'long' }) + umb(227.8, 89.2)
    + GR + '<ellipse class="soft" cx="292" cy="152" rx="30" ry="5"/>');
  S.scene('jon-cry', GR + P(120, FL, 1.15, { hair: 'long' }) + face(120, 1.15, 'sad')
    + '<path class="paper" d="M226 129l58 10-58 11z"/><path class="kin" d="M186 150c-3-13 8-21 20-17 6-9 23-9 26 4 9 1 12 7 9 13z"/><circle class="kin" cx="176" cy="145" r="4"/><circle class="kin" cx="252" cy="147" r="3"/>'
    + '<path class="ink" d="M196 116l-5-10M212 112v-11M228 116l5-10" opacity=".6"/>' + nm(120, 'Mei'));
  S.scene('jon-coat', cloud(16, 34) + cloud(250, 30) + drops([[40, 48], [70, 60], [30, 80], [120, 40], [110, 70], [230, 52], [222, 82], [292, 50], [316, 70], [300, 96], [60, 108]])
    + '<circle class="dye" cx="170" cy="87" r="17"/>' + P(170, FL, 1)
    + '<path class="dye" d="M157 103h26l6 37h-38z"/><path class="ink" d="M170 105v34"/>'
    + '<rect class="dye" x="151" y="143" width="12" height="7" rx="2"/><rect class="dye" x="177" y="143" width="12" height="7" rx="2"/>'
    + GR + '<ellipse class="soft" cx="248" cy="152" rx="34" ry="5"/>');
  S.scene('jon-sleep', GR + '<rect class="paper" x="28" y="20" width="88" height="68" rx="3"/><path class="ink" d="M72 20v68M28 54h88"/>'
    + '<path class="kin" d="M52 28a11 11 0 1 0 10 16a9 9 0 0 1 -10 -16z"/><circle class="kin" cx="96" cy="34" r="2.5"/><circle class="kin" cx="100" cy="72" r="2.5"/><circle class="kin" cx="48" cy="74" r="2.5"/>'
    + '<rect class="dye" x="196" y="92" width="12" height="58" rx="3"/><rect class="fill" x="204" y="114" width="118" height="22" rx="4"/><rect class="paper" x="212" y="102" width="38" height="12" rx="6"/><path class="ink" d="M314 136v14"/>'
    + P(140, FL, 1) + face(140, 1, 'sleep') + '<text class="jon-z" x="160" y="66">z</text><text class="jon-z" x="172" y="50">z</text>' + nm(140, 'Ali'));
  S.scene('jon-drinks', GR + P(64, FL, 1.2, { hair: 'long' })
    + '<path class="ink" d="M147 74q-4-5 0-10M157 74q-4-5 0-10" opacity=".7"/><path class="fill" d="M140 82h26v28h-26z"/><path class="ink" d="M166 88q10 0 10 8t-10 8"/>'
    + '<path class="paper" d="M207 84h22l-2 26h-18z"/><path class="ink" d="M206 74l3 36h18l3-36"/>'
    + '<rect class="paper" x="118" y="110" width="136" height="9" rx="3"/><path class="ink" d="M130 119v31M242 119v31"/>'
    + '<text class="jon-tag" x="153" y="136">tea</text><text class="jon-tag" x="218" y="136">milk</text>'
    + P(292, FL, 0.92, { hair: 'long' }) + '<text class="jon-q" x="310" y="66">?</text>'
    + nm(64, 'Aunty May') + nm(292, 'Mei'));
  S.scene('jon-hot', GR + '<circle class="kin" cx="66" cy="46" r="22"/><path class="jon-ray" d="M66 16v-8M66 76v8M36 46h-8M96 46h8M44.8 24.8l-5.7-5.7M87.2 24.8l5.7-5.7M44.8 67.2l-5.7 5.7M87.2 67.2l5.7 5.7"/>'
    + P(190, FL, 1, { armUp2: true }) + '<path class="paper" d="M206 78h16l-8 20z"/><circle class="dye" cx="214" cy="70" r="10"/>'
    + '<path class="jon-tear" d="M170 76q-3.5 6 0 8.5q3.5 -2.5 0 -8.5z"/><path class="jon-tear" d="M164 92q-3.5 6 0 8.5q3.5 -2.5 0 -8.5z"/>'
    + '<path class="ink" d="M252 140q6-6 12 0t12 0M270 126q6-6 12 0t12 0" opacity=".5"/>');

  const FRUIT = pic('jon-fruit', 'Mei stands next to a table. On the table is a bowl with an apple and a pear.');
  const RACE = pic('jon-race', 'A race. Ben, the smallest boy, runs ahead of Jun, a tall boy, and is nearly at the flag.');
  const RAINOUT = pic('jon-rainout', 'It is raining. Two children walk outside with umbrellas, past a puddle.');
  const CRY = pic('jon-cry', 'Mei is crying. Her ice cream has fallen on the ground.');
  const COAT = pic('jon-coat', 'A child wears a raincoat with a hood and boots. It is raining.');
  const SLEEP = pic('jon-sleep', 'Ali stands next to his bed with his eyes shut. The moon is out.');
  const DRINKS = pic('jon-drinks', 'Aunty May stands by a table with a cup of tea and a glass of milk. Mei looks at the drinks.');
  const HOT = pic('jon-hot', 'The sun is hot. A boy holds up an ice cream.');

  S.topic({
    id: 'e-join', subject: 'english', title: 'Joining words',
    unit: 'Grammar',
    blurb: 'Join two ideas with and, but, because, or and so. Turn two sentences into one: the full stop goes, and the joining word sits in between.',
    badge: { name: 'Sentence joiner', glyph: 'plus' },
    lessons: [
      {
        id: 'and', title: 'And: one more', mins: 5,
        goal: 'Join two naming words, or two sentences, with and.',
        screens: [
          { type: 'choice', fig: FRUIT, text: 'Mei says: “I like apples. I like pears.”', ask: 'How can Mei say it in one sentence?',
            options: ['I like apples and pears.', 'I like apples. and pears.', 'I like apples And pears.'], answer: 0,
            wrong: { 1: 'Look in the middle. A full stop ends a sentence. Should this sentence end after apples?', 2: 'Look at “And”. It is in the middle of the sentence. Does it need a capital letter?' },
            hint: 'Look at the middle of each one.',
            why: '“and” joins the two fruits. One sentence has a capital letter at the start and one full stop at the end.' },
          { type: 'say', title: 'Joining words',
            text: [`A ${term('joining word')} joins two ideas into one sentence. Joining words are also called ${term('conjunctions')}.`, '“and” adds one more.'],
            fig: joinFig('I like apples.', 'I like pears.', `I like apples ${hl('and')} pears.`) },
          { type: 'widget', text: '“Mum bought rice. Mum bought eggs.”', ask: 'Make one sentence with and.',
            widget: { type: 'build', words: ['Mum', 'bought', 'rice', 'and', 'eggs', '.'], alts: [['Mum', 'bought', 'eggs', 'and', 'rice', '.']], hint: 'Who bought them? Start there. Then say what she bought.' },
            why: '“Mum bought rice and eggs.” and joins the two things she bought.' },
          { type: 'choice', text: '“Dad cooked dinner. We washed the plates.”', ask: 'Which one joins them the right way?',
            options: ['Dad cooked dinner and we washed the plates.', 'Dad cooked dinner. and we washed the plates.', 'Dad cooked dinner and We washed the plates.'], answer: 0,
            wrong: { 1: 'Look just before “and”. Can one sentence have a full stop in the middle?', 2: 'Look at “We”. It is in the middle of the sentence now. Does it still need a capital letter?' },
            hint: 'Check the middle of each sentence.',
            why: 'The full stop in the middle has gone, and We has become we. Now it is one sentence.' },
          { type: 'say', title: 'Two sentences into one',
            text: 'To join two sentences, take away the full stop in the middle. Make the next capital letter small. Put the joining word in between.',
            fig: joinFig(`Dad cooked dinner${gone('.')}`, `${gone('W')}e washed the plates.`, `Dad cooked dinner ${hl('and')} ${lo('w')}e washed the plates.`) },
          { type: 'widget', ask: 'Join the two sentences with and.',
            widget: { type: 'jon-join', a: 'The bell rang', b: 'We went out to play', words: ['and'], want: 'and' },
            hint: 'Look at the full stop and the capital letter in the middle.',
            why: '“The bell rang and we went out to play.” The full stop went, We became we, and “and” sits in between.' },
          { type: 'widget', text: 'This one is a little different. Look closely at the second sentence.', ask: 'Join the two sentences with and.',
            widget: { type: 'jon-join', a: 'I fed the cat', b: 'Ali fed the dog', words: ['and'], want: 'and', keep: true },
            hint: 'Who is the second sentence about?',
            why: '“I fed the cat and Ali fed the dog.” Ali is a name, so it keeps its capital letter, even in the middle.' },
          { type: 'widget', text: '“Lily read a book. She drank some milk.”', ask: 'Make one sentence with and. One tile does not belong.',
            widget: { type: 'build', words: ['Lily', 'read', 'a', 'book', 'and', 'she', 'drank', 'some', 'milk', '.'], extra: ['She'],
              wrong: { She: 'This “She” has a capital letter. In the middle of a sentence, which “she” do you need?' }, hint: 'Start with Lily. What did she do first?' },
            why: '“Lily read a book and she drank some milk.” In the middle, she has a small s.' },
          { type: 'write', fig: FRUIT, ask: 'Write one sentence about two things you like to eat. Use and.', need: ['and'], min: 4,
            short: 'Add a few more words. Name two things you like.',
            example: 'I like noodles and fish balls.',
            hint: 'You could start with “I like”, then name two foods.',
            why: '“and” joins your two foods in one sentence.' },
        ],
        takeaways: ['A joining word joins two ideas into one sentence.', '“and” adds one more.', 'To join two sentences, the full stop in the middle goes and the next capital becomes small, unless it is I or a name.'],
        say: { prompt: 'In your own words: how do you join two sentences with and?', ref: 'Take away the full stop in the middle, make the next capital letter small, and put and in between.' },
      },
      {
        id: 'but', title: 'But: a difference', mins: 5,
        goal: 'Use but when the two ideas are different, or the second one is a surprise.',
        screens: [
          { type: 'choice', fig: RACE, text: 'Ben is the smallest boy in the race. He wins.', ask: 'Which sentence shows that Ben winning is a surprise?',
            options: ['Ben is small but he wins the race.', 'Ben is small and he wins the race.'], answer: 0,
            wrong: { 1: '“and” just adds one more idea. Is there a joining word that shows a surprise?' },
            hint: 'Do we expect the smallest boy to win?',
            why: '“but” shows a surprise. We expect a small boy to lose, but Ben wins.' },
          { type: 'say', title: 'But',
            text: '“but” joins two ideas that are different. Often the second idea is a surprise, not what we expect.',
            fig: line(`It was raining ${hl('but')} we went out.`) },
          { type: 'fill', template: 'The bag was heavy {0} Mei carried it up the stairs.', bank: ['but', 'and', 'because'], answers: ['but'], ask: 'Which joining word fits best?',
            wrong: { and: '“and” only adds one more idea. A heavy bag is hard to carry. Which word shows she did it all the same?', because: '“because” gives a reason. Did the heavy bag make Mei carry it?' },
            hint: 'Is a heavy bag easy to carry?',
            why: 'A heavy bag is hard to carry, but Mei carried it. “but” shows the surprise.' },
          { type: 'choice', text: 'Ravi used but in three sentences.', ask: 'Which one uses but the right way?',
            options: ['I was hungry but I ate my lunch.', 'I was hungry but there was no food.', 'I was thirsty but I drank some water.'], answer: 1,
            wrong: { 0: 'Being hungry and eating lunch go together. Is anything different or surprising?', 2: 'Being thirsty and drinking water go together. Is anything different or surprising?' },
            hint: 'Find the one where the second idea is not what you expect.',
            why: 'When you are hungry you want food. “There was no food” is not what you hoped, so but fits.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'The box was small', b: 'It was very heavy', words: ['and', 'but'], want: 'but',
              wrong: { and: '“and” only adds one more idea. A small box is usually light. Which word shows that this one is different?' } },
            hint: 'Is a small box usually heavy?',
            why: '“The box was small but it was very heavy.” A small box is usually light, so heavy is a surprise.' },
          { type: 'widget', text: '“Ali ran fast. He missed the bus.”', ask: 'Make one sentence with but. One tile does not belong.',
            widget: { type: 'build', words: ['Ali', 'ran', 'fast', 'but', 'he', 'missed', 'the', 'bus', '.'], extra: ['He'],
              wrong: { He: 'This “He” has a capital letter. Does it start the sentence, or sit in the middle?' }, hint: 'Start with Ali. What did he do first?' },
            why: '“Ali ran fast but he missed the bus.” He is in the middle, so it has a small h.' },
          { type: 'widget', text: 'Look closely at the second sentence.', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'I wanted to play', b: 'I had to do my homework', words: ['and', 'but'], want: 'but',
              wrong: { and: '“and” only adds one more idea. Playing and homework pull different ways. Which word shows that?' } },
            hint: 'Do playing and homework go together?',
            why: '“I wanted to play but I had to do my homework.” I is always a capital letter, even in the middle.' },
          { type: 'choice', fig: RAINOUT, ask: 'Which sentence matches the picture?',
            options: ['It was raining but we went out.', 'It was raining but we stayed at home.', 'It was sunny but we went out.'], answer: 0,
            wrong: { 1: 'Look at the picture. Are the children at home?', 2: 'Look at the sky in the picture. Is it sunny?' },
            hint: 'Look at the sky, and at where the children are.',
            why: 'Rain usually keeps us in, but the children went out. “but” shows the surprise.' },
          { type: 'write', starter: 'I was tired but', ask: 'Finish the sentence. Say what you still did.', min: 2,
            short: 'Add a few more words. What did you still do?',
            example: 'I was tired but I finished my homework.',
            hint: 'When you are tired, you want to rest. What did you do instead?',
            why: 'After but comes something different from what we expect. A full stop ends the sentence.' },
        ],
        takeaways: ['“but” joins two ideas that are different.', 'The second idea is often a surprise: It was raining but we went out.', 'If the two ideas go together, but does not fit.'],
        say: { prompt: 'In your own words: when do you use but?', ref: 'Use but when the two ideas are different, or when the second idea is a surprise.' },
      },
      {
        id: 'because', title: 'Because: the reason', mins: 5,
        goal: 'Use because to give a reason, with the reason after because.',
        screens: [
          { type: 'choice', fig: CRY, text: 'Mei is crying. Her ice cream fell on the ground.', ask: 'Which sentence tells why Mei is crying?',
            options: ['Mei is crying because her ice cream fell.', 'Her ice cream fell because Mei is crying.', 'Mei is crying but her ice cream fell.'], answer: 0,
            wrong: { 1: 'Read it out loud. Did crying make the ice cream fall?', 2: '“but” shows a surprise. Is it a surprise to cry when your ice cream falls?' },
            hint: 'What happened first? That is the reason.',
            why: 'The ice cream fell, and that made Mei cry. The reason comes after because.' },
          { type: 'say', title: 'Because',
            text: '“because” gives a reason. It tells why something happened. The reason comes after because.',
            fig: parts([['What happened', 'Mei is crying'], ['Joining word', 'because', true], ['The reason', 'her ice cream fell.']]) },
          { type: 'fill', fig: COAT, template: 'I wore a raincoat {0} it was raining.', bank: ['because', 'but', 'and'], answers: ['because'], ask: 'Which joining word fits best?',
            wrong: { but: '“but” shows a surprise. Is a raincoat a surprise on a rainy day?', and: '“and” only adds one more idea. Here the rain tells us why. Which word gives a reason?' },
            hint: 'Why did I wear a raincoat?',
            why: 'The rain is the reason for the raincoat. “because” gives the reason.' },
          { type: 'choice', text: 'One of these sentences is the wrong way round.', ask: 'Which sentence makes sense?',
            options: ['I wore a raincoat because it was raining.', 'It was raining because I wore a raincoat.'], answer: 0,
            wrong: { 1: 'Read it out loud. Can a raincoat make it rain?' },
            hint: 'Which part is the reason? It goes after because.',
            why: 'Rain makes us wear a raincoat, not the other way round. So the rain goes after because.' },
          { type: 'widget', fig: SLEEP, text: '“Ali went to bed early. He was tired.”', ask: 'Make one sentence with because. One tile does not belong.',
            widget: { type: 'build', words: ['Ali', 'went', 'to', 'bed', 'early', 'because', 'he', 'was', 'tired', '.'], extra: ['He'],
              wrong: { He: 'This “He” has a capital letter. In the middle of a sentence, which “he” do you need?' }, hint: 'Which part is the reason? Put it after because.' },
            why: '“Ali went to bed early because he was tired.” Being tired is the reason.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'The plant died', b: 'Nobody watered it', words: ['and', 'but', 'because'], want: 'because',
              wrong: { and: '“and” only adds one more idea. The second sentence tells why the plant died. Which word gives a reason?', but: '“but” shows a surprise. Is it a surprise that a plant dies with no water?' } },
            hint: 'Why did the plant die?',
            why: '“The plant died because nobody watered it.” No water is the reason.' },
          { type: 'choice', ask: 'Which is the right way to write it?',
            options: ['I was late because the bus was slow.', 'I was late. Because the bus was slow.', 'Because the bus was slow.'], answer: 0,
            wrong: { 1: 'Read “Because the bus was slow.” on its own. Does it tell a whole idea, or leave you waiting?', 2: 'This tells why, but not what happened. It leaves you waiting.' },
            hint: 'Which one is a whole idea, with nothing left waiting?',
            why: '“Because the bus was slow.” on its own leaves us waiting. Keep because in the middle, joining the two ideas.' },
          { type: 'widget', text: 'Look closely at the second sentence.', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'Mum smiled', b: 'I gave her a card', words: ['and', 'but', 'because'], want: 'because',
              wrong: { and: '“and” only adds one more idea. Why did Mum smile? Which word gives a reason?', but: '“but” shows a surprise. Is it a surprise to smile when you get a card?' } },
            hint: 'Why did Mum smile?',
            why: '“Mum smiled because I gave her a card.” The card is the reason. I keeps its capital letter.' },
          { type: 'write', starter: 'I was happy because', ask: 'Finish the sentence. Give a reason.', min: 2,
            short: 'Add a few more words. What made you happy?',
            example: 'I was happy because my friend came to play.',
            hint: 'Think of a happy day. What made it happy?',
            why: 'After because comes the reason. A full stop ends the sentence.' },
        ],
        takeaways: ['“because” gives a reason. It tells why.', 'The reason comes after because: I wore a raincoat because it was raining.', 'Keep because in the middle. “Because it was raining.” on its own leaves us waiting.'],
        say: { prompt: 'In your own words: what does because do, and where does the reason go?', ref: '“because” gives the reason why something happened. The reason comes after because.' },
      },
      {
        id: 'orso', title: 'Or and so', mins: 5,
        goal: 'Use or to give a choice, and so to say what happened as a result.',
        screens: [
          { type: 'choice', fig: DRINKS, text: 'Aunty May has tea and milk. Mei may have one drink.', ask: 'What does Aunty May ask?',
            options: ['Do you want tea or milk?', 'Do you want tea and milk?', 'Do you want tea because milk?'], answer: 0,
            wrong: { 1: '“and” means both. Mei may have only one drink.', 2: '“because” gives a reason. Is Aunty May giving a reason?' },
            hint: 'Mei has to pick one drink.',
            why: '“or” gives a choice. Mei picks one: tea or milk.' },
          { type: 'say', title: 'Or',
            text: '“or” gives a choice. We pick one of the two.',
            fig: line(`Do you want tea ${hl('or')} milk?`) },
          { type: 'fill', template: 'Shall we walk {0} take the bus?', bank: ['or', 'and', 'but'], answers: ['or'], ask: 'Which joining word fits?',
            wrong: { and: '“and” means both. Can you walk and ride on the bus at the same time?', but: '“but” shows a difference or a surprise. Is anything surprising here?' },
            hint: 'You can only do one of these.',
            why: '“or” asks you to pick one: walk, or take the bus.' },
          { type: 'choice', fig: HOT, text: 'It was very hot. We bought ice cream.', ask: 'Which sentence joins the two ideas?',
            options: ['It was very hot so we bought ice cream.', 'It was very hot because we bought ice cream.', 'It was very hot or we bought ice cream.'], answer: 0,
            wrong: { 1: 'Read it out loud. Did the ice cream make the day hot?', 2: '“or” gives a choice. Is anyone choosing here?' },
            hint: 'What came first, the heat or the ice cream?',
            why: 'The heat came first. Buying ice cream is what happened next. “so” tells what happened as a result.' },
          { type: 'say', title: 'So',
            text: `“so” tells what happened as a ${term('result')}. First comes the reason, then so, then what happened.`,
            fig: parts([['The reason', 'It was very hot'], ['Joining word', 'so', true], ['What happened', 'we bought ice cream.']]) },
          { type: 'fill', text: '“so” and “because” face opposite ways.', template: 'I was sleepy {0} I went to bed. I went to bed {1} I was sleepy.', bank: ['so', 'because'], answers: ['so', 'because'], ask: 'Fill in both gaps.',
            wrong: { because: 'Look at the first sentence. Is “I went to bed” the reason, or what happened as a result?' },
            hint: 'In each sentence, find the reason. Does it come before the joining word, or after it?',
            why: 'With so, the reason comes first: I was sleepy so I went to bed. With because, the reason comes after: I went to bed because I was sleepy.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'The bus was late', b: 'We walked to school', words: ['and', 'but', 'because', 'or', 'so'], want: 'so',
              wrong: { because: 'Read it with because. Did walking make the bus late?', but: '“but” shows a surprise. Is walking a surprise when the bus is late?', and: '“and” only adds one more idea. We walked as a result of the late bus. Which word shows a result?', or: '“or” gives a choice. Is anyone choosing here?' } },
            hint: 'Which came first, the late bus or the walk?',
            why: '“The bus was late so we walked to school.” The late bus is the reason, and walking is what happened.' },
          { type: 'widget', text: '“You can draw a cat. You can draw a dog.” There is time for only one picture.', ask: 'Make one sentence. One tile does not belong.',
            widget: { type: 'build', words: ['You', 'can', 'draw', 'a', 'cat', 'or', 'a', 'dog', '.'], extra: ['and'], alts: [['You', 'can', 'draw', 'a', 'dog', 'or', 'a', 'cat', '.']],
              wrong: { and: '“and” means both. There is time for only one picture.' }, hint: 'Start with You can draw. Then give the choice.' },
            why: '“You can draw a cat or a dog.” “or” gives a choice of one.' },
          { type: 'write', ask: 'Write one sentence about what you did after school. Use a joining word to join two ideas.', need: [['and', 'but', 'because', 'or', 'so']], min: 5,
            short: 'Add a few more words. Join two ideas.',
            example: 'I finished my homework so I played football.',
            hint: 'Say one thing you did. Then join a second idea to it.',
            why: 'Your joining word joins two ideas into one sentence.' },
        ],
        takeaways: ['“or” gives a choice. We pick one.', '“so” tells what happened as a result.', 'With so, the reason comes first. With because, the reason comes after.'],
        say: { prompt: 'In your own words: what is the difference between so and because?', ref: 'With because, the reason comes after the joining word. With so, the reason comes first, and so tells what happened as a result.' },
      },
    ],
    keyIdeas: [
      { id: 'join', text: 'A <b>joining word</b> joins two ideas into one sentence: and, but, because, or, so.', say: 'What does a joining word do?' },
      { id: 'and', text: '<b>and</b> adds one more: I like apples and pears.', say: 'What does and do?' },
      { id: 'but', text: '<b>but</b> joins two ideas that are different. The second idea is often a surprise: It was raining but we went out.', say: 'When do you use but?', fig: RAINOUT },
      { id: 'because', text: '<b>because</b> gives the reason. The reason comes after because: I wore a raincoat because it was raining.', say: 'Where does the reason go when you use because?', fig: COAT },
      { id: 'or', text: '<b>or</b> gives a choice, and we pick one: Do you want tea or milk?', say: 'What does or do?' },
      { id: 'so', text: '<b>so</b> tells what happened as a result. The reason comes first: It was hot so we bought ice cream.', say: 'How is so different from because?' },
      { id: 'two', text: 'To join two sentences, the <b>full stop</b> in the middle goes and the next capital letter becomes small. I and names keep their capitals. The joining word goes in between.', say: 'How do you join two sentences into one?' },
    ],
    glossary: [
      { term: 'joining word', def: 'A word that joins two ideas into one sentence, such as and, but, because, or and so. Also called a conjunction.' },
      { term: 'and', def: 'Adds one more. I like apples and pears.' },
      { term: 'but', def: 'Joins two ideas that are different. It was raining but we went out.' },
      { term: 'because', def: 'Gives the reason. I wore a raincoat because it was raining.' },
      { term: 'or', def: 'Gives a choice. Do you want tea or milk?' },
      { term: 'so', def: 'Tells what happened as a result. It was hot so we bought ice cream.' },
    ],
    quiz: [
      { type: 'fill', lesson: 'and', template: 'We had rice {0} chicken for lunch.', bank: ['and', 'but', 'or'], answers: ['and'],
        why: 'We had both. “and” adds one more: rice and chicken.' },
      { type: 'choice', lesson: 'and', text: '“Tom sang a song. We clapped.”', ask: 'Which one joins the two sentences the right way?',
        options: ['Tom sang a song and we clapped.', 'Tom sang a song. and we clapped.', 'Tom sang a song and We clapped.'], answer: 0,
        why: 'The full stop in the middle goes, and We becomes we.' },
      { type: 'fill', lesson: 'but', template: 'The shoes were pretty {0} they were too small.', bank: ['but', 'and', 'because'], answers: ['but'],
        why: 'Pretty is good, but too small is not. The two ideas are different, so we use but.' },
      { type: 'widget', lesson: 'but', ask: 'Join the two sentences. Choose the joining word that fits best.',
        widget: { type: 'jon-join', a: 'Ali tried hard', b: 'He did not win', words: ['and', 'but', 'because'], want: 'but' },
        why: '“Ali tried hard but he did not win.” Trying hard usually helps you win, so not winning is a surprise.' },
      { type: 'choice', lesson: 'because', ask: 'Which sentence makes sense?',
        options: ['Ravi drank some water because he was thirsty.', 'Ravi was thirsty because he drank some water.'], answer: 0,
        why: 'Being thirsty is the reason Ravi drank. The reason comes after because.' },
      { type: 'choice', lesson: 'because', ask: 'Which is the right way to write it?',
        options: ['We stayed in because it was wet.', 'We stayed in. Because it was wet.', 'Because it was wet.'], answer: 0,
        why: '“Because it was wet.” on its own leaves us waiting. Keep because in the middle.' },
      { type: 'fill', lesson: 'orso', text: 'You may have only one fruit.', template: 'Would you like an apple {0} a pear?', bank: ['or', 'and', 'so'], answers: ['or'],
        why: '“or” gives a choice: you pick one.' },
      { type: 'fill', lesson: 'orso', template: 'It was dark {0} Dad turned on the light.', bank: ['so', 'because', 'or'], answers: ['so'],
        why: 'The dark came first. Turning on the light is what happened as a result, so we use so.' },
    ],
    explain: [
      { q: 'Lily wrote: “It was raining because I wore a raincoat.” What is wrong? Tell me why.',
        points: ['The two parts are the wrong way round.', 'A raincoat cannot make it rain.', 'The rain is the reason, so it goes after because: I wore a raincoat because it was raining.'],
        model: 'The sentence is the wrong way round. A raincoat cannot make it rain. The rain is the reason, so it should go after because: “I wore a raincoat because it was raining.”' },
      { q: '“The cake looked nice ___ it tasted bad.” Ali put and in the gap. Mei put but. Who chose better? Tell me why.',
        points: ['Mei chose better: but fits best.', 'The two ideas are different: it looked nice, but it tasted bad.', 'and only adds one more idea. It does not show the difference.'],
        model: '“but” fits best: The cake looked nice but it tasted bad. The two ideas are different, and the second one is a surprise. “and” would only add one more idea.' },
    ],
    simulate: [
      { title: 'Join them up', intro: 'Two sentences become one. Fix the full stop and the capital letter, and choose the joining word.',
        screens: [
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'Sam has a kite', b: 'Mia has a ball', words: ['and', 'because'], want: 'and', keep: true,
              wrong: { because: 'Read it with because. Is Mia’s ball the reason Sam has a kite?' } },
            why: '“Sam has a kite and Mia has a ball.” Mia is a name, so it keeps its capital letter.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'The sky was dark', b: 'It did not rain', words: ['but', 'because', 'so'], want: 'but',
              wrong: { because: 'Read it with because. Did no rain make the sky dark?', so: '“so” tells what happened as a result. Does a dark sky stop the rain?' } },
            why: '“The sky was dark but it did not rain.” A dark sky usually means rain, so this is a surprise.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'Lily was cold', b: 'She put on a jumper', words: ['because', 'so', 'or'], want: 'so',
              wrong: { because: 'Read it with because. Did the jumper make Lily cold?', or: '“or” gives a choice. Is anyone choosing here?' } },
            why: '“Lily was cold so she put on a jumper.” Being cold is the reason. Putting on a jumper is what happened.' },
          { type: 'widget', ask: 'Join the two sentences. Choose the joining word that fits best.',
            widget: { type: 'jon-join', a: 'We clapped', b: 'Ben sang well', words: ['and', 'because', 'or'], want: 'because', keep: true,
              wrong: { and: '“and” only adds one more idea. Why did we clap? Which word gives a reason?', or: '“or” gives a choice. Is anyone choosing here?' } },
            why: '“We clapped because Ben sang well.” Ben singing well is the reason. Ben keeps its capital letter.' },
          { type: 'widget', ask: 'Mum says you may do one thing before bed. Join the two sentences.',
            widget: { type: 'jon-join', a: 'You can read a book', b: 'You can draw a picture', words: ['and', 'or', 'because'], want: 'or',
              wrong: { and: '“and” means both. Mum says you may do only one thing.', because: '“because” gives a reason. Is drawing the reason you read?' } },
            why: '“You can read a book or you can draw a picture.” “or” gives a choice of one.' },
        ] },
      { title: 'Which word fits?', intro: 'Choose the joining word that makes the best sense. Read it out loud to check.',
        screens: [
          { type: 'fill', ask: 'Which joining word fits best?', template: 'I like to swim {0} I like to run.', bank: ['and', 'but', 'because'], answers: ['and'],
            wrong: { but: '“but” shows a difference or a surprise. Is liking both a surprise?', because: '“because” gives a reason. Is running the reason you like to swim?' },
            why: '“and” adds one more thing you like.' },
          { type: 'fill', ask: 'Which joining word fits best?', template: 'The water was cold {0} we still swam.', bank: ['but', 'so', 'because'], answers: ['but'],
            wrong: { so: '“so” tells what happened as a result. Does cold water make you want to swim?', because: '“because” gives a reason. Did swimming make the water cold?' },
            why: 'Cold water usually keeps us out, so swimming is a surprise. “but” shows it.' },
          { type: 'fill', ask: 'Which joining word fits best?', template: 'Grandma was sick {0} we visited her.', bank: ['so', 'because', 'or'], answers: ['so'],
            wrong: { because: 'Read it with because. Did our visit make Grandma sick?', or: '“or” gives a choice. Is anyone choosing here?' },
            why: 'Grandma being sick is the reason. Visiting her is what happened as a result, so we use so.' },
          { type: 'fill', ask: 'Which joining word fits best?', template: 'Do you want to play outside {0} stay in?', bank: ['or', 'and', 'because'], answers: ['or'],
            wrong: { and: '“and” means both. Can you be outside and inside at the same time?', because: '“because” gives a reason. This question asks you to pick.' },
            why: '“or” gives a choice: one or the other.' },
          { type: 'fill', ask: 'Which joining word fits best?', template: 'The baby cried {0} she was hungry.', bank: ['because', 'so', 'but'], answers: ['because'],
            wrong: { so: 'Read it with so. Did crying make the baby hungry?', but: '“but” shows a surprise. Is it a surprise that a hungry baby cries?' },
            why: 'Being hungry is the reason the baby cried. The reason comes after because.' },
        ] },
      { title: 'Sentence builder', intro: 'Make one sentence from two. Some have a tile that does not belong.',
        screens: [
          { type: 'widget', text: '“I have a pen. I have a ruler.”', ask: 'Make one sentence with and.',
            widget: { type: 'build', words: ['I', 'have', 'a', 'pen', 'and', 'a', 'ruler', '.'], alts: [['I', 'have', 'a', 'ruler', 'and', 'a', 'pen', '.']] },
            why: '“I have a pen and a ruler.” and adds one more thing.' },
          { type: 'widget', text: '“The tea was hot. Dad drank it.”', ask: 'Make one sentence with but. One tile does not belong.',
            widget: { type: 'build', words: ['The', 'tea', 'was', 'hot', 'but', 'Dad', 'drank', 'it', '.'], extra: ['dad'],
              wrong: { dad: 'Here Dad is used as a name. Does a name lose its capital letter in the middle?' } },
            why: '“The tea was hot but Dad drank it.” Dad is used as a name, so it keeps its capital letter.' },
          { type: 'widget', text: '“We took our umbrellas. It was raining.”', ask: 'Make one sentence with because. One tile does not belong.',
            widget: { type: 'build', words: ['We', 'took', 'our', 'umbrellas', 'because', 'it', 'was', 'raining', '.'], extra: ['It'],
              wrong: { It: 'This “It” has a capital letter. In the middle of a sentence, which “it” do you need?' }, hint: 'Which part is the reason? Put it after because.' },
            why: '“We took our umbrellas because it was raining.” The rain is the reason.' },
          { type: 'widget', text: '“It was late. We went home.”', ask: 'Make one sentence with so. One tile does not belong.',
            widget: { type: 'build', words: ['It', 'was', 'late', 'so', 'we', 'went', 'home', '.'], extra: ['We'],
              wrong: { We: 'This “We” has a capital letter. In the middle of a sentence, which “we” do you need?' }, hint: 'Which part is the reason? With so, the reason comes first.' },
            why: '“It was late so we went home.” Being late is the reason, and going home is what happened.' },
          { type: 'widget', text: '“Is it Monday? Is it Tuesday?”', ask: 'Make one asking sentence with or. One tile does not belong.',
            widget: { type: 'build', words: ['Is', 'it', 'Monday', 'or', 'Tuesday', '?'], extra: ['.'],
              wrong: { '.': 'This sentence asks something. Does an asking sentence end with a full stop?' } },
            why: '“Is it Monday or Tuesday?” or gives a choice, and the question mark ends an asking sentence.' },
        ] },
    ],
  });
})();
