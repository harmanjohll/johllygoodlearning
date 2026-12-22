/* =========================================================
   Secondary Studio: the lesson player
   A lesson is a short run of screens. Each screen holds one
   idea, one thing to do and one question, with feedback at
   once. Topic files register content with Studio.topic() and
   custom interactives with Studio.widget(). See AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;

  S.TOPICS = {};
  S.widgets = {};
  /** Register a topic's content. See AUTHORING.md for the shape. */
  S.topic = (t) => { S.TOPICS[t.id] = t; };
  /** Register a custom interactive: factory(host, cfg, ctx) -> { ready(), check(), reveal(), retry(), destroy() } */
  // A second widget under a name already taken would silently replace the first, so say so loudly.
  S.widget = (name, factory) => { if (S.widgets[name]) console.error(`Studio: two widgets are named ${name}`); S.widgets[name] = factory; };

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  S.el = el;
  /** Add a block of CSS once. Widget files use this so each stays in one file. */
  S.css = (id, text) => { if (document.getElementById('css-' + id)) return; const st = document.createElement('style'); st.id = 'css-' + id; st.textContent = text; document.head.appendChild(st); };
  const paras = (t) => (Array.isArray(t) ? t : [t]).map((p) => `<p>${p}</p>`).join('');
  /** Same shuffle every time for the same list, so a screen does not change under the student. */
  function shuffled(list, seed) {
    const a = list.map((v, i) => [v, i]);
    let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length > 1 && a.every(([, i], k) => i === k)) a.push(a.shift());
    return a;
  }
  S.shuffled = shuffled;

  /**
   * The order a marked question's options are shown in, as indices into sc.options.
   * Written options tend to put the right answer first, so a marked choice or multi is
   * shuffled, the same way every time for the same question. Options that are all numbers
   * with one unit are put in order instead, single letters keep theirs, and an option that
   * refers to the others (Both, Neither, It cannot be told) stays last. Predictions, verdicts,
   * choices built from his own readings, and screens with keepOrder keep the written order.
   * Buttons carry data-i, the written index, which is what answer, answers and wrong use.
   */
  const plainOpt = (o) => String(o).replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0|\u202f|\u2009/g, ' ').trim();
  const LAST = /^(both|neither|all of|none of|it cannot|cannot|they are (all )?the same|the same|no difference)\b/i;
  /** An option that answers by referring to the others: short, or a word and a colon ("Neither: ..."). */
  const refersBack = (t) => LAST.test(t) && (t.length <= 40 || /^\w+:/.test(t));
  function optOrder(sc) {
    const idx = (sc.options || []).map((_, i) => i);
    const marked = sc.answer != null || sc.answers != null;
    if (!marked || sc.keepOrder || ['predict', 'verdict', 'pick'].includes(sc.type) || idx.length < 2) return idx;
    const txt = sc.options.map(plainOpt);
    if (txt.every((t) => t.length <= 2)) return idx;
    const num = (t) => { const m = t.replace(/−/g, '-').match(/^(-?\d[\d ]*(?:\.\d+)?)\s*([^\s\d]{0,6})$/); return m ? { v: parseFloat(m[1].replace(/ /g, '')), u: m[2] } : null; };
    const ns = txt.map(num);
    if (ns.every(Boolean) && new Set(ns.map((n) => n.u)).size === 1) return idx.sort((a, b) => ns[a].v - ns[b].v || a - b);
    const last = idx.filter((i) => refersBack(txt[i])), rest = idx.filter((i) => !refersBack(txt[i]));
    return [...shuffled(rest, plainOpt(sc.ask || '') + '|' + plainOpt(Array.isArray(sc.text) ? sc.text.join(' ') : sc.text || '')).map(([v]) => v), ...last];
  }
  S.optOrder = optOrder;

  /* ---------- progress ---------- */
  const P = {
    key: (t, l) => `${t}/${l}`,
    get: (t, l) => S.store.get('lessons', P.key(t, l), null),
    done: (t, l) => !!(P.get(t, l) && P.get(t, l).done),
    /** Index of the first lesson not yet done, or -1 when every lesson is done. */
    nextIndex(topic) { return topic.lessons.findIndex((l) => !P.done(topic.id, l.id)); },
    count(topic) { return topic.lessons.filter((l) => P.done(topic.id, l.id)).length; },
    /** Open when the one before it is done, or it is itself: he may have shown he knew it out of turn (app/check.js). */
    isOpen(topic, i) { return S.store.get('me', 'openAll', false) || i === 0 || P.done(topic.id, topic.lessons[i - 1].id) || P.done(topic.id, topic.lessons[i].id); },
    /** A date as YYYY-MM-DD in local time, so a day starts at his midnight, not at midnight in Greenwich. */
    iso: (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10),
    today: () => P.iso(new Date()),
    /** Note that some work happened today, and roughly how long. */
    effort(ms, subject) {
      const d = P.today(), add = Math.min(ms, 180000) / 60000, days = S.store.get('effort', 'days', {});
      days[d] = Math.round(((days[d] || 0) + add) * 10) / 10;
      S.store.set('effort', 'days', days);
      if (!subject || !S.cat || !S.cat.subject(subject)) return;
      const by = S.store.get('effort', 'subj', {}), t = by[d] || (by[d] = {}); // the same minutes, by subject (app/record.js)
      t[subject] = Math.round(((t[subject] || 0) + add) * 100) / 100;
      S.store.set('effort', 'subj', by);
    },
  };
  S.progress = P;

  /* ---------- figures ---------- */
  function mountFig(host, fig, ctx) {
    if (!fig) return null;
    if (typeof fig === 'string') { host.innerHTML = fig; return null; }
    const box = el('div', 'figbox'); host.appendChild(box);
    let c = null;
    const f = S.widgets[fig.type];
    if (f) { try { c = f(box, fig, Object.assign({}, ctx, { figure: true, changed() {} })); } catch (e) { box.textContent = 'This figure could not be drawn.'; console.error(e); } }
    else box.textContent = `Missing figure: ${fig.type}`;
    if (fig.cap) host.appendChild(el('div', 'fig-cap', fig.cap));
    return c;
  }
  S.mountFig = mountFig;

  /**
   * A guess (guess: true on a choice or multi screen): asked before the idea is taught, so that he thinks first and the answer
   * lands on a question he already holds. Any answer is accepted and nothing is marked; the right one is shown at once, with
   * the reason (the pretesting effect works only when the answer follows straight away). In an investigation, guess: 'later'
   * keeps the answer back, for his own readings to give a screen or two on.
   */
  function guessed(sc, right, answer) {
    const why = typeof sc.why === 'function' ? '' : sc.why || '';
    return { neutral: true, head: right ? 'A good guess.' : 'A guess, so not marked.', msg: `${right ? '' : `The answer: ${answer}. `}${why}` };
  }

  /* ---------- the built in question types ---------- */
  const TYPES = {
    say() { return { ready: () => true }; },

    choice(host, sc, ctx) {
      const right = typeof sc.answer === 'function' ? sc.answer(ctx.lab) : sc.answer; // a function when his own readings decide
      let sel = null;
      if (sc.guess) host.appendChild(el('div', 'small', 'Your best guess. It is not marked.'));
      const box = el('div', `q-opts${sc.cols ? ' cols' : ''}`);
      box.setAttribute('role', 'radiogroup');
      const btns = [];
      optOrder(sc).forEach((i) => {
        const b = el('button', 'q-opt', `<span class="mk"></span><span>${sc.options[i]}</span>`);
        b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { sel = i; btns.forEach((x, k) => { x.setAttribute('aria-pressed', String(k === i)); x.classList.remove('wrong'); }); ctx.changed(); });
        btns[i] = b; box.appendChild(b);
      });
      host.appendChild(box);
      return {
        ready: () => sel != null,
        check() {
          if (sc.guess === 'later') return { neutral: true, head: 'Your guess is noted.', msg: sc.why || '' };
          if (sc.guess) { btns[right].classList.add('right'); return guessed(sc, sel === right, sc.options[right]); }
          const ok = sel === right; btns[sel].classList.add(ok ? 'right' : 'wrong'); return { ok, msg: !ok && sc.wrong ? sc.wrong[sel] : '' };
        },
        retry() { btns.forEach((x) => { x.classList.remove('wrong'); x.setAttribute('aria-pressed', 'false'); }); sel = null; },
        reveal() { btns.forEach((x, k) => { x.classList.toggle('right', k === right); x.setAttribute('aria-pressed', 'false'); }); },
      };
    },

    multi(host, sc, ctx) {
      const sel = new Set();
      host.appendChild(el('div', 'small', sc.guess ? 'Your best guess: choose every one you think fits. It is not marked.' : 'Choose every one that fits.'));
      const box = el('div', 'q-opts q-multi');
      const btns = [];
      optOrder(sc).forEach((i) => {
        const b = el('button', 'q-opt', `<span class="mk"></span><span>${sc.options[i]}</span>`);
        b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { sel.has(i) ? sel.delete(i) : sel.add(i); b.setAttribute('aria-pressed', String(sel.has(i))); b.classList.remove('wrong'); ctx.changed(); });
        btns[i] = b; box.appendChild(b);
      });
      host.appendChild(box);
      const want = new Set(sc.answers);
      return {
        ready: () => sel.size > 0,
        check() {
          const ok = sel.size === want.size && [...sel].every((i) => want.has(i));
          if (sc.guess) { btns.forEach((x, k) => x.classList.toggle('right', want.has(k))); return guessed(sc, ok, sc.answers.map((k) => sc.options[k]).join('; ')); }
          if (ok) btns.forEach((x, k) => x.classList.toggle('right', want.has(k)));
          const extra = [...sel].some((i) => !want.has(i));
          return { ok, msg: ok ? '' : extra ? 'At least one of your choices does not fit.' : 'Everything you chose fits, but there is more.' };
        },
        retry() {},
        reveal() { btns.forEach((x, k) => { x.classList.toggle('right', want.has(k)); x.setAttribute('aria-pressed', 'false'); }); },
      };
    },

    number(host, sc, ctx) {
      const want = () => (typeof sc.answer === 'function' ? sc.answer(ctx.lab || {}) : sc.answer);
      const box = el('div', 'q-num', `<input class="field" type="text" inputmode="${sc.negative ? 'text' : 'decimal'}" autocomplete="off" aria-label="Your answer">${sc.unit ? `<span>${sc.unit}</span>` : ''}`);
      const inp = box.querySelector('input');
      inp.addEventListener('input', () => { box.classList.remove('wrong'); ctx.changed(); });
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); ctx.submit(); } });
      host.appendChild(box);
      const parse = (v) => { const t = v.replace(/\s/g, '').replace('−', '-').replace(',', ''); const f = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); return f ? +f[1] / +f[2] : (t === '' ? NaN : Number(t)); };
      return {
        ready: () => inp.value.trim() !== '',
        check() { const v = parse(inp.value); const tol = typeof sc.tol === 'function' ? sc.tol(ctx.lab || {}) : sc.tol || 0; const ok = Number.isFinite(v) && Math.abs(v - want()) <= tol + 1e-9; box.classList.add(ok ? 'right' : 'wrong'); const slip = ok ? null : (sc.slips || []).find((x) => Math.abs(v - x.v) <= (x.tol || 0) + 1e-9); return { ok, msg: Number.isFinite(v) ? '' : 'Type a number.', note: slip ? slip.say : '', part: slip ? slip.marks || 0 : 0 }; },
        retry() { box.classList.remove('wrong'); inp.focus(); },
        reveal() { inp.value = String(want()).replace('-', '−'); box.classList.remove('wrong'); box.classList.add('right'); },
        lock(on) { inp.readOnly = on; },
      };
    },

    /* A sentence or expression with gaps, filled from a bank of chips. */
    fill(host, sc, ctx) {
      const n = sc.answers.length;
      const slots = new Array(n).fill(null); // index into bank
      const tpl = el('div', `q-fill${sc.mathy ? ' mathy' : ''}`, sc.template.replace(/\{(\d+)\}/g, (_, k) => `<button type="button" class="q-slot" data-k="${k}" aria-label="Gap ${+k + 1}"></button>`));
      const bank = el('div', 'q-bank');
      const order = sc.keepOrder ? sc.bank.map((v, i) => [v, i]) : shuffled(sc.bank, sc.template);
      order.forEach(([v, i]) => { const c = el('button', `q-chip${sc.mathy ? ' mathy' : ''}`, v); c.type = 'button'; c.dataset.i = i; bank.appendChild(c); });
      host.appendChild(tpl); host.appendChild(bank);
      const slotEls = [...tpl.querySelectorAll('.q-slot')].sort((a, b) => a.dataset.k - b.dataset.k);
      let cur = 0;
      const paint = () => {
        slotEls.forEach((s, k) => { s.innerHTML = slots[k] == null ? '' : sc.bank[slots[k]]; s.classList.toggle('filled', slots[k] != null); s.classList.toggle('cur', k === cur && slots[k] == null); s.classList.remove('right', 'wrong'); });
        [...bank.children].forEach((c) => c.classList.toggle('used', !sc.reuse && slots.includes(+c.dataset.i)));
      };
      const nextEmpty = () => { const k = slots.findIndex((v) => v == null); cur = k === -1 ? n : k; };
      bank.addEventListener('click', (ev) => { const c = ev.target.closest('.q-chip'); if (!c || cur >= n) return; slots[cur] = +c.dataset.i; nextEmpty(); paint(); ctx.changed(); });
      tpl.addEventListener('click', (ev) => { const s = ev.target.closest('.q-slot'); if (!s) return; const k = +s.dataset.k; slots[k] = null; cur = k; paint(); ctx.changed(); });
      paint();
      const val = (k) => (slots[k] == null ? null : String(sc.bank[slots[k]]));
      const fits = (k, v) => (Array.isArray(sc.answers[k]) ? sc.answers[k] : [sc.answers[k]]).map(String).includes(v);
      return {
        ready: () => slots.every((v) => v != null),
        check() {
          let good;
          if (sc.unordered) {
            const want = sc.answers.map(String).sort().join('|'); const got = slots.map((_, k) => val(k)).sort().join('|');
            good = slots.map(() => want === got);
          } else good = slots.map((_, k) => fits(k, val(k)));
          slotEls.forEach((s, k) => s.classList.add(good[k] ? 'right' : 'wrong'));
          return { ok: good.every(Boolean) };
        },
        retry() { slotEls.forEach((s, k) => { if (s.classList.contains('wrong')) slots[k] = null; }); nextEmpty(); paint(); },
        reveal() { sc.answers.forEach((a, k) => { const want = String(Array.isArray(a) ? a[0] : a); slots[k] = sc.bank.findIndex((b, i) => String(b) === want && (sc.reuse || !slots.slice(0, k).includes(i))); }); cur = n; paint(); slotEls.forEach((s) => s.classList.add('right')); },
      };
    },

    /* Put the steps in order by tapping them one at a time. */
    order(host, sc, ctx) {
      const box = el('div', 'q-order');
      const seq = el('div', 'q-seq'); const pool = el('div', 'q-pool');
      box.appendChild(seq); box.appendChild(pool); host.appendChild(box);
      shuffled(sc.items, sc.items.join('')).forEach(([v, i]) => { const b = el('button', 'q-pick', `<span>${v}</span>`); b.type = 'button'; b.dataset.i = i; pool.appendChild(b); });
      const renum = () => [...seq.children].forEach((b, k) => { b.dataset.n = k + 1; b.classList.remove('right', 'wrong'); });
      box.addEventListener('click', (ev) => { const b = ev.target.closest('.q-pick'); if (!b) return; (b.parentNode === pool ? seq : pool).appendChild(b); renum(); ctx.changed(); });
      return {
        ready: () => pool.children.length === 0,
        check() { let ok = true; [...seq.children].forEach((b, k) => { const good = +b.dataset.i === k; b.classList.add(good ? 'right' : 'wrong'); if (!good) ok = false; }); return { ok }; },
        retry() { [...seq.children].forEach((b) => { if (b.classList.contains('wrong')) pool.appendChild(b); }); renum(); },
        reveal() { [...seq.children, ...pool.children].sort((a, b) => a.dataset.i - b.dataset.i).forEach((b) => seq.appendChild(b)); renum(); [...seq.children].forEach((b) => b.classList.add('right')); },
      };
    },

    /* Put each item in the right group. */
    sort(host, sc, ctx) {
      const pick = new Array(sc.items.length).fill(null);
      // long bin names leave too little room for the item beside them on a phone, so the row stacks;
      // four bins sit two by two
      const box = el('div', 'q-sort' + (sc.bins.join('').length > 22 ? ' stack' : '') + (sc.bins.length > 3 ? ' four' : ''));
      const rows = shuffled(sc.items, sc.bins.join('')).map(([it, i]) => {
        const r = el('div', 'q-sortrow', `<span>${it[0]}</span><div class="seg" role="group">${sc.bins.map((b, k) => `<button type="button" data-b="${k}" aria-pressed="false">${b}</button>`).join('')}</div>`);
        r.dataset.i = i;
        r.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b) return; pick[i] = +b.dataset.b; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); r.classList.remove('right', 'wrong'); ctx.changed(); });
        box.appendChild(r); return r;
      });
      host.appendChild(box);
      return {
        ready: () => pick.every((v) => v != null),
        check() { let ok = true; rows.forEach((r) => { const i = +r.dataset.i; const good = pick[i] === sc.items[i][1]; r.classList.add(good ? 'right' : 'wrong'); if (!good) ok = false; }); return { ok }; },
        retry() { rows.forEach((r) => { if (r.classList.contains('wrong')) { r.classList.remove('wrong'); pick[+r.dataset.i] = null; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', 'false')); } }); },
        reveal() { rows.forEach((r) => { const i = +r.dataset.i; pick[i] = sc.items[i][1]; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.b === pick[i]))); r.classList.remove('wrong'); r.classList.add('right'); }); },
      };
    },

    /* A custom interactive that marks itself. */
    widget(host, sc, ctx) {
      const f = S.widgets[sc.widget.type];
      if (!f) { host.textContent = `Missing interactive: ${sc.widget.type}`; return { ready: () => true, check: () => ({ ok: true }) }; }
      const box = el('div', 'figbox'); host.appendChild(box);
      return f(box, sc.widget, ctx) || { ready: () => true, check: () => ({ ok: true }) };
    },
  };
  S.screenTypes = TYPES;

  const X_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
  const STAMP = '<svg viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M42 6c20 0 36 15 36 36S63 78 42 78 6 63 6 42 21 6 42 6z" stroke-width="3"/><path d="M42 13c16 0 29 13 29 29S58 71 42 71 13 58 13 42s13-29 29-29z" stroke-width="1.2" opacity=".6"/><path d="M27 43l10 10 20-23" stroke-width="5"/></svg>';
  const isQuestion = (sc) => sc.type && sc.type !== 'say';
  /** Open screens (a prediction, a note in the lab book) and guesses take an answer but are never marked. */
  const isMarked = (sc) => isQuestion(sc) && !sc.open && !sc.guess;

  /**
   * Run a list of screens full screen.
   * play(view, { subject, title, screens, mode:'lesson'|'quiz', start, onStep(i), onMark(ok, i, answer), onNote(answer, i), enough(result), onExit(), onDone(result, endHost) })
   * enough: asked after each answer; when it says yes, the round ends there instead of going on.
   */
  S.play = (view, o) => {
    const quiz = o.mode === 'quiz';
    document.body.classList.add('in-lesson');
    const root = el('div', `ls s-${o.subject}`);
    root.innerHTML = `<div class="ls-top"><button class="ls-x" type="button" aria-label="Leave">${X_SVG}</button><div class="ls-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${o.screens.length}"></div><div class="ls-count"></div></div>
      <div class="ls-body"></div>
      <div class="ls-foot"><div class="ls-foot-in"><div class="ls-fbwrap" aria-live="polite"></div><div class="ls-acts"></div></div></div>`;
    view.innerHTML = ''; view.appendChild(root);
    const bar = root.querySelector('.ls-bar'), body = root.querySelector('.ls-body'), fbw = root.querySelector('.ls-fbwrap'), acts = root.querySelector('.ls-acts'), count = root.querySelector('.ls-count');
    bar.innerHTML = o.screens.map(() => '<i></i>').join('');
    const res = { first: 0, questions: o.screens.filter(isMarked).length, tries: 0, missed: [] };
    let i = Math.min(Math.max(0, o.start || 0), o.screens.length - 1), ctl = null, state = 'answering', tries = 0, t0 = Date.now(), ended = false, figCtl = null;

    const leave = () => { cleanup(); if (o.onExit) o.onExit(); };
    root.querySelector('.ls-x').addEventListener('click', leave);
    const onKey = (ev) => {
      if (ev.key !== 'Enter' || ev.target.tagName === 'TEXTAREA' || ev.target.closest('.q-opt,.q-chip,.q-slot,.q-pick,[data-b]')) return;
      const b = acts.querySelector('.btn.main:not(:disabled)'); if (b) { ev.preventDefault(); b.click(); }
    };
    document.addEventListener('keydown', onKey);
    function cleanup() {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('in-lesson');
      [ctl, figCtl].forEach((c) => { if (c && c.destroy) { try { c.destroy(); } catch (_) {} } });
    }

    const ctx = Object.assign({ subject: o.subject, quiz, lab: o.lab || {}, changed: () => { if (state === 'answering') foot(); }, submit: () => { const b = acts.querySelector('.btn.main:not(:disabled)'); if (b) b.click(); } }, o.ctx || {});
    /** Screen text may be worked out from the lab state: a field can be a function of ctx.lab. */
    const val = (v) => (typeof v === 'function' ? v(ctx.lab, ctx) : v);
    const btn = (label, cls, fn, disabled) => { const b = el('button', `btn big ${cls}`, label); b.type = 'button'; b.disabled = !!disabled; b.addEventListener('click', fn); return b; };

    /** Nothing more to ask: this is the last screen, or the round has seen enough. */
    const last = () => i >= o.screens.length - 1 || !!(o.enough && o.enough(res));
    function foot(fb) {
      const sc = o.screens[i];
      acts.innerHTML = '';
      if (fb !== undefined) { fbw.innerHTML = ''; if (fb) fbw.appendChild(fb); }
      if (state === 'answering') {
        if (!isQuestion(sc)) acts.appendChild(btn('Continue', 'subj main', next));
        else acts.appendChild(btn(sc.btn || 'Check', 'subj main', check, !(ctl && ctl.ready())));
      } else if (state === 'wrong') {
        if (tries >= 2) acts.appendChild(btn('Show me', 'quiet', reveal));
        acts.appendChild(btn('Try again', 'subj main', retry));
      } else acts.appendChild(btn(last() ? 'Finish' : 'Continue', 'subj main', next));
    }
    const fbBox = (kind, head, text) => el('div', `ls-fb ${kind}`, `<b>${head}</b>${text ? `<span>${text}</span>` : ''}`);
    const lock = (on) => { const c = body.querySelector('.ls-ctl'); if (c) c.classList.toggle('locked', on); if (ctl && ctl.lock) ctl.lock(on); };

    function check() {
      const sc = o.screens[i];
      let r; try { r = ctl.check() || { ok: false }; } catch (e) { console.error(e); r = { ok: true }; }
      if (r.neutral) { // an open screen: nothing to mark, the answer is noted
        state = 'correct'; lock(true); if (o.onNote) o.onNote(r, i);
        foot(fbBox('info', r.head || 'Noted.', r.msg || val(sc.why) || ''));
        return;
      }
      tries++; res.tries++;
      if (tries === 1 && o.onMark) o.onMark(!!r.ok, i, r);
      if (r.ok) {
        if (tries === 1) res.first++;
        state = 'correct'; lock(true);
        foot(fbBox('ok', 'Correct.', r.why || val(sc.why) || ''));
      } else if (quiz) {
        res.missed.push(i); state = 'revealed'; lock(true);
        if (ctl.reveal) ctl.reveal();
        foot(fbBox('no', r.part ? `Not this time, but ${r.part === 1 ? 'one mark' : `${r.part} marks`} for the method.` : 'Not this time.', [r.note, val(sc.why) || r.msg].filter(Boolean).join(' ')));
      } else {
        if (tries === 1) res.missed.push(i);
        state = 'wrong'; lock(true);
        foot(fbBox('no', 'Not yet.', r.msg || val(tries === 1 ? sc.hint : sc.hint2 || sc.hint) || 'Look again at what the question is asking.'));
      }
      const cEl = body.querySelector('.ls-ctl'); if (cEl && cEl.scrollIntoView) requestAnimationFrame(() => cEl.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' }));
    }
    function retry() { state = 'answering'; lock(false); if (ctl.retry) ctl.retry(); foot(null); }
    function reveal() { state = 'revealed'; lock(true); if (ctl.reveal) ctl.reveal(); foot(fbBox('info', 'Here is how it works.', val(o.screens[i].why) || '')); }

    function next() {
      P.effort(Date.now() - t0, ctx.subject); t0 = Date.now();
      if (last()) return finish();
      i++; show();
    }

    function show() {
      const sc = o.screens[i];
      [ctl, figCtl].forEach((c) => { if (c && c.destroy) { try { c.destroy(); } catch (_) {} } });
      state = 'answering'; tries = 0; ctl = null; figCtl = null;
      [...bar.children].forEach((b, k) => { b.className = k < i ? 'done' : k === i ? 'cur' : ''; });
      bar.setAttribute('aria-valuenow', i); count.textContent = `${i + 1} / ${o.screens.length}`;
      body.innerHTML = '';
      const s = el('div', 'ls-screen enter');
      if (sc.subject && sc.subject !== ctx.subject) { root.classList.remove(`s-${ctx.subject}`); root.classList.add(`s-${sc.subject}`); ctx.subject = sc.subject; } // a mix across subjects
      const title = val(sc.title), text = val(sc.text), fig = val(sc.fig), ask = val(sc.ask);
      if (title) s.appendChild(el('div', 'ls-title', title));
      if (text) s.appendChild(el('div', 'ls-text', paras(text)));
      if (sc.above) s.insertAdjacentHTML('beforeend', sc.above); // HTML above and below the figure, used by paper.js; `after` belongs to the open screens and shows only once answered
      if (fig) { const f = el('div', 'ls-fig'); s.appendChild(f); figCtl = mountFig(f, fig, ctx); }
      if (sc.below) s.insertAdjacentHTML('beforeend', sc.below);
      if (ask) s.appendChild(el('div', 'ls-ask', ask));
      const c = el('div', 'ls-ctl'); s.appendChild(c);
      body.appendChild(s); body.scrollTop = 0;
      try { ctl = (TYPES[sc.type] || TYPES.say)(c, sc, ctx); } catch (e) { console.error(e); c.textContent = 'This screen could not be drawn.'; ctl = { ready: () => true, check: () => ({ ok: true }) }; }
      foot(null);
      S._now = { ctl, sc, changed: ctx.changed, lab: ctx.lab }; // a handle for tests only
      if (o.onStep) o.onStep(i);
    }

    function finish() {
      if (ended) return; ended = true;
      [...bar.children].forEach((b) => { b.className = 'done'; });
      count.textContent = '';
      body.innerHTML = ''; fbw.innerHTML = ''; acts.innerHTML = '';
      const s = el('div', 'ls-screen ls-end enter');
      body.appendChild(s); body.scrollTop = 0;
      if (o.onDone) o.onDone(res, { screen: s, acts, btn, leave, stamp: `<div class="stamp${S.reducedMotion() ? '' : ' in'}">${STAMP}</div>` });
    }

    show();
    return cleanup;
  };

  /**
   * A box for saying an idea back in your own words. The Coach replies when an AI is
   * available; otherwise the reference is shown and the student judges for themself.
   * sayBack(host, { prompt, ref, context, subject, onDone(secure:boolean) })
   */
  S.sayBack = (host, o) => {
    const id = 'sb' + Math.random().toString(36).slice(2, 7);
    host.innerHTML = `<label class="lab" for="${id}">${o.prompt}</label>
      <div class="row sb-in"><textarea class="field" id="${id}" maxlength="500" placeholder="One or two sentences, in your own words."></textarea><button class="btn mic" type="button" hidden></button></div>
      <div class="row"><button class="btn small subj" type="button" data-go disabled>Check it</button></div>
      <div class="sb-out"></div>`;
    const ta = host.querySelector('textarea'), go = host.querySelector('[data-go]'), out = host.querySelector('.sb-out');
    ta.addEventListener('input', () => { go.disabled = ta.value.trim().length < 8; });
    S.mic(host.querySelector('.mic'), { onFinal: (t) => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + t.trim(); go.disabled = ta.value.trim().length < 8; } });
    go.addEventListener('click', async () => {
      go.disabled = true;
      const eng = await S.ai.engine();
      const selfMark = (note) => {
        out.innerHTML = `${note ? `<p class="small">${S.esc(note)}</p>` : ''}<div class="ref"><span>Compare with this</span>${o.ref}</div><div class="row" style="margin-top:10px"><span class="small">How close were you?</span><div class="seg"><button type="button" data-s="1">Had it</button><button type="button" data-s="0">Not quite</button></div></div>`;
        out.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { out.querySelectorAll('[data-s]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); if (o.onDone) o.onDone(b.dataset.s === '1'); }));
      };
      if (!eng) { selfMark(''); go.disabled = false; return; }
      out.innerHTML = '<div class="sb-coach"></div>';
      try {
        const r = await S.ai.ask({
          json: true, temperature: 0.3, maxTokens: 400,
          system: S.VOICE + '\n\nYou are checking whether a student can say one idea back in their own words. ' + (o.context || ''),
          prompt: `The idea, as the studio states it: "${String(o.ref).replace(/<[^>]+>/g, '')}"\n\nThe student was asked: "${String(o.prompt).replace(/<[^>]+>/g, '')}"\nThe student wrote: "${ta.value.trim().slice(0, 500)}"\n\nReturn JSON: {"verdict":"secure" or "close" or "not_yet","say":"two or three sentences in the Coach voice: name what is precise in the answer; if something essential is missing or vague, ask one question that points at it without giving the answer"}. Use "secure" only when the essential idea is all there and nothing is wrong.`,
        });
        const say = S.undash((r && r.say) || '');
        const blk = S.coachBlock(out.querySelector('.sb-coach'), 'Coach'); blk.who.textContent = eng === 'claude' ? 'live, Claude' : 'live, Gemini';
        blk.say(say || 'Read your sentence again against the idea above.');
        if (o.onDone) o.onDone(r && r.verdict === 'secure');
        if (r && r.verdict !== 'secure') go.textContent = 'Check again';
      } catch (e) { selfMark(S.errCopy(e)); }
      go.disabled = false;
    });
  };
})();
