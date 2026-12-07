/* NasLearn · English · Short forms (Primary 2 grammar and punctuation)
   The apostrophe in short forms (contractions) and the apostrophe s for one
   owner. Two words join into one short word, and an apostrophe stands where
   letters drop out: I am, I’m; it is, it’s; you are, you’re; we are, we’re;
   they are, they’re; I will, I’ll; he is, he’s; she is, she’s. Not words: the
   o of not drops out (isn’t, aren’t, don’t, doesn’t, didn’t, wasn’t), and
   cannot becomes can’t. The apostrophe goes where the letters were, not where
   the two words meet (don’t, not do’nt). An apostrophe sits up high and a
   comma sits on the line (I’m, not I,m). Apostrophe s for one owner: Sam’s
   bag, the cat’s tail, my mother’s phone; a name keeps its capital letter
   (Nurul’s). An s for more than one takes no apostrophe (two apples). Telling
   a short form from an owner by saying “is” in place of ’s. Short forms in
   speech bubbles, notes and messages.
   Builds on Commas and marks (e-punct) and One and many (e-plural): commas,
   end marks and plurals are pointed to, not taught again.
   Left out on purpose: its against it’s, won’t and shan’t, owners that are
   plural (the girls’ room), he’s for he has, your against you’re, and the
   word contraction beyond one line in the glossary.
   Topic scenes (prefix sht): sht-ready (Mei says I’m ready), sht-mum (Mum
   and a wet floor: Don’t run), sht-late (two children late for school),
   sht-bag (a bag with a name tag), sht-stall (a fruit stall with a blank
   sign), sht-cap (Mei in her brother’s cap), sht-shoes (shoes on a mat).
   Topic CSS classes start with sht.
   Two widgets of its own, registered here:
     sht-join  two word cards (or one, for cannot). Tap the letters that drop
               out, then Check: they fall away, the cards slide together and
               an apostrophe drops into the gap. A line of words says what
               each tap did, then both forms (do not becomes don’t). With a
               list of pairs it is a free board that joins as soon as the
               right letters are out. As a figure it shows the joined word.
     sht-put   a word, in its sentence, with a gap between every two letters;
               tap a gap to put the apostrophe there (isnt, Sams). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  /** Read a pair: ('do not', 'don’t') → the first word, the second word, and which letters of the second drop out.
      a: the word that stays whole ('' for one word, as in cannot); b: the word that loses letters;
      pre: the short form before the apostrophe; tail: after it; from, to: the dropped letters are b.slice(from, to). */
  function pairOf(full, short) {
    const parts = String(full).split(' ');
    const a = parts.length > 1 ? parts[0] : '', b = parts.length > 1 ? parts[1] : parts[0];
    const k = short.indexOf('’');
    const pre = short.slice(0, k), tail = short.slice(k + 1), keep = pre.slice(a.length);
    const from = keep.length, to = b.length - tail.length;
    if (k < 0 || !pre.startsWith(a) || !b.startsWith(keep) || !b.endsWith(tail) || to <= from) console.error('sht: cannot read the pair', full, short);
    return { a, b, pre, tail, from, to, drop: b.slice(from, to), full, short };
  }

  /* ---------- figures ---------- */
  const pairHTML = (full, short) => {
    const q = pairOf(full, short);
    const left = `${q.a ? esc(q.a) + ' ' : ''}${esc(q.b.slice(0, q.from))}<s>${esc(q.drop)}</s>${esc(q.b.slice(q.to))}`;
    return `<span>${left}</span><i aria-hidden="true">→</i><b>${esc(q.pre)}<em>’</em>${esc(q.tail)}</b>`;
  };
  const pairs = (list) => box(`<div class="sht-pairs">${list.map(([f, s]) => `<div>${pairHTML(f, s)}</div>`).join('')}</div>`);
  const owners = (list) => box(`<div class="sht-pairs">${list.map(([who, thing]) => `<div><span>${esc(who)}</span><i aria-hidden="true">→</i><b>${esc(who)}<em>’s</em> ${esc(thing)}</b></div>`).join('')}</div>`);
  const yn = (yes, no) => box(`<div class="sht-yn"><div><small>Right</small><b>${yes}</b></div><div class="no"><small>Not right</small><b>${no}</b></div></div>`);
  const note = (lines, sig) => box(`<div class="sht-note">${lines.map((l) => `<p>${l}</p>`).join('')}${sig ? `<p class="sig">${sig}</p>` : ''}</div>`);

  S.css('e-short', `
.pic-svg .sht-bt{font:700 20px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sht-tag{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sht-str{fill:none;stroke:var(--ink3);stroke-width:1.5}
.pic-svg .sht-app{fill:var(--shu);stroke:var(--ink2);stroke-width:1.6}
.pic-svg .sht-wet{fill:color-mix(in srgb,var(--malay) 22%,var(--paper));stroke:var(--line2);stroke-width:1.5}
.sht-pairs{display:grid;gap:8px;width:100%;max-width:340px;margin:0 auto}
.sht-pairs>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 12px;padding:8px 6px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font-size:26px;line-height:1.3}
.sht-pairs s{color:var(--shu);text-decoration-thickness:3px}
.sht-pairs i{font-style:normal;font-size:18px;color:var(--ink3)}
.sht-pairs b{font-weight:400}
.sht-pairs em{font-style:normal;font-weight:700;color:var(--subj);padding:0 1px}
.sht-yn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.sht-yn>div{display:grid;gap:4px;justify-items:center;padding:10px 8px;border-radius:12px;border:1.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 10%,var(--paper))}
.sht-yn>div.no{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 7%,var(--paper))}
.sht-yn small{font-size:15px;font-weight:700;color:var(--ink3)}
.sht-yn b{font:400 24px/1.3 var(--text);text-align:center}
.sht-yn .no b{text-decoration:line-through;text-decoration-color:var(--shu);text-decoration-thickness:2px}
.sht-note{position:relative;max-width:300px;margin:6px auto 2px;padding:20px 18px 14px;background:color-mix(in srgb,var(--kin) 13%,var(--paper));border:1.5px solid var(--line2);border-radius:4px;box-shadow:0 3px 0 var(--line);font-size:22px;line-height:1.45;transform:rotate(-1.2deg)}
.sht-note::before{content:"";position:absolute;top:-10px;left:50%;width:66px;height:20px;margin-left:-33px;background:color-mix(in srgb,var(--line2) 60%,transparent);border-radius:2px}
.sht-note .sig{text-align:right;color:var(--ink2)}
.sht-j{display:grid;gap:12px;justify-items:center}
.sht-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.sht-chip{appearance:none;font:700 17px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;min-height:46px;min-width:52px;padding:0 12px;cursor:pointer;touch-action:manipulation}
.sht-chip:hover{border-color:var(--ink3)}
.sht-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.sht-goal{font-size:18px;color:var(--ink2);display:flex;align-items:baseline;gap:8px}
.sht-goal b{font:700 30px var(--text);color:var(--subj)}
.sht-row{display:flex;align-items:center;justify-content:center;min-height:96px;padding:6px 0 26px}
.sht-a,.sht-b{height:62px;border:2px solid var(--line2);border-radius:12px;background:var(--paper);box-shadow:0 3px 0 var(--line);transition:border-color .3s .35s,border-width .3s .35s,border-radius .3s .35s,padding .3s .35s,background-color .3s .35s}
.sht-a{appearance:none;flex:none;font:400 34px/58px var(--text);color:var(--ink);padding:0 12px;cursor:pointer;touch-action:manipulation}
.sht-b{display:inline-flex;align-items:stretch;padding:0 2px}
.sht-sp{flex:none;width:18px;transition:width .3s .35s}
.sht-l{appearance:none;flex:none;display:block;min-width:46px;max-width:64px;padding:0;border:0;border-radius:0;background:transparent;font:400 34px/58px var(--text);color:var(--ink);text-align:center;cursor:pointer;touch-action:manipulation;overflow:visible;transition:transform .3s,opacity .3s,color .2s,min-width .3s .35s,max-width .3s .35s}
.sht-b>.sht-l~.sht-l{box-shadow:inset 1.5px 0 0 var(--line)}
@media (hover:hover){.sht-l:hover{background:var(--bg2)}}
.sht-l.out{color:var(--shu);background:transparent;opacity:.62;transform:translateY(14px) rotate(-12deg)}
.sht-l.wrong{background:color-mix(in srgb,var(--shu) 16%,var(--paper));opacity:1}
.sht-b>.sht-l.out{box-shadow:none}
.sht-ap{display:block;flex:none;overflow:hidden;max-width:0;opacity:0;font:700 40px/58px var(--text);color:var(--subj);transform:translateY(-44px);transition:max-width .3s .35s,transform .4s .7s cubic-bezier(.3,1.5,.5,1),opacity .2s .7s}
.sht-j.joined .sht-a,.sht-j.joined .sht-b{border-color:var(--subj);background:var(--soft)}
.sht-j.joined .sht-a{padding-right:0;border-right-width:0;border-radius:12px 0 0 12px}
.sht-j.joined .sht-sp{width:0}
.sht-j.joined .sht-sp+.sht-b{padding-left:0;border-left-width:0;border-radius:0 12px 12px 0}
.sht-j.joined .sht-b{padding:0 12px 0 10px}
.sht-j.joined .sht-a~.sht-b{padding-left:0}
.sht-j.joined .sht-l{min-width:0;box-shadow:none;cursor:default;background:transparent;color:var(--ink);opacity:1;transform:none}
.sht-j.joined .sht-l.out{max-width:0;opacity:0;color:var(--shu);transform:translateY(64px) rotate(-30deg)}
.sht-j.joined .sht-ap{max-width:24px;opacity:1;transform:none;margin:0 -1px 0 -4px}
.sht-j.joined .sht-a{cursor:default}
.sht-j.still *{transition:none!important}
.sht-j.fig button{pointer-events:none}
.sht-say,.sht-psay{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
.sht-again{min-height:46px}
.sht-p{display:grid;gap:12px}
.sht-ptext{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 9px;font-size:28px;line-height:62px}
.sht-wd{display:inline-flex;align-items:center;flex:none;padding:0 4px;border-bottom:3px solid var(--subj)}
.sht-c{display:block;min-width:18px;text-align:center;font:400 34px/62px var(--text);color:var(--ink)}
.sht-g{appearance:none;position:relative;z-index:1;flex:none;width:46px;height:62px;margin:0 -9px;padding:0;border:0;border-radius:10px;background:transparent;font:700 40px/62px var(--text);color:var(--subj);text-align:center;cursor:pointer;touch-action:manipulation}
.sht-g::before{content:"";position:absolute;left:50%;top:12px;width:10px;height:20px;margin-left:-5px;border:2px dashed var(--line2);border-radius:5px;box-sizing:border-box}
.sht-g:hover::before{border-color:var(--ink3)}
.sht-g.set::before{display:none}
.sht-g.right{color:var(--ok)}
.sht-g.wrong{color:var(--shu);background:color-mix(in srgb,var(--shu) 12%,transparent)}
.ls-ctl.locked .sht-j button,.ls-ctl.locked .sht-p button{cursor:default}
@media (prefers-reduced-motion:reduce){.sht-j *{transition:none!important}}
`);

  /* ---------- sht-join: tap the letters that drop out; the two words join ----------
     cfg: full ('do not' or 'cannot'), short ('don’t'). One pair, marked by Check.
          words [['I am', 'I’m'], ['do not', 'don’t'], ...]: a free board instead, with a chip for each pair;
          nothing is marked, and the words join as soon as the right letters are out.
          wrong: one message for any wrong answer, in place of the built in ones.
     The short form is shown as the goal (“Make don’t”), so she compares the two and finds what is missing.
     In ctx.free mode nothing is marked; in ctx.figure mode the joined word is shown. */
  S.widget('sht-join', (host, cfg, ctx) => {
    const list = (cfg.words || [[cfg.full, cfg.short]]).map(([f, s]) => pairOf(f, s));
    // A Play board is mounted as a figure too (with free set), so free wins over still.
    const free = !!(cfg.words || ctx.free || cfg.free);
    const still = !free && !!ctx.figure;
    const marked = !still && !free;
    let p = list[0], out = new Set(), joined = false, locked = false;
    const HELP = 'Tap the letters that drop out.';
    const w = el('div', `sht-j${still ? ' fig' : ''}`);
    w.innerHTML = `${cfg.words ? `<div class="sht-pick" role="group" aria-label="Choose two words">${list.map((q, k) => `<button type="button" class="sht-chip" data-p="${k}" aria-pressed="false">${esc(q.full)}</button>`).join('')}</div>` : ''}
      <div class="sht-goal"></div><div class="sht-row" role="group"></div><div class="sht-say" aria-live="polite"></div>
      ${free ? '<button type="button" class="btn small quiet sht-again" data-r>Start again</button>' : ''}`;
    host.appendChild(w);
    const goal = w.querySelector('.sht-goal'), row = w.querySelector('.sht-row'), sayEl = w.querySelector('.sht-say');
    const tell = (t, speak) => { sayEl.textContent = t; if (speak && S.pref('readAloud', false)) S.speak(t); };
    const want = () => { const s = new Set(); for (let i = p.from; i < p.to; i++) s.add(i); return s; };
    const same = (x, y) => x.size === y.size && [...x].every((v) => y.has(v));
    const becomes = () => `${p.full} becomes ${p.short}.`;

    function paint() {
      row.querySelectorAll('.sht-l').forEach((b) => {
        const i = +b.dataset.k, o = out.has(i);
        b.classList.toggle('out', o);
        b.tabIndex = joined || still ? -1 : 0;
        b.setAttribute('aria-label', `${p.b[i]}${o ? ', dropped out' : ''}. Tap to ${o ? 'put it back' : 'let it drop out'}.`);
      });
      const a = row.querySelector('.sht-a');
      if (a) { a.tabIndex = joined || still ? -1 : 0; a.setAttribute('aria-label', `${p.a}. This word stays whole.`); }
    }
    function build() {
      w.classList.remove('joined', 'still');
      row.innerHTML = (p.a ? `<button type="button" class="sht-a" data-a>${esc(p.a)}</button><span class="sht-sp" aria-hidden="true"></span>` : '')
        + `<span class="sht-b">${[...p.b].map((ch, i) => `${i === p.from ? '<span class="sht-ap" aria-hidden="true">’</span>' : ''}<button type="button" class="sht-l" data-k="${i}">${esc(ch)}</button>`).join('')}</span>`;
      goal.innerHTML = `Make <b>${esc(p.short)}</b>`;
      row.setAttribute('aria-label', `${p.full}. Make ${p.short}.`);
      w.querySelectorAll('.sht-chip').forEach((c) => c.setAttribute('aria-pressed', String(list[+c.dataset.p] === p)));
      paint();
    }
    function join(quiet) {
      out = want(); joined = true; paint();
      if (quiet || S.reducedMotion()) w.classList.add('still');
      w.classList.add('joined');
      row.setAttribute('aria-label', becomes());
    }
    const clearMarks = () => row.querySelectorAll('.wrong').forEach((x) => x.classList.remove('wrong'));

    w.addEventListener('click', (ev) => {
      if (locked || still) return;
      const chip = ev.target.closest('[data-p]');
      if (chip) { p = list[+chip.dataset.p]; out = new Set(); joined = false; S.sfx('tap'); build(); tell(`${p.full}. ${HELP}`); return; }
      if (ev.target.closest('[data-r]')) { out = new Set(); joined = false; S.sfx('tap'); build(); tell(`Back to ${p.full}. ${HELP}`); return; }
      if (joined) return;
      if (ev.target.closest('[data-a]')) { S.sfx('tap'); tell(`“${p.a}” stays whole. The letters that drop out are in “${p.b}”.`, true); return; }
      const b = ev.target.closest('[data-k]'); if (!b) return;
      const i = +b.dataset.k, ch = p.b[i];
      if (out.has(i)) out.delete(i); else out.add(i);
      clearMarks(); S.sfx('tap'); paint();
      let t = out.has(i) ? `The “${ch}” drops out.` : `The “${ch}” is back in.`;
      if (free) {
        const W = want();
        if (same(out, W)) { join(); t = `${becomes()} That is how we write it.`; }
        else if (out.has(i) && !W.has(i)) t += ` But look at “${p.short}”. It still has that letter.`;
      }
      tell(t, joined);
      ctx.changed();
      if (ev.detail === 0 && !joined) { const f = row.querySelector(`[data-k="${i}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    build();
    if (still) { join(true); tell(becomes()); } else tell(HELP);

    /** What a letter she dropped, that stays, shows: said kindly, without naming the letters that drop out. */
    function keptMsg(i) {
      if (i < p.from) return `Look at “${p.short}”. It still starts with “${p.pre}”, so ${p.pre.length > 1 ? 'those letters stay' : 'that letter stays'}.`;
      return `Look at “${p.short}”. It still ends with “${p.tail}”, so ${p.tail.length > 1 ? 'those letters stay' : 'that letter stays'}.`;
    }

    return {
      speak: () => (joined ? becomes() : `${p.full}. Make ${p.short}. Tap the letters that drop out.`),
      ready: () => !marked || out.size > 0,
      check() {
        if (!marked) return { ok: true };
        const W = want();
        const kept = [...out].filter((i) => !W.has(i)).sort((x, y) => x - y);
        const missing = [...W].filter((i) => !out.has(i));
        clearMarks();
        if (!kept.length && !missing.length) { join(); tell(becomes()); return { ok: true }; }
        if (kept.length) {
          kept.forEach((i) => { const b = row.querySelector(`[data-k="${i}"]`); if (b) b.classList.add('wrong'); });
          tell(kept.length === 1 ? 'The letter marked stays in.' : 'The letters marked stay in.');
          return { ok: false, msg: cfg.wrong || keptMsg(kept[0]) };
        }
        tell(missing.length === 1 ? 'One more letter drops out.' : 'More letters drop out.');
        return { ok: false, msg: cfg.wrong || `Look at “${p.short}” again. ${missing.length === 1 ? 'One more letter' : 'More letters'} of “${p.b}” ${missing.length === 1 ? 'is' : 'are'} not in it.` };
      },
      retry() {
        row.querySelectorAll('.wrong').forEach((b) => { out.delete(+b.dataset.k); b.classList.remove('wrong'); });
        paint(); tell(HELP);
      },
      reveal() { clearMarks(); join(); tell(becomes()); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- sht-put: tap the gap where the apostrophe goes ----------
     cfg: word ('isnt', the word with no apostrophe), want ('isn’t'), before and after (the words round it:
          before 'It', after 'raining.'), full ('is not') for a short form, or owner ('Sam') for an owner.
          wrong { 'is’nt': 'message' } replaces the built in message for that word.
     One apostrophe: a tap on another gap moves it, a tap on the same gap takes it away.
     In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('sht-put', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const word = cfg.word, want = cfg.want.indexOf('’');
    const pair = cfg.full ? pairOf(cfg.full, cfg.want) : null;
    if (want < 1 || cfg.want.replace('’', '') !== word) console.error('sht-put: want must be the word with one apostrophe:', word);
    let at = 0, locked = false; // the apostrophe sits just before letter number at; 0 means none yet
    const HELP = 'Tap the gap where the apostrophe goes. Tap it again to take it away.';
    const now = () => (at ? word.slice(0, at) + '’' + word.slice(at) : word);
    const sentence = () => [cfg.before, now(), cfg.after].filter(Boolean).join(' ');
    const words = (s) => (s ? String(s).trim().split(/\s+/).map((x) => `<span>${esc(x)}</span>`).join('') : '');
    const w = el('div', 'sht-p');
    w.innerHTML = `<div class="sht-ptext">${words(cfg.before)}<span class="sht-wd">${[...word].map((ch, i) => `${i ? `<button type="button" class="sht-g" data-g="${i}"><span></span></button>` : ''}<span class="sht-c">${esc(ch)}</span>`).join('')}</span>${words(cfg.after)}</div><div class="sht-psay" aria-live="polite"></div>`;
    host.appendChild(w);
    const gaps = [...w.querySelectorAll('.sht-g')], sayEl = w.querySelector('.sht-psay');
    const tell = (t) => { sayEl.textContent = t; };
    function paint() {
      gaps.forEach((g) => {
        const i = +g.dataset.g, on = i === at;
        g.classList.toggle('set', on); g.firstChild.textContent = on ? '’' : '';
        g.setAttribute('aria-label', `Gap between ${word[i - 1]} and ${word[i]}: ${on ? 'apostrophe' : 'empty'}. Tap to ${on ? 'take it away' : 'put the apostrophe here'}.`);
      });
    }
    const clearMarks = () => gaps.forEach((g) => g.classList.remove('right', 'wrong'));
    const gapAt = () => gaps.find((g) => +g.dataset.g === at);
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const g = ev.target.closest('[data-g]'); if (!g) return;
      const i = +g.dataset.g;
      at = at === i ? 0 : i;
      clearMarks(); S.sfx('tap'); paint();
      tell(at ? `Now it says “${now()}”.` : `No apostrophe now: “${word}”.`);
      if (at && S.pref('readAloud', false)) S.speak(now());
      ctx.changed();
      if (ev.detail === 0) { const f = gaps.find((x) => +x.dataset.g === i); if (f) f.focus({ preventScroll: true }); }
    });
    paint(); tell(HELP);

    /** What this place shows, said kindly, without naming the place that fits. */
    function msg() {
      const n = now();
      if (cfg.wrong && cfg.wrong[n]) return cfg.wrong[n];
      if (pair) {
        const which = pair.drop.length > 1 ? `Which letters of “${pair.b}” are missing?` : `Which letter of “${pair.b}” is missing?`;
        if (pair.a && at === pair.a.length && at !== want) return `“${n}” has the apostrophe where “${pair.a}” and “${pair.b}” meet. But it goes where letters dropped out. ${which}`;
        return `“${n}” has the apostrophe in another place. It goes where letters dropped out. ${which}`;
      }
      return `Read “${n}”. The owner is ${cfg.owner}. Is the name still in one piece?`;
    }

    return {
      speak: () => sentence(),
      ready: () => !marked || at > 0,
      check() {
        if (!marked) return { ok: true };
        clearMarks();
        const g = gapAt();
        if (at === want) { if (g) g.classList.add('right'); tell(sentence()); return { ok: true }; }
        if (g) g.classList.add('wrong');
        tell('The apostrophe needs another look.');
        return { ok: false, msg: msg() };
      },
      retry() { clearMarks(); at = 0; paint(); tell(HELP); },
      reveal() { at = want; paint(); clearMarks(); const g = gapAt(); if (g) g.classList.add('right'); tell(sentence()); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  /** A speech bubble: a box at (x, y), w by h, with a tail from the bottom edge at bx to the point (tx, ty). */
  const bub = (x, y, w, h, bx, tx, ty, text) => {
    const r = 14, b = y + h;
    return `<path class="paper" d="M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${b - r}Q${x + w} ${b} ${x + w - r} ${b}H${bx + 8}L${tx} ${ty}L${bx - 8} ${b}H${x + r}Q${x} ${b} ${x} ${b - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z"/>`
      + (text === '…' ? [-14, 0, 14].map((d) => `<circle class="dot" cx="${x + w / 2 + d}" cy="${y + h / 2}" r="3.5"/>`).join('')
        : text ? `<text class="sht-bt" x="${x + w / 2}" y="${y + h / 2 + 7}">${text}</text>` : '');
  };
  const shoe = (x, cls) => `<path class="${cls}" d="M${x} 150v-9q0-5 5-5h5q4 0 6 4l7 4q5 2 5 6z"/>`;

  S.scene('sht-ready', ground(160) + '<circle class="kin" cx="40" cy="36" r="15"/>'
    + '<rect class="fill" x="250" y="70" width="64" height="90" rx="3"/><circle class="kin" cx="302" cy="116" r="4"/>'
    + P(120, 160, 1, { hair: 'long', armUp2: true })
    + '<path class="ink" d="M89 136q7-9 14 0"/><rect class="dye" x="84" y="135" width="24" height="21" rx="4"/>'
    + bub(146, 14, 150, 48, 172, 132, 86, 'I’m ready.'));

  S.scene('sht-mum', ground(160) + '<ellipse class="sht-wet" cx="236" cy="157" rx="76" ry="7"/>'
    + '<path class="sht-wet" d="M300 140q5 -7 0 -12q-5 5 0 12z"/><path class="sht-wet" d="M176 146q4 -6 0 -10q-4 4 0 10z"/>'
    + P(80, 160, 1.3, { hair: 'long', armUp2: true })
    + P(240, 160, 0.9, { run: true }) + '<path class="ink" d="M204 116h-14M206 126h-10" opacity=".6"/>'
    + bub(112, 10, 136, 46, 134, 104, 64, 'Don’t run.'));

  S.scene('sht-late', ground(160)
    + '<rect class="fill" x="252" y="70" width="10" height="90"/><rect class="fill" x="316" y="70" width="10" height="90"/><path class="ink" d="M262 86h54M262 124h54M276 86v74M289 86v74M302 86v74"/>'
    + '<circle class="paper" cx="289" cy="38" r="20"/><path class="ink" d="M289 38v-13M289 38l9 5"/>'
    + P(100, 160, 0.9, { run: true }) + P(178, 160, 0.9, { run: true, hair: 'long' })
    + '<path class="ink" d="M66 118h-14M68 128h-10M144 118h-14M146 128h-10" opacity=".6"/>'
    + bub(118, 12, 112, 44, 196, 182, 84, '…'));

  S.scene('sht-bag', ground(160) + '<circle class="kin" cx="300" cy="36" r="15"/>'
    + P(110, 160, 1)
    + '<path class="ink" d="M188 114q15-20 30 0"/><rect class="dye" x="174" y="112" width="58" height="48" rx="8"/><path class="fill" d="M174 122q0-10 10-10h38q10 0 10 10v10q-29 12-58 0z"/>'
    + '<path class="sht-str" d="M226 128q14 0 20 6"/><rect class="paper" x="240" y="130" width="48" height="26" rx="5"/><circle class="dot" cx="247" cy="143" r="2"/><text class="sht-tag" x="267" y="148">Sam</text>');

  S.scene('sht-stall', ground(160)
    + '<path class="ink" d="M166 62v98M308 62v98"/><path class="dye" d="M154 40h166l-10 22H164z"/><path class="paper" d="M186 40l-2 22h16l2 -22zM226 40l0 22h16l0 -22zM266 40l2 22h16l-2 -22z"/>'
    + P(274, 128, 0.95)
    + '<rect class="fill" x="156" y="112" width="164" height="48" rx="3"/><rect class="paper" x="172" y="100" width="74" height="12" rx="2"/>'
    + [181, 195, 209, 223, 237, 188, 202, 216, 230].map((x, k) => `<circle class="sht-app" cx="${x}" cy="${k < 5 ? 94 : 84}" r="7"/>`).join('')
    + '<path class="ink" d="M84 160V110"/><rect class="paper" x="30" y="64" width="108" height="48" rx="4"/><path class="ink" d="M46 88h76" stroke-dasharray="4 6" opacity=".45"/>');

  S.scene('sht-cap', ground(160) + '<circle class="kin" cx="44" cy="34" r="15"/>'
    + P(110, 160, 1.15, { armUp2: true })
    + P(200, 160, 0.9, { hair: 'long' })
    + '<path class="kin" d="M181 101q0 -24 19 -24t19 24z"/><path class="kin" d="M210 98h30q3 5 -2 8h-28z"/><path class="ink" d="M181 101h29"/>');

  S.scene('sht-shoes', ground(160)
    + '<rect class="fill" x="26" y="58" width="66" height="102" rx="3"/><circle class="kin" cx="80" cy="110" r="4"/>'
    + '<rect class="soft" x="104" y="150" width="132" height="10" rx="3"/>'
    + shoe(116, 'dye') + shoe(142, 'dye') + shoe(180, 'fill') + shoe(204, 'fill')
    + P(282, 160, 1, { hair: 'long', armUp: true })
    + bub(150, 12, 124, 46, 254, 270, 84, '…'));

  const NOTWORDS = ['isn’t', 'aren’t', 'don’t', 'doesn’t', 'didn’t', 'can’t', 'wasn’t'];
  const SHORTS = NOTWORDS.concat(['it’s', 'he’s', 'she’s', 'I’m', 'I’ll', 'they’re', 'we’re', 'you’re']);
  // Correct short forms the lessons do not teach, still accepted in her own sentence (Ravi’s dog won’t sit.).
  const ALSO = ['won’t', 'hasn’t', 'haven’t', 'weren’t', 'couldn’t', 'wouldn’t', 'shouldn’t', 'he’ll', 'she’ll', 'it’ll', 'we’ll', 'they’ll', 'you’ll',
    'I’ve', 'we’ve', 'you’ve', 'they’ve', 'that’s', 'there’s', 'let’s', 'what’s', 'who’s', 'where’s', 'here’s'];

  window.Studio.topic({
    id: 'e-short', subject: 'english', title: 'Short forms',
    unit: 'Punctuation',
    blurb: 'Join two words into a short form, with an apostrophe where letters drop out. Show who owns something with ’s, and know when no apostrophe is needed.',
    badge: { name: 'Apostrophe placer', glyph: 'fix' },
    lessons: [
      {
        id: 'join', title: 'Leaving letters out', mins: 5,
        goal: 'Join two words into a short form, with an apostrophe where letters drop out.',
        screens: [
          { type: 'choice', fig: pic('sht-ready', 'Mei holds her school bag by the door. She says, I’m ready.'), text: 'Mei is going to school. She says, “I’m ready.”',
            ask: 'Which two words are joined in I’m?', options: ['I am', 'I will'], answer: 0, cols: true,
            wrong: { 1: 'Look at the last letter of I’m. Is it in “will”?' },
            hint: 'Look at the last letter of I’m.',
            why: '“I’m” is short for “I am”. Mei says I’m because it is quicker.' },
          { type: 'widget', text: 'Watch I am turn into I’m.', ask: 'Tap the letter that drops out, then Check.',
            widget: { type: 'sht-join', full: 'I am', short: 'I’m' },
            hint: 'Look at I’m. Which letter of am is not there?',
            why: 'The a drops out of am. The two words join, and an apostrophe takes the place of the a: I’m.' },
          { type: 'say', title: 'Short forms',
            text: `Two words can join to make a ${term('short form')}. Some letters drop out. An ${term('apostrophe')} ’ takes their place.`,
            fig: pairs([['I am', 'I’m'], ['you are', 'you’re']]) },
          { type: 'widget', ask: 'Make you’re. Tap the letter that drops out.',
            widget: { type: 'sht-join', full: 'you are', short: 'you’re' },
            hint: 'Look at you’re. Which letter of are is not there?',
            why: 'The a of are drops out: you’re. The apostrophe sits where the a was.' },
          { type: 'widget', ask: 'Make I’ll. This time, more than one letter drops out.',
            widget: { type: 'sht-join', full: 'I will', short: 'I’ll' },
            hint: 'Look at I’ll. Which letters of will are not there?',
            why: 'The w and the i drop out of will: I’ll. One apostrophe takes the place of both.' },
          { type: 'choice', ask: 'Which is written correctly?', options: ['I’m happy.', 'Im happy.', 'I,m happy.'], answer: 0,
            wrong: { 1: 'A letter dropped out of am, but nothing takes its place. What should sit in the gap?', 2: 'That mark sits low, on the line. It is a comma, and a comma does not stand for letters.' },
            hint: 'Look at the mark in each one. Where does it sit?',
            why: '“I’m happy.” The apostrophe sits up high, where the a was. A comma sits low, on the line.' },
          { type: 'sort', text: 'Look at the letters after the apostrophe.', ask: 'Is it short for is, or for are?', bins: ['is', 'are'],
            items: [['it’s', 0], ['you’re', 1], ['she’s', 0], ['they’re', 1], ['he’s', 0], ['we’re', 1]],
            hint: 'An s after the apostrophe is what is left of one word. An r and an e are what is left of the other.',
            why: '’s is what is left of is: it’s, she’s, he’s. ’re is what is left of are: you’re, they’re, we’re.' },
          { type: 'fill', fig: pic('sht-late', 'Ali and Mei run to the school gate. The clock shows they are late.'), text: 'Ali and Mei are late. Mei says it with a short form.',
            ask: 'Which short form fits?', template: '{0} late for school.', bank: ['We’re', 'Were', 'We,re'], answers: ['We’re'],
            wrong: { Were: '“Were” is a different word, as in “we were late yesterday”. Mei means “we are”.', 'We,re': 'That mark sits low, on the line. It is a comma.' },
            hint: 'Mei means “we are”. Which one joins those two words?',
            why: '“We’re late for school.” We’re is short for we are. The apostrophe takes the place of the a.' },
          { type: 'write', text: 'Now write about yourself.', ask: 'Write a sentence that starts with I’m.',
            need: ['I’m'], min: 3, short: 'Add a few more words. How do you feel, or what are you like?',
            needMsg: 'Use the short form of I am. Check the apostrophe.',
            example: 'I’m happy to be at school.',
            why: 'I’m is short for I am. It starts with a capital I, and the apostrophe sits where the a was.' },
        ],
        takeaways: ['Two words can join to make a short form: I am, I’m.', 'Some letters drop out, and an apostrophe takes their place.', 'An apostrophe sits up high. A comma sits on the line.'],
        say: { prompt: 'In your own words: how do two words become a short form?', ref: 'The two words join, some letters drop out, and an apostrophe goes where the letters were.' },
      },
      {
        id: 'not', title: 'Not words', mins: 5,
        goal: 'Write short forms with not, such as don’t, isn’t and can’t, with the apostrophe in the right place.',
        screens: [
          { type: 'choice', fig: pic('sht-mum', 'Mum stands by a wet floor. Ali runs across it. Mum says, Don’t run.'), text: 'The floor is wet. Mum says, “Don’t run.”',
            ask: 'What does don’t mean?', options: ['do not', 'did not'], answer: 0, cols: true,
            wrong: { 1: '“Did not” is about something that already happened. Look at the first two letters of don’t.' },
            hint: 'Look at the first two letters of don’t.',
            why: '“Don’t run” means “do not run”. Mum wants Ali to stop running now.' },
          { type: 'widget', ask: 'Make don’t. Tap the letter that drops out, then Check.',
            widget: { type: 'sht-join', full: 'do not', short: 'don’t' },
            hint: 'Look at don’t. Which letter of not is not there?',
            why: 'The o of not drops out. The apostrophe takes its place: don’t.' },
          { type: 'say', title: 'Not words',
            text: 'Many short forms end in n’t. The o of not drops out, and the apostrophe goes where the o was.',
            fig: pairs([['is not', 'isn’t'], ['are not', 'aren’t'], ['did not', 'didn’t']]) },
          { type: 'widget', text: 'Ben forgot the apostrophe.', ask: 'Tap the gap where the apostrophe goes.',
            widget: { type: 'sht-put', before: 'It', word: 'isnt', after: 'raining.', full: 'is not', want: 'isn’t' },
            hint: 'Which letter of not dropped out? The apostrophe goes in its place.',
            why: 'The o of not dropped out between n and t, so the apostrophe goes there: isn’t.' },
          { type: 'widget', text: 'Cannot is one word. It has a short form too.', ask: 'Make can’t. Tap the letters that drop out.',
            widget: { type: 'sht-join', full: 'cannot', short: 'can’t' },
            hint: 'Look at can’t. Which letters of cannot are not there?',
            why: 'The second n and the o drop out of cannot. The apostrophe takes their place: can’t.' },
          { type: 'fill', ask: 'Which short form fits?', template: 'The cat {0} like water.', bank: ['doesn’t', 'does’nt', 'doesnt'], answers: ['doesn’t'],
            wrong: { 'does’nt': 'Here the apostrophe is where the two words meet. But where did the o of not drop out?', doesnt: 'The o dropped out, but nothing takes its place. What goes in the gap?' },
            hint: 'Find where the o of not was.',
            why: '“The cat doesn’t like water.” Doesn’t is short for does not. The apostrophe is where the o was.' },
          { type: 'choice', ask: 'Which sentence is written correctly?', options: ['We didn’t win.', 'We did’nt win.', 'We didnt win.'], answer: 0,
            wrong: { 1: 'Here the apostrophe is where did and not meet. Which letter dropped out? The apostrophe goes there.', 2: 'A letter dropped out of not, but nothing takes its place.' },
            hint: 'Is there an apostrophe? Is it where the letter dropped out?',
            why: '“We didn’t win.” Did not becomes didn’t. The apostrophe takes the place of the o.' },
          { type: 'widget', text: 'Ben wrote a note to Mum. He forgot two apostrophes.', ask: 'Tap the two words that need an apostrophe.',
            widget: { type: 'mark', text: 'I cant find my cap. It wasnt in my bag.', answers: [1, 6], what: 'word that needs an apostrophe', whats: 'words that need an apostrophe',
              notes: { I: '“I” is a whole word. No letters dropped out of it.', It: '“It” is a whole word. No letters dropped out of it.', my: '“my” is a whole word. No letters dropped out of it.' } },
            hint: 'Find two short forms. Say them the long way.',
            why: 'Can’t and wasn’t. Each one is a short form, so each needs an apostrophe where letters dropped out.' },
          { type: 'write', fig: note(['Ali,', 'Do not forget your bag.'], 'Love, Mum'), text: 'Mum left Ali a note.',
            ask: 'Write the note again. Use the short form of do not.',
            need: ['don’t'], min: 3, needMsg: 'Use the short form of do not, with the apostrophe where the o was.',
            example: 'Don’t forget your bag.',
            why: '“Don’t forget your bag.” Don’t starts the sentence, so it has a capital D.' },
        ],
        takeaways: ['In a not word, the o of not drops out: do not, don’t.', 'The apostrophe goes where the o was: isn’t, not is’nt.', 'Cannot becomes can’t.'],
        say: { prompt: 'In your own words: where does the apostrophe go in don’t, and why?', ref: 'It goes between n and t, because that is where the o of not dropped out.' },
      },
      {
        id: 'owner', title: 'Whose is it?', mins: 5,
        goal: 'Add an apostrophe and s to show who owns something: Sam’s bag.',
        screens: [
          { type: 'choice', fig: pic('sht-bag', 'A boy stands next to a school bag. The tag on the bag says Sam.'), text: 'This is Sam’s bag.',
            ask: 'What does Sam’s bag mean?', options: ['Sam owns the bag', 'Sam is a bag', 'Sam has two bags'], answer: 0,
            wrong: { 1: 'In he’s, the ’s means is. Try that here: “Sam is a bag”. Does that make sense?', 2: 'Look at the picture. How many bags are there?' },
            hint: 'Look at the tag on the bag.',
            why: 'Sam’s bag means the bag belongs to Sam. The ’s shows who owns it.' },
          { type: 'say', title: 'Who owns it?',
            text: `To show who owns something, add an apostrophe and s to the ${term('owner')}: Sam’s bag.`,
            fig: owners([['Sam', 'bag'], ['the cat', 'tail']]) },
          { type: 'fill', fig: pic('cat', 'A cat sits on a mat. Its long tail curls round.'), ask: 'Which word fits?',
            template: 'This is the {0} tail.', bank: ['cat’s', 'cats', 'cat'], answers: ['cat’s'],
            wrong: { cats: '“cats” with just an s means more than one cat. Here one cat owns the tail.', cat: '“the cat tail” does not show that the tail belongs to the cat. What do we add to the owner?' },
            hint: 'Who owns the tail? Show that.',
            why: '“the cat’s tail” The tail belongs to the cat, so we add ’s to cat.' },
          { type: 'widget', text: 'Lily forgot the apostrophe.', ask: 'Tap the gap where the apostrophe goes.',
            widget: { type: 'sht-put', before: 'This is', word: 'Sams', after: 'cap.', want: 'Sam’s', owner: 'Sam' },
            hint: 'Who owns the cap? Find the end of that name.',
            why: '“Sam’s cap” The name Sam stays whole. Then comes the apostrophe, then s.' },
          { type: 'widget', ask: 'Tap the two words with ’s that show an owner.',
            widget: { type: 'mark', text: 'Mei’s pencil is in my mother’s bag.', answers: [0, 5], what: 'word that shows an owner', whats: 'words that show an owner',
              notes: { pencil: 'The pencil is the thing that is owned. Who owns it?', bag: 'The bag is the thing that is owned. Who owns it?', my: '“my” does tell whose it is, but it has no apostrophe. Look for the words with ’s.' } },
            hint: 'Look for the words that end in ’s.',
            why: 'Mei’s and mother’s. The pencil belongs to Mei, and the bag belongs to my mother.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['This', 'is', 'Dad’s', 'car', '.'], extra: ['Dads'],
              wrong: { Dads: '“Dads” with just an s means more than one dad. Here one dad owns the car.' } },
            why: '“This is Dad’s car.” The car belongs to Dad, so Dad gets ’s.' },
          { type: 'choice', text: 'The phone belongs to my mother.', ask: 'Which is written correctly?',
            options: ['It is my mother’s phone.', 'It is my mothers phone.', 'It is my mother phone.'], answer: 0,
            wrong: { 1: '“mothers” with just an s means more than one mother. How do we show one owner?', 2: 'This does not show that the phone belongs to my mother. What do we add to the owner?' },
            hint: 'Who is the owner? Look at that word in each one.',
            why: '“It is my mother’s phone.” The owner is my mother, so mother gets ’s.' },
          { type: 'fill', fig: pic('sht-cap', 'A big boy points at his little sister Mei. She wears his cap, which is much too big for her.'),
            text: 'Mei is wearing a cap. It belongs to her brother.', ask: 'Which word fits?',
            template: 'Mei is wearing her {0} cap.', bank: ['brother’s', 'brothers', 'brother'], answers: ['brother’s'],
            wrong: { brothers: '“brothers” with just an s means more than one brother. One brother owns this cap.', brother: '“her brother cap” does not show that the cap belongs to him. What do we add to the owner?' },
            hint: 'Who owns the cap? Show that.',
            why: '“her brother’s cap” The cap belongs to her brother, so brother gets ’s.' },
          { type: 'write', fig: pic('kite', 'A girl flies a kite on a sunny day.'), text: 'This girl is Lily.',
            ask: 'Write a sentence that shows the kite belongs to Lily.',
            need: ['Lily’s'], min: 3, needMsg: 'Show that Lily owns the kite: her name, then an apostrophe and s.',
            example: 'Lily’s kite is flying high.',
            why: 'Lily’s kite: the name Lily, then ’s, shows the kite is hers.' },
        ],
        takeaways: ['To show who owns something, add ’s to the owner: Sam’s bag.', 'The owner’s name stays whole, then comes ’s.', 'An s with no apostrophe means more than one: cats, dads.'],
        say: { prompt: 'In your own words: how do you show that a bag belongs to Sam?', ref: 'Write Sam, then an apostrophe and s: Sam’s bag. The ’s shows who owns it.' },
      },
      {
        id: 'or', title: 'Apostrophe or not?', mins: 5,
        goal: 'Tell when a word needs an apostrophe: a short form or an owner, but never a plural.',
        screens: [
          { type: 'choice', fig: pic('sht-stall', 'Uncle Lim stands at his fruit stall with a box of apples. His sign is still blank.'),
            text: 'Uncle Lim sells apples at his stall. He makes a sign.', ask: 'Which sign is right?',
            options: ['Fresh apples', 'Fresh apple’s'], answer: 0, cols: true,
            wrong: { 1: 'Ask two questions. Did letters drop out of a word? Do the apples own something?' },
            hint: 'Is it a short form? Is there an owner?',
            why: '“Fresh apples” Apples just means more than one apple. No letters dropped out, and the apples do not own anything.' },
          { type: 'say', title: 'More than one',
            text: 'An s for more than one, as in One and many, has no apostrophe: two apples. An apostrophe is for a short form or an owner.',
            fig: yn('two apples', 'two apple’s') },
          { type: 'sort', ask: 'Does it need an apostrophe?', bins: ['Needs one', 'Does not'],
            items: [['two books', 1], ['Bens cap', 0], ['I dont know', 0], ['three cats', 1], ['Mias hat', 0], ['many toys', 1]],
            hint: 'Did letters drop out? Is there an owner? If not, no apostrophe.',
            why: 'Ben’s cap and Mia’s hat show an owner. Don’t is a short form. Books, cats and toys just mean more than one.' },
          { type: 'choice', text: 'Both have ’s: “he’s happy” and “Ben’s hat”. Try saying is in place of ’s.',
            ask: 'In which one does ’s mean is?', options: ['he’s happy', 'Ben’s hat'], answer: 0, cols: true,
            wrong: { 1: 'Try it: “Ben is hat”. Does that make sense?' },
            hint: 'Say each one with is.',
            why: '“he’s happy” means “he is happy”, a short form. In “Ben’s hat”, the ’s shows that the hat belongs to Ben.' },
          { type: 'sort', ask: 'Short form or owner? Try saying is.', bins: ['Short form', 'Owner'],
            items: [['she’s here', 0], ['Mum’s phone', 1], ['it’s late', 0], ['the dog’s bone', 1], ['he’s tall', 0], ['Ravi’s book', 1]],
            hint: 'Put is in place of ’s. If it makes sense, it is a short form.',
            why: 'She is here, it is late and he is tall make sense, so those are short forms. Mum’s, the dog’s and Ravi’s show an owner.' },
          { type: 'widget', text: 'Mia sent a message.', ask: 'Tap the two words that need an apostrophe.',
            widget: { type: 'mark', text: 'Dont forget Bens cake and the two cards.', answers: [0, 2], what: 'word that needs an apostrophe', whats: 'words that need an apostrophe',
              notes: { cards: '“cards” just means more than one card. An s for more than one has no apostrophe.', cake: '“cake” is a whole word. Nothing dropped out, and it does not own anything.' } },
            hint: 'Find one short form and one owner.',
            why: 'Don’t is a short form, and Ben’s shows an owner. Cards just means more than one card, so it has no apostrophe.' },
          { type: 'widget', text: 'Mia’s next message has small letters where capitals should be.', ask: 'Tap the words that need a capital letter, and choose the end mark.',
            widget: { type: 'fix', text: 'i’m at nurul’s house', caps: [0, 2], end: '.',
              why: { 2: 'Nurul is a name, so Nurul’s starts with a capital letter. The ’s does not change that.' } },
            why: '“I’m at Nurul’s house.” I is always a capital, so I’m starts with one. Nurul is a name, so Nurul’s does too.' },
          { type: 'choice', fig: pic('sht-shoes', 'Mei stands by the front door. Two pairs of shoes sit on the mat.'), text: 'Mei tells you whose shoes they are.',
            ask: 'Which one is written correctly?',
            options: ['They’re Ben’s shoes.', 'Theyre Ben’s shoes.', 'They’re Bens shoes.', 'They’re Ben’s shoe’s.'], answer: 0,
            wrong: { 1: 'Look at the first word. They and are joined, but what takes the place of the letter that dropped out?', 2: 'Look at Ben. The shoes belong to him. How do we show that?', 3: 'Look at the last word. Shoes just means more than one shoe.' },
            hint: 'Check every apostrophe, and every place one might go.',
            why: 'They’re is short for they are. Ben’s shows the owner. Shoes just means more than one, so it has no apostrophe.' },
          { type: 'write', fig: pic('dog', 'A dog runs in the park on a sunny day.'), text: 'This is Ravi’s dog.',
            ask: 'Write a sentence about Ravi’s dog. Use a short form too, such as isn’t or can’t.',
            need: ['Ravi’s', SHORTS.concat(ALSO)], min: 4, short: 'Add a few more words about the dog.',
            needMsg: 'Use Ravi’s with its apostrophe, and one short form, such as isn’t or can’t, with its apostrophe.',
            example: 'Ravi’s dog can’t sit still.',
            why: 'Ravi’s shows who owns the dog. The short form has an apostrophe where letters dropped out.' },
        ],
        takeaways: ['An s for more than one has no apostrophe: two apples.', 'An apostrophe is for a short form or an owner.', 'Say is in place of ’s. If it makes sense, it is a short form.'],
        say: { prompt: 'In your own words: when does a word need an apostrophe?', ref: 'When letters drop out of a short form, like don’t, or to show an owner, like Sam’s bag. An s for more than one has no apostrophe.' },
      },
    ],
    keyIdeas: [
      { id: 'join', text: 'A <b>short form</b> joins two words into one. Some letters drop out, and an apostrophe takes their place: I am, I’m.', say: 'How do two words become a short form?', fig: pairs([['I am', 'I’m']]) },
      { id: 'not', text: 'In a not word, the <b>o of not</b> drops out: do not, don’t; is not, isn’t. Cannot becomes can’t.', say: 'Which letter drops out of not in don’t?' },
      { id: 'place', text: 'The apostrophe goes <b>where the letters were</b>, not where the two words meet: don’t, not do’nt.', say: 'Why is do’nt wrong?' },
      { id: 'high', text: 'An apostrophe sits <b>up high</b>. A comma sits on the line: I’m, not I,m.', say: 'How is an apostrophe different from a comma?' },
      { id: 'owner', text: 'To show who owns something, add an <b>apostrophe and s</b> to the owner: Sam’s bag, the cat’s tail.', say: 'How do you show that a bag belongs to Sam?', fig: owners([['Sam', 'bag']]) },
      { id: 'plural', text: 'An s for <b>more than one</b> has no apostrophe: two apples, not two apple’s.', say: 'Why does two apples have no apostrophe?' },
      { id: 'test', text: 'Not sure? Say <b>is</b> in place of ’s. “He’s happy” becomes “he is happy”, so it is a short form. “Ben is hat” makes no sense, so Ben’s hat shows an owner.', say: 'How can you tell if ’s means is?' },
    ],
    glossary: [
      { term: 'apostrophe', def: 'The mark ’ that sits up high. It stands for letters that drop out (don’t), or shows an owner (Sam’s bag).' },
      { term: 'short form', def: 'Two words joined into one shorter word, with an apostrophe where letters drop out: I am, I’m.' },
      { term: 'contraction', def: 'Another name for a short form, such as don’t or I’m.' },
      { term: 'owner', def: 'The person or animal that something belongs to. In Sam’s bag, Sam is the owner.' },
      { term: 'plural', def: 'More than one. A plural with s has no apostrophe: two apples.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'join', ask: 'What does the short form “you’re” mean?', options: ['you are', 'you were', 'you will'], answer: 0,
        why: '“You’re” is short for “you are”. The a of are drops out, and the apostrophe takes its place.' },
      { type: 'choice', lesson: 'join', ask: 'Which sentence is written correctly?', options: ['I’m in the garden.', 'Im in the garden.', 'I,m in the garden.'], answer: 0,
        why: '“I’m in the garden.” The apostrophe sits up high, where the a of am was. A comma sits on the line.' },
      { type: 'fill', lesson: 'not', ask: 'Which short form fits?', template: 'We {0} go out in the rain.', bank: ['can’t', 'cant', 'ca’nt'], answers: ['can’t'],
        why: '“We can’t go out in the rain.” Can’t is short for cannot. The apostrophe takes the place of the n and the o that drop out.' },
      { type: 'choice', lesson: 'not', ask: 'Which is the short form of “did not”?', options: ['didn’t', 'did’nt', 'didnt'], answer: 0,
        why: 'Didn’t. The o of not drops out, and the apostrophe goes where the o was, between n and t.' },
      { type: 'choice', lesson: 'owner', ask: 'The ball belongs to Ali. Which is written correctly?', options: ['It is Ali’s ball.', 'It is Alis ball.', 'It is Ali ball.'], answer: 0,
        why: '“It is Ali’s ball.” To show that Ali owns the ball, add an apostrophe and s to Ali.' },
      { type: 'widget', lesson: 'owner', ask: 'Tap the word that shows an owner.',
        widget: { type: 'mark', text: 'The cat’s bowl is empty.', answers: [1], what: 'word that shows an owner', whats: 'words that show an owner' },
        why: 'Cat’s. The bowl belongs to the cat, so cat has an apostrophe and s.' },
      { type: 'choice', lesson: 'or', ask: 'Which sentence is written correctly?', options: ['I have two pencils.', 'I have two pencil’s.'], answer: 0,
        why: '“I have two pencils.” Pencils just means more than one pencil, so it has no apostrophe.' },
      { type: 'choice', lesson: 'or', ask: 'In which sentence does ’s mean “is”?', options: ['She’s my friend.', 'Mei’s bag is red.'], answer: 0,
        why: '“She’s my friend” means “she is my friend”. In “Mei’s bag”, the ’s shows the bag belongs to Mei.' },
    ],
    explain: [
      { q: 'Ali wrote “do’nt”. Where should the apostrophe go? Tell me why.',
        points: ['It should be don’t, with the apostrophe between n and t.', 'The apostrophe goes where a letter dropped out: the o of not.', 'It does not go where the two words meet.'],
        model: 'It should be don’t. When do not joins up, the o of not drops out, so the apostrophe goes where the o was, between n and t. It does not go where the two words meet.' },
      { q: 'Mei wrote “I have three apple’s.” Is the apostrophe right? Tell me why.',
        points: ['No. It should be apples, with no apostrophe.', 'Apples just means more than one apple.', 'No letters dropped out, and the apples do not own anything.'],
        model: 'No, it should be “I have three apples.” The s just means more than one apple. There is no short form and no owner, so there is no apostrophe.' },
    ],
    simulate: [
      { title: 'Letter dropper', intro: 'Choose two words. Tap the letters that drop out, and watch the words join.',
        widget: { type: 'sht-join', words: [['I am', 'I’m'], ['it is', 'it’s'], ['they are', 'they’re'], ['I will', 'I’ll'], ['do not', 'don’t'], ['does not', 'doesn’t'], ['are not', 'aren’t'], ['cannot', 'can’t']] },
        prompts: ['Which short forms lose just one letter?', 'Make I’ll. How many letters drop out?', 'Make don’t, doesn’t and aren’t. Which letter drops out each time?'] },
      { title: 'Put in the apostrophe', intro: 'Tap the gap where the apostrophe goes.',
        screens: [
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', before: 'I', word: 'didnt', after: 'see it.', full: 'did not', want: 'didn’t' },
            why: 'I didn’t see it. The o of not dropped out between n and t.' },
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', before: 'This is', word: 'Mias', after: 'pen.', want: 'Mia’s', owner: 'Mia' },
            why: 'Mia’s pen. The name Mia stays whole, then comes ’s.' },
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', word: 'Theyre', after: 'at the park.', full: 'They are', want: 'They’re' },
            why: 'They’re at the park. The a of are dropped out, so the apostrophe goes where the a was.' },
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', before: 'The bus', word: 'wasnt', after: 'late.', full: 'was not', want: 'wasn’t' },
            why: 'The bus wasn’t late. The o of not dropped out between n and t.' },
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', before: 'We', word: 'arent', after: 'tired.', full: 'are not', want: 'aren’t' },
            why: 'We aren’t tired. The o of not dropped out between n and t.' },
          { type: 'widget', ask: 'Where does the apostrophe go?', widget: { type: 'sht-put', word: 'Shes', after: 'my sister.', full: 'She is', want: 'She’s' },
            why: 'She’s my sister. The i of is dropped out, so the apostrophe goes where the i was.' },
        ] },
      { title: 'Which one is right?', intro: 'Choose the one that is written correctly.',
        screens: [
          { type: 'choice', ask: 'Which one is right?', options: ['I’ll help you.', 'Ill help you.', 'I,ll help you.'], answer: 0,
            wrong: { 1: 'Letters dropped out of will, but nothing takes their place. Ill means sick.', 2: 'That mark sits on the line. It is a comma.' },
            why: 'I’ll is short for I will. The apostrophe sits up high, where the w and the i were.' },
          { type: 'choice', ask: 'Which one is right?', options: ['She’s my sister.', 'Shes my sister.', 'She,s my sister.'], answer: 0,
            wrong: { 1: 'A letter dropped out of is, but nothing takes its place.', 2: 'That mark sits on the line. It is a comma.' },
            why: 'She’s is short for she is. The apostrophe takes the place of the i.' },
          { type: 'choice', ask: 'Which one is right?', options: ['We have three dogs.', 'We have three dog’s.'], answer: 0,
            wrong: { 1: 'Dogs just means more than one dog. Did letters drop out? Is there an owner?' },
            why: 'Dogs means more than one dog, so it has no apostrophe.' },
          { type: 'choice', ask: 'Which one is right?', options: ['That is Ali’s pen.', 'That is Alis pen.'], answer: 0,
            wrong: { 1: 'The pen belongs to Ali. How do we show an owner?' },
            why: 'Ali’s pen. To show that Ali owns the pen, add an apostrophe and s.' },
          { type: 'choice', ask: 'Which one is right?', options: ['It isn’t cold.', 'It is’nt cold.', 'It isnt cold.'], answer: 0,
            wrong: { 1: 'Here the apostrophe is where is and not meet. Where did the o drop out?', 2: 'The o dropped out, but nothing takes its place.' },
            why: 'Isn’t. The apostrophe goes where the o of not was.' },
          { type: 'choice', ask: 'Which one is right?', options: ['They aren’t here.', 'They are’nt here.', 'They arent here.'], answer: 0,
            wrong: { 1: 'Here the apostrophe is where are and not meet. Where did the o drop out?', 2: 'The o dropped out, but nothing takes its place.' },
            why: 'Aren’t. The apostrophe goes where the o of not was.' },
        ] },
    ],
  });
})();
