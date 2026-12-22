/* =========================================================
   Secondary Studio: the shell
   Router and pages. Home, then a subject, then a topic with
   five tabs (Learn, Simulate, Quiz, Mind Map, Key Ideas), the
   same structure as the primary studio. Learn is a path of
   short lessons run by lesson.js.
   Routes: #/  #/s/<subject>  #/t/<topic>/<tab>  #/l/<topic>/<lesson>
           #/q/<topic>  #/mix  #/mix/slip/<topic>  #/i/<topic>/<investigation>  #/p/<topic>/<investigation>  #/book  #/map  #/map/<node>
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, el = S.el, P = S.progress;
  S.css('story', `
.story{border:1px solid var(--line);border-radius:var(--radius);background:var(--paper);margin:0 0 22px}
.story>summary{list-style:none;cursor:pointer;display:grid;gap:2px;padding:12px 16px 13px 46px;position:relative;min-height:44px}
.story>summary::-webkit-details-marker{display:none}
.story>summary::before{content:"";position:absolute;left:20px;top:19px;width:8px;height:8px;border-right:2px solid var(--subj);border-bottom:2px solid var(--subj);transform:rotate(-45deg);transition:transform .2s}
.story[open]>summary::before{transform:rotate(45deg)}
.story>summary:focus-visible{outline:2px solid var(--subj);outline-offset:2px;border-radius:var(--radius)}
.st-h{font:600 19px var(--display);color:var(--ink)}
.st-s{font-size:14.5px;color:var(--ink2);line-height:1.4}
.st-cards{display:grid;gap:16px;padding:4px 16px 16px}
.st-card{display:grid;gap:8px;max-width:560px;min-width:0}
.st-card+.st-card{border-top:1px solid var(--line);padding-top:16px}
.st-yr{font:500 13px var(--mono);color:var(--subj)}
.st-card h3{margin:0;font:600 18px var(--display);color:var(--ink)}
.st-card p{margin:0;font-size:15.5px;line-height:1.55;color:var(--ink)}
.st-more{font-size:14px;color:var(--ink3)}
.st-more a{color:var(--subj);display:inline-block;padding:8px 0;min-height:44px;box-sizing:border-box}
.st-note{margin:0;font-size:12.5px;color:var(--ink3)}
@media (prefers-reduced-motion:reduce){.story>summary::before{transition:none}}
`);

  /* ---------- the catalogue: subjects, syllabus sections, topics, ideas ---------- */
  const SECTIONS = {
    maths: [['Number and algebra', ['m-num', 'm-rat', 'm-speed', 'm-alg', 'm-quad', 'm-func']], ['Geometry and measurement', ['m-geo', 'm-trg', 'm-mens', 'm-vec']], ['Statistics and probability', ['m-data']], ['Calculus', ['m-calc']]],
    physics: [['Measurements', ['p-meas']], ['Newtonian mechanics', ['p-kin', 'p-dyn', 'p-mom', 'p-pres', 'p-en']], ['Thermal physics', ['p-kpm', 'p-tp', 'p-tpm']], ['Waves', ['p-wave', 'p-ems', 'p-light']], ['Electricity and magnetism', ['p-elec', 'p-stat', 'p-cur', 'p-dc', 'p-prac', 'p-mag', 'p-em', 'p-emi']], ['Radioactivity', ['p-rad']]],
    chemistry: [['Matter: structures and properties', ['c-exp', 'c-part', 'c-bond']], ['Chemical reactions', ['c-chg', 'c-calc', 'c-acid', 'c-qa', 'c-redox', 'c-pt', 'c-en', 'c-rate']], ['Chemistry in a sustainable world', ['c-org', 'c-air']]],
    biology: [['Cells and the chemistry of life', ['b-cell', 'b-move', 'b-mol']], ['The human body: maintaining life', ['b-nuth', 'b-trs', 'b-th', 'b-resp', 'b-exc', 'b-coord', 'b-inf']], ['Living together: plants, animals and ecosystems', ['b-plant', 'b-eco']], ['Continuity of life', ['b-mg', 'b-repro', 'b-inh']]],
    history: [['Secondary One', ['h-temasek', 'h-port']], ['Secondary Two', ['h-indep', 'h-nation']]],
    geography: [['Introduction', ['g-intro']], ['How can we sustainably manage natural resources?', ['g-water', 'g-forest']], ['How can we sustainably build cities?', ['g-housing', 'g-transport']]],
  };
  S.SECTIONS = SECTIONS;
  const D = S.MAP || { subjects: [], topics: [], ideas: [], floors: {} };
  const byId = {};
  D.subjects.forEach((s) => { byId[s.id] = s; });
  D.topics.forEach((t) => { byId[t.id] = t; });
  const cat = {
    subjects: D.subjects,
    subject: (id) => D.subjects.find((s) => s.id === id),
    topic: (id) => D.topics.find((t) => t.id === id),
    ideas: (tid, floor) => D.ideas.filter((i) => i.topic === tid && (floor == null || (i.floor || 2) === floor)),
    floorName: (subj, n) => ((D.floors && D.floors[subj]) || []).filter((f) => f.n === n).map((f) => f.name)[0] || '',
    floors: (tid) => [...new Set(D.ideas.filter((i) => i.topic === tid).map((i) => i.floor || 2))].sort(),
    sectionOf(tid) { const t = cat.topic(tid); if (!t) return ''; const s = (SECTIONS[t.subject] || []).find(([, ids]) => ids.includes(tid)); return s ? s[0] : ''; },
    ready: (subj) => D.topics.filter((t) => t.subject === subj && S.TOPICS[t.id] && S.TOPICS[t.id].lessons && S.TOPICS[t.id].lessons.length),
  };
  S.cat = cat;

  const LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.2" y="7" width="9.6" height="6.6" rx="1.4"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7"/></svg>';
  const ARROW = '<span aria-hidden="true">←</span>';
  const ring = (frac) => { const c = 2 * Math.PI * 18; return `<svg class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="var(--subj)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * frac).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/></svg>`; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ---------- home ---------- */
  function home(view) {
    const name = S.store.get('me', 'name', 'Alexey');
    const h = new Date().getHours();
    const hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const up = S.path.next();
    const days = S.store.get('effort', 'days', {});
    const week = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const iso = P.iso(d); return { iso, on: !!days[iso], today: k === 6, l: 'SMTWTFS'[d.getDay()] }; });
    const shown = week.filter((d) => d.on).length;
    let nextCard = '';
    if (up) {
      const t = cat.topic(up.T.id); const L = up.T.lessons[up.k]; const why = S.path.why(up);
      nextCard = `<a class="hm-next s-${t.subject}" href="#/l/${t.id}/${L.id}">
        <span class="ens" aria-hidden="true"></span>
        <span class="k">${up.resumed ? 'Pick up where you stopped' : P.count(up.T) || Object.keys(days).length ? 'Next lesson' : 'Start here'} · ${esc(cat.subject(t.subject).name)}, ${esc(t.name)}</span>
        <h2>${esc(L.title)}</h2>
        <span class="meta">Lesson ${up.k + 1} of ${up.T.lessons.length} · about ${L.mins || 6} minutes${why ? `<br>${esc(why)}` : ''}</span>
        <span class="go">${up.resumed ? 'Continue' : 'Begin'}</span>
      </a>`;
      if (S.check.offer(up.T, L)) nextCard = `<div class="hm-nx">${nextCard}${S.check.link(up.T, L)}</div>`;
    } else if (Object.keys(S.TOPICS).length) {
      nextCard = `<div class="sheet" style="padding:22px"><h2>Every lesson so far is done</h2><p class="small" style="margin-top:6px">More are being written. Until then, the quizzes, the key ideas and the map are the best use of your time.</p></div>`;
    }
    let qCard = '';
    if (S.inq) {
      const list = S.inq.all();
      const draft = list.find((e) => S.inq.status(e) === 'draft');
      const fresh = list.filter((e) => S.inq.status(e) === 'new');
      const day = Math.floor(Date.now() / 864e5);
      const e = draft || (fresh.length ? fresh[day % fresh.length] : null);
      if (e) {
        const t = cat.topic(e.tid);
        qCard = `<a class="sheet hm-q s-${e.subject}" href="#/i/${e.tid}/${e.inv.id}"><span class="k">${draft ? 'Your investigation in progress' : 'A question to investigate'} · ${esc(cat.subject(e.subject).name)}, ${esc(t ? t.name : '')}</span><q>${e.inv.question}</q><span class="meta">${esc(e.inv.title)} · about ${e.inv.mins || 10} minutes · you take the readings</span></a>`;
      } else if (list.length) {
        const book = S.store.get('notebook', 'list', []);
        if (book.length) { const b = book[day % book.length], t = cat.topic(b.t); qCard = `<a class="sheet hm-q s-${t ? t.subject : 'all'}" href="#/p/${esc(b.t)}/${esc(b.i)}"><span class="k">From your lab book</span><q>${esc(b.text)}</q><span class="meta">Your own question. Plan how you would test it.</span></a>`; }
      }
    }
    // One larger piece of work at a time: a question in parts that he is ready for takes turns with an investigation; one half done comes first.
    const pCard = S.paper ? S.paper.card() : '', half = /half done/.test(pCard);
    if (pCard && (half || !/in progress/.test(qCard)) && (half || !qCard || Math.floor(Date.now() / 864e5) % 2 === 0)) qCard = pCard;
    const mixCard = S.review ? S.review.card() : '';
    const mixDue = /hm-mix/.test(mixCard);
    let bookLink = '';
    if (S.inq && S.labBook) {
      const nd = S.inq.every().filter((e) => S.inq.status(e) === 'done').length, nq = S.store.get('notebook', 'list', []).length;
      if (nd || nq) bookLink = `<a class="hm-link" href="#/book">Your lab book: ${plural(nd, 'investigation')} done${nq ? `, ${plural(nq, 'question')} to investigate` : ''}</a>`;
    }
    const subjects = cat.subjects.map((s) => {
      const ready = cat.ready(s.id);
      const total = ready.reduce((a, t) => a + S.TOPICS[t.id].lessons.length, 0);
      const done = ready.reduce((a, t) => a + P.count(S.TOPICS[t.id]), 0);
      return `<a class="hm-subj s-${s.id}" href="#/s/${s.id}"><b>${esc(s.name)}</b><span>${total ? `${done} of ${plural(total, 'lesson')}` : 'Lessons coming'}<span class="hm-bar"><i style="width:${total ? Math.round(done / total * 100) : 0}%"></i></span></span></a>`;
    }).join('');
    view.innerHTML = `<div class="wrap page">
      <div class="hm-hello"><h1>${hello}, ${esc(name)}.</h1><p>${S.path.doneToday() ? (mixDue ? 'One lesson done today. The mix is still waiting, and then that is enough.' : 'You have done a lesson today, and that is enough. The next one will keep.') : mixDue && up ? 'A few questions to warm up, then one short lesson. That is enough for today.' : up ? 'One short lesson is enough for today.' : mixDue ? 'Start with the mix.' : 'Welcome back.'}</p>${S.VERSION ? `<button type="button" class="hm-vtag" data-ver>Version ${S.VERSION.n} · what changed</button>` : ''}</div>
      ${mixDue ? mixCard : ''}
      ${nextCard}
      ${mixDue ? '' : mixCard}
      ${S.path.panel(up)}
      ${qCard}
      ${bookLink}
      <div class="hm-week"><div class="hm-days" role="img" aria-label="${plural(shown, 'day')} studied in the last seven">${week.map((d) => `<span class="${d.on ? 'on' : ''}${d.today ? ' today' : ''}">${d.l}</span>`).join('')}</div><span class="small">${shown ? `${plural(shown, 'day')} this week. Showing up is the habit.` : 'Your week starts with the first lesson.'}</span></div>
      ${S.record ? S.record.link() : ''}
      <div><h2 style="margin-bottom:12px">Subjects</h2><div class="hm-subjects">${subjects}</div></div>
      <a class="sheet hm-map s-all" href="#/map"><div><h3>The map</h3><p class="small">${D.topics.length} topics, ${D.ideas.length} ideas and the threads that tie the subjects together. Start from a subject, or from something you have noticed.</p></div><svg viewBox="0 0 120 84" fill="none" aria-hidden="true"><path d="M60 42C40 42 44 16 26 16M60 42C40 42 42 42 22 42M60 42C40 42 44 68 26 68M60 42c20 0 16-18 34-18M60 42c20 0 16 18 34 18" stroke="var(--line2)" stroke-width="1.4"/><circle cx="26" cy="16" r="5" fill="var(--maths)"/><circle cx="22" cy="42" r="5" fill="var(--physics)"/><circle cx="26" cy="68" r="5" fill="var(--chemistry)"/><circle cx="94" cy="24" r="5" fill="var(--biology)"/><circle cx="94" cy="60" r="5" fill="var(--ink)"/><rect x="44" y="30" width="32" height="24" rx="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/></svg></a>
      <div class="hm-foot"><button type="button" data-settings>Coach and settings</button>${window.claude && typeof window.claude.use === 'function' ? '' : '<a href="bench/index.html">Earlier prototypes</a>'}</div>
      ${S.VERSION ? `<details class="hm-ver"><summary>Version ${S.VERSION.n} · ${esc(S.VERSION.date)} · what changed</summary><ul>${S.VERSION.log.slice(0, 6).map(([n, d, t]) => `<li><b>${n}</b><span>${esc(t)} <span class="small">${esc(d)}</span></span></li>`).join('')}</ul></details>` : ''}
    </div>`;
    view.querySelector('[data-settings]').addEventListener('click', S.openSettings);
    S.path.bind(view);
    const vt = view.querySelector('[data-ver]'), vd = view.querySelector('.hm-ver');
    if (vt && vd) vt.addEventListener('click', () => { vd.open = true; vd.scrollIntoView({ behavior: S.reducedMotion() ? 'auto' : 'smooth', block: 'start' }); });
  }

  /* ---------- a subject ---------- */
  function subject(view, sid) {
    const s = cat.subject(sid);
    if (!s) return home(view);
    const row = (t) => {
      const T = S.TOPICS[t.id];
      if (T && T.lessons && T.lessons.length) {
        const n = P.count(T), m = T.lessons.length;
        return `<a class="sj-topic" href="#/t/${t.id}">${ring(n / m)}<span><b>${esc(t.name)}</b><span>${esc(T.unit || cat.floorName(sid, T.floor || 1))} · ${n} of ${plural(m, 'lesson')}</span></span><span class="st">${n === m ? 'Done' : n ? 'Continue' : 'Start'}</span></a>`;
      }
      return `<a class="sj-topic soon" href="#/t/${t.id}"><b>${esc(t.name)}</b><span class="st">Lessons coming</span></a>`;
    };
    const ready = cat.ready(sid);
    view.innerHTML = `<div class="s-${sid}">
      <div class="band"><div class="wrap"><a class="back" href="#/">${ARROW} Home</a><h1>${esc(s.name)}</h1><p>${ready.length ? `${plural(ready.length, 'topic')} with lessons so far. The rest of the course is laid out below, in the order of the syllabus.` : 'Lessons for this subject are being written. The course is laid out below.'}</p></div></div>
      <div class="wrap page">
        ${ready.length ? `<section class="sj-sec"><h2>Start here</h2><div class="sj-list">${ready.map(row).join('')}</div></section>` : ''}
        ${(SECTIONS[sid] || []).map(([name, ids]) => `<section class="sj-sec"><h2>${esc(name)}</h2><div class="sj-list">${ids.map((id) => cat.topic(id)).filter(Boolean).map(row).join('')}</div></section>`).join('')}
      </div></div>`;
  }

  /* ---------- a topic ---------- */
  const TABS = [['learn', 'Learn'], ['simulate', 'Simulate'], ['quiz', 'Quiz'], ['mindmap', 'Mind Map'], ['ideas', 'Key Ideas']];
  /** History and Geography have no simulations: their second tab holds maps, timelines and sources to explore, and their inquiries. */
  const HUM = ['history', 'geography'];
  S.isHum = (subj) => HUM.includes(subj);
  const tabName = (k, l, subj) => (k === 'simulate' && S.isHum(subj) ? 'Explore' : l);
  function topic(view, tid, tab) {
    const t = cat.topic(tid);
    if (!t) return home(view);
    const T = S.TOPICS[tid] || null;
    if (!TABS.some(([k]) => k === tab)) tab = 'learn';
    S.store.set('me', 'last', tid);
    const floors = cat.floors(tid);
    const cur = (T && T.floor) || floors[0] || 1;
    view.innerHTML = `<div class="s-${t.subject}">
      <div class="band"><div class="wrap"><a class="back" href="#/s/${t.subject}">${ARROW} ${esc(cat.subject(t.subject).name)}</a><h1>${esc(t.name)}</h1>${T && T.blurb && tab === 'learn' ? `<p>${T.blurb}</p>` : ''}
        <div class="tp-chips">${floors.map((f) => `<span class="${f === cur ? '' : 'off'}">${esc(cat.floorName(t.subject, f))}${f === cur ? '' : ', later'}</span>`).join('')}</div></div></div>
      <div class="tabs"><div class="wrap tabs-in" role="tablist">${TABS.map(([k, l]) => `<a role="tab" href="#/t/${tid}/${k}" ${k === tab ? 'aria-current="page"' : ''}>${tabName(k, l, t.subject)}</a>`).join('')}</div></div>
      <div class="wrap"><div class="tp-body"></div></div></div>`;
    const body = view.querySelector('.tp-body');
    return ({ learn: tabLearn, simulate: tabSim, quiz: tabQuiz, mindmap: tabMap, ideas: tabIdeas })[tab](body, t, T, cur) || null;
  }

  function tabLearn(body, t, T) {
    if (!T || !T.lessons || !T.lessons.length) {
      const ideas = cat.ideas(t.id, cat.floors(t.id)[0]);
      body.innerHTML = `<div class="empty">Lessons for this topic are being written. The key ideas and the mind map are ready now, and the map shows how this topic ties to the others.</div>
        ${ideas.length ? `<div><h2 style="margin-bottom:10px">What this topic covers first</h2><ul class="prompts">${ideas.map((i) => `<li>${esc(i.name)}</li>`).join('')}</ul></div>` : ''}
        <div class="row"><a class="btn" href="#/t/${t.id}/ideas">Key ideas</a><a class="btn" href="#/map/${t.id}">See it on the map</a></div>`;
      return;
    }
    const nx = P.nextIndex(T);
    const items = T.lessons.map((L, i) => {
      const done = P.done(T.id, L.id), open = P.isOpen(T, i), next = i === nx || (nx === -1 && false);
      const meta = `${plural(L.screens.length, 'step')} · about ${L.mins || 6} minutes`;
      if (done) return `<li class="done"><span class="num">✓</span><a class="card" href="#/l/${T.id}/${L.id}"><b>${esc(L.title)}</b><span>${esc(L.goal || meta)}</span><span class="small">${P.get(T.id, L.id).known ? `You showed you know this${P.get(T.id, L.id).first < S.check.SIZE ? '' : ', with every answer right,'} on ${S.check.day(P.get(T.id, L.id).done)}. Tap to go through the lesson.` : 'Done. Tap to go through it again.'}</span></a></li>`;
      const known = S.check.offer(T, L), rs = S.store.get('me', 'resume', null), resumed = !!rs && rs.t === T.id && rs.l === L.id;
      if (open) return `<li class="${next ? 'next' : ''}"><span class="num">${i + 1}</span><div class="kn"><a class="card" href="#/l/${T.id}/${L.id}"><b>${esc(L.title)}</b><span>${esc(L.goal || '')}</span><span class="small">${meta}</span><span class="btn subj go">${resumed ? 'Continue' : 'Start'}</span></a>${known ? S.check.link(T, L, true) : ''}</div></li>`;
      return `<li class="locked"><span class="num">${i + 1}</span><div class="card"><b>${esc(L.title)}</b><span class="lk">${LOCK}Opens after lesson ${i}${known ? `, or <a class="kn-link" href="${S.check.href(T, L)}">show that you know it</a>` : ''}</span></div></li>`;
    }).join('');
    const soon = (T.coming || []).map((c, k) => `<li class="soon"><span class="num">${T.lessons.length + k + 1}</span><div class="card"><b>${esc(c)}</b><span class="small">Being written</span></div></li>`).join('');
    const story = T.story && T.story.length;
    body.innerHTML = `${story ? `<details class="story"><summary><span class="st-h">The story so far</span><span class="st-s">${T.storyIntro || `${T.story.length} pictures, to read before or after the lessons.`}</span></summary><div class="st-cards"></div></details>` : ''}<ol class="path">${items}${soon}</ol>
      ${nx === -1 ? `<div class="panel"><h3>Every lesson here is done</h3><p class="meta">Now check that it has stuck: take the quiz, say the key ideas back, or build the mind map from memory.</p><div class="row"><a class="btn subj" href="#/t/${T.id}/quiz">Take the quiz</a><a class="btn" href="#/t/${T.id}/ideas">Key ideas</a></div></div>` : ''}`;
    if (story) {
      const d = body.querySelector('details.story');
      d.addEventListener('toggle', () => { if (d.open && !d.dataset.drawn) { d.dataset.drawn = '1'; d.querySelector('.st-cards').innerHTML = T.story.map((c) => storyCard(T, c)).join('') + `<p class="st-note">${T.storyNote || 'The pictures are reconstructions drawn in the studio, not pictures of the time.'}</p>`; } });
    }
  }

  /**
   * One card of a topic's story (topic.story): { y, title, text, lesson, and a picture: clip and scene (a still from a clip),
   * or draw(K) returning SVG drawn with Studio.clipKit, h its height }. The cards are drawn only when the story is opened.
   */
  function storyCard(T, c) {
    const li = T.lessons.findIndex((L) => L.id === c.lesson);
    let pic = '';
    try {
      if (c.clip && S.clipStill) pic = S.clipStill(c.clip, c.scene || 0);
      else if (c.draw && S.clipKit) pic = `<svg class="clp-svg" viewBox="0 0 340 ${c.h || 200}" role="img" aria-label="${esc(c.alt || c.title)}">${c.draw(S.clipKit)}</svg>`;
    } catch (e) { console.error(e); pic = ''; }
    const lab = li < 0 ? '' : `More in lesson ${li + 1}, ${esc(T.lessons[li].title)}`;
    const more = li < 0 ? '' : P.isOpen(T, li) ? `<a href="#/l/${T.id}/${c.lesson}">${lab}</a>` : `<span>${lab}</span>`;
    return `<article class="st-card"><div class="st-yr">${c.y}</div><h3>${c.title}</h3>${pic ? `<div class="clp-stage">${pic}</div>` : ''}<p>${c.text}</p>${more ? `<div class="st-more">${more}</div>` : ''}</article>`;
  }

  function tabSim(body, t, T) {
    const sims = (T && T.simulate) || [];
    const inv = S.investigations ? S.investigations(body, t, T) : false;
    if (!sims.length) { if (!inv) body.innerHTML = '<div class="empty">The interactive for this topic is being built.</div>'; return; }
    body.appendChild(el('div', 'iq-sec', `${inv ? '<h2>Free play</h2>' : ''}<p class="lede">${t.subject === 'geography' ? 'Explore it freely. Nothing here is marked. Ask what each diagram or view shows, and what it leaves out.' : S.isHum(t.subject) ? 'Explore it freely. Nothing here is marked. Ask what each map, timeline or source can tell you, and what it cannot.' : 'Play with it freely. Nothing here is marked. Change one thing at a time and watch what follows.'}</p>`));
    const ctls = [], todo = [];
    sims.forEach((sim) => {
      const p = el('div', 'panel', `<h3>${esc(sim.title)}</h3>${sim.intro ? `<p class="meta">${sim.intro}</p>` : ''}<div class="ls-fig"></div>${sim.prompts && sim.prompts.length ? `<div><div class="lab">Observe and infer</div><ul class="prompts">${sim.prompts.map((q) => `<li>${q}</li>`).join('')}</ul></div>` : ''}`);
      body.appendChild(p);
      todo.push(() => ctls.push(S.mountFig(p.querySelector('.ls-fig'), Object.assign({ free: true }, sim.widget), { subject: t.subject, free: true })));
    });
    // The first two are drawn at once and the rest one at a time after, so a tab of ten still opens quickly on a phone.
    let timer = 0;
    const next = () => { if (!todo.length) return; todo.shift()(); timer = setTimeout(next, 16); };
    if (todo.length) todo.shift()();
    next();
    return () => { clearTimeout(timer); todo.length = 0; ctls.forEach((c) => { if (c && c.destroy) c.destroy(); }); };
  }

  function tabQuiz(body, t, T) {
    const qs = (T && T.quiz) || [], ex = (T && T.explain) || [];
    if (!qs.length && !ex.length) { body.innerHTML = '<div class="empty">The quiz for this topic is being written.</div>'; return; }
    const last = S.store.get('quiz', t.id, null);
    body.innerHTML = `${qs.length ? `<div class="panel"><h3>Quick quiz</h3><p class="meta">${plural(qs.length, 'question')}, one attempt each, with the reason shown after every answer. ${qs.some((q) => q.redraw) ? 'The numbers are new each time. ' : ''}${last ? `Last time: ${last.first} of ${last.questions}.` : ''}</p><div class="row"><a class="btn subj big" href="#/q/${t.id}">${last ? 'Take it again' : 'Start the quiz'}</a></div></div>` : ''}
      ${S.paper ? S.paper.panel(t.id) : ''}
      ${S.review ? S.review.slipPanel(t.id) : ''}
      ${ex.length ? '<div><h2>Explain it</h2><p class="small" style="margin-top:4px">Written answers, the way an exam asks. The Coach reads yours and asks about the weakest link. This is coaching, not an examiner\'s mark.</p></div>' : ''}`;
    ex.forEach((q, k) => {
      const id = `ex${k}`;
      const box = el('div', 'explain-q', `<div class="marks">Question ${k + 1} · ${plural(q.marks || 2, 'mark')}</div><div class="q">${q.q}</div>
        <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea class="field" id="${id}" maxlength="1500" placeholder="Write your answer in full sentences."></textarea><button class="btn mic" type="button" hidden></button></div>
        <div class="row"><button class="btn subj small" type="button" data-check disabled>Check with the Coach</button><button class="btn quiet small" type="button" data-model hidden>Show a model answer</button></div><div class="out"></div>`);
      body.appendChild(box);
      const ta = box.querySelector('textarea'), go = box.querySelector('[data-check]'), out = box.querySelector('.out'), mb = box.querySelector('[data-model]');
      ta.value = S.store.get('explain', `${t.id}:${k}`, '');
      const upd = () => { go.disabled = ta.value.trim().length < 15; };
      ta.addEventListener('input', () => { upd(); S.store.set('explain', `${t.id}:${k}`, ta.value); }); upd();
      S.mic(box.querySelector('.mic'), { onFinal: (x) => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.trim(); upd(); } });
      const points = () => `<div class="ref"><span>A full answer makes these points</span><ul class="points">${q.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>`;
      mb.addEventListener('click', () => { mb.hidden = true; out.insertAdjacentHTML('beforeend', `<div class="ref" style="margin-top:10px"><span>Model answer</span>${q.model}</div>`); });
      go.addEventListener('click', async () => {
        go.disabled = true; out.innerHTML = '<div class="cb"></div>';
        const strip = (h) => String(h).replace(/<[^>]+>/g, '');
        const r = await S.probe(out.querySelector('.cb'), {
          system: S.VOICE + `\n\nThe student is answering an exam style question in ${cat.subject(t.subject).name} (${t.name}, Lower Secondary). You have the marking points. Do not reveal them or the model answer. Say in one sentence what the answer already does well, precisely. Then ask one question aimed at the most important marking point that is missing or vague. If every point is present and precise, say so plainly and ask the student to tighten one word.`,
          prompt: `Question (${q.marks || 2} marks): ${strip(q.q)}\nMarking points: ${q.points.map(strip).join(' | ')}\n\nThe student's answer: "${ta.value.trim().slice(0, 1500)}"`,
          fallback: () => '', label: 'Coach',
        });
        if (!r) out.innerHTML = `<p class="small">The live Coach is off, so mark it yourself: tick each point your answer makes clearly.</p>${points()}`;
        mb.hidden = false; go.disabled = false; go.textContent = 'Check again';
      });
    });
  }

  function tabMap(body, t, T) {
    const ideas = cat.ideas(t.id, (T && T.floor) || cat.floors(t.id)[0]);
    const seed = (T && T.mindmap) || { nodes: ideas.map((i) => i.name), links: [], required: ideas.map((i) => i.name) };
    if (!S.mindMap) { body.innerHTML = '<div class="empty">The mind map builder did not load.</div>'; return; }
    return S.mindMap(body, { id: t.id, subject: t.subject, title: t.name, seed });
  }

  function tabIdeas(body, t, T, floor) {
    const list = (T && T.keyIdeas) || cat.ideas(t.id, floor).map((i) => ({ id: i.id, text: `<b>${esc(i.name)}.</b> ${esc(i.note)}`, say: `Explain "${i.name.toLowerCase()}" in your own words.`, ref: esc(i.note) }));
    const gl = (T && T.glossary) || [];
    const secure = S.store.get('ideas', 'secure', {});
    body.innerHTML = `<p class="lede">The ideas to carry out of this topic, in precise words. Read one, cover it, then say it back.</p><ol class="ki"></ol>
      ${gl.length ? `<div><h2 style="margin-bottom:10px">Glossary</h2><div class="gloss">${gl.map((g) => `<details><summary>${g.term}</summary><p>${g.def}</p></details>`).join('')}</div></div>` : ''}`;
    const ol = body.querySelector('.ki');
    list.forEach((k, n) => {
      const key = `${t.id}:${k.id || n}`;
      const li = el('li', secure[key] ? 'secure' : '', `<div><p>${k.text}</p><div class="acts"><div class="row"><button class="btn small" type="button" data-say>Say it back</button><span class="tick" ${secure[key] ? '' : 'hidden'}>Said back securely</span></div><div class="sb" hidden></div></div></div>`);
      ol.appendChild(li);
      const sb = li.querySelector('.sb');
      li.querySelector('[data-say]').addEventListener('click', (ev) => {
        sb.hidden = !sb.hidden; ev.currentTarget.textContent = sb.hidden ? 'Say it back' : 'Hide';
        li.querySelector('p').style.filter = sb.hidden ? '' : 'blur(6px)';
        if (!sb.hidden && !sb.dataset.on) {
          sb.dataset.on = '1';
          S.sayBack(sb, { prompt: k.say || 'Say this idea back in your own words.', ref: k.ref || k.text, subject: t.subject, context: `Topic: ${t.name}.`, onDone: (ok) => { li.querySelector('p').style.filter = ''; if (ok) { const s = S.store.get('ideas', 'secure', {}); s[key] = P.today(); S.store.set('ideas', 'secure', s); li.classList.add('secure'); li.querySelector('.tick').hidden = false; } } });
        }
      });
    });
  }

  /* ---------- a lesson, a quiz ---------- */
  /** After a lesson: what the path holds next, usually in another subject, and that it can wait. */
  function onPath(tid) {
    const up = S.path.next(), L = up.T.lessons[up.k], t = cat.topic(up.T.id);
    return `Next on your path: ${up.T.id === tid ? '' : `${esc(cat.subject(t.subject).name)}, `}${esc(L.title)}, about ${L.mins || 6} minutes. It will be on the home page when you want it.`;
  }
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
      onStep: (i) => {
        S.store.set('me', 'resume', { t: tid, l: lid, i });
        const s = i === 0 && S.check.offer(T, L) && view.querySelector('.ls-screen');
        if (s) s.insertAdjacentHTML('beforeend', S.check.link(T, L));
      },
      onExit: () => { location.hash = `#/t/${tid}`; },
      onDone(res, ui) {
        const was = P.get(tid, lid);
        S.store.set('lessons', P.key(tid, lid), { done: (was && !was.known && was.done) || new Date().toISOString(), again: was && was.done && !was.known ? new Date().toISOString() : undefined, first: res.first, questions: res.questions, tries: res.tries });
        S.store.set('me', 'resume', null);
        const nextL = T.lessons[k + 1];
        const retried = res.questions - res.first;
        ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">${esc(t.name)} · lesson ${k + 1} of ${T.lessons.length}</div><h1>${esc(L.title)}: done</h1></div>
          <p class="ls-text">${res.questions ? (retried ? `You answered ${res.first} of ${res.questions} first time. The ${retried === 1 ? 'one' : retried} you retried ${retried === 1 ? 'is' : 'are'} where the learning happened.` : `All ${res.questions} answered first time. Tomorrow, check that it is still there.`) : ''}</p>
          ${L.takeaways && L.takeaways.length ? `<div><div class="lab">What to carry away</div><ul class="take">${L.takeaways.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}
          ${L.say ? '<div class="sayback"><h3>Before you go: say it back</h3><div class="sb"></div></div>' : ''}
          ${S.paper ? S.paper.opened(tid, lid) : ''}
          ${S.path.next() ? `<p class="small">${onPath(tid)}</p>` : ''}`;
        if (L.say) S.sayBack(ui.screen.querySelector('.sb'), { prompt: L.say.prompt, ref: L.say.ref, subject: t.subject, context: `The student has just finished the lesson "${L.title}" in ${t.name}.` });
        ui.acts.appendChild(nextL ? ui.btn('Next lesson here', 'quiet', () => { location.hash = `#/l/${tid}/${nextL.id}`; }) : ui.btn('Back to the topic', 'quiet', ui.leave));
        ui.acts.appendChild(ui.btn('Done for now', 'subj main', () => { location.hash = '#/'; }));
      },
    });
  }

  function quiz(view, tid) {
    const T = S.TOPICS[tid]; const t = cat.topic(tid);
    if (!T || !T.quiz || !T.quiz.length) { location.hash = `#/t/${tid}/quiz`; return; }
    return S.play(view, {
      subject: t.subject, title: 'Quiz', screens: T.quiz.map((q) => S.fresh(q)), mode: 'quiz',
      onExit: () => { location.hash = `#/t/${tid}/quiz`; },
      onDone(res, ui) {
        S.store.set('quiz', tid, { first: res.first, questions: res.questions, at: new Date().toISOString() });
        if (S.review) S.review.fromQuiz(tid, res);
        const again = [...new Set(res.missed.map((i) => T.quiz[i].lesson).filter(Boolean))].map((id) => T.lessons.find((l) => l.id === id)).filter(Boolean);
        ui.screen.innerHTML = `<div><div class="ls-title">${esc(t.name)} · quiz</div><h1>${res.first} of ${res.questions}</h1></div>
          <p class="ls-text">${res.first === res.questions ? 'Every one right. Come back in a few days and see whether it has stayed.' : 'The ones you missed are the useful part: they show exactly what to go over.'}</p>
          ${again.length ? `<div><div class="lab">Worth going through again</div><ul class="take">${again.map((l) => `<li><a href="#/l/${tid}/${l.id}">${esc(l.title)}</a></li>`).join('')}</ul></div>` : ''}`;
        const more = S.fresh.button(ui, { subject: t.subject, name: t.name, back: `#/t/${tid}/quiz`, qs: res.missed.map((i) => T.quiz[i]) });
        if (more) ui.acts.appendChild(more);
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
    document.body.classList.remove('in-lesson');
    view.innerHTML = '';
    const [a, b, c] = parts;
    S.$$('.top nav a').forEach((n) => { if (n.getAttribute('href') === `#/${a}`) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); });
    try {
      if (a === 's') cleanup = subject(view, b);
      else if (a === 't') cleanup = topic(view, b, c);
      else if (a === 'l') cleanup = lesson(view, b, c);
      else if (a === 'q') cleanup = quiz(view, b);
      else if (a === 'again') cleanup = S.fresh.view(view);
      else if (a === 'paper') cleanup = S.paper.view(view, b, c);
      else if (a === 'c' && S.check) cleanup = S.check.view(view, b, c);
      else if (a === 'mix' && S.mix) cleanup = S.mix(view, b, c);
      else if (a === 'i' && S.investigate) cleanup = S.investigate(view, b, c);
      else if (a === 'p' && S.plan) cleanup = S.plan(view, b, c);
      else if (a === 'book' && S.labBook) cleanup = S.labBook(view);
      else if (a === 'record' && S.record) cleanup = S.record.view(view);
      else if (a === 'map' && S.renderMap) cleanup = S.renderMap(view, b);
      else cleanup = home(view);
    } catch (e) { console.error(e); view.innerHTML = `<div class="wrap page"><p class="lede">This page failed to open: ${esc(e.message)}</p><a class="btn" href="#/">Home</a></div>`; }
    if (a !== 'l' && a !== 'q' && a !== 'c' && a !== 'i' && a !== 'p' && a !== 'mix' && a !== 'again' && a !== 'paper') window.scrollTo(0, 0);
    if (a === 'record' && b === 'safe') { const n = view.querySelector('#safe'); if (n) n.scrollIntoView(); }
    const t = a === 't' || a === 'l' || a === 'q' || a === 'c' || a === 'i' || a === 'p' || a === 'paper' ? cat.topic(b) : a === 's' ? cat.subject(b) : null;
    document.title = `${t ? t.name + ' | ' : a === 'map' ? 'The map | ' : a === 'mix' ? 'Today\'s mix | ' : a === 'book' ? 'Lab book | ' : a === 'record' ? 'What has stuck | ' : ''}Secondary Studio`;
  }
  S.rerender = route;
  S.start = () => {
    S.$$('.ai-btn').forEach((b) => b.addEventListener('click', S.openSettings));
    window.addEventListener('hashchange', route);
    route();
    S.refreshEngine();
  };
})();
