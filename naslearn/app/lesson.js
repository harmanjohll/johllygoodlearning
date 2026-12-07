/* =========================================================
   NasLearn: the lesson player
   The Secondary Studio player, for a Primary 2 child. A lesson
   is a short run of screens: one idea, one thing to do and one
   question each, with feedback at once. Every screen can be
   read aloud. A wrong answer gets a hint and another try;
   fixing it yourself counts for a star. See AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;

  S.TOPICS = {};
  S.widgets = {};
  S.topic = (t) => { S.TOPICS[t.id] = t; };
  S.widget = (name, factory) => { S.widgets[name] = factory; };

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  S.el = el;
  S.css = (id, text) => { if (document.getElementById('css-' + id)) return; const st = document.createElement('style'); st.id = 'css-' + id; st.textContent = text; document.head.appendChild(st); };
  const paras = (t) => (Array.isArray(t) ? t : [t]).map((p) => `<p>${p}</p>`).join('');
  /** Same shuffle every time for the same list, so a screen does not change under the child. */
  function shuffled(list, seed) {
    const a = list.map((v, i) => [v, i]);
    let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length > 1 && a.every(([, i], k) => i === k)) a.push(a.shift());
    return a;
  }
  S.shuffled = shuffled;

  /* ---------- progress ---------- */
  const P = {
    key: (t, l) => `${t}/${l}`,
    get: (t, l) => S.store.get('lessons', P.key(t, l), null),
    done: (t, l) => !!(P.get(t, l) && P.get(t, l).done),
    stars: (t, l) => (P.get(t, l) && P.get(t, l).stars) || 0,
    nextIndex(topic) { return topic.lessons.findIndex((l) => !P.done(topic.id, l.id)); },
    count(topic) { return topic.lessons.filter((l) => P.done(topic.id, l.id)).length; },
    isOpen(topic, i) { return S.store.get('me', 'openAll', false) || i === 0 || P.done(topic.id, topic.lessons[i - 1].id); },
    today: () => S.today(),
    /** Note that some work happened today, and roughly how long. */
    effort(ms) {
      const d = P.today(); const days = S.store.get('effort', 'days', {});
      days[d] = Math.round(((days[d] || 0) + Math.min(ms, 180000) / 60000) * 10) / 10;
      S.store.set('effort', 'days', days);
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
    if (f) { try { c = f(box, fig, Object.assign({}, ctx, { figure: true, changed() {} })); } catch (e) { box.textContent = 'This picture could not be drawn.'; console.error(e); } }
    else box.textContent = `Missing picture: ${fig.type}`;
    if (fig.cap) host.appendChild(el('div', 'fig-cap', fig.cap));
    return c;
  }
  S.mountFig = mountFig;

  /* Option order. Writers tend to put the right answer first, so the engine sets the order:
     options that are all numbers or amounts go smallest first; others get a fixed shuffle per question
     (the same every time). `keep: true` on a screen keeps the written order. Indices in answer,
     answers and wrong always refer to the written order. */
  const optText = (o) => String(o).replace(/<[^>]+>/g, '').trim();
  const NUM_OPT = /^\$?\d+(?:\.\d+)?\s*(?:¢|cm|m|kg|g|ℓ|litres?|min|h|hours?|minutes?)?$/;
  const optOrder = (sc) => {
    const n = sc.options.length, id = sc.options.map((_, i) => i);
    if (sc.keep || n < 2) return id;
    const t = sc.options.map(optText);
    if (t.some((x) => /^(both|neither|all of|none of|all the|all three|all four)\b/i.test(x))) return id;
    if (t.every((x) => NUM_OPT.test(x))) return id.sort((a, b) => parseFloat(t[a].replace('$', '')) - parseFloat(t[b].replace('$', '')));
    let h = 2166136261; for (const ch of (sc.title || '') + '|' + t.join('|')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const rnd = () => { h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return h / 4294967296; };
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [id[i], id[j]] = [id[j], id[i]]; }
    return id;
  };
  S.optOrder = optOrder;

  /* ---------- the built in question types ---------- */
  const TYPES = {
    say() { return { ready: () => true }; },

    choice(host, sc, ctx) {
      let sel = null;
      const box = el('div', `q-opts${sc.cols ? ' cols' : ''}${sc.big ? ' big' : ''}`);
      box.setAttribute('role', 'radiogroup');
      const order = optOrder(sc), btn = [];
      order.forEach((i) => {
        const b = el('button', 'q-opt', `<span class="mk"></span><span>${sc.options[i]}</span>`);
        b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { sel = i; S.sfx('tap'); btn.forEach((x, k) => { x.setAttribute('aria-pressed', String(k === i)); x.classList.remove('wrong'); }); ctx.changed(); });
        btn[i] = b; box.appendChild(b);
      });
      host.appendChild(box);
      return {
        speak: () => order.map((i) => sc.options[i]).join('. '),
        ready: () => sel != null,
        check() { const ok = sel === sc.answer; btn[sel].classList.add(ok ? 'right' : 'wrong'); return { ok, msg: !ok && sc.wrong ? sc.wrong[sel] : '' }; },
        retry() { btn.forEach((x) => { x.classList.remove('wrong'); x.setAttribute('aria-pressed', 'false'); }); sel = null; },
        reveal() { btn.forEach((x, k) => { x.classList.toggle('right', k === sc.answer); x.setAttribute('aria-pressed', 'false'); }); },
      };
    },

    multi(host, sc, ctx) {
      const sel = new Set();
      host.appendChild(el('div', 'small', 'Choose every one that fits.'));
      const box = el('div', `q-opts q-multi${sc.cols ? ' cols' : ''}`);
      const order = optOrder(sc), btn = [];
      order.forEach((i) => {
        const b = el('button', 'q-opt', `<span class="mk"></span><span>${sc.options[i]}</span>`);
        b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { S.sfx('tap'); sel.has(i) ? sel.delete(i) : sel.add(i); b.setAttribute('aria-pressed', String(sel.has(i))); b.classList.remove('wrong'); ctx.changed(); });
        btn[i] = b; box.appendChild(b);
      });
      host.appendChild(box);
      const want = new Set(sc.answers);
      return {
        speak: () => (S.lang === 'ms' ? '' : 'Choose every one that fits. ') + order.map((i) => sc.options[i]).join('. '),
        ready: () => sel.size > 0,
        check() {
          const ok = sel.size === want.size && [...sel].every((i) => want.has(i));
          if (ok) btn.forEach((x, k) => x.classList.toggle('right', want.has(k)));
          else [...sel].forEach((i) => { if (!want.has(i)) btn[i].classList.add('wrong'); });
          const extra = [...sel].some((i) => !want.has(i));
          return { ok, msg: ok ? '' : extra ? 'One of your choices does not fit. It is marked.' : 'Everything you chose fits, but there is more.' };
        },
        retry() { btn.forEach((x, k) => { if (x.classList.contains('wrong')) { x.classList.remove('wrong'); sel.delete(k); x.setAttribute('aria-pressed', 'false'); } }); },
        reveal() { btn.forEach((x, k) => { x.classList.remove('wrong'); x.classList.toggle('right', want.has(k)); x.setAttribute('aria-pressed', 'false'); }); },
      };
    },

    /* A typed number, entered on a big keypad so no phone keyboard covers the screen. */
    number(host, sc, ctx) {
      let val = '';
      const max = String(Math.abs(Math.round(sc.answer))).length + 2;
      const box = el('div', 'q-num', `<div class="q-numshow"><output class="q-numval" aria-live="polite"></output>${sc.unit ? `<span>${sc.unit}</span>` : ''}</div>
        <div class="q-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" data-d="${d}">${d}</button>`).join('')}<button type="button" data-d="del" aria-label="Rub out">⌫</button><button type="button" data-d="0">0</button><button type="button" data-d="ok" class="go" aria-label="Check">✓</button></div>`);
      const out = box.querySelector('.q-numval');
      const paint = () => { out.textContent = val || ' '; out.classList.toggle('empty', !val); };
      const press = (d) => {
        if (box.classList.contains('locked-in')) return;
        if (d === 'ok') { ctx.submit(); return; }
        if (d === 'del') val = val.slice(0, -1); else if (val.length < max) val = (val === '0' ? '' : val) + d;
        box.classList.remove('wrong'); S.sfx('tap'); paint(); ctx.changed();
      };
      box.querySelector('.q-pad').addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b) press(b.dataset.d); });
      const onKey = (ev) => { if (!host.isConnected) { document.removeEventListener('keydown', onKey); return; } if (/^\d$/.test(ev.key)) press(ev.key); else if (ev.key === 'Backspace') press('del'); };
      document.addEventListener('keydown', onKey);
      host.appendChild(box); paint();
      return {
        ready: () => val !== '',
        check() { const ok = +val === sc.answer; box.classList.add(ok ? 'right' : 'wrong'); return { ok, msg: !ok && sc.wrong && sc.wrong[val] ? sc.wrong[val] : '' }; },
        retry() { val = ''; box.classList.remove('wrong'); paint(); },
        reveal() { val = String(sc.answer); box.classList.remove('wrong'); box.classList.add('right'); paint(); },
        lock(on) { box.classList.toggle('locked-in', on); },
        destroy() { document.removeEventListener('keydown', onKey); },
      };
    },

    /* A sentence or sum with gaps, filled from a bank of chips. */
    fill(host, sc, ctx) {
      const n = sc.answers.length;
      const slots = new Array(n).fill(null);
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
      bank.addEventListener('click', (ev) => { const c = ev.target.closest('.q-chip'); if (!c || cur >= n) return; S.sfx('tap'); slots[cur] = +c.dataset.i; nextEmpty(); paint(); ctx.changed(); });
      tpl.addEventListener('click', (ev) => { const s = ev.target.closest('.q-slot'); if (!s) return; const k = +s.dataset.k; slots[k] = null; cur = k; paint(); ctx.changed(); });
      paint();
      const val = (k) => (slots[k] == null ? null : String(sc.bank[slots[k]]));
      const fits = (k, v) => (Array.isArray(sc.answers[k]) ? sc.answers[k] : [sc.answers[k]]).map(String).includes(v);
      return {
        speak: () => sc.template + '. The words to use: ' + sc.bank.join(', '),
        ready: () => slots.every((v) => v != null),
        check() {
          let good;
          if (sc.unordered) {
            const want = sc.answers.map(String).sort().join('|'); const got = slots.map((_, k) => val(k)).sort().join('|');
            good = slots.map(() => want === got);
          } else good = slots.map((_, k) => fits(k, val(k)));
          slotEls.forEach((s, k) => s.classList.add(good[k] ? 'right' : 'wrong'));
          const bad = slots.map((_, k) => val(k)).filter((v, k) => !good[k]);
          return { ok: good.every(Boolean), msg: sc.wrong && bad.length && sc.wrong[bad[0]] ? sc.wrong[bad[0]] : '' };
        },
        retry() { slotEls.forEach((s, k) => { if (s.classList.contains('wrong')) slots[k] = null; }); nextEmpty(); paint(); },
        reveal() {
          // each gap takes the first of its answers whose chip is still free, so two gaps that accept the same words (First or Next) both fill
          sc.answers.forEach((a, k) => {
            let idx = -1;
            for (const want of (Array.isArray(a) ? a : [a]).map(String)) { idx = sc.bank.findIndex((b, i) => String(b) === want && (sc.reuse || !slots.slice(0, k).includes(i))); if (idx !== -1) break; }
            slots[k] = idx;
          });
          cur = n; paint(); slotEls.forEach((s) => s.classList.add('right'));
        },
      };
    },

    /* Put the items in order by tapping them one at a time. */
    order(host, sc, ctx) {
      const box = el('div', `q-order${sc.row ? ' row' : ''}`);
      const seq = el('div', 'q-seq'); const pool = el('div', 'q-pool');
      seq.dataset.empty = sc.row ? 'Tap them in order' : 'Tap them in order';
      box.appendChild(seq); box.appendChild(pool); host.appendChild(box);
      shuffled(sc.items, sc.items.join('')).forEach(([v, i]) => { const b = el('button', 'q-pick', `<span>${v}</span>`); b.type = 'button'; b.dataset.i = i; pool.appendChild(b); });
      const renum = () => [...seq.children].forEach((b, k) => { b.dataset.n = k + 1; b.classList.remove('right', 'wrong'); });
      box.addEventListener('click', (ev) => { const b = ev.target.closest('.q-pick'); if (!b) return; S.sfx('tap'); (b.parentNode === pool ? seq : pool).appendChild(b); renum(); ctx.changed(); });
      return {
        speak: () => sc.items.slice().sort().join(', '),
        ready: () => pool.children.length === 0,
        check() { let ok = true; [...seq.children].forEach((b, k) => { const good = +b.dataset.i === k; b.classList.add(good ? 'right' : 'wrong'); if (!good) ok = false; }); return { ok }; },
        retry() { [...seq.children].forEach((b) => { if (b.classList.contains('wrong')) pool.appendChild(b); }); renum(); },
        reveal() { [...seq.children, ...pool.children].sort((a, b) => a.dataset.i - b.dataset.i).forEach((b) => seq.appendChild(b)); renum(); [...seq.children].forEach((b) => b.classList.add('right')); },
      };
    },

    /* Put each item in the right group. */
    sort(host, sc, ctx) {
      const pick = new Array(sc.items.length).fill(null);
      const box = el('div', 'q-sort');
      const rows = shuffled(sc.items, sc.bins.join('')).map(([it, i]) => {
        const r = el('div', 'q-sortrow', `<span>${it[0]}</span><div class="seg" role="group">${sc.bins.map((b, k) => `<button type="button" data-b="${k}" aria-pressed="false">${b}</button>`).join('')}</div>`);
        r.dataset.i = i;
        r.addEventListener('click', (ev) => { const b = ev.target.closest('[data-b]'); if (!b) return; S.sfx('tap'); pick[i] = +b.dataset.b; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); r.classList.remove('right', 'wrong'); ctx.changed(); });
        box.appendChild(r); return r;
      });
      host.appendChild(box);
      return {
        speak: () => `Choose ${sc.bins.join(' or ')} for each one.`,
        ready: () => pick.every((v) => v != null),
        check() { let ok = true; rows.forEach((r) => { const i = +r.dataset.i; const good = pick[i] === sc.items[i][1]; r.classList.add(good ? 'right' : 'wrong'); if (!good) ok = false; }); return { ok, msg: ok ? '' : 'The ones marked need another look.' }; },
        retry() { rows.forEach((r) => { if (r.classList.contains('wrong')) { r.classList.remove('wrong'); pick[+r.dataset.i] = null; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', 'false')); } }); },
        reveal() { rows.forEach((r) => { const i = +r.dataset.i; pick[i] = sc.items[i][1]; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.b === pick[i]))); r.classList.remove('wrong'); r.classList.add('right'); }); },
      };
    },

    /* Write a sentence. Checked at once against simple rules; no AI needed.
       starter: words given before the box. need: words the sentence must use.
       min: words the child must add (default 3; numbers count). end: the end mark (default '.'), endMsg: what to say if it is missing. needMsg: what to say if a needed word is missing (in place of listing them). example: shown on reveal.
       caps: the child's first word must start with a capital (a name), capsMsg: what to say if not. */
    write(host, sc, ctx) {
      const id = 'w' + Math.random().toString(36).slice(2, 7);
      const box = el('div', 'q-write', `${sc.starter ? `<div class="q-starter">${sc.starter}</div>` : ''}<div class="row sb-in"><textarea class="field" id="${id}" maxlength="200" rows="2" placeholder="${sc.starter ? 'Finish the sentence' : 'Write your sentence'}" aria-label="Your sentence" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="btn mic" type="button" hidden></button></div><div class="q-ex" hidden></div>`);
      host.appendChild(box);
      const ta = box.querySelector('textarea'), ex = box.querySelector('.q-ex');
      let revealed = false;
      ta.addEventListener('input', () => { box.classList.remove('wrong'); ctx.changed(); });
      // Speech is not writing: once she has used the mic on this screen, a spoken answer is not
      // marked down for a capital or an end mark she could not say. Each piece heard is joined on,
      // "i" becomes "I", and at Check the first letter is made a capital and the screen's end mark
      // is added if it is missing (she sees the tidied sentence).
      let heard = false;
      S.mic(box.querySelector('.mic'), { onFinal: (t) => {
        const x = t.trim().replace(/(^|\s)i(?=\s|$|[.,?!'’])/g, '$1I'); if (!x) return;
        heard = true; ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + x; ctx.changed();
      } });
      const tidyHeard = () => {
        if (!heard) return;
        let v = ta.value.trim(); if (!v) return;
        if (!sc.starter) v = v.charAt(0).toUpperCase() + v.slice(1);
        v = v.replace(/[.,?!]+$/, '') + (sc.end || '.');
        ta.value = v;
      };
      // A tablet keyboard types a curly apostrophe (don’t); a laptop types a straight one (don't). Both are the same word.
      const norm = (s) => String(s).toLowerCase().replace(/[‘’]/g, "'");
      const words = (s) => norm(s).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
      // need: each entry is a word, or a list of words of which any one will do.
      const missing = (full) => (sc.need || []).find((n) => !(Array.isArray(n) ? n : [n]).some((x) => words(full).includes(norm(x))));
      return {
        speak: () => (sc.starter ? `Finish the sentence: ${sc.starter}` : ''),
        ready: () => ta.value.trim().length > 0,
        check() {
          if (revealed) return { ok: true };
          tidyHeard();
          const mine = ta.value.trim().replace(/\s+/g, ' ');
          const full = (sc.starter ? `${String(sc.starter).replace(/<[^>]+>/g, '')} ${mine}` : mine).trim();
          const end = sc.end || '.';
          const w = words(mine);
          let msg = '';
          if (w.length < (sc.min || 3)) msg = sc.short || 'Add a few more words, so the idea is whole.';
          else if (!sc.starter && !/^[A-Z]/.test(full)) msg = 'How does a sentence start? Look at the first letter.';
          else if (/(^|\s)i(\s|$|[.,?!'’])/.test(full)) msg = 'When you write about yourself, “I” is always a capital letter.';
          else if (sc.caps && !/^[A-Z]/.test(mine)) msg = sc.capsMsg || 'A name starts with a capital letter.';
          else if (sc.avoid && sc.avoid.some((x) => w.includes(norm(x)))) { const x = sc.avoid.find((y) => w.includes(norm(y))); msg = sc.avoidMsg || `Write it without the word “${x}”.`; }
          else if (missing(full)) { const n = missing(full); msg = sc.needMsg ? sc.needMsg : Array.isArray(n) ? `Use one of these words in your sentence: ${n.map((x) => `“${x}”`).join(', ')}.` : `Use the word “${n}” in your sentence.`; }
          else if (sc.list && !/,/.test(mine)) msg = 'Put a comma between the first things in your list.';
          else if (sc.list && /,\s*and\b/i.test(mine)) msg = 'No comma goes just before “and”.';
          else if (!full.endsWith(end)) msg = sc.endMsg ? sc.endMsg : end === ',' ? 'A greeting ends with a mark after the name. Which one?' : end === '?' ? 'An asking sentence needs a mark at the end. Which one?' : end === '!' ? 'This sentence shows a strong feeling. Which mark goes at the very end?' : 'How does this sentence end? Look at the very end.';
          box.classList.toggle('wrong', !!msg); box.classList.toggle('right', !msg);
          return { ok: !msg, msg };
        },
        value: () => { const mine = ta.value.trim(); return revealed || !mine ? '' : (sc.starter ? `${String(sc.starter).replace(/<[^>]+>/g, '')} ${mine}` : mine).trim(); },
        retry() { box.classList.remove('wrong'); ta.focus(); },
        reveal() { revealed = true; ex.hidden = false; ex.innerHTML = `<span>One way to write it</span>${sc.example || ''}`; box.classList.remove('wrong'); },
        lock(on) { ta.readOnly = on; },
      };
    },

    /* A custom interactive that marks itself. */
    widget(host, sc, ctx) {
      const f = S.widgets[sc.widget.type];
      if (!f) { host.textContent = `Missing activity: ${sc.widget.type}`; return { ready: () => true, check: () => ({ ok: true }) }; }
      const box = el('div', 'figbox'); host.appendChild(box);
      return f(box, sc.widget, ctx) || { ready: () => true, check: () => ({ ok: true }) };
    },
  };
  S.screenTypes = TYPES;

  const X_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
  const STAMP = '<svg viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M42 6c20 0 36 15 36 36S63 78 42 78 6 63 6 42 21 6 42 6z" stroke-width="3"/><path d="M42 13c16 0 29 13 29 29S58 71 42 71 13 58 13 42s13-29 29-29z" stroke-width="1.2" opacity=".6"/><path d="M27 43l10 10 20-23" stroke-width="5"/></svg>';
  S.STAMP = STAMP;
  const isQuestion = (sc) => sc.type && sc.type !== 'say';

  /**
   * Run a list of screens full screen.
   * play(view, { subject, title, screens, mode:'lesson'|'quiz', start, onStep(i), onExit(), onDone(result, endHost) })
   * result: { first, questions, tries, missed, fixed, shown }
   *   first: right first time; fixed: wrong, then put right without "Show me"; shown: "Show me" used.
   */
  S.play = (view, o) => {
    const quiz = o.mode === 'quiz';
    document.body.classList.add('in-lesson');
    const root = el('div', `ls s-${o.subject}`);
    root.innerHTML = `<div class="ls-top"><button class="ls-x" type="button" aria-label="Leave">${X_SVG}</button><div class="ls-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${o.screens.length}"></div><button class="ls-say" type="button" aria-label="Read this screen aloud" ${S.canSpeak() ? '' : 'hidden'}>${S.SPEAK_SVG}</button></div>
      <div class="ls-body"></div>
      <div class="ls-foot"><div class="ls-foot-in"><div class="ls-fbwrap" aria-live="polite"></div><div class="ls-acts"></div></div></div>`;
    view.innerHTML = ''; view.appendChild(root);
    const bar = root.querySelector('.ls-bar'), body = root.querySelector('.ls-body'), fbw = root.querySelector('.ls-fbwrap'), acts = root.querySelector('.ls-acts'), sayBtn = root.querySelector('.ls-say');
    bar.innerHTML = o.screens.map(() => '<i></i>').join('');
    const res = { first: 0, questions: o.screens.filter(isQuestion).length, tries: 0, missed: [], fixed: 0, shown: 0, story: [] };
    let i = Math.min(Math.max(0, o.start || 0), o.screens.length - 1), ctl = null, state = 'answering', tries = 0, t0 = Date.now(), ended = false, figCtl = null;

    // An instant scroll also stops a smooth scroll still running from Check.
    const toTop0 = () => { try { body.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { body.scrollTop = 0; } };
    const toTop = () => { toTop0(); requestAnimationFrame(() => { toTop0(); requestAnimationFrame(toTop0); }); };
    const leave = () => { cleanup(); if (o.onExit) o.onExit(); };
    root.querySelector('.ls-x').addEventListener('click', leave);
    const readScreen = () => {
      const sc = o.screens[i]; if (!sc) return;
      const fbc = fbw.cloneNode(true); fbc.querySelectorAll('.gloss').forEach((g) => g.remove()); const fb = fbc.textContent.trim();
      const parts = fb ? [fb] : [sc.title, ...(Array.isArray(sc.text) ? sc.text : [sc.text]), sc.fig && sc.fig.cap, sc.ask, ctl && ctl.speak ? ctl.speak() : ''];
      sayBtn.classList.add('on');
      S.speak(parts.filter(Boolean).join('. '), { onEnd: () => sayBtn.classList.remove('on') });
    };
    sayBtn.addEventListener('click', () => { if (sayBtn.classList.contains('on')) { S.hush(); sayBtn.classList.remove('on'); } else readScreen(); });
    const onKey = (ev) => {
      if (ev.key !== 'Enter' || ev.target.tagName === 'TEXTAREA' || ev.target.closest('.q-opt,.q-chip,.q-slot,.q-pick,[data-b],[data-d],.wd-tile,.mk-word,.ls-ctl button,.ls-fig button')) return;
      const b = acts.querySelector('.btn.main:not(:disabled)'); if (b) { ev.preventDefault(); b.click(); }
    };
    document.addEventListener('keydown', onKey);
    function cleanup() {
      S.hush();
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('in-lesson');
      [ctl, figCtl].forEach((c) => { if (c && c.destroy) { try { c.destroy(); } catch (_) {} } });
    }

    const ctx = { subject: o.subject, quiz, changed: () => { if (state === 'answering') foot(); }, submit: () => { const b = acts.querySelector('.btn.main:not(:disabled)'); if (b) b.click(); } };
    const btn = (label, cls, fn, disabled) => { const b = el('button', `btn big ${cls}`, label); b.type = 'button'; b.disabled = !!disabled; b.addEventListener('click', fn); return b; };

    function foot(fb) {
      const sc = o.screens[i];
      acts.innerHTML = '';
      if (fb !== undefined) { fbw.innerHTML = ''; if (fb) fbw.appendChild(fb); }
      if (state === 'answering') {
        if (!isQuestion(sc)) acts.appendChild(btn('Continue', 'subj main', next));
        else acts.appendChild(btn('Check', 'subj main', check, !(ctl && ctl.ready())));
      } else if (state === 'wrong') {
        if (tries >= 2) acts.appendChild(btn('Show me', 'quiet', reveal));
        acts.appendChild(btn('Try again', 'subj main', retry));
      } else acts.appendChild(btn(i === o.screens.length - 1 ? 'Finish' : 'Continue', 'subj main', next));
    }
    const fbBox = (kind, head, text) => el('div', `ls-fb ${kind}`, `<b>${head}</b>${text ? `<span>${text}</span>` : ''}`);
    const lock = (on) => { const c = body.querySelector('.ls-ctl'); if (c) c.classList.toggle('locked', on); if (ctl && ctl.lock) ctl.lock(on); };
    const pop = () => { const seg = bar.children[i]; if (seg && !S.reducedMotion()) { seg.classList.remove('pop'); void seg.offsetWidth; seg.classList.add('pop'); } };

    function check() {
      const sc = o.screens[i];
      let r; try { r = ctl.check() || { ok: false }; } catch (e) { console.error(e); r = { ok: true }; }
      tries++; res.tries++;
      if (r.ok) {
        if (tries === 1) res.first++; else res.fixed++;
        if (sc.story && ctl.value && ctl.value()) res.story.push(ctl.value()); // her own sentences, shown together at the end
        state = 'correct'; lock(true); S.sfx('ok'); pop();
        foot(fbBox('ok', tries === 1 ? 'Correct.' : 'You fixed it.', sc.why || ''));
      } else if (quiz) {
        res.missed.push(i); state = 'revealed'; lock(true); S.sfx('no');
        if (ctl.reveal) ctl.reveal();
        foot(fbBox('no', 'Not this time.', sc.why || r.msg || ''));
      } else {
        if (tries === 1) res.missed.push(i);
        state = 'wrong'; lock(true); S.sfx('no');
        foot(fbBox('no', 'Not yet.', r.msg || (tries === 1 ? sc.hint : sc.hint2 || sc.hint) || 'Look again at what the question asks.'));
      }
      if (S.pref('readAloud', false)) setTimeout(readScreen, 250);
      const cEl = body.querySelector('.ls-ctl'); if (cEl && cEl.scrollIntoView) requestAnimationFrame(() => cEl.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' }));
    }
    function retry() { state = 'answering'; lock(false); if (ctl.retry) ctl.retry(); foot(null); }
    function reveal() { res.shown++; state = 'revealed'; lock(true); if (ctl.reveal) ctl.reveal(); foot(fbBox('info', 'Here is how it works.', o.screens[i].why || '')); }

    function next() {
      P.effort(Date.now() - t0); t0 = Date.now();
      if (i >= o.screens.length - 1) return finish();
      i++; show();
    }

    function show() {
      const sc = o.screens[i];
      S.hush(); sayBtn.classList.remove('on');
      [ctl, figCtl].forEach((c) => { if (c && c.destroy) { try { c.destroy(); } catch (_) {} } });
      state = 'answering'; tries = 0; ctl = null; figCtl = null;
      [...bar.children].forEach((b, k) => { b.className = k < i ? 'done' : k === i ? 'cur' : ''; });
      bar.setAttribute('aria-valuenow', i); bar.setAttribute('aria-label', `Step ${i + 1} of ${o.screens.length}`);
      body.innerHTML = '';
      const s = el('div', 'ls-screen enter');
      if (sc.title) s.appendChild(el('div', 'ls-title', sc.title));
      if (sc.text) s.appendChild(el('div', 'ls-text', paras(sc.text)));
      if (sc.fig) { const f = el('div', 'ls-fig'); s.appendChild(f); figCtl = mountFig(f, sc.fig, ctx); }
      if (sc.ask) s.appendChild(el('div', 'ls-ask', sc.ask));
      const c = el('div', 'ls-ctl'); s.appendChild(c);
      body.appendChild(s); toTop();
      try { ctl = (TYPES[sc.type] || TYPES.say)(c, sc, ctx); } catch (e) { console.error(e); c.textContent = 'This screen could not be drawn.'; ctl = { ready: () => true, check: () => ({ ok: true }) }; }
      foot(null);
      S._now = { ctl, sc, changed: ctx.changed }; // a handle for tests only
      if (o.onStep) o.onStep(i);
      if (S.pref('readAloud', false)) setTimeout(readScreen, 350);
    }

    function finish() {
      if (ended) return; ended = true;
      S.hush();
      [...bar.children].forEach((b) => { b.className = 'done'; });
      sayBtn.hidden = true;
      body.innerHTML = ''; fbw.innerHTML = ''; acts.innerHTML = '';
      const s = el('div', 'ls-screen ls-end enter');
      body.appendChild(s); toTop();
      if (o.onDone) o.onDone(res, { screen: s, acts, btn, leave, stamp: `<div class="stamp${S.reducedMotion() ? '' : ' in'}">${STAMP}</div>` });
    }

    show();
    return cleanup;
  };

  /**
   * Say an idea back in your own words, by typing or speaking.
   * Trying counts: onTried() fires as soon as something real is written and checked;
 * onDone(true, secure) fires when the Coach, or the child comparing, has judged it.
   * The Coach replies when an AI is available; otherwise the idea is shown to compare with.
   * sayBack(host, { prompt, ref, context, onTried(), onDone(tried, secure) })
   */
  S.sayBack = (host, o) => {
    const id = 'sb' + Math.random().toString(36).slice(2, 7);
    host.innerHTML = `<label class="lab" for="${id}">${o.prompt}</label>
      <div class="row sb-in"><textarea class="field" id="${id}" maxlength="400" rows="2" placeholder="Say it or write it, in your own words."></textarea><button class="btn mic" type="button" hidden></button></div>
      <div class="row"><button class="btn subj" type="button" data-go disabled>Check it</button></div>
      <div class="sb-out"></div>`;
    const ta = host.querySelector('textarea'), go = host.querySelector('[data-go]'), out = host.querySelector('.sb-out');
    ta.addEventListener('input', () => { go.disabled = ta.value.trim().length < 6; });
    S.mic(host.querySelector('.mic'), { onFinal: (t) => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + t.trim(); go.disabled = ta.value.trim().length < 6; } });
    go.addEventListener('click', async () => {
      go.disabled = true;
      if (o.onTried) o.onTried();
      const eng = await S.ai.engine();
      const selfMark = (note) => {
        out.innerHTML = `${note ? `<p class="small">${S.esc(note)}</p>` : ''}<div class="ref"><span>Compare with this</span>${o.ref}</div><div class="row" style="margin-top:10px"><span class="small">Did you say the same idea?</span><div class="seg"><button type="button" data-s="1">Yes</button><button type="button" data-s="0">Not quite</button></div></div>`;
        out.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { out.querySelectorAll('[data-s]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); if (o.onDone) o.onDone(true, b.dataset.s === '1'); }));
      };
      if (!eng) { selfMark(''); go.disabled = false; return; }
      out.innerHTML = '<div class="sb-coach"></div>';
      try {
        const r = await S.ai.ask({
          json: true, temperature: 0.3, maxTokens: 300,
          system: S.voiceFor(S.lang === 'ms' ? 'malay' : '') + '\n\nYou are checking whether a young child can say one idea back in their own words. Be generous about spelling and grammar; look only at the idea. ' + (o.context || ''),
          prompt: `The idea, as the app states it: "${String(o.ref).replace(/<[^>]+>/g, '')}"\n\nThe child was asked: "${String(o.prompt).replace(/<[^>]+>/g, '')}"\nThe child wrote or said: "${ta.value.trim().slice(0, 400)}"\n\nReturn JSON: {"verdict":"secure" or "close" or "not_yet","say":"one or two short sentences a seven year old can read: say what is right in the answer; if the main idea is missing, ask one small question that points at it without giving the answer"}.`,
        });
        const say = S.undash((r && r.say) || '');
        const blk = S.coachBlock(out.querySelector('.sb-coach'), 'Coach'); blk.who.textContent = 'live';
        blk.say(say || 'Read your sentence again and compare it with the idea.');
        if (o.onDone) o.onDone(true, r && r.verdict === 'secure');
        if (r && r.verdict !== 'secure') go.textContent = 'Check again';
      } catch (e) { selfMark(S.errCopy(e)); }
      go.disabled = false;
    });
  };
})();
