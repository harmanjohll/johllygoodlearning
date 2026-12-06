/* NasLearn · English · Asking questions (Primary 2 grammar and speaking)
   Question words and what each one asks for: who for a person, what for a
   thing or what someone does, where for a place, when for a time, why for a
   reason, how for the way or how many. Choosing the question word from the
   answer (At night is a time, so When…?), and answering a why question with
   because. Yes or no questions that start with a helping word (Is it…? Are
   you…? Can she…? Do you…? Does he…?), with the word order change (It is
   raining. Is it raining?) and no s on the doing word after does. Asking
   politely with May I, Can I and Could you, and please. Writing her own
   question with a question mark.
   Builds on Sentences (e-sent) and Commas and marks (e-punct), which teach
   the question mark, and Reading for meaning (e-read), which finds who, what
   and where in a story; those are recalled here, not taught again.
   Real mistakes used: who for a thing, where for a time, why answered
   without because, telling order with a question mark (You are hungry?),
   Is you, Does she likes, Does you, May you, a full stop after a question.
   Left out on purpose: whose, which and whom; how old, how much and how
   long; questions in the past (Did you…? Was it…?); Will, Would, Shall and
   Should; question tags (is it not?); questions with not.
   Topic scenes (prefix ask): ask-late (Ravi late for class), ask-jar (five
   sweets in a jar), ask-window (rain at the window), ask-lunch (Ben looks at
   Ravi’s lunch), ask-class (Nas puts up her hand), ask-shelf (a book out of
   reach). Topic CSS: ask-hl, ask-rows, ask-flow and the widget classes below.
   One widget of its own, registered here:
     ask-card  a question with a gap for its first word, the answer below it,
               and six question word tiles. Tap a tile and the line under it
               reads the whole question and answer, and says what that word
               asks for. Check marks the word. With cards: [...] it is a free
               board of cards, and the line says whether the word fits. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="ask-hl">${t}</span>`;
  /** A letter marked inside a word, with no gap around it. */
  const hs = (t) => `<span class="ask-s">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  /** Rows of a small label and a sentence. wide: the label is a phrase, shown larger. */
  const rows = (list, wide) => box(`<div class="ask-rows${wide ? ' wide' : ''}">${list.map(([l, s]) => `<div><small>${l}</small><span>${s}</span></div>`).join('')}</div>`);
  /** Steps from top to bottom, joined by small arrows. */
  const flow = (list) => box(`<div class="ask-flow">${list.map(([l, s]) => `<div><small>${l}</small><b>${s}</b></div>`).join('<i aria-hidden="true"></i>')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const card = (q, a, answer, more) => Object.assign({ type: 'ask-card', q, a, answer }, more);
  const ENDQ = 'You are asking. Look at the very end. Which mark ends a question?';
  const HELPQ = 'When you ask, which word moves to the front?';
  const HELPDO = 'There is no helping word to move. Which one goes in front?';
  const TELLING = 'The words are in telling order. Only the mark at the end asks. Which word should come first?';

  S.css('e-ask', `
.ask-hl{color:var(--subj);font-weight:700;padding:0 2px;border-bottom:3px solid var(--subj)}
.ask-s{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
.ask-rows{display:grid;gap:8px;width:100%}
.ask-rows>div{display:grid;grid-template-columns:70px minmax(0,1fr);align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.ask-rows small{font-size:15px;font-weight:700;color:var(--ink3);line-height:1.25}
.ask-rows span{font-size:21px;line-height:1.35}
.ask-rows.wide>div{grid-template-columns:118px minmax(0,1fr)}
.ask-rows.wide small{font-size:18px;color:var(--subj)}
.ask-rows.wide span{font-size:19px}
.ask-flow{display:grid;justify-items:center;width:100%;max-width:330px;margin:0 auto}
.ask-flow div{display:grid;gap:2px;justify-items:center;text-align:center;width:100%;padding:8px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.ask-flow div:last-child{border-color:var(--subj);background:var(--soft)}
.ask-flow small{font-size:14px;font-weight:700;color:var(--ink3)}
.ask-flow b{font:400 22px/1.3 var(--text)}
.ask-flow i{position:relative;display:block;width:2px;height:18px;background:var(--line2)}
.ask-flow i::after{content:"";position:absolute;left:-5px;bottom:-4px;border:6px solid transparent;border-top-color:var(--line2);border-bottom:0}
.pic-svg .ask-t{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .ask-q{font:700 24px var(--text);fill:var(--shu);text-anchor:middle}
.pic-svg .ask-shine{fill:var(--paper)}
.pic-svg .ask-sw{stroke:var(--ink2);stroke-width:1.6}
.pic-svg .ask-rain{stroke:var(--ink3);stroke-width:2.2;stroke-linecap:round}
.ask{display:grid;gap:12px}
.ask-qa{display:grid;gap:8px}
.ask-b{display:grid;gap:2px;padding:9px 14px 10px;border-radius:14px;background:var(--paper);border:1.5px solid var(--line2);max-width:94%}
.ask-b.q{justify-self:start;border-bottom-left-radius:4px}
.ask-b.a{justify-self:end;border-color:var(--subj);background:var(--soft);border-bottom-right-radius:4px}
.ask-tag{font-size:14px;font-weight:700;color:var(--ink3)}
.ask-ln{font-size:23px;line-height:1.55}
.ask-gap{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-width:86px;min-height:46px;padding:0 10px;margin:0 2px;vertical-align:middle;border:2px dashed var(--subj);border-radius:10px;background:transparent;font:700 23px/1 var(--text);color:var(--subj);touch-action:manipulation}
button.ask-gap{cursor:pointer}
.ask-gap.full{border-style:solid;background:var(--paper)}
.ask-gap.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.ask-gap.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper));color:var(--ink)}
.ask-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ask-tiles.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.ask-tile{appearance:none;font:700 21px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:52px;padding:0 6px;cursor:pointer;touch-action:manipulation}
.ask-tile:hover{border-color:var(--ink3)}
.ask-tile:active{transform:translateY(2px)}
.ask-tile[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.ask-note{font-size:16.5px;line-height:1.45;color:var(--ink2);text-align:center;min-height:24px}
.ask-foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
.ask-n{font-size:15.5px;font-weight:700;color:var(--ink3)}
.ask-next{min-height:46px}
.ask.locked button{cursor:default}
@media (prefers-reduced-motion:reduce){.ask-tile:active{transform:none}}
`);

  /* ---------- ask-card: tap the question word that fits the answer ----------
     cfg: q ('{w} is your birthday?': {w} marks the gap for the question word), a ('In June.'),
          answer ('when': the word that fits), words (the tiles, default all six, in this order),
          wrong { word: 'message' } replaces the built in message for that word.
          cards [{ q, a, w, about }] makes a free board instead: one card at a time, with Next card;
          nothing is marked, and the line says whether the word fits (about replaces the line that
          says what the answer is, as in 'The answer tells how many.').
     As a still figure (ctx.figure, not free) the card shows its question whole, with no tiles.
     Every tap updates the line of words: the whole question and answer, and what the word asks for. */
  const QW = ['who', 'what', 'where', 'when', 'why', 'how'];
  const ASKS = { who: 'a person', what: 'a thing, or what someone does', where: 'a place', when: 'a time', why: 'a reason', how: 'the way, or how many' };
  const IS = { who: 'a person', what: 'a thing', where: 'a place', when: 'a time', why: 'a reason', how: 'a way, or a number' };
  const ABOUT = { who: 'The answer is a person.', what: 'The answer is a thing.', where: 'The answer is a place.', when: 'The answer is a time.', why: 'The answer is a reason.', how: 'The answer tells the way.' };
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const bare = (a) => String(a).replace(/[.?!]+$/, '');

  S.widget('ask-card', (host, cfg, ctx) => {
    const free = !!(cfg.cards || ctx.free || cfg.free);
    const still = !free && !!ctx.figure;
    const cards = cfg.cards || [{ q: cfg.q, a: cfg.a, w: cfg.answer }];
    const words = (cfg.words || QW).filter((x) => ASKS[x]);
    let k = 0, pick = still ? cards[0].w : null, mark = '', locked = false;
    const w = el('div', `ask${still ? ' still' : ''}`);
    w.innerHTML = `<div class="ask-qa">
        <div class="ask-b q"><span class="ask-tag">Question</span><div class="ask-ln ask-ql"></div></div>
        <div class="ask-b a"><span class="ask-tag">Answer</span><div class="ask-ln ask-al"></div></div>
      </div>
      ${still ? '' : `<div class="ask-tiles${words.length === 4 ? ' two' : ''}" role="group" aria-label="Question words">${words.map((x) => `<button type="button" class="ask-tile" data-w="${x}" aria-pressed="false">${cap(x)}</button>`).join('')}</div>
      <div class="ask-note" aria-live="polite"></div>
      ${cards.length > 1 ? '<div class="ask-foot"><span class="ask-n"></span><button type="button" class="btn small ask-next" data-next>Next card</button></div>' : ''}`}`;
    host.appendChild(w);
    const ql = w.querySelector('.ask-ql'), al = w.querySelector('.ask-al'), note = w.querySelector('.ask-note'), num = w.querySelector('.ask-n');
    const tiles = [...w.querySelectorAll('.ask-tile')];
    const say = (t) => { if (note) note.textContent = t; };
    const parts = () => { const [b4, af] = cards[k].q.split('{w}'); return [b4 || '', af || '']; };
    const shown = () => { const [b4] = parts(); return pick ? (b4 ? pick : cap(pick)) : ''; };
    const question = () => { const [b4, af] = parts(); return `${b4}${shown()}${af}`; };
    const pair = () => `“${question()}” “${cards[k].a}”`;

    function paint() {
      const [b4, af] = parts(), s = shown();
      const cls = `ask-gap${pick ? ' full' : ''}${mark ? ' ' + mark : ''}`;
      const gap = still ? `<span class="${cls}">${esc(s)}</span>`
        : `<button type="button" class="${cls}" data-gap aria-label="${pick ? `${esc(s)}. Tap to take it out.` : 'The gap for the question word.'}">${esc(s)}</button>`;
      ql.innerHTML = `${esc(b4)}${gap}${esc(af)}`;
      al.textContent = cards[k].a;
      tiles.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.w === pick)));
      if (num) num.textContent = `Card ${k + 1} of ${cards.length}`;
      w.classList.toggle('locked', locked);
    }
    /** In a free board, say whether the word fits. In a lesson, say only what the word asks for. */
    function tell() {
      const c = cards[k], C = cap(pick);
      if (!free) return say(`${pair()} ${C} asks for ${ASKS[pick]}.`);
      if (pick === c.w) return say(`${pair()} That fits. ${c.about || ABOUT[c.w]}`);
      return say(`${pair()} That does not fit. ${C} asks for ${ASKS[pick]}. Is “${bare(c.a)}” ${IS[pick]}?`);
    }
    const START = free ? 'Read the answer. Tap a question word to see if it fits.' : 'Read the answer. Then tap the question word that fits it.';

    w.addEventListener('click', (ev) => {
      if (locked || still) return;
      const t = ev.target.closest('.ask-tile'), g = ev.target.closest('[data-gap]'), nx = ev.target.closest('[data-next]');
      if (t) {
        pick = t.dataset.w; mark = '';
        S.sfx('tap'); paint(); tell();
        if (S.pref('readAloud', false)) S.speak(`${question()} ${cards[k].a}`);
      } else if (g) {
        if (!pick) { say(START); return; }
        pick = null; mark = '';
        S.sfx('tap'); paint(); say('The gap is empty again. Tap a question word.');
        if (ev.detail === 0) { const ng = ql.querySelector('[data-gap]'); if (ng) ng.focus({ preventScroll: true }); }
      } else if (nx) {
        k = (k + 1) % cards.length; pick = null; mark = '';
        S.sfx('tap'); paint(); say(`Card ${k + 1}. Read the answer, then tap a question word.`);
      } else return;
      ctx.changed();
    });
    // Enter on a tile, the gap or Next card acts on that button, not on the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.ask-tile,.ask-gap,.ask-next')) ev.stopPropagation(); });
    paint(); say(START);

    return {
      speak: () => (pick ? `${question()} ${cards[k].a}` : `The question: blank ${parts()[1]} The answer: ${cards[k].a} Which word goes in the blank? ${words.join(', ')}.`),
      ready: () => free || still || pick != null,
      check() {
        if (free || still) return { ok: true };
        const c = cards[0];
        if (pick === c.w) { mark = 'right'; paint(); say(pair()); return { ok: true }; }
        mark = 'wrong'; paint();
        say('The word in the gap needs another look.');
        return { ok: false, msg: (cfg.wrong && cfg.wrong[pick]) || `“${cap(pick)}” asks for ${ASKS[pick]}. Is “${bare(c.a)}” ${IS[pick]}?` };
      },
      retry() { pick = null; mark = ''; paint(); say('Read the answer again. Then tap another word.'); },
      reveal() { pick = cards[0].w; mark = 'right'; paint(); say(pair()); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const GY = 152;
  const GROUND = `<line class="ground" x1="10" y1="${GY}" x2="330" y2="${GY}"/>`;
  const label = (x, t) => `<text class="ask-t" x="${x}" y="169">${t}</text>`;
  /** A speech bubble with a question mark, centred on (x, y); the tail points down to the left (d = -1) or right (d = 1). */
  const bub = (x, y, d) => `<path class="paper" d="M${x + 6 * d} ${y + 10}L${x + 16 * d} ${y + 24}L${x - 4 * d} ${y + 12}Z"/>`
    + `<rect class="paper" x="${x - 17}" y="${y - 15}" width="34" height="30" rx="12"/><text class="ask-q" x="${x}" y="${y + 9}">?</text>`;
  const board = (x, y) => `<rect class="paper" x="${x}" y="${y}" width="112" height="52" rx="3"/><path class="ink" d="M${x + 12} ${y + 16}h56M${x + 12} ${y + 28}h80M${x + 12} ${y + 40}h44" opacity=".5"/>`;

  S.scene('ask-late', GROUND + board(16, 12)
    + '<circle class="paper" cx="176" cy="34" r="15"/><path class="ink" d="M176 34L185 29M176 34L170 37"/><circle class="dot" cx="176" cy="34" r="2"/>'
    + '<rect class="paper" x="258" y="44" width="62" height="108"/><rect class="soft" x="265" y="51" width="48" height="101"/>'
    + P(70, GY, 1.12, { hair: 'long' }) + bub(118, 62, -1)
    + P(226, GY, 0.92, { run: true }) + '<path class="ink" d="M266 100h14M268 112h10" opacity=".6"/>'
    + label(70, 'Miss Tan') + label(226, 'Ravi'));

  const sweet = (x, y, c) => `<circle class="${c} ask-sw" cx="${x}" cy="${y}" r="10"/><circle class="ask-shine" cx="${x - 3.5}" cy="${y - 3.5}" r="2.6"/>`;
  S.scene('ask-jar', GROUND
    + '<rect class="fill" x="150" y="118" width="172" height="10" rx="3"/><path class="ink" d="M164 128V152M308 128V152"/>'
    + '<g transform="translate(235 118) scale(1.3) translate(-235 -118)"><rect class="dye" x="200" y="42" width="70" height="14" rx="4"/><path class="paper" d="M194 56h82v54q0 8-8 8h-66q-8 0-8-8z"/>'
    + sweet(212, 104, 'kin') + sweet(236, 104, 'shu') + sweet(260, 104, 'dye') + sweet(224, 80, 'shu') + sweet(248, 80, 'kin') + '</g>'
    + P(92, GY, 1, { hair: 'long' }) + bub(132, 60, -1) + label(92, 'Mei'));

  const drops = [[200, 62], [218, 78], [236, 60], [260, 76], [278, 58], [296, 74], [206, 92], [246, 94], [286, 92]];
  S.scene('ask-window', GROUND
    + '<rect class="paper" x="176" y="18" width="140" height="96" rx="3"/><rect class="soft" x="184" y="26" width="124" height="80"/>'
    + '<path class="fill" d="M194 50c0-9 9-14 18-11c4-8 17-9 23-1c10-3 19 5 16 14H194z"/><path class="fill" d="M262 44c0-7 7-11 14-9c3-6 13-7 18-1c7-2 14 4 12 10H262z"/>'
    + drops.map(([x, y]) => `<path class="ask-rain" d="M${x} ${y}l-4 10"/>`).join('')
    + '<path class="ink" d="M246 26v80M184 66h124"/><rect class="fill" x="168" y="114" width="156" height="8" rx="2"/>'
    + P(46, GY, 1.15) + P(122, GY, 1, { hair: 'long' }) + bub(158, 56, -1)
    + label(46, 'Dad') + label(122, 'Mei'));

  S.scene('ask-lunch', GROUND
    + '<rect class="fill" x="96" y="112" width="148" height="10" rx="3"/><path class="ink" d="M110 122V152M230 122V152"/>'
    + '<path class="dye" d="M148 96l-4-18h44l6 18z"/><path class="kin" d="M156 98l10-12 10 12z"/><rect class="dye" x="146" y="96" width="48" height="16" rx="3"/>'
    + P(62, GY, 1) + bub(100, 58, -1)
    + P(282, GY, 1) + '<path class="ink" d="M302 116q4-4 8 0M304 126q4-4 8 0" opacity=".6"/>'
    + label(62, 'Ravi') + label(282, 'Ben'));

  S.scene('ask-class', GROUND + board(16, 10)
    + P(76, GY, 1.12, { hair: 'long' })
    + P(244, GY, 0.95, { armUp2: true, hair: 'long' })
    + '<rect class="fill" x="196" y="116" width="96" height="9" rx="2"/><path class="ink" d="M206 125V152M282 125V152"/><rect class="dye" x="210" y="108" width="26" height="8" rx="2"/>'
    + bub(294, 50, -1) + label(76, 'Miss Tan') + label(244, 'Nas'));

  const books = (list) => list.map(([x, y, bw, bh, c]) => `<rect class="${c}" x="${x}" y="${y}" width="${bw}" height="${bh}" rx="1.5"/>`).join('');
  S.scene('ask-shelf', GROUND
    + '<rect class="fill" x="214" y="14" width="108" height="138"/><path class="ink" d="M214 56h108M214 98h108"/>'
    + books([[290, 26, 16, 30, 'dye'], [306, 32, 10, 24, 'paper'],
      [222, 66, 12, 32, 'paper'], [234, 70, 14, 28, 'dye'], [248, 64, 10, 34, 'paper'], [272, 72, 16, 26, 'paper'], [288, 66, 12, 32, 'dye'],
      [222, 112, 16, 40, 'dye'], [238, 116, 12, 36, 'paper'], [250, 110, 14, 42, 'paper'], [280, 118, 18, 34, 'dye'], [298, 112, 12, 40, 'paper']])
    + P(88, GY, 1.18) + '<path class="ink" d="M117 122l2 30"/>'
    + P(190, GY, 0.85, { armUp2: true, hair: 'long' }) + bub(160, 56, 1)
    + label(88, 'Grandpa') + label(190, 'Nas'));

  /* ---------- the topic ---------- */
  window.Studio.topic({
    id: 'e-ask', subject: 'english', title: 'Asking questions',
    unit: 'Grammar',
    blurb: 'Choose the question word that fits the answer: who, what, where, when, why or how. Turn a telling sentence into a yes or no question, and ask politely.',
    badge: { name: 'Question asker', glyph: 'quiz' },
    lessons: [
      {
        id: 'words', title: 'Question words', mins: 5,
        goal: 'Know what each question word asks for: who, what, where, when, why and how.',
        screens: [
          { type: 'choice', fig: pic('ask-late', 'Ravi runs into class. His teacher, Miss Tan, stands by the board. The clock shows ten past eight.'),
            text: 'Ravi runs into class. Miss Tan asks, “Why are you late?”', ask: 'What can Ravi say?',
            options: ['Because my bus was late.', 'At ten past eight today.', 'At the bus stop near school.'], answer: 0,
            wrong: { 1: 'That tells a time. Look at the first word of Miss Tan’s question. Does it ask for a time?', 2: 'That tells a place. Look at the first word of Miss Tan’s question. Does it ask for a place?' },
            hint: 'Look at the first word of Miss Tan’s question. What does she want to know?',
            why: '“Why” asks for a reason. Ravi gives the reason: because his bus was late.' },
          { type: 'say', title: 'Question words',
            text: `A ${term('question word')} starts a question. It tells you what kind of answer to give.`,
            fig: grid([['who', 'a person'], ['what', 'a thing, or what someone does'], ['where', 'a place'], ['when', 'a time'], ['why', 'a reason'], ['how', 'the way, or how many']]) },
          { type: 'widget', text: 'Ben asks Mei about her swimming lesson.', ask: 'Read her answer. Tap the question word that fits.',
            widget: card('{w} is your swimming lesson?', 'On Saturday morning.', 'when'),
            hint: 'Is the answer a person, a place or a time?',
            why: '“When is your swimming lesson?” Saturday morning is a time, and when asks for a time.' },
          { type: 'sort', ask: 'Which word would you use to ask for each answer: who or what?', bins: ['Who', 'What'],
            items: [['my grandma', 0], ['a red ball', 1], ['Mr Lim', 0], ['a story book', 1], ['the doctor', 0], ['my lunch box', 1]],
            hint: 'Is it a person, or a thing?',
            why: 'Grandma, Mr Lim and the doctor are people, so we ask with who. A ball, a book and a lunch box are things, so we ask with what.' },
          { type: 'fill', text: 'The answer is, “I go by bus.”', template: '{0} do you get to school?', bank: ['How', 'Who', 'Where'], answers: ['How'],
            ask: 'Which question word fits the answer?',
            wrong: { Who: '“Who” asks for a person. Is “by bus” a person?', Where: '“Where” asks for a place. Is “by bus” a place?' },
            hint: 'Read the answer again: I go by bus. What does it tell you?',
            why: '“How do you get to school?” How asks for the way something is done. By bus is the way.' },
          { type: 'choice', fig: pic('ask-jar', 'Mei looks at a glass jar on a table. There are five round sweets in the jar.'),
            text: 'Mei asks, “How many sweets are in the jar?”', ask: 'Which answer fits?',
            options: ['There are five.', 'They are round.', 'It is on the table.'], answer: 0,
            wrong: { 1: 'That tells what the sweets look like. Mei asked “how many”. What does she want to know?', 2: 'That tells a place. Mei asked “how many”. What does she want to know?' },
            hint: 'Look at the first two words of Mei’s question.',
            why: '“How many” asks for a number. Count the sweets: there are five.' },
          { type: 'widget', ask: 'Tap the question word that fits the answer.',
            widget: card('{w} are you doing?', 'I am drawing a cat.', 'what'),
            hint: 'The answer tells something someone is doing. Which word asks for that?',
            why: '“What are you doing?” The answer tells what someone is doing, so the question starts with what.' },
          { type: 'choice', text: 'Mei wants to know the reason the shop is closed.', ask: 'Which question should she ask?',
            options: ['Why is the shop closed today?', 'When does the shop close today?', 'Who closed the shop today?'], answer: 0,
            wrong: { 1: 'That question asks for a time. What does Mei want to know?', 2: 'That question asks for a person. What does Mei want to know?' },
            hint: 'Read again what Mei wants to know.',
            why: 'Mei wants a reason, so she asks with why: “Why is the shop closed today?”' },
          { type: 'write', fig: pic('kite', 'A girl flies a kite on a sunny day.'), ask: 'Write a question about the picture. Start it with how, when or why.',
            need: [['how', 'when', 'why']], needMsg: 'Start your question with how, when or why.', end: '?', endMsg: ENDQ, min: 3,
            short: 'Add a few more words. What would you like to know?',
            example: 'Why is the girl flying a kite?',
            hint: 'What would you like to know about the girl or her kite?',
            why: 'A question word starts your question, and a question mark ends it.' },
        ],
        takeaways: ['A question word tells you what kind of answer to give.', 'Who asks for a person, what for a thing, where for a place and when for a time.', 'Why asks for a reason. How asks for the way, or how many.'],
        say: { prompt: 'In your own words: what do why and how ask for?', ref: 'Why asks for a reason. How asks for the way something is done, or how many.' },
      },
      {
        id: 'fits', title: 'Which word fits the answer?', mins: 5,
        goal: 'Look at an answer and choose the question word that asks for it.',
        screens: [
          { type: 'widget', fig: pic('swim', 'A child swims in a pool on a sunny day.'), text: 'Ben asked Mei about her Sunday. Here is her answer.',
            ask: 'Which word did Ben use? Tap it.',
            widget: card('{w} did you go on Sunday?', 'To the swimming pool.', 'where'),
            hint: 'Is the answer a person, a time or a place?',
            why: '“Where did you go on Sunday?” The swimming pool is a place, and where asks for a place.' },
          { type: 'say', title: 'Start from the answer',
            text: 'To choose the question word, look at the answer first. What kind of answer is it?',
            fig: flow([['The answer', 'To the swimming pool.'], ['It is', 'a place'], ['So ask', 'Where did you go?']]) },
          { type: 'sort', ask: 'Which word would you use to ask for each answer: where or when?', bins: ['Where', 'When'],
            items: [['at the zoo', 0], ['on Monday', 1], ['after lunch', 1], ['in my bag', 0], ['at night', 1], ['under the bed', 0]],
            hint: 'Is it a place, or a time? Little words like at and in can come before both.',
            why: 'The zoo, my bag and under the bed are places, so where. Monday, after lunch and night are times, so when, even with at in front.' },
          { type: 'widget', fig: pic('cake', 'A birthday cake with three candles.'), ask: 'Tap the question word that fits the answer.',
            widget: card('{w} are you wearing a party hat?', 'Because it is my birthday.', 'why'),
            hint: 'Look at the first word of the answer. What does it give you?',
            why: '“Why are you wearing a party hat?” The answer gives a reason with because, so the question starts with why.' },
          { type: 'choice', text: 'Sam wrote, “Who is in your bag?” The answer was, “My new pencil case.”', ask: 'Which word should Sam use?',
            options: ['What', 'Where', 'Who'], answer: 0, cols: true,
            wrong: { 1: '“Where” asks for a place. Is a pencil case a place?', 2: '“Who” asks for a person. Is a pencil case a person?' },
            hint: 'Is a pencil case a person, a place or a thing?',
            why: '“What is in your bag?” A pencil case is a thing, so we ask with what. Who is only for people.' },
          { type: 'fill', text: 'Miss Tan asks Ravi, “Why are you wearing a raincoat?”', template: '{0} it is raining outside.', bank: ['Because', 'So', 'And'], answers: ['Because'],
            ask: 'How does Ravi start his answer?',
            wrong: { So: '“So” tells what happens next. A why question wants a reason. Which word gives a reason?', And: '“And” adds one more thing. A why question wants a reason. Which word gives a reason?' },
            hint: 'What does a why question want?',
            why: '“Because it is raining outside.” A why question wants a reason, and because starts the reason.' },
          { type: 'widget', ask: 'Tap the question word that fits the answer.',
            widget: card('{w} did you get to the zoo?', 'We took the MRT.', 'how'),
            hint: 'Is the answer a person, a place, a time, or the way they went?',
            why: '“How did you get to the zoo?” Taking the MRT is the way we got there, so the question starts with how.' },
          { type: 'widget', text: 'Mei answers, “In June.”', ask: 'Make Ben’s question. One tile does not belong.',
            widget: { type: 'build', words: ['When', 'is', 'your', 'birthday', '?'], extra: ['Where'],
              wrong: { Where: '“Where” asks for a place. Is June a place?' }, hint: 'Start with the question word, then is.' },
            hint: 'Is June a place, or a time?',
            why: '“When is your birthday?” June is a time, so the question starts with when.' },
          { type: 'write', text: 'Mei answers, “At the hawker centre.”', ask: 'Write a question that fits her answer.',
            need: ['where'], needMsg: 'Look at the answer again. Is it a person, a time or a place? Start with the word that asks for it.',
            end: '?', endMsg: ENDQ, min: 3,
            short: 'Add a few more words to your question.',
            example: 'Where did you eat lunch?',
            hint: 'What kind of answer is “At the hawker centre”?',
            why: 'The hawker centre is a place, so the question starts with where.' },
        ],
        takeaways: ['Look at the answer first. Then choose the word that asks for it.', 'A time needs when, even with at in front: at night.', 'A why question wants a reason, so the answer starts with because.'],
        say: { prompt: 'In your own words: how do you choose the question word for an answer?', ref: 'Look at what the answer is. A person needs who, a thing needs what, a place needs where, a time needs when, a reason needs why, and the way needs how.' },
      },
      {
        id: 'yesno', title: 'Yes or no questions', mins: 5,
        goal: 'Ask a yes or no question by putting the helping word first: Is it raining?',
        screens: [
          { type: 'choice', fig: pic('ask-window', 'Mei and Dad are inside. Through the window, there are clouds and rain.'),
            text: 'Mei hears a sound outside. She asks Dad about it.', ask: 'Which is the right way to ask?',
            options: ['Is it raining?', 'It is raining?'], answer: 0,
            wrong: { 1: 'Read it out loud. The words are in telling order. Only the mark at the end asks.' },
            hint: 'Look at the order of the words.',
            why: '“Is it raining?” When we ask, the word is moves to the front.' },
          { type: 'say', title: 'Yes or no questions',
            text: `Some questions are answered with yes or no. They start with a ${term('helping word')}, like is, are or can. It moves to the front.`,
            fig: rows([['telling', `It ${hl('is')} raining.`], ['asking', `${hl('Is')} it raining?`], ['telling', `They ${hl('can')} swim.`], ['asking', `${hl('Can')} they swim?`]]) },
          { type: 'widget', text: 'Turn it into a question: “Ali is at home.”', ask: 'Tap the words in order. One tile does not belong.',
            widget: { type: 'build', words: ['Is', 'Ali', 'at', 'home', '?'], extra: ['.'],
              wrong: { '.': 'You are asking. Does an asking sentence end with a full stop?' }, hint: HELPQ },
            hint: HELPQ,
            why: '“Is Ali at home?” The helping word is moves to the front, and a question mark ends it.' },
          { type: 'choice', fig: pic('ask-lunch', 'Ravi stands by a table with his open lunch box. Ben looks at it, and his tummy rumbles.'),
            text: 'Ben is looking at Ravi’s lunch.', ask: 'How does Ravi ask Ben?',
            options: ['Are you hungry?', 'You are hungry?', 'Is you hungry?'], answer: 0,
            wrong: { 1: TELLING, 2: '“Is” goes with one person or thing, like he or she. Read “Is you” out loud. Does it sound right?' },
            hint: 'Find the helping word. Where does it go when you ask?',
            why: '“Are you hungry?” The helping word are comes first, and you always goes with are.' },
          { type: 'sort', ask: 'Can you answer each question with just yes or no?', bins: ['Yes or no', 'Needs more'],
            items: [['Is it hot today?', 0], ['Where is my hat?', 1], ['Can you swim?', 0], ['Why is she crying?', 1], ['Are they your shoes?', 0], ['When does school start?', 1]],
            hint: 'Try to answer each one with only yes or no.',
            why: 'Questions that start with a helping word, like is, can and are, can be answered yes or no. Questions with a question word need more words.' },
          { type: 'fill', fig: rows([['telling', `Ben play${hs('s')} football.`]]), text: 'This sentence has no is or can to move.',
            template: '{0} Ben play football?', bank: ['Does', 'Do', 'Is'], answers: ['Does'], ask: 'Which word starts the question?',
            wrong: { Do: '“Do” goes with I, you, we and they. Ben is one boy. Read it out loud.', Is: 'Read it out loud: “Is Ben play football?” Does it sound right?' },
            hint: 'Read the question out loud with each word.',
            why: '“Does Ben play football?” With one person, does goes in front. The s moves to does, so play has no s.' },
          { type: 'widget', text: 'Mei wrote a question.', ask: 'One word is not right. Tap it.',
            widget: { type: 'mark', text: 'Does your sister likes cats?', answers: [3], what: 'mistake', whats: 'mistakes',
              notes: { Does: '“Does” is fine. It starts a question about one person. Which word does not sound right with it?', your: '“your” is fine. Read the question out loud. Which word does not sound right?',
                sister: '“sister” is fine. She is one person. Which word does not sound right?', cats: '“cats” is fine. There is more than one cat. Which word does not sound right?' } },
            hint: 'Read it out loud, slowly. Which word sounds wrong after does?',
            why: '“Does your sister like cats?” Does already has the s, so the doing word after it has no s.' },
          { type: 'widget', text: 'Turn it into a question: “You like mangoes.”', ask: 'Tap the words in order. One tile does not belong.',
            widget: { type: 'build', words: ['Do', 'you', 'like', 'mangoes', '?'], extra: ['Does'],
              wrong: { Does: '“Does” goes with he, she or one person or thing. Read “Does you” out loud. Does it sound right?' }, hint: HELPDO },
            hint: HELPDO,
            why: '“Do you like mangoes?” With you, the question starts with do.' },
          { type: 'write', text: 'Now ask a friend something.', ask: 'Write a question your friend can answer with yes or no.',
            need: [['is', 'are', 'can', 'do', 'does']], needMsg: 'A yes or no question starts with a helping word, like can, do or are.',
            end: '?', endMsg: ENDQ, min: 3,
            short: 'Add a few more words. What would you like to know?',
            example: 'Do you like ice cream?',
            hint: 'Start with a helping word, like can, do or are.',
            why: 'A yes or no question starts with a helping word and ends with a question mark.' },
        ],
        takeaways: ['A yes or no question starts with a helping word: is, are, can, do or does.', 'To ask, move the helping word to the front: It is raining. Is it raining?', 'After does, the doing word has no s: Does she like cats?'],
        say: { prompt: 'In your own words: how do you turn “It is raining.” into a question?', ref: 'Move the helping word is to the front, and end with a question mark: Is it raining?' },
      },
      {
        id: 'polite', title: 'Asking politely', mins: 5,
        goal: 'Ask politely with May I, Can I or Could you, and please.',
        screens: [
          { type: 'choice', fig: pic('ask-class', 'Nas stands at her desk with her hand up. Miss Tan stands by the board.'),
            text: 'Nas needs to go to the toilet in class.', ask: 'What is the polite way to ask Miss Tan?',
            options: ['May I go to the toilet, please?', 'I want to go to the toilet now?', 'Where is the toilet, Miss Tan?'], answer: 0,
            wrong: { 1: 'That tells Miss Tan what Nas wants. It is in telling order, so it does not ask nicely.', 2: 'That asks where the toilet is. Nas knows where it is. What does she need from Miss Tan?' },
            hint: 'Nas needs Miss Tan to say yes. Which one asks nicely?',
            why: '“May I go to the toilet, please?” May I asks if Nas is allowed to go, and please makes it kind.' },
          { type: 'say', title: 'Polite questions',
            text: `A ${term('polite')} question is kind. May I and Can I ask if you can do something. Could you asks someone to help.`,
            fig: rows([['May I …?', 'May I sit here?'], ['Can I …?', 'Can I have a turn?'], ['Could you …?', 'Could you help me?'], ['please', 'Could you help me, please?']], true) },
          { type: 'sort', ask: 'Is it polite, or not polite?', bins: ['Polite', 'Not polite'],
            items: [['Give me the red crayon.', 1], ['May I have the red crayon, please?', 0], ['Move your bag.', 1], ['Could you pass the glue, please?', 0], ['Can I sit here, please?', 0], ['I want that book.', 1]],
            hint: 'Does it ask nicely, or does it tell someone what to do?',
            why: 'The polite ones ask nicely with May I, Can I or Could you, and please. The others tell someone what to do, or what you want.' },
          { type: 'fill', fig: pic('ask-shelf', 'Nas reaches up to a tall bookshelf. The book she wants is on the top shelf. Grandpa stands nearby with his stick.'),
            text: 'Nas cannot reach a book on the top shelf. She asks Grandpa.', template: '{0} you get the book for me, please?', bank: ['Could', 'May'], answers: ['Could'],
            ask: 'Which word starts her question?',
            wrong: { May: '“May” is for asking if you can do something yourself, like “May I”. Who will get the book here?' },
            hint: 'Who will get the book: Nas, or Grandpa?',
            why: '“Could you get the book for me, please?” Nas asks Grandpa to help her, so she uses could you.' },
          { type: 'widget', text: 'Nas has no eraser. She asks Mei.', ask: 'Make Nas’s polite question. One tile does not belong.',
            widget: { type: 'build', words: ['May', 'I', 'borrow', 'your', 'eraser', ',', 'please', '?'], extra: ['.'],
              wrong: { '.': 'Nas is asking. Does an asking sentence end with a full stop?' }, hint: 'Start with the words that ask. Please comes near the end.' },
            hint: 'Start with the words that ask.',
            why: '“May I borrow your eraser, please?” May I asks nicely, and please makes it kind.' },
          { type: 'choice', text: 'Ben would like a biscuit. He asks Mum.', ask: 'Which is the polite question?',
            options: ['May I have a biscuit, please?', 'May you give me a biscuit?', 'You give me a biscuit, please?'], answer: 0,
            wrong: { 1: 'Read “May you give me a biscuit?” out loud. Does it sound right?', 2: TELLING },
            hint: 'Read each one out loud. Which one asks nicely and sounds right?',
            why: '“May I have a biscuit, please?” May goes with I, and please makes it kind.' },
          { type: 'widget', text: 'Nas wrote a question to Ravi.', ask: 'Fix her question.',
            widget: { type: 'fix', text: 'may i sit next to you', caps: [0, 1], end: '?' },
            hint: 'Check the start, the word I and the end.',
            why: '“May I sit next to you?” A capital M to start, I is always a capital, and a question mark at the end.' },
          { type: 'choice', text: 'At the library, Nas cannot find the story books. She asks the librarian.', ask: 'Which question is right?',
            options: ['Could you show me the story books, please?', 'May you show me the story books, please?', 'You show me the story books, please?'], answer: 0,
            wrong: { 1: 'Read “May you show me” out loud. Does it sound right? Who will show the books?', 2: TELLING },
            hint: 'Nas wants the librarian to help her.',
            why: '“Could you show me the story books, please?” Nas wants the librarian to help, so she asks with could you.' },
          { type: 'write', text: 'Ali has a new football. You would like to play with it.', ask: 'Write a polite question to ask Ali.',
            need: [['may', 'can', 'could'], 'please'], needMsg: 'Make it polite: start with May I or Can I, and add please.',
            end: '?', endMsg: ENDQ, min: 4,
            short: 'Add a few more words. What would you like to do?',
            example: 'May I play with your football, please?',
            hint: 'Start with May I or Can I. Remember please.',
            why: 'May I or Can I asks nicely, please makes it kind, and a question mark ends it.' },
        ],
        takeaways: ['May I and Can I ask if you can do something.', 'Could you asks someone to help you.', 'Please makes a question kind.'],
        say: { prompt: 'In your own words: how do you ask your teacher politely if you can go out?', ref: 'Start with May I, add please, and end with a question mark: May I go out, please?' },
      },
    ],
    keyIdeas: [
      { id: 'qword', text: 'A <b>question word</b> starts a question and tells you what kind of answer to give.', say: 'What does a question word tell you?' },
      { id: 'kinds', text: '<b>Who</b> asks for a person, <b>what</b> for a thing or what someone does, <b>where</b> for a place and <b>when</b> for a time.', say: 'What does when ask for? What does who ask for?' },
      { id: 'whyhow', text: '<b>Why</b> asks for a reason, so the answer starts with because. <b>How</b> asks for the way, or how many.', say: 'How do you start the answer to a why question?' },
      { id: 'answer', text: 'To choose the question word, <b>look at the answer</b> first. At night is a time, so the question starts with when.', say: 'The answer is “at the zoo”. Which word starts the question? Why?',
        fig: card('{w} can you see the stars?', 'At night.', 'when') },
      { id: 'yesno', text: 'A <b>yes or no question</b> starts with a helping word, like is, are, can, do or does. It is raining. Is it raining?', say: 'How do you turn “They are ready.” into a question?' },
      { id: 'does', text: 'After <b>does</b>, the doing word has no s: Does she like cats?', say: 'Why do we say “Does she like cats?” and not “Does she likes cats?”' },
      { id: 'polite', text: 'Ask <b>politely</b> with May I, Can I or Could you, and add please: May I come in, please?', say: 'How would you ask a friend politely to help you?' },
    ],
    glossary: [
      { term: 'question', def: 'A sentence that asks something. It ends with a question mark: Where is my bag?' },
      { term: 'question word', def: 'A word that starts a question: who, what, where, when, why or how. It tells you what the question asks for.' },
      { term: 'helping word', def: 'A small word like is, are, can, do or does. In a yes or no question it comes first: Can you swim?' },
      { term: 'reason', def: 'Why something happens. The answer to a why question gives a reason, often with because.' },
      { term: 'polite', def: 'Kind and gentle when you ask. May I, Could you and please make a question polite.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'words', ask: 'Ben asks, “Why are you wearing a jacket?” Which answer fits?',
        options: ['Because I feel cold.', 'Early this morning.', 'At my grandma’s house.'], answer: 0,
        why: 'Why asks for a reason, so the answer gives one: because I feel cold.' },
      { type: 'choice', lesson: 'words', ask: 'Mei asks, “How do you get to school?” Which answer fits?',
        options: ['I take the bus.', 'At seven o’clock.', 'It is near my home.'], answer: 0,
        why: 'How asks for the way. Taking the bus is the way to get to school.' },
      { type: 'widget', lesson: 'fits', ask: 'Tap the question word that fits the answer.',
        widget: card('{w} made this cake?', 'My grandma did.', 'who'),
        why: 'Grandma is a person, so the question starts with who: “Who made this cake?”' },
      { type: 'choice', lesson: 'fits', ask: 'The answer is “At night.” Which word starts the question?',
        options: ['When', 'Where', 'Who'], answer: 0, cols: true,
        why: 'At night is a time, so the question starts with when. Where asks for a place.' },
      { type: 'choice', lesson: 'yesno', ask: 'Which question is written correctly?',
        options: ['Are you ready?', 'You are ready?', 'Is you ready?'], answer: 0,
        why: '“Are you ready?” The helping word comes first, and you goes with are.' },
      { type: 'fill', lesson: 'yesno', ask: 'Which word fits?', template: 'Does your dad {0} coffee?', bank: ['drink', 'drinks'], answers: ['drink'],
        why: 'After does, the doing word has no s: “Does your dad drink coffee?”' },
      { type: 'choice', lesson: 'polite', ask: 'You want to use Mei’s ruler. Which is the polite way to ask?',
        options: ['May I use your ruler, please?', 'You give me your ruler, please?', 'Can I use your ruler or not?'], answer: 0,
        why: '“May I use your ruler, please?” May I asks nicely, and please makes it kind.' },
      { type: 'widget', lesson: 'polite', ask: 'Make the polite question. One tile does not belong.',
        widget: { type: 'build', words: ['Could', 'you', 'help', 'me', ',', 'please', '?'], extra: ['.'] },
        why: '“Could you help me, please?” Could you asks for help, please makes it kind, and a question mark ends it.' },
    ],
    explain: [
      { q: 'Sam asked Mei, “Where is your birthday?” Mei said, “In June.” Which question word should Sam use? Tell me why.',
        points: ['Sam should use when: “When is your birthday?”', 'In June is a time, not a place.', 'When asks for a time, and where asks for a place.'],
        model: 'Sam should ask, “When is your birthday?” In June is a time, not a place. When asks for a time, and where asks for a place.' },
      { q: 'Ben wrote, “You are hungry?” How should he write his question? Tell me why.',
        points: ['It should be “Are you hungry?”', 'When we ask, the helping word are moves to the front.', '“You are hungry” is the order for telling.'],
        model: 'He should write, “Are you hungry?” When we ask a yes or no question, the helping word moves to the front. “You are hungry” is the order for telling.' },
    ],
    simulate: [
      { title: 'Question cards', intro: 'Read the answer on each card. Tap a question word, and the line tells you if it fits.',
        widget: { type: 'ask-card', cards: [
          { q: '{w} sits next to you?', a: 'My friend Lily.', w: 'who' },
          { q: '{w} is in your lunch box?', a: 'A cheese sandwich.', w: 'what' },
          { q: '{w} do you live?', a: 'In Tampines.', w: 'where' },
          { q: '{w} is sports day?', a: 'Next Friday.', w: 'when' },
          { q: '{w} are you smiling?', a: 'Because I won the race.', w: 'why' },
          { q: '{w} do you get home?', a: 'We take the bus.', w: 'how' },
          { q: '{w} many pets do you have?', a: 'Two cats.', w: 'how', about: 'The answer tells how many.' },
        ] },
        prompts: ['Try every word on one card. Which one fits?', 'Find the card where the answer is a time.', 'Two cards need the same word. Which word is it?'] },
      { title: 'Make it a question', intro: 'Turn each telling sentence into a question. Tap the words in order.',
        screens: [
          { type: 'widget', text: '“It is hot today.”', ask: 'Turn it into a question.',
            widget: { type: 'build', words: ['Is', 'it', 'hot', 'today', '?'], extra: ['.'], hint: HELPQ },
            why: '“Is it hot today?” The helping word is moves to the front.' },
          { type: 'widget', text: '“They are at school.”', ask: 'Turn it into a question.',
            widget: { type: 'build', words: ['Are', 'they', 'at', 'school', '?'], extra: ['.'], hint: HELPQ },
            why: '“Are they at school?” The helping word are moves to the front.' },
          { type: 'widget', text: '“Mei can whistle.”', ask: 'Turn it into a question.',
            widget: { type: 'build', words: ['Can', 'Mei', 'whistle', '?'], extra: ['.'], hint: HELPQ },
            why: '“Can Mei whistle?” The helping word can moves to the front.' },
          { type: 'widget', text: '“You like durians.”', ask: 'Turn it into a question.',
            widget: { type: 'build', words: ['Do', 'you', 'like', 'durians', '?'], extra: ['Does'], hint: HELPDO,
              wrong: { Does: '“Does” goes with he, she or one person or thing. Read “Does you” out loud. Does it sound right?' } },
            why: '“Do you like durians?” With you, do goes in front.' },
          { type: 'widget', text: '“Ravi plays chess.”', ask: 'Turn it into a question.',
            widget: { type: 'build', words: ['Does', 'Ravi', 'play', 'chess', '?'], extra: ['plays'], hint: HELPDO,
              wrong: { plays: 'Does already has the s. Read “Does Ravi plays chess?” out loud. Does it sound right?' } },
            why: '“Does Ravi play chess?” Does takes the s, so play has none.' },
        ] },
      { title: 'Ask politely', intro: 'Choose or make the polite question each time.',
        screens: [
          { type: 'sort', ask: 'Is it polite, or not polite?', bins: ['Polite', 'Not polite'],
            items: [['Pass me the ball.', 1], ['Could you pass the ball, please?', 0], ['May I go out to play?', 0], ['I want the swing now.', 1]],
            why: 'May I and Could you ask nicely. The others tell someone what to do, or what you want.' },
          { type: 'fill', text: 'Your shoelace is undone. You ask Dad.', ask: 'Which word starts the question?',
            template: '{0} you tie my shoelace, please?', bank: ['Could', 'May'], answers: ['Could'],
            wrong: { May: '“May” is for asking if you can do something yourself. Who will tie the shoelace?' },
            why: 'Dad will tie it for you, so you ask with could you.' },
          { type: 'widget', text: 'You want to join a game.', ask: 'Make the polite question. One tile does not belong.',
            widget: { type: 'build', words: ['Can', 'I', 'play', 'too', ',', 'please', '?'], extra: ['.'] },
            why: '“Can I play too, please?” Can I asks nicely, and please makes it kind.' },
          { type: 'choice', text: 'The door is heavy. You ask Mr Lim to open it.', ask: 'Which question is right?',
            options: ['Could you open the door, please?', 'May you open the door, please?', 'You open the door, please?'], answer: 0,
            wrong: { 1: 'Read “May you open the door” out loud. Does it sound right?', 2: TELLING },
            why: 'Mr Lim will open it for you, so you ask with could you.' },
          { type: 'widget', ask: 'Fix the question.', widget: { type: 'fix', text: 'can i have a turn', caps: [0, 1], end: '?' },
            why: '“Can I have a turn?” A capital C to start, I is always a capital, and a question mark at the end.' },
        ] },
    ],
  });
})();
