/* =========================================================
   Secondary Studio: core
   Storage, theme colours, the AI adapter (Claude in the
   claude.ai preview, Gemini key on the live site, prepared
   prompts offline), the Coach voice, the mic and settings.
   Browser global, no modules, no build step.
   ========================================================= */
(function (global) {
  'use strict';

  const Studio = {};
  global.Studio = Studio;

  /* ---------- small helpers ---------- */
  Studio.esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  Studio.$ = (sel, root) => (root || document).querySelector(sel);
  Studio.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  Studio.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Studio.reducedMotion = () => global.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  let toastTimer;
  Studio.toast = (msg) => {
    let t = Studio.$('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---------- storage: one key, jgl.sec ---------- */
  const KEY = 'jgl.sec';
  /* The state is parsed once and kept, with the exact text it came from. Each read still fetches the text from storage,
     which is cheap, and parses it again only if it has changed (sync.js and other tabs write it directly). Parsing it on
     every read made a page slower with every lesson done: the home page alone reads it thousands of times.
     Values are handed out as copies, so nothing outside can change the kept state without writing it. */
  let memo = null, memoRaw = null;
  function readAll() {
    let raw;
    try { raw = localStorage.getItem(KEY); } catch (_) { return {}; }
    if (memo && raw === memoRaw) return memo;
    let o;
    try { o = JSON.parse(raw || '{}') || {}; } catch (_) { o = {}; }
    memo = o; memoRaw = raw;
    return o;
  }
  const copy = (v) => (v && typeof v === 'object' ? (Array.isArray(v) ? v.map(copy) : Object.keys(v).reduce((o, k) => { o[k] = copy(v[k]); return o; }, {})) : v);
  function writeAll(o) {
    let s;
    try { s = JSON.stringify(o); localStorage.setItem(KEY, s); } catch (_) { memo = null; return; }
    memo = o;
    try { memoRaw = localStorage.getItem(KEY); } catch (_) { memoRaw = s; }   // storage's own copy, so the next compare is instant
    if (Studio.store.onwrite) { try { Studio.store.onwrite(); } catch (_) {} }   // sync.js: push the change to the other devices
  }
  Studio.store = {
    get(ns, k, fallback) { const all = readAll(); return all[ns] && k in all[ns] ? copy(all[ns][k]) : fallback; },
    set(ns, k, v) {
      const all = readAll(); all[ns] = all[ns] || {};
      if (v === undefined) delete all[ns][k]; else all[ns][k] = JSON.parse(JSON.stringify(v));   // as storage would keep it
      writeAll(all);
    },
    mode(ns) { return { get: (k, f) => Studio.store.get(ns, k, f), set: (k, v) => Studio.store.set(ns, k, v) }; },
  };

  /* ---------- theme colours for canvas and svg ---------- */
  let probe;
  Studio.color = (name, el) => {
    if (!probe) { probe = document.createElement('span'); probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden'; document.body.appendChild(probe); }
    const host = el || document.body;
    if (probe.parentNode !== host) host.appendChild(probe);
    probe.style.color = name.startsWith('--') ? `var(${name})` : name;
    return getComputedStyle(probe).color;
  };
  const themeSubs = new Set();
  Studio.onTheme = (fn) => { themeSubs.add(fn); return () => themeSubs.delete(fn); };
  const fireTheme = () => themeSubs.forEach((f) => { try { f(); } catch (_) {} });
  if (global.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener ? mq.addEventListener('change', fireTheme) : mq.addListener(fireTheme);
  }
  new MutationObserver(fireTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  /* ---------- the Coach voice (secondary edition) ---------- */
  Studio.VOICE = [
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
      const o = Object.assign({ system: Studio.VOICE, turns: null, prompt: '', json: false, maxTokens: 700, temperature: 0.5 }, opts || {});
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
      text = Studio.undash(text);
      return o.json ? parseLoose(text) : text.trim();
    },
  };
  Studio.ai = AI;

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
  Studio.undash = (s) => String(s || '')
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
  Studio.errCopy = (e) => (e && e.message && e.code === 'error' ? e.message : ERR_COPY[(e && e.code) || 'error'] || ERR_COPY.error);

  /**
   * Coach block helper. Renders a standard Coach block into `el` and runs a prompt.
   * probe(el, { turns|prompt, system, fallback, json:false, label }) -> Promise<string|null>
   * fallback: string, or function(err) -> string. Shown (quietly marked) when no AI is available.
   */
  Studio.coachBlock = (el, label) => {
    el.classList.add('coach');
    el.innerHTML = `<div class="coach-who">${Studio.esc(label || 'Coach')} <i></i></div><div class="coach-text" aria-live="polite"></div><div class="coach-note" hidden></div>`;
    return {
      el,
      who: el.querySelector('.coach-who i'),
      text: el.querySelector('.coach-text'),
      note: el.querySelector('.coach-note'),
      say(t, note) { el.classList.remove('thinking'); this.text.textContent = t; this.note.hidden = !note; this.note.textContent = note || ''; },
      thinking() { el.classList.add('thinking'); this.text.textContent = 'Thinking'; this.note.hidden = true; },
    };
  };
  Studio.probe = async (el, opts) => {
    const block = el.classList.contains('coach') && el.querySelector('.coach-text') ? {
      el, text: el.querySelector('.coach-text'), note: el.querySelector('.coach-note'), who: el.querySelector('.coach-who i'),
      say(t, n) { el.classList.remove('thinking'); this.text.textContent = t; this.note.hidden = !n; this.note.textContent = n || ''; },
      thinking() { el.classList.add('thinking'); this.text.textContent = 'Thinking'; this.note.hidden = true; },
    } : Studio.coachBlock(el, opts.label);
    const eng = await AI.engine();
    const fb = (err) => (typeof opts.fallback === 'function' ? opts.fallback(err) : opts.fallback);
    if (block.who) block.who.textContent = eng === 'claude' ? 'live, Claude' : eng === 'gemini' ? 'live, Gemini' : 'offline';
    if (!eng) { const f = fb(null); if (f) block.say(f, 'Offline Coach. Add a Gemini key in Settings for a live one.'); return f || null; }
    block.thinking();
    try {
      const text = await AI.ask(Object.assign({}, opts, { json: false, onText: (t) => { block.el.classList.remove('thinking'); block.text.textContent = Studio.undash(t); } }));
      block.say(text);
      return text;
    } catch (e) {
      const f = fb(e);
      block.say(f || Studio.errCopy(e), f ? Studio.errCopy(e) : '');
      return f || null;
    }
  };

  /* ---------- microphone (dictation in the preview, Web Speech on the live site) ---------- */
  const MIC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  Studio.MIC_SVG = MIC_SVG;
  /** mic(button, { onPartial(text), onFinal(text) }) : hides the button when speech input is unavailable. */
  Studio.mic = async (btn, h) => {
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


  /* ---------- settings ---------- */
  async function refreshEngine() {
    const eng = await AI.engine();
    Studio.$$('.ai-btn .dot').forEach((d) => d.classList.toggle('on', !!eng));
    return eng;
  }
  Studio.refreshEngine = refreshEngine;
  Studio.openSettings = async () => {
    const dlg = Studio.$('#settings');
    const eng = await AI.engine();
    const inPreview = !!(global.claude && typeof global.claude.use === 'function');
    const name = Studio.store.get('me', 'name', 'Alexey');
    dlg.innerHTML = `<form method="dialog" class="settings-in">
      <h2>The Coach</h2>
      <div class="engine"><span class="dot ${eng ? 'on' : ''}"></span>${eng === 'claude' ? 'Live, running on Claude through your Claude account.' : eng === 'gemini' ? 'Live, running on your Gemini key.' : 'Offline. The Coach uses prepared prompts and you mark yourself.'}</div>
      ${inPreview ? '<p class="small">In this preview the Coach uses Claude. On the live site it uses the Gemini key below, the same key the Science Studio uses.</p>' : '<p class="small">Your key stays in this browser. It is shared with the primary Science Studio.</p>'}
      <div><label class="lab" for="gkey">Gemini API key</label><input class="field" id="gkey" type="password" autocomplete="off" spellcheck="false" placeholder="Paste your key" value="${Studio.esc(AI.geminiKey())}"></div>
      <div><label class="lab" for="gmodel">Model</label><input class="field" id="gmodel" type="text" spellcheck="false" value="${Studio.esc(AI.geminiModel())}"></div>
      <hr class="rule">
      <h2>You</h2>
      <div><label class="lab" for="myname">Name on the home page</label><input class="field" id="myname" type="text" maxlength="24" value="${Studio.esc(name)}"></div>
      <label class="setting-check"><input type="checkbox" id="openAll" ${Studio.store.get('me', 'openAll', false) ? 'checked' : ''}><span>Open every lesson. For a parent or teacher looking round; lessons normally open one after another.</span></label>
      ${Studio.sync ? '<hr class="rule"><h2>Your devices</h2><div class="sync-panel"></div>' : ''}
      <div class="row" style="justify-content:flex-end">
        <button class="btn quiet" value="clear" type="submit">Remove key</button>
        <button class="btn primary" value="save" type="submit">Save</button>
      </div>
    </form>`;
    dlg.querySelector('form').addEventListener('submit', (ev) => {
      const act = ev.submitter && ev.submitter.value;
      try {
        Studio.store.set('me', 'name', dlg.querySelector('#myname').value.trim() || 'Alexey');
        Studio.store.set('me', 'openAll', dlg.querySelector('#openAll').checked);
        if (act === 'save') {
          const k = dlg.querySelector('#gkey').value.trim();
          const md = dlg.querySelector('#gmodel').value.trim() || 'gemini-2.5-flash';
          if (k) localStorage.setItem('jgl.geminiKey', k); else localStorage.removeItem('jgl.geminiKey');
          localStorage.setItem('jgl.geminiModel', md);
          Studio.toast('Saved');
        } else if (act === 'clear') { localStorage.removeItem('jgl.geminiKey'); Studio.toast('Key removed'); }
      } catch (_) { Studio.toast('This browser blocked saving'); }
      setTimeout(() => { refreshEngine(); if (Studio.rerender) Studio.rerender(); }, 50);
    });
    if (Studio.sync) Studio.sync.panel(dlg.querySelector('.sync-panel'));
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  };

  // The map data files were written for the test bench and look for this name.
  if (!global.Bench) global.Bench = Studio;
})(typeof window !== 'undefined' ? window : globalThis);
