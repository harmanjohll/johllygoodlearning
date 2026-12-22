/* =========================================================
   Secondary Studio: what has stuck
   One page that says plainly what he remembers, what is
   slipping, where marks go when he writes, and where his time
   went; and the place to save the record to a file, or to
   bring a saved copy back.
   - A question counts as remembered once he has recalled it after
     a gap of four days or more (three steps up its schedule in
     app/review.js). A miss takes it off again, so the number can
     fall. It is a count of what stays, not of what was done.
   - Slipping: missed twice or more, and not yet recalled twice
     running since. Settling: asked, and on its way.
   - In writing: the marks of his last go at each question in parts
     (app/paper.js), added up by the kind of thing each part asks.
   - Time is a story of its own, and is never turned into a score.
   - A saved copy is a file with what sync would carry (never the
     Gemini key). Bringing one back uses sync's merge, so nothing on
     this device is lost. The file is cleaned as it is read, so a
     copy that someone has tampered with cannot run anything.
   Route: #/record. Storage: record/weeks = { <Monday>: { held, met } },
   effort/subj = { <day>: { <subject>: minutes } } (app/lesson.js);
   and, on this device only, localStorage jgl.sec.copy = when a copy
   was last saved.
   ========================================================= */
(function (global) {
  'use strict';
  const S = global.Studio, P = S.progress, el = S.el, esc = S.esc;
  const ORDER = ['maths', 'physics', 'chemistry', 'biology', 'history', 'geography'];
  const BANDS = [['held', 'Remembered', 'recalled after four days or more'], ['set', 'Settling', 'asked, and on the way'], ['slip', 'Slipping', 'missed twice or more'], ['none', 'Not asked yet', 'from lessons just finished']];
  const KINDS = [['read', 'Read the data or the source'], ['work', 'Work it out'], ['explain', 'Explain'], ['judge', 'Judge a claim']];
  const ADVICE = {
    read: 'Reading the figure costs you the most marks. Read the label and the unit on each axis or column before you read the numbers.',
    work: 'Working it out costs you the most marks. Write the method down first; it can earn a mark even when the number is wrong.',
    explain: 'Explaining costs you the most marks. Look for the step in the middle: what connects the cause to the effect?',
    judge: 'Judging a claim costs you the most marks. Say whether it holds, then give the figure or the fact that decides it.',
  };
  const COPY = 'jgl.sec.copy', KIND = 'secondary-studio-record';
  const SPACES = ['me', 'lessons', 'checks', 'review', 'quiz', 'effort', 'explain', 'ideas', 'inquiry', 'notebook', 'mindmap', 'paper', 'record'];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const inPreview = () => !!(global.claude && typeof global.claude.use === 'function');
  const day = (iso) => new Date(`${iso}T12:00:00`);
  const shift = (iso, n) => { const d = day(iso); d.setDate(d.getDate() + n); return P.iso(d); };
  const monday = (iso) => shift(iso, -((day(iso).getDay() + 6) % 7));
  // Written out by hand: asking the browser to format a date sets up a formatter each time, and this page writes about 35.
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
  const short = (iso) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]}`; };
  const subjName = (id) => { const s = S.cat.subject(id); return s ? s.name : id; };

  /* ---------- the counts ---------- */
  const tally = (list) => { const n = [0, 0, 0, 0]; list.forEach((e) => { n[S.review.band(e.rec)]++; }); return n; };
  function count() {
    const pool = S.review.pool(), topics = [];
    Object.values(S.TOPICS).forEach((T) => {
      const t = S.cat.topic(T.id), mine = pool.filter((e) => !e.bridge && e.T.id === T.id);
      if (t && P.count(T)) topics.push({ T, t, n: tally(mine), size: mine.length, done: P.count(T), of: T.lessons.length });
    });
    topics.sort((a, b) => ORDER.indexOf(a.t.subject) - ORDER.indexOf(b.t.subject));
    const n = tally(pool);
    return { n, size: pool.length, met: n[0] + n[1] + n[2], topics, pool };
  }
  /** Keep one count a week, the latest, so the page can show how it has grown. */
  function snap(c) {
    if (!c.met) return;
    const k = monday(P.today()), w = S.store.get('record', 'weeks', {}), o = w[k];
    if (o && o.held === c.n[0] && o.met === c.met) return;
    w[k] = { held: c.n[0], met: c.met };
    S.store.set('record', 'weeks', w);
  }
  function weeks() {
    const w = S.store.get('record', 'weeks', {}), first = Object.keys(w).sort()[0]; if (!first) return [];
    const out = []; let last = null;
    for (let k = first, end = monday(P.today()); k <= end && out.length < 600; k = shift(k, 7)) { last = w[k] || last; out.push({ k, held: last.held || 0 }); }
    return out.slice(-8);
  }
  /** Marks from the last go at each question in parts, by kind. */
  function marks() {
    const by = {}; let sat = 0;
    Object.keys(S.TOPICS).forEach((tid) => S.paper.list(tid).forEach((q) => {
      const r = S.paper.rec(tid, q.id); if (!r || !Array.isArray(r.parts) || r.parts.length !== q.parts.length) return;
      sat++;
      q.parts.forEach((p, k) => { const b = by[p.kind] || (by[p.kind] = { got: 0, of: 0 }); b.got += Math.min(p.marks, +r.parts[k] || 0); b.of += p.marks; });
    }));
    return { sat, by };
  }

  /* ---------- drawing ---------- */
  const words = (n) => BANDS.map(([, l], k) => (n[k] ? `${n[k]} ${l.toLowerCase()}` : '')).filter(Boolean).join(', ');
  const bar = (n) => `<span class="rc-bar" role="img" aria-label="${words(n)}">${BANDS.map(([c], k) => (n[k] ? `<i class="${c}" style="flex-grow:${n[k]}"></i>` : '')).join('')}</span>`;

  function topicsPart(c) {
    const worst = c.topics.filter((x) => x.n[2]).sort((a, b) => b.n[2] - a.n[2])[0];
    const line = worst ? `Start with ${esc(worst.t.name)}: ${worst.n[2]} of its questions ${worst.n[2] === 1 ? 'keeps' : 'keep'} slipping. Go back to the lesson first, then practise.` : c.met ? 'Nothing keeps slipping at the moment.' : '';
    let prev = '';
    return `<section class="rc-sec"><h2>By topic</h2>${line ? `<p>${line}</p>` : ''}<div class="rc-topics">${c.topics.map((x) => {
      const head = x.t.subject !== prev ? `<h3 class="s-${x.t.subject}">${esc(subjName(x.t.subject))}</h3>` : ''; prev = x.t.subject;
      const bits = [x.n[2] ? `${x.n[2]} slipping` : '', x.n[3] ? `${x.n[3]} not asked yet` : '', `${x.done} of ${plural(x.of, 'lesson')} done`].filter(Boolean);
      return `${head}<a class="rc-t s-${x.t.subject}" href="#/t/${x.T.id}/quiz"><b>${esc(x.t.name)}</b><span class="rc-n">${x.n[0]} of ${x.size}</span>${bar(x.n)}<span class="small">${bits.join(', ')}</span></a>`;
    }).join('')}</div></section>`;
  }

  function writingPart() {
    const m = marks(), wr = S.review.writePool().filter((e) => e.rec), full = wr.filter((e) => e.rec.ok).length;
    const wait = S.paper.waiting()[0], go = wait ? `<a class="btn" href="#/paper/${wait.tid}/${wait.q.id}">${wait.draft ? 'Finish' : 'Try'} ${esc(wait.q.title)}</a>` : '';
    if (!m.sat && !wr.length) return `<section class="rc-sec"><h2>In writing</h2><p>${wait ? 'You have not sat a question in parts yet. One is ready for you.' : 'A question in parts opens once you have done the lessons it needs. Your marks will be added up here by what each part asks for.'}</p>${go ? `<div class="row">${go}</div>` : ''}</section>`;
    const rows = KINDS.filter(([k]) => m.by[k]).map(([k, l]) => Object.assign({ k, l, lost: m.by[k].of - m.by[k].got }, m.by[k]));
    const low = rows.filter((r) => r.of >= 4 && r.got / r.of < 0.8).sort((a, b) => a.got / a.of - b.got / b.of)[0];
    return `<section class="rc-sec"><h2>In writing</h2>
      ${m.sat ? `<p>${low && rows.length > 1 ? ADVICE[low.k] : rows.some((r) => r.lost) && rows.every((r) => r.of < 4 || r.got === r.of) ? 'Too few marks so far to say which kind costs you the most.' : 'No one kind of question stands out as costing you marks.'}</p>
      <div class="rc-kinds">${rows.map((r) => `<div><b>${r.l}</b><span class="rc-n">${r.got} of ${r.of}</span><span class="rc-bar" aria-hidden="true">${r.got ? `<i class="held" style="flex-grow:${r.got}"></i>` : ''}${r.lost ? `<i class="none" style="flex-grow:${r.lost}"></i>` : ''}</span></div>`).join('')}</div>
      <p class="small">Marks from your last go at ${m.sat === 1 ? 'the one question in parts' : `each of the ${m.sat} questions in parts`} you have sat.</p>` : ''}
      ${wr.length ? `<p>In the written ${wr.length === 1 ? 'question' : 'questions'} of the daily mix, you made the points that count in ${full} of ${wr.length}.</p>` : ''}
      ${go ? `<div class="row">${go}</div>` : ''}</section>`;
  }

  function timePart(c) {
    const days = S.store.get('effort', 'days', {}), today = P.today(), from = shift(monday(today), -21);
    const cells = [...Array(28)].map((_, k) => { const iso = shift(from, k); return { iso, m: iso <= today ? +days[iso] || 0 : -1 }; });
    const on = cells.filter((x) => x.m > 0), sum = Math.round(on.reduce((a, x) => a + x.m, 0));
    const lv = (m) => (m <= 0 ? 0 : m < 10 ? 1 : m < 20 ? 2 : m < 35 ? 3 : 4), show = (m) => Math.max(1, Math.round(m));
    const by = {}, subj = S.store.get('effort', 'subj', {});
    cells.forEach((x) => { const d = subj[x.iso]; if (isObj(d)) ORDER.forEach((s) => { if (+d[s] > 0) by[s] = (by[s] || 0) + +d[s]; }); });
    const rows = ORDER.filter((s) => by[s] >= 1).map((s) => ({ s, m: Math.round(by[s]) })).sort((a, b) => b.m - a.m), all = rows.reduce((a, r) => a + r.m, 0), top = rows[0];
    // Where the least has stayed, among subjects with enough questions asked to say so.
    const weak = ORDER.map((s) => { const t = c.topics.filter((x) => x.t.subject === s), met = t.reduce((a, x) => a + x.n[0] + x.n[1] + x.n[2], 0), held = t.reduce((a, x) => a + x.n[0], 0); return { s, met, held, m: Math.round(by[s] || 0) }; }).filter((x) => x.met >= 6).sort((a, b) => a.held / a.met - b.held / b.met);
    const w = weak.length > 1 && weak[0].held / weak[0].met < weak[weak.length - 1].held / weak[weak.length - 1].met ? weak[0] : null;
    const say = all >= 20 && rows.length > 1 && w && w.s !== top.s && w.m < all / rows.length ? `${subjName(top.s)} had the most time. The least has stayed in ${subjName(w.s)}, ${w.held} of ${w.met}, which had ${plural(w.m, 'minute')}.` : '';
    return `<section class="rc-sec"><h2>Your time</h2><p>${on.length ? `${plural(sum, 'minute')} on ${plural(on.length, 'day')} in these four weeks. On a hard day, turning up is enough.` : 'No time logged in these four weeks. One short lesson is enough to begin again.'}</p>
      <div class="rc-cal" role="img" aria-label="Minutes studied each day: ${on.map((x) => `${short(x.iso)}, ${show(x.m)}`).join('; ') || 'none'}">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="h">${d}</span>`).join('')}${cells.map((x) => `<span class="l${lv(x.m)}${x.iso === today ? ' now' : ''}${x.m < 0 ? ' later' : ''}">${x.m > 0 ? show(x.m) : ''}</span>`).join('')}</div>
      <p class="small">Minutes a day, from ${short(from)}. Today has a ring.</p>
      ${rows.length > 1 ? `<div class="rc-kinds">${rows.map((r) => `<div class="s-${r.s}"><b>${esc(subjName(r.s))}</b><span class="rc-n">${r.m} min</span><span class="rc-bar" aria-hidden="true"><i class="held" style="flex-grow:${r.m}"></i>${top.m > r.m ? `<i class="gap" style="flex-grow:${top.m - r.m}"></i>` : ''}</span></div>`).join('')}</div>${say ? `<p>${say}</p>` : ''}` : ''}</section>`;
  }

  /* ---------- a copy to keep ---------- */
  const lastCopy = () => { try { return localStorage.getItem(COPY) || ''; } catch (_) { return ''; } };
  const ago = (iso) => { const n = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5); return n < 1 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`; };
  const raw = () => { try { return JSON.parse(localStorage.getItem('jgl.sec') || '{}') || {}; } catch (_) { return {}; } };
  const lessonsIn = (data) => Object.values(isObj(data.lessons) ? data.lessons : {}).filter((r) => r && r.done).length;
  /** Ask the browser not to clear this site's data to make room. Firefox asks him first, so there it waits for a tap. */
  function hold() { try { if (navigator.storage && navigator.storage.persist) return navigator.storage.persist().catch(() => false); } catch (_) {} return Promise.resolve(false); }
  /** Nothing else holds his record: no sync code here, and no copy saved for a fortnight. */
  const atRisk = () => !inPreview() && !(S.sync && S.sync.conf()) && lessonsIn(raw()) >= 3 && !(lastCopy() && Date.now() - new Date(lastCopy()).getTime() < 14 * 864e5);

  function build() { return { kind: KIND, v: 1, saved: new Date().toISOString(), about: 'A saved copy of a Secondary Studio record. In the studio, open Record, then Bring back a copy.', data: S.sync._pick(raw()) }; }
  async function save() {
    const name = `secondary-studio-record-${P.today()}.json`, file = new File([JSON.stringify(build())], name, { type: 'application/json' });
    const touch = global.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); } catch (e) { if (e && e.name === 'AbortError') return false; download(file, name); }
    } else download(file, name);
    try { localStorage.setItem(COPY, new Date().toISOString()); } catch (_) {}
    hold();
    return true;
  }
  function download(file, name) {
    const u = URL.createObjectURL(file), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 30000);
  }
  /** A file can come from anyone, so nothing in it may act as markup, on any page, now or later: no tag can open, no quote
      can close an attribute, and a key is plain. What he wrote reads the same. */
  function clean(v) {
    if (typeof v === 'string') return v.slice(0, 20000).replace(/<(?=[a-z/!?])/gi, '< ').replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’');
    if (Array.isArray(v)) return v.map(clean);
    if (isObj(v)) { const o = {}; Object.keys(v).forEach((k) => { if (/^[\w:./ -]{1,160}$/.test(k) && k !== '__proto__') o[k] = clean(v[k]); }); return o; }
    return typeof v === 'number' || typeof v === 'boolean' ? v : null;
  }
  /** Read a saved copy. Throws a line he can act on if it is not one. */
  function read(text) {
    let o; try { o = JSON.parse(text); } catch (_) { o = null; }
    if (!isObj(o) || o.kind !== KIND || !isObj(o.data)) throw new Error('That file is not a saved copy of your record. Its name starts with secondary-studio-record.');
    if (!(o.v <= 1)) throw new Error('That copy was saved by a newer version of the studio. Reload this page, then try again.');
    const data = {}; SPACES.forEach((ns) => { if (isObj(o.data[ns])) data[ns] = clean(o.data[ns]); });
    return { saved: typeof o.saved === 'string' && !isNaN(Date.parse(o.saved)) ? o.saved : '', data };
  }
  /** Put a copy together with what is here. Work half done on this device, and his name here, stay as they are. */
  function bring(data) {
    const mine = S.sync._pick(raw()), theirs = JSON.parse(JSON.stringify(data));
    ['inquiry', 'paper'].forEach((ns) => { const m = mine[ns] || {}; Object.keys(theirs[ns] || {}).forEach((k) => { if (k.startsWith('draft:') && (k in m || k.slice(6) in m)) delete theirs[ns][k]; }); });
    if (theirs.me && mine.me && mine.me.name) delete theirs.me.name;
    const ok = S.sync._apply(S.sync._merge3(undefined, mine, theirs));
    if (ok) S.sync.schedule();
    return ok;
  }

  function safePart() {
    if (inPreview()) return '<section class="rc-sec rc-safe" id="safe"><h2>Keep it safe</h2><p>In this preview the record stays in the preview. On the live site you can save a copy here, or sync with your other devices.</p></section>';
    const synced = S.sync && S.sync.conf(), last = lastCopy();
    return `<section class="rc-sec rc-safe" id="safe"><h2>Keep it safe</h2>
      <p>${synced ? 'This device syncs with your other devices, so your record is kept in more than one place. A copy in a file is still worth having.' : 'Your record is kept in this browser and nowhere else. If the browser clears its data, or the device is lost, it goes too. Save a copy every week or two, somewhere like Files or an email to yourself.'}</p>
      <p class="small" data-last>${last ? `Last copy saved ${ago(last)}.` : 'No copy saved from this device yet.'}</p>
      <div class="row"><button class="btn primary" type="button" data-r="save">Save a copy</button><label class="btn rc-file">Bring back a copy<input type="file" accept=".json,application/json" data-r="file"></label></div>
      <div data-back role="status"></div>
      ${synced ? '' : '<p class="small">A sync code does this by itself. It is under <button class="rc-link" type="button" data-r="set">Coach and settings</button>.</p>'}</section>`;
  }

  /* ---------- the page ---------- */
  function view(host) {
    const c = count(); snap(c);
    const sp = S.review.split(c.pool), due = sp.old.length + sp.fresh.length, one = !due && S.review.pickWrite(), ws = weeks(), max = Math.max(1, ...ws.map((w) => w.held));
    const top = !c.size
      ? '<p class="lede">Nothing here yet. Finish a lesson, and its questions start coming back the day after. This page keeps count of the ones that stay.</p>'
      : `<p class="lede">${c.n[0] ? `You have remembered ${plural(c.n[0], 'question')} after a gap of four days or more.` : 'A question counts here once you have remembered it after a gap of four days or more. From the day you finish a lesson, that takes about a week.'}</p>
        <div class="rc-all">${bar(c.n)}<ul class="rc-key">${BANDS.map(([k, l, d], i) => `<li><i class="${k}" aria-hidden="true"></i><span><b>${l}</b><span class="small">${d}</span></span><span class="rc-n">${c.n[i]}</span></li>`).join('')}</ul></div>
        ${due || one ? `<div class="rc-due"><p>${due ? `${plural(due, 'question')} ${due === 1 ? 'is' : 'are'} due to be asked${due > S.review.ROUND ? `. The mix takes ${S.review.ROUND} at a time.` : '.'}` : 'One written question is due.'}</p><a class="btn primary" href="#/mix">Start today’s mix</a></div>` : ''}
        ${ws.length > 1 ? `<div class="rc-weeks" role="img" aria-label="Questions remembered, week by week: ${ws.map((w) => `${w.held} in the week of ${short(w.k)}`).join(', ')}">${ws.map((w) => `<span><b>${w.held}</b><i style="height:${Math.round(w.held / max * 72) + 2}px"></i><small>${short(w.k)}</small></span>`).join('')}</div><p class="small">Questions remembered, by the week it begins. The number can fall: a miss takes a question off until you have it again.</p>` : ''}`;
    host.innerHTML = `<div class="wrap page rc s-all"><a class="back" href="#/"><span aria-hidden="true">←</span> Home</a><h1>What has stuck</h1>${top}
      ${c.topics.length ? topicsPart(c) + writingPart() + timePart(c) : ''}${safePart()}</div>`;
    const back = host.querySelector('[data-back]');
    host.addEventListener('click', onClick);
    const input = host.querySelector('[data-r=file]');
    let got = null;
    if (input) input.addEventListener('change', async () => {
      const f = input.files && input.files[0]; input.value = ''; if (!f) return;
      try {
        if (f.size > 8e6) throw new Error('That file is too large to be a saved copy of your record.');
        got = read(await f.text());
        const n = lessonsIn(got.data);
        back.innerHTML = `<div class="rc-got"><p>${got.saved ? `This copy was saved on ${esc(new Date(got.saved).toLocaleDateString('en-SG', { day: 'numeric', month: 'long', year: 'numeric' }))}` : 'This copy'}${got.saved ? ', and holds' : ' holds'} ${plural(n, 'finished lesson')}. What is on this device stays; the copy adds what is missing.</p><div class="row"><button class="btn primary" type="button" data-r="bring">Bring it back</button><button class="btn quiet" type="button" data-r="no">Leave it</button></div></div>`;
      } catch (e) { got = null; back.innerHTML = `<p class="rc-bad">${esc(e.message)}</p>`; }
    });
    async function onClick(ev) {
      const b = ev.target.closest('button[data-r]'); if (!b) return;
      if (b.dataset.r === 'set') S.openSettings();
      else if (b.dataset.r === 'save') { b.disabled = true; const ok = await save().catch(() => null); b.disabled = false; if (ok) { host.querySelector('[data-last]').textContent = 'Last copy saved today.'; S.toast('Copy saved'); } else if (ok === null) S.toast('This browser would not save the file'); }
      else if (b.dataset.r === 'no') { got = null; back.innerHTML = ''; }
      else if (b.dataset.r === 'bring' && got) {
        let ok = false; try { ok = bring(got.data); } catch (e) { console.error(e); }
        got = null;
        if (ok) { S.toast('Your record is back'); S.rerender(); } else back.innerHTML = '<p class="rc-bad">This browser would not save the copy. Nothing here has changed.</p>';
      }
    }
    if (c.size && !inPreview() && !/firefox/i.test(navigator.userAgent)) hold();
    return () => host.removeEventListener('click', onClick);
  }

  /** The home page's link, and one quiet line when nothing else holds his record. */
  function link() {
    const c = count(); if (!c.met) return '';
    snap(c);
    return `<a class="hm-link" href="#/record">What has stuck: ${plural(c.n[0], 'question')} remembered${c.n[2] ? `, ${c.n[2]} slipping` : ''}</a>${atRisk() ? '<p class="hm-line">Your record is kept in this browser and nowhere else. <a href="#/record/safe">Save a copy</a>.</p>' : ''}`;
  }

  S.record = { view, link, count, weeks, marks, read, bring, build, atRisk, _snap: snap };

  S.css('record', `
.rc>.back{font-size:14.5px;font-weight:500;text-decoration:none;color:var(--ink2);justify-self:start;min-height:44px;display:inline-flex;align-items:center;gap:6px}
.rc h1+.lede{max-width:34ch;font-size:clamp(20px,2.6vw,24px);line-height:1.4;color:var(--ink)}
.rc-bar{display:flex;gap:2px;height:12px;width:100%}
.rc-bar i,.rc-key i{display:block;min-width:4px;flex:0 1 0;border-radius:2px;background:var(--line)}
.rc-bar .held,.rc-key .held{background:var(--subj)}
.rc-bar .set,.rc-key .set{background:color-mix(in srgb,var(--subj) 42%,var(--paper))}
.rc-bar .slip,.rc-key .slip{background:repeating-linear-gradient(135deg,var(--shu) 0 3px,var(--paper) 3px 5.5px);box-shadow:inset 0 0 0 1.2px var(--shu)}
.rc-bar .none,.rc-key .none{background:var(--bg2);box-shadow:inset 0 0 0 1px var(--line2)}
.rc-bar .gap{background:none}
.rc-all{display:grid;gap:16px}
.rc-all>.rc-bar{height:22px}
.rc-key{list-style:none;margin:0;padding:0;display:grid;gap:4px 28px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.rc-key li{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
.rc-key li i{width:18px;height:18px}
.rc-key li b{display:block;font-weight:600;line-height:1.3}
.rc-key .rc-n{font-size:20px}
.rc-n{font:500 16px var(--mono);font-variant-numeric:tabular-nums;color:var(--ink);white-space:nowrap}
.rc-due{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;padding:16px 18px;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.rc-weeks{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,64px);gap:8px;align-items:end}
.rc-weeks span{display:grid;gap:5px;justify-items:center;text-align:center}
.rc-weeks b{font:500 15px var(--mono)}
.rc-weeks i{display:block;width:100%;max-width:34px;background:var(--ink);border-radius:4px 4px 0 0}
.rc-weeks small{font-size:12.5px;line-height:1.2;color:var(--ink2);border-top:1px solid var(--line2);padding-top:5px;width:100%}
.rc-sec{display:grid;gap:14px;max-width:760px}
.rc-sec>p{max-width:60ch}
.rc-topics,.rc-kinds{display:grid;gap:10px}
.rc-topics h3{font-size:18px;color:var(--subj);margin-top:10px}
.rc-t,.rc-kinds>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 14px;align-items:baseline}
.rc-t{padding:14px 16px;text-decoration:none;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.rc-t:hover{border-color:var(--subj)}
.rc-t b,.rc-kinds b{font-weight:600}
.rc-t .rc-bar,.rc-t .small,.rc-kinds .rc-bar{grid-column:1/-1}
.rc-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;max-width:430px}
.rc-cal span{display:grid;place-items:center;min-height:40px;border-radius:6px;font:500 14px var(--mono);background:var(--bg2);color:var(--ink)}
.rc-cal .h{min-height:22px;background:none;font:600 13px var(--text);color:var(--ink2)}
.rc-cal .later{background:none;border:1px dashed var(--line2)}
.rc-cal .l1{background:color-mix(in srgb,var(--ink) 18%,var(--paper))}
.rc-cal .l2{background:color-mix(in srgb,var(--ink) 30%,var(--paper))}
.rc-cal .l3{background:color-mix(in srgb,var(--ink) 74%,var(--paper));color:var(--on)}
.rc-cal .l4{background:var(--ink);color:var(--on)}
.rc-cal .now{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--ink)}
.rc-safe{padding-top:22px;border-top:1px solid var(--line2)}
.rc-file{position:relative;cursor:pointer}
.rc-file input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:0}
.rc-file:focus-within{outline:2px solid var(--ink);outline-offset:3px}
.rc-got{display:grid;gap:12px;padding:16px 18px;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.rc-bad{color:var(--shu)}
.rc-link{appearance:none;background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
`);
})(typeof window !== 'undefined' ? window : globalThis);
