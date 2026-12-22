/* =========================================================
   Secondary Studio: the path
   Which lesson comes next. School runs its subjects side by side, so the
   path does too: Mathematics, Science, History and Geography take turns,
   and the one left longest goes next. Lower Secondary Science is one
   subject at school, so its topics form one line here, in the order of
   the MOE syllabus, whichever of Physics, Chemistry or Biology they sit in.

   He (or a parent) can say what his class is doing. That is kept in
   me/class = { maths, science, history, geography: topic id, at: ISO },
   travels between his devices, and puts that topic first in its subject.
   Without it, a topic already begun comes first, then the usual order.
   Load after lesson.js and before shell.js.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, P = S.progress, esc = S.esc;

  /** The four subjects of the school week. `order` is the syllabus order; topics it does not name follow, in catalogue order. */
  const STRANDS = [
    { id: 'maths', name: 'Mathematics', subjects: ['maths'], order: ['m-num', 'm-rat', 'm-speed', 'm-alg', 'm-geo', 'm-mens', 'm-func', 'm-data'] },
    { id: 'science', name: 'Science', subjects: ['physics', 'chemistry', 'biology'], order: ['p-meas', 'c-exp', 'p-light', 'b-cell', 'c-part', 'p-dyn', 'p-tp', 'c-chg', 'b-eco', 'p-elec', 'b-nuth', 'b-trs', 'b-repro'] },
    { id: 'history', name: 'History', subjects: ['history'], order: ['h-temasek', 'h-port'] },
    { id: 'geography', name: 'Geography', subjects: ['geography'], order: ['g-water', 'g-forest'] },
  ];

  /** The topics of a strand that have lessons, in order. */
  function topicsOf(st) {
    const ready = st.subjects.reduce((a, s) => a.concat(S.cat.ready(s)), []).map((t) => t.id);
    return st.order.filter((id) => ready.includes(id)).concat(ready.filter((id) => !st.order.includes(id))).map((id) => S.TOPICS[id]);
  }
  /** When a topic was last worked on: the newest finish of any of its lessons, or ''. */
  const touched = (T) => T.lessons.reduce((a, L) => { const r = P.get(T.id, L.id); const x = r ? r.again || r.done || '' : ''; return x > a ? x : a; }, '');
  /** When a topic was last learnt from: the same, leaving out lessons he only showed he knew (app/check.js). */
  const learnt = (T) => T.lessons.reduce((a, L) => { const r = P.get(T.id, L.id); const x = r && !r.known ? r.again || r.done || '' : ''; return x > a ? x : a; }, '');
  const classNow = () => S.store.get('me', 'class', null) || {};

  /** The next lesson of one strand, or null when every lesson in it is done. */
  function nextIn(st) {
    const open = topicsOf(st).filter((T) => P.nextIndex(T) !== -1);
    if (!open.length) return null;
    const cls = open.find((T) => T.id === classNow()[st.id]);
    const begun = open.filter(touched).sort((a, b) => (touched(b) > touched(a) ? 1 : -1))[0];
    const T = cls || begun || open[0];
    return { T, k: P.nextIndex(T), strand: st, inClass: !!cls };
  }
  const lastDone = (st) => topicsOf(st).reduce((a, T) => { const x = learnt(T); return x > a ? x : a; }, '');

  /** Every strand with a lesson left, the one left longest first; a strand not yet begun has waited longest of all. */
  function line() {
    return STRANDS.map((st, i) => ({ st, i, last: lastDone(st), n: nextIn(st) })).filter((x) => x.n)
      .sort((a, b) => (a.last < b.last ? -1 : a.last > b.last ? 1 : a.i - b.i));
  }

  /** The lesson to offer next: the one in hand, else the next lesson of the subject left longest. */
  function next() {
    const r = S.store.get('me', 'resume', null);
    if (r && S.TOPICS[r.t]) {
      const T = S.TOPICS[r.t], k = T.lessons.findIndex((l) => l.id === r.l);
      if (k !== -1 && !P.done(T.id, r.l)) return { T, k, resumed: true, strand: strandOf(T.id) };
    }
    const q = line();
    return q.length ? Object.assign({ resumed: false, last: q[0].last, begun: q.some((x) => x.last) }, q[0].n) : null;
  }
  const strandOf = (tid) => { const t = S.cat.topic(tid); return STRANDS.find((st) => t && st.subjects.includes(t.subject)) || null; };
  /** The next lesson in each of the other subjects, for a day he would rather take one of those. */
  const others = (up) => line().filter((x) => !up || !up.strand || x.st.id !== up.strand.id).map((x) => x.n);

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  /** "today", "yesterday", "on Tuesday" or "12 days ago", counted in his own days. */
  function ago(iso) {
    const d = new Date(iso), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    const n = Math.round((day(new Date()) - day(d)) / 864e5);
    return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 7 ? `on ${DAYS[d.getDay()]}` : `${n} days ago`;
  }
  /** One plain line on why this lesson is the one offered. */
  function why(up) {
    if (up.resumed || !up.strand) return '';
    if (up.inClass) return 'Your class is on this now.';
    if (!up.begun) return '';
    return up.last ? `You last did ${up.strand.name} ${ago(up.last)}.` : `Your first ${up.strand.name} lesson here.`;
  }
  /** Did he finish a lesson today? One he only showed he knew does not count: there is still time for a new one. */
  const doneToday = () => STRANDS.some((st) => { const x = lastDone(st); return x && P.iso(new Date(x)) === P.today(); });

  /* ---------- on the home page ---------- */
  function rows(up) {
    const o = others(up); if (!o.length) return '';
    return `<div class="pth-rows">${o.map((n) => {
      const L = n.T.lessons[n.k], t = S.cat.topic(n.T.id);
      return `<a class="pth-row s-${t.subject}" href="#/l/${t.id}/${L.id}"><span><b>${esc(n.strand.name)}</b><span>${esc(L.title)} · ${esc(t.name)}</span></span><span class="st">${L.mins || 6} min</span></a>`;
    }).join('')}</div>`;
  }
  function classForm() {
    const c = classNow();
    const set = STRANDS.filter((st) => c[st.id] && S.TOPICS[c[st.id]]).map((st) => S.cat.topic(c[st.id]).name);
    return `<details class="pth-class"><summary><span class="pth-h">What is your class doing?</span><span class="pth-s">${set.length ? `Your path follows ${esc(set.join(', '))}.` : 'Choose the topics your class is on, and your path follows them.'}</span></summary>
      <div class="pth-form">${STRANDS.map((st) => `<label><span class="lab">${esc(st.name)}</span><select class="field" data-strand="${st.id}"><option value="">Something else, or not sure</option>${topicsOf(st).map((T) => { const left = T.lessons.length - P.count(T); return `<option value="${T.id}"${c[st.id] === T.id ? ' selected' : ''}>${esc(S.cat.topic(T.id).name)}${left ? '' : ', all done'}</option>`; }).join('')}</select></label>`).join('')}
      <p class="small">The list holds the topics with lessons so far. For anything else, the path keeps its usual order.</p></div></details>`;
  }
  function panel(up) {
    const r = rows(up);
    return `<section class="pth" aria-label="Your path">${r ? `<h2>Or another subject today</h2>${r}` : ''}${classForm()}</section>`;
  }
  /** Keep a choice of class topic, then draw the page again with the form still open. */
  function bind(view) {
    view.querySelectorAll('.pth-class select').forEach((sel) => sel.addEventListener('change', () => {
      const c = Object.assign({}, classNow(), { at: new Date().toISOString() });
      if (sel.value) c[sel.dataset.strand] = sel.value; else delete c[sel.dataset.strand];
      S.store.set('me', 'class', c);
      const id = sel.dataset.strand, y = window.scrollY;
      if (S.rerender) S.rerender();
      const d = document.querySelector('.pth-class'), again = d && d.querySelector(`[data-strand="${id}"]`);
      if (d) d.open = true;
      window.scrollTo(0, y);
      if (again) again.focus({ preventScroll: true });
      const n = STRANDS.find((s) => s.id === id);
      S.toast(sel.value ? `${n.name} now follows ${S.cat.topic(sel.value).name}` : `${n.name} is back to its usual order`);
    }));
  }

  S.css('path', `
.pth{display:grid;gap:12px}
.pth h2{font-size:19px}
.pth-rows{display:grid;gap:8px}
.pth-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;min-height:56px;padding:9px 14px 10px 16px;text-decoration:none;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);border-radius:8px}
.pth-row:hover{border-color:var(--subj)}
.pth-row b{display:block;font:600 17px/1.25 var(--display)}
.pth-row span span{font-size:14.5px;color:var(--ink2);line-height:1.35}
.pth-row .st{font:500 13px var(--mono);color:var(--ink3);white-space:nowrap}
.pth-class{border:1px solid var(--line);border-radius:8px;background:var(--paper)}
.pth-class>summary{list-style:none;cursor:pointer;display:grid;gap:2px;padding:11px 16px 12px 40px;position:relative;min-height:44px}
.pth-class>summary::-webkit-details-marker{display:none}
.pth-class>summary::before{content:"";position:absolute;left:17px;top:18px;width:8px;height:8px;border-right:2px solid var(--ink2);border-bottom:2px solid var(--ink2);transform:rotate(-45deg);transition:transform .2s}
.pth-class[open]>summary::before{transform:rotate(45deg)}
.pth-class>summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:8px}
.pth-h{font:600 17px var(--display);color:var(--ink)}
.pth-s{font-size:14.5px;color:var(--ink2);line-height:1.4}
.pth-form{display:grid;gap:14px;padding:4px 16px 16px}
.pth-form label{display:grid;gap:5px;min-width:0}
.pth-form select{min-height:46px;text-overflow:ellipsis}
@media(min-width:700px){.pth-form{grid-template-columns:repeat(2,minmax(0,1fr))}.pth-form p{grid-column:1/-1}}
@media (prefers-reduced-motion:reduce){.pth-class>summary::before{transition:none}}
`);

  S.path = { STRANDS, topicsOf, nextIn, next, line, others, why, ago, strandOf, doneToday, panel, bind };
})();
