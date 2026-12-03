/* =========================================================
   Secondary Studio test bench: Coach mode (Biology, osmosis)
   Dialogic explanation of a real observation, judged on causal
   completeness, never scored. Live Coach through Bench.ai, with
   a scripted offline Coach so the mode works with no AI.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;

  const QUESTION = 'A red blood cell and a plant cell are each placed in distilled water. The red blood cell swells and bursts. The plant cell swells but does not burst. Explain both observations.';
  const MAX_DRAFT = 1500;
  const MAX_REPLY = 200;

  /* The chain. q: label shown before the link is written (never reveals it). a: label once written. */
  const LINKS = [
    { q: 'Where is water potential higher?', a: 'Higher water potential in the distilled water', full: 'Distilled water has a higher water potential than the cell contents.' },
    { q: 'How does water move?', a: 'Osmosis, down the gradient', full: 'Water enters each cell by osmosis, down the water potential gradient.' },
    { q: 'What does it move through?', a: 'Partially permeable membrane', full: 'Water passes through the partially permeable cell surface membrane.' },
    { q: 'Why does the red cell burst?', a: 'No cell wall, so it bursts', full: 'The red blood cell has no cell wall, so it keeps swelling until it bursts.' },
    { q: 'Why not the plant cell?', a: 'Rigid cell wall; turgid', full: 'The plant cell has a rigid cellulose cell wall that resists further expansion, so the cell becomes turgid and does not burst.' },
  ];

  /* Model answer as segments, each tagged with the link it carries (0 based) or null. */
  const MODEL = [
    ['Distilled water has a higher water potential than the contents of both cells.', 0],
    [' Water therefore enters each cell ', null],
    ['by osmosis, moving down the water potential gradient', 1],
    [' ', null],
    ['through the partially permeable cell surface membrane', 2],
    ['. ', null],
    ['The red blood cell has no cell wall, so nothing resists its expansion; it keeps swelling until it bursts.', 3],
    [' ', null],
    ['The plant cell has a rigid cellulose cell wall. As the cell swells, its contents press against the wall, which resists further expansion, so the cell becomes turgid and does not burst.', 4],
  ];

  /* Scripted Coach (offline). Two probes per link, then a hint. */
  const PROBES = [
    ['Start with the cause, not the result. Where is the water potential higher: in the distilled water, or inside the cells?',
      'You have the cells sitting in water; now compare the two sides. Which side has the higher water potential, and what makes it higher?'],
    ['You have the difference in water potential. By what process does water now move into each cell?',
      'What do we call the net movement of water from a region of higher water potential to a region of lower water potential, through a membrane?'],
    ['Water has to cross a structure to get into either cell. What is that structure, described precisely?',
      'Which word describes a membrane that lets water molecules through but not all of the dissolved substances?'],
    ['Both cells gain water, yet only the red blood cell bursts. What difference in structure explains that?',
      'Think about what surrounds the outside of each cell. Why is there nothing to stop the red blood cell from swelling?'],
    ['Your explanation needs the plant cell too. What stops it from bursting as it takes in water?',
      'As the plant cell swells, its contents push outwards. What pushes back, and what is the cell called when it is firm and fully swollen?'],
  ];
  const HINTS = [
    'Here is a small hint: distilled water has nothing dissolved in it, while the cell contents do. How does that affect which side has the higher water potential?',
    'Here is a small hint: it is a special case of diffusion, for water only, across a membrane. What is its name?',
    'Here is a small hint: the membrane lets small water molecules through but holds back larger dissolved molecules. What term describes a membrane like that?',
    'Here is a small hint: one of these cells has an extra layer outside its cell surface membrane, and the other does not. Which layer, and what does its absence mean for the red blood cell?',
    'Here is a small hint: the plant cell wall is made of cellulose and does not stretch much. What does it do as the swelling cell presses against it, and what word describes the cell then?',
  ];
  const CONFIRM = [
    'Yes, that is the cause: the distilled water has the higher water potential.',
    'Yes, that is the process: osmosis.',
    'Yes, that is the structure: a partially permeable membrane.',
    'Yes, that is the difference: no cell wall, so nothing stops it swelling.',
    'Yes: the rigid cell wall resists the swelling, and the cell becomes turgid.',
  ];
  const NEAR = {
    wpNoCompare: 'You used the term water potential, which is the right tool. Now compare: is it higher in the distilled water or inside the cells?',
    wpWrongWay: 'Check the direction. Water moves from higher to lower water potential, and it is moving into the cells. So which side must have the higher water potential?',
    burstOnly: 'You state that the red blood cell bursts, which the question already tells you. Why does it keep swelling until it bursts, when the plant cell stops?',
    wallOnly: 'You mention the plant cell wall. What does that wall actually do as the cell takes in water and swells?',
  };
  /* Vague words: key, pattern, the link it belongs to, and the mirror probe. */
  const VAGUE = [
    { key: 'absorb', re: /\babsorb(s|ed|ing)?\b/, link: 1, probe: (w) => `You wrote "${w}". A cell does not soak water up like a sponge. What is the precise name for the way water moves into the cell?` },
    { key: 'diffuse', re: /\bwater[^.!?]{0,30}\bdiffus\w*|\bdiffus\w*[^.!?]{0,30}\bwater\b/, link: 1, probe: () => 'You wrote that the water diffuses. That is close, but water crossing a membrane has its own name. What is it?' },
    { key: 'goesin', re: /\b(goes|go|went|going|flows?|flowing|comes?|came|gets?|got)\s+(in|into)\b/, link: 1, probe: (w) => `You wrote "${w}". What is the name of the process by which the water moves into the cell?` },
    { key: 'concentrat', re: /\bconcentrat\w*/, link: 0, probe: (w) => `You wrote "${w}". In Biology we compare water on each side with one particular term. What is that term, and which side is higher?` },
    { key: 'cellmembrane', re: /\bcell (surface )?membrane\b/, link: 2, probe: () => 'You named the cell membrane. What property of that membrane lets water through but not the dissolved substances?' },
    { key: 'pops', re: /\b(pops?|popped|popping|explodes?|exploded|exploding)\b/, link: 3, probe: (w) => `You wrote "${w}". What is the precise word for what happens to the red blood cell, and what about its structure allows it?` },
    { key: 'strong', re: /\bstrong\b/, link: 4, probe: () => 'You wrote "strong". Which word describes a cell wall that does not stretch, and what does it do as the cell swells?' },
    { key: 'semi', re: /\bsemi ?permeable\b/, link: 2, probe: () => '"Semi permeable" is understood, but the syllabus uses a different term for this membrane. What is it?' },
  ];
  const DISTRESS = /\b(want(ed)? to die|wanna die|kill (my ?self|me)|end it all|hurt(ing)? my ?self|self ?harm|suicid\w*|hate my ?self|i('?m| am) worthless|can'?t cope|cannot cope|no point (in )?(living|anything)|want to disappear|nobody cares about me)\b/;

  const CONTEXT = [
    'Activity: the student is explaining an observation in Biology (osmosis) at Singapore O Level, G3 standard.',
    `Question (4 marks): ${QUESTION}`,
    'The complete causal chain has five links, in this order:',
    ...LINKS.map((l, i) => `${i + 1}. ${l.full}`),
    'Judge a link present only if the student’s own words state it clearly enough for an O Level examiner; wording may differ.',
    '"Semi permeable" or "selectively permeable" counts for link 3. Talk of concentration without the term water potential does not count for link 1; treat it as a vague phrase to ask about.',
    'For link 4 the absence of a cell wall must be stated; saying the cell bursts is not enough. For link 5 the cell wall must be said to resist or prevent bursting, or the cell described as turgid.',
    'Never reveal the chain, the links or a model answer. The student sees only your question.',
  ].join('\n');

  /* ---------- analysis (offline, also used for highlights) ---------- */
  // Same length normalisation, so match indices map back onto the student's text.
  const norm = (t) => String(t || '').toLowerCase().replace(/[‐-―-]/g, ' ').replace(/[‘’]/g, "'");
  function sentences(lo) {
    const out = []; const re = /[^.!?\n]+[.!?\n]?/g; let m;
    while ((m = re.exec(lo))) out.push({ s: m[0], i: m.index });
    return out;
  }
  const NOWALL = /\b(no|lacks?|lacking|without|absence of|not have|n't have|doesnt have|does not have|do not have|has no|have no|not got|hasn't got|has not got)\s+(a\s+|any\s+)?(rigid\s+|strong\s+|cellulose\s+)?cell walls?\b/;
  const ONLYMEM = /\bonly (has |have )?(a |the )?(thin |partially permeable )?(cell )?(surface )?membrane\b/;
  const WALLFN = /\b(rigid|resist\w*|prevent\w*|stops?|stopping|withstand\w*|push(es)? back|exerts?|pressure|cellulose|keeps? (it|the cell) from|protect\w*|tough|strong|firm|inelastic|cannot expand|can't expand|not stretch|does not stretch|holds? (it|the cell) in|limits?|restrict\w*)\b/;

  function find(lo, re) { const m = re.exec(lo); return m ? [m.index, m.index + m[0].length] : null; }

  function analyse(text) {
    const lo = norm(text);
    const sents = sentences(lo);
    const links = [0, 1, 2, 3, 4].map(() => ({ ok: false, span: null, near: null }));

    /* 1: water potential higher outside (or lower inside) */
    for (const { s, i } of sents) {
      if (!/water potential/.test(s)) continue;
      const okRes = [
        /(distilled water|distilled|outside|surrounding\w*|external|solution|beaker)[^.!?]{0,50}\b(higher|greater|high)\s+water potential/,
        /\b(higher|greater|high)\s+water potential[^.!?]{0,40}(outside|distilled|surrounding|than (the |its )?(cells?|inside|cytoplasm|contents?|cell sap))/,
        /water potential (of|in) (the )?(distilled water|distilled|surrounding\w*|outside|solution)[^.!?]{0,20}\b(is |was )?(higher|greater)/,
        /\b(cells?|inside|cytoplasm|contents?|cell sap)[^.!?]{0,50}\b(lower|less)\s+water potential/,
        /\b(lower|less)\s+water potential[^.!?]{0,30}(inside|in the cells?|than (the )?(distilled|outside|surrounding))/,
        /\bdown (a|the|its) water potential gradient[^.!?]{0,40}\b(into|enter\w*)\b/,
        /\b(into|enter\w*)\b[^.!?]{0,40}\bdown (a|the|its) water potential gradient/,
      ];
      const wrongRe = /\b(cells?|inside|cytoplasm|contents?|cell sap)[^.!?]{0,40}\b(higher|greater)\s+water potential/;
      const hit = okRes.find((re) => re.test(s));
      if (hit && !(wrongRe.test(s) && !okRes[0].test(s) && !okRes[2].test(s))) { links[0] = { ok: true, span: [i, i + s.trimEnd().length], near: null }; break; }
      if (wrongRe.test(s)) links[0].near = 'wpWrongWay';
      else if (!links[0].near) links[0].near = 'wpNoCompare';
    }

    /* 2: osmosis */
    const os = find(lo, /\bosmo(sis|tic\w*)\b/);
    if (os) links[1] = { ok: true, span: os, near: null };

    /* 3: partially permeable membrane */
    const pp = find(lo, /\b(partially|selectively|semi|differentially) ?permeable( (cell )?(surface )?membranes?)?/);
    if (pp) links[2] = { ok: true, span: pp, near: null };

    /* 4: red blood cell has no cell wall */
    const animal = /\b(red|blood|animal|rbc|erythrocyte)/.test(lo);
    for (const { s, i } of sents) {
      if ((NOWALL.test(s) || ONLYMEM.test(s)) && !/\bplant\b[^.!?]{0,20}\b(no|without|lacks?)\b/.test(s) && (animal || /\b(it|red|blood|animal)\b/.test(s))) {
        links[3] = { ok: true, span: [i, i + s.trimEnd().length], near: null }; break;
      }
    }
    if (!links[3].ok && /\b(burst\w*|pops?|popped|explod\w*|lys\w*|ruptur\w*)\b/.test(lo)) links[3].near = 'burstOnly';

    /* 5: plant cell wall resists, or turgid */
    const tg = find(lo, /\bturg(id|or|idity)\b/);
    if (tg) {
      const sent = sents.find((x) => x.i <= tg[0] && tg[0] < x.i + x.s.length);
      links[4] = { ok: true, span: sent ? [sent.i, sent.i + sent.s.trimEnd().length] : tg, near: null };
    } else {
      for (const { s, i } of sents) {
        if (/cell wall/.test(s) && !NOWALL.test(s) && WALLFN.test(s)) { links[4] = { ok: true, span: [i, i + s.trimEnd().length], near: null }; break; }
      }
      if (!links[4].ok && /cell wall/.test(lo) && /\bplant\b/.test(lo)) links[4].near = 'wallOnly';
    }

    /* vague words, only where they matter */
    const vague = [];
    for (const v of VAGUE) {
      const m = v.re.exec(lo);
      if (!m) continue;
      if (v.key === 'goesin' && links[1].ok) continue;
      if (v.key === 'cellmembrane' && links[2].ok) continue;
      if (v.key === 'strong' && !/cell wall/.test(lo)) continue;
      if (v.key === 'concentrat' && links[0].ok) continue;
      vague.push({ key: v.key, word: text.substr(m.index, m[0].length).trim(), link: v.link, probe: v.probe });
    }
    return { links, vague };
  }

  /* Lenient check for a short reply aimed at one link. */
  function replyCovers(k, text) {
    const lo = norm(text);
    const full = analyse(text).links[k].ok;
    if (full) return true;
    switch (k) {
      case 0: return /\b(distilled|outside|surrounding|the water|in the water)\b/.test(lo) && !/\b(inside|in the cells?|cytoplasm|cell (has|is) higher)\b/.test(lo) && !/\blower\b/.test(lo);
      case 1: return /\bosmo/.test(lo);
      case 2: return /\b(partially|selectively|semi|differentially) ?permeable/.test(lo);
      case 3: return /\b(no|lacks?|without|not have|n't have|doesnt have|does not have|has no|absence of)\b[^.!?]{0,14}\b(cell )?wall/.test(lo) || ONLYMEM.test(lo);
      case 4: return /\bturg/.test(lo) || (/\bwall\b/.test(lo) && WALLFN.test(lo));
      default: return false;
    }
  }

  /* ---------- the mode ---------- */
  B.register({
    id: 'coach',
    mount(root) {
      const st = B.store.mode('coach');
      const state = {
        draft: st.get('draft', ''),
        written: st.get('written', [false, false, false, false, false]),
        said: st.get('said', [false, false, false, false, false]),
        probes: [0, 0, 0, 0, 0],
        target: -1,
        thread: [],
        checked: false,
        distressShown: false,
        offlineNoted: false,
        busy: false,
      };
      let alive = true;
      let ctl = null;
      const save = () => { st.set('draft', state.draft); st.set('written', state.written); st.set('said', state.said); };

      root.innerHTML = `
        ${B.modeHead({ kicker: B.META.coach.topic, title: 'Explain it until it holds', lede: 'Write or say your explanation. The Coach questions the weakest link; this is coaching, not an examiner’s mark.' })}
        <div class="cm-grid">
          <div class="cm-col cm-left">
            <article class="sheet cm-q" aria-labelledby="cm-qlab">
              <div class="cm-q-top"><span id="cm-qlab" class="small">Question</span><span class="small mono">4 marks</span></div>
              <p class="cm-q-text">${B.esc(QUESTION)}</p>
            </article>
            <div class="cm-write">
              <div class="cm-write-top"><label class="lab" for="cm-draft">Your explanation</label><span class="small mono cm-count" aria-live="off">0 / ${MAX_DRAFT}</span></div>
              <textarea class="field cm-draft" id="cm-draft" maxlength="${MAX_DRAFT}" rows="7" placeholder="Start with the water, then follow the chain to each cell."></textarea>
              <p class="small cm-hear" hidden></p>
              <p class="small cm-sharpen" hidden></p>
              <div class="cm-actions">
                <button class="btn primary cm-check" type="button">Check my explanation</button>
                <button class="btn cm-mic" type="button"></button>
                <span class="cm-spacer"></span>
                <button class="btn quiet cm-nailed" type="button">I have nailed this one</button>
              </div>
              <div class="cm-pause plane" hidden>
                <p>Paused. Your draft is saved, and it will be here when you come back.</p>
                <div class="row"><button class="btn cm-resume" type="button">Come back to it</button></div>
              </div>
            </div>
          </div>
          <div class="cm-col cm-right">
            <figure class="sheet cm-fig">
              <div class="cm-svgbox"><svg class="cm-svg" viewBox="0 0 560 296" role="img" aria-label="A red blood cell and a plant cell in distilled water. Small dots are water molecules; larger dots are dissolved substances."></svg></div>
              <figcaption class="cm-figbar">
                <div class="row cm-figctl">
                  <button class="btn subj small cm-watch" type="button">Watch it</button>
                  <button class="btn quiet small cm-reset" type="button" hidden>Reset</button>
                  <span class="small cm-legend"><i class="lg-w"></i>water molecule <i class="lg-s"></i>dissolved substance</span>
                </div>
                <p class="small cm-caption" aria-live="polite">Press Watch it to see what happens over a few seconds.</p>
              </figcaption>
            </figure>
            <section class="cm-side" aria-label="Your causal chain and the Coach">
              <div class="cm-chain-top"><h3>The chain</h3><span class="small mono cm-tally"></span></div>
              <ol class="cm-beads">${LINKS.map((l, k) => `<li data-k="${k}"><span class="bd" aria-hidden="true">${k + 1}</span><span class="bl"></span></li>`).join('')}</ol>
              <div class="cm-stamp-row" hidden><span class="cm-stamp">Chain complete</span><button class="btn small cm-compare-btn" type="button">Compare with the model answer</button></div>
              <ol class="cm-thread" hidden></ol>
              <div class="cm-coach"></div>
              <form class="cm-reply" hidden>
                <label class="lab" for="cm-reply-in">Answer the Coach</label>
                <div class="cm-reply-row"><input class="field" id="cm-reply-in" maxlength="${MAX_REPLY}" autocomplete="off" placeholder="A short answer is fine"><button class="btn subj" type="submit">Send</button></div>
              </form>
            </section>
          </div>
        </div>
        <section class="cm-compare" hidden aria-labelledby="cm-cmp-h">
          <div class="cm-compare-head"><h2 id="cm-cmp-h">Your explanation beside the model</h2><p class="small">Each number marks where a link of the chain sits. Read across and see what the model does that yours does not, or the other way round.</p></div>
          <div class="cm-cols">
            <div class="cm-colbox"><h3>Yours</h3><p class="cm-yours"></p><p class="small cm-yours-tally"></p></div>
            <div class="cm-colbox"><h3>Model answer</h3><p class="cm-model"></p></div>
          </div>
          <div class="row"><button class="btn cm-revise" type="button">Revise mine</button><button class="btn quiet cm-clear" type="button">Clear and start again</button></div>
        </section>`;

      const $ = (s) => root.querySelector(s);
      const ta = $('.cm-draft');
      const count = $('.cm-count');
      const beads = Array.from(root.querySelectorAll('.cm-beads li'));
      const coach = B.coachBlock($('.cm-coach'), 'Coach');
      const replyForm = $('.cm-reply');
      const replyIn = $('#cm-reply-in');
      const threadEl = $('.cm-thread');
      const stampRow = $('.cm-stamp-row');
      const compare = $('.cm-compare');
      const sharpen = $('.cm-sharpen');
      const hear = $('.cm-hear');

      ta.value = state.draft;
      const updateCount = () => { count.textContent = `${ta.value.length} / ${MAX_DRAFT}`; };
      updateCount();

      const whoLabel = (eng) => { if (alive) coach.who.textContent = eng === 'claude' ? 'live, Claude' : eng === 'gemini' ? 'live, Gemini' : 'offline'; };
      B.ai.engine().then(whoLabel);
      coach.say(state.draft.trim()
        ? 'Welcome back. Your draft is where you left it. Check it when you are ready.'
        : 'Write your explanation, then check it. We start from the first link that is missing.');

      /* ---------- beads ---------- */
      function renderBeads() {
        const n = state.written.filter(Boolean).length;
        beads.forEach((li, k) => {
          const w = state.written[k], s = !w && state.said[k];
          li.classList.toggle('is-written', w);
          li.classList.toggle('is-said', s);
          li.classList.toggle('is-target', state.checked && k === state.target && !w);
          li.querySelector('.bl').textContent = w ? LINKS[k].a : LINKS[k].q;
          li.setAttribute('aria-label', `Link ${k + 1}: ${w ? 'written, ' + LINKS[k].a : s ? 'said to the Coach, not yet written' : 'not yet in your explanation, ' + LINKS[k].q}`);
        });
        $('.cm-tally').textContent = `${n} of 5 written`;
        stampRow.hidden = n < 5;
      }
      renderBeads();

      function renderThread() {
        // Everything except the latest Coach message, which lives in the Coach block.
        const past = state.thread.slice(0, -1).slice(-4);
        threadEl.hidden = !past.length;
        threadEl.innerHTML = past.map((t) => `<li class="${t.role === 'user' ? 'th-you' : 'th-coach'}">${t.role === 'user' ? '<span class="th-who">You</span>' : ''}${B.esc(t.content)}</li>`).join('');
      }

      function showSharpen(vague) {
        const words = (vague || []).map((v) => (typeof v === 'string' ? v : v.word)).filter(Boolean).slice(0, 2);
        sharpen.hidden = !words.length;
        sharpen.textContent = words.length ? `Words to sharpen: ${words.map((w) => `“${w}”`).join(', ')}` : '';
      }

      function coachSay(text, offline) {
        let note = '';
        if (offline && !state.offlineNoted) { note = 'Offline Coach, scripted. Add a Gemini key in Settings for a live one.'; state.offlineNoted = true; }
        coach.say(B.undash(text), note);
      }

      function setBusy(b) {
        state.busy = b;
        $('.cm-check').disabled = b;
        replyForm.querySelectorAll('input,button').forEach((x) => { x.disabled = b; });
      }

      function revealOnPhone(el) {
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight - 80 || r.bottom < 60) el.scrollIntoView({ behavior: B.reducedMotion() ? 'auto' : 'smooth', block: 'center' });
      }

      /* ---------- offline probe choice ---------- */
      function offlineProbe(an) {
        const k = state.written.findIndex((w) => !w);
        if (k === -1) {
          const v = an.vague[0];
          if (v) return { text: v.probe(v.word), target: -1 };
          return { text: 'Every link is in your explanation, in order. Read it once as a chain: does each sentence cause the next one? When you are satisfied, compare it with the model answer.', target: -1 };
        }
        if (state.said[k]) {
          return { text: `Earlier you told me the missing piece, but it is not in your written explanation yet. Where in your chain does it belong? Add it as one sentence, then check again.`, target: k };
        }
        const n = state.probes[k];
        const v = an.vague.find((x) => x.link === k);
        let text;
        if (n >= 2) text = HINTS[k];
        else if (v && n === 0) text = v.probe(v.word);
        else if (an.links[k].near && n === 0) text = NEAR[an.links[k].near];
        else text = PROBES[k][Math.min(n, 1)];
        return { text, target: k };
      }

      /* ---------- check the written explanation ---------- */
      async function check() {
        if (state.busy) return;
        const draft = ta.value.trim();
        state.draft = ta.value; save();
        if (draft.length < 15) { coachSay('Write at least a sentence or two first. Start with what happens to the water.'); ta.focus(); return; }
        if (DISTRESS.test(norm(draft)) && !state.distressShown) { distress(); return; }

        const an = analyse(draft);
        setBusy(true);
        coach.thinking();
        let res = null, offlineReason = null;
        const eng = await B.ai.engine();
        whoLabel(eng);
        if (eng) {
          ctl = new AbortController();
          try {
            const obj = await B.ai.ask({
              system: B.VOICE + '\n\n' + CONTEXT,
              json: true,
              maxTokens: 600,
              signal: ctl.signal,
              turns: [{ role: 'user', content: [
                'Student’s written explanation:', '"""', draft, '"""', '',
                `Probes already given for links 1 to 5: ${state.probes.join(', ')}.`,
                `Links the student has already said aloud to the Coach but may not have written: ${state.said.map((s, i) => (s ? i + 1 : null)).filter(Boolean).join(', ') || 'none'}.`,
                'Return JSON with exactly these keys:',
                '{"links": [five booleans, in chain order, true where the written explanation states that link],',
                ' "vague": [up to two objects {"word": "a vague word or phrase the student actually used", "term": "the precise term"}],',
                ' "target": the number 1 to 5 of the link your probe aims at, or 0 if it aims at a vague word or the chain is complete,',
                ' "probe": "one Coach reply of two to four sentences that asks exactly one question, aimed at the first missing link in chain order; if every link is present, aim it at a vague word, or if none, ask the student to reread the chain for flow. If the target link already has two or more probes, include a small hint, never the answer."}',
              ].join('\n') }],
            });
            res = cleanCheck(obj);
            if (!res) offlineReason = { code: 'error', message: 'The Coach reply was not in the expected shape.' };
          } catch (e) { offlineReason = e; }
          ctl = null;
        }
        if (!alive) return;
        setBusy(false);
        state.checked = true;

        if (res) {
          state.written = res.links;
          if (res.links.every(Boolean) && state.said.some(Boolean)) state.said = [false, false, false, false, false];
          state.target = res.target >= 1 && res.target <= 5 ? res.target - 1 : -1;
          if (state.target >= 0) state.probes[state.target]++;
          showSharpen(res.vague);
          coachSay(res.probe);
          state.thread = [{ role: 'assistant', content: res.probe }];
        } else {
          state.written = an.links.map((l) => l.ok);
          const p = offlineProbe(an);
          state.target = p.target;
          if (p.target >= 0) state.probes[p.target]++;
          showSharpen(an.vague);
          if (offlineReason && offlineReason.code !== 'cancelled') coach.say(B.undash(p.text), B.errCopy(offlineReason) + ' Using the scripted Coach for now.');
          else coachSay(p.text, true);
          state.thread = [{ role: 'assistant', content: p.text }];
        }
        state.said = state.said.map((s, k) => s && !state.written[k]);
        save();
        renderBeads();
        renderThread();
        replyForm.hidden = false;
        replyIn.value = '';
        revealOnPhone($('.cm-coach'));
      }

      function cleanCheck(o) {
        if (!o || !Array.isArray(o.links) || o.links.length !== 5 || typeof o.probe !== 'string' || !o.probe.trim()) return null;
        return {
          links: o.links.map((x) => x === true || x === 'true'),
          vague: Array.isArray(o.vague) ? o.vague.filter((v) => v && typeof v.word === 'string').slice(0, 2).map((v) => v.word.slice(0, 40)) : [],
          target: Number.parseInt(o.target, 10) || 0,
          probe: B.undash(o.probe.trim()).slice(0, 600),
        };
      }

      /* ---------- reply to the Coach ---------- */
      async function reply(text) {
        if (state.busy) return;
        const t = text.trim().slice(0, MAX_REPLY);
        if (!t) return;
        if (DISTRESS.test(norm(t)) && !state.distressShown) { distress(); return; }
        state.thread.push({ role: 'user', content: t });
        replyIn.value = '';
        renderThread();
        setBusy(true);
        coach.thinking();
        let res = null, offlineReason = null;
        const eng = await B.ai.engine();
        whoLabel(eng);
        if (eng) {
          ctl = new AbortController();
          // Compact thread: context turn, then the latest few turns, starting on the Coach.
          let recent = state.thread.slice(-6);
          if (recent[0] && recent[0].role === 'user') recent = recent.slice(1);
          try {
            const obj = await B.ai.ask({
              system: B.VOICE + '\n\n' + CONTEXT,
              json: true,
              maxTokens: 500,
              signal: ctl.signal,
              turns: [
                { role: 'user', content: [
                  'The student’s current written explanation:', '"""', ta.value.trim(), '"""',
                  `Links already written (1 to 5): ${state.written.map((w) => (w ? 'yes' : 'no')).join(', ')}.`,
                  `Probes already given for links 1 to 5: ${state.probes.join(', ')}.`,
                  'The conversation follows. After the student’s latest reply, return JSON with exactly these keys:',
                  '{"covered": [five booleans: true where the student has now stated that link correctly, in writing or in this conversation],',
                  ' "target": the number 1 to 5 of the link your reply now aims at, or 0,',
                  ' "reply": "the Coach’s next message. If the reply states the missing link correctly, confirm it specifically in one short sentence and ask the student to add it to the written explanation as one sentence. Otherwise ask the next single question, with a small hint if that link has already had two probes. Never give the answer."}',
                ].join('\n') },
                ...recent,
              ],
            });
            if (obj && Array.isArray(obj.covered) && obj.covered.length === 5 && typeof obj.reply === 'string' && obj.reply.trim()) {
              res = { covered: obj.covered.map((x) => x === true || x === 'true'), target: Number.parseInt(obj.target, 10) || 0, reply: B.undash(obj.reply.trim()).slice(0, 600) };
            } else offlineReason = { code: 'error', message: 'The Coach reply was not in the expected shape.' };
          } catch (e) { offlineReason = e; }
          ctl = null;
        }
        if (!alive) return;
        setBusy(false);
        let msg;
        if (res) {
          state.said = res.covered.map((c, k) => c && !state.written[k]);
          state.target = res.target >= 1 && res.target <= 5 ? res.target - 1 : state.target;
          if (state.target >= 0 && !res.covered[state.target]) state.probes[state.target]++;
          msg = res.reply;
          coachSay(msg);
        } else {
          msg = offlineReply(t);
          if (offlineReason && offlineReason.code !== 'cancelled') coach.say(B.undash(msg), B.errCopy(offlineReason) + ' Using the scripted Coach for now.');
          else coachSay(msg, true);
        }
        state.thread.push({ role: 'assistant', content: msg });
        save();
        renderBeads();
        renderThread();
        replyIn.focus();
      }

      function offlineReply(t) {
        const k = state.target;
        if (k < 0) {
          const an = analyse(t);
          const v = an.vague[0];
          return v ? v.probe(v.word) : 'Then put it into your written explanation in your own words, and check it again.';
        }
        if (replyCovers(k, t)) {
          state.said[k] = true;
          return `${CONFIRM[k]} Now write it into your explanation as one sentence, in the right place in the chain, then check again.`;
        }
        const v = analyse(t).vague.find((x) => x.link === k);
        state.probes[k]++;
        if (v && state.probes[k] <= 2) return v.probe(v.word);
        if (state.probes[k] >= 3) return HINTS[k];
        return PROBES[k][1];
      }

      /* ---------- distress guardrail: once, brief, kind ---------- */
      function distress() {
        state.distressShown = true;
        coach.say('That sounds heavy, and it matters far more than this question. Please talk to someone you trust today, a parent, a teacher or your school counsellor. Would you like to pause here? Your draft is saved.');
        const row = document.createElement('div');
        row.className = 'row cm-distress-row';
        row.innerHTML = '<button class="btn" type="button" data-a="pause">Pause for now</button><button class="btn quiet" type="button" data-a="go">Carry on</button>';
        coach.el.appendChild(row);
        row.addEventListener('click', (ev) => {
          const a = ev.target.closest('button') && ev.target.closest('button').dataset.a;
          if (!a) return;
          row.remove();
          if (a === 'pause') pause(true);
          else coach.say('All right. Carry on when you are ready, and check your explanation whenever you like.');
        });
      }
      function pause(on) {
        $('.cm-pause').hidden = !on;
        ta.disabled = on;
        root.querySelectorAll('.cm-actions button').forEach((b) => { b.disabled = on; });
        replyForm.hidden = on || replyForm.hidden;
        if (on) $('.cm-resume').focus(); else ta.focus();
      }

      /* ---------- compare ---------- */
      function marked(text, spans) {
        // spans: [{k, s, e}] non overlapping after sorting
        const sorted = spans.filter(Boolean).sort((a, b) => a.s - b.s);
        let out = '', at = 0;
        for (const sp of sorted) {
          if (sp.s < at) continue;
          out += B.esc(text.slice(at, sp.s));
          out += `<mark class="cm-mk"><span>${B.esc(text.slice(sp.s, sp.e))}</span><sup class="mono">${sp.k + 1}</sup></mark>`;
          at = sp.e;
        }
        return out + B.esc(text.slice(at));
      }
      function showCompare() {
        const text = ta.value.trim();
        state.draft = ta.value; save();
        const an = analyse(text);
        const spans = an.links.map((l, k) => (l.ok && l.span ? { k, s: l.span[0], e: l.span[1] } : null));
        $('.cm-yours').innerHTML = text ? marked(text, spans) : '<span class="small">You have not written an explanation yet.</span>';
        const found = state.checked ? state.written : an.links.map((l) => l.ok);
        const missing = found.map((f, k) => (f ? null : k + 1)).filter(Boolean);
        $('.cm-yours-tally').textContent = !text ? '' : missing.length ? `Links not yet in yours: ${missing.join(', ')}.` : 'All five links are in yours.';
        let pos = 0;
        const modelText = MODEL.map((m) => m[0]).join('');
        const mspans = MODEL.map(([seg, k]) => { const s = pos; pos += seg.length; return k == null ? null : { k, s, e: pos }; });
        $('.cm-model').innerHTML = marked(modelText, mspans);
        compare.hidden = false;
        state.target = -1;
        renderBeads();
        compare.scrollIntoView({ behavior: B.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        $('#cm-cmp-h').setAttribute('tabindex', '-1');
        $('#cm-cmp-h').focus({ preventScroll: true });
      }

      /* ---------- wiring ---------- */
      const onInput = () => {
        updateCount();
        clearTimeout(state.saveT);
        state.saveT = setTimeout(() => { state.draft = ta.value; save(); }, 400);
      };
      ta.addEventListener('input', onInput);
      ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); } });
      $('.cm-check').addEventListener('click', check);
      $('.cm-nailed').addEventListener('click', showCompare);
      $('.cm-compare-btn').addEventListener('click', showCompare);
      $('.cm-revise').addEventListener('click', () => { compare.hidden = true; ta.focus(); ta.scrollIntoView({ behavior: B.reducedMotion() ? 'auto' : 'smooth', block: 'center' }); });
      $('.cm-clear').addEventListener('click', () => {
        ta.value = ''; updateCount();
        Object.assign(state, { draft: '', written: [false, false, false, false, false], said: [false, false, false, false, false], probes: [0, 0, 0, 0, 0], target: -1, thread: [], checked: false });
        save(); renderBeads(); renderThread(); showSharpen([]);
        replyForm.hidden = true; compare.hidden = true;
        coach.say('A fresh start. Write your explanation, then check it.');
        ta.focus();
      });
      $('.cm-resume').addEventListener('click', () => { pause(false); coach.say('Welcome back. Check your explanation whenever you are ready.'); });
      replyForm.addEventListener('submit', (e) => { e.preventDefault(); reply(replyIn.value); });

      const micBtn = $('.cm-mic');
      B.mic(micBtn, {
        onPartial: (t) => { hear.hidden = !t; hear.textContent = t ? `Hearing: ${t}` : ''; },
        onFinal: (t) => {
          hear.hidden = true;
          const add = String(t || '').trim();
          if (!add) return;
          const cur = ta.value.replace(/\s+$/, '');
          ta.value = (cur ? cur + ' ' : '') + add.charAt(0).toUpperCase() + add.slice(1);
          if (ta.value.length > MAX_DRAFT) ta.value = ta.value.slice(0, MAX_DRAFT);
          onInput();
        },
      });

      const diagram = makeDiagram(root);

      return () => {
        alive = false;
        if (ctl) { try { ctl.abort(); } catch (_) {} }
        clearTimeout(state.saveT);
        state.draft = ta.value; save();
        if (micBtn.classList.contains('on')) { try { micBtn.click(); } catch (_) {} }
        diagram.destroy();
      };
    },
  });

  /* =========================================================
     The diagram: two cells in distilled water. Observation only;
     the captions never state the explanation.
     ========================================================= */
  function makeDiagram(root) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = root.querySelector('.cm-svg');
    const btn = root.querySelector('.cm-watch');
    const reset = root.querySelector('.cm-reset');
    const cap = root.querySelector('.cm-caption');
    const el = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); (parent || svg).appendChild(n); return n; };
    const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const T_END = 7.2, T_BURST = 5.2;
    const RC = { x: 150, y: 140 }, R0 = 50, RGROW = 0.32;
    const PC = { x: 402, y: 136 }, W = 78, H = 60, WS = 5;

    el('rect', { class: 'cw-water', x: 10, y: 16, width: 540, height: 236, rx: 8 });
    el('text', { class: 'cw-lab', x: 536, y: 240, 'text-anchor': 'end' }).textContent = 'Distilled water';
    el('text', { class: 'cw-lab', x: RC.x, y: 280, 'text-anchor': 'middle' }).textContent = 'Red blood cell';
    el('text', { class: 'cw-lab', x: PC.x, y: 280, 'text-anchor': 'middle' }).textContent = 'Plant cell';
    const cntR = el('text', { class: 'cw-count', x: RC.x, y: 38, 'text-anchor': 'middle' });
    const cntP = el('text', { class: 'cw-count', x: PC.x, y: 38, 'text-anchor': 'middle' });

    /* plant cell */
    const gP = el('g', { transform: `translate(${PC.x} ${PC.y})` });
    const wall = el('rect', { class: 'cw-wall', x: -W, y: -H, width: 2 * W, height: 2 * H, rx: 14 }, gP);
    const proto = el('rect', { class: 'cw-proto', rx: 10 }, gP);
    const vac = el('rect', { class: 'cw-vac', rx: 8 }, gP);
    const nuc = el('circle', { class: 'cw-nuc', r: 7 }, gP);
    const chl = [0.08, 0.27, 0.41, 0.58, 0.72, 0.9].map(() => el('ellipse', { class: 'cw-chl', rx: 5, ry: 2.4 }, gP));

    /* red blood cell */
    const gR = el('g', { transform: `translate(${RC.x} ${RC.y})` });
    const rbc = el('circle', { class: 'cw-rbc', r: R0 }, gR);
    const rbcC = el('circle', { class: 'cw-rbc-c', r: 20 }, gR);
    const frags = [];
    for (let i = 0; i < 7; i++) {
      const a0 = (i / 7) * Math.PI * 2 + 0.12, a1 = ((i + 1) / 7) * Math.PI * 2 - 0.12;
      frags.push({ a0, a1, mid: (a0 + a1) / 2, el: el('path', { class: 'cw-frag', opacity: 0 }, gR) });
    }

    /* particles */
    const inside = (cell) => {
      if (cell === 'r') { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * R0 * 0.62; return { x: Math.cos(a) * d, y: Math.sin(a) * d }; }
      return { x: (rnd() * 2 - 1) * (W - WS / 2 - 14 - 18), y: (rnd() * 2 - 1) * (H - WS / 2 - 14 - 16) };
    };
    const outsideNear = (cell) => {
      if (cell === 'r') { const a = rnd() * Math.PI * 2, d = R0 + 14 + rnd() * 34; return { x: RC.x + Math.cos(a) * d, y: Math.max(48, RC.y + Math.sin(a) * d) }; }
      const side = Math.floor(rnd() * 4), off = 12 + rnd() * 24;
      if (side === 0) return { x: PC.x + (rnd() * 2 - 1) * W, y: Math.max(48, PC.y - H - off) };
      if (side === 1) return { x: PC.x + (rnd() * 2 - 1) * W, y: PC.y + H + off };
      if (side === 2) return { x: PC.x - W - off, y: PC.y + (rnd() * 2 - 1) * H };
      return { x: Math.min(540, PC.x + W + off), y: PC.y + (rnd() * 2 - 1) * H };
    };
    const solutes = [], rest = [], movers = [], free = [];
    ['r', 'p'].forEach((cell) => {
      for (let i = 0; i < 7; i++) { const p = inside(cell); solutes.push({ cell, ...p, el: el('circle', { class: 'cw-solute', r: 3.6 }, cell === 'r' ? gR : gP) }); }
      for (let i = 0; i < 5; i++) { const p = inside(cell); rest.push({ cell, ...p, ph: rnd() * 6, el: el('circle', { class: 'cw-h2o', r: 2.2 }, cell === 'r' ? gR : gP) }); }
      for (let i = 0; i < 11; i++) { const a = outsideNear(cell); const b = inside(cell); movers.push({ cell, dir: 'in', a, b, s: 0.3 + rnd() * 3.6, d: 1.3 + rnd() * 0.7, el: el('circle', { class: 'cw-h2o', r: 2.2 }) }); }
      for (let i = 0; i < 3; i++) { const b = outsideNear(cell); const a = inside(cell); movers.push({ cell, dir: 'out', a, b, s: 0.9 + rnd() * 2.8, d: 1.5, el: el('circle', { class: 'cw-h2o', r: 2.2 }) }); }
    });
    const clear = (x, y) => Math.hypot(x - RC.x, y - RC.y) > R0 * (1 + RGROW) + 12 &&
      !(x > PC.x - W - 16 && x < PC.x + W + 16 && y > PC.y - H - 16 && y < PC.y + H + 16) &&
      !(y < 48 && (Math.abs(x - RC.x) < 52 || Math.abs(x - PC.x) < 52)) && !(x > 430 && y > 222);
    let guard = 0;
    while (free.length < 44 && guard++ < 4000) {
      const x = 22 + rnd() * 516, y = 26 + rnd() * 216;
      if (clear(x, y)) free.push({ x, y, ph: rnd() * 6, el: el('circle', { class: 'cw-h2o', r: 2.2 }) });
    }

    function plantGeom(t) {
      const sw = 1 + 0.035 * ease((t - 3.4) / 1.4);
      const inset = 14 - 13 * ease((t - 0.6) / 4.0);
      const hw = (W - WS / 2) * sw - inset, hh = (H - WS / 2) * sw - inset;
      return { sw, hw, hh, k: hw / ((W - WS / 2) - 14) };
    }
    function rbcGeom(t) {
      const grow = ease((t - 0.6) / 4.4);
      const r = R0 * (1 + RGROW * grow);
      const burst = t >= T_BURST ? ease((t - T_BURST) / 1.4) : 0;
      return { r, grow, burst, k: (r / R0) * (1 + 0.7 * burst) };
    }

    function render(t, moving) {
      const P = plantGeom(t), R = rbcGeom(t);
      /* plant */
      wall.setAttribute('transform', `scale(${P.sw.toFixed(4)})`);
      proto.setAttribute('x', (-P.hw).toFixed(2)); proto.setAttribute('y', (-P.hh).toFixed(2));
      proto.setAttribute('width', (2 * P.hw).toFixed(2)); proto.setAttribute('height', (2 * P.hh).toFixed(2));
      const vi = 12;
      vac.setAttribute('x', (-P.hw + vi).toFixed(2)); vac.setAttribute('y', (-P.hh + vi).toFixed(2));
      vac.setAttribute('width', (2 * (P.hw - vi)).toFixed(2)); vac.setAttribute('height', (2 * (P.hh - vi)).toFixed(2));
      nuc.setAttribute('cx', (-P.hw + 13).toFixed(2)); nuc.setAttribute('cy', (-P.hh + 13).toFixed(2));
      const band = 6, bw = P.hw - band, bh = P.hh - band, per = 4 * (bw + bh);
      [0.08, 0.27, 0.41, 0.58, 0.72, 0.9].forEach((f, i) => {
        let d = f * per, x, y, rot = 0;
        if (d < 2 * bw) { x = -bw + d; y = -bh; } else if ((d -= 2 * bw) < 2 * bh) { x = bw; y = -bh + d; rot = 90; } else if ((d -= 2 * bh) < 2 * bw) { x = bw - d; y = bh; } else { d -= 2 * bw; x = -bw; y = bh - d; rot = 90; }
        chl[i].setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot})`);
      });
      /* red blood cell */
      const burst = t >= T_BURST;
      rbc.setAttribute('r', R.r.toFixed(2));
      rbc.setAttribute('opacity', burst ? 0 : 1);
      rbcC.setAttribute('r', (20 * (1 - 0.8 * R.grow)).toFixed(2));
      rbcC.setAttribute('opacity', burst ? 0 : (1 - R.grow).toFixed(3));
      frags.forEach((f) => {
        if (!burst) { f.el.setAttribute('opacity', 0); return; }
        const out = 26 * R.burst, rr = R.r;
        const dx = Math.cos(f.mid) * out, dy = Math.sin(f.mid) * out;
        const x0 = Math.cos(f.a0) * rr + dx, y0 = Math.sin(f.a0) * rr + dy, x1 = Math.cos(f.a1) * rr + dx, y1 = Math.sin(f.a1) * rr + dy;
        f.el.setAttribute('d', `M${x0.toFixed(2)} ${y0.toFixed(2)}A${rr.toFixed(2)} ${rr.toFixed(2)} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`);
        f.el.setAttribute('opacity', (1 - 0.75 * R.burst).toFixed(3));
      });
      /* particles inside cells (relative to the cell centre) */
      const kOf = (cell) => (cell === 'r' ? R.k : P.k);
      const jig = (ph, amp) => (moving ? [amp * Math.sin(t * 2.1 + ph), amp * Math.cos(t * 1.7 + ph * 1.3)] : [0, 0]);
      solutes.forEach((s) => { const k = kOf(s.cell); s.el.setAttribute('cx', (s.x * k).toFixed(2)); s.el.setAttribute('cy', (s.y * k).toFixed(2)); });
      rest.forEach((s) => { const k = kOf(s.cell), j = jig(s.ph, 1.2); s.el.setAttribute('cx', (s.x * k + j[0]).toFixed(2)); s.el.setAttribute('cy', (s.y * k + j[1]).toFixed(2)); });
      free.forEach((s) => { const j = jig(s.ph, 1.4); s.el.setAttribute('cx', (s.x + j[0]).toFixed(2)); s.el.setAttribute('cy', (s.y + j[1]).toFixed(2)); });
      /* movers cross the membrane; inside ends are relative to the cell, so they follow the swelling */
      let rin = 0, rout = 0, pin = 0, pout = 0;
      movers.forEach((m) => {
        const c = m.cell === 'r' ? RC : PC, k = kOf(m.cell);
        const p = ease((t - m.s) / m.d);
        const A = m.dir === 'in' ? m.a : { x: c.x + m.a.x * k, y: c.y + m.a.y * k };
        const Bp = m.dir === 'in' ? { x: c.x + m.b.x * k, y: c.y + m.b.y * k } : m.b;
        m.el.setAttribute('cx', (A.x + (Bp.x - A.x) * p).toFixed(2));
        m.el.setAttribute('cy', (A.y + (Bp.y - A.y) * p).toFixed(2));
        if (p >= 0.55) { if (m.cell === 'r') { if (m.dir === 'in') rin++; else rout++; } else if (m.dir === 'in') pin++; else pout++; }
      });
      cntR.textContent = t > 0 ? `${rin} in, ${rout} out` : '';
      cntP.textContent = t > 0 ? `${pin} in, ${pout} out` : '';
      /* caption: observation only */
      cap.textContent = t <= 0 ? 'Press Watch it to see what happens over a few seconds.'
        : t < 4.6 ? 'Watch the water molecules at each membrane, and count them in and out.'
          : t < T_BURST ? 'Both cells are swelling.'
            : t < T_END ? 'The red blood cell bursts. The plant cell swells, then stops.'
              : 'The two observations from the question. Now explain both of them.';
    }

    const reduced = B.reducedMotion();
    let t = 0, playing = false, raf = 0, last = 0;
    function label() {
      reset.hidden = t <= 0;
      if (reduced) { btn.textContent = t >= T_END ? 'Show the start' : 'Show the result'; return; }
      btn.textContent = playing ? 'Pause' : t >= T_END ? 'Watch again' : t > 0 ? 'Resume' : 'Watch it';
    }
    function frame(now) {
      if (!playing) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      t = Math.min(T_END, t + dt);
      render(t, true);
      if (t >= T_END) { playing = false; label(); return; }
      raf = requestAnimationFrame(frame);
    }
    const onWatch = () => {
      if (reduced) { t = t >= T_END ? 0 : T_END; render(t, false); label(); return; }
      if (playing) { playing = false; cancelAnimationFrame(raf); render(t, false); label(); return; }
      if (t >= T_END) t = 0;
      playing = true; last = performance.now(); label();
      raf = requestAnimationFrame(frame);
    };
    const onReset = () => { playing = false; cancelAnimationFrame(raf); t = 0; render(0, false); label(); btn.focus(); };
    btn.addEventListener('click', onWatch);
    reset.addEventListener('click', onReset);
    render(0, false); label();
    return { destroy() { playing = false; cancelAnimationFrame(raf); btn.removeEventListener('click', onWatch); reset.removeEventListener('click', onReset); } };
  }
})();
