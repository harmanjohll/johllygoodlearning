/* =========================================================
   NasLearn: Look back (spaced review)
   A few quick questions a day from lessons she has finished,
   mixed across topics and subjects. Each question comes back
   after 1, 2, 4, 8, 16 and then 30 days while she remembers it;
   a miss brings it back the next day. One try each, the answer
   and the reason shown either way, nothing marked or lost.
   Questions come from each topic's quiz (each tagged with its
   lesson), and only once that lesson was finished on an
   earlier day, so the first look back is a day later.
   Storage: namespace 'review', one record per question
   ({ k, due, seen, right }), and log/review for the days done.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, P = S.progress, G = S.game;

  const GAPS = [1, 2, 4, 8, 16, 30];
  const PER_DAY = 5, MIN = 3;

  const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const keyOf = (T, q) => `${T.id}#${fnv(JSON.stringify([q.type, q.ask || '', q.options || '', q.answer == null ? '' : q.answer, q.answers || '']))}`;
  const dayOf = (iso) => S.isoDay(new Date(iso));
  const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return S.isoDay(new Date(y, m - 1, d + n)); };

  /** Every question that can be looked back at today, best first. */
  function pool() {
    const today = S.today(), list = [];
    Object.values(S.TOPICS).forEach((T) => {
      if (!T.quiz || !T.quiz.length || !S.cat) return;
      const t = S.cat.topic(T.id); if (!t) return;
      T.quiz.forEach((q, i) => {
        if (!q || !q.type || q.type === 'say') return;
        // the lesson it belongs to, or the whole topic if it names none
        const done = q.lesson ? (P.get(T.id, q.lesson) || {}).done : (P.count(T) === T.lessons.length && (P.get(T.id, T.lessons[T.lessons.length - 1].id) || {}).done);
        if (!done) return;
        const learnt = dayOf(done);
        if (learnt >= today) return; // first look back the day after
        const key = keyOf(T, q), rec = S.store.get('review', key, null);
        const due = rec ? rec.due : addDays(learnt, 1);
        if (due > today) return;
        list.push({ key, T, t, q, i, rec, due, missed: rec ? rec.k === 0 && rec.seen > 0 : false });
      });
    });
    // missed ones first, then the longest overdue, then the oldest learnt
    list.sort((a, b) => (b.missed - a.missed) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0) || (a.i - b.i));
    return list;
  }

  /** Today's set: up to five, taking turns across topics so no topic comes twice in a row. */
  function pick() {
    const all = pool(), byTopic = new Map();
    all.forEach((x) => { if (!byTopic.has(x.T.id)) byTopic.set(x.T.id, []); byTopic.get(x.T.id).push(x); });
    const queues = [...byTopic.values()], out = [];
    while (out.length < PER_DAY && queues.some((q) => q.length)) {
      for (const q of queues) { if (q.length && out.length < PER_DAY) out.push(q.shift()); }
    }
    return out;
  }

  const daysLog = () => S.store.get('log', 'review', {});
  const doneToday = () => daysLog()[S.today()] || null;

  /** The card on the home page, or '' when there is nothing to look back at today. */
  function card() {
    if (doneToday()) return '';
    const set = pick();
    if (set.length < MIN) return '';
    const subs = [...new Set(set.map((x) => x.t.subject))].map((s) => S.cat.subject(s).name);
    const from = subs.length === 1 ? subs[0] : `${subs.slice(0, -1).join(', ')} and ${subs[subs.length - 1]}`;
    return `<a class="hm-look sheet s-all" href="#/r">
      <span class="k">Look back</span>
      <b>${set.length} quick questions from lessons you have done</b>
      <span class="small">From ${esc(from)}. Remembering a few days later is what makes it stay.</span>
      <span class="btn subj go">Look back</span>
    </a>`;
  }

  /** The look back itself: #/r */
  function page(view, more) {
    const set = pick();
    if (!set.length || (doneToday() && more !== 'more')) {
      view.innerHTML = `<div class="s-all">
        <div class="band"><div class="wrap"><a class="back" href="#/"><span aria-hidden="true">←</span> Home</a><h1>Look back</h1><p>A few quick questions a day from lessons you have done.</p></div></div>
        <div class="wrap page"><div class="sheet" style="padding:22px"><h2>${doneToday() ? 'Done for today' : 'Nothing to look back at yet'}</h2><p class="small" style="margin-top:6px">${doneToday() ? (set.length ? 'That is enough for one day. You can do a few more if you like, or come back tomorrow.' : 'Come back tomorrow for the next few.') : 'When you finish a lesson, its questions come back here the next day, then a few days later.'}</p><div class="row" style="margin-top:14px"><a class="btn subj" href="#/">Home</a>${set.length && doneToday() ? '<a class="btn" href="#/r/more">A few more</a>' : ''}</div></div></div>
      </div>`;
      return;
    }
    const screens = set.map((x) => Object.assign({}, x.q, { title: x.q.title ? `${x.t.name} · ${x.q.title}` : x.t.name }));
    const subjectAt = (k) => set[Math.min(k, set.length - 1)].t.subject;
    let root = null;
    return S.play(view, {
      subject: subjectAt(0), title: 'Look back', screens, mode: 'quiz',
      onExit: () => { location.hash = '#/'; },
      onStep(k) {
        // each question keeps its own subject: its colour, and the Malay voice on Malay questions
        const s = subjectAt(k);
        root = root || view.querySelector('.ls');
        if (root) root.className = root.className.replace(/\bs-[a-z]+\b/, `s-${s}`);
        S.setLang(s);
      },
      onDone(res, ui) {
        S.setLang(null);
        root = root || view.querySelector('.ls');
        if (root) root.className = root.className.replace(/\bs-[a-z]+\b/, 's-all');
        const today = S.today();
        let right = 0;
        set.forEach((x, k) => {
          const ok = !res.missed.includes(k);
          const was = S.store.get('review', x.key, null) || { k: -1, seen: 0, right: 0 };
          const kk = ok ? Math.min(Math.max(was.k + 1, 1), GAPS.length - 1) : 0;
          S.store.set('review', x.key, { k: kk, due: addDays(today, GAPS[kk]), seen: was.seen + 1, right: was.right + (ok ? 1 : 0), last: today });
          if (ok) right++;
        });
        const log = daysLog(); const was0 = log[today] || { n: 0, right: 0 }; log[today] = { n: was0.n + set.length, right: was0.right + right }; S.store.set('log', 'review', log);
        const before = G.total();
        const again = [];
        res.missed.forEach((k) => { const x = set[k]; const L = x.q.lesson && x.T.lessons.find((l) => l.id === x.q.lesson); if (L && !again.some((a) => a.L === L)) again.push({ x, L }); });
        ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">Look back</div><h1>${right} of ${set.length} remembered</h1></div>
          <p class="ls-text">${right === set.length ? 'Every one. They come back in a few days, a little further apart each time.' : 'The ones you missed come back tomorrow. The rest come back in a few days.'}</p>
          ${again.length ? `<div><div class="lab">Worth a look</div><ul class="take">${again.map(({ x, L }) => `<li><a href="#/l/${x.T.id}/${L.id}">${esc(x.t.name)}: ${esc(L.title)}</a></li>`).join('')}</ul></div>` : ''}`;
        S.sfx('done');
        G.later(G.newsSince(before), 900); G.paintTop();
        ui.acts.appendChild(ui.btn('Home', 'subj main', ui.leave));
      },
    });
  }

  S.review = { pool, pick, card, page, GAPS, days: daysLog };
})();
