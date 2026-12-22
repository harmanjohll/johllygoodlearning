/* =========================================================
   Secondary Studio: the daily mix
   Spaced, interleaved retrieval across the subjects, drawn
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
   - One to write: once a day, a written exam question from a topic
     whose lessons are all done closes the round. He writes, then
     ticks the marking points his answer makes; the Coach can read it
     too. Ticking every point (all but one, when there are four or more)
     counts as recalled.
     Written questions come back after 2, 7, 14, 30, then 60 days.
   - A Maths question comes back with new numbers (app/fresh.js); its place in the
     schedule belongs to the question as first written.
   - A question is known by its wording. When a version rewords one, app/rekey.js
     lists the key it had before, so the schedule he has built up carries over.
   Route: #/mix. Storage: review/<topic>:<lesson>:<hash> and review/write:<topic>:<hash>
   = { s, gap, due, seen, ok, last, miss }, review/last = { day, first, questions }, review/wrote = day.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, P = S.progress;
  const GAPS = [1, 2, 4, 8, 16, 30]; // days until the question comes back, by step
  const WGAPS = [2, 7, 14, 30, 60]; // the same for a written question
  const ROUND = 6;
  const ORDER = ['maths', 'physics', 'chemistry', 'biology', 'history', 'geography'];
  const HELD = 3; // a question at step 3 or above was recalled after a gap of four days or more

  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const plain = (v) => (typeof v === 'string' ? v : '');
  /** A key that survives questions being added or reordered: the topic, the lesson, and the wording. */
  const keyOf = (tid, q) => `${tid}:${q.lesson || ''}:${hash([plain(q.text), plain(q.ask), (q.options || []).map(plain).join('|')].join('#'))}`;
  const kept = new WeakMap();   // the pool is built several times a page, and a question's wording does not change while the app is open
  const keyKept = (tid, q) => { let k = kept.get(q); if (!k) { k = keyOf(tid, q); kept.set(q, k); } return k; };
  /** A question's schedule. If its wording has changed since he last saw it, the schedule it had under its old key still holds. */
  const recOf = (key) => {
    const r = S.store.get('review', key, null); if (r) return r;
    for (const k of (S.REKEY && S.REKEY[key]) || []) { const o = S.store.get('review', k, null); if (o) return o; }
    return null;
  };
  const addDays = (iso, n) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return P.iso(d); };
  const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const subjName = (id) => { const s = S.cat.subject(id); return s ? s.name : id; };
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');

  /** What a bridge needs, resolved: each a lesson or an investigation, with the day it was done, or null if one is not done. */
  function needsOf(b) {
    const out = [];
    for (const n of b.needs || []) {
      const [tid, rest] = n.split('/'); const T = S.TOPICS[tid]; if (!T || !rest) return null;
      if (rest.startsWith('inv:')) {
        const id = rest.slice(4), r = S.store.get('inquiry', `${tid}/${id}`, null), I = (T.investigations || []).find((x) => x.id === id);
        if (!r || !r.done || !I) return null;
        out.push({ tid, day: P.iso(new Date(r.done)), href: `#/i/${tid}/${id}`, title: I.title });
      } else {
        const L = (T.lessons || []).find((x) => x.id === rest), r = P.get(tid, rest);
        if (!L || !r || !r.done) return null;
        out.push({ tid, day: P.iso(new Date(r.done)), href: `#/l/${tid}/${rest}`, title: L.title });
      }
    }
    return out.length ? out : null;
  }

  /** Every quiz question whose lesson is done, with its schedule. */
  function pool() {
    const out = [], taken = {};
    Object.values(S.TOPICS || {}).forEach((T) => {
      const t = S.cat.topic(T.id); if (!t) return;
      const at = {}, tag = `${esc(subjName(t.subject))} · ${esc(t.name)}`;   // each lesson looked up once, not once a question
      const lesson = (id) => { if (!(id in at)) { const r = P.get(T.id, id); at[id] = r && r.done ? { day: P.iso(new Date(r.done)), L: (T.lessons || []).find((l) => l.id === id) } : null; } return at[id]; };
      (T.quiz || []).forEach((q, i) => {
        const done = q.lesson && lesson(q.lesson);
        if (!done) return;
        let key = keyKept(T.id, q); if (taken[key]) key += `:${i}`; taken[key] = 1;
        const Lsn = done.L;
        out.push({ key, q, i, T, t, subject: t.subject, group: T.id, unit: q.lesson, doneDay: done.day, rec: recOf(key),
          tag, line: Lsn ? esc(Lsn.title) : '', back: Lsn ? [{ href: `#/l/${T.id}/${Lsn.id}`, title: Lsn.title, tag: t.name, subject: t.subject }] : [] });
      });
    });
    (S.BRIDGES || []).forEach((b, k) => {
      const need = needsOf(b); if (!need) return;
      const key = `bridge:${b.id}`, T = S.TOPICS[need[0].tid], t = S.cat.topic(need[0].tid);
      out.push({ key, q: b, i: 1000 + k, T, t, subject: 'all', subjects: b.subjects, bridge: true, group: 'bridge', unit: b.id,
        doneDay: need.map((x) => x.day).sort().pop(), rec: S.store.get('review', key, null),
        tag: `Bridge · ${esc(andList(b.subjects.slice().sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y)).map(subjName)))}`, line: esc(b.name),
        back: need.map((x) => { const tt = S.cat.topic(x.tid); return { href: x.href, title: x.title, tag: tt ? tt.name : '', subject: tt ? tt.subject : 'all' }; }) });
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
    list.forEach((e) => { if (!(e.group in at)) { at[e.group] = groups.length; groups.push([]); } groups[at[e.group]].push(e); });
    const out = [], used = {};
    const u = (e) => used[`${e.group}/${e.unit}`] || 0;
    while (out.length < k && groups.some((g) => g.length)) {
      for (const g of groups) {
        if (out.length >= k || !g.length) continue;
        let best = 0;
        g.forEach((e, j) => { if (u(e) < u(g[best])) best = j; });
        const e = g.splice(best, 1)[0];
        used[`${e.group}/${e.unit}`] = u(e) + 1;
        out.push(e);
      }
    }
    return out;
  }

  /** Order a round so that no two questions in a row share a topic where that can be helped. */
  function interleave(list) {
    const left = list.slice(), out = [];
    while (left.length) {
      const prev = out.length ? out[out.length - 1].group : null;
      const n = {}; left.forEach((e) => { n[e.group] = (n[e.group] || 0) + 1; });
      let j = -1;
      left.forEach((e, k) => { if (e.group !== prev && (j === -1 || n[e.group] > n[left[j].group])) j = k; });
      out.push(left.splice(j === -1 ? 0 : j, 1)[0]);
    }
    return out;
  }

  /** The next round: questions due again first, most overdue first, then questions not yet reviewed. */
  function pick(n = ROUND, d = split()) {
    const chosen = spread(d.old, Math.min(n, d.old.length));
    if (chosen.length < n) chosen.push(...spread(d.fresh, n - chosen.length));
    return interleave(chosen);
  }

  /** Move one question along its schedule. */
  function step(e, ok, today = P.today()) {
    const r = recOf(e.key), G = e.write ? WGAPS : GAPS;
    // A second success on the same day does not climb the ladder: spacing needs a gap.
    const s = ok ? (r ? (r.last === today && r.ok ? r.s : Math.min(G.length - 1, r.s + 1)) : 1) : 0;
    const rec = { s, gap: G[s], due: addDays(today, G[s]), seen: ((r && r.seen) || 0) + 1, ok, last: today, miss: ((r && r.miss) || 0) + (ok ? 0 : 1) };
    if (e.write) S.store.set('review', 'wrote', today);
    S.store.set('review', e.key, rec);
    e.rec = rec;
    return rec;
  }

  const when = (rec) => { const g = rec.gap || GAPS[rec.s]; return g === 1 ? 'back tomorrow' : `back in ${g} days`; };
  /** A dot in the subject's colour; a bridge's dot is half one subject, half the other. */
  const dot = (e) => (e.bridge ? `<i class="br" style="background:linear-gradient(90deg,var(--${e.subjects[0]}) 50%,var(--${e.subjects[1] || e.subjects[0]}) 50%)"></i>` : `<i class="s-${e.subject}"></i>`);

  /** Written questions from topics whose lessons are all done. */
  function writePool() {
    const out = [];
    Object.values(S.TOPICS || {}).forEach((T) => {
      const t = S.cat.topic(T.id); if (!t || !(T.explain || []).length || !(T.lessons || []).length) return;
      const days = T.lessons.map((l) => { const r = P.get(T.id, l.id); return r && r.done ? P.iso(new Date(r.done)) : null; });
      if (days.some((d) => !d)) return;
      const doneDay = days.sort().pop();
      T.explain.forEach((q, i) => {
        const key = `write:${T.id}:${hash(plain(q.q))}`;
        out.push({ key, q, i, T, t, subject: t.subject, write: true, group: `write:${T.id}`, unit: key, doneDay, rec: S.store.get('review', key, null),
          tag: `One to write · ${esc(subjName(t.subject))}, ${esc(t.name)}`, line: esc(String(q.q).replace(/<[^>]+>/g, '').slice(0, 90)) + (String(q.q).length > 90 ? '…' : ''),
          back: [{ href: `#/t/${T.id}/quiz`, title: `Explain it questions in ${t.name}`, tag: t.name, subject: t.subject }] });
      });
    });
    return out;
  }
  /** Today's written question, if one is due and none has been written today. */
  function pickWrite(today = P.today()) {
    if (S.store.get('review', 'wrote', null) === today) return null;
    const due = writePool().filter((e) => (e.rec ? e.rec.due <= today : e.doneDay < today));
    due.sort((a, b) => cmp(a.rec ? a.rec.due : a.doneDay, b.rec ? b.rec.due : b.doneDay) || cmp(!!a.rec, !!b.rec) || a.i - b.i);
    return due[0] || null;
  }

  /** Questions that keep slipping: missed twice or more, and not yet recalled twice running since. */
  const SLIP = (rec) => rec && (rec.miss || 0) >= 2 && rec.s < 2;
  /** Which of four a question is in: 0 remembered (after a gap of four days or more), 1 settling, 2 slipping, 3 not asked yet. */
  const band = (rec) => (!rec ? 3 : rec.s >= HELD ? 0 : SLIP(rec) ? 2 : 1);
  function slipping(tid) { return pool().filter((e) => !e.bridge && (!tid || e.T.id === tid) && SLIP(e.rec)); }

  /** A topic quiz counts as a review of the questions whose lessons are done. */
  function fromQuiz(tid, res) {
    const missed = new Set(res.missed), today = P.today();
    pool().filter((e) => !e.bridge && e.T.id === tid).forEach((e) => {
      if (e.rec && e.rec.last === today) return; // reviewed already today
      step(e, !missed.has(e.i), today);
    });
  }

  /** A lesson's check (app/check.js) counts as a review of its quiz questions. `list` is [{ quiz: index, ok }]. */
  function fromCheck(tid, list) {
    const ok = new Map(list.map((x) => [x.quiz, x.ok])), today = P.today();
    pool().filter((e) => !e.bridge && e.T.id === tid && ok.has(e.i)).forEach((e) => { if (!(e.rec && e.rec.last === today)) step(e, ok.get(e.i), today); });
  }

  /** What the home page needs to know. */
  function today() {
    const d = split(), last = S.store.get('review', 'last', null);
    const dueNow = d.old.length + d.fresh.length;
    const round = dueNow ? pick(ROUND, d) : [];
    const write = pickWrite();
    return { due: dueNow, round, write, tomorrow: d.tomorrow.length, held: d.held, size: d.size + (write ? 1 : 0), doneToday: !!(last && last.day === P.today()), last };
  }

  /** The home card: the round due today, or one quiet line about the next. */
  function card() {
    const st = today();
    if (!st.size) return '';
    if (st.round.length || st.write) {
      const subs = [...new Set(st.round.concat(st.write ? [st.write] : []).flatMap((e) => (e.bridge ? e.subjects : [e.subject])))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map(subjName);
      const list = andList(subs), nb = st.round.filter((e) => e.bridge).length;
      const n = st.round.length;
      return `<a class="sheet hm-mix" href="#/mix">
        <span class="k">${st.doneToday ? 'Another round is due' : 'Today\'s mix'} · spaced review</span>
        <span class="mx-row"><b>${n ? `${n} question${n === 1 ? '' : 's'}${st.write ? ' and one to write' : ''}` : 'One to write'}</b><span class="mx-dots" aria-hidden="true">${st.round.map(dot).join('')}${st.write ? `<i class="s-${st.write.subject} wr"></i>` : ''}</span></span>
        <span class="meta">From ${esc(list)}: lessons you finished, brought back after a gap. Recalling them now is what makes them stay.${nb ? ` ${nb === n ? 'Each joins two subjects.' : nb === 1 ? 'One question joins two subjects.' : `${nb} questions join two subjects.`}` : ''}${st.write ? ' The last is a written answer, the way an exam asks.' : ''} About ${Math.max(2, Math.round(n * 0.7) + (st.write ? 4 : 0))} minutes.</span>
      </a>`;
    }
    if (st.doneToday && st.last) return `<p class="hm-line">Today's mix is done${st.last.questions ? `: ${st.last.first} of ${st.last.questions} first time` : ''}.${st.tomorrow ? ` Tomorrow's has ${st.tomorrow} question${st.tomorrow === 1 ? '' : 's'}.` : ''}</p>`;
    if (st.tomorrow) return `<p class="hm-line">Your next mix opens tomorrow, with ${st.tomorrow} question${st.tomorrow === 1 ? '' : 's'} from the lessons you have finished.</p>`;
    return '';
  }

  /* ---------- the round itself ---------- */
  S.mix = (view, mode, tid) => {
    const slip = mode === 'slip', back = slip ? `#/t/${tid}/quiz` : '#/';
    const w = slip ? null : pickWrite(), items = slip ? interleave(slipping(tid).slice(0, ROUND)) : pick().concat(w ? [w] : []);
    if (slip && !items.length) { location.hash = back; return null; }
    if (!items.length) { location.hash = '#/'; S.toast('Nothing is due for review today'); return null; }
    const screens = items.map((e) => (e.write
      ? { type: 'mixwrite', open: true, subject: e.subject, title: e.tag, ask: e.q.q, marks: e.q.marks, points: e.q.points, model: e.q.model, topic: e.t.name, subjectName: subjName(e.subject) }
      : Object.assign({}, S.fresh(e.q), { subject: e.subject, title: typeof e.q.title === 'string' ? `${e.tag} · ${e.q.title}` : e.tag })));
    return S.play(view, {
      subject: items[0].subject, title: 'Today\'s mix', screens, mode: 'quiz',
      onExit: () => { location.hash = back; },
      onDone(res, ui) {
        const day = P.today(), missed = new Set(res.missed);
        const ls = ui.screen.closest('.ls'); if (ls) { ls.className = ls.className.replace(/\bs-\w+/g, '').trim() + ' s-all'; } // the summary belongs to no one subject
        const recs = items.map((e, k) => step(e, e.write ? !!(screens[k]._res && screens[k]._res.ok) : !missed.has(k), day));
        if (!slip) S.store.set('review', 'last', { day, first: res.first, questions: res.questions });
        const after = split();
        const more = after.old.length + after.fresh.length;
        const again = [];
        items.forEach((e, k) => { if (missed.has(k)) e.back.forEach((x) => { if (!again.some((a) => a.href === x.href)) again.push(x); }); });
        const all = res.first === res.questions && recs.every((r) => r.ok);
        ui.screen.innerHTML = `<div><div class="ls-title">${slip ? 'Questions that keep slipping' : 'Today\'s mix'}</div><h1>${res.questions ? `${res.first} of ${res.questions}` : 'Written'}</h1>${w && screens[screens.length - 1]._res ? `<p class="small" style="margin-top:4px">Written answer: ${screens[screens.length - 1]._res.ticks} of ${screens[screens.length - 1]._res.n} marking points made.</p>` : ''}</div>
          <p class="ls-text">${all ? 'Every one came back. Each will return after a longer gap, which is how it becomes yours for good.' : 'The ones you missed come back soon, and the ones you recalled after a longer gap; the list says when. A miss here is cheap: it shows what was fading, in time to catch it.'}</p>
          <div><div class="lab">When each comes back</div><ul class="mx-list">${items.map((e, k) => `<li class="s-${e.subject}${recs[k].ok ? '' : ' miss'}">${e.write ? `<i class="s-${e.subject} wr"></i>` : dot(e)}<span><b>${e.tag}</b><span>${e.line}</span></span><span class="w">${recs[k].ok ? '' : e.write ? 'Points missed, ' : 'Missed, '}${when(recs[k])}${recs[k].miss >= 2 && !recs[k].ok ? '. It keeps slipping: go back to the lesson' : ''}</span></li>`).join('')}</ul></div>
          ${again.length ? `<div><div class="lab">Worth going through again</div><ul class="take">${again.map((x) => `<li class="s-${x.subject}"><a href="${x.href}">${esc(x.title)}</a> <span class="small">${esc(x.tag)}</span></li>`).join('')}</ul></div>` : ''}
          ${after.held ? `<p class="small">${after.held} question${after.held === 1 ? '' : 's'} now recalled after a gap of four days or more.</p>` : ''}`;
        const anew = S.fresh.button(ui, { subject: 'maths', name: 'Mathematics', back, qs: items.filter((e, k) => missed.has(k) && !e.write).map((e) => e.q) });
        if (anew) ui.acts.appendChild(anew);
        if (more && !slip) ui.acts.appendChild(ui.btn(`Another round (${Math.min(more, ROUND)})`, 'quiet', () => S.rerender()));
        ui.acts.appendChild(ui.btn(slip ? 'Back to the topic' : 'Home', 'subj main', ui.leave));
      },
    });
  };

  /* ---------- the written question: write, then tick the marking points it makes ---------- */
  S.screenTypes.mixwrite = (host, sc, ctx) => {
    const el = S.el;
    const box = el('div', 'mw', `${sc.noMarks ? '' : `<div class="mw-marks">${sc.marks || 2} marks</div>`}
      <div class="row mw-in"><textarea class="field" maxlength="1500" aria-label="Your answer" placeholder="Write your answer in full sentences, as you would in an exam."></textarea><button class="btn mic" type="button" hidden></button></div>
      <div class="row"><button class="btn small" type="button" data-cmp disabled>Compare with the marking points</button><button class="btn quiet small" type="button" data-coach disabled>Ask the Coach</button></div>
      <div class="mw-coach"></div>
      <div class="mw-pts" hidden><div class="lab">Tick each point your answer makes clearly</div><div class="mw-list">${(sc.points || []).map((pt, k) => `<button class="mw-pt" type="button" aria-pressed="false" data-k="${k}"><span class="bx" aria-hidden="true"></span><span>${pt}</span></button>`).join('')}</div>
        <div class="row"><button class="btn quiet small" type="button" data-model>Show a model answer</button></div><div class="mw-model"></div></div>`);
    host.appendChild(box);
    const ta = box.querySelector('textarea'), cmp2 = box.querySelector('[data-cmp]'), coach = box.querySelector('[data-coach]'), pts = box.querySelector('.mw-pts');
    let opened = false, off = false;
    const upd = () => { const long = ta.value.trim().length >= 15; cmp2.disabled = off || opened || !long; coach.disabled = off || !long; };
    ta.addEventListener('input', upd);
    S.mic(box.querySelector('.mic'), { onFinal: (x) => { if (ta.readOnly) return; ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.trim(); upd(); } });
    cmp2.addEventListener('click', () => { opened = true; ta.readOnly = true; pts.hidden = false; cmp2.hidden = true; upd(); ctx.changed(); pts.scrollIntoView && pts.scrollIntoView({ block: 'nearest' }); });
    box.querySelectorAll('.mw-pt').forEach((b) => b.addEventListener('click', () => { if (off) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }));
    box.querySelector('[data-model]').addEventListener('click', (ev) => { ev.currentTarget.hidden = true; box.querySelector('.mw-model').innerHTML = `<div class="ref"><span>Model answer</span>${sc.model || ''}</div>`; });
    coach.addEventListener('click', async () => {
      coach.disabled = true;
      const strip = (h) => String(h).replace(/<[^>]+>/g, '');
      const out = box.querySelector('.mw-coach'); out.innerHTML = '<div class="cb"></div>';
      const r = await S.probe(out.querySelector('.cb'), {
        system: S.VOICE + `\n\nThe student is answering an exam style question in ${sc.subjectName} (${sc.topic}, Lower Secondary). You have the marking points. Do not reveal them or the model answer. Say in one sentence what the answer already does well, precisely. Then ask one question aimed at the most important marking point that is missing or vague. If every point is present and precise, say so plainly and ask the student to tighten one word.`,
        prompt: `Question (${sc.marks || 2} marks): ${strip(sc.ask)}\nMarking points: ${(sc.points || []).map(strip).join(' | ')}\n\nThe student's answer: "${ta.value.trim().slice(0, 1500)}"`,
        fallback: () => '', label: 'Coach',
      });
      if (!r) out.innerHTML = '<p class="small">The live Coach is off. Compare your answer with the marking points instead.</p>';
      upd();
    });
    return {
      ready: () => opened,
      check() {
        const n = (sc.points || []).length, ticks = box.querySelectorAll('.mw-pt[aria-pressed=true]').length;
        const ok = ticks >= n - (n >= 4 ? 1 : 0);
        sc._res = { ok, ticks, n, text: ta.value.trim() };
        if (sc.said) return Object.assign({ neutral: true, ticks }, sc.said(ticks, n)); // a part of a question in parts
        return { neutral: true, head: `${ticks} of ${n} points.`, msg: ok ? 'That counts as recalled: it comes back after a longer gap.' : 'Read the model answer once more. This question comes back in two days, and the points you missed are the ones to aim for.' };
      },
      lock(on) { off = on; ta.readOnly = on || opened; box.querySelectorAll('.mw-pt').forEach((b) => { b.disabled = on; }); upd(); },
      reveal() { if (!opened) cmp2.click(); },
    };
  };

  /** The Quiz tab's panel: the questions in this topic that keep slipping, each with its lesson. */
  function slipPanel(tid) {
    const list = slipping(tid); if (!list.length) return '';
    const strip = (h) => String(h).replace(/<[^>]+>/g, '');
    const short = (e) => { const t = [e.q.text, e.q.ask].filter((x) => typeof x === 'string').map(strip).join(' '); return esc(t.length > 150 ? `${t.slice(0, 148).trim()}…` : t); };
    return `<div class="panel mx-slip"><h3>Keep slipping</h3><p class="meta">${list.length === 1 ? 'This question has' : `These ${list.length} questions have`} been missed twice or more in the daily mix. Go back to the lesson first, then practise ${list.length === 1 ? 'it' : 'them'}. ${list.length === 1 ? 'It leaves' : 'Each leaves'} this list once you have recalled it on two separate days.</p>
      <ul class="mx-sl">${list.map((e) => `<li><span>${short(e)}</span>${e.back[0] ? `<a href="${e.back[0].href}">${esc(e.back[0].title)}</a>` : ''}<span class="small">Missed ${e.rec.miss} times</span></li>`).join('')}</ul>
      <div class="row"><a class="btn subj" href="#/mix/slip/${tid}">Practise ${list.length === 1 ? 'it' : `these ${Math.min(list.length, ROUND)}`} now</a></div></div>`;
  }

  S.review = { pool, split, pick, interleave, spread, step, fromQuiz, fromCheck, today, card, keyOf, writePool, pickWrite, slipping, slipPanel, band, GAPS, WGAPS, ROUND };

  S.css('review', `
.hm-mix{display:grid;gap:8px;padding:18px 20px;text-decoration:none;color:var(--ink);border-left:4px solid var(--ink)}
.hm-mix .k{font-size:14px;font-weight:600;color:var(--ink2)}
.hm-mix .mx-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.hm-mix .mx-row b{font:500 clamp(22px,3.6vw,27px)/1.2 var(--display)}
.hm-mix .meta{font-size:15px;color:var(--ink2);max-width:62ch}
.mx-dots{display:inline-flex;gap:6px}
.mx-dots i{width:12px;height:12px;border-radius:50%;background:var(--subj)}
.mx-dots i.br,.mx-list li>i.br{transform:rotate(45deg)}
.hm-line{font-size:15px;color:var(--ink2);margin:0}
.mx-dots i.wr,.mx-list li>i.wr{border-radius:2px;width:22px}
.mw{display:grid;gap:12px}
.mw-marks{font:500 13.5px var(--mono);color:var(--ink3)}
.mw-in{align-items:flex-start;flex-wrap:nowrap}
.mw textarea{min-height:150px}
.mw textarea[readonly]{background:var(--bg);color:var(--ink2)}
.mw-pts{display:grid;gap:10px}
.mw-list{display:grid;gap:8px}
.mw-pt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:start;text-align:left;font:inherit;font-size:16px;line-height:1.4;color:var(--ink);background:var(--paper);border:1px solid var(--line2);border-radius:8px;padding:12px 14px;min-height:48px;cursor:pointer}
.mw-pt .bx{width:20px;height:20px;border:1.6px solid var(--ink3);border-radius:4px;margin-top:1px;display:grid;place-items:center}
.mw-pt[aria-pressed=true]{border-color:var(--subj);background:color-mix(in srgb,var(--subj) 8%,var(--paper))}
.mw-pt[aria-pressed=true] .bx{background:var(--subj);border-color:var(--subj)}
.mw-pt[aria-pressed=true] .bx::after{content:'';width:10px;height:5px;border:2.2px solid var(--paper);border-top:0;border-right:0;transform:translateY(-1px) rotate(-45deg)}
.mw-pt:disabled{cursor:default}
.mw-pt:focus-visible{outline:2px solid var(--subj);outline-offset:2px}
.mx-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.mx-list li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 14px;background:var(--paper);border:1px solid var(--line);border-radius:6px}
.mx-list li>i{width:10px;height:10px;border-radius:50%;background:var(--subj)}
.mx-list li b{display:block;font-size:14px;font-weight:600;color:var(--subj)}
.mx-list li span span{font-size:16px}
.mx-list li .w{font-size:14px;color:var(--ink2);text-align:right}
.mx-list li.miss .w{color:var(--shu)}
.mx-slip{border-left:4px solid var(--shu)}
.mx-sl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.mx-sl li{display:grid;gap:2px;padding:10px 12px;background:var(--bg);border-radius:6px;font-size:16px}
.mx-sl li a{font-size:15px;font-weight:600;color:var(--subj);justify-self:start;min-height:32px;display:inline-flex;align-items:center}
@media (max-width:480px){.mx-list li{grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:start}.mx-list li>i{margin-top:6px}.mx-list li .w{grid-column:2;text-align:left;margin-top:4px}}
`);
})();
