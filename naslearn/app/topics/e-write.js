/* NasLearn · English · Writing a story (Primary 2 writing: picture composition)
   A story from a series of pictures: a beginning (who, where, when), a middle
   (the problem) and an end (how it was solved, how they felt); time words to
   join the parts; the past all the way through; one sentence at a time, each
   with a capital letter and a full stop.
   Topic scenes: wr-kite1 to wr-kite4 (Ben’s kite), wr-rain1 to wr-rain3 (Sam
   in the rain), wr-plant1 to wr-plant4 (Mei grows a flower).
   Topic widget: wr-panels (a picture story in panels: look, pick one, or put
   them in order). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const hl = (t) => `<span class="hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('wr', `
.wr{display:grid;gap:10px;width:100%}
.figbox:has(>.wr){padding:8px}
.wr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.wr-grid.n3>.wr-pan:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - 4px)}
@media (min-width:700px){.wr-grid.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.wr-grid.n3>.wr-pan:last-child{grid-column:auto;width:auto}}
.wr-pan{appearance:none;position:relative;display:grid;align-content:start;gap:2px;margin:0;padding:4px;min-height:46px;border:2px solid var(--line2);border-radius:10px;background:var(--paper);color:var(--ink);font:inherit;text-align:center;touch-action:manipulation;transition:border-color .15s,background .15s}
button.wr-pan{cursor:pointer}
button.wr-pan:hover{border-color:var(--ink3)}
button.wr-pan:active{transform:scale(.98)}
button.wr-pan:disabled{cursor:default;color:var(--ink)}
.wr-pan .pic-svg{max-width:none;width:100%}
.wr-pan .pic-svg *{vector-effect:non-scaling-stroke}
.wr-pan.hl{border-color:var(--subj);border-width:3px}
.wr-pan[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.wr-pan.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 10%,var(--paper))}
.wr-pan.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.wr-n{position:absolute;top:5px;left:5px;min-width:28px;height:28px;padding:0 6px;border-radius:999px;display:grid;place-items:center;font:700 16px/1 var(--text);color:var(--ink2);background:var(--paper);border:1.5px solid var(--line2)}
.wr-n:empty{display:none}
.wr-ord .wr-n{min-width:34px;height:34px;font-size:19px;background:var(--subj);border-color:var(--subj);color:var(--on)}
.wr-pan.right .wr-n{background:var(--ok);border-color:var(--ok);color:var(--on)}
.wr-pan.wrong .wr-n{background:var(--shu);border-color:var(--shu);color:var(--on)}
.wr-lab{display:block;font-size:15.5px;line-height:1.25;color:var(--ink2);padding:2px 2px 3px}
.wr-pan.hl .wr-lab{color:var(--ink);font-weight:700}
.wr-line{font-size:18px;line-height:1.4;text-align:center;min-height:2.8em;display:flex;align-items:center;justify-content:center;padding:0 4px}
.wr-acts{display:flex;justify-content:center}
.wr-acts .btn{min-height:48px}
@media (prefers-reduced-motion:reduce){.wr-pan{transition:none}button.wr-pan:active{transform:none}}
`);

  /* ---------- drawing parts (the pic widget's classes, so both themes work) ---------- */
  const GR = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const SUN = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="15"/>`;
  const TREE = (x, cy, r) => { const top = cy + r - 14; return `<rect class="paper" x="${x - 8}" y="${top}" width="16" height="${160 - top}" rx="2"/><circle class="fill" cx="${x}" cy="${cy}" r="${r}"/>`; };
  const f1 = (n) => +n.toFixed(1);
  const KITE = (x, y, s) => `<path class="dye" d="M${x} ${y - s}L${f1(x + s * 0.8)} ${y}L${x} ${f1(y + s * 1.3)}L${f1(x - s * 0.8)} ${y}z"/><path class="ink" d="M${x} ${y - s}V${f1(y + s * 1.3)}M${f1(x - s * 0.8)} ${y}H${f1(x + s * 0.8)}"/>`;
  const TAIL = (x, y) => `<path class="ink" d="M${x} ${f1(y)}q-7 7 0 13t0 13"/>`;
  const CLOUD = (x, y) => `<path class="fill" d="M${x - 36} ${y + 14}a14 14 0 0 1 4 -26a18 18 0 0 1 32 -6a16 16 0 0 1 30 10a12 12 0 0 1 -6 22z"/>`;
  const DROPS = (list) => `<path class="ink" d="${list.map(([x, y]) => `M${x} ${y}l-4 10`).join('')}"/>`;
  const POT = (x) => `<path class="dye" d="M${x - 22} 126h44l-6 34h-32z"/><rect class="paper" x="${x - 27}" y="118" width="54" height="10" rx="3"/>`;
  const STICK = (d) => `<path class="ink" d="${d}" style="stroke-width:4"/>`;
  const P = (x, k, o) => S.PERSON(x, 160, k, o);
  /** The same child with a sad mouth. */
  const sad = (svg) => svg.replace('d="M-4 -56q4 3 8 0"', 'd="M-4 -53q4 -3.5 8 0"');

  /* ---------- the three picture stories ---------- */
  const STORIES = {
    kite: [
      { id: 'wr-kite1', say: 'Ben with his kite in the park',
        alt: 'A sunny day in the park. A boy, Ben, holds the string of his kite, which flies high in the sky.',
        svg: SUN(48, 38) + TREE(282, 78, 34) + GR + P(110, 1, { armUp2: true })
          + '<path class="ink" d="M134 96Q176 92 205 65.4"/>' + KITE(205, 42, 18) + TAIL(205, 65.4) },
      { id: 'wr-kite2', say: 'the kite stuck in a tree, and Ben looking sad',
        alt: 'The kite is stuck high up in a big tree. The wind is blowing. Ben stands below and looks sad.',
        svg: SUN(48, 38) + '<path class="ink" opacity=".6" d="M70 42q16-7 32 0M84 58q14-6 28 0M66 72q12-5 24 0"/>'
          + TREE(236, 70, 44) + '<path class="ink" d="M250 71.5q12 30 -2 56"/>' + KITE(250, 52, 15) + TAIL(250, 71.5) + GR + sad(P(112, 1)) },
      { id: 'wr-kite3', say: 'Mei reaching up to the kite with a long stick',
        alt: 'A girl, Mei, reaches up into the tree with a long stick to push the kite down. Ben watches.',
        svg: TREE(236, 70, 44) + KITE(250, 52, 15) + TAIL(250, 71.5) + GR + sad(P(92, 1))
          + P(184, 1, { armUp2: true, hair: 'long' }) + STICK('M198 104L248 64') },
      { id: 'wr-kite4', say: 'Ben and Mei smiling, with the kite back',
        alt: 'Ben holds his kite again. Ben and Mei stand side by side, and both are smiling.',
        svg: SUN(48, 38) + TREE(292, 84, 28) + GR + P(136, 1, { armUp2: true }) + KITE(166, 66, 14) + TAIL(166, 84.2)
          + P(222, 1, { hair: 'long' }) },
    ],
    rain: [
      { id: 'wr-rain1', say: 'Sam playing ball in the sun',
        alt: 'A boy, Sam, runs after his ball in the park. The sun is shining.',
        svg: SUN(292, 38) + TREE(52, 76, 32) + GR + P(150, 1, { run: true })
          + '<circle class="dye" cx="222" cy="150" r="10"/><path class="ink" opacity=".6" d="M198 146h-12M202 138h-10"/>' },
      { id: 'wr-rain2', say: 'rain falling on Sam, who looks sad',
        alt: 'Dark clouds fill the sky and it is raining hard. Sam stands in the rain and looks sad. His ball lies on the grass.',
        svg: CLOUD(118, 30) + CLOUD(248, 26) + DROPS([[40, 60], [70, 84], [100, 58], [126, 88], [196, 60], [226, 86], [258, 58], [290, 82], [310, 112], [44, 116], [96, 120], [214, 118]])
          + TREE(52, 92, 26) + GR + sad(P(160, 1)) + '<circle class="dye" cx="236" cy="150" r="10"/>' },
      { id: 'wr-rain3', say: 'Mum and Sam under an umbrella, smiling',
        alt: 'Mum holds a big umbrella over Sam and herself. The rain falls all round them, and they are both smiling.',
        svg: CLOUD(274, 26) + DROPS([[30, 56], [58, 80], [36, 108], [70, 124], [244, 62], [274, 86], [304, 60], [252, 112], [300, 118]])
          + GR + P(122, 1) + P(186, 1.28, { hair: 'long', armUp: true })
          + '<path class="dye" d="M93 52a62 38 0 0 1 124 0q-15.5-8-31 0q-15.5-8-31 0q-15.5-8-31 0q-15.5-8-31 0z"/><path class="ink" d="M155 52v66q0 8-7 8"/>' },
    ],
    plant: [
      { id: 'wr-plant1', say: 'Mei putting a seed in a pot',
        alt: 'Mei holds a packet of seeds and drops a seed into an empty flower pot.',
        svg: SUN(292, 36) + GR + POT(206) + P(130, 1, { armUp2: true, hair: 'long' })
          + '<rect class="paper" x="149" y="83" width="13" height="17" rx="2"/><circle class="dot" cx="172" cy="98" r="2.6"/><circle class="dot" cx="186" cy="106" r="2.6"/><circle class="dot" cx="199" cy="113" r="2.6"/>' },
      { id: 'wr-plant2', say: 'Mei watering the pot',
        alt: 'Mei holds a watering can and pours water into the flower pot.',
        svg: SUN(292, 36) + GR + POT(212) + P(130, 1, { armUp2: true, hair: 'long' })
          + '<path class="fill" d="M146 86h24v18h-24z"/><path class="ink" d="M146 90q-9 5 0 12"/>' + STICK('M170 94l20-12')
          + '<path class="ink" d="M196 90l1 6M201 99l1 6M195 105l1 6"/>' },
      { id: 'wr-plant3', say: 'a small plant growing in the pot',
        alt: 'A small plant with two leaves is growing in the pot. Mei looks at it.',
        svg: SUN(292, 36) + GR + POT(206) + P(120, 1, { hair: 'long' })
          + '<path class="ink" d="M206 118v-20"/><path class="fill" d="M206 106q-12-12-22-4q10 10 22 4z"/><path class="fill" d="M206 100q12-12 22-4q-10 10-22 4z"/>' },
      { id: 'wr-plant4', say: 'a flower in the pot, and Mei smiling',
        alt: 'A tall plant with a big flower grows in the pot. Mei smiles and holds up both arms.',
        svg: SUN(292, 36) + GR + POT(206) + P(120, 1, { hair: 'long', armUp: true, armUp2: true })
          + '<path class="ink" d="M206 118v-50"/><path class="fill" d="M206 104q-12-12-22-4q10 10 22 4z"/><path class="fill" d="M206 92q12-12 22-4q-10 10-22 4z"/>'
          + [[206, 52], [215.5, 58.9], [211.9, 70.1], [200.1, 70.1], [196.5, 58.9]].map(([x, y]) => `<circle class="kin" cx="${x}" cy="${y}" r="8"/>`).join('')
          + '<circle class="dye" cx="206" cy="62" r="6"/>' },
    ],
  };
  /** Each story's panels show only the part of the 340 by 172 picture that has the drawing in it, so the people are larger. */
  const CROP = { kite: '24 14 300 152', rain: '16 0 308 166', plant: '86 14 230 152' };
  Object.values(STORIES).forEach((st) => st.forEach((p) => S.scene(p.id, p.svg)));
  const PANEL = Object.fromEntries([].concat(...Object.values(STORIES)).map((p) => [p.id, p]));
  const panelPic = (id) => pic(id, PANEL[id].alt);

  /* ---------- wr-panels: a picture story in panels ----------
     cfg: story ('kite' | 'rain' | 'plant'), mode ('see' | 'pick' | 'order'), labels (a line under each
          panel, in story order), hl (story index of a panel to mark), nums (false hides the panel numbers),
          answer (pick: the story index to choose), wrong { index: 'message' } (pick), seed (order).
     see:   the pictures only. Always so as a figure (unless free) or with static.
     pick:  tap the one picture that fits; the line says which one is chosen.
     order: the pictures are mixed up; tap them in the order they happened. Tap a numbered
            picture to take it back. In the Play tab (free) it says itself when every picture has
            a number, and Mix them up starts again. */
  S.widget('wr-panels', (host, cfg, ctx) => {
    const st = STORIES[cfg.story] || STORIES.kite;
    const vb = CROP[cfg.story] || CROP.kite;
    const N = st.length;
    const free = !!(ctx.free || cfg.free);
    const mode = cfg.static || (ctx.figure && !free) ? 'see' : (cfg.mode || 'see');
    const marked = mode !== 'see' && !free;
    let round = 0, shown = [], seq = [], sel = null, locked = false, done = false, lineTxt = '';
    const w = el('div', `wr${mode === 'order' ? ' wr-ord' : ''}`);
    host.appendChild(w);
    const tag = mode === 'see' ? 'div' : 'button';
    const name = (k) => st[k].say;
    const order = () => (mode === 'order' ? S.shuffled(st.map((p) => p.id), (cfg.story || '') + (cfg.seed || '') + round).map(([, i]) => i) : st.map((_, i) => i));
    function build() {
      shown = order();
      w.innerHTML = `<div class="wr-grid n${N}">${shown.map((k) => `<${tag}${tag === 'button' ? ' type="button" aria-pressed="false"' : ''} class="wr-pan${cfg.hl === k ? ' hl' : ''}" data-k="${k}"${tag === 'div' ? ` role="img" aria-label="${esc(`Picture ${k + 1}: ${st[k].alt}`)}"` : ''}><span class="wr-n" aria-hidden="true">${mode === 'order' || cfg.nums === false ? '' : k + 1}</span><svg class="pic-svg" viewBox="${vb}" aria-hidden="true">${st[k].svg}</svg>${cfg.labels && cfg.labels[k] ? `<span class="wr-lab">${cfg.labels[k]}</span>` : ''}</${tag}>`).join('')}</div>`
        + (mode === 'see' ? '' : '<div class="wr-line" aria-live="polite"></div>')
        + (free && mode === 'order' ? '<div class="wr-acts"><button type="button" class="btn wr-again">Mix them up</button></div>' : '');
    }
    const pans = () => [...w.querySelectorAll('.wr-pan')];
    const panOf = (k) => w.querySelector(`.wr-pan[data-k="${k}"]`);
    const clearMarks = () => pans().forEach((b) => b.classList.remove('right', 'wrong'));
    function paint() {
      pans().forEach((b) => {
        const k = +b.dataset.k;
        if (mode === 'order') {
          const n = seq.indexOf(k) + 1;
          b.querySelector('.wr-n').textContent = n ? String(n) : '';
          b.setAttribute('aria-pressed', String(n > 0));
          b.setAttribute('aria-label', `${name(k)}${n ? `, number ${n}` : ''}`);
        } else if (mode === 'pick') {
          b.setAttribute('aria-pressed', String(sel === k));
          b.setAttribute('aria-label', `Picture ${k + 1}: ${name(k)}`);
        }
        if (tag === 'button') b.disabled = locked;
      });
      const ln = w.querySelector('.wr-line');
      if (ln) ln.textContent = lineTxt;
    }
    const firstBad = () => { const p = seq.findIndex((k, i) => k !== i); return p === -1 ? (seq.length < N ? seq.length : -1) : p; };
    const orderMsg = (p) => (p === 0 ? 'Look at how the story starts. Which picture comes before anything goes wrong?'
      : p >= N - 1 ? 'Look at the end. Which picture shows how it all turned out?'
        : 'Look at the middle. What has to happen before the next picture?');
    /** Mark the order: the right start stays, the rest is marked to look at again. */
    function markOrder() {
      const p = firstBad();
      seq.forEach((k, i) => { const b = panOf(k); if (b) b.classList.add(p === -1 || i < p ? 'right' : 'wrong'); });
      return p;
    }
    function startLine() {
      lineTxt = mode === 'order' ? 'Tap the picture that happened first.' : 'Tap a picture to choose it.';
    }
    w.addEventListener('click', (ev) => {
      if (ev.target.closest('.wr-again')) { const was = shown.join(); do round++; while (order().join() === was && round < 50); seq = []; done = false; build(); startLine(); S.sfx('tap'); paint(); return; }
      const b = ev.target.closest('.wr-pan');
      if (!b || locked || mode === 'see') return;
      const k = +b.dataset.k;
      clearMarks();
      if (mode === 'order') {
        if (free && done) { seq = []; done = false; }
        const at = seq.indexOf(k);
        if (at >= 0) {
          seq.splice(at, 1);
          lineTxt = `You took back ${name(k)}. ${N - seq.length} still to number.`;
        } else {
          seq.push(k);
          lineTxt = `Number ${seq.length} is ${name(k)}.` + (seq.length < N ? ` Now tap number ${seq.length + 1}.` : '');
        }
        if (free && seq.length === N) {
          done = true;
          const p = markOrder();
          lineTxt = p === -1 ? 'That is the right order. It tells the whole story. Tap Mix them up to play again.' : `Not yet. ${orderMsg(p)} Tap any picture to start again.`;
        }
      } else {
        sel = k;
        lineTxt = `You chose picture ${k + 1}: ${name(k)}.`;
      }
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(lineTxt);
    });
    build(); startLine(); paint();
    if (mode === 'see') return { ready: () => true, check: () => ({ ok: true }) };
    return {
      speak: () => (mode === 'order' ? 'The pictures, mixed up: ' : 'The pictures: ') + shown.map((k) => (mode === 'order' ? name(k) : `picture ${k + 1}, ${name(k)}`)).join('. ') + '. ' + lineTxt,
      ready: () => (!marked ? true : mode === 'order' ? seq.length === N : sel != null),
      check() {
        if (!marked) return { ok: true };
        clearMarks();
        if (mode === 'order') {
          const p = markOrder();
          if (p === -1) { lineTxt = 'That is the right order.'; paint(); return { ok: true }; }
          lineTxt = `${p > 1 ? `Numbers 1 to ${p} are right.` : p === 1 ? 'Number 1 is right.' : 'Number 1 is not right yet.'} The red ${p ? 'numbers need' : 'numbers all need'} another look.`;
          paint();
          return { ok: false, msg: (cfg.msgs && cfg.msgs[p]) || orderMsg(p) };
        }
        const ok = sel === cfg.answer;
        const b = panOf(sel); if (b) b.classList.add(ok ? 'right' : 'wrong');
        return { ok, msg: ok ? '' : (cfg.wrong && cfg.wrong[sel]) || 'Look at that picture again. Does it show what the question asks?' };
      },
      retry() {
        clearMarks();
        if (mode === 'order') {
          const p = firstBad();
          seq = p === -1 ? seq : seq.slice(0, p);
          lineTxt = seq.length ? `${seq.length > 1 ? `Numbers 1 to ${seq.length} stay` : 'Number 1 stays'}. Now tap number ${seq.length + 1}.` : 'Tap the picture that happened first.';
        } else { sel = null; startLine(); }
        paint();
      },
      reveal() {
        clearMarks();
        if (mode === 'order') { seq = st.map((_, i) => i); lineTxt = 'Here is the order the story happened in.'; }
        else { sel = cfg.answer; lineTxt = `Picture ${sel + 1}: ${name(sel)}.`; }
        paint();
        if (mode === 'order') seq.forEach((k) => panOf(k).classList.add('right'));
        else panOf(sel).classList.add('right');
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  const panels = (story, more) => Object.assign({ type: 'wr-panels', story }, more || {});
  const RAIN_BME = panels('rain', { labels: ['Beginning: who, where, when', 'Middle: the problem', 'End: how it was solved'] });

  window.Studio.topic({
    id: 'e-write', subject: 'english', title: 'Writing a story',
    unit: 'Writing',
    blurb: 'Tell a story from pictures: a beginning, a middle with a problem, and an end. Join the parts with time words, and tell it in the past.',
    badge: { name: 'Storyteller', glyph: 'sentence' },
    lessons: [
      {
        id: 'parts', title: 'Beginning, middle and end', mins: 5,
        goal: 'Tell the beginning, the middle and the end of a picture story.',
        screens: [
          { type: 'widget', text: 'These three pictures tell a story. They are mixed up.', ask: 'Tap the pictures in the order they happened.',
            widget: panels('rain', { mode: 'order' }),
            hint: 'Look at the sky in each picture. What changes?',
            why: 'First, Sam played in the sun. Then, it rained. At the end, Mum came with an umbrella.' },
          { type: 'say', title: 'Three parts',
            text: `A story has a ${term('beginning')}, a ${term('middle')} and an ${term('end')}. The middle has a ${term('problem')}. The end tells how it was solved.`,
            fig: RAIN_BME },
          { type: 'choice', fig: panelPic('wr-rain1'), ask: 'Which sentence is a good beginning for Sam’s story?',
            options: ['One sunny afternoon, Sam played ball at the park.', 'Then, dark clouds came and it rained.', 'Sam went home happy and dry.'], answer: 0,
            wrong: { 1: 'Something is going wrong here. That is the problem, so it goes in the middle.', 2: 'This tells how things turned out. It goes at the end.' },
            hint: 'A beginning tells who, where and when.',
            why: 'It tells who (Sam), where (at the park) and when (one sunny afternoon). That makes a good beginning.' },
          { type: 'widget', ask: 'Tap the picture that shows the problem.',
            widget: panels('rain', { mode: 'pick', answer: 1, wrong: { 0: 'Sam is playing in the sun here. Has anything gone wrong yet?', 2: 'Sam is smiling here. The problem has been solved.' } }),
            hint: 'A problem is when something goes wrong.',
            why: 'The rain is the problem. Sam’s game stops and he gets wet.' },
          { type: 'order', text: 'Here is a new story about Mei. The sentences are mixed up.', ask: 'Tap the sentences in order: beginning, middle, end.',
            items: ['One morning, Mei took her dog to the park.', 'Then, the dog ran away after a cat.', 'Mei found her dog under a bench, and she gave him a hug.'],
            hint: 'Which sentence tells who, where and when? Start with that one.',
            why: 'The beginning tells who, where and when. The middle is the problem: the dog ran away. The end tells how it was solved.' },
          { type: 'choice', ask: 'Which beginning tells who, where and when?',
            options: ['One Saturday morning, Ali went to the zoo.', 'Ali went.', 'One Saturday morning, it was fun.'], answer: 0,
            wrong: { 1: 'We know who. But where did Ali go, and when?', 2: 'We know when. But who is it about, and where were they?' },
            hint: 'Look for a person, a place and a time.',
            why: 'Ali is who, the zoo is where, and one Saturday morning is when.' },
          { type: 'choice', text: ['Ravi wrote this about the rain pictures:', '“In picture 1, there is a boy. In picture 2, there is rain. In picture 3, there is an umbrella.”'],
            ask: 'What is wrong with it?',
            options: ['It tells what is in each picture, but it is not a story.', 'It needs more capital letters.', 'It is too long.'], answer: 0,
            wrong: { 1: 'Look again. Every sentence starts with a capital letter. Something else is missing.', 2: 'It is quite short. Does it tell what happened to the boy?' },
            hint: 'Does it tell what happened, and how it ended?',
            why: 'It only says what is in each picture. A story tells what happened: who it is about, the problem, and how it was solved.' },
          { type: 'choice', fig: pic('ball', 'A boy looks puzzled. His ball is under a bench behind him.'), text: 'Sam lost his ball. That is the problem.',
            ask: 'Which sentence is a good end for the story?',
            options: ['Sam found his ball under the bench, and he smiled.', 'One day, Sam went to the park.', 'Sam could not find his ball.'], answer: 0,
            wrong: { 1: 'This tells who, where and when. It is a beginning.', 2: 'This is the problem again. How was it solved?' },
            hint: 'An end tells how the problem was solved, and how Sam felt.',
            why: 'Sam found his ball, so the problem was solved. He smiled, so we know how he felt.' },
          { type: 'write', fig: pic('ball', 'A boy looks puzzled. His ball is under a bench behind him.'), starter: 'One afternoon,',
            ask: 'Write a beginning for Sam’s story. Start with Sam, then say where he was.',
            min: 4, caps: true, capsMsg: 'Start with Sam. Sam is a name, so it starts with a capital letter.', need: ['Sam'],
            short: 'Add a few more words. Where was Sam, and what was he doing?',
            example: 'One afternoon, Sam played with his ball at the park.',
            hint: 'Look at the picture. Where is Sam?',
            why: 'A good beginning tells who, where and when, so the reader knows how the story starts.' },
        ],
        takeaways: ['A story has a beginning, a middle and an end.', 'The beginning tells who, where and when.', 'The middle has a problem. The end tells how it was solved.'],
        say: { prompt: 'In your own words: what are the three parts of a story?', ref: 'A beginning that tells who, where and when, a middle with a problem, and an end that tells how it was solved.' },
      },
      {
        id: 'time', title: 'Time words', mins: 5,
        goal: 'Join the parts of a story with time words: first, then, next, after that, finally.',
        screens: [
          { type: 'widget', fig: panelPic('wr-plant2'), text: 'Mei put a seed in a pot.', ask: 'Read the next sentence. Tap the word that tells when.',
            widget: { type: 'mark', text: 'Then she watered it.', answers: [0], what: 'word that tells when',
              notes: { she: 'She tells who. Which word tells when?', watered: 'Watered tells what Mei did. Which word tells when?', it: 'It means the pot. Which word tells when?' } },
            hint: 'Which word joins this sentence to the one before?',
            why: 'Then tells when Mei watered the pot: after she put the seed in.' },
          { type: 'say', title: 'Time words',
            text: `${term('Time words')} tell when things happen. They join the parts of a story, so it is easy to follow.`,
            fig: grid([['One morning', 'to start a story'], ['First', 'the first thing'], ['Then, next, after that', 'in the middle'], ['Finally', 'the last thing']]) },
          { type: 'widget', text: 'Here is all of Mei’s story, mixed up.', ask: 'Tap the pictures in order.',
            widget: panels('plant', { mode: 'order' }),
            why: 'First, Mei put a seed in a pot. Next, she watered it. Then, a small plant grew. Finally, it had a flower.' },
          { type: 'fill', fig: panelPic('wr-plant2'), text: 'This is the second picture.', template: 'First, Mei put a seed in a pot. {0}, she watered it every day.',
            bank: ['Next', 'Finally', 'One morning'], answers: ['Next'],
            wrong: { Finally: 'Finally is for the very last thing. Is Mei’s story over yet?', 'One morning': 'One morning starts a story. This story has already started.' },
            ask: 'Which time word fits?',
            hint: 'Watering is the second thing Mei did.',
            why: 'Next tells what Mei did after she put the seed in.' },
          { type: 'order', ask: 'Use the time words. Tap the sentences in order.',
            items: ['First, Dad took out two slices of bread.', 'Next, he spread butter on the bread.', 'Then, he put an egg on one slice.', 'Finally, he put the other slice on top.'],
            hint: 'Look at the first word of each sentence. Think about how you make a sandwich.',
            why: 'First, next, then and finally put the steps in order.' },
          { type: 'choice', text: ['Mei wrote:', '“And then I ate lunch. And then I played. And then I went to bed.”'],
            ask: 'How can Mei make it better?',
            options: ['Use different time words, like after that and finally.', 'Add more and then.', 'Take out the full stops.'], answer: 0,
            wrong: { 1: 'Read it out loud. Does more and then make it nicer to listen to?', 2: 'The full stops are right. Listen to how each sentence starts.' },
            hint: 'Listen to how every sentence starts.',
            why: 'Every sentence starts with and then. Different time words are easier to follow: After that, I played. Finally, I went to bed.' },
          { type: 'choice', ask: 'Which words are best to start a story?', options: ['One morning,', 'Finally,', 'After that,'], answer: 0, cols: true,
            wrong: { 1: 'Finally is for the last thing. The story has not started yet.', 2: 'After that needs something to come before it. Nothing has happened yet.' },
            hint: 'Which one could come before anything else has happened?',
            why: 'One morning tells when the story starts. Finally and after that come later.' },
          { type: 'fill', fig: panels('rain'), template: 'One afternoon, Sam played ball at the park. {0}, it started to rain. {1}, Mum came with an umbrella.',
            bank: ['Then', 'Finally', 'One morning'], answers: ['Then', 'Finally'],
            wrong: { 'One morning': 'One morning starts a story. Sam’s story has already started.' },
            ask: 'Fill in both gaps.',
            hint: 'One gap is in the middle. The other is the last thing that happened.',
            why: 'Then joins the beginning to the problem. Finally tells the last thing that happened.' },
          { type: 'write', starter: 'First, I', ask: 'What did you do when you woke up today? Finish the sentence.', min: 3,
            short: 'Add a few more words. What did you do first?',
            example: 'First, I brushed my teeth and washed my face.',
            hint: 'Think about the very first thing you did after you got up.',
            why: 'First tells the reader this is the first thing you did.' },
        ],
        takeaways: ['Time words tell when things happen.', 'Start with one morning or first. Use then, next and after that in the middle. End with finally.', 'Do not start every sentence with and then.'],
        say: { prompt: 'In your own words: why do we use time words in a story?', ref: 'Time words tell when things happen. They join the parts of the story, so it is easy to follow.' },
      },
      {
        id: 'past', title: 'Telling it in the past', mins: 5,
        goal: 'Write a story in the past, and keep it in the past all the way.',
        screens: [
          { type: 'choice', fig: panelPic('wr-rain2'), text: 'Yesterday, it rained at the park. Now Sam is telling Mum about it.',
            ask: 'What does Sam say?', options: ['It rained and I got wet.', 'It rains and I get wet.', 'It will rain and I will get wet.'], answer: 0,
            wrong: { 1: 'That sounds as if it is happening now. When did it rain?', 2: 'That has not happened yet. Sam is telling Mum about yesterday.' },
            hint: 'Did it happen yesterday, now, or later?',
            why: 'It happened yesterday, so Sam uses the past: rained, got.' },
          { type: 'say', title: 'Stories happen in the past',
            text: `A story tells what has already happened. So we write it in the ${term('past')}: went, saw, was, played. Keep every sentence in the past.`,
            fig: line(`One day, Sam ${hl('went')} to the park.`) },
          { type: 'sort', ask: 'Now, or already happened?', bins: ['Now', 'Already happened'],
            items: [['runs', 0], ['ran', 1], ['comes', 0], ['came', 1], ['falls', 0], ['fell', 1]],
            hint: 'Which ones fit after “Yesterday, Sam …”?',
            why: 'Ran, came and fell tell what already happened. Runs, comes and falls are for now.' },
          { type: 'fill', template: 'Last Sunday, Mei {0} to the beach. She {1} a big crab.', bank: ['went', 'saw', 'goes', 'sees'], answers: ['went', 'saw'],
            wrong: { goes: 'Goes is for now. Last Sunday is over.', sees: 'Sees is for now. Last Sunday is over.', saw: 'Saw is in the past. Read the sentence with it in that gap. Does it make sense?', went: 'Went is in the past. Read the sentence with it in that gap. Does it make sense?' },
            ask: 'Fill in both gaps.',
            hint: 'Last Sunday has already happened.',
            why: 'Went and saw are the past of go and see. They do not add ed.' },
          { type: 'widget', text: 'Ali wrote this. One doing word slips out of the past.', ask: 'Tap the doing word that needs fixing.',
            widget: { type: 'mark', text: 'Ali went to the shop and buys an apple.', answers: [6], what: 'doing word that needs fixing',
              notes: { went: 'Went is the past of go. It is already right.', Ali: 'Ali is a name. Look for a doing word.', shop: 'Shop is a naming word. Look for a doing word.', apple: 'Apple is a naming word. Look for a doing word.' } },
            hint: 'Find the two doing words. Which one is for now?',
            why: 'Buys is for now, but Ali went to the shop already. He bought an apple. Keep the whole story in the past.' },
          { type: 'choice', ask: 'Which story stays in the past all the way?',
            options: ['Mei went to the park. She saw a cat. She was happy.', 'Mei went to the park. She sees a cat. She was happy.', 'Mei goes to the park. She saw a cat. She is happy.'], answer: 0,
            wrong: { 1: 'Check each doing word. One of them slips into now.', 2: 'Some of these doing words are for now. A story stays in the past.' },
            hint: 'Check every doing word in each story.',
            why: 'Went, saw and was are all in the past. The story stays in the past all the way.' },
          { type: 'widget', ask: 'Make the sentence. Keep it in the past.',
            widget: { type: 'build', words: ['Then', ',', 'it', 'started', 'to', 'rain', '.'], extra: ['starts'],
              wrong: { starts: 'Starts is for now. The story has already happened.' }, hint: 'Start with the time word. Then say what happened.' },
            why: '“Then, it started to rain.” Started is the past of start.' },
          { type: 'fill', fig: pic('ball', 'A boy looks puzzled. His ball is under a bench behind him.'), text: 'Sam looked everywhere for his ball.',
            template: 'Then, Sam {0} his ball under the bench.', bank: ['found', 'finded', 'finds'], answers: ['found'],
            wrong: { finded: 'Find is a special doing word. It does not add ed.', finds: 'Finds is for now. Sam’s story has already happened.' },
            ask: 'Which word fits?',
            hint: 'Find is a special word, like go and see.',
            why: 'Found is the past of find. Like went and saw, it does not add ed.' },
          { type: 'write', fig: pic('swim', 'A child swimming in a pool on a sunny day'), starter: 'Last Saturday, I',
            ask: 'What did you do at the pool? Finish the sentence. Use swam or went.', need: [['swam', 'went']], min: 3,
            short: 'Add a few more words. What did you do, and where?',
            example: 'Last Saturday, I swam in the pool with my brother.',
            hint: 'Start with what you did. Then say where, or who was with you.',
            why: 'Swam and went tell what already happened. Your sentence is in the past.' },
        ],
        takeaways: ['A story tells what has already happened, so write it in the past.', 'Many doing words add ed: played, started. Some change: go, went; see, saw; find, found.', 'Keep every sentence in the past.'],
        say: { prompt: 'In your own words: why do we write a story in the past?', ref: 'A story tells what has already happened, so we use the past, like went and saw. We keep every sentence in the past.' },
      },
      {
        id: 'story', title: 'My picture story', mins: 7,
        goal: 'Write a story of four sentences from four pictures.',
        screens: [
          { type: 'widget', text: 'Here is Ben’s story in four pictures. They are mixed up.', ask: 'Tap the pictures in order.',
            widget: panels('kite', { mode: 'order' }),
            why: 'Ben flew his kite. It got stuck in a tree. Mei came with a stick. At the end, they were both happy.' },
          { type: 'widget', ask: 'Tap the picture that shows the problem.',
            widget: panels('kite', { mode: 'pick', answer: 1, wrong: { 0: 'Ben is flying his kite here. Has anything gone wrong yet?', 2: 'Mei is helping here, so the problem has already started. Where did it start?', 3: 'Ben and Mei are smiling here. The problem has been solved.' } }),
            hint: 'A problem is when something goes wrong.',
            why: 'The kite is stuck in the tree. That is Ben’s problem.' },
          { type: 'say', title: 'Four pictures, one story',
            text: 'Write a sentence or two for each picture. Join them with time words. Add describing words and feelings.',
            fig: panels('kite', { labels: ['One sunny morning', 'Then', 'After that', 'Finally'] }) },
          { type: 'write', story: true, fig: panelPic('wr-kite1'), text: 'Picture 1. The boy is Ben.', starter: 'One sunny morning,',
            ask: 'Who is it, and where did he go? Start with Ben, and use went.', need: ['went'], min: 4,
            caps: true, capsMsg: 'Start with Ben. Ben is a name, so it starts with a capital letter.',
            short: 'Add a few more words. Where did Ben go, and what did he take?',
            example: 'One sunny morning, Ben went to the park to fly his kite.',
            hint: 'Look at the picture. Where is Ben, and what is he holding?',
            why: 'Your beginning tells who, where and when.' },
          { type: 'choice', fig: panelPic('wr-kite2'), text: 'Picture 2. Look at Ben’s face.', ask: 'Which sentence tells how Ben felt, and why?',
            options: ['Ben was sad because his kite was stuck.', 'Ben is sad because his kite is stuck.', 'Ben was sad.'], answer: 0,
            wrong: { 1: 'Look at the doing words. Is this sentence in the past, like the rest of the story?', 2: 'This tells how Ben felt, and it is in the past. Which sentence also tells why?' },
            hint: 'Look for a feeling, a reason, and the past.',
            why: '“Ben was sad because his kite was stuck.” It tells his feeling and the reason, and it is in the past.' },
          { type: 'write', story: true, fig: panelPic('wr-kite2'), text: 'Picture 2.', starter: 'Then,',
            ask: 'What happened to the kite? Use the word stuck. You can say how Ben felt too.', need: ['stuck'], min: 4,
            short: 'Add a few more words. What happened to the kite, and where?',
            example: 'Then, the wind blew his kite into a tall tree, and it got stuck. Ben was sad.',
            hint: 'Where is the kite in the picture?',
            why: 'This is the middle of the story: the problem.' },
          { type: 'write', story: true, fig: panelPic('wr-kite3'), text: 'Picture 3. The girl is Mei.',
            ask: 'How did Mei help? Start with After that, and use the word stick.', need: ['after', 'stick'], min: 6,
            short: 'Add a few more words. Who came, and what did she do with the stick?',
            example: 'After that, Mei came with a long stick and pushed the kite out of the tree.',
            hint: 'Look at what Mei is holding, and where it reaches.',
            why: 'This part tells how the problem was solved.' },
          { type: 'write', story: true, fig: panelPic('wr-kite4'), text: 'Picture 4.', starter: 'Finally,',
            ask: 'How did the story end? Say how Ben and Mei felt.', need: [['happy', 'glad', 'pleased', 'thankful', 'excited']], min: 4,
            short: 'Add a few more words. What did Ben get back, and how did they feel?',
            example: 'Finally, Ben got his kite back. He thanked Mei, and they were both happy.',
            hint: 'Look at their faces. What is Ben holding?',
            why: 'Your end tells how the problem was solved and how they felt. Now Ben’s story is whole.' },
          { type: 'choice', text: ['Ravi wrote a story about a day at the beach.', '“One morning, Ravi went to the beach. He built a big sandcastle. Then, a wave came and knocked it down.”'],
            ask: 'What is missing from Ravi’s story?',
            options: ['An end: how it was solved and how Ravi felt.', 'A beginning: who, where and when.', 'Time words.'], answer: 0,
            wrong: { 1: 'Read the first sentence again. Does it tell who, where and when?', 2: 'Look again. One morning and then are time words.' },
            hint: 'Check for all three parts: beginning, middle and end.',
            why: 'The story stops at the problem. It needs an end: what Ravi did next, and how he felt.' },
        ],
        takeaways: ['Look at every picture first: who, where, when, and what went wrong.', 'Write a sentence or two for each picture, joined with time words.', 'End with how the problem was solved and how they felt.'],
        say: { prompt: 'In your own words: how do you write a story from pictures?', ref: 'Write a sentence or two for each picture, in the past, and join them with time words. Tell the beginning, the problem, and how it ended.' },
      },
    ],
    keyIdeas: [
      { id: 'parts', text: 'A story has a <b>beginning</b>, a <b>middle</b> and an <b>end</b>.', say: 'What are the three parts of a story?', fig: RAIN_BME },
      { id: 'begin', text: 'The beginning tells <b>who, where and when</b>: One sunny morning, Ben went to the park.', say: 'What does the beginning of a story tell?' },
      { id: 'middle', text: 'The middle tells the <b>problem</b>. The end tells how it was <b>solved</b> and how they felt.', say: 'What do the middle and the end of a story tell?' },
      { id: 'time', text: '<b>Time words</b> join the parts: one morning, first, then, next, after that, finally. Do not start every sentence with and then.', say: 'Which time words can join the parts of a story?' },
      { id: 'past', text: 'A story has already happened, so write it in the <b>past</b>: went, saw, was. Keep it in the past all the way.', say: 'Why do we write a story in the past?' },
      { id: 'one', text: 'Tell <b>one story</b>, not one picture at a time. Start each sentence with a capital letter, end it with a full stop, and add describing words and feelings.', say: 'How do you turn four pictures into one story?' },
    ],
    glossary: [
      { term: 'beginning', def: 'The first part of a story. It tells who, where and when.' },
      { term: 'middle', def: 'The part of a story where something goes wrong: the problem.' },
      { term: 'end', def: 'The last part of a story. It tells how the problem was solved and how they felt.' },
      { term: 'problem', def: 'Something that goes wrong in a story. The kite got stuck in a tree.' },
      { term: 'time word', def: 'A word that tells when something happens: first, then, next, after that, finally.' },
      { term: 'past', def: 'What has already happened. A story is told in the past: went, saw, was.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'parts', ask: 'Which sentence is a good beginning for a story?',
        options: ['One rainy morning, Lily walked to school.', 'Lily was happy in the end.', 'Then, Lily dropped her bag in a puddle.'], answer: 0,
        why: 'It tells who (Lily), where (to school) and when (one rainy morning).' },
      { type: 'widget', lesson: 'parts', ask: 'Tap the picture that shows the end of Sam’s story.', widget: panels('rain', { mode: 'pick', answer: 2 }),
        why: 'Mum came with an umbrella, so the problem was solved. They are both smiling.' },
      { type: 'order', lesson: 'parts', ask: 'Tap the sentences in order: beginning, middle, end.',
        items: ['One day, Kumar played football in the field.', 'Then, he fell and hurt his knee.', 'His teacher put a plaster on it, and Kumar felt better.'],
        why: 'The beginning tells who and where. The middle is the problem: Kumar hurt his knee. The end tells how it was solved.' },
      { type: 'fill', lesson: 'time', ask: 'Which time word fits?', template: 'First, I washed my hands. {0}, I ate my lunch. Finally, I washed my plate.', bank: ['Then', 'Finally', 'One day'], answers: ['Then'],
        why: 'Then tells what happened next. Finally is already used for the very last thing, and one day starts a story.' },
      { type: 'choice', lesson: 'time', text: 'Lily wrote: “And then I swam. And then I ate. And then I slept.”', ask: 'How can Lily make it better?',
        options: ['Use different time words, like next and finally.', 'Add more and then.', 'Take out the full stops.'], answer: 0,
        why: 'Every sentence starts with and then. Different time words make the story easier to follow.' },
      { type: 'widget', lesson: 'past', ask: 'Tap the doing word that needs fixing.',
        widget: { type: 'mark', text: 'Mei ran to the bus stop and waits for the bus.', answers: [7], what: 'doing word that needs fixing' },
        why: 'Ran is in the past, so waits should be waited. Keep the story in the past.' },
      { type: 'fill', lesson: 'past', ask: 'Which word fits?', template: 'Yesterday, Dad {0} a bird in the garden.', bank: ['saw', 'sees', 'seen'], answers: ['saw'],
        why: 'Saw is the past of see. We say “Dad saw a bird”, not “Dad seen a bird”.' },
      { type: 'choice', lesson: 'story', fig: panelPic('wr-kite4'), ask: 'Which is the best end for Ben’s kite story?',
        options: ['Finally, Ben got his kite back, and he was happy.', 'Then, the kite got stuck in a tree.', 'One sunny morning, Ben went to the park.'], answer: 0,
        why: 'It tells how the problem was solved and how Ben felt.' },
    ],
    explain: [
      { q: 'Sam wrote: “Yesterday I go to the park and I see a big dog.” What needs fixing? Tell me why.',
        points: ['Go should be went.', 'See should be saw.', 'It happened yesterday, so the story must be in the past.'],
        model: 'It should be “Yesterday I went to the park and I saw a big dog.” It happened yesterday, so the doing words must be in the past: went and saw.' },
      { q: 'Why does a story need an end? Tell me why.',
        points: ['The end tells how the problem was solved.', 'It can tell how the people felt.', 'Without an end, the reader does not know what happened.'],
        model: 'A story needs an end so the reader knows how the problem was solved. The end also tells how the people felt, so the story feels finished.' },
    ],
    simulate: [
      { title: 'Story order', intro: 'Put each story in order: the beginning, the problem, then the end.',
        screens: [
          { type: 'widget', ask: 'Tap the pictures in order.', widget: panels('kite', { mode: 'order', seed: 'p2' }),
            why: 'Ben flew his kite, it got stuck, Mei helped with a stick, and then they were happy.' },
          { type: 'order', ask: 'Tap the sentences in order.',
            items: ['One Sunday, Ali and Dad went to the beach.', 'Then, the wind blew Ali’s hat into the sea.', 'After that, Dad ran into the water and got the hat.', 'Finally, Ali put on his wet hat and laughed.'],
            hint: 'Find the beginning first: who, where and when.',
            why: 'One Sunday starts the story. The hat in the sea is the problem. Finally tells the end.' },
          { type: 'widget', ask: 'Tap the pictures in order.', widget: panels('plant', { mode: 'order', seed: 'play' }),
            why: 'First Mei put a seed in a pot, next she watered it, then a small plant grew, and finally it had a flower.' },
          { type: 'order', ask: 'Tap the sentences in order.',
            items: ['One evening, Lily drew a picture for Grandma.', 'Then, her little brother spilt water on it.', 'After that, Lily and her brother drew a new picture together.', 'Finally, they gave it to Grandma, and she smiled.'],
            hint: 'Find the beginning first: who, where and when.',
            why: 'The spilt water is the problem. Drawing a new picture solves it, and Grandma’s smile ends the story.' },
        ] },
      { title: 'Time words', intro: 'Choose the time word that fits each gap.',
        screens: [
          { type: 'fill', ask: 'Which time word fits?', template: '{0}, Ravi went to the zoo with his class.', bank: ['One morning', 'Finally', 'After that'], answers: ['One morning'],
            hint: 'This sentence starts the story.', why: 'One morning tells when the story starts.' },
          { type: 'fill', ask: 'Which time word fits?', template: 'First, we mixed the flour and the eggs. {0}, we put the cake in the oven.', bank: ['Next', 'One day', 'First'], answers: ['Next'],
            hint: 'This is the second step.', why: 'Next tells the step that comes after the first one.' },
          { type: 'fill', ask: 'Which time word fits?', template: 'We played at the beach all day. {0}, we went home to sleep.', bank: ['Finally', 'First', 'One morning'], answers: ['Finally'],
            hint: 'This is the very last thing.', why: 'Finally tells the last thing that happened.' },
          { type: 'fill', ask: 'Which time word fits?', template: 'Ben’s kite got stuck in a tree. {0}, Mei came with a long stick.', bank: ['After that', 'First', 'One morning'], answers: ['After that'],
            hint: 'Something has already happened. What comes after it?', why: 'After that joins the problem to what happened next.' },
        ] },
      { title: 'Better sentences', intro: 'Keep the story in the past, and make it come alive with describing words and feelings.',
        screens: [
          { type: 'choice', text: 'Yesterday, Ravi …', ask: 'Which keeps the story in the past?', options: ['fell off his bike.', 'falls off his bike.', 'will fall off his bike.'], answer: 0,
            wrong: { 1: 'Falls is for now. Yesterday is over.', 2: 'Will fall has not happened yet. Yesterday is over.' },
            hint: 'Yesterday has already happened.', why: 'Fell is the past of fall.' },
          { type: 'choice', ask: 'Which sentence tells you more?', options: ['Ben had a kite.', 'Ben had a big red kite.'], answer: 1,
            wrong: { 0: 'That sentence is right, but what is the kite like?' },
            hint: 'Look for describing words.', why: 'Big and red are describing words. They help the reader see the kite.' },
          { type: 'choice', ask: 'Which sentence tells how Mei felt?', options: ['Mei was scared of the loud thunder.', 'Mei heard the thunder.', 'The thunder was loud.'], answer: 0,
            wrong: { 1: 'This tells what Mei heard. How did she feel?', 2: 'This tells about the thunder. How did Mei feel?' },
            hint: 'Look for a feeling word.', why: 'Scared is a feeling word. It tells how Mei felt.' },
          { type: 'choice', text: 'Last night, Mum …', ask: 'Which keeps the story in the past?', options: ['made fried rice for dinner.', 'makes fried rice for dinner.', 'maked fried rice for dinner.'], answer: 0,
            wrong: { 1: 'Makes is for now. Last night is over.', 2: 'Make is a special doing word. It does not add ed.' },
            hint: 'Make is a special word, like go and see.', why: 'Make is special: make, made.' },
          { type: 'write', ask: 'Write a sentence about a time you felt happy. Use the word happy.', need: ['happy'], min: 3,
            short: 'Add a few more words. When did you feel happy?',
            example: 'I was happy when I won the race.',
            hint: 'Think of a day you smiled a lot. What happened?', why: 'Happy is a feeling word. It tells the reader how you felt.' },
        ] },
    ],
  });
})();
