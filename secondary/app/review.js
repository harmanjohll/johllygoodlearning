/* =========================================================
   Secondary Studio: the daily mix
   Spaced, interleaved retrieval across the four subjects, drawn
   from the quiz questions of lessons he has finished.
   - A question joins the mix the day after its lesson is done, so
     the first retrieval comes after a gap, not straight after study.
   - Right first time: it comes back after 2, 4, 8, 16, then 30 days.
     Missed: it comes back tomorrow.
   - Six questions a round, spread across topics and lessons, and
     ordered so that no two in a row come from the same topic where
     that can be helped.
   - Taking a topic's quiz counts as a review of the questions whose
     lessons are done, so the mix does not ask them again the same day.
   Route: #/mix. Storage: review/<topic>:<lesson>:<hash> = { s, due, seen, ok, last },
   review/last = { day, first, questions }.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, P = S.progress;
  const GAPS = [1, 2, 4, 8, 16, 30]; // days until the question comes back, by step
  const ROUND = 6;
  const HELD = 3; // a question at step 3 or above was recalled after a gap of four days or more

  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const plain = (v) => (typeof v === 'string' ? v : '');
  /** A key that survives questions being added or reordered: the topic, the lesson, and the wording. */
  const keyOf = (tid, q) => `${tid}:${q.lesson || ''}:${hash([plain(q.text), plain(q.ask), (q.options || []).map(plain).join('|')].join('#'))}`;
  const addDays = (iso, n) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return P.iso(d); };
  const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const subjName = (id) => { const s = S.cat.subject(id); return s ? s.name : id; };
  const lessonOf = (e) => (e.T.lessons || []).find((l) => l.id === e.q.lesson);

  /** Every quiz question whose lesson is done, with its schedule. */
  function pool() {
    const out = [], taken = {};
    Object.values(S.TOPICS || {}).forEach((T) => {
      const t = S.cat.topic(T.id); if (!t) return;
      (T.quiz || []).forEach((q, i) => {
        const L = q.lesson && P.get(T.id, q.lesson);
        if (!L || !L.done) return;
        let key = keyOf(T.id, q); if (taken[key]) key += `:${i}`; taken[key] = 1;
        out.push({ key, q, i, T, t, subject: t.subject, doneDay: P.iso(new Date(L.done)), rec: S.store.get('review', key, null) });
      });
    });
    return out;
  }

  /** Split the pool: questions due again, questions not yet reviewed (lesson done before today), and those that open tomorrow. */
  function split(list = pool(), today = P.today()) {
    return {
      old: list.filter((e) => e.rec && e.rec.due <= today).sort((a, b) => cmp(a.rec.due, b.rec.due) || cmp(a.doneDay, b.doneDay)),
      fresh: list.filter((e) => !e.rec && e.doneDay < today).sort((a, b) => cmp(a.doneDay, b.doneDay) || a.i - b.i),
      tomorrow: list.filter((e) => (e.rec ? e.rec.due === addDays(today, 1) : e.doneDay >= today)),
      held: list.filter((e) => e.rec && e.rec.s >= HELD).length,
      size: list.length,
    };
  }

  /** Take k questions spread across topics in turn, and within a topic from the lesson used least so far. */
  function spread(list, k) {
    const groups = [], at = {};
    list.forEach((e) => { if (!(e.T.id in at)) { at[e.T.id] = groups.length; groups.push([]); } groups[at[e.T.id]].push(e); });
    const out = [], used = {};
    const u = (e) => used[`${e.T.id}/${e.q.lesson}`] || 0;
    while (out.length < k && groups.some((g) => g.length)) {
      for (const g of groups) {
        if (out.length >= k || !g.length) continue;
        let best = 0;
        g.forEach((e, j) => { if (u(e) < u(g[best])) best = j; });
        const e = g.splice(best, 1)[0];
        used[`${e.T.id}/${e.q.lesson}`] = u(e) + 1;
        out.push(e);
      }
    }
    return out;
  }

  /** Order a round so that no two questions in a row share a topic where that can be helped. */
  function interleave(list) {
    const left = list.slice(), out = [];
    while (left.length) {
      const prev = out.length ? out[out.length - 1].T.id : null;
      const n = {}; left.forEach((e) => { n[e.T.id] = (n[e.T.id] || 0) + 1; });
      let j = -1;
      left.forEach((e, k) => { if (e.T.id !== prev && (j === -1 || n[e.T.id] > n[left[j].T.id])) j = k; });
      out.push(left.splice(j === -1 ? 0 : j, 1)[0]);
    }
    return out;
  }

  /** The next round: questions due again first, most overdue first, then questions not yet reviewed. */
  function pick(n = ROUND) {
    const d = split();
    const chosen = spread(d.old, Math.min(n, d.old.length));
    if (chosen.length < n) chosen.push(...spread(d.fresh, n - chosen.length));
    return interleave(chosen);
  }

  /** Move one question along its schedule. */
  function step(e, ok, today = P.today()) {
    const r = S.store.get('review', e.key, null);
    const s = ok ? (r ? Math.min(GAPS.length - 1, r.s + 1) : 1) : 0;
    const rec = { s, due: addDays(today, GAPS[s]), seen: ((r && r.seen) || 0) + 1, ok, last: today };
    S.store.set('review', e.key, rec);
    e.rec = rec;
    return rec;
  }

  const when = (rec) => (GAPS[rec.s] === 1 ? 'back tomorrow' : `back in ${GAPS[rec.s]} days`);
  const tag = (e) => `${esc(subjName(e.subject))} · ${esc(e.t.name)}`;

  /** A topic quiz counts as a review of the questions whose lessons are done. */
  function fromQuiz(tid, res) {
    const missed = new Set(res.missed), today = P.today();
    pool().filter((e) => e.T.id === tid).forEach((e) => {
      if (e.rec && e.rec.last === today) return; // reviewed already today
      step(e, !missed.has(e.i), today);
    });
  }

  /** What the home page needs to know. */
  function today() {
    const d = split(), last = S.store.get('review', 'last', null);
    const dueNow = d.old.length + d.fresh.length;
    const round = dueNow ? pick() : [];
    return { due: dueNow, round, tomorrow: d.tomorrow.length, held: d.held, size: d.size, doneToday: !!(last && last.day === P.today()), last };
  }

  /** The home card: the round due today, or one quiet line about the next. */
  function card() {
    const st = today();
    if (!st.size) return '';
    if (st.round.length) {
      const subs = [...new Set(st.round.map((e) => e.subject))].map(subjName);
      const list = subs.length > 1 ? `${subs.slice(0, -1).join(', ')} and ${subs[subs.length - 1]}` : subs[0];
      const n = st.round.length;
      return `<a class="sheet hm-mix" href="#/mix">
        <span class="k">${st.doneToday ? 'Another round is due' : 'Today\'s mix'} · spaced review</span>
        <span class="mx-row"><b>${n} question${n === 1 ? '' : 's'}</b><span class="mx-dots" aria-hidden="true">${st.round.map((e) => `<i class="s-${e.subject}"></i>`).join('')}</span></span>
        <span class="meta">From ${esc(list)}: lessons you finished, brought back after a gap. Recalling them now is what makes them stay. About ${Math.max(2, Math.round(n * 0.7))} minutes.</span>
      </a>`;
    }
    if (st.doneToday && st.last) return `<p class="hm-line">Today's mix is done: ${st.last.first} of ${st.last.questions} first time.${st.tomorrow ? ` Tomorrow's has ${st.tomorrow} question${st.tomorrow === 1 ? '' : 's'}.` : ''}</p>`;
    if (st.tomorrow) return `<p class="hm-line">Your next mix opens tomorrow, with ${st.tomorrow} question${st.tomorrow === 1 ? '' : 's'} from the lessons you have finished.</p>`;
    return '';
  }

  /* ---------- the round itself ---------- */
  S.mix = (view) => {
    const items = pick();
    if (!items.length) { location.hash = '#/'; S.toast('Nothing is due for review today'); return null; }
    const screens = items.map((e) => Object.assign({}, e.q, { subject: e.subject, title: typeof e.q.title === 'string' ? `${tag(e)} · ${e.q.title}` : tag(e) }));
    return S.play(view, {
      subject: items[0].subject, title: 'Today\'s mix', screens, mode: 'quiz',
      onExit: () => { location.hash = '#/'; },
      onDone(res, ui) {
        const day = P.today(), missed = new Set(res.missed);
        const ls = ui.screen.closest('.ls'); if (ls) { ls.className = ls.className.replace(/\bs-\w+/g, '').trim() + ' s-all'; } // the summary belongs to no one subject
        const recs = items.map((e, k) => step(e, !missed.has(k), day));
        S.store.set('review', 'last', { day, first: res.first, questions: res.questions });
        const after = split();
        const more = after.old.length + after.fresh.length;
        const again = [];
        items.forEach((e, k) => { if (missed.has(k)) { const L = lessonOf(e); if (L && !again.some((a) => a.L === L)) again.push({ e, L }); } });
        const all = res.first === res.questions;
        ui.screen.innerHTML = `<div><div class="ls-title">Today's mix</div><h1>${res.first} of ${res.questions}</h1></div>
          <p class="ls-text">${all ? 'Every one came back. Each will return after a longer gap, which is how it becomes yours for good.' : 'The ones you missed come back tomorrow; the ones you recalled come back after a longer gap. A miss here is cheap: it shows what was fading, in time to catch it.'}</p>
          <div><div class="lab">When each comes back</div><ul class="mx-list">${items.map((e, k) => { const L = lessonOf(e); return `<li class="s-${e.subject}${recs[k].ok ? '' : ' miss'}"><i aria-hidden="true"></i><span><b>${tag(e)}</b><span>${L ? esc(L.title) : ''}</span></span><span class="w">${recs[k].ok ? '' : 'Missed, '}${when(recs[k])}</span></li>`; }).join('')}</ul></div>
          ${again.length ? `<div><div class="lab">Worth going through again</div><ul class="take">${again.map(({ e, L }) => `<li class="s-${e.subject}"><a href="#/l/${e.T.id}/${L.id}">${esc(L.title)}</a> <span class="small">${tag(e)}</span></li>`).join('')}</ul></div>` : ''}
          ${after.held ? `<p class="small">${after.held} question${after.held === 1 ? '' : 's'} now recalled after a gap of four days or more.</p>` : ''}`;
        if (more) ui.acts.appendChild(ui.btn(`Another round (${Math.min(more, ROUND)})`, 'quiet', () => S.rerender()));
        ui.acts.appendChild(ui.btn('Home', 'subj main', ui.leave));
      },
    });
  };

  S.review = { pool, split, pick, interleave, spread, step, fromQuiz, today, card, keyOf, GAPS, ROUND };

  S.css('review', `
.hm-mix{display:grid;gap:8px;padding:18px 20px;text-decoration:none;color:var(--ink);border-left:4px solid var(--ink)}
.hm-mix .k{font-size:14px;font-weight:600;color:var(--ink2)}
.hm-mix .mx-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.hm-mix .mx-row b{font:500 clamp(22px,3.6vw,27px)/1.2 var(--display)}
.hm-mix .meta{font-size:15px;color:var(--ink2);max-width:62ch}
.mx-dots{display:inline-flex;gap:6px}
.mx-dots i{width:12px;height:12px;border-radius:50%;background:var(--subj)}
.hm-line{font-size:15px;color:var(--ink2);margin:0}
.mx-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.mx-list li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 14px;background:var(--paper);border:1px solid var(--line);border-radius:6px}
.mx-list li>i{width:10px;height:10px;border-radius:50%;background:var(--subj)}
.mx-list li b{display:block;font-size:14px;font-weight:600;color:var(--subj)}
.mx-list li span span{font-size:16px}
.mx-list li .w{font-size:14px;color:var(--ink2);text-align:right}
.mx-list li.miss .w{color:var(--shu)}
@media (max-width:480px){.mx-list li{grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:start}.mx-list li>i{margin-top:6px}.mx-list li .w{grid-column:2;text-align:left;margin-top:4px}}
`);
})();
