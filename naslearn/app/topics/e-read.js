/* NasLearn · English · Reading for meaning (Primary 2 reading comprehension)
   Read a short story, then go back to it and find the words that answer the
   question: who, what, where and when; the order things happened (order words,
   before and after); how a character feels and the clues that show it; a new
   word worked out from the words around it; why something happened (the
   reason, because and so); and what the story is mostly about (the big idea,
   a good title). The habit in every lesson: the answer is in the story.
   Topic scenes (prefix rd): rd-zoo (a girl and her grandpa by the giraffe),
   rd-void (a boy at the void deck, a cat behind the letterboxes), rd-ice (a
   boy crying by his dropped ice cream), rd-grey (a girl with an umbrella by a
   window, dark clouds outside).
   Topic CSS: rd-pass (a story in a box, inside text), rd-pt, rd-hl, rd-steps,
   rd-roof, rd-qa, rd-svgt.
   One widget of its own, registered here:
     rd-find  the story, one sentence to a line; tap the sentence (or the
              sentences) that show the answer */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="rd-hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  /** A story in a box, for a screen's text, so it stays on screen with its question and is read aloud. */
  const pass = (p) => `<span class="rd-pass">${p.t ? `<span class="rd-pt">${p.t}</span><br>` : ''}${p.s.join(' ')}</span>`;
  const find = (p, more) => Object.assign({ type: 'rd-find', title: p.t, sents: p.s }, more);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('e-read', `
.rd-pass{display:block;background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);border-radius:var(--radius);padding:11px 14px 12px;font-size:20px;line-height:1.55;color:var(--ink)}
.rd-pt,.rd-ft{display:inline-block;font-size:16px;font-weight:700;color:var(--subj);margin-bottom:2px}
.rd-hl{color:var(--subj);font-weight:700;border-bottom:2.5px solid var(--subj)}
.rd-find{display:grid;gap:10px}
.rd-sents{display:grid;gap:6px}
.rd-s{appearance:none;display:block;width:100%;margin:0;text-align:left;font:400 20px/1.4 var(--text);color:var(--ink);background:transparent;border:1.5px solid var(--line);border-radius:10px;min-height:48px;padding:9px 12px;cursor:pointer;touch-action:manipulation;transition:border-color .12s,background .12s}
.rd-s:hover{border-color:var(--ink3)}
.rd-s[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.rd-s.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper));box-shadow:inset 0 0 0 1px var(--ok)}
.rd-s.wrong{border-color:color-mix(in srgb,var(--shu) 70%,var(--line));background:color-mix(in srgb,var(--shu) 8%,var(--paper));box-shadow:none}
.rd-s.still{cursor:default;border-style:dashed}
.rd-find.locked .rd-s{pointer-events:none}
.rd-note{font-size:16px;color:var(--ink2);min-height:24px}
.rd-steps{display:grid;gap:8px;width:100%}
.rd-step{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.rd-step b{font-size:19px;color:var(--subj)}
.rd-step span{font-size:18px;line-height:1.35}
.rd-roof{display:grid;gap:8px;justify-items:center;width:100%;text-align:center}
.rd-roof small{font-size:14px;font-weight:700;color:var(--ink3)}
.rd-top{padding:10px 16px;border-radius:12px;background:var(--soft);border:1.5px solid var(--subj);font:700 20px/1.3 var(--text)}
.rd-legs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
.rd-legs span{padding:8px 6px;border-radius:10px;border:1.5px dashed var(--line2);font-size:17px;color:var(--ink2)}
.rd-qa{display:grid;gap:10px;font-size:19px;line-height:1.4;width:100%}
.rd-qa p{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;align-items:baseline}
.rd-qa b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--soft);border:1.5px solid var(--subj);color:var(--subj);font-size:16px}
.pic-svg .rd-svgt{font:700 14px var(--text);fill:var(--ink2);text-anchor:middle}
@media(max-width:520px){.rd-pass,.rd-s{font-size:19px}}
@media(prefers-reduced-motion:reduce){.rd-s{transition:none}}
`);

  /* ---------- rd-find: tap the sentence in the story that shows the answer ----------
     cfg: title (optional), sents ['…', …] (the story, one sentence each, in order),
          answer (index) or answers [indices] (when more than one sentence shows it),
          notes { index: 'why this sentence is not the one' }, static (show only).
     Tap a sentence to choose it. With one answer, tapping another moves the choice;
     with more, each tap adds or lets go. As a figure, or with static, nothing is marked. */
  S.widget('rd-find', (host, cfg, ctx) => {
    const want = new Set(cfg.answers || [cfg.answer]);
    const multi = want.size > 1;
    const still = cfg.static || ctx.figure;
    const w = el('div', 'rd-find');
    w.innerHTML = `${cfg.title ? `<div class="rd-ft">${cfg.title}</div>` : ''}<div class="rd-sents" role="group" aria-label="The story">${cfg.sents.map((s, i) => (still ? `<p class="rd-s still">${s}</p>` : `<button type="button" class="rd-s" data-i="${i}" aria-pressed="false">${s}</button>`)).join('')}</div>${still ? '' : '<div class="rd-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const speak = () => `${cfg.title ? cfg.title + '. ' : ''}${cfg.sents.join(' ')}`;
    if (still) return { speak, ready: () => true, check: () => ({ ok: true }) };
    const btns = [...w.querySelectorAll('.rd-s')];
    const note = w.querySelector('.rd-note');
    const sel = new Set();
    let locked = false;
    const ASK = multi ? `Tap the ${want.size === 2 ? 'two' : want.size} sentences that show it.` : 'Tap the sentence that shows it.';
    const status = () => (!sel.size ? ASK : multi ? `You chose ${sel.size} sentence${sel.size === 1 ? '' : 's'}. Tap one again to let it go.` : 'You chose a sentence. Tap another one to change it.');
    const paint = () => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(sel.has(i))));
    note.textContent = ASK;
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.rd-s');
      if (!b || locked) return;
      const i = +b.dataset.i;
      if (multi) { if (sel.has(i)) sel.delete(i); else sel.add(i); } else { const had = sel.has(i); sel.clear(); if (!had) sel.add(i); }
      btns.forEach((x) => x.classList.remove('wrong', 'right'));
      paint(); S.sfx('tap');
      if (sel.has(i) && S.pref('readAloud', false)) S.speak(cfg.sents[i]);
      note.textContent = status();
      ctx.changed();
    });
    return {
      speak,
      ready: () => sel.size > 0,
      check() {
        const extra = [...sel].filter((i) => !want.has(i)), missing = [...want].filter((i) => !sel.has(i));
        if (!extra.length && !missing.length) {
          btns.forEach((b, i) => b.classList.toggle('right', want.has(i)));
          note.textContent = multi ? 'These are the sentences that show it.' : 'This is the sentence that shows it.';
          return { ok: true };
        }
        if (extra.length) {
          extra.forEach((i) => btns[i].classList.add('wrong'));
          note.textContent = 'The sentence marked does not show it.';
          return { ok: false, msg: (cfg.notes && cfg.notes[extra[0]]) || 'That sentence does not answer the question. Read the question again, then find the words that do.' };
        }
        note.textContent = 'You found one. Look for another.';
        return { ok: false, msg: missing.length === 1 ? 'That one shows it. One more sentence shows it too.' : `There are ${missing.length} more sentences to find.` };
      },
      retry() {
        btns.forEach((b, i) => { if (b.classList.contains('wrong')) sel.delete(i); b.classList.remove('wrong', 'right'); });
        paint(); note.textContent = status();
      },
      reveal() {
        sel.clear(); want.forEach((i) => sel.add(i)); paint();
        btns.forEach((b, i) => { b.classList.remove('wrong'); b.classList.toggle('right', want.has(i)); });
        note.textContent = multi ? 'These are the sentences that show it.' : 'This is the sentence that shows it.';
      },
      lock(on) { locked = on; w.classList.toggle('locked', on); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const GR = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  // the cat from the shared cat scene, standing on the ground at x, at scale k
  const CAT = (x, k) => `<g transform="translate(${x} 160) scale(${k}) translate(-172 -150)"><path class="ink" d="M202 140c20 0 26-14 18-26"/><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.4"/><circle class="dot" cx="180" cy="86" r="2.4"/><path class="ink" d="M168 94q4 3 8 0"/></g>`;
  // a child crying: closed eyes, a frown and tears
  const SAD = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
      <circle class="paper" cx="0" cy="-62" r="13"/>
      <path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>
      <path class="ink" d="M-8 -63q2.5 1.8 5 0M3 -63q2.5 1.8 5 0M-4 -53q4 -3.5 8 0M-7 -60q-1 4 0 7M7 -60q1 4 0 7"/>
      <path class="paper" d="M-20 -52c-2.6 4-2.6 6.6 0 7.4 2.6-.8 2.6-3.4 0-7.4zM20 -50c-2.6 4-2.6 6.6 0 7.4 2.6-.8 2.6-3.4 0-7.4z"/>
      <path class="fill" d="M-12 -46h24l4 30h-32z"/>
      <path class="ink" d="M-12 -42l-10 18M12 -42l10 18M-7 -16l-4 16M7 -16l4 16"/></g>`;

  S.scene('rd-zoo', `<circle class="kin" cx="40" cy="34" r="16"/>${GR}
    <path class="ink" d="M318 90q12 8 6 24"/>
    <path class="ink" d="M246 112v48M260 112v48M296 112v48M310 112v48"/>
    <rect class="fill" x="234" y="80" width="86" height="34" rx="16"/>
    <path class="fill" d="M238 94l-16-58h16l18 52z"/>
    <ellipse class="fill" cx="222" cy="32" rx="17" ry="10"/>
    <path class="ink" d="M228 23l1-10M236 25l4-9"/><circle class="dot" cx="216" cy="29" r="2.2"/>
    <circle class="kin" cx="258" cy="92" r="5"/><circle class="kin" cx="280" cy="101" r="5"/><circle class="kin" cx="302" cy="90" r="5"/><circle class="kin" cx="238" cy="62" r="3.5"/><circle class="kin" cx="244" cy="80" r="3.5"/>
    <path class="ink" d="M176 126h150M176 142h150M186 118v42M222 118v42M258 118v42M294 118v42M326 118v42"/>
    ${S.PERSON(82, 160, 1, { hair: 'long', armUp2: true })}${S.PERSON(140, 160, 1.3)}`);

  S.scene('rd-void', `<rect class="fill" x="6" y="8" width="328" height="16"/>
    <rect class="fill" x="20" y="24" width="22" height="136"/><rect class="fill" x="306" y="24" width="22" height="136"/>
    ${GR}${CAT(274, 0.5)}
    <rect class="paper" x="188" y="52" width="76" height="108"/>
    <path class="ink" d="M188 70h76M188 88h76M188 106h76M188 124h76M213 52v72M238 52v72"/>
    <path class="ink" d="M197 61h7M222 61h7M247 61h7M197 79h7M222 79h7M247 79h7M197 97h7M222 97h7M247 97h7M197 115h7M222 115h7M247 115h7"/>
    <rect class="dye" x="64" y="122" width="78" height="9" rx="2"/><path class="ink" d="M70 131v29M136 131v29"/>
    ${S.PERSON(162, 160, 1)}
    <text x="286" y="102" class="rd-svgt">meow</text>`);

  S.scene('rd-ice', `<circle class="kin" cx="292" cy="36" r="16"/>${GR}
    ${SAD(118, 160, 1.5)}
    <path class="fill" d="M190 150l44-12v22z"/><path class="ink" d="M206 147l4 6M218 144l6 10"/>
    <path class="dye" d="M232 160c-3-16 8-26 20-24 12 2 19 14 13 24z"/>
    <circle class="dye" cx="276" cy="157" r="4"/><circle class="dye" cx="287" cy="158" r="2.5"/>`);

  S.scene('rd-grey', `${GR}
    <rect class="paper" x="36" y="20" width="156" height="108" rx="4"/>
    <path class="soft" d="M52 68c0-12 12-18 24-14 6-10 24-12 32 0 14-4 26 6 22 18H52z"/>
    <path class="ink" d="M52 68c0-12 12-18 24-14 6-10 24-12 32 0 14-4 26 6 22 18H52z"/>
    <path class="soft" d="M102 110c0-10 10-15 20-12 5-8 20-10 27 0 11-3 22 5 18 15h-65z"/>
    <path class="ink" d="M102 110c0-10 10-15 20-12 5-8 20-10 27 0 11-3 22 5 18 15h-65z"/>
    <path class="ink" d="M114 20v108M36 76h156"/>
    ${S.PERSON(252, 160, 1, { hair: 'long' })}
    <path class="dye" d="M284 116l6 34-6 8-6-8z"/><path class="ink" d="M284 116v-10q0-6-6-6t-6 6"/>`);

  /* ---------- the stories ---------- */
  const ZOO = { t: 'A trip to the zoo', s: ['On Saturday, Mei went to the zoo with Grandpa.', 'They saw a tall giraffe.', 'It was eating leaves from a tree.', 'Mei took a photo of it with Grandpa’s phone.', 'At noon, they had lunch near the lake.'] };
  const WET = { t: 'A wet Monday', s: ['It rained hard on Monday.', 'Ravi could not play in the field at recess.', 'He sat in the canteen with his friend Ali.', 'They read a comic together until the bell rang.'] };
  const LOST = { t: 'The lost cat', s: ['Sam’s cat, Tiger, did not come home for dinner.', 'First, Sam looked under his bed.', 'Then he went down to the void deck.', 'He heard a soft meow behind the letterboxes.', 'At last, he found Tiger and carried him home.'] };
  const HAWKER = { t: 'Lunch at the hawker centre', s: ['On Sunday, Lina and Dad went to the hawker centre.', 'First, they put a packet of tissues on a table.', 'Next, Dad bought two plates of chicken rice.', 'After that, Lina bought sugar cane juice.', 'Finally, they sat down and ate.'] };
  const POOL = { t: 'At the pool', s: ['Wei Ming stood at the edge of the pool.', 'He had his new blue goggles on.', 'His legs began to shake.', 'He held on tight to the wall.'] };
  const BOOK = { t: 'The library book', s: ['Kumar could not find his library book.', 'He looked under every table in the classroom.', 'He bit his lip.', '“What will Mrs Tan say?” he asked.'] };
  const GREY = { t: 'A grey morning', s: ['Farah looked out of the window.', 'The sky was dark and grey.', 'She took her umbrella to school.'] };
  const PLANT = { t: 'Hafiz’s plant', s: ['Hafiz’s plant was dry and brown.', 'He had not watered it for a week.', 'Now he waters it every morning.', 'It has three new green leaves.'] };
  const MARKET = { t: 'At the wet market', s: ['Every Saturday, Siti helps her grandma at the wet market.', 'She carries the bags of vegetables.', 'She counts the coins.', 'She waves to the people who walk past.'] };
  const KITE = { t: 'Kite day', s: ['Hui Min and her dad flew a kite at Marina Barrage.', 'The wind was strong, so the kite went very high.', 'Then the string broke.', 'The kite flew away over the water.', 'Dad gave Hui Min a hug and said they would make a new one.'] };
  const BDAY = { t: 'Grandma’s birthday', s: ['On Sunday, it was Grandma’s birthday.', 'Jun made her a card with a red flower on it.', 'Grandma smiled and hugged him.', 'Then the whole family ate noodles for lunch.'] };
  const MRT = { t: 'On the MRT', s: ['Amir and his mum took the MRT to the library.', 'The train was full, so they stood near the door.', 'A kind man gave Mum his seat.', 'Mum thanked him with a big smile.'] };

  window.Studio.topic({
    id: 'e-read', subject: 'english', title: 'Reading for meaning',
    unit: 'Reading',
    blurb: 'Read a short story, then go back to it to find the words that answer each question. Who, where and when; what happened first; how someone feels; and why.',
    badge: { name: 'Story detective', glyph: 'star' },
    lessons: [
      {
        id: 'find', title: 'Who, what, where', mins: 5,
        goal: 'Answer who, what, where and when questions by finding the words in the story.',
        screens: [
          { type: 'choice', fig: pic('rd-zoo', 'A girl points at a tall giraffe behind a fence. Her grandpa stands next to her.'),
            text: pass({ t: ZOO.t, s: [ZOO.s[0]] }), ask: 'Who went to the zoo with Mei?', options: ['Grandpa', 'Mum', 'her teacher'], answer: 0, cols: true,
            wrong: { 1: 'Lots of children go to the zoo with Mum. But what does the story say?', 2: 'A class may go to the zoo with a teacher. Does this story say that?' },
            hint: 'Read the sentence again. Look for the word with.',
            why: 'The story says Mei went with Grandpa. The answer is in the words.' },
          { type: 'say', title: 'Find it in the story',
            text: `The answer is in the story. ${term('Question words')} tell you what to look for.`,
            fig: grid([['who', 'a person'], ['what', 'a thing, or what happened'], ['where', 'a place'], ['when', 'a time']]) },
          { type: 'sort', ask: 'Does it answer when, or where?', bins: ['When', 'Where'],
            items: [['on Saturday', 0], ['at the zoo', 1], ['at noon', 0], ['near the lake', 1], ['on Monday', 0], ['in the canteen', 1]],
            hint: 'Is it a time, or a place?',
            why: 'On Saturday, at noon and on Monday are times, so they answer when. The zoo, the lake and the canteen are places, so they answer where.' },
          { type: 'choice', text: pass(ZOO), ask: 'When did Mei go to the zoo?', options: ['On Saturday', 'At noon', 'On Sunday'], answer: 0, cols: true,
            wrong: { 1: 'At noon is in the story, but it tells when they had lunch. When did Mei go to the zoo?', 2: 'Many families go out on Sunday. But which day does the story say?' },
            hint: 'When asks for a time. Find the sentence about going to the zoo.',
            why: 'The first sentence says Mei went to the zoo on Saturday.' },
          { type: 'widget', text: 'Here is part of the story again.', ask: 'What was the giraffe eating? Tap the word that tells you.',
            widget: { type: 'mark', text: 'They saw a tall giraffe. It was eating leaves from a tree.', answers: [8], what: 'answer', whats: 'answers',
              notes: { tree: 'The giraffe ate from the tree, not the tree itself. What did it eat?', giraffe: 'Giraffe tells who was eating. What was it eating?', tall: 'Tall tells what the giraffe looked like.', eating: 'Eating tells what it was doing. What was it eating?', saw: 'Saw tells what Mei and Grandpa did.' } },
            hint: 'Look at the words just after eating.',
            why: 'The story says it was eating leaves from a tree. So the giraffe was eating leaves.' },
          { type: 'widget', ask: 'Where did they have lunch? Tap the sentence that tells you.',
            widget: find(ZOO, { answer: 4, notes: { 0: 'This sentence tells where Mei went that day. Which sentence is about lunch?', 1: 'This sentence is about the giraffe. Find the one about lunch.', 2: 'This sentence is about the giraffe. Find the one about lunch.', 3: 'This sentence is about a photo. Find the one about lunch.' } }),
            hint: 'Find the sentence that talks about lunch.',
            why: '“At noon, they had lunch near the lake.” The words near the lake tell us where.' },
          { type: 'choice', text: pass(ZOO), ask: 'What did Mei do with Grandpa’s phone?', options: ['She took a photo of the giraffe.', 'She played a game on it.', 'She called Mum.'], answer: 0,
            wrong: { 1: 'Many children play games on a phone. But does the story say that?', 2: 'The story does not say that. Find the sentence about the phone.' },
            hint: 'Find the word phone in the story.',
            why: 'The story says Mei took a photo of the giraffe. Answer with what the story says, not with what you would do.' },
          { type: 'choice', text: pass(WET), ask: 'Where did Ravi sit at recess?', options: ['In the canteen', 'In the field', 'In the classroom'], answer: 0,
            wrong: { 1: 'The field is in the story, but Ravi could not play there. Where did he sit?', 2: 'Some children stay in class when it rains. But which place does the story say?' },
            hint: 'Where asks for a place. Find the sentence that says where he sat.',
            why: 'The story says he sat in the canteen with his friend Ali.' },
          { type: 'write', text: pass(WET), ask: 'Now write the answer as a whole sentence. Where did Ravi sit at recess?', need: ['canteen'], min: 3,
            short: 'Write a whole sentence. You can start with Ravi sat in.',
            example: 'Ravi sat in the canteen at recess.',
            hint: 'Use words from the question. You can start with Ravi sat in.',
            why: 'A whole sentence answer uses words from the question, and the answer from the story.' },
        ],
        takeaways: ['The answer is in the story. Go back and find the words that show it.', 'Who asks for a person, where for a place, and when for a time.', 'Answer with what the story says, not with what you would do.'],
        say: { prompt: 'In your own words: how do you answer a question about a story?', ref: 'Go back to the story and find the words that show the answer. Use what the story says, not what you would do.' },
      },
      {
        id: 'order', title: 'First, next, last', mins: 5,
        goal: 'Tell the order things happened in a story, using order words, before and after.',
        screens: [
          { type: 'choice', fig: pic('rd-void', 'A boy at the void deck, near a bench. A cat peeks out from behind the letterboxes.'),
            text: pass(LOST), ask: 'What did Sam do first?', options: ['He looked under his bed.', 'He went down to the void deck.', 'He found Tiger.'], answer: 0,
            wrong: { 1: 'Sam did go to the void deck. Was that the first thing he did? Read from the start.', 2: 'Finding Tiger came at the end. Read from the start.' },
            hint: 'Look for a word in the story that tells you the order.',
            why: 'The story says “First, Sam looked under his bed.” The word first tells us.' },
          { type: 'say', title: 'Order words',
            text: `First, then and at last are ${term('order words')}. They tell us when each thing happened.`,
            fig: box(`<div class="rd-steps">${[['First', 'Sam looked under his bed.'], ['Then', 'He went to the void deck.'], ['At last', 'He found Tiger.']].map(([a, b]) => `<div class="rd-step"><b>${a}</b><span>${b}</span></div>`).join('')}</div>`) },
          { type: 'order', text: pass(LOST), ask: 'Put what Sam did in order.',
            items: ['Sam looked under his bed.', 'Sam went down to the void deck.', 'Sam heard a meow.', 'Sam carried Tiger home.'],
            hint: 'Use the order words in the story: first, then, at last.',
            why: 'First he looked under his bed. Then he went to the void deck, where he heard a meow. At last he carried Tiger home.' },
          { type: 'widget', ask: 'Tap the order words.',
            widget: { type: 'mark', text: 'First, Sam looked under his bed. Then he went down to the void deck.', answers: [0, 6], what: 'order word', whats: 'order words',
              notes: { under: 'Under tells where Sam looked, not when.', down: 'Down tells where he went, not when.', looked: 'Looked tells what Sam did. Which word tells when?', went: 'Went tells what Sam did. Which word tells when?' } },
            hint: 'Order words tell when. Look at the start of each sentence.',
            why: 'First and then are order words. They tell us when each thing happened.' },
          { type: 'widget', ask: 'What did Sam do just after he looked under his bed? Tap the sentence.',
            widget: find(LOST, { answer: 2, notes: { 0: 'This tells us the problem: the cat did not come home. What did Sam do after looking under his bed?', 1: 'This is Sam looking under his bed. What came just after it?', 3: 'That came later, at the void deck. What did Sam do just after looking under his bed?', 4: 'This is the very end. What came just after looking under the bed?' } }),
            hint: 'Find looking under the bed. Then read the next sentence.',
            why: '“Then he went down to the void deck.” The word then tells us it came next.' },
          { type: 'choice', text: ['Read this sentence carefully.', pass({ s: ['Priya brushed her teeth after she ate her breakfast.'] })], ask: 'What did Priya do first?',
            options: ['She ate her breakfast.', 'She brushed her teeth.'], answer: 0,
            wrong: { 1: 'Brushing comes first in the sentence. But look at the word after. Which happened earlier?' },
            hint: 'The word after tells you the order. It may not be the order of the words.',
            why: 'Priya ate her breakfast first. After tells us the brushing came later.' },
          { type: 'choice', text: pass({ s: ['Before he went to bed, Jun read a book about stars.'] }), ask: 'What did Jun do first?',
            options: ['He read a book.', 'He went to bed.'], answer: 0,
            wrong: { 1: 'Going to bed comes first in the sentence. But the word before tells us something. Which happened earlier?' },
            hint: 'Before means earlier. What happened before bed?',
            why: 'Jun read a book first. “Before he went to bed” means the reading came earlier.' },
          { type: 'order', text: pass(HAWKER), ask: 'Put these in order.',
            items: ['They put tissues on a table.', 'Dad bought chicken rice.', 'Lina bought sugar cane juice.', 'They sat down and ate.'],
            hint: 'Find the order words: first, next, after that, finally.',
            why: 'First they put tissues on a table. Next Dad bought chicken rice. After that Lina bought a drink. Finally they ate.' },
          { type: 'choice', text: pass(HAWKER), ask: 'What did Lina do after Dad bought chicken rice?',
            options: ['She bought sugar cane juice.', 'She put tissues on a table.', 'She sat down and ate.'], answer: 0,
            wrong: { 1: 'The tissues came first, before the food. After means later.', 2: 'Eating came at the very end. What came just after the chicken rice?' },
            hint: 'Find the chicken rice. What does the next sentence say?',
            why: '“After that, Lina bought sugar cane juice.” After that tells us it came next.' },
        ],
        takeaways: ['Order words tell when things happened: first, then, next, after that, finally.', 'Before and after can change the order. “After she ate” means the eating came first.', 'Go back to the story to check what happened first and last.'],
        say: { prompt: 'In your own words: how do you find out what happened first in a story?', ref: 'Look for order words like first, then and finally. Watch for before and after, which can change the order.' },
      },
      {
        id: 'feel', title: 'Feelings and clues', mins: 6,
        goal: 'Tell how a character feels and find the clues that show it. Use clues to work out a new word.',
        screens: [
          { type: 'choice', fig: pic('rd-ice', 'A boy with tears on his face. His ice cream has fallen on the ground.'),
            text: 'Ben’s ice cream fell on the ground.', ask: 'How does Ben feel?', options: ['sad', 'happy', 'sleepy'], answer: 0, cols: true,
            wrong: { 1: 'Look at Ben’s face. Is he smiling?', 2: 'Look at his face again. What is coming from his eyes?' },
            hint: 'Look closely at Ben’s face.',
            why: 'Ben feels sad. The tears on his face are a clue.' },
          { type: 'say', title: 'Clues',
            text: `A story cannot show us a face. So we look for ${term('clues')}: what a character does, says or looks like.`,
            fig: grid([['happy', 'smiled, laughed'], ['sad', 'cried, had tears'], ['scared', 'shook, hid'], ['angry', 'shouted, stamped her feet']]) },
          { type: 'widget', ask: 'Tap the words that show Aisha was happy.',
            widget: { type: 'mark', text: 'Aisha got a new bicycle for her birthday. It was red, with a silver bell. Aisha smiled and hugged her dad.', answers: [16, 18], what: 'clue word', whats: 'clue words',
              notes: { birthday: 'Birthdays are often happy, but that is a guess. Find what Aisha did.', new: 'New tells about the bicycle, not about Aisha. What did Aisha do?', red: 'Red tells about the bicycle. What did Aisha do?', bicycle: 'Bicycle names a thing. What did Aisha do?', got: 'Got tells what happened. What did Aisha do when she got it?' } },
            hint: 'Find two things Aisha did.',
            why: 'Smiled and hugged are the clues. They show Aisha was happy.' },
          { type: 'choice', text: pass(POOL), ask: 'How did Wei Ming feel?', options: ['scared', 'excited', 'angry'], answer: 0, cols: true,
            wrong: { 1: 'Many children feel excited at a pool, but that is a guess. What do the words say about his legs?', 2: 'Angry people may shout or stamp their feet. Did Wei Ming do that?' },
            hint: 'Find what Wei Ming’s legs and hands did.',
            why: 'Wei Ming felt scared. His legs began to shake and he held on tight to the wall.' },
          { type: 'widget', ask: 'Tap the two sentences that show Wei Ming was scared.',
            widget: find(POOL, { answers: [2, 3], notes: { 0: 'This tells where he stood. It is not a clue to how he felt.', 1: 'This tells what he had on. It is not a clue to how he felt.' } }),
            hint: 'Look for what his body did.',
            why: 'His legs began to shake, and he held on tight to the wall. Those are the clues.' },
          { type: 'choice', text: pass(BOOK), ask: 'How did Kumar feel?', options: ['worried', 'proud', 'happy'], answer: 0, cols: true,
            wrong: { 1: 'We feel proud when we do something well. Did Kumar do something well?', 2: 'Happy people may smile or laugh. What did Kumar do with his lip?' },
            hint: 'Find what Kumar did, and what he asked.',
            why: 'Kumar was worried. He looked everywhere, bit his lip and asked what Mrs Tan would say.' },
          { type: 'choice', text: ['Clues help with a new word too. Read the words around it.', pass({ s: [`Nur’s new kitten was ${hl('tiny')}.`, 'It was so small that it could sit in her hand.'] })],
            ask: 'What does tiny mean?', options: ['very small', 'very cute', 'very noisy'], answer: 0, cols: true,
            wrong: { 1: 'Kittens are often cute, but that is a guess. Which words after tiny help you?', 2: 'The story does not talk about any sound. Where could the kitten sit?' },
            hint: 'Read the next sentence. Where could the kitten sit?',
            why: 'Tiny means very small. The clue is that the kitten could sit in her hand.' },
          { type: 'choice', text: pass({ s: ['Dev walked home in the heavy rain.', 'He did not have an umbrella.', `When he got home, he was ${hl('drenched')}.`, 'Water dripped from his hair and his clothes.'] }),
            ask: 'What does drenched mean?', options: ['very wet', 'very cold', 'very tired'], answer: 0, cols: true,
            wrong: { 1: 'He may have felt cold, but that is a guess. What dripped from his hair?', 2: 'The story does not say he was tired. Read the sentences around drenched.' },
            hint: 'Read the sentences before and after drenched.',
            why: 'Drenched means very wet. The clues are the heavy rain, no umbrella, and water dripping from his hair.' },
          { type: 'widget', text: 'Sometimes the clue is a word that means the same.', ask: 'Tap the word that means the same as glad.',
            widget: { type: 'mark', text: 'Amir was glad when the rain stopped. He was happy that he could play outside.', answers: [9], what: 'word that means the same as glad',
              notes: { glad: 'That is the word glad itself. Find another word that means the same.', stopped: 'Stopped tells what the rain did. Which word tells how Amir felt?', play: 'Play tells what Amir could do. Which word tells how he felt?', outside: 'Outside tells where. Which word tells how Amir felt?', rain: 'Rain names a thing. Which word tells how Amir felt?' } },
            hint: 'Read the second sentence. Which word tells how Amir felt?',
            why: 'Happy means the same as glad. The second sentence says it again in another way.' },
        ],
        takeaways: ['Clues in the story show how a character feels: she smiled, he cried.', 'Do not guess. Find the words that show it.', 'The words around a new word are clues to what it means.'],
        say: { prompt: 'In your own words: how can you tell how someone in a story feels?', ref: 'Find the clues in the story: what the person does, says or looks like, such as she smiled or he cried.' },
      },
      {
        id: 'why', title: 'Why and the big idea', mins: 5,
        goal: 'Find the reason why something happened, and say what a story is mostly about.',
        screens: [
          { type: 'choice', fig: pic('rd-grey', 'A girl holds an umbrella next to a window. Outside, there are dark clouds.'),
            text: pass(GREY), ask: 'Why did Farah take her umbrella?', options: ['The sky was dark and grey.', 'It was raining hard.', 'Her mum told her to.'], answer: 0,
            wrong: { 1: 'The story does not say it was raining. What did Farah see when she looked out?', 2: 'That could happen, but the story does not say it. Find what Farah saw.' },
            hint: 'What did Farah see before she took the umbrella?',
            why: 'Farah saw that the sky was dark and grey, so she took her umbrella. The reason is in the story.' },
          { type: 'say', title: 'Why and because',
            text: `A why question asks for a ${term('reason')}. Find the reason in the story, and answer with because.`,
            fig: box(`<div class="rd-qa"><p><b>Q</b><span>Why did Farah take her umbrella?</span></p><p><b>A</b><span>${hl('Because')} the sky was dark and grey.</span></p></div>`) },
          { type: 'widget', ask: 'Why was the plant dry and brown? Tap the sentence that tells you.',
            widget: find(PLANT, { answer: 1, notes: { 0: 'This tells us how the plant looked. Why did it look like that?', 2: 'This tells what Hafiz does now. Why was the plant dry before?', 3: 'This tells how the plant looks now. Why was it dry before?' } }),
            hint: 'What had Hafiz not done?',
            why: '“He had not watered it for a week.” That is the reason the plant was dry and brown.' },
          { type: 'choice', text: pass({ s: ['It rained all morning.', 'The field was wet and muddy, so the class played games inside.'] }), ask: 'Why did the class play inside?',
            options: ['Because the field was wet and muddy.', 'They played games.', 'Because they were tired.'], answer: 0,
            wrong: { 1: 'That tells what they did. A why question asks for a reason.', 2: 'The story does not say that. Find the word so. The reason comes just before it.' },
            hint: 'A reason tells why. Look at the words just before so.',
            why: 'The field was wet and muddy, so they played inside. The reason comes before so.' },
          { type: 'choice', fig: pic('park', 'A girl running in a park, with a tree, two birds and a ball'),
            ask: 'What is this picture mostly about?', options: ['A girl playing in the park', 'Two birds in the sky', 'A tree'], answer: 0,
            wrong: { 1: 'The birds are in the picture, but they are a small part. What is the whole picture about?', 2: 'The tree is a small part of the picture. What is the whole picture about?' },
            hint: 'Look at the whole picture, not one small part.',
            why: 'Most of the picture is about a girl playing in the park. The birds and the tree are small parts.' },
          { type: 'say', title: 'The big idea',
            text: `What a story is mostly about is its ${term('big idea')}. It fits the whole story, not just one part.`,
            fig: box('<div class="rd-roof"><small>Big idea</small><div class="rd-top">A girl playing in the park</div><small>Small parts</small><div class="rd-legs"><span>two birds</span><span>a tree</span><span>a ball</span></div></div>') },
          { type: 'choice', text: pass(MARKET), ask: 'What is this story mostly about?',
            options: ['Siti helping her grandma at the market', 'Siti counting coins', 'Siti cooking vegetables'], answer: 0,
            wrong: { 1: 'Siti does count coins, but that is one small part. What is the whole story about?', 2: 'The story does not say Siti cooks. What does she do every Saturday?' },
            hint: 'Which one fits every sentence?',
            why: 'Every sentence is about Siti helping her grandma at the wet market. That is the big idea.' },
          { type: 'widget', ask: 'Why did the kite fly away? Tap the sentence that tells you.',
            widget: find(KITE, { answer: 2, notes: { 0: 'This tells where they were. Why did the kite fly away?', 1: 'The wind made the kite go high. What happened just before it flew away?', 3: 'This tells us it flew away. Why did it?', 4: 'This comes after the kite flew away. Why did it fly away?' } }),
            hint: 'Find the sentence that says the kite flew away. What happened just before?',
            why: '“Then the string broke.” With no string to hold it, the kite flew away.' },
          { type: 'choice', text: pass({ s: KITE.s }), ask: 'Which is the best title for this story?',
            options: ['The kite that flew away', 'Marina Barrage', 'Making a new kite'], answer: 0,
            wrong: { 1: 'That is where it happened. It is in one sentence. A good title fits the whole story.', 2: 'A new kite is only talked about at the end. What happens in most of the story?' },
            hint: 'A good title tells the big idea. Which one fits the whole story?',
            why: 'Most of the story is about the kite flying away. A good title tells the big idea.' },
        ],
        takeaways: ['A why question asks for a reason. Answer with because.', 'Look for because or so in the story. The reason is in the words.', 'The big idea is what the whole story is mostly about, not one small part.'],
        say: { prompt: 'In your own words: how do you answer a why question about a story?', ref: 'A why question asks for a reason. Find the reason in the story, and answer with because.' },
      },
    ],
    keyIdeas: [
      { id: 'back', text: 'The answer is <b>in the story</b>. Go back and find the words that show it. Do not answer with what you would do.', say: 'Where do you find the answer to a question about a story?' },
      { id: 'qwords', text: '<b>Question words</b> tell you what to look for: who asks for a person, where for a place, when for a time.', say: 'What does where ask for? What does when ask for?' },
      { id: 'order', text: '<b>Order words</b> tell when things happened: first, then, next, after that, finally. Before and after can change the order.', say: 'Which words tell you the order things happened?' },
      { id: 'feel', text: '<b>Clues</b> show how a character feels: what they do, say or look like. She smiled; he cried.', say: 'How can you tell how a character feels?' },
      { id: 'word', text: 'The words around a <b>new word</b> are clues to what it means.', say: 'How can you work out a new word in a story?' },
      { id: 'why', text: 'A <b>why</b> question asks for a reason. Find it in the story, and answer with because.', say: 'What does a why question ask for?' },
      { id: 'big', text: 'The <b>big idea</b> is what the whole story is mostly about, not one small part.', say: 'What is the big idea of a story?' },
    ],
    glossary: [
      { term: 'question words', def: 'Words that start a question: who, what, where, when, why and how.' },
      { term: 'order words', def: 'Words that tell when things happened: first, then, next, after that, finally.' },
      { term: 'clue', def: 'Words that help you work something out. “She smiled” is a clue that she is happy.' },
      { term: 'reason', def: 'Why something happened. A reason often comes after because, or before so.' },
      { term: 'big idea', def: 'What a story is mostly about. It fits the whole story. It is also called the main idea.' },
      { term: 'title', def: 'The name of a story. A good title tells the big idea.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'find', text: pass({ t: 'The lost shoe', s: ['On Monday morning, Nadia could not find her school shoe.', 'She looked in the cupboard and under her bed.', 'At last, she found it under the sofa.'] }),
        ask: 'Where did Nadia find her shoe?', options: ['Under the sofa', 'Under her bed', 'In the cupboard'], answer: 0,
        why: 'The story says she found it under the sofa. She only looked in the other places.' },
      { type: 'widget', lesson: 'find', ask: 'When does the bus come? Tap the sentence.',
        widget: find({ t: 'The school bus', s: ['Kumar takes the bus to school.', 'The bus comes at seven o’clock.', 'He sits at the back with his friend Jun.', 'They talk about football all the way.'] }, { answer: 1 }),
        why: '“The bus comes at seven o’clock.” Seven o’clock is a time, so it answers when.' },
      { type: 'order', lesson: 'order', text: pass({ t: 'A strawberry snack', s: ['First, Ben and Mum washed the strawberries.', 'Next, they cut them in half.', 'Then they put them in a bowl.', 'Finally, they ate them with yoghurt.'] }),
        ask: 'Put these in order.', items: ['They washed the strawberries.', 'They cut them in half.', 'They put them in a bowl.', 'They ate them with yoghurt.'],
        why: 'First they washed them, next they cut them, then they put them in a bowl, and finally they ate them.' },
      { type: 'choice', lesson: 'order', text: pass({ s: ['Dev fed his fish after he did his homework.'] }), ask: 'What did Dev do first?',
        options: ['He did his homework.', 'He fed his fish.'], answer: 0,
        why: 'After tells us the feeding came later. Dev did his homework first.' },
      { type: 'widget', lesson: 'feel', ask: 'Tap the words that show Jun was happy.',
        widget: { type: 'mark', text: 'Jun opened his present. It was a new football. He laughed and cheered.', answers: [10, 12], what: 'clue word', whats: 'clue words' },
        why: 'Laughed and cheered are the clues. They show Jun was happy.' },
      { type: 'choice', lesson: 'feel', text: pass({ s: [`The cake was ${hl('huge')}.`, 'It was so big that the whole class had a slice.'] }), ask: 'What does huge mean?',
        options: ['very big', 'very sweet', 'very old'], answer: 0, cols: true,
        why: 'Huge means very big. The clue is that the whole class had a slice.' },
      { type: 'choice', lesson: 'why', text: pass({ s: ['The shop was closed, so Wei Ming went home.'] }), ask: 'Why did Wei Ming go home?',
        options: ['Because the shop was closed.', 'Because he was hungry.', 'He went home to play.'], answer: 0,
        why: 'The shop was closed, so he went home. The reason comes before so.' },
      { type: 'choice', lesson: 'why', text: pass({ s: ['Our class planted seeds in small pots.', 'We watered them every day.', 'After a week, small green leaves came up.'] }), ask: 'What is this story mostly about?',
        options: ['The class growing plants from seeds', 'Watering pots', 'A week at school'], answer: 0,
        why: 'Every sentence is about the class growing plants from seeds. That is the big idea.' },
    ],
    explain: [
      { q: 'Read this: “Nur’s team won the race. She jumped up and down and hugged her friends.” How did Nur feel? How do you know? Tell me why.',
        points: ['Nur felt happy.', 'She jumped up and down.', 'She hugged her friends.', 'The clues are words from the story.'],
        model: 'Nur felt happy. I know because she jumped up and down and hugged her friends. Those words in the story are the clues.' },
      { q: 'A story says Mei went to the zoo with Grandpa. Ben says she went with her mum, because he always goes with his mum. Why is Ben’s answer wrong?',
        points: ['The story says Grandpa, not Mum.', 'Ben answered with what he does, not with what the story says.', 'The answer must come from the words in the story.'],
        model: 'Ben’s answer is wrong because the story says Mei went with Grandpa. Ben answered with what he does himself. The answer must come from the words in the story.' },
    ],
    simulate: [
      { title: 'Story detective', intro: 'One story, five questions. Go back to the story each time.',
        screens: [
          { type: 'choice', text: pass(BDAY), ask: 'Who made the card?', options: ['Jun', 'Grandma', 'Mum'], answer: 0, cols: true,
            hint: 'Find the sentence about the card.', why: 'The story says Jun made her a card.' },
          { type: 'widget', ask: 'When was Grandma’s birthday? Tap the sentence.', widget: find(BDAY, { answer: 0 }),
            hint: 'When asks for a time. Find a day.', why: '“On Sunday, it was Grandma’s birthday.”' },
          { type: 'widget', ask: 'Tap the words that show Grandma was happy.', widget: { type: 'mark', text: 'Grandma smiled and hugged him.', answers: [1, 3], what: 'clue word', whats: 'clue words' },
            hint: 'Find two things Grandma did.', why: 'Smiled and hugged are the clues.' },
          { type: 'choice', text: pass(BDAY), ask: 'What did the family do last?', options: ['They ate noodles.', 'Jun made a card.', 'Grandma hugged Jun.'], answer: 0,
            hint: 'Find the order word then.', why: 'The last sentence starts with then. They ate noodles after the card and the hug.' },
          { type: 'choice', text: pass(BDAY), ask: 'What is the story mostly about?', options: ['Grandma’s birthday', 'A red flower', 'Noodles for lunch'], answer: 0,
            hint: 'Which one fits every sentence?', why: 'Every sentence is about Grandma’s birthday. The flower and the noodles are small parts.' },
        ] },
      { title: 'Clue hunt', intro: 'Find the words that show how each person feels.',
        screens: [
          { type: 'widget', ask: 'Tap the word that shows Ali was sad.', widget: { type: 'mark', text: 'Ali dropped his ice cream. Tears rolled down his cheeks.', answers: [5], what: 'clue word', whats: 'clue words' },
            hint: 'What came from his eyes?', why: 'Tears is the clue. It shows Ali was sad.' },
          { type: 'widget', ask: 'Tap the words that show Siti was scared.', widget: { type: 'mark', text: 'The thunder was loud. Siti hid under her blanket and shook.', answers: [5, 10], what: 'clue word', whats: 'clue words' },
            hint: 'Find two things Siti did.', why: 'Hid and shook are the clues. They show Siti was scared.' },
          { type: 'widget', ask: 'Tap the words that show Dev was angry.', widget: { type: 'mark', text: 'Dev’s brother broke his toy car. Dev shouted and stamped his feet.', answers: [7, 9], what: 'clue word', whats: 'clue words',
            notes: { broke: 'Broke tells what his brother did. What did Dev do?' } },
            hint: 'Find two things Dev did.', why: 'Shouted and stamped are the clues. They show Dev was angry.' },
          { type: 'widget', ask: 'Tap the word that shows Mei was happy.', widget: { type: 'mark', text: 'Mei got full marks in her spelling test. She smiled all the way home.', answers: [9], what: 'clue word', whats: 'clue words' },
            hint: 'What did Mei’s face do?', why: 'Smiled is the clue. It shows Mei was happy.' },
        ] },
      { title: 'Find the sentence', intro: 'Tap the sentence in the story that answers the question.',
        screens: [
          { type: 'widget', ask: 'Where were they going? Tap the sentence.', widget: find(MRT, { answer: 0 }),
            hint: 'Where asks for a place.', why: '“Amir and his mum took the MRT to the library.” They were going to the library.' },
          { type: 'widget', ask: 'Why did they stand near the door? Tap the sentence.', widget: find(MRT, { answer: 1 }),
            hint: 'Look for the word so.', why: '“The train was full, so they stood near the door.” The train was full: that is the reason.' },
          { type: 'widget', ask: 'Who gave Mum his seat? Tap the sentence.', widget: find(MRT, { answer: 2 }),
            hint: 'Who asks for a person.', why: '“A kind man gave Mum his seat.”' },
          { type: 'widget', ask: 'How did Mum feel? Tap the sentence with the clue.', widget: find(MRT, { answer: 3 }),
            hint: 'Look for what Mum’s face did.', why: '“Mum thanked him with a big smile.” The smile is the clue that she was happy.' },
        ] },
    ],
  });
})();
