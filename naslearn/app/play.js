/* =========================================================
   NasLearn: the game layer
   Stars, levels, the daily goal, the streak and badges.
   The rules are fixed and fair, and every reward is earned:
   - nothing is random, and nothing is ever taken away;
   - a star rewards finishing, fixing your own mistakes and
     saying an idea back, not being right first time;
   - the streak forgives a single missed day (a rest day);
     only two missed days in a row start it again, and the
     app never scolds.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const G = {};
  S.game = G;

  /* ---------- stars ---------- */
  G.STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z"/></svg>';
  /** Three star slots; n are lit. */
  G.stars = (n, cls) => `<span class="stars ${cls || ''}" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map((k) => `<i class="${k < n ? 'on' : ''}">${G.STAR_SVG}</i>`).join('')}</span>`;
  G.total = () => {
    let n = 0;
    Object.values(S.store.all('lessons')).forEach((r) => { n += (r && r.stars) || 0; });
    Object.values(S.store.all('quiz')).forEach((r) => { n += (r && r.stars) || 0; });
    return n;
  };
  /** Keep the best stars a lesson has earned. Returns the stars now held. */
  G.giveLessonStars = (tid, lid, n) => {
    const k = S.progress.key(tid, lid);
    const r = S.store.get('lessons', k, {}) || {};
    r.stars = Math.max(r.stars || 0, n);
    S.store.set('lessons', k, r);
    return r.stars;
  };

  /* ---------- levels ---------- */
  const LEVELS = [[0, 'Seed'], [3, 'Sprout'], [8, 'Leaf'], [15, 'Bud'], [24, 'Flower'], [35, 'Branch'], [48, 'Tree'], [63, 'Grove'], [80, 'Forest'], [100, 'Hill'], [125, 'Mountain'], [155, 'Sky']];
  G.level = (total) => {
    const t = total == null ? G.total() : total;
    let k = 0; while (k + 1 < LEVELS.length && t >= LEVELS[k + 1][0]) k++;
    const from = LEVELS[k][0], to = LEVELS[k + 1] ? LEVELS[k + 1][0] : null;
    return { n: k + 1, name: LEVELS[k][1], from, to, left: to == null ? 0 : to - t, frac: to == null ? 1 : (t - from) / (to - from) };
  };

  /* ---------- days: the goal, the week and the streak ---------- */
  const daysLog = () => S.store.get('log', 'days', {});
  /** Record a finished lesson for today's goal. */
  G.logLesson = (subject) => {
    const d = S.today(), days = daysLog();
    const r = days[d] || { lessons: 0 };
    r.lessons = (r.lessons || 0) + 1; r[subject] = (r[subject] || 0) + 1;
    days[d] = r; S.store.set('log', 'days', days);
  };
  G.lessonsToday = () => (daysLog()[S.today()] || {}).lessons || 0;
  G.goal = () => S.pref('goal', 1);
  const studied = (iso) => { const e = S.store.get('effort', 'days', {}); return !!(e[iso] || (daysLog()[iso] || {}).lessons); };
  G.studied = studied;
  /** Days in the current run. One missed day is a rest day; two in a row end the run. */
  G.streak = () => {
    const d = new Date();
    if (!studied(S.isoDay(d))) d.setDate(d.getDate() - 1);
    let n = 0, gap = 0;
    for (let k = 0; k < 400; k++) {
      if (studied(S.isoDay(d))) { n++; gap = 0; } else { gap++; if (gap >= 2) break; }
      d.setDate(d.getDate() - 1);
    }
    return n;
  };
  G.week = () => [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const iso = S.isoDay(d); return { iso, on: studied(iso), today: k === 6, l: 'SMTWTFS'[d.getDay()] }; });
  G.daysCount = () => { const set = new Set([...Object.keys(S.store.get('effort', 'days', {})), ...Object.keys(daysLog())]); return set.size; };

  /* ---------- counters for badges ---------- */
  G.bump = (name, by) => { const c = S.store.get('count', name, 0) + (by == null ? 1 : by); S.store.set('count', name, c); return c; };
  G.count = (name) => S.store.get('count', name, 0);

  /* ---------- badges ---------- */
  const GLYPH = {
    step: '<circle cx="24" cy="24" r="5"/>',
    three: '<circle cx="15" cy="24" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="33" cy="24" r="4"/>',
    week: [...Array(7)].map((_, k) => { const a = (k / 7) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${(24 + 10 * Math.cos(a)).toFixed(1)}" cy="${(24 + 10 * Math.sin(a)).toFixed(1)}" r="2.6"/>`; }).join(''),
    fix: '<path d="M16 28a9 9 0 1 1 3 4" fill="none" stroke-width="3.2" stroke-linecap="round"/><path d="M13 25l3 4 4-3" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
    say: '<path d="M14 16h20a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-10l-6 5v-5h-4a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z" fill="none" stroke-width="3" stroke-linejoin="round"/>',
    star: '<path d="M24 13l3.3 7 7.6.9-5.6 5.2 1.5 7.5L24 30l-6.8 3.6 1.5-7.5-5.6-5.2 7.6-.9z"/>',
    stars: '<path d="M18 15l2.4 5 5.5.7-4 3.8 1 5.4-4.9-2.7-4.9 2.7 1-5.4-4-3.8 5.5-.7z"/><path d="M31 21l2.1 4.4 4.8.6-3.5 3.3.9 4.8-4.3-2.4-4.3 2.4.9-4.8-3.5-3.3 4.8-.6z"/>',
    quiz: '<path d="M15 25l6 6 12-14" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    mix: '<path d="M24 13a11 11 0 0 1 0 22z"/><circle cx="24" cy="24" r="11" fill="none" stroke-width="2.6"/>',
    blocks: '<rect x="12" y="14" width="12" height="12" rx="1.5"/><rect x="27" y="14" width="4" height="20" rx="1"/><rect x="34" y="30" width="4" height="4" rx="1"/>',
    sentence: '<path d="M12 18h24M12 24h24M12 30h14" fill="none" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="30" r="2.4"/>',
    plus: '<path d="M24 14v20M14 24h20" fill="none" stroke-width="3.6" stroke-linecap="round"/>',
    words: '<rect x="11" y="16" width="12" height="8" rx="2"/><rect x="25" y="16" width="12" height="8" rx="2" fill="none" stroke-width="2.4"/><rect x="11" y="27" width="18" height="8" rx="2" fill="none" stroke-width="2.4"/>',
    hill: '<path d="M10 34l9-13 6 8 4-5 9 10z"/>',
  };
  G.glyph = (name) => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="bd-ring" cx="24" cy="24" r="21"/>${GLYPH[name] || GLYPH.star}</svg>`;

  /** Fixed badges. Topic badges are added from the topics themselves. */
  const BASE = [
    { id: 'first', name: 'First step', how: 'Finish your first lesson.', glyph: 'step', test: (s) => s.lessons >= 1 },
    { id: 'fixer', name: 'Fixer', how: 'Fix five of your own mistakes.', glyph: 'fix', test: (s) => s.fixed >= 5 },
    { id: 'three', name: 'Three days', how: 'Learn on three different days.', glyph: 'three', test: (s) => s.days >= 3 },
    { id: 'teller', name: 'Teller', how: 'Say five ideas back in your own words.', glyph: 'say', test: (s) => s.said >= 5 },
    { id: 'mix', name: 'Mix it up', how: 'Do lessons in two subjects on the same day.', glyph: 'mix', test: (s) => s.mix },
    { id: 'ten', name: 'Ten stars', how: 'Collect ten stars.', glyph: 'star', test: (s) => s.stars >= 10 },
    { id: 'quiz', name: 'Full marks', how: 'Get every question right in a quiz.', glyph: 'quiz', test: (s) => s.full },
    { id: 'week', name: 'Seven days', how: 'Learn on seven different days.', glyph: 'week', test: (s) => s.days >= 7 },
    { id: 'fixer2', name: 'Never gives up', how: 'Fix 25 of your own mistakes.', glyph: 'fix', test: (s) => s.fixed >= 25 },
    { id: 'thirty', name: 'Thirty stars', how: 'Collect thirty stars.', glyph: 'stars', test: (s) => s.stars >= 30 },
    { id: 'lookback', name: 'Good memory', how: 'Look back on five different days.', glyph: 'hill', test: (s) => s.lookback >= 5 },
  ];
  G.badges = () => {
    const topics = Object.values(S.TOPICS).filter((T) => T.lessons && T.lessons.length && T.badge);
    return BASE.slice(0, 5).concat(topics.map((T) => ({
      id: 'topic:' + T.id, name: T.badge.name, how: `Finish every lesson in ${T.title}.`, glyph: T.badge.glyph, subject: T.subject,
      test: () => S.progress.count(T) === T.lessons.length,
    })), BASE.slice(5));
  };
  G.stats = () => {
    const lessons = Object.values(S.store.all('lessons')).filter((r) => r && r.done).length;
    const quizzes = Object.values(S.store.all('quiz'));
    const days = daysLog();
    return {
      lessons, stars: G.total(), days: G.daysCount(), fixed: G.count('fixed'), said: G.count('said'), lookback: Object.keys(S.store.get('log', 'review', {})).length,
      full: quizzes.some((q) => q && q.best && q.best === q.questions),
      mix: Object.values(days).some((d) => ['maths', 'english', 'malay', 'science'].filter((k) => d[k]).length >= 2),
    };
  };
  G.earned = () => S.store.all('badges');
  /** Award any badges now earned. Returns the new ones. */
  G.checkBadges = () => {
    const st = G.stats(), have = G.earned(), fresh = [];
    G.badges().forEach((b) => { if (!have[b.id] && b.test(st)) { S.store.set('badges', b.id, S.today()); fresh.push(b); } });
    return fresh;
  };
  G.badgeHTML = (b, on) => `<div class="badge ${on ? 'on' : ''} ${b.subject ? 's-' + b.subject : ''}">${G.glyph(b.glyph)}<b>${esc(b.name)}</b><span>${esc(b.how)}</span></div>`;

  /* ---------- the celebration card ---------- */
  /** celebrate([{ kind:'badge'|'level', title, name, text, glyph }], onClose) : one card at a time. */
  G.celebrate = (items, onClose) => {
    const list = (items || []).filter(Boolean);
    if (!list.length) { if (onClose) onClose(); return; }
    const it = list.shift();
    const wrap = el('div', 'cele', `<div class="cele-card ${it.subject ? 's-' + it.subject : ''}" role="dialog" aria-modal="true" aria-label="${esc(it.title)}">
      <div class="cele-mark${S.reducedMotion() ? '' : ' in'}">${it.kind === 'level' ? `<div class="cele-level"><span>Level</span><b>${it.n}</b></div>` : `<div class="badge on">${G.glyph(it.glyph)}</div>`}</div>
      <div class="cele-k">${esc(it.title)}</div><h2>${esc(it.name)}</h2><p>${esc(it.text || '')}</p>
      <button class="btn big subj" type="button">Continue</button></div>`);
    document.body.appendChild(wrap);
    S.sfx('star');
    const b = wrap.querySelector('button');
    setTimeout(() => b.focus(), 30);
    b.addEventListener('click', () => { wrap.remove(); G.celebrate(list, onClose); });
  };
  /** After stars change: level up and new badges, as celebration items. */
  G.newsSince = (before) => {
    const out = [];
    const a = G.level(before), b = G.level();
    if (b.n > a.n) out.push({ kind: 'level', n: b.n, title: 'New level', name: b.name, text: `Level ${b.n}. ${b.left ? `${b.left} more star${b.left === 1 ? '' : 's'} to the next level.` : 'The top level so far.'}` });
    G.checkBadges().forEach((x) => out.push({ kind: 'badge', glyph: x.glyph, subject: x.subject, title: 'New badge', name: x.name, text: x.how }));
    return out;
  };
  /* Celebrations wait for a calm moment: shown after a short pause on the page that earned them,
     or, if the child has moved on into another lesson, at that lesson's end or on the next page. */
  let pending = [], timer = null;
  G.later = (news, delay) => {
    if (!news || !news.length) return;
    pending = pending.concat(news);
    clearTimeout(timer);
    timer = setTimeout(G.flush, S.reducedMotion() ? 0 : delay || 0);
  };
  G.flush = () => { clearTimeout(timer); timer = null; if (!pending.length || document.querySelector('.cele')) return; const list = pending; pending = []; G.celebrate(list); };
  /** On a change of page: inside a lesson, hold; anywhere else, show what is waiting. */
  G.onRoute = (inLesson) => { clearTimeout(timer); timer = null; if (!inLesson) setTimeout(G.flush, 250); };
  G.paintTop = () => { S.$$('[data-stars]').forEach((n) => { n.textContent = G.total(); }); };
})();
