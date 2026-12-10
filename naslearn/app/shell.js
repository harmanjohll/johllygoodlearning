/* =========================================================
   NasLearn: the shell
   Router and pages, in the Secondary Studio's structure:
   home, then a subject, then a topic with four tabs (Learn,
   Play, Quiz, Remember). Learn is a path of short lessons run
   by lesson.js. The game layer (play.js) adds stars, levels,
   the daily goal, the streak and badges.
   Routes: #/  #/s/<subject>  #/t/<topic>/<tab>  #/l/<topic>/<lesson>
           #/q/<topic>  #/badges
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, el = S.el, P = S.progress, G = S.game;

  /* ---------- the catalogue: Primary 2, in the order of the year ---------- */
  const SUBJECTS = [
    { id: 'maths', name: 'Maths', level: 'Primary 2' },
    { id: 'english', name: 'English', level: 'Primary 2' },
    { id: 'malay', name: 'Malay', level: 'Primary 2' },
    { id: 'science', name: 'Science', level: 'Primary 3', ahead: true },
  ];
  const SECTIONS = {
    maths: [
      ['Getting ready', [['m-ready', 'Ready for Primary 2']]],
      ['Numbers', [['m-1000', 'Numbers to 1000'], ['m-pattern', 'Number patterns'], ['m-addsub', 'Adding and subtracting'], ['m-times', 'Multiplying and dividing'], ['m-tables', 'Times tables'], ['m-frac', 'Fractions'], ['m-money', 'Money']]],
      ['Measuring', [['m-length', 'Length and mass'], ['m-vol', 'Volume of liquid'], ['m-time', 'Time']]],
      ['Shapes and graphs', [['m-shape', 'Shapes and patterns'], ['m-figures', 'Making figures'], ['m-graph', 'Picture graphs']]],
      ['Thinking it through', [['m-mental', 'Mental maths'], ['m-story', 'Story sums'], ['m-puzzle', 'Maths puzzles']]],
    ],
    english: [
      ['Grammar', [['e-sent', 'Sentences'], ['e-words', 'Naming and doing words'], ['e-plural', 'One and many'], ['e-group', 'Words for groups'], ['e-desc', 'Describing words'], ['e-pron', 'He, she, it and they'], ['e-prep', 'Where words: in, on, under'], ['e-ask', 'Asking questions']]],
      ['Using words well', [['e-article', 'A, an and the'], ['e-agree', 'Is or are?'], ['e-join', 'Joining words'], ['e-ing', 'Happening now'], ['e-past', 'Yesterday and today'], ['e-will', 'Tomorrow and later'], ['e-punct', 'Commas and marks'], ['e-short', 'Short forms']]],
      ['Words and sounds', [['e-phon', 'Sounds and spelling'], ['e-vocab', 'Word meanings'], ['e-abc', 'ABC order'], ['e-poem', 'Rhymes and poems'], ['e-homo', 'Sound alike words']]],
      ['Reading and writing', [['e-read', 'Reading for meaning'], ['e-write', 'Writing a story'], ['e-card', 'Cards and messages'], ['e-steps', 'Giving instructions'], ['e-poster', 'Posters and notices'], ['e-cloze', 'Filling in the gaps']]],
      ['Speaking and listening', [['e-talk', 'Talking about a picture'], ['e-listen', 'Listening carefully']]],
    ],
    malay: [
      ['Tatabahasa', [['b-nama', 'Kata nama'], ['b-kerja', 'Kata kerja'], ['b-sifat', 'Kata adjektif'], ['b-bilangan', 'Penjodoh bilangan'], ['b-ganti', 'Kata ganti nama diri'], ['b-tanya', 'Kata tanya'], ['b-sendi', 'Kata sendi nama'], ['b-hubung', 'Kata hubung'], ['b-perintah', 'Tolong, sila dan jangan']]],
      ['Kosa kata', [['b-keluarga', 'Keluarga dan rumah'], ['b-badan', 'Anggota badan dan pancaindera'], ['b-masa', 'Hari, bulan dan waktu'], ['b-lawan', 'Kata berlawan'], ['b-haiwan', 'Haiwan'], ['b-kantin', 'Di kantin sekolah'], ['b-sekolah', 'Di sekolah'], ['b-raya', 'Hari perayaan'], ['b-angkut', 'Pengangkutan'], ['b-cuaca', 'Cuaca'], ['b-pekerja', 'Pekerjaan']]],
      ['Membaca dan menulis', [['b-ayat', 'Membina ayat'], ['b-faham', 'Membaca dan memahami'], ['b-karang', 'Menulis cerita bergambar']]],
      ['Lisan', [['b-cerita', 'Bercerita tentang gambar'], ['b-diri', 'Memperkenalkan diri']]],
    ],
    science: [
      ['Diversity', [['s-living', 'Living things'], ['s-classify', 'Plants, animals, fungi and bacteria'], ['s-fungi', 'Fungi and bacteria'], ['s-materials', 'Materials']]],
      ['Cycles', [['s-cycles', 'Life cycles'], ['s-seeds', 'From seed to plant']]],
      ['Systems', [['s-plants', 'Parts of a plant'], ['s-digest', 'The digestive system']]],
      ['Interactions', [['s-magnets', 'Magnets']]],
      ['Being a scientist', [['s-skills', 'Thinking like a scientist']]],
    ],
  };
  const cat = {
    subjects: SUBJECTS,
    subject: (id) => SUBJECTS.find((s) => s.id === id),
    topic(id) {
      for (const s of SUBJECTS) for (const [, list] of SECTIONS[s.id]) for (const [tid, name] of list) if (tid === id) return { id: tid, name, subject: s.id };
      return null;
    },
    all: (sid) => SECTIONS[sid].flatMap(([, list]) => list.map(([id]) => cat.topic(id))),
    ready: (sid) => cat.all(sid).filter((t) => S.TOPICS[t.id] && S.TOPICS[t.id].lessons && S.TOPICS[t.id].lessons.length),
  };
  S.cat = cat;

  const LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.2" y="7" width="9.6" height="6.6" rx="1.4"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7"/></svg>';
  const ARROW = '<span aria-hidden="true">←</span>';
  const ring = (frac, cls) => { const c = 2 * Math.PI * 18; return `<svg class="ring ${cls || ''}" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="var(--subj)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * Math.min(1, frac)).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/></svg>`; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const topicStars = (T) => T.lessons.reduce((a, L) => a + P.stars(T.id, L.id), 0) + ((S.store.get('quiz', T.id, null) || {}).stars || 0);
  const topicMax = (T) => T.lessons.length * 3 + (T.quiz && T.quiz.length ? 3 : 0);
  const noGloss = (h) => String(h == null ? '' : h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s{2,}/g, ' ').trim();
  // English help lines (.gloss) are for reading; they are not spoken.
  const speakBtn = (text) => (S.canSpeak() ? `<button class="say-btn" type="button" data-speak="${esc(noGloss(text))}" aria-label="Hear it">${S.SPEAK_SVG}</button>` : '');
  function wireSpeak(root) { root.addEventListener('click', (ev) => { const b = ev.target.closest('[data-speak]'); if (b) { ev.preventDefault(); S.speak(b.dataset.speak); } }); }

  /** The lesson to offer next: the one in hand, else the first unfinished lesson anywhere. */
  function nextUp() {
    const r = S.store.get('me', 'resume', null);
    if (r && S.TOPICS[r.t]) { const T = S.TOPICS[r.t]; const k = T.lessons.findIndex((l) => l.id === r.l); if (k !== -1 && !P.done(T.id, r.l)) return { T, k, resumed: true }; }
    const last = S.store.get('me', 'last', null);
    const order = [];
    if (last && S.TOPICS[last]) order.push(S.TOPICS[last]);
    // Take turns: after a lesson in one subject, offer the next subject first. Subjects that are a
    // year ahead (Science, Primary 3) come last.
    const lastSubj = S.store.get('me', 'lastSubject', null);
    const core = SUBJECTS.filter((s) => !s.ahead).map((s) => s.id), ahead = SUBJECTS.filter((s) => s.ahead).map((s) => s.id);
    const at = core.indexOf(lastSubj);
    const subs = [...core.slice(at + 1), ...core.slice(0, at + 1), ...ahead];
    if (lastSubj) order.length = 0;
    subs.forEach((s) => cat.ready(s).forEach((t) => order.push(S.TOPICS[t.id])));
    for (const T of order) { const k = P.nextIndex(T); if (k !== -1) return { T, k, resumed: false }; }
    return null;
  }

  /* ---------- home ---------- */
  function home(view) {
    const name = S.pref('name', 'Nas');
    const h = new Date().getHours();
    const hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const up = nextUp();
    const total = G.total(), lv = G.level(total), streak = G.streak(), week = G.week();
    const today = G.lessonsToday(), goal = G.goal();
    let nextCard = '';
    if (up) {
      const t = cat.topic(up.T.id); const L = up.T.lessons[up.k];
      const first = !Object.keys(S.store.all('lessons')).length;
      nextCard = `<a class="hm-next s-${t.subject}" href="#/l/${t.id}/${L.id}">
        <span class="ens" aria-hidden="true"></span>
        <span class="k">${up.resumed ? 'Pick up where you stopped' : first ? 'Start here' : 'Next lesson'} · ${esc(cat.subject(t.subject).name)}, ${esc(t.name)}</span>
        <h2>${esc(L.title)}</h2>
        <span class="meta">Lesson ${up.k + 1} of ${up.T.lessons.length} · about ${L.mins || 5} minutes · 3 stars to earn</span>
        <span class="go">${up.resumed ? 'Continue' : 'Begin'}</span>
      </a>`;
    } else if (Object.keys(S.TOPICS).length) {
      nextCard = `<div class="sheet" style="padding:22px"><h2>Every lesson so far is done</h2><p class="small" style="margin-top:6px">More are coming. Until then, try a quiz for more stars, or say the ideas back on a Remember page.</p></div>`;
    }
    const subjects = cat.subjects.map((s) => {
      const ready = cat.ready(s.id).map((t) => S.TOPICS[t.id]);
      const got = ready.reduce((a, T) => a + topicStars(T), 0), max = ready.reduce((a, T) => a + topicMax(T), 0);
      const done = ready.reduce((a, T) => a + P.count(T), 0), all = ready.reduce((a, T) => a + T.lessons.length, 0);
      return `<a class="hm-subj s-${s.id}" href="#/s/${s.id}"><b>${esc(s.name)}<small>${esc(s.level)}</small></b><span>${all ? `${done} of ${plural(all, 'lesson')} · ${got} of ${max} stars` : 'Lessons coming'}<span class="hm-bar"><i style="width:${all ? Math.round(done / all * 100) : 0}%"></i></span></span></a>`;
    }).join('');
    const earned = G.earned();
    const badges = G.badges();
    const shelf = [...badges.filter((b) => earned[b.id]), ...badges.filter((b) => !earned[b.id])].slice(0, 4);
    const c = 2 * Math.PI * 26, fr = Math.min(1, today / goal);
    view.innerHTML = `<div class="wrap page">
      <div class="hm-hello"><h1>${hello}, ${esc(name)}.</h1><p>${today >= goal ? 'Today’s goal is done. You can stop here, or keep going.' : up ? 'One short lesson is a good day.' : 'Welcome back.'}</p></div>
      <div class="hm-stats">
        <a class="hm-stat" href="#/badges"><span class="k">Level ${lv.n}</span><b>${esc(lv.name)}</b><span class="hm-bar ink"><i style="width:${Math.round(lv.frac * 100)}%"></i></span><span class="s">${lv.to == null ? 'Top level so far' : `${plural(lv.left, 'star')} to the next level`}</span></a>
        <a class="hm-stat" href="#/badges"><span class="k">Stars</span><b class="big-n"><span class="star-ico" aria-hidden="true"></span>${total}</b><span class="s">Up to 3 in every lesson</span></a>
        <div class="hm-stat"><span class="k">In a row</span><b class="big-n">${streak} ${streak === 1 ? 'day' : 'days'}</b><span class="s">${streak ? 'Missing one day is a rest day.' : 'Starts with today’s lesson.'}</span></div>
      </div>
      ${nextCard}
      ${S.review ? S.review.card() : ''}
      <div class="hm-today sheet">
        <div class="hm-goal" role="img" aria-label="${today} of ${plural(goal, 'lesson')} today"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="var(--ok)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * fr).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/></svg><b>${Math.min(today, 99)}</b></div>
        <div class="hm-goaltext"><b>Today’s goal: ${plural(goal, 'lesson')}</b><span class="small">${today >= goal ? 'Done for today.' : today ? `${goal - today} more to go.` : 'Not started yet.'}</span>
          <div class="hm-days" role="img" aria-label="${week.filter((d) => d.on).length} of the last seven days">${week.map((d) => `<span class="${d.on ? 'on' : ''}${d.today ? ' today' : ''}">${d.l}</span>`).join('')}</div></div>
      </div>
      <div><h2 style="margin-bottom:12px">Subjects</h2><div class="hm-subjects">${subjects}</div></div>
      <div><div class="row" style="justify-content:space-between;margin-bottom:12px"><h2>Badges</h2><a class="link" href="#/badges">All badges</a></div><div class="badges shelf">${shelf.map((b) => G.badgeHTML(b, !!earned[b.id])).join('')}</div></div>
      <div class="hm-foot"><button type="button" data-settings>For grown ups</button><span>NasLearn ${S.VERSION}</span></div>
    </div>`;
    view.querySelector('[data-settings]').addEventListener('click', S.openSettings);
  }

  /* ---------- stars and badges ---------- */
  function badgesPage(view) {
    const total = G.total(), lv = G.level(total), earned = G.earned(), all = G.badges();
    const rows = cat.subjects.flatMap((s) => cat.ready(s.id).map((t) => { const T = S.TOPICS[t.id]; return `<a class="sj-topic s-${s.id}" href="#/t/${t.id}">${ring(topicStars(T) / topicMax(T))}<span><b>${esc(t.name)}</b><span>${esc(s.name)} · ${topicStars(T)} of ${topicMax(T)} stars</span></span><span class="st">Open</span></a>`; })).join('');
    view.innerHTML = `<div class="s-all">
      <div class="band"><div class="wrap"><a class="back" href="#/">${ARROW} Home</a><h1>Stars and badges</h1><p>Level ${lv.n}, ${esc(lv.name)}. ${plural(total, 'star')} so far${lv.to == null ? '.' : `, and ${plural(lv.left, 'more star')} to the next level.`}</p></div></div>
      <div class="wrap page">
        <section class="sj-sec"><h2>How stars are earned</h2><div class="panel"><div class="how">
          <div>${G.stars(1)}<span>Finish a lesson.</span></div>
          <div>${G.stars(2)}<span>Fix every mistake yourself, without pressing Show me.</span></div>
          <div>${G.stars(3)}<span>Say the big idea back at the end, in your own words.</span></div>
        </div><p class="small">A quiz gives up to 3 stars too: one for finishing, one for 6 out of 8, one for every answer right. Your best result is kept. Stars are never taken away.</p></div></section>
        <section class="sj-sec"><h2>Badges, ${Object.keys(earned).filter((k) => all.some((b) => b.id === k)).length} of ${all.length}</h2><div class="badges">${all.map((b) => G.badgeHTML(b, !!earned[b.id])).join('')}</div></section>
        ${rows ? `<section class="sj-sec"><h2>Stars by topic</h2><div class="sj-list">${rows}</div></section>` : ''}
      </div></div>`;
  }

  /* ---------- a subject ---------- */
  function subject(view, sid) {
    const s = cat.subject(sid);
    if (!s) return home(view);
    const row = (t) => {
      const T = S.TOPICS[t.id];
      if (T && T.lessons && T.lessons.length) {
        const n = P.count(T), m = T.lessons.length;
        return `<a class="sj-topic" href="#/t/${t.id}">${ring(n / m)}<span><b>${esc(t.name)}</b><span>${esc(T.unit || '')} · ${n} of ${plural(m, 'lesson')} · ${topicStars(T)} of ${topicMax(T)} stars</span></span><span class="st">${n === m ? 'Done' : n ? 'Continue' : 'Start'}</span></a>`;
      }
      return `<div class="sj-topic soon"><b>${esc(t.name)}</b><span class="st">Coming</span></div>`;
    };
    const ready = cat.ready(sid);
    view.innerHTML = `<div class="s-${sid}">
      <div class="band"><div class="wrap"><a class="back" href="#/">${ARROW} Home</a><h1>${esc(s.name)}</h1><p>${esc(s.level)}. ${ready.length ? `${plural(ready.length, 'topic')} ready so far. The rest of the year is below, in order.` : 'Lessons are coming. The year is laid out below.'}</p></div></div>
      <div class="wrap page">
        ${sid === 'maths' && S.drill ? S.drill.card() : ''}
        ${ready.length ? `<section class="sj-sec"><h2>Ready now</h2><div class="sj-list">${ready.map(row).join('')}</div></section>` : ''}
        ${SECTIONS[sid].map(([name, list]) => { const rest = list.map(([id]) => cat.topic(id)).filter((t) => !ready.includes(t) && !ready.some((r) => r.id === t.id)); return rest.length ? `<section class="sj-sec"><h2>${esc(name)}</h2><div class="sj-list">${rest.map(row).join('')}</div></section>` : ''; }).join('')}
      </div></div>`;
  }

  /* ---------- a topic ---------- */
  const TABS = [['learn', 'Learn'], ['play', 'Play'], ['quiz', 'Quiz'], ['remember', 'Remember']];
  function topic(view, tid, tab) {
    const t = cat.topic(tid);
    if (!t) return home(view);
    const T = S.TOPICS[tid] || null;
    if (!TABS.some(([k]) => k === tab)) tab = 'learn';
    S.store.set('me', 'last', tid);
    view.innerHTML = `<div class="s-${t.subject}">
      <div class="band"><div class="wrap"><a class="back" href="#/s/${t.subject}">${ARROW} ${esc(cat.subject(t.subject).name)}</a><h1>${esc(t.name)}</h1>${T && T.blurb && tab === 'learn' ? `<p>${T.blurb}</p>` : ''}
        <div class="tp-chips"><span>${esc((T && T.level) || cat.subject(t.subject).level)}</span>${T ? `<span><span class="star-ico" aria-hidden="true"></span>${topicStars(T)} of ${topicMax(T)}</span>` : ''}</div></div></div>
      <div class="tabs"><div class="wrap tabs-in" role="tablist">${TABS.map(([k, l]) => `<a role="tab" href="#/t/${tid}/${k}" ${k === tab ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</div></div>
      <div class="wrap"><div class="tp-body"></div></div></div>`;
    const body = view.querySelector('.tp-body');
    if (!T) { body.innerHTML = '<div class="empty">This topic is coming. The topics marked ready have lessons now.</div>'; return null; }
    return ({ learn: tabLearn, play: tabPlay, quiz: tabQuiz, remember: tabRemember })[tab](body, t, T) || null;
  }

  function tabLearn(body, t, T) {
    const nx = P.nextIndex(T);
    const items = T.lessons.map((L, i) => {
      const done = P.done(T.id, L.id), open = P.isOpen(T, i), next = i === nx;
      const meta = `${plural(L.screens.length, 'step')} · about ${L.mins || 5} minutes`;
      if (done) return `<li class="done"><span class="num">✓</span><a class="card" href="#/l/${T.id}/${L.id}"><b>${esc(L.title)}</b><span>${L.goal || meta}</span><span class="row" style="gap:8px">${G.stars(P.stars(T.id, L.id))}<span class="small">${P.stars(T.id, L.id) < 3 ? 'Play again for more stars.' : 'All three stars.'}</span></span></a></li>`;
      if (open) return `<li class="${next ? 'next' : ''}"><span class="num">${i + 1}</span><a class="card" href="#/l/${T.id}/${L.id}"><b>${esc(L.title)}</b><span>${L.goal || ''}</span><span class="small">${meta}</span><span class="btn subj go">${(S.store.get('me', 'resume', {}) || {}).l === L.id ? 'Continue' : 'Start'}</span></a></li>`;
      return `<li class="locked"><span class="num">${i + 1}</span><div class="card"><b>${esc(L.title)}</b><span class="lk">${LOCK}Opens after lesson ${i}</span></div></li>`;
    }).join('');
    const soon = (T.coming || []).map((c, k) => `<li class="soon"><span class="num">${T.lessons.length + k + 1}</span><div class="card"><b>${esc(c)}</b><span class="small">Coming</span></div></li>`).join('');
    body.innerHTML = `<ol class="path">${items}${soon}</ol>
      ${nx === -1 ? `<div class="panel"><h3>Every lesson here is done</h3><p class="meta">Now see if it has stuck: take the quiz for up to 3 more stars, or say the ideas back.</p><div class="row"><a class="btn subj" href="#/t/${T.id}/quiz">Take the quiz</a><a class="btn" href="#/t/${T.id}/remember">Remember</a></div></div>` : ''}`;
  }

  function tabPlay(body, t, T) {
    const sims = T.simulate || [];
    if (!sims.length) { body.innerHTML = '<div class="empty">The things to play with are coming.</div>'; return; }
    body.innerHTML = '<p class="lede">Play with these. Nothing here is marked. Change one thing and watch what happens.</p>';
    const ctls = [];
    sims.forEach((sim) => {
      if (sim.screens) { const p = el('div', 'panel', `<h3>${esc(sim.title)}</h3>${sim.intro ? `<p class="meta">${sim.intro}</p>` : ''}`); body.appendChild(p); ctls.push(practice(p, sim, t.subject)); return; }
      const p = el('div', 'panel', `<h3>${esc(sim.title)}</h3>${sim.intro ? `<p class="meta">${sim.intro}</p>` : ''}<div class="ls-fig"></div>${sim.prompts && sim.prompts.length ? `<div><div class="lab">Try this</div><ul class="prompts">${sim.prompts.map((q) => `<li>${q}</li>`).join('')}</ul></div>` : ''}`);
      body.appendChild(p);
      ctls.push(S.mountFig(p.querySelector('.ls-fig'), Object.assign({ free: true }, sim.widget), { subject: t.subject, free: true }));
    });
    return () => ctls.forEach((c) => { if (c && c.destroy) c.destroy(); });
  }

  /** A small practice set inside a panel: one screen at a time, Check, then Next. Not marked, no stars. */
  function practice(panel, sim, subject) {
    const box = el('div', 'mini'); panel.appendChild(box);
    const n = sim.screens.length;
    let k = 0, ctl = null, fig = null, state = 'ans', right = 0;
    const kill = () => [ctl, fig].forEach((c) => { if (c && c.destroy) { try { c.destroy(); } catch (_) {} } });
    function show() {
      kill(); state = 'ans';
      const sc = sim.screens[k];
      box.innerHTML = `<div class="mini-n">${k + 1} of ${n}</div>${sc.text ? `<div class="ls-text">${(Array.isArray(sc.text) ? sc.text : [sc.text]).map((x) => `<p>${x}</p>`).join('')}</div>` : ''}<div class="ls-fig"></div>${sc.ask ? `<div class="ls-ask">${sc.ask}</div>` : ''}<div class="ls-ctl"></div><div class="mini-fb" aria-live="polite"></div><div class="row mini-acts"></div>`;
      fig = sc.fig ? S.mountFig(box.querySelector('.ls-fig'), sc.fig, { subject }) : null;
      const ctx = { subject, changed: acts, submit: () => { const b = box.querySelector('.mini-acts .subj:not(:disabled)'); if (b) b.click(); } };
      ctl = (S.screenTypes[sc.type] || S.screenTypes.say)(box.querySelector('.ls-ctl'), sc, ctx);
      acts();
    }
    function acts() {
      const a = box.querySelector('.mini-acts'); if (!a) return;
      a.innerHTML = '';
      const b = (label, cls, fn, dis) => { const x = el('button', `btn ${cls}`, label); x.type = 'button'; x.disabled = !!dis; x.addEventListener('click', fn); a.appendChild(x); };
      if (state === 'ans') b('Check', 'subj', check, !(ctl && ctl.ready()));
      else if (state === 'wrong') { b('Try again', 'subj', () => { state = 'ans'; box.querySelector('.ls-ctl').classList.remove('locked'); if (ctl.retry) ctl.retry(); box.querySelector('.mini-fb').innerHTML = ''; acts(); }); b('Show me', 'quiet', () => { if (ctl.reveal) ctl.reveal(); state = 'done'; fb('info', 'Here it is.', sim.screens[k].why || ''); acts(); }); }
      else b(k < n - 1 ? 'Next' : 'Start again', 'subj', () => { k = (k + 1) % n; if (k === 0) right = 0; show(); });
    }
    const fb = (kind, head, text) => { box.querySelector('.mini-fb').innerHTML = `<div class="ls-fb ${kind}"><b>${head}</b>${text ? `<span>${text}</span>` : ''}</div>`; };
    function check() {
      const r = ctl.check() || {};
      box.querySelector('.ls-ctl').classList.add('locked');
      if (r.ok) { right++; S.sfx('ok'); state = 'done'; fb('ok', k === n - 1 ? `Correct. ${right} of ${n} this round.` : 'Correct.', sim.screens[k].why || ''); }
      else { S.sfx('no'); state = 'wrong'; fb('no', 'Not yet.', r.msg || sim.screens[k].hint || ''); }
      acts();
    }
    show();
    return { destroy: kill };
  }

  function tabQuiz(body, t, T) {
    const qs = T.quiz || [], ex = T.explain || [];
    const last = S.store.get('quiz', t.id, null);
    body.innerHTML = `${qs.length ? `<div class="panel"><h3>Quick quiz</h3><p class="meta">${plural(qs.length, 'question')}, one try each. ${last ? `Best so far: ${last.best} of ${last.questions}.` : 'Up to 3 stars.'}</p>${last ? G.stars(last.stars || 0) : ''}<div class="row"><a class="btn subj big" href="#/q/${t.id}">${last ? 'Try it again' : 'Start the quiz'}</a></div></div>` : ''}
      ${ex.length ? `<div><h2>Tell me why</h2><p class="small" style="margin-top:4px">Write or say your answer. ${'The Coach reads it, or you check it against the list.'}</p></div>` : ''}`;
    ex.forEach((q, k) => {
      const id = `ex${k}`;
      const box = el('div', 'explain-q', `<div class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><div class="q">${q.q}</div>${speakBtn(String(q.q))}</div>${q.fig ? '<div class="ls-fig"></div>' : ''}
        <div class="row sb-in"><textarea class="field" id="${id}" maxlength="600" rows="3" placeholder="Write or say your answer."></textarea><button class="btn mic" type="button" hidden></button></div>
        <div class="row"><button class="btn subj" type="button" data-check disabled>Check my answer</button></div><div class="out"></div>`);
      body.appendChild(box);
      if (q.fig) S.mountFig(box.querySelector('.ls-fig'), q.fig, { subject: t.subject });
      const ta = box.querySelector('textarea'), go = box.querySelector('[data-check]'), out = box.querySelector('.out');
      ta.value = S.store.get('explain', `${t.id}:${k}`, '');
      const upd = () => { go.disabled = ta.value.trim().length < 8; };
      ta.addEventListener('input', () => { upd(); S.store.set('explain', `${t.id}:${k}`, ta.value); }); upd();
      S.mic(box.querySelector('.mic'), { onFinal: (x) => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.trim(); upd(); } });
      const points = () => `<div class="ref"><span>A good answer says</span><ul class="points">${q.points.map((p) => `<li>${p}</li>`).join('')}</ul></div><div class="ref" style="margin-top:8px"><span>For example</span>${q.model}</div>`;
      go.addEventListener('click', async () => {
        go.disabled = true; out.innerHTML = '<div class="cb"></div>';
        const strip = (h) => String(h).replace(/<[^>]+>/g, '');
        const r = await S.probe(out.querySelector('.cb'), {
          system: S.voiceFor(t.subject) + `\n\nThe child is answering a "tell me why" question in ${cat.subject(t.subject).level} ${cat.subject(t.subject).name} (${t.name}). You have the points a good answer makes. Do not list them or give the answer. Say in one sentence what the answer already does well. If an important point is missing, ask one small question that points at it. If every point is there, say so plainly.`,
          prompt: `Question: ${strip(q.q)}\nPoints a good answer makes: ${q.points.map(strip).join(' | ')}\n\nThe child's answer: "${ta.value.trim().slice(0, 600)}"`,
          fallback: () => '', label: 'Coach',
        });
        if (!r) out.innerHTML = `<p class="small">Check your answer against this list. Did you say each one?</p>${points()}`;
        else out.insertAdjacentHTML('beforeend', '<button class="btn quiet small" type="button" data-model>Show a good answer</button>');
        const mb = out.querySelector('[data-model]');
        if (mb) mb.addEventListener('click', () => { mb.remove(); out.insertAdjacentHTML('beforeend', points()); });
        go.disabled = false; go.textContent = 'Check again';
      });
    });
    wireSpeak(body);
  }

  function tabRemember(body, t, T) {
    const list = T.keyIdeas || [];
    const gl = T.glossary || [];
    const secure = S.store.get('ideas', 'secure', {});
    body.innerHTML = `<p class="lede">The big ideas of this topic. Read one, hide it, then say it back.</p><ol class="ki"></ol>
      ${gl.length ? `<div><h2 style="margin-bottom:10px">Words to know</h2><div class="wordlist">${gl.map((g) => `<details><summary><span>${g.term}</span></summary><div class="row" style="flex-wrap:nowrap;align-items:flex-start;justify-content:space-between"><p>${g.def}</p>${speakBtn(`${noGloss(g.term)}. ${g.def}`)}</div></details>`).join('')}</div></div>` : ''}`;
    const ol = body.querySelector('.ki');
    list.forEach((k, n) => {
      const key = `${t.id}:${k.id || n}`;
      const li = el('li', secure[key] ? 'secure' : '', `<div><div class="row" style="flex-wrap:nowrap;align-items:flex-start;justify-content:space-between"><p>${k.text}</p>${speakBtn(String(k.text))}</div>${k.fig ? '<div class="ls-fig"></div>' : ''}<div class="acts"><div class="row"><button class="btn small" type="button" data-say>Say it back</button><span class="tick" ${secure[key] ? '' : 'hidden'}>Said back</span></div><div class="sb" hidden></div></div></div>`);
      ol.appendChild(li);
      if (k.fig) S.mountFig(li.querySelector('.ls-fig'), typeof k.fig === 'string' ? k.fig : Object.assign({ static: true }, k.fig), { subject: t.subject });
      const sb = li.querySelector('.sb');
      li.querySelector('[data-say]').addEventListener('click', (ev) => {
        sb.hidden = !sb.hidden; ev.currentTarget.textContent = sb.hidden ? 'Say it back' : 'Hide';
        li.querySelector('p').style.filter = sb.hidden ? '' : 'blur(7px)';
        if (!sb.hidden && !sb.dataset.on) {
          sb.dataset.on = '1';
          S.sayBack(sb, {
            prompt: k.say || 'Say this idea back in your own words.', ref: k.ref || k.text, context: `Topic: ${t.name}.`,
            onTried: () => { li.querySelector('p').style.filter = ''; },
            onDone: (_, ok) => { if (ok) { const s = S.store.get('ideas', 'secure', {}); if (!s[key]) G.bump('said'); s[key] = P.today(); S.store.set('ideas', 'secure', s); li.classList.add('secure'); li.querySelector('.tick').hidden = false; G.later(G.newsSince(G.total()), 300); } },
          });
        }
      });
    });
    wireSpeak(body);
  }

  /* ---------- a lesson ---------- */
  function lesson(view, tid, lid) {
    const T = S.TOPICS[tid]; const t = cat.topic(tid);
    const k = T ? T.lessons.findIndex((l) => l.id === lid) : -1;
    if (k === -1) { location.hash = `#/t/${tid}`; return; }
    if (!P.isOpen(T, k)) { location.hash = `#/t/${tid}`; S.toast(`Finish lesson ${k} first`); return; }
    const L = T.lessons[k];
    const r = S.store.get('me', 'resume', null);
    const start = r && r.t === tid && r.l === lid && !P.done(tid, lid) ? r.i || 0 : 0;
    S.store.set('me', 'last', tid);
    return S.play(view, {
      subject: t.subject, title: L.title, screens: L.screens, start,
      onStep: (i) => S.store.set('me', 'resume', { t: tid, l: lid, i }),
      onExit: () => { location.hash = `#/t/${tid}`; },
      onDone(res, ui) {
        const before = G.total();
        const was = P.get(tid, lid) || {};
        const now = new Date().toISOString();
        S.store.set('lessons', P.key(tid, lid), Object.assign({}, was, { done: was.done || now, again: was.done ? now : undefined, first: res.first, questions: res.questions, fixed: res.fixed, shown: res.shown }));
        const own = res.shown === 0;
        let got = 1 + (own ? 1 : 0);
        G.giveLessonStars(tid, lid, got);
        if (res.fixed) G.bump('fixed', res.fixed);
        G.logLesson(t.subject);
        S.store.set('me', 'resume', null);
        S.store.set('me', 'lastSubject', t.subject);
        const nextL = T.lessons[k + 1];
        const second = own ? (res.fixed ? `You fixed ${res.fixed === 1 ? 'your mistake' : `all ${res.fixed} mistakes`} yourself.` : 'Every answer was your own.') : 'Next time, try once more before Show me.';
        ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">${esc(t.name)} · lesson ${k + 1} of ${T.lessons.length}</div><h1>${esc(L.title)}: done</h1></div>
          <ol class="earn">
            <li class="on"><i>${G.STAR_SVG}</i><span>You finished the lesson.</span></li>
            <li class="${own ? 'on' : ''}"><i>${G.STAR_SVG}</i><span>${second}</span></li>
            <li class="${L.say ? '' : 'na'}" data-third><i>${G.STAR_SVG}</i><span>${L.say ? 'Say the big idea back, below.' : ''}</span></li>
          </ol>
          ${res.story && res.story.length ? `<div class="mystory"><div class="lab">${esc(L.storyTitle || 'Your story')}</div><p>${res.story.map((x) => esc(x)).join(' ')}</p></div>` : ''}
          ${L.takeaways && L.takeaways.length ? `<div><div class="lab">Remember</div><ul class="take">${L.takeaways.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}
          ${L.say ? '<div class="sayback"><h3>Say it back</h3><div class="sb"></div></div>' : ''}
          ${nextL ? `<p class="small">Next: ${esc(nextL.title)}. Or stop here; it will be waiting.</p>` : ''}`;
        // light the stars one by one
        const lit = [...ui.screen.querySelectorAll('.earn li.on')];
        lit.forEach((li, n) => { li.classList.remove('on'); setTimeout(() => { li.classList.add('on', 'pop'); if (n === 0) S.sfx('done'); }, S.reducedMotion() ? 0 : 350 + n * 420); });
        const third = ui.screen.querySelector('[data-third]');
        const showNews = (from, wait) => { G.later(G.newsSince(from), wait); G.paintTop(); };
        showNews(before, 1500);
        if (L.say) S.sayBack(ui.screen.querySelector('.sb'), {
          prompt: L.say.prompt, ref: L.say.ref, context: `The child has just finished the lesson "${L.title}" in ${t.name}.`,
          onTried: () => {
            if (third.classList.contains('on')) return;
            const b2 = G.total();
            third.classList.add('on', 'pop'); third.querySelector('span').textContent = 'You said the big idea back.';
            got += 1; G.giveLessonStars(tid, lid, got); G.bump('said'); S.sfx('star');
            showNews(b2, 700);
          },
        });
        if (nextL) ui.acts.appendChild(ui.btn('Back to the topic', 'quiet', ui.leave));
        ui.acts.appendChild(ui.btn(nextL ? 'Next lesson' : 'Back to the topic', 'subj main', () => { if (nextL) location.hash = `#/l/${tid}/${nextL.id}`; else ui.leave(); }));
      },
    });
  }

  /* ---------- a quiz ---------- */
  function quiz(view, tid) {
    const T = S.TOPICS[tid]; const t = cat.topic(tid);
    if (!T || !T.quiz || !T.quiz.length) { location.hash = `#/t/${tid}/quiz`; return; }
    return S.play(view, {
      subject: t.subject, title: 'Quiz', screens: T.quiz, mode: 'quiz',
      onExit: () => { location.hash = `#/t/${tid}/quiz`; },
      onDone(res, ui) {
        const before = G.total();
        const prev = S.store.get('quiz', tid, null) || {};
        const stars = 1 + (res.first >= Math.ceil(res.questions * 0.75) ? 1 : 0) + (res.first === res.questions ? 1 : 0);
        S.store.set('quiz', tid, { first: res.first, questions: res.questions, at: new Date().toISOString(), best: Math.max(prev.best || 0, res.first), stars: Math.max(prev.stars || 0, stars) });
        G.logLesson(t.subject);
        const again = [...new Set(res.missed.map((i) => T.quiz[i].lesson).filter(Boolean))].map((id) => T.lessons.find((l) => l.id === id)).filter(Boolean);
        ui.screen.innerHTML = `<div><div class="ls-title">${esc(t.name)} · quiz</div><h1>${res.first} of ${res.questions}</h1></div>
          <div>${G.stars(stars, 'big')}</div>
          <p class="ls-text">${res.first === res.questions ? 'Every one right. Try again in a few days to see if it stays.' : 'The ones you missed show you exactly what to practise.'}</p>
          ${again.length ? `<div><div class="lab">Worth doing again</div><ul class="take">${again.map((l) => `<li><a href="#/l/${tid}/${l.id}">${esc(l.title)}</a></li>`).join('')}</ul></div>` : ''}`;
        S.sfx('done');
        G.later(G.newsSince(before), 900); G.paintTop();
        ui.acts.appendChild(ui.btn('Back to the topic', 'subj main', ui.leave));
      },
    });
  }

  /* ---------- router ---------- */
  let cleanup = null;
  function route() {
    const parts = (location.hash || '').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    const view = S.$('#view');
    if (typeof cleanup === 'function') { try { cleanup(); } catch (_) {} }
    cleanup = null;
    S.hush();
    document.body.classList.remove('in-lesson');
    const [a, b, c] = parts;
    const here = a === 's' ? cat.subject(b) : (a === 't' || a === 'l' || a === 'q') ? cat.topic(b) : null;
    S.setLang(here ? (here.subject || here.id) : null);
    S.$$('.cele').forEach((x) => x.remove());
    G.onRoute(a === 'l' || a === 'q' || a === 'r' || a === 'd');
    view.innerHTML = '';
    try {
      if (a === 's') cleanup = subject(view, b);
      else if (a === 't') cleanup = topic(view, b, c);
      else if (a === 'l') cleanup = lesson(view, b, c);
      else if (a === 'q') cleanup = quiz(view, b);
      else if (a === 'badges') cleanup = badgesPage(view);
      else if (a === 'r' && S.review) cleanup = S.review.page(view, b);
      else if (a === 'd' && S.drill) cleanup = S.drill.page(view, b);
      else cleanup = home(view);
    } catch (e) { console.error(e); view.innerHTML = `<div class="wrap page"><p class="lede">This page did not open: ${esc(e.message)}</p><a class="btn" href="#/">Home</a></div>`; }
    if (a !== 'l' && a !== 'q' && a !== 'r' && a !== 'd') window.scrollTo(0, 0);
    G.paintTop();
    const t = a === 't' || a === 'l' || a === 'q' ? cat.topic(b) : a === 's' ? cat.subject(b) : null;
    document.title = `${t ? t.name + ' | ' : a === 'badges' ? 'Stars and badges | ' : a === 'r' ? 'Look back | ' : a === 'd' ? 'Drill | ' : ''}NasLearn`;
  }
  S.rerender = route;
  S.start = () => {
    S.$$('.ai-btn').forEach((b) => b.addEventListener('click', S.openSettings));
    window.addEventListener('hashchange', route);
    route();
    S.refreshEngine();
  };
})();
