/* =========================================================
   Secondary Studio: show that you know it
   A lesson he has met at school need not be sat through. Its check is
   five questions: the quiz questions of that lesson, then its own
   closing questions, the ones that put the idea to work somewhere new.
   - Four right of five, and the lesson is marked as known, so the path
     moves on. Two wrong, and the check stops there: the lesson is the
     better use of his time.
   - One go at each check, since the answers are shown. A miss is kept
     as it happens, so leaving halfway does not wipe it.
   - The quiz questions he got right come back in the daily mix after
     two days, to see whether they have stayed; one he missed comes
     back the next day.
   - A lesson that is only known does not count as the day's lesson, nor
     as his turn at that subject (app/path.js).
   A closing question that leans on an earlier screen says `nocheck: true`
   in the topic file, and the check takes the one before it.
   Route: #/c/<topic>/<lesson>. Storage: checks/<topic>/<lesson>
   = { at, missed: [question numbers], shut }, and lessons/<topic>/<lesson>
   = { done, known: true, first, questions }.
   Load after path.js and before shell.js.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, P = S.progress, esc = S.esc;
  const SIZE = 5, MISSES = 1; // five questions, and one may be missed
  const NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six'];

  const marked = (sc) => sc.type && sc.type !== 'say' && !sc.open && !sc.guess && !sc.nocheck;
  /** The questions of a lesson's check: its quiz questions first, then its closing ones, in the order they are taught. */
  function questions(T, L) {
    const quiz = (T.quiz || []).map((q, i) => ({ q, quiz: i })).filter((e) => e.q.lesson === L.id).slice(0, SIZE);
    const own = L.screens.filter(marked).slice(-(SIZE - quiz.length || 0)).map((q) => ({ q }));
    return quiz.concat(quiz.length < SIZE ? own : []);
  }
  /** Before version 147 a right number typed with its unit or a symbol was marked wrong (reading.js), and in a check a miss
      is for good. A miss from those days cannot be told from a true one, so each of those checks gets its one go afresh. */
  const FAIR = '2026-12-22T13:16:00.000Z';
  const rec = (tid, lid) => { const r = S.store.get('checks', P.key(tid, lid), null) || {}; return r.at && r.at < FAIR ? {} : r; };
  /** Can he still take this lesson's check? Not once it is done, nor after a check that stopped. */
  const open = (T, L) => !P.done(T.id, L.id) && !rec(T.id, L.id).shut && questions(T, L).length === SIZE;
  const href = (T, L) => `#/c/${T.id}/${L.id}`;
  /** Offer it, unless he is already some way into the lesson. */
  const offer = (T, L) => { const r = S.store.get('me', 'resume', null); return open(T, L) && !(r && r.t === T.id && r.l === L.id && r.i > 0); };
  const link = (T, L, short) => `<a class="kn-link" href="${href(T, L)}">Know this already? Show it${short ? '' : ` in ${NUM[SIZE]} questions`}</a>`;
  const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  function view(host, tid, lid) {
    const T = S.TOPICS[tid], t = S.cat.topic(tid), k = T ? T.lessons.findIndex((l) => l.id === lid) : -1;
    if (k === -1) { location.hash = T ? `#/t/${tid}` : '#/'; return null; }
    const L = T.lessons[k];
    if (!open(T, L)) { location.hash = P.done(tid, lid) || P.isOpen(T, k) ? `#/l/${tid}/${lid}` : `#/t/${tid}`; return null; }
    const qs = questions(T, L), key = P.key(tid, lid), before = (rec(tid, lid).missed || []).length;
    const missed = new Set(rec(tid, lid).missed || []);
    const keep = (more) => S.store.set('checks', key, Object.assign({ at: new Date().toISOString(), missed: [...missed] }, more));
    S.store.set('me', 'last', tid);
    const intro = {
      type: 'say', title: `${esc(t.name)} · lesson ${k + 1}`,
      text: [`Do you know <b>${esc(L.title)}</b> already? Here are ${NUM[SIZE]} questions to show it.`,
        before ? 'You missed one last time, so every answer needs to be right today.' : `Get ${NUM[SIZE - MISSES]} right and the lesson is marked as known, so you can move on. If ${NUM[MISSES + 1]} go wrong we stop there, because the lesson will do more for you than the questions can.`,
        'You get one go at this, so take your time.'],
    };
    return S.play(host, {
      subject: t.subject, title: 'Show you know it', screens: [intro].concat(qs.map((e) => S.fresh(e.q))), mode: 'quiz',
      onMark(ok, i) { if (!ok) { missed.add(i); keep(missed.size > MISSES ? { shut: true } : null); } },
      enough: () => missed.size > MISSES,
      onExit: () => { location.hash = `#/t/${tid}`; },
      onDone(res, ui) { (missed.size > MISSES ? stopped : known)(res, ui); },
    });

    function known(res, ui) {
      const first = SIZE - missed.size, r = S.store.get('me', 'resume', null);
      S.store.set('lessons', key, { done: new Date().toISOString(), known: true, first, questions: SIZE });
      if (r && r.t === tid && r.l === lid) S.store.set('me', 'resume', null);
      if (S.review && S.review.fromCheck) S.review.fromCheck(tid, qs.map((e, i) => ({ quiz: e.quiz, ok: !missed.has(i + 1) })).filter((e) => e.quiz != null));
      const n = T.lessons[k + 1];
      ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">${esc(t.name)} · lesson ${k + 1} of ${T.lessons.length}</div><h1>You know this one</h1></div>
        <p class="ls-text">${first === SIZE ? `All ${NUM[SIZE]} right` : `${NUM[first][0].toUpperCase()}${NUM[first].slice(1)} of ${NUM[SIZE]} right`}, so ${esc(L.title)} is marked as known and your path moves on. Its questions will come up in the daily mix in a day or two, to see whether it has stayed.</p>
        ${L.takeaways && L.takeaways.length ? `<div><div class="lab">What this lesson holds</div><ul class="take">${L.takeaways.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}
        <p class="small">If any of that looks new, <a href="#/l/${tid}/${lid}">go through the lesson</a>. It stays open.</p>`;
      if (n && open(T, n)) ui.acts.appendChild(ui.btn('Check the next one too', 'quiet', () => { location.hash = href(T, n); }));
      else ui.acts.appendChild(ui.btn('Back to the topic', 'quiet', ui.leave));
      ui.acts.appendChild(ui.btn('Carry on', 'subj main', () => { location.hash = '#/'; }));
    }
    function stopped(res, ui) {
      const j = P.isOpen(T, k) ? k : P.nextIndex(T), M = T.lessons[j];
      ui.screen.innerHTML = `<div><div class="ls-title">${esc(t.name)} · lesson ${k + 1} of ${T.lessons.length}</div><h1>There is something here for you</h1></div>
        <p class="ls-text">${NUM[missed.size][0].toUpperCase()}${NUM[missed.size].slice(1)} of these went wrong, so ${esc(L.title)} is worth going through. It takes about ${L.mins || 6} minutes, and you will meet the ideas one at a time.</p>
        ${j === k ? '' : `<p class="ls-text">It builds on lesson ${j + 1}, ${esc(M.title)}, so start there.</p>`}`;
      ui.acts.appendChild(ui.btn('Not now', 'quiet', ui.leave));
      ui.acts.appendChild(ui.btn(j === k ? 'Start the lesson' : `Start lesson ${j + 1}`, 'subj main', () => { location.hash = `#/l/${tid}/${M.id}`; }));
    }
  }

  S.css('check', `
.kn-link{display:inline-flex;align-items:center;min-height:44px;font-size:15px;color:var(--ink2);text-underline-offset:3px;justify-self:start}
.kn-link:hover{color:var(--ink)}
.hm-nx{display:grid;gap:2px}
.hm-nx .kn-link{padding:0 clamp(20px,3.4vw,32px)}
.path .kn{display:grid;gap:2px;min-width:0}
.path .kn .kn-link{padding:0 16px}
.path .lk .kn-link{font-size:14px;min-height:44px}
.path li.locked .lk{flex-wrap:wrap}
`);

  S.check = { view, open, offer, href, link, day, questions, SIZE };
})();
