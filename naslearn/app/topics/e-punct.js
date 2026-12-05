/* NasLearn · English · Commas and marks (Primary 2 punctuation)
   Choosing the end mark (full stop for telling, question mark for asking,
   exclamation mark for a strong feeling, surprise or a short, loud order);
   a sentence that starts with "I wonder" tells, so it ends with a full stop;
   not every sentence needs an exclamation mark; commas in a list, with
   "and" before the last thing and no comma before "and"; a comma cannot
   join two sentences; capital letters for days and places as a reminder;
   fixing a short piece of writing.
   Builds on Sentences (e-sent), which teaches what a sentence is, asking
   sentences, question words and capital letters for names; not repeated.
   Left out on purpose: commas after time words and in dates, commas with
   speech marks, two things joined by "and" with no comma (not named),
   the comma before "and" that some style guides allow.
   Topic scenes (prefix pnc): pnc-ouch (Ben bumps his toe), pnc-stop (a ball
   on the road, a car coming), pnc-wonder (Mei thinks about the moon),
   pnc-fruit (a basket of fruit), pnc-swing (Ali on a swing), pnc-desk (a
   book, a pencil, an eraser and a ruler).
   Topic widget, registered here:
     pnc-gaps  a sentence or short piece with a gap between every two words;
               tap a gap to add or change a mark, tap a word to change its
               capital letter, tap the end box to choose the end mark.
   Mark chips and options carry a hidden name (“comma”, “full stop”) so the
   read aloud voice can say them. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="pnc-hl">${t}</span>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const line = (h) => box(`<div class="pnc-line">${h}</div>`);
  const page = (...ps) => box(`<div class="pnc-page">${ps.map((p) => `<p>${p}</p>`).join('')}</div>`);

  const NAME = { ',': 'comma', '.': 'full stop', '?': 'question mark', '!': 'exclamation mark' };
  const A_NAME = { ',': 'a comma', '.': 'a full stop', '?': 'a question mark', '!': 'an exclamation mark' };
  /** A mark as a chip or option: the mark to see, and its name for the voice. Words pass through. */
  const mk = (m) => (NAME[m] ? `<span class="pnc-p">${m}</span><span class="pnc-sr"> ${NAME[m]}</span>` : m);
  /** A word said with an end mark, with the mark’s name for the voice: Ouch! */
  const said = (w, m) => `${w}${m}<span class="pnc-sr"> (${NAME[m]})</span>`;
  const MARKS = ['.', '?', '!'].map(mk);
  /** A fill screen whose chips are marks: answers, bank and wrong are written as plain marks. */
  const mfill = (o) => Object.assign({}, o, {
    type: 'fill', keepOrder: true,
    bank: (o.bank || ['.', '?', '!']).map(mk),
    answers: o.answers.map(mk),
    wrong: o.wrong ? Object.fromEntries(Object.entries(o.wrong).map(([k, v]) => [mk(k), v])) : undefined,
  });
  const gaps = (cfg) => Object.assign({ type: 'pnc-gaps' }, cfg);

  S.css('e-punct', `
.pnc-hl{color:var(--subj);font-weight:700;padding:0 2px;border-bottom:3px solid var(--subj)}
.pnc-line{font-size:24px;line-height:1.6;text-align:center}
.pnc-page{display:grid;gap:4px;font-size:21px;line-height:1.5;padding:2px 0 2px 14px;border-left:3px solid var(--line2)}
.pnc-ends{display:grid;gap:8px;width:100%}
.pnc-ends>div{display:grid;grid-template-columns:52px minmax(0,1fr);align-items:center;gap:10px;padding:8px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.pnc-ends b{font:700 46px/1 var(--text);color:var(--subj);text-align:center}
.pnc-ends .w{font-size:15px;font-weight:700;color:var(--ink3);text-align:center;line-height:1.25}
.pnc-ends small{display:block;font-size:14px;font-weight:700;color:var(--ink3)}
.pnc-ends span{font-size:19px;line-height:1.35}
.pnc-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.pnc-chips span{font:700 20px var(--text);padding:8px 14px;border-radius:999px;background:var(--soft);border:1.5px solid var(--subj)}
.pnc-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.q-chip:has(.pnc-p),.q-slot:has(.pnc-p),.q-opt:has(.pnc-sr){position:relative}
.q-chip:has(.pnc-p){min-width:64px;font-size:32px;line-height:1}
.q-slot:has(.pnc-p){font-size:30px}
.q-opt:has(.pnc-p) .pnc-p{font-size:46px;font-weight:700;line-height:1}
.q-sortrow .seg button:has(.pnc-p){position:relative;min-width:56px;font-size:30px;font-weight:700;line-height:1}
.pic-svg .pnc-skin{fill:var(--paper)}
.pic-svg .pnc-dash{fill:none;stroke:var(--ink3);stroke-width:2.5;stroke-dasharray:14 10}
.pic-svg .pnc-app{fill:var(--shu);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .pnc-pear{fill:color-mix(in srgb,var(--ok) 45%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .pnc-gr{fill:color-mix(in srgb,var(--maths) 75%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .pnc-ban{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .pnc-tick{stroke:var(--ink2);stroke-width:1.5}
.pnc{display:grid;gap:12px}
.pnc-text{--o:9px;display:flex;flex-wrap:wrap;align-items:center;row-gap:2px;font-size:24px;line-height:46px}
.pnc.caps .pnc-text{--o:3px}
.pnc-u{display:inline-flex;align-items:center}
.pnc-w{display:block;height:46px;line-height:46px;padding:0 2px;color:var(--ink);white-space:nowrap}
button.pnc-w{appearance:none;font:inherit;line-height:46px;min-width:46px;text-align:center;border:0;border-radius:8px;background:transparent;padding:0 6px;cursor:pointer;touch-action:manipulation}
button.pnc-w:hover{background:var(--bg2)}
.pnc-w.ch{color:var(--subj);font-weight:700}
.pnc-w.right{box-shadow:inset 0 -3px var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
.pnc-w.wrong{box-shadow:inset 0 -3px var(--shu);background:color-mix(in srgb,var(--shu) 10%,transparent)}
.pnc-tail{padding:0;margin-left:-5px}
.pnc-g{appearance:none;position:relative;z-index:1;flex:none;width:46px;height:46px;margin:0 calc(-1 * var(--o));padding:0 0 0 var(--o);border:0;border-radius:10px;background:transparent;font:inherit;line-height:46px;text-align:left;color:var(--subj);cursor:pointer;touch-action:manipulation}
.pnc.caps .pnc-g{padding-left:0}
.pnc-g::before{content:"";position:absolute;left:50%;top:50%;width:12px;height:26px;margin:-13px 0 0 -6px;border:2px dashed var(--line2);border-radius:6px;box-sizing:border-box}
.pnc-g:hover::before{border-color:var(--ink3)}
.pnc-g.set::before{display:none}
.pnc-k{font-size:31px;font-weight:700;line-height:0;margin-left:-3px}
.pnc.caps .pnc-k{margin-left:-5px}
.pnc-g.right .pnc-k{color:var(--ok)}
.pnc-g.wrong::before{display:block;border:2px solid var(--shu);background:color-mix(in srgb,var(--shu) 12%,transparent)}
.pnc-g.wrong.set::before{left:calc(var(--o) - 5px);width:22px;margin-left:0}
.pnc.caps .pnc-g.wrong.set::before{left:-1px}
.pnc-g.wrong .pnc-k{color:var(--shu)}
.pnc-end{appearance:none;flex:none;display:grid;place-items:center;width:48px;height:48px;margin-left:4px;padding:0;border:2px dashed var(--subj);border-radius:10px;background:var(--paper);font:700 30px/1 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.pnc-end.set{border-style:solid}
.pnc-end.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.pnc-end.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.pnc-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px}
.ls-ctl.locked .pnc button{cursor:default}
`);

  /* ---------- pnc-gaps: tap the gaps between words to add or change a mark ----------
     cfg: text   the sentence or short piece as shown, with its marks as they are now (missing or wrong):
                 'Mum bought apples pears grapes and bananas.'
          want   the same words, with the right marks and capitals: 'Mum bought apples, pears, grapes and bananas.'
          marks  the marks a gap can take, in the order a tap goes round them (default [',']).
                 A tap goes: no mark, each mark in turn, then no mark again.
          caps   true: words can be tapped to give them a capital letter, or take it away.
          ends   the marks the end box can take (['.', '?', '!']). Leave it out to show the end mark as it is.
          why    { index: 'why this word needs a capital letter' } for names (words counted from 0).
                 Days of the week, sentence starts and I have messages built in.
          endWrong { mark: 'message' } replaces the built in message for a wrong end mark.
          help   replaces the line that says what to tap.
     Check marks each gap, word and end mark that is not right yet, and says what the first one shows.
     In ctx.figure or ctx.free mode nothing is marked. */
  const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const ENDERS = '.?!';
  const capWord = (w, up) => (up ? w.charAt(0).toUpperCase() : w.charAt(0).toLowerCase()) + w.slice(1);
  const qt = (w) => `“${w}”`;

  S.widget('pnc-gaps', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const tok = (s) => String(s).trim().split(/\s+/).map((t) => { const m = t.match(/^(.*?)([.,?!]?)$/); return { w: m[1], p: m[2] }; });
    const A = tok(cfg.text), B = tok(cfg.want || cfg.text);
    if (A.length !== B.length || A.some((a, i) => a.w.toLowerCase() !== B[i].w.toLowerCase())) console.error('pnc-gaps: text and want need the same words:', cfg.text);
    const n = A.length, last = n - 1;
    const caps = !!cfg.caps, ends = cfg.ends || null;
    const cycle = ['', ...(cfg.marks || [','])];
    A.slice(0, last).forEach((a) => { if (a.p && !cycle.includes(a.p)) cycle.push(a.p); });
    const endCycle = ends ? ['', ...ends] : null;
    if (endCycle && A[last].p && !endCycle.includes(A[last].p)) endCycle.push(A[last].p);
    if (!ends && A[last].p !== B[last].p) console.error('pnc-gaps: the end mark can only change with ends:', cfg.text);
    if (!caps && A.some((a, i) => a.w !== B[i].w)) console.error('pnc-gaps: capitals can only change with caps:', cfg.text);

    const base = A.map((a) => a.w);
    const up = A.map((a) => /^[A-Z]/.test(a.w)), wantUp = B.map((b) => /^[A-Z]/.test(b.w));
    const gap = A.slice(0, last).map((a) => a.p), wantGap = B.slice(0, last).map((b) => b.p);
    let end = A[last].p;
    const wantEnd = B[last].p;
    const orig = { up: up.slice(), gap: gap.slice(), end };
    let touched = false, locked = false;
    const word = (i) => (caps ? capWord(base[i], up[i]) : base[i]);
    const plain = () => base.map((_, i) => word(i) + (i < last ? gap[i] : end)).join(' ');
    const starts = (i) => i === 0 || ENDERS.includes(wantGap[i - 1]);

    const onlyComma = cycle.length === 2 && cycle[1] === ',' && !caps && !ends;
    const HELP = cfg.help || (onlyComma ? 'Tap a gap between two words to add a comma. Tap it again to take it away.'
      : `Tap a gap to add a mark, and tap again to change it.${caps ? ' Tap a word to change its capital letter.' : ''}${ends ? ' Tap the end box for the end mark.' : ''}`);

    const w = el('div', `pnc${caps ? ' caps' : ''}`);
    const txt = el('div', 'pnc-text'), note = el('div', 'pnc-note', esc(HELP));
    note.setAttribute('aria-live', 'polite');
    w.appendChild(txt); w.appendChild(note); host.appendChild(w);
    const wEls = [], gEls = [];
    let eEl = null;
    base.forEach((_, i) => {
      const u = el('span', 'pnc-u');
      const we = caps ? el('button', 'pnc-w') : el('span', 'pnc-w');
      if (caps) { we.type = 'button'; we.dataset.w = i; }
      u.appendChild(we); wEls.push(we);
      if (i < last) { const g = el('button', 'pnc-g', '<span class="pnc-k"></span>'); g.type = 'button'; g.dataset.g = i; u.appendChild(g); gEls.push(g); }
      else if (ends) { eEl = el('button', 'pnc-end'); eEl.type = 'button'; eEl.dataset.end = '1'; u.appendChild(eEl); }
      else if (caps && end) u.appendChild(el('span', 'pnc-w pnc-tail', esc(end)));
      txt.appendChild(u);
    });

    function paint() {
      base.forEach((_, i) => {
        const we = wEls[i], t = word(i);
        we.textContent = t + (!ends && !caps && i === last ? end : '');
        if (caps) { we.classList.toggle('ch', up[i] !== orig.up[i]); we.setAttribute('aria-label', `${t}${up[i] ? ', with a capital letter' : ''}. Tap to change its capital letter.`); }
      });
      gEls.forEach((g, i) => {
        g.firstChild.textContent = gap[i];
        g.classList.toggle('set', !!gap[i]);
        g.setAttribute('aria-label', `Gap after ${word(i)}: ${gap[i] ? NAME[gap[i]] : 'no mark'}. Tap to change it.`);
      });
      if (eEl) { eEl.textContent = end || ' '; eEl.classList.toggle('set', !!end); eEl.setAttribute('aria-label', `End mark: ${end ? NAME[end] : 'none yet'}. Tap to change it.`); }
    }
    const clearMarks = () => w.querySelectorAll('.right,.wrong').forEach((x) => x.classList.remove('right', 'wrong'));
    function markRight() {
      clearMarks();
      wEls.forEach((we, i) => { if (caps && up[i] !== orig.up[i]) we.classList.add('right'); });
      gEls.forEach((g, i) => { if (gap[i] !== orig.gap[i] && gap[i]) g.classList.add('right'); });
      if (eEl) eEl.classList.add('right');
    }
    const tell = (t) => { note.textContent = t; if (S.pref('readAloud', false)) S.speak(t); };

    w.addEventListener('click', (ev) => {
      if (locked) return;
      const g = ev.target.closest('[data-g]'), wb = ev.target.closest('[data-w]'), eb = ev.target.closest('[data-end]');
      if (!g && !wb && !eb) return;
      clearMarks(); touched = true; S.sfx('tap');
      if (g) {
        const i = +g.dataset.g;
        gap[i] = cycle[(cycle.indexOf(gap[i]) + 1) % cycle.length]; paint();
        tell(gap[i] ? `Now there is ${A_NAME[gap[i]]} after ${qt(word(i))}.` : `Now there is no mark after ${qt(word(i))}.`);
      } else if (wb) {
        const i = +wb.dataset.w;
        up[i] = !up[i]; paint();
        tell(`${qt(word(i))} now starts with ${up[i] ? 'a capital' : 'a small'} letter.`);
      } else {
        end = endCycle[(endCycle.indexOf(end) + 1) % endCycle.length]; paint();
        tell(end ? `The end mark is now ${A_NAME[end]}.` : 'There is no end mark now.');
      }
      ctx.changed();
    });
    paint();

    /** What a gap that is not right yet shows, said kindly, without naming the mark that fits. */
    function gapMsg(i) {
      const h = gap[i], wt = wantGap[i], a = qt(word(i)), b = qt(word(i + 1)), nx = base[i + 1].toLowerCase();
      const endsH = ENDERS.includes(h), endsW = ENDERS.includes(wt);
      if (h === ',' && !wt) return nx === 'and' || nx === 'or' ? `There is a comma just before ${b}. In a list, ${b} already joins the last two things.` : `There is a comma after ${a}. Read it out loud. Does anything need keeping apart there?`;
      if (!h && wt === ',') return `Read it out loud. After ${a}, the next thing in the list starts. What goes between two things in a list?`;
      if (endsH && wt === ',') return `${A_NAME[h].replace(/^a/, 'A')} after ${a} ends the sentence there. But the list goes on. Which mark goes between things in a list?`;
      if (h === ',' && endsW) return `A comma after ${a} lets the sentence run on. But ${b} starts a new sentence. How does a sentence end?`;
      if (!h && endsW) return `Two sentences run together after ${a}. How does the first one end?`;
      if (endsH && !wt) return `A mark after ${a} ends the sentence too soon. Read it out loud. Is the idea whole yet?`;
      if (h === '!' && wt === '.') return `An exclamation mark after ${a} is for a strong feeling. Read that sentence. Is it strong, or calm?`;
      if (h === '?' && wt === '.') return `A question mark after ${a}. Does that sentence ask anything? Nobody needs to answer it.`;
      if (wt === '?') return `Read the sentence that ends at ${a}. Does it want an answer?`;
      if (wt === '!') return `Read the sentence that ends at ${a}. Does it show a strong feeling?`;
      return `Look again at the gap after ${a}.`;
    }
    function capMsg(i) {
      const t = qt(word(i)), lw = base[i].toLowerCase();
      if (!wantUp[i]) return `${t} does not need a capital letter here.`;
      if (lw === 'i') return 'When you write about yourself, “I” is always a capital letter.';
      if (starts(i)) return `${t} starts a new sentence. How does a sentence start?`;
      if (cfg.why && cfg.why[i]) return cfg.why[i];
      if (DAYS.includes(lw)) return `${t} is a day of the week. Days start with a capital letter.`;
      return `${t} is a name. Names start with a capital letter.`;
    }
    function endMsg() {
      if (cfg.endWrong && cfg.endWrong[end]) return cfg.endWrong[end];
      if (!end) return 'How does it end? Tap the box at the end.';
      if (wantEnd === '?') return 'The last sentence asks something. Which mark ends an asking sentence?';
      if (wantEnd === '!') return 'The last sentence shows a strong feeling. Which mark shows that?';
      if (end === '?') return 'Does the last sentence ask anything? Nobody needs to answer it.';
      return 'An exclamation mark is for a strong feeling. Read the last sentence. Is it strong, or calm?';
    }

    return {
      speak: () => plain(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        clearMarks();
        const bad = [];
        base.forEach((_, i) => {
          if (caps && up[i] !== wantUp[i]) { wEls[i].classList.add('wrong'); bad.push(() => capMsg(i)); }
          if (i < last && gap[i] !== wantGap[i]) { gEls[i].classList.add('wrong'); bad.push(() => gapMsg(i)); }
        });
        if (end !== wantEnd) { if (eEl) eEl.classList.add('wrong'); bad.push(endMsg); }
        if (!bad.length) { markRight(); note.textContent = plain(); return { ok: true }; }
        note.textContent = bad.length === 1 ? 'The part marked needs another look.' : 'The parts marked need another look.';
        return { ok: false, msg: bad[0]() };
      },
      retry() { clearMarks(); note.textContent = HELP; },
      reveal() {
        wantUp.forEach((v, i) => { up[i] = caps ? v : up[i]; });
        wantGap.forEach((v, i) => { gap[i] = v; });
        end = wantEnd; touched = true;
        paint(); markRight(); note.textContent = plain();
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const spikes = (cx, cy, r, k, cls) => {
    let d = '';
    for (let i = 0; i < k * 2; i++) { const a = Math.PI / k * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; }
    return `<path class="${cls}" d="${d}Z"/>`;
  };
  const pear = (x, y) => `<path class="ink" d="M${x} ${y - 30}v-6"/><path class="pnc-pear" d="M${x} ${y - 30}c4 0 5 6 5 10c0 4 9 8 9 17a14 13 0 0 1 -28 0c0 -9 9 -13 9 -17c0 -4 1 -10 5 -10z"/>`;
  const apple = (x, y, r) => `<circle class="pnc-app" cx="${x}" cy="${y}" r="${r}"/><path class="ink" d="M${x} ${y - r}q2 -6 7 -8"/>`;

  S.scene('pnc-ouch', ground(160)
    + '<rect class="paper" x="226" y="48" width="10" height="60" rx="2"/><path class="ink" d="M182 114V160M230 114V160"/><rect class="paper" x="176" y="104" width="60" height="10" rx="2"/>'
    + P(158, 160, 1, { armUp: true, armUp2: true })
    + '<ellipse class="pnc-skin" cx="158" cy="105" rx="6.5" ry="3.8"/><ellipse class="ink" cx="158" cy="105.5" rx="2.6" ry="3"/>'
    + '<circle class="pnc-skin" cx="153.5" cy="98" r="3"/><circle class="pnc-skin" cx="162.5" cy="98" r="3"/><path class="ink" d="M151 96l3.5 2-3.5 2M165 96l-3.5 2 3.5 2"/>'
    + spikes(176, 151, 11, 8, 'shu') + '<path class="ink" d="M164 134l-5 -6M176 130v-8M188 134l5 -6"/>'
    + '<path class="ink" d="M40 150c10-4 20-4 30 0" opacity=".5"/>');

  S.scene('pnc-stop', '<rect class="soft" x="94" y="118" width="236" height="46" rx="4"/><path class="pnc-dash" d="M104 141H326"/><rect class="fill" x="10" y="146" width="84" height="18" rx="3"/>'
    + P(48, 146, 1, { hair: 'long' }) + '<path class="ink" d="M66 76l9 -5M68 84h11M66 92l9 5"/>'
    + P(150, 160, 0.9, { run: true })
    + '<path class="ink" d="M186 146h-10M188 154h-8" opacity=".7"/><circle class="dye" cx="204" cy="150" r="10"/>'
    + '<path class="dye" d="M236 156V138q0-6 6-6h14l12-16h34q6 0 8 6l6 10q4 2 4 8v16Z"/><path class="paper" d="M262 130l9-11h28l4 11Z"/>'
    + '<circle class="paper" cx="254" cy="157" r="8"/><circle class="paper" cx="304" cy="157" r="8"/><circle class="dot" cx="254" cy="157" r="2.5"/><circle class="dot" cx="304" cy="157" r="2.5"/><circle class="kin" cx="241" cy="142" r="3.5"/>'
    + '<circle class="kin" cx="300" cy="36" r="15"/>');

  S.scene('pnc-wonder', ground(160) + '<circle class="kin" cx="290" cy="42" r="20"/>'
    + spikes(236, 28, 7, 5, 'kin') + spikes(318, 90, 6, 5, 'kin') + spikes(228, 84, 5, 5, 'kin') + spikes(36, 36, 6, 5, 'kin') + spikes(30, 100, 5, 5, 'kin')
    + P(96, 160, 1, { hair: 'long' })
    + '<circle class="paper" cx="118" cy="80" r="4"/><circle class="paper" cx="131" cy="67" r="6"/><ellipse class="paper" cx="170" cy="42" rx="36" ry="24"/><circle class="kin" cx="170" cy="42" r="11"/>');

  S.scene('pnc-fruit', ground(160)
    + '<path class="ink" d="M84 114C110 40 230 40 256 114"/><path class="fill" d="M58 114H282L264 158H76Z"/><path class="ink" d="M65 129H276M71 144H270M110 114l-4 44M150 114l-2 44M190 114l2 44M230 114l4 44" opacity=".45"/>'
    + apple(86, 104, 13) + apple(112, 107, 12) + pear(146, 104) + pear(171, 106)
    + '<path class="ink" d="M212 82v-8"/>' + [[200, 88], [212, 88], [224, 88], [206, 99], [218, 99], [212, 110]].map(([x, y]) => `<circle class="pnc-gr" cx="${x}" cy="${y}" r="6"/>`).join('')
    + '<path class="pnc-ban" d="M242 84Q262 110 286 84Q264 98 242 84Z"/><path class="pnc-ban" d="M238 96Q258 122 284 98Q262 110 238 96Z"/>');

  S.scene('pnc-swing', ground(160) + '<circle class="kin" cx="50" cy="36" r="16"/>'
    + '<rect class="fill" x="284" y="96" width="12" height="64" rx="2"/><circle class="dye" cx="290" cy="76" r="30"/>'
    + '<path class="ink" d="M98 160L118 40L138 160M202 160L222 40L242 160M114 40H226"/><path class="ink" d="M148.4 40V118M191.6 40V118"/>'
    + P(170, 132, 0.9, { armUp: true, armUp2: true }) + '<rect class="paper" x="144" y="114" width="52" height="7" rx="2"/>');

  S.scene('pnc-desk', ground(160) + '<path class="ink" d="M36 132V160M304 132V160"/><rect class="fill" x="16" y="120" width="308" height="12" rx="3"/>'
    + '<rect class="dye" x="28" y="34" width="56" height="86" rx="4"/><path class="ink" d="M37 34v86"/><rect class="paper" x="46" y="52" width="30" height="18" rx="2"/>'
    + '<rect class="pnc-app" x="96" y="100" width="14" height="20" rx="3"/><rect class="pnc-ban" x="110" y="100" width="78" height="20"/><path class="paper" d="M188 100L214 110L188 120Z"/><path class="dot" d="M206 107L214 110L206 113Z"/>'
    + '<rect class="paper" x="222" y="88" width="34" height="32" rx="5"/><rect class="dye" x="222" y="98" width="34" height="12"/>'
    + '<rect class="fill" x="264" y="102" width="56" height="18" rx="2"/>' + [270, 277, 284, 291, 298, 305, 312].map((x, k) => `<path class="pnc-tick" d="M${x} 102v${k % 2 ? 5 : 9}"/>`).join(''));

  const ends = (rows) => box(`<div class="pnc-ends">${rows.map(([m, lab, ex]) => `<div><b>${m}</b><span><small>${lab}</small>${ex}</span></div>`).join('')}</div>`);
  const pair = (rows) => box(`<div class="pnc-ends">${rows.map(([lab, ex]) => `<div><span class="w">${lab}</span><span>${ex}</span></div>`).join('')}</div>`);

  window.Studio.topic({
    id: 'e-punct', subject: 'english', title: 'Commas and marks',
    unit: 'Punctuation',
    blurb: 'Choose the end mark that fits: a full stop, a question mark or an exclamation mark. Put commas in a list, and fix a short piece of writing.',
    badge: { name: 'Mark fixer', glyph: 'fix' },
    lessons: [
      {
        id: 'end', title: 'Which end mark?', mins: 5,
        goal: 'Choose a full stop, a question mark or an exclamation mark to end a sentence.',
        screens: [
          { type: 'choice', fig: pic('pnc-ouch', 'Ben bumps his toe on the leg of a chair.'), text: 'Ben bumps his toe on a chair. It hurts.',
            ask: 'How does Ben say it?', options: [said('Ouch', '!'), said('Ouch', '.'), said('Ouch', '?')], answer: 0, big: true,
            wrong: { 1: 'A full stop sounds calm. Does Ben feel calm?', 2: 'A question mark asks something. Is Ben asking a question?' },
            hint: 'Think about how Ben feels.',
            why: '“Ouch!” shows a strong feeling. The exclamation mark tells the reader that it hurts.' },
          { type: 'say', title: 'Three end marks',
            text: `Every sentence ends with an ${term('end mark')}. A full stop tells. A question mark asks. An exclamation mark shows a strong feeling.`,
            fig: ends([['.', 'tells', 'I like rice.'], ['?', 'asks', 'Do you like rice?'], ['!', 'a strong feeling', 'Ouch, my toe!']]) },
          mfill({ template: 'Can I play with you{0}', answers: ['?'], ask: 'Which mark ends the sentence?',
            wrong: { '.': 'A full stop tells. Does this sentence tell us something?', '!': 'An exclamation mark is for a strong feeling. What does the speaker want from you here?' },
            hint: 'Does it want an answer?',
            why: '“Can I play with you?” wants an answer, so it ends with a question mark.' }),
          mfill({ template: 'My bag is under the table{0}', answers: ['.'], ask: 'Which mark ends the sentence?',
            wrong: { '?': 'Does this sentence ask anything? Nobody needs to answer it.', '!': 'An exclamation mark is for a strong feeling, like surprise. Is anyone surprised here?' },
            hint: 'Does it tell, ask, or show a strong feeling?',
            why: 'It tells us where the bag is. A telling sentence ends with a full stop.' }),
          { type: 'choice', fig: pic('pnc-wonder', 'Mei looks up at the round moon at night and thinks about it.'),
            text: 'Mei looks at the moon. She thinks, “I wonder why the moon is round”',
            ask: 'Which mark ends what Mei thinks?', options: MARKS, answer: 0, keep: true, big: true, cols: true,
            wrong: { 1: 'It has the word why in it. But look at how it starts: “I wonder”. Is Mei asking someone?', 2: 'Is Mei shouting, or thinking quietly to herself?' },
            hint: 'Is Mei asking anyone, or telling us what is in her head?',
            why: '“I wonder why the moon is round.” Mei is telling us what she is thinking. She is not asking anyone, so it ends with a full stop.' },
          { type: 'say', title: 'Asking or telling?',
            text: 'A question word like where or why does not always make a question. “I wonder where my cat is.” tells what I am thinking.',
            fig: pair([['asks', `Where is my cat${hl('?')}`], ['tells', `I wonder where my cat is${hl('.')}`]]) },
          { type: 'sort', ask: 'Which end mark does each one need?', bins: [mk('.'), mk('?')],
            items: [['Where is my cat', 1], ['I wonder where my cat is', 0], ['I know where the cat is', 0], ['Can you see my cat', 1], ['I wonder if it is hungry', 0], ['Is it under the bed', 1]],
            hint: 'Does it want an answer from someone?',
            why: 'Questions want an answer, so they end with a question mark. “I wonder” and “I know where” tell what someone thinks, so they end with a full stop.' },
          { type: 'widget', ask: 'Two sentences, but no marks. Give each one its end mark.',
            widget: gaps({ text: 'Where is Ali He is at the shop', want: 'Where is Ali? He is at the shop.', marks: ['.', '?', '!'], ends: ['.', '?', '!'] }),
            hint: 'Find where the first sentence stops. Does it ask or tell?',
            why: '“Where is Ali?” asks, so it ends with a question mark. “He is at the shop.” tells, so it ends with a full stop.' },
          { type: 'write', fig: pic('pnc-wonder', 'Mei looks up at the round moon at night and thinks about it.'),
            ask: 'Write a question you could ask about the moon.', end: '?', min: 3,
            short: 'Add a few more words. What would you like to know?',
            example: 'Why does the moon shine at night?',
            hint: 'Start with a question word, like why, how or where.',
            why: 'A question asks something, so it ends with a question mark.' },
        ],
        takeaways: ['A full stop ends a telling sentence. A question mark ends an asking sentence.', 'An exclamation mark ends a sentence with a strong feeling.', 'A sentence that starts with “I wonder” tells, so it ends with a full stop.'],
        say: { prompt: 'In your own words: how do you choose the end mark?', ref: 'If it tells, use a full stop. If it asks, use a question mark. If it shows a strong feeling, use an exclamation mark.' },
      },
      {
        id: 'excl', title: 'Exclamation marks', mins: 5,
        goal: 'Use an exclamation mark for a strong feeling or a loud order, and leave it off sentences that just tell.',
        screens: [
          { type: 'choice', fig: pic('pnc-stop', 'A ball rolls onto the road. Ali runs after it, and a car is coming. Mum calls out from the side of the road.'),
            text: 'Ali runs after his ball. A car is coming.', ask: 'What does Mum shout?',
            options: [said('Stop', '!'), 'Will you stop?', said('Stop', '.')], answer: 0, big: true,
            wrong: { 1: 'That asks Ali a question. Is there time to ask, with a car coming?', 2: 'A full stop sounds calm. How does Mum sound when a car is coming?' },
            hint: 'Think about how loud Mum is, and how fast.',
            why: '“Stop!” is a short, loud order. The exclamation mark shows that Mum is shouting.' },
          { type: 'say', title: 'Exclamation marks',
            text: `An ${term('exclamation mark')} shows a strong feeling, like surprise, fear or joy. It also ends a short, loud order.`,
            fig: box('<div class="pnc-chips"><span>Ouch!</span><span>Stop!</span><span>Look out!</span><span>What a tall tree!</span><span>Hooray!</span></div>') },
          mfill({ text: 'Mei opens her present. It is a puppy.', template: 'What a cute puppy{0}', answers: ['!'], ask: 'Which mark ends what Mei says?',
            wrong: { '?': 'It starts with What, but does it ask anything? Nobody needs to answer.', '.': 'Mei is very surprised and happy. Does a full stop show that?' },
            hint: 'How does Mei feel?',
            why: '“What a cute puppy!” shows surprise and joy, so it ends with an exclamation mark.' }),
          { type: 'multi', ask: 'Which ones need an exclamation mark?',
            options: ['Look out', 'I have a red pen', 'Ouch, my knee', 'We eat lunch at noon', 'What a big fish'], answers: [0, 2, 4],
            hint: 'Which ones are shouted, or show a strong feeling?',
            why: '“Look out!” is a loud order. “Ouch, my knee!” and “What a big fish!” show strong feelings. The other two just tell.' },
          { type: 'choice', text: 'Sam wrote about his day.', fig: page('I went to the park!', 'I played on the swings!', 'Then I went home!'),
            ask: 'What is wrong with Sam’s marks?',
            options: ['These sentences just tell. They need full stops.', 'He needs more exclamation marks.', 'He needs question marks.'], answer: 0,
            wrong: { 1: 'Read them out loud. Does Sam sound surprised or scared?', 2: 'Does Sam ask anything? Nobody needs to answer.' },
            hint: 'Read each sentence. Is Sam shouting, or just telling?',
            why: 'Sam is telling us about his day. Telling sentences end with full stops. Too many exclamation marks make every sentence sound like a shout.' },
          { type: 'say', title: 'Not every sentence',
            text: 'Most sentences just tell, so they end with a full stop. Keep the exclamation mark for the strong moments. Then they stand out.',
            fig: page('We went to the beach.', 'We made a sandcastle.', `Then a big wave knocked it down${hl('!')}`) },
          mfill({ template: 'We made a sandcastle{0} Oh no, here comes a big wave{1}', answers: ['.', '!'], reuse: true, ask: 'Fill in both end marks.',
            wrong: { '!': 'Making a sandcastle is calm. Does the first sentence need a strong feeling mark?', '.': '“Oh no” shows a strong feeling. Which mark shows that?', '?': 'Does either sentence ask anything? Nobody needs to answer.' },
            hint: 'Read each sentence. Which one is calm, and which one is strong?',
            why: '“We made a sandcastle.” just tells. “Oh no, here comes a big wave!” shows a strong feeling.' }),
          { type: 'choice', ask: 'Which sentence is written correctly?', options: ['What a big wave!', 'What a big wave?', 'What time is it!'], answer: 0,
            wrong: { 1: 'It starts with What, but does it ask anything? Nobody needs to answer.', 2: 'This one asks for the time. Someone needs to answer it.' },
            hint: 'Some sentences that start with What ask. Some show surprise.',
            why: '“What a big wave!” shows surprise. “What time is it?” asks, so it would need a question mark.' },
          { type: 'widget', text: 'Sam wrote in his diary.', ask: 'Fix Sam’s diary. Change the marks on the sentences that just tell.',
            widget: gaps({ text: 'I went to the zoo! I saw a big lion! What a loud roar!', want: 'I went to the zoo. I saw a big lion. What a loud roar!', marks: ['.', '?', '!'] }),
            hint: 'Read each sentence. Which ones just tell?',
            why: '“I went to the zoo.” and “I saw a big lion.” just tell. “What a loud roar!” shows surprise, so it keeps its exclamation mark.' },
        ],
        takeaways: ['An exclamation mark shows a strong feeling, like surprise, fear or joy.', 'A short, loud order ends with an exclamation mark: Stop!', 'Most sentences just tell. They end with a full stop.'],
        say: { prompt: 'In your own words: when do you use an exclamation mark?', ref: 'For a strong feeling, like surprise, or for a short, loud order. Sentences that just tell end with a full stop.' },
      },
      {
        id: 'list', title: 'Commas in a list', mins: 5,
        goal: 'Put commas between the things in a list, with “and” before the last one.',
        screens: [
          { type: 'choice', fig: pic('pnc-fruit', 'A basket with apples, pears, grapes and bananas.'), text: 'Mum went to the market. Read both sentences.',
            ask: 'Which one is easier to read?', options: ['Mum bought apples pears grapes and bananas.', 'Mum bought apples, pears, grapes and bananas.'], answer: 1,
            wrong: { 0: 'Read it out loud. Can you tell where one fruit ends and the next one starts?' },
            hint: 'Look for the small marks between the fruits.',
            why: 'The small marks keep the fruits apart, so each one is easy to see. They are called commas.' },
          { type: 'say', title: 'Commas in a list',
            text: `A ${term('list')} names three or more things. Put a ${term('comma')} between the things. Before the last thing, write “and” instead of a comma.`,
            fig: line(`apples${hl(',')} pears${hl(',')} grapes ${hl('and')} bananas`) },
          { type: 'widget', ask: 'Tap the gaps where commas go.',
            widget: gaps({ text: 'Mum bought apples pears grapes and bananas.', want: 'Mum bought apples, pears, grapes and bananas.' }),
            hint: 'Find the fruits. Which ones sit side by side with nothing between them?',
            why: '“Mum bought apples, pears, grapes and bananas.” A comma goes between the fruits, and “and” comes before the last one.' },
          { type: 'choice', ask: 'Which sentence is written correctly?', options: ['I like red, blue and green.', 'I like red, blue, and green.', 'I like red blue and green.'], answer: 0,
            wrong: { 1: 'Look just before “and”. In a list, “and” already sits between the last two colours.', 2: 'Read it out loud. The colours run into each other. What keeps them apart?' },
            hint: 'Check between the colours, and just before “and”.',
            why: 'A comma goes between red and blue. Before the last colour we write “and”, with no comma before it.' },
          mfill({ template: 'Ben has a cat{0} a dog and a fish.', bank: [',', '.', 'and'], answers: [','], ask: 'What goes in the gap?',
            wrong: { '.': 'A full stop ends the sentence after “cat”. But the list goes on.', and: 'Then it says “a cat and a dog and a fish”. In a list, which mark goes between the things?' },
            hint: 'The list is a cat, a dog and a fish. What goes between the first two?',
            why: '“Ben has a cat, a dog and a fish.” A comma goes between cat and dog. “and” comes before the last pet.' }),
          { type: 'widget', ask: 'One comma should not be there. Tap its gap to take it away.',
            widget: gaps({ text: 'I had rice, fish, and soup for lunch.', want: 'I had rice, fish and soup for lunch.' }),
            hint: 'Check each comma. Does each one sit between two things?',
            why: '“I had rice, fish and soup for lunch.” There is no comma before “and”, because “and” joins the last two things.' },
          { type: 'number', text: '“At the zoo we saw lions, tigers, zebras and monkeys.”', ask: 'How many kinds of animals are in the list?', answer: 4,
            wrong: { 3: 'Count again. Remember the one after “and”.', 5: 'Count the animals only, not the word “and”.' },
            hint: 'The commas and “and” sit between the animals. Count the animals.',
            why: 'Lions, tigers, zebras and monkeys: four kinds. The commas and “and” keep them apart.' },
          { type: 'write', fig: pic('pnc-desk', 'A desk with a book, a pencil, an eraser and a ruler.'), starter: 'On the desk I can see',
            ask: 'Name three things on the desk. Use commas and “and”.', need: ['and'], list: true, min: 5,
            short: 'Name three things on the desk.',
            example: 'On the desk I can see a book, a pencil and a ruler.',
            hint: 'Look at the desk. Which three things can you name?',
            why: 'A comma goes between the things, and “and” comes before the last one.' },
          { type: 'widget', text: 'A list can come at the start of a sentence too.', ask: 'Tap the gaps where commas go.',
            widget: gaps({ text: 'Mei Ravi Lily and Ben are in my team.', want: 'Mei, Ravi, Lily and Ben are in my team.' }),
            hint: 'Who is in the team? Find the names.',
            why: '“Mei, Ravi, Lily and Ben are in my team.” Commas go between the names, and “and” comes before Ben.' },
        ],
        takeaways: ['A list names three or more things.', 'Put a comma between the things in a list.', 'Write “and” before the last thing, with no comma before it.'],
        say: { prompt: 'In your own words: where do commas go in a list?', ref: 'Commas go between the things in a list. Before the last thing we write “and”, with no comma before it.' },
      },
      {
        id: 'fix', title: 'Fix the marks', mins: 6,
        goal: 'Fix a short piece of writing: full stops between sentences, capitals for days and places, and commas in lists.',
        screens: [
          { type: 'choice', fig: pic('pnc-swing', 'Ali sits on a swing at the park.'), text: 'Ali wrote: “We went to the park, we played on the swings.”',
            ask: 'This has two whole ideas. Where does the first one end?', options: ['after “park”', 'after “went”', 'after “swings”'], answer: 0,
            wrong: { 1: '“We went” does not say where. Is the first idea whole yet?', 2: 'That is the end of everything. Is there a whole idea before it?' },
            hint: 'Read it out loud. Where do you take a breath?',
            why: '“We went to the park” is one whole idea. “We played on the swings” is another one.' },
          { type: 'say', title: 'A comma cannot end a sentence',
            text: 'Each whole idea is a sentence. A comma cannot end one. Use a full stop, then start the next sentence with a capital letter.',
            fig: line(`We went to the park${hl('.')} ${hl('W')}e played on the swings.`) },
          { type: 'widget', ask: 'Fix Ali’s sentence. Change the mark, then give the new sentence its capital letter.',
            widget: gaps({ text: 'We went to the park, we played on the swings.', want: 'We went to the park. We played on the swings.', marks: [',', '.'], caps: true }),
            hint: 'Where does the first idea end?',
            why: '“We went to the park. We played on the swings.” A full stop ends the first sentence, and the second starts with a capital W.' },
          { type: 'choice', ask: 'Which one is written correctly?', options: ['It was hot. We had ice cream.', 'It was hot, we had ice cream.', 'It was hot. we had ice cream.'], answer: 0,
            wrong: { 1: 'A comma sits between two whole ideas here. Can a comma end a sentence?', 2: 'The full stop is right. Now look at the first letter after it.' },
            hint: 'Find where the first idea ends. Check the mark, then the next letter.',
            why: '“It was hot.” is one sentence and “We had ice cream.” is another. A full stop ends the first, and a capital letter starts the next.' },
          { type: 'widget', text: 'A reminder: days of the week and names of places start with a capital letter.', ask: 'Fix this sentence.',
            widget: { type: 'fix', text: 'we flew from singapore to perth on friday', caps: [0, 3, 5, 7], end: '.',
              why: { 3: '“singapore” is the name of a place. Places start with a capital letter.', 5: '“perth” is the name of a place, a city. Places start with a capital letter.', 7: '“friday” is a day of the week. Days start with a capital letter.' } },
            why: '“We flew from Singapore to Perth on Friday.” We starts the sentence, Singapore and Perth are places, and Friday is a day.' },
          mfill({ template: 'Grandma came on Monday{0} She brought us a cake.', bank: [',', '.', '?'], answers: ['.'], ask: 'Which mark goes in the gap?',
            wrong: { ',': '“She brought us a cake” is a whole new sentence. Can a comma end the first one?', '?': 'Does the first sentence ask anything?' },
            hint: 'How many whole ideas are there?',
            why: 'A full stop ends “Grandma came on Monday.” Then “She” starts a new sentence with a capital letter.' }),
          { type: 'widget', text: 'Mei wrote in her diary.', ask: 'Fix Mei’s diary. There are three mistakes.',
            widget: gaps({ text: 'On Saturday we went to the beach, we saw crabs shells and fish.', want: 'On Saturday we went to the beach. We saw crabs, shells and fish.', marks: [',', '.'], caps: true }),
            hint: 'Look for two whole ideas, and a list.',
            why: 'A full stop ends the first sentence, and “We” starts the next with a capital letter. A comma goes between crabs and shells.' },
          { type: 'widget', text: 'Ben wrote a note to his friend.', ask: 'Fix Ben’s note. Check the capitals and the marks.',
            widget: gaps({ text: 'Can you come to my party on friday it is at my house.', want: 'Can you come to my party on Friday? It is at my house.', marks: [',', '.', '?'], caps: true }),
            hint: 'Find the two whole ideas. Does the first one ask or tell?',
            why: '“Can you come to my party on Friday?” asks, so it ends with a question mark. Friday is a day, so it has a capital letter. “It” starts a new sentence.' },
          { type: 'write', starter: 'Last Saturday', ask: 'What did you do last weekend? Write two sentences.', min: 6,
            short: 'Write two whole ideas, with a full stop after each one.',
            example: 'Last Saturday I went to the zoo. I saw a big elephant.',
            hint: 'End the first idea with a full stop, then start the next with a capital letter.',
            why: 'Each whole idea is a sentence, with a capital letter at the start and a full stop at the end.' },
        ],
        takeaways: ['A comma cannot end a sentence. Use a full stop, then a capital letter.', 'Days of the week and names of places start with a capital letter.', 'Read your writing again to check the capitals, the commas and the end marks.'],
        say: { prompt: 'In your own words: how do you fix two sentences joined by a comma?', ref: 'Change the comma to a full stop, and start the second sentence with a capital letter.' },
      },
    ],
    keyIdeas: [
      { id: 'end', text: 'Every sentence ends with a mark. A <b>full stop</b> tells, a question mark asks, and an exclamation mark shows a strong feeling.', say: 'Which three marks can end a sentence?' },
      { id: 'wonder', text: 'A sentence that starts with “I wonder” tells what you are thinking. It ends with a <b>full stop</b>, not a question mark.', say: 'How does “I wonder where my cat is” end?' },
      { id: 'excl', text: 'An <b>exclamation mark</b> shows a strong feeling or surprise, or ends a short, loud order: Ouch! Stop! What a big cake!', say: 'When do you use an exclamation mark?' },
      { id: 'few', text: 'Most sentences just tell. Keep the exclamation mark for the <b>strong moments</b>, so they stand out.', say: 'Why not put an exclamation mark on every sentence?' },
      { id: 'list', text: 'Put a <b>comma</b> between the things in a list. Write “and” before the last thing, with no comma before it: apples, pears and grapes.', say: 'Where do commas go in a list?' },
      { id: 'two', text: 'A comma cannot join two sentences. End the first with a <b>full stop</b>, and start the next with a capital letter.', say: 'How do you fix two sentences joined by a comma?' },
      { id: 'caps', text: 'Days of the week and names of places start with a <b>capital letter</b>: Monday, Sentosa, Singapore.', say: 'Which words get a capital letter?' },
    ],
    glossary: [
      { term: 'punctuation', def: 'The marks we use in writing, such as full stops, question marks and commas.' },
      { term: 'end mark', def: 'The mark at the end of a sentence: a full stop, a question mark or an exclamation mark.' },
      { term: 'exclamation mark', def: 'The mark that shows a strong feeling or a loud order: Stop!' },
      { term: 'comma', def: 'A small mark that keeps things apart in a list: red, blue and green.' },
      { term: 'list', def: 'Three or more things written one after another: apples, pears and grapes.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'end', ask: 'Which mark ends this sentence? “I wonder where my shoes are”', options: MARKS, answer: 0, keep: true, big: true, cols: true,
        why: 'It starts with “I wonder”. It tells what someone is thinking and does not ask anyone, so it ends with a full stop.' },
      mfill({ lesson: 'end', ask: 'Choose the end mark for this sentence.', template: 'Is it time for lunch{0}', answers: ['?'],
        why: 'It asks something and wants an answer, so it ends with a question mark.' }),
      { type: 'choice', lesson: 'excl', ask: 'Which one needs an exclamation mark at the end?', options: ['Ouch, that hurts', 'My shoes are blue', 'Where is the bus'], answer: 0,
        why: '“Ouch, that hurts!” shows a strong feeling. “My shoes are blue.” tells, and “Where is the bus?” asks.' },
      { type: 'choice', lesson: 'excl', ask: 'Sam wrote: “I went to school! I read a book! I ate lunch!” What should he change?',
        options: ['Use full stops, because these sentences just tell.', 'Use question marks.', 'Nothing. It is right.'], answer: 0,
        why: 'Sam is just telling about his day, so his sentences end with full stops. Exclamation marks are for strong feelings and loud orders.' },
      { type: 'widget', lesson: 'list', ask: 'Tap the gaps where the commas go in this list.',
        widget: gaps({ text: 'We saw lions tigers zebras and monkeys.', want: 'We saw lions, tigers, zebras and monkeys.' }),
        why: '“We saw lions, tigers, zebras and monkeys.” Commas go between the animals, and “and” comes before the last one.' },
      { type: 'choice', lesson: 'list', ask: 'Which list is written correctly?', options: ['I like cats, dogs and birds.', 'I like cats, dogs, and birds.', 'I like cats dogs and birds.'], answer: 0,
        why: 'Commas go between the things in a list, with no comma before “and”.' },
      { type: 'choice', lesson: 'fix', ask: 'Which one shows two sentences written correctly?', options: ['It rained. We stayed inside.', 'It rained, we stayed inside.', 'It rained. we stayed inside.'], answer: 0,
        why: 'A comma cannot end a sentence. A full stop ends “It rained.”, and “We” starts the next sentence with a capital letter.' },
      { type: 'widget', lesson: 'fix', ask: 'Fix the capitals and the marks in this writing.',
        widget: gaps({ text: 'We went to the zoo on sunday, it was fun.', want: 'We went to the zoo on Sunday. It was fun.', marks: [',', '.'], caps: true }),
        why: 'Sunday is a day, so it has a capital letter. A full stop ends the first sentence, and “It” starts the next one.' },
    ],
    explain: [
      { q: 'Sam ends every sentence with an exclamation mark. Why is that not a good idea?',
        points: ['Most sentences just tell, so they end with a full stop.', 'An exclamation mark is for a strong feeling, surprise or a loud order.', 'If every sentence has one, the strong moments do not stand out.'],
        model: 'Most sentences just tell, so they need a full stop. An exclamation mark is for a strong feeling or a loud order. If every sentence has one, the exciting part does not stand out.' },
      { q: 'Ben wrote: “I packed a book, a pencil, and an apple.” Is the comma before “and” right? Tell me why.',
        points: ['No, there should be no comma before “and”.', 'Commas go between the things in a list.', '“and” already joins the last two things.'],
        model: 'No. Commas go between the things in a list, but “and” joins the last two things, so there is no comma before it. It should be: I packed a book, a pencil and an apple.' },
    ],
    simulate: [
      { title: 'Comma catcher', intro: 'Tap the gaps where commas go. One list has a comma that should not be there.',
        screens: [
          { type: 'widget', ask: 'Add the commas to this list.', widget: gaps({ text: 'I can see a bird a cat and a dog.', want: 'I can see a bird, a cat and a dog.' }), why: 'I can see a bird, a cat and a dog.' },
          { type: 'widget', ask: 'Add the commas to this list.', widget: gaps({ text: 'We need eggs milk flour and sugar.', want: 'We need eggs, milk, flour and sugar.' }), why: 'We need eggs, milk, flour and sugar.' },
          { type: 'widget', ask: 'Take away the comma that should not be there.', widget: gaps({ text: 'My bag is red, white, and blue.', want: 'My bag is red, white and blue.' }), why: 'My bag is red, white and blue. No comma goes before “and”.' },
          { type: 'widget', ask: 'Add the comma to this list of names.', widget: gaps({ text: 'Ravi Mei and Sara walk to school.', want: 'Ravi, Mei and Sara walk to school.' }), why: 'Ravi, Mei and Sara walk to school.' },
          { type: 'widget', ask: 'Add the commas to this list of days.', widget: gaps({ text: 'I swim on Monday Tuesday and Friday.', want: 'I swim on Monday, Tuesday and Friday.' }), why: 'I swim on Monday, Tuesday and Friday.' },
        ] },
      { title: 'Which end mark?', intro: 'Choose the mark that ends each sentence.',
        screens: [
          mfill({ ask: 'Which mark ends the sentence?', template: 'Do you have a pet{0}', answers: ['?'], why: 'It asks something, so it ends with a question mark.' }),
          mfill({ ask: 'Which mark ends the sentence?', template: 'My cat is called Tom{0}', answers: ['.'], why: 'It just tells, so it ends with a full stop.' }),
          mfill({ ask: 'Which mark ends the sentence?', template: 'Look out, a snake{0}', answers: ['!'], why: 'It is a loud warning, so it ends with an exclamation mark.' }),
          mfill({ ask: 'Which mark ends the sentence?', template: 'I wonder what is in the box{0}', answers: ['.'], why: 'It starts with “I wonder”. It tells what someone is thinking, so it ends with a full stop.' }),
          mfill({ ask: 'Which mark ends the sentence?', template: 'What is in the box{0}', answers: ['?'], why: 'It asks something and wants an answer, so it ends with a question mark.' }),
          mfill({ ask: 'Which mark ends the sentence?', template: 'What a funny clown{0}', answers: ['!'], why: 'It shows surprise, so it ends with an exclamation mark.' }),
        ] },
      { title: 'Fix the writing', intro: 'Each one has mistakes. Tap a gap to change a mark, and tap a word to change its capital letter.',
        screens: [
          { type: 'widget', ask: 'Fix the marks and the capitals.', widget: gaps({ text: 'I like the rain, it makes puddles.', want: 'I like the rain. It makes puddles.', marks: [',', '.'], caps: true }), why: 'I like the rain. It makes puddles. Two whole ideas, so two sentences.' },
          { type: 'widget', ask: 'Fix the capitals.', widget: gaps({ text: 'We went to sentosa on tuesday.', want: 'We went to Sentosa on Tuesday.', marks: [',', '.'], caps: true, why: { 3: '“sentosa” is the name of a place. Places start with a capital letter.' } }), why: 'We went to Sentosa on Tuesday. Sentosa is a place and Tuesday is a day.' },
          { type: 'widget', ask: 'Fix the capitals and the end mark.', widget: gaps({ text: 'is your house in tampines', want: 'Is your house in Tampines?', marks: [',', '.'], caps: true, ends: ['.', '?', '!'], why: { 4: '“tampines” is the name of a place. Places start with a capital letter.' } }), why: 'Is your house in Tampines? It asks, and Tampines is a place.' },
          { type: 'widget', ask: 'Fix the mark after the first sentence.', widget: gaps({ text: 'What a big cake. Mei made it with her dad.', want: 'What a big cake! Mei made it with her dad.', marks: ['.', '?', '!'] }), why: '“What a big cake!” shows surprise, so it ends with an exclamation mark.' },
          { type: 'widget', ask: 'Take away the comma that should not be there.', widget: gaps({ text: 'I packed a towel, a hat, and some water.', want: 'I packed a towel, a hat and some water.' }), why: 'I packed a towel, a hat and some water.' },
        ] },
    ],
  });
})();
