/* NasLearn · English · Filling in the gaps (Primary 2 reading: cloze passages)
   The reading skill of filling a gap in a short passage, as in the grammar
   cloze and the comprehension cloze of P2 school papers. Read the whole
   passage first, then each sentence; a clue can come after the gap. Use the
   clues around a gap: the words just before and after it (a or an, is or
   are, was or were, a number before a plural), the kind of word it needs (a
   naming, doing, describing or joining word), the time word, and the meaning
   of the sentence and the story. A word in the box is used once (cross it
   out). Read the sentence again with the word in to check. With no box,
   think of one word that fits; more than one word can be right.
   The grammar itself is taught in A, an and the (e-article), Is or are?
   (e-agree), Yesterday and today (e-past) and Joining words (e-join), and is
   only pointed to here.
   The mistakes it targets: choosing from the word just before the gap and
   missing the rest of the sentence; using a box word twice; ignoring the
   time word; a word that sounds right but means the opposite (The soup was
   cold, so she blew on it).
   A correct sentence is never a wrong answer: every gap has been tried with
   every word in its box, and a gap with no box accepts every word found that
   fits. Left out on purpose: a, an and the together in one box (the fits
   too many gaps), and and with but or because in one box (and joins almost
   anything).
   Topic scenes (prefix clz): clz-sib (Mei and her little brother at a
   playground slide), clz-soup (a girl blowing on a steaming bowl of soup).
   Topic CSS: clz-tx (a passage card inside text), clz-tt, clz-bl, clz-hl,
   clz-wb (a word box drawn as a picture) and the widget classes below.
   One widget of its own, registered here:
     clz-card  a whole passage with numbered gaps and a word box. Tap a gap,
               then a word; the word goes in and is crossed out in the box,
               and the next gap lights up. Tap a filled gap, or a crossed out
               word, to take the word back. Check marks each gap; for a gap
               that does not fit, the line names the clue to look at without
               giving the word, and the clue words light up. With no box,
               each gap is a small box to type one word in. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const lit = (t) => `<span class="clz-hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  /** A passage card for a screen's text, so it is read aloud with the question. ____ is read as "blank". */
  const card = (s, title) => `<span class="clz-tx">${title ? `<span class="clz-tt">${title}</span>` : ''}${s.replace(/____/g, '<span class="clz-bl">____</span>')}</span>`;
  /** A word box drawn as a picture, with the used words crossed out. */
  const wbox = (words, used) => box(`<div class="clz-box clz-wb" role="img" aria-label="A word box with ${words.join(', ')}${used && used.length ? `. ${used.join(' and ')} ${used.length === 1 ? 'is' : 'are'} crossed out` : ''}."><div class="clz-bh">Word box</div><div class="clz-ws">${words.map((w) => `<span class="clz-chip${(used || []).includes(w) ? ' used' : ''}">${w}</span>`).join('')}</div></div>`);

  S.css('e-cloze', `
.clz-tx{display:block;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:10px 14px 12px;font-size:20px;line-height:1.65;color:var(--ink)}
.clz-tt{display:block;font:700 16px/1.4 var(--text);color:var(--subj);margin-bottom:2px}
.clz-bl{letter-spacing:1px;color:var(--ink2);padding:0 2px}
.clz-hl{background:color-mix(in srgb,var(--kin) 24%,transparent);box-shadow:inset 0 -3px 0 var(--kin);border-radius:4px;padding:0 2px}
.clz{display:grid;gap:12px}
.clz-pass{font-size:20px;line-height:2.35;color:var(--ink)}
.clz-pt{display:block;font:700 16px/1.4 var(--text);color:var(--subj);margin-bottom:2px}
.clz-gap{appearance:none;display:inline-flex;align-items:center;gap:6px;min-width:84px;min-height:46px;padding:0 10px 0 6px;margin:0 2px;vertical-align:middle;font:700 20px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px dashed var(--line2);border-radius:10px;cursor:pointer;touch-action:manipulation;transition:border-color .12s,background .12s}
.clz-gap:hover{border-color:var(--ink3)}
.clz-n{display:inline-grid;place-items:center;flex:none;min-width:22px;height:22px;padding:0 4px;border-radius:11px;font:700 13px/1 var(--text);color:var(--subj);border:1.5px solid var(--subj);background:var(--paper)}
.clz-w{flex:1;text-align:center}
.clz-w:empty::after{content:"";display:inline-block;width:40px;height:0;vertical-align:middle;border-bottom:2px solid var(--ink3)}
.clz-gap.cur{border-style:solid;border-color:var(--subj);box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 20%,transparent)}
.clz-gap.full{border-style:solid;border-color:var(--subj);background:var(--soft)}
.clz-gap.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.clz-gap.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.clz-gap.still{cursor:default}
.clz-tg{cursor:text;padding-right:6px}
.clz-in{width:6.6em;min-height:40px;padding:2px 6px;font:700 20px/1.2 var(--text);color:var(--ink);text-align:center;background:transparent;border:0;border-bottom:2px solid var(--ink3);border-radius:0;outline:none}
.clz-in:focus{border-bottom-color:var(--subj)}
.clz-tg:focus-within{border-style:solid;border-color:var(--subj);box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 20%,transparent)}
.clz-nb{white-space:nowrap}
.clz-clue{border-radius:4px;transition:background .25s,box-shadow .25s}
.clz-clue.on{background:color-mix(in srgb,var(--kin) 24%,transparent);box-shadow:inset 0 -3px 0 var(--kin)}
.clz-box{border:2px solid var(--ink3);border-radius:8px;padding:6px 10px 10px;background:var(--paper)}
.clz-bh{font:700 14px/1.6 var(--text);color:var(--ink3);text-align:center;margin-bottom:4px;letter-spacing:.03em}
.clz-ws{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.clz-chip{appearance:none;display:inline-grid;place-items:center;font:400 20px/1 var(--text);color:var(--ink);background:var(--bg);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:999px;min-height:48px;min-width:58px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.clz-chip:hover{border-color:var(--ink3)}
.clz-chip:active{transform:translateY(2px)}
.clz-chip.used{color:var(--ink3);background:transparent;border-style:dashed;border-bottom-width:1.5px;text-decoration:line-through;text-decoration-thickness:2px}
.clz-wb .clz-chip{cursor:default}
.clz-line{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:2.8em}
.clz.locked button,.clz.locked .clz-in{pointer-events:none}
@media (prefers-reduced-motion:reduce){.clz-gap,.clz-clue{transition:none}.clz-chip:active{transform:none}}
`);

  /* ---------- clz-card: a cloze passage with numbered gaps ----------
     cfg: title (optional), text with the gaps written {0}, {1} ... in the order they come,
          gaps [{ a: 'word' or ['word', 'another'] (every word that fits; the first is shown by Show me),
                  clue: 'words' or ['words', ...] (words in the text that help; the copy nearest the gap lights up),
                  msg: 'what to look at when the gap does not fit, without giving the word',
                  say: { word: 'a message for this word in this gap' } }],
          box [words] (the word box; each word is used once). Leave box out for gaps with no box:
          each gap is then a small box to type one word in. keep: keep the box in the written order.
          A gap that starts a sentence shows its word with a capital, and a typed word there needs one.
          As a figure, or with static: show (the gaps hold their first answer), lit (true, or a list of gaps
          whose clues light up), at (a gap to point to). */
  S.widget('clz-card', (host, cfg, ctx) => {
    const text = String(cfg.text || ''), G = cfg.gaps || [], n = G.length;
    const still = !!cfg.static || !!ctx.figure;
    const typed = !cfg.box;
    const words = cfg.box || [];
    const acc = G.map((g) => [].concat(g.a).map(String));
    const low = (s) => String(s == null ? '' : s).toLowerCase().replace(/[‘’]/g, "'");
    const at = G.map((_, k) => text.indexOf(`{${k}}`));
    const starts = at.map((p) => { const pre = text.slice(0, Math.max(0, p)).replace(/[\s“‘"]+$/, ''); return !pre || /[.?!]$/.test(pre); });
    const capd = (w, k) => (starts[k] ? w.charAt(0).toUpperCase() + w.slice(1) : w);
    const one = n === 1;

    // the clue words: for each clue, the copy nearest its gap, as whole words, never across a gap
    const marks = [];
    G.forEach((g, k) => [].concat(g.clue || []).forEach((c) => {
      let best = -1, bd = Infinity, i = -1;
      while ((i = text.indexOf(c, i + 1)) !== -1) {
        const b = text[i - 1], f = text[i + c.length];
        if ((b && /[A-Za-z’']/.test(b)) || (f && /[A-Za-z]/.test(f)) || c.includes('{')) continue;
        const d = Math.abs(i - at[k]); if (d < bd) { bd = d; best = i; }
      }
      if (best === -1) return;
      const same = marks.find((m) => m.s === best && m.e === best + c.length);
      if (same) same.gaps.push(k);
      else if (!marks.some((m) => best < m.e && best + c.length > m.s)) marks.push({ s: best, e: best + c.length, gaps: [k] });
    }));
    const show = still && !!cfg.show;
    const litStart = still ? (cfg.lit === true ? G.map((_, k) => k) : [].concat(cfg.lit || [])) : [];

    function gapHTML(k) {
      const num = `<span class="clz-n" aria-hidden="true">${k + 1}</span>`;
      if (still) return `<span class="clz-gap still${cfg.at === k ? ' cur' : ''}${show ? ' full' : ''}" role="img" aria-label="Gap ${k + 1}${show ? `: ${esc(capd(acc[k][0], k))}` : ', blank'}">${num}<span class="clz-w">${show ? esc(capd(acc[k][0], k)) : ''}</span></span>`;
      if (typed) return `<span class="clz-gap clz-tg">${num}<input class="clz-in" data-k="${k}" type="text" maxlength="18" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="${starts[k] ? 'sentences' : 'off'}" aria-label="Gap ${k + 1}: write one word"></span>`;
      return `<button type="button" class="clz-gap" data-k="${k}">${num}<span class="clz-w"></span></button>`;
    }
    let h = '', i = 0;
    while (i < text.length) {
      const m = marks.find((x) => x.s === i);
      if (m) { h += `<span class="clz-clue" data-g="${m.gaps.join(' ')}">${esc(text.slice(m.s, m.e))}</span>`; i = m.e; continue; }
      const gm = /^\{(\d+)\}([.,!?;:”’]*)/.exec(text.slice(i));
      if (gm) { h += gm[2] ? `<span class="clz-nb">${gapHTML(+gm[1])}${esc(gm[2])}</span>` : gapHTML(+gm[1]); i += gm[0].length; continue; }
      let j = i + 1;
      while (j < text.length && text[j] !== '{' && !marks.some((x) => x.s === j)) j++;
      h += esc(text.slice(i, j)); i = j;
    }
    const order = cfg.keep ? words.map((w, k) => [w, k]) : S.shuffled(words, text);
    const boxHTML = words.length ? `<div class="clz-box" role="group" aria-label="Word box"><div class="clz-bh">Word box</div><div class="clz-ws">${order.map(([w, k]) => (still
      ? `<span class="clz-chip${show && acc.some((a) => low(a[0]) === low(w)) ? ' used' : ''}">${esc(w)}</span>`
      : `<button type="button" class="clz-chip" data-i="${k}">${esc(w)}</button>`)).join('')}</div></div>` : '';

    const w = el('div', 'clz');
    w.innerHTML = `<div class="clz-pass">${cfg.title ? `<span class="clz-pt">${esc(cfg.title)}</span>` : ''}${h}</div>${boxHTML}${still ? '' : '<div class="clz-line" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const clues = [...w.querySelectorAll('.clz-clue')];
    const paintClues = (on) => clues.forEach((c) => c.classList.toggle('on', c.dataset.g.split(' ').some((g) => on.has(+g))));
    const passage = (val) => text.replace(/\{(\d+)\}/g, (_, k) => { const v = val(+k); return v || `blank ${+k + 1}`; });
    if (still) {
      paintClues(new Set(litStart));
      const speak = () => `${cfg.title ? cfg.title + '. ' : ''}${passage((k) => (show ? capd(acc[k][0], k) : ''))}`;
      return { speak, ready: () => true, check: () => ({ ok: true }) };
    }

    const gapEls = [...w.querySelectorAll('.clz-gap')];
    const inputs = typed ? gapEls.map((g) => g.querySelector('.clz-in')) : [];
    const chips = [...w.querySelectorAll('.clz-chip')].sort((a, b) => a.dataset.i - b.dataset.i);
    const line = w.querySelector('.clz-line');
    const pick = new Array(n).fill(null);
    let mark = new Array(n).fill(''), cur = typed ? null : 0, locked = false;
    const glow = new Set();
    const name = (k) => `gap ${k + 1}`;
    const Name = (k) => (one ? 'The gap' : `Gap ${k + 1}`);
    const list = (ks) => { const t = ks.map((k) => k + 1); return one ? 'The gap' : t.length === 1 ? `Gap ${t[0]}` : `Gaps ${t.slice(0, -1).join(', ')} and ${t[t.length - 1]}`; };
    const valOf = (k) => (typed ? inputs[k].value.trim() : pick[k] == null ? '' : capd(words[pick[k]], k));
    const nextEmpty = (from) => { for (let d = 1; d <= n; d++) { const k = (from + d + n) % n; if (pick[k] == null) return k; } return null; };
    const say = (t) => { line.textContent = t; };
    const START = typed ? (one ? 'Tap the gap and write one word in it.' : 'Tap a gap and write one word in it.')
      : one ? 'Tap a word in the box to put it in the gap.' : 'Gap 1 is lit up. Tap a word in the box to put it in.';
    say(START);

    function paint() {
      gapEls.forEach((g, k) => {
        if (!typed) {
          g.querySelector('.clz-w').textContent = valOf(k);
          g.classList.toggle('full', pick[k] != null);
          g.classList.toggle('cur', k === cur && !locked && pick[k] == null);
          g.setAttribute('aria-label', `Gap ${k + 1}: ${pick[k] == null ? 'empty' : valOf(k)}${k === cur && !locked ? ', lit up' : ''}`);
        }
        g.classList.toggle('right', mark[k] === 'right');
        g.classList.toggle('wrong', mark[k] === 'wrong');
      });
      chips.forEach((c) => {
        const k = pick.indexOf(+c.dataset.i);
        c.classList.toggle('used', k !== -1);
        c.setAttribute('aria-label', k === -1 ? words[+c.dataset.i] : `${words[+c.dataset.i]}, used in gap ${k + 1}. Tap to take it back.`);
      });
      inputs.forEach((x) => { x.readOnly = locked; });
      paintClues(glow);
    }

    if (!typed) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const g = ev.target.closest('.clz-gap[data-k]');
        const c = ev.target.closest('.clz-chip[data-i]');
        if (!g && !c) return;
        mark = mark.map(() => '');
        if (g) {
          const k = +g.dataset.k;
          if (pick[k] != null) { const was = words[pick[k]]; pick[k] = null; cur = k; say(`“${was}” is back in the box. ${Name(k)} is empty and lit up.`); }
          else { cur = k; say(`${Name(k)} is lit up. Tap a word in the box to put it in.`); }
        } else {
          const ix = +c.dataset.i, k = pick.indexOf(ix);
          if (k !== -1) { pick[k] = null; cur = k; say(`“${words[ix]}” is back in the box. ${Name(k)} is empty again.`); }
          else if (cur == null || pick[cur] != null) { cur = nextEmpty(-1); if (cur == null) { say('Every gap is full. Tap a gap to change it.'); paint(); return; } }
          if (k === -1 && cur != null && pick[cur] == null) {
            const t = cur; pick[t] = ix; cur = nextEmpty(t);
            if (S.pref('readAloud', false)) S.speak(words[ix]);
            say(`${Name(t)} now says “${valOf(t)}”.${cur == null ? (one ? ' Read the sentence again with it in.' : ' Every gap is full. Read the passage again with your words in.') : ` Now ${name(cur)}.`}`);
          }
        }
        S.sfx('tap'); paint(); ctx.changed();
      });
    } else {
      w.addEventListener('input', (ev) => { const x = ev.target.closest('.clz-in'); if (!x || locked) return; mark[+x.dataset.k] = ''; paint(); ctx.changed(); });
      w.addEventListener('change', (ev) => {
        const x = ev.target.closest('.clz-in'); if (!x) return;
        const k = +x.dataset.k, v = x.value.trim();
        say(v ? `${Name(k)} says “${v}”.${inputs.every((y) => y.value.trim()) ? (one ? ' Read the sentence again with it in.' : ' Every gap has a word. Read the passage again with your words in.') : ''}` : `${Name(k)} is empty.`);
      });
      w.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Enter') return;
        const x = ev.target.closest('.clz-in'); if (!x) return;
        const k = +x.dataset.k;
        const nx = inputs.find((y, j) => j > k && !y.value.trim()) || inputs.find((y) => y !== x && !y.value.trim());
        if (nx) { ev.preventDefault(); ev.stopPropagation(); nx.focus(); }
      });
    }
    paint();

    /** Whether gap k fits, and if not, what to look at: the clue, never the word. */
    function judge(k) {
      const g = G[k];
      const told = (v) => (g.say && (g.say[v] || g.say[low(v)])) || g.msg || 'Read the whole sentence again. Which word fits and makes sense?';
      if (!typed) { const v = words[pick[k]]; return acc[k].some((a) => low(a) === low(v)) ? { ok: true } : { ok: false, msg: told(v) }; }
      const v = inputs[k].value.trim().replace(/[.,!?;:]+$/, '');
      if (/\s/.test(v)) return { ok: false, msg: 'Write just one word in each gap.' };
      const hit = acc[k].find((a) => low(a) === low(v));
      if (!hit) return { ok: false, msg: told(v) };
      const big = /^[A-Z]/.test(v);
      if ((starts[k] || /^[A-Z]/.test(hit)) && !big) return { ok: false, msg: starts[k] ? 'This gap starts a sentence. How does a sentence start?' : 'This word is a special name. How does a special name start?' };
      if (!starts[k] && !/^[A-Z]/.test(hit) && big) return { ok: false, msg: 'This gap is in the middle of a sentence. Does your word need a capital letter?' };
      return { ok: true };
    }

    return {
      speak: () => `${cfg.title ? cfg.title + '. ' : ''}${passage(valOf)} ${typed ? (one ? 'Write one word in the gap.' : 'Write one word in each gap.') : `The words in the box: ${words.join(', ')}.`}`,
      ready: () => (typed ? inputs.every((x) => x.value.trim()) : pick.every((v) => v != null)),
      check() {
        const res = G.map((_, k) => judge(k));
        mark = res.map((r) => (r.ok ? 'right' : 'wrong'));
        const bad = mark.map((m, k) => (m === 'wrong' ? k : -1)).filter((k) => k !== -1);
        cur = null;
        if (!bad.length) { paint(); say(one ? 'It fits. Read the sentence again with the word in.' : 'Every gap fits. Read the whole passage again with your words in.'); return { ok: true }; }
        bad.forEach((k) => glow.add(k));
        paint();
        const lights = bad.some((k) => G[k].clue) ? ' The words that help are lit up.' : '';
        say(`${list(bad)} ${bad.length === 1 ? 'needs' : 'need'} another look.${lights}`);
        return { ok: false, msg: (one ? '' : `Gap ${bad[0] + 1}: `) + res[bad[0]].msg };
      },
      retry() {
        const bad = mark.map((m, k) => (m === 'wrong' ? k : -1)).filter((k) => k !== -1);
        if (!typed) bad.forEach((k) => { pick[k] = null; });
        mark = mark.map(() => '');
        cur = typed ? null : bad.length ? bad[0] : nextEmpty(-1);
        paint();
        if (!bad.length) return;
        const lights = glow.size && bad.some((k) => G[k].clue) ? ' The words that help are still lit up.' : '';
        say(typed ? `Change the word in ${list(bad).toLowerCase()}.${lights}` : `${list(bad)} ${bad.length === 1 ? 'is' : 'are'} empty again.${lights} Tap a word in the box.`);
      },
      reveal() {
        if (typed) G.forEach((_, k) => { inputs[k].value = capd(acc[k][0], k); });
        else {
          pick.fill(null);
          G.forEach((_, k) => { for (const a of acc[k]) { const ix = words.findIndex((b, j) => low(b) === low(a) && !pick.includes(j)); if (ix !== -1) { pick[k] = ix; break; } } });
        }
        mark = G.map(() => 'right'); G.forEach((_, k) => glow.add(k)); cur = null;
        paint();
        say(one ? 'Here is the gap filled. The lit words are the clue.' : 'Here is every gap filled. The lit words are the clues.');
      },
      lock(on) { locked = !!on; w.classList.toggle('locked', locked); paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const GR = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  S.scene('clz-sib', `<circle class="kin" cx="44" cy="34" r="15"/>${GR}
    <path class="ink" d="M212 160V66M234 160V66M212 142h22M212 124h22M212 106h22M212 88h22"/>
    <rect class="dye" x="206" y="58" width="36" height="9" rx="2"/>
    <path class="fill" d="M240 60c30 4 44 30 54 62 6 20 16 28 32 30v10c-26 0-38-14-46-38-10-32-20-52-40-56z"/>
    <path class="ink" d="M226 58v-12M210 46h32"/>
    ${S.PERSON(104, 160, 1, { hair: 'long', armUp2: true })}${S.PERSON(156, 160, 0.74, { armUp: true })}`);
  S.scene('clz-soup', `${GR}
    ${S.PERSON(104, 160, 1.3, { hair: 'long' })}
    <path class="ink" d="M126 86h22M128 94h16M127 78l18-5" opacity=".6"/>
    <rect class="soft" x="30" y="118" width="286" height="10" rx="3"/><path class="ink" d="M30 118h286M52 128v32M294 128v32"/>
    <path class="paper" d="M166 92h84c-2 18-20 26-42 26s-40-8-42-26z"/><ellipse class="dye" cx="208" cy="92.5" rx="41" ry="5.5"/>
    <path class="ink" d="M190 82c-7-8 7-12 0-20s7-12 0-20M208 80c-7-8 7-12 0-20s7-12 0-20M226 82c-7-8 7-12 0-20s7-12 0-20" opacity=".55"/>
    <path class="ink" d="M232 92l22-32"/>`);

  /* ---------- the passages ---------- */
  const POOL = { title: 'Ravi’s Saturday', text: 'On Saturday, Ravi went to the {0} with Dad. He swam in the deep end. Then he dried himself with a {1}. He was hungry, so Dad bought him a {2}.',
    box: ['pool', 'towel', 'sandwich'],
    gaps: [
      { a: 'pool', clue: 'swam', msg: 'Read the next sentence. What did Ravi do there?' },
      { a: 'towel', clue: 'dried himself', msg: 'Read the words just before the gap. What do you dry yourself with?' },
      { a: 'sandwich', clue: 'hungry', msg: 'Read the sentence again. How did Ravi feel?' },
    ] };
  const SPORTS = { title: 'Sports Day', text: 'It was Sports Day. Mei was in a {0} with five other girls. She ran as fast as she could and came {1}. Her teacher gave her a gold {2}. Mei smiled all the way home because she was so {3}.',
    box: ['race', 'first', 'medal', 'happy', 'sad'],
    gaps: [
      { a: 'race', clue: 'ran', msg: 'Read the next sentence. What was Mei doing with five other girls?' },
      { a: 'first', clue: 'as fast as she could', msg: 'She ran as fast as she could. Read on to the gold. How well did she do?' },
      { a: 'medal', clue: 'gold', msg: 'Read the word just before the gap. What gold thing can a teacher give you?' },
      { a: 'happy', clue: 'smiled', msg: 'Mei smiled all the way home. How did she feel?',
        say: { sad: '“She was so sad” sounds fine on its own. But read the whole sentence. Does a sad girl smile all the way home?' } },
    ] };
  const WET = { title: 'A wet morning', text: 'Mei looked out of the window. The sky was full of dark {0}. Soon, it began to rain {1}. Mei put on her {2} so that she would stay {3}.',
    box: ['clouds', 'heavily', 'raincoat', 'dry', 'wet'],
    gaps: [
      { a: 'clouds', clue: ['sky', 'dark'], msg: 'Read the words just before the gap. What makes the sky dark?' },
      { a: 'heavily', clue: 'rain', msg: 'Read the words just before the gap. How did it rain?' },
      { a: 'raincoat', clue: 'rain', msg: 'It was raining. What can Mei put on to keep the rain off?' },
      { a: 'dry', clue: 'put on her', msg: 'Why do we put on something for the rain? Read the whole sentence.',
        say: { wet: '“Wet” sounds right on a rainy day. But read the whole sentence. Does Mei put on something for the rain so she will be wet?' } },
    ] };
  const PLAY = { title: 'Now and yesterday', text: 'Mei and her brother {0} at the playground now. Mei {1} on the slide, and her brother is on the swing. Yesterday, they {2} at the beach. That day, the sea {3} calm and blue.',
    box: ['is', 'are', 'was', 'were'],
    gaps: [
      { a: 'are', clue: ['Mei and her brother', 'now'], msg: 'Who is at the playground: one, or more than one? Is it now, or already over?' },
      { a: 'is', clue: ['Mei', 'brother is'], msg: 'Mei is one girl. Read the rest of the sentence. Is it now, or already over?' },
      { a: 'were', clue: ['Yesterday', 'they'], msg: 'Find the time word. Is it now, or already over? Who is it about?' },
      { a: 'was', clue: ['That day', 'the sea'], msg: 'That day was yesterday. Is the sea one thing, or more than one?' },
    ] };
  const KOPI = { title: 'Ali’s puppy', text: 'Ali has {0} puppy called Kopi. Every evening, {1} takes Kopi to the park. Ali throws {2} old ball, and Kopi runs after it. Then {3} both rest under a tree.',
    box: ['a', 'an', 'he', 'him', 'they'],
    gaps: [
      { a: 'a', clue: 'puppy', msg: 'Read the word just after the gap. Say it with each small word. Which sounds right?' },
      { a: 'he', clue: ['Ali has', 'takes'], msg: 'Who takes Kopi to the park? Read the first sentence again.',
        say: { him: '“Him” comes after a doing word, as in “Kopi licks him”. Which word comes before the doing word takes?', they: 'Say “they takes” out loud. Does it sound right? Who takes Kopi to the park?' } },
      { a: 'an', clue: 'old', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
      { a: 'they', clue: 'both rest', msg: 'Ali and Kopi both rest. Is that one, or more than one?' },
    ] };
  const HAWKER = { title: 'At the hawker centre', text: 'Last Sunday, Mei and her grandma {0} at the hawker centre. Grandma bought {1} plate of chicken rice. Mei wanted {2} ice cream, {3} Grandma said no. Then {4} sat down near a fan to eat.',
    box: ['were', 'was', 'a', 'an', 'but', 'because', 'they'],
    gaps: [
      { a: 'were', clue: ['Last Sunday', 'Mei and her grandma'], msg: 'Who was at the hawker centre: one person, or two? Find the time word too.',
        say: { was: '“Was” is for one. Read all the words before the gap. Who was at the hawker centre?' } },
      { a: 'a', clue: 'plate', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
      { a: 'an', clue: 'ice cream', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
      { a: 'but', clue: 'said no', msg: 'Mei wanted something, and Grandma said no. Is that a reason, or something different?' },
      { a: 'they', clue: 'sat down', msg: 'Who sat down to eat? Mei and her grandma: one person, or two?' },
    ] };
  const MONDAY = { title: 'Monday morning', text: '{0} is Monday morning. Mei looks out of the window. The sky is grey, so she takes {1} umbrella. Then she and her brother walk to school. {2} are never late.',
    gaps: [
      { a: ['It', 'Today', 'This'], clue: 'Monday morning', msg: 'Say the sentence with your word in. Which short word fits before “is Monday morning”?' },
      { a: ['an', 'her', 'the', 'one', 'my', 'his', 'their', 'our', 'that', 'this', 'Mum’s', 'Dad’s', 'Mummy’s', 'Daddy’s'], clue: 'umbrella', msg: 'Read the word just after the gap. Which small word fits before it?',
        say: { a: 'Say “a umbrella” out loud. Umbrella starts with a vowel sound. Which small word goes before it?' } },
      { a: ['They', 'Both'], clue: 'she and her brother', msg: 'Who are never late? Mei and her brother: one, or more than one?' },
    ] };
  const BACK = { title: 'Back to school', text: 'Yesterday was Sunday, so today is {0}. Ali goes back to school. In class, he sits next to his friend Ravi. Ali is a little taller {1} Ravi. At recess, they help each {2} with their spelling.',
    gaps: [
      { a: ['Monday'], clue: 'Yesterday was Sunday', msg: 'Yesterday was Sunday. Which day comes after Sunday?' },
      { a: ['than'], clue: 'taller', msg: 'Ali is taller … Ravi. Which small word goes between taller and Ravi?' },
      { a: ['other'], clue: 'help each', msg: 'Ali helps Ravi, and Ravi helps Ali. They help each …?' },
    ] };
  const cz = (p, more) => Object.assign({ type: 'clz-card' }, p, more);

  window.Studio.topic({
    id: 'e-cloze', subject: 'english', title: 'Filling in the gaps',
    unit: 'Reading',
    blurb: 'Read a short passage with gaps, and fill each one. Use the clues around the gap, choose from a word box, and think of your own word when there is no box.',
    badge: { name: 'Gap filler', glyph: 'sentence' },
    lessons: [
      {
        id: 'whole', title: 'Read it all first', mins: 5,
        goal: 'Read the whole passage before you fill a gap, and check each gap by reading it again.',
        screens: [
          { type: 'choice', text: card('Mei took her ____ to the park. She held its string tight as it flew high in the sky.'),
            ask: 'Which word fits the gap?', options: ['kite', 'ball', 'doll'], answer: 0, cols: true,
            wrong: { 1: 'A ball fits the first sentence. Now read the next one. Does a ball have a string?', 2: 'A doll fits the first sentence. Now read the next sentence. Does it still fit?' },
            hint: 'Read past the gap, to the very end.',
            why: 'The next sentence says it has a string and flies high in the sky. That is a kite. The clue came after the gap.' },
          { type: 'say', title: 'Read it all first',
            text: `A short story with gaps is a ${term('cloze passage')}. Read the whole passage first. A clue can come after the gap.`,
            fig: pic('kite', 'A girl holds the string of a kite flying high in the sky.') },
          { type: 'widget', ask: 'Read the whole passage first. Then fill each gap.', widget: cz(POOL),
            hint: 'Read every sentence before you choose. Some clues come later.',
            why: 'Ravi swam, so he went to the pool. He dried himself with a towel. He was hungry, so Dad bought him a sandwich.' },
          { type: 'choice', text: card('On Saturday, Ravi went to the ____ with Dad. He swam in the deep end.'),
            ask: 'The word is pool. Which words tell you?', options: ['The words in the next sentence', 'The words just before the gap', 'The first two words'], answer: 0,
            wrong: { 1: '“Went to the” fits many places: the zoo, the shop, the park. Which words tell you there was water?', 2: '“On Saturday” tells you when. Does it tell you where Ravi went?' },
            hint: 'Which words tell you Ravi was in water?',
            why: '“He swam in the deep end” comes after the gap. That is why you read the whole passage first.' },
          { type: 'widget', ask: 'Tap the word that tells you what goes in the gap.',
            widget: { type: 'mark', text: 'Lina picked up her ____. She began to read it to her little brother.', answers: [8], what: 'clue word', whats: 'clue words',
              notes: { '____': 'That is the gap itself. Which word in the next sentence tells you what Lina picked up?', picked: '“Picked up” fits many things: a ball, a cup, a bag. Which word tells you more?', began: '“Began” tells when she started. What did she do with the thing?', brother: 'Her brother is who she read to. What did she do with the thing?', little: '“Little” tells about her brother. What did Lina do with the thing?', it: '“It” is the thing she picked up. What did she do with it?' } },
            hint: 'Read the next sentence. What did Lina do with it?',
            why: '“Read” tells you it is something you can read, like a book. The clue is in the next sentence.' },
          { type: 'choice', text: ['Ravi filled in a gap like this.', card(`Dad cooked our dinner in the ${lit('bathroom')}.`)],
            ask: 'Read the sentence again with his word in. Does it make sense?', options: ['Yes, it makes sense', 'No, it does not'], answer: 1,
            wrong: { 0: 'Picture it: Dad with a pot of rice in the bathroom. Is that where we cook?' },
            hint: 'Read the whole sentence out loud. Picture it.',
            why: 'We do not cook in a bathroom. Kitchen makes sense. Reading the sentence again with the word in catches the mistake.' },
          { type: 'say', title: 'Check it',
            text: 'When every gap is full, read each sentence again with your word in. Does it sound right? Does it make sense?',
            fig: lines(`Dad cooked our dinner in the ${hl('kitchen')}.`) },
          { type: 'order', ask: 'Put the steps in order.',
            items: ['Read the whole passage.', 'Read the sentence with the gap.', 'Look for clues and choose a word.', 'Read the sentence again with the word in.'],
            hint: 'What do you do before you fill any gap?',
            why: 'First the whole passage, then the sentence. Choose a word from the clues, then read it again to check.' },
          { type: 'widget', ask: 'Read the whole passage first. Then fill each gap.', widget: cz(SPORTS),
            hint: 'Some clues come after the gap. Read to the end first.',
            why: 'Mei was in a race and came first. She got a gold medal, and she smiled because she was happy. Sad sounds fine, but it does not match the smile.' },
        ],
        takeaways: ['A cloze passage is a short story with gaps.', 'Read the whole passage first. A clue can come after the gap.', 'When the gaps are full, read each sentence again to check.'],
        say: { prompt: 'In your own words: why do you read the whole passage before you fill a gap?', ref: 'A clue can come later in the passage, so I read it all first. Then I fill each gap and read it again to check.' },
      },
      {
        id: 'clues', title: 'Clues around the gap', mins: 5,
        goal: 'Use the words just before and after a gap, the kind of word it needs, and the meaning, to choose a word.',
        screens: [
          { type: 'choice', text: card('The ____ are playing football in the field.'),
            ask: 'Which word fits the gap?', options: ['children', 'boy', 'girl'], answer: 0, cols: true,
            wrong: { 1: '“The boy” sounds fine until you read on. Read the word just after the gap. Is “are” for one boy, or for more than one?', 2: '“The girl” sounds fine until you read on. Read the word just after the gap. Is “are” for one girl, or for more than one?' },
            hint: 'Look at the word just after the gap.',
            why: 'The word after the gap is “are”, and are is for more than one. Children means more than one child. The lesson Is or are has more.' },
          { type: 'say', title: 'Clues around the gap',
            text: `The words just before and just after a gap are ${term('clues')}. Small words like an, are, was and three tell you what fits.`,
            fig: grid([['an ____', 'an apple, an egg'], ['____ are', 'the children are'], ['three ____', 'three books'], ['was ____', 'was happy, was late']]) },
          { type: 'fill', ask: 'Which word fits?', template: 'At recess, Mei ate an {0}.', bank: ['apple', 'pear', 'banana'], answers: ['apple'],
            wrong: { pear: 'Read the word just before the gap. Say “an pear”. Does it sound right?', banana: 'Read the word just before the gap. Say “an banana”. Does it sound right?' },
            hint: 'Look at the word just before the gap.',
            why: 'An goes before a word that starts with a vowel sound, like apple. You met a and an in the topic A, an and the.' },
          { type: 'fill', ask: 'Fill both gaps.', template: 'I have one {0} in my bag. Mei has three {1} in hers.', bank: ['pencil', 'pencils'], answers: ['pencil', 'pencils'],
            wrong: { pencils: 'Read the number just before each gap. Is it one, or more than one?', pencil: 'Read the number just before each gap. Is it one, or more than one?' },
            hint: 'Look at the number just before each gap.',
            why: 'One pencil, three pencils. A number before the gap tells you one, or more than one.' },
          { type: 'choice', text: card('The ____ cat slept in the sun.'),
            ask: 'What kind of word does the gap need?', options: ['a describing word', 'a doing word', 'a joining word'], answer: 0,
            wrong: { 1: 'Try one: “The run cat slept.” Does a doing word fit before cat?', 2: 'Try one: “The and cat slept.” Does a joining word fit there?' },
            hint: 'Try a word of each kind in the gap. Which one sounds right?',
            why: 'A describing word tells more about the cat: the fat cat, the lazy cat. Other gaps need a naming word, a doing word or a joining word.' },
          { type: 'sort', ask: 'Does each gap need a naming word or a doing word?', bins: ['Naming', 'Doing'],
            items: [['Ali ____ fast.', 1], ['The ____ barked.', 0], ['Mei ____ a song.', 1], ['I ate an ____.', 0], ['Birds ____ in trees.', 1], ['My ____ is red.', 0]],
            hint: 'Try a word in each gap. Is it a person, an animal, a place or a thing? Or is it something you do?',
            why: 'A doing word fits after Ali, Mei and birds: runs, sang, live. A naming word fits after the, an and my: dog, apple, bag.' },
          { type: 'fill', ask: 'Which word fits?', template: 'The soup was very {0}, so Mei blew on it.', bank: ['hot', 'cold', 'sweet'], answers: ['hot'],
            wrong: { cold: '“Very cold” sounds fine on its own. But read to the end. Why do we blow on soup?', sweet: 'Soup can be sweet. But read to the end. Would blowing on it help?' },
            hint: 'Read the whole sentence. Why would Mei blow on her soup?',
            why: 'We blow on hot soup to cool it. Cold sounds right, but it means the opposite. Read the whole sentence for its meaning.' },
          { type: 'say', title: 'Does it make sense?',
            text: 'A word can sound right but mean the opposite. Read the whole sentence, and the story, to check what it means.',
            fig: pic('clz-soup', 'A girl sits at a table and blows on a bowl of soup. Steam rises from the bowl.') },
          { type: 'widget', ask: 'This box has meaning words. Fill each gap.', widget: cz(WET),
            hint: 'Read the whole passage first. Ask what each sentence means.',
            why: 'The sky was full of dark clouds, and it rained heavily. Mei put on her raincoat so that she would stay dry. Wet sounds right, but a raincoat keeps you dry.' },
        ],
        takeaways: ['The words just before and after a gap are clues: an apple, the children are, three books.', 'Ask what kind of word the gap needs: a naming word, a doing word or a describing word.', 'A word can sound right but mean the opposite. Read the whole sentence for its meaning.'],
        say: { prompt: 'In your own words: what clues can you find around a gap?', ref: 'The words just before and after the gap, like an or are. The kind of word it needs. And what the sentence means.' },
      },
      {
        id: 'grammar', title: 'Grammar gaps', mins: 5,
        goal: 'Fill a grammar cloze from a word box: find who it is about and the time word, and use each word once.',
        screens: [
          { type: 'choice', fig: pic('clz-sib', 'Mei and her little brother stand next to a slide at the playground.'),
            text: card('Yesterday, Mei and her brother ____ at the playground.'),
            ask: 'Which word fits the gap?', options: ['were', 'was', 'is'], answer: 0, cols: true,
            wrong: { 1: '“Brother” is just before the gap, and brother is one. But read all the words before it. Who was at the playground?', 2: 'Read the whole sentence. Which word tells you when?' },
            hint: 'Read every word before the gap, not just the last one.',
            why: 'Mei and her brother are two people, and yesterday is over. So it is were. The word just before the gap is not the whole clue.' },
          { type: 'say', title: 'Read the whole sentence',
            text: 'In a grammar gap, ask two things. Who is it about: one, or more than one? When did it happen: now, or already over?',
            fig: lines(`${hl('Yesterday,')} ${hl('Mei and her brother')} were at the playground.`) },
          { type: 'widget', ask: 'Fill each gap. Each word in the box is used once.', widget: cz(PLAY),
            hint: 'For each gap, ask: one or more than one? Now or already over?',
            why: 'Mei and her brother are at the playground now. Mei is on the slide. Yesterday they were at the beach, and that day the sea was calm. The topic Is or are? has more on was and were.' },
          { type: 'choice', fig: wbox(['is', 'are', 'was', 'were'], ['was']),
            text: 'Ravi wrote “was” in gap 2. Then he wrote “was” in gap 4 too.', ask: 'What has Ravi forgotten?',
            options: ['Each word in the box is used only once', 'Each gap needs two words', 'The words go in the same order as the box'], answer: 0,
            wrong: { 1: 'Each gap takes one word. What about the words in the box?', 2: 'The words in a box are mixed up on purpose. Look at the box: what has Ravi done with was?' },
            hint: 'Count how many times Ravi used was.',
            why: 'Each word in the box is used only once. When you use a word, cross it out. Then you can see which words are left.' },
          { type: 'widget', ask: 'Fill each gap from the box. One word is not needed.', widget: cz(KOPI),
            hint: 'Read the word just after each gap. Who is each sentence about?',
            why: 'A puppy, an old ball: listen to the next sound. He is Ali, before the doing word takes. They are Ali and Kopi, who both rest. Him is not needed.' },
          { type: 'widget', ask: 'Tap the time words. They tell you when it happened.',
            widget: { type: 'mark', text: 'Last night, Mei and Ali ____ too tired to read.', answers: [0, 1], what: 'time word', whats: 'time words',
              notes: { '____': 'That is the gap. Which words tell you when?', Mei: '“Mei” tells you who. Which words tell you when?', Ali: '“Ali” tells you who. Which words tell you when?', and: '“And” joins Mei and Ali. Which words tell you when?', tired: '“Tired” tells how they felt. Which words tell you when?', too: '“Too” goes with tired. Which words tell you when?', read: '“Read” tells what they were too tired to do. Which words tell you when?', to: '“To” goes with read. Which words tell you when?' } },
            hint: 'Look at the start of the sentence.',
            why: 'Last night tells you it is already over. Mei and Ali are two people, so the gap needs were. The topic Yesterday and today has more time words.' },
          { type: 'fill', ask: 'Fill both gaps.', template: 'Mei wore her raincoat {0} it was raining. Ravi wanted to fly his kite, {1} there was no wind.', bank: ['because', 'but'], answers: ['because', 'but'],
            wrong: { but: '“But” joins two things that are different. Is a raincoat on a rainy day a surprise?', because: '“Because” gives a reason. Is “no wind” a reason to fly a kite?' },
            hint: 'Does the second part give a reason, or something different?',
            why: '“Because” gives the reason: it was raining. “But” shows something different: he wanted to fly his kite, but there was no wind. The topic Joining words has more.' },
          { type: 'widget', ask: 'Fill each gap from the box. Two words are not needed.', widget: cz(HAWKER),
            hint: 'Read the whole sentence each time: who, when, the next sound, and what it means.',
            why: 'Mei and her grandma were there last Sunday. A plate, an ice cream. Mei wanted one, but Grandma said no. Then they sat down to eat.' },
        ],
        takeaways: ['Read the whole sentence, not just the word before the gap.', 'Ask who it is about and when it happened: is or are, was or were.', 'Each word in the box is used only once. Cross it out when you use it.'],
        say: { prompt: 'In your own words: how do you choose between was and were in a gap?', ref: 'I read the whole sentence. I find who it is about: was for one, were for more than one. I check the time word too.' },
      },
      {
        id: 'nobox', title: 'Gaps with no box', mins: 5,
        goal: 'Think of one word that fits a gap with no word box, using the same clues, and check it.',
        screens: [
          { type: 'choice', text: card('It began to rain, so Lina opened her ____. Now she would not get wet.'),
            ask: 'There is no word box. Which word would you write?', options: ['umbrella', 'window', 'mouth'], answer: 0, cols: true,
            wrong: { 1: 'Read the next sentence. Would an open window keep Lina dry?', 2: 'Lina could open her mouth. But read on. Would that keep her dry?' },
            hint: 'Read to the end. What keeps you from getting wet?',
            why: 'An umbrella keeps Lina dry. With no box, you think of a word that fits, using the same clues.' },
          { type: 'say', title: 'No word box',
            text: 'Some gaps have no box. Think of one word that fits. Use the same clues, then read the sentence again with your word in.',
            fig: pic('rain', 'A child holds an umbrella in the rain.') },
          { type: 'choice', text: card('Every morning, Ravi ____ his bike to school.'),
            ask: 'What kind of word does the gap need?', options: ['a doing word', 'a naming word', 'a describing word'], answer: 0,
            wrong: { 1: 'Try one: “Ravi teacher his bike to school.” Does a naming word fit?', 2: 'Try one: “Ravi happy his bike to school.” Does a describing word fit?' },
            hint: 'What does Ravi do with his bike?',
            why: 'Ravi rides his bike. The gap needs a doing word. Every morning tells you it happens every day, so rides ends in s.' },
          { type: 'write', text: card('Mum took Mei to buy fish and vegetables. They went to the wet ____.'),
            ask: 'Write the word that fills the gap.', starter: 'They went to the wet', min: 1, need: [['market', 'markets']],
            short: 'Write one word to finish the sentence.',
            needMsg: 'Where do people buy fish and vegetables? Read the first sentence again.',
            endMsg: 'Your word ends the sentence. What goes after it?',
            example: 'They went to the wet market.',
            hint: 'Read the first sentence. What did they go to buy?',
            why: 'A wet market sells fish and vegetables. The clue was in the first sentence.' },
          { type: 'widget', ask: 'Write one word in each gap. Tap a gap to start.', widget: cz(MONDAY),
            hint: 'Use the clues: the word after the gap, and who it is about.',
            why: 'It is Monday morning. She takes an umbrella, or her umbrella. They are never late: Mei and her brother are more than one.' },
          { type: 'multi', text: card('Mei brushes her ____ every morning.'), ask: 'Which words could fill the gap?',
            options: ['teeth', 'hair', 'eats', 'happy'], answers: [0, 1],
            hint: 'Try each word in the sentence. Does it sound right and make sense?',
            why: 'Mei brushes her teeth, and she brushes her hair. With no box, more than one word can be right, as long as it fits and makes sense.' },
          { type: 'write', text: card('It was a hot day. Mei’s ice cream began to ____.'),
            ask: 'Write the word that fills the gap.', starter: 'Mei’s ice cream began to', min: 1, need: [['melt', 'drip', 'soften']],
            short: 'Write one word to finish the sentence.',
            needMsg: 'Read the first sentence. What happens to ice cream on a hot day?',
            endMsg: 'Your word ends the sentence. What goes after it?',
            example: 'Mei’s ice cream began to melt.',
            hint: 'It was a hot day. Picture the ice cream.',
            why: 'On a hot day, ice cream melts. The clue was the first sentence.' },
          { type: 'widget', ask: 'Write one word in each gap.', widget: cz(BACK),
            hint: 'Find the clue for each gap: a day, a word that compares, and words that go together.',
            why: 'Yesterday was Sunday, so today is Monday. Ali is taller than Ravi. They help each other.' },
        ],
        takeaways: ['With no box, think of one word that fits.', 'Use the same clues: the words around the gap, the kind of word, the time word and the meaning.', 'More than one word can fit. Read the sentence again with your word in to check.'],
        say: { prompt: 'In your own words: what do you do when a gap has no word box?', ref: 'I think of one word that fits. I use the clues around the gap and what the story means. Then I read the sentence again to check.' },
      },
    ],
    keyIdeas: [
      { id: 'whole', text: 'A <b>cloze passage</b> is a short story with gaps. Read the whole passage first: a clue can come after the gap.', say: 'Why do you read the whole passage before you fill a gap?',
        fig: { type: 'clz-card', text: 'Mei took her {0} to the park. She held its string as it flew high in the sky.', gaps: [{ a: 'kite', clue: ['string', 'flew high'] }], show: true, lit: true } },
      { id: 'around', text: 'The words <b>just before and after</b> a gap are clues: an apple, the children are, three books.', say: 'What do the words just before and after a gap tell you?' },
      { id: 'kind', text: 'Ask what <b>kind of word</b> the gap needs: a naming word, a doing word, a describing word or a joining word.', say: 'How can you tell what kind of word a gap needs?' },
      { id: 'whowhen', text: 'For a grammar gap, read the <b>whole sentence</b>. Who is it about? Is it now, or already over?', say: 'How do you choose between was and were in a gap?',
        fig: { type: 'clz-card', text: 'Yesterday, Mei and her brother {0} at the playground.', gaps: [{ a: 'were', clue: ['Yesterday', 'Mei and her brother'] }], show: true, lit: true } },
      { id: 'meaning', text: 'A word can sound right but mean the <b>opposite</b>. We blow on hot soup, not cold soup.', say: 'Why is “The soup was cold, so she blew on it” wrong?' },
      { id: 'once', text: 'Each word in the <b>word box</b> is used only once. Cross it out when you use it.', say: 'What do you do with a word in the box once you have used it?' },
      { id: 'nobox', text: 'With <b>no box</b>, think of one word that fits. Then read the sentence again with your word in.', say: 'What do you do when a gap has no word box?' },
    ],
    glossary: [
      { term: 'cloze passage', def: 'A short story with gaps to fill. Some have a word box.' },
      { term: 'gap', def: 'A space where a word is missing. At recess, Mei ate an ____.' },
      { term: 'word box', def: 'A box of words to choose from. Each word is used only once, and some may not be needed.' },
      { term: 'clue', def: 'Words that help you work out what fits. In “an ____”, the word an is a clue.' },
      { term: 'time word', def: 'A word that tells when: yesterday, now, last Sunday, every day.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'whole', text: card('Ben put his ____ on his head. It kept the sun out of his eyes.'),
        ask: 'Which word fits the gap?', options: ['cap', 'shoe', 'bag'], answer: 0, cols: true,
        why: 'The next sentence says it kept the sun out of his eyes. A cap does that. The clue came after the gap.' },
      { type: 'choice', lesson: 'whole', ask: 'You are given a cloze passage. What should you do first?',
        options: ['Read the whole passage', 'Fill in the first gap', 'Look only at the word box'], answer: 0,
        why: 'Read the whole passage first. A clue for a gap can come later in the passage.' },
      { type: 'fill', lesson: 'clues', ask: 'Which word fits?', template: 'Mei saw an {0} at the zoo.', bank: ['elephant', 'tiger', 'zebra'], answers: ['elephant'],
        why: 'The word before the gap is an, so the next word starts with a vowel sound: an elephant.' },
      { type: 'choice', lesson: 'clues', text: card('Mei was very ____, so she went to bed early.'),
        ask: 'Which word fits the gap?', options: ['tired', 'awake', 'hungry'], answer: 0, cols: true,
        why: 'Tired people go to bed early. Awake sounds right after very, but it means the opposite.' },
      { type: 'choice', lesson: 'grammar', text: card('Last night, Ali and his dog ____ asleep on the sofa.'),
        ask: 'Which word fits the gap?', options: ['were', 'was', 'is'], answer: 0, cols: true,
        why: 'Ali and his dog are two, and last night is over, so were. Read all the words before the gap, not just dog.' },
      { type: 'widget', lesson: 'grammar', ask: 'Fill each gap from the box. One word is not needed.',
        widget: { type: 'clz-card', title: 'My cat', text: 'I have {0} cat called Tiger. He {1} grey and white. Every night, he sleeps on {2} old blanket.',
          box: ['a', 'an', 'is', 'are'],
          gaps: [
            { a: 'a', clue: 'cat', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
            { a: 'is', clue: 'He', msg: 'Tiger is one cat. Which word goes with he?' },
            { a: 'an', clue: 'old', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
          ] },
        why: 'A cat, an old blanket: listen to the next sound. He is one cat, so is.' },
      { type: 'write', lesson: 'nobox', text: card('Lina dropped her plate. It broke into many ____.'),
        ask: 'Write the word that fills the gap.', starter: 'It broke into many', min: 1, need: [['pieces', 'bits', 'parts', 'shards']],
        short: 'Write one word to finish the sentence.',
        needMsg: 'Read the word just before the gap: many. What does a broken plate turn into?',
        endMsg: 'Your word ends the sentence. What goes after it?',
        example: 'It broke into many pieces.',
        why: 'A broken plate turns into many pieces, or bits. Many tells you the word means more than one.' },
      { type: 'multi', lesson: 'nobox', text: card('The room was dark, so Dad switched on the ____.'), ask: 'Which words could fill the gap?',
        options: ['light', 'lamp', 'fan', 'sun'], answers: [0, 1],
        why: 'A light or a lamp helps in a dark room. A fan does not, and nobody can switch on the sun. More than one word can fit.' },
    ],
    explain: [
      { q: 'Ravi filled a gap like this: “Mei and her brother was at the park.” He chose was because brother comes just before the gap. Is he right? Tell me why.',
        points: ['No, it should be were.', 'Mei and her brother are two people, so it is more than one.', 'Read the whole sentence, not just the word before the gap.'],
        model: 'No. It should be “Mei and her brother were at the park.” The sentence is about two people, Mei and her brother, so it needs were. Ravi looked only at the word just before the gap. He should read the whole sentence.' },
      { q: 'Mei wrote: “The soup was very cold, so she blew on it.” What is wrong? Tell me why.',
        points: ['Cold should be hot.', 'We blow on soup to cool it, so the soup must have been hot.', 'Cold sounds right, but it means the opposite. Read the whole sentence for its meaning.'],
        model: 'Cold should be hot. We blow on hot soup to cool it down. Cold sounds right after very, but it means the opposite of what the sentence needs.' },
    ],
    simulate: [
      { title: 'Grammar gaps', intro: 'Short passages with a box of grammar words. Use each word only once.',
        screens: [
          { type: 'widget', ask: 'Fill each gap. Two words are not needed.', widget: cz({ title: 'A rainy day', text: 'Yesterday, it {0} very wet. Mei and Ravi {1} inside all day. They played {2} board game and drank hot milk.',
            box: ['was', 'were', 'is', 'a', 'an'],
            gaps: [
              { a: 'was', clue: 'Yesterday', msg: 'Find the time word. Is it now, or already over?' },
              { a: 'were', clue: 'Mei and Ravi', msg: 'Who stayed inside: one, or more than one?' },
              { a: 'a', clue: 'board', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
            ] }),
            why: 'Yesterday it was wet. Mei and Ravi are two, so were. A board game: board does not start with a vowel sound.' },
          { type: 'widget', ask: 'Fill each gap. Three words are not needed.', widget: cz({ title: 'The new girl', text: 'A new girl joined our class today. {0} name is Priya. She sat next to me, {1} we shared my colour pencils. I hope she {2} happy here.',
            box: ['her', 'his', 'and', 'but', 'is', 'are'],
            gaps: [
              { a: 'her', clue: 'new girl', msg: 'Whose name is it? Read the first sentence again.' },
              { a: 'and', clue: 'shared', msg: 'She sat next to me, and we shared. Is that something different, or one more thing?' },
              { a: 'is', clue: 'she', msg: 'Who is it about: one, or more than one?' },
            ] }),
            why: 'Priya is a girl, so her name. And adds one more thing. She is one person, so is.' },
          { type: 'widget', ask: 'Fill each gap. One word is not needed.', widget: cz({ title: 'Pets', text: 'My cousins {0} two hamsters. Each hamster {1} a little wheel. They also have {2} old cat.',
            box: ['have', 'has', 'an', 'a'],
            gaps: [
              { a: 'have', clue: 'My cousins', msg: 'Who has the hamsters: one, or more than one?' },
              { a: 'has', clue: 'Each hamster', msg: '“Each hamster” means one at a time. Which word goes with one?' },
              { a: 'an', clue: 'old', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
            ] }),
            why: 'My cousins have, each hamster has, and an old cat.' },
          { type: 'widget', ask: 'Fill each gap. One word is not needed.', widget: cz({ title: 'Story time', text: 'Mrs Tan read us {0} story about a dragon. The dragon {1} very kind. All the children {2} quiet as they listened.',
            box: ['a', 'an', 'was', 'were'],
            gaps: [
              { a: 'a', clue: 'story', msg: 'Read the word just after the gap. Does it start with a vowel sound?' },
              { a: 'was', clue: 'The dragon', msg: 'How many dragons: one, or more than one?' },
              { a: 'were', clue: 'All the children', msg: 'All the children: one, or more than one?' },
            ] }),
            why: 'A story. The dragon was kind. All the children were quiet.' },
        ] },
      { title: 'Word box stories', intro: 'A box of meaning words. Read the whole story, then choose.',
        screens: [
          { type: 'widget', ask: 'Fill each gap. One word is not needed.', widget: cz({ title: 'Lunch time', text: 'Ravi was very {0}, so he ate two bowls of noodles. Then his tummy was {1}, and he could not eat any more. He drank some water because he was {2}.',
            box: ['hungry', 'full', 'thirsty', 'sleepy'],
            gaps: [
              { a: 'hungry', clue: 'ate two bowls', msg: 'He ate two bowls of noodles. How did he feel before that?' },
              { a: 'full', clue: 'could not eat any more', msg: 'He could not eat any more. What was his tummy like?' },
              { a: 'thirsty', clue: 'drank some water', msg: 'He drank some water. Why do we drink water?' },
            ] }),
            why: 'Hungry, so he ate. Full, so he could not eat any more. Thirsty, so he drank water.' },
          { type: 'widget', ask: 'Fill each gap. Two words are not needed.', widget: cz({ title: 'Kite day', text: 'The wind was strong, so Mei flew her {0}. It went up very {1}. Then the string broke, and Mei never saw her kite {2}.',
            box: ['kite', 'high', 'again', 'low', 'ball'],
            gaps: [
              { a: 'kite', clue: ['wind', 'string'], msg: 'Read to the end of the story. What has a string and flies in the wind?' },
              { a: 'high', clue: 'went up', msg: 'It went up. Which word goes with up?', say: { low: '“Low” sounds fine after very. But it went up. Does that match low?' } },
              { a: 'again', clue: 'never saw', msg: 'The string broke. Read the whole sentence. Did Mei see her kite after that?' },
            ] }),
            why: 'Mei flew her kite and it went up very high. Then the string broke, and she never saw it again.' },
          { type: 'widget', ask: 'Fill each gap. One word is not needed.', widget: cz({ title: 'Bedtime', text: 'It was late, and the sky was {0}. Ravi put on his pyjamas and brushed his {1}. Mum switched off the {2}, and soon Ravi fell {3}.',
            box: ['dark', 'teeth', 'light', 'asleep', 'bright'],
            gaps: [
              { a: 'dark', clue: 'late', msg: 'It was late. What is the sky like at night?', say: { bright: '“Bright” sounds fine for a sky. But read the start: it was late. Is the sky bright at night?' } },
              { a: 'teeth', clue: 'brushed his', msg: 'What do you brush before bed?' },
              { a: 'light', clue: 'switched off', msg: 'What does Mum switch off at bedtime?' },
              { a: 'asleep', clue: 'fell', msg: 'What do you do when you go to bed?' },
            ] }),
            why: 'The sky was dark. Ravi brushed his teeth, Mum switched off the light, and Ravi fell asleep.' },
        ] },
      { title: 'No box', intro: 'Write one word in each gap. More than one word can be right.',
        screens: [
          { type: 'widget', ask: 'Write one word in each gap.', widget: cz({ title: 'A birthday', text: '{0} is Siti’s birthday today. She is eight years {1}. Her friends sing to {2}, and she blows out the candles.',
            gaps: [
              { a: ['It'], clue: 'birthday today', msg: 'Which short word can start “… is Siti’s birthday today”?' },
              { a: ['old'], clue: 'eight years', msg: 'She is eight years …? Say it out loud.' },
              { a: ['her', 'Siti'], clue: 'Her friends sing', msg: 'Who do her friends sing to?' },
            ] }),
            why: 'It is Siti’s birthday. She is eight years old. Her friends sing to her.' },
          { type: 'write', text: card('The tap was dripping, so Dad turned it ____.'),
            ask: 'Write the word that fills the gap.', starter: 'The tap was dripping, so Dad turned it', min: 1, need: [['off', 'tight', 'tighter']],
            short: 'Write one word to finish the sentence.',
            needMsg: 'The tap was dripping. What did Dad do to stop it?',
            endMsg: 'Your word ends the sentence. What goes after it?',
            example: 'The tap was dripping, so Dad turned it off.',
            why: 'Dad turned the tap off to stop the drips.' },
          { type: 'widget', ask: 'Write one word in each gap.', widget: cz({ title: 'At night', text: 'Look at {0} sky tonight. It is full of twinkling {1}.',
            gaps: [
              { a: ['the', 'that', 'this', 'our'], clue: 'sky', msg: 'Read the word just after the gap. Which small word fits before sky?' },
              { a: ['stars', 'lights', 'planets'], clue: 'twinkling', msg: 'What twinkles in the night sky? Is it one, or many?' },
            ] }),
            why: 'Look at the sky tonight. It is full of twinkling stars.' },
        ] },
    ],
  });
})();
