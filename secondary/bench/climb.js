/* =========================================================
   Secondary Studio test bench: the climb
   Every topic is a building with floors. Maths: Sec 1 and 2,
   Sec 3 and 4, Additional Mathematics. Sciences: Lower Sec
   Science, then the Sec 3 and 4 pure science. The ground floor
   is open; each floor above opens after a short recall check on
   the floor below. Opened floors stay open: no timers, no streak
   conditions, nothing taken away. On the test bench every floor
   is open by default (parent view); Alexey's view shows the locks.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;
  const NS = 'climb';
  const S = B.store.mode(NS);
  const subs = new Set();

  let X = null;
  function index() {
    if (X) return X;
    const D = B.MAP;
    if (!D) return null;
    const byId = {};
    D.topics.forEach((t) => { byId[t.id] = Object.assign({ ideas: [] }, t); });
    D.ideas.forEach((i) => { if (!i.floor) i.floor = 2; const t = byId[i.topic]; if (t) t.ideas.push(i); byId[i.id] = i; });
    Object.values(byId).forEach((t) => { if (t.ideas) t.ideas.sort((a, b) => a.floor - b.floor); });
    X = { byId, topics: D.topics.map((t) => byId[t.id]), floorsBy: D.floors || {} };
    return X;
  }

  const get = () => ({ open: S.get('open', {}), tries: S.get('tries', {}), secure: S.get('secure', {}), parent: S.get('parent', true) });
  const fire = () => subs.forEach((fn) => { try { fn(); } catch (_) {} });

  const C = {
    onChange(fn) { subs.add(fn); return () => subs.delete(fn); },
    parent() { return !!S.get('parent', true); },
    setParent(v) { S.set('parent', !!v); fire(); },
    reset() { S.set('open', {}); S.set('tries', {}); S.set('secure', {}); fire(); },

    /** Floor names for a subject: [{n, name}] */
    floorList(subject) {
      const I = index(); const list = I && I.floorsBy[subject];
      return list && list.length ? list : [{ n: 1, name: 'Ground floor' }, { n: 2, name: 'Sec 3 and 4' }, { n: 3, name: 'Additional Mathematics' }];
    },
    floorName(subject, n) { const f = C.floorList(subject).find((x) => x.n === n); return f ? f.name : `Floor ${n}`; },

    /** Floors a topic actually has, ascending. */
    floorsOf(topicId) {
      const I = index(); const T = I && I.byId[topicId];
      if (!T) return [];
      return [...new Set(T.ideas.map((i) => i.floor))].sort((a, b) => a - b);
    },
    isOpen(topicId, n) {
      const fl = C.floorsOf(topicId);
      if (!fl.length) return true;
      if (n === 1) return true;
      if (C.parent()) return true;
      // A lowest floor with nothing below it to climb from is open: no dead ends.
      if (n === fl[0] && !C.source(topicId, n).ideas.length) return true;
      return !!get().open[`${topicId}:${n}`];
    },
    ideaOpen(ideaId) {
      const I = index(); const i = I && I.byId[ideaId];
      return !i || !i.topic ? true : C.isOpen(i.topic, i.floor);
    },
    /** The lowest floor of this topic that is still locked, or null. */
    nextFloor(topicId) {
      const fl = C.floorsOf(topicId);
      for (const n of fl) if (!C.isOpen(topicId, n)) return n;
      return null;
    },
    /** Floors open out of floors there are, for a topic. */
    progress(topicId) {
      const fl = C.floorsOf(topicId);
      return { open: fl.filter((n) => C.isOpen(topicId, n)).length, total: fl.length };
    },
    /** Upper floors climbed across the building. Ground floors are not counted. */
    totals() {
      const I = index(); if (!I) return { climbed: 0, upper: 0 };
      let climbed = 0, upper = 0;
      I.topics.forEach((t) => C.floorsOf(t.id).forEach((n) => { if (n > 1) { upper++; if (C.isOpen(t.id, n)) climbed++; } }));
      return { climbed, upper };
    },

    /**
     * What the check for floor n of a topic draws on: the topic's own floor below,
     * otherwise the floor below in the topics it needs. Returns {ideas, from:[topic names], fromFloor}.
     */
    source(topicId, n) {
      const I = index(); const T = I && I.byId[topicId];
      if (!T) return { ideas: [], from: [], fromFloor: null };
      for (let f = n - 1; f >= 1; f--) {
        const own = T.ideas.filter((i) => i.floor === f);
        if (own.length) return { ideas: own, from: [T.name], fromFloor: f, own: true };
      }
      const need = (T.needs || []).map((id) => I.byId[id]).filter(Boolean);
      for (let f = n - 1; f >= 1; f--) {
        const ideas = []; const from = [];
        need.forEach((N) => { const got = N.ideas.filter((i) => i.floor === f); if (got.length) { ideas.push(...got); from.push(N.name); } });
        if (ideas.length) return { ideas, from, fromFloor: f, own: false };
      }
      return { ideas: [], from: [], fromFloor: null };
    },
    /** Up to three ideas, ones not yet secured first, rotating with each try. */
    pick(topicId, n) {
      const src = C.source(topicId, n);
      const s = get();
      const tries = s.tries[`${topicId}:${n}`] || 0;
      const fresh = src.ideas.filter((i) => !s.secure[i.id]);
      const known = src.ideas.filter((i) => s.secure[i.id]);
      const rot = (arr) => { if (!arr.length) return arr; const k = tries % arr.length; return arr.slice(k).concat(arr.slice(0, k)); };
      return rot(fresh).concat(rot(known)).slice(0, 3);
    },
    needed: (count) => Math.ceil((2 * count) / 3),
  };
  B.climb = C;

  /* ---------- the check, in a dialog ---------- */
  const STAMP = '<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="8" y="8" width="80" height="80" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><rect x="17" y="17" width="62" height="62" rx="3" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".7"/><text x="48" y="57" text-anchor="middle" font-family="Shippori Mincho, serif" font-weight="700" font-size="25" fill="currentColor">Open</text></svg>';
  const LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.2" y="7" width="9.6" height="6.6" rx="1.4"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7"/></svg>';
  C.LOCK = LOCK;

  function dialog() {
    let d = document.getElementById('climbDlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'climbDlg'; d.className = 'climb'; d.setAttribute('aria-label', 'The climb'); document.body.appendChild(d); }
    return d;
  }

  /**
   * open(topicId, floor, { onDone(passed) })
   */
  C.open = (topicId, n, opts) => {
    const I = index(); const T = I && I.byId[topicId];
    if (!T) return;
    const o = opts || {};
    const items = C.pick(topicId, n);
    const src = C.source(topicId, n);
    const d = dialog();
    const subj = T.subject;
    const toName = C.floorName(subj, n);
    const fromSubj = src.ideas.length && I.byId[src.ideas[0].topic] ? I.byId[src.ideas[0].topic].subject : subj;
    const fromName = src.fromFloor ? C.floorName(fromSubj, src.fromFloor) : '';
    const need = C.needed(items.length);
    let busy = false, ctl = null;

    if (!items.length) { B.toast('Nothing to check yet on the floor below.'); return; }
    d.className = `climb s-${subj}`;
    d.innerHTML = `<div class="cl-in">
      <button class="cl-x btn quiet small" type="button" data-close aria-label="Close">Close</button>
      <header class="cl-head">
        <div class="kicker">The climb</div>
        <h2>${B.esc(T.name)}: up to ${B.esc(toName)}</h2>
        <p class="lede">${items.length === 1 ? 'One idea' : `${items.length === 2 ? 'Two' : 'Three'} ideas`} from ${B.esc(src.own ? fromName : `${fromName}, ${src.from.join(' and ')}`)}. Say what each one means, in your own words. ${items.length > 1 ? `Get ${['no', 'one', 'two', 'three'][need]} secure, with none missed,` : 'Get it secure'} and this floor opens for good.</p>
      </header>
      <ol class="cl-items">${items.map((i, k) => `<li class="cl-item" data-id="${B.esc(i.id)}">
        <label class="cl-q" for="cl-a${k}">${B.esc(i.name)}</label>
        <div class="cl-row"><textarea class="field" id="cl-a${k}" maxlength="400" rows="3" placeholder="What it means, and why it matters"></textarea><button class="btn small" type="button" data-mic></button></div>
        <div class="cl-fb" hidden></div>
      </li>`).join('')}</ol>
      <div class="cl-foot">
        <p class="small cl-status" aria-live="polite">Write from memory first. Looking it up defeats the point.</p>
        <div class="row"><button class="btn primary subj" type="button" data-check>Check</button></div>
      </div>
    </div>`;

    const $ = (s) => d.querySelector(s);
    const status = $('.cl-status');
    d.querySelectorAll('.cl-item').forEach((li) => {
      const ta = li.querySelector('textarea');
      let base = '';
      B.mic(li.querySelector('[data-mic]'), { onPartial: (t) => { ta.value = (base + ' ' + t).trim(); }, onFinal: (t) => { base = (base + ' ' + t).trim(); ta.value = base; } });
      ta.addEventListener('input', () => { base = ta.value; });
    });

    const close = () => { if (ctl) ctl.abort(); if (d.open) d.close(); };
    d.onclick = (ev) => {
      if (ev.target === d) close();
      if (ev.target.closest('[data-close]')) close();
    };
    d.onclose = () => { if (ctl) ctl.abort(); };

    const answers = () => items.map((i, k) => ({ i, a: d.querySelector(`#cl-a${k}`).value.trim() }));

    async function check() {
      if (busy) return;
      const A = answers();
      if (A.every((x) => !x.a)) { status.textContent = 'Have a go at each one first, even a rough sentence.'; return; }
      busy = true;
      const btn = $('[data-check]'); btn.disabled = true; btn.textContent = 'Checking';
      d.querySelectorAll('textarea').forEach((t) => { t.readOnly = true; });
      const eng = await B.ai.engine();
      if (!eng) { selfMark(A, 'Offline: no Coach is connected, so you mark yourself against the reference.'); busy = false; return; }
      status.textContent = 'The Coach is reading your answers.';
      ctl = new AbortController();
      const ref = A.map((x, k) => `${k + 1}. id: ${x.i.id}\nIdea: ${x.i.name}\nReference meaning: ${x.i.note}\nStudent wrote: ${x.a || '(blank)'}`).join('\n\n');
      const system = `${B.VOICE}\n\nYou are checking recall before the student moves up a level in ${T.name}. For each idea, compare what the student wrote with the reference meaning. Mark "secure" when the core meaning is right and the key term is used correctly; paraphrase is fine and extra detail is not needed. Mark "close" when it is partly right or too vague to count. Mark "not_yet" when it is wrong, missing or blank. For each, write one sentence in the Coach voice: name what is right, then the precise gap, without quoting the reference. No question marks needed here. Return JSON only: {"items":[{"id":"...","verdict":"secure|close|not_yet","say":"..."}]}`;
      try {
        const res = await B.ai.ask({ system, prompt: ref, json: true, maxTokens: 600, temperature: 0.2, signal: ctl.signal });
        const list = (res && (res.items || res)) || [];
        const by = {}; (Array.isArray(list) ? list : []).forEach((r) => { if (r && r.id) by[r.id] = r; });
        const marks = A.map((x) => {
          const r = by[x.i.id];
          const v = !x.a ? 'not_yet' : r && ['secure', 'close', 'not_yet'].includes(r.verdict) ? r.verdict : 'close';
          return { id: x.i.id, v, say: B.undash(r && r.say ? r.say : (x.a ? '' : 'Nothing written yet.')) };
        });
        if (A.some((x) => x.a) && !Object.keys(by).length) throw Object.assign(new Error('The Coach reply was not readable.'), { code: 'error' });
        finish(marks, `Marked by the Coach, live on ${eng === 'claude' ? 'Claude' : 'Gemini'}. A coaching check, not an examiner's mark.`);
      } catch (e) {
        if (e && e.code === 'cancelled') return;
        selfMark(A, `${B.errCopy(e)} You can mark yourself against the reference instead.`);
      } finally { busy = false; ctl = null; }
    }

    function refBlock(i) { return `<details class="cl-ref"><summary>Compare with the reference</summary><p>${B.esc(i.note)}</p></details>`; }

    function selfMark(A, note) {
      status.textContent = note;
      const btn = $('[data-check]'); btn.hidden = true;
      d.querySelectorAll('.cl-item').forEach((li, k) => {
        const fb = li.querySelector('.cl-fb');
        fb.hidden = false;
        fb.innerHTML = `<p class="cl-refp"><span>Reference</span>${B.esc(A[k].i.note)}</p>
          <div class="seg cl-self" role="group" aria-label="How close were you?">
            <button type="button" data-v="secure">Had it</button><button type="button" data-v="close">Partly</button><button type="button" data-v="not_yet">Missed it</button>
          </div>`;
        fb.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
          fb.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          li.dataset.v = b.dataset.v;
          if (d.querySelectorAll('.cl-item[data-v]').length === items.length) {
            const marks = [...d.querySelectorAll('.cl-item')].map((x) => ({ id: x.dataset.id, v: x.dataset.v, say: '' }));
            finish(marks, 'You marked these yourself, against the reference.', true);
          }
        }));
      });
    }

    function finish(marks, note, self) {
      const s = get();
      const key = `${topicId}:${n}`;
      const secure = marks.filter((m) => m.v === 'secure').length;
      const missed = marks.filter((m) => m.v === 'not_yet').length;
      const pass = missed === 0 && secure >= need;
      const now = new Date().toISOString();
      marks.forEach((m) => { if (m.v === 'secure') s.secure[m.id] = now; });
      s.tries[key] = (s.tries[key] || 0) + 1;
      if (pass) s.open[key] = now;
      S.set('secure', s.secure); S.set('tries', s.tries); if (pass) S.set('open', s.open);
      const log = S.get('log', []); log.push({ t: topicId, f: n, at: now, pass, secure, of: marks.length, self: !!self }); S.set('log', log.slice(-60));

      const WORD = { secure: 'Secure', close: 'Close', not_yet: 'Not yet' };
      d.querySelectorAll('.cl-item').forEach((li) => {
        const m = marks.find((x) => x.id === li.dataset.id); if (!m) return;
        li.classList.add(`v-${m.v}`);
        const fb = li.querySelector('.cl-fb');
        if (!self) {
          fb.hidden = false;
          fb.innerHTML = `<p class="cl-verdict"><b>${WORD[m.v]}</b>${m.say ? ` ${B.esc(m.say)}` : ''}</p>${refBlock(items.find((i) => i.id === m.id))}`;
        } else {
          fb.querySelectorAll('[data-v]').forEach((b) => { b.disabled = true; });
        }
      });
      $('[data-check]').hidden = true;
      const foot = $('.cl-foot');
      if (pass) {
        foot.innerHTML = `<div class="cl-pass"><span class="cl-stamp">${STAMP}</span><div><h3>${B.esc(toName)} is open</h3><p class="small">${B.esc(T.name)}, ${B.esc(toName)}. It stays open. ${B.esc(note)}</p></div></div>
          <div class="row"><button class="btn primary subj" type="button" data-close>Go up</button></div>`;
        foot.scrollIntoView({ block: 'end', behavior: B.reducedMotion() ? 'auto' : 'smooth' });
        if (!B.reducedMotion()) requestAnimationFrame(() => foot.querySelector('.cl-stamp').classList.add('in'));
        fire();
      } else {
        const short = need - secure;
        foot.innerHTML = `<p class="cl-notyet"><b>Not yet.</b> ${missed ? `${missed === 1 ? 'One idea needs' : `${missed} ideas need`} another look first.` : `${short === 1 ? 'One more secure answer' : `${short} more secure answers`} would open it.`} It often lands better after a short break and a second read of the floor below.</p>
          <p class="small">${B.esc(note)}</p>
          <div class="row"><button class="btn quiet" type="button" data-close>Close</button><button class="btn subj" type="button" data-again>Try again</button></div>`;
        foot.scrollIntoView({ block: 'end' });
        foot.querySelector('[data-again]').addEventListener('click', () => C.open(topicId, n, o));
      }
      if (typeof o.onDone === 'function') { const once = () => { d.removeEventListener('close', once); o.onDone(pass); }; d.addEventListener('close', once); }
    }

    $('[data-check]').addEventListener('click', check);
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
    const first = d.querySelector('textarea'); if (first) first.focus();
  };
})();
