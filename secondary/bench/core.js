/* =========================================================
   Secondary Studio test bench: core
   Router, storage, theme colours, AI adapter (Claude in the
   claude.ai preview, Gemini key on the live site, scripted
   fallback offline), Coach voice, mic, verdict capture.
   Browser global, no modules, no build step.
   ========================================================= */
(function (global) {
  'use strict';

  const Bench = {};
  global.Bench = Bench;

  /* ---------- small helpers ---------- */
  Bench.esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  Bench.$ = (sel, root) => (root || document).querySelector(sel);
  Bench.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  Bench.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Bench.reducedMotion = () => global.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  let toastTimer;
  Bench.toast = (msg) => {
    let t = Bench.$('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---------- storage: one key, jgl.sec.bench ---------- */
  const KEY = 'jgl.sec.bench';
  function readAll() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { return {}; } }
  function writeAll(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (_) {} }
  Bench.store = {
    get(ns, k, fallback) { const all = readAll(); return all[ns] && k in all[ns] ? all[ns][k] : fallback; },
    set(ns, k, v) { const all = readAll(); all[ns] = all[ns] || {}; all[ns][k] = v; writeAll(all); },
    mode(ns) { return { get: (k, f) => Bench.store.get(ns, k, f), set: (k, v) => Bench.store.set(ns, k, v) }; },
  };

  /* ---------- theme colours for canvas and svg ---------- */
  let probe;
  Bench.color = (name, el) => {
    if (!probe) { probe = document.createElement('span'); probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden'; document.body.appendChild(probe); }
    const host = el || document.body;
    if (probe.parentNode !== host) host.appendChild(probe);
    probe.style.color = name.startsWith('--') ? `var(${name})` : name;
    return getComputedStyle(probe).color;
  };
  const themeSubs = new Set();
  Bench.onTheme = (fn) => { themeSubs.add(fn); return () => themeSubs.delete(fn); };
  const fireTheme = () => themeSubs.forEach((f) => { try { f(); } catch (_) {} });
  if (global.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener ? mq.addEventListener('change', fireTheme) : mq.addListener(fireTheme);
  }
  new MutationObserver(fireTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  /* ---------- the Coach voice (secondary edition) ---------- */
  Bench.VOICE = [
    'You are the Coach inside a study app for a Secondary school student in Singapore working towards G3 (O Level standard) Mathematics, Physics, Chemistry and Biology.',
    'You are a very good tutor: warm, professional and precise. Not a friend, not a fan.',
    'Reply in two to four sentences and ask exactly one question.',
    'Praise strategy, not ability. Never open with "Great job", "Wonderful" or similar.',
    'Say plainly what is missing. When a causal chain is broken, ask what connects the cause to the effect before anything else.',
    'If the student uses a vague word, mirror it back and ask for the precise scientific or mathematical term.',
    'Scaffold, do not solve: after two probes on the same gap, offer a small hint, never the full answer.',
    'Never reveal a model answer unless the student explicitly asks to see it.',
    'Use British spelling and Singapore syllabus terms. No emoji. Do not use hyphens, en dashes or em dashes anywhere; use commas, semicolons or colons instead.',
    'Do not describe your own feelings. Keep the focus on the student.',
    'If the student writes something that suggests real distress, respond once, briefly and kindly, suggest talking to a trusted adult, and offer to pause.',
  ].join(' ');

  /* ---------- AI adapter ---------- */
  const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
  const AI = {
    _sample: undefined,
    _samplePromise: null,
    geminiKey() { try { return localStorage.getItem('jgl.geminiKey') || localStorage.getItem('sciLab_gemini_key') || ''; } catch (_) { return ''; } },
    geminiModel() { try { return localStorage.getItem('jgl.geminiModel') || 'gemini-2.5-flash'; } catch (_) { return 'gemini-2.5-flash'; } },
    sampleFn() {
      if (this._sample !== undefined) return Promise.resolve(this._sample);
      if (!this._samplePromise) {
        const c = global.claude;
        if (!c || typeof c.use !== 'function') { this._sample = null; return Promise.resolve(null); }
        this._samplePromise = Promise.resolve(c.use('sample')).then((s) => (this._sample = s || null)).catch(() => (this._sample = null));
      }
      return this._samplePromise;
    },
    /** 'claude' | 'gemini' | null */
    async engine() {
      if (await this.sampleFn()) return 'claude';
      if (this.geminiKey()) return 'gemini';
      return null;
    },
    /**
     * ask({ system, turns:[{role:'user'|'assistant', content}], prompt, json, maxTokens, temperature, onText, signal })
     * Resolves to a string, or to a parsed object when json is true.
     * Rejects with an Error whose .code is one of:
     * no_engine | not_granted | rate_limited | network | blocked | cancelled | error
     */
    async ask(opts) {
      const o = Object.assign({ system: Bench.VOICE, turns: null, prompt: '', json: false, maxTokens: 700, temperature: 0.5 }, opts || {});
      let turns = Array.isArray(o.turns) && o.turns.length ? o.turns.slice() : [{ role: 'user', content: o.prompt }];
      if (turns[0].role !== 'user') turns.unshift({ role: 'user', content: '(The student opens the activity.)' });
      if (turns[turns.length - 1].role !== 'user') turns.push({ role: 'user', content: '(Continue.)' });
      const jsonNote = o.json ? '\n\nReturn only valid JSON, with no code fences and no commentary.' : '';
      const eng = await this.engine();
      if (!eng) throw mkErr('no_engine', 'No AI engine available.');
      let text;
      if (eng === 'claude') {
        const sample = this._sample;
        // sample is memoryless with no system slot: fold the system text into the first user turn.
        const input = turns.map((t, i) => ({ role: t.role, content: i === 0 ? `${o.system}\n\n---\n\n${t.content}${turns.length === 1 ? jsonNote : ''}` : t.content }));
        if (turns.length > 1 && o.json) input[input.length - 1].content += jsonNote;
        try {
          const res = await sample(input, { modelTier: 'quick', cache: false, signal: o.signal, onText: o.json ? undefined : (o.onText ? ({ text: t }) => o.onText(t) : undefined) });
          text = res.text || '';
        } catch (e) {
          const code = e && e.code;
          if (code === 'not_granted') throw mkErr('not_granted', 'Claude access was not allowed for this page.');
          if (code === 'rate_limited') throw mkErr('rate_limited', 'Too many requests just now.');
          if (code === 'cancelled') throw mkErr('cancelled', 'Stopped.');
          throw mkErr('error', (e && e.message) || 'The AI did not answer.');
        }
      } else {
        const model = this.geminiModel();
        const body = {
          systemInstruction: { parts: [{ text: o.system + jsonNote }] },
          contents: turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.content }] })),
          generationConfig: Object.assign({ temperature: o.temperature, maxOutputTokens: o.maxTokens },
            o.json ? { responseMimeType: 'application/json' } : {},
            /flash/.test(model) ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
          safetySettings: ['HARASSMENT', 'HATE_SPEECH', 'SEXUALLY_EXPLICIT', 'DANGEROUS_CONTENT']
            .map((c) => ({ category: 'HARM_CATEGORY_' + c, threshold: 'BLOCK_ONLY_HIGH' })),
        };
        const call = () => fetch(`${GEMINI_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(this.geminiKey())}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: o.signal,
        });
        let res;
        try { res = await call(); } catch (e) {
          if (e && e.name === 'AbortError') throw mkErr('cancelled', 'Stopped.');
          await new Promise((r) => setTimeout(r, 900));
          try { res = await call(); } catch (_) { throw mkErr('network', 'Could not reach the AI.'); }
        }
        if (res.status === 429) throw mkErr('rate_limited', 'Too many requests just now.');
        if (res.status === 400 || res.status === 403) throw mkErr('error', 'The Gemini key was not accepted. Check it in Settings.');
        if (!res.ok) throw mkErr('error', `Gemini answered ${res.status}.`);
        const data = await res.json();
        if (data.promptFeedback && data.promptFeedback.blockReason) throw mkErr('blocked', 'That was blocked by the safety filter.');
        const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
        text = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
        if (!text && data.candidates && data.candidates[0] && data.candidates[0].finishReason === 'SAFETY') throw mkErr('blocked', 'That was blocked by the safety filter.');
        if (o.onText && !o.json) o.onText(text);
      }
      text = Bench.undash(text);
      return o.json ? parseLoose(text) : text.trim();
    },
  };
  Bench.ai = AI;

  function mkErr(code, msg) { const e = new Error(msg); e.code = code; return e; }
  function parseLoose(text) {
    const t = String(text || '').replace(/```(?:json)?/gi, '').trim();
    try { return JSON.parse(t); } catch (_) {}
    const a = t.indexOf('['), b = t.indexOf('{');
    const order = a !== -1 && (a < b || b === -1) ? [/\[[\s\S]*\]/, /\{[\s\S]*\}/] : [/\{[\s\S]*\}/, /\[[\s\S]*\]/];
    for (const re of order) { const m = t.match(re); if (m) { try { return JSON.parse(m[0]); } catch (_) {} } }
    throw mkErr('error', 'The AI reply was not in the expected format.');
  }
  /** House rule: no hyphens or dashes in prose the student reads. Keeps numbers like -3 intact. */
  Bench.undash = (s) => String(s || '')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1 ');

  const ERR_COPY = {
    no_engine: 'The live Coach is off. Add a Gemini key in Settings to switch it on.',
    not_granted: 'The live Coach needs your permission to use Claude. You can allow it from this page’s permissions.',
    rate_limited: 'The Coach is busy for a moment. Try again shortly.',
    network: 'The connection dropped. Your work is safe; try again in a moment.',
    blocked: 'That reply was filtered. Try rephrasing in plain words.',
    cancelled: 'Stopped.',
    error: 'The Coach could not answer just now.',
  };
  Bench.errCopy = (e) => (e && e.message && e.code === 'error' ? e.message : ERR_COPY[(e && e.code) || 'error'] || ERR_COPY.error);

  /**
   * Coach block helper. Renders a standard Coach block into `el` and runs a prompt.
   * probe(el, { turns|prompt, system, fallback, json:false, label }) -> Promise<string|null>
   * fallback: string, or function(err) -> string. Shown (quietly marked) when no AI is available.
   */
  Bench.coachBlock = (el, label) => {
    el.classList.add('coach');
    el.innerHTML = `<div class="coach-who">${Bench.esc(label || 'Coach')} <i></i></div><div class="coach-text" aria-live="polite"></div><div class="coach-note" hidden></div>`;
    return {
      el,
      who: el.querySelector('.coach-who i'),
      text: el.querySelector('.coach-text'),
      note: el.querySelector('.coach-note'),
      say(t, note) { el.classList.remove('thinking'); this.text.textContent = t; this.note.hidden = !note; this.note.textContent = note || ''; },
      thinking() { el.classList.add('thinking'); this.text.textContent = 'Thinking'; this.note.hidden = true; },
    };
  };
  Bench.probe = async (el, opts) => {
    const block = el.classList.contains('coach') && el.querySelector('.coach-text') ? {
      el, text: el.querySelector('.coach-text'), note: el.querySelector('.coach-note'), who: el.querySelector('.coach-who i'),
      say(t, n) { el.classList.remove('thinking'); this.text.textContent = t; this.note.hidden = !n; this.note.textContent = n || ''; },
      thinking() { el.classList.add('thinking'); this.text.textContent = 'Thinking'; this.note.hidden = true; },
    } : Bench.coachBlock(el, opts.label);
    const eng = await AI.engine();
    const fb = (err) => (typeof opts.fallback === 'function' ? opts.fallback(err) : opts.fallback);
    if (block.who) block.who.textContent = eng === 'claude' ? 'live, Claude' : eng === 'gemini' ? 'live, Gemini' : 'offline';
    if (!eng) { const f = fb(null); if (f) block.say(f, 'Offline Coach. Add a Gemini key in Settings for a live one.'); return f || null; }
    block.thinking();
    try {
      const text = await AI.ask(Object.assign({}, opts, { json: false, onText: (t) => { block.el.classList.remove('thinking'); block.text.textContent = Bench.undash(t); } }));
      block.say(text);
      return text;
    } catch (e) {
      const f = fb(e);
      block.say(f || Bench.errCopy(e), f ? Bench.errCopy(e) : '');
      return f || null;
    }
  };

  /* ---------- microphone (dictation in the preview, Web Speech on the live site) ---------- */
  const MIC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  Bench.MIC_SVG = MIC_SVG;
  /** mic(button, { onPartial(text), onFinal(text) }) : hides the button when speech input is unavailable. */
  Bench.mic = async (btn, h) => {
    btn.hidden = true;
    btn.classList.add('mic');
    if (!btn.innerHTML.trim()) btn.innerHTML = MIC_SVG;
    btn.setAttribute('aria-label', 'Speak instead of typing');
    let dict = null;
    if (global.claude && typeof global.claude.use === 'function') { try { dict = await global.claude.use('dictation'); } catch (_) { dict = null; } }
    if (dict) {
      let listening = false;
      dict.onPartial(({ text }) => h.onPartial && h.onPartial(text));
      dict.onFinal(({ text }) => h.onFinal && h.onFinal(text));
      dict.onState(({ state }) => { listening = state === 'listening'; btn.classList.toggle('on', listening); btn.setAttribute('aria-pressed', String(listening)); });
      btn.onclick = () => { if (listening) { dict.stop().catch(() => {}); return; } dict.start().catch((e) => { if (e && e.code === 'not_granted') btn.hidden = true; }); };
      btn.hidden = false; return;
    }
    const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) return;
    let rec = null;
    btn.onclick = () => {
      if (rec) { rec.stop(); return; }
      rec = new SR(); rec.lang = 'en-SG'; rec.interimResults = true; rec.continuous = true;
      rec.onresult = (ev) => {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) { h.onFinal && h.onFinal(r[0].transcript); } else interim += r[0].transcript;
        }
        if (interim && h.onPartial) h.onPartial(interim);
      };
      rec.onend = () => { rec = null; btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); };
      rec.onerror = () => {};
      try { rec.start(); btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); } catch (_) { rec = null; }
    };
    btn.hidden = false;
  };

  /* ---------- modes and router ---------- */
  const ORDER = ['predict', 'link', 'fade', 'coach', 'map'];
  const modes = {};
  Bench.modes = modes;
  Bench.ORDER = ORDER;
  /**
   * register({ id, name, subject, topic, line, tests, icon, mount(root) -> cleanup? })
   * subject: maths | physics | chemistry | biology | all
   */
  Bench.register = (m) => { modes[m.id] = Object.assign({}, (Bench.META || {})[m.id], m); };
  Bench.modeHead = ({ kicker, title, lede }) => `
    <header class="mode-head">
      <div class="kicker">${Bench.esc(kicker)}</div>
      <h1>${Bench.esc(title)}</h1>
      ${lede ? `<p class="lede">${Bench.esc(lede)}</p>` : ''}
    </header>`;

  let cleanup = null;
  function route() {
    const id = (location.hash || '').replace(/^#\/?/, '');
    const view = Bench.$('#view');
    if (typeof cleanup === 'function') { try { cleanup(); } catch (_) {} }
    cleanup = null;
    view.innerHTML = '';
    const m = modes[id] || ((Bench.META || {})[id] ? Object.assign({ mount: (r) => { r.innerHTML = Bench.modeHead({ kicker: Bench.META[id].topic, title: Bench.META[id].name, lede: 'This prototype is still being built.' }); } }, Bench.META[id]) : null);
    document.querySelectorAll('[data-when]').forEach((n) => { n.hidden = (n.dataset.when === 'mode') !== !!m; });
    if (!m) { cleanup = Bench.renderHub(view); document.title = 'Secondary Test Bench'; global.scrollTo(0, 0); return; }
    document.title = `${m.name} | Secondary Test Bench`;
    const sec = document.createElement('section');
    sec.className = `mode m-${m.id} s-${m.subject}`;
    const inner = document.createElement('div');
    inner.className = 'wrap';
    sec.appendChild(inner);
    view.appendChild(sec);
    const C = Bench.climb; const o = m.opens;
    const shut = C && o && !C.isOpen(o.topic, o.floor);
    try { cleanup = shut ? lockedRoom(inner, m) : (m.mount(inner) || null); } catch (e) {
      inner.innerHTML = `<p class="lede">This prototype failed to start: ${Bench.esc(e.message)}</p>`;
      console.error(e);
    }
    if (!m.noVerdict) view.appendChild(verdictStrip(m));
    global.scrollTo(0, 0);
  }
  Bench.go = (id) => { location.hash = id ? id : ''; };
  Bench.rerender = () => route();

  /** A room whose floor is not open yet: say where it is and offer the climb. */
  function lockedRoom(root, m) {
    const C = Bench.climb; const o = m.opens;
    const T = (Bench.MAP.topics || []).find((t) => t.id === o.topic) || { name: o.topic, subject: m.subject };
    const floor = C.floorName(T.subject, o.floor);
    const next = C.nextFloor(o.topic);
    const src = C.source(o.topic, next || o.floor);
    const fromT = src.ideas.length ? (Bench.MAP.topics || []).find((t) => t.id === src.ideas[0].topic) : null;
    const from = src.fromFloor ? `${C.floorName(fromT ? fromT.subject : T.subject, src.fromFloor)} in ${src.own ? T.name : src.from.join(' and ')}` : '';
    root.innerHTML = `${Bench.modeHead({ kicker: m.topic, title: m.name, lede: m.line })}
      <div class="room-locked">
        <div class="sheet">
          <p class="lk">${C.LOCK}${Bench.esc(T.name)}, ${Bench.esc(floor)}</p>
          <h2>This room is one floor up</h2>
          <p>It opens with the ${Bench.esc(floor)} floor of ${Bench.esc(T.name)}. ${next === o.floor ? (from ? `To climb there, say what a few ideas from ${Bench.esc(from)} mean, in your own words.` : '') : `Open the floors of ${Bench.esc(T.name)} below it first.`}</p>
          <div class="row">${next === o.floor ? `<button class="btn subj" type="button" data-climb>Climb to ${Bench.esc(floor)}</button>` : ''}<a class="btn quiet" href="#map">See it on the map</a></div>
        </div>
        <p class="small">You are seeing it as Alexey will. Switch to the parent view on the hub to open every floor.</p>
      </div>`;
    const b = root.querySelector('[data-climb]');
    if (b) b.addEventListener('click', () => C.open(o.topic, o.floor, { onDone: (pass) => { if (pass) route(); } }));
    return null;
  }

  /* ---------- verdicts ---------- */
  const VERDICTS = [['keep', 'Keep'], ['rework', 'Rework'], ['drop', 'Drop']];
  function verdictStrip(m) {
    const v = Bench.store.get('verdicts', m.id, { v: '', note: '' });
    const i = ORDER.indexOf(m.id);
    const nid = ORDER[(i + 1) % ORDER.length];
    const next = modes[nid] || (Bench.META || {})[nid] || { id: nid, name: nid };
    const el = document.createElement('section');
    el.className = `verdict s-${m.subject}`;
    el.innerHTML = `<div class="wrap verdict-in">
      <div><h3>Your verdict on ${Bench.esc(m.name)}</h3><p class="small">This is a test run. Say what to keep, change or drop; it all comes back to Claude.</p></div>
      <div style="display:grid;gap:10px">
        <div class="seg" role="group" aria-label="Verdict">${VERDICTS.map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${v.v === k}">${l}</button>`).join('')}</div>
        <label class="lab" for="vnote-${m.id}" style="margin:0">What felt right, or wrong?</label>
        <textarea class="field" id="vnote-${m.id}" placeholder="One or two lines is plenty.">${Bench.esc(v.note)}</textarea>
      </div>
      <a class="btn next" href="#${next.id}">Next: ${Bench.esc(next.name)}</a>
    </div>`;
    const save = () => Bench.store.set('verdicts', m.id, v);
    el.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
      v.v = v.v === b.dataset.v ? '' : b.dataset.v;
      el.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.v === v.v)));
      save();
      if (v.v) Bench.toast(`Saved: ${VERDICTS.find((x) => x[0] === v.v)[1]}`);
    }));
    const ta = el.querySelector('textarea');
    let t; ta.addEventListener('input', () => { v.note = ta.value; clearTimeout(t); t = setTimeout(save, 300); });
    return el;
  }
  Bench.verdictText = () => {
    const lines = ['Secondary test bench: my verdicts', ''];
    ORDER.forEach((id) => {
      const m = modes[id]; if (!m) return;
      const v = Bench.store.get('verdicts', id, { v: '', note: '' });
      const word = v.v ? VERDICTS.find((x) => x[0] === v.v)[1] : 'Not judged yet';
      lines.push(`${m.name} (${m.topic}): ${word}${v.note ? '. ' + v.note.trim() : ''}`);
    });
    return lines.join('\n');
  };

  /* ---------- settings ---------- */
  async function refreshEngine() {
    const eng = await AI.engine();
    Bench.$$('.ai-btn .dot').forEach((d) => d.classList.toggle('on', !!eng));
    return eng;
  }
  Bench.refreshEngine = refreshEngine;
  async function openSettings() {
    const dlg = Bench.$('#settings');
    const eng = await AI.engine();
    const inPreview = !!(global.claude && typeof global.claude.use === 'function');
    dlg.innerHTML = `<form method="dialog" class="settings-in">
      <h2>The Coach</h2>
      <div class="engine"><span class="dot ${eng ? 'on' : ''}"></span>${eng === 'claude' ? 'Live, running on Claude through your Claude account.' : eng === 'gemini' ? 'Live, running on your Gemini key.' : 'Offline. The Coach uses scripted prompts.'}</div>
      ${inPreview ? '<p class="small">In this preview the Coach uses Claude. On the live site it uses the Gemini key below, the same key the Science Studio uses.</p>' : '<p class="small">Your key stays in this browser. It is shared with the primary Science Studio, so setting it once works everywhere.</p>'}
      <div><label class="lab" for="gkey">Gemini API key</label><input class="field" id="gkey" type="password" autocomplete="off" spellcheck="false" placeholder="Paste your key" value="${Bench.esc(AI.geminiKey())}"></div>
      <div><label class="lab" for="gmodel">Model</label><input class="field" id="gmodel" type="text" spellcheck="false" value="${Bench.esc(AI.geminiModel())}"></div>
      ${Bench.climb ? `<hr class="rule">
      <h2>Floors</h2>
      <label class="setting-check"><input type="checkbox" id="parentView" ${Bench.climb.parent() ? 'checked' : ''}><span>Parent view: every floor open. Turn it off to see the studio as Alexey will, with floors to climb.</span></label>
      <div><button class="btn quiet small" type="button" id="relock">Lock the floors again</button></div>` : ''}
      <div class="row" style="justify-content:flex-end">
        <button class="btn quiet" value="clear" type="submit">Remove key</button>
        <button class="btn primary" value="save" type="submit">Save</button>
      </div>
    </form>`;
    const pv = dlg.querySelector('#parentView');
    if (pv) pv.addEventListener('change', () => { Bench.climb.setParent(pv.checked); Bench.toast(pv.checked ? 'Every floor is open' : 'Floors follow the climb again'); route(); });
    const rl = dlg.querySelector('#relock');
    if (rl) rl.addEventListener('click', () => { Bench.climb.reset(); Bench.climb.setParent(false); if (pv) pv.checked = false; Bench.toast('Floors locked again. Ground floors stay open.'); route(); });
    dlg.querySelector('form').addEventListener('submit', (ev) => {
      const act = ev.submitter && ev.submitter.value;
      try {
        if (act === 'save') {
          const k = dlg.querySelector('#gkey').value.trim();
          const md = dlg.querySelector('#gmodel').value.trim() || 'gemini-2.5-flash';
          if (k) localStorage.setItem('jgl.geminiKey', k); else localStorage.removeItem('jgl.geminiKey');
          localStorage.setItem('jgl.geminiModel', md);
          Bench.toast('Saved');
        } else if (act === 'clear') { localStorage.removeItem('jgl.geminiKey'); Bench.toast('Key removed'); }
      } catch (_) { Bench.toast('This browser blocked saving'); }
      setTimeout(refreshEngine, 50);
    });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  /* ---------- start ---------- */
  Bench.start = () => {
    Bench.$$('.ai-btn').forEach((b) => b.addEventListener('click', openSettings));
    global.addEventListener('hashchange', route);
    route();
    refreshEngine();
  };
})(typeof window !== 'undefined' ? window : globalThis);
