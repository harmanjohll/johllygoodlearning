/* NasLearn · English · Sounds and spelling (Primary 2 word recognition and spelling)
   Two letters that make one sound (sh, ch, th, wh, ph, ck, ng); long vowel
   sounds with more than one spelling (ai and ay, ee and ea, oa and ow, igh
   and y); rhyming words; the magic e (cap, cape); the bossy r (ar, or, er,
   ir, ur); beats in a word (syllables), and spelling a long word one beat
   at a time.
   Topic scenes (prefix phn): ship, boat, duck, chick, ring, phone, fish,
   tree, light, car, fork, bird, letter. Topic CSS: phn-grid, phn-pairs,
   phn-beats, and the widgets' own classes.
   Three widgets of its own, registered here:
     phn-boxes  sound boxes: one box for each sound (or beat); tap a tile
                into the next box, tap a box to send its tile back. Each
                tile says its sound when tapped; Hear says the word.
     phn-magic  rows of short words with a box for a magic e; tap the box
                to add the e or take it away, and hear the word change.
     phn-clap   clap the beats: tap Clap once for each beat in a word. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  /** A grid of spellings, each with its example words. */
  const grid = (cells) => box(`<div class="phn-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  /** Words before and after a magic e: cap → cape. */
  const pairs = (list) => box(`<div class="phn-pairs">${list.map(([a, b]) => `<div><span>${a}</span><i aria-hidden="true">→</i><b>${b.slice(0, -1)}<em>e</em></b></div>`).join('')}</div>`);
  /** Words split into beats, with the number of beats. */
  const beats = (list) => box(`<div class="phn-beats">${list.map((w) => `<div><span class="w">${w.map((x) => `<b>${x}</b>`).join('')}</span><small>${w.length} ${w.length === 1 ? 'beat' : 'beats'}</small></div>`).join('')}</div>`);

  S.css('e-phon', `
.phn-nw{white-space:nowrap}
.phn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;width:100%}
.phn-grid div{padding:10px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);display:grid;gap:2px;justify-items:center;text-align:center}
.phn-grid b{font-size:26px;line-height:1.15;color:var(--subj)}
.phn-grid span{font-size:16px;line-height:1.35;color:var(--ink2)}
.phn-pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.phn-pairs div{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 6px;border-radius:12px;border:1.5px solid var(--line2);font-size:24px}
.phn-pairs i{font-style:normal;font-size:18px;color:var(--ink3)}
.phn-pairs b{font-weight:700}
.phn-pairs em{font-style:normal;color:var(--subj);border-bottom:3px solid var(--subj)}
.phn-beats{display:grid;gap:8px;width:100%}
.phn-beats div{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line2)}
.phn-beats .w{display:flex;flex-wrap:wrap;gap:6px}
.phn-beats b{font-size:24px;padding:0 10px;border-radius:8px;background:var(--soft);border-bottom:3px solid var(--subj)}
.phn-beats small{font-size:15.5px;color:var(--ink2);white-space:nowrap}
.phn{display:grid;gap:14px;justify-items:center}
.phn-hear svg{width:20px;height:20px}
.phn-boxes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.phn-box{appearance:none;display:grid;place-items:center;min-width:68px;height:68px;padding:0 10px;border:2px dashed var(--line2);border-radius:12px;background:var(--paper);font:700 30px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.phn-box.cur{border-style:solid;border-color:var(--subj);box-shadow:0 0 0 3px var(--soft)}
.phn-box.full{border-style:solid;border-color:var(--subj);background:var(--soft)}
.phn-box.given{border-style:solid;background:var(--bg2);color:var(--ink2);cursor:default}
.phn-box.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.phn-box.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.phn-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.phn-tile{appearance:none;font:700 24px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:54px;min-width:54px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.phn-tile:active{transform:translateY(2px)}
.phn-tile.used{visibility:hidden}
.phn-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch}
.phn-mg{display:grid;gap:10px}
.phn-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 10px 8px 14px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper)}
.phn-row.free{grid-template-columns:auto;justify-content:center;padding:6px 10px}
.phn-row.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 10%,var(--paper))}
.phn-row.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 7%,var(--paper))}
.phn-clue{font-size:17px;line-height:1.35}
.phn-wd{display:flex;align-items:center;gap:4px}
.phn-say{appearance:none;font:700 28px var(--text);color:var(--ink);background:transparent;border:0;border-bottom:3px solid var(--line2);border-radius:8px 8px 3px 3px;min-height:52px;min-width:46px;padding:0 6px;cursor:pointer;touch-action:manipulation}
.phn-say:hover{background:var(--bg2)}
.phn-e{appearance:none;min-width:52px;min-height:52px;padding:0 6px;font:700 16px var(--text);color:var(--ink3);background:var(--paper);border:2px dashed var(--line2);border-radius:10px;cursor:pointer;touch-action:manipulation}
.phn-e[aria-pressed=true]{font-size:28px;color:var(--subj);border-style:solid;border-color:var(--subj);background:var(--soft)}
.phn-cl{display:grid;gap:14px;justify-items:center}
.phn-cl-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px}
.phn-cl-word{font:700 34px var(--text);text-align:center}
.phn-cl-word i{font-style:normal;color:var(--ink3);padding:0 6px}
.phn-clap{appearance:none;display:grid;place-items:center;align-content:center;gap:2px;width:104px;height:104px;border-radius:50%;border:0;background:var(--subj);color:var(--on);font:700 20px var(--text);cursor:pointer;touch-action:manipulation;box-shadow:0 4px 0 color-mix(in srgb,var(--subj) 55%,var(--ink))}
.phn-clap:active{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--subj) 55%,var(--ink))}
.phn-clap svg{width:34px;height:16px}
.phn-dots{display:flex;gap:10px;justify-content:center;min-height:22px}
.phn-dots i{width:22px;height:22px;border-radius:50%;background:var(--subj)}
.phn-cl.right .phn-dots i{background:var(--ok)}
.phn-cl.wrong .phn-dots i{background:var(--shu)}
@media (prefers-reduced-motion:no-preference){.phn-dots i.new{animation:phn-pop .25s ease-out}}
@keyframes phn-pop{from{transform:scale(.3)}to{transform:scale(1)}}
`);

  /* ---------- sounds: what each tile says when tapped ---------- */
  /** A word that has the sound, for each spelling. Single letters: a word that starts with that sound. */
  const CUE = {
    sh: 'sheep', ch: 'chin', th: 'thin', wh: 'when', ph: 'photo', ck: 'sock', ng: 'sing',
    ai: 'snail', ay: 'day', ee: 'bee', ea: 'eat', oa: 'coat', ow: 'slow', igh: 'night', y: 'fly',
    ar: 'star', or: 'corn', er: 'her', ir: 'girl', ur: 'nurse',
    a: 'apple', b: 'bat', c: 'cat', d: 'dog', e: 'egg', f: 'fan', g: 'gum', h: 'hat', i: 'ink', k: 'king',
    l: 'leg', m: 'mat', n: 'net', o: 'octopus', p: 'pig', r: 'red', s: 'sun', t: 'top', u: 'umbrella', w: 'wet',
  };
  /** Spellings that can make the same sound. */
  const SAME = [['ai', 'ay'], ['ee', 'ea'], ['oa', 'ow'], ['igh', 'y'], ['er', 'ir', 'ur'], ['ck', 'k', 'c']];
  const same = (a, b) => a !== b && SAME.some((g) => g.includes(a) && g.includes(b));
  // Letters are said by name ("S H"), then a word that has the sound, so a voice that cannot say a bare sound still helps.
  const cueFor = (t, cues) => (cues && cues[t]) || (CUE[t] ? `${t.toUpperCase().split('').join(' ')}, as in ${CUE[t]}.` : t);
  const hear = (text) => { if (text && S.canSpeak()) S.speak(text); };

  /* ---------- phn-boxes: sound boxes ----------
     cfg: sounds ['sh','i','p'] in order (an entry may be a list of spellings that will do), tiles (the bank,
          in any order; defaults to the sounds), given [box indices shown already filled], say ('ship', said by
          Hear the word and by read aloud), unit ('sound' or 'beat'), cues { tile: 'what to say on a tap' },
          wrong { tile: 'message' } or { 'box:tile': 'message' } (box counted from 0) for one box only.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('phn-boxes', (host, cfg, ctx) => {
    const live = !ctx.figure && !ctx.free;
    const want = cfg.sounds.map((s) => (Array.isArray(s) ? s : [s]));
    const given = new Set(cfg.given || []);
    const tiles = cfg.tiles || want.filter((_, k) => !given.has(k)).map((s) => s[0]);
    const unit = cfg.unit || 'sound';
    const put = want.map(() => null);
    const marks = want.map(() => '');
    let locked = false;
    const w = el('div', 'phn');
    w.innerHTML = `${cfg.say && S.canSpeak() ? `<button type="button" class="btn small phn-hear">${S.SPEAK_SVG}<span>Hear the word</span></button>` : ''}<div class="phn-boxes" role="group" aria-label="One box for each ${unit}"></div><div class="phn-bank" role="group" aria-label="Tiles"></div><div class="phn-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const boxesEl = w.querySelector('.phn-boxes'), bankEl = w.querySelector('.phn-bank'), noteEl = w.querySelector('.phn-note');
    const TAP = `Tap a tile to put it in the next box. One box for each ${unit}.`;
    const note = (t) => { noteEl.textContent = t; };
    want.forEach((s, k) => {
      const b = el(given.has(k) ? 'span' : 'button', `phn-box${given.has(k) ? ' given' : ''}`, given.has(k) ? esc(s[0]) : '');
      if (!given.has(k)) { b.type = 'button'; b.dataset.k = k; }
      boxesEl.appendChild(b);
    });
    S.shuffled(tiles, tiles.join('|') + (cfg.say || '')).forEach(([t, i]) => {
      const b = el('button', 'phn-tile', esc(t)); b.type = 'button'; b.dataset.i = i; bankEl.appendChild(b);
    });
    const boxEls = [...boxesEl.children], tileEls = [...bankEl.children];
    const open = () => want.map((_, k) => k).filter((k) => !given.has(k) && put[k] == null);
    function paint() {
      const cur = open()[0];
      boxEls.forEach((b, k) => {
        if (given.has(k)) return;
        const t = put[k] == null ? '' : tiles[put[k]];
        b.textContent = t;
        b.className = `phn-box${t ? ' full' : ''}${k === cur ? ' cur' : ''}${marks[k] ? ' ' + marks[k] : ''}`;
        b.setAttribute('aria-label', `Box ${k + 1}: ${t || 'empty'}`);
      });
      tileEls.forEach((b) => { const used = put.includes(+b.dataset.i); b.classList.toggle('used', used); b.disabled = used; });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      if (ev.target.closest('.phn-hear')) { hear(cfg.say); return; }
      const tb = ev.target.closest('.phn-tile');
      if (tb) {
        const i = +tb.dataset.i, t = tiles[i];
        hear(cueFor(t, cfg.cues));
        const k = open()[0];
        if (k == null) { note('Every box is full. Tap a box to take its tile out.'); return; }
        put[k] = i; marks.fill(''); S.sfx('tap');
        const left = open().length;
        note(`“${t}” is in box ${k + 1}. ${left ? `${left} ${left === 1 ? 'box' : 'boxes'} to go.` : 'Every box is full.'}`);
        paint(); ctx.changed();
        if (ev.detail === 0) { const f = tileEls.find((b) => !b.disabled) || boxEls[k]; if (f && f.focus) f.focus({ preventScroll: true }); }
        return;
      }
      const bb = ev.target.closest('.phn-box[data-k]');
      if (bb) {
        const k = +bb.dataset.k;
        if (put[k] == null) return;
        const t = tiles[put[k]];
        put[k] = null; marks.fill(''); S.sfx('tap');
        note(`“${t}” is back with the tiles.`);
        paint(); ctx.changed();
      }
    });
    note(TAP); paint();

    /** Why the tile in box k does not fit, without naming the one that does. */
    function whyNot(k) {
      const t = tiles[put[k]], w0 = want[k][0];
      const own = cfg.wrong && (cfg.wrong[`${k}:${t}`] || cfg.wrong[t]);
      if (own) return own;
      if (t.length === 1 && t !== 'y' && CUE[t] && w0.length > 1 && w0.includes(t) && !same(t, w0)) {
        return `On its own, “${t}” says the sound at the start of ${CUE[t]}. Listen again: which tile makes the whole sound in box ${k + 1}?`;
      }
      if (want.some((s, j) => j !== k && s.includes(t))) return `“${t}” is in this word, but not in box ${k + 1}. Say the word slowly, one ${unit} at a time.`;
      if (want[k].some((x) => same(t, x))) return `“${t}” can make this sound too, but this word uses another spelling.`;
      return `Say the word slowly. Which tile makes the ${unit} in box ${k + 1}?`;
    }
    const done = () => note(`${want.map((s) => s[0]).join(', ')}${cfg.say ? `: ${cfg.say}.` : '.'}`);

    return {
      speak: () => (cfg.say ? `The word is ${cfg.say}` : ''),
      ready: () => open().length === 0,
      check() {
        if (!live) return { ok: true };
        let first = -1;
        want.forEach((s, k) => {
          if (given.has(k)) return;
          const ok = put[k] != null && s.includes(tiles[put[k]]);
          marks[k] = ok ? 'right' : 'wrong';
          if (!ok && first < 0) first = k;
        });
        paint();
        if (first < 0) { done(); return { ok: true }; }
        note('The boxes marked need another look.');
        return { ok: false, msg: whyNot(first) };
      },
      retry() {
        want.forEach((_, k) => { if (marks[k] === 'wrong') put[k] = null; });
        marks.fill(''); note(TAP); paint();
      },
      reveal() {
        put.fill(null);
        want.forEach((s, k) => {
          if (given.has(k)) return;
          const i = tiles.findIndex((t, j) => s.includes(t) && !put.includes(j));
          put[k] = i < 0 ? null : i;
          marks[k] = 'right';
        });
        paint(); done();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- phn-magic: add the magic e ----------
     cfg: rows [{ base: 'cap', clue: 'You wear it on your head.', e: false }]. e says whether the word should
          end with the magic e. Rows with no e, or ctx.figure or ctx.free, make a free board: nothing is marked.
          wrong: a message for a wrong row (optional). */
  S.widget('phn-magic', (host, cfg, ctx) => {
    const rows = cfg.rows.map((r) => ({ base: r.base, clue: r.clue || '', want: typeof r.e === 'boolean' ? r.e : null, on: false, mark: '' }));
    const live = !ctx.figure && !ctx.free && rows.some((r) => r.want != null);
    let touched = false, locked = false;
    const word = (r) => r.base + (r.on ? 'e' : '');
    const vowel = (b) => (b.match(/[aeiou](?=[^aeiou]*$)/) || ['a'])[0];
    const w = el('div', 'phn');
    w.innerHTML = `<div class="phn-mg" style="width:100%">${rows.map((r, k) => `<div class="phn-row${r.clue ? '' : ' free'}">${r.clue ? `<div class="phn-clue">${r.clue}</div>` : ''}<div class="phn-wd"><button type="button" class="phn-say" data-say="${k}"></button><button type="button" class="phn-e" data-e="${k}" aria-pressed="false"></button></div></div>`).join('')}</div><div class="phn-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const rowEls = [...w.querySelectorAll('.phn-row')], noteEl = w.querySelector('.phn-note');
    const TAP = 'Tap a box to add an e or take it away. Tap a word to hear it.';
    const note = (t) => { noteEl.textContent = t; };
    function paint() {
      rows.forEach((r, k) => {
        const re = rowEls[k];
        re.className = `phn-row${r.clue ? '' : ' free'}${r.mark ? ' ' + r.mark : ''}`;
        const sb = re.querySelector('.phn-say'), eb = re.querySelector('.phn-e');
        sb.textContent = r.base; sb.setAttribute('aria-label', `Hear ${word(r)}`);
        eb.textContent = r.on ? 'e' : '+ e'; eb.setAttribute('aria-pressed', String(r.on));
        eb.setAttribute('aria-label', r.on ? `Take the e off ${word(r)}` : `Add an e to ${r.base}`);
      });
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const sb = ev.target.closest('[data-say]');
      if (sb) { const r = rows[+sb.dataset.say]; hear(word(r)); note(`You heard “${word(r)}”.`); return; }
      const eb = ev.target.closest('[data-e]');
      if (!eb) return;
      const r = rows[+eb.dataset.e], v = vowel(r.base);
      r.on = !r.on; touched = true; rows.forEach((x) => { x.mark = ''; });
      S.sfx('tap'); hear(word(r));
      note(r.on ? `“${r.base}” becomes “${word(r)}”. The ${v} now says its name.` : `“${r.base}e” becomes “${r.base}”. Without the e, the ${v} is short again.`);
      paint(); ctx.changed();
    });
    note(TAP); paint();
    return {
      speak: () => rows.map((r) => (r.clue ? `${r.clue} ${word(r)}` : word(r))).join('. '),
      ready: () => touched || !live,
      check() {
        if (!live) return { ok: true };
        let bad = 0;
        rows.forEach((r) => { if (r.want == null) return; const ok = r.on === r.want; r.mark = ok ? 'right' : 'wrong'; if (!ok) bad++; });
        paint();
        if (!bad) { note(rows.map(word).join(', ') + '.'); return { ok: true }; }
        note(bad === 1 ? 'The row marked needs another look.' : 'The rows marked need another look.');
        return { ok: false, msg: cfg.wrong || (bad === 1 ? 'Say the word in the marked row out loud. Does it match its clue?' : 'Say the words in the marked rows out loud. Does each one match its clue?') };
      },
      retry() { rows.forEach((r) => { r.mark = ''; }); note(TAP); paint(); },
      reveal() { rows.forEach((r) => { if (r.want != null) { r.on = r.want; r.mark = 'right'; } }); touched = true; note(rows.map(word).join(', ') + '.'); paint(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- phn-clap: clap the beats ----------
     cfg: word ('banana'), beats ['ba','na','na'], say (what Hear the word says; defaults to word).
     In ctx.figure or ctx.free mode nothing is marked. */
  const CLAP = '<svg viewBox="0 0 34 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M17 2v8M5 5l5 7M29 5l-5 7"/></svg>';
  S.widget('phn-clap', (host, cfg, ctx) => {
    const live = !ctx.figure && !ctx.free, MAX = 8, len = cfg.beats.length;
    let n = 0, locked = false;
    const w = el('div', 'phn-cl');
    w.innerHTML = `<div class="phn-cl-top"><div class="phn-cl-word">${esc(cfg.word)}</div>${S.canSpeak() ? `<button type="button" class="btn small phn-hear">${S.SPEAK_SVG}<span>Hear it</span></button>` : ''}</div>
      <button type="button" class="phn-clap" aria-label="Clap">${CLAP}<span>Clap</span></button>
      <div class="phn-dots" aria-hidden="true"></div><div class="phn-note" aria-live="polite"></div>
      <button type="button" class="btn quiet small phn-again" hidden>Start again</button>`;
    host.appendChild(w);
    const wordEl = w.querySelector('.phn-cl-word'), dots = w.querySelector('.phn-dots'), noteEl = w.querySelector('.phn-note'), again = w.querySelector('.phn-again');
    const TAP = 'Say the word slowly. Tap Clap once for each beat.';
    const note = (t) => { noteEl.textContent = t; };
    const times = (k) => `${k} ${k === 1 ? 'time' : 'times'}`;
    function paint(mark, added) {
      dots.innerHTML = '<i></i>'.repeat(n);
      if (added && dots.lastChild) dots.lastChild.className = 'new';
      w.classList.remove('right', 'wrong'); if (mark) w.classList.add(mark);
      again.hidden = n === 0 || !!mark;
    }
    const split = () => { wordEl.innerHTML = cfg.beats.map(esc).join('<i>·</i>'); note(`${cfg.beats.join(', ')}: ${len} ${len === 1 ? 'beat' : 'beats'}.`); };
    w.addEventListener('click', (ev) => {
      if (locked) return;
      if (ev.target.closest('.phn-hear')) { hear(cfg.say || cfg.word); return; }
      if (ev.target.closest('.phn-again')) { n = 0; S.sfx('tap'); note(TAP); paint(); ctx.changed(); w.querySelector('.phn-clap').focus({ preventScroll: true }); return; }
      if (!ev.target.closest('.phn-clap')) return;
      if (n >= MAX) { note('That is a lot of claps. Tap Start again to count again.'); return; }
      n++; S.sfx('tap');
      note(`${n} ${n === 1 ? 'clap' : 'claps'}.`);
      paint('', true); ctx.changed();
    });
    note(TAP); paint();
    return {
      speak: () => `The word is ${cfg.say || cfg.word}`,
      ready: () => n > 0,
      check() {
        if (!live) return { ok: true };
        if (n === len) { paint('right'); split(); return { ok: true }; }
        paint('wrong');
        note(`You clapped ${times(n)}.`);
        return { ok: false, msg: n < len ? `You clapped ${times(n)}. Say the word slowly. Did every beat get a clap?` : `You clapped ${times(n)}. Say the word slowly. Did you clap more than once on a beat?` };
      },
      retry() { n = 0; note(TAP); paint(); },
      reveal() { n = len; paint('right'); split(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const SEA = '<rect class="soft" x="10" y="126" width="320" height="36" rx="6"/><path class="ink" d="M20 142q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".5"/>';
  const SUN = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="16"/>`;
  S.scene('phn-ship', `${SUN(292, 36)}${SEA}
    <path class="dye" d="M66 100h208l-30 36H96z"/>
    <rect class="paper" x="110" y="72" width="110" height="28" rx="3"/>
    <circle class="dot" cx="132" cy="86" r="4"/><circle class="dot" cx="165" cy="86" r="4"/><circle class="dot" cx="198" cy="86" r="4"/>
    <path class="fill" d="M150 72V44h22v28z"/><rect class="shu" x="151" y="45" width="20" height="8"/>
    <path class="ink" d="M162 36q-10-8 0-16t2-14" opacity=".5"/>`);
  S.scene('phn-boat', `${SUN(60, 40)}${SEA}
    <path class="dye" d="M100 112h150l-24 26H124z"/><path class="ink" d="M176 112V28"/>
    <path class="paper" d="M180 34l52 72h-52z"/><path class="paper" d="M172 46v60h-40z"/>`);
  S.scene('phn-duck', `<rect class="soft" x="10" y="128" width="320" height="34" rx="6"/>
    <path class="fill" d="M118 114c0-16 22-20 52-19 30 1 46-6 64-16 4 26-4 54-44 57h-42c-18 0-30-9-30-22z"/>
    <circle class="fill" cx="130" cy="78" r="21"/><path class="kin" d="M111 73l-22 7 22 7z"/><path class="ink" d="M111 73l-22 7 22 7"/>
    <circle class="dot" cx="126" cy="73" r="2.6"/><path class="ink" d="M160 112q22 14 46 0"/>
    <path class="ink" d="M40 146q12-6 24 0M270 150q12-6 24 0" opacity=".5"/>`);
  S.scene('phn-chick', `${G}
    <path class="paper" d="M214 160c-4-14 0-30 12-36l6 10 8-10 8 10 6-8c8 8 10 22 6 34z"/>
    <circle class="kin" cx="160" cy="122" r="32"/><circle class="ink" cx="160" cy="122" r="32"/>
    <circle class="kin" cx="160" cy="76" r="22"/><circle class="ink" cx="160" cy="76" r="22"/>
    <circle class="dot" cx="152" cy="72" r="2.6"/><circle class="dot" cx="168" cy="72" r="2.6"/>
    <path class="shu" d="M154 80l6 9 6-9z"/><path class="ink" d="M150 154v6M170 154v6M140 116q-8 8 0 16"/>`);
  S.scene('phn-ring', `<circle class="kin" cx="170" cy="112" r="44"/><circle cx="170" cy="112" r="33" style="fill:var(--paper)"/>
    <circle class="ink" cx="170" cy="112" r="44"/><circle class="ink" cx="170" cy="112" r="33"/>
    <path class="dye" d="M150 58l9-16h22l9 16-20 22z"/><path class="ink" d="M150 58h40M164 42l6 38M176 42l-6 38"/>
    <path class="ink" d="M210 40l8-8M216 54h10M202 28l2-10" opacity=".6"/>`);
  S.scene('phn-phone', `<rect class="paper" x="138" y="20" width="68" height="132" rx="12"/>
    <rect class="soft" x="146" y="36" width="52" height="94" rx="3"/><circle class="dot" cx="172" cy="141" r="4"/>
    <circle class="dye" cx="172" cy="100" r="13"/><path class="ink" d="M156 52h32M156 62h22"/>
    <path class="ink" d="M224 62q12 18 0 36M238 50q22 30 0 60M120 62q-12 18 0 36M106 50q-22 30 0 60"/>`);
  S.scene('phn-fish', `<rect class="soft" x="10" y="14" width="320" height="148" rx="10"/>
    <path class="dye" d="M160 68l14-22 18 26z"/><path class="dye" d="M112 92l-36-28v56z"/>
    <path class="dye" d="M110 92c20-30 82-36 122 0-40 36-102 30-122 0z"/>
    <circle class="paper" cx="206" cy="86" r="7"/><circle class="dot" cx="208" cy="86" r="3"/>
    <path class="ink" d="M186 76q9 16 0 32"/>
    <circle class="ink" cx="252" cy="62" r="6"/><circle class="ink" cx="264" cy="42" r="4"/><circle class="ink" cx="250" cy="28" r="3"/>`);
  S.scene('phn-tree', `${G}<path class="fill" d="M161 160v-58h18v58z"/>
    <path class="dye" d="M128 112c-24 0-32-30-12-42-2-24 24-38 42-28 10-18 40-16 48 4 22-2 34 20 26 36 12 16-2 36-20 30z"/>`);
  S.scene('phn-light', `<path class="kin" d="M170 26c-26 0-44 20-44 42 0 16 10 26 18 34 5 5 7 10 7 16h38c0-6 2-11 7-16 8-8 18-18 18-34 0-22-18-42-44-42z"/>
    <path class="ink" d="M170 26c-26 0-44 20-44 42 0 16 10 26 18 34 5 5 7 10 7 16h38c0-6 2-11 7-16 8-8 18-18 18-34 0-22-18-42-44-42z"/>
    <path class="ink" d="M160 112v-14l10-12 10 12v14"/>
    <rect class="fill" x="150" y="118" width="40" height="22" rx="4"/><path class="ink" d="M150 126h40M150 133h40"/>
    <path class="fill" d="M160 140h20l-4 9h-12z"/>
    <path class="ink" d="M108 52l-14-8M104 76h-16M232 52l14-8M236 76h16M126 22l-10-10M214 22l10-10"/>`);
  S.scene('phn-car', `${G}<path class="dye" d="M60 140v-24c0-8 6-12 14-12h28l22-26h86l26 26h20c8 0 14 6 14 14v22z"/>
    <path class="paper" d="M132 84h34v20h-50zM176 84h28l18 20h-46z"/>
    <circle class="paper" cx="110" cy="142" r="17"/><circle class="dot" cx="110" cy="142" r="6"/>
    <circle class="paper" cx="232" cy="142" r="17"/><circle class="dot" cx="232" cy="142" r="6"/>
    <rect class="kin" x="262" y="120" width="10" height="7" rx="2"/>`);
  S.scene('phn-fork', `<g transform="rotate(18 170 86)"><path class="paper" d="M150 20V60C150 70 158 78 164 80V146A6 6 0 0 0 176 146V80C182 78 190 70 190 60V20H184V56H179V20H173V56H167V20H161V56H156V20Z"/></g>`);
  S.scene('phn-bird', `<path class="fill" d="M30 126q140-12 280 2v8q-140-12-280-2z"/><path class="ink" d="M100 128l-16 14M250 132l14 12"/>
    <path class="dye" d="M150 94c0-16 20-20 40-16 20 4 30 16 56 34-22 0-32 4-46 6-24 6-50-4-50-24z"/>
    <circle class="dye" cx="148" cy="78" r="18"/><path class="kin" d="M131 74l-16 6 16 5z"/><path class="ink" d="M131 74l-16 6 16 5"/>
    <circle class="dot" cx="144" cy="74" r="2.6"/><path class="ink" d="M170 96q16 16 34 6M176 120v6M190 120v6"/>`);
  S.scene('phn-letter', `<rect class="paper" x="90" y="40" width="160" height="100" rx="6"/><path class="ink" d="M90 46l80 52 80-52"/>
    <rect class="dye" x="212" y="52" width="26" height="30" rx="2"/><path class="ink" d="M106 120h40M106 128h28"/>`);

  /* ---------- the topic ---------- */
  const boxes = (sounds, tiles, say, more) => ({ type: 'phn-boxes', sounds, tiles, say, ...(more || {}) });
  const FILL = 'Fill the boxes for the word in the picture.';

  window.Studio.topic({
    id: 'e-phon', subject: 'english', title: 'Sounds and spelling',
    unit: 'Words and sounds',
    blurb: 'Hear the sounds in a word and spell them: two letters that make one sound, long vowel sounds, the magic e and the bossy r. Clap the beats in a word, and find words that rhyme.',
    badge: { name: 'Sound speller', glyph: 'words' },
    lessons: [
      {
        id: 'two', title: 'Two letters, one sound', mins: 5,
        goal: 'Hear and spell sounds made by two letters together: sh, ch, th, wh, ph, ck and ng.',
        screens: [
          { type: 'widget', fig: pic('phn-ship', 'A ship with a funnel, sailing on the sea'),
            text: 'Say ship slowly. There is one box for each sound you hear.', ask: 'Fill the boxes to spell ship.',
            widget: boxes(['sh', 'i', 'p'], ['s', 'h', 'sh', 'i', 'p'], 'ship'),
            hint: 'Say the first sound of ship. Is it one sound, or two?',
            why: 'Ship has three sounds: sh, i, p. The letters s and h work together to make one sound.' },
          { type: 'say', title: 'Two letters, one sound',
            text: ['Some letters work together to make one sound. The letters s and h make sh, as in ship.', 'Listen for these too: ch, th, wh, ph, ck and ng.'],
            fig: grid([['sh', 'ship'], ['ch', 'chip'], ['th', 'thin'], ['wh', 'when'], ['ph', 'phone'], ['ck', 'duck'], ['ng', 'ring']]) },
          { type: 'choice', fig: pic('phn-duck', 'A duck swimming on a pond'), ask: 'Which spelling names the picture?',
            options: ['duck', 'duk', 'duc'], answer: 0, cols: true,
            wrong: { 1: 'duk has the right sounds. Short words like this often end with two letters for that last sound, like sock and back.', 2: 'duc has the right sounds. Short words like this often end with two letters for that last sound, like sock and back.' },
            hint: 'Think of how sock and back end.',
            why: 'Duck ends with ck. After a short sound, like the u in duck, the last sound is often spelt ck.' },
          { type: 'widget', fig: pic('phn-chick', 'A small chick next to a broken egg shell'), ask: FILL,
            widget: boxes(['ch', 'i', 'ck'], ['ch', 'c', 'h', 'i', 'ck', 'k'], 'chick', {
              wrong: { '2:c': '“c” can make this last sound, but this word ends like duck.', '2:k': '“k” can make this last sound, but this word ends like duck.' } }),
            hint: 'Listen to the first sound and the last sound. Are they made by one letter or two?',
            why: 'Chick has three sounds: ch, i, ck. It starts with two letters and ends with two letters.' },
          { type: 'fill', ask: 'Which letters start the number?', template: 'I have <span class="phn-nw">{0}ree</span> pencils.', bank: ['th', 't', 'f'], answers: ['th'],
            wrong: { t: 'That makes tree, which is a plant. Which letters make the word a number?', f: 'That makes free, which means you do not pay. Which letters make the word a number?' },
            hint: 'Put your tongue between your teeth and say the number.',
            why: 'Three starts with th. To say th, put your tongue between your teeth.' },
          { type: 'fill', ask: 'Which letters start this asking word?', template: '<span class="phn-nw">{0}ere</span> is my bag?', bank: ['Wh', 'W', 'H'], answers: ['Wh'],
            wrong: { W: 'That makes were, as in “we were late”. It does not ask anything. Think of other asking words: how do they start?', H: 'That makes here. It tells a place, but it does not ask. Think of other asking words: how do they start?' },
            hint: 'Think of other asking words. How do they start?',
            why: 'Where starts with wh, like what, when and why.' },
          { type: 'widget', fig: pic('phn-ring', 'A gold ring with a shiny stone'), ask: FILL,
            widget: boxes(['r', 'i', 'ng'], ['r', 'i', 'n', 'g', 'ng'], 'ring'),
            hint: 'Listen to the very end of the word. Is it one letter, or two?',
            why: 'Ring has three sounds: r, i, ng. The letters n and g work together at the end.' },
          { type: 'choice', fig: pic('phn-phone', 'A mobile phone, ringing'), text: 'Here is a new pair. Sometimes p and h work together to say f.',
            ask: 'Which spelling names the picture?', options: ['phone', 'fone', 'foan'], answer: 0, cols: true,
            wrong: { 1: 'fone has the right sounds. Read the line above again: which two letters can say f?', 2: 'foan is a good try at the o sound. Now look at the first sound: which two letters can say f?' },
            hint: 'Which two letters can say f?',
            why: 'Phone starts with ph. Here p and h work together to say f, as in photo.' },
          { type: 'widget', text: 'Now find them in a sentence.', ask: 'Tap every word that has two letters making one sound.',
            widget: { type: 'mark', text: 'A fish and a duck swim past a ship.', answers: [1, 4, 8], what: 'word to find', whats: 'words to find',
              notes: { swim: 'In swim you hear s, then w. Each letter makes its own sound.', past: 'In past you hear s, then t. Each letter makes its own sound.', and: 'In and you hear n, then d. Each letter makes its own sound.', a: 'A is just one letter.' } },
            hint: 'Say each word slowly. Listen for one sound made by two letters.',
            why: 'Fish and ship have sh. Duck has ck. In swim and past, each letter makes its own sound.' },
        ],
        takeaways: ['Some letters work together to make one sound: sh, ch, th, wh, ph, ck and ng.', 'Ship has three sounds, sh, i and p, so it has three boxes.', 'ck often ends a short word, like duck. ph can say f, as in phone.'],
        say: { prompt: 'In your own words: what sound do s and h make together? Give a word with that sound.', ref: 'The letters s and h work together to make one sound, sh, as in ship and fish.' },
      },
      {
        id: 'long', title: 'Long vowel sounds', mins: 5,
        goal: 'Spell long vowel sounds that have more than one spelling: ai and ay, ee and ea, oa and ow, igh and y.',
        screens: [
          { type: 'multi', fig: pic('rain', 'A child holding an umbrella in the rain'), text: 'Say rain slowly. Listen to the sound in the middle.',
            ask: 'Which words have that same sound?', options: ['play', 'tail', 'cat', 'day', 'man'], answers: [0, 1, 3], cols: true,
            hint: 'Say each word, then say rain. Listen for the same sound.',
            why: 'Play, tail and day share the sound in rain: the a says its name. Cat and man have a short a.' },
          { type: 'say', title: 'Long vowel sounds',
            text: `The ${term('vowels')} are a, e, i, o and u. In rain and play, the a says its name. This is a ${term('long vowel sound')}. It has two spellings.`,
            fig: grid([['ai', 'in the middle: rain, tail'], ['ay', 'at the end: play, day']]) },
          { type: 'widget', fig: pic('rain', 'A child holding an umbrella in the rain'), ask: FILL,
            widget: boxes(['r', 'ai', 'n'], ['r', 'ai', 'ay', 'a', 'n'], 'rain', {
              wrong: { ay: '“ay” makes this sound at the end of a word, like day. Is the sound at the end of this word?' } }),
            hint: 'Where is the long sound: in the middle or at the end?',
            why: 'Rain has three sounds: r, ai, n. The long sound is in the middle, so it is spelt ai.' },
          { type: 'fill', ask: 'Which letters finish the word?', template: 'We <span class="phn-nw">pl{0}</span> football after school.', bank: ['ay', 'ai', 'a'], answers: ['ay'],
            wrong: { ai: 'ai is for this sound in the middle of a word, like rain. Where is the sound here?', a: 'With only a, the word does not say the name of a. Which two letters make that sound?' },
            hint: 'The long sound comes at the very end of the word.',
            why: 'Play ends with the long sound, so it is spelt ay, like day and say.' },
          { type: 'say', title: 'More long vowel sounds',
            text: 'The vowels e, i and o can say their names too. Each of these sounds has more than one spelling.',
            fig: grid([['ee, ea', 'tree, sea'], ['oa, ow', 'boat, snow'], ['igh, y', 'light, sky']]) },
          { type: 'widget', fig: pic('phn-tree', 'A tall tree'), ask: FILL,
            widget: boxes(['t', 'r', 'ee'], ['t', 'r', 'ee', 'ea', 'e'], 'tree', {
              wrong: { ea: '“ea” makes this sound in sea and eat. This word is spelt like bee and see.' } }),
            hint: 'Say the word slowly. The last sound says the name of e.',
            why: 'Tree has three sounds: t, r, ee. Bee, see and three are spelt with ee too.' },
          { type: 'choice', fig: pic('phn-light', 'A light bulb, shining'), ask: 'Which spelling names the picture?',
            options: ['light', 'lite', 'lit'], answer: 0, cols: true,
            wrong: { 1: 'lite sounds right. But this word is spelt like night and right.', 2: 'lit has a short i, as in sit. Listen: this word says the name of i.' },
            hint: 'Does the i say its name? Think of how night is spelt.',
            why: 'Light is spelt l, igh, t. The letters igh say the name of i, as in night and high.' },
          { type: 'choice', fig: pic('phn-boat', 'A small boat with a sail, on the water'),
            text: [`Words that ${term('rhyme')} end with the same sound, like rain and train.`, 'They are often spelt the same way at the end, too.'],
            ask: 'Which word rhymes with the word for the picture?', options: ['coat', 'boot', 'bat'], answer: 0, cols: true,
            wrong: { 1: 'Boot and boat start the same, but rhyming words end the same. Listen to the end of each word.', 2: 'Bat and boat start the same, but bat has a short a. Rhyming words end with the same sound.' },
            hint: 'Say the word for the picture, then each word. Which one ends the same way?',
            why: 'Boat and coat rhyme. They end with the same sound, and both are spelt with oa.' },
          { type: 'fill', text: 'If you can spell night, you can spell words that rhyme with it.', ask: 'Which letters finish the word?',
            template: 'The sun is very <span class="phn-nw">br{0}t</span> today.', bank: ['igh', 'i', 'y'], answers: ['igh'],
            wrong: { i: 'That makes brit, with a short i, as in sit. Which word in the line above rhymes with this one?', y: 'y says the name of i at the end of a word, like sky. Here the sound is in the middle.' },
            hint: 'Which word in the line above rhymes with this one?',
            why: 'Bright rhymes with night and light, so it is spelt the same way, with igh.' },
        ],
        takeaways: ['A long vowel sound says the name of the letter, like the a in rain.', 'One sound can have more than one spelling: ai or ay, ee or ea, oa or ow, igh or y.', 'Rhyming words end with the same sound, and are often spelt the same way.'],
        say: { prompt: 'In your own words: how can you spell the sound in rain and play? Where does each spelling go?', ref: 'It can be spelt ai or ay. ai is often in the middle of a word, like rain. ay is often at the end, like play.' },
      },
      {
        id: 'magic', title: 'The magic e', mins: 5,
        goal: 'Add a magic e to make the vowel say its name: cap and cape, kit and kite.',
        screens: [
          { type: 'widget', text: 'Tap a box to add an e, or take it away. Listen to the word change.', ask: 'Make each word match its clue.',
            widget: { type: 'phn-magic', rows: [{ base: 'cap', clue: 'You wear it on your head.', e: false }, { base: 'cap', clue: 'It flies out behind a superhero.', e: true }] },
            hint: 'Add an e to a word and listen to the new word. Which one is a cloak?',
            why: 'A cap is a hat. Add an e and cap becomes cape. The e makes the a say its name.' },
          { type: 'say', title: 'The magic e',
            text: [`An e at the end of a word can make the vowel before it say its name. The e itself is quiet.`, `This is the ${term('magic e')}.`],
            fig: pairs([['cap', 'cape'], ['kit', 'kite'], ['hop', 'hope'], ['tub', 'tube']]) },
          { type: 'choice', fig: pic('cake', 'A birthday cake with three candles'), ask: 'Which spelling names the picture?',
            options: ['cake', 'cak', 'caik'], answer: 0, cols: true,
            wrong: { 1: 'cak would say the a as in cat. What makes the a say its name?', 2: 'caik sounds right. But this word is spelt like make and bake.' },
            hint: 'Does the a say its name? What can make it do that?',
            why: 'Cake ends with a magic e. The e makes the a say its name.' },
          { type: 'widget', ask: 'Make each word match its clue.',
            widget: { type: 'phn-magic', rows: [{ base: 'kit', clue: 'You fly it on a windy day.', e: true }, { base: 'tap', clue: 'Water comes out of it.', e: false }, { base: 'tap', clue: 'You stick paper with it.', e: true }] },
            hint: 'Tap each word to hear it. Does it match the clue?',
            why: 'You fly a kite. Water comes out of a tap. You stick paper with tape.' },
          { type: 'widget', text: 'Ben wrote this sentence. One word is missing its magic e.', ask: 'Tap the word that needs a magic e.',
            widget: { type: 'mark', text: 'I can see a kit in the sky.', answers: [4], what: 'word that needs a magic e', whats: 'words that need a magic e',
              notes: { see: 'See is spelt right. The ee already says the name of e.', sky: 'Sky is spelt right. The y says the name of i.', can: 'Can is right here. Its a is short, as in cat.', I: 'I is spelt right. It is always a capital letter.', in: 'In is right. Its i is short.', a: 'A is spelt right.', the: 'The is spelt right.' } },
            hint: 'Read each word just as it is written. Which one does not match the picture in your head?',
            why: 'Kit should be kite. A kite flies in the sky, and the magic e makes the i say its name.' },
          { type: 'fill', ask: 'Which word fits?', template: 'I {0} it will not rain today.', bank: ['hope', 'hop', 'hoep'], answers: ['hope'],
            wrong: { hop: 'Hop is what a frog does. Which word means you want something to happen?', hoep: 'hoep sounds right, but the magic e goes at the very end of the word.' },
            hint: 'Read the sentence with each word. Which one makes sense, and is spelt right?',
            why: 'Hope means you want something to happen. The magic e makes the o say its name.' },
          { type: 'choice', fig: pic('rain', 'A child holding an umbrella in the rain'), text: 'A magic e is one way to make a long vowel sound. It is not the only way.',
            ask: 'Which spelling names the picture?', options: ['rain', 'rane', 'ran'], answer: 0, cols: true,
            wrong: { 1: 'rane sounds right, and a magic e can make this sound. But this word is spelt like tail and snail.', 2: 'ran has a short a. It is the past of run.' },
            hint: 'Remember the spellings from the long vowel lesson.',
            why: 'Rain is spelt with ai. A magic e makes the same sound in other words, like cake and late.' },
          { type: 'widget', text: 'The magic e works with o and u too.', ask: 'Make each word match its clue.',
            widget: { type: 'phn-magic', rows: [{ base: 'not', clue: 'You write it to a friend.', e: true }, { base: 'hop', clue: 'A frog can do it.', e: false }, { base: 'tub', clue: 'Toothpaste comes in one.', e: true }] },
            hint: 'Tap each word to hear it. Does it match the clue?',
            why: 'You write a note. A frog can hop. Toothpaste comes in a tube.' },
          { type: 'write', fig: pic('kite', 'A girl flying a kite on a sunny day'),
            ask: 'Write a sentence about the picture. Use the word for the thing the girl is flying.', need: [['kite', 'kites']], min: 3,
            short: 'Add a few more words. What is the girl doing?',
            example: 'The girl flies her kite in the park.',
            hint: 'Remember the quiet letter at the end of the word.',
            why: 'Kite has a magic e. The e is quiet, but it makes the i say its name.' },
        ],
        takeaways: ['The vowels are a, e, i, o and u.', 'A magic e at the end makes the vowel say its name: cap, cape.', 'The magic e is quiet. You cannot hear it, but you must write it.'],
        say: { prompt: 'In your own words: what does a magic e do? Give an example.', ref: 'A magic e goes at the end of a word. It is quiet, but it makes the vowel say its name, like kit and kite.' },
      },
      {
        id: 'bossy', title: 'The bossy r and beats', mins: 5,
        goal: 'Spell words with ar, or, er, ir and ur, and clap the beats in a word.',
        screens: [
          { type: 'widget', fig: pic('phn-car', 'A small car'), text: 'Say car slowly. How many sounds do you hear?', ask: FILL,
            widget: boxes(['c', 'ar'], ['c', 'k', 'a', 'r', 'ar'], 'car', {
              wrong: { k: '“k” can make this first sound, but this word starts like cat and cup.' } }),
            hint: 'Listen to the sound after c. Is it one tile, or two?',
            why: 'Car has two sounds: c, ar. The a and the r work together to make ar.' },
          { type: 'say', title: 'The bossy r',
            text: [`When r comes after a vowel, it is bossy. It changes the sound of the vowel. This is the ${term('bossy r')}.`, 'Listen: car, fork, her, bird, turn.'],
            fig: grid([['ar', 'car'], ['or', 'fork'], ['er', 'her'], ['ir', 'bird'], ['ur', 'turn']]) },
          { type: 'choice', fig: pic('phn-fork', 'A fork'), ask: 'Which spelling names the picture?',
            options: ['fork', 'fok', 'frok'], answer: 0, cols: true,
            wrong: { 1: 'fok would have a short o, as in dog. Which letter changes the o sound?', 2: 'Look at the order. Does the r come before the o, or after it?' },
            hint: 'The bossy r comes after the vowel.',
            why: 'Fork is spelt f, or, k. The r comes after the o and changes its sound.' },
          { type: 'widget', fig: pic('phn-bird', 'A bird sitting on a branch'), ask: FILL,
            widget: boxes(['b', 'ir', 'd'], ['b', 'r', 'i', 'ir', 'ur', 'd'], 'bird', {
              wrong: { ur: '“ur” makes this sound too, as in turn. This word is spelt like girl and first.', '1:r': 'Listen to the order. After b, do you hear r? The bossy r comes after a vowel.' } }),
            hint: 'Say the word slowly. What comes first after b: a vowel or the r?',
            why: 'Bird is spelt b, ir, d. The r comes after the i, not before it.' },
          { type: 'fill', ask: 'Which letters finish the word?', template: 'The bus will <span class="phn-nw">t{0}n</span> left.', bank: ['ur', 'ir', 'er'], answers: ['ur'],
            wrong: { ir: 'ir makes this sound in bird and girl. This word is spelt like burn and hurt.', er: 'er makes this sound in her. This word is spelt like burn and hurt.' },
            hint: 'Think of words that rhyme with this one. How are they spelt?',
            why: 'Turn is spelt with ur, like burn and hurt. Er, ir and ur can make the same sound.' },
          { type: 'widget', text: 'Words have beats. Say banana slowly, and clap once for each beat.', ask: 'Tap Clap once for each beat in banana.',
            widget: { type: 'phn-clap', word: 'banana', beats: ['ba', 'na', 'na'] },
            hint: 'Say it slowly, like a robot.',
            why: 'Ba, na, na: banana has 3 beats.' },
          { type: 'say', title: 'Beats in a word',
            text: `Each beat in a word is a ${term('syllable')}. Clapping helps you count them. Car has 1 beat, sister has 2, and banana has 3.`,
            fig: beats([['car'], ['sis', 'ter'], ['ba', 'na', 'na']]) },
          { type: 'widget', ask: 'Tap Clap once for each beat in garden.',
            widget: { type: 'phn-clap', word: 'garden', beats: ['gar', 'den'] },
            hint: 'Put your hand under your chin and say the word. Your chin drops on each beat.',
            why: 'Gar, den: garden has 2 beats. The first beat has a bossy r.' },
          { type: 'widget', fig: pic('phn-letter', 'A letter in an envelope, with a stamp'), text: 'Long words are easier to spell one beat at a time.',
            ask: 'Spell the word for the picture. One box for each beat.',
            widget: boxes(['let', 'ter'], ['let', 'ter', 'tur', 'tir'], 'letter', {
              unit: 'beat', cues: { let: 'let', ter: 'T E R', tur: 'T U R', tir: 'T I R' },
              wrong: { tur: '“tur” sounds right. But at the end of a word, this sound is most often spelt like the end of sister and winter.', tir: '“tir” sounds right. But at the end of a word, this sound is most often spelt like the end of sister and winter.' } }),
            hint: 'Clap the word first. Then spell one beat at a time.',
            why: 'Let, ter: letter. At the end of a word, this sound is most often spelt er, as in sister, winter and water.' },
        ],
        takeaways: ['The bossy r changes the vowel before it: car, fork, her, bird, turn.', 'Er, ir and ur can make the same sound. At the end of a word it is most often er.', 'Each beat in a word is a syllable. Clap to count them, and spell long words one beat at a time.'],
        say: { prompt: 'In your own words: what does the bossy r do? Give a word with it.', ref: 'The bossy r comes after a vowel and changes its sound, like ar in car and ir in bird.' },
      },
    ],
    keyIdeas: [
      { id: 'two', text: 'Some letters work together to make <b>one sound</b>: sh, ch, th, wh, ph, ck and ng. Ship has three sounds: sh, i, p.', say: 'What sound do s and h make together?' },
      { id: 'long', text: 'A <b>long vowel sound</b> says the name of the letter. It can be spelt in more than one way: ai or ay, ee or ea, oa or ow, igh or y.', say: 'How can you spell the sound in rain and play?' },
      { id: 'rhyme', text: '<b>Rhyming words</b> end with the same sound. They often end with the same letters too: night, light, bright.', say: 'What is the same about words that rhyme?' },
      { id: 'magic', text: 'A <b>magic e</b> at the end makes the vowel say its name: cap, cape; kit, kite. The e itself is quiet.', say: 'What does a magic e do?' },
      { id: 'bossy', text: 'The <b>bossy r</b> changes the vowel before it: ar in car, or in fork, er in her, ir in bird, ur in turn.', say: 'What does the bossy r do?' },
      { id: 'beats', text: 'Each beat in a word is a <b>syllable</b>. Clap to count them: ba, na, na. Spell a long word one beat at a time.', say: 'How do you count the beats in a word?' },
    ],
    glossary: [
      { term: 'vowel', def: 'One of the letters a, e, i, o and u.' },
      { term: 'long vowel sound', def: 'A vowel sound that says the name of the letter, like the a in rain.' },
      { term: 'magic e', def: 'A quiet e at the end of a word that makes the vowel say its name: kite.' },
      { term: 'bossy r', def: 'An r after a vowel that changes the vowel’s sound: car, bird.' },
      { term: 'syllable', def: 'A beat in a word. Banana has 3: ba, na, na.' },
      { term: 'rhyme', def: 'Words rhyme when they end with the same sound: cat, hat.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'two', fig: pic('phn-fish', 'A fish swimming in water'), ask: 'Which spelling names the picture?', options: ['fish', 'fis', 'fich'], answer: 0, cols: true,
        why: 'Fish ends with sh. The letters s and h make one sound.' },
      { type: 'widget', lesson: 'two', fig: pic('phn-duck', 'A duck swimming on a pond'), ask: FILL,
        widget: boxes(['d', 'u', 'ck'], ['d', 'u', 'c', 'k', 'ck'], 'duck'),
        why: 'Duck has three sounds: d, u, ck. The last sound is spelt with two letters.' },
      { type: 'choice', lesson: 'long', text: 'It falls from the sky when it is very cold.', ask: 'Which spelling is right?', options: ['snow', 'sno', 'snoa'], answer: 0, cols: true,
        why: 'Snow ends with ow. At the end of a word, this long sound is often spelt ow, like slow and grow.' },
      { type: 'fill', lesson: 'long', ask: 'Which letters finish the word?', template: 'I can see the <span class="phn-nw">s{0}</span> from my window.', bank: ['ea', 'ee', 'e'], answers: ['ea'],
        why: 'The sea is the big water at the beach. See, with ee, is what you do with your eyes.' },
      { type: 'choice', lesson: 'magic', fig: pic('kite', 'A girl flying a kite on a sunny day'), ask: 'Which spelling names the thing she is flying?', options: ['kite', 'kit', 'kiet'], answer: 0, cols: true,
        why: 'Kite has a magic e. It makes the i say its name.' },
      { type: 'choice', lesson: 'magic', ask: 'In which word does the o say its name?', options: ['note', 'not', 'nut'], answer: 0, cols: true,
        why: 'Note has a magic e, so the o says its name. Not and nut have short vowels.' },
      { type: 'choice', lesson: 'bossy', text: 'It has wings and feathers, and it can fly.', ask: 'Which spelling is right?', options: ['bird', 'brid', 'burd'], answer: 0, cols: true,
        why: 'Bird is spelt b, ir, d. The bossy r comes after the i.' },
      { type: 'widget', lesson: 'bossy', ask: 'Tap Clap once for each beat in butterfly.',
        widget: { type: 'phn-clap', word: 'butterfly', beats: ['but', 'ter', 'fly'] },
        why: 'But, ter, fly: butterfly has 3 beats.' },
    ],
    explain: [
      { q: 'Mei wrote “brid” for bird. What needs fixing? Tell me why.',
        points: ['The r and the i are in the wrong order.', 'In bird, the r comes after the i: ir.', 'The bossy r comes after a vowel and changes its sound.'],
        model: 'It should be bird, with the r after the i. The bossy r comes after a vowel and changes its sound, so bird is spelt b, ir, d.' },
      { q: 'You cannot hear the e at the end of kite. Why do you still need to write it? Tell me why.',
        points: ['The e is a magic e.', 'It makes the i say its name.', 'Without the e, the word would be kit, with a short i.'],
        model: 'Kite needs a magic e. The e is quiet, but it makes the i say its name. Without the e, the word would be kit, which has a short i.' },
    ],
    simulate: [
      { title: 'Magic e switch', intro: 'Tap a box to add an e or take it away. Listen to each word change.',
        widget: { type: 'phn-magic', rows: [{ base: 'cap' }, { base: 'kit' }, { base: 'hop' }, { base: 'tub' }, { base: 'pin' }] },
        prompts: ['Say each word with the e, then without it.', 'Which vowel says its name when the e is there?', 'Can you think of another word that changes like these?'] },
      { title: 'Sound boxes', intro: 'Listen, then fill one box for each sound.',
        screens: [
          { type: 'widget', fig: pic('phn-boat', 'A small boat with a sail, on the water'), ask: FILL,
            widget: boxes(['b', 'oa', 't'], ['b', 'oa', 'ow', 'o', 't'], 'boat', { wrong: { ow: '“ow” makes this sound at the end of a word, like snow. Is the sound at the end of this word?' } }),
            why: 'Boat has three sounds: b, oa, t. The long sound is in the middle, so it is spelt oa.' },
          { type: 'widget', fig: pic('phn-fish', 'A fish swimming in water'), ask: FILL,
            widget: boxes(['f', 'i', 'sh'], ['f', 'i', 's', 'h', 'sh', 'ch'], 'fish'),
            why: 'Fish has three sounds: f, i, sh.' },
          { type: 'widget', fig: pic('phn-light', 'A light bulb, shining'), ask: FILL,
            widget: boxes(['l', 'igh', 't'], ['l', 'igh', 'i', 'y', 't'], 'light', { wrong: { y: '“y” says the name of i at the end of a word, like sky. Is the sound at the end of this word?' } }),
            why: 'Light has three sounds: l, igh, t.' },
          { type: 'widget', fig: pic('phn-fork', 'A fork'), ask: FILL,
            widget: boxes(['f', 'or', 'k'], ['f', 'or', 'o', 'r', 'k', 'ck'], 'fork', { wrong: { '2:ck': '“ck” comes after a short vowel, as in duck. Here the vowel sound is or.' } }),
            why: 'Fork has three sounds: f, or, k.' },
          { type: 'widget', fig: pic('shop', 'A shop with an awning and a door'), ask: FILL,
            widget: boxes(['sh', 'o', 'p'], ['s', 'h', 'sh', 'ch', 'o', 'p'], 'shop', { wrong: { ch: '“ch” makes the sound at the start of chip. Listen to the start of this word again.' } }),
            why: 'Shop has three sounds: sh, o, p.' },
        ] },
      { title: 'Beats and rhymes', intro: 'Clap the beats, then find the word that rhymes.',
        screens: [
          { type: 'widget', ask: 'Tap Clap once for each beat in computer.', widget: { type: 'phn-clap', word: 'computer', beats: ['com', 'pu', 'ter'] }, why: 'Com, pu, ter: computer has 3 beats.' },
          { type: 'choice', ask: 'Which word rhymes with tree?', options: ['bee', 'try', 'ten'], answer: 0, cols: true, why: 'Tree and bee end with the same sound, and both are spelt with ee.' },
          { type: 'widget', ask: 'Tap Clap once for each beat in rabbit.', widget: { type: 'phn-clap', word: 'rabbit', beats: ['rab', 'bit'] }, why: 'Rab, bit: rabbit has 2 beats.' },
          { type: 'choice', ask: 'Which word rhymes with day?', options: ['play', 'dry', 'den'], answer: 0, cols: true, why: 'Day and play end with the same sound, and both are spelt with ay.' },
          { type: 'widget', ask: 'Tap Clap once for each beat in caterpillar.', widget: { type: 'phn-clap', word: 'caterpillar', beats: ['cat', 'er', 'pil', 'lar'] }, why: 'Cat, er, pil, lar: caterpillar has 4 beats.' },
          { type: 'choice', ask: 'Which word rhymes with car?', options: ['star', 'corn', 'cat'], answer: 0, cols: true, why: 'Car and star end with the same sound, and both are spelt with ar.' },
        ] },
    ],
  });
})();
