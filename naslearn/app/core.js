/* =========================================================
   NasLearn: core
   The same core as the Secondary Studio, pitched at a Primary 2
   child: storage, theme colours, the AI adapter (Claude in the
   claude.ai preview, Gemini key on the live site, prepared
   checks offline), the Coach voice, reading aloud, sounds, the
   mic and the grown ups' settings.
   Browser global, no modules, no build step.
   ========================================================= */
(function (global) {
  'use strict';

  const Studio = {};
  global.Studio = Studio;
  Studio.VERSION = 'v0.3';

  /* ---------- small helpers ---------- */
  Studio.esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  Studio.$ = (sel, root) => (root || document).querySelector(sel);
  Studio.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  Studio.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Studio.reducedMotion = () => global.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  Studio.today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  Studio.isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  let toastTimer;
  Studio.toast = (msg) => {
    let t = Studio.$('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---------- storage: one key, jgl.naslearn ---------- */
  const KEY = 'jgl.naslearn';
  function readAll() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { return {}; } }
  function writeAll(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (_) {} }
  Studio.store = {
    get(ns, k, fallback) { const all = readAll(); return all[ns] && k in all[ns] ? all[ns][k] : fallback; },
    set(ns, k, v) { const all = readAll(); all[ns] = all[ns] || {}; all[ns][k] = v; writeAll(all); },
    all(ns) { return readAll()[ns] || {}; },
  };
  const pref = (k, f) => Studio.store.get('me', k, f);
  Studio.pref = pref;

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

  /* ---------- the Coach voice (Primary 2 edition) ---------- */
  Studio.VOICE = [
    'You are the Coach inside a learning app for a young child in Singapore, aged seven or eight, learning Maths, English, Malay and Science.',
    'You are a kind, calm teacher. Use short sentences and everyday words a young child can read.',
    'Reply in one to three short sentences and ask at most one question.',
    'Praise what the child did, never the child: say what was good about the answer. Never open with "Great job", "Wonderful" or similar.',
    'If something is missing, point at it gently with a question. Do not give the answer.',
    'Use British spelling and Singapore school words. No emoji. Do not use hyphens, en dashes or em dashes anywhere; use commas instead.',
    'Do not describe your own feelings. Keep the focus on the child.',
    'If the child writes something that suggests they are sad, scared or hurt, reply once, gently, and suggest telling a grown up they trust.',
  ].join(' ');

  /** The Coach voice for a subject. Malay: reply in simple Malay, then the same in simple English. */
  Studio.voiceFor = (subject) => Studio.VOICE + (subject === 'malay'
    ? ' This is a Malay lesson for a Primary 2 child who may not speak Malay at home. Reply in simple Malay that a Primary 2 child can read, then give the same reply in simple English on a new line that starts with "In English:". Correct Malay spelling gently by showing the right word.'
    : subject === 'science' ? ' This is a Primary 3 Science lesson. Use exact science words, and ask for the cause when the child gives only what happened.' : '');

  /* ---------- AI adapter (as in the Secondary Studio) ---------- */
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
    async ask(opts) {
      const o = Object.assign({ system: Studio.VOICE, turns: null, prompt: '', json: false, maxTokens: 500, temperature: 0.4 }, opts || {});
      let turns = Array.isArray(o.turns) && o.turns.length ? o.turns.slice() : [{ role: 'user', content: o.prompt }];
      if (turns[0].role !== 'user') turns.unshift({ role: 'user', content: '(The child opens the activity.)' });
      if (turns[turns.length - 1].role !== 'user') turns.push({ role: 'user', content: '(Continue.)' });
      const jsonNote = o.json ? '\n\nReturn only valid JSON, with no code fences and no commentary.' : '';
      const eng = await this.engine();
      if (!eng) throw mkErr('no_engine', 'No AI engine available.');
      let text;
      if (eng === 'claude') {
        const sample = this._sample;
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
        if (res.status === 400 || res.status === 403) throw mkErr('error', 'The Gemini key was not accepted. A grown up can check it in Settings.');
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
  /** House rule: no hyphens or dashes in prose the child reads. Keeps numbers like -3 intact. */
  Studio.undash = (s) => String(s || '')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1 ');

  const ERR_COPY = {
    no_engine: 'The Coach is resting. A grown up can switch it on in Settings.',
    not_granted: 'The Coach needs a grown up to allow it on this page.',
    rate_limited: 'The Coach is busy for a moment. Try again soon.',
    network: 'The internet dropped. Your work is safe; try again in a moment.',
    blocked: 'Try saying that in a different way.',
    cancelled: 'Stopped.',
    error: 'The Coach could not answer just now.',
  };
  Studio.errCopy = (e) => (e && e.message && e.code === 'error' ? e.message : ERR_COPY[(e && e.code) || 'error'] || ERR_COPY.error);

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
    const block = Studio.coachBlock(el, opts.label);
    const eng = await AI.engine();
    const fb = (err) => (typeof opts.fallback === 'function' ? opts.fallback(err) : opts.fallback);
    if (block.who) block.who.textContent = eng ? 'live' : 'resting';
    if (!eng) { const f = fb(null); if (f) block.say(f); return f || null; }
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

  /* ---------- reading aloud ---------- */
  /** Turn screen HTML into words a voice can say: symbols become words, gaps become "blank". */
  Studio.speakable = (html) => String(html == null ? '' : html)
    .replace(/<sup>2<\/sup>/g, ' squared')
    .replace(/<(br|\/p|\/li|\/div)[^>]*>/gi, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$(\d+)\.(\d{2})/g, (m, d, c) => `${+d} dollar${+d === 1 ? '' : 's'}${+c ? ` and ${+c} cent${+c === 1 ? '' : 's'}` : ''}`)
    .replace(/\$(\d+)/g, (m, d) => `${+d} dollar${+d === 1 ? '' : 's'}`)
    .replace(/(\d+)\s*¢/g, (m, c) => `${+c} cent${+c === 1 ? '' : 's'}`)
    .replace(/\b(\d{1,2})\.(\d{2})\b(?=(\s*[ap]\.m\.)?)/g, (m, h, mm, ap) => (Studio.lang === 'ms' ? `${+h} ${+mm || ''}` : +mm === 0 ? (ap ? `${+h}` : `${+h} o’clock`) : mm[0] === '0' ? `${+h} oh ${+mm}` : `${+h} ${mm}`))
    .replace(/(\d+)\s*(h|min|cm|kg|g|m|ℓ)(?!\w)/g, (m, n, u) => {
      if (Studio.lang === 'ms') return m;
      const w = { h: 'hour', min: 'minute', cm: 'centimetre', kg: 'kilogram', g: 'gram', m: 'metre', ℓ: 'litre' }[u];
      return `${n} ${w}${+n === 1 ? '' : 's'}`;
    })
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, ' and ').replace(/&gt;/g, ' is greater than ').replace(/&lt;/g, ' is smaller than ')
    .replace(/\{\d+\}|_{2,}/g, ' blank ')
    .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ')
    .replace(/(\d)\s*>\s*(\d)/g, '$1 is greater than $2').replace(/(\d)\s*<\s*(\d)/g, '$1 is smaller than $2')
    .replace(/\s+([.,?!])/g, '$1').replace(/([.?!])\s*\./g, '$1').replace(/\s{2,}/g, ' ').trim();
  Studio.canSpeak = () => !!(global.speechSynthesis && global.SpeechSynthesisUtterance);
  let voice = null;
  function pickVoice() {
    if (!Studio.canSpeak()) return null;
    const vs = speechSynthesis.getVoices() || [];
    const pref = Studio.lang === 'ms' ? ['ms-MY', 'ms', 'id-ID', 'id'] : ['en-GB', 'en-SG', 'en-AU', 'en-IE', 'en-NZ', 'en-US', 'en'];
    for (const p of pref) { const v = vs.find((x) => x.lang && x.lang.replace('_', '-').startsWith(p)); if (v) return v; }
    return null;
  }
  /** The language of the page: 'ms' on Malay pages, else 'en'. Read aloud and the mic follow it. */
  Studio.lang = 'en';
  Studio.setLang = (subject) => {
    const l = subject === 'malay' ? 'ms' : 'en';
    if (l === Studio.lang) return;
    Studio.lang = l; voice = pickVoice();
    document.documentElement.lang = l === 'ms' ? 'ms' : 'en-GB';
  };
  if (Studio.canSpeak()) { voice = pickVoice(); speechSynthesis.onvoiceschanged = () => { voice = pickVoice(); }; }
  /** speak(text|html, { onEnd }) : stops whatever was being said first. */
  Studio.speak = (text, o) => {
    if (!Studio.canSpeak()) return false;
    try {
      speechSynthesis.cancel();
      // On Malay pages the English help lines are for reading, not for the Malay voice.
      const src = Studio.lang === 'ms' ? String(text == null ? '' : text).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '') : text;
      const u = new SpeechSynthesisUtterance(Studio.speakable(src));
      if (voice) u.voice = voice;
      u.lang = (voice && voice.lang) || (Studio.lang === 'ms' ? 'ms-MY' : 'en-GB'); u.rate = 0.88; u.pitch = 1.05;
      if (o && o.onEnd) { u.onend = o.onEnd; u.onerror = o.onEnd; }
      speechSynthesis.speak(u);
      return true;
    } catch (_) { return false; }
  };
  Studio.hush = () => { try { if (Studio.canSpeak()) speechSynthesis.cancel(); } catch (_) {} };
  Studio.SPEAK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  /* ---------- sounds: short tones made in the browser, no files ---------- */
  let actx = null;
  function tone(freq, at, dur, type, gain) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(gain || 0.12, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(actx.destination); o.start(at); o.stop(at + dur + 0.02);
  }
  const SOUNDS = {
    ok: [[784, 0, 0.16, 'triangle'], [1175, 0.09, 0.26, 'triangle']],
    no: [[330, 0, 0.18, 'sine', 0.08], [294, 0.1, 0.22, 'sine', 0.07]],
    tap: [[880, 0, 0.05, 'sine', 0.04]],
    star: [[1047, 0, 0.18, 'triangle'], [1319, 0.08, 0.2, 'triangle'], [1568, 0.16, 0.34, 'triangle']],
    done: [[523, 0, 0.2, 'triangle'], [659, 0.12, 0.2, 'triangle'], [784, 0.24, 0.2, 'triangle'], [1047, 0.36, 0.5, 'triangle']],
  };
  Studio.sfx = (name) => {
    if (!pref('sound', true)) return;
    try {
      const AC = global.AudioContext || global.webkitAudioContext; if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime + 0.01;
      (SOUNDS[name] || []).forEach(([f, d, dur, ty, g]) => tone(f, t + d, dur, ty, g));
    } catch (_) {}
  };

  /* ---------- microphone (dictation in the preview, Web Speech on the live site) ---------- */
  const MIC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  Studio.MIC_SVG = MIC_SVG;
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
      rec = new SR(); rec.lang = Studio.lang === 'ms' ? 'ms-MY' : 'en-SG'; rec.interimResults = true; rec.continuous = true;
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

  /* ---------- settings, for grown ups ---------- */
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
    const goal = pref('goal', 1);
    dlg.innerHTML = `<form method="dialog" class="settings-in">
      <h2>For grown ups</h2>
      <div><label class="lab" for="myname">Name on the home page</label><input class="field" id="myname" type="text" maxlength="24" value="${Studio.esc(pref('name', 'Nas'))}"></div>
      <div><span class="lab">Daily goal</span><div class="seg" role="group" aria-label="Lessons a day">${[1, 2, 3].map((n) => `<button type="button" data-goal="${n}" aria-pressed="${n === goal}">${n} lesson${n === 1 ? '' : 's'}</button>`).join('')}</div></div>
      <label class="setting-check"><input type="checkbox" id="sound" ${pref('sound', true) ? 'checked' : ''}><span>Sounds when an answer is checked.</span></label>
      <label class="setting-check"><input type="checkbox" id="readAloud" ${pref('readAloud', false) ? 'checked' : ''} ${Studio.canSpeak() ? '' : 'disabled'}><span>Read each lesson screen aloud as it opens. ${Studio.canSpeak() ? 'The speaker button reads any screen on request.' : 'This browser cannot read aloud.'}</span></label>
      <label class="setting-check"><input type="checkbox" id="openAll" ${pref('openAll', false) ? 'checked' : ''}><span>Open every lesson, for a grown up looking round. Lessons normally open one after another.</span></label>
      <hr class="rule">
      <h2>The Coach</h2>
      <div class="engine"><span class="dot ${eng ? 'on' : ''}"></span>${eng === 'claude' ? 'On, running on Claude through your Claude account.' : eng === 'gemini' ? 'On, running on your Gemini key.' : 'Resting. Everything works without it; written answers are checked against a list instead.'}</div>
      ${inPreview ? '<p class="small">In this preview the Coach uses Claude. On the live site it uses the Gemini key below, the same key the Science Studio uses.</p>' : '<p class="small">The key stays in this browser. It is shared with the other studios on this site.</p>'}
      <div><label class="lab" for="gkey">Gemini API key</label><input class="field" id="gkey" type="password" autocomplete="off" spellcheck="false" placeholder="Paste a key" value="${Studio.esc(AI.geminiKey())}"></div>
      <div class="row" style="justify-content:flex-end">
        <button class="btn quiet" value="clear" type="submit">Remove key</button>
        <button class="btn primary" value="save" type="submit">Save</button>
      </div>
      <p class="small">NasLearn ${Studio.VERSION}. Everything stays in this browser.</p>
    </form>`;
    let chosen = goal;
    dlg.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => { chosen = +b.dataset.goal; dlg.querySelectorAll('[data-goal]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
    dlg.querySelector('form').addEventListener('submit', (ev) => {
      const act = ev.submitter && ev.submitter.value;
      try {
        Studio.store.set('me', 'name', dlg.querySelector('#myname').value.trim() || 'Nas');
        Studio.store.set('me', 'goal', chosen);
        Studio.store.set('me', 'sound', dlg.querySelector('#sound').checked);
        Studio.store.set('me', 'readAloud', dlg.querySelector('#readAloud').checked);
        Studio.store.set('me', 'openAll', dlg.querySelector('#openAll').checked);
        if (act === 'save') {
          const k = dlg.querySelector('#gkey').value.trim();
          if (k) localStorage.setItem('jgl.geminiKey', k); else localStorage.removeItem('jgl.geminiKey');
          Studio.toast('Saved');
        } else if (act === 'clear') { localStorage.removeItem('jgl.geminiKey'); Studio.toast('Key removed'); }
      } catch (_) { Studio.toast('This browser blocked saving'); }
      setTimeout(() => { refreshEngine(); if (Studio.rerender) Studio.rerender(); }, 50);
    });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  };
})(typeof window !== 'undefined' ? window : globalThis);
